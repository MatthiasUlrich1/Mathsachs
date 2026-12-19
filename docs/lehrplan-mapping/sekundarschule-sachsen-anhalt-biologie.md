# Mapping Sekundarschule Sachsen-Anhalt · Biologie (Hauptschul- und Realschulabschluss)

> Stand U2 (18.12.2026): Platzhalter sind per Ergänzungspool (`biologie-erg:<id>`, Katalog: biologie-ergaenzung-katalog.md) belegt und **gesperrt bis Freigabe** (neu/released:false, nur Prüfer/Entwickler). Packs 1.1.0. Mischthemen tragen die Erg-Quelle zusätzlich, sie wird bis zur Freigabe nicht eingemischt.

> **Pack-Status (B5b, 17.12.2026):** Pakete `sekundarschule-sachsen-anhalt-hs-biologie` und `sekundarschule-sachsen-anhalt-rs-biologie` Version 1.0.0 angelegt und verdrahtet (`src/curriculum/biologieLehrplanPacks.ts`, Export in `curricula/*-biologie.json`, Auswahl in `CurriculumSetup`). HSA: 77 Themen, 71 gemappt, 6 Platzhalter; RSA: 93 Themen, 86 gemappt, 7 Platzhalter. Gemappte Themen laufen auf den Master-Generator (1:n gemischt); Platzhalter (`sources: []`) bleiben leere Gliederung („noch keine Übungsaufgaben“) bis zum Biologie-Ergänzungspool (Haken `src/curriculum/biologieErgaenzung.ts`, Quellpräfix `biologie-erg`, noch ohne Inhalt). Keine Kurzpools (alle gemappten Themen liefern Runden zu 10 ohne Dubletten). Schwierigkeit: Die Biologie-Master tragen kein `difficulty`; `maxDifficulty`/`difficultyReason` wären wirkungslos, die Niveau-Hinweise („Vorsicht“) bleiben als `note` im Mapping.

> Stand 17.12.2026. Nur Auswertung und Gliederungsdaten (`src/curriculum/biologieLehrplanDataSks.ts`), keine eigenen Aufgaben. Master = Gymnasium Sachsen Biologie (`biologie-klasse-5` bis `biologie-klasse-10`, ohne `__neu`-Kopien und ohne Oberstufen-Themen `bi-gk*/bi-lk*`; Topic-Liste siehe `src/curriculum/biologieGymTopics.ts`). Zuordnung: `gradeId:topicId`, 1:n, `sources: []` = Platzhalter.

## 1. Quelle und Prüfstatus

- **Dokument:** Fachlehrplan Sekundarschule Biologie, Kultusministerium des Landes Sachsen-Anhalt, **Magdeburg 2012** (Druckfassung; Impressum nennt keine Anpassung). Eine eigene Fassung mit Stand 2019 wie bei Physik wurde **nicht gefunden**; ob eine neuere Fassung existiert, ist ungeprüft.
- **URL (abgerufen, PDF lesbar, 323 KB, Text per pdftotext extrahiert):** https://lisa.sachsen-anhalt.de/fileadmin/Bibliothek/Politik_und_Verwaltung/MK/LISA/Unterricht/Lehrplaene/Sek/lp_sks_biologie.pdf
- Die bildung-lsa.de-Adresse (`https://www.bildung-lsa.de/pool/RRL_Lehrplaene/Endfassungen/lp_sks_biologie.pdf?rl=114`) liefert nur eine Zugriff-verweigert-Seite und wurde nicht ausgewertet.
- Seitenzahlen = gedruckte Seitenzahl im PDF (Inhaltsverzeichnis: §3.1 S. 10, §3.2 S. 11–12, §3.3 S. 13–14, §3.4 S. 15–18). Alle Lehrplan-Aussagen stammen ausschließlich aus diesem Dokument; Zitate sind Verweise (Abschnitt + Seite) bzw. knappe Paraphrasen.
- **Prüfstatus:** Volltext gelesen (Kap. 1–3, 914 Textzeilen). Vollständig abgeglichen: Kompetenzschwerpunkte, Fachwissen, Erkenntnisse gewinnen, Kommunizieren, Bewerten, Wissensbestände. Nicht geprüft: Anlage/Niveaubeschreibungen gibt es im Dokument nicht; die niveaubestimmenden Aufgaben des LISA (Impressum erwähnt) wurden nicht gesichtet.

### Wie der Lehrplan gegliedert ist

| Schuljahrgänge | Kompetenzschwerpunkte (KSP) | Quelle |
|---|---|---|
| 5/6 | Lebewesen und ihre Entwicklung beschreiben; Lebensräume von Lebewesen und ihre Veränderung erkunden | §3.2, S. 11–12 |
| 7/8 | Phänomene der Mikrobiologie beobachten und darstellen; System und Systemebenen am Beispiel des Menschen unter Einbeziehung seiner Umwelt erklären | §3.3, S. 13–14 |
| 9/10 | Grundlagen des Verhaltens anwenden*; Wechselwirkungen zwischen Organismen und Umwelt erläutern*; Vererbungsvorgänge als Merkmal des Lebens darstellen und deren Gesetzmäßigkeiten anwenden; Grundlagen der Evolution interpretieren | §3.4, S. 15–18 |

Übersicht: §3.1, S. 10. * „verbindlicher Gegenstand im Schuljahrgang 9“ (Fußnote S. 10).

**Zeitrichtwerte:** Der Fachlehrplan nennt **keine** Zeitrichtwerte (Ustd.). Daher kein `ustd` in den Daten.

**HSA/RSA:** Der Lehrplan **unterscheidet nicht** zwischen Hauptschul- und Realschulabschluss (anders als Physik/Mathematik). Siehe Abweichung B1.

### Ergebnis-Tabelle

| | HS (Klasse 5–9) | RS (Klasse 5–10) |
|---|---|---|
| Areas | 8 | 10 |
| Pack-Themen | 77 | 93 |
| mit Master-Quelle | 71 | 86 |
| Platzhalter (`sources: []`) | 6 | 7 |
| Themen mit „Vorsicht“-Quelle (Gym über Sek-Niveau) | 5 | 7 |
| verschiedene Master-Quellen genutzt | 125 | 151 |

Master K5–K10 ohne `__neu`: 181 Themen; davon in mindestens einem Profil genutzt: 151, ungenutzt: 30. Jede Master-Quelle wird je Profil höchstens einmal verwendet (kein `allowRepeat` nötig).

## 2. Struktur-Entscheidungen und Abweichungen

| Nr | Befund | Entscheidung |
|---|---|---|
| B1 | Lehrplan trennt nicht nach HSA/RSA. Verbindlich in Jg. 9 sind nur die zwei mit * markierten KSP (S. 10). | HS = Klasse 5–9, RS = Klasse 5–10. In Klasse 9 stehen für beide Profile die zwei verbindlichen KSP (Verhalten, Wechselwirkungen). Genetik und Evolution (nicht verbindlich in 9) nur im RS in Klasse 10. **Annahme, nicht vom Lehrplan vorgegeben.** |
| B2 | Lehrplan gibt 5/6, 7/8, 9/10 als Blöcke ohne Trennung der Jahrgänge. | Repo-Entscheidung wie bei Physik (P1): KSP-Inhalte auf Einzelklassen verteilt, orientiert an der Gym-Reihenfolge (Kl. 5 Wirbeltiere; Kl. 6 Pflanzen, Wirbellose, Lebensräume; Kl. 7 Zelle/Bakterien und Organsysteme; Kl. 8 Sexualität; Kl. 9 Verhalten und Ökologie; Kl. 10 Genetik und Evolution). Areas je KSP bis zu zwei (`sks-bio-k5-…`, `sks-bio-k6-…`). |
| B3 | Zeitrichtwerte fehlen. | `ustd` weggelassen. |
| B4 | Gym-Reihenfolge weicht ab: Nerven/Sinne (Gym K8) stehen im Sek-LP erst in 9/10 (Verhalten); Zelle (Gym K6) im Sek-LP in 7/8; Ökologie (Gym K9) und Genetik/Evolution (Gym K10) liegen im Sek-LP in 9/10. | Quellen klassenübergreifend zugeordnet (klassenqualifiziert `gradeId:topicId`). |
| B5 | Gym-Themen klar über Sek-Niveau (Hormone/Blutzucker/Hypophyse, Proteinsynthese, Zellatmung/Assimilation, Wald/Gewässer-Details, Oberstufen-Themen). | Nicht gemappt (Abschnitt 5). Mit „Vorsicht“ markierte Quellen (Abschnitt 4a) sind im Sek-Kontext nur mit einfachen Aufgaben zu nutzen. |
| B6 | Lehrplan nennt Viren nicht, nur Bakterien, Aids und Immunisierung. | Viren unter „Infektionskrankheiten“ als Beispiel-Erreger zugeordnet, mit Hinweis. |
| B7 | Wahlbereiche des Gym (`lbw`) enthalten teils Lehrplan-passende Inhalte. | Gezielt genutzt, wo der Lehrplan es inhaltlich trägt (z. B. Tierhaltung, Winter, Pfütze, Lernen). |

## 3. Profil Hauptschulabschluss (Pack `sekundarschule-sachsen-anhalt-hs-biologie`, Klasse 5–9)

Master-Spalte: `gradeId:topicId`. Leere Master-Spalte = Platzhalter. Packname analog Physik (`sekundarschule-sachsen-anhalt-hs-physik`); Pack-Konstanten werden erst in B5b angelegt.

### Klasse 5 · HS

**Lebewesen und ihre Entwicklung beschreiben (Teil 1: Kennzeichen und Wirbeltiere)** (`sks-bio-k5-lebewesen`, Lehrplan §3.2, S. 11; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-hs-k5-lebewesen-kennzeichen` | Kennzeichen von Lebewesen, belebte und unbelebte Natur | `biologie-klasse-5:bi-k5-lb1-merkmale`<br>`biologie-klasse-5:bi-k5-lb1-kennzeichen` | Stoffwechsel, Bewegung, Reizbarkeit, Wachstum, Fortpflanzung und Entwicklung. | §3, S. 11; Erkenntnisse gewinnen: unbelebte und belebte Natur unterscheiden; Wissensbestände: Kennzeichen von Lebewesen |
| `sks-bio-hs-k5-lebewesen-arbeitsweisen` | Beobachten, Bestimmen und einfache Experimente | `biologie-klasse-5:bi-k5-lb1-arbeitsweisen` | Arbeitsweisen: beobachten, vergleichen, bestimmen, einfache Experimente. | §3, S. 11; Erkenntnisse gewinnen: Lebewesen beobachten, vergleichen, bestimmen; einfache Experimente unter Anleitung |
| `sks-bio-hs-k5-lebewesen-fische` | Fische: Bau, Angepasstheit und Lebensraum | `biologie-klasse-5:bi-k5-lb2-fische`<br>`biologie-klasse-5:bi-k5-lb2-fische-aufbau`<br>`biologie-klasse-5:bi-k5-lb2-fische-merkmale`<br>`biologie-klasse-5:bi-k5-lb2-fische-lebensraum` | Äußerer/innerer Bau, Angepasstheit an das Wasser. | §3, S. 11; Fachwissen: Gemeinsamkeiten und Unterschiede im äußeren und inneren Bau; Angepasstheit an den Lebensraum |
| `sks-bio-hs-k5-lebewesen-fische-fortpflanzung` | Fische: Fortpflanzung und Entwicklung | `biologie-klasse-5:bi-k5-lb2-fische-schutz` | Gym-Thema enthält Fortpflanzung und Schutz; Schutzanteil ist im Lehrplan nicht verlangt. | §3, S. 11; Fachwissen: Fortpflanzung und Individualentwicklung ausgewählter Lebewesen beschreiben und vergleichen |
| `sks-bio-hs-k5-lebewesen-lurche` | Lurche: Bau, Haut und Lebensraum | `biologie-klasse-5:bi-k5-lb3-lurche`<br>`biologie-klasse-5:bi-k5-lb3-lurche-merkmale`<br>`biologie-klasse-5:bi-k5-lb3-lurche-schutz` | Bau und Lebensraum der Lurche. | §3, S. 11; Fachwissen: Organismengruppen als System beobachten, beschreiben und erläutern; Angepasstheit |
| `sks-bio-hs-k5-lebewesen-lurche-entwicklung` | Lurche: Fortpflanzung und Metamorphose | `biologie-klasse-5:bi-k5-lb3-lurche-meta`<br>`biologie-klasse-5:bi-k5-lb3-lurche-fortpflanzung` | Individualentwicklung mit Metamorphose. | §3, S. 11; Fachwissen: Fortpflanzung und Individualentwicklung ausgewählter Lebewesen beschreiben und vergleichen |
| `sks-bio-hs-k5-lebewesen-kriechtiere` | Kriechtiere: Bau, Landleben und heimische Arten | `biologie-klasse-5:bi-k5-lb4-kriechtiere`<br>`biologie-klasse-5:bi-k5-lb4-kriechtiere-merkmale`<br>`biologie-klasse-5:bi-k5-lb4-kriechtiere-arten` | Bau und Angepasstheit an das Landleben. | §3, S. 11; Fachwissen: ausgewählte Organismengruppen; Angepasstheit an den Lebensraum |
| `sks-bio-hs-k5-lebewesen-kriechtiere-fortpflanzung` | Kriechtiere: Fortpflanzung und Entwicklung | `biologie-klasse-5:bi-k5-lb4-kriechtiere-fortpflanzung` | Fortpflanzung im Vergleich. | §3, S. 11; Fachwissen: Fortpflanzung und Individualentwicklung vergleichen |
| `sks-bio-hs-k5-lebewesen-voegel` | Vögel: Körperbau, Flug und Angepasstheit | `biologie-klasse-5:bi-k5-lb5-voegel`<br>`biologie-klasse-5:bi-k5-lb5-voegel-aufbau`<br>`biologie-klasse-5:bi-k5-lb5-voegel-flug`<br>`biologie-klasse-5:bi-k5-lb5-voegel-schnabel` | Zusammenhang von Bau und Funktion am äußeren Körperbau (Schnabel, Gefieder). | §3, S. 11; Erkenntnisse gewinnen: Zusammenhang von Bau und Funktion am äußeren Körperbau erklären |
| `sks-bio-hs-k5-lebewesen-voegel-fortpflanzung` | Vögel: Fortpflanzung, Brutpflege und Verhalten | `biologie-klasse-5:bi-k5-lb5-voegel-fortpflanzung`<br>`biologie-klasse-5:bi-k5-lb5-voegel-verhalten` | Verhalten ist als Wissensbestand genannt; Gesang/Balz exemplarisch. | §3, S. 11; Wissensbestände: körperlicher Bau, Ernährung, Verhalten; Fortpflanzung und Entwicklung |
| `sks-bio-hs-k5-lebewesen-saeugetiere` | Säugetiere: Merkmale, Gebiss, Skelett und Atmung | `biologie-klasse-5:bi-k5-lb6-saeugetiere`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-merkmale`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-skelett`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-lunge` | Äußerer und innerer Bau. | §3, S. 11; Fachwissen: Gemeinsamkeiten und Unterschiede im äußeren und inneren Bau von Lebewesen |
| `sks-bio-hs-k5-lebewesen-saeugetiere-angepasst` | Säugetiere: Angepasstheit, Sinne und Verhalten | `biologie-klasse-5:bi-k5-lb6-saeuger-angepasst`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-sinne`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-verhalten`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-sozial` | Angepasstheit und Verhalten ausgewählter Säugetiere. | §3, S. 11; Wissensbestände: körperlicher Bau, Ernährung, Verhalten; Angepasstheit an einen Lebensraum |
| `sks-bio-hs-k5-lebewesen-saeugetiere-fortpflanzung` | Säugetiere: Fortpflanzung und Entwicklung | `biologie-klasse-5:bi-k5-lb6-saeuger-fortpflanzung` | Gym-Thema enthält Mensch-Bezug; nur Säugetier-Anteil nutzen. | §3, S. 11; Fachwissen: Fortpflanzung und Individualentwicklung vergleichen |
| `sks-bio-hs-k5-lebewesen-wirbeltiere-vergleich` | Wirbeltiere vergleichen und Abstammung erschließen | `biologie-klasse-5:bi-k5-lb7-systematik`<br>`biologie-klasse-5:bi-k5-lb7-zuordnung`<br>`biologie-klasse-6:bi-k6-lb3-skelett-vergleich` | Quelle k6-lb3-skelett-vergleich aus Gym K6 (inneres Skelett). | §3, S. 11; Fachwissen: Gemeinsamkeiten und Unterschiede beschreiben, exemplarisch auf Abstammung schlussfolgern |
| `sks-bio-hs-k5-lebewesen-tierhaltung` | Artgerechte Tierhaltung | `biologie-klasse-5:bi-k5-lbw-haltung` | Kriterien bewerten (Bewerten-Bereich). | §3, S. 11; Fachwissen: Maßnahmen artgerechter Tierhaltung begründen; Bewerten: Kriterien für artgerechte Haltung werten |

### Klasse 6 · HS

**Lebewesen und ihre Entwicklung beschreiben (Teil 2: Samenpflanzen und Wirbellose)** (`sks-bio-k6-lebewesen`, Lehrplan §3.2, S. 11; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-hs-k6-lebewesen-pflanzen-bau` | Samenpflanzen: Organe und Bau | `biologie-klasse-6:bi-k6-lb1-samenpflanzen`<br>`biologie-klasse-6:bi-k6-lb1-organe` | Bau und Funktion der Pflanzenorgane. | §3, S. 11; Wissensbestände: Bau und Funktion der Bestandteile von Lebewesen |
| `sks-bio-hs-k6-lebewesen-pflanzen-fotosynthese` | Stoffwechsel der Pflanze: Fotosynthese am Laubblatt | `biologie-klasse-6:bi-k6-lb1-fotosynthese` | Der Lehrplan nennt Stoffwechsel als Kennzeichen, Fotosynthese nicht ausdrücklich; nur Grundprinzip. | §3, S. 11; Wissensbestände: Kennzeichen von Lebewesen: Stoffwechsel |
| `sks-bio-hs-k6-lebewesen-pflanzen-bluete` | Blüte, Bestäubung und Fortpflanzung | `biologie-klasse-6:bi-k6-lb1-bluete` | Geschlechtliche Fortpflanzung der Samenpflanzen. | §3, S. 11; Wissensbestände: geschlechtliche und ungeschlechtliche Fortpflanzung, Entwicklung |
| `sks-bio-hs-k6-lebewesen-pflanzen-bestimmen` | Pflanzen bestimmen und Pflanzenfamilien | `biologie-klasse-6:bi-k6-lb1-bestimmung`<br>`biologie-klasse-6:bi-k6-lb1-familien` | Bestimmen von Lebewesen. | §3, S. 11; Wissensbestände: Bestimmen von Lebewesen |
| `sks-bio-hs-k6-lebewesen-wirbellose` | Wirbellose Tiere: Überblick und Bau | `biologie-klasse-6:bi-k6-lb2-wirbellose`<br>`biologie-klasse-6:bi-k6-lb2-ringelwuermer`<br>`biologie-klasse-6:bi-k6-lb2-rundwuermer`<br>`biologie-klasse-6:bi-k6-lb2-nesseltiere` | Ausgewählte Organismengruppen (exemplarisch). | §3, S. 11; Fachwissen: ausgewählte Lebewesen und Organismengruppen als System beobachten, beschreiben und erläutern |
| `sks-bio-hs-k6-lebewesen-insekten` | Insekten: Bau, Atmung und Entwicklung | `biologie-klasse-6:bi-k6-lb2-insekten`<br>`biologie-klasse-6:bi-k6-lb2-insekten-atmung`<br>`biologie-klasse-6:bi-k6-lb2-ordnungen` | Entwicklung mit Metamorphose. | §3, S. 11; Fachwissen: Fortpflanzung und Individualentwicklung beschreiben und vergleichen |
| `sks-bio-hs-k6-lebewesen-spinnen-krebse` | Spinnentiere und Krebstiere | `biologie-klasse-6:bi-k6-lb2-spinnen`<br>`biologie-klasse-6:bi-k6-lb2-krebstiere`<br>`biologie-klasse-6:bi-k6-lbw-spinnen` | Äußerer Bau im Vergleich. | §3, S. 11; Fachwissen: Gemeinsamkeiten und Unterschiede im äußeren und inneren Bau |
| `sks-bio-hs-k6-lebewesen-honigbiene` | Honigbiene und Tierstaat | `biologie-klasse-6:bi-k6-lb2-honigbiene` | Verhalten und Ernährung (Wissensbestände). | §3, S. 11; Wissensbestände: Ernährung, Verhalten |
| `sks-bio-hs-k6-lebewesen-parasiten` | Parasitische Lebensweise | `biologie-klasse-6:bi-k6-lb2-parasiten` | Ernährungsweise; nur Beispiele aus dem Erfahrungsbereich. | §3, S. 11; Wissensbestände: körperlicher Bau, Ernährung |
| `sks-bio-hs-k6-lebewesen-tiere-vergleich` | Wirbellose und Wirbeltiere vergleichen | `biologie-klasse-6:bi-k6-lb3-systematik`<br>`biologie-klasse-6:bi-k6-lb3-atmung-vergleich` | Vergleich im äußeren und inneren Bau. | §3, S. 11; Fachwissen: Gemeinsamkeiten und Unterschiede im äußeren und inneren Bau beschreiben |
| `sks-bio-hs-k6-lebewesen-fortpflanzungsformen` | Fortpflanzungsformen vergleichen | `biologie-klasse-6:bi-k6-lb3-fortpflanzung-formen` | Geschlechtliche und ungeschlechtliche Fortpflanzung. | §3, S. 11; Wissensbestände: geschlechtliche und ungeschlechtliche Fortpflanzung, Entwicklung und Entwicklungsbedingungen |

**Lebensräume von Lebewesen und ihre Veränderung erkunden** (`sks-bio-k6-lebensraeume`, Lehrplan §3.2, S. 12; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-hs-k6-lebensraeume-wald` | Lebensraum Wald beobachten und beschreiben | `biologie-klasse-6:bi-k6-lb4-wald`<br>`biologie-klasse-6:bi-k6-lb1-baeume` | Wald als im Lehrplan genannter Lebensraum; Bäume als Lebensformen. | §3, S. 12; Fachwissen: ausgewählte Lebensräume (z. B. Feld, Wald, Park, See, Fluss) beobachten und beschreiben |
| `sks-bio-hs-k6-lebensraeume-gewaesser` | Lebensraum See, Fluss und Pfütze | `biologie-klasse-6:bi-k6-lbw-pfuetze`<br>`biologie-klasse-9:bi-k9-lb2-gewaesser` | Quelle k9-lb2-gewaesser aus Gym K9 (Zonierung, Plankton). Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 12; Fachwissen: ausgewählte Lebensräume (See, Fluss) beobachten und beschreiben |
| `sks-bio-hs-k6-lebensraeume-feld-park` | Lebensräume Feld und Park | **Platzhalter** (`sources: []`) | Kein Gym-Master für Feld/Park im Sek-Niveau. | §3, S. 12; Fachwissen: Lebensräume (z. B. Feld, Wald, Park); Erkenntnisse gewinnen: Informationen durch Exkursionen vor Ort entnehmen |
| `sks-bio-hs-k6-lebensraeume-angepasstheit` | Angepasstheit von Lebewesen an den Lebensraum | `biologie-klasse-5:bi-k5-lbw-winter` | Angepasstheit exemplarisch am Wirbeltier im Winter; Zusammenhang Angepasstheit und Struktur des Lebensraums. | §3, S. 12; Wissensbestände: Zusammenhang zwischen Angepasstheit der Lebewesen und Struktur der Lebensräume |
| `sks-bio-hs-k6-lebensraeume-nahrungsbeziehungen` | Nahrungsbeziehungen im Lebensraum | `biologie-klasse-6:bi-k6-lb4-nahrung` | Nahrungsbeziehungen und Stockwerke. | §3, S. 12; Fachwissen: Nahrungsbeziehungen von Lebewesen und deren Angepasstheit erkennen, beschreiben und erklären |
| `sks-bio-hs-k6-lebensraeume-stoffkreislaeufe` | Stoffkreisläufe in ausgewählten Lebensräumen | **Platzhalter** (`sources: []`) | Gym-Master dazu liegt erst in K9 (dort für Sek 9/10 gebunden); für 5/6 qualitative Ergänzung nötig. | §3, S. 12; Fachwissen: Stoffkreisläufe in ausgewählten Lebensräumen erkennen und erklären |
| `sks-bio-hs-k6-lebensraeume-menschlicher-einfluss` | Veränderung von Lebensgrundlagen durch den Menschen | `biologie-klasse-6:bi-k6-lb4-waldschutz` | Nur Wald-Beispiel; Boden/Wasser/Luft allgemein ergänzungsbedürftig. | §3, S. 12; Fachwissen: Veränderungen von Lebensgrundlagen (Boden, Wasser, Luft) durch den Menschen erkennen und erläutern; Bewerten: Auswirkungen menschlichen Handelns beurteilen |

### Klasse 7 · HS

**Phänomene der Mikrobiologie beobachten und darstellen** (`sks-bio-k7-mikrobiologie`, Lehrplan §3.3, S. 13; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-hs-k7-mikrobiologie-zelle` | Pflanzen- und Tierzelle, Zellorganellen | `biologie-klasse-6:bi-k6-lb5-zellen`<br>`biologie-klasse-6:bi-k6-lb5-organellen-energie` | Zelle als Grundbaueinheit; Quellen aus Gym K6. | §3, S. 13; Fachwissen: Zellen als strukturelle und funktionelle Grundbaueinheiten beschreiben und vergleichen; Wissensbestände: Zellorganellen |
| `sks-bio-hs-k7-mikrobiologie-mikroskop` | Lichtmikroskop handhaben | `biologie-klasse-6:bi-k6-lb5-mikroskop` | Handhabung und Grenzen des Mikroskops. | §3, S. 13; Fachwissen: Lichtmikroskop handhaben; Bewerten: Möglichkeiten und Grenzen technischer Geräte |
| `sks-bio-hs-k7-mikrobiologie-gewebe` | Gewebe mikroskopieren und zeichnen | **Platzhalter** (`sources: []`) | Gym-Master zu Geweben nur in der Oberstufe (tabu). | §3, S. 13; Erkenntnisse gewinnen: Gewebe mikroskopieren und zeichnen |
| `sks-bio-hs-k7-mikrobiologie-einzeller` | Einzeller und ihre Lebensfunktionen | **Platzhalter** (`sources: []`) | Kein Gym-Master zu Einzellern. | §3, S. 13; Fachwissen: Einzeller beschreiben und vergleichen; Erkenntnisse gewinnen: einfache Experimente zu Lebensfunktionen von Einzellern |
| `sks-bio-hs-k7-mikrobiologie-zellteilung` | Zellteilung für Wachstum, Fortpflanzung und Vermehrung | **Platzhalter** (`sources: []`) | Gym-Master Mitose/Meiose liegt in K10 (dort in der Genetik-Area gebunden); für 7/8 Abbildungs-/Prozessaufgaben ergänzen. | §3, S. 13; Fachwissen: Bedeutung der Zellteilung für Wachstum, Fortpflanzung und Vermehrung erläutern; Erkenntnisse gewinnen: Zellteilung als Prozess beschreiben |
| `sks-bio-hs-k7-mikrobiologie-bakterien-bau` | Bakterien: Bau und Besonderheiten | `biologie-klasse-7:bi-k7-lb1-mikroben`<br>`biologie-klasse-7:bi-k7-lb1-bakterien-bau` | Bau der Bakterien. | §3, S. 13; Fachwissen: Bau der Bakterien beschreiben und Besonderheiten ableiten |
| `sks-bio-hs-k7-mikrobiologie-bakterien-bedeutung` | Bedeutung der Bakterien in der Natur und für den Menschen | `biologie-klasse-7:bi-k7-lbw-mikroben` | Wahlbereich Gym K7. | §3, S. 13; Fachwissen: Bedeutung der Bakterien in der Natur und für den Menschen erkennen und erläutern |
| `sks-bio-hs-k7-mikrobiologie-infektion-hygiene` | Infektionskrankheiten und Hygiene | `biologie-klasse-7:bi-k7-lb1-hygiene`<br>`biologie-klasse-7:bi-k7-lb1-viren` | Viren im Lehrplan nicht ausdrücklich genannt (nur Aids/Immunisierung); als Krankheitserreger exemplarisch. | §3, S. 13; Fachwissen: Bakterien und Infektionskrankheiten; Bewerten: eigenes Gesundheitsverhalten bewerten |

**System und Systemebenen am Beispiel des Menschen (Teil 1: Organsysteme, Stoff- und Energiewechsel)** (`sks-bio-k7-mensch`, Lehrplan §3.3, S. 14; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-hs-k7-mensch-systemebenen` | Zellen, Gewebe, Organe und Organsysteme als System | `biologie-klasse-9:bi-k9-lb1-organisation` | Quelle k9-lb1-organisation aus Gym K9. Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 14; Fachwissen: Zellen, Gewebe, Organe und Organsysteme als System erklären und Systemebenen charakterisieren |
| `sks-bio-hs-k7-mensch-ernaehrung` | Nährstoffe und ausgewogene Ernährung | `biologie-klasse-7:bi-k7-lb3-ernaehrung`<br>`biologie-klasse-7:bi-k7-lb3-naehrstoffe` | Experiment zum Nährstoffnachweis im Lehrplan. | §3, S. 14; Erkenntnisse gewinnen: Experimente zum Nährstoffnachweis durchführen und protokollieren |
| `sks-bio-hs-k7-mensch-verdauung` | Verdauungsorgane und Resorption | `biologie-klasse-7:bi-k7-lb3-organe` | Stoffwechsel der Organsysteme. | §3, S. 14; Fachwissen: Stoff- und Energiewechselvorgänge unter Berücksichtigung der Wechselwirkung der Organsysteme darstellen |
| `sks-bio-hs-k7-mensch-ernaehrung-gesundheit` | Ernährungsformen, Essstörungen und Gesundheit | `biologie-klasse-7:bi-k7-lb3-ernaehrungsformen` | Falsche Ernährung als Gesundheitsrisiko. | §3, S. 14; Bewerten: Zusammenhang zwischen ungesunder Lebensweise (z. B. falsche Ernährung) und möglichen Erkrankungen |
| `sks-bio-hs-k7-mensch-atmung` | Atmung: Lunge, Gasaustausch und Atemmechanik | `biologie-klasse-7:bi-k7-lb3-atmung`<br>`biologie-klasse-7:bi-k7-lb3-lunge`<br>`biologie-klasse-7:bi-k7-lb3-gasaustausch`<br>`biologie-klasse-7:bi-k7-lb3-atemmechanik` | Atemfrequenz-Messung als Experiment im Lehrplan. | §3, S. 14; Erkenntnisse gewinnen: einfache, selbst geplante Experimente (z. B. Atemfrequenzmessungen) |
| `sks-bio-hs-k7-mensch-ausscheidung` | Haut und Niere als Ausscheidungsorgane | `biologie-klasse-7:bi-k7-lb3-haut-niere` | Organsysteme. | §3, S. 14; Fachwissen: Stoffwechselvorgänge der Organsysteme darstellen |
| `sks-bio-hs-k7-mensch-atmung-gesundheit` | Gesunderhaltung von Atmung und Ausscheidung | `biologie-klasse-7:bi-k7-lb3-organe-schutz` | Lebensführung und Gesunderhaltung (z. B. Nikotin). | §3, S. 14; Kommunizieren: Zusammenhang zwischen gesunder Lebensführung und Gesunderhaltung der Organe beschreiben und diskutieren |
| `sks-bio-hs-k7-mensch-blutkreislauf` | Blutkreislauf: Herz und Gefäße | `biologie-klasse-7:bi-k7-lb2-blut`<br>`biologie-klasse-7:bi-k7-lb2-herz`<br>`biologie-klasse-7:bi-k7-lb2-gefaesse` | Organsystem Herz-Kreislauf; Blutbestandteile. | §3, S. 14; Wissensbestände: Organe und Organsysteme des Menschen als System; Stoff- und Energiewechsel |
| `sks-bio-hs-k7-mensch-puls-blutdruck` | Puls und Blutdruck messen | `biologie-klasse-7:bi-k7-lb2-puls-blutdruck` | Puls-/Blutdruckmessung als Experiment im Lehrplan. | §3, S. 14; Erkenntnisse gewinnen: Blutdruck- und Pulsmessungen planen und auswerten |
| `sks-bio-hs-k7-mensch-kreislauf-gesundheit` | Gesunderhaltung von Herz und Kreislauf | `biologie-klasse-7:bi-k7-lb2-kreislauf-gesundheit` | Lebensführung und Gesundheit. | §3, S. 14; Wissensbestände: Zusammenhang von Lebensführung und Gesundheit |
| `sks-bio-hs-k7-mensch-immunbiologie` | Immunbiologie: Abwehr, Immunisierung und Immunität | `biologie-klasse-7:bi-k7-lb2-immun` | Immunisierung/Immunität als Beispiel im Lehrplan. | §3, S. 14; Erkenntnisse gewinnen: Zusammenhang Blutbestandteile – Infektionshäufigkeit/Immunität; Kommunizieren: Immunisierung/Immunität |
| `sks-bio-hs-k7-mensch-skelett-muskulatur` | Skelett und Muskulatur als Einheit | `biologie-klasse-7:bi-k7-lb4-skelett`<br>`biologie-klasse-7:bi-k7-lb4-muskeln`<br>`biologie-klasse-7:bi-k7-lb4-gelenke` | Skelett und Muskulatur als strukturelle und funktionelle Einheit. | §3, S. 14; Fachwissen: Skelett und Muskulatur als strukturelle und funktionelle Einheit beschreiben |
| `sks-bio-hs-k7-mensch-haltung-fitness` | Haltung, Fitness und Gesundheit | `biologie-klasse-7:bi-k7-lb4-haltung`<br>`biologie-klasse-7:bi-k7-lbw-fitness` | Lehrplan nennt Leistungsfähigkeit und Lebensführung nur allgemein; Haltung als Anwendungsbeispiel. | §3, S. 14; Fachwissen: Bedeutung für die Leistungsfähigkeit erläutern |

### Klasse 8 · HS

**System und Systemebenen am Beispiel des Menschen (Teil 2: Sexualität und Individualentwicklung)** (`sks-bio-k8-mensch`, Lehrplan §3.3, S. 14; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-hs-k8-mensch-sexualitaet` | Sexualität und Keimdrüsen des Menschen | `biologie-klasse-8:bi-k8-lb2-sexualitaet`<br>`biologie-klasse-8:bi-k8-lb2-geschlechtsorgane` | Phasen der Individualentwicklung. | §3, S. 14; Fachwissen: Sexualität und Phasen der Individualentwicklung des Menschen beschreiben |
| `sks-bio-hs-k8-mensch-zyklus` | Menstruationszyklus und Hormone | `biologie-klasse-8:bi-k8-lb2-zyklus` | Biologische Grundlagen der Fortpflanzung. | §3, S. 14; Wissensbestände: Sexualität und Individualentwicklung des Menschen |
| `sks-bio-hs-k8-mensch-schwangerschaft` | Schwangerschaft, Geburt und Entwicklung | `biologie-klasse-8:bi-k8-lb2-schwangerschaft`<br>`biologie-klasse-8:bi-k8-lb2-entwicklung` | Individualentwicklung. | §3, S. 14; Fachwissen: Phasen der Individualentwicklung des Menschen beschreiben |
| `sks-bio-hs-k8-mensch-verhuetung` | Verhütung, Schutz und Verantwortung | `biologie-klasse-8:bi-k8-lb2-verantwortung` | Schwangerschaftsverhütung als Bewertungsbeispiel. | §3, S. 14; Bewerten: sexuelles Verhalten unter biologischen und ethischen Gesichtspunkten bewerten (z. B. Schwangerschaftsverhütung, Aids) |
| `sks-bio-hs-k8-mensch-sti` | Sexuell übertragbare Krankheiten und Aids | `biologie-klasse-8:bi-k8-lb2-sti` | Aids ist im Lehrplan namentlich genannt. | §3, S. 14; Wissensbestände: Zusammenhang von Lebensführung und Gesundheit (z. B. Immunisierung, Aids) |
| `sks-bio-hs-k8-mensch-vielfalt` | Sexuelle Vielfalt und Alltagsvorstellungen | `biologie-klasse-8:bi-k8-lb2-vielfalt` | Homosexualität als Beispiel für Alltagsvorstellungen im Lehrplan. | §3, S. 14; Kommunizieren: biologische Phänomene erklären und Alltagsvorstellungen dazu in Beziehung setzen (z. B. Homosexualität) |

### Klasse 9 · HS

**Grundlagen des Verhaltens anwenden** (`sks-bio-k9-verhalten`, Lehrplan §3.4, S. 15; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-hs-k9-verhalten-reizbarkeit` | Reizbarkeit und Sinne | `biologie-klasse-8:bi-k8-lb1-sinne` | Reiz-Reaktionskette als Beispiel im Lehrplan. | §3, S. 15; Fachwissen: Reizbarkeit als Kennzeichen aller Organismen erläutern (z. B. Reiz-Reaktionskette) |
| `sks-bio-hs-k9-verhalten-reflexe` | Nervenzelle, Reflex und Reflexbogen | `biologie-klasse-8:bi-k8-lb1-nerv-reflex` | Reflexe als Verhaltensäußerungen. | §3, S. 15; Erkenntnisse gewinnen: Verhaltensäußerungen (z. B. Reflexe) beobachten, beschreiben und gegenüberstellen |
| `sks-bio-hs-k9-verhalten-nervensysteme` | Nervensysteme und Gehirn | `biologie-klasse-8:bi-k8-lb1-gehirn`<br>`biologie-klasse-8:bi-k8-lb1-vegetativ` | Vergleich verschiedener Nervensysteme nur teilweise abgedeckt; Gym-Wahlbereich Nervensysteme ist Oberstufe (tabu). | §3, S. 15; Fachwissen: verschiedene Nervensysteme in Bau, Funktion und Leistung vergleichen |
| `sks-bio-hs-k9-verhalten-sinnesorgane` | Sinnesorgane: Auge, Ohr, Akkommodation | `biologie-klasse-8:bi-k8-lb1-auge-ohr`<br>`biologie-klasse-8:bi-k8-lb1-auge-akkommodation`<br>`biologie-klasse-8:bi-k8-lb1-haut` | Akkommodation als Experiment im Lehrplan. | §3, S. 15; Fachwissen: Zusammenhänge zwischen Struktur und Funktion ausgewählter Sinnesorgane (z. B. Auge, Ohr) erklären; Experimente (z. B. Akkommodation) |
| `sks-bio-hs-k9-verhalten-nerven-gesundheit` | Gesunderhaltung von Sinnesorganen und Nervensystem | `biologie-klasse-8:bi-k8-lb1-nerv-gesundheit` | Wissensbestand: deren Gesunderhaltung beim Menschen. | §3, S. 15; Wissensbestände: Bau und Funktion ausgewählter Sinnesorgane und des Nervensystems sowie deren Gesunderhaltung |
| `sks-bio-hs-k9-verhalten-drogen` | Drogen, Sucht und Folgen | `biologie-klasse-8:bi-k8-lb1-sucht` | Wirkung auf Nervensystem und Organfunktionen. | §3, S. 15; Fachwissen: Wirkung verschiedener Drogen auf Organfunktionen und Nervensystem des Menschen beschreiben |
| `sks-bio-hs-k9-verhalten-verhaltensanpassung` | Verhaltensanpassungen und Anpassungswert | `biologie-klasse-10:bi-k10-lb2-verhalten` | Quelle k10-lb2-verhalten aus Gym K10 (Prägung, Lernen). Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 15; Kommunizieren: Verhaltensanpassungen von Organismen veranschaulichen; Bewerten: Anpassungswert von Verhaltensäußerungen beurteilen |
| `sks-bio-hs-k9-verhalten-lernen` | Lernen, Lerntypen und Verhaltensexperimente | `biologie-klasse-10:bi-k10-lbw-lernen` | Lerntypentest/Labyrinthversuche als Beispiele im Lehrplan. Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 15; Erkenntnisse gewinnen: situationsbezogene Verhaltensexperimente (z. B. Lerntypentest, Labyrinthversuche) planen, durchführen und auswerten |

**Wechselwirkungen zwischen Organismen und Umwelt erläutern** (`sks-bio-k9-oekosystem`, Lehrplan §3.4, S. 16; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-hs-k9-oekosystem-oekosystem` | Ökosystem und Biosphäre als System | `biologie-klasse-9:bi-k9-lb2-oekosystem`<br>`biologie-klasse-9:bi-k9-lb2-wald-gewaesser` | Biotop/Biozönose, Systemebenen. | §3, S. 16; Fachwissen: Biosphäre und Ökosystem (Biotop/Biozönose) als System erklären |
| `sks-bio-hs-k9-oekosystem-umweltfaktoren` | Abiotische und biotische Umweltfaktoren | `biologie-klasse-9:bi-k9-lb2-faktoren` | Wechselbeziehungen der Faktoren. | §3, S. 16; Erkenntnisse gewinnen: Wechselbeziehungen zwischen biotischen und abiotischen Umweltfaktoren beobachten, beschreiben und erklären |
| `sks-bio-hs-k9-oekosystem-angepasstheit` | Angepasstheit an Umweltfaktoren | `biologie-klasse-9:bi-k9-lbw-wiese` | Wahlbereich Wiese als Beispiel für Angepasstheit. | §3, S. 16; Fachwissen: Angepasstheit ausgewählter Organismen an biotische und abiotische Umweltfaktoren erklären |
| `sks-bio-hs-k9-oekosystem-nahrungsbeziehungen` | Nahrungsbeziehungen in Ökosystemen | `biologie-klasse-9:bi-k9-lb2-nahrungskette` | Modelle zur Erläuterung. | §3, S. 16; Fachwissen: Nahrungsbeziehungen in ausgewählten Ökosystemen darstellen |
| `sks-bio-hs-k9-oekosystem-stoffkreislaeufe` | Stoffkreisläufe und Energiefluss | `biologie-klasse-9:bi-k9-lb2-stoffkreis`<br>`biologie-klasse-9:bi-k9-lb2-stickstoff` | Quelle ist auch Basis für die 5/6-Ergänzung. | §3, S. 16; Fachwissen: Stoffkreisläufe und Energiefluss in ausgewählten Ökosystemen darstellen |
| `sks-bio-hs-k9-oekosystem-experimente-pflanzen` | Experimente zum Pflanzenwachstum (Licht, Wasser, Nährsalze) | `biologie-klasse-9:bi-k9-lb1-fotosynthese`<br>`biologie-klasse-9:bi-k9-lb1-wasser` | Hypothesengeleitete Experimente; Quellen aus Gym K9 Pflanzenphysiologie. Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 16; Erkenntnisse gewinnen: hypothesengeleitete Experimente (z. B. Einfluss von Licht, Wasser, Nährsalzen auf Pflanzenwachstum) planen, durchführen und auswerten |
| `sks-bio-hs-k9-oekosystem-arten-bestimmen` | Arten im Ökosystem bestimmen | `biologie-klasse-9:bi-k9-lb1-bestimmung` | Bestimmungsliteratur. | §3, S. 16; Erkenntnisse gewinnen: Arten im Ökosystem mithilfe geeigneter Bestimmungsliteratur ermitteln |
| `sks-bio-hs-k9-oekosystem-eingriffe` | Eingriffe des Menschen in Ökosysteme | `biologie-klasse-9:bi-k9-lb2-gewaesser-mensch`<br>`biologie-klasse-9:bi-k9-lb2-klima` | Verkehrswege als LP-Beispiel; Gewässer/Klima als weitere Beispiele. | §3, S. 16; Fachwissen: Eingriffe des Menschen in die Natur und Kriterien für solche Entscheidungen erörtern; Bewerten: Einfluss des Menschen auf Ökosysteme |
| `sks-bio-hs-k9-oekosystem-nachhaltigkeit` | Nachhaltige Entwicklung, drei Säulen, AGENDA 21 | **Platzhalter** (`sources: []`) | Kein Gym-Master K5–K10. | §3, S. 16; Fachwissen: die drei Säulen (ökonomisch, ökologisch, sozial) nachhaltiger Entwicklung dokumentieren; Wissensbestände: Umwelt- und Naturschutz/AGENDA 21 |


## 4. Profil Realschulabschluss (Pack `sekundarschule-sachsen-anhalt-rs-biologie`, Klasse 5–10)

Klasse 5–9 wie HS (andere Pack-Präfixe `sks-bio-rs-…`); zusätzlich Klasse 10. Vollständige Tabelle:

### Klasse 5 · RS

**Lebewesen und ihre Entwicklung beschreiben (Teil 1: Kennzeichen und Wirbeltiere)** (`sks-bio-k5-lebewesen`, Lehrplan §3.2, S. 11; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-rs-k5-lebewesen-kennzeichen` | Kennzeichen von Lebewesen, belebte und unbelebte Natur | `biologie-klasse-5:bi-k5-lb1-merkmale`<br>`biologie-klasse-5:bi-k5-lb1-kennzeichen` | Stoffwechsel, Bewegung, Reizbarkeit, Wachstum, Fortpflanzung und Entwicklung. | §3, S. 11; Erkenntnisse gewinnen: unbelebte und belebte Natur unterscheiden; Wissensbestände: Kennzeichen von Lebewesen |
| `sks-bio-rs-k5-lebewesen-arbeitsweisen` | Beobachten, Bestimmen und einfache Experimente | `biologie-klasse-5:bi-k5-lb1-arbeitsweisen` | Arbeitsweisen: beobachten, vergleichen, bestimmen, einfache Experimente. | §3, S. 11; Erkenntnisse gewinnen: Lebewesen beobachten, vergleichen, bestimmen; einfache Experimente unter Anleitung |
| `sks-bio-rs-k5-lebewesen-fische` | Fische: Bau, Angepasstheit und Lebensraum | `biologie-klasse-5:bi-k5-lb2-fische`<br>`biologie-klasse-5:bi-k5-lb2-fische-aufbau`<br>`biologie-klasse-5:bi-k5-lb2-fische-merkmale`<br>`biologie-klasse-5:bi-k5-lb2-fische-lebensraum` | Äußerer/innerer Bau, Angepasstheit an das Wasser. | §3, S. 11; Fachwissen: Gemeinsamkeiten und Unterschiede im äußeren und inneren Bau; Angepasstheit an den Lebensraum |
| `sks-bio-rs-k5-lebewesen-fische-fortpflanzung` | Fische: Fortpflanzung und Entwicklung | `biologie-klasse-5:bi-k5-lb2-fische-schutz` | Gym-Thema enthält Fortpflanzung und Schutz; Schutzanteil ist im Lehrplan nicht verlangt. | §3, S. 11; Fachwissen: Fortpflanzung und Individualentwicklung ausgewählter Lebewesen beschreiben und vergleichen |
| `sks-bio-rs-k5-lebewesen-lurche` | Lurche: Bau, Haut und Lebensraum | `biologie-klasse-5:bi-k5-lb3-lurche`<br>`biologie-klasse-5:bi-k5-lb3-lurche-merkmale`<br>`biologie-klasse-5:bi-k5-lb3-lurche-schutz` | Bau und Lebensraum der Lurche. | §3, S. 11; Fachwissen: Organismengruppen als System beobachten, beschreiben und erläutern; Angepasstheit |
| `sks-bio-rs-k5-lebewesen-lurche-entwicklung` | Lurche: Fortpflanzung und Metamorphose | `biologie-klasse-5:bi-k5-lb3-lurche-meta`<br>`biologie-klasse-5:bi-k5-lb3-lurche-fortpflanzung` | Individualentwicklung mit Metamorphose. | §3, S. 11; Fachwissen: Fortpflanzung und Individualentwicklung ausgewählter Lebewesen beschreiben und vergleichen |
| `sks-bio-rs-k5-lebewesen-kriechtiere` | Kriechtiere: Bau, Landleben und heimische Arten | `biologie-klasse-5:bi-k5-lb4-kriechtiere`<br>`biologie-klasse-5:bi-k5-lb4-kriechtiere-merkmale`<br>`biologie-klasse-5:bi-k5-lb4-kriechtiere-arten` | Bau und Angepasstheit an das Landleben. | §3, S. 11; Fachwissen: ausgewählte Organismengruppen; Angepasstheit an den Lebensraum |
| `sks-bio-rs-k5-lebewesen-kriechtiere-fortpflanzung` | Kriechtiere: Fortpflanzung und Entwicklung | `biologie-klasse-5:bi-k5-lb4-kriechtiere-fortpflanzung` | Fortpflanzung im Vergleich. | §3, S. 11; Fachwissen: Fortpflanzung und Individualentwicklung vergleichen |
| `sks-bio-rs-k5-lebewesen-voegel` | Vögel: Körperbau, Flug und Angepasstheit | `biologie-klasse-5:bi-k5-lb5-voegel`<br>`biologie-klasse-5:bi-k5-lb5-voegel-aufbau`<br>`biologie-klasse-5:bi-k5-lb5-voegel-flug`<br>`biologie-klasse-5:bi-k5-lb5-voegel-schnabel` | Zusammenhang von Bau und Funktion am äußeren Körperbau (Schnabel, Gefieder). | §3, S. 11; Erkenntnisse gewinnen: Zusammenhang von Bau und Funktion am äußeren Körperbau erklären |
| `sks-bio-rs-k5-lebewesen-voegel-fortpflanzung` | Vögel: Fortpflanzung, Brutpflege und Verhalten | `biologie-klasse-5:bi-k5-lb5-voegel-fortpflanzung`<br>`biologie-klasse-5:bi-k5-lb5-voegel-verhalten` | Verhalten ist als Wissensbestand genannt; Gesang/Balz exemplarisch. | §3, S. 11; Wissensbestände: körperlicher Bau, Ernährung, Verhalten; Fortpflanzung und Entwicklung |
| `sks-bio-rs-k5-lebewesen-saeugetiere` | Säugetiere: Merkmale, Gebiss, Skelett und Atmung | `biologie-klasse-5:bi-k5-lb6-saeugetiere`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-merkmale`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-skelett`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-lunge` | Äußerer und innerer Bau. | §3, S. 11; Fachwissen: Gemeinsamkeiten und Unterschiede im äußeren und inneren Bau von Lebewesen |
| `sks-bio-rs-k5-lebewesen-saeugetiere-angepasst` | Säugetiere: Angepasstheit, Sinne und Verhalten | `biologie-klasse-5:bi-k5-lb6-saeuger-angepasst`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-sinne`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-verhalten`<br>`biologie-klasse-5:bi-k5-lb6-saeuger-sozial` | Angepasstheit und Verhalten ausgewählter Säugetiere. | §3, S. 11; Wissensbestände: körperlicher Bau, Ernährung, Verhalten; Angepasstheit an einen Lebensraum |
| `sks-bio-rs-k5-lebewesen-saeugetiere-fortpflanzung` | Säugetiere: Fortpflanzung und Entwicklung | `biologie-klasse-5:bi-k5-lb6-saeuger-fortpflanzung` | Gym-Thema enthält Mensch-Bezug; nur Säugetier-Anteil nutzen. | §3, S. 11; Fachwissen: Fortpflanzung und Individualentwicklung vergleichen |
| `sks-bio-rs-k5-lebewesen-wirbeltiere-vergleich` | Wirbeltiere vergleichen und Abstammung erschließen | `biologie-klasse-5:bi-k5-lb7-systematik`<br>`biologie-klasse-5:bi-k5-lb7-zuordnung`<br>`biologie-klasse-6:bi-k6-lb3-skelett-vergleich` | Quelle k6-lb3-skelett-vergleich aus Gym K6 (inneres Skelett). | §3, S. 11; Fachwissen: Gemeinsamkeiten und Unterschiede beschreiben, exemplarisch auf Abstammung schlussfolgern |
| `sks-bio-rs-k5-lebewesen-tierhaltung` | Artgerechte Tierhaltung | `biologie-klasse-5:bi-k5-lbw-haltung` | Kriterien bewerten (Bewerten-Bereich). | §3, S. 11; Fachwissen: Maßnahmen artgerechter Tierhaltung begründen; Bewerten: Kriterien für artgerechte Haltung werten |

### Klasse 6 · RS

**Lebewesen und ihre Entwicklung beschreiben (Teil 2: Samenpflanzen und Wirbellose)** (`sks-bio-k6-lebewesen`, Lehrplan §3.2, S. 11; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-rs-k6-lebewesen-pflanzen-bau` | Samenpflanzen: Organe und Bau | `biologie-klasse-6:bi-k6-lb1-samenpflanzen`<br>`biologie-klasse-6:bi-k6-lb1-organe` | Bau und Funktion der Pflanzenorgane. | §3, S. 11; Wissensbestände: Bau und Funktion der Bestandteile von Lebewesen |
| `sks-bio-rs-k6-lebewesen-pflanzen-fotosynthese` | Stoffwechsel der Pflanze: Fotosynthese am Laubblatt | `biologie-klasse-6:bi-k6-lb1-fotosynthese` | Der Lehrplan nennt Stoffwechsel als Kennzeichen, Fotosynthese nicht ausdrücklich; nur Grundprinzip. | §3, S. 11; Wissensbestände: Kennzeichen von Lebewesen: Stoffwechsel |
| `sks-bio-rs-k6-lebewesen-pflanzen-bluete` | Blüte, Bestäubung und Fortpflanzung | `biologie-klasse-6:bi-k6-lb1-bluete` | Geschlechtliche Fortpflanzung der Samenpflanzen. | §3, S. 11; Wissensbestände: geschlechtliche und ungeschlechtliche Fortpflanzung, Entwicklung |
| `sks-bio-rs-k6-lebewesen-pflanzen-bestimmen` | Pflanzen bestimmen und Pflanzenfamilien | `biologie-klasse-6:bi-k6-lb1-bestimmung`<br>`biologie-klasse-6:bi-k6-lb1-familien` | Bestimmen von Lebewesen. | §3, S. 11; Wissensbestände: Bestimmen von Lebewesen |
| `sks-bio-rs-k6-lebewesen-wirbellose` | Wirbellose Tiere: Überblick und Bau | `biologie-klasse-6:bi-k6-lb2-wirbellose`<br>`biologie-klasse-6:bi-k6-lb2-ringelwuermer`<br>`biologie-klasse-6:bi-k6-lb2-rundwuermer`<br>`biologie-klasse-6:bi-k6-lb2-nesseltiere` | Ausgewählte Organismengruppen (exemplarisch). | §3, S. 11; Fachwissen: ausgewählte Lebewesen und Organismengruppen als System beobachten, beschreiben und erläutern |
| `sks-bio-rs-k6-lebewesen-insekten` | Insekten: Bau, Atmung und Entwicklung | `biologie-klasse-6:bi-k6-lb2-insekten`<br>`biologie-klasse-6:bi-k6-lb2-insekten-atmung`<br>`biologie-klasse-6:bi-k6-lb2-ordnungen` | Entwicklung mit Metamorphose. | §3, S. 11; Fachwissen: Fortpflanzung und Individualentwicklung beschreiben und vergleichen |
| `sks-bio-rs-k6-lebewesen-spinnen-krebse` | Spinnentiere und Krebstiere | `biologie-klasse-6:bi-k6-lb2-spinnen`<br>`biologie-klasse-6:bi-k6-lb2-krebstiere`<br>`biologie-klasse-6:bi-k6-lbw-spinnen` | Äußerer Bau im Vergleich. | §3, S. 11; Fachwissen: Gemeinsamkeiten und Unterschiede im äußeren und inneren Bau |
| `sks-bio-rs-k6-lebewesen-honigbiene` | Honigbiene und Tierstaat | `biologie-klasse-6:bi-k6-lb2-honigbiene` | Verhalten und Ernährung (Wissensbestände). | §3, S. 11; Wissensbestände: Ernährung, Verhalten |
| `sks-bio-rs-k6-lebewesen-parasiten` | Parasitische Lebensweise | `biologie-klasse-6:bi-k6-lb2-parasiten` | Ernährungsweise; nur Beispiele aus dem Erfahrungsbereich. | §3, S. 11; Wissensbestände: körperlicher Bau, Ernährung |
| `sks-bio-rs-k6-lebewesen-tiere-vergleich` | Wirbellose und Wirbeltiere vergleichen | `biologie-klasse-6:bi-k6-lb3-systematik`<br>`biologie-klasse-6:bi-k6-lb3-atmung-vergleich` | Vergleich im äußeren und inneren Bau. | §3, S. 11; Fachwissen: Gemeinsamkeiten und Unterschiede im äußeren und inneren Bau beschreiben |
| `sks-bio-rs-k6-lebewesen-fortpflanzungsformen` | Fortpflanzungsformen vergleichen | `biologie-klasse-6:bi-k6-lb3-fortpflanzung-formen` | Geschlechtliche und ungeschlechtliche Fortpflanzung. | §3, S. 11; Wissensbestände: geschlechtliche und ungeschlechtliche Fortpflanzung, Entwicklung und Entwicklungsbedingungen |

**Lebensräume von Lebewesen und ihre Veränderung erkunden** (`sks-bio-k6-lebensraeume`, Lehrplan §3.2, S. 12; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-rs-k6-lebensraeume-wald` | Lebensraum Wald beobachten und beschreiben | `biologie-klasse-6:bi-k6-lb4-wald`<br>`biologie-klasse-6:bi-k6-lb1-baeume` | Wald als im Lehrplan genannter Lebensraum; Bäume als Lebensformen. | §3, S. 12; Fachwissen: ausgewählte Lebensräume (z. B. Feld, Wald, Park, See, Fluss) beobachten und beschreiben |
| `sks-bio-rs-k6-lebensraeume-gewaesser` | Lebensraum See, Fluss und Pfütze | `biologie-klasse-6:bi-k6-lbw-pfuetze`<br>`biologie-klasse-9:bi-k9-lb2-gewaesser` | Quelle k9-lb2-gewaesser aus Gym K9 (Zonierung, Plankton). Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 12; Fachwissen: ausgewählte Lebensräume (See, Fluss) beobachten und beschreiben |
| `sks-bio-rs-k6-lebensraeume-feld-park` | Lebensräume Feld und Park | **Platzhalter** (`sources: []`) | Kein Gym-Master für Feld/Park im Sek-Niveau. | §3, S. 12; Fachwissen: Lebensräume (z. B. Feld, Wald, Park); Erkenntnisse gewinnen: Informationen durch Exkursionen vor Ort entnehmen |
| `sks-bio-rs-k6-lebensraeume-angepasstheit` | Angepasstheit von Lebewesen an den Lebensraum | `biologie-klasse-5:bi-k5-lbw-winter` | Angepasstheit exemplarisch am Wirbeltier im Winter; Zusammenhang Angepasstheit und Struktur des Lebensraums. | §3, S. 12; Wissensbestände: Zusammenhang zwischen Angepasstheit der Lebewesen und Struktur der Lebensräume |
| `sks-bio-rs-k6-lebensraeume-nahrungsbeziehungen` | Nahrungsbeziehungen im Lebensraum | `biologie-klasse-6:bi-k6-lb4-nahrung` | Nahrungsbeziehungen und Stockwerke. | §3, S. 12; Fachwissen: Nahrungsbeziehungen von Lebewesen und deren Angepasstheit erkennen, beschreiben und erklären |
| `sks-bio-rs-k6-lebensraeume-stoffkreislaeufe` | Stoffkreisläufe in ausgewählten Lebensräumen | **Platzhalter** (`sources: []`) | Gym-Master dazu liegt erst in K9 (dort für Sek 9/10 gebunden); für 5/6 qualitative Ergänzung nötig. | §3, S. 12; Fachwissen: Stoffkreisläufe in ausgewählten Lebensräumen erkennen und erklären |
| `sks-bio-rs-k6-lebensraeume-menschlicher-einfluss` | Veränderung von Lebensgrundlagen durch den Menschen | `biologie-klasse-6:bi-k6-lb4-waldschutz` | Nur Wald-Beispiel; Boden/Wasser/Luft allgemein ergänzungsbedürftig. | §3, S. 12; Fachwissen: Veränderungen von Lebensgrundlagen (Boden, Wasser, Luft) durch den Menschen erkennen und erläutern; Bewerten: Auswirkungen menschlichen Handelns beurteilen |

### Klasse 7 · RS

**Phänomene der Mikrobiologie beobachten und darstellen** (`sks-bio-k7-mikrobiologie`, Lehrplan §3.3, S. 13; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-rs-k7-mikrobiologie-zelle` | Pflanzen- und Tierzelle, Zellorganellen | `biologie-klasse-6:bi-k6-lb5-zellen`<br>`biologie-klasse-6:bi-k6-lb5-organellen-energie` | Zelle als Grundbaueinheit; Quellen aus Gym K6. | §3, S. 13; Fachwissen: Zellen als strukturelle und funktionelle Grundbaueinheiten beschreiben und vergleichen; Wissensbestände: Zellorganellen |
| `sks-bio-rs-k7-mikrobiologie-mikroskop` | Lichtmikroskop handhaben | `biologie-klasse-6:bi-k6-lb5-mikroskop` | Handhabung und Grenzen des Mikroskops. | §3, S. 13; Fachwissen: Lichtmikroskop handhaben; Bewerten: Möglichkeiten und Grenzen technischer Geräte |
| `sks-bio-rs-k7-mikrobiologie-gewebe` | Gewebe mikroskopieren und zeichnen | **Platzhalter** (`sources: []`) | Gym-Master zu Geweben nur in der Oberstufe (tabu). | §3, S. 13; Erkenntnisse gewinnen: Gewebe mikroskopieren und zeichnen |
| `sks-bio-rs-k7-mikrobiologie-einzeller` | Einzeller und ihre Lebensfunktionen | **Platzhalter** (`sources: []`) | Kein Gym-Master zu Einzellern. | §3, S. 13; Fachwissen: Einzeller beschreiben und vergleichen; Erkenntnisse gewinnen: einfache Experimente zu Lebensfunktionen von Einzellern |
| `sks-bio-rs-k7-mikrobiologie-zellteilung` | Zellteilung für Wachstum, Fortpflanzung und Vermehrung | **Platzhalter** (`sources: []`) | Gym-Master Mitose/Meiose liegt in K10 (dort in der Genetik-Area gebunden); für 7/8 Abbildungs-/Prozessaufgaben ergänzen. | §3, S. 13; Fachwissen: Bedeutung der Zellteilung für Wachstum, Fortpflanzung und Vermehrung erläutern; Erkenntnisse gewinnen: Zellteilung als Prozess beschreiben |
| `sks-bio-rs-k7-mikrobiologie-bakterien-bau` | Bakterien: Bau und Besonderheiten | `biologie-klasse-7:bi-k7-lb1-mikroben`<br>`biologie-klasse-7:bi-k7-lb1-bakterien-bau` | Bau der Bakterien. | §3, S. 13; Fachwissen: Bau der Bakterien beschreiben und Besonderheiten ableiten |
| `sks-bio-rs-k7-mikrobiologie-bakterien-bedeutung` | Bedeutung der Bakterien in der Natur und für den Menschen | `biologie-klasse-7:bi-k7-lbw-mikroben` | Wahlbereich Gym K7. | §3, S. 13; Fachwissen: Bedeutung der Bakterien in der Natur und für den Menschen erkennen und erläutern |
| `sks-bio-rs-k7-mikrobiologie-infektion-hygiene` | Infektionskrankheiten und Hygiene | `biologie-klasse-7:bi-k7-lb1-hygiene`<br>`biologie-klasse-7:bi-k7-lb1-viren` | Viren im Lehrplan nicht ausdrücklich genannt (nur Aids/Immunisierung); als Krankheitserreger exemplarisch. | §3, S. 13; Fachwissen: Bakterien und Infektionskrankheiten; Bewerten: eigenes Gesundheitsverhalten bewerten |

**System und Systemebenen am Beispiel des Menschen (Teil 1: Organsysteme, Stoff- und Energiewechsel)** (`sks-bio-k7-mensch`, Lehrplan §3.3, S. 14; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-rs-k7-mensch-systemebenen` | Zellen, Gewebe, Organe und Organsysteme als System | `biologie-klasse-9:bi-k9-lb1-organisation` | Quelle k9-lb1-organisation aus Gym K9. Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 14; Fachwissen: Zellen, Gewebe, Organe und Organsysteme als System erklären und Systemebenen charakterisieren |
| `sks-bio-rs-k7-mensch-ernaehrung` | Nährstoffe und ausgewogene Ernährung | `biologie-klasse-7:bi-k7-lb3-ernaehrung`<br>`biologie-klasse-7:bi-k7-lb3-naehrstoffe` | Experiment zum Nährstoffnachweis im Lehrplan. | §3, S. 14; Erkenntnisse gewinnen: Experimente zum Nährstoffnachweis durchführen und protokollieren |
| `sks-bio-rs-k7-mensch-verdauung` | Verdauungsorgane und Resorption | `biologie-klasse-7:bi-k7-lb3-organe` | Stoffwechsel der Organsysteme. | §3, S. 14; Fachwissen: Stoff- und Energiewechselvorgänge unter Berücksichtigung der Wechselwirkung der Organsysteme darstellen |
| `sks-bio-rs-k7-mensch-ernaehrung-gesundheit` | Ernährungsformen, Essstörungen und Gesundheit | `biologie-klasse-7:bi-k7-lb3-ernaehrungsformen` | Falsche Ernährung als Gesundheitsrisiko. | §3, S. 14; Bewerten: Zusammenhang zwischen ungesunder Lebensweise (z. B. falsche Ernährung) und möglichen Erkrankungen |
| `sks-bio-rs-k7-mensch-atmung` | Atmung: Lunge, Gasaustausch und Atemmechanik | `biologie-klasse-7:bi-k7-lb3-atmung`<br>`biologie-klasse-7:bi-k7-lb3-lunge`<br>`biologie-klasse-7:bi-k7-lb3-gasaustausch`<br>`biologie-klasse-7:bi-k7-lb3-atemmechanik` | Atemfrequenz-Messung als Experiment im Lehrplan. | §3, S. 14; Erkenntnisse gewinnen: einfache, selbst geplante Experimente (z. B. Atemfrequenzmessungen) |
| `sks-bio-rs-k7-mensch-ausscheidung` | Haut und Niere als Ausscheidungsorgane | `biologie-klasse-7:bi-k7-lb3-haut-niere` | Organsysteme. | §3, S. 14; Fachwissen: Stoffwechselvorgänge der Organsysteme darstellen |
| `sks-bio-rs-k7-mensch-atmung-gesundheit` | Gesunderhaltung von Atmung und Ausscheidung | `biologie-klasse-7:bi-k7-lb3-organe-schutz` | Lebensführung und Gesunderhaltung (z. B. Nikotin). | §3, S. 14; Kommunizieren: Zusammenhang zwischen gesunder Lebensführung und Gesunderhaltung der Organe beschreiben und diskutieren |
| `sks-bio-rs-k7-mensch-blutkreislauf` | Blutkreislauf: Herz und Gefäße | `biologie-klasse-7:bi-k7-lb2-blut`<br>`biologie-klasse-7:bi-k7-lb2-herz`<br>`biologie-klasse-7:bi-k7-lb2-gefaesse` | Organsystem Herz-Kreislauf; Blutbestandteile. | §3, S. 14; Wissensbestände: Organe und Organsysteme des Menschen als System; Stoff- und Energiewechsel |
| `sks-bio-rs-k7-mensch-puls-blutdruck` | Puls und Blutdruck messen | `biologie-klasse-7:bi-k7-lb2-puls-blutdruck` | Puls-/Blutdruckmessung als Experiment im Lehrplan. | §3, S. 14; Erkenntnisse gewinnen: Blutdruck- und Pulsmessungen planen und auswerten |
| `sks-bio-rs-k7-mensch-kreislauf-gesundheit` | Gesunderhaltung von Herz und Kreislauf | `biologie-klasse-7:bi-k7-lb2-kreislauf-gesundheit` | Lebensführung und Gesundheit. | §3, S. 14; Wissensbestände: Zusammenhang von Lebensführung und Gesundheit |
| `sks-bio-rs-k7-mensch-immunbiologie` | Immunbiologie: Abwehr, Immunisierung und Immunität | `biologie-klasse-7:bi-k7-lb2-immun` | Immunisierung/Immunität als Beispiel im Lehrplan. | §3, S. 14; Erkenntnisse gewinnen: Zusammenhang Blutbestandteile – Infektionshäufigkeit/Immunität; Kommunizieren: Immunisierung/Immunität |
| `sks-bio-rs-k7-mensch-skelett-muskulatur` | Skelett und Muskulatur als Einheit | `biologie-klasse-7:bi-k7-lb4-skelett`<br>`biologie-klasse-7:bi-k7-lb4-muskeln`<br>`biologie-klasse-7:bi-k7-lb4-gelenke` | Skelett und Muskulatur als strukturelle und funktionelle Einheit. | §3, S. 14; Fachwissen: Skelett und Muskulatur als strukturelle und funktionelle Einheit beschreiben |
| `sks-bio-rs-k7-mensch-haltung-fitness` | Haltung, Fitness und Gesundheit | `biologie-klasse-7:bi-k7-lb4-haltung`<br>`biologie-klasse-7:bi-k7-lbw-fitness` | Lehrplan nennt Leistungsfähigkeit und Lebensführung nur allgemein; Haltung als Anwendungsbeispiel. | §3, S. 14; Fachwissen: Bedeutung für die Leistungsfähigkeit erläutern |

### Klasse 8 · RS

**System und Systemebenen am Beispiel des Menschen (Teil 2: Sexualität und Individualentwicklung)** (`sks-bio-k8-mensch`, Lehrplan §3.3, S. 14; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-rs-k8-mensch-sexualitaet` | Sexualität und Keimdrüsen des Menschen | `biologie-klasse-8:bi-k8-lb2-sexualitaet`<br>`biologie-klasse-8:bi-k8-lb2-geschlechtsorgane` | Phasen der Individualentwicklung. | §3, S. 14; Fachwissen: Sexualität und Phasen der Individualentwicklung des Menschen beschreiben |
| `sks-bio-rs-k8-mensch-zyklus` | Menstruationszyklus und Hormone | `biologie-klasse-8:bi-k8-lb2-zyklus` | Biologische Grundlagen der Fortpflanzung. | §3, S. 14; Wissensbestände: Sexualität und Individualentwicklung des Menschen |
| `sks-bio-rs-k8-mensch-schwangerschaft` | Schwangerschaft, Geburt und Entwicklung | `biologie-klasse-8:bi-k8-lb2-schwangerschaft`<br>`biologie-klasse-8:bi-k8-lb2-entwicklung` | Individualentwicklung. | §3, S. 14; Fachwissen: Phasen der Individualentwicklung des Menschen beschreiben |
| `sks-bio-rs-k8-mensch-verhuetung` | Verhütung, Schutz und Verantwortung | `biologie-klasse-8:bi-k8-lb2-verantwortung` | Schwangerschaftsverhütung als Bewertungsbeispiel. | §3, S. 14; Bewerten: sexuelles Verhalten unter biologischen und ethischen Gesichtspunkten bewerten (z. B. Schwangerschaftsverhütung, Aids) |
| `sks-bio-rs-k8-mensch-sti` | Sexuell übertragbare Krankheiten und Aids | `biologie-klasse-8:bi-k8-lb2-sti` | Aids ist im Lehrplan namentlich genannt. | §3, S. 14; Wissensbestände: Zusammenhang von Lebensführung und Gesundheit (z. B. Immunisierung, Aids) |
| `sks-bio-rs-k8-mensch-vielfalt` | Sexuelle Vielfalt und Alltagsvorstellungen | `biologie-klasse-8:bi-k8-lb2-vielfalt` | Homosexualität als Beispiel für Alltagsvorstellungen im Lehrplan. | §3, S. 14; Kommunizieren: biologische Phänomene erklären und Alltagsvorstellungen dazu in Beziehung setzen (z. B. Homosexualität) |

### Klasse 9 · RS

**Grundlagen des Verhaltens anwenden** (`sks-bio-k9-verhalten`, Lehrplan §3.4, S. 15; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-rs-k9-verhalten-reizbarkeit` | Reizbarkeit und Sinne | `biologie-klasse-8:bi-k8-lb1-sinne` | Reiz-Reaktionskette als Beispiel im Lehrplan. | §3, S. 15; Fachwissen: Reizbarkeit als Kennzeichen aller Organismen erläutern (z. B. Reiz-Reaktionskette) |
| `sks-bio-rs-k9-verhalten-reflexe` | Nervenzelle, Reflex und Reflexbogen | `biologie-klasse-8:bi-k8-lb1-nerv-reflex` | Reflexe als Verhaltensäußerungen. | §3, S. 15; Erkenntnisse gewinnen: Verhaltensäußerungen (z. B. Reflexe) beobachten, beschreiben und gegenüberstellen |
| `sks-bio-rs-k9-verhalten-nervensysteme` | Nervensysteme und Gehirn | `biologie-klasse-8:bi-k8-lb1-gehirn`<br>`biologie-klasse-8:bi-k8-lb1-vegetativ` | Vergleich verschiedener Nervensysteme nur teilweise abgedeckt; Gym-Wahlbereich Nervensysteme ist Oberstufe (tabu). | §3, S. 15; Fachwissen: verschiedene Nervensysteme in Bau, Funktion und Leistung vergleichen |
| `sks-bio-rs-k9-verhalten-sinnesorgane` | Sinnesorgane: Auge, Ohr, Akkommodation | `biologie-klasse-8:bi-k8-lb1-auge-ohr`<br>`biologie-klasse-8:bi-k8-lb1-auge-akkommodation`<br>`biologie-klasse-8:bi-k8-lb1-haut` | Akkommodation als Experiment im Lehrplan. | §3, S. 15; Fachwissen: Zusammenhänge zwischen Struktur und Funktion ausgewählter Sinnesorgane (z. B. Auge, Ohr) erklären; Experimente (z. B. Akkommodation) |
| `sks-bio-rs-k9-verhalten-nerven-gesundheit` | Gesunderhaltung von Sinnesorganen und Nervensystem | `biologie-klasse-8:bi-k8-lb1-nerv-gesundheit` | Wissensbestand: deren Gesunderhaltung beim Menschen. | §3, S. 15; Wissensbestände: Bau und Funktion ausgewählter Sinnesorgane und des Nervensystems sowie deren Gesunderhaltung |
| `sks-bio-rs-k9-verhalten-drogen` | Drogen, Sucht und Folgen | `biologie-klasse-8:bi-k8-lb1-sucht` | Wirkung auf Nervensystem und Organfunktionen. | §3, S. 15; Fachwissen: Wirkung verschiedener Drogen auf Organfunktionen und Nervensystem des Menschen beschreiben |
| `sks-bio-rs-k9-verhalten-verhaltensanpassung` | Verhaltensanpassungen und Anpassungswert | `biologie-klasse-10:bi-k10-lb2-verhalten` | Quelle k10-lb2-verhalten aus Gym K10 (Prägung, Lernen). Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 15; Kommunizieren: Verhaltensanpassungen von Organismen veranschaulichen; Bewerten: Anpassungswert von Verhaltensäußerungen beurteilen |
| `sks-bio-rs-k9-verhalten-lernen` | Lernen, Lerntypen und Verhaltensexperimente | `biologie-klasse-10:bi-k10-lbw-lernen` | Lerntypentest/Labyrinthversuche als Beispiele im Lehrplan. Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 15; Erkenntnisse gewinnen: situationsbezogene Verhaltensexperimente (z. B. Lerntypentest, Labyrinthversuche) planen, durchführen und auswerten |

**Wechselwirkungen zwischen Organismen und Umwelt erläutern** (`sks-bio-k9-oekosystem`, Lehrplan §3.4, S. 16; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-rs-k9-oekosystem-oekosystem` | Ökosystem und Biosphäre als System | `biologie-klasse-9:bi-k9-lb2-oekosystem`<br>`biologie-klasse-9:bi-k9-lb2-wald-gewaesser` | Biotop/Biozönose, Systemebenen. | §3, S. 16; Fachwissen: Biosphäre und Ökosystem (Biotop/Biozönose) als System erklären |
| `sks-bio-rs-k9-oekosystem-umweltfaktoren` | Abiotische und biotische Umweltfaktoren | `biologie-klasse-9:bi-k9-lb2-faktoren` | Wechselbeziehungen der Faktoren. | §3, S. 16; Erkenntnisse gewinnen: Wechselbeziehungen zwischen biotischen und abiotischen Umweltfaktoren beobachten, beschreiben und erklären |
| `sks-bio-rs-k9-oekosystem-angepasstheit` | Angepasstheit an Umweltfaktoren | `biologie-klasse-9:bi-k9-lbw-wiese` | Wahlbereich Wiese als Beispiel für Angepasstheit. | §3, S. 16; Fachwissen: Angepasstheit ausgewählter Organismen an biotische und abiotische Umweltfaktoren erklären |
| `sks-bio-rs-k9-oekosystem-nahrungsbeziehungen` | Nahrungsbeziehungen in Ökosystemen | `biologie-klasse-9:bi-k9-lb2-nahrungskette` | Modelle zur Erläuterung. | §3, S. 16; Fachwissen: Nahrungsbeziehungen in ausgewählten Ökosystemen darstellen |
| `sks-bio-rs-k9-oekosystem-stoffkreislaeufe` | Stoffkreisläufe und Energiefluss | `biologie-klasse-9:bi-k9-lb2-stoffkreis`<br>`biologie-klasse-9:bi-k9-lb2-stickstoff` | Quelle ist auch Basis für die 5/6-Ergänzung. | §3, S. 16; Fachwissen: Stoffkreisläufe und Energiefluss in ausgewählten Ökosystemen darstellen |
| `sks-bio-rs-k9-oekosystem-experimente-pflanzen` | Experimente zum Pflanzenwachstum (Licht, Wasser, Nährsalze) | `biologie-klasse-9:bi-k9-lb1-fotosynthese`<br>`biologie-klasse-9:bi-k9-lb1-wasser` | Hypothesengeleitete Experimente; Quellen aus Gym K9 Pflanzenphysiologie. Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 16; Erkenntnisse gewinnen: hypothesengeleitete Experimente (z. B. Einfluss von Licht, Wasser, Nährsalzen auf Pflanzenwachstum) planen, durchführen und auswerten |
| `sks-bio-rs-k9-oekosystem-arten-bestimmen` | Arten im Ökosystem bestimmen | `biologie-klasse-9:bi-k9-lb1-bestimmung` | Bestimmungsliteratur. | §3, S. 16; Erkenntnisse gewinnen: Arten im Ökosystem mithilfe geeigneter Bestimmungsliteratur ermitteln |
| `sks-bio-rs-k9-oekosystem-eingriffe` | Eingriffe des Menschen in Ökosysteme | `biologie-klasse-9:bi-k9-lb2-gewaesser-mensch`<br>`biologie-klasse-9:bi-k9-lb2-klima` | Verkehrswege als LP-Beispiel; Gewässer/Klima als weitere Beispiele. | §3, S. 16; Fachwissen: Eingriffe des Menschen in die Natur und Kriterien für solche Entscheidungen erörtern; Bewerten: Einfluss des Menschen auf Ökosysteme |
| `sks-bio-rs-k9-oekosystem-nachhaltigkeit` | Nachhaltige Entwicklung, drei Säulen, AGENDA 21 | **Platzhalter** (`sources: []`) | Kein Gym-Master K5–K10. | §3, S. 16; Fachwissen: die drei Säulen (ökonomisch, ökologisch, sozial) nachhaltiger Entwicklung dokumentieren; Wissensbestände: Umwelt- und Naturschutz/AGENDA 21 |

### Klasse 10 · RS

**Vererbungsvorgänge als Merkmal des Lebens darstellen und deren Gesetzmäßigkeiten anwenden** (`sks-bio-k10-genetik`, Lehrplan §3.4, S. 17; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-rs-k10-genetik-variabilitaet` | Variabilität als Ausdruck genetischer Vielfalt | `biologie-klasse-10:bi-k10-lb1-genetik`<br>`biologie-klasse-10:bi-k10-lb1-geschlecht` | Fortpflanzung und genetische Vielfalt. | §3, S. 17; Fachwissen: Variabilität als Ausdruck der genetischen Vielfalt exemplarisch beschreiben und erklären |
| `sks-bio-rs-k10-genetik-zellteilung` | Fortpflanzungsformen und Zellteilungsvorgänge | `biologie-klasse-10:bi-k10-lb1-mutation-meiose` | Quelle enthält auch Mutation; Meiose-Details ggf. vereinfachen. | §3, S. 17; Fachwissen: Fortpflanzungsformen und Zellteilungsvorgänge erklären und vergleichen |
| `sks-bio-rs-k10-genetik-mendel` | 1. und 2. mendelsche Regel | `biologie-klasse-10:bi-k10-lb1-mendel` | Lehrplan verlangt nur 1. und 2. Regel; 3. Regel (Neukombination) ggf. weglassen. | §3, S. 17; Fachwissen: 1. und 2. mendelsche Regel anwenden (z. B. klassische Züchtung) |
| `sks-bio-rs-k10-genetik-dna-struktur` | Struktur der DNA | `biologie-klasse-10:bi-k10-lb1-dna`<br>`biologie-klasse-10:bi-k10-lb1-dna-entdeckung` | Struktur der DNA als Grundlage der Vererbung. | §3, S. 17; Fachwissen: Struktur der DNA als Grundlage der Vererbung beschreiben |
| `sks-bio-rs-k10-genetik-dna-funktion` | Funktion der DNA, Replikation | `biologie-klasse-10:bi-k10-lb1-replikation` | Proteinsynthese (bi-k10-lb1-proteinsynthese) geht über den Lehrplan hinaus und bleibt ungenutzt. Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 17; Erkenntnisse gewinnen: Einheit von Struktur und Funktion der DNA beschreiben |
| `sks-bio-rs-k10-genetik-mutation` | Mutation und Erbkrankheiten | `biologie-klasse-10:bi-k10-lb1-erbkrankheiten` | Mutation als Veränderung auf zellulärer Ebene, Folgen z. B. Erbkrankheiten. | §3, S. 17; Fachwissen: Mutation als Veränderung des Organismus auf zellulärer Ebene beschreiben und Folgen ableiten (z. B. Erbkrankheiten) |
| `sks-bio-rs-k10-genetik-modifikation` | Modifikation als Anpassung innerhalb genetischer Grenzen | **Platzhalter** (`sources: []`) | Kein Gym-Master zur Modifikation (Vergleich Modifikation/Mutation fehlt). | §3, S. 17; Fachwissen: Modifikation als Anpassungserscheinung beschreiben und erläutern; Erkenntnisse gewinnen: Modifikationen und Mutationen vergleichen |
| `sks-bio-rs-k10-genetik-humangenetik` | Humangenetik und Blutgruppen | `biologie-klasse-10:bi-k10-lb1-humangenetik`<br>`biologie-klasse-10:bi-k10-lb1-blutgruppen` | Blutgruppenvererbung (Codominanz) geht über 1./2. Regel hinaus. Vorsicht: Gym-Niveau über Sek-Lehrplan, nur einfache/qualitative Aufgaben. | §3, S. 17; Kommunizieren: Chancen und Risiken wissenschaftlicher Forschung in der Genetik diskutieren |
| `sks-bio-rs-k10-genetik-gentechnik` | Klassische Züchtung und Gentechnik | `biologie-klasse-10:bi-k10-lb1-zuechtung`<br>`biologie-klasse-10:bi-k10-lbw-transgen` | Verfahren, Chancen und Risiken der Gentechnik; Bewertung/Ethik im Lehrplan. | §3, S. 17; Fachwissen: Verfahren der Gentechnik beschreiben; Bewerten: wissenschaftliche Arbeit unter ethischen Gesichtspunkten |

**Grundlagen der Evolution interpretieren** (`sks-bio-k10-evolution`, Lehrplan §3.4, S. 18; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-bio-rs-k10-evolution-komplexitaet` | Entwicklung von einfachen zu komplexen Organismen | `biologie-klasse-10:bi-k10-lb2-progression`<br>`biologie-klasse-10:bi-k10-lb3-erdzeit` | Entwicklung der Lebewesen im Zeitverlauf. | §3, S. 18; Fachwissen: Entwicklung von einfachen zu komplexen Organismen beschreiben |
| `sks-bio-rs-k10-evolution-theorien` | Evolutionstheorien und Entstehung des Lebens | `biologie-klasse-10:bi-k10-lb2-evolutionstheorie`<br>`biologie-klasse-10:bi-k10-lbw-leben` | Hypothesen und Theorien zur Stammesgeschichte vergleichen. | §3, S. 18; Fachwissen: Hypothesen und Theorien zur Stammesgeschichte vergleichen; Wissensbestände: Evolutionstheorien (z. B. Darwin) |
| `sks-bio-rs-k10-evolution-faktoren` | Evolutionsfaktoren: Variabilität, Selektion, Artbildung | `biologie-klasse-10:bi-k10-lb2-artenvielfalt`<br>`biologie-klasse-10:bi-k10-lb2-selektion`<br>`biologie-klasse-10:bi-k10-lb2-artbildung` | Evolutionsfaktoren an Beispielen. | §3, S. 18; Fachwissen: Variabilität als Folge von Modifikation und Mutation und deren Bedeutung für die Evolution; Erkenntnisse gewinnen: Wirken von Evolutionsfaktoren |
| `sks-bio-rs-k10-evolution-belege` | Evolutionsbelege | `biologie-klasse-10:bi-k10-lb2-evolutionsbelege`<br>`biologie-klasse-10:bi-k10-lb3-methoden` | Strukturelle und funktionelle Gemeinsamkeiten als Ergebnis stammesgeschichtlicher Entwicklung. | §3, S. 18; Fachwissen: Gemeinsamkeiten und Unterschiede als Ergebnis stammesgeschichtlicher Entwicklung nachweisen; Wissensbestände: Evolutionsbelege |
| `sks-bio-rs-k10-evolution-angepasstheit-evolution` | Angepasstheit als Ergebnis der Evolution | `biologie-klasse-10:bi-k10-lb2-spezialisierung` | Angepasstheit an Umweltbedingungen als Ergebnis der Evolution. | §3, S. 18; Erkenntnisse gewinnen: Angepasstheit von Organismen an Umweltbedingungen als Ergebnis der biologischen Evolution beobachten, beschreiben und erklären |
| `sks-bio-rs-k10-evolution-stammesgeschichte-mensch` | Stammesgeschichte des Menschen | `biologie-klasse-10:bi-k10-lb3-mensch`<br>`biologie-klasse-10:bi-k10-lb3-menschenaffen`<br>`biologie-klasse-10:bi-k10-lb3-homininen` | Abstammung des Menschen. | §3, S. 18; Fachwissen: Abstammung des Menschen; Erkenntnisse gewinnen: stammesgeschichtliche Verwandtschaft des Menschen beschreiben und analysieren |
| `sks-bio-rs-k10-evolution-gleichwertigkeit` | Biologische und kulturelle Evolution, Gleichwertigkeit der Menschen | `biologie-klasse-10:bi-k10-lb3-kultur` | Zuordnung zum Bewerten-Bereich ist eine Näherung. | §3, S. 18; Bewerten: Gleichwertigkeit der heutigen Menschen nachweisen |


### 4a. Quellen über Sek-Niveau („Vorsicht“)

| Pack-Thema (ohne Profilkennung) | Titel | Master-Quellen | Profil |
|---|---|---|---|
| `sks-bio-*-k6-lebensraeume-gewaesser` | Lebensraum See, Fluss und Pfütze | `biologie-klasse-6:bi-k6-lbw-pfuetze`, `biologie-klasse-9:bi-k9-lb2-gewaesser` | HS+RS |
| `sks-bio-*-k7-mensch-systemebenen` | Zellen, Gewebe, Organe und Organsysteme als System | `biologie-klasse-9:bi-k9-lb1-organisation` | HS+RS |
| `sks-bio-*-k9-verhalten-verhaltensanpassung` | Verhaltensanpassungen und Anpassungswert | `biologie-klasse-10:bi-k10-lb2-verhalten` | HS+RS |
| `sks-bio-*-k9-verhalten-lernen` | Lernen, Lerntypen und Verhaltensexperimente | `biologie-klasse-10:bi-k10-lbw-lernen` | HS+RS |
| `sks-bio-*-k9-oekosystem-experimente-pflanzen` | Experimente zum Pflanzenwachstum (Licht, Wasser, Nährsalze) | `biologie-klasse-9:bi-k9-lb1-fotosynthese`, `biologie-klasse-9:bi-k9-lb1-wasser` | HS+RS |
| `sks-bio-*-k10-genetik-dna-funktion` | Funktion der DNA, Replikation | `biologie-klasse-10:bi-k10-lb1-replikation` | RS |
| `sks-bio-*-k10-genetik-humangenetik` | Humangenetik und Blutgruppen | `biologie-klasse-10:bi-k10-lb1-humangenetik`, `biologie-klasse-10:bi-k10-lb1-blutgruppen` | RS |

Empfehlung für B5b: bei diesen Themen `maxDifficulty` prüfen (Master-`difficulty` am Master nicht ausgewertet) und für HS ggf. `difficultyReason` ergänzen (Guard d).

## 5. Nicht genutzte Master-Topics (Klasse 5–10)

30 ungenutzt (in beiden Profilen). Hinweis in Klammern: Passung zum Lehrplan, soweit begründet; sonst schlicht im Sek-LP nicht genannt.

- **Klasse 5** (4):
  - `biologie-klasse-5:bi-k5-lb4-kriechtiere-schutz` – Kriechtiere – Schutz und Artenschutz
  - `biologie-klasse-5:bi-k5-lb5-voegel-schutz` – Vögel – Schutz und Artenschutz
  - `biologie-klasse-5:bi-k5-lb6-saeuger-schutz` – Säugetiere – Schutz und Vielfalt
  - `biologie-klasse-5:bi-k5-lbw-saurier` – Kriechtiere vergangener Zeiten
- **Klasse 6** (7):
  - `biologie-klasse-6:bi-k6-lb4-sporempflanzen` – Moose, Farne und Pilze im Wald
  - `biologie-klasse-6:bi-k6-lb5-zelltheorie` – Zelltheorie und Geschichte (Geschichte der Zelltheorie nicht im LP)
  - `biologie-klasse-6:bi-k6-lbw-weichtiere` – Weichtiere
  - `biologie-klasse-6:bi-k6-lbw-schnecken` – Schnecken
  - `biologie-klasse-6:bi-k6-lbw-muscheln` – Muscheln
  - `biologie-klasse-6:bi-k6-lbw-kopffuesser` – Kopffüßer
  - `biologie-klasse-6:bi-k6-lbw-heilen` – Pflanzen helfen heilen
- **Klasse 7** (1):
  - `biologie-klasse-7:bi-k7-lbw-ernaehrung-persoenlichkeit` – Ernährung und Persönlichkeit
- **Klasse 8** (6):
  - `biologie-klasse-8:bi-k8-lb1-hormone` – Hormonsystem (Hormonsystem im Sek-LP nicht genannt)
  - `biologie-klasse-8:bi-k8-lb1-blutzucker` – Blutzuckerregulation und Regelkreis (Regelkreis im Sek-LP nicht genannt)
  - `biologie-klasse-8:bi-k8-lb1-hypophyse` – Hypophyse und Nerven-Hormon-Regulation (im Sek-LP nicht genannt)
  - `biologie-klasse-8:bi-k8-lbw-stress` – Stress und Stressbewältigung
  - `biologie-klasse-8:bi-k8-lbw-sinne` – Erleben mit allen Sinnen
  - `biologie-klasse-8:bi-k8-lbw-erste-hilfe` – Erste Hilfe
- **Klasse 9** (11):
  - `biologie-klasse-9:bi-k9-lb1-pflanzen` – Samenpflanzen – Physiologie Überblick
  - `biologie-klasse-9:bi-k9-lb1-blatt` – Spaltöffnungen und Blattgewebe
  - `biologie-klasse-9:bi-k9-lb1-wurzel-spross` – Wurzel, Spross und Leitgewebe
  - `biologie-klasse-9:bi-k9-lb1-bluete` – Blüte, Bestäubung und Samenverbreitung
  - `biologie-klasse-9:bi-k9-lb1-organellen` – Chloroplasten und Mitochondrien (über Niveau; Organellen in Kl. 7 über Gym K6)
  - `biologie-klasse-9:bi-k9-lb1-zellatmung` – Zellatmung als Dissimilation (Dissimilation nicht im Sek-LP (über Niveau))
  - `biologie-klasse-9:bi-k9-lb1-stoffwechsel` – Stoffwechsel: Assimilation und Dissimilation (Assimilation/Dissimilation nicht im Sek-LP (über Niveau))
  - `biologie-klasse-9:bi-k9-lb2-population` – Populationen und Tragfähigkeit
  - `biologie-klasse-9:bi-k9-lb2-sukzession` – Sukzession und Verlandung
  - `biologie-klasse-9:bi-k9-lbw-pilze` – Mannigfaltigkeit der Pilze
  - `biologie-klasse-9:bi-k9-lbw-bier` – Von der Gerste zum Bier
- **Klasse 10** (1):
  - `biologie-klasse-10:bi-k10-lb1-proteinsynthese` – Proteinsynthese: Transkription und Translation (über Sek-Niveau (LP nennt nur Struktur und Funktion der DNA))

## 6. Fehlende Inhalte (Platzhalter)

Pack-Themen ohne Master (`sources: []`), Eingabe für den späteren Ergänzungspool (B5c). Oberstufen-Inhalte (`bi-gk*`, `bi-lk*`) wurden bewusst nicht verwendet.

| Pack-Thema (HS-ID / RS-ID) | Titel | Lehrplan-Bezug | Profil | Hinweis |
|---|---|---|---|---|
| `sks-bio-hs-k6-lebensraeume-feld-park`<br>`sks-bio-rs-k6-lebensraeume-feld-park` | Lebensräume Feld und Park | §3, S. 12; Fachwissen: Lebensräume (z. B. Feld, Wald, Park); Erkenntnisse gewinnen: Informationen durch Exkursionen vor Ort entnehmen | HS+RS | Kein Gym-Master für Feld/Park im Sek-Niveau. |
| `sks-bio-hs-k6-lebensraeume-stoffkreislaeufe`<br>`sks-bio-rs-k6-lebensraeume-stoffkreislaeufe` | Stoffkreisläufe in ausgewählten Lebensräumen | §3, S. 12; Fachwissen: Stoffkreisläufe in ausgewählten Lebensräumen erkennen und erklären | HS+RS | Gym-Master dazu liegt erst in K9 (dort für Sek 9/10 gebunden); für 5/6 qualitative Ergänzung nötig. |
| `sks-bio-hs-k7-mikrobiologie-gewebe`<br>`sks-bio-rs-k7-mikrobiologie-gewebe` | Gewebe mikroskopieren und zeichnen | §3, S. 13; Erkenntnisse gewinnen: Gewebe mikroskopieren und zeichnen | HS+RS | Gym-Master zu Geweben nur in der Oberstufe (tabu). |
| `sks-bio-hs-k7-mikrobiologie-einzeller`<br>`sks-bio-rs-k7-mikrobiologie-einzeller` | Einzeller und ihre Lebensfunktionen | §3, S. 13; Fachwissen: Einzeller beschreiben und vergleichen; Erkenntnisse gewinnen: einfache Experimente zu Lebensfunktionen von Einzellern | HS+RS | Kein Gym-Master zu Einzellern. |
| `sks-bio-hs-k7-mikrobiologie-zellteilung`<br>`sks-bio-rs-k7-mikrobiologie-zellteilung` | Zellteilung für Wachstum, Fortpflanzung und Vermehrung | §3, S. 13; Fachwissen: Bedeutung der Zellteilung für Wachstum, Fortpflanzung und Vermehrung erläutern; Erkenntnisse gewinnen: Zellteilung als Prozess beschreiben | HS+RS | Gym-Master Mitose/Meiose liegt in K10 (dort in der Genetik-Area gebunden); für 7/8 Abbildungs-/Prozessaufgaben ergänzen. |
| `sks-bio-hs-k9-oekosystem-nachhaltigkeit`<br>`sks-bio-rs-k9-oekosystem-nachhaltigkeit` | Nachhaltige Entwicklung, drei Säulen, AGENDA 21 | §3, S. 16; Fachwissen: die drei Säulen (ökonomisch, ökologisch, sozial) nachhaltiger Entwicklung dokumentieren; Wissensbestände: Umwelt- und Naturschutz/AGENDA 21 | HS+RS | Kein Gym-Master K5–K10. |
| `sks-bio-rs-k10-genetik-modifikation` | Modifikation als Anpassung innerhalb genetischer Grenzen | §3, S. 17; Fachwissen: Modifikation als Anpassungserscheinung beschreiben und erläutern; Erkenntnisse gewinnen: Modifikationen und Mutationen vergleichen | RS | Kein Gym-Master zur Modifikation (Vergleich Modifikation/Mutation fehlt). |

## 7. Unsicherheiten

- Fassung 2012; neuere Fassung/Anpassung nicht gefunden (bildung-lsa.de-Link gesperrt).
- HS/RS-Aufteilung (B1) und Jahrgangsverteilung (B2) sind Repo-Entscheidungen, nicht Lehrplan.
- Zuordnung Lehrplan-Aussage → Gym-Thema ist inhaltlich begründet, aber nicht auf Aufgabenebene geprüft (Generatoren nicht gesichtet, auch kein Abgleich der Master-`difficulty`).
