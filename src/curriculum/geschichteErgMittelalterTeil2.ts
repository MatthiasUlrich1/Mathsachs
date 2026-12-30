/**
 * Geschichte-Ergaenzungspool, Gruppe `mittelalter`, Teil 2: Stadtrechte, Staedte in Sachsen-Anhalt, Romanik,
 * Dreieckshandel, oekologischer Austausch, Seuchen und Medizin.
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-mittelalter.md.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import {
  cause,
  classify,
  cloze,
  example,
  map,
  match,
  mc,
  multi,
  sort,
  source,
  timeline,
  topic,
  wiki,
  word,
  type Beleg,
} from './geschichteErgMittelalterKit'

const ROMANIK_LSA: Beleg = ['Straße der Romanik (Sachsen-Anhalt)', 'https://strassederromanik.de/']
const HALBERSTADT: Beleg = ['Wikipedia: Halberstadt', 'https://de.wikipedia.org/wiki/Halberstadt']

// ---------------------------------------------------------------------------
// Stadtrechte, Bürger und Städtebünde
// ---------------------------------------------------------------------------
const STADTRECHTE = topic('stadtrechte', wiki('Freie und Reichsstädte'), [
  [
    'stadtluft',
    'Wer auf dem Land lebte, gehörte oft einem Grundherrn und durfte nicht einfach wegziehen. In die Stadt zu fliehen, war eine Chance.',
    mc(
      'Was bedeutete der Satz „Stadtluft macht frei“?',
      'Wer lange genug in der Stadt lebte, konnte nicht zurückgeholt werden',
      [
        'Wer die Luft in der Stadt atmete, wurde sofort für immer adlig',
        'In der Stadt gab es überhaupt keine Regeln und keine Abgaben',
        'Jeder Bauer durfte ohne Frist wieder in sein Dorf zurückkehren',
      ],
      'Nach der Regel „Stadtluft macht frei nach Jahr und Tag“ konnte der Herr einen Hörigen nicht mehr zurückfordern.',
    ),
  ],
  [
    'jahr-tag',
    'Der Satz von der Stadtluft galt nicht sofort. Es gab eine Frist, die ein Höriger in der Stadt bleiben musste.',
    word(
      'Vervollständige die alte Regel: „Stadtluft macht frei nach Jahr und …“',
      ['Tag', 'Tagen'],
      '„Jahr und Tag“ bedeutet: ungefähr ein Jahr und etwas mehr.',
    ),
  ],
  [
    'stadtherr',
    'Die meisten Städte hatten einen Stadtherrn, zum Beispiel einen Bischof oder Fürsten. Er verlangte Abgaben und wollte mitbestimmen.',
    cause(
      'Ursache und Wirkung beim Streit um die Stadt: Verbinde.',
      [
        ['Kaufleute werden durch Handel wohlhabend', 'Sie wollen selbst über die Stadt mitbestimmen'],
        ['Der Stadtherr verlangt hohe Abgaben', 'Die Bürger wehren sich gegen ihn'],
        ['Die Bürger siegen oder verhandeln', 'Ein Rat aus Bürgern regiert die Stadt'],
        ['Städte liegen an weiten Handelswegen', 'Sie schließen Bündnisse zum Schutz'],
      ],
      'Reichtum gab den Bürgern Mut. Im Kampf um die Stadtherrschaft entstanden Stadträte.',
    ),
  ],
  [
    'staedtearten',
    'Nicht jede Stadt stand gleich da. Es kam darauf an, wem sie gehorchen musste und wem sie sich anschloss.',
    match(
      'Welche Bezeichnung passt?',
      [
        ['Reichsstadt', 'untersteht direkt dem Kaiser'],
        ['Freie Stadt', 'hat sich weitgehend vom Bischof gelöst'],
        ['Hansestadt', 'gehört zum Bund handeltreibender Städte'],
        ['Landstadt', 'gehört einem Fürsten'],
      ],
      'wird nur von Bauern verwaltet',
      'Reichs-, freie und Hansestädte hatten besondere Rechte und Aufgaben.',
    ),
  ],
  [
    'koeln',
    'In Köln stritten die Bürger lange mit ihrem Erzbischof. 1288 kam es zu einer großen Schlacht.',
    sort(
      'Ordne die Schritte im Streit um Köln.',
      [
        'Der Erzbischof ist Herr der Stadt',
        'Die Bürger werden durch Handel reich und selbstbewusst',
        'Bürger kämpfen 1288 bei Worringen mit gegen den Erzbischof',
        'Die Stadt regiert sich weitgehend selbst',
      ],
      'Nach der Schlacht von Worringen war die Macht des Erzbischofs über die Stadt stark geschwächt.',
    ),
  ],
  [
    'magdeburg-recht',
    'Städte übernahmen das Recht einer anderen Stadt als Vorbild. Ein Recht aus dem Elberaum war besonders beliebt.',
    word(
      'Wie heißt das Recht, das viele Städte bis nach Osteuropa von einer Stadt an der Elbe übernahmen? (… Recht)',
      ['Magdeburger', 'Magdeburger Recht', 'Magdeburger Stadtrecht'],
      'Das Magdeburger Recht wurde 1188 in einer Urkunde festgehalten und weit übernommen.',
    ),
  ],
  [
    'rechte-buerger',
    'Stadtrechte sicherten den Bürgern Freiheiten. Nicht alle Bewohner hatten aber dieselben Rechte.',
    multi(
      'Welche zwei Rechte oder Pflichten konnten zu einem Stadtrecht gehören?',
      ['Einen Markt abhalten dürfen', 'Die Stadt gemeinsam verteidigen'],
      ['Den Kaiser selbst absetzen', 'Alle Dörfer im Land besitzen', 'Niemals Abgaben oder Steuern zahlen'],
      'Markt, Münze, Zoll und Selbstverwaltung waren typische Rechte, Wachdienst eine Pflicht.',
    ),
  ],
  [
    'wer-buerger',
    'In der Stadt lebten Menschen mit sehr unterschiedlicher Stellung. Nur ein Teil hatte das Bürgerrecht.',
    classify(
      'Bürgerrecht oder nicht? Ordne ein (nach der häufigen Regel).',
      ['hatte oft das Bürgerrecht', 'hatte es oft nicht'],
      [
        ['reicher Kaufmann', 0],
        ['Handwerksmeister mit Haus', 0],
        ['Tagelöhner ohne Besitz', 1],
        ['Magd im Haushalt', 1],
        ['Bettler', 1],
        ['Zunftmeister der Bäcker', 0],
      ],
      'Wer Besitz und einen eigenen Haushalt hatte, war eher Bürger. Arme und Dienstboten meist nicht.',
    ),
  ],
  [
    'staedtebund-grund',
    'Städte waren allein oft zu schwach gegen Fürsten und Räuber. Zusammen konnten sie mehr erreichen.',
    mc(
      'Warum schlossen Städte Bündnisse?',
      'Um Handelswege und ihre Freiheiten gemeinsam zu schützen',
      [
        'Um den Handel zwischen den Städten ganz zu verbieten',
        'Um sich freiwillig einem Fürsten völlig zu unterwerfen',
        'Um gemeinsam ein neues Königreich ohne Städte zu gründen',
      ],
      'Sicherheit und Freiheit waren die Ziele von Städtebünden wie dem Rheinischen oder Schwäbischen Bund.',
    ),
  ],
  [
    'buende',
    'Im Spätmittelalter gab es mehrere große Städtebünde. Manche waren erfolgreich, andere wurden besiegt.',
    match(
      'Städte und ihre Bündnisse: Was passt zusammen?',
      [
        ['Hanse', 'Verbund von Kaufleuten und Städten an Nord- und Ostsee'],
        ['Rheinischer Städtebund', '1254 auf Initiative von Mainz und Worms'],
        ['Schwäbischer Städtebund', '1376 unter Führung von Ulm gegründet'],
        ['Landfrieden von Eger', 'beendet 1389 den Städtekrieg'],
      ],
      'Bündnis der Bauern gegen die Städte',
      'Bünde sollten Frieden, Handel und Freiheiten schützen. Gegen Fürstenheere verloren sie teils.',
    ),
  ],
  [
    'karte-rhein',
    'Der Rheinische Städtebund wurde 1254 gegründet. Zwei Städte am Oberrhein gingen voran.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      question: 'Tippe die zwei Städte an, von denen der Rheinische Städtebund 1254 ausging.',
      places: ['mainz', 'worms', 'muenchen', 'dresden', 'wien', 'hamburg'],
      targets: ['mainz', 'worms'],
      solution: 'Mainz und Worms',
      explanation: 'Mainz und Worms ergriffen die Initiative. Viele weitere Städte schlossen sich an.',
    }),
  ],
  [
    'stadtansicht',
    'Alte Stadtpläne und Ansichten zeigen, wie man eine Stadt sehen wollte. Man erkennt Mauern, Tore und Türme.',
    source({
      mode: 'text',
      question: 'Beschreibung einer Stadtansicht: Was ist zu sehen, was ist Deutung?',
      source: example('Text zu einem alten Stadtplan', 1500),
      categories: ['Zu sehen', 'Deutung'],
      segments: [
        { text: 'Eine hohe Mauer mit Türmen umgibt die Häuser.', category: 'Zu sehen' },
        { text: 'Die Bürger fühlen sich sicher und stolz.', category: 'Deutung' },
        { text: 'In der Mitte steht eine große Kirche.', category: 'Zu sehen' },
        { text: 'Die Stadt ist die schönste im Reich.', category: 'Deutung' },
      ],
      solution: 'Zu sehen: Sätze 1 und 3; Deutung: Sätze 2 und 4',
      explanation: 'Mauern und Kirche sieht man. Gefühle und Rang sind Deutungen.',
    }),
  ],
  [
    'jahre',
    'Stadtrecht und Städtebünde entwickelten sich über viele Jahre. Die Reihenfolge ist wichtig.',
    timeline({
      mode: 'place',
      question: 'Städte und ihre Kämpfe: Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 1150, max: 1450, step: 1, tickStep: 50 },
      events: [
        { label: 'Magdeburger Recht in Urkunde', year: 1188, tolerance: 12 },
        { label: 'Rheinischer Städtebund', year: 1254, tolerance: 12 },
        { label: 'Schlacht von Worringen', year: 1288, tolerance: 12 },
        { label: 'Schwäbischer Städtebund', year: 1376, tolerance: 20 },
      ],
      solution: '1188, 1254, 1288, 1376',
      explanation: 'Zuerst das Stadtrecht, dann der erste große Bund, Worringen und zuletzt Schwaben.',
    }),
  ],
  [
    'luecke',
    'Die Bürger in der Stadt regelten vieles selbst. Ein Gremium beriet und entschied.',
    cloze(
      'Ergänze die Lücken.',
      'In vielen Städten regierte ein ___ aus Bürgern. Er trat oft im ___ zusammen.',
      [
        ['Rat', 'Stadtrat'],
        ['Rathaus', 'Rathause'],
      ],
      'Der Rat entschied über Markt, Sicherheit und Abgaben. Das Rathaus war sein Sitz.',
    ),
  ],
  [
    'ungleich',
    'Freiheit in der Stadt war nicht für alle gleich. Wer arm war, hatte wenig zu sagen.',
    mc(
      'Wer bestimmte in vielen Städten die Politik im Rat?',
      'vor allem wohlhabende Familien, oft Kaufleute',
      [
        'alle Einwohner, auch Kinder, mit gleicher Stimme',
        'ausschließlich die Bettler und Tagelöhner',
        'nur die Bauern aus den umliegenden Dörfern',
      ],
      'Oft besetzten reiche Familien den Rat. Manche Zünfte kämpften darum, mitreden zu dürfen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Mittelalterliche Städte in Sachsen-Anhalt (gym)
// ---------------------------------------------------------------------------
const STAEDTE_LSA = topic('staedte-sachsen-anhalt', HALBERSTADT, [
  [
    'roland-zeichen',
    'In mehreren Städten steht eine große Ritterfigur mit Schwert, meist am Rathaus oder am Markt. Sie soll etwas über die Stadt aussagen.',
    mc(
      'Wofür steht ein Roland auf dem Marktplatz?',
      'für Rechte und Freiheiten der Stadt und ihrer Bürger',
      [
        'für den Sieg eines Ritters in einem berühmten Turnier',
        'für die Grabstätte eines Königs, der dort beigesetzt ist',
        'für die Grenze zwischen zwei Bistümern in der Stadt',
      ],
      'Rolande gelten als Zeichen städtischer Freiheiten. In Halberstadt wird er mit Markt-, Münz- und Zollrechten verbunden.',
    ),
  ],
  [
    'roland-halberstadt',
    'Die Halberstädter Figur aus Sandstein von 1433 steht an der Westseite des Rathauses. Sie gehört zu den ältesten erhaltenen.',
    word(
      'Wie nennt man die steinerne Ritterfigur, die in Halberstadt am Rathaus steht?',
      ['Roland', 'Rolandfigur', 'der Roland'],
      'Man verbindet ihn mit den Markt-, Münz- und Zollrechten, die König Otto III. 989 dem Bischof von Halberstadt verlieh.',
    ),
  ],
  [
    'stendal-zeit',
    'In Stendal wurde eine steinerne Figur errichtet, nachdem die Bürger wichtige Rechte zurückgewonnen hatten. Rechte entstanden und wuchsen über viele Jahrhunderte.',
    timeline({
      mode: 'place',
      question: 'Rechte und Zeichen der Städte: Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 950, max: 1600, step: 1, tickStep: 100 },
      events: [
        { label: 'Halberstadt erhält Marktrecht', year: 989, tolerance: 25 },
        { label: 'Magdeburger Recht in Urkunde', year: 1188, tolerance: 25 },
        { label: 'Roland in Halberstadt', year: 1433, tolerance: 25 },
        { label: 'Roland in Stendal', year: 1525, tolerance: 25 },
      ],
      solution: '989, 1188, 1433, 1525',
      explanation: 'Zuerst Rechte, dann Stadtrecht, später die Rolande als sichtbare Zeichen.',
    }),
  ],
  [
    'kirchen',
    'Zum Bild einer mittelalterlichen Stadt gehören ihre Kirchen. Sie waren für das Zusammenleben wichtig.',
    cause(
      'Kirchen in der Stadt: Verbinde Ursache und Wirkung.',
      [
        ['Wohlhabende Bürger spenden Geld', 'Kirchen können groß und prächtig gebaut werden'],
        ['Die Kirchtürme ragen hoch auf', 'Reisende erkennen die Stadt schon von Weitem'],
        ['Die Glocken läuten', 'Die Bewohner erfahren Zeiten und Gefahren'],
        ['Die Stadt wächst stark', 'Es entstehen weitere Pfarrkirchen'],
      ],
      'Kirchen waren Orte des Glaubens und zeigten auch den Stolz und Reichtum einer Stadt.',
    ),
  ],
  [
    'hanse-altmark',
    'Acht Städte in der Altmark gehörten einst zur Hanse. Heute pflegen sie diese Geschichte.',
    multi(
      'Welche zwei dieser Städte waren Hansestädte in der Altmark?',
      ['Stendal', 'Salzwedel'],
      ['Naumburg', 'Merseburg', 'Wittenberg'],
      'Zu den altmärkischen Hansestädten zählen Stendal, Salzwedel, Tangermünde, Gardelegen, Seehausen, Werben, Osterburg und Havelberg.',
    ),
  ],
  [
    'karte-altmark',
    'Die Altmark liegt im Norden von Sachsen-Anhalt. Auf der Karte sind Städte verschiedener Landesteile markiert.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      question: 'Tippe die zwei Städte an, die in der Altmark im Norden liegen.',
      places: [
        { id: 'stendal', name: 'Stendal', lon: 11.86, lat: 52.6 },
        { id: 'salzwedel', name: 'Salzwedel', lon: 11.15, lat: 52.85 },
        { id: 'naumburg', name: 'Naumburg', lon: 11.81, lat: 51.15 },
        { id: 'quedlinburg', name: 'Quedlinburg', lon: 11.15, lat: 51.79 },
        { id: 'wittenberg2', name: 'Wittenberg', lon: 12.64, lat: 51.87 },
        { id: 'halle', name: 'Halle', lon: 11.97, lat: 51.48 },
      ],
      targets: ['stendal', 'salzwedel'],
      solution: 'Stendal und Salzwedel',
      explanation: 'Stendal und Salzwedel liegen nördlich von Magdeburg in der Altmark.',
    }),
  ],
  [
    'gebaeude-funktion',
    'Mittelalterliche Städte hatten typische Bauten, die man heute noch besichtigen kann. Jeder Bau hatte eine Aufgabe.',
    match(
      'Welches Bauwerk diente wozu?',
      [
        ['Rathaus', 'Sitz des Rates'],
        ['Stadttor', 'Kontrolle von Waren und Menschen'],
        ['Stadtmauer', 'Schutz vor Angreifern'],
        ['Stadtkirche', 'Ort für Gottesdienst und Gemeinschaft'],
      ],
      'Wohnort aller Bauern aus dem Umland',
      'Mauern, Tore, Rathaus und Kirchen prägten das Stadtbild.',
    ),
  ],
  [
    'spuren',
    'Überreste aus der Zeit zeigen, wie eine Stadt aussah. Man findet sie in vielen Altstädten.',
    classify(
      'Überrest aus der Zeit oder spätere Erzählung? Ordne ein.',
      ['Überrest (stammt aus der Zeit)', 'Darstellung (später erzählt)'],
      [
        ['ein Stadttor aus dem Spätmittelalter', 0],
        ['eine Urkunde über ein Marktrecht', 0],
        ['ein Stadtführer von heute', 1],
        ['ein Schulbuchtext über die Hanse', 1],
        ['ein mittelalterlicher Kirchenbau', 0],
        ['ein heutiger Roman über einen Kaufmann', 1],
      ],
      'Überreste sind damals entstanden. Darstellungen berichten später darüber.',
    ),
  ],
  [
    'sprichwort',
    'Manche Redensarten hängen mit dem Leben in der Stadt zusammen. Sie erinnern an alte Rechte und Regeln.',
    mc(
      'Welche Redensart drückt aus, dass Unfreie in der Stadt Freiheit gewinnen konnten?',
      'Stadtluft macht frei',
      ['Morgenstund hat Gold im Mund', 'Aller Anfang ist schwer', 'Lügen haben kurze Beine'],
      'Nach Jahr und Tag konnte ein Höriger in der Stadt nicht mehr zurückgefordert werden.',
    ),
  ],
  [
    'gruende-gruendung',
    'Städte entstanden nicht zufällig. Wichtig waren Nahrung, Schutz und eine gute Verbindung zu anderen Orten.',
    multi(
      'Welche zwei Lagen förderten das Entstehen einer Stadt?',
      ['ein Übergang über einen Fluss', 'eine Kreuzung wichtiger Handelswege'],
      ['eine Sumpffläche ohne Weg', 'ein Berggipfel ohne Wasser', 'ein Ort ohne Zugang von außen'],
      'Handel und Verkehr brauchen Wege und Wasser.',
    ),
  ],
  [
    'halberstadt-hanse',
    'Halberstadt ist nicht nur Bischofssitz gewesen. Die Stadt nahm auch am Fernhandel teil.',
    cause(
      'Ursache und Wirkung bei Städten: Verbinde.',
      [
        ['Die Stadt erhält Marktrecht', 'Händler kommen und kaufen ein'],
        ['Die Stadt tritt der Hanse bei', 'Ihr Fernhandel wird gestärkt'],
        ['Die Bürger gewinnen Rechte', 'Sie stellen ein Zeichen der Freiheit auf'],
        ['Ein Recht bewährt sich', 'Andere Städte übernehmen es'],
      ],
      'Rechte und Handel machten Städte stark. Auch Halberstadt gehörte im Mittelalter zur Hanse.',
    ),
  ],
  [
    'roland-quelle',
    'Forscher streiten teilweise, was Rolande genau bedeuteten. Belegt ist, dass Städte sie als Freiheitszeichen sahen.',
    source({
      mode: 'text',
      question: 'Ein Text über einen Roland: Was ist belegbar, was eine Vermutung?',
      source: example('Schild an einem Marktplatz', 2024),
      categories: ['Belegbare Angabe', 'Vermutung'],
      segments: [
        { text: 'Die Figur steht am Rathaus.', category: 'Belegbare Angabe' },
        { text: 'Wahrscheinlich sollte sie alle Feinde abschrecken.', category: 'Vermutung' },
        { text: 'Das Steinbild trägt ein Schwert.', category: 'Belegbare Angabe' },
        { text: 'Vielleicht stellte sie einen berühmten Bürger dar.', category: 'Vermutung' },
      ],
      solution: 'Belegbar: Sätze 1 und 3; Vermutung: Sätze 2 und 4',
      explanation: 'Wörter wie „wahrscheinlich“ und „vielleicht“ zeigen Vermutungen.',
    }),
  ],
  [
    'tangermuende',
    'Eine Stadt an der Elbe war im 14. Jahrhundert ein Sitz von Kaiser Karl IV. Ihr Rathaus ist berühmt.',
    word(
      'In welcher Stadt der Altmark an der Elbe hatte Kaiser Karl IV. eine Residenz?',
      ['Tangermünde', 'Tangermuende'],
      'Tangermünde war eine der altmärkischen Hansestädte und Residenz Karls IV.',
    ),
  ],
  [
    'tor-ordnen',
    'Wer heute durch eine Altstadt geht, kann Spuren aus dem Mittelalter in einer Reihenfolge entdecken. Überlege, was zuerst nötig war.',
    sort(
      'Bringe die Schritte einer Stadtentwicklung in eine Reihenfolge.',
      [
        'Eine Siedlung wächst neben Burg oder Kloster',
        'Die Siedlung erhält Marktrecht',
        'Die Bürger bauen Mauer und Rathaus',
        'Die Stadt gewinnt Rechte vom Stadtherrn und stellt Zeichen auf',
      ],
      'Erst die Siedlung, dann der Markt, dann Bauten und schließlich mehr Selbstständigkeit.',
    ),
  ],
  [
    'stendal-gruendung',
    'Manche Städte wuchsen langsam, andere wurden von einem Herrn gezielt gefördert. Stendal in der Altmark ist ein Beispiel aus der Zeit um 1160.',
    cloze(
      'Ergänze die Lücken zur Gründung Stendals.',
      'Um 1160 richtete Markgraf Albrecht der Bär in Stendal einen ___ ein. Die Siedlung erhielt das Stadtrecht nach dem Vorbild der Elbestadt ___.',
      [
        ['Markt', 'Marktplatz'],
        ['Magdeburg'],
      ],
      'Markt und Stadtrecht zogen Händler und Handwerker an.',
    ),
  ],
  [
    'pranger',
    'Städte hatten eigene Gerichte. Manche Strafen wurden vor aller Augen vollzogen und leben in unserer Sprache weiter.',
    mc(
      'Welche Redensart erinnert an eine öffentliche Strafe auf dem Marktplatz?',
      'jemanden an den Pranger stellen',
      ['den Nagel auf den Kopf treffen', 'ins Fettnäpfchen treten', 'die Katze im Sack kaufen'],
      'Am Pranger wurden Verurteilte öffentlich bloßgestellt. Er war ein Zeichen dafür, dass die Stadt richten durfte.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Straße der Romanik: Mittelalter in Sachsen-Anhalt
// ---------------------------------------------------------------------------
const ROMANIK = topic('romanik', ROMANIK_LSA, [
  [
    'was',
    'In Sachsen-Anhalt stehen viele Kirchen, Klöster und Burgen aus dem Mittelalter. Eine Ferienstraße verbindet sie.',
    mc(
      'Was ist die „Straße der Romanik“?',
      'Eine Ferienstraße zu Bauwerken aus dem Mittelalter',
      [
        'Ein alter Römerweg, den Legionen gepflastert haben',
        'Eine Autobahn mit nur einer Ausfahrt in Magdeburg',
        'Ein Museum, das alle Bauwerke an einem Ort zeigt',
      ],
      'Die Straße führt als Acht durch das Land mit Magdeburg als Ausgangspunkt. Sie hat über 1000 Kilometer.',
    ),
  ],
  [
    'burgen',
    'An der Straße der Romanik liegen nicht nur Kirchen. Auch Burgen wie die Neuenburg bei Freyburg und Burg Falkenstein im Harz gehören dazu.',
    multi(
      'Welche zwei Aufgaben hatten Burgen im Mittelalter?',
      ['Wohnsitz und Schutz für einen Herrn und seine Leute', 'Stützpunkt, um die Herrschaft über das Umland zu sichern'],
      ['Haus, in dem nur Mönche nach einer Ordensregel lebten', 'Marktplatz einer freien Stadt ohne Herrn', 'Hafen für die Handelsschiffe der Hanse'],
      'Burgen dienten zum Wohnen, zum Schutz und zur Herrschaft.',
    ),
  ],
  [
    'merkmale',
    'Romanische Bauten sind an bestimmten Formen zu erkennen. Sie wirken schwer und fest.',
    multi(
      'Welche zwei Merkmale sind typisch für die Romanik?',
      ['Rundbögen über Fenstern und Türen', 'dicke Mauern und kleine Fenster'],
      ['sehr hohe, spitze Bögen', 'dünne Wände mit riesigen bunten Fenstern', 'außen angebaute Strebebögen'],
      'Spitzbögen und große Fenster gehören eher zur späteren Gotik.',
    ),
  ],
  [
    'orte',
    'Entlang der Straße liegen ganz verschiedene Bauwerke. Manche sind Ruinen, andere werden genutzt.',
    match(
      'Welche Station passt?',
      [
        ['Naumburg', 'Dom mit berühmten Stifterfiguren'],
        ['Memleben', 'Sterbeort Ottos I., Klosterruine'],
        ['Jerichow', 'Klosterkirche aus Backstein an der Nordroute'],
        ['Gernrode', 'Stiftskirche, von Markgraf Gero gegründet'],
      ],
      'Dom mit Kuppel wie in Rom aus dem Barock',
      'Jede Station erzählt etwas über das Leben im Mittelalter.',
    ),
  ],
  [
    'karte',
    'Die Straße hat zwei Teile, die bei Magdeburg zusammentreffen. Der eine führt nach Norden, der andere nach Süden.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      question: 'Magdeburg liegt in der Mitte. Tippe die zwei Orte an, die zur Nordroute gehören.',
      places: [
        { id: 'salzwedel', name: 'Salzwedel', lon: 11.15, lat: 52.85 },
        { id: 'jerichow', name: 'Jerichow', lon: 12.02, lat: 52.5 },
        'magdeburg',
        { id: 'quedlinburg', name: 'Quedlinburg', lon: 11.15, lat: 51.79 },
        { id: 'naumburg', name: 'Naumburg', lon: 11.81, lat: 51.15 },
      ],
      targets: ['salzwedel', 'jerichow'],
      solution: 'Salzwedel und Jerichow',
      explanation: 'Die Nordroute führt nördlich von Magdeburg, die Südroute nach Süden.',
    }),
  ],
  [
    'alter',
    'Zwischen den romanischen Bauwerken und der Ferienstraße liegen Jahrhunderte. Die Route wurde erst vor gut 30 Jahren eingerichtet.',
    timeline({
      mode: 'place',
      question: 'Vom Bau zur Ferienstraße: Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 900, max: 2100, step: 1, tickStep: 200 },
      events: [
        { label: 'Stiftskirche Gernrode entsteht', year: 960, tolerance: 60 },
        { label: 'Naumburg: Stifterfiguren', year: 1250, tolerance: 60 },
        { label: 'Straße der Romanik eröffnet', year: 1993, tolerance: 30 },
      ],
      solution: 'um 960, um 1250, 1993',
      explanation: 'Die Bauwerke sind alt, die Ferienstraße ist jung: 1993 eröffnet.',
    }),
  ],
  [
    'welterbe',
    'Manche Bauwerke gelten als so wertvoll, dass die UNESCO sie in eine Liste aufnimmt. Der Naumburger Dom wurde 2018 eingetragen.',
    word(
      'Wie heißt die Liste besonders schützenswerter Stätten, in die der Naumburger Dom 2018 kam? (UNESCO-…)',
      ['Welterbe', 'UNESCO-Welterbe', 'Weltkulturerbe', 'Welterbeliste'],
      'Seit 2018 ist der Naumburger Dom UNESCO-Welterbe.',
    ),
  ],
  [
    'denkmalschutz',
    'Alte Bauten brauchen Pflege, sonst verfallen sie. Dafür gibt es Regeln und Geld vom Land.',
    cause(
      'Warum gibt es Denkmalschutz? Verbinde Ursache und Wirkung.',
      [
        ['Mauern und Dächer altern', 'Bauwerke müssen regelmäßig saniert werden'],
        ['Die Bauten sind Zeugnisse der Geschichte', 'Man darf sie nicht einfach abreißen'],
        ['Viele Besucher kommen', 'Orte und Gaststätten profitieren'],
        ['Menschen engagieren sich', 'Manche Kirchen werden vor dem Verfall gerettet'],
      ],
      'Denkmalschutz erhält Quellen aus Stein für spätere Generationen.',
    ),
  ],
  [
    'quelle-darstellung',
    'Geschichte entsteht aus Quellen und Darstellungen. Wer erzählt, wählt aus und deutet.',
    classify(
      'Quelle oder Darstellung? Ordne ein.',
      ['Quelle aus dem Mittelalter', 'Darstellung von heute'],
      [
        ['ein Kapitell an einer romanischen Säule', 0],
        ['eine Urkunde eines Bischofs', 0],
        ['ein Reiseführer zur Straße der Romanik', 1],
        ['ein Erklärvideo über ein Kloster', 1],
        ['eine Mauer einer alten Burg', 0],
        ['eine Infotafel vor einer Kirche', 1],
      ],
      'Quellen stammen aus der Zeit selbst, Darstellungen erzählen später darüber.',
    ),
  ],
  [
    'konstrukt',
    'Eine Geschichtserzählung ist nie ein Abbild der Vergangenheit. Sie wird aus Spuren zusammengesetzt.',
    mc(
      'Warum können zwei Erzählungen über dasselbe Kloster verschieden sein?',
      'Die Autoren wählen verschiedene Quellen aus und deuten sie anders',
      [
        'Weil eines der Klöster in Wahrheit gar nicht existiert hat',
        'Weil Quellen immer gleich sind und nie gedeutet werden',
        'Weil nur die ältere Erzählung richtig sein kann',
      ],
      'Geschichte ist ein Konstrukt aus Quellen. Darum prüft man, wie jemand erzählt.',
    ),
  ],
  [
    'ortsnamen',
    'Viele Ortsnamen sind alt und erzählen von der Siedlungszeit. Endungen geben Hinweise, sind aber kein sicherer Beweis.',
    match(
      'Was kann eine Ortsnamen-Endung andeuten?',
      [
        ['-rode', 'Rodung, also Wald wurde gefällt'],
        ['-itz', 'oft slawischer Ursprung'],
        ['-burg', 'Ort bei einer befestigten Anlage'],
        ['-furt', 'flache Stelle zum Durchqueren eines Flusses'],
      ],
      'Ort am Meer mit Leuchtturm',
      'Ortsnamen liefern Hinweise. Forscher prüfen sie mit anderen Quellen.',
    ),
  ],
  [
    'historisierend',
    'Manche Feste spielen Mittelalter nach und wirken auf den ersten Blick sehr alt. Organisiert werden sie aber von Menschen unserer Zeit.',
    source({
      mode: 'text',
      question: 'Eine Anzeige für einen Mittelaltermarkt: Was ist heutige Zutat, was könnte ins Mittelalter gehören?',
      source: example('Anzeige für ein Fest an einem Kloster', 2025),
      categories: ['Heutige Zutat', 'Passt ins Mittelalter'],
      segments: [
        { text: 'Ein Parkplatz mit Ladesäulen steht bereit.', category: 'Heutige Zutat' },
        { text: 'Eine Schmiedin zeigt ihr Handwerk am Amboss.', category: 'Passt ins Mittelalter' },
        { text: 'Die Karten gibt es online zu kaufen.', category: 'Heutige Zutat' },
        { text: 'Mönche singen Lieder in der Kirche.', category: 'Passt ins Mittelalter' },
      ],
      solution: 'Heute: Sätze 1 und 3; Mittelalter: Sätze 2 und 4',
      explanation: 'Ein Fest ist eine Darstellung. Es mischt Vergangenes und Heutiges.',
    }),
  ],
  [
    'darstellen',
    'Wer Geschichte für andere zeigt, soll ehrlich sein. Bekanntes und Vermutetes müssen getrennt bleiben.',
    sort(
      'Du planst ein Plakat über eine Klosterruine. Bringe die Schritte in eine sinnvolle Reihenfolge.',
      [
        'Eine Frage an den Ort stellen',
        'Quellen und Fachtexte sammeln',
        'Belegtes und Vermutetes unterscheiden',
        'Das Plakat mit Quellenangaben gestalten',
      ],
      'Erst fragen, dann sammeln, prüfen und darstellen.',
    ),
  ],
  [
    'nutzen',
    'Viele Klöster und Burgen haben ihre Aufgabe verändert. Manche sind heute Museum, andere Kirche oder Gaststätte.',
    cloze(
      'Ergänze die Lücken.',
      'Der Ausgangspunkt der Straße der Romanik ist ___. Von dort führen eine Nordroute und eine ___route durch das Land.',
      [['Magdeburg'], ['Süd', 'Sued', 'Südroute']],
      'Magdeburg ist der gemeinsame Ausgangspunkt beider Teile.',
    ),
  ],
  [
    'ueberrest',
    'Überreste eines Klosters verraten viel über das Leben. Ein Steinfundament ist kein Bericht, aber eine Spur.',
    mc(
      'Was lässt sich aus Grundmauern eines Klosters am ehesten erschließen?',
      'wie groß und wie die Räume angeordnet waren',
      [
        'was die Mönche jeden Tag gedacht haben',
        'wie die Stimme eines Abtes geklungen hat',
        'wie viele Briefe der Kaiser geschrieben hat',
      ],
      'Sachquellen zeigen Bauweise und Nutzung. Gedanken brauchen Schriftquellen.',
    ),
  ],
  [
    'flurnamen',
    'Nicht nur Orte haben Namen. Auch einzelne Felder, Wiesen und Waldstücke wurden benannt, das nennt man Flurnamen.',
    match(
      'Was kann ein solcher Flurname verraten? Verbinde.',
      [
        ['Bischofswiese', 'Das Land gehörte wohl einmal der Kirche'],
        ['Steinacker', 'Der Boden ist voller Steine'],
        ['Weinberg', 'Hier wurden früher wohl Reben angebaut'],
        ['Teichfeld', 'In der Nähe gab es ein stehendes Gewässer'],
      ],
      'Hier stand ein Flughafen',
      'Flurnamen geben Hinweise auf Boden, Nutzung und Besitz. Man prüft sie mit weiteren Quellen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Dreieckshandel und Sklaverei
// ---------------------------------------------------------------------------
const SKLAVENHANDEL = topic('sklavenhandel', wiki('Atlantischer Sklavenhandel'), [
  [
    'karte-route',
    'Schiffe verbanden drei Kontinente über den Atlantik. Das Dreieck ist ein vereinfachtes Modell.',
    map({
      mode: 'route',
      map: 'welt',
      question: 'Lege den Weg eines Sklavenschiffs: zuerst Europa, dann Westafrika, dann die Karibik.',
      places: [
        { id: 'liverpool', name: 'Liverpool', lon: -2.99, lat: 53.41 },
        { id: 'elmina', name: 'Elmina', lon: -1.35, lat: 5.08 },
        { id: 'jamaika', name: 'Jamaika', lon: -77, lat: 18 },
        { id: 'kalkutta', name: 'Kalkutta', lon: 88.36, lat: 22.57 },
      ],
      route: ['liverpool', 'elmina', 'jamaika'],
      solution: 'Liverpool, Elmina, Jamaika',
      explanation: 'Waren gingen nach Afrika, verschleppte Menschen nach Amerika, Plantagenprodukte nach Europa.',
    }),
  ],
  [
    'waren',
    'Auf jeder Strecke des Dreiecks wurde etwas anderes transportiert. Menschen wurden dabei wie Ware behandelt.',
    match(
      'Dreieckshandel: Was gehört wohin? Ordne zu.',
      [
        ['Europa nach Westafrika', 'Metallwaren, Stoffe und Gewehre'],
        ['Westafrika nach Amerika', 'verschleppte Menschen'],
        ['Amerika nach Europa', 'Zucker, Tabak und Baumwolle'],
        ['Plantage in der Karibik', 'Zwangsarbeit auf Feldern'],
      ],
      'Eis aus dem Nordmeer',
      'Die Gewinne flossen vor allem nach Europa und an Plantagenbesitzer.',
    ),
  ],
  [
    'mittelpassage',
    'Die Überfahrt von Afrika nach Amerika dauerte Wochen. Viele Menschen überlebten sie nicht.',
    mc(
      'Was war die „Mittelpassage“?',
      'die Überfahrt der Versklavten über den Atlantik',
      [
        'ein Handelsweg durch die Sahara nach Norden',
        'die Fahrt der Siedler von Europa nach Indien',
        'die Rückfahrt der Schiffe mit Zucker nach Europa',
      ],
      'Auf engen Schiffen litten die Menschen unter Krankheit, Hunger und Gewalt.',
    ),
  ],
  [
    'ausmass',
    'Über mehrere Jahrhunderte wurden sehr viele Menschen aus Afrika verschleppt. Forscher schätzen ihre Zahl, denn viele Unterlagen fehlen.',
    source({
      mode: 'evidence',
      question: 'Markiere den Satz, der zeigt, dass die Zahl der Verschleppten nur geschätzt ist.',
      statement: 'Die Zahl ist nicht genau bekannt.',
      source: example('Erklärtext zur Forschung', 2025),
      segments: [
        { text: 'Menschen wurden aus Afrika gewaltsam verschleppt.' },
        { text: 'Heute rechnet man grob mit 12 bis 14 Millionen.', evidence: true },
        { text: 'Sie mussten auf Plantagen arbeiten.' },
        { text: 'Viele Familien wurden auseinandergerissen.' },
      ],
      solution: 'Satz 2',
      explanation: 'Wörter wie „rechnet man grob mit“ zeigen: Es ist eine Schätzung. Hinter der Zahl stehen einzelne Menschen.',
    }),
  ],
  [
    'widerstand',
    'Versklavte Menschen wehrten sich auf vielen Wegen, von der Flucht bis zum Aufstand. Sie waren nicht nur Opfer.',
    multi(
      'Welche zwei Beispiele zeigen Widerstand gegen die Sklaverei?',
      ['Geflohene bilden auf Jamaika eigene Gemeinschaften', 'Versklavte auf Haiti erheben sich 1791'],
      ['Europäische Reeder erhöhen die Zahl der Schiffe', 'Plantagenbesitzer kaufen mehr Land', 'Händler verkaufen mehr Zucker'],
      'Flucht und Aufstand bedrohten das System. Haiti wurde 1804 unabhängig.',
    ),
  ],
  [
    'haiti',
    'In der französischen Kolonie auf Hispaniola erhoben sich Versklavte. Daraus wurde ein eigener Staat.',
    sort(
      'Ordne die Ereignisse rund um Haiti.',
      [
        'Versklavte arbeiten auf Plantagen der französischen Kolonie',
        'Die Versklavten beginnen 1791 einen Aufstand',
        'Toussaint Louverture führt den Kampf an',
        'Haiti erklärt 1804 seine Unabhängigkeit',
      ],
      'Aus dem Aufstand wurde ein unabhängiger Staat, den frühere Versklavte gründeten.',
    ),
  ],
  [
    'rechtfertigung',
    'Europäische Mächte suchten Gründe, um Herrschaft und Unfreiheit zu rechtfertigen. Ein Streit in Valladolid zeigt das.',
    classify(
      'Valladolid 1550: Wer vertrat welche Position?',
      ['Juan Ginés de Sepúlveda', 'Bartolomé de Las Casas'],
      [
        ['Krieg gegen die Ureinwohner sei erlaubt', 0],
        ['Die Ureinwohner seien vernünftige, freie Menschen', 1],
        ['Glaube solle durch Überzeugung kommen', 1],
        ['Spanische Herrschaft über sie sei gerecht', 0],
        ['Alle Menschen seien nach Gottes Bild geschaffen', 1],
        ['Die Ureinwohner seien als Unterworfene zu behandeln', 0],
      ],
      'Sepúlveda rechtfertigte die Eroberung, Las Casas widersprach. Ein klares Urteil gab es nicht.',
    ),
  ],
  [
    'quelle-perspektive',
    'Wer über Sklaverei schreibt, hat oft ein Interesse. Händler, Besitzer und Versklavte sahen dasselbe ganz anders.',
    source({
      mode: 'text',
      question: 'Wer spricht? Ordne die erfundenen Aussagen ihren Sichtweisen zu.',
      source: example('Stimmen aus der Kolonialzeit', 1750),
      categories: ['Sicht der Versklavten', 'Sicht der Plantagenbesitzer'],
      segments: [
        { text: 'Man hat mich von meiner Familie fortgerissen.', category: 'Sicht der Versklavten' },
        { text: 'Ohne diese Arbeiter bringt mein Zucker keinen Gewinn.', category: 'Sicht der Plantagenbesitzer' },
        { text: 'Wir arbeiten unter Peitschenhieben und dürfen nicht fort.', category: 'Sicht der Versklavten' },
        { text: 'Die Gesetze erlauben mir, sie zu besitzen.', category: 'Sicht der Plantagenbesitzer' },
      ],
      solution: 'Versklavte: Sätze 1 und 3; Besitzer: Sätze 2 und 4',
      explanation: 'Mehrere Sichtweisen helfen, Unrecht und Interessen zu erkennen.',
    }),
  ],
  [
    'ende',
    'Gegen Ende des 18. Jahrhunderts wuchs die Bewegung gegen den Sklavenhandel. Verbote kamen nur schrittweise.',
    timeline({
      mode: 'place',
      question: 'Streit und Verbot: Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1500, max: 1850, step: 1, tickStep: 50 },
      events: [
        { label: 'Valladolid: Streit um Rechte', year: 1550, tolerance: 15 },
        { label: 'Aufstand auf Haiti beginnt', year: 1791, tolerance: 6 },
        { label: 'Britisches Verbot des Handels', year: 1807, tolerance: 6 },
      ],
      solution: '1550, 1791, 1807',
      explanation: 'Erst viel später als die ersten Debatten kamen Verbote.',
    }),
  ],
  [
    'verbot-begriff',
    'Ein Land verbot 1807 den eigenen Handel mit Versklavten. Die Sklaverei selbst blieb dort zunächst bestehen.',
    mc(
      'Was verbot das britische Gesetz von 1807?',
      'den Handel mit versklavten Menschen',
      [
        'den Anbau von Zucker auf allen Inseln',
        'jede Schifffahrt zwischen Europa und Amerika',
        'die Unabhängigkeit aller früheren Kolonien',
      ],
      'Verboten war zunächst nur der Handel. Versklavte Menschen blieben noch lange unfrei.',
    ),
  ],
  [
    'gewinner',
    'Der Handel brachte manchen großen Reichtum. Andere verloren Familie, Freiheit und Heimat.',
    cause(
      'Wer gewinnt, wer verliert? Verbinde Ursache und Wirkung.',
      [
        ['Plantagen brauchen viele Arbeiter', 'Immer mehr Menschen werden verschleppt'],
        ['Händler verdienen am Verkauf', 'Sie rüsten weitere Schiffe aus'],
        ['Europa kauft Zucker und Tabak', 'Plantagen in Amerika werden ausgebaut'],
        ['Afrikanische Regionen verlieren Menschen', 'Familien und Gesellschaften werden geschwächt'],
      ],
      'Nachfrage, Gewinn und Gewalt hingen eng zusammen.',
    ),
  ],
  [
    'afrika-ausblick',
    'Nach dem Sklavenhandel teilten europäische Staaten Afrika weiter unter sich auf. Die Berliner Konferenz von 1884 und 1885 spielte dabei eine Rolle.',
    mc(
      'Was gilt für die Berliner Afrika-Konferenz 1884/85?',
      'Über Afrika wurde ohne Vertreter Afrikas verhandelt',
      [
        'Afrikanische Staaten leiteten die Konferenz selbst',
        'Alle Kolonien wurden sofort unabhängig erklärt',
        'Europa verzichtete für immer auf Gebiete in Afrika',
      ],
      'Europäische Mächte regelten ihre Ansprüche. Die Menschen in Afrika wurden nicht gefragt.',
    ),
  ],
  [
    'luecke',
    'Drei Kontinente waren durch den Handel verbunden. Jede Strecke hatte ihre eigene Fracht.',
    cloze(
      'Ergänze die Lücken.',
      'Den Handel zwischen Europa, Afrika und Amerika nennt man ___handel. Die Arbeit auf den ___ erzwang man von versklavten Menschen.',
      [['Dreiecks', 'Dreieck'], ['Plantagen', 'Plantage']],
      'Der Dreieckshandel ist ein vereinfachtes Bild, viele Fahrten verliefen anders.',
    ),
  ],
  [
    'modell',
    'Historiker nennen das Dreieck ein Modell. Modelle vereinfachen, um Zusammenhänge zu zeigen.',
    source({
      mode: 'evidence',
      question: 'Markiere den Satz, der zeigt, warum das Dreieck nur ein vereinfachtes Modell ist.',
      statement: 'Nicht jede Fahrt folgte dem Dreieck.',
      source: example('Erklärtext zum Handel', 2025),
      segments: [
        { text: 'Schiffe verbanden Europa, Afrika und Amerika.' },
        { text: 'Viele Fahrten gingen nur zwischen zwei Gebieten hin und her.', evidence: true },
        { text: 'Versklavte Menschen wurden nach Amerika verschleppt.' },
        { text: 'Zucker und Tabak gelangten nach Europa.' },
      ],
      solution: 'Satz 2',
      explanation: 'Das Modell zeigt die Grundrichtungen. Die Wirklichkeit war vielfältiger.',
    }),
  ],
  [
    'sprache',
    'Wörter prägen, wie wir Menschen sehen. Manche Begriffe zeigen, dass Unfreiheit etwas ist, das Menschen anderen antun.',
    word(
      'Wie nennt man Menschen, die zum Besitz anderer gemacht und zur Arbeit gezwungen wurden? (ein Wort)',
      ['Versklavte', 'Versklavten', 'versklavte Menschen', 'Sklaven'],
      '„Versklavte“ macht deutlich: Jemand wurde dazu gemacht.',
    ),
  ],
  [
    'plantagen-umwelt',
    'Auf vielen Karibikinseln entstanden große Zuckerrohrfelder. Das veränderte nicht nur das Leben der Menschen, sondern auch die Natur.',
    cause(
      'Folgen der Plantagen für die Natur: Verbinde Ursache und Wirkung.',
      [
        ['Die Plantagen brauchen freie Flächen', 'Große Wälder werden gerodet'],
        ['Auf den Feldern wächst immer nur Zuckerrohr', 'Der Boden verliert an Fruchtbarkeit'],
        ['Baumwurzeln halten die Erde nicht mehr fest', 'Regen kann den Boden leichter wegspülen'],
        ['Zum Zuckerkochen wird viel Feuer gebraucht', 'Zusätzlich wird Brennholz geschlagen'],
      ],
      'Manche dieser Schäden an Wald und Boden sind bis heute zu sehen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Ökologischer Austausch
// ---------------------------------------------------------------------------
const OEKOLOGIE = topic('oekologie-austausch', wiki('Columbian Exchange'), [
  [
    'richtung',
    'Nach 1492 gelangten Pflanzen, Tiere und Krankheiten über den Ozean. Der Weg führte in beide Richtungen.',
    classify(
      'Woher kam es ursprünglich? Ordne ein.',
      ['Aus Amerika nach Europa', 'Aus Europa nach Amerika'],
      [
        ['Kartoffel', 0],
        ['Mais', 0],
        ['Tomate', 0],
        ['Pferd', 1],
        ['Rind', 1],
        ['Weizen', 1],
      ],
      'Kartoffel, Mais und Tomate kamen aus Amerika. Pferd, Rind und Weizen brachten die Europäer dorthin.',
    ),
  ],
  [
    'begriff',
    'Historiker haben für diesen Austausch einen eigenen Namen. Er erinnert an den Seefahrer, der 1492 nach Amerika kam.',
    word(
      'Wie nennt man den Austausch von Pflanzen, Tieren und Krankheiten nach 1492? („… Austausch“, nach einem Seefahrer)',
      ['Kolumbianischer', 'Kolumbianischer Austausch', 'Columbian Exchange', 'Kolumbus-Austausch', 'Columbus'],
      'Man spricht vom kolumbianischen Austausch, nach Christoph Kolumbus.',
    ),
  ],
  [
    'krankheiten',
    'Die Menschen in Amerika kannten manche Krankheiten nicht. Ihr Körper hatte keine Abwehr gegen sie.',
    cause(
      'Ursache und Wirkung: Verbinde.',
      [
        ['Eroberer bringen Pocken mit', 'Viele Menschen in Amerika sterben'],
        ['Die Bevölkerung Amerikas schrumpft stark', 'Die Eroberer haben leichteres Spiel'],
        ['Europäer lassen Rinder weiden', 'Wildtiere und Felder werden verdrängt'],
        ['Kartoffeln gedeihen in Europa gut', 'Mehr Menschen können ernährt werden'],
      ],
      'Der Austausch half manchen und schadete anderen schwer.',
    ),
  ],
  [
    'prairie',
    'Ein Tier aus Europa veränderte das Leben vieler Menschen in den Ebenen Nordamerikas. Sie nutzten es für die Jagd.',
    mc(
      'Welches Tier veränderte das Leben vieler Völker in den Ebenen Nordamerikas stark?',
      'das Pferd',
      ['das Schaf', 'das Schwein', 'die Ziege'],
      'Mit Pferden jagten manche Völker Bisons zu Pferd und zogen weiter umher.',
    ),
  ],
  [
    'pflanzen-zuordnen',
    'Viele Lebensmittel, die du heute kennst, hatten ganz andere Heimatländer. Manche kamen erst nach 1492 nach Europa.',
    match(
      'Was stimmt zu welcher Pflanze?',
      [
        ['Kartoffel', 'aus Amerika, später Grundnahrung in Europa'],
        ['Mais', 'aus Amerika, heute weltweit angebaut'],
        ['Zuckerrohr', 'nach Amerika gebracht, auf Plantagen angebaut'],
        ['Weizen', 'aus Europa in die Neue Welt gebracht'],
      ],
      'aus Australien nach Europa gebracht',
      'Der Austausch veränderte Ernährung und Landwirtschaft weltweit.',
    ),
  ],
  [
    'kartoffel',
    'In Irland hing später ein großer Teil der Ernährung von einer einzigen Knolle ab. Das hatte Folgen, wenn die Ernte ausfiel.',
    mc(
      'Welche Pflanze wurde im 18. Jahrhundert in Irland besonders wichtig?',
      'die Kartoffel',
      ['die Banane', 'die Kakaobohne', 'die Baumwolle'],
      'Die Kartoffel wuchs gut und ernährte viele Menschen.',
    ),
  ],
  [
    'karten',
    'Historische Karten stammen aus der Vergangenheit. Geschichtskarten werden heute gemacht, um Vergangenes zu zeigen.',
    classify(
      'Historische Karte oder Geschichtskarte?',
      ['Historische Karte (damals gezeichnet)', 'Geschichtskarte (heute gemacht)'],
      [
        ['Weltkarte von Waldseemüller, 1507', 0],
        ['Schulbuchkarte mit Entdeckungsrouten', 1],
        ['Seekarte, die ein Kapitän 1500 benutzte', 0],
        ['Online-Karte mit Zeitleiste zur Kolonialzeit', 1],
        ['Stadtplan, gezeichnet im 16. Jahrhundert', 0],
        ['Karte im Atlas mit Pfeilen zum Austausch', 1],
      ],
      'Die historische Karte zeigt das damalige Wissen. Die Geschichtskarte erklärt die Vergangenheit von heute aus.',
    ),
  ],
  [
    'america',
    'Auf einer großen Weltkarte von 1507 tauchte erstmals ein neuer Name für den neuen Kontinent auf. Er ehrt einen anderen Seefahrer.',
    word(
      'Wie heißt der neue Kontinent auf der Waldseemüller-Karte von 1507?',
      ['Amerika', 'America'],
      'Die Karte nennt ihn „America“, nach dem Seefahrer Amerigo Vespucci.',
    ),
  ],
  [
    'kolumbus-bild',
    'Filme, Denkmäler und Bücher zeigen Kolumbus oft als mutigen Entdecker. Die Folgen für die Menschen dort fehlen häufig.',
    source({
      mode: 'text',
      question: 'Ein Werbetext für einen Film über Kolumbus: Was ist Verherrlichung, was nüchterne Angabe?',
      source: example('Filmankündigung', 2024),
      categories: ['Verherrlichung', 'Nüchterne Angabe'],
      segments: [
        { text: 'Der Held, der die Welt befreite!', category: 'Verherrlichung' },
        { text: 'Kolumbus erreichte 1492 eine Insel der Karibik.', category: 'Nüchterne Angabe' },
        { text: 'Sein Mut kannte keine Grenzen!', category: 'Verherrlichung' },
        { text: 'Auf der Insel lebten bereits Menschen.', category: 'Nüchterne Angabe' },
      ],
      solution: 'Verherrlichung: Sätze 1 und 3; Angaben: Sätze 2 und 4',
      explanation: 'Werbung stellt Figuren oft als Helden dar und blendet Folgen aus.',
    }),
  ],
  [
    'kolumbus-irrtum',
    'Kolumbus suchte einen Weg nach Asien. Was er erreicht hatte, verstand er nicht richtig.',
    mc(
      'Wohin glaubte Kolumbus 1492 gelangt zu sein?',
      'in die Nähe von Asien',
      ['an die Westküste Afrikas', 'zu einer Insel kurz vor Europa', 'zu einem ganz neuen, unbekannten Kontinent'],
      'Er hielt das Land für Teil Asiens. Den Kontinent Amerika kannten die Europäer noch nicht.',
    ),
  ],
  [
    'entdeckung-wort',
    'Ob man von „Entdeckung“ spricht, hängt vom Standpunkt ab. Für die Bewohner war das Land längst bekannt.',
    mc(
      'Warum ist das Wort „Entdeckung“ für 1492 umstritten?',
      'In Amerika lebten schon lange Menschen, die ihr Land kannten',
      [
        'Kolumbus kam in Wahrheit erst hundert Jahre später dort an',
        'Die Europäer kannten Amerika schon seit der Antike genau',
        'Die Menschen in Amerika hatten Kolumbus selbst eingeladen',
      ],
      'Die Sicht der Europäer und die der Einheimischen unterscheiden sich.',
    ),
  ],
  [
    'folgen-zeit',
    'Die Folgen traten nicht alle auf einmal ein. Manche dauerten Jahrzehnte, andere wirken bis heute.',
    sort(
      'Ordne die Schritte des Austauschs.',
      [
        'Kolumbus erreicht 1492 die Karibik',
        'Europäer bringen Tiere und Krankheiten mit',
        'Viele Menschen in Amerika sterben an Seuchen',
        'Kartoffel und Mais werden in Europa wichtige Nahrung',
      ],
      'Kontakt, Verbreitung, große Verluste, später Veränderungen der Ernährung.',
    ),
  ],
  [
    'heute',
    'Viele Veränderungen von damals sind bis heute sichtbar. Man findet sie auf Feldern, auf dem Teller und in den Landschaften.',
    multi(
      'Welche zwei Folgen wirken bis heute?',
      ['Kartoffeln gehören in Europa zum Alltag', 'Rinder weiden in großen Teilen Amerikas'],
      ['In Europa wachsen keine Pflanzen aus Amerika mehr', 'Pferde sind aus Amerika völlig verschwunden', 'Kein Essen hat die Ozeane überquert'],
      'Der Austausch veränderte Pflanzen, Tiere und Essen dauerhaft.',
    ),
  ],
  [
    'luecke',
    'Der Austausch ging in beide Richtungen. Er veränderte Nahrung, Tiere und Krankheiten.',
    cloze(
      'Ergänze die Lücken.',
      'Aus Amerika kam die ___ nach Europa. Aus Europa kam das ___ nach Amerika.',
      [['Kartoffel', 'Tomate'], ['Pferd', 'Rind']],
      'Kartoffel und Tomate stammen aus Amerika, Pferd und Rind aus der Alten Welt.',
    ),
  ],
  [
    'sichtweisen',
    'Wer gewinnt und wer verliert, hängt vom Standpunkt ab. Deshalb betrachten wir mehrere Seiten.',
    classify(
      'Nutzen oder Schaden? Ordne aus Sicht der Menschen, die es traf.',
      ['eher Nutzen', 'eher Schaden'],
      [
        ['neue Nahrungspflanzen in Europa', 0],
        ['unbekannte Krankheiten in Amerika', 1],
        ['Verlust von Land an Rinderweiden', 1],
        ['Pferde erleichtern Jägern das Reisen', 0],
        ['Menschen werden auf Plantagen gezwungen', 1],
        ['mehr Nahrung für eine wachsende Bevölkerung', 0],
      ],
      'Derselbe Vorgang hat für verschiedene Gruppen sehr unterschiedliche Folgen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Seuchen und Medizin im Wandel
// ---------------------------------------------------------------------------
const SEUCHEN = topic('seuchen-medizin', wiki('Schwarzer Tod'), [
  [
    'pest-zeit',
    'Um die Mitte des 14. Jahrhunderts breitete sich eine Seuche in Europa aus. Sie traf Städte und Dörfer schwer.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der Medizingeschichte auf den Zeitstrahl.',
      axis: { min: 1300, max: 1900, step: 1, tickStep: 100 },
      events: [
        { label: 'Große Pest in Europa', year: 1348, tolerance: 20 },
        { label: 'Pockenimpfung von Jenner', year: 1796, tolerance: 12 },
        { label: 'Cholera-Pumpe in London', year: 1854, tolerance: 10 },
        { label: 'Koch findet Tuberkulose-Erreger', year: 1882, tolerance: 10 },
      ],
      solution: 'um 1348, 1796, 1854, 1882',
      explanation: 'Von der Pest bis zu Kochs Entdeckung vergingen über 500 Jahre.',
    }),
  ],
  [
    'erklaerungen',
    'Vor der modernen Forschung kannte niemand Bakterien. Man suchte andere Gründe für die Krankheit.',
    multi(
      'Welche zwei Erklärungen gab es im Mittelalter für die Pest?',
      ['schlechte, faulige Luft', 'eine besondere Stellung von Planeten'],
      ['Bakterien, die man unter dem Mikroskop sah', 'fehlende Vitamine in der Nahrung', 'Viren, die Forscher nachgewiesen hatten'],
      'Heute weiß man: Ein Bakterium verursacht die Pest, oft übertragen durch Flöhe.',
    ),
  ],
  [
    'suendenbock',
    'In der Angst suchten Menschen Schuldige. Anklagen gegen Minderheiten waren unwahr und führten zu schwerer Gewalt.',
    cause(
      'Pest und Verfolgung: Verbinde Ursache und Wirkung.',
      [
        ['Niemand kennt den Grund der Pest', 'Viele Menschen suchen nach Schuldigen'],
        ['Man erfindet eine Lüge über vergiftete Brunnen', 'Juden werden verfolgt und ermordet'],
        ['Ein Papst widerspricht 1348 der Anklage', 'Die Gewalt geht trotzdem weiter'],
        ['Forscher finden später den Erreger', 'Die wahre Ursache ist bekannt'],
      ],
      'Die Anklage gegen die Juden war erfunden. Sie führte zu schweren Verbrechen.',
    ),
  ],
  [
    'quarantaene',
    'Die Stadt Ragusa (heute Dubrovnik) ließ 1377 Ankommende eine Zeit lang getrennt warten. Später wurden daraus 40 Tage.',
    word(
      'Wie nennt man die Absonderung von Menschen, die eine Krankheit verbreiten könnten? (ein Wort)',
      ['Quarantäne', 'Quarantaene', 'Quarantine', 'Isolation', 'Isolierung'],
      'Das Wort kommt vom Zahlwort für vierzig.',
    ),
  ],
  [
    'pockenimpfung',
    'Die Pocken waren eine gefürchtete Krankheit. Ein englischer Landarzt probierte 1796 einen neuen Schutz aus.',
    mc(
      'Was tat Edward Jenner 1796?',
      'Er impfte mit Kuhpocken, um vor Pocken zu schützen',
      [
        'Er erfand das Penicillin gegen alle Krankheiten',
        'Er entdeckte den Erreger der Tuberkulose',
        'Er verbot Ärzten, die Hände zu waschen',
      ],
      'Die Impfung mit harmloseren Kuhpocken schützte vor den gefährlichen Pocken.',
    ),
  ],
  [
    'semmelweis',
    'In einer Wiener Geburtsklinik starben viele Frauen am Kindbettfieber. Ein Arzt suchte nach der Ursache.',
    cause(
      'Ursache und Wirkung bei Semmelweis: Verbinde.',
      [
        ['Ärzte kommen ungewaschen aus dem Leichenraum', 'Viele Mütter bekommen Fieber'],
        ['Semmelweis lässt Hände mit Chlorkalk waschen', 'Die Sterblichkeit sinkt deutlich'],
        ['Viele Ärzte halten Sauberkeit für unnötig', 'Seine Lehre wird zunächst abgelehnt'],
        ['Später wird die Hygiene anerkannt', 'Kliniken werden sauberer und sicherer'],
      ],
      'Semmelweis wurde lange verspottet. Erst später setzte sich Hygiene durch.',
    ),
  ],
  [
    'snow',
    'Cholera brach 1854 in einem Londoner Viertel aus. Ein Arzt trug die Todesfälle in eine Karte ein.',
    mc(
      'Was erkannte John Snow durch seine Karte?',
      'Die Kranken lebten rund um eine Wasserpumpe',
      [
        'Die Krankheit kam nur aus schlechter Luft am Fluss',
        'Nur Kinder unter zehn Jahren konnten erkranken',
        'Die Sterne standen in diesem Monat ungünstig',
      ],
      'Auf Snows Rat wurde der Griff der Pumpe abgenommen. Seine Karte zeigte: Verschmutztes Wasser übertrug die Krankheit.',
    ),
  ],
  [
    'koch',
    'Ein deutscher Arzt entdeckte 1882 den Erreger der Tuberkulose. 1883/84 fand er auch den der Cholera.',
    word(
      'Wie hieß der deutsche Arzt, der den Erreger der Tuberkulose fand? (Nachname)',
      ['Koch', 'Robert Koch'],
      'Robert Koch erhielt 1905 den Nobelpreis für Medizin.',
    ),
  ],
  [
    'erxleben',
    'Frauen durften lange nicht studieren. Eine Frau aus Quedlinburg setzte sich trotzdem durch.',
    word(
      'Wer promovierte 1754 in Halle als erste Frau in Deutschland zur Ärztin? (Nachname)',
      ['Erxleben', 'Dorothea Erxleben', 'Dorothea Christiane Erxleben'],
      'Dorothea Erxleben hatte schon vorher als Ärztin gearbeitet und musste um die Prüfung kämpfen.',
    ),
  ],
  [
    'entdeckungen',
    'Viele Entdeckungen haben die Medizin verändert. Sie kamen von verschiedenen Forschern.',
    match(
      'Wer steht für welche Entdeckung oder Leistung?',
      [
        ['Jenner', 'Schutz vor Pocken durch Impfung'],
        ['Semmelweis', 'Händedesinfektion in der Klinik'],
        ['Snow', 'Cholera über Trinkwasser'],
        ['Koch', 'Erreger der Tuberkulose'],
      ],
      'Erfinder der Säftelehre',
      'Die moderne Medizin baute auf vielen Schritten auf.',
    ),
  ],
  [
    'saeftelehre',
    'Viele Ärzte glaubten lange an die Lehre der alten Griechen. Sie erklärte Krankheit anders als heute.',
    mc(
      'Was behauptete die Säftelehre?',
      'Krankheit entsteht, wenn Körpersäfte im Ungleichgewicht sind',
      [
        'Krankheit entsteht durch winzige Bakterien im Blut',
        'Krankheit entsteht nur durch Strahlen aus dem All',
        'Krankheit entsteht, weil Menschen zu viel schlafen',
      ],
      'Deshalb ließ man oft Blut ab. Später ersetzten Zellforschung und Bakteriologie diese Lehre.',
    ),
  ],
  [
    'folgen',
    'Die Fortschritte setzten sich erst nach und nach durch. Besonders in den wachsenden Städten waren sie wichtig.',
    cause(
      'Welche Folgen hatten die Fortschritte? Verbinde.',
      [
        ['Städte bauen Wasserleitungen und Kanäle', 'Seuchen aus Schmutzwasser werden seltener'],
        ['Mehr Menschen werden geimpft', 'Weniger sterben an manchen Krankheiten'],
        ['Ärzte arbeiten sauber', 'Nach Geburten und Operationen überleben mehr'],
        ['Kinder sterben seltener', 'Die Bevölkerung wächst'],
      ],
      'Medizin und Hygiene trugen zum Bevölkerungswachstum bei.',
    ),
  ],
  [
    'heilberufe',
    'Früher behandelten oft Bader, Kräuterfrauen und Hebammen. Später wurden Berufe mit Ausbildung wichtiger.',
    classify(
      'Alte Praxis oder moderne Medizin? Ordne ein.',
      ['Alte Praxis ohne Forschungsnachweis', 'Moderne Medizin mit Ausbildung'],
      [
        ['Aderlass gegen „schlechte Säfte“', 0],
        ['Amulette gegen die Pest tragen', 0],
        ['Kranke in einer Klinik nach Studium behandeln', 1],
        ['Räume mit Kräutern gegen die Luft räuchern', 0],
        ['Krankenpflege in Schulen lernen', 1],
        ['Impfen nach ärztlicher Beratung', 1],
      ],
      'Mit Forschung und Ausbildung wurden viele Heilberufe zuverlässiger.',
    ),
  ],
  [
    'pest-maske',
    'Aus der Zeit nach dem Mittelalter stammen Bilder von Pestärzten in langen Mänteln mit Schnabelmasken. Sie zeigen Vorstellungen über die Ansteckung.',
    source({
      mode: 'text',
      question: 'Beschreibung eines Pestarzt-Bildes: Was ist zu sehen, was ist Deutung?',
      source: example('Bildbeschreibung eines Pestarztes', 1656),
      categories: ['Zu sehen', 'Deutung'],
      segments: [
        { text: 'Die Person trägt einen langen Mantel und Handschuhe.', category: 'Zu sehen' },
        { text: 'Die Maske sollte die vermeintlich giftige Luft filtern.', category: 'Deutung' },
        { text: 'Vor dem Gesicht sitzt ein langer Schnabel.', category: 'Zu sehen' },
        { text: 'Der Arzt fürchtete die Ansteckung.', category: 'Deutung' },
      ],
      solution: 'Zu sehen: Sätze 1 und 3; Deutung: Sätze 2 und 4',
      explanation: 'Kleidung sieht man. Wozu sie diente und was jemand fühlte, sind Deutungen.',
    }),
  ],
  [
    'pest-ursache',
    'Erst die moderne Forschung fand den wirklichen Grund der Pest. Händler und Schiffe trugen sie weit.',
    cloze(
      'Ergänze die Lücken.',
      'Die Pest wird durch ein ___ verursacht. Es wird oft durch ___ von Ratten auf Menschen übertragen.',
      [['Bakterium', 'Bakterien'], ['Flöhe', 'Floh', 'Floehe']],
      'Der Erreger heißt Yersinia pestis.',
    ),
  ],
])

export const GESCHICHTE_ERG_MITTELALTER_TEIL2: readonly GeschichteErgTopic[] = [
  { id: 'ge-erg-stadtrechte', title: 'Stadtrechte, Bürger und Städtebünde', level: 'hs', generate: STADTRECHTE },
  { id: 'ge-erg-staedte-sachsen-anhalt', title: 'Mittelalterliche Städte in Sachsen-Anhalt', level: 'gym', generate: STAEDTE_LSA },
  { id: 'ge-erg-romanik', title: 'Straße der Romanik: Mittelalter in Sachsen-Anhalt', level: 'hs', generate: ROMANIK },
  { id: 'ge-erg-sklavenhandel', title: 'Dreieckshandel und Sklaverei', level: 'hs', generate: SKLAVENHANDEL },
  { id: 'ge-erg-oekologie-austausch', title: 'Pflanzen, Tiere, Krankheiten: Folgen des Austauschs', level: 'hs', generate: OEKOLOGIE },
  { id: 'ge-erg-seuchen-medizin', title: 'Seuchen und Medizin im Wandel', level: 'hs', generate: SEUCHEN },
]
