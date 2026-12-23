# Gegenprüfung Paket P3 (K8 LB4 und Wahlbereiche, `src/curriculum/geschichte8KriegNeuTopics.ts`)

Stand 23.12.2026. 9 Themen, 135 Aufgaben ausgegeben (Seeds 1–400) und gelesen. Befunde sind in der Paketdatei behoben.
W = https://de.wikipedia.org/wiki

## A. Schwer (falsch, mehrdeutig, verfälscht, Spoiler, Urheberrecht)

| Thema / Aufgabe | Befund | Änderung | Beleg |
|---|---|---|---|
| Ursachen / Fischer | wörtliche Zitate aus geschütztem Werk | Zuordnung Fischer/Clark mit sinngemäßen Aussagen | W/Fischer-Kontroverse , W/Kriegsschuldfrage |
| Ursachen / Clark | wörtliches Zitat aus geschütztem Werk | Frage zum Bild der „Schlafwandler“, Position in eigenen Worten | W/Christopher_Clark |
| Imperialismus / befehl | mehrdeutig: auch Abschnitt 1 („mit oder ohne Gewehr“) belegte die alte Frage; Zusatzbefehl fehlte | Frage auf Frauen und Kinder eingegrenzt; Erklärung nennt den Zusatzbefehl | https://germanhistorydocs.org/de/das-wilhelminische-kaiserreich-und-der-erste-weltkrieg-1890-1918/ghdi:document-5478 |
| Imperialismus / heute | Stand der Gespräche zu abgeschlossen dargestellt | 2021 anerkannt, Erklärung nur paraphiert und umstritten; neue Optionen | https://www.bundesregierung.de/breg-de/aktuelles/gedenken-herero-und-nama-2350348 |
| Überblick / Karte Kriegsparteien | „die vier genannten“ Staaten waren nirgends genannt | Frage neu | – |
| Bündnisse / urteil | „keinen weiteren Krieg“ falsch (Kolonialkriege der 1880er Jahre) | „keinen Krieg in Europa“ | – |
| Verlauf / Wilson | Fachwissen verriet Polen; Ablenker Serbien ebenfalls vertretbar | Fachwissen neutral, Finnland statt Serbien | W/14-Punkte-Programm |
| Kriegstechnik / total | „Gewerkschaften streiken“ sachlich falsch | „Arbeiter streiken …“ | W/Gesetz_über_den_vaterländischen_Hilfsdienst |
| Kriegstechnik / Zeitstrahl | „uneingeschränkter U-Boot-Krieg“ 1917 ohne „wieder“ (erstmals 1915) | Karte „U-Boot-Krieg wieder uneingeschränkt“ | W/Uneingeschränkter_U-Boot-Krieg |
| Medien / Erler-Plakat | Punkte verfehlten Gesicht und Schriftzug | neu gesetzt, bei 375 px gelöst | Bildansicht |
| Bündnisse / Lotsen-Karikatur | Punkte 1 und 2 verdeckten Wilhelm II. und das Gesicht Bismarcks | neu gesetzt | Bildansicht |
| Alltag / Foto Schlange | Punkte Schild und Kind lagen daneben | neu gesetzt | Bildansicht |
| mehrere (attentäter, blankoscheck-wort, gegner, stimmen) | Fachwissen oder Quellensätze verrieten Antworten | umformuliert | – |
| alltag / schlange, ATTRIBUTION.md | Bundesarchiv-Nachweis nicht im geforderten Wortlaut | „Bundesarchiv, Bild 183-N0703-343 / CC-BY-SA 3.0“ | Commons-Dateiseite |

## B. Mittel (Formulierung, Ablenker, Bedienung)

- Alberne oder durchschaubare Ablenker ersetzt: multi-alltag, burgfrieden-quelle, absurde Zuordnung bei Imperialismus, verträge, geheim, vermittler, debatte-urteil, risiko, zabern, uboot, luft, urteil (Technik), quellen, hilfsdienst, zensur-post, verlust.
- Zuordnungen eindeutig gemacht: herero-lage (viertes Paar), zensur-folge, ursache-folge (erstes Paar), debatte („Berlin drängte Wien zu raschem Handeln“).
- Zitate mit „[…]“ (Bethmann, Kissinger, Wilson). Bethmann-Quellenangabe auf Edition, Nr. 15.
- Kitchener: Punkte Kopf und Aufruftext nachgesetzt. Rhodes: Drahtpunkt nachgesetzt.
- Gaskarte: München durch Straßburg ersetzt. Gas-Eingabe akzeptiert auch Giftgas, Giftwaffen, Gaswaffen, Kampfgase, chemische Kampfstoffe. Ende des Krieges akzeptiert „11.November“.
- Fachwissen/Erklärungen: Stimmung 1914 (der Filter entfernte „gewertet“ aus „ausgewertet“), begriff, Kongokonferenz (USA und Osmanisches Reich), ruecktritt, Köpenick („vorbestraft“), Wortaufgabe Medien.
- Zeitstrahlkarte Medien: „Kitchener-Werbebild erscheint“.

## C. Bestätigte Angaben (an gelesenen Seiten)

Trotha-Proklamation 2.10.1904 im Wortlaut; Opferzahlen als Schätzung; Auswärtiges Amt 2015, Anerkennung 2021; Bethmann-Telegramm 6.7.1914; Julikrise-Daten; Bülow „Platz an der Sonne“; Kissinger Diktat; Kongokonferenz 15.11.1884–26.2.1885; Friedensresolution; Wilson Punkt 13; „An die Kulturwelt!“; Brotrationierung 25.1.1915; Hilfsdienst 17–60; U-Boot-Krieg 1915/1917; Gas bei Ypern 22.4.1915; Tanks 15.9.1916; Verdun 21.2.–19.12.1916; Londoner Vertrag 26.4.1915; Bild- und Filmamt 30.1.1917; Leete-Titelblatt 5.9.1914; Positionen zur Kriegsschuld (Fischer, Clark, Kritik); Artikel 231. Bildlizenzen aller fünf Bilder auf den Commons-Dateiseiten (passen zu ATTRIBUTION.md).

Zu „Ich kenne keine Parteien mehr, ich kenne nur Deutsche“: überliefert auch als „nur noch Deutsche“ (DHM LeMO, Bundestag). Die Aufgabe folgt der Fassung nach den Reichstagsprotokollen (W Wikiquote).

## D. Prüfläufe und offen

- `geschichteNeuQuality -t "K8 P3"`: 4 bestanden.
- `geschichteImageAssets`: nach den ersten Korrekturen 46/46. Im Schlusslauf 45/46: ein Test bricht in `geschichte9WeimarNeuTopics.ts` ab (barChartTask: yMax/step = 25, erlaubt 2..20). Fremdes Paket, nicht geändert.
- `tsc -b`: keine Fehler in der Paketdatei. Fremd: `geschichte9WeimarNeuTopics.ts` (WAHLTABELLE unbenutzt), `src/__audit__/coll.test.ts`.
- Browser 375 px (temporäre Vorschau, wieder gelöscht): Bild-, Karten-, Zeitstrahl- und Quellenaufgaben angesehen, je Art mindestens zwei durch Antippen gelöst. Schemaaufgaben gibt es in diesem Paket nicht. Bei Zeitstrahl und Bildzuordnung waren einzelne Schritte bzw. „Prüfen“ per Skript ausgelöst.
- Gemeinsamer Helfer (nicht geändert): `bioFw` in `biologieHelpers.ts` streicht Teilwörter wie „gewertet“ auch mitten im Wort.
- Die zunächst nicht eigens nachgeprüften Angaben sind in Abschnitt E belegt.

## E. Nachprüfung (23.12.2026)

Alle Angaben bestätigt, an den Aufgaben war nichts zu ändern.

| Angabe | Beleg |
|---|---|
| Sedan: Napoleon III. begab sich am 2.9.1870 in Gefangenschaft, die Armee kapitulierte; Sedantag um den 2. September | W/Napoleon_III. , W/Sedantag |
| Dreikaiserabkommen 22.10.1873; Zweibund 7.10.1879; Dreibund 20.5.1882; Rückversicherungsvertrag 18.6.1887; Allianz Frankreich–Russland 4.1.1894; Entente cordiale 8.4.1904; Vertrag von Sankt Petersburg 1907 | W/Dreikaiserabkommen , W/Zweibund , W/Dreibund , W/Rückversicherungsvertrag , W/Französisch-Russische_Allianz , W/Entente_cordiale , W/Triple_Entente |
| Annexion Bosniens 1908; Balkankriege 1912 und 1913 | W/Bosnische_Annexionskrise , W/Balkankriege |
| Suttner: „Die Waffen nieder!“ 1889, Friedensnobelpreis 1905 | W/Bertha_von_Suttner |
| Köpenick 16.10.1906: Voigt, Schuhmacher, vorbestraft, Uniform aus bei Händlern erworbenen Teilen | W/Hauptmann_von_Köpenick |
| Tirpitz seit 1897 Staatssekretär des Reichsmarineamts; Flottengesetze 1898 und 1900 (Verdoppelung der Schlachtflotte) | W/Alfred_von_Tirpitz , W/Flottengesetze |
| Brest-Litowsk 3.3.1918, Gebietsverzichte Sowjetrusslands | W/Friedensvertrag_von_Brest-Litowsk |
| Frühjahrsoffensive ab 21.3.1918 | W/Deutsche_Frühjahrsoffensive_1918 |
| Kriegseintritte: Großbritannien 4.8.1914, Italien 23.5.1915, Bulgarien 14.10.1915, Rumänien 27.8.1916, USA 6.4.1917 | W/Erster_Weltkrieg |
| Kriegspresseamt in Berlin, Jahr 1915 | W/Kriegspresseamt (Weiterleitung auf Abteilung III b) |

Zum Monat: „Oktober 1915“ stammt aus 1914-1918-online. Die Seite war nicht erreichbar, gelesen wurde nur eine Suchzusammenfassung. Die Aufgaben nennen deshalb nur das Jahr 1915.
