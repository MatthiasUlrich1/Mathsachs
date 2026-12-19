# Biologie-Katalog (B0): Gymnasium Sachsen · Biologie, Master 1.12.4

Stand 10.12.2026, Schritt B0 des Plans `docs/superpowers/plans/2026-12-10-biologie-aufgabenpool.md`. Reine Analyse, kein Code in `src/` oder `curricula/` geändert. Grundlage: gemessene Ist-Daten aus dem Master (`biologieGymPack.ts`, hydriert), offizieller Lehrplan Gymnasium Sachsen Biologie (Fassung 2004/…/2022/2025; Kl. 5 bis 10 in Kraft ab 1.8.2025, Jgst. 11 ab 1.8.2023, Jgst. 12 ab 1.8.2024; Quelle: schulportal.sachsen.de, Lehrplandatenbank, lplanid 522, PDF gelesen), Wikimedia-Commons-Metadaten.

## 0. Methode und Legende

- **Identitäten:** je Thema 200 Seeds (`createRng(1..200)`) erzeugt, Anzahl verschiedener `dedupeKey` (sonst `question`). Probe: `scratchpad/bio_cat.test.ts` (nur Scratchpad). Wert „0“ = leeres Platzhalter-Thema (`neu: true`, kein Generator).
- **Status:** `freigegeben` (released, 54 Themen: K5 komplett 40, K6 14), `gesperrt` (Inhalt vorhanden, `released:false`, 86 Themen), `leer` (nur Outline, 200 Themen).
- **Plan:** `ergänzen` = bestehendes Thema, neue handgeschriebene Aufgaben in einer `__neu`-Kopie (`asNeuTopic`), Hauptthema bleibt unverändert. `neu bauen` = leeres Thema, komplett neu in `__neu`. Das sind 140 + 200 = 340, passend zum Plan.
- **Ist-Interaktionen:** Häufigkeit absteigend. Kürzel: CP choicePick, MS multiSelect, DD dragDropSlots, DS dragDropSort, PM pairMatch, IB iconBelong, CM clozeMulti, IL imageLabelSlots, FC flashcardFlip, CE causeEffect, text = Texteingabe. Auffällig: Ist-Pools sind fast nur CP/PM/FC/CM, praktisch keine Mess-, Kurven-, Zeitwidgets.
- **Vorschlag-Kürzel:** zusätzlich BC barChart, PC pieChart, CD curveDraw, SW stopwatch, CC coordinateClick, CDr coordinateDraw, NL numberLineMulti, PS paramSlider, MR meterRead, RM rulerMeasure, TD treeDiagram, EQ equationSteps, RB ratioBar, CS constructionSteps, VT valueTask, rayDiagram (rayDiagramTask). **W1 bis W9** = neue Widgets (Abschnitt 3), **I01 bis I27** = Bildvorschläge (Abschnitt 2), „IL vorh.“ = Asset in `public/anatomy` schon vorhanden.
- **Regel 0c** (aus den Cursor-Regeln, für alle B2-Agenten): je Thema ≥ 13 Identitäten, MC ≤ 35 %, Runde 10 ohne Wiederholung, Szenario-Gruppen, dedupeKey `bio:…`. Themen mit Ist < 13 sind unten mit „Ident<13“ markiert (Pflicht-Ergänzung, auch bei Freigabe).
- **Duplikat-Hinweis:** Mehrere LK-Themen sind laut Titel inhaltsgleich oder überlappend (z. B. `lk11-lb2-gaerung` und `…-gaerung-vergleich`). Das ist in der Spalte „Ziel“ vermerkt; Empfehlung: in B2 zu einem Thema zusammenlegen oder die Abgrenzung festlegen, sonst entstehen Aufgaben-Duplikate in einem Fach.

## Zusammenfassung je Stufe

| Stufe | Themen | leer (neu bauen) | ergänzen | davon freigegeben | Ident<13 | Themen mit Bild (neu + vorh.) | Bild-Codes neu | Widget-Bedarf (Themen) | Widgets |
|---|---|---|---|---|---|---|---|---|---|
| K5 | 40 | 0 | 40 | 40 | 12 | 11 | 0 | 10 | W3, W5, W7 |
| K6 | 37 | 14 | 23 | 14 | 2 | 16 | 10 | 11 | W3, W4, W5, W7 |
| K7 | 27 | 15 | 12 | 0 | 4 | 11 | 8 | 2 | W4 |
| K8 | 23 | 13 | 10 | 0 | 0 | 7 | 4 | 2 | W7 |
| K9 | 25 | 14 | 11 | 0 | 0 | 10 | 4 | 8 | W3, W4, W5, W7 |
| K10 | 29 | 20 | 9 | 0 | 0 | 7 | 3 | 14 | W1, W2, W4, W6, W7, W9 |
| GK 11 | 27 | 19 | 8 | 0 | 0 | 8 | 5 | 6 | W3, W4, W5, W6 |
| GK 12 | 24 | 16 | 8 | 0 | 2 | 3 | 3 | 7 | W1, W2, W6, W8, W9 |
| LK 11 | 58 | 49 | 9 | 0 | 0 | 14 | 5 | 8 | W3, W4, W5, W7 |
| LK 12 | 50 | 40 | 10 | 0 | 2 | 7 | 5 | 13 | W1, W2, W3, W4, W5, W6, W8, W9 |
| **Summe** | **340** | **200** | **140** | **54** | **22** | **94** | 25 | **81** | 9 |

Die Spalte „Themen mit Bild“ zählt Themen, bei denen ein beschriftetes Diagramm (neu vorgeschlagen oder bereits in `public/anatomy`) didaktisch sinnvoll ist; „Bild-Codes neu“ zählt die verschiedenen neuen Bildsätze (Abschnitt 2).

Kernaussagen:

- 340 Themen, 200 leer, 140 zu ergänzen (54 freigegeben, 86 gesperrt). 22 bestehende Themen haben noch weniger als 13 Identitäten.
- Der Lehrplan ist im Master strukturell vollständig abgebildet (alle Lernbereiche und alle Wahlbereiche aller 10 Stufen haben Themen). Die Lücken liegen auf Detailebene (Abschnitt 5).
- Die Ist-Pools nutzen fast nur Auswahl, Zuordnung und Lückentext. Mess-, Kurven-, Zeit- und Bildwidgets (stopwatchTask, curveDrawTask, rulerMeasureTask, imageLabelSlotsTask, rayDiagramTask, numberLineMultiTask) werden bis auf IL in K5/K6 praktisch nicht genutzt; sie sind für Puls, Atemfrequenz, Reaktionszeit, Enzym-/Toleranz-/Populationskurven, Aktionspotenzial, Zellgrößen und Strahlengang Auge direkt einsetzbar.

## 1. Katalog je Thema

### Klasse 5 (K5)

#### Merkmale des Lebens (lb1, 3 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k5-lb1-merkmale` | Merkmale des Lebens – Überblick | freigegeben | 97 | CP, DD, MS | ergänzen | Merkmale des Lebens: Reizbarkeit und Bewegung, Fortpflanzung und Wachstum, Ernährung und Atmung, Stoffwechsel; Lebewesen vs. nichtlebende Objekte (Gegenüberstellung) | MS (lebt/lebt nicht + Begründung), IB, CE Reiz→Reaktion, DD Merkmal↔Beispiel |
| `bi-k5-lb1-kennzeichen` | Kennzeichen der Lebewesen | freigegeben | 37 | CP, DD, MS | ergänzen | Geburt, Entwicklung, Tod; Stoffwechsel als Zusammenspiel; Kriterienraster Pflanze/Tier/Pilz/Kristall/Feuer | CM, PM, DS Lebensabschnitte, CP Szenario („Ist das Feuer lebendig?“) |
| `bi-k5-lb1-arbeitsweisen` | Arbeitsweisen der Biologen | freigegeben | 16 | CP, DD, PM, DS | ergänzen | Beobachten, Untersuchen, Vergleichen; Unterrichtsgang; Lupe; Protokoll (Aufgabe, Beobachtung, Auswertung); Beobachtung vs. Deutung | DS Arbeitsschritte, MS Beobachtung/Deutung, RM Länge messen, BC Messreihe lesen |

#### Fische in ihren Lebensräumen (lb2, 8 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k5-lb2-fische` | Fische – Überblick | freigegeben | 19 | IB, CP, DD | ergänzen | Vielfalt: Süßwasser-, Meeres-, Wanderfische; einheimische Arten (Forelle, Karpfen, Hecht, Barsch, Aal, Lachs); Bestimmungsliteratur/Apps | IB, PM Art↔Lebensraum, DD Kategorien, W5 Bestimmung [W5] |
| `bi-k5-lb2-fische-aufbau` | Fische – Aufbau und Bestandteile | freigegeben | 102 | CP, CM, IL, PM | ergänzen | Körpergliederung, Flossenarten, Kiemen/Kiemendeckel, Schuppen (Lupe), Seitenlinie, Schleimhaut; innere Organe | IL (FISH_TROUT, FISH_ORGANS, neue Ausschnitte/Perspektiven), CM, PM [IL vorh.] |
| `bi-k5-lb2-fische-merkmale` | Fische – Merkmale und Angepasstheit | freigegeben | 42 | FC, CP, DD, MS | ergänzen | Stromlinienform, Flossen, Schleim, Knochenschuppen, wechselwarm als Angepasstheit (Struktur–Funktion) | CE Merkmal→Funktion, CP Szenario, MS, FC |
| `bi-k5-lb2-fische-lebensraum` | Fische – Lebensraum und Vielfalt | freigegeben | 75 | CP, DD, MS, PM | ergänzen | Süßwasser/Meer/Wanderfische, Lebensräume in Sachsen, Wasserqualität, Nahrungsbeziehungen (Nahrungskette Pflanze–Friedfisch–Raubfisch) | W3 Nahrungskette, PM, BC Wasserqualität, DD [W3] |
| `bi-k5-lb2-fische-schutz` | Fische – Fortpflanzung und Schutz | freigegeben | 62 | CP, PM, DS, MS, CM | ergänzen | Äußere Befruchtung, Ei- und Jungtierentwicklung, Fischzucht, Beurteilen von Schutzmaßnahmen für Fischbestände, Erhalt der Lebensräume | W7 Entwicklungsbilder ordnen, DS, CE Maßnahme→Wirkung, BC Bestandsentwicklung, MS [W7] |

#### Lurche in ihren Lebensräumen (lb3, 7 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k5-lb3-lurche` | Lurche – Überblick | freigegeben | 19 | IB, CP, DD | ergänzen | Einheimische Schwanz- und Froschlurche; Bestimmen (Literatur/digitale Medien) | IB, PM Art↔Merkmal, W5 Bestimmung [W5] |
| `bi-k5-lb3-lurche-merkmale` | Lurche – Merkmale und Haut | freigegeben | 17 | FC, CP, DD, MS | ergänzen | Feuchte, drüsenreiche Haut, wechselwarm, Feuchtlufttier; Struktur–Funktion: Körperbedeckung – Hautatmung; Angepasstheit an Lebensraum | CE, IL (Frosch Außenbau, Bild vorschlagen), MS, FC [I-Frosch offen] |
| `bi-k5-lb3-lurche-meta` | Lurche – Metamorphose | freigegeben | 14 | DS, CP, PM, CM, MS | ergänzen | Metamorphose (Laich, Kaulquappe, Jungfrosch, Frosch); Kiemen→Lungen; Landgang | W7 Bildkarten Entwicklungsstadien, DS, CM, PM [W7] |
| `bi-k5-lb3-lurche-fortpflanzung` | Lurche – Fortpflanzung | freigegeben | 8 **Ident<13** | CP, PM, CM, DS | ergänzen | Äußere Befruchtung, Fortpflanzungsverhalten (Laichwanderung, Rufen), Laichgewässer | DS, CE, PM, CM, BC Wanderungsdaten |
| `bi-k5-lb3-lurche-schutz` | Lurche – Lebensraum und Schutz | freigegeben | 14 | CP, PM, CM, MS | ergänzen | Wanderung zu Laichgewässern, Schutz der Lebensräume, Artenschutz, Beispiele Sachsen; Beurteilen von Schutzmaßnahmen | CE, MS, BC Verkehrsopfer/Krötenzaun, CP Abwägung |

#### Kriechtiere in ihren Lebensräumen (lb4, 7 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k5-lb4-kriechtiere` | Kriechtiere – Überblick | freigegeben | 9 **Ident<13** | IB, CP | ergänzen | Heimische Arten (Zauneidechse, Blindschleiche, Ringelnatter, Kreuzotter), Exoten, ausgestorbene Kriechtiere, Urvogel; Bestimmen | IB, PM, W5 Bestimmung [W5] |
| `bi-k5-lb4-kriechtiere-merkmale` | Kriechtiere – Merkmale und Landleben | freigegeben | 16 | FC, CP, DD, MS | ergänzen | Hornschicht/Hornpanzer, wechselwarm, Trockenlufttier, stark gekammerte Lungen, Lungenatmung – Landleben | CE, PM, MS, IL (Eidechse, Bild vorschlagen) [I-Reptil offen] |
| `bi-k5-lb4-kriechtiere-arten` | Kriechtiere – heimische Arten | freigegeben | 12 **Ident<13** | CP | ergänzen | Ausgewählte einheimische Arten, typische Merkmale, Unterscheidung Eidechse/Blindschleiche/Schlange | W5 Bestimmungsschlüssel, IB, PM [W5] |
| `bi-k5-lb4-kriechtiere-fortpflanzung` | Kriechtiere – Fortpflanzung | freigegeben | 7 **Ident<13** | CP, PM, CM, DS | ergänzen | Innere Befruchtung, Eiablage an Land, Brutfürsorge/Brutpflege | DS, CM, PM, CE |
| `bi-k5-lb4-kriechtiere-schutz` | Kriechtiere – Schutz und Artenschutz | freigegeben | 11 **Ident<13** | CP, DD, PM, CE | ergänzen | Artenschutz, Beispiele Sachsen, Maßnahmen beurteilen (Lebensraum, Straßenverkehr, Haltung) | CE, MS, CP |

#### Vögel in ihren Lebensräumen (lb5, 9 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k5-lb5-voegel` | Vögel – Überblick | freigegeben | 49 | IB, CP, DD | ergänzen | Einheimische Vogelarten, Haustiere (Huhn), Bestimmen mit Literatur/Apps | IB, PM, W5 [W5] |
| `bi-k5-lb5-voegel-aufbau` | Angepasstheit der Vögel (Körperbau und Atmung) | freigegeben | 78 | CP, PM, IL, CM | ergänzen | Stromlinienform, hohle Knochen, Brustbeinkamm, Flügel, Lunge mit Luftsäcken; Struktur–Funktion – Fliegen | IL (BIRD_ORGANS vorh.), CE, CM, PM [IL vorh.] |
| `bi-k5-lb5-voegel-flug` | Vögel – Flug und Federkleid | freigegeben | 25 | PM, CP, IL, FC, MS, DD | ergänzen | Federkleid (Konturfeder, Daune), Federn mit der Lupe, Vogelflug (3 Flugformen), gleichwarme Körpertemperatur, Messung Temperatur digital | IL (FEATHER_PARTS vorh.), PM Flugform↔Art, CD Temperaturverlauf zeichnen, MR Thermometer |
| `bi-k5-lb5-voegel-fortpflanzung` | Vögel – Fortpflanzung und Brutpflege | freigegeben | 11 **Ident<13** | CP, PM, DD, MS, DS, CM | ergänzen | Innere Befruchtung, Untersuchen des Hühnereies (Bau), Nesthocker/Nestflüchter, Brutpflege | IL (Hühnerei: Bild offen), DS Entwicklung, PM, SW Brutdauer-Zeitleiste [I-Ei offen] |
| `bi-k5-lb5-voegel-schnabel` | Vögel – Schnabelformen und Nahrung | freigegeben | 20 | CP, DD, IL, CE, PM | ergänzen | Schnabelformen (Haken-, Kegel-, Pfriem-, Meißelschnabel) – Nahrung; Angepasstheit | IL (vogel-schnabel-typen vorh.), PM, CE, DD [IL vorh.] |
| `bi-k5-lb5-voegel-verhalten` | Vögel – Revier, Balz und Gesang | freigegeben | 17 | CP, DD, PM, CE, DS | ergänzen | Revier- und Balzverhalten, Vogelgesang/-stimmen (Apps), Brutpflegeverhalten | CE Verhalten→Funktion, DS, PM, MS, MR (Lautstärke/Frequenz-Skala) |
| `bi-k5-lb5-voegel-schutz` | Vögel – Schutz und Artenschutz | freigegeben | 11 **Ident<13** | CP, DD, PM, CE, MS | ergänzen | Schutz der Lebensräume, Artenschutz, Jagd, Beispiele Sachsen; Maßnahmen beurteilen | CE, MS, BC Bestandsdaten, CP Abwägung |

#### Säugetiere in ihren Lebensräumen (lb6, 13 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k5-lb6-saeugetiere` | Säugetiere – Überblick | freigegeben | 20 | CP, IB, DD | ergänzen | Haustiere und einheimische Wildtiere, Haustierrassen, Züchtung aus Wildtieren; Bestimmung | IB, PM Wildtier↔Haustier, W5 [W5] |
| `bi-k5-lb6-saeuger-merkmale` | Säugetiere – Merkmale und Gebiss | freigegeben | 46 | CP, PM, IL, FC, MS, DD, CM | ergänzen | Fell (Fellproben mit Lupe), lebendgebärend, Säugen, gleichwarm; Gebisse (Fleisch-, Pflanzen-, Allesfresser) | IL (Gebiss-Assets vorh.), PM, CM, DD [IL vorh.] |
| `bi-k5-lb6-saeuger-skelett` | Körpergliederung und Skelett | freigegeben | 44 | IL, PM, CP | ergänzen | Körpergliederung und Skelett von Säugetier und Mensch (Vergleich) | IL (SKELETON_UPPER/AXIAL vorh.), PM Knochen↔Funktion [IL vorh.] |
| `bi-k5-lb6-saeuger-angepasst` | Säugetiere – Angepasstheit und Lebensräume | freigegeben | 14 | CP, CM, PM, DD, MS | ergänzen | Maulwurf, Fledermaus, Delphin, Pferd; Gliedmaßenskelett – Lebensraum; Gebiss – Nahrung | PM, CE, DD, IB |
| `bi-k5-lb6-saeuger-lunge` | Säugetiere – Lunge und Gasaustausch | freigegeben | 16 | CP, IL, CE, PM, DD, DS | ergänzen | Lungenbläschen, Oberflächenvergrößerung, Gasaustausch; Lungen – Landleben | IL (Atemweg-Tafel vorh.), CE, DS Weg der Atemluft, PS Oberfläche [IL vorh.] |
| `bi-k5-lb6-saeuger-verhalten` | Säugetiere – Verhalten beobachten | freigegeben | 14 | CP, DD, DS, PM | ergänzen | Beobachten eines Haus- und Wildtieres (Hund, Katze); Protokoll; Sender-Empfänger-Modell | DS, MS Beobachtung/Deutung, PM |
| `bi-k5-lb6-saeuger-sinne` | Säugetiere – Sinne und Kommunikation | freigegeben | 11 **Ident<13** | CP, DD, PM, CE | ergänzen | Sinnesleistungen als Grundlage des Informationsaustausches; Kommunikation | CE, PM Tier↔Leitsinn, MS |
| `bi-k5-lb6-saeuger-sozial` | Säugetiere – Sozialverhalten | freigegeben | 11 **Ident<13** | CP, DD, PM, MS | ergänzen | Rudel, Kooperation, Rangordnung, Aggression, Revier | MS, PM, CE, DD |
| `bi-k5-lb6-saeuger-schutz` | Säugetiere – Schutz und Vielfalt | freigegeben | 20 | CP, text, CM, MS | ergänzen | Schutz der Lebensräume, Artenschutz, Jagd; Beispiele Sachsen; Notwendigkeit beurteilen | CE, MS, BC, CP |
| `bi-k5-lb6-saeuger-fortpflanzung` | Säugetiere – Fortpflanzung und Mensch | freigegeben | 14 | IL, CP, PM, CM, MS | ergänzen | Menstruation, Pollution, Bau/Funktion der Geschlechtsorgane (altersgerecht), Pubertät, Eltern-Kind-Beziehung; Prävention sexuellen Missbrauchs (sensibel formulieren, keine Details) | IL (female/male-reproductive vorh.), CM, CP Verhalten in Gefahr, MS [IL vorh.] |

#### Systematisierung (lb7, 3 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k5-lb7-systematik` | Wirbeltiere vergleichen | freigegeben | 47 | DD, CP, MS, DS | ergänzen | Vergleich der Wirbeltiergruppen: Atmungsorgane, Körperbedeckung, Fortpflanzung (äußere/innere Befruchtung), wechsel-/gleichwarm | DD Matrix Gruppe×Merkmal, MS, PM, DS |
| `bi-k5-lb7-zuordnung` | Wirbeltiere zuordnen (Merkmale → Gruppe) | freigegeben | 51 | IB, PM, CM | ergänzen | Merkmale → Wirbeltiergruppe; Brutfürsorge/Brutpflege; Hinführung zum Entwicklungsgedanken | PM, IB, CM, W5 Bestimmung [W5] |

#### Wahlbereiche (lbw)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k5-lbw-winter` | Wirbeltiere im Winter | freigegeben | 11 **Ident<13** | CP, DD | ergänzen | Winterschlaf, Winterruhe, Kältestarre, Vogelzug (Überwinterungsstrategien) | PM Tier↔Strategie, CE, BC Körpertemperatur/Herzschlag, CP |
| `bi-k5-lbw-saurier` | Kriechtiere vergangener Zeiten | freigegeben | 4 **Ident<13** | CP, DD | ergänzen | Paläontologie, Fossilien, Artenkenntnis ausgestorbener Kriechtiere | PM, DS Erdzeitalter, IB |
| `bi-k5-lbw-haltung` | Artgerechte Tierhaltung | freigegeben | 4 **Ident<13** | CP, MS | ergänzen | Aquarium, Terrarium, Gehege einrichten; Tierschutzgesetz; artgerechte Haltung beurteilen | MS Anforderungen, CP Abwägung, CE |

### Klasse 6 (K6)

#### Samenpflanzen (lb1, 10 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k6-lb1-samenpflanzen` | Samenpflanzen – Überblick | gesperrt | 119 | PM, CP, MS, FC, CM | ergänzen | Vielfalt der Samenpflanzen; makroskopischer Bau; Naturobjekte/Unterrichtsgang | IB, PM, W5 Bestimmung [W5] |
| `bi-k6-lb1-organe` | Spross, Blatt und Wurzel | gesperrt | 138 | PM, CP, FC, CM | ergänzen | Wurzel (Verankerung, Wasser-/Nährsalzaufnahme), Sprossachse (Stofftransport, Stabilität), Laubblatt (Fotosynthese), Blüte (Fortpflanzung) | IL (Pflanze/Laubblatt, Bild I20 verifizieren), PM Organ↔Funktion, CE [I20] |
| `bi-k6-lb1-fotosynthese` | Fotosynthese beim Laubblatt | leer | 0 | - | neu bauen | Ausgangsstoffe, Produkte, Bedingungen der Fotosynthese (Wortgleichung); Laubblatt als Ort | EQ Wortgleichung, CE, PS Lichtstärke→Blasenzahl, DD Stoffe sortieren |
| `bi-k6-lb1-bluete` | Blütenpflanzen – Blüte und Bestäubung | gesperrt | 119 | PM, CP, DS, FC, CM | ergänzen | Kelch-, Kron-, Staub-, Fruchtblätter; Bestäubung, Befruchtung, Samenbildung; Blütenmerkmale, Früchte; Blüten mit Lupe untersuchen | IL (Blüte: I22 offen), DS Bestäubung→Frucht, PM, CM [I22 offen] |
| `bi-k6-lb1-familien` | Kreuz-, Lippen- und Schmetterlingsblüten | leer | 0 | - | neu bauen | Kreuzblütler, Lippenblütler, Schmetterlingsblütler: Bau, Bedeutung (ökologisch/ökonomisch), min. 6 Arten | PM Art↔Familie, W5 Bestimmung, IB, DD [W5] |
| `bi-k6-lb1-bestimmung` | Bestimmen, Blütendiagramm und Herbarium | leer | 0 | - | neu bauen | Dichotomer Bestimmungsschlüssel mit Bestimmungsweg; Blütendiagramm; Herbarium gestalten (Methode) | W5 Bestimmungsschlüssel, DS Herbarisier-Schritte, CS Blütendiagramm-Konstruktion [W5] |
| `bi-k6-lb1-baeume` | Bäume und Holzpflanzen | gesperrt | 116 | PM, CP, MS, FC, CM | ergänzen | Bäume und Holzpflanzen: Bau, Artenkenntnis (Laub-/Nadelbäume), Blatt- und Sprossmerkmale | W5, PM Blatt↔Baum, IB [W5] |

#### Wirbellose Tiere in ihren Lebensräumen (lb2, 16 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k6-lb2-wirbellose` | Wirbellose – Überblick | freigegeben | 101 | PM, CP, MS, IB, FC, CM | ergänzen | Überblick: Hohltiere, Rundwürmer, Weichtiere, Ringelwürmer, Spinnentiere, Krebstiere, Insekten; digitale Bestimmung | IB, PM, DD, W5 [W5] |
| `bi-k6-lb2-insekten` | Insekten – Bau und Metamorphose | freigegeben | 101 | PM, CP, DS, IB, FC, CM | ergänzen | Körpergliederung (Kopf, Brust, Hinterleib), Gliedmaßen, Flügel; vollständige/unvollständige Metamorphose; Land, Luft, Wasser | IL (Ameise numbered I08), W7 Metamorphose-Bilder, DS, PM [I08, W7] |
| `bi-k6-lb2-spinnen` | Spinnentiere | freigegeben | 123 | PM, CP, IB, FC, CM | ergänzen | Spinnentiere: Körpergliederung, Netzbau, Beutefang, Fortpflanzung; Abgrenzung zu Insekten | IL (Spinne numbered I09), DD Insekt/Spinne, PM [I09] |
| `bi-k6-lb2-krebstiere` | Krebstiere | freigegeben | 61 | CP, PM, IB, MS, FC, CM | ergänzen | Krebstiere: Bau, Lebensraum, Kleinkrebse im Gewässer | IB, PM, DD Vergleich Krebs/Insekt/Spinne |
| `bi-k6-lb2-ringelwuermer` | Ringelwürmer | freigegeben | 61 | CP, PM, IB, DS, FC | ergänzen | Regenwurm: Bau, Lebensweise (Haut, Feuchtlufttier, Boden), Zwitter, Bedeutung für Bodenfruchtbarkeit, Kurzprotokoll | IL (Regenwurm I21 verifizieren), SW Fortbewegung messen, RM Länge, DS [I21] |
| `bi-k6-lb2-rundwuermer` | Rundwürmer | freigegeben | 4 **Ident<13** | CP, FC, CM | ergänzen | Rundwürmer: Merkmale, Beispiele, parasitische Formen (Spulwurm, Trichine) | PM, DS Entwicklungsweg, CE Prophylaxe, MS [(Ident<13 Pflicht)] |
| `bi-k6-lb2-nesseltiere` | Hohltiere | freigegeben | 61 | CP, PM, IB, MS, FC | ergänzen | Hohltiere: Bau (Polyp/Qualle), Nesselzellen, Lebensraum | IB, PM, DD, FC |
| `bi-k6-lb2-ordnungen` | Insektenordnungen und Mundwerkzeuge | leer | 0 | - | neu bauen | Insektenordnungen (Hautflügler, Käfer, Schmetterlinge, Zweiflügler); Mundwerkzeuge (beißend, stechend, saugend) | PM Ordnung↔Merkmal, W5 Bestimmung, IL (Kopf/Mundwerkzeug Bild offen), IB [W5] |
| `bi-k6-lb2-honigbiene` | Honigbiene und Tierstaat | leer | 0 | - | neu bauen | Tierstaat als sozialer Verband; Arbeitsteilung, Kommunikation (Schwänzeltanz), Entwicklung | DS, PM Kaste↔Aufgabe, CE, CDr Tanzrichtung zum Sonnenstand (coordinateClick) [I08] |
| `bi-k6-lb2-parasiten` | Parasitische Wirbellose | leer | 0 | - | neu bauen | Max. 4 parasitische Wirbellose (z. B. Bandwurm, Spulwurm, Zecke, Laus): Prophylaxe, Bekämpfung, Gesundheitsgefährdung | DS Entwicklungskreislauf, CE Prophylaxe, PM |
| `bi-k6-lb2-insekten-atmung` | Insekten – Tracheenatmung und Landleben | leer | 0 | - | neu bauen | Tracheenatmung, Körperoberfläche – Landleben, Trockenlufttier; Vergleich mit Kiemen/Lungen | CE, PM, IL (Insekt numbered I08) [I08] |

#### Systematisierung (lb3, 4 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k6-lb3-systematik` | Wirbellose und Wirbeltiere vergleichen | gesperrt | 5 **Ident<13** | CP, MS, PM, FC | ergänzen | Vergleich wirbelloser Tiere und Wirbeltiere: Skelett, Atmungsorgane, Fortpflanzung | DD Matrix, MS, PM [(Ident<13 Pflicht)] |
| `bi-k6-lb3-skelett-vergleich` | Außen- und Innenskelett vergleichen | leer | 0 | - | neu bauen | Außenskelett (Chitinpanzer, Häutung) vs. Innenskelett (Wirbeltiere) | DD, CE, IB, PM |
| `bi-k6-lb3-atmung-vergleich` | Atmungsorgane vergleichen | leer | 0 | - | neu bauen | Haut, Kiemen, Tracheen, Lungen – Lebensraum | DD Matrix Organ×Tiergruppe, PM, CE |
| `bi-k6-lb3-fortpflanzung-formen` | Fortpflanzungsformen vergleichen | leer | 0 | - | neu bauen | Ungeschlechtlich, geschlechtlich, Zwitter (Beispiele aus Hohltieren, Würmern, Insekten) | DD, PM, MS |

#### Wald als Lebensgemeinschaft (lb4, 10 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k6-lb4-wald` | Wald als Lebensgemeinschaft | gesperrt | 115 | PM, CP, MS, FC, CM | ergänzen | Schichtung eines naturnahen Mischwaldes; Organismen der Schichten; jahreszeitliche Aspekte; Messen Temperatur/Lichtintensität digital | DD Schicht↔Organismus, BC/CD Messwerte, MR, IB |
| `bi-k6-lb4-nahrung` | Nahrungsnetz und Stockwerke im Wald | gesperrt | 114 | PM, CP, DS, FC, CM | ergänzen | Beziehungen Pflanzen–Tiere–Pilze; Nahrungsnetze (Produzent, Pflanzen-/Fleischfresser, Zersetzer) | W3 Nahrungsnetz-Pfeile, DS Nahrungskette, PM [W3] |
| `bi-k6-lb4-sporempflanzen` | Moose, Farne und Pilze im Wald | leer | 0 | - | neu bauen | Moose, Farne, Pilze: typische Merkmale, Sporen vs. Samen, Fortpflanzung | PM, IL (Farn-Generationswechsel I25), DS Sporenzyklus [I25] |
| `bi-k6-lb4-waldschutz` | Wald: Bedeutung, Gefährdung, Schutz | leer | 0 | - | neu bauen | Bedeutung, Gefährdung, Maßnahmen; Waldschäden in Sachsen; Präsentation/Datenauswertung | BC Waldzustand, CE Ursache→Wirkung, MS, CP |

#### Pflanzliche und tierische Zellen (lb5, 10 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k6-lb5-zellen` | Zellen im Vergleich | gesperrt | 62 | CP, IB, PM, FC, MS, CM | ergänzen | Pflanzliche/tierische Zelle: Zellwand, Membran, Kern, Vakuole, Chloroplast, Plasma, Mitochondrium; Vergleich | IL (Zelle domdomegg I01), DD Vergleich pflanzl./tierisch [I01] |
| `bi-k6-lb5-mikroskop` | Mikroskop und Zellorganellen | gesperrt | 140 | PM, CP, FC, CM | ergänzen | Aufbau/Funktion Lichtmikroskop; Mikroskopieren von Frisch-/Dauerpräparaten; Zellformen/-größen; Zwiebelepidermis, Mundschleimhaut, Elodea | W4 Mikroskop, IL (Microscope-blank I13), RM Zellgröße/Maßstab, PS Vergrößerung [I13, W4] |
| `bi-k6-lb5-zelltheorie` | Zelltheorie und Geschichte | leer | 0 | - | neu bauen | Hooke, Schleiden, Schwann, Virchow; Vermehrung von Zellen | DS Zeitleiste, PM Forscher↔Leistung, CP |
| `bi-k6-lb5-organellen-energie` | Mitochondrien und Chloroplasten | leer | 0 | - | neu bauen | Chloroplasten (Fotosynthese), Mitochondrien (Energiegewinnung); autotroph/heterotroph | PM, IL (Chloroplast I14), CE [I14] |

#### Wahlbereiche (lbw)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k6-lbw-spinnen` | Spinnen | freigegeben | 123 | PM, CP, IB, FC, CM | ergänzen | Artenvielfalt, Netzbau, Beutefang- und Fortpflanzungsverhalten | IL I09, DS Netzbau, PM [I09] |
| `bi-k6-lbw-weichtiere` | Weichtiere | freigegeben | 64 | CP, PM, MS, FC | ergänzen | Artenvielfalt, Bau, Beobachten einer heimischen Schneckenart | IL (Tintenfisch blank I10), PM, DD [I10] |
| `bi-k6-lbw-schnecken` | Schnecken | freigegeben | 67 | CP, PM, IB, FC | ergänzen | Schnecken: Bau, Fortbewegung, Ernährung (Raspelzunge) | IB, PM, RM Kriechstrecke, SW |
| `bi-k6-lbw-muscheln` | Muscheln | freigegeben | 67 | CP, PM, MS, FC | ergänzen | Muscheln: Bau, Filtrieren, Perlen | IB, PM, MS |
| `bi-k6-lbw-kopffuesser` | Kopffüßer | freigegeben | 67 | CP, PM, IB, FC | ergänzen | Kopffüßer: Bau, Fortbewegung, Intelligenz | IL (Tintenfisch blank I10), PM [I10] |
| `bi-k6-lbw-heilen` | Pflanzen helfen heilen | freigegeben | 32 | PM, CP, FC | ergänzen | Heilpflanzen, Bedeutung, Sammeln, Bestimmen | PM Pflanze↔Wirkung, W5, MS [W5] |
| `bi-k6-lbw-pfuetze` | Leben in der Pfütze | freigegeben | 32 | IL, PM, CP, FC | ergänzen | Pfütze/Tümpel: Mikroskopieren von Gewässerproben, Bestimmen | IL (POND_PLANKTON vorh.), W4, PM [IL vorh., W4] |

### Klasse 7 (K7)

#### Bakterien und Viren (lb1, 4 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k7-lb1-mikroben` | Bakterien und Viren – Überblick | gesperrt | 117 | PM, CP, MS, FC, CM | ergänzen | Vielfalt der Bakterien (Kolonien, Formen); Bedeutung (Zersetzer, Erreger, Lebensmittelindustrie); Viren: Bedeutung | PM, MS, IB, W4 Mikroskop |
| `bi-k7-lb1-bakterien-bau` | Bakterien – Bau und Bedeutung | leer | 0 | - | neu bauen | Kapsel, Zellwand, Zellmembran, Erbsubstanz, Zellplasma, Geißeln; ungeschlechtliche Vermehrung; Versuch Luftfangplatten/Joghurtkultur; Koch, Fleming | IL (Bakterium numbered I02), BC Wachstum/Teilung (Verdopplung), PM Forscher↔Leistung [I02] |
| `bi-k7-lb1-viren` | Viren – Bau, Vermehrung und Bedeutung | leer | 0 | - | neu bauen | Bau (Erbsubstanz, Hülle), Vermehrung (nur in Wirtszelle), Krankheitserreger, Bedeutung | IL (Virus numbered I02), DS Vermehrungsschritte, CE [I02] |
| `bi-k7-lb1-hygiene` | Hygiene und Infektionsschutz | gesperrt | 114 | PM, CP, MS, FC, CM | ergänzen | Hygiene, Infektionsschutz, Schutz vor Erregern (Händewaschen, Impfen, Lebensmittelhygiene) | MS, CE, DS, CP Szenario |

#### Blutkreislauf des Menschen und Immunbiologie (lb2, 7 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k7-lb2-blut` | Blutkreislauf – Überblick | gesperrt | 116 | PM, CP, MS, FC, CM | ergänzen | Zusammensetzung/Funktion des Blutes (Plasma, rote/weiße Blutzellen, Blutplättchen); EF Ebene | PC Blutbestandteile, PM, DD, IB |
| `bi-k7-lb2-herz` | Herz und Gefäße | gesperrt | 112 | PM, CP, DS, FC, CM | ergänzen | Herz: Bau, Klappen, Körper- und Lungenkreislauf; Weg des Blutes | IL (Heart numlabels I04), DS Blutweg, CE [I04] |
| `bi-k7-lb2-gefaesse` | Arterien, Venen und Kapillaren | leer | 0 | - | neu bauen | Arterien, Venen, Kapillaren: Bau-Funktion; Körper-/Lungenkreislauf | IL (Artery/Vein Unlabeled I18), DD Matrix, PM [I18] |
| `bi-k7-lb2-immun` | Immunbiologie – Abwehr | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Immunreaktion (Antikörper), Immunität, aktive/passive Immunisierung, Impfpro/contra, Einfluss sozialer Medien | DS Ablauf, PM, CE, CP Diskussion, MS [I17] |
| `bi-k7-lb2-puls-blutdruck` | Puls und Blutdruck | leer | 0 | - | neu bauen | Puls und Blutdruck messen/auswerten, Belastung vs. Ruhe (digitale Werkzeuge) | SW Puls zählen, CD Pulskurve zeichnen, BC, MR Blutdruck [SW, CD] |
| `bi-k7-lb2-kreislauf-gesundheit` | Gesunderhaltung Herz-Kreislauf | leer | 0 | - | neu bauen | Herz-Kreislauf-Erkrankungen, Gesunderhaltung (Bewegung, Ernährung) | MS, CE, BC Risikofaktoren, CP |

#### Ernährung, Verdauung und Ausscheidung beim Menschen (lb3, 10 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k7-lb3-ernaehrung` | Ernährung und Verdauung – Überblick | gesperrt | 116 | PM, CP, MS, FC, CM | ergänzen | Nahrungszusammensetzung; Nährstoffe KH/Fette/Eiweiße; Wirk- und Ergänzungsstoffe | PC Nährstoffanteile, PM, DD |
| `bi-k7-lb3-naehrstoffe` | Nährstoffe und ausgewogene Ernährung | gesperrt | 112 | PM, CP, MS, FC, CM | ergänzen | Wirkstoffe (Vitamine, Mineralstoffe, Ballaststoffe, Wasser); gesunde Ernährung; Stoff und Energie | PC, BC Nährwerttabelle, PM, MS |
| `bi-k7-lb3-ernaehrungsformen` | Ernährungsformen und Essstörungen | leer | 0 | - | neu bauen | Ernährungsformen, Essstörungen; deskriptive vs. normative Aussagen; Internetrecherche | MS, CP Aussage prüfen, CE |
| `bi-k7-lb3-organe` | Verdauungsorgane und Resorption | gesperrt | 113 | PM, CP, DS, FC, CM | ergänzen | Weg der Nahrung, Abschnitte des Verdauungssystems, Verdauungsdrüsen, Enzyme, Resorption | IL (Digestive without labels I05), DS Weg der Nahrung, PM Enzym↔Nährstoff [I05] |
| `bi-k7-lb3-atmung` | Atmungssystem – Überblick | leer | 0 | - | neu bauen | Atmungssystem Überblick: Weg der Atemluft, Atemgase | IL (Atemweg-Tafel vorh.), DS, PM [IL vorh.] |
| `bi-k7-lb3-lunge` | Bau und Funktion der Lunge | leer | 0 | - | neu bauen | Bau/Funktion der Lunge, Lungenbläschen, Brust-/Bauchatmung | IL (Respiratory no labels vorh.), CE [IL vorh.] |
| `bi-k7-lb3-gasaustausch` | Lungenbläschen und Gasaustausch | leer | 0 | - | neu bauen | Gasaustausch Lungenbläschen–Kapillare, Atemgase (O2/CO2-Anteile), Schädlichkeit des Rauchens | PC Atemluftzusammensetzung, CE, EQ |
| `bi-k7-lb3-atemmechanik` | Atemmechanik und Belastung | leer | 0 | - | neu bauen | Atembewegung, Atemfrequenz bei Belastung; Messen | SW Atemzüge zählen, CD Atemfrequenz-Kurve, BC [SW, CD] |
| `bi-k7-lb3-haut-niere` | Haut und Niere als Ausscheidungsorgane | leer | 0 | - | neu bauen | Haut (Schweiß, Hautkrebsrisiko), Nieren und harnableitende Organe, Dialyse, Organspende (ethische Aspekte) | IL (Urinary I06, Skin I07), PM, MS, CP Positionierung [I06, I07] |
| `bi-k7-lb3-organe-schutz` | Gesunderhaltung von Atmung und Ausscheidung | leer | 0 | - | neu bauen | Gesunderhaltung der Organe mit Ausscheidungsfunktion (Rauchen, Sonnenschutz, Trinken) | MS, CE, CP |

#### Stütz- und Bewegungssystem des Menschen (lb4, 4 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k7-lb4-skelett` | Knochen, Muskeln und Gelenke | gesperrt | 6 **Ident<13** | CP, MS, PM, FC | ergänzen | Skelett des Menschen: Schädel-, Rumpf-, Gliedmaßenskelett; Röhrenknochen (ausgeglüht/entkalkt) | IL (SKELETON vorh.), PM, CE [IL vorh. (Ident<13 Pflicht)] |
| `bi-k7-lb4-muskeln` | Muskeln und Sehnen | leer | 0 | - | neu bauen | Skelettmuskel: Bau, Wirkungsweise; Beuger/Strecker; Sehnen | CE, PM, DS Muskelkontraktion, SW Ermüdung |
| `bi-k7-lb4-gelenke` | Gelenkarten und Bewegung | leer | 0 | - | neu bauen | Gelenkarten (Kugel-, Scharnier-, Sattel-, Drehgelenk), Gelenkbau | IL (Meniskus/Knie I26), PM Gelenk↔Beispiel, IB [I26] |
| `bi-k7-lb4-haltung` | Haltung und Haltungsschäden | leer | 0 | - | neu bauen | Haltungsschäden, Gesunderhaltung durch Bewegung/Sport; Verhalten gegenüber Menschen mit Behinderung (Werteorientierung) | MS, CP, CE |

#### Wahlbereiche (lbw)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k7-lbw-ernaehrung-persoenlichkeit` | Ernährung und Persönlichkeit | gesperrt | 2 **Ident<13** | CP, FC | ergänzen | Essverhalten, gestörtes Essverhalten, Diäten, vollwertige Kost | MS, CP, CE [(Ident<13 Pflicht)] |
| `bi-k7-lbw-fitness` | Fitness und Gesundheit | gesperrt | 2 **Ident<13** | CP, FC | ergänzen | Sport–Bewegungssystem, Genussmittel–Sinnesorgane, Stress–Kreislauf, Abhärtung–Immunsystem | PM, CE, MS [(Ident<13 Pflicht)] |
| `bi-k7-lbw-mikroben` | Mikroben und ihre Bedeutung | gesperrt | 2 **Ident<13** | CP, FC | ergänzen | Bakterien; pflanzliche/tierische Einzeller; Heuaufguss; Mikroskopieren | W4, IB, PM [(Ident<13 Pflicht), W4] |

### Klasse 8 (K8)

#### Sinnesorgane, Nerven- und Hormonsystem des Menschen (lb1, 14 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k8-lb1-sinne` | Sinne und Nervensystem – Überblick | gesperrt | 117 | PM, CP, MS, FC, CM | ergänzen | Reizbarkeit; Vielfalt der Sinne; Reiz–Rezeptor–Verarbeitung (Sender-Empfänger) | PM Reiz↔Sinn, CE, DS Reizverarbeitung |
| `bi-k8-lb1-nerv-reflex` | Nervenzelle und Reflex | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Gehirn, Rückenmark, peripheres NS; Nervenzelle und Synapse; Reflexbogen (unbedingt/bedingt); elektrische Impulse, Überträgerstoffe | IL (Neuron no labels I11, Synapse blank I12), DS Reflexbogen, SW Reaktionszeit [I11, I12] |
| `bi-k8-lb1-auge-ohr` | Auge und Ohr | gesperrt | 114 | PM, CP, DS, FC, CM | ergänzen | Auge: Bau, Strahlengang, Gesunderhaltung (Leseabstand); Ohr: Bau, Hören | IL (Ohr blank/numbered I03, Auge: offen), DS Schallweg, rayDiagram Strahlengang Auge [I03, Auge offen] |
| `bi-k8-lb1-haut` | Haut als Sinnesorgan | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Haut als Sinnesorgan: Tast-, Temperatur-, Schmerzsinn, Rezeptoren; Hautschichten | IL (Skin Layers Unlabeled I07), PM, CE, Versuch Zweipunktschwelle (RM) [I07] |
| `bi-k8-lb1-hormone` | Hormonsystem | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Hormonsystem: Drüsen, Wirkungsweise (Schlüssel-Schloss), Zusammenwirken Nerven-/Hormonsystem | IL (Drüsen-Übersicht Bild offen), PM Drüse↔Hormon, CE [I-Drüsen offen] |
| `bi-k8-lb1-blutzucker` | Blutzuckerregulation und Regelkreis | leer | 0 | - | neu bauen | Biologischer Regelkreis, Blutzuckerregulation (Insulin/Glukagon), Diabetes mellitus; Regulation (EF) | CD Blutzuckerkurve, DS Regelkreis, W-Regelkreis (DD auf Schema) [CD] |
| `bi-k8-lb1-auge-akkommodation` | Auge – Akkommodation und Adaptation | leer | 0 | - | neu bauen | Akkommodation, Adaptation, Strahlengang, Kurz-/Weitsichtigkeit | rayDiagram, PS Linsenkrümmung, CE, CD Pupillenweite [rayDiagram] |
| `bi-k8-lb1-gehirn` | Gehirn, Gedächtnis und Reflexe | leer | 0 | - | neu bauen | Gehirn: Informationsspeicherung, Gedächtnis, Reflexe; Schlaf, Reizüberflutung | IL (Gehirn: Bild offen), PM, DS [I-Gehirn offen] |
| `bi-k8-lb1-nerv-gesundheit` | Gesunderhaltung des Nervensystems | leer | 0 | - | neu bauen | Gesunderhaltung: Schlaf, Stress, Reizüberflutung; Medienkompetenz | MS, CP, CE |
| `bi-k8-lb1-sucht` | Suchtgefahren | leer | 0 | - | neu bauen | Suchtmittel, Internet/soziale Medien; soziale, psychische, physische Folgen; deskriptiv vs. normativ | MS, CE, CP |
| `bi-k8-lb1-vegetativ` | Vegetatives Nervensystem | leer | 0 | - | neu bauen | Vegetatives Nervensystem: Sympathikus/Parasympathikus (Überblick) | DD Matrix Wirkung, CE, PM |
| `bi-k8-lb1-hypophyse` | Hypophyse und Nerven-Hormon-Regulation | leer | 0 | - | neu bauen | Hypophyse: Zusammenwirken Nerven-/Hormonsystem, übergeordnete Steuerung | DS Hormonkaskade, PM, CE |

#### Sexualität des Menschen (lb2, 11 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k8-lb2-sexualitaet` | Sexualität des Menschen – Überblick | gesperrt | 113 | PM, CP, MS, FC, CM | ergänzen | Sexualität des Menschen: männliche/weibliche Geschlechtsorgane, Samen-/Eizelle | IL (Reproductive-Tafeln vorh.), PM, CM [IL vorh.] |
| `bi-k8-lb2-geschlechtsorgane` | Keimdrüsen und Fortpflanzung | leer | 0 | - | neu bauen | Keimdrüsen, Bau/Funktion, Ejakulation, Besamung, Befruchtung | IL (vorh.), DS Weg der Keimzellen, PM [IL vorh.] |
| `bi-k8-lb2-entwicklung` | Entwicklung und Verantwortung | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Zeugung, vorgeburtliche Entwicklung, Plazenta, Geburt, Individualentwicklung, Pubertät | W7 Entwicklungsstadien, DS, BC Wachstum, CE [W7] |
| `bi-k8-lb2-verantwortung` | Verhütung, Schutz und Konsens | leer | 0 | - | neu bauen | Methoden der Schwangerschaftsverhütung (hormonell, mechanisch, chemisch, natürlich); Verhütungs-Apps kritisch; Schwangerschaftsabbruch (Positionierung) | PM, MS, CP |
| `bi-k8-lb2-zyklus` | Menstruationszyklus und Hormone | leer | 0 | - | neu bauen | Menstruationszyklus, Hormone (FSH, LH, Östrogen, Progesteron), Eisprung | CD Hormonkurven zeichnen/lesen, DS Zyklusphasen, CC Eisprung markieren [CD] |
| `bi-k8-lb2-vielfalt` | Sexuelle Vielfalt, Konsens und Schutz | leer | 0 | - | neu bauen | Sexuelle und geschlechtliche Vielfalt, Partnerbeziehung, Intersexualität, Transgender; Meinungsbildung durch Medien | MS, CP, CE (respektvolle Formulierung) |
| `bi-k8-lb2-schwangerschaft` | Schwangerschaft, Geburt und Verantwortung | leer | 0 | - | neu bauen | Schwangerschaft, Geburt, Verantwortung für das ungeborene Kind | DS, W7, MS, CE [W7] |
| `bi-k8-lb2-sti` | Sexuell übertragbare Krankheiten | leer | 0 | - | neu bauen | Sexuell übertragbare Krankheiten (AIDS, Hepatitis B, Pilzinfektionen, Gonorrhöe, Syphilis), Vermeidung | PM, MS, CE, BC Datenauswertung |

#### Wahlbereiche (lbw)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k8-lbw-stress` | Stress und Stressbewältigung | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Ursachen, Erscheinungen, Prophylaxe, Bewältigung von Schulstress | MS, CE, CP, SW (Atemübung) [(Ident ok, Qualität prüfen)] |
| `bi-k8-lbw-sinne` | Erleben mit allen Sinnen | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Versuchsparcours: chemische, optische, akustische, mechanische Reize | PM, CE, MS |
| `bi-k8-lbw-erste-hilfe` | Erste Hilfe | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Verstauchung/Knochenbruch, Wunden, Blutungen, Verätzung, Verbrennung; Erste-Hilfe-Apps | DS Maßnahmenfolge, CP Szenario, PM |

### Klasse 9 (K9)

#### Anatomie und Physiologie der Samenpflanzen (lb1, 25 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k9-lb1-pflanzen` | Samenpflanzen – Physiologie Überblick | gesperrt | 116 | PM, CP, MS, FC, CM | ergänzen | Organisationsstufen (Zelle–Gewebe–Organ–Organsystem–Organismus); Anatomie/Physiologie Samenpflanzen | DS Ebenen, PM, IB |
| `bi-k9-lb1-fotosynthese` | Fotosynthese und Blattbau | gesperrt | 112 | PM, CP, MS, FC, CM | ergänzen | Fotosynthese als autotrophe Assimilation: Bruttogleichung, lichtabhängige/-unabhängige Reaktion, Bedingungen, Bedeutung; Zellatmung als Dissimilation | EQ Bruttogleichung, CD Fotosyntheserate vs. Licht, PS, DD [EQ, CD] |
| `bi-k9-lb1-blatt` | Spaltöffnungen und Blattgewebe | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Mikroskopischer Bau mesophytisches Laubblatt; Querschnitt, Epidermis mit Spaltöffnungen; Funktionsweise Spaltöffnungen; Mikroskopisches Zeichnen | IL (Blatt-Querschnitt I20), W4 Mikroskop, CP [I20, W4] |
| `bi-k9-lb1-wasser` | Wassertransport und Transpiration | gesperrt | 112 | PM, CP, DS, FC, CM | ergänzen | Wasser-/Nährstofftransport, Transpirationssog, Kapillarität, Gefäße/Siebröhren; Osmose/Diffusion (Experimente) | DS Wasserweg, PS Konzentration→Wasserfluss, CD Gewichtsänderung Kartoffel, CE [CD] |
| `bi-k9-lb1-wurzel-spross` | Wurzel, Spross und Leitgewebe | leer | 0 | - | neu bauen | Wurzel: ein-/zweikeimblättrig, mikroskopischer Bau, Wurzelhaarzelle, Wurzelquerschnitt; Sprossachse: Querschnitt, Stofftransport, Speicherung | IL (Wurzel-/Stängelquerschnitt Bild offen), PM Gewebe↔Funktion, W4 [I-Querschnitt offen, W4] |
| `bi-k9-lb1-organisation` | Organisationsstufen des Lebendigen | leer | 0 | - | neu bauen | Organisationsstufen des Lebendigen anwenden (EF Ebene), Lernkompetenz | DS, DD, PM |
| `bi-k9-lb1-bestimmung` | Bestimmen, Herbarisieren, Pflanzenfamilien | leer | 0 | - | neu bauen | Bestimmen mit dichotomem Schlüssel, Herbarisieren, Pflanzenfamilien: Blütenmerkmale, Geschlechtsverhältnisse | W5, PM, DS [W5] |
| `bi-k9-lb1-bluete` | Blüte, Bestäubung und Samenverbreitung | leer | 0 | - | neu bauen | Blüte: Bau, Funktionen, Bestäubung, Befruchtung, Fruchtbildung, Samenverbreitung | IL (I22 offen), DS, PM [I22 offen] |
| `bi-k9-lb1-organellen` | Chloroplasten und Mitochondrien | leer | 0 | - | neu bauen | Chloroplast und Mitochondrium (Doppelmembran): Bau und Funktion | IL (Chloroplast I14), PM, DD [I14] |
| `bi-k9-lb1-zellatmung` | Zellatmung als Dissimilation | leer | 0 | - | neu bauen | Zellatmung als Dissimilation: Energiegewinnung, CO2-/Wärmeabgabe (Experimente), Bruttogleichung | EQ, CD Temperatur/CO2-Verlauf, DD [EQ, CD] |
| `bi-k9-lb1-stoffwechsel` | Stoffwechsel: Assimilation und Dissimilation | leer | 0 | - | neu bauen | Assimilation/Dissimilation, Autotrophie/Heterotrophie, Aufnahme–Transport–Abgabe | DD Matrix, PM, CE |

#### Zusammenhänge im Ökosystem (lb2, 25 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k9-lb2-oekosystem` | Ökosystem – Überblick | gesperrt | 116 | PM, CP, MS, FC, CM | ergänzen | Ökosystem Überblick; Gewässer als Ökosystem | PM, DD, IB |
| `bi-k9-lb2-wald-gewaesser` | Wald und Gewässer als Ökosysteme | gesperrt | 98 | PM, CP, DS, MS, FC, CM | ergänzen | Zonierung eines Sees; Pflanzen/Tiere der Zonen; Vollzirkulation/Stagnation; Ernährungsweisen | IL (See-Querschnitt Bild offen), DD Zone↔Organismus, CD Temperaturschichtung [I-See offen, CD] |
| `bi-k9-lb2-stoffkreis` | Stoffkreisläufe und Energiefluss | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Kohlenstoffkreislauf, Treibhauseffekt, Klimawandel, Energiefluss | DS Kreislaufschritte, PM, IL (C-Kreislauf Schema I23b prüfen), CD CO2-Kurve lesen |
| `bi-k9-lb2-stickstoff` | Stickstoffkreislauf | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Stickstoffkreislauf (nur wenn LP-nah; im LP K9 nicht gefordert, erst GK/LK Nitrifikation/Denitrifikation) | DS, PM, IL (Nitrogen Cycle Schema, Lizenz prüfen) [(LP-Abgleich: eher GK11/LK11)] |
| `bi-k9-lb2-nahrungskette` | Nahrungsketten und -netze | leer | 0 | - | neu bauen | Nahrungsketten, -netze, Trophiestufen; Produzenten, Konsumenten, Destruenten | W3 Nahrungsnetz, DS, PM, PC Energieweitergabe [W3] |
| `bi-k9-lb2-population` | Populationen und Tragfähigkeit | leer | 0 | - | neu bauen | Populationen, Tragfähigkeit, Konkurrenz, Räuber-Beute (Kurven) | CD Populationskurve, CC, BC [CD] |
| `bi-k9-lb2-gewaesser` | See – Zonierung und Plankton | leer | 0 | - | neu bauen | See: Zonierung, Phyto-/Zooplankton, Mikroskopieren von Gewässerproben | IL (POND_PLANKTON vorh.), W4, PM [IL vorh., W4] |
| `bi-k9-lb2-sukzession` | Sukzession und Verlandung | leer | 0 | - | neu bauen | Sukzession, Verlandung eines stehenden Gewässers (EF Zeit); Langzeitbeobachtung | DS Stadien, W7 Bildfolge, CE [W7] |
| `bi-k9-lb2-faktoren` | Abio- und biotische Faktoren | leer | 0 | - | neu bauen | Abiotische Faktoren: Toleranzbereich, Licht, Temperatur, Wasser; Zeigerorganismen; biotische: Konkurrenz, Symbiose, Parasitismus, Räuber-Beute | CD Toleranzkurve zeichnen, CC Optimum/Pessimum, PM, MR [CD] |
| `bi-k9-lb2-klima` | Treibhauseffekt und Klimawandel | leer | 0 | - | neu bauen | Anthropogener Treibhauseffekt, Klimawandel, Klimafolgen | CD CO2-/Temperatur-Reihen, CE, MS, CP [CD] |
| `bi-k9-lb2-gewaesser-mensch` | Menschlicher Einfluss auf Gewässer | leer | 0 | - | neu bauen | Gewässerbelastung, Eutrophierung, Abwasserklärung; Naturschutz Sachsen; Positionieren | CE Ursache→Wirkung, DS Kläranlage, MR pH/Leitfähigkeit [MR] |

#### Wahlbereiche (lbw)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k9-lbw-wiese` | Mikrokosmos Wiese | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Wiese: Fauna/Flora der Schichten, Mikroklima, Bewirtschaftung; Bestimmung | DD, W5, PM [W5] |
| `bi-k9-lbw-pilze` | Mannigfaltigkeit der Pilze | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Pilze: Artenvielfalt, Sporen, Bau, Bedeutung | IB, PM, IL (Pilz Bild offen), W5 [W5] |
| `bi-k9-lbw-bier` | Von der Gerste zum Bier | gesperrt | 114 | PM, CP, DS, FC, CM | ergänzen | Mälzen, Brauen, Hefe, alkoholische Gärung, Alkoholmissbrauch, Jugendschutz | DS Brauprozess, EQ Gärgleichung, IL (Hefe I27), CP [I27] |

### Klasse 10 (K10)

#### Genetik (lb1, 25 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k10-lb1-genetik` | Genetik – Überblick | gesperrt | 116 | PM, CP, MS, FC, CM | ergänzen | Genotyp–Phänotyp; Mutation und Modifikation; Variabilität erblich/umweltbedingt | PM, CE, MS, BC Modifikationskurve |
| `bi-k10-lb1-mendel` | Mendel-Regeln und Kreuzungen | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Mendelsche Regeln: homozygot/heterozygot, dominant-rezessiv, intermediär; Kreuzungsschemata; Würdigung Mendel | W1 Punnett, TD Kreuzungsbaum, RB Spaltungsverhältnis, CE [W1] |
| `bi-k10-lb1-dna` | DNA, Gene und Chromosomen | gesperrt | 98 | PM, CP, DS, MS, FC, CM | ergänzen | Chromosom, Nukleinsäuren DNA/RNA, Chromosomensatz, Mitose und Meiose (Prinzip) | IL (Mitose I15), W7 Phasen, W6 Basenpaarung [I15, W6, W7] |
| `bi-k10-lb1-mutation-meiose` | Mutation, Mitose und Meiose | leer | 0 | - | neu bauen | Mutation (Gen-, Chromosomen-, Genommutation; Ursachen, Mutagene, Typen); Mitose vs. Meiose; genetische Variabilität | W6 Sequenz-Editor, W7 Phasen, DD Mitose/Meiose-Matrix [W6, W7] |
| `bi-k10-lb1-humangenetik` | Humangenetik und Ethik | leer | 0 | - | neu bauen | Genetische Variabilität des Menschen; Stammbaumanalysen; Humangenomprojekt; ethische/rechtliche Aspekte der Beratung | W2 Stammbaum, CP Abwägung, MS [W2] |
| `bi-k10-lb1-replikation` | Identische Replikation der DNA | leer | 0 | - | neu bauen | Identische Replikation: Replikationsgabel, kontinuierlicher Mechanismus; semikonservativ | IL (DNA replication blank I16), W6 Basenpaarung, DS [I16, W6] |
| `bi-k10-lb1-proteinsynthese` | Proteinsynthese: Transkription und Translation | leer | 0 | - | neu bauen | Gen, genetischer Code, Transkription, Translation, Merkmalsausbildung | W6 Codesonne/Sequenz, DS Schritte, EQ [W6] |
| `bi-k10-lb1-dna-entdeckung` | DNA-Struktur: Franklin, Watson und Crick | leer | 0 | - | neu bauen | Franklin, Wilkins, Watson, Crick; DNA-Struktur | DS Zeitleiste, PM, CP |
| `bi-k10-lb1-blutgruppen` | Vererbung der Blutgruppen | leer | 0 | - | neu bauen | AB0-System, Rhesus-System, Vererbung (Kodominanz/Multiple Allele) | W1 Punnett, W2 Stammbaum, TD [W1, W2] |
| `bi-k10-lb1-geschlecht` | Vererbung des Geschlechts und Vielfalt | leer | 0 | - | neu bauen | Vererbung des Geschlechts (Gonosomen), geschlechtliche Vielfalt | W1 Punnett (XX/XY), IL (Karyogramm I19), RB [W1, I19] |
| `bi-k10-lb1-erbkrankheiten` | Erbkrankheiten des Menschen | leer | 0 | - | neu bauen | Trisomie 21, Katzenschreisyndrom, Phenylketonurie, Hämophilie; pränatale Diagnostik; Integration/Inklusion | W2 Stammbaum, IL (Karyogramm I19), CP Positionierung [W2, I19] |
| `bi-k10-lb1-zuechtung` | Klassische Züchtung und Gentechnik | leer | 0 | - | neu bauen | Kreuzungs-, Auslese-, Mutationszüchtung; Prinzip gentechnischer Veränderung; Nutzen/Risiken (Rollenspiel) | DS Verfahren, PM, CP Abwägung |

#### Entstehung der Artenvielfalt (lb2, 16 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k10-lb2-artenvielfalt` | Artenvielfalt und Evolution – Überblick | gesperrt | 117 | PM, CP, MS, FC, CM | ergänzen | Linné, Lamarck, Darwin; Artbegriff, Populationsbegriff; Fitness | DS Zeitleiste, PM Forscher↔Theorie, CE |
| `bi-k10-lb2-selektion` | Selektion und Anpassung | gesperrt | 98 | PM, CP, DS, MS, FC, CM | ergänzen | Zusammenwirken von Mutation, Rekombination, Selektion, Isolation; Veränderung der Arten | CE, DS, BC Häufigkeit (Birkenspanner), PS Selektionsdruck [BC] |
| `bi-k10-lb2-artbildung` | Artbildung und Isolation | leer | 0 | - | neu bauen | Artbildung, Isolation (geographisch/genetisch); adaptive Radiation | DS, CE, W9 Stammbaum bauen [W9] |
| `bi-k10-lb2-evolutionsbelege` | Belege für die Evolution | leer | 0 | - | neu bauen | Fossilien und Entstehung, Zwischenformen (Quastenflosser, Urvogel), Homologien (Wirbeltiergliedmaßen), Altersbestimmung | PM Homologie↔Analogie, DD, W9, IL (Gliedmaßen Bild offen) [W9] |
| `bi-k10-lb2-evolutionstheorie` | Historische Evolutionstheorien | leer | 0 | - | neu bauen | Historische Vorstellungen: Linné, Lamarck, Darwin | PM, DS, CP |
| `bi-k10-lb2-progression` | Progression und Oberflächenvergrößerung | leer | 0 | - | neu bauen | Progression: Oberflächenvergrößerung Lunge, Lurche–Kriechtiere–Säugetiere, Wasserunabhängigkeit, Gewebedifferenzierung; Querschnitte Moos/Farn/Samenpflanze mikroskopisch | DD Matrix, CE, PS Oberfläche/Volumen, W4 [W4] |
| `bi-k10-lb2-spezialisierung` | Spezialisierung und Angepasstheit | leer | 0 | - | neu bauen | Spezialisierung, Angepasstheit (Vogelschnäbel, Insekten–Blüten, Koevolution) | PM, CE, IL (Schnabel vorh.) [IL vorh.] |
| `bi-k10-lb2-verhalten` | Verhalten: Prägung, Lernen, Reproduktionserfolg | leer | 0 | - | neu bauen | Proximate/ultimate Ursachen, Prägung, Nachahmung, Tradition, Einsicht, Reproduktionserfolg, Umweltunabhängigkeit | PM, CE, DD, CP |

#### Stammesgeschichte des Menschen (lb3, 9 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k10-lb3-mensch` | Stammesgeschichte des Menschen | gesperrt | 115 | PM, CP, DS, FC, CM | ergänzen | Stellung des Menschen im System; Erdfrühzeit bis Erdneuzeit; Hominiden | DS Zeitleiste, PM, DD |
| `bi-k10-lb3-methoden` | Methoden: Fossilien, Homologie, DNA | leer | 0 | - | neu bauen | Fossilien, Homologie, DNA-Vergleich als Methoden | PM, CE, W9, BC Sequenzunterschiede [W9] |
| `bi-k10-lb3-erdzeit` | Organismen von der Erdfrühzeit bis zur Erdneuzeit | leer | 0 | - | neu bauen | Entwicklung der Organismen von der Erdfrühzeit bis zur Erdneuzeit | DS Zeitleiste (NL Zeitstrahl), PM [NL] |
| `bi-k10-lb3-menschenaffen` | Mensch und Menschenaffen im Vergleich | leer | 0 | - | neu bauen | Vergleich Mensch–Menschenaffen: Schädel, Extremitäten, Wirbelsäule; Lernverhalten, Kommunikation, Werkzeuggebrauch | IL (Schädel/Wirbelsäule Bild offen), DD Matrix, PM [I-Schädel offen] |
| `bi-k10-lb3-homininen` | Homininen: Australopithecus bis Homo sapiens | leer | 0 | - | neu bauen | Australopithecinen, Homo habilis, erectus, neanderthalensis, sapiens: Merkmale, Zeit, Fundorte; Hominidenstammbaum | NL Zeitstrahl, W9 Stammbaum, PM, DD [W9, NL] |
| `bi-k10-lb3-kultur` | Biologische und kulturelle Evolution | leer | 0 | - | neu bauen | Biologische und kulturelle Evolution; Feuer, Jagd→Feldbau; Sozialverhalten; Antirassismus | CE, DS, CP, MS |

#### Wahlbereiche (lbw)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-k10-lbw-transgen` | Transgene Organismen | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Transgene Organismen: Nutzen/Risiken (Landwirtschaft, Medizin) | CP Abwägung, DS, PM |
| `bi-k10-lbw-leben` | Entstehung des Lebens auf der Erde | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Hypothesen zur Entstehung des Lebens: Uratmosphäre, Oparin, Miller, Fox; chemische/biologische Evolution | PM Forscher↔Experiment, DS, CE |
| `bi-k10-lbw-lernen` | Lernen und Gedächtnis | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Kurz-/Langzeitgedächtnis, Lernstrategien, Großhirn/Kleinhirn | CD Vergessenskurve, PM, CE [CD] |

### Jahrgangsstufe 11 Grundkurs (GK 11)

#### Zellen, Gewebe und Organe und deren funktionsbezogene Differenzierung (lb1)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-gk11-lb1-zellen` | Zellen, Gewebe und Organe | gesperrt | 113 | PM, CP, MS, FC, CM | ergänzen | Organisationsstufen Zelle–Gewebe–Organ–Organsystem; Grundbauplan der Pflanzenzelle (elektronenmikroskopisch) und Funktionen | IL (Zelle I01), DD Ebenen, PM [I01] |
| `bi-gk11-lb1-organellen` | Zellorganellen und Kompartimente | gesperrt | 141 | PM, CP, FC, CM | ergänzen | Organellen und Kompartimente: Funktion, Kompartimentierung, Membransysteme | IL (I01, Chloroplast I14), PM, DD [I01, I14] |
| `bi-gk11-lb1-gewebe` | Gewebe und Organbildung | leer | 0 | - | neu bauen | Gewebe und Organbildung; Zelle→Gewebe→Organ (Laubblatt/Sprossachse) | DD, PM, IL (Blatt I20) [I20] |
| `bi-gk11-lb1-osmose` | Diffusion, Osmose und Plasmolyse | leer | 0 | - | neu bauen | Diffusion, Osmose, Plasmolyse; Hypo-/Iso-/Hypertonie; Wirksamkeit Zellsaft der Vakuole; Modellexperimente | PS Konzentration→Volumen, CD Gewichtskurve, CE, W4 (Plasmolyse mikroskopisch) [CD, W4] |
| `bi-gk11-lb1-transport` | Passiver und aktiver Membrantransport | leer | 0 | - | neu bauen | Flüssig-Mosaik-Modell, Biomembran, passiver/aktiver Transport, selektiver Transport | IL (Membranschema Bild offen), DD passiv/aktiv, PM [I-Membran offen] |
| `bi-gk11-lb1-wassertransport` | Wassertransport der Pflanze | leer | 0 | - | neu bauen | Wassertransport Wurzel–Sprossachse–Laubblatt: Diffusion, Osmose, Kapillarität, Transpirationssog | DS Wasserweg, CD, CE [CD] |
| `bi-gk11-lb1-mikroskop-praktikum` | Mikroskopisches Praktikum Zelle–Gewebe–Organ | leer | 0 | - | neu bauen | Frischpräparate, Schnitt-/Abzugspräparat, Färben, Mikroskopieren und Zeichnen (zellgenau/Übersicht) | W4 Mikroskop, DS Präparationsschritte, RM Maßstab [W4] |
| `bi-gk11-lb1-genregulation` | Genregulation bei Eukaryoten | leer | 0 | - | neu bauen | Regulation der Genaktivität bei Eukaryoten: TATA-Box, Transkriptionsfaktoren, DNA-Methylierung, Epigenom | DS, PM, DD |
| `bi-gk11-lb1-replikation` | DNA-Replikation | leer | 0 | - | neu bauen | Semikonservative Replikation, Okazaki-Fragmente, Nukleinsäuren | IL (DNA replication blank I16), W6 Sequenz-Editor, DS [I16, W6] |
| `bi-gk11-lb1-proteinbiosynthese` | Proteinbiosynthese | leer | 0 | - | neu bauen | Zellkern–Gen–Transkription, Ribosom–Translation–Protein; Aminosäuren, Polypeptid | W6 Codesonne, DS, PM [W6] |
| `bi-gk11-lb1-enzyme` | Enzyme – Spezifität und Hemmung | leer | 0 | - | neu bauen | Enzyme: Substrat-/Wirkungsspezifik, Biokatalyse, Aktivierungsenergie, RGT-Regel, Denaturierung, Hemmung (kompetitiv, nicht kompetitiv, irreversibel); Versuch/Protokoll | CD Aktivität vs. Temperatur/pH, CC Optimum, PS Substratkonz., CE [CD] |

#### Assimilation und Dissimilation – Redoxprozesse zellulärer Strukturen (lb2, 15 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-gk11-lb2-stoffwechsel` | Assimilation und Dissimilation | gesperrt | 116 | PM, CP, DS, FC, CM | ergänzen | Überblick Stoffwechsel: autotrophe/heterotrophe Assimilation, Dissimilation | DD Matrix, PM, DS |
| `bi-gk11-lb2-fotosynthese` | Fotosynthese – Licht- und Calvin-Reaktionen | leer | 0 | - | neu bauen | Chloroplast (äußere/innere Membran, Thylakoide, Matrix); Absorptions-/Wirkungsspektrum; lichtabhängige Reaktion (Fotosysteme, Fotolyse, NADPH, chemiosmotische ATP-Bildung); Calvin-Zyklus (carboxylierend, reduzierend, regenerierend); abiotische Faktoren | IL (Chloroplast I14), CD Spektren/Fotosyntheserate, DS Calvin, EQ Bruttogleichung, DD [I14, CD] |
| `bi-gk11-lb2-atmung` | Zellatmung und Energiebilanz | leer | 0 | - | neu bauen | Mitochondrium; Glykolyse, oxidative Decarboxylierung, Citratzyklus, Atmungskette, ATP-Bilanz; Abhängigkeit von Temperatur/O2 | DD Ort↔Teilschritt, DS, EQ, CD |
| `bi-gk11-lb2-redox` | Redoxprozesse in der Zelle | leer | 0 | - | neu bauen | Redoxprozesse (Oxidation/Reduktion, NAD+/NADH, Elektronentransport) | EQ, DD, PM |
| `bi-gk11-lb2-energiebilanz` | Energiebilanz Assimilation/Dissimilation | leer | 0 | - | neu bauen | Energiebilanz Assimilation/Dissimilation (ATP-Ausbeute je Glucose) | BC, EQ, VT |
| `bi-gk11-lb2-kompartimente` | Kompartimente des Stoffwechsels | leer | 0 | - | neu bauen | Kompartimente des Stoffwechsels (Chloroplast, Mitochondrium, Cytoplasma) | IL I14, DD [I14] |

#### Ökologie und Nachhaltigkeit (lb3, 13 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-gk11-lb3-oekologie` | Ökologie und Nachhaltigkeit | gesperrt | 114 | PM, CP, MS, FC, CM | ergänzen | Biotop–Biozönose; Wechselwirkung abiotischer Faktoren; ökologische Potenz; Nische; Nahrungsbeziehungen | PM, DD, CD |
| `bi-gk11-lb3-populationen` | Populationen und nachhaltige Nutzung | leer | 0 | - | neu bauen | Intra-/interspezifische Beziehungen: Konkurrenz, Symbiose, Parasitismus, Räuber-Beute; nachhaltige Nutzung | CD Populationskurven, CC, BC [CD] |
| `bi-gk11-lb3-kreislauf` | Stoffkreisläufe und Energiefluss | leer | 0 | - | neu bauen | Nahrungsnetz, Energieentwertung, Nahrungspyramide, Kohlenstoffkreislauf | W3 Nahrungsnetz, BC Pyramide, DS, PM [W3] |
| `bi-gk11-lb3-faktoren` | Abio- und biotische Faktoren und Nische | leer | 0 | - | neu bauen | Xero-/Meso-/Hygrophyten, Licht-/Schattenpflanzen, Toleranzbereich, ökologische Potenz, Nische | CD Toleranzkurven, CC, PM [CD] |
| `bi-gk11-lb3-schaedlinge` | Monokulturen, Schädlinge und Insektensterben | leer | 0 | - | neu bauen | Monokulturen, Schädlingsbekämpfung (integriert, chemisch, biologisch), Insektensterben | CE, MS, CP Abwägung |
| `bi-gk11-lb3-naturschutz` | Naturschutz, Klima und Management | leer | 0 | - | neu bauen | Folgen des Treibhauseffekts, Klimawandel, Schutz naturnaher Ökosysteme, Renaturierung, Sächsisches Naturschutzgesetz; Exkursion: pH/Nitrat, Zeigerorganismen | CE, MR pH/Nitrat, W5 Bestimmung, CP [W5] |

#### Wahlbereiche (lbw)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-gk-lbw-wueste` | Leben in der Wüste | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Wüste: Xerophyten, Sukkulenten, Wüstentiere | PM, CE, IB |
| `bi-gk-lbw-energie` | Energiehaushalt von Mensch und Tier | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Energiehaushalt: Verdauung, Enzymgruppen, Resorption, Nährstoffe, Energiehaushalt, Essstörungen | IL (Digestive I05), PM, CD [I05] |
| `bi-gk-lbw-gaerung` | Gärung | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Gärung (Milchsäure, alkoholisch), Vergleich zur Atmung | EQ, DD, CD Gärrate, SW Gasbläschen zählen [SW, CD] |
| `bi-gk-lbw-fliesgewaesser` | Fließgewässer | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Fließgewässer: Gewässergüte, Zeigerorganismen, Zonierung | PM, DD, MR |

### Jahrgangsstufe 12 Grundkurs (GK 12)

#### Grundlagen, Anwendungen und Perspektiven der Genetik (lb1)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-gk12-lb1-genetik` | Genetik – Grundlagen und Perspektiven | gesperrt | 10 **Ident<13** | CP, DS, PM, FC | ergänzen | Nicht gekoppelte Vererbung (Mendel, Kreuzungsschemata), Stammbaumanalyse, Hybridisierung, PCR, Sequenzierung; somatische Gentherapie | W1, W2, W8, CP [W1, W2, W8 (Ident<13 Pflicht)] |
| `bi-gk12-lb1-dna` | DNA, Gene und Proteinbiosynthese | leer | 0 | - | neu bauen | DNA, Gene, Proteinbiosynthese (Wiederholung/Vertiefung); Genmutationen und Folgen | W6, DS, PM [W6] |
| `bi-gk12-lb1-anwendung` | Anwendungen und ethische Perspektiven der Genetik | leer | 0 | - | neu bauen | Anwendungen: Transformationsmethoden, Vektoren, Gentechnik, ethische Perspektiven | DS, PM, CP |
| `bi-gk12-lb1-humangenetik` | Humangenetik und molekularbiologische Methoden | leer | 0 | - | neu bauen | Erbkrankheiten (autosomal/gonosomal), Stammbaum, Genmarker, Gelelektrophorese, pränatale Diagnostik | W2 Stammbaum, W8 Gel, W1 [W2, W8] |
| `bi-gk12-lb1-gentherapie` | Gentherapie, Stammzellen und PID | leer | 0 | - | neu bauen | Somatische Gentherapie, Stammzellen, Embryonenschutzgesetz, Präimplantationsdiagnostik; Positionieren | CP Abwägung, MS, DS |
| `bi-gk12-lb1-mendel` | Mendel-Regeln und Erbgänge | leer | 0 | - | neu bauen | Mendelsche Regeln und Erbgänge (dominant-rezessiv, intermediär, Rückkreuzung) | W1 Punnett, TD, RB [W1] |
| `bi-gk12-lb1-molekular` | Molekularbiologie der Vererbung | leer | 0 | - | neu bauen | Molekularbiologie der Vererbung: PCR, Sequenzierung, Hybridisierung | DS PCR-Zyklus, W6, W8 [W6, W8] |
| `bi-gk12-lb1-ethik` | Bioethik der Gentechnik | leer | 0 | - | neu bauen | Bioethik der Gentechnik (Empathie, Perspektivwechsel) | CP, MS |

#### Kommunikation zwischen Zellen (lb2, 12 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-gk12-lb2-kommunikation` | Kommunikation zwischen Zellen | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Kommunikation zwischen Zellen: Überblick (Signale, Rezeptoren) | PM, DS, DD |
| `bi-gk12-lb2-signalwege` | Signaltransduktion und Zielzellen | leer | 0 | - | neu bauen | Signaltransduktion und Zielzellen | DS Kaskade, PM |
| `bi-gk12-lb2-stoerung` | Störungen der Zellkommunikation | leer | 0 | - | neu bauen | Störungen der Zellkommunikation (Transmitter, Drogen, Neurotoxine) | CE, PM, MS |
| `bi-gk12-lb2-immun` | Immunbiologie – unspezifisch und spezifisch | leer | 0 | - | neu bauen | Organe des Immunsystems; Infektionsbarrieren, Phagocytose; spezifische Immunreaktion humoral/zellulär; aktive/passive Immunisierung; Impfpro/contra | DS, PM, IL (Lymphknoten I17), CE [I17] |
| `bi-gk12-lb2-neuro` | Neurophysiologie – Potenziale und Synapsen | leer | 0 | - | neu bauen | Neuron; Ruhe-/Aktionspotenzial (Ionenverteilung, Permeabilität); Erregungsleitung (marklos/markhaltig, kontinuierlich/saltatorisch); Synapse (neuro-neuronal, neuro-muskulär), Transmitter, Drogen | IL (Neuron I11, Synapse I12), CD Aktionspotenzial zeichnen, CC Schwellenwert, DS Synapsenablauf [I11, I12, CD] |

#### Biodiversität und ihre Entstehung (lb3, 14 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-gk12-lb3-biodiversitaet` | Biodiversität und ihre Entstehung | gesperrt | 116 | PM, CP, MS, FC, CM | ergänzen | Populationsgenetischer Artbegriff; Wert der Biodiversität | PM, CE, MS |
| `bi-gk12-lb3-artbildung` | Artbildung und Selektion | leer | 0 | - | neu bauen | Synthetische Evolutionstheorie: Mutation, Rekombination, Migration, Gendrift, Koevolution | CE, DS, BC Allelfrequenz, W9 [W9] |
| `bi-gk12-lb3-schutz` | Erhalt der Biodiversität | leer | 0 | - | neu bauen | Erhalt der Biodiversität, Maßnahmen | CP, MS, CE |
| `bi-gk12-lb3-verhalten` | Verhaltensursachen und adaptiver Wert | leer | 0 | - | neu bauen | Verhaltensursachen: proximat/ultimat; adaptiver Wert; reproduktive Fitness, Kosten-Nutzen-Analyse | CE, PM, CP, BC Kosten-Nutzen |
| `bi-gk12-lb3-abgrenzung` | Abgrenzung nicht-naturwissenschaftlicher Auffassungen | leer | 0 | - | neu bauen | Abgrenzung synthetische Evolutionstheorie vs. nicht-naturwissenschaftliche Auffassungen | CP, MS, CE |
| `bi-gk12-lb3-molekular` | Molekulare Homologien und Stammbäume | leer | 0 | - | neu bauen | Molekulare Homologien, Nukleinsäuresequenzvergleich, phylogenetische Stammbäume (ursprüngliche/abgeleitete Merkmale) | W9 Stammbaum, W6 Sequenzvergleich, BC [W9, W6] |

#### Wahlbereiche (lbw)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-gk-lbw-allergien` | Allergien | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Allergene, Allergietypen, Diagnose/Therapie, Heuschnupfen | DS Ablauf, PM, CE |
| `bi-gk-lbw-krebs` | Krebs | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Krebs: unkontrollierte Zellteilung, Ursachen, Formen, Prophylaxe, Diagnose/Therapie | CE, DS, MS |
| `bi-gk-lbw-nerven` | Nervensysteme | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Diffuses/zentrales/peripheres/vegetatives Nervensystem | DD, PM, IL (Neuron I11) [I11] |
| `bi-gk-lbw-verhalten` | Verhaltensbiologisches Praktikum | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Aggressions-, Revier-, Lernverhalten; Grillen, Kleinsäuger, Kampffische; Beobachten/Experimentieren | SW Verhaltensdauer, BC Ethogramm, DS [SW] |
| `bi-gk-lbw-gentechnik` | Grüne Gentechnik | gesperrt | 10 **Ident<13** | CP, DS, PM, FC | ergänzen | Grüne Gentechnik: Züchtungsziele, Methoden, transgene Pflanzen | DS, CP, PM [(Ident<13 Pflicht)] |

### Jahrgangsstufe 11 Leistungskurs (LK 11)

#### Zellen, Gewebe und Organe und deren funktionsbezogene Differenzierung (lb1)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-lk11-lb1-zellen` | Zellen, Gewebe und Organe | gesperrt | 113 | PM, CP, MS, FC, CM | ergänzen | Organisationsstufen; Grundbauplan von Zellen: Procyte/Eucyte; Mikroskopieren/Zeichnen | IL (I01, I02), W4, DD [I01, I02, W4] |
| `bi-lk11-lb1-organellen` | Zellorganellen und Kompartimente | leer | 0 | - | neu bauen | Organellen/Kompartimente (Zellwand: Zellulose, Textur, Tüpfel, Plasmodesmen; Plasmalemma, Tonoplast, ER, Dictyosom) | IL (I01), PM, DD [I01] |
| `bi-lk11-lb1-gewebe` | Gewebe und Organbildung | leer | 0 | - | neu bauen | Pflanzengewebe: Bildungs-, Grund-, Abschluss-, Leit-, Festigungsgewebe; Vegetationskegel; Präparieren/Zeichnen | IL (Querschnitte Bild offen), PM Gewebe↔Funktion, W4 [I-Querschnitt offen, W4] |
| `bi-lk11-lb1-procyte` | Procyte und Eucyte | leer | 0 | - | neu bauen | Procyte (Eubacteria, Cyanobacteria) vs. Eucyte (Tier-/Pflanzenzelle) | IL (Bakterium I02, Zelle I01), DD Matrix [I01, I02] |
| `bi-lk11-lb1-gewebe-zyklus` | Bildungsgewebe und Zellzyklus | leer | 0 | - | neu bauen | Bildungsgewebe, Zellzyklus, Wachstumsformen (Hinweis: überschneidet lk11-lb1-zyklus-kontrolle) | DS Zellzyklus, IL (Mitose I15), W7 [I15, W7] |
| `bi-lk11-lb1-membran` | Biomembran detailliert | leer | 0 | - | neu bauen | Biomembran: Lipide, Flüssig-Mosaik-Modell (Singer, Nicholson), Aquaporine, Kompartimentierung | IL (Membranschema Bild offen), PM [I-Membran offen] |
| `bi-lk11-lb1-transport` | Wasserpotenzial und Membrantransport | leer | 0 | - | neu bauen | Wasserpotenzial, Diffusion/Osmose (Brownsche Bewegung, Druck), passiv/aktiv, Endo-/Exocytose; Plasmolyse/Deplasmolyse | PS, CD, CE, W4 [CD, W4] |
| `bi-lk11-lb1-genregulation` | Operon und eukaryotische Genregulation | leer | 0 | - | neu bauen | Operonmodell (Jacob, Monod), eukaryotische Regulation (TATA-Box, Transkriptionsfaktoren, Methylierung, Histonmodifikation, RNA-Interferenz), Exon/Intron, Spleißen | DS Operon-Zustände (induzierbar/reprimierbar), CE, PM |
| `bi-lk11-lb1-enzyme` | Enzymatik vertieft | leer | 0 | - | neu bauen | Enzyme als Katalysatoren: Aktivierungsenergie (Energieverlaufsdiagramm), Enzym-Substrat-Komplex, Klassifizierung, Temperatur/pH/Schwermetall, Hemmung; Experimente (Katalase, Urease) | CD, CC, DD, MR (Gasvolumen) [CD] |
| `bi-lk11-lb1-kompartimente` | Kompartimente und Membranfluss | leer | 0 | - | neu bauen | Kompartimente und Membranfluss (Hinweis: überschneidet lk11-lb1-organellen) | IL (I01), DS Vesikelweg [I01] |
| `bi-lk11-lb1-signal` | Zelluläre Signalaufnahme | leer | 0 | - | neu bauen | Zelluläre Signalaufnahme: Rezeptor, Ligand, Second messenger | DS Kaskade, PM |
| `bi-lk11-lb1-zyklus-kontrolle` | Kontrolle des Zellzyklus | leer | 0 | - | neu bauen | Kontrolle des Zellzyklus (Checkpoints, Cycline) | DS, CE, CD |
| `bi-lk11-lb1-apoptose` | Programmierter Zelltod | leer | 0 | - | neu bauen | Programmierter Zelltod: Ablauf, Bedeutung | DS, CE, PM |
| `bi-lk11-lb1-stammzellen` | Stammzellen und Potenz | leer | 0 | - | neu bauen | Stammzellen und Potenz (toti-/pluri-/multipotent) | DD, PM, CE |
| `bi-lk11-lb1-gewebearten` | Gewebearten im Vergleich | leer | 0 | - | neu bauen | Gewebearten im Vergleich (Hinweis: überschneidet lk11-lb1-gewebe) | DD Matrix, PM |
| `bi-lk11-lb1-organ` | Organbildung und Arbeitsteilung | leer | 0 | - | neu bauen | Organbildung und Arbeitsteilung (Hinweis: überschneidet lk11-lb1-gewebe) | DD, DS |
| `bi-lk11-lb1-mikroskopie` | Licht- und Elektronenmikroskopie | leer | 0 | - | neu bauen | Licht- vs. Elektronenmikroskopie: Auflösung, Vergrößerung, Präparation | W4, PS Vergrößerung, RM, CP [W4] |
| `bi-lk11-lb1-wasser` | Wasserhaushalt der Zelle | leer | 0 | - | neu bauen | Wasserhaushalt der Zelle (Hinweis: überschneidet lk11-lb1-transport) | CD, PS [CD] |
| `bi-lk11-lb1-ion` | Ionengradienten und Potenziale | leer | 0 | - | neu bauen | Ionengradienten und Potenziale (Vorbereitung Neurophysiologie) | CD, CE, PM [CD] |
| `bi-lk11-lb1-protein` | Proteintrafficking | leer | 0 | - | neu bauen | Proteintrafficking: Signalpeptid, ER–Golgi–Zielort | DS, PM |
| `bi-lk11-lb1-cytoskelett-bewegung` | Zytoskelett und Zellbewegung | leer | 0 | - | neu bauen | Zytoskelett und Zellbewegung: Mikrotubuli, Aktinfilamente, Motorproteine | IL (Zelle I01), PM, CE [I01] |
| `bi-lk11-lb1-vergleich-pro-eu` | Vergleich Pro- und Eucyte vertieft | leer | 0 | - | neu bauen | Vergleich Pro- und Eucyte vertieft (Hinweis: überschneidet lk11-lb1-procyte, evtl. zusammenlegen) | DD Matrix, IL I01/I02 [I01, I02] |

#### Assimilation und Dissimilation – Redoxprozesse zellulärer Strukturen (lb2, 40 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-lk11-lb2-stoffwechsel` | Assimilation und Dissimilation | gesperrt | 116 | PM, CP, DS, FC, CM | ergänzen | Stoffwechsel Überblick: auto-/heterotrophe Assimilation, Dissimilation | DD, DS, PM |
| `bi-lk11-lb2-fotosynthese` | Fotosynthese – Licht- und Calvin-Reaktionen | leer | 0 | - | neu bauen | Lichtsammelkomplexe, Antennenpigmente, Spektren, Tracer-Methode (Calvin), Primärreaktion (Modell), Sekundärreaktion, C3/C4, Fotosyntheserate (Experimente) | IL (I14), CD, DS, EQ [I14, CD] |
| `bi-lk11-lb2-c3c4` | C3-, C4- und CAM-Pflanzen | leer | 0 | - | neu bauen | C3-, C4-, CAM-Pflanzen: Vergleich (Hinweis: überschneidet lk11-lb2-c4-cam) | DD Matrix, CD Tagesgang, PM [CD] |
| `bi-lk11-lb2-atmung` | Zellatmung vertieft | leer | 0 | - | neu bauen | Zellatmung vertieft: Glykolyse, Acetyl-CoA, Citratzyklus, Atmungskette; Energiebilanz | DS, DD, EQ, BC ATP-Bilanz |
| `bi-lk11-lb2-chemosynthese` | Chemosynthese | leer | 0 | - | neu bauen | Chemosynthese: Nitrit-/Nitratbakterien, Reaktionsgleichungen; Vergleich mit Fotosynthese | EQ, DD, PM |
| `bi-lk11-lb2-gaerung` | Gärung im Vergleich zur Atmung | leer | 0 | - | neu bauen | Gärung: alkoholisch/Milchsäure; Energiebilanz; Vergleich zur Atmung (Hinweis: identischer Titel wie lk11-lb2-gaerung-vergleich) | EQ, SW, CD [SW, CD] |
| `bi-lk11-lb2-heterotroph` | Heterotrophe Assimilation und Verdauung | leer | 0 | - | neu bauen | Heterotrophe Assimilation, Verdauung, Enzyme in Verdauungsabschnitten; Hydrolyse-Versuche | IL (Digestive I05), PM, DD [I05] |
| `bi-lk11-lb2-licht` | Lichtreaktion detailliert | leer | 0 | - | neu bauen | Lichtreaktion detailliert: Fotosysteme I/II, Fotolyse, ATP-/NADPH-Bildung, Chemiosmose | DS, IL (Thylakoid Bild offen), PM [I-Thylakoid offen] |
| `bi-lk11-lb2-calvin` | Calvin-Zyklus detailliert | leer | 0 | - | neu bauen | Calvin-Zyklus detailliert: Carboxylierung, Reduktion, Regeneration | DS, EQ, VT (C-Atome zählen) |
| `bi-lk11-lb2-photorespiration` | Photorespiration | leer | 0 | - | neu bauen | Photorespiration (Oxygenase-Aktivität RubisCO), C4/CAM als Lösung | CE, DD |
| `bi-lk11-lb2-atmungskette` | Atmungskette und Chemiosmose | leer | 0 | - | neu bauen | Atmungskette und Chemiosmose (Protonengradient, ATP-Synthase) | IL (Mitochondrion Bild offen), DS, CE [I-Mito offen] |
| `bi-lk11-lb2-gaerung-vergleich` | Gärung im Vergleich zur Atmung | leer | 0 | - | neu bauen | Gärung im Vergleich zur Atmung (Duplikat zu lk11-lb2-gaerung) | wie gaerung [(zusammenlegen)] |
| `bi-lk11-lb2-c4-cam` | C4 und CAM im Vergleich | leer | 0 | - | neu bauen | C4 und CAM im Vergleich (Duplikat-Nähe zu lk11-lb2-c3c4) | wie c3c4 [(zusammenlegen)] |
| `bi-lk11-lb2-energiefluss-zelle` | Energiefluss in der Zelle | leer | 0 | - | neu bauen | Energiefluss in der Zelle (ATP-Zyklus, Kopplung) | DS, BC, CE |
| `bi-lk11-lb2-redox-bilanz` | Redoxbilanz von Stoffwechselwegen | leer | 0 | - | neu bauen | Redoxbilanz von Stoffwechselwegen | EQ, DD |
| `bi-lk11-lb2-enzyme-regulation` | Enzymregulation im Stoffwechsel | leer | 0 | - | neu bauen | Enzymregulation im Stoffwechsel (Endprodukthemmung, allosterisch) | CE, DS, CD [CD] |

#### Ökologie und Nachhaltigkeit (lb3, 35 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-lk11-lb3-oekologie` | Ökologie und Nachhaltigkeit | gesperrt | 114 | PM, CP, MS, FC, CM | ergänzen | Biotop–Biozönose, abiotische/biotische Faktoren, Nische, ökologische Potenz | DD, PM, CD |
| `bi-lk11-lb3-populationen` | Populationen und nachhaltige Nutzung | leer | 0 | - | neu bauen | Populationsparameter, dichteabhängige/-unabhängige Faktoren, R-/K-Strategen, ideale Population | CD, BC, DD [CD] |
| `bi-lk11-lb3-population-modelle` | Populationswachstum und Lotka-Volterra | leer | 0 | - | neu bauen | Exponentielles/logistisches Wachstum, Lotka-Volterra-Regeln | CD Kurven zeichnen, CC Kapazität, PS r/K [CD] |
| `bi-lk11-lb3-kreislauf` | C- und N-Kreislauf | leer | 0 | - | neu bauen | Kohlenstoff- und Stickstoffkreislauf (Nitrifikation/Denitrifikation) | DS, PM, IL (Schema Bild offen, Lizenz prüfen) |
| `bi-lk11-lb3-landwirtschaft` | Monokultur, Fußabdruck und Schädlinge | leer | 0 | - | neu bauen | Monokultur, ökologischer Fußabdruck, Schädlingsbekämpfung, Insektensterben | CE, BC, CP |
| `bi-lk11-lb3-naturschutz` | Naturschutz, Klima und Renaturierung | leer | 0 | - | neu bauen | Naturschutz, Klima, Renaturierung, Wiederansiedlung, Hormon-artige Substanzen in der Umwelt | CE, CP, MS |
| `bi-lk11-lb3-population-wachstum` | Populationswachstum und Modelle | leer | 0 | - | neu bauen | Populationswachstum und Modelle (Duplikat-Nähe zu population-modelle) | wie population-modelle [(zusammenlegen)] |
| `bi-lk11-lb3-konkurrenz-experiment` | Konkurrenz und Experimente | leer | 0 | - | neu bauen | Konkurrenz und Experimente (Gause, Konkurrenzausschluss) | CD, CE, BC [CD] |
| `bi-lk11-lb3-stoffkreislaufe` | Stoffkreisläufe C und N | leer | 0 | - | neu bauen | Stoffkreisläufe C und N (Duplikat zu lk11-lb3-kreislauf) | wie kreislauf [(zusammenlegen)] |
| `bi-lk11-lb3-energiefluss-oeko` | Energiefluss im Ökosystem | leer | 0 | - | neu bauen | Energiefluss im Ökosystem: Nahrungspyramide, Energieentwertung, Trophiestufen, Nahrungsnetz | W3, BC Pyramide, PC, VT Wirkungsgrad [W3] |
| `bi-lk11-lb3-nachhaltige-nutzung` | Nachhaltige Nutzung von Ressourcen | leer | 0 | - | neu bauen | Nachhaltige Nutzung von Ressourcen (Ökosystemmanagement, Forst/Acker) | CP, CE, BC |
| `bi-lk11-lb3-klimawandel` | Klimawandel und Ökosysteme | leer | 0 | - | neu bauen | Klimawandel und Ökosysteme (Treibhauseffekt, Folgen) | CD, CE, MS [CD] |
| `bi-lk11-lb3-naturschutzstrategien` | Naturschutzstrategien | leer | 0 | - | neu bauen | Naturschutzstrategien: geschützte Biotope, Renaturierung, Wiederansiedlung | CP, MS, PM |
| `bi-lk11-lb3-biodiversitaet-schutz` | Biodiversität schützen und bewerten | leer | 0 | - | neu bauen | Biodiversität schützen und bewerten (Wert von Biodiversität) | CP, BC, MS |

#### Wahlbereiche (lbw)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-lk11-lbw-wueste` | Leben in der Wüste | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Wüste: diurnaler Säurerhythmus, Oxidationswasser, Wasserhaushalt-Strategien | CD Tagesgang, PM, CE [CD] |
| `bi-lk11-lbw-urban` | Urbane Ökologie | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Urbane Ökologie: Stadtgliederung, Biotope, Stadtklima, Synanthropie | DD, PM, MR |
| `bi-lk11-lbw-bioindikation` | Bioindikation | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Bioindikation: Flechtenkartierung, Gewässergüte, Zeigerarten | W5, DD, BC [W5] |
| `bi-lk11-lbw-invasiv` | Invasive Arten und deren Einfluss auf Ökosysteme | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Invasive Arten: Neophyten, Einwanderungsmechanismen, Folgen in Nahrungsnetzen | CE, W3, MS [W3] |
| `bi-lk11-lbw-rohstoffe` | Nachwachsende Rohstoffe | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Nachwachsende Rohstoffe: Fasern, Pflanzenöle, Holz; Zellwandstruktur | PM, CP, DD |
| `bi-lk11-lbw-energie` | Energiehaushalt des Menschen | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Energiehaushalt des Menschen: Grund-, Arbeits-, Freizeitumsatz, respiratorischer Quotient, kalorisches Äquivalent; Berechnungen | VT Berechnung, BC, PC, EQ [VT] |

### Jahrgangsstufe 12 Leistungskurs (LK 12)

#### Grundlagen, Anwendungen und Perspektiven der Genetik (lb1)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-lk12-lb1-genetik` | Genetik | gesperrt | 10 **Ident<13** | CP, DS, PM, FC | ergänzen | Konstanz und Variabilität: Mutation/Modifikation, inter-/intrachromosomale Rekombination, gekoppelte/nicht gekoppelte Erbgänge | W1 Punnett (inkl. Kopplung), CE, DS [W1 (Ident<13 Pflicht)] |
| `bi-lk12-lb1-dna` | DNA, Gene und Proteinbiosynthese | leer | 0 | - | neu bauen | DNA, Gene, Proteinbiosynthese (Vertiefung, Prokaryot/Eukaryot-Vergleich) | W6, DS [W6] |
| `bi-lk12-lb1-anwendung` | Anwendungen und ethische Perspektiven | leer | 0 | - | neu bauen | Anwendungen und ethische Perspektiven der Genetik | CP, MS |
| `bi-lk12-lb1-vererbung` | Kopplung, Blutgruppen und Rekombination | leer | 0 | - | neu bauen | Kopplung, Blutgruppen, Rekombination (Crossing-over, Genkarten) | W1, W2, VT Rekombinationshäufigkeit [W1, W2] |
| `bi-lk12-lb1-humangenetik` | Humangenetik-Techniken und Erbkrankheiten | leer | 0 | - | neu bauen | Stammbaumanalyse, Karyogramm, autosomale/gonosomale Erbkrankheiten, Therapie, soziale Integration | W2, IL (Karyogramm I19), W8 [W2, I19, W8] |
| `bi-lk12-lb1-krebs` | Krebs – Onkogene und personalisierte Medizin | leer | 0 | - | neu bauen | Krebs: Onkogene/Anti-Onkogene, unkontrollierte Zellteilung, personalisierte Medizin | DS, CE, PM |
| `bi-lk12-lb1-gentechnik` | Gentechnik – Vektoren und Verfahren | leer | 0 | - | neu bauen | Gentechnik: Vektoren, Transformation, Hybridisierung, Verfahren | DS, W6, W8 [W6, W8] |
| `bi-lk12-lb1-epigenetik` | Epigenetik und Genregulation | leer | 0 | - | neu bauen | Epigenetik und Genregulation (Methylierung, Histonmodifikation, RNA-Interferenz) | DS, PM, CE |
| `bi-lk12-lb1-entwicklungsgenetik` | Entwicklungsgenetik | leer | 0 | - | neu bauen | Entwicklungsgenetik (Homeobox, Morphogene) | CE, PM, DS |
| `bi-lk12-lb1-populationsgenetik` | Populationsgenetik | leer | 0 | - | neu bauen | Populationsgenetik: Allelfrequenzen, Hardy-Weinberg, Gendrift | VT Berechnung, BC, PS [VT, BC] |
| `bi-lk12-lb1-krebsgenetik` | Krebs als Generkrankung | leer | 0 | - | neu bauen | Krebs als Generkrankung (Duplikat-Nähe zu lk12-lb1-krebs) | wie krebs [(zusammenlegen)] |
| `bi-lk12-lb1-genomeditierung` | Genomeditierung Verfahren | leer | 0 | - | neu bauen | Genomeditierung (CRISPR/Cas) Verfahren und Ethik | DS, CP, W6 [W6] |
| `bi-lk12-lb1-diagnostik` | Molekularbiologische Diagnostik | leer | 0 | - | neu bauen | Molekularbiologische Diagnostik: PCR, Sequenzierung, Gelelektrophorese, Hybridisierung | W8 Gelbanden, DS PCR-Zyklus, W6 [W8, W6] |
| `bi-lk12-lb1-ethik-lk` | Ethik diskursiver Fallbeispiele | leer | 0 | - | neu bauen | Ethik diskursiver Fallbeispiele (Pro-/Kontra, Perspektivwechsel) | CP, MS |

#### Kommunikation zwischen Zellen (lb2)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-lk12-lb2-kommunikation` | Kommunikation zwischen Zellen | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Kommunikation zwischen Zellen Überblick (LK) | PM, DS, DD |
| `bi-lk12-lb2-signalwege` | Signaltransduktion und Zielzellen | leer | 0 | - | neu bauen | Signaltransduktion und Zielzellen | DS Kaskade, PM |
| `bi-lk12-lb2-stoerung` | Störungen der Zellkommunikation | leer | 0 | - | neu bauen | Störungen der Zellkommunikation (Neurotoxine, Pharmaka, Drogen, Endorphine) | CE, PM, MS |
| `bi-lk12-lb2-immun` | Immunbiologie vertieft | leer | 0 | - | neu bauen | Immunbiologie vertieft: unspezifisch/spezifisch, humoral/zellulär, Immungedächtnis, Transplantation, Impfungen | DS, IL (I17), PM [I17] |
| `bi-lk12-lb2-neuro` | Neurophysiologie vertieft | leer | 0 | - | neu bauen | Neurophysiologie: primäre/sekundäre Sinneszellen, Rezeptorpotenzial, Ruhe-/Aktionspotenzial (Alles-oder-Nichts, Na+/K+-Pumpe), Erregungsleitung, Synapsen, Summation, neuronale Plastizität; Potenzialmessung | IL (I11, I12), CD Aktionspotenzial/Summation, CC, DS [I11, I12, CD] |
| `bi-lk12-lb2-signaltransduktion` | Signaltransduktion Kaskaden | leer | 0 | - | neu bauen | Signaltransduktion: Kaskaden (Duplikat-Nähe zu signalwege) | wie signalwege [(zusammenlegen)] |
| `bi-lk12-lb2-hormonachsen` | Hormonachsen und Feedback | leer | 0 | - | neu bauen | Hormonachsen und Feedback: Hypothalamus-Hypophysen-System, Regelkreis | DS, CD, DD [CD] |
| `bi-lk12-lb2-immun-spezifisch` | Spezifische Immunantwort vertieft | leer | 0 | - | neu bauen | Spezifische Immunantwort vertieft (T-/B-Zellen, Antikörper, Gedächtnis) | DS, PM, IL I17 [I17] |
| `bi-lk12-lb2-immun-unspezifisch` | Unspezifische Abwehr vertieft | leer | 0 | - | neu bauen | Unspezifische Abwehr vertieft (Barrieren, Phagocytose, Entzündung) | DS, PM |
| `bi-lk12-lb2-synapse-integration` | Synaptische Integration | leer | 0 | - | neu bauen | Synaptische Integration: räumliche/zeitliche Summation, Hemmung, Transmitter | CD, IL I12, CE [I12, CD] |
| `bi-lk12-lb2-sinnesphysio` | Sinnesphysiologie | leer | 0 | - | neu bauen | Sinnesphysiologie: Rezeptorpotenzial, Adaptation, Sinneszellen | CD, PM, IL (Auge/Ohr I03) [I03, CD] |
| `bi-lk12-lb2-stoerungen` | Pathophysiologie der Kommunikation | leer | 0 | - | neu bauen | Pathophysiologie der Kommunikation (Störungen, EEG/EMG) | CE, PM, CD |
| `bi-lk12-lb2-pharmakologie` | Angriffspunkte von Wirkstoffen | leer | 0 | - | neu bauen | Angriffspunkte von Wirkstoffen (Synapse, Rezeptor) | IL I12, PM, CE [I12] |

#### Verhalten von Tier und Mensch (lb3)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-lk12-lb3-verhalten` | Verhalten von Tier und Mensch | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Methoden/Bedeutung der Verhaltensbiologie; endogen/exogen, proximat/ultimat, adaptiver Wert, Ethogramm | PM, CE, DS |
| `bi-lk12-lb3-lernen` | Lernen und Verhaltensanpassung | leer | 0 | - | neu bauen | Lernen und Verhaltensanpassung; Individualentwicklung, sensible Phasen, Eltern-Kind-Beziehung | PM, CE, CD Lernkurve [CD] |
| `bi-lk12-lb3-sozial` | Sozialverhalten und Kommunikation | leer | 0 | - | neu bauen | Sozialverhalten und Kommunikation (Primaten, Kosten-Nutzen-Analyse, Fitnessmaximierung) | BC, CE, PM |
| `bi-lk12-lb3-ethologie-methoden` | Methoden der Verhaltensbiologie | leer | 0 | - | neu bauen | Methoden der Verhaltensbiologie: vorurteilsfreies Beobachten, Ethogramm, Tierschutz | DS, MS, SW [SW] |

#### Biodiversität und ihre Entstehung (lb4, 20 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-lk12-lb4-biodiversitaet` | Biodiversität und ihre Entstehung | gesperrt | 116 | PM, CP, MS, FC, CM | ergänzen | Populationsgenetischer Artbegriff, Wert der Biodiversität | PM, CE, MS |
| `bi-lk12-lb4-artbildung` | Artbildung und Selektion | leer | 0 | - | neu bauen | Mutation/Rekombination, Selektion/Isolation, Migration/Gendrift, Koevolution; Progression/Spezialisierung | CE, W9, BC [W9] |
| `bi-lk12-lb4-schutz` | Erhalt der Biodiversität | leer | 0 | - | neu bauen | Erhalt der Biodiversität | CP, MS |
| `bi-lk12-lb4-gendrift` | Gendrift, Migration und Radiation | leer | 0 | - | neu bauen | Gendrift, Migration, adaptive Radiation, Einnischung | BC, PS Populationsgröße, CE [BC] |
| `bi-lk12-lb4-progression` | Progression und Spezialisierung | leer | 0 | - | neu bauen | Progression (Wasserunabhängigkeit, Gewebedifferenzierung, Herz-Kreislauf-, Nervensysteme) und Spezialisierung | DD, PM, CE |
| `bi-lk12-lb4-abgrenzung` | Sozialdarwinismus und Wissenschaftsabgrenzung | leer | 0 | - | neu bauen | Sozialdarwinismus, Gouldsche Theorie, Abgrenzung nicht-naturwissenschaftlicher Auffassungen | CP, MS, CE |
| `bi-lk12-lb4-phylogenie` | Molekulare Homologien und Stammbäume | leer | 0 | - | neu bauen | Molekulare Homologien, Nukleinsäuresequenzvergleich, DNA-Hybridisierung, Stammbäume (ursprüngliche/abgeleitete Merkmale) | W9, W6, BC [W9, W6] |
| `bi-lk12-lb4-mensch` | Stammesgeschichte und kulturelle Evolution | leer | 0 | - | neu bauen | Fossiliengeschichte, Stammbäume, Verbreitung, kulturelle Evolution, Variabilität des modernen Menschen (Antirassismus) | NL, W9, CE, MS [NL, W9] |

#### Systematisierung und Vernetztheit (lb5, 14 Ustd. laut Lehrplan)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-lk12-lb5-systematik` | Systematisierung und Vernetztheit | gesperrt | 114 | PM, CP, DS, FC, CM | ergänzen | Ebenen biologischer Systeme: Zelle–Organismus–Ökosystem; Stoff- und Energiewechsel | DD, DS, PM |
| `bi-lk12-lb5-ebenen` | Organisationsebenen des Lebendigen | leer | 0 | - | neu bauen | Organisationsebenen: Proteine–Biomembran–Kompartimente–Organelle; Zelle–Gewebe–Organ–Organismus–Population | DS, DD |
| `bi-lk12-lb5-vernetzung` | Stoff- und Energiefluss vernetzen | leer | 0 | - | neu bauen | Stoff- und Energiefluss vernetzen (Atmosphäre, Nahrungsbeziehungen, Dynamik) | W3, DD, DS [W3] |
| `bi-lk12-lb5-stoffwechsel-vergleich` | Foto-/Chemosynthese, Atmung und Gärung vernetzen | leer | 0 | - | neu bauen | Foto-/Chemosynthese, Atmung/Gärung, Auto-/Heterotrophie vernetzen | DD Matrix, EQ, PM |
| `bi-lk12-lb5-organisationsebenen` | Organisationsebenen vernetzen | leer | 0 | - | neu bauen | Organisationsebenen vernetzen (Duplikat-Nähe zu lb5-ebenen) | wie ebenen [(zusammenlegen)] |
| `bi-lk12-lb5-systembiologie` | Systembiologie und Modelle | leer | 0 | - | neu bauen | Systembiologie und Modelle (Regelkreise, Rückkopplung, Modellbildung) | CD, DD, CE [CD] |

#### Wahlbereiche (lbw)

| ID | Titel | Status | Ident. | Ist-Interaktionen | Plan | Ziel-Inhalte (Lehrplan) | Vorschlag Interaktionen / Bild / Widget |
|---|---|---|---|---|---|---|---|
| `bi-lk12-lbw-allergie` | Allergien und Autoimmunkrankheiten | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Allergene, Allergietypen, Autoimmunkrankheiten (Diabetes Typ I), Diagnose/Therapie | DS, PM, CE |
| `bi-lk12-lbw-stoffwechsel` | Evolution des Stoffwechsels | gesperrt | 116 | PM, CP, DS, FC, CM | ergänzen | Evolution des Stoffwechsels: Proto-/Eobionten, Endosymbiontenhypothese, Chemo-/Fotosynthese, Gärung/Atmung, Oparin/Miller/Fox | DS Zeitleiste, PM, CE |
| `bi-lk12-lbw-gefaess` | Praktikum Gefäßpflanzen | gesperrt | 134 | PM, CP, FC, CM | ergänzen | Praktikum Gefäßpflanzen: Anatomie/Morphologie, Bestimmung, Inhaltsstoffe, Angepasstheit (Licht, Wasser) | W5, W4, PM [W5, W4] |
| `bi-lk12-lbw-verhalten` | Verhaltensbiologisches Praktikum | gesperrt | 135 | PM, CP, FC, CM | ergänzen | Verhaltensbiologisches Praktikum (Aggression, Revier, Lernen) | SW, BC, DS [SW] |
| `bi-lk12-lbw-gentechnik` | Arbeitstechniken in der Genetik | gesperrt | 10 **Ident<13** | CP, DS, PM, FC | ergänzen | Arbeitstechniken: DNA-Isolation, Gelelektrophorese, PCR, Sequenzierung, Hybridisierung, Genlabor | W8, DS, PM [W8 (Ident<13 Pflicht)] |

## 2. Bildliste (Wikimedia Commons)

**Prüfmethode:** Titel, Lizenz (`LicenseShortName`) und Urheber (`Artist`) jeder Datei wurden am 10.12.2026 über die Commons-API (`extmetadata`, entspricht den Angaben der Dateiseite) abgefragt. Es wurde **keine Datei heruntergeladen**; ob Nummern/Linien sichtbar sind, ergibt sich nur aus Dateinamen („blank“, „numbers“, „unlabeled“, „no labels“). Vor dem Einbau (B1/B2) je Datei: Dateiseite öffnen, Beschriftungsstatus und Lizenzbaustein bestätigen, Slot-Koordinaten in Prozent bestimmen, Eintrag in `public/anatomy/ATTRIBUTION.md` und `anatomyAssets.ts` im bestehenden Format (Titel, Autor, Lizenz, Quelle, Lizenzlink, ShareAlike-Hinweis; Datei unverändert, Drop-Felder nur UI-Overlay).

Lizenzen im Vorschlag: nur Public Domain, CC0, CC BY, CC BY-SA. Bei CC BY / CC BY-SA muss die `figcaption` Autor, Titel, Lizenz und Link zeigen (wie bisher via `AnatomyAsset.attribution`).

| Code | Verwendung | Commons-Datei | Lizenz | Urheber | Beschriftungsstatus | in `public/anatomy`? | Teile / Labels für Drop-Felder |
|---|---|---|---|---|---|---|---|
| I01 | Zelle tierisch/pflanzlich, Vergleich (K6 LB5, GK11/LK11 LB1, Zytoskelett) | [Simple diagram of animal cell (blank).svg](https://commons.wikimedia.org/wiki/File:Simple_diagram_of_animal_cell_(blank).svg)<br>[Simple diagram of animal cell (numbers).svg](https://commons.wikimedia.org/wiki/File:Simple_diagram_of_animal_cell_(numbers).svg)<br>[Simple diagram of plant cell (blank).svg](https://commons.wikimedia.org/wiki/File:Simple_diagram_of_plant_cell_(blank).svg)<br>[Simple diagram of plant cell (numbers).svg](https://commons.wikimedia.org/wiki/File:Simple_diagram_of_plant_cell_(numbers).svg)<br>[Differences between simple animal and plant cells (blank).svg](https://commons.wikimedia.org/wiki/File:Differences_between_simple_animal_and_plant_cells_(blank).svg)<br>[Differences between simple animal and plant cells (numbers).svg](https://commons.wikimedia.org/wiki/File:Differences_between_simple_animal_and_plant_cells_(numbers).svg) | CC BY 4.0 | domdomegg | blank + numbers (Nummern-Variante dient als Zielmarker) | Nein | Zellkern, Zellmembran, Zellwand, Chloroplast, Vakuole, Mitochondrium, ER, Golgi, Ribosomen, Zellplasma (Nummernbelegung beim Einbau gegen die (en)-Variante abgleichen) |
| I02 | Bakterium, Virus, Hefezelle (K7 LB1, LK11 Procyte/Eucyte) | [Simple diagram of bacterium (blank).svg](https://commons.wikimedia.org/wiki/File:Simple_diagram_of_bacterium_(blank).svg)<br>[Simple diagram of bacterium (numbers).svg](https://commons.wikimedia.org/wiki/File:Simple_diagram_of_bacterium_(numbers).svg)<br>[Simple diagram of virus (blank).svg](https://commons.wikimedia.org/wiki/File:Simple_diagram_of_virus_(blank).svg)<br>[Simple diagram of virus (numbers).svg](https://commons.wikimedia.org/wiki/File:Simple_diagram_of_virus_(numbers).svg)<br>[Simple diagram of yeast cell (blank).svg](https://commons.wikimedia.org/wiki/File:Simple_diagram_of_yeast_cell_(blank).svg) | CC BY 4.0 | domdomegg | blank + numbers | Nein | Bakterium: Kapsel, Zellwand, Membran, Plasma, Erbsubstanz, Geißel; Virus: Hülle, Erbsubstanz, Kapsid |
| I03 | Ohr (K8 LB1, LK12 Sinnesphysiologie) | [Anatomy of the Human Ear blank.svg](https://commons.wikimedia.org/wiki/File:Anatomy_of_the_Human_Ear_blank.svg)<br>[Ear internal anatomy numbered.svg](https://commons.wikimedia.org/wiki/File:Ear_internal_anatomy_numbered.svg) | CC BY 2.5 (blank); CC BY-SA 2.5 (numbered) | Chittka L, Brockmann A (blank); Patrick J. Lynch, Nummern Uwe Gille (numbered) | blank bzw. nummeriert | Nein | Ohrmuschel, Gehörgang, Trommelfell, Gehörknöchelchen, Schnecke, Bogengänge, Hörnerv, Ohrtrompete |
| I04 | Herz (K7 LB2) | [Heart numlabels.svg](https://commons.wikimedia.org/wiki/File:Heart_numlabels.svg)<br>[Conduction System of the Heart Unlabeled.jpg](https://commons.wikimedia.org/wiki/File:Conduction_System_of_the_Heart_Unlabeled.jpg) | CC BY-SA 3.0 (beide) | Wapcaplet; Andrewmeyerson | nummeriert bzw. unbeschriftet | Nein | Vorhöfe, Kammern, Klappen, Aorta, Lungenarterie, Hohlvene, Lungenvene (Nummern-Variante); Erregungsleitung (LK) |
| I05 | Verdauungssystem (K7 LB3, GK-Wahlbereich Energiehaushalt, LK11 heterotroph) | [Digestive system without labels.svg](https://commons.wikimedia.org/wiki/File:Digestive_system_without_labels.svg) | Public Domain | Mariana Ruiz (LadyofHats), Jmarchn | unbeschriftet | Nein | Mundhöhle, Speiseröhre, Magen, Leber, Gallenblase, Bauchspeicheldrüse, Dünndarm, Dickdarm, Enddarm (nur Frontalansicht; schmales Hochformat 351x821) |
| I06 | Harnsystem, Niere, Nephron (K7 LB3, GK/LK) | [Urinary System Large Unlabeled.jpg](https://commons.wikimedia.org/wiki/File:Urinary_System_Large_Unlabeled.jpg)<br>[Nephron blank.svg](https://commons.wikimedia.org/wiki/File:Nephron_blank.svg) | CC BY-SA 3.0; CC BY 3.0 | Andrewmeyerson; Yosi I | unbeschriftet bzw. blank | Nein | Niere, Harnleiter, Harnblase, Harnröhre; Nephron: Glomerulus, Tubulus, Sammelrohr |
| I07 | Haut (K7 LB3, K8 Haut als Sinnesorgan) | [Skin Layers Unlabeled.jpg](https://commons.wikimedia.org/wiki/File:Skin_Layers_Unlabeled.jpg)<br>[Skin blank.jpg](https://commons.wikimedia.org/wiki/File:Skin_blank.jpg) | CC BY-SA 3.0; Public Domain (US-Gov) | Andrewmeyerson; US-Gov | unbeschriftet | Nein | Oberhaut, Lederhaut, Unterhaut, Haar, Schweißdrüse, Talgdrüse, Tast-/Schmerzrezeptor |
| I08 | Insekt: Körpergliederung, Honigbiene/Ameise (K6 LB2) | [Scheme ant worker anatomy-numbered.svg](https://commons.wikimedia.org/wiki/File:Scheme_ant_worker_anatomy-numbered.svg) | Public Domain | Mariana Ruiz (LadyofHats) | nummeriert (sprachneutral) | Nein (bug-parts.svg liegt vor, hat aber englische Beschriftung, laut ATTRIBUTION nicht für Drop-Felder) | Kopf, Brust, Hinterleib, Fühler, Facettenauge, Beine, Flügelansatz, Stachel |
| I09 | Spinnentier (K6 LB2 und Wahlbereich Spinnen) | [Spider internal anatomy-numb.svg](https://commons.wikimedia.org/wiki/File:Spider_internal_anatomy-numb.svg) | CC BY 3.0 | John Henry Comstock / Pbroks13 (Ableitung „numb“) | nummeriert | Nein | Kopf-Brust-Stück, Hinterleib, Spinndrüsen, Herz, Fächerlunge (innen) |
| I10 | Kopffüßer / Weichtiere (K6 Wahlbereich) | [Composite diagram illustrating basic squid features, ventral aspect (blank).svg](https://commons.wikimedia.org/wiki/File:Composite_diagram_illustrating_basic_squid_features,_ventral_aspect_(blank).svg) | CC0 | Michael Vecchione, Clyde F.E. Roper u. a. | blank | Nein | Mantel, Arme, Fangarme, Auge, Trichter, Flosse |
| I11 | Neuron (K8, GK12/LK12 Neurophysiologie) | [Neuron CNS - no labels.png](https://commons.wikimedia.org/wiki/File:Neuron_CNS_-_no_labels.png)<br>[Derived Neuron schema with no labels.svg](https://commons.wikimedia.org/wiki/File:Derived_Neuron_schema_with_no_labels.svg) | CC BY-SA 3.0 (beide) | Selket u. a.; Dhp1080, svg-Adaption Actam | no labels | Nein | Dendriten, Zellkörper, Zellkern, Axon, Schwann-Zelle/Myelin, Ranvier-Schnürring, Endknöpfchen |
| I12 | Synapse (K8, GK12/LK12) | [Synapse blank.png](https://commons.wikimedia.org/wiki/File:Synapse_blank.png) | Public Domain | Jak | blank | Nein (nur 200x212 px, nur als Mini-Abbildung; für Neuro besser eigener Bildsatz suchen, siehe Hinweis unten) | Endknöpfchen, synaptischer Spalt, Vesikel, Rezeptoren, postsynaptische Membran |
| I13 | Lichtmikroskop (K6 LB5) | [Microscope-blank.svg](https://commons.wikimedia.org/wiki/File:Microscope-blank.svg) | CC BY 2.5 | User:Tomia | blank | Nein | Okular, Tubus, Objektivrevolver, Objektiv, Objekttisch, Blende, Spiegel/Lampe, Grob-/Feintrieb, Stativ |
| I14 | Chloroplast, Organellen (K6, K9, GK11/LK11 Fotosynthese) | [Chloroplast (teacher edition).svg](https://commons.wikimedia.org/wiki/File:Chloroplast_(teacher_edition).svg)<br>[Chloroplast DNA blank.svg](https://commons.wikimedia.org/wiki/File:Chloroplast_DNA_blank.svg) | CC0; CC BY-SA 3.0 | Kelvinsong | teacher edition (blank, mit separater -key-Datei) bzw. blank | Nein | äußere/innere Membran, Thylakoide, Granum, Stroma, DNA, Ribosomen |
| I15 | Mitosephasen (K10 LB1, LK11 Zellzyklus) | [Mitosis Stages - Numerical version.svg](https://commons.wikimedia.org/wiki/File:Mitosis_Stages_-_Numerical_version.svg) | CC BY-SA 4.0 | Ali Zifan | numerisch (Phasen nummeriert 1 bis n) | Nein | Prophase, Metaphase, Anaphase, Telophase, Interphase; als IL mit Phasennamen oder als Reihenfolge-Aufgabe (statt W7) |
| I16 | DNA-Replikation (K10 LB1, GK11, LK11) | [DNA replication blank.svg](https://commons.wikimedia.org/wiki/File:DNA_replication_blank.svg) | Public Domain | LadyofHats (Mariana Ruiz Villarreal) | blank | Nein | Helikase, Primase/Primer, DNA-Polymerase, Leitstrang, Folgestrang, Okazaki-Fragment, Replikationsgabel |
| I17 | Lymphknoten/Immunsystem (K7 LB2, GK12/LK12) | [Lymph Node Diagram Unlabeled.jpg](https://commons.wikimedia.org/wiki/File:Lymph_Node_Diagram_Unlabeled.jpg) | CC BY-SA 4.0 | Andrewmeyerson | unbeschriftet | Nein | Lymphknoten: Kapsel, Rinde, Mark, Lymphgefäße (zu- und abführend) |
| I18 | Arterie und Vene, Gefäßquerschnitte (K7 LB2) | [Artery Unlabeled.jpg](https://commons.wikimedia.org/wiki/File:Artery_Unlabeled.jpg)<br>[Vein Unlabeled.jpg](https://commons.wikimedia.org/wiki/File:Vein_Unlabeled.jpg) | CC BY-SA 3.0 (beide) | Andrewmeyerson | unbeschriftet | Nein | Tunica interna/media/externa (bzw. Innen-/Mittel-/Außenschicht), Lumen, Venenklappe |
| I19 | Karyogramm (K10 Humangenetik, LK12) | [Human karyotype with bands and sub-bands.png](https://commons.wikimedia.org/wiki/File:Human_karyotype_with_bands_and_sub-bands.png) | CC0 | Mikael Häggström | Chromosomen mit Bandenmuster; Nummerierung vorhanden (kein Spoiler bei Aufgaben „Anomalie erkennen“, nicht für Drop-Felder geeignet) | Nein | Als Lesebild: Trisomie 21 erkennen, Geschlechtschromosomen zählen (9684x16008 px, vor Einbau skalieren, aber Datei unverändert lassen: besser Ausschnitt per CSS) |
| I20 | Laubblatt-Querschnitt (K6 LB1, K9 LB1, GK11) | [Leaf anatomy universal.png](https://commons.wikimedia.org/wiki/File:Leaf_anatomy_universal.png) | Public Domain | Agnieszka Kwiecień, Nova (Ableitung) | Titel „universal“ deutet auf sprachneutral hin; **Beschriftung vor Einbau auf Dateiseite prüfen** (nicht gesichtet) | Nein | obere/untere Epidermis, Palisaden-/Schwammgewebe, Spaltöffnung, Leitbündel, Kutikula |
| I21 | Regenwurm (K6 LB2) | [Oligochaeta anatomy.svg](https://commons.wikimedia.org/wiki/File:Oligochaeta_anatomy.svg) | Public Domain | Reytan | **wahrscheinlich beschriftet** (Kandidat, Beschriftung prüfen) | Nein | Mundöffnung, Gürtel (Clitellum), Borsten, Darm, Bauchmark |
| I22 | Blüte (K6 LB1, K9 LB1) | [Mature flower diagram.svg](https://commons.wikimedia.org/wiki/File:Mature_flower_diagram.svg) | Public Domain | Mariana Ruiz (LadyofHats) | **beschriftet (englisch), daher für Drop-Felder ungeeignet**. Kein „blank“/„numbered“-Gegenstück auf Commons gefunden (versucht: -blank, -nolabels, Flower diagram blank) | Nein | OFFEN: in B1/B2 mit Abbildung ohne Text suchen (z. B. Fotos mit Nummern) oder Aufgaben ohne Bild (PM/DD) |
| I23 | Nahrungsnetz (Wald, Gewässer) | [Food web diagram.svg](https://commons.wikimedia.org/wiki/File:Food_web_diagram.svg) | CC0 | LadyofHats | Beschriftung unklar; nur Vorlage für W3-Layout, nicht als Aufgabenbild | Nein | Layout-Anregung; W3 zeichnet das Netz selbst (Organismenkarten sind Text/Emoji-frei oder aus Fotos) |
| I24 | Keimung (K9) | [Germination.svg](https://commons.wikimedia.org/wiki/File:Germination.svg) | CC BY-SA 3.0 | Kat1992 u. a. | Beschriftung (Sprachvarianten vorhanden); Basisdatei vor Einbau prüfen | Nein | Keimblätter, Keimwurzel, Keimspross; als W7-/IL-Kandidat |
| I25 | Generationswechsel Farn (K6 LB4) | [Alternation of generations in ferns.svg](https://commons.wikimedia.org/wiki/File:Alternation_of_generations_in_ferns.svg) | CC BY-SA 3.0 | Jeffrey Finkelstein | beschriftet, nicht für Drop-Felder | Nein | nur als Fachwissen-Abbildung |
| I26 | Kniegelenk, Meniskus (K7 LB4) | [Meniscus of the Knee Unlabeled.jpg](https://commons.wikimedia.org/wiki/File:Meniscus_of_the_Knee_Unlabeled.jpg) | CC BY-SA 4.0 | Andrewmeyerson | unbeschriftet | Nein | Oberschenkel, Schienbein, Kniescheibe, Meniskus, Bänder |
| I27 | Hefezelle (K9 Bier, GK-Gärung) | [Simple diagram of yeast cell (blank).svg](https://commons.wikimedia.org/wiki/File:Simple_diagram_of_yeast_cell_(blank).svg) | CC BY 4.0 | domdomegg | blank | Nein | Zellwand, Zellkern, Vakuole, Knospe |

**Zählung:** 43 Dateien auf Commons geprüft (Lizenz und Urheber über API bestätigt), davon 26 nach Dateiname als unbeschriftet/nummeriert für Drop-Felder geeignet (ohne Sicht auf das Bild); 17 sind Lesebilder, zu prüfen oder beschriftet.

**Bereits in `public/anatomy` (19 Dateien, Lizenz in `ATTRIBUTION.md`):** Forelle (Raver, PD), Fisch innere Organe (Gille, CC BY 2.5), Pfützen-Plankton (Collage), Vogel innere Organe (CC0), Federaufbau (Free use), Vogelschnäbel (Collage), Säuger-Atemweg (CC BY-SA 3.0), Gebiss Schema (CC BY 4.0), Raubtier-/Pferde-/Schweineschädel, Skelett oben und Achsenskelett (CC BY-SA), weibliche und männliche Geschlechtsorgane (CC BY-SA), Polis Athen (Geschichte), `bug-parts.svg` (CC0, nur nicht-spoilerfrei). Die Assets sind in `anatomyAssets.ts` hinterlegt (FISH_TROUT, FISH_ORGANS, POND_PLANKTON, BIRD_ORGANS, FEATHER_PARTS, TEETH_TYPES, LION/HORSE/PIG_SKULL, SKELETON_UPPER/AXIAL). Atemweg und Geschlechtsorgane werden direkt in `biologieK5NeuTopics.ts` bzw. `biologieMenschFortpflanzung.ts` eingebunden.

**Offen / nicht gefunden (kein freies „blank“-Bild mit Text-/Nummernfreiheit sicher bestätigt):** Blüte (I22), Auge (Querschnitt; vorhandene Commons-Diagramme „Schematic diagram of the human eye …“ sind beschriftet; die Strahlengang-Aufgaben laufen stattdessen über `rayDiagramTask`), Gehirn (Längsschnitt), Wurzel-/Stängelquerschnitt, Frosch/Lurch-Außenbau, Reptil, Hühnerei, See-Zonierung, Hormondrüsen-Übersicht, Zellmembran (Flüssig-Mosaik), Thylakoid/Mitochondrium-Innenansicht, Schädelvergleich Mensch/Menschenaffe, Gliedmaßenvergleich (Homologie). Für diese Themen: in B1 gezielt nach „numbered“/„blank“-Dateien suchen oder Aufgaben ohne Bild bauen. Selbst gezeichnete Schemata sind laut `ATTRIBUTION.md` ausgeschlossen.

**Hinweis Neuro:** Für Aktionspotenzial und Synapse reichen die gefundenen Mini-Bilder (I11, I12) für K8/GK; für LK-Neurophysiologie sind Potenzialkurve (curveDrawTask) und Schaltbild-Aufgaben (dragDropSlots) die bessere Wahl.

## 3. Widget-Lücken und Vorschläge

Bestehende Widgets, die viele Wünsche schon abdecken (nicht neu bauen): `stopwatchTask` (Puls, Atemfrequenz, Reaktionszeit, Gärrate), `curveDrawTask` (Enzymaktivität, Toleranzkurven, Populationskurven, Aktionspotenzial, Blutzucker-/Hormonkurven, Vergessenskurve), `rulerMeasureTask` und `meterReadTask` (Zellgröße am Maßstab, Thermometer, pH), `rayDiagramTask` (Strahlengang Auge, Kurz-/Weitsichtigkeit), `numberLineMultiTask` (Erdzeitalter, Hominiden-Zeitstrahl), `barChartTask`/`pieChartTask` (Messreihen, Nährstoffe, Atemluft), `treeDiagramTask` (Wahrscheinlichkeit Kreuzung), `equationStepsTask` (Brutto-/Reaktionsgleichungen), `imageLabelSlotsTask` (alle Beschriftungen), `causeEffectTask`/`pairMatchTask`/`clozeMultiTask`.

| Prio | Widget | Mechanik | Prüflogik | Themen (Anzahl, Beispiele) | Aufwand |
|---|---|---|---|---|---|
| P1 | **W1 Punnett-Quadrat / Kreuzungsschema** | Zwei Eltern-Genotypen wählen (Aa × Aa; Dihybrid AaBb × AaBb), Gameten ermitteln, 2x2- bzw. 4x4-Raster ausfüllen (Zellen anklicken, Genotyp per Buttons), danach Auszählen von Genotyp-/Phänotyp-Verhältnis; Modi: Raster vollständig, Eltern aus Nachkommen ableiten, Erwartungswert (Anzahl Nachkommen) | Genotyp-Strings normalisiert (Aa = aA), Teilpunkte je Zelle über `grade()`; Verhältnis als Zahlenpaar; deterministisch aus Seed erzeugte Kreuzungen (Dominanz, Intermediär, Kodominanz, Rückkreuzung, X-chromosomal) | K10 Mendel, Blutgruppen, Geschlecht; GK12 Mendel/Genetik; LK12 Kopplung (8 Themen im Katalog markiert; Beispiele: k10-lb1-mendel, k10-lb1-blutgruppen, k10-lb1-geschlecht, gk12-lb1-genetik) | M: 2 bis 3 Tage inkl. Tests (neuer `AnswerKind`, Eingabestate, Renderer, `emptyInput`-Eintrag) |
| P1 | **W2 Stammbaum-Analyse** | Stammbaum als SVG (Quadrat = männlich, Kreis = weiblich, ausgefüllt = merkmalstragend, Doppellinie = Partner); Aufgabentypen: Erbgang bestimmen (autosomal dominant/rezessiv, X-gebunden), Genotyp je markierter Person wählen, Wahrscheinlichkeit für das nächste Kind | Erzeugung aus Vorlagen mit festem Erbgang, Prüfung durch Konsistenzsuche über alle Genotypzuweisungen; Antwort Auswahl bzw. Genotyp-Auswahl je Person, Teilpunkte | K10 Humangenetik, Blutgruppen, Erbkrankheiten; GK12 Humangenetik; LK12 Humangenetik/Vererbung (7 Themen im Katalog markiert; Beispiele: k10-lb1-humangenetik, k10-lb1-blutgruppen, k10-lb1-erbkrankheiten, gk12-lb1-genetik) | L: 3 bis 4 Tage (SVG-Layout, Generator, Konsistenzprüfer) |
| P1 | **W3 Nahrungsnetz-/Nahrungsketten-Pfeile** | Organismenkarten in Reihen (Produzent, Konsument 1., 2., 3. Ordnung, Destruent), Pfeile durch Ziehen von Karte zu Karte zeichnen (Pfeil = „wird gefressen von“ / Energiefluss), Pfeile löschen; Varianten: fehlende Pfeile ergänzen, Netz prüfen und „Was passiert bei Ausfall von X?“ als Folgefrage | Kantenmenge = Sollmenge (Teilpunkte je richtiger Kante, Abzug für falsche Kante); Richtung zählt; Szenarien aus kuratierten Netzen (Wald, See, Wiese, Acker) | K5 Fische, K6 Nahrung, K9 Nahrungsketten/Gewässer, GK11 Kreislauf, LK11 Energiefluss, LK11 invasiv, LK12 vernetzen (7 Themen im Katalog markiert; Beispiele: k5-lb2-fische-lebensraum, k6-lb4-nahrung, k9-lb2-nahrungskette, gk11-lb3-kreislauf) | M bis L: 3 Tage (Graph-Editor, Hit-Testing der Pfeile) |
| P2 | **W4 Mikroskop** | Interaktives Mikroskop: Okular (z. B. 10x) und Objektiv (4x/10x/40x) wählen, Gesamtvergrößerung berechnen/prüfen, Grob-/Feintrieb-Regler (Unschärfe-Filter), Objekt zentrieren, Skalenanzeige, Zellgröße aus Sehfeld schätzen | Gesamtvergrößerung exakt; Fokus innerhalb Toleranz; Größenangabe mit Toleranzbereich; Bedienreihenfolge (kleinste Vergrößerung zuerst) als Sortierung | K6 Mikroskop, Pfütze; K7 Mikroben; K9 Blatt/Wurzel; GK11 Praktikum/Osmose; LK11 Mikroskopie (15 Themen im Katalog markiert; Beispiele: k6-lb5-mikroskop, k6-lbw-pfuetze, k7-lb1-mikroben, k7-lbw-mikroben) | M: 2 bis 3 Tage (SVG-Szene, Filter) |
| P2 | **W5 Dichotomer Bestimmungsschlüssel** | Dichotomer Schlüssel als Entscheidungsbaum: Beschreibung/Foto einer Art, Lerner klickt je Schlüsselnummer a/b bis zur Art; auch Bestimmungsweg ordnen oder Fehlerstelle finden | Bestimmungsweg = Pfad-Gleichheit, Teilpunkte je richtiger Entscheidung; Schlüsseldaten je Gruppe (Wirbeltiere, Lurche, Kriechtiere, Vögel, Laubbäume, Pflanzenfamilien, Wasserorganismen) | K5 Lurche/Kriechtiere/Vögel/Wirbeltiere, K6 Familien/Bestimmung/Bäume, K9 Bestimmung/Wiese/Pilze, LK11 Bioindikation, LK12 Gefäßpflanzen (20 Themen im Katalog markiert; Beispiele: k5-lb2-fische, k5-lb3-lurche, k5-lb4-kriechtiere, k5-lb4-kriechtiere-arten) | M: 2 Tage plus Schlüsseldaten (inhaltlich aufwendiger als technisch) |
| P2 | **W6 Sequenz-Editor (Basenpaarung, Codesonne, Mutation)** | Sequenz-Editor: Strang anzeigen, Gegenstrang per Tastatur/Buttons (A, T/U, G, C) ergänzen; Triplett→Aminosäure mit Codesonne/Tabelle; Mutation einbauen (Substitution, Insertion, Deletion, Rasterschub) und Folgen markieren; Sequenzvergleich (Unterschiede zählen, Distanzmatrix) | Positionsweiser Vergleich, Teilpunkte je Base; Codon-Tabelle als Datenobjekt; Mutationstyp per Auswahl | K10 DNA, Replikation, Proteinsynthese, Mutation; GK11 Replikation/Proteinbiosynthese; GK12/LK12 Molekular, Gentechnik, Genomeditierung, Phylogenie (14 Themen im Katalog markiert; Beispiele: k10-lb1-dna, k10-lb1-mutation-meiose, k10-lb1-replikation, k10-lb1-proteinsynthese) | M: 2 Tage (clozeMulti deckt nur einfache Paarungen ab) |
| P3 | **W7 Bildkarten ordnen (Bildfolge)** | dragDropSort mit Bildkarten (Foto/SVG) und Quellenangabe je Karte: Entwicklungsstadien (Metamorphose, Embryonalentwicklung, Keimung, Sukzession, Mitosephasen) | Reihenfolge-Gleichheit; Teilpunkte je Position (wie `dragDropSortTask`) | K5 Fische/Lurche, K6 Insekten, K8 Entwicklung, K9 Sukzession; Mitose-Phasen auch über IL mit I15 lösbar (9 Themen im Katalog markiert; Beispiele: k5-lb2-fische-schutz, k5-lb3-lurche-meta, k6-lb2-insekten, k8-lb2-entwicklung) | S: 1 Tag (Erweiterung `dragDropSort`) |
| P3 | **W8 Gel-Bandenmuster (Elektrophorese)** | Gelbild mit Spuren und Banden auf logarithmischer Größenachse; Aufgaben: Spur zu Fragmentlängen zuordnen, Täter/Vaterschaft finden, Bandenmuster für gegebene Schnittstellen setzen (Klick pro Spur) | Bandenposition aus Fragmentlänge (Log), Toleranzfenster; Zuordnung per Auswahl | GK12 Genetik/Humangenetik/Molekular; LK12 Diagnostik, Gentechnik, Arbeitstechniken (7 Themen im Katalog markiert; Beispiele: gk12-lb1-genetik, gk12-lb1-humangenetik, gk12-lb1-molekular, lk12-lb1-humangenetik) | M: 2 Tage |
| P3 | **W9 Stammbaum/Kladogramm legen** | Kladogramm/Stammbaum: Taxa aus Merkmalsmatrix oder Sequenzabständen in vorgegebenen Baum ziehen, Synapomorphien markieren; erste Version als `dragDropSlotsTask` mit Baum-`visualContent` (S, ohne neues Widget) | Slot-Zuordnung; Merkmals-Konsistenz | K10 Artbildung/Belege/Homininen; GK12 molekular; LK12 Phylogenie (9 Themen im Katalog markiert; Beispiele: k10-lb2-artbildung, k10-lb2-evolutionsbelege, k10-lb3-methoden, k10-lb3-homininen) | S als Slot-Variante, L als freier Baumeditor |

Priorisierung: **P1** (W1, W2, W3) deckt die Kernlogik Genetik und Ökologie ab, in der ohne Widget nur Textaufgaben möglich sind und die für Abitur-Niveau typisch sind. **P2** (W4, W5, W6) sind Arbeitstechniken, die der Lehrplan ausdrücklich fordert (Mikroskopieren, Bestimmen mit dichotomem Schlüssel, Proteinsynthese/PCR). **P3** (W7, W8, W9) lässt sich mit bestehenden Mitteln teilweise abfangen (IL mit Phasenbild, dragDropSlots mit Baum-SVG).

Weitere Lücken ohne neues Widget lösbar: Regelkreis-Schema (dragDropSlots mit SVG-`visualContent`), Energiepyramide (barChart), Hardy-Weinberg (valueTask), Klimadiagramm (barChart plus curveDraw), Chromatografie-Rf-Wert (valueTask plus rulerMeasureTask), Reaktionsgleichungen (equationSteps). Nicht empfohlen: Mikroskopzeichnen, freie Zeichenaufgaben (Prüfung nicht deterministisch).

## 4. Quellen (nur Aufgabentypen und Teilthemen, keine Inhalte übernommen)

- **schlaukopf.de** (Gymnasium Biologie, Übersichtsseiten Klasse 6, 8, 10 gelesen): Es werden nur Themenbereiche mit Fragenzahl gezeigt, keine Aufgabenarten oder Schwierigkeitsstufen. Notizen: häufig bzw. umfangreich sind Blütenpflanzen (K6, 366 Fragen), Menschlicher Körper (K6/K10, 472 bzw. 633), Wirbeltiere (K6, 132), Genetik und Vererbung (128), Evolutionstheorie (145), Verdauung/Ernährung (K10-Seite 169), Sinnesorgane und Nervensystem (128), Blutkreislauf und Atmung je 60 bis 80. Die Klassenzuordnung der Seite weicht vom sächsischen Lehrplan ab (zeigt K10 Humanbiologie, K8 Ökologie), sie taugt also nur als Häufigkeitsindikator. Schwach vertreten: Fotosynthese, Stoffwechsel in der Zelle, Ökologie (Oberstufe) und Verhalten. Das stützt die Prioritäten für Humanbiologie, Genetik, Evolution.
- **learnattack.de:** Zielseite nicht erreichbar (404), die Websuche lieferte keine Treffer von dort. Keine Notizen.
- **Weitere Quellen (nur Aufgabenarten):** Arbeitsblatt-Portale (meinunterricht, Raabe, ÖBV) nennen als typische Aufgabenarten bei „Blutkreislauf“: Blutweg mit Pfeilen eintragen und mit O2/CO2 markieren, Lückentext zu Blutbestandteilen, Zuordnung Gefäß↔Funktion, Beschriften Herz. Das passt zu IL (I04, I18), DS (Blutweg) und PM. Keine Texte übernommen.
- **Verbindliche Fachgrundlage:** Lehrplan Gymnasium Biologie Sachsen (schulportal.sachsen.de); `.cursor/rules/curriculum-aufgaben-qualitaet.mdc` gilt unverändert.

## 5. Lücken: Lehrplan-Inhalte ohne Thema im Master

**Befund:** Alle Lernbereiche und alle Wahlbereiche (K5 bis LK12) haben Themen im Master. Es gibt keine fehlenden Lernbereiche. Die folgende Liste umfasst Lehrplan-Inhalte, die weder im Titel noch in den Keywords eines Themas in `biologieGymTopics.ts` vorkommen (Suche per Stichwort; ob einzelne Punkte im Generatorcode doch vorkommen, wurde nicht geprüft). Sie sollen in B2 als Aufgaben in das jeweils passende `__neu`-Thema aufgenommen werden; bei Bedarf neue Unterthemen anlegen.

| Stufe | Lehrplan-Inhalte ohne (erkennbares) Thema |
|---|---|
| K5 | LB5 Bau des Hühnereies untersuchen; Nutzung digitaler Werkzeuge: Temperaturmessung beim Vogel; LB6 Haustierrassen, Züchtung aus Wildtieren (Hinweise auf Abstammung); Fellproben mit der Lupe; Jagd als Thema (LB5/LB6); Prävention sexuellen Missbrauchs und Verhalten in Gefahrensituationen (altersgerecht, ohne Details); Exkursion artgerechte Tierhaltung |
| K6 | LB5 Plasmaströmung bei Elodea, Moosblättchen, Insektenflügel, Pollen als Mikroskopier-Objekte; Zelltheorie: Schleiden und Schwann (Titel nennt nur Teile); LB1 Nutzungsbeispiele „ökologisch/ökonomisch“ der Familien; LB2 Regenwurm-Protokoll (Bewegung protokollieren) nur teilweise |
| K7 | LB1 Leistungen von R. Koch und A. Fleming; Versuche Luftfangplatten/Joghurtkulturen; LB2 Blutplasma/Blutzellen als eigenes Thema (nur Überblick), Einfluss von Internet/sozialen Medien auf Impfbereitschaft; LB3 Dialyse, ethische Aspekte der Organspende (Organspende nur im Keyword); LB4 ausgeglühte/entkalkte Knochen (Eigenschaften), Beuger/Strecker (Zusammenspiel), Verhalten gegenüber Menschen mit Behinderung |
| K8 | LB1 Belastung/Entspannung des Auges (Leseabstand), Arbeitsschutz; Schlüssel-Schloss-Modell der Hormonwirkung; Diabetes mellitus; proximate und ultimate Betrachtung (Reflexion); LB2 Schwangerschaftsabbruch (Positionierung), Verhütungs-Apps kritisch, sexueller Missbrauch und Risiken durch Internet/soziale Medien, Plazenta/Individualentwicklung als eigene Inhalte |
| K9 | LB1 Wurzelhaarzelle, Wurzelquerschnitt zeichnen (SE), Kapillarität; LB2 Vollzirkulation/Stagnation im See, phänologischer Kalender/Langzeitbeobachtung, Hydro-/Hygro-/Mesophyten, Licht- und Schattenpflanzen, Tierrhythmen (Kältestarre, Winterruhe, Winterschlaf), Territorial-, Brutpflege- und Rangordnungsverhalten, Bestäubungs- und Putzsymbiosen, Räuber-Beute-Beziehung, Eutrophierung nur als Keyword; Stickstoffkreislauf steht im Master in K9 (`k9-lb2-stickstoff`), ist laut Lehrplan aber erst GK11/LK11 (Nitrifikation/Denitrifikation) und in K9 nicht gefordert |
| K10 | LB1 Würdigung Mendels als Person, Mutagene, Humangenomprojekt, Integration/Inklusion Erbkranker, Rollenspiel Nutzen/Risiken; LB2 Linné (Taxonomie), Quastenflosser als Zwischenform, Altersbestimmung von Fossilien, Fitness-Begriff; LB3 Fundorte, Hirnleistung und Entwicklungsfaktoren der Hominiden, Rollenverhalten/Medien/Werbung/Mode (kulturelle Evolution) |
| GK 11 | LB1 Absorptions-/Wirkungsspektrum, Chromatografie der Blattfarbstoffe (LB2), Fotosysteme I/II, Energieverlaufsdiagramm, TATA-Box/Epigenom (Keywords fehlen), Okazaki nur Keyword; LB2 Glucose-Teststreifen, Fotosyntheserate; LB3 Ganztagsexkursion pH/Nitrat, Zeigerorganismen, Sächsisches Naturschutzgesetz; Wahlbereiche inhaltlich vorhanden |
| GK 12 | LB1 Gelelektrophorese, Hybridisierung, Genmarker, somatische Gentherapie; LB2 Neurotoxine, Rezeptorpotenzial/Verfahren der Potenzialmessung, marklos/markhaltig, kontinuierlich/saltatorisch, Transmitter-Drogen; LB3 Koevolution, Kosten-Nutzen/Fitnessmaximierung, Besonderheiten menschlichen Verhaltens |
| LK 11 | LB1 Zellwand-Feinbau (Textur, Tüpfel, Plasmodesmen), Dictyosom, Singer/Nicholson, Jacob/Monod, Exon, Auflösung der Mikroskopie; LB2 Tracer-Methode, Antennenpigmente/Lichtsammelkomplexe, Milchsäuregärung, Gärungsrate; LB3 R-/K-Strategen, Vegetationsaufnahme, Flechten, Stadtklima, Neophyten, respiratorischer Quotient, kalorisches Äquivalent, hormonartige Substanzen in der Umwelt |
| LK 12 | LB1 Karyogramm, intra-/interchromosomale Rekombination; LB2 Alles-oder-nichts-Gesetz, Reizschwelle, Rezeptorpotenzial, saltatorische Erregungsleitung, EEG/EMG, Hypothalamus-Hypophysen-Regelkreis; LB3 Ethogramm, sensible Phasen, Primatenverhalten; LB4 Gouldsche Theorie (Titel nennt Sozialdarwinismus), Koevolution, Einnischung; Wahlbereich Endosymbiontenhypothese, Oparin/Miller/Fox (nur „Ursuppe“ als Keyword) |

**Strukturabweichung:** LK 12 LB 4 heißt im Lehrplan-Überblick „Synthetische Evolutionstheorie“, im Master „Biodiversität und ihre Entstehung“ (inhaltlich deckungsgleich). LK 12 LB 3 „Verhalten von Tier und Mensch“ hat im Master nur 4 Themen für 10 Ustd. Die Master-Themen `*-lb*-…` mit Dubletten (siehe Duplikat-Hinweis) belegen LK11 LB1 mit 21 Themen und LK11 LB2 mit 16, obwohl der Lehrplan dort weniger eigenständige Inhalte nennt.

## 6. Empfehlung für B1/B2

1. Reihenfolge der Widgets: W1, W2, W3 (P1) vor Beginn von K10/GK12/LK12 und K6/K9/GK11; W4, W5, W6 (P2) parallel zu K6 und K9; P3 später.
2. In B2 je Agent: Katalogzeile des Themas, Regel 0c, Hinweis auf Duplikat-Themen und Gap-Liste mitgeben. Bild-Codes sind Vorschläge; jede Datei muss vor dem Einbau auf der Commons-Dateiseite bestätigt werden.
3. Duplikate in LK zusammenlegen (Nutzerentscheidung), bevor Inhalte geschrieben werden: `lk11-lb2-gaerung`/`-gaerung-vergleich`, `lk11-lb2-c3c4`/`-c4-cam`, `lk11-lb3-population-modelle`/`-population-wachstum`, `lk11-lb3-kreislauf`/`-stoffkreislaufe`, `lk12-lb1-krebs`/`-krebsgenetik`, `lk12-lb2-signalwege`/`-signaltransduktion`, `lk12-lb5-ebenen`/`-organisationsebenen`, `lk11-lb1-procyte`/`-vergleich-pro-eu`, mehrere Gewebe-/Kompartiment-Themen in LK11 LB1.

