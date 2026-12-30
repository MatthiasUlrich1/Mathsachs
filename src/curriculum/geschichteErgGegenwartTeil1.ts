/** Gruppe `gegenwart`, Teil 1: USA und Europa, heutiger Konflikt, Geschichtskultur, Persönlichkeit, Manipulation. */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { cause, classify, ergTopic, example, match, mc, multi, quote, sort, source, timeline, write } from './geschichteErgGegenwartHelpers'

// ---------------------------------------------------------------------------
// USA und Europa (Niveau Hauptschule: kurze Sätze)
// ---------------------------------------------------------------------------
const USA_EUROPA = ergTopic('usa-europa', [
  [
    'werte',
    'Werte',
    'Werte sind Vorstellungen, was in einer Gesellschaft wichtig ist. Die USA und viele Staaten in Europa nennen sich eine „Wertegemeinschaft“. Damit meinen sie gemeinsame Grundideen.',
    multi(
      'Welche Grundideen teilen die USA und die Staaten der Europäischen Union nach eigenem Anspruch?',
      ['Freie Wahlen', 'Meinungsfreiheit', 'Gerichte, die unabhängig sind'],
      ['Herrschaft eines Königs ohne Parlament', 'Eine einzige Partei für alle', 'Zensur aller Zeitungen'],
      'Zu den gemeinsamen Ansprüchen gehören Demokratie, Freiheitsrechte und unabhängige Gerichte. Ob sie überall gleich gut eingehalten werden, wird immer wieder diskutiert.',
    ),
  ],
  [
    'weltkriege',
    'Vereinigte Staaten',
    'Die USA liegen weit weg von Europa. Trotzdem griffen sie im 20. Jahrhundert in große Kriege ein und veränderten so den Verlauf.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse zu den USA und Europa auf den Zeitstrahl.',
      axis: { min: 1910, max: 2010, tickStep: 20 },
      events: [
        { label: 'USA im Ersten Weltkrieg dabei', year: 1917, tolerance: 4 },
        { label: 'USA im Zweiten Weltkrieg dabei', year: 1941, tolerance: 4 },
        { label: 'NATO wird gegründet', year: 1949, tolerance: 3 },
        { label: 'Terroranschläge in New York', year: 2001, tolerance: 4 },
      ],
      solution: '1917, 1941, 1949, 2001',
      explanation: 'Die USA traten 1917 und 1941 in die Weltkriege ein. 1949 entstand die NATO, 2001 trafen die Anschläge New York und Washington.',
    }),
    'jahre',
  ],
  [
    'marshall',
    'Marshallplan',
    'Nach 1945 lagen viele Städte in Europa in Trümmern. Es fehlten Essen, Kohle und Maschinen. Die USA boten ein großes Hilfsprogramm an.',
    cause(
      'Verbinde jede Lage nach 1945 mit ihrer Folge.',
      [
        ['In Westeuropa fehlen Waren und Maschinen', 'Die USA schicken Kredite, Geld und Güter (Marshallplan)'],
        ['Die Empfänger sollen die Hilfe gemeinsam verteilen', 'Westeuropäische Staaten gründen 1948 eine gemeinsame Organisation'],
        ['Die Sowjetunion lehnt die Hilfe für ihren Bereich ab', 'Die Staaten im Osten bekommen keine Marshallplan-Hilfe'],
        ['Der Westen fürchtet einen Angriff der Sowjetunion', 'Die NATO entsteht als Verteidigungsbündnis'],
      ],
      'Der Marshallplan half beim Wiederaufbau und diente auch politischen Zielen. Die Spaltung in Ost und West wurde dadurch deutlicher.',
    ),
  ],
  [
    'nato',
    'NATO',
    'Die NATO ist ein Bündnis von Staaten aus Nordamerika und Europa. Artikel 5 ihres Vertrags regelt, was bei einem Angriff auf ein Mitglied geschieht.',
    mc(
      'Was verspricht die Beistandsklausel der NATO (Artikel 5)?',
      'Ein Angriff auf ein Mitglied gilt als Angriff auf alle',
      [
        'Jedes Mitglied zahlt dem anderen alle Kriegsschäden',
        'Alle Mitglieder teilen sich eine gemeinsame Armee',
        'Ein Mitglied darf allein über Krieg für alle entscheiden',
      ],
      'Artikel 5 verpflichtet zur Hilfe, jeder Staat entscheidet aber selbst über die Art der Hilfe. Nach dem 11. September 2001 wurde der Fall zum ersten Mal festgestellt.',
    ),
  ],
  [
    'terror',
    'Terroranschläge am 11. September 2001',
    'Am 11. September 2001 steuerten Terroristen entführte Flugzeuge unter anderem in die Türme des World Trade Center in New York. Viele Menschen starben. Die US-Regierung rief danach zum Kampf gegen den Terror auf.',
    cause(
      'Verbinde jedes Ereignis mit seiner Folge.',
      [
        ['Anschläge in den USA im September 2001', 'Die NATO stellt den Bündnisfall fest'],
        ['Die USA greifen 2001 in Afghanistan an', 'Die Herrschaft der Taliban endet vorerst'],
        ['Die USA wollen 2003 Krieg im Irak führen', 'Deutschland und Frankreich machen nicht mit'],
        ['Die Angst vor Anschlägen wächst', 'Kontrollen an Flughäfen werden verschärft'],
      ],
      'Die Anschläge veränderten Politik und Alltag. Über den Irakkrieg 2003 stritten die USA und mehrere europäische Staaten heftig.',
    ),
  ],
  [
    'lebensweise',
    'American Way of Life',
    'Viele Menschen in Westeuropa übernahmen nach 1945 Dinge aus den USA. Man nennt diese Lebensweise oft „American Way of Life“.',
    match(
      'Ordne jedem Bereich ein Beispiel für den Einfluss der USA zu.',
      [
        ['Musik', 'Rock ’n’ Roll aus dem Radio'],
        ['Mode', 'Jeans als Alltagshose'],
        ['Sprache', 'Wörter wie „Teenager“ oder „Song“'],
        ['Essen', 'Schnellrestaurants mit Burgern'],
      ],
      'Stille Teezeremonie aus Japan',
      'Musik, Kleidung, Wörter und Essen aus den USA wurden in Europa beliebt. Manche Erwachsene lehnten das anfangs ab.',
    ),
  ],
  [
    'einfluss-arten',
    'American Way of Life',
    'Einfluss kann viele Formen haben. Die USA wirken durch Politik, durch Wirtschaft und durch Kultur auf Europa.',
    classify(
      'Ist es eher politischer, wirtschaftlicher oder kultureller Einfluss?',
      ['Politik', 'Wirtschaft', 'Kultur'],
      [
        ['Bündnis für die Verteidigung', 0],
        ['US-Firmen verkaufen Computer und Software', 1],
        ['Filme aus Hollywood im Kino', 2],
        ['Gespräche über Sanktionen gegen Staaten', 0],
        ['Handel mit Waren über den Atlantik', 1],
        ['Englische Lieder in den Charts', 2],
      ],
      'Die Bereiche hängen zusammen. Zum Beispiel sind Filme auch ein Geschäft.',
    ),
  ],
  [
    'oeko',
    'Antiamerikanismus',
    'Europa und die USA sind nicht immer einer Meinung. Beim Klima, beim Handel oder bei Kriegen gab es oft Streit. Kritik an einer Regierung ist aber etwas anderes als Ablehnung eines ganzen Volkes.',
    classify(
      'Sachliche Kritik oder pauschale Ablehnung? Ordne zu.',
      ['Sachliche Kritik', 'Pauschale Ablehnung'],
      [
        ['„Die Regierung sollte mehr für das Klima tun.“', 0],
        ['„Amerikaner sind alle gleich, man kann ihnen nie trauen.“', 1],
        ['„Die Zölle auf Stahl schaden beiden Seiten.“', 0],
        ['„Alles, was aus den USA kommt, ist schlecht.“', 1],
        ['„Der Krieg wurde ohne Erlaubnis der UNO geführt, das war falsch.“', 0],
        ['„Mit diesen Leuten muss man gar nicht reden.“', 1],
      ],
      'Sachliche Kritik nennt einen Punkt und Gründe. Pauschale Ablehnung verurteilt alle Menschen eines Landes, das nennt man Antiamerikanismus.',
    ),
    'antiamerikanismus',
  ],
  [
    'antiamerikanismus-wort',
    'Antiamerikanismus',
    'Manchmal wird nicht eine einzelne Entscheidung kritisiert. Stattdessen werden das Land und seine Menschen insgesamt abgewertet.',
    write(
      'Wie nennt man die pauschale Abwertung der USA und ihrer Menschen?',
      ['Antiamerikanismus', 'Anti-Amerikanismus', 'der Antiamerikanismus'],
      'Antiamerikanismus heißt eine pauschale Abwertung. Kritik an einzelner Politik ist etwas anderes.',
    ),
    'antiamerikanismus',
  ],
  [
    'easy-rider',
    'Easy Rider',
    'Der Spielfilm „Easy Rider“ erschien 1969 in den USA. Zwei Männer fahren mit Motorrädern durch das Land. Am Ende werden sie getötet.',
    multi(
      'Welche Themen und Werte zeigt der Film „Easy Rider“ (1969)?',
      ['Sehnsucht nach Freiheit', 'Protest einer jungen Generation gegen Regeln'],
      ['Stolz auf Tradition und Ordnung', 'Lob der Arbeit in der Fabrik', 'Freude über das Leben auf dem Hof'],
      'Der Film zeigt die Suche nach Freiheit und die Ablehnung alter Regeln. Er zeigt auch, wie andere darauf mit Gewalt reagieren.',
    ),
    'film',
  ],
  [
    'spielfilm-quelle',
    'Spielfilm',
    'Ein Spielfilm erzählt eine erfundene Geschichte. Trotzdem kann er viel über die Zeit verraten, in der er gedreht wurde.',
    source({
      mode: 'text',
      question: 'Eine Notiz über einen alten US-Film: Welche Sätze sagen etwas über die Zeit, welche erzählen nur die Handlung?',
      source: example('Notiz aus einer Filmstunde', 2024),
      categories: ['Hinweis auf die Zeit', 'Nur Handlung'],
      segments: [
        { text: 'Die jungen Figuren lehnen die Regeln der Älteren ab.', category: 'Hinweis auf die Zeit' },
        { text: 'In der zweiten Szene hält der Held an einer Tankstelle.', category: 'Nur Handlung' },
        { text: 'Die Musik im Film war damals neu und wurde oft im Radio gespielt.', category: 'Hinweis auf die Zeit' },
        { text: 'Danach fährt er zwei Meilen weiter nach Osten.', category: 'Nur Handlung' },
        { text: 'Die Notiz wurde mit blauem Stift geschrieben.' },
      ],
      solution: 'Hinweis: Ablehnung von Regeln, Musik. Handlung: Tankstelle, Fahrt.',
      explanation: 'Ein Film ist eine Quelle für Stimmungen und Werte seiner Zeit. Einzelne Handlungsschritte sind dafür weniger wichtig.',
    }),
  ],
  [
    'aufstieg',
    'Vereinigte Staaten',
    'Um 1900 wurden die USA zu einer der stärksten Wirtschaften der Welt. Im 20. Jahrhundert wurden sie auch politisch sehr mächtig.',
    sort(
      'Ordne: Was geschah zuerst?',
      [
        'Eintritt der USA in den Ersten Weltkrieg',
        'Angriff auf Pearl Harbor und Kriegseintritt',
        'Beginn der Hilfe durch den Marshallplan',
        'Gründung der NATO',
        'Anschläge vom 11. September',
      ],
      'Zuerst kam der Erste Weltkrieg, dann der Zweite. Danach folgten Marshallplan und NATO, viel später die Anschläge von 2001.',
    ),
    'jahre',
  ],
  [
    'weltmacht',
    'Weltmacht',
    'Eine Weltmacht kann in vielen Teilen der Erde Einfluss ausüben. Dafür braucht sie mehr als eine große Fläche.',
    mc(
      'Was machte die USA nach 1945 zu einer Weltmacht?',
      'Starke Wirtschaft, große Armee und Einfluss weltweit',
      [
        'Die größte Bevölkerung aller Länder der Erde',
        'Ein Gesetz, das anderen Staaten Kriege verbot',
        'Eine Regierung, die über ganz Europa herrschte',
      ],
      'Wirtschaftskraft, Militär und politischer Einfluss machten die USA zur führenden Macht. Bei der Bevölkerung sind andere Länder größer.',
    ),
  ],
  [
    'urteil',
    'Antiamerikanismus',
    'Zu den USA gibt es in Europa viele Meinungen. Dabei geht es zum Beispiel um Musik und Filme, aber auch um Politik und Gesetze.',
    quote(
      'Welcher Satz beschreibt die Haltung dieser Person am besten?',
      '„Ich mag viele Serien aus den USA. Die Todesstrafe in manchen Bundesstaaten lehne ich trotzdem ab.“',
      'erfundener Beispieltext',
      'Sie unterscheidet: Manches gefällt ihr, anderes kritisiert sie',
      [
        'Sie lehnt alles ab, was aus den USA nach Europa kommt',
        'Sie findet in den USA ausnahmslos alles richtig und gut',
        'Sie hat zu den USA gar keine eigene Meinung entwickelt',
      ],
      'Die Aussage trennt zwischen Kultur und Politik. Das ist eine sachliche Position.',
    ),
  ],
  [
    'streitfragen',
    'Antiamerikanismus',
    'Partner können bei einzelnen Fragen verschieden handeln. Hier geht es um Unterschiede, über die in Europa oft diskutiert wird.',
    match(
      'Ordne jedem Thema die passende Streitfrage zwischen Europa und den USA zu.',
      [
        ['Todesstrafe', 'In manchen US-Staaten erlaubt, in der EU abgeschafft'],
        ['Irakkrieg 2003', 'Berlin und Paris wollten nicht mitmachen'],
        ['Handel', 'Zölle machen Waren auf der anderen Seite teurer'],
        ['Verteidigung', 'Wer bezahlt wie viel für das Bündnis?'],
      ],
      'Gemeinsame Währung für alle US-Staaten und EU-Länder',
      'Trotz enger Partnerschaft gibt es Streit. Er wird in Gesprächen und Verhandlungen ausgetragen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Einen heutigen Konflikt untersuchen (Niveau Hauptschule, konfliktunabhängig)
// ---------------------------------------------------------------------------
const KONFLIKT = ergTopic('konflikt-heute', [
  [
    'ursachen',
    'Konflikt',
    'Ein Konflikt entsteht, wenn Gruppen oder Staaten Ziele haben, die sich nicht gleichzeitig erfüllen lassen. Meist wirken mehrere Ursachen zusammen.',
    classify(
      'Erfundenes Beispiel: Zwei Länder streiten um einen Fluss. Welche Art von Ursache ist das?',
      ['Wirtschaft', 'Macht', 'Umwelt', 'Kultur oder Religion'],
      [
        ['Beide wollen das Wasser für ihre Felder nutzen', 0],
        ['Eine Regierung will über die Grenzregion bestimmen', 1],
        ['Durch Dürre gibt es immer weniger Wasser', 2],
        ['Eine heilige Stätte liegt am Ufer', 3],
      ],
      'Viele Konflikte haben wirtschaftliche, machtpolitische, ökologische und kulturelle Seiten. Selten gibt es nur eine einzige Ursache.',
    ),
  ],
  [
    'akteure',
    'Konflikt',
    'Akteure sind alle, die in einem Konflikt handeln. Das können Staaten, Gruppen oder internationale Organisationen sein.',
    match(
      'Ordne jedem Akteur seine typische Rolle zu.',
      [
        ['Konfliktpartei', 'Verfolgt eigene Ziele im Streit'],
        ['Vermittler', 'Bringt die Gegner an einen Tisch'],
        ['Hilfsorganisation', 'Versorgt Menschen in Not mit Essen und Medizin'],
        ['Reporterin', 'Berichtet und prüft Informationen'],
      ],
      'Entscheidet allein, wer im Streit recht hat',
      'Wer einen Konflikt untersucht, fragt zuerst: Wer handelt hier, und was will jede Seite?',
    ),
    'akteure',
  ],
  [
    'wurzeln',
    'Historische Ursache',
    'Viele heutige Konflikte haben eine lange Vorgeschichte. Frühere Grenzen, Kriege oder Versprechen wirken oft noch nach.',
    mc(
      'Warum lohnt bei einem heutigen Konflikt der Blick in die Geschichte?',
      'Frühere Ereignisse erklären, warum Misstrauen entstand',
      [
        'Die Geschichte zeigt immer, welche Seite recht hat',
        'Frühere Kriege wiederholen sich stets genau gleich',
        'Heutige Ursachen spielen dann gar keine Rolle mehr',
      ],
      'Die Vorgeschichte hilft zu verstehen, sie entschuldigt aber keine Gewalt. Heutige Entscheidungen bleiben wichtig.',
    ),
  ],
  [
    'methode',
    'Konfliktanalyse',
    'Bei der Konfliktanalyse geht man Schritt für Schritt vor. So vermischt man Tatsachen nicht mit Meinungen.',
    sort(
      'Ordne die Schritte einer Konfliktuntersuchung sinnvoll.',
      [
        'Klären, worum gestritten wird',
        'Akteure und ihre Ziele benennen',
        'Vorgeschichte und Ursachen untersuchen',
        'Lösungsversuche prüfen',
        'Ein eigenes, begründetes Urteil bilden',
      ],
      'Erst braucht man die Frage und die Beteiligten, dann die Ursachen und Lösungen. Das Urteil kommt am Schluss.',
    ),
  ],
  [
    'un-organe',
    'Vereinte Nationen',
    'Die Vereinten Nationen (UNO) wurden 1945 gegründet, um den Frieden zu sichern. Sie haben mehrere Organe und Einrichtungen.',
    match(
      'Ordne jeder Einrichtung der UNO ihre Aufgabe zu.',
      [
        ['Sicherheitsrat', 'Kann bindende Beschlüsse zum Frieden fassen'],
        ['Generalversammlung', 'Alle Mitgliedstaaten beraten und stimmen ab'],
        ['Flüchtlingshilfswerk UNHCR', 'Schützt Menschen auf der Flucht'],
        ['Welternährungsprogramm', 'Liefert Lebensmittel in Krisengebiete'],
      ],
      'Regiert einzelne Länder an deren Stelle',
      'Jede Einrichtung hat eine eigene Aufgabe. Die UNO kann keine Weltregierung sein, sie braucht die Mitgliedstaaten.',
    ),
  ],
  [
    'veto',
    'UN-Sicherheitsrat',
    'Der Sicherheitsrat hat 15 Mitglieder. Fünf davon sind ständige Mitglieder: die USA, Russland, China, Frankreich und Großbritannien.',
    mc(
      'Warum kann der Sicherheitsrat in manchen Konflikten nicht handeln?',
      'Ein ständiges Mitglied kann mit seinem Veto alles stoppen',
      [
        'Er darf sich nur einmal im Jahr mit Kriegen befassen',
        'Alle 193 Mitgliedstaaten müssen ausnahmslos zustimmen',
        'Er darf nur über Streit zwischen Staaten in Europa beraten',
      ],
      'Sind sich die fünf ständigen Mitglieder nicht einig, scheitern Beschlüsse oft am Veto.',
    ),
  ],
  [
    'blauhelme',
    'Blauhelmsoldaten',
    'Die Friedenstruppen der UNO tragen blaue Helme. Sie werden nicht einfach irgendwohin geschickt. Für ihren Einsatz gelten Regeln.',
    multi(
      'Was gehört zu den Grundsätzen einer Friedensmission mit UN-Blauhelmen?',
      ['Der Sicherheitsrat erteilt einen Auftrag (Mandat)', 'Das betroffene Land oder die Streitparteien stimmen zu', 'Die Soldaten sollen keine Seite bevorzugen'],
      ['Die Truppe erobert Gebiete für sich selbst', 'Die Blauhelme ersetzen dauerhaft die Regierung', 'Ein einzelner Staat befiehlt allein alles'],
      'Ein Mandat legt Ziel, Umfang und Dauer fest. Seit 1999 erlauben manche Mandate auch den Schutz von Zivilisten mit Waffengewalt.',
    ),
  ],
  [
    'europa',
    'Gemeinsame Sicherheits- und Verteidigungspolitik',
    'Die Europäische Union kann bei Konflikten reden, helfen, Druck ausüben oder Missionen entsenden. Wichtige Beschlüsse zur Außen- und Sicherheitspolitik fassen die Staaten gemeinsam.',
    classify(
      'Welches Mittel setzt die EU hier ein? Ordne zu.',
      ['Gespräche (Diplomatie)', 'Druck (Sanktionen)', 'Hilfe', 'Mission vor Ort'],
      [
        ['Eine Delegation vermittelt zwischen zwei Regierungen', 0],
        ['Der Handel mit bestimmten Waren wird gesperrt', 1],
        ['Geld für Nahrung und Notunterkünfte wird bereitgestellt', 2],
        ['Fachleute helfen beim Aufbau einer Polizei im Land', 3],
      ],
      'Die EU hat verschiedene Werkzeuge. Welche passt, hängt vom Konflikt ab.',
    ),
  ],
  [
    'einstimmig',
    'Gemeinsame Sicherheits- und Verteidigungspolitik',
    'Die EU ist ein Zusammenschluss von Staaten. In der Außenpolitik will jeder Staat mitbestimmen. Darum dauern Beschlüsse manchmal lange.',
    write(
      'Wie nennt man es, wenn ein EU-Beschluss nur gilt, wenn alle Mitgliedstaaten zustimmen? Schreibe: Man muss ___ entscheiden.',
      ['einstimmig', 'Einstimmigkeit', 'einstimmig entscheiden'],
      'In der gemeinsamen Außen- und Sicherheitspolitik gilt meist Einstimmigkeit.',
    ),
  ],
  [
    'loesungen',
    'Friedensvertrag',
    'Konflikte lassen sich auf verschiedenen Wegen bearbeiten. Manche Schritte beenden die Gewalt, andere bauen danach Vertrauen auf.',
    cause(
      'Verbinde jeden Lösungsschritt mit dem, was er bewirken soll.',
      [
        ['Waffenruhe vereinbaren', 'Das Schießen hört für eine Zeit auf'],
        ['Friedensvertrag unterschreiben', 'Streitfragen bekommen feste Regeln'],
        ['Gemeinsame Wirtschaftsprojekte starten', 'Beide Seiten haben Vorteile vom Frieden'],
        ['Verbrechen vor Gericht bringen', 'Opfer erfahren Anerkennung und Recht'],
      ],
      'Frieden braucht oft viele Schritte. Eine Waffenruhe allein löst die Ursachen noch nicht.',
    ),
  ],
  [
    'medien',
    'Nachrichtenkompetenz',
    'Über Konflikte gibt es viele Meldungen. Manche sind geprüft, manche sind Gerüchte oder Werbung für eine Seite.',
    source({
      mode: 'evidence',
      question: 'Markiere die Hinweise, dass bei dieser Meldung sorgfältig gearbeitet wurde.',
      source: example('Meldung aus einem Nachrichtenportal über ein erfundenes Land', 2025),
      statement: 'Die Meldung ist sorgfältig gemacht.',
      segments: [
        { text: 'Wir haben zwei unabhängige Quellen befragt.', evidence: true },
        { text: 'Alle wissen doch, dass es so war!' },
        { text: 'Stand der Angaben: 3. März 2025, Zahlen noch nicht bestätigt.', evidence: true },
        { text: 'Teile das sofort, bevor es gelöscht wird!' },
        { text: 'Ein Bild ohne Angabe zu Ort und Zeit.' },
      ],
      solution: 'Zwei Quellen; Datum und Hinweis auf unbestätigte Zahlen',
      explanation: 'Sorgfältige Berichte nennen Quellen, Zeitpunkt und Unsicherheiten. Aufregung und Druck sind kein Beleg.',
    }),
  ],
  [
    'standpunkte',
    'Perspektive (Geschichtswissenschaft)',
    'Jede Seite eines Konflikts erzählt die Ereignisse aus ihrer Sicht. Wer urteilen will, sollte mehrere Sichtweisen kennen.',
    quote(
      'Erfundenes Beispiel: Wie sollte man diese Aussage eines Sprechers einordnen?',
      '„Unsere Seite hat nur reagiert. Schuld sind allein die anderen.“',
      'erfundener Beispieltext',
      'Als Sicht einer Konfliktpartei, die man prüfen muss',
      [
        'Als neutralen Bericht eines unbeteiligten Beobachters',
        'Als sicheren Beweis, dass die andere Seite schuld ist',
        'Als Beschluss eines Gerichts über den ganzen Streit',
      ],
      'Konfliktparteien stellen sich oft selbst als schuldlos dar. Man prüft, was andere Quellen sagen.',
    ),
  ],
  [
    'nachhaltigkeit',
    'Ziele für nachhaltige Entwicklung',
    'Die UNO hat 2015 insgesamt 17 Ziele für eine nachhaltige Entwicklung beschlossen. Sie sollen bis 2030 erreicht werden.',
    match(
      'Ordne jedem Ziel ein passendes Problem in Konflikten zu.',
      [
        ['Sauberes Wasser', 'Streit um Flüsse und Brunnen'],
        ['Kein Hunger', 'Ernten fallen aus, Menschen fliehen'],
        ['Frieden und starke Institutionen', 'Gerichte und Ämter funktionieren nicht'],
        ['Klimaschutz', 'Dürren verschärfen den Streit um Land'],
      ],
      'Mehr Waffen für jede Konfliktpartei',
      'Armut, Hunger, Wassermangel und schwache Staaten können Konflikte verstärken. Darum hängen Frieden und Nachhaltigkeit zusammen.',
    ),
  ],
  [
    'etappen',
    'Vereinte Nationen',
    'Manche Organisationen, die heute bei Konflikten helfen, sind nach schweren Kriegen entstanden. Andere Ziele und Abkommen kamen viel später hinzu.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1940, max: 2030, tickStep: 20 },
      events: [
        { label: 'Gründung der Vereinten Nationen', year: 1945, tolerance: 2 },
        { label: 'Gründung der NATO', year: 1949, tolerance: 1 },
        { label: 'Vertrag von Maastricht (EU)', year: 1992, tolerance: 4 },
        { label: 'UNO-Ziele für Nachhaltigkeit', year: 2015, tolerance: 4 },
      ],
      solution: '1945, 1949, 1992, 2015',
      explanation: 'UNO 1945, NATO 1949, der Vertrag von Maastricht 1992 begründete die EU, 2015 folgten die Nachhaltigkeitsziele.',
    }),
  ],
  [
    'urteil',
    'Werturteil',
    'Am Ende einer Untersuchung steht ein Urteil. Ein Sachurteil erklärt Zusammenhänge, ein Werturteil bewertet nach eigenen Maßstäben.',
    classify(
      'Sachurteil oder Werturteil? Ordne zu.',
      ['Sachurteil', 'Werturteil'],
      [
        ['Die Dürre hat den Streit um Wasser verschärft.', 0],
        ['Ich finde, Gewalt gegen Zivilisten ist nie gerechtfertigt.', 1],
        ['Die Waffenruhe scheiterte, weil eine Partei nicht zustimmte.', 0],
        ['Meiner Meinung nach sollte die EU mehr helfen.', 1],
      ],
      'Sachurteile kann man mit Belegen prüfen. Werturteile sollte man offen als eigene Meinung kennzeichnen und begründen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Geschichtskultur zur Zeitgeschichte (Gymnasium Klasse 10)
// ---------------------------------------------------------------------------
const KULTUR = ergTopic('geschichtskultur', [
  [
    'begriffe',
    'Geschichtskultur',
    'Eine Gesellschaft begegnet der Vergangenheit nicht nur in der Schule. Feiern, Bauwerke, Filme und politische Reden greifen sie ebenfalls auf.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Geschichtskultur', 'Alle Formen, in denen Vergangenheit öffentlich auftritt'],
        ['Erinnerungskultur', 'Wie eine Gesellschaft bestimmter Ereignisse gedenkt'],
        ['Geschichtspolitik', 'Politische Akteure nutzen Geschichte für ihre Ziele'],
        ['Geschichtswissenschaft', 'Forschung, die Quellen methodisch prüft'],
      ],
      'Vergangenheit, so wie sie vollständig wirklich war',
      'Geschichtskultur ist der weiteste Begriff. Erinnerungskultur meint das Gedenken, Geschichtspolitik die gezielte politische Nutzung.',
    ),
  ],
  [
    'formen',
    'Gedenktag',
    'Geschichtskultur begegnet in sehr verschiedenen Formen. Sie unterscheiden sich darin, wer sie gestaltet und wie sie wirken.',
    classify(
      'Ordne jedes Beispiel einer Form der Geschichtskultur zu.',
      ['Gedenktag', 'Denkmal oder Gedenkstätte', 'Künstlerische Verarbeitung'],
      [
        ['27. Januar', 0],
        ['Gedenkstätte Deutsche Teilung in Marienborn', 1],
        ['Spielfilm „Das Leben der Anderen“', 2],
        ['Tag der Deutschen Einheit am 3. Oktober', 0],
        ['Stelenfeld in Berlin für die ermordeten Juden', 1],
        ['Roman über eine Familie in der DDR', 2],
      ],
      'Gedenktage wiederholen sich, Denkmäler sind ortsfest, Filme und Romane erzählen frei gestaltet.',
    ),
    'marienborn',
  ],
  [
    'januar',
    'Tag des Gedenkens an die Opfer des Nationalsozialismus',
    'Der Bundespräsident Roman Herzog führte 1996 einen nationalen Gedenktag für die Opfer des Nationalsozialismus ein. Die Vereinten Nationen griffen das Datum 2005 auf.',
    mc(
      'Woran erinnert das Datum des 27. Januar?',
      'An die Befreiung des Lagers Auschwitz 1945',
      [
        'An den Beginn des Zweiten Weltkriegs 1939',
        'An die Öffnung der Berliner Mauer 1989',
        'An die Verkündung des Grundgesetzes 1949',
      ],
      'Am 27. Januar 1945 befreite die Rote Armee das Konzentrations- und Vernichtungslager Auschwitz.',
    ),
  ],
  [
    'mahnmal',
    'Denkmal für die ermordeten Juden Europas',
    'In Berlin steht seit 2005 ein großes Denkmal nach einem Entwurf des Architekten Peter Eisenman. Über Ort, Form und Größe wurde lange gestritten.',
    multi(
      'Welche Beobachtungen gehören zu einer Analyse dieses Stelenfelds?',
      ['Wer das Denkmal in Auftrag gab und für wen', 'Welche Wirkung die Form auf Besucher haben kann', 'Welche Kontroversen die Gestaltung auslöste'],
      ['Wie viel Eintritt ein Kino in der Nähe verlangt', 'Welche Mode die Besucher an diesem Tag tragen', 'Wie das Wetter am Eröffnungstag gewesen ist'],
      'Eine Analyse fragt nach Urhebern, Adressaten, Gestaltung, Wirkung und Debatten.',
    ),
  ],
  [
    'analyse',
    'Geschichtskultur',
    'Wer ein Beispiel der Geschichtskultur untersucht, braucht eine klare Reihenfolge der Fragen. Erst beschreiben, dann deuten, dann bewerten.',
    sort(
      'Ordne die Arbeitsschritte sinnvoll.',
      [
        'Das Beispiel genau beschreiben',
        'Entstehung und Urheber klären',
        'Botschaft und Mittel deuten',
        'Mit Forschungsstand und Quellen vergleichen',
        'Bewerten und einen Vorschlag entwickeln',
      ],
      'Ohne Beschreibung und Kontext fehlt dem Urteil die Grundlage. Der Vorschlag steht am Ende.',
    ),
  ],
  [
    'stolpersteine',
    'Stolpersteine',
    'Der Künstler Gunter Demnig verlegt seit den 1990er-Jahren kleine Messingplatten im Gehweg vor früheren Wohnorten von Verfolgten des Nationalsozialismus. Jede Platte nennt einen Namen und Angaben zum Schicksal.',
    quote(
      'Zwei Ansichten zu diesen Gedenksteinen: Welche Frage wird hier eigentlich verhandelt?',
      '„So bleiben die Namen im Alltag sichtbar.“ – „Namen am Boden, auf denen Menschen laufen, finde ich unwürdig.“',
      'erfundener Beispieltext, sinngemäß zu einer öffentlichen Debatte',
      'Welche Form des Gedenkens den Verfolgten gerecht wird',
      [
        'Ob die Verfolgung überhaupt stattgefunden hat',
        'Ob Gehwege künftig aus Messing bestehen sollten',
        'Wie man Namen am schnellsten in eine Liste einträgt',
      ],
      'Beide wollen erinnern, streiten aber über die würdige Form. In München etwa hat der Stadtrat 2004 die Steine auf städtischem Grund untersagt und dies 2015 bestätigt.',
    ),
  ],
  [
    'debatte',
    'Gedenkstätte',
    'Bei der Gestaltung eines Gedenkortes treffen verschiedene Interessen aufeinander. Angehörige, Forschung, Stadt und Öffentlichkeit haben eigene Sichtweisen.',
    source({
      mode: 'text',
      question: 'Planungsrunde für einen Gedenkort: Markiere Argumente für die Würde der Betroffenen und Argumente für die Vermittlung an junge Menschen.',
      source: example('Protokoll einer Planungsrunde', 2025),
      categories: ['Würde der Betroffenen', 'Vermittlung an Jugendliche'],
      segments: [
        { text: 'Angehörige sollen bei der Auswahl der Namen gefragt werden.', category: 'Würde der Betroffenen' },
        { text: 'Eine digitale Karte könnte Lebenswege für Klassen erklären.', category: 'Vermittlung an Jugendliche' },
        { text: 'Die Sitzung beginnt um 17 Uhr.' },
        { text: 'Der Ort darf nicht als Kulisse für Werbung dienen.', category: 'Würde der Betroffenen' },
        { text: 'Führungen in einfacher Sprache helfen beim Verstehen.', category: 'Vermittlung an Jugendliche' },
      ],
      solution: 'Würde: Angehörige fragen, keine Werbekulisse. Vermittlung: digitale Karte, einfache Sprache.',
      explanation: 'Ein guter Vorschlag muss beides verbinden: Respekt und verständliche Information.',
    }),
  ],
  [
    'vorschlag',
    'Erinnerungskultur',
    'Vorschläge für neue Gedenktage oder Gedenkorte kommen oft von Initiativen, Schulen oder Parteien. Bevor darüber entschieden wird, gibt es häufig eine öffentliche Debatte.',
    multi(
      'Welche Merkmale machen einen Gestaltungsvorschlag für einen Gedenktag überzeugend?',
      ['Er stützt sich auf geprüfte Quellen', 'Er bezieht verschiedene Perspektiven ein', 'Er begründet, für wen er gedacht ist'],
      ['Er verschweigt belastende Teile der Geschichte', 'Er legt fest, welche Meinung alle haben müssen', 'Er ersetzt Fakten durch möglichst spannende Legenden'],
      'Fachlich belastbar, mehrperspektivisch und adressatengerecht: So lässt sich ein Vorschlag begründen.',
    ),
  ],
  [
    'geschichtspolitik',
    'Geschichtspolitik',
    'Parteien und Regierungen greifen auf die Vergangenheit zurück, etwa in Gedenkreden. Forschende und Museen arbeiten dagegen nach wissenschaftlichen Regeln.',
    classify(
      'Geschichtspolitik oder Forschung? Ordne zu.',
      ['Geschichtspolitik', 'Geschichtswissenschaft'],
      [
        ['Eine Partei verweist auf ein Jubiläum, um Wahlen zu gewinnen', 0],
        ['Eine Historikerin datiert eine Urkunde neu', 1],
        ['Eine Regierung begründet ein Gesetz mit einer alten Schuld', 0],
        ['Ein Team vergleicht Akten aus drei Archiven', 1],
        ['Eine Rede stellt den eigenen Staat als Erben der Freiheit dar', 0],
        ['Ein Aufsatz nennt Quellen und widerspricht früheren Ergebnissen', 1],
      ],
      'Beides beschäftigt sich mit der Vergangenheit, aber mit unterschiedlichen Zielen. Geschichtspolitik ist nicht automatisch falsch, muss aber geprüft werden.',
    ),
  ],
  [
    'gedenktage',
    'Gedenktag',
    'Deutsche Gedenktage erinnern an sehr verschiedene Ereignisse des 20. Jahrhunderts. Einige sind gesetzliche Feiertage, andere nicht.',
    match(
      'Ordne jedem Datum das Ereignis zu, an das es erinnert.',
      [
        ['27. Januar', 'Befreiung von Auschwitz'],
        ['17. Juni', 'Volksaufstand in der DDR 1953'],
        ['20. Juli', 'Attentat auf Hitler 1944'],
        ['3. Oktober', 'Deutsche Einheit 1990'],
      ],
      'Gründung des Deutschen Kaiserreichs',
      'Jeder dieser Tage setzt einen anderen Schwerpunkt: Verfolgung, Widerstand, Freiheitsstreben und Einheit.',
    ),
  ],
  [
    'etappen',
    'Erinnerungskultur',
    'Die Erinnerungsorte der Bundesrepublik sind nach und nach entstanden. Manche brauchten lange Debatten.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte der Erinnerungskultur auf den Zeitstrahl.',
      axis: { min: 1980, max: 2020, tickStep: 10 },
      events: [
        { label: 'Gedenkstätte Marienborn eröffnet', year: 1996, tolerance: 2 },
        { label: 'UN-Gedenktag zum Holocaust', year: 2005, tolerance: 2 },
        { label: 'Erster Stolperstein in Köln', year: 1992, tolerance: 1 },
        { label: 'Deutsche Einheit', year: 1990, tolerance: 0 },
      ],
      solution: '1990, 1992, 1996, 2005',
      explanation: 'Nach der Einheit kamen neue Erinnerungsorte hinzu, darunter Gedenkstätten zur deutschen Teilung.',
    }),
    'marienborn',
  ],
  [
    'ost-west',
    'Gedenkstätte Deutsche Teilung Marienborn',
    'An der Autobahn bei Helmstedt kontrollierte die DDR den Verkehr zwischen West und Ost. Seit 1996 ist dort eine Gedenkstätte, die heute zur Stiftung Gedenkstätten Sachsen-Anhalt gehört.',
    write(
      'In welchem Ort an der früheren Grenze zu Niedersachsen steht heute die Gedenkstätte Deutsche Teilung?',
      ['Marienborn', 'Gedenkstätte Marienborn', 'Gedenkstätte Deutsche Teilung Marienborn'],
      'Die Gedenkstätte Deutsche Teilung Marienborn zeigt Kontrollanlagen der früheren Grenzübergangsstelle.',
    ),
    'marienborn',
  ],
  [
    'film',
    'Das Leben der Anderen',
    'Der Spielfilm „Das Leben der Anderen“ von 2006 erzählt von einem Stasi-Offizier, der ein Künstlerpaar überwacht. Figuren und Handlung sind erfunden.',
    mc(
      'Wie sollte man diesen Spielfilm in einer Untersuchung nutzen?',
      'Als Deutung, deren Darstellung man mit Forschung vergleicht',
      [
        'Als Protokoll, das einen echten Fall lückenlos wiedergibt',
        'Als wertlos, weil Filme nie etwas über Geschichte zeigen',
        'Als Quelle für alle Lebensbereiche in der DDR insgesamt',
      ],
      'Spielfilme deuten Geschichte und prägen Bilder im Kopf. Man prüft, was erfunden und was belegt ist.',
    ),
  ],
  [
    'wirkung',
    'Denkmal',
    'Denkmäler können unterschiedliche Wirkungen haben. Gestaltung und Umgebung beeinflussen, wie Menschen sich verhalten und was sie erinnern.',
    cause(
      'Verbinde jede Entscheidung bei der Gestaltung mit ihrer wahrscheinlichen Wirkung.',
      [
        ['Namen und Lebensdaten werden genannt', 'Besucher sehen Menschen statt bloßer Zahlen'],
        ['Eine Ausstellung erklärt den historischen Ort', 'Besucher verstehen, was dort geschehen ist'],
        ['Jugendliche planen die Gestaltung mit', 'Die junge Generation fühlt sich angesprochen'],
        ['Der Ort bleibt ohne jede Erklärung', 'Vorbeigehende rätseln, worum es geht'],
      ],
      'Gestaltung ist eine Entscheidung mit Folgen. Deshalb lohnt es, Ziele und Zielgruppe zu klären.',
    ),
  ],
  [
    'wandel',
    'Erinnerungskultur',
    'Was eine Gesellschaft erinnert, verändert sich. Neue Generationen stellen neue Fragen, und neue Quellen werden zugänglich.',
    cause(
      'Verbinde jede Veränderung mit ihrer Folge für das Gedenken.',
      [
        ['Die letzten Zeitzeugen sterben', 'Aufzeichnungen und Orte gewinnen an Gewicht'],
        ['Archive werden geöffnet', 'Bisher unbekannte Vorgänge werden sichtbar'],
        ['Die Gesellschaft wird vielfältiger', 'Neue Perspektiven verlangen Beachtung'],
        ['Digitale Medien verbreiten sich', 'Gedenken findet auch online statt'],
      ],
      'Die Vergangenheit bleibt gleich, die Wege des Erinnerns ändern sich.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Persönlichkeit beurteilen (Realschule Klasse 10)
// ---------------------------------------------------------------------------
const PERSOENLICHKEIT = ergTopic('persoenlichkeit', [
  [
    'urteilsarten',
    'Historisches Urteil',
    'Wer eine Person beurteilt, sollte trennen, was belegbar ist und was eine Bewertung ist. Das macht die eigene Meinung überprüfbar.',
    classify(
      'Sachurteil oder Werturteil? Ordne zu.',
      ['Sachurteil', 'Werturteil'],
      [
        ['Napoleon ließ 1804 ein Gesetzbuch einführen.', 0],
        ['Napoleons Kriege waren unverantwortlich.', 1],
        ['Bismarck ließ eine Krankenversicherung schaffen.', 0],
        ['Bismarck war ein großartiger Staatsmann.', 1],
        ['Katharina II. regierte Russland mehr als 30 Jahre.', 0],
        ['Katharina II. verdient den Beinamen „die Große“.', 1],
      ],
      'Sachurteile stützen sich auf Belege, Werturteile auf Maßstäbe der Urteilenden.',
    ),
    'bismarck',
  ],
  [
    'napoleon',
    'Code civil',
    'Napoleon Bonaparte herrschte ab 1804 als Kaiser der Franzosen. Er führte viele Kriege, ließ aber auch Gesetze neu ordnen.',
    source({
      mode: 'text',
      question: 'Markiere in diesem Gespräch Punkte, die für und gegen Napoleon sprechen.',
      source: example('Gespräch zweier Jugendlicher über Napoleon', 2024),
      categories: ['spricht für ihn', 'spricht gegen ihn'],
      segments: [
        { text: 'Vor dem Gesetz sollten alle Männer gleich behandelt werden.', category: 'spricht für ihn' },
        { text: 'Seine Feldzüge kosteten unzählige Menschen das Leben.', category: 'spricht gegen ihn' },
        { text: 'Er wurde auf der Insel Korsika geboren.' },
        { text: 'Ehefrauen blieben rechtlich dem Mann untergeordnet.', category: 'spricht gegen ihn' },
        { text: 'Sein Gesetzbuch wirkte in vielen Ländern lange nach.', category: 'spricht für ihn' },
      ],
      solution: 'Für ihn: Rechtsgleichheit, Nachwirkung. Gegen ihn: Kriegsopfer, Stellung der Frauen.',
      explanation: 'Dieselbe Herrschaft brachte Fortschritte und schweres Leid. Der Geburtsort sagt nichts über die Bewertung.',
    }),
  ],
  [
    'personen',
    'Jeanne d’Arc',
    'In verschiedenen Epochen wirkten Menschen, deren Rolle bis heute diskutiert wird. Jede dieser Lebensgeschichten ist anders.',
    match(
      'Ordne jeder Persönlichkeit die passende Beschreibung zu.',
      [
        ['Jeanne d’Arc', 'Bauerntochter, die 1429 half, das belagerte Orléans zu befreien'],
        ['Katharina II.', 'Aus Stettin stammende Herrscherin Russlands'],
        ['Gräfin Cosel', 'Mätresse Augusts des Starken, später in Stolpen festgehalten'],
        ['Otto von Bismarck', 'Kanzler bei der Reichsgründung 1871'],
      ],
      'Verfasser der 95 Thesen gegen den Ablass',
      'Die vier lebten in sehr verschiedenen Gesellschaften. Deshalb muss man ihre Handlungsmöglichkeiten mitbedenken.',
    ),
  ],
  [
    'jeanne-zeit',
    'Jeanne d’Arc',
    'Jeanne d’Arc wurde in Rouen auf dem Scheiterhaufen verbrannt. Schon einige Jahrzehnte später wurde ihr Fall neu untersucht, viel später ehrte sie die Kirche.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen zur Bewertung von Jeanne d’Arc auf den Zeitstrahl.',
      axis: { min: 1400, max: 2000, tickStep: 100 },
      events: [
        { label: 'Verurteilung und Hinrichtung', year: 1431, tolerance: 12 },
        { label: 'Urteil wird für ungültig erklärt', year: 1456, tolerance: 12 },
        { label: 'Seligsprechung durch den Papst', year: 1909, tolerance: 5 },
        { label: 'Heiligsprechung', year: 1920, tolerance: 5 },
      ],
      solution: '1431, 1456, 1909, 1920',
      explanation: 'Aus der Verurteilten wurde eine Heilige. Bewertungen können sich über Jahrhunderte völlig ändern.',
    }),
    'jeanne',
  ],
  [
    'jeanne-wandel',
    'Jeanne d’Arc',
    'Ein Kirchengericht unter Einfluss der Engländer verurteilte Jeanne 1431. Später prüfte ein neues Verfahren den Prozess.',
    cause(
      'Verbinde jede Situation mit dem Urteil oder Bild, das daraus entstand.',
      [
        ['Die Engländer wollen Karl VII. schwächen', 'Ihre Gegnerin wird als Ketzerin verurteilt'],
        ['Der französische König festigt seine Herrschaft', 'Ein neues Verfahren hebt das Urteil auf'],
        ['Frankreich sucht Vorbilder für nationale Einheit', 'Sie wird als Retterin der Nation verehrt'],
        ['Die Kirche prüft Leben und Glauben erneut', 'Sie wird zur Heiligen erklärt'],
      ],
      'Wer urteilt und wann, prägt das Bild einer Person. Das gilt für viele historische Persönlichkeiten.',
    ),
    'jeanne',
  ],
  [
    'cosel',
    'Anna Constantia von Cosel',
    'Anna Constantia von Cosel war mehrere Jahre die Mätresse Augusts des Starken. Ende 1716 wurde sie auf Burg Stolpen gebracht, wo sie bis zu ihrem Tod 1765 lebte.',
    mc(
      'Was zeigt ihr Schicksal über den Handlungsspielraum von Frauen am Hof?',
      'Ihre Stellung hing stark von der Gunst des Herrschers ab',
      [
        'Sie konnte nach Belieben alle Gesetze in Sachsen ändern',
        'Sie regierte das Kurfürstentum mehrere Jahrzehnte allein',
        'Ihr Rang war durch eine gewählte Versammlung geschützt',
      ],
      'Einfluss am Hof konnte groß sein, aber er war unsicher. Fiel die Gunst weg, war auch die Stellung verloren.',
    ),
  ],
  [
    'friedrich',
    'Friedrich II. (Preußen)',
    'Friedrich II. regierte Preußen von 1740 bis 1786. Er schränkte die Folter ein und führte mehrere Kriege um Schlesien.',
    quote(
      'Zwei Urteile über Friedrich II.: Worin unterscheiden sich die Maßstäbe?',
      '„Er hat das Recht menschlicher gemacht.“ – „Er hat für Schlesien viele Soldaten in den Tod geschickt.“',
      'erfundener Beispieltext',
      'Einmal zählen Reformen, einmal die Folgen der Kriege',
      [
        'Beide Male zählt nur, wie viel Land er gewonnen hat',
        'Beide Male zählt allein, wie er die Kirche behandelt hat',
        'Beide Sätze sagen genau das Gleiche über ihn aus',
      ],
      'Je nachdem, welchen Maßstab man anlegt, fällt das Urteil anders aus.',
    ),
    'friedrich',
  ],
  [
    'massstab',
    'Historisches Urteil',
    'Urteile hängen davon ab, woran man misst. Man kann Zeitgenossen befragen oder heutige Werte anlegen.',
    classify(
      'Welcher Maßstab steckt in der Aussage?',
      ['Sicht der Zeit selbst', 'Heutiger Wertmaßstab'],
      [
        ['Damals galt es als normal, dass der König allein entscheidet.', 0],
        ['Heute würden wir verlangen, dass ein Parlament zustimmt.', 1],
        ['Die Leute am Hof sahen eine Mätresse als üblich an.', 0],
        ['Nach heutigem Verständnis waren Frauen ohne Rechtsschutz benachteiligt.', 1],
        ['Zeitgenossen lobten Siege als Ruhm des Herrschers.', 0],
        ['Aus heutiger Sicht zählt das Leid der Zivilbevölkerung stark.', 1],
      ],
      'Ein faires Urteil kennt beide Ebenen und sagt, welche gerade gemeint ist.',
    ),
  ],
  [
    'bismarck-zitat',
    'Blut und Eisen',
    'Im Herbst 1862 sprach Otto von Bismarck vor einem Ausschuss des preußischen Abgeordnetenhauses. Es ging um Geld für die Heeresreform.',
    quote(
      'Otto von Bismarck, 1862: Welche Haltung drückt der Ausschnitt aus?',
      '„[…] nicht durch Reden und Majoritätsbeschlüsse […] sondern durch Eisen und Blut.“',
      'Otto von Bismarck, Rede vom 30. September 1862 (Wortlaut nach Zeitungsberichten)',
      'Große Fragen werden durch Macht und Krieg entschieden',
      [
        'Alle Fragen sollen nur im Parlament geklärt werden',
        'Preußen soll künftig auf jede Armee ganz verzichten',
        'Frieden entsteht allein durch Handel und Bildung',
      ],
      'Bismarck stellte militärische Macht über Mehrheitsbeschlüsse. Darüber wird bis heute gestritten.',
    ),
    'bismarck',
  ],
  [
    'bismarck-bilanz',
    'Otto von Bismarck',
    'Bismarck prägte als Kanzler die Jahre nach 1871. Er ließ Sozialversicherungen einführen, verfolgte aber auch politische Gegner.',
    multi(
      'Welche Maßnahmen gehören zur Amtszeit Bismarcks als Reichskanzler?',
      ['Krankenversicherung für Arbeiter', 'Gesetz gegen die Sozialdemokratie', 'Streit mit der katholischen Kirche (Kulturkampf)'],
      ['Einführung des Frauenwahlrechts', 'Gründung der Europäischen Union', 'Abschaffung der Monarchie in Deutschland'],
      'Fürsorge und Unterdrückung standen nebeneinander. Ein Urteil muss beides berücksichtigen.',
    ),
    'bismarck',
  ],
  [
    'rolle',
    'Personalisierung',
    'Manche Darstellungen erklären Geschichte nur durch „große Männer und Frauen“. Andere betonen Gesellschaft, Wirtschaft und viele Beteiligte.',
    mc(
      'Warum reicht es nicht, ein Ereignis allein mit einer Person zu erklären?',
      'Gesellschaft, Wirtschaft und viele andere wirken mit',
      [
        'Einzelne Menschen haben niemals irgendeinen Einfluss',
        'Herrscher handeln immer ohne jede eigene Absicht',
        'Quellen nennen grundsätzlich keine Personennamen',
      ],
      'Personen haben Einfluss, aber auch Grenzen. Ihre Möglichkeiten hängen von der Zeit ab.',
    ),
  ],
  [
    'heldenbild',
    'Held',
    'Denkmäler, Filme und Schulbücher zeichnen Bilder von Personen. Diese Bilder können eine Person überhöhen oder abwerten.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stellen, die die Person zum Helden stilisieren.',
      source: example('Text auf einer Werbetafel zu einer Ausstellung', 2023),
      statement: 'Der Text überhöht die Person zum Helden.',
      segments: [
        { text: 'Er allein rettete sein Land!', evidence: true },
        { text: 'Die Ausstellung ist dienstags geöffnet.' },
        { text: 'Kein Mensch war je so weise wie er.', evidence: true },
        { text: 'Er wurde in einer Stadt am Fluss geboren.' },
        { text: 'Manche Quellen berichten auch von Fehlern.' },
      ],
      solution: '„Er allein rettete sein Land“ und „Kein Mensch war je so weise“',
      explanation: 'Übertreibungen mit „allein“ und „kein Mensch je“ sind Zeichen einer Heroisierung. Der Hinweis auf Fehler wirkt dagegen.',
    }),
  ],
  [
    'darstellung',
    'Dekonstruktion',
    'Filme über Persönlichkeiten wählen aus, was sie zeigen. Musik, Kamera und Handlung beeinflussen, wie eine Figur wirkt.',
    cause(
      'Verbinde jedes Filmmittel mit der Wirkung auf das Publikum.',
      [
        ['Die Kamera filmt die Figur von unten', 'Sie wirkt groß und mächtig'],
        ['Feierliche Musik begleitet ihre Rede', 'Die Worte wirken bedeutsam'],
        ['Nur ihre Siege werden gezeigt', 'Das Leid anderer bleibt unsichtbar'],
        ['Kritische Stimmen kommen zu Wort', 'Das Bild wird mehrschichtig'],
      ],
      'Filme deuten Personen. Wer das erkennt, kann ihre Wirkung besser einschätzen.',
    ),
  ],
  [
    'katharina',
    'Katharina II.',
    'Katharina II. kam 1762 durch einen Umsturz gegen ihren Mann auf den russischen Thron. Sie korrespondierte mit Vertretern der Aufklärung, die Leibeigenschaft blieb aber bestehen.',
    cause(
      'Verbinde Katharinas Handeln mit der Bewertung, die man daraus ableiten kann.',
      [
        ['Sie holt Gelehrte an ihren Hof', 'Manche sehen in ihr eine aufgeklärte Herrscherin'],
        ['Die Leibeigenschaft bleibt bestehen', 'Andere halten ihre Reformen für begrenzt'],
        ['Sie erwirbt neue Gebiete durch Kriege', 'Die Ausdehnung wird als Machtpolitik beurteilt'],
        ['Sie stürzt ihren Mann vom Thron', 'Ihr Weg zur Macht wird kritisch gesehen'],
      ],
      'Dieselbe Herrscherin lässt sich je nach Maßstab unterschiedlich bewerten.',
    ),
  ],
  [
    'methode',
    'Historisches Urteil',
    'Ein begründetes Urteil über eine Person entsteht in Schritten. Dabei sammelt man Belege, prüft Maßstäbe und wägt ab.',
    sort(
      'Ordne die Schritte zu einem begründeten Urteil.',
      [
        'Leben und Handlungen belegt darstellen',
        'Handlungsspielraum der Zeit untersuchen',
        'Urteile anderer und deren Maßstäbe vergleichen',
        'Eigenen Maßstab offenlegen',
        'Abwägen und begründet urteilen',
      ],
      'Erst kommen die Belege und der Kontext, dann die Maßstäbe und am Ende das Urteil.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Fälschung und Manipulation von Geschichte (Realschule Klasse 10)
// ---------------------------------------------------------------------------
const MANIPULATION = ergTopic('manipulation', [
  [
    'begriffe',
    'Geschichtsfälschung',
    'Geschichte kann auf verschiedene Weise verzerrt werden. Manchmal wird ein Dokument gefälscht, manchmal ein Bild verändert, manchmal nur ausgewählt.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Fälschung', 'Ein Dokument wird hergestellt und als echt ausgegeben'],
        ['Retusche', 'Ein Bild wird nachträglich verändert'],
        ['Legende', 'Eine unbelegte Erzählung wird als Wahrheit verbreitet'],
        ['Fake News', 'Erfundene Meldungen, die wie Nachrichten aussehen'],
      ],
      'Ein Text, der seine Quellen offen nennt und prüfen lässt',
      'Alle vier täuschen auf unterschiedliche Weise. Offene Quellenangaben helfen beim Aufdecken.',
    ),
  ],
  [
    'dolch-these',
    'Dolchstoßlegende',
    'Nach 1918 behaupteten rechte Kreise, die Armee sei im Feld unbesiegt gewesen. Am 18. November 1919 sprach Paul von Hindenburg vor einem Ausschuss der Nationalversammlung.',
    quote(
      'Was behauptete Hindenburg mit diesem Satz vor dem Ausschuss?',
      '„Die deutsche Armee ist von hinten erdolcht worden.“',
      'Paul von Hindenburg, Aussage vom 18. November 1919 (er berief sich dabei auf einen englischen General)',
      'Die Heimat, nicht der Feind, habe die Niederlage verschuldet',
      [
        'Die Armee habe den Krieg an der Front klar gewonnen gehabt',
        'Ein englischer General habe die deutsche Armee befehligt',
        'Die Oberste Heeresleitung allein trage die Verantwortung',
      ],
      'Historiker sehen darin eine Legende: Die militärische Lage war 1918 aussichtslos.',
    ),
    'dolch',
  ],
  [
    'dolch-fakten',
    'Dolchstoßlegende',
    'Die Oberste Heeresleitung verlangte am 29. September 1918, rasch um einen Waffenstillstand zu verhandeln. Die Regierung, die ihn abschloss, wurde erst danach gebildet.',
    source({
      mode: 'evidence',
      question: 'Markiere die Angaben, die der Behauptung von einem Dolchstoß widersprechen.',
      source: example('Zusammenstellung von Stichpunkten zum Kriegsende 1918', 2024),
      statement: 'Die Niederlage wurde nicht erst durch die Heimat verursacht.',
      segments: [
        { text: 'Ende September 1918 forderte die Heeresleitung selbst einen Waffenstillstand.', evidence: true },
        { text: 'Im November 1918 riefen Politiker in Berlin die Republik aus.' },
        { text: 'Gegen die Übermacht der Alliierten mit den USA konnte die Armee nicht mehr gewinnen.', evidence: true },
        { text: 'Hindenburg wurde 1925 Reichspräsident.' },
        { text: 'Viele Städte hungerten in den letzten Kriegswintern.' },
      ],
      solution: 'Forderung der Heeresleitung nach Waffenstillstand; aussichtslose militärische Lage',
      explanation: 'Die Verantwortung für das Kriegsende lag vor allem in der militärischen Niederlage, die die Führung selbst erkannt hatte.',
    }),
    'dolch',
  ],
  [
    'dolch-wirkung',
    'Dolchstoßlegende',
    'Die Legende schob die Schuld auf Demokraten, Sozialisten und Juden. Sie wurde in der Weimarer Republik von Rechten immer wieder verwendet.',
    cause(
      'Verbinde jeden Sachverhalt zur Legende mit seiner Folge.',
      [
        ['Die Militärführung will ihre Verantwortung abwälzen', 'Die Niederlage wird der Heimat zugeschrieben'],
        ['Rechte Parteien wiederholen die Behauptung ständig', 'Die Republik verliert bei vielen an Ansehen'],
        ['Demokraten werden als „Verräter“ beschimpft', 'Gewalt gegen Politiker nimmt zu'],
        ['Juden werden zu Sündenböcken gemacht', 'Antisemitische Hetze erhält neuen Schub'],
      ],
      'Eine Legende kann eine Demokratie schwächen, weil sie Misstrauen und Feindbilder schafft.',
    ),
    'dolch',
  ],
  [
    'schenkung',
    'Konstantinische Schenkung',
    'Eine Urkunde gab vor, Kaiser Konstantin habe dem Papst große Vorrechte übertragen. Sie entstand nach heutiger Forschung erst Jahrhunderte später, um das Jahr 800 oder kurz davor.',
    mc(
      'Wie deckte der Gelehrte Lorenzo Valla um 1440 die Fälschung der Konstantinischen Schenkung auf?',
      'Sprache und Angaben passten nicht zur behaupteten Zeit',
      [
        'Kaiser Konstantin widersprach der Urkunde persönlich',
        'Ein Gericht fand die Werkstatt, in der sie entstand',
        'Die Tinte stammte nachweislich aus der Neuzeit',
      ],
      'Valla zeigte, dass das Latein nicht ins 4. Jahrhundert passt. Auch die Bezeichnungen waren anachronistisch.',
    ),
    'schenkung',
  ],
  [
    'schenkung-zeit',
    'Konstantinische Schenkung',
    'Die Geschichte dieser Urkunde erstreckt sich über viele Jahrhunderte: vom angeblichen Geschehen über die Fälschung bis zur Aufdeckung. Zwischen den einzelnen Stationen liegen zum Teil mehrere hundert Jahre.',
    sort(
      'Ordne die Stationen chronologisch (ältestes zuerst).',
      [
        'Kaiser Konstantin herrscht im Römischen Reich',
        'Die Urkunde wird im Frühmittelalter verfasst',
        'Päpste berufen sich im Mittelalter auf sie',
        'Valla weist ihre Unechtheit nach',
      ],
      'Die Fälschung entstand lange nach Konstantin, die Aufdeckung erst rund 600 Jahre danach.',
    ),
    'schenkung',
  ],
  [
    'protokolle',
    'Protokolle der Weisen von Zion',
    'Die „Protokolle der Weisen von Zion“ sind ein antisemitisches Machwerk. Sie wurden um 1903 in Russland verbreitet und geben vor, einen geheimen jüdischen Plan zu belegen.',
    mc(
      'Was wies der Journalist Philip Graves 1921 über die „Protokolle“ nach?',
      'Sie wurden großteils aus einer älteren Satire abgeschrieben',
      [
        'Sie waren das echte Protokoll eines offiziellen Kongresses',
        'Sie stammten aus dem Archiv eines antiken Herrschers',
        'Sie waren wissenschaftlich geprüft und als echt bestätigt',
      ],
      'Die Vorlage war eine Satire von Maurice Joly gegen Napoleon III., in der Juden nicht vorkommen. Die „Protokolle“ sind eine Fälschung.',
    ),
  ],
  [
    'leugnung',
    'Holocaustleugnung',
    'Der Völkermord an den europäischen Juden ist durch Akten, Zeugenaussagen, Fotos und Gerichtsverfahren vielfach belegt. Wer ihn leugnet, will Verbrechen verschleiern.',
    mc(
      'Wie geht man mit der Leugnung des Holocaust in Deutschland um?',
      'Öffentliches Leugnen ist strafbar und widerlegt durch Belege',
      [
        'Sie gilt als eine gleichwertige wissenschaftliche Meinung',
        'Sie ist erlaubt, solange sie nur im Internet verbreitet wird',
        'Sie wird von Historikern als offene Frage behandelt',
      ],
      'Wer den Völkermord öffentlich oder in einer Versammlung leugnet und damit den öffentlichen Frieden stören kann, macht sich nach § 130 des Strafgesetzbuchs strafbar.',
    ),
  ],
  [
    'retusche',
    'Nikolai Iwanowitsch Jeschow',
    'In der Sowjetunion unter Stalin wurden Menschen, die in Ungnade fielen, teils aus Fotos entfernt. Ein Beispiel ist Nikolai Jeschow, der 1940 hingerichtet wurde.',
    cause(
      'Verbinde jeden Schritt mit seiner Wirkung in der Diktatur.',
      [
        ['Ein Funktionär fällt in Ungnade', 'Sein Bild wird aus Fotos herausretuschiert'],
        ['Fotos zeigen die Person nicht mehr', 'Spätere Betrachter erfahren nichts von ihrer Nähe zur Macht'],
        ['Forschende vergleichen mit älteren Abzügen', 'Die Veränderung wird sichtbar'],
        ['Menschen sehen, was Kritikern geschehen kann', 'Sie schweigen aus Angst'],
      ],
      'Bildfälschung diente dazu, die Erinnerung zu lenken. Der Vergleich mehrerer Abzüge deckt sie auf.',
    ),
  ],
  [
    'bild',
    'Bildmanipulation',
    'Fotos wirken wie ein Beweis. Sie können aber ausgeschnitten, verändert oder mit falschem Text versehen werden.',
    classify(
      'Welche Art von Manipulation ist das?',
      ['Bild verändert', 'Falscher Zusammenhang'],
      [
        ['Eine Person wird aus einem Gruppenfoto entfernt', 0],
        ['Ein altes Foto wird als Bild von heute gezeigt', 1],
        ['Eine Menschenmenge wird kopiert und vergrößert', 0],
        ['Ein Bild aus Land A erhält die Unterschrift „Land B“', 1],
        ['Schilder auf einem Bild erhalten andere Aufschriften', 0],
        ['Eine Filmszene wird als echtes Ereignis ausgegeben', 1],
      ],
      'Nicht nur das Bild selbst, auch sein Zusammenhang muss geprüft werden.',
    ),
  ],
  [
    'mittelalter',
    'Erfundenes Mittelalter',
    'Eine These aus den 1990er-Jahren behauptet, etwa drei Jahrhunderte des Mittelalters hätten nie stattgefunden. Die Fachwelt lehnt das ab.',
    multi(
      'Welche Belege sprechen gegen die These vom „erfundenen Mittelalter“?',
      ['Jahrringe alter Hölzer (Dendrochronologie)', 'Datierte Berichte über Himmelsereignisse', 'Funde und Quellen aus anderen Kulturen der Zeit'],
      ['Ein Sachbuch behauptet es besonders selbstbewusst', 'Die These klingt überraschend und spannend', 'Viele Menschen haben das Buch dazu gekauft'],
      'Unabhängige Datierungsmethoden und Quellen aus vielen Regionen stimmen überein. Aufmerksamkeit ersetzt keine Belege.',
    ),
  ],
  [
    'pruefen',
    'Quellenkritik',
    'Quellenkritik prüft, wer etwas wann, für wen und mit welcher Absicht hergestellt hat. Die Fragen helfen auch bei Meldungen im Netz.',
    match(
      'Ordne jeder Prüffrage ihr Ziel zu.',
      [
        ['Wer hat es erstellt?', 'Interessen des Urhebers erkennen'],
        ['Wann entstand es?', 'Zeitliche Nähe zum Geschehen klären'],
        ['Für wen war es gedacht?', 'Zielgruppe und Wirkung einschätzen'],
        ['Was sagen andere Quellen?', 'Angaben durch Vergleich überprüfen'],
      ],
      'Die Länge des Textes als Beweis für seine Echtheit nehmen',
      'Keine einzelne Frage reicht. Zusammen ergeben sie eine Prüfung.',
    ),
  ],
  [
    'verbreitung',
    'Desinformation',
    'Manipulierte Inhalte verbreiten sich besonders schnell, wenn sie Gefühle wecken. Wer prüft, bevor er teilt, bremst sie.',
    cause(
      'Verbinde jedes Verhalten mit seiner Folge.',
      [
        ['Eine Meldung wird ungeprüft weitergeleitet', 'Ein Gerücht erreicht sehr viele Menschen'],
        ['Jemand sucht die Originalquelle', 'Eine Verfälschung fällt auf'],
        ['Ein Bild wird rückwärts gesucht', 'Ursprung und Alter werden sichtbar'],
        ['Eine Plattform markiert falsche Angaben', 'Nutzer werden vor Fehlern gewarnt'],
      ],
      'Jede und jeder kann dazu beitragen, Manipulation zu stoppen.',
    ),
  ],
  [
    'etappen',
    'Geschichtsfälschung',
    'Fälschungen und Lügen begleiten die Geschichte seit Jahrhunderten. Ihre Aufdeckung braucht oft lange.',
    timeline({
      mode: 'place',
      question: 'Lege diese Ereignisse auf den Zeitstrahl.',
      axis: { min: 1400, max: 2000, tickStep: 100 },
      events: [
        { label: 'Valla entlarvt die Schenkung', year: 1440, tolerance: 15 },
        { label: '„Protokolle“ erscheinen in Russland', year: 1903, tolerance: 4 },
        { label: 'Hindenburg spricht vom Dolchstoß', year: 1919, tolerance: 1 },
        { label: 'Graves deckt das Plagiat auf', year: 1921, tolerance: 1 },
      ],
      solution: '1440, 1903, 1919, 1921',
      explanation: 'Die Aufdeckung erfolgte teils sehr schnell, teils erst nach Jahrhunderten. Lügen wirken trotzdem weiter.',
    }),
  ],
  [
    'wort',
    'Quellenkritik',
    'Historiker prüfen Dokumente systematisch, bevor sie ihnen vertrauen. Dafür gibt es ein eigenes Wort.',
    write(
      'Wie heißt die methodische Prüfung, ob eine Quelle echt ist und was sie aussagen kann?',
      ['Quellenkritik', 'die Quellenkritik', 'Quellenprüfung'],
      'Die Quellenkritik prüft Echtheit, Entstehung und Aussagekraft.',
    ),
  ],
])

export const GESCHICHTE_ERG_GEGENWART_TEIL1: GeschichteErgTopic[] = [
  { id: 'ge-erg-usa-europa', title: 'USA und Europa: Werte, Einfluss, Kritik', level: 'hs', generate: USA_EUROPA },
  { id: 'ge-erg-konflikt-heute', title: 'Einen heutigen Konflikt untersuchen', level: 'hs', generate: KONFLIKT },
  { id: 'ge-erg-geschichtskultur', title: 'Geschichtskultur zur Zeitgeschichte', level: 'gym', generate: KULTUR },
  { id: 'ge-erg-persoenlichkeit', title: 'Held oder Tyrann? Persönlichkeiten beurteilen', level: 'rs', generate: PERSOENLICHKEIT },
  { id: 'ge-erg-manipulation', title: 'Fälschung und Manipulation von Geschichte', level: 'rs', generate: MANIPULATION },
]


