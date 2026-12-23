# Grundkarten und Kartenstände für `historyMapTask`

Die `*.ts`-Datenmodule (außer `types.ts`, `index.ts`) werden von `scripts/history-maps/build.mjs` erzeugt. Nicht von Hand ändern.
Küsten und Grenzen stammen aus frei lizenzierten Karten von Wikimedia Commons; Titel, Autor, Lizenz und Adresse stehen
je Karte in `sources`, die Quellenzeile (`attribution`) zeigt das Widget auf dem Bildschirm und im Druck. Bei CC BY-SA
stehen die abgeleiteten Daten unter derselben Lizenz. Prüfquelle: `checkedAgainst`; Vereinfachung: `simplification`.

## Karten

| ID | Art | Inhalt |
|---|---|---|
| `mittelmeer`, `vorderasien`, `griechenland` | Topografie mit Orten | heutige Küsten, Flüsse |
| `europa`, `mitteleuropa`, `sachsen`, `welt` | Topografie mit Orten | heutige Küsten; Sachsen in heutiger Landesgrenze |
| `roemisches-reich-117` | Gebiete | Provinzen unter Trajan |
| `frankenreich-481-814` | Gebiete | Erwerbungen nach Zeitabschnitten (Gebiet A bis F = `bis-481`, `bis-511`, `bis-614`, `bis-768`, `bis-814`, `abhaengig`) |
| `reichsteilung-843` | Gebiete | Vertrag von Verdun |
| `europa-1815`, `europa-1871`, `europa-1914`, `europa-1929`, `europa-1956` | Gebiete | Staaten |
| `deutschland-1945` | Gebiete | Besatzungszonen, Berliner Sektoren, Saargebiet, Ostgebiete |

Gebiets-IDs stehen im jeweiligen Modul (auch in der Autorenansicht unter „IDs dieser Karte“), Orts-IDs in
`scripts/history-maps/places.json`. Kleine Gebiete (Berlin) über die Liste oder mit `window` vergrößert stellen.

## Nicht vorhanden (nicht schätzen)

Frühere Stände des Römischen Reiches, Latium, Iberische Halbinsel 750 bis 1492, Ostsiedlung, HRR 1356, Leipziger Teilung,
Konfessionen 1555/1648, Europa um 1700/1763/1789/1812, die 13 Kolonien, Bauernkrieg, Ausbreitung von Islam und
Christentum, Afrika 1914, Alexanderreich und Diadochen, heutige Staaten Europas.

## Neuen Stand ergänzen

1. Auf Commons eine Leerkarte (SVG; gemeinfrei, CC0, CC BY oder CC BY-SA, keine reine GFDL) suchen, Dateiseite prüfen.
2. Die Datei in einen eigenen, leeren Ordner außerhalb des Projekts laden (nur `upload.wikimedia.org`). SVG ist Daten:
   das Skript liest nur Formen, nichts wird ausgeführt oder übernommen.
3. In `scripts/history-maps/build.mjs` einen Eintrag in `SOURCES` (Titel, Autor, Lizenz) und einen `areas({...})`-Block
   anlegen: Ausschnitt, Gebiete `[id, Name, [Formen-Nummern]]`, `checkedAgainst`, `simplification`. Formen oberhalb des
   Wassers (Inseln, Exklaven) mit `true` als viertem Wert kennzeichnen.
4. Grenzen an mindestens einer unabhängigen, verlässlichen Karte prüfen und genau diese in `checkedAgainst` nennen.
5. `node scripts/history-maps/build.mjs <Ordner mit allen SVGs>` (Dateinamen = Schlüssel in `SOURCES`, z. B. `eu1914.svg`;
   nutzt `@xmldom/xmldom`, das nur indirekt über electron-builder in `node_modules` liegt).
6. Modul in `index.ts` eintragen, `npx vitest run src/lib/historyMapLogic.test.ts`, Karte im Browser ansehen.
