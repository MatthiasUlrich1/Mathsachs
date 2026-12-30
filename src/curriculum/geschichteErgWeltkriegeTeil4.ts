/**
 * Ergänzung „Weltkriege und Diktaturen“, Teil 4 (Qualifikationsphase): Stalinismus, Porajmos, „Aktion T4“.
 * Sachlich, keine Spielelemente, keine Opferzahlen-Rechnungen.
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-weltkriege.md.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import {
  cause, classify, ergTopic, example, match, mc, multi, sort, source, timeline, wiki, word,
} from './geschichteErgWeltkriegeHelpers'

// ---------------------------------------------------------------------------
// Säuberungen und Stalinkult (ost)
// ---------------------------------------------------------------------------
const TERROR = wiki('Großer Terror (Sowjetunion)')

const STALIN_TERROR = ergTopic('stalin-terror', 'Säuberungen und Stalinkult', 'ost', 'Stalinismus', [
  [
    'ausloeser',
    'Am 1. Dezember 1934 wurde der Leningrader Parteichef erschossen. Die Führung nutzte den Mord, um Sondergesetze und Verfolgungen zu rechtfertigen.',
    word(
      'Wie hieß der 1934 ermordete Leningrader Parteichef, dessen Tod als Vorwand für Verfolgungen diente? (Nachname)',
      ['Kirow', 'Sergei Kirow', 'Kirov'],
      'Sergei Kirow wurde 1934 ermordet. Danach verschärfte das Regime die Verfolgung.',
    ),
    TERROR,
  ],
  [
    'prozesse',
    'Zwischen 1936 und 1938 fanden in Moskau drei große öffentliche Verfahren gegen führende Bolschewiki statt. Die Urteile standen politisch fest.',
    match(
      'Ordne jedem Moskauer Prozess die Hauptangeklagten zu.',
      [
        ['August 1936', 'Sinowjew und Kamenew'],
        ['Januar 1937', 'Pjatakow und Radek'],
        ['März 1938', 'Bucharin und Rykow'],
        ['Juni 1937 (Militärverfahren)', 'Marschall Tuchatschewski und Generäle'],
      ],
      'Trotzki, persönlich im Gerichtssaal anwesend',
      'Drei Schauprozesse und das geheime Militärverfahren trafen die alte Parteielite und die Armeeführung. Trotzki lebte im Exil.',
    ),
    TERROR,
  ],
  [
    'befehl',
    'Der NKWD-Befehl Nr. 00447 vom Sommer 1937 richtete sich gegen frühere Kulaken und andere als „antisowjetisch“ bezeichnete Menschen. Jeschow unterzeichnete ihn als Chef der Geheimpolizei.',
    mc(
      'Was kennzeichnete die Massenoperation nach dem NKWD-Befehl Nr. 00447?',
      'Vorab festgelegte Quoten für Erschießungen und Lagerhaft',
      ['Einzelfallprüfung durch unabhängige Gerichte', 'Freiwillige Umsiedlung mit staatlicher Entschädigung', 'Eine Amnestie für alle früheren Lagerhäftlinge'],
      'Die Regionen erhielten Zahlen vorgegeben, oft wurden sie auf Antrag noch erhöht. Sondergremien urteilten im Schnellverfahren.',
    ),
    TERROR,
  ],
  [
    'gesamtbild',
    'Der „Große Terror“ traf in den Jahren 1937 und 1938 alle Schichten. Opfer waren Parteimitglieder, Offiziere, Bauern, Geistliche und Angehörige nationaler Minderheiten.',
    multi(
      'Welche zwei Gruppen gehörten zu den Opfern der Verfolgungen 1937/38?',
      ['Alte Bolschewiki und Offiziere der Roten Armee', 'Angehörige nationaler Minderheiten und ehemalige Kulaken'],
      ['Ausschließlich ausländische Diplomaten mit Immunität', 'Nur Personen, die vor Gericht ihre Unschuld bewiesen hatten', 'Ausschließlich Angehörige der Parteiführung um Stalin selbst'],
      'Der Terror richtete sich gegen weite Teile der Gesellschaft, nicht nur gegen die politische Elite.',
    ),
    TERROR,
  ],
  [
    'ablauf',
    'Die Verfolgungen steigerten sich schrittweise. Auch die Verfolger selbst konnten Opfer werden.',
    sort(
      'Ordne die Ereignisse (ältestes zuerst).',
      [
        'Mord am Leningrader Parteichef',
        'Erster Moskauer Schauprozess',
        'NKWD-Befehl Nr. 00447',
        'Jeschow wird als NKWD-Chef durch Beria ersetzt',
      ],
      '1934 Mord an Kirow, 1936 erster Prozess, 1937 Befehl, Ende 1938 Wechsel an der NKWD-Spitze.',
    ),
    TERROR,
  ],
  [
    'jahre',
    'Die Herrschaft Stalins durchlief mehrere Phasen und wurde immer mehr zur persönlichen Diktatur. Sie endete erst mit seinem Tod.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1925, max: 1960, step: 1, tickStep: 10 },
      events: [
        { label: 'Stalins 50. Geburtstag, Kultbeginn', year: 1929, tolerance: 2 },
        { label: 'Höhepunkt des Großen Terrors', year: 1937, tolerance: 2 },
        { label: 'Tod Stalins', year: 1953, tolerance: 1 },
        { label: 'Chruschtschows Geheimrede', year: 1956, tolerance: 1 },
      ],
      solution: '1929 Kultbeginn, 1937 Terror, 1953 Tod, 1956 Geheimrede',
      explanation: 'Der Kult begann um Stalins 50. Geburtstag 1929, 1937/38 war der Terror am stärksten, 1953 starb Stalin, 1956 rechnete Chruschtschow mit ihm ab.',
    }),
    wiki('Personenkult'),
  ],
  [
    'kult',
    'Der Personenkult um Stalin begann um 1929 und wuchs in den folgenden Jahren stark. Er sollte die Herrschaft eines Einzelnen als selbstverständlich erscheinen lassen.',
    multi(
      'Welche zwei Elemente gehören zum Stalinkult?',
      ['Städte, Werke und Preise tragen seinen Namen', 'Geschichtsbücher stellen ihn als Lenins wichtigsten Erben dar'],
      ['Regelmäßige Abstimmungen über seine Absetzung', 'Offene Kritik an seinen Fehlern in den Zeitungen', 'Abschaffung aller Bilder des Staatsoberhaupts'],
      'Der Kult verband Verehrung mit Kontrolle. Kritik war lebensgefährlich.',
    ),
    wiki('Personenkult'),
  ],
  [
    'kurzer-lehrgang',
    'Ein 1938 erschienenes Parteigeschichtsbuch wurde zur verbindlichen Darstellung der Vergangenheit. Es schrieb die Rolle vieler früherer Revolutionäre um.',
    source({
      mode: 'evidence',
      question: 'Erfundener Schulbuchtext im Stil der Zeit: Tippe die Stellen an, an denen die Geschichte umgeschrieben wird.',
      statement: 'Die Vergangenheit wird nachträglich zugunsten der Führung umgeschrieben.',
      source: example('Erfundenes Parteilehrbuch', 1938),
      context: 'Erfundenes Beispiel zum Stil der Parteigeschichtsschreibung.',
      segments: [
        { text: 'Die Partei führte das Volk zum Sieg.' },
        { text: 'Seine späteren Gegner waren schon von Anfang an Verräter.', evidence: true },
        { text: 'Nur der große Führer hat die Revolution gerettet.', evidence: true },
        { text: 'Der Parteitag fand im Frühjahr statt.' },
      ],
      solution: 'Gegner als Verräter von Anfang an; alleinige Rettung durch den Führer',
      explanation: 'Gegenwärtige Gegner werden in die Vergangenheit zurückprojiziert, die eigene Rolle wird überhöht.',
    }),
    wiki('Kurzer Lehrgang der Geschichte der KPdSU (B)'),
  ],
  [
    'quellenkritik',
    'Die Protokolle der Schauprozesse sind echte Dokumente des Verfahrens. Ihr Inhalt ist jedoch kein Nachweis der vorgeworfenen Taten.',
    mc(
      'Warum belegt ein Geständnis im Moskauer Schauprozess die vorgeworfene Tat nicht?',
      'Es kann durch Folter, Drohungen und Absprachen erzwungen sein',
      ['Geständnisse werden in Akten grundsätzlich nie aufgeschrieben', 'Weil Angeklagte vor Gericht nie sprechen durften', 'Weil die Protokolle erst nach Stalins Tod geschrieben wurden'],
      'Die Geständnisse entstanden unter massivem Druck. Sie sagen mehr über das System als über die Taten.',
    ),
    TERROR,
  ],
  [
    'folgen-einzelne',
    'Verhaftungen trafen ganze Familien. Angehörige verloren Arbeit, Wohnung oder kamen selbst in Lager und Kinderheime.',
    cause(
      'Ordne jedem Mechanismus seine Folge für Einzelne und Gesellschaft zu.',
      [
        ['Angehörige gelten als mitschuldig', 'Familien distanzieren sich öffentlich von Verhafteten'],
        ['Denunziationen werden belohnt oder erwartet', 'Misstrauen zwischen Nachbarn und Kollegen wächst'],
        ['Fachleute und Offiziere werden verhaftet', 'Wissen und Erfahrung gehen Betrieben und Armee verloren'],
        ['Häftlinge werden zur Arbeit eingesetzt', 'Lagerwirtschaft wird Teil der Industrialisierung'],
      ],
      'Der Terror wirkte durch Angst weit über die Verhafteten hinaus.',
    ),
    wiki('Gulag'),
  ],
  [
    'art58',
    'Ein Paragraf des Strafgesetzbuchs der Russischen Republik erfasste „konterrevolutionäre Verbrechen“. Seine Begriffe waren sehr weit auslegbar.',
    word(
      'Nach welchem Artikel des Strafgesetzbuchs der Russischen Sowjetrepublik wurden unter Stalin sehr viele Menschen aus politischen Gründen verurteilt? (Nummer)',
      ['58', 'Artikel 58', 'Art. 58'],
      'Artikel 58 diente als Grundlage für sehr viele Verurteilungen wegen angeblicher Konterrevolution.',
    ),
    ['Gedenkstätten-Material von Memorial zum Strafgesetzbuch', 'https://www.gulag.memorial.de/pdf/paragraph_58.pdf'],
  ],
  [
    'geheimrede',
    'Auf dem XX. Parteitag 1956 sprach der Parteichef Chruschtschow in geschlossener Sitzung über Stalins Verbrechen. Der Text wurde in der Sowjetunion zunächst nicht veröffentlicht.',
    source({
      mode: 'text',
      question: 'Erfundener Kommentar zu Chruschtschows Geheimrede über Stalin: Welche Sätze nennen Grenzen der Abrechnung, welche ihre Bedeutung?',
      source: example('Kommentar zur Geheimrede', 2024),
      categories: ['Bedeutung', 'Grenze'],
      segments: [
        { text: 'Erstmals wurde Stalins Personenkult offiziell verurteilt.', category: 'Bedeutung' },
        { text: 'Die Rede leitete die Abkehr vom Stalinismus ein.', category: 'Bedeutung' },
        { text: 'Die Schauprozesse und die Zwangskollektivierung blieben tabu.', category: 'Grenze' },
        { text: 'Die Einparteienherrschaft wurde nicht in Frage gestellt.', category: 'Grenze' },
        { text: 'Der Parteitag fand in Moskau statt.' },
      ],
      solution: 'Bedeutung: Sätze 1 und 2; Grenze: Sätze 3 und 4',
      explanation: 'Die Rede brach ein Tabu, änderte aber nichts an der Herrschaft der Partei.',
    }),
    wiki('Über den Personenkult und seine Folgen'),
  ],
  [
    'deutsche',
    'In den 1930er Jahren lebten viele Menschen aus Deutschland in der Sowjetunion, darunter Gegner der Nationalsozialisten. Der Große Terror erfasste auch Ausländer.',
    mc(
      'Was widerfuhr zahlreichen deutschen Emigranten in der Sowjetunion während des Großen Terrors?',
      'Viele wurden als angebliche Spione verhaftet',
      ['Sie erhielten grundsätzlich Schutz vor Verfolgung', 'Sie wurden alle mit Schiffen in die USA gebracht', 'Sie übernahmen gemeinsam die Führung des NKWD'],
      'Exil schützte nicht. Verhaftete wurden erschossen oder verschleppt, manche 1939/40 sogar an Deutschland ausgeliefert.',
    ),
    wiki('Deutsche Operation des NKWD'),
  ],
  [
    'deutungen',
    'Die Forschung diskutiert, wie sehr der Terror von Stalin gesteuert war und welche Rolle untere Ebenen spielten. Archive haben das Bild seit 1991 erweitert.',
    classify(
      'Stützt die Beobachtung eher eine Steuerung von oben oder eine Eigendynamik unten?',
      ['Steuerung von oben', 'Dynamik von unten'],
      [
        ['Das Politbüro bestätigt die Quoten', 0],
        ['Stalin unterzeichnet Listen mit Todesurteilen', 0],
        ['Regionale Funktionäre beantragen höhere Zahlen', 1],
        ['Kollegen denunzieren einander aus eigenem Interesse', 1],
      ],
      'Beides wirkte zusammen: Zentrale Befehle und Eifer oder Angst vor Ort verstärkten sich.',
    ),
    TERROR,
  ],
  [
    'lager',
    'Die Straf- und Arbeitslager unterstanden einer eigenen Verwaltung der Geheimpolizei. Häftlinge arbeiteten unter anderem im Bergbau, im Holzschlag und auf Baustellen.',
    word(
      'Wie nennt man das Lagersystem der Sowjetunion nach seiner russischen Abkürzung? (ein Wort)',
      ['Gulag', 'GULag', 'der Gulag'],
      'Die Abkürzung Gulag steht für die Hauptverwaltung der Lager.',
    ),
    wiki('Stalinismus'),
  ],
])

// ---------------------------------------------------------------------------
// Sinti und Roma, „Aktion T4“ und weitere Verfolgte (ost)
// ---------------------------------------------------------------------------
const PORAJMOS: [string, string] = ['Stiftung Denkmal für die ermordeten Juden Europas: Denkmal für die Sinti und Roma', 'https://www.stiftung-denkmal.de/denkmaeler/denkmal-fuer-die-im-nationalsozialismus-ermordeten-sinti-und-roma-europas/']
const GEDENKTAG: [string, string] = ['bpb: Europäischer Holocaust-Gedenktag für Sinti und Roma', 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/523633/europaeischer-holocaust-gedenktag-fuer-sinti-und-roma/']
const T4 = wiki('Aktion T4')
const P175 = wiki('Paragraph 175')

const WEITERE_OPFER = ergTopic('weitere-opfer', 'Sinti und Roma, „Aktion T4“ und weitere Verfolgte', 'ost', 'Porajmos', [
  [
    'auschwitz-erlass',
    'Himmler erließ im Dezember 1942 eine Anordnung gegen Sinti und Roma. In Auschwitz-Birkenau entstand dafür ein eigener Lagerabschnitt.',
    mc(
      'Was bewirkte Himmlers Erlass vom Dezember 1942 gegen Sinti und Roma?',
      'Familien wurden nach Auschwitz-Birkenau deportiert',
      ['Er hob alle früheren Verbote gegen sie auf', 'Er gewährte ihnen Ausreisepapiere nach Schweden', 'Er beendete die Deportationen aus dem Reich'],
      'Rund 23.000 Sinti und Roma aus mehreren Ländern wurden nach Auschwitz deportiert. Die meisten starben an Hunger, Seuchen und in Gaskammern.',
    ),
    GEDENKTAG,
  ],
  [
    'gedenktag',
    'Im Sommer 1944 löste die SS den Lagerabschnitt für Sinti und Roma in Birkenau auf und ermordete die verbliebenen Gefangenen. Das Europäische Parlament machte diesen Tag 2015 zum Gedenktag.',
    word(
      'An welchem Kalendertag im August erinnert der europäische Holocaust-Gedenktag an die ermordeten Sinti und Roma? (Tag und Monat)',
      ['2. August', '2.8.', '2.8', 'zweiter August'],
      'Der 2. August erinnert an die Ermordung der letzten Häftlinge des Lagerabschnitts 1944.',
    ),
    GEDENKTAG,
  ],
  [
    'anerkennung',
    'Nach 1945 wurden Überlebende häufig erneut diskriminiert. Bürgerrechtlerinnen und Bürgerrechtler kämpften jahrzehntelang um die Anerkennung des Völkermords.',
    sort(
      'Ordne die Schritte zur Anerkennung des Völkermords (ältestes zuerst).',
      [
        'Bundesgerichtshof verneint rassische Verfolgung vor 1943',
        'Bürgerrechtsarbeit von Sinti und Roma macht Druck',
        'Die Bundesregierung erkennt den Völkermord an',
        'Denkmal in Berlin wird eingeweiht',
      ],
      '1956 Urteil, 1980 Hungerstreik in Dachau, 1982 Anerkennung durch Kanzler Schmidt, 2012 Denkmal.',
    ),
    wiki('Zentralrat Deutscher Sinti und Roma'),
  ],
  [
    'denkmal',
    'Das Denkmal für die ermordeten Sinti und Roma Europas steht in Berlin nahe dem Reichstag. Es wurde 2012 nach einem Entwurf von Dani Karavan eingeweiht.',
    source({
      mode: 'text',
      question: 'Notiz zum Berliner Denkmal für die ermordeten Sinti und Roma: Welche Sätze nennen die Gestaltung, welche deuten sie?',
      source: example('Notiz zum Denkmal in Berlin', 2024),
      categories: ['Gestaltung', 'Deutung'],
      segments: [
        { text: 'In der Mitte eines runden Wasserbeckens liegt ein dreieckiger Stein.', category: 'Gestaltung' },
        { text: 'Rund um das Wasser ist ein Gedicht zu lesen.', category: 'Gestaltung' },
        { text: 'Das stille Wasser soll wohl zum Nachdenken anregen.', category: 'Deutung' },
        { text: 'Die täglich neue Blume soll vermutlich das Weiterleben der Erinnerung zeigen.', category: 'Deutung' },
        { text: 'Ich war im Sommer dort.' },
      ],
      solution: 'Gestaltung: Sätze 1 und 2; Deutung: Sätze 3 und 4',
      explanation: 'Form und Text kann man beobachten. Worte wie „wohl“ und „vermutlich“ zeigen Deutung.',
    }),
    PORAJMOS,
  ],
  [
    't4-ermaechtigung',
    'Ein Schreiben Hitlers sollte die Krankenmorde decken. Ein Gesetz dafür gab es nicht, und die Aktion wurde geheim gehalten.',
    mc(
      'Was zeigt die Rückdatierung des „Euthanasie“-Schreibens auf den 1. September 1939?',
      'Die Morde sollten mit dem Krieg verbunden werden',
      ['Der Reichstag hatte ein gültiges Gesetz beschlossen', 'Die Aktion begann erst lange nach dem Kriegsende', 'Die Tötungsanstalten waren erst ab diesem Tag erlaubt'],
      'Das Schreiben hatte keine Rechtsgültigkeit. Die Morde liefen unter Geheimhaltung und mit Tarnorganisationen.',
    ),
    T4,
  ],
  [
    't4-orte',
    'Die zentralen Morde geschahen in sechs Anstalten mit Gaskammern. Eine davon stand in Bernburg.',
    classify(
      'Gehört der Ort zu den sechs zentralen Tötungsanstalten der „Aktion T4“?',
      ['Tötungsanstalt der Aktion T4', 'Gehört nicht dazu'],
      [
        ['Hadamar', 0],
        ['Grafeneck', 0],
        ['Pirna-Sonnenstein', 0],
        ['Dachau', 1],
        ['Buchenwald', 1],
      ],
      'Die sechs Anstalten waren Grafeneck, Brandenburg, Hartheim, Sonnenstein, Bernburg und Hadamar. Dachau und Buchenwald waren Konzentrationslager.',
    ),
    T4,
  ],
  [
    't4-stopp',
    'Die Krankenmorde wurden in der Bevölkerung bekannt. Im Sommer 1941 wurden die zentralen Vergasungen eingestellt, das Morden ging aber weiter.',
    word(
      'Welcher Bischof aus Münster verurteilte die Krankenmorde im August 1941 öffentlich in einer Predigt? (Nachname)',
      ['Galen', 'von Galen', 'Clemens August von Galen'],
      'Bischof Clemens August von Galen protestierte öffentlich. Danach ließ Hitler die zentrale Aktion einstellen.',
    ),
    T4,
  ],
  [
    't4-weiter',
    'Im August 1941 wurden die Vergasungen der „Aktion T4“ eingestellt. Die Anstalten und ihr Personal blieben jedoch bestehen.',
    source({
      mode: 'evidence',
      question: 'Erfundener Bericht: Tippe die Stellen an, die zeigen, dass das Morden nach dem Stopp weiterging.',
      statement: 'Nach dem Ende der Vergasungen wurden weiter Kranke getötet.',
      source: example('Erfundener Anstaltsbericht', 1943),
      context: 'Erfundenes Beispiel zur Quellenarbeit.',
      segments: [
        { text: 'Die Transporte in die Gasanstalt sind eingestellt.' },
        { text: 'Die Kost für die Pfleglinge wurde stark gekürzt.', evidence: true },
        { text: 'Schwerkranke erhielten hohe Dosen Schlafmittel und starben in der Nacht.', evidence: true },
        { text: 'Das Dach des Hauses wurde repariert.' },
      ],
      solution: 'Hungerkost und überdosierte Medikamente',
      explanation: 'Die Morde gingen dezentral weiter. Die Forschung nennt mehr als 200.000 Opfer der Krankenmorde insgesamt.',
    }),
    T4,
  ],
  [
    'sterilisation',
    'Schon 1933 beschloss die Regierung ein Gesetz zur Zwangssterilisation. Es traf vor allem Menschen, denen man „Erbkrankheiten“ zuschrieb.',
    cause(
      'Ordne jeder Maßnahme ihre Zielsetzung in der NS-Rassenideologie zu.',
      [
        ['Gesetz zur Zwangssterilisation', 'Betroffene sollen keine Kinder bekommen'],
        ['„Aktion T4“', 'Kranke, die als „lebensunwert“ galten, werden ermordet'],
        ['Verschärfung des § 175', 'Homosexuelle Männer werden stärker verfolgt'],
        ['Erfassung durch „Rasseforschung“', 'Sinti und Roma werden für Deportationen vorbereitet'],
      ],
      'Ausgrenzung begann mit Erfassung und Gesetzen und führte bis zum Mord.',
    ),
    wiki('Gesetz zur Verhütung erbkranken Nachwuchses'),
  ],
  [
    'jehovas',
    'Eine kleine Glaubensgemeinschaft verweigerte den Hitlergruß und den Wehrdienst. Das Regime verfolgte ihre Mitglieder schon früh und verschärfte die Strafen im Krieg.',
    word(
      'Welche christliche Glaubensgemeinschaft wurde in der NS-Zeit verfolgt, weil ihre Mitglieder unter anderem Wehrdienst und Hitlergruß verweigerten?',
      ['Zeugen Jehovas', 'die Zeugen Jehovas', 'Bibelforscher'],
      'Die Zeugen Jehovas, damals auch Bibelforscher genannt, wurden wegen ihrer Verweigerung verfolgt.',
    ),
    wiki('Kennzeichnung der Häftlinge in den Konzentrationslagern'),
  ],
  [
    'winkel',
    'In den Konzentrationslagern kennzeichnete die SS Häftlingsgruppen mit farbigen Stoffdreiecken. Die Kennzeichnung sollte Gruppen trennen und herabsetzen.',
    match(
      'Ordne jeder Farbe die Häftlingsgruppe zu.',
      [
        ['Rosa Winkel', 'Als homosexuell verfolgte Männer'],
        ['Lila Winkel', 'Zeugen Jehovas'],
        ['Schwarzer Winkel', 'Als „asozial“ verfolgte Menschen'],
        ['Grüner Winkel', 'Als „Berufsverbrecher“ eingestufte Menschen'],
      ],
      'Besucher mit Sondergenehmigung',
      'Die Abzeichen wurden nach Gruppen vergeben. Die Begriffe „asozial“ und „Berufsverbrecher“ waren Zuschreibungen der Verfolger.',
    ),
    wiki('Kennzeichnung der Häftlinge in den Konzentrationslagern'),
  ],
  [
    'paragraph175',
    'Die Verfolgung homosexueller Männer endete nicht 1945. In der Bundesrepublik galt der verschärfte § 175 noch lange weiter.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen zum § 175 auf den Zeitstrahl.',
      axis: { min: 1930, max: 2020, step: 1, tickStep: 20 },
      events: [
        { label: 'Verschärfung des § 175', year: 1935, tolerance: 3 },
        { label: 'Erste große Reform in der BRD', year: 1969, tolerance: 3 },
        { label: '§ 175 wird ganz gestrichen', year: 1994, tolerance: 3 },
        { label: 'Verurteilte werden rehabilitiert', year: 2017, tolerance: 3 },
      ],
      solution: '1935 Verschärfung, 1969 Reform, 1994 Streichung, 2017 Rehabilitierung',
      explanation: '1935 verschärft, 1969 liberalisiert, 1994 aufgehoben, 2017 wurden Urteile aufgehoben.',
    }),
    P175,
  ],
  [
    'spaete-anerkennung',
    'Manche Verfolgtengruppen erhielten erst sehr spät Anerkennung. Dazu trugen Vorurteile nach 1945 bei.',
    mc(
      'Welche Gruppen erkannte der Bundestag erst 2020 ausdrücklich als Opfer des Nationalsozialismus an?',
      'Als „asozial“ Verfolgte und „Berufsverbrecher“',
      ['Die Besatzungssoldaten der vier Siegermächte', 'Die Angehörigen der Verwaltung der SS im Lager', 'Die Richter und Ankläger des Volksgerichtshofs'],
      'Der Beschluss vom Februar 2020 würdigte, dass niemand zu Recht im Konzentrationslager saß.',
    ),
    wiki('Asoziale (Nationalsozialismus)'),
  ],
  [
    'erinnerung-motive',
    'Erinnerung an verschiedene Verfolgtengruppen folgt keiner Rangfolge. Jede Gruppe hat eigene Erfahrungen und Wege der Anerkennung.',
    multi(
      'Welche zwei Aussagen sind für ein angemessenes Gedenken an weitere Verfolgte richtig?',
      ['Die Gruppen und ihre Verfolgung werden genau unterschieden', 'Die Perspektive der Betroffenen und ihrer Nachkommen zählt'],
      ['Gedenken soll nur eine einzige Gruppe nennen', 'Die Sprache der Verfolger wird unkommentiert übernommen', 'Spätere Diskriminierung spielt für die Geschichte keine Rolle'],
      'Genaue Benennung, Beteiligung der Betroffenen und Blick auf die Nachkriegszeit gehören zum Gedenken.',
    ),
    PORAJMOS,
  ],
  [
    'begriff',
    'Für den Völkermord an Sinti und Roma gibt es verschiedene Bezeichnungen. Nicht alle Verbände verwenden dieselbe.',
    classify(
      'Verharmlosende Sprache der Täter oder sachliche Benennung?',
      ['Tarnwort der Täter', 'Sachliche Benennung'],
      [
        ['„Gnadentod“ für die Krankenmorde', 0],
        ['„Umsiedlung“ für Deportationen', 0],
        ['Völkermord an den Sinti und Roma', 1],
        ['Ermordung kranker und behinderter Menschen', 1],
      ],
      'Die Täter verschleierten ihre Verbrechen mit harmlosen Wörtern. Sachliche Sprache benennt, was geschah.',
    ),
  ],
])

/** Aufgaben, die einander die Lösung nennen würden, kommen nie in dieselbe Runde. */
const verbund = (topic: GeschichteErgTopic, gruppen: string[][]): GeschichteErgTopic => ({
  ...topic,
  generate: (rng) => {
    const task = topic.generate(rng)
    const extra = gruppen.flatMap((keys, i) =>
      keys.some((k) => task.dedupeKey?.endsWith(`:${k}`)) ? [`${topic.id}:verbund-${i}`] : [],
    )
    return { ...task, contentIds: [...(task.contentIds ?? []), ...extra] }
  },
})

export const GESCHICHTE_ERG_WELTKRIEGE_TEIL4: readonly GeschichteErgTopic[] = [
  STALIN_TERROR,
  verbund(WEITERE_OPFER, [['winkel', 'jehovas'], ['winkel', 'spaete-anerkennung']]),
]
