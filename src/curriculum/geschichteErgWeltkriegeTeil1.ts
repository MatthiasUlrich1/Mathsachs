/**
 * Ergänzung „Weltkriege und Diktaturen“, Teil 1: Expressionismus, Kriegerdenkmale, Sowjetunion.
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-weltkriege.md.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import {
  cause, classify, ergTopic, example, match, mc, multi, sort, source, timeline, wiki, word,
} from './geschichteErgWeltkriegeHelpers'

// ---------------------------------------------------------------------------
// Expressionismus und Erster Weltkrieg (hs)
// ---------------------------------------------------------------------------
const EXPRESSIONISMUS = ergTopic('expressionismus', 'Expressionismus und Erster Weltkrieg', 'hs', 'Expressionismus', [
  [
    'begriff',
    'Um 1910 wollten viele junge Künstler nicht mehr genau abmalen, was sie sahen. Ihre Bilder und Gedichte sollten Gefühle stark zeigen.',
    word(
      'Wie heißt die Kunstrichtung um 1910, die innere Gefühle mit grellen Farben und verzerrten Formen ausdrückt?',
      ['Expressionismus', 'der Expressionismus'],
      'Der Name kommt vom lateinischen Wort für „Ausdruck“. Die Richtung heißt Expressionismus.',
    ),
  ],
  [
    'merkmale',
    'Ein Gemälde der neuen Richtung sieht oft ganz anders aus als ein Foto. Die Künstler wollten damit nicht täuschen, sondern etwas Inneres sichtbar machen.',
    multi(
      'Welche zwei Merkmale sind typisch für Bilder des Expressionismus?',
      ['Kräftige, oft unnatürliche Farben', 'Vereinfachte und verzerrte Formen'],
      ['Ganz genaue Darstellung wie auf einem Foto', 'Ruhige, ausgewogene Farben ohne Gegensätze', 'Genaue Lehrbuchperspektive in jedem Raum'],
      'Expressionisten nutzten starke Farben und vereinfachte Formen. Genaues Abbilden war ihnen nicht wichtig.',
    ),
  ],
  [
    'gruppen',
    'In Deutschland schlossen sich Künstler zu Gruppen zusammen. Gemeinsam stellten sie aus und unterstützten sich.',
    match(
      'Ordne jede Angabe dem passenden Namen zu.',
      [
        ['Die „Brücke“', 'Künstlergruppe, 1905 in Dresden gegründet'],
        ['Der „Blaue Reiter“', 'Kreis um Kandinsky und Franz Marc in München'],
        ['Ernst Ludwig Kirchner', 'Maler, Mitgründer der Dresdner Gruppe'],
        ['Georg Trakl', 'Dichter, der als Sanitäter im Krieg war'],
      ],
      'Bildhauer, der nur antike Götter nachbildete',
      'Die „Brücke“ entstand in Dresden, der „Blaue Reiter“ in München. Kirchner malte, Trakl schrieb Gedichte.',
    ),
  ],
  [
    'ablauf',
    'Die neue Kunst gab es schon vor dem Krieg. Der Krieg veränderte aber, was viele Künstler zeigten.',
    sort(
      'Bringe die Schritte in die richtige Reihenfolge (ältestes zuerst).',
      [
        'Junge Maler gründen in Dresden die „Brücke“',
        'Der Erste Weltkrieg bricht aus',
        'Die Waffen schweigen an der Westfront',
        'Die Nationalsozialisten beschimpfen die Werke als „entartet“',
      ],
      'Zuerst entstand die Künstlergruppe, dann begann der Krieg, dann endete er. Jahre später verfolgten die Nationalsozialisten diese Kunst.',
    ),
  ],
  [
    'zeitstrahl',
    'Die Lebensläufe vieler Künstler dieser Zeit zeigen, wie nah Kunst und Krieg beieinander lagen. Manche starben jung.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 1900, max: 1940, step: 1, tickStep: 10 },
      events: [
        { label: 'Gründung der „Brücke“', year: 1905, tolerance: 2 },
        { label: 'Franz Marc fällt im Krieg', year: 1916, tolerance: 1 },
        { label: 'Ende des Ersten Weltkriegs', year: 1918, tolerance: 0 },
        { label: 'Ausstellung „Entartete Kunst“', year: 1937, tolerance: 3 },
      ],
      solution: '1905 „Brücke“, 1916 Tod Marcs, 1918 Kriegsende, 1937 Ausstellung',
      explanation: 'Die „Brücke“ entstand 1905. Marc fiel 1916 bei Verdun. 1918 endete der Krieg, 1937 zeigten die Nationalsozialisten die Schmähausstellung.',
    }),
  ],
  [
    'trakl',
    'Georg Trakl schrieb das Gedicht „Grodek“ im Herbst 1914. Er hatte nach einer Schlacht viele Verwundete versorgen müssen.',
    source({
      mode: 'evidence',
      question: 'Lies den Anfang des Gedichts. Tippe die Stelle an, die zeigt, dass in der Natur Waffen zu hören sind.',
      statement: 'Der Krieg ist mitten in der Natur zu hören.',
      source: { author: 'Georg Trakl', title: 'Grodek (Anfang)', year: 1914, reference: 'entstanden 1914, gedruckt 1915; alte Schreibweise', kind: 'original' },
      segments: [
        { text: 'Am Abend tönen die herbstlichen Wälder' },
        { text: 'Von tötlichen Waffen,', evidence: true },
        { text: 'die goldnen Ebenen' },
        { text: 'Und blauen Seen' },
      ],
      solution: '„Von tötlichen Waffen“',
      explanation: 'Die Wälder „tönen“ von den Waffen („tötlich“ ist die alte Schreibung von „tödlich“). So verbindet Trakl den Herbst mit dem Töten.',
    }),
    wiki('Grodek (Gedicht)'),
  ],
  [
    'weltende',
    'Jakob van Hoddis veröffentlichte das Gedicht „Weltende“ Anfang 1911, also vor dem Krieg. Es wurde zu einem bekannten Gedicht der neuen Richtung.',
    mc(
      'Der erste Vers lautet: „Dem Bürger fliegt vom spitzen Kopf der Hut“. Wie wirkt das Bild?',
      'Komisch und beunruhigend: Die Ordnung gerät aus den Fugen',
      ['Feierlich: Der Bürger wird für seinen Mut geehrt', 'Sachlich: Ein Wetterbericht in Versen', 'Friedlich: Alles bleibt an seinem Platz'],
      'Der fliegende Hut wirkt fast lustig. Zugleich zeigt er, dass die feste Welt des Bürgers ins Wanken gerät.',
    ),
    wiki('Jakob van Hoddis'),
  ],
  [
    'stimmungen',
    'Als 1914 der Krieg begann, waren die Gefühle der Künstler verschieden. Manche änderten ihre Meinung, als sie den Krieg selbst erlebten.',
    classify(
      'Welche Haltung zum Krieg zeigt jede Aussage? (Erfundene Beispielsätze)',
      ['Begeisterung oder Hoffnung auf Aufbruch', 'Entsetzen und Ablehnung'],
      [
        ['„Endlich reißt uns etwas aus der Langeweile!“', 0],
        ['„Der Krieg wird die alte Welt reinigen.“', 0],
        ['„Überall nur Schlamm, Schreie und Tote.“', 1],
        ['„Wer so etwas erlebt hat, will nie wieder Krieg.“', 1],
      ],
      'Die ersten Sätze erwarten etwas Gutes vom Krieg. Die anderen beschreiben sein Grauen und lehnen ihn ab.',
    ),
  ],
  [
    'wandel',
    'Zahlreiche Künstler meldeten sich 1914 freiwillig. Manche von ihnen erlitten schwere seelische Schäden.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Ein Maler erlebt Sterben und Verwundete', 'Seine Bilder zeigen Angst und Zerstörung'],
        ['Kirchner erträgt den Drill beim Militär nicht', 'Er bricht zusammen und wird beurlaubt'],
        ['Franz Marc wird im Krieg getötet', 'Sein Werk bleibt unvollendet'],
        ['Viele Junge lehnen die alte Ordnung ab', 'Sie suchen in der Kunst neue Formen'],
      ],
      'Erlebnisse und Lebensgefühl prägten die Kunst. Der Krieg beendete auch manche Lebensläufe.',
    ),
    wiki('Ernst Ludwig Kirchner'),
  ],
  [
    'antikrieg',
    'Nach 1918 wollten viele Menschen an das Leid erinnern. Kunst konnte dabei zur Mahnung werden.',
    mc(
      'Ein Bild zeigt Verwundete mit verzerrten Gesichtern in dunklen Farben. Was will es vermutlich erreichen?',
      'Die Betrachter sollen den Schrecken des Krieges spüren',
      ['Junge Männer sollen für den Krieg begeistert werden', 'Die Generäle sollen als Helden gefeiert werden', 'Die Betrachter sollen an ein schönes Fest denken'],
      'Leidende Gesichter und dunkle Farben wollen Mitgefühl und Ablehnung wecken, nicht Begeisterung.',
    ),
  ],
  [
    'analyse',
    'Wer ein Kunstwerk als Quelle liest, geht in Schritten vor. So trennt man Beobachtung und Deutung.',
    sort(
      'Ordne die Schritte, mit denen du ein Bild untersuchst (erster Schritt zuerst).',
      [
        'Beschreiben, was auf dem Bild zu sehen ist',
        'Benennen, welche Farben und Formen auffallen',
        'Erklären, welches Gefühl diese Farben und Formen wecken',
        'Zum erklärten Gefühl ein eigenes Urteil begründen',
      ],
      'Erst sieht man hin, dann benennt man die Gestaltung, erklärt ihre Wirkung und urteilt zum Schluss.',
    ),
    wiki('Bildanalyse'),
  ],
  [
    'entartet',
    'Ab 1933 bekämpften die Nationalsozialisten moderne Kunst. Sie entfernten tausende Werke aus Museen.',
    word(
      'Wie nannten die Nationalsozialisten moderne Kunst abwertend, als sie viele Werke aus den Museen entfernten? („… Kunst“)',
      ['entartet', 'entartete', 'entartete Kunst'],
      'Sie nannten solche Werke „entartete Kunst“. Damit wollten sie die Künstler herabsetzen.',
    ),
    wiki('Entartete Kunst'),
  ],
  [
    'darstellung-quelle',
    'Ein Gedicht aus dem Krieg ist eine Quelle aus dieser Zeit. Ein heutiger Lexikontext erklärt es später.',
    classify(
      'Quelle aus der Zeit oder spätere Darstellung?',
      ['Quelle aus der Zeit', 'Spätere Darstellung'],
      [
        ['Ein Feldpostbrief von 1915', 0],
        ['Ein Holzschnitt, den ein Soldat 1917 schnitt', 0],
        ['Ein Schulbuchkapitel von heute über den Expressionismus', 1],
        ['Ein neuer Dokumentarfilm über die „Brücke“', 1],
      ],
      'Brief und Holzschnitt stammen aus der Zeit selbst. Schulbuch und Film sind später entstanden.',
    ),
  ],
  [
    'menschheit',
    'Kurt Pinthus sammelte Gedichte vieler junger Autoren in einem Band. Dazu gehörten auch Verse, die schon vor dem Krieg entstanden waren.',
    mc(
      'Nach dem Ersten Weltkrieg erschien der Gedichtband „Menschheitsdämmerung“. Was drückt dieser Titel aus?',
      'Eine Welt geht unter oder eine neue beginnt',
      ['Alles soll genau so bleiben, wie es war', 'Der Krieg wird als glorreicher Sieg gefeiert', 'Die Kunst soll nur noch die Natur abmalen'],
      '„Dämmerung“ kann Abend oder Morgen bedeuten. Der Titel zeigt Untergang und Hoffnung auf Neubeginn.',
    ),
    wiki('Menschheitsdämmerung'),
  ],
  [
    'perspektive',
    'Nicht alle Menschen dachten gleich über den Krieg. Kunstwerke zeigen die Sicht ihrer Macher.',
    source({
      mode: 'text',
      question: 'Ein Text über einen Maler: Welche Sätze nennen eine Tatsache, welche eine Wertung?',
      source: example('Über einen Maler', 2024),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: 'Der Maler meldete sich 1914 freiwillig.', category: 'Tatsache' },
        { text: 'Sein Bild zeigt Soldaten mit roten Gesichtern.', category: 'Tatsache' },
        { text: 'Es ist das schönste Bild, das je gemalt wurde.', category: 'Wertung' },
        { text: 'Kein anderer Künstler war so mutig.', category: 'Wertung' },
        { text: 'Schauen wir nun genauer hin.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 2; Wertungen: Sätze 3 und 4',
      explanation: 'Anmeldung und Bildinhalt lassen sich prüfen. „Schönste“ und „so mutig“ sind Urteile.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Kriegerdenkmale als Quelle (hs, Region Sachsen-Anhalt)
// ---------------------------------------------------------------------------
const DOM: [string, string] = ['Dom zu Magdeburg: 20. Jahrhundert', 'https://www.magdeburgerdom.de/index.php?call=dom&menu=geschichte&umenu=20jh']
const EHRENMAL = wiki('Magdeburger Ehrenmal')

const KRIEGERDENKMALE = ergTopic('kriegerdenkmale', 'Kriegerdenkmale als Quelle', 'hs', 'Kriegerdenkmal', [
  [
    'zweck',
    'Nach Kriegen stellten Gemeinden, Vereine und Staaten Denkmäler auf. Darauf stehen oft die Namen von Toten aus dem Ort.',
    mc(
      'Warum wurden nach dem Ersten Weltkrieg in vielen Orten Denkmäler aufgestellt?',
      'Um an die Gefallenen zu erinnern und den Tod zu deuten',
      ['Um die Grenzen der Gemeinde neu zu markieren', 'Um die neuen Gesetze der Republik bekannt zu machen', 'Um einen Markttag der Gemeinde anzukündigen'],
      'Familien suchten einen Ort zum Trauern. Viele Denkmäler gaben dem Tod zugleich eine Deutung, etwa als Opfer für das Vaterland.',
    ),
  ],
  [
    'quellenfragen',
    'Ein Denkmal sagt nicht nur, wer gestorben ist. Es zeigt auch, was die Auftraggeber den Betrachtern sagen wollten.',
    classify(
      'Was kannst du direkt am Denkmal ablesen, und was musst du erst deuten?',
      ['Direkt ablesbar', 'Muss gedeutet werden'],
      [
        ['Die eingemeißelten Namen', 0],
        ['Die Jahreszahlen auf dem Sockel', 0],
        ['Ob das Denkmal den Krieg feiern soll', 1],
        ['Welche Haltung die Auftraggeber hatten', 1],
      ],
      'Namen und Zahlen stehen sichtbar dort. Absicht und Haltung erschließt man aus Form, Inschrift und Zeit.',
    ),
  ],
  [
    'untersuchen',
    'Ein Denkmal untersucht man wie andere Quellen Schritt für Schritt. Zuerst wird genau hingeschaut, dann nachgeforscht.',
    sort(
      'Ordne die Schritte einer Denkmalanalyse (erster Schritt zuerst).',
      [
        'Beschreiben, was am Denkmal zu sehen und zu lesen ist',
        'Untersuchen, wie Figuren und Worte gestaltet sind',
        'Deuten, welche Botschaft diese Gestaltung vermittelt',
        'Urteilen, wie man heute mit dieser Botschaft umgehen sollte',
      ],
      'Erst beschreiben, dann die Gestaltung untersuchen, die Botschaft deuten und zuletzt urteilen.',
    ),
  ],
  [
    'inschriften',
    'Die Worte auf einem Denkmal sind sorgfältig gewählt. Sie geben dem Sterben eine Bedeutung.',
    source({
      mode: 'evidence',
      question: 'Inschrift (erfundenes Beispiel): Tippe den Teil an, der den Tod als Heldentat deutet.',
      statement: 'Der Tod wird als ehrenvolle Tat dargestellt.',
      source: example('Inschrift eines Dorfdenkmals', 1925),
      segments: [
        { text: 'Unseren Söhnen 1914–1918.' },
        { text: 'Sie starben den Heldentod fürs Vaterland.', evidence: true },
        { text: 'Gewidmet von der Gemeinde.' },
      ],
      solution: '„Sie starben den Heldentod fürs Vaterland.“',
      explanation: '„Heldentod“ und „fürs Vaterland“ machen aus dem Sterben eine ruhmreiche Tat.',
    }),
  ],
  [
    'formen',
    'Form und Figuren eines Denkmals senden eine Botschaft. Ähnliche Formen können aber verschieden gemeint sein.',
    match(
      'Ordne jeder Gestaltung die wahrscheinlichste Botschaft zu.',
      [
        ['Soldat mit erhobener Waffe', 'Kampf und Stärke werden gefeiert'],
        ['Trauernde Mutter mit gesenktem Kopf', 'Verlust und Schmerz stehen im Mittelpunkt'],
        ['Adler mit ausgebreiteten Flügeln', 'Macht der Nation wird betont'],
        ['Tafel nur mit Namen und Sterbedaten', 'Jeder einzelne Tote soll nicht vergessen werden'],
      ],
      'Dank für die Hilfe der Feuerwehr',
      'Waffe und Adler betonen Stärke. Trauerfigur und Namenstafel stellen den Menschen und den Verlust in den Vordergrund.',
    ),
  ],
  [
    'magdeburg-ort',
    'Ernst Barlach schuf ein Ehrenmal aus Eichenholz für eine große Kirche in Sachsen-Anhalt. Es wurde 1929 aufgestellt.',
    word(
      'Ernst Barlachs Ehrenmal für die Toten des Ersten Weltkriegs steht in einem Dom in Sachsen-Anhalt. In welcher Stadt?',
      ['Magdeburg', 'in Magdeburg'],
      'Das Ehrenmal steht im Dom von Magdeburg.',
    ),
    EHRENMAL,
  ],
  [
    'magdeburg-deutung',
    'Der preußische Staat hatte Ernst Barlach mit dem Ehrenmal für den Dom beauftragt. Nicht alle waren mit dem fertigen Werk einverstanden.',
    mc(
      'Barlachs Mal im Magdeburger Dom zeigt erschöpfte und verzweifelte Gestalten. Warum passte das vielen Anhängern eines Heldengedenkens nicht?',
      'Es feiert keinen Sieg, sondern zeigt das Leid des Krieges',
      ['Es zeigt Soldaten beim Feiern eines großen Sieges', 'Es erinnert nur an einen Krieg in der Antike', 'Es ist eine Werbung für neue Waffen'],
      'Barlach nannte Gestalten des Mals Not, Tod und Verzweiflung. Wer Helden sehen wollte, fand hier stattdessen das Leid des Krieges.',
    ),
    EHRENMAL,
  ],
  [
    'magdeburg-schicksal',
    'Barlachs Ehrenmal blieb nicht ununterbrochen an seinem Platz. Die Nationalsozialisten lehnten seine Kunst ab.',
    sort(
      'Ordne die Stationen des Magdeburger Ehrenmals (ältestes zuerst).',
      ['Barlach erhält den Auftrag', 'Aufstellung im Dom', 'Abbau in der Zeit des Nationalsozialismus', 'Rückkehr in den Dom nach dem Zweiten Weltkrieg'],
      'Der Auftrag kam 1927, aufgestellt wurde das Mal 1929, 1934 wurde es entfernt und 1955 kehrte es zurück.',
    ),
    DOM,
  ],
  [
    'magdeburg-zeitstrahl',
    'An einem Denkmal kann man auch ablesen, wie sich die Politik veränderte. Sein Platz wechselte mehr als einmal.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen des Magdeburger Ehrenmals auf den Zeitstrahl.',
      axis: { min: 1910, max: 1970, step: 1, tickStep: 10 },
      events: [
        { label: 'Erster Weltkrieg beginnt', year: 1914, tolerance: 1 },
        { label: 'Ehrenmal wird aufgestellt', year: 1929, tolerance: 2 },
        { label: 'Ehrenmal wird entfernt', year: 1934, tolerance: 2 },
        { label: 'Ehrenmal kehrt in den Dom zurück', year: 1955, tolerance: 3 },
      ],
      solution: '1914 Kriegsbeginn, 1929 Aufstellung, 1934 Entfernung, 1955 Rückkehr',
      explanation: 'Der Krieg begann 1914. Das Mal kam 1929 in den Dom, wurde 1934 entfernt und 1955 wieder aufgestellt.',
    }),
    DOM,
  ],
  [
    'wandel',
    'Denkmäler werden nicht nur ein einziges Mal gedeutet. Jede Zeit geht mit ihnen wieder anders um.',
    cause(
      'Ordne jeder Veränderung ihre wahrscheinliche Folge zu.',
      [
        ['Eine neue Regierung lehnt die Botschaft ab', 'Das Denkmal wird umgestaltet oder entfernt'],
        ['Die Namen sind kaum noch zu lesen', 'Verein oder Gemeinde sammeln Geld für die Reinigung'],
        ['Menschen wollen auch zivile Opfer ehren', 'Namen oder Worte für sie kommen hinzu'],
        ['Besucher verstehen die alte Inschrift nicht mehr', 'Ein Schild erklärt, aus welcher Zeit sie stammt'],
      ],
      'Umgang mit Denkmälern verändert sich. Man kann sie pflegen, ergänzen, erklären oder entfernen.',
    ),
  ],
  [
    'online',
    'Viele Namen von Kriegstoten lassen sich heute im Internet suchen. Trotzdem muss man prüfen, wer die Seite betreibt.',
    multi(
      'Du suchst im Internet Informationen über ein Denkmal in deinem Ort. Welche zwei Schritte machen deine Recherche verlässlicher?',
      ['Prüfen, wer die Seite betreibt und woher die Angaben stammen', 'Angaben mit Kirchenbuch, Archiv oder Inschrift vergleichen'],
      ['Nur die erste Trefferseite ungeprüft abschreiben', 'Die Jahreszahl raten, wenn sie nirgends steht', 'Kommentare ohne Namen als sicheren Beleg nehmen'],
      'Seriöse Recherche prüft den Betreiber und vergleicht die Angaben mit anderen Quellen.',
    ),
  ],
  [
    'volksbund',
    'Ein deutscher Verein kümmert sich seit 1919 um Kriegsgräber, vor allem im Ausland. Er hilft Angehörigen auch bei der Suche nach Gräbern.',
    word(
      'Wie heißt der Verein, der sich um deutsche Kriegsgräber kümmert? (Volksbund …)',
      ['Volksbund Deutsche Kriegsgräberfürsorge', 'Kriegsgräberfürsorge', 'Deutsche Kriegsgräberfürsorge'],
      'Der Volksbund Deutsche Kriegsgräberfürsorge pflegt Gräber und hilft bei der Suche nach Toten.',
    ),
    wiki('Volksbund Deutsche Kriegsgräberfürsorge'),
  ],
  [
    'vergleich',
    'Zwei Denkmäler aus derselben Zeit können Verschiedenes sagen. Der Vergleich macht die Unterschiede sichtbar.',
    classify(
      'Erfundene Beispiele: Zu welcher Art Gedenken passt die Beschreibung?',
      ['Heldengedenken', 'Trauer und Mahnung'],
      [
        ['Stürmender Soldat, Inschrift „Unbesiegt“', 0],
        ['Ritter mit Schwert, Spruch „Für Deutschlands Ehre“', 0],
        ['Weinende Familie, Inschrift „Nie wieder Krieg“', 1],
        ['Zerbrochene Säule, Inschrift „Wir trauern um sie alle“', 1],
      ],
      'Siegesworte und Waffen feiern den Krieg. Trauerfiguren und Friedensworte mahnen.',
    ),
  ],
  [
    'friedlich',
    'Denkmäler können heute zum Nachdenken über Frieden anregen. Dafür braucht es oft zusätzliche Erklärungen.',
    mc(
      'An einem Denkmal steht eine neue Tafel: „Heute gedenken wir aller Opfer von Krieg und Gewalt.“ Was bewirkt sie?',
      'Sie erweitert die Erinnerung über die Soldaten hinaus',
      ['Sie löscht die alte Inschrift für immer aus', 'Sie macht den Krieg nachträglich zu einem Erfolg', 'Sie erklärt das Denkmal zu einem Wegweiser'],
      'Die neue Tafel bezieht weitere Opfer ein und lädt zum Frieden ein. Die alte Inschrift bleibt als Quelle erhalten.',
    ),
  ],
  [
    'quelle-zeit',
    'Ein Denkmal stammt aus der Zeit, in der es errichtet wurde. Deshalb erzählt es auch viel darüber, wie man damals über den Krieg denken sollte.',
    source({
      mode: 'text',
      question: 'Eine Schülerin schreibt über ein Denkmal. Welche Sätze sind Beobachtungen, welche Deutungen?',
      source: example('Heftnotiz zum Denkmal', 2024),
      categories: ['Beobachtung', 'Deutung'],
      segments: [
        { text: 'Auf dem Sockel stehen zwölf Namen.', category: 'Beobachtung' },
        { text: 'Oben sitzt ein Adler aus Stein.', category: 'Beobachtung' },
        { text: 'Die Gemeinde wollte wohl zeigen, dass sie stolz war.', category: 'Deutung' },
        { text: 'Der Adler soll vermutlich Stärke ausdrücken.', category: 'Deutung' },
        { text: 'Jetzt folgt mein zweites Beispiel.' },
      ],
      solution: 'Beobachtungen: Sätze 1 und 2; Deutungen: Sätze 3 und 4',
      explanation: 'Namen und Adler kann man sehen. „Wohl“ und „vermutlich“ zeigen: Hier wird gedeutet.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Sowjetunion zwischen den Weltkriegen (hs)
// ---------------------------------------------------------------------------
const SOWJETUNION = ergTopic('sowjetunion', 'Sowjetunion zwischen den Weltkriegen', 'hs', 'Geschichte der Sowjetunion', [
  [
    'buergerkrieg',
    'Nach der Machtübernahme der Bolschewiki 1917 kämpften ihre Gegner um die Macht. Der Krieg dauerte mehrere Jahre und brachte Hunger.',
    mc(
      'Wer kämpfte im russischen Bürgerkrieg (1918 bis etwa 1921) vor allem gegeneinander?',
      'Die Rote Armee der Bolschewiki und die „Weißen“',
      ['Die Armee des Zaren gegen die deutsche Armee', 'Die Truppen Frankreichs gegen die der Sowjetunion', 'Die Matrosen der Zarenflotte gegen die Bauern Polens'],
      'Die „Roten“ kämpften gegen verschiedene Gegner, die man „Weiße“ nannte. Die Roten siegten.',
    ),
    wiki('Russischer Bürgerkrieg'),
  ],
  [
    'neue-politik',
    'Der Bürgerkrieg hatte die Wirtschaft zerstört. 1921 erlaubte die Regierung wieder mehr privaten Handel.',
    word(
      'Wie heißt die Wirtschaftspolitik Lenins ab 1921, die Kleinhandel und Bauern mehr Freiheit gab? (Abkürzung mit drei Buchstaben)',
      ['NEP', 'Neue Ökonomische Politik'],
      'Die „Neue Ökonomische Politik“ (NEP) sollte die Wirtschaft wieder in Gang bringen.',
    ),
    wiki('Neue Ökonomische Politik'),
  ],
  [
    'ablauf',
    'Die Sowjetunion entstand schrittweise. Nach Lenins Tod setzte sich Stalin gegen seine Konkurrenten durch.',
    sort(
      'Ordne die Ereignisse (ältestes zuerst).',
      ['Die Bolschewiki übernehmen die Macht', 'Die Sowjetunion wird gegründet', 'Lenin stirbt', 'Stalin setzt die Zwangskollektivierung durch'],
      '1917 Machtübernahme, 1922 Gründung der UdSSR, 1924 Tod Lenins, ab 1929 Kollektivierung.',
    ),
  ],
  [
    'jahre',
    'Jahreszahlen helfen, die Entwicklung zu ordnen. Die großen Veränderungen geschahen in wenigen Jahren.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1915, max: 1940, step: 1, tickStep: 5 },
      events: [
        { label: 'Oktoberrevolution', year: 1917, tolerance: 1 },
        { label: 'Gründung der Sowjetunion', year: 1922, tolerance: 1 },
        { label: 'Beginn der Kollektivierung', year: 1929, tolerance: 2 },
        { label: 'Großer Terror', year: 1937, tolerance: 2 },
      ],
      solution: '1917 Revolution, 1922 Gründung, 1929 Kollektivierung, 1937 Großer Terror',
      explanation: 'Revolution 1917, UdSSR 1922, Kollektivierung ab 1929, Höhepunkt des Terrors 1937 und 1938.',
    }),
  ],
  [
    'begriffe',
    'Viele neue Begriffe prägten das Leben in der Sowjetunion. Die Partei bestimmte über Wirtschaft und Gesellschaft.',
    match(
      'Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['Kolchose', 'Gemeinschaftsbetrieb, in dem Bauern zusammen wirtschaften müssen'],
        ['Fünfjahresplan', 'Vorgabe, was die Wirtschaft in fünf Jahren erzeugen soll'],
        ['Gulag', 'System von Straf- und Arbeitslagern'],
        ['Kulak', 'Bezeichnung für angeblich reiche Bauern, die man bekämpfte'],
      ],
      'Freie Wahl zwischen mehreren Parteien',
      'Kolchose, Fünfjahresplan, Gulag und „Kulak“ gehören zur Politik Stalins.',
    ),
  ],
  [
    'kollektivierung',
    'Die Regierung wollte die Landwirtschaft unter ihre Kontrolle bringen. Bauern sollten Land und Vieh abgeben.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Bauern sollen Land und Vieh an Kolchosen abgeben', 'Viele wehren sich und schlachten ihr Vieh'],
        ['Die Regierung bekämpft „Kulaken“', 'Familien werden enteignet und verschleppt'],
        ['Trotz schlechter Ernte wird viel Getreide abgeholt', 'Millionen Menschen verhungern'],
        ['Die Partei will ein Industrieland werden', 'Neue Fabriken und Kraftwerke entstehen'],
      ],
      'Zwang und Gewalt führten zu Hunger und Leid. Zugleich wuchs die Industrie rasch.',
    ),
    wiki('Zwangskollektivierung in der Sowjetunion'),
  ],
  [
    'industrie',
    'Die Sowjetunion war um 1928 noch stark landwirtschaftlich geprägt. Die Führung wollte rasch zu den Industriestaaten aufholen.',
    multi(
      'Welche zwei Ziele hatten die ersten Fünfjahrespläne vor allem?',
      ['Die Schwerindustrie, etwa Stahl und Maschinen, rasch ausbauen', 'Die Sowjetunion wirtschaftlich und militärisch stärken'],
      ['Möglichst viele private Läden eröffnen', 'Die Armee abschaffen und alle Waffen vernichten', 'Die Städte verkleinern und alle zu Bauern machen'],
      'Stahl, Kohle, Maschinen und Stärke standen an erster Stelle. Güter für den Alltag blieben knapp.',
    ),
  ],
  [
    'gegner',
    'Wer anderer Meinung war oder dafür gehalten wurde, war in Gefahr. Die Geheimpolizei verhaftete viele Menschen.',
    mc(
      'Was geschah mit vielen, die man zu Gegnern Stalins erklärte?',
      'Verhaftung, Lager oder Hinrichtung ohne faires Verfahren',
      ['Eine Einladung, die Regierung öffentlich zu kritisieren', 'Ein Sitz im Parlament als gewählte Opposition', 'Eine kleine Geldstrafe nach einem fairen Prozess'],
      'Gegner und angebliche Gegner wurden verfolgt. Viele starben in Lagern oder wurden erschossen.',
    ),
  ],
  [
    'schauprozesse',
    'In Moskau wurden frühere führende Bolschewiki öffentlich angeklagt. Die Geständnisse waren oft durch Folter und Drohungen erzwungen.',
    word(
      'Wie nennt man Gerichtsverfahren, deren Ergebnis vorher feststeht und die der Öffentlichkeit etwas vorführen sollen? Ein Wort.',
      ['Schauprozess', 'Schauprozesse', 'ein Schauprozess'],
      'Ein Schauprozess dient der Vorführung. Recht und Verteidigung zählen dabei kaum.',
    ),
    wiki('Schauprozess'),
  ],
  [
    'gestaendnis',
    'Angeklagte in Moskau gestanden oft Dinge, die sie nicht getan hatten. Als Quelle muss man solche Geständnisse vorsichtig lesen.',
    source({
      mode: 'evidence',
      question: 'Erfundenes Beispiel: Tippe die Stelle an, die zeigt, dass das Geständnis unter Zwang entstanden ist.',
      statement: 'Der Angeklagte hat nicht frei gesprochen.',
      source: example('Erinnerung eines Angeklagten', 1956),
      segments: [
        { text: 'Ich habe im Gerichtssaal alles gestanden.' },
        { text: 'Vorher hatte man mich nächtelang nicht schlafen lassen', evidence: true },
        { text: 'und mit der Verhaftung meiner Familie gedroht.', evidence: true },
        { text: 'Der Saal war voll.' },
      ],
      solution: 'Schlafentzug und Drohung gegen die Familie',
      explanation: 'Schlafentzug und Drohungen zeigen Zwang. Ein solches Geständnis beweist keine Schuld.',
    }),
  ],
  [
    'foto',
    'Auf alten Fotos wurden Personen nachträglich entfernt, wenn sie in Ungnade gefallen waren. So sollte die Erinnerung an sie verschwinden.',
    mc(
      'Ein Foto zeigt Stalin mit Begleitern am Ufer. In einer späteren Fassung ist ein Mann verschwunden. Was folgt daraus?',
      'Fotos können verändert sein, man muss Fassungen vergleichen',
      ['Der Mann hat nie gelebt und war eine Erfindung', 'Jedes Foto ist ein sicherer Beweis für alles', 'Fotos sind nur Kunst und zeigen nie etwas Wahres'],
      'Der NKWD-Chef Jeschow wurde nach seinem Sturz aus solchen Bildern herausretuschiert. Darum vergleicht man Fassungen.',
    ),
    wiki('Nikolai Iwanowitsch Jeschow'),
  ],
  [
    'echtheit',
    'Historiker prüfen, ob eine Quelle echt ist und wer sie wann hergestellt hat. Erst dann werten sie den Inhalt aus.',
    sort(
      'Ordne die Schritte, mit denen du ein altes Foto prüfst (erster Schritt zuerst).',
      [
        'Nach einer früheren Fassung des Fotos suchen',
        'Beide Fassungen nebeneinander vergleichen',
        'Fragen, warum die gefundenen Unterschiede gemacht wurden',
        'Urteilen, was das veränderte Foto noch belegen kann',
      ],
      'Erst findet man eine Vergleichsfassung, dann die Unterschiede. Danach fragt man nach dem Grund und urteilt.',
    ),
    wiki('Quellenkritik'),
  ],
  [
    'propaganda-wirklichkeit',
    'Plakate zeigten lachende Arbeiter und volle Felder. Die Wirklichkeit sah für viele anders aus.',
    classify(
      'Erfundene Beispiele: Zeigt der Satz das Bild der Propaganda oder die Erfahrung vieler Menschen?',
      ['Bild der Propaganda', 'Erfahrung vieler Menschen'],
      [
        ['Glückliche Bauern fahren die reiche Ernte ein', 0],
        ['Alle Arbeiter folgen freudig dem großen Plan', 0],
        ['Im Dorf gibt es kaum noch Brot', 1],
        ['Nachts holt die Polizei einen Nachbarn ab', 1],
      ],
      'Plakate versprachen Glück und Überfluss. Viele Menschen erlebten Mangel und Angst.',
    ),
  ],
  [
    'alleinherrschaft',
    'Stalin baute die Macht der Partei und der Geheimpolizei aus. Niemand konnte ihn frei kritisieren.',
    mc(
      'Woran erkennt man, dass die Sowjetunion unter Stalin eine Diktatur war?',
      'Es gab nur eine Partei und keine freie Meinung',
      ['Mehrere Parteien wetteiferten in freien Wahlen', 'Die Gerichte waren völlig unabhängig von der Führung', 'Zeitungen durften die Regierung offen kritisieren'],
      'Eine Partei, eine Geheimpolizei, Verfolgung von Kritik und gelenkte Zeitungen sind Zeichen einer Diktatur.',
    ),
  ],
  [
    'quellen-arten',
    'Zur Sowjetunion gibt es viele verschiedene Zeugnisse. Manche stammen vom Staat, andere von Verfolgten.',
    match(
      'Ordne jedem Zeugnis zu, worauf man besonders achten muss.',
      [
        ['Staatliches Plakat', 'Es wirbt und beschönigt'],
        ['Verhörprotokoll der Geheimpolizei', 'Aussagen können erzwungen sein'],
        ['Tagebuch eines Bauern', 'Es zeigt die Sicht eines Einzelnen'],
        ['Später geschriebene Erinnerung', 'Das Gedächtnis kann sich verändert haben'],
      ],
      'Sie ist immer vollständig und ohne Lücken',
      'Jede Quelle hat eine Absicht oder Grenze. Deshalb vergleicht man mehrere.',
    ),
    wiki('Quellenkritik'),
  ],
])

export const GESCHICHTE_ERG_WELTKRIEGE_TEIL1: readonly GeschichteErgTopic[] = [EXPRESSIONISMUS, KRIEGERDENKMALE, SOWJETUNION]
