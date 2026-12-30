/** Ergänzungsgruppe „teilung“, Teil 1: 1945, Wettrüsten, Nachkriegsgesellschaft, 17. Juni 1953, Runder Tisch. */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import {
  cause, classify, ergTopic, example, map, match, mc, multi, quote, scheme, sort, source, timeline, write,
} from './geschichteErgTeilungHelpers'

// ---------------------------------------------------------------------------
// 1945: Kriegsende in Asien, Gründung der UNO und die Region
// ---------------------------------------------------------------------------
const UNO_1945 = ergTopic('uno-1945', '1945: Kriegsende in Asien und Gründung der UNO', 'rs', 'Vereinte Nationen', [
  [
    'asien-reihenfolge',
    'In Europa schwiegen die Waffen schon im Mai 1945, im Pazifik wurde weitergekämpft. Erst im Spätsommer endete der Zweite Weltkrieg auch dort.',
    sort(
      'Ordne die Ereignisse des Jahres 1945 chronologisch (ältestes zuerst).',
      [
        'Kapitulation der Wehrmacht in Europa',
        'Unterzeichnung der UN-Charta',
        'Abwurf der Atombombe auf Hiroshima',
        'Abwurf der Atombombe auf Nagasaki',
        'Japan unterschreibt die Kapitulation',
      ],
      'Mai: Kriegsende in Europa. 26. Juni: UN-Charta. 6. August: Hiroshima. 9. August: Nagasaki. 2. September: Japan kapituliert.',
    ),
  ],
  [
    'asien-zeitstrahl',
    'Das letzte Kriegsjahr war voller Wendepunkte. Europa, Asien und die Diplomatie in den USA spielten dabei gleichzeitig eine Rolle.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse des Jahres 1945 auf den Zeitstrahl (Monate).',
      axis: { unit: 'date', min: '1945-03-01', max: '1945-11-30', step: 'month' },
      events: [
        { label: 'Die Wehrmacht kapituliert', date: '1945-05-01', tolerance: 0 },
        { label: 'Atombomben auf Japan', date: '1945-08-01', tolerance: 0 },
        { label: 'Die UN-Charta tritt in Kraft', date: '1945-10-01', tolerance: 0 },
      ],
      solution: 'Mai: Kapitulation der Wehrmacht; August: Atombomben; Oktober: UN-Charta in Kraft',
      explanation: 'Die Wehrmacht kapitulierte im Mai, die Atombomben fielen im August, und seit dem 24. Oktober 1945 gilt die UN-Charta.',
    }),
  ],
  [
    'uno-ziele',
    'Die Gründer der Weltorganisation hatten zwei Weltkriege vor Augen. Sie wollten Regeln, die Streit zwischen Staaten entschärfen.',
    multi(
      'Welche Aufgaben gab sich die UNO in ihrer Charta von 1945? Wähle alle passenden aus.',
      ['Den Weltfrieden und die Sicherheit wahren', 'Freundschaftliche Beziehungen zwischen Staaten fördern', 'Zusammenarbeit beim Schutz der Menschenrechte'],
      ['Eine gemeinsame Regierung für alle Staaten bilden', 'Die Grenzen aller Staaten neu festlegen'],
      'Die UNO ist ein Zusammenschluss selbstständiger Staaten. Sie soll Frieden sichern, Beziehungen fördern und bei Menschenrechten zusammenarbeiten, regiert aber nicht über die Staaten.',
    ),
  ],
  [
    'voelkerbund',
    'Schon nach dem Ersten Weltkrieg gab es eine internationale Friedensorganisation. Sie konnte den nächsten großen Krieg nicht verhindern.',
    write(
      'Die UNO trat 1945 die Nachfolge einer Friedensorganisation an, die nach dem Ersten Weltkrieg gegründet worden war. Wie hieß diese?',
      ['Völkerbund', 'der Völkerbund', 'Voelkerbund'],
      'Der Völkerbund hatte Aggressionen nicht stoppen können. Aus seinem Scheitern zogen die Gründer der UNO Lehren.',
    ),
  ],
  [
    'gruendung-begriffe',
    'Die neue Organisation entstand in mehreren Schritten. Auf eine Erklärung im Krieg folgten Beratungen, Unterschrift und Geltung.',
    match(
      'Ordne jedem Schritt zur UNO das richtige Datum oder den richtigen Ort zu.',
      [
        ['Gründungskonferenz', 'in San Francisco'],
        ['Unterzeichnung der Charta', '26. Juni 1945'],
        ['Charta tritt in Kraft', '24. Oktober 1945'],
        ['Erste Erklärung der Verbündeten', '1. Januar 1942'],
      ],
      'in Genf',
      'Schon 1942 bekannten sich 26 Staaten zu gemeinsamen Zielen. Die Konferenz in San Francisco endete mit der Unterschrift, im Oktober trat die Charta in Kraft. In Genf saß der Völkerbund.',
    ),
  ],
  [
    'ratifizierung',
    'Zwischen der Unterschrift unter einen Vertrag und seiner Geltung kann Zeit liegen. Das Völkerrecht kennt dafür mehrere Schritte.',
    mc(
      'Die UN-Charta wurde im Juni 1945 unterzeichnet. Warum galt sie erst ab Oktober?',
      'Wichtige Staaten und die Mehrheit mussten sie erst bestätigen',
      ['Japan musste vorher dem Vertrag zustimmen', 'Der Völkerbund musste ihn zuerst genehmigen', 'Die deutschen Besatzungszonen mussten mitstimmen'],
      'Ratifizieren heißt: Ein Staat bestätigt den unterschriebenen Vertrag. Erst als die fünf großen Mächte und die Mehrheit das getan hatten, trat die Charta in Kraft.',
    ),
  ],
  [
    'veto',
    'Im Sicherheitsrat sitzen einige Staaten dauerhaft. Ihre Zustimmung ist für wichtige Beschlüsse nötig.',
    classify(
      'Ständiges Mitglied des Sicherheitsrats seit 1945 oder nicht? Ordne die Staaten zu.',
      ['Ständiges Mitglied', 'Kein ständiges Mitglied'],
      [['USA', 0], ['Sowjetunion (heute Russland)', 0], ['China', 0], ['Deutschland', 1], ['Japan', 1], ['Frankreich', 0], ['Italien', 1], ['Großbritannien', 0]],
      'Die fünf ständigen Mitglieder gehörten zu den Siegern des Krieges. Jedes kann mit seinem Nein einen Beschluss verhindern. Deutschland und Japan waren damals Kriegsgegner.',
    ),
  ],
  [
    'deutschland-beitritt',
    'Die Kriegsgegner von 1945 wurden nicht sofort Mitglied. Für Deutschland spielte außerdem die Teilung eine Rolle.',
    mc(
      'Wann wurden die Bundesrepublik und die DDR Mitglieder der UNO?',
      'Beide Staaten 1973, nach ihrem Grundlagenvertrag',
      ['Nur die Bundesrepublik 1949, die DDR nie', 'Beide Staaten 1945 bei der Gründung', 'Erst nach der Einheit 1990 als ein Staat'],
      'Erst als beide Staaten ihr Nebeneinander vertraglich geregelt hatten, traten sie 1973 der UNO bei.',
    ),
  ],
  [
    'kriegsende-region',
    'Im April 1945 rückten US-Truppen in große Teile des heutigen Sachsen-Anhalt ein, etwa nach Halle. Im Sommer wechselte die Besatzung.',
    map({
      mode: 'select',
      map: 'deutschland-1945',
      question: 'Zu welcher Besatzungszone gehörte das Gebiet des heutigen Sachsen-Anhalt ab Juli 1945? Tippe die Zone an.',
      targets: ['sowjetisch'],
      solution: 'Sowjetische Zone',
      explanation: 'Die Alliierten hatten die Zonen schon vor Kriegsende abgesprochen. Die US-Truppen zogen deshalb ab, und im Juli 1945 übernahm die sowjetische Militärverwaltung.',
    }),
  ],
  [
    'region-ablauf',
    'Das Kriegsende war vor Ort kein einzelner Tag. In vielen Städten folgten auf Kämpfe zwei verschiedene Besatzungsmächte.',
    sort(
      'Ordne die Ereignisse rund um das Kriegsende in Sachsen-Anhalt chronologisch (ältestes zuerst).',
      [
        'US-Truppen besetzen Halle und den Westen Magdeburgs',
        'Die Wehrmacht kapituliert',
        'US-Truppen ziehen ab, die Rote Armee rückt nach',
        'Aus der Provinz wird das Land Sachsen-Anhalt',
        'Das Land wird in Bezirke aufgeteilt',
      ],
      'April 1945 Einmarsch, Mai 1945 Kapitulation, Juli 1945 Besatzungswechsel, 1947 Land, 1952 Bezirke.',
    ),
  ],
  [
    'atombombe-quelle',
    'Der Einsatz der Atombombe ist bis heute umstritten. Viele Menschen starben sofort, noch mehr an den Folgen der Strahlung.',
    source({
      mode: 'text',
      question: 'Ein erfundenes Schülerreferat zum Kriegsende in Japan: Markiere Tatsachenaussagen und Bewertungen.',
      source: example('Referat „August 1945“', 2024),
      categories: ['Tatsachenaussage', 'Bewertung'],
      segments: [
        { text: 'Am 6. August 1945 warfen die USA eine Atombombe auf Hiroshima ab.', category: 'Tatsachenaussage' },
        { text: 'Ich finde, so eine Waffe hätte niemals eingesetzt werden dürfen.', category: 'Bewertung' },
        { text: 'Zuerst möchte ich meine Gliederung vorstellen.' },
        { text: 'Drei Tage später folgte der Angriff auf Nagasaki.', category: 'Tatsachenaussage' },
        { text: 'Das war das schrecklichste Ereignis des ganzen Jahrhunderts.', category: 'Bewertung' },
      ],
      solution: 'Tatsachen: Hiroshima am 6. August, Nagasaki drei Tage später. Bewertungen: nie einsetzen, schrecklichstes Ereignis.',
      explanation: 'Daten und Ereignisse lassen sich überprüfen. „Ich finde“ und „das schrecklichste“ sind Urteile, die man begründen muss.',
    }),
  ],
  [
    'sowjet-japan',
    'Im August 1945 geriet Japan von mehreren Seiten unter Druck. Neben den Atombomben griff eine weitere Macht in den Krieg in Asien ein.',
    mc(
      'Welcher Staat erklärte Japan im August 1945 zusätzlich den Krieg und griff in der Mandschurei an?',
      'Die Sowjetunion',
      ['Die Niederlande', 'Die Türkei', 'Die Schweiz'],
      'Die Sowjetunion hatte das auf den Konferenzen der Alliierten zugesagt. Ihr Angriff nahm Japan die Hoffnung auf eine Vermittlung.',
    ),
  ],
  [
    'hiroshima',
    'Im August 1945 setzte erstmals ein Staat eine Atombombe gegen eine Stadt ein. Drei Tage später folgte ein zweiter Angriff auf Nagasaki.',
    write(
      'Auf welche japanische Stadt fiel am 6. August 1945 die erste Atombombe?',
      ['Hiroshima'],
      'Die Stadt wurde weitgehend zerstört. Viele Überlebende litten noch Jahrzehnte an den Folgen der Strahlung.',
    ),
  ],
  [
    'uno-quelle',
    'Der Vorspruch der Charta beginnt mit den Völkern der Vereinten Nationen. Er begründet, warum die Organisation entstand.',
    quote(
      'Was war laut diesem Auszug der wichtigste Anlass für die Gründung?',
      '„[…] künftige Geschlechter vor der Geißel des Krieges zu bewahren, die zweimal zu unseren Lebzeiten unsagbares Leid über die Menschheit gebracht hat […]“',
      'UN-Charta, Präambel, 1945 (deutsche Übersetzung)',
      'Die Erfahrung von zwei Weltkriegen',
      ['Der Streit um die Atomenergie', 'Die Teilung Deutschlands', 'Eine weltweite Wirtschaftskrise'],
      '„Zweimal zu unseren Lebzeiten“ meint die beiden Weltkriege. Die Teilung Deutschlands gab es 1945 als zwei Staaten noch nicht.',
    ),
  ],
  [
    'folgen-zusammen',
    'Das Jahr 1945 veränderte die Welt in vielen Richtungen zugleich. Manche Folgen wirken bis heute.',
    cause(
      'Verbinde jedes Ereignis von 1945 mit seiner Folge.',
      [
        ['Die Alliierten besetzen Deutschland in Zonen', 'Im Osten und Westen entstehen später verschiedene Ordnungen'],
        ['Die USA setzen Atombomben ein', 'Atomwaffen werden zum Thema der Weltpolitik'],
        ['50 Staaten unterzeichnen die Charta', 'Ein Forum für Verhandlungen zwischen Staaten entsteht'],
        ['Japan kapituliert', 'Der Zweite Weltkrieg endet auch in Asien'],
      ],
      'Besatzung, neue Waffen und neue Organisation prägten die Nachkriegszeit. Der Krieg endete in Asien erst Monate nach dem Kriegsende in Europa.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Wettstreit der Systeme, Wettrüsten, Friedensbewegung
// ---------------------------------------------------------------------------
const WETTRUESTEN = ergTopic('wettruesten', 'Wettstreit der Systeme, Wettrüsten und Friedensbewegung', 'rs', 'Wettrüsten', [
  [
    'waffen-zeitstrahl',
    'Nach 1945 wollten beide Supermächte bei Waffen und Technik vorne liegen. Jeder Schritt des einen löste Antworten des anderen aus.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen des Wettrüstens auf den Zeitstrahl.',
      axis: { min: 1940, max: 1990, step: 1, tickStep: 10 },
      events: [
        { label: 'Erste Atombombe der Sowjetunion', year: 1949, tolerance: 2 },
        { label: 'Sputnik kreist um die Erde', year: 1957, tolerance: 2 },
        { label: 'Krise um Raketen auf Kuba', year: 1962, tolerance: 1 },
        { label: 'Erste Menschen auf dem Mond', year: 1969, tolerance: 2 },
        { label: 'Vertrag über Mittelstreckenraketen', year: 1987, tolerance: 2 },
      ],
      solution: '1949 sowjetische Atombombe, 1957 Sputnik, 1962 Kubakrise, 1969 Mondlandung, 1987 INF-Vertrag',
      explanation: 'Auf die Atombombe folgte der Wettlauf im All. Die Kubakrise zeigte die Gefahr, der INF-Vertrag von 1987 sorgte erstmals dafür, dass eine ganze Gruppe von Atomraketen verschrottet wurde.',
    }),
  ],
  [
    'gleichgewicht',
    'Der Ausdruck stammt aus der Zeit, als beide Supermächte viele Atomwaffen besaßen. Er beschreibt eine sehr unsichere Art von Frieden.',
    mc(
      'Was bedeutet „Gleichgewicht des Schreckens“?',
      'Keiner greift an, weil sonst beide Seiten vernichtet würden',
      ['Beide Seiten haben ihre Armeen abgeschafft', 'Ein Gericht entscheidet über jeden Streit der Mächte', 'Nur ein Staat besitzt Waffen und schützt alle'],
      'Die Angst vor dem Gegenschlag sollte einen Krieg verhindern. Sicher war das nicht: Ein Irrtum konnte reichen.',
    ),
  ],
  [
    'systemvergleich',
    'Der Kalte Krieg war nicht nur ein Streit um Waffen. Beide Seiten wollten zeigen, dass ihre Ordnung besser ist.',
    classify(
      'Wettstreit der Systeme: Zu welcher Seite gehört das Merkmal?',
      ['Westblock', 'Ostblock'],
      [
        ['Mehrere Parteien stehen zur Wahl', 0], ['Eine Partei führt den Staat', 1], ['Marktwirtschaft mit Privatbetrieben', 0],
        ['Staatliche Pläne lenken die Wirtschaft', 1], ['NATO als Bündnis', 0], ['Warschauer Pakt als Bündnis', 1],
      ],
      'Im Westen galten Wahlen zwischen Parteien und Marktwirtschaft, im Osten die Führung der kommunistischen Partei und Planwirtschaft. Jede Seite hatte ihr Militärbündnis.',
    ),
  ],
  [
    'weltraum',
    'Raketen, die Satelliten tragen, können auch Sprengköpfe tragen. Deshalb war der Weltraum politisch so wichtig.',
    write(
      'Wie hieß der erste künstliche Satellit, den die Sowjetunion 1957 ins All schickte?',
      ['Sputnik', 'Sputnik 1', 'Sputnik I'],
      'Der Start am 4. Oktober 1957 schockierte den Westen. Die USA steckten danach viel mehr Geld in Forschung und Schulen.',
    ),
  ],
  [
    'sputnik-folgen',
    'Ein einzelner technischer Erfolg konnte politische Wellen schlagen. Der Schock im Westen führte zu neuen Programmen.',
    cause(
      'Verbinde Ursache und Wirkung im Wettstreit der Supermächte.',
      [
        ['Die Sowjetunion startet Sputnik', 'Die USA fördern Forschung und Bildung stärker'],
        ['Die USA besitzen zuerst die Atombombe', 'Die Sowjetunion entwickelt eine eigene'],
        ['1962 stehen sowjetische Raketen auf Kuba', 'Die Welt steht kurz vor einem Atomkrieg'],
        ['Die Rüstung verschlingt viel Geld', 'Für Wohnen und Konsum bleibt weniger übrig'],
      ],
      'Jeder Schritt rief eine Antwort hervor. Die Kosten belasteten vor allem die Wirtschaft des Ostblocks.',
    ),
  ],
  [
    'protestformen',
    'In den 1980er Jahren protestierten viele Menschen gegen neue Raketen. Sie nutzten ganz verschiedene Wege.',
    match(
      'Friedensbewegung: Ordne jeder Aktion die Beschreibung zu.',
      [
        ['Ostermarsch', 'Mehrtägiger Protestzug an den Feiertagen im Frühjahr'],
        ['Krefelder Appell 1980', 'Unterschriftensammlung gegen neue Raketen'],
        ['Hofgartendemonstration 1981', 'Große Kundgebung in der Stadt Bonn'],
        ['Menschenkette 1983', 'Demonstrierende halten sich über weite Strecken an den Händen'],
      ],
      'Geheime Verhandlung zweier Regierungen',
      'Die Friedensbewegung war breit: Märsche, Unterschriften, Kundgebungen und Ketten. In Bonn kamen 1981 rund 300 000 Menschen zusammen.',
    ),
  ],
  [
    'nato-doppelbeschluss',
    'Die Sowjetunion stationierte in den 1970er Jahren neue Mittelstreckenraketen. Die NATO reagierte 1979 mit einem Beschluss aus zwei Teilen.',
    multi(
      'Was sah der NATO-Doppelbeschluss von 1979 vor? Wähle die zwei Teile.',
      ['Verhandlungen über den Abbau anbieten', 'Sonst neue US-Raketen in Westeuropa aufstellen'],
      ['Alle Atomwaffen sofort verschrotten', 'Die DDR in die NATO aufnehmen', 'Den Warschauer Pakt militärisch angreifen'],
      'Zwei Wege zugleich: reden und, falls das scheitert, nachrüsten. Gerade die Nachrüstung löste die Proteste aus.',
    ),
  ],
  [
    'schwerter-ddr',
    'In der DDR gab es nur eine staatlich gelenkte Friedenspolitik. Unabhängige Gruppen fanden oft unter dem Dach der Kirche Raum.',
    quote(
      'Ein biblisches Bild wurde um 1980 zum Zeichen der unabhängigen Friedensbewegung in der DDR. Was fordert es?',
      '„Schwerter zu Pflugscharen“',
      'Losung nach dem Prophetenbuch Micha',
      'Waffen in Werkzeuge für friedliche Arbeit verwandeln',
      ['Landwirte bewaffnen, damit sie sich wehren', 'Neue Panzer für die Nationale Volksarmee bauen', 'Das Ackerland in Staatsbesitz überführen'],
      'Die Pflugschar ist Teil des Pflugs: Aus Kriegsgerät soll Gerät für die Arbeit werden. Der Aufnäher machte Träger für die Staatsmacht verdächtig.',
    ),
  ],
  [
    'staat-reaktion',
    'Die Friedenspolitik verstand die SED als Sache von Partei und Staat. Um 1980 entstanden trotzdem Gruppen mit eigenen Zeichen.',
    mc(
      'Wie reagierte die SED auf den Aufnäher „Schwerter zu Pflugscharen“?',
      'Sie ging gegen Träger vor und setzte sie unter Druck',
      ['Sie verteilte ihn als offizielles Staatsabzeichen', 'Sie ließ ihn als Werbung für die Armee drucken', 'Sie beachtete ihn überhaupt nicht und blieb neutral'],
      'Wer ein eigenes Zeichen trug, entzog sich der staatlichen Deutung. Jugendliche mussten den Aufnäher oft entfernen.',
    ),
  ],
  [
    'stimmen-nachruestung',
    'Um 1982 stritten viele Familien über die neuen Raketen. Beide Seiten beriefen sich auf den Frieden.',
    source({
      mode: 'text',
      question: 'Erfundene Stimmen aus einer Schülerzeitung von 1982: Markiere, was für und was gegen die Nachrüstung spricht.',
      source: example('Umfrage in der Pausenhalle', 1982),
      categories: ['für Nachrüstung', 'gegen Nachrüstung'],
      segments: [
        { text: 'Nur wenn wir gleich stark sind, greift uns niemand an.', category: 'für Nachrüstung' },
        { text: 'Mit mehr Raketen wird ein Atomkrieg in Europa wahrscheinlicher.', category: 'gegen Nachrüstung' },
        { text: 'Die nächste Ausgabe erscheint nach den Ferien.' },
        { text: 'Ohne Druck verhandelt die andere Seite nicht ernsthaft.', category: 'für Nachrüstung' },
        { text: 'Das Geld für Waffen fehlt bei Schulen und Armen.', category: 'gegen Nachrüstung' },
      ],
      solution: 'Für: gleich stark sein, Druck für Verhandlungen. Gegen: höhere Kriegsgefahr, Geld fehlt anderswo.',
      explanation: 'Befürworter setzten auf Abschreckung, Gegner fürchteten die Eskalation und die Kosten. Beides waren ernsthafte Argumente.',
    }),
  ],
  [
    'entspannung-krise',
    'Spannung und Entspannung wechselten im Kalten Krieg. Nach Krisen suchten beide Seiten oft wieder das Gespräch.',
    classify(
      'Eher Krise oder eher Entspannung? Ordne die Ereignisse zu.',
      ['Krise', 'Entspannung'],
      [['Berlin-Blockade', 0], ['Kubakrise', 0], ['Heißer Draht zwischen Washington und Moskau', 1], ['Atomteststopp-Abkommen 1963', 1], ['SALT-Vertrag 1972', 1], ['Mauerbau in Berlin', 0]],
      'Nach der Kubakrise richteten die Mächte eine direkte Leitung ein und schlossen erste Verträge. Entspannung bedeutete nicht das Ende des Konflikts.',
    ),
  ],
  [
    'ketten',
    'Ohne beide Supermächte wäre kein Vertrag entstanden. Eine neue Führung in Moskau veränderte 1985 die Lage.',
    write(
      'Welcher sowjetische Parteichef unterzeichnete 1987 mit US-Präsident Reagan den Vertrag über Mittelstreckenraketen?',
      ['Gorbatschow', 'Michail Gorbatschow', 'Gorbatschov', 'Gorbachev'],
      'Gorbatschow wollte die teure Rüstung bremsen, um die Wirtschaft zu reformieren. 1987 einigte er sich mit Reagan.',
    ),
  ],
  [
    'abschreckung-begriff',
    'Wenn jede Seite weiß, dass ein Angriff einen Gegenschlag auslöst, zögert sie. Dieses Prinzip prägte die Militärplanung beider Blöcke.',
    write(
      'Wie nennt man die Strategie, den Gegner durch die Drohung mit einem Gegenschlag vom Angriff abzuhalten?',
      ['Abschreckung', 'die Abschreckung', 'nukleare Abschreckung'],
      'Die Strategie sollte den Frieden sichern, verlangte aber immer neue Waffen und barg das Risiko eines Irrtums.',
    ),
  ],
  [
    'wettlauf-begriffe',
    'Zum Wettstreit gehörten Waffen, Verträge und Protest. Jeder Begriff steht für einen anderen Teil dieser Geschichte.',
    match(
      'Ordne die Begriffe des Kalten Krieges ihrer Erklärung zu.',
      [
        ['Wettrüsten', 'Beide Seiten bauen immer mehr und bessere Waffen'],
        ['Rüstungskontrolle', 'Verträge begrenzen die Zahl oder Art der Waffen'],
        ['Abrüstung', 'Vorhandene Waffen werden tatsächlich verringert'],
        ['Friedensbewegung', 'Bürgerinnen und Bürger setzen sich gegen Krieg und Rüstung ein'],
      ],
      'Ein gemeinsames Heer aller Staaten',
      'Kontrolle begrenzt, Abrüstung baut ab, und die Friedensbewegung drängt von unten auf beides.',
    ),
  ],
  [
    'phasen-ordnen',
    'Der Rüstungswettlauf dauerte Jahrzehnte. Protestbewegungen entstanden immer dann, wenn neue Waffen drohten.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Die USA werfen Atombomben auf Japan',
        'Der erste Ostermarsch in der Bundesrepublik',
        'Die NATO beschließt den Doppelbeschluss',
        'Großkundgebung in Bonn gegen neue Raketen',
        'Der Vertrag über Mittelstreckenraketen wird unterzeichnet',
      ],
      '1945 Atombomben, 1960 erster Ostermarsch, 1979 Doppelbeschluss, 1981 Bonn, 1987 Vertrag.',
    ),
  ],
  [
    'leitfrage',
    'Eine gute Untersuchung beginnt mit einer Frage, die man mit Quellen beantworten kann. Wertende Fragen brauchen zusätzlich Maßstäbe.',
    mc(
      'Du willst prüfen, ob die Friedensbewegung Erfolg hatte. Welche Frage eignet sich am besten?',
      'Was forderte sie, und was davon änderte sich bis 1990?',
      ['Hatten die Demonstrierenden recht oder unrecht?', 'Wie viele Menschen kamen 1981 nach Bonn?', 'Welche Personen hielten in Bonn eine Rede?'],
      'Erfolg lässt sich prüfen, wenn man Ziele und Ergebnisse vergleicht. Dabei muss man auch andere Ursachen für Veränderungen bedenken.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Nachkriegsgesellschaft und Vertriebene
// ---------------------------------------------------------------------------
const NACHKRIEG = ergTopic('nachkriegsgesellschaft', 'Nachkriegsgesellschaft und Vertriebene', 'gym', 'Flucht und Vertreibung Deutscher aus Mittel- und Osteuropa 1945–1950', [
  [
    'alltag-begriffe',
    'Nach Kriegsende fehlten Wohnungen, Nahrung und Kohle. Viele Menschen mussten sich mit eigenen Wegen helfen.',
    match(
      'Ordne jedem Begriff aus der Nachkriegszeit die Erklärung zu.',
      [
        ['Hamsterfahrt', 'Fahrt aufs Land, um Lebensmittel einzutauschen'],
        ['Schwarzmarkt', 'Verbotener Handel an der Rationierung vorbei'],
        ['Zigarettenwährung', 'Tabakwaren dienen als Zahlungsmittel'],
        ['Trümmerfrauen', 'Frauen, die Schutt räumen und Steine säubern'],
      ],
      'Vom Staat ausgegebene Aktien',
      'Weil die Reichsmark wenig wert war und Waren rationiert waren, blühten Tausch und Schwarzmarkt. Beim Wiederaufbau räumten viele Frauen Trümmer.',
    ),
  ],
  [
    'alltag-ursachen',
    'Die Not hatte mehrere Ursachen, die sich gegenseitig verstärkten. Der Winter 1946/47 war besonders hart.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge im Nachkriegsdeutschland.',
      [
        ['Viele Häuser sind zerstört', 'Familien leben in Kellern, Baracken oder bei Fremden'],
        ['Lebensmittel sind rationiert', 'Tauschhandel und Schwarzmarkt blühen'],
        ['Kohle fehlt im strengen Winter', 'Viele Menschen frieren und erkranken'],
        ['Millionen Vertriebene kommen an', 'In Dörfern wird Wohnraum zwangsweise zugewiesen'],
      ],
      'Zerstörung, Mangel und Zuwanderung trafen zusammen. Die Einweisung Fremder in Häuser schuf Spannungen.',
    ),
  ],
  [
    'umsiedler-begriff',
    'Die Bezeichnung für eine Gruppe kann eine Deutung enthalten. In den beiden Teilen Deutschlands sprach man verschieden über die Neuankömmlinge.',
    mc(
      'In der Sowjetischen Besatzungszone und der DDR hießen die Vertriebenen amtlich „Umsiedler“. Was bewirkte dieses Wort vor allem?',
      'Es ließ die Zwangsmigration harmloser und endgültig erscheinen',
      ['Es gab ihnen das Recht, jederzeit zurückzukehren', 'Es befreite sie von jeder Arbeitspflicht im neuen Ort', 'Es machte sie zu Bürgern zweier Staaten zugleich'],
      'Das Wort vermied Schuldfragen gegenüber der Sowjetunion und deren Verbündeten. Öffentlich über Vertreibung zu sprechen, war unerwünscht.',
    ),
  ],
  [
    'integration-ausgrenzung',
    'Die Ankunft von Millionen Menschen veränderte Dörfer und Städte. Hilfe und Ablehnung gab es nebeneinander.',
    classify(
      'Ankommen nach 1945: Spricht die Aussage für Integration oder für Ausgrenzung?',
      ['Integration', 'Ausgrenzung'],
      [
        ['Ein Betrieb stellt die Neuen als Fachkräfte ein', 0], ['Einheimische beschimpfen Kinder wegen ihres Dialekts', 1],
        ['Ein Verein nimmt Vertriebene als Mitglieder auf', 0], ['Ein Bauer verweigert einer Familie die Kammer', 1],
        ['Neue Siedlungen entstehen mit eigenen Schulen', 0], ['Im Laden wird zuerst an Einheimische verkauft', 1],
      ],
      'Integration braucht Arbeit, Wohnung und Begegnung. Vorurteile und Konkurrenz um knappe Güter erschwerten das Ankommen.',
    ),
  ],
  [
    'zonen-karte',
    'Die Alliierten stellten 1945 Gebiete im Osten unter polnische und sowjetische Verwaltung. Von dort kamen viele Geflüchtete und Vertriebene.',
    map({
      mode: 'select',
      map: 'deutschland-1945',
      question: 'Zwei Gebiete im Osten gehörten 1945 zu keiner der vier Besatzungszonen. Sie kamen unter polnische oder sowjetische Verwaltung. Tippe beide an.',
      targets: ['oestlich-polen', 'koenigsberg'],
      solution: 'Gebiet unter polnischer Verwaltung und Gebiet um Königsberg',
      explanation: 'Östlich von Oder und Neiße stand das Land unter polnischer Verwaltung, die Region Königsberg unter sowjetischer. Die deutsche Bevölkerung musste diese Gebiete verlassen.',
    }),
  ],
  [
    'lastenausgleich',
    'Manche Familien verloren alles, andere behielten Häuser und Vermögen. Die Bundesrepublik suchte 1952 nach einem gerechteren Verhältnis.',
    mc(
      'Was war der Grundgedanke des Lastenausgleichs von 1952?',
      'Wer viel Vermögen behalten hatte, half den Geschädigten',
      ['Alle Einheimischen erhielten eine neue Wohnung', 'Die Vertriebenen zahlten für den Wiederaufbau der Städte', 'Alle Schulden aus dem Krieg wurden vom Ausland bezahlt'],
      'Eine Abgabe auf noch vorhandenes Vermögen, über viele Jahre in Raten gezahlt, finanzierte Entschädigungen und Hilfen für Geschädigte.',
    ),
  ],
  [
    'heimkehrer',
    'Viele Männer kehrten erst Jahre nach Kriegsende aus der Gefangenschaft zurück. Zu Hause hatte sich vieles verändert.',
    write(
      'Wie nennt man Menschen, die erst nach Jahren aus der Kriegsgefangenschaft in ihre Familien zurückkamen? (ein Wort)',
      ['Heimkehrer', 'Heimkehrern', 'Spätheimkehrer'],
      'Die Rückkehr war nicht nur Freude: Kinder kannten ihre Väter kaum, Frauen hatten allein entschieden. Die letzten Gefangenen aus der Sowjetunion kamen 1955 und 1956.',
    ),
  ],
  [
    'familie-quelle',
    'Erinnerungen an die Nachkriegszeit zeigen, wie verschieden das Ankommen erlebt wurde. Eine einzelne Stimme zeigt nie das Ganze.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stellen, die belegen: Die Familie fühlte sich im neuen Ort zunächst nicht willkommen.',
      source: example('Erinnerung einer Frau an 1946', 1986),
      statement: 'Die Familie wurde anfangs abgelehnt.',
      segments: [
        { text: 'Wir kamen im Spätherbst mit zwei Bündeln in einem Dorf an.' },
        { text: 'Die Bäuerin schloss die Küche ab, sobald sie uns auf der Treppe hörte.', evidence: true },
        { text: 'In der Schule nannte man mich „die Fremde“, keiner setzte sich neben mich.', evidence: true },
        { text: 'Unser Zimmer lag über dem Stall und hatte ein kleines Fenster.' },
        { text: 'Erst nach Jahren wurden aus Nachbarn Freunde.' },
      ],
      solution: 'Abgeschlossene Küche und Ausgrenzung in der Schule',
      explanation: 'Beide Stellen zeigen Ablehnung durch Einheimische. Ankunft, Zimmerlage und spätere Freundschaft belegen das nicht.',
    }),
  ],
  [
    'phasen-zeitstrahl',
    'Die Nachkriegszeit verlief in Schritten. Auf Flucht und Not folgten eine neue Währung, Gesetze und die Rückkehr der letzten Gefangenen.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Nachkriegszeit auf den Zeitstrahl.',
      axis: { min: 1944, max: 1958, step: 1, tickStep: 2 },
      events: [
        { label: 'Beginn der großen Fluchtbewegungen', year: 1944, tolerance: 1 },
        { label: 'Besonders harter Hungerwinter', year: 1947, tolerance: 1 },
        { label: 'Gesetz zum Lastenausgleich', year: 1952, tolerance: 1 },
        { label: 'Letzte Gefangene aus der UdSSR', year: 1955, tolerance: 1 },
      ],
      solution: '1944 Flucht beginnt, 1946/47 Hungerwinter, 1952 Lastenausgleich, 1955 letzte Heimkehrer',
      explanation: 'Flucht begann schon vor Kriegsende. Die Folgen beschäftigten Politik und Familien noch ein Jahrzehnt lang.',
    }),
  ],
  [
    'hilfe-aus-ausland',
    'Nach Kriegsende reichten die Lebensmittel oft nicht. Auch private Organisationen im Ausland wurden deshalb tätig.',
    mc(
      'Was waren „CARE-Pakete“ nach 1945?',
      'Hilfspakete aus den USA mit Lebensmitteln und Waren',
      ['Staatliche Lohnzahlungen in der Sowjetischen Zone', 'Bezugsscheine für Kohle, die jede Gemeinde druckte', 'Koffer, in denen Vertriebene ihr Vermögen mitnahmen'],
      'Private Organisationen in den USA schickten ab 1946 Pakete nach Europa. Für viele Familien waren sie eine wichtige Hilfe.',
    ),
  ],
  [
    'heimat-begriffe',
    'Für die Menschen, die nach 1945 kamen oder zurückkehrten, gab es verschiedene Bezeichnungen. Sie beschreiben verschiedene Schicksale.',
    match(
      'Ordne jede Gruppe ihrer Lage nach 1945 zu.',
      [
        ['Vertriebene', 'Mussten ihre Heimat im Osten zwangsweise verlassen'],
        ['Evakuierte', 'Waren vor Bomben aus Städten aufs Land gebracht worden'],
        ['Heimkehrer', 'Kamen aus der Kriegsgefangenschaft zurück'],
        ['Ausgebombte', 'Hatten ihre Wohnung durch Luftangriffe verloren'],
      ],
      'Wanderten freiwillig nach Amerika aus',
      'Viele Gruppen suchten gleichzeitig Wohnung und Arbeit. Das verschärfte die Konkurrenz um knappe Güter.',
    ),
  ],
  [
    'flucht-heute',
    'Flucht und Vertreibung gibt es auch heute. Vergleiche können Verständnis fördern, ersetzen aber nicht den Blick auf die Unterschiede.',
    source({
      mode: 'text',
      question: 'Erfundener Schülertext zum Vergleich von 1945 und heute: Markiere Gemeinsamkeiten und Unterschiede.',
      source: example('Vergleich im Geschichtsheft', 2023),
      categories: ['Gemeinsamkeit', 'Unterschied'],
      segments: [
        { text: 'Damals wie heute verlieren Menschen Heimat und Besitz.', category: 'Gemeinsamkeit' },
        { text: '1945 waren viele Ankommende deutschsprachig, heute oft nicht.', category: 'Unterschied' },
        { text: 'Zu diesem Thema habe ich zwei Seiten geschrieben.' },
        { text: 'Beide Male streitet man über Wohnraum und Arbeit.', category: 'Gemeinsamkeit' },
        { text: 'Heute gibt es internationale Regeln wie die Genfer Flüchtlingskonvention.', category: 'Unterschied' },
      ],
      solution: 'Gemeinsam: Verlust von Heimat, Streit um Wohnraum und Arbeit. Unterschied: Sprache, internationale Regeln.',
      explanation: 'Ein Vergleich prüft beides. Die Genfer Flüchtlingskonvention stammt erst von 1951.',
    }),
  ],
  [
    'vertriebene-zone',
    'Die Vertriebenen verteilten sich sehr ungleich auf die Besatzungszonen. Das hatte Folgen für Wohnungen, Arbeit und Politik.',
    mc(
      'Warum spielte die Eingliederung der Vertriebenen in der Sowjetischen Zone eine besonders große Rolle?',
      'Ihr Anteil an der Bevölkerung war dort besonders hoch',
      ['Dort kamen überhaupt keine Flüchtlinge an', 'Die Zone hatte keine Zerstörungen erlitten', 'Alle Vertriebenen durften sofort zurückkehren'],
      'Ende 1947 war dort etwa jeder vierte Mensch geflüchtet oder vertrieben. Das veränderte Dörfer und Städte stark. Durch die Bodenreform bekamen manche von ihnen Land.',
    ),
  ],
  [
    'wiederaufbau',
    'Wiederaufbau hieß mehr als Steine. Geld, Arbeit und Zusammenleben mussten neu geordnet werden.',
    multi(
      'Was trug in den Westzonen ab 1948 dazu bei, dass sich die Versorgung besserte? Wähle alle passenden aus.',
      ['Eine neue Währung wurde eingeführt', 'Marshallplan-Hilfe aus den USA', 'Geschäfte boten wieder mehr Waren an'],
      ['Viele Industrieanlagen wurden abgebaut', 'Der Staat druckte mehr alte Reichsmark'],
      'Die Währungsreform von 1948 machte Geld wieder wertvoll, Waren kamen in die Läden, und die Hilfe aus den USA stützte den Aufbau.',
    ),
  ],
  [
    'neuankoemmlinge-reihenfolge',
    'Viele Familien durchliefen ähnliche Stationen. Die Eingliederung dauerte oft eine ganze Generation.',
    sort(
      'Ordne die typischen Stationen einer vertriebenen Familie in eine sinnvolle Reihenfolge.',
      [
        'Sie muss ihre Heimat verlassen',
        'Sie kommt in einem Lager oder einer Sammelstelle an',
        'Sie wird in ein Zimmer bei Einheimischen eingewiesen',
        'Die Eltern finden feste Arbeit',
        'Die Enkel wachsen im neuen Ort ganz selbstverständlich auf',
      ],
      'Vom Verlust über Lager und Einweisung zu Arbeit und zum selbstverständlichen Dazugehören.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Der 17. Juni 1953
// ---------------------------------------------------------------------------
const JUNI = ergTopic('juni-1953', 'Der 17. Juni 1953', 'gym', 'Aufstand vom 17. Juni 1953', [
  [
    'vorgeschichte-reihenfolge',
    'Der Aufstand entstand nicht aus dem Nichts. Wochen vorher wuchs der Unmut in Betrieben und Städten.',
    sort(
      'Ordne die Schritte zum Aufstand von 1953 chronologisch (ältestes zuerst).',
      [
        'Die Regierung erhöht die Arbeitsnormen',
        'Die SED verkündet den „Neuen Kurs“',
        'Bauarbeiter an der Stalinallee legen die Arbeit nieder',
        'Proteste in Hunderten Orten der DDR',
        'Sowjetische Panzer und Ausnahmezustand beenden den Aufstand',
      ],
      'Ende Mai Normerhöhung, 11. Juni Neuer Kurs, 16. Juni Streik, 17. Juni Massenprotest und Niederschlagung.',
    ),
  ],
  [
    'ursachen',
    'Höhere Arbeitsnormen bedeuteten für viele weniger Lohn. Zugleich lockerte die SED anderen Gruppen gegenüber den Druck.',
    cause(
      'Verbinde Ursache und Wirkung in der Vorgeschichte des 17. Juni.',
      [
        ['Die Normen werden um mindestens 10 % erhöht', 'Viele Arbeiter verdienen bei gleicher Mühe weniger'],
        ['Der Neue Kurs nimmt manches zurück, nicht die Normen', 'Arbeiter fühlen sich benachteiligt und protestieren'],
        ['Die SED räumt Fehler ein', 'Ihre Autorität wirkt geschwächt'],
        ['Westberliner Sender berichten über Streiks', 'Die Nachrichten erreichen viele Orte der DDR'],
      ],
      'Der Neue Kurs sollte beruhigen, ließ aber die Normerhöhung bestehen. Rundfunkberichte verbreiteten die Proteste.',
    ),
  ],
  [
    'forderungen',
    'Was zunächst um Arbeitsnormen ging, wurde rasch politisch. Die Forderungen betrafen die Herrschaft selbst.',
    multi(
      'Welche politischen Forderungen erhoben Demonstrierende am 17. Juni 1953? Wähle alle passenden aus.',
      ['Rücktritt der Regierung', 'Freie Wahlen', 'Freilassung politischer Gefangener'],
      ['Wiedereinführung der Monarchie', 'Noch höhere Arbeitsnormen'],
      'Die Demonstrierenden wollten über ihre Regierung selbst entscheiden und Menschen aus politischer Haft befreien.',
    ),
  ],
  [
    'halle',
    'Der Aufstand war kein reines Berliner Ereignis. Im Bezirk Halle und im Chemiedreieck beteiligten sich sehr viele Menschen.',
    mc(
      'Was geschah am 17. Juni 1953 in Halle?',
      'Demonstrierende erzwangen die Freilassung von Häftlingen',
      ['Die Stadt wurde neue Hauptstadt der Sowjetzone', 'Es blieb als einzige Großstadt völlig ruhig', 'Die SED trat dort freiwillig geschlossen zurück'],
      'In Halle zogen viele zur Haftanstalt. Auch in Magdeburg versuchten Menschen, ein Gefängnis zu öffnen.',
    ),
  ],
  [
    'sed-deutung',
    'Die Führung der DDR erklärte den Aufstand ganz anders als viele Beteiligte. Ihre Erklärung diente auch der eigenen Entlastung.',
    mc(
      'Wie deutete die SED den Aufstand in ihrer offiziellen Darstellung?',
      'Als vom Westen gesteuerten faschistischen Putschversuch',
      ['Als berechtigten Streik gegen eigene Fehler', 'Als Manöver der sowjetischen Armee zur Übung', 'Als Wahlkampf zweier Parteien der DDR'],
      'So lenkte die SED von der eigenen Verantwortung ab. Die Forschung sieht im Aufstand überwiegend einen Protest aus dem Inneren der DDR.',
    ),
  ],
  [
    'deutungen',
    'Ein und dasselbe Ereignis wurde je nach Standpunkt anders benannt. Die Wortwahl zeigt, wer spricht und was er erreichen will.',
    classify(
      'Aus welcher Sicht stammt die Deutung? Ordne die (sinngemäßen) Formulierungen zu.',
      ['SED-Darstellung', 'Bundesrepublik der 1950er Jahre'],
      [
        ['Agenten aus dem Westen wollten den Staat stürzen', 0], ['Das Volk erhob sich für Freiheit und Einheit', 1],
        ['Ein faschistischer Putschversuch wurde abgewehrt', 0], ['Ein Tag der deutschen Einheit soll daran erinnern', 1],
        ['Die Sowjetunion rettete den Frieden', 0], ['Die Diktatur hielt sich nur durch Panzer', 1],
      ],
      'Beide Seiten machten das Ereignis zum Argument. Im Westen wurde der 17. Juni Feiertag, in der DDR blieb er als „Putsch“ abgewertet.',
    ),
  ],
  [
    'feiertag',
    'Die Bundesrepublik machte das Datum zu einem arbeitsfreien Gedenktag. Seit 1990 ist stattdessen ein Datum im Oktober der Nationalfeiertag.',
    write(
      'Unter welchem Namen war der 17. Juni bis 1990 Feiertag in der Bundesrepublik? Tag der deutschen …',
      ['Einheit', 'Tag der deutschen Einheit'],
      'Der Bundestag beschloss den Feiertag 1953. Seit 1990 ist der 3. Oktober der Nationalfeiertag, der 17. Juni ein Gedenktag.',
    ),
  ],
  [
    'streikbeginn',
    'Am 16. Juni 1953 legten Bauarbeiter in Ost-Berlin die Arbeit nieder. Aus ihrem Marsch wurde innerhalb eines Tages eine Bewegung in vielen Orten.',
    write(
      'Auf welcher Ost-Berliner Straße, einem großen Bauprojekt, begann am 16. Juni 1953 der Streik der Bauarbeiter?',
      ['Stalinallee', 'die Stalinallee', 'Stalin-Allee'],
      'Die Stalinallee war ein Vorzeigeprojekt der SED. Gerade dort protestierten Arbeiter gegen die höheren Normen.',
    ),
  ],
  [
    'quelle-bericht',
    'Augenzeugenberichte schildern die Ereignisse aus der Nähe. Man muss prüfen, was der Verfasser selbst sah und was er nur hörte.',
    source({
      mode: 'text',
      question: 'Erfundener Bericht eines Lehrlings: Markiere, was er selbst gesehen hat und was er nur vom Hörensagen weiß.',
      source: example('Tagebuch eines Lehrlings', 1953),
      categories: ['selbst gesehen', 'nur gehört'],
      segments: [
        { text: 'Ich stand am Markt und sah, wie die Leute ein Spruchband ausrollten.', category: 'selbst gesehen' },
        { text: 'Ein Kollege sagte, in Berlin brenne ein ganzes Haus.', category: 'nur gehört' },
        { text: 'Am Abend habe ich spät gegessen.' },
        { text: 'Vor meinen Augen fuhr ein Panzer in die Straße ein.', category: 'selbst gesehen' },
        { text: 'Man erzählt sich, der Parteisekretär sei geflohen.', category: 'nur gehört' },
      ],
      solution: 'Selbst gesehen: Spruchband, Panzer. Nur gehört: brennendes Haus, geflohener Sekretär.',
      explanation: 'Gerüchte verbreiten sich in Krisen schnell. Eine Quelle ist für eigene Beobachtungen stärker als für Weitererzähltes.',
    }),
  ],
  [
    'folgen',
    'Die Niederschlagung hatte Folgen für die Herrschaft und für die Menschen. Viele verließen später das Land.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge nach dem 17. Juni.',
      [
        ['Sowjetische Truppen schlagen den Aufstand nieder', 'Die SED bleibt an der Macht'],
        ['Die SED fühlt sich bedroht', 'Staatssicherheit und Betriebskampfgruppen werden ausgebaut'],
        ['Tausende werden festgenommen und verurteilt', 'Viele Menschen schweigen aus Angst'],
        ['Die Hoffnung auf Änderung schwindet', 'Die Flucht in den Westen geht weiter'],
      ],
      'Der Aufstand zeigte, dass die SED-Herrschaft vom Schutz der Sowjetunion abhing. Sie antwortete mit mehr Überwachung.',
    ),
  ],
  [
    'begriffe',
    'Zum Verständnis helfen einige Begriffe. Sie erklären, wie Arbeit, Politik und Militär zusammenhingen.',
    match(
      'Ordne die Begriffe zum 17. Juni ihrer Erklärung zu.',
      [
        ['Arbeitsnorm', 'Festgelegte Arbeitsmenge, an der sich der Lohn bemisst'],
        ['Neuer Kurs', 'Angekündigte Lockerung der SED-Politik im Juni 1953'],
        ['Ausnahmezustand', 'Militär übernimmt die Gewalt, Versammlungen sind verboten'],
        ['Generalstreik', 'Aufruf, dass möglichst alle die Arbeit niederlegen'],
      ],
      'Vertrag über die Wiedervereinigung',
      'Die Arbeitsnorm war der Anlass, der Neue Kurs ein Versuch zu beruhigen, der Ausnahmezustand das Mittel der Niederschlagung.',
    ),
  ],
  [
    'sowjet',
    'Ohne fremde Truppen hätte die SED-Führung die Lage vermutlich nicht beherrscht. Das zeigt, wer in der DDR das letzte Wort hatte.',
    mc(
      'Was zeigt das Eingreifen sowjetischer Panzer vor allem?',
      'Die SED-Herrschaft stützte sich auf die Sowjetmacht',
      ['Die DDR war von der Sowjetunion völlig unabhängig', 'Die Demonstrierenden hatten selbst Panzer mitgebracht', 'Die Westmächte führten die DDR-Regierung an'],
      'Die Besatzungsmacht verhängte den Ausnahmezustand. Die Westmächte griffen nicht militärisch ein.',
    ),
  ],
  [
    'karte-zeit',
    'Die DDR gab es 1953 erst wenige Jahre. Wichtige Stationen liegen dicht nebeneinander.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse rund um den Juni 1953 auf den Zeitstrahl.',
      axis: { min: 1948, max: 1964, step: 1, tickStep: 4 },
      events: [
        { label: 'Gründung der DDR', year: 1949, tolerance: 0 },
        { label: 'Volksaufstand in der DDR', year: 1953, tolerance: 0 },
        { label: 'Aufstand in Ungarn', year: 1956, tolerance: 1 },
        { label: 'Bau der Berliner Mauer', year: 1961, tolerance: 1 },
      ],
      solution: '1949 DDR, 1953 Volksaufstand, 1956 Ungarn, 1961 Mauer',
      explanation: 'Der 17. Juni war ein großer Volksaufstand im Ostblock kurz nach Stalins Tod. 1956 folgte Ungarn, 1961 schloss die DDR die Grenze in Berlin.',
    }),
  ],
  [
    'quelle-grundgesetz',
    'Bis heute streiten Menschen darüber, wie man den Aufstand nennen soll. Die Begriffe lenken den Blick auf verschiedene Seiten.',
    quote(
      'Was betont diese erfundene Gedenkrede vor allem?',
      '„Am 17. Juni standen Arbeiterinnen und Arbeiter auf. Sie wollten nicht nur bessere Löhne, sie wollten selbst wählen.“',
      'Erfundene Gedenkrede, 2003',
      'Den politischen Freiheitswillen der Beteiligten',
      ['Die Gefahr westlicher Geheimagenten', 'Die Erfolge der neuen Arbeitsnormen', 'Die militärische Stärke der Sowjetunion'],
      '„Selbst wählen“ rückt die politische Forderung in den Mittelpunkt, nicht nur den Lohnstreit.',
    ),
  ],
  [
    'ausnahme-auswirkung',
    'Die Niederschlagung traf viele Orte gleichzeitig. Die Führung reagierte auf zwei Wegen.',
    classify(
      'Reaktion der SED nach dem Aufstand: Ordne die Maßnahmen zu.',
      ['Druck und Kontrolle', 'Zugeständnis'],
      [
        ['Streikführer werden verhaftet', 0], ['Die erhöhten Normen werden zurückgenommen', 1],
        ['Kritiker in der Partei werden entfernt', 0], ['Die Versorgung mit Waren wird etwas verbessert', 1],
        ['Die Überwachung der Betriebe wird ausgebaut', 0],
      ],
      'Die Führung verband Härte mit einzelnen Verbesserungen. So sollte neuer Protest verhindert werden.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Runder Tisch und Wiedergründung Sachsen-Anhalts
// ---------------------------------------------------------------------------
const TISCH_SCHEME = {
  title: 'Zentraler Runder Tisch',
  year: '1989/90',
  boxes: [
    { id: 'alt', label: 'SED und|Blockparteien', row: 0, col: 0 },
    { id: 'neu', label: 'Neue Gruppen|und Parteien', row: 0, col: 2 },
    { id: 'tisch', label: 'Runder Tisch', row: 1, col: 1 },
    { id: 'regierung', label: 'Regierung Modrow', row: 2, col: 1 },
  ],
  relations: [
    { from: 'alt', to: 'tisch', kind: 'entsendet' as const },
    { from: 'neu', to: 'tisch', kind: 'entsendet' as const },
    { from: 'tisch', to: 'regierung', kind: 'ueberwacht' as const },
  ],
}

const LAND_SCHEME = {
  title: 'Sachsen-Anhalt nach der Landtagswahl',
  year: '1990',
  boxes: [
    { id: 'volk', label: 'Wahl-|berechtigte', row: 2, col: 1, group: true },
    { id: 'landtag', label: 'Landtag', row: 1, col: 1 },
    { id: 'mp', label: 'Minister-|präsident', row: 0, col: 1 },
    { id: 'minister', label: 'Minister', row: 0, col: 2 },
  ],
  relations: [
    { from: 'volk', to: 'landtag', kind: 'waehlt' as const, missing: true },
    { from: 'landtag', to: 'mp', kind: 'waehlt' as const, missing: true },
    { from: 'mp', to: 'minister', kind: 'ernennt' as const, missing: true },
  ],
}

const RUNDER_TISCH = ergTopic('runder-tisch', 'Runder Tisch und Wiedergründung Sachsen-Anhalts', 'rs', 'Zentraler Runder Tisch', [
  [
    'aufbau',
    'Ab Dezember 1989 verhandelten in Berlin Vertreter alter und neuer Gruppen. Beide Seiten hatten gleich viele Sitze.',
    scheme({
      mode: 'place',
      scheme: TISCH_SCHEME,
      blanks: ['neu', 'tisch', 'regierung'],
      distractors: ['Sowjetarmee', 'Bundesrat'],
      question: 'Zentraler Runder Tisch 1989/90: Setze die fehlenden Begriffe in das Schema ein.',
      solution: 'Neue Gruppen und Parteien entsenden Vertreter zum Runden Tisch, dieser überwacht die Regierung Modrow',
      explanation: 'SED und Blockparteien saßen neuen Gruppen und Parteien gegenüber. Der Runde Tisch prüfte, was die Regierung tat, war aber kein gewähltes Parlament.',
    }),
  ],
  [
    'moderation',
    'Die Sitzungen wurden von Personen geleitet, denen viele vertrauten. Sie selbst hatten kein Stimmrecht.',
    mc(
      'Wer moderierte den Zentralen Runden Tisch in Berlin?',
      'Vertreter der Kirchen',
      ['Ministerpräsident Hans Modrow', 'Der Präsident der Volkskammer', 'Abgesandte der Bundesregierung'],
      'Die Kirchen galten als Raum, in dem auch Andersdenkende reden konnten. Ihre Vertreter leiteten, stimmten aber nicht ab.',
    ),
  ],
  [
    'aufgaben',
    'Der Runde Tisch sollte den Weg in eine neue Ordnung begleiten. Seine Arbeit war nur für eine Übergangszeit gedacht.',
    multi(
      'Welche Ziele verfolgte der Zentrale Runde Tisch? Wähle alle passenden aus.',
      ['Freie Wahlen vorbereiten', 'Die Auflösung der Staatssicherheit fordern', 'Die Regierung kontrollieren und beraten'],
      ['Die Mauer wieder schließen', 'Die Alleinherrschaft der SED sichern'],
      'Er wollte den Übergang friedlich gestalten: Stasi auflösen, Regierung kontrollieren, Wahlen sichern.',
    ),
  ],
  [
    'ablauf-zeit',
    'Zwischen dem ersten Treffen und der Landtagswahl lagen nur zehn Monate. In dieser Zeit änderte sich fast alles.',
    sort(
      'Ordne die Stationen 1989/90 chronologisch (ältestes zuerst).',
      [
        'Erste Sitzung des Zentralen Runden Tisches',
        'Freie Wahl zur Volkskammer',
        'Volkskammer beschließt die Bildung neuer Länder',
        'Deutsche Einheit',
        'Erste Landtagswahl in Sachsen-Anhalt',
      ],
      '7. Dezember 1989 Runder Tisch, 18. März Volkskammerwahl, 22. Juli Ländergesetz, 3. Oktober Einheit, 14. Oktober Landtagswahl.',
    ),
  ],
  [
    'land-schema',
    'Im neuen Land entscheiden die Wahlberechtigten über das Parlament. Regierung und Parlament hängen voneinander ab.',
    scheme({
      mode: 'arrows',
      scheme: LAND_SCHEME,
      kinds: ['waehlt', 'ernennt', 'loest'],
      question: 'Sachsen-Anhalt ab 1990: Zeichne ein, wer wen wählt oder ernennt.',
      solution: 'Wahlberechtigte wählen den Landtag, der Landtag wählt den Ministerpräsidenten, dieser ernennt die Ministerinnen und Minister',
      explanation: 'Die Macht geht vom Volk aus: Es wählt den Landtag. Der wählt die Regierungsspitze, die wiederum ihr Kabinett ernennt.',
    }),
  ],
  [
    'land-geschichte',
    'Das Land Sachsen-Anhalt gab es schon einmal. 1952 wurde es abgeschafft und in zwei Bezirke geteilt.',
    match(
      'Ordne jedem Jahr die Veränderung zu.',
      [
        ['1947', 'Die Provinz wird zum Land mit Hauptstadt Halle'],
        ['1952', 'Aus dem Land werden die Bezirke Halle und Magdeburg'],
        ['1990', 'Das Land wird wiedergegründet'],
        ['1945', 'Neue Provinz unter sowjetischer Verwaltung'],
      ],
      'Das Land wird mit Thüringen vereint',
      '1945 entstand eine Provinz, 1947 das Land, 1952 lösten Bezirke es auf, 1990 kam es zurück.',
    ),
  ],
  [
    'hauptstadt',
    'Nach der Wahl tagte der neue Landtag erstmals in Dessau. Dort fiel auch die Entscheidung über den Regierungssitz.',
    write(
      'Welche Stadt wurde 1990 Landeshauptstadt von Sachsen-Anhalt?',
      ['Magdeburg'],
      'Am 28. Oktober 1990 entschied der erste Landtag. Halle, Hauptstadt von 1947 bis 1952, unterlag.',
    ),
  ],
  [
    'gebiet',
    'Die Volkskammer legte 1990 fest, wie aus den Bezirken der DDR wieder Länder werden. Dafür fasste sie die Gebiete neu zusammen.',
    mc(
      'Aus welchen DDR-Bezirken wurde Sachsen-Anhalt 1990 vor allem gebildet?',
      'Aus den Bezirken Halle und Magdeburg',
      ['Aus den Bezirken Erfurt und Suhl', 'Aus den Bezirken Dresden und Leipzig', 'Aus den Bezirken Rostock und Schwerin'],
      'Kleine Abweichungen gab es: Der Kreis Artern ging an Thüringen, der Kreis Jessen kam zu Sachsen-Anhalt.',
    ),
  ],
  [
    'ebenen',
    'Runde Tische gab es nicht nur in Berlin. Auch in Bezirken und Städten setzten sich Menschen an einen Tisch.',
    classify(
      'Ebene des Geschehens: Zentral in Berlin oder vor Ort?',
      ['Zentral (Berlin)', 'Vor Ort (Bezirk, Stadt)'],
      [
        ['Sitzungen im Bonhoeffer-Haus und später in Schönhausen', 0], ['Bürger sichern Stasi-Akten in ihrer Stadt', 1],
        ['Verhandlungen mit der Regierung Modrow', 0], ['Streit um eine Schule oder Klinik im Kreis', 1],
        ['Termin für die Volkskammerwahl', 0], ['Vertreter eines Bezirks beraten über Versorgung', 1],
      ],
      'Berlin klärte Grundfragen für die ganze DDR, vor Ort ging es um Betriebe, Behörden und Akten in der eigenen Region.',
    ),
  ],
  [
    'stimmen',
    'Nicht alle beurteilten den Runden Tisch gleich. Er war mächtig, aber nicht gewählt.',
    source({
      mode: 'text',
      question: 'Erfundene Stimmen aus dem Winter 1990: Markiere Zustimmung und Zweifel am Runden Tisch.',
      source: example('Leserbriefe an eine Lokalzeitung', 1990),
      categories: ['Zustimmung', 'Zweifel'],
      segments: [
        { text: 'Endlich reden alle Seiten miteinander statt nur eine Partei.', category: 'Zustimmung' },
        { text: 'Niemand von uns hat diese Leute gewählt.', category: 'Zweifel' },
        { text: 'Die Zeitung erscheint ab nächster Woche früher.' },
        { text: 'So bleibt der Übergang friedlich.', category: 'Zustimmung' },
        { text: 'Am Ende entscheiden vielleicht doch die alten Funktionäre.', category: 'Zweifel' },
      ],
      solution: 'Zustimmung: Gespräche aller Seiten, friedlicher Übergang. Zweifel: nicht gewählt, Einfluss alter Kräfte.',
      explanation: 'Der Runde Tisch gab neuen Gruppen Einfluss, hatte aber keine Wahl hinter sich. Deshalb waren freie Wahlen so wichtig.',
    }),
  ],
  [
    'lokal-frage',
    'Ein Runder Tisch vor Ort brachte Menschen mit verschiedenen Interessen zusammen. Er war ein Weg, Streit ohne Gewalt zu lösen.',
    write(
      'Wie hieß das Parlament der DDR, das im März 1990 erstmals frei gewählt wurde?',
      ['Volkskammer', 'die Volkskammer'],
      'Die freie Wahl fand am 18. März 1990 statt. Kurz davor, am 12. März, tagte der Zentrale Runde Tisch zum letzten Mal.',
    ),
  ],
  [
    'gesetz',
    'Eine Verwaltungsgrenze ist eine politische Entscheidung. Gesetze legen fest, ab wann etwas gilt.',
    quote(
      'Was regelt dieser Satz aus dem Gesetz von 1990?',
      '„Mit Wirkung vom 3. Oktober 1990 werden in der DDR folgende Länder gebildet: […]“',
      'Ländereinführungsgesetz vom 22. Juli 1990, § 1 (geänderte Fassung)',
      'Ab welchem Tag die neuen Länder rechtlich bestehen',
      ['Welche Partei in den Ländern regieren soll', 'Wie hoch die Löhne in den Ländern sein werden', 'Dass die DDR weiter fünfzehn Bezirke behält'],
      'Beschlossen wurde das Gesetz im Juli mit dem Datum 14. Oktober. Der Einigungsvertrag zog den Start auf den Tag der Einheit vor.',
    ),
  ],
  [
    'warum-runder-tisch',
    'Der Runde Tisch entstand in einer Krise. Die alte Führung verlor Ansehen, neue Gruppen hatten noch keine Wahl gewonnen.',
    cause(
      'Verbinde jede Lage mit ihrer Folge.',
      [
        ['Die SED verliert im Herbst 1989 an Vertrauen', 'Alte und neue Kräfte verhandeln miteinander'],
        ['Stasi-Mitarbeiter vernichten Akten', 'Bürger besetzen Dienststellen'],
        ['Die Volkskammerwahl wird vorgezogen', 'Schon im März 1990 entscheiden die Wähler frei'],
        ['1990 tritt die DDR der Bundesrepublik bei', 'Die neuen Länder gelten als Bundesländer'],
      ],
      'Vertrauensverlust führte zu Verhandlungen, die Aktenvernichtung zu Besetzungen, die vorgezogene Wahl und der Beitritt zur neuen Ordnung.',
    ),
  ],
  [
    'personen-1990',
    'Nach der Wahl brauchte das Land eine Regierung. Deren Spitze wurde vom Landtag bestimmt.',
    match(
      'Ordne jeder Angabe zum Neustart Sachsen-Anhalts die richtige Ergänzung zu.',
      [
        ['Erster Ministerpräsident 1990', 'Gerd Gies (CDU)'],
        ['Start der neuen Länder', '3. Oktober 1990'],
        ['Frühere Hauptstadt bis 1952', 'Halle'],
        ['Wahltag der Landtagswahl', '14. Oktober 1990'],
      ],
      'Erfurt',
      'Die neuen Länder entstanden mit der Einheit am 3. Oktober. Nach der Wahl am 14. Oktober wurde Gerd Gies Ministerpräsident.',
    ),
  ],
  [
    'erste-landtagswahl',
    'Nach der Einheit brauchte das neue Land ein eigenes Parlament. Im Herbst 1990 durften die Menschen darüber abstimmen.',
    mc(
      'Warum war die Landtagswahl vom 14. Oktober 1990 für die Menschen in Sachsen-Anhalt besonders?',
      'Sie war die erste freie Landtagswahl nach langer Zeit',
      ['Sie bestimmte erstmals den Bundeskanzler direkt', 'Sie ersetzte die Wahlen zum Deutschen Bundestag', 'Sie durfte nur von Parteimitgliedern besucht werden'],
      '1952 war das Land aufgelöst worden, und in der DDR gab es jahrzehntelang keine freien Wahlen. Nun wählten die Menschen wieder frei ein eigenes Landesparlament.',
    ),
  ],
  [
    'erste-sitzung-ort',
    'Die Abgeordneten des ersten Landtags trafen sich im Herbst 1990 in einer früheren Kaserne. Dort fiel auch eine wichtige Entscheidung über den Regierungssitz.',
    write(
      'In welcher Stadt trat der erste Landtag von Sachsen-Anhalt 1990 zum ersten Mal zusammen?',
      ['Dessau', 'Dessau-Roßlau'],
      'Am 28. Oktober 1990 kam der Landtag in Dessau zusammen und bestimmte dort Magdeburg zur Landeshauptstadt.',
    ),
  ],
])

export const GESCHICHTE_ERG_TEILUNG_TOPICS_1: readonly GeschichteErgTopic[] = [UNO_1945, WETTRUESTEN, NACHKRIEG, JUNI, RUNDER_TISCH]
