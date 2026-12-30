/**
 * Ergänzung „Weltkriege und Diktaturen“, Teil 2: NS-Propaganda, NS-Mythen, Kriegsverbrechen, Strafprozesse.
 * Sachlich, keine Spielelemente, keine Opferzahlen-Rechnungen, Propaganda nur eingeordnet.
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-weltkriege.md.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import {
  cause, classify, ergTopic, example, match, mc, multi, sort, source, timeline, wiki, word,
} from './geschichteErgWeltkriegeHelpers'

// ---------------------------------------------------------------------------
// Propaganda im NS-Staat durchschauen (hs)
// ---------------------------------------------------------------------------
const PROPAGANDA = ergTopic('propaganda', 'Propaganda im NS-Staat durchschauen', 'hs', 'Nationalsozialistische Propaganda', [
  [
    'ministerium',
    'Im März 1933 schuf die neue Regierung ein Ministerium für „Volksaufklärung und Propaganda“. Es lenkte Zeitungen, Radio und Film.',
    word(
      'Wer leitete ab 1933 das Ministerium für Propaganda im NS-Staat? (Nachname genügt)',
      ['Goebbels', 'Joseph Goebbels', 'Göbbels'],
      'Joseph Goebbels steuerte als Minister Presse, Rundfunk und Film.',
    ),
    wiki('Reichsministerium für Volksaufklärung und Propaganda'),
  ],
  [
    'begriff',
    'Das Wort geht auf eine Einrichtung der katholischen Kirche zur Verbreitung des Glaubens zurück. Heute meint man damit meist politische Werbung, besonders in Diktaturen und Kriegen.',
    mc(
      'Was ist Propaganda?',
      'Gezielte Beeinflussung, die nur eine Sicht zulässt',
      ['Ein Gespräch, in dem alle Meinungen zählen', 'Ein Bericht, der alle Seiten genau prüft', 'Eine geheime Liste nur für Gerichte'],
      'Propaganda wirbt für ein Ziel, lässt andere Sichten weg und arbeitet stark mit Gefühlen.',
    ),
  ],
  [
    'mittel',
    'Die Nationalsozialisten nutzten die modernen Medien ihrer Zeit. Viele Wohnungen erhielten ein billiges Radiogerät.',
    match(
      'Ordne jedem Mittel die Aufgabe zu, die es in der NS-Propaganda hatte.',
      [
        ['Volksempfänger', 'Reden in die Wohnzimmer bringen'],
        ['Wochenschau im Kino', 'Ausgewählte Bilder vom Zeitgeschehen zeigen'],
        ['Parteitag in Nürnberg', 'Einigkeit und Macht als Schauspiel vorführen'],
        ['Plakate auf der Straße', 'Kurze Parolen für alle Vorbeigehenden'],
      ],
      'Freie Abstimmung über die Regierung',
      'Radio, Kino, Aufmärsche und Plakate sollten die Menschen überall erreichen.',
    ),
  ],
  [
    'olympia',
    'Im August 1936 fanden die Olympischen Spiele in Berlin statt. Viele Gäste und Journalisten aus aller Welt kamen.',
    mc(
      'Welches Bild wollte die NS-Führung mit den Olympischen Spielen 1936 vor allem vermitteln?',
      'Ein friedliches, weltoffenes und starkes Deutschland',
      ['Ein Land, das offen zum Krieg aufruft', 'Ein armes Land, das Hilfe aus dem Ausland braucht', 'Ein Land, in dem alle frei Kritik üben dürfen'],
      'Deutschland sollte als friedlich und gastfreundlich wirken. Verfolgung und Aufrüstung sollten nicht auffallen.',
    ),
    wiki('Olympische Sommerspiele 1936'),
  ],
  [
    'schilder',
    'Die NS-Führung wollte die Spiele für ihre Werbung nutzen. Vorher gab es in mehreren Ländern Streit, ob man überhaupt teilnehmen sollte.',
    cause(
      'Ordne jeder Ursache ihre Wirkung zu.',
      [
        ['Ausländische Gäste sollen nichts Abstoßendes sehen', 'Hetzschilder verschwinden vorübergehend'],
        ['Die Spiele sollen als Erfolg wirken', 'Sportstätten werden groß und prachtvoll gebaut'],
        ['Im Ausland fordern Kritiker einen Boykott', 'Eine Fechterin mit jüdischem Vater darf für Deutschland starten'],
        ['Filmkameras begleiten die Wettkämpfe', 'Die Bilder wirken noch lange weiter'],
      ],
      'Die Spiele waren Sportfest und Werbebühne zugleich. Nach den Spielen ging die Verfolgung weiter.',
    ),
    ['USHMM: The Nazi Olympics Berlin 1936', 'https://encyclopedia.ushmm.org/content/en/article/the-nazi-olympics-berlin-1936'],
  ],
  [
    'filme',
    'Leni Riefenstahl drehte große Filme für das Regime. Kamerawinkel, Musik und Schnitt verstärkten die Wirkung.',
    classify(
      'Gehört die Gestaltung zum Verherrlichen oder zum Herabsetzen?',
      ['Verherrlichung der eigenen Seite', 'Herabsetzung von Menschen'],
      [
        ['Der „Führer“ wird von unten gefilmt und wirkt riesig', 0],
        ['Endlose Reihen marschieren im Gleichschritt', 0],
        ['Eine Gruppe wird mit Ungeziefer gleichgesetzt', 1],
        ['Menschen werden gezielt hässlich und bedrohlich gezeigt', 1],
      ],
      'Kamerawinkel und Massenbilder überhöhen. Vergleiche und Verzerrungen entwürdigen. Beides ist Propaganda.',
    ),
  ],
  [
    'antisemitismus',
    'Die Nationalsozialisten verbreiteten Hass gegen Juden mit Filmen, Zeitungen und Plakaten. Damit bereiteten sie Verfolgung vor.',
    mc(
      'Wie half die antisemitische Propaganda, die Verfolgung vorzubereiten?',
      'Sie stellte Juden immer wieder als Feinde dar',
      ['Sie berichtete sachlich über den Alltag jüdischer Familien', 'Sie wurde nur in Geheimakten der Regierung gesammelt', 'Sie forderte, alle Menschen gleich zu behandeln'],
      'Wer Menschen immer wieder als Feinde darstellt, senkt die Hemmung, sie zu verfolgen.',
    ),
  ],
  [
    'krieg',
    'Nach schweren Niederlagen rief Goebbels im Februar 1943 in Berlin zum „totalen Krieg“ auf. Das Radio übertrug die Rede.',
    source({
      mode: 'evidence',
      question: 'Erfundener Bericht über eine Kundgebung: Tippe die Stellen an, die zeigen, dass die Begeisterung geplant war.',
      statement: 'Der Jubel war vorbereitet.',
      source: example('Bericht eines Zuschauers', 1943),
      segments: [
        { text: 'Die Halle war bis auf den letzten Platz gefüllt.' },
        { text: 'Die Plätze waren nur an ausgewählte Leute vergeben worden.', evidence: true },
        { text: 'Eine Gruppe hatte vorher geübt, wann sie jubeln sollte.', evidence: true },
        { text: 'Die Rede dauerte lange.' },
      ],
      solution: 'Auswahl der Zuhörer und eingeübter Jubel',
      explanation: 'Ausgewählte Zuhörer und eingeübter Jubel zeigen: Die Begeisterung war gelenkt. Auch bei der Rede von 1943 war das Publikum ausgesucht.',
    }),
    wiki('Sportpalastrede'),
  ],
  [
    'plakatanalyse',
    'Ein Plakat wirkt in Sekunden. Wer es analysiert, fragt nach Absender, Ziel und Mitteln.',
    sort(
      'Ordne die Schritte, mit denen du ein Propagandaplakat untersuchst (erster Schritt zuerst).',
      [
        'Beschreiben, was auf dem Plakat zu sehen und zu lesen ist',
        'Untersuchen, wie Farben, Größen und Wörter wirken',
        'Deuten, was der Absender mit dieser Wirkung erreichen will',
        'Zu dieser Absicht selbst begründet Stellung nehmen',
      ],
      'Erst beschreiben, dann untersuchen, deuten und zuletzt urteilen.',
    ),
    wiki('Plakat'),
  ],
  [
    'parolen',
    'Propaganda arbeitet mit Wiederholung und kurzen Sätzen. Die Botschaft soll hängen bleiben.',
    source({
      mode: 'text',
      question: 'Erfundenes Werbeblatt: Welche Sätze arbeiten mit Gefühlen, welche mit nachprüfbaren Angaben?',
      source: example('Erfundenes Werbeblatt eines Regimes', 1936),
      categories: ['Gefühl ansprechen', 'Nachprüfbare Angabe'],
      segments: [
        { text: 'Nur gemeinsam sind wir groß und unbesiegbar!', category: 'Gefühl ansprechen' },
        { text: 'Am Sonntag beginnt die Feier um zehn Uhr.', category: 'Nachprüfbare Angabe' },
        { text: 'Dein Herz muss jetzt für die Heimat schlagen!', category: 'Gefühl ansprechen' },
        { text: 'Die Halle liegt am Marktplatz.', category: 'Nachprüfbare Angabe' },
        { text: 'Herzlich willkommen.' },
      ],
      solution: 'Gefühl: Sätze 1 und 3; Angabe: Sätze 2 und 4',
      explanation: 'Große Worte sprechen Stolz und Zugehörigkeit an. Uhrzeit und Ort kann man prüfen.',
    }),
  ],
  [
    'zensur',
    'Im NS-Staat durfte nur als Redakteur arbeiten, wer in eine amtliche Berufsliste eingetragen war. Auch für Bücher und Filme gab es staatliche Stellen.',
    mc(
      'Was bedeutet Zensur?',
      'Staatliche Kontrolle, was veröffentlicht werden darf',
      ['Freie Wahl der Nachrichten durch jeden Leser', 'Ein Preis für die beste Zeitung des Jahres', 'Die Pflicht, jeden Tag ein Buch zu lesen'],
      'Zensur unterdrückt Meinungen und Informationen, die der Führung nicht passen.',
    ),
  ],
  [
    'zeitstrahl',
    'Propaganda begleitete die NS-Herrschaft von Anfang bis Ende. Einzelne Ereignisse zeigen das besonders deutlich.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1930, max: 1945, step: 1, tickStep: 5 },
      events: [
        { label: 'Propagandaministerium entsteht', year: 1933, tolerance: 1 },
        { label: 'Olympische Spiele in Berlin', year: 1936, tolerance: 1 },
        { label: 'Beginn des Zweiten Weltkriegs', year: 1939, tolerance: 0 },
        { label: 'Aufruf zum „totalen Krieg“', year: 1943, tolerance: 1 },
      ],
      solution: '1933 Ministerium, 1936 Olympia, 1939 Kriegsbeginn, 1943 „totaler Krieg“',
      explanation: 'Das Ministerium entstand 1933, Olympia war 1936, der Krieg begann 1939, die Rede fiel 1943.',
    }),
  ],
  [
    'gegenwehr',
    'Zeitungen, Radio und Kino waren im NS-Staat gelenkt. Wer sich anders informieren oder offen zweifeln wollte, ging ein Risiko ein.',
    multi(
      'Was half Menschen damals, sich gegen Propaganda ein eigenes Bild zu machen? Wähle zwei.',
      ['Ausländische Nachrichten heimlich hören', 'Meldungen mit eigenen Erlebnissen vergleichen'],
      ['Jede Parole laut nachsprechen', 'Nur noch die Wochenschau ansehen', 'Fragen vermeiden, um nicht nachzudenken'],
      'Vergleichen und andere Informationen suchen schützt vor einseitiger Beeinflussung. Damals war das gefährlich.',
    ),
  ],
  [
    'heute',
    'Werbende Bilder und Parolen gibt es auch heute. Die Fragen, mit denen man sie prüft, bleiben ähnlich.',
    match(
      'Ordne jeder Prüffrage zu, was man damit herausfindet.',
      [
        ['Wer hat das veröffentlicht?', 'Die Quelle und ihr Interesse'],
        ['Was wird weggelassen?', 'Die einseitige Auswahl'],
        ['Welches Gefühl soll entstehen?', 'Die beabsichtigte Wirkung'],
        ['Gibt es Belege dafür?', 'Ob eine Behauptung stimmt'],
      ],
      'Wie teuer das Papier war',
      'Absender, Auslassungen, Gefühle und Belege entlarven Propaganda.',
    ),
    wiki('Medienkompetenz'),
  ],
  [
    'ausschluss',
    'Propaganda zeichnete ein Bild der „Volksgemeinschaft“, in der alle zusammenstehen. Wer nicht dazugehören sollte, wurde ausgegrenzt.',
    classify(
      'Erfundene Beispiele: Wen zeigt die Werbung als Teil der Gemeinschaft, wen schließt sie aus?',
      ['Als Teil der Gemeinschaft gezeigt', 'Ausgegrenzt'],
      [
        ['Die blonde Familie beim gemeinsamen Essen', 0],
        ['Der fleißige Arbeiter mit dem Hammer', 0],
        ['Jüdische Nachbarn, als Feinde dargestellt', 1],
        ['Menschen mit Behinderung, als „Last“ bezeichnet', 1],
      ],
      'Das scheinbar freundliche Bild hatte eine harte Rückseite: Viele Menschen wurden ausgeschlossen.',
    ),
    wiki('Volksgemeinschaft'),
  ],
])

// ---------------------------------------------------------------------------
// Mythen und Lügen über den Nationalsozialismus widerlegen (gym)
// ---------------------------------------------------------------------------
const AUTOBAHN = wiki('Reichsautobahn')

const NS_MYTHEN = ergTopic('ns-mythen', 'Mythen und Lügen über den Nationalsozialismus widerlegen', 'gym', 'Wirtschaft im Nationalsozialismus', [
  [
    'planung',
    'Die NS-Propaganda stellte den Straßenbau als persönliches Werk des „Führers“ dar. Solche Behauptungen prüft man, indem man Jahreszahlen und Vorgeschichte untersucht.',
    mc(
      'Behauptung: „Hitler hat die Autobahn erfunden.“ Welche Tatsache widerlegt sie direkt?',
      'Pläne und eine erste Autobahn gab es schon vor 1933',
      ['Das geplante Netz wurde bis 1945 nicht fertig', 'Beim Bau wurden viele Arbeitslose eingesetzt', 'Die neuen Strecken wurden groß in der Propaganda gefeiert'],
      'Vereine wie die HaFraBa planten vor 1933. Die Strecke Köln–Bonn war 1932 fertig. Die Nationalsozialisten übernahmen Ideen und inszenierten sie.',
    ),
    AUTOBAHN,
  ],
  [
    'jobwunder',
    'Mythen über den Aufschwung prüft man mit Zahlen, mit der Vorgeschichte und mit der Frage nach dem Zweck. 1932 waren in Deutschland Millionen Menschen arbeitslos.',
    cause(
      'Ordne jeder Behauptung das passende Gegenargument zu.',
      [
        ['„Die Autobahn beseitigte die Arbeitslosigkeit.“', 'Direkt beschäftigt war nur ein kleiner Teil der Arbeitslosen'],
        ['„Der Aufschwung kam allein durch Hitler.“', 'Erste Erholungszeichen und Programme gab es schon vor 1933'],
        ['„Der Aufschwung diente nur dem Frieden.“', 'Viel Geld floss in die Aufrüstung'],
        ['„Frauen wurden durch das Regime befreit.“', 'Sie wurden aus Berufen und Ämtern zurückgedrängt'],
      ],
      'Ein Mythos vereinfacht. Zahlen, Vorgeschichte und Zweck zeigen ein anderes Bild.',
    ),
    AUTOBAHN,
  ],
  [
    'statistik',
    'Nach 1933 sank die gemeldete Arbeitslosigkeit stark. Doch Zahlen hängen davon ab, wen man zählt.',
    multi(
      'Welche zwei Maßnahmen ließen die Arbeitslosenzahlen auch ohne echte neue Stellen sinken oder verschönerten sie?',
      ['Verheiratete Frauen wurden aus dem Arbeitsmarkt gedrängt', 'Junge Männer mussten Arbeitsdienst und Wehrdienst leisten'],
      ['Alle Betriebe zahlten freiwillig doppelten Lohn', 'Die Arbeitszeit wurde auf zwei Stunden täglich gesenkt', 'Jeder durfte frei den Beruf und die Arbeit wählen'],
      'Wer zu Hause blieb oder Dienst leistete, erschien nicht mehr als arbeitslos. Das beschönigte die Statistik.',
    ),
  ],
  [
    'ruestung',
    'Ein großer Teil des Aufschwungs hing mit der Aufrüstung zusammen. Sie wurde auf Kredit finanziert.',
    word(
      'Wie heißen die Wechsel, mit denen das Regime ab 1933 heimlich Rüstung finanzierte? (Mefo-…)',
      ['Mefo-Wechsel', 'Mefo Wechsel', 'Mefowechsel'],
      'Die Mefo-Wechsel verschleierten die Schulden für die Rüstung.',
    ),
    wiki('Mefo-Wechsel'),
  ],
  [
    'kriminalitaet',
    'Ob es sicher war, hängt auch davon ab, für wen und vor wem. Außerdem muss man fragen, was Zeitungen damals berichten durften.',
    mc(
      'Behauptung: „Damals konnte man nachts die Haustür offen lassen, es gab keine Verbrechen.“ Welcher Einwand trifft zu?',
      'Der Staat selbst beging Verbrechen, und die gelenkte Presse schwieg',
      ['Damals gab es noch keine Gesetze gegen Diebstahl', 'Die Polizei wurde 1933 vollständig abgeschafft', 'Die Zeitungen durften jedes Verbrechen des Staates frei melden'],
      'Verfolgung, Raub und Mord durch Staat und Partei waren Verbrechen. Berichte darüber fehlten, weil die Presse gelenkt war.',
    ),
  ],
  [
    'rechtsstaat',
    'Ein Rechtsstaat bindet auch die Regierung an Gesetze und unabhängige Gerichte. Die Diktatur hob diesen Schutz auf.',
    classify(
      'Schutz durch einen Rechtsstaat oder Willkür der Diktatur?',
      ['Rechtsstaat', 'Willkür der NS-Diktatur'],
      [
        ['Ein Richter prüft, ob eine Haft rechtmäßig ist', 0],
        ['Beschuldigte dürfen sich mit Anwalt verteidigen', 0],
        ['Die Gestapo verhaftet ohne richterliche Prüfung', 1],
        ['Menschen kommen in „Schutzhaft“ ins Lager', 1],
      ],
      '„Schutzhaft“ klang harmlos, bedeutete aber Haft ohne Urteil. Das zeigt: Ordnung ist nicht gleich Sicherheit.',
    ),
  ],
  [
    'frauen',
    'Die NS-Ideologie sah Frauen vor allem als Mütter. Später brauchte die Kriegswirtschaft ihre Arbeitskraft doch.',
    sort(
      'Ordne die Entwicklung (ältestes zuerst).',
      [
        'Frauen dürfen in Deutschland erstmals den Reichstag mitwählen',
        'Ehestandsdarlehen für Frauen, die ihre Arbeit aufgeben',
        'Das Mutterkreuz wird eingeführt',
        'Frauen werden zunehmend für die Kriegsarbeit gebraucht',
      ],
      'Wahlrecht 1919, Ehestandsdarlehen ab 1933, Mutterkreuz ab 1938, dann verstärkter Arbeitseinsatz im Krieg.',
    ),
    wiki('Frauen im Nationalsozialismus'),
  ],
  [
    'quelle-foto',
    '1933 begann Hitler den Autobahnbau bei Frankfurt am Main mit einem Spatenstich. Bei Pressefotos fragt man, wer sie gemacht und verbreitet hat und wozu.',
    source({
      mode: 'evidence',
      question: 'Erfundene Bildbeschreibung: Tippe die Hinweise an, dass die Aufnahme inszeniert war.',
      statement: 'Das Foto wurde für Werbezwecke gestellt.',
      source: example('Beschreibung eines Pressefotos', 1933),
      segments: [
        { text: 'Hitler hält einen Spaten.' },
        { text: 'Die Kameraleute standen schon vorher in Reihe bereit.', evidence: true },
        { text: 'Das Bild wurde in Zeitungen im ganzen Reich gedruckt, mit dem Titel „Arbeit beginnt“.', evidence: true },
        { text: 'Der Himmel war bewölkt.' },
      ],
      solution: 'Bereitstehende Kameras und die gezielte Verbreitung mit Parole',
      explanation: 'Geplante Kameras und eine gesetzte Überschrift zeigen, dass das Bild eine Botschaft transportieren sollte.',
    }),
  ],
  [
    'reden',
    'Reden sind Quellen für Absichten und Selbstdarstellung, nicht für die Wahrheit ihrer Aussagen. Man fragt: Wer spricht zu wem und wozu?',
    source({
      mode: 'text',
      question: 'Erfundener Redeauszug: Welche Sätze sind Behauptungen über Erfolge, welche Feindbilder?',
      source: example('Redeauszug eines Funktionärs', 1937),
      categories: ['Erfolgsbehauptung', 'Feindbild'],
      context: 'Erfundene Propaganda-Rede, als Beispiel zum Durchschauen.',
      segments: [
        { text: 'Noch nie ging es unserem Volk so gut wie heute.', category: 'Erfolgsbehauptung' },
        { text: 'Nur wir haben allen Arbeit gegeben.', category: 'Erfolgsbehauptung' },
        { text: 'Unsere Gegner im Ausland wollen uns alles wieder nehmen.', category: 'Feindbild' },
        { text: 'Wer zweifelt, dient dem Feind.', category: 'Feindbild' },
        { text: 'Liebe Anwesende!' },
      ],
      solution: 'Erfolg: Sätze 1 und 2; Feindbild: Sätze 3 und 4',
      explanation: 'Die Rede lobt das Regime ohne Belege und stellt Zweifler als Feinde dar. Beides ist typisch für Propaganda.',
    }),
  ],
  [
    'mythen-mittel',
    'Mythen halten sich, weil sie einfach klingen und oft wiederholt werden. Man widerlegt sie mit Belegen.',
    match(
      'Ordne jeder Behauptung den passenden Prüfschritt zu.',
      [
        ['„Alle hatten Arbeit“', 'Zahlen prüfen und fragen, wer nicht mitgezählt wurde'],
        ['„Hitler erfand die Autobahn“', 'Nach Planungen und Bauten vor 1933 suchen'],
        ['„Es war sicher auf den Straßen“', 'Nach Verbrechen des Staates und gelenkter Presse fragen'],
        ['„Frauen wurden geehrt und gefördert“', 'Das Rollenbild und Grenzen im Beruf untersuchen'],
      ],
      'Zählen, wie oft der Satz wiederholt wird',
      'Jeder Mythos braucht eine gezielte Gegenfrage und Belege.',
    ),
  ],
  [
    'extremismus',
    'Sätze über angeblich „gute Seiten“ der NS-Zeit tauchen auch heute in Gesprächen und im Internet auf. Deshalb lohnt es, nach Absender und Absicht zu fragen.',
    mc(
      'Warum werden Mythen über „gute Seiten“ der NS-Zeit auch heute verbreitet?',
      'Sie sollen die Diktatur verharmlosen und sie attraktiv machen',
      ['Sie sollen vor allem Reisende nach Deutschland locken', 'Sie sollen vor allem das Interesse an alten Autos wecken', 'Sie sollen Schülern das Lernen von Jahreszahlen erleichtern'],
      'Wer die Diktatur beschönigt, wirbt indirekt für ihre Ideen. Belege entkräften das.',
    ),
    wiki('Geschichtsrevisionismus'),
  ],
  [
    'vorwurf-tatsache',
    'Werbung eines Regimes ist noch kein Beleg dafür, wie es wirklich war. Für jede Aussage braucht man Quellen, die man überprüfen kann.',
    classify(
      'Ist die Aussage eine gesicherte Tatsache oder ein Mythos?',
      ['Gesicherte Tatsache', 'Mythos'],
      [
        ['Der Autobahnbau wurde als Werbung inszeniert', 0],
        ['Aufrüstung ging mit neuen Schulden einher', 0],
        ['Ohne Hitler hätte es nie Autobahnen gegeben', 1],
        ['Die Diktatur hat allen Menschen Sicherheit gebracht', 1],
      ],
      'Inszenierung und Schulden sind belegt. Die anderen Sätze verschweigen Vorgeschichte, Verfolgung und Krieg.',
    ),
  ],
  [
    'leitfragen',
    'Wer einen Mythos prüft, arbeitet Schritt für Schritt. Am Ende steht ein begründetes Urteil.',
    sort(
      'Ordne die Schritte beim Prüfen eines Mythos (erster Schritt zuerst).',
      ['Die Behauptung genau notieren', 'Belege und Zahlen suchen', 'Die Herkunft der Belege prüfen', 'Ein begründetes Urteil formulieren'],
      'Erst klären, dann suchen und prüfen, dann urteilen.',
    ),
    wiki('Quellenkritik'),
  ],
  [
    'kdf',
    'Eine Organisation der Deutschen Arbeitsfront bot günstige Reisen, Ausflüge und Freizeit an. Die Angebote richteten sich an die sogenannte Volksgemeinschaft.',
    word(
      'Wie hieß die NS-Organisation, die mit Ausflügen und Reisen um Zustimmung warb? (Abkürzung oder Name)',
      ['Kraft durch Freude', 'KdF'],
      '„Kraft durch Freude“ sollte Zustimmung zum Regime schaffen.',
    ),
    wiki('Kraft durch Freude'),
  ],
  [
    'aufschwung-jahre',
    'Die Weltwirtschaftskrise trieb die Arbeitslosigkeit ab 1929 stark nach oben. Die Erholung der Wirtschaft begann schon um den Jahreswechsel 1932/33.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse rund um Wirtschaft und Aufrüstung auf den Zeitstrahl.',
      axis: { min: 1925, max: 1940, step: 1, tickStep: 5 },
      events: [
        { label: 'Beginn der Weltwirtschaftskrise', year: 1929, tolerance: 0 },
        { label: 'Machtübernahme Hitlers', year: 1933, tolerance: 1 },
        { label: 'Wehrpflicht wird wieder eingeführt', year: 1935, tolerance: 0 },
        { label: 'Vierjahresplan zur Kriegsrüstung', year: 1936, tolerance: 0 },
      ],
      solution: '1929 Krise, 1933 Machtübernahme, 1935 Wehrpflicht, 1936 Vierjahresplan',
      explanation: 'Die Krise begann 1929, Hitler kam 1933 an die Macht. Wehrpflicht (1935) und Vierjahresplan (1936) zeigen die Ausrichtung auf den Krieg.',
    }),
    wiki('Vierjahresplan'),
  ],
])

// ---------------------------------------------------------------------------
// Kriegsverbrechen 1939 bis 1945 (hs)
// ---------------------------------------------------------------------------
const KRIEGSVERBRECHEN = ergTopic('kriegsverbrechen', 'Kriegsverbrechen 1939 bis 1945', 'hs', 'Kriegsverbrechen der Wehrmacht', [
  [
    'begriff',
    'Auch im Krieg gibt es Regeln, etwa die Haager Landkriegsordnung und die Genfer Abkommen. Sie schützen Gefangene und die Bevölkerung.',
    mc(
      'Was ist ein Kriegsverbrechen?',
      'Ein schwerer Verstoß gegen die Regeln des Krieges',
      ['Jede Niederlage in einer Schlacht', 'Jeder Angriff einer Armee auf eine andere', 'Jede Zerstörung eines feindlichen Panzers'],
      'Kampf zwischen Soldaten ist nicht automatisch ein Verbrechen. Die Regeln schützen aber Verwundete, Gefangene und Zivilisten.',
    ),
    wiki('Kriegsverbrechen'),
  ],
  [
    'kommissarbefehl',
    'Kurz vor dem Angriff auf die Sowjetunion im Juni 1941 gab die Wehrmachtführung eine Anweisung heraus. Sie verstieß gegen das Kriegsrecht.',
    word(
      'Wie heißt der Befehl von 1941, gefangene politische Offiziere der Roten Armee zu erschießen? Ein Wort.',
      ['Kommissarbefehl', 'der Kommissarbefehl'],
      'Der Kommissarbefehl ordnete die Tötung der politischen Kommissare an. Er war ein klares Verbrechen.',
    ),
    wiki('Kommissarbefehl'),
  ],
  [
    'kriegsgefangene',
    'Millionen sowjetische Soldaten gerieten in deutsche Gefangenschaft. Sehr viele von ihnen starben.',
    mc(
      'Wozu verpflichtet das Kriegsrecht einen Staat, der gegnerische Soldaten gefangen nimmt?',
      'Er muss sie menschlich behandeln und ausreichend versorgen',
      ['Er muss sie nur versorgen, solange sie für ihn arbeiten', 'Er muss nur gefangene Offiziere schützen', 'Er darf selbst entscheiden, ob er sie ernährt'],
      'Deutschland brach diese Pflicht gegenüber den sowjetischen Gefangenen: Millionen starben durch Hunger, Kälte, Krankheiten und Gewalt.',
    ),
    wiki('Sowjetische Kriegsgefangene'),
  ],
  [
    'zwangsarbeit',
    'Deutschland fehlten im Krieg Arbeitskräfte. Menschen aus besetzten Ländern, Gefangene und Lagerhäftlinge wurden zur Arbeit gezwungen.',
    multi(
      'Woran erkennt man Zwangsarbeit? Wähle zwei.',
      ['Menschen wurden verschleppt und durften nicht gehen', 'Sie arbeiteten unter Bewachung, oft ohne gerechten Lohn'],
      ['Jeder konnte den Arbeitsplatz frei wählen und kündigen', 'Alle erhielten denselben Lohn wie Deutsche', 'Die Arbeit war freiwillig in der Freizeit'],
      'Zwang, Bewachung und fehlende Freiheit kennzeichnen Zwangsarbeit.',
    ),
    wiki('Zwangsarbeit in der Zeit des Nationalsozialismus'),
  ],
  [
    'ost',
    'Menschen aus der Sowjetunion und Polen wurden besonders schlecht behandelt. Sie mussten Abzeichen an der Kleidung tragen.',
    word(
      'Wie nannte das Regime Zwangsarbeiter aus der Sowjetunion, die ein Abzeichen „OST“ tragen mussten? (ein Wort)',
      ['Ostarbeiter', 'Ostarbeiterinnen'],
      'Sie wurden „Ostarbeiter“ genannt und waren besonders rechtlos.',
    ),
    wiki('Ostarbeiter'),
  ],
  [
    'orte',
    'Deutsche Luftangriffe und Besatzungsverbrechen trafen viele Städte und Dörfer. Manche Namen stehen bis heute für dieses Leid.',
    match(
      'Ordne jedem Ort das passende Ereignis zu.',
      [
        ['Wieluń', 'Deutscher Luftangriff auf eine polnische Kleinstadt am ersten Kriegstag'],
        ['Lidice', 'Deutsche Vergeltung: Dorf in Böhmen 1942 zerstört'],
        ['Oradour', 'Massaker deutscher Truppen in Frankreich 1944'],
        ['Leningrad', 'Mehr als zwei Jahre Blockade mit Hungertod vieler Einwohner'],
      ],
      'Friedliche Konferenz ohne Folgen',
      'Die Orte stehen für Verbrechen an Zivilisten. Heute erinnern Gedenkstätten an die Toten.',
    ),
  ],
  [
    'bomben',
    'Im Zweiten Weltkrieg wurden viele Städte aus der Luft bombardiert. Deutsche Angriffe trafen früh Städte in anderen Ländern, später zerstörten alliierte Bomber viele deutsche Städte.',
    timeline({
      mode: 'place',
      question: 'Lege die Luftangriffe auf den Zeitstrahl.',
      axis: { min: 1938, max: 1946, step: 1, tickStep: 2 },
      events: [
        { label: 'Angriff auf Warschau', year: 1939, tolerance: 0 },
        { label: 'Coventry wird bombardiert', year: 1940, tolerance: 0 },
        { label: 'Hamburg wird schwer getroffen', year: 1943, tolerance: 1 },
        { label: 'Dresden wird zerstört', year: 1945, tolerance: 0 },
      ],
      solution: '1939 Warschau, 1940 Coventry, 1943 Hamburg, 1945 Dresden',
      explanation: 'Warschau 1939, Coventry 1940, Hamburg 1943 und Dresden 1945 stehen für den Luftkrieg gegen Städte.',
    }),
    wiki('Luftkrieg im Zweiten Weltkrieg'),
  ],
  [
    'katyn',
    'Auch andere Staaten begingen im Krieg Verbrechen. Sie müssen benannt werden, ohne die deutschen Verbrechen zu verkleinern.',
    mc(
      'In Katyn wurden 1940 tausende polnische Offiziere erschossen. Wer war verantwortlich?',
      'Die sowjetische Geheimpolizei NKWD',
      ['Die Polizei der polnischen Regierung', 'Einheiten der Armee des Deutschen Reiches', 'Partisanen ohne jeden staatlichen Befehl'],
      'Der NKWD erschoss die Gefangenen. Die Sowjetunion leugnete das jahrzehntelang und gestand es erst 1990 ein.',
    ),
    wiki('Massaker von Katyn'),
  ],
  [
    'recht-unrecht',
    'Nicht jede Gewalt im Krieg ist erlaubt. Die Frage ist, gegen wen sie sich richtet und ob sie militärisch notwendig ist.',
    classify(
      'Erlaubter Kampf oder Verbrechen?',
      ['Kampf zwischen Soldaten', 'Kriegsverbrechen'],
      [
        ['Gefecht zwischen zwei bewaffneten Einheiten', 0],
        ['Gefangennahme eines gegnerischen Soldaten', 0],
        ['Erschießen von Gefangenen, die sich ergeben haben', 1],
        ['Verschleppung von Dorfbewohnern zur Zwangsarbeit', 1],
      ],
      'Wer sich ergeben hat oder nicht kämpft, muss geschützt werden. Gewalt gegen ihn ist ein Verbrechen.',
    ),
  ],
  [
    'befehlskette',
    'Verbrechen entstehen oft in einer Kette. Befehle, Organisation und viele Beteiligte wirken zusammen.',
    cause(
      'Ordne jedem Teil der Kette seine Folge zu.',
      [
        ['Die Führung stellt Gegner als wertlos dar', 'Soldaten halten Gewalt eher für erlaubt'],
        ['Ein Befehl verlangt Erschießungen', 'Gefangene werden getötet'],
        ['Die Versorgung von Gefangenen wird gekürzt', 'Hunger und Krankheiten breiten sich aus'],
        ['Die Wirtschaft braucht Arbeitskräfte', 'Menschen werden aus besetzten Ländern verschleppt'],
      ],
      'Verbrechen waren nicht nur einzelne Taten. Befehle, Ideologie und Wirtschaft griffen ineinander.',
    ),
  ],
  [
    'quelle-befehl',
    'Ein Befehl ist eine Quelle aus der Zeit. Er zeigt, was Vorgesetzte wollten, nicht immer, was jeder tat.',
    source({
      mode: 'evidence',
      question: 'Erfundener Tagesbefehl: Tippe die Stelle an, die gegen das Kriegsrecht verstößt.',
      statement: 'Der Befehl verlangt die Tötung Wehrloser.',
      source: example('Erfundener Tagesbefehl', 1941),
      context: 'Erfundenes Beispiel zur Quellenarbeit.',
      segments: [
        { text: 'Die Kompanie erreicht morgen den Fluss.' },
        { text: 'Gefangene, die nicht arbeitsfähig sind, sind zu erschießen.', evidence: true },
        { text: 'Die Verpflegung wird am Abend ausgegeben.' },
      ],
      solution: '„Gefangene, die nicht arbeitsfähig sind, sind zu erschießen.“',
      explanation: 'Gefangene stehen unter Schutz. Sie zu töten ist ein Kriegsverbrechen, auch auf Befehl.',
    }),
  ],
  [
    'perspektiven',
    'Ein Ereignis kann verschieden beschrieben werden. Wer spricht, prägt die Wörter.',
    source({
      mode: 'text',
      question: 'Erfundene Sätze über Zwangsarbeit: Welche nennen den Zwang offen, welche verschleiern ihn?',
      source: example('Über Zwangsarbeit', 2024),
      categories: ['Nennt Zwang offen', 'Beschönigt'],
      segments: [
        { text: 'Sie wurden aus ihrer Heimat verschleppt.', category: 'Nennt Zwang offen' },
        { text: 'Sie arbeiteten unter Bewachung und hungerten.', category: 'Nennt Zwang offen' },
        { text: 'Sie halfen freundlicherweise beim Arbeitseinsatz mit.', category: 'Beschönigt' },
        { text: 'Man gewährte ihnen die Gelegenheit zur Tätigkeit.', category: 'Beschönigt' },
        { text: 'Jetzt zum nächsten Abschnitt.' },
      ],
      solution: 'Offen: Sätze 1 und 2; beschönigt: Sätze 3 und 4',
      explanation: 'Wörter wie „freundlicherweise“ oder „Gelegenheit“ verschleiern den Zwang.',
    }),
  ],
  [
    'verantwortung',
    'Lange hieß es, nur SS und Parteiführung hätten Verbrechen begangen. Eine Wanderausstellung löste ab 1995 darüber eine große Debatte aus.',
    word(
      'Wie hieß die Armee des Deutschen Reiches von 1935 bis 1945, deren Beteiligung an Verbrechen heute gut belegt ist?',
      ['Wehrmacht', 'die Wehrmacht', 'deutsche Wehrmacht'],
      'Forschung und Ausstellungen belegen: Auch die Wehrmacht beteiligte sich an Verbrechen. Nicht jeder Soldat war gleich beteiligt.',
    ),
    wiki('Wehrmachtsausstellung'),
  ],
  [
    'gedenken',
    'Gedenktage und Gedenkorte erinnern an die Opfer. Das Erinnern soll auch helfen, neue Verbrechen zu verhindern.',
    sort(
      'Ordne die Ereignisse rund um die Verbrechen (ältestes zuerst).',
      ['Überfall auf Polen', 'Angriff auf die Sowjetunion', 'Bedingungslose Kapitulation Deutschlands', 'Urteile im ersten Nürnberger Prozess'],
      '1939 Polen, 1941 Sowjetunion, 1945 Kapitulation, 1946 Urteile.',
    ),
    wiki('Zweiter Weltkrieg'),
  ],
  [
    'regeln',
    'Schon vor dem Zweiten Weltkrieg hatten viele Staaten Regeln für den Krieg vereinbart. Die Haager Landkriegsordnung von 1907 ist eines der bekanntesten Beispiele.',
    word(
      'In welcher Schweizer Stadt wurde 1929 das Abkommen über die Behandlung von Kriegsgefangenen geschlossen?',
      ['Genf', 'in Genf'],
      'Das Genfer Abkommen von 1929 schützte Kriegsgefangene. Deutschland hatte es anerkannt.',
    ),
    wiki('Abkommen über die Behandlung der Kriegsgefangenen'),
  ],
])

export const GESCHICHTE_ERG_WELTKRIEGE_TEIL2: readonly GeschichteErgTopic[] = [PROPAGANDA, NS_MYTHEN, KRIEGSVERBRECHEN]
