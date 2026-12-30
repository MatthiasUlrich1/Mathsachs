# Gegenprüfung Paket OS P9 (LK 11, LB2, Teil 1)

Datei: `src/curriculum/geschichteOsLk11Lb2aNeuTopics.ts`, geprüft am 30.12.2026. Gelesen: alle 151 Aufgaben. Stand danach: 147.
Beleg-URLs: GHDI = https://germanhistorydocs.org/de

## Schwer: Fakten und Quellentreue

| Thema | Aufgabe | Befund | Änderung | Beleg |
|---|---|---|---|---|
| england | williams | Zitat („in vielen Industriezweigen England gleichkommt“) steht nicht bei Williams | Echte Stelle übersetzt | https://archive.org/stream/cu31924031247830/cu31924031247830_djvu.txt |
| alltag | goehre-wohnen, goehre-anstand | Satz „Es ist schwer … noch Familienwohnungen zu nennen“ nicht im Auszug auffindbar | Segment ersetzt; goehre-anstand durch Aufgabe zur Fabrikordnung ersetzt | GHDI, Arbeiterwohnungen in Chemnitz und Berlin (1890) |
| quellen | iserlohn-akten | Sinnentstellend gekürzt („bedeutend gelitten.“), Satzanfänge fehlten | Wortlaut mit […] und eingeklammertem Bezug | GHDI, Verschmutzung … Iserlohn 1839–1852 |
| strukturen, england, gesellschaft, global, folgen, wirtschaft, quellen | williams-deutschland, ure-system, bergleute-text, riehl-wertung, erb, taylor, buelau | Auszüge nicht in Originalreihenfolge | Umgestellt | jeweilige Quelle |
| vorindustriell | friedrich | „Kabinettsorder“; Fragmente | „Denkschrift“, ganze Sinneinheiten | GHDI |
| gesellschaft | chemnitz-wachstum | 1910 als 280 Tausend | 290 Tausend (Kurve statt Säulen) | GHDI, Große Städte 1875–1910 |
| global | vernetzung | „Dampfschiffe und der Suezkanal“ als eine Option | getrennt und geglättet | |
| england | crafts-rate | erfundener Vergleichswert, 0,4 % unbelegt | Urteilsaufgabe ohne Zahl | |

## Mittel: Aufgabenqualität

| Thema | Aufgabe | Befund | Änderung |
|---|---|---|---|
| alle | choicePick, multiSelect, Zusatzbegriffe in Zuordnungen | Falschoptionen absurd oder an Signalwörtern erkennbar | durch denkbare Irrtümer und zu weite Schlüsse ersetzt |
| gesellschaft, ideen | klasse-begriff, vorwort-sein, marx-urteil, werturteil, erb, friedrich | Erklärung verweist auf Position | inhaltlich benannt |
| strukturen | list-zoll; wirtschaft siemens; ure-absicht | Lösung stand in der Frage | Leseauftrag anspruchsvoller |
| global, ideen | Manifest (5×) | Wiederholung, auch zu Klasse 8 | manifest-welt und manifest-proletariat bleiben |
| ideen | Marx 1859 (4×) | Wiederholung | vorwort-sein und ursache-kette bleiben; dazu Vergleich mit Max Weber |
| england | Ure (3×) | Wiederholung | ure-standpunkt → Prüfung von Allens These |
| folgen | Essener Bergleute (4×) | Wiederholung; Lohnzahlen in der Quelle widersprüchlich | Text und Vertrag bleiben |
| alltag | Göhre (3×) | Wiederholung | goehre-wohnen und goehre-methode bleiben |
| global, quellen | Williams-, Erb-, Iserlohn-Aufgaben | dritte/vierte Nutzung | ersetzt oder gestrichen |
| mehrere | invented budget, Index 100/500, Bergleute 18/21, reine Dreierfolgen, triviale Schemata | unter LK-Niveau | Urteil, Reichweite, Kontroverse; Rest höchstens drei einfache je Thema |
| mehrere | Fachwissen/Frage | Jahr oder Werk, Vorstellung der Person fehlten | ergänzt (Erb, Radkau, Engel, Gerschenkron, Allen, Crafts/Harley, Rostow, Fourastié, Iserlohn) |

## Nachtrag (nach Durchsicht)

| Thema | Aufgabe | Befund | Änderung | Beleg |
|---|---|---|---|---|
| strukturen | list-zoll | Auszug zeigte nur die Zölle der vorgerückten Nationen, Lösung las sie als Schutz gegen deren Vorsprung | Folgesatz ergänzt; Zuordnung „Vorsprung sichern“ / „Aufholen“ | GHDI, List 1841, Einleitung |

## Bild

`ge-os9-watt-maschine.jpg`: Commons-Seite und ATTRIBUTION.md stimmen überein (Nicolás Pérez, CC BY-SA 3.0); Bildinhalt passt zu den drei Punkten.
Quellenkopf nannte 1832 als Jahr des Fotos; 1832 ist das Baujahr der Maschine, geändert auf 2004. Rechts oben ein spanisches Ausstellungsschild („La rueda“), nicht lösungsrelevant genug für eine Änderung.

## Tests

- `vitest geschichteNeuQuality -t "OS P9"`: 4/4 grün.
- `vitest geschichteImageAssets`: 68/69. Der Fehler liegt in `geschichteOsLk12Lb1cNeuTopics.ts` (Kategorie „Zusage“ über die Hälfte), nicht in diesem Paket.
- `tsc --noEmit` (tsconfig.json): nur zwei Meldungen in `src/__audit__/coll.test.ts`, keine in diesem Paket.
- Browserprüfung 375 px: 109 geänderte Aufgaben gelöst, 0 falsch, 0 Layoutbefunde, 0 Seitenfehler. Danach nur noch Jahreszahlen in wenigen Fragetexten ergänzt (nicht erneut im Browser).

## Offen

- Engels an Bloch: deutscher Originalwortlaut nicht abgerufen (nur die Wendung „in letzter Instanz“).
- Neu verfasste Aufgaben (Urteils- und Zuordnungsaufgaben) hat noch keine zweite Person gelesen.
