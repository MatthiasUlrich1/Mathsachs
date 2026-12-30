# Altprüfung Geschichte Oberstufe (GK/LK 11/12) vor Freigabe

Geprüft: `geschichteOberstufe.ts` (19 Banken, 228 Einträge) und die 16 Oberstufen-Banken in `geschichteDenseUpper.ts` (192 Einträge). `geschichteDense.ts` enthält keine Oberstufen-Banken. IDs und Aufgabenzahl unverändert. Die Themen mit neuem Titel haben eigene `__neu`-Banken; die alten Banken passen zu ihren Titeln, kein Ersatz nötig.

| Aufgabe | Fehler | Korrektur | Quelle |
|---|---|---|---|
| ge:lk12:institutionen `regional` | NATO als Beispiel für Regionalorganisation nach Kap. VIII UN-Charta; die NATO stützt sich auf Art. 51 | OSZE statt NATO | OSZE, Erklärung Helsinki 1992 (resources.osce.org/mc/58336); NATO-Handbuch zu Art. 51 |
| ge:lk11:partizipation-wege `inklusion` | Lücke ergab „Rechte wurden oft erkämpft erkämpft“ | Lückensatz neu | Sprachprüfung |
| ge:lk11:partizipation-wege `gegenwart` | „Demokratie braucht gegenwärtige ___“ sinnlos | Lückensatz neu | Sprachprüfung |
| ge:os:nation `erinnerung` | Lückensatz ohne Verb | „… geprägt“ ergänzt | Sprachprüfung |
| ge:os:geschichtskultur `museum` | „öffentlich und deuten“ ungrammatisch | Lückensatz neu | Sprachprüfung |
| ge:os:voelkerrecht `bedeutung` | Lücke „Gewalt, Verantwortung und Recht“ beliebig | Lückensatz neu | Sprachprüfung |
| ge:os:nation `selbstbestimmung` | „Seit dem 19. und 20. Jahrhundert“ | „Im 19. und 20. Jahrhundert“ | Sprachprüfung |
| ge:gk:brd-demokratie `wandel` | „Strafbarkeit homosexueller Handlungen“ zu pauschal (§ 175 betraf Männer) | präzisiert | § 175 StGB, Reformen 1969/1994 |
| ge:gk:ns-herrschaft `praxis` | „Eine Verfassung … durch Sondergesetze“ unklar | Weimarer Reichsverfassung, Reichstagsbrandverordnung, Ermächtigungsgesetz | RGBl. 1933 I, 83 und 141 |
| ge:os:terror `definition` | Definition ohne Hinweis, dass sie umstritten ist | Hinweis im Fachwissen | UN-Debatte um eine umfassende Terrorismuskonvention |
| alle 128 Dense-Fragen | Stichwortfragen („Politik und Wirtschaft?“, „Fallbezug?“) ohne eindeutigen Sinn | vollständige Fragen | Sprachprüfung |
| alle 48 Dense-Zuordnungspaare | Fachwissen nur Stichwort („Reformantwort“, „1962“) | ganzer Satz | Fachprüfung |
| alle 16 Dense-Wahr/Falsch | jede Aussage war „wahr“ (Lösung erratbar), teils Meta-Sätze („Sachsen bietet Regionalbezug“, „Anspruch und Machtinteressen spannungsreich“) | neu formuliert, 8 wahr, 8 falsch | Fachprüfung |
| mehrere Dense-Erklärungen | Lehrernotizen und Fragmente („Gegenwartsbezug bewusst setzen“, „Kritik nötig“) | inhaltliche Sätze | Sprachprüfung |
| einzelne Dense-Lücken (`lange`, `arbeit`, `arbeiter`, Alltagskultur) | unbestimmt oder zirkulär | Lückensätze geschärft | Sprachprüfung |
| Quellenlinks (Rezeption, Abschreckung, Kriegsursachen) | Seiten liefern 404 | vorhandene Wikipedia-Seiten | HTTP-Prüfung 30.12.2026 |
| Quellenlinks Erinnerungskultur WK1/WK2 | Abschnittsanker und Titel „Erinnerungskultur des …“ so nicht belegt | Link auf den Hauptartikel | Wikipedia-Abschnittsliste |

## Unsicher / offen

- Die Jahreszahlen und Namen wurden überwiegend aus Fachkenntnis geprüft; im Netz gegengeprüft wurden nur die OSZE-/NATO-Frage und die Erreichbarkeit der Links.
- Als Quelle steht je Bank nur ein Wikipedia-Artikel. Für die Freigabe wären bpb oder LeMO belastbarer.
- ge:gk:weimar-versagen `komplex` („Die Verfassung versprach mehr, als gesichert war“) ist eine Deutung; vertretbar, weil die Falschantworten sachlich klar falsch sind.
- Die Banken in `geschichteOberstufe.ts` sind sachlich sauber, aber allgemein gehalten: viele „Warum ist X wichtig?“-Fragen, falsche Antworten oft leicht auszuschließen. Für Oberstufenniveau schwach, hier nicht neu geschrieben.
- Kein echtes wörtliches Quellenzitat in den geprüften Banken; Renan und Beutelsbacher Konsens werden sinngemäß wiedergegeben.

## Nacharbeit

| Aufgabe | Fehler | Korrektur | Quelle |
|---|---|---|---|
| Zuordnungen aller 35 Banken | nur 3 Paare, daher fachfremder Ablenker „Ein Fest im Dorf …“ | je ein Paar `p4` ergänzt | Fachprüfung |
| 16 Dense-Banken, Paare p1–p3 | Bedeutungen als Fragmente, Fachwissen nur ein Satz | eindeutige Bedeutungen, zwei Sätze | Fachprüfung |
| ge:gk:ns-herrschaft `analyse`, `institutionen`, `erbe` | Lückensätze sinnlos bzw. unbestimmt | neu formuliert | Sprachprüfung |
| ge:lk12:erinnerung `verantwortung` | Frage „Wer …?“, Antwort nannte kein Wer | Antworten passend zur Frage | Fachprüfung |
| ge:lk12:kriegsursachen `ideologie` | „Feindbilder … eskalieren“ unverständlich | Antwort neu | Sprachprüfung |
| ge:lk11:ind-global `arbeit` | Fachwissen über Auswanderung passte nicht zur Frage nach dem Fabriksystem | Fachwissen neu | Fachprüfung |
| einzelne Dense-Fragen und -Antworten (Ordnungsvergleich, Abschreckung, Identität, Denkmäler, Erinnerungswandel, Frieden, Inklusion, soziale Konflikte, politische Folgen, Westbindung, DDR, 1989) | Frage und Antwort passten sprachlich oder sachlich nur ungefähr | angeglichen | Fachprüfung |

Die neuen `p4`-Angaben (u. a. Art. 67 GG, ADAV 1863, Römisches Statut 2002, Frauenwahlrecht in Großbritannien 1918/1928, Meinecke zur Kulturnation) sind aus Fachkenntnis geprüft, nicht im Netz gegengeprüft.
