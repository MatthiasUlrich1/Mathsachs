# Gegenprüfung Paket D (`geschichte6NeuDTopics.ts`, Label „K6 D“)

8 Themen × 16 = 128 Aufgaben (Seeds 1–400), alle gelesen; alle Änderungen direkt in der Paketdatei.

## Sachfehler und falsche Lösungslogik

| Thema · Aufgabe | Befund | Änderung | Beleg |
|---|---|---|---|
| polis · sparta-leben | „Agoge mit 18 fertig, mit 20 Soldat“ nicht haltbar | 20: führt eine Gruppe; 30: Vollbürger | https://de.wikipedia.org/wiki/Agoge ; https://en.wikipedia.org/wiki/Agoge ; https://lexundria.com/plut_lyc/17/prr |
| stadt · stufen | „Geselle arbeitet“ vor „Wanderschaft“ keine gesicherte Folge | Wanderschaft als Teil der Gesellenzeit formuliert | https://de.wikipedia.org/wiki/Geselle |
| germanen · tacitus-getraenk | Übersetzung „schlechtem Wein“ steht nicht im Text | „zu etwas Weinähnlichem verdorben“ | https://www.thelatinlibrary.com/tacitus/tac.ger.shtml (23) |
| germanen · gastfreundschaft | zweiter Satz belegte die Frage ebenfalls, zählte als falsch | beide Sätze sind Beleg | ebd. (21) |
| caesar · mord | Falschoption „Vorwurf, den Senat vergrößern zu wollen“ teilweise wahr (Caesar vergrößerte ihn) | ersetzt | https://www.thelatinlibrary.com/suetonius/suet.caesar.html (41, 76) |
| germanen · gastfreundschaft | „nie selbst dort“ als sicher | „vermutlich“ | https://de.wikipedia.org/wiki/Germania_(Tacitus) |
| germanen · handel | „Blondes Haar“ nur „vermutlich“ exportiert, klischeehaft | Eintrag gestrichen | https://de.wikipedia.org/wiki/Germanen |
| kaiserzeit · insula-bild | Datierung „2. Jh.“ auf der Dateiseite nicht belegt | „römische Kaiserzeit“ | https://commons.wikimedia.org/wiki/File:Insula_in_Ostia.jpg |

## Mehrdeutig oder Lösung verraten

- caesar · tacitus: Aussage nannte das Getreide. Neutral formuliert.
- germanen · tacitus-siedlung, buerger · gg2: nur zwei Abschnitte, Antwort trivial. Dritter echter Abschnitt ergänzt (gg2: jetzt zwei Belege, GG Art. 2 Abs. 1).
- vergleich · strafen: „Cato will nicht, dass ein Sklave straft“ keine Ablehnung von Strafe. Ersetzt durch den römischen Lehrer (Quintilian I,3).
- vergleich · quellenvergleich: Frage geschärft („Erholung“ konnte auch zählen).
- Fachwissen verriet die Lösung oder lag zu nah: caesar muenze; kaiserzeit domus-insula; germanen name, handel, deutung; polis ziel-athen, quellenwert, buerger; rom staat; stadt ort; vergleich maedchen.
- germanen · deutung: „Ein Waffenrest aus dem Boden“ ohne Zeit → „römische Gesichtsmaske aus Kalkriese“.
- kaiserzeit: „Familie mit Kindern“ war kein Arbeitsort; „Kähne ziehen“ → Kähne werden gezogen.

## Alberne oder erkennbar falsche Optionen (ersetzt)

caesar statue, mord, muenze; kaiserzeit strassen, geld, annona; germanen wachturm, augustus-klage; polis schale, ziel-athen, quellenwert; rom relief, mutter; stadt ort, dauer; vergleich wer-erzog; buerger gesetze, gewalt, schulpflicht.

## Bilder

Alle sechs angesehen; Dateiseiten über die Commons-API abgerufen: Urheber und Lizenz stimmen mit ATTRIBUTION.md überein.
Punkte versetzt, weil sie das Gefragte verdeckten oder danebenlagen: Augustus (Geste), Insula (Fenster), Duris (Griffel), Relief (Lehrer, Schüler, Schreibzeug), Wachstafel (beide Griffelenden).
Das Insula-Fenster ist sehr klein; der Punkt verdeckt es bei 375 px noch teilweise.

## Am Text selbst geprüft (Rohseiten, kein Zusammenfassungswerkzeug)

Res gestae 34; Tacitus Ann. I,2 und Germ. 16/21/23; Sueton Caes. 76/79/82, Aug. 23/28/30/64; Seneca Brief 47,1; Juvenal 3,197–201; Quintilian I,3; Platon Protagoras 325–326 (englische Fassung); Plutarch Lyk. 16/17 und Cato 20 (englische Fassung); SächsSchulG §§ 27/28; SächsVerf Art. 101; GG Art. 2/6; BGB § 1631.

## Offen

- Dresdner Schulordnung 1413: nur https://de.wikipedia.org/wiki/Kreuzschule (englische Seite nennt nur 1300).
- Platon und Plutarch nur gegen englische Übersetzungen, nicht gegen den griechischen Text.
- Widget/Karte: `mitteleuropa` zeigt außer Sachsen fast keine Orientierung; „kalkriese“ ist mit eingeblendeten Namen sehr leicht.
- Fremde Datei: `geschichteImageAssets` scheitert an `geschichte6NeuFTopics.ts` (Kartentext „Bischof Adalbero beschreibt drei Gruppen“ über 36 Zeichen).

## Prüfläufe

`geschichteNeuQuality -t "K6 D"` grün; `tsc` ohne Fehler in Paket D (zwei bestehende in `src/__audit__/coll.test.ts`); 375 px: Bild-, Karten-, Schema-, Zeitstrahl- und Quellenaufgaben teils angesehen, je Art zwei gelöst (Schema gibt es nur einmal).
