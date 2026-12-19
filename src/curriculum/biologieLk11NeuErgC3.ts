/**
 * Biologie Jahrgangsstufe 11 Leistungskurs (Gymnasium Sachsen), Wahlbereiche – Ergänzung C3:
 * lbw-wueste__neu, lbw-urban__neu, lbw-bioindikation__neu, lbw-rohstoffe__neu, lbw-energie__neu.
 * Werkzeugkasten `bank` aus `biologieLk11NeuErgB.ts`. Abgrenzung zum Grundkurs (biologieGk11NeuErgB4.ts): hier Vertiefung
 * mit CAM-Biochemie, Tagesgängen, Saprobienindex-Rechnung, Zellwandchemie und Kalorimetrie (RQ, kalorisches Äquivalent).
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Keine Bilder.
 */
import type { Topic } from './types'
import { bank, gen, samples, G } from './biologieLk11NeuErgB'

// ═══ lbw Leben in der Wüste ═══════════════════════════════════════════════════════

const wu = bank('ergC3', 'wueste', 'Wikipedia: Crassulaceen-Säurestoffwechsel', 'https://de.wikipedia.org/wiki/Crassulaceen-S%C3%A4urestoffwechsel')

const malat = (h: number): number => 50 + 40 * Math.cos((2 * Math.PI * (h - 6)) / 24)
const kamelTemperatur = (h: number): number => 37.5 + 3.5 * Math.cos((2 * Math.PI * (h - 16)) / 24)

const WUESTE = gen(
  wu.curve(
    'malat-tagesgang',
    'Bei CAM-Pflanzen wird CO₂ nachts in Form von Malat in der Vakuole gespeichert und tagsüber wieder freigesetzt. Der Gehalt an organischen Säuren folgt daher einem Tagesgang.',
    {
      question:
        'Zeichne den Malatgehalt im Zellsaft einer Sukkulente über 24 Stunden. In dieser Aufgabe liegt das Maximum (90 relative Einheiten) um 6 Uhr, das Minimum (10 Einheiten) um 18 Uhr.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Malat in relativen Einheiten' },
      target: { type: 'samples', points: samples(malat, 0, 24, 48) },
      tolerance: { abs: 12 },
      xTolerance: 0.04,
      features: [
        { type: 'maximum', x: 6, tol: 3 },
        { type: 'minimum', x: 18, tol: 3 },
      ],
      solution: 'Wellenkurve mit Maximum bei 6 Uhr (etwa 90) und Minimum bei 18 Uhr (etwa 10).',
      explanation: 'Während der Nacht wird CO₂ gebunden und als Säure gespeichert, tagsüber wird das gespeicherte CO₂ für den Calvin-Zyklus verbraucht.',
    },
  ),
  wu.curve(
    'kamel-temperatur',
    'Kamele können ihre Körpertemperatur bei Wassermangel schwanken lassen und sparen dadurch Schweiß. Die Temperatur folgt dem Tagesgang der Umgebung.',
    {
      question:
        'Ein Kamel ohne Wasser hat in dieser Aufgabe nachts um 4 Uhr eine Körpertemperatur von etwa 34 °C und am späten Nachmittag um 16 Uhr etwa 41 °C. Zeichne die Körpertemperatur über 24 Stunden.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Uhrzeit in h' },
      yAxis: { min: 33, max: 42, step: 1, label: 'Körpertemperatur in °C' },
      target: { type: 'samples', points: samples(kamelTemperatur, 0, 24, 48) },
      tolerance: { abs: 1 },
      xTolerance: 0.04,
      features: [
        { type: 'maximum', x: 16, tol: 3 },
        { type: 'minimum', x: 4, tol: 3 },
      ],
      solution: 'Wellenkurve mit Minimum bei etwa 34 °C um 4 Uhr und Maximum bei etwa 41 °C um 16 Uhr.',
      explanation: 'Das Tier speichert tagsüber Wärme im Körper, statt sie durch Verdunstung abzuführen. Nachts gibt es die Wärme an die kühle Umgebung ab.',
    },
  ),
  wu.calc(
    'oxidationswasser',
    'Beim Abbau von Fett entsteht in dieser Aufgabe je 1 g Fett etwa 1,07 g Wasser. Ein Tier baut 200 g Fett vollständig ab. Wie viel g Oxidationswasser entstehen?',
    214,
    'g',
    '200 · 1,07 = 214',
    'Die Masse des Fettes wird mit der Wassermenge je Gramm multipliziert.',
    'Das Wasser entsteht bei der Zellatmung aus dem Wasserstoff der Fettmoleküle. Es steht dem Tier zusätzlich zur Wasseraufnahme mit Nahrung und Getränk zur Verfügung.',
  ),
  wu.calc(
    'wasserbilanz',
    'Eine Wüstenspringmaus nimmt in dieser Aufgabe täglich 1,5 mL Oxidationswasser und 0,5 mL Wasser aus Samen auf. Sie verliert 0,6 mL über den Urin und 0,1 mL über den Kot. Wie viel mL Wasser darf sie durch Verdunstung verlieren, damit die Bilanz ausgeglichen ist?',
    1.3,
    'mL',
    '1,5 + 0,5 − 0,6 − 0,1 = 1,3',
    'Aufnahme und Abgabe müssen gleich groß sein, daher wird die Differenz bestimmt.',
    'Wüstentiere decken ihren Bedarf oft ohne zu trinken. Ihre Niere bildet einen stark konzentrierten Harn.',
  ),
  wu.calc(
    'wasserbedarf',
    'Zum Aufbau von 1 g Trockenmasse verbraucht eine C₃-Pflanze in dieser Aufgabe 500 g Wasser, eine CAM-Pflanze 50 g. Wie viel kg Wasser spart die CAM-Pflanze beim Aufbau von 20 g Trockenmasse?',
    9,
    'kg',
    '(500 − 50) g · 20 = 9000 g = 9 kg',
    'Man bildet die Differenz je Gramm Trockenmasse und multipliziert mit 20.',
    'Der geringe Wasserbedarf beruht darauf, dass die Spaltöffnungen nachts geöffnet sind. Dann ist die Luft kühl und die Verdunstung gering.',
  ),
  wu.match(
    'anpassung',
    'Ordne den Anpassungen von Wüstenpflanzen ihre Wirkung zu. Eine Wirkung passt zu keiner Anpassung.',
    ['Sukkulenz', 'Pfahlwurzel', 'Flachwurzelnetz', 'Ephemere Lebensweise'],
    [
      'Wasserspeicherung im Gewebe',
      'Erschließt tiefes Grundwasser',
      'Fängt seltene Regenfälle rasch auf',
      'Vollendet den Lebenszyklus in einer kurzen Feuchtphase',
    ],
    'Große, dünne Blätter verdunsten besonders viel Wasser und kühlen so die Pflanze',
    'Wüstenpflanzen lösen das Problem knappen Wassers mit sehr verschiedenen Strategien. Sie speichern, erschließen, nutzen kurzfristig oder überdauern als Samen.',
    'Ephemere Pflanzen keimen nur nach ausreichendem Regen und blühen innerhalb weniger Wochen. Dazwischen überdauern ihre Samen viele Trockenjahre.',
  ),
  wu.classify(
    'tiere',
    'Handelt es sich um eine Verhaltensanpassung oder um eine körperliche (physiologische) Anpassung an Wasserknappheit? Ordne zu.',
    ['Verhaltensanpassung', 'Physiologische Anpassung'],
    [
      ['Aktivität in der Nacht', 0],
      ['Aufenthalt im Bau während der Tageshitze', 0],
      ['Suche von Schatten', 0],
      ['Stark konzentrierter Harn', 1],
      ['Sehr trockener Kot', 1],
      ['Zulassen von Schwankungen der Körpertemperatur', 1],
    ],
    'Verhalten wirkt von außen auf die Umgebungsbedingungen, physiologische Anpassungen verändern die Abläufe im Körper. Viele Arten kombinieren beide Möglichkeiten.',
    'Die Verlagerung der Aktivität in die Nacht spart Wasser, weil Verdunstung bei kühler Luft geringer ist. Zugleich ist die Gefahr durch Überhitzung geringer.',
  ),
  wu.cause(
    'blatt-anpassung',
    'Welche Wirkung hat das Merkmal für den Wasserhaushalt? Ordne jedem Merkmal die passende Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Dicke Wachsschicht auf der Oberfläche', 'Die Verdunstung durch die Blattoberfläche ist stark verringert'],
      ['Eingesenkte Spaltöffnungen mit Haaren', 'Eine feuchte Luftschicht schützt vor Wasserverlust durch Wind'],
      ['Dornen statt Blattspreiten', 'Die verdunstende Oberfläche ist klein'],
    ],
    ['Möglichst viele große Spaltöffnungen an der Blattoberseite erhöhen die Kühlung im Sonnenlicht'],
    'Die Verdunstung hängt von Oberfläche, Luftbewegung und Dicke der Barriere ab. Viele Wüstenpflanzen senken sie durch mehrere Merkmale gleichzeitig.',
    'Die Merkmale verringern aber auch den Gasaustausch. Pflanzen müssen daher zwischen Wasserersparnis und CO₂-Aufnahme abwägen.',
  ),
  wu.sort(
    'cam-ablauf',
    'Bringe die Schritte des CAM-Stoffwechsels in die richtige Reihenfolge, beginnend in der Nacht.',
    [
      'Spaltöffnungen öffnen sich und CO₂ strömt ein',
      'PEP-Carboxylase fixiert CO₂ zu Oxalacetat und Malat',
      'Malat wird in der Vakuole gespeichert',
      'Tagsüber sind die Spaltöffnungen geschlossen, Malat wird decarboxyliert',
      'Das freigesetzte CO₂ geht in den Calvin-Zyklus ein',
    ],
    'Die erste Fixierung findet nachts statt, die zweite bei Licht im Calvin-Zyklus. Beide sind zeitlich getrennt.',
    'Die zeitliche Trennung ermöglicht Fotosynthese bei geschlossenen Spaltöffnungen. Bei C₄-Pflanzen sind die beiden Schritte dagegen räumlich getrennt.',
  ),
  wu.multi(
    'cam-merkmale',
    'Welche Aussagen treffen auf CAM-Pflanzen zu?',
    [
      'CO₂ wird überwiegend nachts aufgenommen',
      'Der Zellsaft ist am Morgen besonders sauer',
      'Tagsüber sind die Spaltöffnungen weitgehend geschlossen',
    ],
    [
      'Die Rubisco fixiert CO₂ vorwiegend nachts',
      'Malat wird am Tag in großen Mengen neu gebildet',
      'Die Wachstumsrate ist stets höher als bei C₃-Pflanzen',
    ],
    'Die Speicherung von CO₂ in organischen Säuren verändert den Säuregehalt der Zellen im Tagesverlauf. Für die Fotosynthese wird das gespeicherte CO₂ später wieder genutzt.',
    'Wegen der begrenzten Speicherkapazität wachsen CAM-Pflanzen meist langsam. Sie sind dafür an trockenen Standorten konkurrenzfähig.',
  ),
  wu.mc(
    'saeurerhythmus',
    'Blätter einer Agave schmecken am frühen Morgen deutlich saurer als am späten Nachmittag. Wie lässt sich das erklären?',
    'Während der Nacht wird CO₂ als Säure gespeichert, tagsüber wird die Säure wieder abgebaut.',
    [
      'Während der Nacht wird die Pflanze von Bakterien besiedelt, die organische Säuren auf der Oberfläche bilden.',
      'Während des Tages nimmt die Pflanze Säuren aus dem Boden auf, die ihr am Abend den Geschmack verleihen.',
      'Während des Tages wird CO₂ bevorzugt als Säure gespeichert, nachts wird sie in Kohlenhydrate eingebaut.',
    ],
    'Der Säuregehalt der Vakuole schwankt im Rhythmus von Aufnahme und Verbrauch. Das lässt sich im Experiment durch Titration des Presssaftes nachweisen.',
    'Der Tagesgang des pH-Wertes ist ein Kennzeichen dieser Stoffwechselform. Er wurde zuerst an Blättern von Dickblattgewächsen untersucht.',
  ),
  wu.mc(
    'hoecker',
    'Der Höcker eines Dromedars gilt als „Wasserspeicher“. Was ist dort tatsächlich gespeichert, und wie hilft es dem Tier?',
    'Fettgewebe, bei dessen Abbau Energie und Oxidationswasser frei werden.',
    [
      'Wasser in einer großen Blase, aus der das Tier bei Durst Flüssigkeit in den Magen pumpt.',
      'Luft, die über die Lunge zugeführt wird und die Körpertemperatur in der Hitze senkt.',
      'Blut, das nachts gespeichert und tagsüber gleichmäßig in den Körper abgegeben wird.',
    ],
    'Fett lagert viel Energie auf kleinem Raum. Als Depot am Rücken erschwert es die Wärmeabgabe des Körpers nicht.',
    'Das Kamel übersteht Wassermangel vor allem durch geringe Verluste und hohe Toleranz gegenüber Wasserverlust. Es kann in kurzer Zeit sehr große Mengen Wasser trinken.',
  ),
  wu.text(
    'sukkulenz',
    'Pflanzen mit wasserspeicherndem Gewebe in Blättern oder Sprossen nennt man ____.',
    ['Sukkulenten', 'Sukkulente', 'sukkulente Pflanzen'],
    'Sukkulenten',
    'Beispiele sind Kakteen, Agaven und manche Wolfsmilchgewächse. Ihr Speichergewebe quillt bei Regen und schrumpft in Trockenzeiten.',
    'Gemeinsam ist ihnen meist eine kleine Oberfläche im Verhältnis zum Volumen. Dadurch verlieren sie weniger Wasser.',
  ),
  wu.cloze(
    'fett-wasser',
    'Ergänze die Aussage zum Stoffwechsel von Wüstentieren.',
    'Beim Abbau von Fett entstehen durch die Zellatmung neben Kohlenstoffdioxid auch ___ und Energie in Form von ___.',
    [['Wasser', 'H2O', 'H₂O'], ['ATP']],
    'Fett enthält viel Wasserstoff, der bei der Oxidation mit Sauerstoff zu Wasser reagiert. Die frei werdende Energie wird teilweise in einem Energieüberträger gespeichert.',
    'Der Umfang dieser Wasserbildung ist bei Wüstentieren ein wichtiger Beitrag zur Bilanz. Er löst das Problem aber nicht allein, weil für die Atmung Wasser verdunstet.',
  ),
  wu.food(
    'wuestenkette',
    'In Wüsten sind Nahrungsketten oft kurz, weil die Pflanzenproduktion gering ist. Viele Tiere fressen Samen und werden selbst von nachtaktiven Jägern erbeutet.',
    {
      question: 'Zeichne die Nahrungskette einer Sandwüste.',
      variant: 'chain',
      nodes: [
        { id: 'gras', label: 'Wüstengräser' },
        { id: 'maus', label: 'Springmaus' },
        { id: 'fennek', label: 'Fennek' },
      ],
      solution: 'Wüstengräser → Springmaus → Fennek',
      explanation: 'Die Springmaus frisst Samen der Gräser, der Fennek jagt Nagetiere wie die Springmaus.',
    },
  ),
)

// ═══ lbw Urbane Ökologie ══════════════════════════════════════════════════════════

const ur = bank('ergC3', 'urban', 'Wikipedia: Stadtökologie', 'https://de.wikipedia.org/wiki/Stadt%C3%B6kologie')

const waermeinsel = (x: number): number => 12 + 5 * G(x, 0, 6)

const URBAN = gen(
  ur.curve(
    'waermeinsel-profil',
    'In Städten ist es nachts wärmer als im Umland. Der Unterschied ist im dicht bebauten Zentrum am größten und nimmt zum Stadtrand hin ab.',
    {
      question:
        'Zeichne den Temperaturverlauf in einer klaren Sommernacht entlang eines Querschnitts durch eine Stadt. Im Umland (±10 km vom Zentrum) liegt die Temperatur in dieser Aufgabe bei etwa 12 °C, im Zentrum bei etwa 17 °C.',
      xAxis: { min: -10, max: 10, step: 5, label: 'Abstand vom Zentrum in km' },
      yAxis: { min: 10, max: 18, step: 2, label: 'Temperatur in °C' },
      target: { type: 'samples', points: samples(waermeinsel, -10, 10, 60) },
      tolerance: { abs: 1.2 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 0, tol: 3 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Glockenförmige Kurve mit Maximum von etwa 17 °C im Zentrum, zum Rand hin auf etwa 12 °C abfallend.',
      explanation: 'Im Zentrum speichern Gebäude und Straßen tagsüber Wärme, die nachts langsam abgegeben wird. Außerdem fehlt dort Verdunstungskühlung durch Pflanzen.',
    },
  ),
  ur.calc(
    'versiegelung',
    'Ein Stadtgebiet von 4 km² ist zu 60 % versiegelt. Es fallen 30 mm Regen (30 Liter je m²). Wie viel m³ Regenwasser treffen auf versiegelte Flächen?',
    72000,
    'm³',
    '4 km² · 0,6 = 2 400 000 m²; 2 400 000 m² · 0,03 m = 72 000 m³',
    'Man bestimmt die versiegelte Fläche und multipliziert sie mit der Niederschlagshöhe in Metern.',
    'Dieses Wasser kann nicht versickern und fließt über die Kanalisation ab. Bei Starkregen führt das zu Überlastungen und zu Überflutungen.',
  ),
  ur.calc(
    'waermeinsel-differenz',
    'Nachts misst man im Stadtzentrum 18 °C und im Umland 13 °C. Wie groß ist die Stärke der städtischen Wärmeinsel in Kelvin?',
    5,
    'K',
    '18 − 13 = 5',
    'Die Differenz der Temperaturen ergibt die Stärke der Wärmeinsel.',
    'In sehr großen Städten kann der Unterschied bei windstillem Wetter sogar mehr als 8 K betragen. Er ist ein wichtiger Indikator für das Stadtklima.',
  ),
  ur.calc(
    'verdunstungskuehlung',
    'Beim Verdunsten von 1 Liter Wasser wird in dieser Aufgabe eine Energie von 2,4 MJ aufgenommen. Ein Baum verdunstet an einem Sommertag 100 Liter. Wie viel MJ Wärme entzieht er damit der Umgebung?',
    240,
    'MJ',
    '100 · 2,4 = 240',
    'Die Menge verdunsteten Wassers wird mit der Verdampfungsenergie multipliziert.',
    'Die Verdunstung durch Pflanzen kühlt die Luft spürbar. Stadtbäume sind daher wichtig für ein erträgliches Stadtklima.',
  ),
  ur.calc(
    'gruenanteil',
    'Eine Stadt hat eine Fläche von 150 km². Davon sind 36 km² Parks, Friedhöfe und Gärten. Wie viel Prozent der Stadtfläche sind Grünflächen?',
    24,
    '%',
    '36 : 150 = 0,24 = 24 %',
    'Der Flächenanteil wird als Prozentsatz der Gesamtfläche angegeben.',
    'Grünflächen dienen Erholung, Kühlung und Artenschutz. Wichtig ist auch, dass sie vernetzt sind.',
  ),
  ur.classify(
    'synanthropie',
    'Ist die Art ein Kulturfolger (profitiert vom Menschen) oder ein Kulturflüchter (meidet Siedlungen)? Ordne zu.',
    ['Kulturfolger', 'Kulturflüchter'],
    [
      ['Haussperling', 0],
      ['Straßentaube', 0],
      ['Rotfuchs in Wohngebieten', 0],
      ['Auerhuhn', 1],
      ['Schwarzstorch', 1],
      ['Luchs', 1],
    ],
    'Kulturfolger nutzen Nahrung und Brutplätze im Siedlungsraum. Kulturflüchter sind auf ungestörte, großflächige Lebensräume angewiesen.',
    'Synanthrope Arten können in Städten höhere Dichten erreichen als im Umland. Das liegt am reichen Nahrungsangebot und an fehlenden Feinden.',
  ),
  ur.match(
    'biotope',
    'Ordne den städtischen Biotopen ihre typische Besiedlung zu. Eine Besiedlung passt zu keinem Biotop.',
    ['Pflasterritzen', 'Fassaden und Dächer', 'Stadtbrache', 'Stadtpark'],
    [
      'Trittverträgliche Pionierarten wie Vogelknöterich',
      'Ersatz für Felsen, etwa für Mauersegler und Mauerraute',
      'Spontane Besiedlung mit Ruderalpflanzen und Gehölzen',
      'Mischung aus Bäumen, Rasen und Gebüsch mit vielen Vogelarten',
    ],
    'Lebensgemeinschaft eines Hochmoors mit Torfmoosen',
    'Durch Nutzungsvielfalt auf kleinem Raum entsteht in Städten ein Mosaik verschiedener Lebensräume. Einige entsprechen natürlichen Standorten wie Felsen oder Pionierflächen.',
    'Stadtbrachen gelten als besonders artenreich, solange sie nicht überbaut werden. Der Boden ist oft nährstoffarm und vielfältig.',
  ),
  ur.cause(
    'stadtklima',
    'Welche Ursache hat das Stadtklima-Phänomen? Ordne jeder Beobachtung die passende Ursache zu. Eine Ursache bleibt übrig.',
    [
      ['Nachts bleibt es in der Innenstadt warm', 'Beton und Asphalt speichern Wärme und geben sie langsam ab'],
      ['Im Sommer fehlt Abkühlung an heißen Tagen', 'Es gibt wenig Vegetation, daher wenig Verdunstungskühlung'],
      ['Schadstoffe und Hitze stauen sich in engen Straßen', 'Hohe Gebäude bremsen den Wind und verringern die Durchlüftung'],
    ],
    ['Große Wasserflächen im Stadtgebiet erhöhen die Lufttemperatur dauerhaft'],
    'Bauweise und Oberflächen verändern Strahlung, Verdunstung und Luftaustausch. Die Wirkung ist besonders stark bei windschwachem Wetter.',
    'Stadtplaner nutzen diese Zusammenhänge, um Frischluftschneisen und Grünzüge zu schaffen. Sie verbessern die Lebensqualität bei Hitze.',
  ),
  ur.mc(
    'neophyten',
    'In Städten kommen auffallend viele Neophyten wie Götterbaum und Robinie vor. Welche Erklärung ist am besten begründet?',
    'Wärme, gestörte Böden und die Verschleppung durch den Menschen begünstigen diese Arten.',
    [
      'Städte enthalten ausschließlich Böden mit hohem Humusgehalt, den nur Neophyten aufschließen können.',
      'Städte haben ein kühleres Klima als das Umland, das nur für diese Arten günstig ist.',
      'Städte verbieten das Pflanzen heimischer Arten, weshalb sich Neophyten ohne Konkurrenz ausbreiten.',
    ],
    'Viele Arten wurden als Zierpflanzen oder für Straßen und Parks eingeführt. Von dort breiten sie sich über Brachen und Bahndämme aus.',
    'Wärmeliebende Arten profitieren zusätzlich vom Stadtklima. Einige gelten als invasiv und verdrängen einheimische Arten.',
  ),
  ur.multi(
    'massnahmen',
    'Welche Maßnahmen mildern die Folgen des Stadtklimas?',
    [
      'Begrünung von Dächern und Fassaden',
      'Erhalt von Frischluftschneisen',
      'Pflanzung von Straßenbäumen',
    ],
    [
      'Zusätzliche Versiegelung von Freiflächen',
      'Dunkle Dachbeläge mit hoher Wärmeaufnahme',
      'Bebauung von Kaltluftbahnen am Stadtrand',
    ],
    'Pflanzen kühlen durch Verdunstung und Schatten. Offene Bahnen führen kühle Luft vom Umland in die Stadt.',
    'Städte setzen solche Maßnahmen auch zur Anpassung an den Klimawandel ein. Sie verbessern zugleich das Angebot an Lebensräumen.',
  ),
  ur.sort(
    'brache',
    'Bringe die Stadien der Besiedlung einer Stadtbrache in die zeitliche Reihenfolge.',
    [
      'Offener, nährstoffarmer Boden',
      'Einjährige Pionierpflanzen',
      'Mehrjährige Stauden und Gräser',
      'Gebüsch mit Brombeere und Weide',
      'Vorwald aus Birke und Pappel',
    ],
    'Jede Stufe verbessert den Boden und das Kleinklima für die nächste. Mit der Zeit nimmt die Höhe der Vegetation zu.',
    'Werden Brachen nicht gestört, entwickeln sie sich allmählich zu Wald. Schutz bedeutet oft, bestimmte Stadien durch Pflege zu erhalten.',
  ),
  ur.text(
    'synanthrop',
    'Arten, die den Siedlungsraum des Menschen als Lebensraum nutzen, nennt man ____.',
    ['synanthrop', 'Synanthrope', 'Kulturfolger', 'synanthrope Arten'],
    'synanthrop',
    'Zu ihnen zählen Haussperling, Hausratte und Mauersegler. Sie nutzen Gebäude als Ersatz für Felsen und Höhlen.',
    'Der Begriff geht auf griechisch „syn“ (zusammen) und „anthropos“ (Mensch) zurück. Er beschreibt eine enge ökologische Beziehung.',
  ),
  ur.cloze(
    'waermeinsel-cloze',
    'Ergänze die Aussage zum Stadtklima.',
    'Nachts ist die Temperatur in der Innenstadt höher als im Umland. Man spricht von der städtischen ___. Ursache ist unter anderem die Speicherung von Wärme in ___ Flächen.',
    [['Wärmeinsel'], ['versiegelten', 'bebauten', 'steinernen']],
    'Bebaute Flächen nehmen am Tag mehr Wärme auf als Vegetation. Sie geben diese Wärme erst nachts langsam wieder ab.',
    'Der Effekt wird durch Abwärme von Verkehr, Industrie und Heizungen noch verstärkt. Er ist bei klarem, windstillem Wetter am stärksten.',
  ),
  ur.mc(
    'lichtverschmutzung',
    'Nachtaktive Insekten fliegen in Städten häufig um Straßenlampen und erschöpfen sich dabei. Welche Folge hat das für das Ökosystem?',
    'Die Insekten fehlen als Bestäuber und als Nahrung für Fledermäuse und Vögel, ihre Bestände gehen zurück.',
    [
      'Die Insekten bilden an den Lampen große Schwärme, die sich dadurch besonders schnell fortpflanzen.',
      'Die Insekten nehmen Lichtenergie auf und benötigen dadurch weniger Nahrung, wodurch ihre Zahl wächst.',
      'Die Insekten werden zu Tagtieren, weil sie die Beleuchtung als Sonnenlicht deuten und ihre Rhythmen anpassen.',
    ],
    'Viele Insekten orientieren sich an natürlichen Lichtquellen. Künstliches Licht stört diese Orientierung und bindet Tiere an ungeeignete Orte.',
    'Warmweiße, nach unten gerichtete Lampen mit Bewegungsmelder mindern die Wirkung. Auch Zugvögel und Fledermäuse profitieren von weniger Licht.',
  ),
  ur.food(
    'stadtkette',
    'Auch in Städten bilden Pflanzen die Basis für Nahrungsketten. Singvögel fressen Insekten, und Greifvögel jagen Singvögel.',
    {
      question: 'Zeichne die Nahrungskette eines Stadtparks mit Linden.',
      variant: 'chain',
      nodes: [
        { id: 'linde', label: 'Linde' },
        { id: 'laus', label: 'Blattlaus' },
        { id: 'meise', label: 'Blaumeise' },
        { id: 'sperber', label: 'Sperber' },
      ],
      solution: 'Linde → Blattlaus → Blaumeise → Sperber',
      explanation: 'Die Blattlaus saugt am Linden-Saft, die Blaumeise frisst Blattläuse, der Sperber erbeutet Meisen.',
    },
  ),
)

// ═══ lbw Bioindikation ════════════════════════════════════════════════════════════

const bi = bank('ergC3', 'bioind', 'Wikipedia: Saprobiensystem', 'https://de.wikipedia.org/wiki/Saprobiensystem')

const sauerstoffsack = (x: number): number => 9 - 6 * (x / 4) * Math.exp(1 - x / 4)

const BIOINDIKATION = gen(
  bi.calc(
    'saprobienindex-1',
    'Der Saprobienindex ergibt sich als S = Σ(sᵢ · hᵢ) : Σhᵢ (hier ohne Indikatorgewicht). Gefunden wurden: Art A (s = 1, h = 1), Art B (s = 2, h = 1) und Art C (s = 3, h = 3). Wie groß ist S?',
    2.4,
    '',
    '(1·1 + 2·1 + 3·3) : (1 + 1 + 3) = 12 : 5 = 2,4',
    'Man bildet die Summe aus Saprobiewert mal Häufigkeit und teilt durch die Summe der Häufigkeiten.',
    'Der Index gewichtet Arten nach ihrer Häufigkeit. Häufige Arten tragen stärker zum Ergebnis bei als Einzelfunde.',
  ),
  bi.calc(
    'saprobienindex-2',
    'Der Saprobienindex ist S = Σ(sᵢ · hᵢ) : Σhᵢ. Gefunden wurden: Art A (s = 2, h = 1), Art B (s = 3, h = 3) und Art C (s = 3, h = 1). Wie groß ist S?',
    2.8,
    '',
    '(2 + 9 + 3) : 5 = 14 : 5 = 2,8',
    'Die Produkte aus Saprobiewert und Häufigkeit werden addiert und durch die Gesamthäufigkeit geteilt.',
    'Nach dem Wert wird die Gewässergüteklasse zugeordnet. Werte über 3 weisen auf stark verschmutzte Gewässer hin.',
  ),
  bi.match(
    'gueteklassen',
    'Ordne den Gewässergüteklassen typische Zeigerorganismen zu. Eine Zuordnung passt zu keiner Klasse.',
    ['Güteklasse I', 'Güteklasse II', 'Güteklasse III', 'Güteklasse IV'],
    [
      'Steinfliegenlarven und Strudelwürmer',
      'Bachflohkrebse und Eintagsfliegenlarven',
      'Wasserasseln und Rollegel',
      'Rote Zuckmückenlarven und Schlammröhrenwürmer',
    ],
    'Seeadler und Haubentaucher als Fischfresser am Ufer',
    'Mit steigender Belastung durch abbaubare organische Stoffe verschwinden anspruchsvolle Arten. An ihre Stelle treten sauerstoffgenügsame Arten.',
    'Die Güteklassen reichen von unbelastet (I) bis übermäßig verschmutzt (IV). Dazwischen liegen Zwischenstufen wie I–II oder II–III.',
  ),
  bi.classify(
    'zeigerarten',
    'Weist das Vorkommen auf sauberes Wasser oder auf starke organische Belastung hin? Ordne zu.',
    ['Hinweis auf sauberes Wasser', 'Hinweis auf starke Belastung'],
    [
      ['Steinfliegenlarven', 0],
      ['Köcherfliegenlarven mit Köchern aus Sandkörnern', 0],
      ['Eintagsfliegenlarven', 0],
      ['Rote Zuckmückenlarven', 1],
      ['Schlammröhrenwürmer', 1],
      ['Rollegel', 1],
    ],
    'Sauerstoffbedürftige Larven fehlen in Gewässern mit starkem Sauerstoffmangel. Arten, die mit wenig Sauerstoff auskommen, treten dort massenhaft auf.',
    'Einzelne Funde sind weniger aussagekräftig als die gesamte Lebensgemeinschaft. Daher wird die Artenliste mit Häufigkeiten ausgewertet.',
  ),
  bi.match(
    'flechten',
    'Ordne den Flechten ihre Bedeutung als Zeiger der Luftqualität zu. Eine Bedeutung passt zu keiner Flechte.',
    ['Bartflechte (Usnea)', 'Gelbflechte (Xanthoria parietina)', 'Krustenflechte Lecanora conizaeoides', 'Völliges Fehlen von Flechten'],
    [
      'Sehr empfindlich, zeigt saubere Luft an',
      'Verträgt Stickstoffeinträge, tritt bei nährstoffreicher Luft auf',
      'Kommt auch bei hoher Schwefeldioxidbelastung vor',
      'Weist auf stark belastete Luft hin („Flechtenwüste“)',
    ],
    'Wächst nur im Sandboden von Dünen und zeigt dort Stickstoffmangel an',
    'Flechten nehmen Wasser und gelöste Stoffe über die gesamte Oberfläche auf. Dadurch reagieren sie schnell auf Schadstoffe in der Luft.',
    'Flechtenkartierungen gelten als preiswertes Verfahren zur Überwachung der Luftqualität. Sie werden an Baumstämmen mit standardisierten Gittern durchgeführt.',
  ),
  bi.calc(
    'deckungsgrad',
    'Bei einer Flechtenkartierung wird ein Gitter aus 10 Feldern an den Baumstamm gelegt. Eine Flechtenart wächst in 7 der 10 Felder. Wie groß ist ihre Frequenz in Prozent?',
    70,
    '%',
    '7 : 10 = 0,7 = 70 %',
    'Die Zahl der besetzten Felder wird auf die Gesamtzahl der Felder bezogen.',
    'Frequenzen verschiedener Arten und Standorte lassen sich vergleichen. Aus ihnen wird oft ein Index der Luftgüte berechnet.',
  ),
  bi.cause(
    'schluesse',
    'Welche Schlussfolgerung ist zulässig? Ordne jeder Beobachtung die passende Schlussfolgerung zu. Eine Schlussfolgerung bleibt übrig.',
    [
      ['Steinfliegenlarven kommen im Bach häufig vor', 'Das Wasser ist sauerstoffreich und gering belastet'],
      ['Rote Zuckmückenlarven sind im Schlamm massenhaft vorhanden', 'Es gibt viel abbaubares organisches Material und wenig Sauerstoff'],
      ['In der Innenstadt fehlen Strauch- und Laubflechten an Bäumen', 'Die Luft ist stark mit Schadstoffen wie Schwefeldioxid belastet'],
    ],
    ['Der Bach enthält vermutlich große Mengen an Schwermetallen, die Bachflohkrebse gezielt anziehen'],
    'Zeigerarten sind an bestimmte Umweltbedingungen gebunden. Aus ihrem Vorkommen kann man auf diese Bedingungen zurückschließen.',
    'Zusätzliche Messungen mit chemischen Methoden bestätigen die Deutung. Biologische und chemische Verfahren ergänzen sich.',
  ),
  bi.mc(
    'grenzen',
    'Was ist ein Vorteil, was eine Grenze der Bioindikation im Vergleich zu chemischen Messungen?',
    'Lebewesen erfassen die Wirkung von Belastungen über längere Zeit, sie zeigen aber nicht, welcher einzelne Stoff die Ursache ist.',
    [
      'Lebewesen liefern sofort exakte Konzentrationen einzelner Schadstoffe, ohne dass Vergleichsdaten nötig sind.',
      'Lebewesen reagieren immer nur auf eine einzige Substanz, sodass die Ursache eindeutig angegeben werden kann.',
      'Lebewesen sind unabhängig von Jahreszeit und Witterung, weshalb eine Messung pro Jahr immer ausreicht.',
    ],
    'Eine Messung zeigt den Zustand zum Zeitpunkt der Probenahme. Lebewesen spiegeln dagegen die Bedingungen über Wochen bis Jahre wider.',
    'Meist werden beide Verfahren kombiniert. Das Ergebnis der Bioindikation lenkt die gezielte chemische Analyse.',
  ),
  bi.mc(
    'saprobie',
    'Was versteht man unter der Saprobie eines Gewässers?',
    'Die Belastung mit leicht abbaubaren organischen Stoffen, die beim Abbau Sauerstoff verbrauchen.',
    [
      'Die Menge an Schwermetallen, die im Sediment durch Bakterien dauerhaft gebunden werden.',
      'Die Zahl der Fische, die je Hektar Wasserfläche nachhaltig entnommen werden können.',
      'Die Gesamtmasse der Algen, die an der Wasseroberfläche treiben und das Licht abschirmen.',
    ],
    'Organische Stoffe aus Abwasser oder Laub werden von Mikroorganismen abgebaut. Dabei sinkt der Sauerstoffgehalt je nach Menge deutlich.',
    'Das Saprobiensystem teilt Gewässer anhand der Besiedlung in Güteklassen ein. Es wird in der Gewässerüberwachung in Deutschland eingesetzt.',
  ),
  bi.sort(
    'selbstreinigung',
    'Bringe die Vorgänge unterhalb einer Abwassereinleitung in einem Fließgewässer in die richtige Reihenfolge.',
    [
      'Organische Stoffe gelangen in den Bach',
      'Bakterien bauen sie ab und verbrauchen Sauerstoff',
      'Der Sauerstoffgehalt erreicht ein Minimum',
      'Verdünnung, Abbau und Sauerstoffeintrag aus der Luft wirken weiter',
      'Der Sauerstoffgehalt steigt wieder, anspruchsvollere Arten kehren zurück',
    ],
    'Der Abbau verbraucht zunächst mehr Sauerstoff, als nachgeliefert wird. Mit sinkender Belastung stellt sich der Ausgangszustand wieder ein.',
    'Die Strecke bis zur Erholung hängt von Belastung, Strömung und Gewässerstruktur ab. Man spricht von der Selbstreinigungskraft des Gewässers.',
  ),
  bi.curve(
    'sauerstoffsack',
    'Unterhalb einer Einleitung organischer Abwässer sinkt der Sauerstoffgehalt zunächst und erholt sich dann. Die Kurve wird wegen ihrer Form „Sauerstoffsackkurve“ genannt.',
    {
      question:
        'Oberhalb einer Einleitung hat ein Bach in dieser Aufgabe 9 mg/L Sauerstoff. Das Minimum von etwa 3 mg/L liegt etwa 4 km hinter der Einleitung, nach 20 km sind wieder etwa 8,5 mg/L erreicht. Zeichne den Sauerstoffgehalt in Abhängigkeit von der Fließstrecke.',
      xAxis: { min: 0, max: 20, step: 5, label: 'Fließstrecke in km' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Sauerstoff in mg/L' },
      target: { type: 'samples', points: samples(sauerstoffsack, 0, 20, 80) },
      tolerance: { abs: 1.2 },
      xTolerance: 0.05,
      features: [
        { type: 'minimum', x: 4, tol: 2.5 },
        { type: 'endsAt', y: 8.5, tol: 1.5 },
      ],
      solution: 'Abfall von etwa 9 auf etwa 3 mg/L bei 4 km, danach langsamer Anstieg bis auf etwa 8,5 mg/L.',
      explanation: 'Direkt nach der Einleitung überwiegt der Verbrauch durch den Abbau. Später nimmt die organische Last ab, und der Sauerstoffeintrag aus der Luft überwiegt.',
    },
  ),
  bi.multi(
    'messgroessen',
    'Welche Messgrößen ergänzen die Bioindikation bei der Beurteilung von Gewässern?',
    [
      'Sauerstoffgehalt',
      'BSB₅ als Sauerstoffbedarf nach fünf Tagen',
      'Ammonium- und Phosphatgehalt',
    ],
    [
      'Windstärke über der Wasseroberfläche',
      'Luftdruck am Rand des Gewässers',
      'Höhe der Bäume am Gewässerufer',
    ],
    'Chemische Messwerte beschreiben die Belastung zu einem bestimmten Zeitpunkt. Sie ergänzen die biologische Gewässergütebestimmung.',
    'Die Messgrößen werden in einem Gewässergütebericht zusammengefasst. Er dient der Beurteilung des ökologischen Zustands nach der Wasserrahmenrichtlinie.',
  ),
  bi.text(
    'bioindikator',
    'Lebewesen, aus deren Vorkommen oder Fehlen man auf Umweltbedingungen schließen kann, heißen ____.',
    ['Bioindikatoren', 'Bioindikator', 'Zeigerorganismen', 'Zeigerarten', 'Zeigerart', 'Zeigerorganismus'],
    'Bioindikatoren',
    'Sie reagieren empfindlich auf bestimmte Faktoren und eignen sich zur Überwachung von Gewässern, Böden oder Luft. Die Wahl der Art hängt von dem Faktor ab, den man erfassen will.',
    'Gute Zeigerarten sind leicht zu bestimmen, häufig und nicht zu mobil. Sie sollten außerdem eng an den untersuchten Faktor gebunden sein.',
  ),
  bi.cloze(
    'index-cloze',
    'Ergänze die Aussagen zum Saprobienindex.',
    'Je höher der Saprobienindex ist, desto ___ ist das Gewässer mit abbaubaren organischen Stoffen belastet. Die Güteklasse I steht für ___ Gewässer.',
    [['stärker', 'höher', 'mehr', 'stark'], ['unbelastete', 'saubere', 'reine', 'unbelastet', 'sauber']],
    'Mit steigender Belastung sinkt der Sauerstoffgehalt, und an die Stelle anspruchsvoller Arten treten Arten mit geringeren Ansprüchen. Der Index steigt dann an.',
    'Der Index liegt zwischen 1 und 4. Werte nahe 1 bedeuten gering belastete Gewässer, Werte nahe 4 sehr stark belastete.',
  ),
  bi.food(
    'bachkette',
    'In Bächen gibt es Ketten, die auf Algenbewuchs der Steine aufbauen. Viele Tiere weiden den Aufwuchs ab und werden selbst von Fischen und Vögeln gefressen.',
    {
      question: 'Zeichne die Nahrungskette eines sauberen Bergbachs.',
      variant: 'chain',
      nodes: [
        { id: 'alge', label: 'Aufwuchsalgen' },
        { id: 'eintag', label: 'Eintagsfliege' },
        { id: 'forelle', label: 'Bachforelle' },
        { id: 'eisvogel', label: 'Eisvogel' },
      ],
      solution: 'Aufwuchsalgen → Eintagsfliege → Bachforelle → Eisvogel',
      explanation: 'Die Eintagsfliegenlarve weidet Algen ab, die Forelle frisst Larven und der Eisvogel fängt Forellen.',
    },
  ),
  bi.calc(
    'bsb5',
    'Eine Wasserprobe enthält zu Beginn 9 mg/L Sauerstoff. Nach 5 Tagen im Dunkeln bei 20 °C sind es noch 4 mg/L. Wie groß ist der biochemische Sauerstoffbedarf BSB₅?',
    5,
    'mg/L',
    '9 − 4 = 5',
    'Der Sauerstoffbedarf ist die Differenz der Sauerstoffgehalte vor und nach der Bebrütung.',
    'Mikroorganismen verbrauchen den Sauerstoff beim Abbau organischer Stoffe. Je größer der Verbrauch, desto stärker war die Probe belastet.',
  ),
)

// ═══ lbw Nachwachsende Rohstoffe ══════════════════════════════════════════════════

const ro = bank('ergC3', 'rohst', 'Wikipedia: Nachwachsender Rohstoff', 'https://de.wikipedia.org/wiki/Nachwachsender_Rohstoff')

const oelgehalt = (t: number): number => 40 / (1 + Math.exp(-0.9 * (t - 5)))

const ROHSTOFFE = gen(
  ro.calc(
    'rapsoel',
    'Raps liefert in dieser Aufgabe 3,5 t Saat je Hektar mit einem Ölgehalt von 40 %. Wie viel t Rapsöl werden von 100 ha gewonnen?',
    140,
    't',
    '3,5 t · 0,4 = 1,4 t je ha; 100 ha · 1,4 t = 140 t',
    'Man berechnet zuerst den Ölertrag je Hektar und multipliziert dann mit der Fläche.',
    'Rapsöl dient als Speiseöl, als Rohstoff für Schmierstoffe und als Ausgangsstoff für Biodiesel. Die Pressrückstände werden als Futtermittel verwendet.',
  ),
  ro.calc(
    'biogas',
    'Aus 1 t Maissilage entstehen in dieser Aufgabe etwa 200 m³ Biogas, davon 55 % Methan. Wie viel m³ Methan sind es?',
    110,
    'm³',
    '200 · 0,55 = 110',
    'Der Methananteil wird auf die Gasmenge bezogen.',
    'Methan ist der energiereiche Bestandteil, das übrige Gas besteht überwiegend aus CO₂. Die Zusammensetzung hängt vom Ausgangsmaterial und dem Verfahren ab.',
  ),
  ro.calc(
    'cellulose',
    'Ein Cellulosemolekül besteht in dieser Aufgabe aus 10 000 Glucoseeinheiten. Jede Einheit hat die Molmasse 162 g/mol. Wie groß ist die Molmasse der Cellulose in g/mol?',
    1620000,
    'g/mol',
    '10 000 · 162 = 1 620 000',
    'Die Zahl der Einheiten wird mit der Molmasse einer Einheit multipliziert.',
    'Die Ketten sind sehr lang und zu Mikrofibrillen gebündelt. Dadurch ist Cellulose zugfest und unlöslich in Wasser.',
  ),
  ro.calc(
    'biodiesel-flaeche',
    'Ein Auto fährt 15 000 km im Jahr und verbraucht 6 L je 100 km Biodiesel. Ein Hektar Raps liefert in dieser Aufgabe 1500 L Biodiesel. Wie viel Hektar braucht man für ein Auto im Jahr?',
    0.6,
    'ha',
    '15 000 : 100 · 6 = 900 L; 900 : 1500 = 0,6',
    'Man berechnet den Jahresverbrauch und teilt durch den Ertrag je Hektar.',
    'Die Rechnung zeigt den hohen Flächenbedarf bei der Erzeugung von Kraftstoffen aus Pflanzen. Er konkurriert mit dem Anbau von Nahrungsmitteln.',
  ),
  ro.match(
    'zellwand',
    'Ordne den Bestandteilen der pflanzlichen Zellwand ihre Aufgabe zu. Eine Aufgabe passt zu keinem Bestandteil.',
    ['Cellulose', 'Hemicellulose', 'Lignin', 'Pektine'],
    [
      'Bildet zugfeste Mikrofibrillen',
      'Verknüpft die Fibrillen untereinander',
      'Macht die Zellwand druckfest und verholzt sie',
      'Bildet quellfähige Kittsubstanz der Mittellamelle',
    ],
    'Dient als Reservestoff und wird in Zellen bei Bedarf wieder abgebaut',
    'Die Zellwand ist ein Verbundwerkstoff aus Fasern und einer Matrix. Wie bei Stahlbeton sorgen die verschiedenen Bestandteile für Zug- und Druckfestigkeit.',
    'Die Zusammensetzung bestimmt die technische Verwendung des Rohstoffs. Holz mit viel Lignin ist hart, Flachsfasern mit viel Cellulose sind besonders reißfest.',
  ),
  ro.classify(
    'pflanzentypen',
    'Wofür werden die Pflanzen hauptsächlich angebaut? Ordne zu.',
    ['Faserpflanze', 'Ölpflanze', 'Stärke- oder Zuckerpflanze'],
    [
      ['Flachs', 0],
      ['Hanf', 0],
      ['Raps', 1],
      ['Sonnenblume', 1],
      ['Kartoffel', 2],
      ['Zuckerrübe', 2],
    ],
    'Je nach Inhaltsstoff dienen die Pflanzen als Faser-, Öl- oder Kohlenhydratlieferanten. Dieselbe Pflanze kann mehrere Produkte liefern.',
    'Stärke und Zucker werden für Lebensmittel, Biokunststoffe und Bioethanol eingesetzt. Fasern dienen für Textilien, Dämmstoffe und Verbundwerkstoffe.',
  ),
  ro.cause(
    'eigenschaft-nutzung',
    'Wozu eignet sich der Rohstoff aufgrund seiner Eigenschaft? Ordne jeder Eigenschaft die passende Verwendung zu. Eine Verwendung bleibt übrig.',
    [
      ['Lange, reißfeste Cellulosefasern', 'Textilien, Seile und Dämmmatten'],
      ['Hoher Ligninanteil und Druckfestigkeit', 'Bauholz und Möbel'],
      ['Ölreiche Samen', 'Speiseöl oder Biodiesel nach Umesterung'],
    ],
    ['Hoher Gehalt an Mineralsalzen für die Herstellung von Glas'],
    'Die Struktur der Inhaltsstoffe bestimmt die technischen Eigenschaften. Pflanzen bieten dadurch für viele Bereiche Alternativen zu Erdöl.',
    'Neue Verfahren machen auch Reststoffe nutzbar, etwa Stroh. Sie verringern die Konkurrenz zum Nahrungsmittelanbau.',
  ),
  ro.sort(
    'biogas-stufen',
    'Bringe die Stufen des anaeroben Abbaus in einer Biogasanlage in die richtige Reihenfolge.',
    ['Hydrolyse', 'Acidogenese (Säurebildung)', 'Acetogenese (Essigsäurebildung)', 'Methanogenese (Methanbildung)'],
    'Komplexe Stoffe werden zunächst in kleinere Bausteine zerlegt. Erst die letzte Stufe liefert das energiereiche Methan.',
    'Die Stufen werden von verschiedenen Mikroorganismen getragen. Die Methanbildner sind besonders empfindlich gegenüber Sauerstoff und Säure.',
  ),
  ro.mc(
    'tank-teller',
    'Die Nutzung von Ackerflächen für Energiepflanzen wird kritisiert („Teller oder Tank“). Welches Argument steht dahinter?',
    'Flächen für Kraftstoffe stehen nicht mehr für Nahrungsmittel zur Verfügung und können Lebensmittelpreise und Landnutzung beeinflussen.',
    [
      'Pflanzen für Kraftstoffe können nur auf Flächen wachsen, auf denen ohnehin keine Nahrungspflanzen gedeihen.',
      'Kraftstoffe aus Pflanzen sind in jedem Fall giftig und dürfen daher nicht in Fahrzeugen verwendet werden.',
      'Pflanzen für Kraftstoffe binden keinerlei Kohlenstoffdioxid und tragen daher nicht zum Kreislauf bei.',
    ],
    'Flächen sind begrenzt, und verschiedene Nutzungen konkurrieren miteinander. Die Auswirkungen hängen von Region, Anbauart und Politik ab.',
    'Lösungsansätze sind Nutzung von Reststoffen, Mehrfachnutzung und weniger Verbrauch. Auch der Anbau auf degradierten Flächen wird diskutiert.',
  ),
  ro.mc(
    'kaskade',
    'Holz sollte nach Möglichkeit zuerst stofflich und erst am Ende energetisch genutzt werden. Wie nennt man dieses Prinzip und was spricht dafür?',
    'Kaskadennutzung: Der Rohstoff bleibt lange gebunden und ersetzt mehrfach andere Materialien, bevor er verbrannt wird.',
    [
      'Monokulturnutzung: Der Rohstoff wird in einem einzigen Schritt vollständig verbrannt, damit keine Reste bleiben.',
      'Aufforstungsnutzung: Der Rohstoff darf nur genutzt werden, wenn in dem Jahr mehr Bäume gepflanzt werden.',
      'Ersatznutzung: Der Rohstoff wird durch fossile Brennstoffe ersetzt, um die Waldfläche zu vergrößern.',
    ],
    'Je länger Holz als Möbel, Bauteil oder Platte genutzt wird, desto länger bleibt Kohlenstoff gespeichert. Nach der Nutzung bleibt immer noch Energie im Material.',
    'Die Prinzipien gehören zu einer Kreislaufwirtschaft. Sie ermöglichen eine nachhaltigere Nutzung der begrenzten Waldfläche.',
  ),
  ro.multi(
    'bewertung',
    'Welche Aussagen zur Bewertung nachwachsender Rohstoffe sind zutreffend?',
    [
      'Beim Wachstum wird CO₂ gebunden, das bei Verbrennung wieder frei wird',
      'Der Anbau kann mit Flächenkonkurrenz zur Nahrungsmittelproduktion verbunden sein',
      'Produkte können biologisch abbaubar sein',
    ],
    [
      'Der Anbau ist stets ohne Dünger und Maschinen möglich',
      'Die Nutzung ist immer vollständig klimaneutral',
      'Die verfügbare Fläche lässt sich beliebig vergrößern',
    ],
    'Eine Bewertung berücksichtigt die gesamte Herstellungskette von Anbau bis Entsorgung. Ökobilanzen fassen solche Wirkungen in Kennzahlen zusammen.',
    'Ergebnisse unterscheiden sich je nach Rohstoff, Anbaumethode und Transportweg. Daher lässt sich nicht pauschal sagen, ob ein Produkt ökologisch besser ist.',
  ),
  ro.text(
    'lignin',
    'Die Einlagerung von ____ in die Zellwand macht pflanzliche Gewebe druckfest und verholzt sie.',
    ['Lignin', 'Holzstoff', 'Lignin.'],
    'Lignin',
    'Der Stoff ist ein vernetztes Polymer aus phenolischen Bausteinen. Er verleiht Stämmen Festigkeit und schützt das Gewebe vor Wasser und Mikroorganismen.',
    'Bei der Papierherstellung wird er aus dem Holz entfernt, da er das Papier vergilben lässt. Er fällt als Nebenprodukt an und wird teilweise energetisch genutzt.',
  ),
  ro.cloze(
    'cellulose-cloze',
    'Ergänze die Aussage zum Aufbau der Cellulose.',
    'Cellulose besteht aus ___-Molekülen, die zu langen Ketten verknüpft sind. Zwischen den Ketten stabilisieren ___-Brücken die Mikrofibrillen.',
    [['Glucose', 'Glukose', 'β-Glucose', 'Traubenzucker'], ['Wasserstoff', 'Wasserstoffbrücken']],
    'Die Bausteine sind über eine besondere Bindung verbunden, die gestreckte Ketten ergibt. Zwischen benachbarten Ketten bilden sich zahlreiche schwache Bindungen.',
    'Die Summe vieler schwacher Bindungen führt zu großer Festigkeit. Tiere können diese Struktur ohne Hilfe von Mikroorganismen nicht verdauen.',
  ),
  ro.curve(
    'oelgehalt',
    'Rapssamen lagern nach der Blüte Öl ein. Zu Beginn der Samenentwicklung ist der Ölgehalt gering, später steigt er rasch, bis die Reife erreicht ist.',
    {
      question:
        'Zeichne den Ölgehalt der Rapssamen in Abhängigkeit von der Zeit nach der Blüte. In dieser Aufgabe liegt er zu Beginn nahe 0 %, steigt besonders stark um die 5. Woche und erreicht nach 10 Wochen etwa 40 %.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Wochen nach der Blüte' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Ölgehalt in %' },
      target: { type: 'samples', points: samples(oelgehalt, 0, 10, 40) },
      tolerance: { abs: 5 },
      xTolerance: 0.05,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 8 },
        { type: 'approaches', y: 40, tol: 5, from: 8.5 },
      ],
      solution: 'S-förmige Kurve von nahe 0 % auf etwa 40 % mit dem größten Anstieg um die 5. Woche.',
      explanation: 'Die Samen bauen Fettsäuren aus Zucker auf, der aus der Fotosynthese der Pflanze stammt. Zum Ende der Reife stoppt die Einlagerung.',
    },
  ),
  ro.match(
    'pflanze-produkt',
    'Ordne den Pflanzen ein typisches Produkt zu. Ein Produkt passt zu keiner Pflanze.',
    ['Flachs', 'Zuckerrübe', 'Mais', 'Raps'],
    ['Leinen und Dämmmaterial', 'Bioethanol', 'Silage für Biogasanlagen', 'Biodiesel'],
    'Kautschuk für Autoreifen aus dem Milchsaft der Pflanze',
    'Viele Kulturpflanzen werden für mehrere Zwecke genutzt. Die Verwendung hängt vom Inhaltsstoff und vom Markt ab.',
    'Aus Zuckerrüben und Mais wird neben Nahrung auch Ethanol für Kraftstoffe hergestellt. Beim Mais wird häufig die ganze Pflanze siliert.',
  ),
)

// ═══ lbw Energiehaushalt des Menschen ═════════════════════════════════════════════

const en = bank('ergC3', 'energ', 'Wikipedia: Respiratorischer Quotient', 'https://de.wikipedia.org/wiki/Respiratorischer_Quotient')

const o2Aufnahme = (t: number): number => {
  const plateau = 0.3 + 1.7 * (1 - Math.exp(-10 / 1.2))
  return t <= 10 ? 0.3 + 1.7 * (1 - Math.exp(-t / 1.2)) : 0.3 + (plateau - 0.3) * Math.exp(-(t - 10) / 2)
}

const ENERGIE = gen(
  en.calc(
    'rq-berechnen',
    'Ein Proband nimmt in Ruhe 0,5 L Sauerstoff je Minute auf und gibt 0,4 L Kohlenstoffdioxid je Minute ab. Wie groß ist der respiratorische Quotient?',
    0.8,
    '',
    'RQ = 0,4 : 0,5 = 0,8',
    'Der Quotient ergibt sich aus der abgegebenen CO₂-Menge geteilt durch die aufgenommene O₂-Menge.',
    'Der Wert zeigt, welche Nährstoffe überwiegend abgebaut werden. Er wird mit einem Spirometer oder einer Atemgasanalyse bestimmt.',
  ),
  en.calc(
    'rq-fett',
    'Bei der Fettverbrennung beträgt der RQ in dieser Aufgabe 0,7. Ein Proband nimmt 10 L Sauerstoff auf. Wie viel L Kohlenstoffdioxid gibt er bei reiner Fettverbrennung ab?',
    7,
    'L',
    '0,7 · 10 L = 7 L',
    'Die CO₂-Menge ist das Produkt aus RQ und aufgenommener Sauerstoffmenge.',
    'Fettmoleküle enthalten im Verhältnis zum Kohlenstoff wenig Sauerstoff. Für ihre Oxidation wird deshalb besonders viel Sauerstoff benötigt.',
  ),
  en.calc(
    'kalorisches-aequivalent',
    'Ein Proband verbraucht in einer Stunde 20 L Sauerstoff. Das kalorische Äquivalent beträgt in dieser Aufgabe 20 kJ je Liter Sauerstoff. Wie groß ist der Energieumsatz in dieser Stunde?',
    400,
    'kJ',
    '20 L · 20 kJ/L = 400 kJ',
    'Der Sauerstoffverbrauch wird mit dem Energiebetrag je Liter multipliziert.',
    'Das Äquivalent hängt von den abgebauten Nährstoffen ab und liegt für Mischkost in der Nähe von 20 kJ je Liter Sauerstoff. Das Verfahren heißt indirekte Kalorimetrie.',
  ),
  en.calc(
    'grundumsatz',
    'Als Faustregel gilt in dieser Aufgabe ein Grundumsatz von 4,2 kJ je kg Körpermasse und Stunde. Wie groß ist der Grundumsatz eines 70 kg schweren Menschen in 24 Stunden?',
    7056,
    'kJ',
    '70 · 4,2 · 24 = 7056',
    'Körpermasse, Faktor und Zahl der Stunden werden multipliziert.',
    'Der tatsächliche Grundumsatz hängt von Alter, Geschlecht, Körperzusammensetzung und Gesundheit ab. Faustformeln liefern daher nur Richtwerte.',
  ),
  en.calc(
    'pal',
    'Der Grundumsatz einer Person beträgt 7000 kJ am Tag. Ihr Aktivitätsfaktor (PAL-Wert) liegt in dieser Aufgabe bei 1,6. Wie groß ist der Gesamtumsatz?',
    11200,
    'kJ',
    '7000 · 1,6 = 11 200',
    'Der Gesamtumsatz ergibt sich aus Grundumsatz mal Aktivitätsfaktor.',
    'Der Faktor beschreibt die Aktivität im Alltag. Bei überwiegend sitzender Tätigkeit liegt er niedrig, bei schwerer körperlicher Arbeit deutlich höher.',
  ),
  en.calc(
    'fettabbau',
    'Eine Radtour benötigt 1170 kJ zusätzliche Energie, die vollständig aus Fett stammen soll. Der Energiegehalt von Fett beträgt in dieser Aufgabe 39 kJ je g. Wie viel g Fett werden verbraucht?',
    30,
    'g',
    '1170 : 39 = 30',
    'Die benötigte Energie wird durch den Energiegehalt je Gramm geteilt.',
    'In Wirklichkeit wird bei Belastung ein Gemisch aus Kohlenhydraten und Fetten genutzt. Der Anteil des Fettes sinkt bei höherer Intensität.',
  ),
  en.match(
    'rq-naehrstoffe',
    'Ordne den Nährstoffen den RQ-Wert bei vollständigem Abbau zu. Ein Wert passt zu keinem Nährstoff.',
    ['Kohlenhydrate', 'Eiweiße', 'Fette'],
    ['Etwa 1,0', 'Etwa 0,8', 'Etwa 0,7'],
    'Etwa 1,5',
    'Je mehr Sauerstoff ein Nährstoff schon enthält, desto weniger Sauerstoff wird zum Abbau gebraucht. Der RQ steigt entsprechend.',
    'Mischkost führt meist zu Werten zwischen 0,8 und 0,9. Aus dem RQ lässt sich daher auf die Zusammensetzung der verbrannten Nährstoffe schließen.',
  ),
  en.cause(
    'einfluesse',
    'Wie verändert der Einfluss den Energieumsatz? Ordne jedem Einfluss die passende Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Hohe Muskelmasse', 'Der Grundumsatz ist höher, da Muskelgewebe viel Energie verbraucht'],
      ['Fieber', 'Der Umsatz steigt, weil die Stoffwechselreaktionen schneller ablaufen'],
      ['Kälte mit Muskelzittern', 'Wärmeproduktion und Umsatz nehmen zu'],
    ],
    ['Im Schlaf liegt der Umsatz über dem Grundumsatz im Wachen'],
    'Der Energieumsatz hängt vom Stoffwechsel der Gewebe und von Temperaturreizen ab. Wärme entsteht bei allen Stoffwechselvorgängen.',
    'Im Alter nimmt der Grundumsatz meist ab, vor allem durch geringere Muskelmasse. Dadurch sinkt auch der Energiebedarf.',
  ),
  en.sort(
    'kalorimetrie',
    'Bringe die Schritte der indirekten Kalorimetrie in die richtige Reihenfolge.',
    [
      'Atemluft des Probanden sammeln und analysieren',
      'Sauerstoffaufnahme und CO₂-Abgabe bestimmen',
      'Respiratorischen Quotienten berechnen',
      'Kalorisches Äquivalent aus der Tabelle ablesen',
      'Energieumsatz berechnen',
    ],
    'Aus den Atemgasen wird auf den Stoffwechsel geschlossen, ohne direkt Wärme zu messen. Der RQ legt fest, welches Äquivalent zu verwenden ist.',
    'Das Verfahren wird in der Sportmedizin und Ernährungsforschung eingesetzt. Es eignet sich für Ruhe- und Belastungsmessungen.',
  ),
  en.curve(
    'sauerstoffaufnahme',
    'Bei Belastungsbeginn steigt die Sauerstoffaufnahme nicht sofort auf den Endwert. Nach dem Ende der Belastung bleibt sie zunächst erhöht und kehrt dann zum Ruhewert zurück.',
    {
      question:
        'Eine Person radelt von Minute 0 bis Minute 10. In Ruhe liegt die Sauerstoffaufnahme in dieser Aufgabe bei 0,3 L/min, unter Belastung stellt sie sich nach etwa 4 Minuten auf etwa 2 L/min ein. Nach der Belastung (ab Minute 10) fällt sie wieder auf den Ruhewert. Zeichne die Sauerstoffaufnahme über 20 Minuten.',
      xAxis: { min: 0, max: 20, step: 5, label: 'Zeit in min' },
      yAxis: { min: 0, max: 2.5, step: 0.5, label: 'O₂-Aufnahme in L/min' },
      target: { type: 'samples', points: samples(o2Aufnahme, 0, 20, 80) },
      tolerance: { abs: 0.35 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 10, tol: 2.5 },
        { type: 'endsAt', y: 0.4, tol: 0.35 },
      ],
      solution: 'Anstieg von 0,3 auf etwa 2 L/min, Plateau bis Minute 10, danach Abfall auf den Ruhewert.',
      explanation: 'Zu Beginn wird ein Teil des Energiebedarfs aus Speichern gedeckt, später stellt sich ein Gleichgewicht ein. Nach der Belastung werden Speicher wieder aufgefüllt.',
    },
  ),
  en.mc(
    'rq-ueber-eins',
    'Nach einer sehr intensiven Belastung wird ein RQ von mehr als 1,0 gemessen. Wie lässt sich das erklären?',
    'Milchsäure wird abgepuffert, dabei wird zusätzlich CO₂ aus Hydrogencarbonat freigesetzt und abgeatmet.',
    [
      'Die Zellen bauen nun ausschließlich Fett ab, das mehr CO₂ liefert als Sauerstoff verbraucht wird.',
      'Die Lunge nimmt mehr Sauerstoff auf, als die Zellen verbrauchen, und scheidet den Überschuss als CO₂ aus.',
      'Die Messgeräte zeigen bei hoher Atemfrequenz stets zu hohe Werte an, die nichts über den Stoffwechsel aussagen.',
    ],
    'Bei starker Belastung entsteht Milchsäure, die im Blut neutralisiert wird. Dabei wird CO₂ frei, das nicht aus dem Abbau von Nährstoffen stammt.',
    'Der RQ liefert nur dann zuverlässige Aussagen, wenn sich der Stoffwechsel im Gleichgewicht befindet. In Ungleichgewichten wird er verfälscht.',
  ),
  en.mc(
    'kalorisches-aequivalent-unterschied',
    'Das kalorische Äquivalent des Sauerstoffs beträgt für Kohlenhydrate etwa 21 kJ je Liter, für Fette etwa 19,6 kJ je Liter. Was folgt daraus?',
    'Je Liter Sauerstoff liefern Kohlenhydrate etwas mehr Energie, die Nährstoffe unterscheiden sich in der Sauerstoffausnutzung.',
    [
      'Je Liter Sauerstoff liefern Fette deutlich mehr Energie, weshalb Kohlenhydrate für den Stoffwechsel ungeeignet sind.',
      'Je Liter Sauerstoff liefern beide Nährstoffe genau gleich viel Energie, daher ist der RQ für die Berechnung unnötig.',
      'Je Liter Sauerstoff liefern Eiweiße keine Energie, weil sie nur als Baustoffe verwendet werden.',
    ],
    'Die Werte unterscheiden sich nur um wenige Prozent. Deshalb ist der Fehler gering, wenn man für Mischkost einen mittleren Wert benutzt.',
    'Genauere Messungen verwenden den RQ, um das Äquivalent zu wählen. Das ist in der Leistungsdiagnostik üblich.',
  ),
  en.multi(
    'umsatzteile',
    'Welche Anteile gehören zum Energieumsatz des Menschen?',
    [
      'Grundumsatz',
      'Arbeitsumsatz durch körperliche Aktivität',
      'Energieaufwand für Verdauung und Verwertung der Nahrung',
    ],
    [
      'Energie der Sonneneinstrahlung auf die Haut',
      'Energiegehalt der aufgenommenen Nahrung',
      'Energie des ATP-Vorrats im Muskel',
    ],
    'Der Gesamtumsatz setzt sich aus mehreren Anteilen zusammen. Wärme entsteht bei allen Anteilen als Nebenprodukt.',
    'Die Nahrungsaufnahme ist keine Umsatzgröße, sondern die Zufuhr. Zufuhr und Umsatz müssen für ein konstantes Körpergewicht ausgeglichen sein.',
  ),
  en.text(
    'grundumsatz-begriff',
    'Der Energiebedarf bei völliger Ruhe, im Liegen, nüchtern und bei angenehmer Umgebungstemperatur heißt ____.',
    ['Grundumsatz', 'Ruheumsatz', 'Grundumsatz.'],
    'Grundumsatz',
    'Er deckt die lebenswichtigen Funktionen von Herz, Atmung, Gehirn und Organen sowie die Körpertemperatur. Er macht bei vielen Erwachsenen etwa zwei Drittel des Tagesumsatzes aus.',
    'Gemessen wird er unter standardisierten Bedingungen. Der Ruheumsatz im Alltag liegt wegen kleiner Aktivitäten meist etwas höher.',
  ),
  en.cloze(
    'rq-cloze',
    'Ergänze die Definition des respiratorischen Quotienten.',
    'Der respiratorische Quotient ist der Quotient aus der abgegebenen Menge an ___ und der aufgenommenen Menge an ___.',
    [['Kohlenstoffdioxid', 'CO2', 'CO₂', 'Kohlendioxid'], ['Sauerstoff', 'O2', 'O₂']],
    'Er wird mit den Volumina der Atemgase im selben Zeitraum berechnet. Das Verhältnis ändert sich je nach abgebauten Stoffen.',
    'Bei Abweichungen vom Stoffwechselgleichgewicht liefert er verfälschte Werte. In Ruhe und bei gleichmäßiger Belastung ist er aussagekräftig.',
  ),
  en.classify(
    'umsatzart',
    'Gehört die Tätigkeit zum Grundumsatz oder zum Arbeitsumsatz? Ordne zu.',
    ['Grundumsatz', 'Arbeitsumsatz'],
    [
      ['Herzschlag in Ruhe', 0],
      ['Funktion der Nieren', 0],
      ['Aufrechterhalten der Körpertemperatur in Ruhe', 0],
      ['Radfahren', 1],
      ['Treppensteigen', 1],
      ['Schwimmen', 1],
    ],
    'Der Grundumsatz sichert die lebenswichtigen Funktionen, auch im Liegen. Zusätzliche Muskelarbeit erhöht den Gesamtumsatz.',
    'Schon die Verdauung und leichte Bewegungen erhöhen den Umsatz geringfügig. Bei Leistungssportlern kann der Arbeitsumsatz den Grundumsatz weit übertreffen.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════════

export const BIOLOGIE_LK11_NEU_ERG_C3_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk11-lbw-wueste__neu': WUESTE,
  'bi-lk11-lbw-urban__neu': URBAN,
  'bi-lk11-lbw-bioindikation__neu': BIOINDIKATION,
  'bi-lk11-lbw-rohstoffe__neu': ROHSTOFFE,
  'bi-lk11-lbw-energie__neu': ENERGIE,
}
