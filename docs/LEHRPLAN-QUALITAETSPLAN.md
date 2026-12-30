# Qualitätsplan: Lehrpläne systematisch abarbeiten (Schulstoff & Inhalt)

**Start:** Geschichte, Klasse 5 (Gymnasium Sachsen) — dann Klassenstufen aufsteigend, Fach für Fach.
**Ziel:** Echter Schulstoff je Klasse/Lehrplan, qualitative Verbesserung der Aufgabenbanken,
laufende Prüfung der Vollständigkeit (alle Lernbereiche/Themen des Lehrplans abgedeckt).

## 1) Bestandsaufnahme (Stand 04.11.2026)

| Pack | Fächer | Klassen | Themen | freigegeben | neu/gesperrt |
|---|---|---|---|---|---|
| gym-sachsen-geschichte | Geschichte | K5–K12 (9 Stufen) | 328 | 328 (alle, 30.12.2026) | 0 |
| oberschule-sachsen-hs-geschichte | Geschichte | K5–K9 | 91 | 76 | 15 |
| oberschule-sachsen-rs-geschichte | Geschichte | K5–K10 | 102 | 80 | 22 |
| gym-sachsen-anhalt-geschichte | Geschichte | K5–K12 | 171 | 138 | 33 |
| sekundarschule-sachsen-anhalt-hs-geschichte | Geschichte | K5–K9 | 83 | 63 | 20 |
| sekundarschule-sachsen-anhalt-rs-geschichte | Geschichte | K5–K10 | 95 | 71 | 24 |
| gym-sachsen-biologie | Biologie | K5–K12 (10 Stufen) | 340 | 54 | 0 |
| gym-sachsen-physik | Physik | K6–K12 (9 Stufen) | 399 | 63 | 0 |
| gym-sachsen (Mathe) | Mathematik | K5–K12 (7 Stufen) | 166 | 10 | 0 |
| gym-sachsen-anhalt | Mathematik | K5–K12 | 177 | 0 | 0 |
| oberschule-sachsen-hs | Mathematik | K5–K9 | 204 | 0 | 0 |
| oberschule-sachsen-rs | Mathematik | K5–K10 | 247 | 0 | 0 |
| sekundarschule-sachsen-anhalt-hs | Mathematik | K5–K9 | 134 | 0 | 0 |
| sekundarschule-sachsen-anhalt-rs | Mathematik | K5–K10 | 154 | 0 | 0 |
| **Summe** | | | **2691** | 883 | 114 |

## 2) Reihenfolge (Abarbeitung)

Aufgabe: pro **Fach × Klasse** — alle Themen des offiziellen Lehrplans prüfen und verbessern.

1. **Geschichte Gym Sachsen:** K5 → K6 → K7 → K8 → K9 → K10 → GK 11/12 → LK 11 → LK 12
2. **Biologie Gym Sachsen:** K5 → K6 → K7 → K8 → K9 → K10 → GK 11 → GK 12 → LK 11 → LK 12
3. **Physik Gym Sachsen:** K6 → K7 → K8 → K9 → K10 → GK 11 → GK 12 → LK 11 → LK 12
4. **Mathematik Gym Sachsen:** K5 → K6 → K7 → K8 → K9 → K10 → JGS 11/12
5. **Oberschule Sachsen (Mathe):** RS K5→K10, dann HS K5→K9
6. **Sekundarschule SA (Mathe):** RS K5→K10, dann HS K5→K9
7. **Gymnasium SA (Mathe):** K5 → K12 (Alias auf Gym-Sachsen: Kohärenz prüfen)

## 3) Definition of Done — je „Fach × Klasse“

Pro Thema (Topic) im offiziellen Lehrplan:

1. **Lehrplan-Abdeckung:** Lernbereich, u. Ustd., alle Inhalte/Lehrplanziele der Klasse vertreten
   (Recherche: offiz. Lehrplan Sachsen [KLP] / SA; Abweichungen dokumentieren).
2. **Echtes Fachwissen:** Fakten, Begriffe, Daten zur Klasse passend; `fachwissen` aufgabenspezifisch,
   ≥ 2 Sätze, kein Lehrplan-Meta (siehe `curriculum-aufgaben-qualitaet.mdc`).
3. **Distraktoren aus dem gleichen Lernbereich** (keine fachfremden Lacher wie „QR-Codes“ bei Antike).
4. **Disjunkte Kerne** bei Geschwister-Themen; keine Doppel-Fakten in zwei Banken (0b).
5. **Pool ≥ 10 unique Aufgaben** (Ausnahme: begründet kleiner Pool); Rundenlänge 10 via
   `buildUniqueTaskRound` verifiziert.
6. **Formatmix:** wenig TF, sparsame Lückentexte (nur erschließbar); MC/Zuordnung/Sort/
   Ursache–Wirkung/Quellenquote nutzen.
7. **Grafiken** wo sinnvoll (lizenzfreie Commons-Bilder mit Attribution, Slots korrekt platziert).
8. **Status:** `neu`/`released:false` bleibt, bis der User explizit freigibt (Regel!).
9. **Regression:** `npx vitest run src/curriculum/<fach>Quality…`, `practiceRoundLength`,
   `gapAnswerMatch`; danach Pack-Version bump + Curricula-Export.

## 4) Workflow pro Einheit

```
a) Audit:   Themenliste der Klasse vs. offizieller Lehrplan (Vollständigkeits-Check)
b) Pools:   Rundenlängen messen (Report-Test), dünne/schlechte Banken markieren
c) Fix:     händisch je Thema — Inhalte, Distraktoren, Fachwissen, Formate
d) Test:    vitest (Quality + RoundLength + Gap)
e) Export:  scripts/export-curriculum-pack.ts, Version + CHANGELOG
f) Live-Demo & Freigabe: Interaktive Stichprobenprüfung (Thema für Thema) über Playwright/Browser-Steuerung (Browser-Tools / UI-Vorführung). Du siehst echte Aufgaben, gibst Feedback — erst nach deiner expliziten Freigabe schaltet das Thema auf `released: true`.
g) Weiter:  Zum nächsten Thema / zur nächsten Klasse.
```

## 5) Fortschritt

| # | Einheit | Themen | Status | Anmerkungen |
|---|---|---|---|---|
| 1 | Geschichte K5 (Gym SA) | 22 | **in Arbeit** | 22/22 mit Generator; Pools 6–10; Distraktor-/Trunkatur-Check |
| 2 | Geschichte K6 (Gym SA) | 44 | offen | 36 freigegeben — Sonderbehandlung (nicht brechen) |
| 3 | Geschichte K7 | 27 | offen | |
| 4 | Geschichte K8 | 29 | offen | |
| 5 | Geschichte K9 | 29 | offen | |
| 6 | Geschichte K10 | 28 | offen | |
| 7 | Geschichte GK 11/12 | 50 | offen | |
| 8 | Geschichte LK 11 | 56 | offen | |
| 9 | Geschichte LK 12 | 47 | offen | |
| 10 | Biologie K5 … | | offen | |
| … | | | | |

**Geschichte Gym Sachsen (30.12.2026):** Alle 328 Themen K5–LK12 durch den Nutzer freigegeben (Paket 2.0.0);
155 `__neu`-Banken in die Hauptthemen gemischt, 173 gefüllte Themen. Die Zeilen 1–9 oben zeigen den Stand davor.

**Geschichte weitere Schularten (30.12.2026):** Fünf Pakete (Version 1.0.0) übernehmen die freigegebenen Themen des Gymnasiums Sachsen.
Für Inhalte ohne Gegenstück gibt es 65 Ergänzungsthemen (114 Plätze in den Paketen); sie bleiben gesperrt, bis der Nutzer sie freigibt.
Für den Hauptschulbildungsgang fallen 245 zu schwere Aufgaben weg, in Sachsen-Anhalt Aufgaben mit sächsischem Ortswissen (`geschichteAusschluss.ts`).

## 6) Bekannte Muster aus dem K5-Audit (Transfer-Checkliste)

- **Abgeschnittene Texte** (`explanation`: „v.", „Im 5." …) → suchen & komplettieren.
- **Fachfremde Distraktoren** (Technik/Alltag) → epochengerechte Ablenker.
- **Übersicht-Banken mit Detailstoff** (z. B. Nil/Keilschrift im Überblick) → Kern verschieben,
  Überblick bleibt strukturell.
- **Pools < 10** in den 7 Neu-Themen → bewusst aufdünnen (händisch, keine Generator-Skripte).
