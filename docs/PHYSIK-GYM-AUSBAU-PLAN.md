# Plan: Physik Gymnasium Sachsen ausbauen (Entwurf, wartet auf OK)

Stand 18.11.2026 · geplant mit Opus 5.5 · Ausführung mit Sonnet 5.5 (Inhalte, Widgets), Haiku 5.5 (Export/Version)

## 1) Bestandsaufnahme (Pack `gym-sachsen-physik` 2.6.0)

Physik läuft über das Pack: Gliederung in `physikGymTopicsSek1.ts` / `physikGymTopicsOberstufe.ts`,
Generatoren über `physikGenerators.ts`. Themen ohne handgeschriebenen Generator bekommen zur Laufzeit
`makePhysikTopicGenerate` (Schlagwort-Fallback mit generischen, teils fachfremden Ablenkern wie
„nur die Farbe des Messgeräts“). Diese Themen zählen hier als **leer**.

| Klasse | Themen | freigegeben | handgeschrieben | leer (nur Fallback) | davon Platzhalter |
|---|---|---|---|---|---|
| K6 | 49 | 36 | 34 | 15 (2 davon freigegeben) | 13 |
| K7 | 30 | 27 | 26 | 4 (1 davon freigegeben) | 3 |
| K8 | 35 | 0 | 7 | 28 | 6 |
| K9 | 32 | 0 | 9 | 23 | 4 |
| K10 | 47 | 0 | 8 | 39 | 13 |
| GK 11 | 42 | 0 | 10 | 32 | 12 |
| GK 12 | 37 | 0 | 9 | 28 | 10 |
| LK 11 | 77 | 0 | 16 | 61 | 16 |
| LK 12 | 50 | 0 | 10 | 40 | 11 |
| **Summe** | **399** | **63** | **129** | **270** | **88** |

- **Freigegeben (63, nur K6/K7):** bekommen je eine `__neu`-Kopie. Drei davon laufen nur über den
  Fallback: `ph-k6-lb2-volumen`, `ph-k6-lb2-dichtestoffe`, `ph-k7-lb1-feder`. Auch hier gilt:
  nur `__neu`-Kopie, Original bleibt.
- **Leer und nicht freigegeben (267):** bekommen einen eigenen handgeschriebenen Generator unter
  ihrer bestehenden ID. Sie bleiben `neu` / `released: false`.
- Nicht freigegebene Themen mit handgeschriebenem Generator (K8–LK12, 66 Themen): nicht Teil
  dieses Auftrags. Sie werden nur auf Disjunktheit zu neuen Nachbarthemen geprüft.

## 2) Umfang und Phasen

Mindestens 10 echt eindeutige Aufgaben je Thema (Ziel 12–15, damit Runden sicher 10 erreichen).

| Phase | Inhalt | Themen | Aufgaben (ca.) |
|---|---|---|---|
| **P0** | Gerüst + neue Physik-Widgets + Guard-Tests | – | – |
| **P1** | K6: 13 leere + 36 `__neu` | 49 | ~600 |
| **P2** | K7: 3 leere + 27 `__neu` | 30 | ~360 |
| P3 | K8 + K9 (51 leere) | 51 | ~650 |
| P4 | K10 (39 leere) | 39 | ~500 |
| P5 | GK 11/12 (60 leere) | 60 | ~750 |
| P6 | LK 11/12 (101 leere) | 101 | ~1300 |

Vorschlag: **jetzt P0 bis P2** (Reihenfolge laut Qualitätsplan: K6, dann K7). Nach jeder Klasse
eine Stichprobe im Browser mit dir. P3–P6 danach Klasse für Klasse, jeweils nach deinem OK.

## 3) Technik (Muster wie Bio K5 und Mathe-`*NeuTopics.ts`)

- Neue Dateien je Klasse und Lernbereich, damit parallele Agents keine Datei teilen:
  `src/curriculum/physikK6Lb1NeuTopics.ts`, `…K6Lb2…`, `…K6Lb3…`, `…K6Lb4…`, `…K6LbwNeuTopics.ts`,
  `physikK7Lb1…` usw. Jede Datei exportiert `Record<topicId, generate>` für leere IDs und
  `__neu`-IDs.
- `physikGenerators.ts`: neue Records einhängen (nur ergänzen, keine bestehenden Einträge ändern).
- Pack-Gliederung: `__neu`-Einträge als neue `PackTopic`s direkt hinter dem Parent einfügen
  (`id: <parent>__neu`, `neu: true`, `released: false`, `reviewOf: <parent>`), Titel
  „… · Neu (Prüfung)“ wie `asNeuTopic`. Bestehende Einträge bleiben unverändert.
- Gefüllte Platzhalter verlieren `outlineOnly` (spielbar für Prüfer/Entwickler), bleiben gesperrt.
  `physik6.test.ts` erwartet heute `outlineOnly` für Neu-Themen: Test wird angepasst auf
  „gesperrt und spielbar“.
- `physik6.ts`, `physik7.ts` usw. und alle freigegebenen Gliederungs-Einträge werden **nicht**
  angefasst. Guard-Test: Aufgaben der 63 freigegebenen Themen bleiben für feste Seeds identisch
  (Snapshot vor Beginn).
- Am Ende: Pack 2.7.0, `scripts/export-curriculum-pack.ts`, CHANGELOG-Eintrag (ohne Commit).

## 4) Qualitätsregeln (gelten für jeden Subagent, im Prompt verlinkt)

`hand_authored_curriculum.mdc`, `curriculum-aufgaben-qualitaet.mdc`, `curriculum-lernbereiche.mdc`,
`math-interaction-guards.mdc`, `input-focus-guards.mdc`, `docs/LEHRPLAN-QUALITAETSPLAN.md` (DoD).
Kurzfassung für die Agents:

- Alles händisch formuliert, keine Bulk-Skripte. Eigene Formulierungen, nichts von LEIFI oder
  Verlagen 1:1.
- Ablenker aus demselben Lernbereich (z. B. bei Sammellinse: Zerstreuungslinse, Brennebene,
  Hauptachse, nicht „Kurzschluss“).
- `__neu`-Bank disjunkt zum Parent: neue Aspekte, neue Szenarien, eigene `dedupeKey`s
  (Test vergleicht gegen Parent-Generator über viele Seeds).
- Formatmix: wenig Richtig/Falsch, wenig Lücken. Rechenaufgaben mit realistischen Werten und
  Einheiten, Komma-Dezimalzahlen akzeptiert, Toleranz konsistent.
- Fachwissen je Aufgabe ≥ 2 Sätze, kein Lehrplan-Meta. Formeln ins Fachwissen, nicht in die Frage.
- Frage druckbar; Bedienhinweise in `instruction`.
- Bilder nur Wikimedia Commons mit Attribution; keine selbst gezeichneten Schemata für
  Beschriftungsaufgaben (vorhandene `physikSvg`-Darstellungen für Strahlen/Schaltungen sind ok,
  wenn sie nichts spoilern).

## 5) Interaktionen

**Wiederverwenden (vorhanden):**

| Interaktion | Einsatz Physik (Beispiele) |
|---|---|
| `angleProtractorTask` (Mathe) | Einfalls-/Reflexionswinkel am Spiegel messen, Winkelspiegel |
| `rulerMeasureTask` (Mathe) | Brennweite, Bild-/Gegenstandsweite, Schattenlänge abmessen |
| `numberLineMultiTask` (Mathe) | Temperaturen (°C/K), Siede-/Schmelzpunkte, Entfernungen in Lichtsekunden |
| `barChartTask` (Mathe) | Messreihen darstellen (Temperatur, Federverlängerung) |
| `coordinateClickTask` / `coordinateDrawTask` | Weg-Zeit-, Kraft-Verlängerungs-Diagramm |
| `pairMatchTask`, `causeEffectTask`, `classifySlotsTask` (Bio) | Größe–Einheit, Ursache–Wirkung (Anomalie), leitend/isolierend |
| `imageLabelSlotsTask` (Bio) | Commons-Fotos: Periskop, Thermometer, Messgerät beschriften |
| `dragDropSortTask` | nur echte Reihenfolgen (Energieumwandlungskette, Versuchsablauf) |
| `paramSliderTask` | nur Parameter (Lampenposition), nie als Messinstrument |

**Neu bauen (P0, zum Gesamtportfolio):**

1. `meterReadTask` – Zeigermessgerät mit Skala (Amperemeter, Voltmeter, Federkraftmesser,
   Thermometer). Modi `read` (Wert ablesen, Messbereich beachten) und `set` (Zeiger auf Wert ziehen).
   Einsatz K6 Temperatur, K7 Strom/Spannung, Feder; später K8–K10.
2. `rayDiagramTask` – Strahlengang konstruieren: Strahlen an Spiegel/Sammellinse ziehen
   (Parallelstrahl, Brennpunktstrahl, Mittelpunktstrahl), Bild markieren. Einsatz K6 Spiegel,
   Sammellinse, optische Geräte; später Oberstufe Optik.
3. `circuitBuildTask` – Schaltung aus Bausteinen auf Raster zusammensetzen (Quelle, Lampe,
   Schalter, Messgerät), Prüfung über Netz-Topologie. Einsatz K6 UND/ODER, Reihe/Parallel,
   K7 Messgeräte richtig einbauen.

Jedes Widget mit allen Verdrahtungsstellen (types, Re-Export, TaskMedia, examAnswerAttempted,
ExamProtocolSheet, worksheetPrint, taskAuthoring + Panel), Pointer-/Touch-Regeln, Tests,
mind. 2 Varianten je Einsatz.

## 6) Quellen (fachlich, alles selbst formuliert)

- Lehrplan Gymnasium Physik Sachsen (Lehrplandatenbank schule.sachsen.de): Lernbereiche,
  Ustd., Inhalte je Klasse. Pro Klasse Abgleich der Gliederung und Abweichungen notieren.
- LEIFIphysik: Themenzuschnitt, typische Versuche und Aufgabentypen als Vorbild.
- Bildungsserver Sachsen und Schulbuch-Verlage (Lehrwerk-Inhaltsverzeichnisse): Niveau je Klasse.
- PTB / Welt der Physik: Konstanten und Größenordnungen.
- Wikimedia Commons: Fotos mit Attribution.

## 7) Ablauf mit Agents

1. **P0 (1× Sonnet):** Snapshot-Guard der freigegebenen Themen, Pack-Gerüst für `__neu`,
   `physikNeuQuality.test.ts` (Pool ≥ 10 über mehrere Seeds, Disjunktheit zu Parent und
   Geschwistern, Ablenker-/Meta-/Lücken-Guards, alles gesperrt). Danach **1× Sonnet** je neues
   Widget (nacheinander, da sie dieselben Verdrahtungsdateien berühren).
2. **P1 (5× Sonnet parallel):** K6 LB1, LB2, LB3, LB4, LBW, je eine eigene Datei.
3. **P2 (4× Sonnet parallel):** K7 LB1, LB2, LB3, LBW.
4. Nach jeder Phase: Review durch mich (Stichproben, Regelcheck), Tests, Typecheck, Lint,
   `graphify update .`. Fehler gehen zurück an den Agent.
5. **Haiku:** Pack-Version, Export, CHANGELOG. Kein Commit, kein Release ohne deinen Auftrag.

`src/curriculum/uniqueRound.ts` (fremde Änderung) bleibt unangetastet.
