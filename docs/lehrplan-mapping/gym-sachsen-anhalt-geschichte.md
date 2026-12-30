# Mapping Gymnasium Sachsen-Anhalt · Geschichte

> Stand 30.12.2026: Gliederung + Zuordnung auf den Master „Gymnasium Sachsen · Geschichte“. Keine Aufgaben, keine Pack-Verdrahtung. Maschinenlesbar: `src/curriculum/geschichteLehrplanDataGymSt.ts` (`GYM_ST_GESCHICHTE_GRADES`, `GYM_ST_GESCHICHTE_MAPPINGS`).

**Nachtrag 30.12.2026:** Alle als „Lücke“ gezählten Themen haben jetzt eigene Ergänzungsaufgaben (`geschichteErg*.ts`). Diese sind bis zur Freigabe durch den Nutzer gesperrt (`GESCHICHTE_ERG_RELEASED_IDS`). Die Spalte „Lücken“ in den Übersichten nennt den Stand vor der Ergänzung.

## 1. Quelle und Prüfstatus

- **Dokument:** Fachlehrplan Gymnasium Geschichte, Sachsen-Anhalt, Fassung **01.08.2022** („In Kraft seit 2016, Anpassung 2022“), Ministerium für Bildung, CC BY-SA 3.0.
- **URL:** https://lisa.sachsen-anhalt.de/fileadmin/Bibliothek/Politik_und_Verwaltung/MK/LISA/Unterricht/Lehrplaene/Gym/Anpassung_2022/FLP_Geschichte_Gym_01082022_swd.pdf (HTTP 200, 709.327 Byte, Last-Modified 04.07.2022). Text mit pdftotext vollständig lesbar; Kapitel 3 (S. 14–58) gelesen.
- **Neuere Fassung:** keine gefunden (Prüfung 30.12.2026). Die LISA-Seite „Anhörungsverfahren/Erprobung“ führt für das Gymnasium nur Biologie, Chemie, Physik. Laut Suchtreffern gibt es Voranhörungsfassungen für andere Fächer (Geographie, Wirtschaft, Stand Dezember 2025); für Geschichte wurde keine gefunden, ist aber nicht ausgeschlossen. Verbindlich sind nur die amtlich veröffentlichten Fassungen.
- **Seitenzahlen** = gedruckte Seitenzahlen des PDFs.
- **Struktur:** Jg 5/6 und 7/8 als Doppeljahrgänge, Jg 9, Jg 10 (Einführungsphase), Qualifikationsphase 11/12 mit Kurs 1–4. **Keine Trennung gA/eA** und keine Zeitrichtwerte (`ustd` fehlt); deshalb ein QP-Grade `st-geschichte-qp`.
- **Grade-IDs:** `st-geschichte-klasse-5-6`, `-klasse-7-8`, `-klasse-9`, `-klasse-10`, `st-geschichte-qp` (Aufteilung wie bei Biologie). Themen-IDs `gym-st-ge-{k56|k78|k9|k10|qp}-<Bereich>-<Kürzel>`.
- **Prüfung der Zuordnung:** Master-Aufgaben je Thema stichprobenartig erzeugt (40 Seeds; gesichtet je Thema bis zu 7 gekürzte Fragen, teils mit Lösung), nicht jede Aufgabe einzeln. Skriptprüfung: Quellen existieren und sind spielbar, IDs eindeutig, keine Quelle doppelt (kein `allowRepeat` nötig).

## 2. Ergebnis in Zahlen

| Grade | Bereiche | Themen | zugeordnet | Lücken |
|---|---|---|---|---|
| Klasse 5/6 (Schuljahrgänge 5/6, Doppeljahrgang) | 9 | 36 | 28 | 8 |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) | 10 | 37 | 28 | 9 |
| Klasse 9 (Schuljahrgang 9) | 4 | 23 | 19 | 4 |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) | 5 | 23 | 17 | 6 |
| Qualifikationsphase 11/12 | 11 | 52 | 46 | 6 |
| **gesamt** | 39 | **171** | **138** | **33** |

## 3. Mapping je Grade

Quellen: Themen-ID des Masters (Klasse steckt in der ID: `ge-k7-…` = geschichte-klasse-7, `ge-gk-…` = 11/12 GK, `ge-lk11-…`/`ge-lk12-…` = LK).

### Klasse 5/6 (Schuljahrgänge 5/6, Doppeljahrgang) (`st-geschichte-klasse-5-6`)

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| **gym-st-ge-k56-quellen** | **Erstes Fachpraktikum: Gegenständliche Quellen aus der eigenen Lebenswelt untersuchen** | | | 16 |
| `gym-st-ge-k56-quellen-quellenarbeit` | Gegenständliche Quellen untersuchen, Quelle und Darstellung | `ge-k5-lb1-quellen` | Wissensbestand „Interpretieren gegenständlicher Quellen“, „Unterschiede zwischen Quelle und Darstellung“. | 16 |
| `gym-st-ge-k56-quellen-zeitrechnung` | Zeitrechnung und Zeitstrahl | `ge-k5-lb1-zeitrechnung` | „verschiedene Möglichkeiten der Zeitrechnung“, Einordnen in einen Zeitstrahl. | 16 |
| `gym-st-ge-k56-quellen-archaeologie` | Archäologie und Museen: Bedeutung und Methoden | Ergänzung `ge-erg-archaeologie` | Vorher Lücke: „Archäologie und Museen: Bedeutung und Methoden“. Der Master zur Archäologie (ge-k5-lb1-archaologie-sachsen) ist auf Sachsen zugeschnitten, der Überblick ge-k5-lb1-orientierung enthält Sachsen-Kartenaufgaben. | 16 |
| **gym-st-ge-k56-fruehgeschichte** | **Das Leben von Menschen in der Frühgeschichte – zeitliche Verläufe darstellen** | | | 17 |
| `gym-st-ge-k56-fruehgeschichte-mensch` | Ausbreitung des modernen Menschen | `ge-k5-lb2-jetztmensch` | Master legt den Schwerpunkt auf die Menschwerdung; die räumliche Ausbreitung ist nur teilweise abgedeckt. | 17 |
| `gym-st-ge-k56-fruehgeschichte-altsteinzeit` | Leben in der Altsteinzeit | `ge-k5-lb2-steinzeit` |  | 17 |
| `gym-st-ge-k56-fruehgeschichte-jungsteinzeit` | Jungsteinzeit: neolithische Revolution | `ge-k5-lb2-steinzeit-hochkultur` | Der Überblicks-Master reicht bis zur frühen Hochkultur. | 17 |
| `gym-st-ge-k56-fruehgeschichte-metallzeit` | Metallzeit: Werkzeuge und Handel | `ge-k5-lb2-metallzeit` | Der Master behandelt auch Mesopotamien (im Lehrplan nicht genannt). | 17 |
| `gym-st-ge-k56-fruehgeschichte-himmelsscheibe` | Die Himmelsscheibe von Nebra | Ergänzung `ge-erg-nebra` | Vorher Lücke: Bedeutung der Himmelsscheibe (Gestaltung, Fundumstände, Präsentation, Weltdokumentenerbe, Vermarktung); nur eine Einzelfrage in ge-k5-lb1-quellen. | 17 |
| **gym-st-ge-k56-aegypten** | **Das Leben in der ägyptischen Hochkultur – einfache Darstellungen schreiben** | | | 18 |
| `gym-st-ge-k56-aegypten-hochkultur` | Hochkultur am Nil: Lebensraum, Vorratswirtschaft, Religion | `ge-k5-lb2-aegypten` |  | 18 |
| `gym-st-ge-k56-aegypten-gesellschaft` | Gesellschaft, Schrift und Verwaltung in Ägypten | `ge-k5-lb2-gesellschaftspyramide` |  | 18 |
| **gym-st-ge-k56-antike** | **Zusammenleben in der Polis Athen und im Römischen Weltreich untersuchen** | | | 19 |
| `gym-st-ge-k56-antike-polis` | Die griechische Polis und die Stadtgründungen | `ge-k5-lb3-polis` |  | 19 |
| `gym-st-ge-k56-antike-athen` | Athen: Anfänge demokratischer Ideen | `ge-k5-lb3-athen` |  | 19 |
| `gym-st-ge-k56-antike-ausschluss` | Wer in Athen nicht mitbestimmen durfte | `ge-k5-lb3-ohne-mitbestimmung` |  | 19 |
| `gym-st-ge-k56-antike-goetter` | Götter, Mythen, Spiele und Theater | `ge-k5-lb3-kultur` | Nur griechische Seite; römische Götterwelt und Spiele in Rom fehlen im Master (Ergänzung). | 19 |
| `gym-st-ge-k56-antike-weltreich` | Rom wird Weltreich: Karten und Quellen | `ge-k6-lb1-weltreich` |  | 19 |
| `gym-st-ge-k56-antike-alltag-rom` | Alltag im Römischen Reich | `ge-k6-lb1-kaiserzeit-gesellschaft` |  | 19 |
| `gym-st-ge-k56-antike-germanen` | Römer und Germanen | `ge-k6-lb1-germanen` |  | 19 |
| `gym-st-ge-k56-antike-nachwirkung` | Antike Kultur in unserem Leben | `ge-k6-lb1-rom` | Griechische Anteile (Dezimalsystem, Begriffe) nur teilweise. | 19 |
| **gym-st-ge-k56-dreiteilung** | **Die Dreiteilung der Mittelmeerwelt nach dem Römischen Weltreich beschreiben** | | | 20 |
| `gym-st-ge-k56-dreiteilung-byzanz` | Teilung des Römischen Reiches und Byzanz | Ergänzung `ge-erg-byzanz` | Vorher Lücke: Teilung 395, Byzantinisches Reich als Nachfolger Roms, Konstantinopel als größte Stadt des Mittelalters; kein Master. | 20 |
| `gym-st-ge-k56-dreiteilung-franken` | Ende Westroms und Frankenreich | `ge-k6-lb2-frankenreich` |  | 20 |
| `gym-st-ge-k56-dreiteilung-islam` | Mohammed und die Ausbreitung des Islam | `ge-k6-lb3-islam` |  | 20 |
| `gym-st-ge-k56-dreiteilung-islam-kultur` | Islamische Kultur und Austausch mit Europa | `ge-k6-lb3-kulturtransfer`, `ge-k6-lb3-al-andalus` |  | 20 |
| **gym-st-ge-k56-macht** | **Werte und Normen der Machtausübung im Mittelalter erklären** | | | 21 |
| `gym-st-ge-k56-macht-ottonen` | Ottonen: Herrschaftsbegründung und Otto „der Große“ | Ergänzung `ge-erg-ottonen` | Vorher Lücke: Gottesgnadentum der Ottonen, Nachfolge römischer Kaiser, Beiname Ottos I., Abwehr der Ungarn, Reichskirche, „Ottostadt“ Magdeburg; kein Master. | 21 |
| `gym-st-ge-k56-macht-zeichen` | Krönung, Salbung und Herrschaftszeichen | Ergänzung `ge-erg-herrschaftszeichen` | Vorher Lücke: symbolische Handlungen und Insignien. ge-k7-lb4-gottesgnade enthält Passendes, mischt aber Absolutismus ein (Niveau/Inhalt für 5/6 unpassend). | 21 |
| `gym-st-ge-k56-macht-reisekoenig` | Reisekönigtum, Pfalzen und Burgen | `ge-k6-lb2-mittelalter` | Überblicks-Master; Reisekönigtum nur ein Teil, Ottonische Pfalzen der Region fehlen. | 21 |
| `gym-st-ge-k56-macht-ausweitung` | Herrschaftsausweitung und Christianisierung | `ge-k6-lb2-missionierung` | Master zeigt Mission v. a. der Franken-Zeit; Ungarnabwehr, Reformen und Landesherrschaft fehlen. | 21 |
| **gym-st-ge-k56-grundherrschaft** | **Abhängigkeiten in der Grundherrschaft und im Lehnswesen untersuchen** | | | 22 |
| `gym-st-ge-k56-grundherrschaft-grundherr` | Grundherrschaft: Abgaben und Dienste | `ge-k6-lb2-grundherrschaft` |  | 22 |
| `gym-st-ge-k56-grundherrschaft-lehen` | Das Lehnswesen | `ge-k6-lb2-lehnswesen` |  | 22 |
| `gym-st-ge-k56-grundherrschaft-staende` | Ungleichheit in der Ständegesellschaft | `ge-k6-lb2-alltag-staende` |  | 22 |
| `gym-st-ge-k56-grundherrschaft-landausbau` | Landwirtschaft und Kulturlandschaft | `ge-k6-lb2-ostkolonisation` | Dreifelderwirtschaft nur am Rand; ggf. ergänzen. | 22 |
| `gym-st-ge-k56-grundherrschaft-kloester` | Klöster und Glaubensvorstellungen | `ge-k6-lb2-kloester`, `ge-k6-lb2-alltag-froemmigkeit` |  | 22 |
| `gym-st-ge-k56-grundherrschaft-bildquellen` | Miniaturen als Bildquellen deuten | Ergänzung `ge-erg-miniaturen` | Vorher Lücke: Interpretieren mittelalterlicher Miniaturen (Monatsbilder, Sachsenspiegel); kein eigener Master. | 22 |
| **gym-st-ge-k56-staedte** | **Die Anziehungskraft urbanen Lebens in mittelalterlichen Städten erklären** | | | 23 |
| `gym-st-ge-k56-staedte-stadt` | Stadtgründung, Stadtrecht und städtische Wirtschaft | `ge-k6-lb2-staedte` |  | 23 |
| `gym-st-ge-k56-staedte-freiheit` | Freiheit und Ungleichheit der Stadtbewohner | `ge-k6-lb3-juden`, `ge-k6-lb3-juden-verfolgung` | Gruppen Frauen/Männer, Arme/Reiche, Kranke fehlen. | 23 |
| `gym-st-ge-k56-staedte-regionalstadt` | Mittelalterliche Städte in Sachsen-Anhalt | Ergänzung `ge-erg-staedte-sachsen-anhalt` | Vorher Lücke: Gründungen und Überreste in der Region, Hansestädte Sachsen-Anhalts, Rolande, Sprichwörter, Kirchen in der Stadt. | 23 |
| **gym-st-ge-k56-praktikum2** | **Zweites Fachpraktikum: Mittelalterliche Geschichte Sachsen-Anhalts anschaulich darstellen** | | | 25 |
| `gym-st-ge-k56-praktikum2-darstellen` | Mittelalter in Sachsen-Anhalt darstellen | Ergänzung `ge-erg-romanik` | Vorher Lücke: regionale Beispiele (Orte, Ereignisse, Flur- und Ortsnamen), Konstruktcharakter von Geschichte, Quellen und Darstellungen. | 25 |

### Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) (`st-geschichte-klasse-7-8`)

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| **gym-st-ge-k78-entdeckung** | **Die europäische Entdeckung der Welt – Darstellungen sinnbildend schreiben** | | | 26 |
| `gym-st-ge-k78-entdeckung-fahrten` | Entdeckungsfahrten: Ursachen, Verlauf, Folgen | `ge-k7-lb1-entdeckungen` |  | 26 |
| `gym-st-ge-k78-entdeckung-voraussetzungen` | Voraussetzungen: Technik und neues Weltbild | `ge-k7-lb1-erfindungen-weltbild` | Master reicht über die Entdeckungen hinaus (Kopernikus, Galilei). | 26 |
| `gym-st-ge-k78-entdeckung-hochkultur` | Altamerikanische Hochkultur und ihre Zerstörung | `ge-k7-lb1-amerika-hochkultur` |  | 26 |
| `gym-st-ge-k78-entdeckung-handel` | Transatlantischer Handel, Sklaverei und ökologische Folgen | Ergänzung `ge-erg-sklavenhandel` | Vorher Lücke: Sklavenhandel und bis heute wirkende ökologische Veränderungen; im Master ge-k7-lb1-entdeckungen nur gestreift (dort schon verwendet). | 26 |
| **gym-st-ge-k78-reformation** | **Das Handeln unterschiedlicher Akteure in der Reformation analysieren** | | | 27 |
| `gym-st-ge-k78-reformation-luther` | Kirche, Frömmigkeit und reformatorische Kerngedanken | `ge-k7-lb1-reformation-krieg` | Master führt bis zum Dreißigjährigen Krieg (im Lehrplan nicht genannt). | 27 |
| `gym-st-ge-k78-reformation-akteure` | Akteure der Reformationszeit: Bauern und Obrigkeit | `ge-k7-lbw-reformation-gerechtigkeit` |  | 27 |
| `gym-st-ge-k78-reformation-konfession` | Konfessionalisierung in Deutschland | `ge-k7-lbw-reformation-katholisch` |  | 27 |
| `gym-st-ge-k78-reformation-medien` | Buchdruck und Spottbilder der Reformation | Ergänzung `ge-erg-reformation-medien` | Vorher Lücke: Spottbilder beschreiben und deuten, Druck mit beweglichen Lettern als Medienrevolution der Reformation. | 27 |
| `gym-st-ge-k78-reformation-gedenken` | Reformationsgedenken in Sachsen-Anhalt | Ergänzung `ge-erg-reformation-region` | Vorher Lücke: Geschichtsinszenierung am Beispiel Sachsen-Anhalt. ge-k7-lbw-reformation-sachsen ist auf das heutige Sachsen zugeschnitten. | 27 |
| **gym-st-ge-k78-absolutismus** | **Herrschaftspraxis und -präsentation in der absoluten Monarchie beurteilen** | | | 28 |
| `gym-st-ge-k78-absolutismus-macht` | Machtsicherung in der absoluten Monarchie | `ge-k7-lb2-machtstuetzzen` | Peuplierung und dynastisches Denken nur teilweise. | 28 |
| `gym-st-ge-k78-absolutismus-praesentation` | Präsentation der Herrschaft: Ludwig XIV. und Versailles | `ge-k7-lb2-absolutismus-frankreich` |  | 28 |
| `gym-st-ge-k78-absolutismus-merkantil` | Merkantilismus und Manufakturen | `ge-k8-lb2-vorindustrie` | Master (K8) enthält zusätzlich Zunftordnung und Vorindustrie; Beispiele teils sächsisch. | 28 |
| `gym-st-ge-k78-absolutismus-schloss` | Barocke Schloss- und Gartenanlage der Region | Ergänzung `ge-erg-barockschloss` | Vorher Lücke: Schlossanlage in Sachsen-Anhalt und ihre digitale Präsentation. ge-k7-lb2-august-barock behandelt nur Sachsen. | 28 |
| **gym-st-ge-k78-revolution** | **Den Bruch mit der Ständegesellschaft in der Französischen Revolution erklären** | | | 29 |
| `gym-st-ge-k78-revolution-aufklaerung` | Aufklärung: Kerngedanken | `ge-k7-lb2-aufklaerung` |  | 29 |
| `gym-st-ge-k78-revolution-bruch` | Vom Ballhausschwur zur Schreckensherrschaft | `ge-k7-lb3-franzoesische-revolution` | Jakobinerherrschaft nur mit wenigen Aufgaben; ggf. ergänzen. | 29 |
| `gym-st-ge-k78-revolution-verfassung` | Verfassung statt Gottesgnadentum | `ge-k7-lb3-konstitutionelle-monarchie` |  | 29 |
| `gym-st-ge-k78-revolution-menschenrechte` | Menschen- und Bürgerrechte bis heute | `ge-k7-lb4-verfassung` | Fortwirken bis zu den Vereinten Nationen nur teilweise; Geschichtskultur zur Revolution (Münzen, Nationalfeiertag, Spiele) fehlt. | 29 |
| **gym-st-ge-k78-praktikum3** | **Drittes Fachpraktikum: Mit Geschichte für Sachsen-Anhalt werben** | | | 31 |
| `gym-st-ge-k78-praktikum3-werben` | Neuzeitliche Geschichte Sachsen-Anhalts präsentieren | Ergänzung `ge-erg-region-praesentieren` | Vorher Lücke: neuzeitliche Orte, Lebensformen, Ereignisse der Region; Präsentationsregeln, Quellen- und Bildnachweise; publizistische und wissenschaftsorientierte Texte. | 31 |
| **gym-st-ge-k78-einheit** | **Die Anziehungskraft der Ideen von Freiheit und nationaler Einheit bewerten** | | | 31 |
| `gym-st-ge-k78-einheit-napoleon` | Napoleons Vorherrschaft | `ge-k7-lb3-napoleon` | Franzosenhass nur am Rand. | 31 |
| `gym-st-ge-k78-einheit-bewegung` | Anfänge der deutschen Nationalbewegung | `ge-k8-lb1-ideologien` | Feste, Märchen und Sagen sowie Fremdbilder früher Nationalisten nur teilweise. | 31 |
| `gym-st-ge-k78-einheit-lieder` | Politische Lieder der Nationalbewegung | `ge-k8-lb1-quellen-lied-denkmal` |  | 31 |
| `gym-st-ge-k78-einheit-1848` | Revolution von 1848/49 | `ge-k8-lb1-vormaerz-1848` |  | 31 |
| `gym-st-ge-k78-einheit-einigung` | Einigungskriege und kleindeutscher Nationalstaat | `ge-k8-lb1-reichseinigung` |  | 31 |
| **gym-st-ge-k78-industrie** | **Das Entstehen der deutschen Industriegesellschaft erklären** | | | 32 |
| `gym-st-ge-k78-industrie-merkmale` | Merkmale der Industrialisierung | `ge-k8-lb2-industrialisierung` |  | 32 |
| `gym-st-ge-k78-industrie-deutschland` | Industrialisierung in Deutschland | `ge-k8-lb2-deutschland` |  | 32 |
| `gym-st-ge-k78-industrie-arbeit` | Kinderarbeit und Schutzgesetze | `ge-k8-lb3-kinderarbeit`, `ge-k8-lb3-schutzgesetze` | Arbeitswelt nach Geschlecht fehlt. | 32 |
| `gym-st-ge-k78-industrie-frage` | Soziale Frage und Lösungsansätze | `ge-k8-lb2-soziale-frage` |  | 32 |
| `gym-st-ge-k78-industrie-migration` | Aus- und Binnenwanderung | `ge-k8-lbw-migration` |  | 32 |
| `gym-st-ge-k78-industrie-stadt` | Urbanisierung und Umwelt | `ge-k8-lb2-folgen` |  | 32 |
| `gym-st-ge-k78-industrie-freizeit` | Neuer Alltag und Freizeitkultur | `ge-k8-lbw-alltag-industrie` |  | 32 |
| `gym-st-ge-k78-industrie-unternehmen` | Ein Unternehmen der Region | Ergänzung `ge-erg-industrie-region` | Vorher Lücke: Bedeutung eines regionalen Unternehmens und heutiger Umgang mit seiner Geschichte. | 32 |
| **gym-st-ge-k78-nation** | **Die Ausprägung der deutschen Nation im Nationalstaat beurteilen** | | | 34 |
| `gym-st-ge-k78-nation-kaiserreich` | Das Kaiserreich: Verfassung und Neuerungen | `ge-k8-lb1-kaiserreich` |  | 34 |
| `gym-st-ge-k78-nation-ausgrenzung` | Integration und Ausgrenzung | `ge-k8-lb1-reichsfeinde` | „Erbfeindschaft“ und Überhöhung der Nation nur teilweise. | 34 |
| `gym-st-ge-k78-nation-historienbild` | Historienbilder und Nationaldenkmäler | Ergänzung `ge-erg-historienbild` | Vorher Lücke: Historienbilder deuten und vergleichen, Stellenwert von Nationaldenkmälern heute. | 34 |
| **gym-st-ge-k78-imperialismus** | **Nationale Interessen und internationale Interessenkonflikte im Imperialismus und Kolonialismus bewerten** | | | 35 |
| `gym-st-ge-k78-imperialismus-motive` | Ziele, Methoden und Rechtfertigungen des Imperialismus | `ge-k8-lb4-imperialismus` |  | 35 |
| `gym-st-ge-k78-imperialismus-deutsche-kolonien` | Deutsche Kolonien, Widerstand und heutiger Umgang | Ergänzung `ge-erg-deutsche-kolonien` | Vorher Lücke: Kaiserreich als Kolonialmacht, Widerstand (Herero und Nama, Boxeraufstand), heutiger Umgang (Verantwortung, Reparationen). | 35 |
| **gym-st-ge-k78-praktikum4** | **Viertes Fachpraktikum: Spuren des 19. Jahrhunderts in der Gegenwart digital ausstellen** | | | 36 |
| `gym-st-ge-k78-praktikum4-spuren` | Spuren des 19. Jahrhunderts heute | Ergänzung `ge-erg-spuren-19-jahrhundert` | Vorher Lücke: Gegenwartsprägungen des 19. Jahrhunderts, digitale Ausstellung, Urheber- und Lizenzrecht. | 36 |

### Klasse 9 (Schuljahrgang 9) (`st-geschichte-klasse-9`)

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| **gym-st-ge-k9-weltkrieg1** | **Auswirkungen des Ersten Weltkrieges auf die deutsche Zivilgesellschaft bewerten** | | | 37 |
| `gym-st-ge-k9-weltkrieg1-ursachen` | Erklärungen für die Kriegsursachen | `ge-k8-lb4-ursachen-wk1`, `ge-k8-lb4-buendnisse` | Uneinheitliche Kriegsbegeisterung fehlt weitgehend. | 37 |
| `gym-st-ge-k9-weltkrieg1-propaganda` | Kriegspropaganda und Massenkultur | `ge-k8-lbw-massenmedien` |  | 37 |
| `gym-st-ge-k9-weltkrieg1-heimat` | Kriegsalltag von Frauen und Kindern, Feldpost | `ge-k8-lbw-alltag` |  | 37 |
| `gym-st-ge-k9-weltkrieg1-front` | Soldatische Kriegserfahrungen | `ge-k8-lbw-kriegstechnik`, `ge-k8-lb4-kriegsverlauf-wk1` | Destabilisierung in Deutschland und Kriegsende nur teilweise (siehe Verfassungsthema). | 37 |
| `gym-st-ge-k9-weltkrieg1-versailles` | Die Versailler Friedensordnung | `ge-k9-lb1-versailles` |  | 37 |
| `gym-st-ge-k9-weltkrieg1-denkmal` | Kriegerdenkmäler der Region | Ergänzung `ge-erg-kriegerdenkmale` | Vorher Lücke: ein Kriegerdenkmal der Region (Urheber, Standort, Aufbau, Wirkungsabsicht), Umgang mit dem Gedenken, Online-Datenbanken. | 37 |
| **gym-st-ge-k9-demokratie** | **Gefährdungen für eine Demokratie aufzeigen** | | | 38 |
| `gym-st-ge-k9-demokratie-verfassung` | Demokratischer Charakter der Weimarer Republik | `ge-k9-lb1-novemberrevolution` | Stellung von Reichspräsident und Reichskanzler nur teilweise. | 38 |
| `gym-st-ge-k9-demokratie-belastungen` | Belastungen der Republik | `ge-k9-lb2-weimar` |  | 38 |
| `gym-st-ge-k9-demokratie-zwanziger` | „Goldene Zwanziger“: Kultur und modernes Bauen | `ge-k9-lbw-kultur` | Master behandelt auch die NS-Kultur; sozialer Wohnungsbau nur teilweise. | 38 |
| `gym-st-ge-k9-demokratie-nsdap` | Aufstieg der NSDAP zur Massenpartei | `ge-k9-lb2-aufstieg-ns`, `ge-k9-lb2-wahlverhalten` |  | 38 |
| `gym-st-ge-k9-demokratie-angriffe` | Angriffe von rechts und links | `ge-k9-lb2-putsche-krisen` |  | 38 |
| `gym-st-ge-k9-demokratie-zerstoerung` | Weltwirtschaftskrise und Präsidialkabinette | `ge-k9-lb2-praesidial` |  | 38 |
| **gym-st-ge-k9-ns** | **Grundlagen und Folgen der nationalsozialistischen Diktatur bewerten** | | | 40 |
| `gym-st-ge-k9-ns-errichtung` | Errichtung der Diktatur | `ge-k9-lb2-ernennung`, `ge-k9-lb2-gleichschaltung` |  | 40 |
| `gym-st-ge-k9-ns-terror` | Terror und Verfolgung Andersdenkender | `ge-k9-lb3-terror`, `ge-k9-lb2-terror-beginn` | Enthält einzelne sächsische Beispiele. | 40 |
| `gym-st-ge-k9-ns-volksgemeinschaft` | Wirtschafts- und Sozialpolitik, „Volksgemeinschaft“ | `ge-k9-lb3-volksgemeinschaft`, `ge-k9-lbw-alltag-ns` |  | 40 |
| `gym-st-ge-k9-ns-holocaust` | Rassismus, Antisemitismus, Holocaust | `ge-k9-lb3-holocaust` |  | 40 |
| `gym-st-ge-k9-ns-widerstand` | Opposition und Widerstand | `ge-k9-lb3-widerstand`, `ge-k9-lbw-widerstand-formen` |  | 40 |
| `gym-st-ge-k9-ns-vorbereitung` | Vorbereitung des Zweiten Weltkrieges | `ge-k9-lb4-aggression` | Ideologische und materielle Vorbereitung im Innern nur teilweise. | 40 |
| `gym-st-ge-k9-ns-krieg` | Eroberungs- und Vernichtungskrieg | `ge-k9-lb3-krieg-verlauf` |  | 40 |
| `gym-st-ge-k9-ns-zivil` | Leiden der Zivilbevölkerung | `ge-k9-lb3-krieg-folgen` | Zivilbevölkerung in besetzten Gebieten nur teilweise. | 40 |
| `gym-st-ge-k9-ns-mythen` | Mythen und Lügen über den Nationalsozialismus widerlegen | Ergänzung `ge-erg-ns-mythen` | Vorher Lücke: Mythen (Autobahnbau, Arbeitslosigkeit, Kriminalität, Stellung der Frau), rechtsextremes Gedankengut, Fotos und Reden ideologiekritisch auswerten. | 40 |
| `gym-st-ge-k9-ns-gedenken` | Gedenken an die Opfer in Sachsen-Anhalt | Ergänzung `ge-erg-ns-gedenken-region` | Vorher Lücke: Stiftung Gedenkstätten Sachsen-Anhalt. ge-k9-lbw-gedenkstaette ist auf sächsische Orte zugeschnitten. | 40 |
| **gym-st-ge-k9-praktikum5** | **Fünftes Fachpraktikum: Eine Geschichtsdokumentation prüfen** | | | 41 |
| `gym-st-ge-k9-praktikum5-doku` | Geschichtsdokumentationen prüfen | Ergänzung `ge-erg-dokumentation` | Vorher Lücke: Bestandteile und Gestaltungsprinzipien digitaler Geschichtsdokumentationen, Prüfprobleme (NS-Filmmaterial, Fiktion, Wertungen). | 41 |

### Klasse 10 (Schuljahrgang 10, Einführungsphase) (`st-geschichte-klasse-10`)

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| **gym-st-ge-k10-spaltung** | **Die Spaltung der deutschen Nation untersuchen** | | | 42 |
| `gym-st-ge-k10-spaltung-potsdam` | Grundsätze der Besatzungspolitik: Potsdam | `ge-k10-lb1-potsdam` |  | 42 |
| `gym-st-ge-k10-spaltung-besatzung` | Unterschiedliche Besatzungspolitik | `ge-k10-lb2-nachkriegs-1945` |  | 42 |
| `gym-st-ge-k10-spaltung-gruendung` | Die doppelte Staatsgründung | `ge-k10-lb2-doppelstaat`, `ge-k10-lb2-teilung` | Berlin-Master reicht bis zum Mauerbau. | 42 |
| `gym-st-ge-k10-spaltung-gesellschaft` | Nachkriegsgesellschaft und Flüchtlinge | Ergänzung `ge-erg-nachkriegsgesellschaft` | Vorher Lücke: Wiederaufbau, Schwarzmarkt, Integration und Ausgrenzung von Flüchtlingen, Vertriebenen und Heimkehrern, Armut; Flucht und Migration heute. | 42 |
| `gym-st-ge-k10-spaltung-juni53` | Der 17. Juni 1953 | Ergänzung `ge-erg-juni-1953` | Lücke auf Klassenstufe: nur Einzelfragen in Oppositions-Master; das passende Thema ge-gk-lb3-ddr-staat ist ein Oberstufen-Master (Regel 4). | 42 |
| `gym-st-ge-k10-spaltung-mauer` | Der 13. August 1961 | `ge-k10-lb2-mauer` |  | 42 |
| **gym-st-ge-k10-systeme** | **Systeme im geteilten Deutschland vergleichen** | | | 43 |
| `gym-st-ge-k10-systeme-wirtschaft` | Soziale Marktwirtschaft und Planwirtschaft | `ge-k10-lb2-zwei-staaten` | Master breiter als Wirtschaft; ökonomische Nachhaltigkeit fehlt. | 43 |
| `gym-st-ge-k10-systeme-alltag50` | Alltag in den 1950er Jahren in Ost und West | `ge-k10-lbw-50er` |  | 43 |
| `gym-st-ge-k10-systeme-alltag70` | Alltag in den 1970er Jahren in Ost und West | `ge-k10-lbw-70er` |  | 43 |
| `gym-st-ge-k10-systeme-ddr` | Leben in der DDR | `ge-k10-lbw-alltag-ddr` |  | 43 |
| `gym-st-ge-k10-systeme-kalterkrieg` | Kalter Krieg als Rahmen | `ge-k10-lb1-kaltkrieg-phasen` |  | 43 |
| `gym-st-ge-k10-systeme-integration` | Westbindung und Ostintegration | `ge-k10-lb2-integration-west-ost` |  | 43 |
| `gym-st-ge-k10-systeme-beziehungen` | Deutsche Frage und Ostpolitik | `ge-k10-lb2-deutsche-frage` |  | 43 |
| `gym-st-ge-k10-systeme-gedenktage` | Gedenktage und Gedenkorte zur deutschen Teilung | `ge-k10-lbw-erinnerung-teilung` | Orte in Sachsen-Anhalt (Marienborn, Roter Ochse, Moritzplatz) fehlen. | 43 |
| **gym-st-ge-k10-vereinigung** | **Deutschlands Vereinigung und die Perspektive von Zeitzeuginnen und Zeitzeugen untersuchen** | | | 44 |
| `gym-st-ge-k10-vereinigung-opposition` | Repression und Opposition in der DDR | `ge-k10-lbw-opposition` | Ökonomische Probleme und Umweltzerstörung fehlen. | 44 |
| `gym-st-ge-k10-vereinigung-herbst89` | Massenflucht, Friedliche Revolution, Mauerfall | `ge-k10-lbw-friedliche-revolution` |  | 44 |
| `gym-st-ge-k10-vereinigung-reformen` | Gorbatschow und der Umbruch in Osteuropa | `ge-k10-lb3-glasnost-perestroika`, `ge-k10-lb3-osteuropa-1989` | Kontext der Vereinigung; im Lehrplan nicht ausdrücklich genannt. | 44 |
| `gym-st-ge-k10-vereinigung-einheit` | Der Weg zur staatlichen Einheit | `ge-k10-lb3-einigung` | Wiedereinrichtung des Landes Sachsen-Anhalt fehlt. | 44 |
| `gym-st-ge-k10-vereinigung-gestaltung` | Die Gestaltung der Einheit: Fortschritte und Probleme | `ge-k10-lb3-transformation` |  | 44 |
| `gym-st-ge-k10-vereinigung-zeitzeugen` | Zeitzeugenaussagen auswerten | Ergänzung `ge-erg-zeitzeugen` | Vorher Lücke: Zeitzeugenaussagen als Quelle und Darstellung, Methodik, Persönlichkeits- und Lizenzrechte. | 44 |
| `gym-st-ge-k10-vereinigung-aufarbeitung` | Aufarbeitung der DDR-Diktatur in Sachsen-Anhalt | Ergänzung `ge-erg-ddr-aufarbeitung` | Vorher Lücke: Stiftung Gedenkstätten Sachsen-Anhalt, Wiedereinrichtung des Landes. | 44 |
| **gym-st-ge-k10-konflikt** | **Historische Wurzeln eines Konfliktes des 21. Jahrhunderts benennen und analysieren** | | | 45 |
| `gym-st-ge-k10-konflikt-genese` | Konflikt des 21. Jahrhunderts: Ursachen und Akteure | Ergänzung `ge-erg-konflikt-heute` | Vorher Lücke: Genese, Akteure, Ziele, kontroverse Erklärungen, Bezug zu den Nachhaltigkeitszielen. Die Oberstufen-Master zu heutigen Konflikten sind hier gesperrt (Regel 4). | 45 |
| **gym-st-ge-k10-praktikum6** | **Sechstes Fachpraktikum: Geschichtskultur zur Zeitgeschichte untersuchen und eigene Vorschläge entwickeln** | | | 46 |
| `gym-st-ge-k10-praktikum6-kultur` | Geschichtskultur zur Zeitgeschichte | Ergänzung `ge-erg-geschichtskultur` | Vorher Lücke: ein aktuelles Beispiel der Geschichtskultur analysieren und einen Vorschlag zum Umgang entwickeln. | 46 |

### Qualifikationsphase 11/12 (`st-geschichte-qp`)

| ID | Titel | Quellen | Bemerkung | S. |
|---|---|---|---|---|
| **gym-st-ge-qp-k1-uebergang** | **Kurs 1: Den Übergang zur Moderne am Ende des Alten Reiches beurteilen** | | | 47 |
| `gym-st-ge-qp-k1-uebergang-reich` | Das Alte Reich um 1800 | Ergänzung `ge-erg-altes-reich-1800` | Vorher Lücke: politische und rechtliche Lage im Reich um 1800, Säkularisation, Mediatisierung, Verwaltungsumbau. | 47 |
| `gym-st-ge-qp-k1-uebergang-aufklaerung` | Aufklärung und ihre Staatsideen | `ge-lk11-lb1-aufklaerung-ideen` |  | 47 |
| `gym-st-ge-qp-k1-uebergang-frankreich` | Krieg gegen Frankreich und Zusammenbruch Preußens | `ge-lk12-lb1-ideen`, `ge-lk12-lb1-macht` |  | 47 |
| `gym-st-ge-qp-k1-uebergang-reformen` | Reformen: Überwindung der Ständeordnung | `ge-lk12-lb1-zaesur`, `ge-gk-lb1-wirtschaft-wandel` | Anhalt und die Provinz Sachsen nicht eigens behandelt. | 47 |
| `gym-st-ge-qp-k1-uebergang-nationalismus` | Anfänge des deutschen Nationalismus | `ge-gk-lbw-nation` | Master behandelt den Nationsbegriff allgemein; Akteure und Forderungen um 1800 fehlen. | 47 |
| **gym-st-ge-qp-k1-wien** | **Kurs 1: Die europäische Friedensordnung des Wiener Systems prüfen** | | | 48 |
| `gym-st-ge-qp-k1-wien-kongress` | Das Wiener System | `ge-lk12-lb1-strukturen` |  | 48 |
| `gym-st-ge-qp-k1-wien-bund` | Der Deutsche Bund | `ge-gk-lb1-politik-partizipation` |  | 48 |
| `gym-st-ge-qp-k1-wien-vormaerz` | Vormärz und nationale Bestrebungen | `ge-lk11-lb1-ideen` |  | 48 |
| **gym-st-ge-qp-k1-1848** | **Kurs 1: Das Scheitern der Nationalstaatsbildung von 1848/49 diskutieren** | | | 49 |
| `gym-st-ge-qp-k1-1848-gruppen` | Demokraten, Liberale, Konservative 1848/49 | `ge-lk11-lb1-akteure`, `ge-gk-lb1-revolutionen` |  | 49 |
| `gym-st-ge-qp-k1-1848-nationalfrage` | Verfassung und nationale Frage | `ge-lk11-lb1-recht` | Nationale Minderheiten nur teilweise. | 49 |
| `gym-st-ge-qp-k1-1848-folgen` | Folgen: Reaktion und Dualismus | `ge-lk11-lb1-vergleich` | Master setzt mit 1862 ein; Reaktionspolitik der 1850er fehlt. | 49 |
| **gym-st-ge-qp-k2-wandel** | **Kurs 2: Wandlungsprozesse beim Entstehen der deutschen Industriegesellschaft diskutieren** | | | 50 |
| `gym-st-ge-qp-k2-wandel-rahmen` | Rahmenbedingungen: Zollverein und Reformen | `ge-lk11-lb2-strukturen` |  | 50 |
| `gym-st-ge-qp-k2-wandel-takeoff` | Industrielle Revolution und Führungssektoren | `ge-gk-lb1-wirtschaft` | Master enthält auch soziale Frage und Marx. | 50 |
| `gym-st-ge-qp-k2-wandel-reich` | Reichsgründung und Industriegesellschaft | `ge-gk-lb1-verfassungsstaat` | Schwerpunkt des Masters ist die Verfassung; der Zusammenhang mit der Industrialisierung fehlt. | 50 |
| `gym-st-ge-qp-k2-wandel-gesellschaft` | Sozialer Strukturwandel | `ge-lk11-lb2-vorindustriell-merkmale`, `ge-lk11-lb2-alltag` | Wirtschafts- und Bildungsbürgertum fehlen. | 50 |
| `gym-st-ge-qp-k2-wandel-gruenderkrise` | Hochkonjunktur und Gründerkrise | Ergänzung `ge-erg-gruenderkrise` | Vorher Lücke: Gründerboom und Gründerkrise; kein Master. | 50 |
| **gym-st-ge-qp-k2-nation** | **Kurs 2: Deutschlands Entwicklung zur europäischen Industrienation nachweisen und bewerten** | | | 51 |
| `gym-st-ge-qp-k2-nation-leitbranchen` | Neue Leitbranchen, Großunternehmen, Ressourcen | `ge-lk11-lb2-wirtschaft` |  | 51 |
| `gym-st-ge-qp-k2-nation-wandel` | Urbanisierung, Mobilität und Umwelt | `ge-lk11-lb2-quellen` | Geschlechterungleichheiten und Schichtdifferenzierung fehlen. | 51 |
| `gym-st-ge-qp-k2-nation-parteien` | Arbeiterbewegung: Parteien und Gewerkschaften | `ge-lk11-lb2-akteure`, `ge-gk-lb1-quellen-aufklaerung` |  | 51 |
| `gym-st-ge-qp-k2-nation-marx` | Marx und die Arbeiterbewegung | `ge-lk11-lb2-ideen` |  | 51 |
| `gym-st-ge-qp-k2-nation-fuersorge` | Soziale Frage: Kirchen und Unternehmer | `ge-lk11-lb2-religion` |  | 51 |
| `gym-st-ge-qp-k2-nation-staat` | Soziale Frage: staatliche Sozialpolitik | `ge-lk11-lb2-recht` |  | 51 |
| **gym-st-ge-qp-k2-usa** | **Kurs 2: Die Entwicklung der USA zur außereuropäischen Industrienation nachweisen und vergleichen** | | | 53 |
| `gym-st-ge-qp-k2-usa-frontier` | „Manifest Destiny“, „Frontier“ und Aufstieg der USA | `ge-lk11-lb2-vergleich` | Master reicht bis in die 1920er Jahre. | 53 |
| `gym-st-ge-qp-k2-usa-industrie` | Industrialisierung nach dem Bürgerkrieg | Ergänzung `ge-erg-usa-industrialisierung` | Vorher Lücke: Manufacturing Belt, Anschluss der Südstaaten, Integration der Einwanderer, Führungssektoren und Rückkopplungen. | 53 |
| `gym-st-ge-qp-k2-usa-vergleich` | USA und Deutschland im Vergleich | Ergänzung `ge-erg-usa-deutschland` | Vorher Lücke: systematischer Vergleich mit Deutschland samt Forschungserklärungen. | 53 |
| **gym-st-ge-qp-k3-stalin** | **Kurs 3: Strukturen und Auswirkungen des Stalinismus bewerten** | | | 54 |
| `gym-st-ge-qp-k3-stalin-weg` | Weg zur stalinistischen Diktatur und Ideologie | `ge-k9-lb1-oktober-stalin` | Sek-I-Master (Klasse 9) mit Basisniveau; Vertiefung zur Lage Mitte der 1920er ergänzen. | 54 |
| `gym-st-ge-qp-k3-stalin-kollektiv` | Industrialisierung und Zwangskollektivierung | `ge-lk11-lb2-fallstudie-2` |  | 54 |
| `gym-st-ge-qp-k3-stalin-terror` | Säuberungen und Stalinkult | Ergänzung `ge-erg-stalin-terror` | Vorher Lücke: Repressionen und Säuberungen, Stalinkult und Folgen für Einzelne und Gesellschaft; kein Master. | 54 |
| **gym-st-ge-qp-k3-ns** | **Kurs 3: Grundlagen und Merkmale des Nationalsozialismus sowie Umsetzung und Folgen bewerten** | | | 55 |
| `gym-st-ge-qp-k3-ns-krise` | Krise und Ende der Weimarer Demokratie | `ge-lk11-lb1-methoden`, `ge-gk-lb2-weimar-versagen`, `ge-gk-lb2-parteien-weimar` |  | 55 |
| `gym-st-ge-qp-k3-ns-formierung` | Formierung der Diktatur 1933/34 | `ge-lk11-lb1-quellen` |  | 55 |
| `gym-st-ge-qp-k3-ns-ideologie` | Merkmale und Ideologie | `ge-gk-lb2-ns-herrschaft`, `ge-gk-lb2-diktatur-merkmale` |  | 55 |
| `gym-st-ge-qp-k3-ns-zustimmung` | Konsolidierung: Erfolge, Anpassung, Zustimmung | `ge-lk11-lb1-wirtschaft` |  | 55 |
| `gym-st-ge-qp-k3-ns-propaganda` | Propaganda und Medien | `ge-lk11-lb1-medien`, `ge-gk-lb2-propaganda-medien` |  | 55 |
| `gym-st-ge-qp-k3-ns-terror` | Einschüchterung und Terror | `ge-lk11-lb1-gewalt`, `ge-gk-lb2-justiz-unrecht` |  | 55 |
| `gym-st-ge-qp-k3-ns-opfer` | Täter und Opfer | `ge-gk-lb2-opfergruppen` |  | 55 |
| **gym-st-ge-qp-k3-krieg** | **Kurs 3: Die Entgrenzung von Gewalt im Zweiten Weltkrieg beurteilen** | | | 56 |
| `gym-st-ge-qp-k3-krieg-vernichtung` | Vernichtungs- und Weltanschauungskrieg | `ge-lk12-lb1-regional` |  | 56 |
| `gym-st-ge-qp-k3-krieg-zivil` | Gewalt gegen die Zivilbevölkerung in Deutschland | `ge-lk12-lb1-alltag`, `ge-lk12-lb1-gewalt` | Kriegführung und Vergleich beider Weltkriege sind breiter als der Lehrplan. | 56 |
| `gym-st-ge-qp-k3-krieg-holocaust` | Holocaust als Zivilisationsbruch | `ge-lk11-lb1-migration` | Porajmos (Sinti und Roma) nur teilweise bzw. ergänzen. | 56 |
| `gym-st-ge-qp-k3-krieg-weitere-opfer` | Sinti und Roma, „Aktion T4“ und weitere Verfolgte | Ergänzung `ge-erg-weitere-opfer` | Vorher Lücke: Ermordung der Sinti und Roma, Homosexueller und anderer Gruppen, „Aktion T4“; nur Einzelaspekte in anderen Mastern. | 56 |
| `gym-st-ge-qp-k3-krieg-widerstand` | Widerstand in Deutschland und besetzten Gebieten | `ge-lk11-lb1-widerstand`, `ge-gk-lb2-widerstand-ethik` | Widerstand in besetzten Gebieten nur teilweise. | 56 |
| `gym-st-ge-qp-k3-krieg-rechtfertigung` | Schuld, Befehlsnotstand, Rechtfertigungen | `ge-lk12-lb2-recht` | Master behandelt die Nürnberger Prozesse; zeitgenössische Rechtfertigungen während des Krieges fehlen. | 56 |
| `gym-st-ge-qp-k3-krieg-erinnern` | Geschichtskultur zur Gewalt im Krieg | `ge-lk12-lb2-akteure` |  | 56 |
| **gym-st-ge-qp-k4-konfrontation** | **Kurs 4: Ursachen und Folgen systembedingter Konfrontationen im Kalten Krieg prüfen** | | | 57 |
| `gym-st-ge-qp-k4-konfrontation-rechtfertigung` | Zeitgenössische Rechtfertigungen des Kalten Krieges | `ge-k10-lb1-allianz-bruch`, `ge-k10-lb1-feindbilder` | Klasse-10-Master (in Klasse 10 nicht verwendet). | 57 |
| `gym-st-ge-qp-k4-konfrontation-potsdam` | Vom Kriegsbündnis zur Konfrontation | `ge-lk12-lb1-vergleich` |  | 57 |
| `gym-st-ge-qp-k4-konfrontation-bloecke` | Blockbildungen und Eindämmung | `ge-k10-lb1-blockbildung` |  | 57 |
| `gym-st-ge-qp-k4-konfrontation-teilung` | Deutsche Teilung als Kern der Spaltung Europas | `ge-gk-lb3-demokratie-diktatur-2` |  | 57 |
| `gym-st-ge-qp-k4-konfrontation-krisen` | Berlin-Krisen und Kubakrise | `ge-lk12-lb1-theorie` | Zweite Berlin-Krise nur am Rand; ergänzen. | 57 |
| **gym-st-ge-qp-k4-ueberwindung** | **Kurs 4: Wege zur Überwindung des Kalten Krieges und zur internationalen Kooperation diskutieren** | | | 58 |
| `gym-st-ge-qp-k4-ueberwindung-ostpolitik` | Neue Ostpolitik | `ge-lk12-lb1-quellen` |  | 58 |
| `gym-st-ge-qp-k4-ueberwindung-ksze` | KSZE-Schlussakte von Helsinki | `ge-lk12-lb1-erinnerung` |  | 58 |
| `gym-st-ge-qp-k4-ueberwindung-ruestung` | Hochrüstung und Friedensbewegung | `ge-lk12-lb1-religion`, `ge-gk-lb4-abrüstung` |  | 58 |
| `gym-st-ge-qp-k4-ueberwindung-ende` | Zusammenbruch des sozialistischen Staatensystems | `ge-lk12-lb1-kontinuitaet`, `ge-lk11-lb1-kontinuitaet` |  | 58 |
| `gym-st-ge-qp-k4-ueberwindung-europa` | Überwindung nationaler Rivalitäten in Europa | `ge-lk12-lb1-international`, `ge-lk12-lb1-wirtschaft` |  | 58 |

## 4. Lücken (Grundlage für die Ergänzungsaufgaben)

### Klasse 5/6 (Schuljahrgänge 5/6, Doppeljahrgang)

- `gym-st-ge-k56-quellen-archaeologie` (S. 16) **Archäologie und Museen: Bedeutung und Methoden** [Archäologie, Museum, Ausgrabung, Fundstück]: „Archäologie und Museen: Bedeutung und Methoden“. Der Master zur Archäologie (ge-k5-lb1-archaologie-sachsen) ist auf Sachsen zugeschnitten, der Überblick ge-k5-lb1-orientierung enthält Sachsen-Kartenaufgaben.
- `gym-st-ge-k56-fruehgeschichte-himmelsscheibe` (S. 17) **Die Himmelsscheibe von Nebra** [Nebra, Fundumstände, Welterbe, Vermarktung]: Bedeutung der Himmelsscheibe (Gestaltung, Fundumstände, Präsentation, Weltdokumentenerbe, Vermarktung); nur eine Einzelfrage in ge-k5-lb1-quellen.
- `gym-st-ge-k56-dreiteilung-byzanz` (S. 20) **Teilung des Römischen Reiches und Byzanz** [395, Byzanz, Konstantinopel, Ostkirche]: Teilung 395, Byzantinisches Reich als Nachfolger Roms, Konstantinopel als größte Stadt des Mittelalters; kein Master.
- `gym-st-ge-k56-macht-ottonen` (S. 21) **Ottonen: Herrschaftsbegründung und Otto „der Große“** [Otto I., Gottesgnadentum, Kaisertum, Magdeburg]: Gottesgnadentum der Ottonen, Nachfolge römischer Kaiser, Beiname Ottos I., Abwehr der Ungarn, Reichskirche, „Ottostadt“ Magdeburg; kein Master.
- `gym-st-ge-k56-macht-zeichen` (S. 21) **Krönung, Salbung und Herrschaftszeichen** [Krone, Zepter, Heilige Lanze, Ritual]: symbolische Handlungen und Insignien. ge-k7-lb4-gottesgnade enthält Passendes, mischt aber Absolutismus ein (Niveau/Inhalt für 5/6 unpassend).
- `gym-st-ge-k56-grundherrschaft-bildquellen` (S. 22) **Miniaturen als Bildquellen deuten** [Monatsbilder, Sachsenspiegel, Bildanalyse]: Interpretieren mittelalterlicher Miniaturen (Monatsbilder, Sachsenspiegel); kein eigener Master.
- `gym-st-ge-k56-staedte-regionalstadt` (S. 23) **Mittelalterliche Städte in Sachsen-Anhalt** [Rathaus, Roland, Hansestadt, Stadttor]: Gründungen und Überreste in der Region, Hansestädte Sachsen-Anhalts, Rolande, Sprichwörter, Kirchen in der Stadt.
- `gym-st-ge-k56-praktikum2-darstellen` (S. 25) **Mittelalter in Sachsen-Anhalt darstellen** [Region, Quelle und Darstellung, Geschichtserzählung]: regionale Beispiele (Orte, Ereignisse, Flur- und Ortsnamen), Konstruktcharakter von Geschichte, Quellen und Darstellungen.

### Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang)

- `gym-st-ge-k78-entdeckung-handel` (S. 26) **Transatlantischer Handel, Sklaverei und ökologische Folgen** [Dreieckshandel, Sklavenhandel, Pflanzen, Tiere]: Sklavenhandel und bis heute wirkende ökologische Veränderungen; im Master ge-k7-lb1-entdeckungen nur gestreift (dort schon verwendet).
- `gym-st-ge-k78-reformation-medien` (S. 27) **Buchdruck und Spottbilder der Reformation** [Medienrevolution, Flugschrift, Spottbild]: Spottbilder beschreiben und deuten, Druck mit beweglichen Lettern als Medienrevolution der Reformation.
- `gym-st-ge-k78-reformation-gedenken` (S. 27) **Reformationsgedenken in Sachsen-Anhalt** [Wittenberg, Eisleben, Inszenierung]: Geschichtsinszenierung am Beispiel Sachsen-Anhalt. ge-k7-lbw-reformation-sachsen ist auf das heutige Sachsen zugeschnitten.
- `gym-st-ge-k78-absolutismus-schloss` (S. 28) **Barocke Schloss- und Gartenanlage der Region** [Barock, Schloss, Park, digitale Präsentation]: Schlossanlage in Sachsen-Anhalt und ihre digitale Präsentation. ge-k7-lb2-august-barock behandelt nur Sachsen.
- `gym-st-ge-k78-praktikum3-werben` (S. 31) **Neuzeitliche Geschichte Sachsen-Anhalts präsentieren** [Region, Präsentation, Bildnachweis, Recherche]: neuzeitliche Orte, Lebensformen, Ereignisse der Region; Präsentationsregeln, Quellen- und Bildnachweise; publizistische und wissenschaftsorientierte Texte.
- `gym-st-ge-k78-industrie-unternehmen` (S. 32) **Ein Unternehmen der Region** [Firma, Industriekultur, Region]: Bedeutung eines regionalen Unternehmens und heutiger Umgang mit seiner Geschichte.
- `gym-st-ge-k78-nation-historienbild` (S. 34) **Historienbilder und Nationaldenkmäler** [Historienbild, Mythen, Kyffhäuser, Siegessäule]: Historienbilder deuten und vergleichen, Stellenwert von Nationaldenkmälern heute.
- `gym-st-ge-k78-imperialismus-deutsche-kolonien` (S. 35) **Deutsche Kolonien, Widerstand und heutiger Umgang** [Schutzgebiete, Herero und Nama, Boxer, Verantwortung]: Kaiserreich als Kolonialmacht, Widerstand (Herero und Nama, Boxeraufstand), heutiger Umgang (Verantwortung, Reparationen).
- `gym-st-ge-k78-praktikum4-spuren` (S. 36) **Spuren des 19. Jahrhunderts heute** [Vereine, Mode, Firmen, Symbole, Urheberrecht]: Gegenwartsprägungen des 19. Jahrhunderts, digitale Ausstellung, Urheber- und Lizenzrecht.

### Klasse 9 (Schuljahrgang 9)

- `gym-st-ge-k9-weltkrieg1-denkmal` (S. 37) **Kriegerdenkmäler der Region** [Gedenken, Denkmalanalyse, Frieden]: ein Kriegerdenkmal der Region (Urheber, Standort, Aufbau, Wirkungsabsicht), Umgang mit dem Gedenken, Online-Datenbanken.
- `gym-st-ge-k9-ns-mythen` (S. 40) **Mythen und Lügen über den Nationalsozialismus widerlegen** [Autobahn, Arbeitslosigkeit, Rechtsextremismus]: Mythen (Autobahnbau, Arbeitslosigkeit, Kriminalität, Stellung der Frau), rechtsextremes Gedankengut, Fotos und Reden ideologiekritisch auswerten.
- `gym-st-ge-k9-ns-gedenken` (S. 40) **Gedenken an die Opfer in Sachsen-Anhalt** [Gedenkstätte, Erinnerung, Region]: Stiftung Gedenkstätten Sachsen-Anhalt. ge-k9-lbw-gedenkstaette ist auf sächsische Orte zugeschnitten.
- `gym-st-ge-k9-praktikum5-doku` (S. 41) **Geschichtsdokumentationen prüfen** [Zeitzeugen, Spielszenen, Kommentar, Musik]: Bestandteile und Gestaltungsprinzipien digitaler Geschichtsdokumentationen, Prüfprobleme (NS-Filmmaterial, Fiktion, Wertungen).

### Klasse 10 (Schuljahrgang 10, Einführungsphase)

- `gym-st-ge-k10-spaltung-gesellschaft` (S. 42) **Nachkriegsgesellschaft und Flüchtlinge** [Wiederaufbau, Schwarzmarkt, Vertriebene, Heimkehrer]: Wiederaufbau, Schwarzmarkt, Integration und Ausgrenzung von Flüchtlingen, Vertriebenen und Heimkehrern, Armut; Flucht und Migration heute.
- `gym-st-ge-k10-spaltung-juni53` (S. 42) **Der 17. Juni 1953** [Aufstand, Vorgeschichte, Deutung]: nur Einzelfragen in Oppositions-Master; das passende Thema ge-gk-lb3-ddr-staat ist ein Oberstufen-Master (Regel 4).
- `gym-st-ge-k10-vereinigung-zeitzeugen` (S. 44) **Zeitzeugenaussagen auswerten** [Zeitzeuge, Perspektive, Interview]: Zeitzeugenaussagen als Quelle und Darstellung, Methodik, Persönlichkeits- und Lizenzrechte.
- `gym-st-ge-k10-vereinigung-aufarbeitung` (S. 44) **Aufarbeitung der DDR-Diktatur in Sachsen-Anhalt** [Gedenkstätten, Land Sachsen-Anhalt, Opfer]: Stiftung Gedenkstätten Sachsen-Anhalt, Wiedereinrichtung des Landes.
- `gym-st-ge-k10-konflikt-genese` (S. 45) **Konflikt des 21. Jahrhunderts: Ursachen und Akteure** [Klima, Terrorismus, Ressourcen, Migration]: Genese, Akteure, Ziele, kontroverse Erklärungen, Bezug zu den Nachhaltigkeitszielen. Die Oberstufen-Master zu heutigen Konflikten sind hier gesperrt (Regel 4).
- `gym-st-ge-k10-praktikum6-kultur` (S. 46) **Geschichtskultur zur Zeitgeschichte** [Gedenktag, Denkmal, Spielfilm, Geschichtspolitik]: ein aktuelles Beispiel der Geschichtskultur analysieren und einen Vorschlag zum Umgang entwickeln.

### Qualifikationsphase 11/12

- `gym-st-ge-qp-k1-uebergang-reich` (S. 47) **Das Alte Reich um 1800** [Reichsverfassung, Stände, Säkularisation, Mediatisierung]: politische und rechtliche Lage im Reich um 1800, Säkularisation, Mediatisierung, Verwaltungsumbau.
- `gym-st-ge-qp-k2-wandel-gruenderkrise` (S. 50) **Hochkonjunktur und Gründerkrise** [Gründerboom, 1873, Krise]: Gründerboom und Gründerkrise; kein Master.
- `gym-st-ge-qp-k2-usa-industrie` (S. 53) **Industrialisierung nach dem Bürgerkrieg** [Manufacturing Belt, Einwanderung, Eisenbahn, Südstaaten]: Manufacturing Belt, Anschluss der Südstaaten, Integration der Einwanderer, Führungssektoren und Rückkopplungen.
- `gym-st-ge-qp-k2-usa-vergleich` (S. 53) **USA und Deutschland im Vergleich** [Vergleich, Industrienation, Deutung]: systematischer Vergleich mit Deutschland samt Forschungserklärungen.
- `gym-st-ge-qp-k3-stalin-terror` (S. 54) **Säuberungen und Stalinkult** [Großer Terror, Gulag, Personenkult]: Repressionen und Säuberungen, Stalinkult und Folgen für Einzelne und Gesellschaft; kein Master.
- `gym-st-ge-qp-k3-krieg-weitere-opfer` (S. 56) **Sinti und Roma, „Aktion T4“ und weitere Verfolgte** [Sinti und Roma, Homosexuelle, Kranke]: Ermordung der Sinti und Roma, Homosexueller und anderer Gruppen, „Aktion T4“; nur Einzelaspekte in anderen Mastern.

### Teillücken in zugeordneten Themen

Siehe Spalte „Bemerkung“ in Abschnitt 3 (z. B. römische Götterwelt, Jakobinerherrschaft, zweite Berlin-Krise, Akteure des frühen Nationalismus, Geschlechterungleichheit im Kaiserreich).

## 5. Unsicherheiten und Hinweise

1. **Sechstes Fachpraktikum:** Die Übersichtstabelle (S. 14/15) setzt es in die Zeile „11/12“, der Kapiteltext führt es unter Schuljahrgang 10 (S. 46). Zugeordnet nach Kapiteltext.
2. **gA/eA:** Der Fachlehrplan unterscheidet nicht; wie die Kurse in 2- bzw. 4-stündigen Kursen umgesetzt werden, regelt er nicht. LK- und GK-Master sind deshalb im selben QP-Grade gemischt; Niveau für das grundlegende Anforderungsniveau wäre bei LK-Mastern zu prüfen.
3. **Sächsische Beispiele** in einigen Mastern (u. a. Chemnitz bei Industrialisierung, Meißen bei Merkantilismus, Orte beim NS-Terror, Landesgeschichte in Widerstandsaufgaben) sind für Sachsen-Anhalt fachlich richtig, aber nicht regional passend. Ausgeschlossen wurden die klar sächsischen Themen (Archäologie, Besiedlung, Kurfürstentum, August-Barock, Reformation in Sachsen, Sachsen in der SBZ, Gedenkstätten-Thema Klasse 9).
4. **Regionale Lehrplaninhalte** (Nebra, Ottonen/Magdeburg, Städte, Schlösser, Unternehmen, Gedenkstätten Sachsen-Anhalt) brauchen eigene Ergänzungsaufgaben mit Faktencheck.
5. **Reine Fachpraktika** (1–6) sind als eigene Bereiche geführt, weil der Lehrplan sie als eigene verbindliche Bereiche ausweist; die Praktika 2–6 haben im Kern keinen Wissensstoff, der über Methoden- und Regionalaufgaben hinausgeht.
6. **Klassenversatz:** Kein Master liegt zwei oder mehr Klassen über der Zielstufe; in den Doppeljahrgängen nur Master bis zur oberen Klasse (K6 bzw. K8). Sek-I-Grades nutzen keine GK/LK-Master.
7. **Nicht geprüft:** die frühere Fassung von 2019 (nur Vorhandensein), Berufliches Gymnasium, Sekundarschule.
