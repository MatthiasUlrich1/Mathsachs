# Gegenprüfung Paket K10 P8 (deutsche Teilung)

Gelesen: alle 137 Aufgaben der 9 Themen. Geändert wurde nur `src/curriculum/geschichte10TeilungNeuTopics.ts` (und die Belegdatei).

## Schwer: Fakten, Zitate, zweite richtige Lösung

| Thema · Aufgabe | Befund | Änderung | Beleg-URL |
|---|---|---|---|
| mauer · ulbricht | Wortlaut wich von der Edition ab; „Mir ist nicht bekannt …“ war eine zweite richtige Stelle | Text nach DzD IV/6, beide Sätze sind Beleg | https://www.chronik-der-mauer.de/system/files/dokument_pdf/56682_cdm-610615-pressekonferenz-ulbricht.pdf |
| teilung · reuter | Zitat mit eingefügtem „!“ und geänderter Schreibung | Nur belegte Teile mit […]; Frage und Optionen neu | https://www.berlin.de/geschichte/8481767-3689745-ernst-reuters-rede-am-9-september-1948-v.html |
| integration · quelle-gg | „gleichberechigtes“ (Tippfehler der Vorlage) | „gleichberechtigtes“ | https://de.wikisource.org/wiki/Grundgesetz_für_die_Bundesrepublik_Deutschland_(1949) |
| mauer · tote | Forschungsstand „2009“ veraltet; Ablenker mit „genau/höchstens“ verrieten die Lösung | „Stand 2026“, gleich gebaute Zahlenangaben | https://www.chronik-der-mauer.de/todesopfer |
| nachkriegs · kategorien | „große Mehrheit als Mitläufer“ falsch (54 %, viele Verfahren eingestellt) | „gut die Hälfte“ | de.wp (Entnazifizierung) |
| sachsen · volksentscheid-kreis | 16,6 % als 16 % genannt, ohne die Rundung zu erklären | Genaue Werte im Text, Schrittweite genannt | de.wp (Volksentscheid in Sachsen 1946) |
| doppelstaat · ddr-artikel | Richtige Option beantwortete die Frage nicht und fiel heraus | Frage und Optionen neu (Verfassung gegen Wirklichkeit) | https://www.documentarchiv.de/ddr/verfddr1949.html |
| doppelstaat · volkskongress | „spricht für eine freie Wahl“ falsch: Nein-Stimmen zeigen nur Widerspruch | Kategorie „Widerspruch war möglich“ | de.wp (Deutscher Volkskongress) |

## Mittel: Verraten, Doppelung, Eindeutigkeit, Bild

| Thema · Aufgabe | Befund | Änderung | Beleg-URL |
|---|---|---|---|
| ost-west · praeambel | Fachwissen nahm die Lösung vorweg; Arbeitsauftrag passte nicht sicher zu „für jene Deutschen gehandelt“ | Auftrag „nicht abfinden“, Fachwissen neu | wie oben (Grundgesetz) |
| nachkriegs · lager-ort | „Ostsachsen“ in Frage und Fachwissen verriet den Ort | Neu formuliert | de.wp (Speziallager) |
| nachkriegs · sed-urteil, westen-nach | unklare bzw. missverständliche Sätze („Richter, die damals urteilten“) | präzisiert | de.wp (SED) |
| sachsen · umbenennung | Ein Element passte in keine Gruppe; „nannten weiter Chemnitz“ unbelegt | neue Zuordnung mit belegten Aussagen | de.wp (Chemnitz) |
| sachsen · karte-grenze (jetzt goerlitz-grenze) | auf der Karte trivial (Randlage), doppelt mit P9-Görlitz-Karte | Verständnisfrage zur Teilung der Stadt | de.wp (Görlitz) |
| sachsen · messe | alberner Ablenker (Monarchie) | ersetzt | – |
| teilung · westbild | Lösungswort „Luftbrücke“ doppelt mit alter Bank und Bildaufgabe | neue Frage zum Bild der Westmächte | de.wp (Berlin-Blockade) |
| teilung · luftkorridore u. a. | Ablenker/Fachwissen ungenau oder verratend | ersetzt | de.wp (Berlin-Blockade) |
| teilung · foto-luftbruecke | Marken verdeckten Stern und Kisten | Punkte verschoben, bei 375 px geprüft und gelöst | Commons-Dateiseite |
| mauer · foto-bau | Marke verdeckte den Posten | Punkt verschoben, geprüft und gelöst | Commons-Dateiseite |
| mauer · zweck | wiederholte die alte Bank („Flucht stoppen“) | neue Frage: warum „Schutzwall“ nicht überzeugt | de.wp (Berliner Mauer) |
| deutsche-frage · brandt-ziel | trivial: nur ein Abschnitt enthielt „Einheit“ | Deutungsfrage zum Brief zur deutschen Einheit | de.wp (Grundlagenvertrag) |
| zwei-staaten · apparat | Kärtchen zeigte „SEDPolitbüro“; Ablenker zu leicht | „Politbüro der SED“; Volkskammer, Blockparteien | – |

## Leicht

Fachwissen, Fragen, Ablenker und akzeptierte Eingaben (Datumsformen, „Umsiedlern/Neusiedler“) geschärft; Toleranzen auf einzelnen Zeitstrahlen gelockert (nur wo der Abstand es zulässt).

## Sichtprüfung 375 px

Alle Zeitstrahlen, Karten, Schemata, Bildaufgaben und die Quellenaufgaben angesehen; kein seitliches Überlaufen. Durch Antippen gelöst: Zeitstrahl (sachsen, teilung), Karte (juni-orte, sektoren, lager-ort), Bild (luftbruecke, mauerbau), Quelle (ulbricht, volkskongress, praeambel, quelle-gg u. a.), Schema (apparat, gg-pfeile, ddr-schema), Kreis, Zuordnung.

## Tests

`geschichteNeuQuality -t "K10 P8"` 4/4, `geschichteImageAssets` 59/59, `tsc` ohne Fehler in der Paketdatei (vorhandene Fehler in `src/__audit__/coll.test.ts`).

## Offen (nicht geändert)

- Kartenwidget: Berlin-Ausschnitt trägt die Überschrift „Deutschland in Besatzungszonen“; bei genau einem Ziel steht „Tippe alle passenden Gebiete an“.
- P9 (`geschichte10WendeNeuTopics.ts`) hat eine Görlitz-Karte zum 17. Juni, die `zwei-staaten · juni-orte` doppelt, und behandelt ebenfalls Jugendweihe und 1989.
- Alte Aufgabenbänke nur gelesen (abgeglichen: ostWest in `geschichte10.ts`, k10_lb2 in `geschichteDenseUpper.ts`).
