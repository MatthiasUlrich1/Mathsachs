# Plan: Geschichte – Aufgabenpool ausbauen und auf weitere Lehrpläne übertragen

Stand 22.12.2026 · Auftrag: „Plan für den Lehrplan Geschichte nach dem gleichen Prinzip. Neue Widgets, wenn sinnvoll, aber auch vorhandene aus anderen Lehrplänen nutzen.“
Vorbild: `2026-12-10-biologie-aufgabenpool.md`. Status: **Entwurf zur Freigabe**, noch nichts umgesetzt.

## 1. Ausgangslage (gemessen am 22.12.2026, 400 Seeds je Thema)

Master „Gymnasium Sachsen · Geschichte“ 1.11.0: 332 Themen in 9 Stufen, 36 freigegeben (alle in K6).

| Stufe | Themen | leer | mit Aufgaben | davon < 13 verschiedene Aufgaben |
|---|---|---|---|---|
| K5 | 22 | 0 | 22 | 12 |
| K6 | 44 | 8 | 36 (freigegeben) | 11 |
| K7 | 27 | 10 | 17 | 16 |
| K8 | 29 | 13 | 16 | 16 |
| K9 | 29 | 13 | 16 | 16 |
| K10 | 28 | 15 | 13 | 13 |
| GK 11/12 | 50 | 32 | 18 | 18 |
| LK 11 | 56 | 48 | 8 | 8 |
| LK 12 | 47 | 38 | 9 | 9 |
| **Summe** | **332** | **177** | **155** | **119** |

Vier Befunde, die über „zu wenig Aufgaben“ hinausgehen:

1. **Biologie-Satz in Geschichte.** An 164 von 1.968 Aufgaben hängt im Fachwissen „Biologische Merkmale lassen sich am Bau und an der Lebensweise einer Art erkennen.“, auch bei NS-Themen und in 8 freigegebenen K6-Themen (12 Aufgaben). Ursache: Geschichte nutzt `bankGenerate` aus `biologieBank.ts`, das zu kurze Texte mit diesem Satz auffüllt.
2. **Leere Füllsätze.** 625 Aufgaben enden mit „So lassen sich Ursachen, Folgen und Deutungen einordnen.“ oder „Quellen und Beispiele vertiefen das historische Urteil.“, davon 241 in K6.
3. **Eintönig.** 73 % der Aufgaben sind Auswahl oder Karteikarte (die ebenfalls mit einer Auswahl endet). Ab K8 besteht jedes Thema aus demselben Baukasten: 1 Zuordnung, 4 Auswahl, 5 Karteikarten. Bilder und Karten gibt es nur in 13 Aufgaben (K5/K6).
4. **81 Themen im Leistungskurs heißen nach Schablone** („Fallstudie I“, „Technik und Umwelt“, „Akteure und Interessen“) statt nach Lehrplaninhalt. Sie sind alle leer und gesperrt. Umgekehrt fehlt der Wahlbereich „Politische Partizipation in den USA“ (LK 11).

## 2. Lehrplangrundlage

| Ziel | Quelle | Stand der Prüfung |
|---|---|---|
| Gymnasium Sachsen (Master) | schulportal.sachsen.de/lplandb/lehrplan/65, Fassung 2019 | Lernbereiche, LK-Inhalte und Methoden gelesen |
| Oberschule Sachsen HS/RS | schulportal.sachsen.de/lplandb/lehrplan/66, Fassung 2019 | Lernbereiche gelesen, Inhalte in G5a |
| Gymnasium Sachsen-Anhalt | Fachlehrplan 01.08.2022 (bildung-lsa.de) | Kompetenzschwerpunkte gelesen, Inhalte in G5a |
| Sekundarschule Sachsen-Anhalt HS/RS | Fachlehrplan 2012 (lisa.sachsen-anhalt.de) | Kompetenzschwerpunkte gelesen; ob es eine neuere Fassung gibt, klärt G5a |

**Wichtig für die Übertragung:** Die Oberschule Sachsen ist anders aufgebaut als das Gymnasium. K8 behandelt dort schon beide Weltkriege und den Nationalsozialismus, K9 die Teilung Deutschlands. Dazu kommen eigene Längs- und Querschnitte: Freiheit und Unfreiheit, Migration und Flucht, Jugend im geteilten Deutschland, Held oder Tyrann, „Wahrheit“ und „Manipulation“. Master-Themen wandern also oft in eine tiefere Klasse. Dafür brauchen sie Aufgaben auf passendem Niveau, und die Lücken werden vermutlich größer als bei Biologie.

## 3. Interaktionen

### Vorhandene Widgets, neu genutzt

| Widget | Herkunft | Einsatz in Geschichte |
|---|---|---|
| `imageLabelSlotsTask` | Biologie | Burg, Stadt, Kloster, Fabrik, Gesellschaftspyramide, Karten beschriften |
| `curveDrawTask` | Physik | Arbeitslosigkeit 1928–1933, Bevölkerung, Roheisen, Inflation |
| `barChartTask`, `pieChartTask` | Mathe | Reichstagswahlen, Sitzverteilung, Ständegesellschaft |
| `numberLineTask` | Mathe | Jahrhunderte, v. Chr./n. Chr. in K5 |
| `sourceQuoteTask`, `causeEffectTask` | Geschichte | bleiben, aber mit echten, belegten Quellenauszügen |
| `classifySlotsTask`, `matchTermsTask`, `sortChronologyTask` | Biologie | Sach- und Werturteil, Quelle und Darstellung, Herrschaftsformen |
| `idKeyTask` | Biologie | Quellenart schrittweise bestimmen |

Nicht genutzt werden Stoppuhr, Stammbaum, Kreuzungsschema, Mikroskop und Sequenz-Editor: Sie passen fachlich nicht.

### Vier neue Widgets (Empfehlung)

| Widget | Was Schüler tun | Warum kein vorhandenes reicht |
|---|---|---|
| **Zeitstrahl** `timelineTask` | Ereignisse auf eine maßstäbliche Achse legen, Zeiträume aufziehen, Dauer über die Zeitenwende bestimmen | Sortieren prüft nur die Reihenfolge, nicht Abstand und Dauer. Der Lehrplan nennt den Zeitstrahl ab K5 |
| **Geschichtskarte** `historyMapTask` | Gebiete antippen oder einfärben (Bündnisse, Blöcke, Besatzungszonen), Routen legen, Kartenstände vergleichen | Beschriften erfasst keine Flächen und keine Wege. Karten sind in allen Klassen Pflicht |
| **Quellenwerkstatt** `sourceAnalysisTask` | Textstellen markieren und einordnen (Tatsache, Wertung, Absicht), Details in Karikatur, Plakat oder Foto antippen und deuten | Heute wird nur eine Aussage zum Zitat ausgewählt. Quellenarbeit ist die Kernmethode des Fachs |
| **Verfassungsschema** `constitutionTask` | Organe mit Pfeilen verbinden: wählt, ernennt, kontrolliert, löst auf | Das Nahrungsnetz kennt nur eine Pfeilart. Verfassungen gibt es in der App von Athen bis zum Grundgesetz |

Baureihenfolge: Zeitstrahl, Quellenwerkstatt, Geschichtskarte, Verfassungsschema. Pfeil- und Kartenlogik von `FoodWeb` wird wiederverwendet. Jedes Widget kommt mit Tastaturbedienung, Druckansicht, Teilpunkten, Klausur- und Autorenansicht und Test bei 375 px.

**Kleinere Alternative:** nur Zeitstrahl und Quellenwerkstatt bauen, Karten über Bildbeschriftung lösen.

## 4. Zusätzliche Regeln für Geschichte

Es gelten alle bisherigen Regeln (mindestens 13, Ziel 16 verschiedene Aufgaben je Thema, Auswahl höchstens 35 %, höchstens 2 Lückentexte, Fachwissen mindestens 2 Sätze, ohne die Lösung zu verraten). Neu:

- **Karteikarten zählen zur Auswahl** und fallen damit unter die 35 %.
- **Zitate nur echt und belegt:** Autor, Jahr, Fundstelle. Keine erfundenen Zitate. Selbst geschriebene Texte tragen den Hinweis „erfundener Beispieltext“. Übersetzungen selbst anfertigen oder gemeinfrei übernehmen.
- **Jahreszahlen und Zahlen:** jede Angabe gegen eine zweite Quelle prüfen (bpb, LeMO/DHM, Bundesarchiv). Bei Forschungsstreit (Kriegsschuld, Opferzahlen, Scheitern von Weimar) Spanne oder Position nennen, nie eine Deutung als einzig richtige Antwort werten.
- **Nationalsozialismus, Holocaust, Kolonialverbrechen, DDR-Unrecht:** sachlich, ohne Spielelemente, ohne Täterperspektive als Rolle, keine Bilder von Leichen oder entwürdigten Menschen, keine Rechenaufgaben mit Opferzahlen. Verfassungsfeindliche Symbole nur, wenn die Quelle ohne sie nicht verständlich ist, immer mit Einordnung.
- **Bildrechte:** Karikaturen, Plakate und Fotos des 20. Jahrhunderts sind oft noch geschützt. Erlaubt sind nur gemeinfreie Werke, CC0, CC BY und CC BY-SA mit geprüfter Dateiseite. Findet sich nichts Freies, wird die Quelle in eigenen Worten beschrieben.
- **Sprache:** heute übliche Begriffe („indigene Bevölkerung“, „Sinti und Roma“); historische Begriffe nur als Quellenbegriff gekennzeichnet.

## 5. Schritte

| Schritt | Inhalt | Modell |
|---|---|---|
| **G0a** | Biologie-Satz und leere Füllsätze entfernen, eigenes Auffüllen für Geschichte ohne Fremdsätze. Test, der beides künftig verhindert. Betrifft auch freigegebenes K6 (Frage 1) | Sonnet |
| **G0b** | Schutz für freigegebene Themen als Snapshot (`geschichteReleasedGuard`), Registrierung `geschichteNeuFiles.ts`, Qualitätstest analog Biologie | Sonnet |
| **G0c** | Katalog je Thema: Inhalt, Interaktion, Quellen- und Bildliste. 81 Schablonenthemen nach Lehrplan neu zuschneiden (IDs bleiben), fehlenden Wahlbereich ergänzen. **Katalog wird dir vorgelegt** | Sonnet, Zuschnitt Opus (Planung) |
| **G1** | Vier Widgets bauen und im Browser testen | Sonnet |
| **G2** | Inhalte je Klasse, parallel nach Lernbereichen: leere Themen neu, bestehende Themen als `__neu`-Kopie mit neuen Aufgaben | Sonnet |
| **G3** | Gegenprüfung je Klasse: ein zweiter Agent liest alle Aufgaben und prüft Daten, Zitate, Bildrechte. Danach Bildprüfung bei 375 px | Sonnet, Abnahme Controller |
| **G4** | Nach deiner Freigabe: Kopien in die Hauptthemen mischen, Pack 2.0.0 | Sonnet |
| **G5a** | Lehrplan-Zuordnung OS Sachsen, Gym ST, Sek ST mit vollständigen Inhalten | Sonnet |
| **G5b** | Fünf neue Geschichte-Packs (OS HS/RS, Gym ST, Sek ST HS/RS) | Sonnet |
| **G5c** | Ergänzungspool für Inhalte ohne Gegenstück, gesperrt bis zur Freigabe | Sonnet |
| **G6** | Export, CHANGELOG, Release. Tests vorab auch unter Node 22, damit die App-Builds durchlaufen | Haiku |

G2 läuft in vier Wellen. Nach jeder Welle wird im Browser geprüft und lokal committet, damit nicht wieder die gesamte Arbeit ungesichert liegt:

1. **K5, K6** (66 Themen, 8 leer): Pilot, legt Stil und Widgets fest
2. **K7, K8** (56 Themen, 23 leer)
3. **K9, K10** (57 Themen, 28 leer): strengste Prüfung wegen NS und DDR
4. **GK 11/12, LK 11, LK 12** (153 Themen, 118 leer)

**Umfang:** 177 leere Themen neu und 155 Themen ergänzt, zusammen rund 4.500 bis 5.000 Aufgaben, dazu der Ergänzungspool. Die Agents arbeiten parallel; gebremst wird das vor allem durch die Nutzungslimits.

## 6. Fertig, wenn

- jedes Thema mindestens 13 verschiedene Aufgaben und mindestens 5 Interaktionsarten hat,
- kein Füllsatz und kein fachfremder Satz mehr vorkommt (Test),
- jedes Zitat und jedes Bild einen Beleg hat (Test auf Pflichtfelder),
- alle Tests grün sind, auch im sauberen Checkout unter Node 22,
- alle fünf übertragenen Packs ohne leere Themen sind.

## 7. Risiken

- **Falsche Fakten oder Zitate** sind in Geschichte die größte Gefahr. Dagegen stehen G3 mit zweitem Leser und deine Stichprobe je Welle.
- **Zu wenig freie Bilder** für die Zeit nach 1930. Dann mehr Karten, Statistik und Textquellen.
- **Kartenmaterial:** Geschichtskarten auf Wikimedia Commons sind unterschiedlich genau. Jede Karte wird vor der Nutzung fachlich geprüft.
- **Größe der App:** Bilder und Karten sparsam und komprimiert einbinden.

## 8. Fragen an dich

1. **Darf G0a die freigegebenen K6-Themen ändern?** Nur Fachwissen-Texte (Biologie-Satz und Füllsätze), keine Fragen und Lösungen. Empfehlung: ja, vorab und unabhängig vom Rest.
2. **Vier neue Widgets oder nur zwei?** Empfehlung: vier.
3. **Leistungskurs-Themen neu zuschneiden?** Empfehlung: ja, nach Lehrplan. Du siehst die Themenliste vorher in G0c.
4. **Lokal committen nach jeder Welle?** Empfehlung: ja, ohne Push.

## 9. Entscheidungen des Nutzers

- **22.12.2026, Umsetzung beauftragt** („Bitte nur Geschichte umsetzen“): Abschnitt 8, Empfehlungen 1–4.
- **22.12.2026, Oberstufe („ja alle vier“)**, Grundlage `docs/lehrplan-mapping/geschichte-katalog-oberstufe.md`:
  1. Neue LK-Titel nach A1–A4.
  2. Sechs leere Themen streichen: `ge-lk11-lbw-projekt-partizipation`, `ge-lk11-lbw-debatte`, `ge-gk-lbw-regional-os`, `ge-gk-lbw-biografie`, `ge-gk-lbw-medienprojekt`, `ge-gk-lb3-sowjet-system`.
  3. Grundkurs: Umwidmungen nach C6 und Titel/Schwerpunkte nach C1–C4.
  4. Neuer Wahlbereich `ge-lk11-lbw-usa`.
- Danach 327 Themen (332 − 6 + 1). Umsetzung der Gliederung nach Abschluss von G0a/G0b, weil dieselben Dateien betroffen sind.

### Festlegungen im Verlauf (Controller, nicht vom Nutzer)

- K9 LB3: zwei neue, gesperrte Themen für Pflichtinhalte ohne Thema: `ge-k9-lb3-krieg-verlauf` (Phasen des Zweiten Weltkriegs, Vernichtungskrieg im Osten) und `ge-k9-lb3-krieg-folgen` (Bombenkrieg, Kriegsgefangene, Flucht und Vertreibung). Zählen zusätzlich zu den 327.
- K8–K10: Die 9 `lbw`-Themen ohne amtlichen Wahlbereich bleiben vorerst bestehen; Einordnung klären, bevor Welle 2/3 startet.
- Reichstagswahl Juli 1932: gonschior.de weicht vom Katalog ab (NSDAP 37,36/37,3; KPD 14,56/14,3). Vor Einbau an der amtlichen Statistik klären.

### Weitere Entscheidungen des Nutzers (22.12.2026)

- „Halte dich an Fakten --> auch Fehler in freigegebenen Aufgaben korrigieren!“: Fachliche Fehler werden auch in freigegebenem K6 behoben (Fragen, Lösungen, Optionen), Guard-Snapshot danach bewusst erneuern, jede Änderung auflisten. Reine Stiländerungen weiterhin nicht.
- `ge-k6-lbw-regional` wird gestrichen.
- „Wenn du soweit bist starte die einzelnen Wellen“ und „mach weiter wie mit Klasse 5 und 6“: Wellen 1–4 nacheinander ohne Rückfrage.
- „Ja, überarbeiten“: In den freigegebenen K6-Themen werden die Antwortoptionen ausgeglichen (richtige Antwort nicht an Länge oder albernen Distraktoren erkennbar). Fragen, Inhalte, Titel und Aufgabenarten bleiben gleich.

- 23.12.2026: Welle 1 (Klasse 5 und 6) fertig und lokal committet. Die 9 leeren `lbw`-Themen ohne amtlichen Wahlbereich sind Pflichtstoff und stehen jetzt im passenden Lernbereich (K8 → LB2, K9 → LB3, K10 → LB2). Die IDs bleiben.
