/**
 * Ergänzung „Weltkriege und Diktaturen“, Teil 3: Strafprozesse, Gedenken in Sachsen-Anhalt, Dokumentationen.
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-weltkriege.md.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import {
  cause, classify, ergTopic, example, match, mc, multi, sort, source, timeline, wiki, word,
} from './geschichteErgWeltkriegeHelpers'

// ---------------------------------------------------------------------------
// Von Nürnberg nach Den Haag (hs)
// ---------------------------------------------------------------------------
const NUERNBERG = wiki('Nürnberger Prozess gegen die Hauptkriegsverbrecher')
const ISTGH = wiki('Internationaler Strafgerichtshof')

const STRAFPROZESSE = ergTopic('strafprozesse', 'Von Nürnberg nach Den Haag', 'hs', 'Völkerstrafrecht', [
  [
    'bild',
    'Im Herbst 1945 begann in Nürnberg ein Gerichtsverfahren gegen führende Nationalsozialisten. Richter kamen aus den USA, der Sowjetunion, Großbritannien und Frankreich.',
    source({
      mode: 'image',
      question: 'Das Foto zeigt den Gerichtssaal in Nürnberg. Ordne jedem Punkt die passende Deutung zu.',
      source: { author: 'US Army Signal Corps', title: 'Angeklagte auf der Anklagebank', year: 1945, reference: 'Nürnberg 1945/46, gemeinfrei', kind: 'original' },
      image: {
        src: '/history/ge-os14-nuernberg-anklagebank.jpg',
        alt: 'Gerichtssaal: Männer mit Kopfhörern auf zwei Bankreihen, hinten uniformierte Männer mit weißen Helmen, vorn Männer in dunklen Roben',
        attribution: 'US Army Signal Corps, gemeinfrei, via Wikimedia Commons',
        width: 960,
        height: 765,
      },
      points: [
        { x: 68, y: 23, meaning: 'Militärpolizist bewacht den Saal' },
        { x: 13, y: 53, meaning: 'Kopfhörer für die Übersetzung' },
        { x: 51, y: 65, meaning: 'Angeklagter auf der Anklagebank' },
        { x: 8, y: 82, meaning: 'Verteidiger in Robe' },
      ],
      distractors: ['Geschworene aus der Stadt', 'Reporter mit Kamera'],
      solution: 'Militärpolizist, Kopfhörer, Angeklagter, Verteidiger',
      explanation: 'Uniformen mit hellen Helmen bewachen den Saal, die Kopfhörer übertragen die Übersetzung, hinten sitzen die Angeklagten, vorn die Verteidiger.',
    }),
    NUERNBERG,
  ],
  [
    'anklage',
    'Die Anklage fasste die Vorwürfe in Gruppen zusammen. Eine davon war neu im Völkerrecht.',
    multi(
      'Welche zwei Vorwürfe gehörten zu den Anklagepunkten in Nürnberg?',
      ['Führen eines Angriffskrieges', 'Verbrechen gegen die Menschlichkeit'],
      ['Gründung einer politischen Partei', 'Teilnahme an demokratischen Wahlen', 'Austritt aus dem Völkerbund'],
      'Angeklagt waren Verschwörung, Verbrechen gegen den Frieden, Kriegsverbrechen und Verbrechen gegen die Menschlichkeit.',
    ),
    NUERNBERG,
  ],
  [
    'urteile',
    'Das Gericht prüfte Beweise wie Befehle, Akten und Filme. Jeder Angeklagte durfte sich äußern und hatte einen Verteidiger.',
    mc(
      'Was gilt für die Urteile im Hauptkriegsverbrecherprozess?',
      'Todesstrafen, Haftstrafen und auch Freisprüche',
      ['Alle Angeklagten wurden sofort freigesprochen', 'Alle erhielten genau dieselbe Geldstrafe', 'Niemand wurde vor dem Urteil angehört'],
      'Zwölf Angeklagte erhielten die Todesstrafe, mehrere Haftstrafen, drei wurden freigesprochen. Jeder Fall wurde einzeln geprüft.',
    ),
    NUERNBERG,
  ],
  [
    'ablauf',
    'Die juristische Aufarbeitung endete nicht 1946. Später entstanden weitere internationale Gerichte.',
    sort(
      'Ordne die Gerichte (ältestes zuerst).',
      [
        'Hauptkriegsverbrecherprozess in Nürnberg',
        'UN-Tribunal für das frühere Jugoslawien',
        'UN-Tribunal für Ruanda',
        'Internationaler Strafgerichtshof nimmt Arbeit auf',
      ],
      '1945/46 Nürnberg, 1993 Jugoslawien-Tribunal, 1994 Ruanda-Tribunal, 2002 Strafgerichtshof.',
    ),
  ],
  [
    'jahre',
    'Zwischen dem ersten großen Prozess und dem ständigen Gericht lagen Jahrzehnte. Erst nach dem Ende des Kalten Krieges wurden neue Gerichte möglich.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1940, max: 2010, step: 1, tickStep: 10 },
      events: [
        { label: 'Beginn des Nürnberger Prozesses', year: 1945, tolerance: 1 },
        { label: 'Völkermordkonvention der UN', year: 1948, tolerance: 1 },
        { label: 'Tribunal für Jugoslawien', year: 1993, tolerance: 3 },
        { label: 'Ständiges Weltstrafgericht startet', year: 2002, tolerance: 3 },
      ],
      solution: '1945 Nürnberg, 1948 Konvention, 1993 Tribunal, 2002 Gerichtshof',
      explanation: 'Nürnberg 1945, Völkermordkonvention 1948, Jugoslawien-Tribunal 1993, Start des Gerichtshofs 2002.',
    }),
  ],
  [
    'milosevic',
    'Das UN-Tribunal für das frühere Jugoslawien klagte 1999 sogar einen Präsidenten an, der noch im Amt war. Der Prozess begann 2002.',
    word(
      'Der frühere Präsident Serbiens und Jugoslawiens wurde vor einem UN-Gericht angeklagt und starb 2006 vor dem Urteil. Wie hieß er? (Nachname)',
      ['Milošević', 'Milosevic', 'Slobodan Milošević', 'Slobodan Milosevic'],
      'Slobodan Milošević war der erste amtierende Staatschef, den ein solches Gericht anklagte. Wegen seines Todes gab es kein Urteil.',
    ),
    wiki('Internationaler Strafgerichtshof für das ehemalige Jugoslawien'),
  ],
  [
    'ruanda',
    'Die Vereinten Nationen setzten in den 1990er Jahren besondere Gerichte ein. Eines davon arbeitete in der Stadt Arusha in Tansania.',
    mc(
      'Wofür war das UN-Tribunal in Arusha (Tansania) zuständig?',
      'Für den Völkermord in Ruanda',
      ['Für die Kriege im früheren Jugoslawien', 'Für deutsche Kriegsverbrecher nach 1945', 'Für Streit um Grenzen zwischen Staaten'],
      'Das Ruanda-Tribunal verurteilte Verantwortliche für den Völkermord. Seine Verhandlungen fanden in Arusha statt.',
    ),
    wiki('Völkerstrafrecht'),
  ],
  [
    'begriffe',
    'Das Völkerrecht benennt schwerste Verbrechen. Die Begriffe unterscheiden sich in Ziel und Zusammenhang.',
    match(
      'Ordne jedem Begriff die Erklärung zu.',
      [
        ['Völkermord', 'Taten mit der Absicht, eine Gruppe ganz oder teilweise zu vernichten'],
        ['Verbrechen gegen die Menschlichkeit', 'Ausgedehnte oder planmäßige Angriffe auf Zivilisten'],
        ['Kriegsverbrechen', 'Schwere Verstöße gegen die Regeln im Krieg'],
        ['Angriffskrieg', 'Ein Staat überfällt einen anderen ohne Recht dazu'],
      ],
      'Zwei Staaten streiten über Zölle',
      'Alle vier Verbrechen können heute vor internationalen Gerichten verfolgt werden.',
    ),
    wiki('Völkerstrafrecht'),
  ],
  [
    'vorrang',
    'Der Strafgerichtshof arbeitet seit 2002. Er ist eine eigene Organisation und kein Teil der Vereinten Nationen.',
    mc(
      'Wann kann der Internationale Strafgerichtshof in der Regel tätig werden?',
      'Wenn ein Staat nicht selbst verfolgen will oder kann',
      ['Immer zuerst, noch vor jedem Gericht eines Staates', 'Nur dann, wenn alle Staaten der Erde zustimmen', 'Nur wenn ein Staat selbst darum bittet'],
      'Die nationalen Gerichte haben Vorrang. Der Gerichtshof ergänzt sie.',
    ),
    ISTGH,
  ],
  [
    'mitglieder',
    'Nicht alle Staaten machen beim Gerichtshof mit. Stand 2026 gehören einige große Staaten nicht dazu.',
    classify(
      'Mitgliedstaat des Strafgerichtshofs (Stand 2026) oder nicht?',
      ['Mitglied', 'Kein Mitglied'],
      [
        ['Deutschland', 0],
        ['Frankreich', 0],
        ['China', 1],
        ['USA', 1],
      ],
      'Deutschland und Frankreich sind Vertragsstaaten. China und die USA sind nicht Mitglied. Das begrenzt die Macht des Gerichts.',
    ),
    ISTGH,
  ],
  [
    'grenzen',
    'Auch internationale Gerichte haben Grenzen. Sie brauchen Beweise, Zusammenarbeit und Zeit.',
    cause(
      'Ordne jedem Problem seine Folge zu.',
      [
        ['Ein Angeklagter wird nicht ausgeliefert', 'Der Prozess kann nicht beginnen'],
        ['Zeugen haben Angst um ihr Leben', 'Aussagen müssen besonders geschützt werden'],
        ['Ein Staat ist kein Mitglied', 'Das Gericht ist dort oft nicht zuständig'],
        ['Ein Verfahren dauert viele Jahre', 'Manche Beschuldigte sterben vor dem Urteil'],
      ],
      'Recht braucht Zusammenarbeit der Staaten. Sonst bleiben Verbrechen ungesühnt.',
    ),
    ISTGH,
  ],
  [
    'quelle-anklage',
    'Eine Rede der Anklage ist eine Quelle. Sie zeigt, wie die Ankläger ihr Ziel begründeten.',
    source({
      mode: 'text',
      question: 'Erfundener Vortrag eines Anklägers: Welche Sätze begründen das Verfahren, welche beschreiben Taten?',
      source: example('Erfundener Anklagevortrag', 1945),
      categories: ['Begründung des Verfahrens', 'Beschreibung von Taten'],
      context: 'Erfundenes Beispiel nach dem Muster solcher Reden.',
      segments: [
        { text: 'Die Angeklagten sollen persönlich Verantwortung tragen.', category: 'Begründung des Verfahrens' },
        { text: 'Gefangene wurden erschossen.', category: 'Beschreibung von Taten' },
        { text: 'Recht soll an die Stelle von Rache treten.', category: 'Begründung des Verfahrens' },
        { text: 'Dörfer wurden niedergebrannt.', category: 'Beschreibung von Taten' },
        { text: 'Hohes Gericht!' },
      ],
      solution: 'Begründung: Sätze 1 und 3; Taten: Sätze 2 und 4',
      explanation: 'Verantwortung und Recht begründen das Verfahren. Erschießungen und Brände sind Taten.',
    }),
  ],
  [
    'befehl',
    'Vor Gericht beriefen sich viele Angeklagte auf Anweisungen ihrer Vorgesetzten. Die Richter mussten entscheiden, was das für die Schuld bedeutet.',
    mc(
      'Ein Angeklagter sagt: „Ich habe nur Befehle befolgt.“ Was galt in Nürnberg?',
      'Ein Befehl befreit nicht von eigener Verantwortung',
      ['Wer auf Befehl handelt, ist immer unschuldig', 'Nur wer selbst Befehle gab, durfte aussagen', 'Befehle waren im Krieg nie erlaubt'],
      'Die Berufung auf Befehle schützte nicht vor Strafe. Das ist bis heute ein wichtiger Grundsatz.',
    ),
    NUERNBERG,
  ],
  [
    'ort',
    'Der Internationale Strafgerichtshof ist ein ständiges Gericht. Es arbeitet seit 2002 und verfolgt einzelne Personen, nicht ganze Staaten.',
    word(
      'In welcher Stadt hat der Internationale Strafgerichtshof seinen Sitz?',
      ['Den Haag', 'Haag', 's-Gravenhage'],
      'Der Gerichtshof hat seinen Sitz in Den Haag.',
    ),
    ISTGH,
  ],
  [
    'deutsche-gerichte',
    'Deutschland hat ein Gesetz, mit dem seine Gerichte schwerste Verbrechen aus anderen Ländern verfolgen können. Es stammt von 2002.',
    word(
      'Wie heißt der Grundsatz, nach dem schwerste Verbrechen auch weit weg vom Tatort verfolgt werden dürfen? (ein Wort, „…prinzip“)',
      ['Weltrechtsprinzip', 'das Weltrechtsprinzip', 'Universalitätsprinzip'],
      'Nach dem Weltrechtsprinzip kann etwa ein deutsches Gericht Folter in einem anderen Land ahnden, wenn die Täter hier leben.',
    ),
    wiki('Völkerstrafgesetzbuch'),
  ],
])

// ---------------------------------------------------------------------------
// NS-Lager und Gedenken in Sachsen-Anhalt (hs, Region)
// ---------------------------------------------------------------------------
const BERNBURG: [string, string] = ['Gedenkstätte für Opfer der NS-„Euthanasie“ Bernburg', 'https://gedenkstaette-bernburg.sachsen-anhalt.de/']
const LICHTENBURG: [string, string] = ['Gedenkstätte KZ Lichtenburg Prettin', 'https://gedenkstaette-lichtenburg.sachsen-anhalt.de/']
const LANGENSTEIN: [string, string] = ['Gedenkstätte für die Opfer des KZ Langenstein-Zwieberge', 'https://gedenkstaette-langenstein.sachsen-anhalt.de/']
const GARDELEGEN: [string, string] = ['Gedenkstätte Feldscheune Isenschnibbe Gardelegen', 'https://gedenkstaette-gardelegen.sachsen-anhalt.de/']
const HALLE: [string, string] = ['Gedenkstätte ROTER OCHSE Halle (Saale)', 'https://gedenkstaette-halle.sachsen-anhalt.de/']
const STIFTUNG: [string, string] = ['Stiftung Gedenkstätten Sachsen-Anhalt', 'https://stgs.sachsen-anhalt.de/']

const NS_GEDENKEN = ergTopic('ns-gedenken-region', 'NS-Lager und Gedenken in Sachsen-Anhalt', 'hs', 'Stiftung Gedenkstätten Sachsen-Anhalt', [
  [
    'orte',
    'In Sachsen-Anhalt gibt es mehrere Gedenkstätten an Orten von NS-Verbrechen. Jeder Ort hat seine eigene Geschichte.',
    match(
      'Ordne jeden Gedenkort seiner Geschichte zu.',
      [
        ['Bernburg', 'Anstalt, in der Kranke mit Gas ermordet wurden'],
        ['Prettin', 'Schloss Lichtenburg, ab 1933 Konzentrationslager'],
        ['Langenstein-Zwieberge', 'Außenlager, in dem Häftlinge Stollen graben mussten'],
        ['Gardelegen', 'Feldscheune: Ort eines Massakers an Häftlingen 1945'],
      ],
      'Ort, an dem 1945 die Kapitulation unterzeichnet wurde',
      'Alle vier Orte erinnern an Opfer der NS-Gewalt.',
    ),
    STIFTUNG,
  ],
  [
    'lichtenburg',
    'Im Renaissanceschloss Lichtenburg in Prettin richteten die Nationalsozialisten 1933 ein Lager ein. Später wurde es zum ersten zentralen Lager für Frauen.',
    sort(
      'Ordne die Nutzung des Schlosses Lichtenburg in der NS-Zeit (ältestes zuerst).',
      [
        'Konzentrationslager für Männer',
        'Erstes zentrales Konzentrationslager für Frauen',
        'Außenlager eines anderen Konzentrationslagers',
        'Räumung des Lagers am Kriegsende',
      ],
      'Männerlager ab 1933, Frauenlager ab 1937, Außenlager ab 1941 bis April 1945.',
    ),
    LICHTENBURG,
  ],
  [
    'bernburg',
    'In Bernburg erinnert eine Gedenkstätte an die Ermordung von kranken und behinderten Menschen. Dort starben auch Häftlinge aus Konzentrationslagern.',
    word(
      'Wie nannten die Nationalsozialisten beschönigend die Ermordung kranker und behinderter Menschen? (griechisches Wort für „schöner Tod“)',
      ['Euthanasie', 'die Euthanasie'],
      'Das Wort „Euthanasie“ verschleierte Mord. Deshalb steht es heute oft in Anführungszeichen.',
    ),
    STIFTUNG,
  ],
  [
    'bernburg-opfer',
    'Die Anstalt Bernburg arbeitete von 1940 bis 1943 als Tötungsstätte. Sie gehörte zu mehreren solchen Anstalten im Reich.',
    mc(
      'Wer wurde in Bernburg ermordet?',
      'Kranke aus Heimen und auch Häftlinge aus Konzentrationslagern',
      ['Nur Soldaten, die im Kampf verwundet wurden', 'Nur Verbrecher nach einem ordentlichen Gericht', 'Nur Kriegsgefangene aus einem einzigen Land'],
      'Rund 14.000 Patientinnen und Patienten sowie KZ-Häftlinge wurden in Bernburg ermordet.',
    ),
    BERNBURG,
  ],
  [
    'langenstein',
    'Ab April 1944 mussten Häftlinge bei Halberstadt ein Stollensystem in die Berge treiben. Sie litten unter Hunger und schwerer Arbeit.',
    cause(
      'Ordne jedem Umstand seine Folge zu.',
      [
        ['Die Rüstung soll unter die Erde verlegt werden', 'Häftlinge müssen lange Stollen graben'],
        ['Die Verpflegung ist völlig unzureichend', 'Viele Häftlinge sterben an Entkräftung'],
        ['Häftlinge kommen aus vielen Ländern', 'Die Gedenkstätte erinnert an Menschen vieler Nationen'],
        ['Das Lager gehört zu Buchenwald', 'Die Häftlinge wurden von dort hergebracht'],
      ],
      'Zwangsarbeit für die Rüstung führte zu Tod und Leid. Das Lager war ein Außenlager von Buchenwald.',
    ),
    LANGENSTEIN,
  ],
  [
    'gardelegen',
    'Bei Gardelegen erinnert eine Gedenkstätte an eine Feldscheune und an einen Friedhof. Besucher erfahren dort, wer die Toten waren und woher sie kamen.',
    mc(
      'Warum ist Gardelegen ein wichtiger Erinnerungsort für das Kriegsende?',
      'Kurz vor Kriegsende wurden dort Häftlinge ermordet',
      ['Dort wurde die deutsche Kapitulation unterzeichnet', 'Dort fand der erste große Nürnberger Prozess statt', 'Dort begann der Zweite Weltkrieg mit einem Angriff'],
      'Das Massaker zeigt: Die Gewalt ging bis zu den letzten Kriegstagen weiter.',
    ),
    GARDELEGEN,
  ],
  [
    'halle',
    'Der „Rote Ochse“ in Halle war eine Strafanstalt. In der NS-Zeit wurden dort auch Todesurteile vollstreckt, später nutzte die Staatssicherheit der DDR Teile als Haftanstalt.',
    classify(
      'Zu welcher Zeit gehört die Nutzung des „Roten Ochsen“?',
      ['NS-Zeit', 'Zeit nach 1945'],
      [
        ['Hinrichtungen nach Urteilen der NS-Justiz', 0],
        ['Haft nach schweren Urteilen der NS-Justiz', 0],
        ['Haftanstalt der Staatssicherheit der DDR', 1],
        ['Nutzung durch die sowjetische Besatzungsmacht', 1],
      ],
      'Der Ort erinnert an Unrecht zweier Diktaturen. Man muss die Zeiten genau unterscheiden.',
    ),
    HALLE,
  ],
  [
    'halle-bild',
    'Gedenkstätten sind oft an den Originalorten. Besucher sehen Räume und erfahren die Geschichte der Menschen dort.',
    source({
      mode: 'text',
      question: 'Erfundener Besuchsbericht: Welche Sätze beschreiben den Ort, welche die eigenen Gefühle?',
      source: example('Bericht nach einem Besuch', 2024),
      categories: ['Beschreibung', 'Eigene Gefühle'],
      segments: [
        { text: 'Die Zelle ist schmal und hat ein kleines Fenster.', category: 'Beschreibung' },
        { text: 'An der Wand hängt eine Tafel mit Namen.', category: 'Beschreibung' },
        { text: 'Mir wurde ganz still zumute.', category: 'Eigene Gefühle' },
        { text: 'Ich war traurig und auch wütend.', category: 'Eigene Gefühle' },
        { text: 'Dann fuhren wir mit dem Bus zurück.' },
      ],
      solution: 'Beschreibung: Sätze 1 und 2; Gefühle: Sätze 3 und 4',
      explanation: 'Ein Bericht kann beides enthalten. Gefühle sind wichtig, ersetzen aber keine Fakten.',
    }),
    STIFTUNG,
  ],
  [
    'stiftung',
    'Die Stiftung Gedenkstätten Sachsen-Anhalt betreibt mehrere Orte im Land. Sie bewahrt die Orte und bietet Führungen und Materialien an.',
    multi(
      'Welche zwei Aufgaben hat eine Gedenkstätte?',
      ['An die Opfer erinnern und ihre Geschichte bewahren', 'Besuchern durch Ausstellungen und Führungen Wissen vermitteln'],
      ['Heutige Straftäter in den Räumen unterbringen', 'Nur an Siege und Feste der Vergangenheit erinnern', 'Alte Akten unter Verschluss halten und nie zeigen'],
      'Gedenkstätten erinnern, forschen und vermitteln Wissen.',
    ),
    STIFTUNG,
  ],
  [
    'zeitstrahl',
    'Die Lager und Tötungsorte bestanden zu verschiedenen Zeiten. Ein Zeitstrahl macht das sichtbar.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1930, max: 1950, step: 1, tickStep: 5 },
      events: [
        { label: 'Lager im Schloss Lichtenburg', year: 1933, tolerance: 1 },
        { label: 'Morde in Bernburg beginnen', year: 1940, tolerance: 1 },
        { label: 'Massaker bei Gardelegen', year: 1945, tolerance: 1 },
      ],
      solution: '1933 Lichtenburg, 1940 Bernburg, 1945 Gardelegen',
      explanation: 'Lichtenburg ab 1933, Bernburg ab 1940, Gardelegen 1945.',
    }),
    STIFTUNG,
  ],
  [
    'erinnerung-heute',
    'Auch heute gibt es Menschen, die die NS-Verbrechen kleinreden. Wer die Orte kennt, kann dagegen argumentieren.',
    mc(
      'Jemand sagt: „Die Lager gab es doch nur weit weg.“ Was ist die beste Antwort?',
      'Auch in Sachsen-Anhalt gab es Lager und Tötungsorte',
      ['Orte und Akten spielen für Geschichte keine Rolle', 'Darüber darf man nicht sprechen, weil es lange her ist', 'Das kann man heute gar nicht mehr erforschen'],
      'Lichtenburg, Langenstein, Bernburg und Gardelegen zeigen: Die Verbrechen geschahen auch in der Region.',
    ),
    STIFTUNG,
  ],
  [
    'rechtsextremismus',
    'Rechtsextreme lehnen die Gleichwertigkeit aller Menschen ab. Einige verharmlosen oder leugnen die NS-Verbrechen.',
    multi(
      'Was kannst du tun, wenn du eine rechtsextreme Parole hörst oder liest? Wähle zwei.',
      ['Nachfragen und mit Belegen widersprechen', 'Erwachsene oder eine Beratungsstelle einbeziehen'],
      ['Die Parole weiterleiten, ohne sie zu prüfen', 'Lachen und schnell das Thema wechseln', 'Jeden Einwand verschweigen, auch bei Drohungen'],
      'Widersprechen, Hilfe holen und nichts ungeprüft teilen schützt andere.',
    ),
    wiki('Rechtsextremismus'),
  ],
  [
    'quellen-rede',
    'Fotos und Reden zeigen, was jemand zeigen oder sagen wollte. Sie sind nicht automatisch die Wahrheit.',
    match(
      'Ordne jeder Quelle die wichtigste Prüffrage zu.',
      [
        ['Foto eines Lagers', 'Wer hat es gemacht und was lässt es weg?'],
        ['Rede eines Parteiführers', 'Zu wem und mit welchem Ziel wurde gesprochen?'],
        ['Bericht eines Überlebenden', 'Wann wurde er aufgeschrieben und was hat die Person selbst erlebt?'],
        ['Gedenktafel von heute', 'Wer hat sie gestiftet und was betont sie?'],
      ],
      'Wie teuer war der Eintritt ins Museum?',
      'Jede Quelle braucht eigene Prüffragen.',
    ),
    wiki('Quellenkritik'),
  ],
  [
    'stolperstein',
    'In vielen Städten liegen kleine Messingplatten im Gehweg. Sie erinnern vor dem letzten Wohnort an einzelne Verfolgte.',
    word(
      'Wie heißen die kleinen Gedenkplatten im Gehweg, die der Künstler Gunter Demnig verlegt? (ein Wort)',
      ['Stolpersteine', 'Stolperstein', 'die Stolpersteine'],
      'Die Stolpersteine erinnern an einzelne Menschen dort, wo sie lebten.',
    ),
    wiki('Gunter Demnig'),
  ],
  [
    'gedenktag',
    'Am 27. Januar 1945 befreite die Rote Armee das Lager Auschwitz. Seit 1996 ist der Tag in Deutschland ein Gedenktag.',
    source({
      mode: 'evidence',
      question: 'Erfundene Rede zum Gedenktag: Tippe die Stelle an, die eine Aufgabe für heute nennt.',
      statement: 'Aus der Erinnerung folgt Verantwortung für die Gegenwart.',
      source: example('Erfundene Schülerrede', 2024),
      segments: [
        { text: 'Vor vielen Jahren wurde das Lager befreit.' },
        { text: 'Wir schweigen heute eine Minute.' },
        { text: 'Darum wollen wir nicht wegsehen, wenn jemand ausgegrenzt wird.', evidence: true },
      ],
      solution: '„Darum wollen wir nicht wegsehen, wenn jemand ausgegrenzt wird.“',
      explanation: 'Der Satz verbindet das Gedenken mit dem Handeln heute.',
    }),
    wiki('Tag des Gedenkens an die Opfer des Nationalsozialismus'),
  ],
])

// ---------------------------------------------------------------------------
// Dokumentar- und Spielfilme prüfen (hs)
// ---------------------------------------------------------------------------
const DOKUMENTATION = ergTopic('dokumentation', 'Dokumentar- und Spielfilme zur Geschichte prüfen', 'hs', 'Dokumentarfilm', [
  [
    'arten',
    'Filme über Vergangenheit sind verschieden gemacht. Ein Dokumentarfilm will berichten, ein Spielfilm erzählt mit Schauspielern.',
    classify(
      'Dokumentarfilm oder Spielfilm?',
      ['Dokumentarfilm', 'Spielfilm'],
      [
        ['Experten erklären alte Fotos und Akten', 0],
        ['Ein Zeitzeuge spricht vor der Kamera', 0],
        ['Schauspieler sprechen erfundene Gespräche', 1],
        ['Eine ausgedachte Liebesgeschichte spielt im Krieg', 1],
      ],
      'Dokumentationen zeigen und erklären Belege. Spielfilme erzählen mit Rollen, auch wenn sie von wahren Ereignissen handeln.',
    ),
  ],
  [
    'bestandteile',
    'Eine Dokumentation besteht aus verschiedenen Teilen. Jeder Teil wirkt anders auf die Zuschauer.',
    match(
      'Ordne jedem Bestandteil seine Aufgabe zu.',
      [
        ['Sprecher aus dem Off', 'Ordnet ein und erklärt die Bilder'],
        ['Zeitzeuge', 'Berichtet aus eigener Erinnerung'],
        ['Nachgestellte Szene', 'Zeigt mit Schauspielern, wie es gewesen sein könnte'],
        ['Archivaufnahme', 'Zeigt altes Material aus der damaligen Zeit'],
      ],
      'Nennt am Ende alle, die am Film mitgearbeitet haben',
      'Kommentar, Zeitzeugen, Spielszenen und alte Aufnahmen sind typische Bausteine.',
    ),
  ],
  [
    'musik',
    'Ein Film besteht aus Bildern, Schnitt und Ton. Auch die Teile, die man nur hört, hat jemand bewusst ausgewählt.',
    mc(
      'Unter Aufnahmen von Soldaten läuft heroische Musik. Was bewirkt das vor allem?',
      'Die Bilder wirken stolz und mutig, auch ohne Worte',
      ['Die Bilder werden dadurch automatisch wahr', 'Die Bilder verlieren dadurch jede Wirkung', 'Die Zuschauer erfahren dadurch, wer die Soldaten sind'],
      'Musik lenkt die Stimmung. Deshalb fragt man: Welches Gefühl soll entstehen?',
    ),
  ],
  [
    'nsmaterial',
    'Viele Filmaufnahmen aus der NS-Zeit wurden von der Propaganda gedreht. Sie zeigen, was das Regime zeigen wollte.',
    multi(
      'Eine Dokumentation zeigt NS-Filmaufnahmen von jubelnden Menschen. Welche zwei Fragen solltest du stellen?',
      ['Wer hat gefilmt und mit welcher Absicht?', 'Was wurde nicht gezeigt oder gezielt inszeniert?'],
      ['Wie viele Menschen sehen den Film heute?', 'Welche Musik mag der Sprecher am liebsten?', 'Ist der Film länger als eine Stunde?'],
      'Propagandabilder sind Quellen für Absichten. Sie zeigen nicht einfach die Wirklichkeit.',
    ),
    wiki('Propagandafilm'),
  ],
  [
    'pruefschritte',
    'Wer eine Dokumentation prüft, sieht zuerst genau hin. Danach vergleicht und bewertet man.',
    sort(
      'Ordne die Schritte beim Prüfen eines Films (erster Schritt zuerst).',
      [
        'Film ansehen und Teile notieren',
        'Herkunft des Materials klären',
        'Aussagen mit anderen Quellen vergleichen',
        'Eine begründete Rezension schreiben',
      ],
      'Beobachten, Herkunft klären, vergleichen und erst dann urteilen.',
    ),
    wiki('Filmanalyse'),
  ],
  [
    'rezension',
    'Wer ein Werk bespricht, nennt Stärken und Schwächen. Die Meinung muss mit Gründen belegt werden, damit andere sie prüfen können.',
    source({
      mode: 'text',
      question: 'Erfundene Kurzrezension: Welche Sätze beschreiben den Inhalt, welche bewerten?',
      source: example('Rezension zu einem Geschichtsfilm', 2024),
      categories: ['Inhalt', 'Bewertung'],
      segments: [
        { text: 'Der Film erzählt vom Leben in einer Fabrik im Krieg.', category: 'Inhalt' },
        { text: 'Zwei ehemalige Arbeiterinnen berichten darin.', category: 'Inhalt' },
        { text: 'Die Spielszenen sind leider zu dramatisch.', category: 'Bewertung' },
        { text: 'Die Berichte der Frauen sind sehr eindrücklich.', category: 'Bewertung' },
        { text: 'Er dauert 45 Minuten.' },
      ],
      solution: 'Inhalt: Sätze 1 und 2; Bewertung: Sätze 3 und 4',
      explanation: 'Eine gute Rezension trennt Beschreibung und Urteil und begründet das Urteil.',
    }),
    wiki('Rezension'),
  ],
  [
    'zeitzeuge',
    'Zeitzeugen erzählen, was sie selbst erlebt haben. Ihre Berichte zeigen, wie sich Ereignisse für einzelne Menschen angefühlt haben.',
    mc(
      'Warum sollte man den Bericht eines Zeitzeugen mit anderen Quellen vergleichen?',
      'Erinnerung ist persönlich und kann sich irren',
      ['Zeitzeugen dürfen nur über Zahlen sprechen', 'Nur Bücher dürfen etwas über Vergangenheit sagen', 'Ein Bericht gilt erst, wenn er sehr lang ist'],
      'Ein Bericht zeigt eine Sicht. Vergleiche helfen, ihn einzuordnen, ohne ihn abzuwerten.',
    ),
    wiki('Zeitzeuge'),
  ],
  [
    'podcast',
    'Geschichte wird nicht nur im Film erzählt, sondern auch nur zum Hören. Dabei fehlen die Bilder, und Stimme und Ton lenken die Wirkung.',
    word(
      'Wie heißen Audio-Reihen im Internet, die man abonnieren und jederzeit hören kann?',
      ['Podcast', 'Podcasts'],
      'Podcasts sind Hörsendungen. Auch ihre Aussagen muss man prüfen.',
    ),
    wiki('Hörfunk'),
  ],
  [
    'portraet',
    'Filme stellen bekannte Personen oft sehr verschieden dar. Ein Film kann sie als Helden oder als Schurken zeigen.',
    cause(
      'Ordne jeder Gestaltung die wahrscheinliche Wirkung zu.',
      [
        ['Die Kamera schaut von unten auf die Person', 'Die Person wirkt groß und mächtig'],
        ['Die Kamera schaut von oben auf die Person', 'Die Person wirkt klein oder hilflos'],
        ['Nur private, freundliche Szenen werden gezeigt', 'Die Person wirkt harmlos und sympathisch'],
        ['Taten und Opfer werden weggelassen', 'Das Bild der Person wird einseitig'],
      ],
      'Kamera und Auswahl lenken, wie man eine Person sieht. Man muss fragen, was fehlt.',
    ),
    wiki('Kameraperspektive'),
  ],
  [
    'fiktion',
    'Spielfilme füllen Lücken der Quellen mit Erfundenem. Das muss nicht falsch wirken, ist aber kein Beleg.',
    classify(
      'Ein Film zeigt das Leben eines Herrschers. Was ist durch Quellen belegbar, was erfunden oder vermutet?',
      ['Kann durch Quellen belegt sein', 'Eher erfunden oder vermutet'],
      [
        ['Das Datum eines Vertrags, den es als Urkunde gibt', 0],
        ['Der Ort einer Krönung aus einer Chronik', 0],
        ['Die Worte bei einem geheimen Gespräch ohne Zeugen', 1],
        ['Die Gedanken der Hauptfigur beim Aufstehen', 1],
      ],
      'Urkunden und Berichte können Daten und Orte belegen. Gedanken und private Worte ohne Aufzeichnung sind Erfindung.',
    ),
    wiki('Historienfilm'),
  ],
  [
    'zahlen',
    'Alte Aufnahmen haben oft eine eigene Geschichte. Sie werden manchmal in einem falschen Zusammenhang gezeigt.',
    source({
      mode: 'evidence',
      question: 'Erfundener Bericht über einen Film: Tippe die Stellen an, die zeigen, dass Material falsch verwendet wurde.',
      statement: 'Das Material wird irreführend verwendet.',
      source: example('Notiz einer Schülerin', 2024),
      segments: [
        { text: 'Der Sprecher sagt, die Bilder stammten aus dem Jahr 1944.' },
        { text: 'Laut Archiv wurden sie aber schon 1936 gedreht.', evidence: true },
        { text: 'Ohne jeden Hinweis wurden später fremde Motorengeräusche dazugemischt.', evidence: true },
        { text: 'Die Aufnahmen sind schwarz-weiß.' },
      ],
      solution: 'Falsches Jahr und heimlich zugefügter Ton',
      explanation: 'Falsche Datierung und nicht gekennzeichneter Ton verändern, was man zu sehen glaubt.',
    }),
    wiki('Filmarchiv'),
  ],
  [
    'gute-doku',
    'Seriöse Dokumentationen machen ihre Arbeit nachvollziehbar. So kann das Publikum prüfen.',
    multi(
      'Woran erkennst du eine seriöse Dokumentation? Wähle zwei.',
      ['Quellen und Herkunft der Aufnahmen werden genannt', 'Nachgestellte Szenen sind als solche gekennzeichnet'],
      ['Es läuft möglichst laute Musik unter jedem Satz', 'Alle Zweifel und Gegenmeinungen werden verschwiegen', 'Am Ende wird zum Kauf eines Produkts gedrängt'],
      'Offene Quellen und Kennzeichnung schaffen Vertrauen.',
    ),
  ],
  [
    'darstellung',
    'Filme über Vergangenes entstehen zu ganz verschiedenen Zeiten. Wer sie vergleicht, achtet auf Auswahl, Figuren und Erzählweise.',
    mc(
      'Zwei Filme aus verschiedenen Jahrzehnten erzählen dasselbe Ereignis unterschiedlich. Woran kann das liegen?',
      'Jede Zeit stellt andere Fragen an die Vergangenheit',
      ['Das Ereignis passiert in jedem Jahrzehnt wieder neu', 'Alle Filme müssen genau dieselben Worte nutzen', 'Ein älterer Film kann niemals Fehler enthalten'],
      'Wer Filme vergleicht, lernt auch etwas über die Zeit ihrer Entstehung.',
    ),
    wiki('Geschichtskultur'),
  ],
  [
    'ton-bild',
    'Ein gesprochener Kommentar kann die Bilder deuten. Ohne ihn sähe man viele Aufnahmen wahrscheinlich ganz anders.',
    word(
      'Wie nennt man eine Sprecherstimme im Film, deren Sprecher man nicht sieht? (ein Wort)',
      ['Off-Stimme', 'Off Stimme', 'Offstimme', 'Voiceover', 'Voice-over'],
      'Die Off-Stimme kommentiert die Bilder und lenkt das Verständnis.',
    ),
    wiki('Tonfilm'),
  ],
  [
    'urteil',
    'Am Ende einer Prüfung steht ein eigenes Urteil. Es stützt sich auf Beobachtungen und Belege.',
    match(
      'Ordne jeder Beobachtung das passende Urteil zu.',
      [
        ['Quellen werden genannt und geprüft', 'Die Aussagen sind nachvollziehbar'],
        ['Spielszenen sind nicht gekennzeichnet', 'Erfundenes und Belegtes vermischen sich'],
        ['Nur eine Sicht kommt zu Wort', 'Die Darstellung ist einseitig'],
        ['Alte Bilder werden falsch datiert', 'Die Bilder täuschen über den Zeitpunkt'],
      ],
      'Der Film ist automatisch die volle Wahrheit',
      'Gute Urteile folgen aus Beobachtungen.',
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

export const GESCHICHTE_ERG_WELTKRIEGE_TEIL3: readonly GeschichteErgTopic[] = [
  verbund(STRAFPROZESSE, [['jahre', 'ablauf']]),
  verbund(NS_GEDENKEN, [['orte', 'gardelegen']]),
  DOKUMENTATION,
]
