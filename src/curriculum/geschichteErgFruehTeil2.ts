/**
 * Geschichte-Ergänzung „Frühzeit, Antike, Grundlagen“, Teil 2: Unfreiheit heute, Aufbegehren, Byzanz,
 * Herrschaftszeichen, Sachzeugnisse. Belege: docs/lehrplan-mapping/geschichte-belege-erg-frueh.md
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { cause, classify, ergTopic, example, map, match, mc, multi, sort, source, timeline, word } from './geschichteErgFruehHelpers'

// ---------------------------------------------------------------------------
// Unfreiheit in unserer Zeit (hs): sachlich, heutige Zahlen mit Jahr
// ---------------------------------------------------------------------------
const UNFREIHEIT = ergTopic('unfreiheit-gegenwart', 'Unfreiheit in unserer Zeit', 'hs', 'Kinderarbeit', [
  [
    'helfen-oder-arbeit',
    'Viele Kinder übernehmen kleine Aufgaben in der Familie. Gesetze unterscheiden das von Arbeit, für die Kinder zu jung sind.',
    classify(
      'Was ist Mithelfen, was ist schädliche Kinderarbeit? Ordne zu.',
      ['Mithelfen ist in Ordnung', 'Schädliche Kinderarbeit'],
      [
        ['Ein Kind deckt den Tisch und räumt danach ab', 0],
        ['Ein Kind trägt den ganzen Tag schwere Ziegel und geht nicht zur Schule', 1],
        ['Ein Kind füttert nach den Hausaufgaben das Haustier', 0],
        ['Ein Kind arbeitet nachts in einer Werkstatt mit giftigen Stoffen', 1],
      ],
      'Kleine Aufgaben neben der Schule sind erlaubt. Gefährliche und lange Arbeit, die vom Lernen abhält, ist verboten.',
    ),
  ],
  [
    'kinderrechte',
    'Im Jahr 1989 wurde ein weltweites Abkommen über die Rechte von Kindern beschlossen. Es schützt Kinder auch vor Ausbeutung.',
    word(
      'Welche weltweite Organisation von Staaten beschloss 1989 das Abkommen über die Rechte der Kinder?',
      ['Vereinte Nationen', 'die Vereinten Nationen', 'Vereinten Nationen', 'UN', 'UNO', 'die UNO', 'die UN'],
      'Die Vereinten Nationen (UN) verabschiedeten die Kinderrechtskonvention.',
    ),
  ],
  [
    'kinderrechte-inhalt',
    'Das Abkommen über die Rechte der Kinder gilt für junge Menschen unter 18 Jahren. Fast alle Staaten haben zugestimmt.',
    multi(
      'Welche Rechte gehören zu den Kinderrechten? Wähle zwei.',
      ['Recht auf Schule und Bildung', 'Schutz vor gefährlicher Arbeit'],
      ['Recht, in jeder Fabrik zu arbeiten', 'Pflicht, ab zehn Jahren Geld zu verdienen', 'Recht, die Schule für Lohnarbeit zu verlassen'],
      'Kinder sollen lernen dürfen und vor Ausbeutung geschützt werden.',
    ),
  ],
  [
    'zahl',
    'Zwei Organisationen der Vereinten Nationen schätzen regelmäßig, wie viele Kinder Kinderarbeit leisten. Für 2024 nennen sie fast 138 Millionen Mädchen und Jungen von 5 bis 17 Jahren.',
    source({
      mode: 'text',
      question: 'Ein Text über Kinderarbeit: Was sind überprüfbare Angaben, was ist eine Meinung?',
      source: example('Schülerzeitung', 2025),
      categories: ['Angabe zum Prüfen', 'Meinung'],
      segments: [
        { text: 'Für 2024 wurde geschätzt: Fast 138 Millionen Kinder leisten Kinderarbeit.', category: 'Angabe zum Prüfen' },
        { text: 'Das ist das Schlimmste, was es gibt.', category: 'Meinung' },
        { text: 'Kinderarbeit gibt es nach den Schätzungen auch heute noch.', category: 'Angabe zum Prüfen' },
        { text: 'Ich finde, alle sollten viel mehr darüber reden.', category: 'Meinung' },
        { text: 'Danke fürs Lesen.' },
      ],
      solution: 'Angabe: Sätze 1 und 3; Meinung: Sätze 2 und 4',
      explanation: 'Zahlen und Befunde kann man prüfen. „Das Schlimmste“ und „ich finde“ sind Meinungen.',
    }),
  ],
  [
    'ursachen',
    'Viele Kinder arbeiten, weil ihre Familien zu wenig Geld haben. Das hat Folgen für die Zukunft.',
    cause(
      'Ordne bei der Kinderarbeit jeder Ursache ihre Folge zu.',
      [
        ['Die Familie ist sehr arm', 'Die Kinder müssen Geld verdienen'],
        ['Kinder fehlen in der Schule', 'Sie lernen weniger für ihren späteren Beruf'],
        ['Arbeit mit giftigen Stoffen', 'Die Gesundheit kann Schaden nehmen'],
        ['Käufer achten auf faire Waren', 'Firmen geraten unter Druck, Regeln einzuhalten'],
      ],
      'Armut treibt Kinder in die Arbeit. Das schadet Gesundheit und Bildung. Verbraucher können etwas bewirken.',
    ),
  ],
  [
    'diskriminierung-begriff',
    'Menschen werden manchmal schlechter behandelt, nur weil sie zu einer Gruppe gehören. Das ist im Grundgesetz verboten.',
    word(
      'Wie nennt man es, wenn jemand wegen Herkunft, Glaube oder Geschlecht schlechter behandelt wird?',
      ['Diskriminierung', 'Benachteiligung', 'Diskriminieren'],
      'Man spricht von Diskriminierung oder Benachteiligung.',
    ),
  ],
  [
    'grundgesetz',
    'Im Grundgesetz steht, dass alle Menschen vor dem Gesetz gleich sind. Niemand darf wegen bestimmter Merkmale benachteiligt werden.',
    mc(
      'Welcher Satz passt zu Artikel 3 des Grundgesetzes?',
      'Niemand darf wegen Herkunft benachteiligt werden',
      ['Nur Erwachsene sind vor dem Gesetz gleich', 'Wer mehr Geld hat, bekommt mehr Rechte', 'Männer haben vor Gericht mehr Rechte'],
      'Artikel 3 verbietet Benachteiligung wegen Herkunft, Sprache, Glaube und anderer Merkmale.',
    ),
  ],
  [
    'apartheid-regeln',
    'In Südafrika wurde die Bevölkerung nach Hautfarbe getrennt. Dieses System hieß Apartheid.',
    multi(
      'Was gehörte zur Apartheid in Südafrika? Wähle zwei.',
      ['Getrennte Wohngebiete nach Hautfarbe', 'Schlechtere Schulen für schwarze Kinder'],
      ['Gleiche Wahlrechte für alle Einwohner', 'Freie Wahl des Wohnorts für alle', 'Gemeinsame Schulen für alle Kinder'],
      'Gesetze trennten die Menschen nach Hautfarbe. Schwarze wurden benachteiligt.',
    ),
  ],
  [
    'mandela',
    'Ein Kämpfer gegen die Trennung der Menschen nach Hautfarbe saß viele Jahre in Haft. Später wurde er Präsident seines Landes.',
    word(
      'Wie hieß der Mann, der 27 Jahre im Gefängnis saß und 1994 der erste schwarze Präsident Südafrikas wurde?',
      ['Nelson Mandela', 'Mandela'],
      'Nelson Mandela wurde 1990 freigelassen und 1994 Präsident.',
    ),
    ['mandela'],
  ],
  [
    'mandela-weg',
    'Die Zeit der Trennung endete nach langen Kämpfen. Wahlen mit gleichem Stimmrecht kamen erst in den neunziger Jahren.',
    sort(
      'Ordne die Stationen des Widerstands gegen die Trennung in Südafrika.',
      ['Gesetze trennen die Menschen nach Hautfarbe', 'Mandela kommt ins Gefängnis', 'Mandela wird freigelassen', 'Mandela wird Präsident'],
      'Erst die Gesetze, dann die Haft, die Freilassung und schließlich die Wahl zum Präsidenten.',
    ),
    ['mandela'],
  ],
  [
    'vertreibung',
    'Nach dem Zweiten Weltkrieg mussten viele Millionen Deutsche ihre Heimat im Osten verlassen. Sie kamen oft mit wenig Gepäck an.',
    source({
      mode: 'evidence',
      question: 'Eine erfundene Erinnerung: Tippe die Sätze an, die zeigen, dass die Familie ihre Heimat gezwungen verließ.',
      statement: 'Die Familie ging nicht freiwillig.',
      source: example('Erinnerung an 1945', 2024),
      segments: [
        { text: 'Wir bekamen den Befehl, unser Haus sofort zu räumen.', evidence: true },
        { text: 'Meine Mutter packte Decken und Brot ein.' },
        { text: 'Zurückkehren durften wir nicht mehr.', evidence: true },
        { text: 'Am neuen Ort regnete es viel.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Befehl zum Räumen und verbotene Rückkehr zeigen den Zwang.',
    }),
  ],
  [
    'flucht',
    'Menschen verlassen ihre Heimat aus verschiedenen Gründen. Nicht immer ist der Weg freiwillig.',
    classify(
      'Warum gehen Menschen fort? Ordne zu.',
      ['Gezwungen (Flucht oder Vertreibung)', 'Freiwillig'],
      [
        ['Eine Familie flieht vor Bomben im Krieg', 0],
        ['Menschen werden wegen ihres Glaubens verfolgt', 0],
        ['Eine Person zieht für einen besseren Job in eine andere Stadt', 1],
        ['Ein Student geht für ein Jahr ins Ausland', 1],
      ],
      'Bei Krieg und Verfolgung bleibt kaum eine Wahl. Job und Studium sind freie Entscheidungen.',
    ),
  ],
  [
    'begriffe',
    'Mehrere Wörter beschreiben Unfreiheit in unserer Zeit. Sie meinen nicht dasselbe.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Diskriminierung', 'Schlechtere Behandlung wegen einer Gruppe'],
        ['Verfolgung', 'Jagd und Bestrafung wegen Meinung oder Glauben'],
        ['Vertreibung', 'Zwang, die Heimat zu verlassen'],
        ['Ausbeutung', 'Die Arbeit anderer für sich unfair nutzen'],
      ],
      'Freie Wahl des eigenen Berufs',
      'Die vier Begriffe beschreiben verschiedene Arten von Unrecht.',
    ),
  ],
  [
    'hilfe',
    'Gegen Unrecht gibt es Wege, Hilfe zu holen. Auch in der Schule kann man handeln.',
    mc(
      'Ein Mitschüler wird wegen seiner Herkunft immer wieder ausgeschlossen. Was ist ein guter Schritt?',
      'Ihm beistehen und eine Vertrauensperson holen',
      ['Wegschauen, weil es mich nicht betrifft', 'Selbst mitmachen, um nicht aufzufallen', 'Ein Foto davon heimlich ins Netz stellen'],
      'Nicht wegschauen: beistehen und Erwachsene oder Vertrauenslehrer einbeziehen.',
    ),
  ],
  [
    'zeitstrahl',
    'Kinderrechte wurden erst spät weltweit festgeschrieben. Auch das Ende der Trennung in Südafrika liegt nicht lange zurück.',
    timeline({
      mode: 'place',
      question: 'Lege die drei Ereignisse auf den Zeitstrahl.',
      axis: { min: 1940, max: 2000, step: 1, tickStep: 10 },
      events: [
        { label: 'Erklärung der Menschenrechte', year: 1948, tolerance: 4 },
        { label: 'Abkommen über die Rechte der Kinder', year: 1989, tolerance: 2 },
        { label: 'Mandela wird Präsident', year: 1994, tolerance: 2 },
      ],
      solution: '1948 Menschenrechte, 1989 Kinderrechte, 1994 Mandela',
      explanation: '1948 erklärten die Vereinten Nationen die Menschenrechte, 1989 folgte das Kinderrechte-Abkommen, 1994 wurde Mandela Präsident.',
    }),
    ['mandela'],
  ],
  [
    'menschenrechte',
    'Nach dem Zweiten Weltkrieg wollten viele Staaten Würde und Freiheit für alle schützen. Sie schrieben Grundrechte auf, die jedem zustehen.',
    mc(
      'Für wen gelten die Menschenrechte?',
      'Für jeden Menschen, egal woher er kommt',
      ['Nur für Bürger reicher Länder', 'Nur für Erwachsene mit Arbeit', 'Nur für Menschen mit gleichem Glauben'],
      'Menschenrechte gelten für alle Menschen.',
    ),
  ],
], {
  grundgesetz: 'Artikel 3 des Grundgesetzes für die Bundesrepublik Deutschland',
  'diskriminierung-begriff': 'Diskriminierung',
  'apartheid-regeln': 'Apartheid',
  mandela: 'Nelson Mandela',
  'mandela-weg': 'Nelson Mandela',
  vertreibung: 'Flucht und Vertreibung Deutscher aus Mittel- und Osteuropa 1945–1950',
  menschenrechte: 'Allgemeine Erklärung der Menschenrechte',
})

// ---------------------------------------------------------------------------
// Aufbegehren gegen Unfreiheit (hs)
// ---------------------------------------------------------------------------
const AUFBEGEHREN = ergTopic('aufbegehren', 'Aufbegehren gegen Unfreiheit', 'hs', 'Spartacus', [
  [
    'spartacus-wer',
    'Im 1. Jahrhundert v. Chr. brach aus einer Schule für Kämpfer in Capua eine Gruppe aus. Ihr Anführer wurde berühmt.',
    word(
      'Wie hieß der Anführer des großen Sklavenaufstands gegen Rom, der aus einer Gladiatorenschule floh?',
      ['Spartacus', 'Spartakus'],
      'Spartacus führte den Aufstand von 73 bis 71 v. Chr.',
    ),
    ['spartacus'],
  ],
  [
    'spartacus-weg',
    'Die Geflohenen waren anfangs nur wenige. Schnell schlossen sich viele Unfreie und arme Freie an.',
    sort(
      'Ordne den Verlauf des Aufstands von Spartacus.',
      ['Gladiatoren fliehen aus Capua', 'Viele Unfreie schließen sich an', 'Rom schickt ein starkes Heer unter Crassus', 'Die Aufständischen werden besiegt'],
      'Flucht, Zulauf, Gegenschlag Roms und zum Schluss die Niederlage.',
    ),
    ['spartacus'],
  ],
  [
    'spartacus-crassus',
    'Der Senat gab einem reichen Mann viele Legionen. Er besiegte die Aufständischen.',
    mc(
      '73 bis 71 v. Chr. erhoben sich in Italien Sklaven gegen Rom. Was geschah mit vielen Gefangenen nach der Niederlage?',
      'Tausende wurden gekreuzigt',
      ['Sie wurden alle römische Bürger', 'Sie wurden zu Senatoren', 'Sie durften heimkehren'],
      'Nach antiken Berichten ließ Crassus etwa 6000 Gefangene entlang der Via Appia kreuzigen.',
    ),
  ],
  [
    'spartacus-quellen',
    'Von Spartacus selbst ist nichts Geschriebenes erhalten. Die Berichte stammen von römischen und griechischen Autoren.',
    source({
      mode: 'text',
      question: 'Über Spartacus: Was ist belegt, was ist heutige Ausschmückung?',
      source: example('Vortrag über Spartacus', 2024),
      categories: ['Aus alten Berichten', 'Ausgedacht oder unsicher'],
      segments: [
        { text: 'Er floh aus einer Gladiatorenschule in Capua.', category: 'Aus alten Berichten' },
        { text: 'Am letzten Abend hielt er eine Rede, deren Wortlaut wir genau kennen.', category: 'Ausgedacht oder unsicher' },
        { text: 'Rom schickte schließlich Crassus gegen die Aufständischen.', category: 'Aus alten Berichten' },
        { text: 'Wie in einem berühmten Spielfilm starb er am Kreuz.', category: 'Ausgedacht oder unsicher' },
        { text: 'Heute gibt es viele Bücher.' },
      ],
      solution: 'Belegt: Sätze 1 und 3; ausgedacht: Sätze 2 und 4',
      explanation: 'Flucht und Crassus sind durch antike Autoren bekannt. Den Wortlaut einer Rede kennt niemand, und am Kreuz stirbt Spartacus nur im Film.',
    }),
    ['spartacus'],
  ],
  [
    'bauern-jahr',
    'Zu Beginn der Neuzeit erhoben sich in vielen Gegenden Bauern gegen ihre Herren. Der Aufstand begann 1524 in Süddeutschland.',
    timeline({
      mode: 'span',
      question: 'Ziehe auf dem Zeitstrahl den Zeitraum des Deutschen Bauernkriegs auf.',
      axis: { min: 1500, max: 1550, step: 1, tickStep: 10 },
      from: 1524,
      to: 1526,
      tolerance: 1,
      solution: '1524 bis 1526',
      explanation: 'Der Bauernkrieg begann 1524 im Süden und endete 1526.',
    }),
  ],
  [
    'bauern-ursachen',
    'Viele Bauern waren an das Land ihres Herrn gebunden und mussten Abgaben leisten. Manche Herren nahmen ihnen auch Wald und Weide.',
    multi(
      'Worüber beschwerten sich die Bauern um 1525? Wähle zwei.',
      ['Hohe Abgaben und Dienste für die Herren', 'Unfreiheit durch Leibeigenschaft'],
      ['Ein Verbot, Getreide anzubauen', 'Der Zwang, in die Städte zu ziehen', 'Die Abschaffung aller Dorfkirchen'],
      'Abgaben, Frondienste und Leibeigenschaft belasteten die Bauern.',
    ),
  ],
  [
    'zwoelf-artikel',
    'In Memmingen wurden 1525 Forderungen der Bauern aufgeschrieben. Sie wurden tausendfach gedruckt und verbreitet.',
    word(
      'Unter welchem Namen sind die Forderungen bekannt, die Bauern 1525 in Memmingen aufschrieben? Er besteht aus einer Zahl und einem Wort, das man aus Gesetzen kennt.',
      ['Zwölf Artikel', '12 Artikel', 'die Zwölf Artikel'],
      'Die Zwölf Artikel fassten die Forderungen der Bauern zusammen.',
    ),
    ['artikel'],
  ],
  [
    'artikel-inhalt',
    'Die Bauern aus Schwaben schrieben 1525 ihre Beschwerden auf. Sie beriefen sich dabei auch auf die Bibel.',
    match(
      'Ordne jeder Forderung der Bauern die Bedeutung zu.',
      [
        ['Keine Leibeigenschaft', 'Bauern wollen freie Menschen sein'],
        ['Eigene Wahl des Pfarrers', 'Die Gemeinde bestimmt ihren Geistlichen'],
        ['Freie Jagd und Fischfang', 'Auch Arme dürfen Wild erlegen und angeln'],
        ['Holz aus dem Wald', 'Brennholz und Bauholz für das Dorf'],
      ],
      'Ein neuer König für das Reich',
      'Die Zwölf Artikel verlangten Freiheit, Pfarrerwahl, Jagd, Fischfang und Holz.',
    ),
    ['artikel'],
  ],
  [
    'bauern-quelle',
    'Die Forderungen der Bauern wurden gedruckt und weit verbreitet. Innerhalb von zwei Monaten entstanden etwa 25 000 Exemplare.',
    source({
      mode: 'evidence',
      question: 'Der dritte der Zwölf Artikel, frei nacherzählt: Tippe die Sätze an, die die Begründung aus dem Glauben und die Folgerung daraus nennen.',
      source: { ...example('Nach dem dritten der Zwölf Artikel', 1525), author: 'Bauern aus Schwaben, nacherzählt', reference: 'gekürzt und vereinfacht nacherzählt' },
      statement: 'Die Bauern begründen die Freiheit mit der Bibel.',
      segments: [
        { text: 'Man hat uns bisher wie Eigentum behandelt.' },
        { text: 'Christus hat aber alle Menschen erlöst, den Hirten wie den Höchsten.', evidence: true },
        { text: 'Darum wollen wir frei sein.', evidence: true },
        { text: 'Die Ernte war in diesem Jahr schlecht.' },
      ],
      solution: 'Sätze 2 und 3',
      explanation: 'Die Bauern verwiesen auf die Erlösung durch Christus, um ihre Freiheit zu fordern.',
    }),
    ['artikel'],
  ],
  [
    'muentzer',
    'In Thüringen führte ein Prediger die Aufständischen an. Er glaubte, Gott wolle eine gerechtere Welt.',
    word(
      'Wie hieß der Prediger, der die Bauern in Thüringen anführte und 1525 nach der Schlacht hingerichtet wurde?',
      ['Thomas Müntzer', 'Müntzer', 'Muentzer'],
      'Thomas Müntzer wurde nach der Niederlage bei Frankenhausen hingerichtet.',
    ),
  ],
  [
    'frankenhausen',
    'Im Mai 1525 unterlagen die Thüringer Bauern in einer Schlacht. Der Ort liegt am Kyffhäuser.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Die Thüringer Bauern unterlagen 1525 bei Frankenhausen im Norden Thüringens. Tippe diesen Ort an.',
      places: [
        { id: 'frankenhausen', name: 'Frankenhausen', lon: 11.1, lat: 51.36 },
        { id: 'memmingen', name: 'Memmingen', lon: 10.18, lat: 47.98 },
        'hamburg',
        'wien',
      ],
      targets: ['frankenhausen'],
      solution: 'Frankenhausen in Thüringen',
      explanation: 'Frankenhausen liegt in Nordthüringen, Memmingen in Süddeutschland.',
    }),
  ],
  [
    'bauern-ausgang',
    'Die Fürsten schlugen die Aufstände mit gut bewaffneten Heeren nieder. Dabei starben sehr viele Menschen.',
    mc(
      'Wie ging der Bauernkrieg aus?',
      'Die Fürsten siegten und straften hart',
      ['Die Bauern siegten und regierten', 'Alle Forderungen wurden erfüllt', 'Man einigte sich ohne Kampf'],
      'Die Bauern verloren. Viele starben oder wurden bestraft.',
    ),
  ],
  [
    'vergleich',
    'Die beiden Aufstände liegen viele Jahrhunderte auseinander. Trotzdem gibt es Ähnlichkeiten.',
    classify(
      'Vergleiche: Gehört die Aussage zum Sklavenaufstand im Alten Rom oder zum Bauernkrieg?',
      ['Aufstand im Alten Rom', 'Bauernkrieg'],
      [
        ['Beginnt mit einer Flucht von Gladiatoren', 0],
        ['Forderungen werden gedruckt und verbreitet', 1],
        ['Crassus führt das Heer des Gegners', 0],
        ['Man beruft sich auf die Bibel', 1],
      ],
      'Flucht und Crassus gehören ins Alte Rom. Druck und Bibel gehören zur frühen Neuzeit.',
    ),
  ],
  [
    'ursache-wirkung',
    'Menschen wehren sich, wenn ihnen die Lage unerträglich scheint. Die Obrigkeit antwortet oft mit Gewalt.',
    cause(
      'Ordne beim Aufbegehren jeder Ursache ihre Folge zu.',
      [
        ['Harte Behandlung in der Gladiatorenschule', 'Gladiatoren planen die Flucht'],
        ['Viele Unfreie haben nichts zu verlieren', 'Immer mehr schließen sich dem Aufstand an'],
        ['Die Bauern tragen hohe Lasten', 'Sie schreiben ihre Beschwerden auf'],
        ['Die Fürsten haben geübte Heere', 'Die schlecht bewaffneten Bauern unterliegen'],
      ],
      'Not löst Widerstand aus, militärische Übermacht entscheidet oft den Ausgang.',
    ),
  ],
  [
    'haiti',
    'Auf den Plantagen der französischen Kolonie Saint-Domingue mussten sehr viele versklavte Menschen arbeiten. Die Kolonie lag in der Karibik.',
    mc(
      'Was erreichte der Aufstand der Versklavten in Saint-Domingue, der 1791 begann?',
      'Ein unabhängiger Staat namens Haiti entstand',
      ['Die Sklaverei wurde im ganzen Gebiet verschärft', 'Spanien eroberte die Insel für immer', 'Frankreich schaffte alle seine Kolonien ab'],
      '1804 erklärte Haiti die Unabhängigkeit. Es war der erste Staat, den frühere Sklaven gründeten.',
    ),
  ],
  [
    'mittel',
    'Aufbegehren gegen Unfreiheit kann sehr verschieden aussehen. Nicht immer wird dabei offen gekämpft.',
    match(
      'Ordne jedem Weg des Widerstands ein Beispiel zu.',
      [
        ['Flucht', 'Eine Sklavin läuft vom Gut davon'],
        ['Bewaffneter Aufstand', 'Entflohene bilden ein Heer und kämpfen'],
        ['Schriftliche Forderung', 'Beschwerden werden als Liste gedruckt'],
        ['Heimliches Langsamarbeiten', 'Unfreie arbeiten absichtlich sehr gemächlich'],
      ],
      'Eine Feier zu Ehren des Herrn',
      'Widerstand reicht von der Flucht bis zum offenen Aufstand.',
    ),
  ],
], {
  'bauern-jahr': 'Deutscher Bauernkrieg',
  'bauern-ursachen': 'Deutscher Bauernkrieg',
  'zwoelf-artikel': 'Zwölf Artikel',
  'artikel-inhalt': 'Zwölf Artikel',
  'bauern-quelle': 'Zwölf Artikel',
  muentzer: 'Deutscher Bauernkrieg',
  frankenhausen: 'Deutscher Bauernkrieg',
  'bauern-ausgang': 'Deutscher Bauernkrieg',
  haiti: 'Haitianische Revolution',
})

// ---------------------------------------------------------------------------
// Teilung des Römischen Reiches und Byzanz (gym)
// ---------------------------------------------------------------------------
const BYZANZ = ergTopic('byzanz', 'Teilung des Römischen Reiches und Byzanz', 'gym', 'Byzantinisches Reich', [
  [
    'teilung-jahr',
    'Nach dem Tod des Kaisers Theodosius I. erhielten seine beiden Söhne je eine Reichshälfte. Damals wirkte das noch wie eine Aufteilung der Verwaltung.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 300, max: 1500, step: 5, tickStep: 200 },
      events: [
        { label: 'Konstantin weiht seine neue Stadt', year: 330, tolerance: 30 },
        { label: 'Endgültige Teilung des Reiches', year: 395, tolerance: 30 },
        { label: 'Hagia Sophia wird eingeweiht', year: 537, tolerance: 60 },
        { label: 'Osmanen erobern Konstantinopel', year: 1453, tolerance: 60 },
      ],
      solution: '330, 395, 537, 1453',
      explanation: '330 weihte Konstantin die Stadt, 395 wurde das Reich geteilt, 537 war die Hagia Sophia fertig, 1453 fiel Konstantinopel.',
    }),
    ['sophia', 'fall'],
  ],
  [
    'bedeutung-395',
    'Beide Kaiser regierten anfangs noch ein gemeinsames Reich, die Gesetze galten weithin in beiden Teilen. Erst im Rückblick erschien der Schnitt als dauerhaft.',
    mc(
      'Warum spricht man erst im Nachhinein davon, das Römische Reich sei 395 endgültig geteilt worden?',
      'Weil das Westreich zerfiel, bevor wieder ein Kaiser beide Teile regieren konnte',
      ['Weil 395 sofort eine Mauer zwischen beiden Hälften gebaut wurde', 'Weil die Menschen im Westen plötzlich eine neue Sprache sprachen', 'Weil der Osten sofort seine römischen Gesetze abschaffte'],
      'Zeitgenossen sahen darin eine Teilung der Herrschaft. Erst das Ende des Westreichs machte sie endgültig.',
    ),
  ],
  [
    'hauptstadt-karte',
    'Kaiser Konstantin machte eine alte griechische Stadt am Bosporus zu seiner Residenz. Sie trug später seinen Namen.',
    map({
      mode: 'select',
      map: 'mittelmeer',
      question: 'Tippe die Stadt an, die Konstantin am Übergang von Europa nach Asien zur neuen Hauptstadt machte.',
      places: ['byzanz', 'rom', 'alexandria', 'karthago'],
      targets: ['byzanz'],
      solution: 'Konstantinopel am Bosporus (heute Istanbul)',
      explanation: 'Konstantinopel liegt am Bosporus, der Europa und Asien trennt. Rom liegt in Italien, Alexandria in Ägypten.',
    }),
  ],
  [
    'name',
    'Das östliche Reich wird heute oft nach der alten Stadt am Bosporus benannt. Die Einwohner selbst hätten diesen Namen nicht verwendet.',
    mc(
      'Wie nannten sich die Menschen im Byzantinischen Reich selbst?',
      'Römer (auf Griechisch: Rhomäer)',
      ['Byzantiner nach ihrer Stadt', 'Germanen wie die Franken', 'Perser aus dem Osten'],
      'Sie sahen sich als das Römische Reich, nicht als dessen Nachfolger.',
    ),
  ],
  [
    'nachfolger',
    'Als im Westen 476 kein Kaiser mehr regierte, bestand im Osten ein römischer Staat weiter. Er lebte noch fast tausend Jahre.',
    source({
      mode: 'text',
      question: 'Kontinuität oder Veränderung? Ordne die Sätze zum Oströmischen Reich ein.',
      source: example('Darstellung zum Ostreich', 2024),
      categories: ['Weiterleben Roms', 'Neue Entwicklung'],
      segments: [
        { text: 'Die Kaiser führten den römischen Titel fort.', category: 'Weiterleben Roms' },
        { text: 'Griechisch wurde im 7. Jahrhundert die einzige Amtssprache.', category: 'Neue Entwicklung' },
        { text: 'Das römische Recht wurde unter Justinian gesammelt.', category: 'Weiterleben Roms' },
        { text: 'Die östliche und die westliche Kirche entfernten sich voneinander.', category: 'Neue Entwicklung' },
        { text: 'Darüber forschen Historiker noch heute.' },
      ],
      solution: 'Weiterleben: Sätze 1 und 3; Neues: Sätze 2 und 4',
      explanation: 'Titel und Recht führten Rom fort. Griechisch als Amtssprache und die Trennung der Kirchen sind Neuerungen.',
    }),
  ],
  [
    'justinian',
    'Im 6. Jahrhundert eroberte ein Kaiser Italien, Nordafrika und den Süden Spaniens zurück. Er ließ auch das Recht ordnen und eine große Kirche bauen.',
    word(
      'Wie hieß der oströmische Kaiser, der das römische Recht sammeln und die Hagia Sophia neu bauen ließ?',
      ['Justinian', 'Justinian I.', 'Justinian I', 'Kaiser Justinian'],
      'Justinian I. regierte von 527 bis 565.',
    ),
    ['sophia'],
  ],
  [
    'hagia-sophia',
    'Die große Kuppelkirche in Konstantinopel wurde unter einem Kaiser des 6. Jahrhunderts errichtet. Sie war lange die größte Kirche der Christenheit.',
    word(
      'Wie heißt die berühmte Kuppelkirche in Konstantinopel, die unter Justinian entstand?',
      ['Hagia Sophia', 'die Hagia Sophia', 'Sophienkirche', 'Hagia Sofia'],
      'Die Hagia Sophia („Heilige Weisheit“) steht noch heute in Istanbul.',
    ),
    ['sophia'],
  ],
  [
    'mauern',
    'Um 412 erhielt die Stadt einen gewaltigen Mauerring auf der Landseite. Lange galt sie als fast uneinnehmbar.',
    cause(
      'Ordne bei Konstantinopel jeder Ursache ihre Folge zu.',
      [
        ['Die Stadt liegt an einer Meerenge', 'Der Handel zwischen zwei Meeren läuft an ihr vorbei'],
        ['Starke Landmauern umgeben sie', 'Viele Belagerungen scheitern über Jahrhunderte'],
        ['Die Kaiser residieren hier', 'Hof und Verwaltung ziehen viele Menschen an'],
        ['Kreuzfahrer stürmen die Stadt 1204', 'Die Stadt wird geplündert und geschwächt'],
      ],
      'Lage, Befestigung und Hof machten die Stadt bedeutend. Die Plünderung 1204 schwächte sie dauerhaft.',
    ),
  ],
  [
    'groesse',
    'Über lange Zeit war Konstantinopel die größte Stadt der christlichen Welt. Genaue Einwohnerzahlen sind unter Forschern umstritten.',
    mc(
      'Weshalb konnte Konstantinopel so viele Menschen anziehen?',
      'Sie war Kaisersitz und Handelsplatz',
      ['Sie lag weit weg von allen Meeren', 'Die Kaiser verboten dort den Handel', 'Dort musste niemand Steuern zahlen'],
      'Als Hauptstadt und Handelsplatz bot sie Arbeit, Schutz und Waren.',
    ),
  ],
  [
    'kirchen',
    'Im Jahr 1054 sprachen Vertreter Roms und der Patriarch von Konstantinopel gegenseitige Ausschlüsse aus. Die Gründe waren lange gewachsen.',
    classify(
      'Zu welcher Kirche gehört die Aussage? Ordne zu.',
      ['Kirche im Westen (Rom)', 'Kirche im Osten (Konstantinopel)'],
      [
        ['Der Papst beansprucht die Leitung der ganzen Christenheit', 0],
        ['Der Patriarch von Konstantinopel hat einen hohen Rang', 1],
        ['Der Gottesdienst wird meist in Latein gefeiert', 0],
        ['Der Gottesdienst wird oft in Griechisch gefeiert', 1],
      ],
      'Papst und Latein gehören zum Westen, Patriarch und Griechisch zum Osten.',
    ),
  ],
  [
    'schisma',
    'Die Trennung von westlicher und östlicher Kirche dauert bis heute an. 1965 wurden die gegenseitigen Ausschlüsse aufgehoben.',
    word(
      'Die Kirchen, die aus der Tradition Konstantinopels entstanden sind, nennt man die … Kirchen. Welches Wort fehlt?',
      ['orthodox', 'orthodoxe', 'orthodoxen', 'orthodoxe Kirchen', 'Orthodoxe Kirche'],
      'Man spricht von den orthodoxen Kirchen.',
    ),
    ['orthodox'],
  ],
  [
    'fall',
    'Im 15. Jahrhundert war das Reich auf die Hauptstadt und wenige Gebiete geschrumpft. Ein Sultan belagerte sie mit großem Heer und Geschützen.',
    mc(
      'Wer eroberte Konstantinopel im Jahr 1453?',
      'Die Osmanen unter Sultan Mehmed II.',
      ['Die Franken unter Karl dem Großen', 'Die Römer unter Kaiser Augustus', 'Die Hunnen unter Attila'],
      'Am 29. Mai 1453 nahm Mehmed II. die Stadt ein. Sie wurde Hauptstadt des Osmanischen Reiches.',
    ),
    ['fall'],
  ],
  [
    'begriffe',
    'Wer über das Ostreich spricht, braucht einige Begriffe. Sie helfen, Stadt, Herrschaft und Kirche zu unterscheiden.',
    match(
      'Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['Byzanz', 'Alter Name der Stadt, nach dem man das Reich heute benennt'],
        ['Patriarch', 'Oberster Bischof in Konstantinopel'],
        ['Schisma', 'Spaltung der Kirche'],
        ['Corpus iuris', 'Sammlung des römischen Rechts'],
      ],
      'Anführer der Kreuzfahrer',
      'Byzantion, Patriarch, Schisma und Corpus iuris gehören zum östlichen Reich.',
    ),
  ],
  [
    'wirkung',
    'Byzanz bewahrte antikes Wissen und gab es weiter. Gelehrte und Handschriften kamen später auch in den Westen.',
    multi(
      'Was blieb vom Byzantinischen Reich bis heute wirksam? Wähle zwei.',
      ['Die orthodoxen Kirchen in Osteuropa', 'Das gesammelte römische Recht als Grundlage vieler Gesetzbücher'],
      ['Die Regierung des Westreichs in Italien', 'Die Verehrung der römischen Götter im Kaiserhaus', 'Das Lateinische als Alltagssprache im Osten'],
      'Kirche und Rechtssammlung wirken weiter.',
    ),
    ['orthodox'],
  ],
  [
    'westen-osten',
    'Die Entwicklung der beiden Reichshälften verlief unterschiedlich. Der Westen zerfiel in mehrere Reiche.',
    sort(
      'Ordne die Ereignisse vom frühesten zum spätesten.',
      ['Theodosius I. stirbt, zwei Söhne herrschen', 'Im Westen endet die Reihe der Kaiser', 'Justinian erobert Italien zurück', 'Kreuzfahrer plündern die Hauptstadt'],
      '395, 476, um 550 und 1204.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Krönung, Salbung und Herrschaftszeichen (gym)
// ---------------------------------------------------------------------------
const OTTO_BILD = {
  src: '/history/ge-erg-otto3-evangeliar.jpg',
  alt: 'Buchmalerei: Ein Mann sitzt unter einem Dach, links und rechts von ihm stehen je zwei Männer',
  attribution: 'Evangeliar Ottos III., Reichenauer Schule, um 1000, gemeinfrei, Wikimedia Commons',
  width: 500,
  height: 566,
}
const OTTO_SOURCE = {
  author: 'Reichenauer Buchmaler',
  title: 'Herrscherbild aus dem Evangeliar Ottos III.',
  year: 1000,
  reference: 'Bayerische Staatsbibliothek, München',
  kind: 'original' as const,
}

const ZEICHEN = ergTopic('herrschaftszeichen', 'Krönung, Salbung und Herrschaftszeichen', 'gym', 'Reichskleinodien', [
  [
    'bild-zeichen',
    'Buchmaler zeigten Herrscher mit Zeichen ihrer Würde. Jedes Zeichen sagt etwas über seine Macht.',
    source({
      mode: 'image',
      question: 'Ordne den markierten Gegenständen im Herrscherbild ihre Namen zu.',
      source: OTTO_SOURCE,
      image: OTTO_BILD,
      points: [
        { x: 50, y: 19, meaning: 'Krone', detail: 'auf dem Kopf' },
        { x: 32, y: 24, meaning: 'Zepter mit Vogel', detail: 'in der rechten Hand des Herrschers' },
        { x: 71, y: 35, meaning: 'Reichsapfel mit Kreuz', detail: 'in der linken Hand des Herrschers' },
        { x: 52, y: 90, meaning: 'Fußschemel am Thron', detail: 'unten in der Mitte' },
      ],
      solution: 'Krone, Zepter, Reichsapfel, Fußschemel',
      explanation: 'Krone, Zepter und Reichsapfel sind die bekanntesten Herrschaftszeichen. Der erhöhte Thron mit Schemel hebt den Herrscher hervor.',
    }),
  ],
  [
    'bild-gruppen',
    'Auf Herrscherbildern stehen oft wichtige Gruppen neben dem Thron. Ihre Kleidung und Gegenstände verraten ihre Aufgabe.',
    source({
      mode: 'image',
      question: 'Welche Gruppen stehen neben dem Herrscher? Ordne zu.',
      source: OTTO_SOURCE,
      image: OTTO_BILD,
      points: [
        { x: 14, y: 52, meaning: 'Geistliche, die das geistliche Amt vertreten', detail: 'linke Seite' },
        { x: 84, y: 52, meaning: 'Weltliche Große mit Waffen', detail: 'rechte Seite' },
        { x: 50, y: 45, meaning: 'Der Herrscher, größer und erhöht dargestellt', detail: 'Mitte' },
      ],
      distractors: ['Bauern bei der Ernte', 'Händler auf dem Markt'],
      solution: 'links Geistliche, rechts Krieger, Mitte Herrscher',
      explanation: 'Geistliche und Krieger zeigen, auf wen sich die Herrschaft stützt. Der Herrscher ist am größten.',
    }),
  ],
  [
    'ritual-ablauf',
    'Der Geschichtsschreiber Widukind berichtet über die Königserhebung Ottos I. in Aachen. Er schrieb etwa 30 Jahre später und malte manches aus.',
    sort(
      'Ordne die Schritte der Königserhebung in Aachen nach Widukinds Bericht.',
      ['Die weltlichen Großen setzen den Herrscher auf den Thron und huldigen ihm', 'In der Kirche wird die Zustimmung des Volkes erbeten', 'Der Erzbischof überreicht Schwert, Mantel und Zepter', 'Salbung und Krönung', 'Beim Festmahl dienen Herzöge als Hofbeamte'],
      'Huldigung, Zustimmung, Übergabe der Zeichen, Salbung und Krönung, dann das Festmahl.',
    ),
  ],
  [
    'salbung',
    'Bei der Königserhebung goss der Erzbischof geweihtes Öl auf den neuen König. Schon die Bibel berichtet von gesalbten Königen.',
    mc(
      'Was sollte die Salbung mit geweihtem Öl ausdrücken?',
      'Der König ist von Gott erwählt',
      ['Der König ist nun Priester', 'Der König erlässt keine Gesetze', 'Der König dient dem Volk'],
      'Die Salbung gab der Herrschaft einen religiösen Charakter.',
    ),
  ],
  [
    'zeichen-match',
    'Herrschaftszeichen sind Gegenstände mit festem Sinn. Wer sie besaß, galt leichter als rechtmäßiger Herrscher.',
    match(
      'Ordne jedem Zeichen seine Bedeutung zu.',
      [
        ['Reichsapfel', 'Herrschaft über die Welt im christlichen Glauben'],
        ['Zepter', 'Zeichen der Befehls- und Richtergewalt'],
        ['Schwert', 'Pflicht, Reich und Kirche zu schützen'],
        ['Krönungsmantel', 'Kostbares Gewand, das die Würde sichtbar macht'],
      ],
      'Erlaubnis zum Handeln auf dem Markt',
      'Jedes Zeichen verweist auf eine Aufgabe oder Würde des Herrschers.',
    ),
  ],
  [
    'lanze',
    'Zu den Reichskleinodien gehört eine alte Lanzenspitze. Man glaubte, in ihr sei ein Nagel vom Kreuz Christi eingearbeitet.',
    word(
      'Wie heißt die Lanze, die zu den ältesten Reichskleinodien gehört und dem Träger Sieg verheißen sollte?',
      ['Heilige Lanze', 'die Heilige Lanze'],
      'Die Heilige Lanze ist das älteste Stück der Reichskleinodien.',
    ),
  ],
  [
    'lanze-kritik',
    'Heutige Untersuchungen prüfen, was über die Lanze erzählt wird. Sie gleichen den Gegenstand mit den Berichten ab.',
    source({
      mode: 'evidence',
      question: 'Tippe die Sätze an, die eine kritische Prüfung der alten Erzählungen zeigen.',
      statement: 'Forscher bezweifeln manche Angaben zur Lanze.',
      source: example('Museumstext zur Lanze', 2024),
      segments: [
        { text: 'Die Lanze wurde jahrhundertelang hoch verehrt.' },
        { text: 'Der Dorn in ihrer Mitte kann nach heutiger Kenntnis kein Kreuznagel sein.', evidence: true },
        { text: 'An der Spitze fanden Forscher keine typischen Spuren eines Kampfes.', evidence: true },
        { text: 'Heute liegt sie in Wien.' },
      ],
      solution: 'Sätze 2 und 3',
      explanation: 'Die Untersuchungen stellen Legenden zu Reliquie und Schlacht in Frage.',
    }),
  ],
  [
    'aufbewahrung',
    'Heute sind die Reichskleinodien in einer Schatzkammer ausgestellt. Die Sammlung ging im Lauf der Jahrhunderte durch mehrere Städte.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Die Reichskleinodien liegen heute in der Schatzkammer der Hofburg. Tippe die Stadt an, in der die Hofburg steht.',
      places: ['wien', 'berlin', 'hamburg', 'koeln'],
      targets: ['wien'],
      solution: 'Wien',
      explanation: 'Die Schatzkammer der Wiener Hofburg verwahrt die Reichskleinodien.',
    }),
  ],
  [
    'mundschenk',
    'Beim Festmahl nach der Königserhebung Ottos I. übernahmen Herzöge feierliche Hofämter. Einer von ihnen reichte dem König die Getränke.',
    word(
      'Wie nennt man das Hofamt, dessen Inhaber dem König beim Festmahl die Getränke reicht? Das Wort beginnt mit „Mund…“.',
      ['Mundschenk', 'der Mundschenk'],
      'Der Mundschenk kümmerte sich um die Getränke. 936 übte Herzog Hermann von Schwaben dieses Amt aus.',
    ),
  ],
  [
    'kontinuitaet',
    'Herrscher achteten bei großen Festen genau auf Ort und Kleidung. Beides konnten alle Anwesenden sehen und deuten.',
    mc(
      'Otto I. ließ sich 936 in Aachen erheben und trug fränkische Kleidung. Was wollte er damit zeigen?',
      'Er sieht sich als Nachfolger in der Tradition Karls des Großen',
      ['Er will mit der Tradition der Karolinger brechen', 'Er verzichtet auf den Anspruch über das Reich', 'Er sieht sich als Nachfolger eines römischen Senators'],
      'Ort und Kleidung sollten an Karl den Großen anknüpfen.',
    ),
  ],
  [
    'mahl',
    'Beim Festmahl übernahmen die Herzöge feierliche Ämter am Hof. Diese Dienste waren für alle sichtbar.',
    cause(
      'Ordne bei Ritualen der Herrschaft jedem Handeln seine Wirkung zu.',
      [
        ['Herzöge dienen dem König beim Mahl', 'Alle sehen: Sie erkennen seinen Rang an'],
        ['Große huldigen dem neuen König', 'Er gewinnt ihre Treue vor Zeugen'],
        ['Der Erzbischof salbt den König', 'Die Herrschaft erhält eine religiöse Weihe'],
        ['Der König empfängt das Schwert', 'Er übernimmt den Auftrag zum Schutz'],
      ],
      'Rituale machten Bindungen und Pflichten vor allen sichtbar.',
    ),
  ],
  [
    'quelle-darstellung',
    'Berichte von Zeitgenossen können Vorbilder einfließen lassen. Wer sie liest, fragt nach Entstehungszeit und Absicht.',
    source({
      mode: 'text',
      question: 'Wie sollte man Widukinds Bericht über die Krönung lesen? Ordne die Aussagen ein.',
      source: example('Notizen zu Widukind von Corvey', 2024),
      categories: ['Stärkt das Vertrauen', 'Mahnt zur Vorsicht'],
      segments: [
        { text: 'Er lebte in der Zeit der Ottonen und kannte den Hof.', category: 'Stärkt das Vertrauen' },
        { text: 'Er schrieb erst Jahrzehnte nach dem Ereignis.', category: 'Mahnt zur Vorsicht' },
        { text: 'Er nennt Namen der beteiligten Erzbischöfe.', category: 'Stärkt das Vertrauen' },
        { text: 'Er könnte Einzelheiten aus einer späteren Krönung übernommen haben.', category: 'Mahnt zur Vorsicht' },
        { text: 'Die Handschrift ist in Latein.' },
      ],
      solution: 'Vertrauen: Sätze 1 und 3; Vorsicht: Sätze 2 und 4',
      explanation: 'Nähe zum Geschehen spricht für ihn, der zeitliche Abstand und mögliche Übernahmen mahnen zur Vorsicht.',
    }),
  ],
  [
    'legitimation',
    'Ein Herrscher musste vor allen als rechtmäßig erscheinen. Dazu reichte Gewalt allein nicht.',
    classify(
      'Woher kam die Legitimation? Ordne zu.',
      ['Weltliche Zustimmung', 'Religiöse Weihe'],
      [
        ['Die Großen huldigen dem König', 0],
        ['Salbung durch den Erzbischof', 1],
        ['Zustimmung der Versammelten in der Kirche', 0],
        ['Gebete und Segen bei der Krönung', 1],
      ],
      'Huldigung und Zustimmung kamen von Menschen, Salbung und Segen verliehen eine religiöse Würde.',
    ),
  ],
  [
    'insignien',
    'Für alle Herrschaftszeichen gibt es einen Fachbegriff. Er bezeichnet Gegenstände, die ein Amt sichtbar machen.',
    word(
      'Wie lautet der Fachbegriff für die Zeichen der Herrschaft wie Krone, Zepter und Reichsapfel? Er beginnt mit „Ins…“.',
      ['Insignien', 'die Insignien', 'Herrschaftsinsignien'],
      'Krone, Zepter und Reichsapfel sind Insignien.',
    ),
  ],
  [
    'besitz',
    'Auch der Besitz der Zeichen war politisch wichtig. Gegner stritten darum, wer sie in der Hand hatte.',
    mc(
      'Warum konnte es im Streit um den Thron wichtig sein, die Reichskleinodien zu besitzen?',
      'Sie zeigten, wer rechtmäßig herrscht',
      ['Ohne sie gab es kein Schwertrecht', 'Sie machten ihren Besitzer steuerfrei', 'Sie ersetzten jede Wahl der Fürsten'],
      'Die Zeichen machten den Anspruch sichtbar. Sie allein ersetzten aber keine Zustimmung.',
    ),
  ],
  [
    'krone',
    'Die Reichskrone ist reich mit Edelsteinen und Email geschmückt. Ob sie schon zur Zeit Ottos I. vorhanden war, ist nicht gesichert.',
    mc(
      'Welche Aussage über die Reichskrone ist richtig?',
      'Sie ist achteckig und ihr Alter umstritten',
      ['Sie ist ein schlichter Reif aus Holz', 'Sie gehörte dem Kaiser Augustus', 'Sie wird bis heute bei Krönungen getragen'],
      'Wann die Krone entstand, ist umstritten. Seit dem Ende des Reiches 1806 wird niemand mehr mit ihr gekrönt.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Sachzeugnisse des Spätmittelalters untersuchen (hs)
// ---------------------------------------------------------------------------
const SACHZEUGNISSE = ergTopic('sachzeugnisse', 'Sachzeugnisse des Spätmittelalters untersuchen', 'hs', 'Quelle (Geschichtswissenschaft)', [
  [
    'arten',
    'Die Menschen im Spätmittelalter hinterließen viele Spuren. Manche kann man in der Hand halten, andere stehen in der Stadt.',
    classify(
      'Ist das eine Sachquelle oder etwas Anderes? Ordne zu.',
      ['Sachquelle aus dem Mittelalter', 'Keine Sachquelle aus der Zeit'],
      [
        ['Lederschuh aus einer Abfallgrube', 0],
        ['Stadtmauer aus Backstein', 0],
        ['Ein Ritterfilm von heute', 1],
        ['Pilgerzeichen aus Blei und Zinn', 0],
        ['Ein neues Spielzeug-Schwert', 1],
      ],
      'Schuh, Mauer und Pilgerzeichen stammen aus der Zeit. Film und Spielzeug sind neu gemacht.',
    ),
    ['pilger'],
  ],
  [
    'schritte',
    'Wer einen Gegenstand untersucht, geht am besten in festen Schritten vor. Erst schaut man genau hin, dann deutet man.',
    sort(
      'Ordne die Schritte beim Untersuchen eines alten Gegenstands.',
      ['Gegenstand ansehen und beschreiben', 'Fundort, Material und Größe notieren', 'Vermuten, wozu er diente', 'Vermutung mit Fachleuten und Büchern prüfen'],
      'Beschreiben, Angaben sammeln, vermuten und prüfen.',
    ),
  ],
  [
    'kann-nicht',
    'Ein Gegenstand kann nicht sprechen. Er zeigt, was Menschen benutzten, aber nicht alles über ihre Gedanken.',
    classify(
      'Was kann man an einem mittelalterlichen Schuh erkennen, was nicht?',
      ['Am Schuh erkennbar', 'Allein am Schuh nicht erkennbar'],
      [
        ['Aus welchem Material er ist', 0],
        ['Wie er zusammengenäht wurde', 0],
        ['Wie der Träger mit Vornamen hieß', 1],
        ['Was der Träger abends geträumt hat', 1],
        ['Ob die Sohle abgelaufen ist', 0],
      ],
      'Material, Nähte und Abnutzung sieht man. Namen und Gedanken verrät der Schuh nicht.',
    ),
  ],
  [
    'vor-nach',
    'Gegenstände und Texte ergänzen sich. Jede Art von Quelle hat Stärken und Schwächen.',
    source({
      mode: 'text',
      question: 'Sachquellen: Was ist eine Stärke, was eine Schwäche?',
      source: example('Lernplakat', 2024),
      categories: ['Stärke', 'Schwäche'],
      segments: [
        { text: 'Man sieht Größe und Material ganz genau.', category: 'Stärke' },
        { text: 'Die Absicht des Herstellers bleibt oft unklar.', category: 'Schwäche' },
        { text: 'Sie zeigt auch Dinge, die niemand aufschrieb.', category: 'Stärke' },
        { text: 'Vieles ist zerbrochen oder ganz verloren.', category: 'Schwäche' },
        { text: 'Wir besuchen am Freitag ein Museum.' },
      ],
      solution: 'Stärken: Sätze 1 und 3; Schwächen: Sätze 2 und 4',
      explanation: 'Gegenstände zeigen den Alltag genau, erzählen aber wenig über Absichten, und vieles fehlt.',
    }),
  ],
  [
    'pilgerzeichen',
    'Pilger trugen kleine Plaketten aus Metall an Hut oder Mantel. Sie zeigten, wohin sie gereist waren.',
    word(
      'Wie heißen die kleinen Plaketten, die Pilger als Zeichen ihrer Reise an Hut oder Kleidung trugen?',
      ['Pilgerzeichen', 'Pilgerabzeichen', 'die Pilgerzeichen'],
      'Pilgerzeichen waren Erinnerung und Zeichen der Reise.',
    ),
    ['pilger'],
  ],
  [
    'pilgerzeichen-nutzen',
    'Pilgerzeichen findet man zum Beispiel in Gräbern. Seit dem 14. Jahrhundert wurden manche auch auf Kirchenglocken mitgegossen.',
    mc(
      'Was verraten Pilgerzeichen, die man in einer weit entfernten Stadt findet?',
      'Menschen reisten weit zu heiligen Orten',
      ['Im Mittelalter gab es keine Reisen', 'Alle Städte lagen direkt nebeneinander', 'Nur Könige durften Pilgerzeichen tragen'],
      'Funde an fremden Orten zeigen die Wege der Pilger.',
    ),
    ['pilger'],
  ],
  [
    'roland',
    'In vielen Städten Sachsen-Anhalts steht eine große Ritterfigur mit erhobenem Schwert auf dem Markt. Sie steht für Rechte der Stadt.',
    word(
      'Wie heißt die Figur eines Ritters mit Schwert auf dem Marktplatz, die für die Rechte einer Stadt steht?',
      ['Roland', 'ein Roland', 'Rolandstatue', 'Rolandfigur', 'der Roland'],
      'Der Roland war Zeichen für Markt- und Gerichtsrechte.',
    ),
    ['roland'],
  ],
  [
    'roland-karte',
    'Ritterfiguren auf Marktplätzen stehen in mehreren Orten Sachsen-Anhalts. Eine besonders große steht in der Altmark.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Stendal mit seinem Roland liegt im Norden von Sachsen-Anhalt. Tippe den passenden Punkt an.',
      places: [
        { id: 'stendal', name: 'Stendal', lon: 11.86, lat: 52.6 },
        'muenchen',
        'koeln',
        'wien',
      ],
      targets: ['stendal'],
      solution: 'Stendal in der Altmark',
      explanation: 'Stendal liegt im Norden Sachsen-Anhalts, die anderen Städte viel weiter weg.',
    }),
    ['roland'],
  ],
  [
    'bauwerke',
    'Auch Häuser und Mauern sind Sachquellen. Ihre Form verrät viel über das Leben der Zeit.',
    match(
      'Ordne jedem Bauwerk die Aussage zu, die es erlaubt.',
      [
        ['Stadtmauer mit Tor', 'Die Stadt wollte sich schützen und Zugänge kontrollieren'],
        ['Rathaus', 'Ein Rat regelte Angelegenheiten der Stadt'],
        ['Speicher am Fluss', 'Waren wurden gelagert und gehandelt'],
        ['Kirche mit hohem Turm', 'Glaube und Ansehen der Stadt waren wichtig'],
      ],
      'Alle Menschen wählten hier ein Parlament',
      'Bauwerke zeigen Schutz, Verwaltung, Handel und Glauben.',
    ),
  ],
  [
    'ausstellung-schild',
    'In Museen steht zu jedem Stück ein kurzes Schild. Es hilft Besuchern, den Gegenstand zu verstehen.',
    multi(
      'Was gehört auf ein gutes Schild neben einem Ausstellungsstück? Wähle zwei.',
      ['Was es ist und woraus es besteht', 'Wann und wo es gefunden oder benutzt wurde'],
      ['Eine ausgedachte Geschichte, als wäre sie wahr', 'Was die Vitrine gekostet hat', 'Welches Stück dem Aufseher am besten gefällt'],
      'Art, Material, Alter und Herkunft helfen beim Verstehen.',
    ),
  ],
  [
    'ausstellung-ablauf',
    'Eine kleine Ausstellung in der Schule braucht einen Plan. Zuerst wählt man ein Thema und passende Stücke.',
    sort(
      'Ordne die Schritte, um eine kleine Ausstellung zu gestalten.',
      ['Thema und Leitfrage festlegen', 'Passende Stücke auswählen', 'Schilder mit Erklärungen schreiben', 'Besucher durch die Ausstellung führen'],
      'Erst das Thema, dann die Stücke, die Schilder und zum Schluss die Führung.',
    ),
  ],
  [
    'erhaltung',
    'Alte Gegenstände aus Stoff, Holz oder Leder gehen leicht kaputt. Licht, Feuchte und Berührung schaden ihnen.',
    cause(
      'Warum werden alte Stücke geschützt? Ordne Ursache und Folge.',
      [
        ['Helles Licht fällt auf alte Stoffe', 'Die Farben bleichen aus'],
        ['Die Luft ist sehr feucht', 'Holz und Leder können faulen oder schimmeln'],
        ['Viele Menschen fassen ein Stück an', 'Die Oberfläche nutzt sich ab'],
        ['Ein Haus steht unter Denkmalschutz', 'Man darf es nicht einfach abreißen'],
      ],
      'Vitrinen, gedämpftes Licht, richtige Luft und Denkmalschutz helfen beim Erhalten.',
    ),
  ],
  [
    'digital',
    'Manche Museen zeigen Stücke als 3D-Modell am Bildschirm. Das hat Vorteile und Grenzen.',
    classify(
      'Vorteil oder Nachteil einer digitalen Darstellung?',
      ['Vorteil', 'Nachteil'],
      [
        ['Man kann das Stück von allen Seiten drehen, ohne es zu beschädigen', 0],
        ['Menschen weit weg können es ansehen', 0],
        ['Man spürt Gewicht und Oberfläche nicht', 1],
        ['Ein Computer oder Internet ist nötig', 1],
      ],
      'Digital ist schonend und erreichbar, aber man fühlt das Original nicht.',
    ),
  ],
  [
    'muenze',
    'Auch Münzen aus dem Mittelalter sind wichtige Sachquellen. Sie tragen oft Bilder, Zeichen und kurze Schriften.',
    mc(
      'Was kann man aus einer mittelalterlichen Münze am ehesten erfahren?',
      'Wer das Recht hatte, Münzen zu prägen',
      ['Was der Käufer mit ihr kaufen wollte', 'Welche Farbe sein Hemd hatte', 'Wie das Wetter beim Prägen war'],
      'Bilder und Zeichen verweisen auf den Münzherrn.',
    ),
  ],
  [
    'rekonstruktion',
    'Manchmal bauen Fachleute Gegenstände oder Häuser nach. Ein Nachbau beruht auf Funden, ergänzt aber Lücken.',
    mc(
      'Was muss man bei einem Nachbau eines mittelalterlichen Hauses bedenken?',
      'Manches daran ist nur vermutet',
      ['Er ist so echt wie das Original', 'Er zeigt jede Einzelheit richtig', 'Er darf niemals betreten werden'],
      'Nachbauten helfen beim Vorstellen, enthalten aber Deutungen.',
    ),
  ],
  [
    'abfallgrube',
    'In alten Abfallgruben und Latrinen finden Forscher Kerne, Knochen und Scherben. Daraus schließt man auf den Alltag.',
    match(
      'Was verrät welcher Fund aus einer Grube? Ordne zu.',
      [
        ['Kirschkerne', 'Die Menschen aßen Obst'],
        ['Rinderknochen mit Schnittspuren', 'Fleisch wurde zerlegt und gegessen'],
        ['Zerbrochene Töpfe', 'Man kochte und lagerte Vorräte in Gefäßen'],
        ['Reste von Stoff und Leder', 'Kleidung und Schuhe wurden getragen'],
      ],
      'Die Menschen bauten Kartoffeln an',
      'Abfälle erzählen viel über Essen, Haushalt und Kleidung.',
    ),
  ],
])

export const GESCHICHTE_ERG_FRUEH_TEIL2: readonly GeschichteErgTopic[] = [
  UNFREIHEIT,
  AUFBEGEHREN,
  BYZANZ,
  ZEICHEN,
  SACHZEUGNISSE,
]
