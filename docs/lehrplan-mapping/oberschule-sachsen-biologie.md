# Lehrplan-Mapping: Oberschule Sachsen · Biologie (Pakete oberschule-sachsen-hs-biologie und oberschule-sachsen-rs-biologie)

> Stand U2 (18.12.2026): Platzhalter sind per Ergänzungspool (`biologie-erg:<id>`, Katalog: biologie-ergaenzung-katalog.md) belegt und **gesperrt bis Freigabe** (neu/released:false, nur Prüfer/Entwickler). Packs 1.1.0. Mischthemen tragen die Erg-Quelle zusätzlich, sie wird bis zur Freigabe nicht eingemischt.

> **Pack-Status (B5b, 17.12.2026):** Pakete `oberschule-sachsen-hs-biologie` und `oberschule-sachsen-rs-biologie` Version 1.0.0 angelegt und verdrahtet (`src/curriculum/biologieLehrplanPacks.ts`, Export in `curricula/*-biologie.json`, Auswahl in `CurriculumSetup`). HS: 141 Themen, 110 gemappt, 31 Platzhalter; RS: 166 Themen, 126 gemappt, 40 Platzhalter. Gemappte Themen laufen auf den Master-Generator (1:n gemischt); Platzhalter (`sources: []`) bleiben leere Gliederung („noch keine Übungsaufgaben“) bis zum Biologie-Ergänzungspool (Haken `src/curriculum/biologieErgaenzung.ts`, Quellpräfix `biologie-erg`, noch ohne Inhalt). Keine Kurzpools (alle gemappten Themen liefern Runden zu 10 ohne Dubletten). Schwierigkeit: Die Biologie-Master tragen kein `difficulty`; `maxDifficulty`/`difficultyReason` wären wirkungslos, die Niveau-Hinweise („Vorsicht“) bleiben als `note` im Mapping.

Schritt B5a des Plans `docs/superpowers/plans/2026-12-10-biologie-aufgabenpool.md`. Erstellt von Agent (rein lesend; bestehender Quellcode unverändert, nur neue Dateien). Stand: 2026-12-17. Ziel-Master: Gymnasium Sachsen Biologie (Klassen 5-10; Oberstufe JGS 11/12 bewusst ausgeschlossen; `__neu`-Kopien ignoriert, sie werden in ihre Eltern-Themen zusammengeführt).

Daten im Code: `src/curriculum/biologieLehrplanDataOs.ts` (Gliederung und Mapping, `OS_HS_BIOLOGIE_*`, `OS_RS_BIOLOGIE_*`), Typen in `src/curriculum/biologieLehrplanTypes.ts` (Aliasse der fachneutralen Physik-Typen), Mapping-Typ `PackTopicMapping` aus `src/curriculum/packMapping.ts`. Es sind noch **keine Pack-IDs, kein Pack-Builder und keine Registrierung** angelegt (Folgeschritt B5b).

## Quelle und Prüfstatus

- Dokument: **Lehrplan Oberschule Biologie**, Sächsisches Staatsministerium für Kultus, Titelblatt-Fassung **2004/2009/2019/2025** ("Die überarbeiteten Lehrpläne für die Oberschule treten am 1. August 2025 in Kraft"). Der Lehrplan ist ein gemeinsames Dokument für Hauptschul- und Realschulbildungsgang (Teil Grundlagen: Oberschule umfasst "Klassenstufen 5 bis 9 bzw. 5 bis 10"). Teil Fachlehrplan Biologie: Klassenstufen 5 bis 10.
- Download-URL (Sächsisches Schulportal, Lehrplandatenbank): https://www.schulportal.sachsen.de/lplandb/lehrplan/file/95/LnLUc96DWKJdmHHeVVIS (Herausgeber-Hinweis im PDF: https://www.schulportal.sachsen.de/lplandb/)
- **PDF lesbar: ja** (724 KB, 39 Seiten, Text extrahierbar; alle Lernbereiche, Zeitrichtwerte, Wahlbereiche und Bemerkungen Kl. 5-10 gelesen). Seitenzahlen "S." sind die gedruckten Seitenzahlen im Seitenfuß: Übersicht Lernbereiche und Zeitrichtwerte S. 5-6; Kl. 5 = S. 7-11; Kl. 6 = S. 12-16; Kl. 7 = S. 17-20; Kl. 8 = S. 21-23; Kl. 9 = S. 24-26; Kl. 10 = S. 27-29.
- Alle Lehrplan-Aussagen stammen aus diesem PDF; nichts wurde ergänzt. Zeitrichtwerte aus den Lernbereichs-Überschriften (stimmen mit der Übersicht S. 5-6 überein; Summen: Kl. 5 = 50, Kl. 6 = 50, Kl. 7 = 25, Kl. 8 = 25, Kl. 9 = 25, Kl. 10 = 40 Ustd.).
- **Wahlbereiche**: Der LP nennt keinen Zeitrichtwert je Wahlbereich, nur "einen Lernbereich mit Wahlcharakter im Umfang von zwei Wochen" je Klassenstufe (Teil Grundlagen, S. IV). Im Outline daher kein `ustd`.
- Begriffe: LP = Lehrplan, LB = Lernbereich, EF = Erschließungsfeld, SE = Schülerexperiment, DE = Demonstrationsexperiment, "Differenzierung" = im LP nur als Hinweis (nicht verbindlicher Kerninhalt).
- Master-Liste: Gymnasium Sachsen Biologie, Klassen 5-10 (181 Themen ohne `__neu`; Quelle `curricula/gym-sachsen-biologie.json` bzw. `biologieGymTopics.ts`). Master-IDs sind als `biologie-klasse-N:bi-kN-…` (`gradeId:topicId`) angegeben. Regel: ein Master-Thema höchstens einmal pro Pack (kein `allowRepeat` nötig); Gym-Aufgaben deutlich über OS-Niveau nur mit Vorsicht-Hinweis. Die Einordnung der Master-Inhalte beruht auf Titel und Schlagwörtern der Master-Themen, nicht auf einer Durchsicht aller Aufgaben.
- Pack-Thema-IDs: `os-bio-hs-kN-<lb>-<kürzel>` bzw. `os-bio-rs-kN-<lb>-<kürzel>` (Bereichs-ID `lb1`…`lb5`, `lbw1`…`lbw3`). Grade-IDs: `os-hs-biologie-klasse-N` / `os-rs-biologie-klasse-N`. In den Tabellen unten steht `{hs,rs}` stellvertretend für beide Packs.

### Unsicherheiten im Lehrplan-PDF

- **Fassung uneinheitlich**: Das Titelblatt nennt 2004/2009/2019/2025; die Seitenfüße tragen je nach Seite "2019", "2025" oder (Teil Grundlagen) "2004". Inhaltlich wurde das PDF so übernommen, wie es unter dieser URL steht. Kl. 7 S. 17-18, Kl. 9 S. 24-26 und Kl. 10 S. 27 und 29 tragen "2025", die übrigen Seiten "2019".
- **Keine HS/RS-Differenzierung im Fach**: Der LP unterscheidet im Fach Biologie keine Bildungsgänge. Klassen 5-9 sind für HS und RS identisch angelegt; Kl. 10 gibt es laut Teil Grundlagen nur im Realschulbildungsgang (Klassenstufen "5 bis 10"; das PDF selbst beschriftet Kl. 10 nicht ausdrücklich mit RS; Annahme analog Physik-Pack, Auftrag: HS Kl. 5-9, RS Kl. 5-10).
- Übersichtstabelle S. 6 nennt Kl. 10 zweimal "Lernbereich 2" (der dritte Bereich ist LB 3: Biologische Probleme der Globalisierung) und S. 5 "Sporenpflanzen und Pilz" statt "Pilze". Verwendet wurden die Überschriften der Detailseiten. Kl. 10 LB 1 heißt in der Übersicht "Genetik", im Detail "Grundlagen der Genetik".
- Kl. 7 und Kl. 8 sind je ein einziger Pflichtbereich (25 Ustd.) mit vielen Teilinhalten; sie sind im Outline in Themen je LP-Spiegelstrich gegliedert (Reihenfolge wie im LP, nicht nach Unterrichtsabfolge).

## Ergebnis auf einen Blick

| Profil | Pack-Themen | mit Master-Quelle | Platzhalter (sources: []) | Master-Themen K5-K10 ungenutzt (von 181) |
|---|---|---|---|---|
| Hauptschulbildungsgang (oberschule-sachsen-hs-biologie), Kl. 5-9 | 141 | 110 | 31 | 55 |
| Realschulbildungsgang (oberschule-sachsen-rs-biologie), Kl. 5-10 | 166 | 126 | 40 | 37 |

Lernbereiche: Kl. 5 = 5 Pflichtbereiche + 3 Wahl; Kl. 6 = 5 + 3; Kl. 7 = 1 + 3; Kl. 8 = 1 + 3; Kl. 9 = 2 + 3; Kl. 10 (nur RS) = 3 + 3. Klassen 5-9 sind in HS und RS identisch (141 Themen je Pack); das RS-Pack hat zusätzlich 25 Themen in Kl. 10. Kein Master-Thema kommt in einem Pack doppelt vor (geprüft per Skript; kein `allowRepeat`). Alle Quellen existieren im Master (geprüft). Die 18 zusätzlichen ungenutzten Master im HS-Pack sind die Master, die nur das RS-Pack in Kl. 10 nutzt.

## Abweichungen Outline <-> Lehrplan / Master (Befunde)

| # | Art | Stelle | Befund | Empfehlung | LP-Quelle |
|---|---|---|---|---|---|
| B1 | LP | OS Kl. 5 vs. Gym Kl. 5 | Gym trennt Lurche (LB3) und Kriechtiere (LB4); OS fasst beide in LB 3 (11 Ustd.) zusammen. OS-Vögel = Gym-LB5, OS-Säugetiere = Gym-LB6 (+ LB7 Systematisierung) | Master aus Gym-LB3 und LB4 gemeinsam auf OS-LB 3 mappen (so geschehen); Gym-LB7 in OS Kl. 5 LB 5 | Kl. 5, LB 3-5, S. 8-10 |
| B2 | LP | OS Kl. 6 | OS hat Pflanzenfamilien (LB 2), Sporenpflanzen/Pilze (LB 3) und Mikroskopie/Zellen/Einzeller inkl. Bakterien (LB 4) in Kl. 6; Gym-Master liegen z. T. in Kl. 6 (LB1/LB4/LB5), Kl. 7 (Bakterien, Mikroben) und Kl. 9 (Pilze) | Quer über Klassen gemappt (Bakterien: Kl. 7; Pilze: Kl. 9) mit Vorsicht-Hinweis | Kl. 6, LB 3-4, S. 13-14 |
| B3 | LP | OS Kl. 7 | Der gesamte Mensch-Bereich (Fortpflanzung/Sexualität, Ernährung/Verdauung, Atmung, Kreislauf, Blut, Immunbiologie, Verhalten) steht im OS in einem einzigen LB (25 Ustd.); die Gym-Master liegen in Kl. 7 (LB1-LB3) und Kl. 8 (LB2 Sexualität) | Master aus Gym Kl. 8 LB2 in OS Kl. 7 LB 1 mappen | Kl. 7, LB 1, S. 17-19 |
| B4 | LP | OS Kl. 8 | OS Kl. 8 enthält Stütz- und Bewegungssystem (Gym Kl. 7 LB4) und Haut/Ausscheidung (Gym Kl. 7 LB3) sowie Sinne/Nerven/Hormone (Gym Kl. 8 LB1) | Master aus Gym Kl. 7 in OS Kl. 8 mappen | Kl. 8, LB 1, S. 21-22 |
| B5 | LP | Zellatmung | OS Kl. 8 verlangt Zellatmung nur als energieliefernden Vorgang (Wortgleichung); Master `bi-k9-lb1-zellatmung` enthält ATP/Dissimilation | Mapping mit Vorsicht-Hinweis; ggf. Variantenfilter | Kl. 8, LB 1, S. 21 |
| B6 | LP | OS Kl. 9 Genetik | OS Kl. 9 LB 2 enthält Chromosomen/DNA, Mitose/Meiose, Mutation/Modifikation, Züchtung, Humangenetik; die Gym-Master liegen in Kl. 10 (LB1). OS Kl. 10 LB 1 hat Mendel, Geschlecht, Blutgruppen, Gentechnik | Master aus Gym Kl. 10 LB1 auf OS Kl. 9 und Kl. 10 verteilen; Replikation, Proteinsynthese, DNA-Entdeckung bleiben ungenutzt (über OS-Niveau) | Kl. 9, LB 2, S. 25-26; Kl. 10, LB 1, S. 27-28 |
| B7 | Master | Modifikation, Enzyme, Blutgruppen (Kl. 7) | Im Master fehlen Modifikationen (Umweltfaktoren), Enzyme/Stärke-Experiment, Blutgruppen/Blutspende (Kl. 7) | Platzhalter | siehe Liste der Platzhalter |
| B8 | Master | Pflanzenphysiologie Gym Kl. 9 | Gym-Kl.-9-LB1 (Spaltöffnungen, Xylem/Phloem, Stoffwechsel, Organellen) ist Gym-Vertiefung; OS behandelt Fotosynthese/Wassertransport einfach in Kl. 6 LB 1 | Master ungenutzt (über OS-Niveau) | Kl. 6, LB 1, S. 12 |
| B9 | Master | Säugetier-Fortpflanzung (Kl. 5) | `bi-k5-lb6-saeuger-fortpflanzung` trägt Schlagwörter Pubertät/Menstruation/Geschlechtsorgane (Humaninhalt, im OS erst Kl. 7) | Gemappt mit Vorsicht-Hinweis; Aufgabeninhalt vor Aktivierung prüfen | Kl. 5, LB 5, S. 10; Kl. 7, LB 1, S. 17 |
| B10 | LP | Sexualität (Kl. 7) | Der LP nennt in den Bemerkungen "Sexuelle Vielfalt und geschlechtliche Vielfalt" und Prävention sexuellen Missbrauchs; Aufgabenwortlaut des Masters (`bi-k8-lb2-vielfalt`) sensibel prüfen | Vorsicht-Hinweis | Kl. 7, LB 1, S. 17 |
| B11 | LP | Wahlbereiche | Wahlbereiche ohne Zeitrichtwert (2 Wochen je Klassenstufe); mehrere ohne Gym-Entsprechung (z. B. Kl. 9 Lernen am Computer, Medien; Kl. 10 Computer I/II) | Platzhalter | Kl. 5-10, Wahlbereiche, S. 11, 16, 20, 23, 26, 29 |
| B12 | LP | HS: Differenzierung | Mehrere Inhalte stehen im LP nur als Differenzierung (z. B. Kl. 5 Bestimmen von Kriechtieren, Kl. 6 Beinformen/Mundwerkzeuge, Kl. 8 Ohr/vegetatives Nervensystem/Regelkreis, Kl. 9 DNA-Modell/Mutationsarten) | Themen bleiben im Pack, jeweils mit Hinweis in der Bemerkung | siehe jeweiliger LB |
| B13 | LP | Erschließungsfelder (EF) | Der LP führt EF (Vielfalt, Bau und Funktion, Angepasstheit, Fortpflanzung, Information, Wechselwirkungen) als eigene Lernziele | Als Platzhalter-Themen geführt (methodisch, kein Master); `bi-k5-lb6-saeuger-sinne` als Teilabdeckung für EF Information | Kl. 5, S. 7-9; Kl. 8, S. 23; Kl. 9, S. 25 |

## Profil 1 und 2, Klassen 5-9 (HS und RS identisch)

Regeln: Klassen 5-9 gelten für beide Bildungsgänge gleich (`{hs,rs}` in der Pack-Thema-ID); Master mit Oberstufen-Inhalt sind ausgeschlossen. Hinweise "Vorsicht" in der Bemerkung bedeuten: Master-Niveau oder -Umfang weicht vom OS-LP ab, vor Aktivierung prüfen (Variantenfilter, ggf. `maxDifficulty`).

#### Klasse 5 (HS und RS identisch)

**Merkmale des Lebens** (2 Ustd.; LP S. 7)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k5-lb1-einblick-biologie` | Einblick in den Gegenstand der Biologie (Nutzen für Gesundheit und Umweltschutz) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 7 | Einführender Wissensinhalt; kein Master-Gegenstück. |
| `os-bio-{hs,rs}-k5-lb1-lebensmerkmale` | Lebensmerkmale: Ernährung und Atmung, Reizbarkeit und Bewegung, Fortpflanzung, Entwicklung und Wachstum | `biologie-klasse-5:bi-k5-lb1-merkmale`, `biologie-klasse-5:bi-k5-lb1-kennzeichen` | LP OS Biologie 2025: S. 7 | LP: Gegenüberstellung Lebewesen/unbelebte Objekte. |

**Fische – Wirbeltiere in ihrem Lebensraum** (11 Ustd.; LP S. 7-8)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k5-lb2-vielfalt` | Artenreichtum der Fische | `biologie-klasse-5:bi-k5-lb2-fische` | LP OS Biologie 2025: S. 7-8 |  |
| `os-bio-{hs,rs}-k5-lb2-koerperbau` | Körpergliederung, Körperbedeckung und Fortbewegung (Lupe, Zeichnen) | `biologie-klasse-5:bi-k5-lb2-fische-aufbau` | LP OS Biologie 2025: S. 7-8 |  |
| `os-bio-{hs,rs}-k5-lb2-kiemen` | Kiemen – Atmung | `biologie-klasse-5:bi-k5-lb2-fische-merkmale` | LP OS Biologie 2025: S. 7-8 |  |
| `os-bio-{hs,rs}-k5-lb2-ernaehrung` | Fried- und Raubfische – Ernährung | `biologie-klasse-5:bi-k5-lb2-fische-lebensraum` | LP OS Biologie 2025: S. 7-8 | Master enthält auch Süß-/Salzwasser-Lebensräume. |
| `os-bio-{hs,rs}-k5-lb2-fortpflanzung` | Fortpflanzung und Entwicklung: geschlechtliche Fortpflanzung, äußere Befruchtung | `biologie-klasse-5:bi-k5-lb2-fische-schutz` | LP OS Biologie 2025: S. 7-8 | Master enthält auch Gewässerschutz (Teilabdeckung des Themas Gewässerschutz). |
| `os-bio-{hs,rs}-k5-lb2-verhalten` | Verhalten: Paarungs-, Schwarm-, Wander- und Fortpflanzungsverhalten | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 7-8 | Kein Master. |
| `os-bio-{hs,rs}-k5-lb2-gewaesserschutz` | Maßnahmen zum Gewässerschutz beurteilen: Nahrungsketten, Reinhaltung der Gewässer, Artenschutz | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 7-8 | Der Master fische-schutz ist in „fortpflanzung“ vergeben. |
| `os-bio-{hs,rs}-k5-lb2-ef-vielfalt-bau` | Erschließungsfeld (EF) Vielfalt sowie Bau und Funktion am Beispiel der Fische | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 7-8 | Methodisches Lernziel; kein Master. |

**Lurche und Kriechtiere – Wirbeltiere in ihren Lebensräumen** (11 Ustd.; LP S. 8-9)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k5-lb3-erscheinungsbild` | Erscheinungsbild und Körpergliederung – Lebensraum (Lurche, Kriechtiere) | `biologie-klasse-5:bi-k5-lb3-lurche`, `biologie-klasse-5:bi-k5-lb4-kriechtiere` | LP OS Biologie 2025: S. 8-9 |  |
| `os-bio-{hs,rs}-k5-lb3-bestimmen-lurche` | Bestimmen von Lurchen (erstes Vertrautmachen mit dichotomen Bestimmungsschlüsseln) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 8-9 | Kein Master. |
| `os-bio-{hs,rs}-k5-lb3-kriechtiere-arten` | Heimische Kriechtiere bestimmen (Differenzierung) | `biologie-klasse-5:bi-k5-lb4-kriechtiere-arten` | LP OS Biologie 2025: S. 8-9 | LP: nur Differenzierungshinweis. |
| `os-bio-{hs,rs}-k5-lb3-koerperbedeckung` | Körperbedeckung, Körpertemperatur und Atmung – Lebensraum (wechselwarm, Feucht-/Trockenlufttier) | `biologie-klasse-5:bi-k5-lb3-lurche-merkmale`, `biologie-klasse-5:bi-k5-lb4-kriechtiere-merkmale` | LP OS Biologie 2025: S. 8-9 |  |
| `os-bio-{hs,rs}-k5-lb3-befruchtung` | Befruchtungsarten – Lebensraum (äußere und innere Befruchtung) | `biologie-klasse-5:bi-k5-lb3-lurche-fortpflanzung`, `biologie-klasse-5:bi-k5-lb4-kriechtiere-fortpflanzung` | LP OS Biologie 2025: S. 8-9 |  |
| `os-bio-{hs,rs}-k5-lb3-gestaltwandel` | Gestaltwandel der Lurche | `biologie-klasse-5:bi-k5-lb3-lurche-meta` | LP OS Biologie 2025: S. 8-9 |  |
| `os-bio-{hs,rs}-k5-lb3-verhalten` | Verhalten (Krötenwanderung, Beutefangverhalten) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 8-9 | Kein Master. |
| `os-bio-{hs,rs}-k5-lb3-lebensraumschutz` | Schutz der Lebensräume von Lurchen und Kriechtieren (Übertragen aus dem Gewässerschutz) | `biologie-klasse-5:bi-k5-lb3-lurche-schutz`, `biologie-klasse-5:bi-k5-lb4-kriechtiere-schutz` | LP OS Biologie 2025: S. 8-9 |  |
| `os-bio-{hs,rs}-k5-lb3-ef-angepasstheit` | Erschließungsfeld (EF) Angepasstheit | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 8-9 | Methodisches Lernziel; kein Master. |

**Vögel – Wirbeltiere in ihren Lebensräumen** (10 Ustd.; LP S. 9)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k5-lb4-erscheinungsbild` | Körperform, Körperbedeckung; Erkennen einiger heimischer Vogelarten | `biologie-klasse-5:bi-k5-lb5-voegel` | LP OS Biologie 2025: S. 9 |  |
| `os-bio-{hs,rs}-k5-lb4-flug` | Anpassungserscheinungen: Körperbau – Fliegen (Federn, Skelett) | `biologie-klasse-5:bi-k5-lb5-voegel-flug` | LP OS Biologie 2025: S. 9 |  |
| `os-bio-{hs,rs}-k5-lb4-atmung-koerpertemperatur` | Körpertemperatur (gleichwarm) und Atmung der Vögel | `biologie-klasse-5:bi-k5-lb5-voegel-aufbau` | LP OS Biologie 2025: S. 9 | Master enthält Kropf/Muskelmagen/Brustbeinkamm (über den LP hinaus). |
| `os-bio-{hs,rs}-k5-lb4-schnabel` | Schnabelform – Nahrung | `biologie-klasse-5:bi-k5-lb5-voegel-schnabel` | LP OS Biologie 2025: S. 9 |  |
| `os-bio-{hs,rs}-k5-lb4-fortpflanzung` | Fortpflanzung und Entwicklung (innere Befruchtung, Bau des Hühnereis) | `biologie-klasse-5:bi-k5-lb5-voegel-fortpflanzung` | LP OS Biologie 2025: S. 9 |  |
| `os-bio-{hs,rs}-k5-lb4-verhalten` | Typische Verhaltensweisen: Revier-, Balz-, Nestbau- und Brutpflegeverhalten, Prägung | `biologie-klasse-5:bi-k5-lb5-voegel-verhalten` | LP OS Biologie 2025: S. 9 |  |
| `os-bio-{hs,rs}-k5-lb4-schutz` | Bedeutung und Schutz der Vögel | `biologie-klasse-5:bi-k5-lb5-voegel-schutz` | LP OS Biologie 2025: S. 9 |  |
| `os-bio-{hs,rs}-k5-lb4-ef-fortpflanzung` | Erschließungsfeld (EF) Fortpflanzung (geschlechtliche und ungeschlechtliche Erzeugung von Nachkommen) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 9 | Methodisches Lernziel; kein Master. |

**Säugetiere – Wirbeltiere in ihren Lebensräumen** (16 Ustd.; LP S. 9-10)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k5-lb5-lebensraum-uebertragen` | Zusammenhang Lebewesen – Lebensraum bei Säugetieren übertragen (Artenkenntnis) | `biologie-klasse-5:bi-k5-lb6-saeuger-angepasst` | LP OS Biologie 2025: S. 9-10 |  |
| `os-bio-{hs,rs}-k5-lb5-koerperbedeckung` | Körperbedeckung und Körpertemperatur – Lebensraum (Fellproben mit der Lupe) | `biologie-klasse-5:bi-k5-lb6-saeugetiere` | LP OS Biologie 2025: S. 9-10 |  |
| `os-bio-{hs,rs}-k5-lb5-skelett` | Skelett – Lebensraum (Gliedmaßenskelett) | `biologie-klasse-5:bi-k5-lb6-saeuger-skelett` | LP OS Biologie 2025: S. 9-10 |  |
| `os-bio-{hs,rs}-k5-lb5-gebiss` | Gebiss – Nahrung | `biologie-klasse-5:bi-k5-lb6-saeuger-merkmale` | LP OS Biologie 2025: S. 9-10 |  |
| `os-bio-{hs,rs}-k5-lb5-lunge` | Lungen – Landleben | `biologie-klasse-5:bi-k5-lb6-saeuger-lunge` | LP OS Biologie 2025: S. 9-10 | Vorsicht: Master nennt Lungenbläschen/Oberflächenvergrößerung (im OS-LP erst Kl. 7). |
| `os-bio-{hs,rs}-k5-lb5-fortpflanzung` | Fortpflanzung der Säugetiere (innere Befruchtung) | `biologie-klasse-5:bi-k5-lb6-saeuger-fortpflanzung` | LP OS Biologie 2025: S. 9-10 | Vorsicht: Master-Schlagwörter Pubertät/Menstruation/Geschlechtsorgane gehören im OS-LP zu Kl. 7, LB 1; Aufgabeninhalt vor Aktivierung prüfen. |
| `os-bio-{hs,rs}-k5-lb5-verhalten` | Verhaltensweisen der Säugetiere: Revier-, Rangordnungs-, Aggressionsverhalten; vorurteilsfreies Beobachten | `biologie-klasse-5:bi-k5-lb6-saeuger-verhalten`, `biologie-klasse-5:bi-k5-lb6-saeuger-sozial` | LP OS Biologie 2025: S. 9-10 |  |
| `os-bio-{hs,rs}-k5-lb5-schutz` | Erhalt von Lebensräumen und Schutz bedrohter Säugetierarten | `biologie-klasse-5:bi-k5-lb6-saeuger-schutz` | LP OS Biologie 2025: S. 9-10 |  |
| `os-bio-{hs,rs}-k5-lb5-systematisierung` | Vergleich der Wirbeltiergruppen (gleichwarme und wechselwarme Tiere) | `biologie-klasse-5:bi-k5-lb7-systematik`, `biologie-klasse-5:bi-k5-lb7-zuordnung` | LP OS Biologie 2025: S. 9-10 |  |
| `os-bio-{hs,rs}-k5-lb5-evolutionsgedanke` | Einblick in den Evolutionsgedanken: Wirbeltiere, Mensch (Fossilien, Übergangsformen) | `biologie-klasse-5:bi-k5-lbw-saurier` | LP OS Biologie 2025: S. 9-10 | Teilabdeckung: Master behandelt Kriechtiere vergangener Zeiten (Fossilien). |
| `os-bio-{hs,rs}-k5-lb5-haltung` | Artgerechte Haltung von Tieren; menschliche Verhaltensweisen (Kindchenschema) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 9-10 | Der Master bi-k5-lbw-haltung ist im Wahlbereich 2 vergeben. |

**Wahlbereich 1: Vom Probieren zum Experimentieren** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 11)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k5-lbw1-untersuchen` | Möglichkeiten zur Untersuchung biologischer Phänomene: Aufgabenstellung, Vermutungen, praktisches Arbeiten, Vergleich mit den Vermutungen | `biologie-klasse-5:bi-k5-lb1-arbeitsweisen` | LP OS Biologie 2025: S. 11 |  |

**Wahlbereich 2: Heim- und Nutztiere** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 11)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k5-lbw2-haltung-nutzung` | Heim- und Nutztiere: Beobachten, Haltung und Nutzung durch den Menschen, Tierschutzgesetz | `biologie-klasse-5:bi-k5-lbw-haltung` | LP OS Biologie 2025: S. 11 | Master: Aquarium/Terrarium; Nutztiere nur teilweise. |

**Wahlbereich 3: Verhaltensweisen** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 11)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k5-lbw3-angeboren-erworben` | Angeborene und erworbene Verhaltensweisen: Prägung, Nachahmung, Lernverhalten (Beispiel Mensch) | `biologie-klasse-10:bi-k10-lb2-verhalten` | LP OS Biologie 2025: S. 11 | Vorsicht: Gym-Klasse 10; Reproduktionserfolg geht über den LP hinaus. |

#### Klasse 6 (HS und RS identisch)

**Samenpflanzen** (9 Ustd.; LP S. 12-13)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k6-lb1-artenreichtum` | Artenreichtum und Schönheit der Pflanzenwelt | `biologie-klasse-6:bi-k6-lb1-samenpflanzen` | LP OS Biologie 2025: S. 12-13 |  |
| `os-bio-{hs,rs}-k6-lb1-wurzel-spross` | Wurzel (Wasseraufnahme, Verankerung) und Sprossachse (Wassertransport, Stabilität) | `biologie-klasse-6:bi-k6-lb1-organe` | LP OS Biologie 2025: S. 12-13 |  |
| `os-bio-{hs,rs}-k6-lb1-laubblatt-fotosynthese` | Laubblatt – Wasserabgabe, Fotosynthese (Wortgleichung, Bedingungen) | `biologie-klasse-6:bi-k6-lb1-fotosynthese` | LP OS Biologie 2025: S. 12-13 |  |
| `os-bio-{hs,rs}-k6-lb1-bluete-bestaeubung` | Blüte – Fortpflanzung und Entwicklung, Bestäubungsformen | `biologie-klasse-6:bi-k6-lb1-bluete` | LP OS Biologie 2025: S. 12-13 |  |
| `os-bio-{hs,rs}-k6-lb1-samen-frucht` | Samen- und Fruchtbildung; experimenteller Nachweis von Stärke und Fett | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 12-13 | Kein Master. |
| `os-bio-{hs,rs}-k6-lb1-nutzung-bedeutung` | Nutzung und Bedeutung verschiedener Vertreter der Samenpflanzen beurteilen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 12-13 | Kein Master. |

**Pflanzenfamilien** (8 Ustd.; LP S. 13)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k6-lb2-vertreter-merkmale` | Zwei Pflanzenfamilien: Vertreter und typische Merkmale | `biologie-klasse-6:bi-k6-lb1-familien` | LP OS Biologie 2025: S. 13 | Master behandelt drei Familien; LP verlangt zwei. |
| `os-bio-{hs,rs}-k6-lb2-bluete-zerlegen` | Zerlegen einer Blüte, Betrachten mit der Lupe, zeichnerisches Darstellen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 13 | Kein Master. |
| `os-bio-{hs,rs}-k6-lb2-bestimmungsschluessel` | Arbeit mit dichotomen Bestimmungsschlüsseln, Herbarisieren | `biologie-klasse-6:bi-k6-lb1-bestimmung` | LP OS Biologie 2025: S. 13 | Blütendiagramm ist im LP nur Bemerkung (Wahlbereich 1). |
| `os-bio-{hs,rs}-k6-lb2-kultur-wildpflanzen` | Bedeutung der Pflanzenfamilien als Kultur- und Wildpflanzen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 13 | Kein Master. |

**Sporenpflanzen und Pilze** (6 Ustd.; LP S. 13)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k6-lb3-moose-farne` | Moose und Farne: äußerer Bau, Fortpflanzung durch Sporen, Bedeutung der Moose | `biologie-klasse-6:bi-k6-lb4-sporempflanzen` | LP OS Biologie 2025: S. 13 | Master enthält zusätzlich Pilze. |
| `os-bio-{hs,rs}-k6-lb3-pilze` | Pilze: äußerer Bau der Hutpilze, Fortpflanzung durch Sporen, Bedeutung der Pilze | `biologie-klasse-9:bi-k9-lbw-pilze` | LP OS Biologie 2025: S. 13 | Vorsicht: Gym-Klasse-9-Wahlbereich; Niveau prüfen (LP: nur äußerer Bau Hutpilze). |
| `os-bio-{hs,rs}-k6-lb3-vergleich-samen-sporen` | Samen- und Sporenpflanzen im Vergleich (Bau – Fortpflanzung – Bedeutung) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 13 | Kein Master. |

**Mikroskopie, Zellen und einzellige Lebewesen** (15 Ustd.; LP S. 14)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k6-lb4-mikroskop` | Aufbau des Lichtmikroskops und mikroskopische Arbeitstechniken | `biologie-klasse-6:bi-k6-lb5-mikroskop` | LP OS Biologie 2025: S. 14 | Master nennt auch Chloroplast/Vakuole. |
| `os-bio-{hs,rs}-k6-lb4-praeparieren-zeichnen` | Präparieren und Mikroskopieren von Dauer- und Frischpräparaten, mikroskopische Zeichnungen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 14 | Kein Master. |
| `os-bio-{hs,rs}-k6-lb4-zelle` | Zelle als Lebenseinheit: Zellbestandteile pflanzlicher und tierischer Zellen | `biologie-klasse-6:bi-k6-lb5-zellen` | LP OS Biologie 2025: S. 14 |  |
| `os-bio-{hs,rs}-k6-lb4-ernaehrung-zellteilung` | Autotrophe und heterotrophe Ernährung, Zellteilung und Wachstum | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 14 | Kein Master auf OS-Niveau. |
| `os-bio-{hs,rs}-k6-lb4-einzeller` | Je ein Vertreter tierischer und pflanzlicher Einzeller (z. B. Pantoffeltierchen, Chlorella) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 14 | Kein Master (bi-k6-lbw-pfuetze ist in Wahlbereich 2 vergeben). |
| `os-bio-{hs,rs}-k6-lb4-bakterien` | Organismengruppe Bakterien: Lebensraum, Formen und Größen, Bau der Bakterienzelle | `biologie-klasse-7:bi-k7-lb1-bakterien-bau` | LP OS Biologie 2025: S. 14 | Vorsicht: Master nutzt Begriffe wie Prokaryot (über den LP hinaus). |
| `os-bio-{hs,rs}-k6-lb4-bedeutung-einzeller` | Bedeutung einzelliger Lebewesen: Nahrungsmittelherstellung, Nahrungsbeziehungen, Krankheitserreger | `biologie-klasse-7:bi-k7-lbw-mikroben` | LP OS Biologie 2025: S. 14 |  |

**Wirbellose Tiere in ihren Lebensräumen** (12 Ustd.; LP S. 14-15)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k6-lb5-artenreichtum` | Einblick in den Artenreichtum wirbelloser Tiere | `biologie-klasse-6:bi-k6-lb2-wirbellose` | LP OS Biologie 2025: S. 14-15 |  |
| `os-bio-{hs,rs}-k6-lb5-regenwurm` | Regenwurm als Vertreter der Ringelwürmer: Körperbau, Fortbewegung, Ernährung, Fortpflanzung | `biologie-klasse-6:bi-k6-lb2-ringelwuermer` | LP OS Biologie 2025: S. 14-15 | Master nennt auch Blutegel. |
| `os-bio-{hs,rs}-k6-lb5-insekten-bau` | Insekten: Körpergliederung, unvollständige und vollständige Verwandlung | `biologie-klasse-6:bi-k6-lb2-insekten` | LP OS Biologie 2025: S. 14-15 | Master nennt Chitin. |
| `os-bio-{hs,rs}-k6-lb5-insekten-vielfalt` | Vielfalt und Bedeutung der Insekten (Differenzierung: Beinformen, Mundwerkzeuge) | `biologie-klasse-6:bi-k6-lb2-ordnungen` | LP OS Biologie 2025: S. 14-15 |  |
| `os-bio-{hs,rs}-k6-lb5-bienenstaat` | Bienenstaat | `biologie-klasse-6:bi-k6-lb2-honigbiene` | LP OS Biologie 2025: S. 14-15 | Master nennt Schwänzeltanz (im LP nicht verlangt). |
| `os-bio-{hs,rs}-k6-lb5-insektenschutz` | Zum Schutz und zur Bekämpfung von Insekten positionieren | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 14-15 | Kein Master. |
| `os-bio-{hs,rs}-k6-lb5-parasiten` | Körperbau und parasitäre Lebensweise: Außen- und Innenparasiten, Gesundheitsgefährdung | `biologie-klasse-6:bi-k6-lb2-parasiten`, `biologie-klasse-6:bi-k6-lb2-rundwuermer` | LP OS Biologie 2025: S. 14-15 |  |

**Wahlbereich 1: Bedeutung der Nutzpflanzen** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 16)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k6-lbw1-betrachten-untersuchen` | Betrachten und Untersuchen von Nutzpflanzen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 16 | Kein Master. |
| `os-bio-{hs,rs}-k6-lbw1-nutzung` | Nutzung der Pflanzen durch den Menschen | `biologie-klasse-6:bi-k6-lbw-heilen` | LP OS Biologie 2025: S. 16 | Teilabdeckung: Master behandelt Heilpflanzen. |

**Wahlbereich 2: Mikroorganismen** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 16)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k6-lbw2-heuaufguss` | Mannigfaltigkeit einzelliger Organismen: Heuaufguss, Mikroskopieren von Wasserproben und Waldböden, Zeichnen | `biologie-klasse-6:bi-k6-lbw-pfuetze` | LP OS Biologie 2025: S. 16 |  |

**Wahlbereich 3: Beobachten und Untersuchen wirbelloser Tiere** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 16)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k6-lbw3-formenvielfalt` | Formenvielfalt und Schönheit weiterer Gruppen wirbelloser Tiere (Weichtiere, Spinnentiere, Krebstiere) | `biologie-klasse-6:bi-k6-lb2-spinnen`, `biologie-klasse-6:bi-k6-lb2-krebstiere`, `biologie-klasse-6:bi-k6-lbw-weichtiere` | LP OS Biologie 2025: S. 16 |  |
| `os-bio-{hs,rs}-k6-lbw3-verhaltensweisen` | Typische Verhaltensweisen wirbelloser Tiere | `biologie-klasse-6:bi-k6-lbw-spinnen`, `biologie-klasse-6:bi-k6-lbw-schnecken` | LP OS Biologie 2025: S. 16 |  |

#### Klasse 7 (HS und RS identisch)

**Bau und Funktion des menschlichen Körpers** (25 Ustd.; LP S. 17-19)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k7-lb1-komplexitaetsebenen` | Gewebe, Organ, Organsystem, Organismus (Mensch als vielzelliges Lebewesen) | `biologie-klasse-9:bi-k9-lb1-organisation` | LP OS Biologie 2025: S. 17-19 | Gym-Klasse 9 (Zelle/Gewebe/Organ); Niveau prüfen. |
| `os-bio-{hs,rs}-k7-lb1-geschlechtsorgane` | Bau und Funktion der Geschlechtsorgane; Bedeutung von Sexualität und Fortpflanzung; Gesunderhaltung und Hygiene | `biologie-klasse-8:bi-k8-lb2-geschlechtsorgane`, `biologie-klasse-8:bi-k8-lb2-sexualitaet` | LP OS Biologie 2025: S. 17-19 | Gym-Klasse 8. |
| `os-bio-{hs,rs}-k7-lb1-menstruationszyklus` | Menstruationszyklus | `biologie-klasse-8:bi-k8-lb2-zyklus` | LP OS Biologie 2025: S. 17-19 | Vorsicht: Hormonanteil des Masters geht über den LP hinaus. |
| `os-bio-{hs,rs}-k7-lb1-schwangerschaft-geburt` | Schwangerschaft und Geburt | `biologie-klasse-8:bi-k8-lb2-schwangerschaft` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-verhuetung` | Möglichkeiten der Empfängnisverhütung | `biologie-klasse-8:bi-k8-lb2-verantwortung` | LP OS Biologie 2025: S. 17-19 | Master enthält auch STI/Konsens. |
| `os-bio-{hs,rs}-k7-lb1-sti` | Sexuell übertragbare Krankheiten: Hepatitis, AIDS | `biologie-klasse-8:bi-k8-lb2-sti` | LP OS Biologie 2025: S. 17-19 | Syphilis/Tripper nur Differenzierung. |
| `os-bio-{hs,rs}-k7-lb1-vielfalt-praevention` | Sexuelle und geschlechtliche Vielfalt; Prävention sexuellen Missbrauchs (Bemerkungen) | `biologie-klasse-8:bi-k8-lb2-vielfalt` | LP OS Biologie 2025: S. 17-19 | Sensibles Thema; LP-Bemerkung, Aufgabenwortlaut vor Aktivierung prüfen. |
| `os-bio-{hs,rs}-k7-lb1-individualentwicklung` | Phasen der Individualentwicklung | `biologie-klasse-8:bi-k8-lb2-entwicklung` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-verhalten-lernen` | Verhalten als Ergebnis von Angeborenem und Erworbenem, Nachahmung, Lernverhalten | `biologie-klasse-10:bi-k10-lbw-lernen` | LP OS Biologie 2025: S. 17-19 | Vorsicht: Gym-Klasse-10-Wahlbereich (Lernen und Gedächtnis); Niveau prüfen. |
| `os-bio-{hs,rs}-k7-lb1-naehrstoffe` | Nährstoffgruppen und weitere Bestandteile der Nahrung, bewusste Ernährung | `biologie-klasse-7:bi-k7-lb3-naehrstoffe`, `biologie-klasse-7:bi-k7-lb3-ernaehrung` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-essstoerungen` | Ernährungsweisen und Essstörungen (Fett- und Magersucht, Bulimie; Bemerkung) | `biologie-klasse-7:bi-k7-lb3-ernaehrungsformen` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-verdauung` | Bau und Funktion der Verdauungsorgane, Verdauungsvorgänge und Resorption | `biologie-klasse-7:bi-k7-lb3-organe` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-enzyme` | Begriffsverständnis Enzyme; SE Löslichkeit Stärke – Traubenzucker | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 17-19 | Master organe nennt Enzyme nur beiläufig und ist in „verdauung“ vergeben. |
| `os-bio-{hs,rs}-k7-lb1-atmungsorgane` | Bau und Funktion der Atmungsorgane | `biologie-klasse-7:bi-k7-lb3-atmung`, `biologie-klasse-7:bi-k7-lb3-lunge` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-gasaustausch` | Gasaustausch in den Lungenbläschen | `biologie-klasse-7:bi-k7-lb3-gasaustausch` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-atmungsnachweis` | SE: Nachweis der Abgabe von Kohlenstoffdioxid und Wasser | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 17-19 | Kein Master. |
| `os-bio-{hs,rs}-k7-lb1-rauchen` | Schädlichkeit des Rauchens | `biologie-klasse-7:bi-k7-lb3-organe-schutz` | LP OS Biologie 2025: S. 17-19 | Master enthält auch Hautkrebs/Organspende (über den LP hinaus). |
| `os-bio-{hs,rs}-k7-lb1-herz-gefaesse` | Bau und Funktionen von Herz und Blutgefäßen | `biologie-klasse-7:bi-k7-lb2-herz`, `biologie-klasse-7:bi-k7-lb2-gefaesse` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-kreislauf-gesundheit` | Gefährdung und Gesunderhaltung des Kreislaufsystems | `biologie-klasse-7:bi-k7-lb2-kreislauf-gesundheit` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-blut` | Zusammensetzung und Funktionen des Blutes | `biologie-klasse-7:bi-k7-lb2-blut` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-blutgruppen` | Blutgruppen, Blutübertragungen, Blutspende (Rhesusfaktor nur Differenzierung) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 17-19 | Master bi-k10-lb1-blutgruppen ist in Kl. 10 (Vererbung der Blutgruppen) vergeben. |
| `os-bio-{hs,rs}-k7-lb1-infektion` | Infektion: Verlauf von Infektionskrankheiten, Vermeidung | `biologie-klasse-7:bi-k7-lb1-hygiene` | LP OS Biologie 2025: S. 17-19 |  |
| `os-bio-{hs,rs}-k7-lb1-immunisierung` | Immunität und Immunisierung: Schutz- und Heilimpfung | `biologie-klasse-7:bi-k7-lb2-immun` | LP OS Biologie 2025: S. 17-19 |  |

**Wahlbereich 1: Gesunderhaltung des Atmungssystems** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 20)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k7-lbw1-lebensweise-atmung` | Zusammenhang zwischen Lebensweise und Leistungsfähigkeit (Atemübungen, Atemfrequenz) | `biologie-klasse-7:bi-k7-lb3-atemmechanik` | LP OS Biologie 2025: S. 20 | Master enthält auch Zwerchfell/Brust-/Bauchatmung. |
| `os-bio-{hs,rs}-k7-lbw1-luftschadstoffe` | Schutzmaßnahmen vor Luftschadstoffen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 20 | Kein Master. |

**Wahlbereich 2: Gesunderhaltung von Herz und Kreislaufsystem** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 20)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k7-lbw2-herz-kreislauf-vorbeugung` | Vermeidung von Herz-Kreislauf-Erkrankungen: Risikofaktoren, Messen des Pulses, Vorbeugemaßnahmen | `biologie-klasse-7:bi-k7-lb2-puls-blutdruck` | LP OS Biologie 2025: S. 20 | Blutdruck ist im LP nicht genannt. |

**Wahlbereich 3: Stärkung des Immunsystems** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 20)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k7-lbw3-immunsystem-staerken` | Vorbeugung vor Infektionskrankheiten: Lebensweise und Gesundheit, Stärkung der Körperabwehr | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 20 | Kein Master (bi-k7-lb2-immun und bi-k7-lb1-hygiene sind in LB 1 vergeben). |

#### Klasse 8 (HS und RS identisch)

**Bau und Funktionen des menschlichen Körpers** (25 Ustd.; LP S. 21-23)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k8-lb1-knochen` | Stütz- und Bewegungssystem: Skelett, Knochen (Arten, Bau, Zusammensetzung) | `biologie-klasse-7:bi-k7-lb4-skelett` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-gelenke` | Gelenke (Arten, allgemeiner Bau, Funktionsmodell) | `biologie-klasse-7:bi-k7-lb4-gelenke` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-muskulatur` | Muskulatur (Mikroskopieren von Muskelzellen) | `biologie-klasse-7:bi-k7-lb4-muskeln` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-zellatmung` | Zellatmung als energieliefernder Vorgang (Wortgleichung, Bedingungen, Zellbestandteil) | `biologie-klasse-9:bi-k9-lb1-zellatmung` | LP OS Biologie 2025: S. 21-23 | Vorsicht: Gym-Klasse 9; ATP/Dissimilation gehen über den LP hinaus (LP: Wortgleichung). |
| `os-bio-{hs,rs}-k8-lb1-haltung-belastung` | Auswirkungen von Verhaltensweisen auf das Stütz- und Bewegungssystem: körperliche Betätigung, Über- und Fehlbelastung | `biologie-klasse-7:bi-k7-lb4-haltung` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-erste-hilfe` | Maßnahmen der Ersten Hilfe (Verstauchung, Prellung, Bruch, Zerrung) | `biologie-klasse-8:bi-k8-lbw-erste-hilfe` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-haut` | Haut als vielseitiges Organ: Bau und Funktion der äußeren Haut (SE Wasserabgabe) | `biologie-klasse-8:bi-k8-lb1-haut` | LP OS Biologie 2025: S. 21-23 | Master behandelt die Haut als Sinnesorgan (Tastsinn, Schmerz); Teilabdeckung. |
| `os-bio-{hs,rs}-k8-lb1-ausscheidung` | Bedeutung der Ausscheidung: Ausscheidungsorgane, ausgeschiedene Stoffe, Gesunderhaltung | `biologie-klasse-7:bi-k7-lb3-haut-niere` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-sinne-reize` | Sinneszellen, Sinnesorgane, Sinne und Reize | `biologie-klasse-8:bi-k8-lb1-sinne` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-auge` | Auge: Bau und Funktionsweise (Ohr nur Differenzierung) | `biologie-klasse-8:bi-k8-lb1-auge-ohr` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-auge-anpassung` | Anpassungen des Auges (SE), Sehfehler | `biologie-klasse-8:bi-k8-lb1-auge-akkommodation` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-zentralnervensystem` | Zentralnervensystem: Überblick Gehirn und Rückenmark | `biologie-klasse-8:bi-k8-lb1-gehirn` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-nervenzellen-reflex` | Bau und Funktion von Nervenzellen; Reflexbogen und Reflexe | `biologie-klasse-8:bi-k8-lb1-nerv-reflex` | LP OS Biologie 2025: S. 21-23 | Vorsicht: Synapse geht über den LP hinaus. |
| `os-bio-{hs,rs}-k8-lb1-hormonsystem` | Hormonsystem: Überblick Hormondrüsen, Regulationswirkung eines Hormons | `biologie-klasse-8:bi-k8-lb1-hormone` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-blutzucker` | Blutzuckerhormone, Ernährungsweise, Diabetes (Regelkreis nur Differenzierung) | `biologie-klasse-8:bi-k8-lb1-blutzucker` | LP OS Biologie 2025: S. 21-23 | Vorsicht: Glucagon/Homöostase gehen über den LP hinaus. |
| `os-bio-{hs,rs}-k8-lb1-vegetatives-nervensystem` | Vegetatives Nervensystem (Differenzierung) | `biologie-klasse-8:bi-k8-lb1-vegetativ` | LP OS Biologie 2025: S. 21-23 | LP: nur Differenzierungshinweis. |
| `os-bio-{hs,rs}-k8-lb1-sucht` | Nervensystem – Drogenmissbrauch, Suchtverhalten | `biologie-klasse-8:bi-k8-lb1-sucht` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-stress` | Auswirkungen von Stress, Stressbewältigung | `biologie-klasse-8:bi-k8-lb1-nerv-gesundheit` | LP OS Biologie 2025: S. 21-23 |  |
| `os-bio-{hs,rs}-k8-lb1-ef-information` | Erschließungsfeld (EF) Information: Signale senden und auf Signale reagieren | `biologie-klasse-5:bi-k5-lb6-saeuger-sinne` | LP OS Biologie 2025: S. 21-23 | Gym-Klasse 5 (Sinne und Kommunikation); Teilabdeckung. |

**Wahlbereich 1: Gesunderhaltung der Haut** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 23)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k8-lbw1-hautpflege` | Möglichkeiten der Hautpflege: Lebensweise und Hautbeschaffenheit | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 23 | Kein Master. |

**Wahlbereich 2: Gesunderhaltung von Skelett und Muskulatur** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 23)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k8-lbw2-fitness` | Steigerung der körperlichen Leistungsfähigkeit: Ernährung, Bewegung, Fitness; Übungen zur Muskulaturstärkung | `biologie-klasse-7:bi-k7-lbw-fitness` | LP OS Biologie 2025: S. 23 |  |

**Wahlbereich 3: Bewältigen von Stress** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 23)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k8-lbw3-stressabbau` | Techniken zum Stressabbau vorstellen und üben | `biologie-klasse-8:bi-k8-lbw-stress` | LP OS Biologie 2025: S. 23 |  |

#### Klasse 9 (HS und RS identisch)

**Grundlagen der Ökologie** (13 Ustd.; LP S. 24-25)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k9-lb1-lebensraeume` | Einblick in die Vielfalt der Lebensräume | `biologie-klasse-9:bi-k9-lb2-oekosystem` | LP OS Biologie 2025: S. 24-25 |  |
| `os-bio-{hs,rs}-k9-lb1-oekosystem-wald` | Ökosystem Wald: Schichten und Lebewesen | `biologie-klasse-6:bi-k6-lb4-wald`, `biologie-klasse-6:bi-k6-lb4-nahrung` | LP OS Biologie 2025: S. 24-25 | Gym-Klasse 6. |
| `os-bio-{hs,rs}-k9-lb1-umweltfaktoren` | Wechselwirkung abiotischer und biotischer Umweltfaktoren: Licht, jahreszeitliche Veränderungen, Toleranzbereich, Konkurrenz | `biologie-klasse-9:bi-k9-lb2-faktoren` | LP OS Biologie 2025: S. 24-25 | Master nennt auch Symbiose (nicht im LP). |
| `os-bio-{hs,rs}-k9-lb1-begriffe` | Begriffsverständnis Art, Population, Ökosystem | `biologie-klasse-9:bi-k9-lb2-population` | LP OS Biologie 2025: S. 24-25 | Vorsicht: Tragfähigkeit/Nische gehen über den LP hinaus. |
| `os-bio-{hs,rs}-k9-lb1-nahrungsnetze` | Nahrungsnetze, Nahrungspyramiden; Produzent, Konsument, Reduzent | `biologie-klasse-9:bi-k9-lb2-nahrungskette` | LP OS Biologie 2025: S. 24-25 |  |
| `os-bio-{hs,rs}-k9-lb1-stoffkreislauf-energiefluss` | Stoffkreislauf und Energiefluss | `biologie-klasse-9:bi-k9-lb2-stoffkreis` | LP OS Biologie 2025: S. 24-25 |  |
| `os-bio-{hs,rs}-k9-lb1-messen-umweltfaktoren` | Experimentelles Ermitteln zweier abiotischer Umweltfaktoren und Protokollieren | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 24-25 | Kein Master. |
| `os-bio-{hs,rs}-k9-lb1-eingriffe-wald` | Zu Eingriffen des Menschen und deren Auswirkungen auf das Ökosystem Wald positionieren | `biologie-klasse-6:bi-k6-lb4-waldschutz` | LP OS Biologie 2025: S. 24-25 | Gym-Klasse 6. |
| `os-bio-{hs,rs}-k9-lb1-ef-wechselwirkungen` | Erschließungsfeld (EF) Wechselwirkungen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 24-25 | Methodisches Lernziel; kein Master. |

**Grundlagen der Genetik** (12 Ustd.; LP S. 25-26)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k9-lb2-chromosomen-dna` | Zelluläre Grundlagen der Vererbung: Bau und Funktion von Chromosomen und DNA | `biologie-klasse-10:bi-k10-lb1-dna` | LP OS Biologie 2025: S. 25-26 |  |
| `os-bio-{hs,rs}-k9-lb2-zellteilung` | Zellteilungsvorgänge Mitose und Meiose (Bedeutung, Chromosomensatz) | `biologie-klasse-10:bi-k10-lb1-mutation-meiose` | LP OS Biologie 2025: S. 25-26 | Master enthält auch Mutation (Teilabdeckung von „mutation-modifikation“). |
| `os-bio-{hs,rs}-k9-lb2-mutation-modifikation` | Mutagene – Mutationen; Umweltfaktoren – Modifikationen; Vielfalt als Folge | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 25-26 | Master mutation-meiose ist in „zellteilung“ vergeben; Modifikationen fehlen im Master. |
| `os-bio-{hs,rs}-k9-lb2-zuechtung` | Anwendung genetischer Kenntnisse: Züchtung | `biologie-klasse-10:bi-k10-lb1-zuechtung` | LP OS Biologie 2025: S. 25-26 | Master enthält auch Gentechnik. |
| `os-bio-{hs,rs}-k9-lb2-genetische-krankheiten` | Humangenetik: Erscheinungsbilder von zwei genetisch bedingten Krankheiten | `biologie-klasse-10:bi-k10-lb1-erbkrankheiten` | LP OS Biologie 2025: S. 25-26 |  |
| `os-bio-{hs,rs}-k9-lb2-humangenetik-vergleich` | Vergleich genetisch bedingter Krankheiten mit Infektionskrankheiten | `biologie-klasse-10:bi-k10-lb1-humangenetik` | LP OS Biologie 2025: S. 25-26 | Vorsicht: Stammbaumanalyse/Ethik gehen über den LP hinaus. |

**Wahlbereich 1: Lernen am Computer** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 26)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k9-lbw1-software-genetik` | Anwenden von Software bei der Bearbeitung genetischer Themen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 26 | Kein Master. |

**Wahlbereich 2: Biologie in den Medien** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 26)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k9-lbw2-medien` | Darstellungen biologischer Themen in den Medien beurteilen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 26 | Kein Master. |

**Wahlbereich 3: Pflanzen und Tiere eines Ökosystems** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 26)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-{hs,rs}-k9-lbw3-oekosystem-pflanzen-tiere` | Aufbau eines weiteren Ökosystems: charakteristische Pflanzen und Tiere | `biologie-klasse-9:bi-k9-lbw-wiese` | LP OS Biologie 2025: S. 26 | Teilabdeckung: Master behandelt die Wiese. |
| `os-bio-{hs,rs}-k9-lbw3-einfache-nahrungsnetze` | Einfache Nahrungsnetze im Ökosystem (Zeigerarten, Messen von Umweltfaktoren) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 26 | Kein Master (bi-k9-lb2-nahrungskette ist in LB 1 vergeben). |

## Profil 2 (Realschulbildungsgang): zusätzlich Klasse 10

Nur im Pack oberschule-sachsen-rs-biologie (IDs `os-bio-rs-k10-…`).

#### Klasse 10 (nur RS)

**Grundlagen der Genetik** (12 Ustd.; LP S. 27-28)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-rs-k10-lb1-mendel` | Leben und Wirken Mendels; 1. und 2. Mendelsche Regel (dominant-rezessiv, intermediär), Bedeutung der 3. Regel | `biologie-klasse-10:bi-k10-lb1-mendel` | LP OS Biologie 2025: S. 27-28 |  |
| `os-bio-rs-k10-lb1-geschlecht` | Vererbung des Geschlechts | `biologie-klasse-10:bi-k10-lb1-geschlecht` | LP OS Biologie 2025: S. 27-28 |  |
| `os-bio-rs-k10-lb1-blutgruppen` | Vererbung der Blutgruppen | `biologie-klasse-10:bi-k10-lb1-blutgruppen` | LP OS Biologie 2025: S. 27-28 | Vorsicht: Rhesus/Allel-Notation prüfen (Rhesus im OS-LP nur Differenzierung, Kl. 7). |
| `os-bio-rs-k10-lb1-gentechnik` | Zu einem gentechnischen Verfahren positionieren | `biologie-klasse-10:bi-k10-lbw-transgen` | LP OS Biologie 2025: S. 27-28 | Gym-Wahlbereich; Niveau prüfen. |
| `os-bio-rs-k10-lb1-ef-genetik` | Geeignete Erschließungsfelder (EF) auf Kenntnisse der Genetik anwenden | `biologie-klasse-10:bi-k10-lb1-genetik` | LP OS Biologie 2025: S. 27-28 | Überblicks-Master; Teilabdeckung. |

**Grundlagen der Evolution** (15 Ustd.; LP S. 28)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-rs-k10-lb2-darwin-lamarck` | Leistungen Charles Darwins; Vergleich mit den Vorstellungen eines anderen Wissenschaftlers (Lamarck) | `biologie-klasse-10:bi-k10-lb2-evolutionstheorie` | LP OS Biologie 2025: S. 28 |  |
| `os-bio-rs-k10-lb2-belege` | Belege zur Evolution: Fossilien, eine Übergangsform | `biologie-klasse-10:bi-k10-lb2-evolutionsbelege` | LP OS Biologie 2025: S. 28 |  |
| `os-bio-rs-k10-lb2-evolutionsfaktoren` | Zusammenwirken der Evolutionsfaktoren | `biologie-klasse-10:bi-k10-lb2-selektion`, `biologie-klasse-10:bi-k10-lb2-artenvielfalt` | LP OS Biologie 2025: S. 28 |  |
| `os-bio-rs-k10-lb2-spezialisierung-homologie` | Vergleichendes Betrachten von Wirbeltieren: Spezialisierung – homologe Organe | `biologie-klasse-10:bi-k10-lb2-spezialisierung` | LP OS Biologie 2025: S. 28 |  |
| `os-bio-rs-k10-lb2-rudimentaere-organe` | Rückbildung – rudimentäre Organe | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 28 | Kein Master. |
| `os-bio-rs-k10-lb2-hoeherentwicklung` | Höherentwicklung (Progression) | `biologie-klasse-10:bi-k10-lb2-progression` | LP OS Biologie 2025: S. 28 |  |
| `os-bio-rs-k10-lb2-wasser-land` | Übergang Wasser – Land | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 28 | Kein Master. |
| `os-bio-rs-k10-lb2-mensch-menschenaffe` | Vergleich Mensch und Menschenaffe | `biologie-klasse-10:bi-k10-lb3-menschenaffen` | LP OS Biologie 2025: S. 28 |  |
| `os-bio-rs-k10-lb2-entwicklungsetappen` | Überblick über Entwicklungsetappen des Menschen (genetische Gemeinsamkeiten, Angepasstheit an das Klima) | `biologie-klasse-10:bi-k10-lb3-homininen`, `biologie-klasse-10:bi-k10-lb3-mensch` | LP OS Biologie 2025: S. 28 | Master nennt Australopithecus bis Neandertaler (Detailtiefe prüfen). |
| `os-bio-rs-k10-lb2-kulturelle-evolution` | Kulturelle Evolution: Sprache, Kulturen (Antirassismus als Gebot des Humanismus) | `biologie-klasse-10:bi-k10-lb3-kultur` | LP OS Biologie 2025: S. 28 |  |

**Biologische Probleme der Globalisierung** (13 Ustd.; LP S. 29)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-rs-k10-lb3-klimawandel` | Folgen menschlicher Eingriffe in Ökosysteme: Folgen des Klimawandels (Kohlenstoffkreislauf) | `biologie-klasse-9:bi-k9-lb2-klima` | LP OS Biologie 2025: S. 29 |  |
| `os-bio-rs-k10-lb3-eingriffe-oekosysteme` | Weitere Eingriffe des Menschen in Ökosysteme beurteilen (Umweltschutz, Verhalten) | `biologie-klasse-9:bi-k9-lb2-gewaesser-mensch` | LP OS Biologie 2025: S. 29 | Teilabdeckung: Master behandelt Gewässer (Eutrophierung, Abwasser). |
| `os-bio-rs-k10-lb3-krankheiten-ausbreitung` | Menschliches Verhalten und Ausbreitung von Krankheiten (Massentourismus, Seuchen, WHO) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 29 | Kein Master. |
| `os-bio-rs-k10-lb3-berufsbilder` | Einblick in Berufsbilder mit dem Grundlagenschwerpunkt Biologie | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 29 | Kein Master. |
| `os-bio-rs-k10-lb3-bestimmen-samenpflanzen` | Arbeitstechnik: Bestimmen von Samenpflanzen (dichotome Bestimmungsschlüssel) | `biologie-klasse-9:bi-k9-lb1-bestimmung` | LP OS Biologie 2025: S. 29 |  |
| `os-bio-rs-k10-lb3-mikroskopieren-praeparate` | Arbeitstechnik: Anfertigen von Frischpräparaten, Mikroskopieren und Zeichnen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 29 | Kein Master. |
| `os-bio-rs-k10-lb3-experimentieren-diagramme` | Experimentieren und Protokollieren (digitale Messwerterfassung), Arbeit mit Diagrammen und Wertetabellen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 29 | Kein Master. |

**Wahlbereich 1: Nachbilden von Fossilien** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 29)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-rs-k10-lbw1-fossilien-modelle` | Fossilienmodelle herstellen (Abdruck, Versteinerung, Einschluss) | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 29 | Kein Master. |

**Wahlbereich 2: Lernen am Computer I** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 29)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-rs-k10-lbw2-software-genetik` | Anwenden von Software bei der Bearbeitung genetischer Themen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 29 | Kein Master. |

**Wahlbereich 3: Lernen am Computer II** (Wahlbereich, 2 Wochen je Klassenstufe; LP S. 29)

| Pack-Thema-ID | Titel (LP-Inhalt) | Master-Quellen | Lehrplan-Quelle | Bemerkung |
|---|---|---|---|---|
| `os-bio-rs-k10-lbw3-software-evolution` | Anwenden von Software bei der Bearbeitung evolutionsbiologischer Themen | **Platzhalter** (`sources: []`) | LP OS Biologie 2025: S. 29 | Kein Master. |

## Ungenutzte Master-Themen K5-K10 (RS-Pack, 37 von 181)

Im HS-Pack sind zusätzlich 18 Master ungenutzt, die nur das RS-Pack in Kl. 10 verwendet (bi-k10-lb1-mendel, -geschlecht, -blutgruppen, -genetik, bi-k10-lbw-transgen, bi-k10-lb2-evolutionstheorie, -evolutionsbelege, -selektion, -artenvielfalt, -spezialisierung, -progression, bi-k10-lb3-menschenaffen, -homininen, -mensch, -kultur, bi-k9-lb2-klima, bi-k9-lb2-gewaesser-mensch, bi-k9-lb1-bestimmung).

| Master-Thema (RS-Pack) | Grund |
|---|---|
| `biologie-klasse-5:bi-k5-lbw-winter` | Inhalt steht nicht im OS-LP |
| `biologie-klasse-6:bi-k6-lb1-baeume` | Bäume/Holz: im OS-LP nicht genannt |
| `biologie-klasse-6:bi-k6-lb2-nesseltiere` | Hohltiere: im OS-LP nicht genannt (nur Ringelwürmer, Insekten, Weichtiere/Spinnentiere/Krebstiere im Wahlbereich) |
| `biologie-klasse-6:bi-k6-lb2-insekten-atmung` | Tracheenatmung: im OS-LP nicht verlangt (nur Körpergliederung/Verwandlung) |
| `biologie-klasse-6:bi-k6-lb3-systematik` | Inhalt steht nicht im OS-LP |
| `biologie-klasse-6:bi-k6-lb3-skelett-vergleich` | Inhalt steht nicht im OS-LP |
| `biologie-klasse-6:bi-k6-lb3-atmung-vergleich` | Inhalt steht nicht im OS-LP |
| `biologie-klasse-6:bi-k6-lb3-fortpflanzung-formen` | Inhalt steht nicht im OS-LP |
| `biologie-klasse-6:bi-k6-lb5-zelltheorie` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-6:bi-k6-lb5-organellen-energie` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-6:bi-k6-lbw-muscheln` | Zusätzlicher Weichtier-Master; im OS-LP nur Weichtiere allgemein (Wahlbereich 3, Kl. 6); als weitere Quelle für Kl. 6 WB 3 nutzbar |
| `biologie-klasse-6:bi-k6-lbw-kopffuesser` | Zusätzlicher Weichtier-Master; im OS-LP nur Weichtiere allgemein (Wahlbereich 3, Kl. 6); als weitere Quelle für Kl. 6 WB 3 nutzbar |
| `biologie-klasse-7:bi-k7-lb1-mikroben` | Überblick Bakterien und Viren; Viren nicht im OS-LP, Bakterien über bi-k7-lb1-bakterien-bau abgedeckt |
| `biologie-klasse-7:bi-k7-lb1-viren` | Viren sind im OS-LP nicht Lerninhalt (nur HIV/Hepatitis als STI, Kl. 7 LB 1) |
| `biologie-klasse-7:bi-k7-lbw-ernaehrung-persoenlichkeit` | Inhalt steht nicht im OS-LP |
| `biologie-klasse-8:bi-k8-lb1-hypophyse` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-8:bi-k8-lbw-sinne` | Inhalt steht nicht im OS-LP |
| `biologie-klasse-9:bi-k9-lb1-pflanzen` | über OS-Niveau (Gym-Pflanzenphysiologie; OS behandelt Fotosynthese/Wassertransport in Kl. 6, LB 1) |
| `biologie-klasse-9:bi-k9-lb1-fotosynthese` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-9:bi-k9-lb1-blatt` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-9:bi-k9-lb1-wasser` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-9:bi-k9-lb1-wurzel-spross` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-9:bi-k9-lb1-bluete` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-9:bi-k9-lb1-organellen` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-9:bi-k9-lb1-stoffwechsel` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-9:bi-k9-lb2-wald-gewaesser` | Gewässer-Anteil nicht im OS-LP (Wald über bi-k6-lb4-wald abgedeckt) |
| `biologie-klasse-9:bi-k9-lb2-stickstoff` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-9:bi-k9-lb2-gewaesser` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-9:bi-k9-lb2-sukzession` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-9:bi-k9-lbw-bier` | Inhalt steht nicht im OS-LP |
| `biologie-klasse-10:bi-k10-lb1-replikation` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-10:bi-k10-lb1-proteinsynthese` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-10:bi-k10-lb1-dna-entdeckung` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-10:bi-k10-lb2-artbildung` | über OS-Niveau (Gym-Vertiefung) |
| `biologie-klasse-10:bi-k10-lb3-methoden` | Methoden (Fossilien, Homologie, DNA, Bipedie): OS-LP nennt nur Fossilien/Übergangsform; als Reserve für Kl. 10 WB 1 (Fossilien) prüfbar |
| `biologie-klasse-10:bi-k10-lb3-erdzeit` | Erdzeitalter: im OS-LP nicht genannt |
| `biologie-klasse-10:bi-k10-lbw-leben` | Inhalt steht nicht im OS-LP |

## Platzhalter mit Lehrplaninhalt (Eingabe für einen späteren Ergänzungspool)

Alle Themen mit `sources: []`. Der LP-Inhalt steht in der Spalte "LP-Inhalt" (nur aus dem Lehrplan-PDF). HS: 31 Platzhalter (Kl. 5-9); RS: 31 + 9 in Kl. 10 = 40.

| Pack-Thema-ID | Stelle | LP-Inhalt | LP-Seite |
|---|---|---|---|
| `os-bio-{hs,rs}-k5-lb1-einblick-biologie` | Kl. 5, Merkmale des Lebens | Einblick in den Gegenstand der Biologie (Nutzen für Gesundheit und Umweltschutz) | S. 7 |
| `os-bio-{hs,rs}-k5-lb2-verhalten` | Kl. 5, Fische – Wirbeltiere in ihrem Lebensraum | Verhalten: Paarungs-, Schwarm-, Wander- und Fortpflanzungsverhalten | S. 7-8 |
| `os-bio-{hs,rs}-k5-lb2-gewaesserschutz` | Kl. 5, Fische – Wirbeltiere in ihrem Lebensraum | Maßnahmen zum Gewässerschutz beurteilen: Nahrungsketten, Reinhaltung der Gewässer, Artenschutz | S. 7-8 |
| `os-bio-{hs,rs}-k5-lb2-ef-vielfalt-bau` | Kl. 5, Fische – Wirbeltiere in ihrem Lebensraum | Erschließungsfeld (EF) Vielfalt sowie Bau und Funktion am Beispiel der Fische | S. 7-8 |
| `os-bio-{hs,rs}-k5-lb3-bestimmen-lurche` | Kl. 5, Lurche und Kriechtiere – Wirbeltiere in ihren Lebensräumen | Bestimmen von Lurchen (erstes Vertrautmachen mit dichotomen Bestimmungsschlüsseln) | S. 8-9 |
| `os-bio-{hs,rs}-k5-lb3-verhalten` | Kl. 5, Lurche und Kriechtiere – Wirbeltiere in ihren Lebensräumen | Verhalten (Krötenwanderung, Beutefangverhalten) | S. 8-9 |
| `os-bio-{hs,rs}-k5-lb3-ef-angepasstheit` | Kl. 5, Lurche und Kriechtiere – Wirbeltiere in ihren Lebensräumen | Erschließungsfeld (EF) Angepasstheit | S. 8-9 |
| `os-bio-{hs,rs}-k5-lb4-ef-fortpflanzung` | Kl. 5, Vögel – Wirbeltiere in ihren Lebensräumen | Erschließungsfeld (EF) Fortpflanzung (geschlechtliche und ungeschlechtliche Erzeugung von Nachkommen) | S. 9 |
| `os-bio-{hs,rs}-k5-lb5-haltung` | Kl. 5, Säugetiere – Wirbeltiere in ihren Lebensräumen | Artgerechte Haltung von Tieren; menschliche Verhaltensweisen (Kindchenschema) | S. 9-10 |
| `os-bio-{hs,rs}-k6-lb1-samen-frucht` | Kl. 6, Samenpflanzen | Samen- und Fruchtbildung; experimenteller Nachweis von Stärke und Fett | S. 12-13 |
| `os-bio-{hs,rs}-k6-lb1-nutzung-bedeutung` | Kl. 6, Samenpflanzen | Nutzung und Bedeutung verschiedener Vertreter der Samenpflanzen beurteilen | S. 12-13 |
| `os-bio-{hs,rs}-k6-lb2-bluete-zerlegen` | Kl. 6, Pflanzenfamilien | Zerlegen einer Blüte, Betrachten mit der Lupe, zeichnerisches Darstellen | S. 13 |
| `os-bio-{hs,rs}-k6-lb2-kultur-wildpflanzen` | Kl. 6, Pflanzenfamilien | Bedeutung der Pflanzenfamilien als Kultur- und Wildpflanzen | S. 13 |
| `os-bio-{hs,rs}-k6-lb3-vergleich-samen-sporen` | Kl. 6, Sporenpflanzen und Pilze | Samen- und Sporenpflanzen im Vergleich (Bau – Fortpflanzung – Bedeutung) | S. 13 |
| `os-bio-{hs,rs}-k6-lb4-praeparieren-zeichnen` | Kl. 6, Mikroskopie, Zellen und einzellige Lebewesen | Präparieren und Mikroskopieren von Dauer- und Frischpräparaten, mikroskopische Zeichnungen | S. 14 |
| `os-bio-{hs,rs}-k6-lb4-ernaehrung-zellteilung` | Kl. 6, Mikroskopie, Zellen und einzellige Lebewesen | Autotrophe und heterotrophe Ernährung, Zellteilung und Wachstum | S. 14 |
| `os-bio-{hs,rs}-k6-lb4-einzeller` | Kl. 6, Mikroskopie, Zellen und einzellige Lebewesen | Je ein Vertreter tierischer und pflanzlicher Einzeller (z. B. Pantoffeltierchen, Chlorella) | S. 14 |
| `os-bio-{hs,rs}-k6-lb5-insektenschutz` | Kl. 6, Wirbellose Tiere in ihren Lebensräumen | Zum Schutz und zur Bekämpfung von Insekten positionieren | S. 14-15 |
| `os-bio-{hs,rs}-k6-lbw1-betrachten-untersuchen` | Kl. 6, Wahlbereich 1: Bedeutung der Nutzpflanzen | Betrachten und Untersuchen von Nutzpflanzen | S. 16 |
| `os-bio-{hs,rs}-k7-lb1-enzyme` | Kl. 7, Bau und Funktion des menschlichen Körpers | Begriffsverständnis Enzyme; SE Löslichkeit Stärke – Traubenzucker | S. 17-19 |
| `os-bio-{hs,rs}-k7-lb1-atmungsnachweis` | Kl. 7, Bau und Funktion des menschlichen Körpers | SE: Nachweis der Abgabe von Kohlenstoffdioxid und Wasser | S. 17-19 |
| `os-bio-{hs,rs}-k7-lb1-blutgruppen` | Kl. 7, Bau und Funktion des menschlichen Körpers | Blutgruppen, Blutübertragungen, Blutspende (Rhesusfaktor nur Differenzierung) | S. 17-19 |
| `os-bio-{hs,rs}-k7-lbw1-luftschadstoffe` | Kl. 7, Wahlbereich 1: Gesunderhaltung des Atmungssystems | Schutzmaßnahmen vor Luftschadstoffen | S. 20 |
| `os-bio-{hs,rs}-k7-lbw3-immunsystem-staerken` | Kl. 7, Wahlbereich 3: Stärkung des Immunsystems | Vorbeugung vor Infektionskrankheiten: Lebensweise und Gesundheit, Stärkung der Körperabwehr | S. 20 |
| `os-bio-{hs,rs}-k8-lbw1-hautpflege` | Kl. 8, Wahlbereich 1: Gesunderhaltung der Haut | Möglichkeiten der Hautpflege: Lebensweise und Hautbeschaffenheit | S. 23 |
| `os-bio-{hs,rs}-k9-lb1-messen-umweltfaktoren` | Kl. 9, Grundlagen der Ökologie | Experimentelles Ermitteln zweier abiotischer Umweltfaktoren und Protokollieren | S. 24-25 |
| `os-bio-{hs,rs}-k9-lb1-ef-wechselwirkungen` | Kl. 9, Grundlagen der Ökologie | Erschließungsfeld (EF) Wechselwirkungen | S. 24-25 |
| `os-bio-{hs,rs}-k9-lb2-mutation-modifikation` | Kl. 9, Grundlagen der Genetik | Mutagene – Mutationen; Umweltfaktoren – Modifikationen; Vielfalt als Folge | S. 25-26 |
| `os-bio-{hs,rs}-k9-lbw1-software-genetik` | Kl. 9, Wahlbereich 1: Lernen am Computer | Anwenden von Software bei der Bearbeitung genetischer Themen | S. 26 |
| `os-bio-{hs,rs}-k9-lbw2-medien` | Kl. 9, Wahlbereich 2: Biologie in den Medien | Darstellungen biologischer Themen in den Medien beurteilen | S. 26 |
| `os-bio-{hs,rs}-k9-lbw3-einfache-nahrungsnetze` | Kl. 9, Wahlbereich 3: Pflanzen und Tiere eines Ökosystems | Einfache Nahrungsnetze im Ökosystem (Zeigerarten, Messen von Umweltfaktoren) | S. 26 |
| `os-bio-{hs,rs}-k10-lb2-rudimentaere-organe` | Kl. 10, Grundlagen der Evolution | Rückbildung – rudimentäre Organe | S. 28 |
| `os-bio-{hs,rs}-k10-lb2-wasser-land` | Kl. 10, Grundlagen der Evolution | Übergang Wasser – Land | S. 28 |
| `os-bio-{hs,rs}-k10-lb3-krankheiten-ausbreitung` | Kl. 10, Biologische Probleme der Globalisierung | Menschliches Verhalten und Ausbreitung von Krankheiten (Massentourismus, Seuchen, WHO) | S. 29 |
| `os-bio-{hs,rs}-k10-lb3-berufsbilder` | Kl. 10, Biologische Probleme der Globalisierung | Einblick in Berufsbilder mit dem Grundlagenschwerpunkt Biologie | S. 29 |
| `os-bio-{hs,rs}-k10-lb3-mikroskopieren-praeparate` | Kl. 10, Biologische Probleme der Globalisierung | Arbeitstechnik: Anfertigen von Frischpräparaten, Mikroskopieren und Zeichnen | S. 29 |
| `os-bio-{hs,rs}-k10-lb3-experimentieren-diagramme` | Kl. 10, Biologische Probleme der Globalisierung | Experimentieren und Protokollieren (digitale Messwerterfassung), Arbeit mit Diagrammen und Wertetabellen | S. 29 |
| `os-bio-{hs,rs}-k10-lbw1-fossilien-modelle` | Kl. 10, Wahlbereich 1: Nachbilden von Fossilien | Fossilienmodelle herstellen (Abdruck, Versteinerung, Einschluss) | S. 29 |
| `os-bio-{hs,rs}-k10-lbw2-software-genetik` | Kl. 10, Wahlbereich 2: Lernen am Computer I | Anwenden von Software bei der Bearbeitung genetischer Themen | S. 29 |
| `os-bio-{hs,rs}-k10-lbw3-software-evolution` | Kl. 10, Wahlbereich 3: Lernen am Computer II | Anwenden von Software bei der Bearbeitung evolutionsbiologischer Themen | S. 29 |
