# Biologie-Ergänzungspool: Katalog der Ergänzungs-Themen (B5c)

Stand 17.12.2026. Bündelt die leeren Platzhalter-Themen der fünf Biologie-Lehrplan-Packs zu Ergänzungs-Themen für den unsichtbaren Biologie-Ergänzungspool (`biologieErg*`, IDs `bio-erg-<slug>`, Quellen-Referenz `biologie-erg:<id>`). Reine Analyse, kein Code und keine Mapping-Referenzen geändert. Vorlage: `docs/lehrplan-mapping/physik-ergaenzung-katalog.md`. Grundlage: `src/curriculum/biologieLehrplanData{Os,GymSt,Sks}.ts`, `biologieLehrplanPacks.ts`, `docs/lehrplan-mapping/{oberschule-sachsen,gym-sachsen-anhalt,sekundarschule-sachsen-anhalt}-biologie.md`, Master-Themenliste (`docs/lehrplan-mapping/biologie-katalog.md`).

## 0. Konventionen

- **Anzahl Platzhalter:** **125** Pack-Themen mit `sources: []`: OS-HS 31, OS-RS 40, Gym ST 41, SKS-HS 6, SKS-RS 7. OS-HS und OS-RS teilen 31 gleiche Themen (Klassen 5 bis 9), OS-RS hat 9 weitere in Kl. 10; SKS-HS und SKS-RS teilen 6 gleiche Themen, SKS-RS hat 1 weiteres (Modifikation). Das sind **88 verschiedene Lehrplan-Inhalte** (nach Zusammenfassen der Pack-Paare). Alle 125 sind unten abgedeckt (per Skript geprüft: jeder Platzhalter hat mindestens ein Ergänzungs-Thema).
- **Ergänzungs-Themen:** **86** (ID `bio-erg-<slug>`). Abweichung vom Haken in `biologieErgaenzung.ts` (dort Kommentar `bi-erg-<gruppe>-<slug>`): Auftrag B5c legt `bio-erg-<slug>` fest; Kommentar und `BiologieErgTopic`-ID bei der Umsetzung angleichen (Gruppe steckt im Dateinamen, nicht in der ID).
- **Pack-Kürzel:** `oberschule-sachsen-hs-biologie` (OS-HS), `oberschule-sachsen-rs-biologie` (OS-RS), `gym-sachsen-anhalt-biologie` (Gym ST), `sekundarschule-sachsen-anhalt-hs-biologie` (SKS-HS), `sekundarschule-sachsen-anhalt-rs-biologie` (SKS-RS). Ziel-Themen als `packId: topicId`.
- **Niveau (`level`):** `hs`, `rs`, `gym` (Gymnasium Sek I, Jg. 5 bis 10), `ost` (Qualifikationsphase Gym ST, gA/eA im Titel). Wo OS und SKS (HS/RS) denselben Inhalt in gleicher Tiefe nennen, gibt es **ein** Thema auf dem niedrigsten Niveau (`hs`), das von allen Ziel-Packs mitgenutzt wird; der Autor hält sich an das niedrigste Niveau (kurze Sätze, einfache Zahlen). Wo das Niveau deutlich abweicht, gibt es getrennte Themen (z. B. Mikroskopieren OS Kl. 6 gegenüber OS-RS Kl. 10; Selektion QP gA gegenüber eA; Antibiotika Sek I gegenüber QP eA; Mutation OS gegenüber Gym Jg. 10 gegenüber QP gA/eA).
- **Einmal je Pack:** Ein Ergänzungs-Thema ist je Pack höchstens einmal Quelle (Skript prüft das). Wo ein Pack inhaltsähnliche Platzhalter hat (z. B. Gym ST: Selektion gA/eA, Chromatografie, Mutation), gibt es getrennte Themen.
- **Mehrere Ergänzungs-Themen je Platzhalter** sind erlaubt: `gym-st-bio-qea-reiz-stress` (Stress und Sucht/Sofortmaßnahmen: 2 Themen), `gym-st-bio-k10-evolution-modellexperiment` (Modellexperiment Selektion + Fossilienmodelle: 2 Themen).
- **Master-Hinweis je Thema:** nur Faktenabgleich, **keine Wiederverwendung von Aufgaben** (Master-Themen sind in anderen Pack-Themen vergeben oder liegen auf anderem Niveau). Oberstufen-Master (`bi-gk11-*`, `bi-lk*`) bleiben tabu.
- **Anforderung an Inhaltsagenten (verbindlich, CLAUDE.md und .cursor/rules):** Je Thema ≥ 13 verschiedene Aufgaben-Identitäten (Ziel 16+), Runde zu 10 ohne Wiederholung, MC ≤ 35 %, Rechnen ≤ 50 %, Lückentexte höchstens 2, dedupeKey `bio:erg:<slug>:<fakt>`, Fachwissen je Aufgabe mit `bioFw` (≥ 2 echte Sätze, verrät die Antwort nicht), Szenario-Gruppen (contentIds), selbst formuliert (kein Text von Bettermarks, schlaukopf, learnattack), Bilder nur aus `public/anatomy` oder Wikimedia-Commons mit freier Lizenz, Bildaufgaben auf 375 px prüfen. Stil und Helfer: `biologieK5NeuTopics.ts`, `biologieHelpers.ts` (`bioFw`, `classifySlotsTask`, `matchTermsTask`, `sortChronologyTask`), `taskHelpers.ts`, `anatomyAssets.ts`. Alle Themen bleiben `neu: true` / `released: false`, bis der Nutzer freigibt (Mechanik wie Physik: `BIOLOGIE_ERG_RELEASED_IDS`).
- **Interaktionsvorschläge** sind Ideen; Passung zur Aufgabe entscheidet der Autor. Verfügbar: choicePick, multiSelect, pairMatch, dragDropSlots (classify), dragDropSort (nur bei echter Reihenfolge), causeEffect, cloze, text, valueTask (Rechnen), curveDrawTask, stopwatchTask, imageLabelSlots (vorhandene Assets in `public/anatomy`), punnettTask, foodWebTask, pedigreeTask, idKeyTask, microscopeTask, sequenceTask. Bildassets: mikroskop-blank, zelle-pflanze/tier-nummern, bacterium-numbers, virus-numbers, bluete-schema-nummeriert, laubblatt-querschnitt-nummeriert, mitose-phasen-nummeriert, neuron-ohne-beschriftung, fish-internal-teleost-gille, oncorhynchus-mykiss-raver, bird-anatomy-unlabeled, vogel-schnabel-typen, feather-parts-numbered, pond-organisms-daphnia-cyclops, bug-parts, ameise-arbeiterin-nummeriert, spinne-innen-nummeriert, digestive-system-unlabeled, heart-numlabels, saeuger-atemweg-schema, ohr, Schädel (horse/carnivore/pig), axial-skeleton, dna-replikation-blank. Wo kein passendes Bild existiert, keine Bildaufgabe erzwingen (kein selbstgezeichnetes Schema).
- **Erschließungsfelder (EF, OS):** Die vier EF-Platzhalter sind methodische Lernziele ohne Master. Sie werden als **Methodenkompetenz-Themen auf OS-Niveau** gebaut (Beobachten, Vergleichen, Experimentieren, Mikroskopieren, Diagramme auswerten), jeweils am Beispiel des Erschließungsfeld-Inhalts (Fische, Lurche, Fortpflanzung, Ökosystem). Methodische Querschnittsaufgaben stecken zusätzlich in `bio-erg-mikroskopieren-dauer-frischpraeparate`, `bio-erg-umweltfaktoren-messen-protokollieren`, `bio-erg-experimentieren-diagramme-os`, `bio-erg-bluete-zerlegen-lupe-zeichnen`.
- **Lehrplan-Verweise:** aus den Mapping-Dokumenten übernommen (OS-LP 2025; SKS-Fachlehrplan §3; Gym-ST-Fachlehrplan Gymnasium); Seitenzahlen = gedruckte Seiten.

## Zusammenfassung: Gruppen und Dateien

| Gruppe | Datei | Themen | Inhalt |
|---|---|---|---|
| `tiere` (Tiere) | `src/curriculum/biologieErgTiere.ts` | 15 | Tiere, Verhalten und Wirbeltier-/Wirbellosen-Praxis (OS Kl. 5/6, Gym Jg. 5 bis 8) |
| `pflanzen` (Pflanzen) | `src/curriculum/biologieErgPflanzen.ts` | 13 | Samenpflanzen, Nutzpflanzen, Pflanzenexperimente (OS Kl. 6, Gym Jg. 5 bis 9) |
| `zellegenetik` (ZelleGenetik) | `src/curriculum/biologieErgZelleGenetik.ts` | 16 | Zelle, Mikroskopie, Mikroorganismen, Genetik Sek I |
| `mensch` (Mensch) | `src/curriculum/biologieErgMensch.ts` | 12 | Mensch, Gesundheit, Nachweisexperimente, Medienkompetenz |
| `oekoevo` (OekoEvo) | `src/curriculum/biologieErgOekoEvo.ts` | 14 | Ökologie, Umweltmessung, Nachhaltigkeit, Evolution Sek I, Methoden OS Kl. 10 |
| `qp` (Qp) | `src/curriculum/biologieErgQp.ts` | 16 | Qualifikationsphase Gym ST (gA und eA) |
| **Summe** | | **86** | |

Je Gruppe eine Datei (Muster: `BIOLOGIE_ERG_<GRUPPE>_TOPICS: readonly BiologieErgTopic[]`, Aufnahme in `BIOLOGIE_ERG_GROUPS` in `biologieErgaenzung.ts`); dedupeKey-Präfix `bio:erg:<slug>:`. Große Gruppen können beim Schreiben in `...Part1/2.ts` geteilt werden (wie bei Physik). Gruppengrößen 12 bis 16 Themen; `zellegenetik` und `qp` sind mit 16 am größten, `mensch` mit 12 am kleinsten.

## A. Katalog der Ergänzungs-Themen (Platzhalter-Abdeckung)


### Gruppe `tiere` – Tiere, Verhalten und Wirbeltier-/Wirbellosen-Praxis (OS Kl. 5/6, Gym Jg. 5 bis 8) (15 Themen, Datei `biologieErgTiere.ts`)

#### `bio-erg-ef-vielfalt-bau-fische` – Erschließungsfeld Vielfalt sowie Bau und Funktion am Beispiel der Fische (Methodentraining)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Vielfalt: Fischarten anhand von Merkmalen (Körperform, Flossen, Maul, Schuppen) beobachten, vergleichen und ordnen
  - Bau und Funktion: Zusammenhang Körperform–Fortbewegung, Kiemenatmung, Seitenlinie als Beobachtungs- und Vergleichsaufgaben
  - Fachsprache beim Beschreiben und Vergleichen anwenden (Beobachtung von Deutung trennen)
- **Interaktionen:** Methodenaufgaben „Beobachten und Vergleichen“: pairMatch (Merkmal zu Art), dragDropSlots classify (Fischarten nach Körperform/Lebensraum), imageLabelSlots (oncorhynchus-mykiss-raver.jpg, fish-internal-teleost-gille.svg), multiSelect (Beobachtung oder Deutung?), text (Vergleichstabelle ergänzen), causeEffect (Bau → Funktion)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Fische-Master `bi-k5-lb2-fische-aufbau`, `-merkmale`, `-lebensraum` liefern Faktenbasis (nur Wissensnotiz, keine Aufgabenübernahme); Methodenaspekt (Beobachtungsprotokoll, Vergleichskriterien) fehlt im Master.
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k5-lb2-ef-vielfalt-bau`; `oberschule-sachsen-rs-biologie: os-bio-rs-k5-lb2-ef-vielfalt-bau`
- **Lehrplan:** OS-LP 2025, Kl. 5, LB 2, EF, S. 7-8

#### `bio-erg-ef-angepasstheit` – Erschließungsfeld Angepasstheit (Lurche: Lebensweise, Körperbau, Verhalten; Methodentraining)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Angepasstheit als Passung von Bau und Verhalten an Lebensraum/Lebensweise (Lurche: Haut, Hinterbeine, Lunge/Haut-Atmung, Laichgewässer)
  - Beobachten und Deuten: Aus Merkmalen auf die Lebensweise schließen und umgekehrt
  - Je-desto- und Begründungsaussagen formulieren (Methodenziel Argumentieren)
- **Interaktionen:** Methodenaufgaben: causeEffect (Lebensraum → Merkmal), dragDropSlots classify (Merkmale zu Land/Wasser), pairMatch (Anpassung zu Vorteil), multiSelect (zutreffende Schlussfolgerungen), cloze (höchstens 2), imageLabelSlots nur, wo Bild vorhanden
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb3-lurche-merkmale`, `bi-k5-lb3-lurche-meta` (Metamorphose), `bi-k6-lb3-systematik`/`-atmung-vergleich` für Faktenabgleich (kein Aufgabenreuse).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k5-lb3-ef-angepasstheit`; `oberschule-sachsen-rs-biologie: os-bio-rs-k5-lb3-ef-angepasstheit`
- **Lehrplan:** OS-LP 2025, Kl. 5, LB 3, EF, S. 8-9

#### `bio-erg-ef-fortpflanzung` – Erschließungsfeld Fortpflanzung (geschlechtliche und ungeschlechtliche Erzeugung von Nachkommen)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Geschlechtliche Fortpflanzung (zwei Eltern, Keimzellen, Befruchtung) und ungeschlechtliche (ein Elter, genetisch gleiche Nachkommen) beschreiben und vergleichen
  - Entwicklungsstadien (Ei, Larve, Jungtier, Adult) in die Reihenfolge bringen
  - Vergleichskriterien aufstellen (Elternzahl, Nachkommenzahl, Variabilität) und tabellarisch darstellen
- **Interaktionen:** Methodenaufgaben „Vergleichen“: dragDropSlots classify (Merkmal zu geschlechtlich/ungeschlechtlich), dragDropSort (Entwicklungsreihenfolge), pairMatch (Beispiel zu Fortpflanzungsart), multiSelect, causeEffect (Vorteil/Nachteil), valueTask (Nachkommenzahl im Vergleich)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb3-lurche-fortpflanzung`, `bi-k5-lb4-kriechtiere-fortpflanzung`, `bi-k5-lb5-voegel-fortpflanzung`, `bi-k6-lb3-fortpflanzung-formen` (nur Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k5-lb4-ef-fortpflanzung`; `oberschule-sachsen-rs-biologie: os-bio-rs-k5-lb4-ef-fortpflanzung`
- **Lehrplan:** OS-LP 2025, Kl. 5, LB 4, EF, S. 9

#### `bio-erg-verhalten-fische` – Verhalten der Fische: Paarungs-, Schwarm-, Wander- und Fortpflanzungsverhalten

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Schwarmverhalten (Schutz, Orientierung) und Wanderverhalten (Lachs, Aal) mit Funktion beschreiben
  - Paarungs- und Brutpflegeverhalten (Stichling, Maulbrüter) als Verhaltensabfolge
  - Verhalten beobachten, beschreiben und von der Deutung trennen
- **Interaktionen:** dragDropSort (Verhaltensabfolge Stichling), pairMatch (Verhalten zu Funktion), causeEffect (Auslöser → Verhalten), multiSelect (Vorteile des Schwarms), classify (Verhaltensart), valueTask (Wanderstrecken/Zeit einfach)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb6-saeuger-verhalten` und `bi-k5-lb5-voegel-verhalten` für Verhaltensbegriffe (nur Orientierung); Fischverhalten fehlt im Master.
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k5-lb2-verhalten`; `oberschule-sachsen-rs-biologie: os-bio-rs-k5-lb2-verhalten`
- **Lehrplan:** OS-LP 2025, Kl. 5, LB 2, S. 7-8

#### `bio-erg-verhalten-lurche` – Verhalten der Lurche: Krötenwanderung und Beutefangverhalten

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Krötenwanderung: Auslöser (Temperatur, Feuchte, Jahreszeit), Weg zum Laichgewässer, Schutzmaßnahmen (Krötenzaun, Tunnel)
  - Beutefangverhalten (Schleuderzunge, Bewegungsreiz, Lauern)
  - Verhalten als Reiz-Reaktions-Kette beschreiben
- **Interaktionen:** dragDropSort (Wanderjahr), causeEffect (Reiz → Reaktion), curveDrawTask (Wanderzahlen über den Abend/Temperatur), multiSelect (Schutzmaßnahmen), pairMatch, valueTask (Fangquote, gerettete Tiere)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb3-lurche-schutz`, `bi-k5-lb3-lurche-fortpflanzung` (nur Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k5-lb3-verhalten`; `oberschule-sachsen-rs-biologie: os-bio-rs-k5-lb3-verhalten`
- **Lehrplan:** OS-LP 2025, Kl. 5, LB 3, S. 8-9

#### `bio-erg-gewaesserschutz-massnahmen` – Maßnahmen zum Gewässerschutz beurteilen (Nahrungsketten, Reinhaltung, Artenschutz)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Eintrag von Nährstoffen/Schadstoffen und Folgen für Nahrungsketten im Gewässer
  - Maßnahmen zur Reinhaltung (Kläranlage, Uferstreifen) und zum Artenschutz bewerten
  - Bewerten und Begründen mit Kriterien (Wirkung, Kosten, Nachhaltigkeit)
- **Interaktionen:** foodWebTask (Nahrungskette im Teich, Folge von Ausfall einer Art), causeEffect (Eintrag → Folge), multiSelect (wirksame Maßnahmen), dragDropSlots classify (Maßnahme zu Gewässerschutz/Artenschutz), dragDropSort (Folgekette Überdüngung), text
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb2-fische-schutz`, `bi-k9-lb2-gewaesser`, `bi-k9-lb2-gewaesser-mensch` (Faktenabgleich; sie sind in anderen Pack-Themen vergeben).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k5-lb2-gewaesserschutz`; `oberschule-sachsen-rs-biologie: os-bio-rs-k5-lb2-gewaesserschutz`
- **Lehrplan:** OS-LP 2025, Kl. 5, LB 2, S. 7-8

#### `bio-erg-bestimmen-lurche-dichotom` – Bestimmen von Lurchen mit dichotomem Schlüssel (erstes Vertrautmachen)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Aufbau eines dichotomen Schlüssels: Frage, zwei Antworten (a/b), Verweis oder Ergebnis
  - Lurche (Grasfrosch, Erdkröte, Teichmolch, Feuersalamander, Laubfrosch) anhand von Merkmalen (Haut, Schwanz, Färbung, Pupille) bestimmen
  - Selbst einen kleinen Schlüssel aufbauen
- **Interaktionen:** idKeyTask (walk, result, build; richtige Seite a/b variieren), pairMatch (Merkmal zu Art), multiSelect (Bestimmungsmerkmale), dragDropSort (Schritte des Bestimmens), imageLabelSlots nur bei vorhandenem Bild
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb3-lurche-merkmale`, `bi-k6-lb1-bestimmung`, `bi-k9-lb1-bestimmung` (Bestimmungsübung auf anderen Objekten; nur Orientierung).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k5-lb3-bestimmen-lurche`; `oberschule-sachsen-rs-biologie: os-bio-rs-k5-lb3-bestimmen-lurche`
- **Lehrplan:** OS-LP 2025, Kl. 5, LB 3, S. 8-9

#### `bio-erg-artgerechte-haltung-kindchenschema` – Artgerechte Tierhaltung und Kindchenschema

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Bedürfnisse von Heimtieren (Platz, Beschäftigung, Sozialkontakt, Nahrung) und Kriterien artgerechter Haltung
  - Kindchenschema: Merkmale (große Augen, rundes Gesicht, hohe Stirn) und seine Wirkung auf menschliches Verhalten
  - Verantwortung des Halters, Kauf- und Haltungsentscheidungen begründen
- **Interaktionen:** dragDropSlots classify (artgerecht/nicht artgerecht), multiSelect (Kriterien), pairMatch (Tierart zu Bedürfnis), causeEffect (Haltungsfehler → Folge), valueTask (Platzbedarf/Futtermenge einfach), choicePick (Szenarien)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lbw-haltung` (im Wahlbereich vergeben; nur Faktenabgleich), `bi-k5-lb6-saeuger-sozial`.
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k5-lb5-haltung`; `oberschule-sachsen-rs-biologie: os-bio-rs-k5-lb5-haltung`
- **Lehrplan:** OS-LP 2025, Kl. 5, LB 5, S. 9-10

#### `bio-erg-insektenschutz-bekaempfung` – Schutz und Bekämpfung von Insekten: Positionen begründen

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Nutzen von Insekten (Bestäubung, Zersetzung, Nahrungsquelle) und Schäden (Schädlinge, Krankheitsüberträger)
  - Maßnahmen zum Schutz (Blühstreifen, Nisthilfen) und zur Bekämpfung (biologisch, chemisch, mechanisch) beurteilen
  - Argumentieren: Position beziehen und mit Fakten stützen
- **Interaktionen:** multiSelect (Argumente zuordnen), dragDropSlots classify (Nützling/Schädling/Maßnahme), causeEffect (Insektizid → Nahrungskette), foodWebTask (Folge für Nahrungsnetz), curveDrawTask (Bestandsentwicklung), pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb2-insekten`, `bi-k6-lb2-honigbiene`, `bi-k6-lb2-parasiten` (Faktenabgleich), `bi-k9-lb2-population` bei Massenvermehrung.
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k6-lb5-insektenschutz`; `oberschule-sachsen-rs-biologie: os-bio-rs-k6-lb5-insektenschutz`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 5, S. 14-15

#### `bio-erg-nutztiere-bedeutung` – Bedeutung von Nutztieren für den Menschen (Gymnasium Jg. 5/6)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Haus- und Nutztiere (Rind, Schwein, Huhn, Schaf) und ihre Produkte; Bezug zum eigenen Erfahrungsbereich
  - Nachhaltige Konsum- und Produktionsmuster bei Nahrungsmitteln (Regionalität, Haltungsformen, Fleischkonsum)
  - Informationen auswerten und Entscheidungen begründen
- **Interaktionen:** pairMatch (Nutztier zu Produkt), dragDropSlots classify (Haltungsform), valueTask (Diagrammwerte auswerten), multiSelect (nachhaltige Entscheidungen), causeEffect (Konsum → Folge), text
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb6-saeuger-angepasst` (Haustiere), Faktenabgleich mit `bi-k5-lb5-voegel`.
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k56-lebewesen-nutztiere`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Biologie als Lehre von den lebenden Systemen erläutern“, S. 22

#### `bio-erg-diagramme-wirbeltiere` – Informationen aus Diagrammen entnehmen (Wirbeltiere, Gymnasium Jg. 5/6)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Säulen-, Linien- und Kreisdiagramme lesen: Achsen, Einheiten, Maxima, Vergleiche
  - Daten zu Wirbeltieren (Körpertemperatur, Herzfrequenz, Tauchzeit, Körpergewicht) erfassen, darstellen und auswerten
  - Aus Daten Schlüsse auf Lebensweise und Angepasstheit ziehen
- **Interaktionen:** curveDrawTask (Temperaturverlauf, Herzfrequenz), valueTask (Ablesen und Differenzen), multiSelect (zutreffende Aussagen zum Diagramm), dragDropSort (Tiere nach Wert ordnen), causeEffect, stopwatchTask (Puls messen)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb6-saeuger-lunge`, `bi-k5-lb5-voegel-flug` liefern Faktenlage; Diagrammaufgaben fehlen im Master.
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k56-wirbeltiere-diagramme`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Angepasstheit der Wirbeltiere an Lebensweise und Lebensraum erläutern“, S. 23-24

#### `bio-erg-wirbeltiere-modellexperimente` – Modellexperimente: Wärmeisolation, Auftrieb, Wasserwiderstand (Wirbeltiere)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Modell, Beobachtung, Deutung, Übertragung auf das Original: Fell/Fett/Gefieder als Wärmeisolation, Schwimmblase/Auftrieb, Stromlinienform und Wasserwiderstand
  - Körperbedeckung und Körpertemperatur (gleichwarm, wechselwarm)
  - Versuchsplanung: Variable, Kontrolle, Auswertung einer Messreihe
- **Interaktionen:** curveDrawTask (Abkühlungskurven mit/ohne Isolation), valueTask (Temperaturdifferenz), dragDropSort (Versuchsschritte), multiSelect (Modellgrenzen), causeEffect (Versuch → Deutung), pairMatch (Modell zu Original)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb6-saeuger-angepasst`, `bi-k5-lb2-fische-aufbau`, `bi-k5-lb5-voegel-aufbau` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k56-wirbeltiere-modellexperimente`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Angepasstheit der Wirbeltiere an Lebensweise und Lebensraum erläutern“, S. 23-24

#### `bio-erg-sezieren-naturobjekt` – Sezieren eines Naturobjektes (real und simuliert), ethische Grundsätze

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Beobachtungsaufgabe, planvolle Durchführung (Werkzeug, Reihenfolge, Sicherheit) und Dokumentation (Zeichnung, Protokoll)
  - Anatomische Orientierung am Objekt (z. B. Fischkörper, Herz, Auge) und Zuordnung der Organe
  - Ethische Grundsätze: Herkunft des Objekts, Alternativen (Simulation), Würde des Lebewesens
- **Interaktionen:** imageLabelSlots (fish-internal-teleost-gille.svg, bird-anatomy-unlabeled.png, heart-numlabels.svg), dragDropSort (Arbeitsschritte), multiSelect (Sicherheits- und Ethikregeln), pairMatch (Organ zu Funktion), choicePick
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb2-fische-aufbau`, `bi-k5-lb5-voegel-aufbau`, `bi-k7-lb2-herz` (Faktenabgleich, Beschriftungsaufgaben nicht kopieren).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k56-wirbeltiere-sezieren`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Angepasstheit der Wirbeltiere an Lebensweise und Lebensraum erläutern“, S. 23-24

#### `bio-erg-population-massenvermehrung` – Population, Massenvermehrung von Insekten, Schädlingsbekämpfung, Nahrungsbeziehungen (Gymnasium Jg. 7/8)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Population, Populationsdichte und Wechselwirkung von Lebensbedingungen und Fortpflanzungsrate
  - Massenvermehrung von Insekten (Borkenkäfer, Heuschrecken) und Schädlingsbekämpfung (biologisch, chemisch, integriert)
  - Nahrungsbeziehungen und Räuber-Beute-Wirkung
- **Interaktionen:** curveDrawTask (Populationswachstum), foodWebTask, valueTask (Vermehrungsrate, Prozent), causeEffect, multiSelect (Bekämpfungsstrategien), dragDropSlots classify
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb2-insekten`, `bi-k9-lb2-population` (Sek-II-nahes Niveau; nur Abgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-wirbellose-population`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Angepasstheit von wirbellosen Tieren an Lebensweise und Lebensraum erläutern“, S. 32-33

#### `bio-erg-biodiversitaet-wirbellose-neozoen` – Biodiversität wirbelloser Tiere, Neozoen und Naturschutz

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `tiere`
- **Inhalte/Kompetenzen:**
  - Artenvielfalt der Wirbellosen (Insekten, Weichtiere, Krebse) und Gefährdungsursachen
  - Neozoen (z. B. Asiatische Tigermücke, Signalkrebs, Harlekin-Marienkäfer): Ausbreitung und Folgen für heimische Arten
  - Naturschutzmaßnahmen bewerten
- **Interaktionen:** dragDropSlots classify (heimisch/Neozoon), causeEffect (Einwanderung → Verdrängung), curveDrawTask (Artenzahlen), multiSelect (Schutzmaßnahmen), pairMatch (Art zu Herkunft), foodWebTask
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb2-wirbellose`, `bi-k6-lb2-insekten`, `bi-k6-lb2-krebstiere` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-wirbellose-biodiversitaet`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Angepasstheit von wirbellosen Tieren an Lebensweise und Lebensraum erläutern“, S. 32-33


### Gruppe `pflanzen` – Samenpflanzen, Nutzpflanzen, Pflanzenexperimente (OS Kl. 6, Gym Jg. 5 bis 9) (13 Themen, Datei `biologieErgPflanzen.ts`)

#### `bio-erg-samen-frucht-nachweis-staerke-fett` – Samen- und Fruchtbildung; experimenteller Nachweis von Stärke und Fett

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Von der Blüte zur Frucht: Bestäubung, Befruchtung, Samen- und Fruchtbildung; Fruchtformen und Verbreitung
  - Nachweis von Stärke (Iod-Kaliumiodid-Lösung) und Fett (Fettfleckprobe) in Samen
  - Versuchsprotokoll: Vermutung, Durchführung, Beobachtung, Ergebnis
- **Interaktionen:** dragDropSort (Blüte → Frucht), dragDropSlots classify (Reaktion → Nährstoff), imageLabelSlots (bluete-schema-nummeriert.svg), multiSelect (Versuchsdeutung), causeEffect, pairMatch (Frucht zu Verbreitung), cloze (max. 2)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb1-bluete`, `bi-k6-lb1-samenpflanzen`, `bi-k6-lb1-familien` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k6-lb1-samen-frucht`; `oberschule-sachsen-rs-biologie: os-bio-rs-k6-lb1-samen-frucht`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 1, S. 12-13

#### `bio-erg-nutzung-samenpflanzen` – Nutzung und Bedeutung verschiedener Vertreter der Samenpflanzen beurteilen

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Nutzpflanzen (Getreide, Kartoffel, Raps, Obst, Heil- und Faserpflanzen) und ihre Verwendung
  - Bedeutung von Samenpflanzen für Ernährung, Rohstoffe, Sauerstoff und Lebensräume
  - Nutzung beurteilen (Nutzen, Risiken, Nachhaltigkeit)
- **Interaktionen:** pairMatch (Pflanze zu Nutzung), dragDropSlots classify (Nahrung/Rohstoff/Heilpflanze), multiSelect (Pro- und Kontraargumente), causeEffect, valueTask (Anbauflächen/Erträge einfach), choicePick
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb1-samenpflanzen`, `bi-k6-lb1-baeume`, `bi-k6-lb1-fotosynthese` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k6-lb1-nutzung-bedeutung`; `oberschule-sachsen-rs-biologie: os-bio-rs-k6-lb1-nutzung-bedeutung`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 1, S. 12-13

#### `bio-erg-bluete-zerlegen-lupe-zeichnen` – Zerlegen einer Blüte, Betrachten mit der Lupe, zeichnerisches Darstellen

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Blütenteile (Kelch, Krone, Staub-, Fruchtblätter) in der Reihenfolge des Zerlegens finden und benennen
  - Umgang mit Lupe und Pinzette; Regeln für Naturzeichnungen (Bleistift, Beschriftungsstriche, Größenangabe)
  - Zeichnung und Realobjekt vergleichen
- **Interaktionen:** imageLabelSlots (bluete-schema-nummeriert.svg), dragDropSort (Arbeitsschritte), multiSelect (Zeichenregeln), valueTask (Vergrößerungsfaktor Lupe), pairMatch (Teil zu Funktion), microscopeTask nur für Lupen-Teile
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb1-bluete` (Blütenaufbau; Faktenabgleich), `bi-k6-lb5-mikroskop`.
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k6-lb2-bluete-zerlegen`; `oberschule-sachsen-rs-biologie: os-bio-rs-k6-lb2-bluete-zerlegen`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 2, S. 13

#### `bio-erg-kultur-wildpflanzen-familien` – Bedeutung der Pflanzenfamilien als Kultur- und Wildpflanzen

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Familien (Kreuzblütler, Rosengewächse, Schmetterlingsblütler, Süßgräser) mit Merkmalen und Vertretern
  - Kulturpflanzen aus der Familie und ihre Wildformen; Bedeutung als Nahrung, Rohstoff, Lebensraum
  - Wildpflanzenschutz
- **Interaktionen:** dragDropSlots classify (Art zu Familie, Kultur/Wild), pairMatch (Familie zu Merkmal), idKeyTask (einfacher Familienschlüssel), imageLabelSlots (bluete-schema-nummeriert.svg), multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb1-familien`, `bi-k6-lb1-bestimmung` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k6-lb2-kultur-wildpflanzen`; `oberschule-sachsen-rs-biologie: os-bio-rs-k6-lb2-kultur-wildpflanzen`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 2, S. 13

#### `bio-erg-samen-sporenpflanzen-vergleich` – Samen- und Sporenpflanzen im Vergleich (Bau, Fortpflanzung, Bedeutung)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Vergleichskriterien: Organe, Samen/Sporen, Wasserabhängigkeit der Befruchtung, Lebensraum (Moos, Farn, Schachtelhalm, Nadel-/Laubbaum)
  - Fortpflanzung: Samenbildung und Verbreitung gegenüber Sporen
  - Bedeutung (Torf, Kohle, Holz, Heilmittel)
- **Interaktionen:** dragDropSlots classify (Merkmal zu Samen-/Sporenpflanze, Vergleichsmatrix), pairMatch, dragDropSort (Entwicklungsschritte Farn), multiSelect, causeEffect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb4-sporempflanzen`, `bi-k6-lb1-samenpflanzen` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k6-lb3-vergleich-samen-sporen`; `oberschule-sachsen-rs-biologie: os-bio-rs-k6-lb3-vergleich-samen-sporen`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 3, S. 13

#### `bio-erg-nutzpflanzen-untersuchen` – Betrachten und Untersuchen von Nutzpflanzen (Wahlbereich)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Nutzpflanzen (Kartoffel, Getreide, Raps, Möhre) betrachten: Organe, Speicherorgane, Besonderheiten
  - Einfache Untersuchungen (Lupe, Iodprobe, Schnitt) planen und deuten
  - Beobachtungen dokumentieren
- **Interaktionen:** dragDropSlots classify (Pflanzenorgan als Nutzteil), imageLabelSlots (laubblatt-querschnitt-nummeriert.png), pairMatch (Untersuchung zu Ergebnis), multiSelect (Beobachtung/Deutung), dragDropSort (Untersuchungsablauf)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb1-organe`, `bi-k6-lb1-samenpflanzen` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k6-lbw1-betrachten-untersuchen`; `oberschule-sachsen-rs-biologie: os-bio-rs-k6-lbw1-betrachten-untersuchen`
- **Lehrplan:** OS-LP 2025, Kl. 6, LBW 1, S. 16

#### `bio-erg-ernaehrung-zellteilung-wachstum-os` – Autotrophe und heterotrophe Ernährung, Zellteilung und Wachstum (OS Kl. 6)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Autotroph (Fotosynthese, Pflanzen) und heterotroph (Tiere, Pilze) einfach unterscheiden; Beispiele zuordnen
  - Wachstum durch Zellvermehrung (Zellteilung) in Wachstumszonen (Spross-, Wurzelspitze)
  - Zusammenhang Zellzahl – Größe einfach darstellen
- **Interaktionen:** dragDropSlots classify (autotroph/heterotroph), dragDropSort (Zellteilungsfolge vereinfacht, mitose-phasen-nummeriert.svg nur Grobfolge), valueTask (Zellzahl verdoppeln), curveDrawTask (Wachstum), causeEffect, pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb5-zellen`, `bi-k6-lb1-fotosynthese`, `bi-k6-lb4-nahrung` (Faktenabgleich, Gym-Tiefe nicht übernehmen).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k6-lb4-ernaehrung-zellteilung`; `oberschule-sachsen-rs-biologie: os-bio-rs-k6-lb4-ernaehrung-zellteilung`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 4, S. 14

#### `bio-erg-ungeschlechtliche-fortpflanzung-samenpflanzen` – Ungeschlechtliche und geschlechtliche Fortpflanzung der Samenpflanzen (Gymnasium Jg. 5/6)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Vegetative Vermehrung (Ausläufer, Knollen, Brutzwiebeln, Ableger, Stecklinge) gegenüber der Fortpflanzung durch Samen
  - Geschlechtliche und ungeschlechtliche Fortpflanzung mit Fachsprache beschreiben und vergleichen
  - Nutzen der vegetativen Vermehrung im Gartenbau
- **Interaktionen:** pairMatch (Pflanze zu Vermehrungsorgan), dragDropSlots classify (geschlechtlich/ungeschlechtlich), imageLabelSlots (bluete-schema-nummeriert.svg für den geschlechtlichen Weg), causeEffect, multiSelect, dragDropSort (Entwicklungsweg)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb1-bluete`, `bi-k6-lb1-samenpflanzen` (Faktenabgleich), `bi-k6-lb3-fortpflanzung-formen` (Wirbellose).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k56-samenpflanzen-ungeschlechtlich`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Samenpflanzen und ihre Entwicklung beschreiben“, S. 26-27

#### `bio-erg-kulturpflanzen-speicherstoffe` – Kulturpflanzen, Speicherstoffe und nachwachsende Rohstoffe (Gymnasium Jg. 5/6)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Ausgewählte Kulturpflanzen (Getreide, Kartoffel, Raps, Zuckerrübe) und ihre Speicherstoffe (Stärke, Fett, Zucker, Eiweiß)
  - Bedeutung für die Ernährung und als nachwachsende Rohstoffe (Biodiesel, Fasern)
  - Ertragssicherung und Pflanzenschutzmittel beurteilen
- **Interaktionen:** pairMatch (Pflanze zu Speicherstoff/Speicherorgan), dragDropSlots classify (Nahrung/Rohstoff), valueTask (Ertragsvergleich), multiSelect (Pflanzenschutzmaßnahmen), causeEffect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb1-organe`, `bi-k6-lb1-samenpflanzen` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k56-samenpflanzen-kulturpflanzen`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Samenpflanzen und ihre Entwicklung beschreiben“, S. 26-27

#### `bio-erg-keimung-speicherstoffe-experimente` – Experimente: Keimung, Wachstum, Nachweis von Stärke und Fett, Sezieren von Pflanzenorganen (Gymnasium Jg. 5/6)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Bedingungen für Keimung und Wachstum (Wasser, Wärme, Sauerstoff, Licht): Versuchsplanung mit Kontrollansatz
  - Nachweis der Speicherstoffe Stärke und Fett; Sezieren von Samen und Pflanzenorganen
  - Protokollschema: Aufgabenstellung, Vorüberlegung, Materialien, Durchführung, Beobachtung, Auswertung, Fehlerbetrachtung
- **Interaktionen:** dragDropSort (Protokollschema ordnen), dragDropSlots classify (Ansatz mit/ohne Bedingung), curveDrawTask (Keimlingslänge über Zeit), valueTask (Keimrate in Prozent), multiSelect (Fehlerquellen), causeEffect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb1-samenpflanzen`, `bi-k6-lb1-fotosynthese` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k56-samenpflanzen-experimente`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Samenpflanzen und ihre Entwicklung beschreiben“, S. 26-27

#### `bio-erg-diffusion-osmose-sek1` – Diffusion und Osmose als physikalische Grundlagen des Wasserhaushaltes (Gymnasium Jg. 7/8)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Diffusion (Teilchenbewegung, Konzentrationsausgleich) und Osmose (Wasserbewegung durch halbdurchlässige Membran)
  - Modelle zur Osmose (Kartoffelversuch, Tintenfisch-Modell, Rosine), Plasmolyse als Beobachtung
  - Bedeutung für Wasseraufnahme der Wurzel und Zellturgor
- **Interaktionen:** dragDropSort (Ablauf Modellversuch), causeEffect (Konzentration → Wasserbewegung), curveDrawTask (Masseänderung Kartoffelstücke), imageLabelSlots (zelle-pflanze-nummern.svg), multiSelect, valueTask (Massenänderung in Prozent)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb1-wasser` (Gym Jg. 9 Wassertransport; nur Faktenabgleich), `bi-k6-lb5-zellen`; Diffusion/Osmose-Master liegen nur im GK 11.
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-pflanzen-osmose`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „System und Systemebenen am Beispiel von Samenpflanzen unter Einbeziehung der Umwelt erklären“, S. 36-37

#### `bio-erg-pflanzen-bedeutung-landwirtschaft` – Bedeutung von Pflanzen für Natur und Mensch, landwirtschaftliche Produktion (Gymnasium Jg. 7/8)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Pflanzen als Nahrungsgrundlage, Sauerstoffproduzenten, Lebensraum und Rohstoffquelle
  - Maßnahmen zur Steigerung der landwirtschaftlichen Produktion (Düngung, Züchtung, Bewässerung) und ihre Folgen
  - Daten zu Ernteerträgen lesen, vergleichen, bewerten
- **Interaktionen:** valueTask (Ertrag je Fläche, Prozentänderung), curveDrawTask (Ertragsentwicklung), multiSelect (Maßnahmen), causeEffect (Düngung → Gewässer), dragDropSlots classify, pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb1-pflanzen`, `bi-k9-lb2-stickstoff` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-pflanzen-bedeutung`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „System und Systemebenen am Beispiel von Samenpflanzen unter Einbeziehung der Umwelt erklären“, S. 36-37

#### `bio-erg-pflanzenwachstum-licht-wasser-naehrsalz` – Experimente zum Einfluss von Licht, Wasser und Nährsalz auf das Pflanzenwachstum (Gymnasium Jg. 9)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `pflanzen`
- **Inhalte/Kompetenzen:**
  - Hypothesengeleitet planen: abhängige/unabhängige/konstante Variablen, Kontrollansatz
  - Messreihen zum Wachstum (Höhe, Masse, Blattfläche) darstellen und deuten
  - Mangelsymptome (Nährsalze, Licht) erkennen und Fehlerquellen benennen
- **Interaktionen:** curveDrawTask (Wachstumskurven), dragDropSlots classify (Variablen), valueTask (Mittelwert, Prozent), multiSelect (Versuchsfehler), dragDropSort (Versuchsablauf), causeEffect (Mangel → Symptom)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb1-wasser`, `bi-k9-lb1-fotosynthese`, `bi-k9-lb2-faktoren` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k9-wald-experimente`
- **Lehrplan:** ST-Gym-LP 3.4 KSP „Wechselwirkungen zwischen Organismen untereinander und mit ihrer Umwelt im Ökosystem Wald erläutern“, S. 40-41


### Gruppe `zellegenetik` – Zelle, Mikroskopie, Mikroorganismen, Genetik Sek I (16 Themen, Datei `biologieErgZelleGenetik.ts`)

#### `bio-erg-mikroskopieren-dauer-frischpraeparate` – Präparieren und Mikroskopieren von Dauer- und Frischpräparaten, mikroskopische Zeichnungen (OS Kl. 6)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Teile des Mikroskops und ihre Funktion; Vorgehen beim Scharfstellen (kleine zu großer Vergrößerung)
  - Dauerpräparat und Frischpräparat unterscheiden; einfache Präparation (Zwiebelhaut, Wasserpest)
  - Mikroskopische Zeichnung: Regeln (Umrisse, Beschriftung, Vergrößerungsangabe), Vergrößerung berechnen
- **Interaktionen:** microscopeTask (Teile beschriften, Vergrößerung wählen/berechnen, scharf stellen), imageLabelSlots (mikroskop-blank.svg, zelle-pflanze-nummern.svg), dragDropSort (Arbeitsschritte), valueTask (Okular x Objektiv), multiSelect (Zeichenregeln), pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb5-mikroskop`, `bi-k6-lb5-zellen` (Faktenabgleich; Beschriftungsaufgaben neu bauen).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k6-lb4-praeparieren-zeichnen`; `oberschule-sachsen-rs-biologie: os-bio-rs-k6-lb4-praeparieren-zeichnen`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 4, S. 14

#### `bio-erg-einzeller-lebensfunktionen` – Einzeller: tierische und pflanzliche Vertreter, Lebensfunktionen und einfache Experimente

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Pantoffeltierchen (tierisch) und Chlorella (pflanzlich): Bau, Fortbewegung, Ernährung, Fortpflanzung
  - Lebensfunktionen eines Einzellers (Reizbarkeit, Nahrungsaufnahme, Ausscheidung, Teilung) beschreiben und vergleichen
  - Einfache Experimente (Reaktion auf Reize, Hefe-Zuckerlösung) planen und deuten
- **Interaktionen:** imageLabelSlots (pond-organisms-daphnia-cyclops.png für Kleinlebewesen im Wasser, zelle-tier-nummern.svg), dragDropSlots classify (tierisch/pflanzlich), causeEffect (Reiz → Reaktion), curveDrawTask (Populationswachstum im Aufguss), microscopeTask (Vergrößerung bestimmen), pairMatch (Lebensfunktion zu Organell)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lbw-pfuetze` (Wahlbereich), `bi-k6-lb5-zellen`, `bi-k7-lb1-bakterien-bau` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k6-lb4-einzeller`; `oberschule-sachsen-rs-biologie: os-bio-rs-k6-lb4-einzeller`; `sekundarschule-sachsen-anhalt-hs-biologie: sks-bio-hs-k7-mikrobiologie-einzeller`; `sekundarschule-sachsen-anhalt-rs-biologie: sks-bio-rs-k7-mikrobiologie-einzeller`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 4, S. 14 (OS); SKS-LP §3, S. 13 (Sek, Kl. 7)

#### `bio-erg-gewebe-mikroskopieren` – Gewebe mikroskopieren und zeichnen (Sekundarschule Kl. 7)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Pflanzliche Gewebe (Abschlussgewebe, Grundgewebe, Leitgewebe) und tierische Gewebe (Epithel, Muskel, Nerven, Binde-/Stützgewebe) unterscheiden
  - Gewebe im Schnittbild erkennen und zeichnerisch darstellen
  - Zusammenhang Gewebe – Organ – Organismus
- **Interaktionen:** microscopeTask, imageLabelSlots (laubblatt-querschnitt-nummeriert.png, zelle-pflanze-nummern.svg, neuron-ohne-beschriftung.svg), dragDropSlots classify (Gewebe zu Organ), pairMatch (Gewebe zu Funktion), dragDropSort (Ebenenfolge Zelle bis Organismus), multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb5-zellen`, `bi-k9-lb1-organisation` (Faktenabgleich); Gym-Master zu Geweben nur in der Oberstufe (`bi-gk11-lb1-gewebe`, tabu).
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-biologie: sks-bio-hs-k7-mikrobiologie-gewebe`; `sekundarschule-sachsen-anhalt-rs-biologie: sks-bio-rs-k7-mikrobiologie-gewebe`
- **Lehrplan:** SKS-LP §3, S. 13

#### `bio-erg-zellteilung-bedeutung` – Zellteilung für Wachstum, Fortpflanzung und Vermehrung (qualitativ, Jg. 7/8)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Bedeutung der Zellteilung: Wachstum, Erneuerung/Wundheilung, ungeschlechtliche Fortpflanzung (Einzeller, Vermehrung)
  - Zellteilung als Prozess in Grobschritten (Kernteilung, Plasmateilung), Chromosomen verdoppeln und verteilen
  - Geschlechtliche Fortpflanzung: Keimzellen entstehen durch besondere Teilung (nur Einordnung)
- **Interaktionen:** imageLabelSlots (mitose-phasen-nummeriert.svg), dragDropSort (Phasenfolge), dragDropSlots classify (Teilung für Wachstum/Fortpflanzung), valueTask (Zellzahl nach n Teilungen), causeEffect, pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb1-mutation-meiose` (nur Jg.-10-Niveau, Faktenabgleich); `bi-k6-lb5-zellen`.
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-biologie: sks-bio-hs-k7-mikrobiologie-zellteilung`; `sekundarschule-sachsen-anhalt-rs-biologie: sks-bio-rs-k7-mikrobiologie-zellteilung`; `gym-sachsen-anhalt-biologie: gym-st-bio-k78-zellen-zellteilung`
- **Lehrplan:** SKS-LP §3, S. 13 (Kl. 7/8); ST-Gym-LP 3.3 KSP „Zelluläre Strukturen von Organismen und zelluläre Prozesse beobachten und darstellen“, S. 28-29

#### `bio-erg-frischpraeparat-anfertigen-zeichnen` – Arbeitstechnik: Anfertigen von Frischpräparaten, Mikroskopieren und Zeichnen (OS RS Kl. 10)

- **Niveau:** rs (Realschule/RSA) | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Frischpräparat anfertigen (Objektträger, Deckglas, Anfärben mit Iod/Methylenblau, Luftblasen vermeiden)
  - Mikroskopieren mit mehreren Objektiven: Vergrößerung berechnen, Größe abschätzen
  - Zeichnung mit Beschriftung und Maßstab; Auswertung und Fehlersuche
- **Interaktionen:** microscopeTask (Vergrößerung, Gesichtsfeld, scharf stellen), dragDropSort (Präparationsschritte), valueTask (Größe aus Vergrößerung/Maßstab), imageLabelSlots (mikroskop-blank.svg), multiSelect (Fehlerbilder), causeEffect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb5-mikroskop` (Klasse 6; nur Abgleich); `bi-gk11-lb1-mikroskop-praktikum` (Oberstufe, tabu).
- **Ziel-Themen:** `oberschule-sachsen-rs-biologie: os-bio-rs-k10-lb3-mikroskopieren-praeparate`
- **Lehrplan:** OS-LP 2025, Kl. 10, LB 3, S. 29

#### `bio-erg-zelldifferenzierung-vielzeller` – Zelldifferenzierung bei Vielzellern; vom Einzeller zum Vielzeller (Gymnasium Jg. 7/8)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Zelldifferenzierung: gleiche Erbinformation, unterschiedliche Zelltypen (Muskel-, Nerven-, Blutzellen)
  - Arbeitsteilung, Gewebe und Organe als Folge der Differenzierung
  - Entwicklung vom Einzeller über Kolonie (Volvox) zum Vielzeller unter evolutionärem Aspekt
- **Interaktionen:** dragDropSlots classify (Zelltyp zu Funktion), dragDropSort (Evolutionsstufen Einzeller bis Vielzeller), causeEffect (Differenzierung → Spezialisierung), pairMatch, imageLabelSlots (neuron-ohne-beschriftung.svg, zelle-tier-nummern.svg), multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb5-zellen`, `bi-k6-lb5-zelltheorie` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-zellen-differenzierung`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Zelluläre Strukturen von Organismen und zelluläre Prozesse beobachten und darstellen“, S. 28-29

#### `bio-erg-hefe-bau-vermehrung` – Hefezelle: Bau, Vermehrung (Sprossung), Ernährungsweisen; Vergleich mit Bakterien

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Hefezelle als Pilz: Zellkern, Zellwand, Vakuole; Sprossung als ungeschlechtliche Vermehrung
  - Ernährungsweisen (Gärung ohne Sauerstoff, Zellatmung mit Sauerstoff) einfach gegenüberstellen
  - Vergleich der Baumerkmale von Hefepilzen (Eukaryot) und Bakterien (Prokaryot)
- **Interaktionen:** imageLabelSlots (bacterium-numbers.svg, zelle-tier-nummern.svg als Vergleich), dragDropSlots classify (Merkmal zu Hefe/Bakterium), dragDropSort (Sprossungsfolge), causeEffect (Zucker → CO2 + Ethanol), pairMatch, curveDrawTask (Teigvolumen/Zeit)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb1-bakterien-bau`, `bi-k7-lb1-mikroben`, `bi-k9-lbw-pilze` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-mikroorganismen-hefe`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Mikroorganismen und ihre Bedeutung für den Menschen darstellen“, S. 30-31

#### `bio-erg-bakterien-zersetzung-humus` – Bedeutung der Bakterien in der Natur: Zersetzung und Humusbildung

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Destruenten und Mineralisierung; Humusbildung im Boden
  - Langzeituntersuchung zum biologischen Abbau (Laubstreu, Obst, Kunststoff) planen und auswerten (SE oder LDE)
  - Stoffkreislauf-Bezug: Abbau ermöglicht Nährsalzaufnahme der Pflanzen
- **Interaktionen:** curveDrawTask (Masseabnahme der Probe), dragDropSort (Abbaukette Streu bis Humus), causeEffect (Temperatur/Feuchte → Abbaugeschwindigkeit), valueTask (Abbaurate Prozent), multiSelect (Versuchsfehler), foodWebTask (Zersetzer)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb1-mikroben`, `bi-k9-lb2-stoffkreis` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-mikroorganismen-natur`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Mikroorganismen und ihre Bedeutung für den Menschen darstellen“, S. 30-31

#### `bio-erg-konservierung-lebensmittel` – Verfahren zur Konservierung von Lebensmitteln erklären

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Verderb durch Mikroorganismen: Bedingungen für Vermehrung (Wasser, Wärme, Nährstoffe, Sauerstoff)
  - Konservierungsverfahren (Kühlen, Erhitzen, Trocknen, Einsalzen/Zuckern, Säuern, Vakuumieren, Pasteurisieren) und ihr Wirkprinzip
  - Verfahren beurteilen (Haltbarkeit, Nährwert, Geschmack)
- **Interaktionen:** pairMatch (Verfahren zu Wirkprinzip), dragDropSlots classify (Verfahren zu Bedingung, die entzogen wird), causeEffect, curveDrawTask (Keimzahl bei Kühlung/Raumtemperatur), multiSelect, valueTask (Haltbarkeitsvergleich)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb1-hygiene`, `bi-k7-lb1-mikroben`, `bi-k7-lbw-mikroben` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-mikroorganismen-konservierung`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Mikroorganismen und ihre Bedeutung für den Menschen darstellen“, S. 30-31

#### `bio-erg-antibiotika-resistenz` – Antibiotika als Bekämpfungsmaßnahme, Einsatz in der Tierproduktion, Resistenzbildung (Gymnasium Jg. 7/8)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Wirkung von Antibiotika gegen Bakterien (nicht gegen Viren); sachgerechte Einnahme
  - Einsatz in der Tierproduktion und Folgen: Resistenzbildung durch Selektion (qualitativ)
  - Maßnahmen zur Eindämmung (gezielter Einsatz, Hygiene)
- **Interaktionen:** dragDropSort (Resistenzentstehung in Schritten), causeEffect (falsche Einnahme → Folge), curveDrawTask (Bakterienzahl mit/ohne Wirkstoff), multiSelect (Maßnahmen), dragDropSlots classify (Bakterien/Viren: wirksam/unwirksam), valueTask
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb1-bakterien-bau`, `bi-k7-lb1-viren`, `bi-k7-lb2-immun` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-mikroorganismen-antibiotika`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Mikroorganismen und ihre Bedeutung für den Menschen darstellen“, S. 30-31

#### `bio-erg-wachstumskurven-mikroorganismen` – Wachstum von Bakterien- und Hefekulturen grafisch darstellen und auswerten

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Wachstumsphasen (Anlauf-, exponentielle, stationäre, Absterbephase) im Diagramm erkennen
  - Verdopplungszeit und Prozentrechnung (Zellzahl nach n Teilungen); Diagramme aus Materialien auswerten
  - Einfluss von Temperatur und Nährstoffen auf das Wachstum
- **Interaktionen:** curveDrawTask (Wachstumskurve mit Phasen), valueTask (Verdopplungszeit, Prozent), dragDropSlots classify (Phase zu Merkmal), multiSelect (Diagrammaussagen), causeEffect, pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb2-population` (Populationswachstum; Faktenabgleich), `bi-k7-lb1-bakterien-bau`.
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-mikroorganismen-wachstum`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Mikroorganismen und ihre Bedeutung für den Menschen darstellen“, S. 30-31

#### `bio-erg-krebs-zellteilungsstoerung` – Krebs: Zellteilung als Grundlage, Umwelt, Prädisposition (Gymnasium Jg. 10)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Unkontrollierte Zellteilung und Tumorbildung; gutartig/bösartig, Metastasen (qualitativ)
  - Risikofaktoren (Rauchen, UV-Strahlung, Ernährung) und erbliche Prädisposition
  - Früherkennung und Vorsorge
- **Interaktionen:** dragDropSort (Entstehung eines Tumors), causeEffect (Mutagen → Zellteilungsstörung), dragDropSlots classify (Risikofaktor/Schutz), valueTask (Risikovergleich Prozent), multiSelect, curveDrawTask (Inzidenz nach Alter)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb1-mutation-meiose`, `bi-k10-lb1-erbkrankheiten` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k10-vererbung-krebs`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Vererbungsvorgänge als Merkmal des Lebens darstellen und deren Gesetzmäßigkeiten anwenden“, S. 42-43

#### `bio-erg-mutation-modifikation-os` – Mutationen und Modifikationen: Mutagene, Umweltfaktoren, Vielfalt als Folge

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Mutation: Veränderung des Erbguts, Mutagene (UV, Strahlung, Chemikalien), erblich
  - Modifikation: umweltbedingte, nicht erbliche Veränderung innerhalb der Reaktionsnorm (Löwenzahn, Himalaya-Kaninchen)
  - Modifikation und Mutation vergleichen; Vielfalt als Folge
- **Interaktionen:** dragDropSlots classify (Beispiel zu Mutation/Modifikation, erblich/nicht erblich), causeEffect (Faktor → Veränderung), curveDrawTask (Merkmalsausprägung vs. Umweltfaktor, Reaktionsnorm), valueTask (Messwerte, Mittelwert), pairMatch, multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb1-mutation-meiose` (Mutation, in anderen Pack-Themen vergeben); Modifikationen fehlen im Master.
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k9-lb2-mutation-modifikation`; `oberschule-sachsen-rs-biologie: os-bio-rs-k9-lb2-mutation-modifikation`; `sekundarschule-sachsen-anhalt-rs-biologie: sks-bio-rs-k10-genetik-modifikation`
- **Lehrplan:** OS-LP 2025, Kl. 9, LB 2, S. 25-26; SKS-LP §3, S. 17 (Kl. 10, RS)

#### `bio-erg-software-genetik-k9` – Anwenden von Software bei genetischen Themen (OS Kl. 9, Wahlbereich)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Einfache Software/Simulation zu Kreuzungen und Chromosomen (Kreuzungssimulation, Karyogramm-Ansicht) bedienen
  - Ergebnisse der Software mit der Erwartung (Regeln) vergleichen
  - Grenzen von Simulationen benennen
- **Interaktionen:** punnettTask (Kreuzung ausführen und auswerten), valueTask (Verhältnisse), multiSelect (Aussagen zur Simulation), dragDropSort (Bedienschritte), causeEffect, pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb1-mendel`, `bi-k10-lb1-genetik` (Faktenabgleich; Mendel-Aufgaben nicht übernehmen).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k9-lbw1-software-genetik`; `oberschule-sachsen-rs-biologie: os-bio-rs-k9-lbw1-software-genetik`
- **Lehrplan:** OS-LP 2025, Kl. 9, LBW 1, S. 26

#### `bio-erg-software-genetik-k10` – Anwenden von Software bei genetischen Themen (OS RS Kl. 10, Wahlbereich)

- **Niveau:** rs (Realschule/RSA) | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Software zu Stammbäumen, DNA-Sequenzen oder Gentechnik-Simulation (Schneiden/Ligieren) nutzen
  - Ergebnisse interpretieren und mit Merkmalsvererbung verknüpfen
  - Datenschutz/Ethik bei genetischen Daten
- **Interaktionen:** pedigreeTask (Stammbaum auswerten), sequenceTask (Gegenstrang/Transkription), punnettTask, multiSelect (ethische Fragen), valueTask (Wahrscheinlichkeiten), dragDropSort
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb1-humangenetik`, `bi-k10-lbw-transgen` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-rs-biologie: os-bio-rs-k10-lbw2-software-genetik`
- **Lehrplan:** OS-LP 2025, Kl. 10, LBW 2, S. 29

#### `bio-erg-modifikation-rekombination-gym` – Variabilität: Modifikation und interchromosomale Rekombination (Gymnasium Jg. 10)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `zellegenetik`
- **Inhalte/Kompetenzen:**
  - Interchromosomale Rekombination: zufällige Verteilung mütterlicher/väterlicher Chromosomen, Kombinationszahl 2^n
  - Modellexperiment zur Rekombination (Chromosomenmodelle ziehen und auswerten)
  - Modifikation: Messwerte (z. B. Pflanzenhöhe unter verschiedenen Bedingungen) grafisch darstellen und von Mutation abgrenzen
- **Interaktionen:** valueTask (2^n Kombinationen), punnettTask (Gametenkombinationen), curveDrawTask (Reaktionsnorm), dragDropSlots classify (Rekombination/Modifikation/Mutation), causeEffect, multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb1-mutation-meiose`, `bi-k10-lb1-mendel` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k10-vererbung-modifikation`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Vererbungsvorgänge als Merkmal des Lebens darstellen und deren Gesetzmäßigkeiten anwenden“, S. 42-43


### Gruppe `mensch` – Mensch, Gesundheit, Nachweisexperimente, Medienkompetenz (12 Themen, Datei `biologieErgMensch.ts`)

#### `bio-erg-einblick-biologie-nutzen` – Einblick in den Gegenstand der Biologie: Nutzen für Gesundheit und Umweltschutz

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Biologie als Wissenschaft von den Lebewesen; Teilgebiete (Zoologie, Botanik, Humanbiologie, Ökologie)
  - Beispiele für Nutzen: Gesundheit (Impfung, Hygiene), Umweltschutz (Artenschutz, Gewässerschutz)
  - Einfache Arbeitsweisen (Beobachten, Vergleichen, Experimentieren) kennen
- **Interaktionen:** pairMatch (Teilgebiet zu Untersuchungsgegenstand), dragDropSlots classify (Beispiel zu Gesundheit/Umweltschutz), multiSelect (Arbeitsweisen), causeEffect, choicePick, dragDropSort (Methodenschritte)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb1-arbeitsweisen`, `bi-k5-lb1-kennzeichen`, `bi-k5-lb1-merkmale` (Faktenabgleich; einführender Inhalt).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k5-lb1-einblick-biologie`; `oberschule-sachsen-rs-biologie: os-bio-rs-k5-lb1-einblick-biologie`
- **Lehrplan:** OS-LP 2025, Kl. 5, LB 1, S. 7

#### `bio-erg-enzyme-os` – Enzyme: Begriff, Wirkungsweise; Schülerexperiment Löslichkeit Stärke – Traubenzucker

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Enzyme als Biokatalysatoren: Substratspezifität (Schlüssel-Schloss einfach), Temperatur- und pH-Abhängigkeit (qualitativ)
  - Speichelamylase: Stärke wird zu Traubenzucker abgebaut
  - Experiment: Stärkenachweis (Iod), Traubenzuckernachweis, Kontrollansatz
- **Interaktionen:** causeEffect (Faktor → Aktivität), curveDrawTask (Aktivität gegen Temperatur), dragDropSort (Versuchsablauf), dragDropSlots classify (Enzym zu Substrat), multiSelect (Versuchsdeutung), imageLabelSlots (digestive-system-unlabeled.svg, Verdauungsorte)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb3-naehrstoffe`, `bi-k7-lb3-organe` (Enzyme nur beiläufig; Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k7-lb1-enzyme`; `oberschule-sachsen-rs-biologie: os-bio-rs-k7-lb1-enzyme`
- **Lehrplan:** OS-LP 2025, Kl. 7, LB 1, S. 17-19

#### `bio-erg-atmungsnachweis` – Nachweis der Abgabe von Kohlenstoffdioxid und Wasser bei der Atmung (Schülerexperiment)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Ausgeatmete Luft: erhöhter CO2-Gehalt (Kalkwasser trübt sich), Wasserdampf (beschlagenes Glas)
  - Versuchsaufbau mit Kontrollversuch (Frischluft) und Auswertung
  - Zusammenhang mit Gasaustausch in der Lunge
- **Interaktionen:** dragDropSort (Versuchsablauf), causeEffect (Atemluft → Kalkwassertrübung), dragDropSlots classify (Beobachtung zu Nachweis), multiSelect (Versuchsfehler), imageLabelSlots (saeuger-atemweg-schema.jpg), valueTask (Atemvolumen/Minute)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb3-atmung`, `bi-k7-lb3-gasaustausch` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k7-lb1-atmungsnachweis`; `oberschule-sachsen-rs-biologie: os-bio-rs-k7-lb1-atmungsnachweis`
- **Lehrplan:** OS-LP 2025, Kl. 7, LB 1, S. 17-19

#### `bio-erg-blutgruppen-blutspende` – Blutgruppen, Blutübertragung, Blutspende (Rhesusfaktor nur Differenzierung)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - AB0-System: Antigene auf den roten Blutzellen, Antikörper im Serum; verträgliche Blutgruppen bei Transfusion
  - Blutspende: Ablauf, Voraussetzungen, Bedeutung; Rhesusfaktor als Differenzierung
  - Blutgruppenbestimmung (Agglutination) auswerten
- **Interaktionen:** dragDropSlots classify (Spender zu Empfänger), pairMatch (Blutgruppe zu Antigen/Antikörper), causeEffect (falsche Transfusion → Agglutination), valueTask (Verteilung der Blutgruppen in Prozent), multiSelect, dragDropSort (Ablauf Blutspende)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb1-blutgruppen` (Vererbung der Blutgruppen, anderes Thema), `bi-k7-lb2-blut` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k7-lb1-blutgruppen`; `oberschule-sachsen-rs-biologie: os-bio-rs-k7-lb1-blutgruppen`
- **Lehrplan:** OS-LP 2025, Kl. 7, LB 1, S. 17-19

#### `bio-erg-luftschadstoffe-schutz` – Schutzmaßnahmen vor Luftschadstoffen (Wahlbereich)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Luftschadstoffe (Feinstaub, Ozon, Stickoxide, Tabakrauch) und Wirkung auf die Atemwege
  - Schutzmaßnahmen (Verkehrsreduktion, Filter, Masken, Verhalten bei Smog)
  - Messwerte (Feinstaub, Luftqualitätsindex) lesen und bewerten
- **Interaktionen:** causeEffect (Schadstoff → Wirkung), valueTask (Messwert gegen Grenzwert), curveDrawTask (Tagesverlauf Feinstaub), multiSelect (Schutzmaßnahmen), dragDropSlots classify, imageLabelSlots (saeuger-atemweg-schema.jpg)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb3-atemmechanik`, `bi-k7-lb3-lunge` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k7-lbw1-luftschadstoffe`; `oberschule-sachsen-rs-biologie: os-bio-rs-k7-lbw1-luftschadstoffe`
- **Lehrplan:** OS-LP 2025, Kl. 7, LBW 1, S. 20

#### `bio-erg-infektionsvorbeugung-koerperabwehr` – Vorbeugung vor Infektionskrankheiten: Lebensweise, Gesundheit, Stärkung der Körperabwehr

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Infektionswege und Vorbeugung (Hygiene, Impfung, Ernährung, Schlaf, Bewegung)
  - Körperabwehr stärken: gesunde Lebensweise, Abhärtung, Grenzen
  - Entscheidungsfälle (Erkältung, Grippe, Impflücke) beurteilen
- **Interaktionen:** dragDropSlots classify (Maßnahme zu Vorbeugungsart), causeEffect, multiSelect (wirksame Maßnahmen), dragDropSort (Infektionskette), valueTask (Impfquote einfache Prozente), pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb2-immun`, `bi-k7-lb1-hygiene` (in LB 1 vergeben; Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k7-lbw3-immunsystem-staerken`; `oberschule-sachsen-rs-biologie: os-bio-rs-k7-lbw3-immunsystem-staerken`
- **Lehrplan:** OS-LP 2025, Kl. 7, LBW 3, S. 20

#### `bio-erg-hautpflege` – Möglichkeiten der Hautpflege: Lebensweise und Hautbeschaffenheit (Wahlbereich)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Bau und Funktionen der Haut (Schutz, Temperatur, Sinn) und Hauttypen
  - UV-Schutz, Pflegemittel, Ernährung und Flüssigkeit; Lebensweise und Hautbeschaffenheit
  - Hautschäden und Vorbeugung (Sonnenbrand, Akne)
- **Interaktionen:** causeEffect (Verhalten → Hautfolge), dragDropSlots classify (Maßnahme zu Hauttyp/Zweck), multiSelect, valueTask (Lichtschutzfaktor-Rechnung einfach), pairMatch, choicePick
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k8-lb1-haut`, `bi-k7-lb3-haut-niere` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k8-lbw1-hautpflege`; `oberschule-sachsen-rs-biologie: os-bio-rs-k8-lbw1-hautpflege`
- **Lehrplan:** OS-LP 2025, Kl. 8, LBW 1, S. 23

#### `bio-erg-krankheiten-ausbreitung-tourismus` – Menschliches Verhalten und Ausbreitung von Krankheiten (Massentourismus, Seuchen, WHO)

- **Niveau:** rs (Realschule/RSA) | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Ausbreitungswege von Erregern (Reiseverkehr, Handel) und historische/aktuelle Seuchen
  - Rolle der WHO und Maßnahmen (Impfprogramme, Quarantäne, Meldepflicht)
  - Verhalten, das Ausbreitung fördert oder bremst
- **Interaktionen:** curveDrawTask (Ausbreitungskurve, Wirkung von Maßnahmen), causeEffect, dragDropSlots classify, multiSelect (Maßnahmen), valueTask (Reproduktionszahl vereinfacht, Prozente), dragDropSort (Ausbreitungsfolge)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb1-viren`, `bi-k7-lb1-hygiene` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-rs-biologie: os-bio-rs-k10-lb3-krankheiten-ausbreitung`
- **Lehrplan:** OS-LP 2025, Kl. 10, LB 3, S. 29

#### `bio-erg-berufsbilder-biologie` – Einblick in Berufsbilder mit Grundlagenschwerpunkt Biologie

- **Niveau:** rs (Realschule/RSA) | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Berufsfelder (Pflege, Labor, Landwirtschaft, Umweltschutz, Medizin, Tierhaltung)
  - Anforderungen und Tätigkeiten; Zuordnung biologischer Inhalte zu Berufen
  - Informationsquellen zur Berufswahl
- **Interaktionen:** pairMatch (Beruf zu Tätigkeit), dragDropSlots classify (Beruf zu Berufsfeld), multiSelect (Anforderungen), choicePick (Szenarien), causeEffect (Interesse → Berufsfeld)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Kein Master; Orientierung an `bi-k10-lbw-leben` nur als Kontext.
- **Ziel-Themen:** `oberschule-sachsen-rs-biologie: os-bio-rs-k10-lb3-berufsbilder`
- **Lehrplan:** OS-LP 2025, Kl. 10, LB 3, S. 29

#### `bio-erg-naehrstoffnachweise-lebensmittel` – Nährstoffnachweise: Stärke, Glucose, Protein in Lebensmitteln (Gymnasium Jg. 7/8)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Stärke (Iod-Kaliumiodid-Lösung), Glucose (Glucose-Teststreifen), Protein (Biuret-Reaktion) nachweisen
  - Durchführung, Beobachtung, Auswertung mit Positiv- und Negativkontrolle; Protokoll
  - Lebensmittel nach Nährstoffgehalt einordnen
- **Interaktionen:** dragDropSlots classify (Reaktion zu Nährstoff, Lebensmittel zu Ergebnis), dragDropSort (Protokollschritte), causeEffect (Reagenz → Farbumschlag), multiSelect (Fehlerquellen), pairMatch, valueTask (Nährwertanteile)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb3-naehrstoffe`, `bi-k7-lb3-ernaehrung` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k78-mensch-naehrstoffnachweis`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „System und Systemebenen am Beispiel des Menschen unter Einbeziehung seiner Umwelt erklären“, S. 34-35

#### `bio-erg-nervensysteme-vergleich` – Nervensysteme im Vergleich: netzförmig, Strickleiter, Zentralnervensystem (Gymnasium Jg. 9)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Netzförmiges Nervensystem (Nesseltiere), Strickleiternervensystem (Ringelwürmer, Gliederfüßer), Zentralnervensystem (Wirbeltiere)
  - Vergleich bezüglich Bau, Funktion und Komplexität
  - Zusammenhang Nervensystem – Lebensweise
- **Interaktionen:** dragDropSlots classify (Tiergruppe zu Nervensystem), imageLabelSlots (neuron-ohne-beschriftung.svg, spinne-innen-nummeriert.svg, ameise-arbeiterin-nummeriert.svg), pairMatch, dragDropSort (Komplexitätsreihe), causeEffect, multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb2-nesseltiere`, `bi-k6-lb2-ringelwuermer`, `bi-k8-lb1-gehirn`, `bi-k8-lb1-nerv-reflex` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k9-mensch-umwelt-nervensysteme`
- **Lehrplan:** ST-Gym-LP 3.4 KSP „Wechselwirkungen zwischen Mensch und Umwelt darstellen“, S. 38-39

#### `bio-erg-medien-beurteilen` – Darstellungen biologischer Themen in den Medien beurteilen (OS Kl. 9, Wahlbereich)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `mensch`
- **Inhalte/Kompetenzen:**
  - Quellen prüfen: Autor, Datum, Belege, Absicht; Fakt und Meinung unterscheiden
  - Typische Fehler (Verallgemeinerung, falsche Kausalität, Diagrammtricks) in Medienberichten erkennen
  - Biologische Aussagen mit Fachwissen prüfen
- **Interaktionen:** multiSelect (Behauptungen prüfen), dragDropSlots classify (Fakt/Meinung/Werbeaussage), causeEffect (Korrelation ≠ Ursache), valueTask (Diagrammwerte prüfen), pairMatch (Fehlertyp zu Beispiel), choicePick
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Kein Master; thematisch ähnlich den Bewertungsaufgaben von `bi-k8-lbw-stress`, `bi-k10-lbw-transgen` (nur Abgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k9-lbw2-medien`; `oberschule-sachsen-rs-biologie: os-bio-rs-k9-lbw2-medien`
- **Lehrplan:** OS-LP 2025, Kl. 9, LBW 2, S. 26


### Gruppe `oekoevo` – Ökologie, Umweltmessung, Nachhaltigkeit, Evolution Sek I, Methoden OS Kl. 10 (14 Themen, Datei `biologieErgOekoEvo.ts`)

#### `bio-erg-ef-wechselwirkungen` – Erschließungsfeld Wechselwirkungen (Organismen und Umwelt; Methodentraining Experimentieren und Auswerten)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Wechselwirkungen zwischen Lebewesen und Umweltfaktoren (Licht, Wasser, Temperatur) und zwischen Lebewesen (Räuber–Beute, Konkurrenz, Symbiose)
  - Experimentieren: Fragestellung, Vermutung, Versuchsplan mit einer veränderten Variablen, Beobachtung, Auswertung
  - Wechselwirkungen in Diagrammen und Wirkungsgefügen darstellen
- **Interaktionen:** Methodenaufgaben: causeEffect (Wirkungsgefüge), curveDrawTask (Messreihe darstellen), dragDropSort (Versuchsschritte), dragDropSlots classify (Variable konstant/verändert/gemessen), foodWebTask, multiSelect (Schlüsse aus Messdaten), valueTask (Mittelwert)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb2-faktoren`, `bi-k9-lb2-oekosystem`, `bi-k9-lb2-wald-gewaesser` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k9-lb1-ef-wechselwirkungen`; `oberschule-sachsen-rs-biologie: os-bio-rs-k9-lb1-ef-wechselwirkungen`
- **Lehrplan:** OS-LP 2025, Kl. 9, LB 1, EF, S. 24-25

#### `bio-erg-umweltfaktoren-messen-protokollieren` – Experimentelles Ermitteln zweier abiotischer Umweltfaktoren und Protokollieren (OS Kl. 9)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Messen abiotischer Faktoren (Lufttemperatur, Bodenfeuchte, Lichtstärke, pH) mit Messgeräten
  - Messwerte erfassen, Tabelle und Diagramm anlegen, Messfehler abschätzen
  - Protokoll: Fragestellung, Material, Durchführung, Beobachtung, Auswertung
- **Interaktionen:** valueTask (Skalenwerte ablesen), curveDrawTask (Tagesgang Temperatur/Licht), dragDropSort (Protokollteile), pairMatch (Messgerät zu Faktor), multiSelect (Messfehler), causeEffect (Faktor → Vorkommen einer Art), stopwatchTask (Zeitmessungen)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb2-faktoren`, `bi-k9-lb2-klima` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k9-lb1-messen-umweltfaktoren`; `oberschule-sachsen-rs-biologie: os-bio-rs-k9-lb1-messen-umweltfaktoren`
- **Lehrplan:** OS-LP 2025, Kl. 9, LB 1, S. 24-25

#### `bio-erg-nahrungsnetze-zeigerarten` – Einfache Nahrungsnetze im Ökosystem; Zeigerarten und Messen von Umweltfaktoren (Wahlbereich)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Nahrungsketten zu Nahrungsnetzen verknüpfen: Produzent, Konsument, Destruent
  - Zeigerarten (Flechten, Brennnessel, Bachflohkrebs) und ihre Aussage über Umweltbedingungen
  - Messen von Umweltfaktoren zur Deutung des Vorkommens
- **Interaktionen:** foodWebTask (Netz auswerten, Rollen, Ausfall einer Art), dragDropSlots classify (Zeigerart zu Standortbedingung), pairMatch, causeEffect, multiSelect, idKeyTask (Bestimmung Zeigerart)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb2-nahrungskette`, `bi-k9-lb2-oekosystem` (in LB 1 vergeben; Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-hs-biologie: os-bio-hs-k9-lbw3-einfache-nahrungsnetze`; `oberschule-sachsen-rs-biologie: os-bio-rs-k9-lbw3-einfache-nahrungsnetze`
- **Lehrplan:** OS-LP 2025, Kl. 9, LBW 3, S. 26

#### `bio-erg-lebensraeume-feld-park` – Lebensräume Feld und Park (Sekundarschule Kl. 6)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Feld und Park als Lebensräume: Lebewesen, Lebensbedingungen, Einfluss des Menschen
  - Informationen durch Exkursion vor Ort entnehmen (Beobachtungsbogen, Artenliste)
  - Vergleich der Lebensräume (Vielfalt, Pflege, Bewirtschaftung)
- **Interaktionen:** dragDropSlots classify (Art zu Lebensraum), foodWebTask (Feld-Nahrungskette), multiSelect (Beobachtungsprotokoll), causeEffect (Mahd/Pflug → Folge), pairMatch, dragDropSort (Exkursionsablauf)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k6-lb4-wald`, `bi-k9-lbw-wiese` (Faktenabgleich).
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-biologie: sks-bio-hs-k6-lebensraeume-feld-park`; `sekundarschule-sachsen-anhalt-rs-biologie: sks-bio-rs-k6-lebensraeume-feld-park`
- **Lehrplan:** SKS-LP §3, S. 12

#### `bio-erg-stoffkreislaeufe-qualitativ` – Stoffkreisläufe in ausgewählten Lebensräumen (qualitativ, Sekundarschule Kl. 6)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Kreislauf von Kohlenstoff (CO2, Fotosynthese, Atmung) und von Nährsalzen (Pflanze, Tier, Zersetzer, Boden) einfach
  - Rollen von Produzenten, Konsumenten, Destruenten im Kreislauf
  - Störungen des Kreislaufs erkennen (Überdüngung, Rodung)
- **Interaktionen:** dragDropSort (Kreislaufstationen), causeEffect (Eingriff → Folge im Kreislauf), dragDropSlots classify (Rolle), pairMatch (Stoff zu Weg), foodWebTask, multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb2-stoffkreis`, `bi-k9-lb2-stickstoff` (K9; hier nur Faktenabgleich, qualitativ).
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-biologie: sks-bio-hs-k6-lebensraeume-stoffkreislaeufe`; `sekundarschule-sachsen-anhalt-rs-biologie: sks-bio-rs-k6-lebensraeume-stoffkreislaeufe`
- **Lehrplan:** SKS-LP §3, S. 12

#### `bio-erg-nachhaltige-entwicklung-agenda21` – Nachhaltige Entwicklung: drei Säulen, AGENDA 21 (Sekundarschule Kl. 9)

- **Niveau:** hs (Hauptschule/HSA), mitnutzbar für rs | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Drei Säulen (ökonomisch, ökologisch, sozial) dokumentieren und an Beispielen zuordnen
  - Umwelt- und Naturschutz, AGENDA 21 als Aktionsprogramm (global denken, lokal handeln)
  - Eigenes Konsumverhalten und Handlungsoptionen bewerten
- **Interaktionen:** dragDropSlots classify (Maßnahme zu Säule, Zielkonflikt), multiSelect (nachhaltige Entscheidungen), causeEffect, pairMatch (Begriff zu Beispiel), valueTask (Ökobilanz einfach), dragDropSort (Planungsschritte Projekt)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Kein Gym-Master K5–K10; `bi-k9-lb2-oekosystem` nur Kontext.
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-biologie: sks-bio-hs-k9-oekosystem-nachhaltigkeit`; `sekundarschule-sachsen-anhalt-rs-biologie: sks-bio-rs-k9-oekosystem-nachhaltigkeit`
- **Lehrplan:** SKS-LP §3, S. 16

#### `bio-erg-rudimentaere-organe` – Rückbildung und rudimentäre Organe als Evolutionsbelege (OS RS Kl. 10)

- **Niveau:** rs (Realschule/RSA) | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Rudimentäre Organe (Wurmfortsatz, Steißbein, Beckenreste beim Wal, Flügel beim Strauß) als Hinweis auf Abstammung
  - Rückbildung bei Höhlen- und Parasitenformen (Augen, Flügel)
  - Atavismus kurz abgrenzen
- **Interaktionen:** dragDropSlots classify (Merkmal zu rudimentär/homolog/analog), causeEffect (Lebensweise → Rückbildung), pairMatch (Tier zu Rudiment), imageLabelSlots (horse-skull-schematic.svg, axial-skeleton-anterior.png nur, wenn Beschriftungsfelder keine Lösung zeigen), multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb2-evolutionsbelege` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-rs-biologie: os-bio-rs-k10-lb2-rudimentaere-organe`
- **Lehrplan:** OS-LP 2025, Kl. 10, LB 2, S. 28

#### `bio-erg-uebergang-wasser-land` – Übergang Wasser–Land: Fische, Lurche, Landwirbeltiere (OS RS Kl. 10)

- **Niveau:** rs (Realschule/RSA) | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Anpassungen beim Landgang (Extremitäten, Lungenatmung, Skelett, Haut) und Übergangsformen (Quastenflosser, Tiktaalik, Ichthyostega)
  - Fossilfunde und Zeitleiste (Devon)
  - Selektionsvorteile des Landlebens
- **Interaktionen:** dragDropSort (Zeitleiste Entwicklung), dragDropSlots classify (Merkmal fischartig/lurchartig), causeEffect (Lebensraumwechsel → Anpassung), pairMatch, multiSelect, imageLabelSlots (fish-internal-teleost-gille.svg für den Vergleich)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb2-evolutionsbelege`, `bi-k10-lb2-progression`, `bi-k10-lb3-erdzeit` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-rs-biologie: os-bio-rs-k10-lb2-wasser-land`
- **Lehrplan:** OS-LP 2025, Kl. 10, LB 2, S. 28

#### `bio-erg-fossilien-modelle` – Fossilien modellhaft nachbilden: Abdruck, Versteinerung, Einschluss

- **Niveau:** rs (Realschule/RSA), mitnutzbar für gym | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Fossilarten (Abdruck, Steinkern, Versteinerung, Einschluss in Bernstein/Eis) und Entstehungsbedingungen
  - Modellherstellung (Gips/Ton, Abdruck) und Übertragung aufs Original; Aussagekraft von Fossilien
  - Fossilisationsbedingungen (schnelle Einbettung, Sauerstoffabschluss) begründen
- **Interaktionen:** dragDropSort (Modellschritte/Fossilisation), dragDropSlots classify (Fossilart), pairMatch (Fossil zu Entstehung), causeEffect, multiSelect (Modellgrenzen), valueTask (Alter aus Schichten, einfach)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb3-erdzeit`, `bi-k10-lb2-evolutionsbelege` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-rs-biologie: os-bio-rs-k10-lbw1-fossilien-modelle`; `gym-sachsen-anhalt-biologie: gym-st-bio-k10-evolution-modellexperiment`
- **Lehrplan:** OS-LP 2025, Kl. 10, LBW 1, S. 29; Mitnutzung für ST-Gym-LP 3.5 S. 44-45 („Fossilien modellhaft nachbilden“)

#### `bio-erg-experimentieren-diagramme-os` – Experimentieren und Protokollieren (digitale Messwerterfassung), Diagramme und Wertetabellen (OS RS Kl. 10)

- **Niveau:** rs (Realschule/RSA) | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Experiment planen und protokollieren; digitale Messwerterfassung (Sensoren, Tabellenkalkulation)
  - Wertetabellen in Diagramme übertragen und umgekehrt; Tendenzen, Extremwerte, Zusammenhänge erkennen
  - Messunsicherheit und Wiederholung
- **Interaktionen:** curveDrawTask (Diagramm aus Wertetabelle), valueTask (Werte ablesen, Mittelwert, Prozent), dragDropSort (Protokollteile), multiSelect (Diagrammaussagen), causeEffect, dragDropSlots classify (Variablen), stopwatchTask
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb2-population`, `bi-k7-lb2-puls-blutdruck` für Datenbeispiele (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-rs-biologie: os-bio-rs-k10-lb3-experimentieren-diagramme`
- **Lehrplan:** OS-LP 2025, Kl. 10, LB 3, S. 29

#### `bio-erg-software-evolution` – Anwenden von Software bei evolutionsbiologischen Themen (OS RS Kl. 10, Wahlbereich)

- **Niveau:** rs (Realschule/RSA) | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Stammbaum- oder Selektionssimulation bedienen (z. B. Populationsentwicklung mit Selektionsdruck)
  - Ergebnisse (Häufigkeiten über Generationen) auswerten und deuten
  - Grenzen von Simulationen
- **Interaktionen:** curveDrawTask (Allelhäufigkeit über Generationen), valueTask (Prozentänderung), dragDropSort (Bedienschritte), causeEffect (Selektionsdruck → Verlauf), multiSelect (Deutung der Simulation), pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb2-selektion`, `bi-k10-lb2-evolutionstheorie` (Faktenabgleich).
- **Ziel-Themen:** `oberschule-sachsen-rs-biologie: os-bio-rs-k10-lbw3-software-evolution`
- **Lehrplan:** OS-LP 2025, Kl. 10, LBW 3, S. 29

#### `bio-erg-artbegriff-fuenf-reiche` – Biologischer Artbegriff, Ordnungssysteme und Fünf-Reiche-System (Gymnasium Jg. 10)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Biologischer Artbegriff (Fortpflanzungsgemeinschaft, fruchtbare Nachkommen) und Grenzen (Ringspezies, Hybride)
  - Künstliche und natürliche Systeme zur Ordnung der Organismen
  - Fünf-Reiche-System (Bakterien, Protisten, Pilze, Pflanzen, Tiere) mit Merkmalen
- **Interaktionen:** dragDropSlots classify (Organismus zu Reich, natürlich/künstlich), idKeyTask (dichotomer Schlüssel), dragDropSort (Rangstufen Art bis Reich), causeEffect (Hybride/Fruchtbarkeit), pairMatch, multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb7-systematik`, `bi-k6-lb3-systematik`, `bi-k10-lb2-artbildung` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k10-evolution-artbegriff`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Biologische Phänomene auf der Grundlage der Evolution interpretieren“, S. 44-45

#### `bio-erg-ultimate-proximate` – Ultimate und proximate Betrachtungsebene

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Proximate Frage (Wie funktioniert es? Mechanismus, Entwicklung) und ultimate Frage (Warum hat es sich entwickelt? Selektionsvorteil)
  - Beispiele aus Verhalten und Bau (Vogelzug, Gesang, Tarnung) zuordnen
  - Unangemessene finale Begründungen („damit …“) erkennen und umformulieren
- **Interaktionen:** dragDropSlots classify (Aussage zu proximat/ultimat), multiSelect (Formulierungen ohne Finalismus), pairMatch (Frage zu Antworttyp), causeEffect, choicePick, dragDropSort (Erklärungsebenen)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb2-verhalten`, `bi-k10-lb2-selektion` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k10-evolution-ultimat`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Biologische Phänomene auf der Grundlage der Evolution interpretieren“, S. 44-45

#### `bio-erg-modellexperiment-selektion` – Modellexperiment zur Selektion (Gymnasium Jg. 10)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `oekoevo`
- **Inhalte/Kompetenzen:**
  - Modellexperiment: Beutetiere (Perlen/Papierpunkte) unterschiedlicher Färbung auf Untergrund, Auslese durch „Räuber“
  - Auswertung der Häufigkeiten über mehrere Generationen; Selektionsdruck und Anpassung
  - Übertragung auf das Original (Birkenspanner) und Grenzen des Modells
- **Interaktionen:** curveDrawTask (Häufigkeit über Generationen), valueTask (Prozentanteile), dragDropSort (Versuchsablauf), causeEffect (Tarnung → Überlebenschance), multiSelect (Modellgrenzen), pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb2-selektion`, `bi-k10-lb2-evolutionstheorie` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-k10-evolution-modellexperiment`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Biologische Phänomene auf der Grundlage der Evolution interpretieren“, S. 44-45


### Gruppe `qp` – Qualifikationsphase Gym ST (gA und eA) (16 Themen, Datei `biologieErgQp.ts`)

#### `bio-erg-qp-experimentelle-methode` – Experimentelle Methode: Hypothese, Protokollschema, Kontrollansatz, konstante und variable Parameter (QP gA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Hypothese formulieren (wenn–dann), unabhängige/abhängige Variable, konstante Parameter, Kontrollansatz
  - Protokollschema; Daten zur Enzymwirkung (Temperatur, pH, Substratkonzentration) grafisch darstellen und auswerten
  - Fehlerbetrachtung und Reproduzierbarkeit
- **Interaktionen:** curveDrawTask (Enzymaktivität gegen Temperatur/pH), dragDropSlots classify (Parameter), dragDropSort (Protokollschema), valueTask (Aktivität, Mittelwert), multiSelect (Kontrollansatz sinnvoll?), causeEffect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-gk11-lb1-enzyme` (nur Faktenabgleich; Oberstufen-Niveau).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qga-reiz-methode`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Vom Reiz zur Reaktion“, S. 46-47

#### `bio-erg-qp-mutation-genmutation` – Mutation, Mutagene, Genmutation (QP gA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Mutation als Veränderung des genetischen Materials; Mutagene (UV, Röntgen, Chemikalien); Genmutation (Substitution, Insertion, Deletion)
  - Bedeutung für Individuum (Krankheit, Neutralität) und für die Evolution
  - Auswirkung auf Aminosäuresequenz (stille, Missense, Nonsense, Rasterschub)
- **Interaktionen:** sequenceTask (Mutation bestimmen, Codetabelle, Folgen für Aminosäuren), dragDropSlots classify (Mutationsart), causeEffect (Mutagen → Folge), pedigreeTask (erbliche Veränderung), multiSelect, valueTask (Mutationsrate)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb1-mutation-meiose`, `bi-k10-lb1-proteinsynthese` (Sek-I-Niveau; Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qga-dna-mutation`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Von der DNA zum Merkmal“, S. 48-49

#### `bio-erg-qp-proteinnachweis` – Nachweis von Proteinen (Schülerexperiment, QP gA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Biuret-Reaktion (Cu2+ in alkalischer Lösung, violett) als Proteinnachweis; Positiv- und Negativkontrolle
  - Versuchsdurchführung, Beobachtung, Auswertung, Protokoll
  - Aufbau von Proteinen (Peptidbindung) als Grundlage der Reaktion
- **Interaktionen:** dragDropSort (Versuchsablauf), dragDropSlots classify (Probe zu Ergebnis), causeEffect (Peptidbindung → Violettfärbung), multiSelect (Kontrollen, Fehlerquellen), pairMatch (Nachweis zu Stoffklasse), valueTask
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Kein Sek-I-Master; Oberstufen-Master zur Eiweißchemie nur zum Faktenabgleich (Aufgaben nicht übernehmen).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qga-dna-proteinnachweis`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Von der DNA zum Merkmal“, S. 48-49

#### `bio-erg-qp-chromatografie-nachweise-oeko` – Nachweis von Glucose und Stärke, Chromatografie von Blattfarbstoffen, Absorptions- und Wirkungsspektrum (QP gA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Nachweis von Glucose und Stärke (Fotosynthese-Produkt, Iod, Teststreifen)
  - Papier-/Dünnschichtchromatografie der Blattfarbstoffe; Trennprinzip
  - Absorptions- und Wirkungsspektrum der Fotosynthese deuten
- **Interaktionen:** curveDrawTask (Absorptionsspektrum zeichnen), valueTask (Rf-Wert), dragDropSlots classify (Pigment zu Bande), causeEffect (Wellenlänge → Fotosyntheserate), dragDropSort (Chromatografieablauf), multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb1-fotosynthese` (Sek I; Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qga-oeko-experimente`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Vom Umweltfaktor zum Ökosystem“, S. 50-52

#### `bio-erg-qp-selektion-ga` – Natürliche und sexuelle Selektion (QP gA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Natürliche Selektion: Variation, Überproduktion, Selektionsfaktoren, differenzielle Fortpflanzung
  - Sexuelle Selektion (intra-/intersexuell): Prachtmerkmale, Partnerwahl
  - Beispiele (Birkenspanner, Pfau) analysieren
- **Interaktionen:** dragDropSort (Selektionsablauf), dragDropSlots classify (natürlich/sexuell), curveDrawTask (Häufigkeitsentwicklung), causeEffect (Selektionsdruck → Allelhäufigkeit), multiSelect, valueTask (Fitness, relative Häufigkeit)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb2-selektion` (Sek-I-Niveau; Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qga-biodiversitaet-selektion`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Von der Entstehung des Lebens zur Biodiversität“, S. 53-54

#### `bio-erg-qp-homologie-analogie-konvergenz` – Homologie, Analogie, Konvergenz; Evolutionstendenzen: Coevolution, Spezialisierung, adaptive Radiation (QP gA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Homologiekriterien (Lage, spezifische Qualität, Kontinuität), Analogie und Konvergenz an Beispielen (Flügel, Augen, Flossen)
  - Coevolution (Blüte–Bestäuber), Spezialisierung, adaptive Radiation (Darwinfinken, Buntbarsche)
  - Stammbäume und Merkmalsvergleich lesen
- **Interaktionen:** dragDropSlots classify (Strukturpaar zu homolog/analog), imageLabelSlots (vogel-schnabel-typen.jpg, horse-skull-schematic.svg, carnivore-skull-schematic.svg, pig-skull-schematic.png für Homologien), pairMatch, causeEffect, multiSelect, dragDropSort
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb2-progression`, `bi-k10-lb2-spezialisierung` (Sek-I-Niveau; Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qga-biodiversitaet-homologie`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Von der Entstehung des Lebens zur Biodiversität“, S. 53-54

#### `bio-erg-qp-tracer-methode` – Tracer-Methode, experimentelle Methode, Nachweis von Stärke, Glucose, Protein in Lebensmitteln (QP eA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Tracer-Methode: Markierung mit Isotopen (14C, 15N, 32P), Nachweis über Strahlung, Beispiele (Calvin-Zyklus, Proteinsynthese)
  - Hypothese, Protokollschema, Kontrollansatz, konstante und variable Parameter
  - Nachweis von Stärke, Glucose, Protein in Lebensmitteln (Schülerexperiment)
- **Interaktionen:** dragDropSort (Ablauf Tracer-Experiment), causeEffect (Markierung → Nachweis im Produkt), dragDropSlots classify (Reagenz zu Stoff), curveDrawTask (Einbau der Markierung über Zeit), multiSelect (Schlussfolgerungen), valueTask
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb1-fotosynthese` (Sek-I-Niveau; Faktenabgleich), Oberstufen-Master nur zum Abgleich.
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qea-zelle1-tracer`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Von der Zelle zum Organismus I“, S. 55-56

#### `bio-erg-qp-stress-adrenalin` – Stress: Adrenalin als Stresshormon, Eustress und Disstress (QP eA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Stressreaktion: Wahrnehmung, Hypothalamus/Nebennierenmark, Adrenalin, Wirkung auf Herz, Kreislauf, Stoffwechsel
  - Eustress und Disstress; Folgen chronischen Stresses
  - Stressbewältigung
- **Interaktionen:** dragDropSort (Signalweg), causeEffect (Adrenalin → Wirkung), dragDropSlots classify (Eustress/Disstress), curveDrawTask (Puls/Hormonspiegel), stopwatchTask (Puls messen), multiSelect, pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k8-lb1-hormone`, `bi-k8-lbw-stress` (Jg. 8, in Jg. 9 verwendet; Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qea-reiz-stress`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Vom Reiz zur Reaktion“, S. 57-59

#### `bio-erg-qp-sucht-praevention-sofortmassnahmen` – Biologische Grundlagen von Sucht, Drogen- und Suchtprävention, lebensrettende Sofortmaßnahmen (QP eA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Biologische Grundlagen: Belohnungssystem, Dopamin, Toleranz, Entzug
  - Drogen- und Suchtprävention, Risikofaktoren und Schutzfaktoren
  - Lebensrettende Sofortmaßnahmen (stabile Seitenlage, Herz-Lungen-Wiederbelebung, Notruf) in der richtigen Reihenfolge
- **Interaktionen:** dragDropSort (Erste-Hilfe-Schritte), causeEffect (Droge → Synapse → Verhalten), dragDropSlots classify (Risiko-/Schutzfaktor), multiSelect, curveDrawTask (Toleranzentwicklung), stopwatchTask (Kompressionsfrequenz)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k8-lb1-sucht`, `bi-k8-lbw-erste-hilfe` (Jg. 8, in Jg. 9 verwendet; Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qea-reiz-stress`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Vom Reiz zur Reaktion“, S. 57-59

#### `bio-erg-qp-neuronale-plastizitaet` – Zelluläre Prozesse des Lernens: neuronale Plastizität, Langzeitpotenzierung (QP eA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Synaptische Plastizität: Verstärkung und Abschwächung von Synapsen; einfache Modellvorstellung zur Langzeitpotenzierung (LTP)
  - Lernen als Veränderung neuronaler Netze; Rolle von Wiederholung und Schlaf
  - Grenzen und Alter (Plastizität im Erwachsenenalter)
- **Interaktionen:** dragDropSort (LTP-Schritte), imageLabelSlots (neuron-ohne-beschriftung.svg), causeEffect (häufige Aktivierung → stärkere Synapse), curveDrawTask (Lernkurve/Vergessenskurve), multiSelect, pairMatch
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k8-lb1-gehirn`, `bi-k10-lbw-lernen` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qea-reiz-plastizitaet`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Vom Reiz zur Reaktion“, S. 57-59

#### `bio-erg-qp-mutationstypen-modifikation` – Mutation, Mutagene, Mutationstypen (Genom-, Chromosomen-, Genmutation) und Modifikation (QP eA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Genommutation (Trisomie 21, Polyploidie), Chromosomenmutation (Deletion, Duplikation, Inversion, Translokation), Genmutation
  - Mutagene und Reparatursysteme; Folgen für Phänotyp und Evolution
  - Abgrenzung zur Modifikation (Reaktionsnorm)
- **Interaktionen:** dragDropSlots classify (Beispiel zu Mutationstyp/Modifikation), sequenceTask (Genmutation), pedigreeTask (Erbgang bei Mutation), causeEffect, curveDrawTask (Reaktionsnorm), imageLabelSlots nur mit vorhandenen Chromosomenbildern
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb1-mutation-meiose`, `bi-k10-lb1-erbkrankheiten` (Sek-I-Niveau; Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qea-dna-mutation`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Von der DNA zum Merkmal“, S. 60-61

#### `bio-erg-qp-chromatografie-plasmolyse` – Chromatografie von Blattfarbstoffen (Auswertung, Reflexion); Nachweis von Stärke; Plasmolyse und Deplasmolyse (QP eA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Chromatografie: Rf-Wert, Trennung der Pigmente, Fehlerquellen, Reflexion der Methode
  - Nachweis von Stärke im Blatt (Fotosynthese-Produkt)
  - Plasmolyse und Deplasmolyse an Zellen (Mikroskopie, Osmose)
- **Interaktionen:** valueTask (Rf-Wert berechnen), dragDropSlots classify (Pigment zu Bande, Zellzustand), microscopeTask (Plasmolyse im Gesichtsfeld), imageLabelSlots (zelle-pflanze-nummern.svg), causeEffect (Außenkonzentration → Wasserfluss), curveDrawTask (Zellvolumen vs. Konzentration)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb1-fotosynthese`, `bi-k9-lb1-organellen` (Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qea-zelle2-chromatografie`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Von der Zelle zum Organismus II“, S. 62-63

#### `bio-erg-qp-oekosystem-exkursion` – Exkursion: Ökosystem mit physikalischen, chemischen und biologischen Methoden analysieren (QP eA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Messen abiotischer Faktoren (Temperatur, Licht, pH, Sauerstoff, Nitrat) und biotische Erfassung (Zeigerarten, Artenzahl)
  - Variablenkontrolle, Gültigkeit von Daten, Fehlerquellen, digitale Werkzeuge
  - Daten auswerten und Ökosystem bewerten
- **Interaktionen:** curveDrawTask (Tagesgang/Messprofil), valueTask (Mittelwert, Abweichung, Gewässergüte), dragDropSlots classify (Methode: physikalisch/chemisch/biologisch), multiSelect (Fehlerquellen), foodWebTask, causeEffect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k9-lb2-gewaesser`, `bi-k9-lb2-faktoren` (Sek I; Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qea-oeko-exkursion`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Vom Umweltfaktor zum Ökosystem“, S. 64-65

#### `bio-erg-qp-selektion-ea` – Natürliche und sexuelle Selektion mit Datenanalyse (QP eA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Selektionstypen (stabilisierend, gerichtet, disruptiv) im Diagramm erkennen
  - Sexuelle Selektion: Handicap-Prinzip, Partnerwahlstrategien, Kosten und Nutzen
  - Fitnessbegriff; Berechnen von Selektionsvorteilen aus Datensätzen
- **Interaktionen:** curveDrawTask (Verteilung vor/nach Selektion), valueTask (relative Fitness, Allelhäufigkeit), dragDropSlots classify (Selektionstyp), causeEffect, multiSelect, pedigreeTask nur bei Vererbungsfragen
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k10-lb2-selektion` (Sek-I-Niveau; Faktenabgleich).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qea-biodiversitaet-selektion`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Von der Entstehung des Lebens zur Biodiversität“, S. 66-67

#### `bio-erg-qp-klimaregeln` – Klimaregeln: Allensche und Bergmannsche Regel (QP eA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Bergmannsche Regel (größere Körper in kälteren Regionen, Oberfläche-Volumen-Verhältnis) und Allensche Regel (kürzere Körperanhänge)
  - Evolutionsbiologische, genetische und physiologische Sicht (Selektion, Wärmehaushalt)
  - Beispiele (Füchse, Pinguine, Elefanten) mit Daten auswerten
- **Interaktionen:** valueTask (Oberfläche/Volumen-Verhältnis), curveDrawTask (Körpergröße gegen Breitengrad), dragDropSlots classify (Tier zu Klimaregel), causeEffect (Kälte → Wärmeverlust → Selektion), pairMatch, multiSelect
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k5-lb6-saeuger-angepasst` (Faktenabgleich Sek I).
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qea-biodiversitaet-klimaregeln`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Von der Entstehung des Lebens zur Biodiversität“, S. 66-67

#### `bio-erg-qp-antibiotikaresistenz-evolution` – Entstehung von Antibiotikaresistenzen recherchieren und unter evolutionären Aspekten interpretieren (QP eA)

- **Niveau:** ost (Qualifikationsphase gA/eA) | **Gruppe:** `qp`
- **Inhalte/Kompetenzen:**
  - Resistenz durch Mutation/Genübertragung (Plasmide) und Selektion unter Antibiotika
  - Recherche in analogen und digitalen Medien: Quellenbewertung, Daten (Resistenzraten, Verbrauch)
  - Evolutionäre Interpretation und Gegenmaßnahmen (Resistenzmanagement)
- **Interaktionen:** dragDropSort (Selektionsablauf), curveDrawTask (Resistenzanteil über Zeit), causeEffect, multiSelect (Quellen/Aussagen prüfen), dragDropSlots classify (Mechanismus), valueTask (Prozentanteile)
- **Master-Hilfe (nur Hinweis, keine Wiederverwendung):** Master `bi-k7-lb1-bakterien-bau`, `bi-k10-lb2-selektion` (Faktenabgleich); Überschneidung zu `bio-erg-antibiotika-resistenz` (Sek I) beachten, abgrenzen über Evolutionsperspektive und Datenanalyse.
- **Ziel-Themen:** `gym-sachsen-anhalt-biologie: gym-st-bio-qea-biodiversitaet-resistenz`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Von der Entstehung des Lebens zur Biodiversität“, S. 66-67


## B. Abdeckungsmatrix: Platzhalter zu Ergänzungs-Themen

Jeder der 125 Platzhalter (Pack, Thema) mit den zugewiesenen Ergänzungs-Themen (Kurzform ohne Präfix `bio-erg-`).


### OS-HS (`oberschule-sachsen-hs-biologie`, 31 Platzhalter)

| Platzhalter | Ergänzungs-Themen |
|---|---|
| `os-bio-hs-k5-lb1-einblick-biologie` | `einblick-biologie-nutzen` |
| `os-bio-hs-k5-lb2-ef-vielfalt-bau` | `ef-vielfalt-bau-fische` |
| `os-bio-hs-k5-lb2-gewaesserschutz` | `gewaesserschutz-massnahmen` |
| `os-bio-hs-k5-lb2-verhalten` | `verhalten-fische` |
| `os-bio-hs-k5-lb3-bestimmen-lurche` | `bestimmen-lurche-dichotom` |
| `os-bio-hs-k5-lb3-ef-angepasstheit` | `ef-angepasstheit` |
| `os-bio-hs-k5-lb3-verhalten` | `verhalten-lurche` |
| `os-bio-hs-k5-lb4-ef-fortpflanzung` | `ef-fortpflanzung` |
| `os-bio-hs-k5-lb5-haltung` | `artgerechte-haltung-kindchenschema` |
| `os-bio-hs-k6-lb1-nutzung-bedeutung` | `nutzung-samenpflanzen` |
| `os-bio-hs-k6-lb1-samen-frucht` | `samen-frucht-nachweis-staerke-fett` |
| `os-bio-hs-k6-lb2-bluete-zerlegen` | `bluete-zerlegen-lupe-zeichnen` |
| `os-bio-hs-k6-lb2-kultur-wildpflanzen` | `kultur-wildpflanzen-familien` |
| `os-bio-hs-k6-lb3-vergleich-samen-sporen` | `samen-sporenpflanzen-vergleich` |
| `os-bio-hs-k6-lb4-einzeller` | `einzeller-lebensfunktionen` |
| `os-bio-hs-k6-lb4-ernaehrung-zellteilung` | `ernaehrung-zellteilung-wachstum-os` |
| `os-bio-hs-k6-lb4-praeparieren-zeichnen` | `mikroskopieren-dauer-frischpraeparate` |
| `os-bio-hs-k6-lb5-insektenschutz` | `insektenschutz-bekaempfung` |
| `os-bio-hs-k6-lbw1-betrachten-untersuchen` | `nutzpflanzen-untersuchen` |
| `os-bio-hs-k7-lb1-atmungsnachweis` | `atmungsnachweis` |
| `os-bio-hs-k7-lb1-blutgruppen` | `blutgruppen-blutspende` |
| `os-bio-hs-k7-lb1-enzyme` | `enzyme-os` |
| `os-bio-hs-k7-lbw1-luftschadstoffe` | `luftschadstoffe-schutz` |
| `os-bio-hs-k7-lbw3-immunsystem-staerken` | `infektionsvorbeugung-koerperabwehr` |
| `os-bio-hs-k8-lbw1-hautpflege` | `hautpflege` |
| `os-bio-hs-k9-lb1-ef-wechselwirkungen` | `ef-wechselwirkungen` |
| `os-bio-hs-k9-lb1-messen-umweltfaktoren` | `umweltfaktoren-messen-protokollieren` |
| `os-bio-hs-k9-lb2-mutation-modifikation` | `mutation-modifikation-os` |
| `os-bio-hs-k9-lbw1-software-genetik` | `software-genetik-k9` |
| `os-bio-hs-k9-lbw2-medien` | `medien-beurteilen` |
| `os-bio-hs-k9-lbw3-einfache-nahrungsnetze` | `nahrungsnetze-zeigerarten` |

### OS-RS (`oberschule-sachsen-rs-biologie`, 40 Platzhalter)

| Platzhalter | Ergänzungs-Themen |
|---|---|
| `os-bio-rs-k10-lb2-rudimentaere-organe` | `rudimentaere-organe` |
| `os-bio-rs-k10-lb2-wasser-land` | `uebergang-wasser-land` |
| `os-bio-rs-k10-lb3-berufsbilder` | `berufsbilder-biologie` |
| `os-bio-rs-k10-lb3-experimentieren-diagramme` | `experimentieren-diagramme-os` |
| `os-bio-rs-k10-lb3-krankheiten-ausbreitung` | `krankheiten-ausbreitung-tourismus` |
| `os-bio-rs-k10-lb3-mikroskopieren-praeparate` | `frischpraeparat-anfertigen-zeichnen` |
| `os-bio-rs-k10-lbw1-fossilien-modelle` | `fossilien-modelle` |
| `os-bio-rs-k10-lbw2-software-genetik` | `software-genetik-k10` |
| `os-bio-rs-k10-lbw3-software-evolution` | `software-evolution` |
| `os-bio-rs-k5-lb1-einblick-biologie` | `einblick-biologie-nutzen` |
| `os-bio-rs-k5-lb2-ef-vielfalt-bau` | `ef-vielfalt-bau-fische` |
| `os-bio-rs-k5-lb2-gewaesserschutz` | `gewaesserschutz-massnahmen` |
| `os-bio-rs-k5-lb2-verhalten` | `verhalten-fische` |
| `os-bio-rs-k5-lb3-bestimmen-lurche` | `bestimmen-lurche-dichotom` |
| `os-bio-rs-k5-lb3-ef-angepasstheit` | `ef-angepasstheit` |
| `os-bio-rs-k5-lb3-verhalten` | `verhalten-lurche` |
| `os-bio-rs-k5-lb4-ef-fortpflanzung` | `ef-fortpflanzung` |
| `os-bio-rs-k5-lb5-haltung` | `artgerechte-haltung-kindchenschema` |
| `os-bio-rs-k6-lb1-nutzung-bedeutung` | `nutzung-samenpflanzen` |
| `os-bio-rs-k6-lb1-samen-frucht` | `samen-frucht-nachweis-staerke-fett` |
| `os-bio-rs-k6-lb2-bluete-zerlegen` | `bluete-zerlegen-lupe-zeichnen` |
| `os-bio-rs-k6-lb2-kultur-wildpflanzen` | `kultur-wildpflanzen-familien` |
| `os-bio-rs-k6-lb3-vergleich-samen-sporen` | `samen-sporenpflanzen-vergleich` |
| `os-bio-rs-k6-lb4-einzeller` | `einzeller-lebensfunktionen` |
| `os-bio-rs-k6-lb4-ernaehrung-zellteilung` | `ernaehrung-zellteilung-wachstum-os` |
| `os-bio-rs-k6-lb4-praeparieren-zeichnen` | `mikroskopieren-dauer-frischpraeparate` |
| `os-bio-rs-k6-lb5-insektenschutz` | `insektenschutz-bekaempfung` |
| `os-bio-rs-k6-lbw1-betrachten-untersuchen` | `nutzpflanzen-untersuchen` |
| `os-bio-rs-k7-lb1-atmungsnachweis` | `atmungsnachweis` |
| `os-bio-rs-k7-lb1-blutgruppen` | `blutgruppen-blutspende` |
| `os-bio-rs-k7-lb1-enzyme` | `enzyme-os` |
| `os-bio-rs-k7-lbw1-luftschadstoffe` | `luftschadstoffe-schutz` |
| `os-bio-rs-k7-lbw3-immunsystem-staerken` | `infektionsvorbeugung-koerperabwehr` |
| `os-bio-rs-k8-lbw1-hautpflege` | `hautpflege` |
| `os-bio-rs-k9-lb1-ef-wechselwirkungen` | `ef-wechselwirkungen` |
| `os-bio-rs-k9-lb1-messen-umweltfaktoren` | `umweltfaktoren-messen-protokollieren` |
| `os-bio-rs-k9-lb2-mutation-modifikation` | `mutation-modifikation-os` |
| `os-bio-rs-k9-lbw1-software-genetik` | `software-genetik-k9` |
| `os-bio-rs-k9-lbw2-medien` | `medien-beurteilen` |
| `os-bio-rs-k9-lbw3-einfache-nahrungsnetze` | `nahrungsnetze-zeigerarten` |

### Gym ST (`gym-sachsen-anhalt-biologie`, 41 Platzhalter)

| Platzhalter | Ergänzungs-Themen |
|---|---|
| `gym-st-bio-k10-evolution-artbegriff` | `artbegriff-fuenf-reiche` |
| `gym-st-bio-k10-evolution-modellexperiment` | `fossilien-modelle`, `modellexperiment-selektion` |
| `gym-st-bio-k10-evolution-ultimat` | `ultimate-proximate` |
| `gym-st-bio-k10-vererbung-krebs` | `krebs-zellteilungsstoerung` |
| `gym-st-bio-k10-vererbung-modifikation` | `modifikation-rekombination-gym` |
| `gym-st-bio-k56-lebewesen-nutztiere` | `nutztiere-bedeutung` |
| `gym-st-bio-k56-samenpflanzen-experimente` | `keimung-speicherstoffe-experimente` |
| `gym-st-bio-k56-samenpflanzen-kulturpflanzen` | `kulturpflanzen-speicherstoffe` |
| `gym-st-bio-k56-samenpflanzen-ungeschlechtlich` | `ungeschlechtliche-fortpflanzung-samenpflanzen` |
| `gym-st-bio-k56-wirbeltiere-diagramme` | `diagramme-wirbeltiere` |
| `gym-st-bio-k56-wirbeltiere-modellexperimente` | `wirbeltiere-modellexperimente` |
| `gym-st-bio-k56-wirbeltiere-sezieren` | `sezieren-naturobjekt` |
| `gym-st-bio-k78-mensch-naehrstoffnachweis` | `naehrstoffnachweise-lebensmittel` |
| `gym-st-bio-k78-mikroorganismen-antibiotika` | `antibiotika-resistenz` |
| `gym-st-bio-k78-mikroorganismen-hefe` | `hefe-bau-vermehrung` |
| `gym-st-bio-k78-mikroorganismen-konservierung` | `konservierung-lebensmittel` |
| `gym-st-bio-k78-mikroorganismen-natur` | `bakterien-zersetzung-humus` |
| `gym-st-bio-k78-mikroorganismen-wachstum` | `wachstumskurven-mikroorganismen` |
| `gym-st-bio-k78-pflanzen-bedeutung` | `pflanzen-bedeutung-landwirtschaft` |
| `gym-st-bio-k78-pflanzen-osmose` | `diffusion-osmose-sek1` |
| `gym-st-bio-k78-wirbellose-biodiversitaet` | `biodiversitaet-wirbellose-neozoen` |
| `gym-st-bio-k78-wirbellose-population` | `population-massenvermehrung` |
| `gym-st-bio-k78-zellen-differenzierung` | `zelldifferenzierung-vielzeller` |
| `gym-st-bio-k78-zellen-zellteilung` | `zellteilung-bedeutung` |
| `gym-st-bio-k9-mensch-umwelt-nervensysteme` | `nervensysteme-vergleich` |
| `gym-st-bio-k9-wald-experimente` | `pflanzenwachstum-licht-wasser-naehrsalz` |
| `gym-st-bio-qea-biodiversitaet-klimaregeln` | `qp-klimaregeln` |
| `gym-st-bio-qea-biodiversitaet-resistenz` | `qp-antibiotikaresistenz-evolution` |
| `gym-st-bio-qea-biodiversitaet-selektion` | `qp-selektion-ea` |
| `gym-st-bio-qea-dna-mutation` | `qp-mutationstypen-modifikation` |
| `gym-st-bio-qea-oeko-exkursion` | `qp-oekosystem-exkursion` |
| `gym-st-bio-qea-reiz-plastizitaet` | `qp-neuronale-plastizitaet` |
| `gym-st-bio-qea-reiz-stress` | `qp-stress-adrenalin`, `qp-sucht-praevention-sofortmassnahmen` |
| `gym-st-bio-qea-zelle1-tracer` | `qp-tracer-methode` |
| `gym-st-bio-qea-zelle2-chromatografie` | `qp-chromatografie-plasmolyse` |
| `gym-st-bio-qga-biodiversitaet-homologie` | `qp-homologie-analogie-konvergenz` |
| `gym-st-bio-qga-biodiversitaet-selektion` | `qp-selektion-ga` |
| `gym-st-bio-qga-dna-mutation` | `qp-mutation-genmutation` |
| `gym-st-bio-qga-dna-proteinnachweis` | `qp-proteinnachweis` |
| `gym-st-bio-qga-oeko-experimente` | `qp-chromatografie-nachweise-oeko` |
| `gym-st-bio-qga-reiz-methode` | `qp-experimentelle-methode` |

### SKS-HS (`sekundarschule-sachsen-anhalt-hs-biologie`, 6 Platzhalter)

| Platzhalter | Ergänzungs-Themen |
|---|---|
| `sks-bio-hs-k6-lebensraeume-feld-park` | `lebensraeume-feld-park` |
| `sks-bio-hs-k6-lebensraeume-stoffkreislaeufe` | `stoffkreislaeufe-qualitativ` |
| `sks-bio-hs-k7-mikrobiologie-einzeller` | `einzeller-lebensfunktionen` |
| `sks-bio-hs-k7-mikrobiologie-gewebe` | `gewebe-mikroskopieren` |
| `sks-bio-hs-k7-mikrobiologie-zellteilung` | `zellteilung-bedeutung` |
| `sks-bio-hs-k9-oekosystem-nachhaltigkeit` | `nachhaltige-entwicklung-agenda21` |

### SKS-RS (`sekundarschule-sachsen-anhalt-rs-biologie`, 7 Platzhalter)

| Platzhalter | Ergänzungs-Themen |
|---|---|
| `sks-bio-rs-k10-genetik-modifikation` | `mutation-modifikation-os` |
| `sks-bio-rs-k6-lebensraeume-feld-park` | `lebensraeume-feld-park` |
| `sks-bio-rs-k6-lebensraeume-stoffkreislaeufe` | `stoffkreislaeufe-qualitativ` |
| `sks-bio-rs-k7-mikrobiologie-einzeller` | `einzeller-lebensfunktionen` |
| `sks-bio-rs-k7-mikrobiologie-gewebe` | `gewebe-mikroskopieren` |
| `sks-bio-rs-k7-mikrobiologie-zellteilung` | `zellteilung-bedeutung` |
| `sks-bio-rs-k9-oekosystem-nachhaltigkeit` | `nachhaltige-entwicklung-agenda21` |

## C. Maschinenlesbare Zuordnung (Ergänzungs-Thema → Platzhalter)

Grundlage für das spätere Eintragen der Quellen `biologie-erg:<id>` in `biologieLehrplanData{Os,GymSt,Sks}.ts` (nicht Teil von B5c).

```json
[
 {
  "id": "bio-erg-ef-vielfalt-bau-fische",
  "title": "Erschließungsfeld Vielfalt sowie Bau und Funktion am Beispiel der Fische (Methodentraining)",
  "level": "hs",
  "group": "tiere",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k5-lb2-ef-vielfalt-bau"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k5-lb2-ef-vielfalt-bau"
   }
  ]
 },
 {
  "id": "bio-erg-ef-angepasstheit",
  "title": "Erschließungsfeld Angepasstheit (Lurche: Lebensweise, Körperbau, Verhalten; Methodentraining)",
  "level": "hs",
  "group": "tiere",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k5-lb3-ef-angepasstheit"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k5-lb3-ef-angepasstheit"
   }
  ]
 },
 {
  "id": "bio-erg-ef-fortpflanzung",
  "title": "Erschließungsfeld Fortpflanzung (geschlechtliche und ungeschlechtliche Erzeugung von Nachkommen)",
  "level": "hs",
  "group": "tiere",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k5-lb4-ef-fortpflanzung"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k5-lb4-ef-fortpflanzung"
   }
  ]
 },
 {
  "id": "bio-erg-verhalten-fische",
  "title": "Verhalten der Fische: Paarungs-, Schwarm-, Wander- und Fortpflanzungsverhalten",
  "level": "hs",
  "group": "tiere",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k5-lb2-verhalten"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k5-lb2-verhalten"
   }
  ]
 },
 {
  "id": "bio-erg-verhalten-lurche",
  "title": "Verhalten der Lurche: Krötenwanderung und Beutefangverhalten",
  "level": "hs",
  "group": "tiere",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k5-lb3-verhalten"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k5-lb3-verhalten"
   }
  ]
 },
 {
  "id": "bio-erg-gewaesserschutz-massnahmen",
  "title": "Maßnahmen zum Gewässerschutz beurteilen (Nahrungsketten, Reinhaltung, Artenschutz)",
  "level": "hs",
  "group": "tiere",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k5-lb2-gewaesserschutz"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k5-lb2-gewaesserschutz"
   }
  ]
 },
 {
  "id": "bio-erg-bestimmen-lurche-dichotom",
  "title": "Bestimmen von Lurchen mit dichotomem Schlüssel (erstes Vertrautmachen)",
  "level": "hs",
  "group": "tiere",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k5-lb3-bestimmen-lurche"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k5-lb3-bestimmen-lurche"
   }
  ]
 },
 {
  "id": "bio-erg-artgerechte-haltung-kindchenschema",
  "title": "Artgerechte Tierhaltung und Kindchenschema",
  "level": "hs",
  "group": "tiere",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k5-lb5-haltung"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k5-lb5-haltung"
   }
  ]
 },
 {
  "id": "bio-erg-insektenschutz-bekaempfung",
  "title": "Schutz und Bekämpfung von Insekten: Positionen begründen",
  "level": "hs",
  "group": "tiere",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k6-lb5-insektenschutz"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k6-lb5-insektenschutz"
   }
  ]
 },
 {
  "id": "bio-erg-nutztiere-bedeutung",
  "title": "Bedeutung von Nutztieren für den Menschen (Gymnasium Jg. 5/6)",
  "level": "gym",
  "group": "tiere",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k56-lebewesen-nutztiere"
   }
  ]
 },
 {
  "id": "bio-erg-diagramme-wirbeltiere",
  "title": "Informationen aus Diagrammen entnehmen (Wirbeltiere, Gymnasium Jg. 5/6)",
  "level": "gym",
  "group": "tiere",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k56-wirbeltiere-diagramme"
   }
  ]
 },
 {
  "id": "bio-erg-wirbeltiere-modellexperimente",
  "title": "Modellexperimente: Wärmeisolation, Auftrieb, Wasserwiderstand (Wirbeltiere)",
  "level": "gym",
  "group": "tiere",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k56-wirbeltiere-modellexperimente"
   }
  ]
 },
 {
  "id": "bio-erg-sezieren-naturobjekt",
  "title": "Sezieren eines Naturobjektes (real und simuliert), ethische Grundsätze",
  "level": "gym",
  "group": "tiere",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k56-wirbeltiere-sezieren"
   }
  ]
 },
 {
  "id": "bio-erg-population-massenvermehrung",
  "title": "Population, Massenvermehrung von Insekten, Schädlingsbekämpfung, Nahrungsbeziehungen (Gymnasium Jg. 7/8)",
  "level": "gym",
  "group": "tiere",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-wirbellose-population"
   }
  ]
 },
 {
  "id": "bio-erg-biodiversitaet-wirbellose-neozoen",
  "title": "Biodiversität wirbelloser Tiere, Neozoen und Naturschutz",
  "level": "gym",
  "group": "tiere",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-wirbellose-biodiversitaet"
   }
  ]
 },
 {
  "id": "bio-erg-samen-frucht-nachweis-staerke-fett",
  "title": "Samen- und Fruchtbildung; experimenteller Nachweis von Stärke und Fett",
  "level": "hs",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k6-lb1-samen-frucht"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k6-lb1-samen-frucht"
   }
  ]
 },
 {
  "id": "bio-erg-nutzung-samenpflanzen",
  "title": "Nutzung und Bedeutung verschiedener Vertreter der Samenpflanzen beurteilen",
  "level": "hs",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k6-lb1-nutzung-bedeutung"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k6-lb1-nutzung-bedeutung"
   }
  ]
 },
 {
  "id": "bio-erg-bluete-zerlegen-lupe-zeichnen",
  "title": "Zerlegen einer Blüte, Betrachten mit der Lupe, zeichnerisches Darstellen",
  "level": "hs",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k6-lb2-bluete-zerlegen"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k6-lb2-bluete-zerlegen"
   }
  ]
 },
 {
  "id": "bio-erg-kultur-wildpflanzen-familien",
  "title": "Bedeutung der Pflanzenfamilien als Kultur- und Wildpflanzen",
  "level": "hs",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k6-lb2-kultur-wildpflanzen"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k6-lb2-kultur-wildpflanzen"
   }
  ]
 },
 {
  "id": "bio-erg-samen-sporenpflanzen-vergleich",
  "title": "Samen- und Sporenpflanzen im Vergleich (Bau, Fortpflanzung, Bedeutung)",
  "level": "hs",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k6-lb3-vergleich-samen-sporen"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k6-lb3-vergleich-samen-sporen"
   }
  ]
 },
 {
  "id": "bio-erg-nutzpflanzen-untersuchen",
  "title": "Betrachten und Untersuchen von Nutzpflanzen (Wahlbereich)",
  "level": "hs",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k6-lbw1-betrachten-untersuchen"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k6-lbw1-betrachten-untersuchen"
   }
  ]
 },
 {
  "id": "bio-erg-ernaehrung-zellteilung-wachstum-os",
  "title": "Autotrophe und heterotrophe Ernährung, Zellteilung und Wachstum (OS Kl. 6)",
  "level": "hs",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k6-lb4-ernaehrung-zellteilung"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k6-lb4-ernaehrung-zellteilung"
   }
  ]
 },
 {
  "id": "bio-erg-ungeschlechtliche-fortpflanzung-samenpflanzen",
  "title": "Ungeschlechtliche und geschlechtliche Fortpflanzung der Samenpflanzen (Gymnasium Jg. 5/6)",
  "level": "gym",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k56-samenpflanzen-ungeschlechtlich"
   }
  ]
 },
 {
  "id": "bio-erg-kulturpflanzen-speicherstoffe",
  "title": "Kulturpflanzen, Speicherstoffe und nachwachsende Rohstoffe (Gymnasium Jg. 5/6)",
  "level": "gym",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k56-samenpflanzen-kulturpflanzen"
   }
  ]
 },
 {
  "id": "bio-erg-keimung-speicherstoffe-experimente",
  "title": "Experimente: Keimung, Wachstum, Nachweis von Stärke und Fett, Sezieren von Pflanzenorganen (Gymnasium Jg. 5/6)",
  "level": "gym",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k56-samenpflanzen-experimente"
   }
  ]
 },
 {
  "id": "bio-erg-diffusion-osmose-sek1",
  "title": "Diffusion und Osmose als physikalische Grundlagen des Wasserhaushaltes (Gymnasium Jg. 7/8)",
  "level": "gym",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-pflanzen-osmose"
   }
  ]
 },
 {
  "id": "bio-erg-pflanzen-bedeutung-landwirtschaft",
  "title": "Bedeutung von Pflanzen für Natur und Mensch, landwirtschaftliche Produktion (Gymnasium Jg. 7/8)",
  "level": "gym",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-pflanzen-bedeutung"
   }
  ]
 },
 {
  "id": "bio-erg-pflanzenwachstum-licht-wasser-naehrsalz",
  "title": "Experimente zum Einfluss von Licht, Wasser und Nährsalz auf das Pflanzenwachstum (Gymnasium Jg. 9)",
  "level": "gym",
  "group": "pflanzen",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k9-wald-experimente"
   }
  ]
 },
 {
  "id": "bio-erg-mikroskopieren-dauer-frischpraeparate",
  "title": "Präparieren und Mikroskopieren von Dauer- und Frischpräparaten, mikroskopische Zeichnungen (OS Kl. 6)",
  "level": "hs",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k6-lb4-praeparieren-zeichnen"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k6-lb4-praeparieren-zeichnen"
   }
  ]
 },
 {
  "id": "bio-erg-einzeller-lebensfunktionen",
  "title": "Einzeller: tierische und pflanzliche Vertreter, Lebensfunktionen und einfache Experimente",
  "level": "hs",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k6-lb4-einzeller"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k6-lb4-einzeller"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-biologie",
    "topicId": "sks-bio-hs-k7-mikrobiologie-einzeller"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-biologie",
    "topicId": "sks-bio-rs-k7-mikrobiologie-einzeller"
   }
  ]
 },
 {
  "id": "bio-erg-gewebe-mikroskopieren",
  "title": "Gewebe mikroskopieren und zeichnen (Sekundarschule Kl. 7)",
  "level": "hs",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-biologie",
    "topicId": "sks-bio-hs-k7-mikrobiologie-gewebe"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-biologie",
    "topicId": "sks-bio-rs-k7-mikrobiologie-gewebe"
   }
  ]
 },
 {
  "id": "bio-erg-zellteilung-bedeutung",
  "title": "Zellteilung für Wachstum, Fortpflanzung und Vermehrung (qualitativ, Jg. 7/8)",
  "level": "hs",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-biologie",
    "topicId": "sks-bio-hs-k7-mikrobiologie-zellteilung"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-biologie",
    "topicId": "sks-bio-rs-k7-mikrobiologie-zellteilung"
   },
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-zellen-zellteilung"
   }
  ]
 },
 {
  "id": "bio-erg-frischpraeparat-anfertigen-zeichnen",
  "title": "Arbeitstechnik: Anfertigen von Frischpräparaten, Mikroskopieren und Zeichnen (OS RS Kl. 10)",
  "level": "rs",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k10-lb3-mikroskopieren-praeparate"
   }
  ]
 },
 {
  "id": "bio-erg-zelldifferenzierung-vielzeller",
  "title": "Zelldifferenzierung bei Vielzellern; vom Einzeller zum Vielzeller (Gymnasium Jg. 7/8)",
  "level": "gym",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-zellen-differenzierung"
   }
  ]
 },
 {
  "id": "bio-erg-hefe-bau-vermehrung",
  "title": "Hefezelle: Bau, Vermehrung (Sprossung), Ernährungsweisen; Vergleich mit Bakterien",
  "level": "gym",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-mikroorganismen-hefe"
   }
  ]
 },
 {
  "id": "bio-erg-bakterien-zersetzung-humus",
  "title": "Bedeutung der Bakterien in der Natur: Zersetzung und Humusbildung",
  "level": "gym",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-mikroorganismen-natur"
   }
  ]
 },
 {
  "id": "bio-erg-konservierung-lebensmittel",
  "title": "Verfahren zur Konservierung von Lebensmitteln erklären",
  "level": "gym",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-mikroorganismen-konservierung"
   }
  ]
 },
 {
  "id": "bio-erg-antibiotika-resistenz",
  "title": "Antibiotika als Bekämpfungsmaßnahme, Einsatz in der Tierproduktion, Resistenzbildung (Gymnasium Jg. 7/8)",
  "level": "gym",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-mikroorganismen-antibiotika"
   }
  ]
 },
 {
  "id": "bio-erg-wachstumskurven-mikroorganismen",
  "title": "Wachstum von Bakterien- und Hefekulturen grafisch darstellen und auswerten",
  "level": "gym",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-mikroorganismen-wachstum"
   }
  ]
 },
 {
  "id": "bio-erg-krebs-zellteilungsstoerung",
  "title": "Krebs: Zellteilung als Grundlage, Umwelt, Prädisposition (Gymnasium Jg. 10)",
  "level": "gym",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k10-vererbung-krebs"
   }
  ]
 },
 {
  "id": "bio-erg-mutation-modifikation-os",
  "title": "Mutationen und Modifikationen: Mutagene, Umweltfaktoren, Vielfalt als Folge",
  "level": "hs",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k9-lb2-mutation-modifikation"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k9-lb2-mutation-modifikation"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-biologie",
    "topicId": "sks-bio-rs-k10-genetik-modifikation"
   }
  ]
 },
 {
  "id": "bio-erg-software-genetik-k9",
  "title": "Anwenden von Software bei genetischen Themen (OS Kl. 9, Wahlbereich)",
  "level": "hs",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k9-lbw1-software-genetik"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k9-lbw1-software-genetik"
   }
  ]
 },
 {
  "id": "bio-erg-software-genetik-k10",
  "title": "Anwenden von Software bei genetischen Themen (OS RS Kl. 10, Wahlbereich)",
  "level": "rs",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k10-lbw2-software-genetik"
   }
  ]
 },
 {
  "id": "bio-erg-modifikation-rekombination-gym",
  "title": "Variabilität: Modifikation und interchromosomale Rekombination (Gymnasium Jg. 10)",
  "level": "gym",
  "group": "zellegenetik",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k10-vererbung-modifikation"
   }
  ]
 },
 {
  "id": "bio-erg-einblick-biologie-nutzen",
  "title": "Einblick in den Gegenstand der Biologie: Nutzen für Gesundheit und Umweltschutz",
  "level": "hs",
  "group": "mensch",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k5-lb1-einblick-biologie"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k5-lb1-einblick-biologie"
   }
  ]
 },
 {
  "id": "bio-erg-enzyme-os",
  "title": "Enzyme: Begriff, Wirkungsweise; Schülerexperiment Löslichkeit Stärke – Traubenzucker",
  "level": "hs",
  "group": "mensch",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k7-lb1-enzyme"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k7-lb1-enzyme"
   }
  ]
 },
 {
  "id": "bio-erg-atmungsnachweis",
  "title": "Nachweis der Abgabe von Kohlenstoffdioxid und Wasser bei der Atmung (Schülerexperiment)",
  "level": "hs",
  "group": "mensch",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k7-lb1-atmungsnachweis"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k7-lb1-atmungsnachweis"
   }
  ]
 },
 {
  "id": "bio-erg-blutgruppen-blutspende",
  "title": "Blutgruppen, Blutübertragung, Blutspende (Rhesusfaktor nur Differenzierung)",
  "level": "hs",
  "group": "mensch",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k7-lb1-blutgruppen"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k7-lb1-blutgruppen"
   }
  ]
 },
 {
  "id": "bio-erg-luftschadstoffe-schutz",
  "title": "Schutzmaßnahmen vor Luftschadstoffen (Wahlbereich)",
  "level": "hs",
  "group": "mensch",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k7-lbw1-luftschadstoffe"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k7-lbw1-luftschadstoffe"
   }
  ]
 },
 {
  "id": "bio-erg-infektionsvorbeugung-koerperabwehr",
  "title": "Vorbeugung vor Infektionskrankheiten: Lebensweise, Gesundheit, Stärkung der Körperabwehr",
  "level": "hs",
  "group": "mensch",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k7-lbw3-immunsystem-staerken"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k7-lbw3-immunsystem-staerken"
   }
  ]
 },
 {
  "id": "bio-erg-hautpflege",
  "title": "Möglichkeiten der Hautpflege: Lebensweise und Hautbeschaffenheit (Wahlbereich)",
  "level": "hs",
  "group": "mensch",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k8-lbw1-hautpflege"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k8-lbw1-hautpflege"
   }
  ]
 },
 {
  "id": "bio-erg-krankheiten-ausbreitung-tourismus",
  "title": "Menschliches Verhalten und Ausbreitung von Krankheiten (Massentourismus, Seuchen, WHO)",
  "level": "rs",
  "group": "mensch",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k10-lb3-krankheiten-ausbreitung"
   }
  ]
 },
 {
  "id": "bio-erg-berufsbilder-biologie",
  "title": "Einblick in Berufsbilder mit Grundlagenschwerpunkt Biologie",
  "level": "rs",
  "group": "mensch",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k10-lb3-berufsbilder"
   }
  ]
 },
 {
  "id": "bio-erg-naehrstoffnachweise-lebensmittel",
  "title": "Nährstoffnachweise: Stärke, Glucose, Protein in Lebensmitteln (Gymnasium Jg. 7/8)",
  "level": "gym",
  "group": "mensch",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k78-mensch-naehrstoffnachweis"
   }
  ]
 },
 {
  "id": "bio-erg-nervensysteme-vergleich",
  "title": "Nervensysteme im Vergleich: netzförmig, Strickleiter, Zentralnervensystem (Gymnasium Jg. 9)",
  "level": "gym",
  "group": "mensch",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k9-mensch-umwelt-nervensysteme"
   }
  ]
 },
 {
  "id": "bio-erg-medien-beurteilen",
  "title": "Darstellungen biologischer Themen in den Medien beurteilen (OS Kl. 9, Wahlbereich)",
  "level": "hs",
  "group": "mensch",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k9-lbw2-medien"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k9-lbw2-medien"
   }
  ]
 },
 {
  "id": "bio-erg-ef-wechselwirkungen",
  "title": "Erschließungsfeld Wechselwirkungen (Organismen und Umwelt; Methodentraining Experimentieren und Auswerten)",
  "level": "hs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k9-lb1-ef-wechselwirkungen"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k9-lb1-ef-wechselwirkungen"
   }
  ]
 },
 {
  "id": "bio-erg-umweltfaktoren-messen-protokollieren",
  "title": "Experimentelles Ermitteln zweier abiotischer Umweltfaktoren und Protokollieren (OS Kl. 9)",
  "level": "hs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k9-lb1-messen-umweltfaktoren"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k9-lb1-messen-umweltfaktoren"
   }
  ]
 },
 {
  "id": "bio-erg-nahrungsnetze-zeigerarten",
  "title": "Einfache Nahrungsnetze im Ökosystem; Zeigerarten und Messen von Umweltfaktoren (Wahlbereich)",
  "level": "hs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-biologie",
    "topicId": "os-bio-hs-k9-lbw3-einfache-nahrungsnetze"
   },
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k9-lbw3-einfache-nahrungsnetze"
   }
  ]
 },
 {
  "id": "bio-erg-lebensraeume-feld-park",
  "title": "Lebensräume Feld und Park (Sekundarschule Kl. 6)",
  "level": "hs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-biologie",
    "topicId": "sks-bio-hs-k6-lebensraeume-feld-park"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-biologie",
    "topicId": "sks-bio-rs-k6-lebensraeume-feld-park"
   }
  ]
 },
 {
  "id": "bio-erg-stoffkreislaeufe-qualitativ",
  "title": "Stoffkreisläufe in ausgewählten Lebensräumen (qualitativ, Sekundarschule Kl. 6)",
  "level": "hs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-biologie",
    "topicId": "sks-bio-hs-k6-lebensraeume-stoffkreislaeufe"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-biologie",
    "topicId": "sks-bio-rs-k6-lebensraeume-stoffkreislaeufe"
   }
  ]
 },
 {
  "id": "bio-erg-nachhaltige-entwicklung-agenda21",
  "title": "Nachhaltige Entwicklung: drei Säulen, AGENDA 21 (Sekundarschule Kl. 9)",
  "level": "hs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-biologie",
    "topicId": "sks-bio-hs-k9-oekosystem-nachhaltigkeit"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-biologie",
    "topicId": "sks-bio-rs-k9-oekosystem-nachhaltigkeit"
   }
  ]
 },
 {
  "id": "bio-erg-rudimentaere-organe",
  "title": "Rückbildung und rudimentäre Organe als Evolutionsbelege (OS RS Kl. 10)",
  "level": "rs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k10-lb2-rudimentaere-organe"
   }
  ]
 },
 {
  "id": "bio-erg-uebergang-wasser-land",
  "title": "Übergang Wasser–Land: Fische, Lurche, Landwirbeltiere (OS RS Kl. 10)",
  "level": "rs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k10-lb2-wasser-land"
   }
  ]
 },
 {
  "id": "bio-erg-fossilien-modelle",
  "title": "Fossilien modellhaft nachbilden: Abdruck, Versteinerung, Einschluss",
  "level": "rs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k10-lbw1-fossilien-modelle"
   },
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k10-evolution-modellexperiment"
   }
  ]
 },
 {
  "id": "bio-erg-experimentieren-diagramme-os",
  "title": "Experimentieren und Protokollieren (digitale Messwerterfassung), Diagramme und Wertetabellen (OS RS Kl. 10)",
  "level": "rs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k10-lb3-experimentieren-diagramme"
   }
  ]
 },
 {
  "id": "bio-erg-software-evolution",
  "title": "Anwenden von Software bei evolutionsbiologischen Themen (OS RS Kl. 10, Wahlbereich)",
  "level": "rs",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-biologie",
    "topicId": "os-bio-rs-k10-lbw3-software-evolution"
   }
  ]
 },
 {
  "id": "bio-erg-artbegriff-fuenf-reiche",
  "title": "Biologischer Artbegriff, Ordnungssysteme und Fünf-Reiche-System (Gymnasium Jg. 10)",
  "level": "gym",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k10-evolution-artbegriff"
   }
  ]
 },
 {
  "id": "bio-erg-ultimate-proximate",
  "title": "Ultimate und proximate Betrachtungsebene",
  "level": "gym",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k10-evolution-ultimat"
   }
  ]
 },
 {
  "id": "bio-erg-modellexperiment-selektion",
  "title": "Modellexperiment zur Selektion (Gymnasium Jg. 10)",
  "level": "gym",
  "group": "oekoevo",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-k10-evolution-modellexperiment"
   }
  ]
 },
 {
  "id": "bio-erg-qp-experimentelle-methode",
  "title": "Experimentelle Methode: Hypothese, Protokollschema, Kontrollansatz, konstante und variable Parameter (QP gA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qga-reiz-methode"
   }
  ]
 },
 {
  "id": "bio-erg-qp-mutation-genmutation",
  "title": "Mutation, Mutagene, Genmutation (QP gA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qga-dna-mutation"
   }
  ]
 },
 {
  "id": "bio-erg-qp-proteinnachweis",
  "title": "Nachweis von Proteinen (Schülerexperiment, QP gA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qga-dna-proteinnachweis"
   }
  ]
 },
 {
  "id": "bio-erg-qp-chromatografie-nachweise-oeko",
  "title": "Nachweis von Glucose und Stärke, Chromatografie von Blattfarbstoffen, Absorptions- und Wirkungsspektrum (QP gA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qga-oeko-experimente"
   }
  ]
 },
 {
  "id": "bio-erg-qp-selektion-ga",
  "title": "Natürliche und sexuelle Selektion (QP gA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qga-biodiversitaet-selektion"
   }
  ]
 },
 {
  "id": "bio-erg-qp-homologie-analogie-konvergenz",
  "title": "Homologie, Analogie, Konvergenz; Evolutionstendenzen: Coevolution, Spezialisierung, adaptive Radiation (QP gA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qga-biodiversitaet-homologie"
   }
  ]
 },
 {
  "id": "bio-erg-qp-tracer-methode",
  "title": "Tracer-Methode, experimentelle Methode, Nachweis von Stärke, Glucose, Protein in Lebensmitteln (QP eA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qea-zelle1-tracer"
   }
  ]
 },
 {
  "id": "bio-erg-qp-stress-adrenalin",
  "title": "Stress: Adrenalin als Stresshormon, Eustress und Disstress (QP eA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qea-reiz-stress"
   }
  ]
 },
 {
  "id": "bio-erg-qp-sucht-praevention-sofortmassnahmen",
  "title": "Biologische Grundlagen von Sucht, Drogen- und Suchtprävention, lebensrettende Sofortmaßnahmen (QP eA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qea-reiz-stress"
   }
  ]
 },
 {
  "id": "bio-erg-qp-neuronale-plastizitaet",
  "title": "Zelluläre Prozesse des Lernens: neuronale Plastizität, Langzeitpotenzierung (QP eA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qea-reiz-plastizitaet"
   }
  ]
 },
 {
  "id": "bio-erg-qp-mutationstypen-modifikation",
  "title": "Mutation, Mutagene, Mutationstypen (Genom-, Chromosomen-, Genmutation) und Modifikation (QP eA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qea-dna-mutation"
   }
  ]
 },
 {
  "id": "bio-erg-qp-chromatografie-plasmolyse",
  "title": "Chromatografie von Blattfarbstoffen (Auswertung, Reflexion); Nachweis von Stärke; Plasmolyse und Deplasmolyse (QP eA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qea-zelle2-chromatografie"
   }
  ]
 },
 {
  "id": "bio-erg-qp-oekosystem-exkursion",
  "title": "Exkursion: Ökosystem mit physikalischen, chemischen und biologischen Methoden analysieren (QP eA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qea-oeko-exkursion"
   }
  ]
 },
 {
  "id": "bio-erg-qp-selektion-ea",
  "title": "Natürliche und sexuelle Selektion mit Datenanalyse (QP eA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qea-biodiversitaet-selektion"
   }
  ]
 },
 {
  "id": "bio-erg-qp-klimaregeln",
  "title": "Klimaregeln: Allensche und Bergmannsche Regel (QP eA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qea-biodiversitaet-klimaregeln"
   }
  ]
 },
 {
  "id": "bio-erg-qp-antibiotikaresistenz-evolution",
  "title": "Entstehung von Antibiotikaresistenzen recherchieren und unter evolutionären Aspekten interpretieren (QP eA)",
  "level": "ost",
  "group": "qp",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-biologie",
    "topicId": "gym-st-bio-qea-biodiversitaet-resistenz"
   }
  ]
 }
]
```

## D. Hinweise für die Umsetzung

1. `biologieErgaenzung.ts` bekommt die sechs Gruppen (`BIOLOGIE_ERG_GROUPS`); `BiologieErgLevel` (`hs`, `rs`, `gym`, `ost`) deckt alle Niveaus ab.
2. Mapping-Refs (`biologie-erg:<id>`) erst nach dem Inhalt eintragen: jedes Ergänzungs-Thema braucht vorher die Qualitätsprüfung (≥ 13 Identitäten, MC-/Rechenanteile). Bei Mischzielen (ein Platzhalter, mehrere Themen) werden die Banken gemischt.
3. Pack-Version heben, sobald Erg-Quellen in den Packs stehen; Erg-Themen ohne Freigabe bleiben für Nutzer unsichtbar.
4. Reihenfolge-Empfehlung: zuerst `mensch`, `pflanzen`, `tiere` (OS-nahe Themen mit vorhandenen Bildern), dann `zellegenetik`, `oekoevo`, zuletzt `qp` (höchste fachliche Prüftiefe).
5. Faktenrisiken für die Autoren: Zahlenangaben zu Epidemiologie, Erträgen und Messwerten als „in dieser Aufgabe gegeben“ oder „etwa“ formulieren; Sezier- und Ethikthemen (`sezieren-naturobjekt`) ohne Bilder verletzter oder toter Tiere; Sexualitäts-Themen sind in diesem Pool nicht enthalten.
