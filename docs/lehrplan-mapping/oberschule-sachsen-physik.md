# Lehrplan-Mapping: Oberschule Sachsen · Physik (Pakete oberschule-sachsen-hs-physik und oberschule-sachsen-rs-physik)

> Stand U2 (10.12.2026): Platzhalter sind per Ergänzungspool (`physik-erg:<id>`, Katalog: physik-ergaenzung-katalog.md) belegt und **gesperrt bis Freigabe** (neu/released:false, nur Prüfer/Entwickler). Mischthemen tragen die Erg-Quelle zusätzlich, sie wird bis zur Freigabe nicht eingemischt.


Erstellt von Agent (rein lesend; Quellcode unverändert). Stand: 2026-12-03. Ziel-Master: Gymnasium Sachsen Physik (Klassen 6-10; Oberstufe JGS 11/12 bewusst ausgeschlossen).

## Quelle und Prüfstatus

- Dokument: **Lehrplan Oberschule Physik**, Sächsisches Staatsministerium für Kultus, Fassung **2004/2009/2019/2025** (Kopfzeile "OS – PH"; überarbeitete Lehrpläne für die Oberschule in Kraft seit 1. August 2025). Teil Fachlehrplan Physik: Klassenstufe 6 gemeinsam; **Hauptschulbildungsgang Kl. 7-9**; **Realschulbildungsgang Kl. 7-10**; je Klassenstufe Lernbereiche mit Pflichtcharakter und 3 Wahlbereiche.
- Download-URL (Sächsisches Schulportal, Lehrplandatenbank): https://www.schulportal.sachsen.de/lplandb/lehrplan/file/141/KiXKV8cBpuPsdsCG0EWx  (Herausgeber-Hinweis im PDF: https://www.schulportal.sachsen.de/lplandb/)
- **PDF lesbar: ja** (690,4 KB, Text extrahierbar; alle Lernbereiche, Zeitrichtwerte und Inhalte Kl. 6-10 geprüft). Seitenzahlen "S." sind die gedruckten Seitenzahlen im Seitenfuß des PDFs (Fachlehrplan: Kl. 6 = S. 5-9, HS Kl. 7 = S. 10-13, HS Kl. 8 = S. 14-17, HS Kl. 9 = S. 18-22, RS Kl. 7 = S. 23-26, RS Kl. 8 = S. 27-30, RS Kl. 9 = S. 31-35, RS Kl. 10 = S. 36-39).
- Alle Lehrplan-Aussagen stammen aus diesem PDF; nichts wurde ergänzt. Die Zeitrichtwerte der Pflicht-Lernbereiche stehen in den Lernbereichs-Überschriften; die Übersichtstabelle (S. 3) ist im Text-Layout des PDFs nicht eindeutig zuordenbar und wurde nur zur Plausibilisierung (Summe 50 Ustd. je Klasse, Kl. 10 RS: 40 Ustd.) genutzt.
- **Wahlbereiche**: Der LP nennt keinen Zeitrichtwert je Wahlbereich, nur "ein Lernbereich mit Wahlcharakter im Umfang von zwei Wochen" je Klassenstufe (Teil Grundlagen, S. IV). Im Outline daher `ustd: null`.
- Begriffe: LP = Lehrplan, LB = Lernbereich, SE = Schülerexperiment, BA = Beobachtungsaufgabe, "Differenzierung" = im LP nur als Hinweis (nicht verbindlicher Kerninhalt).
- Master-Liste: Gymnasium Sachsen Physik, Stand der Themenliste physik-master-themen.md (ohne __neu-Kopien). Regeln: ein Master-Thema höchstens einmal pro Pack (Ausnahme: `allowRepeat` mit LP-Verweis); keine Oberstufe (JGS 11/12) in der Oberschule; Gym-Aufgaben deutlich über OS-Niveau nur mit Vorsicht-Hinweis. Master-IDs sind als `gradeId:topicId` angegeben.

## Ergebnis auf einen Blick

| Profil | Pack-Themen | mit Master-Quelle | Platzhalter (sources: []) | Master-Themen K6-K10 ungenutzt |
|---|---|---|---|---|
| Hauptschulbildungsgang (oberschule-sachsen-hs-physik) | 126 | 99 | 27 | 67 |
| Realschulbildungsgang (oberschule-sachsen-rs-physik) | 165 | 125 | 40 | 31 |

Klasse 6 ist im LP für HS und RS identisch; beide Packs enthalten dieselbe Struktur (IDs mit Pack-Präfix `os-ph-hs-k6-...` / `os-ph-rs-k6-...`) und dieselben Mappings.

## Abweichungen Outline <-> Lehrplan / Master (Befunde)

| # | Art | Stelle | Befund | Empfehlung | LP-Quelle |
|---|---|---|---|---|---|
| P1 | LP | Gym Physik K6 vs. OS | Gym-K6-LB2 (Eigenschaften und Bewegungen) und OS-K6-LB2 (Bewegungen, Dichte) sind nicht deckungsgleich: Teilchenmodell/Diffusion/Lichtgeschwindigkeit stehen im OS in LB3 bzw. LB1 | Master aus Gym-LB2 in andere OS-LB mappen (so geschehen) | Kl. 6, LB 1-3, S. 5-8 |
| P2 | LP | OS K6 LB3 | OS-LP K6 LB3 hat Aggregatzustände/Volumenänderung, kein Kelvin; Kelvin/Teilchenbewegung stehen erst in K8 LB3 | Gym-K6-Master kelvin/teilchenbewegung in K8 mappen | Kl. 8, LB 3, S. 16 (HS) / S. 29 (RS) |
| P3 | LP | OS K7 Energie | Gym-K9-Master erneuerbar/kraftwerk/versorgung gehören im OS-LP in K7 LB2 (HS und RS) | Master aus K9 in K7 mappen | Kl. 7, LB 2, S. 11 (HS) / S. 24 (RS) |
| P4 | LP | OS K7 Elektrik | Im OS-LP steht Elektrik (Stromstärke, Spannung, Reihe/Parallel, Leistung, Energiekosten) in K7 LB3; Widerstand und Ohm erst K8 LB1 (Gym: Widerstand K6 LB4/K8 LB3) | Gym-K6-Master widerstand in K8 mappen | Kl. 8, LB 1, S. 14 / S. 27 |
| P5 | LP | Mechanische Arbeit, Leistung, P = U·I | Im Gym-Master gibt es keine Aufgaben zu mechanischer Arbeit W = F·s (nur Energie/Leistung allgemein) und keine zu elektrischer Leistung P = U·I | Platzhalter, Follow-up-Plan; der generische Master leistung wird für E = P·t (elektrische Energie) genutzt | HS Kl. 7 LB 1/LB 3, S. 11-12; RS Kl. 7 LB 1/LB 3, S. 24-25 |
| P6 | LP | Mechanik K9/K10 | Im OS-LP stehen Bewegungen und Newton-Gesetze (HS K9 LB5, RS K9 LB4); Gym liefert dazu K9-LB3 und K10-LB1n/LB1 (Schwingungen). Zuordnung quer über Klassen | Master aus Gym K10 in OS K9 mappen | HS Kl. 9, LB 5, S. 21-22; RS Kl. 9, LB 4, S. 34 |
| P7 | LP | Astronomie | OS-LP behandelt Kosmos in K9 (HS LB4, RS LB3), Sonnensystem-Aufbau schon in K6 LB1; Gym-Master liegen in K6 und K10 | k10-lb2-sonnensystem in K6 und K9 (allowRepeat, LP-Verweis "Kl. 6, LB 1" in K9) | Kl. 6, LB 1, S. 6; HS Kl. 9, LB 4, S. 20; RS Kl. 9, LB 3, S. 33 |
| P8 | LP | RS K10 LB3 | Strahlungshaushalt der Erde: Master treibhaus ist in RS K8 LB3 (Klimaphysik) vergeben; K10 wiederholt (LP-Verweis "Kl. 8, LB 3") | allowRepeat | RS Kl. 10, LB 3, S. 38 |
| P9 | Master | Oberstufe | Mehrere OS-Inhalte haben nur Oberstufen-Master: Halbwertszeit, Kernphysik in Medizin, Relativität, Wurf, Röhren, Spektralanalyse/Regenbogen, Dämpfung, Akustik, Energieerhaltung | als Platzhalter geführt (Oberstufe nicht in OS) | siehe Fehlende Inhalte |
| P10 | LP | HS: Differenzierung | HS-LP nennt mehrere Inhalte nur als Differenzierung: Ohm'sches Gesetz, p = F/A, Q = c·m·ΔT, v = a·t, Pendelformel, Dotierung, Alpha/Beta/Gamma, Gravitation, magnetisches Feld | Themen bleiben im Pack, jeweils mit Hinweis; maxDifficulty niedrig | siehe jeweiliger LB |
| P11 | LP | HS K9 / Struktur | HS hat Schall und Schwingungen in K9 LB5 (Bewegungen und ihre Ursachen), RS Schwingungen K9 LB4 und Schall erst K10 LB2 | Struktur wie im LP | HS Kl. 9, LB 5, S. 21-22; RS Kl. 10, LB 2, S. 37 |
| P12 | LP | Wahlbereiche | Wahlbereiche ohne Zeitrichtwert (2 Wochen je Klassenstufe gesamt); Wahlbereiche K6 (Märchen, Orientierung, Zeitmessung) und mehrere weitere haben keine Gym-Entsprechung | Platzhalter | Kl. 6, Wahlbereiche, S. 9 |

## Profil 1: Hauptschulbildungsgang (oberschule-sachsen-hs-physik)

Regeln: Klassen 6-9; HS hat kein Praktikum und keine Klasse 10. Master mit Oberstufen-Inhalt sind ausgeschlossen. Hinweise "Vorsicht" in der Bemerkung bedeuten: Master-Niveau oder -Umfang weicht vom OS-LP ab, vor Aktivierung prüfen (z. B. maxDifficulty, Variantenfilter).

#### Klasse 6 (HS)

**LB 1: Licht und seine Eigenschaften** (18 Ustd.; LP S. 5-6)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k6-lb1-einblick-physik` | Einblick in Physik und Astronomie (Naturgesetze, Teilgebiete) | `physik-erg:ph-erg-wahl-einblick-physik-teilgebiete` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, LB 1, S. 5 | Einführender Wissensinhalt ohne Aufgaben-Master. |
| `os-ph-hs-k6-lb1-lichtquellen` | Lichtquellen, beleuchtete Körper, Lichtverschmutzung | `physik-klasse-6:ph-k6-lb1-lichtquellen`, `physik-klasse-6:ph-k6-lb1-lichtverschmutzung` | LP OS Physik 2025: Kl. 6, LB 1, S. 5 | LP: historische/heutige Lichtquellen, Lichtverschmutzung (BNE). |
| `os-ph-hs-k6-lb1-ausbreitung` | Allseitigkeit, Geradlinigkeit und Lichtdurchlässigkeit | `physik-klasse-6:ph-k6-lb1-ausbreitung`, `physik-klasse-6:ph-k6-lb1-lichtdurchlaessigkeit` | LP OS Physik 2025: Kl. 6, LB 1, S. 5 |  |
| `os-ph-hs-k6-lb1-lichtgeschwindigkeit` | Lichtgeschwindigkeit (Zeit Sonne - Erde) | `physik-klasse-6:ph-k6-lb2-lichtgeschwindigkeit` | LP OS Physik 2025: Kl. 6, LB 1, S. 5 | Master liegt im Gym-LB2; im OS-LP steht der Inhalt in LB1 (Ausbreitungseigenschaften). |
| `os-ph-hs-k6-lb1-schatten` | Schatten, Kern- und Halbschatten | `physik-klasse-6:ph-k6-lb1-schatten`, `physik-klasse-6:ph-k6-lb1-kernschatten`, `physik-klasse-6:ph-k6-lb1-lampenposition` | LP OS Physik 2025: Kl. 6, LB 1, S. 5 | LP: Kern- und Halbschatten mit SE. |
| `os-ph-hs-k6-lb1-reflexion` | Reflexionsgesetz am ebenen Spiegel | `physik-klasse-6:ph-k6-lb1-spiegel` | LP OS Physik 2025: Kl. 6, LB 1, S. 5 |  |
| `os-ph-hs-k6-lb1-strahlenverlauf` | Zeichnen von Strahlenverläufen | `physik-klasse-6:ph-k6-lb1-lichtstrahl` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 |  |
| `os-ph-hs-k6-lb1-hohlspiegel` | Hohlspiegel und Reflektoren | `physik-erg:ph-erg-optik-hohlspiegel-reflektor` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | Hohlspiegel im Gym-Master nicht vorhanden. |
| `os-ph-hs-k6-lb1-brechung` | Brechungsgesetz: Luft - Glas - Wasser | `physik-klasse-6:ph-k6-lb1-brechung` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | Prisma-Anteil geht über den LP hinaus (nur Brechung Luft/Glas/Wasser). |
| `os-ph-hs-k6-lb1-sammellinsen` | Sammellinsen: Brennpunkt, Brennweite, Hauptstrahlen | `physik-klasse-6:ph-k6-lb1-sammellinse` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 |  |
| `os-ph-hs-k6-lb1-optische-geraete` | Auge, Lupe und Brille | `physik-klasse-6:ph-k6-lb1-optische-geraete`, `physik-klasse-6:ph-k6-lbw-auge` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 |  |
| `os-ph-hs-k6-lb1-fotoapparat` | Fotoapparat und Projektoren | `physik-klasse-6:ph-k6-lbw-sehen`, `physik-klasse-6:ph-k6-lb1-digitalbild` + `physik-erg:ph-erg-optik-fotoapparat-aufbau` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | Digitalbild (Pixel, Sensor) geht über den LP hinaus - mit Vorsicht. |
| `os-ph-hs-k6-lb1-sonnensystem` | Aufbau des Sonnensystems: Sonne, Erde, Mond, Anordnung der Planeten | `physik-klasse-10:ph-k10-lb2-sonnensystem` + `physik-erg:ph-erg-optik-sonnensystem-aufbau` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | Gym-Klasse 10; Vorsicht: Niveau prüfen (nur Aufbau/Anordnung). Dasselbe Master-Thema wird in K9 mit allowRepeat wiederholt. |
| `os-ph-hs-k6-lb1-mondphasen` | Mondphasen und Finsternisse | `physik-klasse-6:ph-k6-lb1-sonne-mond-erde` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | LP: Mondphasen mit BA; Finsternisse (Bemerkung). |
| `os-ph-hs-k6-lb1-projekt` | Projekt: Periskop, Kaleidoskop, Lochkamera | `physik-klasse-6:ph-k6-lb1-winkelspiegel`, `physik-klasse-6:ph-k6-lbw-lochkamera` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | LP: Gestalten eines Projektes (Bemerkung nennt Sonnenuhr, Periskop, Kaleidoskop, Lochkamera). |

**LB 2: Bewegungen von Körpern, Dichte von Stoffen** (14 Ustd.; LP S. 6-7)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k6-lb2-bewegungsarten` | Bewegungen beurteilen: geradlinig, Kreis, Schwingung; gleichförmig/ungleichförmig | `physik-klasse-6:ph-k6-lb2-bewegungsarten` | LP OS Physik 2025: Kl. 6, LB 2, S. 6 |  |
| `os-ph-hs-k6-lb2-geschwindigkeit` | Geschwindigkeit v = s/t und Einheiten (m/s, km/h) | `physik-klasse-6:ph-k6-lb2-geschwindigkeit`, `physik-klasse-6:ph-k6-lb2-einheiten` | LP OS Physik 2025: Kl. 6, LB 2, S. 6-7 | LP: inhaltliches Lösen, Dreisatz. |
| `os-ph-hs-k6-lb2-weg-zeit-diagramm` | Gleichförmige Bewegung: s(t)-Diagramm | `physik-klasse-6:ph-k6-lb2-wegzeit` | LP OS Physik 2025: Kl. 6, LB 2, S. 7 |  |
| `os-ph-hs-k6-lb2-durchschnittsgeschwindigkeit` | Durchschnittsgeschwindigkeit | `physik-erg:ph-erg-mech-durchschnittsgeschwindigkeit` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, LB 2, S. 7 | Kein eigener Master. |
| `os-ph-hs-k6-lb2-volumen` | Körper und Stoff, Volumenbestimmung | `physik-klasse-6:ph-k6-lb2-volumen` | LP OS Physik 2025: Kl. 6, LB 2, S. 7 |  |
| `os-ph-hs-k6-lb2-masse` | Masse und Massebestimmung | `physik-klasse-6:ph-k6-lb2-masse` | LP OS Physik 2025: Kl. 6, LB 2, S. 7 |  |
| `os-ph-hs-k6-lb2-dichte` | Dichte ρ = m/V berechnen | `physik-klasse-6:ph-k6-lb2-dichte` | LP OS Physik 2025: Kl. 6, LB 2, S. 7 |  |
| `os-ph-hs-k6-lb2-dichte-stoffe` | Dichte von Stoffen vergleichen | `physik-klasse-6:ph-k6-lb2-dichtestoffe` | LP OS Physik 2025: Kl. 6, LB 2, S. 7 | LP: Dichte von Wasser und anderen Stoffen, Tabellen. |

**LB 3: Temperatur und der Zustand von Körpern** (13 Ustd.; LP S. 7-8)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k6-lb3-temperaturmessung` | Temperaturmessung, Celsiusskala, t(ϑ)-Diagramm | `physik-klasse-6:ph-k6-lb3-thermometer`, `physik-klasse-6:ph-k6-lb3-messreihe` | LP OS Physik 2025: Kl. 6, LB 3, S. 7 |  |
| `os-ph-hs-k6-lb3-aggregatzustaende` | Aggregatzustände und Teilchenvorstellung | `physik-klasse-6:ph-k6-lb2-teilchenmodell`, `physik-klasse-6:ph-k6-lb3-aggregate` | LP OS Physik 2025: Kl. 6, LB 3, S. 8 | Teilchenmodell steht im Gym-LB2. |
| `os-ph-hs-k6-lb3-zustandsaenderungen` | Schmelzen, Erstarren, Verdampfen, Kondensieren, Sieden | `physik-klasse-6:ph-k6-lb3-schmelzen` | LP OS Physik 2025: Kl. 6, LB 3, S. 8 |  |
| `os-ph-hs-k6-lb3-verdunsten` | Verdunsten (Parfüm, Abhängigkeiten) | `physik-klasse-6:ph-k6-lb2-diffusion` + `physik-erg:ph-erg-waerme-verdunsten-verdampfen-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 6, LB 3, S. 8 | Vorsicht: Brown'sche Bewegung geht über den LP hinaus. |
| `os-ph-hs-k6-lb3-waermeausdehnung` | Volumenänderung bei Temperaturänderung | `physik-klasse-6:ph-k6-lb3-ausdehnung` | LP OS Physik 2025: Kl. 6, LB 3, S. 8 |  |
| `os-ph-hs-k6-lb3-anomalie` | Anomalie des Wassers | `physik-klasse-6:ph-k6-lb3-anomalie` | LP OS Physik 2025: Kl. 6, LB 3, S. 8 |  |

**LB 4: Elektrische Stromkreise** (5 Ustd.; LP S. 8)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k6-lb4-bedeutung-gefahren` | Wirkungen, Gefahren und Regeln beim Umgang mit Strom | `physik-klasse-6:ph-k6-lb4-gefahren` | LP OS Physik 2025: Kl. 6, LB 4, S. 8 |  |
| `os-ph-hs-k6-lb4-leiter-isolatoren` | Leiter und Isolatoren | `physik-klasse-6:ph-k6-lb4-leiter` | LP OS Physik 2025: Kl. 6, LB 4, S. 8 |  |
| `os-ph-hs-k6-lb4-schaltplaene` | Bestandteile von Stromkreisen und Schaltpläne | `physik-klasse-6:ph-k6-lb4-stromkreis`, `physik-klasse-6:ph-k6-lb4-symbole` | LP OS Physik 2025: Kl. 6, LB 4, S. 8 |  |
| `os-ph-hs-k6-lb4-stromkreisarten` | Einfacher, unverzweigter und verzweigter Stromkreis | `physik-klasse-6:ph-k6-lb4-reiheparallel` | LP OS Physik 2025: Kl. 6, LB 4, S. 8 |  |
| `os-ph-hs-k6-lb4-und-oder` | UND- und ODER-Schaltung (Differenzierung) | `physik-klasse-6:ph-k6-lb4-und-oder` | LP OS Physik 2025: Kl. 6, LB 4, S. 8 | LP: nur Differenzierungshinweis. |

**Wahlbereich 1: Märchenhafte Physik** (Wahlbereich, 2 Wochen; LP S. 9)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k6-lbw1-sachverhalte` | Physikalische Sachverhalte in Märchen und Geschichten finden und bewerten | `physik-erg:ph-erg-wahl-maerchen-sachverhalte` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 1, S. 9 | Literaturbezogen; kein Master. |
| `os-ph-hs-k6-lbw1-groessen` | Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten | `physik-erg:ph-erg-wahl-maerchen-groessen` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 1, S. 9 | Die Master dieser Größen sind im Pflichtteil vergeben. |

**Wahlbereich 2: Orientierung bei Tag und Nacht** (Wahlbereich, 2 Wochen; LP S. 9)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k6-lbw2-grundlagen` | Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten) | `physik-erg:ph-erg-optik-orientierung-grundlagen` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 2, S. 9 | Kein Master. |
| `os-ph-hs-k6-lbw2-nutzen` | Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation | `physik-erg:ph-erg-optik-orientierung-kompass-navigation` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 2, S. 9 | Kein Master. |

**Wahlbereich 3: Die Geschichte der Zeitmessung** (Wahlbereich, 2 Wochen; LP S. 9)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k6-lbw3-verfahren` | Zeitmessverfahren und Prinzip der Zeitmessung | `physik-erg:ph-erg-wahl-zeitmessung-verfahren` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 3, S. 9 | Kein Master. |
| `os-ph-hs-k6-lbw3-fehler-historie` | Fehlerbetrachtung und historische Einordnung der Zeitmessung | `physik-erg:ph-erg-wahl-zeitmessung-fehler-historie` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 3, S. 9 | Kein Master. |


#### Klasse 7 (HS)

**LB 1: Kraft und ihre Wirkungen** (20 Ustd.; LP S. 10-11)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k7-lb1-kraft` | Kraft: Form-/Bewegungsänderung, Größenvorstellung, Darstellung durch Pfeile | `physik-klasse-7:ph-k7-lb1-kraftbegriff`, `physik-klasse-7:ph-k7-lb1-kraefte` + `physik-erg:ph-erg-mech-kraefte-pfeil-addieren` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 7 HS, LB 1, S. 10 | Vorsicht: Kräfte addieren geht über die Pfeildarstellung hinaus. |
| `os-ph-hs-k7-lb1-gewichtskraft-feder` | Gewichtskraft und Federkraft, Kraftmessung | `physik-klasse-7:ph-k7-lb1-gewichtskraft`, `physik-klasse-7:ph-k7-lb1-feder` | LP OS Physik 2025: Kl. 7 HS, LB 1, S. 10 | LP: 100 g entsprechen 1 N; Federkraftmesser. F = m·g nur als Faustregel. |
| `os-ph-hs-k7-lb1-reibung` | Reibung: erwünscht, unerwünscht, vergrößern/verkleinern | `physik-klasse-7:ph-k7-lb1-reibung` | LP OS Physik 2025: Kl. 7 HS, LB 1, S. 10 |  |
| `os-ph-hs-k7-lb1-arbeit` | Mechanische Arbeit (Hub-, Verformungsarbeit; Je-desto-Aussagen) | `physik-erg:ph-erg-energie-arbeit-w-fs` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 HS, LB 1, S. 11 | Kein Master für mechanische Arbeit. |
| `os-ph-hs-k7-lb1-leistung` | Mechanische Leistung (Zusammenhang Leistung, Arbeit, Zeit) | `physik-erg:ph-erg-energie-leistung-p-wt` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 HS, LB 1, S. 11 | Der generische Gym-Master leistung (P = E/t) wird in LB3 für E = P·t genutzt. |
| `os-ph-hs-k7-lb1-kraftumformende-einrichtungen` | Kraftumformende Einrichtungen: Hebel, Rollen, geneigte Ebene, Goldene Regel | `physik-klasse-7:ph-k7-lb1-hebel`, `physik-klasse-7:ph-k7-lbw-flasche`, `physik-klasse-7:ph-k7-lbw-kraftwandler` | LP OS Physik 2025: Kl. 7 HS, LB 1, S. 11 | Zwei Master aus dem Gym-Wahlbereich. |

**LB 2: Energie, Umwelt, Mensch** (8 Ustd.; LP S. 11)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k7-lb2-energieformen` | Energie als Eigenschaft von Körpern, Energieformen | `physik-klasse-7:ph-k7-lb3-energieformen` | LP OS Physik 2025: Kl. 7 HS, LB 2, S. 11 |  |
| `os-ph-hs-k7-lb2-energietraeger` | Fossile und regenerative Energieträger | `physik-klasse-9:ph-k9-lb2-erneuerbar` | LP OS Physik 2025: Kl. 7 HS, LB 2, S. 11 | Master aus Gym-Klasse 9, Inhalt steht im OS-LP in Kl. 7. |
| `os-ph-hs-k7-lb2-energieumwandlung` | Übertragung und Umwandlung von Energie, einfache Beispiele | `physik-klasse-7:ph-k7-lb3-energie`, `physik-klasse-7:ph-k7-lb3-umwandlung` | LP OS Physik 2025: Kl. 7 HS, LB 2, S. 11 |  |
| `os-ph-hs-k7-lb2-energieerhaltung` | Prinzip der Erhaltung der Energie | `physik-erg:ph-erg-energie-energieerhaltung-prinzip` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 HS, LB 2, S. 11 | Kein Sek-I-Master (Energieerhaltung nur Oberstufe, ausgeschlossen). |
| `os-ph-hs-k7-lb2-kraftwerke` | Arten und Prinzip von Kraftwerken | `physik-klasse-9:ph-k9-lb2-kraftwerk`, `physik-klasse-9:ph-k9-lb2-versorgung` + `physik-erg:ph-erg-energie-kraftwerke-energieumwandlung` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 7 HS, LB 2, S. 11 |  |
| `os-ph-hs-k7-lb2-rationeller-umgang` | Bewusster und rationeller Umgang mit Energie | `physik-klasse-7:ph-k7-lb3-sparen` | LP OS Physik 2025: Kl. 7 HS, LB 2, S. 11 |  |

**LB 3: Elektrische Leitungsvorgänge** (22 Ustd.; LP S. 12-13)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k7-lb3-ladungstrennung` | Ladungstrennung durch Reibung, Kraftwirkungen, Ladungsausgleich | `physik-klasse-7:ph-k7-lb1-elektrostatik` | LP OS Physik 2025: Kl. 7 HS, LB 3, S. 12 |  |
| `os-ph-hs-k7-lb3-stromstaerke` | Elektrische Stromstärke (gerichtete Bewegung von Ladungsträgern) | `physik-klasse-7:ph-k7-lb2-stromstaerke` | LP OS Physik 2025: Kl. 7 HS, LB 3, S. 12 |  |
| `os-ph-hs-k7-lb3-spannung` | Elektrische Spannung, Gleich- und Wechselspannung | `physik-klasse-7:ph-k7-lb2-spannung` | LP OS Physik 2025: Kl. 7 HS, LB 3, S. 12 |  |
| `os-ph-hs-k7-lb3-messen` | Stromstärke- und Spannungsmessung | `physik-klasse-7:ph-k7-lb2-messen`, `physik-klasse-7:ph-k7-lb2-strom` | LP OS Physik 2025: Kl. 7 HS, LB 3, S. 12 |  |
| `os-ph-hs-k7-lb3-unverzweigter-stromkreis` | Unverzweigter Stromkreis: I = I1 = I2, U = U1 + U2 | `physik-klasse-7:ph-k7-lb2-reihe` + `physik-erg:ph-erg-elek-reihenschaltung-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 7 HS, LB 3, S. 12 | Master enthält ggf. Widerstände in Reihe - Niveau prüfen. |
| `os-ph-hs-k7-lb3-verzweigter-stromkreis` | Verzweigter Stromkreis: I = I1 + I2, U = U1 = U2 | `physik-klasse-7:ph-k7-lb2-parallel` | LP OS Physik 2025: Kl. 7 HS, LB 3, S. 12 |  |
| `os-ph-hs-k7-lb3-elektrische-leistung` | Elektrische Leistung P = U·I | `physik-erg:ph-erg-elek-elektrische-leistung-und-arbeit` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 HS, LB 3, S. 12 | Kein Master für P = U·I. |
| `os-ph-hs-k7-lb3-elektrische-energie` | Elektrische Energie E = P·t und Energiekosten (kWh) | `physik-klasse-7:ph-k7-lb3-leistung` | LP OS Physik 2025: Kl. 7 HS, LB 3, S. 12-13 | Master ist generisch (P = E/t, E = P·t); elektrische Beispiele (kWh, Kosten) fehlen - Teilabdeckung. |

**Wahlbereich 1: Kraftübertragung am Fahrrad** (Wahlbereich, 2 Wochen; LP S. 13)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k7-lbw1-kraftuebertragung` | Kraftübertragung am Fahrrad: Tretkurbel, Zahnräder, Bremshebel | `physik-klasse-7:ph-k7-lbw-hebel` | LP OS Physik 2025: Kl. 7 HS, Wahlbereich 1, S. 13 | Hebelwirkung deckt Tretkurbel/Bremshebel; Zahnräder fehlen. |

**Wahlbereich 2: Wasserräder und Windräder gestern und heute** (Wahlbereich, 2 Wochen; LP S. 13)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k7-lbw2-wind-nutzung` | Nutzung der Windenergie: Windmühlen, Windkraftanlagen | `physik-klasse-9:ph-k9-lbw-wind-sonne` + `physik-erg:ph-erg-energie-windenergie-windmuehle` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 7 HS, Wahlbereich 2, S. 13 | Vorsicht: Master umfasst auch Sonne. |
| `os-ph-hs-k7-lbw2-wasser-nutzung` | Nutzung der Wasserenergie: Wasserräder, Wasserturbinen | `physik-erg:ph-erg-energie-wasserkraft-wasserrad` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 HS, Wahlbereich 2, S. 13 | Kein Master. |

**Wahlbereich 3: Naturgewalten Blitz und Donner** (Wahlbereich, 2 Wochen; LP S. 13)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k7-lbw3-entstehung` | Entstehung von Blitz und Donner, Entfernung von Gewittern | `physik-erg:ph-erg-waerme-blitz-donner-entstehung` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 HS, Wahlbereich 3, S. 13 | Kein Master. |
| `os-ph-hs-k7-lbw3-schutz` | Schutzmaßnahmen: Verhalten bei Gewitter, Blitzableiter | `physik-erg:ph-erg-waerme-blitz-donner-schutz` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 HS, Wahlbereich 3, S. 13 | Kein Master. |


#### Klasse 8 (HS)

**LB 1: Leitungsvorgänge in Metallen** (15 Ustd.; LP S. 14-15)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k8-lb1-leitungsmodell` | Leitungsmodell für Metalle: Metallgitter, freie Elektronen | `physik-klasse-7:ph-k7-lb2-leitung` + `physik-erg:ph-erg-elek-leitungsmodell-metall-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 8 HS, LB 1, S. 14 | Vorsicht: Master enthält auch Flüssigkeiten/Gase. |
| `os-ph-hs-k8-lb1-widerstand` | Elektrischer Widerstand, Temperaturabhängigkeit | `physik-klasse-8:ph-k8-lb3-widerstand`, `physik-klasse-6:ph-k6-lb4-widerstand` | LP OS Physik 2025: Kl. 8 HS, LB 1, S. 14 | K6-Master (Gym) als einfache Einführungsquelle. |
| `os-ph-hs-k8-lb1-berechnung` | Zusammenhang I, U, R: einfache Berechnungen (Ohm'sches Gesetz als Differenzierung) | `physik-klasse-8:ph-k8-lb3-ohmgesetz` | LP OS Physik 2025: Kl. 8 HS, LB 1, S. 14 | Ohm'sches Gesetz nur Differenzierung - maxDifficulty niedrig halten. |
| `os-ph-hs-k8-lb1-leiterwiderstand` | Widerstand eines Leiters: Länge, Querschnittsfläche, Stoff | `physik-klasse-8:ph-k8-lb3-widerstandgesetz` | LP OS Physik 2025: Kl. 8 HS, LB 1, S. 15 | LP: nur qualitative Aussagen; R = ρ·l/A nicht verlangen. |
| `os-ph-hs-k8-lb1-kurzschluss-sicherungen` | Kurzschluss und Sicherungen | `physik-erg:ph-erg-elek-kurzschluss-sicherungen` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 8 HS, LB 1, S. 15 | Der K6-Master gefahren ist vergeben; kein K8-Master. |

**LB 2: Druck und seine Wirkungen** (10 Ustd.; LP S. 15)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k8-lb2-auflagedruck` | Auflagedruck: Einfluss von Kraft und Fläche | `physik-klasse-8:ph-k8-lb1-druck` | LP OS Physik 2025: Kl. 8 HS, LB 2, S. 15 | p = F/A nur Differenzierung. |
| `os-ph-hs-k8-lb2-gasdruck` | Druck eingeschlossener Gase, Kolbendruck | `physik-klasse-8:ph-k8-lb1-gasdruck` | LP OS Physik 2025: Kl. 8 HS, LB 2, S. 15 |  |
| `os-ph-hs-k8-lb2-luftdruck` | Luftdruck | `physik-klasse-8:ph-k8-lb1-luftdruck` | LP OS Physik 2025: Kl. 8 HS, LB 2, S. 15 |  |
| `os-ph-hs-k8-lb2-schweredruck` | Schweredruck in Flüssigkeiten | `physik-klasse-8:ph-k8-lb1-schweredruck` | LP OS Physik 2025: Kl. 8 HS, LB 2, S. 15 |  |
| `os-ph-hs-k8-lb2-druck-fluessigkeiten` | Druck eingeschlossener Flüssigkeiten (Differenzierung) | `physik-klasse-8:ph-k8-lb1-hydraulik` | LP OS Physik 2025: Kl. 8 HS, LB 2, S. 15 | LP: nur Differenzierungshinweis. |
| `os-ph-hs-k8-lb2-auftrieb` | Auftriebskraft: Ursache und Abhängigkeiten | `physik-klasse-8:ph-k8-lb1-auftrieb` | LP OS Physik 2025: Kl. 8 HS, LB 2, S. 15 |  |
| `os-ph-hs-k8-lb2-sinken-schweben` | Sinken, Schweben, Steigen | `physik-klasse-8:ph-k8-lb1-schwimmen` | LP OS Physik 2025: Kl. 8 HS, LB 2, S. 15 |  |

**LB 3: Wärme und Wärmekraftmaschinen** (25 Ustd.; LP S. 16)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k8-lb3-temperaturskalen` | Temperatur und Teilchenbewegung, absolute Temperatur T in K | `physik-klasse-6:ph-k6-lb3-teilchenbewegung`, `physik-klasse-6:ph-k6-lb3-kelvin` | LP OS Physik 2025: Kl. 8 HS, LB 3, S. 16 | K6-Master (Gym); Inhalt steht im OS-LP in K8. |
| `os-ph-hs-k8-lb3-waermeuebertragung` | Wärme, Wärmequellen und Wärmeübertragung (Leitung, Strömung, Strahlung) | `physik-klasse-8:ph-k8-lb2-waerme`, `physik-klasse-8:ph-k8-lb2-leitung` | LP OS Physik 2025: Kl. 8 HS, LB 3, S. 16 |  |
| `os-ph-hs-k8-lb3-waermezufuhr` | Wärmezufuhr und Temperaturerhöhung (Q = c·m·ΔT als Differenzierung) | `physik-klasse-8:ph-k8-lb2-spezwaerme` + `physik-erg:ph-erg-waerme-waermemenge-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 8 HS, LB 3, S. 16 | Vorsicht: Rechnung nur Differenzierung. |
| `os-ph-hs-k8-lb3-waermedaemmung` | Wärmedämmung | `physik-klasse-6:ph-k6-lbw-daemmung`, `physik-klasse-6:ph-k6-lbw-daemmstoff` | LP OS Physik 2025: Kl. 8 HS, LB 3, S. 16 |  |
| `os-ph-hs-k8-lb3-waermekraftmaschinen` | Viertakt-Otto- und Dieselmotor, Umweltverträglichkeit, Wirtschaftlichkeit | `physik-erg:ph-erg-waerme-otto-diesel-viertakt` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 8 HS, LB 3, S. 16 | Kein Master. |

**Wahlbereich 1: Grundlagen der Ballonfahrt** (Wahlbereich, 2 Wochen; LP S. 16)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k8-lbw1-ballon-auftrieb` | Geschichte der Heißluftballons und statischer Auftrieb in der Luft | `physik-klasse-8:ph-k8-lbw-ballon` + `physik-erg:ph-erg-mech-auftrieb-heissluftballon` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 8 HS, Wahlbereich 1, S. 16 |  |
| `os-ph-hs-k8-lbw1-heissluftballon` | Aufbau und Wirkungsweise eines Heißluftballons | `physik-klasse-8:ph-k8-lbw-ballondichte` | LP OS Physik 2025: Kl. 8 HS, Wahlbereich 1, S. 16 |  |

**Wahlbereich 2: Physik an Kraftfahrzeugen** (Wahlbereich, 2 Wochen; LP S. 17)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k8-lbw2-baugruppen` | Aufbau und Funktion ausgewählter Baugruppen, Antriebe im Vergleich | `physik-erg:ph-erg-waerme-kfz-baugruppen-antriebe` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 8 HS, Wahlbereich 2, S. 17 | Kein Master. |

**Wahlbereich 3: Kleine Wetterkunde** (Wahlbereich, 2 Wochen; LP S. 17)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k8-lbw3-wetterphaenomene` | Wetterphänomene und ihre Entstehung | `physik-klasse-8:ph-k8-lb2-klima` + `physik-erg:ph-erg-waerme-wetter-klima-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 8 HS, Wahlbereich 3, S. 17 | Vorsicht: Master ist Klima (Einblick) - Teilabdeckung. |
| `os-ph-hs-k8-lbw3-wetterbeobachtung` | Wetterbeobachtung und Wettervorhersage (Messgrößen, einfache Messgeräte) | `physik-erg:ph-erg-waerme-wetterbeobachtung` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 8 HS, Wahlbereich 3, S. 17 | Kein Master. |


#### Klasse 9 (HS)

**LB 1: Halbleiterbauelemente und ihre Anwendung** (8 Ustd.; LP S. 18-19)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k9-lb1-leitungsmodell-halbleiter` | Leitungsmodell für Halbleiter: Aufbau, Elektronen und Löcher | `physik-klasse-9:ph-k9-lb1-halbleiter` + `physik-erg:ph-erg-elek-halbleiter-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 HS, LB 1, S. 18 | Vorsicht: Master geht auf Dotierung/pn-Übergang (laut LP nur Differenzierung) - Niveau prüfen. |
| `os-ph-hs-k9-lb1-widerstandsaenderung` | Widerstandsänderung durch Licht und Temperatur (Fotowiderstand, Heißleiter) | `physik-klasse-8:ph-k8-lb3-ntc-ptc` | LP OS Physik 2025: Kl. 9 HS, LB 1, S. 18 | Fotowiderstand fehlt; PTC geht über den LP hinaus. |
| `os-ph-hs-k9-lb1-gleichrichterdiode` | Gleichrichterdiode: Sperr- und Durchlassrichtung | `physik-klasse-9:ph-k9-lb1-diode`, `physik-klasse-9:ph-k9-lb1-elektronik` | LP OS Physik 2025: Kl. 9 HS, LB 1, S. 19 |  |
| `os-ph-hs-k9-lb1-leuchtdiode` | Leuchtdiode: Polarität, Umwandlung in Lichtenergie | `physik-klasse-9:ph-k9-lb1-led` | LP OS Physik 2025: Kl. 9 HS, LB 1, S. 19 |  |
| `os-ph-hs-k9-lb1-solarzelle` | Solarzelle: Umwandlung von Sonnenenergie in elektrische Energie | `physik-klasse-9:ph-k9-lbw-solar` | LP OS Physik 2025: Kl. 9 HS, LB 1, S. 19 | Windrad-Anteil des Masters gehört nicht dazu. |

**LB 2: Erzeugung und Umformung elektrischer Energie** (7 Ustd.; LP S. 19)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k9-lb2-magnetische-wirkung` | Magnetische Wirkung des Stromes, Elektromagnet | `physik-klasse-7:ph-k7-lb1-magnet` + `physik-erg:ph-erg-elek-elektromagnet-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 HS, LB 2, S. 19 | Vorsicht: Master Magnetische Kräfte (K7), Elektromagnet nicht explizit. |
| `os-ph-hs-k9-lb2-gleichstrommotor` | Gleichstrommotor: Aufbau, Wirkprinzip, Anwendung | `physik-erg:ph-erg-elek-elektromotor-gleichstrom` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 HS, LB 2, S. 19 | Kein Master. |
| `os-ph-hs-k9-lb2-induktion` | Elektromagnetische Induktion, Induktionsvorgang | `physik-klasse-9:ph-k9-lb2-induktion` | LP OS Physik 2025: Kl. 9 HS, LB 2, S. 19 |  |
| `os-ph-hs-k9-lb2-wechselstromgenerator` | Wechselstromgenerator: Aufbau, Wirkprinzip, Anwendung | `physik-klasse-9:ph-k9-lb2-generator` | LP OS Physik 2025: Kl. 9 HS, LB 2, S. 19 |  |
| `os-ph-hs-k9-lb2-transformator` | Transformator: Aufbau, Wirkprinzip, Anwendung | `physik-klasse-9:ph-k9-lb2-transformator` + `physik-erg:ph-erg-elek-transformator-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 HS, LB 2, S. 19 | Hochspannungs-Anteil mit Vorsicht. |

**LB 3: Kernumwandlungen - Nutzen und Gefahren** (7 Ustd.; LP S. 19-20)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k9-lb3-radioaktivitaet` | Natürliche Radioaktivität: Spontanzerfall, Eigenschaften, Wirkungen, Nachweis, Schutz | `physik-klasse-9:ph-k9-lbw-radioaktivitaet` + `physik-erg:ph-erg-strahl-natuerliche-radioaktivitaet` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 HS, LB 3, S. 19 |  |
| `os-ph-hs-k9-lb3-strahlungsarten` | Alpha-, Beta-, Gamma-Strahlung (Differenzierung) | `physik-klasse-9:ph-k9-lbw-strahlung` | LP OS Physik 2025: Kl. 9 HS, LB 3, S. 19 | LP: Differenzierung. |
| `os-ph-hs-k9-lb3-halbwertszeit` | Halbwertszeit | `physik-erg:ph-erg-strahl-halbwertszeit` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 HS, LB 3, S. 19 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-hs-k9-lb3-kernphysik-anwendungen` | Künstliche Kernumwandlungen, Forschung und Medizintechnik | `physik-erg:ph-erg-strahl-kernumwandlung-anwendungen` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 HS, LB 3, S. 19 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-hs-k9-lb3-kernreaktor` | Energiewirtschaft: Kernreaktor, Vor- und Nachteile | `physik-klasse-9:ph-k9-lb2-kernenergie` | LP OS Physik 2025: Kl. 9 HS, LB 3, S. 20 |  |

**LB 4: Kosmos, Erde und Mensch** (14 Ustd.; LP S. 20-21)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k9-lb4-weltbilder` | Geschichte der Astronomie: Altertum, geo- und heliozentrisches Weltbild | `physik-klasse-10:ph-k10-lb2-weltbild` | LP OS Physik 2025: Kl. 9 HS, LB 4, S. 20 | Gym-Klasse 10. |
| `os-ph-hs-k9-lb4-horizontsystem` | Orientierung am Sternenhimmel: Horizont, Zenit, Azimut und Höhe, drehbare Sternkarte | `physik-erg:ph-erg-optik-horizontsystem-sternkarte` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 HS, LB 4, S. 20 | Kein Master. |
| `os-ph-hs-k9-lb4-sterne-sternbilder` | Sterne und Sternbilder (Beobachtungsaufgabe) | `physik-klasse-10:ph-k10-lb2-beobachtung` + `physik-erg:ph-erg-optik-sternbilder-beobachtung` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 HS, LB 4, S. 20 | Vorsicht: Master Astronomische Beobachtung - Teilabdeckung. |
| `os-ph-hs-k9-lb4-sonne-als-stern` | Sonne als Stern: Sonnenaktivität, Wirkungen auf die Erde | `physik-erg:ph-erg-optik-sonne-als-stern` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 HS, LB 4, S. 20 | Kein Master (HRD ist zu hoch). |
| `os-ph-hs-k9-lb4-erde-mond` | Erde und Mond: Eigenschaften, Finsternisse | `physik-klasse-10:ph-k10-lb2-mond` | LP OS Physik 2025: Kl. 9 HS, LB 4, S. 20 |  |
| `os-ph-hs-k9-lb4-planeten` | Planeten, Planetoiden, Kometen, Meteoriten | `physik-klasse-10:ph-k10-lb2-sonnensystem` | LP OS Physik 2025: Kl. 9 HS, LB 4, S. 20 | allowRepeat: Wiederholung von Kl. 6, LB 1 (LP-Verweis in Kl. 9 LB 4: "Kl. 6, LB 1"). |
| `os-ph-hs-k9-lb4-kepler` | Kepler'sche Gesetze (Gravitation als Differenzierung) | `physik-klasse-10:ph-k10-lb2-kepler`, `physik-klasse-10:ph-k10-lb2-gravitation` + `physik-erg:ph-erg-optik-planetenbewegung-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 HS, LB 4, S. 21 | Gravitationsgesetz nur Differenzierung; Niveau prüfen. |

**LB 5: Bewegungen und ihre Ursachen** (14 Ustd.; LP S. 21-22)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k9-lb5-gleichfoermige-bewegung` | Geradlinig gleichförmige Bewegung, v(t)-Diagramm | `physik-klasse-9:ph-k9-lb3-gleichfoermig` | LP OS Physik 2025: Kl. 9 HS, LB 5, S. 21 |  |
| `os-ph-hs-k9-lb5-kreisbewegung` | Gleichförmige Kreisbewegung | `physik-klasse-9:ph-k9-lbw-kurven` | LP OS Physik 2025: Kl. 9 HS, LB 5, S. 21 |  |
| `os-ph-hs-k9-lb5-beschleunigung` | Beschleunigte und verzögerte Bewegungen, Beschleunigung | `physik-klasse-9:ph-k9-lb3-beschleunigung`, `physik-klasse-9:ph-k9-lb3-bewegung` | LP OS Physik 2025: Kl. 9 HS, LB 5, S. 21 | v = a·t nur Differenzierung. |
| `os-ph-hs-k9-lb5-bewegungsdiagramme` | v(t)-Diagramm, Momentan- und Durchschnittsgeschwindigkeit | `physik-klasse-9:ph-k9-lb3-diagramme` | LP OS Physik 2025: Kl. 9 HS, LB 5, S. 21 | Momentan-/Durchschnittsgeschwindigkeit nur teilweise. |
| `os-ph-hs-k9-lb5-freier-fall` | Freier Fall (nur Bemerkung im LP) | `physik-klasse-9:ph-k9-lb3-freiefall` + `physik-erg:ph-erg-mech-freier-fall-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 HS, LB 5, S. 21 | Vorsicht: im HS-LP nur als Bemerkung genannt; Niveau prüfen. |
| `os-ph-hs-k9-lb5-bremsweg` | Zusammenhang von Geschwindigkeit und Bremsweg | `physik-klasse-10:ph-k10-lb1n-verkehr` | LP OS Physik 2025: Kl. 9 HS, LB 5, S. 21 | Gym-Klasse 10. |
| `os-ph-hs-k9-lb5-traegheitsgesetz` | Trägheitsgesetz | `physik-klasse-10:ph-k10-lb1n-traegheit` | LP OS Physik 2025: Kl. 9 HS, LB 5, S. 21 | Gym-Klasse 10. |
| `os-ph-hs-k9-lb5-schwingungsgroessen` | Mechanische Schwingungen: Amplitude, Periodendauer, Frequenz | `physik-klasse-10:ph-k10-lb1-amplitude`, `physik-klasse-10:ph-k10-lb1-frequenz` | LP OS Physik 2025: Kl. 9 HS, LB 5, S. 21 | Gym-Klasse 10. |
| `os-ph-hs-k9-lb5-fadenpendel` | Fadenpendel | `physik-klasse-10:ph-k10-lb1-pendel` | LP OS Physik 2025: Kl. 9 HS, LB 5, S. 21 | T = 2π√(l/g) nur Differenzierung. |
| `os-ph-hs-k9-lb5-schall` | Schall: Eigenschaften, Ausbreitung, Lärmschutz | `physik-klasse-10:ph-k10-lb1-welle` + `physik-erg:ph-erg-schall-hoerbereiche-laerm` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 HS, LB 5, S. 22 | Vorsicht: Master Wellengeschwindigkeit; Schall/Lärmschutz nur teilweise. |

**Wahlbereich 1: Vielfalt der Musikinstrumente** (Wahlbereich, 2 Wochen; LP S. 22)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k9-lbw1-schallerzeugung` | Schallerzeugung, Resonanz, Bau einfacher Musikinstrumente | `physik-erg:ph-erg-schall-schallerzeugung-schallquellen`, `physik-erg:ph-erg-schall-resonanz-erzwungene-schwingung`, `physik-erg:ph-erg-schall-musikinstrumente-bau` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 HS, Wahlbereich 1, S. 22 | Kein Master (Akustik nur Oberstufe, ausgeschlossen). |

**Wahlbereich 2: Wie die Bilder laufen lernten** (Wahlbereich, 2 Wochen; LP S. 22)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k9-lbw2-filmtechnik` | Grundlagen der Filmtechnik | `physik-erg:ph-erg-optik-filmtechnik` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 HS, Wahlbereich 2, S. 22 | Kein Master. |
| `os-ph-hs-k9-lbw2-fernsehtechnik` | Grundlagen der Fernsehtechnik, Elektronenstrahlröhre | `physik-klasse-10:ph-k10-lbw-fernsehen` | LP OS Physik 2025: Kl. 9 HS, Wahlbereich 2, S. 22 |  |
| `os-ph-hs-k9-lbw2-bildschirmtechnik` | Moderne Bildschirmtechnik: Bildpunkte, Auflösung | `physik-klasse-10:ph-k10-lbw-pixel` | LP OS Physik 2025: Kl. 9 HS, Wahlbereich 2, S. 22 |  |

**Wahlbereich 3: Welt der Farben** (Wahlbereich, 2 Wochen; LP S. 22)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-hs-k9-lbw3-totalreflexion` | Totalreflexion | `physik-klasse-10:ph-k10-lb3-totalreflexion` | LP OS Physik 2025: Kl. 9 HS, Wahlbereich 3, S. 22 | Grenzwinkel-Rechnung ggf. über dem Niveau. |
| `os-ph-hs-k9-lbw3-lichtzerlegung` | Lichtzerlegung | `physik-klasse-10:ph-k10-lb3-dispersion`, `physik-klasse-6:ph-k6-lbw-spektrum` | LP OS Physik 2025: Kl. 9 HS, Wahlbereich 3, S. 22 |  |
| `os-ph-hs-k9-lbw3-farbmischung` | Additive und subtraktive Farbmischung | `physik-klasse-6:ph-k6-lbw-farben`, `physik-klasse-6:ph-k6-lbw-filter` | LP OS Physik 2025: Kl. 9 HS, Wahlbereich 3, S. 22 |  |


### Fehlende Inhalte (Platzhalter) Hauptschulbildungsgang

Pack-Themen ohne passenden Master (`sources: []`), 27 Stück. Sie speisen den Folgeplan für neue Aufgaben (nur in `__neu`-Themen).

| Pack-Thema-ID | Titel | LP-Verweis | Anmerkung |
|---|---|---|---|
| `os-ph-hs-k6-lb1-einblick-physik` | Einblick in Physik und Astronomie (Naturgesetze, Teilgebiete) | LP OS Physik 2025: Kl. 6, LB 1, S. 5 | Einführender Wissensinhalt ohne Aufgaben-Master. |
| `os-ph-hs-k6-lb1-hohlspiegel` | Hohlspiegel und Reflektoren | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | Hohlspiegel im Gym-Master nicht vorhanden. |
| `os-ph-hs-k6-lb2-durchschnittsgeschwindigkeit` | Durchschnittsgeschwindigkeit | LP OS Physik 2025: Kl. 6, LB 2, S. 7 | Kein eigener Master. |
| `os-ph-hs-k6-lbw1-sachverhalte` | Physikalische Sachverhalte in Märchen und Geschichten finden und bewerten | LP OS Physik 2025: Kl. 6, Wahlbereich 1, S. 9 | Literaturbezogen; kein Master. |
| `os-ph-hs-k6-lbw1-groessen` | Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten | LP OS Physik 2025: Kl. 6, Wahlbereich 1, S. 9 | Die Master dieser Größen sind im Pflichtteil vergeben. |
| `os-ph-hs-k6-lbw2-grundlagen` | Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten) | LP OS Physik 2025: Kl. 6, Wahlbereich 2, S. 9 | Kein Master. |
| `os-ph-hs-k6-lbw2-nutzen` | Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation | LP OS Physik 2025: Kl. 6, Wahlbereich 2, S. 9 | Kein Master. |
| `os-ph-hs-k6-lbw3-verfahren` | Zeitmessverfahren und Prinzip der Zeitmessung | LP OS Physik 2025: Kl. 6, Wahlbereich 3, S. 9 | Kein Master. |
| `os-ph-hs-k6-lbw3-fehler-historie` | Fehlerbetrachtung und historische Einordnung der Zeitmessung | LP OS Physik 2025: Kl. 6, Wahlbereich 3, S. 9 | Kein Master. |
| `os-ph-hs-k7-lb1-arbeit` | Mechanische Arbeit (Hub-, Verformungsarbeit; Je-desto-Aussagen) | LP OS Physik 2025: Kl. 7 HS, LB 1, S. 11 | Kein Master für mechanische Arbeit. |
| `os-ph-hs-k7-lb1-leistung` | Mechanische Leistung (Zusammenhang Leistung, Arbeit, Zeit) | LP OS Physik 2025: Kl. 7 HS, LB 1, S. 11 | Der generische Gym-Master leistung (P = E/t) wird in LB3 für E = P·t genutzt. |
| `os-ph-hs-k7-lb2-energieerhaltung` | Prinzip der Erhaltung der Energie | LP OS Physik 2025: Kl. 7 HS, LB 2, S. 11 | Kein Sek-I-Master (Energieerhaltung nur Oberstufe, ausgeschlossen). |
| `os-ph-hs-k7-lb3-elektrische-leistung` | Elektrische Leistung P = U·I | LP OS Physik 2025: Kl. 7 HS, LB 3, S. 12 | Kein Master für P = U·I. |
| `os-ph-hs-k7-lbw2-wasser-nutzung` | Nutzung der Wasserenergie: Wasserräder, Wasserturbinen | LP OS Physik 2025: Kl. 7 HS, Wahlbereich 2, S. 13 | Kein Master. |
| `os-ph-hs-k7-lbw3-entstehung` | Entstehung von Blitz und Donner, Entfernung von Gewittern | LP OS Physik 2025: Kl. 7 HS, Wahlbereich 3, S. 13 | Kein Master. |
| `os-ph-hs-k7-lbw3-schutz` | Schutzmaßnahmen: Verhalten bei Gewitter, Blitzableiter | LP OS Physik 2025: Kl. 7 HS, Wahlbereich 3, S. 13 | Kein Master. |
| `os-ph-hs-k8-lb1-kurzschluss-sicherungen` | Kurzschluss und Sicherungen | LP OS Physik 2025: Kl. 8 HS, LB 1, S. 15 | Der K6-Master gefahren ist vergeben; kein K8-Master. |
| `os-ph-hs-k8-lb3-waermekraftmaschinen` | Viertakt-Otto- und Dieselmotor, Umweltverträglichkeit, Wirtschaftlichkeit | LP OS Physik 2025: Kl. 8 HS, LB 3, S. 16 | Kein Master. |
| `os-ph-hs-k8-lbw2-baugruppen` | Aufbau und Funktion ausgewählter Baugruppen, Antriebe im Vergleich | LP OS Physik 2025: Kl. 8 HS, Wahlbereich 2, S. 17 | Kein Master. |
| `os-ph-hs-k8-lbw3-wetterbeobachtung` | Wetterbeobachtung und Wettervorhersage (Messgrößen, einfache Messgeräte) | LP OS Physik 2025: Kl. 8 HS, Wahlbereich 3, S. 17 | Kein Master. |
| `os-ph-hs-k9-lb2-gleichstrommotor` | Gleichstrommotor: Aufbau, Wirkprinzip, Anwendung | LP OS Physik 2025: Kl. 9 HS, LB 2, S. 19 | Kein Master. |
| `os-ph-hs-k9-lb3-halbwertszeit` | Halbwertszeit | LP OS Physik 2025: Kl. 9 HS, LB 3, S. 19 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-hs-k9-lb3-kernphysik-anwendungen` | Künstliche Kernumwandlungen, Forschung und Medizintechnik | LP OS Physik 2025: Kl. 9 HS, LB 3, S. 19 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-hs-k9-lb4-horizontsystem` | Orientierung am Sternenhimmel: Horizont, Zenit, Azimut und Höhe, drehbare Sternkarte | LP OS Physik 2025: Kl. 9 HS, LB 4, S. 20 | Kein Master. |
| `os-ph-hs-k9-lb4-sonne-als-stern` | Sonne als Stern: Sonnenaktivität, Wirkungen auf die Erde | LP OS Physik 2025: Kl. 9 HS, LB 4, S. 20 | Kein Master (HRD ist zu hoch). |
| `os-ph-hs-k9-lbw1-schallerzeugung` | Schallerzeugung, Resonanz, Bau einfacher Musikinstrumente | LP OS Physik 2025: Kl. 9 HS, Wahlbereich 1, S. 22 | Kein Master (Akustik nur Oberstufe, ausgeschlossen). |
| `os-ph-hs-k9-lbw2-filmtechnik` | Grundlagen der Filmtechnik | LP OS Physik 2025: Kl. 9 HS, Wahlbereich 2, S. 22 | Kein Master. |

### Master-Themen Klasse 6-10, die ungenutzt bleiben (HS, 67)

| Master-ID | Titel | Grund |
|---|---|---|
| `physik-klasse-7:ph-k7-lb1-feldlinien` | Feldlinienbilder magnetisch und elektrisch | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb1-magnetfeld`). |
| `physik-klasse-7:ph-k7-lb2-ohm` | Ohmsches Gesetz | Nur im RS-LP (genutzt in `os-ph-rs-k8-lb1-ohmsches-gesetz`). |
| `physik-klasse-7:ph-k7-lb3-wirkungsgrad` | Wirkungsgrad | Nur im RS-LP (genutzt in `os-ph-rs-k7-lb2-wirkungsgrad`). |
| `physik-klasse-7:ph-k7-lbw-schaltungen` | Elektrische Schaltungen | Elektrische Schaltungen/Klingel nicht im OS-LP. |
| `physik-klasse-7:ph-k7-lbw-klingel` | Klingel und Wechselschaltung | Klingel/Wechselschaltung nicht im OS-LP. |
| `physik-klasse-7:ph-k7-lbw-fliegen` | Vom Fliegen | Nur im RS-LP (genutzt in `os-ph-rs-k8-lbw1-flugantrieb`). |
| `physik-klasse-7:ph-k7-lbw-auftrieb-dyn` | Dynamischer Auftrieb | Nur im RS-LP (genutzt in `os-ph-rs-k8-lbw1-dynamischer-auftrieb`). |
| `physik-klasse-8:ph-k8-lb1-fluide` | Mechanik der Flüssigkeiten und Gase | Übersichtsthema, durch Einzelthemen abgedeckt. |
| `physik-klasse-8:ph-k8-lb2-thermisch` | Thermische Energie | Nur im RS-LP (genutzt in `os-ph-rs-k8-lb3-waerme-energie`). |
| `physik-klasse-8:ph-k8-lb2-umwandlungswaerme` | Umwandlungswärme | Nur im RS-LP (genutzt in `os-ph-rs-k8-lb3-umwandlungswaerme`). |
| `physik-klasse-8:ph-k8-lb2-mischen` | Mischungstemperatur | Nur im RS-LP (genutzt in `os-ph-rs-k8-lb3-waermemenge`). |
| `physik-klasse-8:ph-k8-lb2-treibhaus` | Klimaphysik und Treibhauseffekt | Nur im RS-LP (genutzt in `os-ph-rs-k8-lb3-klimaphysik`). |
| `physik-klasse-8:ph-k8-lb3-bauelemente` | Eigenschaften elektrischer Bauelemente | Nur im RS-LP (genutzt in `os-ph-rs-k8-lb1-bauelemente`). |
| `physik-klasse-8:ph-k8-lb3-kennlinie` | U-I-Kennlinie | Nur im RS-LP (genutzt in `os-ph-rs-k8-lb1-ohmsches-gesetz`). |
| `physik-klasse-8:ph-k8-lb3-reihenschaltung` | Widerstände in Reihe | Nur im RS-LP (genutzt in `os-ph-rs-k8-lb1-vorwiderstand`). |
| `physik-klasse-8:ph-k8-lb3-parallelschaltung` | Widerstände parallel | Nicht im OS-LP verlangt (Gym-Vertiefung oder anderer Schwerpunkt). |
| `physik-klasse-8:ph-k8-lb4-frage` | Forschungsfrage und Hypothese | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb4-ziel-bedingungen`). |
| `physik-klasse-8:ph-k8-lb4-experiment` | Selbstständiges Experimentieren | HS hat kein Praktikum. |
| `physik-klasse-8:ph-k8-lb4-variablen` | Unabhängige und abhängige Variable | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb4-ziel-bedingungen`). |
| `physik-klasse-8:ph-k8-lb4-messreihe` | Messreihe auswerten | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb4-messung-auswertung`). |
| `physik-klasse-8:ph-k8-lb4-fehler` | Messunsicherheit | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb4-fehlerbetrachtung`). |
| `physik-klasse-8:ph-k8-lbw-kuehlschrank` | Kühlschrank und Wärmepumpe | Wärmepumpe/Kühlschrank nicht im OS-LP. |
| `physik-klasse-8:ph-k8-lbw-kaeltemaschine` | Wärmefluss und Arbeit | Wärmepumpe/Kühlschrank nicht im OS-LP. |
| `physik-klasse-8:ph-k8-lbw-messen` | Elektrisches Messen nichtelektrischer Größen | Nur im RS-LP (genutzt in `os-ph-rs-k8-lbw2-messprinzipien`). |
| `physik-klasse-8:ph-k8-lbw-sensor` | Sensoren | Nur im RS-LP (genutzt in `os-ph-rs-k8-lbw2-sensoren`). |
| `physik-klasse-9:ph-k9-lb1-transistor` | Transistor (Einblick) | Transistor nicht im OS-LP. |
| `physik-klasse-9:ph-k9-lb1-digital` | Digitale Grundschaltungen | Digitale Grundschaltungen nur als Bemerkung (Grundlage der Digitaltechnik), nicht als Inhalt. |
| `physik-klasse-9:ph-k9-lb2-wirkungsgrad` | Wirkungsgrad von Anlagen | Nur im RS-LP (genutzt in `os-ph-rs-k8-lb3-wirkungsgrad`). |
| `physik-klasse-9:ph-k9-lb2-netz` | Energieverteilung | Energieverteilung nicht im OS-LP als eigener Inhalt. |
| `physik-klasse-9:ph-k9-lb3-newton` | Kraft und Bewegung (Einblick) | Nicht im OS-LP verlangt (Gym-Vertiefung oder anderer Schwerpunkt). |
| `physik-klasse-9:ph-k9-lb4-planung` | Versuch planen | Gym-Praktikum K9; OS hat Praktikum nur RS K10. |
| `physik-klasse-9:ph-k9-lb4-praktikum` | Physikalisches Praktikum | Gym-Praktikum K9; OS hat Praktikum nur RS K10. |
| `physik-klasse-9:ph-k9-lb4-protokoll` | Protokollieren | Gym-Praktikum K9; OS hat Praktikum nur RS K10. |
| `physik-klasse-9:ph-k9-lb4-auswertung` | Auswertung und Fehler | Gym-Praktikum K9; OS hat Praktikum nur RS K10. |
| `physik-klasse-9:ph-k9-lb4-diagramm` | Diagramm aus Messwerten | Gym-Praktikum K9; OS hat Praktikum nur RS K10. |
| `physik-klasse-9:ph-k9-lbw-zentrifugal` | Zentripetalkraft | Zentripetalkraft nicht im OS-LP. |
| `physik-klasse-10:ph-k10-lb1n-newton` | Newton’sche Gesetze – Überblick | Nur im RS-LP (genutzt in `os-ph-rs-k9-lb4-wechselwirkungsgesetz`). |
| `physik-klasse-10:ph-k10-lb1n-fma` | Kraft und Beschleunigung F = m·a | Nur im RS-LP (genutzt in `os-ph-rs-k9-lb4-grundgesetz`). |
| `physik-klasse-10:ph-k10-lb1n-superposition` | Kräftezusammensetzung und schiefe Ebene | Kräftezusammensetzung/schiefe Ebene nicht im OS-LP K9. |
| `physik-klasse-10:ph-k10-lb1-schwingung` | Mechanische Schwingungen und Wellen | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb2-schallwellen`). |
| `physik-klasse-10:ph-k10-lb1-feder` | Federschwinger | Nur im RS-LP (genutzt in `os-ph-rs-k9-lb4-federschwinger`). |
| `physik-klasse-10:ph-k10-lb2-kosmos` | Kosmos, Erde und Mensch | Nicht im OS-LP verlangt (Gym-Vertiefung oder anderer Schwerpunkt). |
| `physik-klasse-10:ph-k10-lb2-jahreszeiten` | Jahreszeiten | Jahreszeiten nicht im OS-LP. |
| `physik-klasse-10:ph-k10-lb2-lichtjahr` | Entfernungen und Lichtjahr | Nur im RS-LP (genutzt in `os-ph-rs-k9-lb3-weltall`). |
| `physik-klasse-10:ph-k10-lb2-hrd` | Hertzsprung-Russell-Diagramm | Nur im RS-LP (genutzt in `os-ph-rs-k9-lb3-sternentwicklung`). |
| `physik-klasse-10:ph-k10-lb3-strahl` | Licht als Strahl | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb3-strahlenmodell`). |
| `physik-klasse-10:ph-k10-lb3-licht` | Licht als Strahl und Welle | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb3-wellencharakter`). |
| `physik-klasse-10:ph-k10-lb3-brechung` | Brechung | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb2-brechungsgesetz`). |
| `physik-klasse-10:ph-k10-lb3-linse` | Sammellinse | Linsen sind OS K6; Master K10 geht darüber hinaus. |
| `physik-klasse-10:ph-k10-lb3-interferenz` | Interferenz (Einblick) | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb3-wellencharakter`). |
| `physik-klasse-10:ph-k10-lb3-beugung` | Beugung am Spalt und Gitter | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb3-wellencharakter`). |
| `physik-klasse-10:ph-k10-lb3-cf` | c = λ·f | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb2-wellengleichung`). |
| `physik-klasse-10:ph-k10-lb3-em-spektrum` | Elektromagnetisches Spektrum | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb3-uv-ir`). |
| `physik-klasse-10:ph-k10-lb4-em` | Elektromagnetische Wellen | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb2-hertzsche-wellen`). |
| `physik-klasse-10:ph-k10-lb4-hertz` | Hertzsche Wellen | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb2-hertzsche-wellen`). |
| `physik-klasse-10:ph-k10-lb4-spektrum` | EM-Spektrum | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb2-em-spektrum`). |
| `physik-klasse-10:ph-k10-lb4-radio` | Radio und Modulation (Einblick) | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb2-funk`). |
| `physik-klasse-10:ph-k10-lb4-antennen` | Sender und Empfänger | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb2-funk`). |
| `physik-klasse-10:ph-k10-lb5-planung` | Versuch planen | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb4-arbeitsschritte`). |
| `physik-klasse-10:ph-k10-lb5-praktikum` | Physikalisches Praktikum | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb4-arbeitsschritte`). |
| `physik-klasse-10:ph-k10-lb5-messung` | Messen und protokollieren | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb4-messung-auswertung`). |
| `physik-klasse-10:ph-k10-lb5-auswertung` | Auswertung | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb4-messung-auswertung`). |
| `physik-klasse-10:ph-k10-lb5-fehler` | Fehlerabschätzung | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb4-fehlerbetrachtung`). |
| `physik-klasse-10:ph-k10-lbw-fernrohr` | Fernrohre | Fernrohre nicht im OS-LP. |
| `physik-klasse-10:ph-k10-lbw-teleskop` | Fernrohrtypen | Fernrohrtypen nicht im OS-LP. |
| `physik-klasse-10:ph-k10-lbw-medien` | Kommunikation mit elektronischen Medien | Nur im RS-LP (genutzt in `os-ph-rs-k10-lb2-funk`). |
| `physik-klasse-10:ph-k10-lbw-digital` | Analog und digital | Analog/digital nicht im OS-LP. |

Nicht zur Oberschule gehörig: Master Jahrgangsstufe 11/12 (GK und LK), nicht mappbar.

### JSON HS

```json
{
  "os-ph-hs-k6": {
    "title": "Klasse 6",
    "areas": [
      {
        "id": "lb1",
        "title": "Licht und seine Eigenschaften",
        "ustd": 18,
        "topics": [
          {
            "id": "os-ph-hs-k6-lb1-einblick-physik",
            "title": "Einblick in Physik und Astronomie (Naturgesetze, Teilgebiete)",
            "keywords": [
              "Physik",
              "Astronomie",
              "Teilgebiete"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-lichtquellen",
            "title": "Lichtquellen, beleuchtete Körper, Lichtverschmutzung",
            "keywords": [
              "Lichtquelle",
              "Lichtverschmutzung"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-ausbreitung",
            "title": "Allseitigkeit, Geradlinigkeit und Lichtdurchlässigkeit",
            "keywords": [
              "Ausbreitung",
              "Strahl",
              "lichtdurchlässig"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-lichtgeschwindigkeit",
            "title": "Lichtgeschwindigkeit (Zeit Sonne - Erde)",
            "keywords": [
              "Lichtgeschwindigkeit",
              "Lichtjahr"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-schatten",
            "title": "Schatten, Kern- und Halbschatten",
            "keywords": [
              "Schatten",
              "Kernschatten",
              "Halbschatten"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-reflexion",
            "title": "Reflexionsgesetz am ebenen Spiegel",
            "keywords": [
              "Reflexion",
              "Spiegel"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-strahlenverlauf",
            "title": "Zeichnen von Strahlenverläufen",
            "keywords": [
              "Strahl",
              "Zeichnen"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-hohlspiegel",
            "title": "Hohlspiegel und Reflektoren",
            "keywords": [
              "Hohlspiegel",
              "Reflektor"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-brechung",
            "title": "Brechungsgesetz: Luft - Glas - Wasser",
            "keywords": [
              "Brechung",
              "Prisma"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-sammellinsen",
            "title": "Sammellinsen: Brennpunkt, Brennweite, Hauptstrahlen",
            "keywords": [
              "Sammellinse",
              "Brennweite"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-optische-geraete",
            "title": "Auge, Lupe und Brille",
            "keywords": [
              "Auge",
              "Lupe",
              "Brille"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-fotoapparat",
            "title": "Fotoapparat und Projektoren",
            "keywords": [
              "Fotoapparat",
              "Projektor"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-sonnensystem",
            "title": "Aufbau des Sonnensystems: Sonne, Erde, Mond, Anordnung der Planeten",
            "keywords": [
              "Sonnensystem",
              "Planeten"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-mondphasen",
            "title": "Mondphasen und Finsternisse",
            "keywords": [
              "Mond",
              "Finsternis"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb1-projekt",
            "title": "Projekt: Periskop, Kaleidoskop, Lochkamera",
            "keywords": [
              "Periskop",
              "Kaleidoskop",
              "Lochkamera"
            ]
          }
        ]
      },
      {
        "id": "lb2",
        "title": "Bewegungen von Körpern, Dichte von Stoffen",
        "ustd": 14,
        "topics": [
          {
            "id": "os-ph-hs-k6-lb2-bewegungsarten",
            "title": "Bewegungen beurteilen: geradlinig, Kreis, Schwingung; gleichförmig/ungleichförmig",
            "keywords": [
              "Bewegungsart",
              "gleichförmig"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb2-geschwindigkeit",
            "title": "Geschwindigkeit v = s/t und Einheiten (m/s, km/h)",
            "keywords": [
              "Geschwindigkeit",
              "Einheit"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb2-weg-zeit-diagramm",
            "title": "Gleichförmige Bewegung: s(t)-Diagramm",
            "keywords": [
              "Weg-Zeit-Diagramm"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb2-durchschnittsgeschwindigkeit",
            "title": "Durchschnittsgeschwindigkeit",
            "keywords": [
              "Durchschnitt",
              "Geschwindigkeit"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb2-volumen",
            "title": "Körper und Stoff, Volumenbestimmung",
            "keywords": [
              "Volumen",
              "Überlaufverfahren"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb2-masse",
            "title": "Masse und Massebestimmung",
            "keywords": [
              "Masse",
              "Waage"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb2-dichte",
            "title": "Dichte ρ = m/V berechnen",
            "keywords": [
              "Dichte",
              "Masse",
              "Volumen"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb2-dichte-stoffe",
            "title": "Dichte von Stoffen vergleichen",
            "keywords": [
              "Dichte",
              "Stoff"
            ]
          }
        ]
      },
      {
        "id": "lb3",
        "title": "Temperatur und der Zustand von Körpern",
        "ustd": 13,
        "topics": [
          {
            "id": "os-ph-hs-k6-lb3-temperaturmessung",
            "title": "Temperaturmessung, Celsiusskala, t(ϑ)-Diagramm",
            "keywords": [
              "Temperatur",
              "Thermometer"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb3-aggregatzustaende",
            "title": "Aggregatzustände und Teilchenvorstellung",
            "keywords": [
              "Aggregatzustand",
              "Teilchenmodell"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb3-zustandsaenderungen",
            "title": "Schmelzen, Erstarren, Verdampfen, Kondensieren, Sieden",
            "keywords": [
              "Schmelzen",
              "Sieden"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb3-verdunsten",
            "title": "Verdunsten (Parfüm, Abhängigkeiten)",
            "keywords": [
              "Verdunsten",
              "Diffusion"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb3-waermeausdehnung",
            "title": "Volumenänderung bei Temperaturänderung",
            "keywords": [
              "Ausdehnung",
              "Dehnungsfuge"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb3-anomalie",
            "title": "Anomalie des Wassers",
            "keywords": [
              "Anomalie",
              "4 °C"
            ]
          }
        ]
      },
      {
        "id": "lb4",
        "title": "Elektrische Stromkreise",
        "ustd": 5,
        "topics": [
          {
            "id": "os-ph-hs-k6-lb4-bedeutung-gefahren",
            "title": "Wirkungen, Gefahren und Regeln beim Umgang mit Strom",
            "keywords": [
              "Gefahren",
              "Sicherheit"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb4-leiter-isolatoren",
            "title": "Leiter und Isolatoren",
            "keywords": [
              "Leiter",
              "Isolator"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb4-schaltplaene",
            "title": "Bestandteile von Stromkreisen und Schaltpläne",
            "keywords": [
              "Schaltplan",
              "Schaltzeichen"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb4-stromkreisarten",
            "title": "Einfacher, unverzweigter und verzweigter Stromkreis",
            "keywords": [
              "Reihe",
              "Parallel"
            ]
          },
          {
            "id": "os-ph-hs-k6-lb4-und-oder",
            "title": "UND- und ODER-Schaltung (Differenzierung)",
            "keywords": [
              "UND",
              "ODER"
            ]
          }
        ]
      },
      {
        "id": "lbw1",
        "title": "Wahlbereich 1: Märchenhafte Physik",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k6-lbw1-sachverhalte",
            "title": "Physikalische Sachverhalte in Märchen und Geschichten finden und bewerten",
            "keywords": [
              "Märchen",
              "Realitätsbezug"
            ]
          },
          {
            "id": "os-ph-hs-k6-lbw1-groessen",
            "title": "Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten",
            "keywords": [
              "Größen",
              "Märchen"
            ]
          }
        ]
      },
      {
        "id": "lbw2",
        "title": "Wahlbereich 2: Orientierung bei Tag und Nacht",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k6-lbw2-grundlagen",
            "title": "Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten)",
            "keywords": [
              "Orientierung",
              "Sterne"
            ]
          },
          {
            "id": "os-ph-hs-k6-lbw2-nutzen",
            "title": "Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation",
            "keywords": [
              "Kompass",
              "Navigation"
            ]
          }
        ]
      },
      {
        "id": "lbw3",
        "title": "Wahlbereich 3: Die Geschichte der Zeitmessung",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k6-lbw3-verfahren",
            "title": "Zeitmessverfahren und Prinzip der Zeitmessung",
            "keywords": [
              "Zeitmessung",
              "Uhr"
            ]
          },
          {
            "id": "os-ph-hs-k6-lbw3-fehler-historie",
            "title": "Fehlerbetrachtung und historische Einordnung der Zeitmessung",
            "keywords": [
              "Messfehler",
              "Geschichte"
            ]
          }
        ]
      }
    ]
  },
  "os-ph-hs-k7": {
    "title": "Klasse 7",
    "areas": [
      {
        "id": "lb1",
        "title": "Kraft und ihre Wirkungen",
        "ustd": 20,
        "topics": [
          {
            "id": "os-ph-hs-k7-lb1-kraft",
            "title": "Kraft: Form-/Bewegungsänderung, Größenvorstellung, Darstellung durch Pfeile",
            "keywords": [
              "Kraft",
              "Newton"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb1-gewichtskraft-feder",
            "title": "Gewichtskraft und Federkraft, Kraftmessung",
            "keywords": [
              "Gewichtskraft",
              "Feder"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb1-reibung",
            "title": "Reibung: erwünscht, unerwünscht, vergrößern/verkleinern",
            "keywords": [
              "Reibung"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb1-arbeit",
            "title": "Mechanische Arbeit (Hub-, Verformungsarbeit; Je-desto-Aussagen)",
            "keywords": [
              "Arbeit",
              "Kraft",
              "Weg"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb1-leistung",
            "title": "Mechanische Leistung (Zusammenhang Leistung, Arbeit, Zeit)",
            "keywords": [
              "Leistung",
              "Arbeit",
              "Zeit"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb1-kraftumformende-einrichtungen",
            "title": "Kraftumformende Einrichtungen: Hebel, Rollen, geneigte Ebene, Goldene Regel",
            "keywords": [
              "Hebel",
              "Rolle",
              "Goldene Regel"
            ]
          }
        ]
      },
      {
        "id": "lb2",
        "title": "Energie, Umwelt, Mensch",
        "ustd": 8,
        "topics": [
          {
            "id": "os-ph-hs-k7-lb2-energieformen",
            "title": "Energie als Eigenschaft von Körpern, Energieformen",
            "keywords": [
              "Energie",
              "Energieform"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb2-energietraeger",
            "title": "Fossile und regenerative Energieträger",
            "keywords": [
              "fossil",
              "regenerativ"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb2-energieumwandlung",
            "title": "Übertragung und Umwandlung von Energie, einfache Beispiele",
            "keywords": [
              "Energiewandler",
              "Umwandlung"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb2-energieerhaltung",
            "title": "Prinzip der Erhaltung der Energie",
            "keywords": [
              "Energieerhaltung"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb2-kraftwerke",
            "title": "Arten und Prinzip von Kraftwerken",
            "keywords": [
              "Kraftwerk"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb2-rationeller-umgang",
            "title": "Bewusster und rationeller Umgang mit Energie",
            "keywords": [
              "Energie sparen"
            ]
          }
        ]
      },
      {
        "id": "lb3",
        "title": "Elektrische Leitungsvorgänge",
        "ustd": 22,
        "topics": [
          {
            "id": "os-ph-hs-k7-lb3-ladungstrennung",
            "title": "Ladungstrennung durch Reibung, Kraftwirkungen, Ladungsausgleich",
            "keywords": [
              "Ladung",
              "Elektrostatik"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb3-stromstaerke",
            "title": "Elektrische Stromstärke (gerichtete Bewegung von Ladungsträgern)",
            "keywords": [
              "Stromstärke",
              "Ampere"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb3-spannung",
            "title": "Elektrische Spannung, Gleich- und Wechselspannung",
            "keywords": [
              "Spannung",
              "Volt"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb3-messen",
            "title": "Stromstärke- und Spannungsmessung",
            "keywords": [
              "Amperemeter",
              "Voltmeter"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb3-unverzweigter-stromkreis",
            "title": "Unverzweigter Stromkreis: I = I1 = I2, U = U1 + U2",
            "keywords": [
              "Reihe"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb3-verzweigter-stromkreis",
            "title": "Verzweigter Stromkreis: I = I1 + I2, U = U1 = U2",
            "keywords": [
              "Parallel"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb3-elektrische-leistung",
            "title": "Elektrische Leistung P = U·I",
            "keywords": [
              "Leistung",
              "Spannung",
              "Stromstärke"
            ]
          },
          {
            "id": "os-ph-hs-k7-lb3-elektrische-energie",
            "title": "Elektrische Energie E = P·t und Energiekosten (kWh)",
            "keywords": [
              "Energie",
              "Leistung",
              "kWh"
            ]
          }
        ]
      },
      {
        "id": "lbw1",
        "title": "Wahlbereich 1: Kraftübertragung am Fahrrad",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k7-lbw1-kraftuebertragung",
            "title": "Kraftübertragung am Fahrrad: Tretkurbel, Zahnräder, Bremshebel",
            "keywords": [
              "Fahrrad",
              "Hebel",
              "Zahnrad"
            ]
          }
        ]
      },
      {
        "id": "lbw2",
        "title": "Wahlbereich 2: Wasserräder und Windräder gestern und heute",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k7-lbw2-wind-nutzung",
            "title": "Nutzung der Windenergie: Windmühlen, Windkraftanlagen",
            "keywords": [
              "Wind",
              "Windrad"
            ]
          },
          {
            "id": "os-ph-hs-k7-lbw2-wasser-nutzung",
            "title": "Nutzung der Wasserenergie: Wasserräder, Wasserturbinen",
            "keywords": [
              "Wasserrad",
              "Turbine"
            ]
          }
        ]
      },
      {
        "id": "lbw3",
        "title": "Wahlbereich 3: Naturgewalten Blitz und Donner",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k7-lbw3-entstehung",
            "title": "Entstehung von Blitz und Donner, Entfernung von Gewittern",
            "keywords": [
              "Blitz",
              "Donner"
            ]
          },
          {
            "id": "os-ph-hs-k7-lbw3-schutz",
            "title": "Schutzmaßnahmen: Verhalten bei Gewitter, Blitzableiter",
            "keywords": [
              "Blitzableiter",
              "Gewitter"
            ]
          }
        ]
      }
    ]
  },
  "os-ph-hs-k8": {
    "title": "Klasse 8",
    "areas": [
      {
        "id": "lb1",
        "title": "Leitungsvorgänge in Metallen",
        "ustd": 15,
        "topics": [
          {
            "id": "os-ph-hs-k8-lb1-leitungsmodell",
            "title": "Leitungsmodell für Metalle: Metallgitter, freie Elektronen",
            "keywords": [
              "Leitungsmodell",
              "Metall"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb1-widerstand",
            "title": "Elektrischer Widerstand, Temperaturabhängigkeit",
            "keywords": [
              "Widerstand",
              "Ohm"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb1-berechnung",
            "title": "Zusammenhang I, U, R: einfache Berechnungen (Ohm'sches Gesetz als Differenzierung)",
            "keywords": [
              "Ohm",
              "Berechnung"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb1-leiterwiderstand",
            "title": "Widerstand eines Leiters: Länge, Querschnittsfläche, Stoff",
            "keywords": [
              "Länge",
              "Querschnitt",
              "Stoff"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb1-kurzschluss-sicherungen",
            "title": "Kurzschluss und Sicherungen",
            "keywords": [
              "Kurzschluss",
              "Sicherung"
            ]
          }
        ]
      },
      {
        "id": "lb2",
        "title": "Druck und seine Wirkungen",
        "ustd": 10,
        "topics": [
          {
            "id": "os-ph-hs-k8-lb2-auflagedruck",
            "title": "Auflagedruck: Einfluss von Kraft und Fläche",
            "keywords": [
              "Druck",
              "Kraft",
              "Fläche"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb2-gasdruck",
            "title": "Druck eingeschlossener Gase, Kolbendruck",
            "keywords": [
              "Kolbendruck",
              "Gas"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb2-luftdruck",
            "title": "Luftdruck",
            "keywords": [
              "Luftdruck"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb2-schweredruck",
            "title": "Schweredruck in Flüssigkeiten",
            "keywords": [
              "Schweredruck"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb2-druck-fluessigkeiten",
            "title": "Druck eingeschlossener Flüssigkeiten (Differenzierung)",
            "keywords": [
              "Hydraulik",
              "Pascal"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb2-auftrieb",
            "title": "Auftriebskraft: Ursache und Abhängigkeiten",
            "keywords": [
              "Auftrieb",
              "Archimedes"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb2-sinken-schweben",
            "title": "Sinken, Schweben, Steigen",
            "keywords": [
              "Schwimmen",
              "Sinken"
            ]
          }
        ]
      },
      {
        "id": "lb3",
        "title": "Wärme und Wärmekraftmaschinen",
        "ustd": 25,
        "topics": [
          {
            "id": "os-ph-hs-k8-lb3-temperaturskalen",
            "title": "Temperatur und Teilchenbewegung, absolute Temperatur T in K",
            "keywords": [
              "Kelvin",
              "Teilchenbewegung"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb3-waermeuebertragung",
            "title": "Wärme, Wärmequellen und Wärmeübertragung (Leitung, Strömung, Strahlung)",
            "keywords": [
              "Wärme",
              "Wärmeleitung"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb3-waermezufuhr",
            "title": "Wärmezufuhr und Temperaturerhöhung (Q = c·m·ΔT als Differenzierung)",
            "keywords": [
              "Wärmekapazität"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb3-waermedaemmung",
            "title": "Wärmedämmung",
            "keywords": [
              "Dämmung",
              "Dämmstoff"
            ]
          },
          {
            "id": "os-ph-hs-k8-lb3-waermekraftmaschinen",
            "title": "Viertakt-Otto- und Dieselmotor, Umweltverträglichkeit, Wirtschaftlichkeit",
            "keywords": [
              "Ottomotor",
              "Dieselmotor"
            ]
          }
        ]
      },
      {
        "id": "lbw1",
        "title": "Wahlbereich 1: Grundlagen der Ballonfahrt",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k8-lbw1-ballon-auftrieb",
            "title": "Geschichte der Heißluftballons und statischer Auftrieb in der Luft",
            "keywords": [
              "Ballon",
              "Auftrieb"
            ]
          },
          {
            "id": "os-ph-hs-k8-lbw1-heissluftballon",
            "title": "Aufbau und Wirkungsweise eines Heißluftballons",
            "keywords": [
              "Heißluft",
              "Dichte"
            ]
          }
        ]
      },
      {
        "id": "lbw2",
        "title": "Wahlbereich 2: Physik an Kraftfahrzeugen",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k8-lbw2-baugruppen",
            "title": "Aufbau und Funktion ausgewählter Baugruppen, Antriebe im Vergleich",
            "keywords": [
              "Kfz",
              "Antrieb"
            ]
          }
        ]
      },
      {
        "id": "lbw3",
        "title": "Wahlbereich 3: Kleine Wetterkunde",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k8-lbw3-wetterphaenomene",
            "title": "Wetterphänomene und ihre Entstehung",
            "keywords": [
              "Wetter",
              "Klima"
            ]
          },
          {
            "id": "os-ph-hs-k8-lbw3-wetterbeobachtung",
            "title": "Wetterbeobachtung und Wettervorhersage (Messgrößen, einfache Messgeräte)",
            "keywords": [
              "Wetterbeobachtung"
            ]
          }
        ]
      }
    ]
  },
  "os-ph-hs-k9": {
    "title": "Klasse 9",
    "areas": [
      {
        "id": "lb1",
        "title": "Halbleiterbauelemente und ihre Anwendung",
        "ustd": 8,
        "topics": [
          {
            "id": "os-ph-hs-k9-lb1-leitungsmodell-halbleiter",
            "title": "Leitungsmodell für Halbleiter: Aufbau, Elektronen und Löcher",
            "keywords": [
              "Halbleiter",
              "Silizium"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb1-widerstandsaenderung",
            "title": "Widerstandsänderung durch Licht und Temperatur (Fotowiderstand, Heißleiter)",
            "keywords": [
              "Fotowiderstand",
              "Heißleiter"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb1-gleichrichterdiode",
            "title": "Gleichrichterdiode: Sperr- und Durchlassrichtung",
            "keywords": [
              "Diode"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb1-leuchtdiode",
            "title": "Leuchtdiode: Polarität, Umwandlung in Lichtenergie",
            "keywords": [
              "LED"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb1-solarzelle",
            "title": "Solarzelle: Umwandlung von Sonnenenergie in elektrische Energie",
            "keywords": [
              "Solarzelle",
              "Fotovoltaik"
            ]
          }
        ]
      },
      {
        "id": "lb2",
        "title": "Erzeugung und Umformung elektrischer Energie",
        "ustd": 7,
        "topics": [
          {
            "id": "os-ph-hs-k9-lb2-magnetische-wirkung",
            "title": "Magnetische Wirkung des Stromes, Elektromagnet",
            "keywords": [
              "Elektromagnet",
              "Magnet"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb2-gleichstrommotor",
            "title": "Gleichstrommotor: Aufbau, Wirkprinzip, Anwendung",
            "keywords": [
              "Motor"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb2-induktion",
            "title": "Elektromagnetische Induktion, Induktionsvorgang",
            "keywords": [
              "Induktion",
              "Faraday"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb2-wechselstromgenerator",
            "title": "Wechselstromgenerator: Aufbau, Wirkprinzip, Anwendung",
            "keywords": [
              "Generator"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb2-transformator",
            "title": "Transformator: Aufbau, Wirkprinzip, Anwendung",
            "keywords": [
              "Transformator"
            ]
          }
        ]
      },
      {
        "id": "lb3",
        "title": "Kernumwandlungen - Nutzen und Gefahren",
        "ustd": 7,
        "topics": [
          {
            "id": "os-ph-hs-k9-lb3-radioaktivitaet",
            "title": "Natürliche Radioaktivität: Spontanzerfall, Eigenschaften, Wirkungen, Nachweis, Schutz",
            "keywords": [
              "Radioaktivität"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb3-strahlungsarten",
            "title": "Alpha-, Beta-, Gamma-Strahlung (Differenzierung)",
            "keywords": [
              "Strahlung"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb3-halbwertszeit",
            "title": "Halbwertszeit",
            "keywords": [
              "Halbwertszeit"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb3-kernphysik-anwendungen",
            "title": "Künstliche Kernumwandlungen, Forschung und Medizintechnik",
            "keywords": [
              "Medizin",
              "Forschung"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb3-kernreaktor",
            "title": "Energiewirtschaft: Kernreaktor, Vor- und Nachteile",
            "keywords": [
              "Kernreaktor",
              "Kernspaltung"
            ]
          }
        ]
      },
      {
        "id": "lb4",
        "title": "Kosmos, Erde und Mensch",
        "ustd": 14,
        "topics": [
          {
            "id": "os-ph-hs-k9-lb4-weltbilder",
            "title": "Geschichte der Astronomie: Altertum, geo- und heliozentrisches Weltbild",
            "keywords": [
              "Weltbild",
              "Kopernikus"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb4-horizontsystem",
            "title": "Orientierung am Sternenhimmel: Horizont, Zenit, Azimut und Höhe, drehbare Sternkarte",
            "keywords": [
              "Azimut",
              "Sternkarte"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb4-sterne-sternbilder",
            "title": "Sterne und Sternbilder (Beobachtungsaufgabe)",
            "keywords": [
              "Sternbild",
              "Beobachtung"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb4-sonne-als-stern",
            "title": "Sonne als Stern: Sonnenaktivität, Wirkungen auf die Erde",
            "keywords": [
              "Sonne",
              "Sonnenaktivität"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb4-erde-mond",
            "title": "Erde und Mond: Eigenschaften, Finsternisse",
            "keywords": [
              "Mond",
              "Finsternis"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb4-planeten",
            "title": "Planeten, Planetoiden, Kometen, Meteoriten",
            "keywords": [
              "Planeten",
              "Kometen"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb4-kepler",
            "title": "Kepler'sche Gesetze (Gravitation als Differenzierung)",
            "keywords": [
              "Kepler",
              "Gravitation"
            ]
          }
        ]
      },
      {
        "id": "lb5",
        "title": "Bewegungen und ihre Ursachen",
        "ustd": 14,
        "topics": [
          {
            "id": "os-ph-hs-k9-lb5-gleichfoermige-bewegung",
            "title": "Geradlinig gleichförmige Bewegung, v(t)-Diagramm",
            "keywords": [
              "Geschwindigkeit",
              "Diagramm"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb5-kreisbewegung",
            "title": "Gleichförmige Kreisbewegung",
            "keywords": [
              "Kreisbewegung"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb5-beschleunigung",
            "title": "Beschleunigte und verzögerte Bewegungen, Beschleunigung",
            "keywords": [
              "Beschleunigung"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb5-bewegungsdiagramme",
            "title": "v(t)-Diagramm, Momentan- und Durchschnittsgeschwindigkeit",
            "keywords": [
              "Diagramm",
              "Momentangeschwindigkeit"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb5-freier-fall",
            "title": "Freier Fall (nur Bemerkung im LP)",
            "keywords": [
              "Fall"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb5-bremsweg",
            "title": "Zusammenhang von Geschwindigkeit und Bremsweg",
            "keywords": [
              "Bremsweg"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb5-traegheitsgesetz",
            "title": "Trägheitsgesetz",
            "keywords": [
              "Trägheit"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb5-schwingungsgroessen",
            "title": "Mechanische Schwingungen: Amplitude, Periodendauer, Frequenz",
            "keywords": [
              "Amplitude",
              "Frequenz"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb5-fadenpendel",
            "title": "Fadenpendel",
            "keywords": [
              "Pendel"
            ]
          },
          {
            "id": "os-ph-hs-k9-lb5-schall",
            "title": "Schall: Eigenschaften, Ausbreitung, Lärmschutz",
            "keywords": [
              "Schall",
              "Lärmschutz"
            ]
          }
        ]
      },
      {
        "id": "lbw1",
        "title": "Wahlbereich 1: Vielfalt der Musikinstrumente",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k9-lbw1-schallerzeugung",
            "title": "Schallerzeugung, Resonanz, Bau einfacher Musikinstrumente",
            "keywords": [
              "Musikinstrumente",
              "Resonanz"
            ]
          }
        ]
      },
      {
        "id": "lbw2",
        "title": "Wahlbereich 2: Wie die Bilder laufen lernten",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k9-lbw2-filmtechnik",
            "title": "Grundlagen der Filmtechnik",
            "keywords": [
              "Film",
              "Bildwechsel"
            ]
          },
          {
            "id": "os-ph-hs-k9-lbw2-fernsehtechnik",
            "title": "Grundlagen der Fernsehtechnik, Elektronenstrahlröhre",
            "keywords": [
              "Fernsehen",
              "Bildröhre"
            ]
          },
          {
            "id": "os-ph-hs-k9-lbw2-bildschirmtechnik",
            "title": "Moderne Bildschirmtechnik: Bildpunkte, Auflösung",
            "keywords": [
              "Pixel",
              "Bildschirm"
            ]
          }
        ]
      },
      {
        "id": "lbw3",
        "title": "Wahlbereich 3: Welt der Farben",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-hs-k9-lbw3-totalreflexion",
            "title": "Totalreflexion",
            "keywords": [
              "Totalreflexion",
              "Lichtleiter"
            ]
          },
          {
            "id": "os-ph-hs-k9-lbw3-lichtzerlegung",
            "title": "Lichtzerlegung",
            "keywords": [
              "Spektrum",
              "Prisma"
            ]
          },
          {
            "id": "os-ph-hs-k9-lbw3-farbmischung",
            "title": "Additive und subtraktive Farbmischung",
            "keywords": [
              "Farben",
              "Filter"
            ]
          }
        ]
      }
    ]
  }
}
```

```json
{
  "os-ph-hs-k6-lb1-einblick-physik": {
    "sources": [],
    "note": "Einführender Wissensinhalt ohne Aufgaben-Master."
  },
  "os-ph-hs-k6-lb1-lichtquellen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-lichtquellen",
      "physik-klasse-6:ph-k6-lb1-lichtverschmutzung"
    ],
    "note": "LP: historische/heutige Lichtquellen, Lichtverschmutzung (BNE)."
  },
  "os-ph-hs-k6-lb1-ausbreitung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-ausbreitung",
      "physik-klasse-6:ph-k6-lb1-lichtdurchlaessigkeit"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb1-lichtgeschwindigkeit": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-lichtgeschwindigkeit"
    ],
    "note": "Master liegt im Gym-LB2; im OS-LP steht der Inhalt in LB1 (Ausbreitungseigenschaften)."
  },
  "os-ph-hs-k6-lb1-schatten": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-schatten",
      "physik-klasse-6:ph-k6-lb1-kernschatten",
      "physik-klasse-6:ph-k6-lb1-lampenposition"
    ],
    "note": "LP: Kern- und Halbschatten mit SE."
  },
  "os-ph-hs-k6-lb1-reflexion": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-spiegel"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb1-strahlenverlauf": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-lichtstrahl"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb1-hohlspiegel": {
    "sources": [],
    "note": "Hohlspiegel im Gym-Master nicht vorhanden."
  },
  "os-ph-hs-k6-lb1-brechung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-brechung"
    ],
    "note": "Prisma-Anteil geht über den LP hinaus (nur Brechung Luft/Glas/Wasser)."
  },
  "os-ph-hs-k6-lb1-sammellinsen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-sammellinse"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb1-optische-geraete": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-optische-geraete",
      "physik-klasse-6:ph-k6-lbw-auge"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb1-fotoapparat": {
    "sources": [
      "physik-klasse-6:ph-k6-lbw-sehen",
      "physik-klasse-6:ph-k6-lb1-digitalbild"
    ],
    "note": "Digitalbild (Pixel, Sensor) geht über den LP hinaus - mit Vorsicht."
  },
  "os-ph-hs-k6-lb1-sonnensystem": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-sonnensystem"
    ],
    "note": "Gym-Klasse 10; Vorsicht: Niveau prüfen (nur Aufbau/Anordnung). Dasselbe Master-Thema wird in K9 mit allowRepeat wiederholt."
  },
  "os-ph-hs-k6-lb1-mondphasen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-sonne-mond-erde"
    ],
    "note": "LP: Mondphasen mit BA; Finsternisse (Bemerkung)."
  },
  "os-ph-hs-k6-lb1-projekt": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-winkelspiegel",
      "physik-klasse-6:ph-k6-lbw-lochkamera"
    ],
    "note": "LP: Gestalten eines Projektes (Bemerkung nennt Sonnenuhr, Periskop, Kaleidoskop, Lochkamera)."
  },
  "os-ph-hs-k6-lb2-bewegungsarten": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-bewegungsarten"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb2-geschwindigkeit": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-geschwindigkeit",
      "physik-klasse-6:ph-k6-lb2-einheiten"
    ],
    "note": "LP: inhaltliches Lösen, Dreisatz."
  },
  "os-ph-hs-k6-lb2-weg-zeit-diagramm": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-wegzeit"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb2-durchschnittsgeschwindigkeit": {
    "sources": [],
    "note": "Kein eigener Master."
  },
  "os-ph-hs-k6-lb2-volumen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-volumen"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb2-masse": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-masse"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb2-dichte": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-dichte"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb2-dichte-stoffe": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-dichtestoffe"
    ],
    "note": "LP: Dichte von Wasser und anderen Stoffen, Tabellen."
  },
  "os-ph-hs-k6-lb3-temperaturmessung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-thermometer",
      "physik-klasse-6:ph-k6-lb3-messreihe"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb3-aggregatzustaende": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-teilchenmodell",
      "physik-klasse-6:ph-k6-lb3-aggregate"
    ],
    "note": "Teilchenmodell steht im Gym-LB2."
  },
  "os-ph-hs-k6-lb3-zustandsaenderungen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-schmelzen"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb3-verdunsten": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-diffusion"
    ],
    "note": "Vorsicht: Brown'sche Bewegung geht über den LP hinaus."
  },
  "os-ph-hs-k6-lb3-waermeausdehnung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-ausdehnung"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb3-anomalie": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-anomalie"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb4-bedeutung-gefahren": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-gefahren"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb4-leiter-isolatoren": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-leiter"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb4-schaltplaene": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-stromkreis",
      "physik-klasse-6:ph-k6-lb4-symbole"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb4-stromkreisarten": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-reiheparallel"
    ],
    "note": ""
  },
  "os-ph-hs-k6-lb4-und-oder": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-und-oder"
    ],
    "note": "LP: nur Differenzierungshinweis."
  },
  "os-ph-hs-k6-lbw1-sachverhalte": {
    "sources": [],
    "note": "Literaturbezogen; kein Master."
  },
  "os-ph-hs-k6-lbw1-groessen": {
    "sources": [],
    "note": "Die Master dieser Größen sind im Pflichtteil vergeben."
  },
  "os-ph-hs-k6-lbw2-grundlagen": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k6-lbw2-nutzen": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k6-lbw3-verfahren": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k6-lbw3-fehler-historie": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k7-lb1-kraft": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-kraftbegriff",
      "physik-klasse-7:ph-k7-lb1-kraefte"
    ],
    "note": "Vorsicht: Kräfte addieren geht über die Pfeildarstellung hinaus."
  },
  "os-ph-hs-k7-lb1-gewichtskraft-feder": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-gewichtskraft",
      "physik-klasse-7:ph-k7-lb1-feder"
    ],
    "note": "LP: 100 g entsprechen 1 N; Federkraftmesser. F = m·g nur als Faustregel."
  },
  "os-ph-hs-k7-lb1-reibung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-reibung"
    ],
    "note": ""
  },
  "os-ph-hs-k7-lb1-arbeit": {
    "sources": [],
    "note": "Kein Master für mechanische Arbeit."
  },
  "os-ph-hs-k7-lb1-leistung": {
    "sources": [],
    "note": "Der generische Gym-Master leistung (P = E/t) wird in LB3 für E = P·t genutzt."
  },
  "os-ph-hs-k7-lb1-kraftumformende-einrichtungen": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-hebel",
      "physik-klasse-7:ph-k7-lbw-flasche",
      "physik-klasse-7:ph-k7-lbw-kraftwandler"
    ],
    "note": "Zwei Master aus dem Gym-Wahlbereich."
  },
  "os-ph-hs-k7-lb2-energieformen": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-energieformen"
    ],
    "note": ""
  },
  "os-ph-hs-k7-lb2-energietraeger": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-erneuerbar"
    ],
    "note": "Master aus Gym-Klasse 9, Inhalt steht im OS-LP in Kl. 7."
  },
  "os-ph-hs-k7-lb2-energieumwandlung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-energie",
      "physik-klasse-7:ph-k7-lb3-umwandlung"
    ],
    "note": ""
  },
  "os-ph-hs-k7-lb2-energieerhaltung": {
    "sources": [],
    "note": "Kein Sek-I-Master (Energieerhaltung nur Oberstufe, ausgeschlossen)."
  },
  "os-ph-hs-k7-lb2-kraftwerke": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-kraftwerk",
      "physik-klasse-9:ph-k9-lb2-versorgung"
    ],
    "note": ""
  },
  "os-ph-hs-k7-lb2-rationeller-umgang": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-sparen"
    ],
    "note": ""
  },
  "os-ph-hs-k7-lb3-ladungstrennung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-elektrostatik"
    ],
    "note": ""
  },
  "os-ph-hs-k7-lb3-stromstaerke": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-stromstaerke"
    ],
    "note": ""
  },
  "os-ph-hs-k7-lb3-spannung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-spannung"
    ],
    "note": ""
  },
  "os-ph-hs-k7-lb3-messen": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-messen",
      "physik-klasse-7:ph-k7-lb2-strom"
    ],
    "note": ""
  },
  "os-ph-hs-k7-lb3-unverzweigter-stromkreis": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-reihe"
    ],
    "note": "Master enthält ggf. Widerstände in Reihe - Niveau prüfen."
  },
  "os-ph-hs-k7-lb3-verzweigter-stromkreis": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-parallel"
    ],
    "note": ""
  },
  "os-ph-hs-k7-lb3-elektrische-leistung": {
    "sources": [],
    "note": "Kein Master für P = U·I."
  },
  "os-ph-hs-k7-lb3-elektrische-energie": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-leistung"
    ],
    "note": "Master ist generisch (P = E/t, E = P·t); elektrische Beispiele (kWh, Kosten) fehlen - Teilabdeckung."
  },
  "os-ph-hs-k7-lbw1-kraftuebertragung": {
    "sources": [
      "physik-klasse-7:ph-k7-lbw-hebel"
    ],
    "note": "Hebelwirkung deckt Tretkurbel/Bremshebel; Zahnräder fehlen."
  },
  "os-ph-hs-k7-lbw2-wind-nutzung": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-wind-sonne"
    ],
    "note": "Vorsicht: Master umfasst auch Sonne."
  },
  "os-ph-hs-k7-lbw2-wasser-nutzung": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k7-lbw3-entstehung": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k7-lbw3-schutz": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k8-lb1-leitungsmodell": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-leitung"
    ],
    "note": "Vorsicht: Master enthält auch Flüssigkeiten/Gase."
  },
  "os-ph-hs-k8-lb1-widerstand": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-widerstand",
      "physik-klasse-6:ph-k6-lb4-widerstand"
    ],
    "note": "K6-Master (Gym) als einfache Einführungsquelle."
  },
  "os-ph-hs-k8-lb1-berechnung": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-ohmgesetz"
    ],
    "note": "Ohm'sches Gesetz nur Differenzierung - maxDifficulty niedrig halten."
  },
  "os-ph-hs-k8-lb1-leiterwiderstand": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-widerstandgesetz"
    ],
    "note": "LP: nur qualitative Aussagen; R = ρ·l/A nicht verlangen."
  },
  "os-ph-hs-k8-lb1-kurzschluss-sicherungen": {
    "sources": [],
    "note": "Der K6-Master gefahren ist vergeben; kein K8-Master."
  },
  "os-ph-hs-k8-lb2-auflagedruck": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-druck"
    ],
    "note": "p = F/A nur Differenzierung."
  },
  "os-ph-hs-k8-lb2-gasdruck": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-gasdruck"
    ],
    "note": ""
  },
  "os-ph-hs-k8-lb2-luftdruck": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-luftdruck"
    ],
    "note": ""
  },
  "os-ph-hs-k8-lb2-schweredruck": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-schweredruck"
    ],
    "note": ""
  },
  "os-ph-hs-k8-lb2-druck-fluessigkeiten": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-hydraulik"
    ],
    "note": "LP: nur Differenzierungshinweis."
  },
  "os-ph-hs-k8-lb2-auftrieb": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-auftrieb"
    ],
    "note": ""
  },
  "os-ph-hs-k8-lb2-sinken-schweben": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-schwimmen"
    ],
    "note": ""
  },
  "os-ph-hs-k8-lb3-temperaturskalen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-teilchenbewegung",
      "physik-klasse-6:ph-k6-lb3-kelvin"
    ],
    "note": "K6-Master (Gym); Inhalt steht im OS-LP in K8."
  },
  "os-ph-hs-k8-lb3-waermeuebertragung": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-waerme",
      "physik-klasse-8:ph-k8-lb2-leitung"
    ],
    "note": ""
  },
  "os-ph-hs-k8-lb3-waermezufuhr": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-spezwaerme"
    ],
    "note": "Vorsicht: Rechnung nur Differenzierung."
  },
  "os-ph-hs-k8-lb3-waermedaemmung": {
    "sources": [
      "physik-klasse-6:ph-k6-lbw-daemmung",
      "physik-klasse-6:ph-k6-lbw-daemmstoff"
    ],
    "note": ""
  },
  "os-ph-hs-k8-lb3-waermekraftmaschinen": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k8-lbw1-ballon-auftrieb": {
    "sources": [
      "physik-klasse-8:ph-k8-lbw-ballon"
    ],
    "note": ""
  },
  "os-ph-hs-k8-lbw1-heissluftballon": {
    "sources": [
      "physik-klasse-8:ph-k8-lbw-ballondichte"
    ],
    "note": ""
  },
  "os-ph-hs-k8-lbw2-baugruppen": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k8-lbw3-wetterphaenomene": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-klima"
    ],
    "note": "Vorsicht: Master ist Klima (Einblick) - Teilabdeckung."
  },
  "os-ph-hs-k8-lbw3-wetterbeobachtung": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k9-lb1-leitungsmodell-halbleiter": {
    "sources": [
      "physik-klasse-9:ph-k9-lb1-halbleiter"
    ],
    "note": "Vorsicht: Master geht auf Dotierung/pn-Übergang (laut LP nur Differenzierung) - Niveau prüfen."
  },
  "os-ph-hs-k9-lb1-widerstandsaenderung": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-ntc-ptc"
    ],
    "note": "Fotowiderstand fehlt; PTC geht über den LP hinaus."
  },
  "os-ph-hs-k9-lb1-gleichrichterdiode": {
    "sources": [
      "physik-klasse-9:ph-k9-lb1-diode",
      "physik-klasse-9:ph-k9-lb1-elektronik"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lb1-leuchtdiode": {
    "sources": [
      "physik-klasse-9:ph-k9-lb1-led"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lb1-solarzelle": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-solar"
    ],
    "note": "Windrad-Anteil des Masters gehört nicht dazu."
  },
  "os-ph-hs-k9-lb2-magnetische-wirkung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-magnet"
    ],
    "note": "Vorsicht: Master Magnetische Kräfte (K7), Elektromagnet nicht explizit."
  },
  "os-ph-hs-k9-lb2-gleichstrommotor": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k9-lb2-induktion": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-induktion"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lb2-wechselstromgenerator": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-generator"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lb2-transformator": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-transformator"
    ],
    "note": "Hochspannungs-Anteil mit Vorsicht."
  },
  "os-ph-hs-k9-lb3-radioaktivitaet": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-radioaktivitaet"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lb3-strahlungsarten": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-strahlung"
    ],
    "note": "LP: Differenzierung."
  },
  "os-ph-hs-k9-lb3-halbwertszeit": {
    "sources": [],
    "note": "Nur Oberstufen-Master vorhanden (ausgeschlossen)."
  },
  "os-ph-hs-k9-lb3-kernphysik-anwendungen": {
    "sources": [],
    "note": "Nur Oberstufen-Master vorhanden (ausgeschlossen)."
  },
  "os-ph-hs-k9-lb3-kernreaktor": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-kernenergie"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lb4-weltbilder": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-weltbild"
    ],
    "note": "Gym-Klasse 10."
  },
  "os-ph-hs-k9-lb4-horizontsystem": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k9-lb4-sterne-sternbilder": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-beobachtung"
    ],
    "note": "Vorsicht: Master Astronomische Beobachtung - Teilabdeckung."
  },
  "os-ph-hs-k9-lb4-sonne-als-stern": {
    "sources": [],
    "note": "Kein Master (HRD ist zu hoch)."
  },
  "os-ph-hs-k9-lb4-erde-mond": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-mond"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lb4-planeten": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-sonnensystem"
    ],
    "note": "allowRepeat: Wiederholung von Kl. 6, LB 1 (LP-Verweis in Kl. 9 LB 4: \"Kl. 6, LB 1\").",
    "allowRepeat": [
      "physik-klasse-10:ph-k10-lb2-sonnensystem"
    ]
  },
  "os-ph-hs-k9-lb4-kepler": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-kepler",
      "physik-klasse-10:ph-k10-lb2-gravitation"
    ],
    "note": "Gravitationsgesetz nur Differenzierung; Niveau prüfen."
  },
  "os-ph-hs-k9-lb5-gleichfoermige-bewegung": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-gleichfoermig"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lb5-kreisbewegung": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-kurven"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lb5-beschleunigung": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-beschleunigung",
      "physik-klasse-9:ph-k9-lb3-bewegung"
    ],
    "note": "v = a·t nur Differenzierung."
  },
  "os-ph-hs-k9-lb5-bewegungsdiagramme": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-diagramme"
    ],
    "note": "Momentan-/Durchschnittsgeschwindigkeit nur teilweise."
  },
  "os-ph-hs-k9-lb5-freier-fall": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-freiefall"
    ],
    "note": "Vorsicht: im HS-LP nur als Bemerkung genannt; Niveau prüfen."
  },
  "os-ph-hs-k9-lb5-bremsweg": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1n-verkehr"
    ],
    "note": "Gym-Klasse 10."
  },
  "os-ph-hs-k9-lb5-traegheitsgesetz": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1n-traegheit"
    ],
    "note": "Gym-Klasse 10."
  },
  "os-ph-hs-k9-lb5-schwingungsgroessen": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1-amplitude",
      "physik-klasse-10:ph-k10-lb1-frequenz"
    ],
    "note": "Gym-Klasse 10."
  },
  "os-ph-hs-k9-lb5-fadenpendel": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1-pendel"
    ],
    "note": "T = 2π√(l/g) nur Differenzierung."
  },
  "os-ph-hs-k9-lb5-schall": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1-welle"
    ],
    "note": "Vorsicht: Master Wellengeschwindigkeit; Schall/Lärmschutz nur teilweise."
  },
  "os-ph-hs-k9-lbw1-schallerzeugung": {
    "sources": [],
    "note": "Kein Master (Akustik nur Oberstufe, ausgeschlossen)."
  },
  "os-ph-hs-k9-lbw2-filmtechnik": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-hs-k9-lbw2-fernsehtechnik": {
    "sources": [
      "physik-klasse-10:ph-k10-lbw-fernsehen"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lbw2-bildschirmtechnik": {
    "sources": [
      "physik-klasse-10:ph-k10-lbw-pixel"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lbw3-totalreflexion": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-totalreflexion"
    ],
    "note": "Grenzwinkel-Rechnung ggf. über dem Niveau."
  },
  "os-ph-hs-k9-lbw3-lichtzerlegung": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-dispersion",
      "physik-klasse-6:ph-k6-lbw-spektrum"
    ],
    "note": ""
  },
  "os-ph-hs-k9-lbw3-farbmischung": {
    "sources": [
      "physik-klasse-6:ph-k6-lbw-farben",
      "physik-klasse-6:ph-k6-lbw-filter"
    ],
    "note": ""
  }
}
```

## Profil 2: Realschulbildungsgang (oberschule-sachsen-rs-physik)

Regeln: Klassen 6-10 (K6 identisch mit HS). K10 enthält Informationsübertragung, Licht/Farben und Praktikum.

#### Klasse 6 (RS)

**LB 1: Licht und seine Eigenschaften** (18 Ustd.; LP S. 5-6)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k6-lb1-einblick-physik` | Einblick in Physik und Astronomie (Naturgesetze, Teilgebiete) | `physik-erg:ph-erg-wahl-einblick-physik-teilgebiete` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, LB 1, S. 5 | Einführender Wissensinhalt ohne Aufgaben-Master. |
| `os-ph-rs-k6-lb1-lichtquellen` | Lichtquellen, beleuchtete Körper, Lichtverschmutzung | `physik-klasse-6:ph-k6-lb1-lichtquellen`, `physik-klasse-6:ph-k6-lb1-lichtverschmutzung` | LP OS Physik 2025: Kl. 6, LB 1, S. 5 | LP: historische/heutige Lichtquellen, Lichtverschmutzung (BNE). |
| `os-ph-rs-k6-lb1-ausbreitung` | Allseitigkeit, Geradlinigkeit und Lichtdurchlässigkeit | `physik-klasse-6:ph-k6-lb1-ausbreitung`, `physik-klasse-6:ph-k6-lb1-lichtdurchlaessigkeit` | LP OS Physik 2025: Kl. 6, LB 1, S. 5 |  |
| `os-ph-rs-k6-lb1-lichtgeschwindigkeit` | Lichtgeschwindigkeit (Zeit Sonne - Erde) | `physik-klasse-6:ph-k6-lb2-lichtgeschwindigkeit` | LP OS Physik 2025: Kl. 6, LB 1, S. 5 | Master liegt im Gym-LB2; im OS-LP steht der Inhalt in LB1 (Ausbreitungseigenschaften). |
| `os-ph-rs-k6-lb1-schatten` | Schatten, Kern- und Halbschatten | `physik-klasse-6:ph-k6-lb1-schatten`, `physik-klasse-6:ph-k6-lb1-kernschatten`, `physik-klasse-6:ph-k6-lb1-lampenposition` | LP OS Physik 2025: Kl. 6, LB 1, S. 5 | LP: Kern- und Halbschatten mit SE. |
| `os-ph-rs-k6-lb1-reflexion` | Reflexionsgesetz am ebenen Spiegel | `physik-klasse-6:ph-k6-lb1-spiegel` | LP OS Physik 2025: Kl. 6, LB 1, S. 5 |  |
| `os-ph-rs-k6-lb1-strahlenverlauf` | Zeichnen von Strahlenverläufen | `physik-klasse-6:ph-k6-lb1-lichtstrahl` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 |  |
| `os-ph-rs-k6-lb1-hohlspiegel` | Hohlspiegel und Reflektoren | `physik-erg:ph-erg-optik-hohlspiegel-reflektor` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | Hohlspiegel im Gym-Master nicht vorhanden. |
| `os-ph-rs-k6-lb1-brechung` | Brechungsgesetz: Luft - Glas - Wasser | `physik-klasse-6:ph-k6-lb1-brechung` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | Prisma-Anteil geht über den LP hinaus (nur Brechung Luft/Glas/Wasser). |
| `os-ph-rs-k6-lb1-sammellinsen` | Sammellinsen: Brennpunkt, Brennweite, Hauptstrahlen | `physik-klasse-6:ph-k6-lb1-sammellinse` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 |  |
| `os-ph-rs-k6-lb1-optische-geraete` | Auge, Lupe und Brille | `physik-klasse-6:ph-k6-lb1-optische-geraete`, `physik-klasse-6:ph-k6-lbw-auge` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 |  |
| `os-ph-rs-k6-lb1-fotoapparat` | Fotoapparat und Projektoren | `physik-klasse-6:ph-k6-lbw-sehen`, `physik-klasse-6:ph-k6-lb1-digitalbild` + `physik-erg:ph-erg-optik-fotoapparat-aufbau` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | Digitalbild (Pixel, Sensor) geht über den LP hinaus - mit Vorsicht. |
| `os-ph-rs-k6-lb1-sonnensystem` | Aufbau des Sonnensystems: Sonne, Erde, Mond, Anordnung der Planeten | `physik-klasse-10:ph-k10-lb2-sonnensystem` + `physik-erg:ph-erg-optik-sonnensystem-aufbau` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | Gym-Klasse 10; Vorsicht: Niveau prüfen (nur Aufbau/Anordnung). Dasselbe Master-Thema wird in K9 mit allowRepeat wiederholt. |
| `os-ph-rs-k6-lb1-mondphasen` | Mondphasen und Finsternisse | `physik-klasse-6:ph-k6-lb1-sonne-mond-erde` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | LP: Mondphasen mit BA; Finsternisse (Bemerkung). |
| `os-ph-rs-k6-lb1-projekt` | Projekt: Periskop, Kaleidoskop, Lochkamera | `physik-klasse-6:ph-k6-lb1-winkelspiegel`, `physik-klasse-6:ph-k6-lbw-lochkamera` | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | LP: Gestalten eines Projektes (Bemerkung nennt Sonnenuhr, Periskop, Kaleidoskop, Lochkamera). |

**LB 2: Bewegungen von Körpern, Dichte von Stoffen** (14 Ustd.; LP S. 6-7)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k6-lb2-bewegungsarten` | Bewegungen beurteilen: geradlinig, Kreis, Schwingung; gleichförmig/ungleichförmig | `physik-klasse-6:ph-k6-lb2-bewegungsarten` | LP OS Physik 2025: Kl. 6, LB 2, S. 6 |  |
| `os-ph-rs-k6-lb2-geschwindigkeit` | Geschwindigkeit v = s/t und Einheiten (m/s, km/h) | `physik-klasse-6:ph-k6-lb2-geschwindigkeit`, `physik-klasse-6:ph-k6-lb2-einheiten` | LP OS Physik 2025: Kl. 6, LB 2, S. 6-7 | LP: inhaltliches Lösen, Dreisatz. |
| `os-ph-rs-k6-lb2-weg-zeit-diagramm` | Gleichförmige Bewegung: s(t)-Diagramm | `physik-klasse-6:ph-k6-lb2-wegzeit` | LP OS Physik 2025: Kl. 6, LB 2, S. 7 |  |
| `os-ph-rs-k6-lb2-durchschnittsgeschwindigkeit` | Durchschnittsgeschwindigkeit | `physik-erg:ph-erg-mech-durchschnittsgeschwindigkeit` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, LB 2, S. 7 | Kein eigener Master. |
| `os-ph-rs-k6-lb2-volumen` | Körper und Stoff, Volumenbestimmung | `physik-klasse-6:ph-k6-lb2-volumen` | LP OS Physik 2025: Kl. 6, LB 2, S. 7 |  |
| `os-ph-rs-k6-lb2-masse` | Masse und Massebestimmung | `physik-klasse-6:ph-k6-lb2-masse` | LP OS Physik 2025: Kl. 6, LB 2, S. 7 |  |
| `os-ph-rs-k6-lb2-dichte` | Dichte ρ = m/V berechnen | `physik-klasse-6:ph-k6-lb2-dichte` | LP OS Physik 2025: Kl. 6, LB 2, S. 7 |  |
| `os-ph-rs-k6-lb2-dichte-stoffe` | Dichte von Stoffen vergleichen | `physik-klasse-6:ph-k6-lb2-dichtestoffe` | LP OS Physik 2025: Kl. 6, LB 2, S. 7 | LP: Dichte von Wasser und anderen Stoffen, Tabellen. |

**LB 3: Temperatur und der Zustand von Körpern** (13 Ustd.; LP S. 7-8)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k6-lb3-temperaturmessung` | Temperaturmessung, Celsiusskala, t(ϑ)-Diagramm | `physik-klasse-6:ph-k6-lb3-thermometer`, `physik-klasse-6:ph-k6-lb3-messreihe` | LP OS Physik 2025: Kl. 6, LB 3, S. 7 |  |
| `os-ph-rs-k6-lb3-aggregatzustaende` | Aggregatzustände und Teilchenvorstellung | `physik-klasse-6:ph-k6-lb2-teilchenmodell`, `physik-klasse-6:ph-k6-lb3-aggregate` | LP OS Physik 2025: Kl. 6, LB 3, S. 8 | Teilchenmodell steht im Gym-LB2. |
| `os-ph-rs-k6-lb3-zustandsaenderungen` | Schmelzen, Erstarren, Verdampfen, Kondensieren, Sieden | `physik-klasse-6:ph-k6-lb3-schmelzen` | LP OS Physik 2025: Kl. 6, LB 3, S. 8 |  |
| `os-ph-rs-k6-lb3-verdunsten` | Verdunsten (Parfüm, Abhängigkeiten) | `physik-klasse-6:ph-k6-lb2-diffusion` + `physik-erg:ph-erg-waerme-verdunsten-verdampfen-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 6, LB 3, S. 8 | Vorsicht: Brown'sche Bewegung geht über den LP hinaus. |
| `os-ph-rs-k6-lb3-waermeausdehnung` | Volumenänderung bei Temperaturänderung | `physik-klasse-6:ph-k6-lb3-ausdehnung` | LP OS Physik 2025: Kl. 6, LB 3, S. 8 |  |
| `os-ph-rs-k6-lb3-anomalie` | Anomalie des Wassers | `physik-klasse-6:ph-k6-lb3-anomalie` | LP OS Physik 2025: Kl. 6, LB 3, S. 8 |  |

**LB 4: Elektrische Stromkreise** (5 Ustd.; LP S. 8)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k6-lb4-bedeutung-gefahren` | Wirkungen, Gefahren und Regeln beim Umgang mit Strom | `physik-klasse-6:ph-k6-lb4-gefahren` | LP OS Physik 2025: Kl. 6, LB 4, S. 8 |  |
| `os-ph-rs-k6-lb4-leiter-isolatoren` | Leiter und Isolatoren | `physik-klasse-6:ph-k6-lb4-leiter` | LP OS Physik 2025: Kl. 6, LB 4, S. 8 |  |
| `os-ph-rs-k6-lb4-schaltplaene` | Bestandteile von Stromkreisen und Schaltpläne | `physik-klasse-6:ph-k6-lb4-stromkreis`, `physik-klasse-6:ph-k6-lb4-symbole` | LP OS Physik 2025: Kl. 6, LB 4, S. 8 |  |
| `os-ph-rs-k6-lb4-stromkreisarten` | Einfacher, unverzweigter und verzweigter Stromkreis | `physik-klasse-6:ph-k6-lb4-reiheparallel` | LP OS Physik 2025: Kl. 6, LB 4, S. 8 |  |
| `os-ph-rs-k6-lb4-und-oder` | UND- und ODER-Schaltung (Differenzierung) | `physik-klasse-6:ph-k6-lb4-und-oder` | LP OS Physik 2025: Kl. 6, LB 4, S. 8 | LP: nur Differenzierungshinweis. |

**Wahlbereich 1: Märchenhafte Physik** (Wahlbereich, 2 Wochen; LP S. 9)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k6-lbw1-sachverhalte` | Physikalische Sachverhalte in Märchen und Geschichten finden und bewerten | `physik-erg:ph-erg-wahl-maerchen-sachverhalte` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 1, S. 9 | Literaturbezogen; kein Master. |
| `os-ph-rs-k6-lbw1-groessen` | Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten | `physik-erg:ph-erg-wahl-maerchen-groessen` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 1, S. 9 | Die Master dieser Größen sind im Pflichtteil vergeben. |

**Wahlbereich 2: Orientierung bei Tag und Nacht** (Wahlbereich, 2 Wochen; LP S. 9)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k6-lbw2-grundlagen` | Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten) | `physik-erg:ph-erg-optik-orientierung-grundlagen` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 2, S. 9 | Kein Master. |
| `os-ph-rs-k6-lbw2-nutzen` | Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation | `physik-erg:ph-erg-optik-orientierung-kompass-navigation` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 2, S. 9 | Kein Master. |

**Wahlbereich 3: Die Geschichte der Zeitmessung** (Wahlbereich, 2 Wochen; LP S. 9)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k6-lbw3-verfahren` | Zeitmessverfahren und Prinzip der Zeitmessung | `physik-erg:ph-erg-wahl-zeitmessung-verfahren` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 3, S. 9 | Kein Master. |
| `os-ph-rs-k6-lbw3-fehler-historie` | Fehlerbetrachtung und historische Einordnung der Zeitmessung | `physik-erg:ph-erg-wahl-zeitmessung-fehler-historie` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 6, Wahlbereich 3, S. 9 | Kein Master. |


#### Klasse 7 (RS)

**LB 1: Kraft und ihre Wirkungen** (22 Ustd.; LP S. 23-24)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k7-lb1-kraft` | Kraft: Form-/Bewegungsänderung, Darstellung durch Pfeile | `physik-klasse-7:ph-k7-lb1-kraftbegriff`, `physik-klasse-7:ph-k7-lb1-kraefte` | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 23 |  |
| `os-ph-rs-k7-lb1-gewichtskraft` | Gewichtskraft und Zusammenhang zwischen Masse und Gewichtskraft | `physik-klasse-7:ph-k7-lb1-gewichtskraft` | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 23 |  |
| `os-ph-rs-k7-lb1-federkraft` | Federkraft und Kraftmessung (SE) | `physik-klasse-7:ph-k7-lb1-feder` | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 23 |  |
| `os-ph-rs-k7-lb1-reibung` | Wirkungen der Reibung: erwünscht/unerwünscht, vergrößern/verkleinern | `physik-klasse-7:ph-k7-lb1-reibung` | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 23 |  |
| `os-ph-rs-k7-lb1-arbeit` | Mechanische Arbeit W = F·s (Hub-, Verformungsarbeit) | `physik-erg:ph-erg-energie-arbeit-w-fs` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 24 | Kein Master für mechanische Arbeit. |
| `os-ph-rs-k7-lb1-leistung` | Mechanische Leistung P = W/t | `physik-erg:ph-erg-energie-leistung-p-wt` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 24 | Der generische Gym-Master leistung (P = E/t) wird in LB3 für E = P·t genutzt. |
| `os-ph-rs-k7-lb1-hebel` | Kräfte bei Hebeln | `physik-klasse-7:ph-k7-lb1-hebel` | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 24 |  |
| `os-ph-rs-k7-lb1-rollen` | Kräfte bei Rollen | `physik-klasse-7:ph-k7-lbw-flasche` | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 24 | Master aus dem Gym-Wahlbereich. |
| `os-ph-rs-k7-lb1-goldene-regel` | Goldene Regel der Mechanik, geneigte Ebene, Vergleich der Arbeit | `physik-klasse-7:ph-k7-lbw-kraftwandler` + `physik-erg:ph-erg-mech-goldene-regel-kraftwandler` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 24 | Vorsicht: Master Kraftwandler früher und heute - Teilabdeckung. |

**LB 2: Energie, Umwelt, Mensch** (8 Ustd.; LP S. 24)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k7-lb2-energieformen` | Energie als Eigenschaft von Körpern, Energieformen | `physik-klasse-7:ph-k7-lb3-energieformen` | LP OS Physik 2025: Kl. 7 RS, LB 2, S. 24 |  |
| `os-ph-rs-k7-lb2-energietraeger` | Fossile und regenerative Energieträger | `physik-klasse-9:ph-k9-lb2-erneuerbar` | LP OS Physik 2025: Kl. 7 RS, LB 2, S. 24 | Master aus Gym-Klasse 9. |
| `os-ph-rs-k7-lb2-energieumwandlung` | Energieumwandlung und -übertragung | `physik-klasse-7:ph-k7-lb3-energie`, `physik-klasse-7:ph-k7-lb3-umwandlung` | LP OS Physik 2025: Kl. 7 RS, LB 2, S. 24 |  |
| `os-ph-rs-k7-lb2-kraftwerke` | Arten und Prinzipien von Kraftwerken | `physik-klasse-9:ph-k9-lb2-kraftwerk`, `physik-klasse-9:ph-k9-lb2-versorgung` + `physik-erg:ph-erg-energie-kraftwerke-energieumwandlung` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 7 RS, LB 2, S. 24 |  |
| `os-ph-rs-k7-lb2-wirkungsgrad` | Wirkungsgrad | `physik-klasse-7:ph-k7-lb3-wirkungsgrad` | LP OS Physik 2025: Kl. 7 RS, LB 2, S. 24 | Der zweite Wirkungsgrad-Master (K9) wird in K8 LB3 genutzt. |
| `os-ph-rs-k7-lb2-energieerhaltung` | Energieerhaltungssatz | `physik-erg:ph-erg-energie-energieerhaltung-prinzip` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 RS, LB 2, S. 24 | Kein Sek-I-Master (Energieerhaltung nur Oberstufe, ausgeschlossen). |

**LB 3: Elektrische Leitungsvorgänge** (20 Ustd.; LP S. 25)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k7-lb3-ladungstrennung` | Ladungstrennung durch Reibung | `physik-klasse-7:ph-k7-lb1-elektrostatik` | LP OS Physik 2025: Kl. 7 RS, LB 3, S. 25 |  |
| `os-ph-rs-k7-lb3-leitungsmodell` | Elektrisches Leitungsmodell | `physik-klasse-7:ph-k7-lb2-leitung` + `physik-erg:ph-erg-elek-leitungsmodell-metall-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 7 RS, LB 3, S. 25 | Vorsicht: Master enthält auch Flüssigkeiten/Gase. |
| `os-ph-rs-k7-lb3-stromstaerke` | Elektrische Stromstärke und Stromstärkemessung | `physik-klasse-7:ph-k7-lb2-stromstaerke` | LP OS Physik 2025: Kl. 7 RS, LB 3, S. 25 |  |
| `os-ph-rs-k7-lb3-spannung` | Elektrische Spannung, Gleich- und Wechselspannung | `physik-klasse-7:ph-k7-lb2-spannung` | LP OS Physik 2025: Kl. 7 RS, LB 3, S. 25 |  |
| `os-ph-rs-k7-lb3-messen` | Spannungs- und Stromstärkemessung (SE) | `physik-klasse-7:ph-k7-lb2-messen`, `physik-klasse-7:ph-k7-lb2-strom` | LP OS Physik 2025: Kl. 7 RS, LB 3, S. 25 |  |
| `os-ph-rs-k7-lb3-unverzweigter-stromkreis` | Unverzweigter Stromkreis: I = I1 = I2, U = U1 + U2 | `physik-klasse-7:ph-k7-lb2-reihe` + `physik-erg:ph-erg-elek-reihenschaltung-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 7 RS, LB 3, S. 25 | Master enthält ggf. Widerstände in Reihe - Niveau prüfen. |
| `os-ph-rs-k7-lb3-verzweigter-stromkreis` | Verzweigter Stromkreis: I = I1 + I2, U = U1 = U2 | `physik-klasse-7:ph-k7-lb2-parallel` | LP OS Physik 2025: Kl. 7 RS, LB 3, S. 25 |  |
| `os-ph-rs-k7-lb3-elektrische-leistung` | Elektrische Leistung P = U·I | `physik-erg:ph-erg-elek-elektrische-leistung-und-arbeit` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 RS, LB 3, S. 25 | Kein Master für P = U·I. |
| `os-ph-rs-k7-lb3-elektrische-energie` | Elektrische Energie E = P·t, Energiekosten, rationeller Umgang | `physik-klasse-7:ph-k7-lb3-leistung`, `physik-klasse-7:ph-k7-lb3-sparen` | LP OS Physik 2025: Kl. 7 RS, LB 3, S. 25 | Leistung-Master ist generisch (E = P·t); elektrische Beispiele (kWh) fehlen - Teilabdeckung. |

**Wahlbereich 1: Naturgewalten Blitz und Donner** (Wahlbereich, 2 Wochen; LP S. 25)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k7-lbw1-entstehung` | Entstehung von Blitz und Donner, Entfernung von Gewittern | `physik-erg:ph-erg-waerme-blitz-donner-entstehung` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 RS, Wahlbereich 1, S. 25 | Kein Master. |
| `os-ph-rs-k7-lbw1-schutz` | Schutzmaßnahmen: Verhalten bei Gewitter, Blitzableiter | `physik-erg:ph-erg-waerme-blitz-donner-schutz` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 RS, Wahlbereich 1, S. 25 | Kein Master. |

**Wahlbereich 2: Einfache Maschinen** (Wahlbereich, 2 Wochen; LP S. 26)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k7-lbw2-getriebe` | Umwandlung von Drehbewegungen in geradlinige Bewegungen, einfache Getriebe | `physik-erg:ph-erg-mech-getriebe-drehbewegung` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 RS, Wahlbereich 2, S. 26 | Kein Master (Hebel und Flaschenzug sind in LB1 vergeben). |

**Wahlbereich 3: Körper im Gleichgewicht** (Wahlbereich, 2 Wochen; LP S. 26)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k7-lbw3-gleichgewichtsarten` | Gleichgewichtsarten: stabil, labil, indifferent | `physik-erg:ph-erg-mech-gleichgewichtsarten` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 RS, Wahlbereich 3, S. 26 | Kein Master. |
| `os-ph-rs-k7-lbw3-schwerpunkt` | Schwerpunkt regelmäßiger und unregelmäßiger Körper, stabile Konstruktionen | `physik-erg:ph-erg-mech-schwerpunkt` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 7 RS, Wahlbereich 3, S. 26 | Kein Master. |


#### Klasse 8 (RS)

**LB 1: Leitungsvorgänge in Metallen** (15 Ustd.; LP S. 27-28)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k8-lb1-ohmsches-gesetz` | Zusammenhang Stromstärke - Spannung: Ohm'sches Gesetz, I(U)-Diagramm | `physik-klasse-7:ph-k7-lb2-ohm`, `physik-klasse-8:ph-k8-lb3-kennlinie` | LP OS Physik 2025: Kl. 8 RS, LB 1, S. 27 | LP: I(U)-Diagramm von Konstantandraht und Glühlampe. |
| `os-ph-rs-k8-lb1-widerstand` | Elektrischer Widerstand R = U/I, Zusammenhang I, U, R | `physik-klasse-8:ph-k8-lb3-widerstand`, `physik-klasse-6:ph-k6-lb4-widerstand` | LP OS Physik 2025: Kl. 8 RS, LB 1, S. 27 | K6-Master (Gym) als Einführungsquelle. |
| `os-ph-rs-k8-lb1-berechnung` | Berechnung von Widerstand, Spannung und Stromstärke | `physik-klasse-8:ph-k8-lb3-ohmgesetz` | LP OS Physik 2025: Kl. 8 RS, LB 1, S. 28 |  |
| `os-ph-rs-k8-lb1-leiterwiderstand` | Abhängigkeit des Widerstandes von Länge, Querschnittsfläche und Stoff | `physik-klasse-8:ph-k8-lb3-widerstandgesetz` | LP OS Physik 2025: Kl. 8 RS, LB 1, S. 28 | R = ρ·l/A nur Differenzierung. |
| `os-ph-rs-k8-lb1-kurzschluss-sicherungen` | Kurzschluss und Sicherungen | `physik-erg:ph-erg-elek-kurzschluss-sicherungen` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 8 RS, LB 1, S. 28 | Kein K8-Master. |
| `os-ph-rs-k8-lb1-bauelemente` | Festwiderstände und verstellbare Widerstände | `physik-klasse-8:ph-k8-lb3-bauelemente` | LP OS Physik 2025: Kl. 8 RS, LB 1, S. 28 |  |
| `os-ph-rs-k8-lb1-vorwiderstand` | Vorwiderstände mit Berechnung | `physik-klasse-8:ph-k8-lb3-reihenschaltung` | LP OS Physik 2025: Kl. 8 RS, LB 1, S. 28 | Master Widerstände in Reihe passt zur Berechnung des Vorwiderstands. |

**LB 2: Druck und seine Wirkungen** (10 Ustd.; LP S. 28)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k8-lb2-auflagedruck` | Auflagedruck: Kraft, Druck und Fläche | `physik-klasse-8:ph-k8-lb1-druck` | LP OS Physik 2025: Kl. 8 RS, LB 2, S. 28 | p = F/A nur Differenzierung. |
| `os-ph-rs-k8-lb2-gasdruck` | Druck eingeschlossener Gase, Kolbendruck | `physik-klasse-8:ph-k8-lb1-gasdruck` | LP OS Physik 2025: Kl. 8 RS, LB 2, S. 28 |  |
| `os-ph-rs-k8-lb2-hydraulik` | Druck eingeschlossener Flüssigkeiten, hydraulische Anlagen | `physik-klasse-8:ph-k8-lb1-hydraulik` | LP OS Physik 2025: Kl. 8 RS, LB 2, S. 28 |  |
| `os-ph-rs-k8-lb2-schweredruck` | Schweredruck in Flüssigkeiten | `physik-klasse-8:ph-k8-lb1-schweredruck` | LP OS Physik 2025: Kl. 8 RS, LB 2, S. 28 |  |
| `os-ph-rs-k8-lb2-luftdruck` | Schweredruck in Gasen: Luftdruck | `physik-klasse-8:ph-k8-lb1-luftdruck` | LP OS Physik 2025: Kl. 8 RS, LB 2, S. 28 |  |
| `os-ph-rs-k8-lb2-auftrieb` | Gesetz des Archimedes: Auftriebskraft | `physik-klasse-8:ph-k8-lb1-auftrieb` | LP OS Physik 2025: Kl. 8 RS, LB 2, S. 28 |  |
| `os-ph-rs-k8-lb2-sinken-schweben` | Sinken, Schweben, Steigen, Schwimmen | `physik-klasse-8:ph-k8-lb1-schwimmen` | LP OS Physik 2025: Kl. 8 RS, LB 2, S. 28 |  |

**LB 3: Wärme und Wärmekraftmaschinen** (25 Ustd.; LP S. 29-30)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k8-lb3-temperaturskalen` | Temperatur und Teilchenbewegung, absolute Temperatur T in K, ΔT | `physik-klasse-6:ph-k6-lb3-teilchenbewegung`, `physik-klasse-6:ph-k6-lb3-kelvin` | LP OS Physik 2025: Kl. 8 RS, LB 3, S. 29 | K6-Master (Gym); Inhalt steht im OS-LP in K8. |
| `os-ph-rs-k8-lb3-waerme-energie` | Wärme und thermische Energie, Wärmequellen | `physik-klasse-8:ph-k8-lb2-waerme`, `physik-klasse-8:ph-k8-lb2-thermisch` | LP OS Physik 2025: Kl. 8 RS, LB 3, S. 29 |  |
| `os-ph-rs-k8-lb3-waermeuebertragung` | Wärmeübertragung: Leitung, Strömung, Strahlung | `physik-klasse-8:ph-k8-lb2-leitung` | LP OS Physik 2025: Kl. 8 RS, LB 3, S. 29 |  |
| `os-ph-rs-k8-lb3-waermedaemmung` | Wärmedämmung | `physik-klasse-6:ph-k6-lbw-daemmung`, `physik-klasse-6:ph-k6-lbw-daemmstoff` | LP OS Physik 2025: Kl. 8 RS, LB 3, S. 29 |  |
| `os-ph-rs-k8-lb3-waermemenge` | Wärme, Masse, Temperaturdifferenz und Stoff: Q = c·m·ΔT | `physik-klasse-8:ph-k8-lb2-spezwaerme`, `physik-klasse-8:ph-k8-lb2-mischen` | LP OS Physik 2025: Kl. 8 RS, LB 3, S. 29 | Mischungstemperatur als Anwendung der Q-Formel (nicht explizit im LP). |
| `os-ph-rs-k8-lb3-wirkungsgrad` | Wirkungsgrad mit Berechnung | `physik-klasse-9:ph-k9-lb2-wirkungsgrad` | LP OS Physik 2025: Kl. 8 RS, LB 3, S. 29 | Master aus Gym-Klasse 9. |
| `os-ph-rs-k8-lb3-umwandlungswaerme` | Aggregatzustandsänderungen und Umwandlungswärme, ϑ(t)-Diagramm | `physik-klasse-8:ph-k8-lb2-umwandlungswaerme` | LP OS Physik 2025: Kl. 8 RS, LB 3, S. 29 |  |
| `os-ph-rs-k8-lb3-waermekraftmaschinen` | Viertakt-Otto- und Dieselmotor, Energieumwandlungen, Umweltverträglichkeit | `physik-erg:ph-erg-waerme-otto-diesel-viertakt` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 8 RS, LB 3, S. 29 | Kein Master. |
| `os-ph-rs-k8-lb3-klimaphysik` | Klimaphysik: natürlicher und anthropogener Treibhauseffekt | `physik-klasse-8:ph-k8-lb2-treibhaus`, `physik-klasse-8:ph-k8-lb2-klima` | LP OS Physik 2025: Kl. 8 RS, LB 3, S. 29 |  |

**Wahlbereich 1: Physik des Fliegens** (Wahlbereich, 2 Wochen; LP S. 30)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k8-lbw1-flugantrieb` | Antrieb von Flugzeugen, Geschichte der Luftfahrt | `physik-klasse-7:ph-k7-lbw-fliegen` | LP OS Physik 2025: Kl. 8 RS, Wahlbereich 1, S. 30 |  |
| `os-ph-rs-k8-lbw1-dynamischer-auftrieb` | Entstehung des dynamischen Auftriebs | `physik-klasse-7:ph-k7-lbw-auftrieb-dyn` | LP OS Physik 2025: Kl. 8 RS, Wahlbereich 1, S. 30 |  |

**Wahlbereich 2: Elektrisches Messen nichtelektrischer Größen** (Wahlbereich, 2 Wochen; LP S. 30)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k8-lbw2-messprinzipien` | Messprinzipien und ausgewähltes Messverfahren | `physik-klasse-8:ph-k8-lbw-messen` + `physik-erg:ph-erg-wahl-kalibrierung-sensoren` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 8 RS, Wahlbereich 2, S. 30 |  |
| `os-ph-rs-k8-lbw2-sensoren` | Sensoren (Temperatur, Druck, Impulse) | `physik-klasse-8:ph-k8-lbw-sensor` | LP OS Physik 2025: Kl. 8 RS, Wahlbereich 2, S. 30 |  |

**Wahlbereich 3: Physik an Kraftfahrzeugen** (Wahlbereich, 2 Wochen; LP S. 30)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k8-lbw3-kfz-technik` | Arten von Kraftfahrzeugen, Baugruppen und Geschichte | `physik-erg:ph-erg-waerme-kfz-baugruppen-antriebe` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 8 RS, Wahlbereich 3, S. 30 | Kein Master. |


#### Klasse 9 (RS)

**LB 1: Leitungsvorgänge in Halbleitern** (10 Ustd.; LP S. 31-32)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k9-lb1-eigenleitung` | Eigenleitung in Halbleitern: Aufbau, Ladungsträger | `physik-erg:ph-erg-elek-eigenleitung-halbleiter` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 RS, LB 1, S. 31 | Gym-Master halbleiter behandelt Dotierung/pn-Übergang und ist in n-/p-Leitung vergeben. |
| `os-ph-rs-k9-lb1-widerstandsaenderung` | Widerstandsänderung mit SE: Fotowiderstand, Heißleiter | `physik-klasse-8:ph-k8-lb3-ntc-ptc` | LP OS Physik 2025: Kl. 9 RS, LB 1, S. 31 | Fotowiderstand fehlt. |
| `os-ph-rs-k9-lb1-dotierte-halbleiter` | n-Leitung, p-Leitung in dotierten Halbleitern | `physik-klasse-9:ph-k9-lb1-halbleiter` | LP OS Physik 2025: Kl. 9 RS, LB 1, S. 32 |  |
| `os-ph-rs-k9-lb1-halbleiterdiode` | Halbleiterdiode: Aufbau, Sperr- und Durchlassrichtung | `physik-klasse-9:ph-k9-lb1-diode`, `physik-klasse-9:ph-k9-lb1-elektronik` | LP OS Physik 2025: Kl. 9 RS, LB 1, S. 32 |  |
| `os-ph-rs-k9-lb1-leuchtdiode` | Leuchtdiode | `physik-klasse-9:ph-k9-lb1-led` | LP OS Physik 2025: Kl. 9 RS, LB 1, S. 32 |  |
| `os-ph-rs-k9-lb1-fotovoltaik` | Fotovoltaik: Umwandlung von Sonnenenergie in elektrische Energie | `physik-klasse-9:ph-k9-lbw-solar` | LP OS Physik 2025: Kl. 9 RS, LB 1, S. 32 |  |

**LB 2: Kernumwandlungen - Nutzen und Gefahren** (6 Ustd.; LP S. 32)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k9-lb2-radioaktivitaet` | Natürliche Radioaktivität: Eigenschaften, Wirkungen, Nachweis, Schutz | `physik-klasse-9:ph-k9-lbw-radioaktivitaet` + `physik-erg:ph-erg-strahl-natuerliche-radioaktivitaet` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 RS, LB 2, S. 32 |  |
| `os-ph-rs-k9-lb2-strahlungsarten` | Alpha-, Beta-, Gamma-Strahlung | `physik-klasse-9:ph-k9-lbw-strahlung` | LP OS Physik 2025: Kl. 9 RS, LB 2, S. 32 |  |
| `os-ph-rs-k9-lb2-halbwertszeit` | Halbwertszeit und Zerfallsgleichung | `physik-erg:ph-erg-strahl-halbwertszeit`, `physik-erg:ph-erg-strahl-zerfallsgleichungen` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 RS, LB 2, S. 32 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-rs-k9-lb2-kernphysik-anwendungen` | Künstliche Kernumwandlungen, Forschung und Medizintechnik | `physik-erg:ph-erg-strahl-kernumwandlung-anwendungen` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 RS, LB 2, S. 32 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-rs-k9-lb2-kernkraftwerk` | Kernkraftwerk: Aufbau, Wirkungsweise, Vor- und Nachteile | `physik-klasse-9:ph-k9-lb2-kernenergie` | LP OS Physik 2025: Kl. 9 RS, LB 2, S. 32 |  |

**LB 3: Kosmos, Erde und Mensch** (14 Ustd.; LP S. 33)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k9-lb3-weltbilder` | Geschichte der Astronomie: Altertum, geo- und heliozentrisches Weltbild | `physik-klasse-10:ph-k10-lb2-weltbild` | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | Gym-Klasse 10. |
| `os-ph-rs-k9-lb3-horizontsystem` | Orientierung am Sternenhimmel: Horizont, Zenit, Meridian, Azimut und Höhe, drehbare Sternkarte | `physik-erg:ph-erg-optik-horizontsystem-sternkarte` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | Kein Master. |
| `os-ph-rs-k9-lb3-sterne-sternbilder` | Sterne und Sternbilder (Beobachtungsaufgabe) | `physik-klasse-10:ph-k10-lb2-beobachtung` + `physik-erg:ph-erg-optik-sternbilder-beobachtung` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | Vorsicht: Master Astronomische Beobachtung - Teilabdeckung. |
| `os-ph-rs-k9-lb3-sonne-als-stern` | Sonne als Stern: Sonnenaktivität, Wirkungen auf die Erde | `physik-erg:ph-erg-optik-sonne-als-stern` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | Kein Master. |
| `os-ph-rs-k9-lb3-erde-mond` | Erde und Mond: Eigenschaften, Gezeiten, Finsternisse | `physik-klasse-10:ph-k10-lb2-mond` | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | Gezeiten fehlen im Master. |
| `os-ph-rs-k9-lb3-planeten` | Planeten, Planetoiden, Kometen, Meteoriten | `physik-klasse-10:ph-k10-lb2-sonnensystem` | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | allowRepeat: Wiederholung von Kl. 6, LB 1 (LP-Verweis in Kl. 9 LB 3: "Kl. 6, LB 1"). |
| `os-ph-rs-k9-lb3-kepler` | Bewegungen der Planeten: Kepler'sche Gesetze | `physik-klasse-10:ph-k10-lb2-kepler` | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 |  |
| `os-ph-rs-k9-lb3-gravitation` | Gravitationsgesetz | `physik-klasse-10:ph-k10-lb2-gravitation` | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 |  |
| `os-ph-rs-k9-lb3-weltall` | Einteilung des Weltalls, Galaxien, Entfernungen und Lichtjahr | `physik-klasse-10:ph-k10-lb2-lichtjahr` | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | LP-Bemerkung: Einteilung des Weltalls; Galaxien. |
| `os-ph-rs-k9-lb3-sternentwicklung` | Entstehung und Entwicklung von Sternen | `physik-klasse-10:ph-k10-lb2-hrd` + `physik-erg:ph-erg-optik-sternentwicklung-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | Vorsicht: HRD geht über das LP-Niveau (nur Entwicklung von Sternen) hinaus. |
| `os-ph-rs-k9-lb3-weltall-entstehung` | Entstehung des Weltalls, Stellung des Menschen im Weltall | `physik-erg:ph-erg-optik-weltall-entstehung` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | Kein Master. |

**LB 4: Bewegungen und ihre Ursachen** (20 Ustd.; LP S. 34)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k9-lb4-gleichfoermige-bewegung` | Geradlinig gleichförmige Bewegung, Weg-Zeit-Gesetz s = v·t | `physik-klasse-9:ph-k9-lb3-gleichfoermig` | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 |  |
| `os-ph-rs-k9-lb4-bewegungsdiagramme` | s(t)- und v(t)-Diagramme | `physik-klasse-9:ph-k9-lb3-diagramme` | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 |  |
| `os-ph-rs-k9-lb4-kreisbewegung` | Gleichförmige Kreisbewegung | `physik-klasse-9:ph-k9-lbw-kurven` | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 |  |
| `os-ph-rs-k9-lb4-beschleunigung` | Beschleunigung, v = a·t, s = a/2·t² | `physik-klasse-9:ph-k9-lb3-beschleunigung`, `physik-klasse-9:ph-k9-lb3-bewegung` | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 |  |
| `os-ph-rs-k9-lb4-freier-fall` | Freier Fall: Fallbeschleunigung, Gültigkeitsbedingungen | `physik-klasse-9:ph-k9-lb3-freiefall` | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 |  |
| `os-ph-rs-k9-lb4-traegheitsgesetz` | Trägheitsgesetz | `physik-klasse-10:ph-k10-lb1n-traegheit` | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 | Gym-Klasse 10. |
| `os-ph-rs-k9-lb4-wechselwirkungsgesetz` | Wechselwirkungsgesetz | `physik-klasse-10:ph-k10-lb1n-newton` + `physik-erg:ph-erg-mech-wechselwirkung-folgen` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 | Vorsicht: Master ist Überblick über die Newton'schen Gesetze. |
| `os-ph-rs-k9-lb4-grundgesetz` | Newton'sches Grundgesetz F = m·a | `physik-klasse-10:ph-k10-lb1n-fma` | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 | Gym-Klasse 10. |
| `os-ph-rs-k9-lb4-schwingungsgroessen` | Mechanische Schwingungen: Ursachen, Amplitude, Periodendauer, Frequenz | `physik-klasse-10:ph-k10-lb1-amplitude`, `physik-klasse-10:ph-k10-lb1-frequenz` | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 | Gym-Klasse 10. |
| `os-ph-rs-k9-lb4-fadenpendel` | Fadenpendel T = 2π√(l/g), y(t)-Diagramm | `physik-klasse-10:ph-k10-lb1-pendel` | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 |  |
| `os-ph-rs-k9-lb4-federschwinger` | Federschwinger, rücktreibende Kraft | `physik-klasse-10:ph-k10-lb1-feder` | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 | LP-Bemerkung: Trägheit des Schwingers, rücktreibende Kraft. |
| `os-ph-rs-k9-lb4-schwingungsenergie` | Energieumwandlungen bei Schwingungen, gedämpfte/ungedämpfte Schwingungen | `physik-erg:ph-erg-mech-schwingungsenergie` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 | Kein Sek-I-Master (Dämpfung nur Oberstufe, ausgeschlossen). |

**Wahlbereich 1: Utopische Physik** (Wahlbereich, 2 Wochen; LP S. 35)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k9-lbw1-science-fiction` | Physikalische Sachverhalte in Science-Fiction finden und bewerten | `physik-erg:ph-erg-wahl-utopische-physik-science-fiction` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 RS, Wahlbereich 1, S. 35 | Kein Master. |

**Wahlbereich 2: Leitungsvorgänge in Röhren** (Wahlbereich, 2 Wochen; LP S. 35)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k9-lbw2-roehren` | Elektronenstrahlröhre, Bildröhre, Röntgenröhre, gasgefüllte Röhren | `physik-erg:ph-erg-elek-roehren-elektronenstrahl` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 RS, Wahlbereich 2, S. 35 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |

**Wahlbereich 3: Werfen und Springen - zusammengesetzte Bewegungen** (Wahlbereich, 2 Wochen; LP S. 35)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k9-lbw3-wuerfe` | Überlagerung von Bewegungen, senkrechter, waagerechter und schräger Wurf | `physik-erg:ph-erg-mech-wuerfe-ueberlagerung` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 9 RS, Wahlbereich 3, S. 35 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |


#### Klasse 10 (RS)

**LB 1: Erzeugung und Umformung elektrischer Energie** (12 Ustd.; LP S. 36)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k10-lb1-magnetfeld` | Magnetisches Feld: Eigenschaften und Feldlinienmodell | `physik-klasse-7:ph-k7-lb1-magnet`, `physik-klasse-7:ph-k7-lb1-feldlinien` | LP OS Physik 2025: Kl. 10 RS, LB 1, S. 36 | Gym-Klasse 7. |
| `os-ph-rs-k10-lb1-gleichstrommotor` | Gleichstrommotor: Aufbau, Wirkungsweise, Anwendung | `physik-erg:ph-erg-elek-elektromotor-gleichstrom` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 10 RS, LB 1, S. 36 | Kein Master. |
| `os-ph-rs-k10-lb1-induktionsgesetz` | Induktionsgesetz, Abhängigkeit der Induktionsspannung | `physik-klasse-9:ph-k9-lb2-induktion` | LP OS Physik 2025: Kl. 10 RS, LB 1, S. 36 |  |
| `os-ph-rs-k10-lb1-wechselstromgenerator` | Wechselstromgenerator: Aufbau, Wirkungsweise, Anwendung | `physik-klasse-9:ph-k9-lb2-generator` | LP OS Physik 2025: Kl. 10 RS, LB 1, S. 36 |  |
| `os-ph-rs-k10-lb1-transformator` | Transformator: U1/U2 = N1/N2, I1/I2 = N2/N1 | `physik-klasse-9:ph-k9-lb2-transformator` | LP OS Physik 2025: Kl. 10 RS, LB 1, S. 36 |  |

**LB 2: Grundlagen der Informationsübertragung** (12 Ustd.; LP S. 37)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k10-lb2-schallwellen` | Schallwellen: Entstehung, Amplitude, Frequenz, Reflexion, Beugung | `physik-klasse-10:ph-k10-lb1-schwingung` + `physik-erg:ph-erg-schall-schallausbreitung` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 10 RS, LB 2, S. 37 | Vorsicht: Master Schwingungen und Wellen - Teilabdeckung für Schall. |
| `os-ph-rs-k10-lb2-schallgeschwindigkeit` | Berechnungen mit Schallgeschwindigkeit s = v·t | `physik-klasse-10:ph-k10-lb1-welle` + `physik-erg:ph-erg-schall-schallgeschwindigkeit` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 10 RS, LB 2, S. 37 | Vorsicht: Master Wellengeschwindigkeit, nicht explizit Schall. |
| `os-ph-rs-k10-lb2-hertzsche-wellen` | Hertz'sche Wellen: Ausbreitung von elektrischen und magnetischen Feldern | `physik-klasse-10:ph-k10-lb4-hertz`, `physik-klasse-10:ph-k10-lb4-em` | LP OS Physik 2025: Kl. 10 RS, LB 2, S. 37 |  |
| `os-ph-rs-k10-lb2-wellengleichung` | Frequenz, Wellenlänge, Ausbreitungsgeschwindigkeit c = λ·f | `physik-klasse-10:ph-k10-lb3-cf` | LP OS Physik 2025: Kl. 10 RS, LB 2, S. 37 |  |
| `os-ph-rs-k10-lb2-funk` | Funk: Sender, Empfänger, Modulation, Medien | `physik-klasse-10:ph-k10-lb4-antennen`, `physik-klasse-10:ph-k10-lb4-radio`, `physik-klasse-10:ph-k10-lbw-medien` | LP OS Physik 2025: Kl. 10 RS, LB 2, S. 37 |  |
| `os-ph-rs-k10-lb2-em-spektrum` | Einblick in das elektromagnetische Spektrum (Mobilfunk, Wärme-, optische und Röntgenstrahlung) | `physik-klasse-10:ph-k10-lb4-spektrum` | LP OS Physik 2025: Kl. 10 RS, LB 2, S. 37 |  |
| `os-ph-rs-k10-lb2-lichtleiter` | Lichtleiter: Aufbau, Wirkungsweise, Anwendung | `physik-klasse-10:ph-k10-lb3-totalreflexion` | LP OS Physik 2025: Kl. 10 RS, LB 2, S. 37 |  |
| `os-ph-rs-k10-lb2-brechungsgesetz` | Brechungsgesetz sin α/sin β = c1/c2 und Totalreflexion mit SE | `physik-klasse-10:ph-k10-lb3-brechung` | LP OS Physik 2025: Kl. 10 RS, LB 2, S. 37 |  |

**LB 3: Licht und Farben** (8 Ustd.; LP S. 38)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k10-lb3-wellencharakter` | Wellencharakter des Lichtes: Interferenz durch Beugung | `physik-klasse-10:ph-k10-lb3-licht`, `physik-klasse-10:ph-k10-lb3-interferenz`, `physik-klasse-10:ph-k10-lb3-beugung` + `physik-erg:ph-erg-optik-wellencharakter-licht-einfach` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 10 RS, LB 3, S. 38 | Vorsicht: Beugung am Spalt/Gitter ggf. über dem Niveau. |
| `os-ph-rs-k10-lb3-lichtzerlegung` | Zerlegung weißen Lichtes durch Brechung, Wellenlänge und Farbe | `physik-klasse-10:ph-k10-lb3-dispersion`, `physik-klasse-6:ph-k6-lbw-spektrum` | LP OS Physik 2025: Kl. 10 RS, LB 3, S. 38 |  |
| `os-ph-rs-k10-lb3-uv-ir` | Ultraviolettes und infrarotes Licht | `physik-klasse-10:ph-k10-lb3-em-spektrum` | LP OS Physik 2025: Kl. 10 RS, LB 3, S. 38 |  |
| `os-ph-rs-k10-lb3-strahlenmodell` | Grenzen des Strahlenmodells | `physik-klasse-10:ph-k10-lb3-strahl` + `physik-erg:ph-erg-optik-lichtstrahl-strahlenmodell` (gesperrt bis Freigabe, nicht eingemischt) | LP OS Physik 2025: Kl. 10 RS, LB 3, S. 38 | Vorsicht: Master Licht als Strahl - Teilabdeckung. |
| `os-ph-rs-k10-lb3-spektralanalyse` | Spektralanalyse (Emissions- und Absorptionsspektrum) | `physik-erg:ph-erg-optik-spektrum-lichtentstehung` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 10 RS, LB 3, S. 38 | Nur Oberstufen-Master vorhanden (Linienspektren, ausgeschlossen). |
| `os-ph-rs-k10-lb3-regenbogen` | Regenbogen | `physik-erg:ph-erg-optik-regenbogen-naturphaenomene` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 10 RS, LB 3, S. 38 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-rs-k10-lb3-farbmischung` | Additive und subtraktive Farbmischung | `physik-klasse-6:ph-k6-lbw-farben`, `physik-klasse-6:ph-k6-lbw-filter` | LP OS Physik 2025: Kl. 10 RS, LB 3, S. 38 |  |
| `os-ph-rs-k10-lb3-strahlungshaushalt` | Einblick in den Strahlungshaushalt der Erde | `physik-klasse-8:ph-k8-lb2-treibhaus` | LP OS Physik 2025: Kl. 10 RS, LB 3, S. 38 | allowRepeat: LP-Verweis "Kl. 8, LB 3" (Erderwärmung, Klimawandel). |

**LB 4: Praktikum** (8 Ustd.; LP S. 38)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k10-lb4-ziel-bedingungen` | Ziel eines Experiments, experimentelle Bedingungen, Variablen | `physik-klasse-8:ph-k8-lb4-frage`, `physik-klasse-8:ph-k8-lb4-variablen` | LP OS Physik 2025: Kl. 10 RS, LB 4, S. 38 | Gym-Klasse 8. |
| `os-ph-rs-k10-lb4-arbeitsschritte` | Arbeitsschritte beim Experimentieren: planen, durchführen | `physik-klasse-10:ph-k10-lb5-planung`, `physik-klasse-10:ph-k10-lb5-praktikum` | LP OS Physik 2025: Kl. 10 RS, LB 4, S. 38 |  |
| `os-ph-rs-k10-lb4-dichtebestimmung` | SE Dichtebestimmung (feste Körper und Flüssigkeiten) | `physik-erg:ph-erg-wahl-se-dichtebestimmung` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 10 RS, LB 4, S. 38 | Dichte-Master sind in K6 vergeben (Kl. 6 LB 2). |
| `os-ph-rs-k10-lb4-black-box` | Black-Box-Experiment | `physik-erg:ph-erg-wahl-black-box-experiment` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 10 RS, LB 4, S. 38 | Kein Master. |
| `os-ph-rs-k10-lb4-wirkungsgrad-experiment` | SE Wirkungsgrad (elektrisch, thermisch, mechanisch) | `physik-erg:ph-erg-wahl-se-wirkungsgrad` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 10 RS, LB 4, S. 38 | Wirkungsgrad-Master sind in K7/K8 vergeben. |
| `os-ph-rs-k10-lb4-messung-auswertung` | Messen, Protokollieren und Auswerten, digitale Messwerterfassung | `physik-klasse-10:ph-k10-lb5-messung`, `physik-klasse-10:ph-k10-lb5-auswertung`, `physik-klasse-8:ph-k8-lb4-messreihe` | LP OS Physik 2025: Kl. 10 RS, LB 4, S. 38 |  |
| `os-ph-rs-k10-lb4-fehlerbetrachtung` | Fehlerbetrachtung | `physik-klasse-10:ph-k10-lb5-fehler`, `physik-klasse-8:ph-k8-lb4-fehler` | LP OS Physik 2025: Kl. 10 RS, LB 4, S. 38 |  |

**Wahlbereich 1: Moderne Physik** (Wahlbereich, 2 Wochen; LP S. 38)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k10-lbw1-relativitaet` | Relativitätsprinzip und Relativitätstheorie: Relativität der Bewegung, Lichtgeschwindigkeit, Zeit und Länge, Masse - Energie | `physik-erg:ph-erg-wahl-relativitaet-einblick` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 10 RS, Wahlbereich 1, S. 38 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |

**Wahlbereich 2: Reise zu den Sternen** (Wahlbereich, 2 Wochen; LP S. 39)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k10-lbw2-raumfahrt` | Raumfahrt: physikalische Grundlagen, Geschichte, aktuelle Missionen | `physik-erg:ph-erg-optik-raumfahrt` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 10 RS, Wahlbereich 2, S. 39 | Kein Master. |

**Wahlbereich 3: Sinnliche Physik** (Wahlbereich, 2 Wochen; LP S. 39)

| Pack-Thema-ID | Titel | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-ph-rs-k10-lbw3-sinnliche-physik` | Physikalische Phänomene und Paradoxa unter Einbeziehung aller Sinne, Experimentalvortrag | `physik-erg:ph-erg-wahl-sinnliche-physik` (gesperrt bis Freigabe) | LP OS Physik 2025: Kl. 10 RS, Wahlbereich 3, S. 39 | Kein Master. |


### Fehlende Inhalte (Platzhalter) Realschulbildungsgang

Pack-Themen ohne passenden Master (`sources: []`), 40 Stück. Sie speisen den Folgeplan für neue Aufgaben (nur in `__neu`-Themen).

| Pack-Thema-ID | Titel | LP-Verweis | Anmerkung |
|---|---|---|---|
| `os-ph-rs-k6-lb1-einblick-physik` | Einblick in Physik und Astronomie (Naturgesetze, Teilgebiete) | LP OS Physik 2025: Kl. 6, LB 1, S. 5 | Einführender Wissensinhalt ohne Aufgaben-Master. |
| `os-ph-rs-k6-lb1-hohlspiegel` | Hohlspiegel und Reflektoren | LP OS Physik 2025: Kl. 6, LB 1, S. 6 | Hohlspiegel im Gym-Master nicht vorhanden. |
| `os-ph-rs-k6-lb2-durchschnittsgeschwindigkeit` | Durchschnittsgeschwindigkeit | LP OS Physik 2025: Kl. 6, LB 2, S. 7 | Kein eigener Master. |
| `os-ph-rs-k6-lbw1-sachverhalte` | Physikalische Sachverhalte in Märchen und Geschichten finden und bewerten | LP OS Physik 2025: Kl. 6, Wahlbereich 1, S. 9 | Literaturbezogen; kein Master. |
| `os-ph-rs-k6-lbw1-groessen` | Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten | LP OS Physik 2025: Kl. 6, Wahlbereich 1, S. 9 | Die Master dieser Größen sind im Pflichtteil vergeben. |
| `os-ph-rs-k6-lbw2-grundlagen` | Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten) | LP OS Physik 2025: Kl. 6, Wahlbereich 2, S. 9 | Kein Master. |
| `os-ph-rs-k6-lbw2-nutzen` | Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation | LP OS Physik 2025: Kl. 6, Wahlbereich 2, S. 9 | Kein Master. |
| `os-ph-rs-k6-lbw3-verfahren` | Zeitmessverfahren und Prinzip der Zeitmessung | LP OS Physik 2025: Kl. 6, Wahlbereich 3, S. 9 | Kein Master. |
| `os-ph-rs-k6-lbw3-fehler-historie` | Fehlerbetrachtung und historische Einordnung der Zeitmessung | LP OS Physik 2025: Kl. 6, Wahlbereich 3, S. 9 | Kein Master. |
| `os-ph-rs-k7-lb1-arbeit` | Mechanische Arbeit W = F·s (Hub-, Verformungsarbeit) | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 24 | Kein Master für mechanische Arbeit. |
| `os-ph-rs-k7-lb1-leistung` | Mechanische Leistung P = W/t | LP OS Physik 2025: Kl. 7 RS, LB 1, S. 24 | Der generische Gym-Master leistung (P = E/t) wird in LB3 für E = P·t genutzt. |
| `os-ph-rs-k7-lb2-energieerhaltung` | Energieerhaltungssatz | LP OS Physik 2025: Kl. 7 RS, LB 2, S. 24 | Kein Sek-I-Master (Energieerhaltung nur Oberstufe, ausgeschlossen). |
| `os-ph-rs-k7-lb3-elektrische-leistung` | Elektrische Leistung P = U·I | LP OS Physik 2025: Kl. 7 RS, LB 3, S. 25 | Kein Master für P = U·I. |
| `os-ph-rs-k7-lbw1-entstehung` | Entstehung von Blitz und Donner, Entfernung von Gewittern | LP OS Physik 2025: Kl. 7 RS, Wahlbereich 1, S. 25 | Kein Master. |
| `os-ph-rs-k7-lbw1-schutz` | Schutzmaßnahmen: Verhalten bei Gewitter, Blitzableiter | LP OS Physik 2025: Kl. 7 RS, Wahlbereich 1, S. 25 | Kein Master. |
| `os-ph-rs-k7-lbw2-getriebe` | Umwandlung von Drehbewegungen in geradlinige Bewegungen, einfache Getriebe | LP OS Physik 2025: Kl. 7 RS, Wahlbereich 2, S. 26 | Kein Master (Hebel und Flaschenzug sind in LB1 vergeben). |
| `os-ph-rs-k7-lbw3-gleichgewichtsarten` | Gleichgewichtsarten: stabil, labil, indifferent | LP OS Physik 2025: Kl. 7 RS, Wahlbereich 3, S. 26 | Kein Master. |
| `os-ph-rs-k7-lbw3-schwerpunkt` | Schwerpunkt regelmäßiger und unregelmäßiger Körper, stabile Konstruktionen | LP OS Physik 2025: Kl. 7 RS, Wahlbereich 3, S. 26 | Kein Master. |
| `os-ph-rs-k8-lb1-kurzschluss-sicherungen` | Kurzschluss und Sicherungen | LP OS Physik 2025: Kl. 8 RS, LB 1, S. 28 | Kein K8-Master. |
| `os-ph-rs-k8-lb3-waermekraftmaschinen` | Viertakt-Otto- und Dieselmotor, Energieumwandlungen, Umweltverträglichkeit | LP OS Physik 2025: Kl. 8 RS, LB 3, S. 29 | Kein Master. |
| `os-ph-rs-k8-lbw3-kfz-technik` | Arten von Kraftfahrzeugen, Baugruppen und Geschichte | LP OS Physik 2025: Kl. 8 RS, Wahlbereich 3, S. 30 | Kein Master. |
| `os-ph-rs-k9-lb1-eigenleitung` | Eigenleitung in Halbleitern: Aufbau, Ladungsträger | LP OS Physik 2025: Kl. 9 RS, LB 1, S. 31 | Gym-Master halbleiter behandelt Dotierung/pn-Übergang und ist in n-/p-Leitung vergeben. |
| `os-ph-rs-k9-lb2-halbwertszeit` | Halbwertszeit und Zerfallsgleichung | LP OS Physik 2025: Kl. 9 RS, LB 2, S. 32 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-rs-k9-lb2-kernphysik-anwendungen` | Künstliche Kernumwandlungen, Forschung und Medizintechnik | LP OS Physik 2025: Kl. 9 RS, LB 2, S. 32 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-rs-k9-lb3-horizontsystem` | Orientierung am Sternenhimmel: Horizont, Zenit, Meridian, Azimut und Höhe, drehbare Sternkarte | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | Kein Master. |
| `os-ph-rs-k9-lb3-sonne-als-stern` | Sonne als Stern: Sonnenaktivität, Wirkungen auf die Erde | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | Kein Master. |
| `os-ph-rs-k9-lb3-weltall-entstehung` | Entstehung des Weltalls, Stellung des Menschen im Weltall | LP OS Physik 2025: Kl. 9 RS, LB 3, S. 33 | Kein Master. |
| `os-ph-rs-k9-lb4-schwingungsenergie` | Energieumwandlungen bei Schwingungen, gedämpfte/ungedämpfte Schwingungen | LP OS Physik 2025: Kl. 9 RS, LB 4, S. 34 | Kein Sek-I-Master (Dämpfung nur Oberstufe, ausgeschlossen). |
| `os-ph-rs-k9-lbw1-science-fiction` | Physikalische Sachverhalte in Science-Fiction finden und bewerten | LP OS Physik 2025: Kl. 9 RS, Wahlbereich 1, S. 35 | Kein Master. |
| `os-ph-rs-k9-lbw2-roehren` | Elektronenstrahlröhre, Bildröhre, Röntgenröhre, gasgefüllte Röhren | LP OS Physik 2025: Kl. 9 RS, Wahlbereich 2, S. 35 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-rs-k9-lbw3-wuerfe` | Überlagerung von Bewegungen, senkrechter, waagerechter und schräger Wurf | LP OS Physik 2025: Kl. 9 RS, Wahlbereich 3, S. 35 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-rs-k10-lb1-gleichstrommotor` | Gleichstrommotor: Aufbau, Wirkungsweise, Anwendung | LP OS Physik 2025: Kl. 10 RS, LB 1, S. 36 | Kein Master. |
| `os-ph-rs-k10-lb3-spektralanalyse` | Spektralanalyse (Emissions- und Absorptionsspektrum) | LP OS Physik 2025: Kl. 10 RS, LB 3, S. 38 | Nur Oberstufen-Master vorhanden (Linienspektren, ausgeschlossen). |
| `os-ph-rs-k10-lb3-regenbogen` | Regenbogen | LP OS Physik 2025: Kl. 10 RS, LB 3, S. 38 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-rs-k10-lb4-dichtebestimmung` | SE Dichtebestimmung (feste Körper und Flüssigkeiten) | LP OS Physik 2025: Kl. 10 RS, LB 4, S. 38 | Dichte-Master sind in K6 vergeben (Kl. 6 LB 2). |
| `os-ph-rs-k10-lb4-black-box` | Black-Box-Experiment | LP OS Physik 2025: Kl. 10 RS, LB 4, S. 38 | Kein Master. |
| `os-ph-rs-k10-lb4-wirkungsgrad-experiment` | SE Wirkungsgrad (elektrisch, thermisch, mechanisch) | LP OS Physik 2025: Kl. 10 RS, LB 4, S. 38 | Wirkungsgrad-Master sind in K7/K8 vergeben. |
| `os-ph-rs-k10-lbw1-relativitaet` | Relativitätsprinzip und Relativitätstheorie: Relativität der Bewegung, Lichtgeschwindigkeit, Zeit und Länge, Masse - Energie | LP OS Physik 2025: Kl. 10 RS, Wahlbereich 1, S. 38 | Nur Oberstufen-Master vorhanden (ausgeschlossen). |
| `os-ph-rs-k10-lbw2-raumfahrt` | Raumfahrt: physikalische Grundlagen, Geschichte, aktuelle Missionen | LP OS Physik 2025: Kl. 10 RS, Wahlbereich 2, S. 39 | Kein Master. |
| `os-ph-rs-k10-lbw3-sinnliche-physik` | Physikalische Phänomene und Paradoxa unter Einbeziehung aller Sinne, Experimentalvortrag | LP OS Physik 2025: Kl. 10 RS, Wahlbereich 3, S. 39 | Kein Master. |

### Master-Themen Klasse 6-10, die ungenutzt bleiben (RS, 31)

| Master-ID | Titel | Grund |
|---|---|---|
| `physik-klasse-7:ph-k7-lbw-hebel` | Hebelgesetz | Nur im HS-LP (genutzt in `os-ph-hs-k7-lbw1-kraftuebertragung`). |
| `physik-klasse-7:ph-k7-lbw-schaltungen` | Elektrische Schaltungen | Elektrische Schaltungen/Klingel nicht im OS-LP. |
| `physik-klasse-7:ph-k7-lbw-klingel` | Klingel und Wechselschaltung | Klingel/Wechselschaltung nicht im OS-LP. |
| `physik-klasse-8:ph-k8-lb1-fluide` | Mechanik der Flüssigkeiten und Gase | Übersichtsthema, durch Einzelthemen abgedeckt. |
| `physik-klasse-8:ph-k8-lb3-parallelschaltung` | Widerstände parallel | Nicht im OS-LP verlangt (Gym-Vertiefung oder anderer Schwerpunkt). |
| `physik-klasse-8:ph-k8-lb4-experiment` | Selbstständiges Experimentieren | RS-Praktikum (K10 LB4) nutzt bereits andere Master dieses Gym-Praktikums. |
| `physik-klasse-8:ph-k8-lbw-ballon` | Vom Ballonfahren | Nur im HS-LP (genutzt in `os-ph-hs-k8-lbw1-ballon-auftrieb`). |
| `physik-klasse-8:ph-k8-lbw-ballondichte` | Dichte von heißer Luft | Nur im HS-LP (genutzt in `os-ph-hs-k8-lbw1-heissluftballon`). |
| `physik-klasse-8:ph-k8-lbw-kuehlschrank` | Kühlschrank und Wärmepumpe | Wärmepumpe/Kühlschrank nicht im OS-LP. |
| `physik-klasse-8:ph-k8-lbw-kaeltemaschine` | Wärmefluss und Arbeit | Wärmepumpe/Kühlschrank nicht im OS-LP. |
| `physik-klasse-9:ph-k9-lb1-transistor` | Transistor (Einblick) | Transistor nicht im OS-LP. |
| `physik-klasse-9:ph-k9-lb1-digital` | Digitale Grundschaltungen | Digitale Grundschaltungen nur als Bemerkung (Grundlage der Digitaltechnik), nicht als Inhalt. |
| `physik-klasse-9:ph-k9-lb2-netz` | Energieverteilung | Energieverteilung nicht im OS-LP als eigener Inhalt. |
| `physik-klasse-9:ph-k9-lb3-newton` | Kraft und Bewegung (Einblick) | Nicht im OS-LP verlangt (Gym-Vertiefung oder anderer Schwerpunkt). |
| `physik-klasse-9:ph-k9-lb4-planung` | Versuch planen | Gym-Praktikum K9; OS hat Praktikum nur RS K10. |
| `physik-klasse-9:ph-k9-lb4-praktikum` | Physikalisches Praktikum | Gym-Praktikum K9; OS hat Praktikum nur RS K10. |
| `physik-klasse-9:ph-k9-lb4-protokoll` | Protokollieren | Gym-Praktikum K9; OS hat Praktikum nur RS K10. |
| `physik-klasse-9:ph-k9-lb4-auswertung` | Auswertung und Fehler | Gym-Praktikum K9; OS hat Praktikum nur RS K10. |
| `physik-klasse-9:ph-k9-lb4-diagramm` | Diagramm aus Messwerten | Gym-Praktikum K9; OS hat Praktikum nur RS K10. |
| `physik-klasse-9:ph-k9-lbw-wind-sonne` | Energie von Wind und Sonne | Nur im HS-LP (genutzt in `os-ph-hs-k7-lbw2-wind-nutzung`). |
| `physik-klasse-9:ph-k9-lbw-zentrifugal` | Zentripetalkraft | Zentripetalkraft nicht im OS-LP. |
| `physik-klasse-10:ph-k10-lb1n-verkehr` | Bremsen und Sicherheit im Straßenverkehr | Nur im HS-LP (genutzt in `os-ph-hs-k9-lb5-bremsweg`). |
| `physik-klasse-10:ph-k10-lb1n-superposition` | Kräftezusammensetzung und schiefe Ebene | Kräftezusammensetzung/schiefe Ebene nicht im OS-LP K9. |
| `physik-klasse-10:ph-k10-lb2-kosmos` | Kosmos, Erde und Mensch | Nicht im OS-LP verlangt (Gym-Vertiefung oder anderer Schwerpunkt). |
| `physik-klasse-10:ph-k10-lb2-jahreszeiten` | Jahreszeiten | Jahreszeiten nicht im OS-LP. |
| `physik-klasse-10:ph-k10-lb3-linse` | Sammellinse | Linsen sind OS K6; Master K10 geht darüber hinaus. |
| `physik-klasse-10:ph-k10-lbw-fernrohr` | Fernrohre | Fernrohre nicht im OS-LP. |
| `physik-klasse-10:ph-k10-lbw-teleskop` | Fernrohrtypen | Fernrohrtypen nicht im OS-LP. |
| `physik-klasse-10:ph-k10-lbw-digital` | Analog und digital | Analog/digital nicht im OS-LP. |
| `physik-klasse-10:ph-k10-lbw-fernsehen` | Fernsehbildtechnik | Nur im HS-LP (genutzt in `os-ph-hs-k9-lbw2-fernsehtechnik`). |
| `physik-klasse-10:ph-k10-lbw-pixel` | Bildpunkte und Auflösung | Nur im HS-LP (genutzt in `os-ph-hs-k9-lbw2-bildschirmtechnik`). |

Nicht zur Oberschule gehörig: Master Jahrgangsstufe 11/12 (GK und LK), nicht mappbar.

### JSON RS

```json
{
  "os-ph-rs-k6": {
    "title": "Klasse 6",
    "areas": [
      {
        "id": "lb1",
        "title": "Licht und seine Eigenschaften",
        "ustd": 18,
        "topics": [
          {
            "id": "os-ph-rs-k6-lb1-einblick-physik",
            "title": "Einblick in Physik und Astronomie (Naturgesetze, Teilgebiete)",
            "keywords": [
              "Physik",
              "Astronomie",
              "Teilgebiete"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-lichtquellen",
            "title": "Lichtquellen, beleuchtete Körper, Lichtverschmutzung",
            "keywords": [
              "Lichtquelle",
              "Lichtverschmutzung"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-ausbreitung",
            "title": "Allseitigkeit, Geradlinigkeit und Lichtdurchlässigkeit",
            "keywords": [
              "Ausbreitung",
              "Strahl",
              "lichtdurchlässig"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-lichtgeschwindigkeit",
            "title": "Lichtgeschwindigkeit (Zeit Sonne - Erde)",
            "keywords": [
              "Lichtgeschwindigkeit",
              "Lichtjahr"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-schatten",
            "title": "Schatten, Kern- und Halbschatten",
            "keywords": [
              "Schatten",
              "Kernschatten",
              "Halbschatten"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-reflexion",
            "title": "Reflexionsgesetz am ebenen Spiegel",
            "keywords": [
              "Reflexion",
              "Spiegel"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-strahlenverlauf",
            "title": "Zeichnen von Strahlenverläufen",
            "keywords": [
              "Strahl",
              "Zeichnen"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-hohlspiegel",
            "title": "Hohlspiegel und Reflektoren",
            "keywords": [
              "Hohlspiegel",
              "Reflektor"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-brechung",
            "title": "Brechungsgesetz: Luft - Glas - Wasser",
            "keywords": [
              "Brechung",
              "Prisma"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-sammellinsen",
            "title": "Sammellinsen: Brennpunkt, Brennweite, Hauptstrahlen",
            "keywords": [
              "Sammellinse",
              "Brennweite"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-optische-geraete",
            "title": "Auge, Lupe und Brille",
            "keywords": [
              "Auge",
              "Lupe",
              "Brille"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-fotoapparat",
            "title": "Fotoapparat und Projektoren",
            "keywords": [
              "Fotoapparat",
              "Projektor"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-sonnensystem",
            "title": "Aufbau des Sonnensystems: Sonne, Erde, Mond, Anordnung der Planeten",
            "keywords": [
              "Sonnensystem",
              "Planeten"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-mondphasen",
            "title": "Mondphasen und Finsternisse",
            "keywords": [
              "Mond",
              "Finsternis"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb1-projekt",
            "title": "Projekt: Periskop, Kaleidoskop, Lochkamera",
            "keywords": [
              "Periskop",
              "Kaleidoskop",
              "Lochkamera"
            ]
          }
        ]
      },
      {
        "id": "lb2",
        "title": "Bewegungen von Körpern, Dichte von Stoffen",
        "ustd": 14,
        "topics": [
          {
            "id": "os-ph-rs-k6-lb2-bewegungsarten",
            "title": "Bewegungen beurteilen: geradlinig, Kreis, Schwingung; gleichförmig/ungleichförmig",
            "keywords": [
              "Bewegungsart",
              "gleichförmig"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb2-geschwindigkeit",
            "title": "Geschwindigkeit v = s/t und Einheiten (m/s, km/h)",
            "keywords": [
              "Geschwindigkeit",
              "Einheit"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb2-weg-zeit-diagramm",
            "title": "Gleichförmige Bewegung: s(t)-Diagramm",
            "keywords": [
              "Weg-Zeit-Diagramm"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb2-durchschnittsgeschwindigkeit",
            "title": "Durchschnittsgeschwindigkeit",
            "keywords": [
              "Durchschnitt",
              "Geschwindigkeit"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb2-volumen",
            "title": "Körper und Stoff, Volumenbestimmung",
            "keywords": [
              "Volumen",
              "Überlaufverfahren"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb2-masse",
            "title": "Masse und Massebestimmung",
            "keywords": [
              "Masse",
              "Waage"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb2-dichte",
            "title": "Dichte ρ = m/V berechnen",
            "keywords": [
              "Dichte",
              "Masse",
              "Volumen"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb2-dichte-stoffe",
            "title": "Dichte von Stoffen vergleichen",
            "keywords": [
              "Dichte",
              "Stoff"
            ]
          }
        ]
      },
      {
        "id": "lb3",
        "title": "Temperatur und der Zustand von Körpern",
        "ustd": 13,
        "topics": [
          {
            "id": "os-ph-rs-k6-lb3-temperaturmessung",
            "title": "Temperaturmessung, Celsiusskala, t(ϑ)-Diagramm",
            "keywords": [
              "Temperatur",
              "Thermometer"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb3-aggregatzustaende",
            "title": "Aggregatzustände und Teilchenvorstellung",
            "keywords": [
              "Aggregatzustand",
              "Teilchenmodell"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb3-zustandsaenderungen",
            "title": "Schmelzen, Erstarren, Verdampfen, Kondensieren, Sieden",
            "keywords": [
              "Schmelzen",
              "Sieden"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb3-verdunsten",
            "title": "Verdunsten (Parfüm, Abhängigkeiten)",
            "keywords": [
              "Verdunsten",
              "Diffusion"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb3-waermeausdehnung",
            "title": "Volumenänderung bei Temperaturänderung",
            "keywords": [
              "Ausdehnung",
              "Dehnungsfuge"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb3-anomalie",
            "title": "Anomalie des Wassers",
            "keywords": [
              "Anomalie",
              "4 °C"
            ]
          }
        ]
      },
      {
        "id": "lb4",
        "title": "Elektrische Stromkreise",
        "ustd": 5,
        "topics": [
          {
            "id": "os-ph-rs-k6-lb4-bedeutung-gefahren",
            "title": "Wirkungen, Gefahren und Regeln beim Umgang mit Strom",
            "keywords": [
              "Gefahren",
              "Sicherheit"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb4-leiter-isolatoren",
            "title": "Leiter und Isolatoren",
            "keywords": [
              "Leiter",
              "Isolator"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb4-schaltplaene",
            "title": "Bestandteile von Stromkreisen und Schaltpläne",
            "keywords": [
              "Schaltplan",
              "Schaltzeichen"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb4-stromkreisarten",
            "title": "Einfacher, unverzweigter und verzweigter Stromkreis",
            "keywords": [
              "Reihe",
              "Parallel"
            ]
          },
          {
            "id": "os-ph-rs-k6-lb4-und-oder",
            "title": "UND- und ODER-Schaltung (Differenzierung)",
            "keywords": [
              "UND",
              "ODER"
            ]
          }
        ]
      },
      {
        "id": "lbw1",
        "title": "Wahlbereich 1: Märchenhafte Physik",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k6-lbw1-sachverhalte",
            "title": "Physikalische Sachverhalte in Märchen und Geschichten finden und bewerten",
            "keywords": [
              "Märchen",
              "Realitätsbezug"
            ]
          },
          {
            "id": "os-ph-rs-k6-lbw1-groessen",
            "title": "Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten",
            "keywords": [
              "Größen",
              "Märchen"
            ]
          }
        ]
      },
      {
        "id": "lbw2",
        "title": "Wahlbereich 2: Orientierung bei Tag und Nacht",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k6-lbw2-grundlagen",
            "title": "Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten)",
            "keywords": [
              "Orientierung",
              "Sterne"
            ]
          },
          {
            "id": "os-ph-rs-k6-lbw2-nutzen",
            "title": "Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation",
            "keywords": [
              "Kompass",
              "Navigation"
            ]
          }
        ]
      },
      {
        "id": "lbw3",
        "title": "Wahlbereich 3: Die Geschichte der Zeitmessung",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k6-lbw3-verfahren",
            "title": "Zeitmessverfahren und Prinzip der Zeitmessung",
            "keywords": [
              "Zeitmessung",
              "Uhr"
            ]
          },
          {
            "id": "os-ph-rs-k6-lbw3-fehler-historie",
            "title": "Fehlerbetrachtung und historische Einordnung der Zeitmessung",
            "keywords": [
              "Messfehler",
              "Geschichte"
            ]
          }
        ]
      }
    ]
  },
  "os-ph-rs-k7": {
    "title": "Klasse 7",
    "areas": [
      {
        "id": "lb1",
        "title": "Kraft und ihre Wirkungen",
        "ustd": 22,
        "topics": [
          {
            "id": "os-ph-rs-k7-lb1-kraft",
            "title": "Kraft: Form-/Bewegungsänderung, Darstellung durch Pfeile",
            "keywords": [
              "Kraft",
              "Newton"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb1-gewichtskraft",
            "title": "Gewichtskraft und Zusammenhang zwischen Masse und Gewichtskraft",
            "keywords": [
              "Gewichtskraft",
              "Masse"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb1-federkraft",
            "title": "Federkraft und Kraftmessung (SE)",
            "keywords": [
              "Feder",
              "Hooke"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb1-reibung",
            "title": "Wirkungen der Reibung: erwünscht/unerwünscht, vergrößern/verkleinern",
            "keywords": [
              "Reibung"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb1-arbeit",
            "title": "Mechanische Arbeit W = F·s (Hub-, Verformungsarbeit)",
            "keywords": [
              "Arbeit",
              "Kraft",
              "Weg"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb1-leistung",
            "title": "Mechanische Leistung P = W/t",
            "keywords": [
              "Leistung",
              "Arbeit",
              "Zeit"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb1-hebel",
            "title": "Kräfte bei Hebeln",
            "keywords": [
              "Hebel",
              "Hebelgesetz"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb1-rollen",
            "title": "Kräfte bei Rollen",
            "keywords": [
              "Rolle",
              "Flaschenzug"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb1-goldene-regel",
            "title": "Goldene Regel der Mechanik, geneigte Ebene, Vergleich der Arbeit",
            "keywords": [
              "Goldene Regel",
              "geneigte Ebene"
            ]
          }
        ]
      },
      {
        "id": "lb2",
        "title": "Energie, Umwelt, Mensch",
        "ustd": 8,
        "topics": [
          {
            "id": "os-ph-rs-k7-lb2-energieformen",
            "title": "Energie als Eigenschaft von Körpern, Energieformen",
            "keywords": [
              "Energie",
              "Energieform"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb2-energietraeger",
            "title": "Fossile und regenerative Energieträger",
            "keywords": [
              "fossil",
              "regenerativ"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb2-energieumwandlung",
            "title": "Energieumwandlung und -übertragung",
            "keywords": [
              "Energiewandler",
              "Umwandlung"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb2-kraftwerke",
            "title": "Arten und Prinzipien von Kraftwerken",
            "keywords": [
              "Kraftwerk"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb2-wirkungsgrad",
            "title": "Wirkungsgrad",
            "keywords": [
              "Wirkungsgrad"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb2-energieerhaltung",
            "title": "Energieerhaltungssatz",
            "keywords": [
              "Energieerhaltung"
            ]
          }
        ]
      },
      {
        "id": "lb3",
        "title": "Elektrische Leitungsvorgänge",
        "ustd": 20,
        "topics": [
          {
            "id": "os-ph-rs-k7-lb3-ladungstrennung",
            "title": "Ladungstrennung durch Reibung",
            "keywords": [
              "Ladung",
              "Elektrostatik"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb3-leitungsmodell",
            "title": "Elektrisches Leitungsmodell",
            "keywords": [
              "Leitungsmodell",
              "Ionenleitung"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb3-stromstaerke",
            "title": "Elektrische Stromstärke und Stromstärkemessung",
            "keywords": [
              "Stromstärke",
              "Ampere"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb3-spannung",
            "title": "Elektrische Spannung, Gleich- und Wechselspannung",
            "keywords": [
              "Spannung",
              "Volt"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb3-messen",
            "title": "Spannungs- und Stromstärkemessung (SE)",
            "keywords": [
              "Amperemeter",
              "Voltmeter"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb3-unverzweigter-stromkreis",
            "title": "Unverzweigter Stromkreis: I = I1 = I2, U = U1 + U2",
            "keywords": [
              "Reihe"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb3-verzweigter-stromkreis",
            "title": "Verzweigter Stromkreis: I = I1 + I2, U = U1 = U2",
            "keywords": [
              "Parallel"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb3-elektrische-leistung",
            "title": "Elektrische Leistung P = U·I",
            "keywords": [
              "Leistung",
              "Spannung",
              "Stromstärke"
            ]
          },
          {
            "id": "os-ph-rs-k7-lb3-elektrische-energie",
            "title": "Elektrische Energie E = P·t, Energiekosten, rationeller Umgang",
            "keywords": [
              "Energie",
              "kWh",
              "Energiekosten"
            ]
          }
        ]
      },
      {
        "id": "lbw1",
        "title": "Wahlbereich 1: Naturgewalten Blitz und Donner",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k7-lbw1-entstehung",
            "title": "Entstehung von Blitz und Donner, Entfernung von Gewittern",
            "keywords": [
              "Blitz",
              "Donner"
            ]
          },
          {
            "id": "os-ph-rs-k7-lbw1-schutz",
            "title": "Schutzmaßnahmen: Verhalten bei Gewitter, Blitzableiter",
            "keywords": [
              "Blitzableiter",
              "Gewitter"
            ]
          }
        ]
      },
      {
        "id": "lbw2",
        "title": "Wahlbereich 2: Einfache Maschinen",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k7-lbw2-getriebe",
            "title": "Umwandlung von Drehbewegungen in geradlinige Bewegungen, einfache Getriebe",
            "keywords": [
              "Getriebe",
              "Zahnrad"
            ]
          }
        ]
      },
      {
        "id": "lbw3",
        "title": "Wahlbereich 3: Körper im Gleichgewicht",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k7-lbw3-gleichgewichtsarten",
            "title": "Gleichgewichtsarten: stabil, labil, indifferent",
            "keywords": [
              "Gleichgewicht",
              "stabil"
            ]
          },
          {
            "id": "os-ph-rs-k7-lbw3-schwerpunkt",
            "title": "Schwerpunkt regelmäßiger und unregelmäßiger Körper, stabile Konstruktionen",
            "keywords": [
              "Schwerpunkt",
              "Standfestigkeit"
            ]
          }
        ]
      }
    ]
  },
  "os-ph-rs-k8": {
    "title": "Klasse 8",
    "areas": [
      {
        "id": "lb1",
        "title": "Leitungsvorgänge in Metallen",
        "ustd": 15,
        "topics": [
          {
            "id": "os-ph-rs-k8-lb1-ohmsches-gesetz",
            "title": "Zusammenhang Stromstärke - Spannung: Ohm'sches Gesetz, I(U)-Diagramm",
            "keywords": [
              "Ohm",
              "Kennlinie"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb1-widerstand",
            "title": "Elektrischer Widerstand R = U/I, Zusammenhang I, U, R",
            "keywords": [
              "Widerstand"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb1-berechnung",
            "title": "Berechnung von Widerstand, Spannung und Stromstärke",
            "keywords": [
              "Ohm",
              "Berechnung"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb1-leiterwiderstand",
            "title": "Abhängigkeit des Widerstandes von Länge, Querschnittsfläche und Stoff",
            "keywords": [
              "Länge",
              "Querschnitt",
              "Stoff"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb1-kurzschluss-sicherungen",
            "title": "Kurzschluss und Sicherungen",
            "keywords": [
              "Kurzschluss",
              "Sicherung"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb1-bauelemente",
            "title": "Festwiderstände und verstellbare Widerstände",
            "keywords": [
              "Festwiderstand",
              "Bauelemente"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb1-vorwiderstand",
            "title": "Vorwiderstände mit Berechnung",
            "keywords": [
              "Vorwiderstand",
              "Reihe"
            ]
          }
        ]
      },
      {
        "id": "lb2",
        "title": "Druck und seine Wirkungen",
        "ustd": 10,
        "topics": [
          {
            "id": "os-ph-rs-k8-lb2-auflagedruck",
            "title": "Auflagedruck: Kraft, Druck und Fläche",
            "keywords": [
              "Druck",
              "Kraft",
              "Fläche"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb2-gasdruck",
            "title": "Druck eingeschlossener Gase, Kolbendruck",
            "keywords": [
              "Kolbendruck",
              "Gas"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb2-hydraulik",
            "title": "Druck eingeschlossener Flüssigkeiten, hydraulische Anlagen",
            "keywords": [
              "Hydraulik",
              "Pascal"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb2-schweredruck",
            "title": "Schweredruck in Flüssigkeiten",
            "keywords": [
              "Schweredruck"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb2-luftdruck",
            "title": "Schweredruck in Gasen: Luftdruck",
            "keywords": [
              "Luftdruck"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb2-auftrieb",
            "title": "Gesetz des Archimedes: Auftriebskraft",
            "keywords": [
              "Auftrieb",
              "Archimedes"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb2-sinken-schweben",
            "title": "Sinken, Schweben, Steigen, Schwimmen",
            "keywords": [
              "Schwimmen",
              "Sinken"
            ]
          }
        ]
      },
      {
        "id": "lb3",
        "title": "Wärme und Wärmekraftmaschinen",
        "ustd": 25,
        "topics": [
          {
            "id": "os-ph-rs-k8-lb3-temperaturskalen",
            "title": "Temperatur und Teilchenbewegung, absolute Temperatur T in K, ΔT",
            "keywords": [
              "Kelvin",
              "Teilchenbewegung"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb3-waerme-energie",
            "title": "Wärme und thermische Energie, Wärmequellen",
            "keywords": [
              "Wärme",
              "thermische Energie"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb3-waermeuebertragung",
            "title": "Wärmeübertragung: Leitung, Strömung, Strahlung",
            "keywords": [
              "Wärmeleitung",
              "Strömung"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb3-waermedaemmung",
            "title": "Wärmedämmung",
            "keywords": [
              "Dämmung",
              "Dämmstoff"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb3-waermemenge",
            "title": "Wärme, Masse, Temperaturdifferenz und Stoff: Q = c·m·ΔT",
            "keywords": [
              "Wärmekapazität"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb3-wirkungsgrad",
            "title": "Wirkungsgrad mit Berechnung",
            "keywords": [
              "Wirkungsgrad"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb3-umwandlungswaerme",
            "title": "Aggregatzustandsänderungen und Umwandlungswärme, ϑ(t)-Diagramm",
            "keywords": [
              "Umwandlungswärme",
              "Schmelzwärme"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb3-waermekraftmaschinen",
            "title": "Viertakt-Otto- und Dieselmotor, Energieumwandlungen, Umweltverträglichkeit",
            "keywords": [
              "Ottomotor",
              "Dieselmotor"
            ]
          },
          {
            "id": "os-ph-rs-k8-lb3-klimaphysik",
            "title": "Klimaphysik: natürlicher und anthropogener Treibhauseffekt",
            "keywords": [
              "Treibhauseffekt",
              "Klima"
            ]
          }
        ]
      },
      {
        "id": "lbw1",
        "title": "Wahlbereich 1: Physik des Fliegens",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k8-lbw1-flugantrieb",
            "title": "Antrieb von Flugzeugen, Geschichte der Luftfahrt",
            "keywords": [
              "Fliegen",
              "Luftfahrt"
            ]
          },
          {
            "id": "os-ph-rs-k8-lbw1-dynamischer-auftrieb",
            "title": "Entstehung des dynamischen Auftriebs",
            "keywords": [
              "Auftrieb",
              "Tragfläche"
            ]
          }
        ]
      },
      {
        "id": "lbw2",
        "title": "Wahlbereich 2: Elektrisches Messen nichtelektrischer Größen",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k8-lbw2-messprinzipien",
            "title": "Messprinzipien und ausgewähltes Messverfahren",
            "keywords": [
              "Messen",
              "Messprinzip"
            ]
          },
          {
            "id": "os-ph-rs-k8-lbw2-sensoren",
            "title": "Sensoren (Temperatur, Druck, Impulse)",
            "keywords": [
              "Sensor"
            ]
          }
        ]
      },
      {
        "id": "lbw3",
        "title": "Wahlbereich 3: Physik an Kraftfahrzeugen",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k8-lbw3-kfz-technik",
            "title": "Arten von Kraftfahrzeugen, Baugruppen und Geschichte",
            "keywords": [
              "Kfz",
              "Antrieb"
            ]
          }
        ]
      }
    ]
  },
  "os-ph-rs-k9": {
    "title": "Klasse 9",
    "areas": [
      {
        "id": "lb1",
        "title": "Leitungsvorgänge in Halbleitern",
        "ustd": 10,
        "topics": [
          {
            "id": "os-ph-rs-k9-lb1-eigenleitung",
            "title": "Eigenleitung in Halbleitern: Aufbau, Ladungsträger",
            "keywords": [
              "Halbleiter",
              "Eigenleitung"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb1-widerstandsaenderung",
            "title": "Widerstandsänderung mit SE: Fotowiderstand, Heißleiter",
            "keywords": [
              "Fotowiderstand",
              "Heißleiter"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb1-dotierte-halbleiter",
            "title": "n-Leitung, p-Leitung in dotierten Halbleitern",
            "keywords": [
              "Dotierung",
              "pn-Übergang"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb1-halbleiterdiode",
            "title": "Halbleiterdiode: Aufbau, Sperr- und Durchlassrichtung",
            "keywords": [
              "Diode"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb1-leuchtdiode",
            "title": "Leuchtdiode",
            "keywords": [
              "LED"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb1-fotovoltaik",
            "title": "Fotovoltaik: Umwandlung von Sonnenenergie in elektrische Energie",
            "keywords": [
              "Solarzelle",
              "Fotovoltaik"
            ]
          }
        ]
      },
      {
        "id": "lb2",
        "title": "Kernumwandlungen - Nutzen und Gefahren",
        "ustd": 6,
        "topics": [
          {
            "id": "os-ph-rs-k9-lb2-radioaktivitaet",
            "title": "Natürliche Radioaktivität: Eigenschaften, Wirkungen, Nachweis, Schutz",
            "keywords": [
              "Radioaktivität"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb2-strahlungsarten",
            "title": "Alpha-, Beta-, Gamma-Strahlung",
            "keywords": [
              "Strahlung"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb2-halbwertszeit",
            "title": "Halbwertszeit und Zerfallsgleichung",
            "keywords": [
              "Halbwertszeit"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb2-kernphysik-anwendungen",
            "title": "Künstliche Kernumwandlungen, Forschung und Medizintechnik",
            "keywords": [
              "Medizin",
              "Forschung"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb2-kernkraftwerk",
            "title": "Kernkraftwerk: Aufbau, Wirkungsweise, Vor- und Nachteile",
            "keywords": [
              "Kernreaktor",
              "Kernspaltung"
            ]
          }
        ]
      },
      {
        "id": "lb3",
        "title": "Kosmos, Erde und Mensch",
        "ustd": 14,
        "topics": [
          {
            "id": "os-ph-rs-k9-lb3-weltbilder",
            "title": "Geschichte der Astronomie: Altertum, geo- und heliozentrisches Weltbild",
            "keywords": [
              "Weltbild",
              "Kopernikus"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb3-horizontsystem",
            "title": "Orientierung am Sternenhimmel: Horizont, Zenit, Meridian, Azimut und Höhe, drehbare Sternkarte",
            "keywords": [
              "Azimut",
              "Sternkarte"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb3-sterne-sternbilder",
            "title": "Sterne und Sternbilder (Beobachtungsaufgabe)",
            "keywords": [
              "Sternbild",
              "Beobachtung"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb3-sonne-als-stern",
            "title": "Sonne als Stern: Sonnenaktivität, Wirkungen auf die Erde",
            "keywords": [
              "Sonne",
              "Sonnenaktivität"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb3-erde-mond",
            "title": "Erde und Mond: Eigenschaften, Gezeiten, Finsternisse",
            "keywords": [
              "Mond",
              "Finsternis",
              "Gezeiten"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb3-planeten",
            "title": "Planeten, Planetoiden, Kometen, Meteoriten",
            "keywords": [
              "Planeten",
              "Kometen"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb3-kepler",
            "title": "Bewegungen der Planeten: Kepler'sche Gesetze",
            "keywords": [
              "Kepler",
              "Planetenbahn"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb3-gravitation",
            "title": "Gravitationsgesetz",
            "keywords": [
              "Gravitation",
              "Newton"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb3-weltall",
            "title": "Einteilung des Weltalls, Galaxien, Entfernungen und Lichtjahr",
            "keywords": [
              "Galaxie",
              "Lichtjahr"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb3-sternentwicklung",
            "title": "Entstehung und Entwicklung von Sternen",
            "keywords": [
              "Sternentwicklung",
              "HRD"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb3-weltall-entstehung",
            "title": "Entstehung des Weltalls, Stellung des Menschen im Weltall",
            "keywords": [
              "Weltall",
              "Urknall"
            ]
          }
        ]
      },
      {
        "id": "lb4",
        "title": "Bewegungen und ihre Ursachen",
        "ustd": 20,
        "topics": [
          {
            "id": "os-ph-rs-k9-lb4-gleichfoermige-bewegung",
            "title": "Geradlinig gleichförmige Bewegung, Weg-Zeit-Gesetz s = v·t",
            "keywords": [
              "Geschwindigkeit",
              "Weg-Zeit-Gesetz"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-bewegungsdiagramme",
            "title": "s(t)- und v(t)-Diagramme",
            "keywords": [
              "Diagramm"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-kreisbewegung",
            "title": "Gleichförmige Kreisbewegung",
            "keywords": [
              "Kreisbewegung"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-beschleunigung",
            "title": "Beschleunigung, v = a·t, s = a/2·t²",
            "keywords": [
              "Beschleunigung"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-freier-fall",
            "title": "Freier Fall: Fallbeschleunigung, Gültigkeitsbedingungen",
            "keywords": [
              "Freier Fall",
              "Fallbeschleunigung"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-traegheitsgesetz",
            "title": "Trägheitsgesetz",
            "keywords": [
              "Trägheit"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-wechselwirkungsgesetz",
            "title": "Wechselwirkungsgesetz",
            "keywords": [
              "Wechselwirkung",
              "Newton"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-grundgesetz",
            "title": "Newton'sches Grundgesetz F = m·a",
            "keywords": [
              "Kraft",
              "Beschleunigung"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-schwingungsgroessen",
            "title": "Mechanische Schwingungen: Ursachen, Amplitude, Periodendauer, Frequenz",
            "keywords": [
              "Amplitude",
              "Frequenz"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-fadenpendel",
            "title": "Fadenpendel T = 2π√(l/g), y(t)-Diagramm",
            "keywords": [
              "Pendel"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-federschwinger",
            "title": "Federschwinger, rücktreibende Kraft",
            "keywords": [
              "Feder",
              "Schwingung"
            ]
          },
          {
            "id": "os-ph-rs-k9-lb4-schwingungsenergie",
            "title": "Energieumwandlungen bei Schwingungen, gedämpfte/ungedämpfte Schwingungen",
            "keywords": [
              "Energie",
              "Dämpfung"
            ]
          }
        ]
      },
      {
        "id": "lbw1",
        "title": "Wahlbereich 1: Utopische Physik",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k9-lbw1-science-fiction",
            "title": "Physikalische Sachverhalte in Science-Fiction finden und bewerten",
            "keywords": [
              "Science-Fiction",
              "Realitätsbezug"
            ]
          }
        ]
      },
      {
        "id": "lbw2",
        "title": "Wahlbereich 2: Leitungsvorgänge in Röhren",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k9-lbw2-roehren",
            "title": "Elektronenstrahlröhre, Bildröhre, Röntgenröhre, gasgefüllte Röhren",
            "keywords": [
              "Elektronenstrahlröhre",
              "Röntgenröhre"
            ]
          }
        ]
      },
      {
        "id": "lbw3",
        "title": "Wahlbereich 3: Werfen und Springen - zusammengesetzte Bewegungen",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k9-lbw3-wuerfe",
            "title": "Überlagerung von Bewegungen, senkrechter, waagerechter und schräger Wurf",
            "keywords": [
              "Wurf",
              "Überlagerung"
            ]
          }
        ]
      }
    ]
  },
  "os-ph-rs-k10": {
    "title": "Klasse 10",
    "areas": [
      {
        "id": "lb1",
        "title": "Erzeugung und Umformung elektrischer Energie",
        "ustd": 12,
        "topics": [
          {
            "id": "os-ph-rs-k10-lb1-magnetfeld",
            "title": "Magnetisches Feld: Eigenschaften und Feldlinienmodell",
            "keywords": [
              "Magnetfeld",
              "Feldlinien"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb1-gleichstrommotor",
            "title": "Gleichstrommotor: Aufbau, Wirkungsweise, Anwendung",
            "keywords": [
              "Motor"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb1-induktionsgesetz",
            "title": "Induktionsgesetz, Abhängigkeit der Induktionsspannung",
            "keywords": [
              "Induktion",
              "Faraday"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb1-wechselstromgenerator",
            "title": "Wechselstromgenerator: Aufbau, Wirkungsweise, Anwendung",
            "keywords": [
              "Generator"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb1-transformator",
            "title": "Transformator: U1/U2 = N1/N2, I1/I2 = N2/N1",
            "keywords": [
              "Transformator",
              "Übersetzungsverhältnis"
            ]
          }
        ]
      },
      {
        "id": "lb2",
        "title": "Grundlagen der Informationsübertragung",
        "ustd": 12,
        "topics": [
          {
            "id": "os-ph-rs-k10-lb2-schallwellen",
            "title": "Schallwellen: Entstehung, Amplitude, Frequenz, Reflexion, Beugung",
            "keywords": [
              "Schall",
              "Welle"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb2-schallgeschwindigkeit",
            "title": "Berechnungen mit Schallgeschwindigkeit s = v·t",
            "keywords": [
              "Schallgeschwindigkeit",
              "Welle"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb2-hertzsche-wellen",
            "title": "Hertz'sche Wellen: Ausbreitung von elektrischen und magnetischen Feldern",
            "keywords": [
              "Hertz",
              "EM-Welle"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb2-wellengleichung",
            "title": "Frequenz, Wellenlänge, Ausbreitungsgeschwindigkeit c = λ·f",
            "keywords": [
              "Wellenlänge",
              "Frequenz"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb2-funk",
            "title": "Funk: Sender, Empfänger, Modulation, Medien",
            "keywords": [
              "Funk",
              "Antenne",
              "Radio"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb2-em-spektrum",
            "title": "Einblick in das elektromagnetische Spektrum (Mobilfunk, Wärme-, optische und Röntgenstrahlung)",
            "keywords": [
              "EM-Spektrum"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb2-lichtleiter",
            "title": "Lichtleiter: Aufbau, Wirkungsweise, Anwendung",
            "keywords": [
              "Lichtleiter",
              "Glasfaser"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb2-brechungsgesetz",
            "title": "Brechungsgesetz sin α/sin β = c1/c2 und Totalreflexion mit SE",
            "keywords": [
              "Brechung",
              "Grenzwinkel"
            ]
          }
        ]
      },
      {
        "id": "lb3",
        "title": "Licht und Farben",
        "ustd": 8,
        "topics": [
          {
            "id": "os-ph-rs-k10-lb3-wellencharakter",
            "title": "Wellencharakter des Lichtes: Interferenz durch Beugung",
            "keywords": [
              "Interferenz",
              "Beugung"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb3-lichtzerlegung",
            "title": "Zerlegung weißen Lichtes durch Brechung, Wellenlänge und Farbe",
            "keywords": [
              "Dispersion",
              "Spektrum"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb3-uv-ir",
            "title": "Ultraviolettes und infrarotes Licht",
            "keywords": [
              "UV",
              "Infrarot"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb3-strahlenmodell",
            "title": "Grenzen des Strahlenmodells",
            "keywords": [
              "Strahlenmodell"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb3-spektralanalyse",
            "title": "Spektralanalyse (Emissions- und Absorptionsspektrum)",
            "keywords": [
              "Spektrum",
              "Spektralanalyse"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb3-regenbogen",
            "title": "Regenbogen",
            "keywords": [
              "Regenbogen"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb3-farbmischung",
            "title": "Additive und subtraktive Farbmischung",
            "keywords": [
              "Farben",
              "Filter"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb3-strahlungshaushalt",
            "title": "Einblick in den Strahlungshaushalt der Erde",
            "keywords": [
              "Strahlungshaushalt",
              "Treibhauseffekt"
            ]
          }
        ]
      },
      {
        "id": "lb4",
        "title": "Praktikum",
        "ustd": 8,
        "topics": [
          {
            "id": "os-ph-rs-k10-lb4-ziel-bedingungen",
            "title": "Ziel eines Experiments, experimentelle Bedingungen, Variablen",
            "keywords": [
              "Hypothese",
              "Variable"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb4-arbeitsschritte",
            "title": "Arbeitsschritte beim Experimentieren: planen, durchführen",
            "keywords": [
              "Versuch",
              "Praktikum"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb4-dichtebestimmung",
            "title": "SE Dichtebestimmung (feste Körper und Flüssigkeiten)",
            "keywords": [
              "Dichte",
              "Experiment"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb4-black-box",
            "title": "Black-Box-Experiment",
            "keywords": [
              "Black Box"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb4-wirkungsgrad-experiment",
            "title": "SE Wirkungsgrad (elektrisch, thermisch, mechanisch)",
            "keywords": [
              "Wirkungsgrad",
              "Experiment"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb4-messung-auswertung",
            "title": "Messen, Protokollieren und Auswerten, digitale Messwerterfassung",
            "keywords": [
              "Messung",
              "Auswertung"
            ]
          },
          {
            "id": "os-ph-rs-k10-lb4-fehlerbetrachtung",
            "title": "Fehlerbetrachtung",
            "keywords": [
              "Messfehler",
              "Messunsicherheit"
            ]
          }
        ]
      },
      {
        "id": "lbw1",
        "title": "Wahlbereich 1: Moderne Physik",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k10-lbw1-relativitaet",
            "title": "Relativitätsprinzip und Relativitätstheorie: Relativität der Bewegung, Lichtgeschwindigkeit, Zeit und Länge, Masse - Energie",
            "keywords": [
              "Relativität",
              "Lichtgeschwindigkeit"
            ]
          }
        ]
      },
      {
        "id": "lbw2",
        "title": "Wahlbereich 2: Reise zu den Sternen",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k10-lbw2-raumfahrt",
            "title": "Raumfahrt: physikalische Grundlagen, Geschichte, aktuelle Missionen",
            "keywords": [
              "Raumfahrt",
              "Rakete"
            ]
          }
        ]
      },
      {
        "id": "lbw3",
        "title": "Wahlbereich 3: Sinnliche Physik",
        "ustd": null,
        "topics": [
          {
            "id": "os-ph-rs-k10-lbw3-sinnliche-physik",
            "title": "Physikalische Phänomene und Paradoxa unter Einbeziehung aller Sinne, Experimentalvortrag",
            "keywords": [
              "Wahrnehmung",
              "Täuschung"
            ]
          }
        ]
      }
    ]
  }
}
```

```json
{
  "os-ph-rs-k6-lb1-einblick-physik": {
    "sources": [],
    "note": "Einführender Wissensinhalt ohne Aufgaben-Master."
  },
  "os-ph-rs-k6-lb1-lichtquellen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-lichtquellen",
      "physik-klasse-6:ph-k6-lb1-lichtverschmutzung"
    ],
    "note": "LP: historische/heutige Lichtquellen, Lichtverschmutzung (BNE)."
  },
  "os-ph-rs-k6-lb1-ausbreitung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-ausbreitung",
      "physik-klasse-6:ph-k6-lb1-lichtdurchlaessigkeit"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb1-lichtgeschwindigkeit": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-lichtgeschwindigkeit"
    ],
    "note": "Master liegt im Gym-LB2; im OS-LP steht der Inhalt in LB1 (Ausbreitungseigenschaften)."
  },
  "os-ph-rs-k6-lb1-schatten": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-schatten",
      "physik-klasse-6:ph-k6-lb1-kernschatten",
      "physik-klasse-6:ph-k6-lb1-lampenposition"
    ],
    "note": "LP: Kern- und Halbschatten mit SE."
  },
  "os-ph-rs-k6-lb1-reflexion": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-spiegel"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb1-strahlenverlauf": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-lichtstrahl"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb1-hohlspiegel": {
    "sources": [],
    "note": "Hohlspiegel im Gym-Master nicht vorhanden."
  },
  "os-ph-rs-k6-lb1-brechung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-brechung"
    ],
    "note": "Prisma-Anteil geht über den LP hinaus (nur Brechung Luft/Glas/Wasser)."
  },
  "os-ph-rs-k6-lb1-sammellinsen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-sammellinse"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb1-optische-geraete": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-optische-geraete",
      "physik-klasse-6:ph-k6-lbw-auge"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb1-fotoapparat": {
    "sources": [
      "physik-klasse-6:ph-k6-lbw-sehen",
      "physik-klasse-6:ph-k6-lb1-digitalbild"
    ],
    "note": "Digitalbild (Pixel, Sensor) geht über den LP hinaus - mit Vorsicht."
  },
  "os-ph-rs-k6-lb1-sonnensystem": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-sonnensystem"
    ],
    "note": "Gym-Klasse 10; Vorsicht: Niveau prüfen (nur Aufbau/Anordnung). Dasselbe Master-Thema wird in K9 mit allowRepeat wiederholt."
  },
  "os-ph-rs-k6-lb1-mondphasen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-sonne-mond-erde"
    ],
    "note": "LP: Mondphasen mit BA; Finsternisse (Bemerkung)."
  },
  "os-ph-rs-k6-lb1-projekt": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-winkelspiegel",
      "physik-klasse-6:ph-k6-lbw-lochkamera"
    ],
    "note": "LP: Gestalten eines Projektes (Bemerkung nennt Sonnenuhr, Periskop, Kaleidoskop, Lochkamera)."
  },
  "os-ph-rs-k6-lb2-bewegungsarten": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-bewegungsarten"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb2-geschwindigkeit": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-geschwindigkeit",
      "physik-klasse-6:ph-k6-lb2-einheiten"
    ],
    "note": "LP: inhaltliches Lösen, Dreisatz."
  },
  "os-ph-rs-k6-lb2-weg-zeit-diagramm": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-wegzeit"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb2-durchschnittsgeschwindigkeit": {
    "sources": [],
    "note": "Kein eigener Master."
  },
  "os-ph-rs-k6-lb2-volumen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-volumen"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb2-masse": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-masse"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb2-dichte": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-dichte"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb2-dichte-stoffe": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-dichtestoffe"
    ],
    "note": "LP: Dichte von Wasser und anderen Stoffen, Tabellen."
  },
  "os-ph-rs-k6-lb3-temperaturmessung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-thermometer",
      "physik-klasse-6:ph-k6-lb3-messreihe"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb3-aggregatzustaende": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-teilchenmodell",
      "physik-klasse-6:ph-k6-lb3-aggregate"
    ],
    "note": "Teilchenmodell steht im Gym-LB2."
  },
  "os-ph-rs-k6-lb3-zustandsaenderungen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-schmelzen"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb3-verdunsten": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-diffusion"
    ],
    "note": "Vorsicht: Brown'sche Bewegung geht über den LP hinaus."
  },
  "os-ph-rs-k6-lb3-waermeausdehnung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-ausdehnung"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb3-anomalie": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-anomalie"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb4-bedeutung-gefahren": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-gefahren"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb4-leiter-isolatoren": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-leiter"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb4-schaltplaene": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-stromkreis",
      "physik-klasse-6:ph-k6-lb4-symbole"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb4-stromkreisarten": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-reiheparallel"
    ],
    "note": ""
  },
  "os-ph-rs-k6-lb4-und-oder": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-und-oder"
    ],
    "note": "LP: nur Differenzierungshinweis."
  },
  "os-ph-rs-k6-lbw1-sachverhalte": {
    "sources": [],
    "note": "Literaturbezogen; kein Master."
  },
  "os-ph-rs-k6-lbw1-groessen": {
    "sources": [],
    "note": "Die Master dieser Größen sind im Pflichtteil vergeben."
  },
  "os-ph-rs-k6-lbw2-grundlagen": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k6-lbw2-nutzen": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k6-lbw3-verfahren": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k6-lbw3-fehler-historie": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k7-lb1-kraft": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-kraftbegriff",
      "physik-klasse-7:ph-k7-lb1-kraefte"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb1-gewichtskraft": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-gewichtskraft"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb1-federkraft": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-feder"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb1-reibung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-reibung"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb1-arbeit": {
    "sources": [],
    "note": "Kein Master für mechanische Arbeit."
  },
  "os-ph-rs-k7-lb1-leistung": {
    "sources": [],
    "note": "Der generische Gym-Master leistung (P = E/t) wird in LB3 für E = P·t genutzt."
  },
  "os-ph-rs-k7-lb1-hebel": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-hebel"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb1-rollen": {
    "sources": [
      "physik-klasse-7:ph-k7-lbw-flasche"
    ],
    "note": "Master aus dem Gym-Wahlbereich."
  },
  "os-ph-rs-k7-lb1-goldene-regel": {
    "sources": [
      "physik-klasse-7:ph-k7-lbw-kraftwandler"
    ],
    "note": "Vorsicht: Master Kraftwandler früher und heute - Teilabdeckung."
  },
  "os-ph-rs-k7-lb2-energieformen": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-energieformen"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb2-energietraeger": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-erneuerbar"
    ],
    "note": "Master aus Gym-Klasse 9."
  },
  "os-ph-rs-k7-lb2-energieumwandlung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-energie",
      "physik-klasse-7:ph-k7-lb3-umwandlung"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb2-kraftwerke": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-kraftwerk",
      "physik-klasse-9:ph-k9-lb2-versorgung"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb2-wirkungsgrad": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-wirkungsgrad"
    ],
    "note": "Der zweite Wirkungsgrad-Master (K9) wird in K8 LB3 genutzt."
  },
  "os-ph-rs-k7-lb2-energieerhaltung": {
    "sources": [],
    "note": "Kein Sek-I-Master (Energieerhaltung nur Oberstufe, ausgeschlossen)."
  },
  "os-ph-rs-k7-lb3-ladungstrennung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-elektrostatik"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb3-leitungsmodell": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-leitung"
    ],
    "note": "Vorsicht: Master enthält auch Flüssigkeiten/Gase."
  },
  "os-ph-rs-k7-lb3-stromstaerke": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-stromstaerke"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb3-spannung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-spannung"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb3-messen": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-messen",
      "physik-klasse-7:ph-k7-lb2-strom"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb3-unverzweigter-stromkreis": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-reihe"
    ],
    "note": "Master enthält ggf. Widerstände in Reihe - Niveau prüfen."
  },
  "os-ph-rs-k7-lb3-verzweigter-stromkreis": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-parallel"
    ],
    "note": ""
  },
  "os-ph-rs-k7-lb3-elektrische-leistung": {
    "sources": [],
    "note": "Kein Master für P = U·I."
  },
  "os-ph-rs-k7-lb3-elektrische-energie": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-leistung",
      "physik-klasse-7:ph-k7-lb3-sparen"
    ],
    "note": "Leistung-Master ist generisch (E = P·t); elektrische Beispiele (kWh) fehlen - Teilabdeckung."
  },
  "os-ph-rs-k7-lbw1-entstehung": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k7-lbw1-schutz": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k7-lbw2-getriebe": {
    "sources": [],
    "note": "Kein Master (Hebel und Flaschenzug sind in LB1 vergeben)."
  },
  "os-ph-rs-k7-lbw3-gleichgewichtsarten": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k7-lbw3-schwerpunkt": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k8-lb1-ohmsches-gesetz": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-ohm",
      "physik-klasse-8:ph-k8-lb3-kennlinie"
    ],
    "note": "LP: I(U)-Diagramm von Konstantandraht und Glühlampe."
  },
  "os-ph-rs-k8-lb1-widerstand": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-widerstand",
      "physik-klasse-6:ph-k6-lb4-widerstand"
    ],
    "note": "K6-Master (Gym) als Einführungsquelle."
  },
  "os-ph-rs-k8-lb1-berechnung": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-ohmgesetz"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb1-leiterwiderstand": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-widerstandgesetz"
    ],
    "note": "R = ρ·l/A nur Differenzierung."
  },
  "os-ph-rs-k8-lb1-kurzschluss-sicherungen": {
    "sources": [],
    "note": "Kein K8-Master."
  },
  "os-ph-rs-k8-lb1-bauelemente": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-bauelemente"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb1-vorwiderstand": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-reihenschaltung"
    ],
    "note": "Master Widerstände in Reihe passt zur Berechnung des Vorwiderstands."
  },
  "os-ph-rs-k8-lb2-auflagedruck": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-druck"
    ],
    "note": "p = F/A nur Differenzierung."
  },
  "os-ph-rs-k8-lb2-gasdruck": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-gasdruck"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb2-hydraulik": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-hydraulik"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb2-schweredruck": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-schweredruck"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb2-luftdruck": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-luftdruck"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb2-auftrieb": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-auftrieb"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb2-sinken-schweben": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-schwimmen"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb3-temperaturskalen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-teilchenbewegung",
      "physik-klasse-6:ph-k6-lb3-kelvin"
    ],
    "note": "K6-Master (Gym); Inhalt steht im OS-LP in K8."
  },
  "os-ph-rs-k8-lb3-waerme-energie": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-waerme",
      "physik-klasse-8:ph-k8-lb2-thermisch"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb3-waermeuebertragung": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-leitung"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb3-waermedaemmung": {
    "sources": [
      "physik-klasse-6:ph-k6-lbw-daemmung",
      "physik-klasse-6:ph-k6-lbw-daemmstoff"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb3-waermemenge": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-spezwaerme",
      "physik-klasse-8:ph-k8-lb2-mischen"
    ],
    "note": "Mischungstemperatur als Anwendung der Q-Formel (nicht explizit im LP)."
  },
  "os-ph-rs-k8-lb3-wirkungsgrad": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-wirkungsgrad"
    ],
    "note": "Master aus Gym-Klasse 9."
  },
  "os-ph-rs-k8-lb3-umwandlungswaerme": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-umwandlungswaerme"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lb3-waermekraftmaschinen": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k8-lb3-klimaphysik": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-treibhaus",
      "physik-klasse-8:ph-k8-lb2-klima"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lbw1-flugantrieb": {
    "sources": [
      "physik-klasse-7:ph-k7-lbw-fliegen"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lbw1-dynamischer-auftrieb": {
    "sources": [
      "physik-klasse-7:ph-k7-lbw-auftrieb-dyn"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lbw2-messprinzipien": {
    "sources": [
      "physik-klasse-8:ph-k8-lbw-messen"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lbw2-sensoren": {
    "sources": [
      "physik-klasse-8:ph-k8-lbw-sensor"
    ],
    "note": ""
  },
  "os-ph-rs-k8-lbw3-kfz-technik": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k9-lb1-eigenleitung": {
    "sources": [],
    "note": "Gym-Master halbleiter behandelt Dotierung/pn-Übergang und ist in n-/p-Leitung vergeben."
  },
  "os-ph-rs-k9-lb1-widerstandsaenderung": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-ntc-ptc"
    ],
    "note": "Fotowiderstand fehlt."
  },
  "os-ph-rs-k9-lb1-dotierte-halbleiter": {
    "sources": [
      "physik-klasse-9:ph-k9-lb1-halbleiter"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb1-halbleiterdiode": {
    "sources": [
      "physik-klasse-9:ph-k9-lb1-diode",
      "physik-klasse-9:ph-k9-lb1-elektronik"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb1-leuchtdiode": {
    "sources": [
      "physik-klasse-9:ph-k9-lb1-led"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb1-fotovoltaik": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-solar"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb2-radioaktivitaet": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-radioaktivitaet"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb2-strahlungsarten": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-strahlung"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb2-halbwertszeit": {
    "sources": [],
    "note": "Nur Oberstufen-Master vorhanden (ausgeschlossen)."
  },
  "os-ph-rs-k9-lb2-kernphysik-anwendungen": {
    "sources": [],
    "note": "Nur Oberstufen-Master vorhanden (ausgeschlossen)."
  },
  "os-ph-rs-k9-lb2-kernkraftwerk": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-kernenergie"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb3-weltbilder": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-weltbild"
    ],
    "note": "Gym-Klasse 10."
  },
  "os-ph-rs-k9-lb3-horizontsystem": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k9-lb3-sterne-sternbilder": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-beobachtung"
    ],
    "note": "Vorsicht: Master Astronomische Beobachtung - Teilabdeckung."
  },
  "os-ph-rs-k9-lb3-sonne-als-stern": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k9-lb3-erde-mond": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-mond"
    ],
    "note": "Gezeiten fehlen im Master."
  },
  "os-ph-rs-k9-lb3-planeten": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-sonnensystem"
    ],
    "note": "allowRepeat: Wiederholung von Kl. 6, LB 1 (LP-Verweis in Kl. 9 LB 3: \"Kl. 6, LB 1\").",
    "allowRepeat": [
      "physik-klasse-10:ph-k10-lb2-sonnensystem"
    ]
  },
  "os-ph-rs-k9-lb3-kepler": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-kepler"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb3-gravitation": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-gravitation"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb3-weltall": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-lichtjahr"
    ],
    "note": "LP-Bemerkung: Einteilung des Weltalls; Galaxien."
  },
  "os-ph-rs-k9-lb3-sternentwicklung": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-hrd"
    ],
    "note": "Vorsicht: HRD geht über das LP-Niveau (nur Entwicklung von Sternen) hinaus."
  },
  "os-ph-rs-k9-lb3-weltall-entstehung": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k9-lb4-gleichfoermige-bewegung": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-gleichfoermig"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb4-bewegungsdiagramme": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-diagramme"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb4-kreisbewegung": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-kurven"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb4-beschleunigung": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-beschleunigung",
      "physik-klasse-9:ph-k9-lb3-bewegung"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb4-freier-fall": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-freiefall"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb4-traegheitsgesetz": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1n-traegheit"
    ],
    "note": "Gym-Klasse 10."
  },
  "os-ph-rs-k9-lb4-wechselwirkungsgesetz": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1n-newton"
    ],
    "note": "Vorsicht: Master ist Überblick über die Newton'schen Gesetze."
  },
  "os-ph-rs-k9-lb4-grundgesetz": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1n-fma"
    ],
    "note": "Gym-Klasse 10."
  },
  "os-ph-rs-k9-lb4-schwingungsgroessen": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1-amplitude",
      "physik-klasse-10:ph-k10-lb1-frequenz"
    ],
    "note": "Gym-Klasse 10."
  },
  "os-ph-rs-k9-lb4-fadenpendel": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1-pendel"
    ],
    "note": ""
  },
  "os-ph-rs-k9-lb4-federschwinger": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1-feder"
    ],
    "note": "LP-Bemerkung: Trägheit des Schwingers, rücktreibende Kraft."
  },
  "os-ph-rs-k9-lb4-schwingungsenergie": {
    "sources": [],
    "note": "Kein Sek-I-Master (Dämpfung nur Oberstufe, ausgeschlossen)."
  },
  "os-ph-rs-k9-lbw1-science-fiction": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k9-lbw2-roehren": {
    "sources": [],
    "note": "Nur Oberstufen-Master vorhanden (ausgeschlossen)."
  },
  "os-ph-rs-k9-lbw3-wuerfe": {
    "sources": [],
    "note": "Nur Oberstufen-Master vorhanden (ausgeschlossen)."
  },
  "os-ph-rs-k10-lb1-magnetfeld": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-magnet",
      "physik-klasse-7:ph-k7-lb1-feldlinien"
    ],
    "note": "Gym-Klasse 7."
  },
  "os-ph-rs-k10-lb1-gleichstrommotor": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k10-lb1-induktionsgesetz": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-induktion"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb1-wechselstromgenerator": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-generator"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb1-transformator": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-transformator"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb2-schallwellen": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1-schwingung"
    ],
    "note": "Vorsicht: Master Schwingungen und Wellen - Teilabdeckung für Schall."
  },
  "os-ph-rs-k10-lb2-schallgeschwindigkeit": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1-welle"
    ],
    "note": "Vorsicht: Master Wellengeschwindigkeit, nicht explizit Schall."
  },
  "os-ph-rs-k10-lb2-hertzsche-wellen": {
    "sources": [
      "physik-klasse-10:ph-k10-lb4-hertz",
      "physik-klasse-10:ph-k10-lb4-em"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb2-wellengleichung": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-cf"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb2-funk": {
    "sources": [
      "physik-klasse-10:ph-k10-lb4-antennen",
      "physik-klasse-10:ph-k10-lb4-radio",
      "physik-klasse-10:ph-k10-lbw-medien"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb2-em-spektrum": {
    "sources": [
      "physik-klasse-10:ph-k10-lb4-spektrum"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb2-lichtleiter": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-totalreflexion"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb2-brechungsgesetz": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-brechung"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb3-wellencharakter": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-licht",
      "physik-klasse-10:ph-k10-lb3-interferenz",
      "physik-klasse-10:ph-k10-lb3-beugung"
    ],
    "note": "Vorsicht: Beugung am Spalt/Gitter ggf. über dem Niveau."
  },
  "os-ph-rs-k10-lb3-lichtzerlegung": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-dispersion",
      "physik-klasse-6:ph-k6-lbw-spektrum"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb3-uv-ir": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-em-spektrum"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb3-strahlenmodell": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-strahl"
    ],
    "note": "Vorsicht: Master Licht als Strahl - Teilabdeckung."
  },
  "os-ph-rs-k10-lb3-spektralanalyse": {
    "sources": [],
    "note": "Nur Oberstufen-Master vorhanden (Linienspektren, ausgeschlossen)."
  },
  "os-ph-rs-k10-lb3-regenbogen": {
    "sources": [],
    "note": "Nur Oberstufen-Master vorhanden (ausgeschlossen)."
  },
  "os-ph-rs-k10-lb3-farbmischung": {
    "sources": [
      "physik-klasse-6:ph-k6-lbw-farben",
      "physik-klasse-6:ph-k6-lbw-filter"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb3-strahlungshaushalt": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-treibhaus"
    ],
    "note": "allowRepeat: LP-Verweis \"Kl. 8, LB 3\" (Erderwärmung, Klimawandel).",
    "allowRepeat": [
      "physik-klasse-8:ph-k8-lb2-treibhaus"
    ]
  },
  "os-ph-rs-k10-lb4-ziel-bedingungen": {
    "sources": [
      "physik-klasse-8:ph-k8-lb4-frage",
      "physik-klasse-8:ph-k8-lb4-variablen"
    ],
    "note": "Gym-Klasse 8."
  },
  "os-ph-rs-k10-lb4-arbeitsschritte": {
    "sources": [
      "physik-klasse-10:ph-k10-lb5-planung",
      "physik-klasse-10:ph-k10-lb5-praktikum"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb4-dichtebestimmung": {
    "sources": [],
    "note": "Dichte-Master sind in K6 vergeben (Kl. 6 LB 2)."
  },
  "os-ph-rs-k10-lb4-black-box": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k10-lb4-wirkungsgrad-experiment": {
    "sources": [],
    "note": "Wirkungsgrad-Master sind in K7/K8 vergeben."
  },
  "os-ph-rs-k10-lb4-messung-auswertung": {
    "sources": [
      "physik-klasse-10:ph-k10-lb5-messung",
      "physik-klasse-10:ph-k10-lb5-auswertung",
      "physik-klasse-8:ph-k8-lb4-messreihe"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lb4-fehlerbetrachtung": {
    "sources": [
      "physik-klasse-10:ph-k10-lb5-fehler",
      "physik-klasse-8:ph-k8-lb4-fehler"
    ],
    "note": ""
  },
  "os-ph-rs-k10-lbw1-relativitaet": {
    "sources": [],
    "note": "Nur Oberstufen-Master vorhanden (ausgeschlossen)."
  },
  "os-ph-rs-k10-lbw2-raumfahrt": {
    "sources": [],
    "note": "Kein Master."
  },
  "os-ph-rs-k10-lbw3-sinnliche-physik": {
    "sources": [],
    "note": "Kein Master."
  }
}
```

## Controller-Korrektur: Oberstufen-Quellen entfernt

Regel (Controller-Entscheidung 03.12.2026): Für Sek-I-Klassen (Kl. 6–10 inkl. Gym-ST Jg 10/Einführungsphase) keine Quellen aus den JGS-11/12-Mastern (`physik-jgs-*`). Die Quellen wurden in der Umsetzung (`src/curriculum/physikLehrplanData*.ts`) entfernt; Themen ohne verbleibende Quelle sind leere Platzhalter. Die JSON-Blöcke oben bleiben unverändert (Rohstand des Agents).

### oberschule-sachsen-hs-physik: 0 entfernte Quelle(n)

Keine betroffen (das Mapping enthielt keine JGS-Quellen).

### oberschule-sachsen-rs-physik: 0 entfernte Quelle(n)

Keine betroffen (das Mapping enthielt keine JGS-Quellen).

