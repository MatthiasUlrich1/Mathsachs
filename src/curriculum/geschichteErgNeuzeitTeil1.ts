/**
 * Geschichte-Ergänzungspool, Gruppe „neuzeit“, Teil 1: Reformation, Barock, Anhalt-Dessau,
 * Aufklärer der Region, Frauenrechte und Terror. Belege: docs/lehrplan-mapping/geschichte-belege-erg-neuzeit.md.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import {
  cause,
  classify,
  ergTopic,
  example,
  match,
  mc,
  multi,
  quote,
  sort,
  source,
  text,
  timeline,
} from './geschichteErgNeuzeitHelpers'

// ---------------------------------------------------------------------------
// 1. Buchdruck und Spottbilder der Reformation (Gym)
// ---------------------------------------------------------------------------
const MEDIEN = ergTopic('reformation-medien', 'Flugschrift', [
  [
    'zahl-flugschriften',
    'Zwischen 1501 und 1530 erschienen im deutschen Sprachraum sehr viele gedruckte Hefte zu Glauben und Politik. Allein 1524 kamen grob geschätzt 2 400 Titel heraus.',
    mc(
      'Was zeigt die hohe Zahl der Flugschriften in den 1520er Jahren über die Reformation?',
      'Der Streit wurde in einer breiten Öffentlichkeit ausgetragen',
      [
        'Der Papst hatte das Drucken religiöser Schriften erlaubt',
        'Fast alle Menschen im Reich konnten damals gut lesen',
        'Die Schriften wurden nur für Gelehrte in Latein verfasst',
      ],
      'Tausende Drucke in wenigen Jahren machten Glaubensfragen zum öffentlichen Streit. Lesen konnte trotzdem nur eine Minderheit, und viele Schriften waren deutsch.',
    ),
    'zahl',
  ],
  [
    'lesefaehigkeit',
    'Nur etwa 10 bis 15 von 100 Menschen konnten um 1520 lesen. Bilder, Predigten und Gespräche halfen, Gedrucktes unter die Leute zu bringen.',
    multi(
      'Wie erreichten Flugschriften auch Menschen, die nicht lesen konnten? Wähle alle passenden Wege.',
      ['Lesekundige lasen anderen laut vor', 'Holzschnitte zeigten die Botschaft als Bild', 'Prediger griffen die Gedanken auf und erzählten sie weiter'],
      ['Jeder Haushalt bekam kostenlos ein eigenes Exemplar', 'Die meisten Menschen lernten in Schulen rasch lesen'],
      'Mündliche Weitergabe und Bilder überbrückten die Schranke des Lesens. Kostenlos waren die Drucke nicht.',
    ),
    'lesen',
  ],
  [
    'bedingungen',
    'Der Buchdruck mit beweglichen Lettern entstand um 1450 in Mainz. Er machte aus einer Handschrift, die einzeln kopiert werden musste, ein vielfach herstellbares Produkt.',
    cause(
      'Ordne jeder Veränderung durch den Druck ihre Folge zu.',
      [
        ['Lettern lassen sich neu zusammensetzen', 'Immer wieder können neue Texte gesetzt werden'],
        ['Eine Presse druckt viele Bogen nacheinander', 'Gleiche Texte erscheinen in hoher Auflage'],
        ['Händler tragen Drucke in viele Städte', 'Neue Ideen verbreiten sich weit über Wittenberg hinaus'],
        ['Andere Drucker drucken erfolgreiche Schriften nach', 'Eine Schrift taucht rasch an mehreren Orten auf'],
      ],
      'Bewegliche Lettern, Presse, Handel und Nachdruck beschleunigten die Verbreitung. Das ist der Kern dessen, was man eine Medienrevolution nennt.',
    ),
  ],
  [
    'adelsschrift',
    'Luthers Schrift an den christlichen Adel von 1520 erschien in deutscher Sprache. Ihre erste Auflage war nach wenigen Tagen vergriffen.',
    mc(
      'Die erste Auflage von 4 000 Stück einer Luther-Schrift war 1520 nach wenigen Tagen verkauft. Was lässt sich daraus schließen?',
      'Die Nachfrage nach seinen Gedanken war sehr groß',
      [
        'Die Schrift wurde im ganzen Reich verbrannt',
        'Jeder Käufer war ein Anhänger Luthers',
        'Drucken war damals noch kaum möglich',
      ],
      'Schneller Verkauf belegt Interesse. Er sagt nicht, ob alle Käufer zustimmten: Auch Gegner kauften und lasen.',
    ),
    'adel',
  ],
  [
    'papstesel',
    'Holzschnitte dienten in der Reformation als Waffe im Streit. Der Spott sollte den Gegner lächerlich machen und Zweifel an ihm wecken.',
    source({
      mode: 'evidence',
      question: 'Luther und Melanchthon gaben 1523 eine Spottschrift über ein angebliches Ungeheuer heraus. Markiere die Abschnitte, die zeigen, dass mit dem Ungeheuer der Papst gemeint ist.',
      statement: 'Der Spott richtet sich gegen den Papst in Rom.',
      source: { ...example('Bildbeschreibung zum Papstesel'), reference: 'nach der Darstellung von 1523, nacherzählt' },
      segments: [
        { text: 'Das Wesen hat einen Eselskopf, ein Körperteil wie ein Ochsenhuf und Krallen wie ein Adler.' },
        { text: 'Der Name verbindet das Ungeheuer ausdrücklich mit dem Papst.', evidence: true },
        { text: 'Im Hintergrund sind die Engelsburg und ein päpstliches Gefängnis in Rom gezeichnet.', evidence: true },
        { text: 'Die Figur steht am Fluss Tiber.' },
        { text: 'Das Blatt entstand als Holzschnitt.' },
      ],
      solution: 'Abschnitte 2 und 3',
      explanation: 'Name und römische Gebäude lenken den Spott auf den Papst. Der Tiber und die Technik allein sagen noch nichts über die Absicht.',
    }),
    'papstesel',
  ],
  [
    'gegenbild',
    'Auch Luthers Gegner nutzten Bild und Druck. 1529 erschien zu einer Schrift des katholischen Theologen Cochläus ein Titelblatt mit einem Luther, der sieben Köpfe trägt.',
    mc(
      'Ein Titelblatt von 1529 zeigt Luther mit sieben Köpfen. Was will der katholische Auftraggeber damit sagen?',
      'Luther widerspreche sich ständig und sei nicht verlässlich',
      [
        'Luther sei besonders vielseitig und in vielen Fächern gelehrt',
        'Luther spreche gemeinsam mit sechs gleichgesinnten Reformatoren',
        'Luther verdiene als mutiger Erneuerer die Verehrung der Gläubigen',
      ],
      'Die vielen Köpfe stellen Luther als zerrissen und widersprüchlich dar. Spottbilder gab es auf beiden Seiten.',
    ),
    'siebenkoepfig',
  ],
  [
    'seiten',
    'In der Reformationszeit erschienen Bilder für Luther und gegen ihn. Wer ein Spottbild beurteilt, fragt nach Auftraggeber, Ziel und Publikum.',
    classify(
      'Aus welchem Lager stammt die Darstellung? Ordne zu.',
      ['Reformatorische Seite', 'Altgläubige Seite'],
      [
        ['Der Papst erscheint als Teil eines Ungeheuers', 0],
        ['Luther hat sieben verschiedene Köpfe', 1],
        ['Ablasshändler werden als geldgierig gezeigt', 0],
        ['Der Reformator wird als Ketzer und Unruhestifter verspottet', 1],
        ['Der Papst wird dem demütigen Christus entgegengesetzt', 0],
        ['Der abtrünnige Mönch führt das Volk in die Irre', 1],
      ],
      'Beide Seiten machten den Gegner zum Zerrbild. Welche Seite spricht, erkennt man daran, wer angegriffen wird.',
    ),
  ],
  [
    'format',
    'Gedruckte Werke der Zeit unterschieden sich in Umfang und Zweck. Ein Einblatt ließ sich aushängen, ein Heft mit mehreren Seiten erklärte Zusammenhänge ausführlicher.',
    match(
      'Ordne den Begriffen rund um den Druck der Reformationszeit die richtige Beschreibung zu.',
      [
        ['Flugblatt', 'ein einzelnes bedrucktes Blatt'],
        ['Flugschrift', 'ein kurzes Heft mit mehreren Seiten'],
        ['Holzschnitt', 'ein Bild, das in Holz geschnitten und abgedruckt wird'],
        ['Letter', 'ein einzelner Buchstabe aus Metall'],
      ],
      'ein von Mönchen mit der Feder kopiertes Prachtbuch',
      'Flugblatt und Flugschrift sind Druckwerke, Holzschnitt und Letter gehören zur Technik.',
    ),
  ],
  [
    'preis',
    'Frühe Flugschriften waren nicht billig. Trotzdem verkauften sich beliebte Titel so gut, dass Drucker und Verfasser daran verdienten.',
    mc(
      'Wer konnte sich eine Flugschrift um 1520 am ehesten selbst kaufen?',
      'Gebildete und wohlhabendere Menschen',
      [
        'Ausschließlich die Bauern auf dem Land',
        'Nur die Mönche in geschlossenen Klöstern',
        'Alle Menschen, weil die Hefte verschenkt wurden',
      ],
      'Die Hefte hatten ihren Preis. Ihr Inhalt wanderte aber über Vorlesen und Predigt weiter.',
    ),
  ],
  [
    'technik-reihenfolge',
    'Vom Gedanken bis zum fertigen Heft waren mehrere Handgriffe nötig. In einer Werkstatt arbeiteten dafür verschiedene Fachleute zusammen.',
    sort(
      'Bringe den Weg einer Flugschrift in die richtige Reihenfolge.',
      [
        'Ein Verfasser schreibt den Text',
        'Der Setzer stellt die Lettern zur Seite zusammen',
        'Der Drucker färbt den Satz ein und presst die Bogen',
        'Händler verkaufen die Hefte in der Stadt',
      ],
      'Erst der Text, dann der Satz, dann der Druck und zuletzt der Vertrieb.',
    ),
  ],
  [
    'zeitstrahl-medien',
    'Zwischen der Erfindung des Drucks und Luthers Thesen vergingen mehrere Jahrzehnte. Erst als es viele Druckereien gab, konnte sich eine Schrift so rasch ausbreiten.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen der Mediengeschichte auf den Zeitstrahl von 1440 bis 1530.',
      axis: { min: 1440, max: 1530, step: 1, tickStep: 20 },
      events: [
        { label: 'Gutenberg erfindet den Buchdruck', year: 1450, tolerance: 6 },
        { label: 'Luthers 95 Thesen', year: 1517, tolerance: 1 },
        { label: 'Luthers Schrift an den Adel', year: 1520, tolerance: 1 },
        { label: 'Spottschrift vom Papstesel', year: 1523, tolerance: 1 },
      ],
      solution: 'um 1450 Buchdruck, 1517 Thesen, 1520 Adelsschrift, 1523 Papstesel',
      explanation: 'Der Druck war schon rund 70 Jahre alt, als die Reformation ihn massenhaft nutzte.',
    }),
  ],
  [
    'analyse-bild',
    'Ein Spottbild ist keine Abbildung der Wirklichkeit. Es übertreibt absichtlich, um eine Meinung zu verstärken.',
    source({
      mode: 'text',
      question: 'Eine Schülerin beschreibt ein Spottbild. Welche Sätze beschreiben, welche deuten?',
      source: example('Notizen zu einem Spottbild'),
      categories: ['Beschreibung', 'Deutung'],
      segments: [
        { text: 'In der Mitte sitzt ein Mann mit einer hohen Krone.', category: 'Beschreibung' },
        { text: 'Der Zeichner will den Mann verächtlich machen.', category: 'Deutung' },
        { text: 'Links stehen drei Menschen mit Geldsäcken.', category: 'Beschreibung' },
        { text: 'Das soll zeigen, dass die Kirche an Geld interessiert sei.', category: 'Deutung' },
        { text: 'Am Rand steht mein Name auf dem Heft.' },
      ],
      solution: 'Beschreibung: Sätze 1 und 3; Deutung: Sätze 2 und 4',
      explanation: 'Zuerst sagt man, was man sieht, dann, was es bedeuten soll. Diese Trennung hilft, ein Bild fair zu beurteilen.',
    }),
  ],
  [
    'fachbegriff',
    'Als der Druck Nachrichten viel schneller und in großer Menge verbreitete, veränderte sich die Öffentlichkeit grundlegend. Historiker vergleichen diese Wirkung mit späteren Umbrüchen durch neue Medien.',
    text(
      'Welches zusammengesetzte Wort beschreibt, dass ein neues Medium die Verbreitung von Nachrichten von Grund auf verändert? Es besteht aus „Medien“ und einem Wort für Umsturz.',
      ['Medienrevolution', 'eine Medienrevolution', 'die Medienrevolution', 'Medien-Revolution'],
      'Medienrevolution',
      'Eine Medienrevolution verändert, wer wann was erfahren kann. Der Buchdruck war dafür ein Beispiel.',
    ),
  ],
  [
    'vergleich-heute',
    'Flugschriften und heutige Beiträge in sozialen Netzen haben Ähnlichkeiten und Unterschiede. Ein Vergleich darf beides nicht verwischen.',
    classify(
      'Trifft die Aussage auf Flugschriften der 1520er Jahre zu oder auf heutige Beiträge in sozialen Netzen?',
      ['Flugschriften um 1520', 'Soziale Netze heute'],
      [
        ['Ein Heft wird gedruckt und von Hand zu Hand gegeben', 0],
        ['Eine Nachricht erreicht in Sekunden andere Kontinente', 1],
        ['Ein Bild muss zuerst in Holz geschnitten werden', 0],
        ['Jeder kann selbst ohne Werkstatt veröffentlichen', 1],
        ['Zustimmung wird unmittelbar durch Kommentare sichtbar', 1],
        ['Viele Inhalte erreichen Menschen vor allem durch Vorlesen', 0],
      ],
      'Spott und Zuspitzung gab es damals wie heute. Tempo und Reichweite unterscheiden sich aber sehr.',
    ),
  ],
  [
    'sprache',
    'Gelehrte schrieben damals oft in Latein. Wer das Volk erreichen wollte, wählte eine andere Sprache.',
    text(
      'In welcher Sprache erschienen viele Flugschriften der Reformation, damit auch Nichtgelehrte sie verstehen konnten?',
      ['Deutsch', 'deutsch', 'auf Deutsch', 'in deutscher Sprache', 'Frühneuhochdeutsch'],
      'Deutsch',
      'Deutsche Texte erreichten weit mehr Menschen als lateinische. Luther schrieb viele Schriften bewusst in der Volkssprache.',
    ),
  ],
], {
  'zahl-flugschriften': 'Flugschrift',
  lesefaehigkeit: 'Flugschrift',
  bedingungen: 'Johannes Gutenberg',
  adelsschrift: 'Flugschrift',
  papstesel: 'Papstesel',
  gegenbild: ['German History in Documents and Images: Siebenköpfiger Luther (1529)', 'https://germanhistorydocs.org/de/von-den-reformationen-bis-zum-dreissigjaehrigen-krieg-1500-1648/siebenkoepfiger-luther-1529'],
  seiten: ['German History in Documents and Images: Christus treibt die Wucherer aus dem Tempel (1521)', 'https://germanhistorydocs.org/de/von-den-reformationen-bis-zum-dreissigjaehrigen-krieg-1500-1648/christus-treibt-die-wucherer-aus-dem-tempel-1521'],
  format: 'Flugschrift',
  preis: 'Flugschrift',
  'technik-reihenfolge': 'Buchdruck',
  'zeitstrahl-medien': 'Johannes Gutenberg',
  'analyse-bild': 'Karikatur',
  fachbegriff: 'Buchdruck',
  'vergleich-heute': 'Flugschrift',
  sprache: 'Flugschrift',
})

// ---------------------------------------------------------------------------
// 2. Reformation in Sachsen-Anhalt: Orte und Gedenken (HS)
// ---------------------------------------------------------------------------
const REGION = ergTopic('reformation-region', 'Luthergedenkstätten in Eisleben und Wittenberg', [
  [
    'orte',
    'Luther wurde in Eisleben geboren. Er wuchs in Mansfeld auf und lehrte später in Wittenberg.',
    match(
      'Ordne den Orten das passende Ereignis aus Luthers Leben zu.',
      [
        ['Eisleben', 'Geburt 1483 und Tod 1546'],
        ['Mansfeld', 'Kindheit und erste Schulzeit'],
        ['Wittenberg', 'Arbeit als Professor und Prediger'],
        ['Worms', 'Auftritt vor Kaiser und Reichstag'],
      ],
      'Krönung zum deutschen König',
      'Drei dieser Orte liegen heute in Sachsen-Anhalt. Worms liegt in Rheinland-Pfalz.',
    ),
    'leben',
  ],
  [
    'unesco',
    'Die Luthergedenkstätten in Eisleben und Wittenberg stehen seit 1996 auf einer Liste der Weltorganisation UNESCO. Sie gelten als Kulturerbe der ganzen Menschheit.',
    mc(
      'Was bedeutet es, dass die Luthergedenkstätten zum UNESCO-Welterbe gehören?',
      'Sie gelten als wertvoll für die ganze Welt und sollen erhalten bleiben',
      [
        'Sie gehören seit 1996 allein dem Staat Sachsen-Anhalt und niemand darf hinein',
        'Sie wurden 1996 neu gebaut, weil die alten Häuser fehlten',
        'Sie sind der Kirche übergeben und dienen nur noch Gottesdiensten',
      ],
      'Welterbe ist ein Titel. Er verpflichtet, die Orte zu schützen und zugänglich zu halten.',
    ),
    'unesco',
  ],
  [
    'schlosskirche',
    'Nach der Überlieferung schlug Luther 1517 in Wittenberg Thesen an eine Kirchentür an. Dort erinnert heute eine Tür aus Metall mit dem Text an diesen Tag.',
    text(
      'An welche Kirche in Wittenberg soll Luther 1517 seine 95 Thesen angeschlagen haben?',
      ['Schlosskirche', 'die Schlosskirche', 'Schloßkirche', 'Schlosskirche Wittenberg', 'an die Schlosskirche', 'Schloss-Kirche'],
      'Schlosskirche',
      'Nach der Überlieferung war es die Tür der Schlosskirche. Ob er die Blätter selbst anschlug, ist in der Forschung umstritten.',
    ),
    'thesen',
  ],
  [
    'stadtkirche',
    'In der Stadtkirche St. Marien in Wittenberg predigte Luther über 30 Jahre lang. Dort steht auch ein Altarbild der Werkstatt Cranach.',
    mc(
      'Welche Wittenberger Kirche war über 30 Jahre lang der Ort von Luthers Predigten?',
      'Die Stadtkirche St. Marien',
      ['Der Dom zu Magdeburg', 'Die Marktkirche in Halle', 'Die Kirche auf der Wartburg'],
      'Die Schlosskirche ist durch die Thesen berühmt. Gepredigt hat Luther vor allem in der Stadtkirche.',
    ),
  ],
  [
    'denkmal',
    'Auf dem Marktplatz von Wittenberg steht seit 1821 ein Standbild Luthers. Es zeigt ihn als Bürger und Gelehrten, nicht als Fürsten.',
    mc(
      'Das Lutherdenkmal in Wittenberg wurde 1821 enthüllt. Warum war das etwas Neues?',
      'Ein Bürger wurde wie sonst nur Herrscher öffentlich geehrt',
      [
        'Es war das erste Denkmal überhaupt, das in Deutschland stand',
        'Luther lebte damals noch und wohnte selbst dabei',
        'Die Stadt hatte vorher nie von Luther gehört',
      ],
      'Lange wurden vor allem Fürsten als Standbild gezeigt. Luther war kein Adliger.',
    ),
    'denkmal',
  ],
  [
    'feiertag',
    'In Sachsen-Anhalt ist ein Tag im Herbst gesetzlich arbeitsfrei. Er erinnert an den Beginn der Reformation und gilt dort seit der Wiedervereinigung 1990.',
    text(
      'An welchem Datum erinnert der gesetzliche Feiertag in Sachsen-Anhalt an die Thesen Luthers? Schreibe Tag und Monat.',
      ['31. Oktober', '31.10.', '31.10', '31 Oktober', 'am 31. Oktober', '31. 10.'],
      '31. Oktober',
      'Am 31. Oktober 1517 soll Luther seine Thesen bekannt gemacht haben. 2017 war der Tag zum 500. Jubiläum in ganz Deutschland frei.',
    ),
    'thesen',
  ],
  [
    'gedenken-formen',
    'Erinnern kann auf viele Arten geschehen. Ein Museum, ein Fest und eine Straße erinnern jeweils anders.',
    match(
      'Ordne jeder Form des Gedenkens ein Beispiel aus der Region zu.',
      [
        ['Gedenkstätte', 'das Geburtshaus Luthers in Eisleben'],
        ['Denkmal', 'das Standbild auf dem Markt in Wittenberg'],
        ['Jubiläum', 'die Feiern zu 500 Jahren im Jahr 2017'],
        ['Stadtname', '„Lutherstadt“ vor Wittenberg und Eisleben'],
      ],
      'eine Verordnung über Zölle auf Getreide',
      'Häuser, Figuren, Feiern und Namen halten die Erinnerung auf unterschiedliche Weise wach.',
    ),
    'formen',
  ],
  [
    'inszenierung',
    'Städte zeigen Geschichte oft als Fest. Verkleidete Menschen, Märkte und Umzüge sollen Vergangenheit lebendig machen.',
    classify(
      'Ein Reformationsfest wird gefeiert. Was ist eine Inszenierung, was ist ein Überrest aus der Zeit selbst?',
      ['Inszenierung von heute', 'Überrest aus der Zeit'],
      [
        ['Ein Mann spielt Luther in einem Umzug', 0],
        ['Eine gedruckte Flugschrift von 1520', 1],
        ['Ein Markt mit nachgebauten Ständen', 0],
        ['Ein Altarbild aus der Werkstatt Cranach', 1],
        ['Eine Lichtschau an der Kirchenfassade', 0],
        ['Ein Haus, in dem damals Menschen lebten', 1],
      ],
      'Eine Inszenierung stellt Vergangenheit nach. Ein Überrest ist selbst aus der Zeit erhalten.',
    ),
    'inszenierung',
  ],
  [
    'magdeburg',
    'Nach seinem Sieg über die evangelischen Fürsten wollte der Kaiser 1548 den Glauben im Reich neu regeln. Seine Übergangsregelung heißt Augsburger Interim.',
    cause(
      'Magdeburg war 1548 eine Hochburg des Protests. Ordne Ursache und Folge zu.',
      [
        ['Der Kaiser erlässt das Augsburger Interim', 'Magdeburg weigert sich, es anzunehmen'],
        ['Drucker in Magdeburg setzen Streitschriften', 'Kritik am Interim wird weit verbreitet'],
        ['Die Stadt gibt trotz Drohungen nicht nach', 'Sie wird mit Waffengewalt belagert'],
        ['Luthers Lehre hatte dort viele Anhänger', 'Die Bürger wollen ihren Glauben behalten'],
      ],
      'Die Stadt wehrte sich auch mit gedruckten Schriften. Nach der Belagerung 1550/51 ergab sie sich, durfte aber evangelisch bleiben.',
    ),
  ],
  [
    'meinungen',
    'Menschen bewerten das Gedenken an die Reformation verschieden. Ein gutes Urteil nennt Gründe und übersieht auch schwierige Seiten nicht.',
    source({
      mode: 'text',
      question: 'Vier erfundene Stimmen zum Reformationsjubiläum 2017. Ordne zu: Wer lobt, wer kritisiert?',
      source: example('Stimmen zum Jubiläum'),
      categories: ['Lob', 'Kritik'],
      segments: [
        { text: 'Die Ausstellungen haben mir viel erklärt und ich habe Neues gelernt.', category: 'Lob' },
        { text: 'Mir wurde zu viel mit Luther-Figuren und Souvenirs verdient.', category: 'Kritik' },
        { text: 'Zum ersten Mal sind Gäste aus aller Welt in unsere Stadt gekommen.', category: 'Lob' },
        { text: 'Luthers harte Worte gegen Juden wurden mir zu wenig erklärt.', category: 'Kritik' },
        { text: 'Im Jahr 2017 habe ich Urlaub gemacht.' },
      ],
      solution: 'Lob: Sätze 1 und 3; Kritik: Sätze 2 und 4',
      explanation: 'Gedenken kann erklären und Gäste anziehen, aber auch vermarkten oder Schwieriges ausblenden. Luther äußerte sich auch feindselig gegen Juden, was man nicht verschweigen darf.',
    }),
  ],
  [
    'filme-feste',
    'Auch heute begegnet Luther vielen Menschen in Filmen und auf Festen. Solche Darstellungen erzählen frei: Der Spielfilm von 2003 enthält zum Beispiel erfundene Figuren.',
    match(
      'Wie begegnet Luther den Menschen heute? Ordne jeder Form die passende Beschreibung zu.',
      [
        ['Spielfilm „Luther“ (2003)', 'Ein Schauspieler stellt den Reformator im Kino dar'],
        ['Fest „Luthers Hochzeit“', 'Ein Umzug in Wittenberg erinnert an die Heirat von 1525'],
        ['Reformationstag', 'Ein gesetzlicher Feiertag erinnert an die Thesen von 1517'],
        ['Lutherhaus in Wittenberg', 'Ein Museum zeigt Gegenstände aus Luthers Zeit'],
      ],
      'Eine Wahl, bei der Luther als Kandidat antritt',
      'Film und Fest stellen Vergangenheit nach, das Museum zeigt Erhaltenes. Ein Spielfilm ist kein Beweis dafür, wie es wirklich war.',
    ),
  ],
  [
    'leben-zeit',
    'Luthers Leben spielte sich zu großen Teilen auf dem Gebiet des heutigen Sachsen-Anhalt ab. Er starb dort, wo er geboren wurde.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen aus Luthers Leben auf den Zeitstrahl von 1470 bis 1550.',
      axis: { min: 1470, max: 1550, step: 1, tickStep: 20 },
      events: [
        { label: 'Geburt in Eisleben', year: 1483, tolerance: 2 },
        { label: 'Die 95 Thesen', year: 1517, tolerance: 2 },
        { label: 'Heirat mit Katharina von Bora', year: 1525, tolerance: 2 },
        { label: 'Tod in Eisleben', year: 1546, tolerance: 2 },
      ],
      solution: '1483 Geburt, 1517 Thesen, 1525 Heirat, 1546 Tod',
      explanation: 'Eisleben ist Anfang und Ende seines Lebens. Die Thesen und die Heirat gehören zu Wittenberg.',
    }),
    'leben',
  ],
  [
    'bundesland',
    'Wittenberg und Eisleben liegen heute in einem Bundesland. Es entstand 1990 wieder und hat die Hauptstadt Magdeburg.',
    text(
      'In welchem Bundesland liegen heute Wittenberg und Eisleben?',
      ['Sachsen-Anhalt', 'Sachsen Anhalt', 'in Sachsen-Anhalt', 'Land Sachsen-Anhalt'],
      'Sachsen-Anhalt',
      'Die Gegend gehörte damals zu verschiedenen Herrschaften. Heute liegt sie in Sachsen-Anhalt.',
    ),
  ],
  [
    'gedenkort-pflege',
    'Alte Häuser brauchen Pflege. Sie erzählen nur dann lange Geschichte, wenn man sie erhält.',
    multi(
      'Welche Aufgaben hat eine Gedenkstätte wie das Lutherhaus? Wähle alle passenden.',
      ['Gegenstände aufbewahren und schützen', 'Besuchern die Zeit erklären', 'Forschung zu Luther ermöglichen'],
      ['Nur eine einzige Meinung über Luther vorschreiben', 'Alte Funde verkaufen, um Platz zu schaffen'],
      'Gedenkstätten sammeln, bewahren, erklären und forschen. Sie sollen zum Nachdenken anregen.',
    ),
  ],
  [
    'werbung',
    'Für Städte ist das Gedenken auch Werbung. Gäste übernachten, essen und kaufen in der Stadt.',
    source({
      mode: 'evidence',
      question: 'Lies den Werbetext. Markiere die Abschnitte, die zeigen, dass Gäste angelockt werden sollen.',
      statement: 'Der Text wirbt für den Besuch der Stadt.',
      source: example('Werbung für eine Lutherstadt'),
      segments: [
        { text: 'Kommt und erlebt ein Wochenende wie zu Luthers Zeiten!', evidence: true },
        { text: 'Luther wurde 1483 geboren.' },
        { text: 'Übernachtungen mit Frühstück bieten viele Gasthäuser an.', evidence: true },
        { text: 'Die Reformation begann im 16. Jahrhundert.' },
      ],
      solution: 'Abschnitte 1 und 3',
      explanation: 'Einladung und Angebote richten sich an Besucher. Die Jahreszahlen sind reine Angaben.',
    }),
  ],
  [
    'ursache-reisen',
    'Die Reformation bewegt bis heute Menschen aus vielen Ländern, die Orte zu besuchen. Dort sehen sie Häuser, Kirchen und Bilder.',
    mc(
      'Warum reisen viele Menschen nach Wittenberg und Eisleben?',
      'Dort kann man Orte aus Luthers Leben besuchen',
      [
        'Dort liegen die ältesten Städte der Welt',
        'Dort wurde der Buchdruck erfunden',
        'Dort regierte Luther als König',
      ],
      'Die Orte sind mit Luthers Leben verbunden. Luther war nie ein König.',
    ),
  ],
], {
  orte: 'Martin Luther',
  unesco: ['UNESCO: Luthergedenkstätten in Eisleben und Wittenberg', 'https://www.unesco.de/staette/luthergedenkstaetten-in-eisleben-und-wittenberg/'],
  schlosskirche: 'Schlosskirche (Lutherstadt Wittenberg)',
  stadtkirche: ['UNESCO: Luthergedenkstätten in Eisleben und Wittenberg', 'https://www.unesco.de/staette/luthergedenkstaetten-in-eisleben-und-wittenberg/'],
  denkmal: 'Lutherdenkmal',
  feiertag: 'Reformationstag',
  'gedenken-formen': 'Gedenkstätte',
  inszenierung: 'Reenactment',
  magdeburg: ['Kulturhistorisches Museum Magdeburg: Gegen Kaiser und Papst (englisch)', 'https://www.khm-magdeburg.de/en/sonderausstellung/against-the-emperor-and-the-pope/'],
  meinungen: 'Reformationstag',
  'filme-feste': 'Luther (2003)',
  'leben-zeit': 'Martin Luther',
  bundesland: 'Sachsen-Anhalt',
  'gedenkort-pflege': 'Gedenkstätte',
  werbung: 'Werbung',
  'ursache-reisen': 'Martin Luther',
})

// ---------------------------------------------------------------------------
// 3. Barocke Schlösser in Sachsen-Anhalt und Versailles (HS)
// ---------------------------------------------------------------------------
const SCHLOSS = ergTopic('barockschloss', 'Schloss Versailles', [
  [
    'orte-schloesser',
    'In Sachsen-Anhalt gibt es mehrere Schlösser und Gärten im Stil des Barock und des Rokoko. Fürsten ließen sie als Wohnsitz oder Sommersitz bauen.',
    match(
      'Ordne jedem Schloss die passende Beschreibung zu.',
      [
        ['Oranienbaum', 'niederländisch geprägtes Sommerschloss für Fürstin Henriette Catharina'],
        ['Mosigkau', 'Rokoko-Sommerschloss für Prinzessin Anna Wilhelmine'],
        ['Neu-Augustusburg', 'Residenz der Herzöge in Weißenfels'],
        ['Hundisburg', 'Barockschloss der Familie von Alvensleben bei Haldensleben'],
      ],
      'Burg aus dem Mittelalter mit Wassergraben in Bayern',
      'Alle vier Anlagen liegen in Sachsen-Anhalt. Jede hat eine eigene Geschichte.',
    ),
    'schloesser',
  ],
  [
    'versailles-umzug',
    'Ludwig XIV. ließ ein kleines Jagdschloss bei Paris zu einer riesigen Anlage ausbauen. 1682 zog sein Hof dorthin.',
    mc(
      'Warum holte Ludwig XIV. den Hof nach Versailles?',
      'Er wollte dort seine Macht zeigen und den Adel an sich binden',
      [
        'Er wollte dort als Bauer leben und auf Macht verzichten',
        'Er wollte dort eine Volksschule für alle Kinder gründen',
        'Er wollte den Regierungssitz nach England verlegen',
      ],
      'Wer beim König wohnte oder ihm diente, stand unter seinem Blick. Pracht zeigte die Macht.',
    ),
    'versailles',
  ],
  [
    'vergleich',
    'Die Schlösser in der Region sind viel kleiner als Versailles. Sie ahmen aber oft Ordnung und Pracht großer Vorbilder nach.',
    classify(
      'Trifft die Aussage auf Versailles zu oder auf Oranienbaum?',
      ['Versailles', 'Oranienbaum'],
      [
        ['Sitz des französischen Königs und seiner Regierung', 0],
        ['Ein Sommersitz für eine Fürstin in Anhalt-Dessau', 1],
        ['Ein Spiegelsaal mit über 350 Spiegeln', 0],
        ['Der Ort trägt den Namen eines Baumes, der für das Haus Oranien steht', 1],
        ['Ein riesiger Garten von André Le Nôtre', 0],
        ['Niederländische Vorbilder prägen den Bau', 1],
      ],
      'Versailles diente dem König zum Regieren. Oranienbaum war ein Sommersitz in einem kleinen Fürstentum.',
    ),
    'versailles',
  ],
  [
    'merkmale-barock',
    'Barocke Anlagen sind streng geplant. Schloss und Garten sollen wie ein großes Ganzes wirken.',
    multi(
      'Woran erkennst du eine barocke Schloss- und Gartenanlage? Wähle alle passenden Merkmale.',
      ['Gerade Wege und eine klare Achse', 'Beete in regelmäßigen Mustern', 'Das Schloss als Mittelpunkt der Anlage'],
      ['Wilde Wiesen ohne jeden Plan', 'Ein hoher Burgfried mit Schießscharten'],
      'Barocke Gärten ordnen die Natur nach einem Plan. Burgen mit Schießscharten gehören ins Mittelalter.',
    ),
    'barock',
  ],
  [
    'entstehung',
    'Ein Schlossbau brauchte Geld, Material und viele Arbeiter. Über Steuern und Abgaben zahlte das Land dafür.',
    cause(
      'Ordne beim Schlossbau Ursache und Folge zu.',
      [
        ['Ein Fürst will seinen Rang zeigen', 'Er plant ein prächtiges Schloss'],
        ['Ein Bau dauert viele Jahre', 'Handwerker und Künstler haben lange Arbeit'],
        ['Die Kosten sind sehr hoch', 'Das Land muss mehr Abgaben aufbringen'],
        ['Ein Krieg hat ein altes Schloss zerstört', 'An seiner Stelle entsteht ein Neubau'],
      ],
      'Schlösser zeigen Rang, kosten aber viel. In Weißenfels entstand der Neubau nach der Zerstörung einer alten Burg durch Truppen.',
    ),
  ],
  [
    'zeit',
    'Die Anlagen der Region entstanden in verschiedenen Jahrzehnten. Versailles war dafür ein berühmtes Vorbild.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse rund um die Schlösser auf den Zeitstrahl von 1650 bis 1760.',
      axis: { min: 1650, max: 1760, step: 1, tickStep: 20 },
      events: [
        { label: 'Grundstein in Weißenfels', year: 1660, tolerance: 6 },
        { label: 'Hof zieht nach Versailles', year: 1682, tolerance: 4 },
        { label: 'Hundisburg wird neu gebaut', year: 1693, tolerance: 4 },
        { label: 'Bau von Mosigkau beginnt', year: 1752, tolerance: 6 },
      ],
      solution: '1660 Weißenfels, 1682 Versailles, 1693 Hundisburg, 1752 Mosigkau',
      explanation: 'Die Jahre zeigen: Das Schlossbauen der Fürsten dauerte fast ein Jahrhundert lang an.',
    }),
  ],
  [
    'denkmalschutz',
    'Schlösser sind alt und empfindlich. Dächer, Mauern und Gärten müssen regelmäßig repariert werden.',
    source({
      mode: 'text',
      question: 'Lies die erfundene Diskussion im Stadtrat. Ordne: Nutzen der Pflege oder Aufwand?',
      source: example('Debatte um ein Schloss'),
      categories: ['Nutzen', 'Aufwand'],
      segments: [
        { text: 'Gäste kommen wegen des Schlosses in unsere Stadt.', category: 'Nutzen' },
        { text: 'Das neue Dach kostet sehr viel Geld.', category: 'Aufwand' },
        { text: 'Kinder können hier Geschichte sehen und anfassen.', category: 'Nutzen' },
        { text: 'Fachleute müssen jahrelang arbeiten.', category: 'Aufwand' },
        { text: 'Heute beginnt die Sitzung um sieben Uhr.' },
      ],
      solution: 'Nutzen: Sätze 1 und 3; Aufwand: Sätze 2 und 4',
      explanation: 'Denkmalpflege kostet Geld und Zeit, bringt aber Bildung und Gäste. Beides gehört in ein Urteil.',
    }),
    'pflege',
  ],
  [
    'zerstoerung',
    'Manche Schlösser wurden im 20. Jahrhundert schwer beschädigt. In Hundisburg brannte nach dem Krieg 1945 ein großer Teil des Gebäudes aus und wird seit den 1990er Jahren wiederhergestellt.',
    mc(
      'Ein Schloss brennt ab und wird Jahrzehnte später wieder aufgebaut. Was bedeutet das für die Besucher?',
      'Sie sehen alte Mauern und auch neu ergänzte Teile',
      [
        'Sie sehen ausschließlich Bauteile, die seit 1693 unverändert sind',
        'Sie dürfen das Gebäude nicht mehr betreten',
        'Sie sehen nun ein Gebäude in einem ganz anderen Stil',
      ],
      'Ein Wiederaufbau ergänzt Verlorenes. Dabei soll erkennbar bleiben, was alt ist.',
    ),
    'brand',
  ],
  [
    'tag-denkmal',
    'Einmal im Jahr öffnen viele sonst verschlossene Denkmale ihre Türen. Das findet in Deutschland immer am zweiten Sonntag im September statt.',
    text(
      'Wie heißt der jährliche Aktionstag, an dem im September viele Denkmale kostenlos geöffnet werden?',
      ['Tag des offenen Denkmals', 'der Tag des offenen Denkmals', 'Tag der offenen Denkmale', 'Denkmaltag', 'Tag des Denkmals'],
      'Tag des offenen Denkmals',
      'Der Tag macht Lust, Bauwerke der Vergangenheit kennenzulernen und zu schützen.',
    ),
  ],
  [
    'aufgaben-pflege',
    'Denkmalpflege und Denkmalschutz sind verwandt. Schutz verhindert Schäden, Pflege repariert und erhält.',
    match(
      'Ordne jedem Begriff rund um alte Bauwerke die Bedeutung zu.',
      [
        ['Denkmalschutz', 'Regeln, die das Zerstören verbieten'],
        ['Restaurierung', 'Schäden sorgfältig ausbessern'],
        ['Rekonstruktion', 'Verlorenes nach Vorlagen neu aufbauen'],
        ['Führung', 'Besuchern das Bauwerk erklären'],
      ],
      'ein Gebäude ohne Grund abreißen',
      'Schutz, Ausbessern, Neuaufbau und Erklären dienen dem gleichen Ziel: das Erbe zu bewahren.',
    ),
  ],
  [
    'nutzung-wandel',
    'Viele Schlösser wurden im Lauf der Zeit anders genutzt. Neu-Augustusburg war nach dem Herzogtum auch Kaserne und ist heute Museum.',
    sort(
      'Bringe die Nutzungen des Schlosses Neu-Augustusburg in Weißenfels in die richtige Reihenfolge.',
      ['Residenz der Herzöge', 'Kaserne unter preußischer Herrschaft', 'Haus für Geflüchtete nach dem Krieg', 'Museum mit Schuhausstellung'],
      'Residenz bis 1746, ab 1815 Kaserne, nach 1945 Unterkunft für Geflüchtete, später Museum.',
    ),
  ],
  [
    'meinung-fuerst',
    'Ein Fürst zeigte durch sein Schloss, wie mächtig und gebildet er sein wollte. Gäste sollten staunen.',
    quote(
      'Ein erfundener Fürst spricht zu seinem Gast. Was soll der Gast über ihn denken?',
      '„Wenn du durch mein Tor trittst, soll dir sofort klar sein: Hier wohnt ein großer Herr. Sieh die langen Alleen und die goldenen Säle!“',
      'erfundener Beispieltext',
      'Er ist reich, mächtig und geschmackvoll',
      ['Er ist arm und braucht Spenden', 'Er will seine Herrschaft abgeben', 'Er hält Schlösser für unnütz'],
      'Alleen und goldene Säle sollen beeindrucken. Das Bauwerk wirkt wie eine Botschaft.',
    ),
    'botschaft',
  ],
  [
    'koenig-name',
    'Der französische König, der Versailles ausbauen ließ, regierte sehr lange. Man nennt ihn auch den Sonnenkönig.',
    text(
      'Welcher französische König ließ Versailles zu einem prächtigen Schloss ausbauen?',
      ['Ludwig XIV.', 'Ludwig XIV', 'Ludwig der Vierzehnte', 'Ludwig der 14.', 'Ludwig 14', 'Louis XIV', 'der Sonnenkönig', 'Sonnenkönig'],
      'Ludwig XIV.',
      'Ludwig XIV. baute Versailles aus und machte es zum Zentrum seiner Herrschaft.',
    ),
    'versailles',
  ],
  [
    'planen-ausflug',
    'Wer ein Schloss erkunden will, bereitet Fragen vor. Gute Fragen zielen auf Bauzeit, Bauherrn, Kosten und heutige Nutzung.',
    classify(
      'Welche Frage hilft, die Entstehung zu untersuchen, welche die heutige Pflege?',
      ['Entstehung', 'Pflege heute'],
      [
        ['Wer ließ das Schloss bauen?', 0],
        ['Wer bezahlt die Reparaturen?', 1],
        ['Aus welchem Land kamen die Vorbilder?', 0],
        ['Wie viele Besucher kommen heute?', 1],
        ['In welchem Jahr begann der Bau?', 0],
        ['Welche Schäden gibt es am Dach?', 1],
      ],
      'Fragen nach Auftraggeber und Zeit führen in die Vergangenheit, Fragen nach Geld und Schäden in die Gegenwart.',
    ),
  ],
  [
    'digital-praesentieren',
    'Eine barocke Schlossanlage besteht aus Gebäude und Garten. Eine digitale Präsentation führt die Zuschauer Schritt für Schritt durch beides.',
    match(
      'Du erstellst eine digitale Präsentation über eine Schlossanlage. Ordne jeder Folie ihren Inhalt zu.',
      [
        ['Titelfolie', 'Name und Ort der Anlage'],
        ['Folie zur Entstehung', 'Wer bauen ließ und wann'],
        ['Folie zum Rundgang', 'Plan und Fotos von Schloss und Garten'],
        ['Folie mit Nachweisen', 'Woher Texte und Bilder stammen'],
      ],
      'Private Adressen der Besucher',
      'Erst nennt die Präsentation den Ort, dann erklärt und zeigt sie ihn. Am Ende stehen die Nachweise.',
    ),
  ],
  [
    'spiegelsaal',
    'In Versailles ließ der König zwischen 1678 und 1684 eine lange Galerie bauen. Sie hat große Fenster zum Garten und viele Wandflächen, die das Licht zurückwerfen.',
    text(
      'Wie heißt der berühmte Saal in Versailles, in dem 1871 ein deutscher Kaiser ausgerufen wurde?',
      ['Spiegelsaal', 'der Spiegelsaal', 'Spiegelgalerie', 'die Spiegelgalerie', 'Galerie der Spiegel'],
      'Spiegelsaal',
      'Der Saal ist rund 75 Meter lang. Dort suchten Höflinge die Nähe des Königs.',
    ),
    'versailles',
  ],
], {
  'orte-schloesser': ['Gartenträume – Historische Parks in Sachsen-Anhalt', 'https://gartentraeume-sachsen-anhalt.de/'],
  'versailles-umzug': 'Schloss Versailles',
  vergleich: ['Gartenträume Sachsen-Anhalt: Oranienbaum (englisch)', 'https://gartentraeume-sachsen-anhalt.de/en/garden-dreams-parks/oranienbaum-palace-and-gardens.html'],
  'merkmale-barock': 'Barockgarten',
  entstehung: 'Schloss Neu-Augustusburg',
  zeit: 'Schloss Hundisburg',
  denkmalschutz: 'Denkmalpflege',
  zerstoerung: 'Schloss Hundisburg',
  'tag-denkmal': 'Tag des offenen Denkmals',
  'aufgaben-pflege': 'Denkmalpflege',
  'nutzung-wandel': 'Schloss Neu-Augustusburg',
  'meinung-fuerst': 'Barockschloss',
  'koenig-name': 'Ludwig XIV.',
  'planen-ausflug': 'Schloss (Architektur)',
  'digital-praesentieren': 'Barockgarten',
  spiegelsaal: 'Schloss Versailles',
})

// ---------------------------------------------------------------------------
// 4. Anhalt-Dessau: ein aufgeklärter Kleinstaat (HS)
// ---------------------------------------------------------------------------
const DESSAU = ergTopic('anhalt-dessau', 'Leopold III. Friedrich Franz (Anhalt-Dessau)', [
  [
    'wer-franz',
    'Ein Fürst regierte Anhalt-Dessau sehr lange. Er war ein Anhänger der Aufklärung und reiste in viele Länder.',
    text(
      'Wie nennt man kurz den Fürsten, der Anhalt-Dessau im Zeitalter der Aufklärung regierte und das Gartenreich anlegen ließ? Gib seinen Rufnamen an.',
      ['Fürst Franz', 'Franz', 'Leopold III.', 'Leopold III', 'Leopold III. Friedrich Franz', 'Leopold Friedrich Franz', 'Fürst Leopold III.'],
      'Fürst Franz (Leopold III. Friedrich Franz)',
      'Er regierte von 1758 bis 1817 und wurde 1807 Herzog.',
    ),
    'franz',
  ],
  [
    'reformfelder',
    'Fürst Franz wollte sein kleines Land verbessern. Er begann in vielen Bereichen Neuerungen.',
    match(
      'Ordne jeder Reform ein Beispiel aus Anhalt-Dessau zu.',
      [
        ['Landwirtschaft', 'Mustergüter zeigen neue Anbaumethoden'],
        ['Straßen', 'Wege werden ausgebaut und mit Bäumen bepflanzt'],
        ['Schule', 'eine neue Erziehungsanstalt wird 1774 eröffnet'],
        ['Kunst und Garten', 'ein Landschaftspark wird für alle geöffnet'],
      ],
      'eine Kriegsflotte wird gebaut',
      'Die Reformen sollten Wohlstand, Bildung und Schönheit verbinden. Eine Flotte gab es in dem kleinen Land nicht.',
    ),
    'reformen',
  ],
  [
    'philanthropin',
    'Basedow gründete mit Unterstützung des Fürsten eine besondere Schule. Sie nahm Jungen unabhängig von Religion und Stand auf.',
    mc(
      'Was war an der Erziehungsanstalt „Philanthropinum“ in Dessau neu?',
      'Spielen, Anschauen und Turnen gehörten zum Lernen dazu',
      [
        'Nur der älteste Sohn eines Adligen durfte dort lernen',
        'Die Kinder lernten ausschließlich Bibelverse auswendig',
        'Mädchen und Jungen wurden in Fabriken ausgebildet',
      ],
      'Die Schüler lernten auch durch Anschauung, moderne Sprachen, Handwerk und Bewegung. Aufgenommen wurden nur Jungen.',
    ),
    'schule',
  ],
  [
    'toleranz',
    'Unter Fürst Franz wuchs die jüdische Bevölkerung in Dessau. Trotzdem bekamen Juden keine gleichen Bürgerrechte und mussten Sonderabgaben zahlen.',
    source({
      mode: 'evidence',
      question: 'Markiere die Belege dafür, dass die Gleichberechtigung in Anhalt-Dessau Grenzen hatte.',
      statement: 'Toleranz bedeutete damals noch keine gleichen Rechte.',
      source: example('Notizen über Juden in Anhalt-Dessau'),
      segments: [
        { text: 'Viele jüdische Familien lebten in Dessau.' },
        { text: 'Eine jüdische Zeitschrift namens „Sulamith“ erschien in der Stadt.' },
        { text: 'Juden hatten keine vollen Bürgerrechte.', evidence: true },
        { text: 'Sondersteuern für Juden blieben bestehen.', evidence: true },
      ],
      solution: 'Abschnitte 3 und 4',
      explanation: 'Zulassung und Zeitschrift zeigen Offenheit. Fehlende Rechte und Sondersteuern zeigen die Grenzen.',
    }),
    'toleranz',
  ],
  [
    'gartenreich-welterbe',
    'Das Gartenreich Dessau-Wörlitz verbindet Schlösser, Gärten und Felder. Die UNESCO nahm es im Jahr 2000 in ihre Liste auf.',
    mc(
      'Das Gartenreich Dessau-Wörlitz ist Welterbe. Was folgt daraus?',
      'Es soll für kommende Generationen bewahrt werden',
      [
        'Niemand darf den Park mehr betreten',
        'Die Schlösser gehören seitdem der Stadt Berlin',
        'Es darf beliebig umgebaut werden',
      ],
      'Welterbe zu sein heißt: Das Erbe ist so wertvoll, dass es geschützt wird. Der Park bleibt für Besucher offen.',
    ),
    'welterbe',
  ],
  [
    'park-offen',
    'Der Wörlitzer Park war von Anfang an für die Menschen offen. Das war damals nicht selbstverständlich, denn viele Gärten dienten nur dem Adel.',
    quote(
      'Eine erfundene Besucherin beschreibt den Park. Welche Idee erkennst du?',
      '„Am Sonntag gehe ich ohne Erlaubnisschein durch den Park. Es gibt keinen Zaun zur Stadt, und ich kann Felder, Teiche und Bauwerke ansehen.“',
      'erfundener Beispieltext',
      'Der Garten soll alle erfreuen und bilden',
      ['Der Garten dient nur der Jagd des Fürsten', 'Die Bürger dürfen nur arbeiten', 'Der Park ist ein Gefängnis'],
      'Der Park stand offen und sollte bilden. Er war kein abgesperrtes Jagdgebiet.',
    ),
    'welterbe',
  ],
  [
    'nutzen-schoen',
    'Im Gartenreich sollten Nützliches und Schönes zusammengehören. Felder lagen mitten im Park.',
    classify(
      'Dient die Sache eher dem Nutzen oder der Schönheit?',
      ['Nutzen', 'Schönheit'],
      [
        ['Gute Straßen für den Handel', 0],
        ['Ein kleiner Tempel am Wasser', 1],
        ['Felder im Park', 0],
        ['Freie Blicke zu fernen Gebäuden', 1],
        ['Mustergüter für Bauern', 0],
        ['Eine Statue im Gartensaal', 1],
      ],
      'Die Reformidee verbindet beides: Felder und Straßen nützen, Bauten und Ausblicke erfreuen.',
    ),
  ],
  [
    'zeit-dessau',
    'Die Reformen des Fürsten verteilten sich über Jahrzehnte. Der Park wurde von etwa 1765 bis 1813 gestaltet.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen aus Anhalt-Dessau auf den Zeitstrahl von 1750 bis 2010.',
      axis: { min: 1750, max: 2010, step: 1, tickStep: 50 },
      events: [
        { label: 'Der Fürst beginnt zu regieren', year: 1758, tolerance: 7 },
        { label: 'Neue Schule in Dessau eröffnet', year: 1774, tolerance: 7 },
        { label: 'Fürst wird Herzog', year: 1807, tolerance: 8 },
        { label: 'Gartenreich wird Welterbe', year: 2000, tolerance: 8 },
      ],
      solution: '1758 Regierungsbeginn, 1774 Philanthropinum, 1807 Herzog, 2000 Welterbe',
      explanation: 'Vom Beginn seiner Herrschaft bis zur Ehrung als Welterbe liegen mehr als 240 Jahre.',
    }),
  ],
  [
    'ursache-reform',
    'Ein kleines Land braucht Ideen, um stark und wohlhabend zu werden. Der Fürst suchte sie auch auf Reisen.',
    cause(
      'Ordne bei den Reformen Ursache und Folge zu.',
      [
        ['Der Fürst reist nach England und Italien', 'Er bringt Ideen für Gärten und Bauten mit'],
        ['Die Felder sollen mehr liefern', 'Neue Anbauweisen werden erprobt'],
        ['Kinder sollen besser lernen', 'Eine neue Schule wird gegründet'],
        ['Waren sollen leichter transportiert werden', 'Straßen werden ausgebaut'],
      ],
      'Die Reisen gaben Vorbilder, die Reformen setzten sie in Anhalt-Dessau um.',
    ),
  ],
  [
    'architekt',
    'Ein Freund des Fürsten plante Gebäude im klassizistischen Stil. Er begleitete ihn auf Studienreisen.',
    text(
      'Wie hieß der Baumeister, der mit dem Fürsten von Anhalt-Dessau reiste und in Wörlitz das Schloss entwarf? Nenne seinen Nachnamen.',
      ['Erdmannsdorff', 'Friedrich Wilhelm von Erdmannsdorff', 'von Erdmannsdorff', 'Erdmannsdorf'],
      'Erdmannsdorff',
      'Friedrich Wilhelm von Erdmannsdorff prägte mit seinem Stil viele Bauten im Gartenreich.',
    ),
  ],
  [
    'aufgeklaert',
    'Aufgeklärte Herrscher wollten das Wohl ihres Landes mit Vernunft fördern. Sie teilten ihre Macht aber meist nicht.',
    multi(
      'Was passt zu einem aufgeklärten Kleinstaat wie Anhalt-Dessau? Wähle alle passenden Aussagen.',
      ['Der Fürst führt Reformen durch', 'Schule und Bildung werden gefördert', 'Die Macht bleibt beim Fürsten'],
      ['Ein gewähltes Parlament beschließt alle Gesetze', 'Alle Bürger haben dasselbe Stimmrecht'],
      'Reformen von oben sind kennzeichnend. Eine Demokratie war der Staat nicht.',
    ),
    'aufgeklaert',
  ],
  [
    'urteil',
    'Man sollte Herrscher weder nur loben noch nur tadeln. Der Fürst setzte viel um, sein Reformeifer ließ später aber nach.',
    source({
      mode: 'text',
      question: 'Sortiere die Sätze über den Fürsten von Anhalt-Dessau in Leistung und Grenze.',
      source: example('Bewertung des Fürsten'),
      categories: ['Leistung', 'Grenze'],
      segments: [
        { text: 'Er öffnete seinen Park für die Bevölkerung.', category: 'Leistung' },
        { text: 'Juden erhielten trotz mancher Offenheit keine gleichen Rechte.', category: 'Grenze' },
        { text: 'Er förderte eine neuartige Schule.', category: 'Leistung' },
        { text: 'Im Alter verfolgte er seine Reformen weniger tatkräftig.', category: 'Grenze' },
        { text: 'Dessau liegt an der Mulde und nahe der Elbe.' },
      ],
      solution: 'Leistung: Sätze 1 und 3; Grenze: Sätze 2 und 4',
      explanation: 'Ein faires Urteil nennt Leistungen und Grenzen. Ortsangaben allein bewerten nichts.',
    }),
    'toleranz',
  ],
  [
    'wirtschaft',
    'Die Wirtschaft des Landes lebte vor allem von der Landwirtschaft. Deshalb setzten viele Neuerungen dort an.',
    mc(
      'Warum waren Mustergüter eine wirtschaftliche Reform?',
      'Bauern konnten dort bessere Methoden sehen und nachahmen',
      [
        'Sie ersetzten alle Städte des Landes durch kleine Dörfer',
        'Sie verboten den Bauern den Ackerbau und die Viehzucht',
        'Sie waren große Fabriken zur Herstellung von Waffen',
      ],
      'Ein Mustergut zeigt, wie es besser geht. So sollten Erträge steigen.',
    ),
  ],
  [
    'herzog',
    'Im Jahr 1807 trat das Land dem Rheinbund bei. Dabei erhielt der Regent einen höheren Titel.',
    text(
      'Welchen höheren Titel erhielt der Fürst von Anhalt-Dessau im Jahr 1807?',
      ['Herzog', 'den Titel Herzog', 'Herzog von Anhalt-Dessau'],
      'Herzog',
      'Aus Fürst Franz wurde Herzog Franz. Er regierte bis 1817.',
    ),
    'franz',
  ],
  [
    'gartenreich-teile',
    'Das Gartenreich ist mehr als ein einzelner Park. Zu ihm gehören mehrere Schlösser und Anlagen rund um Dessau.',
    match(
      'Ordne jeder Anlage im Gartenreich ihre Besonderheit zu.',
      [
        ['Wörlitz', 'Hauptpark mit Schloss im englischen Landhausstil'],
        ['Oranienbaum', 'Schloss mit englisch-chinesischem Garten'],
        ['Mosigkau', 'Rokoko-Schloss mit Gemäldesaal'],
        ['Gotisches Haus', 'Gebäude im neugotischen Stil'],
      ],
      'Burg mit Zugbrücke im Gebirge',
      'Jede Anlage zeigt einen anderen Stil, zusammen bilden sie das Gartenreich.',
    ),
  ],
], {
  philanthropin: 'Philanthropinum Dessau',
  'gartenreich-welterbe': ['UNESCO: Gartenreich Dessau-Wörlitz', 'https://www.unesco.de/staette/gartenreich-dessau-woerlitz/'],
  'park-offen': ['UNESCO: Gartenreich Dessau-Wörlitz', 'https://www.unesco.de/staette/gartenreich-dessau-woerlitz/'],
  'nutzen-schoen': ['UNESCO: Gartenreich Dessau-Wörlitz', 'https://www.unesco.de/staette/gartenreich-dessau-woerlitz/'],
  architekt: 'Friedrich Wilhelm von Erdmannsdorff',
  aufgeklaert: 'Aufgeklärter Absolutismus',
  'gartenreich-teile': 'Dessau-Wörlitzer Gartenreich',
})

// ---------------------------------------------------------------------------
// 5. Basedow, Mendelssohn, Gleim, Erxleben (HS)
// ---------------------------------------------------------------------------
const PERSONEN = ergTopic('aufklaerer-region', 'Dorothea Christiane Erxleben', [
  [
    'wer-was',
    'Vier Menschen aus der Zeit der Aufklärung haben mit Städten der Region zu tun. Jede Person wirkte auf ihre Weise.',
    match(
      'Ordne jeder Person ihr Wirken zu.',
      [
        ['Johann Bernhard Basedow', 'gründete in Dessau eine neuartige Schule'],
        ['Moses Mendelssohn', 'Philosoph der jüdischen Aufklärung'],
        ['Johann Wilhelm Ludwig Gleim', 'Dichter, der Bildnisse seiner Freunde sammelte'],
        ['Dorothea Christiane Erxleben', 'Ärztin mit Doktortitel in Medizin'],
      ],
      'Erfinder der Dampfmaschine in England',
      'Alle vier stehen für Bildung, Vernunft und Neugier. Die Dampfmaschine gehört zu James Watt.',
    ),
  ],
  [
    'erxleben-weg',
    'Erxleben lernte beim Vater Medizin. Als Frau durfte sie nicht einfach studieren. Sie bat den preußischen König um Hilfe.',
    sort(
      'Bringe Stationen aus dem Leben von Dorothea Erxleben in die richtige Reihenfolge.',
      [
        'Sie lernt beim Vater, einem Arzt',
        'Sie veröffentlicht ein Buch über das Studium von Frauen',
        'Sie übernimmt die Praxis des Vaters',
        'Sie legt in Halle die Doktorprüfung ab',
      ],
      'Erst lernte sie beim Vater, 1742 erschien ihr Buch, 1747 übernahm sie die Praxis, 1754 wurde sie Doktorin.',
    ),
    'erxleben',
  ],
  [
    'erxleben-jahr',
    'Erxleben war die erste Deutsche, die in Medizin den Doktortitel erhielt. Die Prüfung legte sie an der Universität einer Stadt an der Saale ab.',
    text(
      'In welcher Stadt an der Saale legte Dorothea Erxleben 1754 ihre Doktorprüfung ab?',
      ['Halle', 'Halle (Saale)', 'in Halle', 'Halle an der Saale', 'Halle/Saale'],
      'Halle',
      'An der Universität Halle wurde sie 1754 Doktorin der Medizin.',
    ),
    'erxleben',
  ],
  [
    'erxleben-buch',
    'In ihrem Buch von 1742 untersuchte Erxleben, warum Frauen nicht studierten. Sie nannte den Ausschluss ungerecht.',
    mc(
      'Was forderte Erxleben mit ihrem Buch von 1742?',
      'Auch Frauen sollten Zugang zu Bildung und Studium haben',
      [
        'Frauen sollten keine Schulen mehr besuchen',
        'Nur Fürstentöchter sollten studieren dürfen',
        'Ärzte sollten ohne jede Ausbildung arbeiten',
      ],
      'Sie widersprach der Meinung, Frauen seien für das Lernen ungeeignet.',
    ),
  ],
  [
    'mendelssohn-weg',
    'Mendelssohn verließ als junger Mensch seine Heimatstadt und folgte seinem Lehrer nach Berlin. Dort las und lernte er, obwohl er als Jude viele Hindernisse hatte.',
    cause(
      'Ordne aus dem Leben von Moses Mendelssohn Ursache und Folge zu.',
      [
        ['Sein Lehrer geht nach Berlin', 'Der Junge folgt ihm dorthin'],
        ['Er übersetzt Bibelbücher ins Deutsche', 'Viele Juden lernen so auch Deutsch'],
        ['Juden werden nur eingeschränkt geduldet', 'Er muss Hindernisse überwinden'],
        ['Er schreibt ein viel gelesenes Buch über die Seele', 'Er wird als Denker bekannt'],
      ],
      'Mendelssohn verband jüdisches Leben mit deutscher Bildung. Er wurde eine wichtige Stimme der jüdischen Aufklärung.',
    ),
  ],
  [
    'mendelssohn-toleranz',
    'In seinem Werk „Jerusalem“ von 1783 trat Mendelssohn für die Trennung von Staat und Religion ein. Er wollte Gewissensfreiheit für alle Menschen.',
    source({
      mode: 'evidence',
      question: 'Markiere die Sätze, die zeigen, dass Mendelssohn für Freiheit des Glaubens eintrat.',
      statement: 'Niemand soll zu einem Glauben gezwungen werden.',
      source: example('Über Mendelssohns Ideen'),
      segments: [
        { text: 'Er wurde 1729 in Dessau geboren.' },
        { text: 'Er wollte, dass der Staat niemanden wegen seines Glaubens bestraft.', evidence: true },
        { text: 'Er lehnte ab, dass Religionsführer Menschen mit Strafen zwingen.', evidence: true },
        { text: 'Er lebte lange in Berlin.' },
      ],
      solution: 'Abschnitte 2 und 3',
      explanation: 'Keine Strafe wegen des Glaubens und kein Zwang: Das ist Religionsfreiheit.',
    }),
    'mendelssohn',
  ],
  [
    'gleim-tempel',
    'Gleim sammelte in Halberstadt Bildnisse seiner Freunde. Sein Haus ist heute ein Museum.',
    mc(
      'Was nannte Gleim seine Sammlung von Freundesbildern?',
      'Tempel der Freundschaft',
      ['Halle der Kriegshelden', 'Schloss der Herrscher', 'Kammer der Erfindungen'],
      'Freundschaft war für Gleim und seinen Kreis ein hoher Wert. Die Sammlung wuchs auf etwa 150 Porträts.',
    ),
    'gleim',
  ],
  [
    'gleimhaus',
    'Gleims Wohnhaus am Dom wurde 1862 zu einem Museum. Es zeigt Briefe, Bücher und Bilder der Aufklärungszeit.',
    text(
      'In welcher Stadt steht das Gleimhaus, ein Museum zur deutschen Aufklärung?',
      ['Halberstadt', 'in Halberstadt'],
      'Halberstadt',
      'Gleim arbeitete rund 50 Jahre als Domsekretär in Halberstadt.',
    ),
    'gleim',
  ],
  [
    'basedow-elementarwerk',
    'Basedow schrieb ein Lehrbuch mit vielen Bildern. Es erschien 1774 und sollte beim Lernen helfen.',
    mc(
      'Warum enthielt Basedows Lehrbuch von 1774 viele Kupferstiche?',
      'Kinder sollten durch Anschauen besser verstehen',
      [
        'Das Buch war nur zum Ausmalen gedacht',
        'Die Kinder sollten gar nicht lesen lernen',
        'Bilder waren billiger als jedes Papier',
      ],
      'Lernen durch Anschauung war eine zentrale Idee Basedows. Bilder ergänzten den Text.',
    ),
    'basedow',
  ],
  [
    'ideen-zuordnen',
    'Die vier Personen setzten unterschiedliche Schwerpunkte. Alle vertrauten auf Bildung.',
    classify(
      'Gehört die Aussage zu Basedow oder zu Erxleben?',
      ['Basedow', 'Erxleben'],
      [
        ['Eine neue Schule in Dessau planen', 0],
        ['Kranke behandeln und Medizin studieren', 1],
        ['Spielend und durch Anschauung lernen lassen', 0],
        ['Sich für das Studium von Frauen einsetzen', 1],
        ['Turnen und Bewegung als Teil der Erziehung', 0],
        ['In Halle den Doktortitel erwerben', 1],
      ],
      'Basedow war Pädagoge, Erxleben Ärztin. Beide wollten Bildung verändern.',
    ),
    'erxleben-basedow',
  ],
  [
    'lebensdaten',
    'Die vier Personen lebten alle im 18. Jahrhundert. Sie waren also Zeitgenossen der Aufklärung.',
    timeline({
      mode: 'place',
      question: 'Lege die Geburten der vier Personen auf den Zeitstrahl von 1700 bis 1750.',
      axis: { min: 1700, max: 1750, step: 1, tickStep: 10 },
      events: [
        { label: 'Erxleben wird geboren', year: 1715, tolerance: 2 },
        { label: 'Gleim wird geboren', year: 1719, tolerance: 2 },
        { label: 'Basedow wird geboren', year: 1724, tolerance: 2 },
        { label: 'Mendelssohn wird geboren', year: 1729, tolerance: 2 },
      ],
      solution: '1715 Erxleben, 1719 Gleim, 1724 Basedow, 1729 Mendelssohn',
      explanation: 'Alle vier wurden innerhalb von 15 Jahren geboren.',
    }),
  ],
  [
    'hindernisse',
    'Nicht alle durften damals dasselbe. Geschlecht und Religion entschieden über Chancen.',
    multi(
      'Welche Hindernisse hatten Erxleben oder Mendelssohn? Wähle alle passenden.',
      ['Frauen durften nicht ohne Weiteres studieren', 'Juden hatten eingeschränkte Rechte', 'Ärzte warfen Erxleben vor, ohne Doktortitel zu behandeln'],
      ['Frauen durften damals keine Briefe schreiben', 'Niemand durfte in Berlin Bücher lesen'],
      'Beide mussten Vorurteile und Regeln überwinden. Schreiben und Lesen waren nicht verboten.',
    ),
  ],
  [
    'geburtsort',
    'Mendelssohn kam in einer Stadt in Anhalt zur Welt, die auch ein Gartenreich in der Nähe hat. Später lebte er in Berlin.',
    text(
      'In welcher Stadt wurde Moses Mendelssohn 1729 geboren?',
      ['Dessau', 'in Dessau'],
      'Dessau',
      'Er wurde 1729 in Dessau geboren und starb 1786 in Berlin.',
    ),
    'mendelssohn',
  ],
  [
    'gleim-gedichte',
    'Gleim schrieb auch Lieder über einen Krieg seiner Zeit. Er ließ sie wirken, als spräche ein einfacher Soldat.',
    source({
      mode: 'text',
      question: 'Lies die Beschreibung. Was ist eine belegbare Tatsache, was ein Urteil?',
      source: example('Über Gleims Kriegslieder'),
      categories: ['Tatsache', 'Urteil'],
      segments: [
        { text: 'Gleim veröffentlichte Lieder über den Siebenjährigen Krieg.', category: 'Tatsache' },
        { text: 'Sie sind die schönsten Gedichte des Jahrhunderts.', category: 'Urteil' },
        { text: 'Die Lieder wurden von Komponisten vertont.', category: 'Tatsache' },
        { text: 'Heute sollte sie jeder unbedingt lesen.', category: 'Urteil' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Urteile: Sätze 2 und 4',
      explanation: 'Veröffentlichung und Vertonung lassen sich prüfen. „Schönsten“ und „sollte“ sind Wertungen.',
    }),
  ],
  [
    'haskala',
    'Mendelssohn gehört zu den wichtigsten Stimmen einer Bewegung, die jüdisches Leben und Aufklärung verband. Sie trat für Bildung und mehr Rechte ein.',
    text(
      'Lessing schrieb ein Drama, in dem Mendelssohn als Vorbild für die Hauptfigur gilt. Wie heißt das Drama?',
      ['Nathan der Weise', 'Nathan', '„Nathan der Weise“', 'Nathan der weise'],
      'Nathan der Weise',
      'Das Drama von 1779 wirbt für Toleranz zwischen den Religionen.',
    ),
  ],
], {
  'wer-was': 'Aufklärung',
  'mendelssohn-weg': 'Moses Mendelssohn',
  'mendelssohn-toleranz': 'Moses Mendelssohn',
  'gleim-tempel': 'Johann Wilhelm Ludwig Gleim',
  gleimhaus: 'Johann Wilhelm Ludwig Gleim',
  'basedow-elementarwerk': 'Johann Bernhard Basedow',
  'ideen-zuordnen': 'Johann Bernhard Basedow',
  lebensdaten: 'Aufklärung',
  hindernisse: 'Dorothea Christiane Erxleben',
  geburtsort: 'Moses Mendelssohn',
  'gleim-gedichte': 'Johann Wilhelm Ludwig Gleim',
  haskala: 'Nathan der Weise',
})

// ---------------------------------------------------------------------------
// 6. Frauenrechte und Terror in der Französischen Revolution (HS)
// ---------------------------------------------------------------------------
const FRAUEN = ergTopic('frauenrechte-terror', 'Olympe de Gouges', [
  [
    'gouges-erklaerung',
    'Die Erklärung der Menschenrechte von 1789 sprach von Menschen und Bürgern. Frauen bekamen damals keine gleichen politischen Rechte.',
    text(
      'Welche Frau verfasste 1791 die Erklärung der Rechte der Frau und Bürgerin? Nenne ihren Namen.',
      ['Olympe de Gouges', 'de Gouges', 'Gouges', 'Olympe', 'Olympe des Gouges', 'Marie Gouze'],
      'Olympe de Gouges',
      'Olympe de Gouges forderte 1791 gleiche Rechte für Frauen.',
    ),
    'gouges',
  ],
  [
    'artikel1',
    'Die erste Erklärung von 1789 sagte, die Menschen seien frei und gleich. 1791 antwortete eine Frau mit einer eigenen Erklärung.',
    quote(
      'Lies den ersten Artikel der Erklärung von 1791. Was fordert er?',
      '„Die Frau wird frei geboren und bleibt dem Manne gleich in allen Rechten.“',
      'Olympe de Gouges, Erklärung der Rechte der Frau und Bürgerin, Artikel 1, 1791 (übersetzt)',
      'Frauen sollen die gleichen Rechte wie Männer haben',
      [
        'Frauen sollen mehr Rechte als Männer haben',
        'Frauen sollen nur im Haus Rechte haben',
        'Nur reiche Frauen sollen frei sein',
      ],
      '„Gleich in allen Rechten“ verlangt Gleichstellung, keinen Vorrang.',
    ),
    'gouges',
  ],
  [
    'artikel10',
    'Frauen konnten damals zwar bestraft werden, aber nicht mitbestimmen. Die Verfasserin wies auf diesen Widerspruch hin.',
    mc(
      'In der Erklärung von 1791 heißt es sinngemäß: Wenn die Frau das Schafott besteigen darf, soll sie auch die Rednerbühne besteigen dürfen. Was ist gemeint?',
      'Wer bestraft werden kann, soll auch mitreden dürfen',
      [
        'Frauen sollen häufiger bestraft werden',
        'Nur Männer dürfen verurteilt werden',
        'Reden sollen in Zukunft verboten werden',
      ],
      'Gleiche Pflichten verlangen auch gleiche Mitsprache.',
    ),
  ],
  [
    'ende-gouges',
    'Wer in der Zeit des Terrors die Regierung kritisierte, lebte gefährlich. Auch die Verfasserin der Frauenrechte wurde verfolgt.',
    mc(
      'Die Verfasserin der Erklärung der Rechte der Frau kritisierte 1793 die Regierung. Was geschah mit ihr?',
      'Sie wurde verhaftet und hingerichtet',
      [
        'Sie wurde Ministerin der Regierung',
        'Sie durfte ins Parlament einziehen',
        'Sie verließ Frankreich für immer',
      ],
      'Sie wurde im Juli verhaftet und im November 1793 mit der Guillotine hingerichtet.',
    ),
  ],
  [
    'wahlrecht',
    'Die Gleichstellung dauerte sehr lange. In Frankreich erhielten Frauen erst 1944 das Wahlrecht, in Deutschland 1918.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte zu Rechten für Frauen auf den Zeitstrahl von 1780 bis 1960.',
      axis: { min: 1780, max: 1960, step: 1, tickStep: 30 },
      events: [
        { label: 'Erklärung der Frauenrechte', year: 1791, tolerance: 6 },
        { label: 'Frauenwahlrecht in Deutschland', year: 1918, tolerance: 6 },
        { label: 'Frauenwahlrecht in Frankreich', year: 1944, tolerance: 6 },
      ],
      solution: '1791 Erklärung, 1918 Deutschland, 1944 Frankreich',
      explanation: 'Zwischen der Forderung und dem Wahlrecht in Frankreich lagen 153 Jahre.',
    }),
  ],
  [
    'terror-begriff',
    'Von 1793 bis Juli 1794 verfolgte die Regierung Gegner sehr hart. Viele wurden ohne faires Verfahren verurteilt.',
    text(
      'Wie nennt man die Zeit von 1793 bis 1794, in der die Regierung mit Angst und Hinrichtungen herrschte? Nenne den Fachbegriff.',
      ['Terrorherrschaft', 'Schreckensherrschaft', 'die Terrorherrschaft', 'die Schreckensherrschaft', 'Terror', 'der Terror', 'Grande Terreur', 'Terreur'],
      'Terrorherrschaft',
      'Die Terrorherrschaft traf Adlige, Geistliche, Arme und auch Anhänger der Revolution.',
    ),
    'terror',
  ],
  [
    'gesetze-terror',
    'Zwei Gesetze verschärften die Verfolgung. Schon ein Verdacht oder eine Anzeige konnte genügen.',
    match(
      'Ordne den Begriffen aus der Zeit des Terrors die richtige Erklärung zu.',
      [
        ['Wohlfahrtsausschuss', 'kleine Gruppe, die das Land regierte'],
        ['Verdächtigengesetz', 'erlaubte, Verdächtige auf unbestimmte Zeit festzuhalten'],
        ['Guillotine', 'Gerät, mit dem Verurteilte getötet wurden'],
        ['Denunziation', 'jemanden bei den Behörden anzeigen'],
      ],
      'freie Wahl mit geheimer Stimme',
      'Die wenigen Regierenden hatten große Macht. Anzeigen und vage Vorwürfe machten Menschen unsicher.',
    ),
    'terror',
  ],
  [
    'rechtfertigung',
    'Robespierre war einer der führenden Männer. Er erklärte den Terror 1794 in einer Rede als notwendig für die Republik.',
    quote(
      'Lies die Aussage aus Robespierres Rede. Wie bewertet er den Terror?',
      '„Der Terror ist nichts anderes als unmittelbare, strenge, unbeugsame Gerechtigkeit.“',
      'Robespierre, Rede vor dem Konvent, 5. Februar 1794 (übersetzt)',
      'Er stellt den Terror als Gerechtigkeit dar',
      [
        'Er nennt den Terror eine große Ungerechtigkeit',
        'Er lehnt jede Gewalt gegen Gegner ab',
        'Er fordert die Rückkehr des Königs',
      ],
      'Robespierre rechtfertigt Gewalt, indem er sie „Gerechtigkeit“ nennt. Ob das stimmt, muss man prüfen.',
    ),
    'robespierre',
  ],
  [
    'pruefen-rechtfertigung',
    'Eine Rechtfertigung ist noch kein Beweis. Man prüft, ob das Verfahren fair war und ob Rechte geschützt wurden.',
    multi(
      'Was spricht dagegen, den Terror als „Gerechtigkeit“ zu sehen? Wähle alle passenden Gründe.',
      ['Verdacht konnte für eine Strafe reichen', 'Angeklagte hatten kaum Schutz', 'Meinungsäußerungen wurden bestraft'],
      ['Frankreich führte Krieg gegen andere Länder', 'Viele Menschen litten damals Hunger'],
      'Gerechtigkeit braucht Beweise und faire Verfahren. Krieg und Hunger erklären die Angst, machen ein unfaires Verfahren aber nicht gerecht.',
    ),
    'robespierre',
  ],
  [
    'menschenrechte-heute',
    'Heute schützen Grundrechte in vielen Ländern die Menschen. Das Grundgesetz der Bundesrepublik beginnt mit der Würde des Menschen.',
    classify(
      'Schützt die Regel die Demokratie oder gefährdet sie sie?',
      ['Schützt die Demokratie', 'Gefährdet die Demokratie'],
      [
        ['Alle dürfen ihre Meinung sagen', 0],
        ['Verdacht reicht für eine Strafe', 1],
        ['Ein unabhängiges Gericht entscheidet', 0],
        ['Kritik an der Regierung wird verboten', 1],
        ['Frauen und Männer haben gleiche Rechte', 0],
        ['Eine Gruppe entscheidet allein ohne Kontrolle', 1],
      ],
      'Freie Meinung, unabhängige Gerichte und Gleichheit schützen. Willkür zerstört die Demokratie.',
    ),
  ],
  [
    'ursache-terror',
    'Frankreich stand 1793 unter großem Druck. Krieg, Aufstände und Hunger ließen Angst wachsen.',
    cause(
      'Ordne Ursache und Folge zur Terrorzeit zu.',
      [
        ['Frankreich führt Krieg gegen andere Länder', 'Die Regierung fürchtet Feinde im Inneren'],
        ['Die Regierung fürchtet Verrat', 'Sie erlässt harte Gesetze'],
        ['Verdächtige können angezeigt werden', 'Viele Menschen haben Angst'],
        ['Selbst Abgeordnete fühlen sich bedroht', 'Robespierre wird 1794 gestürzt'],
      ],
      'Die Angst wuchs, bis auch Mitstreiter Robespierres ihn stürzten.',
    ),
  ],
  [
    'ende',
    'Im Juli 1794 wandten sich viele gegen Robespierre. Er wurde verhaftet und bald darauf hingerichtet.',
    sort(
      'Bringe die Ereignisse der Französischen Revolution in die richtige Reihenfolge.',
      ['Die Bastille wird gestürmt', 'Eine Erklärung der Rechte der Frau erscheint', 'Die Verfolgung wird verschärft', 'Robespierre wird gestürzt'],
      '1789 Bastille, 1791 Frauenrechte, 1793 harte Verfolgung, 1794 Sturz.',
    ),
  ],
  [
    'widerspruch',
    'Die Revolution versprach Freiheit und Gleichheit. Sie hielt dieses Versprechen nicht für alle.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Stimmen aus dem Jahr 1793. Wer verteidigt harte Maßnahmen, wer kritisiert sie?',
      source: example('Zwei Meinungen in Paris'),
      categories: ['Verteidigung', 'Kritik'],
      segments: [
        { text: 'Die Republik ist in Gefahr, deshalb müssen wir streng sein.', category: 'Verteidigung' },
        { text: 'Wer ohne Beweis verurteilt wird, hat kein faires Recht.', category: 'Kritik' },
        { text: 'Nur harte Strafen schützen die Freiheit vor ihren Feinden.', category: 'Verteidigung' },
        { text: 'Aus Angst traut sich niemand mehr zu widersprechen.', category: 'Kritik' },
        { text: 'Heute ist Markttag.' },
      ],
      solution: 'Verteidigung: Sätze 1 und 3; Kritik: Sätze 2 und 4',
      explanation: 'Die Verteidiger berufen sich auf Gefahr, die Kritiker auf Recht und Freiheit.',
    }),
  ],
  [
    'rechte-heute',
    'Viele Ideen der Revolution leben in heutigen Verfassungen weiter. Sie gelten nicht von selbst, sondern müssen geschützt werden.',
    match(
      'Ordne jedem Grundrecht zu, wovor oder was es schützt.',
      [
        ['Meinungsfreiheit', 'offen sagen dürfen, was man denkt'],
        ['Freiheit der Person', 'nicht ohne Gesetz eingesperrt werden'],
        ['Gleichberechtigung', 'Männer und Frauen haben die gleichen Rechte'],
        ['Menschenwürde', 'niemand darf wie eine Sache behandelt werden'],
      ],
      'Befehle der Regierung ohne jede Prüfung befolgen',
      'Grundrechte setzen der Macht Grenzen und schützen jede Person. Das unterscheidet eine Demokratie von Willkür.',
    ),
  ],
  [
    'guillotine-jahr',
    'Die Menschen- und Bürgerrechte wurden kurz nach dem Beginn der Revolution verkündet. Die Frauen blieben darin zunächst außen vor.',
    text(
      'In welchem Jahr wurde in Frankreich die Erklärung der Menschen- und Bürgerrechte verkündet?',
      ['1789', 'im Jahr 1789'],
      '1789',
      'Die Erklärung von 1789 ist der Ausgangspunkt, auf den sich 1791 die Verfasserin der Frauenrechte bezog.',
    ),
  ],
], {
  wahlrecht: 'Frauenwahlrecht',
  'terror-begriff': 'Terrorherrschaft',
  'gesetze-terror': 'Terrorherrschaft',
  rechtfertigung: 'Terrorherrschaft',
  'pruefen-rechtfertigung': 'Terrorherrschaft',
  'menschenrechte-heute': ['Gesetze im Internet: Grundgesetz Art. 1', 'https://www.gesetze-im-internet.de/gg/art_1.html'],
  'ursache-terror': 'Terrorherrschaft',
  ende: 'Maximilien de Robespierre',
  widerspruch: 'Französische Revolution',
  'rechte-heute': 'Grundrechte (Deutschland)',
  'guillotine-jahr': 'Erklärung der Menschen- und Bürgerrechte',
})

export const GESCHICHTE_ERG_NEUZEIT_TOPICS_TEIL1: readonly GeschichteErgTopic[] = [
  { id: 'ge-erg-reformation-medien', title: 'Buchdruck und Spottbilder der Reformation', level: 'gym', generate: MEDIEN },
  { id: 'ge-erg-reformation-region', title: 'Reformation in Sachsen-Anhalt: Orte und Gedenken', level: 'hs', generate: REGION },
  { id: 'ge-erg-barockschloss', title: 'Barocke Schlösser in Sachsen-Anhalt und Versailles', level: 'hs', generate: SCHLOSS },
  { id: 'ge-erg-anhalt-dessau', title: 'Anhalt-Dessau: ein aufgeklärter Kleinstaat', level: 'hs', generate: DESSAU },
  { id: 'ge-erg-aufklaerer-region', title: 'Basedow, Mendelssohn, Gleim, Erxleben', level: 'hs', generate: PERSONEN },
  { id: 'ge-erg-frauenrechte-terror', title: 'Frauenrechte und Terror in der Französischen Revolution', level: 'hs', generate: FRAUEN },
]
