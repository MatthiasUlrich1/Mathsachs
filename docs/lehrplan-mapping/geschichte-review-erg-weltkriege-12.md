# Gegenprüfung Geschichte-Ergänzung „Weltkriege und Diktaturen“, Teil 1 und 2

Geprüft: `geschichteErgWeltkriegeTeil1.ts` und `…Teil2.ts`, 6 Themen mit je 15 Aufgaben (90), alle samt Falschoptionen. Belege: Abschnitt am Ende von `geschichte-belege-erg-weltkriege.md`.

## Schwer (falsch, Verharmlosung als Option, defekt)
| Thema / Aufgabe | Befund | Änderung | Beleg |
|---|---|---|---|
| kriegsverbrechen / kriegsgefangene | Falschoptionen entlasteten die Täter („Seuche, gegen die man nichts tun konnte“, „Kämpfe unter Gefangenen“, „Unfälle auf dem Heimweg“); Quellenlink 404 | Neue Frage nach der Pflicht aus dem Kriegsrecht; Verbrechen steht in der Erklärung; Link korrigiert | de.wikipedia.org/wiki/Sowjetische_Kriegsgefangene |
| kriegsverbrechen / verantwortung | „Nur die SS …“ (Mythos der sauberen Wehrmacht) und „Verbrechen erst nach der Kapitulation“ als freie Optionen | Zu Eingabeaufgabe (Wehrmacht) umgebaut | …/Wehrmachtsausstellung |
| propaganda / antisemitismus | Option „nur ein Streit unter Künstlern ohne Folgen“ verharmlost | Frage und Optionen neu | – |
| ns-mythen / frauen | „ab 1936 keine Richterinnen“ nicht belegbar | Schritt ersetzt durch Frauenwahlrecht 1919 | Schulwissen, nicht eigens abgerufen |
| ns-mythen / jobwunder | „Wehrmacht an Planung beteiligt“ als sicheres Gegenargument (Militärfrage umstritten) | Ersetzt durch „Viel Geld floss in die Aufrüstung“ | …/Reichsautobahn, …/Mefo-Wechsel |
| ns-mythen / kdf | „Verfolgte waren ausgeschlossen“ nicht belegt | Gestrichen; Quellenlink (404) korrigiert | …/Kraft_durch_Freude |
| expressionismus / trakl | Wortlaut „tödlichen“ weicht von der Vorlage ab („tötlichen“); nur 2 antippbare Stellen | Originalschreibung mit Erklärung, 4 Stellen | de.wikisource.org/wiki/Grodek |

## Mittel (mehrdeutig oder Lösung verraten)
- Reihenfolgen mit vertauschbaren Mittelschritten (Bildanalyse, Denkmalanalyse, Plakatanalyse, Fotoprüfung): Schritte bauen jetzt aufeinander auf.
- Fachwissen verriet die Lösung: Menschheitsdämmerung, Magdeburg-Deutung, Propaganda-Begriff, Olympia-Ursachen, Sportpalast, Zensur, Gegenwehr, Autobahn-Planung, Jobwunder, Kriminalität, Spatenstich-Foto, Extremismus: neu formuliert.
- Zuordnungen mit zwei passenden Zielen: Denkmal-Wandel (zwei Tafeln), Olympia (Boykott / Gastfreundschaft): eindeutig gemacht.
- magdeburg-schicksal: „Streit“ zeitlich nicht belegt, ersetzt durch „Barlach erhält den Auftrag“ (1927).
- Kirchner „wird entlassen“ → „wird beurlaubt“.

## Leicht
- Quellenlink bei „regeln“ zeigt jetzt auf das Abkommen von 1929.
- Alberne oder leicht durchschaubare Falschoptionen ersetzt (Olympia, Autobahn, Kriminalität, Extremismus, Kriegsverbrechen-Begriff, Stalins Gegner, Mythen-Prüfschritt, Denkmalformen).
- Sprache für Hauptschüler: „verfemen“ ersetzt, „entartet“-Frage entwirrt; Fachwissen „Vor dem Krieg begrüßten … den Krieg“ korrigiert.
- Abgeschwächt: „Denkmal erzählt mehr über seine Zeit als über den Krieg“, Volksbund „Ausland und Inland“, Leningrad „monatelang“ → „mehr als zwei Jahre“, Bombenkrieg-Reihenfolge, erfundener Sportpalast-Bericht ohne „Männer mit Armbinden“.

## Prüfung
Eigenes tsx-Skript: `geschichteNeuQualityIssues` für alle 6 Themen leer, 15 Identitäten je Thema, 9 Interaktionsarten, Auswahl höchstens 4/15, Fachwissen mind. 80 Zeichen und 2 Sätze. `tsc -p tsconfig.app.json` ohne Meldung zu diesen Dateien. Alle Quellenlinks in Teil1/2 liefern HTTP 200.

## Offen
- Grunddaten (1917, 1922, 1933, 1939, 1941, 1945, 1946, Frauenwahlrecht, Haager Ordnung 1907) nicht alle einzeln an eigener Seite geöffnet.
- Vieles stützt sich auf Wikipedia; Seiten von bpb waren unter den versuchten Adressen nicht erreichbar.
- Aufgaben mit erfundenen Beispielen zu realen Ereignissen (Kundgebung, Spatenstich-Foto, Tagesbefehl) sind als erfunden gekennzeichnet; ob das didaktisch gewünscht ist, sollte die Freigabe ansehen.
- Browserprüfung macht die Zentrale.
