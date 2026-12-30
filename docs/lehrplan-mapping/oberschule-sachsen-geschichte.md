# Oberschule Sachsen · Geschichte: Lehrplan-Zuordnung

Datendatei: `src/curriculum/geschichteLehrplanDataOs.ts`. Noch keine Aufgaben, keine Pack-Verdrahtung.

**Nachtrag 30.12.2026:** Alle als „Lücke“ gezählten Themen haben jetzt eigene Ergänzungsaufgaben (`geschichteErg*.ts`). Diese sind bis zur Freigabe durch den Nutzer gesperrt (`GESCHICHTE_ERG_RELEASED_IDS`). Die Spalte „Lücken“ in den Übersichten nennt den Stand vor der Ergänzung.

## Quelle und Fassung

- Lehrplan Oberschule Geschichte, **2004/2009/2019** (Sächsisches Staatsministerium für Kultus), in Kraft seit 1. August 2019.
- Lehrplandatenbank Nr. 66: https://www.schulportal.sachsen.de/lplandb/ ; PDF: https://www.schulportal.sachsen.de/lplandb/lehrplan/file/66/gDx5PLSmVdrE0vN7n3G3
- Abgerufen am 30.12.2026. Seitenzahlen = gedruckte Seiten im Fachlehrplan (PDF-Seite minus 10).
- Neuere Fassung: **keine gefunden**. Die Datenbank führt Geschichte als „2004, Überarbeitung 2019“. Eine Fassung 2025 gibt es bei anderen Fächern (z. B. Chemie), bei Geschichte nicht.
- Gegenprobe: gleichlautende Fassungsangabe auf https://edumedia-depot.gei.de/bitstream/handle/11163/6508/1694248623.pdf

## Aufbau

- **HS und RS sind in den Klassen 5–9 nicht getrennt** (keine eigenen Spalten, Lernziele oder Lernbereiche). Beide Bildungsgänge haben deshalb identische Gliederung und Zuordnung. Klasse 10 gibt es nur im Realschulbildungsgang.
- Klassen 5–9 chronologisch mit je mindestens einem Längs-/Querschnitt oder Fallbeispiel; Klasse 10 nur solche Lernbereiche (S. 3).
- Wahlbereich „Regional- bzw. Heimatgeschichte“ in jeder Klasse (ID-Kürzel `lbw1`, kein Zeitrichtwert in Stunden; laut Grundlagen Umfang von zwei Wochen).
- Modul 2 „Menschenrechte und Verbrechen gegen die Menschlichkeit“ (Klasse 8, S. 3) ist ein ergänzendes Angebot und nicht als Thema geführt.

## Prüfstatus

Geprüft am 30.12.2026 mit eigenem Skript: alle Quellen existieren in der Master-Liste und sind spielbar, Themen-IDs eindeutig, keine Quelle doppelt je Pack, kein Versatz von zwei oder mehr Klassen nach oben. `tsc` meldet keinen Fehler in der Datendatei. Zuordnung anhand von Stichproben der Master-Aufgaben (Fragen und Lösungen je Thema), **nicht** jede Aufgabe einzeln gelesen. Keine fachliche Zweitprüfung.

HS-Pack = Klassen 5–9, RS-Pack = Klassen 5–10. Die IDs unten stehen als `os-ge-rs-…`; für HS gilt dasselbe mit `os-ge-hs-…`.

| Klasse | Themen | zugeordnet | Lücken |
|---|---|---|---|
| Klasse 5 | 13 | 12 | 1 |
| Klasse 6 | 22 | 18 | 4 |
| Klasse 7 | 19 | 16 | 3 |
| Klasse 8 | 23 | 18 | 5 |
| Klasse 9 | 14 | 12 | 2 |
| Klasse 10 | 11 | 4 | 7 |

Verschiedene Master-Quellen: RS 131.

## Klasse 5

### LB1 Alltägliche Begegnungen mit Geschichte (4 Ustd.), S. 7

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k5-lb1-begegnungen-medien` | Geschichte im Alltag begegnen und sich informieren (Fernsehen, Printmedien, Internet) | `ge-k5-lb1-orientierung` | Teilabdeckung: Master behandelt Spurensuche, Archiv/Museum und Zeitordnung, nicht Fernsehen/Internet als Medien. | 7 |
| `os-ge-rs-k5-lb1-quellen` | Quellenbegriff und Vielfalt historischer Quellen (Gegenstände, Bilder, Schriften, mündliche Berichte) | `ge-k5-lb1-quellen` |  | 7 |

### LB2 Längsschnitt: Auf den Spuren der frühen Menschen (14 Ustd.), S. 8

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k5-lb2-lebensweise` | Nomaden und Sesshafte: Wohnen und Nahrungserwerb in der Alt- und Jungsteinzeit | `ge-k5-lb2-steinzeit` |  | 8 |
| `os-ge-rs-k5-lb2-vergleich-epochen` | Lebensweise von der Altsteinzeit bis zur Eisenzeit vergleichen (Kleidung, Totenkult, Höhlenmalerei) | `ge-k5-lb2-steinzeit-hochkultur` |  | 8 |
| `os-ge-rs-k5-lb2-arbeitsteilung` | Entstehung der Arbeitsteilung: Ackerbauern, Viehzüchter, Handwerker, Händler | `ge-k5-lb2-metallzeit` | Master enthält auch Mesopotamien und Keilschrift. | 8 |
| `os-ge-rs-k5-lb2-aegypten` | Hochkultur Ägypten: Nil, Pharao, Religion, Bauwerke | `ge-k5-lb2-aegypten` |  | 8 |
| `os-ge-rs-k5-lb2-aegypten-gesellschaft` | Ägypten: Staatswesen, Gesellschaft, Schrift und Verwaltung | `ge-k5-lb2-gesellschaftspyramide` |  | 8 |
| `os-ge-rs-k5-lb2-zeit-einordnen` | Ereignisse zeitlich einordnen (Zeitleiste, Bilder ordnen) | `ge-k5-lb1-zeitrechnung` |  | 8 |

### LB3 Griechenland als Wurzel der europäischen Kultur (7 Ustd.), S. 8

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k5-lb3-kultur` | Gemeinsamkeiten mit heute: Kunst, Kultur, Religion, Wortschatz | `ge-k5-lb3-kultur` |  | 8 |
| `os-ge-rs-k5-lb3-demokratie` | Die Demokratie in Athen um 500 v. Chr. (Volksversammlung, Scherbengericht) | `ge-k5-lb3-athen` |  | 8 |
| `os-ge-rs-k5-lb3-mitbestimmung` | Wer durfte nicht mitbestimmen? Frauen, Sklaven und Zugezogene | `ge-k5-lb3-ohne-mitbestimmung` | LP-Bemerkung zur Werteorientierung (Rechte von Frauen). | 8 |
| `os-ge-rs-k5-lb3-archaeologie` | Arbeit der Archäologen und gegenständliche Quellen (Schliemann, Troja) | Ergänzung `ge-erg-archaeologie` | Kein passender Master: ge-k5-lb1-archaologie-sachsen ist regional und im Wahlbereich vergeben. | 8 |

### LBW1 Wahlbereich: Regional- bzw. Heimatgeschichte, S. 9

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k5-lbw1-besiedlung-heimat` | Frühe Besiedlung des Heimatraumes und Sachsens (Funde, Museen, Exkursion) | `ge-k5-lb1-archaologie-sachsen` |  | 9 |

## Klasse 6

### LB1 Rom auf dem Weg zur Weltmacht (11 Ustd.), S. 10

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k6-lb1-anfaenge-republik` | Sagenhafte Gründung Roms und frühe Republik | `ge-k6-lb1-anfaenge`, `ge-k6-lb1-begriffe` |  | 10 |
| `os-ge-rs-k6-lb1-weltmacht-kriege` | Aufstieg zur Großmacht: die Punischen Kriege | `ge-k6-lb1-punische-kriege` |  | 10 |
| `os-ge-rs-k6-lb1-karten` | Das Römische Reich auf Geschichtskarten | `ge-k6-lb1-weltreich` |  | 10 |
| `os-ge-rs-k6-lb1-caesar-augustus` | Von der Republik zur Alleinherrschaft: Caesar und Augustus | `ge-k6-lb1-caesar-augustus` |  | 10 |
| `os-ge-rs-k6-lb1-alltag-kaiserzeit` | Alltag im Kaiserreich unter Augustus: Wohnen, Straßenbau, Brot und Spiele, Legionäre | `ge-k6-lb1-kaiserzeit-gesellschaft` | LP-Lernziel „Sich positionieren zu Darstellungen Roms in Massenmedien“ (Comic, Film) hat keinen Master. | 10 |

### LB2 Die römische Zivilisation und ihre prägenden Wirkungen für Europa (12 Ustd.), S. 11

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k6-lb2-nachwirkungen` | Was von Rom blieb: Recht, Sprache, Handel, Lehnwörter, Ortsnamen | `ge-k6-lb1-rom` |  | 11 |
| `os-ge-rs-k6-lb2-germanien` | Römer und Germanen: Limes und Kulturaustausch | `ge-k6-lb1-germanen` |  | 11 |
| `os-ge-rs-k6-lb2-frankenreich` | Von der Antike zum Mittelalter: Völkerwanderung, Frankenreich und Karl der Große | `ge-k6-lb2-frankenreich` |  | 11 |
| `os-ge-rs-k6-lb2-staatenbildung` | Reichsteilung und Staatenbildung auf dem Boden des Frankenreichs | `ge-k6-lb2-reichsbildung` |  | 11 |

### LB3 Fallbeispiel: Die Stadt im europäischen Mittelalter (10 Ustd.), S. 11

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k6-lb3-stadtleben` | Leben in der mittelalterlichen Stadt: Stadtbild, Bevölkerung, Zünfte, Alltag | `ge-k6-lb2-staedte` |  | 11 |
| `os-ge-rs-k6-lb3-stadtrechte` | Stadtrechte, Kampf um die Stadtherrschaft und Städtebünde | Ergänzung `ge-erg-stadtrechte` | Kein eigener Master; ge-k6-lb2-staedte (Hanse nur am Rand) ist in „stadtleben“ vergeben. | 11 |
| `os-ge-rs-k6-lb3-minderheiten` | Minderheiten in der Stadt: jüdisches Leben, Duldung und Verfolgung | `ge-k6-lb3-juden`, `ge-k6-lb3-juden-verfolgung` | LP nennt „Minderheiten“ nur als Bemerkung. | 11 |

### LB4 Querschnitt: Zusammentreffen der Religionen im europäischen Mittelalter (7 Ustd.), S. 12

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k6-lb4-religioeses-leben` | Formen religiösen Lebens: Frömmigkeit im Alltag und im Kloster | `ge-k6-lb2-alltag-froemmigkeit`, `ge-k6-lb2-kloester` |  | 12 |
| `os-ge-rs-k6-lb4-religionen` | Judentum, Christentum und Islam: Entstehung und Verbreitung | `ge-k6-lb3-religionen`, `ge-k6-lb3-islam` |  | 12 |
| `os-ge-rs-k6-lb4-kreuzzuege` | Kreuzzüge als Zusammenstoß von Kulturen | `ge-k6-lb3-kreuzzuege`, `ge-k6-lb3-begegnung` |  | 12 |
| `os-ge-rs-k6-lb4-suedspanien` | Zusammenleben in Südspanien und Einflüsse auf die europäische Kultur | `ge-k6-lb3-al-andalus`, `ge-k6-lb3-kulturtransfer` |  | 12 |

### LB5 Längsschnitt: Freiheit und Unfreiheit in der Geschichte (10 Ustd.), S. 12

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k6-lb5-antike-sklaven` | Freie und Sklaven in der Antike | Ergänzung `ge-erg-antike-sklaven` | Kein freier Master: Sklaven kommen nur am Rand in vergebenen Themen vor (K5 Athen ohne Mitbestimmung, K6 Kaiserzeit). | 12 |
| `os-ge-rs-k6-lb5-bauern-mittelalter` | Freie und abhängige Bauern: Grundherrschaft und Lehnswesen | `ge-k6-lb2-grundherrschaft`, `ge-k6-lb2-lehnswesen`, `ge-k6-lb2-alltag-staende` |  | 12 |
| `os-ge-rs-k6-lb5-gegenwart` | Unfreiheit in der Zeitgeschichte: Diskriminierung, Verfolgung, Vertreibung, Kinderarbeit | Ergänzung `ge-erg-unfreiheit-gegenwart` | Kein Master auf Niveau: Kinderarbeit-Master sind Klasse 8, NS-/Vertreibungsthemen Klasse 9. | 12 |
| `os-ge-rs-k6-lb5-aufbegehren` | Aufbegehren gegen Unfreiheit: Sklavenaufstände und Bauernaufstände | Ergänzung `ge-erg-aufbegehren` | Kein passender Master: Sklavenaufstände fehlen; ge-k7-lbw-reformation-gerechtigkeit setzt Luther voraus und ist in Klasse 7 vergeben. | 12 |

### LBW1 Wahlbereich: Regional- bzw. Heimatgeschichte, S. 13

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k6-lbw1-ostsiedlung` | Ostkolonisation und der Heimatort im Mittelalter | `ge-k6-lb2-ostkolonisation`, `ge-k6-lbw-besiedlung` |  | 13 |
| `os-ge-rs-k6-lbw1-ritterburgen` | Ritterburgen in Sachsen und Mittelalter erleben | `ge-k6-lb2-burg-ritter` | Master ohne ausdrücklichen Sachsenbezug. | 13 |

## Klasse 7

### LB1 Entdeckung und Eroberung der Welt für Europa (10 Ustd.), S. 14–15

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k7-lb1-entdeckungsfahrten` | Entdeckungsfahrten: Kolumbus, Magellan, Voraussetzungen und Weltbild | `ge-k7-lb1-entdeckungen` |  | 14–15 |
| `os-ge-rs-k7-lb1-eroberung` | Eroberer und Ureinwohner: Zerstörung einer indianischen Hochkultur | `ge-k7-lb1-amerika-hochkultur` |  | 14–15 |
| `os-ge-rs-k7-lb1-sklaverei-kolonien` | Sklaverei, Dreieckshandel und Rechtfertigung der Kolonialherrschaft | Ergänzung `ge-erg-sklavenhandel` | Kein Master. | 14–15 |
| `os-ge-rs-k7-lb1-oekologie` | Ökologische Folgen in der Alten und Neuen Welt (Pflanzen, Tiere, Krankheiten) | Ergänzung `ge-erg-oekologie-austausch` | Kein eigener Master; ge-k7-lb1-entdeckungen (mit einzelnen Fragen zum Austausch) ist vergeben. | 14–15 |

### LB2 Das Europa der Reformationszeit (10 Ustd.), S. 15

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k7-lb2-neues-denken` | Neues Denken zu Beginn der Neuzeit: Renaissance, Humanismus, Kopernikus, Leonardo | `ge-k7-lb1-renaissance`, `ge-k7-lb1-humanismus` |  | 15 |
| `os-ge-rs-k7-lb2-buchdruck` | Gutenbergs Buchdruck und Medienentwicklung | `ge-k7-lb1-erfindungen-weltbild` | Teilabdeckung: Übertragung auf die Medien der Gegenwart fehlt. | 15 |
| `os-ge-rs-k7-lb2-luther-sachsen` | Martin Luther und Sachsen als Kernland der Reformation | `ge-k7-lbw-reformation-sachsen` |  | 15 |
| `os-ge-rs-k7-lb2-folgen` | Folgen der Reformation: Glaubensspaltung, Bauernkrieg, Gegenreformation, Kriege | `ge-k7-lb1-reformation-krieg`, `ge-k7-lbw-reformation-katholisch`, `ge-k7-lbw-reformation-gerechtigkeit` | LP: nur „Einblick“; Bauernkrieg im LP nicht ausdrücklich genannt. | 15 |

### LB3 Revolution und Reform im Europa der Neuzeit (10 Ustd.), S. 15–16

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k7-lb3-absolutismus` | Absolutismus in Frankreich unter Ludwig XIV. und seine Machtstützen | `ge-k7-lb2-absolutismus-frankreich`, `ge-k7-lb2-machtstuetzzen` |  | 15–16 |
| `os-ge-rs-k7-lb3-aufklaerung` | Reformideen der Aufklärung | `ge-k7-lb2-aufklaerung` |  | 15–16 |
| `os-ge-rs-k7-lb3-franzoesische-revolution` | Französische Revolution 1789 bis 1794 | `ge-k7-lb3-franzoesische-revolution`, `ge-k7-lb3-konstitutionelle-monarchie` |  | 15–16 |
| `os-ge-rs-k7-lb3-herrscherportraets` | Herrscher und ihre Porträts: August der Starke, Friedrich II. und andere | `ge-k7-lb2-preussen-sachsen`, `ge-k7-lb2-august-barock` | Peter der Große und Katharina die Große (Bemerkungen) fehlen. | 15–16 |

### LB4 Deutsche Staaten und Europa im 19. Jahrhundert (10 Ustd.), S. 16

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k7-lb4-napoleon-wien` | Neuordnung durch Napoleon und den Wiener Kongress (mit Karikaturen) | `ge-k7-lb3-napoleon`, `ge-k8-lb1-napoleon-wiener`, `ge-k7-lb3-karikatur` | ge-k8-lb1-napoleon-wiener ist eine Klasse höher (HS-Niveau prüfen). | 16 |
| `os-ge-rs-k7-lb4-revolution-1848` | Europäische Revolution 1848/49: Wartburgfest, Hambacher Fest, Paulskirche | `ge-k8-lb1-vormaerz-1848` | Master eine Klasse höher (HS-Niveau prüfen). | 16 |
| `os-ge-rs-k7-lb4-reichsgruendung` | Aspekte der deutschen Reichsgründung 1871 | `ge-k8-lb1-kaiserreich`, `ge-k8-lb1-reichseinigung` | Master eine Klasse höher (HS-Niveau prüfen). | 16 |

### LB5 Längsschnitt: Fortschritt und Stagnation in Wirtschaft und Gesellschaft (10 Ustd.), S. 16

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k7-lb5-seuchen-medizin` | Krankheiten und Seuchen vom Mittelalter bis zur Neuzeit, medizinische Entdeckungen | Ergänzung `ge-erg-seuchen-medizin` | Kein Master. | 16 |
| `os-ge-rs-k7-lb5-industrialisierung` | Zeit der Industrialisierung in England und Deutschland | `ge-k8-lb2-industrialisierung`, `ge-k8-lb2-england`, `ge-k8-lb2-deutschland` | Master eine Klasse höher (HS-Niveau prüfen). | 16 |
| `os-ge-rs-k7-lb5-soziale-frage` | Die soziale Frage und Lösungsversuche | `ge-k8-lb2-folgen`, `ge-k8-lb2-soziale-frage` | Master eine Klasse höher (HS-Niveau prüfen). | 16 |

### LBW1 Wahlbereich: Regional- bzw. Heimatgeschichte, S. 17

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k7-lbw1-erfindungen-alltag` | Industrialisierung in Sachsen und Erfindungen, die den Alltag verändern | `ge-k8-lbw-alltag-industrie` | Master eine Klasse höher, ohne ausdrücklichen Sachsenbezug. Weitere LP-Beispiele (Reformation im Heimatort, Absolutismus in Sachsen) sind über LB 2 und LB 3 berührt. | 17 |

## Klasse 8

### LB1 Krieg und Kriegserfahrung der Völker Europas (8 Ustd.), S. 18–19

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k8-lb1-ursachen` | Ursachen des Ersten Weltkrieges: Imperialismus, Militarismus, Nationalismus | `ge-k8-lb4-imperialismus`, `ge-k8-lb4-wettruesten`, `ge-k8-lb4-nationalismus-wk1` |  | 18–19 |
| `os-ge-rs-k8-lb1-anlass` | Anlass, Bündnisse und Kriegsausbruch 1914 | `ge-k8-lb4-ursachen-wk1`, `ge-k8-lb4-buendnisse` |  | 18–19 |
| `os-ge-rs-k8-lb1-kriegserfahrung` | Kriegserfahrung an der Front und in der Heimat 1914 bis 1918 | `ge-k8-lb4-kriegsverlauf-wk1`, `ge-k8-lbw-alltag`, `ge-k8-lbw-kriegstechnik` |  | 18–19 |
| `os-ge-rs-k8-lb1-bildquellen-propaganda` | Geschichte aus Bildquellen rekonstruieren: Plakate, Postkarten, Propaganda | `ge-k8-lbw-massenmedien` |  | 18–19 |
| `os-ge-rs-k8-lb1-expressionismus` | Reaktionen der Menschen am Beispiel des Expressionismus | Ergänzung `ge-erg-expressionismus` | Kein Master. | 18–19 |

### LB2 Wege aus dem Krieg – Europa im Umbruch (8 Ustd.), S. 19

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k8-lb2-russland-1917` | Revolution 1917 in Russland und Gründung der Sowjetunion | `ge-k9-lb1-oktober-stalin` | Master eine Klasse höher; er enthält auch den Stalinismus (LB 3). | 19 |
| `os-ge-rs-k8-lb2-revolution-1918` | Revolution 1918 in Deutschland: Ende der Monarchie, Ausrufung der Republik | `ge-k9-lb1-novemberrevolution` | Master eine Klasse höher. | 19 |
| `os-ge-rs-k8-lb2-versailles` | Versailler Vertrag und neue Nationalstaaten | `ge-k9-lb1-versailles`, `ge-k9-lb1-europa-ordnung`, `ge-k9-lb1-nach-wk1` | Master eine Klasse höher. LP-Ziel Dokumentarfilm/Tonquellen hat keinen Master. | 19 |

### LB3 Querschnitt: Demokratie und Diktatur in Europa (10 Ustd.), S. 19

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k8-lb3-weimar-etappen` | Etappen der Weimarer Republik: Krisenjahre, „Goldene Zwanziger“, Weltwirtschaftskrise | `ge-k9-lb2-weimar`, `ge-k9-lb2-demokratie-diktatur` | Master eine Klasse höher. | 19 |
| `os-ge-rs-k8-lb3-sowjetunion` | Die Sowjetunion zwischen den Weltkriegen und Grenzen der Quellenkritik (Schauprozesse, Gulag) | Ergänzung `ge-erg-sowjetunion` | Kein freier Master: ge-k9-lb1-oktober-stalin ist in LB 2 vergeben. | 19 |
| `os-ge-rs-k8-lb3-mitbestimmung` | Demokratie oder Diktatur: Mitbestimmung des Volkes | `ge-k9-lb2-wahlverhalten`, `ge-k9-lb2-praesidial` | Teilabdeckung: nur Weimar; Vergleich mit der Sowjetunion (Personenkult) fehlt. Master eine Klasse höher. | 19 |
| `os-ge-rs-k8-lb3-politische-gegner` | Umgang mit politischen Gegnern: Putschversuche, Hitlerprozess, politische Morde | `ge-k9-lb2-putsche-krisen`, `ge-k9-lbw-justiz` | Master eine Klasse höher; Justiz-Master reicht bis in die NS-Zeit, Sowjetunion fehlt. | 19 |

### LB4 Herrschaft und Alltag im Nationalsozialismus (14 Ustd.), S. 20

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k8-lb4-ideologie-machtuebernahme` | NS-Ideologie, Aufstieg und Machtübernahme | `ge-k9-lb2-aufstieg-ns`, `ge-k9-lb2-ernennung` | Master eine Klasse höher. | 20 |
| `os-ge-rs-k8-lb4-fuehrerstaat` | Führerstaat: Gleichschaltung und Herrschaftsapparat | `ge-k9-lb2-gleichschaltung`, `ge-k9-lb3-ns-diktatur` | Master eine Klasse höher. | 20 |
| `os-ge-rs-k8-lb4-ausgrenzung` | Ausgrenzung, Entrechtung und Verfolgung | `ge-k9-lb2-terror-beginn`, `ge-k9-lb3-terror` | Master eine Klasse höher. | 20 |
| `os-ge-rs-k8-lb4-zweiter-weltkrieg` | Verlauf des Zweiten Weltkrieges und Expansionspolitik | `ge-k9-lb3-krieg-verlauf`, `ge-k9-lb4-aggression` | Master eine Klasse höher. | 20 |
| `os-ge-rs-k8-lb4-widerstand` | Formen des Widerstandes | `ge-k9-lb3-widerstand`, `ge-k9-lbw-widerstand-formen` | Master eine Klasse höher. Sächsische Beispiele (Andritzki, Goerdeler) nur teilweise. | 20 |
| `os-ge-rs-k8-lb4-kinder-jugend` | Alltag von Kindern und Jugendlichen im NS-Staat | `ge-k9-lbw-alltag-ns`, `ge-k9-lb3-volksgemeinschaft` | Teilabdeckung: Master behandeln den Alltag allgemein; Hitlerjugend/BDM, nicht organisierte und jüdische Kinder kaum. Master eine Klasse höher. | 20 |
| `os-ge-rs-k8-lb4-propaganda` | Formen der NS-Propaganda (Olympische Spiele, Plakate, Film) | Ergänzung `ge-erg-propaganda` | Kein Master zur NS-Propaganda. | 20 |

### LB5 Völkermord und Kriegsverbrechen (10 Ustd.), S. 20–21

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k8-lb5-holocaust` | Die Shoah: Ausgrenzung, Wannsee-Konferenz, Vernichtungslager | `ge-k9-lb3-holocaust` | Master eine Klasse höher. | 20–21 |
| `os-ge-rs-k8-lb5-kriegsverbrechen` | Kriegsverbrechen im Zweiten Weltkrieg: Kommissarbefehl, Zwangsarbeit, Kriegsgefangene, Städtebombardierungen | Ergänzung `ge-erg-kriegsverbrechen` | Kein passender Master: ge-k9-lb3-krieg-folgen (Bombenkrieg, Flucht) ist in Klasse 10 LB 2 vergeben. | 20–21 |
| `os-ge-rs-k8-lb5-aufarbeitung` | Juristische Aufarbeitung: Nürnberger Prozesse und Internationaler Strafgerichtshof | Ergänzung `ge-erg-strafprozesse` | Kein Master. | 20–21 |

### LBW1 Wahlbereich: Regional- bzw. Heimatgeschichte, S. 21

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k8-lbw1-spurensuche` | Spuren der Weltkriege und der NS-Zeit in Sachsen: Gedenkstätten und Archive | `ge-k9-lbw-gedenkstaette` | Master eine Klasse höher. | 21 |

## Klasse 9

### LB1 Die Mauer – ein Symbol für die Teilung Deutschlands, Europas und der Welt (17 Ustd.), S. 22–23

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k9-lb1-kriegsende-potsdam` | Nach 1945: Potsdamer Konferenz, Besatzungszonen, Speziallager | `ge-k10-lb1-potsdam`, `ge-k10-lb2-nachkriegs-1945` | Master eine Klasse höher. | 22–23 |
| `os-ge-rs-k9-lb1-zwei-staaten-gruendung` | Gründung der beiden deutschen Staaten 1949 | `ge-k10-lb2-doppelstaat`, `ge-k10-lb2-integration-west-ost`, `ge-k10-lb2-ost-west` | Master eine Klasse höher. | 22–23 |
| `os-ge-rs-k9-lb1-17-juni-mauerbau` | 17. Juni 1953, Mauerbau 1961 und deutsch-deutsche Grenze | `ge-k10-lb2-teilung`, `ge-k10-lb2-mauer` | Master eine Klasse höher. | 22–23 |
| `os-ge-rs-k9-lb1-alltag-ost-west` | Alltag in Ost und West: SED-Herrschaft, MfS, Marktwirtschaft und Planwirtschaft | `ge-k10-lb2-zwei-staaten`, `ge-k10-lbw-alltag-ddr`, `ge-k10-lbw-70er` | Master eine Klasse höher. | 22–23 |
| `os-ge-rs-k9-lb1-kalter-krieg` | Teilung in Europa und der Welt: Blockbildung, Korea, Kuba, Vietnam | `ge-k10-lb1-blockbildung`, `ge-k10-lb1-stellvertreter`, `ge-k10-lb1-kaltkrieg-phasen`, `ge-k10-lb1-feindbilder` | Master eine Klasse höher. LP-Ziel Spielfilme als Informationsquelle (LB 1) hat keinen Master. | 22–23 |

### LB2 Längsschnitt: Europa im Aufbruch (13 Ustd.), S. 23

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k9-lb2-integration` | Aussöhnung und europäische Integration bis zur Europäischen Union | `ge-k10-lb3-europarat-einigung`, `ge-k10-lb3-wandel-europa` | Master eine Klasse höher. Zeitzeugenbefragung (LP) hat keinen Master. | 23 |
| `os-ge-rs-k9-lb2-ostpolitik` | Annäherung zwischen Ost und West: Neue Ostpolitik | `ge-k10-lb2-deutsche-frage` | Master eine Klasse höher. | 23 |
| `os-ge-rs-k9-lb2-ostblock` | Reformversuche und Zusammenbruch des Ostblocks | `ge-k10-lb3-osteuropa-1989`, `ge-k10-lb3-glasnost-perestroika` | Master eine Klasse höher. | 23 |
| `os-ge-rs-k9-lb2-friedliche-revolution` | Friedliche Revolution in der DDR 1989 | `ge-k10-lbw-friedliche-revolution`, `ge-k10-lbw-opposition` | Master eine Klasse höher. | 23 |
| `os-ge-rs-k9-lb2-wiedervereinigung` | Deutsche Einheit 1990 und Stellung dazu | `ge-k10-lb3-einigung`, `ge-k10-lb3-transformation` | Master eine Klasse höher. | 23 |

### LB3 USA und Europa (10 Ustd.), S. 23–24

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k9-lb3-aufstieg-weltmacht` | Aufstieg der USA zur Weltmacht im 20. Jahrhundert | `ge-k10-lb1-usa-udssr`, `ge-k10-lb1-allianz-bruch` | Teilabdeckung: Master behandeln das Verhältnis USA–UdSSR, nicht den Aufstieg seit dem Ersten Weltkrieg. Master eine Klasse höher. | 23–24 |
| `os-ge-rs-k9-lb3-verhaeltnis-werte` | Europa und die USA heute: Werte, 11. September, „American Way of Life“ | Ergänzung `ge-erg-usa-europa` | Kein Master (auch kein Master zum Spielfilm als Quelle zu US-Werten). | 23–24 |

### LB4 Fallbeispiel: Historische Wurzeln eines aktuellen Konflikts (10 Ustd.), S. 24

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k9-lb4-konflikt` | Ein aktueller Konflikt: historische Wurzeln, Lösungsversuche, Rolle Europas und der Vereinten Nationen | Ergänzung `ge-erg-konflikt-heute` | Kein Master; Konflikt frei wählbar. | 24 |

### LBW1 Wahlbereich: Regional- bzw. Heimatgeschichte, S. 24

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k9-lbw1-sachsen-nach-1945` | Nachkriegszeit in Sachsen und Alltag in der DDR vor Ort | `ge-k10-lb2-sachsen-sbz` | Master eine Klasse höher. | 24 |

## Klasse 10 (nur Realschulbildungsgang)

### LB1 Querschnitt: Ost und West – Jugend im geteilten Deutschland (10 Ustd.), S. 25

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k10-lb1-jugend-50er` | Jung sein in den 1950er Jahren in Ost und West | `ge-k10-lbw-50er` | Teilabdeckung: Master behandelt den Alltag allgemein, Jugend nur teilweise. | 25 |
| `os-ge-rs-k10-lb1-schule-rollen` | Schulalltag, Bildungswege und Rolle von Jungen und Mädchen | Ergänzung `ge-erg-jugend-schule` | Kein Master. | 25 |
| `os-ge-rs-k10-lb1-identitaet` | Identitätsfindung: FDJ, kirchliche Jugendgruppen, Popkultur, Medien; Zeitzeugenbefragung | Ergänzung `ge-erg-jugend-identitaet` | Kein Master. | 25 |

### LB2 Längsschnitt: Migration und Integration – Flucht und Vertreibung in der Geschichte (10 Ustd.), S. 25–26

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k10-lb2-auswanderung-19jh` | Auswanderung von Deutschen und Sorben nach Amerika im 19. Jahrhundert | `ge-k8-lbw-migration` | Teilabdeckung: Master behandelt auch Ruhrpolen; Sorben und Ankunft in Amerika fehlen weitgehend. | 25–26 |
| `os-ge-rs-k10-lb2-flucht-vertreibung` | Flucht und Vertreibung im Gefolge des Zweiten Weltkrieges | `ge-k9-lb3-krieg-folgen` | Teilabdeckung: Master enthält auch Bombenkrieg und Gefangenschaft; Ankunft und Integration fehlen. | 25–26 |
| `os-ge-rs-k10-lb2-migration-heute` | Ein aktuelles Beispiel: Gastarbeiter, Asylrecht, Integration | Ergänzung `ge-erg-migration-heute` | Kein Master. | 25–26 |

### LB3 Fallbeispiel: Held oder Tyrann – Die Rolle der Persönlichkeit in der Geschichte (10 Ustd.), S. 26

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k10-lb3-persoenlichkeit` | Eine Persönlichkeit beurteilen: Einfluss, Rollenverständnis, Bewertungsmaßstäbe | Ergänzung `ge-erg-persoenlichkeit` | Kein passender Master: Napoleon, August, Preußen sind in Klasse 7 vergeben; Alexander-Master ist Klasse 5 (Niveau zu niedrig). | 26 |
| `os-ge-rs-k10-lb3-film-darstellung` | Darstellung von Persönlichkeiten in Dokumentar- und Spielfilmen beurteilen | Ergänzung `ge-erg-dokumentation` | Kein Master. | 26 |

### LB4 Fallbeispiel: „Wahrheit“ und „Manipulation“ – Instrumentalisierung der Vergangenheit (10 Ustd.), S. 26

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k10-lb4-manipulation` | Manipulation von Geschichte: Dolchstoßlegende und ein weiteres Beispiel | Ergänzung `ge-erg-manipulation` | Kein Master. | 26 |
| `os-ge-rs-k10-lb4-konstrukt` | Geschichte als Konstrukt: Quellenlage, Perspektiven, Grenzen der Forschung | Ergänzung `ge-erg-konstrukt` | Kein Master auf Klassenstufe 10 (Quellen-Master sind Klasse 5). | 26 |

### LBW1 Wahlbereich: Regional- bzw. Heimatgeschichte, S. 27

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| `os-ge-rs-k10-lbw1-erinnerungsorte` | Erinnern in der Region: Straßennamen, Gedenkstätten, Umgang mit der DDR-Geschichte | `ge-k10-lbw-erinnerung-teilung` |  | 27 |

## Lücken mit Inhalt laut Lehrplan (Grundlage für Ergänzungsaufgaben)

- `k5-lb3-archaeologie` (S. 8): Einblick in die Arbeit von Archäologen und den Umgang mit gegenständlichen Quellen; Schliemann und Troja, aktuelles Beispiel, digitale/virtuelle Lernorte.
- `k6-lb3-stadtrechte` (S. 11): Städtebünde und ihre Bedeutung; „Stadtluft macht frei“, Kampf um die Stadtherrschaft, Rechte der Stadtbürger; Hansestadt, Reichsstadt, Freie Stadt; Stadtansichten und Stadtpläne, Geschichtskarten.
- `k6-lb5-antike-sklaven` (S. 12): Formen der Freiheit und Unfreiheit in der Antike: Freie und Sklaven (mehrperspektivisch).
- `k6-lb5-gegenwart` (S. 12): Zeitgeschichtliches Beispiel für Unfreiheit: politische, rassische, religiöse Diskriminierung, Vertreibung oder Verfolgung, Kinderarbeit.
- `k6-lb5-aufbegehren` (S. 12): Formen des Aufbegehrens gegen die Unfreiheit: Sklavenaufstände, Bauernaufstände.
- `k7-lb1-sklaverei-kolonien` (S. 14–15): Sklaverei und Dreieckshandel; Rechtfertigung der europäischen Kolonialmächte; Ausblick Kolonialisierung Afrikas; Mehrperspektivität.
- `k7-lb1-oekologie` (S. 14–15): Ökologische Veränderungen in Alter und Neuer Welt: Übernahme von Kulturpflanzen, Verdrängung der amerikanischen Tierwelt durch Rinderzucht, eingeschleppte Krankheiten.
- `k7-lb5-seuchen-medizin` (S. 16): Umgang mit Krankheiten und Seuchen (Pest, Cholera, Tuberkulose); mittelalterliche Erklärungsversuche; medizinische Entdeckungen und deren Auswirkungen, Professionalisierung der Heilberufe, Frauen als Ärzte, Robert Koch, Bevölkerungswachstum.
- `k8-lb1-expressionismus` (S. 18–19): Reaktionen der Menschen um den Ersten Weltkrieg am Beispiel des Expressionismus; Epochenverständnis.
- `k8-lb3-sowjetunion` (S. 19): Sowjetunion zwischen den Weltkriegen (Bürgerkrieg, Kollektivierung, Industrialisierung); Umgang mit Gegnern (Schauprozesse, Verbannung, Gulag, Stalin); Quellenkritik an Original und Fälschung.
- `k8-lb4-propaganda` (S. 20): Sich positionieren zu Formen von Propaganda: Olympische Spiele, Krieg, Antisemitismus; Plakate, Filmauszüge.
- `k8-lb5-kriegsverbrechen` (S. 20–21): Kriegsverbrechen und Verbrechen gegen die Menschlichkeit 1939–1945: Kommissarbefehl, Zwangsarbeit, Ermordung Kriegsgefangener, Städtebombardierungen.
- `k8-lb5-aufarbeitung` (S. 20–21): Juristische Aufarbeitung: Nürnberger Prozesse; UN-Strafgerichtshof in Den Haag; Tribunal für den Völkermord in Ruanda, Milošević-Prozess; Schriftquellen beurteilen.
- `k9-lb3-verhaeltnis-werte` (S. 23–24): Gegenwärtiges Verhältnis USA–Europa: Wertegemeinschaft, 11. September 2001, „Kampf gegen den Terror“, Rolle in der NATO; Wirkung US-amerikanischer Werte („American Way of Life“, Musik, Mode, Sprache), Antiamerikanismus; Spielfilm als Quelle (z. B. „Easy Rider“).
- `k9-lb4-konflikt` (S. 24): Lösungsversuche zu einem aktuellen Konflikt: historische Wurzeln, Rolle Europas und der Vereinten Nationen (Friedensmissionen, Hilfsprojekte, Weltsicherheitsrat); Darstellungen in Medien beurteilen. Braucht eine redaktionelle Wahl des Konflikts oder konfliktunabhängige Aufgaben.
- `k10-lb1-schule-rollen` (S. 25): Leben junger Menschen im geteilten Deutschland: Rolle von Jungen und Mädchen, Schulalltag, Bildungswege.
- `k10-lb1-identitaet` (S. 25): Probleme der Identitätsfindung: FDJ, kirchliche Jugendgruppen, Pfadfinder, Popkultur, Einfluss von Fernsehen und Hörfunk; Methode der Zeitzeugenbefragung.
- `k10-lb2-migration-heute` (S. 25–26): Aktuelles Migrationsbeispiel: Asylrecht, Gastarbeiter, Umgang mit Minderheiten; Migrationsursachen und Integrationsbemühungen (Pro und Kontra Einwanderung).
- `k10-lb3-persoenlichkeit` (S. 26): Urteile über eine historische Persönlichkeit (Jeanne d’Arc, Katharina die Große, Gräfin Cosel, Friedrich der Große, Napoleon, Bismarck): Einfluss auf das gesellschaftliche Leben, Rollenverständnis als Mann/Frau, Bewertungsmaßstäbe, Handlungsspielräume.
- `k10-lb3-film-darstellung` (S. 26): Darstellung von Vergangenheit in Dokumentar- und Spielfilm beurteilen.
- `k10-lb4-manipulation` (S. 26): Manipulation und Instrumentalisierung: Dolchstoßlegende und ein weiteres Beispiel („erfundenes“ Mittelalter, Konstantinische Schenkung, „Protokolle der Weisen von Zion“, Holocaustleugnung); Fake News.
- `k10-lb4-konstrukt` (S. 26): Geschichte als Konstrukt; Möglichkeiten und Grenzen der Erforschung (Quellenlage, Perspektive, z. B. „Mauer“/„antifaschistischer Schutzwall“, „Wiedervereinigung“/„Zwangsvereinigung“); Quellenkritik.

### Teilabdeckungen (zugeordnet, aber Ergänzung sinnvoll)

- K5: Fernsehen, Printmedien, Internet als Informationsquellen über Vergangenheit (S. 7).
- K6: Darstellungen römischer Geschichte in Massenmedien beurteilen (S. 10).
- K7: Buchdruck im Vergleich zur heutigen Medienentwicklung (S. 15); Peter I. und Katharina II. bei den Herrscherporträts (S. 16); sächsische Beispiele zur Industrialisierung (S. 17).
- K8: Dokumentarfilm gegenüber Filmaufnahme als Quelle (S. 19); Personenkult und Mitbestimmung in der Sowjetunion (S. 19); Hitlerjugend, BDM, nicht organisierte und jüdische Kinder (S. 20).
- K9: Spielfilme als Informationsquelle (S. 23); Zeitzeugenbefragung (S. 23); Aufstieg der USA seit dem Ersten Weltkrieg und Marshallplan aus US-Sicht (S. 23).
- K10: Jugend in den 1960er bis 1980er Jahren (S. 25); Auswanderung von Sorben nach Amerika (S. 26); Ankunft und Integration der Vertriebenen (S. 26).

## Unsicherheiten

1. **Niveau:** Die Master stammen aus dem Gymnasium. Ein Klassenschritt nach oben kommt in K7 (LB 4, LB 5, Wahlbereich), in K8 (LB 2–5) und in K9 (fast ganz) vor. Für den Hauptschulbildungsgang ist vor der Aktivierung eine Niveauprüfung nötig; ggf. Quellen entfernen und Ergänzungsaufgaben schreiben.
2. **Klasse 9** beruht fast vollständig auf Gym-Klasse-10-Mastern, weil die Oberschule die Teilung ein Jahr früher behandelt.
3. **Verteilungsentscheidungen** wegen „jede Quelle nur einmal“: `ge-k9-lb1-oktober-stalin` steht in K8 LB 2 statt LB 3; `ge-k9-lb3-krieg-folgen` in K10 LB 2 statt K8 LB 5 (dadurch Lücke in K8 für beide Bildungsgänge und Flucht/Vertreibung im HS-Pack ungenutzt).
4. **Themenzuschnitt** ist eine eigene Aufteilung der Lernziele; der Lehrplan gibt nur Lernbereiche vor. Reine Methodenziele sind nicht als eigene Themen geführt.
5. Der Zeilenumbruch der PDF-Tabellen erschwert die Zuordnung von Bemerkungen zu Lernzielen; Bemerkungen sind ohnehin nur Empfehlungen (S. IV).
