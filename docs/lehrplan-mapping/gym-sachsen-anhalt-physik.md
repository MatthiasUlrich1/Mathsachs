# Mapping Gymnasium Sachsen-Anhalt · Physik

> Stand U2 (10.12.2026): Platzhalter sind per Ergänzungspool (`physik-erg:<id>`, Katalog: physik-ergaenzung-katalog.md) belegt und **gesperrt bis Freigabe** (neu/released:false, nur Prüfer/Entwickler). Mischthemen tragen die Erg-Quelle zusätzlich, sie wird bis zur Freigabe nicht eingemischt.


Stand: 2026-12-03 · Pack-Entwurf `st-gym-physik-*` (noch nicht umgesetzt). Master: Gymnasium Sachsen Physik (`physik6.ts` … `physik10.ts`, `physikK*Lb*NeuTopics.ts`, `physikJ*NeuTopics.ts`; ohne `__neu`-Kopien, Liste: `physik-master-themen.md`, 399 Master-Themen).

## 1. Quelle

- **Dokument:** Fachlehrplan Gymnasium Physik, Land Sachsen-Anhalt, Fassung **01.08.2022** (in Kraft seit 2016, Anpassung 2022; Herausgeber Ministerium für Bildung; Landesportal Sachsen-Anhalt, CC BY-SA 3.0).
- **Abgerufen von:** https://www.bildung-lsa.de/files/b45de329c361a40a2f0a7211902d5815/FLP_Physik_Gym_01082022_swd.pdf (HTTP 200, 1,19 MB; Text per pdftotext vollständig lesbar). Dieselbe Datei trägt die Bezeichnung „FLP Physik Gym 01082022 swd“; ein zweiter Link mit anderem Hash (`/files/e86c93e8…/FLP_Physik_Gym_01082022_swd.pdf`) lieferte nur eine 489-Byte-Fehlerseite. Landesportal-Einstieg: lisa.sachsen-anhalt.de → Unterricht → Lehrpläne → Gymnasium.
- **PDF lesbar: ja.** Seitenzahlen = gedruckte Seitenzahlen des PDFs (Fußzeile). „KSP“ = Kompetenzschwerpunkt. Alle Inhalte stammen aus „Grundlegende Wissensbestände“, „Verbindliche Schülerexperimente“ und den Kompetenzbeschreibungen der KSP.
- **Nicht geprüft:** „Ergänzende fachspezifische Hinweise 2025“ und das Dokument „Fachliche Orientierung Physik“ (Sekundarschule/Gemeinschaftsschule) – nicht Teil dieses Gymnasial-Mappings. Der Fachlehrplan **Astronomie** (FLP_Astronomie_01082024_LTd.pdf, lisa.sachsen-anhalt.de/…/Gym/) ist ein eigener Lehrplan; die Astronomie-Master aus Sachsen K10 (Sonnensystem, HRD …) gehören dorthin und sind hier ungenutzt.
- **Lehrplanstruktur:** Jg 6 (Einzeljahrgang), **Jg 7/8 (Doppeljahrgang, keine Aufteilung auf Einzeljahre)**, Jg 9, Jg 10 (Einführungsphase), Jg 11/12 (Qualifikationsphase) mit **grundlegendem (gA)** und **erhöhtem Anforderungsniveau (eA)**; ferner zweistündiges Wahlpflichtfach (S. 97–106, 5 KSP: „Das Feldkonzept …“, „Körper in statischen Feldern“, „Veränderliche elektromagnetische Felder“, „Schwingungen“, „Wellen“, „Quantenobjekte“, „Atomvorstellungen“) – **nicht** im Pack-Entwurf (Inhalte wiederholen gA-KSP; kein eigener Master). Das dreistündige Wahlpflichtfach entspricht gA (Fußnote S. 22).
- **Zeitrichtwerte:** Der Lehrplan gibt **keine Zeitrichtwerte (Ustd.) je KSP** an (Suche nach „Stunden/Zeitrichtwert“ ergebnislos). Im Outline ist daher `ustd: null`.
- **Kein Lehrplan-Fach „Physik 5“:** Physik beginnt in Sachsen-Anhalt in Jg 6.

## 2. Ergebnis in Zahlen

| Grade (Pack) | Bereiche | Themen | gemappt | Platzhalter |
|---|---|---|---|---|
| `st-physik-klasse-6` Klasse 6 (Schuljahrgang 6) | 5 | 33 | 27 | 6 |
| `st-physik-klasse-7-8` Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) | 6 | 46 | 40 | 6 |
| `st-physik-klasse-9` Klasse 9 (Schuljahrgang 9) | 2 | 24 | 21 | 3 |
| `st-physik-klasse-10` Klasse 10 (Schuljahrgang 10, Einführungsphase) | 5 | 30 | 25 | 5 |
| `st-physik-qp-ga` Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) | 9 | 46 | 36 | 10 |
| `st-physik-qp-ea` Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) | 13 | 68 | 53 | 15 |
| **gesamt** | 40 | **247** | **202** | **45** |

- Master-Themen gesamt: 399; genutzt: **367**; ungenutzt: **32**.
- Jeder Master wird höchstens einmal verwendet (per Skript geprüft), Ausnahmen mit `allowRepeat` und Lehrplanzitat: **2** (siehe Abschnitt 6).

Regeln der Zuordnung: Struktur = Lehrplan (KSP als Bereiche, Themen aus den Wissensbeständen); Master nach Inhalt (Titel/Schlagwörter, nicht gegen Aufgabentexte verifiziert); ein Master höchstens einmal im Pack; Master aus anderer Sachsen-Klasse ausdrücklich erlaubt (ST legt Inhalte anders: Energie/Newton/Würfe in Sachsen in GK/K10, in ST in Jg 7–9; Thermodynamik in Sachsen LK 12, in ST Jg 7/8). gA nutzt vorrangig GK-Master, eA vorrangig LK-Master, dazwischen Sek-I-Master, wo kein Oberstufen-Master passt (jeweils im Begründungstext vermerkt, „Niveau prüfen“).

### Grade-IDs (Abweichungen vom Vorschlag)

| Vorschlag | Verwendet | Grund |
|---|---|---|
| `st-physik-klasse-7`, `-klasse-8` | `st-physik-klasse-7-8` | Lehrplan führt Jg 7/8 als **einen** Doppeljahrgang ohne Einzeljahr-Zuordnung (S. 33–42). Wunsch nach Trennung: Folgeplan, KSP-Reihenfolge je Jahr wäre frei erfunden. |
| `st-physik-ef` | `st-physik-klasse-10` | Jg 10 **ist** die Einführungsphase (Lehrplan 3.5 „Schuljahrgang 10 (Einführungsphase)“), Struktur wie Sek I (Jahrgangs-KSP). |
| `st-physik-qp-ga`, `-qp-ea` | unverändert | Lehrplan 3.6.1 / 3.6.2 (je 11/12 gemeinsam, keine Trennung 11 vs. 12). |

## 3. Mapping je Grade

Spalte „Master-Quellen“: `gradeId:topicId` des Gym-Sachsen-Masters. Fettgedruckte Zeilen = Lehrplan-KSP (Bereich). Leere Quelle = Platzhalter (Abschnitt 4).

### Klasse 6 (Schuljahrgang 6) – `st-physik-klasse-6` (Lehrplan 3.2)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplanquelle |
|---|---|---|---|---|
| **Die Naturwissenschaft Physik** (`st-ph-k6-naturwiss`) | | | | 3.2 KSP „Die Naturwissenschaft Physik“, S. 25 |
| `st-ph-k6-naturwiss-teilgebiete` | Teilgebiete der Physik | `physik-erg:ph-erg-wahl-einblick-physik-teilgebiete` (gesperrt bis Freigabe) | Lücke: Zuordnung von Alltagsphänomenen zu Teilgebieten; kein Master. Wissensbestand „Teilgebiete der Physik“. | 3.2 KSP „Die Naturwissenschaft Physik“, S. 25 |
| `st-ph-k6-naturwiss-groessen` | Physikalische Größen und Einheiten | `physik-klasse-6:ph-k6-lb2-masse` | Master „Masse“ (Einheit, Gramm, Kilogramm) deckt die Größe Masse; Länge/Zeit/Messgeräte nur teilweise (Sachkompetenz „Formelzeichen, Einheiten, Messgeräte“). | 3.2 KSP „Die Naturwissenschaft Physik“, S. 25 |
| `st-ph-k6-naturwiss-beobachten-vermuten` | Beobachten, Vermutungen und Hypothesen | `physik-klasse-8:ph-k8-lb4-frage` | Master „Forschungsfrage und Hypothese“ (K8) für Erkenntnisgewinnung „Vermutungen aufstellen und experimentell überprüfen“; Niveau vereinfachen. | 3.2 KSP „Die Naturwissenschaft Physik“, S. 25 |
| `st-ph-k6-naturwiss-variablenkontrolle` | Variablenkontrolle bei einfachen Experimenten | `physik-klasse-8:ph-k8-lb4-variablen` | Lehrplan nennt explizit „Notwendigkeit der Variablenkontrolle“ (Pendel, Masse-Volumen-Proportionalität). | 3.2 KSP „Die Naturwissenschaft Physik“, S. 25 |
| `st-ph-k6-naturwiss-messen-laenge-zeit` | Messen von Längen und Zeiten | `physik-erg:ph-erg-wahl-messen-laengen-zeiten` (gesperrt bis Freigabe) | Lücke: verbindliches Schülerexperiment „Bestimmung von Längen und Zeiten“, Messgeräte auswählen, Plausibilität; kein Master. | 3.2 KSP „Die Naturwissenschaft Physik“, S. 25 |
| **Strahlenoptik** (`st-ph-k6-strahlenoptik`) | | | | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| `st-ph-k6-strahlenoptik-lichtquellen` | Lichtquellen und Lichtausbreitung (Modell Lichtstrahl) | `physik-klasse-6:ph-k6-lb1-lichtquellen`<br>`physik-klasse-6:ph-k6-lb1-ausbreitung`<br>`physik-klasse-6:ph-k6-lb1-lichtstrahl`<br>`physik-klasse-6:ph-k6-lb1-lichtverschmutzung` | Wissensbestand „Modell Lichtstrahl, Lichtausbreitung; natürliche und künstliche Lichtquellen, beleuchtete Körper“; Lichtverschmutzung deckt künstliche Lichtquellen/Beleuchtung (Bewertungskompetenz Verkehrssicherheit/Beleuchtung). | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| `st-ph-k6-strahlenoptik-absorption` | Absorption und lichtdurchlässige Körper | `physik-klasse-6:ph-k6-lb1-lichtdurchlaessigkeit` | Wissensbestand „Absorption“; Master zu durchlässig/undurchlässig als nächster Treffer. | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| `st-ph-k6-strahlenoptik-schatten` | Schatten, Kern- und Halbschatten, Finsternisse | `physik-klasse-6:ph-k6-lb1-schatten`<br>`physik-klasse-6:ph-k6-lb1-kernschatten`<br>`physik-klasse-6:ph-k6-lb1-lampenposition`<br>`physik-klasse-6:ph-k6-lb1-sonne-mond-erde` | Wissensbestand „Schatten: Kernschatten, Halbschatten, Sonnen- und Mondfinsternis“. | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| `st-ph-k6-strahlenoptik-reflexion` | Reflexion und Reflexionsgesetz am ebenen Spiegel | `physik-klasse-6:ph-k6-lb1-spiegel`<br>`physik-klasse-6:ph-k6-lb1-winkelspiegel` | Verbindliches Experiment „Reflexionsgesetz“; Winkelspiegel/Periskop als Anwendung ebener Spiegel. | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| `st-ph-k6-strahlenoptik-hohlspiegel-diffus` | Hohlspiegel und diffuse Reflexion | `physik-erg:ph-erg-optik-hohlspiegel-diffuse-reflexion` (gesperrt bis Freigabe) | Lücke: Wissensbestand „Reflexion … Hohlspiegel, diffuse Reflexion“; kein Master. | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| `st-ph-k6-strahlenoptik-brechung` | Brechung und Brechungsgesetz (qualitativ), Totalreflexion qualitativ | `physik-klasse-6:ph-k6-lb1-brechung` | Sachkompetenz „Brechung und Totalreflexion an ebenen Grenzflächen qualitativ“. Totalreflexion-Teil nur über Master-Kontext (Master K10 lb3-totalreflexion ist quantitativ, in Jg 10 genutzt). | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| `st-ph-k6-strahlenoptik-sammellinse` | Sammellinsen: Brennpunkt, Brennweite, Bildkonstruktion | `physik-klasse-6:ph-k6-lb1-sammellinse` | Wissensbestand „Sammellinsen: Brennpunkt, Brennweite, Bildkonstruktion mit charakteristischen Strahlen, reelle und virtuelle Bilder“. | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| `st-ph-k6-strahlenoptik-weiten-bestimmen` | Experiment: Brenn-, Bild- und Gegenstandsweite bestimmen | `physik-jgs-12-gk:ph-j12gk-lb2-brennweite` + `physik-erg:ph-erg-optik-weiten-bestimmen-experiment` (gesperrt bis Freigabe, nicht eingemischt) | Verbindliches Experiment „Bestimmung von Brenn-, Bild- und Gegenstandsweite“; Master „Brennweite bestimmen“ (GK 12, Niveau runtersetzen). | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| `st-ph-k6-strahlenoptik-kamera` | Lochkamera, Fotoapparat und Bilder im Vergleich | `physik-klasse-6:ph-k6-lbw-lochkamera`<br>`physik-klasse-6:ph-k6-lb1-optische-geraete`<br>`physik-klasse-6:ph-k6-lb1-digitalbild`<br>`physik-klasse-6:ph-k6-lbw-sehen` | Wissensbestand „Lochkamera und Fotoapparat“; Kommunikationskompetenz „Bilder von Spiegeln, Sammellinsen sowie Lochkameras vergleichen“. | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| `st-ph-k6-strahlenoptik-messwerte-auswerten` | Messergebnisse in Tabellen und Diagrammen auswerten (Je-desto) | `physik-klasse-8:ph-k8-lb4-messreihe` | Sachkompetenz „Messergebnisse nach Anleitung in Tabellen und Diagrammen darstellen und als Je-desto-Beziehung auswerten“. | 3.2 KSP „Strahlenoptik“, S. 26–27 |
| **Eigenschaften und Bewegung von Körpern und Teilchen** (`st-ph-k6-koerper`) | | | | 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29 |
| `st-ph-k6-koerper-stoffe` | Reinstoffe, Stoffgemische und Stoffeigenschaften | `physik-erg:ph-erg-mech-stoffe-stoffeigenschaften` (gesperrt bis Freigabe) | Lücke: „Reinstoffe und Stoffgemische unterscheiden; typische Stoffeigenschaften“; kein Master. | 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29 |
| `st-ph-k6-koerper-teilchenmodell` | Aggregatzustände und Teilchenmodell | `physik-klasse-6:ph-k6-lb2-teilchenmodell`<br>`physik-klasse-6:ph-k6-lb3-aggregate` | Wissensbestand „Aggregatzustände und Teilchenmodell“. | 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29 |
| `st-ph-k6-koerper-brown` | Brown’sche Bewegung und Diffusion | `physik-klasse-6:ph-k6-lb2-diffusion` | Erkenntnisgewinnung „Brown’sche Bewegung als Folge der Stöße der Moleküle deuten“. | 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29 |
| `st-ph-k6-koerper-volumen-masse` | Volumen und Masse von Körpern | `physik-klasse-6:ph-k6-lb2-volumen` | Wissensbestand „Volumen, Masse und Dichte von Körpern“ (Volumenteil; Masse in Größen-Thema). | 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29 |
| `st-ph-k6-koerper-dichte` | Dichte berechnen und vergleichen | `physik-klasse-6:ph-k6-lb2-dichte`<br>`physik-klasse-6:ph-k6-lb2-dichtestoffe` | Sachkompetenz „Dichten fester und flüssiger Körper aus Massen und Volumina berechnen“; verbindliches Experiment Dichte. | 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29 |
| `st-ph-k6-koerper-bewegungsarten` | Bewegung als Ortsveränderung, Bewegungsarten | `physik-klasse-6:ph-k6-lb2-bewegungsarten` | Wissensbestand „Bewegung als Ortsveränderung; Bewegungsarten und -formen im Überblick“. | 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29 |
| `st-ph-k6-koerper-geschwindigkeit` | Weg, Zeit, Geschwindigkeit und Einheiten | `physik-klasse-6:ph-k6-lb2-geschwindigkeit`<br>`physik-klasse-6:ph-k6-lb2-einheiten` | Sachkompetenz „Geschwindigkeiten bei gleichförmigen Bewegungen berechnen; Einheiten umrechnen“. | 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29 |
| `st-ph-k6-koerper-durchschnitt` | Durchschnitts- und Momentangeschwindigkeit, ungleichförmige Bewegung | `physik-erg:ph-erg-mech-durchschnitt-momentan-gym` (gesperrt bis Freigabe) | Lücke: „Durchschnittsgeschwindigkeiten bei ungleichförmigen Bewegungen berechnen“; kein Master (K9 lb3-gleichfoermig in Jg 9 genutzt). | 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29 |
| `st-ph-k6-koerper-wegzeit` | Weg-Zeit-Diagramme | `physik-klasse-6:ph-k6-lb2-wegzeit` | Kommunikationskompetenz „s(t)-Diagramme anlegen, Wege und Zeiten ablesen, Geschwindigkeiten vergleichen“. | 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29 |
| **Temperatur und Wärme** (`st-ph-k6-temperatur`) | | | | 3.2 KSP „Temperatur und Wärme“, S. 30–31 |
| `st-ph-k6-temperatur-thermometer` | Temperatur, Thermometer und Temperaturskalen | `physik-klasse-6:ph-k6-lb3-thermometer`<br>`physik-klasse-6:ph-k6-lb3-kelvin`<br>`physik-klasse-6:ph-k6-lb3-teilchenbewegung` | Wissensbestand „Temperatur, Thermometer (Skalen nach Celsius, Kelvin, Fahrenheit)“; Zusammenhang Teilchenbewegung–Temperatur. | 3.2 KSP „Temperatur und Wärme“, S. 30–31 |
| `st-ph-k6-temperatur-waermeuebertragung` | Wärmequellen und Wärmeübertragung (Leitung, Strömung, Strahlung) | `physik-klasse-8:ph-k8-lb2-leitung`<br>`physik-klasse-6:ph-k6-lbw-daemmung` | Wissensbestand „Wärmeübertragung: Leitung, Strömung, Strahlung“; Wärmedämmung als Anwendungsbeispiel. | 3.2 KSP „Temperatur und Wärme“, S. 30–31 |
| `st-ph-k6-temperatur-ausdehnung` | Längen- und Volumenänderung bei Temperaturänderung | `physik-klasse-6:ph-k6-lb3-ausdehnung` | Wissensbestand „Längen- und Volumenänderung“. | 3.2 KSP „Temperatur und Wärme“, S. 30–31 |
| `st-ph-k6-temperatur-aggregatzustandsaenderung` | Aggregatzustandsänderungen | `physik-klasse-6:ph-k6-lb3-schmelzen` | Wissensbestand „Aggregatzustandsänderung“. | 3.2 KSP „Temperatur und Wärme“, S. 30–31 |
| `st-ph-k6-temperatur-anomalie` | Anomalie des Wassers | `physik-klasse-6:ph-k6-lb3-anomalie` | Bewertungskompetenz „Bedeutung der Anomalie des Wassers erläutern“. | 3.2 KSP „Temperatur und Wärme“, S. 30–31 |
| `st-ph-k6-temperatur-temperaturverlauf` | Zeitliche Temperaturverläufe erfassen | `physik-klasse-6:ph-k6-lb3-messreihe` | Kommunikationskompetenz „zeitliche Temperaturverläufe auch digital erfassen und darstellen“. | 3.2 KSP „Temperatur und Wärme“, S. 30–31 |
| **Magnetismus** (`st-ph-k6-magnetismus`) | | | | 3.2 KSP „Magnetismus“, S. 32 |
| `st-ph-k6-magnetismus-dauermagnet` | Dauermagnet, magnetische Stoffe, Pole | `physik-klasse-7:ph-k7-lb1-magnet` | Wissensbestand „magnetische und magnetisierbare Stoffe; Dauermagnet; Nord- und Südpol“; Experiment Kraftwirkungen von Dauermagneten. | 3.2 KSP „Magnetismus“, S. 32 |
| `st-ph-k6-magnetismus-magnetfeld` | Magnetfeld und Feldlinienmodell | `physik-klasse-7:ph-k7-lb1-feldlinien` | Wissensbestand „Magnetfeld, Modell Feldlinien“. Master deckt auch elektrische Feldlinien (dort allowRepeat in Jg 7/8). | 3.2 KSP „Magnetismus“, S. 32 |
| `st-ph-k6-magnetismus-erdmagnetfeld` | Magnetfeld der Erde und Kompass | `physik-erg:ph-erg-elek-erdmagnetfeld-kompass` (gesperrt bis Freigabe) | Lücke: „Magnetfeld der Erde, Kompass“; kein Master. | 3.2 KSP „Magnetismus“, S. 32 |

### Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) – `st-physik-klasse-7-8` (Lehrplan 3.3)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplanquelle |
|---|---|---|---|---|
| **Kräfte und ihre Wirkungen** (`st-ph-k78-kraefte`) | | | | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| `st-ph-k78-kraefte-kraft` | Kraft als vektorielle Größe, Kraftpfeile | `physik-klasse-7:ph-k7-lb1-kraftbegriff` | Wissensbestand „Kraft als vektorielle Größe“; Kraftpfeile (Betrag, Richtung). | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| `st-ph-k78-kraefte-wechselwirkung` | Wechselwirkungen von Körpern und ihre Folgen | `physik-erg:ph-erg-mech-wechselwirkung-folgen` (gesperrt bis Freigabe) | Lücke: „Wechselwirkungen von Körpern und ihre Folgen“; kein Master auf Niveau 7/8. | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| `st-ph-k78-kraefte-gewichtskraft` | Gewichtskraft, Ortsfaktor und Masse | `physik-klasse-7:ph-k7-lb1-gewichtskraft` | Sachkompetenz „Gewichtskraft berechnen; Ortsabhängigkeit, Unterschied zur Masse“. | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| `st-ph-k78-kraefte-kraefte-addieren` | Kräfte addieren und subtrahieren | `physik-klasse-7:ph-k7-lb1-kraefte` | Sachkompetenz „Kräfte mittels Pfeildarstellung addieren und subtrahieren“. | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| `st-ph-k78-kraefte-hooke` | Kraftmessung und Hooke’sches Gesetz | `physik-klasse-7:ph-k7-lb1-feder` | Verbindliches Experiment „Hooke’sches Gesetz“; Kommunikationskompetenz „Prinzip einer Kraftmessung“. | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| `st-ph-k78-kraefte-hebel` | Hebel und Hebelgesetz | `physik-klasse-7:ph-k7-lb1-hebel`<br>`physik-klasse-7:ph-k7-lbw-hebel` | Sachkompetenz „Hebelgesetz auf einseitige und zweiseitige Hebel anwenden“. | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| `st-ph-k78-kraefte-kraftumformend` | Goldene Regel und kraftumformende Einrichtungen | `physik-klasse-7:ph-k7-lbw-kraftwandler`<br>`physik-klasse-7:ph-k7-lbw-flasche` | Wissensbestand „Goldene Regel der Mechanik; einfache kraftumformende Einrichtungen“. | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| `st-ph-k78-kraefte-arbeit` | Mechanische Arbeit W = F·s | `physik-erg:ph-erg-energie-arbeit-gym78` (gesperrt bis Freigabe) | Lücke: „mechanische Arbeit für F∥s und F = konst“ berechnen; kein Master auf Niveau 7/8. | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| `st-ph-k78-kraefte-energie` | Mechanische Energie und Energieerhaltungssatz der Mechanik | `physik-klasse-7:ph-k7-lb3-energieformen`<br>`physik-klasse-7:ph-k7-lb3-energie`<br>`physik-klasse-7:ph-k7-lb3-umwandlung` | Sachkompetenz „Energieerhaltungssatz der Mechanik in abgeschlossenen Systemen formulieren“. | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| `st-ph-k78-kraefte-wirkungsgrad` | Wirkungsgrad einer Anlage | `physik-klasse-7:ph-k7-lb3-wirkungsgrad` | Sachkompetenz „Wirkungsgrad als Quotient aus nutzbarer und aufgewandter Arbeit“. | 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34 |
| **Elektrischer Strom und seine Wirkungen** (`st-ph-k78-strom`) | | | | 3.3 KSP „Elektrischer Strom und seine Wirkungen“, S. 35–36 |
| `st-ph-k78-strom-elektrostatik` | Statische Elektrizität: Ladung, Ladungstrennung, Entladung | `physik-klasse-7:ph-k7-lb1-elektrostatik` | Wissensbestand „Ladung, Ladungstrennung; anziehende und abstoßende Wirkung“; Blitze als Entladeströme. | 3.3 KSP „Elektrischer Strom und seine Wirkungen“, S. 35–36 |
| `st-ph-k78-strom-efeld` | Elektrisches Feld, Feldlinien, Plattenkondensator-Feld | `physik-klasse-7:ph-k7-lb1-feldlinien` | allowRepeat: Master „Feldlinienbilder magnetisch und elektrisch“ ist in Jg 6 (Magnetfeld) genutzt. Lehrplan S. 35: „das elektrische und das magnetische Feld vergleichen“. | 3.3 KSP „Elektrischer Strom und seine Wirkungen“, S. 35–36 |
| `st-ph-k78-strom-stromkreis` | Einfacher Stromkreis, Leiter und Nichtleiter, Schaltsymbole | `physik-klasse-6:ph-k6-lb4-stromkreis`<br>`physik-klasse-6:ph-k6-lb4-leiter`<br>`physik-klasse-6:ph-k6-lb4-symbole` | Wissensbestand „einfacher Stromkreis: Aufbau“, Teile des Stromkreises fachsprachlich beschreiben. | 3.3 KSP „Elektrischer Strom und seine Wirkungen“, S. 35–36 |
| `st-ph-k78-strom-stromwirkungen` | Wirkungen des elektrischen Stromes (Wärme, Licht, Magnetismus) | `physik-erg:ph-erg-elek-stromwirkungen-oersted` (gesperrt bis Freigabe) | Lücke: „Wirkungen des Stromes (Wärme-, Licht-, magnetische Wirkung/Oersted-Versuch)“; kein Master. | 3.3 KSP „Elektrischer Strom und seine Wirkungen“, S. 35–36 |
| `st-ph-k78-strom-sicherheit` | Sicherheit im Umgang mit elektrischen Geräten, Kurzschluss | `physik-klasse-6:ph-k6-lb4-gefahren` | Bewertungskompetenz „Verhaltensweisen und Sicherheitsmaßnahmen beim Umgang mit elektrischen Geräten“. | 3.3 KSP „Elektrischer Strom und seine Wirkungen“, S. 35–36 |
| `st-ph-k78-strom-stromstaerke` | Stromstärke und ihre Messung | `physik-klasse-7:ph-k7-lb2-stromstaerke`<br>`physik-klasse-7:ph-k7-lb2-messen` | Verbindliches Experiment „Stromstärke- und Spannungsmessungen“. | 3.3 KSP „Elektrischer Strom und seine Wirkungen“, S. 35–36 |
| `st-ph-k78-strom-spannung` | Spannung als Antrieb des Stromflusses, Spannungsquellen | `physik-klasse-7:ph-k7-lb2-spannung`<br>`physik-klasse-7:ph-k7-lb2-strom` | Sachkompetenz „elektrische Spannung als Antrieb des Stromflusses erkennen“. | 3.3 KSP „Elektrischer Strom und seine Wirkungen“, S. 35–36 |
| **Wärme und Aggregatzustände** (`st-ph-k78-waerme`) | | | | 3.3 KSP „Wärme und Aggregatzustände“, S. 37–38 |
| `st-ph-k78-waerme-waerme-energie` | Wärme, Wärmeenergie und Energieerhaltung | `physik-klasse-8:ph-k8-lb2-waerme`<br>`physik-klasse-8:ph-k8-lb2-thermisch` | Wissensbestand „Wärme und Wärmeenergie, Energieerhaltungssatz; thermodynamisches System“. | 3.3 KSP „Wärme und Aggregatzustände“, S. 37–38 |
| `st-ph-k78-waerme-waermekapazitaet` | Spezifische Wärmekapazität und Grundgleichung der Wärmelehre | `physik-klasse-8:ph-k8-lb2-spezwaerme` | Wissensbestand „spezifische Wärmekapazität; Grundgleichung der Wärmelehre“. | 3.3 KSP „Wärme und Aggregatzustände“, S. 37–38 |
| `st-ph-k78-waerme-mischung` | Wärmeaustausch und Mischungsexperiment | `physik-klasse-8:ph-k8-lb2-mischen` | Verbindliches Experiment „Mischungsexperiment“; Bilanzen für Wärmeaustausch. | 3.3 KSP „Wärme und Aggregatzustände“, S. 37–38 |
| `st-ph-k78-waerme-aggregatzustandsaenderungen` | Aggregatzustandsänderungen mit Wärmezu- und -abfuhr | `physik-erg:ph-erg-waerme-aggregatzustandsaenderungen` (gesperrt bis Freigabe) | Lücke: Lehrplan „ohne spezifische Größen“, Beispiele Natur/Technik (Nebel, Hagel). Kandidat k8:lb2-umwandlungswaerme rechnet mit spezifischer Umwandlungswärme (über Lehrplan) und wird bewusst nicht gemappt. | 3.3 KSP „Wärme und Aggregatzustände“, S. 37–38 |
| `st-ph-k78-waerme-sonnenkollektor-treibhaus` | Sonnenkollektor und Treibhaus (Wärmeübertragung) | `physik-klasse-8:ph-k8-lb2-klima` | Kommunikationskompetenz „Aufbau und Wirkungsweise eines Sonnenkollektors und eines Treibhauses beschreiben“. | 3.3 KSP „Wärme und Aggregatzustände“, S. 37–38 |
| `st-ph-k78-waerme-messabweichungen` | Zufällige und systematische Messabweichungen | `physik-klasse-8:ph-k8-lb4-fehler` | Erkenntnisgewinnung „zufällige und systematische Messabweichungen und Ursachen erkennen“. | 3.3 KSP „Wärme und Aggregatzustände“, S. 37–38 |
| **Druck und Auftrieb** (`st-ph-k78-druck`) | | | | 3.3 KSP „Druck und Auftrieb“, S. 39 |
| `st-ph-k78-druck-druck` | Druck und Auflagedruck (p = F/A) | `physik-klasse-8:ph-k8-lb1-druck` | Sachkompetenz „konkrete Druckwerte berechnen und gebräuchliche Einheiten angeben“. | 3.3 KSP „Druck und Auftrieb“, S. 39 |
| `st-ph-k78-druck-druck-fluessigkeiten-gase` | Druck in Flüssigkeiten und Gasen, Schweredruck | `physik-klasse-8:ph-k8-lb1-schweredruck`<br>`physik-klasse-8:ph-k8-lb1-hydraulik`<br>`physik-klasse-8:ph-k8-lb1-luftdruck`<br>`physik-klasse-8:ph-k8-lb1-gasdruck`<br>`physik-klasse-8:ph-k8-lb1-fluide` | Sachkompetenz „Druck in Gewässern und in der Luft als Schweredruck deuten; allseitige Ausbreitung des Druckes“. | 3.3 KSP „Druck und Auftrieb“, S. 39 |
| `st-ph-k78-druck-auftrieb` | Statischer Auftrieb und Archimedisches Gesetz | `physik-klasse-8:ph-k8-lb1-auftrieb` | Wissensbestand „statischer Auftrieb in Flüssigkeiten und Gasen (Archimedisches Gesetz)“. | 3.3 KSP „Druck und Auftrieb“, S. 39 |
| `st-ph-k78-druck-schwimmen` | Sinken, Schweben, Steigen und Schwimmen | `physik-klasse-8:ph-k8-lb1-schwimmen` | Verbindliches Experiment „schwimmende, schwebende und sinkende Körper“. | 3.3 KSP „Druck und Auftrieb“, S. 39 |
| `st-ph-k78-druck-ballon` | Aufsteigen eines Ballons (Gesamtdichte) | `physik-klasse-8:ph-k8-lbw-ballon`<br>`physik-klasse-8:ph-k8-lbw-ballondichte` | Sachkompetenz „Aufsteigen eines Ballons mithilfe der Gesamtdichte erklären“. | 3.3 KSP „Druck und Auftrieb“, S. 39 |
| `st-ph-k78-druck-dynamischer-auftrieb` | Dynamischer Auftrieb (Tragflächen, Windkraftanlagen) | `physik-klasse-7:ph-k7-lbw-fliegen`<br>`physik-klasse-7:ph-k7-lbw-auftrieb-dyn` | Wissensbestand „dynamischer Auftrieb“; Kräfte an Tragflächen und Flügeln. | 3.3 KSP „Druck und Auftrieb“, S. 39 |
| **Verhalten von Gasen und technische Anwendungen** (`st-ph-k78-gase`) | | | | 3.3 KSP „Verhalten von Gasen und technische Anwendungen“, S. 40 |
| `st-ph-k78-gase-vielteilchen-gas` | Vielteilchensystem Gas, Druck aus dem Teilchenmodell | `physik-jgs-12-lk:ph-j12lk-lbw-gas`<br>`physik-jgs-12-lk:ph-j12lk-lbw-druck` + `physik-erg:ph-erg-waerme-gase-teilchenmodell-druck` (gesperrt bis Freigabe, nicht eingemischt) | Sachkompetenz „Vielteilchensystem auf Gase übertragen“. Master LK 12: Niveau auf qualitativ reduzieren. | 3.3 KSP „Verhalten von Gasen und technische Anwendungen“, S. 40 |
| `st-ph-k78-gase-zustandsaenderungen` | Zustandsgrößen und Zustandsänderungen (p, V, T) | `physik-jgs-12-lk:ph-j12lk-lb7-gas`<br>`physik-jgs-12-lk:ph-j12lk-lb7-prozess`<br>`physik-jgs-12-lk:ph-j12lk-lb7-thermo` + `physik-erg:ph-erg-waerme-gase-zustandsaenderungen` (gesperrt bis Freigabe, nicht eingemischt) | Wissensbestand „Zustandsgrößen p, V, T, innere Energie; Zustandsänderungen bei p/V/T = konstant“. Master LK 12: Niveau prüfen (Lehrplan 7/8: qualitativ + Simulationen). | 3.3 KSP „Verhalten von Gasen und technische Anwendungen“, S. 40 |
| `st-ph-k78-gase-hauptsatz` | Volumenarbeit und 1. Hauptsatz der Thermodynamik | `physik-jgs-12-lk:ph-j12lk-lb7-hs1` + `physik-erg:ph-erg-waerme-volumenarbeit-hauptsatz` (gesperrt bis Freigabe, nicht eingemischt) | Wissensbestand „Volumenarbeit; 1. Hauptsatz der Thermodynamik“. Master LK 12: Niveau prüfen. | 3.3 KSP „Verhalten von Gasen und technische Anwendungen“, S. 40 |
| `st-ph-k78-gase-verbrennungsmotor` | Verbrennungsmotor (Otto-/Dieselmotor) | `physik-jgs-12-lk:ph-j12lk-lb7-wirkungsgrad` + `physik-erg:ph-erg-waerme-verbrennungsmotor-gym` (gesperrt bis Freigabe, nicht eingemischt) | Technische Anwendung „Otto- oder Dieselmotor“; Master „Wirkungsgrad thermischer Maschinen“ (LK 12), Niveau prüfen. | 3.3 KSP „Verhalten von Gasen und technische Anwendungen“, S. 40 |
| `st-ph-k78-gase-kuehlschrank` | Kühlschrank und Wärmepumpe | `physik-klasse-8:ph-k8-lbw-kuehlschrank`<br>`physik-klasse-8:ph-k8-lbw-kaeltemaschine` | Technische Anwendung „Kühlschrank oder Wärmepumpe“. | 3.3 KSP „Verhalten von Gasen und technische Anwendungen“, S. 40 |
| **Stromkreise und Elektromagnetismus** (`st-ph-k78-stromkreise`) | | | | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-widerstand` | Elektrischer Widerstand (Teilchenmodell, R = U/I) | `physik-klasse-8:ph-k8-lb3-widerstand`<br>`physik-klasse-6:ph-k6-lb4-widerstand` | Sachkompetenz „Widerstand mithilfe des Teilchenmodells beschreiben; aus Spannung und Stromstärke berechnen“. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-ohm` | Ohm’sches Gesetz | `physik-klasse-7:ph-k7-lb2-ohm`<br>`physik-klasse-8:ph-k8-lb3-ohmgesetz` | Wissensbestand „Ohm’sches Gesetz: U ~ I bei konstanter Temperatur“. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-kennlinie` | Kennlinie eines Bauelementes | `physik-klasse-8:ph-k8-lb3-kennlinie`<br>`physik-klasse-8:ph-k8-lb3-bauelemente`<br>`physik-klasse-8:ph-k8-lb3-ntc-ptc` | Verbindliches Experiment „Kennlinie eines Bauelementes“. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-widerstandsgesetz` | Widerstandsgesetz (Abhängigkeiten des Leiterwiderstandes) | `physik-klasse-8:ph-k8-lb3-widerstandgesetz` | Wissensbestand „Widerstandsgesetz“. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-reihenschaltung` | Reihenschaltung von Widerständen | `physik-klasse-7:ph-k7-lb2-reihe`<br>`physik-klasse-8:ph-k8-lb3-reihenschaltung` | Verbindliches Experiment „Spannungen, Stromstärken, Widerstände in Reihen- und Parallelschaltungen“. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-parallelschaltung` | Parallelschaltung von Widerständen | `physik-klasse-7:ph-k7-lb2-parallel`<br>`physik-klasse-8:ph-k8-lb3-parallelschaltung` | wie Reihenschaltung. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-schaltungen` | Anwendungen von Reihen- und Parallelschaltung | `physik-klasse-6:ph-k6-lb4-reiheparallel`<br>`physik-klasse-6:ph-k6-lb4-und-oder`<br>`physik-klasse-7:ph-k7-lbw-schaltungen`<br>`physik-klasse-7:ph-k7-lbw-klingel` | Wissensbestand „Reihen- und Parallelschaltung: Anwendungen“. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-potenziometer` | Potenziometerschaltung | `physik-erg:ph-erg-elek-potenziometer-spannungsteiler` (gesperrt bis Freigabe) | Lücke: „Funktionsweise der Potenziometerschaltung“; kein Master. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-arbeit-leistung` | Elektrische Arbeit und elektrische Leistung | `physik-klasse-7:ph-k7-lb3-leistung` | Wissensbestand „elektrische Arbeit, elektrische Leistung“; Master „Leistung P = E/t“ deckt nur den allgemeinen Teil, P = U·I fehlt. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-haushalt-energie` | Energiebedarf im Haushalt, energiebewusstes Handeln | `physik-klasse-7:ph-k7-lb3-sparen` | Bewertungskompetenz „Energiebedarf im Haushalt nach Leistung und Zeitdauer ermitteln“. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-elektromagnet` | Magnetfeld um stromdurchflossene Leiter und Spulen, Elektromagnet | `physik-jgs-11-lk:ph-j11lk-lb8-strom`<br>`physik-jgs-11-lk:ph-j11lk-lb8-spule` + `physik-erg:ph-erg-elek-elektromagnet` (gesperrt bis Freigabe, nicht eingemischt) | Sachkompetenz „Magnetfeld um stromführende Leiter und Spulen beschreiben und mit Dauermagnet vergleichen“. Master LK 11: Niveau reduzieren. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |
| `st-ph-k78-stromkreise-motor` | UVW-Regel, elektromotorisches Prinzip, Gleichstrommotor | `physik-erg:ph-erg-elek-uvw-regel-motor` (gesperrt bis Freigabe) | Lücke: UVW-Regel, elektromotorisches Prinzip, Gleichstrommotor, Energieflussdiagramm des Motors; kein Master. | 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42 |

### Klasse 9 (Schuljahrgang 9) – `st-physik-klasse-9` (Lehrplan 3.4)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplanquelle |
|---|---|---|---|---|
| **Elektromagnetische Induktion und Leitungsvorgänge** (`st-ph-k9-induktion`) | | | | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| `st-ph-k9-induktion-induktion` | Induktionsgesetz, elektromagnetische Induktion, Lenz’sches Gesetz | `physik-klasse-9:ph-k9-lb2-induktion` | Wissensbestand „Induktionsgesetz; Induktionsstrom, Lenz’sches Gesetz“. | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| `st-ph-k9-induktion-selbstinduktion` | Selbstinduktion | `physik-erg:ph-erg-elek-selbstinduktion` (gesperrt bis Freigabe) | Lücke: „Selbstinduktion als Rückwirkung des Magnetfeldes der Spule“; Master j11gk:lb5-selbstinduktion rechnet mit Induktivität (QP-Niveau) und ist der eA-Induktion zugeordnet. | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| `st-ph-k9-induktion-generator` | Wechselstromgenerator, Effektivwerte | `physik-klasse-9:ph-k9-lb2-generator` | Sachkompetenz „zeitlicher Verlauf von Spannung und Stromstärke; Effektivwerte“. | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| `st-ph-k9-induktion-transformator` | Transformator (ideal, belastet) | `physik-klasse-9:ph-k9-lb2-transformator` | Verbindliches Experiment „Spannungsübersetzung am unbelasteten Transformator“. | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| `st-ph-k9-induktion-energieversorgung` | Energieübertragung und widerstandsfähige Energieversorgung | `physik-klasse-9:ph-k9-lb2-netz`<br>`physik-klasse-9:ph-k9-lb2-versorgung` | Bewertungskompetenz „Vorteile der Transformierbarkeit der Wechselspannung für eine widerstandsfähige Energieversorgung“. | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| `st-ph-k9-induktion-leitung-metalle` | Elektrische Leitungsvorgänge: Metalle (Leitungsmodell) | `physik-klasse-7:ph-k7-lb2-leitung` | Wissensbestand „elektrische Leitungsvorgänge (allgemeines Leitungsmodell): Metalle“. | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| `st-ph-k9-induktion-halbleiter` | Halbleiter: Dotierung und p-n-Übergang | `physik-klasse-9:ph-k9-lb1-halbleiter`<br>`physik-klasse-9:ph-k9-lb1-elektronik`<br>`physik-jgs-11-gk:ph-j11gk-lbw-halbleiter`<br>`physik-jgs-11-lk:ph-j11lk-lbw-diode` | Sachkompetenz „Aufbau reiner und dotierter Halbleiter; Grenzschicht beim p-n-Übergang“. | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| `st-ph-k9-induktion-diode` | Diode und Kennlinie eines Halbleiterbauelementes | `physik-klasse-9:ph-k9-lb1-diode` | Verbindliches Experiment „Kennlinie eines Halbleiterbauelementes“. | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| `st-ph-k9-induktion-led` | Leuchtdiode (LED) und Glühlampe im Vergleich | `physik-klasse-9:ph-k9-lb1-led` | Bewertungskompetenz „Glühlampen und LED unter Aspekten der Nachhaltigkeit vergleichen“. | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| `st-ph-k9-induktion-solarzelle` | Solarzelle und Platzbedarf nachhaltiger Energieversorgung | `physik-klasse-9:ph-k9-lbw-solar`<br>`physik-klasse-9:ph-k9-lbw-wind-sonne`<br>`physik-klasse-9:ph-k9-lb2-erneuerbar` | Sachkompetenz „Freisetzung zusätzlicher Ladungsträger durch Lichteinfall; Platzbedarf für Solarzellen“. | 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44 |
| **Mechanik der Punktmasse** (`st-ph-k9-mechanik`) | | | | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-punktmasse-bezugssystem` | Modell Punktmasse, Bezugssystem, Relativität der Bewegung | `physik-erg:ph-erg-mech-bezugssystem-gym` (gesperrt bis Freigabe) | Lücke: „Modell Punktmasse; Bezugssystem; Relativität der Bewegung“; kein Master. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-newton` | Newton’sche Axiome, Gleichgewichts- und Wechselwirkungskräfte | `physik-klasse-10:ph-k10-lb1n-newton`<br>`physik-klasse-10:ph-k10-lb1n-traegheit`<br>`physik-klasse-10:ph-k10-lb1n-fma`<br>`physik-klasse-9:ph-k9-lb3-newton` | Wissensbestand „Newton’sche Axiome; Gleichgewichts- und Wechselwirkungskräfte“ (in Sachsen in K10 verortet). | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-kraefte-zerlegung` | Addition und Zerlegung von Kräften, geneigte Ebene | `physik-klasse-10:ph-k10-lb1n-superposition` | Wissensbestand „konstruktive Betrachtung der Addition und Zerlegung von Kräften; geneigte Ebene“. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-gleichfoermig` | Bewegungen mit konstantem Betrag der Geschwindigkeit, Durchschnittsgeschwindigkeit | `physik-klasse-9:ph-k9-lb3-gleichfoermig` | Wissensbestand „Bewegungen mit konstantem Betrag der Geschwindigkeit; Durchschnittsgeschwindigkeit“. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-beschleunigt` | Gleichmäßig beschleunigte Bewegung | `physik-klasse-9:ph-k9-lb3-bewegung`<br>`physik-klasse-9:ph-k9-lb3-beschleunigung` | Wissensbestand „gleichmäßig beschleunigte Bewegung ohne Anfangsbedingungen“; verbindliches Experiment. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-freier-fall` | Freier Fall | `physik-klasse-9:ph-k9-lb3-freiefall` | Wissensbestand „freier Fall als Spezialfall einer gleichmäßig beschleunigten Bewegung“. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-bewegungsdiagramme` | s-t-, v-t- und a-t-Diagramme | `physik-klasse-9:ph-k9-lb3-diagramme` | Kommunikationskompetenz „Bewegungen in Diagrammen veranschaulichen und Flächen unter den Graphen interpretieren“. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-kreisbewegung` | Gleichförmige Kreisbewegung und Radialkraft | `physik-klasse-9:ph-k9-lbw-kurven`<br>`physik-klasse-9:ph-k9-lbw-zentrifugal` | Wissensbestand „gleichförmige Kreisbewegung als beschleunigte Bewegung; Radialkraft“. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-ueberlagerung` | Bewegungen mit Anfangsbedingungen, Überlagerung (Superposition) | `physik-erg:ph-erg-mech-anfangsbedingungen-ueberlagerung` (gesperrt bis Freigabe) | Lücke: „Bewegungen mit Anfangsbedingungen; Überlagerung von Bewegungen“; kein Master auf Niveau Jg 9 (Würfe sind in Sachsen GK/LK 11). | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-arbeit-energie` | Hubarbeit, potenzielle und kinetische Energie, Energieerhaltung | `physik-jgs-11-gk:ph-j11gk-lb1-epot`<br>`physik-jgs-11-gk:ph-j11gk-lb1-ekin` + `physik-erg:ph-erg-energie-hubarbeit-energie-gym` (gesperrt bis Freigabe, nicht eingemischt) | Wissensbestand „Hubarbeit und potenzielle Energie; Beschleunigungsarbeit und kinetische Energie“ (in Sachsen in GK 11 verortet). | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-reibung` | Reibungskraft: Haft- und Gleitreibung | `physik-klasse-7:ph-k7-lb1-reibung` | Verbindliches Experiment „Haft- und Gleitreibung“. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-reibungsarbeit` | Reibungsarbeit und Energiebilanz | `physik-jgs-11-gk:ph-j11gk-lb1-reibung` + `physik-erg:ph-erg-energie-reibungsarbeit-energiebilanz` (gesperrt bis Freigabe, nicht eingemischt) | Sachkompetenz „Reibungsarbeit berechnen“; Perpetuum mobile 1. Art. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-leistung-wirkungsgrad` | Leistung und Wirkungsgrad | `physik-klasse-9:ph-k9-lb2-wirkungsgrad` | Wissensbestand „Leistung und Wirkungsgrad“; Leistung im Sport. Allgemeines „Leistung P = E/t“ (k7:lb3-leistung) ist in Jg 7/8 genutzt. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |
| `st-ph-k9-mechanik-strassenverkehr` | Straßenverkehr: Bremsweg und Sicherheit | `physik-klasse-10:ph-k10-lb1n-verkehr` | Bewertungskompetenz „auf den Straßenverkehr bezogene Sach- und Anwendungsaufgaben lösen“. | 3.4 KSP „Mechanik der Punktmasse“, S. 45–46 |

### Klasse 10 (Schuljahrgang 10, Einführungsphase) – `st-physik-klasse-10` (Lehrplan 3.5)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplanquelle |
|---|---|---|---|---|
| **Geometrische Optik** (`st-ph-k10-optik`) | | | | 3.5 KSP „Geometrische Optik“, S. 47 |
| `st-ph-k10-optik-strahlenmodell` | Strahlenmodell des Lichts, Reflexionsgesetz | `physik-klasse-10:ph-k10-lb3-strahl`<br>`physik-klasse-10:ph-k10-lb3-licht` | Sachkompetenz „Licht mit dem Strahlenmodell beschreiben; Reflexion beschreiben“. Fermat’sches Prinzip fehlt (siehe eigenes Thema). | 3.5 KSP „Geometrische Optik“, S. 47 |
| `st-ph-k10-optik-fermat` | Fermat’sches Prinzip (qualitativ) | `physik-erg:ph-erg-ost10-fermat-prinzip` (gesperrt bis Freigabe) | Lücke: „Fermat’sches Prinzip als grundlegendes Naturgesetz anschaulich beschreiben“; kein Master. | 3.5 KSP „Geometrische Optik“, S. 47 |
| `st-ph-k10-optik-lichtgeschwindigkeit-medien` | Lichtgeschwindigkeit in verschiedenen Medien und im Vakuum | `physik-klasse-6:ph-k6-lb2-lichtgeschwindigkeit` | Wissensbestand „Lichtgeschwindigkeit in verschiedenen Medien und im Vakuum“; Master deckt nur Vakuum-c und Lichtjahr, Medien/Brechzahl fehlen (teilweise). | 3.5 KSP „Geometrische Optik“, S. 47 |
| `st-ph-k10-optik-brechung` | Brechungsgesetz (quantitativ) | `physik-klasse-10:ph-k10-lb3-brechung` | Sachkompetenz „Brechungsgesetz quantitativ herleiten“; verbindliches Experiment. | 3.5 KSP „Geometrische Optik“, S. 47 |
| `st-ph-k10-optik-totalreflexion` | Totalreflexion und Lichtleiter | `physik-klasse-10:ph-k10-lb3-totalreflexion` | Wissensbestand „Totalreflexion, Lichtleiter“; Bewertung Lichtleiter für globale Kommunikation. | 3.5 KSP „Geometrische Optik“, S. 47 |
| `st-ph-k10-optik-dispersion` | Dispersion als Grenze des Strahlenmodells | `physik-klasse-10:ph-k10-lb3-dispersion`<br>`physik-klasse-6:ph-k6-lbw-spektrum`<br>`physik-jgs-12-gk:ph-j12gk-lbw-regenbogen` | Erkenntnisgewinnung „Grenzen des Strahlenmodells am Beispiel der Dispersion erkennen“. | 3.5 KSP „Geometrische Optik“, S. 47 |
| `st-ph-k10-optik-linsen` | Bildentstehung an Sammellinsen: Abbildungsgleichung und Abbildungsmaßstab | `physik-klasse-10:ph-k10-lb3-linse`<br>`physik-jgs-12-gk:ph-j12gk-lb2-linse`<br>`physik-jgs-12-gk:ph-j12gk-lb2-bild` | Wissensbestand „Bildentstehung an Sammellinsen: Abbildungsgleichung, Abbildungsmaßstab“; verbindliches Experiment. Master GK 12 (Praktikum Optik). | 3.5 KSP „Geometrische Optik“, S. 47 |
| `st-ph-k10-optik-fernrohr` | Fernrohr: Aufbau und Strahlengang | `physik-klasse-10:ph-k10-lbw-fernrohr`<br>`physik-klasse-10:ph-k10-lbw-teleskop` | Wissensbestand „Strahlengang am Fernrohr“. | 3.5 KSP „Geometrische Optik“, S. 47 |
| **Radioaktivität und Kernenergie** (`st-ph-k10-radioaktivitaet`) | | | | 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49 |
| `st-ph-k10-radioaktivitaet-atomkern` | Aufbau des Atomkerns, Nukleonen, Isotope | `physik-jgs-12-gk:ph-j12gk-lb4-kernhuelle`<br>`physik-jgs-12-lk:ph-j12lk-lb6-aufbau`<br>`physik-jgs-12-lk:ph-j12lk-lb6-kerne` + `physik-erg:ph-erg-ost10-kern-nukleonen-isotope` (gesperrt bis Freigabe, nicht eingemischt) | Wissensbestand „Atomkern: Aufbau, Nukleonen, Isotope, Symbolschreibweise“. | 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49 |
| `st-ph-k10-radioaktivitaet-strahlungsarten` | Strahlungsarten und ihre Eigenschaften | `physik-klasse-9:ph-k9-lbw-strahlung`<br>`physik-klasse-9:ph-k9-lbw-radioaktivitaet`<br>`physik-jgs-12-gk:ph-j12gk-lb4-arten` | Wissensbestand „Strahlungsarten, Eigenschaften, Nachweismöglichkeiten“. | 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49 |
| `st-ph-k10-radioaktivitaet-zerfallsgleichungen` | Zerfallsarten und Zerfallsgleichungen | `physik-jgs-12-lk:ph-j12lk-lb6-zerfall` + `physik-erg:ph-erg-ost10-zerfallsarten-gleichungen` (gesperrt bis Freigabe, nicht eingemischt) | Sachkompetenz „Vorgänge im Atomkern mit Zerfallsgleichungen beschreiben“. Master LK 12. | 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49 |
| `st-ph-k10-radioaktivitaet-zerfall-stochastisch` | Radioaktiver Zerfall als stochastischer Prozess, Zerfallskurve | `physik-jgs-12-gk:ph-j12gk-lb4-zerfall` + `physik-erg:ph-erg-ost10-zerfall-stochastisch` (gesperrt bis Freigabe, nicht eingemischt) | Wissensbestand „Kernzerfall als stochastischer Prozess; Zerfallskurve“. | 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49 |
| `st-ph-k10-radioaktivitaet-halbwertszeit` | Halbwertszeit, C14-Methode | `physik-jgs-12-gk:ph-j12gk-lb4-halbwert`<br>`physik-jgs-12-lk:ph-j12lk-lb6-halbwert` + `physik-erg:ph-erg-ost10-halbwertszeit-c14` (gesperrt bis Freigabe, nicht eingemischt) | Erkenntnisgewinnung „Halbwertszeiten aus Zerfallskurven bestimmen“; Kommunikation C14-Methode. | 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49 |
| `st-ph-k10-radioaktivitaet-aktivitaet` | Aktivität und Zerfallsgesetz | `physik-jgs-12-lk:ph-j12lk-lb6-aktivitaet` + `physik-erg:ph-erg-ost10-aktivitaet-zerfallsgesetz` (gesperrt bis Freigabe, nicht eingemischt) | Wissensbestand „Aktivität; Zerfallsgesetz“; Aktivität aus Daten bestimmen (Mittelwert, Streuung). | 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49 |
| `st-ph-k10-radioaktivitaet-strahlenwirkung` | Wirkung radioaktiver Strahlung, Strahlenschutz, Anwendungen | `physik-jgs-12-gk:ph-j12gk-lb4-strahlung`<br>`physik-jgs-12-gk:ph-j12gk-lbw-medizin` + `physik-erg:ph-erg-ost10-strahlenwirkung-schutz-gym` (gesperrt bis Freigabe, nicht eingemischt) | Wissensbestand „Wirkung radioaktiver Strahlung; Strahlenschutz; Anwendungen“. | 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49 |
| `st-ph-k10-radioaktivitaet-kernenergie` | Energiefreisetzung durch Kernspaltung und Kernfusion | `physik-klasse-9:ph-k9-lb2-kernenergie`<br>`physik-jgs-12-gk:ph-j12gk-lb4-spaltung`<br>`physik-jgs-12-lk:ph-j12lk-lb6-spaltung`<br>`physik-jgs-12-lk:ph-j12lk-lb6-bindung` | Wissensbestand „Energiefreisetzung durch Kernumwandlungen: Kernfusion oder Kernspaltung mit Endlagerungsproblematik“. | 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49 |
| **Gravitation** (`st-ph-k10-gravitation`) | | | | 3.5 KSP „Gravitation“, S. 50 |
| `st-ph-k10-gravitation-gravitationsfeld` | Gravitationsfeld und Gravitationsfeldstärke (Ortsfaktor g) | `physik-erg:ph-erg-ost10-gravitationsfeld-ortsfaktor` (gesperrt bis Freigabe) | Lücke: „Gravitationsfeld: homogen/radialsymmetrisch, Feldlinienmodell, Feldstärke als vektorielle Größe, g(r)-Diagramm“; kein Master. | 3.5 KSP „Gravitation“, S. 50 |
| `st-ph-k10-gravitation-gravitationsgesetz` | Gravitationsgesetz und Gravitationskonstante | `physik-klasse-10:ph-k10-lb2-gravitation` | Wissensbestand „Gravitationsgesetz F = G·m₁m₂/r²; Gravitationskonstante“. | 3.5 KSP „Gravitation“, S. 50 |
| `st-ph-k10-gravitation-kepler-weltbild` | Kepler’sche Gesetze und heliozentrisches Weltbild | `physik-klasse-10:ph-k10-lb2-kepler`<br>`physik-klasse-10:ph-k10-lb2-weltbild` | Kommunikationskompetenz „Kepler’sche Gesetze und Gravitationsgesetz am Beispiel des heliozentrischen Weltbildes darstellen“. | 3.5 KSP „Gravitation“, S. 50 |
| `st-ph-k10-gravitation-satelliten` | 1. kosmische Geschwindigkeit und Satellitenbahnen | `physik-erg:ph-erg-ost10-satelliten-kosmische-geschwindigkeit` (gesperrt bis Freigabe) | Lücke: „1. kosmische Geschwindigkeit herleiten; geostationäre Satelliten und niedriger Erdorbit; Bahnformen“; kein Master. | 3.5 KSP „Gravitation“, S. 50 |
| **Klimaphysik** (`st-ph-k10-klimaphysik`) | | | | 3.5 KSP „Klimaphysik“, S. 51–52 |
| `st-ph-k10-klimaphysik-em-spektrum` | Bestandteile des elektromagnetischen Spektrums und ihre Energie | `physik-klasse-10:ph-k10-lb3-em-spektrum` | Wissensbestand „Bestandteile des elektromagnetischen Spektrums“. | 3.5 KSP „Klimaphysik“, S. 51–52 |
| `st-ph-k10-klimaphysik-absorption-albedo` | Reflexions- und Absorptionsvermögen, Albedo | `physik-klasse-6:ph-k6-lbw-farben`<br>`physik-klasse-6:ph-k6-lbw-filter` | Sachkompetenz „Reflexions- und Absorptionsvermögen von Körpern in Abhängigkeit von ihrer Farbe“. Master aus K6-Wahlbereich Farben (Niveau anheben). | 3.5 KSP „Klimaphysik“, S. 51–52 |
| `st-ph-k10-klimaphysik-strahlungshaushalt` | Strahlungshaushalt der Erde, Treibhauseffekt, Rückkopplungen und Kippelemente | `physik-klasse-8:ph-k8-lb2-treibhaus` | Sachkompetenz „Strahlungshaushalt; Eis-Albedo-Wechselwirkung; natürlicher/anthropogener Treibhauseffekt; Rückkopplungen, Kippelemente“. | 3.5 KSP „Klimaphysik“, S. 51–52 |
| `st-ph-k10-klimaphysik-stefan-boltzmann` | Stefan-Boltzmann-Gesetz und Strahlungsleistung der Erde | `physik-erg:ph-erg-ost10-stefan-boltzmann-erde` (gesperrt bis Freigabe) | Lücke: Stefan-Boltzmann-Gesetz P = σ·A·T⁴ exemplarisch anwenden; Solarkonstante (verbindliches Experiment); kein Master. | 3.5 KSP „Klimaphysik“, S. 51–52 |
| `st-ph-k10-klimaphysik-klimaschutz` | Klimaschutz und Ozeane als Wärme- und CO₂-Speicher | `physik-erg:ph-erg-ost10-klimaschutz-ozeane` (gesperrt bis Freigabe) | Lücke: Bewertungskompetenzen Klimaschutzziele, Ozeane als Speicher; kein Master. | 3.5 KSP „Klimaphysik“, S. 51–52 |
| **Experimentalpraktikum** (`st-ph-k10-praktikum`) | | | | 3.5 KSP „Experimentalpraktikum“, S. 53 |
| `st-ph-k10-praktikum-planen` | Experimente zu Problemstellungen planen | `physik-klasse-10:ph-k10-lb5-planung`<br>`physik-klasse-9:ph-k9-lb4-planung`<br>`physik-klasse-8:ph-k8-lb4-experiment` | Sachkompetenz „Experimente zu gegebenen Problemstellungen planen; Größen zielgerichtet verändern bzw. konstant halten“. | 3.5 KSP „Experimentalpraktikum“, S. 53 |
| `st-ph-k10-praktikum-messen` | Messen und Messwerte digital erfassen | `physik-klasse-10:ph-k10-lb5-messung`<br>`physik-klasse-10:ph-k10-lb5-praktikum`<br>`physik-klasse-9:ph-k9-lb4-praktikum`<br>`physik-klasse-8:ph-k8-lbw-messen`<br>`physik-klasse-8:ph-k8-lbw-sensor` | Sachkompetenz „Messwerte mithilfe digitaler Werkzeuge erfassen; Messgeräte sicher einsetzen“. | 3.5 KSP „Experimentalpraktikum“, S. 53 |
| `st-ph-k10-praktikum-auswerten` | Auswertung: Diagramme und mathematische Zusammenhänge | `physik-klasse-10:ph-k10-lb5-auswertung`<br>`physik-klasse-9:ph-k9-lb4-auswertung`<br>`physik-klasse-9:ph-k9-lb4-diagramm` | Sachkompetenz „aus Messwerten einfache mathematische Zusammenhänge ableiten; Konstanten ermitteln“. | 3.5 KSP „Experimentalpraktikum“, S. 53 |
| `st-ph-k10-praktikum-messabweichung` | Messabweichungen und Fehlerabschätzung | `physik-klasse-10:ph-k10-lb5-fehler` | Wissensbestand „zufällige und systematische Messabweichungen“. | 3.5 KSP „Experimentalpraktikum“, S. 53 |
| `st-ph-k10-praktikum-protokoll` | Protokollieren und Präsentieren von Experimenten | `physik-klasse-9:ph-k9-lb4-protokoll` | Kommunikationskompetenz „Vorgehen und Ergebnisse von Experimenten zusammenhängend darstellen und präsentieren“. | 3.5 KSP „Experimentalpraktikum“, S. 53 |

### Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) – `st-physik-qp-ga` (Lehrplan 3.6.1)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplanquelle |
|---|---|---|---|---|
| **Grundlagenkurs Mechanik** (`st-ph-qga-mechanik`) | | | | 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55 |
| `st-ph-qga-mechanik-newton-kraefte` | Newton’sche Axiome und Kräftebilanzen | `physik-jgs-11-gk:ph-j11gk-lb2-kraft`<br>`physik-jgs-11-gk:ph-j11gk-lb2-mechanik` | Wissensbestand „Newton’sche Axiome; Kräftebilanzen“. | 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55 |
| `st-ph-qga-mechanik-bezugssysteme` | Inertialsysteme und Relativbewegungen | `physik-erg:ph-erg-ostmw-inertialsysteme-relativbewegung` (gesperrt bis Freigabe) | Lücke: „Inertialsysteme; Relativbewegungen“; kein Master. | 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55 |
| `st-ph-qga-mechanik-bewegungsgesetze` | Bewegungsgesetze mit Anfangsbedingungen | `physik-jgs-11-gk:ph-j11gk-lb2-gleichfoermig`<br>`physik-jgs-11-gk:ph-j11gk-lb2-beschleunigung` | Wissensbestand „Bewegungsgesetze der gleichförmigen und gleichmäßig beschleunigten Bewegung mit Anfangsbedingungen“. | 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55 |
| `st-ph-qga-mechanik-bewegungsdiagramme` | Bewegungsdiagramme zeichnen und auswerten | `physik-jgs-11-gk:ph-j11gk-lb2-diagramme` | Kommunikationskompetenz „Bewegungsdiagramme zeichnen, interpretieren und daraus Größen ermitteln“. | 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55 |
| `st-ph-qga-mechanik-wurf-senkrecht` | Senkrechter Wurf | `physik-jgs-11-gk:ph-j11gk-lb2-wurf` | Wissensbestand „ungestörte Überlagerung (senkrechter und waagerechter Wurf)“; senkrechter Teil. | 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55 |
| `st-ph-qga-mechanik-wurf-waagerecht` | Waagerechter Wurf (Bahngleichung, Wurfweite) | `physik-erg:ph-erg-ostmw-waagerechter-wurf` (gesperrt bis Freigabe) | Lücke: „für Würfe Bahngleichungen entwickeln und Wurfweite/-höhe ableiten“; verbindliches Experiment „Bahn eines Wurfes“; kein Master. | 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55 |
| `st-ph-qga-mechanik-kreisbewegung` | Gleichförmige Kreisbewegung als beschleunigte Bewegung | `physik-jgs-11-gk:ph-j11gk-lb1-kreis` | Sachkompetenz „gleichförmige Kreisbewegung als gleichmäßig beschleunigte Bewegung charakterisieren“. | 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55 |
| `st-ph-qga-mechanik-energie` | Energieerhaltung, Bilanzgleichungen, mechanische Arbeit | `physik-jgs-11-gk:ph-j11gk-lb1-energie`<br>`physik-jgs-11-gk:ph-j11gk-lb1-bilanz` | Wissensbestand „Energieerhaltungssatz der Mechanik und allgemeiner Energieerhaltungssatz; mechanische Arbeit“. Ekin/Epot/Reibung in Jg 9 genutzt. | 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55 |
| `st-ph-qga-mechanik-impuls` | Impuls und Impulserhaltung | `physik-erg:ph-erg-ostmw-impuls-erhaltung` (gesperrt bis Freigabe) | Lücke: „Impuls und Impulserhaltung“; kein GK-Master (LK-Master liegen in der eA-Mechanik). | 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55 |
| **Mechanische Schwingungen und Wellen** (`st-ph-qga-schwingungen`) | | | | 3.6.1 KSP „Mechanische Schwingungen und Wellen“, S. 56–57 |
| `st-ph-qga-schwingungen-kenngroessen` | Schwingungen: Kenngrößen und Entstehung | `physik-jgs-12-gk:ph-j12gk-lb1-mech-schwing`<br>`physik-klasse-10:ph-k10-lb1-amplitude`<br>`physik-klasse-10:ph-k10-lb1-frequenz`<br>`physik-klasse-10:ph-k10-lb1-schwingung` | Wissensbestand „Kenngrößen (Elongation, Amplitude, Frequenz, Periodendauer)“. K10-Master Sek-I-Niveau: nur als Einstieg. | 3.6.1 KSP „Mechanische Schwingungen und Wellen“, S. 56–57 |
| `st-ph-qga-schwingungen-federschwinger` | Federschwinger, Fadenpendel und Energieumwandlungen | `physik-klasse-10:ph-k10-lb1-feder`<br>`physik-klasse-10:ph-k10-lb1-pendel` | Verbindliches Experiment „Federschwinger“; Periodendauer-Gleichung anwenden. | 3.6.1 KSP „Mechanische Schwingungen und Wellen“, S. 56–57 |
| `st-ph-qga-schwingungen-resonanz` | Erzwungene Schwingungen und Resonanz | `physik-erg:ph-erg-ostmw-resonanz-erzwungene-schwingungen` (gesperrt bis Freigabe) | Lücke: „erzwungene Schwingungen und Resonanz; Gefahren durch Resonanz“; kein GK-Master (LK-Resonanz ist in eA). | 3.6.1 KSP „Mechanische Schwingungen und Wellen“, S. 56–57 |
| `st-ph-qga-schwingungen-wellen` | Mechanische Wellen: Kenngrößen, Transversal- und Longitudinalwellen | `physik-jgs-12-gk:ph-j12gk-lb1-wellen`<br>`physik-klasse-10:ph-k10-lb1-welle` | Wissensbestand „mechanische Wellen: Begriff, Kenngrößen; Transversal- und Longitudinalwellen“. | 3.6.1 KSP „Mechanische Schwingungen und Wellen“, S. 56–57 |
| `st-ph-qga-schwingungen-huygens-polarisation` | Huygens’sches Prinzip, Polarisation, stehende Wellen | `physik-erg:ph-erg-ostmw-huygens-stehende-wellen` (gesperrt bis Freigabe) | Lücke: Huygens’sches Prinzip, lineare Polarisation, stehende Welle (Wellenlängenbestimmung); kein GK-Master. | 3.6.1 KSP „Mechanische Schwingungen und Wellen“, S. 56–57 |
| **Welleneigenschaften des Lichtes** (`st-ph-qga-licht`) | | | | 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59 |
| `st-ph-qga-licht-em-welle` | Licht als elektromagnetische Welle | `physik-jgs-12-gk:ph-j12gk-lb1-welle`<br>`physik-klasse-10:ph-k10-lb4-em` | Wissensbestand „Licht als elektromagnetische Welle ohne Trägermedium“. | 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59 |
| `st-ph-qga-licht-spektrum` | Wellenlängenbereiche des Spektrums | `physik-klasse-10:ph-k10-lb4-spektrum` | Wissensbestand „Wellenlängenbereiche des Spektrums“. | 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59 |
| `st-ph-qga-licht-interferenz` | Interferenz und Beugung am Doppelspalt und Gitter | `physik-jgs-12-gk:ph-j12gk-lb1-interferenz`<br>`physik-jgs-12-gk:ph-j12gk-lb1-beugung` | Wissensbestand „Interferenz durch Beugung am Doppelspalt und Gitter“; verbindliches Experiment Gitter. | 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59 |
| `st-ph-qga-licht-wellenlaenge` | Wellenlänge und Frequenz von monochromatischem Licht (c = λ·f) | `physik-jgs-12-gk:ph-j12gk-lb1-cf`<br>`physik-jgs-12-gk:ph-j12gk-lb1-licht` | Wissensbestand „Wellenlängen und Frequenzen von monochromatischem Licht“. | 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59 |
| `st-ph-qga-licht-lichtgeschwindigkeit` | Lichtgeschwindigkeit in Medien und im Vakuum als Obergrenze | `physik-jgs-11-gk:ph-j11gk-lbw-lichtgeschwindigkeit` + `physik-erg:ph-erg-ostem-lichtgeschwindigkeit-messverfahren` (gesperrt bis Freigabe, nicht eingemischt) | Erkenntnisgewinnung „Vakuumlichtgeschwindigkeit als Obergrenze für Geschwindigkeiten von Objekten benennen“. | 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59 |
| `st-ph-qga-licht-dispersion-polarisation` | Dispersion, Polarisation, Streuung, Farben an dünnen Schichten | `physik-erg:ph-erg-ostmw-dispersion-streuung-ga`, `physik-erg:ph-erg-ostmw-polarisation-licht-ga`, `physik-erg:ph-erg-ostmw-farben-duenne-schichten` (gesperrt bis Freigabe) | Lücke: „Phänomene Dispersion, Polarisation, Streuung; Farben an dünnen Schichten“; kein Master (k10:lb3-dispersion ist in Jg 10 genutzt). | 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59 |
| **Elektrisches Feld** (`st-ph-qga-efeld`) | | | | 3.6.1 KSP „Elektrisches Feld“, S. 60–61 |
| `st-ph-qga-efeld-feldstaerke` | Elektrisches Feld, Feldlinien und Feldstärke | `physik-jgs-11-gk:ph-j11gk-lb4-efeld` + `physik-erg:ph-erg-ostem-elektrisches-feld-feldstaerke-ea` (gesperrt bis Freigabe, nicht eingemischt) | Wissensbestand „elektrostatisches Feld: Feldlinien, elektrische Feldstärke, homogene/inhomogene Felder“. | 3.6.1 KSP „Elektrisches Feld“, S. 60–61 |
| `st-ph-qga-efeld-superposition` | Superposition von Feldern, Dipolfeld, Faraday-Käfig | `physik-jgs-11-gk:ph-j11gk-lb2-faraday` | Wissensbestand „Superposition von Feldern, zeichnerische Addition zweier Vektoren“. | 3.6.1 KSP „Elektrisches Feld“, S. 60–61 |
| `st-ph-qga-efeld-kraft` | Kraftwirkung auf geladene Körper (F = q·E) | `physik-jgs-11-gk:ph-j11gk-lb4-kraft`<br>`physik-jgs-11-gk:ph-j11gk-lb4-felder` | Sachkompetenz „Kraftwirkungen zwischen geladenen Körpern in elektrischen Feldern beschreiben“. | 3.6.1 KSP „Elektrisches Feld“, S. 60–61 |
| `st-ph-qga-efeld-energie-ev` | Energie im homogenen Feld, Beschleunigungsspannung, Elektronenvolt | `physik-jgs-11-gk:ph-j11gk-lb4-ev` | Wissensbestand „kinetische Energie und Geschwindigkeit im Längsfeld; Elektronenvolt“. | 3.6.1 KSP „Elektrisches Feld“, S. 60–61 |
| `st-ph-qga-efeld-querfeld` | Bewegung geladener Teilchen im elektrischen Querfeld | `physik-jgs-11-gk:ph-j11gk-lb4-bahn` | Sachkompetenz „Bewegung von Ladungsträgern im Feld beschreiben und mit Wurfbewegungen vergleichen“. | 3.6.1 KSP „Elektrisches Feld“, S. 60–61 |
| `st-ph-qga-efeld-kondensator` | Plattenkondensator und Kapazität | `physik-jgs-11-gk:ph-j11gk-lb3-kondensator`<br>`physik-jgs-11-gk:ph-j11gk-lbw-anwendungen` | Wissensbestand „Plattenkondensator: Kapazität, Kondensator als Energiespeicher“; Speicherkondensatoren im Fahrradrücklicht. | 3.6.1 KSP „Elektrisches Feld“, S. 60–61 |
| `st-ph-qga-efeld-entladung` | Auf- und Entladung eines Kondensators (Entladekurve) | `physik-jgs-11-gk:ph-j11gk-lb3-laden`<br>`physik-jgs-11-gk:ph-j11gk-lb3-messung`<br>`physik-jgs-11-gk:ph-j11gk-lb3-praktikum` | Verbindliches Experiment „Aufnahme der Entladekurve eines Kondensators“. | 3.6.1 KSP „Elektrisches Feld“, S. 60–61 |
| **Magnetisches Feld** (`st-ph-qga-bfeld`) | | | | 3.6.1 KSP „Magnetisches Feld“, S. 62 |
| `st-ph-qga-bfeld-magnetfeld` | Magnetfelder von Dauermagneten, Leitern und Spulen, Erdmagnetfeld | `physik-erg:ph-erg-ostem-magnetfeld-quellen` (gesperrt bis Freigabe) | Lücke: Magnetfelder und Feldlinienbilder; GK-Master fehlt (LK-Master j11lk:lb8-* sind in Jg 7/8 und eA verteilt). | 3.6.1 KSP „Magnetisches Feld“, S. 62 |
| `st-ph-qga-bfeld-flussdichte` | Magnetische Flussdichte B = F/(I·l) | `physik-erg:ph-erg-ostem-flussdichte-b` (gesperrt bis Freigabe) | Lücke: „magnetische Flussdichte B“; kein GK-Master. | 3.6.1 KSP „Magnetisches Feld“, S. 62 |
| `st-ph-qga-bfeld-lorentzkraft` | Lorentzkraft und Kreisbahnen (qualitativ) | `physik-jgs-11-gk:ph-j11gk-lb4-lorentz` | Wissensbestand „Lorentzkraft und daraus folgende Kreisbahnen (qualitativ)“. | 3.6.1 KSP „Magnetisches Feld“, S. 62 |
| **Elektromagnetische Induktion** (`st-ph-qga-induktion`) | | | | 3.6.1 KSP „Elektromagnetische Induktion“, S. 63–64 |
| `st-ph-qga-induktion-induktionsgesetz` | Induktionsgesetz und magnetischer Fluss | `physik-jgs-11-gk:ph-j11gk-lb5-induktion`<br>`physik-jgs-11-gk:ph-j11gk-lb5-fluss` | Wissensbestand „Induktionsspannung U_ind = −N·ΔΦ/Δt; magnetischer Fluss“. | 3.6.1 KSP „Elektromagnetische Induktion“, S. 63–64 |
| `st-ph-qga-induktion-lenz` | Lenz’sche Regel und Wirbelströme | `physik-jgs-11-gk:ph-j11gk-lb5-lenz` | Wissensbestand „Lenz’sche Regel“. | 3.6.1 KSP „Elektromagnetische Induktion“, S. 63–64 |
| `st-ph-qga-induktion-generator-transformator` | Generatorprinzip und Transformator | `physik-jgs-11-gk:ph-j11gk-lb5-generator` | Wissensbestand „Generatorprinzip; Transformator (Spannungs- und Stromstärkeübersetzung)“; verbindliches Experiment „Transformatorgesetze“. | 3.6.1 KSP „Elektromagnetische Induktion“, S. 63–64 |
| `st-ph-qga-induktion-spule` | Spule und Induktion | `physik-jgs-11-gk:ph-j11gk-lb3-spule` | Wissensbestand „Spule und Induktion“. | 3.6.1 KSP „Elektromagnetische Induktion“, S. 63–64 |
| `st-ph-qga-induktion-schwingkreis` | Elektromagnetischer Schwingkreis (qualitativ) | `physik-jgs-12-gk:ph-j12gk-lb1-em-schwing`<br>`physik-jgs-11-gk:ph-j11gk-lbw-filter` | Wissensbestand „Energieumwandlungen am elektromagnetischen Schwingkreis (qualitativ)“. | 3.6.1 KSP „Elektromagnetische Induktion“, S. 63–64 |
| **Eigenschaften von Quantenobjekten** (`st-ph-qga-quantenobjekte`) | | | | 3.6.1 KSP „Eigenschaften von Quantenobjekten“, S. 65–66 |
| `st-ph-qga-quantenobjekte-photoeffekt` | Photoeffekt und Einstein’sche Photonenhypothese | `physik-jgs-12-gk:ph-j12gk-lb3-photo` | Wissensbestand „Photoeffekt, Deutung nach Einstein, Photonenhypothese“. | 3.6.1 KSP „Eigenschaften von Quantenobjekten“, S. 65–66 |
| `st-ph-qga-quantenobjekte-photon-planck` | Energie von Photonen und Planck’sches Wirkungsquantum | `physik-jgs-12-gk:ph-j12gk-lb3-photon` | Wissensbestand „Energie von Photonen, Planck’sches Wirkungsquantum; Energiebilanz“. | 3.6.1 KSP „Eigenschaften von Quantenobjekten“, S. 65–66 |
| `st-ph-qga-quantenobjekte-planck-experiment` | Experiment: Näherungswert für das Planck’sche Wirkungsquantum | `physik-jgs-11-gk:ph-j11gk-lbw-konstanten` + `physik-erg:ph-erg-ostem-planck-experiment-led-methode` (gesperrt bis Freigabe, nicht eingemischt) | Verbindliches Experiment „Bestimmung eines Näherungswertes für das Planck’sche Wirkungsquantum“; Master „Bestimmung elementarer Naturkonstanten“. | 3.6.1 KSP „Eigenschaften von Quantenobjekten“, S. 65–66 |
| `st-ph-qga-quantenobjekte-elektronenwellen` | Welleneigenschaften von Elektronen (de Broglie, Jönsson) | `physik-jgs-12-gk:ph-j12gk-lb3-debroglie`<br>`physik-jgs-12-gk:ph-j12gk-lb3-dualismus` | Wissensbestand „de Broglie-Beziehung; Interferenz am Doppelspalt – Experiment von Jönsson“. | 3.6.1 KSP „Eigenschaften von Quantenobjekten“, S. 65–66 |
| `st-ph-qga-quantenobjekte-wesenszuege` | Wesenszüge der Quantenphysik und Grenzen klassischer Modelle | `physik-jgs-12-gk:ph-j12gk-lb3-quanten`<br>`physik-jgs-12-gk:ph-j12gk-lb3-grenze` | Wissensbestand „(Wesenszüge) der Quantentheorie im Überblick“. | 3.6.1 KSP „Eigenschaften von Quantenobjekten“, S. 65–66 |
| **Quantenphysikalisches Atommodell** (`st-ph-qga-atommodell`) | | | | 3.6.1 KSP „Quantenphysikalisches Atommodell“, S. 67–68 |
| `st-ph-qga-atommodell-atommodelle` | Historische Entwicklung der Atommodelle | `physik-jgs-12-gk:ph-j12gk-lb4-atommodell` | Kommunikationskompetenz „historische Entwicklung der Atommodelle aufzeigen“. | 3.6.1 KSP „Quantenphysikalisches Atommodell“, S. 67–68 |
| `st-ph-qga-atommodell-energiestufen` | Energiestufenmodell und Orbitale des Wasserstoffatoms | `physik-erg:ph-erg-ostem-energiestufen-wasserstoff` (gesperrt bis Freigabe) | Lücke: „Energiestufenmodell; Energiewerte für Wasserstoff; Orbitale als Nachweiswahrscheinlichkeiten“; kein GK-Master. | 3.6.1 KSP „Quantenphysikalisches Atommodell“, S. 67–68 |
| `st-ph-qga-atommodell-linienspektren` | Emission, Absorption und Entstehung von Linienspektren | `physik-jgs-12-gk:ph-j12gk-lb4-spektrum`<br>`physik-jgs-12-gk:ph-j12gk-lb4-atomhuelle` | Wissensbestand „Emission und Absorption; Entstehung von Linienspektren; Wellenlänge aus Energieniveaus“. | 3.6.1 KSP „Quantenphysikalisches Atommodell“, S. 67–68 |
| **Experimentalpraktikum und Aufgabenpraktikum** (`st-ph-qga-praktikum`) | | | | 3.6.1 KSP „Experimentalpraktikum und Aufgabenpraktikum“, S. 69–72 |
| `st-ph-qga-praktikum-experimentalpraktikum` | Experimentalpraktikum: Größen und Zusammenhänge bestimmen | `physik-jgs-12-gk:ph-j12gk-lb2-optik`<br>`physik-jgs-11-gk:ph-j11gk-lbw-messen-modell` | S. 69: „Bestimmung physikalischer Größen/Näherungswerte für Naturkonstanten“, „Messwerterfassung mit Sensoren“, „Phänomene modellieren“. | 3.6.1 KSP „Experimentalpraktikum und Aufgabenpraktikum“, S. 69–72 |
| `st-ph-qga-praktikum-messunsicherheit` | Messunsicherheiten als Teil des Messergebnisses | `physik-jgs-12-gk:ph-j12gk-lb2-fehler` | S. 69: „Messunsicherheiten als Teil des Messergebnisses beschreiben“. | 3.6.1 KSP „Experimentalpraktikum und Aufgabenpraktikum“, S. 69–72 |
| `st-ph-qga-praktikum-aufgabenpraktikum` | Aufgabenpraktikum: Lösungsstrategien (Bilanzen, Modelle, Nutzwertanalyse) | `physik-erg:ph-erg-wahl-aufgabenpraktikum-loesungsstrategien` (gesperrt bis Freigabe) | Lücke S. 71–72: Aufgabenpraktikum, Lösungsstrategien (Kräfte-/Energiebilanzen, Idealisierung, Modellauswahl, Nutzwertanalyse); kein Master. | 3.6.1 KSP „Experimentalpraktikum und Aufgabenpraktikum“, S. 69–72 |

### Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) – `st-physik-qp-ea` (Lehrplan 3.6.2)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplanquelle |
|---|---|---|---|---|
| **Mechanische Schwingungen** (`st-ph-qea-schwingungen`) | | | | 3.6.2 KSP „Mechanische Schwingungen“, S. 73–74 |
| `st-ph-qea-schwingungen-harmonisch` | Harmonische Schwingung und Modell „Harmonischer Oszillator“ | `physik-jgs-12-lk:ph-j12lk-lb1-harmonisch`<br>`physik-jgs-12-lk:ph-j12lk-lb1-schwingung` | Wissensbestand „Modell Harmonischer Oszillator: lineares Kraftgesetz; s(t) = ŝ·sin(ω·t + φ₀)“. | 3.6.2 KSP „Mechanische Schwingungen“, S. 73–74 |
| `st-ph-qea-schwingungen-pendel-feder` | Fadenpendel und Federschwinger | `physik-jgs-12-lk:ph-j12lk-lb1-pendel` | Wissensbestand „Fadenpendel (Kleinwinkelnäherung) und Federschwinger: Periodendauer“. | 3.6.2 KSP „Mechanische Schwingungen“, S. 73–74 |
| `st-ph-qea-schwingungen-energie` | Energieumwandlungen in Schwingungen | `physik-jgs-12-lk:ph-j12lk-lb1-energie` | Wissensbestand „Energieumwandlungen“. | 3.6.2 KSP „Mechanische Schwingungen“, S. 73–74 |
| `st-ph-qea-schwingungen-daempfung` | Ungedämpfte und schwach gedämpfte Schwingungen | `physik-jgs-12-lk:ph-j12lk-lb1-daempfung` | Wissensbestand „ungedämpfte und schwach gedämpfte Schwingungen“. | 3.6.2 KSP „Mechanische Schwingungen“, S. 73–74 |
| `st-ph-qea-schwingungen-resonanz` | Freie und erzwungene Schwingungen, Resonanz, gekoppelte Pendel | `physik-jgs-12-lk:ph-j12lk-lb1-erzwungene`<br>`physik-jgs-12-lk:ph-j12lk-lb1-resonanz` | Wissensbestand „freie und erzwungene Schwingungen; Resonanz, Resonanzkurve“; Experiment gekoppelte Pendel/Resonanz. | 3.6.2 KSP „Mechanische Schwingungen“, S. 73–74 |
| **Mechanische Wellen** (`st-ph-qea-wellen`) | | | | 3.6.2 KSP „Mechanische Wellen“, S. 75–76 |
| `st-ph-qea-wellen-wellenbegriff` | Wellenbegriff, Kenngrößen, Transversal- und Longitudinalwellen | `physik-jgs-12-lk:ph-j12lk-lb2-typen`<br>`physik-jgs-12-lk:ph-j12lk-lb2-wellen`<br>`physik-jgs-12-lk:ph-j12lk-lb2-cf` | Wissensbestand „Wellenbegriff; Kenngrößen; Transversal- und Longitudinalwellen“. | 3.6.2 KSP „Mechanische Wellen“, S. 75–76 |
| `st-ph-qea-wellen-eigenschaften` | Eigenschaften mechanischer Wellen: Reflexion, Interferenz, Beugung | `physik-jgs-12-lk:ph-j12lk-lb2-interferenz`<br>`physik-jgs-12-lk:ph-j12lk-lb2-beugung` | Wissensbestand „Huygens’sches Prinzip; Reflexion, Brechung, Beugung; Interferenz, Gangunterschied, Kohärenz“ (Huygens-Anteil teilweise). | 3.6.2 KSP „Mechanische Wellen“, S. 75–76 |
| `st-ph-qea-wellen-polarisation` | Lineare Polarisation von Transversalwellen | `physik-erg:ph-erg-ostmw-polarisation-transversalwellen` (gesperrt bis Freigabe) | Lücke: „lineare Polarisation von Transversalwellen“; kein Master. | 3.6.2 KSP „Mechanische Wellen“, S. 75–76 |
| `st-ph-qea-wellen-stehende-wellen` | Stehende Wellen | `physik-jgs-12-lk:ph-j12lk-lb2-stehend` | Verbindliches Experiment „Stehende Welle“. | 3.6.2 KSP „Mechanische Wellen“, S. 75–76 |
| `st-ph-qea-wellen-schall` | Schallwellen: Schallgeschwindigkeit, Töne, Lärm | `physik-jgs-12-gk:ph-j12gk-lbw-akustik`<br>`physik-jgs-12-gk:ph-j12gk-lbw-schall` | Wissensbestand „Schallwellen: Kenngrößen, Schallgeschwindigkeit, Infra-/Ultraschall, Anwendungen“. | 3.6.2 KSP „Mechanische Wellen“, S. 75–76 |
| **Welleneigenschaften des Lichtes** (`st-ph-qea-licht`) | | | | 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78 |
| `st-ph-qea-licht-em-welle` | Licht als elektromagnetische Welle (Hertz’sche Wellen) | `physik-klasse-10:ph-k10-lb4-hertz` | Wissensbestand „Licht als elektromagnetische Welle ohne Trägermedium“. Master Sek-I-Niveau. | 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78 |
| `st-ph-qea-licht-interferenz` | Interferenz am Doppelspalt und Gitter | `physik-klasse-10:ph-k10-lb3-beugung`<br>`physik-klasse-10:ph-k10-lb3-interferenz` | Wissensbestand „Superposition, Interferenz durch Beugung am Doppelspalt und Gitter“; Experiment Gitter. Master Sek-I-Niveau (GK-Master sind in gA). | 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78 |
| `st-ph-qea-licht-wellenlaenge` | Wellenlänge und Frequenz von monochromatischem Licht | `physik-klasse-10:ph-k10-lb3-cf` | Wissensbestand „Wellenlängen und Frequenzen von monochromatischem Licht“. | 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78 |
| `st-ph-qea-licht-spektren` | Spektren und Spektralanalyse | `physik-jgs-12-lk:ph-j12lk-lb5-spektrum` | Wissensbestand „Spektren und Spektralanalyse: Aussehen, Entstehung, Erzeugung“. | 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78 |
| `st-ph-qea-licht-interferometer-schichten` | Interferometer, Farben an dünnen Schichten, Röntgenstrahlung | `physik-erg:ph-erg-ostmw-interferometer`, `physik-erg:ph-erg-ostmw-roentgenstrahlung-bragg` (gesperrt bis Freigabe) | Lücke: Aufbau/Funktion eines Interferometers; Farben an dünnen Schichten; Röntgenstrahlung; kein Master. | 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78 |
| `st-ph-qea-licht-dispersion-polarisation` | Dispersion, Polarisation und Streuung des Lichtes | `physik-erg:ph-erg-ostmw-dispersion-streuung-ea`, `physik-erg:ph-erg-ostmw-polarisation-licht-ea` (gesperrt bis Freigabe) | Lücke: „Phänomene Dispersion, Polarisation und Streuung“; kein Master (k10:lb3-dispersion in Jg 10). | 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78 |
| **Aufbaukurs Mechanik** (`st-ph-qea-mechanik`) | | | | 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80 |
| `st-ph-qea-mechanik-newton` | Newton’sche Axiome und Kräftebilanzen | `physik-jgs-11-lk:ph-j11lk-lb3-newton`<br>`physik-jgs-11-lk:ph-j11lk-lb3-traegheit`<br>`physik-jgs-11-lk:ph-j11lk-lb3-kraft`<br>`physik-jgs-11-lk:ph-j11lk-lb3-wechselwirkung`<br>`physik-jgs-11-lk:ph-j11lk-lb3-anwendung` | Wissensbestand „Newton’sche Axiome; Kräftebilanzen auch mit Reibung“ (Master liegen in LK-Block „Kräfte“). | 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80 |
| `st-ph-qea-mechanik-kraefte-zerlegung` | Vektorielle Addition und Zerlegung von Kräften, geneigte Ebene, Reibung | `physik-erg:ph-erg-ostmw-kraefte-zerlegung-schiefe-ebene` (gesperrt bis Freigabe) | Lücke: Kräftezerlegung/geneigte Ebene mit Reibung; passender Master k10:lb1n-superposition ist in Jg 9 genutzt (ggf. allowRepeat im Folgeplan). | 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80 |
| `st-ph-qea-mechanik-kinematik` | Kinematik: Ort, Geschwindigkeit, Beschleunigung, Bewegungsgleichungen | `physik-jgs-11-lk:ph-j11lk-lb2-ort`<br>`physik-jgs-11-lk:ph-j11lk-lb2-kinematik`<br>`physik-jgs-11-lk:ph-j11lk-lb2-geschwindigkeit`<br>`physik-jgs-11-lk:ph-j11lk-lb2-beschleunigung`<br>`physik-jgs-11-lk:ph-j11lk-lb2-gleichungen` | Wissensbestand „Bewegungsgesetze … mit Anfangsbedingungen unter Nutzung der Infinitesimalrechnung“. | 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80 |
| `st-ph-qea-mechanik-wurf` | Senkrechter und waagerechter Wurf, Bahnkurven | `physik-jgs-11-lk:ph-j11lk-lb5-wurf`<br>`physik-jgs-11-lk:ph-j11lk-lb5-bahn` | Wissensbestand „ungestörte Überlagerung von Bewegungen (senkrechter und waagerechter Wurf)“. Master „Schräger Wurf“ geht darüber hinaus. | 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80 |
| `st-ph-qea-mechanik-kreisbewegung` | Gleichförmige Kreisbewegung und Zentripetalkraft | `physik-jgs-11-lk:ph-j11lk-lb5-kreis`<br>`physik-jgs-11-lk:ph-j11lk-lb5-kurven`<br>`physik-jgs-11-lk:ph-j11lk-lb5-zentripetal` | Sachkompetenz „gleichförmige Kreisbewegung als gleichmäßig beschleunigte Bewegung in verschiedenen Bezugssystemen“. | 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80 |
| `st-ph-qea-mechanik-energie-arbeit` | Energieerhaltung, mechanische Arbeit und Bilanzgleichungen | `physik-jgs-11-lk:ph-j11lk-lb1-energie`<br>`physik-jgs-11-lk:ph-j11lk-lb1-arbeit-energie` | Wissensbestand „Energieerhaltungssatz; mechanische Arbeit: Arten, Bilanzgleichungen mit Reibung, F(s)-Diagramm“. | 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80 |
| `st-ph-qea-mechanik-impuls-stoss` | Impuls, Impulserhaltung und zentrale Stöße | `physik-jgs-11-lk:ph-j11lk-lb1-impuls`<br>`physik-jgs-11-lk:ph-j11lk-lb1-erhaltung`<br>`physik-jgs-11-lk:ph-j11lk-lb1-stoss` | Wissensbestand „Impuls und Impulserhaltung; zentrale elastische und unelastische Stöße“. | 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80 |
| `st-ph-qea-mechanik-beschleunigte-systeme` | Beschleunigte Bezugssysteme, Relativbewegungen | `physik-erg:ph-erg-ostmw-beschleunigte-bezugssysteme` (gesperrt bis Freigabe) | Lücke: „Inertialsysteme und beschleunigte Systeme; Relativbewegungen“; kein Master. | 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80 |
| **Elektrisches Feld** (`st-ph-qea-efeld`) | | | | 3.6.2 KSP „Elektrisches Feld“, S. 81–82 |
| `st-ph-qea-efeld-ladung-feld` | Elektrische Ladung, Feldlinien, Feldstärke, Coulomb’sches Gesetz | `physik-jgs-11-lk:ph-j11lk-lb7-ladung`<br>`physik-jgs-11-lk:ph-j11lk-lb7-efeld`<br>`physik-jgs-11-lk:ph-j11lk-lb7-feldstaerke`<br>`physik-jgs-11-lk:ph-j11lk-lb7-linien` | Wissensbestand „elektrostatisches Feld: Feldlinien, Feldstärke, Coulomb’sches Gesetz“ (Coulomb-Anteil prüfen). | 3.6.2 KSP „Elektrisches Feld“, S. 81–82 |
| `st-ph-qea-efeld-potenzial` | Potenzial und Spannung als Potenzialdifferenz | `physik-jgs-11-lk:ph-j11lk-lb7-potential` | Wissensbestand „Potenzial, Spannung als Potenzialdifferenz; Arbeit im homogenen und radialen Feld“. | 3.6.2 KSP „Elektrisches Feld“, S. 81–82 |
| `st-ph-qea-efeld-plattenkondensator` | Plattenkondensator: Feld, Kapazität, Energie | `physik-jgs-11-lk:ph-j11lk-lb7-platten` | Wissensbestand „Plattenkondensator: Struktur des Feldes, Kapazität, Energie des Feldes“. | 3.6.2 KSP „Elektrisches Feld“, S. 81–82 |
| `st-ph-qea-efeld-ladekurve` | Auf- und Entladung eines Kondensators | `physik-jgs-11-gk:ph-j11gk-lb3-laden` | allowRepeat: Lehrplan eA S. 82: „Auf- und Entladung eines Kondensators“, verbindliches Experiment „Lade- oder Entladekurve“ – gleicher Inhalt wie gA (S. 61). | 3.6.2 KSP „Elektrisches Feld“, S. 81–82 |
| `st-ph-qea-efeld-teilchen-querfeld` | Bewegung von Ladungsträgern im elektrischen Feld, Anwendungen | `physik-jgs-11-lk:ph-j11lk-lb9-efeld`<br>`physik-jgs-11-gk:ph-j11gk-lb4-ablenkung`<br>`physik-jgs-11-gk:ph-j11gk-lb4-anwendung` | Wissensbestand „Bewegung von Ladungsträgern im elektrischen Feld; Anwendungen: Elektronenstrahlröhre und Linearbeschleuniger“. | 3.6.2 KSP „Elektrisches Feld“, S. 81–82 |
| `st-ph-qea-efeld-elementarladung` | Bestimmung der Elementarladung (Millikan-Versuch) | `physik-jgs-11-gk:ph-j11gk-lb4-millikan`<br>`physik-jgs-11-gk:ph-j11gk-lbw-e` | Wissensbestand „Bestimmung der Elementarladung: Millikan-Versuch“ (nur eA). | 3.6.2 KSP „Elektrisches Feld“, S. 81–82 |
| **Magnetisches Feld** (`st-ph-qea-bfeld`) | | | | 3.6.2 KSP „Magnetisches Feld“, S. 83–84 |
| `st-ph-qea-bfeld-magnetfeld` | Magnetfeld: Dauermagnet, Leiter, Spule, Feldlinienbilder | `physik-jgs-11-lk:ph-j11lk-lb8-magnet`<br>`physik-jgs-11-lk:ph-j11lk-lb8-mfeld`<br>`physik-jgs-11-lk:ph-j11lk-lb8-linien` | Wissensbestand „magnetisches Feld: Dauermagnet, Erdmagnetfeld, Leiter, Spule; Feldformen, Feldlinienbilder“. Leiter-/Spulenmaster sind in Jg 7/8. | 3.6.2 KSP „Magnetisches Feld“, S. 83–84 |
| `st-ph-qea-bfeld-spulenfeld` | Homogenes Feld und Flussdichte einer stromdurchflossenen Spule | `physik-erg:ph-erg-ostem-spulenfeld` (gesperrt bis Freigabe) | Lücke: „homogenes magnetisches Feld und magnetische Flussdichte einer Spule“; passende Master j11lk:lb8-spule in Jg 7/8 genutzt. | 3.6.2 KSP „Magnetisches Feld“, S. 83–84 |
| `st-ph-qea-bfeld-lorentz` | Lorentzkraft F = q·(v × B), Bahnen im Magnetfeld | `physik-jgs-11-lk:ph-j11lk-lb9-lorentz`<br>`physik-jgs-11-lk:ph-j11lk-lb9-teilchen`<br>`physik-jgs-11-lk:ph-j11lk-lb9-bahn` | Wissensbestand „Lorentzkraft; Bewegung von Ladungsträgern im homogenen Magnetfeld“. | 3.6.2 KSP „Magnetisches Feld“, S. 83–84 |
| `st-ph-qea-bfeld-hall-spezifische-ladung` | Hall-Effekt und spezifische Ladung des Elektrons | `physik-erg:ph-erg-ostem-hall-effekt`, `physik-erg:ph-erg-ostem-spezifische-ladung` (gesperrt bis Freigabe) | Lücke: „Hall-Effekt; Bestimmung der spezifischen Ladung eines Elektrons“; kein Master. | 3.6.2 KSP „Magnetisches Feld“, S. 83–84 |
| `st-ph-qea-bfeld-massenspektrograph` | Massenspektrograph | `physik-jgs-11-lk:ph-j11lk-lb9-anwendung` | Wissensbestand „Massenspektrograph“. | 3.6.2 KSP „Magnetisches Feld“, S. 83–84 |
| **Elektromagnetische Induktion** (`st-ph-qea-induktion`) | | | | 3.6.2 KSP „Elektromagnetische Induktion“, S. 85 |
| `st-ph-qea-induktion-induktionsgesetz` | Induktionsgesetz (differenziell) und magnetischer Fluss | `physik-jgs-11-lk:ph-j11lk-lb10-fluss`<br>`physik-jgs-11-lk:ph-j11lk-lb10-induktion`<br>`physik-jgs-11-lk:ph-j11lk-lb10-induktionsspannung`<br>`physik-jgs-11-lk:ph-j11lk-lb10-em-feld` | Wissensbestand „Induktionsgesetz in differenzieller Form; magnetischer Fluss“. | 3.6.2 KSP „Elektromagnetische Induktion“, S. 85 |
| `st-ph-qea-induktion-lenz-wirbel` | Lenz’sche Regel und Wirbelströme | `physik-jgs-11-lk:ph-j11lk-lb10-lenz`<br>`physik-jgs-11-lk:ph-j11lk-lb10-wirbelstrom` | Wissensbestand „Lenz’sche Regel; Wirbelströme“. | 3.6.2 KSP „Elektromagnetische Induktion“, S. 85 |
| `st-ph-qea-induktion-generator-transformator` | Generator und Transformator | `physik-jgs-11-lk:ph-j11lk-lb10-generator`<br>`physik-jgs-11-lk:ph-j11lk-lb10-transformator` | Wissensbestand „Generatorprinzip; Transformator: Spannungs- und Stromstärkeübersetzung, Rückwirkung bei Belastung“. | 3.6.2 KSP „Elektromagnetische Induktion“, S. 85 |
| `st-ph-qea-induktion-selbstinduktion` | Selbstinduktion, Induktivität und Energie des Magnetfeldes | `physik-jgs-11-gk:ph-j11gk-lb5-selbstinduktion` | Wissensbestand „Spule und Induktion: Selbstinduktion, Induktivität, Energie des magnetischen Feldes, Ein- und Ausschaltvorgang“ (nur eA). | 3.6.2 KSP „Elektromagnetische Induktion“, S. 85 |
| **Wechselstromwiderstände und elektromagnetische Schwingungen** (`st-ph-qea-wechselstrom`) | | | | 3.6.2 KSP „Wechselstromwiderstände und elektromagnetische Schwingungen“, S. 86 |
| `st-ph-qea-wechselstrom-wechselstromkreis` | Wechselstromkreis: Momentan- und Effektivwerte | `physik-erg:ph-erg-ostem-wechselstromkreis-effektivwerte` (gesperrt bis Freigabe) | Lücke: Wechselstromkreis, zeitlicher Verlauf, Momentan-/Effektivwerte; kein Master (k9:lb2-generator in Jg 9). | 3.6.2 KSP „Wechselstromwiderstände und elektromagnetische Schwingungen“, S. 86 |
| `st-ph-qea-wechselstrom-wechselstromwiderstaende` | Induktiver und kapazitiver Widerstand, Zeigerdiagramm | `physik-erg:ph-erg-ostem-wechselstromwiderstaende-zeiger` (gesperrt bis Freigabe) | Lücke: Wechselstromwiderstände XL, XC, Phasenbeziehungen; kein Master. | 3.6.2 KSP „Wechselstromwiderstände und elektromagnetische Schwingungen“, S. 86 |
| `st-ph-qea-wechselstrom-schwingkreis` | Elektromagnetische Schwingungen im idealen Schwingkreis (Thomson-Gleichung) | `physik-jgs-12-lk:ph-j12lk-lb1-lc`<br>`physik-jgs-12-lk:ph-j12lk-lb1-energieumsatz` | Wissensbestand „ideale Schwingkreis, Thomson’sche Schwingungsgleichung; Energieumsatz“. | 3.6.2 KSP „Wechselstromwiderstände und elektromagnetische Schwingungen“, S. 86 |
| **Spezielle Relativitätstheorie** (`st-ph-qea-relativitaet`) | | | | 3.6.2 KSP „Spezielle Relativitätstheorie“, S. 87–88 |
| `st-ph-qea-relativitaet-galilei-michelson` | Galilei’sches Relativitätsprinzip, Ätherhypothese, Michelson-Experiment | `physik-erg:ph-erg-ostem-relativitaet-galilei-michelson` (gesperrt bis Freigabe) | Lücke: Galilei-Transformation, Michelson-Experiment; kein Master. | 3.6.2 KSP „Spezielle Relativitätstheorie“, S. 87–88 |
| `st-ph-qea-relativitaet-postulate` | Einstein-Postulate und Relativität der Gleichzeitigkeit | `physik-jgs-11-lk:ph-j11lk-lb6-postulate`<br>`physik-jgs-11-lk:ph-j11lk-lb6-relativitaet`<br>`physik-jgs-11-lk:ph-j11lk-lb6-c`<br>`physik-jgs-11-gk:ph-j11gk-lbw-relativitaet` | Wissensbestand „Einsteinpostulate; Relativität der Zeit, Uhrensynchronisation, Gleichzeitigkeit“. | 3.6.2 KSP „Spezielle Relativitätstheorie“, S. 87–88 |
| `st-ph-qea-relativitaet-zeitdilatation` | Zeitdilatation und Eigenzeit | `physik-jgs-11-lk:ph-j11lk-lb6-zeit` | Wissensbestand „Zeitdilatation und Eigenzeit; Lorentz-Faktor“. | 3.6.2 KSP „Spezielle Relativitätstheorie“, S. 87–88 |
| `st-ph-qea-relativitaet-laengenkontraktion` | Längenkontraktion | `physik-jgs-11-lk:ph-j11lk-lb6-laenge` | Wissensbestand „Längenkontraktion“. | 3.6.2 KSP „Spezielle Relativitätstheorie“, S. 87–88 |
| `st-ph-qea-relativitaet-masse-energie` | Relativistische Masse, Energie-Masse-Beziehung | `physik-erg:ph-erg-ostem-relativistische-masse-energie` (gesperrt bis Freigabe) | Lücke: relativistische Massenzunahme, Ruheenergie, Energie-Masse-Beziehung, Teilchenbeschleuniger; kein Master. | 3.6.2 KSP „Spezielle Relativitätstheorie“, S. 87–88 |
| **Eigenschaften von Quantenobjekten** (`st-ph-qea-quantenobjekte`) | | | | 3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90 |
| `st-ph-qea-quantenobjekte-photoeffekt` | Photoeffekt und Photonenhypothese | `physik-jgs-12-lk:ph-j12lk-lb4-photo` | Wissensbestand „Photoeffekt, Deutung nach Einstein, Photonenhypothese“. | 3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90 |
| `st-ph-qea-quantenobjekte-photonen` | Photonen: Energie, Impuls, Spektrum | `physik-jgs-12-lk:ph-j12lk-lb4-photon`<br>`physik-jgs-12-lk:ph-j12lk-lb4-photonengas` | Wissensbestand „Energie und Impuls von Photonen“. | 3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90 |
| `st-ph-qea-quantenobjekte-planck-experiment` | Experiment: Planck’sches Wirkungsquantum | `physik-erg:ph-erg-ostem-planck-experiment-gegenfeld` (gesperrt bis Freigabe) | Lücke: verbindliches Experiment Planck’sches Wirkungsquantum; Master j11gk:lbw-konstanten ist in gA genutzt. | 3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90 |
| `st-ph-qea-quantenobjekte-materiewellen` | Welleneigenschaften von Elektronen: de Broglie, Elektronenbeugung, Jönsson | `physik-jgs-12-lk:ph-j12lk-lb4-debroglie`<br>`physik-jgs-12-lk:ph-j12lk-lb4-dualismus` | Wissensbestand „de Broglie-Beziehung; Beugung in der Elektronenbeugungsröhre; Jönsson“. | 3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90 |
| `st-ph-qea-quantenobjekte-compton` | Compton-Effekt | `physik-jgs-12-gk:ph-j12gk-lb3-compton` | Wissensbestand „Wechselwirkung von Photonen und Elektronen beim Compton-Effekt“ (nur eA). Master GK 12. | 3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90 |
| `st-ph-qea-quantenobjekte-unbestimmtheit` | Unbestimmtheitsrelation (Heisenberg) | `physik-jgs-12-lk:ph-j12lk-lb4-heisenberg`<br>`physik-jgs-12-lk:ph-j12lk-lb4-unschaerfe`<br>`physik-jgs-12-gk:ph-j12gk-lb3-unschaerfe` | Wissensbestand „Ort-Impuls-Unbestimmtheit; Unbestimmtheitsrelation von Heisenberg“. | 3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90 |
| `st-ph-qea-quantenobjekte-quantentheorie` | Wesenszüge der Quantentheorie, Wellenfunktion, Delayed-Choice, Mach-Zehnder | `physik-jgs-12-lk:ph-j12lk-lb4-quanten` + `physik-erg:ph-erg-ostem-quantenobjekte-wellenfunktion-machzehnder` (gesperrt bis Freigabe, nicht eingemischt) | Wissensbestand „Wesenszüge der Quantentheorie; stochastische Deutung mit Betragsquadrat der Wellenfunktion; Verschränkung/Nichtlokalität“. Master deckt nur den Überblick, Delayed-Choice/Mach-Zehnder fehlen (teilweise). | 3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90 |
| **Quantenphysikalisches Atommodell** (`st-ph-qea-atommodell`) | | | | 3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92 |
| `st-ph-qea-atommodell-potenzialtopf` | Eindimensionaler Potenzialtopf | `physik-erg:ph-erg-ostem-potenzialtopf` (gesperrt bis Freigabe) | Lücke: „Modell eindimensionaler Potenzialtopf und seine Grenzen“; kein Master. | 3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92 |
| `st-ph-qea-atommodell-atommodelle` | Atommodelle (Rutherford, Bohr) und Energiestufenmodell | `physik-jgs-12-lk:ph-j12lk-lb5-rutherford`<br>`physik-jgs-12-lk:ph-j12lk-lb5-bohr`<br>`physik-jgs-12-lk:ph-j12lk-lb5-atom`<br>`physik-jgs-12-lk:ph-j12lk-lb5-niveaus` | Wissensbestand „qualitative Betrachtung eines quantenmechanischen Atommodells: Energiestufenmodell, Energiewerte für Wasserstoff“. | 3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92 |
| `st-ph-qea-atommodell-orbitale` | Orbitale, Quantenzahlen und Pauli-Prinzip | `physik-erg:ph-erg-ostem-orbitale-quantenzahlen` (gesperrt bis Freigabe) | Lücke: „Klassifizierung der Orbitale durch Quantenzahlen; Ausblick Mehrelektronensysteme, Pauli-Prinzip“; kein Master. | 3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92 |
| `st-ph-qea-atommodell-emission-absorption` | Emission und Absorption, Entstehung von Linienspektren | `physik-jgs-12-lk:ph-j12lk-lb5-anregung`<br>`physik-jgs-12-lk:ph-j12lk-lb5-linienspektrum` | Wissensbestand „Emission und Absorption; Veranschaulichung im Energieniveauschema; Entstehung von Linienspektren“. | 3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92 |
| `st-ph-qea-atommodell-franck-hertz` | Franck-Hertz-Experiment | `physik-jgs-12-lk:ph-j12lk-lb5-franck-hertz`<br>`physik-jgs-12-gk:ph-j12gk-lb4-franck-hertz` | Wissensbestand „Franck-Hertz-Experiment“ (nur eA). | 3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92 |
| `st-ph-qea-atommodell-roentgenspektrum` | Kontinuierliches und diskretes Röntgenspektrum | `physik-erg:ph-erg-ostem-roentgenspektrum` (gesperrt bis Freigabe) | Lücke: „Entstehung des kontinuierlichen und diskreten Röntgenspektrums“; kein Master. | 3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92 |
| **Experimentalpraktikum** (`st-ph-qea-praktikum`) | | | | 3.6.2 KSP „Experimentalpraktikum“, S. 93–94 |
| `st-ph-qea-praktikum-planen` | Hypothesen aufstellen und Experimente planen | `physik-jgs-11-lk:ph-j11lk-lb11-planung`<br>`physik-jgs-11-lk:ph-j11lk-lb3p-planen` | S. 93: „Zu gegebenen Problemstellungen Hypothesen aufstellen und Experimente zu ihrer Überprüfung planen“. | 3.6.2 KSP „Experimentalpraktikum“, S. 93–94 |
| `st-ph-qea-praktikum-messen` | Messen, Messwerterfassung mit Sensoren und Kalibrierung | `physik-jgs-11-lk:ph-j11lk-lb11-messung`<br>`physik-jgs-11-lk:ph-j11lk-lb3p-messen`<br>`physik-jgs-11-lk:ph-j11lk-lb3p-foto`<br>`physik-jgs-11-lk:ph-j11lk-lbw-messen`<br>`physik-jgs-11-lk:ph-j11lk-lbw-kalibrierung` | S. 93: „Messwerterfassung mit Sensoren und Auswertung mithilfe des Computers“. | 3.6.2 KSP „Experimentalpraktikum“, S. 93–94 |
| `st-ph-qea-praktikum-auswerten` | Auswertung, Diagramme und Modellvergleich | `physik-jgs-11-lk:ph-j11lk-lb11-auswertung`<br>`physik-jgs-11-lk:ph-j11lk-lb3p-auswerten`<br>`physik-jgs-11-lk:ph-j11lk-lb3p-modell` | S. 93: „aus Messwerten mathematische Zusammenhänge ableiten; Phänomene modellieren“. | 3.6.2 KSP „Experimentalpraktikum“, S. 93–94 |
| `st-ph-qea-praktikum-unsicherheit` | Messunsicherheiten und Fehlerdiskussion | `physik-jgs-11-lk:ph-j11lk-lb11-unsicherheit`<br>`physik-jgs-11-lk:ph-j11lk-lb3p-fehler` | S. 93: „Messunsicherheiten als Teil des Messergebnisses“. | 3.6.2 KSP „Experimentalpraktikum“, S. 93–94 |
| `st-ph-qea-praktikum-bericht` | Praktikumsbericht und Präsentation | `physik-jgs-11-lk:ph-j11lk-lb11-praktikum`<br>`physik-jgs-11-lk:ph-j11lk-lb11-bericht` | S. 94: „Vorgehen und Ergebnisse von Experimenten in verschiedenen Formen darstellen“. | 3.6.2 KSP „Experimentalpraktikum“, S. 93–94 |
| `st-ph-qea-praktikum-beispielexperimente` | Beispielexperimente: Federkonstante/Eigenfrequenz, Fall mit Luftreibung | `physik-jgs-11-lk:ph-j11lk-lb3p-kraftmesser`<br>`physik-jgs-11-lk:ph-j11lk-lb3p-luftreibung` | S. 93: „Zusammenhänge zwischen physikalischen Größen (z. B. Federkonstante und Eigenfrequenz)“; Fallbeschleunigung. | 3.6.2 KSP „Experimentalpraktikum“, S. 93–94 |
| **Aufgabenpraktikum** (`st-ph-qea-aufgabenpraktikum`) | | | | 3.6.2 KSP „Aufgabenpraktikum“, S. 95–96 |
| `st-ph-qea-aufgabenpraktikum-modelle-simulation` | Modellbildung, Idealisierung und Simulation | `physik-jgs-11-lk:ph-j11lk-lb4-modell`<br>`physik-jgs-11-lk:ph-j11lk-lb4-annahmen`<br>`physik-jgs-11-lk:ph-j11lk-lb4-grenzen`<br>`physik-jgs-11-lk:ph-j11lk-lb4-simulation`<br>`physik-jgs-11-lk:ph-j11lk-lb4-numerisch` | S. 96: „Reduktion der Komplexität (Vereinfachung und Idealisierung); Auswahl von Modellen“. | 3.6.2 KSP „Aufgabenpraktikum“, S. 95–96 |
| `st-ph-qea-aufgabenpraktikum-anwendungsprobleme` | Anwendungsprobleme: Energie-/Impulsbilanzen, Kraftansätze (Fahren, Bremsen) | `physik-jgs-11-lk:ph-j11lk-lbw-fahren`<br>`physik-jgs-11-lk:ph-j11lk-lbw-bremsen` | S. 96: Lösungsstrategien „Energie- und Impulsbilanzen; Kraftansätze“; Kontext Straßenverkehr (Bewertungskompetenz „Stoßvorgänge im Straßenverkehr“). | 3.6.2 KSP „Aufgabenpraktikum“, S. 95–96 |

## 4. Fehlende Inhalte (Platzhalter) – 45

Pack-Themen ohne passenden Master (`sources: []`). Speist den Folgeplan „neue Aufgaben/Generatoren“. Lehrplanreferenz = Abschnitt/KSP/Seite im PDF.


**Klasse 6 (Schuljahrgang 6)**

- `st-ph-k6-naturwiss-teilgebiete` – Teilgebiete der Physik (3.2 KSP „Die Naturwissenschaft Physik“, S. 25): Zuordnung von Alltagsphänomenen zu Teilgebieten; kein Master. Wissensbestand „Teilgebiete der Physik“. Ergänzung: `physik-erg:ph-erg-wahl-einblick-physik-teilgebiete` (gesperrt bis Freigabe).
- `st-ph-k6-naturwiss-messen-laenge-zeit` – Messen von Längen und Zeiten (3.2 KSP „Die Naturwissenschaft Physik“, S. 25): verbindliches Schülerexperiment „Bestimmung von Längen und Zeiten“, Messgeräte auswählen, Plausibilität; kein Master. Ergänzung: `physik-erg:ph-erg-wahl-messen-laengen-zeiten` (gesperrt bis Freigabe).
- `st-ph-k6-strahlenoptik-hohlspiegel-diffus` – Hohlspiegel und diffuse Reflexion (3.2 KSP „Strahlenoptik“, S. 26–27): Wissensbestand „Reflexion … Hohlspiegel, diffuse Reflexion“; kein Master. Ergänzung: `physik-erg:ph-erg-optik-hohlspiegel-diffuse-reflexion` (gesperrt bis Freigabe).
- `st-ph-k6-koerper-stoffe` – Reinstoffe, Stoffgemische und Stoffeigenschaften (3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29): „Reinstoffe und Stoffgemische unterscheiden; typische Stoffeigenschaften“; kein Master. Ergänzung: `physik-erg:ph-erg-mech-stoffe-stoffeigenschaften` (gesperrt bis Freigabe).
- `st-ph-k6-koerper-durchschnitt` – Durchschnitts- und Momentangeschwindigkeit, ungleichförmige Bewegung (3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29): „Durchschnittsgeschwindigkeiten bei ungleichförmigen Bewegungen berechnen“; kein Master (K9 lb3-gleichfoermig in Jg 9 genutzt). Ergänzung: `physik-erg:ph-erg-mech-durchschnitt-momentan-gym` (gesperrt bis Freigabe).
- `st-ph-k6-magnetismus-erdmagnetfeld` – Magnetfeld der Erde und Kompass (3.2 KSP „Magnetismus“, S. 32): „Magnetfeld der Erde, Kompass“; kein Master. Ergänzung: `physik-erg:ph-erg-elek-erdmagnetfeld-kompass` (gesperrt bis Freigabe).

**Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang)**

- `st-ph-k78-kraefte-wechselwirkung` – Wechselwirkungen von Körpern und ihre Folgen (3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34): „Wechselwirkungen von Körpern und ihre Folgen“; kein Master auf Niveau 7/8. Ergänzung: `physik-erg:ph-erg-mech-wechselwirkung-folgen` (gesperrt bis Freigabe).
- `st-ph-k78-kraefte-arbeit` – Mechanische Arbeit W = F·s (3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34): „mechanische Arbeit für F∥s und F = konst“ berechnen; kein Master auf Niveau 7/8. Ergänzung: `physik-erg:ph-erg-energie-arbeit-gym78` (gesperrt bis Freigabe).
- `st-ph-k78-strom-stromwirkungen` – Wirkungen des elektrischen Stromes (Wärme, Licht, Magnetismus) (3.3 KSP „Elektrischer Strom und seine Wirkungen“, S. 35–36): „Wirkungen des Stromes (Wärme-, Licht-, magnetische Wirkung/Oersted-Versuch)“; kein Master. Ergänzung: `physik-erg:ph-erg-elek-stromwirkungen-oersted` (gesperrt bis Freigabe).
- `st-ph-k78-waerme-aggregatzustandsaenderungen` – Aggregatzustandsänderungen mit Wärmezu- und -abfuhr (3.3 KSP „Wärme und Aggregatzustände“, S. 37–38): Lehrplan „ohne spezifische Größen“, Beispiele Natur/Technik (Nebel, Hagel). Kandidat k8:lb2-umwandlungswaerme rechnet mit spezifischer Umwandlungswärme (über Lehrplan) und wird bewusst nicht gemappt. Ergänzung: `physik-erg:ph-erg-waerme-aggregatzustandsaenderungen` (gesperrt bis Freigabe).
- `st-ph-k78-stromkreise-potenziometer` – Potenziometerschaltung (3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42): „Funktionsweise der Potenziometerschaltung“; kein Master. Ergänzung: `physik-erg:ph-erg-elek-potenziometer-spannungsteiler` (gesperrt bis Freigabe).
- `st-ph-k78-stromkreise-motor` – UVW-Regel, elektromotorisches Prinzip, Gleichstrommotor (3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42): UVW-Regel, elektromotorisches Prinzip, Gleichstrommotor, Energieflussdiagramm des Motors; kein Master. Ergänzung: `physik-erg:ph-erg-elek-uvw-regel-motor` (gesperrt bis Freigabe).

**Klasse 9 (Schuljahrgang 9)**

- `st-ph-k9-induktion-selbstinduktion` – Selbstinduktion (3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44): „Selbstinduktion als Rückwirkung des Magnetfeldes der Spule“; Master j11gk:lb5-selbstinduktion rechnet mit Induktivität (QP-Niveau) und ist der eA-Induktion zugeordnet. Ergänzung: `physik-erg:ph-erg-elek-selbstinduktion` (gesperrt bis Freigabe).
- `st-ph-k9-mechanik-punktmasse-bezugssystem` – Modell Punktmasse, Bezugssystem, Relativität der Bewegung (3.4 KSP „Mechanik der Punktmasse“, S. 45–46): „Modell Punktmasse; Bezugssystem; Relativität der Bewegung“; kein Master. Ergänzung: `physik-erg:ph-erg-mech-bezugssystem-gym` (gesperrt bis Freigabe).
- `st-ph-k9-mechanik-ueberlagerung` – Bewegungen mit Anfangsbedingungen, Überlagerung (Superposition) (3.4 KSP „Mechanik der Punktmasse“, S. 45–46): „Bewegungen mit Anfangsbedingungen; Überlagerung von Bewegungen“; kein Master auf Niveau Jg 9 (Würfe sind in Sachsen GK/LK 11). Ergänzung: `physik-erg:ph-erg-mech-anfangsbedingungen-ueberlagerung` (gesperrt bis Freigabe).

**Klasse 10 (Schuljahrgang 10, Einführungsphase)**

- `st-ph-k10-optik-fermat` – Fermat’sches Prinzip (qualitativ) (3.5 KSP „Geometrische Optik“, S. 47): „Fermat’sches Prinzip als grundlegendes Naturgesetz anschaulich beschreiben“; kein Master. Ergänzung: `physik-erg:ph-erg-ost10-fermat-prinzip` (gesperrt bis Freigabe).
- `st-ph-k10-gravitation-gravitationsfeld` – Gravitationsfeld und Gravitationsfeldstärke (Ortsfaktor g) (3.5 KSP „Gravitation“, S. 50): „Gravitationsfeld: homogen/radialsymmetrisch, Feldlinienmodell, Feldstärke als vektorielle Größe, g(r)-Diagramm“; kein Master. Ergänzung: `physik-erg:ph-erg-ost10-gravitationsfeld-ortsfaktor` (gesperrt bis Freigabe).
- `st-ph-k10-gravitation-satelliten` – 1. kosmische Geschwindigkeit und Satellitenbahnen (3.5 KSP „Gravitation“, S. 50): „1. kosmische Geschwindigkeit herleiten; geostationäre Satelliten und niedriger Erdorbit; Bahnformen“; kein Master. Ergänzung: `physik-erg:ph-erg-ost10-satelliten-kosmische-geschwindigkeit` (gesperrt bis Freigabe).
- `st-ph-k10-klimaphysik-stefan-boltzmann` – Stefan-Boltzmann-Gesetz und Strahlungsleistung der Erde (3.5 KSP „Klimaphysik“, S. 51–52): Stefan-Boltzmann-Gesetz P = σ·A·T⁴ exemplarisch anwenden; Solarkonstante (verbindliches Experiment); kein Master. Ergänzung: `physik-erg:ph-erg-ost10-stefan-boltzmann-erde` (gesperrt bis Freigabe).
- `st-ph-k10-klimaphysik-klimaschutz` – Klimaschutz und Ozeane als Wärme- und CO₂-Speicher (3.5 KSP „Klimaphysik“, S. 51–52): Bewertungskompetenzen Klimaschutzziele, Ozeane als Speicher; kein Master. Ergänzung: `physik-erg:ph-erg-ost10-klimaschutz-ozeane` (gesperrt bis Freigabe).

**Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA)**

- `st-ph-qga-mechanik-bezugssysteme` – Inertialsysteme und Relativbewegungen (3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55): „Inertialsysteme; Relativbewegungen“; kein Master. Ergänzung: `physik-erg:ph-erg-ostmw-inertialsysteme-relativbewegung` (gesperrt bis Freigabe).
- `st-ph-qga-mechanik-wurf-waagerecht` – Waagerechter Wurf (Bahngleichung, Wurfweite) (3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55): „für Würfe Bahngleichungen entwickeln und Wurfweite/-höhe ableiten“; verbindliches Experiment „Bahn eines Wurfes“; kein Master. Ergänzung: `physik-erg:ph-erg-ostmw-waagerechter-wurf` (gesperrt bis Freigabe).
- `st-ph-qga-mechanik-impuls` – Impuls und Impulserhaltung (3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55): „Impuls und Impulserhaltung“; kein GK-Master (LK-Master liegen in der eA-Mechanik). Ergänzung: `physik-erg:ph-erg-ostmw-impuls-erhaltung` (gesperrt bis Freigabe).
- `st-ph-qga-schwingungen-resonanz` – Erzwungene Schwingungen und Resonanz (3.6.1 KSP „Mechanische Schwingungen und Wellen“, S. 56–57): „erzwungene Schwingungen und Resonanz; Gefahren durch Resonanz“; kein GK-Master (LK-Resonanz ist in eA). Ergänzung: `physik-erg:ph-erg-ostmw-resonanz-erzwungene-schwingungen` (gesperrt bis Freigabe).
- `st-ph-qga-schwingungen-huygens-polarisation` – Huygens’sches Prinzip, Polarisation, stehende Wellen (3.6.1 KSP „Mechanische Schwingungen und Wellen“, S. 56–57): Huygens’sches Prinzip, lineare Polarisation, stehende Welle (Wellenlängenbestimmung); kein GK-Master. Ergänzung: `physik-erg:ph-erg-ostmw-huygens-stehende-wellen` (gesperrt bis Freigabe).
- `st-ph-qga-licht-dispersion-polarisation` – Dispersion, Polarisation, Streuung, Farben an dünnen Schichten (3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59): „Phänomene Dispersion, Polarisation, Streuung; Farben an dünnen Schichten“; kein Master (k10:lb3-dispersion ist in Jg 10 genutzt). Ergänzung: `physik-erg:ph-erg-ostmw-dispersion-streuung-ga`, `physik-erg:ph-erg-ostmw-polarisation-licht-ga`, `physik-erg:ph-erg-ostmw-farben-duenne-schichten` (gesperrt bis Freigabe).
- `st-ph-qga-bfeld-magnetfeld` – Magnetfelder von Dauermagneten, Leitern und Spulen, Erdmagnetfeld (3.6.1 KSP „Magnetisches Feld“, S. 62): Magnetfelder und Feldlinienbilder; GK-Master fehlt (LK-Master j11lk:lb8-* sind in Jg 7/8 und eA verteilt). Ergänzung: `physik-erg:ph-erg-ostem-magnetfeld-quellen` (gesperrt bis Freigabe).
- `st-ph-qga-bfeld-flussdichte` – Magnetische Flussdichte B = F/(I·l) (3.6.1 KSP „Magnetisches Feld“, S. 62): „magnetische Flussdichte B“; kein GK-Master. Ergänzung: `physik-erg:ph-erg-ostem-flussdichte-b` (gesperrt bis Freigabe).
- `st-ph-qga-atommodell-energiestufen` – Energiestufenmodell und Orbitale des Wasserstoffatoms (3.6.1 KSP „Quantenphysikalisches Atommodell“, S. 67–68): „Energiestufenmodell; Energiewerte für Wasserstoff; Orbitale als Nachweiswahrscheinlichkeiten“; kein GK-Master. Ergänzung: `physik-erg:ph-erg-ostem-energiestufen-wasserstoff` (gesperrt bis Freigabe).
- `st-ph-qga-praktikum-aufgabenpraktikum` – Aufgabenpraktikum: Lösungsstrategien (Bilanzen, Modelle, Nutzwertanalyse) (3.6.1 KSP „Experimentalpraktikum und Aufgabenpraktikum“, S. 69–72): S. 71–72: Aufgabenpraktikum, Lösungsstrategien (Kräfte-/Energiebilanzen, Idealisierung, Modellauswahl, Nutzwertanalyse); kein Master. Ergänzung: `physik-erg:ph-erg-wahl-aufgabenpraktikum-loesungsstrategien` (gesperrt bis Freigabe).

**Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA)**

- `st-ph-qea-wellen-polarisation` – Lineare Polarisation von Transversalwellen (3.6.2 KSP „Mechanische Wellen“, S. 75–76): „lineare Polarisation von Transversalwellen“; kein Master. Ergänzung: `physik-erg:ph-erg-ostmw-polarisation-transversalwellen` (gesperrt bis Freigabe).
- `st-ph-qea-licht-interferometer-schichten` – Interferometer, Farben an dünnen Schichten, Röntgenstrahlung (3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78): Aufbau/Funktion eines Interferometers; Farben an dünnen Schichten; Röntgenstrahlung; kein Master. Ergänzung: `physik-erg:ph-erg-ostmw-interferometer`, `physik-erg:ph-erg-ostmw-roentgenstrahlung-bragg` (gesperrt bis Freigabe).
- `st-ph-qea-licht-dispersion-polarisation` – Dispersion, Polarisation und Streuung des Lichtes (3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78): „Phänomene Dispersion, Polarisation und Streuung“; kein Master (k10:lb3-dispersion in Jg 10). Ergänzung: `physik-erg:ph-erg-ostmw-dispersion-streuung-ea`, `physik-erg:ph-erg-ostmw-polarisation-licht-ea` (gesperrt bis Freigabe).
- `st-ph-qea-mechanik-kraefte-zerlegung` – Vektorielle Addition und Zerlegung von Kräften, geneigte Ebene, Reibung (3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80): Kräftezerlegung/geneigte Ebene mit Reibung; passender Master k10:lb1n-superposition ist in Jg 9 genutzt (ggf. allowRepeat im Folgeplan). Ergänzung: `physik-erg:ph-erg-ostmw-kraefte-zerlegung-schiefe-ebene` (gesperrt bis Freigabe).
- `st-ph-qea-mechanik-beschleunigte-systeme` – Beschleunigte Bezugssysteme, Relativbewegungen (3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80): „Inertialsysteme und beschleunigte Systeme; Relativbewegungen“; kein Master. Ergänzung: `physik-erg:ph-erg-ostmw-beschleunigte-bezugssysteme` (gesperrt bis Freigabe).
- `st-ph-qea-bfeld-spulenfeld` – Homogenes Feld und Flussdichte einer stromdurchflossenen Spule (3.6.2 KSP „Magnetisches Feld“, S. 83–84): „homogenes magnetisches Feld und magnetische Flussdichte einer Spule“; passende Master j11lk:lb8-spule in Jg 7/8 genutzt. Ergänzung: `physik-erg:ph-erg-ostem-spulenfeld` (gesperrt bis Freigabe).
- `st-ph-qea-bfeld-hall-spezifische-ladung` – Hall-Effekt und spezifische Ladung des Elektrons (3.6.2 KSP „Magnetisches Feld“, S. 83–84): „Hall-Effekt; Bestimmung der spezifischen Ladung eines Elektrons“; kein Master. Ergänzung: `physik-erg:ph-erg-ostem-hall-effekt`, `physik-erg:ph-erg-ostem-spezifische-ladung` (gesperrt bis Freigabe).
- `st-ph-qea-wechselstrom-wechselstromkreis` – Wechselstromkreis: Momentan- und Effektivwerte (3.6.2 KSP „Wechselstromwiderstände und elektromagnetische Schwingungen“, S. 86): Wechselstromkreis, zeitlicher Verlauf, Momentan-/Effektivwerte; kein Master (k9:lb2-generator in Jg 9). Ergänzung: `physik-erg:ph-erg-ostem-wechselstromkreis-effektivwerte` (gesperrt bis Freigabe).
- `st-ph-qea-wechselstrom-wechselstromwiderstaende` – Induktiver und kapazitiver Widerstand, Zeigerdiagramm (3.6.2 KSP „Wechselstromwiderstände und elektromagnetische Schwingungen“, S. 86): Wechselstromwiderstände XL, XC, Phasenbeziehungen; kein Master. Ergänzung: `physik-erg:ph-erg-ostem-wechselstromwiderstaende-zeiger` (gesperrt bis Freigabe).
- `st-ph-qea-relativitaet-galilei-michelson` – Galilei’sches Relativitätsprinzip, Ätherhypothese, Michelson-Experiment (3.6.2 KSP „Spezielle Relativitätstheorie“, S. 87–88): Galilei-Transformation, Michelson-Experiment; kein Master. Ergänzung: `physik-erg:ph-erg-ostem-relativitaet-galilei-michelson` (gesperrt bis Freigabe).
- `st-ph-qea-relativitaet-masse-energie` – Relativistische Masse, Energie-Masse-Beziehung (3.6.2 KSP „Spezielle Relativitätstheorie“, S. 87–88): relativistische Massenzunahme, Ruheenergie, Energie-Masse-Beziehung, Teilchenbeschleuniger; kein Master. Ergänzung: `physik-erg:ph-erg-ostem-relativistische-masse-energie` (gesperrt bis Freigabe).
- `st-ph-qea-quantenobjekte-planck-experiment` – Experiment: Planck’sches Wirkungsquantum (3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90): verbindliches Experiment Planck’sches Wirkungsquantum; Master j11gk:lbw-konstanten ist in gA genutzt. Ergänzung: `physik-erg:ph-erg-ostem-planck-experiment-gegenfeld` (gesperrt bis Freigabe).
- `st-ph-qea-atommodell-potenzialtopf` – Eindimensionaler Potenzialtopf (3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92): „Modell eindimensionaler Potenzialtopf und seine Grenzen“; kein Master. Ergänzung: `physik-erg:ph-erg-ostem-potenzialtopf` (gesperrt bis Freigabe).
- `st-ph-qea-atommodell-orbitale` – Orbitale, Quantenzahlen und Pauli-Prinzip (3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92): „Klassifizierung der Orbitale durch Quantenzahlen; Ausblick Mehrelektronensysteme, Pauli-Prinzip“; kein Master. Ergänzung: `physik-erg:ph-erg-ostem-orbitale-quantenzahlen` (gesperrt bis Freigabe).
- `st-ph-qea-atommodell-roentgenspektrum` – Kontinuierliches und diskretes Röntgenspektrum (3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92): „Entstehung des kontinuierlichen und diskreten Röntgenspektrums“; kein Master. Ergänzung: `physik-erg:ph-erg-ostem-roentgenspektrum` (gesperrt bis Freigabe).

## 5. Ungenutzte Master-Themen – 32

**undefined** (2): `ph-k6-lbw-auge`, `ph-k6-lbw-daemmstoff`

**undefined** (1): `ph-k8-lb2-umwandlungswaerme`

**undefined** (3): `ph-k9-lb1-transistor`, `ph-k9-lb1-digital`, `ph-k9-lb2-kraftwerk`

**undefined** (13): `ph-k10-lb2-sonnensystem`, `ph-k10-lb2-kosmos`, `ph-k10-lb2-mond`, `ph-k10-lb2-jahreszeiten`, `ph-k10-lb2-lichtjahr`, `ph-k10-lb2-beobachtung`, `ph-k10-lb2-hrd`, `ph-k10-lb4-radio`, `ph-k10-lb4-antennen`, `ph-k10-lbw-medien`, `ph-k10-lbw-digital`, `ph-k10-lbw-fernsehen`, `ph-k10-lbw-pixel`

**undefined** (2): `ph-j11gk-lbw-exkursion`, `ph-j11gk-lbw-sicherheit`

**undefined** (2): `ph-j12gk-lbw-anwendungen`, `ph-j12gk-lbw-optik`

**undefined** (4): `ph-j11lk-lb1-drehimpuls`, `ph-j11lk-lb1-schwerpunkt`, `ph-j11lk-lb1-dreh-erhaltung`, `ph-j11lk-lbw-halbleiter`

**undefined** (5): `ph-j12lk-lb7-hs2`, `ph-j12lk-lbw-chaos`, `ph-j12lk-lbw-anfang`, `ph-j12lk-lbw-anwendungen`, `ph-j12lk-lbw-technik`

Gründe (Auswahl): Astronomie-Master (Sonnensystem, Mond, Jahreszeiten, HRD, Beobachtung, Lichtjahr, Kosmos) gehören zum separaten ST-Fachlehrplan Astronomie; Hertz’sche Wellen/Radio/Antennen, Medien/Digital/Fernsehen/Pixel (K10), Transistor/Digital-Logik (K9), Kraftwerke (K9) stehen nicht im ST-Physiklehrplan; Drehimpuls/Schwerpunkt, Entropie (2. Hauptsatz), Chaos und LK-Anwendungsthemen sind nicht Teil der ST-KSP; Transistor/Digital (K9) und LK-Halbleiter-Wahlbereich sind in ST nur über Diode/LED/Solarzelle abgedeckt; Exkursion/Sicherheit (GK 11) sind keine Lehrplaninhalte; `k8:lb2-umwandlungswaerme` rechnet mit spezifischer Umwandlungswärme, der Lehrplan 7/8 nennt „ohne spezifische Größen“ (S. 38).

## 6. Hinweise und Abweichungen

1. **allowRepeat (2):** `st-ph-k78-strom-efeld` (`k7:lb1-feldlinien`, Lehrplan S. 35 „das elektrische und das magnetische Feld vergleichen“; Master deckt beide Felder, Erstverwendung Jg 6 Magnetismus); `st-ph-qea-efeld-ladekurve` (`j11gk:lb3-laden`, Lehrplan S. 82 „Auf- und Entladung eines Kondensators“ identisch zu gA S. 61).
2. **Teilweise gedeckte Themen** (Master vorhanden, Lehrplaninhalt nur zum Teil): `st-ph-k6-naturwiss-groessen` (nur Masse), `st-ph-k6-strahlenoptik-brechung` (Totalreflexion qualitativ), `st-ph-k10-optik-lichtgeschwindigkeit-medien` (nur Vakuum-c), `st-ph-k78-stromkreise-arbeit-leistung` (P = U·I fehlt), `st-ph-qea-quantenobjekte-quantentheorie` (Delayed-Choice, Mach-Zehnder fehlen), `st-ph-qea-licht-em-welle`/`-interferenz`/`-wellenlaenge` (Master Sek-I-Niveau, eA-Vertiefung fehlt).
3. **Niveauabweichungen (Master höher/niedriger als Lehrplan-Jahrgang):** Jg 7/8 „Verhalten von Gasen“ ← LK-12-Thermodynamik (`j12lk:lb7-*`, `lbw-gas/-druck`; Niveau auf qualitativ + Simulation reduzieren); Jg 7/8 Elektromagnet ← LK 11 (`lb8-strom/-spule`); Jg 9 Energie ← GK 11 (`lb1-ekin/-epot/-reibung`); Jg 10 Radioaktivität ← GK/LK 12 (`lb4-*`, `lb6-*`); Jg 10 Sammellinse ← GK 12; gA Schwingungen/Wellen und eA Licht ← Sek-I-Master K10 (Niveau zu niedrig). Empfehlung: im Pack-Mapping je Thema `maxDifficulty`/Niveauhinweis setzen.
4. **Zuordnung gA ↔ eA:** Lehrplan-Inhalte sind in gA und eA weitgehend identisch (Spiralcurriculum); da jeder Master nur einmal vorkommen darf, erhält gA die GK-Master, eA die LK-Master. Wo der Lehrplan für beide dasselbe verlangt und nur ein Master existiert, ist eA-Thema Platzhalter oder (2×) allowRepeat – Kandidaten für allowRepeat im Folgeplan: `st-ph-qea-mechanik-kraefte-zerlegung` (`k10:lb1n-superposition`), `st-ph-qea-bfeld-spulenfeld` (`j11lk:lb8-spule`), `st-ph-qea-quantenobjekte-planck-experiment` (`j11gk:lbw-konstanten`), `st-ph-qga-bfeld-magnetfeld`.
5. **Sachsen-Anhalt-spezifisch:** Thermodynamik (Gase, 1. Hauptsatz, Otto-/Dieselmotor, Wärmepumpe) bereits in Jg 7/8; Mechanik der Punktmasse (Newton, gleichmäßig beschleunigte Bewegung, Energie, Kreisbewegung) in Jg 9; Klimaphysik in Jg 10 (Stefan-Boltzmann, Solarkonstante, Kippelemente); Spezielle Relativitätstheorie nur eA; Wellen/Quanten erst Qualifikationsphase.
6. **Doppeljahrgang 7/8:** Reihenfolge der KSP im Pack folgt der Lehrplan-Übersicht (S. 21); eine Aufteilung auf Klasse 7 und 8 gibt der Lehrplan nicht vor.
7. **Nicht abgedeckt:** zweistündiges Wahlpflichtfach (S. 97–106); Aufgabenpraktikum gA ohne Master.

## 7. Maschinenlesbar: Outline

```json
{
  "grades": [
    {
      "id": "st-physik-klasse-6",
      "title": "Klasse 6 (Schuljahrgang 6)",
      "areas": [
        {
          "id": "st-ph-k6-naturwiss",
          "title": "Die Naturwissenschaft Physik",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k6-naturwiss-teilgebiete",
              "title": "Teilgebiete der Physik",
              "keywords": [
                "Teilgebiete",
                "Alltagsphänomene"
              ]
            },
            {
              "id": "st-ph-k6-naturwiss-groessen",
              "title": "Physikalische Größen und Einheiten",
              "keywords": [
                "Länge",
                "Zeit",
                "Volumen",
                "Masse",
                "Temperatur"
              ]
            },
            {
              "id": "st-ph-k6-naturwiss-beobachten-vermuten",
              "title": "Beobachten, Vermutungen und Hypothesen",
              "keywords": [
                "Beobachtungskriterien",
                "Vermutung",
                "Hypothese"
              ]
            },
            {
              "id": "st-ph-k6-naturwiss-variablenkontrolle",
              "title": "Variablenkontrolle bei einfachen Experimenten",
              "keywords": [
                "Variablenkontrolle",
                "Variable"
              ]
            },
            {
              "id": "st-ph-k6-naturwiss-messen-laenge-zeit",
              "title": "Messen von Längen und Zeiten",
              "keywords": [
                "Messgerät",
                "Länge",
                "Zeit",
                "Plausibilität"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k6-strahlenoptik",
          "title": "Strahlenoptik",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k6-strahlenoptik-lichtquellen",
              "title": "Lichtquellen und Lichtausbreitung (Modell Lichtstrahl)",
              "keywords": [
                "Lichtquelle",
                "Lichtstrahl",
                "geradlinige Ausbreitung"
              ]
            },
            {
              "id": "st-ph-k6-strahlenoptik-absorption",
              "title": "Absorption und lichtdurchlässige Körper",
              "keywords": [
                "Absorption",
                "lichtdurchlässig",
                "lichtundurchlässig"
              ]
            },
            {
              "id": "st-ph-k6-strahlenoptik-schatten",
              "title": "Schatten, Kern- und Halbschatten, Finsternisse",
              "keywords": [
                "Schatten",
                "Kernschatten",
                "Halbschatten",
                "Sonnenfinsternis",
                "Mondfinsternis"
              ]
            },
            {
              "id": "st-ph-k6-strahlenoptik-reflexion",
              "title": "Reflexion und Reflexionsgesetz am ebenen Spiegel",
              "keywords": [
                "Reflexionsgesetz",
                "ebener Spiegel",
                "Winkelspiegel",
                "Periskop"
              ]
            },
            {
              "id": "st-ph-k6-strahlenoptik-hohlspiegel-diffus",
              "title": "Hohlspiegel und diffuse Reflexion",
              "keywords": [
                "Hohlspiegel",
                "diffuse Reflexion"
              ]
            },
            {
              "id": "st-ph-k6-strahlenoptik-brechung",
              "title": "Brechung und Brechungsgesetz (qualitativ), Totalreflexion qualitativ",
              "keywords": [
                "Brechung",
                "Brechungsgesetz",
                "Prisma",
                "Totalreflexion"
              ]
            },
            {
              "id": "st-ph-k6-strahlenoptik-sammellinse",
              "title": "Sammellinsen: Brennpunkt, Brennweite, Bildkonstruktion",
              "keywords": [
                "Sammellinse",
                "Brennpunkt",
                "Brennweite",
                "reelles Bild",
                "virtuelles Bild"
              ]
            },
            {
              "id": "st-ph-k6-strahlenoptik-weiten-bestimmen",
              "title": "Experiment: Brenn-, Bild- und Gegenstandsweite bestimmen",
              "keywords": [
                "Brennweite",
                "Bildweite",
                "Gegenstandsweite"
              ]
            },
            {
              "id": "st-ph-k6-strahlenoptik-kamera",
              "title": "Lochkamera, Fotoapparat und Bilder im Vergleich",
              "keywords": [
                "Lochkamera",
                "Fotoapparat",
                "Bildqualität",
                "Sensor"
              ]
            },
            {
              "id": "st-ph-k6-strahlenoptik-messwerte-auswerten",
              "title": "Messergebnisse in Tabellen und Diagrammen auswerten (Je-desto)",
              "keywords": [
                "Messreihe",
                "Diagramm",
                "Je-desto-Beziehung"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k6-koerper",
          "title": "Eigenschaften und Bewegung von Körpern und Teilchen",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k6-koerper-stoffe",
              "title": "Reinstoffe, Stoffgemische und Stoffeigenschaften",
              "keywords": [
                "Reinstoff",
                "Stoffgemisch",
                "Stoffeigenschaft"
              ]
            },
            {
              "id": "st-ph-k6-koerper-teilchenmodell",
              "title": "Aggregatzustände und Teilchenmodell",
              "keywords": [
                "Aggregatzustand",
                "Teilchenmodell",
                "Kohäsion"
              ]
            },
            {
              "id": "st-ph-k6-koerper-brown",
              "title": "Brown’sche Bewegung und Diffusion",
              "keywords": [
                "Brown’sche Bewegung",
                "Diffusion"
              ]
            },
            {
              "id": "st-ph-k6-koerper-volumen-masse",
              "title": "Volumen und Masse von Körpern",
              "keywords": [
                "Volumen",
                "Volumenbestimmung"
              ]
            },
            {
              "id": "st-ph-k6-koerper-dichte",
              "title": "Dichte berechnen und vergleichen",
              "keywords": [
                "Dichte",
                "Masse",
                "Volumen"
              ]
            },
            {
              "id": "st-ph-k6-koerper-bewegungsarten",
              "title": "Bewegung als Ortsveränderung, Bewegungsarten",
              "keywords": [
                "Bewegung",
                "Bezugspunkt",
                "Bewegungsarten"
              ]
            },
            {
              "id": "st-ph-k6-koerper-geschwindigkeit",
              "title": "Weg, Zeit, Geschwindigkeit und Einheiten",
              "keywords": [
                "Geschwindigkeit",
                "Weg",
                "Zeit",
                "Einheiten umrechnen"
              ]
            },
            {
              "id": "st-ph-k6-koerper-durchschnitt",
              "title": "Durchschnitts- und Momentangeschwindigkeit, ungleichförmige Bewegung",
              "keywords": [
                "Durchschnittsgeschwindigkeit",
                "ungleichförmig"
              ]
            },
            {
              "id": "st-ph-k6-koerper-wegzeit",
              "title": "Weg-Zeit-Diagramme",
              "keywords": [
                "s-t-Diagramm",
                "Diagramm"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k6-temperatur",
          "title": "Temperatur und Wärme",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k6-temperatur-thermometer",
              "title": "Temperatur, Thermometer und Temperaturskalen",
              "keywords": [
                "Temperatur",
                "Thermometer",
                "Celsius",
                "Kelvin",
                "Fahrenheit"
              ]
            },
            {
              "id": "st-ph-k6-temperatur-waermeuebertragung",
              "title": "Wärmequellen und Wärmeübertragung (Leitung, Strömung, Strahlung)",
              "keywords": [
                "Wärmeleitung",
                "Strömung",
                "Strahlung",
                "Wärmequelle"
              ]
            },
            {
              "id": "st-ph-k6-temperatur-ausdehnung",
              "title": "Längen- und Volumenänderung bei Temperaturänderung",
              "keywords": [
                "Wärmeausdehnung",
                "Volumenänderung"
              ]
            },
            {
              "id": "st-ph-k6-temperatur-aggregatzustandsaenderung",
              "title": "Aggregatzustandsänderungen",
              "keywords": [
                "Schmelzen",
                "Sieden",
                "Aggregatzustandsänderung"
              ]
            },
            {
              "id": "st-ph-k6-temperatur-anomalie",
              "title": "Anomalie des Wassers",
              "keywords": [
                "Anomalie",
                "Dichtemaximum"
              ]
            },
            {
              "id": "st-ph-k6-temperatur-temperaturverlauf",
              "title": "Zeitliche Temperaturverläufe erfassen",
              "keywords": [
                "Messreihe",
                "Temperaturverlauf"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k6-magnetismus",
          "title": "Magnetismus",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k6-magnetismus-dauermagnet",
              "title": "Dauermagnet, magnetische Stoffe, Pole",
              "keywords": [
                "Dauermagnet",
                "Nordpol",
                "Südpol",
                "magnetisierbar"
              ]
            },
            {
              "id": "st-ph-k6-magnetismus-magnetfeld",
              "title": "Magnetfeld und Feldlinienmodell",
              "keywords": [
                "Magnetfeld",
                "Feldlinien"
              ]
            },
            {
              "id": "st-ph-k6-magnetismus-erdmagnetfeld",
              "title": "Magnetfeld der Erde und Kompass",
              "keywords": [
                "Erdmagnetfeld",
                "Kompass",
                "Himmelsrichtung"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "st-physik-klasse-7-8",
      "title": "Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang)",
      "areas": [
        {
          "id": "st-ph-k78-kraefte",
          "title": "Kräfte und ihre Wirkungen",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k78-kraefte-kraft",
              "title": "Kraft als vektorielle Größe, Kraftpfeile",
              "keywords": [
                "Kraft",
                "Kraftpfeil",
                "Newton"
              ]
            },
            {
              "id": "st-ph-k78-kraefte-wechselwirkung",
              "title": "Wechselwirkungen von Körpern und ihre Folgen",
              "keywords": [
                "Wechselwirkung",
                "Kraftwirkung"
              ]
            },
            {
              "id": "st-ph-k78-kraefte-gewichtskraft",
              "title": "Gewichtskraft, Ortsfaktor und Masse",
              "keywords": [
                "Gewichtskraft",
                "Ortsfaktor",
                "Masse"
              ]
            },
            {
              "id": "st-ph-k78-kraefte-kraefte-addieren",
              "title": "Kräfte addieren und subtrahieren",
              "keywords": [
                "Kräfteaddition",
                "Resultierende"
              ]
            },
            {
              "id": "st-ph-k78-kraefte-hooke",
              "title": "Kraftmessung und Hooke’sches Gesetz",
              "keywords": [
                "Feder",
                "Hooke",
                "Kraftmesser"
              ]
            },
            {
              "id": "st-ph-k78-kraefte-hebel",
              "title": "Hebel und Hebelgesetz",
              "keywords": [
                "Hebel",
                "Hebelgesetz",
                "einseitig",
                "zweiseitig"
              ]
            },
            {
              "id": "st-ph-k78-kraefte-kraftumformend",
              "title": "Goldene Regel und kraftumformende Einrichtungen",
              "keywords": [
                "Goldene Regel",
                "Flaschenzug",
                "schiefe Ebene"
              ]
            },
            {
              "id": "st-ph-k78-kraefte-arbeit",
              "title": "Mechanische Arbeit W = F·s",
              "keywords": [
                "mechanische Arbeit",
                "Hubarbeit"
              ]
            },
            {
              "id": "st-ph-k78-kraefte-energie",
              "title": "Mechanische Energie und Energieerhaltungssatz der Mechanik",
              "keywords": [
                "Energieformen",
                "Energieerhaltung",
                "Umwandlung"
              ]
            },
            {
              "id": "st-ph-k78-kraefte-wirkungsgrad",
              "title": "Wirkungsgrad einer Anlage",
              "keywords": [
                "Wirkungsgrad",
                "nutzbare Arbeit"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k78-strom",
          "title": "Elektrischer Strom und seine Wirkungen",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k78-strom-elektrostatik",
              "title": "Statische Elektrizität: Ladung, Ladungstrennung, Entladung",
              "keywords": [
                "Ladung",
                "Ladungstrennung",
                "Blitz",
                "Elementarladung"
              ]
            },
            {
              "id": "st-ph-k78-strom-efeld",
              "title": "Elektrisches Feld, Feldlinien, Plattenkondensator-Feld",
              "keywords": [
                "elektrisches Feld",
                "Feldlinien",
                "Plattenkondensator"
              ]
            },
            {
              "id": "st-ph-k78-strom-stromkreis",
              "title": "Einfacher Stromkreis, Leiter und Nichtleiter, Schaltsymbole",
              "keywords": [
                "Stromkreis",
                "Leiter",
                "Isolator",
                "Schaltsymbol"
              ]
            },
            {
              "id": "st-ph-k78-strom-stromwirkungen",
              "title": "Wirkungen des elektrischen Stromes (Wärme, Licht, Magnetismus)",
              "keywords": [
                "Wärmewirkung",
                "Lichtwirkung",
                "Oersted"
              ]
            },
            {
              "id": "st-ph-k78-strom-sicherheit",
              "title": "Sicherheit im Umgang mit elektrischen Geräten, Kurzschluss",
              "keywords": [
                "Kurzschluss",
                "Sicherheit"
              ]
            },
            {
              "id": "st-ph-k78-strom-stromstaerke",
              "title": "Stromstärke und ihre Messung",
              "keywords": [
                "Stromstärke",
                "Ampere",
                "Amperemeter"
              ]
            },
            {
              "id": "st-ph-k78-strom-spannung",
              "title": "Spannung als Antrieb des Stromflusses, Spannungsquellen",
              "keywords": [
                "Spannung",
                "Volt",
                "Spannungsquelle"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k78-waerme",
          "title": "Wärme und Aggregatzustände",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k78-waerme-waerme-energie",
              "title": "Wärme, Wärmeenergie und Energieerhaltung",
              "keywords": [
                "Wärme",
                "thermische Energie",
                "thermodynamisches System"
              ]
            },
            {
              "id": "st-ph-k78-waerme-waermekapazitaet",
              "title": "Spezifische Wärmekapazität und Grundgleichung der Wärmelehre",
              "keywords": [
                "Wärmekapazität",
                "Q = c·m·ΔT"
              ]
            },
            {
              "id": "st-ph-k78-waerme-mischung",
              "title": "Wärmeaustausch und Mischungsexperiment",
              "keywords": [
                "Mischungstemperatur",
                "Wärmeaustausch",
                "Bilanz"
              ]
            },
            {
              "id": "st-ph-k78-waerme-aggregatzustandsaenderungen",
              "title": "Aggregatzustandsänderungen mit Wärmezu- und -abfuhr",
              "keywords": [
                "Schmelzen",
                "Verdampfen",
                "Kondensieren",
                "Erstarren",
                "Wetterphänomene"
              ]
            },
            {
              "id": "st-ph-k78-waerme-sonnenkollektor-treibhaus",
              "title": "Sonnenkollektor und Treibhaus (Wärmeübertragung)",
              "keywords": [
                "Sonnenkollektor",
                "Treibhaus",
                "Klima"
              ]
            },
            {
              "id": "st-ph-k78-waerme-messabweichungen",
              "title": "Zufällige und systematische Messabweichungen",
              "keywords": [
                "Messabweichung",
                "Messunsicherheit"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k78-druck",
          "title": "Druck und Auftrieb",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k78-druck-druck",
              "title": "Druck und Auflagedruck (p = F/A)",
              "keywords": [
                "Druck",
                "Auflagedruck",
                "Druckeinheiten"
              ]
            },
            {
              "id": "st-ph-k78-druck-druck-fluessigkeiten-gase",
              "title": "Druck in Flüssigkeiten und Gasen, Schweredruck",
              "keywords": [
                "Schweredruck",
                "Pascal",
                "Luftdruck",
                "Gasdruck",
                "Hydraulik"
              ]
            },
            {
              "id": "st-ph-k78-druck-auftrieb",
              "title": "Statischer Auftrieb und Archimedisches Gesetz",
              "keywords": [
                "Auftrieb",
                "Archimedes"
              ]
            },
            {
              "id": "st-ph-k78-druck-schwimmen",
              "title": "Sinken, Schweben, Steigen und Schwimmen",
              "keywords": [
                "Schwimmen",
                "Schweben",
                "Sinken",
                "Dichte"
              ]
            },
            {
              "id": "st-ph-k78-druck-ballon",
              "title": "Aufsteigen eines Ballons (Gesamtdichte)",
              "keywords": [
                "Ballon",
                "Gasdichte",
                "Gesamtdichte"
              ]
            },
            {
              "id": "st-ph-k78-druck-dynamischer-auftrieb",
              "title": "Dynamischer Auftrieb (Tragflächen, Windkraftanlagen)",
              "keywords": [
                "dynamischer Auftrieb",
                "Tragfläche",
                "Flugzeug"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k78-gase",
          "title": "Verhalten von Gasen und technische Anwendungen",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k78-gase-vielteilchen-gas",
              "title": "Vielteilchensystem Gas, Druck aus dem Teilchenmodell",
              "keywords": [
                "Gas",
                "Teilchenmodell",
                "Gasdruck"
              ]
            },
            {
              "id": "st-ph-k78-gase-zustandsaenderungen",
              "title": "Zustandsgrößen und Zustandsänderungen (p, V, T)",
              "keywords": [
                "Zustandsgröße",
                "isobar",
                "isochor",
                "isotherm",
                "ideales Gas"
              ]
            },
            {
              "id": "st-ph-k78-gase-hauptsatz",
              "title": "Volumenarbeit und 1. Hauptsatz der Thermodynamik",
              "keywords": [
                "Volumenarbeit",
                "1. Hauptsatz",
                "innere Energie"
              ]
            },
            {
              "id": "st-ph-k78-gase-verbrennungsmotor",
              "title": "Verbrennungsmotor (Otto-/Dieselmotor)",
              "keywords": [
                "Otto-Motor",
                "Dieselmotor",
                "Wirkungsgrad",
                "Energieflussdiagramm"
              ]
            },
            {
              "id": "st-ph-k78-gase-kuehlschrank",
              "title": "Kühlschrank und Wärmepumpe",
              "keywords": [
                "Kühlschrank",
                "Wärmepumpe"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k78-stromkreise",
          "title": "Stromkreise und Elektromagnetismus",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k78-stromkreise-widerstand",
              "title": "Elektrischer Widerstand (Teilchenmodell, R = U/I)",
              "keywords": [
                "Widerstand",
                "Ohm",
                "R = U/I"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-ohm",
              "title": "Ohm’sches Gesetz",
              "keywords": [
                "Ohm’sches Gesetz",
                "U ~ I"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-kennlinie",
              "title": "Kennlinie eines Bauelementes",
              "keywords": [
                "Kennlinie",
                "NTC",
                "PTC",
                "Bauelement"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-widerstandsgesetz",
              "title": "Widerstandsgesetz (Abhängigkeiten des Leiterwiderstandes)",
              "keywords": [
                "Widerstandsgesetz",
                "spezifischer Widerstand"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-reihenschaltung",
              "title": "Reihenschaltung von Widerständen",
              "keywords": [
                "Reihenschaltung",
                "Teilspannung"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-parallelschaltung",
              "title": "Parallelschaltung von Widerständen",
              "keywords": [
                "Parallelschaltung",
                "Teilstrom"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-schaltungen",
              "title": "Anwendungen von Reihen- und Parallelschaltung",
              "keywords": [
                "UND-Schaltung",
                "ODER-Schaltung",
                "Wechselschaltung",
                "Klingel"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-potenziometer",
              "title": "Potenziometerschaltung",
              "keywords": [
                "Potenziometer",
                "Spannungsteiler"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-arbeit-leistung",
              "title": "Elektrische Arbeit und elektrische Leistung",
              "keywords": [
                "elektrische Arbeit",
                "elektrische Leistung",
                "P = U·I"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-haushalt-energie",
              "title": "Energiebedarf im Haushalt, energiebewusstes Handeln",
              "keywords": [
                "Energiebedarf",
                "Leistung",
                "Zeitdauer",
                "Energie sparen"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-elektromagnet",
              "title": "Magnetfeld um stromdurchflossene Leiter und Spulen, Elektromagnet",
              "keywords": [
                "Oersted",
                "Spule",
                "Elektromagnet"
              ]
            },
            {
              "id": "st-ph-k78-stromkreise-motor",
              "title": "UVW-Regel, elektromotorisches Prinzip, Gleichstrommotor",
              "keywords": [
                "UVW-Regel",
                "Elektromotor",
                "Gleichstrommotor"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "st-physik-klasse-9",
      "title": "Klasse 9 (Schuljahrgang 9)",
      "areas": [
        {
          "id": "st-ph-k9-induktion",
          "title": "Elektromagnetische Induktion und Leitungsvorgänge",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k9-induktion-induktion",
              "title": "Induktionsgesetz, elektromagnetische Induktion, Lenz’sches Gesetz",
              "keywords": [
                "Induktion",
                "Induktionsspannung",
                "Lenz"
              ]
            },
            {
              "id": "st-ph-k9-induktion-selbstinduktion",
              "title": "Selbstinduktion",
              "keywords": [
                "Selbstinduktion",
                "Rückwirkung"
              ]
            },
            {
              "id": "st-ph-k9-induktion-generator",
              "title": "Wechselstromgenerator, Effektivwerte",
              "keywords": [
                "Generator",
                "Wechselspannung",
                "Effektivwert"
              ]
            },
            {
              "id": "st-ph-k9-induktion-transformator",
              "title": "Transformator (ideal, belastet)",
              "keywords": [
                "Transformator",
                "Übersetzungsverhältnis",
                "Hochspannung"
              ]
            },
            {
              "id": "st-ph-k9-induktion-energieversorgung",
              "title": "Energieübertragung und widerstandsfähige Energieversorgung",
              "keywords": [
                "Netz",
                "Energieverteilung",
                "Energieversorgung"
              ]
            },
            {
              "id": "st-ph-k9-induktion-leitung-metalle",
              "title": "Elektrische Leitungsvorgänge: Metalle (Leitungsmodell)",
              "keywords": [
                "Metallleitung",
                "Leitungsmodell",
                "Ladungsträger"
              ]
            },
            {
              "id": "st-ph-k9-induktion-halbleiter",
              "title": "Halbleiter: Dotierung und p-n-Übergang",
              "keywords": [
                "Halbleiter",
                "Dotierung",
                "pn-Übergang",
                "Grenzschicht"
              ]
            },
            {
              "id": "st-ph-k9-induktion-diode",
              "title": "Diode und Kennlinie eines Halbleiterbauelementes",
              "keywords": [
                "Diode",
                "Kennlinie",
                "Sperrrichtung"
              ]
            },
            {
              "id": "st-ph-k9-induktion-led",
              "title": "Leuchtdiode (LED) und Glühlampe im Vergleich",
              "keywords": [
                "LED",
                "Glühlampe",
                "Nachhaltigkeit"
              ]
            },
            {
              "id": "st-ph-k9-induktion-solarzelle",
              "title": "Solarzelle und Platzbedarf nachhaltiger Energieversorgung",
              "keywords": [
                "Solarzelle",
                "Windrad",
                "erneuerbare Energien"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k9-mechanik",
          "title": "Mechanik der Punktmasse",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k9-mechanik-punktmasse-bezugssystem",
              "title": "Modell Punktmasse, Bezugssystem, Relativität der Bewegung",
              "keywords": [
                "Punktmasse",
                "Bezugssystem",
                "Relativität"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-newton",
              "title": "Newton’sche Axiome, Gleichgewichts- und Wechselwirkungskräfte",
              "keywords": [
                "Newton’sche Axiome",
                "Trägheit",
                "F = m·a",
                "Wechselwirkung"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-kraefte-zerlegung",
              "title": "Addition und Zerlegung von Kräften, geneigte Ebene",
              "keywords": [
                "Kräftezerlegung",
                "Hangabtriebskraft",
                "Normalkraft"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-gleichfoermig",
              "title": "Bewegungen mit konstantem Betrag der Geschwindigkeit, Durchschnittsgeschwindigkeit",
              "keywords": [
                "gleichförmige Bewegung",
                "Durchschnittsgeschwindigkeit"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-beschleunigt",
              "title": "Gleichmäßig beschleunigte Bewegung",
              "keywords": [
                "Beschleunigung",
                "gleichmäßig beschleunigt"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-freier-fall",
              "title": "Freier Fall",
              "keywords": [
                "freier Fall",
                "Fallbeschleunigung"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-bewegungsdiagramme",
              "title": "s-t-, v-t- und a-t-Diagramme",
              "keywords": [
                "s-t-Diagramm",
                "v-t-Diagramm",
                "a-t-Diagramm",
                "Fläche unter dem Graphen"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-kreisbewegung",
              "title": "Gleichförmige Kreisbewegung und Radialkraft",
              "keywords": [
                "Kreisbewegung",
                "Radialkraft",
                "Zentripetalkraft"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-ueberlagerung",
              "title": "Bewegungen mit Anfangsbedingungen, Überlagerung (Superposition)",
              "keywords": [
                "Superpositionsprinzip",
                "Anfangsbedingungen",
                "Überlagerung"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-arbeit-energie",
              "title": "Hubarbeit, potenzielle und kinetische Energie, Energieerhaltung",
              "keywords": [
                "Epot",
                "Ekin",
                "Hubarbeit",
                "Beschleunigungsarbeit"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-reibung",
              "title": "Reibungskraft: Haft- und Gleitreibung",
              "keywords": [
                "Haftreibung",
                "Gleitreibung",
                "Reibungskraft"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-reibungsarbeit",
              "title": "Reibungsarbeit und Energiebilanz",
              "keywords": [
                "Reibungsarbeit",
                "Perpetuum mobile",
                "Energiebilanz"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-leistung-wirkungsgrad",
              "title": "Leistung und Wirkungsgrad",
              "keywords": [
                "Leistung",
                "Wirkungsgrad",
                "Sport"
              ]
            },
            {
              "id": "st-ph-k9-mechanik-strassenverkehr",
              "title": "Straßenverkehr: Bremsweg und Sicherheit",
              "keywords": [
                "Bremsweg",
                "Gurt",
                "Knautschzone"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "st-physik-klasse-10",
      "title": "Klasse 10 (Schuljahrgang 10, Einführungsphase)",
      "areas": [
        {
          "id": "st-ph-k10-optik",
          "title": "Geometrische Optik",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k10-optik-strahlenmodell",
              "title": "Strahlenmodell des Lichts, Reflexionsgesetz",
              "keywords": [
                "Strahlenmodell",
                "Reflexion"
              ]
            },
            {
              "id": "st-ph-k10-optik-fermat",
              "title": "Fermat’sches Prinzip (qualitativ)",
              "keywords": [
                "Fermat",
                "Prinzip der kürzesten Zeit"
              ]
            },
            {
              "id": "st-ph-k10-optik-lichtgeschwindigkeit-medien",
              "title": "Lichtgeschwindigkeit in verschiedenen Medien und im Vakuum",
              "keywords": [
                "Lichtgeschwindigkeit",
                "Brechzahl"
              ]
            },
            {
              "id": "st-ph-k10-optik-brechung",
              "title": "Brechungsgesetz (quantitativ)",
              "keywords": [
                "Brechungsgesetz",
                "Brechzahl",
                "Snellius"
              ]
            },
            {
              "id": "st-ph-k10-optik-totalreflexion",
              "title": "Totalreflexion und Lichtleiter",
              "keywords": [
                "Totalreflexion",
                "Grenzwinkel",
                "Lichtleiter"
              ]
            },
            {
              "id": "st-ph-k10-optik-dispersion",
              "title": "Dispersion als Grenze des Strahlenmodells",
              "keywords": [
                "Dispersion",
                "Spektrum",
                "Prisma"
              ]
            },
            {
              "id": "st-ph-k10-optik-linsen",
              "title": "Bildentstehung an Sammellinsen: Abbildungsgleichung und Abbildungsmaßstab",
              "keywords": [
                "Sammellinse",
                "Abbildungsgleichung",
                "Abbildungsmaßstab"
              ]
            },
            {
              "id": "st-ph-k10-optik-fernrohr",
              "title": "Fernrohr: Aufbau und Strahlengang",
              "keywords": [
                "Fernrohr",
                "Teleskop",
                "Strahlengang"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k10-radioaktivitaet",
          "title": "Radioaktivität und Kernenergie",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k10-radioaktivitaet-atomkern",
              "title": "Aufbau des Atomkerns, Nukleonen, Isotope",
              "keywords": [
                "Atomkern",
                "Nukleonen",
                "Isotop",
                "Symbolschreibweise"
              ]
            },
            {
              "id": "st-ph-k10-radioaktivitaet-strahlungsarten",
              "title": "Strahlungsarten und ihre Eigenschaften",
              "keywords": [
                "Alpha",
                "Beta",
                "Gamma",
                "Durchdringungsvermögen"
              ]
            },
            {
              "id": "st-ph-k10-radioaktivitaet-zerfallsgleichungen",
              "title": "Zerfallsarten und Zerfallsgleichungen",
              "keywords": [
                "Zerfallsgleichung",
                "Alpha-Zerfall",
                "Beta-Zerfall"
              ]
            },
            {
              "id": "st-ph-k10-radioaktivitaet-zerfall-stochastisch",
              "title": "Radioaktiver Zerfall als stochastischer Prozess, Zerfallskurve",
              "keywords": [
                "Zerfall",
                "stochastisch",
                "Zerfallskurve"
              ]
            },
            {
              "id": "st-ph-k10-radioaktivitaet-halbwertszeit",
              "title": "Halbwertszeit, C14-Methode",
              "keywords": [
                "Halbwertszeit",
                "C14",
                "Altersbestimmung"
              ]
            },
            {
              "id": "st-ph-k10-radioaktivitaet-aktivitaet",
              "title": "Aktivität und Zerfallsgesetz",
              "keywords": [
                "Aktivität",
                "Zerfallsgesetz",
                "Nullrate"
              ]
            },
            {
              "id": "st-ph-k10-radioaktivitaet-strahlenwirkung",
              "title": "Wirkung radioaktiver Strahlung, Strahlenschutz, Anwendungen",
              "keywords": [
                "Strahlenschutz",
                "ionisierend",
                "Medizin",
                "Nachweis"
              ]
            },
            {
              "id": "st-ph-k10-radioaktivitaet-kernenergie",
              "title": "Energiefreisetzung durch Kernspaltung und Kernfusion",
              "keywords": [
                "Kernspaltung",
                "Kernfusion",
                "Massendefekt",
                "Endlagerung"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k10-gravitation",
          "title": "Gravitation",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k10-gravitation-gravitationsfeld",
              "title": "Gravitationsfeld und Gravitationsfeldstärke (Ortsfaktor g)",
              "keywords": [
                "Gravitationsfeld",
                "Feldstärke",
                "Ortsfaktor"
              ]
            },
            {
              "id": "st-ph-k10-gravitation-gravitationsgesetz",
              "title": "Gravitationsgesetz und Gravitationskonstante",
              "keywords": [
                "Gravitationsgesetz",
                "Gravitationskonstante"
              ]
            },
            {
              "id": "st-ph-k10-gravitation-kepler-weltbild",
              "title": "Kepler’sche Gesetze und heliozentrisches Weltbild",
              "keywords": [
                "Kepler",
                "Planetenbahn",
                "heliozentrisch"
              ]
            },
            {
              "id": "st-ph-k10-gravitation-satelliten",
              "title": "1. kosmische Geschwindigkeit und Satellitenbahnen",
              "keywords": [
                "kosmische Geschwindigkeit",
                "Satellit",
                "geostationär"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k10-klimaphysik",
          "title": "Klimaphysik",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k10-klimaphysik-em-spektrum",
              "title": "Bestandteile des elektromagnetischen Spektrums und ihre Energie",
              "keywords": [
                "EM-Spektrum",
                "Infrarot",
                "Photonenenergie"
              ]
            },
            {
              "id": "st-ph-k10-klimaphysik-absorption-albedo",
              "title": "Reflexions- und Absorptionsvermögen, Albedo",
              "keywords": [
                "Albedo",
                "Absorption",
                "Reflexionsvermögen",
                "Farbe"
              ]
            },
            {
              "id": "st-ph-k10-klimaphysik-strahlungshaushalt",
              "title": "Strahlungshaushalt der Erde, Treibhauseffekt, Rückkopplungen und Kippelemente",
              "keywords": [
                "Strahlungshaushalt",
                "Treibhauseffekt",
                "Eis-Albedo",
                "Kippelement"
              ]
            },
            {
              "id": "st-ph-k10-klimaphysik-stefan-boltzmann",
              "title": "Stefan-Boltzmann-Gesetz und Strahlungsleistung der Erde",
              "keywords": [
                "Stefan-Boltzmann",
                "Strahlungsleistung",
                "Solarkonstante"
              ]
            },
            {
              "id": "st-ph-k10-klimaphysik-klimaschutz",
              "title": "Klimaschutz und Ozeane als Wärme- und CO₂-Speicher",
              "keywords": [
                "Klimaschutz",
                "Ozean",
                "CO₂",
                "Bewertung"
              ]
            }
          ]
        },
        {
          "id": "st-ph-k10-praktikum",
          "title": "Experimentalpraktikum",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-k10-praktikum-planen",
              "title": "Experimente zu Problemstellungen planen",
              "keywords": [
                "Experiment",
                "Hypothese",
                "Planung"
              ]
            },
            {
              "id": "st-ph-k10-praktikum-messen",
              "title": "Messen und Messwerte digital erfassen",
              "keywords": [
                "Messung",
                "Messgerät",
                "digitale Messwerterfassung"
              ]
            },
            {
              "id": "st-ph-k10-praktikum-auswerten",
              "title": "Auswertung: Diagramme und mathematische Zusammenhänge",
              "keywords": [
                "Auswertung",
                "Diagramm",
                "Zusammenhang"
              ]
            },
            {
              "id": "st-ph-k10-praktikum-messabweichung",
              "title": "Messabweichungen und Fehlerabschätzung",
              "keywords": [
                "Messabweichung",
                "systematisch",
                "zufällig",
                "Fehler"
              ]
            },
            {
              "id": "st-ph-k10-praktikum-protokoll",
              "title": "Protokollieren und Präsentieren von Experimenten",
              "keywords": [
                "Protokoll",
                "Präsentation"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "st-physik-qp-ga",
      "title": "Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA)",
      "areas": [
        {
          "id": "st-ph-qga-mechanik",
          "title": "Grundlagenkurs Mechanik",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qga-mechanik-newton-kraefte",
              "title": "Newton’sche Axiome und Kräftebilanzen",
              "keywords": [
                "Newton’sche Axiome",
                "Kräftebilanz",
                "F = m·a"
              ]
            },
            {
              "id": "st-ph-qga-mechanik-bezugssysteme",
              "title": "Inertialsysteme und Relativbewegungen",
              "keywords": [
                "Inertialsystem",
                "Relativbewegung",
                "Bezugssystem"
              ]
            },
            {
              "id": "st-ph-qga-mechanik-bewegungsgesetze",
              "title": "Bewegungsgesetze mit Anfangsbedingungen",
              "keywords": [
                "gleichförmig",
                "gleichmäßig beschleunigt",
                "Anfangsbedingung"
              ]
            },
            {
              "id": "st-ph-qga-mechanik-bewegungsdiagramme",
              "title": "Bewegungsdiagramme zeichnen und auswerten",
              "keywords": [
                "Diagramm",
                "Weg-Zeit",
                "Geschwindigkeit-Zeit"
              ]
            },
            {
              "id": "st-ph-qga-mechanik-wurf-senkrecht",
              "title": "Senkrechter Wurf",
              "keywords": [
                "senkrechter Wurf",
                "Wurfhöhe"
              ]
            },
            {
              "id": "st-ph-qga-mechanik-wurf-waagerecht",
              "title": "Waagerechter Wurf (Bahngleichung, Wurfweite)",
              "keywords": [
                "waagerechter Wurf",
                "Bahngleichung",
                "Wurfweite"
              ]
            },
            {
              "id": "st-ph-qga-mechanik-kreisbewegung",
              "title": "Gleichförmige Kreisbewegung als beschleunigte Bewegung",
              "keywords": [
                "Kreisbewegung",
                "Radialkraft"
              ]
            },
            {
              "id": "st-ph-qga-mechanik-energie",
              "title": "Energieerhaltung, Bilanzgleichungen, mechanische Arbeit",
              "keywords": [
                "Energieerhaltung",
                "Energiebilanz",
                "mechanische Arbeit"
              ]
            },
            {
              "id": "st-ph-qga-mechanik-impuls",
              "title": "Impuls und Impulserhaltung",
              "keywords": [
                "Impuls",
                "Impulserhaltung"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qga-schwingungen",
          "title": "Mechanische Schwingungen und Wellen",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qga-schwingungen-kenngroessen",
              "title": "Schwingungen: Kenngrößen und Entstehung",
              "keywords": [
                "Amplitude",
                "Frequenz",
                "Periodendauer",
                "Elongation"
              ]
            },
            {
              "id": "st-ph-qga-schwingungen-federschwinger",
              "title": "Federschwinger, Fadenpendel und Energieumwandlungen",
              "keywords": [
                "Federschwinger",
                "Fadenpendel",
                "Periodendauer"
              ]
            },
            {
              "id": "st-ph-qga-schwingungen-resonanz",
              "title": "Erzwungene Schwingungen und Resonanz",
              "keywords": [
                "Resonanz",
                "erzwungene Schwingung"
              ]
            },
            {
              "id": "st-ph-qga-schwingungen-wellen",
              "title": "Mechanische Wellen: Kenngrößen, Transversal- und Longitudinalwellen",
              "keywords": [
                "Welle",
                "Wellenlänge",
                "transversal",
                "longitudinal"
              ]
            },
            {
              "id": "st-ph-qga-schwingungen-huygens-polarisation",
              "title": "Huygens’sches Prinzip, Polarisation, stehende Wellen",
              "keywords": [
                "Huygens",
                "Polarisation",
                "stehende Welle"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qga-licht",
          "title": "Welleneigenschaften des Lichtes",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qga-licht-em-welle",
              "title": "Licht als elektromagnetische Welle",
              "keywords": [
                "Lichtwelle",
                "EM-Welle",
                "ohne Trägermedium"
              ]
            },
            {
              "id": "st-ph-qga-licht-spektrum",
              "title": "Wellenlängenbereiche des Spektrums",
              "keywords": [
                "Spektrum",
                "Infrarot",
                "Ultraviolett"
              ]
            },
            {
              "id": "st-ph-qga-licht-interferenz",
              "title": "Interferenz und Beugung am Doppelspalt und Gitter",
              "keywords": [
                "Doppelspalt",
                "Gitter",
                "Interferenz",
                "Beugung"
              ]
            },
            {
              "id": "st-ph-qga-licht-wellenlaenge",
              "title": "Wellenlänge und Frequenz von monochromatischem Licht (c = λ·f)",
              "keywords": [
                "Wellenlänge",
                "Frequenz",
                "c = λ·f"
              ]
            },
            {
              "id": "st-ph-qga-licht-lichtgeschwindigkeit",
              "title": "Lichtgeschwindigkeit in Medien und im Vakuum als Obergrenze",
              "keywords": [
                "Lichtgeschwindigkeit",
                "Grenzgeschwindigkeit"
              ]
            },
            {
              "id": "st-ph-qga-licht-dispersion-polarisation",
              "title": "Dispersion, Polarisation, Streuung, Farben an dünnen Schichten",
              "keywords": [
                "Dispersion",
                "Polarisation",
                "Streuung",
                "dünne Schichten"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qga-efeld",
          "title": "Elektrisches Feld",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qga-efeld-feldstaerke",
              "title": "Elektrisches Feld, Feldlinien und Feldstärke",
              "keywords": [
                "elektrisches Feld",
                "Feldlinien",
                "Feldstärke"
              ]
            },
            {
              "id": "st-ph-qga-efeld-superposition",
              "title": "Superposition von Feldern, Dipolfeld, Faraday-Käfig",
              "keywords": [
                "Superposition",
                "Dipolfeld",
                "Faraday-Käfig"
              ]
            },
            {
              "id": "st-ph-qga-efeld-kraft",
              "title": "Kraftwirkung auf geladene Körper (F = q·E)",
              "keywords": [
                "F = q·E",
                "Ladung",
                "Kraft"
              ]
            },
            {
              "id": "st-ph-qga-efeld-energie-ev",
              "title": "Energie im homogenen Feld, Beschleunigungsspannung, Elektronenvolt",
              "keywords": [
                "Beschleunigungsspannung",
                "Elektronenvolt",
                "kinetische Energie"
              ]
            },
            {
              "id": "st-ph-qga-efeld-querfeld",
              "title": "Bewegung geladener Teilchen im elektrischen Querfeld",
              "keywords": [
                "Querfeld",
                "Bahnkurve",
                "Wurfparabel"
              ]
            },
            {
              "id": "st-ph-qga-efeld-kondensator",
              "title": "Plattenkondensator und Kapazität",
              "keywords": [
                "Kondensator",
                "Kapazität",
                "C = Q/U"
              ]
            },
            {
              "id": "st-ph-qga-efeld-entladung",
              "title": "Auf- und Entladung eines Kondensators (Entladekurve)",
              "keywords": [
                "Entladekurve",
                "Exponentialfunktion",
                "RC"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qga-bfeld",
          "title": "Magnetisches Feld",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qga-bfeld-magnetfeld",
              "title": "Magnetfelder von Dauermagneten, Leitern und Spulen, Erdmagnetfeld",
              "keywords": [
                "Dauermagnet",
                "Spule",
                "Erdmagnetfeld",
                "Feldlinien"
              ]
            },
            {
              "id": "st-ph-qga-bfeld-flussdichte",
              "title": "Magnetische Flussdichte B = F/(I·l)",
              "keywords": [
                "Flussdichte",
                "Tesla"
              ]
            },
            {
              "id": "st-ph-qga-bfeld-lorentzkraft",
              "title": "Lorentzkraft und Kreisbahnen (qualitativ)",
              "keywords": [
                "Lorentzkraft",
                "UVW-Regel",
                "Kreisbahn"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qga-induktion",
          "title": "Elektromagnetische Induktion",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qga-induktion-induktionsgesetz",
              "title": "Induktionsgesetz und magnetischer Fluss",
              "keywords": [
                "Induktionsgesetz",
                "magnetischer Fluss",
                "Φ = B·A"
              ]
            },
            {
              "id": "st-ph-qga-induktion-lenz",
              "title": "Lenz’sche Regel und Wirbelströme",
              "keywords": [
                "Lenz’sche Regel",
                "Wirbelstrom"
              ]
            },
            {
              "id": "st-ph-qga-induktion-generator-transformator",
              "title": "Generatorprinzip und Transformator",
              "keywords": [
                "Generator",
                "Transformator",
                "Übersetzung",
                "Energiefernleitung"
              ]
            },
            {
              "id": "st-ph-qga-induktion-spule",
              "title": "Spule und Induktion",
              "keywords": [
                "Spule",
                "Induktion"
              ]
            },
            {
              "id": "st-ph-qga-induktion-schwingkreis",
              "title": "Elektromagnetischer Schwingkreis (qualitativ)",
              "keywords": [
                "Schwingkreis",
                "Energieumwandlung"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qga-quantenobjekte",
          "title": "Eigenschaften von Quantenobjekten",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qga-quantenobjekte-photoeffekt",
              "title": "Photoeffekt und Einstein’sche Photonenhypothese",
              "keywords": [
                "Photoeffekt",
                "Photon",
                "Einstein’sche Gerade"
              ]
            },
            {
              "id": "st-ph-qga-quantenobjekte-photon-planck",
              "title": "Energie von Photonen und Planck’sches Wirkungsquantum",
              "keywords": [
                "E = h·f",
                "Planck’sches Wirkungsquantum"
              ]
            },
            {
              "id": "st-ph-qga-quantenobjekte-planck-experiment",
              "title": "Experiment: Näherungswert für das Planck’sche Wirkungsquantum",
              "keywords": [
                "Wirkungsquantum",
                "Naturkonstante"
              ]
            },
            {
              "id": "st-ph-qga-quantenobjekte-elektronenwellen",
              "title": "Welleneigenschaften von Elektronen (de Broglie, Jönsson)",
              "keywords": [
                "de Broglie",
                "Doppelspalt",
                "Jönsson"
              ]
            },
            {
              "id": "st-ph-qga-quantenobjekte-wesenszuege",
              "title": "Wesenszüge der Quantenphysik und Grenzen klassischer Modelle",
              "keywords": [
                "Quantenobjekt",
                "Komplementarität",
                "stochastisch"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qga-atommodell",
          "title": "Quantenphysikalisches Atommodell",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qga-atommodell-atommodelle",
              "title": "Historische Entwicklung der Atommodelle",
              "keywords": [
                "Rutherford",
                "Bohr",
                "Atommodell"
              ]
            },
            {
              "id": "st-ph-qga-atommodell-energiestufen",
              "title": "Energiestufenmodell und Orbitale des Wasserstoffatoms",
              "keywords": [
                "Energiestufen",
                "Orbital",
                "Wasserstoff"
              ]
            },
            {
              "id": "st-ph-qga-atommodell-linienspektren",
              "title": "Emission, Absorption und Entstehung von Linienspektren",
              "keywords": [
                "Emission",
                "Absorption",
                "Linienspektrum",
                "Energieniveau"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qga-praktikum",
          "title": "Experimentalpraktikum und Aufgabenpraktikum",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qga-praktikum-experimentalpraktikum",
              "title": "Experimentalpraktikum: Größen und Zusammenhänge bestimmen",
              "keywords": [
                "Naturkonstante",
                "Messwerterfassung",
                "Sensor",
                "Modellierung"
              ]
            },
            {
              "id": "st-ph-qga-praktikum-messunsicherheit",
              "title": "Messunsicherheiten als Teil des Messergebnisses",
              "keywords": [
                "Messunsicherheit",
                "Messabweichung"
              ]
            },
            {
              "id": "st-ph-qga-praktikum-aufgabenpraktikum",
              "title": "Aufgabenpraktikum: Lösungsstrategien (Bilanzen, Modelle, Nutzwertanalyse)",
              "keywords": [
                "Kräftebilanz",
                "Energiebilanz",
                "Modellwahl",
                "Nutzwertanalyse"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "st-physik-qp-ea",
      "title": "Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA)",
      "areas": [
        {
          "id": "st-ph-qea-schwingungen",
          "title": "Mechanische Schwingungen",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-schwingungen-harmonisch",
              "title": "Harmonische Schwingung und Modell „Harmonischer Oszillator“",
              "keywords": [
                "harmonische Schwingung",
                "Oszillator",
                "lineares Kraftgesetz"
              ]
            },
            {
              "id": "st-ph-qea-schwingungen-pendel-feder",
              "title": "Fadenpendel und Federschwinger",
              "keywords": [
                "Fadenpendel",
                "Federschwinger",
                "Kleinwinkelnäherung"
              ]
            },
            {
              "id": "st-ph-qea-schwingungen-energie",
              "title": "Energieumwandlungen in Schwingungen",
              "keywords": [
                "Energieumwandlung",
                "Ekin",
                "Epot"
              ]
            },
            {
              "id": "st-ph-qea-schwingungen-daempfung",
              "title": "Ungedämpfte und schwach gedämpfte Schwingungen",
              "keywords": [
                "Dämpfung",
                "Einhüllende"
              ]
            },
            {
              "id": "st-ph-qea-schwingungen-resonanz",
              "title": "Freie und erzwungene Schwingungen, Resonanz, gekoppelte Pendel",
              "keywords": [
                "Resonanz",
                "erzwungene Schwingung",
                "Eigenfrequenz"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-wellen",
          "title": "Mechanische Wellen",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-wellen-wellenbegriff",
              "title": "Wellenbegriff, Kenngrößen, Transversal- und Longitudinalwellen",
              "keywords": [
                "Welle",
                "Wellenlänge",
                "c = λ·f"
              ]
            },
            {
              "id": "st-ph-qea-wellen-eigenschaften",
              "title": "Eigenschaften mechanischer Wellen: Reflexion, Interferenz, Beugung",
              "keywords": [
                "Interferenz",
                "Beugung",
                "Gangunterschied",
                "Kohärenz"
              ]
            },
            {
              "id": "st-ph-qea-wellen-polarisation",
              "title": "Lineare Polarisation von Transversalwellen",
              "keywords": [
                "Polarisation",
                "polarisiert"
              ]
            },
            {
              "id": "st-ph-qea-wellen-stehende-wellen",
              "title": "Stehende Wellen",
              "keywords": [
                "stehende Welle",
                "Knoten",
                "Bauch"
              ]
            },
            {
              "id": "st-ph-qea-wellen-schall",
              "title": "Schallwellen: Schallgeschwindigkeit, Töne, Lärm",
              "keywords": [
                "Schall",
                "Schallgeschwindigkeit",
                "Ultraschall",
                "Akustik"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-licht",
          "title": "Welleneigenschaften des Lichtes",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-licht-em-welle",
              "title": "Licht als elektromagnetische Welle (Hertz’sche Wellen)",
              "keywords": [
                "EM-Welle",
                "Hertz’sche Wellen"
              ]
            },
            {
              "id": "st-ph-qea-licht-interferenz",
              "title": "Interferenz am Doppelspalt und Gitter",
              "keywords": [
                "Doppelspalt",
                "Gitter",
                "Interferenz"
              ]
            },
            {
              "id": "st-ph-qea-licht-wellenlaenge",
              "title": "Wellenlänge und Frequenz von monochromatischem Licht",
              "keywords": [
                "Wellenlänge",
                "c = λ·f"
              ]
            },
            {
              "id": "st-ph-qea-licht-spektren",
              "title": "Spektren und Spektralanalyse",
              "keywords": [
                "Linienspektrum",
                "Emissionsspektrum",
                "Absorptionsspektrum",
                "Spektralanalyse"
              ]
            },
            {
              "id": "st-ph-qea-licht-interferometer-schichten",
              "title": "Interferometer, Farben an dünnen Schichten, Röntgenstrahlung",
              "keywords": [
                "Interferometer",
                "dünne Schichten",
                "Röntgenstrahlung"
              ]
            },
            {
              "id": "st-ph-qea-licht-dispersion-polarisation",
              "title": "Dispersion, Polarisation und Streuung des Lichtes",
              "keywords": [
                "Dispersion",
                "Polarisation",
                "Streuung"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-mechanik",
          "title": "Aufbaukurs Mechanik",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-mechanik-newton",
              "title": "Newton’sche Axiome und Kräftebilanzen",
              "keywords": [
                "Newton’sche Axiome",
                "Trägheit",
                "Wechselwirkung"
              ]
            },
            {
              "id": "st-ph-qea-mechanik-kraefte-zerlegung",
              "title": "Vektorielle Addition und Zerlegung von Kräften, geneigte Ebene, Reibung",
              "keywords": [
                "Kräftezerlegung",
                "geneigte Ebene",
                "Reibung"
              ]
            },
            {
              "id": "st-ph-qea-mechanik-kinematik",
              "title": "Kinematik: Ort, Geschwindigkeit, Beschleunigung, Bewegungsgleichungen",
              "keywords": [
                "Ort",
                "Geschwindigkeit",
                "Beschleunigung",
                "Infinitesimalrechnung"
              ]
            },
            {
              "id": "st-ph-qea-mechanik-wurf",
              "title": "Senkrechter und waagerechter Wurf, Bahnkurven",
              "keywords": [
                "Wurf",
                "Bahngleichung",
                "Wurfweite"
              ]
            },
            {
              "id": "st-ph-qea-mechanik-kreisbewegung",
              "title": "Gleichförmige Kreisbewegung und Zentripetalkraft",
              "keywords": [
                "Kreisbewegung",
                "Zentripetalkraft",
                "Bezugssystem"
              ]
            },
            {
              "id": "st-ph-qea-mechanik-energie-arbeit",
              "title": "Energieerhaltung, mechanische Arbeit und Bilanzgleichungen",
              "keywords": [
                "Energieerhaltung",
                "Arbeit",
                "Bilanzgleichung"
              ]
            },
            {
              "id": "st-ph-qea-mechanik-impuls-stoss",
              "title": "Impuls, Impulserhaltung und zentrale Stöße",
              "keywords": [
                "Impuls",
                "Kraftstoß",
                "elastischer Stoß",
                "unelastischer Stoß"
              ]
            },
            {
              "id": "st-ph-qea-mechanik-beschleunigte-systeme",
              "title": "Beschleunigte Bezugssysteme, Relativbewegungen",
              "keywords": [
                "Inertialsystem",
                "beschleunigtes System"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-efeld",
          "title": "Elektrisches Feld",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-efeld-ladung-feld",
              "title": "Elektrische Ladung, Feldlinien, Feldstärke, Coulomb’sches Gesetz",
              "keywords": [
                "Ladung",
                "Feldstärke",
                "Coulomb",
                "Feldlinien"
              ]
            },
            {
              "id": "st-ph-qea-efeld-potenzial",
              "title": "Potenzial und Spannung als Potenzialdifferenz",
              "keywords": [
                "Potenzial",
                "Spannung",
                "Arbeit im Feld"
              ]
            },
            {
              "id": "st-ph-qea-efeld-plattenkondensator",
              "title": "Plattenkondensator: Feld, Kapazität, Energie",
              "keywords": [
                "Plattenkondensator",
                "Kapazität",
                "Dielektrikum"
              ]
            },
            {
              "id": "st-ph-qea-efeld-ladekurve",
              "title": "Auf- und Entladung eines Kondensators",
              "keywords": [
                "Ladekurve",
                "Entladekurve",
                "RC"
              ]
            },
            {
              "id": "st-ph-qea-efeld-teilchen-querfeld",
              "title": "Bewegung von Ladungsträgern im elektrischen Feld, Anwendungen",
              "keywords": [
                "Querfeld",
                "Elektronenstrahlröhre",
                "Linearbeschleuniger"
              ]
            },
            {
              "id": "st-ph-qea-efeld-elementarladung",
              "title": "Bestimmung der Elementarladung (Millikan-Versuch)",
              "keywords": [
                "Elementarladung",
                "Millikan"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-bfeld",
          "title": "Magnetisches Feld",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-bfeld-magnetfeld",
              "title": "Magnetfeld: Dauermagnet, Leiter, Spule, Feldlinienbilder",
              "keywords": [
                "Magnetfeld",
                "Feldlinien",
                "Erdmagnetfeld"
              ]
            },
            {
              "id": "st-ph-qea-bfeld-spulenfeld",
              "title": "Homogenes Feld und Flussdichte einer stromdurchflossenen Spule",
              "keywords": [
                "Spule",
                "Flussdichte",
                "Spulenfeld"
              ]
            },
            {
              "id": "st-ph-qea-bfeld-lorentz",
              "title": "Lorentzkraft F = q·(v × B), Bahnen im Magnetfeld",
              "keywords": [
                "Lorentzkraft",
                "Kreisbahn",
                "Bahnradius"
              ]
            },
            {
              "id": "st-ph-qea-bfeld-hall-spezifische-ladung",
              "title": "Hall-Effekt und spezifische Ladung des Elektrons",
              "keywords": [
                "Hall-Effekt",
                "spezifische Ladung"
              ]
            },
            {
              "id": "st-ph-qea-bfeld-massenspektrograph",
              "title": "Massenspektrograph",
              "keywords": [
                "Massenspektrograph",
                "Massenspektrometer"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-induktion",
          "title": "Elektromagnetische Induktion",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-induktion-induktionsgesetz",
              "title": "Induktionsgesetz (differenziell) und magnetischer Fluss",
              "keywords": [
                "Induktionsgesetz",
                "magnetischer Fluss",
                "Induktionsspannung"
              ]
            },
            {
              "id": "st-ph-qea-induktion-lenz-wirbel",
              "title": "Lenz’sche Regel und Wirbelströme",
              "keywords": [
                "Lenz’sche Regel",
                "Wirbelstrom"
              ]
            },
            {
              "id": "st-ph-qea-induktion-generator-transformator",
              "title": "Generator und Transformator",
              "keywords": [
                "Generator",
                "Transformator",
                "Rückwirkung bei Belastung"
              ]
            },
            {
              "id": "st-ph-qea-induktion-selbstinduktion",
              "title": "Selbstinduktion, Induktivität und Energie des Magnetfeldes",
              "keywords": [
                "Selbstinduktion",
                "Induktivität",
                "Ein- und Ausschaltvorgang"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-wechselstrom",
          "title": "Wechselstromwiderstände und elektromagnetische Schwingungen",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-wechselstrom-wechselstromkreis",
              "title": "Wechselstromkreis: Momentan- und Effektivwerte",
              "keywords": [
                "Wechselspannung",
                "Effektivwert"
              ]
            },
            {
              "id": "st-ph-qea-wechselstrom-wechselstromwiderstaende",
              "title": "Induktiver und kapazitiver Widerstand, Zeigerdiagramm",
              "keywords": [
                "induktiver Widerstand",
                "kapazitiver Widerstand",
                "Zeigerdiagramm"
              ]
            },
            {
              "id": "st-ph-qea-wechselstrom-schwingkreis",
              "title": "Elektromagnetische Schwingungen im idealen Schwingkreis (Thomson-Gleichung)",
              "keywords": [
                "Schwingkreis",
                "Thomson’sche Schwingungsgleichung",
                "Feldenergie"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-relativitaet",
          "title": "Spezielle Relativitätstheorie",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-relativitaet-galilei-michelson",
              "title": "Galilei’sches Relativitätsprinzip, Ätherhypothese, Michelson-Experiment",
              "keywords": [
                "Galilei-Transformation",
                "Äther",
                "Michelson"
              ]
            },
            {
              "id": "st-ph-qea-relativitaet-postulate",
              "title": "Einstein-Postulate und Relativität der Gleichzeitigkeit",
              "keywords": [
                "Einstein-Postulate",
                "Gleichzeitigkeit",
                "Grenzgeschwindigkeit c"
              ]
            },
            {
              "id": "st-ph-qea-relativitaet-zeitdilatation",
              "title": "Zeitdilatation und Eigenzeit",
              "keywords": [
                "Zeitdilatation",
                "Lorentz-Faktor",
                "Eigenzeit"
              ]
            },
            {
              "id": "st-ph-qea-relativitaet-laengenkontraktion",
              "title": "Längenkontraktion",
              "keywords": [
                "Längenkontraktion"
              ]
            },
            {
              "id": "st-ph-qea-relativitaet-masse-energie",
              "title": "Relativistische Masse, Energie-Masse-Beziehung",
              "keywords": [
                "E = m·c²",
                "Ruheenergie",
                "relativistischer Impuls"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-quantenobjekte",
          "title": "Eigenschaften von Quantenobjekten",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-quantenobjekte-photoeffekt",
              "title": "Photoeffekt und Photonenhypothese",
              "keywords": [
                "Photoeffekt",
                "Photon"
              ]
            },
            {
              "id": "st-ph-qea-quantenobjekte-photonen",
              "title": "Photonen: Energie, Impuls, Spektrum",
              "keywords": [
                "Photon",
                "Photonenimpuls",
                "Planck-Konstante"
              ]
            },
            {
              "id": "st-ph-qea-quantenobjekte-planck-experiment",
              "title": "Experiment: Planck’sches Wirkungsquantum",
              "keywords": [
                "Wirkungsquantum"
              ]
            },
            {
              "id": "st-ph-qea-quantenobjekte-materiewellen",
              "title": "Welleneigenschaften von Elektronen: de Broglie, Elektronenbeugung, Jönsson",
              "keywords": [
                "de Broglie",
                "Elektronenbeugung",
                "Doppelspalt"
              ]
            },
            {
              "id": "st-ph-qea-quantenobjekte-compton",
              "title": "Compton-Effekt",
              "keywords": [
                "Compton",
                "Photon",
                "Elektron"
              ]
            },
            {
              "id": "st-ph-qea-quantenobjekte-unbestimmtheit",
              "title": "Unbestimmtheitsrelation (Heisenberg)",
              "keywords": [
                "Unbestimmtheitsrelation",
                "Heisenberg",
                "komplementäre Größen"
              ]
            },
            {
              "id": "st-ph-qea-quantenobjekte-quantentheorie",
              "title": "Wesenszüge der Quantentheorie, Wellenfunktion, Delayed-Choice, Mach-Zehnder",
              "keywords": [
                "Wellenfunktion",
                "Verschränkung",
                "Delayed-Choice",
                "Mach-Zehnder"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-atommodell",
          "title": "Quantenphysikalisches Atommodell",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-atommodell-potenzialtopf",
              "title": "Eindimensionaler Potenzialtopf",
              "keywords": [
                "Potenzialtopf",
                "stehende Welle",
                "Wellenfunktion"
              ]
            },
            {
              "id": "st-ph-qea-atommodell-atommodelle",
              "title": "Atommodelle (Rutherford, Bohr) und Energiestufenmodell",
              "keywords": [
                "Rutherford",
                "Bohr",
                "Energiestufen",
                "Wasserstoff"
              ]
            },
            {
              "id": "st-ph-qea-atommodell-orbitale",
              "title": "Orbitale, Quantenzahlen und Pauli-Prinzip",
              "keywords": [
                "Orbital",
                "Quantenzahlen",
                "Pauli-Prinzip"
              ]
            },
            {
              "id": "st-ph-qea-atommodell-emission-absorption",
              "title": "Emission und Absorption, Entstehung von Linienspektren",
              "keywords": [
                "Emission",
                "Absorption",
                "Linienspektrum",
                "Termschema"
              ]
            },
            {
              "id": "st-ph-qea-atommodell-franck-hertz",
              "title": "Franck-Hertz-Experiment",
              "keywords": [
                "Franck-Hertz",
                "Energieniveau"
              ]
            },
            {
              "id": "st-ph-qea-atommodell-roentgenspektrum",
              "title": "Kontinuierliches und diskretes Röntgenspektrum",
              "keywords": [
                "Röntgenspektrum",
                "Bremsstrahlung",
                "charakteristische Strahlung"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-praktikum",
          "title": "Experimentalpraktikum",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-praktikum-planen",
              "title": "Hypothesen aufstellen und Experimente planen",
              "keywords": [
                "Hypothese",
                "Planung",
                "Versuchsaufbau"
              ]
            },
            {
              "id": "st-ph-qea-praktikum-messen",
              "title": "Messen, Messwerterfassung mit Sensoren und Kalibrierung",
              "keywords": [
                "Messung",
                "Sensor",
                "Kalibrierung",
                "Videoanalyse"
              ]
            },
            {
              "id": "st-ph-qea-praktikum-auswerten",
              "title": "Auswertung, Diagramme und Modellvergleich",
              "keywords": [
                "Auswertung",
                "Diagramm",
                "Modell"
              ]
            },
            {
              "id": "st-ph-qea-praktikum-unsicherheit",
              "title": "Messunsicherheiten und Fehlerdiskussion",
              "keywords": [
                "Messunsicherheit",
                "Fehlerdiskussion"
              ]
            },
            {
              "id": "st-ph-qea-praktikum-bericht",
              "title": "Praktikumsbericht und Präsentation",
              "keywords": [
                "Protokoll",
                "Bericht",
                "Praktikum"
              ]
            },
            {
              "id": "st-ph-qea-praktikum-beispielexperimente",
              "title": "Beispielexperimente: Federkonstante/Eigenfrequenz, Fall mit Luftreibung",
              "keywords": [
                "Federkonstante",
                "Eigenfrequenz",
                "Luftreibung"
              ]
            }
          ]
        },
        {
          "id": "st-ph-qea-aufgabenpraktikum",
          "title": "Aufgabenpraktikum",
          "ustd": null,
          "topics": [
            {
              "id": "st-ph-qea-aufgabenpraktikum-modelle-simulation",
              "title": "Modellbildung, Idealisierung und Simulation",
              "keywords": [
                "Modell",
                "Simulation",
                "Idealisierung",
                "numerisch"
              ]
            },
            {
              "id": "st-ph-qea-aufgabenpraktikum-anwendungsprobleme",
              "title": "Anwendungsprobleme: Energie-/Impulsbilanzen, Kraftansätze (Fahren, Bremsen)",
              "keywords": [
                "Energiebilanz",
                "Impulsbilanz",
                "Kraftansatz",
                "Bremsweg"
              ]
            }
          ]
        }
      ]
    }
  ]
}
```

## 8. Maschinenlesbar: Mappings

```json
{
  "st-ph-k6-naturwiss-teilgebiete": {
    "sources": [],
    "note": "Lücke: Zuordnung von Alltagsphänomenen zu Teilgebieten; kein Master. Wissensbestand „Teilgebiete der Physik“."
  },
  "st-ph-k6-naturwiss-groessen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-masse"
    ],
    "note": "Master „Masse“ (Einheit, Gramm, Kilogramm) deckt die Größe Masse; Länge/Zeit/Messgeräte nur teilweise (Sachkompetenz „Formelzeichen, Einheiten, Messgeräte“)."
  },
  "st-ph-k6-naturwiss-beobachten-vermuten": {
    "sources": [
      "physik-klasse-8:ph-k8-lb4-frage"
    ],
    "note": "Master „Forschungsfrage und Hypothese“ (K8) für Erkenntnisgewinnung „Vermutungen aufstellen und experimentell überprüfen“; Niveau vereinfachen."
  },
  "st-ph-k6-naturwiss-variablenkontrolle": {
    "sources": [
      "physik-klasse-8:ph-k8-lb4-variablen"
    ],
    "note": "Lehrplan nennt explizit „Notwendigkeit der Variablenkontrolle“ (Pendel, Masse-Volumen-Proportionalität)."
  },
  "st-ph-k6-naturwiss-messen-laenge-zeit": {
    "sources": [],
    "note": "Lücke: verbindliches Schülerexperiment „Bestimmung von Längen und Zeiten“, Messgeräte auswählen, Plausibilität; kein Master."
  },
  "st-ph-k6-strahlenoptik-lichtquellen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-lichtquellen",
      "physik-klasse-6:ph-k6-lb1-ausbreitung",
      "physik-klasse-6:ph-k6-lb1-lichtstrahl",
      "physik-klasse-6:ph-k6-lb1-lichtverschmutzung"
    ],
    "note": "Wissensbestand „Modell Lichtstrahl, Lichtausbreitung; natürliche und künstliche Lichtquellen, beleuchtete Körper“; Lichtverschmutzung deckt künstliche Lichtquellen/Beleuchtung (Bewertungskompetenz Verkehrssicherheit/Beleuchtung)."
  },
  "st-ph-k6-strahlenoptik-absorption": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-lichtdurchlaessigkeit"
    ],
    "note": "Wissensbestand „Absorption“; Master zu durchlässig/undurchlässig als nächster Treffer."
  },
  "st-ph-k6-strahlenoptik-schatten": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-schatten",
      "physik-klasse-6:ph-k6-lb1-kernschatten",
      "physik-klasse-6:ph-k6-lb1-lampenposition",
      "physik-klasse-6:ph-k6-lb1-sonne-mond-erde"
    ],
    "note": "Wissensbestand „Schatten: Kernschatten, Halbschatten, Sonnen- und Mondfinsternis“."
  },
  "st-ph-k6-strahlenoptik-reflexion": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-spiegel",
      "physik-klasse-6:ph-k6-lb1-winkelspiegel"
    ],
    "note": "Verbindliches Experiment „Reflexionsgesetz“; Winkelspiegel/Periskop als Anwendung ebener Spiegel."
  },
  "st-ph-k6-strahlenoptik-hohlspiegel-diffus": {
    "sources": [],
    "note": "Lücke: Wissensbestand „Reflexion … Hohlspiegel, diffuse Reflexion“; kein Master."
  },
  "st-ph-k6-strahlenoptik-brechung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-brechung"
    ],
    "note": "Sachkompetenz „Brechung und Totalreflexion an ebenen Grenzflächen qualitativ“. Totalreflexion-Teil nur über Master-Kontext (Master K10 lb3-totalreflexion ist quantitativ, in Jg 10 genutzt)."
  },
  "st-ph-k6-strahlenoptik-sammellinse": {
    "sources": [
      "physik-klasse-6:ph-k6-lb1-sammellinse"
    ],
    "note": "Wissensbestand „Sammellinsen: Brennpunkt, Brennweite, Bildkonstruktion mit charakteristischen Strahlen, reelle und virtuelle Bilder“."
  },
  "st-ph-k6-strahlenoptik-weiten-bestimmen": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb2-brennweite"
    ],
    "note": "Verbindliches Experiment „Bestimmung von Brenn-, Bild- und Gegenstandsweite“; Master „Brennweite bestimmen“ (GK 12, Niveau runtersetzen)."
  },
  "st-ph-k6-strahlenoptik-kamera": {
    "sources": [
      "physik-klasse-6:ph-k6-lbw-lochkamera",
      "physik-klasse-6:ph-k6-lb1-optische-geraete",
      "physik-klasse-6:ph-k6-lb1-digitalbild",
      "physik-klasse-6:ph-k6-lbw-sehen"
    ],
    "note": "Wissensbestand „Lochkamera und Fotoapparat“; Kommunikationskompetenz „Bilder von Spiegeln, Sammellinsen sowie Lochkameras vergleichen“."
  },
  "st-ph-k6-strahlenoptik-messwerte-auswerten": {
    "sources": [
      "physik-klasse-8:ph-k8-lb4-messreihe"
    ],
    "note": "Sachkompetenz „Messergebnisse nach Anleitung in Tabellen und Diagrammen darstellen und als Je-desto-Beziehung auswerten“."
  },
  "st-ph-k6-koerper-stoffe": {
    "sources": [],
    "note": "Lücke: „Reinstoffe und Stoffgemische unterscheiden; typische Stoffeigenschaften“; kein Master."
  },
  "st-ph-k6-koerper-teilchenmodell": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-teilchenmodell",
      "physik-klasse-6:ph-k6-lb3-aggregate"
    ],
    "note": "Wissensbestand „Aggregatzustände und Teilchenmodell“."
  },
  "st-ph-k6-koerper-brown": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-diffusion"
    ],
    "note": "Erkenntnisgewinnung „Brown’sche Bewegung als Folge der Stöße der Moleküle deuten“."
  },
  "st-ph-k6-koerper-volumen-masse": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-volumen"
    ],
    "note": "Wissensbestand „Volumen, Masse und Dichte von Körpern“ (Volumenteil; Masse in Größen-Thema)."
  },
  "st-ph-k6-koerper-dichte": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-dichte",
      "physik-klasse-6:ph-k6-lb2-dichtestoffe"
    ],
    "note": "Sachkompetenz „Dichten fester und flüssiger Körper aus Massen und Volumina berechnen“; verbindliches Experiment Dichte."
  },
  "st-ph-k6-koerper-bewegungsarten": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-bewegungsarten"
    ],
    "note": "Wissensbestand „Bewegung als Ortsveränderung; Bewegungsarten und -formen im Überblick“."
  },
  "st-ph-k6-koerper-geschwindigkeit": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-geschwindigkeit",
      "physik-klasse-6:ph-k6-lb2-einheiten"
    ],
    "note": "Sachkompetenz „Geschwindigkeiten bei gleichförmigen Bewegungen berechnen; Einheiten umrechnen“."
  },
  "st-ph-k6-koerper-durchschnitt": {
    "sources": [],
    "note": "Lücke: „Durchschnittsgeschwindigkeiten bei ungleichförmigen Bewegungen berechnen“; kein Master (K9 lb3-gleichfoermig in Jg 9 genutzt)."
  },
  "st-ph-k6-koerper-wegzeit": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-wegzeit"
    ],
    "note": "Kommunikationskompetenz „s(t)-Diagramme anlegen, Wege und Zeiten ablesen, Geschwindigkeiten vergleichen“."
  },
  "st-ph-k6-temperatur-thermometer": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-thermometer",
      "physik-klasse-6:ph-k6-lb3-kelvin",
      "physik-klasse-6:ph-k6-lb3-teilchenbewegung"
    ],
    "note": "Wissensbestand „Temperatur, Thermometer (Skalen nach Celsius, Kelvin, Fahrenheit)“; Zusammenhang Teilchenbewegung–Temperatur."
  },
  "st-ph-k6-temperatur-waermeuebertragung": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-leitung",
      "physik-klasse-6:ph-k6-lbw-daemmung"
    ],
    "note": "Wissensbestand „Wärmeübertragung: Leitung, Strömung, Strahlung“; Wärmedämmung als Anwendungsbeispiel."
  },
  "st-ph-k6-temperatur-ausdehnung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-ausdehnung"
    ],
    "note": "Wissensbestand „Längen- und Volumenänderung“."
  },
  "st-ph-k6-temperatur-aggregatzustandsaenderung": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-schmelzen"
    ],
    "note": "Wissensbestand „Aggregatzustandsänderung“."
  },
  "st-ph-k6-temperatur-anomalie": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-anomalie"
    ],
    "note": "Bewertungskompetenz „Bedeutung der Anomalie des Wassers erläutern“."
  },
  "st-ph-k6-temperatur-temperaturverlauf": {
    "sources": [
      "physik-klasse-6:ph-k6-lb3-messreihe"
    ],
    "note": "Kommunikationskompetenz „zeitliche Temperaturverläufe auch digital erfassen und darstellen“."
  },
  "st-ph-k6-magnetismus-dauermagnet": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-magnet"
    ],
    "note": "Wissensbestand „magnetische und magnetisierbare Stoffe; Dauermagnet; Nord- und Südpol“; Experiment Kraftwirkungen von Dauermagneten."
  },
  "st-ph-k6-magnetismus-magnetfeld": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-feldlinien"
    ],
    "note": "Wissensbestand „Magnetfeld, Modell Feldlinien“. Master deckt auch elektrische Feldlinien (dort allowRepeat in Jg 7/8)."
  },
  "st-ph-k6-magnetismus-erdmagnetfeld": {
    "sources": [],
    "note": "Lücke: „Magnetfeld der Erde, Kompass“; kein Master."
  },
  "st-ph-k78-kraefte-kraft": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-kraftbegriff"
    ],
    "note": "Wissensbestand „Kraft als vektorielle Größe“; Kraftpfeile (Betrag, Richtung)."
  },
  "st-ph-k78-kraefte-wechselwirkung": {
    "sources": [],
    "note": "Lücke: „Wechselwirkungen von Körpern und ihre Folgen“; kein Master auf Niveau 7/8."
  },
  "st-ph-k78-kraefte-gewichtskraft": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-gewichtskraft"
    ],
    "note": "Sachkompetenz „Gewichtskraft berechnen; Ortsabhängigkeit, Unterschied zur Masse“."
  },
  "st-ph-k78-kraefte-kraefte-addieren": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-kraefte"
    ],
    "note": "Sachkompetenz „Kräfte mittels Pfeildarstellung addieren und subtrahieren“."
  },
  "st-ph-k78-kraefte-hooke": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-feder"
    ],
    "note": "Verbindliches Experiment „Hooke’sches Gesetz“; Kommunikationskompetenz „Prinzip einer Kraftmessung“."
  },
  "st-ph-k78-kraefte-hebel": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-hebel",
      "physik-klasse-7:ph-k7-lbw-hebel"
    ],
    "note": "Sachkompetenz „Hebelgesetz auf einseitige und zweiseitige Hebel anwenden“."
  },
  "st-ph-k78-kraefte-kraftumformend": {
    "sources": [
      "physik-klasse-7:ph-k7-lbw-kraftwandler",
      "physik-klasse-7:ph-k7-lbw-flasche"
    ],
    "note": "Wissensbestand „Goldene Regel der Mechanik; einfache kraftumformende Einrichtungen“."
  },
  "st-ph-k78-kraefte-arbeit": {
    "sources": [],
    "note": "Lücke: „mechanische Arbeit für F∥s und F = konst“ berechnen; kein Master auf Niveau 7/8."
  },
  "st-ph-k78-kraefte-energie": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-energieformen",
      "physik-klasse-7:ph-k7-lb3-energie",
      "physik-klasse-7:ph-k7-lb3-umwandlung"
    ],
    "note": "Sachkompetenz „Energieerhaltungssatz der Mechanik in abgeschlossenen Systemen formulieren“."
  },
  "st-ph-k78-kraefte-wirkungsgrad": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-wirkungsgrad"
    ],
    "note": "Sachkompetenz „Wirkungsgrad als Quotient aus nutzbarer und aufgewandter Arbeit“."
  },
  "st-ph-k78-strom-elektrostatik": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-elektrostatik"
    ],
    "note": "Wissensbestand „Ladung, Ladungstrennung; anziehende und abstoßende Wirkung“; Blitze als Entladeströme."
  },
  "st-ph-k78-strom-efeld": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-feldlinien"
    ],
    "note": "[allowRepeat] allowRepeat: Master „Feldlinienbilder magnetisch und elektrisch“ ist in Jg 6 (Magnetfeld) genutzt. Lehrplan S. 35: „das elektrische und das magnetische Feld vergleichen“.",
    "allowRepeat": true
  },
  "st-ph-k78-strom-stromkreis": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-stromkreis",
      "physik-klasse-6:ph-k6-lb4-leiter",
      "physik-klasse-6:ph-k6-lb4-symbole"
    ],
    "note": "Wissensbestand „einfacher Stromkreis: Aufbau“, Teile des Stromkreises fachsprachlich beschreiben."
  },
  "st-ph-k78-strom-stromwirkungen": {
    "sources": [],
    "note": "Lücke: „Wirkungen des Stromes (Wärme-, Licht-, magnetische Wirkung/Oersted-Versuch)“; kein Master."
  },
  "st-ph-k78-strom-sicherheit": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-gefahren"
    ],
    "note": "Bewertungskompetenz „Verhaltensweisen und Sicherheitsmaßnahmen beim Umgang mit elektrischen Geräten“."
  },
  "st-ph-k78-strom-stromstaerke": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-stromstaerke",
      "physik-klasse-7:ph-k7-lb2-messen"
    ],
    "note": "Verbindliches Experiment „Stromstärke- und Spannungsmessungen“."
  },
  "st-ph-k78-strom-spannung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-spannung",
      "physik-klasse-7:ph-k7-lb2-strom"
    ],
    "note": "Sachkompetenz „elektrische Spannung als Antrieb des Stromflusses erkennen“."
  },
  "st-ph-k78-waerme-waerme-energie": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-waerme",
      "physik-klasse-8:ph-k8-lb2-thermisch"
    ],
    "note": "Wissensbestand „Wärme und Wärmeenergie, Energieerhaltungssatz; thermodynamisches System“."
  },
  "st-ph-k78-waerme-waermekapazitaet": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-spezwaerme"
    ],
    "note": "Wissensbestand „spezifische Wärmekapazität; Grundgleichung der Wärmelehre“."
  },
  "st-ph-k78-waerme-mischung": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-mischen"
    ],
    "note": "Verbindliches Experiment „Mischungsexperiment“; Bilanzen für Wärmeaustausch."
  },
  "st-ph-k78-waerme-aggregatzustandsaenderungen": {
    "sources": [],
    "note": "Lücke: Lehrplan „ohne spezifische Größen“, Beispiele Natur/Technik (Nebel, Hagel). Kandidat k8:lb2-umwandlungswaerme rechnet mit spezifischer Umwandlungswärme (über Lehrplan) und wird bewusst nicht gemappt."
  },
  "st-ph-k78-waerme-sonnenkollektor-treibhaus": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-klima"
    ],
    "note": "Kommunikationskompetenz „Aufbau und Wirkungsweise eines Sonnenkollektors und eines Treibhauses beschreiben“."
  },
  "st-ph-k78-waerme-messabweichungen": {
    "sources": [
      "physik-klasse-8:ph-k8-lb4-fehler"
    ],
    "note": "Erkenntnisgewinnung „zufällige und systematische Messabweichungen und Ursachen erkennen“."
  },
  "st-ph-k78-druck-druck": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-druck"
    ],
    "note": "Sachkompetenz „konkrete Druckwerte berechnen und gebräuchliche Einheiten angeben“."
  },
  "st-ph-k78-druck-druck-fluessigkeiten-gase": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-schweredruck",
      "physik-klasse-8:ph-k8-lb1-hydraulik",
      "physik-klasse-8:ph-k8-lb1-luftdruck",
      "physik-klasse-8:ph-k8-lb1-gasdruck",
      "physik-klasse-8:ph-k8-lb1-fluide"
    ],
    "note": "Sachkompetenz „Druck in Gewässern und in der Luft als Schweredruck deuten; allseitige Ausbreitung des Druckes“."
  },
  "st-ph-k78-druck-auftrieb": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-auftrieb"
    ],
    "note": "Wissensbestand „statischer Auftrieb in Flüssigkeiten und Gasen (Archimedisches Gesetz)“."
  },
  "st-ph-k78-druck-schwimmen": {
    "sources": [
      "physik-klasse-8:ph-k8-lb1-schwimmen"
    ],
    "note": "Verbindliches Experiment „schwimmende, schwebende und sinkende Körper“."
  },
  "st-ph-k78-druck-ballon": {
    "sources": [
      "physik-klasse-8:ph-k8-lbw-ballon",
      "physik-klasse-8:ph-k8-lbw-ballondichte"
    ],
    "note": "Sachkompetenz „Aufsteigen eines Ballons mithilfe der Gesamtdichte erklären“."
  },
  "st-ph-k78-druck-dynamischer-auftrieb": {
    "sources": [
      "physik-klasse-7:ph-k7-lbw-fliegen",
      "physik-klasse-7:ph-k7-lbw-auftrieb-dyn"
    ],
    "note": "Wissensbestand „dynamischer Auftrieb“; Kräfte an Tragflächen und Flügeln."
  },
  "st-ph-k78-gase-vielteilchen-gas": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lbw-gas",
      "physik-jgs-12-lk:ph-j12lk-lbw-druck"
    ],
    "note": "Sachkompetenz „Vielteilchensystem auf Gase übertragen“. Master LK 12: Niveau auf qualitativ reduzieren."
  },
  "st-ph-k78-gase-zustandsaenderungen": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb7-gas",
      "physik-jgs-12-lk:ph-j12lk-lb7-prozess",
      "physik-jgs-12-lk:ph-j12lk-lb7-thermo"
    ],
    "note": "Wissensbestand „Zustandsgrößen p, V, T, innere Energie; Zustandsänderungen bei p/V/T = konstant“. Master LK 12: Niveau prüfen (Lehrplan 7/8: qualitativ + Simulationen)."
  },
  "st-ph-k78-gase-hauptsatz": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb7-hs1"
    ],
    "note": "Wissensbestand „Volumenarbeit; 1. Hauptsatz der Thermodynamik“. Master LK 12: Niveau prüfen."
  },
  "st-ph-k78-gase-verbrennungsmotor": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb7-wirkungsgrad"
    ],
    "note": "Technische Anwendung „Otto- oder Dieselmotor“; Master „Wirkungsgrad thermischer Maschinen“ (LK 12), Niveau prüfen."
  },
  "st-ph-k78-gase-kuehlschrank": {
    "sources": [
      "physik-klasse-8:ph-k8-lbw-kuehlschrank",
      "physik-klasse-8:ph-k8-lbw-kaeltemaschine"
    ],
    "note": "Technische Anwendung „Kühlschrank oder Wärmepumpe“."
  },
  "st-ph-k78-stromkreise-widerstand": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-widerstand",
      "physik-klasse-6:ph-k6-lb4-widerstand"
    ],
    "note": "Sachkompetenz „Widerstand mithilfe des Teilchenmodells beschreiben; aus Spannung und Stromstärke berechnen“."
  },
  "st-ph-k78-stromkreise-ohm": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-ohm",
      "physik-klasse-8:ph-k8-lb3-ohmgesetz"
    ],
    "note": "Wissensbestand „Ohm’sches Gesetz: U ~ I bei konstanter Temperatur“."
  },
  "st-ph-k78-stromkreise-kennlinie": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-kennlinie",
      "physik-klasse-8:ph-k8-lb3-bauelemente",
      "physik-klasse-8:ph-k8-lb3-ntc-ptc"
    ],
    "note": "Verbindliches Experiment „Kennlinie eines Bauelementes“."
  },
  "st-ph-k78-stromkreise-widerstandsgesetz": {
    "sources": [
      "physik-klasse-8:ph-k8-lb3-widerstandgesetz"
    ],
    "note": "Wissensbestand „Widerstandsgesetz“."
  },
  "st-ph-k78-stromkreise-reihenschaltung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-reihe",
      "physik-klasse-8:ph-k8-lb3-reihenschaltung"
    ],
    "note": "Verbindliches Experiment „Spannungen, Stromstärken, Widerstände in Reihen- und Parallelschaltungen“."
  },
  "st-ph-k78-stromkreise-parallelschaltung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-parallel",
      "physik-klasse-8:ph-k8-lb3-parallelschaltung"
    ],
    "note": "wie Reihenschaltung."
  },
  "st-ph-k78-stromkreise-schaltungen": {
    "sources": [
      "physik-klasse-6:ph-k6-lb4-reiheparallel",
      "physik-klasse-6:ph-k6-lb4-und-oder",
      "physik-klasse-7:ph-k7-lbw-schaltungen",
      "physik-klasse-7:ph-k7-lbw-klingel"
    ],
    "note": "Wissensbestand „Reihen- und Parallelschaltung: Anwendungen“."
  },
  "st-ph-k78-stromkreise-potenziometer": {
    "sources": [],
    "note": "Lücke: „Funktionsweise der Potenziometerschaltung“; kein Master."
  },
  "st-ph-k78-stromkreise-arbeit-leistung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-leistung"
    ],
    "note": "Wissensbestand „elektrische Arbeit, elektrische Leistung“; Master „Leistung P = E/t“ deckt nur den allgemeinen Teil, P = U·I fehlt."
  },
  "st-ph-k78-stromkreise-haushalt-energie": {
    "sources": [
      "physik-klasse-7:ph-k7-lb3-sparen"
    ],
    "note": "Bewertungskompetenz „Energiebedarf im Haushalt nach Leistung und Zeitdauer ermitteln“."
  },
  "st-ph-k78-stromkreise-elektromagnet": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb8-strom",
      "physik-jgs-11-lk:ph-j11lk-lb8-spule"
    ],
    "note": "Sachkompetenz „Magnetfeld um stromführende Leiter und Spulen beschreiben und mit Dauermagnet vergleichen“. Master LK 11: Niveau reduzieren."
  },
  "st-ph-k78-stromkreise-motor": {
    "sources": [],
    "note": "Lücke: UVW-Regel, elektromotorisches Prinzip, Gleichstrommotor, Energieflussdiagramm des Motors; kein Master."
  },
  "st-ph-k9-induktion-induktion": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-induktion"
    ],
    "note": "Wissensbestand „Induktionsgesetz; Induktionsstrom, Lenz’sches Gesetz“."
  },
  "st-ph-k9-induktion-selbstinduktion": {
    "sources": [],
    "note": "Lücke: „Selbstinduktion als Rückwirkung des Magnetfeldes der Spule“; Master j11gk:lb5-selbstinduktion rechnet mit Induktivität (QP-Niveau) und ist der eA-Induktion zugeordnet."
  },
  "st-ph-k9-induktion-generator": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-generator"
    ],
    "note": "Sachkompetenz „zeitlicher Verlauf von Spannung und Stromstärke; Effektivwerte“."
  },
  "st-ph-k9-induktion-transformator": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-transformator"
    ],
    "note": "Verbindliches Experiment „Spannungsübersetzung am unbelasteten Transformator“."
  },
  "st-ph-k9-induktion-energieversorgung": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-netz",
      "physik-klasse-9:ph-k9-lb2-versorgung"
    ],
    "note": "Bewertungskompetenz „Vorteile der Transformierbarkeit der Wechselspannung für eine widerstandsfähige Energieversorgung“."
  },
  "st-ph-k9-induktion-leitung-metalle": {
    "sources": [
      "physik-klasse-7:ph-k7-lb2-leitung"
    ],
    "note": "Wissensbestand „elektrische Leitungsvorgänge (allgemeines Leitungsmodell): Metalle“."
  },
  "st-ph-k9-induktion-halbleiter": {
    "sources": [
      "physik-klasse-9:ph-k9-lb1-halbleiter",
      "physik-klasse-9:ph-k9-lb1-elektronik",
      "physik-jgs-11-gk:ph-j11gk-lbw-halbleiter",
      "physik-jgs-11-lk:ph-j11lk-lbw-diode"
    ],
    "note": "Sachkompetenz „Aufbau reiner und dotierter Halbleiter; Grenzschicht beim p-n-Übergang“."
  },
  "st-ph-k9-induktion-diode": {
    "sources": [
      "physik-klasse-9:ph-k9-lb1-diode"
    ],
    "note": "Verbindliches Experiment „Kennlinie eines Halbleiterbauelementes“."
  },
  "st-ph-k9-induktion-led": {
    "sources": [
      "physik-klasse-9:ph-k9-lb1-led"
    ],
    "note": "Bewertungskompetenz „Glühlampen und LED unter Aspekten der Nachhaltigkeit vergleichen“."
  },
  "st-ph-k9-induktion-solarzelle": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-solar",
      "physik-klasse-9:ph-k9-lbw-wind-sonne",
      "physik-klasse-9:ph-k9-lb2-erneuerbar"
    ],
    "note": "Sachkompetenz „Freisetzung zusätzlicher Ladungsträger durch Lichteinfall; Platzbedarf für Solarzellen“."
  },
  "st-ph-k9-mechanik-punktmasse-bezugssystem": {
    "sources": [],
    "note": "Lücke: „Modell Punktmasse; Bezugssystem; Relativität der Bewegung“; kein Master."
  },
  "st-ph-k9-mechanik-newton": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1n-newton",
      "physik-klasse-10:ph-k10-lb1n-traegheit",
      "physik-klasse-10:ph-k10-lb1n-fma",
      "physik-klasse-9:ph-k9-lb3-newton"
    ],
    "note": "Wissensbestand „Newton’sche Axiome; Gleichgewichts- und Wechselwirkungskräfte“ (in Sachsen in K10 verortet)."
  },
  "st-ph-k9-mechanik-kraefte-zerlegung": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1n-superposition"
    ],
    "note": "Wissensbestand „konstruktive Betrachtung der Addition und Zerlegung von Kräften; geneigte Ebene“."
  },
  "st-ph-k9-mechanik-gleichfoermig": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-gleichfoermig"
    ],
    "note": "Wissensbestand „Bewegungen mit konstantem Betrag der Geschwindigkeit; Durchschnittsgeschwindigkeit“."
  },
  "st-ph-k9-mechanik-beschleunigt": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-bewegung",
      "physik-klasse-9:ph-k9-lb3-beschleunigung"
    ],
    "note": "Wissensbestand „gleichmäßig beschleunigte Bewegung ohne Anfangsbedingungen“; verbindliches Experiment."
  },
  "st-ph-k9-mechanik-freier-fall": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-freiefall"
    ],
    "note": "Wissensbestand „freier Fall als Spezialfall einer gleichmäßig beschleunigten Bewegung“."
  },
  "st-ph-k9-mechanik-bewegungsdiagramme": {
    "sources": [
      "physik-klasse-9:ph-k9-lb3-diagramme"
    ],
    "note": "Kommunikationskompetenz „Bewegungen in Diagrammen veranschaulichen und Flächen unter den Graphen interpretieren“."
  },
  "st-ph-k9-mechanik-kreisbewegung": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-kurven",
      "physik-klasse-9:ph-k9-lbw-zentrifugal"
    ],
    "note": "Wissensbestand „gleichförmige Kreisbewegung als beschleunigte Bewegung; Radialkraft“."
  },
  "st-ph-k9-mechanik-ueberlagerung": {
    "sources": [],
    "note": "Lücke: „Bewegungen mit Anfangsbedingungen; Überlagerung von Bewegungen“; kein Master auf Niveau Jg 9 (Würfe sind in Sachsen GK/LK 11)."
  },
  "st-ph-k9-mechanik-arbeit-energie": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb1-epot",
      "physik-jgs-11-gk:ph-j11gk-lb1-ekin"
    ],
    "note": "Wissensbestand „Hubarbeit und potenzielle Energie; Beschleunigungsarbeit und kinetische Energie“ (in Sachsen in GK 11 verortet)."
  },
  "st-ph-k9-mechanik-reibung": {
    "sources": [
      "physik-klasse-7:ph-k7-lb1-reibung"
    ],
    "note": "Verbindliches Experiment „Haft- und Gleitreibung“."
  },
  "st-ph-k9-mechanik-reibungsarbeit": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb1-reibung"
    ],
    "note": "Sachkompetenz „Reibungsarbeit berechnen“; Perpetuum mobile 1. Art."
  },
  "st-ph-k9-mechanik-leistung-wirkungsgrad": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-wirkungsgrad"
    ],
    "note": "Wissensbestand „Leistung und Wirkungsgrad“; Leistung im Sport. Allgemeines „Leistung P = E/t“ (k7:lb3-leistung) ist in Jg 7/8 genutzt."
  },
  "st-ph-k9-mechanik-strassenverkehr": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1n-verkehr"
    ],
    "note": "Bewertungskompetenz „auf den Straßenverkehr bezogene Sach- und Anwendungsaufgaben lösen“."
  },
  "st-ph-k10-optik-strahlenmodell": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-strahl",
      "physik-klasse-10:ph-k10-lb3-licht"
    ],
    "note": "Sachkompetenz „Licht mit dem Strahlenmodell beschreiben; Reflexion beschreiben“. Fermat’sches Prinzip fehlt (siehe eigenes Thema)."
  },
  "st-ph-k10-optik-fermat": {
    "sources": [],
    "note": "Lücke: „Fermat’sches Prinzip als grundlegendes Naturgesetz anschaulich beschreiben“; kein Master."
  },
  "st-ph-k10-optik-lichtgeschwindigkeit-medien": {
    "sources": [
      "physik-klasse-6:ph-k6-lb2-lichtgeschwindigkeit"
    ],
    "note": "Wissensbestand „Lichtgeschwindigkeit in verschiedenen Medien und im Vakuum“; Master deckt nur Vakuum-c und Lichtjahr, Medien/Brechzahl fehlen (teilweise)."
  },
  "st-ph-k10-optik-brechung": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-brechung"
    ],
    "note": "Sachkompetenz „Brechungsgesetz quantitativ herleiten“; verbindliches Experiment."
  },
  "st-ph-k10-optik-totalreflexion": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-totalreflexion"
    ],
    "note": "Wissensbestand „Totalreflexion, Lichtleiter“; Bewertung Lichtleiter für globale Kommunikation."
  },
  "st-ph-k10-optik-dispersion": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-dispersion",
      "physik-klasse-6:ph-k6-lbw-spektrum",
      "physik-jgs-12-gk:ph-j12gk-lbw-regenbogen"
    ],
    "note": "Erkenntnisgewinnung „Grenzen des Strahlenmodells am Beispiel der Dispersion erkennen“."
  },
  "st-ph-k10-optik-linsen": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-linse",
      "physik-jgs-12-gk:ph-j12gk-lb2-linse",
      "physik-jgs-12-gk:ph-j12gk-lb2-bild"
    ],
    "note": "Wissensbestand „Bildentstehung an Sammellinsen: Abbildungsgleichung, Abbildungsmaßstab“; verbindliches Experiment. Master GK 12 (Praktikum Optik)."
  },
  "st-ph-k10-optik-fernrohr": {
    "sources": [
      "physik-klasse-10:ph-k10-lbw-fernrohr",
      "physik-klasse-10:ph-k10-lbw-teleskop"
    ],
    "note": "Wissensbestand „Strahlengang am Fernrohr“."
  },
  "st-ph-k10-radioaktivitaet-atomkern": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb4-kernhuelle",
      "physik-jgs-12-lk:ph-j12lk-lb6-aufbau",
      "physik-jgs-12-lk:ph-j12lk-lb6-kerne"
    ],
    "note": "Wissensbestand „Atomkern: Aufbau, Nukleonen, Isotope, Symbolschreibweise“."
  },
  "st-ph-k10-radioaktivitaet-strahlungsarten": {
    "sources": [
      "physik-klasse-9:ph-k9-lbw-strahlung",
      "physik-klasse-9:ph-k9-lbw-radioaktivitaet",
      "physik-jgs-12-gk:ph-j12gk-lb4-arten"
    ],
    "note": "Wissensbestand „Strahlungsarten, Eigenschaften, Nachweismöglichkeiten“."
  },
  "st-ph-k10-radioaktivitaet-zerfallsgleichungen": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb6-zerfall"
    ],
    "note": "Sachkompetenz „Vorgänge im Atomkern mit Zerfallsgleichungen beschreiben“. Master LK 12."
  },
  "st-ph-k10-radioaktivitaet-zerfall-stochastisch": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb4-zerfall"
    ],
    "note": "Wissensbestand „Kernzerfall als stochastischer Prozess; Zerfallskurve“."
  },
  "st-ph-k10-radioaktivitaet-halbwertszeit": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb4-halbwert",
      "physik-jgs-12-lk:ph-j12lk-lb6-halbwert"
    ],
    "note": "Erkenntnisgewinnung „Halbwertszeiten aus Zerfallskurven bestimmen“; Kommunikation C14-Methode."
  },
  "st-ph-k10-radioaktivitaet-aktivitaet": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb6-aktivitaet"
    ],
    "note": "Wissensbestand „Aktivität; Zerfallsgesetz“; Aktivität aus Daten bestimmen (Mittelwert, Streuung)."
  },
  "st-ph-k10-radioaktivitaet-strahlenwirkung": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb4-strahlung",
      "physik-jgs-12-gk:ph-j12gk-lbw-medizin"
    ],
    "note": "Wissensbestand „Wirkung radioaktiver Strahlung; Strahlenschutz; Anwendungen“."
  },
  "st-ph-k10-radioaktivitaet-kernenergie": {
    "sources": [
      "physik-klasse-9:ph-k9-lb2-kernenergie",
      "physik-jgs-12-gk:ph-j12gk-lb4-spaltung",
      "physik-jgs-12-lk:ph-j12lk-lb6-spaltung",
      "physik-jgs-12-lk:ph-j12lk-lb6-bindung"
    ],
    "note": "Wissensbestand „Energiefreisetzung durch Kernumwandlungen: Kernfusion oder Kernspaltung mit Endlagerungsproblematik“."
  },
  "st-ph-k10-gravitation-gravitationsfeld": {
    "sources": [],
    "note": "Lücke: „Gravitationsfeld: homogen/radialsymmetrisch, Feldlinienmodell, Feldstärke als vektorielle Größe, g(r)-Diagramm“; kein Master."
  },
  "st-ph-k10-gravitation-gravitationsgesetz": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-gravitation"
    ],
    "note": "Wissensbestand „Gravitationsgesetz F = G·m₁m₂/r²; Gravitationskonstante“."
  },
  "st-ph-k10-gravitation-kepler-weltbild": {
    "sources": [
      "physik-klasse-10:ph-k10-lb2-kepler",
      "physik-klasse-10:ph-k10-lb2-weltbild"
    ],
    "note": "Kommunikationskompetenz „Kepler’sche Gesetze und Gravitationsgesetz am Beispiel des heliozentrischen Weltbildes darstellen“."
  },
  "st-ph-k10-gravitation-satelliten": {
    "sources": [],
    "note": "Lücke: „1. kosmische Geschwindigkeit herleiten; geostationäre Satelliten und niedriger Erdorbit; Bahnformen“; kein Master."
  },
  "st-ph-k10-klimaphysik-em-spektrum": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-em-spektrum"
    ],
    "note": "Wissensbestand „Bestandteile des elektromagnetischen Spektrums“."
  },
  "st-ph-k10-klimaphysik-absorption-albedo": {
    "sources": [
      "physik-klasse-6:ph-k6-lbw-farben",
      "physik-klasse-6:ph-k6-lbw-filter"
    ],
    "note": "Sachkompetenz „Reflexions- und Absorptionsvermögen von Körpern in Abhängigkeit von ihrer Farbe“. Master aus K6-Wahlbereich Farben (Niveau anheben)."
  },
  "st-ph-k10-klimaphysik-strahlungshaushalt": {
    "sources": [
      "physik-klasse-8:ph-k8-lb2-treibhaus"
    ],
    "note": "Sachkompetenz „Strahlungshaushalt; Eis-Albedo-Wechselwirkung; natürlicher/anthropogener Treibhauseffekt; Rückkopplungen, Kippelemente“."
  },
  "st-ph-k10-klimaphysik-stefan-boltzmann": {
    "sources": [],
    "note": "Lücke: Stefan-Boltzmann-Gesetz P = σ·A·T⁴ exemplarisch anwenden; Solarkonstante (verbindliches Experiment); kein Master."
  },
  "st-ph-k10-klimaphysik-klimaschutz": {
    "sources": [],
    "note": "Lücke: Bewertungskompetenzen Klimaschutzziele, Ozeane als Speicher; kein Master."
  },
  "st-ph-k10-praktikum-planen": {
    "sources": [
      "physik-klasse-10:ph-k10-lb5-planung",
      "physik-klasse-9:ph-k9-lb4-planung",
      "physik-klasse-8:ph-k8-lb4-experiment"
    ],
    "note": "Sachkompetenz „Experimente zu gegebenen Problemstellungen planen; Größen zielgerichtet verändern bzw. konstant halten“."
  },
  "st-ph-k10-praktikum-messen": {
    "sources": [
      "physik-klasse-10:ph-k10-lb5-messung",
      "physik-klasse-10:ph-k10-lb5-praktikum",
      "physik-klasse-9:ph-k9-lb4-praktikum",
      "physik-klasse-8:ph-k8-lbw-messen",
      "physik-klasse-8:ph-k8-lbw-sensor"
    ],
    "note": "Sachkompetenz „Messwerte mithilfe digitaler Werkzeuge erfassen; Messgeräte sicher einsetzen“."
  },
  "st-ph-k10-praktikum-auswerten": {
    "sources": [
      "physik-klasse-10:ph-k10-lb5-auswertung",
      "physik-klasse-9:ph-k9-lb4-auswertung",
      "physik-klasse-9:ph-k9-lb4-diagramm"
    ],
    "note": "Sachkompetenz „aus Messwerten einfache mathematische Zusammenhänge ableiten; Konstanten ermitteln“."
  },
  "st-ph-k10-praktikum-messabweichung": {
    "sources": [
      "physik-klasse-10:ph-k10-lb5-fehler"
    ],
    "note": "Wissensbestand „zufällige und systematische Messabweichungen“."
  },
  "st-ph-k10-praktikum-protokoll": {
    "sources": [
      "physik-klasse-9:ph-k9-lb4-protokoll"
    ],
    "note": "Kommunikationskompetenz „Vorgehen und Ergebnisse von Experimenten zusammenhängend darstellen und präsentieren“."
  },
  "st-ph-qga-mechanik-newton-kraefte": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb2-kraft",
      "physik-jgs-11-gk:ph-j11gk-lb2-mechanik"
    ],
    "note": "Wissensbestand „Newton’sche Axiome; Kräftebilanzen“."
  },
  "st-ph-qga-mechanik-bezugssysteme": {
    "sources": [],
    "note": "Lücke: „Inertialsysteme; Relativbewegungen“; kein Master."
  },
  "st-ph-qga-mechanik-bewegungsgesetze": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb2-gleichfoermig",
      "physik-jgs-11-gk:ph-j11gk-lb2-beschleunigung"
    ],
    "note": "Wissensbestand „Bewegungsgesetze der gleichförmigen und gleichmäßig beschleunigten Bewegung mit Anfangsbedingungen“."
  },
  "st-ph-qga-mechanik-bewegungsdiagramme": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb2-diagramme"
    ],
    "note": "Kommunikationskompetenz „Bewegungsdiagramme zeichnen, interpretieren und daraus Größen ermitteln“."
  },
  "st-ph-qga-mechanik-wurf-senkrecht": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb2-wurf"
    ],
    "note": "Wissensbestand „ungestörte Überlagerung (senkrechter und waagerechter Wurf)“; senkrechter Teil."
  },
  "st-ph-qga-mechanik-wurf-waagerecht": {
    "sources": [],
    "note": "Lücke: „für Würfe Bahngleichungen entwickeln und Wurfweite/-höhe ableiten“; verbindliches Experiment „Bahn eines Wurfes“; kein Master."
  },
  "st-ph-qga-mechanik-kreisbewegung": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb1-kreis"
    ],
    "note": "Sachkompetenz „gleichförmige Kreisbewegung als gleichmäßig beschleunigte Bewegung charakterisieren“."
  },
  "st-ph-qga-mechanik-energie": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb1-energie",
      "physik-jgs-11-gk:ph-j11gk-lb1-bilanz"
    ],
    "note": "Wissensbestand „Energieerhaltungssatz der Mechanik und allgemeiner Energieerhaltungssatz; mechanische Arbeit“. Ekin/Epot/Reibung in Jg 9 genutzt."
  },
  "st-ph-qga-mechanik-impuls": {
    "sources": [],
    "note": "Lücke: „Impuls und Impulserhaltung“; kein GK-Master (LK-Master liegen in der eA-Mechanik)."
  },
  "st-ph-qga-schwingungen-kenngroessen": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb1-mech-schwing",
      "physik-klasse-10:ph-k10-lb1-amplitude",
      "physik-klasse-10:ph-k10-lb1-frequenz",
      "physik-klasse-10:ph-k10-lb1-schwingung"
    ],
    "note": "Wissensbestand „Kenngrößen (Elongation, Amplitude, Frequenz, Periodendauer)“. K10-Master Sek-I-Niveau: nur als Einstieg."
  },
  "st-ph-qga-schwingungen-federschwinger": {
    "sources": [
      "physik-klasse-10:ph-k10-lb1-feder",
      "physik-klasse-10:ph-k10-lb1-pendel"
    ],
    "note": "Verbindliches Experiment „Federschwinger“; Periodendauer-Gleichung anwenden."
  },
  "st-ph-qga-schwingungen-resonanz": {
    "sources": [],
    "note": "Lücke: „erzwungene Schwingungen und Resonanz; Gefahren durch Resonanz“; kein GK-Master (LK-Resonanz ist in eA)."
  },
  "st-ph-qga-schwingungen-wellen": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb1-wellen",
      "physik-klasse-10:ph-k10-lb1-welle"
    ],
    "note": "Wissensbestand „mechanische Wellen: Begriff, Kenngrößen; Transversal- und Longitudinalwellen“."
  },
  "st-ph-qga-schwingungen-huygens-polarisation": {
    "sources": [],
    "note": "Lücke: Huygens’sches Prinzip, lineare Polarisation, stehende Welle (Wellenlängenbestimmung); kein GK-Master."
  },
  "st-ph-qga-licht-em-welle": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb1-welle",
      "physik-klasse-10:ph-k10-lb4-em"
    ],
    "note": "Wissensbestand „Licht als elektromagnetische Welle ohne Trägermedium“."
  },
  "st-ph-qga-licht-spektrum": {
    "sources": [
      "physik-klasse-10:ph-k10-lb4-spektrum"
    ],
    "note": "Wissensbestand „Wellenlängenbereiche des Spektrums“."
  },
  "st-ph-qga-licht-interferenz": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb1-interferenz",
      "physik-jgs-12-gk:ph-j12gk-lb1-beugung"
    ],
    "note": "Wissensbestand „Interferenz durch Beugung am Doppelspalt und Gitter“; verbindliches Experiment Gitter."
  },
  "st-ph-qga-licht-wellenlaenge": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb1-cf",
      "physik-jgs-12-gk:ph-j12gk-lb1-licht"
    ],
    "note": "Wissensbestand „Wellenlängen und Frequenzen von monochromatischem Licht“."
  },
  "st-ph-qga-licht-lichtgeschwindigkeit": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lbw-lichtgeschwindigkeit"
    ],
    "note": "Erkenntnisgewinnung „Vakuumlichtgeschwindigkeit als Obergrenze für Geschwindigkeiten von Objekten benennen“."
  },
  "st-ph-qga-licht-dispersion-polarisation": {
    "sources": [],
    "note": "Lücke: „Phänomene Dispersion, Polarisation, Streuung; Farben an dünnen Schichten“; kein Master (k10:lb3-dispersion ist in Jg 10 genutzt)."
  },
  "st-ph-qga-efeld-feldstaerke": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb4-efeld"
    ],
    "note": "Wissensbestand „elektrostatisches Feld: Feldlinien, elektrische Feldstärke, homogene/inhomogene Felder“."
  },
  "st-ph-qga-efeld-superposition": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb2-faraday"
    ],
    "note": "Wissensbestand „Superposition von Feldern, zeichnerische Addition zweier Vektoren“."
  },
  "st-ph-qga-efeld-kraft": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb4-kraft",
      "physik-jgs-11-gk:ph-j11gk-lb4-felder"
    ],
    "note": "Sachkompetenz „Kraftwirkungen zwischen geladenen Körpern in elektrischen Feldern beschreiben“."
  },
  "st-ph-qga-efeld-energie-ev": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb4-ev"
    ],
    "note": "Wissensbestand „kinetische Energie und Geschwindigkeit im Längsfeld; Elektronenvolt“."
  },
  "st-ph-qga-efeld-querfeld": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb4-bahn"
    ],
    "note": "Sachkompetenz „Bewegung von Ladungsträgern im Feld beschreiben und mit Wurfbewegungen vergleichen“."
  },
  "st-ph-qga-efeld-kondensator": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb3-kondensator",
      "physik-jgs-11-gk:ph-j11gk-lbw-anwendungen"
    ],
    "note": "Wissensbestand „Plattenkondensator: Kapazität, Kondensator als Energiespeicher“; Speicherkondensatoren im Fahrradrücklicht."
  },
  "st-ph-qga-efeld-entladung": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb3-laden",
      "physik-jgs-11-gk:ph-j11gk-lb3-messung",
      "physik-jgs-11-gk:ph-j11gk-lb3-praktikum"
    ],
    "note": "Verbindliches Experiment „Aufnahme der Entladekurve eines Kondensators“."
  },
  "st-ph-qga-bfeld-magnetfeld": {
    "sources": [],
    "note": "Lücke: Magnetfelder und Feldlinienbilder; GK-Master fehlt (LK-Master j11lk:lb8-* sind in Jg 7/8 und eA verteilt)."
  },
  "st-ph-qga-bfeld-flussdichte": {
    "sources": [],
    "note": "Lücke: „magnetische Flussdichte B“; kein GK-Master."
  },
  "st-ph-qga-bfeld-lorentzkraft": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb4-lorentz"
    ],
    "note": "Wissensbestand „Lorentzkraft und daraus folgende Kreisbahnen (qualitativ)“."
  },
  "st-ph-qga-induktion-induktionsgesetz": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb5-induktion",
      "physik-jgs-11-gk:ph-j11gk-lb5-fluss"
    ],
    "note": "Wissensbestand „Induktionsspannung U_ind = −N·ΔΦ/Δt; magnetischer Fluss“."
  },
  "st-ph-qga-induktion-lenz": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb5-lenz"
    ],
    "note": "Wissensbestand „Lenz’sche Regel“."
  },
  "st-ph-qga-induktion-generator-transformator": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb5-generator"
    ],
    "note": "Wissensbestand „Generatorprinzip; Transformator (Spannungs- und Stromstärkeübersetzung)“; verbindliches Experiment „Transformatorgesetze“."
  },
  "st-ph-qga-induktion-spule": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb3-spule"
    ],
    "note": "Wissensbestand „Spule und Induktion“."
  },
  "st-ph-qga-induktion-schwingkreis": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb1-em-schwing",
      "physik-jgs-11-gk:ph-j11gk-lbw-filter"
    ],
    "note": "Wissensbestand „Energieumwandlungen am elektromagnetischen Schwingkreis (qualitativ)“."
  },
  "st-ph-qga-quantenobjekte-photoeffekt": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb3-photo"
    ],
    "note": "Wissensbestand „Photoeffekt, Deutung nach Einstein, Photonenhypothese“."
  },
  "st-ph-qga-quantenobjekte-photon-planck": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb3-photon"
    ],
    "note": "Wissensbestand „Energie von Photonen, Planck’sches Wirkungsquantum; Energiebilanz“."
  },
  "st-ph-qga-quantenobjekte-planck-experiment": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lbw-konstanten"
    ],
    "note": "Verbindliches Experiment „Bestimmung eines Näherungswertes für das Planck’sche Wirkungsquantum“; Master „Bestimmung elementarer Naturkonstanten“."
  },
  "st-ph-qga-quantenobjekte-elektronenwellen": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb3-debroglie",
      "physik-jgs-12-gk:ph-j12gk-lb3-dualismus"
    ],
    "note": "Wissensbestand „de Broglie-Beziehung; Interferenz am Doppelspalt – Experiment von Jönsson“."
  },
  "st-ph-qga-quantenobjekte-wesenszuege": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb3-quanten",
      "physik-jgs-12-gk:ph-j12gk-lb3-grenze"
    ],
    "note": "Wissensbestand „(Wesenszüge) der Quantentheorie im Überblick“."
  },
  "st-ph-qga-atommodell-atommodelle": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb4-atommodell"
    ],
    "note": "Kommunikationskompetenz „historische Entwicklung der Atommodelle aufzeigen“."
  },
  "st-ph-qga-atommodell-energiestufen": {
    "sources": [],
    "note": "Lücke: „Energiestufenmodell; Energiewerte für Wasserstoff; Orbitale als Nachweiswahrscheinlichkeiten“; kein GK-Master."
  },
  "st-ph-qga-atommodell-linienspektren": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb4-spektrum",
      "physik-jgs-12-gk:ph-j12gk-lb4-atomhuelle"
    ],
    "note": "Wissensbestand „Emission und Absorption; Entstehung von Linienspektren; Wellenlänge aus Energieniveaus“."
  },
  "st-ph-qga-praktikum-experimentalpraktikum": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb2-optik",
      "physik-jgs-11-gk:ph-j11gk-lbw-messen-modell"
    ],
    "note": "S. 69: „Bestimmung physikalischer Größen/Näherungswerte für Naturkonstanten“, „Messwerterfassung mit Sensoren“, „Phänomene modellieren“."
  },
  "st-ph-qga-praktikum-messunsicherheit": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb2-fehler"
    ],
    "note": "S. 69: „Messunsicherheiten als Teil des Messergebnisses beschreiben“."
  },
  "st-ph-qga-praktikum-aufgabenpraktikum": {
    "sources": [],
    "note": "Lücke S. 71–72: Aufgabenpraktikum, Lösungsstrategien (Kräfte-/Energiebilanzen, Idealisierung, Modellauswahl, Nutzwertanalyse); kein Master."
  },
  "st-ph-qea-schwingungen-harmonisch": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb1-harmonisch",
      "physik-jgs-12-lk:ph-j12lk-lb1-schwingung"
    ],
    "note": "Wissensbestand „Modell Harmonischer Oszillator: lineares Kraftgesetz; s(t) = ŝ·sin(ω·t + φ₀)“."
  },
  "st-ph-qea-schwingungen-pendel-feder": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb1-pendel"
    ],
    "note": "Wissensbestand „Fadenpendel (Kleinwinkelnäherung) und Federschwinger: Periodendauer“."
  },
  "st-ph-qea-schwingungen-energie": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb1-energie"
    ],
    "note": "Wissensbestand „Energieumwandlungen“."
  },
  "st-ph-qea-schwingungen-daempfung": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb1-daempfung"
    ],
    "note": "Wissensbestand „ungedämpfte und schwach gedämpfte Schwingungen“."
  },
  "st-ph-qea-schwingungen-resonanz": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb1-erzwungene",
      "physik-jgs-12-lk:ph-j12lk-lb1-resonanz"
    ],
    "note": "Wissensbestand „freie und erzwungene Schwingungen; Resonanz, Resonanzkurve“; Experiment gekoppelte Pendel/Resonanz."
  },
  "st-ph-qea-wellen-wellenbegriff": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb2-typen",
      "physik-jgs-12-lk:ph-j12lk-lb2-wellen",
      "physik-jgs-12-lk:ph-j12lk-lb2-cf"
    ],
    "note": "Wissensbestand „Wellenbegriff; Kenngrößen; Transversal- und Longitudinalwellen“."
  },
  "st-ph-qea-wellen-eigenschaften": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb2-interferenz",
      "physik-jgs-12-lk:ph-j12lk-lb2-beugung"
    ],
    "note": "Wissensbestand „Huygens’sches Prinzip; Reflexion, Brechung, Beugung; Interferenz, Gangunterschied, Kohärenz“ (Huygens-Anteil teilweise)."
  },
  "st-ph-qea-wellen-polarisation": {
    "sources": [],
    "note": "Lücke: „lineare Polarisation von Transversalwellen“; kein Master."
  },
  "st-ph-qea-wellen-stehende-wellen": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb2-stehend"
    ],
    "note": "Verbindliches Experiment „Stehende Welle“."
  },
  "st-ph-qea-wellen-schall": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lbw-akustik",
      "physik-jgs-12-gk:ph-j12gk-lbw-schall"
    ],
    "note": "Wissensbestand „Schallwellen: Kenngrößen, Schallgeschwindigkeit, Infra-/Ultraschall, Anwendungen“."
  },
  "st-ph-qea-licht-em-welle": {
    "sources": [
      "physik-klasse-10:ph-k10-lb4-hertz"
    ],
    "note": "Wissensbestand „Licht als elektromagnetische Welle ohne Trägermedium“. Master Sek-I-Niveau."
  },
  "st-ph-qea-licht-interferenz": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-beugung",
      "physik-klasse-10:ph-k10-lb3-interferenz"
    ],
    "note": "Wissensbestand „Superposition, Interferenz durch Beugung am Doppelspalt und Gitter“; Experiment Gitter. Master Sek-I-Niveau (GK-Master sind in gA)."
  },
  "st-ph-qea-licht-wellenlaenge": {
    "sources": [
      "physik-klasse-10:ph-k10-lb3-cf"
    ],
    "note": "Wissensbestand „Wellenlängen und Frequenzen von monochromatischem Licht“."
  },
  "st-ph-qea-licht-spektren": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb5-spektrum"
    ],
    "note": "Wissensbestand „Spektren und Spektralanalyse: Aussehen, Entstehung, Erzeugung“."
  },
  "st-ph-qea-licht-interferometer-schichten": {
    "sources": [],
    "note": "Lücke: Aufbau/Funktion eines Interferometers; Farben an dünnen Schichten; Röntgenstrahlung; kein Master."
  },
  "st-ph-qea-licht-dispersion-polarisation": {
    "sources": [],
    "note": "Lücke: „Phänomene Dispersion, Polarisation und Streuung“; kein Master (k10:lb3-dispersion in Jg 10)."
  },
  "st-ph-qea-mechanik-newton": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb3-newton",
      "physik-jgs-11-lk:ph-j11lk-lb3-traegheit",
      "physik-jgs-11-lk:ph-j11lk-lb3-kraft",
      "physik-jgs-11-lk:ph-j11lk-lb3-wechselwirkung",
      "physik-jgs-11-lk:ph-j11lk-lb3-anwendung"
    ],
    "note": "Wissensbestand „Newton’sche Axiome; Kräftebilanzen auch mit Reibung“ (Master liegen in LK-Block „Kräfte“)."
  },
  "st-ph-qea-mechanik-kraefte-zerlegung": {
    "sources": [],
    "note": "Lücke: Kräftezerlegung/geneigte Ebene mit Reibung; passender Master k10:lb1n-superposition ist in Jg 9 genutzt (ggf. allowRepeat im Folgeplan)."
  },
  "st-ph-qea-mechanik-kinematik": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb2-ort",
      "physik-jgs-11-lk:ph-j11lk-lb2-kinematik",
      "physik-jgs-11-lk:ph-j11lk-lb2-geschwindigkeit",
      "physik-jgs-11-lk:ph-j11lk-lb2-beschleunigung",
      "physik-jgs-11-lk:ph-j11lk-lb2-gleichungen"
    ],
    "note": "Wissensbestand „Bewegungsgesetze … mit Anfangsbedingungen unter Nutzung der Infinitesimalrechnung“."
  },
  "st-ph-qea-mechanik-wurf": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb5-wurf",
      "physik-jgs-11-lk:ph-j11lk-lb5-bahn"
    ],
    "note": "Wissensbestand „ungestörte Überlagerung von Bewegungen (senkrechter und waagerechter Wurf)“. Master „Schräger Wurf“ geht darüber hinaus."
  },
  "st-ph-qea-mechanik-kreisbewegung": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb5-kreis",
      "physik-jgs-11-lk:ph-j11lk-lb5-kurven",
      "physik-jgs-11-lk:ph-j11lk-lb5-zentripetal"
    ],
    "note": "Sachkompetenz „gleichförmige Kreisbewegung als gleichmäßig beschleunigte Bewegung in verschiedenen Bezugssystemen“."
  },
  "st-ph-qea-mechanik-energie-arbeit": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb1-energie",
      "physik-jgs-11-lk:ph-j11lk-lb1-arbeit-energie"
    ],
    "note": "Wissensbestand „Energieerhaltungssatz; mechanische Arbeit: Arten, Bilanzgleichungen mit Reibung, F(s)-Diagramm“."
  },
  "st-ph-qea-mechanik-impuls-stoss": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb1-impuls",
      "physik-jgs-11-lk:ph-j11lk-lb1-erhaltung",
      "physik-jgs-11-lk:ph-j11lk-lb1-stoss"
    ],
    "note": "Wissensbestand „Impuls und Impulserhaltung; zentrale elastische und unelastische Stöße“."
  },
  "st-ph-qea-mechanik-beschleunigte-systeme": {
    "sources": [],
    "note": "Lücke: „Inertialsysteme und beschleunigte Systeme; Relativbewegungen“; kein Master."
  },
  "st-ph-qea-efeld-ladung-feld": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb7-ladung",
      "physik-jgs-11-lk:ph-j11lk-lb7-efeld",
      "physik-jgs-11-lk:ph-j11lk-lb7-feldstaerke",
      "physik-jgs-11-lk:ph-j11lk-lb7-linien"
    ],
    "note": "Wissensbestand „elektrostatisches Feld: Feldlinien, Feldstärke, Coulomb’sches Gesetz“ (Coulomb-Anteil prüfen)."
  },
  "st-ph-qea-efeld-potenzial": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb7-potential"
    ],
    "note": "Wissensbestand „Potenzial, Spannung als Potenzialdifferenz; Arbeit im homogenen und radialen Feld“."
  },
  "st-ph-qea-efeld-plattenkondensator": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb7-platten"
    ],
    "note": "Wissensbestand „Plattenkondensator: Struktur des Feldes, Kapazität, Energie des Feldes“."
  },
  "st-ph-qea-efeld-ladekurve": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb3-laden"
    ],
    "note": "[allowRepeat] allowRepeat: Lehrplan eA S. 82: „Auf- und Entladung eines Kondensators“, verbindliches Experiment „Lade- oder Entladekurve“ – gleicher Inhalt wie gA (S. 61).",
    "allowRepeat": true
  },
  "st-ph-qea-efeld-teilchen-querfeld": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb9-efeld",
      "physik-jgs-11-gk:ph-j11gk-lb4-ablenkung",
      "physik-jgs-11-gk:ph-j11gk-lb4-anwendung"
    ],
    "note": "Wissensbestand „Bewegung von Ladungsträgern im elektrischen Feld; Anwendungen: Elektronenstrahlröhre und Linearbeschleuniger“."
  },
  "st-ph-qea-efeld-elementarladung": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb4-millikan",
      "physik-jgs-11-gk:ph-j11gk-lbw-e"
    ],
    "note": "Wissensbestand „Bestimmung der Elementarladung: Millikan-Versuch“ (nur eA)."
  },
  "st-ph-qea-bfeld-magnetfeld": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb8-magnet",
      "physik-jgs-11-lk:ph-j11lk-lb8-mfeld",
      "physik-jgs-11-lk:ph-j11lk-lb8-linien"
    ],
    "note": "Wissensbestand „magnetisches Feld: Dauermagnet, Erdmagnetfeld, Leiter, Spule; Feldformen, Feldlinienbilder“. Leiter-/Spulenmaster sind in Jg 7/8."
  },
  "st-ph-qea-bfeld-spulenfeld": {
    "sources": [],
    "note": "Lücke: „homogenes magnetisches Feld und magnetische Flussdichte einer Spule“; passende Master j11lk:lb8-spule in Jg 7/8 genutzt."
  },
  "st-ph-qea-bfeld-lorentz": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb9-lorentz",
      "physik-jgs-11-lk:ph-j11lk-lb9-teilchen",
      "physik-jgs-11-lk:ph-j11lk-lb9-bahn"
    ],
    "note": "Wissensbestand „Lorentzkraft; Bewegung von Ladungsträgern im homogenen Magnetfeld“."
  },
  "st-ph-qea-bfeld-hall-spezifische-ladung": {
    "sources": [],
    "note": "Lücke: „Hall-Effekt; Bestimmung der spezifischen Ladung eines Elektrons“; kein Master."
  },
  "st-ph-qea-bfeld-massenspektrograph": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb9-anwendung"
    ],
    "note": "Wissensbestand „Massenspektrograph“."
  },
  "st-ph-qea-induktion-induktionsgesetz": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb10-fluss",
      "physik-jgs-11-lk:ph-j11lk-lb10-induktion",
      "physik-jgs-11-lk:ph-j11lk-lb10-induktionsspannung",
      "physik-jgs-11-lk:ph-j11lk-lb10-em-feld"
    ],
    "note": "Wissensbestand „Induktionsgesetz in differenzieller Form; magnetischer Fluss“."
  },
  "st-ph-qea-induktion-lenz-wirbel": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb10-lenz",
      "physik-jgs-11-lk:ph-j11lk-lb10-wirbelstrom"
    ],
    "note": "Wissensbestand „Lenz’sche Regel; Wirbelströme“."
  },
  "st-ph-qea-induktion-generator-transformator": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb10-generator",
      "physik-jgs-11-lk:ph-j11lk-lb10-transformator"
    ],
    "note": "Wissensbestand „Generatorprinzip; Transformator: Spannungs- und Stromstärkeübersetzung, Rückwirkung bei Belastung“."
  },
  "st-ph-qea-induktion-selbstinduktion": {
    "sources": [
      "physik-jgs-11-gk:ph-j11gk-lb5-selbstinduktion"
    ],
    "note": "Wissensbestand „Spule und Induktion: Selbstinduktion, Induktivität, Energie des magnetischen Feldes, Ein- und Ausschaltvorgang“ (nur eA)."
  },
  "st-ph-qea-wechselstrom-wechselstromkreis": {
    "sources": [],
    "note": "Lücke: Wechselstromkreis, zeitlicher Verlauf, Momentan-/Effektivwerte; kein Master (k9:lb2-generator in Jg 9)."
  },
  "st-ph-qea-wechselstrom-wechselstromwiderstaende": {
    "sources": [],
    "note": "Lücke: Wechselstromwiderstände XL, XC, Phasenbeziehungen; kein Master."
  },
  "st-ph-qea-wechselstrom-schwingkreis": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb1-lc",
      "physik-jgs-12-lk:ph-j12lk-lb1-energieumsatz"
    ],
    "note": "Wissensbestand „ideale Schwingkreis, Thomson’sche Schwingungsgleichung; Energieumsatz“."
  },
  "st-ph-qea-relativitaet-galilei-michelson": {
    "sources": [],
    "note": "Lücke: Galilei-Transformation, Michelson-Experiment; kein Master."
  },
  "st-ph-qea-relativitaet-postulate": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb6-postulate",
      "physik-jgs-11-lk:ph-j11lk-lb6-relativitaet",
      "physik-jgs-11-lk:ph-j11lk-lb6-c",
      "physik-jgs-11-gk:ph-j11gk-lbw-relativitaet"
    ],
    "note": "Wissensbestand „Einsteinpostulate; Relativität der Zeit, Uhrensynchronisation, Gleichzeitigkeit“."
  },
  "st-ph-qea-relativitaet-zeitdilatation": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb6-zeit"
    ],
    "note": "Wissensbestand „Zeitdilatation und Eigenzeit; Lorentz-Faktor“."
  },
  "st-ph-qea-relativitaet-laengenkontraktion": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb6-laenge"
    ],
    "note": "Wissensbestand „Längenkontraktion“."
  },
  "st-ph-qea-relativitaet-masse-energie": {
    "sources": [],
    "note": "Lücke: relativistische Massenzunahme, Ruheenergie, Energie-Masse-Beziehung, Teilchenbeschleuniger; kein Master."
  },
  "st-ph-qea-quantenobjekte-photoeffekt": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb4-photo"
    ],
    "note": "Wissensbestand „Photoeffekt, Deutung nach Einstein, Photonenhypothese“."
  },
  "st-ph-qea-quantenobjekte-photonen": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb4-photon",
      "physik-jgs-12-lk:ph-j12lk-lb4-photonengas"
    ],
    "note": "Wissensbestand „Energie und Impuls von Photonen“."
  },
  "st-ph-qea-quantenobjekte-planck-experiment": {
    "sources": [],
    "note": "Lücke: verbindliches Experiment Planck’sches Wirkungsquantum; Master j11gk:lbw-konstanten ist in gA genutzt."
  },
  "st-ph-qea-quantenobjekte-materiewellen": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb4-debroglie",
      "physik-jgs-12-lk:ph-j12lk-lb4-dualismus"
    ],
    "note": "Wissensbestand „de Broglie-Beziehung; Beugung in der Elektronenbeugungsröhre; Jönsson“."
  },
  "st-ph-qea-quantenobjekte-compton": {
    "sources": [
      "physik-jgs-12-gk:ph-j12gk-lb3-compton"
    ],
    "note": "Wissensbestand „Wechselwirkung von Photonen und Elektronen beim Compton-Effekt“ (nur eA). Master GK 12."
  },
  "st-ph-qea-quantenobjekte-unbestimmtheit": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb4-heisenberg",
      "physik-jgs-12-lk:ph-j12lk-lb4-unschaerfe",
      "physik-jgs-12-gk:ph-j12gk-lb3-unschaerfe"
    ],
    "note": "Wissensbestand „Ort-Impuls-Unbestimmtheit; Unbestimmtheitsrelation von Heisenberg“."
  },
  "st-ph-qea-quantenobjekte-quantentheorie": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb4-quanten"
    ],
    "note": "Wissensbestand „Wesenszüge der Quantentheorie; stochastische Deutung mit Betragsquadrat der Wellenfunktion; Verschränkung/Nichtlokalität“. Master deckt nur den Überblick, Delayed-Choice/Mach-Zehnder fehlen (teilweise)."
  },
  "st-ph-qea-atommodell-potenzialtopf": {
    "sources": [],
    "note": "Lücke: „Modell eindimensionaler Potenzialtopf und seine Grenzen“; kein Master."
  },
  "st-ph-qea-atommodell-atommodelle": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb5-rutherford",
      "physik-jgs-12-lk:ph-j12lk-lb5-bohr",
      "physik-jgs-12-lk:ph-j12lk-lb5-atom",
      "physik-jgs-12-lk:ph-j12lk-lb5-niveaus"
    ],
    "note": "Wissensbestand „qualitative Betrachtung eines quantenmechanischen Atommodells: Energiestufenmodell, Energiewerte für Wasserstoff“."
  },
  "st-ph-qea-atommodell-orbitale": {
    "sources": [],
    "note": "Lücke: „Klassifizierung der Orbitale durch Quantenzahlen; Ausblick Mehrelektronensysteme, Pauli-Prinzip“; kein Master."
  },
  "st-ph-qea-atommodell-emission-absorption": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb5-anregung",
      "physik-jgs-12-lk:ph-j12lk-lb5-linienspektrum"
    ],
    "note": "Wissensbestand „Emission und Absorption; Veranschaulichung im Energieniveauschema; Entstehung von Linienspektren“."
  },
  "st-ph-qea-atommodell-franck-hertz": {
    "sources": [
      "physik-jgs-12-lk:ph-j12lk-lb5-franck-hertz",
      "physik-jgs-12-gk:ph-j12gk-lb4-franck-hertz"
    ],
    "note": "Wissensbestand „Franck-Hertz-Experiment“ (nur eA)."
  },
  "st-ph-qea-atommodell-roentgenspektrum": {
    "sources": [],
    "note": "Lücke: „Entstehung des kontinuierlichen und diskreten Röntgenspektrums“; kein Master."
  },
  "st-ph-qea-praktikum-planen": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb11-planung",
      "physik-jgs-11-lk:ph-j11lk-lb3p-planen"
    ],
    "note": "S. 93: „Zu gegebenen Problemstellungen Hypothesen aufstellen und Experimente zu ihrer Überprüfung planen“."
  },
  "st-ph-qea-praktikum-messen": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb11-messung",
      "physik-jgs-11-lk:ph-j11lk-lb3p-messen",
      "physik-jgs-11-lk:ph-j11lk-lb3p-foto",
      "physik-jgs-11-lk:ph-j11lk-lbw-messen",
      "physik-jgs-11-lk:ph-j11lk-lbw-kalibrierung"
    ],
    "note": "S. 93: „Messwerterfassung mit Sensoren und Auswertung mithilfe des Computers“."
  },
  "st-ph-qea-praktikum-auswerten": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb11-auswertung",
      "physik-jgs-11-lk:ph-j11lk-lb3p-auswerten",
      "physik-jgs-11-lk:ph-j11lk-lb3p-modell"
    ],
    "note": "S. 93: „aus Messwerten mathematische Zusammenhänge ableiten; Phänomene modellieren“."
  },
  "st-ph-qea-praktikum-unsicherheit": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb11-unsicherheit",
      "physik-jgs-11-lk:ph-j11lk-lb3p-fehler"
    ],
    "note": "S. 93: „Messunsicherheiten als Teil des Messergebnisses“."
  },
  "st-ph-qea-praktikum-bericht": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb11-praktikum",
      "physik-jgs-11-lk:ph-j11lk-lb11-bericht"
    ],
    "note": "S. 94: „Vorgehen und Ergebnisse von Experimenten in verschiedenen Formen darstellen“."
  },
  "st-ph-qea-praktikum-beispielexperimente": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb3p-kraftmesser",
      "physik-jgs-11-lk:ph-j11lk-lb3p-luftreibung"
    ],
    "note": "S. 93: „Zusammenhänge zwischen physikalischen Größen (z. B. Federkonstante und Eigenfrequenz)“; Fallbeschleunigung."
  },
  "st-ph-qea-aufgabenpraktikum-modelle-simulation": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lb4-modell",
      "physik-jgs-11-lk:ph-j11lk-lb4-annahmen",
      "physik-jgs-11-lk:ph-j11lk-lb4-grenzen",
      "physik-jgs-11-lk:ph-j11lk-lb4-simulation",
      "physik-jgs-11-lk:ph-j11lk-lb4-numerisch"
    ],
    "note": "S. 96: „Reduktion der Komplexität (Vereinfachung und Idealisierung); Auswahl von Modellen“."
  },
  "st-ph-qea-aufgabenpraktikum-anwendungsprobleme": {
    "sources": [
      "physik-jgs-11-lk:ph-j11lk-lbw-fahren",
      "physik-jgs-11-lk:ph-j11lk-lbw-bremsen"
    ],
    "note": "S. 96: Lösungsstrategien „Energie- und Impulsbilanzen; Kraftansätze“; Kontext Straßenverkehr (Bewertungskompetenz „Stoßvorgänge im Straßenverkehr“)."
  }
}
```

## Controller-Korrektur: Oberstufen-Quellen entfernt

Regel (Controller-Entscheidung 03.12.2026): Für Sek-I-Klassen (Kl. 6–10 inkl. Gym-ST Jg 10/Einführungsphase) keine Quellen aus den JGS-11/12-Mastern (`physik-jgs-*`). Die Quellen wurden in der Umsetzung (`src/curriculum/physikLehrplanData*.ts`) entfernt; Themen ohne verbleibende Quelle sind leere Platzhalter. Die JSON-Blöcke oben bleiben unverändert (Rohstand des Agents).

### gym-sachsen-anhalt-physik: 32 entfernte Quelle(n)

| Pack-Thema | entfernte Quelle | Grund | Folge |
|---|---|---|---|
| `st-ph-k6-strahlenoptik-weiten-bestimmen` | `physik-jgs-12-gk:ph-j12gk-lb2-brennweite` | Sek-I-Klasse (st-physik-klasse-6): keine JGS-11/12-Master + `physik-erg:ph-erg-optik-weiten-bestimmen-experiment` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k78-gase-vielteilchen-gas` | `physik-jgs-12-lk:ph-j12lk-lbw-gas` | Sek-I-Klasse (st-physik-klasse-7-8): keine JGS-11/12-Master + `physik-erg:ph-erg-waerme-gase-teilchenmodell-druck` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k78-gase-vielteilchen-gas` | `physik-jgs-12-lk:ph-j12lk-lbw-druck` | Sek-I-Klasse (st-physik-klasse-7-8): keine JGS-11/12-Master + `physik-erg:ph-erg-waerme-gase-teilchenmodell-druck` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k78-gase-zustandsaenderungen` | `physik-jgs-12-lk:ph-j12lk-lb7-gas` | Sek-I-Klasse (st-physik-klasse-7-8): keine JGS-11/12-Master + `physik-erg:ph-erg-waerme-gase-zustandsaenderungen` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k78-gase-zustandsaenderungen` | `physik-jgs-12-lk:ph-j12lk-lb7-prozess` | Sek-I-Klasse (st-physik-klasse-7-8): keine JGS-11/12-Master + `physik-erg:ph-erg-waerme-gase-zustandsaenderungen` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k78-gase-zustandsaenderungen` | `physik-jgs-12-lk:ph-j12lk-lb7-thermo` | Sek-I-Klasse (st-physik-klasse-7-8): keine JGS-11/12-Master + `physik-erg:ph-erg-waerme-gase-zustandsaenderungen` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k78-gase-hauptsatz` | `physik-jgs-12-lk:ph-j12lk-lb7-hs1` | Sek-I-Klasse (st-physik-klasse-7-8): keine JGS-11/12-Master + `physik-erg:ph-erg-waerme-volumenarbeit-hauptsatz` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k78-gase-verbrennungsmotor` | `physik-jgs-12-lk:ph-j12lk-lb7-wirkungsgrad` | Sek-I-Klasse (st-physik-klasse-7-8): keine JGS-11/12-Master + `physik-erg:ph-erg-waerme-verbrennungsmotor-gym` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k78-stromkreise-elektromagnet` | `physik-jgs-11-lk:ph-j11lk-lb8-strom` | Sek-I-Klasse (st-physik-klasse-7-8): keine JGS-11/12-Master + `physik-erg:ph-erg-elek-elektromagnet` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k78-stromkreise-elektromagnet` | `physik-jgs-11-lk:ph-j11lk-lb8-spule` | Sek-I-Klasse (st-physik-klasse-7-8): keine JGS-11/12-Master + `physik-erg:ph-erg-elek-elektromagnet` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k9-induktion-halbleiter` | `physik-jgs-11-gk:ph-j11gk-lbw-halbleiter` | Sek-I-Klasse (st-physik-klasse-9): keine JGS-11/12-Master | Thema behält 2 Quelle(n) |
| `st-ph-k9-induktion-halbleiter` | `physik-jgs-11-lk:ph-j11lk-lbw-diode` | Sek-I-Klasse (st-physik-klasse-9): keine JGS-11/12-Master | Thema behält 2 Quelle(n) |
| `st-ph-k9-mechanik-arbeit-energie` | `physik-jgs-11-gk:ph-j11gk-lb1-epot` | Sek-I-Klasse (st-physik-klasse-9): keine JGS-11/12-Master + `physik-erg:ph-erg-energie-hubarbeit-energie-gym` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k9-mechanik-arbeit-energie` | `physik-jgs-11-gk:ph-j11gk-lb1-ekin` | Sek-I-Klasse (st-physik-klasse-9): keine JGS-11/12-Master + `physik-erg:ph-erg-energie-hubarbeit-energie-gym` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k9-mechanik-reibungsarbeit` | `physik-jgs-11-gk:ph-j11gk-lb1-reibung` | Sek-I-Klasse (st-physik-klasse-9): keine JGS-11/12-Master + `physik-erg:ph-erg-energie-reibungsarbeit-energiebilanz` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-optik-dispersion` | `physik-jgs-12-gk:ph-j12gk-lbw-regenbogen` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master | Thema behält 2 Quelle(n) |
| `st-ph-k10-optik-linsen` | `physik-jgs-12-gk:ph-j12gk-lb2-linse` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master | Thema behält 1 Quelle(n) |
| `st-ph-k10-optik-linsen` | `physik-jgs-12-gk:ph-j12gk-lb2-bild` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master | Thema behält 1 Quelle(n) |
| `st-ph-k10-radioaktivitaet-atomkern` | `physik-jgs-12-gk:ph-j12gk-lb4-kernhuelle` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master + `physik-erg:ph-erg-ost10-kern-nukleonen-isotope` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-radioaktivitaet-atomkern` | `physik-jgs-12-lk:ph-j12lk-lb6-aufbau` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master + `physik-erg:ph-erg-ost10-kern-nukleonen-isotope` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-radioaktivitaet-atomkern` | `physik-jgs-12-lk:ph-j12lk-lb6-kerne` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master + `physik-erg:ph-erg-ost10-kern-nukleonen-isotope` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-radioaktivitaet-strahlungsarten` | `physik-jgs-12-gk:ph-j12gk-lb4-arten` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master | Thema behält 2 Quelle(n) |
| `st-ph-k10-radioaktivitaet-zerfallsgleichungen` | `physik-jgs-12-lk:ph-j12lk-lb6-zerfall` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master + `physik-erg:ph-erg-ost10-zerfallsarten-gleichungen` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-radioaktivitaet-zerfall-stochastisch` | `physik-jgs-12-gk:ph-j12gk-lb4-zerfall` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master + `physik-erg:ph-erg-ost10-zerfall-stochastisch` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-radioaktivitaet-halbwertszeit` | `physik-jgs-12-gk:ph-j12gk-lb4-halbwert` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master + `physik-erg:ph-erg-ost10-halbwertszeit-c14` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-radioaktivitaet-halbwertszeit` | `physik-jgs-12-lk:ph-j12lk-lb6-halbwert` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master + `physik-erg:ph-erg-ost10-halbwertszeit-c14` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-radioaktivitaet-aktivitaet` | `physik-jgs-12-lk:ph-j12lk-lb6-aktivitaet` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master + `physik-erg:ph-erg-ost10-aktivitaet-zerfallsgesetz` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-radioaktivitaet-strahlenwirkung` | `physik-jgs-12-gk:ph-j12gk-lb4-strahlung` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master + `physik-erg:ph-erg-ost10-strahlenwirkung-schutz-gym` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-radioaktivitaet-strahlenwirkung` | `physik-jgs-12-gk:ph-j12gk-lbw-medizin` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master + `physik-erg:ph-erg-ost10-strahlenwirkung-schutz-gym` (gesperrt bis Freigabe, nicht eingemischt) | Thema jetzt Platzhalter |
| `st-ph-k10-radioaktivitaet-kernenergie` | `physik-jgs-12-gk:ph-j12gk-lb4-spaltung` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master | Thema behält 1 Quelle(n) |
| `st-ph-k10-radioaktivitaet-kernenergie` | `physik-jgs-12-lk:ph-j12lk-lb6-spaltung` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master | Thema behält 1 Quelle(n) |
| `st-ph-k10-radioaktivitaet-kernenergie` | `physik-jgs-12-lk:ph-j12lk-lb6-bindung` | Sek-I-Klasse (st-physik-klasse-10): keine JGS-11/12-Master | Thema behält 1 Quelle(n) |

