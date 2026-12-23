# Geschichte-Katalog K8–K10 (G0c): Gymnasium Sachsen

Stand 22.12.2026, Schritt G0c des Plans `docs/superpowers/plans/2026-12-22-geschichte-aufgabenpool.md`. Reine Analyse, kein Code geändert.
Grundlage: `src/curriculum/geschichteGymTopics.ts`, Lehrplan Gymnasium Sachsen Geschichte (Fassung 2019, lplandb/lehrplan/65), erzeugte Aufgaben der Generatoren (400 Seeds je Thema).

## 0. Legende

- **Status:** `vorhanden (n)` = Generator mit n verschiedenen Aufgaben (Baukasten: 1 Zuordnung, ca. 4 Auswahl, ca. 5 Karteikarten) → nur in `__neu` ergänzen. `leer` = kein Generator → neu bauen.
- **Neue Widgets:** TL `timelineTask`, HM `historyMapTask`, SA `sourceAnalysisTask`, CT `constitutionTask`.
- **Vorhandene:** IL imageLabelSlots, CD curveDraw, BC barChart, PC pieChart, NL numberLine, SQ sourceQuote, CE causeEffect, CL classifySlots, MT matchTerms, SC sortChronology, ID idKey.
- **Bilder:** `B01` usw. verweisen auf die geprüfte Liste in Abschnitt 5. Alles mit „zu suchen“ ist ungeprüft.
- **Quellen:** nur Fundstellen. Der Wortlaut ist vor dem Einbau an einer Edition abzugleichen (documentArchiv.de, verfassungen.de, 1000dokumente.de, LeMO/DHM, Bundesarchiv, German History Docs).
- **Zahlen:** Sie stammen überwiegend aus Vorwissen und sind in diesem Schritt **nicht** gegengeprüft (Ausnahme: Reichstagswahlen 1928–1933). Jede Zahl vor dem Einbau nach Planregel gegen eine zweite Quelle prüfen; „prüfen“ markiert Werte mit bekannter Schwankung. Gleiches gilt für Quellen-Daten.

## 1. Klasse 8

### LB1 Einheit und Freiheit (18 Ustd.)

#### `ge-k8-lb1-einheit-freiheit` · Einheit und Freiheit – Überblick · vorhanden (11)
- **Lehrplan:** LB1 gesamt: Ziele des Bürgertums, Anspruch und Wirklichkeit liberaler Ideen.
- **Kern:** nur der Bogen 1815–1871 und der Vergleich 1848 ↔ 1871. Keine Detailfragen zu Einzelereignissen.
- **Abgedeckt:** Vormärz, Deutscher Bund, Grundrechte, Paulskirche, Bürgertum, Bismarck, Reichsgründung.
- **Ergänzen:** Phasen auf der Zeitachse, „Einheit“ und „Freiheit“ als Kategorien sortieren, begründetes Urteil 1848/1871, heutige Nachwirkung (Schwarz-Rot-Gold).
- **Interaktionen:** TL, CL (Einheit/Freiheit/beides), MT, HM (1815 ↔ 1871), SQ, SC.
- **Quellen:** Hoffmann von Fallersleben, „Das Lied der Deutschen“ (1841), 3. Strophe; Grundgesetz Art. 22 (2).
- **Bild/Karte:** HM Kartenstände 1815/1871; Flagge Schwarz-Rot-Gold (zu suchen).

#### `ge-k8-lb1-napoleon-wiener` · Napoleon, Wiener Kongress, Deutscher Bund · vorhanden (10)
- **Lehrplan:** LB1: Umgestaltung Europas durch Napoleon und Wiener Kongress; Geschichtsatlas.
- **Kern:** 1803–1819: Flurbereinigung, Ende des Alten Reiches, Befreiungskriege, Kongressprinzipien. Vormärzbewegungen nicht.
- **Abgedeckt:** Napoleon, Befreiungskriege, Metternich, Restauration, Bund, Sachsen 1815, Enttäuschung.
- **Ergänzen:** Kartenvergleich 1789/1815, Prinzipien Restauration–Legitimität–Solidarität, Gebietsverluste Sachsens, Rheinbund, Bundesakte.
- **Interaktionen:** HM, TL, MT (Prinzip–Beispiel), SA (Karikatur), CL, SC.
- **Quellen:** Deutsche Bundesakte (8.6.1815), Art. 2 und 13; Abdankungserklärung Franz II. (6.8.1806); Karlsbader Beschlüsse (20.9.1819).
- **Statistik/Bild:** Sachsen 1815: rund 58 % der Fläche an Preußen (prüfen); Karte Deutscher Bund B01; Kongresskarikatur „Der Kuchen der Könige“ (zu suchen).

#### `ge-k8-lb1-vormaerz-1848` · Vormärz und Revolution 1848/49 · vorhanden (10)
- **Lehrplan:** LB1: Bestrebungen nach Einheit und Freiheit im Vormärz und 1848/49; Flugschriften, Flaggen, Karikaturen.
- **Kern:** Ereignisverlauf 1830–1849, Akteure, Paulskirche, Scheitern. Ideologienbegriffe → `ideologien`, Lied/Denkmal → `quellen-lied-denkmal`.
- **Abgedeckt:** Vormärz, soziale und nationale Ursachen, Paulskirche, Grundrechte, Scheitern, Erbe.
- **Ergänzen:** Hambach 1832, Märzforderungen, groß-/kleindeutsch auf Karte, Verfassung 1849, Dresdner Maiaufstand.
- **Interaktionen:** TL, CT (Reichsverfassung 1849), HM (groß/klein), SA (Flugschrift), CE, SC.
- **Quellen:** Siebenpfeiffer, Rede auf dem Hambacher Fest (27.5.1832); „Forderungen des Volkes“ Mannheim (27.2.1848); Frankfurter Reichsverfassung (28.3.1849), §§ 137, 143; Ablehnung der Krone durch Friedrich Wilhelm IV. (April 1849).
- **Statistik/Bild:** Berufsgruppen der Nationalversammlung als PC (Quelle Best/Weege, Biographisches Handbuch; prüfen); Paulskirche B02; Barrikadenbild Berlin (zu suchen).

#### `ge-k8-lb1-ideologien` · Nationalismus, Liberalismus, Konservatismus · leer
- **Lehrplan:** LB1, Aspekte: Nationalismus, Liberalismus, Konservatismus.
- **Kern:** Begriffe und Positionen, ohne Ereignisgeschichte; Wandel des Nationalismus erst in LB4.
- **Ergänzen:** Forderungen zuordnen, Positionen zu Pressefreiheit, Monarchie, Volkssouveränität, Nation; Perspektivwechsel Fürst–Student–Unternehmer; Bezug zu heute.
- **Interaktionen:** CL, MT, SA (Textstellen: Forderung/Begründung), SQ, ID (Position bestimmen), CE.
- **Quellen:** Ernst Moritz Arndt, „Des Deutschen Vaterland“ (1813); Metternich, „Politisches Glaubensbekenntnis“ (1820); Grundsätze des Wartburgfestes (31.10.1817).
- **Bild/Karte:** Wartburgfest-Darstellung (zu suchen).

#### `ge-k8-lb1-quellen-lied-denkmal` · Quellen: politisches Lied, Lyrik, Denkmal · leer
- **Lehrplan:** LB1: Besonderheiten der Quellenarten politisches Lied, politische Lyrik, Denkmal; Zeitebenen des Erinnerns.
- **Kern:** Methode an Beispielen; keine Faktenwiederholung zu 1848/1871.
- **Ergänzen:** Sprecher–Adressat–Absicht, drei Zeitebenen (Erinnertes, Setzung, Heute), Symbole am Denkmal beschriften.
- **Interaktionen:** SA, IL (Niederwalddenkmal), TL (drei Zeitebenen), CL, ID (Quellenart), MT.
- **Quellen:** Heine, „Die schlesischen Weber“ (1844); „Die Gedanken sind frei“ (Flugblatt um 1800); Schneckenburger, „Die Wacht am Rhein“ (1840); Hoffmann von Fallersleben (1841).
- **Bild:** Niederwalddenkmal B03; Völkerschlachtdenkmal B04; Hermannsdenkmal (zu suchen).

#### `ge-k8-lb1-kaiserreich` · Reichsgründung und Kaiserreich · vorhanden (10)
- **Lehrplan:** LB1: Anwenden nationaler und liberaler Ziele auf das Kaiserreich; Verfassungsschema, Obrigkeitsstaat; Karikatur, Denkmal.
- **Kern:** Verfassung 1871, Machtverteilung, Obrigkeitsstaat und Modernität. Kriege → `reichseinigung`, Minderheiten/Sozialisten → `reichsfeinde`.
- **Abgedeckt:** Gründung, Verfassung, Bismarck, Militarismus, Nationalfeste, Industrie, Konflikte, Ende.
- **Ergänzen:** Verfassungsschema (nicht in `reichsfeinde` wiederholen), Wahlrecht, Vergleich 1849 ↔ 1871.
- **Interaktionen:** CT, SA (Werner-Gemälde oder Karikatur), PC (Reichstag), CL (modern/obrigkeitlich), TL, MT.
- **Quellen:** Reichsverfassung (16.4.1871), Art. 11, 15, 20; Daily-Telegraph-Interview Wilhelms II. (28.10.1908).
- **Statistik/Bild:** Reichstagswahl 1912: SPD 110 von 397 Sitzen (prüfen); Kaiserproklamation B05.

#### `ge-k8-lb1-reichseinigung` · Reichseinigungskriege und Nationalstaat · leer
- **Lehrplan:** LB1: Entstehung des Nationalstaats, Reichseinigungskriege.
- **Kern:** 1862–1871: Heeresreform, Kriege 1864/66/70–71, Norddeutscher Bund. Verfassung von 1871 nicht.
- **Ergänzen:** Gegner und Ergebnis je Krieg, Kartenwachstum Preußens, Sachsen 1866, Emser Depesche im Vergleich.
- **Interaktionen:** TL, HM, SA (Emser Depesche: Original/Kürzung), CE, SC, MT.
- **Quellen:** Bismarck, Rede in der Budgetkommission („Eisen und Blut“, 30.9.1862); Emser Depesche, beide Fassungen (13.7.1870).
- **Bild/Karte:** HM 1864/1866/1867/1871 (Kartenvorlage zu suchen).

#### `ge-k8-lb1-reichsfeinde` · Umgang mit „Reichsfeinden“ · leer
- **Lehrplan:** LB1: Umgang mit „Reichsfeinden“, Fallbeispiel.
- **Kern:** Kulturkampf, Sozialistengesetz, Sozialversicherung als Gegenstrategie, Minderheiten (Polen, Dänen, Elsass-Lothringer), Antisemitismus im Kaiserreich. „Reichsfeind“ stets als Quellenbegriff.
- **Ergänzen:** Maßnahme–Gruppe–Wirkung, Urteil: Erfolg der Ausgrenzung?
- **Interaktionen:** CL, CE, SA (Karikatur/Gesetzestext), BC (SPD-Stimmen 1877–1890), TL, MT.
- **Quellen:** Sozialistengesetz (21.10.1878) § 1; Kaiserliche Botschaft (17.11.1881); Bismarck im Preußischen Abgeordnetenhaus, „Nach Canossa gehen wir nicht“ (Reichstag, 14.5.1872).
- **Statistik:** SPD-Stimmenanteil 1877 9,1 %, 1881 6,1 %, 1890 19,7 % (Statistik des Deutschen Reichs; prüfen).
- **Bild:** Karikatur „Zwischen Berlin und Rom“, Kladderadatsch 1875 (zu suchen).

### LB2 Industrialisierung (14 Ustd.)

#### `ge-k8-lb2-industrialisierung` · Industrialisierung – Überblick · vorhanden (10)
- **Lehrplan:** LB2: Doppelgesicht des Fortschritts, Wechselwirkung Politik–Gesellschaft–Wirtschaft.
- **Kern:** Begriff, Merkmale, Fortschritt ↔ Kosten. Länder- und Folgendetails in den Einzelthemen.
- **Abgedeckt:** Dampfmaschine, Fabrik, Eisenbahn, Kohle, Urbanisierung, Soziale Frage, Gewerkschaften.
- **Ergänzen:** vorher/nachher, Wirkungskette, Erfindungen datieren.
- **Interaktionen:** CL, CE, TL, SC, IL (Dampfmaschine), CD (Bevölkerung).
- **Quellen:** Friedrich Harkort, Schrift zu den arbeitenden Klassen (1844).
- **Bild:** Schema Dampfmaschine B06.

#### `ge-k8-lb2-vorindustrie` · Vorindustrieller Wandel · leer
- **Lehrplan:** LB2: Wandel der Wirtschaftsstrukturen seit dem Mittelalter (Handwerk, Zünfte, Merkantilismus).
- **Kern:** bis ca. 1750: Zunft, Verlag, Manufaktur, Merkantilismus. Keine Fabrik.
- **Ergänzen:** Produktionsformen vergleichen, Handelsbilanz, Zunftordnung deuten, Manufaktur ↔ Fabrik als Ausblick.
- **Interaktionen:** MT, SC, CL, CE, IL (Werkstatt/Manufaktur), TL.
- **Quellen:** Colbert, Denkschriften zum Handel (1664); Reichszunftordnung (1731).
- **Bild:** Ständebuch Jost Amman 1568 (zu suchen); Manufakturstich der Encyclopédie (zu suchen).

#### `ge-k8-lb2-england` · England als Pionier · vorhanden (10)
- **Lehrplan:** LB2: Pionierrolle Englands.
- **Kern:** Ursachen und Erfindungen in Großbritannien bis ca. 1850.
- **Abgedeckt:** Pionier, Dampf, Rohstoffe, Weltmarkt, Fabriken, Stadt, Soziales, Transfer.
- **Ergänzen:** Standortfaktoren auf Karte, Erfindungsfolge Textil, Roheisenkurve.
- **Interaktionen:** HM, TL, CE, CD, IL (Spinnmaschine), MT.
- **Quellen:** Andrew Ure, „The Philosophy of Manufactures“ (1835); Alexis de Tocqueville über Manchester (Reisenotizen 1835).
- **Statistik/Bild:** Roheisen und Baumwollimport (B. R. Mitchell, British Historical Statistics; prüfen); „Spinning Jenny“ B07.

#### `ge-k8-lb2-deutschland` · Industrialisierung in Deutschland · vorhanden (10)
- **Lehrplan:** LB2: Übertragung auf Deutschland; Zollverein, Nürnberg–Fürth; Leitsektoren der Hochindustrialisierung; Regionalgeschichte Sachsen.
- **Kern:** 1834–1914: Nachzügler, Leitsektoren, Sachsen. Soziales → `folgen`/`soziale-frage`.
- **Abgedeckt:** Zollverein, Bahn, Sachsen, Staat, Leitsektoren, Arbeiterschaft.
- **Ergänzen:** Streckennetz als Kurve, Zollvereinskarte, Leitsektoren alt/neu (Chemie, Elektro), sächsische Standorte.
- **Interaktionen:** HM, CD, BC, TL, MT, CL.
- **Quellen:** Friedrich List, „Das deutsche Eisenbahn-System“ (1833); Zollvereinigungsvertrag (1833, in Kraft 1.1.1834).
- **Statistik/Bild:** Eisenbahnnetz 1840 rund 500 km, 1870 rund 19 000 km (Fremdling; prüfen); Adler 1835 zu suchen, B08; Borsig-Werk B09.

#### `ge-k8-lb2-folgen` · Soziale Folgen: Stadt, Arbeit, Umwelt · vorhanden (10)
- **Lehrplan:** LB2: Auswirkungen auf das Leben; Migration, Sozialstruktur, Arbeits- und Lebensverhältnisse, Verstädterung und Umwelt.
- **Kern:** Befund der Lebenslage. Lösungen → `soziale-frage`; Kinder → LB3; Wanderung im Detail → `lbw-migration`.
- **Abgedeckt:** Stadt, Geschlecht, Familie, Arbeit, Umwelt, Gegenwart.
- **Ergänzen:** Stadtwachstum als Kurve, Mietskaserne beschriften, Fabrikordnung analysieren, Umweltquellen.
- **Interaktionen:** CD, BC, SA (Fabrikordnung), IL, CL, CE.
- **Quellen:** Engels, „Die Lage der arbeitenden Klasse in England“ (1845); eine datierte Fabrikordnung (zu suchen).
- **Statistik:** Einwohner Chemnitz, Leipzig, Berlin 1850–1910 (Statistisches Landesamt Sachsen; prüfen).
- **Bild:** Menzel, „Eisenwalzwerk“ B10; Grundriss Mietskaserne (zu suchen).

#### `ge-k8-lb2-soziale-frage` · Soziale Frage und Lösungsansätze · leer
- **Lehrplan:** LB2 (Ziele: begrenzte Wirksamkeit der Lösungsversuche im 19. Jh.).
- **Kern:** Antworten von Unternehmern, Kirchen, Arbeiterbewegung, Staat; Marx.
- **Ergänzen:** Akteur–Maßnahme, Reichweite beurteilen, Sozialversicherung datieren.
- **Interaktionen:** MT, CL, TL (1883/1884/1889), SA (Programmtext), CE, SQ.
- **Quellen:** Marx/Engels, Manifest (1848); Wichern, Rede auf dem Kirchentag Wittenberg (22.9.1848); Ketteler, „Die Arbeiterfrage und das Christenthum“ (1864); Kaiserliche Botschaft (17.11.1881; die Ausgrenzungsseite bleibt bei `reichsfeinde`).
- **Bild:** Krupp-Arbeitersiedlung (zu suchen).

### LB3 Kinderarbeit (6 Ustd.)

#### `ge-k8-lb3-kinderarbeit` · Längsschnitt Industrialisierung und Kinderarbeit · vorhanden (10)
- **Lehrplan:** LB3: Lebenssituation von Kindern in Antike, Mittelalter, Industrialisierung; Position zur Gegenwart.
- **Kern:** Epochenvergleich, Ursachen, Arbeitsorte, Gegenwart. Gesetze → `schutzgesetze`, Schule → `schule`.
- **Abgedeckt:** Gründe, Arbeitsorte, Gesundheit, Kritik, Gesetze, Schule, heute.
- **Ergänzen:** Antike/Mittelalter (fehlt bisher), Tagesablauf, Bildanalyse Hine, ILO-Daten.
- **Interaktionen:** TL, SA (Foto), CL (Epochen), BC, CE, MT.
- **Quellen:** Aussagen vor der Sadler-Kommission (1832); UN-Kinderrechtskonvention (1989) Art. 32.
- **Statistik:** ILO/UNICEF: rund 138 Mio. Kinder in Kinderarbeit 2024 (Bericht 2025; prüfen).
- **Bild:** Lewis Hine, Spinnereimädchen zu suchen, B11.

#### `ge-k8-lb3-schutzgesetze` · Kinderschutz und Fabrikgesetze · leer
- **Lehrplan:** LB3: Ansätze zur Besserung; Staat, Arbeitgeber.
- **Kern:** Gesetzesinhalte und ihre Durchsetzung (England, Preußen, Reich).
- **Ergänzen:** Altersgrenzen auf Zeitstrahl, Vorschrift anwenden (Fallkarten), Lücken (Heimarbeit, Landwirtschaft), Motive (Militärtauglichkeit).
- **Interaktionen:** TL, NL (Altersgrenze), SA (Regulativ), CL (erlaubt/verboten im Jahr X), CE, MT.
- **Quellen:** Factory Act (1833); Preußisches Regulativ (9.3.1839); Mines and Collieries Act (1842); Kinderschutzgesetz (30.3.1903).
- **Statistik:** Regulativ 1839: keine regelmäßige Fabrikarbeit unter 9 Jahren, unter 16 höchstens 10 Stunden.

#### `ge-k8-lb3-schule` · Schulpflicht und Ende der Kinderarbeit · leer
- **Lehrplan:** LB3: Staat, Kirchen; Ansätze zur Besserung.
- **Kern:** Schule und Kindheit: Schulpflicht, Fabrikschulen, Widerstand armer Familien. Fabrikgesetze nur als Hintergrund.
- **Ergänzen:** Stundenplan, Schulweg, Klassenraum beschriften, Zielkonflikt Lohn ↔ Bildung.
- **Interaktionen:** IL (Klassenzimmer), CE, SC, SA, CD/BC (Analphabetenquote), CL.
- **Quellen:** Sächsisches Volksschulgesetz (6.6.1835); Preußisches Allgemeines Landrecht (1794) II 12 § 43.
- **Statistik/Bild:** Analphabetenanteil Rekruten (zu suchen, prüfen); historisches Klassenzimmer (zu suchen).

### LB4 Nationalismus und Erster Weltkrieg (14 Ustd.)

#### `ge-k8-lb4-nationalismus-wk1` · Überblick · vorhanden (10)
- **Lehrplan:** LB4 gesamt; gesellschaftliche Ausdrucksformen des übersteigerten Nationalismus (Parteien, Verbände, Feste, Vereine).
- **Kern:** Zusammenhang Nationalismus–Imperialismus–Krieg; Ausdrucksformen im Alltag (hier ansiedeln, sonst ohne Thema).
- **Abgedeckt:** Nationalismus, Imperialismus, Bündnisse, Julikrise, Gesamtkrieg, Stellungskrieg.
- **Ergänzen:** Verbände (Flottenverein, Alldeutscher Verband), Sedantag, Wirkungskette.
- **Interaktionen:** CE, SA (Postkarte/Lied), CL, MT, TL.
- **Quellen:** Satzung/Aufruf des Alldeutschen Verbandes (1894, zu suchen); Bertha von Suttner, „Die Waffen nieder!“ (1889).
- **Bild:** Sedanfeier oder Flottenverein-Plakat (zu suchen).

#### `ge-k8-lb4-buendnisse` · Bündnispolitik und Wettrüsten · vorhanden (10)
- **Lehrplan:** LB4: Einblick in die europäische Bündnispolitik zur Zeit Bismarcks.
- **Kern:** nur Diplomatie und Bündnisse 1871–1914. Rüstung → `wettruesten`; `ge-k9-lb4` behandelt Bismarck nur im Vergleich.
- **Abgedeckt:** Bündnisse, Geheimabsprachen, Krisen, Julikrise, Rüstung, Verantwortung.
- **Ergänzen:** Bündniskarten 1887/1914, „saturiert“, Bruch 1890.
- **Interaktionen:** HM, TL, MT, CL, SA (Karikatur „Dropping the Pilot“), CE.
- **Quellen:** Kissinger Diktat (15.6.1877); Zweibund (7.10.1879); Rückversicherungsvertrag (18.6.1887).
- **Bild:** Tenniel, „Dropping the Pilot“ (Punch 1890) B12.

#### `ge-k8-lb4-wettruesten` · Wettrüsten und Militarismus · leer
- **Lehrplan:** LB4: Militarismus; Wettrüsten und Rolle des Militärs.
- **Kern:** Flotte, Heer, Militär in der Gesellschaft. Keine Bündnisverträge.
- **Ergänzen:** Rüstungsausgaben als Diagramm, Flottengesetze, Köpenick 1906, Zabern 1913.
- **Interaktionen:** BC, CD, SA (Karikatur), CE, TL, CL.
- **Quellen:** Erstes und zweites Flottengesetz (1898, 1900); Tirpitz, Denkschrift (Juni 1897).
- **Statistik/Bild:** Militärausgaben der Großmächte 1890–1914 (Stevenson, Armaments, 1996; prüfen); Hauptmann von Köpenick (zu suchen).

#### `ge-k8-lb4-imperialismus` · Imperialismus und Kolonialpolitik · vorhanden (10)
- **Lehrplan:** LB4: imperialistische Bestrebungen, internationale Beispiele, Fallstudie konkurrierende Kolonialpolitik.
- **Kern:** Motive, Konkurrenz, Gewalt, Sicht der Kolonisierten.
- **Abgedeckt:** Begriff, Motive, Ideologie, Konkurrenz, Deutschland, Gewalt, Urteil.
- **Ergänzen:** Kolonialkarte, Perspektiven, Faschoda/Marokko, Völkermord an Herero und Nama, Gegenwartsbezug.
- **Interaktionen:** HM, SA, CL, TL, MT, CE.
- **Quellen:** Bülow, Reichstag („Platz an der Sonne“, 6.12.1897); Wilhelm II., Rede in Bremerhaven (27.7.1900); Hendrik Witboi, Briefe (1890er).
- **Bild:** „The Rhodes Colossus“ (1892) B13; Kolonialkarte Afrika B14.
- **Vermeiden:** rassistische Karikaturen als Rätselbild, Kolonisierte nur als Opfer, Rollenspiel als Kolonialherr, Fotos von Gefangenen in Ketten, Opferzahl-Rechnen; heutige Begriffe, Quellenbegriffe kennzeichnen.

#### `ge-k8-lb4-ursachen-wk1` · Ursachen und Kriegsschuldfrage · vorhanden (10)
- **Lehrplan:** LB4: Positionieren zur Kriegsschuldfrage (Debatte).
- **Kern:** langfristige Ursachen, Julikrise, Forschungsdeutungen. Kriegsverlauf raus (vorhandene Aufgaben zu Stellungskrieg/Opfern dort nicht doppeln).
- **Abgedeckt:** Ursachen, Anlass, Schuldfrage, Nachwirkung, dazu Stellungskrieg, totaler Krieg, Ende.
- **Ergänzen:** Julikrise auf Tagesachse, Historikerpositionen (Fischer 1961, Clark 2012) ohne „richtige“ Deutung.
- **Interaktionen:** TL, CE, CL (Ursache/Anlass), SA, MT.
- **Quellen:** „Blankoscheck“ (Bericht Szögyény, 5.7.1914); Österreichisches Ultimatum (23.7.1914); Lloyd George, War Memoirs (1933).

#### `ge-k8-lb4-kriegsverlauf-wk1` · Verlauf 1914–1918 · leer
- **Lehrplan:** LB4: Einblick in den Kriegsverlauf; Geschichtsatlas.
- **Kern:** Fronten, Phasen, Wendepunkte 1917, Kriegsende. Waffen → `kriegstechnik`.
- **Ergänzen:** Frontverläufe, Bewegungs-/Stellungskrieg, Kriegseintritte.
- **Interaktionen:** TL, HM, SC, MT, CE, CL.
- **Quellen:** Wilson, 14 Punkte (8.1.1918); Friedensresolution des Reichstags (19.7.1917).
- **Bild:** Frontenkarte Europa (B15).

### Wahlbereiche

#### `ge-k8-lbw-kriegstechnik` · Kriegsführung und Kriegstechnik · vorhanden (10)
- **Lehrplan:** WB1: Stellungskrieg, Materialschlacht, Giftgas, U-Boot, Tanks; „Totaler Krieg?“.
- **Kern:** Technik und Kriegsführung.
- **Abgedeckt:** Stellungskrieg, Materialschlacht, MG, Artillerie, Stacheldraht, Gas, Panzer, Luftkrieg.
- **Ergänzen:** U-Boot-Krieg (fehlt), Graben beschriften, Urteil totaler Krieg.
- **Interaktionen:** IL (Grabensystem), TL, CE, CL, HM (Sperrgebiet), SA.
- **Quellen:** Ernst Jünger ist geschützt, nicht zitieren; Feldpost aus Museumsbeständen (europeana 1914–1918; Rechte je Stück prüfen).
- **Bild:** Grabenschema (zu suchen oder selbst zeichnen); Tank Mark IV (zu suchen, B16).
- **Vermeiden:** Bilder Toter und Verletzter, Waffen als Sammelobjekte, Punktejagd um „Kampfwerte“.

#### `ge-k8-lbw-alltag` · Alltag im Ersten Weltkrieg · vorhanden (10)
- **Lehrplan:** WB2: Heimat und Front; Tagebücher, Fotos, Feldpost; Fallstudie Sachsen.
- **Kern:** Erfahrungen der Menschen; Medienlenkung → `massenmedien`.
- **Abgedeckt:** Heimatfront, Versorgung, Frauen, Verlust, Feldpost, Quellen.
- **Ergänzen:** Rationen als Diagramm, Zensur der Feldpost, Steckrübenwinter 1916/17, Sachsen.
- **Interaktionen:** SA, BC, CL, TL, ID, CE.
- **Quellen:** Käthe Kollwitz, Tagebuch (Oktober 1914; Werk gemeinfrei seit 2016, Wortlaut prüfen).
- **Statistik/Bild:** Brotration 1915–1918 (zu suchen); Lebensmittelschlange Berlin, Bundesarchiv (zu suchen, B17).

#### `ge-k8-lbw-massenmedien` · Massenmedien im Ersten Weltkrieg · vorhanden (10)
- **Lehrplan:** WB3: Propagandamedien; Realität und Propaganda.
- **Kern:** Plakat, Presse, Film, Postkarte, Zensur.
- **Abgedeckt:** Propaganda, Plakate, Presse, Zensur, Feindbild, Bildsprache, Kritik.
- **Ergänzen:** Plakate im Ländervergleich, Bildausschnitte antippen, Falschmeldung prüfen.
- **Interaktionen:** SA (Plakat), CL, MT, ID, CE.
- **Quellen:** Aufruf „An die Kulturwelt“ (1914); Wilhelm II., „Ich kenne keine Parteien mehr“ (4.8.1914).
- **Bild:** Flagg, „I Want You“ (1917) B18; Leete, „Kitchener“ (1914) B19; deutsches Kriegsanleihe-Plakat zu suchen, B20.

#### `ge-k8-lbw-alltag-industrie` · Alltag in der Industriegesellschaft · leer
- **Lehrplan:** kein eigener Wahlbereich; stützt sich auf LB2 (Arbeits- und Lebensverhältnisse).
- **Kern:** Tagesablauf, Freizeit, Konsum, Vereine um 1900 – Kultur statt Not (Not → `folgen`).
- **Ergänzen:** Haushaltsbudget, Warenhaus, Arbeitstag auf Zeitachse.
- **Interaktionen:** PC (Haushaltsbudget), TL, CL, IL, SA.
- **Quellen:** Paul Göhre, „Drei Monate Fabrikarbeiter“ (1891).
- **Statistik:** Arbeiterhaushaltsrechnungen (Kaiserliches Statistisches Amt 1909; prüfen). Bild zu suchen.

#### `ge-k8-lbw-migration` · Migration im 19. Jahrhundert · leer
- **Lehrplan:** kein Wahlbereich; LB2 „Migrationsbewegungen“.
- **Kern:** Land–Stadt, Ruhrpolen, Auswanderung nach Amerika.
- **Ergänzen:** Routen, Schub-/Zugfaktoren, Auswandererzahlen, Gegenwartsvergleich.
- **Interaktionen:** HM (Routen), CD, CL, SA (Auswandererbrief), CE, TL.
- **Quellen:** Auswandererbriefe (Nordamerika-Briefsammlung Gotha; Rechte prüfen).
- **Statistik/Bild:** deutsche Überseeauswanderung 1854 rund 215 000, 1882 rund 200 000 (Marschalck; prüfen); Auswandererschiff (zu suchen).

#### `ge-k8-lbw-technikfolgen` · Technikfolgen und Fortschrittsdebatte · leer
- **Lehrplan:** kein Wahlbereich; LB2 „Verstädterung und Umwelt“.
- **Kern:** zeitgenössische Debatte um Technik, Umwelt, Gesundheit; keine Sozialpolitik.
- **Ergänzen:** Pro/Contra Eisenbahn, Rauchschäden (Sachsen/Freiberg), Cholera Hamburg 1892.
- **Interaktionen:** CL, SA, CE, TL, BC, SQ.
- **Quellen:** Heine, „Lutetia“, Bericht zur Eisenbahneröffnung (5.5.1843); Robert Koch, Äußerung zu Hamburg 1892 (nur mit Fundstelle).
- **Statistik:** Cholera Hamburg 1892: rund 8 600 Tote (prüfen; nicht als Rechenaufgabe). Bild zu suchen.

## 2. Klasse 9

Für alle Themen mit NS-Bezug gilt zusätzlich: Propaganda nie ohne Einordnung und Analyseauftrag; kein Hakenkreuz als Deko oder Antwortkachel; kein „Schreibe selbst einen Werbetext“; keine Punktejagd, Zeitdruck- oder Sammelmechanik.

### LB1 Europa nach dem Ersten Weltkrieg (10 Ustd.)

#### `ge-k9-lb1-nach-wk1` · Nach dem Ersten Weltkrieg – Überblick · vorhanden (10)
- **Lehrplan:** LB1: Versuche der Zukunftsgestaltung.
- **Kern:** drei Modelle im Vergleich (liberale Demokratie, Sowjetsystem, Völkerbundordnung); keine Vertragsartikel.
- **Abgedeckt:** Versailles, Friedensordnung, Minderheiten, neue Staaten, Völkerbund, Reparationen (Überschneidung mit `versailles`).
- **Ergänzen:** Gesellschaftsmodelle vergleichen, Zäsur 1917–1920.
- **Interaktionen:** CL, TL, MT, HM, CE.
- **Quellen:** Wilson, 14 Punkte (8.1.1918); Völkerbundsatzung (1919), Präambel.
- **Bild/Karte:** HM Europa 1914 ↔ 1923 (B21).

#### `ge-k9-lb1-versailles` · Versailler Vertrag · vorhanden (10)
- **Lehrplan:** LB1: Versailler Vertrag, Prinzipien und Probleme der Pariser Vorortverträge, Völkerbund.
- **Kern:** Bestimmungen und Bewertung; psychologische Wirkung in Deutschland.
- **Abgedeckt:** Gebiete, Abrüstung, Reparationen, Schuld, Völkerbund, Deutung.
- **Ergänzen:** Gebietsabtretungen auf Karte, Verträge zuordnen (Saint-Germain, Trianon, Neuilly, Sèvres), Kontroverse.
- **Interaktionen:** HM, SA (Karikatur), CL (territorial/militärisch/wirtschaftlich), MT, BC (Heeresstärke).
- **Quellen:** Versailler Vertrag (28.6.1919), Art. 160, 231; Scheidemann, Rede in der Nationalversammlung (12.5.1919).
- **Statistik/Bild:** Heer höchstens 100 000, Marine 15 000 (Art. 160, 183); Gebietskarte B22.

#### `ge-k9-lb1-europa-ordnung` · Neue Staaten und Umbrüche · vorhanden (10)
- **Lehrplan:** LB1: gesellschaftspolitische Veränderungen in Europa; Geschichtsatlas.
- **Kern:** Staatenwelt, Minderheiten, gesellschaftlicher Wandel; Russland nur als Verweis.
- **Abgedeckt:** Staaten, Selbstbestimmung, Minderheiten, Demokratien, Kultur, Wirtschaft.
- **Ergänzen:** neue Staaten antippen, Übergänge in Diktaturen (Italien 1922, Polen 1926).
- **Interaktionen:** HM, TL, CL, CE, MT.
- **Quellen:** Polnischer Minderheitenschutzvertrag (28.6.1919).
- **Karte:** B21.

#### `ge-k9-lb1-oktober-stalin` · Oktoberrevolution und Stalinismus · leer
- **Lehrplan:** LB1: Oktoberrevolution, Sowjetherrschaft, Lenin, Strukturen des Stalinismus.
- **Kern:** 1917–1939 in Russland/SU.
- **Ergänzen:** Februar ↔ Oktober, Räte und Partei, NEP, Kollektivierung, Hunger (Holodomor), Großer Terror, Gulag, Personenkult.
- **Interaktionen:** TL, CT (Partei–Staat–Räte), SA, CL, CE, MT.
- **Quellen:** Lenin, „Aprilthesen“ (April 1917); Dekret über den Frieden (8.11.1917); Stalin, Rede an die Wirtschaftsfunktionäre (4.2.1931); NKWD-Befehl Nr. 00447 (30.7.1937).
- **Statistik:** Opferzahlen nur als Forschungsspanne im Sachtext, nie als Aufgabe.
- **Bild:** retuschiertes Stalin-Foto (Vergleich, zu suchen).
- **Vermeiden:** Terror als „Aufbauleistung“, Lagerbilder mit Leichen, Rolle als NKWD/Stalin, Gleichsetzungs-Quiz mit NS.

#### `ge-k9-lb1-novemberrevolution` · Novemberrevolution und Weimarer Verfassung · leer
- **Lehrplan:** LB1: Novemberrevolution und Weimarer Verfassung; Verfassungsschema.
- **Kern:** Oktober 1918 – August 1919. Verfassungspraxis → `praesidial`.
- **Ergänzen:** Verlauf, Räte oder Parlament, Verfassungsorgane, Frauenwahlrecht (Vertiefung bei `lbw-frauen`).
- **Interaktionen:** CT, TL, SA, CL, CE, SC.
- **Quellen:** Scheidemann, Ausrufung (9.11.1918, Überlieferungsproblem benennen); Liebknecht (9.11.1918); WRV (11.8.1919) Art. 1, 22, 25, 48, 109.
- **Bild:** Scheidemann am Reichstagsfenster (zu suchen, B23).

### LB2 Von der Demokratie zur Diktatur (22 Ustd.)

#### `ge-k9-lb2-demokratie-diktatur` · Überblick · vorhanden (10)
- **Lehrplan:** LB2: Phasen in Grundzügen (Zeitleiste: Phasen, Zäsuren, Politiker); Ursachen für Ablehnung und Akzeptanz.
- **Kern:** nur Phasen 1919–1933/34 und Ursachenbündel.
- **Abgedeckt:** Verfassung, Inflation, Krise, NSDAP, Präsidialkabinette, Ernennung, Ermächtigung.
- **Ergänzen:** Phasenband, Politiker zuordnen, Mentalitäten („Republik ohne Republikaner“, Dolchstoßlegende, Untertanengeist).
- **Interaktionen:** TL, SC, CL, CE, MT, SA.
- **Quellen:** Hindenburg vor dem Untersuchungsausschuss (18.11.1919, Dolchstoß); Ebert an die heimkehrenden Truppen (10.12.1918).
- **Bild:** Dolchstoß-Postkarte 1924 (B24, nur mit Analyseauftrag).

#### `ge-k9-lb2-weimar` · Weimarer Republik: Chancen und Krisen · vorhanden (10)
- **Lehrplan:** LB2: Wirtschaft (Inflation, Weltwirtschaftskrise), Statistiken, Stabilisierung.
- **Kern:** Wirtschaft und Gesellschaft 1919–1932. Putsche → `putsche-krisen`; Kunst → `lbw-kultur`.
- **Abgedeckt:** Verfassung, Präsident, Parteien, Inflation, Krisen, Stabilität, Kultur.
- **Ergänzen:** Inflations- und Arbeitslosenkurve, Dawes/Young, Alltag der Krise.
- **Interaktionen:** CD, BC, CE, TL, SA (Geldschein), MT.
- **Quellen:** Young-Plan (1929); Notverordnung (z. B. 1.12.1930).
- **Statistik:** 1 US-Dollar = 4,2 Billionen Mark (20.11.1923). Arbeitslose im Jahresmittel 1928 1,39 / 1929 1,90 / 1930 3,08 / 1931 4,52 / 1932 5,60 / 1933 4,80 Mio. (Petzina/Abelshauser/Faust, Arbeitsbuch III, 1978; prüfen).
- **Bild:** Inflationsgeld (B25).

#### `ge-k9-lb2-putsche-krisen` · Putschversuche und Selbstbehauptung · leer
- **Lehrplan:** LB2: Selbstbehauptung 1920–1928; Kapp-Putsch, Hitler-Putsch, Stabilisierungsphase.
- **Kern:** Angriffe von rechts und links, Abwehr, politische Morde, Ruhrkampf.
- **Ergänzen:** Verlauf, Generalstreik, Republikschutzgesetz, Urteile (Justiz nur anreißen).
- **Interaktionen:** TL, CL (links/rechts), CE, SA, MT, HM.
- **Quellen:** Aufruf zum Generalstreik (13.3.1920); Wirth, „Dieser Feind steht rechts“ (25.6.1922); Republikschutzgesetz (21.7.1922).
- **Bild:** Kapp-Putsch Berlin, Bundesarchiv (zu suchen, B26).

#### `ge-k9-lb2-wahlverhalten` · Wahlverhalten und Statistik · leer
- **Lehrplan:** LB2: Wählerverhalten an Wahlstatistiken.
- **Kern:** Lesen und Deuten von Zahlen; keine Ernennungsgeschichte.
- **Ergänzen:** Balken lesen/bauen, Milieus, Koalitionsmehrheiten rechnen, Sitze ↔ Prozent, Grenzen der Statistik.
- **Interaktionen:** BC, PC, CD, CL, CE, MT.
- **Quellen:** Reichswahlleiter, Statistik des Deutschen Reichs; J. Falter, Hitlers Wähler (1991).
- **Statistik (gegen gonschior.de abgeglichen; dort Juli 1932 NSDAP 37,36 und KPD 14,56 statt der verbreiteten 37,3 und 14,3, vor Einbau klären). NSDAP %:** Mai 1928 2,6; Sept. 1930 18,3; Juli 1932 37,3; Nov. 1932 33,1; März 1933 43,9. **SPD:** 29,8; 24,5; 21,6; 20,4; 18,3. **KPD:** 10,6; 13,1; 14,3; 16,9; 12,3. März 1933 als unfreie Wahl kennzeichnen.
- **Vermeiden:** Wahlkampf-Rollenspiel für die NSDAP.

#### `ge-k9-lb2-praesidial` · Präsidialkabinette · leer
- **Lehrplan:** LB2: Verfassung in der politischen Praxis; Präsidialkabinette, Akteure, Endphase.
- **Kern:** März 1930 – Januar 1933: Art. 48/25/53; bis vor die Ernennung.
- **Ergänzen:** Gesetzgebungswege, Brüning–Papen–Schleicher, „Preußenschlag“.
- **Interaktionen:** CT, TL, BC (Gesetze ↔ Notverordnungen), CE, MT, SA.
- **Quellen:** WRV Art. 25, 48, 53; Notverordnung zum Preußenschlag (20.7.1932).
- **Statistik:** Reichstagsgesetze/Notverordnungen 1930: 98/5; 1931: 34/44; 1932: 5/66 (in der Literatur verbreitet, Zählweisen weichen ab; prüfen).

#### `ge-k9-lb2-aufstieg-ns` · Aufstieg der Nationalsozialisten · vorhanden (10)
- **Lehrplan:** LB2: Zuspruch zum NS; Propaganda, Ideologieaspekte, Selbstdarstellung.
- **Kern:** 1920–1932: Partei, Krise, SA, Propaganda, Eliten. Ab 30.1.1933 → `ernennung`/`gleichschaltung` (vorhandene Aufgaben zu Ermächtigung/Gleichschaltung dort nicht doppeln).
- **Abgedeckt:** Krise, Propaganda, Gewalt, Eliten, Ursachen, Machtübertragung, Ermächtigung, Gleichschaltung.
- **Ergänzen:** Propagandatechniken entlarven, Wählergruppen, Kontroverse „Machtergreifung/-übertragung“.
- **Interaktionen:** SA, CE, CL, TL, MT.
- **Quellen:** 25-Punkte-Programm (24.2.1920); Industrielleneingabe an Hindenburg (November 1932).
- **Bild:** zu suchen (Wahlplakate anderer Parteien 1932 zum Vergleich, Rechte je Plakat prüfen).

#### `ge-k9-lb2-ernennung` · Ernennung Hitlers und Ermächtigung · leer
- **Lehrplan:** LB2: Ernennung, Ermächtigungsgesetz, Errichtung der Diktatur.
- **Kern:** 30.1. – 23.3.1933.
- **Ergänzen:** Tagesfolge, Reichstagsbrandverordnung, Abstimmungsergebnis, Legalitätsschein.
- **Interaktionen:** TL, CT (vor/nach dem Gesetz), SA, PC, CE, SC.
- **Quellen:** Reichstagsbrandverordnung (28.2.1933) § 1; Ermächtigungsgesetz (24.3.1933, Beschluss 23.3.); Otto Wels, Rede (23.3.1933).
- **Statistik:** 444 Ja, 94 Nein (SPD); KPD-Mandate annulliert.
- **Bild:** Otto Wels, Porträt (B27).

#### `ge-k9-lb2-gleichschaltung` · Gleichschaltung der Gesellschaft · leer
- **Lehrplan:** LB2: Gleichschaltungsmaßnahmen; Schule, HJ, BDM; Gau Sachsen.
- **Kern:** 1933–1936: Länder, Parteien, Gewerkschaften, Vereine, Jugend, Medien. Terrorapparat → `lb3-terror`; Kunst → `lbw-kultur`.
- **Ergänzen:** Organisation vorher/nachher, Schulbuchvergleich, Sachsen (Mutschmann).
- **Interaktionen:** TL, MT, CL, SA (Schulbuchseite in eigenen Worten), CT, CE.
- **Quellen:** Gesetz gegen die Neubildung von Parteien (14.7.1933); Gesetz über die Hitlerjugend (1.12.1936).
- **Vermeiden:** HJ-Alltag als Abenteuer; keine Werbebilder ohne Einordnung.

#### `ge-k9-lb2-terror-beginn` · Beginn von Terror und Ausgrenzung · leer
- **Lehrplan:** LB2: Errichtung der Diktatur; Übergang zu LB3.
- **Kern:** nur 1933/34: frühe Lager, SA-Gewalt, Boykott 1.4.1933, Berufsbeamtengesetz, 30.6.1934. Ab 1935 → `lb3-terror`/`holocaust`.
- **Ergänzen:** Betroffene und Maßnahme, frühe Lager in Sachsen (Sachsenburg), Reaktionen.
- **Interaktionen:** TL, CL, CE, SA, MT, HM (frühe Lager).
- **Quellen:** Berufsbeamtengesetz (7.4.1933) §§ 3, 4; Victor Klemperer, Tagebuch 1933 (geschützt bis Ende 2030: nur kurzes Zitat mit Fundstelle oder Paraphrase).
- **Vermeiden:** Rollen als SA/Denunziant, Misshandlungsfotos, antisemitische Parolen als Antworttext, Opferzahl-Rechnen.

### LB3 NS-Diktatur (12 Ustd.)

#### `ge-k9-lb3-ns-diktatur` · Überblick · vorhanden (10)
- **Lehrplan:** LB3 gesamt: System von Terror und Gewalt, verbrecherischer Charakter.
- **Kern:** Zusammenhang Ideologie–Herrschaft–Krieg–Verbrechen; Details in den Einzelthemen.
- **Abgedeckt:** Gleichschaltung, Propaganda, Terror, Gestapo, Antisemitismus, Gesetze, Holocaust, Widerstand.
- **Ergänzen:** Krieg nach außen als Gesamtbild, Kontinuität zu heutigen Grundrechten.
- **Interaktionen:** CE, TL, CL, MT, SA.
- **Quellen:** Grundgesetz Art. 1 und 20 als Gegenfolie.
- **Vermeiden:** wie oben.

#### `ge-k9-lb3-volksgemeinschaft` · Ideologie der „Volksgemeinschaft“ · leer
- **Lehrplan:** LB3: „Volksgemeinschaft“, Antisemitismus, Antibolschewismus, Rassismus.
- **Kern:** Ideologie, Ein- und Ausschluss, Verlockung und Zwang. Keine Verfolgungsstationen.
- **Ergänzen:** Versprechen ↔ Wirklichkeit (KdF, Winterhilfe), wer galt als „außerhalb“, NS-Wirtschafts-/Sozialpolitik (sonst ohne Thema).
- **Interaktionen:** CL (Versprechen/Wirklichkeit), SA, CE, BC (Arbeitslose und Rüstung), MT.
- **Quellen:** Hitler, Rede in Reichenberg (2.12.1938; nur kurz, kommentiert); Deutschland-Berichte der Sopade (1934–1940).
- **Vermeiden:** „Rassenkunde“-Material, Merkmalszuordnung von Menschen, NS-Begriffe ohne Anführung.

#### `ge-k9-lb3-terror` · Gleichschaltung, Terror und Verfolgung · vorhanden (10)
- **Lehrplan:** LB3: Gewalt und Terror nach innen, Terrorapparat, Gedenkstättenexkursion.
- **Kern:** SS, Gestapo, KZ-System, Justizterror, verfolgte Gruppen 1933–1945 (nicht der Völkermord).
- **Abgedeckt:** Terror, Gestapo, Lager, Recht, Propaganda, Alltag, Sachsen, Verfolgung.
- **Ergänzen:** Sinti und Roma, „Euthanasie“ (Pirna-Sonnenstein), politische Gegner; Organigramm.
- **Interaktionen:** CT (Terrorapparat), HM (Orte), SA, CL, MT, TL.
- **Quellen:** Schreiben Bischof von Galen (Predigt 3.8.1941); Stammlisten/Haftbefehle aus Arolsen Archives (Rechte prüfen).
- **Vermeiden:** Häftlingsfotos mit entwürdigendem Anblick, Häftlingswinkel als Zuordnungsspiel.

#### `ge-k9-lb3-holocaust` · Holocaust und Völkermord · vorhanden (10)
- **Lehrplan:** LB3: Stationen der Judenverfolgung (Nürnberger Gesetze, Reichspogromnacht, Wannsee, Theresienstadt, Auschwitz), Shoah; 9.11.1938 regional; Vernichtungskrieg im Osten.
- **Kern:** Entrechtung → Deportation → Völkermord.
- **Abgedeckt:** Begriff, Opfer, Stufen, Wannsee, Lager, Täter, Leugnung, Erinnerung.
- **Ergänzen:** Stationen auf Zeitstrahl, Biografie (Kurzfall mit Beleg), Orte auf Karte, Massenerschießungen, Verantwortung.
- **Interaktionen:** TL, HM (Orte, ohne Routenbau), SA (Behördendokument), SC, CL (Ausgrenzung/Gewalt/Mord).
- **Quellen:** Reichsbürgergesetz und „Blutschutzgesetz“ (15.9.1935); Wannsee-Protokoll (20.1.1942); Zeitzeugnisse aus Yad Vashem/USHMM (Rechte je Stück).
- **Statistik:** rund 6 Millionen ermordete Juden nur als Fakt, keine Rechen- oder Schätzaufgabe.
- **Bild:** Gedenkort, z. B. Stolpersteine (zu suchen, B28) oder Denkmal Berlin (zu suchen, B29).
- **Vermeiden:** Leichen- und Selektionsfotos, Täterperspektive („Plane …“), „Was hättest du getan?“-Spiele, Memory/Zeitdruck, Antisemitika als Bild, „Endlösung“ ohne Anführung und Einordnung, Opfer namenlos als Masse.

#### `ge-k9-lb3-widerstand` · Widerstand in der Diktatur · vorhanden (10)
- **Lehrplan:** LB3: Begriff Widerstand, Formen, Motive, Bedeutung.
- **Kern:** Personen und Gruppen; Systematik der Formen → `lbw-widerstand-formen`.
- **Abgedeckt:** Formen, Motive, Zivilcourage, Weiße Rose, 20. Juli, Grenzen, Erinnerung.
- **Ergänzen:** Elser, Rote Kapelle, Kirchen, jüdischer Widerstand, sächsische Beispiele.
- **Interaktionen:** MT, TL, SA, SQ, CL.
- **Quellen:** Flugblatt V der Weißen Rose (Januar 1943); Regierungserklärung-Entwurf Beck/Goerdeler (1944); Elser, Vernehmungsprotokoll (November 1939, Entstehung benennen).
- **Bild:** Bodendenkmal Flugblätter München (zu suchen, B30).

(Phasen des Zweiten Weltkriegs, Vernichtungskrieg, Bombenkrieg, Kriegsgefangenschaft, Vertreibung: ohne Thema, siehe Abschnitt 4.)

### LB4 Längsschnitt Außenpolitik (8 Ustd.)

#### `ge-k9-lb4-aussenpolitik` · Überblick · vorhanden (10)
- **Lehrplan:** LB4: Grundzüge vom Kaiserreich bis NS-Staat; Kontinuitäten und Brüche; Friedenswahrung.
- **Kern:** Vergleich der drei Epochen.
- **Abgedeckt:** Bismarck, Weltpolitik, Weimar, Völkerbund, Locarno, NS, Krieg.
- **Ergänzen:** Kriterienraster Ziele–Mittel–Folgen.
- **Interaktionen:** TL, CL, MT, HM, CE.
- **Quellen:** Vergleichspaar: Bülow 1897 und Stresemann 1926 (Nobelpreisrede 1927).

#### `ge-k9-lb4-ausgleich` · Ausgleichspolitik und Revision · vorhanden (10)
- **Lehrplan:** LB4: Versailles, Locarno, Völkerbund; Suche nach Ausgleich.
- **Kern:** 1919–1932.
- **Abgedeckt:** Rapallo, Locarno, Völkerbund, Revision, Grenzen, Erfolg.
- **Ergänzen:** Stresemann–Briand, West-/Ostgrenze auf Karte, Kellogg-Pakt.
- **Interaktionen:** HM, TL, SA, CL, MT.
- **Quellen:** Locarno-Vertrag (16.10.1925); Stresemann, Brief an den Kronprinzen (7.9.1925); Vertrag von Rapallo (16.4.1922).
- **Bild:** Stresemann/Briand/Chamberlain, Bundesarchiv (zu suchen, B31).

#### `ge-k9-lb4-aggression` · Aggressive Expansion der NS-Zeit · vorhanden (10)
- **Lehrplan:** LB4: Expansionspolitik Hitlers; Phasen der Konfrontation.
- **Kern:** 1933 – 1.9.1939 (Kriegsverlauf nicht).
- **Abgedeckt:** Ideologie, Bruch, Expansion, Appeasement, München, Kriegsbeginn, Lehren.
- **Ergänzen:** Expansionskarte in Schritten, Rheinland, „Anschluss“, Pakt 1939, Rede ↔ Tat.
- **Interaktionen:** HM, TL, SA (Friedensrede ↔ Geheimrede), CE, SC.
- **Quellen:** Hitler, „Friedensrede“ (17.5.1933); Hoßbach-Niederschrift (10.11.1937); Münchner Abkommen (29.9.1938); Geheimes Zusatzprotokoll (23.8.1939).
- **Karte:** Expansion 1935–1939 (zu suchen, B32).

#### `ge-k9-lb4-aussen-phasen` · Phasen deutscher Außenpolitik · leer
- **Lehrplan:** LB4: Kontinuitäten und Brüche, Phasen.
- **Kern:** Methode Periodisierung 1871–1945 (ordnen und benennen), kein neuer Stoff.
- **Ergänzen:** Zeiträume aufziehen, Zäsuren begründen, Ereignis ↔ Phase.
- **Interaktionen:** TL, SC, CL, MT, NL (Dauer), CE.
- **Quellen:** je Phase ein kurzer Auszug aus den obigen (ohne Wiederholung der Aufgaben).

### Wahlbereiche

#### `ge-k9-lbw-justiz` · Justiz in Weimar und NS · vorhanden (10)
- **Lehrplan:** WB1: Mentalitäten der Weimarer Justiz; Anpassung, Rechtsbeugung, Volksgerichtshof.
- **Kern:** Recht und Richter.
- **Abgedeckt:** Rechtsstaat, Weimarer Probleme, Sondergerichte, Volksgerichtshof, Kontinuitäten.
- **Ergänzen:** ungleiche Urteile rechts/links, Instanzenweg, Verfahrensgrundsätze prüfen.
- **Interaktionen:** CL, BC, SA, CT, MT.
- **Quellen:** E. J. Gumbel, „Vier Jahre politischer Mord“ (1922); Urteil Hitler-Prozess (1.4.1924); Heimtückegesetz (20.12.1934).
- **Statistik:** Gumbel: 354 politische Morde von rechts, 22 von links (1919–1922; Zahlen nach Gumbel nennen).
- **Vermeiden:** nachgespielter Volksgerichtshof, Freisler-Tonfall, Hinrichtungen.

#### `ge-k9-lbw-frauen` · Frauen in Weimar und NS · vorhanden (10)
- **Lehrplan:** WB2: Emanzipation, Ehefrau und Mutter, Propaganda ↔ Wirklichkeit.
- **Kern:** Geschlechterrollen.
- **Abgedeckt:** Wahlrecht, Arbeit, „Neue Frau“, NS-Frauenbild, Ausschluss, Beruf.
- **Ergänzen:** Erwerbsquote als Diagramm, Biografien, verfolgte Frauen.
- **Interaktionen:** BC, SA, CL, TL, MT.
- **Quellen:** Marie Juchacz, erste Rede einer Frau (19.2.1919); WRV Art. 109, 119.
- **Statistik:** Frauen in der Nationalversammlung 1919: 37 von 423 (bei Zusammentritt).
- **Bild:** Wahlaufruf 1919 (zu suchen, B33).

#### `ge-k9-lbw-kultur` · Kunst und Kultur · vorhanden (10)
- **Lehrplan:** WB3: Goldene Zwanziger, Bauhaus, Modernismuskritik, „Entartete Kunst“, Bücherverbrennung, Reichskulturkammer.
- **Kern:** Kultur und Kontrolle.
- **Abgedeckt:** Weimarer Kultur, Bauhaus, Film, Exil, Kulturpolitik, „entartete Kunst“.
- **Ergänzen:** Bauhaus-Merkmale am Bau, Bücherverbrennung, Exilwege.
- **Interaktionen:** IL (Bauhaus Dessau), TL, MT, CL, HM (Exil), SA.
- **Quellen:** Gropius, Bauhaus-Manifest (1919); Heine, „Almansor“ (1821) als zeitgenössisch oft zitierter Vers.
- **Bild:** Bauhaus Dessau (B34).

#### `ge-k9-lbw-gedenkstaette` · Gedenkstättenarbeit · leer
- **Lehrplan:** kein eigener Wahlbereich; LB3 Exkursion, Methodenziel „Gedenkorte erschließen“.
- **Kern:** Ort, Quelle, Erinnerungsform; kein Verfolgungsfaktenwissen.
- **Ergänzen:** Gedenkstätten in Sachsen (Pirna-Sonnenstein, Sachsenburg), Verhalten begründen, Denkmalformen deuten, doppelte Vergangenheit.
- **Interaktionen:** HM (Sachsen), CL, SA (Inschrift), TL (Zeitebenen), MT, ID.
- **Quellen:** Stiftung Sächsische Gedenkstätten (Selbstbeschreibung); Gedenkstättenkonzeption des Bundes (2008).
- **Bild:** Stolpersteine zu suchen, B28; Denkmal Berlin zu suchen, B29.
- **Vermeiden:** Lagerplan als Suchspiel, Selfie-/Spaßszenarien.

#### `ge-k9-lbw-widerstand-formen` · Formen des Widerstands · leer
- **Lehrplan:** LB3 „Formen“ (kein eigener Wahlbereich).
- **Kern:** Stufenmodell Verweigerung–Nonkonformität–Protest–Widerstand an neuen Fallbeispielen.
- **Ergänzen:** Fälle einordnen (Helfende, Edelweißpiraten, Swing-Jugend, Zeugen Jehovas, Rosenstraße), Risiko und Reichweite.
- **Interaktionen:** CL, MT, ID, CE, SC.
- **Quellen:** Detlev Peukert, Stufenmodell (1982).
- **Vermeiden:** Rangliste „bester Widerstand“, Vorwurf an Nichthandelnde als Quizlösung.

#### `ge-k9-lbw-alltag-ns` · Alltag im Nationalsozialismus · leer
- **Lehrplan:** kein eigener Wahlbereich; LB2 (Identifikationsangebote), LB3 (Rückwirkungen).
- **Kern:** Alltag 1933–1945 inklusive Kriegsalltag; hier Bombenkrieg und Dresden ansiedeln.
- **Ergänzen:** Rationierung, Luftschutz, 13./14.2.1945 samt Mythenkritik, Zwangsarbeit im Alltag, Handlungsspielräume.
- **Interaktionen:** SA, CL, TL, BC, CE.
- **Quellen:** Sopade-Berichte; Historikerkommission Dresden (2010).
- **Statistik:** Dresden bis zu 25 000 Tote (Historikerkommission 2010); überhöhte Zahlen nur als Propagandakritik.
- **Bild:** Ruinen vom Rathausturm (zu suchen; keine Leichenbilder).
- **Vermeiden:** NS-Freizeit als Idylle, Aufrechnen von Opfern.

## 3. Klasse 10

DDR-Themen: keine Rolle als MfS/Grenzsoldat, kein „Fluchtspiel“, keine Bilder Sterbender (Fechter), keine Ostalgie und keine Pauschalabwertung der Menschen; Alltag und Diktatur zusammen zeigen; Personen nur mit belegtem, öffentlichem Fall.

### LB1 USA und UdSSR (16 Ustd.)

#### `ge-k10-lb1-usa-udssr` · Überblick · vorhanden (10)
- **Lehrplan:** LB1: Längsschnitt 20. Jh.; Weltrolle nach 1991.
- **Kern:** Gesamtbogen 1917 – heute.
- **Abgedeckt:** Kalter Krieg, Blöcke, Pakte, Rüstung, Abschreckung, Stellvertreter, Kuba, Entspannung.
- **Ergänzen:** Zeit vor 1945 und nach 1991 (fehlt), „zwangsläufige Feindschaft?“.
- **Interaktionen:** TL, CL (Kooperation/Konfrontation), HM, CE, MT.
- **Quellen:** Tocqueville, „Über die Demokratie in Amerika“ (1835), Schluss von Band 1.
- **Bild:** Weltkarte Blöcke (B35).

#### `ge-k10-lb1-feindbilder` · Ideologische Feindbilder · leer
- **Lehrplan:** LB1: ideologische Grundlagen und Feindbilder; Selbstverständnis in den 20er Jahren; Propaganda.
- **Kern:** Selbst- und Fremdbild.
- **Ergänzen:** Gesellschaftsmodelle vergleichen, Bildmittel in Karikaturen, McCarthy, Gegenwartsbezug.
- **Interaktionen:** SA, CL, MT, CT (beide Systeme), SQ.
- **Quellen:** Kennan, „Long Telegram“ (22.2.1946); Schdanow, Zwei-Lager-Rede (September 1947); McCarthy, Rede in Wheeling (9.2.1950).
- **Bild:** US-Comic „Is This Tomorrow“ (1947) (B36); sowjetische Plakate meist geschützt.

#### `ge-k10-lb1-allianz-bruch` · Kriegsallianz und Bruch · vorhanden (10)
- **Lehrplan:** LB1: Anti-Hitler-Koalition, Ergebnisse des Zweiten Weltkriegs, Entstehung des Kalten Krieges.
- **Kern:** 1941–1947. Potsdam-Inhalte → `potsdam`; Blöcke → `blockbildung`.
- **Abgedeckt:** Allianz, Jalta, Potsdam, Atom, Osteuropa, Ideologie, Bruch.
- **Ergänzen:** Konferenzfolge, Atlantik-Charta, Truman-Doktrin als Zäsur.
- **Interaktionen:** TL, CE, SA, MT, SC.
- **Quellen:** Atlantik-Charta (14.8.1941); Churchill, Fulton (5.3.1946); Truman-Doktrin (12.3.1947).
- **Bild:** Jalta-Foto (B37).

#### `ge-k10-lb1-potsdam` · Potsdamer Konferenz · leer
- **Lehrplan:** LB1: Potsdamer Konferenz, Vertriebene, Besatzungszonen.
- **Kern:** Beschlüsse 17.7.–2.8.1945 und direkte Folgen. Umsetzung in der SBZ → `lb2`.
- **Ergänzen:** vier D, Zonen und Oder-Neiße auf Karte, Flucht und Vertreibung.
- **Interaktionen:** HM, SA, CL, MT, PC (Aufnahme Vertriebener).
- **Quellen:** Potsdamer Abkommen (2.8.1945), Abschnitte III, IX, XIII.
- **Statistik:** 12–14 Mio. Geflüchtete und Vertriebene (bpb); Sachsen/SBZ-Anteile prüfen.
- **Karte:** Zonen (B38).
- **Vermeiden:** Aufrechnung mit NS-Verbrechen.

#### `ge-k10-lb1-blockbildung` · Blockbildung und Bündnisse · leer
- **Lehrplan:** LB1: Truman-Doktrin, Marshallplan, NATO, Warschauer Vertrag.
- **Kern:** 1947–1955: politische, militärische, ökonomische Grundlagen.
- **Ergänzen:** Mitglieder auf Karte, RGW/OEEC, Organe.
- **Interaktionen:** HM, TL, MT, CT (NATO/Warschauer Vertrag), BC (ERP-Mittel).
- **Quellen:** Marshall, Harvard-Rede (5.6.1947); Nordatlantikvertrag (4.4.1949) Art. 5; Warschauer Vertrag (14.5.1955).
- **Statistik:** ERP rund 13 Mrd. US-Dollar, Westdeutschland rund 1,4 Mrd. (prüfen).
- **Karte:** B35.

#### `ge-k10-lb1-kaltkrieg-phasen` · Phasen des Kalten Krieges · vorhanden (10)
- **Lehrplan:** LB1: Kuba-Krise, friedliche Koexistenz, 80er Jahre, Politik der Stärke, zweite Entspannung.
- **Kern:** 1953–1991. Kuba hier; Korea/Vietnam → `stellvertreter`.
- **Abgedeckt:** Eindämmung, Kuba, Korea, Entspannung, Rüstung, Ende.
- **Ergänzen:** Phasenband, Raketenreichweite auf Karte, 80er Jahre.
- **Interaktionen:** TL, HM, SA, CD (Sprengkopfzahlen), CE.
- **Quellen:** Kennedy, Fernsehansprache (22.10.1962); Reagan, Berlin (12.6.1987).
- **Statistik/Bild:** nukleare Sprengköpfe (FAS/Bulletin; prüfen); Raketenreichweiten Kuba (B39).

#### `ge-k10-lb1-stellvertreter` · Stellvertreterkonflikte · leer
- **Lehrplan:** LB1: Zusammenarbeit und Konfrontation (Zuspitzung).
- **Kern:** Korea, Vietnam, Afghanistan; Sicht der betroffenen Länder.
- **Ergänzen:** Frontlinien, Beteiligung der Supermächte, Muster erkennen.
- **Interaktionen:** HM, TL, CL, MT, CE.
- **Quellen:** Ho Chi Minh, Unabhängigkeitserklärung (2.9.1945); UN-Sicherheitsratsresolution 82 (25.6.1950).
- **Vermeiden:** drastische Kriegsfotos (My Lai, Napalm-Bild; letzteres zudem geschützt).

### LB2 Ost-West-Konflikt und Deutschland (22 Ustd.)

#### `ge-k10-lb2-ost-west` · Überblick · vorhanden (10)
- **Lehrplan:** LB2 gesamt; Deutsche Frage.
- **Kern:** Gesamtbogen 1945–1990, Zäsuren.
- **Abgedeckt:** Teilung, Berlin, Mauer, BRD/DDR, Alltag, Revolution, Einheit.
- **Ergänzen:** Zeitleiste Phasen/Politiker, Zusammenhang Weltlage ↔ Deutschland.
- **Interaktionen:** TL, CL, SC, MT, HM.
- **Quellen:** Grundgesetz Präambel (1949) ↔ DDR-Verfassung (1968) Art. 1.

#### `ge-k10-lb2-nachkriegs-1945` · Entnazifizierung und Neubeginn · leer
- **Lehrplan:** LB2: Strukturen der Besatzungszonen, Entnazifizierung, Speziallager, Bodenreform.
- **Kern:** 1945–1949, Vergleich der Zonen allgemein. Sachsen → `sachsen-sbz`.
- **Ergänzen:** Spruchkammern, Nürnberger Prozess, Parteienzulassung, SED-Gründung.
- **Interaktionen:** CL (West/SBZ), TL, SA, HM, MT, CE.
- **Quellen:** Stuttgarter Rede Byrnes (6.9.1946); Befreiungsgesetz (5.3.1946).
- **Statistik:** US-Zone Spruchkammer-Kategorien (PC; prüfen). Speziallager-Zahlen nur als Sachinformation.
- **Vermeiden:** Speziallager als „gerechte Strafe“ verkürzen, Gleichsetzung mit KZ.

#### `ge-k10-lb2-sachsen-sbz` · Sachsen in der SBZ · leer
- **Lehrplan:** LB2: Regionalgeschichte Sachsen in der SBZ.
- **Kern:** nur sächsische Beispiele 1945–1949/52.
- **Ergänzen:** Besatzungswechsel Leipzig, Volksentscheid 30.6.1946, Bodenreform, Demontage, Speziallager Bautzen/Mühlberg.
- **Interaktionen:** HM (Sachsen), TL, PC (Volksentscheid), SA, CE, MT.
- **Quellen:** Befehl Nr. 2 der SMAD (10.6.1945); Verfassung des Landes Sachsen (28.2.1947).
- **Statistik:** Volksentscheid Sachsen 1946: rund 77,6 % Ja (prüfen).
- **Bild:** Plakat Volksentscheid (zu suchen).

#### `ge-k10-lb2-teilung` · Teilung Deutschlands und Berlins · vorhanden (10)
- **Lehrplan:** LB2: Besatzungszonen, Berlin-Blockade (Fallanalyse).
- **Kern:** Währungsreform, Blockade, Luftbrücke, Viersektorenstadt. Gründung → `doppelstaat`, Mauer → `mauer`.
- **Abgedeckt:** Zonen, Blockade, Status, Gründung, Mauer, Flucht, Alltag (Überschneidung mit Einzelthemen).
- **Ergänzen:** Sektorenkarte, Luftkorridore, Versorgungskurve.
- **Interaktionen:** HM, TL, CD, CE, SA.
- **Quellen:** Ernst Reuter, „Völker der Welt“ (9.9.1948).
- **Statistik/Bild:** rund 2,3 Mio. t Fracht (prüfen); Sektorenkarte B40; Luftbrückenfoto B41.

#### `ge-k10-lb2-doppelstaat` · Gründung der beiden Staaten · leer
- **Lehrplan:** LB2: Gründung; Frage demokratischer Legitimation.
- **Kern:** 1948–1949: Parlamentarischer Rat, Volkskongress, Verfassungen.
- **Ergänzen:** Verfassungsorgane beider Staaten, Legitimationsvergleich.
- **Interaktionen:** CT, TL, CL, SA, MT.
- **Quellen:** Frankfurter Dokumente (1.7.1948); GG (23.5.1949) Art. 20, 67; DDR-Verfassung (7.10.1949) Art. 3, 51.
- **Bild:** Unterzeichnung GG, Bundesarchiv (zu suchen, B42).

#### `ge-k10-lb2-integration-west-ost` · West- und Ostintegration · leer
- **Lehrplan:** LB2: politisch, wirtschaftlich, militärisch; Adenauer, Ulbricht.
- **Kern:** 1949–1955/56 aus deutscher Sicht (Bündnisse allgemein → `blockbildung`).
- **Ergänzen:** Schritte parallel, Stalin-Note, Wiederbewaffnung/NVA.
- **Interaktionen:** TL, CL, HM, SA, MT.
- **Quellen:** Stalin-Note (10.3.1952); Deutschlandvertrag (26.5.1952/23.10.1954).

#### `ge-k10-lb2-zwei-staaten` · Zwei Staaten im Systemkonflikt · vorhanden (10)
- **Lehrplan:** LB2: Entwicklung in Grundzügen; Sozial- und Wirtschaftspolitik; Selbstdarstellung und Fremdwahrnehmung.
- **Kern:** Ordnungsvergleich: Marktwirtschaft/Planwirtschaft, Sozialpolitik, Rolle der Frau, „besseres Deutschland“.
- **Abgedeckt:** BRD, DDR, Ideologie, Wirtschaft, Rechte, Block, Hallstein, Wandel.
- **Ergänzen:** Statistiken, Schulbuchvergleich, 68er-Bewegung (sonst ohne Thema).
- **Interaktionen:** CT, BC, CL, SA, CD.
- **Quellen:** Erhard, „Wohlstand für alle“ (1957); Honecker, VIII. Parteitag (1971).
- **Statistik:** Frauenerwerbsquote und Wohnungsbau beider Staaten (bpb; prüfen).

#### `ge-k10-lb2-mauer` · Mauerbau und Grenze · leer
- **Lehrplan:** LB2: 13.8.1961; Maueröffnung 1989.
- **Kern:** Flucht 1949–1961, Grenzregime, Öffnung als Ereignis (Ursachen 1989 → LB3).
- **Ergänzen:** Fluchtkurve, Grenzstreifen beschriften, Berlinverlauf.
- **Interaktionen:** CD, IL (Grenzanlage), HM, TL, SA.
- **Quellen:** Ulbricht, Pressekonferenz (15.6.1961); Schabowski (9.11.1989); Kennedy (26.6.1963).
- **Statistik:** rund 2,7 Mio. Fluchten aus DDR/Ost-Berlin 1949–1961; mindestens 140 Tote an der Berliner Mauer (Stiftung Berliner Mauer/ZZF; nur Sachinformation).
- **Bild:** Mauerbau, Bundesarchiv (B43).

#### `ge-k10-lb2-deutsche-frage` · Deutsche Frage und Ostpolitik · vorhanden (10)
- **Lehrplan:** LB2: Alleinvertretung, Zwei-Staaten-Theorie, Neue Ostpolitik, Abgrenzung, UNO.
- **Kern:** Beziehungen 1955–1987.
- **Abgedeckt:** Frage, Ostpolitik, Grundlagenvertrag, Grenzen, Menschen, Kritik, KSZE, Einheit.
- **Ergänzen:** Konfrontation ↔ Verständigung auf Zeitstrahl, Karikaturen, Honecker-Besuch 1987.
- **Interaktionen:** TL, SA, CL, MT, CE.
- **Quellen:** Brandt, Regierungserklärung (28.10.1969); Grundlagenvertrag (21.12.1972); „Brief zur deutschen Einheit“ (12.8.1970).
- **Bild:** Kniefall oder Erfurt 1970, Bundesarchiv (zu suchen, B44).

(Opposition, 17. Juni, MfS, Kirchen sind Lehrplaninhalt von LB2, liegen aber im Thema `ge-k10-lbw-opposition`.)

### LB3 Politische Wandlungsprozesse in Europa (14 Ustd.)

#### `ge-k10-lb3-wandel-europa` · Überblick · vorhanden (10)
- **Lehrplan:** LB3 gesamt; aktuelle Probleme der Einigung.
- **Kern:** Zusammenhang Einigung ↔ Überwindung der Spaltung.
- **Abgedeckt:** Friedensidee, EG/EU, 1989, Transformation, Erweiterung.
- **Ergänzen:** aktuelle Probleme, Chancen für die eigene Lebenswelt.
- **Interaktionen:** TL, CL, HM, CE, MT.
- **Quellen:** Vertrag über die EU, Art. 2 und 3.

#### `ge-k10-lb3-europarat-einigung` · Motive und Institutionen · leer
- **Lehrplan:** LB3: Motive und Schritte: Europarat, EGKS, EVG, EWG, EG, EU.
- **Kern:** Integration seit 1945.
- **Ergänzen:** Beitrittsrunden auf Karte, Organe, EVG-Scheitern.
- **Interaktionen:** TL, CT (EU-Organe), HM, MT, CL.
- **Quellen:** Churchill, Zürich (19.9.1946); Schuman-Erklärung (9.5.1950); Römische Verträge (25.3.1957), Präambel.
- **Karte:** EU-Erweiterungen (B45).

#### `ge-k10-lb3-glasnost-perestroika` · Glasnost und Perestroika · leer
- **Lehrplan:** LB3: Wandel in Osteuropa.
- **Kern:** Reformen in der SU 1985–1989; Zerfall → `transformation`.
- **Ergänzen:** Begriffe, Krisenursachen, Sputnik-Verbot in der DDR 1988.
- **Interaktionen:** CE, MT, SA, TL, CL.
- **Quellen:** Gorbatschow, „Perestroika“ (1987); Hager-Interview „Tapetenwechsel“ (Stern, April 1987).
- **Bild:** Gorbatschow (B46).

#### `ge-k10-lb3-osteuropa-1989` · Umwälzungen 1989/90 · vorhanden (10)
- **Lehrplan:** LB3: KSZE, Polen, Grenzöffnung Ungarn.
- **Kern:** Ostmittel- und Südosteuropa (DDR nur als Vergleich).
- **Abgedeckt:** 1989, Polen, Gorbatschow, Souveränität, DDR, UdSSR, Gewaltarmut.
- **Ergänzen:** Länderfolge auf Karte, Runder Tisch Polen, Rumänien.
- **Interaktionen:** HM, TL, CL, SC, CE.
- **Quellen:** KSZE-Schlussakte (1.8.1975), Prinzip VII; 21 Forderungen von Danzig (August 1980).
- **Bild:** Grenzöffnung Ungarn/Paneuropäisches Picknick (zu suchen).

#### `ge-k10-lb3-einigung` · Deutsche Einheit und europäische Integration · vorhanden (10)
- **Lehrplan:** LB3: Überwindung der Teilung: Ursachen, Rahmenbedingungen, Zwei-plus-Vier, 3.10.1990.
- **Kern:** Weg 9.11.1989 – 3.10.1990 außen- und staatspolitisch; Alltag → `lbw-friedliche-revolution`.
- **Abgedeckt:** Weg, Währungsunion, Zwei-plus-Vier, Souveränität, EU, Kosten, Erinnerung.
- **Ergänzen:** Zehn-Punkte-Plan, Volkskammerwahl als Diagramm, Vertragswerk.
- **Interaktionen:** TL, PC, SA, MT, HM.
- **Quellen:** Kohl, Zehn-Punkte-Programm (28.11.1989); Zwei-plus-Vier-Vertrag (12.9.1990); Einigungsvertrag (31.8.1990).
- **Statistik:** Volkskammerwahl 18.3.1990: Allianz für Deutschland 48,0 %, SPD 21,9 %, PDS 16,4 %; Beteiligung 93,4 %.

#### `ge-k10-lb3-transformation` · Transformation nach 1989/90 · leer
- **Lehrplan:** LB3: nationale Spannungen, Zerfall der UdSSR, aktuelle Entwicklungen; Folgen der Freiheit.
- **Kern:** ab 1990 in Ost(mittel)europa und Russland; Deutschland nur als Beispiel.
- **Ergänzen:** Nachfolgestaaten, Jugoslawien, Treuhand, Weltrolle USA/Russland (LB1-Rest).
- **Interaktionen:** HM, TL, CD, CL, CE.
- **Quellen:** Erklärung von Alma-Ata (21.12.1991); Kopenhagener Kriterien (1993).
- **Statistik:** Arbeitslosenquote Ost 1991–2005 (Bundesagentur; prüfen).
- **Vermeiden:** Bilder aus den Jugoslawienkriegen mit Opfern.

### Wahlbereiche

#### `ge-k10-lbw-50er` · Alltag der 50er Jahre · vorhanden (10)
- **Lehrplan:** WB1: Idole und Ideale, Bildung, Freizeit, Medien; Vergangenheitsbewältigung.
- **Kern:** 50er in beiden Staaten.
- **Abgedeckt:** Wiederaufbau, Wohnen, Rollen, Konsum, Jugend, DDR-Aufbau, Mentalitäten.
- **Ergänzen:** Idole, Medien, Jugendweihe/FDJ, Halbstarke, NS-Aufarbeitung.
- **Interaktionen:** CL (West/Ost), BC, SA, TL, MT.
- **Quellen:** Zeitzeugeninterviews (zeitzeugen-portal.de; Rechte prüfen).
- **Statistik/Bild:** Haushaltsausstattung (zu suchen); Wohnbau Bundesarchiv (zu suchen, B47).

#### `ge-k10-lbw-70er` · Alltag der 70er Jahre · vorhanden (10)
- **Lehrplan:** WB2: Wirtschaftskrise, Terrorismus (West); Nischengesellschaft, Einheit von Wirtschafts- und Sozialpolitik (Ost).
- **Kern:** 70er.
- **Abgedeckt:** Ostpolitik, Alltag Ost/West, Konsum, Krise, Gesellschaft.
- **Ergänzen:** Ölkrise, RAF sachlich, Nischen, neue soziale Bewegungen.
- **Interaktionen:** CD (Ölpreis/Arbeitslose), CL, TL, SA, MT.
- **Quellen:** Günter Gaus zur „Nischengesellschaft“ (1983); Regierungserklärung Schmidt (17.5.1974).
- **Bild:** autofreier Sonntag 1973, Bundesarchiv (zu suchen, B48).
- **Vermeiden:** RAF-Täterperspektive, Entführungsfotos.

#### `ge-k10-lbw-friedliche-revolution` · Alltag zur Friedlichen Revolution und im geeinten Deutschland · vorhanden (10)
- **Lehrplan:** WB3: Wohlstandserfahrung, Oppositionsbewegung; Nachwirkungen; Freiheit ↔ soziale Sicherheit.
- **Kern:** Erfahrungen 1989 bis heute, Schwerpunkt Sachsen.
- **Abgedeckt:** Proteste, Montagsdemos, Bürgerbewegung, Runde Tische, Mauerfall, Einheit, Erinnerung.
- **Ergänzen:** Nachwirkungen (Arbeit, Abwanderung, Mentalitäten), Zielkonflikte.
- **Interaktionen:** SA (Transparente), CD, CL, TL, HM.
- **Quellen:** Aufruf „Aufbruch 89 – Neues Forum“ (September 1989); Aufruf der Leipziger Sechs (9.10.1989).
- **Statistik/Bild:** Leipzig 9.10.1989 rund 70 000; Montagsdemonstration, Bundesarchiv (B49).

#### `ge-k10-lbw-alltag-ddr` · Alltag in der DDR · leer
- **Lehrplan:** kein eigener Wahlbereich; LB2 Sozial-/Wirtschaftspolitik.
- **Kern:** Schule, Betrieb, Konsum, Freizeit, Anpassung; ohne 50er-/70er-Schwerpunkt, also 60er und 80er.
- **Ergänzen:** Planwirtschaft im Alltag, Wartezeiten, Jugendorganisationen, Spielräume.
- **Interaktionen:** CL, BC (Preise/Löhne), SA, IL (Plattenbauwohnung), CE, MT.
- **Quellen:** Jugendgesetz der DDR (28.1.1974); Eingaben (Bundesarchiv).
- **Statistik:** Lieferzeit Pkw „mehr als zehn Jahre“ (bpb). Bild zu suchen.

#### `ge-k10-lbw-opposition` · Opposition und Bürgerrecht · leer
- **Lehrplan:** LB2: 17. Juni 1953, Opposition, Kirchen, MfS.
- **Kern:** Repression und Widerspruch 1953–1988 (1989 → LB3/WB3).
- **Ergänzen:** 17. Juni (auch Sachsen), Biermann 1976, Schwerter zu Pflugscharen, MfS-Methoden.
- **Interaktionen:** TL, CT (SED–MfS–Staat), SA, CL, HM, CE.
- **Quellen:** Forderungen der Streikenden (16./17.6.1953); Berliner Appell (25.1.1982); DDR-Verfassung Art. 27; MfS-Richtlinie 1/76.
- **Statistik:** MfS 1989 rund 91 000 Hauptamtliche (Bundesarchiv, Stasi-Unterlagen).
- **Bild:** 17. Juni, Bundesarchiv (B50).

#### `ge-k10-lbw-erinnerung-teilung` · Erinnerung an die Teilung · leer
- **Lehrplan:** kein eigener Wahlbereich; Methodenziele Spielfilm, Dokumentation, Museum (LB2).
- **Kern:** Geschichtskultur; keine Ereigniswiederholung.
- **Ergänzen:** Zeitebenen eines Films, Perspektivität, Gedenkorte, Zeitzeuge ↔ Forschung (deckt „Spielfilme/Dokumentationen“).
- **Interaktionen:** TL (Zeitebenen), CL, ID, HM (Gedenkorte), SA, MT.
- **Quellen:** Gedenkstättenkonzeption (2008); Filme nur mit Titel/Jahr, keine Standbilder.
- **Bild:** East Side Gallery nur eingeschränkt (Werke geschützt; zu suchen: Gedenkstätte Bernauer Straße B51).

## 4. Abgleich Lehrplan ↔ Themen

### 4.1 Lehrplaninhalte ohne eigenes Thema

| Klasse/LB | Inhalt | Vorschlag (bestehende ID) |
|---|---|---|
| K8 LB2/WB2 | Exkursion, Fallstudie Kriegsalltag Sachsen, regionale Industriegeschichte | `lb2-deutschland`, `lbw-alltag` |
| K8 LB4 | gesellschaftliche Ausdrucksformen des Nationalismus (Verbände, Feste, Vereine) | `lb4-nationalismus-wk1` |
| K9 LB2 | Mentalitäten (Dolchstoßlegende, Untertanengeist, antidemokratisches Denken) | `lb2-demokratie-diktatur` |
| K9 LB2 | Identifikationsangebote für Jugendliche (Schule, HJ, BDM), Gau Sachsen | `lb2-gleichschaltung` |
| K9 LB2 | Selbstdarstellung und Propaganda, Gedenktage Weimar ↔ NS | `lb2-aufstieg-ns`, `lbw-kultur` |
| K9 LB2 | NS-Wirtschafts- und Sozialpolitik | `lb3-volksgemeinschaft` |
| K9 LB2 | Ton- und Filmdokumente (Methode) | `lb2-aufstieg-ns` (nur beschrieben, keine Medien) |
| **K9 LB3** | **Phasen des Zweiten Weltkriegs, ideologischer Vernichtungskrieg im Osten** | größte Lücke: `lb3-ns-diktatur`/`lb3-holocaust`; besser neues Thema (Entscheidung Nutzer) |
| **K9 LB3** | **Rückwirkungen: Bombenkrieg/Dresden, Kriegsgefangene, Vertreibung** | `lbw-alltag-ns`, `ge-k10-lb1-potsdam`; besser neues Thema |
| K10 LB1 | Weltrolle USA und Russlands nach 1991 | `lb1-usa-udssr`, `lb3-transformation` |
| K10 LB2 | „68er-Bewegung“ | `lb2-zwei-staaten` |
| K10 LB2 | Spielfilme und Dokumentationen | `lbw-erinnerung-teilung` |

### 4.2 Themen ohne eigenen Lehrplanpunkt

- **Wahlbereichs-IDs, die der Lehrplan nicht als Wahlbereich führt** (je Klasse gibt es offiziell nur 3): `ge-k8-lbw-alltag-industrie`, `-migration`, `-technikfolgen` (Inhalte aus LB2); `ge-k9-lbw-gedenkstaette`, `-widerstand-formen` (aus LB3), `-alltag-ns` (nur mittelbar); `ge-k10-lbw-alltag-ddr`, `-opposition` (Pflichtinhalt LB2!), `-erinnerung-teilung` (Methodenziel).
- **Überblicksthemen ohne eigenen Inhalt:** `ge-k8-lb1-einheit-freiheit`, `-lb2-industrialisierung`, `-lb4-nationalismus-wk1`, `ge-k9-lb1-nach-wk1`, `-lb2-demokratie-diktatur`, `-lb3-ns-diktatur`, `-lb4-aussenpolitik`, `ge-k10-lb1-usa-udssr`, `-lb2-ost-west`, `-lb3-wandel-europa`. Sie brauchen Vergleichs- und Ordnungsaufgaben, damit sie die Einzelthemen nicht doppeln.
- Ganz ohne Lehrplanbezug ist kein Thema.

### 4.3 Überschneidungen im Bestand (bei den `__neu`-Aufgaben nicht wiederholen)

- `lb4-ursachen-wk1` fragt schon Stellungskrieg, Opfer und Kriegsende (gehört zu `kriegsverlauf-wk1`).
- `lb2-aufstieg-ns` fragt Ermächtigung und Gleichschaltung (gehört zu `ernennung`, `gleichschaltung`).
- `ge-k10-lb2-teilung` und `-ost-west` fragen Mauer und Gründung (gehören zu `mauer`, `doppelstaat`).
- `ge-k9-lb1-nach-wk1` und `-versailles` fragen beide Reparationen, Kriegsschuld, Völkerbund.

## Aufteilung in Content-Pakete

Jedes Paket schreibt nur in eine eigene neue Datei und exportiert dort seine Generator-Map. Die Registrierung (`geschichteNeuFiles.ts`, G0b) macht eine Stelle zentral. Alle Kurz-IDs ohne `ge-k…-`.

| Paket | Datei | Themen | Anzahl |
|---|---|---|---|
| P1 | `geschichte8EinheitNeuTopics.ts` | K8 LB1 komplett | 8 |
| P2 | `geschichte8IndustrieNeuTopics.ts` | K8 LB2, LB3, `lbw-alltag-industrie`, `-migration`, `-technikfolgen` | 12 |
| P3 | `geschichte8KriegNeuTopics.ts` | K8 LB4, `lbw-kriegstechnik`, `-alltag`, `-massenmedien` | 9 |
| P4 | `geschichte9EuropaNeuTopics.ts` | K9 LB1, LB4 | 9 |
| P5 | `geschichte9WeimarNeuTopics.ts` | K9 LB2 | 9 |
| P6 | `geschichte9DiktaturNeuTopics.ts` | K9 LB3 und alle 6 `lbw` | 11 |
| P7 | `geschichte10KaltkriegNeuTopics.ts` | K10 LB1, `lb3-wandel-europa`, `lb3-europarat-einigung` | 9 |
| P8 | `geschichte10TeilungNeuTopics.ts` | K10 LB2 | 9 |
| P9 | `geschichte10WendeNeuTopics.ts` | K10 `lb3-glasnost-perestroika`, `-osteuropa-1989`, `-einigung`, `-transformation`, alle 6 `lbw` | 10 |

Summe 86 (K8 29, K9 29, K10 28).

## Bedarf je neuem Widget

Von 86 Themen nutzen den Vorschlägen nach: `timelineTask` 73, `sourceAnalysisTask` 66, `historyMapTask` 42, `constitutionTask` 15. Baureihenfolge des Plans (Zeitstrahl, Quellenwerkstatt, Karte, Verfassungsschema) passt dazu.

**Karten (`historyMapTask`)**: Grundkarten selbst als Vektor mit antippbaren Flächen erstellen; Commons-Karten dienen als Vorlage und sind fachlich zu prüfen.
1. Mitteleuropa: 1789, Deutscher Bund 1815, Zollverein, 1864–1871.
2. Europa: 1887/1914 Bündnisse, 1914–1918 Fronten, 1914↔1923, Expansion 1935–1939, Blöcke 1955, Umbruch 1989, EG/EU-Beitritte, Nachfolgestaaten 1991.
3. Deutschland: Versailler Abtretungen, Zonen und Berliner Sektoren, innerdeutsche Grenze.
4. Sachsen: Industriestandorte, Orte 1933–1945 und Gedenkstätten, SBZ-Orte.
5. Welt: Afrika 1914, Auswanderung, Stellvertreterkonflikte, Kuba-Reichweiten.

**Verfassungsschemata (`constitutionTask`)**: Reichsverfassung 1849, Reichsverfassung 1871, Weimar (mit Art. 25/48/53), vor/nach Ermächtigungsgesetz, Sowjetsystem (Partei–Staat–Räte), Terrorapparat (Organigramm), GG 1949 ↔ DDR 1949, Herrschaft SED–MfS, EU-Organe, NATO ↔ Warschauer Vertrag.

**Zeitleisten (`timelineTask`)**: brauchen Jahres- und Tagesauflösung (Julikrise 1914, Jan.–März 1933, 9.11.1989–3.10.1990), Zeiträume aufziehen (Phasen), mehrere Bänder (West/Ost, Erinnertes/Setzung/Heute).

**Quellenwerkstatt (`sourceAnalysisTask`)**: Textmarkierung (Tatsache/Wertung/Absicht) und antippbare Bildbereiche; gemeinfreie Karikaturen B12, B13 eignen sich als Pilot. Für NS-Quellen feste Einordnungszeile über der Quelle.

## 5. Bilder (Wikimedia Commons)

Geprüft am 22.12.2026: Lizenz und Urheberangabe aus den Metadaten der jeweiligen Dateiseite (Commons-API). Die Bilder selbst wurden nicht angesehen: Motiv, Auflösung und fachliche Richtigkeit (besonders Karten) vor dem Einbau an der Dateiseite prüfen. Englisch beschriftete Karten nur als Vorlage für eigene Grafiken nutzen.

| Nr. | Dateiseite | Urheber | Lizenz |
|---|---|---|---|
| B01 | https://commons.wikimedia.org/wiki/File:Deutscher_Bund.png | ziegelbrenner | CC BY 2.5 |
| B02 | https://commons.wikimedia.org/wiki/File:Zeitgen%C3%B6ssige_Lithografie_der_Nationalversammlung_in_der_Paulskirche.jpg | nach Zeichnung von Ludwig von Elliott (1848) | gemeinfrei |
| B03 | https://commons.wikimedia.org/wiki/File:Niederwalddenkmal.jpg | Leo Bogert | CC BY-SA 3.0 |
| B04 | https://commons.wikimedia.org/wiki/File:V%C3%B6lkerschlachtdenkmal_Leipzig.jpg | Ifireghost | CC BY-SA 3.0 |
| B05 | https://commons.wikimedia.org/wiki/File:A_v_Werner_-_Kaiserproklamation_am_18_Januar_1871_(3._Fassung_1885).jpg | Anton von Werner | gemeinfrei |
| B06 | https://commons.wikimedia.org/wiki/File:SteamEngine_Boulton%26Watt_1784.png | Robert Henry Thurston | gemeinfrei |
| B07 | https://commons.wikimedia.org/wiki/File:Spinning_jenny.jpg | Markus Schweiß | CC BY-SA 3.0 |
| B09 | https://commons.wikimedia.org/wiki/File:Maschinenbau-Anstalt_Borsig,_Berlin_Chausseestra%C3%9Fe,_1847,_Karl_Eduard_Biermann.jpg | Karl Eduard Biermann | gemeinfrei |
| B10 | https://commons.wikimedia.org/wiki/File:Adolph_Menzel_-_Eisenwalzwerk_-_Google_Art_Project.jpg | Adolph von Menzel | gemeinfrei |
| B12 | https://commons.wikimedia.org/wiki/File:Dropping_the_Pilot.jpg | John Tenniel / Joseph Swain | gemeinfrei |
| B13 | https://commons.wikimedia.org/wiki/File:Punch_Rhodes_Colossus.png | Edward Linley Sambourne | gemeinfrei |
| B14 | https://commons.wikimedia.org/wiki/File:Colonial_Africa_1913_map.svg | Eric Gaba (Sting) | CC BY-SA 3.0 |
| B15 | https://commons.wikimedia.org/wiki/File:Western_front_1915-16.jpg | US Military Academy West Point | gemeinfrei |
| B18 | https://commons.wikimedia.org/wiki/File:J._M._Flagg,_I_Want_You_for_U.S._Army_poster_(1917).jpg | James Montgomery Flagg | gemeinfrei |
| B19 | https://commons.wikimedia.org/wiki/File:Kitchener-Britons.jpg | Alfred Leete | gemeinfrei |
| B21 | https://commons.wikimedia.org/wiki/File:Map_Europe_1923-en.svg | Fluteflute, nach Historicair (englisch beschriftet) | CC BY-SA 2.5 |
| B22 | https://commons.wikimedia.org/wiki/File:German_losses_after_WWI.svg | 52 Pickup (englisch beschriftet) | CC BY-SA 2.5 |
| B24 | https://commons.wikimedia.org/wiki/File:Stab-in-the-back_postcard.jpg | unbekannt | gemeinfrei |
| B25 | https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-R1215-506,_Berlin,_Reichsbank,_Geldauflieferungsstelle.jpg | Bundesarchiv, Fotograf unbekannt | CC BY-SA 3.0 de |
| B27 | https://commons.wikimedia.org/wiki/File:Otto_Wels.jpg | Bain News Service | gemeinfrei |
| B34 | https://commons.wikimedia.org/wiki/File:Bauhaus-Dessau_main_building.jpg | nicht angegeben | gemeinfrei |
| B35 | https://commons.wikimedia.org/wiki/File:Cold_war_europe_military_alliances_map_en.png | nicht angegeben (englisch beschriftet) | CC BY-SA 3.0 |
| B36 | https://commons.wikimedia.org/wiki/File:Is_this_tomorrow.jpg | unbekannt | gemeinfrei |
| B37 | https://commons.wikimedia.org/wiki/File:Yalta_Conference_(Churchill,_Roosevelt,_Stalin)_(B%26W).jpg | Fotograf der US-Regierung | gemeinfrei |
| B38 | https://commons.wikimedia.org/wiki/File:Deutschland_Besatzungszonen_1945.svg | glglgl (SVG-Fassung) | CC BY-SA 3.0 |
| B39 | https://commons.wikimedia.org/wiki/File:Cuban_crisis_map_missile_range.jpg | CIA | gemeinfrei |
| B40 | https://commons.wikimedia.org/wiki/File:Occupied_Berlin.svg | Stefan-Xp | CC BY-SA 3.0 |
| B41 | https://commons.wikimedia.org/wiki/File:C-54_landing_at_Tempelhof.jpg | Henry Ries / USAF | gemeinfrei |
| B43 | https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_173-1321,_Berlin,_Mauerbau.jpg | Helmut J. Wolf / Bundesarchiv | CC BY-SA 3.0 de |
| B45 | https://commons.wikimedia.org/wiki/File:EC-EU-enlargement_animation.gif | Kolja21 | gemeinfrei |
| B46 | https://commons.wikimedia.org/wiki/File:Gorbachev_(cropped).jpg | White House Photo Office | gemeinfrei |
| B49 | https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-1990-0922-002,_Leipzig,_Montagsdemonstration.jpg | Friedrich Gahlbeck / Bundesarchiv | CC BY-SA 3.0 de |
| B50 | https://commons.wikimedia.org/wiki/File:Bundesarchiv_B_145_Bild-F005191-0040,_Berlin,_Aufstand,_sowjetischer_Panzer.jpg | Bundesarchiv, Fotograf unbekannt | CC BY-SA 3.0 de |
| B51 | https://commons.wikimedia.org/wiki/File:Gedenkst%C3%A4tte_Berliner_Mauer.jpg | Jess & Peter | CC BY 2.0 |

**Noch zu suchen (nicht geprüft):** B08, B11, B16, B17, B20, B23, B26, B28, B29, B30, B31, B32, B33, B42, B44, B47, B48 sowie alle im Text mit „zu suchen“ markierten Motive.
