# Physik: Neu-Themen zusammenführen, freigeben, auf weitere Lehrpläne übertragen

> Vorbild: Mathe-Plan `2026-11-16-aufgabenpool-master.md` (mergeNeu, 1:n-Mapping, Guard-Tests).
> Modelle: Umsetzung Sonnet, Shipping Haiku, Planung/Review Controller (Opus). Subagents mit explizitem `model`.

**Ziel:**
1. Alle Physik-`__neu`-Kopien (K6: 36, K7: 27) in ihre Haupt-Themen mischen → ein größerer Pool je Thema, keine Neu-Themen mehr.
2. Danach **alle** Physik-Themen von Gymnasium Sachsen (K6 bis JGS 12 GK/LK) freigeben (`released: true`, kein `neu`).
3. Gymnasium Sachsen Physik wird Master. Daraus neue Physik-Packs (nur Zuordnung, keine eigenen Inhalte):
   - Oberschule Sachsen · Physik · Hauptschulbildungsgang (Kl. 6–9) und Realschulbildungsgang (Kl. 6–10)
   - Gymnasium Sachsen-Anhalt · Physik (Kl. 6–10, Einführungsphase, Qualifikationsphase)
   - Sekundarschule Sachsen-Anhalt · Physik · Hauptschulabschluss und Realschulabschluss
   Lehrplan-Themen ohne passendes Master-Thema bleiben **leere Platzhalter** (Outline, „noch keine Übungsaufgaben“).
4. Lücken als Folgeplan `docs/superpowers/plans/2026-12-03-physik-lehrplan-luecken.md`.

**Stand (2.11.0):**

| Klasse | Themen | freigegeben | `__neu`-Kopien | handgeschrieben | Neu-Bank | Fabrik-Fallback |
|---|---|---|---|---|---|---|
| K6 | 85 | 36 | 36 | 34 | 49 | 2 |
| K7 | 57 | 27 | 27 | 26 | 30 | 1 |
| K8 | 35 | – | – | 7 | 28 | – |
| K9 | 32 | – | – | 9 | 23 | – |
| K10 | 47 | – | – | 8 | 39 | – |
| JGS 11 GK / 12 GK | 42 / 37 | – | – | 10 / 9 | 32 / 28 | – |
| JGS 11 LK / 12 LK | 77 / 50 | – | – | 16 / 10 | 61 / 40 | – |

Physik ist kein gebündeltes Laufzeitmodul: `hydratePackGrades` holt Generatoren per Themen-ID (`resolvePhysikGenerate`). Alte `__neu`-IDs werden in App, Challenge, Klausur-Code, Fehlerberichten und Lernstand schon generisch über `legacyNeuIdToParent` / `findTopicWithLegacy` auf den Parent abgebildet (Mathe-Merge).

## Harte Regeln

- Bestehende Generatoren und Aufgabentexte werden nicht umgeschrieben; Zusammenführen nur zentral (wie `mergeNeuIntoParents`).
- Freigabe ist vom Nutzer ausdrücklich verlangt (03.12.2026). `physikReleasedGuard` wird bewusst auf den neuen Stand gehoben (neuer Snapshot, im Commit begründet), danach schützt er wieder alles.
- Ziel-Packs bekommen keine eigenen Aufgaben. Ein Master-Thema höchstens einmal je Pack (Ausnahme nur mit `allowRepeat` + Lehrplan-Beleg).
- Hauptschul-Profile: nur Master-Themen bis `maxDifficulty: 2`, sonst Begründung.
- Keine Fach-/Klassen-/Lernbereichsmischung über das hinaus, was der Ziel-Lehrplan in dieser Klasse verlangt (z. B. darf ein OS-K8-Thema aus Gym-K7 schöpfen, wenn der OS-Lehrplan es in K8 hat).
- Lehrplanquellen nur offiziell (Schulportal Sachsen Lehrplandatenbank, LISA Sachsen-Anhalt). Quelle + Abschnitt in der Mapping-Tabelle.
- `src/curriculum/uniqueRound.ts` (fremde Änderung) nicht anfassen. Commit nur auf Zuruf, kein Push.

---

### P1 Zusammenführen K6/K7 (Sonnet)

**Dateien:** `physikGymTopicsSek1.ts` (keine `neuSibling` mehr), `physikGenerators.ts` (Parent-Generator = `blendGenerators([Parent, Neu-Bank])`), Tests.

- [ ] Für jede ID `X__neu` mit Generator: `X` erzeugt gemischt aus Parent-Generator und Neu-Bank. Gewicht nach Poolgröße (gemessen mit `buildUniqueTaskRound`), damit kein Teil unter 20 % fällt.
- [ ] Outline enthält keine `__neu`-Themen mehr; alte IDs laufen über `legacyNeuIdToParent`.
- [ ] Dubletten alt ↔ neu (gleicher normalisierter Fragestamm oder gleiche Lösung + Zahlen): Neu-Variante bekommt denselben `dedupeKey` oder wird entfernt. Bericht je Thema.
- [ ] Tests: kein `__neu` in K6/K7; je Thema über 30 Seeds Rundenlänge 10, keine doppelte `contentId`, alt und neu je ≥ 20 %.
- [ ] Die 3 Fabrik-Fallback-Themen (K6: 2, K7: 1) werden gelistet; sie bleiben spielbar, landen aber im Folgeplan (handgeschriebene Bank fehlt).

### P2 Freigabe aller Physik-Themen Gym Sachsen (Sonnet)

- [ ] `NEU_FILL_IDS`/Oberstufen-Wrapper: kein `neu: true`/`released: false` mehr; alle Themen `released: true`.
- [ ] `isPhysikNeuManaged`-Pfad in `topicFromPack`: gefüllte Themen spielbar und freigegeben; leere bleiben `outlineOnly`.
- [ ] `physikReleasedGuard`: Snapshot bewusst auf alle Klassen K6–JGS 12 erweitern.
- [ ] `physikNeuQuality` bleibt als Qualitätstest (umbenennen nicht nötig).

### P3 Lehrplan-Recherche + Mapping-Tabellen (3 Agents parallel, nur lesend, Sonnet)

Je Agent eine Datei `docs/lehrplan-mapping/<pack>-physik.md`:
- **P3a** Oberschule Sachsen Physik (Lehrplan Oberschule Physik, Schulportal Lehrplandatenbank; HS Kl. 6–9, RS Kl. 6–10).
- **P3b** Gymnasium Sachsen-Anhalt Physik (Fachlehrplan Gymnasium Physik, LISA).
- **P3c** Sekundarschule Sachsen-Anhalt Physik (Fachlehrplan Sekundarschule Physik, LISA; HSA/RSA).

Inhalt je Tabelle: Klasse → Lernbereich/Kompetenzschwerpunkt (mit Zeitrichtwert) → Pack-Thema (ID-Vorschlag, Titel) → Master-Quelle(n) aus Gym Sachsen Physik (qualifiziert `physik-klasse-N:ID`) → `maxDifficulty` (HS) → Lehrplan-Quelle (Abschnitt/Seite). Dazu: Pack-Themen **ohne** Master (→ Platzhalter) und Master-Themen, die im Ziel-Lehrplan nicht vorkommen.

### P4 Pack-Infrastruktur Physik (Sonnet)

**Dateien:** `pack.ts` (5 neue Pack-IDs), `physikPackMapping.ts` (neu: `PHYSIK_TOPIC_MAPPINGS`, Resolver über `resolvePhysikGenerate` + `blendGenerators`), `hydrate.ts` (Physik-Mapping vor `resolveOsGenerate`), `install.ts`, `registry.ts`, `CurriculumSetup.tsx` (Fallback-Katalog), `legal/taskRequest.ts`, `scripts/export-curriculum-pack.ts`.
- [ ] Guard-Tests wie `packMappingGuard.test.ts`: Quelle existiert, kein Master doppelt je Pack, HS ohne difficulty-3-Quelle ohne Begründung, spielbare Themen Rundenlänge 10 bzw. dokumentierte Poolgröße, Platzhalter sind `outlineOnly`.

### P5 Packs umsetzen (nacheinander, Sonnet)

- [ ] P5a `osPhysikPacks.ts` (HS + RS), P5b `gymSachsenAnhaltPhysikPack.ts`, P5c `sekundarschuleSachsenAnhaltPhysikPack.ts` nach den Tabellen aus P3. Fehlende Themen als Platzhalter.

### P6 Abschluss (Haiku für Shipping)

- [ ] Volle Testsuite (+ HEAD-uniqueRound-Check), Export aller Packs + Manifest, Physik-Pack 3.0.0, neue Packs 1.0.0, CHANGELOG.
- [ ] Folgeplan `2026-12-03-physik-lehrplan-luecken.md`: je Pack die leeren Platzhalter (Klasse, LB, Thema, Lehrplan-Quelle), Fabrik-Fallback-Themen, offene Niveau-Punkte aus P6-LK.
- [ ] Browsercheck lokal (Schüler-Profil: Physik-Themen sichtbar; neue Packs installierbar, Platzhalter leer).
- [ ] Commit erst auf Zuruf.

## Review-Schwerpunkte
1. Alte Klausur-Codes/Challenges mit `__neu`-IDs oder Seeds geänderter Themen: kein Absturz (Seeds der 63 K6/K7-Themen ergeben andere Aufgaben → Hinweis „Aufgaben könnten abweichen“, akzeptiert wie bei Mathe).
2. Wiederholungen innerhalb einer Runde nach dem Mischen.
3. HS-Profile: keine Oberstufen-/Gym-K10-Inhalte, die der Lehrplan nicht vorsieht.
4. Freigabe macht auch K8–LK für Schüler sichtbar: offene Qualitätspunkte (Niveau-Grenzfälle LK, unbelegte Richtwerte) stehen im Folgeplan.
