# Folgeplan Physik: Lücken in den Lehrplan-Packs und offene Qualitätspunkte

> Stand 03.12.2026, nach Physik-Pack 3.0.0 und den neuen Packs 1.0.0 (siehe `2026-12-03-physik-aufgabenpool-lehrplaene.md`).
> Regeln wie immer: CLAUDE.md + `.cursor/rules/*.mdc`; neue Inhalte zuerst im **Master Gymnasium Sachsen Physik** (als `__neu`-Bank, gesperrt bis Freigabe), danach im Ziel-Pack zuordnen. Ziel-Packs bekommen keine eigenen Aufgaben.

## Vorgehen je Lücke

1. Prüfen, ob es Inhalt auch im Gym-Sachsen-Lehrplan gibt (dann Master-Thema erweitern) oder nur im Ziel-Lehrplan (dann neues Master-Thema in einem passenden Lernbereich als Ergänzung, ggf. Wahlbereich).
2. Handgeschriebene Bank nach Regel 0c (≥13 Identitäten, MC ≤35 %, Rechnen ≤50 %, dedupeKey), Niveau passend zur Zielschulart (Haupt-/Realschule einfacher!).
3. Mapping im Ziel-Pack (`src/curriculum/physikLehrplanData*.ts`) eintragen, Mapping-Doc nachziehen, Tests `physikLehrplanPacks.test.ts` grün, Export.

## A. Querschnitt-Lücken (mehrere Packs, zuerst angehen)

- **Mechanische Arbeit, Leistung, Energie und Energieerhaltung (Sek I):** OS HS/RS, SKS HS/RS, Gym ST 7/8 und 9. Master hat das nur in JGS 11 → Sek-I-Bank fehlt.
- **Elektrische Leistung/Arbeit P = U·I, E = P·t:** OS, SKS, Gym ST.
- **Elektromotor / Gleichstrommotor, Otto-/Dieselmotor:** OS, SKS, Gym ST.
- **Hohlspiegel:** OS, SKS.
- **Schall (Erzeugung, Ausbreitung, Geschwindigkeit, Resonanz, Lärm):** SKS RS, OS RS.
- **Radioaktivität Sek I (Halbwertszeit, Wirkungen/Risiken, Zerfallsgleichungen, Atommodell):** OS, SKS, Gym ST 10 (Oberstufen-Quellen bewusst entfernt).
- **Gase / 1. Hauptsatz für Gym ST 7/8** (dort nur Oberstufen-Master; entfernt).
- **Wahlbereiche OS** (Blitz und Donner, Einfache Maschinen, Gleichgewicht, Kfz, Wetter, Musikinstrumente, Film, Utopische Physik, Raumfahrt, Sinnliche Physik).
- **Gym ST Qualifikationsphase:** Spezielle Relativitätstheorie (Masse-Energie, Michelson), Wechselstromwiderstände, Potenzialtopf/Orbitale, Röntgenspektrum, Impuls und Magnetfeld (gA); Wahlpflichtfach (S. 97–106) nicht abgebildet.

## B. Qualitätspunkte

- **Fabrik-Fallback im Master** (keine handgeschriebene Alt-Bank, gemischt mit Neu-Bank): `ph-k6-lb2-volumen`, `ph-k6-lb2-dichtestoffe`, `ph-k7-lb1-feder` → handgeschriebene Bank statt Fabrik, oder nur Neu-Bank nutzen.
- **„Vorsicht“/„Niveau prüfen“-Zuordnungen** (Master-Niveau über Zielschulart): siehe Notizen in `physikLehrplanData*.ts` (58 Einträge), u. a. OS-HS Ohm'sches Gesetz/Druck/Wärmekapazität (im HS-LP nur Differenzierung), SKS F = m·a, Gravitationsgesetz, Hertz'sche Wellen, Widerstandsgesetz. Je Thema: einfachere HS-Varianten im Master ergänzen oder Quelle entfernen.
- **Physik hat kein `difficulty`** an Master-Themen → `maxDifficulty` für HS-Packs wirkt nicht. Option: `difficulty` je Physik-Thema pflegen und HS-Mappings filtern.
- **Leistungskurs-Niveau** (aus P6): Grenzfälle Verschiebungsstrom/Maxwell, Potentialtopf, Boltzmann, Ljapunow, Tunneln/Schalenmodell; unbelegte Richtwerte (Wärmepumpe/Otto real, einige Atommassen) prüfen.
- **Kurze Runden** (Master-Pool < 10) unten je Pack: Master-Banken vergrößern.
- **Lehrplan-Aktualität:** SKS-ST Fachlehrplan 2019 (neuere Fassung ungeprüft); Gym ST Doppeljahrgang 7/8 und 9/10-Verteilung SKS sind Strukturentscheidungen.

## C. Platzhalter je Pack (aus dem Code erzeugt)

Details mit Lehrplan-Seitenangaben: Abschnitte „Fehlende Inhalte (Platzhalter)“ und „Controller-Korrektur“ in `docs/lehrplan-mapping/{oberschule-sachsen,gym-sachsen-anhalt,sekundarschule-sachsen-anhalt}-physik.md`.

### Oberschule Sachsen · Physik · Hauptschulbildungsgang (`oberschule-sachsen-hs-physik`) – 27 Platzhalter

| Klasse | Lernbereich / KSP | Thema | ID |
|---|---|---|---|
| Klasse 6 · Hauptschulbildungsgang | Licht und seine Eigenschaften | Einblick in Physik und Astronomie (Naturgesetze, Teilgebiete) | `os-ph-hs-k6-lb1-einblick-physik` |
| Klasse 6 · Hauptschulbildungsgang | Licht und seine Eigenschaften | Hohlspiegel und Reflektoren | `os-ph-hs-k6-lb1-hohlspiegel` |
| Klasse 6 · Hauptschulbildungsgang | Bewegungen von Körpern, Dichte von Stoffen | Durchschnittsgeschwindigkeit | `os-ph-hs-k6-lb2-durchschnittsgeschwindigkeit` |
| Klasse 6 · Hauptschulbildungsgang | Wahlbereich 1: Märchenhafte Physik | Physikalische Sachverhalte in Märchen und Geschichten finden und bewerten | `os-ph-hs-k6-lbw1-sachverhalte` |
| Klasse 6 · Hauptschulbildungsgang | Wahlbereich 1: Märchenhafte Physik | Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten | `os-ph-hs-k6-lbw1-groessen` |
| Klasse 6 · Hauptschulbildungsgang | Wahlbereich 2: Orientierung bei Tag und Nacht | Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten) | `os-ph-hs-k6-lbw2-grundlagen` |
| Klasse 6 · Hauptschulbildungsgang | Wahlbereich 2: Orientierung bei Tag und Nacht | Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation | `os-ph-hs-k6-lbw2-nutzen` |
| Klasse 6 · Hauptschulbildungsgang | Wahlbereich 3: Die Geschichte der Zeitmessung | Zeitmessverfahren und Prinzip der Zeitmessung | `os-ph-hs-k6-lbw3-verfahren` |
| Klasse 6 · Hauptschulbildungsgang | Wahlbereich 3: Die Geschichte der Zeitmessung | Fehlerbetrachtung und historische Einordnung der Zeitmessung | `os-ph-hs-k6-lbw3-fehler-historie` |
| Klasse 7 · Hauptschulbildungsgang | Kraft und ihre Wirkungen | Mechanische Arbeit (Hub-, Verformungsarbeit; Je-desto-Aussagen) | `os-ph-hs-k7-lb1-arbeit` |
| Klasse 7 · Hauptschulbildungsgang | Kraft und ihre Wirkungen | Mechanische Leistung (Zusammenhang Leistung, Arbeit, Zeit) | `os-ph-hs-k7-lb1-leistung` |
| Klasse 7 · Hauptschulbildungsgang | Energie, Umwelt, Mensch | Prinzip der Erhaltung der Energie | `os-ph-hs-k7-lb2-energieerhaltung` |
| Klasse 7 · Hauptschulbildungsgang | Elektrische Leitungsvorgänge | Elektrische Leistung P = U·I | `os-ph-hs-k7-lb3-elektrische-leistung` |
| Klasse 7 · Hauptschulbildungsgang | Wahlbereich 2: Wasserräder und Windräder gestern und heute | Nutzung der Wasserenergie: Wasserräder, Wasserturbinen | `os-ph-hs-k7-lbw2-wasser-nutzung` |
| Klasse 7 · Hauptschulbildungsgang | Wahlbereich 3: Naturgewalten Blitz und Donner | Entstehung von Blitz und Donner, Entfernung von Gewittern | `os-ph-hs-k7-lbw3-entstehung` |
| Klasse 7 · Hauptschulbildungsgang | Wahlbereich 3: Naturgewalten Blitz und Donner | Schutzmaßnahmen: Verhalten bei Gewitter, Blitzableiter | `os-ph-hs-k7-lbw3-schutz` |
| Klasse 8 · Hauptschulbildungsgang | Leitungsvorgänge in Metallen | Kurzschluss und Sicherungen | `os-ph-hs-k8-lb1-kurzschluss-sicherungen` |
| Klasse 8 · Hauptschulbildungsgang | Wärme und Wärmekraftmaschinen | Viertakt-Otto- und Dieselmotor, Umweltverträglichkeit, Wirtschaftlichkeit | `os-ph-hs-k8-lb3-waermekraftmaschinen` |
| Klasse 8 · Hauptschulbildungsgang | Wahlbereich 2: Physik an Kraftfahrzeugen | Aufbau und Funktion ausgewählter Baugruppen, Antriebe im Vergleich | `os-ph-hs-k8-lbw2-baugruppen` |
| Klasse 8 · Hauptschulbildungsgang | Wahlbereich 3: Kleine Wetterkunde | Wetterbeobachtung und Wettervorhersage (Messgrößen, einfache Messgeräte) | `os-ph-hs-k8-lbw3-wetterbeobachtung` |
| Klasse 9 · Hauptschulbildungsgang | Erzeugung und Umformung elektrischer Energie | Gleichstrommotor: Aufbau, Wirkprinzip, Anwendung | `os-ph-hs-k9-lb2-gleichstrommotor` |
| Klasse 9 · Hauptschulbildungsgang | Kernumwandlungen - Nutzen und Gefahren | Halbwertszeit | `os-ph-hs-k9-lb3-halbwertszeit` |
| Klasse 9 · Hauptschulbildungsgang | Kernumwandlungen - Nutzen und Gefahren | Künstliche Kernumwandlungen, Forschung und Medizintechnik | `os-ph-hs-k9-lb3-kernphysik-anwendungen` |
| Klasse 9 · Hauptschulbildungsgang | Kosmos, Erde und Mensch | Orientierung am Sternenhimmel: Horizont, Zenit, Azimut und Höhe, drehbare Sternkarte | `os-ph-hs-k9-lb4-horizontsystem` |
| Klasse 9 · Hauptschulbildungsgang | Kosmos, Erde und Mensch | Sonne als Stern: Sonnenaktivität, Wirkungen auf die Erde | `os-ph-hs-k9-lb4-sonne-als-stern` |
| Klasse 9 · Hauptschulbildungsgang | Wahlbereich 1: Vielfalt der Musikinstrumente | Schallerzeugung, Resonanz, Bau einfacher Musikinstrumente | `os-ph-hs-k9-lbw1-schallerzeugung` |
| Klasse 9 · Hauptschulbildungsgang | Wahlbereich 2: Wie die Bilder laufen lernten | Grundlagen der Filmtechnik | `os-ph-hs-k9-lbw2-filmtechnik` |

Kurze Runden (Master-Pool < 10):
- `os-ph-hs-k7-lb2-kraftwerke` (Arten und Prinzip von Kraftwerken): Runde 9
- `os-ph-hs-k7-lbw2-wind-nutzung` (Nutzung der Windenergie: Windmühlen, Windkraftanlagen): Runde 5
- `os-ph-hs-k8-lbw1-ballon-auftrieb` (Geschichte der Heißluftballons und statischer Auftrieb in der Luft): Runde 5
- `os-ph-hs-k9-lb3-radioaktivitaet` (Natürliche Radioaktivität: Spontanzerfall, Eigenschaften, Wirkungen, Nachweis, Schutz): Runde 5

### Oberschule Sachsen · Physik · Realschulbildungsgang (`oberschule-sachsen-rs-physik`) – 40 Platzhalter

| Klasse | Lernbereich / KSP | Thema | ID |
|---|---|---|---|
| Klasse 6 · Realschulbildungsgang | Licht und seine Eigenschaften | Einblick in Physik und Astronomie (Naturgesetze, Teilgebiete) | `os-ph-rs-k6-lb1-einblick-physik` |
| Klasse 6 · Realschulbildungsgang | Licht und seine Eigenschaften | Hohlspiegel und Reflektoren | `os-ph-rs-k6-lb1-hohlspiegel` |
| Klasse 6 · Realschulbildungsgang | Bewegungen von Körpern, Dichte von Stoffen | Durchschnittsgeschwindigkeit | `os-ph-rs-k6-lb2-durchschnittsgeschwindigkeit` |
| Klasse 6 · Realschulbildungsgang | Wahlbereich 1: Märchenhafte Physik | Physikalische Sachverhalte in Märchen und Geschichten finden und bewerten | `os-ph-rs-k6-lbw1-sachverhalte` |
| Klasse 6 · Realschulbildungsgang | Wahlbereich 1: Märchenhafte Physik | Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten | `os-ph-rs-k6-lbw1-groessen` |
| Klasse 6 · Realschulbildungsgang | Wahlbereich 2: Orientierung bei Tag und Nacht | Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten) | `os-ph-rs-k6-lbw2-grundlagen` |
| Klasse 6 · Realschulbildungsgang | Wahlbereich 2: Orientierung bei Tag und Nacht | Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation | `os-ph-rs-k6-lbw2-nutzen` |
| Klasse 6 · Realschulbildungsgang | Wahlbereich 3: Die Geschichte der Zeitmessung | Zeitmessverfahren und Prinzip der Zeitmessung | `os-ph-rs-k6-lbw3-verfahren` |
| Klasse 6 · Realschulbildungsgang | Wahlbereich 3: Die Geschichte der Zeitmessung | Fehlerbetrachtung und historische Einordnung der Zeitmessung | `os-ph-rs-k6-lbw3-fehler-historie` |
| Klasse 7 · Realschulbildungsgang | Kraft und ihre Wirkungen | Mechanische Arbeit W = F·s (Hub-, Verformungsarbeit) | `os-ph-rs-k7-lb1-arbeit` |
| Klasse 7 · Realschulbildungsgang | Kraft und ihre Wirkungen | Mechanische Leistung P = W/t | `os-ph-rs-k7-lb1-leistung` |
| Klasse 7 · Realschulbildungsgang | Energie, Umwelt, Mensch | Energieerhaltungssatz | `os-ph-rs-k7-lb2-energieerhaltung` |
| Klasse 7 · Realschulbildungsgang | Elektrische Leitungsvorgänge | Elektrische Leistung P = U·I | `os-ph-rs-k7-lb3-elektrische-leistung` |
| Klasse 7 · Realschulbildungsgang | Wahlbereich 1: Naturgewalten Blitz und Donner | Entstehung von Blitz und Donner, Entfernung von Gewittern | `os-ph-rs-k7-lbw1-entstehung` |
| Klasse 7 · Realschulbildungsgang | Wahlbereich 1: Naturgewalten Blitz und Donner | Schutzmaßnahmen: Verhalten bei Gewitter, Blitzableiter | `os-ph-rs-k7-lbw1-schutz` |
| Klasse 7 · Realschulbildungsgang | Wahlbereich 2: Einfache Maschinen | Umwandlung von Drehbewegungen in geradlinige Bewegungen, einfache Getriebe | `os-ph-rs-k7-lbw2-getriebe` |
| Klasse 7 · Realschulbildungsgang | Wahlbereich 3: Körper im Gleichgewicht | Gleichgewichtsarten: stabil, labil, indifferent | `os-ph-rs-k7-lbw3-gleichgewichtsarten` |
| Klasse 7 · Realschulbildungsgang | Wahlbereich 3: Körper im Gleichgewicht | Schwerpunkt regelmäßiger und unregelmäßiger Körper, stabile Konstruktionen | `os-ph-rs-k7-lbw3-schwerpunkt` |
| Klasse 8 · Realschulbildungsgang | Leitungsvorgänge in Metallen | Kurzschluss und Sicherungen | `os-ph-rs-k8-lb1-kurzschluss-sicherungen` |
| Klasse 8 · Realschulbildungsgang | Wärme und Wärmekraftmaschinen | Viertakt-Otto- und Dieselmotor, Energieumwandlungen, Umweltverträglichkeit | `os-ph-rs-k8-lb3-waermekraftmaschinen` |
| Klasse 8 · Realschulbildungsgang | Wahlbereich 3: Physik an Kraftfahrzeugen | Arten von Kraftfahrzeugen, Baugruppen und Geschichte | `os-ph-rs-k8-lbw3-kfz-technik` |
| Klasse 9 · Realschulbildungsgang | Leitungsvorgänge in Halbleitern | Eigenleitung in Halbleitern: Aufbau, Ladungsträger | `os-ph-rs-k9-lb1-eigenleitung` |
| Klasse 9 · Realschulbildungsgang | Kernumwandlungen - Nutzen und Gefahren | Halbwertszeit und Zerfallsgleichung | `os-ph-rs-k9-lb2-halbwertszeit` |
| Klasse 9 · Realschulbildungsgang | Kernumwandlungen - Nutzen und Gefahren | Künstliche Kernumwandlungen, Forschung und Medizintechnik | `os-ph-rs-k9-lb2-kernphysik-anwendungen` |
| Klasse 9 · Realschulbildungsgang | Kosmos, Erde und Mensch | Orientierung am Sternenhimmel: Horizont, Zenit, Meridian, Azimut und Höhe, drehbare Sternkarte | `os-ph-rs-k9-lb3-horizontsystem` |
| Klasse 9 · Realschulbildungsgang | Kosmos, Erde und Mensch | Sonne als Stern: Sonnenaktivität, Wirkungen auf die Erde | `os-ph-rs-k9-lb3-sonne-als-stern` |
| Klasse 9 · Realschulbildungsgang | Kosmos, Erde und Mensch | Entstehung des Weltalls, Stellung des Menschen im Weltall | `os-ph-rs-k9-lb3-weltall-entstehung` |
| Klasse 9 · Realschulbildungsgang | Bewegungen und ihre Ursachen | Energieumwandlungen bei Schwingungen, gedämpfte/ungedämpfte Schwingungen | `os-ph-rs-k9-lb4-schwingungsenergie` |
| Klasse 9 · Realschulbildungsgang | Wahlbereich 1: Utopische Physik | Physikalische Sachverhalte in Science-Fiction finden und bewerten | `os-ph-rs-k9-lbw1-science-fiction` |
| Klasse 9 · Realschulbildungsgang | Wahlbereich 2: Leitungsvorgänge in Röhren | Elektronenstrahlröhre, Bildröhre, Röntgenröhre, gasgefüllte Röhren | `os-ph-rs-k9-lbw2-roehren` |
| Klasse 9 · Realschulbildungsgang | Wahlbereich 3: Werfen und Springen - zusammengesetzte Bewegungen | Überlagerung von Bewegungen, senkrechter, waagerechter und schräger Wurf | `os-ph-rs-k9-lbw3-wuerfe` |
| Klasse 10 · Realschulbildungsgang | Erzeugung und Umformung elektrischer Energie | Gleichstrommotor: Aufbau, Wirkungsweise, Anwendung | `os-ph-rs-k10-lb1-gleichstrommotor` |
| Klasse 10 · Realschulbildungsgang | Licht und Farben | Spektralanalyse (Emissions- und Absorptionsspektrum) | `os-ph-rs-k10-lb3-spektralanalyse` |
| Klasse 10 · Realschulbildungsgang | Licht und Farben | Regenbogen | `os-ph-rs-k10-lb3-regenbogen` |
| Klasse 10 · Realschulbildungsgang | Praktikum | SE Dichtebestimmung (feste Körper und Flüssigkeiten) | `os-ph-rs-k10-lb4-dichtebestimmung` |
| Klasse 10 · Realschulbildungsgang | Praktikum | Black-Box-Experiment | `os-ph-rs-k10-lb4-black-box` |
| Klasse 10 · Realschulbildungsgang | Praktikum | SE Wirkungsgrad (elektrisch, thermisch, mechanisch) | `os-ph-rs-k10-lb4-wirkungsgrad-experiment` |
| Klasse 10 · Realschulbildungsgang | Wahlbereich 1: Moderne Physik | Relativitätsprinzip und Relativitätstheorie: Relativität der Bewegung, Lichtgeschwindigkeit, Zeit und Länge, Masse - Energie | `os-ph-rs-k10-lbw1-relativitaet` |
| Klasse 10 · Realschulbildungsgang | Wahlbereich 2: Reise zu den Sternen | Raumfahrt: physikalische Grundlagen, Geschichte, aktuelle Missionen | `os-ph-rs-k10-lbw2-raumfahrt` |
| Klasse 10 · Realschulbildungsgang | Wahlbereich 3: Sinnliche Physik | Physikalische Phänomene und Paradoxa unter Einbeziehung aller Sinne, Experimentalvortrag | `os-ph-rs-k10-lbw3-sinnliche-physik` |

Kurze Runden (Master-Pool < 10):
- `os-ph-rs-k7-lb2-kraftwerke` (Arten und Prinzipien von Kraftwerken): Runde 9
- `os-ph-rs-k8-lbw2-messprinzipien` (Messprinzipien und ausgewähltes Messverfahren): Runde 4
- `os-ph-rs-k9-lb2-radioaktivitaet` (Natürliche Radioaktivität: Eigenschaften, Wirkungen, Nachweis, Schutz): Runde 5

### Gymnasium Sachsen-Anhalt · Physik (`gym-sachsen-anhalt-physik`) – 59 Platzhalter

| Klasse | Lernbereich / KSP | Thema | ID |
|---|---|---|---|
| Klasse 6 (Schuljahrgang 6) · Gymnasium | Die Naturwissenschaft Physik | Teilgebiete der Physik | `st-ph-k6-naturwiss-teilgebiete` |
| Klasse 6 (Schuljahrgang 6) · Gymnasium | Die Naturwissenschaft Physik | Messen von Längen und Zeiten | `st-ph-k6-naturwiss-messen-laenge-zeit` |
| Klasse 6 (Schuljahrgang 6) · Gymnasium | Strahlenoptik | Hohlspiegel und diffuse Reflexion | `st-ph-k6-strahlenoptik-hohlspiegel-diffus` |
| Klasse 6 (Schuljahrgang 6) · Gymnasium | Strahlenoptik | Experiment: Brenn-, Bild- und Gegenstandsweite bestimmen | `st-ph-k6-strahlenoptik-weiten-bestimmen` |
| Klasse 6 (Schuljahrgang 6) · Gymnasium | Eigenschaften und Bewegung von Körpern und Teilchen | Reinstoffe, Stoffgemische und Stoffeigenschaften | `st-ph-k6-koerper-stoffe` |
| Klasse 6 (Schuljahrgang 6) · Gymnasium | Eigenschaften und Bewegung von Körpern und Teilchen | Durchschnitts- und Momentangeschwindigkeit, ungleichförmige Bewegung | `st-ph-k6-koerper-durchschnitt` |
| Klasse 6 (Schuljahrgang 6) · Gymnasium | Magnetismus | Magnetfeld der Erde und Kompass | `st-ph-k6-magnetismus-erdmagnetfeld` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Kräfte und ihre Wirkungen | Wechselwirkungen von Körpern und ihre Folgen | `st-ph-k78-kraefte-wechselwirkung` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Kräfte und ihre Wirkungen | Mechanische Arbeit W = F·s | `st-ph-k78-kraefte-arbeit` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Elektrischer Strom und seine Wirkungen | Wirkungen des elektrischen Stromes (Wärme, Licht, Magnetismus) | `st-ph-k78-strom-stromwirkungen` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Wärme und Aggregatzustände | Aggregatzustandsänderungen mit Wärmezu- und -abfuhr | `st-ph-k78-waerme-aggregatzustandsaenderungen` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Verhalten von Gasen und technische Anwendungen | Vielteilchensystem Gas, Druck aus dem Teilchenmodell | `st-ph-k78-gase-vielteilchen-gas` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Verhalten von Gasen und technische Anwendungen | Zustandsgrößen und Zustandsänderungen (p, V, T) | `st-ph-k78-gase-zustandsaenderungen` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Verhalten von Gasen und technische Anwendungen | Volumenarbeit und 1. Hauptsatz der Thermodynamik | `st-ph-k78-gase-hauptsatz` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Verhalten von Gasen und technische Anwendungen | Verbrennungsmotor (Otto-/Dieselmotor) | `st-ph-k78-gase-verbrennungsmotor` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Stromkreise und Elektromagnetismus | Potenziometerschaltung | `st-ph-k78-stromkreise-potenziometer` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Stromkreise und Elektromagnetismus | Magnetfeld um stromdurchflossene Leiter und Spulen, Elektromagnet | `st-ph-k78-stromkreise-elektromagnet` |
| Klasse 7/8 (Schuljahrgänge 7/8, Doppeljahrgang) · Gymnasium | Stromkreise und Elektromagnetismus | UVW-Regel, elektromotorisches Prinzip, Gleichstrommotor | `st-ph-k78-stromkreise-motor` |
| Klasse 9 (Schuljahrgang 9) · Gymnasium | Elektromagnetische Induktion und Leitungsvorgänge | Selbstinduktion | `st-ph-k9-induktion-selbstinduktion` |
| Klasse 9 (Schuljahrgang 9) · Gymnasium | Mechanik der Punktmasse | Modell Punktmasse, Bezugssystem, Relativität der Bewegung | `st-ph-k9-mechanik-punktmasse-bezugssystem` |
| Klasse 9 (Schuljahrgang 9) · Gymnasium | Mechanik der Punktmasse | Bewegungen mit Anfangsbedingungen, Überlagerung (Superposition) | `st-ph-k9-mechanik-ueberlagerung` |
| Klasse 9 (Schuljahrgang 9) · Gymnasium | Mechanik der Punktmasse | Hubarbeit, potenzielle und kinetische Energie, Energieerhaltung | `st-ph-k9-mechanik-arbeit-energie` |
| Klasse 9 (Schuljahrgang 9) · Gymnasium | Mechanik der Punktmasse | Reibungsarbeit und Energiebilanz | `st-ph-k9-mechanik-reibungsarbeit` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Geometrische Optik | Fermat’sches Prinzip (qualitativ) | `st-ph-k10-optik-fermat` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Radioaktivität und Kernenergie | Aufbau des Atomkerns, Nukleonen, Isotope | `st-ph-k10-radioaktivitaet-atomkern` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Radioaktivität und Kernenergie | Zerfallsarten und Zerfallsgleichungen | `st-ph-k10-radioaktivitaet-zerfallsgleichungen` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Radioaktivität und Kernenergie | Radioaktiver Zerfall als stochastischer Prozess, Zerfallskurve | `st-ph-k10-radioaktivitaet-zerfall-stochastisch` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Radioaktivität und Kernenergie | Halbwertszeit, C14-Methode | `st-ph-k10-radioaktivitaet-halbwertszeit` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Radioaktivität und Kernenergie | Aktivität und Zerfallsgesetz | `st-ph-k10-radioaktivitaet-aktivitaet` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Radioaktivität und Kernenergie | Wirkung radioaktiver Strahlung, Strahlenschutz, Anwendungen | `st-ph-k10-radioaktivitaet-strahlenwirkung` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Gravitation | Gravitationsfeld und Gravitationsfeldstärke (Ortsfaktor g) | `st-ph-k10-gravitation-gravitationsfeld` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Gravitation | 1. kosmische Geschwindigkeit und Satellitenbahnen | `st-ph-k10-gravitation-satelliten` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Klimaphysik | Stefan-Boltzmann-Gesetz und Strahlungsleistung der Erde | `st-ph-k10-klimaphysik-stefan-boltzmann` |
| Klasse 10 (Schuljahrgang 10, Einführungsphase) · Gymnasium | Klimaphysik | Klimaschutz und Ozeane als Wärme- und CO₂-Speicher | `st-ph-k10-klimaphysik-klimaschutz` |
| Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) · Gymnasium | Grundlagenkurs Mechanik | Inertialsysteme und Relativbewegungen | `st-ph-qga-mechanik-bezugssysteme` |
| Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) · Gymnasium | Grundlagenkurs Mechanik | Waagerechter Wurf (Bahngleichung, Wurfweite) | `st-ph-qga-mechanik-wurf-waagerecht` |
| Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) · Gymnasium | Grundlagenkurs Mechanik | Impuls und Impulserhaltung | `st-ph-qga-mechanik-impuls` |
| Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) · Gymnasium | Mechanische Schwingungen und Wellen | Erzwungene Schwingungen und Resonanz | `st-ph-qga-schwingungen-resonanz` |
| Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) · Gymnasium | Mechanische Schwingungen und Wellen | Huygens’sches Prinzip, Polarisation, stehende Wellen | `st-ph-qga-schwingungen-huygens-polarisation` |
| Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) · Gymnasium | Welleneigenschaften des Lichtes | Dispersion, Polarisation, Streuung, Farben an dünnen Schichten | `st-ph-qga-licht-dispersion-polarisation` |
| Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) · Gymnasium | Magnetisches Feld | Magnetfelder von Dauermagneten, Leitern und Spulen, Erdmagnetfeld | `st-ph-qga-bfeld-magnetfeld` |
| Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) · Gymnasium | Magnetisches Feld | Magnetische Flussdichte B = F/(I·l) | `st-ph-qga-bfeld-flussdichte` |
| Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) · Gymnasium | Quantenphysikalisches Atommodell | Energiestufenmodell und Orbitale des Wasserstoffatoms | `st-ph-qga-atommodell-energiestufen` |
| Qualifikationsphase 11/12 – grundlegendes Anforderungsniveau (gA) · Gymnasium | Experimentalpraktikum und Aufgabenpraktikum | Aufgabenpraktikum: Lösungsstrategien (Bilanzen, Modelle, Nutzwertanalyse) | `st-ph-qga-praktikum-aufgabenpraktikum` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Mechanische Wellen | Lineare Polarisation von Transversalwellen | `st-ph-qea-wellen-polarisation` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Welleneigenschaften des Lichtes | Interferometer, Farben an dünnen Schichten, Röntgenstrahlung | `st-ph-qea-licht-interferometer-schichten` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Welleneigenschaften des Lichtes | Dispersion, Polarisation und Streuung des Lichtes | `st-ph-qea-licht-dispersion-polarisation` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Aufbaukurs Mechanik | Vektorielle Addition und Zerlegung von Kräften, geneigte Ebene, Reibung | `st-ph-qea-mechanik-kraefte-zerlegung` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Aufbaukurs Mechanik | Beschleunigte Bezugssysteme, Relativbewegungen | `st-ph-qea-mechanik-beschleunigte-systeme` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Magnetisches Feld | Homogenes Feld und Flussdichte einer stromdurchflossenen Spule | `st-ph-qea-bfeld-spulenfeld` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Magnetisches Feld | Hall-Effekt und spezifische Ladung des Elektrons | `st-ph-qea-bfeld-hall-spezifische-ladung` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Wechselstromwiderstände und elektromagnetische Schwingungen | Wechselstromkreis: Momentan- und Effektivwerte | `st-ph-qea-wechselstrom-wechselstromkreis` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Wechselstromwiderstände und elektromagnetische Schwingungen | Induktiver und kapazitiver Widerstand, Zeigerdiagramm | `st-ph-qea-wechselstrom-wechselstromwiderstaende` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Spezielle Relativitätstheorie | Galilei’sches Relativitätsprinzip, Ätherhypothese, Michelson-Experiment | `st-ph-qea-relativitaet-galilei-michelson` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Spezielle Relativitätstheorie | Relativistische Masse, Energie-Masse-Beziehung | `st-ph-qea-relativitaet-masse-energie` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Eigenschaften von Quantenobjekten | Experiment: Planck’sches Wirkungsquantum | `st-ph-qea-quantenobjekte-planck-experiment` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Quantenphysikalisches Atommodell | Eindimensionaler Potenzialtopf | `st-ph-qea-atommodell-potenzialtopf` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Quantenphysikalisches Atommodell | Orbitale, Quantenzahlen und Pauli-Prinzip | `st-ph-qea-atommodell-orbitale` |
| Qualifikationsphase 11/12 – erhöhtes Anforderungsniveau (eA) · Gymnasium | Quantenphysikalisches Atommodell | Kontinuierliches und diskretes Röntgenspektrum | `st-ph-qea-atommodell-roentgenspektrum` |

Kurze Runden (Master-Pool < 10):
- `st-ph-qga-licht-lichtgeschwindigkeit` (Lichtgeschwindigkeit in Medien und im Vakuum als Obergrenze): Runde 6
- `st-ph-qga-efeld-feldstaerke` (Elektrisches Feld, Feldlinien und Feldstärke): Runde 9
- `st-ph-qga-quantenobjekte-planck-experiment` (Experiment: Näherungswert für das Planck’sche Wirkungsquantum): Runde 5
- `st-ph-qea-quantenobjekte-quantentheorie` (Wesenszüge der Quantentheorie, Wellenfunktion, Delayed-Choice, Mach-Zehnder): Runde 6

### Sekundarschule Sachsen-Anhalt · Physik · Hauptschulabschluss (`sekundarschule-sachsen-anhalt-hs-physik`) – 15 Platzhalter

| Klasse | Lernbereich / KSP | Thema | ID |
|---|---|---|---|
| Klasse 6 · Hauptschulabschluss | Schatten und Bilder untersuchen | Hohlspiegel | `sks-ph-hs-k6-licht-hohlspiegel` |
| Klasse 6 · Hauptschulabschluss | Bewegungen von Körpern beschreiben und messen | Gleichförmige und ungleichförmige Bewegung, Durchschnittsgeschwindigkeit | `sks-ph-hs-k6-bew6-durchschnitt` |
| Klasse 6 · Hauptschulabschluss | Bewegungen von Körpern beschreiben und messen | Relativität von Bewegungen und Größenordnungen | `sks-ph-hs-k6-bew6-relativitaet` |
| Klasse 6 · Hauptschulabschluss | Wärmeübergänge ermitteln und beeinflussen | Wärmequellen und ihre Nutzung | `sks-ph-hs-k6-waerme6-waermequellen` |
| Klasse 7 · Hauptschulabschluss | Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 1: Grundlagen) | Elektromotor (elektromotorisches Prinzip) | `sks-ph-hs-k7-elektrik-elektromotor` |
| Klasse 8 · Hauptschulabschluss | Energien und Arbeiten bilanzieren (Teil 2: Arbeit, Lage- und Bewegungsenergie) | Mechanische Arbeit und Energie | `sks-ph-hs-k8-energie-arbeit` |
| Klasse 8 · Hauptschulabschluss | Energien und Arbeiten bilanzieren (Teil 2: Arbeit, Lage- und Bewegungsenergie) | Potentielle und kinetische Energie | `sks-ph-hs-k8-energie-epot-ekin` |
| Klasse 8 · Hauptschulabschluss | Energien und Arbeiten bilanzieren (Teil 2: Arbeit, Lage- und Bewegungsenergie) | Energieerhaltungssatz der Mechanik | `sks-ph-hs-k8-energie-energieerhaltung` |
| Klasse 8 · Hauptschulabschluss | Wärmewirkungen erklären und Wärmeaustauschprozesse bilanzieren | Wetterphänomene (Nebel, Schnee, Hagel) | `sks-ph-hs-k8-waerme78-wetter` |
| Klasse 8 · Hauptschulabschluss | Wärmewirkungen erklären und Wärmeaustauschprozesse bilanzieren | Otto-/Dieselmotor und Perpetuum mobile | `sks-ph-hs-k8-waerme78-motor-perpetuum` |
| Klasse 8 · Hauptschulabschluss | Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 2: Widerstand, Schaltungen) | Elektrische Leistung und Arbeit | `sks-ph-hs-k8-elektrik-leistung-arbeit` |
| Klasse 8 · Hauptschulabschluss | Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 2: Widerstand, Schaltungen) | Spannungsquellen (Leerlauf-/Klemmspannung) | `sks-ph-hs-k8-elektrik-spannungsquellen` |
| Klasse 9 · Hauptschulabschluss | Bewegungen von Körpern untersuchen, beschreiben und vorhersagen | Modell Punktmasse und Bezugssystem | `sks-ph-hs-k9-bew-punktmasse` |
| Klasse 9 · Hauptschulabschluss | Wirkungen von Strahlung untersuchen und bewerten | Modell Atom | `sks-ph-hs-k9-strahlung-atommodell` |
| Klasse 9 · Hauptschulabschluss | Wirkungen von Strahlung untersuchen und bewerten | Wirkungen von Strahlung: Ionisation, thermische Wirkung, Risiken | `sks-ph-hs-k9-strahlung-wirkungen-risiken` |

Kurze Runden (Master-Pool < 10):
- `sks-ph-hs-k9-eenergie-versorgung` (Energieumwandlung und Kraftwerke): Runde 9
- `sks-ph-hs-k9-strahlung-radioaktivitaet` (Natürliche Radioaktivität): Runde 5

### Sekundarschule Sachsen-Anhalt · Physik · Realschulabschluss (`sekundarschule-sachsen-anhalt-rs-physik`) – 30 Platzhalter

| Klasse | Lernbereich / KSP | Thema | ID |
|---|---|---|---|
| Klasse 6 · Realschulabschluss | Schatten und Bilder untersuchen | Hohlspiegel | `sks-ph-rs-k6-licht-hohlspiegel` |
| Klasse 6 · Realschulabschluss | Bewegungen von Körpern beschreiben und messen | Gleichförmige und ungleichförmige Bewegung, Durchschnittsgeschwindigkeit | `sks-ph-rs-k6-bew6-durchschnitt` |
| Klasse 6 · Realschulabschluss | Bewegungen von Körpern beschreiben und messen | Relativität von Bewegungen und Größenordnungen | `sks-ph-rs-k6-bew6-relativitaet` |
| Klasse 6 · Realschulabschluss | Wärmeübergänge ermitteln und beeinflussen | Wärmequellen und ihre Nutzung | `sks-ph-rs-k6-waerme6-waermequellen` |
| Klasse 7 · Realschulabschluss | Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 1: Grundlagen) | Elektromotor (elektromotorisches Prinzip) | `sks-ph-rs-k7-elektrik-elektromotor` |
| Klasse 8 · Realschulabschluss | Energien und Arbeiten bilanzieren (Teil 2: Arbeit, Lage- und Bewegungsenergie) | Mechanische Arbeit und Energie | `sks-ph-rs-k8-energie-arbeit` |
| Klasse 8 · Realschulabschluss | Energien und Arbeiten bilanzieren (Teil 2: Arbeit, Lage- und Bewegungsenergie) | Potentielle und kinetische Energie | `sks-ph-rs-k8-energie-epot-ekin` |
| Klasse 8 · Realschulabschluss | Energien und Arbeiten bilanzieren (Teil 2: Arbeit, Lage- und Bewegungsenergie) | Energieerhaltungssatz der Mechanik | `sks-ph-rs-k8-energie-energieerhaltung` |
| Klasse 8 · Realschulabschluss | Wärmewirkungen erklären und Wärmeaustauschprozesse bilanzieren | Wetterphänomene (Nebel, Schnee, Hagel) | `sks-ph-rs-k8-waerme78-wetter` |
| Klasse 8 · Realschulabschluss | Wärmewirkungen erklären und Wärmeaustauschprozesse bilanzieren | Otto-/Dieselmotor und Perpetuum mobile | `sks-ph-rs-k8-waerme78-motor-perpetuum` |
| Klasse 8 · Realschulabschluss | Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 2: Widerstand, Schaltungen) | Elektrische Leistung und Arbeit | `sks-ph-rs-k8-elektrik-leistung-arbeit` |
| Klasse 8 · Realschulabschluss | Elektrische Ströme und ihre Wirkungen beeinflussen (Teil 2: Widerstand, Schaltungen) | Spannungsquellen (Leerlauf-/Klemmspannung) | `sks-ph-rs-k8-elektrik-spannungsquellen` |
| Klasse 9 · Realschulabschluss | Bewegungen von Körpern untersuchen, beschreiben und vorhersagen | Modell Punktmasse und Bezugssystem | `sks-ph-rs-k9-bew-punktmasse` |
| Klasse 9 · Realschulabschluss | Bereitstellung und Übertragung elektrischer Energie untersuchen und vergleichen | Energiespeicher | `sks-ph-rs-k9-eenergie-energiespeicher` |
| Klasse 10 · Realschulabschluss | Bewegungen von Körpern untersuchen, beschreiben und vorhersagen | Reibungsarbeit und Energieentwertung | `sks-ph-rs-k10-bew-reibungsarbeit` |
| Klasse 10 · Realschulabschluss | Bewegungen von Körpern untersuchen, beschreiben und vorhersagen | Bewegungsabläufe mit dem Energieerhaltungssatz voraussagen | `sks-ph-rs-k10-bew-energie-voraussage` |
| Klasse 10 · Realschulabschluss | Bewegungen von Körpern untersuchen, beschreiben und vorhersagen | Ordnung und Chaos bei Bewegungen | `sks-ph-rs-k10-bew-chaos` |
| Klasse 10 · Realschulabschluss | Wirkungen von Strahlung untersuchen und bewerten | Modell Atom | `sks-ph-rs-k10-strahlung-atommodell` |
| Klasse 10 · Realschulabschluss | Wirkungen von Strahlung untersuchen und bewerten | Zerfallsgleichungen aufstellen | `sks-ph-rs-k10-strahlung-zerfallsgleichung` |
| Klasse 10 · Realschulabschluss | Wirkungen von Strahlung untersuchen und bewerten | Wirkungen von Strahlung: Ionisation, thermische Wirkung, Risiken | `sks-ph-rs-k10-strahlung-wirkungen-risiken` |
| Klasse 10 · Realschulabschluss | Eigenschaften der Schallausbreitung nutzen | Erzwungene Schwingung und Resonanz | `sks-ph-rs-k10-schall-resonanz` |
| Klasse 10 · Realschulabschluss | Eigenschaften der Schallausbreitung nutzen | Schallerzeugung und Schallquellen | `sks-ph-rs-k10-schall-schallentstehung` |
| Klasse 10 · Realschulabschluss | Eigenschaften der Schallausbreitung nutzen | Schallausbreitung (Reflexion, Beugung, Interferenz, Absorption) | `sks-ph-rs-k10-schall-schallausbreitung` |
| Klasse 10 · Realschulabschluss | Eigenschaften der Schallausbreitung nutzen | Schallgeschwindigkeit | `sks-ph-rs-k10-schall-schallgeschwindigkeit` |
| Klasse 10 · Realschulabschluss | Eigenschaften der Schallausbreitung nutzen | Hörbereiche, Lautstärke, Lärm und Lärmschutz | `sks-ph-rs-k10-schall-laerm` |
| Klasse 10 · Realschulabschluss | Optische Phänomene beschreiben und mit verschiedenen Modellen erklären | Lichtentstehung, kontinuierliches Spektrum und Linienspektrum | `sks-ph-rs-k10-optik-lichtentstehung` |
| Klasse 10 · Realschulabschluss | Optische Phänomene beschreiben und mit verschiedenen Modellen erklären | Polarisation | `sks-ph-rs-k10-optik-polarisation` |
| Klasse 10 · Realschulabschluss | Optische Phänomene beschreiben und mit verschiedenen Modellen erklären | Natürliche optische Phänomene (z. B. Regenbogen) | `sks-ph-rs-k10-optik-naturphaenomene` |
| Klasse 10 · Realschulabschluss | Experimente mit digitalen Werkzeugen planen, durchführen und auswerten | Kalibrierung von Messgeräten und Sensoren | `sks-ph-rs-k10-digital-kalibrierung` |
| Klasse 10 · Realschulabschluss | Experimente mit digitalen Werkzeugen planen, durchführen und auswerten | Messwerterfassung und Videoanalyse | `sks-ph-rs-k10-digital-videoanalyse` |

Kurze Runden (Master-Pool < 10):
- `sks-ph-rs-k9-eenergie-versorgung` (Energieumwandlung und Kraftwerke): Runde 9
- `sks-ph-rs-k10-strahlung-radioaktivitaet` (Natürliche Radioaktivität): Runde 5


---

## Umsetzung (Entscheidung Nutzer 03.12.2026)

- **Ablage:** neuer, unsichtbarer **Physik-Ergänzungspool** (`physikErgaenzung*`, IDs `ph-erg-…`, Quellen-Referenz `physik-erg:<id>`). Er gehört zu keinem Lehrplan-Pack und erscheint nicht in Gym Sachsen. Ziel-Pack-Themen, deren Quellen nur aus dem Ergänzungspool stammen und noch nicht freigegeben sind, werden `neu: true` / `released: false` (nur Prüfer/Entwickler), bis der Nutzer freigibt.
- **Umfang:** komplett A + B, in Wellen.

| Schritt | Inhalt | Modell |
|---|---|---|
| U0a | Lücken-Katalog: 176 Platzhalter zu Ergänzungs-Themen bündeln (Niveau HS/RS/Gym/Oberstufe, Ziel-Pack-Themen, Lehrplan-Beleg) → `docs/lehrplan-mapping/physik-ergaenzung-katalog.md` | Sonnet |
| U0b | Infrastruktur Ergänzungspool, Sperr-Logik, Guard-/Qualitätstests | Sonnet |
| U1 | Inhalte je Themengruppe (Mechanik/Energie, Elektrik, Wärme/Motoren/Wetter, Optik/Schall/Astronomie, Strahlung, Wahlbereiche/Methoden, Gym-ST Jg 10 + Oberstufe) in eigenen Dateien, Regel 0c | Sonnet (parallel, je Gruppe eine Datei) |
| U2 | Review je Gruppe, Mapping in `physikLehrplanData*.ts`, Tests, Export | Sonnet + Controller |
| U3 (B) | Fabrik-Fallback-Themen handgeschrieben, HS-taugliche Varianten für „Vorsicht“-Zuordnungen (im Ergänzungspool, Mapping umhängen), kurze Runden auffüllen, LK-Niveaupunkte | Sonnet |

## Stand U2 (10.12.2026)

- Mapping aus dem Katalog (A + B + Mischungen) in `physikLehrplanDataOs/GymSt/Sks.ts` eingetragen. `PHYSIK_ERG_RELEASED_IDS` bleibt leer: reine Erg-Themen sind gesperrt (neu/released:false), Mischthemen mischen die Erg-Quelle bis zur Freigabe nicht ein (freigegebene Ansicht unverändert, Guard-Test in `physikLehrplanPacks.test.ts`).
- Platzhalter befüllt (jetzt gesperrt spielbar): OS-HS 27, OS-RS 40, Gym ST 59, SKS-HS 15, SKS-RS 30 = 171. Verbleibende Platzhalter: 0.
- Mischthemen (Erg-Quelle zusätzlich zur Master-Quelle, gleiche Gewichte): 69 Pack-Themen (65 + 4 Radioaktivität-Themen, siehe unten).
- Kurze Runden (`PHYSIK_PACK_SHORT_POOLS`) unverändert: In der freigegebenen Ansicht bleibt der Master-Pool maßgeblich. Das B-Thema `ph-erg-strahl-natuerliche-radioaktivitaet` ist geschrieben (20 Identitäten, `physikErgStrahlPart3.ts`, gesperrt bis Freigabe) und als Mischquelle `physik-erg:<id>` in `os-ph-hs-k9-lb3-radioaktivitaet`, `os-ph-rs-k9-lb2-radioaktivitaet`, `sks-ph-hs-k9-strahlung-radioaktivitaet`, `sks-ph-rs-k10-strahlung-radioaktivitaet` gemappt.
- Docs `docs/lehrplan-mapping/*-physik.md`: Platzhalter-Zeilen auf Erg-Thema umgestellt, Vermerk „gesperrt bis Freigabe“.

## Freigabe (10.12.2026)

Der Nutzer hat alle Themen des Physik-Ergänzungspools freigegeben (`PHYSIK_ERG_RELEASED_IDS` = alle IDs). Reine Erg-Themen sind spielbar und freigegeben, Mischthemen mischen die Erg-Quellen ein. `PHYSIK_PACK_SHORT_POOLS` ist leer (alle Runden 10 ohne Wiederholung). Release 0.31.0. Offen: U3 (B1 Fabrik-Fallback-Themen im Master, LK-Niveaupunkte).
