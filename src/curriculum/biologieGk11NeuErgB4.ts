/**
 * Biologie Jahrgangsstufe 11 Grundkurs (Gymnasium Sachsen), Wahlbereiche — Ergänzung B4:
 * Leben in der Wüste, Energiehaushalt von Mensch und Tier, Gärung, Fließgewässer.
 * Alle vier Themen sind bestehende (gesperrte) Themen: `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben.
 * Schlüsselkonvention und Werkzeugkasten: siehe `biologieGk11NeuErgB.ts` (`bank`).
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Keine Bilder.
 */
import type { Topic } from './types'
import { bank, gen, samples } from './biologieGk11NeuErgB'

// ═══ Leben in der Wüste ═══════════════════════════════════════════════════════

const wu = bank('ergB4', 'wueste', 'Wikipedia: Wüste', 'https://de.wikipedia.org/wiki/W%C3%BCste')

const wuesteTemp = (h: number): number => 25 + 20 * Math.sin((2 * Math.PI * (h - 9)) / 24)
const dromedarTemp = (h: number): number => 37.5 + 3.5 * Math.sin((2 * Math.PI * (h - 9)) / 24)
const stomata = (h: number): number => 50 + 50 * Math.cos((2 * Math.PI * h) / 24)

const WUESTE = gen(
  wu.classify(
    'pflanzen-anpassung',
    'Welche Aufgabe erfüllt das Merkmal der Wüstenpflanze? Ordne zu.',
    ['Wasser speichern', 'Verdunstung verringern', 'Wasser aufnehmen'],
    [
      ['Verdickter Stamm eines Kaktus mit Wasserspeichergewebe', 0],
      ['Dickfleischige Blätter einer Agave', 0],
      ['Dornen statt Blattflächen', 1],
      ['Dicke Wachsschicht auf der Oberfläche', 1],
      ['Pfahlwurzel bis ins Grundwasser', 2],
      ['Flach und weit ausgebreitetes Wurzelwerk', 2],
    ],
    'Stamm und Blätter mit Speichergewebe halten Wasser vorrätig. Dornen und Wachs verkleinern die verdunstende Oberfläche. Tiefe oder weit streuende Wurzeln erschließen Wasser im Boden.',
    'Pflanzen trockener Lebensräume lösen dasselbe Problem auf verschiedenen Wegen. Viele Arten verbinden mehrere dieser Merkmale.',
  ),
  wu.classify(
    'tiere-anpassung',
    'Hilft die Anpassung des Wüstentiers bei der Regulierung der Körpertemperatur oder beim Sparen von Wasser? Ordne zu.',
    ['Temperaturregulation', 'Wasser sparen'],
    [
      ['Große, gut durchblutete Ohren des Fenneks', 0],
      ['Helles Fell, das Strahlung zurückwirft', 0],
      ['Aktivität nur in der Dämmerung und nachts', 0],
      ['Stark konzentrierter Harn', 1],
      ['Sehr trockener Kot', 1],
      ['Nutzung des Stoffwechselwassers aus Nahrung', 1],
    ],
    'Ohren, helles Fell und Nachtaktivität verringern die Hitzebelastung. Konzentrierter Harn, trockener Kot und Stoffwechselwasser sparen Körperwasser.',
    'Wüstentiere müssen Hitze abführen und zugleich mit sehr wenig Wasser auskommen. Beide Aufgaben beeinflussen sich, da Schwitzen Wasser kostet.',
  ),
  wu.match(
    'organismen',
    'Ordne den Organismus seiner Anpassung zu. Eine Anpassung passt zu keinem Organismus.',
    ['Kaktus', 'Dromedar', 'Wüstenspringmaus', 'Nebeltrinkerkäfer'],
    [
      'Speichert Wasser im Spross, Dornen verkleinern die Verdunstungsfläche',
      'Erträgt hohen Wasserverlust, Fett im Höcker, Körpertemperatur schwankt',
      'Deckt den Wasserbedarf überwiegend aus Nahrung und Stoffwechselwasser',
      'Sammelt Nebeltropfen auf dem Rücken und trinkt sie',
    ],
    'Speichert Wasser in den Kiemen',
    'Die Anpassungen unterscheiden sich je nach Verwandtschaft und Lebensweise. Kakteen, Kamele, Nager und Käfer zeigen ganz verschiedene Lösungen.',
    'Wüsten sind Lebensräume mit extremer Trockenheit und starken Temperaturschwankungen. Dennoch leben dort viele hochspezialisierte Arten.',
  ),
  wu.sort(
    'cam-ablauf~a',
    'Ordne den Ablauf der CAM-Fotosynthese in einem Kaktus, beginnend in der Nacht.',
    [
      'Nachts öffnen sich die Spaltöffnungen und CO₂ wird aufgenommen.',
      'Das CO₂ wird als organische Säure (Malat) in der Vakuole gespeichert.',
      'Tagsüber schließen sich die Spaltöffnungen.',
      'Aus dem gespeicherten Malat wird CO₂ freigesetzt.',
      'Im Calvin-Zyklus wird das CO₂ mithilfe des Lichts zu Zucker aufgebaut.',
    ],
    'Die Pflanze trennt Aufnahme und Verwertung des CO₂ zeitlich. Dadurch bleibt die Verdunstung am heißen Tag gering.',
    'Der Weg wurde zuerst bei Dickblattgewächsen beschrieben. Er ist eine Anpassung an Standorte mit großer Wasserknappheit.',
  ),
  wu.curve(
    'cam-ablauf~b',
    'Kakteen öffnen ihre Spaltöffnungen zu anderen Zeiten als die meisten Pflanzen. So verlieren sie weniger Wasser.',
    {
      question:
        'Zeichne die Öffnungsweite der Spaltöffnungen eines Kaktus über 24 Stunden von Mitternacht an. In dieser Aufgabe sind sie um Mitternacht ganz offen (100 %) und mittags nahezu geschlossen.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Öffnungsweite in %' },
      target: { type: 'samples', points: samples(stomata, 0, 24, 48) },
      tolerance: { abs: 14 },
      xTolerance: 0.05,
      features: [
        { type: 'minimum', x: 12, tol: 3 },
        { type: 'startsAt', y: 100, tol: 12 },
      ],
      solution: 'Hohe Werte nachts (100 % um Mitternacht), Absinken bis etwa 0 % gegen 12 Uhr, danach wieder Anstieg.',
      explanation: 'Nachts ist die Luft kühl und feucht, deshalb gehen beim Öffnen wenig Wasser verloren. Tagsüber bleiben die Spaltöffnungen dicht.',
    },
  ),
  wu.curve(
    'tagesgang-luft',
    'In Wüsten ist die Luft trocken und der Himmel meist wolkenlos. Tagsüber heizt die Sonne den Boden stark auf, nachts strahlt er die Wärme rasch wieder ab.',
    {
      question:
        'Zeichne den Tagesgang der Lufttemperatur in einer Wüste. In dieser Aufgabe liegt das Minimum von 5 °C um 3 Uhr und das Maximum von 45 °C um 15 Uhr.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Temperatur in °C' },
      target: { type: 'samples', points: samples(wuesteTemp, 0, 24, 48) },
      tolerance: { abs: 5 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 15, tol: 3 },
        { type: 'minimum', x: 3, tol: 3 },
      ],
      solution: 'Wellenförmige Kurve mit Tiefpunkt von 5 °C um 3 Uhr und Höhepunkt von 45 °C um 15 Uhr.',
      explanation: 'Ohne Wolken und Feuchtigkeit speichert die Luft kaum Wärme. Deshalb schwankt die Temperatur in Wüsten an einem Tag um 40 Grad.',
    },
  ),
  wu.curve(
    'dromedar-temperatur',
    'Ein Dromedar schwitzt bei Hitze erst spät. Seine Körpertemperatur darf deshalb im Tagesverlauf stark ansteigen, wenn es kein Wasser bekommt.',
    {
      question:
        'Zeichne die Körpertemperatur eines Dromedars ohne Trinkwasser über einen Wüstentag. In dieser Aufgabe liegt das Minimum von 34 °C um 3 Uhr und das Maximum von 41 °C um 15 Uhr.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Uhrzeit in h' },
      yAxis: { min: 32, max: 42, step: 2, label: 'Körpertemperatur in °C' },
      target: { type: 'samples', points: samples(dromedarTemp, 0, 24, 48) },
      tolerance: { abs: 1 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 15, tol: 3 },
        { type: 'minimum', x: 3, tol: 3 },
      ],
      solution: 'Wellenförmig: Tiefpunkt 34 °C um 3 Uhr, Höhepunkt 41 °C um 15 Uhr.',
      explanation: 'Das Tier lässt seine Temperatur tagsüber ansteigen, statt zu schwitzen. In der kühlen Nacht gibt es die gespeicherte Wärme ohne Wasserverlust wieder ab.',
    },
  ),
  wu.calc(
    'stoffwechselwasser',
    'Beim Abbau von Fett entsteht Stoffwechselwasser. In dieser Aufgabe liefern 100 g Fett etwa 110 g Wasser. Wie viel Gramm Wasser entstehen beim Abbau von 200 g Fett?',
    220,
    'g',
    '200 · 1,1 = 220',
    'Aus 100 g Fett entstehen 110 g Wasser, aus 200 g Fett also 220 g.',
    'Bei der Oxidation von Fett wird viel Wasserstoff in Wasser überführt. Das Stoffwechselwasser ist eine wichtige Wasserquelle für Wüstentiere.',
  ),
  wu.calc(
    'regenmenge',
    'In einer Wüste fallen jährlich nur 150 mm Niederschlag. 1 mm Niederschlag entspricht 1 Liter je m². Wie viel Liter Regen fallen im Jahr auf ein Wurzeleinzugsgebiet von 20 m²?',
    3000,
    'Liter',
    '150 · 20 = 3 000',
    'Auf jeden Quadratmeter fallen 150 Liter. Auf 20 m² sind das 3 000 Liter im Jahr.',
    'Selbst scheinbar große Mengen stehen in Wüsten nur selten zur Verfügung. Das Wasser fällt meist in wenigen Schauern und verdunstet schnell.',
  ),
  wu.calc(
    'wasserverlust',
    'Ein Dromedar mit einer Masse von 600 kg verträgt in dieser Aufgabe einen Wasserverlust von 25 % seiner Körpermasse. Wie viel kg Wasser darf es verlieren?',
    150,
    'kg',
    '600 · 0,25 = 150',
    '25 % von 600 kg sind 150 kg.',
    'Der Mensch verträgt dagegen nur etwa 10 bis 15 % Wasserverlust. Die Blutflüssigkeit der Kamele bleibt bei Wassermangel länger erhalten.',
  ),
  wu.cause(
    'wuesten-folgen',
    'Welche Folge hat die Bedingung für Wüstenlebewesen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Regen fällt selten und plötzlich', 'Kurzlebige Pflanzen keimen, blühen und bilden Samen innerhalb weniger Wochen'],
      ['Die Sonneneinstrahlung ist sehr stark', 'Heller Wachsüberzug oder Behaarung wirft Strahlung zurück'],
      ['In der Namib steigt nachts Nebel vom Meer auf', 'Käfer und Pflanzen nutzen den Nebel als Wasserquelle'],
    ],
    ['Alle Pflanzen wachsen dauerhaft ohne Wasser'],
    'Die Bedingungen der Wüste haben besondere Anpassungen hervorgebracht. Sie nutzen seltene Regenfälle, mindern Hitze oder nutzen ungewöhnliche Wasserquellen.',
    'Wüstenpflanzen lassen sich nach ihrer Strategie ordnen. Sie speichern Wasser, sparen Wasser oder überdauern Trockenzeiten als Samen.',
  ),
  wu.mc(
    'dornen',
    'Kakteen tragen Dornen statt flächiger Blätter. Welche Vorteile bringt das?',
    'Die verdunstende Oberfläche ist klein, und die Dornen schützen auch vor Fraß.',
    [
      'Die Dornen nehmen zusätzlich Wasser aus dem Boden auf und leiten es weiter.',
      'Die Dornen betreiben anstelle der Blätter besonders viel Fotosynthese.',
      'Die Dornen speichern das Wasser der Pflanze für lange Trockenzeiten.',
    ],
    'Blätter sind der Ort der meisten Verdunstung. Wenn sie zu Dornen umgebildet sind, übernimmt der grüne Spross die Fotosynthese.',
    'Viele Wüstenpflanzen haben ihre Blätter stark verkleinert oder werfen sie in der Trockenzeit ab. Die Pflanze bleibt dann nur mit wenigen Organen aktiv.',
  ),
  wu.multi(
    'klima',
    'Welche Merkmale sind für das Klima einer Wüste typisch? Wähle alle zutreffenden aus.',
    ['Sehr geringer Niederschlag', 'Große Temperaturunterschiede zwischen Tag und Nacht', 'Hohe Verdunstung', 'Intensive Sonneneinstrahlung'],
    ['Ganzjährig hohe Luftfeuchtigkeit', 'Nahezu gleichbleibende Temperatur', 'Mehrmals jährlich Dauerregen'],
    'Wüsten sind trocken und wolkenarm. Deshalb heizen sie sich tagsüber stark auf und kühlen nachts rasch aus.',
    'Wüsten entstehen dort, wo die Verdunstung den Niederschlag übersteigt. Heiße Wüsten und kalte Wüsten unterscheiden sich in der Temperatur.',
  ),
  wu.text(
    'sukkulenten',
    'Wie nennt man Pflanzen, die Wasser in verdickten Sprossen, Blättern oder Wurzeln speichern? Gib den Fachbegriff ein.',
    ['Sukkulenten', 'Sukkulent', 'Sukkulenz'],
    'Sukkulenten',
    'Der Name kommt vom lateinischen Wort für „saftreich“. Zu den Vertretern zählen Kakteen, Agaven und Fetthennen.',
    'Das Speichergewebe lässt sich meist leicht an der fleischigen Beschaffenheit der Organe erkennen. Die Pflanzen wachsen oft langsam und überstehen lange Trockenzeiten.',
  ),
  wu.mc(
    'hoecker',
    'Was befindet sich im Höcker eines Dromedars?',
    'Fettgewebe als Energiereserve.',
    ['Ein großer Wasserspeicher.', 'Luft für die Atmung.', 'Gewebe, das Sonnenlicht in Energie umwandelt.'],
    'Das Fett dient als Energiespeicher. Bei seinem Abbau entsteht zusätzlich Stoffwechselwasser, es ist jedoch kein Wasservorrat.',
    'Der Höcker ist ein weit verbreitetes Missverständnis. Der Fettspeicher ist am Rücken konzentriert, damit der übrige Körper die Wärme besser abgeben kann.',
  ),
  wu.food(
    'rollen-wueste',
    'Auch in der Wüste gibt es Nahrungsbeziehungen. Die Rollen ergeben sich aus der Stellung im Energiefluss.',
    {
      question: 'Ordne jedem Lebewesen eines Wüstenökosystems seine Rolle im Nahrungsnetz zu.',
      nodes: [
        { id: 'strauch', label: 'Dornstrauch', level: 0, col: 0.6 },
        { id: 'maus', label: 'Wüstenspringmaus', level: 1, col: 1.2 },
        { id: 'viper', label: 'Hornviper', level: 2, col: 2.2 },
        { id: 'fennek', label: 'Fennek', level: 3, col: 3.2 },
        { id: 'bakt', label: 'Bodenbakterien', level: 0, col: 3.6 },
      ],
      roles: { strauch: 'producer', maus: 'consumer1', viper: 'consumer2', fennek: 'consumer3', bakt: 'decomposer' },
      solution:
        'Dornstrauch: Produzent; Wüstenspringmaus: Konsument 1. Ordnung; Hornviper: Konsument 2. Ordnung; Fennek: Konsument 3. Ordnung; Bodenbakterien: Destruent.',
      explanation: 'Der Strauch bildet organische Stoffe. Die Maus frisst Samen und Pflanzenteile, die Viper erbeutet die Maus, und der Fennek jagt auch Reptilien. Bakterien zersetzen tote Reste.',
    },
  ),
)

// ═══ Energiehaushalt von Mensch und Tier ════════════════════════════════════

const en = bank('ergB4', 'energie', 'Wikipedia: Verdauung', 'https://de.wikipedia.org/wiki/Verdauung')

const blutzucker = (t: number): number => 90 + 50 * (t / 0.75) * Math.exp(1 - t / 0.75)

const ENERGIE = gen(
  en.classify(
    'naehrstoffgruppen',
    'Zu welcher Nährstoffgruppe gehört der Stoff überwiegend? Ordne zu.',
    ['Kohlenhydrate', 'Fette', 'Eiweiße'],
    [
      ['Stärke in Nudeln', 0],
      ['Haushaltszucker', 0],
      ['Olivenöl', 1],
      ['Schweineschmalz', 1],
      ['Hühnereiweiß', 2],
      ['Casein im Quark', 2],
    ],
    'Stärke und Zucker bestehen aus Zuckerbausteinen. Öl und Schmalz bestehen aus Fettsäuren und Glycerin. Hühnereiweiß und Casein sind Proteine aus Aminosäuren.',
    'Die Hauptnährstoffe unterscheiden sich in Bau und Aufgabe. Fast jedes Lebensmittel enthält mehrere von ihnen nebeneinander.',
  ),
  en.match(
    'enzyme',
    'Ordne jedes Verdauungsenzym seiner Aufgabe zu. Eine Aufgabe passt zu keinem Enzym.',
    ['Amylase', 'Pepsin', 'Lipase', 'Trypsin'],
    [
      'Spaltet Stärke zu Malzzucker',
      'Spaltet Eiweiße im sauren Magensaft',
      'Spaltet Fette zu Fettsäuren und Glycerin',
      'Spaltet Eiweiße im Dünndarm',
    ],
    'Spaltet Cellulose zu Glucose',
    'Amylase wirkt auf Stärke, Pepsin und Trypsin auf Eiweiße und Lipase auf Fette. Cellulose kann der Mensch nicht verdauen, weil ihm das passende Enzym fehlt.',
    'Verdauungsenzyme sind auf bestimmte Nährstoffe und auf bestimmte pH-Werte eingestellt. Jedes Enzym wirkt nur an einem bestimmten Ort des Verdauungstraktes.',
  ),
  en.sort(
    'verdauungsweg',
    'Ordne die Abschnitte des Verdauungsweges in der Reihenfolge, in der der Nahrungsbrei sie durchläuft.',
    ['Mundhöhle', 'Speiseröhre', 'Magen', 'Dünndarm', 'Dickdarm'],
    'Die Nahrung wird zerkleinert, durch die Speiseröhre in den Magen geschoben und im Dünndarm weiter verdaut. Im Dickdarm wird dem Brei vor allem Wasser entzogen.',
    'Jeder Abschnitt erfüllt eine eigene Aufgabe. Die Verdauung dauert insgesamt meist mehr als einen Tag.',
  ),
  en.classify(
    'verdauungsort',
    'In welchem Abschnitt des Verdauungstraktes läuft der Vorgang überwiegend ab? Ordne zu.',
    ['Mundhöhle', 'Magen', 'Dünndarm'],
    [
      ['Beginn der Stärkespaltung durch Speichel', 0],
      ['Mechanisches Zerkleinern durch Kauen', 0],
      ['Eiweißspaltung durch Pepsin in Salzsäure', 1],
      ['Durchmischen des Speisebreis durch Muskelbewegungen und saurer Magensaft', 1],
      ['Emulgieren der Fette durch Gallenflüssigkeit', 2],
      ['Aufnahme der meisten Nährstoffe ins Blut', 2],
    ],
    'Im Mund beginnt die Stärkeverdauung. Der Magen ist durch Salzsäure sauer und spaltet Eiweiße. Im Dünndarm wirken Galle und Bauchspeicheldrüse, und dort liegt der Hauptort der Aufnahme.',
    'Die Verdauung läuft in Abschnitten mit unterschiedlichen Bedingungen ab. Jedes Enzym arbeitet dort, wo sein pH-Optimum liegt.',
  ),
  en.calc(
    'mahlzeit-energie',
    'Eine Mahlzeit enthält 60 g Kohlenhydrate, 20 g Eiweiß und 15 g Fett. In dieser Aufgabe liefern Kohlenhydrate und Eiweiße je 17 kJ/g, Fett 37 kJ/g. Wie viel Energie in kJ liefert die Mahlzeit?',
    1915,
    'kJ',
    '60 · 17 + 20 · 17 + 15 · 37 = 1 020 + 340 + 555 = 1 915',
    'Kohlenhydrate liefern 1 020 kJ, Eiweiße 340 kJ und Fette 555 kJ. Zusammen sind es 1 915 kJ.',
    'Fett enthält etwa doppelt so viel Energie wie dieselbe Masse Kohlenhydrate oder Eiweiß. Der Brennwert wird im Labor durch Verbrennen der Nährstoffe bestimmt.',
  ),
  en.calc(
    'grundumsatz',
    'Der Grundumsatz beträgt in dieser Aufgabe 4,2 kJ je Kilogramm Körpermasse und Stunde. Wie hoch ist der Grundumsatz einer 60 kg schweren Person in 24 Stunden?',
    6048,
    'kJ',
    '4,2 · 60 · 24 = 6 048',
    'In einer Stunde sind es 4,2 · 60 = 252 kJ. In 24 Stunden ergibt das 6 048 kJ.',
    'Der Grundumsatz ist die Energie, die der Körper in völliger Ruhe für Atmung, Herzschlag und Körpertemperatur braucht. Der tatsächliche Tagesumsatz ist wegen der Bewegung deutlich höher.',
  ),
  en.calc(
    'bmi',
    'Der Body-Mass-Index wird als Körpermasse in kg geteilt durch das Quadrat der Körpergröße in m berechnet. Wie hoch ist er bei 81 kg und 1,80 m?',
    25,
    'kg/m²',
    '81 : (1,8 · 1,8) = 81 : 3,24 = 25',
    'Das Quadrat von 1,80 m ist 3,24 m². 81 kg geteilt durch 3,24 m² ergeben 25 kg/m².',
    'Der BMI ist eine grobe Orientierung für Erwachsene und berücksichtigt weder Muskelmasse noch Alter. Für Kinder und Jugendliche werden Altersperzentilen genutzt.',
  ),
  en.calc(
    'energiebilanz-tage',
    'Eine Person nimmt täglich 10 500 kJ auf und verbraucht 9 000 kJ. In dieser Aufgabe entspricht ein Kilogramm Körperfett 30 000 kJ. Nach wie vielen Tagen hat der Überschuss ein Kilogramm Fett ergeben?',
    20,
    'Tage',
    '10 500 − 9 000 = 1 500; 30 000 : 1 500 = 20',
    'Der tägliche Überschuss beträgt 1 500 kJ. Bis 30 000 kJ erreicht sind, vergehen 20 Tage.',
    'Dauerhaft positive Energiebilanz führt zu Gewichtszunahme. Ein kleiner täglicher Überschuss summiert sich über Monate zu einer deutlichen Veränderung.',
  ),
  en.curve(
    'blutzucker',
    'Nach einer kohlenhydratreichen Mahlzeit gelangt Glucose ins Blut. Hormone der Bauchspeicheldrüse regeln danach die Aufnahme in die Zellen.',
    {
      question:
        'Zeichne die Blutglucosekonzentration eines gesunden Menschen nach einer Mahlzeit über 4 Stunden. In dieser Aufgabe beträgt der Nüchternwert 90 mg/dL, der Höchstwert liegt nach etwa 45 Minuten bei etwa 140 mg/dL.',
      xAxis: { min: 0, max: 4, step: 1, label: 'Zeit nach der Mahlzeit in h' },
      yAxis: { min: 60, max: 160, step: 20, label: 'Glucose in mg/dL' },
      target: { type: 'samples', points: samples(blutzucker, 0, 4, 40) },
      tolerance: { abs: 12 },
      xTolerance: 0.06,
      features: [
        { type: 'startsAt', y: 90, tol: 10 },
        { type: 'maximum', x: 0.75, tol: 0.6 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Beginn bei 90, steiler Anstieg auf etwa 140 nach rund 45 Minuten, danach langsames Absinken zurück auf etwa 90.',
      explanation: 'Nach der Resorption steigt der Blutzucker an. Das Hormon Insulin sorgt dafür, dass Zellen die Glucose aufnehmen, sodass die Konzentration wieder auf den Ausgangswert fällt.',
    },
  ),
  en.mc(
    'cellulose',
    'Rinder können Gras verwerten, der Mensch kaum. Warum können Menschen Cellulose nicht verdauen?',
    'Dem Menschen fehlen die Enzyme, die Cellulose spalten können.',
    [
      'Cellulose enthält keine chemische Energie, die sich nutzen ließe.',
      'Cellulose wird im Magen sofort durch die Salzsäure vollständig zerstört.',
      'Menschen nehmen Cellulose nicht über die Nahrung auf, da Pflanzen sie nicht bilden.',
    ],
    'Rinder und andere Pflanzenfresser nutzen Mikroorganismen in ihrem Verdauungstrakt, die Cellulose spalten. Beim Menschen wird sie als Ballaststoff weitgehend unverändert ausgeschieden.',
    'Auch Ballaststoffe sind für die Gesundheit wichtig, weil sie die Darmbewegung anregen. Sie liefern aber kaum Energie.',
  ),
  en.mc(
    'zotten',
    'Wie ist die Innenwand des Dünndarms an die Aufnahme der Nährstoffe angepasst?',
    'Falten, Zotten und Mikrovilli vergrößern die Oberfläche stark.',
    [
      'Sie ist glatt, damit der Speisebrei schnell hindurchgleitet.',
      'Sie besteht aus einer dicken Schicht aus Knochen.',
      'Sie ist mit Salzsäure bedeckt, die Nährstoffe löst.',
    ],
    'Die große Oberfläche steigert die Aufnahme von Nährstoffen ins Blut und in die Lymphe. Dünne Zellschichten und viele Blutgefäße unterstützen die Resorption.',
    'Die Oberfläche des Dünndarms wird oft mit der Größe eines Tennisplatzes verglichen. Der Wert ist eine grobe Schätzung und hängt von der Messmethode ab.',
  ),
  en.multi(
    'essstoerungen',
    'Welche Aussagen zu Essstörungen sind richtig? Wähle alle zutreffenden aus.',
    [
      'Magersucht, Bulimie und Binge-Eating sind ernsthafte Erkrankungen.',
      'Betroffene brauchen Hilfe von Fachleuten, etwa durch Ärzte und Psychotherapie.',
      'Die Ursachen sind vielfältig und liegen in psychischen und sozialen Bedingungen.',
    ],
    [
      'Sie sind eine reine Modeerscheinung und enden allein durch Willenskraft.',
      'Sie betreffen ausschließlich Mädchen und junge Frauen, andere sind nicht betroffen.',
      'Sie haben keine Folgen für den Körper, weil sie nur das Verhalten betreffen.',
    ],
    'Essstörungen können den Körper erheblich schädigen und treten bei allen Geschlechtern auf. Eine frühe Behandlung verbessert die Heilungschancen.',
    'Bei Sorgen um sich selbst oder andere helfen Hausarztpraxen und Beratungsstellen. Ein offenes Gespräch ist ein erster Schritt.',
  ),
  en.cause(
    'bilanz-folgen',
    'Welche Folge hat die Ernährungsweise? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Dauerhaft wird mehr Energie aufgenommen als verbraucht', 'Der Überschuss wird als Körperfett gespeichert'],
      ['Die Nahrung enthält zu wenig Eiweiß', 'Es fehlen Aminosäuren für Wachstum und Erneuerung von Gewebe'],
      ['Die Nahrung enthält kaum Ballaststoffe', 'Die Darmtätigkeit wird träge'],
    ],
    ['Der Körper bildet dauerhaft Cellulose-Enzyme'],
    'Aufnahme und Verbrauch von Energie bestimmen, ob Reserven aufgebaut werden. Eiweiße liefern Aminosäuren, und Ballaststoffe regen die Darmbewegung an.',
    'Eine ausgewogene Ernährung deckt alle Nährstoffgruppen in passenden Mengen ab. Einseitige Kost führt auf Dauer zu Mangelerscheinungen.',
  ),
  en.text(
    'resorption',
    'Wie nennt man die Aufnahme von Nährstoffen aus dem Darm in Blut und Lymphe? Gib den Fachbegriff ein.',
    ['Resorption', 'Resorbieren'],
    'Resorption',
    'Dieser Vorgang findet hauptsächlich im Dünndarm statt. Er unterscheidet sich von der Verdauung, die Nahrung zunächst nur in kleine Bausteine zerlegt.',
    'Erst nach der Spaltung können die Nährstoffe durch die Darmwand treten. Die Bausteine gelangen dann zu Leber und Körperzellen.',
  ),
  en.match(
    'funktionen',
    'Ordne jeden Nährstoff seiner wichtigsten Aufgabe zu. Eine Aufgabe passt zu keinem Nährstoff.',
    ['Kohlenhydrate', 'Fette', 'Eiweiße', 'Ballaststoffe'],
    [
      'Schnell verfügbare Energie',
      'Energiereserve und Träger fettlöslicher Vitamine',
      'Baustoff für Zellen, Enzyme und Muskeln',
      'Unverdaulich, regen die Darmtätigkeit an',
    ],
    'Liefern ausschließlich Mineralstoffe für Knochen',
    'Kohlenhydrate sind der schnelle Brennstoff, Fette der Langzeitspeicher, Eiweiße der Baustoff und Ballaststoffe halten die Verdauung in Gang.',
    'Neben diesen Hauptnährstoffen braucht der Körper Wasser, Vitamine und Mineralstoffe. Sie liefern keine Energie, sind aber für Stoffwechselvorgänge nötig.',
  ),
  en.sort(
    'fettverdauung',
    'Ordne die Schritte der Fettverdauung und -aufnahme.',
    [
      'Fett gelangt mit dem Speisebrei in den Dünndarm.',
      'Gallenflüssigkeit zerteilt das Fett in feine Tröpfchen.',
      'Lipase spaltet die Fette in Fettsäuren und Glycerin.',
      'Die Bausteine werden von den Darmzellen aufgenommen.',
      'Die Fette gelangen über Lymphe und Blut zu den Körperzellen.',
    ],
    'Die Gallenflüssigkeit vergrößert die Oberfläche der Fetttröpfchen, damit die Lipase sie besser angreifen kann. Danach folgt die Aufnahme in die Darmzellen.',
    'Die Fettverdauung benötigt Galle und Bauchspeicheldrüsensaft. Fettlösliche Vitamine werden gemeinsam mit den Fetten aufgenommen.',
  ),
)

// ═══ Gärung ═══════════════════════════════════════════════════════════════════

const ga = bank('ergB4', 'gaerung', 'Wikipedia: Gärung', 'https://de.wikipedia.org/wiki/G%C3%A4rung')

const gaerTemp = (t: number): number => 10 * Math.exp(-(((t - 35) / (t < 35 ? 14 : 6)) ** 2))
const gasVolumen = (t: number): number => Math.max(0, 0.5 * (t - 10))
const gaerSubstrat = (c: number): number => (12 * c) / (c + 3)
const ethanolGehalt = (t: number): number => 12 * (1 - Math.exp(-t / 4))

const GAERUNG = gen(
  ga.sort(
    'alk-stoffe',
    'Ordne die Stoffe der alkoholischen Gärung in der Reihenfolge ihrer Entstehung.',
    ['Glucose', 'Pyruvat', 'Acetaldehyd', 'Ethanol'],
    'Glucose wird in der Glykolyse zu Pyruvat abgebaut. Daraus entsteht unter CO₂-Abspaltung Acetaldehyd, das mit NADH zu Ethanol reduziert wird.',
    'Die Hefe nutzt die Glykolyse und ergänzt sie um zwei Schritte. Diese zwei Schritte sorgen dafür, dass der Wasserstoffüberträger wieder verfügbar wird.',
  ),
  ga.classify(
    'gaerungsart',
    'Beruht das Lebensmittel oder der Vorgang auf alkoholischer Gärung oder auf Milchsäuregärung? Ordne zu.',
    ['Alkoholische Gärung', 'Milchsäuregärung'],
    [
      ['Aufgehen eines Hefeteigs', 0],
      ['Bierherstellung', 0],
      ['Entstehung von Sekt in der Flasche', 0],
      ['Sauerkraut', 1],
      ['Joghurt', 1],
      ['Milchsäurebildung in überlasteten Muskelzellen', 1],
    ],
    'Hefen bilden Ethanol und CO₂ und lassen Teig aufgehen oder Getränke perlen. Milchsäurebakterien säuern Kraut und Milch, und auch Muskelzellen bilden bei Sauerstoffmangel Laktat.',
    'Die Gärungsart wird vom Organismus und seinen Enzymen bestimmt. Beide Wege beginnen mit demselben Abbau der Glucose bis zum Pyruvat.',
  ),
  ga.classify(
    'atmung-vergleich',
    'Passt die Aussage zur Zellatmung oder zur Gärung? Ordne zu.',
    ['Zellatmung', 'Gärung'],
    [
      ['Benötigt Sauerstoff als Endakzeptor', 0],
      ['Liefert etwa 30 bis 32 ATP je Glucose', 0],
      ['Endprodukte sind CO₂ und Wasser', 0],
      ['Läuft ohne Sauerstoff ab', 1],
      ['Netto etwa 2 ATP je Glucose', 1],
      ['Endprodukt ist Ethanol oder Milchsäure', 1],
    ],
    'Die Atmung oxidiert Glucose vollständig und gewinnt viel ATP. Die Gärung baut unvollständig ab und liefert nur die ATP der Glykolyse.',
    'Beide Vorgänge beginnen mit der Glykolyse. Sie unterscheiden sich im Schicksal des Pyruvats und in der Menge der gewonnenen Energie.',
  ),
  ga.match(
    'begriffe',
    'Ordne die Begriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Bäckerhefe (Saccharomyces)', 'Lactobacillus', 'Pyruvat', 'NAD⁺'],
    [
      'Pilz, der Zucker zu Ethanol und CO₂ vergärt',
      'Bakterium, das aus Zucker Milchsäure bildet',
      'Zwischenprodukt der Glykolyse und Ausgangsstoff beider Gärungen',
      'Wird bei der Gärung zurückgebildet, damit die Glykolyse weiterlaufen kann',
    ],
    'Enzym der Fotolyse des Wassers',
    'Hefe und Milchsäurebakterien sind die wichtigsten Gärorganismen. Pyruvat ist das gemeinsame Zwischenprodukt, und das NAD⁺ wird laufend regeneriert.',
    'Die Gärung ist eng mit der Redoxchemie der Zelle verknüpft. Die Gärung hängt eng mit dem Haushalt der Redoxüberträger zusammen.',
  ),
  ga.curve(
    'temperatur',
    'Hefe vergärt Zucker in einer Nährlösung. Die Gärrate lässt sich über die Zahl der Gasbläschen je Minute bestimmen.',
    {
      question:
        'Zeichne die Gärrate von Bäckerhefe in Abhängigkeit von der Temperatur. In dieser Aufgabe liegt das Optimum bei etwa 35 °C, über 55 °C ist die Hefe geschädigt.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 12, step: 2, label: 'Gärrate (Bläschen/min)' },
      target: { type: 'samples', points: samples(gaerTemp, 0, 60, 60) },
      tolerance: { rel: 0.1 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 35, tol: 6 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Langsamer Anstieg bis etwa 35 °C, danach steiler Abfall auf null bei etwa 50 °C bis 55 °C.',
      explanation: 'Die Enzyme der Hefe arbeiten bis zum Optimum immer schneller. Bei hohen Temperaturen werden sie geschädigt, und die Gärung kommt zum Erliegen.',
    },
  ),
  ga.curve(
    'gasvolumen',
    'Im Gärröhrchen sammelt sich das entstehende CO₂ in einem Messzylinder. Das Gasvolumen kann in regelmäßigen Abständen abgelesen werden.',
    {
      question:
        'Zeichne das gesammelte Gasvolumen über 40 Minuten. In dieser Aufgabe beginnt die Gärung nach 10 Minuten und liefert danach gleichmäßig 0,5 mL je Minute.',
      xAxis: { min: 0, max: 40, step: 10, label: 'Zeit in Minuten' },
      yAxis: { min: 0, max: 16, step: 4, label: 'Gasvolumen in mL' },
      target: { type: 'samples', points: samples(gasVolumen, 0, 40, 40) },
      tolerance: { abs: 1.6 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: 0, tol: 1 },
        { type: 'passesThrough', x: 30, y: 10, tolX: 3, tolY: 1.6 },
      ],
      solution: 'Waagerecht bei 0 bis Minute 10, danach Gerade mit 0,5 mL je Minute bis 15 mL bei Minute 40.',
      explanation: 'Zu Beginn muss sich die Hefe an die Lösung anpassen. Danach entsteht gleichmäßig CO₂, und das Volumen wächst proportional zur Zeit.',
    },
  ),
  ga.curve(
    'substratkonzentration',
    'Wird die Zuckerkonzentration der Nährlösung erhöht, steht der Hefe mehr Substrat zur Verfügung. Die Zahl der Enzyme und ihre Geschwindigkeit sind aber begrenzt.',
    {
      question:
        'Zeichne die Gärrate der Hefe in Abhängigkeit von der Zuckerkonzentration der Lösung. In dieser Aufgabe nähert sich die Rate bei hoher Konzentration einem Höchstwert von etwa 12 Einheiten.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Zucker in g je 100 mL' },
      yAxis: { min: 0, max: 14, step: 2, label: 'Gärrate (Einheiten)' },
      target: { type: 'samples', points: samples(gaerSubstrat, 0, 30, 60) },
      tolerance: { rel: 0.1 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: 0, tol: 1.2 },
        { type: 'approaches', y: 11, tol: 1.5, from: 22 },
      ],
      solution: 'Steiler Anstieg bei kleinen Konzentrationen, dann abflachend und Annäherung an etwa 11 bis 12 Einheiten.',
      explanation: 'Bei wenig Zucker begrenzt das Substrat die Rate. Bei viel Zucker sind alle Enzyme ausgelastet, und die Rate steigt kaum noch an.',
    },
  ),
  ga.curve(
    'ethanolgehalt',
    'Hefezellen vergären im geschlossenen Gärfass den Zucker des Traubensafts. Der Alkohol, der dabei entsteht, wirkt ab einer gewissen Konzentration auch auf die Hefe selbst giftig.',
    {
      question:
        'Zeichne den Ethanolgehalt im Gärfass über 20 Tage. In dieser Aufgabe beginnt er bei 0 %, steigt zunächst rasch und bleibt bei etwa 12 % stehen, weil die Hefe dann kaum noch aktiv ist.',
      xAxis: { min: 0, max: 20, step: 4, label: 'Zeit in Tagen' },
      yAxis: { min: 0, max: 14, step: 2, label: 'Ethanol in Volumenprozent' },
      target: { type: 'samples', points: samples(ethanolGehalt, 0, 20, 40) },
      tolerance: { abs: 1.4 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: 0, tol: 1 },
        { type: 'approaches', y: 12, tol: 1.4, from: 14 },
      ],
      solution: 'Beginn bei 0, zunächst steil, später abflachend; ab etwa Tag 14 nahezu waagerecht bei etwa 12 %.',
      explanation: 'Mit der Zeit wird der Zucker knapp und das Ethanol hemmt die Hefe. Die Kurve nähert sich deshalb einem Grenzwert.',
    },
  ),
  ga.calc(
    'ethanol-masse',
    'Aus einem Mol Glucose (180 g) entstehen bei der alkoholischen Gärung zwei Mol Ethanol (je 46 g/mol). Wie viel Gramm Ethanol entstehen aus 180 g Glucose?',
    92,
    'g',
    '2 · 46 g = 92 g',
    'Aus einem Mol Glucose entstehen zwei Mol Ethanol, das sind 2 · 46 g = 92 g.',
    'Die Gleichung lautet C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. Die Massen der Produkte ergeben zusammen die Masse der Glucose.',
  ),
  ga.calc(
    'co2-volumen',
    'Aus 1 mol Glucose entstehen 2 mol CO₂. 1 mol Gas hat in dieser Aufgabe ein Volumen von 24 L. Wie viel Liter CO₂ entstehen aus 18 g Glucose (180 g/mol)?',
    4.8,
    'L',
    '18 g : 180 g/mol = 0,1 mol; 0,2 mol · 24 L/mol = 4,8 L',
    '18 g Glucose sind 0,1 mol. Daraus entstehen 0,2 mol CO₂, das sind 4,8 Liter.',
    'Das Volumen hängt von Druck und Temperatur ab. Bei Raumtemperatur nimmt ein Mol Gas etwa 24 Liter ein.',
  ),
  ga.calc(
    'blaeschen-rate',
    'Im Gärversuch zählt eine Gruppe in 5 Minuten 45 Gasbläschen. Wie viele Bläschen sind das je Minute?',
    9,
    'Bläschen je Minute',
    '45 : 5 = 9',
    'In 5 Minuten entstehen 45 Bläschen, das sind 9 je Minute.',
    'Die Zahl der Bläschen dient als einfaches Maß für die Gärrate. Die Bläschengröße ist nicht genau gleich, daher ist das Verfahren ungenau.',
  ),
  ga.calc(
    'atp-hefe',
    'Hefezellen vergären 50 Glucosemoleküle. Je Glucosemolekül entstehen netto 2 ATP. Wie viele ATP-Moleküle entstehen insgesamt?',
    100,
    'ATP',
    '50 · 2 = 100',
    'Bei 50 Glucosemolekülen und 2 ATP je Molekül entstehen 100 ATP.',
    'Weil die Ausbeute der Gärung gering ist, muss die Hefe viel Glucose umsetzen. Das erklärt die starke Gasentwicklung im Teig.',
  ),
  ga.cause(
    'folgen',
    'Welche Folge hat die Bedingung für den Stoffwechsel? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Eine Muskelzelle erhält bei intensiver Arbeit zu wenig Sauerstoff', 'Pyruvat wird zu Laktat reduziert, und NAD⁺ wird zurückgebildet'],
      ['Hefe wächst in einem luftdicht verschlossenen Fass', 'Ethanol und CO₂ entstehen, und ATP wird nur durch Gärung gewonnen'],
      ['Hefe erhält ausreichend Sauerstoff', 'Sie wechselt überwiegend zur Zellatmung und verbraucht weniger Zucker'],
    ],
    ['Die Hefe stellt ihren Stoffwechsel vollständig ein'],
    'Ob eine Zelle atmet oder gärt, hängt vom Sauerstoffangebot ab. Mit Sauerstoff nutzt sie den ergiebigeren Weg. Ohne Sauerstoff bleibt nur die Gärung.',
    'Hefen sind fakultative Anaerobier und beherrschen beide Wege. Diesen Wechsel nennt man Pasteur-Effekt.',
  ),
  ga.mc(
    'nad-regeneration',
    'Welche Aufgabe haben die letzten Schritte einer Gärung, bei denen Pyruvat umgesetzt wird?',
    'Sie bilden NAD⁺ zurück, sodass die Glykolyse weiterlaufen kann.',
    [
      'Sie liefern den Großteil des bei der Gärung insgesamt gewonnenen ATP.',
      'Sie bauen das entstehende CO₂ wieder zu Glucose auf und schließen so den Kreis.',
      'Sie bilden Sauerstoff, der in der Atmungskette gebraucht wird.',
    ],
    'Ohne Sauerstoff kann das gebildete NADH nicht in der Atmungskette oxidiert werden. Die Zelle nutzt deshalb die Umsetzung des Pyruvats zur Reoxidation.',
    'Die ATP-Ausbeute der Gärung stammt allein aus der Glykolyse. Für den Rest des Weges gilt, dass er keinen weiteren Energiegewinn bringt.',
  ),
  ga.multi(
    'milchsaeure-produkte',
    'Welche Lebensmittel entstehen durch Milchsäuregärung? Wähle alle zutreffenden aus.',
    ['Joghurt', 'Sauerkraut', 'Saure Gurken in Salzlake'],
    ['Brot aus Hefeteig', 'Wein', 'Frisch gepresster Apfelsaft'],
    'Milchsäurebakterien senken den pH-Wert und machen die Lebensmittel haltbar. Brot und Wein gehen auf Hefe zurück, Presssaft ist unvergoren.',
    'Gärung ist eine der ältesten Methoden der Lebensmittelkonservierung. Durch die Säure werden Fäulnisbakterien gehemmt.',
  ),
  ga.text(
    'glykolyse',
    'Wie heißt der gemeinsame Anfangsabschnitt von Atmung und Gärung, bei dem Glucose zu Pyruvat abgebaut wird? Gib den Fachbegriff ein.',
    ['Glykolyse', 'Glycolyse'],
    'Glykolyse',
    'Dieser Abschnitt läuft im Cytoplasma ab und braucht keinen Sauerstoff. Er liefert netto zwei ATP je Glucose.',
    'Die Reaktionsfolge ist in fast allen Lebewesen vorhanden und gilt als sehr alt. Das Pyruvat wird je nach Bedingungen unterschiedlich weiterverwendet.',
  ),
  ga.mc(
    'kalkwasser',
    'Das Gas aus einem Gärröhrchen wird in Kalkwasser geleitet. Das Kalkwasser trübt sich. Was weist das nach?',
    'Dass bei der Gärung Kohlenstoffdioxid entsteht.',
    ['Dass bei der Gärung Sauerstoff gebildet wird.', 'Dass bei der Gärung Ethanol verdampft.', 'Dass bei der Gärung Wasserstoff entsteht.'],
    'Kohlenstoffdioxid reagiert mit Kalkwasser zu festem, weißem Calciumcarbonat. Die Trübung ist deshalb ein einfacher Nachweis.',
    'Der Ethanolnachweis ist aufwendiger und wird meist über Geruch oder chemische Tests geführt. Das Gas im Röhrchen besteht überwiegend aus CO₂.',
  ),
  ga.cloze(
    'alk-produkte',
    'Ergänze die fehlenden Begriffe.',
    'Bei der alkoholischen Gärung entstehen aus Glucose ___ und ___ .',
    [['Ethanol', 'Alkohol', 'Ethylalkohol'], ['Kohlenstoffdioxid', 'CO₂', 'CO2', 'Kohlendioxid']],
    'Aus einem Molekül Glucose entstehen zwei Moleküle Ethanol und zwei Moleküle Kohlenstoffdioxid.',
    'Die Hefe nutzt diese Reaktion, um Energie ohne Sauerstoff zu gewinnen. Das CO₂ lässt Teig aufgehen und Getränke schäumen.',
  ),
)

// ═══ Fließgewässer ═════════════════════════════════════════════════════════════

const fl = bank('ergB4', 'fliess', 'Wikipedia: Fließgewässer', 'https://de.wikipedia.org/wiki/Flie%C3%9Fgew%C3%A4sser')

const o2Sack = (x: number): number =>
  x < 4 ? 10 : 10 - 12.67 * (Math.exp(-(x - 4) / 8) - Math.exp(-(x - 4) / 1.5))
const bachTemp = (x: number): number => 6 + 10 * (1 - Math.exp(-x / 60))

const FLIESSGEWAESSER = gen(
  fl.classify(
    'zeigerarten',
    'Welcher Gewässergüte entspricht das Vorkommen der Art? Ordne zu.',
    ['Gering belastet (I–II)', 'Kritisch belastet (II–III)', 'Sehr stark verschmutzt (III–IV)'],
    [
      ['Steinfliegenlarve', 0],
      ['Bachflohkrebs', 0],
      ['Wasserassel', 1],
      ['Rollegel', 1],
      ['Rote Zuckmückenlarve', 2],
      ['Schlammröhrenwurm', 2],
    ],
    'Steinfliegenlarven und Bachflohkrebse brauchen sauberes, sauerstoffreiches Wasser. Wasserasseln und Egel vertragen mehr organische Belastung. Zuckmückenlarven und Schlammröhrenwürmer leben auch bei Sauerstoffmangel.',
    'Zeigerorganismen werden nach ihrer Empfindlichkeit gegen organische Belastung eingestuft. Aus ihrem Vorkommen lässt sich die Gewässergüte abschätzen.',
  ),
  fl.sort(
    'gueteklassen',
    'Ordne die Gewässergüteklassen von der besten zur schlechtesten Wasserqualität.',
    ['Güteklasse I: unbelastet bis gering belastet', 'Güteklasse II: mäßig belastet', 'Güteklasse III: stark verschmutzt', 'Güteklasse IV: übermäßig verschmutzt'],
    'Mit steigender Güteklasse nimmt die Belastung mit organischen Stoffen zu und der Sauerstoffgehalt ab. Die Artenzusammensetzung verändert sich entsprechend.',
    'Die Einteilung beruht auf dem Saprobiensystem. Zwischenstufen wie I–II oder II–III verfeinern die Skala.',
  ),
  fl.sort(
    'zonierung',
    'Ordne die Regionen eines Fließgewässers von der Quelle bis zur Mündung.',
    ['Forellenregion', 'Äschenregion', 'Barbenregion', 'Brachsenregion'],
    'Im Oberlauf sind das Wasser kalt und die Strömung schnell. Je weiter es flussabwärts geht, desto wärmer und langsamer wird das Wasser, und die Fischarten wechseln.',
    'Die Regionen sind nach Leitfischarten benannt. Die Grenzen sind fließend und hängen von Gefälle, Temperatur und Sauerstoff ab.',
  ),
  fl.curve(
    'sauerstoffsack',
    'Gelangen organische Abwässer in einen Bach, bauen Bakterien sie unter Sauerstoffverbrauch ab. Weiter flussabwärts wird der Sauerstoff aus der Luft und von Pflanzen wieder nachgeliefert.',
    {
      question:
        'Zeichne den Sauerstoffgehalt eines Baches über 20 km Fließstrecke. In dieser Aufgabe beträgt er vor der Einleitung bei km 4 etwa 10 mg/L, fällt danach auf ein Minimum von etwa 3 mg/L und steigt flussabwärts wieder an.',
      xAxis: { min: 0, max: 20, step: 4, label: 'Fließstrecke in km' },
      yAxis: { min: 0, max: 12, step: 2, label: 'Sauerstoff in mg/L' },
      target: { type: 'samples', points: samples(o2Sack, 0, 20, 80) },
      tolerance: { abs: 1.3 },
      xTolerance: 0.04,
      features: [
        { type: 'startsAt', y: 10, tol: 1.3 },
        { type: 'minimum', x: 7.1, tol: 2.5 },
        { type: 'extremaCount', kind: 'min', count: 1 },
      ],
      solution: 'Waagerecht bei 10 mg/L bis km 4, Absinken auf etwa 3 mg/L bei km 7, danach langsamer Anstieg auf etwa 8 mg/L bei km 20.',
      explanation: 'Der bakterielle Abbau verbraucht Sauerstoff, sodass ein Sauerstoffloch entsteht. Mit sinkender Belastung und neuem Eintrag erholt sich der Gehalt (Selbstreinigung).',
    },
  ),
  fl.curve(
    'wassertemperatur',
    'Ein Bach beginnt an einer kühlen Quelle. Auf dem Weg zur Mündung erwärmt er sich durch Sonne und Umgebung, besonders dort, wo Ufergehölze fehlen.',
    {
      question:
        'Zeichne die Wassertemperatur entlang eines Fließgewässers von der Quelle bis 100 km flussabwärts. In dieser Aufgabe beträgt sie an der Quelle 6 °C, steigt zunächst deutlich und nähert sich dann etwa 14 °C.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Fließstrecke in km' },
      yAxis: { min: 4, max: 20, step: 4, label: 'Wassertemperatur in °C' },
      target: { type: 'samples', points: samples(bachTemp, 0, 100, 50) },
      tolerance: { abs: 1.6 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: 6, tol: 1.6 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 100, minChange: 4 },
      ],
      solution: 'Beginn bei 6 °C, stetiger Anstieg, am Anfang steiler, gegen Ende etwa 14 °C.',
      explanation: 'Im Oberlauf erwärmt sich das Wasser schnell, weil es kalt ist. Weiter unten gleicht es sich der Lufttemperatur an. Mit der Temperatur ändern sich auch Sauerstoffgehalt und Fischarten.',
    },
  ),
  fl.classify(
    'stroemung-anpassung',
    'Wie schützt sich das Tier vor der Strömung? Ordne die Anpassung zu.',
    ['Festhalten oder Beschweren', 'Strömungsgünstige Körperform'],
    [
      ['Haftscheibe am Körperende eines Egels', 0],
      ['Köcher aus kleinen Steinchen bei der Köcherfliegenlarve', 0],
      ['Krallen zum Festklammern bei Eintagsfliegenlarven', 0],
      ['Abgeflachter Körper der Steinfliegenlarve', 1],
      ['Spindelförmiger Körper der Bachforelle', 1],
      ['Sehr niedrige Körperhöhe eines Strudelwurms', 1],
    ],
    'Haftorgane, Krallen und schwere Köcher verhindern das Abdriften. Flache oder stromlinienförmige Körper bieten der Strömung wenig Widerstand.',
    'Tiere schneller Gewässer sind rheophil, sie bevorzugen die Strömung. Viele leben in der Grenzschicht dicht am Boden, wo die Strömung schwächer ist.',
  ),
  fl.match(
    'begriffe',
    'Ordne die Begriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Saprobie', 'Selbstreinigung', 'BSB₅', 'Rheophil'],
    [
      'Belastung eines Gewässers mit abbaubaren organischen Stoffen',
      'Abbau von Verunreinigungen durch Mikroorganismen im Gewässer',
      'Sauerstoffmenge, die Mikroorganismen in 5 Tagen zum Abbau verbrauchen',
      'Strömung liebend',
    ],
    'Erwärmung des Wassers durch Kühlwasser',
    'Die Saprobie beschreibt die organische Belastung, BSB₅ misst ihre Wirkung auf den Sauerstoff. Rheophile Arten leben gern in strömendem Wasser, und Selbstreinigung bezeichnet den bakteriellen Abbau.',
    'Diese Begriffe bilden die Grundlage der Gewässergütebeurteilung. Der BSB₅ wird im Labor bei 20 °C über fünf Tage gemessen.',
  ),
  fl.cause(
    'eingriffe',
    'Welche Folge hat der Eingriff für das Fließgewässer? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Ungeklärte Abwässer fließen in den Bach', 'Bakterien verbrauchen beim Abbau viel Sauerstoff, empfindliche Arten verschwinden'],
      ['Ufergehölze beschatten den Bach', 'Das Wasser bleibt kühl und kann mehr Sauerstoff lösen'],
      ['Der Bach wird begradigt und mit Beton befestigt', 'Strukturvielfalt und Artenzahl nehmen ab'],
    ],
    ['Die Wassertemperatur sinkt durch das Betonbett immer'],
    'Belastung, Beschattung und Ausbau verändern die Lebensbedingungen. Kühles Wasser enthält mehr gelösten Sauerstoff, und strukturreiche Ufer bieten viele Nischen.',
    'Die Gewässerstruktur wird neben der Wasserqualität bewertet. Naturnahe Bäche haben Kiesbänke, Wurzeln, Totholz und unterschiedliche Strömung.',
  ),
  fl.calc(
    'saprobienindex',
    'Vereinfachter Saprobienindex: Art A (Saprobienwert 1,0) kommt mit der Häufigkeit 3 vor, Art B (Wert 2,0) mit der Häufigkeit 1. Der Index ist der gewichtete Mittelwert der Saprobienwerte. Wie groß ist er?',
    1.25,
    '',
    '(1,0 · 3 + 2,0 · 1) : (3 + 1) = 5 : 4 = 1,25',
    'Die Summe aus Wert mal Häufigkeit ist 3 + 2 = 5. Geteilt durch die Gesamthäufigkeit 4 ergibt das 1,25.',
    'Der Index fasst Zeigerarten zu einer Zahl zusammen, die der Güteklasse entspricht. Werte um 1 bis 2 zeigen eine geringe bis mäßige Belastung an.',
  ),
  fl.calc(
    'sauerstoffsaettigung',
    'Wasser mit 10 °C kann in dieser Aufgabe höchstens 11,3 mg/L Sauerstoff lösen. Gemessen werden 9,04 mg/L. Wie viel Prozent beträgt die Sauerstoffsättigung?',
    80,
    '%',
    '9,04 : 11,3 = 0,8 = 80 %',
    '9,04 geteilt durch 11,3 ergibt 0,8, also 80 % der möglichen Sättigung.',
    'Warmes Wasser kann weniger Sauerstoff lösen als kaltes. Eine Sättigung unter 100 % zeigt, dass Sauerstoff verbraucht wurde oder noch nicht nachgeliefert ist.',
  ),
  fl.calc(
    'abfluss',
    'Ein Bach ist 4 m breit, im Mittel 0,5 m tief und fließt mit 0,6 m/s. Der Abfluss ist das Produkt aus Querschnittsfläche und Fließgeschwindigkeit. Wie viel m³ fließen in jeder Sekunde vorbei?',
    1.2,
    'm³/s',
    '4 · 0,5 · 0,6 = 1,2',
    'Die Querschnittsfläche ist 4 m · 0,5 m = 2 m². Mit 0,6 m/s ergibt das 1,2 m³ je Sekunde.',
    'Der Abfluss wird mit Messlatten und Strömungsmessgerät bestimmt. Er schwankt je nach Jahreszeit und Niederschlag stark.',
  ),
  fl.multi(
    'abiotisch',
    'Welche der genannten Größen sind abiotische Faktoren eines Fließgewässers? Wähle alle zutreffenden aus.',
    ['Strömungsgeschwindigkeit', 'Wassertemperatur', 'Sauerstoffgehalt', 'pH-Wert'],
    ['Dichte der Bachflohkrebse', 'Konkurrenz um Nahrung', 'Fraßdruck durch Forellen'],
    'Strömung, Temperatur, Sauerstoff und pH-Wert gehören zur unbelebten Umwelt. Dichte, Konkurrenz und Fraß beschreiben Einflüsse von Lebewesen.',
    'Die Messung abiotischer Faktoren ist ein Teil jeder Gewässeruntersuchung. Sie ergänzt die Bestimmung der Tiere.',
  ),
  fl.mc(
    'sauerstoff-oberlauf',
    'Warum enthält ein kalter, schnell fließender Gebirgsbach meist viel gelösten Sauerstoff?',
    'Kaltes Wasser löst mehr Gas, und die Turbulenz mischt viel Luft ein.',
    [
      'Im Gebirge gibt es mehr Sauerstoff in der Luft.',
      'Die Fische im Gebirgsbach geben besonders viel Sauerstoff ab.',
      'Das Wasser enthält Sauerstoff aus gelösten Mineralien.',
    ],
    'Mit steigender Temperatur nimmt die Löslichkeit von Gasen ab. Wirbel und Verwirbelungen vergrößern die Kontaktfläche mit der Luft.',
    'Anspruchsvolle Arten wie Forellen und Steinfliegenlarven sind auf hohe Sauerstoffgehalte angewiesen. Sie verschwinden, wenn Wasser sich erwärmt oder belastet wird.',
  ),
  fl.text(
    'zeigerorganismen',
    'Wie nennt man Lebewesen, deren Vorkommen auf bestimmte Umweltbedingungen oder eine bestimmte Wasserqualität hinweist? Gib den Fachbegriff ein.',
    ['Zeigerorganismen', 'Zeigerorganismus', 'Bioindikatoren', 'Bioindikator', 'Zeigerarten', 'Indikatororganismen'],
    'Zeigerorganismen (Bioindikatoren)',
    'Man kann solche Lebewesen gezielt einsetzen, um Umweltveränderungen zu erfassen. Besonders geeignet sind Arten mit enger Toleranz.',
    'Biologische Untersuchungen erfassen die Gesamtwirkung von Belastungen über längere Zeit. Chemische Messungen zeigen dagegen den Zustand zum Zeitpunkt der Probe.',
  ),
  fl.food(
    'rollen-bach',
    'Im Bach beginnt die Nahrungskette oft mit Algen, die auf Steinen wachsen. Die Rollen ergeben sich aus der Stellung im Energiefluss.',
    {
      question: 'Ordne jedem Lebewesen eines Bachs seine Rolle im Nahrungsnetz zu.',
      nodes: [
        { id: 'alge', label: 'Kieselalgen', level: 0, col: 0.6 },
        { id: 'eintag', label: 'Eintagsfliege', level: 1, col: 1.2 },
        { id: 'forelle', label: 'Bachforelle', level: 2, col: 2.2 },
        { id: 'otter', label: 'Fischotter', level: 3, col: 3.2 },
        { id: 'bakt', label: 'Schlammbakterien', level: 0, col: 3.5 },
      ],
      roles: { alge: 'producer', eintag: 'consumer1', forelle: 'consumer2', otter: 'consumer3', bakt: 'decomposer' },
      solution:
        'Kieselalgen: Produzent; Eintagsfliege: Konsument 1. Ordnung; Bachforelle: Konsument 2. Ordnung; Fischotter: Konsument 3. Ordnung; Bakterien im Schlamm: Destruent.',
      explanation: 'Die Larve weidet Algen ab, die Forelle frisst Larven und der Fischotter erbeutet Forellen. Bakterien im Schlamm zersetzen abgestorbenes Material.',
    },
  ),
)

export const BIOLOGIE_GK11_NEU_ERG_B4_GENERATORS: Record<string, Topic['generate']> = {
  'bi-gk-lbw-wueste__neu': WUESTE,
  'bi-gk-lbw-energie__neu': ENERGIE,
  'bi-gk-lbw-gaerung__neu': GAERUNG,
  'bi-gk-lbw-fliesgewaesser__neu': FLIESSGEWAESSER,
}
