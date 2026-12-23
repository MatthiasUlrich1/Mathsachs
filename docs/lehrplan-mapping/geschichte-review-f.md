# Gegenprüfung Paket F (Geschichte K6 F), Stand 23.12.2026

Datei: `src/curriculum/geschichte6NeuFTopics.ts`. Alle 120 Aufgaben (8 Themen, Seeds 1–400) gelesen. Alle Funde unten sind in der Datei behoben.
WP = https://de.wikipedia.org/wiki/

## Sachfehler
| Thema | Aufgabe | Befund | Änderung | Beleg |
|---|---|---|---|---|
| Städte | waren | „Amerika war noch unbekannt“ (Hanse bestand bis 1669) | Distraktor England, Erklärung neu | WP Hanse |
| Kurfürstentum | warum1423 | „Familie der Askanier stirbt aus“ (nur die Wittenberger Linie) | Wittenberger Linie; Fachwissen neu | WP Askanier |
| Kurfürstentum | linien | Zittau als „wettinische Stadt“ (damals böhmisch) | „Städte im heutigen Sachsen“ | WP Zittau |

## Mehrdeutig oder nicht eindeutig
| Thema | Aufgabe | Befund | Änderung |
|---|---|---|---|
| Städte | zunftzwang | zwei Regeln passten zu beiden Wirkungen | vier neue, getrennte Paare |
| Burg | niedergang | Spieße und Fernwaffen austauschbar | beide Paare schärfer gefasst |
| Frömmigkeit | jenseits | Gericht Gottes passte zu jeder Handlung | vier eindeutige Anliegen |
| Besiedlung | gruende | Ursachen 1 und 2 austauschbar | Landknappheit und Erbteilung getrennt |
| Stände | ministerialen | Kriegsdienst und Lehen in beliebiger Folge | Reihenfolge im Text begründet (Lehen als Lohn) |
| Kurfürstentum | universitaet | Lehrbeginn vor päpstlicher Bestätigung nicht belegt | Schritte ohne diese Frage (WP Universität_Leipzig) |
| Frömmigkeit | weltgericht | Belegsätze schwach abgegrenzt | Sätze neu (erfundener Beispieltext) |
| Burg | walther-quelle | „an dem Bild“ ohne Bild | Frage mit Kontext |

## Lösung verraten
| Aufgabe | Änderung |
|---|---|
| stadtluft, stadtbrief, reich-arm, name, teilung-folge, kirche-helfen (Fachwissen) | Fachwissen neu |
| hanse-route, wallfahrt (Frage nannte die Reihenfolge) | Orte umschrieben |
| tageslauf (Tageszeit stand an jeder Karte) | Karten ohne Zusatz, Deutungshilfen in der Frage |
| walther-bild (Deutung nannte den Gegenstand) | Deutungen ohne Gegenstandsnamen |

## Falschoptionen, Klischees, Vorwurf und Tatsache
- Alberne oder zeitfremde Optionen ersetzt: geburtsstand, helmbrecht-inhalt, begriffe-stand, quelle-urteil, stadtbrief, buerger, bauteile, minne, bergfried-wohnturm, glocken, kirche-helfen, pfarrkirche (mehrdeutiges Wort „Messen“), marienstern, bildung, klosterplan-urteil, sorben-heute, klosterbeitrag, quellen, bulle, fuerstenzug-quelle, persoenlichkeiten.
- Abwertende oder gruppenbezogene Sätze in Wertungsaufgaben neutral ersetzt: gegenseitig („bessere Bauern“), minne-urteil („Angeber“), werbung („Genie“).
- patrizier: Quelle ist nun ausdrücklich Klage (Sicht eines Handwerkers), Tatsache getrennt in der Erklärung.

## Weitere Korrekturen
- „Stadtluft macht frei“: Formel aus dem 19. Jahrhundert, belegt (https://forhistiur.net/2019-05-breustedt/?l=de).
- erfindungen: „Alle entstanden in Sachsen“ (Eisenbahn ist keine sächsische Erfindung).
- meissen-karte („Wiege Sachsens“ nur durch Buchtitel belegt), feste (Privileg statt „stifteten“), zeit (Zahlenangabe), alter-zeit („Erfundenes Beispiel“), sakramente („Letzte Ölung“).
- klosterplan: Zielpunkt Kreuzgang ins Feld gerückt. dorf-bild, walther-bild: Punktlage nachgestellt. wallfahrt: Paris und Wien statt London und Bergen (Ortsnamen überlappten bei 375 px).

## Bilder
Alle fünf angesehen; Commons-Dateiseiten (API) abgerufen: Urheber und Lizenz stimmen mit ATTRIBUTION.md überein. Der Klosterplan ist eine Umzeichnung von 1875 (Encyclopaedia Britannica).

## Browser (375 px, temporäre Vorschau, entfernt)
Richtig gelöst: Klosterplan, Walther, Fürstenzug, Helmbrecht-Text, Stiftung, Weltgericht, Patrizier, Wallfahrt, beide Hanse-Karten, Elbstädte, Stadtschema, zwei Zeitstrahlen (Platzieren), zwei Dauern. Angesehen: Dorfgründung, Kriebstein, Königstein-Route, Sorben-Karte. Kein Querscrollen.

## Tests
`geschichteNeuQuality -t "K6 F"` und `geschichteImageAssets` grün. tsc: nur zwei fremde Meldungen in `src/__audit__/coll.test.ts`.

## Offen
- Hanse-Karte: „London“ und „Brügge“ liegen bei 375 px sehr eng (lesbar, Liste darunter).
- Sortieren `tageslauf` setzt Ableiten aus den Hilfen voraus; Lehrkraftblick sinnvoll.
- Fakten an Wikipedia und den genannten Seiten geprüft, nicht an Fachliteratur. Schutzheilige der Zünfte nur allgemein belegt (Heilige für Berufe). Palas-, Kemenaten- und Turnierangaben allgemein.
- Freigegebene Parent-Themen nicht geprüft.
