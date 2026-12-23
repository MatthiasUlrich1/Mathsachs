# Gegenprüfung Paket C: Geschichte Klasse 6, LB1 Rom (`geschichte6NeuCTopics.ts`, Label „K6 C“)

Stand 23.12.2026. Alle Änderungen nur in `src/curriculum/geschichte6NeuCTopics.ts`.
Gelesen: 137 Aufgaben (Seeds 1–400). de = https://de.wikipedia.org/wiki/

## Befunde und Änderungen

### Schwer: falsche Bewertung, sichtbare Lösung, nicht lösbar

| Thema | Aufgabe | Befund | Änderung | Beleg |
|---|---|---|---|---|
| alle Zahleneingaben | u. a. 57, 14, 476 | Zweite akzeptierte Schreibweise mit Wort („57 Jahre“) ließ jede Eingabe „N Jahre“ gelten (auch 58, 76) | nur noch die Zahl akzeptiert; Gegenproben 15/58/477 werden abgelehnt | Prüfskript |
| aemter | schema-gewaehlt | Wahlpfeile zeigten die Lösung | Pfeile „wählt“ in dieser Aufgabe entfernt | Browser |
| weltreich | karte-iberien | Lusitania wird auf der Karte vollständig von Tarraconensis überdeckt, nicht antippbar | Aufgabe ersetzt durch `karte-nordafrika` (Mauretania, Africa) | Browser, Flächentest |
| weltreich | karte-gallien | Aquitania größtenteils von Lugdunensis überdeckt; Germania/Alpen mehrdeutig | neue Frage: die schon vor Caesar römische Provinz (Narbonensis) | de Gallia_Narbonensis |
| tribun-schutz, perspektive, karte-sagunt, heizung | Fachwissen | Fachwissen verriet die Antwort | Fachwissen neu geschrieben (karte-sagunt: Neapel durch Neukarthago ersetzt) | – |
| jahreszahlen | zahlenstrahl-zama | Am Handy lag −202 am äußersten Rand (siehe Widget-Fehler unten) | Bereich −220 bis −170 | Browser |

### Fachfehler

| Thema | Aufgabe | Befund | Änderung | Beleg |
|---|---|---|---|---|
| buergerrecht | paulus | Erschrocken ist der Befehlshaber, nicht die Soldaten | Frage, Lösung, Ablenker korrigiert | https://www.bibleserver.com/EU/Apostelgeschichte22 |
| weltreich | germanien-grenze | „Donau als Grenze“ ist keine Folge der Varusschlacht | richtige Antwort: Rhein blieb lange Grenze | de Varusschlacht |
| begriffe | zwoelftafeln | „Das erste Gesetz beginnt …“ ist nur Rekonstruktion | „Am Anfang steht sinngemäß …“ | de Zw%C3%B6lftafelgesetz |
| punische | hannibal-route | Massilia erschien als besuchte Station | „Stadt, an der er nördlich vorbeizog“ | de Zweiter_Punischer_Krieg |
| jahreszahlen | strahl-anfaenge | Datum ohne Angabe nicht wissbar | Frage nennt „um 1000 v. Chr.“ | de Gr%C3%BCndung_Roms |

### Überlieferung, Eindeutigkeit, Sprache

| Thema | Aufgabe | Änderung |
|---|---|---|
| begriffe | rechte-zeit, dauer-staendekampf | 494 v. Chr. als Überlieferung gekennzeichnet |
| chronologie | abstand-vergleich | 753 als Sagendatum gekennzeichnet |
| anfaenge | etrusker, sage-orte, absicht | alberne oder anachronistische Ablenker ersetzt |
| mehrere | fabel-kritik, druckmittel, zwei-konsuln, cannae, seewege, zahlzeichen, strassenbau | ebenso |
| aemter | stimmrecht | themenfremder Fachwissen-Satz ersetzt |
| weltreich | karte-erdteile | Provinzen gewählt, deren Name den Erdteil nicht verrät |
| weltreich | etappen-zeit, heutige-laender | themenfremdes Fachwissen ersetzt, Frage präzisiert |
| jahreszahlen | strahl-merkpunkte | Toleranz bei −44 und 9 von 15 auf 25 Jahre |
| rom | pont | Frage neu; Punkt 2 lag in einer Bogenöffnung, Punkte 2 und 3 versetzt |
| begriffe | stadtstaat, veto | „Polis“ und „Vetorecht“ akzeptiert |

## Belege und Bilder

Selbst gelesen (lange Seiten nur die ersten 100 000 Zeichen): Gründungssage, Livius 1,4/1,7/2,32, Res gestae 26, Cicero Verr. 2,5,162, Apg 22, Ständekämpfe, Zwölftafeln, Cursus honorum, Römische Republik, Mischverfassung, Volkstribun, Punische Kriege, Cato-Spruch, Zama, Varusschlacht, Augustus, Trajan, Provinzen, Bürgerrecht, Bundesgenossenkrieg, Constitutio Antoniniana, Auxiliartruppen, Klientel, Frauen, Patria potestas, Julianischer Kalender, Corpus iuris, Köln, Trier, Mainz, Augsburg, Erwähnung Berlin/Dresden/Rostock, Pont du Gard, Römerstraße, Aquädukt, Hypokaustum, Opus caementitium, Zahlschrift, Fenster (Wiktionary).

Die drei Bilder (Wölfin, Pont du Gard, Hypokaustum) sind angesehen; Urheber und Lizenz stimmen mit den Commons-Dateiseiten und `public/history/ATTRIBUTION.md` überein.

## Browser (375 px)

Bis zum „Prüfen“ gelöst: woelfin-bild, pont, heizung (angetippt), alle Kartenaufgaben, alle drei Schemaaufgaben, acht Quellenaufgaben, vier Zeitstrahlaufgaben, drei Zahlenstrahlen. Karten und ein Teil der Quellen und Schemata wurden per Skript-Klick gelöst.

Quellenwerkstatt: Die Abschnitte behalten beim Markieren Position und Höhe (gemessen), hell und dunkel.

Nicht jede Aufgabe einzeln angesehen: die übrigen Zeitstrahl- und Quellenaufgaben.

## Checks

`geschichteNeuQuality -t "K6 C"` 4/4, `geschichteImageAssets` 27/27, `tsc`: keine Fehler in der Paketdatei.

## Fehler außerhalb des Pakets (nicht geändert)

- `src/components/NumberLineSlider.tsx` (`screenToValue`): rechnet Bildschirmpixel als viewBox-Einheiten. Bei verkleinertem SVG läuft der Punkt nicht unter dem Finger, bei 375 px sind nur etwa die linken 55 % des Strahls erreichbar. Betrifft alle Zahlenstrahlen, auch Mathe.
- Karte `roemisches-reich-117`: Lusitania ist ganz, Aquitania zum großen Teil von der Nachbarfläche überdeckt.
- `gapAnswerMatches`: Akzeptierte Antworten mit Leerzeichen wie „57 Jahre“ lassen jede Zahl mit „Jahre“ gelten. Andere Pakete prüfen.
- Ursache/Wirkung-Widget: Spaltenüberschriften auch bei „Technik → Nutzen“.
- `src/__audit__/coll.test.ts`: zwei `tsc`-Fehler (unbenutzte Variablen).

## Offen

- Romanische Sprachen und die Lehnwörter außer „Fenster“ sowie GG/BWahlG nur nach der Belegdatei des Autors, nicht erneut gelesen.
- `geschichte-belege-c.md` sagt noch „Bilder: keine“; das ist überholt.
- Voller Lauf `vitest run geschichte` nicht ausgeführt.
