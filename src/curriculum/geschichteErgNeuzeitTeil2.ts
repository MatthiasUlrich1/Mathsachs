/**
 * Geschichte-Ergänzungspool, Gruppe „neuzeit“, Teil 2: Regionalgeschichte präsentieren, Industrie in Sachsen-Anhalt,
 * Sachtexte, Historienbilder und Nationaldenkmäler, deutsche Kolonien, Spuren des 19. Jahrhunderts.
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-neuzeit.md.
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
// 7. Regionalgeschichte präsentieren (Gym)
// ---------------------------------------------------------------------------
const PRAESENTIEREN = ergTopic('region-praesentieren', 'Franckesche Stiftungen zu Halle', [
  [
    'orte-neuzeit',
    'In Sachsen-Anhalt gibt es viele Orte mit Geschichte aus der Neuzeit. Jeder eignet sich für ein anderes Präsentationsthema.',
    match(
      'Ordne jedem Ort das passende Präsentationsthema zu.',
      [
        ['Halle', 'Waisenhaus und Schulen aus der Zeit um 1700'],
        ['Magdeburg', 'Bürgermeister Guericke und seine Versuche mit dem Vakuum'],
        ['Wörlitz', 'Reformen und Gartenkunst im Zeitalter der Aufklärung'],
        ['Ferropolis', 'Braunkohletagebau und seine Nachnutzung'],
      ],
      'Kriege der Römer an Rhein und Donau',
      'Jeder Ort steht für eine andere Lebensform: Fürsorge, Wissenschaft, Herrschaft und Arbeit.',
    ),
    'orte',
  ],
  [
    'guericke',
    'Otto von Guericke war Bürgermeister in Magdeburg. 1657 zeigte er mit zwei Halbkugeln, wie stark Luftdruck wirkt.',
    mc(
      'Du willst für Magdeburg werben. Welche Person aus der Neuzeit passt zum Thema Wissenschaft?',
      'Otto von Guericke mit seinem Halbkugelversuch',
      [
        'Johannes Gutenberg mit seinem Buchdruck',
        'Julius Caesar mit seinem Feldzug nach Gallien',
        'Karl der Große mit seiner Krönung in Rom',
      ],
      'Guericke stammt aus Magdeburg und ist durch Versuche zum Vakuum bekannt.',
    ),
    'guericke',
  ],
  [
    'stiftungen',
    'Im Jahr 1698 entstanden in Halle Einrichtungen für arme Kinder. Dazu gehörten ein Waisenhaus und mehrere Schulen.',
    text(
      'Wie hieß der Theologe, der 1698 in Halle ein Waisenhaus und Schulen gründete? Nenne seinen Nachnamen.',
      ['Francke', 'August Hermann Francke', 'Franke', 'A. H. Francke'],
      'Francke',
      'Die Franckeschen Stiftungen bestehen bis heute und nutzen die alten Gebäude.',
    ),
    'francke',
  ],
  [
    'arbeitsplan',
    'Eine Präsentation entsteht in Schritten. Erst wird geklärt, was man zeigen will, dann sammelt und prüft man Material.',
    sort(
      'Bringe die Schritte einer Präsentation über einen historischen Ort in die richtige Reihenfolge.',
      [
        'Thema und Leitfrage festlegen',
        'Material suchen und Quellen notieren',
        'Informationen prüfen und gliedern',
        'Folien gestalten und Vortrag üben',
      ],
      'Ohne Leitfrage sammelt man ziellos. Ohne Prüfung kommen Fehler in die Folien.',
    ),
  ],
  [
    'textarten',
    'Ein Werbeprospekt und ein Fachbuch verfolgen verschiedene Ziele. Das zeigt sich an Sprache und Belegen.',
    classify(
      'Stammt der Satz eher aus einem Werbetext oder aus einem wissenschaftsorientierten Text?',
      ['Werbetext', 'Wissenschaftsorientierter Text'],
      [
        ['Erleben Sie die schönste Stadt weit und breit!', 0],
        ['Die Bauakten nennen 1752 als Beginn (Archivangabe).', 1],
        ['Ein Besuch, den Sie nie vergessen werden!', 0],
        ['Die Forschung schätzt die Zahl unterschiedlich ein.', 1],
        ['Nur hier: Magie zum Anfassen!', 0],
        ['Ob der Bericht stimmt, lässt sich nicht sicher klären.', 1],
      ],
      'Werbung lockt mit Wertungen. Wissenschaftliche Texte nennen Belege und Unsicherheiten.',
    ),
  ],
  [
    'bildnachweis',
    'Fremde Bilder dürfen nicht einfach kopiert werden. Bei Bildern mit freier Lizenz muss man die Bedingungen erfüllen.',
    multi(
      'Was gehört in den Nachweis für ein Foto unter der Lizenz CC BY-SA? Wähle alle passenden Angaben.',
      ['Name der Urheberin oder des Urhebers', 'Angabe der Lizenz mit Link', 'Hinweis, wenn man das Bild verändert hat'],
      ['Die eigene Wohnadresse', 'Die Uhrzeit des Herunterladens'],
      'CC BY-SA verlangt Namensnennung, Lizenzhinweis und Kennzeichnung von Änderungen.',
    ),
    'lizenz',
  ],
  [
    'sharealike',
    'Manche freien Lizenzen verlangen mehr als die Namensnennung. „SA“ steht für eine Bedingung beim Weitergeben von Bearbeitungen.',
    mc(
      'Du veränderst ein Foto unter CC BY-SA und stellst es ins Netz. Was musst du beachten?',
      'Die neue Fassung steht unter derselben oder einer passenden Lizenz',
      [
        'Du darfst die neue Fassung als deine eigene ohne Hinweis ausgeben',
        'Du musst dem Urheber vorher Geld für jeden Aufruf zahlen',
        'Die neue Fassung darf nur gedruckt und nicht gezeigt werden',
      ],
      '„Share Alike“ bedeutet Weitergabe unter gleichen Bedingungen.',
    ),
    'lizenz',
  ],
  [
    'quellenangabe',
    'Wer Aussagen übernimmt, nennt die Quelle. So kann jeder nachprüfen, woher die Angabe stammt.',
    match(
      'Ordne jeder Angabe die richtige Art der Quelle zu.',
      [
        ['Autor, Titel, Ort, Jahr', 'Angabe zu einem Buch'],
        ['Adresse und Abrufdatum', 'Angabe zu einer Webseite'],
        ['Urheber, Titel, Lizenz', 'Angabe zu einem Foto'],
        ['Name, Datum, Ort des Gesprächs', 'Angabe zu einem Interview'],
      ],
      'Angabe zu einem Kochrezept ohne Herkunft',
      'Jede Quellenart braucht Angaben, mit denen man sie wiederfinden kann.',
    ),
  ],
  [
    'glaubwuerdigkeit',
    'Nicht jede Seite im Netz ist verlässlich. Seiten von Museen, Archiven oder Universitäten nennen meist Belege.',
    source({
      mode: 'evidence',
      question: 'Markiere die Hinweise, dass dieser Fund für eine Präsentation wenig verlässlich ist.',
      statement: 'Die Seite sollte nicht ungeprüft übernommen werden.',
      source: example('Fund aus einer Suchmaschine'),
      segments: [
        { text: 'Die Seite nennt keinen Verfasser.', evidence: true },
        { text: 'Sie behandelt ein Schloss in Sachsen-Anhalt.' },
        { text: 'Es gibt keine Belege für die Jahreszahlen.', evidence: true },
        { text: 'Sie enthält Fotos vom Garten.' },
      ],
      solution: 'Abschnitte 1 und 3',
      explanation: 'Ohne Verfasser und Belege lässt sich nichts prüfen. Fotos allein beweisen die Angaben nicht.',
    }),
  ],
  [
    'leitfrage',
    'Eine Leitfrage lenkt die Präsentation. Sie soll untersuchbar und nicht mit Ja oder Nein abgetan sein.',
    mc(
      'Welche Leitfrage eignet sich am besten für eine Präsentation über ein altes Waisenhaus?',
      'Wie half die Einrichtung armen Kindern damals?',
      [
        'Ist das Waisenhaus wirklich sehr schön?',
        'Wie viele Fenster hat jedes einzelne Haus?',
        'Mag jemand aus der Klasse gern Kirchen?',
      ],
      'Die Frage lädt zum Untersuchen ein und hat einen klaren Bezug zum Ort.',
    ),
  ],
  [
    'jahre-orte',
    'Die ausgewählten Ereignisse liegen alle in der Neuzeit. Eine Präsentation gewinnt, wenn die Reihenfolge klar ist.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse aus Sachsen-Anhalt auf den Zeitstrahl von 1500 bis 2050.',
      axis: { min: 1500, max: 2050, step: 1, tickStep: 100 },
      events: [
        { label: 'Luthers Thesen in Wittenberg', year: 1517, tolerance: 10 },
        { label: 'Guerickes Versuch in Magdeburg', year: 1657, tolerance: 10 },
        { label: 'Francke gründet Stiftungen', year: 1698, tolerance: 8 },
        { label: 'Gartenreich wird Welterbe', year: 2000, tolerance: 10 },
      ],
      solution: '1517 Thesen, 1657 Halbkugeln, 1698 Stiftungen, 2000 Welterbe',
      explanation: 'Vom Beginn der Reformation bis zur Ehrung des Gartenreichs vergingen fast 500 Jahre.',
    }),
  ],
  [
    'folien',
    'Gute Folien unterstützen den gesprochenen Vortrag. Zu viel Text auf der Wand lenkt die Zuhörer vom Zuhören ab.',
    classify(
      'Hilft das der Präsentation oder schadet es ihr?',
      ['Hilfreich', 'Ungünstig'],
      [
        ['Kurze Stichworte und ein gut lesbares Bild', 0],
        ['Ganze Absätze wörtlich ablesen', 1],
        ['Unter jedem Bild der Nachweis', 0],
        ['Fremde Texte ohne Kennzeichen übernehmen', 1],
        ['Eine Karte, die den Ort zeigt', 0],
        ['Viele bunte Schriftarten auf einer Folie', 1],
      ],
      'Klarheit und Nachweise helfen. Ablesen, Kopieren und Überladung schaden.',
    ),
  ],
  [
    'lebensform',
    'Neben Herrschern gehören auch Alltag und Arbeit zur Geschichte. Waisenkinder, Handwerker oder Bergleute lebten ganz unterschiedlich.',
    source({
      mode: 'text',
      question: 'Ein erfundener Text über ein Waisenhaus. Was beschreibt den Alltag, was wirbt?',
      source: example('Aus einem Faltblatt'),
      categories: ['Alltag', 'Werbung'],
      segments: [
        { text: 'Die Kinder lernten Lesen, Schreiben und Rechnen.', category: 'Alltag' },
        { text: 'Besuchen Sie uns, es lohnt sich wie nirgends sonst!', category: 'Werbung' },
        { text: 'Sie arbeiteten auch in Werkstätten und im Haushalt.', category: 'Alltag' },
        { text: 'Sichern Sie sich noch heute Ihre Karte!', category: 'Werbung' },
      ],
      solution: 'Alltag: Sätze 1 und 3; Werbung: Sätze 2 und 4',
      explanation: 'Alltagsangaben beschreiben, was Menschen taten. Werbesätze wollen Gäste gewinnen.',
    }),
  ],
  [
    'ursache-schutz',
    'Ein Ort bleibt nur dann erlebbar, wenn er gepflegt wird. Werbung kann dabei helfen, weil Gäste Einnahmen bringen.',
    cause(
      'Ordne Ursache und Folge rund ums Werben für historische Orte zu.',
      [
        ['Gäste besuchen ein Schloss', 'Eintrittsgeld hilft beim Erhalt'],
        ['Die Werbung zeigt nur die Schauseite', 'Schwierige Seiten bleiben unbekannt'],
        ['Eine Präsentation nennt ihre Quellen', 'Andere können die Angaben prüfen'],
        ['Ein Ort wird Welterbe', 'Er wird weltweit bekannter'],
      ],
      'Werbung bringt Aufmerksamkeit und Geld, darf aber nicht einseitig werden.',
    ),
  ],
  [
    'urheberrecht',
    'In Deutschland schützt das Urheberrecht Werke lange. Erst danach dürfen sie frei verwendet werden.',
    text(
      'Wie viele Jahre nach dem Tod der Urheberin oder des Urhebers erlischt in Deutschland das Urheberrecht?',
      ['70', '70 Jahre', 'siebzig', 'siebzig Jahre'],
      '70 Jahre',
      'Nach § 64 Urheberrechtsgesetz endet der Schutz 70 Jahre nach dem Tod.',
    ),
    'urheber',
  ],
], {
  'orte-neuzeit': 'Geschichte Sachsen-Anhalts',
  guericke: 'Otto von Guericke',
  arbeitsplan: 'Referat (Vortrag)',
  textarten: 'Werbung',
  bildnachweis: ['Creative Commons: CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/deed.de'],
  sharealike: ['Creative Commons: CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/deed.de'],
  quellenangabe: 'Quellenangabe',
  glaubwuerdigkeit: 'Quellenkritik',
  leitfrage: 'Forschungsfrage',
  'jahre-orte': 'Geschichte Sachsen-Anhalts',
  folien: 'Referat (Vortrag)',
  lebensform: 'Franckesche Stiftungen zu Halle',
  'ursache-schutz': 'Denkmalpflege',
  urheberrecht: ['Gesetze im Internet: § 64 UrhG', 'https://www.gesetze-im-internet.de/urhg/__64.html'],
})

// ---------------------------------------------------------------------------
// 8. Industrie in Sachsen-Anhalt: Unternehmen und Erbe (HS)
// ---------------------------------------------------------------------------
const INDUSTRIE = ergTopic('industrie-region', 'Friedrich Krupp AG Grusonwerk', [
  [
    'orte-industrie',
    'In Sachsen-Anhalt entstanden in verschiedenen Städten verschiedene Industrien. Rohstoffe und Verkehrswege spielten dabei eine Rolle.',
    match(
      'Ordne jedem Ort seinen Industriezweig zu.',
      [
        ['Magdeburg-Buckau', 'Maschinenbau und Gießerei'],
        ['Staßfurt', 'Bergbau auf Kalisalz'],
        ['Bitterfeld', 'Braunkohle und Chemie'],
        ['Leuna', 'großes Chemiewerk für Ammoniak'],
      ],
      'Schiffsbau am Meer',
      'Salz, Kohle und Maschinen prägten die Region. Ein Meer gibt es hier nicht.',
    ),
    'orte',
  ],
  [
    'gruson',
    'Hermann Gruson gründete 1855 in Buckau bei Magdeburg eine Werft mit Gießerei. Sie wurde ein großes Maschinenwerk.',
    mc(
      'Womit wurde das Werk von Hermann Gruson bekannt?',
      'Mit besonders hartem Gusseisen für Maschinen und Panzerungen',
      [
        'Mit dem Weben von Stoffen für Kleidung in Heimarbeit',
        'Mit dem Anbau von Zuckerrüben auf den Feldern',
        'Mit dem Bau von Kirchen und Burgen aus Holz',
      ],
      'Sein Hartguss war sehr widerstandsfähig. Damit baute das Werk auch Teile für die Rüstung.',
    ),
    'gruson',
  ],
  [
    'krupp',
    'Das Werk von Gruson wurde sehr erfolgreich und baute auch Rüstungsgüter. 1893 übernahm ein großer Konzern aus dem Ruhrgebiet das Werk.',
    text(
      'Welche Firma aus Essen übernahm 1893 das Grusonwerk in Magdeburg? Nenne den Firmennamen.',
      ['Krupp', 'Friedrich Krupp', 'Friedrich Krupp AG', 'Fried. Krupp', 'Firma Krupp'],
      'Krupp',
      'Krupp kaufte 1893 das Werk. Später trug es den Namen Krupp-Gruson.',
    ),
    'krupp',
  ],
  [
    'gruson-weg',
    'Aus dem Grusonwerk wurde später ein großer Betrieb der DDR. Nach der Wiedervereinigung wurde er aufgeteilt und privatisiert.',
    sort(
      'Bringe die Geschichte des Magdeburger Werks in die richtige Reihenfolge.',
      ['Gruson gründet das Werk', 'Krupp übernimmt es', 'Das Werk wird ein volkseigener Betrieb', 'Nach 1990 wird es aufgeteilt und privatisiert'],
      '1855 Gründung, 1893 Krupp, in der DDR volkseigen, ab 1990 Privatisierung.',
    ),
    'gruson',
  ],
  [
    'gewaechshaeuser',
    'Der Unternehmer legte eine große Pflanzensammlung an. Nach seinem Tod schenkte die Familie sie der Stadt, die Gewächshäuser dafür errichtete.',
    text(
      'Welche stacheligen Pflanzen sammelte der Magdeburger Unternehmer Gruson in seinen Gewächshäusern?',
      ['Kakteen', 'Kaktus', 'Kakteen und Sukkulenten', 'die Kakteen'],
      'Kakteen',
      'Die Sammlung ging nach seinem Tod an die Stadt. So wirkt das Erbe eines Unternehmers auch außerhalb der Fabrik.',
    ),
  ],
  [
    'eisenbahn',
    'Ab 1839 fuhren Züge zwischen Magdeburg und Schönebeck. 1840 war die Strecke bis Leipzig fertig.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse aus der Industriegeschichte der Region auf den Zeitstrahl von 1830 bis 1930.',
      axis: { min: 1830, max: 1930, step: 1, tickStep: 20 },
      events: [
        { label: 'Bahn Magdeburg–Leipzig fertig', year: 1840, tolerance: 4 },
        { label: 'Gruson gründet sein Werk', year: 1855, tolerance: 4 },
        { label: 'Chemie startet in Bitterfeld', year: 1893, tolerance: 4 },
        { label: 'Werk in Leuna wird gebaut', year: 1916, tolerance: 4 },
      ],
      solution: '1840 Bahn, 1855 Gruson, 1893 Bitterfeld, 1916 Leuna',
      explanation: 'Die Industrie der Region wuchs über Jahrzehnte.',
    }),
  ],
  [
    'ursache-bitterfeld',
    'Braunkohle wurde bei Bitterfeld schon seit 1839 gefördert. Billige Kohle liefert Strom und Wärme.',
    cause(
      'Ordne Ursache und Folge in der Industrieregion zu.',
      [
        ['Braunkohle liegt dicht unter der Erde', 'Bei Bitterfeld entstehen Gruben und Kraftwerke'],
        ['Strom ist dort billig', 'Chemiefabriken siedeln sich an'],
        ['Eine Bahn verbindet die Städte', 'Waren kommen schneller an'],
        ['Abfälle werden lange kaum gereinigt', 'Boden und Luft werden stark belastet'],
      ],
      'Rohstoffe, Energie und Verkehr förderten die Industrie. Die Umwelt zahlte einen hohen Preis.',
    ),
  ],
  [
    'bitterfeld-folgen',
    'Bitterfeld galt in der DDR als besonders verschmutzt. Nach 1990 wurden alte Gruben geflutet und neue Landschaften angelegt.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Stimmen über Bitterfeld. Ordne: Belastung oder neue Chancen?',
      source: example('Stimmen aus Bitterfeld'),
      categories: ['Belastung', 'Neue Chance'],
      segments: [
        { text: 'Früher roch die Luft oft nach Chemie.', category: 'Belastung' },
        { text: 'Aus dem alten Tagebau ist ein See zum Wandern geworden.', category: 'Neue Chance' },
        { text: 'Gifte liegen noch in manchem Boden.', category: 'Belastung' },
        { text: 'Heute arbeiten Firmen im Chemiepark.', category: 'Neue Chance' },
        { text: 'Ich wohne in der dritten Etage.' },
      ],
      solution: 'Belastung: Sätze 1 und 3; neue Chancen: Sätze 2 und 4',
      explanation: 'Industrie hinterlässt Spuren. Manche Flächen wurden neu genutzt, manche Altlasten bleiben.',
    }),
    'bitterfeld',
  ],
  [
    'ferropolis',
    'Bei Gräfenhainichen stehen riesige alte Bagger auf einer Halbinsel. Sie stammen aus einem früheren Braunkohletagebau.',
    text(
      'Wie heißt das Freilichtmuseum mit den großen Tagebaubaggern bei Gräfenhainichen?',
      ['Ferropolis', 'Stadt aus Eisen', 'Ferropolis Gräfenhainichen'],
      'Ferropolis',
      'Der Name bedeutet „Stadt aus Eisen“. Dort finden heute auch Konzerte statt.',
    ),
    'ferropolis',
  ],
  [
    'nachnutzung',
    'Alte Fabriken und Gruben können unterschiedlich genutzt werden. Manche werden Museum, manche Veranstaltungsort.',
    multi(
      'Was ist ein Umgang mit dem industriellen Erbe? Wähle alle passenden Beispiele.',
      ['Ein Tagebau wird zur Seenlandschaft', 'Alte Bagger werden zum Ausstellungsstück', 'Ein technisches Museum erklärt Maschinen'],
      ['Alle alten Hallen werden ohne Prüfung abgerissen', 'Die Geschichte der Fabriken wird geheim gehalten'],
      'Erbe bewahren heißt erhalten, erklären oder neu nutzen. Vergessen und Verbergen sind keine Pflege.',
    ),
    'nachnutzung',
  ],
  [
    'leuna',
    'Das Werk Leuna entstand mitten im Ersten Weltkrieg. Es stellte Ammoniak her, das man für Dünger und Sprengstoff braucht.',
    mc(
      'Warum wurde 1916 in Leuna ein großes Werk gebaut?',
      'Im Krieg wurde sehr viel Ammoniak gebraucht',
      [
        'Man wollte dort Seide aus China weben',
        'Dort sollte nur Kohle für Öfen verkauft werden',
        'Die Stadt brauchte ein neues Rathaus',
      ],
      'Der Bedarf an Ammoniak für Sprengstoff und Dünger führte zum Bau.',
    ),
    'leuna',
  ],
  [
    'arbeiter',
    'Die neuen Fabriken brauchten sehr viele Menschen. In Buckau und in Leuna arbeiteten zeitweise Tausende.',
    classify(
      'Was spricht für, was gegen ein Leben als Arbeiter in einer Fabrik um 1900?',
      ['Vorteil', 'Belastung'],
      [
        ['Regelmäßiger Lohn', 0],
        ['Lange Arbeitstage', 1],
        ['Arbeit auch ohne eigenes Land', 0],
        ['Lärm, Hitze und Unfälle', 1],
        ['Neue Berufe und Kenntnisse', 0],
        ['Enge Wohnungen in der Nähe', 1],
      ],
      'Fabrikarbeit brachte Lohn und neue Berufe, aber auch Gefahren und Enge.',
    ),
  ],
  [
    'denkmal-begriff',
    'Ein altes Fabrikgebäude kann unter Schutz stehen. Dann darf man es nicht einfach abreißen.',
    text(
      'Wie nennt man eine alte Fabrik, Maschine oder Anlage, die als Zeugnis der Industrie geschützt wird?',
      ['Industriedenkmal', 'ein Industriedenkmal', 'technisches Denkmal', 'Technisches Denkmal', 'Industriedenkmäler'],
      'Industriedenkmal',
      'Industriedenkmale zeigen, wie früher gearbeitet wurde.',
    ),
  ],
  [
    'firmengeschichte',
    'Wer ein Unternehmen untersucht, fragt nicht nur nach Erfolgen. Auch Rüstung, Zwangsarbeit und Umweltschäden gehören dazu.',
    mc(
      'Was gehört zu einer ehrlichen Darstellung der Geschichte eines Werks?',
      'Erfolge und auch belastende Seiten nennen',
      [
        'Nur die schönsten Produkte zeigen und alles Übrige verschweigen',
        'Alle Zahlen weglassen, damit niemand fragt',
        'Ausschließlich Werbung aus dem Werk übernehmen',
      ],
      'Ein ganzes Bild braucht beides. Werbung ist eine Quelle, aber keine vollständige Geschichte.',
    ),
  ],
  [
    'bedeutung',
    'Ein großes Werk prägt einen Ort. Arbeit, Wohnungen, Straßen und Vereine entstehen rundherum.',
    quote(
      'Eine erfundene Stimme erzählt. Welche Bedeutung hat das Werk für den Ort?',
      '„Als das Werk kam, brauchten wir Wohnungen, eine neue Schule und Straßen. Heute ist es geschlossen, und viele sind fortgezogen.“',
      'erfundener Beispieltext',
      'Das Werk prägte den Ort und sein Ende traf ihn hart',
      [
        'Das Werk hatte für den Ort nie eine Rolle',
        'Die Bewohner wollten die Schule schließen',
        'Ohne Werk wurde der Ort größer als vorher',
      ],
      'Mit dem Werk wuchs der Ort, mit dem Ende zogen Menschen weg.',
    ),
  ],
], {
  'orte-industrie': 'Industrialisierung',
  gewaechshaeuser: 'Gruson-Gewächshäuser',
  eisenbahn: 'Bahnstrecke Magdeburg–Leipzig',
  'ursache-bitterfeld': 'Bitterfeld',
  'bitterfeld-folgen': 'Bitterfeld',
  ferropolis: 'Ferropolis',
  nachnutzung: 'Industriekultur',
  leuna: 'Leunawerke',
  arbeiter: 'Industrialisierung',
  'denkmal-begriff': 'Industriedenkmal',
  firmengeschichte: 'Unternehmensgeschichte',
  bedeutung: 'Industrialisierung',
})

// ---------------------------------------------------------------------------
// 9. Sachtexte prüfen und richtig zitieren (HS)
// ---------------------------------------------------------------------------
const SACHTEXTE = ergTopic('sachtexte', 'Zitat', [
  [
    'argumentteile',
    'Ein Sachtext will oft überzeugen. Dafür stellt er eine Behauptung auf, nennt Gründe und manchmal Beispiele.',
    match(
      'Ordne die Teile eines Arguments richtig zu.',
      [
        ['Behauptung', 'Die Industrie veränderte das Leben stark.'],
        ['Begründung', 'Denn viele Menschen zogen in Städte.'],
        ['Beleg', 'Die Einwohnerzahl einer Stadt stieg laut Zählung.'],
        ['Beispiel', 'Eine Familie fand Arbeit in der Fabrik.'],
      ],
      'Der Verfasser mag Schokolade.',
      'Behauptung, Grund, Beleg und Beispiel stützen sich gegenseitig.',
    ),
    'argument',
  ],
  [
    'linie',
    'Die Argumentationslinie ist der rote Faden eines Textes. Sie führt von der Frage zum Schluss.',
    sort(
      'Bringe die Sätze eines kurzen Sachtextes in eine sinnvolle Reihenfolge.',
      [
        'Frage: Warum wuchsen die Städte?',
        'Grund: In Fabriken gab es Arbeit.',
        'Beispiel: Ein Bauernsohn zog nach Magdeburg.',
        'Schluss: Arbeit zog viele Menschen in die Städte.',
      ],
      'Zuerst die Frage, dann Grund und Beispiel, am Ende das Ergebnis.',
    ),
  ],
  [
    'schema',
    'Ein Schema ordnet Zusammenhänge mit Kästen und Pfeilen. Es zeigt Verbindungen, aber wenig Einzelheiten.',
    mc(
      'Was kann ein Schema mit Pfeilen besonders gut zeigen?',
      'Wie Dinge miteinander zusammenhängen',
      [
        'Was eine Person damals wörtlich sagte',
        'Wie ein Gesicht aussah',
        'Wie ein Raum damals roch',
      ],
      'Pfeile zeigen Beziehungen. Für Wortlaut und Aussehen braucht man andere Quellen.',
    ),
  ],
  [
    'statistik',
    'Eine Statistik fasst viele Zahlen zusammen. Man muss fragen, wer gezählt hat, was und wann.',
    multi(
      'Welche Fragen solltest du an eine Statistik stellen? Wähle alle passenden.',
      ['Wer hat die Zahlen erhoben?', 'Aus welchem Jahr stammen sie?', 'Was genau wurde gezählt?'],
      ['Ist das Diagramm in meiner Lieblingsfarbe?', 'Wie lang ist der Name des Buches?'],
      'Herkunft, Zeit und Gegenstand entscheiden, was eine Zahl aussagen kann.',
    ),
    'statistik',
  ],
  [
    'aussagekraft',
    'Ein Diagramm ohne Angaben kann täuschen. Manchmal beginnt die Achse nicht bei null und kleine Unterschiede wirken riesig.',
    mc(
      'Die Hochachse eines Säulendiagramms beginnt bei 90 statt bei 0. Was passiert?',
      'Kleine Unterschiede wirken viel größer',
      [
        'Alle Werte werden dadurch genau gleich',
        'Das Diagramm wird automatisch richtiger',
        'Die Zahlen ändern sich im Buch',
      ],
      'Man sieht nur den oberen Teil der Säulen. So wirken Unterschiede übertrieben.',
    ),
    'statistik',
  ],
  [
    'zitat-zeichen',
    'Ein wörtliches Zitat steht in Anführungszeichen. Kürzt man, zeigt man die Lücke mit eckigen Klammern.',
    text(
      'Wie zeigst du in einem Zitat, dass du ein Wort ausgelassen hast? Gib das Zeichen an.',
      ['[...]', '[…]', '(...)', '(…)', 'eckige Klammern mit Punkten', 'Auslassungspunkte in eckigen Klammern', '...', '…'],
      '[…]',
      'Die Klammer mit drei Punkten zeigt: Hier fehlt etwas.',
    ),
    'zitieren',
  ],
  [
    'zitat-richtig',
    'Zitate dürfen den Sinn nicht verändern. Sonst schiebt man dem Verfasser etwas in den Mund.',
    source({
      mode: 'evidence',
      question: 'Ein Schüler zitiert. Markiere die Fehler beim Zitieren.',
      statement: 'Hier wird falsch zitiert.',
      source: example('Heftseite eines Schülers'),
      segments: [
        { text: 'Er lässt das Wort „nicht“ weg und ändert so den Sinn.', evidence: true },
        { text: 'Er nennt die Seitenzahl des Buches.' },
        { text: 'Er schreibt den fremden Satz ohne Anführungszeichen als eigenen.', evidence: true },
        { text: 'Er schreibt den Titel des Buches auf.' },
      ],
      solution: 'Abschnitte 1 und 3',
      explanation: 'Sinn verfälschen und fremde Sätze als eigene ausgeben ist falsch. Titel und Seite sind richtig.',
    }),
    'zitieren',
  ],
  [
    'literaturverzeichnis',
    'Am Ende einer Arbeit steht ein Verzeichnis aller genutzten Werke. Oft ordnet man es nach Nachnamen.',
    text(
      'Wie heißt die Liste am Ende einer Arbeit, in der alle benutzten Bücher und Seiten stehen?',
      ['Literaturverzeichnis', 'Quellenverzeichnis', 'das Literaturverzeichnis', 'Literaturliste', 'Quellenangaben', 'Literatur- und Quellenverzeichnis'],
      'Literaturverzeichnis',
      'So können andere deine Angaben nachprüfen.',
    ),
  ],
  [
    'eintrag-buch',
    'Ein Eintrag im Verzeichnis nennt, wer das Buch schrieb, wie es heißt, wo und wann es erschien. So findet man es in der Bibliothek wieder.',
    classify(
      'Gehört die Angabe in den Eintrag für ein Buch oder nicht?',
      ['Gehört hinein', 'Gehört nicht hinein'],
      [
        ['Name der Autorin', 0],
        ['Farbe des Einbands', 1],
        ['Titel des Buches', 0],
        ['Gewicht des Buches', 1],
        ['Erscheinungsjahr', 0],
        ['Deine Meinung zum Cover', 1],
      ],
      'Autorin, Titel und Jahr helfen, das Buch zu finden.',
    ),
  ],
  [
    'urheberrecht-zitat',
    'Das Urheberrecht schützt Texte und Bilder. Ein kurzes Zitat ist erlaubt, wenn es einen Zweck hat und die Quelle genannt wird.',
    mc(
      'Was darfst du nach dem Zitatrecht in deiner Arbeit tun?',
      'Eine kurze Stelle mit Quelle verwenden, um sie zu besprechen',
      [
        'Ein ganzes Buch abschreiben und als eigenes abgeben',
        'Beliebige Fotos ohne Quelle als eigene ausgeben',
        'Jeden fremden Text ohne Angabe einfügen',
      ],
      'Ein Zitat muss einem Zweck dienen. Die Quelle nennst du immer.',
    ),
    'zitierrecht',
  ],
  [
    'selbst-schreiben',
    'Ein eigener Sachtext baut auf Quellen auf, gibt sie aber in eigenen Worten wieder. Wer paraphrasiert, nennt trotzdem die Quelle.',
    quote(
      'Welche Aussage über das Umschreiben einer fremden Idee stimmt?',
      'Ein erfundener Lehrtext: „Auch wenn du eine Idee mit eigenen Worten wiedergibst, stammt sie von jemandem. Deshalb gehört ein Hinweis dazu.“',
      'erfundener Beispieltext',
      'Die Quelle wird trotzdem angegeben',
      [
        'Eigene Worte machen die Idee zu deiner',
        'Ein Hinweis ist dann verboten',
        'Man muss den Satz unverändert kopieren',
      ],
      'Die Idee bleibt fremd, auch wenn der Wortlaut neu ist.',
    ),
  ],
  [
    'pruefen-text',
    'Gute Sachtexte trennen Tatsachen von Meinungen. Wertende Wörter verraten oft eine Haltung.',
    source({
      mode: 'text',
      question: 'Ordne die Sätze: Tatsache oder Meinung?',
      source: example('Sachtext zur Industrialisierung'),
      categories: ['Tatsache', 'Meinung'],
      segments: [
        { text: 'In der Fabrik standen Dampfmaschinen.', category: 'Tatsache' },
        { text: 'Die Maschinen waren das Beste, was je erfunden wurde.', category: 'Meinung' },
        { text: 'Im Werk arbeiteten Männer und Frauen.', category: 'Tatsache' },
        { text: 'Diese Zeit war für alle Menschen wunderbar.', category: 'Meinung' },
        { text: 'Hier endet die erste Seite.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Meinungen: Sätze 2 und 4',
      explanation: 'Tatsachen lassen sich prüfen. „Das Beste“ und „wunderbar“ sind Urteile.',
    }),
  ],
  [
    'quellenlage',
    'Zwei Sachtexte können dasselbe Thema verschieden beurteilen. Man vergleicht Gründe und Belege, nicht die Lautstärke.',
    classify(
      'Zwei Sachtexte widersprechen sich. Was hilft beim Entscheiden, was nicht?',
      ['Hilft', 'Hilft nicht'],
      [
        ['Die Belege beider Texte nachprüfen', 0],
        ['Den längeren Text bevorzugen', 1],
        ['Nachsehen, wer den Text geschrieben hat', 0],
        ['Den Text mit mehr Ausrufezeichen wählen', 1],
        ['Eine dritte verlässliche Quelle befragen', 0],
        ['Die bunteren Bilder entscheiden lassen', 1],
      ],
      'Belege und Herkunft zählen. Länge, Zeichen und Farben sagen nichts über die Richtigkeit.',
    ),
  ],
  [
    'ursache-fehler',
    'Fehler beim Arbeiten mit Texten haben Folgen. Gute Angaben schützen dich vor Vorwürfen.',
    cause(
      'Ordne Ursache und Folge beim Schreiben eines Textes zu.',
      [
        ['Du kopierst ohne Kennzeichen', 'Man wirft dir Abschreiben vor'],
        ['Du notierst die Quelle sofort', 'Du findest sie später wieder'],
        ['Du kürzt ein Zitat sinnentstellend', 'Der Leser bekommt ein falsches Bild'],
        ['Du gliederst deine Gründe', 'Dein Gedankengang ist gut zu verfolgen'],
      ],
      'Sorgfalt macht einen Text ehrlich und verständlich.',
    ),
  ],
  [
    'arbeitsschritte',
    'Vom Lesen bis zum eigenen Text sind mehrere Schritte nötig. Zuerst muss man verstehen, was der Text sagt.',
    sort(
      'Du sollst zu einem Sachtext selbst schreiben. Bringe die Arbeitsschritte in die richtige Reihenfolge.',
      ['Den Text lesen und verstehen', 'Gründe notieren und ordnen', 'Den eigenen Text schreiben', 'Zitate und Quellen prüfen'],
      'Erst verstehen, dann ordnen, dann schreiben, zuletzt kontrollieren.',
    ),
  ],
  [
    'paraphrase',
    'Manchmal gibt man eine fremde Aussage mit eigenen Worten wieder. Auch dann nennt man, von wem sie stammt.',
    text(
      'Wie nennt man es, wenn man eine fremde Aussage mit eigenen Worten wiedergibt? Ein Fachwort beginnt mit P.',
      ['Paraphrase', 'paraphrasieren', 'eine Paraphrase', 'Paraphrasieren', 'indirektes Zitat'],
      'Paraphrase',
      'Eine Paraphrase ersetzt das wörtliche Zitat. Der Quellenhinweis bleibt nötig.',
    ),
  ],
], {
  argumentteile: 'Argument',
  linie: 'Argumentation',
  schema: 'Diagramm',
  statistik: 'Statistik',
  aussagekraft: 'Säulendiagramm',
  literaturverzeichnis: 'Literaturverzeichnis',
  'eintrag-buch': 'Literaturangabe',
  'urheberrecht-zitat': ['Gesetze im Internet: § 51 UrhG', 'https://www.gesetze-im-internet.de/urhg/__51.html'],
  'selbst-schreiben': 'Paraphrase (Sprache)',
  'pruefen-text': 'Tatsache',
  quellenlage: 'Quellenkritik',
  'ursache-fehler': 'Plagiat',
  arbeitsschritte: 'Sachtext',
  paraphrase: 'Paraphrase (Sprache)',
})

// ---------------------------------------------------------------------------
// 10. Historienbilder und Nationaldenkmäler (Gym)
// ---------------------------------------------------------------------------
const HISTORIENBILD = ergTopic('historienbild', 'Historienmalerei', [
  [
    'begriff',
    'Im 19. Jahrhundert malten viele Künstler Szenen aus der Vergangenheit. Sie wollten damit auch die Gegenwart deuten.',
    text(
      'Wie nennt man ein Gemälde, das ein Ereignis der Vergangenheit groß in Szene setzt?',
      ['Historienbild', 'Historiengemälde', 'ein Historienbild', 'Historienmalerei', 'Geschichtsgemälde', 'Geschichtsbild'],
      'Historienbild',
      'Historienbilder zeigen Geschichte, wie sie verstanden werden sollte, nicht unbedingt wie sie war.',
    ),
    'begriff',
  ],
  [
    'motive',
    'Nach 1871 suchte das neue Kaiserreich in der Vergangenheit Vorbilder. Einige Motive tauchten immer wieder auf.',
    match(
      'Ordne dem Motiv die Botschaft zu, die man ihm im 19. Jahrhundert gern gab.',
      [
        ['Arminius im Teutoburger Wald', 'Germanen als Ahnen eines freien Volkes'],
        ['Tod Barbarossas', 'Verlust alter Reichsherrlichkeit und Hoffnung auf Rückkehr'],
        ['Luther vor dem Reichstag', 'Standhaftigkeit und geistige Freiheit'],
        ['Schlacht bei Leipzig 1813', 'Befreiung von fremder Herrschaft'],
      ],
      'Gleichberechtigung der Frauen im Parlament',
      'Die Motive dienten dazu, eine gemeinsame Vergangenheit der Nation zu erzählen.',
    ),
    'motive',
  ],
  [
    'inszenierung',
    'Der Maler Anton von Werner malte die Kaiserproklamation mehrmals. In der Fassung von 1885 sehen die Männer so aus, wie sie 1885 aussahen, nicht wie 1871.',
    mc(
      'Die Fassung von 1885 zeigt die Teilnehmer von 1871 älter. Was folgt daraus für die Arbeit mit dem Bild?',
      'Es ist eine spätere Deutung und kein Augenblicksfoto',
      [
        'Das Bild entstand ohne jeden Bezug zu einem Ereignis',
        'Alle Gesichter im Bild wurden frei erfunden',
        'Die Proklamation fand erst 1885 wirklich statt',
      ],
      'Das Gemälde deutet das Ereignis im Rückblick. Es hebt aktuelle Verdienste hervor.',
    ),
    'werner',
  ],
  [
    'gestaltung',
    'Maler lenken den Blick mit Licht, Höhe und Farbe. Wer höher steht oder heller ist, wirkt wichtiger.',
    match(
      'Ordne dem Gestaltungsmittel seine Wirkung zu.',
      [
        ['Person steht erhöht', 'Sie wirkt überlegen und herausgehoben'],
        ['Helles Licht auf einer Gestalt', 'Der Blick wird zu ihr gelenkt'],
        ['Erhobene Waffen der Menge', 'Jubel und Stärke werden betont'],
        ['Winzige Menschen vor einem Bauwerk', 'Das Bauwerk wirkt gewaltig'],
      ],
      'Die Szene wirkt alltäglich und unwichtig',
      'Solche Mittel steuern, wie ein Ereignis erlebt wird.',
    ),
  ],
  [
    'denkmaeler',
    'Nationaldenkmäler sollten an gemeinsame Taten erinnern. Sie wurden meist zu Jubiläen oder nach Siegen errichtet.',
    match(
      'Ordne jedem Denkmal seine Erinnerung zu.',
      [
        ['Hermannsdenkmal', 'Sieg der Germanen über römische Legionen'],
        ['Kyffhäuser-Denkmal', 'Kaiser Wilhelm I. und die Barbarossa-Sage'],
        ['Siegessäule in Berlin', 'die drei Einigungskriege'],
        ['Völkerschlachtdenkmal in Leipzig', 'die Schlacht von 1813'],
      ],
      'die Gründung der Vereinten Nationen',
      'Die Denkmäler verbinden Vergangenheit mit nationaler Deutung.',
    ),
    'denkmaeler',
  ],
  [
    'siegessaeule',
    'Die Siegessäule wurde 1873 am Sedantag eingeweiht. 1938 und 1939 versetzte man sie an einen anderen Platz in Berlin.',
    sort(
      'Bringe die Geschichte der Siegessäule in die richtige Reihenfolge.',
      ['Krieg gegen Dänemark 1864', 'Krieg gegen Frankreich 1870/71', 'Einweihung auf dem Königsplatz', 'Versetzung zum Großen Stern'],
      '1864, 1870/71, 1873 Einweihung, 1938/39 Versetzung.',
    ),
    'siegessaeule',
  ],
  [
    'bauzeit',
    'Die Denkmäler entstanden über Jahrzehnte. Manche erinnern an lange zurückliegende Ereignisse.',
    timeline({
      mode: 'place',
      question: 'Lege die Einweihungen der Nationaldenkmäler auf den Zeitstrahl von 1860 bis 1930.',
      axis: { min: 1860, max: 1930, step: 1, tickStep: 10 },
      events: [
        { label: 'Siegessäule eingeweiht', year: 1873, tolerance: 1 },
        { label: 'Hermannsdenkmal eingeweiht', year: 1875, tolerance: 1 },
        { label: 'Kyffhäuser-Denkmal eingeweiht', year: 1896, tolerance: 4 },
        { label: 'Völkerschlachtdenkmal eingeweiht', year: 1913, tolerance: 4 },
      ],
      solution: '1873 Siegessäule, 1875 Hermann, 1896 Kyffhäuser, 1913 Völkerschlacht',
      explanation: 'Zwischen 1873 und 1913 entstanden viele solche Zeichen der Nation.',
    }),
    'denkmaeler',
  ],
  [
    'kyffhaeuser-sage',
    'Der Sage nach schläft ein alter Kaiser im Berg und wird eines Tages wiederkehren. Am Denkmal sitzt er unten, oben reitet Wilhelm I.',
    mc(
      'Was sagt die Anordnung von Barbarossa unten und Wilhelm I. oben?',
      'Das neue Kaiserreich erfüllt die Hoffnung auf das alte Reich',
      [
        'Das neue Kaiserreich lehnt jede Erinnerung an das Mittelalter ab',
        'Barbarossa regierte länger als Wilhelm und ist daher höher',
        'Beide Herrscher lebten zur selben Zeit und regierten gemeinsam',
      ],
      'Die Stellung deutet Wilhelm I. als Nachfolger und Vollender.',
    ),
    'kyffhaeuser',
  ],
  [
    'vergleich',
    'Gemälde und Denkmäler erzählen Geschichte mit unterschiedlichen Mitteln. Ein Vergleich fragt nach Ort, Publikum und Botschaft.',
    classify(
      'Trifft die Aussage eher auf ein Historiengemälde oder auf ein Nationaldenkmal zu?',
      ['Historiengemälde', 'Nationaldenkmal'],
      [
        ['Es zeigt eine gemalte Szene mit vielen Figuren', 0],
        ['Menschen können es umschreiten oder besteigen', 1],
        ['Es hängt meist in Galerie oder Saal', 0],
        ['Es prägt eine Landschaft weithin sichtbar', 1],
        ['Licht und Farbe lenken den Blick', 0],
        ['Feiern und Aufmärsche finden davor statt', 1],
      ],
      'Beide deuten Geschichte. Das Denkmal wirkt als Ort, das Gemälde als Bild.',
    ),
  ],
  [
    'heute',
    'Denkmäler werden heute anders gesehen als bei ihrer Einweihung. Manche Menschen sehen darin Kunst und Geschichte, andere Zeichen von Krieg und Nationalismus.',
    source({
      mode: 'text',
      question: 'Vier erfundene Stimmen zum Umgang mit Nationaldenkmälern. Wer spricht für das Bewahren, wer für ein kritisches Einordnen?',
      source: example('Umfrage am Denkmal'),
      categories: ['Bewahren', 'Kritisch einordnen'],
      segments: [
        { text: 'Die Anlage ist ein Kunstwerk, das erhalten werden sollte.', category: 'Bewahren' },
        { text: 'Eine Tafel sollte erklären, welche Kriege hier verherrlicht wurden.', category: 'Kritisch einordnen' },
        { text: 'Ohne solche Bauten vergessen wir unsere Vergangenheit.', category: 'Bewahren' },
        { text: 'Man muss zeigen, wer in dieser Erzählung nicht vorkommt.', category: 'Kritisch einordnen' },
      ],
      solution: 'Bewahren: Sätze 1 und 3; kritisch einordnen: Sätze 2 und 4',
      explanation: 'Beide Haltungen sind vertretbar. Wichtig ist, sie zu begründen.',
    }),
  ],
  [
    'stellenwert',
    'Der Kyffhäuser, die Siegessäule und andere Orte werden heute viel besucht. Ihre Bedeutung hat sich aber verändert.',
    multi(
      'Welche Rollen können Nationaldenkmäler heute spielen? Wähle alle passenden.',
      ['Lernort, an dem man Deutungen prüft', 'Ausflugsziel mit Aussicht', 'Anlass für Streit über Erinnerung'],
      ['Amtssitz des heutigen Staatsoberhauptes', 'Ort, an dem Gesetze beschlossen werden'],
      'Sie sind Lern-, Ausflugs- und Streitorte. Staatsorgane arbeiten dort nicht.',
    ),
  ],
  [
    'geschichte-bild',
    'Historienbilder zeigen, wie Geschichte gesehen werden soll. Sie zeigen nicht unbedingt, wie sie war.',
    source({
      mode: 'evidence',
      question: 'Eine Schülerin analysiert ein Historienbild. Markiere die Sätze, die zeigen, dass das Bild deutet.',
      statement: 'Das Gemälde will eine bestimmte Sicht vermitteln.',
      source: example('Bildanalyse'),
      segments: [
        { text: 'Das Bild ist etwa drei Meter breit.' },
        { text: 'Der Sieger steht in hellem Licht, die anderen im Schatten.', evidence: true },
        { text: 'Unbequeme Gegner fehlen in der Szene.', evidence: true },
        { text: 'Das Gemälde hängt in einem Museum.' },
      ],
      solution: 'Abschnitte 2 und 3',
      explanation: 'Licht, Auswahl und Fehlen lenken die Deutung. Größe und Standort allein nicht.',
    }),
  ],
  [
    'sedantag',
    'Im Kaiserreich feierte man den 2. September als Erinnerung an eine gewonnene Schlacht. An diesem Tag wurde die Siegessäule eingeweiht.',
    text(
      'Wie hieß der Feiertag am 2. September, an dem im Kaiserreich ein Sieg über Frankreich gefeiert wurde?',
      ['Sedantag', 'der Sedantag', 'Sedanfest', 'Sedan'],
      'Sedantag',
      'Der Tag erinnerte an die Schlacht von Sedan 1870.',
    ),
    'sedan',
  ],
  [
    'goldelse',
    'Auf der Berliner Siegessäule steht eine vergoldete Figur aus Bronze. Die Berliner gaben ihr den Spitznamen „Goldelse“.',
    text(
      'Welche römische Siegesgöttin stellt die „Goldelse“ auf der Berliner Siegessäule dar?',
      ['Victoria', 'Viktoria', 'die Victoria', 'Göttin Victoria', 'die Siegesgöttin Victoria'],
      'Victoria',
      'Victoria ist die römische Göttin des Sieges. Die Figur von Friedrich Drake ist über acht Meter hoch.',
    ),
  ],
  [
    'denkmal-wirkung',
    'Denkmäler wirken durch Ort, Größe und Feiern. Sie sollen Gefühle wecken und eine Deutung festigen.',
    cause(
      'Ordne bei Nationaldenkmälern Ursache und Folge zu.',
      [
        ['Ein Denkmal steht hoch auf einem Berg', 'Es ist weithin sichtbar und wirkt mächtig'],
        ['Jährlich finden dort Feiern statt', 'Die Erinnerung wird immer wieder bekräftigt'],
        ['Die Sieger werden verherrlicht', 'Leiden der Kriege treten in den Hintergrund'],
        ['Spätere Generationen urteilen anders', 'Über den Umgang wird neu gestritten'],
      ],
      'Die Wirkung eines Denkmals hängt von Gestaltung, Ort und Nutzung ab, und sie kann sich ändern.',
    ),
  ],
], {
  inszenierung: ['German History in Documents and Images: Kaiserproklamation, Friedrichsruher Fassung', 'https://germanhistorydocs.org/de/reichsgruendung-bismarcks-deutschland-1866-1890/anton-von-werner-die-proklamierung-des-deutschen-kaiserreiches-18-januar-1871-friedrichsruher-fassung-1885'],
  gestaltung: 'Bildkomposition',
  denkmaeler: 'Nationaldenkmal',
  siegessaeule: 'Siegessäule (Berlin)',
  bauzeit: 'Nationaldenkmal',
  'kyffhaeuser-sage': 'Kyffhäuserdenkmal',
  vergleich: 'Nationaldenkmal',
  heute: 'Nationaldenkmal',
  stellenwert: 'Nationaldenkmal',
  sedantag: 'Sedantag',
  goldelse: 'Siegessäule (Berlin)',
  'denkmal-wirkung': 'Nationaldenkmal',
})

// ---------------------------------------------------------------------------
// 11. Deutsche Kolonien und Widerstand (Gym)
// ---------------------------------------------------------------------------
const KOLONIEN = ergTopic('deutsche-kolonien', 'Deutsche Kolonien', [
  [
    'gebiete',
    'Ab 1884 stellte das Kaiserreich Gebiete in Afrika, im Pazifik und in China unter seine Herrschaft. Die Menschen dort wurden nicht gefragt.',
    match(
      'Ordne jeder Kolonie ihren heutigen Raum zu.',
      [
        ['Deutsch-Südwestafrika', 'Namibia'],
        ['Deutsch-Ostafrika', 'Tansania, Ruanda und Burundi'],
        ['Kamerun und Togo', 'West- und Zentralafrika'],
        ['Kiautschou', 'Küste Chinas'],
      ],
      'Südamerika an den Anden',
      'Das Reich besaß Kolonien in Afrika, Asien und im Pazifik, aber keine in Südamerika.',
    ),
    'gebiete',
  ],
  [
    'maji',
    'In Deutsch-Ostafrika mussten Menschen Steuern zahlen und auf Feldern Baumwolle anbauen. Dabei blieben die eigenen Felder oft liegen.',
    cause(
      'Ordne Ursache und Folge zum Maji-Maji-Krieg zu.',
      [
        ['Kopfsteuer und Zwangsarbeit belasten die Menschen', 'Viele Gemeinschaften erheben sich 1905'],
        ['Die Kolonialtruppe brennt Dörfer und Felder nieder', 'Eine große Hungersnot folgt'],
        ['Zwangsanbau von Baumwolle', 'Die eigenen Felder werden vernachlässigt'],
        ['Die Truppen sind weit besser bewaffnet', 'Der Aufstand wird niedergeschlagen'],
      ],
      'Der Widerstand reagierte auf Ausbeutung. Die meisten Opfer starben durch Hunger.',
    ),
    'maji',
  ],
  [
    'widerstand-namen',
    'In Südwestafrika führten Anführer beider Gruppen Widerstand gegen die Kolonialmacht. Sie handelten mit eigenen Zielen und Entscheidungen.',
    classify(
      'Wer stand auf welcher Seite im Krieg in Deutsch-Südwestafrika ab 1904?',
      ['Widerstand', 'Kolonialmacht'],
      [
        ['Samuel Maharero', 0],
        ['Lothar von Trotha', 1],
        ['Hendrik Witbooi', 0],
        ['die deutsche Schutztruppe', 1],
        ['Herero', 0],
        ['Nama', 0],
      ],
      'Maharero und Witbooi führten Widerstand. Trotha befehligte die deutschen Truppen.',
    ),
    'herero',
  ],
  [
    'lager',
    'Nach den Kämpfen wurden viele Gefangene in Lagern festgehalten. Dort starben sehr viele an Zwangsarbeit, Krankheit und Hunger.',
    mc(
      'Warum gilt der Krieg gegen Herero und Nama als Völkermord?',
      'Die Vernichtung einer Gruppe wurde befohlen und durch Lager und Durst betrieben',
      [
        'Jeder Aufstand gegen eine Kolonialmacht gilt allein deshalb schon als Völkermord',
        'Die Kämpfe dauerten länger als ein Jahr und wurden in Afrika ausgetragen',
        'Mehrere europäische Kolonialmächte führten den Krieg gemeinsam gegen ein Volk',
      ],
      'Der Befehl von 1904, die Vertreibung in die Wüste und die Lager zielten auf die Vernichtung. Deutschland hat das Verbrechen 2021 als Völkermord aus heutiger Sicht benannt.',
    ),
    'herero',
  ],
  [
    'boxer',
    'Um 1900 erhob sich in China eine Bewegung gegen den wachsenden Einfluss fremder Mächte und gegen Missionare. Acht Staaten griffen militärisch ein.',
    mc(
      'Gegen wen richtete sich die Bewegung der „Boxer“ vor allem?',
      'Gegen den Einfluss fremder Mächte und christliche Mission',
      [
        'Gegen den Handel zwischen chinesischen Dörfern',
        'Gegen die eigenen Lehrer in den Kampfschulen',
        'Gegen Reisbauern, die neue Pflanzen anbauten',
      ],
      'Sie wandten sich gegen Fremdherrschaft. Auch Naturkatastrophen und Not trugen dazu bei.',
    ),
    'boxer',
  ],
  [
    'hunnenrede',
    'Kaiser Wilhelm II. verabschiedete im Juli 1900 Truppen nach China mit einer scharfen Rede in Bremerhaven.',
    quote(
      'Lies den Satz aus der Rede des Kaisers. Was verlangt er damit, und was ist daran zu kritisieren?',
      '„Gefangene werden nicht gemacht!“',
      'Wilhelm II., Rede in Bremerhaven, 27. Juli 1900 (eine der überlieferten Fassungen)',
      'Er fordert, keine Gefangenen zu nehmen, und verletzt damit Kriegsrecht',
      [
        'Er fordert, alle Gefangenen gut zu versorgen und zu schützen',
        'Er lehnt jeden Krieg gegen China und seine Bevölkerung ab',
        'Er bittet die Truppen, mit den Aufständischen zu verhandeln',
      ],
      'Der Satz ruft zu Gewalt ohne Gnade auf. Die Rede wurde als „Hunnenrede“ bekannt.',
    ),
    'boxer',
  ],
  [
    'boxerprotokoll',
    'Nach dem Sieg der acht Mächte musste China 1901 einen harten Vertrag unterschreiben. Er schränkte die Selbstbestimmung des Landes stark ein.',
    multi(
      'Was musste China im Boxerprotokoll von 1901 hinnehmen? Wähle alle passenden.',
      ['Hohe Geldzahlungen an die Mächte', 'Fremde Truppen in Peking', 'Bestrafung von Unterstützern der Boxer'],
      ['Übernahme Berlins durch China', 'Freier Rückzug aller fremden Truppen aus dem Land'],
      'Der Vertrag demütigte China und band es an die Mächte.',
    ),
    'boxer',
  ],
  [
    'zeitstrahl-kolonien',
    'Kolonialpolitik und Widerstand verteilen sich über mehrere Jahrzehnte. Sie begannen in den 1880er Jahren und endeten mit dem Ersten Weltkrieg.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der deutschen Kolonialgeschichte auf den Zeitstrahl von 1880 bis 1930.',
      axis: { min: 1880, max: 1930, step: 1, tickStep: 10 },
      events: [
        { label: 'Erste Schutzgebiete in Afrika', year: 1884, tolerance: 2 },
        { label: 'Boxerkrieg in China', year: 1900, tolerance: 1 },
        { label: 'Maji-Maji-Aufstand beginnt', year: 1905, tolerance: 1 },
        { label: 'Verlust der Kolonien', year: 1919, tolerance: 1 },
      ],
      solution: '1884 erste Schutzgebiete, 1900 Boxer, 1905 Maji-Maji, 1919 Verlust',
      explanation: 'Mit dem Versailler Vertrag von 1919 verlor Deutschland alle Kolonien.',
    }),
  ],
  [
    'begriff-schutzgebiet',
    'Die Reichsregierung benannte die Kolonien beschönigend. Der Name klang, als schütze man die Menschen dort.',
    text(
      'Wie nannte das Kaiserreich seine Kolonien offiziell, obwohl es die Menschen nicht schützte?',
      ['Schutzgebiete', 'Schutzgebiet', 'die Schutzgebiete', 'deutsche Schutzgebiete'],
      'Schutzgebiete',
      'Der Name verschleiert, dass es um Herrschaft und Ausbeutung ging.',
    ),
  ],
  [
    'verantwortung',
    'Seit 2015 verhandeln Deutschland und Namibia über die Folgen der Kolonialzeit. 2021 wurde ein Entwurf einer gemeinsamen Erklärung vorläufig unterzeichnet, der 2026 noch nicht in Kraft war.',
    source({
      mode: 'text',
      question: 'Vier erfundene Stimmen zur gemeinsamen Erklärung (Stand 2026). Wer begrüßt sie, wer kritisiert sie?',
      source: example('Stimmen zur Erklärung'),
      categories: ['Zustimmung', 'Kritik'],
      segments: [
        { text: 'Endlich benennt die Bundesregierung das Unrecht.', category: 'Zustimmung' },
        { text: 'Die betroffenen Nachkommen wurden nicht genug beteiligt.', category: 'Kritik' },
        { text: 'Gelder für den Aufbau sind ein Schritt nach vorn.', category: 'Zustimmung' },
        { text: 'Es fehlen echte Entschädigungen und eine klare Rechtsfolge.', category: 'Kritik' },
      ],
      solution: 'Zustimmung: Sätze 1 und 3; Kritik: Sätze 2 und 4',
      explanation: 'Über Anerkennung und Entschädigung wird weiter gestritten. Die Erklärung sieht Aufbauhilfe vor, aber keinen Rechtsanspruch.',
    }),
    'erklaerung',
  ],
  [
    'reparationen',
    'Entschädigungszahlungen für erlittenes Unrecht haben einen eigenen Namen. Im Streit um Namibia spielt er eine große Rolle.',
    text(
      'Wie nennt man Zahlungen, mit denen ein Staat einem anderen Unrecht oder Kriegsschäden entschädigen soll?',
      ['Reparationen', 'Reparation', 'Reparationszahlungen', 'Wiedergutmachung', 'Wiedergutmachungszahlungen'],
      'Reparationen',
      'Viele Nachkommen fordern Reparationen. Die Bundesregierung lehnt einen Rechtsanspruch ab.',
    ),
    'erklaerung',
  ],
  [
    'motive',
    'Befürworter der Kolonialpolitik nannten Gründe wie Rohstoffe und Absatzmärkte. Für die betroffenen Menschen bedeutete die Herrschaft dagegen Zwang und Verlust.',
    classify(
      'Ist das ein Motiv der Kolonialherren oder eine Folge für die Menschen vor Ort?',
      ['Motiv', 'Folge für Betroffene'],
      [
        ['Rohstoffe für die Industrie gewinnen', 0],
        ['Land und Vieh werden weggenommen', 1],
        ['Als Weltmacht Ansehen erlangen', 0],
        ['Zwang zu Arbeit und Steuern', 1],
        ['Neue Absatzmärkte erschließen', 0],
        ['Traditionelle Ordnungen werden zerstört', 1],
      ],
      'Die Herren wollten Gewinn und Ansehen. Die Folgen trugen die Menschen vor Ort.',
    ),
  ],
  [
    'umgang-heute',
    'Heute streitet man über Straßennamen, Museumsbestände und Erinnerung. Viele Sammlungen enthalten Dinge aus der Kolonialzeit.',
    multi(
      'Welche Schritte gehören zu einem verantwortungsvollen Umgang mit der Kolonialzeit? Wähle alle passenden.',
      ['Herkunft von Museumsstücken erforschen', 'Nachkommen der Betroffenen einbeziehen', 'Über das Unrecht sachlich aufklären'],
      ['Die Berichte der Betroffenen aus dem Unterricht streichen', 'Den Krieg als Abenteuergeschichte nacherzählen'],
      'Forschen, zuhören und aufklären sind Schritte. Verschweigen und Verherrlichen schaden.',
    ),
  ],
  [
    'sicht',
    'Koloniale Quellen stammen oft von den Herrschenden. Deshalb fragt man, wessen Stimme fehlt.',
    source({
      mode: 'evidence',
      question: 'Ein erfundener Bericht eines Kolonialbeamten. Markiere die Stellen, die die Sicht der Herrschenden verraten.',
      statement: 'Der Bericht stellt die Herrschaft als Wohltat dar.',
      source: example('Bericht aus einer Kolonie'),
      segments: [
        { text: 'Wir bringen diesen Menschen Ordnung und Fortschritt.', evidence: true },
        { text: 'Die Station liegt an einem Fluss.' },
        { text: 'Widerstand zeigt nur, wie nötig unsere Führung ist.', evidence: true },
        { text: 'Die Regenzeit begann im März.' },
      ],
      solution: 'Abschnitte 1 und 3',
      explanation: 'Der Schreiber rechtfertigt Herrschaft und deutet Widerstand um. Die Sicht der Betroffenen fehlt.',
    }),
  ],
  [
    'kiautschou',
    'Kiautschou lag an der Küste Chinas. Das Kaiserreich sicherte es sich 1897/98 als Pachtgebiet.',
    text(
      'Wie hieß die Hafenstadt im chinesischen Pachtgebiet Kiautschou, das das Kaiserreich 1897/98 übernahm?',
      ['Tsingtau', 'Tsingtao', 'Qingdao'],
      'Tsingtau',
      'China musste das Gebiet verpachten. So gewann das Reich einen Stützpunkt.',
    ),
  ],
], {
  maji: 'Maji-Maji-Aufstand',
  'widerstand-namen': 'Völkermord an den Herero und Nama',
  lager: 'Völkermord an den Herero und Nama',
  boxer: 'Boxeraufstand',
  hunnenrede: 'Hunnenrede',
  boxerprotokoll: 'Boxerprotokoll',
  verantwortung: ['Auswärtiges Amt: Deutschland und Namibia', 'https://www.auswaertiges-amt.de/de/service/laender/namibia-node/bilateral/208320'],
  reparationen: ['bpb: Reparationen für Kolonialverbrechen?', 'https://www.bpb.de/shop/zeitschriften/apuz/reparationen-2026/581855/reparationen-fuer-kolonialverbrechen/'],
  'umgang-heute': 'Deutsche Kolonien',
  kiautschou: 'Kiautschou',
})

// ---------------------------------------------------------------------------
// 12. Spuren des 19. Jahrhunderts heute (Gym)
// ---------------------------------------------------------------------------
const SPUREN = ergTopic('spuren-19-jahrhundert', 'Turnbewegung', [
  [
    'bgb',
    'Vor 1900 galten in Deutschland je nach Gebiet verschiedene Gesetze für Verträge, Familie und Eigentum. Ein einheitliches Gesetzbuch kam erst am Ende des Jahrhunderts.',
    text(
      'Welches Gesetzbuch, das 1900 in Kraft trat, regelt bis heute viele Verträge und Familienfragen? Nenne die Abkürzung oder den Namen.',
      ['BGB', 'Bürgerliches Gesetzbuch', 'das BGB', 'das Bürgerliche Gesetzbuch', 'Buergerliches Gesetzbuch'],
      'BGB (Bürgerliches Gesetzbuch)',
      'Das BGB wurde 1896 beschlossen, trat 1900 in Kraft und gilt in geänderter Form noch heute.',
    ),
    'bgb',
  ],
  [
    'sozialversicherung',
    'In den 1880er Jahren führte die Regierung Bismarck Versicherungen für Arbeiter ein. Sie wirken in Deutschland bis heute.',
    match(
      'Ordne jeder Versicherung das Jahr ihrer Einführung zu.',
      [
        ['Krankenversicherung', '1883'],
        ['Unfallversicherung', '1884'],
        ['Alters- und Invaliditätsversicherung', '1889'],
        ['Arbeitslosenversicherung', '1927'],
      ],
      '1949',
      'Drei Zweige entstanden unter Bismarck, die Arbeitslosenversicherung später in der Weimarer Republik.',
    ),
    'versicherung',
  ],
  [
    'turnen',
    'Friedrich Ludwig Jahn begann 1811 in Berlin öffentlich zu turnen. Daraus entstand eine große Vereinsbewegung mit politischen Zielen.',
    mc(
      'Was wollten viele Turnvereine des frühen 19. Jahrhunderts neben der körperlichen Ertüchtigung?',
      'Eine geeinte deutsche Nation',
      [
        'Die Rückkehr der römischen Kaiser',
        'Das Ende jeder Schulbildung',
        'Eine Herrschaft der Kirche über den Staat',
      ],
      'Die Turner verbanden Sport mit nationaler Gesinnung. Die Obrigkeit verbot das Turnen deshalb zeitweise.',
    ),
    'turnen',
  ],
  [
    'vereine',
    'Viele Vereinsformen, die wir heute kennen, entstanden im 19. Jahrhundert. Sie ließen Bürger selbstständig zusammenfinden.',
    multi(
      'Welche heutigen Gruppen haben Wurzeln im 19. Jahrhundert? Wähle alle passenden.',
      ['Turnvereine', 'die Sozialdemokratische Partei', 'das Rote Kreuz'],
      ['die Vereinten Nationen', 'die Europäische Union'],
      'Turnvereine, die SPD (über Vorläufer von 1863) und das Rote Kreuz stammen aus dem 19. Jahrhundert. UNO und EU sind jünger.',
    ),
  ],
  [
    'spd',
    'Die älteste Wurzel der SPD ist ein Arbeiterverein von 1863 in Leipzig. 1875 schloss er sich mit einer anderen Partei zusammen.',
    text(
      'Wie hieß der 1863 in Leipzig gegründete Arbeiterverein? Nenne die Abkürzung oder den Namen.',
      ['ADAV', 'Allgemeiner Deutscher Arbeiterverein', 'der ADAV', 'der Allgemeine Deutsche Arbeiterverein'],
      'ADAV (Allgemeiner Deutscher Arbeiterverein)',
      'Ferdinand Lassalle leitete ihn als erster Präsident.',
    ),
    'spd',
  ],
  [
    'hymne',
    'Ein Lied von 1841 erhielt später eine besondere Rolle. Heute ist nur eine seiner Strophen die Nationalhymne.',
    mc(
      'Welche Strophe des Deutschlandliedes ist heute die Nationalhymne?',
      'Nur die dritte Strophe',
      ['Nur die erste Strophe', 'Die erste und zweite Strophe', 'Alle drei Strophen zusammen'],
      'Nur die dritte Strophe mit Einigkeit, Recht und Freiheit ist Hymne.',
    ),
    'hymne',
  ],
  [
    'mode',
    'Auch Kleidung trägt Spuren des 19. Jahrhunderts. Eine robuste Hose wurde in Amerika erfunden und ist heute weltweit beliebt.',
    text(
      'Welche Hose mit Nieten ließen sich Jacob Davis und Levi Strauss 1873 patentieren? Nenne den heutigen Namen.',
      ['Jeans', 'die Jeans', 'Blue Jeans', 'Bluejeans', 'Nietenhose'],
      'Jeans',
      'Die Nieten machten die Hose haltbar. Aus Arbeitskleidung wurde Alltagsmode.',
    ),
  ],
  [
    'zeit-spuren',
    'Die Spuren des 19. Jahrhunderts entstanden zu ganz unterschiedlichen Zeiten. Manche sind politisch, andere gehören zum Alltag.',
    timeline({
      mode: 'place',
      question: 'Lege die Anfänge von heutigen Spuren des 19. Jahrhunderts auf den Zeitstrahl von 1800 bis 1910.',
      axis: { min: 1800, max: 1910, step: 1, tickStep: 20 },
      events: [
        { label: 'Jahn turnt öffentlich in Berlin', year: 1811, tolerance: 4 },
        { label: 'Das Deutschlandlied entsteht', year: 1841, tolerance: 4 },
        { label: 'Patent auf die Nietenhose', year: 1873, tolerance: 4 },
        { label: 'Das BGB tritt in Kraft', year: 1900, tolerance: 4 },
      ],
      solution: '1811 Turnen, 1841 Lied, 1873 Jeans, 1900 BGB',
      explanation: 'Alle vier liegen im 19. Jahrhundert oder an seinem Ende.',
    }),
  ],
  [
    'wirkungen',
    'Manche Ideen wirken bis heute weiter. Man kann Ursprung und heutige Form vergleichen.',
    cause(
      'Ordne jeder Entwicklung im 19. Jahrhundert ihre Wirkung bis heute zu.',
      [
        ['Sozialversicherungen werden eingeführt', 'Beschäftigte sind gegen Risiken abgesichert'],
        ['Ein einheitliches Gesetzbuch entsteht', 'Viele Verträge folgen gemeinsamen Regeln'],
        ['Turnvereine breiten sich aus', 'Vereinssport gehört zum Alltag'],
        ['Arbeiter organisieren sich', 'Parteien und Gewerkschaften vertreten Interessen'],
      ],
      'Viele Gewohnheiten haben eine längere Geschichte, als man denkt.',
    ),
  ],
  [
    'veraenderung',
    'Nicht alles aus dem 19. Jahrhundert lebt unverändert weiter. Manches wurde umgedeutet.',
    classify(
      'Hat sich die Sache seit dem 19. Jahrhundert gewandelt, oder ist sie noch gleich?',
      ['Gewandelt', 'Weitgehend geblieben'],
      [
        ['Turnen diente auch der militärischen Vorbereitung', 0],
        ['Menschen treffen sich in Vereinen', 1],
        ['Frauen durften lange nicht wählen', 0],
        ['Es gibt Versicherungen für Kranke', 1],
        ['Vom Deutschlandlied sang man alle Strophen', 0],
        ['Viele tragen robuste Nietenhosen', 1],
      ],
      'Vereine und Versicherungen blieben. Wahlrecht, Turnziele und Hymne wandelten sich.',
    ),
  ],
  [
    'ausstellung-lizenz',
    'Für eine digitale Ausstellung braucht man Bilder mit Erlaubnis. Alte Werke sind oft frei, neue Fotos davon nicht automatisch.',
    mc(
      'Du fotografierst ein Denkmal aus dem 19. Jahrhundert und stellst dein Foto online. Was gilt für die Rechte?',
      'Die Rechte am eigenen Foto liegen bei dir, das Werk selbst ist frei',
      [
        'Die Rechte liegen beim Kaiser, der das Denkmal einweihte',
        'Fremde Fotos darfst du immer ohne Angabe nutzen',
        'Das Denkmal ist geschützt, weil es noch steht',
      ],
      'Der Erbauer ist längst mehr als 70 Jahre tot. Dein Foto ist dein eigenes Werk; fremde Fotos haben eigene Rechte.',
    ),
    'lizenz',
  ],
  [
    'ausstellungsplan',
    'Eine digitale Ausstellung braucht eine klare Frage, Objekte, Texte und Angaben zur Herkunft. Alle Teile ergänzen sich.',
    match(
      'Ordne jedem Teil einer digitalen Ausstellung seine Aufgabe zu.',
      [
        ['Leitfrage', 'gibt der Ausstellung eine Richtung'],
        ['Exponat', 'zeigt ein Bild, Objekt oder Dokument'],
        ['Begleittext', 'erklärt den Zusammenhang kurz'],
        ['Nachweis', 'nennt Herkunft und Lizenz'],
      ],
      'sorgt für möglichst viel Werbung',
      'Jeder Teil hat eine eigene Funktion. Ohne Nachweis darf man viele Bilder nicht zeigen.',
    ),
  ],
  [
    'sprache-symbole',
    'Die Farben Schwarz, Rot und Gold wurden im 19. Jahrhundert zum Zeichen der Einheitsbewegung. Heute sind sie Staatsfarben.',
    quote(
      'Eine erfundene Stimme von 1848. Was bedeuten die Farben für die Sprecherin?',
      '„Wir tragen Schwarz, Rot und Gold, weil wir ein einiges Land mit Verfassung wollen.“',
      'erfundener Beispieltext',
      'Sie stehen für Einheit und Freiheit',
      ['Sie stehen für die Kolonien', 'Sie stehen für einen Sportverein', 'Sie stehen für den Papst'],
      'Die Farben wurden zum Zeichen der Freiheits- und Einheitsbewegung.',
    ),
  ],
  [
    'mein-ort',
    'Spuren kann man im eigenen Ort suchen. Straßennamen, Fabrikgebäude, Vereine oder Denkmäler geben Hinweise.',
    source({
      mode: 'evidence',
      question: 'Ein Schüler hat seine Stadt erkundet. Markiere die Funde, die auf das 19. Jahrhundert hinweisen.',
      statement: 'Diese Funde stammen aus dem 19. Jahrhundert.',
      source: example('Stadterkundung'),
      segments: [
        { text: 'Ein Turnverein feiert 2026 sein Gründungsjahr 1861.', evidence: true },
        { text: 'Eine Schule wurde 1975 neu gebaut.' },
        { text: 'An einer Fabrik steht die Jahreszahl 1888.', evidence: true },
        { text: 'Am Markt eröffnete 2020 ein Café.' },
      ],
      solution: 'Abschnitte 1 und 3',
      explanation: '1861 und 1888 liegen im 19. Jahrhundert, 1975 und 2020 nicht.',
    }),
  ],
  [
    'hoffmann',
    'Die Verse entstanden 1841 auf der Insel Helgoland. Die Melodie stammt von Joseph Haydn.',
    text(
      'Wer schrieb 1841 den Text des Deutschlandliedes? Nenne den Nachnamen.',
      ['Hoffmann von Fallersleben', 'Hoffmann', 'August Heinrich Hoffmann von Fallersleben', 'von Fallersleben', 'Fallersleben'],
      'Hoffmann von Fallersleben',
      'August Heinrich Hoffmann von Fallersleben dichtete das Lied auf Helgoland.',
    ),
  ],
], {
  bgb: 'Bürgerliches Gesetzbuch',
  sozialversicherung: 'Sozialversicherung (Deutschland)',
  vereine: 'Verein',
  spd: 'Allgemeiner Deutscher Arbeiterverein',
  hymne: 'Deutschlandlied',
  mode: 'Jeans',
  'zeit-spuren': '19. Jahrhundert',
  wirkungen: '19. Jahrhundert',
  veraenderung: '19. Jahrhundert',
  'ausstellung-lizenz': 'Panoramafreiheit',
  ausstellungsplan: 'Ausstellung',
  'sprache-symbole': 'Schwarz-Rot-Gold',
  'mein-ort': 'Lokalgeschichte',
  hoffmann: 'Deutschlandlied',
})

export const GESCHICHTE_ERG_NEUZEIT_TOPICS_TEIL2: readonly GeschichteErgTopic[] = [
  { id: 'ge-erg-region-praesentieren', title: 'Regionalgeschichte präsentieren', level: 'gym', generate: PRAESENTIEREN },
  { id: 'ge-erg-industrie-region', title: 'Industrie in Sachsen-Anhalt: Unternehmen und Erbe', level: 'hs', generate: INDUSTRIE },
  { id: 'ge-erg-sachtexte', title: 'Sachtexte prüfen und richtig zitieren', level: 'hs', generate: SACHTEXTE },
  { id: 'ge-erg-historienbild', title: 'Historienbilder und Nationaldenkmäler', level: 'gym', generate: HISTORIENBILD },
  { id: 'ge-erg-deutsche-kolonien', title: 'Deutsche Kolonien und Widerstand', level: 'gym', generate: KOLONIEN },
  { id: 'ge-erg-spuren-19-jahrhundert', title: 'Spuren des 19. Jahrhunderts heute', level: 'gym', generate: SPUREN },
]
