/**
 * Geschichte-Ergänzung „Frühzeit, Antike, Grundlagen“, Teil 1: Archäologie, Himmelsscheibe, Ägypten-Bilder,
 * Recherche und Datenschutz, Freie und Sklaven. Belege: docs/lehrplan-mapping/geschichte-belege-erg-frueh.md
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { cause, classify, ergTopic, example, map, match, mc, multi, sort, source, timeline, word } from './geschichteErgFruehHelpers'

// ---------------------------------------------------------------------------
// Archäologen bei der Arbeit (hs)
// ---------------------------------------------------------------------------
const ARCHAEOLOGIE = ergTopic('archaeologie', 'Archäologen bei der Arbeit', 'hs', 'Archäologie', [
  [
    'fund-befund',
    'Forscher unterscheiden zwischen beweglichen Gegenständen und Spuren im Boden. Ein Gegenstand verrät mehr, wenn man weiß, wo genau er lag.',
    classify(
      'Was ist ein Fund, was ist ein Befund? Ein Fund ist ein Gegenstand, ein Befund ist eine Spur im Boden.',
      ['Fund', 'Befund'],
      [
        ['Scherbe eines Topfes', 0],
        ['Dunkle Verfärbung eines Pfostenlochs', 1],
        ['Speerspitze aus Stein', 0],
        ['Reste einer Feuerstelle im Boden', 1],
        ['Münze aus Silber', 0],
        ['Umriss eines alten Grabens', 1],
      ],
      'Scherbe, Speerspitze und Münze kann man aufheben. Pfostenloch, Feuerstelle und Graben sind Spuren im Boden.',
    ),
  ],
  [
    'grabung-schritte',
    'Eine Ausgrabung läuft nach einem Plan ab. Vorher wird die Fläche untersucht, ohne den Boden zu zerstören.',
    sort(
      'Ordne die Arbeitsschritte bei einer Ausgrabung in der richtigen Reihenfolge.',
      ['Fläche mit Bildern aus der Luft untersuchen', 'Erde vorsichtig Schicht für Schicht abtragen', 'Funde im Labor reinigen und bestimmen', 'Funde im Museum ausstellen'],
      'Erst sucht man den Platz, dann gräbt man, dann untersucht man die Funde und zeigt sie zum Schluss.',
    ),
    ['luft'],
  ],
  [
    'schichten',
    'Über viele Jahre legen sich neue Erdschichten über alte Spuren. Solange niemand den Boden stört, bleibt diese Ordnung erhalten.',
    mc(
      'Eine Grube wurde nie durchwühlt. Wo liegen dort meist die ältesten Funde?',
      'In der untersten Schicht',
      ['In der obersten Schicht', 'Gleich verteilt in allen Schichten', 'Neben der Grube auf der Wiese'],
      'Was zuerst in den Boden kam, liegt unten. Spätere Schichten legen sich darüber.',
    ),
  ],
  [
    'dokumentation',
    'Beim Graben nimmt man die Erde Stück für Stück weg. Was einmal abgetragen ist, kann niemand wieder so aufbauen wie vorher.',
    mc(
      'Warum zeichnen und fotografieren Archäologen beim Graben alles genau?',
      'Weil die Grabung den Fundplatz zerstört',
      ['Weil Funde sofort wieder vergraben werden', 'Weil Fotos die Funde älter machen', 'Weil nur gezeichnete Funde ins Museum dürfen'],
      'Die Zeichnungen und Fotos halten fest, wie alles lag. Später kann man den Platz nur so noch verstehen.',
    ),
  ],
  [
    'luftbild',
    'Unter Feldern können alte Gräben liegen. Über ihnen wachsen Pflanzen oft anders, weil der Boden mehr Wasser speichert.',
    word(
      'Archäologen suchen Spuren im Feld, ohne zu graben. Aus welchem Fahrzeug oder mit welchem Gerät kann man die Muster im Getreide gut sehen? Nenne eines.',
      ['Flugzeug', 'Drohne', 'aus dem Flugzeug', 'Hubschrauber', 'eine Drohne', 'ein Flugzeug', 'Satellit', 'Ballon', 'Heißluftballon'],
      'Von oben, etwa aus dem Flugzeug oder mit der Drohne, erkennt man Muster, die man am Boden nicht sieht.',
    ),
    ['luft'],
  ],
  [
    'methoden',
    'Forscher haben heute viele Hilfsmittel. Manche suchen im Boden, andere bestimmen das Alter.',
    match(
      'Ordne jeder Methode ihre Aufgabe zu.',
      [
        ['Luftbild', 'Muster im Boden von oben entdecken'],
        ['Messgerät für den Untergrund', 'Mauern finden, ohne zu graben'],
        ['Jahresringe zählen', 'Alter von Holz bestimmen'],
        ['Radiokarbonmethode', 'Alter von Knochen oder Kohle bestimmen'],
      ],
      'Sprache eines Volkes hören',
      'Luftbilder und Messgeräte finden Spuren. Jahresringe und Radiokarbon helfen beim Alter.',
    ),
    ['luft', 'c14'],
  ],
  [
    'radiokarbon',
    'Lebewesen nehmen beim Leben einen besonderen Kohlenstoff auf. Nach dem Tod wird er langsam weniger.',
    mc(
      'Welches Material kann man mit der Radiokarbonmethode datieren?',
      'Ein Stück Holzkohle aus einer Feuerstelle',
      ['Ein Stein, aus dem ein Beil wurde', 'Eine Schale aus reinem Gold', 'Ein Stück Glas aus einem Fenster'],
      'Die Methode braucht Reste von Lebewesen, also zum Beispiel Holzkohle, Knochen oder Samen.',
    ),
    ['c14'],
  ],
  [
    'quellen-arten',
    'Die Vergangenheit erzählt durch verschiedene Spuren. Sachquellen sind Dinge, die Menschen benutzt oder hergestellt haben.',
    classify(
      'Ordne jedes Beispiel zu: Sachquelle oder Textquelle?',
      ['Sachquelle (Gegenstand)', 'Textquelle (Schrift)'],
      [
        ['Alter Lederschuh aus dem Boden', 0],
        ['Brief eines Händlers', 1],
        ['Rest einer Mauer', 0],
        ['Gesetz auf einer Steintafel', 1],
        ['Schmuck aus einem Grab', 0],
        ['Liste mit Steuern auf Pergament', 1],
      ],
      'Schuh, Mauer und Schmuck sind Gegenstände. Brief, Gesetz und Liste enthalten Schrift, die man lesen kann.',
    ),
  ],
  [
    'grenzen',
    'Ohne geschriebene Texte müssen Forscher aus Spuren Schlüsse ziehen. Manches bleibt dabei eine Vermutung.',
    source({
      mode: 'text',
      question: 'Eine Forscherin beschreibt einen Fund. Was ist beobachtet, was ist vermutet?',
      source: example('Notiz von der Grabung', 2024),
      categories: ['Beobachtet', 'Vermutet'],
      segments: [
        { text: 'Im Grab liegt ein Gefäß aus Ton.', category: 'Beobachtet' },
        { text: 'Darin war wahrscheinlich Essen für die Reise ins Jenseits.', category: 'Vermutet' },
        { text: 'Die Kette hat 30 Perlen.', category: 'Beobachtet' },
        { text: 'Der Tote war vielleicht ein wichtiger Mann.', category: 'Vermutet' },
        { text: 'Das Wetter war heute windig.' },
      ],
      solution: 'Beobachtet: Sätze 1 und 3; vermutet: Sätze 2 und 4',
      explanation: 'Gefäß und Perlen kann man sehen und zählen. „Wahrscheinlich“ und „vielleicht“ zeigen eine Deutung.',
    }),
  ],
  [
    'schliemann-troja',
    'Heinrich Schliemann glaubte den alten Versen über einen großen Krieg. Ab 1871 ließ er im Hügel Hisarlik in der heutigen Türkei graben.',
    word(
      'Wie hieß der griechische Dichter, dessen Verse über den Kampf um Troja Heinrich Schliemann zur Suche anregten?',
      ['Homer', 'der Dichter Homer'],
      'Schliemann folgte Homers „Ilias“. Er glaubte, die Verse führen ihn zum richtigen Ort.',
    ),
  ],
  [
    'schliemann-karte',
    'Troja liegt am Eingang zu einer Meerenge zwischen Europa und Asien. Der Ort gehört heute zur Türkei.',
    map({
      mode: 'select',
      map: 'griechenland',
      question: 'Schliemann grub bei Troja in der heutigen Türkei, nahe der Meerenge Dardanellen. Tippe den Ort an.',
      places: ['athen', 'troja', 'sparta', 'knossos'],
      targets: ['troja'],
      solution: 'Troja im Nordwesten der heutigen Türkei',
      explanation: 'Troja liegt an der Nordwestspitze der heutigen Türkei. Athen und Sparta liegen in Griechenland, Knossos auf Kreta.',
    }),
  ],
  [
    'schliemann-fehler',
    'Der Hügel Hisarlik besteht aus den Resten vieler Siedlungen, die übereinander liegen. Schliemann suchte vor allem die Stadt aus der Sage.',
    mc(
      'Was kritisieren heutige Forscher an Schliemanns ersten Grabungen in Troja?',
      'Er zerstörte Schichten, die für immer verloren sind',
      ['Er grub nur mit Pinsel und sehr langsam', 'Er fand überhaupt nichts aus alter Zeit', 'Er ließ den Hügel unberührt und las nur Bücher'],
      'Heute trägt man Erde vorsichtig Schicht für Schicht ab. Schliemanns breiter Graben hat vieles zerstört.',
    ),
  ],
  [
    'schatz-alter',
    'Schliemann nannte einen Fund aus Gold den „Schatz des Priamos“. Spätere Forscher datierten die Stücke auf etwa 2500 v. Chr.',
    source({
      mode: 'evidence',
      question: 'Tippe die Sätze an, die zeigen: Der „Schatz des Priamos“ gehört wohl nicht in die Zeit des Trojanischen Krieges.',
      statement: 'Der Schatz ist viel älter als der Krieg aus der Sage.',
      source: example('Infotafel zum Schatz', 2024),
      segments: [
        { text: 'Schliemann fand 1873 Schmuck und Gefäße aus Gold.' },
        { text: 'Er nannte den Fund nach dem König aus der Sage.' },
        { text: 'Forscher datieren die Stücke auf etwa 2500 v. Chr.', evidence: true },
        { text: 'Der sagenhafte Krieg wird etwa 1000 Jahre später angesetzt.', evidence: true },
        { text: 'Eine Kopie ist heute in Berlin zu sehen.' },
      ],
      solution: 'Sätze 3 und 4',
      explanation: 'Sind die Stücke von etwa 2500 v. Chr. und der Krieg rund 1000 Jahre jünger, kann der Schatz nicht dem sagenhaften König gehört haben.',
    }),
  ],
  [
    'poemmelte',
    'Bei Pömmelte in Sachsen-Anhalt entdeckte man 1991 aus der Luft Kreise im Feld. Heute steht dort ein Nachbau aus Holz.',
    cause(
      'Ordne bei der Kreisanlage von Pömmelte jeder Ursache ihre Folge zu.',
      [
        ['Aus dem Flugzeug sieht man Kreise im Feld', 'Forscher werden auf die Anlage aufmerksam'],
        ['Messgeräte zeigen Gräben unter der Erde', 'Man kann gezielt an diesen Stellen graben'],
        ['Die Grabungen liefern viele Funde', 'Man kann das Alter und den Gebrauch erforschen'],
        ['Die Anlage wird mit Holz nachgebaut', 'Besucher können sich den Ort vorstellen'],
      ],
      'Von der Entdeckung bis zum Nachbau: Jeder Schritt hat eine Folge.',
    ),
    ['luft'],
  ],
  [
    'lernorte',
    'Ausgrabungsorte und Sammlungen zeigen die Funde. Auch am Bildschirm kann man heute viele Orte besuchen.',
    multi(
      'Wo kann man Funde oder Nachbauten genau ansehen? Wähle zwei passende Lernorte.',
      ['In einem Museum für Vorgeschichte', 'In einem virtuellen Rundgang mit 3D-Modellen'],
      ['In einem Spielfilm über Ritter', 'In einem Comic über die Steinzeit', 'In einem Computerspiel mit erfundenen Schätzen'],
      'Museen zeigen Originale und Nachbauten. 3D-Rundgänge zeigen Orte, auch wenn man nicht dorthin reisen kann.',
    ),
  ],
  [
    'zufallsfund',
    'Bodenfunde gehören zur Geschichte aller Menschen. Deshalb gibt es Regeln, was man bei einem Fund tun muss.',
    sort(
      'Du findest beim Spaziergang eine sehr alte Scherbe im Acker. Ordne, was nacheinander richtig ist.',
      ['Den Fund bemerken und nicht weitergraben', 'Die Fundstelle merken und fotografieren', 'Das Amt für Archäologie informieren', 'Fachleute untersuchen die Stelle'],
      'Erst nichts zerstören, dann den Ort festhalten und melden. Dann können Fachleute forschen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Himmelsscheibe von Nebra (hs, ohne Foto)
// ---------------------------------------------------------------------------
const NEBRA = ergTopic('nebra', 'Die Himmelsscheibe von Nebra', 'hs', 'Himmelsscheibe von Nebra', [
  [
    'material',
    'Die Himmelsscheibe ist ungefähr so groß wie ein Teller. Sie wiegt etwa zwei Kilogramm.',
    mc(
      'Woraus besteht die Himmelsscheibe von Nebra?',
      'Aus Bronze mit Einlagen aus Gold',
      ['Aus Eisen mit Einlagen aus Silber', 'Aus Holz mit Bildern aus Farbe', 'Aus Stein mit eingeritzten Zeichen'],
      'Der Grund ist Bronze. Die Himmelszeichen sind aus dünnem Gold eingelegt.',
    ),
  ],
  [
    'fundort',
    'Die Raubgräber gruben die Scheibe auf einer Erhebung in einem Wald aus. Ganz in der Nähe steht heute ein Aussichtsturm.',
    word(
      'Wie heißt der Berg bei Nebra, auf dem die Himmelsscheibe gefunden wurde? Sein Name beginnt mit „Mittel…“.',
      ['Mittelberg', 'der Mittelberg'],
      'Gefunden wurde die Scheibe auf dem Mittelberg.',
    ),
  ],
  [
    'fundkarte',
    'Der Fundplatz liegt in Sachsen-Anhalt. Die Scheibe ist heute in einer Stadt an der Saale ausgestellt.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Die Himmelsscheibe wurde im Süden von Sachsen-Anhalt gefunden. Tippe den Punkt an, der dem Fundort am nächsten ist.',
      places: [
        { id: 'nebra', name: 'Nebra', lon: 11.52, lat: 51.28 },
        { id: 'hamburg', name: 'Hamburg', lon: 9.99, lat: 53.55 },
        'muenchen',
        'koeln',
      ],
      targets: ['nebra'],
      solution: 'Nebra in Sachsen-Anhalt',
      explanation: 'Nebra liegt im Süden von Sachsen-Anhalt. Hamburg, Köln und München liegen weit weg.',
    }),
  ],
  [
    'finder',
    '1999 fanden zwei Männer die Scheibe mit einem Metallsuchgerät. Sie gruben ohne Erlaubnis.',
    mc(
      'Wie nennt man Menschen, die ohne Erlaubnis nach Funden graben?',
      'Raubgräber',
      ['Restauratoren', 'Ausgrabungsleiter', 'Museumsführer'],
      'Raubgräber graben heimlich und verkaufen die Funde. Dabei gehen wichtige Spuren verloren.',
    ),
    ['raub'],
  ],
  [
    'weg',
    'Die Scheibe wanderte durch mehrere Hände. Am Ende konnte sie sichergestellt werden.',
    sort(
      'Ordne den Weg der Himmelsscheibe vom Vergraben bis zum Museum.',
      ['Menschen vergraben die Scheibe in der Bronzezeit', 'Raubgräber holen sie aus dem Boden', 'Die Polizei stellt sie in der Schweiz sicher', 'Fachleute untersuchen und zeigen sie im Museum'],
      'Vergraben, heimlich ausgegraben, in Basel sichergestellt, dann in Halle erforscht und ausgestellt.',
    ),
    ['raub'],
  ],
  [
    'zeitstrahl',
    'Die Scheibe lag sehr lange im Boden, doch erforscht wird sie erst seit kurzer Zeit. Seit ihrer Entdeckung ist viel über sie geschrieben worden.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse rund um die Himmelsscheibe auf den Zeitstrahl.',
      axis: { min: 1995, max: 2020, step: 1, tickStep: 5 },
      events: [
        { label: 'Raubgräber finden die Scheibe', year: 1999, tolerance: 1 },
        { label: 'Polizei stellt die Scheibe sicher', year: 2002, tolerance: 1 },
        { label: 'Besucherzentrum Arche Nebra', year: 2007, tolerance: 1 },
        { label: 'UNESCO nimmt sie ins Register auf', year: 2013, tolerance: 1 },
      ],
      solution: '1999 Fund, 2002 sichergestellt, 2007 Arche Nebra, 2013 UNESCO',
      explanation: '1999 gefunden, 2002 sichergestellt, 2007 eröffnet die Arche Nebra, 2013 folgt das Register der UNESCO.',
    }),
    ['raub'],
  ],
  [
    'alter',
    'Die Menschen vergruben die Scheibe in der Bronzezeit. Damals kannte man Metall, aber in Mitteleuropa noch keine eigene Schrift.',
    timeline({
      mode: 'duration',
      question: 'Die Scheibe wurde um 1600 v. Chr. vergraben und 1999 n. Chr. gefunden. Wie viele Jahre lag sie ungefähr im Boden?',
      axis: { min: -2000, max: 2000, step: 100, tickStep: 1000 },
      from: -1600,
      to: 1999,
      tolerance: 100,
      label: 'Zeit im Boden',
      solution: 'rund 3600 Jahre',
      explanation: '1600 Jahre vor Christus und fast 2000 Jahre danach ergeben zusammen rund 3600 Jahre.',
    }),
  ],
  [
    'zeichen',
    'Auf der Scheibe sind mehrere goldene Zeichen zu sehen. Forscher deuten sie als ein Bild des Himmels.',
    match(
      'Ordne jedem Zeichen auf der Scheibe die übliche Deutung zu.',
      [
        ['Große goldene Kreisfläche', 'Sonne oder Vollmond'],
        ['Goldene Sichel', 'Mond, der zunimmt oder abnimmt'],
        ['Sieben Punkte dicht beisammen', 'Sternhaufen der Plejaden'],
        ['Bögen am Rand', 'Stellen am Horizont, wo die Sonne auf- und untergeht'],
      ],
      'Karte mit den Flüssen der Umgebung',
      'Kreis, Sichel und Punkte zeigen den Himmel. Die Randbögen gehören zum Horizont.',
    ),
  ],
  [
    'beifunde',
    'Mit der Scheibe lagen noch andere Dinge im Boden. Sie helfen, das Alter zu bestimmen.',
    multi(
      'Was lag zusammen mit der Himmelsscheibe im Boden? Wähle zwei.',
      ['Zwei Schwerter aus Bronze', 'Zwei Beile aus Bronze'],
      ['Eine Krone aus Gold', 'Münzen der Römer', 'Eine Flasche aus Glas'],
      'Gefunden wurden zwei Schwerter, zwei Beile, ein Meißel und Teile von Armringen.',
    ),
  ],
  [
    'datieren',
    'An einem der Schwerter hing noch ein Stück Birkenrinde. Holz und Rinde lassen sich im Labor datieren.',
    cause(
      'Wie finden Forscher das Alter des Fundes? Ordne Ursache und Folge.',
      [
        ['An einem Schwert hängt Birkenrinde', 'Die Rinde kann im Labor datiert werden'],
        ['Die Schwerter haben eine typische Form', 'Man vergleicht sie mit anderen Funden'],
        ['Raubgräber stören den Fundplatz', 'Manche Spuren sind für immer verloren'],
        ['Die Scheibe hat Löcher am Rand', 'Man vermutet, dass sie befestigt war'],
      ],
      'Rinde, Vergleiche und Spuren an der Scheibe helfen beim Verstehen. Raubgrabung nimmt Wissen weg.',
    ),
  ],
  [
    'gold-zinn',
    'Untersuchungen zeigen, aus welchen Gegenden Metalle stammen können. Gold und Zinn der Scheibe kommen wahrscheinlich aus weiter Ferne.',
    mc(
      'Das Gold der Himmelsscheibe stammt wahrscheinlich aus Cornwall in England. Was sagt das über die Menschen der Bronzezeit?',
      'Sie tauschten und handelten über weite Strecken',
      ['Sie reisten nie weiter als bis zum Nachbardorf', 'Sie fanden alles direkt neben ihrem Haus', 'Sie kannten keine anderen Menschen'],
      'Kommt das Gold von weit her, muss es durch viele Hände gewandert sein. Das zeigt Kontakte und Tausch.',
    ),
  ],
  [
    'deutung-unsicher',
    'Keiner aus der Bronzezeit hat aufgeschrieben, wozu die Scheibe diente. Forscher deuten die Zeichen und streiten auch darüber.',
    source({
      mode: 'text',
      question: 'Was ist auf der Scheibe zu sehen, was ist eine Deutung der Forscher?',
      source: example('Führung durch die Ausstellung', 2024),
      categories: ['Zu sehen', 'Deutung'],
      segments: [
        { text: 'Die Scheibe zeigt eine goldene Sichel.', category: 'Zu sehen' },
        { text: 'Die Sichel soll vielleicht beim Planen von Aussaat und Ernte helfen.', category: 'Deutung' },
        { text: 'Unten liegt ein weiterer Bogen aus Gold.', category: 'Zu sehen' },
        { text: 'Dieser Bogen könnte ein Schiff sein, das die Sonne trägt.', category: 'Deutung' },
        { text: 'Bitte nichts anfassen.' },
      ],
      solution: 'Zu sehen: Sätze 1 und 3; Deutung: Sätze 2 und 4',
      explanation: 'Sichel und Bogen sieht man. „Vielleicht“ und „könnte“ zeigen, dass es Deutungen sind.',
    }),
  ],
  [
    'museum',
    'Die Scheibe ist seit 2002 ein Hauptstück einer Sammlung zur Vorgeschichte. Besucher sehen sie in einer Ausstellung an der Saale.',
    word(
      'In welcher Stadt steht die Himmelsscheibe im Landesmuseum für Vorgeschichte?',
      ['Halle', 'Halle (Saale)', 'Halle an der Saale', 'in Halle'],
      'Das Landesmuseum für Vorgeschichte in Halle zeigt die Scheibe.',
    ),
  ],
  [
    'arche',
    'Rund um die Himmelsscheibe gibt es mehrere Stationen. Manche kann man besuchen, eine ist eine besondere Ehrung.',
    match(
      'Rund um die Himmelsscheibe: Was gehört zu welchem Namen? Ordne zu.',
      [
        ['Landesmuseum für Vorgeschichte', 'Hier wird die echte Scheibe gezeigt'],
        ['Arche Nebra', 'Besucherzentrum in der Nähe des Fundorts'],
        ['„Himmelsauge“', 'Spiegel im Boden genau an der Fundstelle'],
        ['Weltdokumentenerbe', 'Auszeichnung der UNESCO von 2013'],
      ],
      'Ein Denkmal für die Raubgräber',
      'Das Landesmuseum zeigt das Original, die Arche Nebra informiert, das „Himmelsauge“ markiert die Fundstelle.',
    ),
  ],
  [
    'welterbe',
    'Eine Organisation der Vereinten Nationen führt eine Liste wichtiger Dokumente der Menschheit. Seit 2013 gehört die Scheibe dazu.',
    mc(
      'Was bedeutet es, dass die Himmelsscheibe zum Weltdokumentenerbe gehört?',
      'Sie ist für alle Menschen wertvoll',
      ['Sie darf überall verkauft werden', 'Jeder Staat besitzt nun ein Stück davon', 'Sie muss wieder vergraben werden'],
      'Das Register der UNESCO zeichnet Dokumente aus, die für alle Menschen bedeutend sind.',
    ),
  ],
  [
    'vermarktung',
    'Das Bild der Scheibe ist berühmt. Deshalb taucht es auf vielen Dingen auf, die man kaufen kann.',
    source({
      mode: 'text',
      question: 'Über die Scheibe wird viel geworben. Welche Sätze nennen eine Tatsache, welche sind Werbung?',
      source: example('Prospekt für Ausflüge', 2024),
      categories: ['Tatsache', 'Werbung'],
      segments: [
        { text: 'Die Scheibe wurde 1999 gefunden.', category: 'Tatsache' },
        { text: 'Kauf jetzt den Sternen-Keks, das beste Gebäck der Welt!', category: 'Werbung' },
        { text: 'Um die Rechte an ihrem Bild gab es rechtlichen Streit.', category: 'Tatsache' },
        { text: 'Nur mit unserem Schlüsselanhänger wirst du zum Sternenforscher!', category: 'Werbung' },
        { text: 'Viel Spaß beim Ausflug.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Werbung: Sätze 2 und 4',
      explanation: 'Fundjahr und Rechtsstreit kann man prüfen. Werbesätze versprechen etwas, um etwas zu verkaufen.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Ägyptische Wandmalerei und Ägypten in den Medien (hs)
// ---------------------------------------------------------------------------
const NEBAMUN = {
  src: '/history/ge-erg-nebamun-jagd.jpg',
  alt: 'Altes Wandbild auf bröckligem Putz mit mehreren Menschen, vielen Tieren, Pflanzen und Zeichen',
  attribution: 'Wandbild aus dem Grab des Nebamun (um 1350 v. Chr.), Britisches Museum, gemeinfrei, Wikimedia Commons',
  width: 960,
  height: 818,
}
const NEBAMUN_SOURCE = {
  author: 'unbekannter altägyptischer Maler',
  title: 'Jagd im Papyrusdickicht (Grab des Nebamun)',
  year: -1350,
  reference: 'Britisches Museum, London',
  kind: 'original' as const,
}

const AEGYPTEN_BILDER = ergTopic('aegypten-bilder', 'Ägyptische Wandmalerei und Ägypten in den Medien', 'hs', 'Altägyptische Kunst', [
  [
    'bild-groesse',
    'Auf den Bildern in ägyptischen Gräbern sind Menschen verschieden groß. Die Größe sagt etwas über die Personen aus.',
    source({
      mode: 'image',
      question: 'Deute die markierten Stellen in diesem Wandbild aus einem ägyptischen Grab.',
      source: NEBAMUN_SOURCE,
      image: NEBAMUN,
      points: [
        { x: 57, y: 30, meaning: 'Der Grabherr: groß gemalt, weil er am wichtigsten ist', detail: 'großer Mann in der Mitte' },
        { x: 57, y: 70, meaning: 'Ein Kind: klein gemalt, weil es weniger wichtig ist', detail: 'kleine Figur unter dem Mann' },
        { x: 35, y: 90, meaning: 'Das Wasser mit Fischen unter dem Boot', detail: 'unterer Bildrand' },
        { x: 67, y: 12, meaning: 'Schriftzeichen, die zum Bild gehören', detail: 'oben im Bild' },
      ],
      solution: 'Mann = Grabherr, Mädchen = Kind, unten = Wasser mit Fischen, oben = Hieroglyphen',
      explanation: 'Die Größe zeigt die Wichtigkeit. Schriftzeichen erklären das Bild, unten sieht man Wasser mit Fischen.',
    }),
  ],
  [
    'bild-tiere',
    'Solche Bilder zeigen oft das Leben, das sich die Menschen für die Ewigkeit wünschten. Die Jagd im Sumpf war ein beliebtes Motiv.',
    source({
      mode: 'image',
      question: 'Was geschieht an den markierten Stellen auf dem ägyptischen Jagdbild?',
      source: NEBAMUN_SOURCE,
      image: NEBAMUN,
      points: [
        { x: 35, y: 52, meaning: 'Eine Katze, die Vögel fängt', detail: 'Tier in der Mitte links' },
        { x: 15, y: 45, meaning: 'Pflanzen, die am Ufer im Sumpf wachsen', detail: 'linker Bildrand' },
        { x: 38.5, y: 24.5, meaning: 'Hand, die Vögel an den Beinen hält', detail: 'nach vorn gestreckter Arm' },
        { x: 78, y: 45, meaning: 'Eine Frau, die festlich geschmückt ist', detail: 'Figur rechts' },
      ],
      solution: 'Katze, Papyrus, Hand mit Vögeln, festlich geschmückte Frau',
      explanation: 'Das Bild zeigt eine Jagd im Sumpf mit Katze, Papyrus und der Familie des Mannes.',
    }),
  ],
  [
    'aspektive',
    'Ägyptische Maler zeigten Körperteile so, wie man sie am besten erkennt. Ein Bild sollte möglichst vollständig sein.',
    classify(
      'Wie sind die Körperteile auf ägyptischen Bildern meist gezeigt?',
      ['Von der Seite (Profil)', 'Von vorn'],
      [
        ['Gesicht', 0],
        ['Auge', 1],
        ['Schultern', 1],
        ['Beine und Füße', 0],
      ],
      'Kopf und Beine sieht man von der Seite, Auge und Schultern von vorn.',
    ),
  ],
  [
    'farben',
    'Die Maler verwendeten klare Farben mit dunklen Umrissen. Schatten malten sie nicht.',
    mc(
      'Welche Hautfarbe bekamen Männer auf ägyptischen Wandbildern meist?',
      'Ein rötliches Braun',
      ['Ein helles Sandgelb', 'Ein leuchtendes Blau', 'Ein tiefes Schwarz'],
      'Männer wurden meist rotbraun gemalt, Frauen heller, gelblich. So konnte man sie unterscheiden.',
    ),
  ],
  [
    'bedeutung',
    'Nicht alle Figuren sind gleich groß, auch wenn sie nebeneinander stehen. Das ist keine Zeichenschwäche.',
    mc(
      'Warum ist der Grabherr auf vielen Bildern viel größer als seine Diener?',
      'Die Größe zeigt, wie wichtig eine Person ist',
      ['Die Diener standen weiter weg und sahen klein aus', 'Der Maler konnte Diener nicht gut zeichnen', 'Alle Herren waren in Wirklichkeit Riesen'],
      'Man nennt das Bedeutungsgröße: wichtige Personen werden größer gemalt.',
    ),
  ],
  [
    'regeln-bildquelle',
    'Ein altes Bild muss man genau ansehen, bevor man es deutet. Dafür gibt es feste Schritte.',
    sort(
      'Ordne die Schritte, mit denen du ein Wandbild als Quelle untersuchst.',
      ['Nachlesen, woher und von wann das Bild ist', 'Genau beschreiben, was zu sehen ist', 'Erklären, was das Gezeigte bedeuten kann', 'Beurteilen, was das Bild über das Leben verrät'],
      'Erst die Herkunft klären, dann beschreiben, deuten und am Ende beurteilen.',
    ),
  ],
  [
    'beschreiben-deuten',
    'Beim Beschreiben sagt man nur, was man sieht. Beim Deuten erklärt man, was es bedeuten kann.',
    source({
      mode: 'text',
      question: 'Eine Schülerin beschreibt das Wandbild. Was ist Beschreibung, was ist Deutung?',
      source: example('Heftnotiz zum Wandbild', 2024),
      categories: ['Beschreibung', 'Deutung'],
      segments: [
        { text: 'Ein Mann steht auf einem Boot.', category: 'Beschreibung' },
        { text: 'Er will zeigen, dass er ein reicher Jäger ist.', category: 'Deutung' },
        { text: 'Unter dem Boot schwimmen Fische.', category: 'Beschreibung' },
        { text: 'Das Bild soll ihm ein schönes Leben im Jenseits wünschen.', category: 'Deutung' },
        { text: 'Ich habe das Bild gern angeschaut.' },
      ],
      solution: 'Beschreibung: Sätze 1 und 3; Deutung: Sätze 2 und 4',
      explanation: 'Boot und Fische sieht man. Was der Mann zeigen will, muss man erschließen.',
    }),
  ],
  [
    'grabmalerei',
    'Viele erhaltene Wandbilder stammen aus Gräbern. Das Bild des Nebamun schmückte einst eine Grabkapelle in Theben.',
    mc(
      'Wozu dienten viele Bilder in ägyptischen Gräbern?',
      'Sie sollten dem Toten im Jenseits ein gutes Leben sichern',
      ['Sie waren Werbung für die Händler am Markt', 'Sie sollten Besucher aus anderen Ländern erschrecken', 'Sie zeigten den Weg zur nächsten Stadt'],
      'Was gemalt war, sollte dem Verstorbenen auch nach dem Tod zur Verfügung stehen.',
    ),
  ],
  [
    'medien-beispiele',
    'Ägypten taucht in vielen heutigen Medien auf. Nicht alles, was dort gezeigt wird, stimmt mit den Funden überein.',
    classify(
      'Kann das so gewesen sein? Ordne zu.',
      ['Passt zum Wissen der Forscher', 'Ausgedacht oder stark übertrieben'],
      [
        ['Die Ägypter hatten eine eigene Schrift', 0],
        ['Mumien stehen nachts auf und jagen Menschen', 1],
        ['Bauern lebten vom Ackerbau am Nil', 0],
        ['Ein Fluch der Pharaonen bringt sicher Unglück', 1],
        ['Manche Tote wurden als Mumien bestattet', 0],
        ['Pyramiden sind geheime Raumschiffe', 1],
      ],
      'Schrift, Ackerbau und Mumien sind durch Funde belegt. Wandelnde Mumien, Flüche und Raumschiffe stammen aus Geschichten.',
    ),
  ],
  [
    'pyramiden-mythos',
    'Forscher fanden bei den Pyramiden von Gizeh Gräber von Arbeitern. Die Arbeiter bekamen Brot und Bier als Lohn.',
    cause(
      'Warum glauben Forscher nicht mehr, dass Sklaven die Pyramiden bauten? Ordne Ursache und Folge.',
      [
        ['Arbeiter hatten eigene Gräber in der Nähe', 'Man sieht: Sie wurden ehrenvoll bestattet'],
        ['Arbeiter erhielten Brot und Bier', 'Ihre Arbeit wurde versorgt und bezahlt'],
        ['Viele kamen nur für einige Monate', 'Die Arbeit war ein Dienst für den Staat'],
        ['Filme zeigen Peitschen und Ketten', 'Viele Zuschauer halten das für wahr'],
      ],
      'Gräber, Versorgung und Dienstzeiten sprechen gegen ein Heer von Sklaven. Filme prägen aber weiter das Bild.',
    ),
  ],
  [
    'comic',
    'Comics erzählen Geschichten und wollen unterhalten. Sie dürfen Dinge erfinden und zusammenwürfeln.',
    mc(
      'In einem Comic trifft eine Figur die Königin Kleopatra beim Bau der großen Pyramide. Warum passt das nicht?',
      'Die Pyramide war da schon uralt',
      ['Kleopatra lebte vor allen Pyramiden', 'In Ägypten gab es keine Königin', 'Pyramiden baut man erst heute'],
      'Die große Pyramide entstand um 2500 v. Chr., Kleopatra lebte im 1. Jahrhundert v. Chr.',
    ),
  ],
  [
    'zeitstrahl',
    'Zwischen dem Bau der großen Pyramiden und der letzten Königin Ägyptens lag sehr viel Zeit. Das alte Ägypten bestand rund dreitausend Jahre.',
    timeline({
      mode: 'place',
      question: 'Lege die drei Ereignisse auf den Zeitstrahl.',
      axis: { min: -3500, max: 100, step: 100, tickStep: 1000 },
      events: [
        { label: 'Große Pyramide von Gizeh entsteht', year: -2500, tolerance: 200 },
        { label: 'Nebamuns Grabbild entsteht', year: -1350, tolerance: 200 },
        { label: 'Kleopatra regiert Ägypten', year: -50, tolerance: 100 },
      ],
      solution: 'Pyramide um 2500 v. Chr., Grabbild um 1350 v. Chr., Kleopatra im 1. Jahrhundert v. Chr.',
      explanation: 'Die große Pyramide ist viel älter als das Grabbild. Kleopatra lebte noch einmal mehr als tausend Jahre später.',
    }),
  ],
  [
    'reiseprospekt',
    'Reisebüros werben gern mit Pyramiden und Pharaonen. Werbung wählt die schönsten Bilder aus.',
    source({
      mode: 'evidence',
      question: 'Tippe die Stellen an, die vor allem werben sollen und kein Wissen vermitteln.',
      statement: 'Der Prospekt will Lust auf eine Reise machen.',
      source: example('Reiseprospekt', 2024),
      segments: [
        { text: 'Erleben Sie das Geheimnis der Pharaonen!', evidence: true },
        { text: 'Die große Pyramide steht bei Gizeh.' },
        { text: 'Jetzt buchen und in eine Märchenwelt eintauchen!', evidence: true },
        { text: 'Viele Tempel stehen nahe am Nil.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: '„Geheimnis“ und „Märchenwelt“ wecken Gefühle und sollen zum Kaufen bringen. Die anderen Sätze sind sachlich.',
    }),
  ],
  [
    'hieroglyphen',
    'Die Bilder in ägyptischen Gräbern haben oft Schrift dazwischen. Die Zeichen nennen Namen und Titel.',
    word(
      'Wie nennt man die alten ägyptischen Schriftzeichen, die wie kleine Bilder aussehen?',
      ['Hieroglyphen', 'die Hieroglyphen'],
      'Die ägyptische Bilderschrift heißt Hieroglyphen.',
    ),
  ],
  [
    'rezeption-arten',
    'Heute begegnet uns das alte Ägypten in vielen verschiedenen Formen. Jede dieser Formen verfolgt ein eigenes Ziel.',
    match(
      'Ordne jedem Medium sein wichtigstes Ziel zu.',
      [
        ['Spielfilm mit Mumie', 'Spannung und Unterhaltung'],
        ['Reiseprospekt', 'Lust auf eine Reise machen'],
        ['Schulbuch', 'Wissen erklären und Quellen zeigen'],
        ['Museumskatalog', 'Echte Fundstücke beschreiben'],
      ],
      'Einen Befehl des Pharaos überbringen',
      'Film unterhält, Prospekt wirbt, Schulbuch erklärt und der Katalog beschreibt Fundstücke.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Fragen stellen, digital recherchieren, Daten schützen (hs)
// ---------------------------------------------------------------------------
const RECHERCHE = ergTopic('recherche-datenschutz', 'Fragen stellen, digital recherchieren, Daten schützen', 'hs', 'Recherche', [
  [
    'gute-frage',
    'Am Anfang jeder Suche steht eine Frage. Eine gute Frage ist klar und lässt sich mit Quellen beantworten.',
    classify(
      'Kann man die Frage mit Quellen untersuchen? Ordne zu.',
      ['Gute Forschungsfrage', 'Zu unklar'],
      [
        ['Wie beschafften sich Menschen der Jungsteinzeit Essen?', 0],
        ['War früher alles besser?', 1],
        ['Welche Werkzeuge nutzten Bauern im alten Ägypten?', 0],
        ['Was gibt es so alles auf der Welt?', 1],
      ],
      'Gute Fragen nennen Zeit, Ort oder Thema. Unklare Fragen kann man nicht gezielt beantworten.',
    ),
  ],
  [
    'suchschritte',
    'Eine Recherche läuft in Schritten ab. Zum Schluss hält man fest, woher die Informationen stammen.',
    sort(
      'Ordne die Schritte einer Recherche zu einem Geschichtsthema.',
      ['Eine klare Frage aufschreiben', 'Passende Suchwörter wählen', 'Treffer prüfen und Wichtiges notieren', 'Ergebnis mit Fundstellen vorstellen'],
      'Zuerst die Frage, dann die Suche, dann prüfen und zum Schluss vorstellen.',
    ),
  ],
  [
    'suchwoerter',
    'Suchmaschinen finden Seiten mit den eingegebenen Wörtern. Mehrere genaue Wörter schränken die Treffer ein.',
    classify(
      'Du suchst zum Leben der Kinder im alten Rom. Welche Suchwörter helfen?',
      ['Passend', 'Wenig hilfreich'],
      [
        ['Römer Kinder Alltag', 0],
        ['früher Sachen bitte', 1],
        ['Rom Schule Spielzeug', 0],
        ['schöne Bilder lustig', 1],
      ],
      'Genaue Wörter zu Ort, Personen und Thema führen zum Ziel.',
    ),
  ],
  [
    'quelle-pruefen',
    'Nicht alles, was im Netz steht, stimmt auch. Man prüft deshalb, wer etwas geschrieben hat und wann.',
    multi(
      'Woran erkennst du eine eher verlässliche Seite? Wähle zwei.',
      ['Ein Museum oder eine Behörde steht dahinter', 'Die Seite nennt Autor, Datum und Belege'],
      ['Die Seite ist sehr bunt und laut', 'Die Seite will sofort deinen Namen wissen', 'Die Seite hat viele Ausrufezeichen'],
      'Fachstellen und klare Angaben zu Autor und Belegen sprechen für Verlässlichkeit.',
    ),
  ],
  [
    'zweite-quelle',
    'Auch gute Seiten können Fehler haben. Deshalb vergleicht man Angaben miteinander.',
    sort(
      'Zwei Seiten nennen für ein Ereignis verschiedene Jahreszahlen. Ordne dein Vorgehen.',
      ['Den Unterschied bemerken', 'In einem Lexikon oder Museum nachsehen', 'Die Angaben miteinander vergleichen', 'Das Ergebnis nennen und Zweifel offen sagen'],
      'Erst bemerken, dann verlässlich nachsehen, vergleichen und ehrlich berichten.',
    ),
  ],
  [
    'fundstelle',
    'Wer etwas aus dem Netz übernimmt, muss sagen, woher es stammt. So können andere nachsehen.',
    classify(
      'Was gehört in die Angabe zu einer Internetseite? Ordne zu.',
      ['Gehört in die Angabe', 'Gehört nicht hinein'],
      [
        ['Autor oder Herausgeber', 0],
        ['Titel der Seite', 0],
        ['Adresse (URL)', 0],
        ['Datum des Abrufs', 0],
        ['Deine Lieblingsfarbe', 1],
        ['Die Farbe der Webseite', 1],
      ],
      'Autor, Titel, Adresse und Abrufdatum machen die Fundstelle nachprüfbar.',
    ),
  ],
  [
    'zeitstrahl',
    'Einen Zeitstrahl kann man auch am Computer anlegen. Ereignisse vor Christus stehen links von Ereignissen nach Christus.',
    timeline({
      mode: 'place',
      question: 'Du erstellst am Computer einen Zeitstrahl. Lege die drei Ereignisse an die richtige Stelle.',
      axis: { min: -3000, max: 1000, step: 100, tickStep: 1000 },
      events: [
        { label: 'Bau der großen Pyramide', year: -2500, tolerance: 300 },
        { label: 'Sagenhafte Gründung Roms', year: -750, tolerance: 150 },
        { label: 'Karl der Große wird Kaiser', year: 800, tolerance: 150 },
      ],
      solution: 'Pyramide um 2500 v. Chr., Rom nach der Sage 753 v. Chr., Kaiserkrönung 800 n. Chr.',
      explanation: 'Die Pyramide ist sehr alt, Roms Gründung kommt nach der Sage später, die Kaiserkrönung noch viel später.',
    }),
  ],
  [
    'personenbezogen',
    'Daten, die zu einer Person gehören, sind besonders geschützt. Dazu zählen Angaben, mit denen man jemanden erkennen kann.',
    classify(
      'Was sind personenbezogene Daten? Ordne zu.',
      ['Gehört zu einer Person', 'Gehört zu keiner Person'],
      [
        ['Name und Adresse eines Kindes', 0],
        ['Foto, auf dem man eine Mitschülerin erkennt', 0],
        ['Telefonnummer deines Nachbarn', 0],
        ['Höhe eines Kirchturms', 1],
        ['Jahr, in dem eine Stadt Stadtrechte bekam', 1],
      ],
      'Alles, was zu einem bestimmten Menschen gehört, ist personenbezogen.',
    ),
  ],
  [
    'recht-bild',
    'Für Fotos von Menschen gibt es in Deutschland eigene Regeln. Sie gelten im Netz ebenso wie auf Papier.',
    mc(
      'Du willst ein Foto deines Freundes in eine Präsentation für die Klasse stellen. Was ist richtig?',
      'Vorher ihn und bei Kindern die Eltern fragen',
      ['Es einbauen, weil du es selbst gemacht hast', 'Es nutzen, wenn er lustig darauf aussieht', 'Es ins Netz stellen und später fragen'],
      'Jeder hat ein Recht am eigenen Bild. Bei Kindern müssen meist auch die Eltern zustimmen.',
    ),
  ],
  [
    'urheber',
    'Bilder und Texte haben Schöpfer. Ihr Recht daran gilt meist noch 70 Jahre nach dem Tod.',
    mc(
      'Du findest im Netz ein Foto eines lebenden Fotografen ohne Angabe zur Erlaubnis. Was gilt?',
      'Ohne Erlaubnis nicht veröffentlichen',
      ['Alles im Netz ist frei nutzbar', 'Kleine Bilder sind nie geschützt', 'Nach einer Woche gehört es allen'],
      'Werke sind geschützt. Frei nutzen darf man sie nur mit Erlaubnis oder freier Lizenz.',
    ),
  ],
  [
    'lizenz',
    'Manche Urheber erlauben die Nutzung mit Bedingungen. Solche Lizenzen heißen Creative Commons.',
    match(
      'Ordne die Begriffe ihrer Erklärung zu.',
      [
        ['Gemeinfrei', 'Kein Schutz mehr, jeder darf es nutzen'],
        ['Namensnennung', 'Man muss sagen, wer es gemacht hat'],
        ['Gleiche Bedingungen', 'Was man verändert, teilt man ebenso frei'],
        ['Urheberrecht', 'Schutz für den Schöpfer eines Werks'],
      ],
      'Recht, jedes Bild im Netz zu verkaufen',
      'Bei Creative-Commons-Lizenzen stehen die Bedingungen dabei, etwa Namensnennung.',
    ),
  ],
  [
    'passwort',
    'Persönliche Zugänge sollte man schützen. Ein schwaches Passwort kann man leicht erraten.',
    classify(
      'Ist das Passwort sicher oder unsicher? Ordne zu.',
      ['Eher sicher', 'Leicht zu erraten'],
      [
        ['Blaue!Katze7Trommel#Wald', 0],
        ['1234', 1],
        ['Vorname und Geburtstag', 1],
        ['Regen$Kaktus42Drache?Insel', 0],
      ],
      'Lange, ungewöhnliche Folgen sind schwer zu erraten. Namen, Geburtstage und Zahlenreihen nicht.',
    ),
  ],
  [
    'datensparsam',
    'Jede Angabe, die man nicht macht, kann auch nicht missbraucht werden. Das nennt man sparsamen Umgang mit Daten.',
    source({
      mode: 'evidence',
      question: 'Ein Lern-Spiel fragt nach vielem. Tippe die Fragen an, die es für ein Geschichtsquiz nicht braucht.',
      statement: 'Diese Angaben braucht ein Quiz nicht.',
      source: example('Anmeldeformular eines Quiz', 2024),
      segments: [
        { text: 'Wähle einen Spitznamen für das Spiel.' },
        { text: 'Gib deine Wohnadresse an.', evidence: true },
        { text: 'Welche Stufe willst du spielen?' },
        { text: 'Nenne den Beruf deiner Eltern.', evidence: true },
      ],
      solution: 'Sätze 2 und 4',
      explanation: 'Für ein Quiz reichen ein Spitzname und die Stufe. Adresse und Beruf der Eltern sind unnötig.',
    }),
  ],
  [
    'fundstellen-arten',
    'Informationen findet man an verschiedenen Orten. Sie haben unterschiedliche Stärken.',
    match(
      'Wo findest du was? Ordne zu.',
      [
        ['Lexikon im Netz', 'Kurzer Überblick über ein Thema'],
        ['Seite eines Museums', 'Angaben zu echten Fundstücken'],
        ['Stadtarchiv', 'Alte Urkunden und Fotos des Ortes'],
        ['Bibliothek', 'Fachbücher zum Ausleihen'],
      ],
      'Aktuelle Meldungen vom heutigen Tag',
      'Lexikon, Museum, Archiv und Bibliothek liefern unterschiedliche Arten von Material.',
    ),
  ],
  [
    'abschreiben',
    'Wer Texte anderer als eigene ausgibt, schadet ihnen. Man zeigt das Fremde deshalb deutlich.',
    mc(
      'Du übernimmst einen Satz aus einem Buch genau. Wie machst du das richtig?',
      'In Anführungszeichen setzen und das Buch als Quelle nennen',
      ['Den Satz ohne Hinweis in deinen Text schreiben', 'Nur ein Wort tauschen und keine Quelle nennen', 'Den Satz als deine eigene Idee bezeichnen'],
      'Ein wörtliches Zitat steht in Anführungszeichen und hat eine Quellenangabe.',
    ),
  ],
  [
    'alter-zustimmung',
    'Für manche Dienste im Netz braucht man als Kind die Zustimmung der Eltern. Seit 2018 gelten dafür in allen Staaten der EU gemeinsame Vorschriften.',
    word(
      'Wie heißt die EU-Regel zum Schutz persönlicher Daten? Die Abkürzung hat fünf Buchstaben und beginnt mit DS.',
      ['DSGVO', 'DS-GVO', 'Datenschutz-Grundverordnung', 'Datenschutzgrundverordnung'],
      'Die Datenschutz-Grundverordnung heißt kurz DSGVO.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Freie und Sklaven in der Antike (hs)
// ---------------------------------------------------------------------------
const SKLAVEN = ergTopic('antike-sklaven', 'Freie und Sklaven in der Antike', 'hs', 'Sklaverei im Römischen Reich', [
  [
    'rechtlich',
    'Das römische Recht regelte genau, wer frei war und wer nicht. Sklaven arbeiteten in Häusern, auf Feldern und in Werkstätten.',
    mc(
      'Was bedeutete es, in Rom Sklave zu sein?',
      'Man galt als Besitz eines anderen',
      ['Man wählte seine Arbeit selbst', 'Man war Bürger mit allen Rechten', 'Man durfte im Senat mitreden'],
      'Sklaven waren nach römischem Recht Sachen ihres Herrn, ohne eigene Rechte.',
    ),
  ],
  [
    'herkunft',
    'Nicht nur in Rom, auch in Griechenland lebten viele Unfreie. Auf Märkten wurden Menschen wie Waren gehandelt.',
    multi(
      'Wie konnte ein Mensch in der Antike Sklave werden? Wähle zwei.',
      ['Als Kriegsgefangener', 'Als Kind einer Sklavin'],
      ['Durch die Wahl zum Konsul', 'Durch den Sieg in einem Wettkampf', 'Durch den Kauf eines eigenen Hauses'],
      'Gefangene aus Kriegen und Kinder von Sklavinnen waren häufige Wege in die Unfreiheit.',
    ),
  ],
  [
    'piraten',
    'Auch freie Menschen waren nicht sicher. Auf dem Meer gab es Räuber, die Menschen entführten.',
    word(
      'Wie nennt man Räuber auf See, die auch Menschen verschleppten und als Sklaven verkauften?',
      ['Piraten', 'Seeräuber'],
      'Piraten raubten Menschen und verkauften sie auf Sklavenmärkten.',
    ),
  ],
  [
    'arbeiten',
    'Sklaven taten sehr verschiedene Arbeiten. Ihr Leben hing stark davon ab, wo sie arbeiteten.',
    match(
      'Ordne jedem Ort die typische Arbeit zu.',
      [
        ['Bergwerk', 'Erz in engen Gängen abbauen'],
        ['Landgut', 'Felder bestellen und ernten'],
        ['Haushalt in der Stadt', 'Kochen, putzen und Gäste bedienen'],
        ['Schule eines reichen Kindes', 'Als Lehrer oder Begleiter helfen'],
      ],
      'Als Richter Urteile sprechen',
      'Im Bergwerk und auf dem Feld war die Arbeit besonders hart. Im Haus gab es oft engere Beziehungen.',
    ),
  ],
  [
    'bergwerk',
    'In Athen gab es Silberbergwerke bei Laurion. Dort arbeiteten viele Menschen ohne Freiheit.',
    cause(
      'Warum waren Silberbergwerke für Sklaven besonders schlimm? Ordne Ursache und Folge.',
      [
        ['Die Gänge sind eng und dunkel', 'Die Arbeit ist anstrengend und gefährlich'],
        ['Die Besitzer wollen viel Silber', 'Die Sklaven müssen lange schuften'],
        ['Ein Sklave gilt als Besitz', 'Sein Herr kann ihn an ein Bergwerk vermieten'],
        ['Silber ist wertvoll', 'Die Stadt und die Besitzer werden reich'],
      ],
      'Harte Bedingungen, Gewinnstreben und der Status als Besitz machten das Leben sehr schwer.',
    ),
  ],
  [
    'paedagoge',
    'In reichen griechischen Familien brachte oft ein Sklave die Jungen zur Schule. Er passte auch auf sie auf.',
    word(
      'Wie nannte man den Sklaven, der einen griechischen Jungen zur Schule begleitete? Das Wort benutzen wir heute für Erzieher.',
      ['Pädagoge', 'Paidagogos', 'der Pädagoge'],
      'Der Paidagogos war oft ein Sklave. Aus ihm wurde unser Wort Pädagoge.',
    ),
  ],
  [
    'freilassung',
    'Manche Sklaven wurden nach Jahren wieder frei. Ihr neuer Stand brachte ihnen in Rom neue Rechte.',
    mc(
      'Was konnte ein Sklave in Rom nach seiner Befreiung oft werden?',
      'Römischer Bürger',
      ['Römischer Kaiser', 'Mitglied des Senats', 'Konsul der Republik'],
      'Viele Freigelassene erhielten das Bürgerrecht. Sie blieben oft dem früheren Herrn verpflichtet.',
    ),
  ],
  [
    'freigelassene',
    'Ein Freigelassener war kein Sklave mehr. Trotzdem war sein Weg nicht gleich dem eines Freigeborenen.',
    source({
      mode: 'evidence',
      question: 'Tippe die Sätze an, die belegen: Auch nach der Freilassung blieb eine Bindung an den früheren Herrn.',
      statement: 'Die Freiheit war nicht vollständig.',
      source: example('Erzählung eines Freigelassenen', 2024),
      segments: [
        { text: 'Seit gestern bin ich kein Sklave mehr.' },
        { text: 'Meinem früheren Herrn muss ich aber weiter Dienste leisten.', evidence: true },
        { text: 'Ich eröffne bald eine kleine Werkstatt.' },
        { text: 'Er bleibt mein Schutzherr und erwartet meine Treue.', evidence: true },
      ],
      solution: 'Sätze 2 und 4',
      explanation: 'Freigelassene blieben ihrem früheren Herrn oft mit Diensten und Treue verbunden.',
    }),
  ],
  [
    'perspektiven',
    'Über die Unfreiheit dachten Menschen verschieden. Viele Texte stammen von Herren, nur wenige von Sklaven.',
    source({
      mode: 'text',
      question: 'Zwei Sichtweisen auf Sklaverei: Ordne die Sätze dem Herrn oder dem Sklaven zu.',
      source: example('Zwei Stimmen aus Rom', 2024),
      categories: ['Sicht eines Herrn', 'Sicht eines Sklaven'],
      segments: [
        { text: 'Ohne meine Leute bliebe mein Feld unbestellt.', category: 'Sicht eines Herrn' },
        { text: 'Ich darf nicht gehen, wohin ich will.', category: 'Sicht eines Sklaven' },
        { text: 'Ich habe viel Geld für sie bezahlt.', category: 'Sicht eines Herrn' },
        { text: 'Meine Kinder gehören nicht mir.', category: 'Sicht eines Sklaven' },
        { text: 'Heute scheint die Sonne.' },
      ],
      solution: 'Herr: Sätze 1 und 3; Sklave: Sätze 2 und 4',
      explanation: 'Der Herr denkt an Arbeit und Kosten. Der Sklave erlebt, dass er nicht selbst bestimmen kann.',
    }),
  ],
  [
    'gesellschaft',
    'In Athen gab es verschiedene Gruppen von Menschen. Nicht alle durften mitbestimmen.',
    classify(
      'Wer durfte in Athen in der Volksversammlung mitbestimmen?',
      ['Durfte mitbestimmen', 'Durfte nicht mitbestimmen'],
      [
        ['Freier männlicher Bürger aus Athen', 0],
        ['Sklave in einer Werkstatt', 1],
        ['Freie Frau aus Athen', 1],
        ['Zugezogener ohne Bürgerrecht', 1],
      ],
      'Nur freie männliche Bürger durften abstimmen. Frauen, Fremde und Sklaven waren ausgeschlossen.',
    ),
  ],
  [
    'aristoteles',
    'Der Gelehrte Aristoteles meinte, manche Menschen seien von Natur aus zum Dienen bestimmt. Andere Griechen widersprachen ihm.',
    mc(
      'Warum sehen wir heute die Meinung des Aristoteles zur Sklaverei kritisch?',
      'Alle Menschen haben die gleiche Würde',
      ['Er kannte gar keine Sklaven', 'Er wollte alle Sklaven befreien', 'Nur Sklaven durften damals lesen'],
      'Aristoteles rechtfertigte die Unfreiheit. Heute gelten Menschenrechte für alle.',
    ),
  ],
  [
    'halsband',
    'In der späten Römerzeit trugen manche Sklaven einen eisernen Ring um den Hals. An ihm konnte eine kleine Platte mit einer Inschrift hängen.',
    mc(
      'Am Halsring mancher römischer Sklaven hing eine Marke mit dem Namen des Herrn. Wozu diente sie?',
      'Geflohene zum Herrn zurückbringen',
      ['Besonders gute Arbeit belohnen', 'Zeigen, dass der Träger frei ist', 'Reden in der Versammlung erlauben'],
      'Die Marke nannte den Herrn. So konnte man Geflohene zurückbringen.',
    ),
  ],
  [
    'wege',
    'Ein Sklavenleben konnte sich ändern. Der Weg begann oft mit einer Niederlage im Krieg.',
    sort(
      'Ordne die Schritte im Leben eines Kriegsgefangenen, der am Ende frei wird.',
      ['Er wird im Krieg gefangen genommen', 'Er wird auf dem Markt verkauft', 'Er arbeitet viele Jahre für einen Herrn', 'Der Herr lässt ihn frei'],
      'Gefangennahme, Verkauf, Arbeit und erst danach vielleicht die Freilassung.',
    ),
  ],
  [
    'maerkte',
    'Menschen wurden auf Märkten wie Waren verkauft. Alexandria, Rom und Athen hatten große Häfen und Märkte.',
    map({
      mode: 'select',
      map: 'mittelmeer',
      question: 'Viele Sklaven wurden nach Italien gebracht. Tippe die Stadt an, die das Zentrum des Römischen Reiches war.',
      places: ['rom', 'alexandria', 'karthago', 'massilia'],
      targets: ['rom'],
      solution: 'Rom in Italien',
      explanation: 'Rom liegt in der Mitte Italiens. Alexandria liegt in Ägypten, Karthago in Nordafrika und Massilia in Frankreich.',
    }),
  ],
  [
    'gladiatoren',
    'Gladiatoren kämpften in Arenen vor vielen Zuschauern. Viele von ihnen waren unfreie Menschen.',
    cause(
      'Ordne beim Leben der Gladiatoren jeder Ursache ihre Folge zu.',
      [
        ['Zuschauer lieben spannende Kämpfe', 'Veranstalter lassen Gladiatoren auftreten'],
        ['Viele Gladiatoren gehören einem Herrn', 'Sie können den Kampf nicht ablehnen'],
        ['Gladiatoren sind für den Herrn teuer', 'Sie werden in Schulen ausgebildet'],
        ['Manche kämpfen sehr erfolgreich', 'Sie können bekannt werden oder freikommen'],
      ],
      'Gladiatoren waren oft unfrei. Sie wurden ausgebildet und mussten auftreten.',
    ),
  ],
  [
    'begriffe',
    'Wörter helfen, die Gesellschaft Roms zu beschreiben. Sie bezeichnen verschiedene Stellungen.',
    match(
      'Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Sklave', 'Unfreier Mensch, der einem anderen gehört'],
        ['Freigelassener', 'Früherer Unfreier, jetzt frei'],
        ['Freigeborener Bürger', 'Von Geburt an frei und mit Bürgerrecht'],
        ['Herr', 'Besitzer, der über Sklaven bestimmt'],
      ],
      'Gewählter Anführer der Sklaven im Senat',
      'Sklave, Freigelassener, Bürger und Herr hatten unterschiedliche Rechte.',
    ),
  ],
])

export const GESCHICHTE_ERG_FRUEH_TEIL1: readonly GeschichteErgTopic[] = [
  ARCHAEOLOGIE,
  NEBRA,
  AEGYPTEN_BILDER,
  RECHERCHE,
  SKLAVEN,
]
