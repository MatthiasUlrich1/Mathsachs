# Mapping Sekundarschule Sachsen-Anhalt · Geschichte (Hauptschul- und Realschulabschluss)

Nur Auswertung und Gliederungsdaten (`src/curriculum/geschichteLehrplanDataSks.ts`), keine Aufgaben, keine Pack-Verdrahtung. Master = Gymnasium Sachsen Geschichte Klasse 5–10 (Paket 2.0.0), ohne Oberstufen-Themen. Schreibweise `Klassen-ID:Themen-ID`; `sources: []` = Platzhalter.

**Nachtrag 30.12.2026:** Alle als „Lücke“ gezählten Themen haben jetzt eigene Ergänzungsaufgaben (`geschichteErg*.ts`). Diese sind bis zur Freigabe durch den Nutzer gesperrt (`GESCHICHTE_ERG_RELEASED_IDS`). Die Spalte „Lücken“ in den Übersichten nennt den Stand vor der Ergänzung.

## 1. Quelle und Prüfstatus

- **Dokument:** Fachlehrplan Sekundarschule Geschichte, Ministerium für Bildung Sachsen-Anhalt, **Stand 01.08.2019** („In Kraft seit 2012, Anpassung 2019“, Anpassung an die KMK-Strategie „Bildung in der digitalen Welt“).
- **URL (abgerufen, PDF 643 KB, Text mit pdftotext gelesen):** https://www.bildung-lsa.de/files/164f3f97e3adf65ff6f44685dd9e1ced/lp_sks_gesch_01_08_2019.pdf
- **Geltung:** Die Lehrplanseite der Sekundarschule auf bildung-lsa.de (https://www.bildung-lsa.de/informationsportal/unterricht/sekundarschule/schulformbezogene_informationen/lehrplan.htm) verlinkt diese Datei (Abruf am 30.12.2026). Eine neuere Geschichtsfassung wurde nicht gefunden.
- **Ältere Fassung:** Magdeburg 2012 (https://lisa.sachsen-anhalt.de/fileadmin/Bibliothek/Politik_und_Verwaltung/MK/LISA/Unterricht/Lehrplaene/Sek/lp_sks_gesch.pdf, noch abrufbar, **nicht** verwendet). Die Adresse analog zur Biologie (`lp_sks_geschichte.pdf`) liefert 404.
- **Seitenzahlen** = gedruckte Seitenzahl des Dokuments (§3.1 S. 10–11, §3.2 S. 12–16, §3.3 S. 17–22, §3.4 S. 23–29).
- **Prüfstatus:** Kapitel 1–3 gesichtet, Kapitel 3 (alle Kompetenzschwerpunkte: Kompetenzen und grundlegende Wissensbestände) vollständig gelesen. Master-Zuordnung anhand erzeugter Aufgaben geprüft (Stichproben je Master, dazu Stichwortsuche über bis zu 80 Ziehungen je Master), nicht Aufgabe für Aufgabe.
- **Zeitrichtwerte:** keine im Lehrplan, daher kein `ustd`.

## 2. Struktur-Entscheidungen

| Nr | Befund | Entscheidung |
|---|---|---|
| G1 | Lehrplan trennt nicht nach HSA/RSA. Verbindlich in Jahrgang 9 sind Erster Weltkrieg, NS-Diktatur, deutsch-deutsche Verflechtungen und das Praktikum digitales Medium (S. 11, Markierung **). | HS = Klasse 5–9 (genau diese Schwerpunkte in 9), RS = 5–10 (1945, Konfrontation, 1990, Ausstellung in 10). |
| G2 | 5/6 und 7/8 sind Doppeljahrgänge ohne Trennung. | Eigene Entscheidung: 5 = Praktikum digital, Frühe Lebensformen, Ägypten, Griechenland; 6 = Rom, Ottonen, Spätmittelalter, Praktikum Sachzeugnisse; 7 = Entdeckungen, Reformation, Staatswesen, Aufklärung; 8 = Französische Revolution, Nationalbewegung, Industrie, Praktikum Sachtexte. |
| G3 | Aus Ägypten, Griechenland, Rom sind mindestens zwei zu unterrichten (S. 11). | Alle drei abgebildet. |
| G4 | Methodenpraktika sind „wie Kompetenzschwerpunkte zu planen“ (S. 10). | Eigene Areas. |
| G5 | Geschichtskulturelle und narrative Kompetenzen je Schwerpunkt. | Nur dort eigenes Thema, wo ein Inhalt daran hängt (z. B. Denkmäler, Regionalbezug). |
| G6 | Regional-Master „Sachsen“ passen nicht zur Landesgeschichte Sachsen-Anhalts. | Nicht zugeordnet. Allgemeine Master mit einzelnen sächsischen Beispielfragen bleiben, siehe Bemerkungen. |
| G7 | HS-Niveau. | Zwei Abweichungen von RS: Ideologien-Master weggelassen; Einigungs-Master in Klasse 9 ergänzt. Sonst gleiche Quellen; kein Master trägt `difficulty`. |

### Ergebnis

| Klasse | HS Themen | HS zugeordnet | HS Lücken | RS Themen | RS zugeordnet | RS Lücken |
|---|---|---|---|---|---|---|
| 5 | 12 | 9 | 3 | 12 | 9 | 3 |
| 6 | 19 | 13 | 6 | 19 | 13 | 6 |
| 7 | 15 | 10 | 5 | 15 | 10 | 5 |
| 8 | 14 | 11 | 3 | 14 | 11 | 3 |
| 9 | 23 | 20 | 3 | 23 | 20 | 3 |
| 10 | – | – | – | 12 | 8 | 4 |
| **Summe** | 83 | 63 | 20 | 95 | 71 | 24 |

## 3. Profil Hauptschulabschluss (Klasse 5–9)

### Klasse 5 · HS

**Methodenpraktikum: Geschichte in digital vorliegenden Quellen** (`sks-ge-k5-methoden-digital`, S. 12)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k5-methoden-digital-quellen-darstellungen` | Quellen, Darstellungen und wie sicher etwas ist | `geschichte-klasse-5:ge-k5-lb1-quellen`<br>`geschichte-klasse-5:ge-k5-lb1-orientierung` | Quelle/Darstellung und Quellenkritik; Master enthält einzelne sächsische Beispiele, Fundstellensuche im Netz kaum. | 12 |
| `sks-ge-hs-k5-methoden-digital-zeitstrahl` | Zeitstrahl und Zeitrechnung | `geschichte-klasse-5:ge-k5-lb1-zeitrechnung` | Zeitstrahl lesen und Ereignisse einordnen. | 12 |
| `sks-ge-hs-k5-methoden-digital-recherche-datenschutz` | Digital recherchieren und sicher mit Daten umgehen | Ergänzung `ge-erg-recherche-datenschutz` | Kein Master zu Recherche und Datenschutz. | 12 |

**Frühe Lebensformen von Menschen** (`sks-ge-k5-fruehe-lebensformen`, S. 12)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k5-fruehe-lebensformen-altsteinzeit-jungsteinzeit` | Altsteinzeit, Jungsteinzeit und Sesshaftigkeit | `geschichte-klasse-5:ge-k5-lb2-steinzeit`<br>`geschichte-klasse-5:ge-k5-lb2-steinzeit-hochkultur` | Lebensweise, Sesshaftigkeit, Ackerbau und Viehzucht; der Überblick-Master streift auch Ägypten. | 12 |
| `sks-ge-hs-k5-fruehe-lebensformen-bronzezeit` | Bronzezeit und Metallverarbeitung | `geschichte-klasse-5:ge-k5-lb2-metallzeit` | Master enthält auch Mesopotamien und Keilschrift (über den Lehrplan hinaus). | 12 |
| `sks-ge-hs-k5-fruehe-lebensformen-archaeologie-nebra` | Archäologie und die Himmelsscheibe von Nebra | Ergänzung `ge-erg-nebra` | Nebra kommt im Master nur in Einzelfragen vor; der Archäologie-Master ist auf Sachsen ausgerichtet (smac Chemnitz) und deshalb nicht zugeordnet. | 12 |

**Das Alte Ägypten als Beispiel einer Hochkultur** (`sks-ge-k5-aegypten`, S. 13)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k5-aegypten-nil-pharao-pyramiden` | Flusstalkultur am Nil, Pharao und Totengericht | `geschichte-klasse-5:ge-k5-lb2-aegypten` | Lehrplan: aus Ägypten, Griechenland, Rom mindestens zwei Schwerpunkte. | 13 |
| `sks-ge-hs-k5-aegypten-gesellschaft-schrift` | Leben in Ägypten: Gesellschaft und Schrift | `geschichte-klasse-5:ge-k5-lb2-gesellschaftspyramide` | Personen im Alten Ägypten (Pharao, Schreiber, Bauer). | 13 |
| `sks-ge-hs-k5-aegypten-wandmalerei-rezeption` | Ägyptische Wandbilder und Ägypten heute | Ergänzung `ge-erg-aegypten-bilder` | Kein Master zu Bildquellenarbeit und Rezeption. | 13 |

**Kulturelle Leistungen im klassischen Griechenland** (`sks-ge-k5-griechenland`, S. 13)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k5-griechenland-polis-bevoelkerung` | Die Polis und ihre Bevölkerungsgruppen | `geschichte-klasse-5:ge-k5-lb3-polis`<br>`geschichte-klasse-5:ge-k5-lb3-ohne-mitbestimmung` | Zusammenleben der Bevölkerungsgruppen. | 13 |
| `sks-ge-hs-k5-griechenland-athen-sparta` | Aufstieg und Ordnung: Athen und Sparta | `geschichte-klasse-5:ge-k5-lb3-athen`<br>`geschichte-klasse-5:ge-k5-lb3-sparta` | Aufstieg einer Polis am Beispiel Athen oder Sparta. | 13 |
| `sks-ge-hs-k5-griechenland-goetter-olympia-baukunst` | Götter, Olympische Spiele und Baukunst | `geschichte-klasse-5:ge-k5-lb3-kultur`<br>`geschichte-klasse-5:ge-k5-lb3-griechenland` | Der Überblick-Master enthält auch Perserkriege. | 13 |

### Klasse 6 · HS

**Die Kaiserzeit als Höhepunkt der römischen Antike** (`sks-ge-k6-rom-kaiserzeit`, S. 14)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k6-rom-kaiserzeit-weltreich-organisation` | Vom Stadtstaat zum Weltreich unter Kaisern | `geschichte-klasse-6:ge-k6-lb1-weltreich`<br>`geschichte-klasse-6:ge-k6-lb1-caesar-augustus` | Organisation des Weltreiches; Ausdehnung und Übergang zum Kaisertum. | 14 |
| `sks-ge-hs-k6-rom-kaiserzeit-gesellschaft-kaiserzeit` | Leben in der Kaiserzeit: Schichten und Bürgerrecht | `geschichte-klasse-6:ge-k6-lb1-kaiserzeit-gesellschaft`<br>`geschichte-klasse-6:ge-k6-lb1-buergerrecht` | Lebensweise verschiedener Bevölkerungsschichten. | 14 |
| `sks-ge-hs-k6-rom-kaiserzeit-germanen` | Römer und Germanen, Sicherung der Grenzen | `geschichte-klasse-6:ge-k6-lb1-germanen` | Sicherung des Reiches nach außen. | 14 |
| `sks-ge-hs-k6-rom-kaiserzeit-kulturelle-leistungen` | Kulturelle Leistungen Roms und ihr Nachwirken | `geschichte-klasse-6:ge-k6-lb1-rom` | Kulturelle Leistungen; antike Bezüge heute nur teilweise. | 14 |

**Das ottonische Reich als Beispiel eines mittelalterlichen Reiches** (`sks-ge-k6-ottonen`, S. 14)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k6-ottonen-vom-frankenreich` | Vom Frankenreich zum Reich der Ottonen | `geschichte-klasse-6:ge-k6-lb2-reichsbildung` | Nur Teilabdeckung: überwiegend Reichsteilung 843 als Vorgeschichte, wenige Fragen zu Heinrich I. und Otto I. | 14 |
| `sks-ge-hs-k6-ottonen-otto-herrschaft-magdeburg` | Otto I.: Herrschaft, Kirche und das Machtzentrum Magdeburg | Ergänzung `ge-erg-ottonen` | Kein Master zur ottonischen Herrschaft oder zu Magdeburg. | 14 |
| `sks-ge-hs-k6-ottonen-mission` | Christianisierung: Mission mit Wort und Zwang | `geschichte-klasse-6:ge-k6-lb2-missionierung` | Master behandelt v. a. Chlodwig, Bonifatius, Widukind (vor den Ottonen); ottonische Slawenmission und Landesausbau fehlen und gehören in den Ergänzungspool. | 14 |
| `sks-ge-hs-k6-ottonen-ottonen-erbe` | Landesausbau, Slawenmission und das ottonische Erbe heute | Ergänzung `ge-erg-ottonen-erbe` | Kein Master (Ostsiedlung-Master gehört ins 12. Jahrhundert). | 14 |

**Lebenswelten des Spätmittelalters** (`sks-ge-k6-spaetmittelalter`, S. 15)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k6-spaetmittelalter-kloster` | Lebenswelt Kloster | `geschichte-klasse-6:ge-k6-lb2-kloester` | Kloster als wirtschaftliches, kulturelles Zentrum, Regeln; einzelne sächsische Beispiele. | 15 |
| `sks-ge-hs-k6-spaetmittelalter-burg-ritter` | Lebenswelt Burg und Rittertum | `geschichte-klasse-6:ge-k6-lb2-burg-ritter` | Burg als Lebensraum und Machtzentrum; Beispiel Burg Kriebstein (Sachsen). | 15 |
| `sks-ge-hs-k6-spaetmittelalter-kreuzzuege` | Ritter in den Kreuzzügen | `geschichte-klasse-6:ge-k6-lb3-kreuzzuege` | Lehrplan nennt Ritter in Kreuzzügen. | 15 |
| `sks-ge-hs-k6-spaetmittelalter-dorf-grundherrschaft` | Lebenswelt Dorf: Grundherrschaft und Dreifelderwirtschaft | `geschichte-klasse-6:ge-k6-lb2-grundherrschaft` | Dreifelderwirtschaft im Master nur am Rand. | 15 |
| `sks-ge-hs-k6-spaetmittelalter-lehnswesen-staende` | Lehnswesen, Freie und Unfreie | `geschichte-klasse-6:ge-k6-lb2-lehnswesen`<br>`geschichte-klasse-6:ge-k6-lb2-alltag-staende` |  | 15 |
| `sks-ge-hs-k6-spaetmittelalter-stadt-zuenfte` | Lebenswelt Stadt: Zünfte und Gilden | `geschichte-klasse-6:ge-k6-lb2-staedte` |  | 15 |
| `sks-ge-hs-k6-spaetmittelalter-juden` | Die Stellung der Juden | `geschichte-klasse-6:ge-k6-lb3-juden`<br>`geschichte-klasse-6:ge-k6-lb3-juden-verfolgung` |  | 15 |
| `sks-ge-hs-k6-spaetmittelalter-frauen` | Frauen in Kloster, Burg, Stadt und Land | Ergänzung `ge-erg-frauen-mittelalter` | Frauen kommen nur in Einzelfragen der anderen Master vor. | 15 |
| `sks-ge-hs-k6-spaetmittelalter-sachsenspiegel` | Sachsenspiegel und Eike von Repgow | Ergänzung `ge-erg-sachsenspiegel` | Nur eine Einzelfrage in einem sächsischen Regional-Master. | 15 |
| `sks-ge-hs-k6-spaetmittelalter-region-romanik` | Spuren des Mittelalters in Sachsen-Anhalt | Ergänzung `ge-erg-romanik` | Sächsische Regional-Master passen nicht. | 15 |

**Methodenpraktikum: Geschichte in Sachzeugnissen** (`sks-ge-k6-methoden-sachzeugnisse`, S. 16)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k6-methoden-sachzeugnisse-sachzeugnisse` | Sachquellen untersuchen und ausstellen | Ergänzung `ge-erg-sachzeugnisse` | Die Quellen-Master sind in Klasse 5 verwendet und haben keinen Mittelalter-Schwerpunkt. | 16 |

### Klasse 7 · HS

**Entdeckungsfahrten und der Beginn des europäischen Zeitalters** (`sks-ge-k7-entdeckungen`, S. 17)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k7-entdeckungen-weltbild-voraussetzungen` | Neues Weltbild und Voraussetzungen der Entdeckungen | `geschichte-klasse-7:ge-k7-lb1-erfindungen-weltbild`<br>`geschichte-klasse-7:ge-k7-lb1-neuzeit` | Weltanschauliche Grundlagen; ökonomische im Thema Fahrten. | 17 |
| `sks-ge-hs-k7-entdeckungen-entdeckungsfahrten` | Motive und Verlauf der Entdeckungsfahrten | `geschichte-klasse-7:ge-k7-lb1-entdeckungen` |  | 17 |
| `sks-ge-hs-k7-entdeckungen-indianische-hochkulturen` | Indianische Hochkulturen und ihre Eroberung | `geschichte-klasse-7:ge-k7-lb1-amerika-hochkultur` |  | 17 |
| `sks-ge-hs-k7-entdeckungen-folgen-karten` | Folgen für Natur und Mensch, Geschichtskarten und Kolumbus-Bild | Ergänzung `ge-erg-oekologie-austausch` | Kein Master zum ökologischen Austausch und zur Kartenkritik. | 17 |

**Reformation als Beginn der Konfessionalisierung** (`sks-ge-k7-reformation`, S. 18)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k7-reformation-kirche-vor-reformation` | Kirche vor der Reformation: Frömmigkeit und Missstände | `geschichte-klasse-6:ge-k6-lb2-alltag-froemmigkeit` | Master aus Klasse 6 (ein Jahr niedriger); Missstände und Ablass sind eher im Reformationsthema. | 18 |
| `sks-ge-hs-k7-reformation-luther-lehre` | Luther, Kerngedanken und Folgen der Reformation | `geschichte-klasse-7:ge-k7-lb1-reformation-krieg` | Master reicht bis zum Dreißigjährigen Krieg (Lehrplan nur bis Mitte 16. Jahrhundert). | 18 |
| `sks-ge-hs-k7-reformation-bauernkrieg` | Der Bauernkrieg | `geschichte-klasse-7:ge-k7-lbw-reformation-gerechtigkeit` |  | 18 |
| `sks-ge-hs-k7-reformation-konfessionen` | Anhänger und Gegner: Religionsfrieden und Konfessionalisierung | `geschichte-klasse-7:ge-k7-lbw-reformation-katholisch` | Schwerpunkt katholische Reform; Augsburger Religionsfrieden teils. | 18 |
| `sks-ge-hs-k7-reformation-reformation-region` | Reformation in Sachsen-Anhalt und Luther heute | Ergänzung `ge-erg-reformation-region` | Der Regional-Master stellt Sachsen als Kernland dar und passt für Sachsen-Anhalt nicht. | 18 |

**Entstehen des modernen Staatswesens (Falluntersuchung)** (`sks-ge-k7-moderner-staat`, S. 19)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k7-moderner-staat-ludwig-absolutismus` | Ludwig XIV. und die Herrschaft in Versailles | `geschichte-klasse-7:ge-k7-lb2-absolutismus-frankreich`<br>`geschichte-klasse-7:ge-k7-lb2-absolutismus` | Der Überblick-Master streift die Aufklärung. | 19 |
| `sks-ge-hs-k7-moderner-staat-machtstuetzen-merkantilismus` | Stützen der Macht, Merkantilismus und Manufakturen | `geschichte-klasse-7:ge-k7-lb2-machtstuetzzen` |  | 19 |
| `sks-ge-hs-k7-moderner-staat-barockschloss-region` | Barockschlösser in der Region und Denkmalpflege | Ergänzung `ge-erg-barockschloss` | Der Barock-Master behandelt Sachsen (August der Starke) und passt nicht. | 19 |

**Aufklärung und Absolutismus am sachsen-anhaltischen Beispiel (Falluntersuchung)** (`sks-ge-k7-aufklaerung`, S. 19)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k7-aufklaerung-kerngedanken` | Kerngedanken der Aufklärung | `geschichte-klasse-7:ge-k7-lb2-aufklaerung` |  | 19 |
| `sks-ge-hs-k7-aufklaerung-anhalt-dessau` | Anhalt-Dessau unter Fürst Franz und das Gartenreich | Ergänzung `ge-erg-anhalt-dessau` | Kein Master. | 19 |
| `sks-ge-hs-k7-aufklaerung-personen` | Menschen der Aufklärung aus der Region | Ergänzung `ge-erg-aufklaerer-region` | Kein Master. | 19 |

### Klasse 8 · HS

**Die Französische Revolution als Aufbruch in die bürgerliche Gesellschaft** (`sks-ge-k8-franzoesische-revolution`, S. 20)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k8-franzoesische-revolution-verlauf-terror` | Von der Ständegesellschaft bis zur Jakobinerherrschaft | `geschichte-klasse-7:ge-k7-lb3-franzoesische-revolution` | Master aus Klasse 7 (ein Jahr niedriger); Terror nur in einigen Fragen. | 20 |
| `sks-ge-hs-k8-franzoesische-revolution-verfassung-rechte` | Menschenrechte und konstitutionelle Monarchie | `geschichte-klasse-7:ge-k7-lb3-konstitutionelle-monarchie` | Master aus Klasse 7; Bezug auch auf England. | 20 |
| `sks-ge-hs-k8-franzoesische-revolution-frauenrechte-terror` | Frauenrechte und die Rechtfertigung des Terrors | Ergänzung `ge-erg-frauenrechte-terror` | Kein eigener Master. | 20 |
| `sks-ge-hs-k8-franzoesische-revolution-napoleon` | Napoleon und das Ende der Revolution | `geschichte-klasse-7:ge-k7-lb3-napoleon` | Master aus Klasse 7. | 20 |

**Nationalbewegung und Nationalstaatsbildung in Deutschland** (`sks-ge-k8-nationalbewegung`, S. 20)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k8-nationalbewegung-anfaenge` | Anfänge der deutschen Nationalbewegung | `geschichte-klasse-8:ge-k8-lb1-napoleon-wiener`<br>`geschichte-klasse-8:ge-k8-lb1-einheit-freiheit` | Ideologien-Master (Liberalismus, Konservatismus) für den Hauptschulgang bewusst weggelassen. | 20 |
| `sks-ge-hs-k8-nationalbewegung-revolution-1848` | Vormärz und Revolution 1848/49 | `geschichte-klasse-8:ge-k8-lb1-vormaerz-1848` | Bedingungen der Einigung Mitte des 19. Jahrhunderts. | 20 |
| `sks-ge-hs-k8-nationalbewegung-reichsgruendung` | Reichsgründung unter Bismarck | `geschichte-klasse-8:ge-k8-lb1-reichseinigung`<br>`geschichte-klasse-8:ge-k8-lb1-kaiserreich` |  | 20 |
| `sks-ge-hs-k8-nationalbewegung-nationalismus` | Nationalismus im Kaiserreich und seine Gegner | `geschichte-klasse-8:ge-k8-lb1-reichsfeinde` | Teilabdeckung: Ausgrenzung nach innen. | 20 |
| `sks-ge-hs-k8-nationalbewegung-lieder-symbole` | Lieder, Denkmäler und nationale Symbole | `geschichte-klasse-8:ge-k8-lb1-quellen-lied-denkmal` | Verwendung heute im Netz und Urheberrecht fehlen (Ergänzung). | 20 |

**Die Entstehung der Industriegesellschaft** (`sks-ge-k8-industriegesellschaft`, S. 21)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k8-industriegesellschaft-bedingungen-phasen` | Bedingungen und Verlauf der Industrialisierung | `geschichte-klasse-8:ge-k8-lb2-england`<br>`geschichte-klasse-8:ge-k8-lb2-deutschland`<br>`geschichte-klasse-8:ge-k8-lb2-vorindustrie`<br>`geschichte-klasse-8:ge-k8-lb2-industrialisierung` | Master enthalten sächsische Beispiele. | 21 |
| `sks-ge-hs-k8-industriegesellschaft-folgen` | Folgen für Umwelt und Gesellschaft | `geschichte-klasse-8:ge-k8-lb2-folgen`<br>`geschichte-klasse-8:ge-k8-lbw-technikfolgen` |  | 21 |
| `sks-ge-hs-k8-industriegesellschaft-soziale-frage` | Soziale Frage und Arbeiterbewegung | `geschichte-klasse-8:ge-k8-lb2-soziale-frage`<br>`geschichte-klasse-8:ge-k8-lb3-kinderarbeit` |  | 21 |
| `sks-ge-hs-k8-industriegesellschaft-industrie-sachsen-anhalt` | Industrialisierung im heutigen Sachsen-Anhalt und industrielles Erbe | Ergänzung `ge-erg-industrie-region` | Kein Master. | 21 |

**Methodenpraktikum: Geschichte in Sachtexten** (`sks-ge-k8-methoden-sachtexte`, S. 22)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k8-methoden-sachtexte-sachtexte` | Sachtexte prüfen, zitieren und selbst schreiben | Ergänzung `ge-erg-sachtexte` | Kein Master. | 22 |

### Klasse 9 · HS

**Charakter und Folgen des Ersten Weltkrieges** (`sks-ge-k9-erster-weltkrieg`, S. 23)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k9-erster-weltkrieg-ursachen` | Ursachen und Anlass des Krieges | `geschichte-klasse-8:ge-k8-lb4-ursachen-wk1`<br>`geschichte-klasse-8:ge-k8-lb4-buendnisse` | Master aus Klasse 8 (ein Jahr niedriger); enthält Forschungsdebatte zur Kriegsschuld. | 23 |
| `sks-ge-hs-k9-erster-weltkrieg-neue-qualitaet` | Verlauf und neue Qualität des Krieges | `geschichte-klasse-8:ge-k8-lb4-kriegsverlauf-wk1`<br>`geschichte-klasse-8:ge-k8-lbw-kriegstechnik` | Master aus Klasse 8; Verlaufskarten nur teilweise. | 23 |
| `sks-ge-hs-k9-erster-weltkrieg-alltag-frauen` | Frauen und Alltag an der Heimatfront | `geschichte-klasse-8:ge-k8-lbw-alltag` | Master aus Klasse 8. | 23 |
| `sks-ge-hs-k9-erster-weltkrieg-propaganda-militarismus` | Kriegspropaganda und Militarismus | `geschichte-klasse-8:ge-k8-lbw-massenmedien`<br>`geschichte-klasse-8:ge-k8-lb4-wettruesten` | Master aus Klasse 8; Bildpostkarten nicht eigens. | 23 |
| `sks-ge-hs-k9-erster-weltkrieg-versailles` | Kriegsende, Versailler Vertrag und Neuordnung Europas | `geschichte-klasse-9:ge-k9-lb1-versailles`<br>`geschichte-klasse-9:ge-k9-lb1-europa-ordnung` |  | 23 |
| `sks-ge-hs-k9-erster-weltkrieg-weimar-gruendung` | Die Gründung der Weimarer Republik | `geschichte-klasse-9:ge-k9-lb1-novemberrevolution` |  | 23 |
| `sks-ge-hs-k9-erster-weltkrieg-kriegerdenkmale` | Kriegerdenkmale und Kriegsgedenken in der Region | Ergänzung `ge-erg-kriegerdenkmale` | Kein Master. | 23 |

**Herrschaft und Alltag in der nationalsozialistischen Diktatur** (`sks-ge-k9-nationalsozialismus`, S. 24)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k9-nationalsozialismus-zerstoerung-weimar` | Die Zerstörung der Weimarer Republik | `geschichte-klasse-9:ge-k9-lb2-weimar`<br>`geschichte-klasse-9:ge-k9-lb2-aufstieg-ns` |  | 24 |
| `sks-ge-hs-k9-nationalsozialismus-errichtung-diktatur` | Die Errichtung der Diktatur 1933/34 | `geschichte-klasse-9:ge-k9-lb2-ernennung`<br>`geschichte-klasse-9:ge-k9-lb2-gleichschaltung` |  | 24 |
| `sks-ge-hs-k9-nationalsozialismus-volksgemeinschaft` | Ideologie und Leben in der „Volksgemeinschaft“ | `geschichte-klasse-9:ge-k9-lb3-volksgemeinschaft`<br>`geschichte-klasse-9:ge-k9-lbw-alltag-ns` |  | 24 |
| `sks-ge-hs-k9-nationalsozialismus-holocaust` | Holocaust als Zivilisationsbruch | `geschichte-klasse-9:ge-k9-lb3-holocaust` |  | 24 |
| `sks-ge-hs-k9-nationalsozialismus-terror-widerstand` | Terror und Widerstand | `geschichte-klasse-9:ge-k9-lb3-terror`<br>`geschichte-klasse-9:ge-k9-lb3-widerstand` | Terror-Master enthält sächsische Beispiele. | 24 |
| `sks-ge-hs-k9-nationalsozialismus-zweiter-weltkrieg` | Der Zweite Weltkrieg | `geschichte-klasse-9:ge-k9-lb3-krieg-verlauf` |  | 24 |
| `sks-ge-hs-k9-nationalsozialismus-region-erinnerung` | Lager in der Region, Erinnerung und Rechtsextremismus heute | Ergänzung `ge-erg-ns-gedenken-region` | Der Gedenkstätten-Master nutzt sächsische Orte. | 24 |

**Verflechtungen der deutsch-deutschen Geschichte im geteilten Land** (`sks-ge-k9-deutsch-deutsch`, S. 25)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k9-deutsch-deutsch-teilung` | Die staatliche Teilung Deutschlands | `geschichte-klasse-10:ge-k10-lb2-teilung`<br>`geschichte-klasse-10:ge-k10-lb2-doppelstaat` | Master aus Klasse 10 (ein Jahr höher). | 25 |
| `sks-ge-hs-k9-deutsch-deutsch-wirtschaft-50er` | Marktwirtschaft und Planwirtschaft bis Mitte der 1950er | `geschichte-klasse-10:ge-k10-lb2-integration-west-ost`<br>`geschichte-klasse-10:ge-k10-lbw-50er` | Master aus Klasse 10; Wirtschaftsordnung selbst nur teilweise. | 25 |
| `sks-ge-hs-k9-deutsch-deutsch-systeme-17juni` | Zwei Staaten und der 17. Juni 1953 | `geschichte-klasse-10:ge-k10-lb2-zwei-staaten` | Master aus Klasse 10; 17. Juni nur in wenigen Fragen, Vertiefung in den Ergänzungspool. | 25 |
| `sks-ge-hs-k9-deutsch-deutsch-mauerbau` | Der 13. August 1961 | `geschichte-klasse-10:ge-k10-lb2-mauer` | Master aus Klasse 10. | 25 |
| `sks-ge-hs-k9-deutsch-deutsch-alltag` | Westliche Lebensweise und sozialistischer Alltag | `geschichte-klasse-10:ge-k10-lbw-70er`<br>`geschichte-klasse-10:ge-k10-lbw-alltag-ddr` | Master aus Klasse 10; 1980er Jahre und Umwelt schwach abgedeckt. | 25 |
| `sks-ge-hs-k9-deutsch-deutsch-opposition` | Repression, Nischengesellschaft und Opposition | `geschichte-klasse-10:ge-k10-lbw-opposition` | Master aus Klasse 10. | 25 |
| `sks-ge-hs-k9-deutsch-deutsch-mauerfall` | Mauerfall und deutsche Einheit | `geschichte-klasse-10:ge-k10-lbw-friedliche-revolution`<br>`geschichte-klasse-10:ge-k10-lb3-einigung` | Master aus Klasse 10. Der Einigungs-Master ist im HS-Gang hier eingeordnet, da Klasse 10 entfällt. | 25 |
| `sks-ge-hs-k9-deutsch-deutsch-zeitzeugen-gedenktage` | Zeitzeugen befragen und an die Teilung erinnern | `geschichte-klasse-10:ge-k10-lbw-erinnerung-teilung` | Master aus Klasse 10; Persönlichkeitsrechte der Zeitzeugen fehlen. | 25 |

**Methodenpraktikum: Geschichte im digitalen Medium** (`sks-ge-k9-methoden-digital-medium`, S. 26)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-hs-k9-methoden-digital-medium-dokumentation` | Dokumentationen und Podcasts zur Zeitgeschichte prüfen | Ergänzung `ge-erg-dokumentation` | Kein Master. | 26 |

## 4. Profil Realschulabschluss (Klasse 5–10)

### Klasse 5 · RS

**Methodenpraktikum: Geschichte in digital vorliegenden Quellen** (`sks-ge-k5-methoden-digital`, S. 12)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k5-methoden-digital-quellen-darstellungen` | Quellen, Darstellungen und wie sicher etwas ist | `geschichte-klasse-5:ge-k5-lb1-quellen`<br>`geschichte-klasse-5:ge-k5-lb1-orientierung` | Quelle/Darstellung und Quellenkritik; Master enthält einzelne sächsische Beispiele, Fundstellensuche im Netz kaum. | 12 |
| `sks-ge-rs-k5-methoden-digital-zeitstrahl` | Zeitstrahl und Zeitrechnung | `geschichte-klasse-5:ge-k5-lb1-zeitrechnung` | Zeitstrahl lesen und Ereignisse einordnen. | 12 |
| `sks-ge-rs-k5-methoden-digital-recherche-datenschutz` | Digital recherchieren und sicher mit Daten umgehen | Ergänzung `ge-erg-recherche-datenschutz` | Kein Master zu Recherche und Datenschutz. | 12 |

**Frühe Lebensformen von Menschen** (`sks-ge-k5-fruehe-lebensformen`, S. 12)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k5-fruehe-lebensformen-altsteinzeit-jungsteinzeit` | Altsteinzeit, Jungsteinzeit und Sesshaftigkeit | `geschichte-klasse-5:ge-k5-lb2-steinzeit`<br>`geschichte-klasse-5:ge-k5-lb2-steinzeit-hochkultur` | Lebensweise, Sesshaftigkeit, Ackerbau und Viehzucht; der Überblick-Master streift auch Ägypten. | 12 |
| `sks-ge-rs-k5-fruehe-lebensformen-bronzezeit` | Bronzezeit und Metallverarbeitung | `geschichte-klasse-5:ge-k5-lb2-metallzeit` | Master enthält auch Mesopotamien und Keilschrift (über den Lehrplan hinaus). | 12 |
| `sks-ge-rs-k5-fruehe-lebensformen-archaeologie-nebra` | Archäologie und die Himmelsscheibe von Nebra | Ergänzung `ge-erg-nebra` | Nebra kommt im Master nur in Einzelfragen vor; der Archäologie-Master ist auf Sachsen ausgerichtet (smac Chemnitz) und deshalb nicht zugeordnet. | 12 |

**Das Alte Ägypten als Beispiel einer Hochkultur** (`sks-ge-k5-aegypten`, S. 13)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k5-aegypten-nil-pharao-pyramiden` | Flusstalkultur am Nil, Pharao und Totengericht | `geschichte-klasse-5:ge-k5-lb2-aegypten` | Lehrplan: aus Ägypten, Griechenland, Rom mindestens zwei Schwerpunkte. | 13 |
| `sks-ge-rs-k5-aegypten-gesellschaft-schrift` | Leben in Ägypten: Gesellschaft und Schrift | `geschichte-klasse-5:ge-k5-lb2-gesellschaftspyramide` | Personen im Alten Ägypten (Pharao, Schreiber, Bauer). | 13 |
| `sks-ge-rs-k5-aegypten-wandmalerei-rezeption` | Ägyptische Wandbilder und Ägypten heute | Ergänzung `ge-erg-aegypten-bilder` | Kein Master zu Bildquellenarbeit und Rezeption. | 13 |

**Kulturelle Leistungen im klassischen Griechenland** (`sks-ge-k5-griechenland`, S. 13)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k5-griechenland-polis-bevoelkerung` | Die Polis und ihre Bevölkerungsgruppen | `geschichte-klasse-5:ge-k5-lb3-polis`<br>`geschichte-klasse-5:ge-k5-lb3-ohne-mitbestimmung` | Zusammenleben der Bevölkerungsgruppen. | 13 |
| `sks-ge-rs-k5-griechenland-athen-sparta` | Aufstieg und Ordnung: Athen und Sparta | `geschichte-klasse-5:ge-k5-lb3-athen`<br>`geschichte-klasse-5:ge-k5-lb3-sparta` | Aufstieg einer Polis am Beispiel Athen oder Sparta. | 13 |
| `sks-ge-rs-k5-griechenland-goetter-olympia-baukunst` | Götter, Olympische Spiele und Baukunst | `geschichte-klasse-5:ge-k5-lb3-kultur`<br>`geschichte-klasse-5:ge-k5-lb3-griechenland` | Der Überblick-Master enthält auch Perserkriege. | 13 |

### Klasse 6 · RS

**Die Kaiserzeit als Höhepunkt der römischen Antike** (`sks-ge-k6-rom-kaiserzeit`, S. 14)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k6-rom-kaiserzeit-weltreich-organisation` | Vom Stadtstaat zum Weltreich unter Kaisern | `geschichte-klasse-6:ge-k6-lb1-weltreich`<br>`geschichte-klasse-6:ge-k6-lb1-caesar-augustus` | Organisation des Weltreiches; Ausdehnung und Übergang zum Kaisertum. | 14 |
| `sks-ge-rs-k6-rom-kaiserzeit-gesellschaft-kaiserzeit` | Leben in der Kaiserzeit: Schichten und Bürgerrecht | `geschichte-klasse-6:ge-k6-lb1-kaiserzeit-gesellschaft`<br>`geschichte-klasse-6:ge-k6-lb1-buergerrecht` | Lebensweise verschiedener Bevölkerungsschichten. | 14 |
| `sks-ge-rs-k6-rom-kaiserzeit-germanen` | Römer und Germanen, Sicherung der Grenzen | `geschichte-klasse-6:ge-k6-lb1-germanen` | Sicherung des Reiches nach außen. | 14 |
| `sks-ge-rs-k6-rom-kaiserzeit-kulturelle-leistungen` | Kulturelle Leistungen Roms und ihr Nachwirken | `geschichte-klasse-6:ge-k6-lb1-rom` | Kulturelle Leistungen; antike Bezüge heute nur teilweise. | 14 |

**Das ottonische Reich als Beispiel eines mittelalterlichen Reiches** (`sks-ge-k6-ottonen`, S. 14)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k6-ottonen-vom-frankenreich` | Vom Frankenreich zum Reich der Ottonen | `geschichte-klasse-6:ge-k6-lb2-reichsbildung` | Nur Teilabdeckung: überwiegend Reichsteilung 843 als Vorgeschichte, wenige Fragen zu Heinrich I. und Otto I. | 14 |
| `sks-ge-rs-k6-ottonen-otto-herrschaft-magdeburg` | Otto I.: Herrschaft, Kirche und das Machtzentrum Magdeburg | Ergänzung `ge-erg-ottonen` | Kein Master zur ottonischen Herrschaft oder zu Magdeburg. | 14 |
| `sks-ge-rs-k6-ottonen-mission` | Christianisierung: Mission mit Wort und Zwang | `geschichte-klasse-6:ge-k6-lb2-missionierung` | Master behandelt v. a. Chlodwig, Bonifatius, Widukind (vor den Ottonen); ottonische Slawenmission und Landesausbau fehlen und gehören in den Ergänzungspool. | 14 |
| `sks-ge-rs-k6-ottonen-ottonen-erbe` | Landesausbau, Slawenmission und das ottonische Erbe heute | Ergänzung `ge-erg-ottonen-erbe` | Kein Master (Ostsiedlung-Master gehört ins 12. Jahrhundert). | 14 |

**Lebenswelten des Spätmittelalters** (`sks-ge-k6-spaetmittelalter`, S. 15)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k6-spaetmittelalter-kloster` | Lebenswelt Kloster | `geschichte-klasse-6:ge-k6-lb2-kloester` | Kloster als wirtschaftliches, kulturelles Zentrum, Regeln; einzelne sächsische Beispiele. | 15 |
| `sks-ge-rs-k6-spaetmittelalter-burg-ritter` | Lebenswelt Burg und Rittertum | `geschichte-klasse-6:ge-k6-lb2-burg-ritter` | Burg als Lebensraum und Machtzentrum; Beispiel Burg Kriebstein (Sachsen). | 15 |
| `sks-ge-rs-k6-spaetmittelalter-kreuzzuege` | Ritter in den Kreuzzügen | `geschichte-klasse-6:ge-k6-lb3-kreuzzuege` | Lehrplan nennt Ritter in Kreuzzügen. | 15 |
| `sks-ge-rs-k6-spaetmittelalter-dorf-grundherrschaft` | Lebenswelt Dorf: Grundherrschaft und Dreifelderwirtschaft | `geschichte-klasse-6:ge-k6-lb2-grundherrschaft` | Dreifelderwirtschaft im Master nur am Rand. | 15 |
| `sks-ge-rs-k6-spaetmittelalter-lehnswesen-staende` | Lehnswesen, Freie und Unfreie | `geschichte-klasse-6:ge-k6-lb2-lehnswesen`<br>`geschichte-klasse-6:ge-k6-lb2-alltag-staende` |  | 15 |
| `sks-ge-rs-k6-spaetmittelalter-stadt-zuenfte` | Lebenswelt Stadt: Zünfte und Gilden | `geschichte-klasse-6:ge-k6-lb2-staedte` |  | 15 |
| `sks-ge-rs-k6-spaetmittelalter-juden` | Die Stellung der Juden | `geschichte-klasse-6:ge-k6-lb3-juden`<br>`geschichte-klasse-6:ge-k6-lb3-juden-verfolgung` |  | 15 |
| `sks-ge-rs-k6-spaetmittelalter-frauen` | Frauen in Kloster, Burg, Stadt und Land | Ergänzung `ge-erg-frauen-mittelalter` | Frauen kommen nur in Einzelfragen der anderen Master vor. | 15 |
| `sks-ge-rs-k6-spaetmittelalter-sachsenspiegel` | Sachsenspiegel und Eike von Repgow | Ergänzung `ge-erg-sachsenspiegel` | Nur eine Einzelfrage in einem sächsischen Regional-Master. | 15 |
| `sks-ge-rs-k6-spaetmittelalter-region-romanik` | Spuren des Mittelalters in Sachsen-Anhalt | Ergänzung `ge-erg-romanik` | Sächsische Regional-Master passen nicht. | 15 |

**Methodenpraktikum: Geschichte in Sachzeugnissen** (`sks-ge-k6-methoden-sachzeugnisse`, S. 16)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k6-methoden-sachzeugnisse-sachzeugnisse` | Sachquellen untersuchen und ausstellen | Ergänzung `ge-erg-sachzeugnisse` | Die Quellen-Master sind in Klasse 5 verwendet und haben keinen Mittelalter-Schwerpunkt. | 16 |

### Klasse 7 · RS

**Entdeckungsfahrten und der Beginn des europäischen Zeitalters** (`sks-ge-k7-entdeckungen`, S. 17)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k7-entdeckungen-weltbild-voraussetzungen` | Neues Weltbild und Voraussetzungen der Entdeckungen | `geschichte-klasse-7:ge-k7-lb1-erfindungen-weltbild`<br>`geschichte-klasse-7:ge-k7-lb1-neuzeit` | Weltanschauliche Grundlagen; ökonomische im Thema Fahrten. | 17 |
| `sks-ge-rs-k7-entdeckungen-entdeckungsfahrten` | Motive und Verlauf der Entdeckungsfahrten | `geschichte-klasse-7:ge-k7-lb1-entdeckungen` |  | 17 |
| `sks-ge-rs-k7-entdeckungen-indianische-hochkulturen` | Indianische Hochkulturen und ihre Eroberung | `geschichte-klasse-7:ge-k7-lb1-amerika-hochkultur` |  | 17 |
| `sks-ge-rs-k7-entdeckungen-folgen-karten` | Folgen für Natur und Mensch, Geschichtskarten und Kolumbus-Bild | Ergänzung `ge-erg-oekologie-austausch` | Kein Master zum ökologischen Austausch und zur Kartenkritik. | 17 |

**Reformation als Beginn der Konfessionalisierung** (`sks-ge-k7-reformation`, S. 18)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k7-reformation-kirche-vor-reformation` | Kirche vor der Reformation: Frömmigkeit und Missstände | `geschichte-klasse-6:ge-k6-lb2-alltag-froemmigkeit` | Master aus Klasse 6 (ein Jahr niedriger); Missstände und Ablass sind eher im Reformationsthema. | 18 |
| `sks-ge-rs-k7-reformation-luther-lehre` | Luther, Kerngedanken und Folgen der Reformation | `geschichte-klasse-7:ge-k7-lb1-reformation-krieg` | Master reicht bis zum Dreißigjährigen Krieg (Lehrplan nur bis Mitte 16. Jahrhundert). | 18 |
| `sks-ge-rs-k7-reformation-bauernkrieg` | Der Bauernkrieg | `geschichte-klasse-7:ge-k7-lbw-reformation-gerechtigkeit` |  | 18 |
| `sks-ge-rs-k7-reformation-konfessionen` | Anhänger und Gegner: Religionsfrieden und Konfessionalisierung | `geschichte-klasse-7:ge-k7-lbw-reformation-katholisch` | Schwerpunkt katholische Reform; Augsburger Religionsfrieden teils. | 18 |
| `sks-ge-rs-k7-reformation-reformation-region` | Reformation in Sachsen-Anhalt und Luther heute | Ergänzung `ge-erg-reformation-region` | Der Regional-Master stellt Sachsen als Kernland dar und passt für Sachsen-Anhalt nicht. | 18 |

**Entstehen des modernen Staatswesens (Falluntersuchung)** (`sks-ge-k7-moderner-staat`, S. 19)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k7-moderner-staat-ludwig-absolutismus` | Ludwig XIV. und die Herrschaft in Versailles | `geschichte-klasse-7:ge-k7-lb2-absolutismus-frankreich`<br>`geschichte-klasse-7:ge-k7-lb2-absolutismus` | Der Überblick-Master streift die Aufklärung. | 19 |
| `sks-ge-rs-k7-moderner-staat-machtstuetzen-merkantilismus` | Stützen der Macht, Merkantilismus und Manufakturen | `geschichte-klasse-7:ge-k7-lb2-machtstuetzzen` |  | 19 |
| `sks-ge-rs-k7-moderner-staat-barockschloss-region` | Barockschlösser in der Region und Denkmalpflege | Ergänzung `ge-erg-barockschloss` | Der Barock-Master behandelt Sachsen (August der Starke) und passt nicht. | 19 |

**Aufklärung und Absolutismus am sachsen-anhaltischen Beispiel (Falluntersuchung)** (`sks-ge-k7-aufklaerung`, S. 19)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k7-aufklaerung-kerngedanken` | Kerngedanken der Aufklärung | `geschichte-klasse-7:ge-k7-lb2-aufklaerung` |  | 19 |
| `sks-ge-rs-k7-aufklaerung-anhalt-dessau` | Anhalt-Dessau unter Fürst Franz und das Gartenreich | Ergänzung `ge-erg-anhalt-dessau` | Kein Master. | 19 |
| `sks-ge-rs-k7-aufklaerung-personen` | Menschen der Aufklärung aus der Region | Ergänzung `ge-erg-aufklaerer-region` | Kein Master. | 19 |

### Klasse 8 · RS

**Die Französische Revolution als Aufbruch in die bürgerliche Gesellschaft** (`sks-ge-k8-franzoesische-revolution`, S. 20)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k8-franzoesische-revolution-verlauf-terror` | Von der Ständegesellschaft bis zur Jakobinerherrschaft | `geschichte-klasse-7:ge-k7-lb3-franzoesische-revolution` | Master aus Klasse 7 (ein Jahr niedriger); Terror nur in einigen Fragen. | 20 |
| `sks-ge-rs-k8-franzoesische-revolution-verfassung-rechte` | Menschenrechte und konstitutionelle Monarchie | `geschichte-klasse-7:ge-k7-lb3-konstitutionelle-monarchie` | Master aus Klasse 7; Bezug auch auf England. | 20 |
| `sks-ge-rs-k8-franzoesische-revolution-frauenrechte-terror` | Frauenrechte und die Rechtfertigung des Terrors | Ergänzung `ge-erg-frauenrechte-terror` | Kein eigener Master. | 20 |
| `sks-ge-rs-k8-franzoesische-revolution-napoleon` | Napoleon und das Ende der Revolution | `geschichte-klasse-7:ge-k7-lb3-napoleon` | Master aus Klasse 7. | 20 |

**Nationalbewegung und Nationalstaatsbildung in Deutschland** (`sks-ge-k8-nationalbewegung`, S. 20)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k8-nationalbewegung-anfaenge` | Anfänge der deutschen Nationalbewegung | `geschichte-klasse-8:ge-k8-lb1-napoleon-wiener`<br>`geschichte-klasse-8:ge-k8-lb1-ideologien`<br>`geschichte-klasse-8:ge-k8-lb1-einheit-freiheit` | Einheit, Freiheit und politische Strömungen. | 20 |
| `sks-ge-rs-k8-nationalbewegung-revolution-1848` | Vormärz und Revolution 1848/49 | `geschichte-klasse-8:ge-k8-lb1-vormaerz-1848` | Bedingungen der Einigung Mitte des 19. Jahrhunderts. | 20 |
| `sks-ge-rs-k8-nationalbewegung-reichsgruendung` | Reichsgründung unter Bismarck | `geschichte-klasse-8:ge-k8-lb1-reichseinigung`<br>`geschichte-klasse-8:ge-k8-lb1-kaiserreich` |  | 20 |
| `sks-ge-rs-k8-nationalbewegung-nationalismus` | Nationalismus im Kaiserreich und seine Gegner | `geschichte-klasse-8:ge-k8-lb1-reichsfeinde` | Teilabdeckung: Ausgrenzung nach innen. | 20 |
| `sks-ge-rs-k8-nationalbewegung-lieder-symbole` | Lieder, Denkmäler und nationale Symbole | `geschichte-klasse-8:ge-k8-lb1-quellen-lied-denkmal` | Verwendung heute im Netz und Urheberrecht fehlen (Ergänzung). | 20 |

**Die Entstehung der Industriegesellschaft** (`sks-ge-k8-industriegesellschaft`, S. 21)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k8-industriegesellschaft-bedingungen-phasen` | Bedingungen und Verlauf der Industrialisierung | `geschichte-klasse-8:ge-k8-lb2-england`<br>`geschichte-klasse-8:ge-k8-lb2-deutschland`<br>`geschichte-klasse-8:ge-k8-lb2-vorindustrie`<br>`geschichte-klasse-8:ge-k8-lb2-industrialisierung` | Master enthalten sächsische Beispiele. | 21 |
| `sks-ge-rs-k8-industriegesellschaft-folgen` | Folgen für Umwelt und Gesellschaft | `geschichte-klasse-8:ge-k8-lb2-folgen`<br>`geschichte-klasse-8:ge-k8-lbw-technikfolgen` |  | 21 |
| `sks-ge-rs-k8-industriegesellschaft-soziale-frage` | Soziale Frage und Arbeiterbewegung | `geschichte-klasse-8:ge-k8-lb2-soziale-frage`<br>`geschichte-klasse-8:ge-k8-lb3-kinderarbeit` |  | 21 |
| `sks-ge-rs-k8-industriegesellschaft-industrie-sachsen-anhalt` | Industrialisierung im heutigen Sachsen-Anhalt und industrielles Erbe | Ergänzung `ge-erg-industrie-region` | Kein Master. | 21 |

**Methodenpraktikum: Geschichte in Sachtexten** (`sks-ge-k8-methoden-sachtexte`, S. 22)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k8-methoden-sachtexte-sachtexte` | Sachtexte prüfen, zitieren und selbst schreiben | Ergänzung `ge-erg-sachtexte` | Kein Master. | 22 |

### Klasse 9 · RS

**Charakter und Folgen des Ersten Weltkrieges** (`sks-ge-k9-erster-weltkrieg`, S. 23)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k9-erster-weltkrieg-ursachen` | Ursachen und Anlass des Krieges | `geschichte-klasse-8:ge-k8-lb4-ursachen-wk1`<br>`geschichte-klasse-8:ge-k8-lb4-buendnisse` | Master aus Klasse 8 (ein Jahr niedriger); enthält Forschungsdebatte zur Kriegsschuld. | 23 |
| `sks-ge-rs-k9-erster-weltkrieg-neue-qualitaet` | Verlauf und neue Qualität des Krieges | `geschichte-klasse-8:ge-k8-lb4-kriegsverlauf-wk1`<br>`geschichte-klasse-8:ge-k8-lbw-kriegstechnik` | Master aus Klasse 8; Verlaufskarten nur teilweise. | 23 |
| `sks-ge-rs-k9-erster-weltkrieg-alltag-frauen` | Frauen und Alltag an der Heimatfront | `geschichte-klasse-8:ge-k8-lbw-alltag` | Master aus Klasse 8. | 23 |
| `sks-ge-rs-k9-erster-weltkrieg-propaganda-militarismus` | Kriegspropaganda und Militarismus | `geschichte-klasse-8:ge-k8-lbw-massenmedien`<br>`geschichte-klasse-8:ge-k8-lb4-wettruesten` | Master aus Klasse 8; Bildpostkarten nicht eigens. | 23 |
| `sks-ge-rs-k9-erster-weltkrieg-versailles` | Kriegsende, Versailler Vertrag und Neuordnung Europas | `geschichte-klasse-9:ge-k9-lb1-versailles`<br>`geschichte-klasse-9:ge-k9-lb1-europa-ordnung` |  | 23 |
| `sks-ge-rs-k9-erster-weltkrieg-weimar-gruendung` | Die Gründung der Weimarer Republik | `geschichte-klasse-9:ge-k9-lb1-novemberrevolution` |  | 23 |
| `sks-ge-rs-k9-erster-weltkrieg-kriegerdenkmale` | Kriegerdenkmale und Kriegsgedenken in der Region | Ergänzung `ge-erg-kriegerdenkmale` | Kein Master. | 23 |

**Herrschaft und Alltag in der nationalsozialistischen Diktatur** (`sks-ge-k9-nationalsozialismus`, S. 24)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k9-nationalsozialismus-zerstoerung-weimar` | Die Zerstörung der Weimarer Republik | `geschichte-klasse-9:ge-k9-lb2-weimar`<br>`geschichte-klasse-9:ge-k9-lb2-aufstieg-ns` |  | 24 |
| `sks-ge-rs-k9-nationalsozialismus-errichtung-diktatur` | Die Errichtung der Diktatur 1933/34 | `geschichte-klasse-9:ge-k9-lb2-ernennung`<br>`geschichte-klasse-9:ge-k9-lb2-gleichschaltung` |  | 24 |
| `sks-ge-rs-k9-nationalsozialismus-volksgemeinschaft` | Ideologie und Leben in der „Volksgemeinschaft“ | `geschichte-klasse-9:ge-k9-lb3-volksgemeinschaft`<br>`geschichte-klasse-9:ge-k9-lbw-alltag-ns` |  | 24 |
| `sks-ge-rs-k9-nationalsozialismus-holocaust` | Holocaust als Zivilisationsbruch | `geschichte-klasse-9:ge-k9-lb3-holocaust` |  | 24 |
| `sks-ge-rs-k9-nationalsozialismus-terror-widerstand` | Terror und Widerstand | `geschichte-klasse-9:ge-k9-lb3-terror`<br>`geschichte-klasse-9:ge-k9-lb3-widerstand` | Terror-Master enthält sächsische Beispiele. | 24 |
| `sks-ge-rs-k9-nationalsozialismus-zweiter-weltkrieg` | Der Zweite Weltkrieg | `geschichte-klasse-9:ge-k9-lb3-krieg-verlauf` |  | 24 |
| `sks-ge-rs-k9-nationalsozialismus-region-erinnerung` | Lager in der Region, Erinnerung und Rechtsextremismus heute | Ergänzung `ge-erg-ns-gedenken-region` | Der Gedenkstätten-Master nutzt sächsische Orte. | 24 |

**Verflechtungen der deutsch-deutschen Geschichte im geteilten Land** (`sks-ge-k9-deutsch-deutsch`, S. 25)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k9-deutsch-deutsch-teilung` | Die staatliche Teilung Deutschlands | `geschichte-klasse-10:ge-k10-lb2-teilung`<br>`geschichte-klasse-10:ge-k10-lb2-doppelstaat` | Master aus Klasse 10 (ein Jahr höher). | 25 |
| `sks-ge-rs-k9-deutsch-deutsch-wirtschaft-50er` | Marktwirtschaft und Planwirtschaft bis Mitte der 1950er | `geschichte-klasse-10:ge-k10-lb2-integration-west-ost`<br>`geschichte-klasse-10:ge-k10-lbw-50er` | Master aus Klasse 10; Wirtschaftsordnung selbst nur teilweise. | 25 |
| `sks-ge-rs-k9-deutsch-deutsch-systeme-17juni` | Zwei Staaten und der 17. Juni 1953 | `geschichte-klasse-10:ge-k10-lb2-zwei-staaten` | Master aus Klasse 10; 17. Juni nur in wenigen Fragen, Vertiefung in den Ergänzungspool. | 25 |
| `sks-ge-rs-k9-deutsch-deutsch-mauerbau` | Der 13. August 1961 | `geschichte-klasse-10:ge-k10-lb2-mauer` | Master aus Klasse 10. | 25 |
| `sks-ge-rs-k9-deutsch-deutsch-alltag` | Westliche Lebensweise und sozialistischer Alltag | `geschichte-klasse-10:ge-k10-lbw-70er`<br>`geschichte-klasse-10:ge-k10-lbw-alltag-ddr` | Master aus Klasse 10; 1980er Jahre und Umwelt schwach abgedeckt. | 25 |
| `sks-ge-rs-k9-deutsch-deutsch-opposition` | Repression, Nischengesellschaft und Opposition | `geschichte-klasse-10:ge-k10-lbw-opposition` | Master aus Klasse 10. | 25 |
| `sks-ge-rs-k9-deutsch-deutsch-mauerfall` | Mauerfall und deutsche Einheit | `geschichte-klasse-10:ge-k10-lbw-friedliche-revolution` | Master aus Klasse 10. | 25 |
| `sks-ge-rs-k9-deutsch-deutsch-zeitzeugen-gedenktage` | Zeitzeugen befragen und an die Teilung erinnern | `geschichte-klasse-10:ge-k10-lbw-erinnerung-teilung` | Master aus Klasse 10; Persönlichkeitsrechte der Zeitzeugen fehlen. | 25 |

**Methodenpraktikum: Geschichte im digitalen Medium** (`sks-ge-k9-methoden-digital-medium`, S. 26)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k9-methoden-digital-medium-dokumentation` | Dokumentationen und Podcasts zur Zeitgeschichte prüfen | Ergänzung `ge-erg-dokumentation` | Kein Master. | 26 |

### Klasse 10 · RS

**Das Jahr 1945 (Querschnitt)** (`sks-ge-k10-jahr-1945`, S. 26)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k10-jahr-1945-kriegsende` | Kriegsende: Zerstörungen, Flucht und Vertreibung | `geschichte-klasse-9:ge-k9-lb3-krieg-folgen` | Master aus Klasse 9; Kriegsende in Asien fehlt (Verlaufs-Master in Klasse 9 verwendet). | 26 |
| `sks-ge-rs-k10-jahr-1945-potsdam` | Potsdamer Konferenz und ihre Folgen | `geschichte-klasse-10:ge-k10-lb1-potsdam`<br>`geschichte-klasse-10:ge-k10-lb2-nachkriegs-1945` |  | 26 |
| `sks-ge-rs-k10-jahr-1945-uno-region` | Gründung der UNO und das Kriegsende in der Region | Ergänzung `ge-erg-uno-1945` | UNO-Master nur in der Oberstufe (Sek I ausgeschlossen). | 26 |

**Die Konfrontation der Systeme (Vertiefung)** (`sks-ge-k10-konfrontation`, S. 27)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k10-konfrontation-bloecke` | Beginn des Ost-West-Konflikts und Blockbildung | `geschichte-klasse-10:ge-k10-lb1-allianz-bruch`<br>`geschichte-klasse-10:ge-k10-lb1-blockbildung` |  | 27 |
| `sks-ge-rs-k10-konfrontation-propaganda` | Feindbilder und Propaganda im Kalten Krieg | `geschichte-klasse-10:ge-k10-lb1-feindbilder`<br>`geschichte-klasse-10:ge-k10-lb1-usa-udssr` |  | 27 |
| `sks-ge-rs-k10-konfrontation-kubakrise` | Die Kubakrise und die Phasen des Kalten Krieges | `geschichte-klasse-10:ge-k10-lb1-kaltkrieg-phasen` |  | 27 |
| `sks-ge-rs-k10-konfrontation-wettstreit-wettruesten` | Wettstreit der Systeme, Wettrüsten und Friedensbewegung | Ergänzung `ge-erg-wettruesten` | Passende Master nur in der Oberstufe. | 27 |
| `sks-ge-rs-k10-konfrontation-entspannung-ende` | Entspannung und Ende der Blockkonfrontation | `geschichte-klasse-10:ge-k10-lb2-deutsche-frage`<br>`geschichte-klasse-10:ge-k10-lb3-glasnost-perestroika`<br>`geschichte-klasse-10:ge-k10-lb3-osteuropa-1989` |  | 27 |

**Das Jahr 1990 (Querschnitt)** (`sks-ge-k10-jahr-1990`, S. 28)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k10-jahr-1990-weg-einheit` | Der Weg zur staatlichen Einheit 1990 | `geschichte-klasse-10:ge-k10-lb3-einigung` | Runder Tisch steckt im Master der Friedlichen Revolution (Klasse 9 verwendet). | 28 |
| `sks-ge-rs-k10-jahr-1990-nach-1990` | Das vereinte Deutschland im Umbruch | `geschichte-klasse-10:ge-k10-lb3-transformation` | Bezug: aktuelle Widerspiegelung der Einheit. | 28 |
| `sks-ge-rs-k10-jahr-1990-runder-tisch-land` | Runder Tisch und Wiedergründung Sachsen-Anhalts | Ergänzung `ge-erg-runder-tisch` | Kein Master zum Land Sachsen-Anhalt. | 28 |

**Methodenpraktikum: Geschichte in einer Ausstellung** (`sks-ge-k10-methoden-ausstellung`, S. 29)

| Pack-Thema-ID | Titel | Master-Quellen | Bemerkung | Seite |
|---|---|---|---|---|
| `sks-ge-rs-k10-methoden-ausstellung-ausstellung` | Ausstellungen zur Zeitgeschichte lesen und gestalten | Ergänzung `ge-erg-ausstellung` | Kein Master. | 29 |

## 5. Lücken (Grundlage für Ergänzungsaufgaben)

Gilt für HS und RS (`*` = hs/rs), Klasse 10 nur RS.

| Klasse | Thema-ID | Inhalt laut Lehrplan | Seite |
|---|---|---|---|
| 5 | `sks-ge-*-k5-methoden-digital-recherche-datenschutz` | Erkenntnisleitende Fragen, Recherchestrategien, Fundstellen digitaler Quellen, digital angefertigter Zeitstrahl, rechtssicherer Umgang mit eigenen und fremden personenbezogenen Daten. | 12 |
| 5 | `sks-ge-*-k5-fruehe-lebensformen-archaeologie-nebra` | Bedeutung der Archäologie für die Erforschung früher Lebensformen; Himmelsscheibe von Nebra; museale Präsentationen beschreiben und einschätzen. | 12 |
| 5 | `sks-ge-*-k5-aegypten-wandmalerei-rezeption` | Gestaltungselemente ägyptischer Wandmalereien und Regeln für Bildquellen; Verwendung Ägyptens in Comics, Reiseprospekten, Filmen. | 13 |
| 6 | `sks-ge-*-k6-ottonen-otto-herrschaft-magdeburg` | Organisation und Stärkung des Reiches in der ersten Hälfte des 10. Jahrhunderts (Heinrich I., Otto I., Herzöge, Reichskirche); Selbstverständnis der Ottonen als Nachfolger römischer Kaiser und Verteidiger des Christentums; Magdeburg als ottonisches Machtzentrum; Aussagewert zeitgenössischer Quellen. | 14 |
| 6 | `sks-ge-*-k6-ottonen-ottonen-erbe` | Stärkung des Reiches durch Landesausbau und Missionierung aus Sicht verschiedener Beteiligter (Elbslawen); ottonisches Erbe in Sachsen-Anhalt; Kampagne „Ottostadt Magdeburg“. | 14 |
| 6 | `sks-ge-*-k6-spaetmittelalter-frauen` | Rechte, Pflichten und Handlungsräume von Frauen in Kloster, Burg, Stadt und Land. | 15 |
| 6 | `sks-ge-*-k6-spaetmittelalter-sachsenspiegel` | Sachsenspiegel als Rechtsbuch, Eike von Repgow, Aussagewert seiner Bilder. | 15 |
| 6 | `sks-ge-*-k6-spaetmittelalter-region-romanik` | Ehemalige Klöster, Burgen und Städte der Region (Standorte, Überreste, Bedeutung), Straße der Romanik, Umgang mit Überresten, historisierende Darstellungen heute. | 15 |
| 6 | `sks-ge-*-k6-methoden-sachzeugnisse-sachzeugnisse` | Gegenstände, Gebäude und Ausstellungsstücke des Spätmittelalters untersuchen; Aussagekraft und Spezifik von Sachquellen; Vor- und Nachteile digitaler Aufbereitung; Erhaltung und Nutzung. | 16 |
| 7 | `sks-ge-*-k7-entdeckungen-folgen-karten` | Ökologische Veränderungen in Alter und Neuer Welt; historische Karten und Geschichtskarten vergleichen; mediale Darstellung von Kolumbus. | 17 |
| 7 | `sks-ge-*-k7-reformation-reformation-region` | Reformation als auf heutigem Gebiet Sachsen-Anhalts beginnende Bewegung; Flugschriften und Spottbilder; Luther in der Gegenwart (Feste, Gedenkstätten, Filme). | 18 |
| 7 | `sks-ge-*-k7-moderner-staat-barockschloss-region` | Versailles mit einer barocken Schlossanlage in Sachsen-Anhalt vergleichen; Entstehungsumstände; Aufwand und Nutzen der Denkmalpflege. | 19 |
| 7 | `sks-ge-*-k7-aufklaerung-anhalt-dessau` | Anhalt-Dessau als aufgeklärter Kleinstaat: wirtschaftliche Reformen, Aufklärungspädagogik, Toleranzpolitik; Fürst Franz; Dessau-Wörlitzer Gartenreich als Kulturerbe. | 19 |
| 7 | `sks-ge-*-k7-aufklaerung-personen` | Johann Bernhard Basedow, Moses Mendelssohn, Johann Wilhelm Ludwig Gleim, Dorothea Christiane Erxleben. | 19 |
| 8 | `sks-ge-*-k8-franzoesische-revolution-frauenrechte-terror` | Erklärung der Rechte der Frau und Bürgerin (1791); Ausmaß und Rechtfertigung des Terrors; Bedeutung der Menschenrechte für die Demokratie heute. | 20 |
| 8 | `sks-ge-*-k8-industriegesellschaft-industrie-sachsen-anhalt` | Besonderheiten der Industrialisierung im heutigen Sachsen-Anhalt; Umgang mit dem industriellen Erbe (Industriedenkmale, technische Museen). | 21 |
| 8 | `sks-ge-*-k8-methoden-sachtexte-sachtexte` | Argumentationslinien in Sachtexten, Aussagekraft von Schema, Statistik und Zitat; richtig zitieren, Literaturverzeichnis, Urheberrecht. | 22 |
| 9 | `sks-ge-*-k9-erster-weltkrieg-kriegerdenkmale` | Kriegerdenkmale als Geschichtsquelle, Denkmal der Region, Online-Quellen zum Kriegsgedenken. | 23 |
| 9 | `sks-ge-*-k9-nationalsozialismus-region-erinnerung` | Ehemalige Konzentrations- und Arbeitslager in Sachsen-Anhalt; Umgang mit der NS-Vergangenheit; heutiger Rechtsextremismus; Fotos und Reden quellenkritisch auswerten. | 24 |
| 9 | `sks-ge-*-k9-methoden-digital-medium-dokumentation` | Bestandteile und beabsichtigte Wirkung von Dokumentationen, Aussagekraft der Bestandteile, Rezension, Eignung digitaler Medien. | 26 |
| 10 | `sks-ge-*-k10-jahr-1945-uno-region` | Gründung der UNO; Kriegsende in Asien; Kriegsende in der Heimatregion; Flucht und Vertreibung im öffentlichen Diskurs. | 26 |
| 10 | `sks-ge-*-k10-konfrontation-wettstreit-wettruesten` | Wirtschaftliche, kulturelle, sportliche und technologische Auseinandersetzungen; Wettrüsten und Friedensbewegung; Exkursion zu Gedenkstätte oder Museum. | 27 |
| 10 | `sks-ge-*-k10-jahr-1990-runder-tisch-land` | Runder Tisch; Wiedereinrichtung des Landes Sachsen-Anhalt; Zeitzeugenberichte aus der Region. | 28 |
| 10 | `sks-ge-*-k10-methoden-ausstellung-ausstellung` | Aussagekraft von Objekten, Ausstellungstext mit Quellennachweis, Gestaltungsmittel bewerten. | 29 |

### Teilabdeckungen (zugeordnet, aber Ergänzung sinnvoll)

- Ottonen (S. 14): Reichsbildungs- und Missions-Master decken v. a. die Zeit vor 919 ab.
- Französische Revolution (S. 20): Jakobinerterror nur in wenigen Fragen.
- Deutsch-deutsche Geschichte (S. 25): 17. Juni 1953, Planwirtschaft/soziale Marktwirtschaft, 1980er Jahre, Umwelt und Kultur, Persönlichkeitsrechte der Zeitzeugen.
- Reformation (S. 18): Augsburger Religionsfrieden und Konfessionalisierung knapp.
- Nationalbewegung (S. 20): Verwendung historischer Lieder heute und Urheberrecht.
- 1945 (S. 26): Kriegsende in Asien.

## 6. Unsicherheiten

- Die Aufteilung der Doppeljahrgänge auf Einzelklassen ist nicht vom Lehrplan vorgegeben (G2). Damit hängt auch der Klassenschritt bei einzelnen Quellen an dieser Entscheidung.
- Die Geltung der Fassung 2019 stützt sich auf den Link der Bildungsserver-Seite. Der Erlass „Lehrpläne/Rahmenrichtlinien ab 2025/2026“ auf mb.sachsen-anhalt.de ließ sich nicht abrufen (404). Einem Suchtreffer zufolge meldet eine Pressemitteilung vom 28.02.2025, dass die Fachlehrpläne überarbeitet werden. Die Meldung selbst wurde nicht gelesen, die Angabe ist also ungeprüft.
- Mehrere Master sind für den Hauptschulgang sprachlich anspruchsvoll (Gymnasialniveau, z. B. Quellenzitate, Sach- und Werturteile, Forschungsdebatte Kriegsschuld). Vor Freigabe eines HS-Pakets stichprobenartig prüfen.
- Klasse-10-Master in Klasse 9 (deutsch-deutsche Geschichte) und Klasse-6/7/8-Master ein Jahr später: je ein Klassenschritt, in den Bemerkungen vermerkt.
- Master ohne Entsprechung im Lehrplan (u. a. römische Republik, Islam, Hellenismus, England/USA) bleiben ungenutzt.

## 7. Nicht genutzte Master (Klasse 5–10)

- Klasse 5: `ge-k5-lb1-archaologie-sachsen`, `ge-k5-lb2-jetztmensch`, `ge-k5-lb4-mensch-natur`, `ge-k5-lb4-ressourcen`, `ge-k5-lb4-landschaft`, `ge-k5-lbw-hellenismus-alexander`, `ge-k5-lbw-hellenismus-alexandria`, `ge-k5-lbw-hellenismus-geschichten`
- Klasse 6: `ge-k6-lb1-jahreszahlen`, `ge-k6-lb1-chronologie`, `ge-k6-lb1-anfaenge`, `ge-k6-lb1-begriffe`, `ge-k6-lb1-aemter`, `ge-k6-lb1-punische-kriege`, `ge-k6-lb2-mittelalter`, `ge-k6-lb2-frankenreich`, `ge-k6-lb2-ostkolonisation`, `ge-k6-lb2-heiliges-reich`, `ge-k6-lb2-weltlich-geistlich`, `ge-k6-lb3-religionen`, `ge-k6-lb3-islam`, `ge-k6-lb3-al-andalus`, `ge-k6-lb3-kulturtransfer`, `ge-k6-lb3-begegnung`, `ge-k6-lb3-toleranz-heute`, `ge-k6-lb4-buerger`, `ge-k6-lb4-polis`, `ge-k6-lb4-rom`, `ge-k6-lb4-stadt`, `ge-k6-lb4-vergleich`, `ge-k6-lbw-besiedlung`, `ge-k6-lbw-kurfuerstentum`, `ge-k6-lbw-selbstverstaendnis`
- Klasse 7: `ge-k7-lb1-renaissance`, `ge-k7-lb1-humanismus`, `ge-k7-lb2-preussen-sachsen`, `ge-k7-lb2-august-barock`, `ge-k7-lb3-alleinherrschaft`, `ge-k7-lb3-england`, `ge-k7-lb3-usa`, `ge-k7-lb3-karikatur`, `ge-k7-lb3-usa-mitwirkung`, `ge-k7-lb4-legitimation`, `ge-k7-lb4-gottesgnade`, `ge-k7-lb4-verfassung`, `ge-k7-lbw-reformation-sachsen`
- Klasse 8: `ge-k8-lbw-alltag-industrie`, `ge-k8-lbw-migration`, `ge-k8-lb3-schutzgesetze`, `ge-k8-lb3-schule`, `ge-k8-lb4-nationalismus-wk1`, `ge-k8-lb4-imperialismus`
- Klasse 9: `ge-k9-lb1-nach-wk1`, `ge-k9-lb1-oktober-stalin`, `ge-k9-lb2-demokratie-diktatur`, `ge-k9-lb2-putsche-krisen`, `ge-k9-lb2-wahlverhalten`, `ge-k9-lb2-praesidial`, `ge-k9-lb2-terror-beginn`, `ge-k9-lb3-ns-diktatur`, `ge-k9-lbw-gedenkstaette`, `ge-k9-lbw-widerstand-formen`, `ge-k9-lb4-aussenpolitik`, `ge-k9-lb4-ausgleich`, `ge-k9-lb4-aggression`, `ge-k9-lb4-aussen-phasen`, `ge-k9-lbw-justiz`, `ge-k9-lbw-frauen`, `ge-k9-lbw-kultur`
- Klasse 10: `ge-k10-lb1-stellvertreter`, `ge-k10-lb2-ost-west`, `ge-k10-lb2-sachsen-sbz`, `ge-k10-lb3-wandel-europa`, `ge-k10-lb3-europarat-einigung`
