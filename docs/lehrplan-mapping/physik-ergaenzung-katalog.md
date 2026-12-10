# Physik-Ergänzungspool: Katalog der Ergänzungs-Themen (U0a)

Stand 03.12.2026. Bündelt die leeren Platzhalter-Themen der fünf Physik-Lehrplan-Packs zu Ergänzungs-Themen für den unsichtbaren Physik-Ergänzungspool (`physikErgaenzung*`, IDs `ph-erg-<gruppe>-<slug>`, Quellen-Referenz `physik-erg:<id>`). Reine Analyse, kein Code geändert. Grundlage: `docs/superpowers/plans/2026-12-03-physik-lehrplan-luecken.md` (Abschnitte A, B, C, Umsetzung), `docs/lehrplan-mapping/*-physik.md`, `src/curriculum/physikLehrplanData{Os,GymSt,Sks}.ts`, `physikLehrplanPacks.ts`, Master-Themenliste.

## 0. Konventionen

- **Anzahl Platzhalter:** Der Plan nennt in der Überschrift 176, die tatsächlich gelisteten und im Code mit `sources: []` belegten Platzhalter sind **171** (OS-HS 27, OS-RS 40, Gym ST 59, SKS-HS 15, SKS-RS 30). Alle 171 sind unten abgedeckt. Falls 176 gemeint sind, fehlen 5 Einträge außerhalb der Listen im Plan.
- **Pack-Kürzel in diesem Dokument:** `oberschule-sachsen-hs-physik` (OS-HS), `oberschule-sachsen-rs-physik` (OS-RS), `gym-sachsen-anhalt-physik` (Gym ST), `sekundarschule-sachsen-anhalt-hs-physik` (SKS-HS), `sekundarschule-sachsen-anhalt-rs-physik` (SKS-RS). Ziel-Themen sind als `packId: topicId` angegeben.
- **Niveau (`level`):** `hs`, `rs`, `gym` (Gymnasium Sek I, Jg. 6 bis 9), `ost` (Gym ST Jg. 10 Einführungsphase und Qualifikationsphase gA/eA; gA/eA steht im Titel). **Mitnutzbar (`also`):** Wo Hauptschul- und Realschullehrplan denselben Inhalt in derselben Tiefe nennen, gibt es ein Thema, das auf dem niedrigeren Niveau geschrieben wird (`level` = niedrigstes Niveau) und von den höheren Ziel-Packs mitgenutzt wird. Der Aufgabenautor hält sich dann an das niedrigste Niveau (Zahlen einfach, HS-tauglich). Wo Rechenanteil oder Tiefe sich unterscheiden, gibt es getrennte Themen je Niveau.
- **Einmal je Pack:** Ein Ergänzungs-Thema wird je Pack höchstens einmal als Quelle gesetzt. Wo ein Pack mehrere inhaltsgleiche Platzhalter hat (besonders Gym ST gA/eA: Polarisation, Dispersion, Röntgen, Planck), gibt es getrennte Themen. Das Skript, das den Katalog erzeugte, prüft das automatisch (keine Doppelnutzung gefunden).
- **Mehrere Ergänzungs-Themen je Platzhalter** sind erlaubt (Pack-Themen können mehrere Quellen haben). So decken etwa die SKS-Platzhalter „Otto-/Dieselmotor und Perpetuum mobile“ zwei Themen ab.
- **Anforderung an Inhaltsagenten:** Je Thema ≥13 verschiedene Aufgabenidentitäten (Regel 0c, MC ≤35 %, Rechnen ≤50 %, dedupeKey), selbst formuliert, Interaktionen aus den Widgets in `src/curriculum/taskHelpers.ts` (`meterReadTask`, `rayDiagramTask`, `circuitBuildTask`, `coordinateDrawTask`, `coordinateClickTask`, `numberLineMultiTask`, `barChartTask`, `dragDropSortTask`, `dragDropSlotsTask`, `multiSelectTask`, `choicePickTask`, `pairMatchTask`, `clozeMultiTask`, `imageLabelSlotsTask`, `causeEffectTask`, `paramSliderTask`, `equationStepsTask`, `iconBelongTask`, `constructionStepsTask`, `rulerMeasureTask`, `angleProtractorTask`, `valueTask`). Die Interaktionsvorschläge sind Ideen; Passung zur Aufgabe entscheidet der Autor.
- **Gruppen** (eine Datei je Gruppe): `mech`, `energie`, `elek`, `waerme`, `optik`, `schall`, `strahl`, `wahl`, `ost10`, `ostmw`, `ostem`. Gegenüber dem Auftrag wurden `mech` (Energie in `energie`), `optik` (Schall in `schall`) und `ost` (in `ost10`, `ostmw`, `ostem`) geteilt, damit keine Gruppe über 15 Themen kommt.
- **Entscheidung Gym ST Jg. 10 Radioaktivität:** Die sechs Platzhalter (Atomkern, Zerfallsgleichungen, stochastischer Zerfall, Halbwertszeit/C14, Aktivität, Strahlenwirkung) liegen in `ost10` (nicht `strahl`), weil Einführungsphase und Rechenniveau (Zerfallsgesetz mit e-Funktion) Oberstufenniveau haben. `strahl` enthält nur Sek-I-Themen für OS und SKS.
- **Lehrplan-Verweise** sind aus den Mapping-Dokumenten übernommen (OS-LP 2025, Gym-ST-Fachlehrplan Gymnasium, SKS-Fachlehrplan 2019); Seitenzahlen = gedruckte Seiten im PDF.

## A. Katalog der Ergänzungs-Themen (Platzhalter-Abdeckung)

### Gruppe `mech` – Mechanik: Bewegung, Bezugssysteme, Gleichgewicht, einfache Maschinen (14 Themen)

#### `ph-erg-mech-durchschnittsgeschwindigkeit` – Durchschnittsgeschwindigkeit (Gesamtweg durch Gesamtzeit)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Durchschnittsgeschwindigkeit als Quotient aus Gesamtweg und Gesamtzeit, auch mit Pausen und wechselnden Abschnitten
  - Unterschied gleichförmige und ungleichförmige Bewegung; Durchschnitt ist nicht der Mittelwert der Teilgeschwindigkeiten
  - Umrechnen m/s und km/h, Größenordnungen (Fußgänger, Rad, Auto, Zug)
  - Aus Weg-Zeit-Tabellen und abschnittsweise geraden Weg-Zeit-Diagrammen v ablesen oder berechnen
- **Interaktionen:** valueTask (v, s, t mit Einheit), coordinateDrawTask (Weg-Zeit-Linienzug zeichnen), coordinateClickTask (Punkt im s-t-Diagramm), multiSelectTask (Aussagen prüfen), dragDropSortTask (Fahrten nach v ordnen)
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lb2-durchschnittsgeschwindigkeit`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lb2-durchschnittsgeschwindigkeit`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k6-bew6-durchschnitt`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k6-bew6-durchschnitt`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 2, S. 7 · SKS-LP §3.2, S. 13

#### `ph-erg-mech-durchschnitt-momentan-gym` – Durchschnitts- und Momentangeschwindigkeit, ungleichförmige Bewegung (Gymnasium Jg. 6)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Momentangeschwindigkeit (Tacho) gegenüber Durchschnittsgeschwindigkeit über eine Strecke
  - Ungleichförmige Bewegung in Etappen: Teilstrecken und Teilzeiten, Gesamtmittel berechnen
  - Steigung im Weg-Zeit-Diagramm als Geschwindigkeit, Vergleich Sekante und Tangente nur anschaulich
  - Messung von Zeiten und Strecken mit Plausibilitätsprüfung (Verknüpfung zu Messen-Thema)
- **Interaktionen:** valueTask, coordinateDrawTask (s-t-Diagramm), meterReadTask (Tacho/Stoppuhr), numberLineMultiTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k6-koerper-durchschnitt`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29

#### `ph-erg-mech-relativitaet-bewegung` – Relativität von Bewegungen und Größenordnungen

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Ruhe und Bewegung hängen vom Bezugskörper ab (Zug, Fahrgast, Bahnsteig; Erde, Sonne)
  - Beispiele aus Alltag und Technik für relative Bewegung erklären
  - Größenordnungen von Geschwindigkeiten und Entfernungen (Schnecke bis Licht, Fußweg bis Erdumfang) einordnen
  - Einfaches Addieren und Subtrahieren von Geschwindigkeiten bei gleicher oder entgegengesetzter Richtung
- **Interaktionen:** choicePickTask, multiSelectTask, dragDropSortTask (Größenordnungen sortieren), pairMatchTask (Situation zu Bezugssystem), numberLineMultiTask (Zehnerpotenzen)
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k6-bew6-relativitaet`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k6-bew6-relativitaet`
- **Lehrplan:** SKS-LP §3.2, S. 13

#### `ph-erg-mech-punktmasse-bezugssystem` – Modell Punktmasse und Bezugssystem (qualitativ)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Körper als Punktmasse idealisieren: wann das Modell sinnvoll ist (Auto auf der Autobahn) und wann nicht
  - Bezugssystem wählen und Koordinatenursprung festlegen, Bewegungsbeschreibung in verschiedenen Systemen
  - Ort, Weg und Verschiebung am Zahlenstrahl unterscheiden
  - Grenzen des Modells (Drehung, Ausdehnung) benennen
- **Interaktionen:** choicePickTask, multiSelectTask, numberLineMultiTask, coordinateClickTask, pairMatchTask, causeEffectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k9-bew-punktmasse`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k9-bew-punktmasse`
- **Lehrplan:** SKS-LP RS §3.4 S. 19 / HS §3.5 S. 26

#### `ph-erg-mech-bezugssystem-gym` – Modell Punktmasse, Bezugssystem und Relativität der Bewegung (Gymnasium Jg. 9)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Punktmassenmodell begründen und Bezugssystem mit Koordinatenachsen festlegen
  - Geschwindigkeiten in verschiedenen Bezugssystemen (Fluss, Boot; Zug, Fahrgast) berechnen
  - Bahnkurven in zwei Bezugssystemen vergleichen (Fall aus fahrendem Zug)
  - Bewegungsgleichung x(t) im gewählten System aufstellen
- **Interaktionen:** valueTask, coordinateDrawTask (Bahn in zwei Systemen), coordinateClickTask, multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k9-mechanik-punktmasse-bezugssystem`
- **Lehrplan:** ST-Gym-LP 3.4 KSP „Mechanik der Punktmasse“, S. 45–46

#### `ph-erg-mech-ordnung-chaos` – Ordnung und Chaos bei Bewegungen

- **Niveau:** rs (Realschule) | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Deterministische Bewegungen: gleiche Anfangsbedingungen führen zu gleichem Verlauf
  - Empfindliche Abhängigkeit von Anfangsbedingungen (Doppelpendel, Billard, Wetter), Vorhersagegrenzen
  - Regelmäßige und unregelmäßige Bewegungen am Verlauf (Diagramm) unterscheiden
  - Bewertung: Wann ist eine Vorhersage sinnvoll, wann nicht
- **Interaktionen:** choicePickTask, multiSelectTask, coordinateClickTask (zwei Kurven vergleichen), causeEffectTask, dragDropSortTask (Systeme nach Vorhersagbarkeit)
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-bew-chaos`
- **Lehrplan:** SKS-LP RS §3.4 S. 19 / HS §3.5 S. 26

#### `ph-erg-mech-schwingungsenergie` – Energieumwandlungen bei Schwingungen, gedämpfte und ungedämpfte Schwingung

- **Niveau:** rs (Realschule) | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Fadenpendel und Federpendel: Wechsel von potenzieller, kinetischer und Spannenergie in den Umkehr- und Nulldurchgangspunkten
  - Gedämpfte Schwingung: Energie geht durch Reibung als Wärme verloren, Amplitude nimmt ab
  - Ungedämpfte Schwingung durch Energiezufuhr (Uhr, Schaukel)
  - Amplituden-Zeit-Diagramme zuordnen und deuten
- **Interaktionen:** imageLabelSlotsTask (Pendelstellungen mit Energieform beschriften), coordinateDrawTask (Amplitudenverlauf), multiSelectTask, causeEffectTask, valueTask (einfache Höhen- und Energiebilanz)
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb4-schwingungsenergie`
- **Lehrplan:** OS-LP 2025, Kl. 9 RS, LB 4, S. 34

#### `ph-erg-mech-wuerfe-ueberlagerung` – Überlagerung von Bewegungen: senkrechter, waagerechter und schräger Wurf

- **Niveau:** rs (Realschule) | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Unabhängigkeit von Bewegungsanteilen: waagerecht gleichförmig, senkrecht beschleunigt (Prinzip der ungestörten Überlagerung)
  - Wurfbahnen qualitativ unterscheiden (senkrecht, waagerecht, schräg) und Wurfparabel erkennen
  - Steig- und Fallzeit sowie Wurfweite bei einfachen Zahlen abschätzen
  - Alltags- und Sportbeispiele (Kugelstoßen, Basketball, Wasserstrahl) auswerten
- **Interaktionen:** coordinateDrawTask (Wurfbahn), coordinateClickTask (Scheitelpunkt, Aufprallpunkt), valueTask, multiSelectTask, dragDropSortTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k9-lbw3-wuerfe`
- **Lehrplan:** OS-LP 2025, Kl. 9 RS, Wahlbereich 3, S. 35

#### `ph-erg-mech-anfangsbedingungen-ueberlagerung` – Bewegungen mit Anfangsbedingungen und Überlagerung (Superposition)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Bewegungsgleichungen mit Anfangsort x0 und Anfangsgeschwindigkeit v0 aufstellen und auswerten
  - Superposition von Bewegungen in x- und y-Richtung (Überquerung eines Flusses, Wurf), Betrag und Richtung der Gesamtgeschwindigkeit
  - Treffpunkt- und Überholaufgaben zweier Körper
  - Zeit-Weg- und Zeit-Geschwindigkeit-Diagramme mit Startwerten zeichnen und lesen
- **Interaktionen:** valueTask, coordinateDrawTask, coordinateClickTask, equationStepsTask, paramSliderTask (Startwerte variieren)
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k9-mechanik-ueberlagerung`
- **Lehrplan:** ST-Gym-LP 3.4 KSP „Mechanik der Punktmasse“, S. 45–46

#### `ph-erg-mech-gleichgewichtsarten` – Gleichgewichtsarten: stabil, labil, indifferent

- **Niveau:** rs (Realschule) | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Stabiles, labiles und indifferentes Gleichgewicht an Beispielen (Kugel in Schale, auf Kuppe, auf Ebene) unterscheiden
  - Kriterium: Hebt oder senkt sich der Schwerpunkt bei kleiner Auslenkung
  - Standfestigkeit: Unterstützungsfläche und Schwerpunktlage (Stehaufmännchen, Turm, Fahrzeug)
  - Technik- und Sportbeispiele (Kran, Seiltänzer, Fahrrad) einordnen
- **Interaktionen:** iconBelongTask (Beispiel zu Gleichgewichtsart), pairMatchTask, multiSelectTask, imageLabelSlotsTask, causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k7-lbw3-gleichgewichtsarten`
- **Lehrplan:** OS-LP 2025, Kl. 7 RS, Wahlbereich 3, S. 26

#### `ph-erg-mech-schwerpunkt` – Schwerpunkt regelmäßiger und unregelmäßiger Körper, stabile Konstruktionen

- **Niveau:** rs (Realschule) | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Schwerpunkt regelmäßiger Körper (Rechteck, Kreis, Stab) geometrisch bestimmen
  - Schwerpunkt unregelmäßiger Körper experimentell durch Aufhängen an zwei Punkten (Lotlinien) finden
  - Kippbedingung: Lot durch den Schwerpunkt liegt innerhalb der Standfläche
  - Stabile Konstruktionen (tiefer Schwerpunkt, breite Basis) bewerten und verbessern
- **Interaktionen:** coordinateClickTask (Schwerpunkt anklicken), constructionStepsTask (Lotlinien), rulerMeasureTask, multiSelectTask, valueTask (Hebelabstände einfach)
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k7-lbw3-schwerpunkt`
- **Lehrplan:** OS-LP 2025, Kl. 7 RS, Wahlbereich 3, S. 26

#### `ph-erg-mech-getriebe-drehbewegung` – Umwandlung von Drehbewegungen in geradlinige Bewegungen, einfache Getriebe

- **Niveau:** rs (Realschule) | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Kurbel, Exzenter, Zahnstange-Ritzel, Schneckengetriebe: Drehbewegung wird zu Hin- und Herbewegung
  - Zahnradgetriebe: Übersetzungsverhältnis aus Zähnezahlen, Drehrichtung, Drehzahl
  - Kettenschaltung und Fahrradantrieb als Anwendungsfall
  - Zuordnung Getriebeart zu Maschine (Nähmaschine, Bohrmaschine, Scheibenwischer)
- **Interaktionen:** pairMatchTask, valueTask (Übersetzung, Drehzahl), imageLabelSlotsTask, multiSelectTask, dragDropSlotsTask (Antriebskette)
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k7-lbw2-getriebe`
- **Lehrplan:** OS-LP 2025, Kl. 7 RS, Wahlbereich 2, S. 26

#### `ph-erg-mech-wechselwirkung-folgen` – Wechselwirkungen von Körpern und ihre Folgen

- **Niveau:** gym (Gymnasium Sek I), mitnutzbar für rs | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Wechselwirkungsprinzip: Kraft und Gegenkraft greifen an verschiedenen Körpern an und sind gleich groß
  - Folgen von Wechselwirkungen: Verformung, Änderung des Bewegungszustands, Rückstoß
  - Kräftepaare bei Stoß, Raketenantrieb, Schwimmen, Gehen erkennen und zeichnen
  - Typische Fehlvorstellungen (größerer Körper übt größere Kraft aus) erkennen
- **Interaktionen:** multiSelectTask, causeEffectTask, pairMatchTask, coordinateDrawTask (Kraftpfeile), choicePickTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-kraefte-wechselwirkung`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34

#### `ph-erg-mech-stoffe-stoffeigenschaften` – Reinstoffe, Stoffgemische und Stoffeigenschaften

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `mech`
- **Inhalte/Kompetenzen:**
  - Reinstoff und Stoffgemisch unterscheiden (homogen, heterogen) und Trennverfahren kennen (Filtern, Sieben, Destillieren)
  - Stoffeigenschaften: Dichte, Schmelz- und Siedetemperatur, Leitfähigkeit, Magnetisierbarkeit, Löslichkeit
  - Stoff über Kennwerte anhand einer Tabelle identifizieren
  - Einfache Eigenschaftsmessungen planen und auswerten
- **Interaktionen:** multiSelectTask, pairMatchTask, dragDropSortTask, valueTask (Dichte aus Tabelle), meterReadTask, clozeMultiTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k6-koerper-stoffe`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Eigenschaften und Bewegung von Körpern und Teilchen“, S. 28–29

### Gruppe `energie` – Arbeit, Leistung, Energie, Energieerhaltung (9 Themen)

#### `ph-erg-energie-arbeit-w-fs` – Mechanische Arbeit W = F·s (Hub-, Verformungs- und Reibungsarbeit)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `energie`
- **Inhalte/Kompetenzen:**
  - Arbeit entsteht, wenn eine Kraft längs eines Weges wirkt; Je-desto-Aussagen (mehr Kraft oder Weg, mehr Arbeit)
  - W = F·s mit F in Wegrichtung; Einheit Joule = Newtonmeter, Umrechnung kJ
  - Hubarbeit W = m·g·h, Verformungsarbeit (Feder spannen), Reibungsarbeit am Beispiel
  - Arbeit als Energieübertragung: verrichtete Arbeit gleich Energieänderung
  - Kraft-Weg-Diagramm: Fläche entspricht der Arbeit (bei konstanter Kraft)
- **Interaktionen:** valueTask (W, F, s, m, h), coordinateDrawTask (F-s-Diagramm), coordinateClickTask, multiSelectTask (Hebt er Arbeit? Gleich/ungleich), dragDropSlotsTask (Formel umstellen), pairMatchTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lb1-arbeit`; `oberschule-sachsen-rs-physik: os-ph-rs-k7-lb1-arbeit`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-energie-arbeit`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-energie-arbeit`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, LB 1, S. 11 · OS-LP 2025, Kl. 7 RS, LB 1, S. 24 · SKS-LP §3.3, S. 16

#### `ph-erg-energie-arbeit-gym78` – Mechanische Arbeit W = F·s (Gymnasium Jg. 7/8)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `energie`
- **Inhalte/Kompetenzen:**
  - Arbeit für F parallel s und F konstant berechnen; Einheit Joule
  - Kraft-Weg-Diagramm, Fläche unter der Kurve, Federspannarbeit als Dreiecksfläche (qualitativ bis einfache Zahlen)
  - Goldene Regel der Mechanik: Kraftersparnis wird durch längeren Weg bezahlt, Arbeit bleibt gleich (Hebel, Rolle, schiefe Ebene)
  - Hubarbeit und Beschleunigungsarbeit im Vergleich
- **Interaktionen:** valueTask, coordinateDrawTask, equationStepsTask, multiSelectTask, dragDropSlotsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-kraefte-arbeit`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Kräfte und ihre Wirkungen“, S. 33–34

#### `ph-erg-energie-leistung-p-wt` – Mechanische Leistung P = W/t

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `energie`
- **Inhalte/Kompetenzen:**
  - Leistung als Arbeit pro Zeit; Einheit Watt, kW, Pferdestärke zur Einordnung
  - P = W/t nach allen Größen umstellen und anwenden (Treppe, Kran, Radfahrer)
  - Vergleich der Leistung von Maschinen und Lebewesen (Je-desto: gleiche Arbeit, kürzere Zeit, größere Leistung)
  - Abschätzen der eigenen Leistung beim Treppensteigen, Messplan mit Stoppuhr
- **Interaktionen:** valueTask, dragDropSortTask (Leistungen ordnen), pairMatchTask, multiSelectTask, meterReadTask (Stoppuhr)
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lb1-leistung`; `oberschule-sachsen-rs-physik: os-ph-rs-k7-lb1-leistung`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, LB 1, S. 11 · OS-LP 2025, Kl. 7 RS, LB 1, S. 24

#### `ph-erg-energie-energieerhaltung-prinzip` – Prinzip der Erhaltung der Energie (Energieformen und Umwandlungen)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `energie`
- **Inhalte/Kompetenzen:**
  - Energie geht nicht verloren und entsteht nicht neu, sie wird umgewandelt und übertragen
  - Energieformen (Lage, Bewegung, Spannung, Wärme) und Umwandlungsketten im Alltag erkennen
  - Entwertung: nutzbare und nicht mehr nutzbare Energie (Reibung, Wärme)
  - Mechanische Energiebilanz mit einfachen Zahlen (Anfangs- und Endzustand vergleichen), Unmöglichkeit des Perpetuum mobile als Folgerung
- **Interaktionen:** dragDropSortTask (Umwandlungskette), pairMatchTask, valueTask (Epot→Ekin), multiSelectTask, imageLabelSlotsTask (Energiefluss beschriften), causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lb2-energieerhaltung`; `oberschule-sachsen-rs-physik: os-ph-rs-k7-lb2-energieerhaltung`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-energie-energieerhaltung`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-energie-energieerhaltung`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, LB 2, S. 11 · OS-LP 2025, Kl. 7 RS, LB 2, S. 24 · SKS-LP §3.3, S. 16

#### `ph-erg-energie-epot-ekin` – Potenzielle und kinetische Energie

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `energie`
- **Inhalte/Kompetenzen:**
  - Lageenergie E_pot = m·g·h berechnen (gehobener Körper, Stausee, Aufzug)
  - Bewegungsenergie: wächst mit Masse und mit der Geschwindigkeit, Je-desto-Aussagen und Verdopplungsbeispiele
  - E_kin = ½·m·v² bei einfachen Zahlen anwenden, Einheiten und Größenordnungen
  - Umwandlung E_pot in E_kin beim Fallen und Rollen
- **Interaktionen:** valueTask, dragDropSlotsTask (Formel), multiSelectTask, pairMatchTask, paramSliderTask (h und v variieren)
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-energie-epot-ekin`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-energie-epot-ekin`
- **Lehrplan:** SKS-LP §3.3, S. 16

#### `ph-erg-energie-hubarbeit-energie-gym` – Hubarbeit, potenzielle und kinetische Energie, Energieerhaltung (Gymnasium Jg. 9)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `energie`
- **Inhalte/Kompetenzen:**
  - Hubarbeit, Spannenergie, E_pot und E_kin berechnen und ineinander umrechnen
  - Energieerhaltungssatz der Mechanik auf Fall, Pendel, Achterbahn und schiefe Ebene anwenden
  - Geschwindigkeit am tiefsten Punkt aus Höhe bestimmen, Gültigkeitsgrenzen (Reibung vernachlässigt)
  - Energie-Höhen- und Energie-Weg-Diagramme lesen und zeichnen
- **Interaktionen:** valueTask, coordinateDrawTask (Energie-Weg-Diagramm), equationStepsTask, multiSelectTask, imageLabelSlotsTask, paramSliderTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k9-mechanik-arbeit-energie`
- **Lehrplan:** ST-Gym-LP 3.4 KSP „Mechanik der Punktmasse“, S. 45–46

#### `ph-erg-energie-reibungsarbeit-energiebilanz` – Reibungsarbeit, Energieentwertung und Energiebilanz

- **Niveau:** rs (Realschule), mitnutzbar für gym | **Gruppe:** `energie`
- **Inhalte/Kompetenzen:**
  - Reibungsarbeit W_R = F_R·s als Umwandlung kinetischer oder potenzieller Energie in Wärme
  - Energiebilanz mit Reibung: E_Anfang = E_Ende + W_R, Bremsweg und auslaufendes Fahrzeug
  - Entwertung von Energie: Wärme verteilt sich, ist nicht zurückzugewinnen
  - Wirkungsgrad aus Nutz- und Gesamtenergie bei mechanischen Anlagen
- **Interaktionen:** valueTask, equationStepsTask, coordinateDrawTask (Energiebilanz-Balken), barChartTask (Energieanteile), multiSelectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-bew-reibungsarbeit`; `gym-sachsen-anhalt-physik: st-ph-k9-mechanik-reibungsarbeit`
- **Lehrplan:** SKS-LP RS §3.4 S. 19 / HS §3.5 S. 26 · ST-Gym-LP 3.4 KSP „Mechanik der Punktmasse“, S. 45–46

#### `ph-erg-energie-energie-voraussage` – Bewegungsabläufe mit dem Energieerhaltungssatz voraussagen

- **Niveau:** rs (Realschule) | **Gruppe:** `energie`
- **Inhalte/Kompetenzen:**
  - Aus Anfangsenergie Endgeschwindigkeit oder Maximalhöhe voraussagen (Achterbahn, Pendel, Skisprung, senkrechter Wurf)
  - Energiebilanz mehrerer Streckenpunkte aufstellen und vergleichen
  - Grenzen der Voraussage: Reibung, Luftwiderstand, Rotation
  - Plausibilität prüfen und Größenordnungen abschätzen
- **Interaktionen:** valueTask, coordinateClickTask (Punkt auf Bahn), barChartTask, imageLabelSlotsTask, multiSelectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-bew-energie-voraussage`
- **Lehrplan:** SKS-LP RS §3.4 S. 19 / HS §3.5 S. 26

#### `ph-erg-energie-wasserkraft-wasserrad` – Nutzung der Wasserenergie: Wasserräder und Wasserturbinen

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `energie`
- **Inhalte/Kompetenzen:**
  - Oberschlächtiges, mittelschlächtiges und unterschlächtiges Wasserrad: Funktion und Wirkungsgrad
  - Energiekette Wasser mit Fallhöhe, Rad oder Turbine, Generator
  - Turbinenarten (Pelton, Francis, Kaplan) nach Fallhöhe und Durchfluss zuordnen
  - Wasserleistung P = ρ·g·h·Q einfach abschätzen, historische und heutige Nutzung
- **Interaktionen:** pairMatchTask, imageLabelSlotsTask, dragDropSortTask (Energiekette), valueTask, multiSelectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lbw2-wasser-nutzung`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, Wahlbereich 2, S. 13

### Gruppe `elek` – Elektrik, Motor, Sicherung, Spannungsquellen, Energiespeicher, Magnetismus (13 Themen)

#### `ph-erg-elek-elektrische-leistung-und-arbeit` – Elektrische Leistung P = U·I und elektrische Arbeit E = P·t

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Leistung eines Geräts aus Spannung und Stromstärke berechnen, Typschilder lesen
  - Elektrische Arbeit (Energie) E = P·t, Einheiten Wh, kWh und Joule
  - Energiekosten aus Leistung, Betriebsdauer und Preis je kWh berechnen
  - Vergleich von Geräten, Standby, Glühlampe und LED, Sicherung und zulässige Leistung
  - Zählerablesung (Zählerstand Differenz) zur Energiebestimmung
- **Interaktionen:** valueTask, meterReadTask (Stromzähler, Voltmeter, Amperemeter), dragDropSortTask (Geräte nach P), pairMatchTask, multiSelectTask, barChartTask (Kosten)
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lb3-elektrische-leistung`; `oberschule-sachsen-rs-physik: os-ph-rs-k7-lb3-elektrische-leistung`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-elektrik-leistung-arbeit`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-elektrik-leistung-arbeit`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, LB 3, S. 12 · OS-LP 2025, Kl. 7 RS, LB 3, S. 25 · SKS-LP §3.3, S. 18

#### `ph-erg-elek-kurzschluss-sicherungen` – Kurzschluss und Sicherungen

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Kurzschluss: sehr kleiner Widerstand, sehr große Stromstärke, Erwärmung und Brandgefahr
  - Überlastung durch zu viele Geräte an einer Leitung
  - Schmelzsicherung, Leitungsschutzschalter, FI-Schalter: Wirkprinzip und Einsatz
  - Verhalten und Schutzmaßnahmen im Haushalt (Schutzleiter, defekte Kabel)
- **Interaktionen:** circuitBuildTask (Sicherung einbauen, Kurzschlussweg erkennen), multiSelectTask, pairMatchTask, causeEffectTask, valueTask (Nennstrom einer Sicherung, Gesamtstrom)
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k8-lb1-kurzschluss-sicherungen`; `oberschule-sachsen-rs-physik: os-ph-rs-k8-lb1-kurzschluss-sicherungen`
- **Lehrplan:** OS-LP 2025, Kl. 8 HS, LB 1, S. 15 · OS-LP 2025, Kl. 8 RS, LB 1, S. 28

#### `ph-erg-elek-elektromotor-gleichstrom` – Elektromotor und Gleichstrommotor: Aufbau, Wirkprinzip, Anwendung

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Stromdurchflossener Leiter im Magnetfeld erfährt eine Kraft (elektromotorisches Prinzip)
  - Aufbau Gleichstrommotor: Dauermagnet oder Elektromagnet, Rotor mit Spule, Kommutator (Polwender), Kohlebürsten
  - Warum der Kommutator die Drehrichtung erhält, Einfluss von Stromstärke und Windungszahl auf Drehkraft und Drehzahl
  - Energieumwandlung elektrisch in mechanisch, Wirkungsgrad, Anwendungen (Spielzeug, Haushaltsgerät, E-Auto)
- **Interaktionen:** imageLabelSlotsTask (Bauteile beschriften), pairMatchTask, multiSelectTask, causeEffectTask (Änderung, Wirkung), dragDropSortTask (Energiekette)
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb2-gleichstrommotor`; `oberschule-sachsen-rs-physik: os-ph-rs-k10-lb1-gleichstrommotor`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k7-elektrik-elektromotor`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k7-elektrik-elektromotor`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 2, S. 19 · OS-LP 2025, Kl. 10 RS, LB 1, S. 36 · SKS-LP §3.3, S. 18

#### `ph-erg-elek-uvw-regel-motor` – UVW-Regel, elektromotorisches Prinzip und Gleichstrommotor (Gymnasium)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Ursache Stromrichtung, Vermittlung Magnetfeld, Wirkung Kraftrichtung: Anwendung der UVW-Regel (Dreifinger-Regel)
  - Kraft auf Leiterschaukel und Leiterrahmen im Feld, Richtungsumkehr bei vertauschten Polen oder Strömen
  - Funktionsweise und Bauteile des Gleichstrommotors mit Polwender
  - Je-desto-Zusammenhänge (Stromstärke, Feldstärke, Länge) zur Kraft
- **Interaktionen:** multiSelectTask, coordinateDrawTask (Kraftpfeil zeichnen), imageLabelSlotsTask, choicePickTask, causeEffectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-stromkreise-motor`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42

#### `ph-erg-elek-spannungsquellen-klemmspannung` – Spannungsquellen: Leerlaufspannung, Klemmspannung, Innenwiderstand (qualitativ)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Spannungsquellen (Batterie, Akku, Netzgerät, Solarzelle, Generator) und ihre Kennwerte unterscheiden
  - Leerlaufspannung (ohne Last) gegenüber Klemmspannung (unter Last) messen und vergleichen
  - Sinken der Klemmspannung bei wachsender Belastung als Folge des Innenwiderstands, Erklärung am Ersatzschaltbild
  - Reihen- und Parallelschaltung von Batterien: Spannung und Kapazität
- **Interaktionen:** meterReadTask (Voltmeter), circuitBuildTask (Quelle mit Last), valueTask, multiSelectTask, coordinateDrawTask (Kennlinie)
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-elektrik-spannungsquellen`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-elektrik-spannungsquellen`
- **Lehrplan:** SKS-LP §3.3, S. 18

#### `ph-erg-elek-energiespeicher` – Energiespeicher: Akku, Batterie, Kondensator, Pumpspeicher

- **Niveau:** rs (Realschule) | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Speicherarten elektrischer Energie (chemisch, elektrisch, mechanisch, thermisch) und Beispiele (Akku, Kondensator, Pumpspeicher, Schwungrad)
  - Kennwerte: Kapazität in Ah, gespeicherte Energie in Wh, Ladezeit und Lastzeit
  - Vor- und Nachteile der Speicher bei Wind- und Solarstrom, Wirkungsgrad von Speicherzyklen
  - Einfache Rechnung zu Speicherenergie und Reichweite (E-Auto, Powerbank)
- **Interaktionen:** valueTask, pairMatchTask, dragDropSortTask, barChartTask, multiSelectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k9-eenergie-energiespeicher`
- **Lehrplan:** SKS-LP RS §3.4 S. 20 / HS §3.5 S. 27

#### `ph-erg-elek-eigenleitung-halbleiter` – Eigenleitung in Halbleitern: Aufbau und Ladungsträger

- **Niveau:** rs (Realschule) | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Leiter, Halbleiter und Isolator über die Zahl freier Ladungsträger einordnen
  - Kristallgitter von Silicium und Germanium, Elektron-Loch-Paare durch Wärme oder Licht
  - Leitfähigkeit von Halbleitern steigt mit der Temperatur (Heißleiter), Unterschied zu Metallen
  - Anwendungen: Fotowiderstand, NTC, Solarzelle, Temperaturfühler
- **Interaktionen:** multiSelectTask, pairMatchTask, coordinateDrawTask (R(T)-Kennlinie), imageLabelSlotsTask, causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb1-eigenleitung`
- **Lehrplan:** OS-LP 2025, Kl. 9 RS, LB 1, S. 31

#### `ph-erg-elek-stromwirkungen-oersted` – Wirkungen des elektrischen Stromes: Wärme, Licht, Magnetismus (Oersted-Versuch)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Wärmewirkung (Heizdraht, Sicherung), Lichtwirkung (Glühlampe, Leuchtdiode, Gasentladung), magnetische Wirkung (Kompassnadel)
  - Oersted-Versuch: Ablenkung der Magnetnadel, Richtung bei Stromumkehr
  - Chemische Wirkung kurz einordnen (Elektrolyse)
  - Je-desto: Stromstärke und Stärke der Wirkung, Anwendungsgeräte zuordnen
- **Interaktionen:** pairMatchTask, iconBelongTask, multiSelectTask, causeEffectTask, circuitBuildTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-strom-stromwirkungen`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Elektrischer Strom und seine Wirkungen“, S. 35–36

#### `ph-erg-elek-potenziometer-spannungsteiler` – Potenziometerschaltung (Spannungsteiler)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Aufbau eines Potenziometers (Schleifer, Widerstandsbahn) und Schaltzeichen
  - Stufenlose Einstellung der Teilspannung, Spannungsteiler-Schaltung gegenüber Vorwiderstand (Regelbereich 0 bis U)
  - Teilspannungen bei Reihenschaltung zweier Widerstände berechnen: U1/U2 = R1/R2
  - Anwendungen: Lautstärkeregler, Dimmer, Sensorabgriff
- **Interaktionen:** circuitBuildTask, valueTask, meterReadTask, paramSliderTask (Schleiferstellung), multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-stromkreise-potenziometer`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42

#### `ph-erg-elek-elektromagnet` – Magnetfeld um stromdurchflossene Leiter und Spulen, Elektromagnet

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Magnetfeld um geraden Leiter (Kreisfeldlinien) und Spule (Stabmagnet-Feld), Richtungsregel (Rechte-Hand-Regel)
  - Elektromagnet: Eisenkern verstärkt das Feld; Einfluss von Windungszahl und Stromstärke
  - Anwendungen: Relais, Klingel, Kran, Lautsprecher, Magnetschwebebahn
  - Feldlinienbilder zeichnen und Pole bestimmen
- **Interaktionen:** coordinateDrawTask (Feldlinien), multiSelectTask, circuitBuildTask (Relais-Schaltung), pairMatchTask, causeEffectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-stromkreise-elektromagnet`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Stromkreise und Elektromagnetismus“, S. 41–42

#### `ph-erg-elek-selbstinduktion` – Selbstinduktion (Gymnasium Jg. 9)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Selbstinduktion: Änderung des Spulenstroms erzeugt Induktionsspannung, die der Änderung entgegenwirkt (Lenz)
  - Verzögertes Aufleuchten und Abschaltfunke an Spule mit Eisenkern, Einschalt- und Ausschaltvorgang
  - Induktivität einer Spule, Abhängigkeit von Windungszahl, Querschnitt, Kernmaterial
  - Anwendungen: Zündspule, Drossel, Funkenstrecke
- **Interaktionen:** multiSelectTask, coordinateDrawTask (I(t)-Verlauf), causeEffectTask, circuitBuildTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k9-induktion-selbstinduktion`
- **Lehrplan:** ST-Gym-LP 3.4 KSP „Elektromagnetische Induktion und Leitungsvorgänge“, S. 43–44

#### `ph-erg-elek-roehren-elektronenstrahl` – Leitungsvorgänge in Röhren: Elektronenstrahl-, Bild-, Röntgenröhre, Gasentladung

- **Niveau:** rs (Realschule) | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Glühemission und Beschleunigung von Elektronen im Vakuum; Aufbau der Elektronenstrahlröhre
  - Ablenkung des Elektronenstrahls im elektrischen und magnetischen Feld (Bildröhre, Oszilloskop)
  - Röntgenröhre: Entstehung von Röntgenstrahlung, Anode und Kathode
  - Gasgefüllte Röhren: Leuchtstoffröhre, Glimmlampe, Funkenentladung
- **Interaktionen:** imageLabelSlotsTask, pairMatchTask, multiSelectTask, causeEffectTask, coordinateClickTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k9-lbw2-roehren`
- **Lehrplan:** OS-LP 2025, Kl. 9 RS, Wahlbereich 2, S. 35

#### `ph-erg-elek-erdmagnetfeld-kompass` – Magnetfeld der Erde und Kompass

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `elek`
- **Inhalte/Kompetenzen:**
  - Erde als großer Magnet: magnetische Pole, Feldlinienverlauf, Inklination und Deklination (Einblick)
  - Magnetnadel und Kompass: Funktionsweise, Fehlerquellen (Eisen, Strom in der Nähe)
  - Geografischer und magnetischer Nordpol, Nordpol der Nadel ist magnetischer Südpol
  - Tiernavigation, Polarlicht und Schutzwirkung kurz einordnen
- **Interaktionen:** coordinateDrawTask (Feldlinien, Pole), imageLabelSlotsTask, multiSelectTask, choicePickTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k6-magnetismus-erdmagnetfeld`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Magnetismus“, S. 32

### Gruppe `waerme` – Wärme, Gase, Motoren, Wetter, Kfz, Gewitter (13 Themen)

#### `ph-erg-waerme-waermequellen-nutzung` – Wärmequellen und ihre Nutzung

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Wärmequellen nennen: Sonne, Verbrennung, elektrischer Strom, Reibung, Erdwärme, Kernenergie
  - Beispiele für Nutzung (Heizen, Kochen, Industrie) und umweltfreundliche Heizungen
  - Wärmeübertragung und Dämmung an Beispielen verknüpfen, Energie sparen
  - Vor- und Nachteile von Wärmequellen für Umwelt und Kosten bewerten
- **Interaktionen:** iconBelongTask, pairMatchTask, dragDropSortTask, multiSelectTask, causeEffectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k6-waerme6-waermequellen`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k6-waerme6-waermequellen`
- **Lehrplan:** SKS-LP §3.2, S. 14

#### `ph-erg-waerme-wetter-nebel-schnee-hagel` – Wetterphänomene physikalisch erklären (Nebel, Schnee, Hagel)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Kondensation und Taupunkt: Entstehung von Nebel und Wolken, relative Luftfeuchtigkeit (qualitativ)
  - Desublimation und Gefrieren: Schneekristalle, Reif, Raureif
  - Hagel entsteht durch Aufwind, Gefrieren und Anlagern in der Gewitterwolke
  - Aggregatzustandsänderungen (siehe Wärmeaufnahme und -abgabe) auf Wetterereignisse anwenden
- **Interaktionen:** pairMatchTask, dragDropSortTask (Entstehungsschritte), causeEffectTask, multiSelectTask, imageLabelSlotsTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-waerme78-wetter`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-waerme78-wetter`
- **Lehrplan:** SKS-LP §3.3, S. 17

#### `ph-erg-waerme-aggregatzustandsaenderungen` – Aggregatzustandsänderungen mit Wärmezu- und Wärmeabfuhr (ohne spezifische Größen)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Schmelzen, Erstarren, Verdampfen, Kondensieren, Sublimieren, Desublimieren als Übergänge mit Wärmezu- oder -abfuhr
  - Temperaturverlauf beim Erwärmen mit konstanter Temperatur an Schmelz- und Siedepunkt (Haltepunkte)
  - Teilchenmodell der Zustandsänderung: Ordnung und Beweglichkeit der Teilchen
  - Beispiele aus Natur und Technik (Nebel, Hagel, Kühlschrank, Schwitzen)
- **Interaktionen:** coordinateDrawTask (Erwärmungskurve), coordinateClickTask, multiSelectTask, pairMatchTask, dragDropSortTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-waerme-aggregatzustandsaenderungen`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Wärme und Aggregatzustände“, S. 37–38

#### `ph-erg-waerme-wetterbeobachtung` – Wetterbeobachtung und Wettervorhersage: Messgrößen und einfache Messgeräte

- **Niveau:** hs (Hauptschule) | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Messgrößen: Temperatur, Luftdruck, Luftfeuchte, Niederschlag, Wind (Richtung und Stärke), Bewölkung
  - Messgeräte (Thermometer, Barometer, Hygrometer, Regenmesser, Windfahne) ablesen und zuordnen
  - Wetterkarte lesen: Hoch und Tief, Fronten, Isobaren
  - Einfache Vorhersageregeln (fallender Luftdruck, Windwechsel)
- **Interaktionen:** meterReadTask (Thermometer, Barometer), pairMatchTask, coordinateClickTask (Wetterkarte), multiSelectTask, barChartTask (Niederschlag)
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k8-lbw3-wetterbeobachtung`
- **Lehrplan:** OS-LP 2025, Kl. 8 HS, Wahlbereich 3, S. 17

#### `ph-erg-waerme-otto-diesel-viertakt` – Viertakt-Otto- und Dieselmotor: Takte, Energieumwandlung, Umwelt

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Vier Takte (Ansaugen, Verdichten, Arbeiten, Ausstoßen) in richtiger Reihenfolge, Kolbenstellung und Ventile
  - Unterschied Ottomotor (Zündkerze, Benzin-Luft-Gemisch) und Dieselmotor (Selbstzündung, Verdichtung)
  - Energieumwandlung chemisch, thermisch, mechanisch; Abwärme und Wirkungsgrad grob
  - Umweltverträglichkeit (Abgase, CO2), Wirtschaftlichkeit, Alternativen (Hybrid, E-Antrieb)
- **Interaktionen:** dragDropSortTask (Takte), imageLabelSlotsTask (Motorbild), pairMatchTask, multiSelectTask, valueTask (Wirkungsgrad), barChartTask (Energiefluss)
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k8-lb3-waermekraftmaschinen`; `oberschule-sachsen-rs-physik: os-ph-rs-k8-lb3-waermekraftmaschinen`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-waerme78-motor-perpetuum`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-waerme78-motor-perpetuum`
- **Lehrplan:** OS-LP 2025, Kl. 8 HS, LB 3, S. 16 · OS-LP 2025, Kl. 8 RS, LB 3, S. 29 · SKS-LP §3.3, S. 17

#### `ph-erg-waerme-perpetuum-mobile` – Perpetuum mobile und Unmöglichkeit der Energiegewinnung aus dem Nichts

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Perpetuum mobile erster und zweiter Art als Idee und warum beide nicht möglich sind (Energieerhaltung, Entwertung)
  - Historische Entwürfe (Überlaufrad, Magnetmotor) kritisch prüfen und den Fehler finden
  - Wärmekraftmaschinen brauchen Wärmeabgabe, Wirkungsgrad stets kleiner 1
  - Bewertung von Werbeversprechen zu freier Energie
- **Interaktionen:** multiSelectTask, causeEffectTask, choicePickTask, dragDropSortTask (Energiebilanz), pairMatchTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-waerme78-motor-perpetuum`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-waerme78-motor-perpetuum`
- **Lehrplan:** SKS-LP §3.3, S. 17

#### `ph-erg-waerme-verbrennungsmotor-gym` – Verbrennungsmotor (Otto- und Dieselmotor) im p-V-Bild (Gymnasium Jg. 7/8)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Viertaktprozess mit Druck- und Volumenänderung des Gases; Verdichtungsverhältnis qualitativ
  - Vergleich Otto- und Dieselmotor: Zündung, Verdichtung, Wirkungsgrad
  - Energiefluss und Verluste (Abgas, Kühlung, Reibung), Wirkungsgrad aus Nutz- und Zufuhrenergie
  - p-V-Diagramm lesen: Verdichtung, Arbeit, Expansion (qualitativ)
- **Interaktionen:** dragDropSortTask, coordinateDrawTask (Kreisprozess), coordinateClickTask, valueTask (Wirkungsgrad), multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-gase-verbrennungsmotor`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Verhalten von Gasen und technische Anwendungen“, S. 40

#### `ph-erg-waerme-gase-teilchenmodell-druck` – Vielteilchensystem Gas: Druck aus dem Teilchenmodell

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Gas als Vielteilchensystem: ungeordnete Bewegung, Stöße auf die Wand erzeugen den Druck
  - Zusammenhang Teilchenzahldichte, Temperatur (mittlere Teilchengeschwindigkeit) und Druck (Je-desto)
  - Druck p = F/A, Einheiten Pa, bar; Luftdruck und Gasdruck im Behälter
  - Simulationen und Modellversuche deuten (Teilchenmodell grenzt Realität ein)
- **Interaktionen:** multiSelectTask, causeEffectTask, valueTask, paramSliderTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-gase-vielteilchen-gas`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Verhalten von Gasen und technische Anwendungen“, S. 40

#### `ph-erg-waerme-gase-zustandsaenderungen` – Zustandsgrößen p, V, T und Zustandsänderungen bei Gasen (qualitativ)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Zustandsgrößen Druck, Volumen, Temperatur und Stoffmenge benennen, Temperatur in Kelvin
  - Isotherm, isobar, isochor: eine Größe konstant, Je-desto-Aussagen und einfache Zahlenbeispiele (z. B. Verdopplung)
  - Boyle-Mariotte, Gay-Lussac, Amontons als qualitative Gesetze, Diagramme p-V, V-T, p-T zuordnen
  - Anwendungen: Fahrradpumpe, Autoreifen, Spraydose, Heißluftballon
- **Interaktionen:** coordinateDrawTask (p-V-, V-T-Diagramm), coordinateClickTask, valueTask (einfache Verhältnisse), multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-gase-zustandsaenderungen`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Verhalten von Gasen und technische Anwendungen“, S. 40

#### `ph-erg-waerme-volumenarbeit-hauptsatz` – Volumenarbeit und 1. Hauptsatz der Thermodynamik (Gymnasium Jg. 7/8)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Volumenarbeit bei Kompression und Expansion, Vorzeichen (Arbeit am Gas, Arbeit durch Gas)
  - 1. Hauptsatz als Energiebilanz: Änderung der inneren Energie gleich zugeführte Wärme plus verrichtete Arbeit
  - Erwärmung durch Verdichtung (Fahrradpumpe), Abkühlung bei Expansion (Spraydose)
  - Einfache Bilanzaufgaben mit Vorzeichenwahl
- **Interaktionen:** valueTask, equationStepsTask, multiSelectTask, causeEffectTask, dragDropSlotsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k78-gase-hauptsatz`
- **Lehrplan:** ST-Gym-LP 3.3 KSP „Verhalten von Gasen und technische Anwendungen“, S. 40

#### `ph-erg-waerme-blitz-donner-entstehung` – Entstehung von Blitz und Donner, Entfernung von Gewittern

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Ladungstrennung in der Gewitterwolke (Eis, Aufwind, Reibung) und Blitzarten (Wolke-Erde, Wolke-Wolke)
  - Entstehung des Donners: schlagartige Erhitzung und Ausdehnung der Luft
  - Entfernung des Gewitters aus der Zeitspanne zwischen Blitz und Donner (3 s ungefähr 1 km), Schallgeschwindigkeit etwa 340 m/s
  - Lichtgeschwindigkeit gegenüber Schallgeschwindigkeit als Begründung
- **Interaktionen:** valueTask (Entfernung, Zeit), dragDropSortTask (Entstehungsschritte), meterReadTask (Stoppuhr), causeEffectTask, multiSelectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lbw3-entstehung`; `oberschule-sachsen-rs-physik: os-ph-rs-k7-lbw1-entstehung`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, Wahlbereich 3, S. 13 · OS-LP 2025, Kl. 7 RS, Wahlbereich 1, S. 25

#### `ph-erg-waerme-blitz-donner-schutz` – Schutzmaßnahmen bei Gewitter: Verhalten und Blitzableiter

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Richtiges Verhalten im Freien, im Auto, im Gebäude und am Wasser
  - Blitzableiter: Fangeinrichtung, Ableitung, Erdung; Faraday-Käfig-Wirkung im Auto
  - Schrittspannung, Gefahr hoher einzelner Gegenstände, Überspannungsschutz im Haushalt
  - Mythen prüfen (Eiche suchen, Buche meiden)
- **Interaktionen:** multiSelectTask, choicePickTask, imageLabelSlotsTask, causeEffectTask, pairMatchTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lbw3-schutz`; `oberschule-sachsen-rs-physik: os-ph-rs-k7-lbw1-schutz`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, Wahlbereich 3, S. 13 · OS-LP 2025, Kl. 7 RS, Wahlbereich 1, S. 25

#### `ph-erg-waerme-kfz-baugruppen-antriebe` – Kraftfahrzeuge: Arten, Baugruppen und Antriebe im Vergleich

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `waerme`
- **Inhalte/Kompetenzen:**
  - Fahrzeugarten und Geschichte (Dampfwagen, Benz Patent-Motorwagen, Elektrofahrzeug, Hybrid)
  - Baugruppen und ihre Aufgabe: Motor, Getriebe, Kupplung, Bremse, Lenkung, Federung
  - Antriebe im Vergleich (Otto, Diesel, Elektro, Wasserstoff): Wirkungsgrad, Umwelt, Reichweite
  - Physik von Bremse (Hydraulik, Reibung) und Sicherheit (Gurt, Knautschzone), Bremsweg einfach
- **Interaktionen:** pairMatchTask, imageLabelSlotsTask, dragDropSortTask (Kraftübertragung), valueTask (Verbrauch, Reichweite), multiSelectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k8-lbw2-baugruppen`; `oberschule-sachsen-rs-physik: os-ph-rs-k8-lbw3-kfz-technik`
- **Lehrplan:** OS-LP 2025, Kl. 8 HS, Wahlbereich 2, S. 17 · OS-LP 2025, Kl. 8 RS, Wahlbereich 3, S. 30

### Gruppe `optik` – Optik, Astronomie, Raumfahrt, Film (13 Themen)

#### `ph-erg-optik-hohlspiegel-reflektor` – Hohlspiegel und Reflektoren

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Gekrümmter Spiegel nach innen: parallele Strahlen laufen durch den Brennpunkt (Brennstrahl)
  - Strahl durch den Brennpunkt verlässt den Spiegel parallel zur Achse (Scheinwerfer, Taschenlampe)
  - Anwendungen: Rasierspiegel, Parabolantenne, Solarkocher, Scheinwerfer, Zahnarztspiegel
  - Vergleich Hohlspiegel, Wölbspiegel und ebener Spiegel an Alltagsbeispielen
- **Interaktionen:** rayDiagramTask (Strahlengang am Hohlspiegel), coordinateClickTask (Brennpunkt), pairMatchTask, multiSelectTask, causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lb1-hohlspiegel`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lb1-hohlspiegel`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k6-licht-hohlspiegel`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k6-licht-hohlspiegel`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 1, S. 6 · SKS-LP §3.2, S. 12

#### `ph-erg-optik-hohlspiegel-diffuse-reflexion` – Hohlspiegel und diffuse Reflexion (Gymnasium Jg. 6)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Reflexionsgesetz (Einfallswinkel gleich Reflexionswinkel) am ebenen und gekrümmten Spiegel
  - Hohlspiegel: Brennpunkt, Brennweite, Konstruktion mit Parallel- und Brennstrahl, reelles und virtuelles Bild
  - Diffuse Reflexion an rauen Flächen: Gesetz gilt am Mikroelement, Sichtbarkeit nicht spiegelnder Körper
  - Anwendungen (Scheinwerfer, Teleskop, Parabolspiegel)
- **Interaktionen:** rayDiagramTask, coordinateDrawTask, angleProtractorTask (Reflexionswinkel), multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k6-strahlenoptik-hohlspiegel-diffus`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Strahlenoptik“, S. 26–27

#### `ph-erg-optik-weiten-bestimmen-experiment` – Experiment: Brennweite, Bildweite und Gegenstandsweite bestimmen

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Messaufbau auf der optischen Bank: Gegenstand, Linse, Schirm, Messung von g und b
  - Brennweite mit Parallellicht oder aus Messwertepaaren (g, b) abschätzen, Tabelle auswerten
  - Bildeigenschaften in Abhängigkeit von g (kleiner, größer, reell, virtuell) beobachten und beschreiben
  - Messunsicherheit und Plausibilität des Ergebnisses
- **Interaktionen:** valueTask, rulerMeasureTask, meterReadTask, rayDiagramTask, barChartTask (Messwertvergleich)
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k6-strahlenoptik-weiten-bestimmen`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Strahlenoptik“, S. 26–27

#### `ph-erg-optik-spektrum-lichtentstehung` – Spektralanalyse: Lichtentstehung, kontinuierliches Spektrum, Linienspektrum

- **Niveau:** rs (Realschule) | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Lichtquellen: thermische Strahler (Glühlampe, Sonne) und Gasentladung (Leuchtstoffröhre, Natriumlampe)
  - Kontinuierliches Spektrum, Emissions-Linienspektrum und Absorptions-Linienspektrum unterscheiden (Fraunhofer-Linien)
  - Spektralanalyse: Elemente anhand der Linien identifizieren (Sonne, Sterne, Labor)
  - Zusammenhang Teilchenübergänge und Lichtentstehung qualitativ
- **Interaktionen:** pairMatchTask, iconBelongTask, multiSelectTask, coordinateClickTask (Linie im Spektrum), dragDropSortTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k10-lb3-spektralanalyse`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-optik-lichtentstehung`
- **Lehrplan:** OS-LP 2025, Kl. 10 RS, LB 3, S. 38 · SKS-LP RS §3.4, S. 23

#### `ph-erg-optik-regenbogen-naturphaenomene` – Regenbogen und natürliche optische Phänomene

- **Niveau:** rs (Realschule) | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Regenbogen: Brechung, Reflexion und Dispersion im Wassertropfen, Farbreihenfolge, Beobachtungswinkel etwa 42 Grad
  - Haupt- und Nebenregenbogen, Voraussetzungen (Sonne im Rücken, Regen vor dem Beobachter)
  - Weitere Phänomene: Halo, Morgen- und Abendrot, Himmelsblau, Fata Morgana, Nebensonnen
  - Strahlengang im Tropfen zeichnen und Farben zuordnen
- **Interaktionen:** rayDiagramTask, imageLabelSlotsTask, dragDropSortTask (Farbfolge), pairMatchTask, multiSelectTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k10-lb3-regenbogen`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-optik-naturphaenomene`
- **Lehrplan:** OS-LP 2025, Kl. 10 RS, LB 3, S. 38 · SKS-LP RS §3.4, S. 23

#### `ph-erg-optik-polarisation-einfach` – Polarisation des Lichtes (Einführung)

- **Niveau:** rs (Realschule) | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Licht als Transversalwelle: Polarisationsfilter lässt nur eine Schwingungsrichtung durch
  - Zwei gekreuzte Filter löschen Licht aus; Drehen des Analysators ändert die Helligkeit
  - Anwendungen: Sonnenbrille, 3D-Kino, LCD-Anzeige, Spannungsoptik
  - Polarisiertes Licht durch Reflexion und Streuung
- **Interaktionen:** paramSliderTask (Filterwinkel), multiSelectTask, pairMatchTask, causeEffectTask, choicePickTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-optik-polarisation`
- **Lehrplan:** SKS-LP RS §3.4, S. 23

#### `ph-erg-optik-horizontsystem-sternkarte` – Orientierung am Sternenhimmel: Horizontsystem und drehbare Sternkarte

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Horizont, Zenit, Nadir, Himmelsrichtungen, Meridian (RS); Koordinaten Azimut und Höhe
  - Standort und Beobachtungszeit auf der drehbaren Sternkarte einstellen, Sternbilder finden
  - Sonnenhöhe, Tagbogen und Jahreszeit; Polarstern und Himmelsnordpol
  - Scheinbare tägliche Bewegung des Himmels durch Erdrotation erklären
- **Interaktionen:** coordinateClickTask (Stern am Himmel), angleProtractorTask (Höhe messen), valueTask, pairMatchTask, paramSliderTask (Drehscheibe)
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb4-horizontsystem`; `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb3-horizontsystem`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 4, S. 20 · OS-LP 2025, Kl. 9 RS, LB 3, S. 33

#### `ph-erg-optik-sonne-als-stern` – Sonne als Stern: Sonnenaktivität und Wirkungen auf die Erde

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Aufbau der Sonne: Kern, Strahlungszone, Konvektionszone, Photosphäre, Korona; Energiequelle Kernfusion
  - Sonnenflecken, Fackeln, Protuberanzen, Sonnenwind und 11-Jahre-Zyklus
  - Wirkungen auf die Erde: Polarlicht, Funkstörungen, Satellitenschäden, Klima
  - Zahlen zu Größe, Temperatur und Entfernung einordnen (Lichtlaufzeit 8 Minuten)
- **Interaktionen:** imageLabelSlotsTask, valueTask, dragDropSortTask (Schichten), pairMatchTask, multiSelectTask, barChartTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb4-sonne-als-stern`; `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb3-sonne-als-stern`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 4, S. 20 · OS-LP 2025, Kl. 9 RS, LB 3, S. 33

#### `ph-erg-optik-weltall-entstehung` – Entstehung des Weltalls und Stellung des Menschen im Weltall

- **Niveau:** rs (Realschule) | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Urknall und Expansion des Universums, Alter etwa 13,8 Milliarden Jahre
  - Hinweise: Rotverschiebung, Hintergrundstrahlung, Häufigkeit von Wasserstoff und Helium
  - Aufbau des Kosmos: Sonnensystem, Milchstraße, Galaxienhaufen, Größenordnungen und Lichtjahr
  - Bedeutung der Naturwissenschaften für das Weltbild, Fragen nach Leben im All
- **Interaktionen:** dragDropSortTask (Zeitleiste), numberLineMultiTask (Größenordnungen), multiSelectTask, pairMatchTask, valueTask (Lichtjahr)
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb3-weltall-entstehung`
- **Lehrplan:** OS-LP 2025, Kl. 9 RS, LB 3, S. 33

#### `ph-erg-optik-orientierung-grundlagen` – Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Erde als Kugel mit Achse: Tag und Nacht, Himmelsrichtungen, Längen- und Breitengrade
  - Sonnenstand im Tagesverlauf, Mittagshöhe, Schatten als Zeitgeber
  - Sternbilder, Polarstern und Mond zur Orientierung bei Nacht
  - Satellitennavigation: Prinzip (Laufzeitmessung mehrerer Satelliten), Genauigkeit
- **Interaktionen:** coordinateClickTask (Karte), imageLabelSlotsTask, pairMatchTask, multiSelectTask, dragDropSortTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lbw2-grundlagen`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lbw2-grundlagen`
- **Lehrplan:** OS-LP 2025, Kl. 6, Wahlbereich 2, S. 9

#### `ph-erg-optik-orientierung-kompass-navigation` – Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Schattenstab: Himmelsrichtung aus Schattenlänge und -lage, Mittagslinie bestimmen
  - Kompass nutzen: Nadel, Ablesen von Richtungen, Abweichung (Missweisung) und Störquellen
  - Karte und Maßstab, Gradzahl und Himmelsrichtung, Marschzahl
  - Navigationsgerät: Positionsangabe (Koordinaten), Fehlerquellen
- **Interaktionen:** angleProtractorTask (Richtung), coordinateClickTask, rulerMeasureTask (Maßstab), valueTask, multiSelectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lbw2-nutzen`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lbw2-nutzen`
- **Lehrplan:** OS-LP 2025, Kl. 6, Wahlbereich 2, S. 9

#### `ph-erg-optik-raumfahrt` – Raumfahrt: physikalische Grundlagen, Geschichte, aktuelle Missionen

- **Niveau:** rs (Realschule) | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Rückstoßprinzip der Rakete, Schwerelosigkeit und Umlaufbahnen (Fluchtgeschwindigkeit qualitativ)
  - Meilensteine: Sputnik, Gagarin, Mondlandung, ISS, Raumsonden, Teleskope
  - Satellitenarten (Wetter, Navigation, Kommunikation) und Bahnhöhen
  - Aktuelle Missionen (Mars, Mond, Exoplaneten) und ihre Ziele
- **Interaktionen:** dragDropSortTask (Zeitleiste), pairMatchTask, valueTask, multiSelectTask, causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k10-lbw2-raumfahrt`
- **Lehrplan:** OS-LP 2025, Kl. 10 RS, Wahlbereich 2, S. 39

#### `ph-erg-optik-filmtechnik` – Grundlagen der Filmtechnik

- **Niveau:** hs (Hauptschule) | **Gruppe:** `optik`
- **Inhalte/Kompetenzen:**
  - Trägheit des Auges: Einzelbilder verschmelzen ab etwa 16 bis 24 Bildern pro Sekunde
  - Bildrate (fps), Kinematograph, Projektor mit Blendenflügel, Stop-Motion und Daumenkino
  - Von Film zu digitaler Aufnahme: Sensor, Pixel, Auflösung, Kompression einfach
  - Ton und Bild gemeinsam: Lichtton und Digitalton
- **Interaktionen:** valueTask (fps, Dauer, Bildanzahl), dragDropSortTask, pairMatchTask, multiSelectTask, causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lbw2-filmtechnik`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, Wahlbereich 2, S. 22

### Gruppe `schall` – Schall und Musik (6 Themen)

#### `ph-erg-schall-schallerzeugung-schallquellen` – Schallerzeugung und Schallquellen

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `schall`
- **Inhalte/Kompetenzen:**
  - Schall entsteht durch Schwingungen eines Körpers (Saite, Membran, Luftsäule, Stimmgabel)
  - Ton, Klang, Geräusch, Knall: Unterscheidung am Schwingungsbild
  - Tonhöhe und Frequenz, Lautstärke und Amplitude, Je-desto-Aussagen
  - Schallquellen in Natur und Technik (Stimmbänder, Lautsprecher, Sirene)
- **Interaktionen:** imageLabelSlotsTask, coordinateClickTask (Schwingungsbild: höherer Ton), pairMatchTask, multiSelectTask, dragDropSortTask (Töne nach Frequenz)
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lbw1-schallerzeugung`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-schall-schallentstehung`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, Wahlbereich 1, S. 22 · SKS-LP RS §3.4, S. 22

#### `ph-erg-schall-resonanz-erzwungene-schwingung` – Erzwungene Schwingung und Resonanz bei Schallvorgängen

- **Niveau:** rs (Realschule), mitnutzbar für hs | **Gruppe:** `schall`
- **Inhalte/Kompetenzen:**
  - Erzwungene Schwingung: Erreger und Resonator, Anregung mit Eigenfrequenz erzeugt Resonanz
  - Resonanzkörper bei Gitarre, Geige, Klavier und Pfeifen, mitschwingende Gläser, Stimmgabel auf dem Resonanzkasten
  - Resonanzkatastrophe (Brücke, Bauwerke) und Dämpfung
  - Eigenfrequenz abhängig von Länge, Masse und Spannung (Je-desto)
- **Interaktionen:** causeEffectTask, coordinateDrawTask (Resonanzkurve), multiSelectTask, pairMatchTask, paramSliderTask (Erregerfrequenz)
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lbw1-schallerzeugung`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-schall-resonanz`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, Wahlbereich 1, S. 22 · SKS-LP RS §3.4, S. 22

#### `ph-erg-schall-musikinstrumente-bau` – Bau einfacher Musikinstrumente: Saiten-, Blas- und Schlaginstrumente

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `schall`
- **Inhalte/Kompetenzen:**
  - Saiteninstrument: Tonhöhe wächst mit Spannung und fällt mit Länge und Dicke
  - Blasinstrument: Länge der Luftsäule bestimmt die Tonhöhe, offene und gedeckte Pfeife
  - Schlag- und Zupfinstrumente, Resonanzkörper, Obertöne und Klangfarbe qualitativ
  - Bauanleitung Flaschenorgel, Gummiband-Gitarre, Panflöte und Messplan
- **Interaktionen:** pairMatchTask, valueTask (Pfeifenlänge, Frequenz einfach), dragDropSortTask, multiSelectTask, imageLabelSlotsTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lbw1-schallerzeugung`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, Wahlbereich 1, S. 22

#### `ph-erg-schall-schallausbreitung` – Schallausbreitung: Reflexion, Beugung, Interferenz, Absorption

- **Niveau:** rs (Realschule) | **Gruppe:** `schall`
- **Inhalte/Kompetenzen:**
  - Schall breitet sich als Längswelle in Luft, Wasser und Festkörpern aus, im Vakuum nicht
  - Reflexion (Echo, Hall, Echolot), Beugung um Hindernisse, Absorption durch weiche Stoffe
  - Interferenz und Auslöschung (Antischall, Kopfhörer mit Geräuschunterdrückung), Überlagerung einfach
  - Echoaufgaben (Entfernung aus Laufzeit) und Raumakustik
- **Interaktionen:** valueTask (Echo), multiSelectTask, pairMatchTask, causeEffectTask, coordinateDrawTask (Wellenüberlagerung)
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-schall-schallausbreitung`
- **Lehrplan:** SKS-LP RS §3.4, S. 22

#### `ph-erg-schall-schallgeschwindigkeit` – Schallgeschwindigkeit

- **Niveau:** rs (Realschule) | **Gruppe:** `schall`
- **Inhalte/Kompetenzen:**
  - Schallgeschwindigkeit in Luft etwa 340 m/s bei 20 Grad, in Wasser und Stahl deutlich höher
  - v = s/t bei Echo-, Donner- und Doppelmessung, Temperaturabhängigkeit der Schallgeschwindigkeit in Luft
  - Überschallflug und Mach-Zahl (Einführung)
  - Vergleich mit Lichtgeschwindigkeit und Wellengleichung v = λ·f
- **Interaktionen:** valueTask, meterReadTask (Stoppuhr), dragDropSortTask (Medien nach v), pairMatchTask, multiSelectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-schall-schallgeschwindigkeit`
- **Lehrplan:** SKS-LP RS §3.4, S. 22

#### `ph-erg-schall-hoerbereiche-laerm` – Hörbereiche, Lautstärke, Lärm und Lärmschutz

- **Niveau:** rs (Realschule), mitnutzbar für hs | **Gruppe:** `schall`
- **Inhalte/Kompetenzen:**
  - Hörbereich des Menschen (etwa 16 Hz bis 20 kHz), Infraschall und Ultraschall bei Tieren und Technik
  - Lautstärke in Dezibel: Größenordnungen (Flüstern, Straße, Konzert), Schmerzgrenze, Verdopplung etwa 3 dB (Einblick)
  - Lärmwirkungen auf Gesundheit und Lärmschutzmaßnahmen (Dämmung, Schallschutzwand, Gehörschutz)
  - Ultraschallanwendungen (Medizin, Echolot, Fledermaus)
- **Interaktionen:** numberLineMultiTask (Dezibel-Skala), dragDropSortTask, pairMatchTask, multiSelectTask, choicePickTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-schall-laerm`
- **Lehrplan:** SKS-LP RS §3.4, S. 22

### Gruppe `strahl` – Atom, Kern, Strahlung (Sekundarstufe I) (5 Themen)

#### `ph-erg-strahl-atommodell` – Modell Atom: Kern-Hülle-Modell und Entwicklung der Atomvorstellung

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `strahl`
- **Inhalte/Kompetenzen:**
  - Atom aus Kern (Protonen, Neutronen) und Hülle (Elektronen), Größenverhältnisse
  - Modellentwicklung: Dalton, Thomson, Rutherford (Streuversuch), Bohr (Schalen) in Grundzügen
  - Ordnungszahl, Massenzahl, Isotope; Neutralität des Atoms
  - Grenzen von Modellen: Was ein Modell erklärt und was nicht
- **Interaktionen:** imageLabelSlotsTask (Atomschema), valueTask (Protonen, Neutronen, Elektronen), pairMatchTask, dragDropSortTask (Modell-Zeitleiste), multiSelectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k9-strahlung-atommodell`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-strahlung-atommodell`
- **Lehrplan:** SKS-LP RS §3.4 S. 21 / HS §3.5 S. 28

#### `ph-erg-strahl-halbwertszeit` – Halbwertszeit und exponentieller Abfall

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `strahl`
- **Inhalte/Kompetenzen:**
  - Halbwertszeit als Zeit, in der sich die Zahl der unzerfallenen Kerne halbiert, am Zerfallsdiagramm ablesen
  - Tabellen und Folgen der Halbierung (100, 50, 25, 12,5 usw.), n ganzzahlige Halbwertszeiten
  - Unterschiedliche Halbwertszeiten (Sekunden bis Milliarden Jahre) und Bedeutung für Entsorgung und Medizin
  - Altersbestimmung nach der C14-Methode einfach
- **Interaktionen:** coordinateDrawTask (Zerfallskurve), coordinateClickTask (HWZ ablesen), valueTask, barChartTask, numberLineMultiTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb3-halbwertszeit`; `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb2-halbwertszeit`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 3, S. 19 · OS-LP 2025, Kl. 9 RS, LB 2, S. 32

#### `ph-erg-strahl-zerfallsgleichungen` – Zerfallsgleichungen aufstellen (Alpha-, Beta-, Gammazerfall)

- **Niveau:** rs (Realschule) | **Gruppe:** `strahl`
- **Inhalte/Kompetenzen:**
  - Alphazerfall: Massenzahl minus 4, Ordnungszahl minus 2; Betazerfall: Ordnungszahl plus 1
  - Zerfallsgleichung mit Nuklidschreibweise ergänzen (Mutter-, Tochterkern)
  - Gammastrahlung begleitet Umwandlungen, ändert den Kern nicht
  - Zerfallsreihe (Uran-Radium-Reihe) in Ausschnitten verfolgen
- **Interaktionen:** valueTask (A und Z ergänzen), dragDropSlotsTask (Gleichung), equationStepsTask, multiSelectTask, pairMatchTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb2-halbwertszeit`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-strahlung-zerfallsgleichung`
- **Lehrplan:** OS-LP 2025, Kl. 9 RS, LB 2, S. 32 · SKS-LP RS §3.4 S. 21 / HS §3.5 S. 28

#### `ph-erg-strahl-strahlenwirkung-risiken` – Wirkungen von Strahlung: Ionisation, thermische Wirkung, Risiken und Schutz

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `strahl`
- **Inhalte/Kompetenzen:**
  - Ionisierende und nichtionisierende Strahlung, Ionisationsvermögen von Alpha-, Beta-, Gammastrahlung
  - Thermische Wirkung (Mikrowelle, Infrarot) und biologische Wirkungen (UV, Röntgen)
  - Strahlenschutz: Abstand, Abschirmung, Aufenthaltsdauer; Dosis und natürliche Strahlenbelastung
  - Nutzen gegen Risiko abwägen (Medizin, Technik, Handy, Solarium)
- **Interaktionen:** multiSelectTask, pairMatchTask, dragDropSortTask (Strahlung nach Reichweite), barChartTask (Dosis), causeEffectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k9-strahlung-wirkungen-risiken`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-strahlung-wirkungen-risiken`
- **Lehrplan:** SKS-LP RS §3.4 S. 21 / HS §3.5 S. 28

#### `ph-erg-strahl-kernumwandlung-anwendungen` – Künstliche Kernumwandlungen, Forschung und Medizintechnik

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `strahl`
- **Inhalte/Kompetenzen:**
  - Künstliche Kernumwandlung durch Beschuss (Neutronen, Protonen) und Teilchenbeschleuniger
  - Radionuklide in der Medizin: Diagnostik (Tracer, PET), Strahlentherapie
  - Technische Anwendungen: Dickenmessung, Materialprüfung, Altersbestimmung
  - Forschungsbeispiele (CERN, neue Elemente) und gesellschaftliche Bewertung
- **Interaktionen:** pairMatchTask, multiSelectTask, valueTask (einfache HWZ-Fragen), dragDropSortTask, causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb3-kernphysik-anwendungen`; `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb2-kernphysik-anwendungen`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 3, S. 19 · OS-LP 2025, Kl. 9 RS, LB 2, S. 32

### Gruppe `wahl` – Wahlbereiche, Methoden, Messen, Experimente (15 Themen)

#### `ph-erg-wahl-einblick-physik-teilgebiete` – Einblick in Physik und Astronomie: Naturgesetze und Teilgebiete der Physik

- **Niveau:** hs (Hauptschule), mitnutzbar für rs/gym | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Teilgebiete Mechanik, Optik, Akustik, Wärmelehre, Elektrizitätslehre, Astronomie, Atomphysik und typische Fragestellungen
  - Alltagsphänomene dem passenden Teilgebiet zuordnen
  - Naturgesetze, Messen, Experiment und Modell als Arbeitsweise, Beispiele aus Astronomie
  - Sicherheit und Regeln beim Experimentieren
- **Interaktionen:** pairMatchTask, iconBelongTask, dragDropSortTask, multiSelectTask, choicePickTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lb1-einblick-physik`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lb1-einblick-physik`; `gym-sachsen-anhalt-physik: st-ph-k6-naturwiss-teilgebiete`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 1, S. 5 · ST-Gym-LP 3.2 KSP „Die Naturwissenschaft Physik“, S. 25

#### `ph-erg-wahl-messen-laengen-zeiten` – Messen von Längen und Zeiten (Schülerexperiment, Messgeräte, Plausibilität)

- **Niveau:** gym (Gymnasium Sek I) | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Geeignetes Messgerät wählen (Lineal, Messschieber, Maßband, Stoppuhr), Messbereich und Skalenteilung
  - Mehrfachmessung, Mittelwert, Schätzen der Messunsicherheit
  - Plausibilität des Messwerts prüfen, Größenordnungen und Umrechnen von Einheiten
  - Messplan für Länge und Zeit (Schrittlänge, Pendel, Fallzeit) beschreiben
- **Interaktionen:** rulerMeasureTask, meterReadTask, valueTask, multiSelectTask, dragDropSortTask (Versuchsschritte)
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k6-naturwiss-messen-laenge-zeit`
- **Lehrplan:** ST-Gym-LP 3.2 KSP „Die Naturwissenschaft Physik“, S. 25

#### `ph-erg-wahl-maerchen-sachverhalte` – Physikalische Sachverhalte in Märchen und Geschichten finden und bewerten

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - In Textauszügen physikalische Aussagen erkennen (Riese, Schwerkraft, Zauberspiegel, Schatten)
  - Aussagen prüfen: möglich, nur unter Bedingungen möglich, physikalisch unmöglich
  - Begründen mit bekannten Gesetzen (Hebel, Auftrieb, Licht, Schall)
  - Eigene Geschichte physikalisch plausibel erweitern
- **Interaktionen:** multiSelectTask, choicePickTask, causeEffectTask, pairMatchTask, sourceQuoteTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lbw1-sachverhalte`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lbw1-sachverhalte`
- **Lehrplan:** OS-LP 2025, Kl. 6, Wahlbereich 1, S. 9

#### `ph-erg-wahl-maerchen-groessen` – Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten abschätzen und berechnen

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Aus Erzählungen Größen entnehmen (Siebenmeilenstiefel, Hänsels Brotkrumen, Goldschatz) und Einheiten umrechnen
  - v = s/t, ρ = m/V und Volumen- und Massenabschätzungen im Märchenkontext
  - Plausibilität von Zahlenangaben prüfen und Größenordnungen vergleichen
  - Märchenfiguren mit realen Maßen vergleichen (Riese ×10, Fliege)
- **Interaktionen:** valueTask, numberLineMultiTask, multiSelectTask, dragDropSortTask, sourceQuoteTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lbw1-groessen`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lbw1-groessen`
- **Lehrplan:** OS-LP 2025, Kl. 6, Wahlbereich 1, S. 9

#### `ph-erg-wahl-zeitmessung-verfahren` – Zeitmessverfahren und Prinzip der Zeitmessung

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Periodische Vorgänge als Zeitgeber (Sonne, Pendel, Schwingquarz, Atomuhr)
  - Sonnenuhr, Wasseruhr, Sanduhr, Kerzenuhr, mechanische Uhr, Quarzuhr im Vergleich
  - Prinzip jeder Uhr: gleichmäßiger Vorgang und Zählwerk
  - Zeiteinheiten umrechnen (s, min, h, Tag, Jahr)
- **Interaktionen:** pairMatchTask, dragDropSortTask, meterReadTask (Uhr ablesen), valueTask, multiSelectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lbw3-verfahren`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lbw3-verfahren`
- **Lehrplan:** OS-LP 2025, Kl. 6, Wahlbereich 3, S. 9

#### `ph-erg-wahl-zeitmessung-fehler-historie` – Fehlerbetrachtung und historische Einordnung der Zeitmessung

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Ganggenauigkeit, systematische und zufällige Fehler (Reaktionszeit beim Stoppen)
  - Messreihe, Mittelwert, Streuung einfach; Gangabweichung pro Tag berechnen
  - Historische Entwicklung: Sonnenuhr, Pendeluhr (Huygens), Chronometer, Quarz-, Atomuhr
  - Zeitzonen und Kalender als Folge der Zeitmessung
- **Interaktionen:** dragDropSortTask (Zeitleiste), valueTask, barChartTask, multiSelectTask, meterReadTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lbw3-fehler-historie`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lbw3-fehler-historie`
- **Lehrplan:** OS-LP 2025, Kl. 6, Wahlbereich 3, S. 9

#### `ph-erg-wahl-utopische-physik-science-fiction` – Physikalische Sachverhalte in Science-Fiction finden und bewerten (Utopische Physik)

- **Niveau:** rs (Realschule) | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Szenen aus Film und Literatur physikalisch prüfen: Schall im Weltall, Lichtschwerter, Raumschiffe mit Überlichtgeschwindigkeit
  - Möglich, denkbar oder unmöglich begründen (Energieerhaltung, Relativitätstheorie, Trägheit)
  - Schwerelosigkeit und künstliche Schwerkraft im Raumschiff (Rotation)
  - Eigene Bewertungskriterien formulieren
- **Interaktionen:** multiSelectTask, causeEffectTask, choicePickTask, pairMatchTask, sourceQuoteTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k9-lbw1-science-fiction`
- **Lehrplan:** OS-LP 2025, Kl. 9 RS, Wahlbereich 1, S. 35

#### `ph-erg-wahl-relativitaet-einblick` – Relativitätsprinzip und Relativitätstheorie: Relativität der Bewegung, Lichtgeschwindigkeit, Zeit und Länge, Masse und Energie

- **Niveau:** rs (Realschule) | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Relativitätsprinzip nach Galilei und Konstanz der Lichtgeschwindigkeit als Postulat
  - Zeitdilatation und Längenkontraktion qualitativ, Zwillingsparadoxon, Myonen als Beleg
  - Masse-Energie-Äquivalenz E = m·c² mit einfachen Zahlen (Sonne verliert Masse)
  - Grenzgeschwindigkeit c und Folgerungen für Alltag und Technik (GPS-Korrektur)
- **Interaktionen:** multiSelectTask, valueTask (E = m·c²), causeEffectTask, dragDropSortTask, pairMatchTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k10-lbw1-relativitaet`
- **Lehrplan:** OS-LP 2025, Kl. 10 RS, Wahlbereich 1, S. 38

#### `ph-erg-wahl-sinnliche-physik` – Physikalische Phänomene und Paradoxa unter Einbeziehung aller Sinne; Experimentalvortrag

- **Niveau:** rs (Realschule) | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Sehen, Hören, Fühlen, Schmecken, Riechen: Physik der Sinne (optische Täuschungen, Phantomton, Wärmeempfinden)
  - Paradoxa und Überraschungen (heißes Eis fühlt sich kalt an, Eisen wirkt kälter als Holz)
  - Wahrnehmung gegenüber Messung: Subjektiv und objektiv unterscheiden
  - Aufbau und Struktur eines Experimentalvortrags (Hypothese, Durchführung, Erklärung)
- **Interaktionen:** multiSelectTask, pairMatchTask, causeEffectTask, choicePickTask, dragDropSortTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k10-lbw3-sinnliche-physik`
- **Lehrplan:** OS-LP 2025, Kl. 10 RS, Wahlbereich 3, S. 39

#### `ph-erg-wahl-se-dichtebestimmung` – Schülerexperiment Dichtebestimmung (feste Körper und Flüssigkeiten)

- **Niveau:** rs (Realschule) | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Masse mit Waage und Volumen mit Messzylinder, Überlaufverfahren oder Ausmessen bestimmen
  - ρ = m/V berechnen, Messunsicherheit abschätzen, Mittelwert aus Mehrfachmessung
  - Stoff aus der Dichtetabelle identifizieren, Auftriebs- und Pyknometerverfahren (Einblick)
  - Versuchsprotokoll: Skizze, Messwerte, Auswertung, Fehlerquellen
- **Interaktionen:** meterReadTask (Messzylinder, Waage), valueTask, dragDropSortTask (Versuchsablauf), multiSelectTask, barChartTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k10-lb4-dichtebestimmung`
- **Lehrplan:** OS-LP 2025, Kl. 10 RS, LB 4, S. 38

#### `ph-erg-wahl-black-box-experiment` – Black-Box-Experiment: Aufbau aus Messungen erschließen

- **Niveau:** rs (Realschule) | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Black Box: Innenleben durch Messungen von außen erschließen (Widerstandsnetz, Schaltung, Magnete)
  - Systematisches Messen und Tabellieren, Hypothese und Prüfung
  - Schließen auf Schaltungen aus Strom- und Spannungsmessungen an Anschlüssen
  - Grenzen: Modelle sind nicht eindeutig, Analogie zur Atomforschung
- **Interaktionen:** circuitBuildTask (Schaltung nachbauen), valueTask, multiSelectTask, dragDropSortTask, causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k10-lb4-black-box`
- **Lehrplan:** OS-LP 2025, Kl. 10 RS, LB 4, S. 38

#### `ph-erg-wahl-se-wirkungsgrad` – Schülerexperiment Wirkungsgrad (elektrisch, thermisch, mechanisch)

- **Niveau:** rs (Realschule) | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Wirkungsgrad η = Nutzenergie/aufgewendete Energie, Messgrößen wählen
  - Wasserkocher (thermisch), Hubwerk oder Motor (mechanisch), Lampe (elektrisch, Licht)
  - Messreihe, Auswertung, Fehlerabschätzung und Vergleich mit Herstellerangaben
  - Energieflussdiagramm (Sankey) zeichnen und interpretieren
- **Interaktionen:** valueTask, barChartTask, meterReadTask, dragDropSortTask (Versuchsschritte), multiSelectTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k10-lb4-wirkungsgrad-experiment`
- **Lehrplan:** OS-LP 2025, Kl. 10 RS, LB 4, S. 38

#### `ph-erg-wahl-kalibrierung-sensoren` – Kalibrierung von Messgeräten und Sensoren

- **Niveau:** rs (Realschule) | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Kalibrierung: Sensorwert mit bekannten Referenzwerten vergleichen und Kennlinie festlegen
  - Nullpunkt und Steigung (Offset und Gain) aus zwei Referenzpunkten bestimmen
  - Messabweichung, Auflösung und Genauigkeit unterscheiden; Messbereich beachten
  - Beispiele Thermometer, Waage, Spannungssensor, Abstandssensor
- **Interaktionen:** coordinateDrawTask (Kalibriergerade), valueTask, meterReadTask, multiSelectTask, equationStepsTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-digital-kalibrierung`
- **Lehrplan:** SKS-LP RS §3.4, S. 25

#### `ph-erg-wahl-messwerterfassung-videoanalyse` – Messwerterfassung mit Sensoren und Videoanalyse von Bewegungen

- **Niveau:** rs (Realschule) | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Messwerterfassung: Abtastrate, Messreihen, digitale Diagramme (Zeit-Messwert)
  - Videoanalyse: Maßstab festlegen, Ortspunkte pro Bild erfassen, Zeitabstand aus Bildrate
  - Aus x(t)-Daten Geschwindigkeit und Beschleunigung abschätzen, Diagramm deuten
  - Fehlerquellen: Perspektive, Bildrate, Skalierung
- **Interaktionen:** coordinateClickTask (Ortspunkte), coordinateDrawTask, valueTask, barChartTask, multiSelectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-digital-videoanalyse`
- **Lehrplan:** SKS-LP RS §3.4, S. 25

#### `ph-erg-wahl-aufgabenpraktikum-loesungsstrategien` – Aufgabenpraktikum: Lösungsstrategien (Bilanzen, Modelle, Nutzwertanalyse)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `wahl`
- **Inhalte/Kompetenzen:**
  - Problem analysieren, Idealisieren, Annahmen offenlegen (Kräfte- und Energiebilanz)
  - Modellauswahl und Gültigkeitsbereich, Abschätzung (Fermi-Aufgaben)
  - Nutzwertanalyse: Kriterien gewichten, Varianten bewerten, Entscheidung begründen
  - Ergebnis auf Plausibilität und Unsicherheit prüfen, Darstellung der Lösung
- **Interaktionen:** equationStepsTask, valueTask, dragDropSlotsTask, multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-praktikum-aufgabenpraktikum`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Experimentalpraktikum und Aufgabenpraktikum“, S. 69–72

### Gruppe `ost10` – Gym Sachsen-Anhalt Jg. 10 (Einführungsphase) (11 Themen)

#### `ph-erg-ost10-fermat-prinzip` – Fermat’sches Prinzip (qualitativ)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Licht wählt den Weg mit extremaler (minimaler) Laufzeit zwischen zwei Punkten
  - Herleitung des Reflexionsgesetzes aus dem Laufzeitprinzip (Spiegelpunkt, kürzester Weg)
  - Brechung als Kompromiss zwischen Weg und Geschwindigkeit (Rettungsschwimmer-Analogie), Snellius qualitativ
  - Vergleich der Laufzeiten verschiedener Wege per Zahlenbeispiel
- **Interaktionen:** valueTask (Laufzeiten), coordinateClickTask (Weg wählen), rayDiagramTask, paramSliderTask (Auftreffpunkt), multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-optik-fermat`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Geometrische Optik“, S. 47

#### `ph-erg-ost10-gravitationsfeld-ortsfaktor` – Gravitationsfeld und Gravitationsfeldstärke (Ortsfaktor g)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Gravitationsfeld als Raumeigenschaft, Feldlinienbild der Erde und radiales Feld
  - Feldstärke g = F/m und Ortsfaktor auf Erde, Mond, Planeten; Abnahme mit der Höhe
  - Gewichtskraft versus Masse, Gewichtskraft auf verschiedenen Himmelskörpern
  - Gravitationsgesetz F = G·m1·m2/r² einfach anwenden
- **Interaktionen:** valueTask, coordinateDrawTask (g(r)-Diagramm), coordinateClickTask, pairMatchTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-gravitation-gravitationsfeld`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Gravitation“, S. 50

#### `ph-erg-ost10-satelliten-kosmische-geschwindigkeit` – 1. kosmische Geschwindigkeit und Satellitenbahnen

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Kreisbahn: Gravitationskraft liefert die Zentripetalkraft, v = √(G·M/r)
  - 1. kosmische Geschwindigkeit etwa 7,9 km/s, Umlaufzeit und Bahnhöhe (geostationär 36 000 km)
  - 2. kosmische Geschwindigkeit (Fluchtgeschwindigkeit) im Überblick
  - Satellitenarten, Schwerelosigkeit als Freifall
- **Interaktionen:** valueTask, coordinateDrawTask (Bahn), equationStepsTask, multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-gravitation-satelliten`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Gravitation“, S. 50

#### `ph-erg-ost10-stefan-boltzmann-erde` – Stefan-Boltzmann-Gesetz und Strahlungsleistung der Erde

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Strahlungsleistung eines schwarzen Körpers P = σ·A·T⁴, Vervielfachung bei Temperaturerhöhung
  - Strahlungsgleichgewicht der Erde, Albedo und Gleichgewichtstemperatur ohne Treibhauseffekt (etwa 255 K)
  - Sonnenkonstante und Einstrahlung pro Fläche, Kugel- gegenüber Kreisfläche
  - Einfluss des Treibhauseffekts auf die mittlere Temperatur (qualitativ)
- **Interaktionen:** valueTask, equationStepsTask, coordinateDrawTask (P(T)), barChartTask (Strahlungsbilanz), multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-klimaphysik-stefan-boltzmann`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Klimaphysik“, S. 51–52

#### `ph-erg-ost10-klimaschutz-ozeane` – Klimaschutz sowie Ozeane als Wärme- und CO2-Speicher

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Ozeane als Wärmespeicher (große Wärmekapazität des Wassers) und CO2-Senke; Versauerung
  - Klimaschutzziele, Emissionsbudgets, Kipppunkte und Rückkopplungen
  - Bewerten von Maßnahmen (erneuerbare Energien, Effizienz, Verhalten) mit Daten aus Diagrammen
  - Zeitreihen und Temperaturanomalien lesen und deuten
- **Interaktionen:** barChartTask, coordinateClickTask, multiSelectTask, valueTask (Q = c·m·Δθ Ozean), causeEffectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-klimaphysik-klimaschutz`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Klimaphysik“, S. 51–52

#### `ph-erg-ost10-kern-nukleonen-isotope` – Aufbau des Atomkerns, Nukleonen, Isotope

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Nukleonen (Protonen, Neutronen), Nuklidschreibweise, Massenzahl A und Kernladungszahl Z
  - Isotope eines Elements, Nuklidkarte lesen, stabile und instabile Kerne
  - Kernkräfte und Größenordnung (Radius, Dichte des Kerns)
  - Atomare Masseneinheit und Massendefekt als Ausblick
- **Interaktionen:** valueTask (N = A minus Z), pairMatchTask, coordinateClickTask (Nuklidkarte), imageLabelSlotsTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-radioaktivitaet-atomkern`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49

#### `ph-erg-ost10-zerfallsarten-gleichungen` – Zerfallsarten und Zerfallsgleichungen (Alpha, Beta minus, Beta plus, Gamma)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Alpha-, Beta-minus-, Beta-plus-Zerfall und Gamma-Emission mit Teilchenumwandlungen
  - Erhaltung von Nukleonenzahl und Ladungszahl in Zerfallsgleichungen, Neutrinos nennen
  - Nuklidkarte zur Vorhersage des Zerfalls, Zerfallsreihen, Tochternuklid bestimmen
  - Eigenschaften der Strahlungsarten (Reichweite, Abschirmung)
- **Interaktionen:** valueTask, dragDropSlotsTask (Gleichung), coordinateClickTask (Nuklidkarte), multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-radioaktivitaet-zerfallsgleichungen`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49

#### `ph-erg-ost10-zerfall-stochastisch` – Radioaktiver Zerfall als stochastischer Prozess, Zerfallskurve

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Einzelzerfall nicht vorhersagbar, Zerfallswahrscheinlichkeit je Kern und Zeitintervall
  - Würfel-, Münz- und Simulationsmodell des Zerfalls, statistische Schwankungen (Zählrate, Poisson qualitativ)
  - Zerfallskurve N(t) aus Messwerten, exponentieller Verlauf, Auswertung am Diagramm
  - Nullrate und Messunsicherheit beim Geigerzähler
- **Interaktionen:** coordinateDrawTask (Zerfallskurve), coordinateClickTask, barChartTask, paramSliderTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-radioaktivitaet-zerfall-stochastisch`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49

#### `ph-erg-ost10-halbwertszeit-c14` – Halbwertszeit und Altersbestimmung (C14-Methode)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Halbwertszeit am Diagramm ablesen und aus Tabellen bestimmen, Restmenge nach n Halbwertszeiten
  - C14-Methode: Gleichgewicht in lebenden Organismen, Abnahme nach dem Tod, Altersbestimmung
  - Weitere Datierungen (Kalium-Argon, Uran-Blei) im Vergleich und Grenzen der Verfahren
  - Berechnung von t aus N/N0 mit Tabelle oder Logarithmus
- **Interaktionen:** valueTask, coordinateDrawTask, coordinateClickTask, equationStepsTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-radioaktivitaet-halbwertszeit`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49

#### `ph-erg-ost10-aktivitaet-zerfallsgesetz` – Aktivität und Zerfallsgesetz N(t) = N0·e^(−λt)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Aktivität A = Zerfälle pro Sekunde in Becquerel, Beziehung A = λ·N
  - Zerfallskonstante λ und Halbwertszeit T½ = ln 2/λ
  - Zerfallsgesetz anwenden: N(t), A(t), Zeit bis zu einer Restaktivität
  - Zahlenbeispiele aus Medizin und Umwelt (Radon, Technetium)
- **Interaktionen:** valueTask, equationStepsTask, coordinateDrawTask (A(t) logarithmisch und linear), multiSelectTask, dragDropSlotsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-radioaktivitaet-aktivitaet`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49

#### `ph-erg-ost10-strahlenwirkung-schutz-gym` – Wirkung radioaktiver Strahlung, Strahlenschutz und Anwendungen

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ost10`
- **Inhalte/Kompetenzen:**
  - Ionisation und biologische Wirkung, Energiedosis (Gray) und Äquivalentdosis (Sievert), Strahlungswichtungsfaktoren
  - Natürliche und zivilisatorische Strahlenbelastung, Grenzwerte im Strahlenschutz (Abstand, Abschirmung, Zeit, ALARA)
  - Anwendungen: Medizin (PET, Strahlentherapie), Technik (Dickenmessung), Sterilisation
  - Risikobewertung mit Daten und Bewertung gesellschaftlicher Fragen
- **Interaktionen:** barChartTask, valueTask, multiSelectTask, pairMatchTask, dragDropSortTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-k10-radioaktivitaet-strahlenwirkung`
- **Lehrplan:** ST-Gym-LP 3.5 KSP „Radioaktivität und Kernenergie“, S. 48–49

### Gruppe `ostmw` – Gym Sachsen-Anhalt Qualifikationsphase: Mechanik, Wellen, Licht (15 Themen)

#### `ph-erg-ostmw-inertialsysteme-relativbewegung` – Inertialsysteme und Relativbewegungen (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Inertialsystem: Kräftefreie Körper bewegen sich geradlinig gleichförmig; gegeneinander gleichförmig bewegte Systeme gleichwertig
  - Geschwindigkeitsaddition bei Relativbewegung (Boot im Fluss, Zug, Flugzeug im Wind)
  - Galilei-Transformation x′ = x − v·t, Bahnen in verschiedenen Systemen
  - Relativitätsprinzip der Mechanik und Beispiele (Würfeln im fahrenden Zug)
- **Interaktionen:** valueTask, coordinateDrawTask (Bahnen in zwei Systemen), equationStepsTask, multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-mechanik-bezugssysteme`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55

#### `ph-erg-ostmw-beschleunigte-bezugssysteme` – Beschleunigte Bezugssysteme und Relativbewegungen (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Scheinkräfte im beschleunigten System (Trägheitskraft F = −m·a, Aufzug, Kurvenfahrt)
  - Rotierendes System: Zentrifugalkraft, Corioliskraft (Einblick)
  - Gewicht im beschleunigten Aufzug (Waagenanzeige) berechnen
  - Unterschied Inertial- und Nichtinertialsystem, Äquivalenzprinzip als Ausblick
- **Interaktionen:** valueTask, multiSelectTask, equationStepsTask, causeEffectTask, imageLabelSlotsTask (Kräfte im Aufzug)
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-mechanik-beschleunigte-systeme`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80

#### `ph-erg-ostmw-waagerechter-wurf` – Waagerechter Wurf: Bahngleichung und Wurfweite (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Überlagerung: gleichförmige waagerechte Bewegung und freier Fall in senkrechter Richtung
  - Bahngleichung y(x) = −(g/(2·v0²))·x², Wurfweite und Wurfdauer, Auftreffgeschwindigkeit
  - Anwendungsaufgaben (Tischkante, Wasserstrahl, Hubschrauberabwurf)
  - Diagramme x(t), y(t), v(t) und Parabel zeichnen
- **Interaktionen:** valueTask, coordinateDrawTask (Parabel), coordinateClickTask (Auftreffpunkt), equationStepsTask, paramSliderTask (v0)
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-mechanik-wurf-waagerecht`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55

#### `ph-erg-ostmw-impuls-erhaltung` – Impuls und Impulserhaltung (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Impuls p = m·v als Vektor, Einheit kg·m/s, Kraftstoß und Impulsänderung
  - Impulserhaltung im abgeschlossenen System: Stöße (elastisch und unelastisch), Rückstoß, Raketenprinzip
  - Eindimensionale Stoßaufgaben mit Impuls- und Energiebilanz
  - Zusammenhang Impuls und Newton (Kraft als Impulsänderung pro Zeit)
- **Interaktionen:** valueTask, equationStepsTask, coordinateDrawTask (Impulsbilanz), barChartTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-mechanik-impuls`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Grundlagenkurs Mechanik“, S. 54–55

#### `ph-erg-ostmw-kraefte-zerlegung-schiefe-ebene` – Vektorielle Addition und Zerlegung von Kräften, geneigte Ebene, Reibung (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Kräfteparallelogramm: Addition und Zerlegung in Komponenten (zeichnerisch und rechnerisch)
  - Geneigte Ebene: Hangabtriebskraft, Normalkraft, Haft- und Gleitreibung, Grenzwinkel
  - Gleichgewicht mehrerer Kräfte, Seilzug und Hängelast
  - Reibungskoeffizient aus Neigungswinkel bestimmen
- **Interaktionen:** coordinateDrawTask (Kraftpfeile), valueTask, constructionStepsTask, paramSliderTask (Neigungswinkel), equationStepsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-mechanik-kraefte-zerlegung`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Aufbaukurs Mechanik“, S. 79–80

#### `ph-erg-ostmw-resonanz-erzwungene-schwingungen` – Erzwungene Schwingungen und Resonanz (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Erzwungene Schwingung: Erreger- und Eigenfrequenz, Einschwingvorgang und stationärer Zustand
  - Resonanzkurve und Einfluss der Dämpfung auf Amplitude und Halbwertsbreite
  - Phasenverschiebung zwischen Erreger und Resonator, Beispiele (Brücken, Gläser, Schaukel)
  - Resonanz nutzen oder vermeiden (Technik, Bauwesen)
- **Interaktionen:** coordinateDrawTask (Resonanzkurve), coordinateClickTask (Resonanzmaximum), paramSliderTask, multiSelectTask, valueTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-schwingungen-resonanz`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Mechanische Schwingungen und Wellen“, S. 56–57

#### `ph-erg-ostmw-huygens-stehende-wellen` – Huygens’sches Prinzip und stehende Wellen (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Elementarwellen und Huygens’sches Prinzip: Reflexion, Brechung und Beugung erklären
  - Stehende Welle durch Überlagerung hin- und rücklaufender Wellen, Knoten und Bäuche
  - Eigenschwingungen von Saite und Rohr: Wellenlänge, Frequenz und Länge, Grundton und Obertöne
  - Wellenfronten konstruieren (Elementarwellen)
- **Interaktionen:** coordinateDrawTask (Wellenfront), constructionStepsTask, valueTask, imageLabelSlotsTask (Knoten und Bäuche), multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-schwingungen-huygens-polarisation`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Mechanische Schwingungen und Wellen“, S. 56–57

#### `ph-erg-ostmw-polarisation-transversalwellen` – Lineare Polarisation von Transversalwellen (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Polarisation: Nur Transversalwellen sind polarisierbar, Schwingungsebene (Seilwelle durch Spalt)
  - Polarisator und Analysator, Gesetz von Malus I = I0·cos²φ
  - Längswellen nicht polarisierbar: Schall als Beleg
  - Anwendungen: Polarisationsfilter, 3D-Brillen, Spannungsoptik, Reflexion am Brewster-Winkel (Einblick)
- **Interaktionen:** valueTask, paramSliderTask (Winkel), coordinateDrawTask (I(φ)), multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-wellen-polarisation`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Mechanische Wellen“, S. 75–76

#### `ph-erg-ostmw-dispersion-streuung-ga` – Dispersion und Streuung des Lichtes (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Dispersion: Brechzahl hängt von der Wellenlänge ab; Prisma- und Gitterspektrum im Vergleich
  - Streuung an Teilchen: Himmelsblau, Abendrot, Tyndall-Effekt (qualitativ, Rayleigh nur Je-desto)
  - Regenbogen als Anwendungsfall mit Brechung und Dispersion
  - Auswertung von Spektren und Zuordnung von Farben zu Wellenlängen
- **Interaktionen:** rayDiagramTask, coordinateDrawTask (n(λ)), multiSelectTask, pairMatchTask, valueTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-licht-dispersion-polarisation`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59

#### `ph-erg-ostmw-dispersion-streuung-ea` – Dispersion und Streuung des Lichtes quantitativ (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Brechzahl-Wellenlängen-Beziehung quantitativ auswerten (Cauchy-Näherung), Dispersionskurve
  - Rayleigh-Streuung I ~ 1/λ⁴ und Mie-Streuung; Himmelsfarbe und Sonnenuntergang
  - Spektrale Zerlegung am Gitter: Gitterkonstante, Beugungswinkel, Wellenlänge
  - Achromatische Linsen und Farbfehler (Einblick)
- **Interaktionen:** valueTask, coordinateDrawTask, equationStepsTask, multiSelectTask, rayDiagramTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-licht-dispersion-polarisation`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78

#### `ph-erg-ostmw-polarisation-licht-ga` – Polarisation des Lichtes: Streuung und Reflexion (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Polarisiertes Licht durch Filter, Reflexion und Streuung; Gesetz von Malus anwenden
  - Brewster-Winkel qualitativ, Doppelbrechung und Kalkspat (Einblick)
  - Optische Aktivität und Zuckerlösung (Einblick), LCD-Anzeigen
  - Experiment: Intensität in Abhängigkeit vom Winkel messen und auswerten
- **Interaktionen:** valueTask, paramSliderTask, coordinateDrawTask, multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-licht-dispersion-polarisation`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59

#### `ph-erg-ostmw-polarisation-licht-ea` – Polarisation des Lichtes: Reflexion, Brewster-Winkel, Doppelbrechung (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Brewster-Winkel tan(α) = n und Reflexion polarisierten Lichtes berechnen
  - Doppelbrechung, Lambda-Viertel-Plättchen und zirkulare Polarisation (Überblick)
  - Mehrere Polarisatoren hintereinander, Intensitätsberechnung
  - Spannungsoptik und Anwendungen in Technik und Medizin
- **Interaktionen:** valueTask, equationStepsTask, coordinateDrawTask, multiSelectTask, rayDiagramTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-licht-dispersion-polarisation`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78

#### `ph-erg-ostmw-farben-duenne-schichten` – Farben an dünnen Schichten und Interferenz (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Interferenz an dünnen Schichten (Seifenblase, Ölfilm, Entspiegelung): Gangunterschied und Phasensprung
  - Konstruktive und destruktive Interferenz, Schichtdicke und Farbe, λ/4-Schicht
  - Newton-Ringe und Keilinterferenz (qualitativ)
  - Mit Wellenlängen und Brechzahlen einfache Dickenbestimmung
- **Interaktionen:** valueTask, coordinateDrawTask, multiSelectTask, pairMatchTask, rayDiagramTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-licht-dispersion-polarisation`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59

#### `ph-erg-ostmw-interferometer` – Interferometer (Michelson, Mach-Zehnder) und Messung kleiner Längen (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Aufbau des Michelson-Interferometers: Strahlteiler, Spiegel, Interferenzmuster
  - Verschiebung eines Spiegels um λ/2 verschiebt das Muster um einen Streifen: Längenmessung im Nanometerbereich
  - Brechzahl- und Wellenlängenbestimmung, Kohärenzlänge
  - Anwendungen: Gravitationswellendetektor, Messtechnik
- **Interaktionen:** valueTask, imageLabelSlotsTask, coordinateDrawTask, multiSelectTask, equationStepsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-licht-interferometer-schichten`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78

#### `ph-erg-ostmw-roentgenstrahlung-bragg` – Röntgenstrahlung als elektromagnetische Welle: Bragg-Reflexion (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostmw`
- **Inhalte/Kompetenzen:**
  - Röntgenstrahlung als Welle sehr kurzer Wellenlänge, Entstehung in der Röntgenröhre
  - Beugung am Kristallgitter, Bragg-Bedingung 2·d·sinθ = n·λ
  - Kristallstrukturanalyse, Gitterkonstante und Wellenlänge bestimmen
  - Anwendungen in Medizin und Materialprüfung
- **Interaktionen:** valueTask, coordinateDrawTask, equationStepsTask, multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-licht-interferometer-schichten`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Welleneigenschaften des Lichtes“, S. 77–78

### Gruppe `ostem` – Gym Sachsen-Anhalt Qualifikationsphase: Elektromagnetismus, Moderne Physik (14 Themen)

#### `ph-erg-ostem-magnetfeld-quellen` – Magnetfelder von Dauermagneten, Leitern und Spulen, Erdmagnetfeld (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Feldlinienbilder von Stabmagnet, geradem Leiter, Spule und Erde; Richtungsregeln
  - Überlagerung von Magnetfeldern, Feld im Inneren einer Spule und homogenes Feld
  - Magnetische Feldgröße als Vektor, Messung mit Hallsonde und Kompassnadel
  - Anwendungen (Elektromagnet, Erdmagnetfeld, Helmholtz-Spulen)
- **Interaktionen:** coordinateDrawTask (Feldlinien), coordinateClickTask, multiSelectTask, pairMatchTask, imageLabelSlotsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-bfeld-magnetfeld`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Magnetisches Feld“, S. 62

#### `ph-erg-ostem-flussdichte-b` – Magnetische Flussdichte B = F/(I·l) (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Kraft auf stromdurchflossenen Leiter im Magnetfeld F = B·I·l, Definition der Flussdichte, Einheit Tesla
  - Richtungsbestimmung mit Linke-Hand- oder UVW-Regel, Leiterschaukel-Versuch
  - Umstellen und Anwenden in Messaufgaben, Stromwaage
  - Größenordnungen von B (Erde, Magnet, MRT)
- **Interaktionen:** valueTask, coordinateDrawTask (Kraftpfeil), equationStepsTask, multiSelectTask, numberLineMultiTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-bfeld-flussdichte`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Magnetisches Feld“, S. 62

#### `ph-erg-ostem-spulenfeld` – Homogenes Feld und Flussdichte einer stromdurchflossenen Spule (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Langspule: B = μ0·n·I/l, Einfluss von Windungszahl, Länge, Strom und Kern (μr)
  - Homogenität im Spuleninneren und Feldlinien an den Enden
  - Helmholtz-Spulenpaar als Quelle homogener Felder
  - Messung von B und Auswertung von B(I)-Diagrammen
- **Interaktionen:** valueTask, equationStepsTask, coordinateDrawTask (B(I)-Diagramm), paramSliderTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-bfeld-spulenfeld`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Magnetisches Feld“, S. 83–84

#### `ph-erg-ostem-hall-effekt` – Hall-Effekt und Hallsonde (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Ladungsträger im Magnetfeld, Lorentzkraft, Hall-Spannung U_H = B·I/(n·e·d)
  - Hallsonde zur Messung von B, Vorzeichen und Ladungsträgerart
  - Anwendung: Magnetfeldmesser, Drehzahlsensor
  - Aufgaben mit Zahlenwerten und Diagrammen
- **Interaktionen:** valueTask, equationStepsTask, coordinateDrawTask, multiSelectTask, imageLabelSlotsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-bfeld-hall-spezifische-ladung`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Magnetisches Feld“, S. 83–84

#### `ph-erg-ostem-spezifische-ladung` – Spezifische Ladung des Elektrons (Fadenstrahlrohr) (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Elektronen im Querfeld (Fadenstrahlrohr): Kreisbahn mit r = m·v/(e·B)
  - Beschleunigungsspannung und Geschwindigkeit, e/m = 2·U/(B²·r²)
  - Auswertung eines Versuchs mit Messwerten und Fehlerabschätzung
  - Vergleich mit Literaturwert, Rolle von Thomson und Millikan
- **Interaktionen:** valueTask, equationStepsTask, coordinateDrawTask (Kreisbahn), paramSliderTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-bfeld-hall-spezifische-ladung`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Magnetisches Feld“, S. 83–84

#### `ph-erg-ostem-wechselstromkreis-effektivwerte` – Wechselstromkreis: Momentan- und Effektivwerte (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Sinusförmige Wechselspannung u(t) = û·sin(ω·t), Frequenz, Periodendauer, Kreisfrequenz
  - Effektivwerte U_eff = û/√2 und Leistung am ohmschen Widerstand, Mittelwert von sin²
  - Oszilloskopbilder lesen: û, T, f, Phase
  - Netzspannung (230 V, 50 Hz) und Scheitelwert
- **Interaktionen:** valueTask, coordinateDrawTask (u(t)), coordinateClickTask, meterReadTask (Oszilloskop), multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-wechselstrom-wechselstromkreis`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Wechselstromwiderstände und elektromagnetische Schwingungen“, S. 86

#### `ph-erg-ostem-wechselstromwiderstaende-zeiger` – Induktiver und kapazitiver Widerstand, Zeigerdiagramm (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Kapazitiver Widerstand X_C = 1/(ω·C), induktiver Widerstand X_L = ω·L, Frequenzabhängigkeit
  - Phasenverschiebung zwischen u und i: Kondensator und Spule im Zeigerdiagramm
  - Reihenschaltung R-C und R-L, Scheinwiderstand Z = √(R² + X²) und Phasenwinkel
  - Anwendungen: Frequenzfilter, Drossel, Blindleistung (Einblick)
- **Interaktionen:** valueTask, coordinateDrawTask (Zeigerdiagramm), equationStepsTask, multiSelectTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-wechselstrom-wechselstromwiderstaende`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Wechselstromwiderstände und elektromagnetische Schwingungen“, S. 86

#### `ph-erg-ostem-relativitaet-galilei-michelson` – Galilei’sches Relativitätsprinzip, Ätherhypothese und Michelson-Experiment (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Galilei’sches Relativitätsprinzip, Geschwindigkeitsaddition und Ätherhypothese
  - Michelson-Morley-Experiment: Aufbau, erwartete Verschiebung, negatives Ergebnis
  - Konstanz der Lichtgeschwindigkeit als Einstein’sches Postulat
  - Folgen für Raum und Zeit im Überblick
- **Interaktionen:** multiSelectTask, causeEffectTask, valueTask, dragDropSortTask, imageLabelSlotsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-relativitaet-galilei-michelson`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Spezielle Relativitätstheorie“, S. 87–88

#### `ph-erg-ostem-relativistische-masse-energie` – Relativistische Masse und Energie-Masse-Beziehung (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Relativistischer Massenfaktor γ = 1/√(1 − v²/c²), Zunahme der Energie mit v
  - E = m·c², Ruheenergie, kinetische Energie E_kin = (γ − 1)·m·c²
  - Massendefekt bei Kernreaktionen und Paarbildung, Teilchenbeschleuniger
  - Grenzgeschwindigkeit c, Vergleich mit klassischer Mechanik
- **Interaktionen:** valueTask, equationStepsTask, coordinateDrawTask (γ(v)), multiSelectTask, numberLineMultiTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-relativitaet-masse-energie`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Spezielle Relativitätstheorie“, S. 87–88

#### `ph-erg-ostem-planck-experiment-gegenfeld` – Experiment: Näherungswert für das Planck’sche Wirkungsquantum (Gegenfeldmethode) (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Photoeffekt mit Gegenfeldmethode: Grenzspannung U_G in Abhängigkeit von der Frequenz
  - Geradengleichung e·U_G = h·f − W_A, Steigung liefert h/e
  - Auswertung der Messreihe, Ausgleichsgerade, Fehlerabschätzung
  - Vergleich mit Literaturwert h = 6,63·10⁻³⁴ J·s
- **Interaktionen:** valueTask, coordinateDrawTask (U_G-f-Gerade), coordinateClickTask, equationStepsTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-quantenobjekte-planck-experiment`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90

#### `ph-erg-ostem-energiestufen-wasserstoff` – Energiestufenmodell des Wasserstoffatoms (gA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Energieniveaus E_n = −13,6 eV/n², Anregung und Emission, Ionisierung
  - Linienspektrum und Photonenenergie hf = ΔE, Balmer-Serie (sichtbar)
  - Franck-Hertz-Versuch als Bestätigung diskreter Niveaus
  - Orbital als Aufenthaltswahrscheinlichkeit (qualitativ)
- **Interaktionen:** valueTask, coordinateDrawTask (Niveauschema), coordinateClickTask, dragDropSlotsTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-atommodell-energiestufen`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Quantenphysikalisches Atommodell“, S. 67–68

#### `ph-erg-ostem-orbitale-quantenzahlen` – Orbitale, Quantenzahlen und Pauli-Prinzip (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Quantenzahlen n, l, m, s und ihre Bedeutung; Aufbau der Elektronenhülle
  - Orbitale (s, p, d) als Aufenthaltswahrscheinlichkeit, Entartung
  - Pauli-Prinzip und Besetzung, Periodensystem und Schalenaufbau
  - Auswahlregeln und Spektrallinien
- **Interaktionen:** valueTask, pairMatchTask, dragDropSlotsTask (Schalenbesetzung), multiSelectTask, imageLabelSlotsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-atommodell-orbitale`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92

#### `ph-erg-ostem-potenzialtopf` – Eindimensionaler Potenzialtopf (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Stehende de-Broglie-Wellen im unendlich tiefen Kasten: λ_n = 2L/n, E_n = n²·h²/(8·m·L²)
  - Diskrete Energien, Nullpunktsenergie, Abhängigkeit von Kastenbreite und Masse
  - Wellenfunktion und Aufenthaltswahrscheinlichkeit qualitativ (Knoten)
  - Anwendung: Elektron im Metall, Quantenpunkt, Übergänge im Potenzialtopf
- **Interaktionen:** valueTask, coordinateDrawTask (Wellenfunktionen), equationStepsTask, multiSelectTask, paramSliderTask (Kastenbreite)
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-atommodell-potenzialtopf`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92

#### `ph-erg-ostem-roentgenspektrum` – Kontinuierliches und diskretes Röntgenspektrum (eA)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Inhalte/Kompetenzen:**
  - Bremsstrahlung (kontinuierlich) mit kurzwelliger Grenze λ_min = h·c/(e·U) (Duane-Hunt)
  - Charakteristische Röntgenstrahlung: Übergänge in innere Schalen, K_α und K_β, Moseley-Gesetz (qualitativ)
  - Spektrum der Röntgenröhre lesen und deuten, Einfluss von Anodenspannung und Anodenmaterial
  - Anwendungen in Medizin und Materialanalyse
- **Interaktionen:** valueTask, coordinateDrawTask (Spektrum), coordinateClickTask, equationStepsTask, multiSelectTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-atommodell-roentgenspektrum`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Quantenphysikalisches Atommodell“, S. 91–92

## Nicht abgedeckte Platzhalter

Keine. Alle 171 Platzhalter haben mindestens ein Ergänzungs-Thema. Bewusste Einschränkungen (teilweise Abdeckung):

- `st-ph-qga-schwingungen-huygens-polarisation` (Gym ST gA): Huygens und stehende Wellen sind abgedeckt. Der Polarisationsanteil ist inhaltlich in `ph-erg-ostmw-polarisation-licht-ga` (und in `ph-erg-ostmw-polarisation-transversalwellen` für eA) hinterlegt, aber für dieses Pack-Thema nicht als Quelle gesetzt, weil dasselbe Ergänzungs-Thema in einem Pack nur einmal vorkommen darf. Nachziehen: Polarisation von Transversalwellen als zusätzliches gA-Thema, falls Lehrplanabdeckung des Teils gewünscht ist.
- `st-ph-qga-atommodell-energiestufen` (Gym ST gA): Orbitale nur qualitativ im Thema `ph-erg-ostem-energiestufen-wasserstoff` enthalten, die volle Orbital-/Quantenzahl-Tiefe steht im eA-Thema `ph-erg-ostem-orbitale-quantenzahlen`.
- `st-ph-qea-licht-interferometer-schichten` (Gym ST eA): Farben an dünnen Schichten liegen in `ph-erg-ostmw-farben-duenne-schichten` (gA-Platzhalter `st-ph-qga-licht-dispersion-polarisation`); für den eA-Platzhalter bleiben Interferometer und Röntgenstrahlung.
- OS-/SKS-Platzhalter mit nur Teilabdeckung: `os-ph-hs-k8-lb3-waermekraftmaschinen` (Umweltverträglichkeit, Wirtschaftlichkeit stecken als Bullet im Motor-Thema), `os-ph-rs-k10-lbw1-relativitaet` (nur Einblick, ohne Rechenanteil), `os-ph-rs-k10-lbw3-sinnliche-physik` (Experimentalvortrag ist Methodik, Aufgaben prüfen Wissen und Planung).

## B. Qualitätspunkte

### B1. Fabrik-Fallback-Themen im Master (nur Liste)

Handgeschriebene Banken kommen später direkt im Master (kein Ergänzungs-Thema nötig).

- `physik-klasse-6:ph-k6-lb2-volumen` – Volumen bestimmen
- `physik-klasse-6:ph-k6-lb2-dichtestoffe` – Dichte von Stoffen vergleichen
- `physik-klasse-7:ph-k7-lb1-feder` – Federkraft und Hooke

### B2. „Vorsicht“/„Niveau prüfen“-Zuordnungen: HS-/RS-taugliche Ersatz- oder Mischthemen

Im Code tragen 58 Mapping-Notizen „Vorsicht“ oder „Niveau prüfen“ (OS 29, Gym ST 3, SKS 26). Die 3 Gym-ST-Einträge sind Platzhalter (Gase: Zustandsänderungen, Hauptsatz, Verbrennungsmotor) und durch Abschnitt A abgedeckt (`ph-erg-waerme-gase-zustandsaenderungen`, `ph-erg-waerme-volumenarbeit-hauptsatz`, `ph-erg-waerme-verbrennungsmotor-gym`). Für die übrigen 55 wird je Inhalt ein einfacheres Ergänzungs-Thema vorgeschlagen, das die zu schwere Master-Quelle **ersetzt** oder **mit ihr gemischt** wird (Empfehlung steht beim Thema). Die Ziel-Themen sind hier bestehende Pack-Themen (kein Platzhalter).

Hinweis: Auch die kurzen Runden aus B3 sind unten als B-Themen angelegt, soweit kein A-Thema passt.

#### Gruppe `mech` (B-Themen)

#### `ph-erg-mech-kraefte-pfeil-addieren` – Kräfte als Pfeile darstellen und zeichnerisch zusammensetzen (einfach)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `mech`
- **Warum:** Master addiert Kräfte allgemein bzw. nutzt Gym-K10-Superposition und schiefe Ebene (HS: nur zeichnerisch, gleiche und entgegengesetzte Richtung)
- **Inhalte/Kompetenzen:**
  - Kraftpfeil: Betrag, Richtung, Angriffspunkt, Maßstab
  - Kräfte gleicher und entgegengesetzter Richtung addieren, Resultierende und Gleichgewicht
  - Zeichnerisches Zusammensetzen zweier Kräfte (Parallelogramm nur anschaulich)
  - Alltagsbeispiele: Tauziehen, Schleppen, Hängebrücke
- **Interaktionen:** coordinateDrawTask (Kraftpfeile), valueTask, multiSelectTask, pairMatchTask, constructionStepsTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lb1-kraft`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k7-kraefte-kraefte-zusammensetzen`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k7-kraefte-kraefte-zusammensetzen`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, LB 1, S. 10 · SKS-LP §3.3, S. 15

#### `ph-erg-mech-freier-fall-einfach` – Freier Fall und Fallbewegung (einfach, ohne Rechnung)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `mech`
- **Warum:** HS-Lehrplan nennt den freien Fall nur als Bemerkung; Master rechnet mit Beschleunigung und Diagrammen
- **Inhalte/Kompetenzen:**
  - Alle Körper fallen im Vakuum gleich schnell, Luftwiderstand verändert das Fallen
  - Fallhöhe, Fallzeit und Geschwindigkeit wachsen (Je-desto), Größenordnungen
  - Fallbeschleunigung g = 9,81 m/s² als Zahlenwert nutzen: v = g·t bei einfachen Zahlen
  - Beispiele: Fallschirm, Stein im Brunnen, Apfel
- **Interaktionen:** valueTask, coordinateClickTask, multiSelectTask, dragDropSortTask, causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb5-freier-fall`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 5, S. 21

#### `ph-erg-mech-schweredruck-hydraulik-einfach` – Schweredruck und Hydraulik (einfache Einsetzaufgaben)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `mech`
- **Warum:** Master Hydraulik rechnet vollständig, HS-Niveau nur vereinfachte Rechnung
- **Inhalte/Kompetenzen:**
  - Druck p = F/A und Einheiten, Druck nimmt in Flüssigkeiten mit der Tiefe zu
  - Schweredruck p = ρ·g·h bei einfachen Zahlen, Tauchen, Staumauer
  - Hydraulische Presse und Bremse: Kraft- und Wegverhältnis qualitativ, Verhältnis der Flächen
  - Kommunizierende Gefäße
- **Interaktionen:** valueTask, multiSelectTask, pairMatchTask, imageLabelSlotsTask, causeEffectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-kraefte-schweredruck`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-kraefte-schweredruck`
- **Lehrplan:** SKS-LP §3.3, S. 15

#### `ph-erg-mech-beschleunigung-einfach` – Beschleunigung a = Δv/Δt (einfache Zahlen, Diagramme)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `mech`
- **Warum:** Rechnen mit a = Δv/Δt nur einfach im HS-Niveau
- **Inhalte/Kompetenzen:**
  - Beschleunigung als Geschwindigkeitsänderung pro Zeit, Einheit m/s²
  - Anfahren, Bremsen, Kurve: Vorzeichen und Richtung anschaulich
  - v-t-Diagramm: Steigung entspricht a, Fläche entspricht Weg (qualitativ)
  - Bremsen und Beschleunigen von Fahrzeugen mit runden Zahlen
- **Interaktionen:** valueTask, coordinateDrawTask (v-t), coordinateClickTask, multiSelectTask, dragDropSortTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k9-bew-beschleunigung`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k9-bew-beschleunigung`
- **Lehrplan:** SKS-LP RS §3.4 S. 19 / HS §3.5 S. 26

#### `ph-erg-mech-gravitationskraft-qualitativ` – Gravitationskraft als beschleunigende Kraft (qualitativ)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `mech`
- **Warum:** Master ist Gym K10 Gravitationsgesetz; HSA nennt Gravitationskraft nur als beschleunigende Kraft
- **Inhalte/Kompetenzen:**
  - Masseanziehung und Gewichtskraft, Je-desto: größere Masse oder kleinerer Abstand, stärkere Anziehung
  - Ortsfaktor auf Erde, Mond, Planeten und Gewichtskraft dort
  - Gravitation hält Planeten und Satelliten auf ihrer Bahn (anschaulich)
  - Schwerelosigkeit als Fall um die Erde
- **Interaktionen:** valueTask, pairMatchTask, multiSelectTask, dragDropSortTask, causeEffectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k9-bew-gravitation`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-bew-gravitation`
- **Lehrplan:** SKS-LP RS §3.4 S. 19 / HS §3.5 S. 26

#### `ph-erg-mech-grundgesetz-beispiele` – Kraft, Masse und Beschleunigung an Beispielen erläutern (F = m·a einfach)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `mech`
- **Warum:** HSA: Newton nur an Beispielen erläutern, Master F = m·a rechnet breit
- **Inhalte/Kompetenzen:**
  - Je-desto: Mehr Kraft, mehr Beschleunigung; mehr Masse, weniger Beschleunigung
  - F = m·a mit einfachen Zahlen und Umstellungen
  - Trägheit im Alltag (Bremsen, Ruck, Tischtuch)
  - Newtonsche Gesetze anhand von Beispielen zuordnen
- **Interaktionen:** valueTask, multiSelectTask, pairMatchTask, causeEffectTask, dragDropSlotsTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k9-bew-grundgesetz`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-bew-grundgesetz`
- **Lehrplan:** SKS-LP RS §3.4 S. 19 / HS §3.5 S. 26

#### `ph-erg-mech-goldene-regel-kraftwandler` – Goldene Regel der Mechanik und Kraftwandler (Hebel, Rolle, schiefe Ebene)

- **Niveau:** rs (Realschule), mitnutzbar für hs | **Gruppe:** `mech`
- **Warum:** Master Kraftwandler früher und heute deckt die Goldene Regel nur teilweise ab
- **Inhalte/Kompetenzen:**
  - Kraft sparen heißt Weg verlängern; Arbeit bleibt gleich (ohne Reibung)
  - Feste und lose Rolle, Flaschenzug, schiefe Ebene, Keil, Hebel, Schraube
  - Berechnung von F2 und s2 bei einfachen Verhältnissen
  - Reibungsverluste und Wirkungsgrad kurz
- **Interaktionen:** valueTask, pairMatchTask, imageLabelSlotsTask, multiSelectTask, dragDropSlotsTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k7-lb1-goldene-regel`
- **Lehrplan:** OS-LP 2025, Kl. 7 RS, LB 1, S. 24

#### `ph-erg-mech-auftrieb-heissluftballon` – Statischer Auftrieb in Luft: Heißluftballon und Gasballon

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `mech`
- **Warum:** Kurze Runde (Master 5 aufgaben pro Runde): Ergänzung auf Zielgröße 10
- **Inhalte/Kompetenzen:**
  - Auftrieb in Luft: Archimedes im Gas, Ballon steigt, wenn Gesamtdichte kleiner als Luftdichte
  - Heißluftballon: warme Luft hat kleinere Dichte, Brenner steuert Höhe
  - Gasballon (Helium, Wasserstoff) und Zeppelin im Vergleich, Tragfähigkeit
  - Geschichte: Montgolfière, Charlière, Zeppelin; Sicherheit
- **Interaktionen:** valueTask, multiSelectTask, causeEffectTask, pairMatchTask, dragDropSortTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k8-lbw1-ballon-auftrieb`
- **Lehrplan:** OS-LP 2025, Kl. 8 HS, Wahlbereich 1, S. 16

#### Gruppe `energie` (B-Themen)

#### `ph-erg-energie-kraftwerke-energieumwandlung` – Kraftwerke und Energieumwandlungen in der Energieversorgung

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `energie`
- **Warum:** Kurze Runde (Master 9, bei Wind und Wasser stark Überlappung): Ergänzung auf 10
- **Inhalte/Kompetenzen:**
  - Kraftwerksarten (Kohle, Gas, Kernkraft, Wasser, Wind, Solar) und ihr Funktionsprinzip
  - Energieumwandlungskette Brennstoff, Wärme, Turbine, Generator, Netz; Wirkungsgrad
  - Grundlast und Spitzenlast, Netz, Speicherung, Kraft-Wärme-Kopplung
  - Vergleich Umwelt, Kosten, Verfügbarkeit
- **Interaktionen:** dragDropSortTask, pairMatchTask, valueTask, barChartTask, multiSelectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lb2-kraftwerke`; `oberschule-sachsen-rs-physik: os-ph-rs-k7-lb2-kraftwerke`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k9-eenergie-versorgung`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k9-eenergie-versorgung`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, LB 2, S. 11 · OS-LP 2025, Kl. 7 RS, LB 2, S. 24 · SKS-LP RS §3.4 S. 20 / HS §3.5 S. 27

#### `ph-erg-energie-windenergie-windmuehle` – Nutzung der Windenergie: Windmühlen und Windkraftanlagen

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `energie`
- **Warum:** Kurze Runde (Master Wind und Sonne, Runde 5): Ergänzung nur Wind
- **Inhalte/Kompetenzen:**
  - Windmühlenarten (Bockwindmühle, Holländer) und ihre Geschichte
  - Windkraftanlage: Rotorblatt, Getriebe, Generator, Windgeschwindigkeit und Leistung (v hoch 3, qualitativ)
  - Energiekette, Wirkungsgrad, Standortwahl, Umwelt und Akzeptanz
  - Leistung und Jahresertrag mit einfachen Zahlen
- **Interaktionen:** valueTask, imageLabelSlotsTask, dragDropSortTask, multiSelectTask, barChartTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lbw2-wind-nutzung`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, Wahlbereich 2, S. 13

#### Gruppe `elek` (B-Themen)

#### `ph-erg-elek-leitungsmodell-metall-einfach` – Leitungsmodell in Metallen (Elektronen im Draht)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `elek`
- **Warum:** Master enthält auch Leitung in Flüssigkeiten und Gasen
- **Inhalte/Kompetenzen:**
  - Freie Elektronen im Metallgitter, Driftbewegung bei angelegter Spannung
  - Stromrichtung: technische und Elektronenrichtung
  - Widerstand als Hemmung der Bewegung, Erwärmung des Leiters
  - Unterschied zu Isolatoren, Beispielstoffe
- **Interaktionen:** imageLabelSlotsTask, multiSelectTask, pairMatchTask, causeEffectTask, choicePickTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k8-lb1-leitungsmodell`; `oberschule-sachsen-rs-physik: os-ph-rs-k7-lb3-leitungsmodell`
- **Lehrplan:** OS-LP 2025, Kl. 8 HS, LB 1, S. 14 · OS-LP 2025, Kl. 7 RS, LB 3, S. 25

#### `ph-erg-elek-reihenschaltung-einfach` – Unverzweigter Stromkreis (einfach, ohne Widerstandsrechnung)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `elek`
- **Warum:** Master enthält Widerstände in Reihe (Niveau zu hoch laut Lehrplan)
- **Inhalte/Kompetenzen:**
  - Stromstärke an allen Stellen gleich, Spannung teilt sich auf
  - Geräte in Reihe: Ausfall eines Gerätes, Schalter
  - Messen von Strom und Spannung in Reihenschaltung (Ablesen)
  - Schaltpläne lesen und aufbauen
- **Interaktionen:** circuitBuildTask, meterReadTask, valueTask, multiSelectTask, pairMatchTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k7-lb3-unverzweigter-stromkreis`; `oberschule-sachsen-rs-physik: os-ph-rs-k7-lb3-unverzweigter-stromkreis`
- **Lehrplan:** OS-LP 2025, Kl. 7 HS, LB 3, S. 12 · OS-LP 2025, Kl. 7 RS, LB 3, S. 25

#### `ph-erg-elek-halbleiter-einfach` – Leitungsmodell von Halbleitern (einfach, ohne Dotierung)

- **Niveau:** hs (Hauptschule) | **Gruppe:** `elek`
- **Warum:** Master geht auf Dotierung und pn-Übergang (laut Lehrplan nur Differenzierung)
- **Inhalte/Kompetenzen:**
  - Leiter, Halbleiter, Isolator: Vergleich der Leitfähigkeit
  - Temperatur- und Lichtabhängigkeit (NTC, Fotowiderstand)
  - Diode, LED und Solarzelle als Bauelemente und ihre Wirkung
  - Alltagsanwendungen
- **Interaktionen:** multiSelectTask, pairMatchTask, circuitBuildTask, iconBelongTask, causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb1-leitungsmodell-halbleiter`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 1, S. 18

#### `ph-erg-elek-elektromagnet-einfach` – Elektromagnet und magnetische Wirkung des Stromes (einfach)

- **Niveau:** hs (Hauptschule) | **Gruppe:** `elek`
- **Warum:** Master Magnetische Kräfte (K7) behandelt den Elektromagneten nicht ausdrücklich
- **Inhalte/Kompetenzen:**
  - Stromdurchflossene Spule wirkt als Magnet, Eisenkern verstärkt
  - Je-desto: Windungszahl, Stromstärke, Kern
  - Anwendungen: Relais, Klingel, Kran, Lautsprecher
  - Ein- und Ausschalten des Magnetismus
- **Interaktionen:** circuitBuildTask, multiSelectTask, pairMatchTask, causeEffectTask, imageLabelSlotsTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb2-magnetische-wirkung`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 2, S. 19

#### `ph-erg-elek-transformator-einfach` – Transformator ohne Hochspannungsrechnung

- **Niveau:** hs (Hauptschule) | **Gruppe:** `elek`
- **Warum:** Master Transformator und Hochspannung: Hochspannungsanteil nur mit Vorsicht nutzen
- **Inhalte/Kompetenzen:**
  - Aufbau, Wechselspannung, Primär- und Sekundärspule
  - Spannungsübersetzung mit einfachen Zahlen: Windungszahlen
  - Anwendung Netzteile, Spielzeugbahn, Hochspannungsleitungen (nur Funktion)
  - Verluste, Wärme, Sicherheit
- **Interaktionen:** valueTask, imageLabelSlotsTask, multiSelectTask, pairMatchTask, dragDropSlotsTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb2-transformator`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 2, S. 19

#### `ph-erg-elek-widerstand-einflussgroessen` – Elektrischer Widerstand eines Leiters: Einflussgrößen (qualitativ, einfache Einsetzaufgaben)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `elek`
- **Warum:** Master rechnet R = ρ·l/A in voller Breite (HS nur einfache Einsetzaufgaben)
- **Inhalte/Kompetenzen:**
  - Länge, Querschnitt und Material bestimmen den Widerstand (Je-desto)
  - Spezifischer Widerstand: Tabellenwerte lesen, einfache Einsetzaufgaben
  - Kupfer, Eisen, Konstantan im Vergleich
  - Anwendungen: Leitungsquerschnitt, Heizdraht, Dimmer
- **Interaktionen:** valueTask, multiSelectTask, pairMatchTask, dragDropSortTask, circuitBuildTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-elektrik-widerstandsgesetz`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-elektrik-widerstandsgesetz`
- **Lehrplan:** SKS-LP §3.3, S. 18

#### `ph-erg-elek-hertzsche-wellen-einfach` – Hertzsche Wellen: Funk, Rundfunk, Mobilfunk (qualitativ)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `elek`
- **Warum:** Master Hertzsche Wellen ist K10-Niveau; HS nur qualitativ
- **Inhalte/Kompetenzen:**
  - Sender, Empfänger, Antenne und Reichweite
  - Radio, Fernsehen, WLAN, Mobilfunk: Frequenzbereiche und Verwendung
  - Sicherheit und Wirkungen elektromagnetischer Felder
  - Ausbreitungsgeschwindigkeit gleich Lichtgeschwindigkeit, einfache Laufzeit
- **Interaktionen:** pairMatchTask, multiSelectTask, dragDropSortTask, valueTask, imageLabelSlotsTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k9-strahlung-hertz-wellen`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-strahlung-hertz-wellen`
- **Lehrplan:** SKS-LP RS §3.4 S. 21 / HS §3.5 S. 28

#### Gruppe `waerme` (B-Themen)

#### `ph-erg-waerme-verdunsten-verdampfen-einfach` – Verdunsten und Verdampfen (ohne Brownsche Bewegung)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `waerme`
- **Warum:** Master Diffusion und Brown’sche Bewegung geht über den Lehrplan hinaus
- **Inhalte/Kompetenzen:**
  - Verdunsten bei jeder Temperatur an der Oberfläche; Verdampfen im Siedepunkt im ganzen Volumen
  - Einfluss von Temperatur, Oberfläche, Wind und Luftfeuchte (Je-desto)
  - Verdunstungskälte, Wäschetrocknen, Schwitzen
  - Teilchenmodell anschaulich
- **Interaktionen:** multiSelectTask, causeEffectTask, pairMatchTask, dragDropSortTask, valueTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lb3-verdunsten`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lb3-verdunsten`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 3, S. 8

#### `ph-erg-waerme-waermemenge-einfach` – Wärmemenge Q = c·m·Δϑ (einfache Zahlen, ohne Mischungsrechnung)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `waerme`
- **Warum:** Rechnungen zur spezifischen Wärmekapazität sind im HS-Lehrplan nur Differenzierung; Mischungsaufgaben nur einfach
- **Inhalte/Kompetenzen:**
  - Je-desto: Wärmemenge wächst mit Masse und Temperaturänderung
  - Q = c·m·Δϑ mit Tabellenwerten (Wasser, Eisen, Kupfer) bei einfachen Zahlen
  - Wasserkocher, Heizkörper, Kühlwasser: Alltagsabschätzungen
  - Wasser als Wärmespeicher (große Wärmekapazität)
- **Interaktionen:** valueTask, dragDropSlotsTask, multiSelectTask, pairMatchTask, barChartTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k8-lb3-waermezufuhr`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-waerme78-waermekapazitaet`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-waerme78-waermekapazitaet`
- **Lehrplan:** OS-LP 2025, Kl. 8 HS, LB 3, S. 16 · SKS-LP §3.3, S. 17

#### `ph-erg-waerme-aggregatzustaende-ohne-umwandlungswaerme` – Aggregatzustände und Übergänge (ohne Umwandlungswärme)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `waerme`
- **Warum:** Umwandlungswärme (Gym K8) steht nicht im Lehrplan der Sekundarschule
- **Inhalte/Kompetenzen:**
  - Zustandsänderungen mit Wärmezufuhr und -abfuhr, Haltepunkte im Temperaturdiagramm
  - Teilchenmodell der drei Zustände
  - Schmelz- und Siedetemperatur von Stoffen vergleichen
  - Alltagsbeispiele: Eis, Dampf, Kondensation am Spiegel
- **Interaktionen:** coordinateDrawTask, coordinateClickTask, multiSelectTask, pairMatchTask, dragDropSortTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k8-waerme78-aggregatzustaende`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k8-waerme78-aggregatzustaende`
- **Lehrplan:** SKS-LP §3.3, S. 17

#### `ph-erg-waerme-wetter-klima-einfach` – Wetter und Klima: Grundbegriffe und einfache Phänomene

- **Niveau:** hs (Hauptschule) | **Gruppe:** `waerme`
- **Warum:** Master ist Klima (Einblick), Wetterphänomene nur teilweise abgedeckt
- **Inhalte/Kompetenzen:**
  - Wetter und Klima unterscheiden, Wetterelemente und Messwerte
  - Wolken, Niederschlag, Wind und Hoch/Tief anschaulich
  - Jahreszeiten und Treibhauseffekt (Einblick)
  - Wetterkarten, Warnstufen
- **Interaktionen:** multiSelectTask, pairMatchTask, coordinateClickTask, barChartTask, dragDropSortTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k8-lbw3-wetterphaenomene`
- **Lehrplan:** OS-LP 2025, Kl. 8 HS, Wahlbereich 3, S. 17

#### Gruppe `optik` (B-Themen)

#### `ph-erg-optik-fotoapparat-aufbau` – Fotoapparat: Aufbau und Funktion (einfach, ohne Digitaltechnik)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Warum:** Master Digitalbild (Pixel, Sensor) geht über den Lehrplan hinaus
- **Inhalte/Kompetenzen:**
  - Objektiv als Sammellinse, Blende, Verschluss, Bildebene
  - Wirkung von Blende und Belichtungszeit auf die Helligkeit
  - Vergleich Lochkamera und Fotoapparat
  - Scharfstellen und Bildgröße qualitativ
- **Interaktionen:** rayDiagramTask, imageLabelSlotsTask, pairMatchTask, multiSelectTask, dragDropSortTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lb1-fotoapparat`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lb1-fotoapparat`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 1, S. 6

#### `ph-erg-optik-sonnensystem-aufbau` – Aufbau des Sonnensystems (Anordnung, Größenordnungen)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Warum:** Master ist Gym K10 und dort mit mehr Tiefe; hier nur Aufbau und Anordnung
- **Inhalte/Kompetenzen:**
  - Sonne, Planeten, Zwergplaneten, Monde, Kleinkörper in der Reihenfolge
  - Größen und Entfernungen im Modell (Maßstab)
  - Innere und äußere Planeten, Gesteins- und Gasplaneten
  - Umlauf und Eigenrotation, Jahr und Tag
- **Interaktionen:** dragDropSortTask, valueTask, pairMatchTask, numberLineMultiTask, multiSelectTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k6-lb1-sonnensystem`; `oberschule-sachsen-rs-physik: os-ph-rs-k6-lb1-sonnensystem`
- **Lehrplan:** OS-LP 2025, Kl. 6, LB 1, S. 6

#### `ph-erg-optik-sternbilder-beobachtung` – Sterne und Sternbilder beobachten

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Warum:** Master Astronomische Beobachtung deckt Sterne und Sternbilder nur teilweise ab
- **Inhalte/Kompetenzen:**
  - Sternbilder erkennen und finden (Großer Wagen, Orion, Kassiopeia, Polarstern)
  - Scheinbare Helligkeit, Farbe, Entfernung und Lichtjahre
  - Jahreszeitliche Sternbilder und Tierkreis
  - Beobachtungstipps, Lichtverschmutzung
- **Interaktionen:** coordinateClickTask, pairMatchTask, dragDropSortTask, multiSelectTask, valueTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb4-sterne-sternbilder`; `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb3-sterne-sternbilder`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 4, S. 20 · OS-LP 2025, Kl. 9 RS, LB 3, S. 33

#### `ph-erg-optik-planetenbewegung-einfach` – Planetenbewegung und Kepler’sche Gesetze (qualitativ)

- **Niveau:** hs (Hauptschule) | **Gruppe:** `optik`
- **Warum:** Master rechnet mit Gravitationsgesetz (nur Differenzierung im HS-Lehrplan)
- **Inhalte/Kompetenzen:**
  - Ellipsenbahnen mit Sonne im Brennpunkt, Perihel und Aphel
  - Je näher, desto schneller; Umlaufzeit wächst mit dem Abstand (qualitativ)
  - Weltbilder: geozentrisch und heliozentrisch
  - Planetenbewegung zeichnen und beschriften
- **Interaktionen:** coordinateDrawTask, multiSelectTask, pairMatchTask, dragDropSortTask, imageLabelSlotsTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb4-kepler`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 4, S. 21

#### `ph-erg-optik-sternentwicklung-einfach` – Entwicklung von Sternen (Lebenszyklus ohne HRD-Rechnung)

- **Niveau:** rs (Realschule) | **Gruppe:** `optik`
- **Warum:** Master Hertzsprung-Russell-Diagramm geht über das Lehrplanniveau hinaus
- **Inhalte/Kompetenzen:**
  - Von der Gas- und Staubwolke zum Stern, Hauptreihenstern, Roter Riese
  - Endstadien: Weißer Zwerg, Neutronenstern, Schwarzes Loch (Überblick)
  - Lebensdauer in Abhängigkeit von der Masse (Je-desto)
  - Entstehung schwerer Elemente
- **Interaktionen:** dragDropSortTask, pairMatchTask, multiSelectTask, numberLineMultiTask, causeEffectTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb3-sternentwicklung`
- **Lehrplan:** OS-LP 2025, Kl. 9 RS, LB 3, S. 33

#### `ph-erg-optik-wellencharakter-licht-einfach` – Wellencharakter des Lichtes: Beugung und Interferenz (qualitativ)

- **Niveau:** rs (Realschule) | **Gruppe:** `optik`
- **Warum:** Master enthält Beugung am Spalt und Gitter (teils über dem Lehrplan)
- **Inhalte/Kompetenzen:**
  - Licht zeigt Beugung und Interferenz am Spalt (Beobachtung)
  - Wellenlänge und Farbe, Muster bei Gitter und Doppelspalt qualitativ
  - Wellen- und Teilchenbild im Überblick
  - Anwendungen: CD als Gitter, Seifenblasen
- **Interaktionen:** multiSelectTask, pairMatchTask, causeEffectTask, coordinateClickTask, dragDropSortTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k10-lb3-wellencharakter`
- **Lehrplan:** OS-LP 2025, Kl. 10 RS, LB 3, S. 38

#### `ph-erg-optik-lichtstrahl-strahlenmodell` – Strahlenmodell des Lichtes (Ausbreitung, Reflexion, Brechung)

- **Niveau:** rs (Realschule) | **Gruppe:** `optik`
- **Warum:** Master Licht als Strahl deckt den Lehrplanpunkt nur teilweise ab
- **Inhalte/Kompetenzen:**
  - Lichtstrahl als Modell, Grenzen des Strahlenmodells
  - Reflexion und Brechung zeichnen, Totalreflexion
  - Schatten und Bild
  - Messen von Winkeln
- **Interaktionen:** rayDiagramTask, angleProtractorTask, coordinateDrawTask, multiSelectTask, pairMatchTask
- **Ziel-Themen:** `oberschule-sachsen-rs-physik: os-ph-rs-k10-lb3-strahlenmodell`
- **Lehrplan:** OS-LP 2025, Kl. 10 RS, LB 3, S. 38

#### `ph-erg-optik-finsternisse-mondphasen` – Sonnen- und Mondfinsternis, Mondphasen (einfach)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Warum:** Zweite Quelle Gym K10 Mond und Finsternisse hat K10-Niveau
- **Inhalte/Kompetenzen:**
  - Mondphasen erklären (Stellung Sonne, Erde, Mond)
  - Sonnenfinsternis (total, partiell) und Mondfinsternis, Kern- und Halbschatten
  - Bedingungen: Knoten, Schattenkegel
  - Beobachtung und Sicherheit
- **Interaktionen:** imageLabelSlotsTask, dragDropSortTask, multiSelectTask, pairMatchTask, coordinateClickTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k6-licht-finsternisse`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k6-licht-finsternisse`
- **Lehrplan:** SKS-LP §3.2, S. 12

#### `ph-erg-optik-bildkonstruktion-linse-einfach` – Sammellinse: Bildkonstruktion (einfach, ohne Rechnung)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Warum:** Quelle Gym K10 Sammellinse mit Rechenanteilen; HS/Sek nur Konstruktion
- **Inhalte/Kompetenzen:**
  - Parallel-, Brenn- und Mittelpunktstrahl
  - Bildkonstruktion für Gegenstand weit außerhalb, bei 2f, zwischen f und 2f, innerhalb f
  - Bildeigenschaften: reell oder virtuell, aufrecht oder umgekehrt, größer oder kleiner
  - Anwendungen: Lupe, Beamer, Auge
- **Interaktionen:** rayDiagramTask, constructionStepsTask, multiSelectTask, pairMatchTask, coordinateClickTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k6-licht-bildkonstruktion`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k6-licht-bildkonstruktion`
- **Lehrplan:** SKS-LP §3.2, S. 12

#### `ph-erg-optik-fernrohr-mikroskop` – Fernrohr und Mikroskop (Aufbau und Funktion)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Warum:** Quelle Gym K10 Fernrohre; Mikroskop nicht abgedeckt, Niveau
- **Inhalte/Kompetenzen:**
  - Objektiv und Okular, Strahlengang qualitativ
  - Fernrohrtypen (Kepler, Galilei, Spiegelteleskop) und Mikroskop
  - Vergrößerung als Verhältnis, einfache Zahlen
  - Anwendungen in Astronomie und Biologie
- **Interaktionen:** rayDiagramTask, imageLabelSlotsTask, pairMatchTask, valueTask, multiSelectTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k6-licht-fernrohr`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k6-licht-fernrohr`
- **Lehrplan:** SKS-LP §3.2, S. 12

#### `ph-erg-optik-em-spektrum-einordnen` – Elektromagnetisches Spektrum: Strahlungsarten einordnen (qualitativ)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `optik`
- **Warum:** Master EM-Spektrum rechnet mit c = λ·f (HS: nur qualitativ)
- **Inhalte/Kompetenzen:**
  - Reihenfolge nach Wellenlänge und Frequenz: Radio bis Gamma
  - Verwendung und Wirkung der Strahlungsarten (IR, sichtbar, UV, Röntgen)
  - Gemeinsamkeiten: gleiche Geschwindigkeit im Vakuum
  - Schutz vor schädlicher Strahlung
- **Interaktionen:** dragDropSortTask, pairMatchTask, numberLineMultiTask, multiSelectTask, iconBelongTask
- **Ziel-Themen:** `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k9-strahlung-em-spektrum`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-strahlung-em-spektrum`
- **Lehrplan:** SKS-LP RS §3.4 S. 21 / HS §3.5 S. 28

#### Gruppe `strahl` (B-Themen)

#### `ph-erg-strahl-natuerliche-radioaktivitaet` – Natürliche Radioaktivität: Strahlungsarten, Nachweis, Schutz (Einführung)

- **Niveau:** hs (Hauptschule), mitnutzbar für rs | **Gruppe:** `strahl`
- **Warum:** Kurze Runden (Master 5): Ergänzung auf 10
- **Inhalte/Kompetenzen:**
  - Natürliche Strahlenquellen (Gestein, Radon, kosmische Strahlung) und Strahlenbelastung
  - Alpha, Beta, Gamma: Reichweite, Abschirmung, Durchdringung
  - Nachweis: Geiger-Müller-Zählrohr, Nebelkammer, Zählrate und Nullrate
  - Schutz: Abstand, Zeit, Abschirmung; Umgang im Alltag
- **Interaktionen:** pairMatchTask, dragDropSortTask, multiSelectTask, valueTask, barChartTask
- **Ziel-Themen:** `oberschule-sachsen-hs-physik: os-ph-hs-k9-lb3-radioaktivitaet`; `oberschule-sachsen-rs-physik: os-ph-rs-k9-lb2-radioaktivitaet`; `sekundarschule-sachsen-anhalt-hs-physik: sks-ph-hs-k9-strahlung-radioaktivitaet`; `sekundarschule-sachsen-anhalt-rs-physik: sks-ph-rs-k10-strahlung-radioaktivitaet`
- **Lehrplan:** OS-LP 2025, Kl. 9 HS, LB 3, S. 19 · OS-LP 2025, Kl. 9 RS, LB 2, S. 32 · SKS-LP RS §3.4 S. 21 / HS §3.5 S. 28

#### Gruppe `ostem` (B-Themen)

#### `ph-erg-ostem-elektrisches-feld-feldstaerke-ea` – Elektrisches Feld, Feldlinien und Feldstärke (Ergänzung zur kurzen Runde)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Warum:** Kurze Runde (Master 9): Ergänzung auf 10
- **Inhalte/Kompetenzen:**
  - Feldlinienbilder (Punktladung, Dipol, Plattenkondensator) lesen und zeichnen
  - Feldstärke E = F/q und E = U/d im homogenen Feld
  - Bewegung geladener Teilchen im Feld (Kraft, Energie) qualitativ
  - Influenz und Abschirmung
- **Interaktionen:** coordinateDrawTask, valueTask, multiSelectTask, equationStepsTask, pairMatchTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-efeld-feldstaerke`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Elektrisches Feld“, S. 60–61

#### `ph-erg-ostem-lichtgeschwindigkeit-messverfahren` – Lichtgeschwindigkeit: Messverfahren und Obergrenze (Ergänzung)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Warum:** Kurze Runde (Master 6): Ergänzung auf 10. Michelson-Thema ist in diesem Pack bereits an qea-relativitaet-galilei-michelson vergeben
- **Inhalte/Kompetenzen:**
  - Messverfahren: Römer, Fizeau (Zahnrad), Foucault (Drehspiegel), Laufzeitmessung
  - Lichtgeschwindigkeit im Vakuum und in Medien, n = c/v
  - c als Grenzgeschwindigkeit, Konsequenzen
  - Größenordnungen: Lichtjahr, Laufzeit Erde-Mond
- **Interaktionen:** valueTask, multiSelectTask, dragDropSortTask (Messverfahren chronologisch), pairMatchTask, equationStepsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-licht-lichtgeschwindigkeit`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Welleneigenschaften des Lichtes“, S. 58–59

#### `ph-erg-ostem-planck-experiment-led-methode` – Experiment: Planck’sches Wirkungsquantum mit LED-Methode (gA, Ergänzung zur kurzen Runde)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Warum:** Kurze Runde (Master 5): Ergänzung auf 10. Gegenfeldmethode ist an qea-quantenobjekte-planck-experiment vergeben (je Pack nur einmal)
- **Inhalte/Kompetenzen:**
  - LED-Methode: Schwellenspannung U_S und Wellenlänge der LED liefern h = e·U_S·λ/c
  - Messreihe mit mehreren Farben, Auswertung als Gerade
  - Fehlerquellen: Schwellenspannung ablesen, Wellenlängenangabe
  - Vergleich mit Literaturwert und Diskussion
- **Interaktionen:** valueTask, coordinateDrawTask, coordinateClickTask, multiSelectTask, equationStepsTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qga-quantenobjekte-planck-experiment`
- **Lehrplan:** ST-Gym-LP 3.6.1 KSP „Eigenschaften von Quantenobjekten“, S. 65–66

#### `ph-erg-ostem-quantenobjekte-wellenfunktion-machzehnder` – Wesenszüge der Quantentheorie: Wellenfunktion, Delayed-Choice, Mach-Zehnder (Ergänzung)

- **Niveau:** ost (Oberstufe) | **Gruppe:** `ostem`
- **Warum:** Kurze Runde (Master 6): Ergänzung auf 10; Interferometer-Thema ist im Pack bereits vergeben
- **Inhalte/Kompetenzen:**
  - Mach-Zehnder-Interferometer mit einzelnen Photonen: Wege, Interferenz und Welcher-Weg-Information
  - Wellenfunktion und Aufenthaltswahrscheinlichkeit (Betragsquadrat)
  - Delayed-Choice-Experiment und Komplementarität
  - Deutung (Kopenhagen) und Messproblem im Überblick
- **Interaktionen:** multiSelectTask, causeEffectTask, imageLabelSlotsTask, dragDropSortTask, choicePickTask
- **Ziel-Themen:** `gym-sachsen-anhalt-physik: st-ph-qea-quantenobjekte-quantentheorie`
- **Lehrplan:** ST-Gym-LP 3.6.2 KSP „Eigenschaften von Quantenobjekten“, S. 89–90

#### Mischungen ohne neues Thema (bestehendes A-Thema zusätzlich als Quelle)

| Pack-Thema | Ergänzungs-Thema (A) | Anmerkung |
|---|---|---|
| oberschule-sachsen-hs-physik | `os-ph-hs-k9-lb5-schall` | `ph-erg-schall-hoerbereiche-laerm`: Master Wellengeschwindigkeit deckt Schall und Lärmschutz nur teilweise; Mischung (OS-HS nutzt `schallerzeugung` bereits für `os-ph-hs-k9-lbw1-schallerzeugung`) |
| oberschule-sachsen-rs-physik | `os-ph-rs-k10-lb2-schallwellen` | `ph-erg-schall-schallausbreitung`: Master Schwingungen und Wellen: Teilabdeckung für Schall |
| oberschule-sachsen-rs-physik | `os-ph-rs-k10-lb2-schallgeschwindigkeit` | `ph-erg-schall-schallgeschwindigkeit`: Master Wellengeschwindigkeit, nicht explizit Schall; Ergänzung ersetzt die Master-Quelle oder wird gemischt |
| oberschule-sachsen-rs-physik | `os-ph-rs-k9-lb4-wechselwirkungsgesetz` | `ph-erg-mech-wechselwirkung-folgen`: Master ist Überblick über Newton; Ergänzungs-Thema (Level gym, mitnutzbar rs) vertieft Wechselwirkungsgesetz. Aufgaben im rs-Teil einfach halten |
| oberschule-sachsen-rs-physik | `os-ph-rs-k8-lbw2-messprinzipien` | `ph-erg-wahl-kalibrierung-sensoren`: Kurze Runde 4 (siehe B3) |

### B3. Kurze Runden (`PHYSIK_PACK_SHORT_POOLS`) und passende Ergänzungs-Themen

Ziel: Runde 10 Aufgaben. Ergänzungs-Thema wird mit dem Master-Thema **gemischt** (Master-Pool plus Ergänzungs-Identitäten); dazu mind. 13 Identitäten je Ergänzungs-Thema, nötig sind höchstens 6.

| Pack-Thema | Runde aktuell | Ergänzungs-Thema zum Mischen | Herkunft |
|---|---|---|---|
| `os-ph-hs-k7-lb2-kraftwerke` | 9 | `ph-erg-energie-kraftwerke-energieumwandlung` | B-Thema neu |
| `os-ph-hs-k7-lbw2-wind-nutzung` | 5 | `ph-erg-energie-windenergie-windmuehle` | B-Thema neu (ersetzt zugleich die „Vorsicht“-Quelle Wind und Sonne) |
| `os-ph-hs-k8-lbw1-ballon-auftrieb` | 5 | `ph-erg-mech-auftrieb-heissluftballon` | B-Thema neu |
| `os-ph-hs-k9-lb3-radioaktivitaet` | 5 | `ph-erg-strahl-natuerliche-radioaktivitaet` | B-Thema neu |
| `os-ph-rs-k7-lb2-kraftwerke` | 9 | `ph-erg-energie-kraftwerke-energieumwandlung` | B-Thema neu |
| `os-ph-rs-k8-lbw2-messprinzipien` | 4 | `ph-erg-wahl-kalibrierung-sensoren` | A-Thema (Mischung); alternativ `ph-erg-wahl-messwerterfassung-videoanalyse` ist im Pack nicht vergeben |
| `os-ph-rs-k9-lb2-radioaktivitaet` | 5 | `ph-erg-strahl-natuerliche-radioaktivitaet` | B-Thema neu |
| `st-ph-qga-licht-lichtgeschwindigkeit` | 6 | `ph-erg-ostem-lichtgeschwindigkeit-messverfahren` | B-Thema neu (Michelson im Pack an eA-Platzhalter vergeben) |
| `st-ph-qga-efeld-feldstaerke` | 9 | `ph-erg-ostem-elektrisches-feld-feldstaerke-ea` | B-Thema neu |
| `st-ph-qga-quantenobjekte-planck-experiment` | 5 | `ph-erg-ostem-planck-experiment-led-methode` | B-Thema neu (Gegenfeldmethode im Pack an eA-Platzhalter vergeben) |
| `st-ph-qea-quantenobjekte-quantentheorie` | 6 | `ph-erg-ostem-quantenobjekte-wellenfunktion-machzehnder` | B-Thema neu |
| `sks-ph-hs-k9-eenergie-versorgung` | 9 | `ph-erg-energie-kraftwerke-energieumwandlung` | B-Thema neu |
| `sks-ph-hs-k9-strahlung-radioaktivitaet` | 5 | `ph-erg-strahl-natuerliche-radioaktivitaet` | B-Thema neu |
| `sks-ph-rs-k9-eenergie-versorgung` | 9 | `ph-erg-energie-kraftwerke-energieumwandlung` | B-Thema neu |
| `sks-ph-rs-k10-strahlung-radioaktivitaet` | 5 | `ph-erg-strahl-natuerliche-radioaktivitaet` | B-Thema neu |

Prüfung „einmal je Pack“ für B3 und B2 ist ebenfalls im Skript erfolgt (keine Doppelnutzung innerhalb eines Packs; Ausnahme: dasselbe Ergänzungs-Thema in verschiedenen Packs ist erlaubt).

## Zusammenfassung

| Gruppe | Themen (A, Platzhalter) | Themen (B, neu) | Inhalt |
|---|---:|---:|---|
| `mech` | 14 | 8 | Mechanik: Bewegung, Bezugssysteme, Gleichgewicht, einfache Maschinen |
| `energie` | 9 | 2 | Arbeit, Leistung, Energie, Energieerhaltung |
| `elek` | 13 | 7 | Elektrik, Motor, Sicherung, Spannungsquellen, Energiespeicher, Magnetismus |
| `waerme` | 13 | 4 | Wärme, Gase, Motoren, Wetter, Kfz, Gewitter |
| `optik` | 13 | 11 | Optik, Astronomie, Raumfahrt, Film |
| `schall` | 6 | 0 | Schall und Musik |
| `strahl` | 5 | 1 | Atom, Kern, Strahlung (Sekundarstufe I) |
| `wahl` | 15 | 0 | Wahlbereiche, Methoden, Messen, Experimente |
| `ost10` | 11 | 0 | Gym Sachsen-Anhalt Jg. 10 (Einführungsphase) |
| `ostmw` | 15 | 0 | Gym Sachsen-Anhalt Qualifikationsphase: Mechanik, Wellen, Licht |
| `ostem` | 14 | 4 | Gym Sachsen-Anhalt Qualifikationsphase: Elektromagnetismus, Moderne Physik |
| **Summe** | **128** | **37** | |

Niveau-Verteilung A: gym 21, hs 37, ost 41, rs 29.

Abdeckung: 171 Platzhalter durch 128 A-Themen; Faktor 1.34. Zu erwartender Umfang: 128 Themen × ≥13 Identitäten ≈ 1664 Aufgaben (A) plus 37 B-Themen ≈ 481.

## Maschinenlesbar

### A: Ergänzungs-Themen für Platzhalter

```json
[
 {
  "id": "ph-erg-mech-durchschnittsgeschwindigkeit",
  "title": "Durchschnittsgeschwindigkeit (Gesamtweg durch Gesamtzeit)",
  "level": "hs",
  "group": "mech",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lb2-durchschnittsgeschwindigkeit"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lb2-durchschnittsgeschwindigkeit"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k6-bew6-durchschnitt"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k6-bew6-durchschnitt"
   }
  ]
 },
 {
  "id": "ph-erg-mech-durchschnitt-momentan-gym",
  "title": "Durchschnitts- und Momentangeschwindigkeit, ungleichförmige Bewegung (Gymnasium Jg. 6)",
  "level": "gym",
  "group": "mech",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k6-koerper-durchschnitt"
   }
  ]
 },
 {
  "id": "ph-erg-mech-relativitaet-bewegung",
  "title": "Relativität von Bewegungen und Größenordnungen",
  "level": "hs",
  "group": "mech",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k6-bew6-relativitaet"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k6-bew6-relativitaet"
   }
  ]
 },
 {
  "id": "ph-erg-mech-punktmasse-bezugssystem",
  "title": "Modell Punktmasse und Bezugssystem (qualitativ)",
  "level": "hs",
  "group": "mech",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k9-bew-punktmasse"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k9-bew-punktmasse"
   }
  ]
 },
 {
  "id": "ph-erg-mech-bezugssystem-gym",
  "title": "Modell Punktmasse, Bezugssystem und Relativität der Bewegung (Gymnasium Jg. 9)",
  "level": "gym",
  "group": "mech",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k9-mechanik-punktmasse-bezugssystem"
   }
  ]
 },
 {
  "id": "ph-erg-mech-ordnung-chaos",
  "title": "Ordnung und Chaos bei Bewegungen",
  "level": "rs",
  "group": "mech",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-bew-chaos"
   }
  ]
 },
 {
  "id": "ph-erg-mech-schwingungsenergie",
  "title": "Energieumwandlungen bei Schwingungen, gedämpfte und ungedämpfte Schwingung",
  "level": "rs",
  "group": "mech",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb4-schwingungsenergie"
   }
  ]
 },
 {
  "id": "ph-erg-mech-wuerfe-ueberlagerung",
  "title": "Überlagerung von Bewegungen: senkrechter, waagerechter und schräger Wurf",
  "level": "rs",
  "group": "mech",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lbw3-wuerfe"
   }
  ]
 },
 {
  "id": "ph-erg-mech-anfangsbedingungen-ueberlagerung",
  "title": "Bewegungen mit Anfangsbedingungen und Überlagerung (Superposition)",
  "level": "gym",
  "group": "mech",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k9-mechanik-ueberlagerung"
   }
  ]
 },
 {
  "id": "ph-erg-mech-gleichgewichtsarten",
  "title": "Gleichgewichtsarten: stabil, labil, indifferent",
  "level": "rs",
  "group": "mech",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lbw3-gleichgewichtsarten"
   }
  ]
 },
 {
  "id": "ph-erg-mech-schwerpunkt",
  "title": "Schwerpunkt regelmäßiger und unregelmäßiger Körper, stabile Konstruktionen",
  "level": "rs",
  "group": "mech",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lbw3-schwerpunkt"
   }
  ]
 },
 {
  "id": "ph-erg-mech-getriebe-drehbewegung",
  "title": "Umwandlung von Drehbewegungen in geradlinige Bewegungen, einfache Getriebe",
  "level": "rs",
  "group": "mech",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lbw2-getriebe"
   }
  ]
 },
 {
  "id": "ph-erg-mech-wechselwirkung-folgen",
  "title": "Wechselwirkungen von Körpern und ihre Folgen",
  "level": "gym",
  "group": "mech",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-kraefte-wechselwirkung"
   }
  ]
 },
 {
  "id": "ph-erg-mech-stoffe-stoffeigenschaften",
  "title": "Reinstoffe, Stoffgemische und Stoffeigenschaften",
  "level": "gym",
  "group": "mech",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k6-koerper-stoffe"
   }
  ]
 },
 {
  "id": "ph-erg-energie-arbeit-w-fs",
  "title": "Mechanische Arbeit W = F·s (Hub-, Verformungs- und Reibungsarbeit)",
  "level": "hs",
  "group": "energie",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lb1-arbeit"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lb1-arbeit"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-energie-arbeit"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-energie-arbeit"
   }
  ]
 },
 {
  "id": "ph-erg-energie-arbeit-gym78",
  "title": "Mechanische Arbeit W = F·s (Gymnasium Jg. 7/8)",
  "level": "gym",
  "group": "energie",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-kraefte-arbeit"
   }
  ]
 },
 {
  "id": "ph-erg-energie-leistung-p-wt",
  "title": "Mechanische Leistung P = W/t",
  "level": "hs",
  "group": "energie",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lb1-leistung"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lb1-leistung"
   }
  ]
 },
 {
  "id": "ph-erg-energie-energieerhaltung-prinzip",
  "title": "Prinzip der Erhaltung der Energie (Energieformen und Umwandlungen)",
  "level": "hs",
  "group": "energie",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lb2-energieerhaltung"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lb2-energieerhaltung"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-energie-energieerhaltung"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-energie-energieerhaltung"
   }
  ]
 },
 {
  "id": "ph-erg-energie-epot-ekin",
  "title": "Potenzielle und kinetische Energie",
  "level": "hs",
  "group": "energie",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-energie-epot-ekin"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-energie-epot-ekin"
   }
  ]
 },
 {
  "id": "ph-erg-energie-hubarbeit-energie-gym",
  "title": "Hubarbeit, potenzielle und kinetische Energie, Energieerhaltung (Gymnasium Jg. 9)",
  "level": "gym",
  "group": "energie",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k9-mechanik-arbeit-energie"
   }
  ]
 },
 {
  "id": "ph-erg-energie-reibungsarbeit-energiebilanz",
  "title": "Reibungsarbeit, Energieentwertung und Energiebilanz",
  "level": "rs",
  "group": "energie",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-bew-reibungsarbeit"
   },
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k9-mechanik-reibungsarbeit"
   }
  ]
 },
 {
  "id": "ph-erg-energie-energie-voraussage",
  "title": "Bewegungsabläufe mit dem Energieerhaltungssatz voraussagen",
  "level": "rs",
  "group": "energie",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-bew-energie-voraussage"
   }
  ]
 },
 {
  "id": "ph-erg-energie-wasserkraft-wasserrad",
  "title": "Nutzung der Wasserenergie: Wasserräder und Wasserturbinen",
  "level": "hs",
  "group": "energie",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lbw2-wasser-nutzung"
   }
  ]
 },
 {
  "id": "ph-erg-elek-elektrische-leistung-und-arbeit",
  "title": "Elektrische Leistung P = U·I und elektrische Arbeit E = P·t",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lb3-elektrische-leistung"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lb3-elektrische-leistung"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-elektrik-leistung-arbeit"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-elektrik-leistung-arbeit"
   }
  ]
 },
 {
  "id": "ph-erg-elek-kurzschluss-sicherungen",
  "title": "Kurzschluss und Sicherungen",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k8-lb1-kurzschluss-sicherungen"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k8-lb1-kurzschluss-sicherungen"
   }
  ]
 },
 {
  "id": "ph-erg-elek-elektromotor-gleichstrom",
  "title": "Elektromotor und Gleichstrommotor: Aufbau, Wirkprinzip, Anwendung",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb2-gleichstrommotor"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lb1-gleichstrommotor"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k7-elektrik-elektromotor"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k7-elektrik-elektromotor"
   }
  ]
 },
 {
  "id": "ph-erg-elek-uvw-regel-motor",
  "title": "UVW-Regel, elektromotorisches Prinzip und Gleichstrommotor (Gymnasium)",
  "level": "gym",
  "group": "elek",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-stromkreise-motor"
   }
  ]
 },
 {
  "id": "ph-erg-elek-spannungsquellen-klemmspannung",
  "title": "Spannungsquellen: Leerlaufspannung, Klemmspannung, Innenwiderstand (qualitativ)",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-elektrik-spannungsquellen"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-elektrik-spannungsquellen"
   }
  ]
 },
 {
  "id": "ph-erg-elek-energiespeicher",
  "title": "Energiespeicher: Akku, Batterie, Kondensator, Pumpspeicher",
  "level": "rs",
  "group": "elek",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k9-eenergie-energiespeicher"
   }
  ]
 },
 {
  "id": "ph-erg-elek-eigenleitung-halbleiter",
  "title": "Eigenleitung in Halbleitern: Aufbau und Ladungsträger",
  "level": "rs",
  "group": "elek",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb1-eigenleitung"
   }
  ]
 },
 {
  "id": "ph-erg-elek-stromwirkungen-oersted",
  "title": "Wirkungen des elektrischen Stromes: Wärme, Licht, Magnetismus (Oersted-Versuch)",
  "level": "gym",
  "group": "elek",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-strom-stromwirkungen"
   }
  ]
 },
 {
  "id": "ph-erg-elek-potenziometer-spannungsteiler",
  "title": "Potenziometerschaltung (Spannungsteiler)",
  "level": "gym",
  "group": "elek",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-stromkreise-potenziometer"
   }
  ]
 },
 {
  "id": "ph-erg-elek-elektromagnet",
  "title": "Magnetfeld um stromdurchflossene Leiter und Spulen, Elektromagnet",
  "level": "gym",
  "group": "elek",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-stromkreise-elektromagnet"
   }
  ]
 },
 {
  "id": "ph-erg-elek-selbstinduktion",
  "title": "Selbstinduktion (Gymnasium Jg. 9)",
  "level": "gym",
  "group": "elek",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k9-induktion-selbstinduktion"
   }
  ]
 },
 {
  "id": "ph-erg-elek-roehren-elektronenstrahl",
  "title": "Leitungsvorgänge in Röhren: Elektronenstrahl-, Bild-, Röntgenröhre, Gasentladung",
  "level": "rs",
  "group": "elek",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lbw2-roehren"
   }
  ]
 },
 {
  "id": "ph-erg-elek-erdmagnetfeld-kompass",
  "title": "Magnetfeld der Erde und Kompass",
  "level": "gym",
  "group": "elek",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k6-magnetismus-erdmagnetfeld"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-waermequellen-nutzung",
  "title": "Wärmequellen und ihre Nutzung",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k6-waerme6-waermequellen"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k6-waerme6-waermequellen"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-wetter-nebel-schnee-hagel",
  "title": "Wetterphänomene physikalisch erklären (Nebel, Schnee, Hagel)",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-waerme78-wetter"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-waerme78-wetter"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-aggregatzustandsaenderungen",
  "title": "Aggregatzustandsänderungen mit Wärmezu- und Wärmeabfuhr (ohne spezifische Größen)",
  "level": "gym",
  "group": "waerme",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-waerme-aggregatzustandsaenderungen"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-wetterbeobachtung",
  "title": "Wetterbeobachtung und Wettervorhersage: Messgrößen und einfache Messgeräte",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k8-lbw3-wetterbeobachtung"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-otto-diesel-viertakt",
  "title": "Viertakt-Otto- und Dieselmotor: Takte, Energieumwandlung, Umwelt",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k8-lb3-waermekraftmaschinen"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k8-lb3-waermekraftmaschinen"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-waerme78-motor-perpetuum"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-waerme78-motor-perpetuum"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-perpetuum-mobile",
  "title": "Perpetuum mobile und Unmöglichkeit der Energiegewinnung aus dem Nichts",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-waerme78-motor-perpetuum"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-waerme78-motor-perpetuum"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-verbrennungsmotor-gym",
  "title": "Verbrennungsmotor (Otto- und Dieselmotor) im p-V-Bild (Gymnasium Jg. 7/8)",
  "level": "gym",
  "group": "waerme",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-gase-verbrennungsmotor"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-gase-teilchenmodell-druck",
  "title": "Vielteilchensystem Gas: Druck aus dem Teilchenmodell",
  "level": "gym",
  "group": "waerme",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-gase-vielteilchen-gas"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-gase-zustandsaenderungen",
  "title": "Zustandsgrößen p, V, T und Zustandsänderungen bei Gasen (qualitativ)",
  "level": "gym",
  "group": "waerme",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-gase-zustandsaenderungen"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-volumenarbeit-hauptsatz",
  "title": "Volumenarbeit und 1. Hauptsatz der Thermodynamik (Gymnasium Jg. 7/8)",
  "level": "gym",
  "group": "waerme",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k78-gase-hauptsatz"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-blitz-donner-entstehung",
  "title": "Entstehung von Blitz und Donner, Entfernung von Gewittern",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lbw3-entstehung"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lbw1-entstehung"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-blitz-donner-schutz",
  "title": "Schutzmaßnahmen bei Gewitter: Verhalten und Blitzableiter",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lbw3-schutz"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lbw1-schutz"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-kfz-baugruppen-antriebe",
  "title": "Kraftfahrzeuge: Arten, Baugruppen und Antriebe im Vergleich",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k8-lbw2-baugruppen"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k8-lbw3-kfz-technik"
   }
  ]
 },
 {
  "id": "ph-erg-optik-hohlspiegel-reflektor",
  "title": "Hohlspiegel und Reflektoren",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lb1-hohlspiegel"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lb1-hohlspiegel"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k6-licht-hohlspiegel"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k6-licht-hohlspiegel"
   }
  ]
 },
 {
  "id": "ph-erg-optik-hohlspiegel-diffuse-reflexion",
  "title": "Hohlspiegel und diffuse Reflexion (Gymnasium Jg. 6)",
  "level": "gym",
  "group": "optik",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k6-strahlenoptik-hohlspiegel-diffus"
   }
  ]
 },
 {
  "id": "ph-erg-optik-weiten-bestimmen-experiment",
  "title": "Experiment: Brennweite, Bildweite und Gegenstandsweite bestimmen",
  "level": "gym",
  "group": "optik",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k6-strahlenoptik-weiten-bestimmen"
   }
  ]
 },
 {
  "id": "ph-erg-optik-spektrum-lichtentstehung",
  "title": "Spektralanalyse: Lichtentstehung, kontinuierliches Spektrum, Linienspektrum",
  "level": "rs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lb3-spektralanalyse"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-optik-lichtentstehung"
   }
  ]
 },
 {
  "id": "ph-erg-optik-regenbogen-naturphaenomene",
  "title": "Regenbogen und natürliche optische Phänomene",
  "level": "rs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lb3-regenbogen"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-optik-naturphaenomene"
   }
  ]
 },
 {
  "id": "ph-erg-optik-polarisation-einfach",
  "title": "Polarisation des Lichtes (Einführung)",
  "level": "rs",
  "group": "optik",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-optik-polarisation"
   }
  ]
 },
 {
  "id": "ph-erg-optik-horizontsystem-sternkarte",
  "title": "Orientierung am Sternenhimmel: Horizontsystem und drehbare Sternkarte",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb4-horizontsystem"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb3-horizontsystem"
   }
  ]
 },
 {
  "id": "ph-erg-optik-sonne-als-stern",
  "title": "Sonne als Stern: Sonnenaktivität und Wirkungen auf die Erde",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb4-sonne-als-stern"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb3-sonne-als-stern"
   }
  ]
 },
 {
  "id": "ph-erg-optik-weltall-entstehung",
  "title": "Entstehung des Weltalls und Stellung des Menschen im Weltall",
  "level": "rs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb3-weltall-entstehung"
   }
  ]
 },
 {
  "id": "ph-erg-optik-orientierung-grundlagen",
  "title": "Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten)",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lbw2-grundlagen"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lbw2-grundlagen"
   }
  ]
 },
 {
  "id": "ph-erg-optik-orientierung-kompass-navigation",
  "title": "Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lbw2-nutzen"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lbw2-nutzen"
   }
  ]
 },
 {
  "id": "ph-erg-optik-raumfahrt",
  "title": "Raumfahrt: physikalische Grundlagen, Geschichte, aktuelle Missionen",
  "level": "rs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lbw2-raumfahrt"
   }
  ]
 },
 {
  "id": "ph-erg-optik-filmtechnik",
  "title": "Grundlagen der Filmtechnik",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lbw2-filmtechnik"
   }
  ]
 },
 {
  "id": "ph-erg-schall-schallerzeugung-schallquellen",
  "title": "Schallerzeugung und Schallquellen",
  "level": "hs",
  "group": "schall",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lbw1-schallerzeugung"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-schall-schallentstehung"
   }
  ]
 },
 {
  "id": "ph-erg-schall-resonanz-erzwungene-schwingung",
  "title": "Erzwungene Schwingung und Resonanz bei Schallvorgängen",
  "level": "rs",
  "group": "schall",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lbw1-schallerzeugung"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-schall-resonanz"
   }
  ]
 },
 {
  "id": "ph-erg-schall-musikinstrumente-bau",
  "title": "Bau einfacher Musikinstrumente: Saiten-, Blas- und Schlaginstrumente",
  "level": "hs",
  "group": "schall",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lbw1-schallerzeugung"
   }
  ]
 },
 {
  "id": "ph-erg-schall-schallausbreitung",
  "title": "Schallausbreitung: Reflexion, Beugung, Interferenz, Absorption",
  "level": "rs",
  "group": "schall",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-schall-schallausbreitung"
   }
  ]
 },
 {
  "id": "ph-erg-schall-schallgeschwindigkeit",
  "title": "Schallgeschwindigkeit",
  "level": "rs",
  "group": "schall",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-schall-schallgeschwindigkeit"
   }
  ]
 },
 {
  "id": "ph-erg-schall-hoerbereiche-laerm",
  "title": "Hörbereiche, Lautstärke, Lärm und Lärmschutz",
  "level": "rs",
  "group": "schall",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-schall-laerm"
   }
  ]
 },
 {
  "id": "ph-erg-strahl-atommodell",
  "title": "Modell Atom: Kern-Hülle-Modell und Entwicklung der Atomvorstellung",
  "level": "hs",
  "group": "strahl",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k9-strahlung-atommodell"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-strahlung-atommodell"
   }
  ]
 },
 {
  "id": "ph-erg-strahl-halbwertszeit",
  "title": "Halbwertszeit und exponentieller Abfall",
  "level": "hs",
  "group": "strahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb3-halbwertszeit"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb2-halbwertszeit"
   }
  ]
 },
 {
  "id": "ph-erg-strahl-zerfallsgleichungen",
  "title": "Zerfallsgleichungen aufstellen (Alpha-, Beta-, Gammazerfall)",
  "level": "rs",
  "group": "strahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb2-halbwertszeit"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-strahlung-zerfallsgleichung"
   }
  ]
 },
 {
  "id": "ph-erg-strahl-strahlenwirkung-risiken",
  "title": "Wirkungen von Strahlung: Ionisation, thermische Wirkung, Risiken und Schutz",
  "level": "hs",
  "group": "strahl",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k9-strahlung-wirkungen-risiken"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-strahlung-wirkungen-risiken"
   }
  ]
 },
 {
  "id": "ph-erg-strahl-kernumwandlung-anwendungen",
  "title": "Künstliche Kernumwandlungen, Forschung und Medizintechnik",
  "level": "hs",
  "group": "strahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb3-kernphysik-anwendungen"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb2-kernphysik-anwendungen"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-einblick-physik-teilgebiete",
  "title": "Einblick in Physik und Astronomie: Naturgesetze und Teilgebiete der Physik",
  "level": "hs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lb1-einblick-physik"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lb1-einblick-physik"
   },
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k6-naturwiss-teilgebiete"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-messen-laengen-zeiten",
  "title": "Messen von Längen und Zeiten (Schülerexperiment, Messgeräte, Plausibilität)",
  "level": "gym",
  "group": "wahl",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k6-naturwiss-messen-laenge-zeit"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-maerchen-sachverhalte",
  "title": "Physikalische Sachverhalte in Märchen und Geschichten finden und bewerten",
  "level": "hs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lbw1-sachverhalte"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lbw1-sachverhalte"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-maerchen-groessen",
  "title": "Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten abschätzen und berechnen",
  "level": "hs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lbw1-groessen"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lbw1-groessen"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-zeitmessung-verfahren",
  "title": "Zeitmessverfahren und Prinzip der Zeitmessung",
  "level": "hs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lbw3-verfahren"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lbw3-verfahren"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-zeitmessung-fehler-historie",
  "title": "Fehlerbetrachtung und historische Einordnung der Zeitmessung",
  "level": "hs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lbw3-fehler-historie"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lbw3-fehler-historie"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-utopische-physik-science-fiction",
  "title": "Physikalische Sachverhalte in Science-Fiction finden und bewerten (Utopische Physik)",
  "level": "rs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lbw1-science-fiction"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-relativitaet-einblick",
  "title": "Relativitätsprinzip und Relativitätstheorie: Relativität der Bewegung, Lichtgeschwindigkeit, Zeit und Länge, Masse und Energie",
  "level": "rs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lbw1-relativitaet"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-sinnliche-physik",
  "title": "Physikalische Phänomene und Paradoxa unter Einbeziehung aller Sinne; Experimentalvortrag",
  "level": "rs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lbw3-sinnliche-physik"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-se-dichtebestimmung",
  "title": "Schülerexperiment Dichtebestimmung (feste Körper und Flüssigkeiten)",
  "level": "rs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lb4-dichtebestimmung"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-black-box-experiment",
  "title": "Black-Box-Experiment: Aufbau aus Messungen erschließen",
  "level": "rs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lb4-black-box"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-se-wirkungsgrad",
  "title": "Schülerexperiment Wirkungsgrad (elektrisch, thermisch, mechanisch)",
  "level": "rs",
  "group": "wahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lb4-wirkungsgrad-experiment"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-kalibrierung-sensoren",
  "title": "Kalibrierung von Messgeräten und Sensoren",
  "level": "rs",
  "group": "wahl",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-digital-kalibrierung"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-messwerterfassung-videoanalyse",
  "title": "Messwerterfassung mit Sensoren und Videoanalyse von Bewegungen",
  "level": "rs",
  "group": "wahl",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-digital-videoanalyse"
   }
  ]
 },
 {
  "id": "ph-erg-wahl-aufgabenpraktikum-loesungsstrategien",
  "title": "Aufgabenpraktikum: Lösungsstrategien (Bilanzen, Modelle, Nutzwertanalyse)",
  "level": "ost",
  "group": "wahl",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-praktikum-aufgabenpraktikum"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-fermat-prinzip",
  "title": "Fermat’sches Prinzip (qualitativ)",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-optik-fermat"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-gravitationsfeld-ortsfaktor",
  "title": "Gravitationsfeld und Gravitationsfeldstärke (Ortsfaktor g)",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-gravitation-gravitationsfeld"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-satelliten-kosmische-geschwindigkeit",
  "title": "1. kosmische Geschwindigkeit und Satellitenbahnen",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-gravitation-satelliten"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-stefan-boltzmann-erde",
  "title": "Stefan-Boltzmann-Gesetz und Strahlungsleistung der Erde",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-klimaphysik-stefan-boltzmann"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-klimaschutz-ozeane",
  "title": "Klimaschutz sowie Ozeane als Wärme- und CO2-Speicher",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-klimaphysik-klimaschutz"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-kern-nukleonen-isotope",
  "title": "Aufbau des Atomkerns, Nukleonen, Isotope",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-radioaktivitaet-atomkern"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-zerfallsarten-gleichungen",
  "title": "Zerfallsarten und Zerfallsgleichungen (Alpha, Beta minus, Beta plus, Gamma)",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-radioaktivitaet-zerfallsgleichungen"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-zerfall-stochastisch",
  "title": "Radioaktiver Zerfall als stochastischer Prozess, Zerfallskurve",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-radioaktivitaet-zerfall-stochastisch"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-halbwertszeit-c14",
  "title": "Halbwertszeit und Altersbestimmung (C14-Methode)",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-radioaktivitaet-halbwertszeit"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-aktivitaet-zerfallsgesetz",
  "title": "Aktivität und Zerfallsgesetz N(t) = N0·e^(−λt)",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-radioaktivitaet-aktivitaet"
   }
  ]
 },
 {
  "id": "ph-erg-ost10-strahlenwirkung-schutz-gym",
  "title": "Wirkung radioaktiver Strahlung, Strahlenschutz und Anwendungen",
  "level": "ost",
  "group": "ost10",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-k10-radioaktivitaet-strahlenwirkung"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-inertialsysteme-relativbewegung",
  "title": "Inertialsysteme und Relativbewegungen (gA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-mechanik-bezugssysteme"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-beschleunigte-bezugssysteme",
  "title": "Beschleunigte Bezugssysteme und Relativbewegungen (eA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-mechanik-beschleunigte-systeme"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-waagerechter-wurf",
  "title": "Waagerechter Wurf: Bahngleichung und Wurfweite (gA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-mechanik-wurf-waagerecht"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-impuls-erhaltung",
  "title": "Impuls und Impulserhaltung (gA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-mechanik-impuls"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-kraefte-zerlegung-schiefe-ebene",
  "title": "Vektorielle Addition und Zerlegung von Kräften, geneigte Ebene, Reibung (eA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-mechanik-kraefte-zerlegung"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-resonanz-erzwungene-schwingungen",
  "title": "Erzwungene Schwingungen und Resonanz (gA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-schwingungen-resonanz"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-huygens-stehende-wellen",
  "title": "Huygens’sches Prinzip und stehende Wellen (gA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-schwingungen-huygens-polarisation"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-polarisation-transversalwellen",
  "title": "Lineare Polarisation von Transversalwellen (eA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-wellen-polarisation"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-dispersion-streuung-ga",
  "title": "Dispersion und Streuung des Lichtes (gA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-licht-dispersion-polarisation"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-dispersion-streuung-ea",
  "title": "Dispersion und Streuung des Lichtes quantitativ (eA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-licht-dispersion-polarisation"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-polarisation-licht-ga",
  "title": "Polarisation des Lichtes: Streuung und Reflexion (gA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-licht-dispersion-polarisation"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-polarisation-licht-ea",
  "title": "Polarisation des Lichtes: Reflexion, Brewster-Winkel, Doppelbrechung (eA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-licht-dispersion-polarisation"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-farben-duenne-schichten",
  "title": "Farben an dünnen Schichten und Interferenz (gA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-licht-dispersion-polarisation"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-interferometer",
  "title": "Interferometer (Michelson, Mach-Zehnder) und Messung kleiner Längen (eA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-licht-interferometer-schichten"
   }
  ]
 },
 {
  "id": "ph-erg-ostmw-roentgenstrahlung-bragg",
  "title": "Röntgenstrahlung als elektromagnetische Welle: Bragg-Reflexion (eA)",
  "level": "ost",
  "group": "ostmw",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-licht-interferometer-schichten"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-magnetfeld-quellen",
  "title": "Magnetfelder von Dauermagneten, Leitern und Spulen, Erdmagnetfeld (gA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-bfeld-magnetfeld"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-flussdichte-b",
  "title": "Magnetische Flussdichte B = F/(I·l) (gA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-bfeld-flussdichte"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-spulenfeld",
  "title": "Homogenes Feld und Flussdichte einer stromdurchflossenen Spule (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-bfeld-spulenfeld"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-hall-effekt",
  "title": "Hall-Effekt und Hallsonde (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-bfeld-hall-spezifische-ladung"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-spezifische-ladung",
  "title": "Spezifische Ladung des Elektrons (Fadenstrahlrohr) (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-bfeld-hall-spezifische-ladung"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-wechselstromkreis-effektivwerte",
  "title": "Wechselstromkreis: Momentan- und Effektivwerte (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-wechselstrom-wechselstromkreis"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-wechselstromwiderstaende-zeiger",
  "title": "Induktiver und kapazitiver Widerstand, Zeigerdiagramm (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-wechselstrom-wechselstromwiderstaende"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-relativitaet-galilei-michelson",
  "title": "Galilei’sches Relativitätsprinzip, Ätherhypothese und Michelson-Experiment (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-relativitaet-galilei-michelson"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-relativistische-masse-energie",
  "title": "Relativistische Masse und Energie-Masse-Beziehung (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-relativitaet-masse-energie"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-planck-experiment-gegenfeld",
  "title": "Experiment: Näherungswert für das Planck’sche Wirkungsquantum (Gegenfeldmethode) (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-quantenobjekte-planck-experiment"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-energiestufen-wasserstoff",
  "title": "Energiestufenmodell des Wasserstoffatoms (gA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-atommodell-energiestufen"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-orbitale-quantenzahlen",
  "title": "Orbitale, Quantenzahlen und Pauli-Prinzip (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-atommodell-orbitale"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-potenzialtopf",
  "title": "Eindimensionaler Potenzialtopf (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-atommodell-potenzialtopf"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-roentgenspektrum",
  "title": "Kontinuierliches und diskretes Röntgenspektrum (eA)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-atommodell-roentgenspektrum"
   }
  ]
 }
]
```

### B: neue Themen für „Vorsicht“-Zuordnungen und kurze Runden (Ziele = bestehende Pack-Themen mit Master-Quelle, zu ersetzen oder zu mischen)

```json
[
 {
  "id": "ph-erg-mech-kraefte-pfeil-addieren",
  "title": "Kräfte als Pfeile darstellen und zeichnerisch zusammensetzen (einfach)",
  "level": "hs",
  "group": "mech",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lb1-kraft"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k7-kraefte-kraefte-zusammensetzen"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k7-kraefte-kraefte-zusammensetzen"
   }
  ]
 },
 {
  "id": "ph-erg-mech-freier-fall-einfach",
  "title": "Freier Fall und Fallbewegung (einfach, ohne Rechnung)",
  "level": "hs",
  "group": "mech",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb5-freier-fall"
   }
  ]
 },
 {
  "id": "ph-erg-mech-schweredruck-hydraulik-einfach",
  "title": "Schweredruck und Hydraulik (einfache Einsetzaufgaben)",
  "level": "hs",
  "group": "mech",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-kraefte-schweredruck"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-kraefte-schweredruck"
   }
  ]
 },
 {
  "id": "ph-erg-mech-beschleunigung-einfach",
  "title": "Beschleunigung a = Δv/Δt (einfache Zahlen, Diagramme)",
  "level": "hs",
  "group": "mech",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k9-bew-beschleunigung"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k9-bew-beschleunigung"
   }
  ]
 },
 {
  "id": "ph-erg-mech-gravitationskraft-qualitativ",
  "title": "Gravitationskraft als beschleunigende Kraft (qualitativ)",
  "level": "hs",
  "group": "mech",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k9-bew-gravitation"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-bew-gravitation"
   }
  ]
 },
 {
  "id": "ph-erg-mech-grundgesetz-beispiele",
  "title": "Kraft, Masse und Beschleunigung an Beispielen erläutern (F = m·a einfach)",
  "level": "hs",
  "group": "mech",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k9-bew-grundgesetz"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-bew-grundgesetz"
   }
  ]
 },
 {
  "id": "ph-erg-mech-goldene-regel-kraftwandler",
  "title": "Goldene Regel der Mechanik und Kraftwandler (Hebel, Rolle, schiefe Ebene)",
  "level": "rs",
  "group": "mech",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lb1-goldene-regel"
   }
  ]
 },
 {
  "id": "ph-erg-mech-auftrieb-heissluftballon",
  "title": "Statischer Auftrieb in Luft: Heißluftballon und Gasballon",
  "level": "hs",
  "group": "mech",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k8-lbw1-ballon-auftrieb"
   }
  ]
 },
 {
  "id": "ph-erg-elek-leitungsmodell-metall-einfach",
  "title": "Leitungsmodell in Metallen (Elektronen im Draht)",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k8-lb1-leitungsmodell"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lb3-leitungsmodell"
   }
  ]
 },
 {
  "id": "ph-erg-elek-reihenschaltung-einfach",
  "title": "Unverzweigter Stromkreis (einfach, ohne Widerstandsrechnung)",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lb3-unverzweigter-stromkreis"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lb3-unverzweigter-stromkreis"
   }
  ]
 },
 {
  "id": "ph-erg-elek-halbleiter-einfach",
  "title": "Leitungsmodell von Halbleitern (einfach, ohne Dotierung)",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb1-leitungsmodell-halbleiter"
   }
  ]
 },
 {
  "id": "ph-erg-elek-elektromagnet-einfach",
  "title": "Elektromagnet und magnetische Wirkung des Stromes (einfach)",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb2-magnetische-wirkung"
   }
  ]
 },
 {
  "id": "ph-erg-elek-transformator-einfach",
  "title": "Transformator ohne Hochspannungsrechnung",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb2-transformator"
   }
  ]
 },
 {
  "id": "ph-erg-elek-widerstand-einflussgroessen",
  "title": "Elektrischer Widerstand eines Leiters: Einflussgrößen (qualitativ, einfache Einsetzaufgaben)",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-elektrik-widerstandsgesetz"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-elektrik-widerstandsgesetz"
   }
  ]
 },
 {
  "id": "ph-erg-elek-hertzsche-wellen-einfach",
  "title": "Hertzsche Wellen: Funk, Rundfunk, Mobilfunk (qualitativ)",
  "level": "hs",
  "group": "elek",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k9-strahlung-hertz-wellen"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-strahlung-hertz-wellen"
   }
  ]
 },
 {
  "id": "ph-erg-energie-kraftwerke-energieumwandlung",
  "title": "Kraftwerke und Energieumwandlungen in der Energieversorgung",
  "level": "hs",
  "group": "energie",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lb2-kraftwerke"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k7-lb2-kraftwerke"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k9-eenergie-versorgung"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k9-eenergie-versorgung"
   }
  ]
 },
 {
  "id": "ph-erg-energie-windenergie-windmuehle",
  "title": "Nutzung der Windenergie: Windmühlen und Windkraftanlagen",
  "level": "hs",
  "group": "energie",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k7-lbw2-wind-nutzung"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-verdunsten-verdampfen-einfach",
  "title": "Verdunsten und Verdampfen (ohne Brownsche Bewegung)",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lb3-verdunsten"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lb3-verdunsten"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-waermemenge-einfach",
  "title": "Wärmemenge Q = c·m·Δϑ (einfache Zahlen, ohne Mischungsrechnung)",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k8-lb3-waermezufuhr"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-waerme78-waermekapazitaet"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-waerme78-waermekapazitaet"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-aggregatzustaende-ohne-umwandlungswaerme",
  "title": "Aggregatzustände und Übergänge (ohne Umwandlungswärme)",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k8-waerme78-aggregatzustaende"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k8-waerme78-aggregatzustaende"
   }
  ]
 },
 {
  "id": "ph-erg-waerme-wetter-klima-einfach",
  "title": "Wetter und Klima: Grundbegriffe und einfache Phänomene",
  "level": "hs",
  "group": "waerme",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k8-lbw3-wetterphaenomene"
   }
  ]
 },
 {
  "id": "ph-erg-optik-fotoapparat-aufbau",
  "title": "Fotoapparat: Aufbau und Funktion (einfach, ohne Digitaltechnik)",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lb1-fotoapparat"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lb1-fotoapparat"
   }
  ]
 },
 {
  "id": "ph-erg-optik-sonnensystem-aufbau",
  "title": "Aufbau des Sonnensystems (Anordnung, Größenordnungen)",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k6-lb1-sonnensystem"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k6-lb1-sonnensystem"
   }
  ]
 },
 {
  "id": "ph-erg-optik-sternbilder-beobachtung",
  "title": "Sterne und Sternbilder beobachten",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb4-sterne-sternbilder"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb3-sterne-sternbilder"
   }
  ]
 },
 {
  "id": "ph-erg-optik-planetenbewegung-einfach",
  "title": "Planetenbewegung und Kepler’sche Gesetze (qualitativ)",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb4-kepler"
   }
  ]
 },
 {
  "id": "ph-erg-optik-sternentwicklung-einfach",
  "title": "Entwicklung von Sternen (Lebenszyklus ohne HRD-Rechnung)",
  "level": "rs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb3-sternentwicklung"
   }
  ]
 },
 {
  "id": "ph-erg-optik-wellencharakter-licht-einfach",
  "title": "Wellencharakter des Lichtes: Beugung und Interferenz (qualitativ)",
  "level": "rs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lb3-wellencharakter"
   }
  ]
 },
 {
  "id": "ph-erg-optik-lichtstrahl-strahlenmodell",
  "title": "Strahlenmodell des Lichtes (Ausbreitung, Reflexion, Brechung)",
  "level": "rs",
  "group": "optik",
  "targets": [
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k10-lb3-strahlenmodell"
   }
  ]
 },
 {
  "id": "ph-erg-optik-finsternisse-mondphasen",
  "title": "Sonnen- und Mondfinsternis, Mondphasen (einfach)",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k6-licht-finsternisse"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k6-licht-finsternisse"
   }
  ]
 },
 {
  "id": "ph-erg-optik-bildkonstruktion-linse-einfach",
  "title": "Sammellinse: Bildkonstruktion (einfach, ohne Rechnung)",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k6-licht-bildkonstruktion"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k6-licht-bildkonstruktion"
   }
  ]
 },
 {
  "id": "ph-erg-optik-fernrohr-mikroskop",
  "title": "Fernrohr und Mikroskop (Aufbau und Funktion)",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k6-licht-fernrohr"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k6-licht-fernrohr"
   }
  ]
 },
 {
  "id": "ph-erg-optik-em-spektrum-einordnen",
  "title": "Elektromagnetisches Spektrum: Strahlungsarten einordnen (qualitativ)",
  "level": "hs",
  "group": "optik",
  "targets": [
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k9-strahlung-em-spektrum"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-strahlung-em-spektrum"
   }
  ]
 },
 {
  "id": "ph-erg-strahl-natuerliche-radioaktivitaet",
  "title": "Natürliche Radioaktivität: Strahlungsarten, Nachweis, Schutz (Einführung)",
  "level": "hs",
  "group": "strahl",
  "targets": [
   {
    "packId": "oberschule-sachsen-hs-physik",
    "topicId": "os-ph-hs-k9-lb3-radioaktivitaet"
   },
   {
    "packId": "oberschule-sachsen-rs-physik",
    "topicId": "os-ph-rs-k9-lb2-radioaktivitaet"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-hs-physik",
    "topicId": "sks-ph-hs-k9-strahlung-radioaktivitaet"
   },
   {
    "packId": "sekundarschule-sachsen-anhalt-rs-physik",
    "topicId": "sks-ph-rs-k10-strahlung-radioaktivitaet"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-elektrisches-feld-feldstaerke-ea",
  "title": "Elektrisches Feld, Feldlinien und Feldstärke (Ergänzung zur kurzen Runde)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-efeld-feldstaerke"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-lichtgeschwindigkeit-messverfahren",
  "title": "Lichtgeschwindigkeit: Messverfahren und Obergrenze (Ergänzung)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-licht-lichtgeschwindigkeit"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-planck-experiment-led-methode",
  "title": "Experiment: Planck’sches Wirkungsquantum mit LED-Methode (gA, Ergänzung zur kurzen Runde)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qga-quantenobjekte-planck-experiment"
   }
  ]
 },
 {
  "id": "ph-erg-ostem-quantenobjekte-wellenfunktion-machzehnder",
  "title": "Wesenszüge der Quantentheorie: Wellenfunktion, Delayed-Choice, Mach-Zehnder (Ergänzung)",
  "level": "ost",
  "group": "ostem",
  "targets": [
   {
    "packId": "gym-sachsen-anhalt-physik",
    "topicId": "st-ph-qea-quantenobjekte-quantentheorie"
   }
  ]
 }
]
```

### B: Mischungen bestehender Themen und kurze Runden mit A-Themen

```json
[
 {
  "packId": "oberschule-sachsen-hs-physik",
  "topicId": "os-ph-hs-k9-lb5-schall",
  "ergId": "ph-erg-schall-hoerbereiche-laerm"
 },
 {
  "packId": "oberschule-sachsen-rs-physik",
  "topicId": "os-ph-rs-k10-lb2-schallwellen",
  "ergId": "ph-erg-schall-schallausbreitung"
 },
 {
  "packId": "oberschule-sachsen-rs-physik",
  "topicId": "os-ph-rs-k10-lb2-schallgeschwindigkeit",
  "ergId": "ph-erg-schall-schallgeschwindigkeit"
 },
 {
  "packId": "oberschule-sachsen-rs-physik",
  "topicId": "os-ph-rs-k9-lb4-wechselwirkungsgesetz",
  "ergId": "ph-erg-mech-wechselwirkung-folgen"
 },
 {
  "packId": "oberschule-sachsen-rs-physik",
  "topicId": "os-ph-rs-k8-lbw2-messprinzipien",
  "ergId": "ph-erg-wahl-kalibrierung-sensoren"
 },
 {
  "packId": "oberschule-sachsen-rs-physik",
  "topicId": "os-ph-rs-k8-lbw2-messprinzipien",
  "ergId": "ph-erg-wahl-kalibrierung-sensoren"
 }
]
```
