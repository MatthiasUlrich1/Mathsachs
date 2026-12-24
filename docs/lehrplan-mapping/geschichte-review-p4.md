# Gegenprüfung Paket P4 (K9 LB1 und LB4, `src/curriculum/geschichte9EuropaNeuTopics.ts`)

Stand 23.12.2026. 9 Themen, 138 Aufgaben ausgegeben (Seeds 1–400) und gelesen. Befunde sind in der Paketdatei behoben.
W = https://de.wikipedia.org/wiki

## A. Schwer (falsch, mehrdeutig, verfälscht, Lizenz)

| Thema / Aufgabe | Befund | Änderung | Beleg |
|---|---|---|---|
| Stalinismus / foto-original, foto-entfernt | Jeschow-Fotos: Dateiseite begründet die Gemeinfreiheit nur mit PD-Russia-1996, nicht für Deutschland; Aufnahmeort hieß in ATTRIBUTION „Wolga-Don-Kanal“ (richtig: Moskau-Wolga-Kanal); Bildpunkte lagen auf Gesichtern | Bilder und Aufgaben ersetzt: Petersburger Kampfbund 1897 mit und ohne Maltschenko (PD-old); alte Dateien gelöscht | Commons-Dateiseiten beider Fassungen; https://ru.wikipedia.org (Мальченко: erschossen 18.11.1930) |
| Aggression / bruch | zwei Elemente nannten dasselbe Ereignis (Prag) | Einmarsch in Prag und neue Forderung nach Danzig | W/Sudetenkrise |
| Überblick / karte-systeme | „die fünf genannten Staaten“ waren nicht genannt | Staaten in der Frage genannt | – |
| Außenpolitik / makler | „ehrlicher Makler“ sagte Bismarck im Februar 1878 im Reichstag, nicht auf dem Kongress | Frage, Fachwissen, Erklärung geändert | W/Berliner_Kongress |
| Ausgleich / ablauf | Young-Plan 1929 nicht unterzeichnet (erst 20.1.1930) | „Sachverständige legen den Young-Plan vor“ | W/Young-Plan |
| Phasen / rapallo | Quellensatz verändert („geregelt [werden]“) | Wortlaut „auf folgender Grundlage geregelt wird: […]“ | http://www.documentarchiv.de/wr/1922/rapallo-vertrag.html |
| Stalinismus / hunger | „meist 3,5 bis 4,5 Mio.“ schloss Geburtenverluste ein; Bundestagsbeschluss fehlte | „meist etwa 3 bis 4 Mio. Hungertote“; Beschluss vom 30.11.2022 in der Erklärung | W/Holodomor , https://www.bundestag.de/dokumente/textarchiv/2022/kw48-de-holodomor-923060 |
| Aggression / pakt-karte | Österreich als Staat im August 1939 wählbar | Region entfernt; Frage sagt, dass Staaten frei bleiben | – |

## B. Mittel (Verraten, Toleranz, Formulierung, Bedienung)

- art231-beleg: Frage und Aussage wiederholten den Wortlaut der Lösung; neu gefasst.
- Alberne oder durchschaubare Ablenker ersetzt: polen, terror, kriterien, plakat, foto-heston, Tschechoslowakei-Zuordnung.
- Zeitstrahl-Toleranzen: Matrosenaufstand/Republik/Waffenstillstand 1 Tag; US-Senat/Inkrafttreten 1 Monat.
- Gemeinsame Fakt-IDs ergänzt (Senat, Rheinland, Anschluss, Gebiete, Gulag, Bismarck, Hoßbach).
- Bildpunkte versetzt: Plakat (lag auf der Schrift), Chamberlain (Blatt, Mikrofone), Locarno (Briand).
- Stalin-Zitat als Übersetzung gekennzeichnet; Kissinger Diktat mit „[…]“; Kellogg-Fachwissen ohne Staatenzahl (Angaben: 11 oder 15).
- satzung-beleg Mehrzahl; ausrufer mit Datum; reden-taten Quellenkopf („erfunden“ und „nacherzählt“ widersprachen sich); Route, Appeasement-Argument, Feindbild-Satz sprachlich; Überfall auf Polen nimmt weitere Schreibweisen an.

## C. Bestätigt (an gelesenen Seiten)

Versailles Art. 42/43, 80, 160, 173, 198, 231 im Wortlaut; Völkerbundsatzung Einleitung und Art. 5; WRV Art. 1, 22, 25, 48, 53, 54, 63, 109, 159, 181; Rapallo Art. 1; Locarno Art. 1 und 2; Gebietsverlust ein Siebtel (LeMO); Lieferungen (W); US-Senat 19.11.1919 und 19.3.1920; Scheidemann 12.5.1919 (GHDI, FES); Stalin 4.2.1931 (marxists.org); Hoßbach-Satz (GHDI); Kissinger Diktat; Rätekongress 344:98; Gulag 18 Mio. / 2,7 Mio.; Großer Terror 1,5 Mio.; julianischer Kalender 13 Tage; Chamberlain-Wortlaut und Ort (Commons-Beschreibung). Lizenzen auf den Dateiseiten: SPD-Plakat (PD, Kirchbach gest. 1942), Chamberlain IWM D 2239 (PD-UKGov), Kirby (PD, gest. 1952), Locarno (CC BY-SA 3.0 de).

## D. Nach der Sichtprüfung geändert

| Thema / Aufgabe | Befund | Änderung |
|---|---|---|
| Aggression / route | „Karlsbad“ und „Prag“ überlappten bei 375 px | Eger statt Karlsbad (Einmarsch Oktober 1938), Kartenausschnitt enger |
| Versailles / art231-beleg | neue Aussage aus B passte nicht klar zu einer Stelle | „Markiere die Stelle, die diese Aussage belegt.“ / „Laut Vertrag haben die Siegermächte den Krieg nicht freiwillig geführt.“ |
| Aggression / foto-heston | Bildpunkt 2 verdeckte Chamberlains Gesicht | Punkt auf den Mantel versetzt (54/52); Gesicht und Blatt frei |

## E. Prüfläufe und offen

- `geschichteNeuQuality -t "K9 P4"`: 4 bestanden.
- `geschichteImageAssets`: 52 bestanden, 3 fehlgeschlagen, alle wegen fremder Bilder `ge-k10p7-is-this-tomorrow.jpg` und `ge-k10p7-jalta.jpg`; alle sechs `ge-k9p4-*` sind belegt und benutzt.
- `tsc -b`: keine Fehler in der Paketdatei; fremde Fehler in `src/__audit__/coll.test.ts` und `src/curriculum/geschichte10TeilungNeuTopics.ts`.
- Browser 375 px (temporäre Vorschau, wieder gelöscht): Bild-, Karten-, Zeitstrahl- und Schemaaufgaben angesehen, Quellenaufgaben in Auswahl (die übrigen nur im Textauszug gelesen). Durch Antippen gelöst, Ergebnis jeweils 1: Bild (foto-entfernt, foto-heston), Karte (karte-donau, route), Zeitstrahl (tage, aussen:zeitstrahl), Schema (schema-kaesten, macht), Quelle (art231-beleg, rapallo); Texteingabe „100.000“ (heer).
- Nicht eigens nachgeprüft: geläufige Daten wie Frauenwahlrecht Finnland 1906 und Frankreich 1944, Zweibund/Dreibund (aus Belegdatei bzw. Allgemeinwissen).
- Kein Commit, kein Export, keine Packversion, keine Widget-Dateien geändert.
