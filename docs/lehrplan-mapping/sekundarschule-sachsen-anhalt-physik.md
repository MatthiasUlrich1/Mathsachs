# Mapping Sekundarschule Sachsen-Anhalt · Physik (Hauptschul- und Realschulabschluss)

> Stand U2 (10.12.2026): Platzhalter sind per Ergänzungspool (`physik-erg:<id>`, Katalog: physik-ergaenzung-katalog.md) belegt und **gesperrt bis Freigabe** (neu/released:false, nur Prüfer/Entwickler). Mischthemen tragen die Erg-Quelle zusätzlich, sie wird bis zur Freigabe nicht eingemischt.


Stand der Recherche: 2026-12-03. Nur Auswertung, es wurde kein Quellcode geändert. Master = Gymnasium Sachsen Physik (`physik-klasse-6` bis `physik-klasse-10`, ohne `__neu`-Kopien; Topic-Liste siehe `src/curriculum/physikGymTopicsSek1.ts`).

## 1. Quelle

- **Dokument:** Fachlehrplan Sekundarschule Physik, Ministerium für Bildung des Landes Sachsen-Anhalt, **Stand: 01.08.2019** („In Kraft seit 2012, Anpassung 2019“, Anpassung an „Bildung in der digitalen Welt“).
- **Exakte URL (abgerufen, PDF lesbar, 582 KB, Text per pdftotext extrahiert):** https://www.bildung-lsa.de/files/164f3f97e3adf65ff6f44685dd9e1ced/lp_sks_physik_01_08_2019.pdf
- Gleiche Datei in der Druckfassung beim LISA: https://lisa.sachsen-anhalt.de/fileadmin/Bibliothek/Politik_und_Verwaltung/MK/LISA/Unterricht/Lehrplaene/Sek/lp_sks_physik.pdf (nur in der Suche gesehen, nicht abgerufen). Ob es eine neuere Fassung als 2019 gibt, ist ungeprüft.
- Lizenz laut Fußzeile: CC BY-SA 3.0. Zitate sind Verweise (Abschnitt + Seite), keine Textübernahmen. Seitenzahlen = gedruckte Seitenzahl im PDF.

### Wie der Lehrplan gegliedert ist

| Schuljahrgänge | Kompetenzschwerpunkte (KSP) | Quelle |
|---|---|---|
| 6 | Schatten und Bilder untersuchen; Bewegungen von Körpern beschreiben und messen; Wärmeübergänge ermitteln und beeinflussen | §3.2, S. 12–14 |
| 7/8 (gemeinsamer Block, **nicht in 7 und 8 getrennt**, für HSA und RSA gleich) | Kräfte und ihre Wirkungen beobachten und vorhersagen; Energien und Arbeiten bilanzieren; Wärmewirkungen erklären und Wärmeaustauschprozesse bilanzieren; Elektrische Ströme und ihre Wirkungen beeinflussen | §3.3, S. 15–18 |
| 9/10 Realschulabschluss (R) | Bewegungen von Körpern untersuchen, beschreiben und vorhersagen; Bereitstellung und Übertragung elektrischer Energie untersuchen und vergleichen; Wirkungen von Strahlung untersuchen und bewerten; Eigenschaften der Schallausbreitung nutzen; Optische Phänomene beschreiben und mit verschiedenen Modellen erklären; Experimente planen, durchführen und auswerten*; Experimente mit digitalen Werkzeugen planen, durchführen und auswerten* | §3.4, S. 19–25 |
| 9 Hauptschulabschluss (H) | Bewegungen von Körpern untersuchen, beschreiben und vorhersagen; Bereitstellung und Übertragung elektrischer Energie untersuchen und vergleichen; Wirkungen von Strahlung untersuchen und bewerten (jeweils gekürzte Fassung) | §3.5, S. 26–28 |

Übersichtstabelle der KSP: §3.1, S. 11. * Von den beiden Experimente-KSP ist nur einer verbindlich (S. 11 Fußnote). Anlage „Kompetenzentwicklung im Physikunterricht“ (S. 29–30) beschreibt Niveaus für Kl. 6/8/10.

**Zeitrichtwerte:** Der Fachlehrplan nennt **keine** Zeitrichtwerte (Ustd.) je Kompetenzschwerpunkt (Volltextsuche nach Zeitrichtwert/Ustd./Stunden ohne Treffer). Im Outline-JSON steht deshalb `ustd: null`.

### Unterschiede HSA gegenüber RSA (Jg. 9)

- HSA nur Jg. 9 mit drei KSP; RSA 9/10 mit sieben KSP.
- Bewegungen (HSA): ohne Punktmasse-Begründung, ohne Radialkraft, ohne Reibungsarbeit/Energieerhaltung zur Voraussage, ohne Ordnung und Chaos; Newton’sche Gesetze nur „an Beispielen erläutern“, Gravitationskraft nur als beschleunigende Kraft (S. 26 vs. S. 19).
- Elektrische Energie (HSA): kein Halbleiter/pn-Übergang/Fotovoltaik/Solarzelle/Energiespeicher; nur Induktionsspannung, hohe Spannung, Windungszahlen, Generator, Transformator, Kraftwerk (S. 27 vs. S. 20).
- Strahlung (HSA): keine Zerfallsgleichungen; zusätzlich „Informationen aus dem Weltall übertragen“ (S. 28 vs. S. 21).
- HSA kennt kein Schall-, Optik-, Experimente-KSP.

## 2. Struktur-Entscheidungen und Abweichungen

| Nr | Befund | Entscheidung |
|---|---|---|
| P1 | Lehrplan gibt 7/8 als einen Block ohne Trennung in 7 und 8. | Repo-Entscheidung wie bei Mathe (D28): KSP-Inhalte auf Klasse 7 und Klasse 8 verteilt, orientiert an der Gym-Reihenfolge (Kl. 7: Kraft, Energie, Elektrik-Grundlagen; Kl. 8: Druck/Auftrieb, Wärme, Widerstand/Schaltungen). Es entstehen je KSP bis zu zwei Areas (`sks-ph-k7-…`, `sks-ph-k8-…`). |
| P2 | Lehrplan gibt 9/10 (R) ohne Trennung (nur Gym-nahe Reihenfolge). | RS: Kl. 9 = Kinematik, elektrische Energie/Halbleiter; Kl. 10 = Dynamik/Newton, Strahlung, Schall, Optik, beide Experimente-KSP. HS: alles in Kl. 9 (Lehrplan nur Jg. 9). |
| P3 | Zeitrichtwerte fehlen im Lehrplan. | `ustd: null`. |
| P4 | Gym-Master zu Arbeit/Epot/Ekin/Energieerhaltung liegen nur in Jgst. 11 (tabu). | Platzhalter (`sources: []`), siehe Abschnitt 6. |
| P5 | Schall (Akustik/Schallgeschwindigkeit/Resonanz), Linienspektrum, Regenbogen, Atommodell, Halbwertszeit-Spezialtopics stehen im Gym nur in Jgst. 12 (tabu). | Platzhalter. Schwingungen/Wellen aus Gym K10 füllen nur die Kenngrößen. |
| P6 | Gym K10 Kosmos/Sternentwicklung (Sonnensystem, Kepler, HRD, Jahreszeiten, Beobachtung) kommt im Sek-Lehrplan nicht vor. | Nicht gemappt (Abschnitt 5). |
| P7 | Lehrplan 9/10: von den KSP „Experimente“ und „Experimente mit digitalen Werkzeugen“ ist nur einer verbindlich. | Beide im RS-Pack als Areas (Pack soll Gesamtangebot abdecken). |
| P8 | Gym K6 Wahlbereiche Farben/Filter/Spektrum und Lochkamera passen thematisch zur Optik 9/10 bzw. Kl. 6. | Farben/Filter/Spektrum in RS K10 Optik; Lochkamera ungenutzt (Abschnitt 5). |

## 3. Profil Hauptschulabschluss (Pack `sekundarschule-sachsen-anhalt-physik-hs`, Klasse 6–9)

Master-Spalte: `gradeId:topicId`. „Vorsicht HS“ = nur einfache/qualitative Aufgaben (maxDifficulty niedrig halten). Leere Master-Spalte = Platzhalter.

### Klasse 6 · HS

**Schatten und Bilder untersuchen** (`sks-ph-k6-licht`, Lehrplan §3.2, S. 12; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k6-licht-lichtquellen` | Lichtquellen und beleuchtete Körper | `physik-klasse-6:ph-k6-lb1-lichtquellen` | Lichtquellen/beleuchtete Körper. | §3.2, S. 12; Wissensbestände: Lichtquellen, beleuchtete Körper |
| `sks-ph-hs-k6-licht-lichtdurchlaessigkeit` | Lichtdurchlässigkeit von Stoffen | `physik-klasse-6:ph-k6-lb1-lichtdurchlaessigkeit` | Im Lehrplan als Experiment genannt. | §3.2, S. 12; Erkenntnisse gewinnen: Experiment Lichtdurchlässigkeit von Stoffen |
| `sks-ph-hs-k6-licht-lichtausbreitung` | Lichtausbreitung und Lichtstrahl | `physik-klasse-6:ph-k6-lb1-ausbreitung`<br>`physik-klasse-6:ph-k6-lb1-lichtstrahl` | Modell Lichtstrahl, geradlinige Ausbreitung. | §3.2, S. 12; Wissensbestände: Lichtausbreitung, Modell Lichtstrahl |
| `sks-ph-hs-k6-licht-schatten` | Schatten und Halbschatten | `physik-klasse-6:ph-k6-lb1-schatten`<br>`physik-klasse-6:ph-k6-lb1-kernschatten`<br>`physik-klasse-6:ph-k6-lb1-lampenposition` | Lage von Schatten ermitteln; Kern-/Halbschatten. | §3.2, S. 12; Fachwissen: Lage von Schatten ermitteln; Wissensbestände: Schatten, Halbschatten |
| `sks-ph-hs-k6-licht-finsternisse` | Sonnen- und Mondfinsternisse | `physik-klasse-6:ph-k6-lb1-sonne-mond-erde`<br>`physik-klasse-10:ph-k10-lb2-mond` + `physik-erg:ph-erg-optik-finsternisse-mondphasen` (gesperrt bis Freigabe, nicht eingemischt) | Zweite Quelle aus Gym K10 (Mond und Finsternisse, nur Teil Finsternisse); Vorsicht: K10-Niveau, ggf. nur einfache Aufgaben. | §3.2, S. 12; Fachwissen: Entstehung von Sonnen- und Mondfinsternissen erklären |
| `sks-ph-hs-k6-licht-reflexion` | Reflexion und ebener Spiegel | `physik-klasse-6:ph-k6-lb1-spiegel`<br>`physik-klasse-6:ph-k6-lb1-winkelspiegel` | Reflexionsgesetz, ebener Spiegel; Winkelspiegel/Periskop als Anwendung (Spiegel im Straßenverkehr: Bewerten). | §3.2, S. 12; Wissensbestände: Reflexion und Reflexionsgesetz, ebener Spiegel |
| `sks-ph-hs-k6-licht-hohlspiegel` | Hohlspiegel | `physik-erg:ph-erg-optik-hohlspiegel-reflektor` (gesperrt bis Freigabe) | Kein Gym-Master zu Hohlspiegeln gefunden. | §3.2, S. 12; Wissensbestände: Hohlspiegel |
| `sks-ph-hs-k6-licht-brechung` | Brechung und Brechungsgesetz | `physik-klasse-6:ph-k6-lb1-brechung` | Brechung/Prisma; in Kl. 6 qualitativ, quantitativ siehe Kl. 10 Optik. | §3.2, S. 12; Wissensbestände: Brechung, Brechungsgesetz |
| `sks-ph-hs-k6-licht-sammellinse` | Sammellinse, Brennpunkt und Brennweite | `physik-klasse-6:ph-k6-lb1-sammellinse` | Brennweite bestimmen (Experiment im Lehrplan). | §3.2, S. 12; Wissensbestände: Sammellinse; Experiment Brennweite von Sammellinsen |
| `sks-ph-hs-k6-licht-bildkonstruktion` | Lage und Größe von Bildern zeichnerisch ermitteln | `physik-klasse-10:ph-k10-lb3-linse` + `physik-erg:ph-erg-optik-bildkonstruktion-linse-einfach` (gesperrt bis Freigabe, nicht eingemischt) | Quelle aus Gym K10 (Sammellinse, Bildkonstruktion); Vorsicht: K10-Niveau, Rechenanteile ggf. weglassen. | §3.2, S. 12; Fachwissen: Lage und Größe von Bildern zeichnerisch ermitteln |
| `sks-ph-hs-k6-licht-optische-geraete` | Einfache optische Geräte (Lupe, Brille, Fotoapparat) | `physik-klasse-6:ph-k6-lb1-optische-geraete`<br>`physik-klasse-6:ph-k6-lb1-digitalbild` | Lupe/Brille/Fotoapparat; digitale Bildentstehung ergänzt Fotoapparat. | §3.2, S. 12; Wissensbestände: exemplarische optische Geräte |
| `sks-ph-hs-k6-licht-fernrohr` | Fernrohr und Mikroskop | `physik-klasse-10:ph-k10-lbw-fernrohr`<br>`physik-klasse-10:ph-k10-lbw-teleskop` + `physik-erg:ph-erg-optik-fernrohr-mikroskop` (gesperrt bis Freigabe, nicht eingemischt) | Quelle Gym K10 (Wahlbereich Fernrohre); Mikroskop nicht abgedeckt; Vorsicht: Niveau. | §3.2, S. 12; Wissensbestände: Fernrohr, Mikroskop |
| `sks-ph-hs-k6-licht-auge` | Auge und Sehvorgang | `physik-klasse-6:ph-k6-lbw-auge`<br>`physik-klasse-6:ph-k6-lbw-sehen` | Bildentstehung im Auge; Sehfehler. | §3.2, S. 12; Wissensbestände: Auge; Kommunizieren: Bildentstehung im Auge beschreiben |

**Bewegungen von Körpern beschreiben und messen** (`sks-ph-k6-bew6`, Lehrplan §3.2, S. 13; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k6-bew6-bewegungsarten` | Bewegung, Ruhe und Bahnformen | `physik-klasse-6:ph-k6-lb2-bewegungsarten` | Bahnformen (gerade, Kreis, Schwingung). | §3.2, S. 13; Wissensbestände: Bewegung und Ruhe, Bahnformen |
| `sks-ph-hs-k6-bew6-geschwindigkeit` | Geschwindigkeit berechnen | `physik-klasse-6:ph-k6-lb2-geschwindigkeit`<br>`physik-klasse-6:ph-k6-lb2-einheiten` | v = s/t, Einheiten. | §3.2, S. 13; Fachwissen: Geschwindigkeiten berechnen |
| `sks-ph-hs-k6-bew6-weg-zeit` | Weg-Zeit-Diagramme | `physik-klasse-6:ph-k6-lb2-wegzeit` | Weg und Zeit aus Diagrammen ermitteln. | §3.2, S. 13; Kommunizieren: Weg und Zeit aus Tabellen und Diagrammen ermitteln |
| `sks-ph-hs-k6-bew6-durchschnitt` | Gleichförmige und ungleichförmige Bewegung, Durchschnittsgeschwindigkeit | `physik-erg:ph-erg-mech-durchschnittsgeschwindigkeit` (gesperrt bis Freigabe) | Kein Gym-Master für Augenblicks-/Durchschnittsgeschwindigkeit. | §3.2, S. 13; Wissensbestände: gleichförmige und ungleichförmige Bewegung, Augenblicks- und Durchschnittsgeschwindigkeit |
| `sks-ph-hs-k6-bew6-relativitaet` | Relativität von Bewegungen und Größenordnungen | `physik-erg:ph-erg-mech-relativitaet-bewegung` (gesperrt bis Freigabe) | Kein Master (Gym Jgst. 11 Relativität ist tabu). | §3.2, S. 13; Fachwissen: Beispiele für die Relativität von Bewegungen erläutern |

**Wärmeübergänge ermitteln und beeinflussen** (`sks-ph-k6-waerme6`, Lehrplan §3.2, S. 14; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k6-waerme6-temperatur` | Temperatur und Celsiusskala | `physik-klasse-6:ph-k6-lb3-thermometer` | Thermometer ablesen/verwenden. | §3.2, S. 14; Wissensbestände: Temperatur, Celsiusskala |
| `sks-ph-hs-k6-waerme6-messreihe` | Temperaturänderungen messen und darstellen | `physik-klasse-6:ph-k6-lb3-messreihe` | Nichtproportionale Zusammenhänge in Diagrammen. | §3.2, S. 14; Erkenntnisse gewinnen: Temperaturänderungen bei Vorgängen, Diagramme |
| `sks-ph-hs-k6-waerme6-waermeuebertragung` | Wärmeleitung, Wärmeströmung, Wärmestrahlung | `physik-klasse-8:ph-k8-lb2-leitung` | Quelle Gym K8; Niveau Kl. 6 durch Aufgabenwahl (qualitativ). | §3.2, S. 14; Wissensbestände: Wärmeleitung, -strömung, -strahlung |
| `sks-ph-hs-k6-waerme6-waermedaemmung` | Wärmedämmung | `physik-klasse-6:ph-k6-lbw-daemmung`<br>`physik-klasse-6:ph-k6-lbw-daemmstoff` | Wärmedämmung begründen, Dämmstoffe vergleichen. | §3.2, S. 14; Wissensbestände: Wärmedämmung |
| `sks-ph-hs-k6-waerme6-waermequellen` | Wärmequellen und ihre Nutzung | `physik-erg:ph-erg-waerme-waermequellen-nutzung` (gesperrt bis Freigabe) | Kein Gym-Master. | §3.2, S. 14; Fachwissen: Wärmequellen nennen, Beispiele für Nutzung |

### Klasse 7 · HS

**Kräfte und ihre Wirkungen beobachten und vorhersagen (Teil 1)** (`sks-ph-k7-kraefte`, Lehrplan §3.3, S. 15; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k7-kraefte-masse-volumen` | Masse und Volumen | `physik-klasse-6:ph-k6-lb2-masse`<br>`physik-klasse-6:ph-k6-lb2-volumen` | Quelle Gym K6; im Sek-Lehrplan Teil der Größen in 7/8. | §3.3, S. 15; Wissensbestände: Volumen, Masse |
| `sks-ph-hs-k7-kraefte-dichte` | Dichte | `physik-klasse-6:ph-k6-lb2-dichte`<br>`physik-klasse-6:ph-k6-lb2-dichtestoffe` | Dichte aus Masse und Volumen; Stoffvergleich (Tafelwerk). | §3.3, S. 15; Fachwissen: Dichte aus vorgegebenen Werten berechnen |
| `sks-ph-hs-k7-kraefte-kraft` | Kraft und ihre Wirkungen | `physik-klasse-7:ph-k7-lb1-kraftbegriff` | Kraft aus Bewegungs-/Formänderung. | §3.3, S. 15; Wissensbestände: Kraft, Wirkungen von Kräften |
| `sks-ph-hs-k7-kraefte-verformung-feder` | Elastische Verformung und Federkraft | `physik-klasse-7:ph-k7-lb1-feder` | Verformung/Kraft; Experiment im Lehrplan. | §3.3, S. 15; Fachwissen: elastisch/nicht elastisch; Experiment Verformung und Kraft |
| `sks-ph-hs-k7-kraefte-gewichtskraft` | Gewichtskraft und Masse | `physik-klasse-7:ph-k7-lb1-gewichtskraft` | Ortsabhängigkeit der Gewichtskraft. | §3.3, S. 15; Fachwissen: Gewichtskraft, Ortsabhängigkeit |
| `sks-ph-hs-k7-kraefte-kraefte-zusammensetzen` | Kräfte als Vektoren, Resultierende und Teilkräfte | `physik-klasse-7:ph-k7-lb1-kraefte`<br>`physik-klasse-10:ph-k10-lb1n-superposition` + `physik-erg:ph-erg-mech-kraefte-pfeil-addieren` (gesperrt bis Freigabe, nicht eingemischt) | Zweite Quelle Gym K10 (Kräftezusammensetzung, schiefe Ebene); Vorsicht HS: nur zeichnerisch/einfach. | §3.3, S. 15; Fachwissen: Kraft als vektorielle Größe, resultierende und Teilkräfte; Kräftegleichgewicht |

**Energien und Arbeiten bilanzieren (Teil 1: Energieformen, Leistung, Wirkungsgrad)** (`sks-ph-k7-energie`, Lehrplan §3.3, S. 16; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k7-energie-energieformen` | Energieformen und Energiewandler | `physik-klasse-7:ph-k7-lb3-energieformen`<br>`physik-klasse-7:ph-k7-lb3-energie` | Energieformen, Wandler. | §3.3, S. 16; Wissensbestände: Energie, Energieumwandlung |
| `sks-ph-hs-k7-energie-umwandlung` | Energieumwandlung, -übertragung und -entwertung | `physik-klasse-7:ph-k7-lb3-umwandlung` | Umwandlungsketten; Energieflussdiagramme. | §3.3, S. 16; Wissensbestände: Energieumwandlung, -übertragung und -entwertung |
| `sks-ph-hs-k7-energie-leistung` | Leistung in der Mechanik | `physik-klasse-7:ph-k7-lb3-leistung` | P = E/t bzw. W/t. | §3.3, S. 16; Fachwissen: verrichtete Leistung bestimmen |
| `sks-ph-hs-k7-energie-wirkungsgrad` | Energiebilanz und Wirkungsgrad | `physik-klasse-7:ph-k7-lb3-wirkungsgrad` | Wirkungsgrad berechnen. | §3.3, S. 16; Fachwissen: Energiebilanzen aufstellen, Wirkungsgrade berechnen |
| `sks-ph-hs-k7-energie-hebel` | Hebelgesetz | `physik-klasse-7:ph-k7-lb1-hebel`<br>`physik-klasse-7:ph-k7-lbw-hebel` | Kraftumformende Einrichtung. | §3.3, S. 16; Wissensbestände: kraftumformende Einrichtungen |
| `sks-ph-hs-k7-energie-goldene-regel` | Flaschenzug, Kraftwandler und Goldene Regel der Mechanik | `physik-klasse-7:ph-k7-lbw-flasche`<br>`physik-klasse-7:ph-k7-lbw-kraftwandler` | Goldene Regel: Kraft gespart, Weg verlängert. | §3.3, S. 16; Wissensbestände: Goldene Regel der Mechanik; Experiment Überprüfung der Goldenen Regel |
| `sks-ph-hs-k7-energie-energiesparen` | Energie sparen und technische Lösungen vergleichen | `physik-klasse-7:ph-k7-lb3-sparen` | Bewerten: alternative Lösungen vergleichen. | §3.3, S. 16; Bewerten: alternative technische Lösungen vergleichen und bewerten |

**Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 1: Grundlagen)** (`sks-ph-k7-elektrik`, Lehrplan §3.3, S. 18; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k7-elektrik-stromkreis` | Stromkreis und Schaltsymbole | `physik-klasse-6:ph-k6-lb4-stromkreis`<br>`physik-klasse-6:ph-k6-lb4-symbole` | Quelle Gym K6. | §3.3, S. 18; Fachwissen: Strom und Stromkreise |
| `sks-ph-hs-k7-elektrik-leiter-elektronen` | Leiter, Nichtleiter und Stromleitung | `physik-klasse-6:ph-k6-lb4-leiter`<br>`physik-klasse-7:ph-k7-lb2-leitung` | Strom als Elektronenbewegung. | §3.3, S. 18; Fachwissen: Leiter/Nichtleiter nennen; Strom als Bewegung von Elektronen |
| `sks-ph-hs-k7-elektrik-ladung` | Elektrische Ladung und Ausgleich | `physik-klasse-7:ph-k7-lb1-elektrostatik` | Strom als Ausgleich von Ladungen. | §3.3, S. 18; Fachwissen: Strom als Ausgleich unterschiedlicher Ladungen |
| `sks-ph-hs-k7-elektrik-felder` | Magnetische Kräfte und Feldlinienbilder | `physik-klasse-7:ph-k7-lb1-magnet`<br>`physik-klasse-7:ph-k7-lb1-feldlinien` | Aus Feldlinienbildern Informationen entnehmen. | §3.3, S. 18; Wissensbestände: elektrische und magnetische Felder; Kommunizieren: Feldlinienbilder |
| `sks-ph-hs-k7-elektrik-stromstaerke` | Stromstärke | `physik-klasse-7:ph-k7-lb2-stromstaerke` | I. | §3.3, S. 18; Wissensbestände: Stromstärke |
| `sks-ph-hs-k7-elektrik-spannung` | Spannung und Stromfluss | `physik-klasse-7:ph-k7-lb2-spannung`<br>`physik-klasse-7:ph-k7-lb2-strom` | Stromfluss auf Spannung zurückführen. | §3.3, S. 18; Fachwissen: Stromfluss auf Spannung zurückführen |
| `sks-ph-hs-k7-elektrik-messen` | Strom und Spannung messen | `physik-klasse-7:ph-k7-lb2-messen` | Messgeräte unter Anleitung. | §3.3, S. 18; Erkenntnisse gewinnen: elektrische Messgeräte verwenden |
| `sks-ph-hs-k7-elektrik-wirkungen` | Wirkungen des Stroms und technische Anwendungen | `physik-klasse-7:ph-k7-lbw-klingel` | Elektromagnet in der Klingel. | §3.3, S. 18; Wissensbestände: Wirkungen des Stromes und technische Anwendungen |
| `sks-ph-hs-k7-elektrik-elektromotor` | Elektromotor (elektromotorisches Prinzip) | `physik-erg:ph-erg-elek-elektromotor-gleichstrom` (gesperrt bis Freigabe) | Kein Master. | §3.3, S. 18; Wissensbestände: elektromotorisches Prinzip, Elektromotor |
| `sks-ph-hs-k7-elektrik-sicherheit` | Gefahren und Schutzmaßnahmen | `physik-klasse-6:ph-k6-lb4-gefahren` | Schutzmaßnahmen begründen. | §3.3, S. 18; Bewerten: Schutz- und Sicherheitsmaßnahmen |

### Klasse 8 · HS

**Kräfte und ihre Wirkungen beobachten und vorhersagen (Teil 2: Druck und Auftrieb)** (`sks-ph-k8-kraefte`, Lehrplan §3.3, S. 15; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k8-kraefte-druck` | Druck und Auflagedruck | `physik-klasse-8:ph-k8-lb1-druck`<br>`physik-klasse-8:ph-k8-lb1-fluide` | p = F/A. | §3.3, S. 15; Fachwissen: Druck aus vorgegebenen Werten berechnen; Wissensbestände: Auflagedruck |
| `sks-ph-hs-k8-kraefte-schweredruck` | Schweredruck und Hydraulik | `physik-klasse-8:ph-k8-lb1-schweredruck`<br>`physik-klasse-8:ph-k8-lb1-hydraulik` + `physik-erg:ph-erg-mech-schweredruck-hydraulik-einfach` (gesperrt bis Freigabe, nicht eingemischt) | Hydraulik als Anwendung; Vorsicht HS: Rechenaufgaben vereinfacht. | §3.3, S. 15; Wissensbestände: Schweredruck |
| `sks-ph-hs-k8-kraefte-luftdruck` | Luftdruck und Gasdruck | `physik-klasse-8:ph-k8-lb1-luftdruck`<br>`physik-klasse-8:ph-k8-lb1-gasdruck` | Luftdruck. | §3.3, S. 15; Wissensbestände: Luftdruck |
| `sks-ph-hs-k8-kraefte-auftrieb-statisch` | Statischer Auftrieb, Schwimmen und Sinken | `physik-klasse-8:ph-k8-lb1-auftrieb`<br>`physik-klasse-8:ph-k8-lb1-schwimmen` | Experiment Schwimmen/Sinken im Lehrplan. | §3.3, S. 15; Wissensbestände: statischer Auftrieb; Experiment Schwimmen und Sinken |
| `sks-ph-hs-k8-kraefte-auftrieb-ballon` | Auftrieb in Gasen (Ballon) | `physik-klasse-8:ph-k8-lbw-ballon`<br>`physik-klasse-8:ph-k8-lbw-ballondichte` | Anwendung statischer Auftrieb in Luft. | §3.3, S. 15; Wissensbestände: statischer Auftrieb |
| `sks-ph-hs-k8-kraefte-auftrieb-dynamisch` | Dynamischer Auftrieb und Fliegen | `physik-klasse-7:ph-k7-lbw-fliegen`<br>`physik-klasse-7:ph-k7-lbw-auftrieb-dyn` | Quelle Gym K7 Wahlbereich. | §3.3, S. 15; Wissensbestände: dynamischer Auftrieb |
| `sks-ph-hs-k8-kraefte-messabweichung` | Messabweichungen erkennen | `physik-klasse-8:ph-k8-lb4-fehler` | Ursachen für Messabweichungen erkennen (Dichte-/Federversuche). | §3.3, S. 15; Erkenntnisse gewinnen: Ursachen für Messabweichungen erkennen |

**Energien und Arbeiten bilanzieren (Teil 2: Arbeit, Lage- und Bewegungsenergie)** (`sks-ph-k8-energie`, Lehrplan §3.3, S. 16; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k8-energie-arbeit` | Mechanische Arbeit und Energie | `physik-erg:ph-erg-energie-arbeit-w-fs` (gesperrt bis Freigabe) | Gym-Master dazu liegen nur in Jgst. 11 (tabu). | §3.3, S. 16; Fachwissen: Zusammenhang zwischen Arbeit und Energie erläutern |
| `sks-ph-hs-k8-energie-epot-ekin` | Potentielle und kinetische Energie | `physik-erg:ph-erg-energie-epot-ekin` (gesperrt bis Freigabe) | Gym-Master dazu nur in Jgst. 11 (tabu); in Gym K7 nur qualitativ in Energieformen. | §3.3, S. 16; Fachwissen: potentielle Energie gehobener Körper berechnen; Zusammenhang Geschwindigkeit und kinetische Energie |
| `sks-ph-hs-k8-energie-energieerhaltung` | Energieerhaltungssatz der Mechanik | `physik-erg:ph-erg-energie-energieerhaltung-prinzip` (gesperrt bis Freigabe) | Gym-Master nur in Jgst. 11 (tabu). | §3.3, S. 16; Wissensbestände: Energieerhaltungssatz der Mechanik |

**Wärmewirkungen erklären und Wärmeaustauschprozesse bilanzieren** (`sks-ph-k8-waerme78`, Lehrplan §3.3, S. 17; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k8-waerme78-teilchenmodell` | Teilchenmodell | `physik-klasse-6:ph-k6-lb2-teilchenmodell`<br>`physik-klasse-6:ph-k6-lb2-diffusion`<br>`physik-klasse-6:ph-k6-lb3-teilchenbewegung` | Quelle Gym K6; Basis für Ausdehnung und Aggregatzustände. | §3.3, S. 17; Wissensbestände: Teilchenmodell |
| `sks-ph-hs-k8-waerme78-ausdehnung` | Längen- und Volumenänderung bei Erwärmung | `physik-klasse-6:ph-k6-lb3-ausdehnung` | Mit Teilchenmodell erklären. | §3.3, S. 17; Fachwissen: Längen- und Volumenänderungen erklären |
| `sks-ph-hs-k8-waerme78-anomalie` | Anomalie des Wassers | `physik-klasse-6:ph-k6-lb3-anomalie` | Maßnahmen einschätzen (Bewerten). | §3.3, S. 17; Wissensbestände: Anomalie des Wassers |
| `sks-ph-hs-k8-waerme78-aggregatzustaende` | Aggregatzustände und ihre Änderungen | `physik-klasse-6:ph-k6-lb3-aggregate`<br>`physik-klasse-6:ph-k6-lb3-schmelzen`<br>`physik-klasse-8:ph-k8-lb2-umwandlungswaerme` + `physik-erg:ph-erg-waerme-aggregatzustaende-ohne-umwandlungswaerme` (gesperrt bis Freigabe, nicht eingemischt) | Umwandlungswärme (Gym K8) ergänzt, im Lehrplan nicht ausdrücklich genannt (Vorsicht HS). | §3.3, S. 17; Wissensbestände: Aggregatzustände und deren Änderungen |
| `sks-ph-hs-k8-waerme78-waerme-energie` | Wärme und thermische Energie | `physik-klasse-8:ph-k8-lb2-waerme`<br>`physik-klasse-8:ph-k8-lb2-thermisch` | Größe Wärme. | §3.3, S. 17; Wissensbestände: Wärme |
| `sks-ph-hs-k8-waerme78-waermekapazitaet` | Spezifische Wärmekapazität und Grundgleichung der Wärmelehre | `physik-klasse-8:ph-k8-lb2-spezwaerme`<br>`physik-klasse-8:ph-k8-lb2-mischen` + `physik-erg:ph-erg-waerme-waermemenge-einfach` (gesperrt bis Freigabe, nicht eingemischt) | Q = c·m·Δϑ; Mischungsaufgaben (Vorsicht HS: Mischung nur einfach). | §3.3, S. 17; Fachwissen: aufgenommene/abgegebene Wärme berechnen; Grundgleichung der Wärmelehre |
| `sks-ph-hs-k8-waerme78-wetter` | Wetterphänomene (Nebel, Schnee, Hagel) | `physik-erg:ph-erg-waerme-wetter-nebel-schnee-hagel` (gesperrt bis Freigabe) | Kein Master für Wetterphänomene. | §3.3, S. 17; Fachwissen: Wetterphänomene physikalisch erklären |
| `sks-ph-hs-k8-waerme78-treibhaus` | Treibhauseffekt und Klima | `physik-klasse-8:ph-k8-lb2-treibhaus`<br>`physik-klasse-8:ph-k8-lb2-klima` | Treibhaus auf Atmosphäre übertragen. | §3.3, S. 17; Fachwissen: Vorgänge im Treibhaus auf die Atmosphäre übertragen |
| `sks-ph-hs-k8-waerme78-kuehlschrank` | Kühlschrank und Wärmepumpe | `physik-klasse-8:ph-k8-lbw-kuehlschrank`<br>`physik-klasse-8:ph-k8-lbw-kaeltemaschine` | Hauptsätze qualitativ. | §3.3, S. 17; Wissensbestände: 1./2. Hauptsatz; Kühlschrank oder Wärmepumpe |
| `sks-ph-hs-k8-waerme78-motor-perpetuum` | Otto-/Dieselmotor und Perpetuum mobile | `physik-erg:ph-erg-waerme-otto-diesel-viertakt`, `physik-erg:ph-erg-waerme-perpetuum-mobile` (gesperrt bis Freigabe) | Kein Master. | §3.3, S. 17; Wissensbestände: Otto- oder Dieselmotor; Fachwissen: Unmöglichkeit eines Perpetuum mobile |

**Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 2: Widerstand, Schaltungen)** (`sks-ph-k8-elektrik`, Lehrplan §3.3, S. 18; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k8-elektrik-widerstand` | Elektrischer Widerstand | `physik-klasse-8:ph-k8-lb3-widerstand`<br>`physik-klasse-6:ph-k6-lb4-widerstand`<br>`physik-klasse-8:ph-k8-lb3-bauelemente` | Einfluss des Widerstands berechnen. | §3.3, S. 18; Fachwissen: Einfluss des elektrischen Widerstandes erläutern und berechnen |
| `sks-ph-hs-k8-elektrik-widerstandsgesetz` | Widerstandsgesetz | `physik-klasse-8:ph-k8-lb3-widerstandgesetz` + `physik-erg:ph-erg-elek-widerstand-einflussgroessen` (gesperrt bis Freigabe, nicht eingemischt) | R = ρ·l/A; Vorsicht HS: nur einfache Einsetzaufgaben. | §3.3, S. 18; Wissensbestände: Widerstandsgesetz |
| `sks-ph-hs-k8-elektrik-ohm` | Ohmsches Gesetz | `physik-klasse-7:ph-k7-lb2-ohm`<br>`physik-klasse-8:ph-k8-lb3-ohmgesetz` | Anwenden und berechnen. | §3.3, S. 18; Wissensbestände: Ohm’sches Gesetz |
| `sks-ph-hs-k8-elektrik-kennlinie` | I(U)-Kennlinie und Messwertauswertung | `physik-klasse-8:ph-k8-lb3-kennlinie`<br>`physik-klasse-8:ph-k8-lb4-messreihe` | Experiment im Lehrplan. | §3.3, S. 18; Erkenntnisse gewinnen: I(U)-Kennlinie; Zusammenhänge aus Messwerten interpretieren |
| `sks-ph-hs-k8-elektrik-reihenschaltung` | Reihenschaltung | `physik-klasse-7:ph-k7-lb2-reihe`<br>`physik-klasse-8:ph-k8-lb3-reihenschaltung`<br>`physik-klasse-6:ph-k6-lb4-reiheparallel` | Stromstärken/Spannungen berechnen. | §3.3, S. 18; Wissensbestände: Stromkreise (Reihenschaltung) |
| `sks-ph-hs-k8-elektrik-parallelschaltung` | Parallelschaltung | `physik-klasse-7:ph-k7-lb2-parallel`<br>`physik-klasse-8:ph-k8-lb3-parallelschaltung`<br>`physik-klasse-7:ph-k7-lbw-schaltungen` | Stromstärken/Spannungen berechnen. | §3.3, S. 18; Wissensbestände: Stromkreise (Parallelschaltung) |
| `sks-ph-hs-k8-elektrik-leistung-arbeit` | Elektrische Leistung und Arbeit | `physik-erg:ph-erg-elek-elektrische-leistung-und-arbeit` (gesperrt bis Freigabe) | Kein passender Master (ph-k7-lb3-leistung ist mechanische Leistung P = E/t und bereits in sks-ph-*-k7-energie-leistung gebunden). | §3.3, S. 18; Fachwissen: Leistung und Arbeit elektrischer Geräte berechnen |
| `sks-ph-hs-k8-elektrik-spannungsquellen` | Spannungsquellen (Leerlauf-/Klemmspannung) | `physik-erg:ph-erg-elek-spannungsquellen-klemmspannung` (gesperrt bis Freigabe) | Kein Master. | §3.3, S. 18; Wissensbestände: Spannungsquellen |

### Klasse 9 · HS

**Bewegungen von Körpern untersuchen, beschreiben und vorhersagen** (`sks-ph-k9-bew`, Lehrplan RS §3.4 S. 19 / HS §3.5 S. 26; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k9-bew-punktmasse` | Modell Punktmasse und Bezugssystem | `physik-erg:ph-erg-mech-punktmasse-bezugssystem` (gesperrt bis Freigabe) | Kein Master. | RS §3.4 S. 19 / HS §3.5 S. 26; Fachwissen: Modell Punktmasse; Wissensbestände: Modell Punktmasse, Bezugssystem |
| `sks-ph-hs-k9-bew-bewegungsarten` | Bahnform und Bewegungsart, gleichförmige Bewegung | `physik-klasse-9:ph-k9-lb3-gleichfoermig`<br>`physik-klasse-9:ph-k9-lb3-bewegung` | Bewegungen nach Bahnform/Bewegungsart ordnen. | RS §3.4 S. 19 / HS §3.5 S. 26; Fachwissen: Bewegungen nach Bahnform und Bewegungsart ordnen |
| `sks-ph-hs-k9-bew-beschleunigung` | Beschleunigung und gleichmäßig beschleunigte Bewegung | `physik-klasse-9:ph-k9-lb3-beschleunigung` + `physik-erg:ph-erg-mech-beschleunigung-einfach` (gesperrt bis Freigabe, nicht eingemischt) | Vorsicht HS: Rechnen mit a = Δv/Δt nur einfach. | RS §3.4 S. 19 / HS §3.5 S. 26; Wissensbestände: Beschleunigung, gleichmäßig beschleunigte Bewegung |
| `sks-ph-hs-k9-bew-diagramme` | Bewegungsdiagramme (s-t, v-t) | `physik-klasse-9:ph-k9-lb3-diagramme` | Diagramme interpretieren. | RS §3.4 S. 19 / HS §3.5 S. 26; Kommunizieren: Diagramme interpretieren / Informationen aus Diagrammen entnehmen |
| `sks-ph-hs-k9-bew-freier-fall` | Freier Fall und Gravitationskraft als beschleunigende Kraft | `physik-klasse-9:ph-k9-lb3-freiefall` | Gravitationskraft als beschleunigende Kraft. | RS §3.4 S. 19 / HS §3.5 S. 26; Wissensbestände: beschleunigende Kräfte: Gravitationskraft |
| `sks-ph-hs-k9-bew-gravitation` | Gravitationsgesetz | `physik-klasse-10:ph-k10-lb2-gravitation` + `physik-erg:ph-erg-mech-gravitationskraft-qualitativ` (gesperrt bis Freigabe, nicht eingemischt) | Quelle Gym K10 (Kosmos). Vorsicht HS: nur qualitativ, im HSA wird Gravitationskraft nur als beschleunigende Kraft genannt. | RS §3.4 S. 19 / HS §3.5 S. 26; Wissensbestände: Gravitationskraft (RS: beschleunigende Kräfte; HS: als beschleunigende Kraft) |
| `sks-ph-hs-k9-bew-newton` | Newton’sche Gesetze im Überblick und Wechselwirkungsgesetz | `physik-klasse-9:ph-k9-lb3-newton`<br>`physik-klasse-10:ph-k10-lb1n-newton` | Alle drei Gesetze; Wechselwirkung in ph-k10-lb1n-newton enthalten. | RS §3.4 S. 19 / HS §3.5 S. 26; Wissensbestände: Trägheitsgesetz, Newton’sches Grundgesetz, Wechselwirkungsgesetz |
| `sks-ph-hs-k9-bew-traegheit` | Trägheitsgesetz | `physik-klasse-10:ph-k10-lb1n-traegheit` | Ruhe/gleichförmige Bewegung bei Kräftegleichgewicht. | RS §3.4 S. 19 / HS §3.5 S. 26; Fachwissen: Ruhe oder gleichförmig geradlinige Bewegung auf Kräftegleichgewichte zurückführen |
| `sks-ph-hs-k9-bew-grundgesetz` | Newton’sches Grundgesetz F = m·a | `physik-klasse-10:ph-k10-lb1n-fma` + `physik-erg:ph-erg-mech-grundgesetz-beispiele` (gesperrt bis Freigabe, nicht eingemischt) | Vorsicht HS: nur an Beispielen erläutern, einfache Rechnungen. | RS §3.4 S. 19 / HS §3.5 S. 26; Fachwissen: aus Bewegungsänderung auf Kraft schließen; Newton’sche Gesetze |
| `sks-ph-hs-k9-bew-reibung` | Bewegungen unter Reibungskräften | `physik-klasse-7:ph-k7-lb1-reibung` | Experiment „Untersuchung von Reibungskräften“. | RS §3.4 S. 19 / HS §3.5 S. 26; Erkenntnisse gewinnen: Untersuchung von Reibungskräften |
| `sks-ph-hs-k9-bew-strassenverkehr` | Bremsen und Sicherheit im Straßenverkehr | `physik-klasse-10:ph-k10-lb1n-verkehr` | Verhaltensregeln im Straßenverkehr begründen. | RS §3.4 S. 19 / HS §3.5 S. 26; Bewerten: Verhaltensregeln und Verordnungen im Straßenverkehr |
| `sks-ph-hs-k9-bew-weltbild` | Galilei, Newton und das physikalische Weltbild | `physik-klasse-10:ph-k10-lb2-weltbild` | Auswirkungen auf das Weltbild. | RS §3.4 S. 19 / HS §3.5 S. 26; Bewerten: Auswirkungen der Erkenntnisse von Galilei und Newton auf das Weltbild |

**Bereitstellung und Übertragung elektrischer Energie untersuchen und vergleichen** (`sks-ph-k9-eenergie`, Lehrplan RS §3.4 S. 20 / HS §3.5 S. 27; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k9-eenergie-versorgung` | Energieumwandlung und Kraftwerke | `physik-klasse-9:ph-k9-lb2-versorgung`<br>`physik-klasse-9:ph-k9-lb2-kraftwerk` + `physik-erg:ph-erg-energie-kraftwerke-energieumwandlung` (gesperrt bis Freigabe, nicht eingemischt) | Blockschaltbilder von Kraftwerken. | RS §3.4 S. 20 / HS §3.5 S. 27; Wissensbestände: Umwandlung anderer Energiearten in elektrische Energie; exemplarisches Kraftwerk |
| `sks-ph-hs-k9-eenergie-induktion` | Elektromagnetische Induktion | `physik-klasse-9:ph-k9-lb2-induktion` | Entstehen einer Induktionsspannung. | RS §3.4 S. 20 / HS §3.5 S. 27; Fachwissen: Entstehen einer Induktionsspannung erklären |
| `sks-ph-hs-k9-eenergie-generator` | Generator | `physik-klasse-9:ph-k9-lb2-generator` | Aufbau/Wirkungsweise. | RS §3.4 S. 20 / HS §3.5 S. 27; Kommunizieren: Aufbau von Generator beschreiben |
| `sks-ph-hs-k9-eenergie-transformator` | Transformator und Hochspannung | `physik-klasse-9:ph-k9-lb2-transformator` | Windungszahlen aus Spannungsverhältnis. | RS §3.4 S. 20 / HS §3.5 S. 27; Fachwissen: Windungszahlen aus Spannungsverhältnis; Hochspannung für Transport |
| `sks-ph-hs-k9-eenergie-netz` | Energieverteilung | `physik-klasse-9:ph-k9-lb2-netz` | Transport elektrischer Energie. | RS §3.4 S. 20 / HS §3.5 S. 27; Fachwissen: Notwendigkeit hoher Spannungen für den Transport |
| `sks-ph-hs-k9-eenergie-wirkungsgrad` | Wirkungsgrad von Kraftwerken | `physik-klasse-9:ph-k9-lb2-wirkungsgrad` | Energieflussdiagramme, Wirkungsgrade bestimmen. | RS §3.4 S. 20 / HS §3.5 S. 27; Kommunizieren: Energieflussdiagramme in Kraftwerken erläutern, Wirkungsgrade bestimmen |
| `sks-ph-hs-k9-eenergie-erneuerbar` | Erneuerbare Energien, Wind und Sonne | `physik-klasse-9:ph-k9-lb2-erneuerbar`<br>`physik-klasse-9:ph-k9-lbw-wind-sonne` | Windkraftwerk als exemplarisches Kraftwerk; Nachhaltigkeit bewerten. | RS §3.4 S. 20 / HS §3.5 S. 27; Bewerten: alternative Lösungen zur Energiebereitstellung (Nachhaltigkeit) |

**Wirkungen von Strahlung untersuchen und bewerten** (`sks-ph-k9-strahlung`, Lehrplan RS §3.4 S. 21 / HS §3.5 S. 28; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-hs-k9-strahlung-atommodell` | Modell Atom | `physik-erg:ph-erg-strahl-atommodell` (gesperrt bis Freigabe) | Gym-Master zu Atommodellen nur in Jgst. 12 (tabu). | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Modell: Atom |
| `sks-ph-hs-k9-strahlung-em-spektrum` | Elektromagnetisches Spektrum | `physik-klasse-10:ph-k10-lb3-em-spektrum`<br>`physik-klasse-10:ph-k10-lb4-spektrum` + `physik-erg:ph-erg-optik-em-spektrum-einordnen` (gesperrt bis Freigabe, nicht eingemischt) | Strahlungsarten einordnen. Vorsicht HS: qualitativ. | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: elektromagnetisches Spektrum |
| `sks-ph-hs-k9-strahlung-hertz-wellen` | Hertz’sche Wellen (Mikrowellen, Mobilfunk, WLAN) | `physik-klasse-10:ph-k10-lb4-hertz`<br>`physik-klasse-10:ph-k10-lb4-em` + `physik-erg:ph-erg-elek-hertzsche-wellen-einfach` (gesperrt bis Freigabe, nicht eingemischt) | Vorsicht HS: Niveau K10, qualitativ. | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Hertz’sche Wellen (auch Mikrowellen, Mobilfunk, WLAN) |
| `sks-ph-hs-k9-strahlung-informationsuebertragung` | Informationsübertragung mit Strahlung | `physik-klasse-10:ph-k10-lb4-radio`<br>`physik-klasse-10:ph-k10-lb4-antennen` | HS: „mit Strahlung werden auch Informationen übertragen“. | RS §3.4 S. 21 / HS §3.5 S. 28; HS Fachwissen: Informationen mit Strahlung übertragen; Wissensbestände: technische Anwendungen |
| `sks-ph-hs-k9-strahlung-radioaktivitaet` | Natürliche Radioaktivität | `physik-klasse-9:ph-k9-lbw-radioaktivitaet` + `physik-erg:ph-erg-strahl-natuerliche-radioaktivitaet` (gesperrt bis Freigabe, nicht eingemischt) | Eigenschaften radioaktiver Stoffe. | RS §3.4 S. 21 / HS §3.5 S. 28; Fachwissen: radioaktive Stoffe und ihre typischen Eigenschaften benennen |
| `sks-ph-hs-k9-strahlung-strahlungsarten` | Alpha-, Beta-, Gamma-Strahlung | `physik-klasse-9:ph-k9-lbw-strahlung` | Arten, Durchdringungsvermögen. | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Kernzerfall: Arten; Durchdringungsvermögen |
| `sks-ph-hs-k9-strahlung-kernzerfall` | Kernzerfall und Halbwertszeit | `physik-klasse-9:ph-k9-lb2-kernenergie` | Gym K9 LB2 enthält laut Quellcode-Kommentar Kernspaltung, Radioaktivität und Halbwertszeit; Gym-12-Zerfallstopics tabu. | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Kernzerfall: Halbwertzeit, Arten |
| `sks-ph-hs-k9-strahlung-wirkungen-risiken` | Wirkungen von Strahlung: Ionisation, thermische Wirkung, Risiken | `physik-erg:ph-erg-strahl-strahlenwirkung-risiken` (gesperrt bis Freigabe) | Gym-Master Strahlung in Medizin nur Jgst. 12 (tabu). | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Wirkungen der Strahlung: Ionisationsvermögen, thermische Wirkung; Bewerten: Risiken und Sicherheitsmaßnahmen |

### Abdeckung HS

Topics: 101; mit Quelle: 86; Platzhalter: 15; genutzte Master-Topics: 135 von 193 (Klasse 6–10).

## 4. Profil Realschulabschluss (Pack `sekundarschule-sachsen-anhalt-physik-rs`, Klasse 6–10)

Master-Spalte: `gradeId:topicId`. „Vorsicht HS“ = nur einfache/qualitative Aufgaben (maxDifficulty niedrig halten). Leere Master-Spalte = Platzhalter.

### Klasse 6 · RS

**Schatten und Bilder untersuchen** (`sks-ph-k6-licht`, Lehrplan §3.2, S. 12; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k6-licht-lichtquellen` | Lichtquellen und beleuchtete Körper | `physik-klasse-6:ph-k6-lb1-lichtquellen` | Lichtquellen/beleuchtete Körper. | §3.2, S. 12; Wissensbestände: Lichtquellen, beleuchtete Körper |
| `sks-ph-rs-k6-licht-lichtdurchlaessigkeit` | Lichtdurchlässigkeit von Stoffen | `physik-klasse-6:ph-k6-lb1-lichtdurchlaessigkeit` | Im Lehrplan als Experiment genannt. | §3.2, S. 12; Erkenntnisse gewinnen: Experiment Lichtdurchlässigkeit von Stoffen |
| `sks-ph-rs-k6-licht-lichtausbreitung` | Lichtausbreitung und Lichtstrahl | `physik-klasse-6:ph-k6-lb1-ausbreitung`<br>`physik-klasse-6:ph-k6-lb1-lichtstrahl` | Modell Lichtstrahl, geradlinige Ausbreitung. | §3.2, S. 12; Wissensbestände: Lichtausbreitung, Modell Lichtstrahl |
| `sks-ph-rs-k6-licht-schatten` | Schatten und Halbschatten | `physik-klasse-6:ph-k6-lb1-schatten`<br>`physik-klasse-6:ph-k6-lb1-kernschatten`<br>`physik-klasse-6:ph-k6-lb1-lampenposition` | Lage von Schatten ermitteln; Kern-/Halbschatten. | §3.2, S. 12; Fachwissen: Lage von Schatten ermitteln; Wissensbestände: Schatten, Halbschatten |
| `sks-ph-rs-k6-licht-finsternisse` | Sonnen- und Mondfinsternisse | `physik-klasse-6:ph-k6-lb1-sonne-mond-erde`<br>`physik-klasse-10:ph-k10-lb2-mond` + `physik-erg:ph-erg-optik-finsternisse-mondphasen` (gesperrt bis Freigabe, nicht eingemischt) | Zweite Quelle aus Gym K10 (Mond und Finsternisse, nur Teil Finsternisse); Vorsicht: K10-Niveau, ggf. nur einfache Aufgaben. | §3.2, S. 12; Fachwissen: Entstehung von Sonnen- und Mondfinsternissen erklären |
| `sks-ph-rs-k6-licht-reflexion` | Reflexion und ebener Spiegel | `physik-klasse-6:ph-k6-lb1-spiegel`<br>`physik-klasse-6:ph-k6-lb1-winkelspiegel` | Reflexionsgesetz, ebener Spiegel; Winkelspiegel/Periskop als Anwendung (Spiegel im Straßenverkehr: Bewerten). | §3.2, S. 12; Wissensbestände: Reflexion und Reflexionsgesetz, ebener Spiegel |
| `sks-ph-rs-k6-licht-hohlspiegel` | Hohlspiegel | `physik-erg:ph-erg-optik-hohlspiegel-reflektor` (gesperrt bis Freigabe) | Kein Gym-Master zu Hohlspiegeln gefunden. | §3.2, S. 12; Wissensbestände: Hohlspiegel |
| `sks-ph-rs-k6-licht-brechung` | Brechung und Brechungsgesetz | `physik-klasse-6:ph-k6-lb1-brechung` | Brechung/Prisma; in Kl. 6 qualitativ, quantitativ siehe Kl. 10 Optik. | §3.2, S. 12; Wissensbestände: Brechung, Brechungsgesetz |
| `sks-ph-rs-k6-licht-sammellinse` | Sammellinse, Brennpunkt und Brennweite | `physik-klasse-6:ph-k6-lb1-sammellinse` | Brennweite bestimmen (Experiment im Lehrplan). | §3.2, S. 12; Wissensbestände: Sammellinse; Experiment Brennweite von Sammellinsen |
| `sks-ph-rs-k6-licht-bildkonstruktion` | Lage und Größe von Bildern zeichnerisch ermitteln | `physik-klasse-10:ph-k10-lb3-linse` + `physik-erg:ph-erg-optik-bildkonstruktion-linse-einfach` (gesperrt bis Freigabe, nicht eingemischt) | Quelle aus Gym K10 (Sammellinse, Bildkonstruktion); Vorsicht: K10-Niveau, Rechenanteile ggf. weglassen. | §3.2, S. 12; Fachwissen: Lage und Größe von Bildern zeichnerisch ermitteln |
| `sks-ph-rs-k6-licht-optische-geraete` | Einfache optische Geräte (Lupe, Brille, Fotoapparat) | `physik-klasse-6:ph-k6-lb1-optische-geraete`<br>`physik-klasse-6:ph-k6-lb1-digitalbild` | Lupe/Brille/Fotoapparat; digitale Bildentstehung ergänzt Fotoapparat. | §3.2, S. 12; Wissensbestände: exemplarische optische Geräte |
| `sks-ph-rs-k6-licht-fernrohr` | Fernrohr und Mikroskop | `physik-klasse-10:ph-k10-lbw-fernrohr`<br>`physik-klasse-10:ph-k10-lbw-teleskop` + `physik-erg:ph-erg-optik-fernrohr-mikroskop` (gesperrt bis Freigabe, nicht eingemischt) | Quelle Gym K10 (Wahlbereich Fernrohre); Mikroskop nicht abgedeckt; Vorsicht: Niveau. | §3.2, S. 12; Wissensbestände: Fernrohr, Mikroskop |
| `sks-ph-rs-k6-licht-auge` | Auge und Sehvorgang | `physik-klasse-6:ph-k6-lbw-auge`<br>`physik-klasse-6:ph-k6-lbw-sehen` | Bildentstehung im Auge; Sehfehler. | §3.2, S. 12; Wissensbestände: Auge; Kommunizieren: Bildentstehung im Auge beschreiben |

**Bewegungen von Körpern beschreiben und messen** (`sks-ph-k6-bew6`, Lehrplan §3.2, S. 13; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k6-bew6-bewegungsarten` | Bewegung, Ruhe und Bahnformen | `physik-klasse-6:ph-k6-lb2-bewegungsarten` | Bahnformen (gerade, Kreis, Schwingung). | §3.2, S. 13; Wissensbestände: Bewegung und Ruhe, Bahnformen |
| `sks-ph-rs-k6-bew6-geschwindigkeit` | Geschwindigkeit berechnen | `physik-klasse-6:ph-k6-lb2-geschwindigkeit`<br>`physik-klasse-6:ph-k6-lb2-einheiten` | v = s/t, Einheiten. | §3.2, S. 13; Fachwissen: Geschwindigkeiten berechnen |
| `sks-ph-rs-k6-bew6-weg-zeit` | Weg-Zeit-Diagramme | `physik-klasse-6:ph-k6-lb2-wegzeit` | Weg und Zeit aus Diagrammen ermitteln. | §3.2, S. 13; Kommunizieren: Weg und Zeit aus Tabellen und Diagrammen ermitteln |
| `sks-ph-rs-k6-bew6-durchschnitt` | Gleichförmige und ungleichförmige Bewegung, Durchschnittsgeschwindigkeit | `physik-erg:ph-erg-mech-durchschnittsgeschwindigkeit` (gesperrt bis Freigabe) | Kein Gym-Master für Augenblicks-/Durchschnittsgeschwindigkeit. | §3.2, S. 13; Wissensbestände: gleichförmige und ungleichförmige Bewegung, Augenblicks- und Durchschnittsgeschwindigkeit |
| `sks-ph-rs-k6-bew6-relativitaet` | Relativität von Bewegungen und Größenordnungen | `physik-erg:ph-erg-mech-relativitaet-bewegung` (gesperrt bis Freigabe) | Kein Master (Gym Jgst. 11 Relativität ist tabu). | §3.2, S. 13; Fachwissen: Beispiele für die Relativität von Bewegungen erläutern |

**Wärmeübergänge ermitteln und beeinflussen** (`sks-ph-k6-waerme6`, Lehrplan §3.2, S. 14; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k6-waerme6-temperatur` | Temperatur und Celsiusskala | `physik-klasse-6:ph-k6-lb3-thermometer` | Thermometer ablesen/verwenden. | §3.2, S. 14; Wissensbestände: Temperatur, Celsiusskala |
| `sks-ph-rs-k6-waerme6-messreihe` | Temperaturänderungen messen und darstellen | `physik-klasse-6:ph-k6-lb3-messreihe` | Nichtproportionale Zusammenhänge in Diagrammen. | §3.2, S. 14; Erkenntnisse gewinnen: Temperaturänderungen bei Vorgängen, Diagramme |
| `sks-ph-rs-k6-waerme6-waermeuebertragung` | Wärmeleitung, Wärmeströmung, Wärmestrahlung | `physik-klasse-8:ph-k8-lb2-leitung` | Quelle Gym K8; Niveau Kl. 6 durch Aufgabenwahl (qualitativ). | §3.2, S. 14; Wissensbestände: Wärmeleitung, -strömung, -strahlung |
| `sks-ph-rs-k6-waerme6-waermedaemmung` | Wärmedämmung | `physik-klasse-6:ph-k6-lbw-daemmung`<br>`physik-klasse-6:ph-k6-lbw-daemmstoff` | Wärmedämmung begründen, Dämmstoffe vergleichen. | §3.2, S. 14; Wissensbestände: Wärmedämmung |
| `sks-ph-rs-k6-waerme6-waermequellen` | Wärmequellen und ihre Nutzung | `physik-erg:ph-erg-waerme-waermequellen-nutzung` (gesperrt bis Freigabe) | Kein Gym-Master. | §3.2, S. 14; Fachwissen: Wärmequellen nennen, Beispiele für Nutzung |

### Klasse 7 · RS

**Kräfte und ihre Wirkungen beobachten und vorhersagen (Teil 1)** (`sks-ph-k7-kraefte`, Lehrplan §3.3, S. 15; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k7-kraefte-masse-volumen` | Masse und Volumen | `physik-klasse-6:ph-k6-lb2-masse`<br>`physik-klasse-6:ph-k6-lb2-volumen` | Quelle Gym K6; im Sek-Lehrplan Teil der Größen in 7/8. | §3.3, S. 15; Wissensbestände: Volumen, Masse |
| `sks-ph-rs-k7-kraefte-dichte` | Dichte | `physik-klasse-6:ph-k6-lb2-dichte`<br>`physik-klasse-6:ph-k6-lb2-dichtestoffe` | Dichte aus Masse und Volumen; Stoffvergleich (Tafelwerk). | §3.3, S. 15; Fachwissen: Dichte aus vorgegebenen Werten berechnen |
| `sks-ph-rs-k7-kraefte-kraft` | Kraft und ihre Wirkungen | `physik-klasse-7:ph-k7-lb1-kraftbegriff` | Kraft aus Bewegungs-/Formänderung. | §3.3, S. 15; Wissensbestände: Kraft, Wirkungen von Kräften |
| `sks-ph-rs-k7-kraefte-verformung-feder` | Elastische Verformung und Federkraft | `physik-klasse-7:ph-k7-lb1-feder` | Verformung/Kraft; Experiment im Lehrplan. | §3.3, S. 15; Fachwissen: elastisch/nicht elastisch; Experiment Verformung und Kraft |
| `sks-ph-rs-k7-kraefte-gewichtskraft` | Gewichtskraft und Masse | `physik-klasse-7:ph-k7-lb1-gewichtskraft` | Ortsabhängigkeit der Gewichtskraft. | §3.3, S. 15; Fachwissen: Gewichtskraft, Ortsabhängigkeit |
| `sks-ph-rs-k7-kraefte-kraefte-zusammensetzen` | Kräfte als Vektoren, Resultierende und Teilkräfte | `physik-klasse-7:ph-k7-lb1-kraefte`<br>`physik-klasse-10:ph-k10-lb1n-superposition` + `physik-erg:ph-erg-mech-kraefte-pfeil-addieren` (gesperrt bis Freigabe, nicht eingemischt) | Zweite Quelle Gym K10 (Kräftezusammensetzung, schiefe Ebene); Vorsicht HS: nur zeichnerisch/einfach. | §3.3, S. 15; Fachwissen: Kraft als vektorielle Größe, resultierende und Teilkräfte; Kräftegleichgewicht |

**Energien und Arbeiten bilanzieren (Teil 1: Energieformen, Leistung, Wirkungsgrad)** (`sks-ph-k7-energie`, Lehrplan §3.3, S. 16; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k7-energie-energieformen` | Energieformen und Energiewandler | `physik-klasse-7:ph-k7-lb3-energieformen`<br>`physik-klasse-7:ph-k7-lb3-energie` | Energieformen, Wandler. | §3.3, S. 16; Wissensbestände: Energie, Energieumwandlung |
| `sks-ph-rs-k7-energie-umwandlung` | Energieumwandlung, -übertragung und -entwertung | `physik-klasse-7:ph-k7-lb3-umwandlung` | Umwandlungsketten; Energieflussdiagramme. | §3.3, S. 16; Wissensbestände: Energieumwandlung, -übertragung und -entwertung |
| `sks-ph-rs-k7-energie-leistung` | Leistung in der Mechanik | `physik-klasse-7:ph-k7-lb3-leistung` | P = E/t bzw. W/t. | §3.3, S. 16; Fachwissen: verrichtete Leistung bestimmen |
| `sks-ph-rs-k7-energie-wirkungsgrad` | Energiebilanz und Wirkungsgrad | `physik-klasse-7:ph-k7-lb3-wirkungsgrad` | Wirkungsgrad berechnen. | §3.3, S. 16; Fachwissen: Energiebilanzen aufstellen, Wirkungsgrade berechnen |
| `sks-ph-rs-k7-energie-hebel` | Hebelgesetz | `physik-klasse-7:ph-k7-lb1-hebel`<br>`physik-klasse-7:ph-k7-lbw-hebel` | Kraftumformende Einrichtung. | §3.3, S. 16; Wissensbestände: kraftumformende Einrichtungen |
| `sks-ph-rs-k7-energie-goldene-regel` | Flaschenzug, Kraftwandler und Goldene Regel der Mechanik | `physik-klasse-7:ph-k7-lbw-flasche`<br>`physik-klasse-7:ph-k7-lbw-kraftwandler` | Goldene Regel: Kraft gespart, Weg verlängert. | §3.3, S. 16; Wissensbestände: Goldene Regel der Mechanik; Experiment Überprüfung der Goldenen Regel |
| `sks-ph-rs-k7-energie-energiesparen` | Energie sparen und technische Lösungen vergleichen | `physik-klasse-7:ph-k7-lb3-sparen` | Bewerten: alternative Lösungen vergleichen. | §3.3, S. 16; Bewerten: alternative technische Lösungen vergleichen und bewerten |

**Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 1: Grundlagen)** (`sks-ph-k7-elektrik`, Lehrplan §3.3, S. 18; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k7-elektrik-stromkreis` | Stromkreis und Schaltsymbole | `physik-klasse-6:ph-k6-lb4-stromkreis`<br>`physik-klasse-6:ph-k6-lb4-symbole` | Quelle Gym K6. | §3.3, S. 18; Fachwissen: Strom und Stromkreise |
| `sks-ph-rs-k7-elektrik-leiter-elektronen` | Leiter, Nichtleiter und Stromleitung | `physik-klasse-6:ph-k6-lb4-leiter`<br>`physik-klasse-7:ph-k7-lb2-leitung` | Strom als Elektronenbewegung. | §3.3, S. 18; Fachwissen: Leiter/Nichtleiter nennen; Strom als Bewegung von Elektronen |
| `sks-ph-rs-k7-elektrik-ladung` | Elektrische Ladung und Ausgleich | `physik-klasse-7:ph-k7-lb1-elektrostatik` | Strom als Ausgleich von Ladungen. | §3.3, S. 18; Fachwissen: Strom als Ausgleich unterschiedlicher Ladungen |
| `sks-ph-rs-k7-elektrik-felder` | Magnetische Kräfte und Feldlinienbilder | `physik-klasse-7:ph-k7-lb1-magnet`<br>`physik-klasse-7:ph-k7-lb1-feldlinien` | Aus Feldlinienbildern Informationen entnehmen. | §3.3, S. 18; Wissensbestände: elektrische und magnetische Felder; Kommunizieren: Feldlinienbilder |
| `sks-ph-rs-k7-elektrik-stromstaerke` | Stromstärke | `physik-klasse-7:ph-k7-lb2-stromstaerke` | I. | §3.3, S. 18; Wissensbestände: Stromstärke |
| `sks-ph-rs-k7-elektrik-spannung` | Spannung und Stromfluss | `physik-klasse-7:ph-k7-lb2-spannung`<br>`physik-klasse-7:ph-k7-lb2-strom` | Stromfluss auf Spannung zurückführen. | §3.3, S. 18; Fachwissen: Stromfluss auf Spannung zurückführen |
| `sks-ph-rs-k7-elektrik-messen` | Strom und Spannung messen | `physik-klasse-7:ph-k7-lb2-messen` | Messgeräte unter Anleitung. | §3.3, S. 18; Erkenntnisse gewinnen: elektrische Messgeräte verwenden |
| `sks-ph-rs-k7-elektrik-wirkungen` | Wirkungen des Stroms und technische Anwendungen | `physik-klasse-7:ph-k7-lbw-klingel` | Elektromagnet in der Klingel. | §3.3, S. 18; Wissensbestände: Wirkungen des Stromes und technische Anwendungen |
| `sks-ph-rs-k7-elektrik-elektromotor` | Elektromotor (elektromotorisches Prinzip) | `physik-erg:ph-erg-elek-elektromotor-gleichstrom` (gesperrt bis Freigabe) | Kein Master. | §3.3, S. 18; Wissensbestände: elektromotorisches Prinzip, Elektromotor |
| `sks-ph-rs-k7-elektrik-sicherheit` | Gefahren und Schutzmaßnahmen | `physik-klasse-6:ph-k6-lb4-gefahren` | Schutzmaßnahmen begründen. | §3.3, S. 18; Bewerten: Schutz- und Sicherheitsmaßnahmen |

### Klasse 8 · RS

**Kräfte und ihre Wirkungen beobachten und vorhersagen (Teil 2: Druck und Auftrieb)** (`sks-ph-k8-kraefte`, Lehrplan §3.3, S. 15; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k8-kraefte-druck` | Druck und Auflagedruck | `physik-klasse-8:ph-k8-lb1-druck`<br>`physik-klasse-8:ph-k8-lb1-fluide` | p = F/A. | §3.3, S. 15; Fachwissen: Druck aus vorgegebenen Werten berechnen; Wissensbestände: Auflagedruck |
| `sks-ph-rs-k8-kraefte-schweredruck` | Schweredruck und Hydraulik | `physik-klasse-8:ph-k8-lb1-schweredruck`<br>`physik-klasse-8:ph-k8-lb1-hydraulik` + `physik-erg:ph-erg-mech-schweredruck-hydraulik-einfach` (gesperrt bis Freigabe, nicht eingemischt) | Hydraulik als Anwendung; Vorsicht HS: Rechenaufgaben vereinfacht. | §3.3, S. 15; Wissensbestände: Schweredruck |
| `sks-ph-rs-k8-kraefte-luftdruck` | Luftdruck und Gasdruck | `physik-klasse-8:ph-k8-lb1-luftdruck`<br>`physik-klasse-8:ph-k8-lb1-gasdruck` | Luftdruck. | §3.3, S. 15; Wissensbestände: Luftdruck |
| `sks-ph-rs-k8-kraefte-auftrieb-statisch` | Statischer Auftrieb, Schwimmen und Sinken | `physik-klasse-8:ph-k8-lb1-auftrieb`<br>`physik-klasse-8:ph-k8-lb1-schwimmen` | Experiment Schwimmen/Sinken im Lehrplan. | §3.3, S. 15; Wissensbestände: statischer Auftrieb; Experiment Schwimmen und Sinken |
| `sks-ph-rs-k8-kraefte-auftrieb-ballon` | Auftrieb in Gasen (Ballon) | `physik-klasse-8:ph-k8-lbw-ballon`<br>`physik-klasse-8:ph-k8-lbw-ballondichte` | Anwendung statischer Auftrieb in Luft. | §3.3, S. 15; Wissensbestände: statischer Auftrieb |
| `sks-ph-rs-k8-kraefte-auftrieb-dynamisch` | Dynamischer Auftrieb und Fliegen | `physik-klasse-7:ph-k7-lbw-fliegen`<br>`physik-klasse-7:ph-k7-lbw-auftrieb-dyn` | Quelle Gym K7 Wahlbereich. | §3.3, S. 15; Wissensbestände: dynamischer Auftrieb |
| `sks-ph-rs-k8-kraefte-messabweichung` | Messabweichungen erkennen | `physik-klasse-8:ph-k8-lb4-fehler` | Ursachen für Messabweichungen erkennen (Dichte-/Federversuche). | §3.3, S. 15; Erkenntnisse gewinnen: Ursachen für Messabweichungen erkennen |

**Energien und Arbeiten bilanzieren (Teil 2: Arbeit, Lage- und Bewegungsenergie)** (`sks-ph-k8-energie`, Lehrplan §3.3, S. 16; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k8-energie-arbeit` | Mechanische Arbeit und Energie | `physik-erg:ph-erg-energie-arbeit-w-fs` (gesperrt bis Freigabe) | Gym-Master dazu liegen nur in Jgst. 11 (tabu). | §3.3, S. 16; Fachwissen: Zusammenhang zwischen Arbeit und Energie erläutern |
| `sks-ph-rs-k8-energie-epot-ekin` | Potentielle und kinetische Energie | `physik-erg:ph-erg-energie-epot-ekin` (gesperrt bis Freigabe) | Gym-Master dazu nur in Jgst. 11 (tabu); in Gym K7 nur qualitativ in Energieformen. | §3.3, S. 16; Fachwissen: potentielle Energie gehobener Körper berechnen; Zusammenhang Geschwindigkeit und kinetische Energie |
| `sks-ph-rs-k8-energie-energieerhaltung` | Energieerhaltungssatz der Mechanik | `physik-erg:ph-erg-energie-energieerhaltung-prinzip` (gesperrt bis Freigabe) | Gym-Master nur in Jgst. 11 (tabu). | §3.3, S. 16; Wissensbestände: Energieerhaltungssatz der Mechanik |

**Wärmewirkungen erklären und Wärmeaustauschprozesse bilanzieren** (`sks-ph-k8-waerme78`, Lehrplan §3.3, S. 17; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k8-waerme78-teilchenmodell` | Teilchenmodell | `physik-klasse-6:ph-k6-lb2-teilchenmodell`<br>`physik-klasse-6:ph-k6-lb2-diffusion`<br>`physik-klasse-6:ph-k6-lb3-teilchenbewegung` | Quelle Gym K6; Basis für Ausdehnung und Aggregatzustände. | §3.3, S. 17; Wissensbestände: Teilchenmodell |
| `sks-ph-rs-k8-waerme78-ausdehnung` | Längen- und Volumenänderung bei Erwärmung | `physik-klasse-6:ph-k6-lb3-ausdehnung` | Mit Teilchenmodell erklären. | §3.3, S. 17; Fachwissen: Längen- und Volumenänderungen erklären |
| `sks-ph-rs-k8-waerme78-anomalie` | Anomalie des Wassers | `physik-klasse-6:ph-k6-lb3-anomalie` | Maßnahmen einschätzen (Bewerten). | §3.3, S. 17; Wissensbestände: Anomalie des Wassers |
| `sks-ph-rs-k8-waerme78-aggregatzustaende` | Aggregatzustände und ihre Änderungen | `physik-klasse-6:ph-k6-lb3-aggregate`<br>`physik-klasse-6:ph-k6-lb3-schmelzen`<br>`physik-klasse-8:ph-k8-lb2-umwandlungswaerme` + `physik-erg:ph-erg-waerme-aggregatzustaende-ohne-umwandlungswaerme` (gesperrt bis Freigabe, nicht eingemischt) | Umwandlungswärme (Gym K8) ergänzt, im Lehrplan nicht ausdrücklich genannt (Vorsicht HS). | §3.3, S. 17; Wissensbestände: Aggregatzustände und deren Änderungen |
| `sks-ph-rs-k8-waerme78-waerme-energie` | Wärme und thermische Energie | `physik-klasse-8:ph-k8-lb2-waerme`<br>`physik-klasse-8:ph-k8-lb2-thermisch` | Größe Wärme. | §3.3, S. 17; Wissensbestände: Wärme |
| `sks-ph-rs-k8-waerme78-waermekapazitaet` | Spezifische Wärmekapazität und Grundgleichung der Wärmelehre | `physik-klasse-8:ph-k8-lb2-spezwaerme`<br>`physik-klasse-8:ph-k8-lb2-mischen` + `physik-erg:ph-erg-waerme-waermemenge-einfach` (gesperrt bis Freigabe, nicht eingemischt) | Q = c·m·Δϑ; Mischungsaufgaben (Vorsicht HS: Mischung nur einfach). | §3.3, S. 17; Fachwissen: aufgenommene/abgegebene Wärme berechnen; Grundgleichung der Wärmelehre |
| `sks-ph-rs-k8-waerme78-wetter` | Wetterphänomene (Nebel, Schnee, Hagel) | `physik-erg:ph-erg-waerme-wetter-nebel-schnee-hagel` (gesperrt bis Freigabe) | Kein Master für Wetterphänomene. | §3.3, S. 17; Fachwissen: Wetterphänomene physikalisch erklären |
| `sks-ph-rs-k8-waerme78-treibhaus` | Treibhauseffekt und Klima | `physik-klasse-8:ph-k8-lb2-treibhaus`<br>`physik-klasse-8:ph-k8-lb2-klima` | Treibhaus auf Atmosphäre übertragen. | §3.3, S. 17; Fachwissen: Vorgänge im Treibhaus auf die Atmosphäre übertragen |
| `sks-ph-rs-k8-waerme78-kuehlschrank` | Kühlschrank und Wärmepumpe | `physik-klasse-8:ph-k8-lbw-kuehlschrank`<br>`physik-klasse-8:ph-k8-lbw-kaeltemaschine` | Hauptsätze qualitativ. | §3.3, S. 17; Wissensbestände: 1./2. Hauptsatz; Kühlschrank oder Wärmepumpe |
| `sks-ph-rs-k8-waerme78-motor-perpetuum` | Otto-/Dieselmotor und Perpetuum mobile | `physik-erg:ph-erg-waerme-otto-diesel-viertakt`, `physik-erg:ph-erg-waerme-perpetuum-mobile` (gesperrt bis Freigabe) | Kein Master. | §3.3, S. 17; Wissensbestände: Otto- oder Dieselmotor; Fachwissen: Unmöglichkeit eines Perpetuum mobile |

**Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 2: Widerstand, Schaltungen)** (`sks-ph-k8-elektrik`, Lehrplan §3.3, S. 18; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k8-elektrik-widerstand` | Elektrischer Widerstand | `physik-klasse-8:ph-k8-lb3-widerstand`<br>`physik-klasse-6:ph-k6-lb4-widerstand`<br>`physik-klasse-8:ph-k8-lb3-bauelemente` | Einfluss des Widerstands berechnen. | §3.3, S. 18; Fachwissen: Einfluss des elektrischen Widerstandes erläutern und berechnen |
| `sks-ph-rs-k8-elektrik-widerstandsgesetz` | Widerstandsgesetz | `physik-klasse-8:ph-k8-lb3-widerstandgesetz` + `physik-erg:ph-erg-elek-widerstand-einflussgroessen` (gesperrt bis Freigabe, nicht eingemischt) | R = ρ·l/A; Vorsicht HS: nur einfache Einsetzaufgaben. | §3.3, S. 18; Wissensbestände: Widerstandsgesetz |
| `sks-ph-rs-k8-elektrik-ohm` | Ohmsches Gesetz | `physik-klasse-7:ph-k7-lb2-ohm`<br>`physik-klasse-8:ph-k8-lb3-ohmgesetz` | Anwenden und berechnen. | §3.3, S. 18; Wissensbestände: Ohm’sches Gesetz |
| `sks-ph-rs-k8-elektrik-kennlinie` | I(U)-Kennlinie und Messwertauswertung | `physik-klasse-8:ph-k8-lb3-kennlinie`<br>`physik-klasse-8:ph-k8-lb4-messreihe` | Experiment im Lehrplan. | §3.3, S. 18; Erkenntnisse gewinnen: I(U)-Kennlinie; Zusammenhänge aus Messwerten interpretieren |
| `sks-ph-rs-k8-elektrik-reihenschaltung` | Reihenschaltung | `physik-klasse-7:ph-k7-lb2-reihe`<br>`physik-klasse-8:ph-k8-lb3-reihenschaltung`<br>`physik-klasse-6:ph-k6-lb4-reiheparallel` | Stromstärken/Spannungen berechnen. | §3.3, S. 18; Wissensbestände: Stromkreise (Reihenschaltung) |
| `sks-ph-rs-k8-elektrik-parallelschaltung` | Parallelschaltung | `physik-klasse-7:ph-k7-lb2-parallel`<br>`physik-klasse-8:ph-k8-lb3-parallelschaltung`<br>`physik-klasse-7:ph-k7-lbw-schaltungen` | Stromstärken/Spannungen berechnen. | §3.3, S. 18; Wissensbestände: Stromkreise (Parallelschaltung) |
| `sks-ph-rs-k8-elektrik-leistung-arbeit` | Elektrische Leistung und Arbeit | `physik-erg:ph-erg-elek-elektrische-leistung-und-arbeit` (gesperrt bis Freigabe) | Kein passender Master (ph-k7-lb3-leistung ist mechanische Leistung P = E/t und bereits in sks-ph-*-k7-energie-leistung gebunden). | §3.3, S. 18; Fachwissen: Leistung und Arbeit elektrischer Geräte berechnen |
| `sks-ph-rs-k8-elektrik-spannungsquellen` | Spannungsquellen (Leerlauf-/Klemmspannung) | `physik-erg:ph-erg-elek-spannungsquellen-klemmspannung` (gesperrt bis Freigabe) | Kein Master. | §3.3, S. 18; Wissensbestände: Spannungsquellen |

### Klasse 9 · RS

**Bewegungen von Körpern untersuchen, beschreiben und vorhersagen** (`sks-ph-k9-bew`, Lehrplan RS §3.4 S. 19 / HS §3.5 S. 26; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k9-bew-punktmasse` | Modell Punktmasse und Bezugssystem | `physik-erg:ph-erg-mech-punktmasse-bezugssystem` (gesperrt bis Freigabe) | Kein Master. | RS §3.4 S. 19 / HS §3.5 S. 26; Fachwissen: Modell Punktmasse; Wissensbestände: Modell Punktmasse, Bezugssystem |
| `sks-ph-rs-k9-bew-bewegungsarten` | Bahnform und Bewegungsart, gleichförmige Bewegung | `physik-klasse-9:ph-k9-lb3-gleichfoermig`<br>`physik-klasse-9:ph-k9-lb3-bewegung` | Bewegungen nach Bahnform/Bewegungsart ordnen. | RS §3.4 S. 19 / HS §3.5 S. 26; Fachwissen: Bewegungen nach Bahnform und Bewegungsart ordnen |
| `sks-ph-rs-k9-bew-beschleunigung` | Beschleunigung und gleichmäßig beschleunigte Bewegung | `physik-klasse-9:ph-k9-lb3-beschleunigung` + `physik-erg:ph-erg-mech-beschleunigung-einfach` (gesperrt bis Freigabe, nicht eingemischt) | Vorsicht HS: Rechnen mit a = Δv/Δt nur einfach. | RS §3.4 S. 19 / HS §3.5 S. 26; Wissensbestände: Beschleunigung, gleichmäßig beschleunigte Bewegung |
| `sks-ph-rs-k9-bew-diagramme` | Bewegungsdiagramme (s-t, v-t) | `physik-klasse-9:ph-k9-lb3-diagramme` | Diagramme interpretieren. | RS §3.4 S. 19 / HS §3.5 S. 26; Kommunizieren: Diagramme interpretieren / Informationen aus Diagrammen entnehmen |
| `sks-ph-rs-k9-bew-freier-fall` | Freier Fall und Gravitationskraft als beschleunigende Kraft | `physik-klasse-9:ph-k9-lb3-freiefall` | Gravitationskraft als beschleunigende Kraft. | RS §3.4 S. 19 / HS §3.5 S. 26; Wissensbestände: beschleunigende Kräfte: Gravitationskraft |

**Bereitstellung und Übertragung elektrischer Energie untersuchen und vergleichen** (`sks-ph-k9-eenergie`, Lehrplan RS §3.4 S. 20 / HS §3.5 S. 27; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k9-eenergie-versorgung` | Energieumwandlung und Kraftwerke | `physik-klasse-9:ph-k9-lb2-versorgung`<br>`physik-klasse-9:ph-k9-lb2-kraftwerk` + `physik-erg:ph-erg-energie-kraftwerke-energieumwandlung` (gesperrt bis Freigabe, nicht eingemischt) | Blockschaltbilder von Kraftwerken. | RS §3.4 S. 20 / HS §3.5 S. 27; Wissensbestände: Umwandlung anderer Energiearten in elektrische Energie; exemplarisches Kraftwerk |
| `sks-ph-rs-k9-eenergie-induktion` | Elektromagnetische Induktion | `physik-klasse-9:ph-k9-lb2-induktion` | Entstehen einer Induktionsspannung. | RS §3.4 S. 20 / HS §3.5 S. 27; Fachwissen: Entstehen einer Induktionsspannung erklären |
| `sks-ph-rs-k9-eenergie-generator` | Generator | `physik-klasse-9:ph-k9-lb2-generator` | Aufbau/Wirkungsweise. | RS §3.4 S. 20 / HS §3.5 S. 27; Kommunizieren: Aufbau von Generator beschreiben |
| `sks-ph-rs-k9-eenergie-transformator` | Transformator und Hochspannung | `physik-klasse-9:ph-k9-lb2-transformator` | Windungszahlen aus Spannungsverhältnis. | RS §3.4 S. 20 / HS §3.5 S. 27; Fachwissen: Windungszahlen aus Spannungsverhältnis; Hochspannung für Transport |
| `sks-ph-rs-k9-eenergie-netz` | Energieverteilung | `physik-klasse-9:ph-k9-lb2-netz` | Transport elektrischer Energie. | RS §3.4 S. 20 / HS §3.5 S. 27; Fachwissen: Notwendigkeit hoher Spannungen für den Transport |
| `sks-ph-rs-k9-eenergie-wirkungsgrad` | Wirkungsgrad von Kraftwerken | `physik-klasse-9:ph-k9-lb2-wirkungsgrad` | Energieflussdiagramme, Wirkungsgrade bestimmen. | RS §3.4 S. 20 / HS §3.5 S. 27; Kommunizieren: Energieflussdiagramme in Kraftwerken erläutern, Wirkungsgrade bestimmen |
| `sks-ph-rs-k9-eenergie-erneuerbar` | Erneuerbare Energien, Wind und Sonne | `physik-klasse-9:ph-k9-lb2-erneuerbar`<br>`physik-klasse-9:ph-k9-lbw-wind-sonne` | Windkraftwerk als exemplarisches Kraftwerk; Nachhaltigkeit bewerten. | RS §3.4 S. 20 / HS §3.5 S. 27; Bewerten: alternative Lösungen zur Energiebereitstellung (Nachhaltigkeit) |
| `sks-ph-rs-k9-eenergie-halbleiter` | Halbleiter und pn-Übergang | `physik-klasse-9:ph-k9-lb1-halbleiter`<br>`physik-klasse-9:ph-k9-lb1-elektronik` | Nur RS. Dotierung, Grenzschicht. | RS §3.4 S. 20 / HS §3.5 S. 27; RS Fachwissen: reine und dotierte Halbleiter; Grenzschicht beim p-n-Übergang |
| `sks-ph-rs-k9-eenergie-halbleiterdiode` | Halbleiterdiode und LED | `physik-klasse-9:ph-k9-lb1-diode`<br>`physik-klasse-9:ph-k9-lb1-led` | Nur RS. | RS §3.4 S. 20 / HS §3.5 S. 27; RS Wissensbestände: Fotovoltaik (Halbleiter, Dotierung, Halbleiterdiode) |
| `sks-ph-rs-k9-eenergie-solarzelle` | Solarzelle und Solarmodul | `physik-klasse-9:ph-k9-lbw-solar` | Nur RS. | RS §3.4 S. 20 / HS §3.5 S. 27; RS Fachwissen: Freisetzung zusätzlicher Ladungsträger durch Lichteinfall; Experiment Solarzelle |
| `sks-ph-rs-k9-eenergie-energiespeicher` | Energiespeicher | `physik-erg:ph-erg-elek-energiespeicher` (gesperrt bis Freigabe) | Kein Master. Nur RS. | RS §3.4 S. 20 / HS §3.5 S. 27; RS Wissensbestände: Energiespeicher |

### Klasse 10 · RS

**Bewegungen von Körpern untersuchen, beschreiben und vorhersagen** (`sks-ph-k10-bew`, Lehrplan RS §3.4 S. 19 / HS §3.5 S. 26; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k10-bew-gravitation` | Gravitationsgesetz | `physik-klasse-10:ph-k10-lb2-gravitation` + `physik-erg:ph-erg-mech-gravitationskraft-qualitativ` (gesperrt bis Freigabe, nicht eingemischt) | Quelle Gym K10 (Kosmos). Vorsicht HS: nur qualitativ, im HSA wird Gravitationskraft nur als beschleunigende Kraft genannt. | RS §3.4 S. 19 / HS §3.5 S. 26; Wissensbestände: Gravitationskraft (RS: beschleunigende Kräfte; HS: als beschleunigende Kraft) |
| `sks-ph-rs-k10-bew-newton` | Newton’sche Gesetze im Überblick und Wechselwirkungsgesetz | `physik-klasse-9:ph-k9-lb3-newton`<br>`physik-klasse-10:ph-k10-lb1n-newton` | Alle drei Gesetze; Wechselwirkung in ph-k10-lb1n-newton enthalten. | RS §3.4 S. 19 / HS §3.5 S. 26; Wissensbestände: Trägheitsgesetz, Newton’sches Grundgesetz, Wechselwirkungsgesetz |
| `sks-ph-rs-k10-bew-traegheit` | Trägheitsgesetz | `physik-klasse-10:ph-k10-lb1n-traegheit` | Ruhe/gleichförmige Bewegung bei Kräftegleichgewicht. | RS §3.4 S. 19 / HS §3.5 S. 26; Fachwissen: Ruhe oder gleichförmig geradlinige Bewegung auf Kräftegleichgewichte zurückführen |
| `sks-ph-rs-k10-bew-grundgesetz` | Newton’sches Grundgesetz F = m·a | `physik-klasse-10:ph-k10-lb1n-fma` + `physik-erg:ph-erg-mech-grundgesetz-beispiele` (gesperrt bis Freigabe, nicht eingemischt) | Vorsicht HS: nur an Beispielen erläutern, einfache Rechnungen. | RS §3.4 S. 19 / HS §3.5 S. 26; Fachwissen: aus Bewegungsänderung auf Kraft schließen; Newton’sche Gesetze |
| `sks-ph-rs-k10-bew-reibung` | Bewegungen unter Reibungskräften | `physik-klasse-7:ph-k7-lb1-reibung` | Experiment „Untersuchung von Reibungskräften“. | RS §3.4 S. 19 / HS §3.5 S. 26; Erkenntnisse gewinnen: Untersuchung von Reibungskräften |
| `sks-ph-rs-k10-bew-strassenverkehr` | Bremsen und Sicherheit im Straßenverkehr | `physik-klasse-10:ph-k10-lb1n-verkehr` | Verhaltensregeln im Straßenverkehr begründen. | RS §3.4 S. 19 / HS §3.5 S. 26; Bewerten: Verhaltensregeln und Verordnungen im Straßenverkehr |
| `sks-ph-rs-k10-bew-weltbild` | Galilei, Newton und das physikalische Weltbild | `physik-klasse-10:ph-k10-lb2-weltbild` | Auswirkungen auf das Weltbild. | RS §3.4 S. 19 / HS §3.5 S. 26; Bewerten: Auswirkungen der Erkenntnisse von Galilei und Newton auf das Weltbild |
| `sks-ph-rs-k10-bew-radialkraft` | Radialkraft und Kreisbewegung | `physik-klasse-9:ph-k9-lbw-kurven`<br>`physik-klasse-9:ph-k9-lbw-zentrifugal` | Nur RS. | RS §3.4 S. 19 / HS §3.5 S. 26; RS Wissensbestände: beschleunigende Kräfte: Radialkraft |
| `sks-ph-rs-k10-bew-reibungsarbeit` | Reibungsarbeit und Energieentwertung | `physik-erg:ph-erg-energie-reibungsarbeit-energiebilanz` (gesperrt bis Freigabe) | Gym-Master nur in Jgst. 11 (tabu). Nur RS. | RS §3.4 S. 19 / HS §3.5 S. 26; RS Fachwissen: Reibungsarbeit als Entwertung kinetischer Energie |
| `sks-ph-rs-k10-bew-energie-voraussage` | Bewegungsabläufe mit dem Energieerhaltungssatz voraussagen | `physik-erg:ph-erg-energie-energie-voraussage` (gesperrt bis Freigabe) | Kein Master (Gym Jgst. 11 tabu). Nur RS. | RS §3.4 S. 19 / HS §3.5 S. 26; RS Erkenntnisse gewinnen: mithilfe des Energieerhaltungssatzes Bewegungsabläufe voraussagen |
| `sks-ph-rs-k10-bew-chaos` | Ordnung und Chaos bei Bewegungen | `physik-erg:ph-erg-mech-ordnung-chaos` (gesperrt bis Freigabe) | Gym-Master nur in Jgst. 12 LK (tabu). Nur RS. | RS §3.4 S. 19 / HS §3.5 S. 26; RS Wissensbestände: Ordnung und Chaos bei Bewegungen |

**Wirkungen von Strahlung untersuchen und bewerten** (`sks-ph-k10-strahlung`, Lehrplan RS §3.4 S. 21 / HS §3.5 S. 28; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k10-strahlung-atommodell` | Modell Atom | `physik-erg:ph-erg-strahl-atommodell` (gesperrt bis Freigabe) | Gym-Master zu Atommodellen nur in Jgst. 12 (tabu). | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Modell: Atom |
| `sks-ph-rs-k10-strahlung-em-spektrum` | Elektromagnetisches Spektrum | `physik-klasse-10:ph-k10-lb3-em-spektrum`<br>`physik-klasse-10:ph-k10-lb4-spektrum` + `physik-erg:ph-erg-optik-em-spektrum-einordnen` (gesperrt bis Freigabe, nicht eingemischt) | Strahlungsarten einordnen. Vorsicht HS: qualitativ. | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: elektromagnetisches Spektrum |
| `sks-ph-rs-k10-strahlung-hertz-wellen` | Hertz’sche Wellen (Mikrowellen, Mobilfunk, WLAN) | `physik-klasse-10:ph-k10-lb4-hertz`<br>`physik-klasse-10:ph-k10-lb4-em` + `physik-erg:ph-erg-elek-hertzsche-wellen-einfach` (gesperrt bis Freigabe, nicht eingemischt) | Vorsicht HS: Niveau K10, qualitativ. | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Hertz’sche Wellen (auch Mikrowellen, Mobilfunk, WLAN) |
| `sks-ph-rs-k10-strahlung-informationsuebertragung` | Informationsübertragung mit Strahlung | `physik-klasse-10:ph-k10-lb4-radio`<br>`physik-klasse-10:ph-k10-lb4-antennen` | HS: „mit Strahlung werden auch Informationen übertragen“. | RS §3.4 S. 21 / HS §3.5 S. 28; HS Fachwissen: Informationen mit Strahlung übertragen; Wissensbestände: technische Anwendungen |
| `sks-ph-rs-k10-strahlung-radioaktivitaet` | Natürliche Radioaktivität | `physik-klasse-9:ph-k9-lbw-radioaktivitaet` + `physik-erg:ph-erg-strahl-natuerliche-radioaktivitaet` (gesperrt bis Freigabe, nicht eingemischt) | Eigenschaften radioaktiver Stoffe. | RS §3.4 S. 21 / HS §3.5 S. 28; Fachwissen: radioaktive Stoffe und ihre typischen Eigenschaften benennen |
| `sks-ph-rs-k10-strahlung-strahlungsarten` | Alpha-, Beta-, Gamma-Strahlung | `physik-klasse-9:ph-k9-lbw-strahlung` | Arten, Durchdringungsvermögen. | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Kernzerfall: Arten; Durchdringungsvermögen |
| `sks-ph-rs-k10-strahlung-kernzerfall` | Kernzerfall und Halbwertszeit | `physik-klasse-9:ph-k9-lb2-kernenergie` | Gym K9 LB2 enthält laut Quellcode-Kommentar Kernspaltung, Radioaktivität und Halbwertszeit; Gym-12-Zerfallstopics tabu. | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Kernzerfall: Halbwertzeit, Arten |
| `sks-ph-rs-k10-strahlung-zerfallsgleichung` | Zerfallsgleichungen aufstellen | `physik-erg:ph-erg-strahl-zerfallsgleichungen` (gesperrt bis Freigabe) | Kein Master (Gym 12 tabu). Nur RS. | RS §3.4 S. 21 / HS §3.5 S. 28; RS Fachwissen: Kernzerfälle beschreiben und Zerfallsgleichungen aufstellen |
| `sks-ph-rs-k10-strahlung-wirkungen-risiken` | Wirkungen von Strahlung: Ionisation, thermische Wirkung, Risiken | `physik-erg:ph-erg-strahl-strahlenwirkung-risiken` (gesperrt bis Freigabe) | Gym-Master Strahlung in Medizin nur Jgst. 12 (tabu). | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Wirkungen der Strahlung: Ionisationsvermögen, thermische Wirkung; Bewerten: Risiken und Sicherheitsmaßnahmen |

**Eigenschaften der Schallausbreitung nutzen** (`sks-ph-k10-schall`, Lehrplan RS §3.4, S. 22; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k10-schall-kenngroessen` | Kenngrößen von Schwingungen: Amplitude, Periode, Frequenz | `physik-klasse-10:ph-k10-lb1-amplitude`<br>`physik-klasse-10:ph-k10-lb1-frequenz` | Kenngrößen aus Diagrammen. | RS §3.4, S. 22; Fachwissen: Schwingungen und Wellen mit Kenngrößen beschreiben |
| `sks-ph-rs-k10-schall-schwingungen` | Entstehen mechanischer Schwingungen (Pendel, Feder) | `physik-klasse-10:ph-k10-lb1-schwingung`<br>`physik-klasse-10:ph-k10-lb1-pendel`<br>`physik-klasse-10:ph-k10-lb1-feder` | Entstehen von Schwingungen. | RS §3.4, S. 22; Fachwissen: Entstehen mechanischer Schwingungen erläutern |
| `sks-ph-rs-k10-schall-wellen` | Wellen und Wellengeschwindigkeit | `physik-klasse-10:ph-k10-lb1-welle` | Wellenkenngrößen. | RS §3.4, S. 22; Wissensbestände: Merkmale von Schwingungen und Wellen |
| `sks-ph-rs-k10-schall-resonanz` | Erzwungene Schwingung und Resonanz | `physik-erg:ph-erg-schall-resonanz-erzwungene-schwingung` (gesperrt bis Freigabe) | Gym-Master nur LK 12 (tabu). | RS §3.4, S. 22; Wissensbestände: erzwungene Schwingung und Resonanz |
| `sks-ph-rs-k10-schall-schallentstehung` | Schallerzeugung und Schallquellen | `physik-erg:ph-erg-schall-schallerzeugung-schallquellen` (gesperrt bis Freigabe) | Gym-Master Akustik nur Jgst. 12 (tabu). | RS §3.4, S. 22; Wissensbestände: Schallerzeugung; Kommunizieren: Aufbau ausgewählter Schallquellen |
| `sks-ph-rs-k10-schall-schallausbreitung` | Schallausbreitung (Reflexion, Beugung, Interferenz, Absorption) | `physik-erg:ph-erg-schall-schallausbreitung` (gesperrt bis Freigabe) | Kein Master. | RS §3.4, S. 22; Wissensbestände: Ausbreitungseigenschaften |
| `sks-ph-rs-k10-schall-schallgeschwindigkeit` | Schallgeschwindigkeit | `physik-erg:ph-erg-schall-schallgeschwindigkeit` (gesperrt bis Freigabe) | Gym-Master nur Jgst. 12 (tabu). | RS §3.4, S. 22; Wissensbestände: Schallgeschwindigkeit |
| `sks-ph-rs-k10-schall-laerm` | Hörbereiche, Lautstärke, Lärm und Lärmschutz | `physik-erg:ph-erg-schall-hoerbereiche-laerm` (gesperrt bis Freigabe) | Kein Master. | RS §3.4, S. 22; Wissensbestände: Hörbereiche, Lärm, Lärmschutz |

**Optische Phänomene beschreiben und mit verschiedenen Modellen erklären** (`sks-ph-k10-optik`, Lehrplan RS §3.4, S. 23; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k10-optik-lichtentstehung` | Lichtentstehung, kontinuierliches Spektrum und Linienspektrum | `physik-erg:ph-erg-optik-spektrum-lichtentstehung` (gesperrt bis Freigabe) | Gym-Master Linienspektren nur Jgst. 12 (tabu). | RS §3.4, S. 23; Wissensbestände: Lichtentstehung; kontinuierliches Spektrum, Linienspektrum |
| `sks-ph-rs-k10-optik-strahl-welle` | Licht als Strahl und als Welle | `physik-klasse-10:ph-k10-lb3-strahl`<br>`physik-klasse-10:ph-k10-lb3-licht` | Modelle für das Licht. | RS §3.4, S. 23; Fachwissen: Eigenschaften von Licht durch geeignete Modelle erklären |
| `sks-ph-rs-k10-optik-brechungsgesetz` | Brechungsgesetz | `physik-klasse-10:ph-k10-lb3-brechung` | Experiment im Lehrplan. | RS §3.4, S. 23; Fachwissen: Brechungsgesetz anwenden |
| `sks-ph-rs-k10-optik-totalreflexion` | Totalreflexion und Lichtleitkabel | `physik-klasse-10:ph-k10-lb3-totalreflexion` | Anwendung der Brechung. | RS §3.4, S. 23; Wissensbestände: Brechung (Anwendungen) |
| `sks-ph-rs-k10-optik-interferenz-beugung` | Interferenz und Beugung | `physik-klasse-10:ph-k10-lb3-interferenz`<br>`physik-klasse-10:ph-k10-lb3-beugung` | Wellenmodell des Lichts. | RS §3.4, S. 23; Wissensbestände: Beugung, Interferenz, Wellenmodell |
| `sks-ph-rs-k10-optik-wellenlaenge` | Wellenlänge, Frequenz und c = λ·f | `physik-klasse-10:ph-k10-lb3-cf` | Wellenmodell. | RS §3.4, S. 23; Wissensbestände: Wellenmodell des Lichts |
| `sks-ph-rs-k10-optik-lichtgeschwindigkeit` | Lichtgeschwindigkeit | `physik-klasse-6:ph-k6-lb2-lichtgeschwindigkeit`<br>`physik-klasse-10:ph-k10-lb2-lichtjahr` | Quelle Gym K6/K10 (Lichtjahr). | RS §3.4, S. 23; Wissensbestände: Lichtgeschwindigkeit |
| `sks-ph-rs-k10-optik-dispersion` | Dispersion und Spektrum | `physik-klasse-10:ph-k10-lb3-dispersion`<br>`physik-klasse-6:ph-k6-lbw-spektrum` | Dispersion. | RS §3.4, S. 23; Wissensbestände: Dispersion |
| `sks-ph-rs-k10-optik-farben` | Körperfarben und Farbmischung | `physik-klasse-6:ph-k6-lbw-farben`<br>`physik-klasse-6:ph-k6-lbw-filter` | Quelle Gym K6 Wahlbereich; additive/subtraktive Mischung teils ergänzungsbedürftig. | RS §3.4, S. 23; Wissensbestände: Körperfarben; additive und subtraktive Farbmischung |
| `sks-ph-rs-k10-optik-polarisation` | Polarisation | `physik-erg:ph-erg-optik-polarisation-einfach` (gesperrt bis Freigabe) | Kein Master. | RS §3.4, S. 23; Wissensbestände: Polarisation |
| `sks-ph-rs-k10-optik-naturphaenomene` | Natürliche optische Phänomene (z. B. Regenbogen) | `physik-erg:ph-erg-optik-regenbogen-naturphaenomene` (gesperrt bis Freigabe) | Gym-Master Regenbogen nur Jgst. 12 (tabu). | RS §3.4, S. 23; Wissensbestände: natürliche optische Phänomene |

**Experimente planen, durchführen und auswerten** (`sks-ph-k10-exp`, Lehrplan RS §3.4, S. 24; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k10-exp-planung` | Experimente planen | `physik-klasse-10:ph-k10-lb5-planung`<br>`physik-klasse-9:ph-k9-lb4-planung` | Experimentelle Methode. | RS §3.4, S. 24; Erkenntnisse gewinnen: Experimente zu gegebenen Problemstellungen planen |
| `sks-ph-rs-k10-exp-hypothese-variablen` | Fragestellung, Hypothese und Variablen | `physik-klasse-8:ph-k8-lb4-frage`<br>`physik-klasse-8:ph-k8-lb4-variablen` | Verallgemeinerung/Gesetz. | RS §3.4, S. 24; Wissensbestände: experimentelle Methode, Verallgemeinerung, Gesetz |
| `sks-ph-rs-k10-exp-durchfuehrung` | Durchführen und Messen | `physik-klasse-10:ph-k10-lb5-praktikum`<br>`physik-klasse-10:ph-k10-lb5-messung`<br>`physik-klasse-9:ph-k9-lb4-praktikum`<br>`physik-klasse-8:ph-k8-lb4-experiment` | Größen bestimmen, Zusammenhänge bestimmen. | RS §3.4, S. 24; Erkenntnisse gewinnen: Bestimmung einer physikalischen Größe / eines Zusammenhangs |
| `sks-ph-rs-k10-exp-protokoll` | Protokollieren | `physik-klasse-9:ph-k9-lb4-protokoll` | Ergebnisse in Texten, Tabellen, Skizzen. | RS §3.4, S. 24; Kommunizieren: Ergebnisse von Experimenten in Texten, Tabellen und Skizzen darstellen |
| `sks-ph-rs-k10-exp-auswertung` | Auswertung und Diagramme | `physik-klasse-10:ph-k10-lb5-auswertung`<br>`physik-klasse-9:ph-k9-lb4-auswertung`<br>`physik-klasse-9:ph-k9-lb4-diagramm` | Zusammenhänge aus Messwerten ableiten. | RS §3.4, S. 24; Erkenntnisse gewinnen: aus Messwerten einfache mathematische Zusammenhänge ableiten |
| `sks-ph-rs-k10-exp-messabweichungen` | Zufällige und systematische Messabweichungen | `physik-klasse-10:ph-k10-lb5-fehler` | Einfluss auf das Ergebnis beschreiben. | RS §3.4, S. 24; Wissensbestände: zufällige und systematische Messabweichungen |

**Experimente mit digitalen Werkzeugen planen, durchführen und auswerten** (`sks-ph-k10-digital`, Lehrplan RS §3.4, S. 25; Zeitrichtwert: keiner im Lehrplan)

| Pack-Thema-ID | Titel | Master-Quellen | Begründung | Lehrplan-Quelle |
|---|---|---|---|---|
| `sks-ph-rs-k10-digital-signal-eva` | Signalaufnahme, -übertragung und -ausgabe (EVA-Prinzip) | `physik-klasse-10:ph-k10-lbw-digital`<br>`physik-klasse-10:ph-k10-lbw-medien`<br>`physik-klasse-9:ph-k9-lb1-digital` | Signalwandlung. | RS §3.4, S. 25; Wissensbestände: Signalaufnahme/-übertragung/-ausgabe (EVA-Prinzip) |
| `sks-ph-rs-k10-digital-sensoren` | Sensoren und elektrisches Messen nichtelektrischer Größen | `physik-klasse-8:ph-k8-lbw-sensor`<br>`physik-klasse-8:ph-k8-lbw-messen` | Sensoren als Wandler. | RS §3.4, S. 25; Wissensbestände: Aufbau und Funktionsweise ausgewählter Sensoren |
| `sks-ph-rs-k10-digital-thermistor` | Thermistor (NTC/PTC) | `physik-klasse-8:ph-k8-lb3-ntc-ptc` | Sensor Thermistor. | RS §3.4, S. 25; Wissensbestände: Sensoren, z. B. Thermistor |
| `sks-ph-rs-k10-digital-signalausgabe` | Signalausgabe: Bild und Pixel | `physik-klasse-10:ph-k10-lbw-fernsehen`<br>`physik-klasse-10:ph-k10-lbw-pixel` | Bildausgabe als Signalausgabe. | RS §3.4, S. 25; Fachwissen: Signalwandlung in Geräten (Unterhaltungstechnik) |
| `sks-ph-rs-k10-digital-kalibrierung` | Kalibrierung von Messgeräten und Sensoren | `physik-erg:ph-erg-wahl-kalibrierung-sensoren` (gesperrt bis Freigabe) | Gym-Master nur LK 11 (tabu). | RS §3.4, S. 25; Wissensbestände: Kalibrierung von Messgeräten/Sensoren |
| `sks-ph-rs-k10-digital-videoanalyse` | Messwerterfassung und Videoanalyse | `physik-erg:ph-erg-wahl-messwerterfassung-videoanalyse` (gesperrt bis Freigabe) | Gym-Master nur Jgst. 11 (tabu). | RS §3.4, S. 25; Erkenntnisse gewinnen: Messwerterfassung und Auswertung mit digitalen Werkzeugen, z. B. Videoanalyse |

### Abdeckung RS

Topics: 141; mit Quelle: 111; Platzhalter: 30; genutzte Master-Topics: 182 von 193 (Klasse 6–10).

## 5. Nicht genutzte Master-Topics (Klasse 6–10)

### HS

58 ungenutzt. Hinweis in Klammern: Passung zum Lehrplan.

- `physik-klasse-6:ph-k6-lb1-lichtverschmutzung` – Lichtverschmutzung und intelligentes Licht (nicht im Lehrplan)
- `physik-klasse-6:ph-k6-lb2-lichtgeschwindigkeit` – Lichtgeschwindigkeit und astronomische Entfernungen
- `physik-klasse-6:ph-k6-lb3-kelvin` – Celsius und Kelvin (Lehrplan nennt nur Celsiusskala)
- `physik-klasse-6:ph-k6-lb4-und-oder` – UND- und ODER-Schaltung (nicht im Lehrplan)
- `physik-klasse-6:ph-k6-lbw-lochkamera` – Lochkamera (passt zu Kl. 6 Bildentstehung, im Lehrplan nicht genannt)
- `physik-klasse-6:ph-k6-lbw-farben` – Farben
- `physik-klasse-6:ph-k6-lbw-filter` – Farbfilter
- `physik-klasse-6:ph-k6-lbw-spektrum` – Spektrum und Prisma
- `physik-klasse-8:ph-k8-lb3-ntc-ptc` – NTC und PTC
- `physik-klasse-8:ph-k8-lb4-frage` – Forschungsfrage und Hypothese (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-8:ph-k8-lb4-experiment` – Selbstständiges Experimentieren
- `physik-klasse-8:ph-k8-lb4-variablen` – Unabhängige und abhängige Variable (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-8:ph-k8-lbw-messen` – Elektrisches Messen nichtelektrischer Größen
- `physik-klasse-8:ph-k8-lbw-sensor` – Sensoren
- `physik-klasse-9:ph-k9-lb1-diode` – Diode (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lb1-elektronik` – Grundlagen der Elektronik (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lb1-transistor` – Transistor (Einblick) (nicht im Lehrplan (nur Halbleiterdiode))
- `physik-klasse-9:ph-k9-lb1-led` – LED (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lb1-digital` – Digitale Grundschaltungen (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lb1-halbleiter` – Halbleiter: Dotierung und pn-Übergang (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lb4-planung` – Versuch planen (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lb4-praktikum` – Physikalisches Praktikum (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lb4-protokoll` – Protokollieren
- `physik-klasse-9:ph-k9-lb4-auswertung` – Auswertung und Fehler (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lb4-diagramm` – Diagramm aus Messwerten (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lbw-solar` – Solarzelle und Windrad (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lbw-kurven` – Bewegungen auf gekrümmten Bahnen (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-9:ph-k9-lbw-zentrifugal` – Zentripetalkraft (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb1-amplitude` – Amplitude und Periodendauer (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb1-schwingung` – Mechanische Schwingungen und Wellen (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb1-frequenz` – Frequenz f = 1/T (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb1-pendel` – Fadenpendel (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb1-feder` – Federschwinger (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb1-welle` – Wellengeschwindigkeit (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb2-sonnensystem` – Sonnensystem (Astronomie nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb2-kosmos` – Kosmos, Erde und Mensch (Astronomie nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb2-jahreszeiten` – Jahreszeiten (Astronomie nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb2-lichtjahr` – Entfernungen und Lichtjahr
- `physik-klasse-10:ph-k10-lb2-beobachtung` – Astronomische Beobachtung (Astronomie nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb2-kepler` – Kepler’sche Gesetze (nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb2-hrd` – Hertzsprung-Russell-Diagramm (nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb3-strahl` – Licht als Strahl (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb3-licht` – Licht als Strahl und Welle (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb3-brechung` – Brechung (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb3-totalreflexion` – Totalreflexion und Lichtleitkabel (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb3-interferenz` – Interferenz (Einblick) (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb3-beugung` – Beugung am Spalt und Gitter (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb3-dispersion` – Dispersion und Spektrum (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb3-cf` – c = λ·f (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb5-planung` – Versuch planen (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb5-praktikum` – Physikalisches Praktikum (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb5-messung` – Messen und protokollieren (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb5-auswertung` – Auswertung (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lb5-fehler` – Fehlerabschätzung (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lbw-medien` – Kommunikation mit elektronischen Medien (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lbw-digital` – Analog und digital (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lbw-fernsehen` – Fernsehbildtechnik (RS-Inhalt (HSA hat dieses KSP nicht))
- `physik-klasse-10:ph-k10-lbw-pixel` – Bildpunkte und Auflösung (RS-Inhalt (HSA hat dieses KSP nicht))

### RS

11 ungenutzt. Hinweis in Klammern: Passung zum Lehrplan.

- `physik-klasse-6:ph-k6-lb1-lichtverschmutzung` – Lichtverschmutzung und intelligentes Licht (nicht im Lehrplan)
- `physik-klasse-6:ph-k6-lb3-kelvin` – Celsius und Kelvin (Lehrplan nennt nur Celsiusskala)
- `physik-klasse-6:ph-k6-lb4-und-oder` – UND- und ODER-Schaltung (nicht im Lehrplan)
- `physik-klasse-6:ph-k6-lbw-lochkamera` – Lochkamera (passt zu Kl. 6 Bildentstehung, im Lehrplan nicht genannt)
- `physik-klasse-9:ph-k9-lb1-transistor` – Transistor (Einblick) (nicht im Lehrplan (nur Halbleiterdiode))
- `physik-klasse-10:ph-k10-lb2-sonnensystem` – Sonnensystem (Astronomie nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb2-kosmos` – Kosmos, Erde und Mensch (Astronomie nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb2-jahreszeiten` – Jahreszeiten (Astronomie nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb2-beobachtung` – Astronomische Beobachtung (Astronomie nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb2-kepler` – Kepler’sche Gesetze (nicht im Sek-Lehrplan)
- `physik-klasse-10:ph-k10-lb2-hrd` – Hertzsprung-Russell-Diagramm (nicht im Sek-Lehrplan)

## 6. Fehlende Inhalte (Platzhalter)

Pack-Themen ohne Master (`sources: []`). Speist den Folgeplan für neue `__neu`-Themen. „HS/RS“ gibt an, in welchem Profil der Platzhalter existiert. JGS-11/12-Gym-Inhalte wurden bewusst nicht verwendet.

| Pack-Thema (HS-ID / RS-ID) | Titel | Lehrplan-Bezug | Profil | Ergänzungspool |
|---|---|---|---|---|
| `sks-ph-hs-k6-licht-hohlspiegel`<br>`sks-ph-rs-k6-licht-hohlspiegel` | Hohlspiegel | §3.2, S. 12; Wissensbestände: Hohlspiegel | HS+RS | `physik-erg:ph-erg-optik-hohlspiegel-reflektor` (gesperrt bis Freigabe) |
| `sks-ph-hs-k6-bew6-durchschnitt`<br>`sks-ph-rs-k6-bew6-durchschnitt` | Gleichförmige und ungleichförmige Bewegung, Durchschnittsgeschwindigkeit | §3.2, S. 13; Wissensbestände: gleichförmige und ungleichförmige Bewegung, Augenblicks- und Durchschnittsgeschwindigkeit | HS+RS | `physik-erg:ph-erg-mech-durchschnittsgeschwindigkeit` (gesperrt bis Freigabe) |
| `sks-ph-hs-k6-bew6-relativitaet`<br>`sks-ph-rs-k6-bew6-relativitaet` | Relativität von Bewegungen und Größenordnungen | §3.2, S. 13; Fachwissen: Beispiele für die Relativität von Bewegungen erläutern | HS+RS | `physik-erg:ph-erg-mech-relativitaet-bewegung` (gesperrt bis Freigabe) |
| `sks-ph-hs-k6-waerme6-waermequellen`<br>`sks-ph-rs-k6-waerme6-waermequellen` | Wärmequellen und ihre Nutzung | §3.2, S. 14; Fachwissen: Wärmequellen nennen, Beispiele für Nutzung | HS+RS | `physik-erg:ph-erg-waerme-waermequellen-nutzung` (gesperrt bis Freigabe) |
| `sks-ph-hs-k7-elektrik-elektromotor`<br>`sks-ph-rs-k7-elektrik-elektromotor` | Elektromotor (elektromotorisches Prinzip) | §3.3, S. 18; Wissensbestände: elektromotorisches Prinzip, Elektromotor | HS+RS | `physik-erg:ph-erg-elek-elektromotor-gleichstrom` (gesperrt bis Freigabe) |
| `sks-ph-hs-k8-energie-arbeit`<br>`sks-ph-rs-k8-energie-arbeit` | Mechanische Arbeit und Energie | §3.3, S. 16; Fachwissen: Zusammenhang zwischen Arbeit und Energie erläutern | HS+RS | `physik-erg:ph-erg-energie-arbeit-w-fs` (gesperrt bis Freigabe) |
| `sks-ph-hs-k8-energie-epot-ekin`<br>`sks-ph-rs-k8-energie-epot-ekin` | Potentielle und kinetische Energie | §3.3, S. 16; Fachwissen: potentielle Energie gehobener Körper berechnen; Zusammenhang Geschwindigkeit und kinetische Energie | HS+RS | `physik-erg:ph-erg-energie-epot-ekin` (gesperrt bis Freigabe) |
| `sks-ph-hs-k8-energie-energieerhaltung`<br>`sks-ph-rs-k8-energie-energieerhaltung` | Energieerhaltungssatz der Mechanik | §3.3, S. 16; Wissensbestände: Energieerhaltungssatz der Mechanik | HS+RS | `physik-erg:ph-erg-energie-energieerhaltung-prinzip` (gesperrt bis Freigabe) |
| `sks-ph-hs-k8-waerme78-wetter`<br>`sks-ph-rs-k8-waerme78-wetter` | Wetterphänomene (Nebel, Schnee, Hagel) | §3.3, S. 17; Fachwissen: Wetterphänomene physikalisch erklären | HS+RS | `physik-erg:ph-erg-waerme-wetter-nebel-schnee-hagel` (gesperrt bis Freigabe) |
| `sks-ph-hs-k8-waerme78-motor-perpetuum`<br>`sks-ph-rs-k8-waerme78-motor-perpetuum` | Otto-/Dieselmotor und Perpetuum mobile | §3.3, S. 17; Wissensbestände: Otto- oder Dieselmotor; Fachwissen: Unmöglichkeit eines Perpetuum mobile | HS+RS | `physik-erg:ph-erg-waerme-otto-diesel-viertakt`<br>`physik-erg:ph-erg-waerme-perpetuum-mobile` (gesperrt bis Freigabe) |
| `sks-ph-hs-k8-elektrik-leistung-arbeit`<br>`sks-ph-rs-k8-elektrik-leistung-arbeit` | Elektrische Leistung und Arbeit | §3.3, S. 18; Fachwissen: Leistung und Arbeit elektrischer Geräte berechnen | HS+RS | `physik-erg:ph-erg-elek-elektrische-leistung-und-arbeit` (gesperrt bis Freigabe) |
| `sks-ph-hs-k8-elektrik-spannungsquellen`<br>`sks-ph-rs-k8-elektrik-spannungsquellen` | Spannungsquellen (Leerlauf-/Klemmspannung) | §3.3, S. 18; Wissensbestände: Spannungsquellen | HS+RS | `physik-erg:ph-erg-elek-spannungsquellen-klemmspannung` (gesperrt bis Freigabe) |
| `sks-ph-hs-k9-bew-punktmasse`<br>`sks-ph-rs-k9-bew-punktmasse` | Modell Punktmasse und Bezugssystem | RS §3.4 S. 19 / HS §3.5 S. 26; Fachwissen: Modell Punktmasse; Wissensbestände: Modell Punktmasse, Bezugssystem | HS+RS | `physik-erg:ph-erg-mech-punktmasse-bezugssystem` (gesperrt bis Freigabe) |
| `sks-ph-hs-k9-strahlung-atommodell`<br>`sks-ph-rs-k10-strahlung-atommodell` | Modell Atom | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Modell: Atom | HS+RS | `physik-erg:ph-erg-strahl-atommodell` (gesperrt bis Freigabe) |
| `sks-ph-hs-k9-strahlung-wirkungen-risiken`<br>`sks-ph-rs-k10-strahlung-wirkungen-risiken` | Wirkungen von Strahlung: Ionisation, thermische Wirkung, Risiken | RS §3.4 S. 21 / HS §3.5 S. 28; Wissensbestände: Wirkungen der Strahlung: Ionisationsvermögen, thermische Wirkung; Bewerten: Risiken und Sicherheitsmaßnahmen | HS+RS | `physik-erg:ph-erg-strahl-strahlenwirkung-risiken` (gesperrt bis Freigabe) |
| `sks-ph-rs-k9-eenergie-energiespeicher` | Energiespeicher | RS §3.4 S. 20 / HS §3.5 S. 27; RS Wissensbestände: Energiespeicher | RS | `physik-erg:ph-erg-elek-energiespeicher` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-bew-reibungsarbeit` | Reibungsarbeit und Energieentwertung | RS §3.4 S. 19 / HS §3.5 S. 26; RS Fachwissen: Reibungsarbeit als Entwertung kinetischer Energie | RS | `physik-erg:ph-erg-energie-reibungsarbeit-energiebilanz` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-bew-energie-voraussage` | Bewegungsabläufe mit dem Energieerhaltungssatz voraussagen | RS §3.4 S. 19 / HS §3.5 S. 26; RS Erkenntnisse gewinnen: mithilfe des Energieerhaltungssatzes Bewegungsabläufe voraussagen | RS | `physik-erg:ph-erg-energie-energie-voraussage` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-bew-chaos` | Ordnung und Chaos bei Bewegungen | RS §3.4 S. 19 / HS §3.5 S. 26; RS Wissensbestände: Ordnung und Chaos bei Bewegungen | RS | `physik-erg:ph-erg-mech-ordnung-chaos` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-strahlung-zerfallsgleichung` | Zerfallsgleichungen aufstellen | RS §3.4 S. 21 / HS §3.5 S. 28; RS Fachwissen: Kernzerfälle beschreiben und Zerfallsgleichungen aufstellen | RS | `physik-erg:ph-erg-strahl-zerfallsgleichungen` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-schall-resonanz` | Erzwungene Schwingung und Resonanz | RS §3.4, S. 22; Wissensbestände: erzwungene Schwingung und Resonanz | RS | `physik-erg:ph-erg-schall-resonanz-erzwungene-schwingung` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-schall-schallentstehung` | Schallerzeugung und Schallquellen | RS §3.4, S. 22; Wissensbestände: Schallerzeugung; Kommunizieren: Aufbau ausgewählter Schallquellen | RS | `physik-erg:ph-erg-schall-schallerzeugung-schallquellen` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-schall-schallausbreitung` | Schallausbreitung (Reflexion, Beugung, Interferenz, Absorption) | RS §3.4, S. 22; Wissensbestände: Ausbreitungseigenschaften | RS | `physik-erg:ph-erg-schall-schallausbreitung` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-schall-schallgeschwindigkeit` | Schallgeschwindigkeit | RS §3.4, S. 22; Wissensbestände: Schallgeschwindigkeit | RS | `physik-erg:ph-erg-schall-schallgeschwindigkeit` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-schall-laerm` | Hörbereiche, Lautstärke, Lärm und Lärmschutz | RS §3.4, S. 22; Wissensbestände: Hörbereiche, Lärm, Lärmschutz | RS | `physik-erg:ph-erg-schall-hoerbereiche-laerm` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-optik-lichtentstehung` | Lichtentstehung, kontinuierliches Spektrum und Linienspektrum | RS §3.4, S. 23; Wissensbestände: Lichtentstehung; kontinuierliches Spektrum, Linienspektrum | RS | `physik-erg:ph-erg-optik-spektrum-lichtentstehung` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-optik-polarisation` | Polarisation | RS §3.4, S. 23; Wissensbestände: Polarisation | RS | `physik-erg:ph-erg-optik-polarisation-einfach` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-optik-naturphaenomene` | Natürliche optische Phänomene (z. B. Regenbogen) | RS §3.4, S. 23; Wissensbestände: natürliche optische Phänomene | RS | `physik-erg:ph-erg-optik-regenbogen-naturphaenomene` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-digital-kalibrierung` | Kalibrierung von Messgeräten und Sensoren | RS §3.4, S. 25; Wissensbestände: Kalibrierung von Messgeräten/Sensoren | RS | `physik-erg:ph-erg-wahl-kalibrierung-sensoren` (gesperrt bis Freigabe) |
| `sks-ph-rs-k10-digital-videoanalyse` | Messwerterfassung und Videoanalyse | RS §3.4, S. 25; Erkenntnisse gewinnen: Messwerterfassung und Auswertung mit digitalen Werkzeugen, z. B. Videoanalyse | RS | `physik-erg:ph-erg-wahl-messwerterfassung-videoanalyse` (gesperrt bis Freigabe) |

## 7. JSON HS

### Outline

```json
{
 "pack": "sekundarschule-sachsen-anhalt-physik-hs",
 "grades": [
  {
   "id": "k6",
   "areas": [
    {
     "id": "sks-ph-k6-licht",
     "title": "Schatten und Bilder untersuchen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k6-licht-lichtquellen",
       "title": "Lichtquellen und beleuchtete Körper",
       "keywords": [
        "Lichtquelle",
        "beleuchtet"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-lichtdurchlaessigkeit",
       "title": "Lichtdurchlässigkeit von Stoffen",
       "keywords": [
        "Lichtdurchlässig",
        "Transparent"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-lichtausbreitung",
       "title": "Lichtausbreitung und Lichtstrahl",
       "keywords": [
        "Licht",
        "Strahl"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-schatten",
       "title": "Schatten und Halbschatten",
       "keywords": [
        "Schatten",
        "Halbschatten"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-finsternisse",
       "title": "Sonnen- und Mondfinsternisse",
       "keywords": [
        "Finsternis",
        "Mond",
        "Sonne"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-reflexion",
       "title": "Reflexion und ebener Spiegel",
       "keywords": [
        "Reflexion",
        "Spiegel",
        "Reflexionsgesetz"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-hohlspiegel",
       "title": "Hohlspiegel",
       "keywords": [
        "Hohlspiegel"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-brechung",
       "title": "Brechung und Brechungsgesetz",
       "keywords": [
        "Brechung",
        "Brechungsgesetz"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-sammellinse",
       "title": "Sammellinse, Brennpunkt und Brennweite",
       "keywords": [
        "Sammellinse",
        "Brennweite",
        "Brennpunkt"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-bildkonstruktion",
       "title": "Lage und Größe von Bildern zeichnerisch ermitteln",
       "keywords": [
        "Bild",
        "Konstruktion",
        "Sammellinse"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-optische-geraete",
       "title": "Einfache optische Geräte (Lupe, Brille, Fotoapparat)",
       "keywords": [
        "Lupe",
        "Brille",
        "Fotoapparat"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-fernrohr",
       "title": "Fernrohr und Mikroskop",
       "keywords": [
        "Fernrohr",
        "Mikroskop"
       ]
      },
      {
       "id": "sks-ph-hs-k6-licht-auge",
       "title": "Auge und Sehvorgang",
       "keywords": [
        "Auge",
        "Sehen",
        "Bildentstehung"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k6-bew6",
     "title": "Bewegungen von Körpern beschreiben und messen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k6-bew6-bewegungsarten",
       "title": "Bewegung, Ruhe und Bahnformen",
       "keywords": [
        "Bewegung",
        "Bahnform",
        "Kreisbewegung"
       ]
      },
      {
       "id": "sks-ph-hs-k6-bew6-geschwindigkeit",
       "title": "Geschwindigkeit berechnen",
       "keywords": [
        "Geschwindigkeit",
        "Weg",
        "Zeit"
       ]
      },
      {
       "id": "sks-ph-hs-k6-bew6-weg-zeit",
       "title": "Weg-Zeit-Diagramme",
       "keywords": [
        "Diagramm",
        "Weg",
        "Zeit"
       ]
      },
      {
       "id": "sks-ph-hs-k6-bew6-durchschnitt",
       "title": "Gleichförmige und ungleichförmige Bewegung, Durchschnittsgeschwindigkeit",
       "keywords": [
        "Durchschnittsgeschwindigkeit",
        "ungleichförmig"
       ]
      },
      {
       "id": "sks-ph-hs-k6-bew6-relativitaet",
       "title": "Relativität von Bewegungen und Größenordnungen",
       "keywords": [
        "Relativität",
        "Größenordnung"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k6-waerme6",
     "title": "Wärmeübergänge ermitteln und beeinflussen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k6-waerme6-temperatur",
       "title": "Temperatur und Celsiusskala",
       "keywords": [
        "Temperatur",
        "Thermometer",
        "Celsius"
       ]
      },
      {
       "id": "sks-ph-hs-k6-waerme6-messreihe",
       "title": "Temperaturänderungen messen und darstellen",
       "keywords": [
        "Messreihe",
        "Diagramm"
       ]
      },
      {
       "id": "sks-ph-hs-k6-waerme6-waermeuebertragung",
       "title": "Wärmeleitung, Wärmeströmung, Wärmestrahlung",
       "keywords": [
        "Wärmeleitung",
        "Wärmeströmung",
        "Wärmestrahlung"
       ]
      },
      {
       "id": "sks-ph-hs-k6-waerme6-waermedaemmung",
       "title": "Wärmedämmung",
       "keywords": [
        "Wärmedämmung",
        "Dämmstoff"
       ]
      },
      {
       "id": "sks-ph-hs-k6-waerme6-waermequellen",
       "title": "Wärmequellen und ihre Nutzung",
       "keywords": [
        "Wärmequelle"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "k7",
   "areas": [
    {
     "id": "sks-ph-k7-kraefte",
     "title": "Kräfte und ihre Wirkungen beobachten und vorhersagen (Teil 1)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k7-kraefte-masse-volumen",
       "title": "Masse und Volumen",
       "keywords": [
        "Masse",
        "Volumen"
       ]
      },
      {
       "id": "sks-ph-hs-k7-kraefte-dichte",
       "title": "Dichte",
       "keywords": [
        "Dichte"
       ]
      },
      {
       "id": "sks-ph-hs-k7-kraefte-kraft",
       "title": "Kraft und ihre Wirkungen",
       "keywords": [
        "Kraft",
        "Newton"
       ]
      },
      {
       "id": "sks-ph-hs-k7-kraefte-verformung-feder",
       "title": "Elastische Verformung und Federkraft",
       "keywords": [
        "Feder",
        "Hooke",
        "elastisch"
       ]
      },
      {
       "id": "sks-ph-hs-k7-kraefte-gewichtskraft",
       "title": "Gewichtskraft und Masse",
       "keywords": [
        "Gewichtskraft",
        "Ortsfaktor"
       ]
      },
      {
       "id": "sks-ph-hs-k7-kraefte-kraefte-zusammensetzen",
       "title": "Kräfte als Vektoren, Resultierende und Teilkräfte",
       "keywords": [
        "Resultierende",
        "Teilkraft",
        "Gleichgewicht"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k7-energie",
     "title": "Energien und Arbeiten bilanzieren (Teil 1: Energieformen, Leistung, Wirkungsgrad)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k7-energie-energieformen",
       "title": "Energieformen und Energiewandler",
       "keywords": [
        "Energie",
        "Wandler"
       ]
      },
      {
       "id": "sks-ph-hs-k7-energie-umwandlung",
       "title": "Energieumwandlung, -übertragung und -entwertung",
       "keywords": [
        "Umwandlung",
        "Entwertung"
       ]
      },
      {
       "id": "sks-ph-hs-k7-energie-leistung",
       "title": "Leistung in der Mechanik",
       "keywords": [
        "Leistung",
        "Watt"
       ]
      },
      {
       "id": "sks-ph-hs-k7-energie-wirkungsgrad",
       "title": "Energiebilanz und Wirkungsgrad",
       "keywords": [
        "Wirkungsgrad",
        "Energiebilanz"
       ]
      },
      {
       "id": "sks-ph-hs-k7-energie-hebel",
       "title": "Hebelgesetz",
       "keywords": [
        "Hebel",
        "Hebelgesetz"
       ]
      },
      {
       "id": "sks-ph-hs-k7-energie-goldene-regel",
       "title": "Flaschenzug, Kraftwandler und Goldene Regel der Mechanik",
       "keywords": [
        "Flaschenzug",
        "Goldene Regel",
        "Kraftwandler"
       ]
      },
      {
       "id": "sks-ph-hs-k7-energie-energiesparen",
       "title": "Energie sparen und technische Lösungen vergleichen",
       "keywords": [
        "Energieeinsparung"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k7-elektrik",
     "title": "Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 1: Grundlagen)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k7-elektrik-stromkreis",
       "title": "Stromkreis und Schaltsymbole",
       "keywords": [
        "Stromkreis",
        "Schaltsymbol"
       ]
      },
      {
       "id": "sks-ph-hs-k7-elektrik-leiter-elektronen",
       "title": "Leiter, Nichtleiter und Stromleitung",
       "keywords": [
        "Leiter",
        "Isolator",
        "Elektronen"
       ]
      },
      {
       "id": "sks-ph-hs-k7-elektrik-ladung",
       "title": "Elektrische Ladung und Ausgleich",
       "keywords": [
        "Ladung",
        "Elektrostatik"
       ]
      },
      {
       "id": "sks-ph-hs-k7-elektrik-felder",
       "title": "Magnetische Kräfte und Feldlinienbilder",
       "keywords": [
        "Magnet",
        "Feldlinien"
       ]
      },
      {
       "id": "sks-ph-hs-k7-elektrik-stromstaerke",
       "title": "Stromstärke",
       "keywords": [
        "Stromstärke",
        "Ampere"
       ]
      },
      {
       "id": "sks-ph-hs-k7-elektrik-spannung",
       "title": "Spannung und Stromfluss",
       "keywords": [
        "Spannung",
        "Volt"
       ]
      },
      {
       "id": "sks-ph-hs-k7-elektrik-messen",
       "title": "Strom und Spannung messen",
       "keywords": [
        "Amperemeter",
        "Voltmeter"
       ]
      },
      {
       "id": "sks-ph-hs-k7-elektrik-wirkungen",
       "title": "Wirkungen des Stroms und technische Anwendungen",
       "keywords": [
        "Klingel",
        "Wirkung"
       ]
      },
      {
       "id": "sks-ph-hs-k7-elektrik-elektromotor",
       "title": "Elektromotor (elektromotorisches Prinzip)",
       "keywords": [
        "Elektromotor"
       ]
      },
      {
       "id": "sks-ph-hs-k7-elektrik-sicherheit",
       "title": "Gefahren und Schutzmaßnahmen",
       "keywords": [
        "Kurzschluss",
        "Sicherheit"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "k8",
   "areas": [
    {
     "id": "sks-ph-k8-kraefte",
     "title": "Kräfte und ihre Wirkungen beobachten und vorhersagen (Teil 2: Druck und Auftrieb)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k8-kraefte-druck",
       "title": "Druck und Auflagedruck",
       "keywords": [
        "Druck",
        "Auflagedruck"
       ]
      },
      {
       "id": "sks-ph-hs-k8-kraefte-schweredruck",
       "title": "Schweredruck und Hydraulik",
       "keywords": [
        "Schweredruck",
        "Hydraulik",
        "Pascal"
       ]
      },
      {
       "id": "sks-ph-hs-k8-kraefte-luftdruck",
       "title": "Luftdruck und Gasdruck",
       "keywords": [
        "Luftdruck",
        "Gasdruck"
       ]
      },
      {
       "id": "sks-ph-hs-k8-kraefte-auftrieb-statisch",
       "title": "Statischer Auftrieb, Schwimmen und Sinken",
       "keywords": [
        "Auftrieb",
        "Schwimmen",
        "Sinken",
        "Archimedes"
       ]
      },
      {
       "id": "sks-ph-hs-k8-kraefte-auftrieb-ballon",
       "title": "Auftrieb in Gasen (Ballon)",
       "keywords": [
        "Ballon",
        "Dichte",
        "Auftrieb"
       ]
      },
      {
       "id": "sks-ph-hs-k8-kraefte-auftrieb-dynamisch",
       "title": "Dynamischer Auftrieb und Fliegen",
       "keywords": [
        "Auftrieb",
        "Tragfläche",
        "Fliegen"
       ]
      },
      {
       "id": "sks-ph-hs-k8-kraefte-messabweichung",
       "title": "Messabweichungen erkennen",
       "keywords": [
        "Messabweichung",
        "Messfehler"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k8-energie",
     "title": "Energien und Arbeiten bilanzieren (Teil 2: Arbeit, Lage- und Bewegungsenergie)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k8-energie-arbeit",
       "title": "Mechanische Arbeit und Energie",
       "keywords": [
        "Arbeit",
        "Energie",
        "Joule"
       ]
      },
      {
       "id": "sks-ph-hs-k8-energie-epot-ekin",
       "title": "Potentielle und kinetische Energie",
       "keywords": [
        "potentielle Energie",
        "kinetische Energie"
       ]
      },
      {
       "id": "sks-ph-hs-k8-energie-energieerhaltung",
       "title": "Energieerhaltungssatz der Mechanik",
       "keywords": [
        "Energieerhaltung",
        "Mechanik"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k8-waerme78",
     "title": "Wärmewirkungen erklären und Wärmeaustauschprozesse bilanzieren",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k8-waerme78-teilchenmodell",
       "title": "Teilchenmodell",
       "keywords": [
        "Teilchenmodell",
        "Diffusion"
       ]
      },
      {
       "id": "sks-ph-hs-k8-waerme78-ausdehnung",
       "title": "Längen- und Volumenänderung bei Erwärmung",
       "keywords": [
        "Ausdehnung",
        "Wärmeausdehnung"
       ]
      },
      {
       "id": "sks-ph-hs-k8-waerme78-anomalie",
       "title": "Anomalie des Wassers",
       "keywords": [
        "Anomalie",
        "Dichtemaximum"
       ]
      },
      {
       "id": "sks-ph-hs-k8-waerme78-aggregatzustaende",
       "title": "Aggregatzustände und ihre Änderungen",
       "keywords": [
        "Aggregatzustand",
        "Schmelzen",
        "Sieden"
       ]
      },
      {
       "id": "sks-ph-hs-k8-waerme78-waerme-energie",
       "title": "Wärme und thermische Energie",
       "keywords": [
        "Wärme",
        "thermische Energie"
       ]
      },
      {
       "id": "sks-ph-hs-k8-waerme78-waermekapazitaet",
       "title": "Spezifische Wärmekapazität und Grundgleichung der Wärmelehre",
       "keywords": [
        "Wärmekapazität",
        "Mischungstemperatur"
       ]
      },
      {
       "id": "sks-ph-hs-k8-waerme78-wetter",
       "title": "Wetterphänomene (Nebel, Schnee, Hagel)",
       "keywords": [
        "Wetter",
        "Nebel",
        "Hagel"
       ]
      },
      {
       "id": "sks-ph-hs-k8-waerme78-treibhaus",
       "title": "Treibhauseffekt und Klima",
       "keywords": [
        "Treibhauseffekt",
        "Klima"
       ]
      },
      {
       "id": "sks-ph-hs-k8-waerme78-kuehlschrank",
       "title": "Kühlschrank und Wärmepumpe",
       "keywords": [
        "Kühlschrank",
        "Wärmepumpe",
        "Hauptsätze"
       ]
      },
      {
       "id": "sks-ph-hs-k8-waerme78-motor-perpetuum",
       "title": "Otto-/Dieselmotor und Perpetuum mobile",
       "keywords": [
        "Motor",
        "Perpetuum mobile"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k8-elektrik",
     "title": "Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 2: Widerstand, Schaltungen)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k8-elektrik-widerstand",
       "title": "Elektrischer Widerstand",
       "keywords": [
        "Widerstand",
        "Ohm"
       ]
      },
      {
       "id": "sks-ph-hs-k8-elektrik-widerstandsgesetz",
       "title": "Widerstandsgesetz",
       "keywords": [
        "Widerstandsgesetz",
        "spezifischer Widerstand"
       ]
      },
      {
       "id": "sks-ph-hs-k8-elektrik-ohm",
       "title": "Ohmsches Gesetz",
       "keywords": [
        "Ohm",
        "U=R·I"
       ]
      },
      {
       "id": "sks-ph-hs-k8-elektrik-kennlinie",
       "title": "I(U)-Kennlinie und Messwertauswertung",
       "keywords": [
        "Kennlinie",
        "Messreihe"
       ]
      },
      {
       "id": "sks-ph-hs-k8-elektrik-reihenschaltung",
       "title": "Reihenschaltung",
       "keywords": [
        "Reihenschaltung"
       ]
      },
      {
       "id": "sks-ph-hs-k8-elektrik-parallelschaltung",
       "title": "Parallelschaltung",
       "keywords": [
        "Parallelschaltung"
       ]
      },
      {
       "id": "sks-ph-hs-k8-elektrik-leistung-arbeit",
       "title": "Elektrische Leistung und Arbeit",
       "keywords": [
        "Leistung",
        "Arbeit",
        "P=U·I"
       ]
      },
      {
       "id": "sks-ph-hs-k8-elektrik-spannungsquellen",
       "title": "Spannungsquellen (Leerlauf-/Klemmspannung)",
       "keywords": [
        "Spannungsquelle",
        "Klemmspannung"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "k9",
   "areas": [
    {
     "id": "sks-ph-k9-bew",
     "title": "Bewegungen von Körpern untersuchen, beschreiben und vorhersagen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k9-bew-punktmasse",
       "title": "Modell Punktmasse und Bezugssystem",
       "keywords": [
        "Punktmasse",
        "Bezugssystem"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-bewegungsarten",
       "title": "Bahnform und Bewegungsart, gleichförmige Bewegung",
       "keywords": [
        "Bewegungsart",
        "Bahnform",
        "gleichförmig"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-beschleunigung",
       "title": "Beschleunigung und gleichmäßig beschleunigte Bewegung",
       "keywords": [
        "Beschleunigung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-diagramme",
       "title": "Bewegungsdiagramme (s-t, v-t)",
       "keywords": [
        "Diagramm",
        "s-t",
        "v-t"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-freier-fall",
       "title": "Freier Fall und Gravitationskraft als beschleunigende Kraft",
       "keywords": [
        "Freier Fall",
        "Fallbeschleunigung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-gravitation",
       "title": "Gravitationsgesetz",
       "keywords": [
        "Gravitation",
        "Anziehung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-newton",
       "title": "Newton’sche Gesetze im Überblick und Wechselwirkungsgesetz",
       "keywords": [
        "Newton",
        "Wechselwirkung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-traegheit",
       "title": "Trägheitsgesetz",
       "keywords": [
        "Trägheit",
        "Masse"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-grundgesetz",
       "title": "Newton’sches Grundgesetz F = m·a",
       "keywords": [
        "F=ma",
        "Kraft",
        "Beschleunigung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-reibung",
       "title": "Bewegungen unter Reibungskräften",
       "keywords": [
        "Reibung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-strassenverkehr",
       "title": "Bremsen und Sicherheit im Straßenverkehr",
       "keywords": [
        "Bremsweg",
        "Sicherheit"
       ]
      },
      {
       "id": "sks-ph-hs-k9-bew-weltbild",
       "title": "Galilei, Newton und das physikalische Weltbild",
       "keywords": [
        "Galilei",
        "Newton",
        "Weltbild"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k9-eenergie",
     "title": "Bereitstellung und Übertragung elektrischer Energie untersuchen und vergleichen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k9-eenergie-versorgung",
       "title": "Energieumwandlung und Kraftwerke",
       "keywords": [
        "Kraftwerk",
        "Energieversorgung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-eenergie-induktion",
       "title": "Elektromagnetische Induktion",
       "keywords": [
        "Induktion",
        "Induktionsspannung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-eenergie-generator",
       "title": "Generator",
       "keywords": [
        "Generator"
       ]
      },
      {
       "id": "sks-ph-hs-k9-eenergie-transformator",
       "title": "Transformator und Hochspannung",
       "keywords": [
        "Transformator",
        "Übersetzungsverhältnis",
        "Hochspannung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-eenergie-netz",
       "title": "Energieverteilung",
       "keywords": [
        "Netz",
        "Energieverteilung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-eenergie-wirkungsgrad",
       "title": "Wirkungsgrad von Kraftwerken",
       "keywords": [
        "Wirkungsgrad",
        "Energieflussdiagramm"
       ]
      },
      {
       "id": "sks-ph-hs-k9-eenergie-erneuerbar",
       "title": "Erneuerbare Energien, Wind und Sonne",
       "keywords": [
        "Erneuerbar",
        "Windkraft",
        "Nachhaltigkeit"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k9-strahlung",
     "title": "Wirkungen von Strahlung untersuchen und bewerten",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-hs-k9-strahlung-atommodell",
       "title": "Modell Atom",
       "keywords": [
        "Atom",
        "Atommodell"
       ]
      },
      {
       "id": "sks-ph-hs-k9-strahlung-em-spektrum",
       "title": "Elektromagnetisches Spektrum",
       "keywords": [
        "EM-Spektrum",
        "Infrarot",
        "UV",
        "Röntgen"
       ]
      },
      {
       "id": "sks-ph-hs-k9-strahlung-hertz-wellen",
       "title": "Hertz’sche Wellen (Mikrowellen, Mobilfunk, WLAN)",
       "keywords": [
        "Hertzsche Wellen",
        "Mobilfunk",
        "WLAN"
       ]
      },
      {
       "id": "sks-ph-hs-k9-strahlung-informationsuebertragung",
       "title": "Informationsübertragung mit Strahlung",
       "keywords": [
        "Radio",
        "Antenne",
        "Information"
       ]
      },
      {
       "id": "sks-ph-hs-k9-strahlung-radioaktivitaet",
       "title": "Natürliche Radioaktivität",
       "keywords": [
        "Radioaktivität",
        "radioaktive Stoffe"
       ]
      },
      {
       "id": "sks-ph-hs-k9-strahlung-strahlungsarten",
       "title": "Alpha-, Beta-, Gamma-Strahlung",
       "keywords": [
        "Alpha",
        "Beta",
        "Gamma",
        "Durchdringung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-strahlung-kernzerfall",
       "title": "Kernzerfall und Halbwertszeit",
       "keywords": [
        "Kernzerfall",
        "Halbwertszeit",
        "Kernspaltung"
       ]
      },
      {
       "id": "sks-ph-hs-k9-strahlung-wirkungen-risiken",
       "title": "Wirkungen von Strahlung: Ionisation, thermische Wirkung, Risiken",
       "keywords": [
        "Ionisation",
        "Strahlenschutz"
       ]
      }
     ]
    }
   ]
  }
 ]
}
```

### Mappings

```json
{
 "sks-ph-hs-k6-licht-lichtquellen": {"sources":["physik-klasse-6:ph-k6-lb1-lichtquellen"],"note":"Lichtquellen/beleuchtete Körper."},
 "sks-ph-hs-k6-licht-lichtdurchlaessigkeit": {"sources":["physik-klasse-6:ph-k6-lb1-lichtdurchlaessigkeit"],"note":"Im Lehrplan als Experiment genannt."},
 "sks-ph-hs-k6-licht-lichtausbreitung": {"sources":["physik-klasse-6:ph-k6-lb1-ausbreitung","physik-klasse-6:ph-k6-lb1-lichtstrahl"],"note":"Modell Lichtstrahl, geradlinige Ausbreitung."},
 "sks-ph-hs-k6-licht-schatten": {"sources":["physik-klasse-6:ph-k6-lb1-schatten","physik-klasse-6:ph-k6-lb1-kernschatten","physik-klasse-6:ph-k6-lb1-lampenposition"],"note":"Lage von Schatten ermitteln; Kern-/Halbschatten."},
 "sks-ph-hs-k6-licht-finsternisse": {"sources":["physik-klasse-6:ph-k6-lb1-sonne-mond-erde","physik-klasse-10:ph-k10-lb2-mond"],"note":"Zweite Quelle aus Gym K10 (Mond und Finsternisse, nur Teil Finsternisse); Vorsicht: K10-Niveau, ggf. nur einfache Aufgaben."},
 "sks-ph-hs-k6-licht-reflexion": {"sources":["physik-klasse-6:ph-k6-lb1-spiegel","physik-klasse-6:ph-k6-lb1-winkelspiegel"],"note":"Reflexionsgesetz, ebener Spiegel; Winkelspiegel/Periskop als Anwendung (Spiegel im Straßenverkehr: Bewerten)."},
 "sks-ph-hs-k6-licht-hohlspiegel": {"sources":[],"note":"Kein Gym-Master zu Hohlspiegeln gefunden."},
 "sks-ph-hs-k6-licht-brechung": {"sources":["physik-klasse-6:ph-k6-lb1-brechung"],"note":"Brechung/Prisma; in Kl. 6 qualitativ, quantitativ siehe Kl. 10 Optik."},
 "sks-ph-hs-k6-licht-sammellinse": {"sources":["physik-klasse-6:ph-k6-lb1-sammellinse"],"note":"Brennweite bestimmen (Experiment im Lehrplan)."},
 "sks-ph-hs-k6-licht-bildkonstruktion": {"sources":["physik-klasse-10:ph-k10-lb3-linse"],"note":"Quelle aus Gym K10 (Sammellinse, Bildkonstruktion); Vorsicht: K10-Niveau, Rechenanteile ggf. weglassen."},
 "sks-ph-hs-k6-licht-optische-geraete": {"sources":["physik-klasse-6:ph-k6-lb1-optische-geraete","physik-klasse-6:ph-k6-lb1-digitalbild"],"note":"Lupe/Brille/Fotoapparat; digitale Bildentstehung ergänzt Fotoapparat."},
 "sks-ph-hs-k6-licht-fernrohr": {"sources":["physik-klasse-10:ph-k10-lbw-fernrohr","physik-klasse-10:ph-k10-lbw-teleskop"],"note":"Quelle Gym K10 (Wahlbereich Fernrohre); Mikroskop nicht abgedeckt; Vorsicht: Niveau."},
 "sks-ph-hs-k6-licht-auge": {"sources":["physik-klasse-6:ph-k6-lbw-auge","physik-klasse-6:ph-k6-lbw-sehen"],"note":"Bildentstehung im Auge; Sehfehler."},
 "sks-ph-hs-k6-bew6-bewegungsarten": {"sources":["physik-klasse-6:ph-k6-lb2-bewegungsarten"],"note":"Bahnformen (gerade, Kreis, Schwingung)."},
 "sks-ph-hs-k6-bew6-geschwindigkeit": {"sources":["physik-klasse-6:ph-k6-lb2-geschwindigkeit","physik-klasse-6:ph-k6-lb2-einheiten"],"note":"v = s/t, Einheiten."},
 "sks-ph-hs-k6-bew6-weg-zeit": {"sources":["physik-klasse-6:ph-k6-lb2-wegzeit"],"note":"Weg und Zeit aus Diagrammen ermitteln."},
 "sks-ph-hs-k6-bew6-durchschnitt": {"sources":[],"note":"Kein Gym-Master für Augenblicks-/Durchschnittsgeschwindigkeit."},
 "sks-ph-hs-k6-bew6-relativitaet": {"sources":[],"note":"Kein Master (Gym Jgst. 11 Relativität ist tabu)."},
 "sks-ph-hs-k6-waerme6-temperatur": {"sources":["physik-klasse-6:ph-k6-lb3-thermometer"],"note":"Thermometer ablesen/verwenden."},
 "sks-ph-hs-k6-waerme6-messreihe": {"sources":["physik-klasse-6:ph-k6-lb3-messreihe"],"note":"Nichtproportionale Zusammenhänge in Diagrammen."},
 "sks-ph-hs-k6-waerme6-waermeuebertragung": {"sources":["physik-klasse-8:ph-k8-lb2-leitung"],"note":"Quelle Gym K8; Niveau Kl. 6 durch Aufgabenwahl (qualitativ)."},
 "sks-ph-hs-k6-waerme6-waermedaemmung": {"sources":["physik-klasse-6:ph-k6-lbw-daemmung","physik-klasse-6:ph-k6-lbw-daemmstoff"],"note":"Wärmedämmung begründen, Dämmstoffe vergleichen."},
 "sks-ph-hs-k6-waerme6-waermequellen": {"sources":[],"note":"Kein Gym-Master."},
 "sks-ph-hs-k7-kraefte-masse-volumen": {"sources":["physik-klasse-6:ph-k6-lb2-masse","physik-klasse-6:ph-k6-lb2-volumen"],"note":"Quelle Gym K6; im Sek-Lehrplan Teil der Größen in 7/8."},
 "sks-ph-hs-k7-kraefte-dichte": {"sources":["physik-klasse-6:ph-k6-lb2-dichte","physik-klasse-6:ph-k6-lb2-dichtestoffe"],"note":"Dichte aus Masse und Volumen; Stoffvergleich (Tafelwerk)."},
 "sks-ph-hs-k7-kraefte-kraft": {"sources":["physik-klasse-7:ph-k7-lb1-kraftbegriff"],"note":"Kraft aus Bewegungs-/Formänderung."},
 "sks-ph-hs-k7-kraefte-verformung-feder": {"sources":["physik-klasse-7:ph-k7-lb1-feder"],"note":"Verformung/Kraft; Experiment im Lehrplan."},
 "sks-ph-hs-k7-kraefte-gewichtskraft": {"sources":["physik-klasse-7:ph-k7-lb1-gewichtskraft"],"note":"Ortsabhängigkeit der Gewichtskraft."},
 "sks-ph-hs-k7-kraefte-kraefte-zusammensetzen": {"sources":["physik-klasse-7:ph-k7-lb1-kraefte","physik-klasse-10:ph-k10-lb1n-superposition"],"note":"Zweite Quelle Gym K10 (Kräftezusammensetzung, schiefe Ebene); Vorsicht HS: nur zeichnerisch/einfach."},
 "sks-ph-hs-k7-energie-energieformen": {"sources":["physik-klasse-7:ph-k7-lb3-energieformen","physik-klasse-7:ph-k7-lb3-energie"],"note":"Energieformen, Wandler."},
 "sks-ph-hs-k7-energie-umwandlung": {"sources":["physik-klasse-7:ph-k7-lb3-umwandlung"],"note":"Umwandlungsketten; Energieflussdiagramme."},
 "sks-ph-hs-k7-energie-leistung": {"sources":["physik-klasse-7:ph-k7-lb3-leistung"],"note":"P = E/t bzw. W/t."},
 "sks-ph-hs-k7-energie-wirkungsgrad": {"sources":["physik-klasse-7:ph-k7-lb3-wirkungsgrad"],"note":"Wirkungsgrad berechnen."},
 "sks-ph-hs-k7-energie-hebel": {"sources":["physik-klasse-7:ph-k7-lb1-hebel","physik-klasse-7:ph-k7-lbw-hebel"],"note":"Kraftumformende Einrichtung."},
 "sks-ph-hs-k7-energie-goldene-regel": {"sources":["physik-klasse-7:ph-k7-lbw-flasche","physik-klasse-7:ph-k7-lbw-kraftwandler"],"note":"Goldene Regel: Kraft gespart, Weg verlängert."},
 "sks-ph-hs-k7-energie-energiesparen": {"sources":["physik-klasse-7:ph-k7-lb3-sparen"],"note":"Bewerten: alternative Lösungen vergleichen."},
 "sks-ph-hs-k7-elektrik-stromkreis": {"sources":["physik-klasse-6:ph-k6-lb4-stromkreis","physik-klasse-6:ph-k6-lb4-symbole"],"note":"Quelle Gym K6."},
 "sks-ph-hs-k7-elektrik-leiter-elektronen": {"sources":["physik-klasse-6:ph-k6-lb4-leiter","physik-klasse-7:ph-k7-lb2-leitung"],"note":"Strom als Elektronenbewegung."},
 "sks-ph-hs-k7-elektrik-ladung": {"sources":["physik-klasse-7:ph-k7-lb1-elektrostatik"],"note":"Strom als Ausgleich von Ladungen."},
 "sks-ph-hs-k7-elektrik-felder": {"sources":["physik-klasse-7:ph-k7-lb1-magnet","physik-klasse-7:ph-k7-lb1-feldlinien"],"note":"Aus Feldlinienbildern Informationen entnehmen."},
 "sks-ph-hs-k7-elektrik-stromstaerke": {"sources":["physik-klasse-7:ph-k7-lb2-stromstaerke"],"note":"I."},
 "sks-ph-hs-k7-elektrik-spannung": {"sources":["physik-klasse-7:ph-k7-lb2-spannung","physik-klasse-7:ph-k7-lb2-strom"],"note":"Stromfluss auf Spannung zurückführen."},
 "sks-ph-hs-k7-elektrik-messen": {"sources":["physik-klasse-7:ph-k7-lb2-messen"],"note":"Messgeräte unter Anleitung."},
 "sks-ph-hs-k7-elektrik-wirkungen": {"sources":["physik-klasse-7:ph-k7-lbw-klingel"],"note":"Elektromagnet in der Klingel."},
 "sks-ph-hs-k7-elektrik-elektromotor": {"sources":[],"note":"Kein Master."},
 "sks-ph-hs-k7-elektrik-sicherheit": {"sources":["physik-klasse-6:ph-k6-lb4-gefahren"],"note":"Schutzmaßnahmen begründen."},
 "sks-ph-hs-k8-kraefte-druck": {"sources":["physik-klasse-8:ph-k8-lb1-druck","physik-klasse-8:ph-k8-lb1-fluide"],"note":"p = F/A."},
 "sks-ph-hs-k8-kraefte-schweredruck": {"sources":["physik-klasse-8:ph-k8-lb1-schweredruck","physik-klasse-8:ph-k8-lb1-hydraulik"],"note":"Hydraulik als Anwendung; Vorsicht HS: Rechenaufgaben vereinfacht."},
 "sks-ph-hs-k8-kraefte-luftdruck": {"sources":["physik-klasse-8:ph-k8-lb1-luftdruck","physik-klasse-8:ph-k8-lb1-gasdruck"],"note":"Luftdruck."},
 "sks-ph-hs-k8-kraefte-auftrieb-statisch": {"sources":["physik-klasse-8:ph-k8-lb1-auftrieb","physik-klasse-8:ph-k8-lb1-schwimmen"],"note":"Experiment Schwimmen/Sinken im Lehrplan."},
 "sks-ph-hs-k8-kraefte-auftrieb-ballon": {"sources":["physik-klasse-8:ph-k8-lbw-ballon","physik-klasse-8:ph-k8-lbw-ballondichte"],"note":"Anwendung statischer Auftrieb in Luft."},
 "sks-ph-hs-k8-kraefte-auftrieb-dynamisch": {"sources":["physik-klasse-7:ph-k7-lbw-fliegen","physik-klasse-7:ph-k7-lbw-auftrieb-dyn"],"note":"Quelle Gym K7 Wahlbereich."},
 "sks-ph-hs-k8-kraefte-messabweichung": {"sources":["physik-klasse-8:ph-k8-lb4-fehler"],"note":"Ursachen für Messabweichungen erkennen (Dichte-/Federversuche)."},
 "sks-ph-hs-k8-energie-arbeit": {"sources":[],"note":"Gym-Master dazu liegen nur in Jgst. 11 (tabu)."},
 "sks-ph-hs-k8-energie-epot-ekin": {"sources":[],"note":"Gym-Master dazu nur in Jgst. 11 (tabu); in Gym K7 nur qualitativ in Energieformen."},
 "sks-ph-hs-k8-energie-energieerhaltung": {"sources":[],"note":"Gym-Master nur in Jgst. 11 (tabu)."},
 "sks-ph-hs-k8-waerme78-teilchenmodell": {"sources":["physik-klasse-6:ph-k6-lb2-teilchenmodell","physik-klasse-6:ph-k6-lb2-diffusion","physik-klasse-6:ph-k6-lb3-teilchenbewegung"],"note":"Quelle Gym K6; Basis für Ausdehnung und Aggregatzustände."},
 "sks-ph-hs-k8-waerme78-ausdehnung": {"sources":["physik-klasse-6:ph-k6-lb3-ausdehnung"],"note":"Mit Teilchenmodell erklären."},
 "sks-ph-hs-k8-waerme78-anomalie": {"sources":["physik-klasse-6:ph-k6-lb3-anomalie"],"note":"Maßnahmen einschätzen (Bewerten)."},
 "sks-ph-hs-k8-waerme78-aggregatzustaende": {"sources":["physik-klasse-6:ph-k6-lb3-aggregate","physik-klasse-6:ph-k6-lb3-schmelzen","physik-klasse-8:ph-k8-lb2-umwandlungswaerme"],"note":"Umwandlungswärme (Gym K8) ergänzt, im Lehrplan nicht ausdrücklich genannt (Vorsicht HS)."},
 "sks-ph-hs-k8-waerme78-waerme-energie": {"sources":["physik-klasse-8:ph-k8-lb2-waerme","physik-klasse-8:ph-k8-lb2-thermisch"],"note":"Größe Wärme."},
 "sks-ph-hs-k8-waerme78-waermekapazitaet": {"sources":["physik-klasse-8:ph-k8-lb2-spezwaerme","physik-klasse-8:ph-k8-lb2-mischen"],"note":"Q = c·m·Δϑ; Mischungsaufgaben (Vorsicht HS: Mischung nur einfach)."},
 "sks-ph-hs-k8-waerme78-wetter": {"sources":[],"note":"Kein Master für Wetterphänomene."},
 "sks-ph-hs-k8-waerme78-treibhaus": {"sources":["physik-klasse-8:ph-k8-lb2-treibhaus","physik-klasse-8:ph-k8-lb2-klima"],"note":"Treibhaus auf Atmosphäre übertragen."},
 "sks-ph-hs-k8-waerme78-kuehlschrank": {"sources":["physik-klasse-8:ph-k8-lbw-kuehlschrank","physik-klasse-8:ph-k8-lbw-kaeltemaschine"],"note":"Hauptsätze qualitativ."},
 "sks-ph-hs-k8-waerme78-motor-perpetuum": {"sources":[],"note":"Kein Master."},
 "sks-ph-hs-k8-elektrik-widerstand": {"sources":["physik-klasse-8:ph-k8-lb3-widerstand","physik-klasse-6:ph-k6-lb4-widerstand","physik-klasse-8:ph-k8-lb3-bauelemente"],"note":"Einfluss des Widerstands berechnen."},
 "sks-ph-hs-k8-elektrik-widerstandsgesetz": {"sources":["physik-klasse-8:ph-k8-lb3-widerstandgesetz"],"note":"R = ρ·l/A; Vorsicht HS: nur einfache Einsetzaufgaben."},
 "sks-ph-hs-k8-elektrik-ohm": {"sources":["physik-klasse-7:ph-k7-lb2-ohm","physik-klasse-8:ph-k8-lb3-ohmgesetz"],"note":"Anwenden und berechnen."},
 "sks-ph-hs-k8-elektrik-kennlinie": {"sources":["physik-klasse-8:ph-k8-lb3-kennlinie","physik-klasse-8:ph-k8-lb4-messreihe"],"note":"Experiment im Lehrplan."},
 "sks-ph-hs-k8-elektrik-reihenschaltung": {"sources":["physik-klasse-7:ph-k7-lb2-reihe","physik-klasse-8:ph-k8-lb3-reihenschaltung","physik-klasse-6:ph-k6-lb4-reiheparallel"],"note":"Stromstärken/Spannungen berechnen."},
 "sks-ph-hs-k8-elektrik-parallelschaltung": {"sources":["physik-klasse-7:ph-k7-lb2-parallel","physik-klasse-8:ph-k8-lb3-parallelschaltung","physik-klasse-7:ph-k7-lbw-schaltungen"],"note":"Stromstärken/Spannungen berechnen."},
 "sks-ph-hs-k8-elektrik-leistung-arbeit": {"sources":[],"note":"Kein passender Master (ph-k7-lb3-leistung ist mechanische Leistung P = E/t und bereits in sks-ph-*-k7-energie-leistung gebunden)."},
 "sks-ph-hs-k8-elektrik-spannungsquellen": {"sources":[],"note":"Kein Master."},
 "sks-ph-hs-k9-bew-punktmasse": {"sources":[],"note":"Kein Master."},
 "sks-ph-hs-k9-bew-bewegungsarten": {"sources":["physik-klasse-9:ph-k9-lb3-gleichfoermig","physik-klasse-9:ph-k9-lb3-bewegung"],"note":"Bewegungen nach Bahnform/Bewegungsart ordnen."},
 "sks-ph-hs-k9-bew-beschleunigung": {"sources":["physik-klasse-9:ph-k9-lb3-beschleunigung"],"note":"Vorsicht HS: Rechnen mit a = Δv/Δt nur einfach."},
 "sks-ph-hs-k9-bew-diagramme": {"sources":["physik-klasse-9:ph-k9-lb3-diagramme"],"note":"Diagramme interpretieren."},
 "sks-ph-hs-k9-bew-freier-fall": {"sources":["physik-klasse-9:ph-k9-lb3-freiefall"],"note":"Gravitationskraft als beschleunigende Kraft."},
 "sks-ph-hs-k9-bew-gravitation": {"sources":["physik-klasse-10:ph-k10-lb2-gravitation"],"note":"Quelle Gym K10 (Kosmos). Vorsicht HS: nur qualitativ, im HSA wird Gravitationskraft nur als beschleunigende Kraft genannt."},
 "sks-ph-hs-k9-bew-newton": {"sources":["physik-klasse-9:ph-k9-lb3-newton","physik-klasse-10:ph-k10-lb1n-newton"],"note":"Alle drei Gesetze; Wechselwirkung in ph-k10-lb1n-newton enthalten."},
 "sks-ph-hs-k9-bew-traegheit": {"sources":["physik-klasse-10:ph-k10-lb1n-traegheit"],"note":"Ruhe/gleichförmige Bewegung bei Kräftegleichgewicht."},
 "sks-ph-hs-k9-bew-grundgesetz": {"sources":["physik-klasse-10:ph-k10-lb1n-fma"],"note":"Vorsicht HS: nur an Beispielen erläutern, einfache Rechnungen."},
 "sks-ph-hs-k9-bew-reibung": {"sources":["physik-klasse-7:ph-k7-lb1-reibung"],"note":"Experiment „Untersuchung von Reibungskräften“."},
 "sks-ph-hs-k9-bew-strassenverkehr": {"sources":["physik-klasse-10:ph-k10-lb1n-verkehr"],"note":"Verhaltensregeln im Straßenverkehr begründen."},
 "sks-ph-hs-k9-bew-weltbild": {"sources":["physik-klasse-10:ph-k10-lb2-weltbild"],"note":"Auswirkungen auf das Weltbild."},
 "sks-ph-hs-k9-eenergie-versorgung": {"sources":["physik-klasse-9:ph-k9-lb2-versorgung","physik-klasse-9:ph-k9-lb2-kraftwerk"],"note":"Blockschaltbilder von Kraftwerken."},
 "sks-ph-hs-k9-eenergie-induktion": {"sources":["physik-klasse-9:ph-k9-lb2-induktion"],"note":"Entstehen einer Induktionsspannung."},
 "sks-ph-hs-k9-eenergie-generator": {"sources":["physik-klasse-9:ph-k9-lb2-generator"],"note":"Aufbau/Wirkungsweise."},
 "sks-ph-hs-k9-eenergie-transformator": {"sources":["physik-klasse-9:ph-k9-lb2-transformator"],"note":"Windungszahlen aus Spannungsverhältnis."},
 "sks-ph-hs-k9-eenergie-netz": {"sources":["physik-klasse-9:ph-k9-lb2-netz"],"note":"Transport elektrischer Energie."},
 "sks-ph-hs-k9-eenergie-wirkungsgrad": {"sources":["physik-klasse-9:ph-k9-lb2-wirkungsgrad"],"note":"Energieflussdiagramme, Wirkungsgrade bestimmen."},
 "sks-ph-hs-k9-eenergie-erneuerbar": {"sources":["physik-klasse-9:ph-k9-lb2-erneuerbar","physik-klasse-9:ph-k9-lbw-wind-sonne"],"note":"Windkraftwerk als exemplarisches Kraftwerk; Nachhaltigkeit bewerten."},
 "sks-ph-hs-k9-strahlung-atommodell": {"sources":[],"note":"Gym-Master zu Atommodellen nur in Jgst. 12 (tabu)."},
 "sks-ph-hs-k9-strahlung-em-spektrum": {"sources":["physik-klasse-10:ph-k10-lb3-em-spektrum","physik-klasse-10:ph-k10-lb4-spektrum"],"note":"Strahlungsarten einordnen. Vorsicht HS: qualitativ."},
 "sks-ph-hs-k9-strahlung-hertz-wellen": {"sources":["physik-klasse-10:ph-k10-lb4-hertz","physik-klasse-10:ph-k10-lb4-em"],"note":"Vorsicht HS: Niveau K10, qualitativ."},
 "sks-ph-hs-k9-strahlung-informationsuebertragung": {"sources":["physik-klasse-10:ph-k10-lb4-radio","physik-klasse-10:ph-k10-lb4-antennen"],"note":"HS: „mit Strahlung werden auch Informationen übertragen“."},
 "sks-ph-hs-k9-strahlung-radioaktivitaet": {"sources":["physik-klasse-9:ph-k9-lbw-radioaktivitaet"],"note":"Eigenschaften radioaktiver Stoffe."},
 "sks-ph-hs-k9-strahlung-strahlungsarten": {"sources":["physik-klasse-9:ph-k9-lbw-strahlung"],"note":"Arten, Durchdringungsvermögen."},
 "sks-ph-hs-k9-strahlung-kernzerfall": {"sources":["physik-klasse-9:ph-k9-lb2-kernenergie"],"note":"Gym K9 LB2 enthält laut Quellcode-Kommentar Kernspaltung, Radioaktivität und Halbwertszeit; Gym-12-Zerfallstopics tabu."},
 "sks-ph-hs-k9-strahlung-wirkungen-risiken": {"sources":[],"note":"Gym-Master Strahlung in Medizin nur Jgst. 12 (tabu)."}
}
```

## 8. JSON RS

### Outline

```json
{
 "pack": "sekundarschule-sachsen-anhalt-physik-rs",
 "grades": [
  {
   "id": "k6",
   "areas": [
    {
     "id": "sks-ph-k6-licht",
     "title": "Schatten und Bilder untersuchen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k6-licht-lichtquellen",
       "title": "Lichtquellen und beleuchtete Körper",
       "keywords": [
        "Lichtquelle",
        "beleuchtet"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-lichtdurchlaessigkeit",
       "title": "Lichtdurchlässigkeit von Stoffen",
       "keywords": [
        "Lichtdurchlässig",
        "Transparent"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-lichtausbreitung",
       "title": "Lichtausbreitung und Lichtstrahl",
       "keywords": [
        "Licht",
        "Strahl"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-schatten",
       "title": "Schatten und Halbschatten",
       "keywords": [
        "Schatten",
        "Halbschatten"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-finsternisse",
       "title": "Sonnen- und Mondfinsternisse",
       "keywords": [
        "Finsternis",
        "Mond",
        "Sonne"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-reflexion",
       "title": "Reflexion und ebener Spiegel",
       "keywords": [
        "Reflexion",
        "Spiegel",
        "Reflexionsgesetz"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-hohlspiegel",
       "title": "Hohlspiegel",
       "keywords": [
        "Hohlspiegel"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-brechung",
       "title": "Brechung und Brechungsgesetz",
       "keywords": [
        "Brechung",
        "Brechungsgesetz"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-sammellinse",
       "title": "Sammellinse, Brennpunkt und Brennweite",
       "keywords": [
        "Sammellinse",
        "Brennweite",
        "Brennpunkt"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-bildkonstruktion",
       "title": "Lage und Größe von Bildern zeichnerisch ermitteln",
       "keywords": [
        "Bild",
        "Konstruktion",
        "Sammellinse"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-optische-geraete",
       "title": "Einfache optische Geräte (Lupe, Brille, Fotoapparat)",
       "keywords": [
        "Lupe",
        "Brille",
        "Fotoapparat"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-fernrohr",
       "title": "Fernrohr und Mikroskop",
       "keywords": [
        "Fernrohr",
        "Mikroskop"
       ]
      },
      {
       "id": "sks-ph-rs-k6-licht-auge",
       "title": "Auge und Sehvorgang",
       "keywords": [
        "Auge",
        "Sehen",
        "Bildentstehung"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k6-bew6",
     "title": "Bewegungen von Körpern beschreiben und messen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k6-bew6-bewegungsarten",
       "title": "Bewegung, Ruhe und Bahnformen",
       "keywords": [
        "Bewegung",
        "Bahnform",
        "Kreisbewegung"
       ]
      },
      {
       "id": "sks-ph-rs-k6-bew6-geschwindigkeit",
       "title": "Geschwindigkeit berechnen",
       "keywords": [
        "Geschwindigkeit",
        "Weg",
        "Zeit"
       ]
      },
      {
       "id": "sks-ph-rs-k6-bew6-weg-zeit",
       "title": "Weg-Zeit-Diagramme",
       "keywords": [
        "Diagramm",
        "Weg",
        "Zeit"
       ]
      },
      {
       "id": "sks-ph-rs-k6-bew6-durchschnitt",
       "title": "Gleichförmige und ungleichförmige Bewegung, Durchschnittsgeschwindigkeit",
       "keywords": [
        "Durchschnittsgeschwindigkeit",
        "ungleichförmig"
       ]
      },
      {
       "id": "sks-ph-rs-k6-bew6-relativitaet",
       "title": "Relativität von Bewegungen und Größenordnungen",
       "keywords": [
        "Relativität",
        "Größenordnung"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k6-waerme6",
     "title": "Wärmeübergänge ermitteln und beeinflussen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k6-waerme6-temperatur",
       "title": "Temperatur und Celsiusskala",
       "keywords": [
        "Temperatur",
        "Thermometer",
        "Celsius"
       ]
      },
      {
       "id": "sks-ph-rs-k6-waerme6-messreihe",
       "title": "Temperaturänderungen messen und darstellen",
       "keywords": [
        "Messreihe",
        "Diagramm"
       ]
      },
      {
       "id": "sks-ph-rs-k6-waerme6-waermeuebertragung",
       "title": "Wärmeleitung, Wärmeströmung, Wärmestrahlung",
       "keywords": [
        "Wärmeleitung",
        "Wärmeströmung",
        "Wärmestrahlung"
       ]
      },
      {
       "id": "sks-ph-rs-k6-waerme6-waermedaemmung",
       "title": "Wärmedämmung",
       "keywords": [
        "Wärmedämmung",
        "Dämmstoff"
       ]
      },
      {
       "id": "sks-ph-rs-k6-waerme6-waermequellen",
       "title": "Wärmequellen und ihre Nutzung",
       "keywords": [
        "Wärmequelle"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "k7",
   "areas": [
    {
     "id": "sks-ph-k7-kraefte",
     "title": "Kräfte und ihre Wirkungen beobachten und vorhersagen (Teil 1)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k7-kraefte-masse-volumen",
       "title": "Masse und Volumen",
       "keywords": [
        "Masse",
        "Volumen"
       ]
      },
      {
       "id": "sks-ph-rs-k7-kraefte-dichte",
       "title": "Dichte",
       "keywords": [
        "Dichte"
       ]
      },
      {
       "id": "sks-ph-rs-k7-kraefte-kraft",
       "title": "Kraft und ihre Wirkungen",
       "keywords": [
        "Kraft",
        "Newton"
       ]
      },
      {
       "id": "sks-ph-rs-k7-kraefte-verformung-feder",
       "title": "Elastische Verformung und Federkraft",
       "keywords": [
        "Feder",
        "Hooke",
        "elastisch"
       ]
      },
      {
       "id": "sks-ph-rs-k7-kraefte-gewichtskraft",
       "title": "Gewichtskraft und Masse",
       "keywords": [
        "Gewichtskraft",
        "Ortsfaktor"
       ]
      },
      {
       "id": "sks-ph-rs-k7-kraefte-kraefte-zusammensetzen",
       "title": "Kräfte als Vektoren, Resultierende und Teilkräfte",
       "keywords": [
        "Resultierende",
        "Teilkraft",
        "Gleichgewicht"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k7-energie",
     "title": "Energien und Arbeiten bilanzieren (Teil 1: Energieformen, Leistung, Wirkungsgrad)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k7-energie-energieformen",
       "title": "Energieformen und Energiewandler",
       "keywords": [
        "Energie",
        "Wandler"
       ]
      },
      {
       "id": "sks-ph-rs-k7-energie-umwandlung",
       "title": "Energieumwandlung, -übertragung und -entwertung",
       "keywords": [
        "Umwandlung",
        "Entwertung"
       ]
      },
      {
       "id": "sks-ph-rs-k7-energie-leistung",
       "title": "Leistung in der Mechanik",
       "keywords": [
        "Leistung",
        "Watt"
       ]
      },
      {
       "id": "sks-ph-rs-k7-energie-wirkungsgrad",
       "title": "Energiebilanz und Wirkungsgrad",
       "keywords": [
        "Wirkungsgrad",
        "Energiebilanz"
       ]
      },
      {
       "id": "sks-ph-rs-k7-energie-hebel",
       "title": "Hebelgesetz",
       "keywords": [
        "Hebel",
        "Hebelgesetz"
       ]
      },
      {
       "id": "sks-ph-rs-k7-energie-goldene-regel",
       "title": "Flaschenzug, Kraftwandler und Goldene Regel der Mechanik",
       "keywords": [
        "Flaschenzug",
        "Goldene Regel",
        "Kraftwandler"
       ]
      },
      {
       "id": "sks-ph-rs-k7-energie-energiesparen",
       "title": "Energie sparen und technische Lösungen vergleichen",
       "keywords": [
        "Energieeinsparung"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k7-elektrik",
     "title": "Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 1: Grundlagen)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k7-elektrik-stromkreis",
       "title": "Stromkreis und Schaltsymbole",
       "keywords": [
        "Stromkreis",
        "Schaltsymbol"
       ]
      },
      {
       "id": "sks-ph-rs-k7-elektrik-leiter-elektronen",
       "title": "Leiter, Nichtleiter und Stromleitung",
       "keywords": [
        "Leiter",
        "Isolator",
        "Elektronen"
       ]
      },
      {
       "id": "sks-ph-rs-k7-elektrik-ladung",
       "title": "Elektrische Ladung und Ausgleich",
       "keywords": [
        "Ladung",
        "Elektrostatik"
       ]
      },
      {
       "id": "sks-ph-rs-k7-elektrik-felder",
       "title": "Magnetische Kräfte und Feldlinienbilder",
       "keywords": [
        "Magnet",
        "Feldlinien"
       ]
      },
      {
       "id": "sks-ph-rs-k7-elektrik-stromstaerke",
       "title": "Stromstärke",
       "keywords": [
        "Stromstärke",
        "Ampere"
       ]
      },
      {
       "id": "sks-ph-rs-k7-elektrik-spannung",
       "title": "Spannung und Stromfluss",
       "keywords": [
        "Spannung",
        "Volt"
       ]
      },
      {
       "id": "sks-ph-rs-k7-elektrik-messen",
       "title": "Strom und Spannung messen",
       "keywords": [
        "Amperemeter",
        "Voltmeter"
       ]
      },
      {
       "id": "sks-ph-rs-k7-elektrik-wirkungen",
       "title": "Wirkungen des Stroms und technische Anwendungen",
       "keywords": [
        "Klingel",
        "Wirkung"
       ]
      },
      {
       "id": "sks-ph-rs-k7-elektrik-elektromotor",
       "title": "Elektromotor (elektromotorisches Prinzip)",
       "keywords": [
        "Elektromotor"
       ]
      },
      {
       "id": "sks-ph-rs-k7-elektrik-sicherheit",
       "title": "Gefahren und Schutzmaßnahmen",
       "keywords": [
        "Kurzschluss",
        "Sicherheit"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "k8",
   "areas": [
    {
     "id": "sks-ph-k8-kraefte",
     "title": "Kräfte und ihre Wirkungen beobachten und vorhersagen (Teil 2: Druck und Auftrieb)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k8-kraefte-druck",
       "title": "Druck und Auflagedruck",
       "keywords": [
        "Druck",
        "Auflagedruck"
       ]
      },
      {
       "id": "sks-ph-rs-k8-kraefte-schweredruck",
       "title": "Schweredruck und Hydraulik",
       "keywords": [
        "Schweredruck",
        "Hydraulik",
        "Pascal"
       ]
      },
      {
       "id": "sks-ph-rs-k8-kraefte-luftdruck",
       "title": "Luftdruck und Gasdruck",
       "keywords": [
        "Luftdruck",
        "Gasdruck"
       ]
      },
      {
       "id": "sks-ph-rs-k8-kraefte-auftrieb-statisch",
       "title": "Statischer Auftrieb, Schwimmen und Sinken",
       "keywords": [
        "Auftrieb",
        "Schwimmen",
        "Sinken",
        "Archimedes"
       ]
      },
      {
       "id": "sks-ph-rs-k8-kraefte-auftrieb-ballon",
       "title": "Auftrieb in Gasen (Ballon)",
       "keywords": [
        "Ballon",
        "Dichte",
        "Auftrieb"
       ]
      },
      {
       "id": "sks-ph-rs-k8-kraefte-auftrieb-dynamisch",
       "title": "Dynamischer Auftrieb und Fliegen",
       "keywords": [
        "Auftrieb",
        "Tragfläche",
        "Fliegen"
       ]
      },
      {
       "id": "sks-ph-rs-k8-kraefte-messabweichung",
       "title": "Messabweichungen erkennen",
       "keywords": [
        "Messabweichung",
        "Messfehler"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k8-energie",
     "title": "Energien und Arbeiten bilanzieren (Teil 2: Arbeit, Lage- und Bewegungsenergie)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k8-energie-arbeit",
       "title": "Mechanische Arbeit und Energie",
       "keywords": [
        "Arbeit",
        "Energie",
        "Joule"
       ]
      },
      {
       "id": "sks-ph-rs-k8-energie-epot-ekin",
       "title": "Potentielle und kinetische Energie",
       "keywords": [
        "potentielle Energie",
        "kinetische Energie"
       ]
      },
      {
       "id": "sks-ph-rs-k8-energie-energieerhaltung",
       "title": "Energieerhaltungssatz der Mechanik",
       "keywords": [
        "Energieerhaltung",
        "Mechanik"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k8-waerme78",
     "title": "Wärmewirkungen erklären und Wärmeaustauschprozesse bilanzieren",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k8-waerme78-teilchenmodell",
       "title": "Teilchenmodell",
       "keywords": [
        "Teilchenmodell",
        "Diffusion"
       ]
      },
      {
       "id": "sks-ph-rs-k8-waerme78-ausdehnung",
       "title": "Längen- und Volumenänderung bei Erwärmung",
       "keywords": [
        "Ausdehnung",
        "Wärmeausdehnung"
       ]
      },
      {
       "id": "sks-ph-rs-k8-waerme78-anomalie",
       "title": "Anomalie des Wassers",
       "keywords": [
        "Anomalie",
        "Dichtemaximum"
       ]
      },
      {
       "id": "sks-ph-rs-k8-waerme78-aggregatzustaende",
       "title": "Aggregatzustände und ihre Änderungen",
       "keywords": [
        "Aggregatzustand",
        "Schmelzen",
        "Sieden"
       ]
      },
      {
       "id": "sks-ph-rs-k8-waerme78-waerme-energie",
       "title": "Wärme und thermische Energie",
       "keywords": [
        "Wärme",
        "thermische Energie"
       ]
      },
      {
       "id": "sks-ph-rs-k8-waerme78-waermekapazitaet",
       "title": "Spezifische Wärmekapazität und Grundgleichung der Wärmelehre",
       "keywords": [
        "Wärmekapazität",
        "Mischungstemperatur"
       ]
      },
      {
       "id": "sks-ph-rs-k8-waerme78-wetter",
       "title": "Wetterphänomene (Nebel, Schnee, Hagel)",
       "keywords": [
        "Wetter",
        "Nebel",
        "Hagel"
       ]
      },
      {
       "id": "sks-ph-rs-k8-waerme78-treibhaus",
       "title": "Treibhauseffekt und Klima",
       "keywords": [
        "Treibhauseffekt",
        "Klima"
       ]
      },
      {
       "id": "sks-ph-rs-k8-waerme78-kuehlschrank",
       "title": "Kühlschrank und Wärmepumpe",
       "keywords": [
        "Kühlschrank",
        "Wärmepumpe",
        "Hauptsätze"
       ]
      },
      {
       "id": "sks-ph-rs-k8-waerme78-motor-perpetuum",
       "title": "Otto-/Dieselmotor und Perpetuum mobile",
       "keywords": [
        "Motor",
        "Perpetuum mobile"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k8-elektrik",
     "title": "Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 2: Widerstand, Schaltungen)",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k8-elektrik-widerstand",
       "title": "Elektrischer Widerstand",
       "keywords": [
        "Widerstand",
        "Ohm"
       ]
      },
      {
       "id": "sks-ph-rs-k8-elektrik-widerstandsgesetz",
       "title": "Widerstandsgesetz",
       "keywords": [
        "Widerstandsgesetz",
        "spezifischer Widerstand"
       ]
      },
      {
       "id": "sks-ph-rs-k8-elektrik-ohm",
       "title": "Ohmsches Gesetz",
       "keywords": [
        "Ohm",
        "U=R·I"
       ]
      },
      {
       "id": "sks-ph-rs-k8-elektrik-kennlinie",
       "title": "I(U)-Kennlinie und Messwertauswertung",
       "keywords": [
        "Kennlinie",
        "Messreihe"
       ]
      },
      {
       "id": "sks-ph-rs-k8-elektrik-reihenschaltung",
       "title": "Reihenschaltung",
       "keywords": [
        "Reihenschaltung"
       ]
      },
      {
       "id": "sks-ph-rs-k8-elektrik-parallelschaltung",
       "title": "Parallelschaltung",
       "keywords": [
        "Parallelschaltung"
       ]
      },
      {
       "id": "sks-ph-rs-k8-elektrik-leistung-arbeit",
       "title": "Elektrische Leistung und Arbeit",
       "keywords": [
        "Leistung",
        "Arbeit",
        "P=U·I"
       ]
      },
      {
       "id": "sks-ph-rs-k8-elektrik-spannungsquellen",
       "title": "Spannungsquellen (Leerlauf-/Klemmspannung)",
       "keywords": [
        "Spannungsquelle",
        "Klemmspannung"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "k9",
   "areas": [
    {
     "id": "sks-ph-k9-bew",
     "title": "Bewegungen von Körpern untersuchen, beschreiben und vorhersagen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k9-bew-punktmasse",
       "title": "Modell Punktmasse und Bezugssystem",
       "keywords": [
        "Punktmasse",
        "Bezugssystem"
       ]
      },
      {
       "id": "sks-ph-rs-k9-bew-bewegungsarten",
       "title": "Bahnform und Bewegungsart, gleichförmige Bewegung",
       "keywords": [
        "Bewegungsart",
        "Bahnform",
        "gleichförmig"
       ]
      },
      {
       "id": "sks-ph-rs-k9-bew-beschleunigung",
       "title": "Beschleunigung und gleichmäßig beschleunigte Bewegung",
       "keywords": [
        "Beschleunigung"
       ]
      },
      {
       "id": "sks-ph-rs-k9-bew-diagramme",
       "title": "Bewegungsdiagramme (s-t, v-t)",
       "keywords": [
        "Diagramm",
        "s-t",
        "v-t"
       ]
      },
      {
       "id": "sks-ph-rs-k9-bew-freier-fall",
       "title": "Freier Fall und Gravitationskraft als beschleunigende Kraft",
       "keywords": [
        "Freier Fall",
        "Fallbeschleunigung"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k9-eenergie",
     "title": "Bereitstellung und Übertragung elektrischer Energie untersuchen und vergleichen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k9-eenergie-versorgung",
       "title": "Energieumwandlung und Kraftwerke",
       "keywords": [
        "Kraftwerk",
        "Energieversorgung"
       ]
      },
      {
       "id": "sks-ph-rs-k9-eenergie-induktion",
       "title": "Elektromagnetische Induktion",
       "keywords": [
        "Induktion",
        "Induktionsspannung"
       ]
      },
      {
       "id": "sks-ph-rs-k9-eenergie-generator",
       "title": "Generator",
       "keywords": [
        "Generator"
       ]
      },
      {
       "id": "sks-ph-rs-k9-eenergie-transformator",
       "title": "Transformator und Hochspannung",
       "keywords": [
        "Transformator",
        "Übersetzungsverhältnis",
        "Hochspannung"
       ]
      },
      {
       "id": "sks-ph-rs-k9-eenergie-netz",
       "title": "Energieverteilung",
       "keywords": [
        "Netz",
        "Energieverteilung"
       ]
      },
      {
       "id": "sks-ph-rs-k9-eenergie-wirkungsgrad",
       "title": "Wirkungsgrad von Kraftwerken",
       "keywords": [
        "Wirkungsgrad",
        "Energieflussdiagramm"
       ]
      },
      {
       "id": "sks-ph-rs-k9-eenergie-erneuerbar",
       "title": "Erneuerbare Energien, Wind und Sonne",
       "keywords": [
        "Erneuerbar",
        "Windkraft",
        "Nachhaltigkeit"
       ]
      },
      {
       "id": "sks-ph-rs-k9-eenergie-halbleiter",
       "title": "Halbleiter und pn-Übergang",
       "keywords": [
        "Halbleiter",
        "Dotierung",
        "pn-Übergang"
       ]
      },
      {
       "id": "sks-ph-rs-k9-eenergie-halbleiterdiode",
       "title": "Halbleiterdiode und LED",
       "keywords": [
        "Diode",
        "LED"
       ]
      },
      {
       "id": "sks-ph-rs-k9-eenergie-solarzelle",
       "title": "Solarzelle und Solarmodul",
       "keywords": [
        "Solarzelle",
        "Fotovoltaik"
       ]
      },
      {
       "id": "sks-ph-rs-k9-eenergie-energiespeicher",
       "title": "Energiespeicher",
       "keywords": [
        "Energiespeicher"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "k10",
   "areas": [
    {
     "id": "sks-ph-k10-bew",
     "title": "Bewegungen von Körpern untersuchen, beschreiben und vorhersagen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k10-bew-gravitation",
       "title": "Gravitationsgesetz",
       "keywords": [
        "Gravitation",
        "Anziehung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-bew-newton",
       "title": "Newton’sche Gesetze im Überblick und Wechselwirkungsgesetz",
       "keywords": [
        "Newton",
        "Wechselwirkung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-bew-traegheit",
       "title": "Trägheitsgesetz",
       "keywords": [
        "Trägheit",
        "Masse"
       ]
      },
      {
       "id": "sks-ph-rs-k10-bew-grundgesetz",
       "title": "Newton’sches Grundgesetz F = m·a",
       "keywords": [
        "F=ma",
        "Kraft",
        "Beschleunigung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-bew-reibung",
       "title": "Bewegungen unter Reibungskräften",
       "keywords": [
        "Reibung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-bew-strassenverkehr",
       "title": "Bremsen und Sicherheit im Straßenverkehr",
       "keywords": [
        "Bremsweg",
        "Sicherheit"
       ]
      },
      {
       "id": "sks-ph-rs-k10-bew-weltbild",
       "title": "Galilei, Newton und das physikalische Weltbild",
       "keywords": [
        "Galilei",
        "Newton",
        "Weltbild"
       ]
      },
      {
       "id": "sks-ph-rs-k10-bew-radialkraft",
       "title": "Radialkraft und Kreisbewegung",
       "keywords": [
        "Radialkraft",
        "Zentripetalkraft"
       ]
      },
      {
       "id": "sks-ph-rs-k10-bew-reibungsarbeit",
       "title": "Reibungsarbeit und Energieentwertung",
       "keywords": [
        "Reibungsarbeit",
        "Energieentwertung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-bew-energie-voraussage",
       "title": "Bewegungsabläufe mit dem Energieerhaltungssatz voraussagen",
       "keywords": [
        "Energieerhaltung",
        "Voraussage"
       ]
      },
      {
       "id": "sks-ph-rs-k10-bew-chaos",
       "title": "Ordnung und Chaos bei Bewegungen",
       "keywords": [
        "Chaos",
        "Voraussagbarkeit"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k10-strahlung",
     "title": "Wirkungen von Strahlung untersuchen und bewerten",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k10-strahlung-atommodell",
       "title": "Modell Atom",
       "keywords": [
        "Atom",
        "Atommodell"
       ]
      },
      {
       "id": "sks-ph-rs-k10-strahlung-em-spektrum",
       "title": "Elektromagnetisches Spektrum",
       "keywords": [
        "EM-Spektrum",
        "Infrarot",
        "UV",
        "Röntgen"
       ]
      },
      {
       "id": "sks-ph-rs-k10-strahlung-hertz-wellen",
       "title": "Hertz’sche Wellen (Mikrowellen, Mobilfunk, WLAN)",
       "keywords": [
        "Hertzsche Wellen",
        "Mobilfunk",
        "WLAN"
       ]
      },
      {
       "id": "sks-ph-rs-k10-strahlung-informationsuebertragung",
       "title": "Informationsübertragung mit Strahlung",
       "keywords": [
        "Radio",
        "Antenne",
        "Information"
       ]
      },
      {
       "id": "sks-ph-rs-k10-strahlung-radioaktivitaet",
       "title": "Natürliche Radioaktivität",
       "keywords": [
        "Radioaktivität",
        "radioaktive Stoffe"
       ]
      },
      {
       "id": "sks-ph-rs-k10-strahlung-strahlungsarten",
       "title": "Alpha-, Beta-, Gamma-Strahlung",
       "keywords": [
        "Alpha",
        "Beta",
        "Gamma",
        "Durchdringung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-strahlung-kernzerfall",
       "title": "Kernzerfall und Halbwertszeit",
       "keywords": [
        "Kernzerfall",
        "Halbwertszeit",
        "Kernspaltung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-strahlung-zerfallsgleichung",
       "title": "Zerfallsgleichungen aufstellen",
       "keywords": [
        "Zerfallsgleichung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-strahlung-wirkungen-risiken",
       "title": "Wirkungen von Strahlung: Ionisation, thermische Wirkung, Risiken",
       "keywords": [
        "Ionisation",
        "Strahlenschutz"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k10-schall",
     "title": "Eigenschaften der Schallausbreitung nutzen",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k10-schall-kenngroessen",
       "title": "Kenngrößen von Schwingungen: Amplitude, Periode, Frequenz",
       "keywords": [
        "Amplitude",
        "Periodendauer",
        "Frequenz"
       ]
      },
      {
       "id": "sks-ph-rs-k10-schall-schwingungen",
       "title": "Entstehen mechanischer Schwingungen (Pendel, Feder)",
       "keywords": [
        "Schwingung",
        "Pendel",
        "Feder"
       ]
      },
      {
       "id": "sks-ph-rs-k10-schall-wellen",
       "title": "Wellen und Wellengeschwindigkeit",
       "keywords": [
        "Welle",
        "Wellengeschwindigkeit"
       ]
      },
      {
       "id": "sks-ph-rs-k10-schall-resonanz",
       "title": "Erzwungene Schwingung und Resonanz",
       "keywords": [
        "Resonanz"
       ]
      },
      {
       "id": "sks-ph-rs-k10-schall-schallentstehung",
       "title": "Schallerzeugung und Schallquellen",
       "keywords": [
        "Schall",
        "Schallquelle"
       ]
      },
      {
       "id": "sks-ph-rs-k10-schall-schallausbreitung",
       "title": "Schallausbreitung (Reflexion, Beugung, Interferenz, Absorption)",
       "keywords": [
        "Schallwelle",
        "Reflexion",
        "Absorption"
       ]
      },
      {
       "id": "sks-ph-rs-k10-schall-schallgeschwindigkeit",
       "title": "Schallgeschwindigkeit",
       "keywords": [
        "Schallgeschwindigkeit"
       ]
      },
      {
       "id": "sks-ph-rs-k10-schall-laerm",
       "title": "Hörbereiche, Lautstärke, Lärm und Lärmschutz",
       "keywords": [
        "Lärm",
        "Schallpegel",
        "Lärmschutz"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k10-optik",
     "title": "Optische Phänomene beschreiben und mit verschiedenen Modellen erklären",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k10-optik-lichtentstehung",
       "title": "Lichtentstehung, kontinuierliches Spektrum und Linienspektrum",
       "keywords": [
        "Lichtentstehung",
        "Linienspektrum"
       ]
      },
      {
       "id": "sks-ph-rs-k10-optik-strahl-welle",
       "title": "Licht als Strahl und als Welle",
       "keywords": [
        "Strahl",
        "Welle",
        "Lichtmodell"
       ]
      },
      {
       "id": "sks-ph-rs-k10-optik-brechungsgesetz",
       "title": "Brechungsgesetz",
       "keywords": [
        "Brechungsgesetz",
        "Brechung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-optik-totalreflexion",
       "title": "Totalreflexion und Lichtleitkabel",
       "keywords": [
        "Totalreflexion",
        "Grenzwinkel"
       ]
      },
      {
       "id": "sks-ph-rs-k10-optik-interferenz-beugung",
       "title": "Interferenz und Beugung",
       "keywords": [
        "Interferenz",
        "Beugung",
        "Gitter"
       ]
      },
      {
       "id": "sks-ph-rs-k10-optik-wellenlaenge",
       "title": "Wellenlänge, Frequenz und c = λ·f",
       "keywords": [
        "Wellenlänge",
        "Frequenz",
        "Lichtgeschwindigkeit"
       ]
      },
      {
       "id": "sks-ph-rs-k10-optik-lichtgeschwindigkeit",
       "title": "Lichtgeschwindigkeit",
       "keywords": [
        "Lichtgeschwindigkeit",
        "Lichtjahr"
       ]
      },
      {
       "id": "sks-ph-rs-k10-optik-dispersion",
       "title": "Dispersion und Spektrum",
       "keywords": [
        "Dispersion",
        "Spektrum",
        "Prisma"
       ]
      },
      {
       "id": "sks-ph-rs-k10-optik-farben",
       "title": "Körperfarben und Farbmischung",
       "keywords": [
        "Farben",
        "Farbfilter",
        "Farbmischung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-optik-polarisation",
       "title": "Polarisation",
       "keywords": [
        "Polarisation"
       ]
      },
      {
       "id": "sks-ph-rs-k10-optik-naturphaenomene",
       "title": "Natürliche optische Phänomene (z. B. Regenbogen)",
       "keywords": [
        "Regenbogen",
        "Halo"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k10-exp",
     "title": "Experimente planen, durchführen und auswerten",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k10-exp-planung",
       "title": "Experimente planen",
       "keywords": [
        "Versuch",
        "Planung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-exp-hypothese-variablen",
       "title": "Fragestellung, Hypothese und Variablen",
       "keywords": [
        "Hypothese",
        "Variable"
       ]
      },
      {
       "id": "sks-ph-rs-k10-exp-durchfuehrung",
       "title": "Durchführen und Messen",
       "keywords": [
        "Praktikum",
        "Messung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-exp-protokoll",
       "title": "Protokollieren",
       "keywords": [
        "Protokoll"
       ]
      },
      {
       "id": "sks-ph-rs-k10-exp-auswertung",
       "title": "Auswertung und Diagramme",
       "keywords": [
        "Auswertung",
        "Diagramm"
       ]
      },
      {
       "id": "sks-ph-rs-k10-exp-messabweichungen",
       "title": "Zufällige und systematische Messabweichungen",
       "keywords": [
        "Messabweichung",
        "Fehler"
       ]
      }
     ]
    },
    {
     "id": "sks-ph-k10-digital",
     "title": "Experimente mit digitalen Werkzeugen planen, durchführen und auswerten",
     "ustd": null,
     "topics": [
      {
       "id": "sks-ph-rs-k10-digital-signal-eva",
       "title": "Signalaufnahme, -übertragung und -ausgabe (EVA-Prinzip)",
       "keywords": [
        "EVA",
        "analog",
        "digital"
       ]
      },
      {
       "id": "sks-ph-rs-k10-digital-sensoren",
       "title": "Sensoren und elektrisches Messen nichtelektrischer Größen",
       "keywords": [
        "Sensor",
        "Messen"
       ]
      },
      {
       "id": "sks-ph-rs-k10-digital-thermistor",
       "title": "Thermistor (NTC/PTC)",
       "keywords": [
        "NTC",
        "PTC",
        "Thermistor"
       ]
      },
      {
       "id": "sks-ph-rs-k10-digital-signalausgabe",
       "title": "Signalausgabe: Bild und Pixel",
       "keywords": [
        "Pixel",
        "Fernsehen"
       ]
      },
      {
       "id": "sks-ph-rs-k10-digital-kalibrierung",
       "title": "Kalibrierung von Messgeräten und Sensoren",
       "keywords": [
        "Kalibrierung"
       ]
      },
      {
       "id": "sks-ph-rs-k10-digital-videoanalyse",
       "title": "Messwerterfassung und Videoanalyse",
       "keywords": [
        "Videoanalyse",
        "Messwerterfassung"
       ]
      }
     ]
    }
   ]
  }
 ]
}
```

### Mappings

```json
{
 "sks-ph-rs-k6-licht-lichtquellen": {"sources":["physik-klasse-6:ph-k6-lb1-lichtquellen"],"note":"Lichtquellen/beleuchtete Körper."},
 "sks-ph-rs-k6-licht-lichtdurchlaessigkeit": {"sources":["physik-klasse-6:ph-k6-lb1-lichtdurchlaessigkeit"],"note":"Im Lehrplan als Experiment genannt."},
 "sks-ph-rs-k6-licht-lichtausbreitung": {"sources":["physik-klasse-6:ph-k6-lb1-ausbreitung","physik-klasse-6:ph-k6-lb1-lichtstrahl"],"note":"Modell Lichtstrahl, geradlinige Ausbreitung."},
 "sks-ph-rs-k6-licht-schatten": {"sources":["physik-klasse-6:ph-k6-lb1-schatten","physik-klasse-6:ph-k6-lb1-kernschatten","physik-klasse-6:ph-k6-lb1-lampenposition"],"note":"Lage von Schatten ermitteln; Kern-/Halbschatten."},
 "sks-ph-rs-k6-licht-finsternisse": {"sources":["physik-klasse-6:ph-k6-lb1-sonne-mond-erde","physik-klasse-10:ph-k10-lb2-mond"],"note":"Zweite Quelle aus Gym K10 (Mond und Finsternisse, nur Teil Finsternisse); Vorsicht: K10-Niveau, ggf. nur einfache Aufgaben."},
 "sks-ph-rs-k6-licht-reflexion": {"sources":["physik-klasse-6:ph-k6-lb1-spiegel","physik-klasse-6:ph-k6-lb1-winkelspiegel"],"note":"Reflexionsgesetz, ebener Spiegel; Winkelspiegel/Periskop als Anwendung (Spiegel im Straßenverkehr: Bewerten)."},
 "sks-ph-rs-k6-licht-hohlspiegel": {"sources":[],"note":"Kein Gym-Master zu Hohlspiegeln gefunden."},
 "sks-ph-rs-k6-licht-brechung": {"sources":["physik-klasse-6:ph-k6-lb1-brechung"],"note":"Brechung/Prisma; in Kl. 6 qualitativ, quantitativ siehe Kl. 10 Optik."},
 "sks-ph-rs-k6-licht-sammellinse": {"sources":["physik-klasse-6:ph-k6-lb1-sammellinse"],"note":"Brennweite bestimmen (Experiment im Lehrplan)."},
 "sks-ph-rs-k6-licht-bildkonstruktion": {"sources":["physik-klasse-10:ph-k10-lb3-linse"],"note":"Quelle aus Gym K10 (Sammellinse, Bildkonstruktion); Vorsicht: K10-Niveau, Rechenanteile ggf. weglassen."},
 "sks-ph-rs-k6-licht-optische-geraete": {"sources":["physik-klasse-6:ph-k6-lb1-optische-geraete","physik-klasse-6:ph-k6-lb1-digitalbild"],"note":"Lupe/Brille/Fotoapparat; digitale Bildentstehung ergänzt Fotoapparat."},
 "sks-ph-rs-k6-licht-fernrohr": {"sources":["physik-klasse-10:ph-k10-lbw-fernrohr","physik-klasse-10:ph-k10-lbw-teleskop"],"note":"Quelle Gym K10 (Wahlbereich Fernrohre); Mikroskop nicht abgedeckt; Vorsicht: Niveau."},
 "sks-ph-rs-k6-licht-auge": {"sources":["physik-klasse-6:ph-k6-lbw-auge","physik-klasse-6:ph-k6-lbw-sehen"],"note":"Bildentstehung im Auge; Sehfehler."},
 "sks-ph-rs-k6-bew6-bewegungsarten": {"sources":["physik-klasse-6:ph-k6-lb2-bewegungsarten"],"note":"Bahnformen (gerade, Kreis, Schwingung)."},
 "sks-ph-rs-k6-bew6-geschwindigkeit": {"sources":["physik-klasse-6:ph-k6-lb2-geschwindigkeit","physik-klasse-6:ph-k6-lb2-einheiten"],"note":"v = s/t, Einheiten."},
 "sks-ph-rs-k6-bew6-weg-zeit": {"sources":["physik-klasse-6:ph-k6-lb2-wegzeit"],"note":"Weg und Zeit aus Diagrammen ermitteln."},
 "sks-ph-rs-k6-bew6-durchschnitt": {"sources":[],"note":"Kein Gym-Master für Augenblicks-/Durchschnittsgeschwindigkeit."},
 "sks-ph-rs-k6-bew6-relativitaet": {"sources":[],"note":"Kein Master (Gym Jgst. 11 Relativität ist tabu)."},
 "sks-ph-rs-k6-waerme6-temperatur": {"sources":["physik-klasse-6:ph-k6-lb3-thermometer"],"note":"Thermometer ablesen/verwenden."},
 "sks-ph-rs-k6-waerme6-messreihe": {"sources":["physik-klasse-6:ph-k6-lb3-messreihe"],"note":"Nichtproportionale Zusammenhänge in Diagrammen."},
 "sks-ph-rs-k6-waerme6-waermeuebertragung": {"sources":["physik-klasse-8:ph-k8-lb2-leitung"],"note":"Quelle Gym K8; Niveau Kl. 6 durch Aufgabenwahl (qualitativ)."},
 "sks-ph-rs-k6-waerme6-waermedaemmung": {"sources":["physik-klasse-6:ph-k6-lbw-daemmung","physik-klasse-6:ph-k6-lbw-daemmstoff"],"note":"Wärmedämmung begründen, Dämmstoffe vergleichen."},
 "sks-ph-rs-k6-waerme6-waermequellen": {"sources":[],"note":"Kein Gym-Master."},
 "sks-ph-rs-k7-kraefte-masse-volumen": {"sources":["physik-klasse-6:ph-k6-lb2-masse","physik-klasse-6:ph-k6-lb2-volumen"],"note":"Quelle Gym K6; im Sek-Lehrplan Teil der Größen in 7/8."},
 "sks-ph-rs-k7-kraefte-dichte": {"sources":["physik-klasse-6:ph-k6-lb2-dichte","physik-klasse-6:ph-k6-lb2-dichtestoffe"],"note":"Dichte aus Masse und Volumen; Stoffvergleich (Tafelwerk)."},
 "sks-ph-rs-k7-kraefte-kraft": {"sources":["physik-klasse-7:ph-k7-lb1-kraftbegriff"],"note":"Kraft aus Bewegungs-/Formänderung."},
 "sks-ph-rs-k7-kraefte-verformung-feder": {"sources":["physik-klasse-7:ph-k7-lb1-feder"],"note":"Verformung/Kraft; Experiment im Lehrplan."},
 "sks-ph-rs-k7-kraefte-gewichtskraft": {"sources":["physik-klasse-7:ph-k7-lb1-gewichtskraft"],"note":"Ortsabhängigkeit der Gewichtskraft."},
 "sks-ph-rs-k7-kraefte-kraefte-zusammensetzen": {"sources":["physik-klasse-7:ph-k7-lb1-kraefte","physik-klasse-10:ph-k10-lb1n-superposition"],"note":"Zweite Quelle Gym K10 (Kräftezusammensetzung, schiefe Ebene); Vorsicht HS: nur zeichnerisch/einfach."},
 "sks-ph-rs-k7-energie-energieformen": {"sources":["physik-klasse-7:ph-k7-lb3-energieformen","physik-klasse-7:ph-k7-lb3-energie"],"note":"Energieformen, Wandler."},
 "sks-ph-rs-k7-energie-umwandlung": {"sources":["physik-klasse-7:ph-k7-lb3-umwandlung"],"note":"Umwandlungsketten; Energieflussdiagramme."},
 "sks-ph-rs-k7-energie-leistung": {"sources":["physik-klasse-7:ph-k7-lb3-leistung"],"note":"P = E/t bzw. W/t."},
 "sks-ph-rs-k7-energie-wirkungsgrad": {"sources":["physik-klasse-7:ph-k7-lb3-wirkungsgrad"],"note":"Wirkungsgrad berechnen."},
 "sks-ph-rs-k7-energie-hebel": {"sources":["physik-klasse-7:ph-k7-lb1-hebel","physik-klasse-7:ph-k7-lbw-hebel"],"note":"Kraftumformende Einrichtung."},
 "sks-ph-rs-k7-energie-goldene-regel": {"sources":["physik-klasse-7:ph-k7-lbw-flasche","physik-klasse-7:ph-k7-lbw-kraftwandler"],"note":"Goldene Regel: Kraft gespart, Weg verlängert."},
 "sks-ph-rs-k7-energie-energiesparen": {"sources":["physik-klasse-7:ph-k7-lb3-sparen"],"note":"Bewerten: alternative Lösungen vergleichen."},
 "sks-ph-rs-k7-elektrik-stromkreis": {"sources":["physik-klasse-6:ph-k6-lb4-stromkreis","physik-klasse-6:ph-k6-lb4-symbole"],"note":"Quelle Gym K6."},
 "sks-ph-rs-k7-elektrik-leiter-elektronen": {"sources":["physik-klasse-6:ph-k6-lb4-leiter","physik-klasse-7:ph-k7-lb2-leitung"],"note":"Strom als Elektronenbewegung."},
 "sks-ph-rs-k7-elektrik-ladung": {"sources":["physik-klasse-7:ph-k7-lb1-elektrostatik"],"note":"Strom als Ausgleich von Ladungen."},
 "sks-ph-rs-k7-elektrik-felder": {"sources":["physik-klasse-7:ph-k7-lb1-magnet","physik-klasse-7:ph-k7-lb1-feldlinien"],"note":"Aus Feldlinienbildern Informationen entnehmen."},
 "sks-ph-rs-k7-elektrik-stromstaerke": {"sources":["physik-klasse-7:ph-k7-lb2-stromstaerke"],"note":"I."},
 "sks-ph-rs-k7-elektrik-spannung": {"sources":["physik-klasse-7:ph-k7-lb2-spannung","physik-klasse-7:ph-k7-lb2-strom"],"note":"Stromfluss auf Spannung zurückführen."},
 "sks-ph-rs-k7-elektrik-messen": {"sources":["physik-klasse-7:ph-k7-lb2-messen"],"note":"Messgeräte unter Anleitung."},
 "sks-ph-rs-k7-elektrik-wirkungen": {"sources":["physik-klasse-7:ph-k7-lbw-klingel"],"note":"Elektromagnet in der Klingel."},
 "sks-ph-rs-k7-elektrik-elektromotor": {"sources":[],"note":"Kein Master."},
 "sks-ph-rs-k7-elektrik-sicherheit": {"sources":["physik-klasse-6:ph-k6-lb4-gefahren"],"note":"Schutzmaßnahmen begründen."},
 "sks-ph-rs-k8-kraefte-druck": {"sources":["physik-klasse-8:ph-k8-lb1-druck","physik-klasse-8:ph-k8-lb1-fluide"],"note":"p = F/A."},
 "sks-ph-rs-k8-kraefte-schweredruck": {"sources":["physik-klasse-8:ph-k8-lb1-schweredruck","physik-klasse-8:ph-k8-lb1-hydraulik"],"note":"Hydraulik als Anwendung; Vorsicht HS: Rechenaufgaben vereinfacht."},
 "sks-ph-rs-k8-kraefte-luftdruck": {"sources":["physik-klasse-8:ph-k8-lb1-luftdruck","physik-klasse-8:ph-k8-lb1-gasdruck"],"note":"Luftdruck."},
 "sks-ph-rs-k8-kraefte-auftrieb-statisch": {"sources":["physik-klasse-8:ph-k8-lb1-auftrieb","physik-klasse-8:ph-k8-lb1-schwimmen"],"note":"Experiment Schwimmen/Sinken im Lehrplan."},
 "sks-ph-rs-k8-kraefte-auftrieb-ballon": {"sources":["physik-klasse-8:ph-k8-lbw-ballon","physik-klasse-8:ph-k8-lbw-ballondichte"],"note":"Anwendung statischer Auftrieb in Luft."},
 "sks-ph-rs-k8-kraefte-auftrieb-dynamisch": {"sources":["physik-klasse-7:ph-k7-lbw-fliegen","physik-klasse-7:ph-k7-lbw-auftrieb-dyn"],"note":"Quelle Gym K7 Wahlbereich."},
 "sks-ph-rs-k8-kraefte-messabweichung": {"sources":["physik-klasse-8:ph-k8-lb4-fehler"],"note":"Ursachen für Messabweichungen erkennen (Dichte-/Federversuche)."},
 "sks-ph-rs-k8-energie-arbeit": {"sources":[],"note":"Gym-Master dazu liegen nur in Jgst. 11 (tabu)."},
 "sks-ph-rs-k8-energie-epot-ekin": {"sources":[],"note":"Gym-Master dazu nur in Jgst. 11 (tabu); in Gym K7 nur qualitativ in Energieformen."},
 "sks-ph-rs-k8-energie-energieerhaltung": {"sources":[],"note":"Gym-Master nur in Jgst. 11 (tabu)."},
 "sks-ph-rs-k8-waerme78-teilchenmodell": {"sources":["physik-klasse-6:ph-k6-lb2-teilchenmodell","physik-klasse-6:ph-k6-lb2-diffusion","physik-klasse-6:ph-k6-lb3-teilchenbewegung"],"note":"Quelle Gym K6; Basis für Ausdehnung und Aggregatzustände."},
 "sks-ph-rs-k8-waerme78-ausdehnung": {"sources":["physik-klasse-6:ph-k6-lb3-ausdehnung"],"note":"Mit Teilchenmodell erklären."},
 "sks-ph-rs-k8-waerme78-anomalie": {"sources":["physik-klasse-6:ph-k6-lb3-anomalie"],"note":"Maßnahmen einschätzen (Bewerten)."},
 "sks-ph-rs-k8-waerme78-aggregatzustaende": {"sources":["physik-klasse-6:ph-k6-lb3-aggregate","physik-klasse-6:ph-k6-lb3-schmelzen","physik-klasse-8:ph-k8-lb2-umwandlungswaerme"],"note":"Umwandlungswärme (Gym K8) ergänzt, im Lehrplan nicht ausdrücklich genannt (Vorsicht HS)."},
 "sks-ph-rs-k8-waerme78-waerme-energie": {"sources":["physik-klasse-8:ph-k8-lb2-waerme","physik-klasse-8:ph-k8-lb2-thermisch"],"note":"Größe Wärme."},
 "sks-ph-rs-k8-waerme78-waermekapazitaet": {"sources":["physik-klasse-8:ph-k8-lb2-spezwaerme","physik-klasse-8:ph-k8-lb2-mischen"],"note":"Q = c·m·Δϑ; Mischungsaufgaben (Vorsicht HS: Mischung nur einfach)."},
 "sks-ph-rs-k8-waerme78-wetter": {"sources":[],"note":"Kein Master für Wetterphänomene."},
 "sks-ph-rs-k8-waerme78-treibhaus": {"sources":["physik-klasse-8:ph-k8-lb2-treibhaus","physik-klasse-8:ph-k8-lb2-klima"],"note":"Treibhaus auf Atmosphäre übertragen."},
 "sks-ph-rs-k8-waerme78-kuehlschrank": {"sources":["physik-klasse-8:ph-k8-lbw-kuehlschrank","physik-klasse-8:ph-k8-lbw-kaeltemaschine"],"note":"Hauptsätze qualitativ."},
 "sks-ph-rs-k8-waerme78-motor-perpetuum": {"sources":[],"note":"Kein Master."},
 "sks-ph-rs-k8-elektrik-widerstand": {"sources":["physik-klasse-8:ph-k8-lb3-widerstand","physik-klasse-6:ph-k6-lb4-widerstand","physik-klasse-8:ph-k8-lb3-bauelemente"],"note":"Einfluss des Widerstands berechnen."},
 "sks-ph-rs-k8-elektrik-widerstandsgesetz": {"sources":["physik-klasse-8:ph-k8-lb3-widerstandgesetz"],"note":"R = ρ·l/A; Vorsicht HS: nur einfache Einsetzaufgaben."},
 "sks-ph-rs-k8-elektrik-ohm": {"sources":["physik-klasse-7:ph-k7-lb2-ohm","physik-klasse-8:ph-k8-lb3-ohmgesetz"],"note":"Anwenden und berechnen."},
 "sks-ph-rs-k8-elektrik-kennlinie": {"sources":["physik-klasse-8:ph-k8-lb3-kennlinie","physik-klasse-8:ph-k8-lb4-messreihe"],"note":"Experiment im Lehrplan."},
 "sks-ph-rs-k8-elektrik-reihenschaltung": {"sources":["physik-klasse-7:ph-k7-lb2-reihe","physik-klasse-8:ph-k8-lb3-reihenschaltung","physik-klasse-6:ph-k6-lb4-reiheparallel"],"note":"Stromstärken/Spannungen berechnen."},
 "sks-ph-rs-k8-elektrik-parallelschaltung": {"sources":["physik-klasse-7:ph-k7-lb2-parallel","physik-klasse-8:ph-k8-lb3-parallelschaltung","physik-klasse-7:ph-k7-lbw-schaltungen"],"note":"Stromstärken/Spannungen berechnen."},
 "sks-ph-rs-k8-elektrik-leistung-arbeit": {"sources":[],"note":"Kein passender Master (ph-k7-lb3-leistung ist mechanische Leistung P = E/t und bereits in sks-ph-*-k7-energie-leistung gebunden)."},
 "sks-ph-rs-k8-elektrik-spannungsquellen": {"sources":[],"note":"Kein Master."},
 "sks-ph-rs-k9-bew-punktmasse": {"sources":[],"note":"Kein Master."},
 "sks-ph-rs-k9-bew-bewegungsarten": {"sources":["physik-klasse-9:ph-k9-lb3-gleichfoermig","physik-klasse-9:ph-k9-lb3-bewegung"],"note":"Bewegungen nach Bahnform/Bewegungsart ordnen."},
 "sks-ph-rs-k9-bew-beschleunigung": {"sources":["physik-klasse-9:ph-k9-lb3-beschleunigung"],"note":"Vorsicht HS: Rechnen mit a = Δv/Δt nur einfach."},
 "sks-ph-rs-k9-bew-diagramme": {"sources":["physik-klasse-9:ph-k9-lb3-diagramme"],"note":"Diagramme interpretieren."},
 "sks-ph-rs-k9-bew-freier-fall": {"sources":["physik-klasse-9:ph-k9-lb3-freiefall"],"note":"Gravitationskraft als beschleunigende Kraft."},
 "sks-ph-rs-k9-eenergie-versorgung": {"sources":["physik-klasse-9:ph-k9-lb2-versorgung","physik-klasse-9:ph-k9-lb2-kraftwerk"],"note":"Blockschaltbilder von Kraftwerken."},
 "sks-ph-rs-k9-eenergie-induktion": {"sources":["physik-klasse-9:ph-k9-lb2-induktion"],"note":"Entstehen einer Induktionsspannung."},
 "sks-ph-rs-k9-eenergie-generator": {"sources":["physik-klasse-9:ph-k9-lb2-generator"],"note":"Aufbau/Wirkungsweise."},
 "sks-ph-rs-k9-eenergie-transformator": {"sources":["physik-klasse-9:ph-k9-lb2-transformator"],"note":"Windungszahlen aus Spannungsverhältnis."},
 "sks-ph-rs-k9-eenergie-netz": {"sources":["physik-klasse-9:ph-k9-lb2-netz"],"note":"Transport elektrischer Energie."},
 "sks-ph-rs-k9-eenergie-wirkungsgrad": {"sources":["physik-klasse-9:ph-k9-lb2-wirkungsgrad"],"note":"Energieflussdiagramme, Wirkungsgrade bestimmen."},
 "sks-ph-rs-k9-eenergie-erneuerbar": {"sources":["physik-klasse-9:ph-k9-lb2-erneuerbar","physik-klasse-9:ph-k9-lbw-wind-sonne"],"note":"Windkraftwerk als exemplarisches Kraftwerk; Nachhaltigkeit bewerten."},
 "sks-ph-rs-k9-eenergie-halbleiter": {"sources":["physik-klasse-9:ph-k9-lb1-halbleiter","physik-klasse-9:ph-k9-lb1-elektronik"],"note":"Nur RS. Dotierung, Grenzschicht."},
 "sks-ph-rs-k9-eenergie-halbleiterdiode": {"sources":["physik-klasse-9:ph-k9-lb1-diode","physik-klasse-9:ph-k9-lb1-led"],"note":"Nur RS."},
 "sks-ph-rs-k9-eenergie-solarzelle": {"sources":["physik-klasse-9:ph-k9-lbw-solar"],"note":"Nur RS."},
 "sks-ph-rs-k9-eenergie-energiespeicher": {"sources":[],"note":"Kein Master. Nur RS."},
 "sks-ph-rs-k10-bew-gravitation": {"sources":["physik-klasse-10:ph-k10-lb2-gravitation"],"note":"Quelle Gym K10 (Kosmos). Vorsicht HS: nur qualitativ, im HSA wird Gravitationskraft nur als beschleunigende Kraft genannt."},
 "sks-ph-rs-k10-bew-newton": {"sources":["physik-klasse-9:ph-k9-lb3-newton","physik-klasse-10:ph-k10-lb1n-newton"],"note":"Alle drei Gesetze; Wechselwirkung in ph-k10-lb1n-newton enthalten."},
 "sks-ph-rs-k10-bew-traegheit": {"sources":["physik-klasse-10:ph-k10-lb1n-traegheit"],"note":"Ruhe/gleichförmige Bewegung bei Kräftegleichgewicht."},
 "sks-ph-rs-k10-bew-grundgesetz": {"sources":["physik-klasse-10:ph-k10-lb1n-fma"],"note":"Vorsicht HS: nur an Beispielen erläutern, einfache Rechnungen."},
 "sks-ph-rs-k10-bew-reibung": {"sources":["physik-klasse-7:ph-k7-lb1-reibung"],"note":"Experiment „Untersuchung von Reibungskräften“."},
 "sks-ph-rs-k10-bew-strassenverkehr": {"sources":["physik-klasse-10:ph-k10-lb1n-verkehr"],"note":"Verhaltensregeln im Straßenverkehr begründen."},
 "sks-ph-rs-k10-bew-weltbild": {"sources":["physik-klasse-10:ph-k10-lb2-weltbild"],"note":"Auswirkungen auf das Weltbild."},
 "sks-ph-rs-k10-bew-radialkraft": {"sources":["physik-klasse-9:ph-k9-lbw-kurven","physik-klasse-9:ph-k9-lbw-zentrifugal"],"note":"Nur RS."},
 "sks-ph-rs-k10-bew-reibungsarbeit": {"sources":[],"note":"Gym-Master nur in Jgst. 11 (tabu). Nur RS."},
 "sks-ph-rs-k10-bew-energie-voraussage": {"sources":[],"note":"Kein Master (Gym Jgst. 11 tabu). Nur RS."},
 "sks-ph-rs-k10-bew-chaos": {"sources":[],"note":"Gym-Master nur in Jgst. 12 LK (tabu). Nur RS."},
 "sks-ph-rs-k10-strahlung-atommodell": {"sources":[],"note":"Gym-Master zu Atommodellen nur in Jgst. 12 (tabu)."},
 "sks-ph-rs-k10-strahlung-em-spektrum": {"sources":["physik-klasse-10:ph-k10-lb3-em-spektrum","physik-klasse-10:ph-k10-lb4-spektrum"],"note":"Strahlungsarten einordnen. Vorsicht HS: qualitativ."},
 "sks-ph-rs-k10-strahlung-hertz-wellen": {"sources":["physik-klasse-10:ph-k10-lb4-hertz","physik-klasse-10:ph-k10-lb4-em"],"note":"Vorsicht HS: Niveau K10, qualitativ."},
 "sks-ph-rs-k10-strahlung-informationsuebertragung": {"sources":["physik-klasse-10:ph-k10-lb4-radio","physik-klasse-10:ph-k10-lb4-antennen"],"note":"HS: „mit Strahlung werden auch Informationen übertragen“."},
 "sks-ph-rs-k10-strahlung-radioaktivitaet": {"sources":["physik-klasse-9:ph-k9-lbw-radioaktivitaet"],"note":"Eigenschaften radioaktiver Stoffe."},
 "sks-ph-rs-k10-strahlung-strahlungsarten": {"sources":["physik-klasse-9:ph-k9-lbw-strahlung"],"note":"Arten, Durchdringungsvermögen."},
 "sks-ph-rs-k10-strahlung-kernzerfall": {"sources":["physik-klasse-9:ph-k9-lb2-kernenergie"],"note":"Gym K9 LB2 enthält laut Quellcode-Kommentar Kernspaltung, Radioaktivität und Halbwertszeit; Gym-12-Zerfallstopics tabu."},
 "sks-ph-rs-k10-strahlung-zerfallsgleichung": {"sources":[],"note":"Kein Master (Gym 12 tabu). Nur RS."},
 "sks-ph-rs-k10-strahlung-wirkungen-risiken": {"sources":[],"note":"Gym-Master Strahlung in Medizin nur Jgst. 12 (tabu)."},
 "sks-ph-rs-k10-schall-kenngroessen": {"sources":["physik-klasse-10:ph-k10-lb1-amplitude","physik-klasse-10:ph-k10-lb1-frequenz"],"note":"Kenngrößen aus Diagrammen."},
 "sks-ph-rs-k10-schall-schwingungen": {"sources":["physik-klasse-10:ph-k10-lb1-schwingung","physik-klasse-10:ph-k10-lb1-pendel","physik-klasse-10:ph-k10-lb1-feder"],"note":"Entstehen von Schwingungen."},
 "sks-ph-rs-k10-schall-wellen": {"sources":["physik-klasse-10:ph-k10-lb1-welle"],"note":"Wellenkenngrößen."},
 "sks-ph-rs-k10-schall-resonanz": {"sources":[],"note":"Gym-Master nur LK 12 (tabu)."},
 "sks-ph-rs-k10-schall-schallentstehung": {"sources":[],"note":"Gym-Master Akustik nur Jgst. 12 (tabu)."},
 "sks-ph-rs-k10-schall-schallausbreitung": {"sources":[],"note":"Kein Master."},
 "sks-ph-rs-k10-schall-schallgeschwindigkeit": {"sources":[],"note":"Gym-Master nur Jgst. 12 (tabu)."},
 "sks-ph-rs-k10-schall-laerm": {"sources":[],"note":"Kein Master."},
 "sks-ph-rs-k10-optik-lichtentstehung": {"sources":[],"note":"Gym-Master Linienspektren nur Jgst. 12 (tabu)."},
 "sks-ph-rs-k10-optik-strahl-welle": {"sources":["physik-klasse-10:ph-k10-lb3-strahl","physik-klasse-10:ph-k10-lb3-licht"],"note":"Modelle für das Licht."},
 "sks-ph-rs-k10-optik-brechungsgesetz": {"sources":["physik-klasse-10:ph-k10-lb3-brechung"],"note":"Experiment im Lehrplan."},
 "sks-ph-rs-k10-optik-totalreflexion": {"sources":["physik-klasse-10:ph-k10-lb3-totalreflexion"],"note":"Anwendung der Brechung."},
 "sks-ph-rs-k10-optik-interferenz-beugung": {"sources":["physik-klasse-10:ph-k10-lb3-interferenz","physik-klasse-10:ph-k10-lb3-beugung"],"note":"Wellenmodell des Lichts."},
 "sks-ph-rs-k10-optik-wellenlaenge": {"sources":["physik-klasse-10:ph-k10-lb3-cf"],"note":"Wellenmodell."},
 "sks-ph-rs-k10-optik-lichtgeschwindigkeit": {"sources":["physik-klasse-6:ph-k6-lb2-lichtgeschwindigkeit","physik-klasse-10:ph-k10-lb2-lichtjahr"],"note":"Quelle Gym K6/K10 (Lichtjahr)."},
 "sks-ph-rs-k10-optik-dispersion": {"sources":["physik-klasse-10:ph-k10-lb3-dispersion","physik-klasse-6:ph-k6-lbw-spektrum"],"note":"Dispersion."},
 "sks-ph-rs-k10-optik-farben": {"sources":["physik-klasse-6:ph-k6-lbw-farben","physik-klasse-6:ph-k6-lbw-filter"],"note":"Quelle Gym K6 Wahlbereich; additive/subtraktive Mischung teils ergänzungsbedürftig."},
 "sks-ph-rs-k10-optik-polarisation": {"sources":[],"note":"Kein Master."},
 "sks-ph-rs-k10-optik-naturphaenomene": {"sources":[],"note":"Gym-Master Regenbogen nur Jgst. 12 (tabu)."},
 "sks-ph-rs-k10-exp-planung": {"sources":["physik-klasse-10:ph-k10-lb5-planung","physik-klasse-9:ph-k9-lb4-planung"],"note":"Experimentelle Methode."},
 "sks-ph-rs-k10-exp-hypothese-variablen": {"sources":["physik-klasse-8:ph-k8-lb4-frage","physik-klasse-8:ph-k8-lb4-variablen"],"note":"Verallgemeinerung/Gesetz."},
 "sks-ph-rs-k10-exp-durchfuehrung": {"sources":["physik-klasse-10:ph-k10-lb5-praktikum","physik-klasse-10:ph-k10-lb5-messung","physik-klasse-9:ph-k9-lb4-praktikum","physik-klasse-8:ph-k8-lb4-experiment"],"note":"Größen bestimmen, Zusammenhänge bestimmen."},
 "sks-ph-rs-k10-exp-protokoll": {"sources":["physik-klasse-9:ph-k9-lb4-protokoll"],"note":"Ergebnisse in Texten, Tabellen, Skizzen."},
 "sks-ph-rs-k10-exp-auswertung": {"sources":["physik-klasse-10:ph-k10-lb5-auswertung","physik-klasse-9:ph-k9-lb4-auswertung","physik-klasse-9:ph-k9-lb4-diagramm"],"note":"Zusammenhänge aus Messwerten ableiten."},
 "sks-ph-rs-k10-exp-messabweichungen": {"sources":["physik-klasse-10:ph-k10-lb5-fehler"],"note":"Einfluss auf das Ergebnis beschreiben."},
 "sks-ph-rs-k10-digital-signal-eva": {"sources":["physik-klasse-10:ph-k10-lbw-digital","physik-klasse-10:ph-k10-lbw-medien","physik-klasse-9:ph-k9-lb1-digital"],"note":"Signalwandlung."},
 "sks-ph-rs-k10-digital-sensoren": {"sources":["physik-klasse-8:ph-k8-lbw-sensor","physik-klasse-8:ph-k8-lbw-messen"],"note":"Sensoren als Wandler."},
 "sks-ph-rs-k10-digital-thermistor": {"sources":["physik-klasse-8:ph-k8-lb3-ntc-ptc"],"note":"Sensor Thermistor."},
 "sks-ph-rs-k10-digital-signalausgabe": {"sources":["physik-klasse-10:ph-k10-lbw-fernsehen","physik-klasse-10:ph-k10-lbw-pixel"],"note":"Bildausgabe als Signalausgabe."},
 "sks-ph-rs-k10-digital-kalibrierung": {"sources":[],"note":"Gym-Master nur LK 11 (tabu)."},
 "sks-ph-rs-k10-digital-videoanalyse": {"sources":[],"note":"Gym-Master nur Jgst. 11 (tabu)."}
}
```

## Controller-Korrektur: Oberstufen-Quellen entfernt

Regel (Controller-Entscheidung 03.12.2026): Für Sek-I-Klassen (Kl. 6–10 inkl. Gym-ST Jg 10/Einführungsphase) keine Quellen aus den JGS-11/12-Mastern (`physik-jgs-*`). Die Quellen wurden in der Umsetzung (`src/curriculum/physikLehrplanData*.ts`) entfernt; Themen ohne verbleibende Quelle sind leere Platzhalter. Die JSON-Blöcke oben bleiben unverändert (Rohstand des Agents).

### sekundarschule-sachsen-anhalt-hs-physik: 0 entfernte Quelle(n)

Keine betroffen (das Mapping enthielt keine JGS-Quellen).

### sekundarschule-sachsen-anhalt-rs-physik: 0 entfernte Quelle(n)

Keine betroffen (das Mapping enthielt keine JGS-Quellen).

