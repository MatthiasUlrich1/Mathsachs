# Plan: Biologie – Aufgabenpool ausbauen und auf weitere Lehrpläne übertragen

Stand 10.12.2026, Auftrag: „gleiches Prinzip wie Physik“.

## Ausgangslage (gemessen)

Master „Gymnasium Sachsen · Biologie“ 1.12.4: 340 Themen in 10 Stufen.

| Stufe | Themen | leer | gesperrt | < 13 verschiedene Aufgaben |
|---|---|---|---|---|
| K5 | 40 | 0 | 0 | 12 |
| K6 | 37 | 14 | 23 | 2 |
| K7 | 27 | 15 | 27 | 4 |
| K8 | 23 | 13 | 23 | 0 |
| K9 | 25 | 14 | 25 | 0 |
| K10 | 29 | 20 | 29 | 0 |
| GK 11 | 27 | 19 | 27 | 0 |
| GK 12 | 24 | 16 | 24 | 2 |
| LK 11 | 58 | 49 | 58 | 0 |
| LK 12 | 50 | 40 | 50 | 2 |
| **Summe** | **340** | **200** | **286** | **22** |

Freigegeben sind nur 54 Themen (K5 komplett, 14 in K6). Für Bilder gibt es schon `public/anatomy/*` mit Lizenznachweis in `anatomyAssets.ts` und das Widget `imageLabelSlotsTask` (Drop-Felder als Overlay).

## Vorgehen (wie Physik)

| Schritt | Inhalt | Modell |
|---|---|---|
| B0 | Lehrplan-Abgleich Gym Sachsen Biologie je Klasse/Lernbereich; Interaktions-Katalog je Thema; Bildliste (Wikimedia Commons, nur CC0/CC BY/CC BY-SA/Public Domain, Datei unverändert, Felder als Overlay über vorhandene Beschriftungen/Nummern); Bedarf an neuen Widgets | Opus (Plan) + Sonnet |
| B1 | Neue Widgets nach Freigabe des Katalogs (Vorschläge unten), verdrahtet wie `stopwatchTask`/`curveDrawTask`, im Browser getestet | Sonnet |
| B2 | Inhalte je Klasse, ein Agent je Lernbereichsgruppe, parallel: bestehende Themen → neue handgeschriebene Aufgaben in `__neu`-Kopie (`asNeuTopic`); leere Themen komplett neu. Regel 0c (≥ 13 Identitäten, MC ≤ 35 %, Runde 10 ohne Wiederholung, Szenario-Gruppen), Fachwissen, dedupeKey `bio:…` | Sonnet |
| B3 | Review je Klasse (Fakten, Niveau, Bildlizenzen), Browser-Stichprobe, Tests | Sonnet + Controller |
| B4 | Nach Nutzer-Freigabe: `__neu` in Hauptthemen mischen, freigeben (wie Physik 3.0.0) | Sonnet/Haiku |
| B5 | Lehrplan-Packs Biologie: Oberschule Sachsen HS/RS, Gymnasium Sachsen-Anhalt, Sekundarschule Sachsen-Anhalt HS/RS (Mapping aus dem Master, Lücken als Platzhalter → Biologie-Ergänzungspool wie bei Physik) | Sonnet |
| B6 | Export, CHANGELOG, Commit/Tag/Release nur auf Ansage | Haiku |

Reihenfolge B2: K5 → K6 → K7 → K8 → K9 → K10 → GK 11 → GK 12 → LK 11 → LK 12.

## Quellen

Schlaukopf, Learnattack und ähnliche Seiten nur als Anregung für Themen, Schwierigkeitsgrad und Aufgabenarten. Texte, Grafiken und Fragen werden nicht übernommen, alle Aufgaben selbst formuliert (Urheberrecht, wie Bettermarks-Regel). Fachliche Grundlage: Lehrpläne Sachsen/Sachsen-Anhalt und Fachwissen.

## Widget-Kandidaten (Entscheidung in B0)

- Punnett-Quadrat / Kreuzungsschema (Genetik, Erbgänge)
- Stammbaum-Analyse (Erbgang bestimmen, Genotypen eintragen)
- Nahrungsnetz/-kette verbinden (Pfeile zwischen Organismen)
- Mikroskop (Vergrößerung einstellen, Objekt scharf stellen, Gesamtvergrößerung)
- Bestimmungsschlüssel (dichotom, Schritt für Schritt)
- Kurvenzeichnen und Stoppuhr sind schon da (z. B. Enzymaktivität, Populationswachstum, Puls)

## Umfang und Takt

Etwa 200 leere Themen neu und rund 140 Themen mit Ergänzung. Das sind mehrere Wellen über mehrere Tage, abhängig von den Nutzungslimits. Nach jeder Klasse: Test im Browser für dich; Freigabe erst auf deine Ansage.

## Ausführung B4/B5 (Auftrag Nutzer 17.12.2026: „erst vereinen und alles freigeben, dann übertragen“)

- **B4 (Sonnet, ein Agent):** wie Physik 3.0.0 – `X__neu`-Banken per `blendGenerators` (mergeNeu.ts) in den Parent X mischen, Gewichte nach Poolgröße (Test analog physikMerge.test.ts), `__neu`-Themen aus der Gliederung entfernen, alte `__neu`-IDs → Parent (legacyNeuIdToParent), alle Biologie-Themen `released: true`, `bi-*` aus PLACEHOLDER_NEU_TOPIC_IDS, Released-Guard-Snapshot bewusst erweitert, Pack 2.0.0, Export.
- **B5a (Sonnet, 3 Agents parallel zu B4, nur neue Dateien):** Lehrplan-Gliederung + Mapping auf den Master je Lehrplan (OS Sachsen HS/RS, Gym ST, Sek ST HS/RS) als `biologieLehrplanData{Os,GymSt,Sks}.ts` + `docs/lehrplan-mapping/*-biologie.md`, Vorlage Physik.
- **B5b (Sonnet, nach B4+B5a):** Pack-Bau `biologieLehrplanPacks.ts` (Vorlage physikLehrplanPacks.ts), Hydrate/Install/Export/Setup-Anbindung, Tests.
- **B5c (Sonnet):** Biologie-Ergänzungspool für Lehrplaninhalte ohne Master-Gegenstück (Vorlage physikErgaenzung.ts), gesperrt bis Freigabe.
- **B5c-Status (17.12.2026, Katalog fertig, noch kein Code):** `docs/lehrplan-mapping/biologie-ergaenzung-katalog.md` – 125 Platzhalter (OS-HS 31, OS-RS 40, Gym ST 41, SKS-HS 6, SKS-RS 7; 88 verschiedene LP-Inhalte) zu 86 Ergänzungs-Themen `bio-erg-<slug>` gebündelt, 6 Gruppen/Dateien: `biologieErgTiere.ts` (15), `biologieErgPflanzen.ts` (13), `biologieErgZelleGenetik.ts` (16), `biologieErgMensch.ts` (12), `biologieErgOekoEvo.ts` (14), `biologieErgQp.ts` (16). Nächster Schritt: Inhalte je Gruppe schreiben (Subagents, Sonnet), danach Mapping-Refs `biologie-erg:<id>`.
