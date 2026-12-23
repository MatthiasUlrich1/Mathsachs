# Geschichte-Katalog Oberstufe (G0c): GK 11/12, LK 11, LK 12

Stand 22.12.2026. Gymnasium Sachsen Geschichte (lplanid 65, Fassung 2019), Plan `docs/superpowers/plans/2026-12-22-geschichte-aufgabenpool.md`. Reine Analyse, kein Code geändert. Themenliste: `src/curriculum/geschichteGymTopics.ts`. IDs bleiben unverändert.

## A. LK-Schablonentitel: alt → neu (81 Themen)

Ergebnis: Der Lehrplan reicht für 81 verschiedene Themen, **ohne Streichung**, aber knapp: Jedes Thema bekommt genau einen Lehrplaninhalt, einige eng verwandte Inhalte sind gebündelt (Abschnitt A5). Die alte ID sagt danach oft nichts mehr über den Inhalt (z. B. `…-geschlecht` für RAF). Sie ist nur intern; `keywords` in `geschichteGymTopics.ts` müssen mit dem Titel ersetzt werden. Reihenfolge je Lernbereich chronologisch. Alter Titel = Vorsilbe des Lernbereichs + „: …“.

### A1. LK 11 LB1 – Politische Ordnungsvorstellungen und Partizipation (28; Vorsilbe „Politische Ordnung/Partizipation“)

| Nr | ID (`ge-lk11-lb1-…`) | alt | neu | Lehrplanstelle (LK 11 LB1) |
|---|---|---|---|---|
| 1 | `theorie` | Theorien und Begriffe | Französische Revolution 1789–1791: Menschenrechte und konstitutionelle Monarchie | Aufklärungsideen in den Phasen der Französischen Revolution |
| 2 | `fallstudie-1` | Fallstudie I | Republik und Terreur 1792–1799 | dito: Gewaltherrschaft, bürgerliche Republik, Ziele der Handlungsträger |
| 3 | `ideen` | Ideen und Ideologien | Liberalismus, Nationalismus, Konservatismus 1815–1848 | liberale, nationale, konservative Ideen ab Beginn 19. Jh. |
| 4 | `akteure` | Akteure und Interessen | Revolution 1848/49: Bürgertum, Volk und Fürsten | politische Kräfte 1848/49, doppelte Frontstellung |
| 5 | `recht` | Recht und Verfassung | Die Paulskirchenverfassung von 1849 | Verfassungsentwurf der Paulskirche |
| 6 | `vergleich` | Historischer Vergleich | Verfassungskonflikt und Reichseinigung 1862–1871: „Einheit vor Freiheit“ | Liberale und Konservative, Indemnität, Historiengemälde |
| 7 | `strukturen` | Strukturen und Prozesse | Die Reichsverfassung von 1871 | Verfassung 1871 |
| 8 | `religion` | Religion und Weltbilder | Bismarcks Innenpolitik: Kulturkampf und Sozialistengesetz | liberale Ära, konservative Wende |
| 9 | `kultur` | Kultur und Symbolik | Nation und Militarismus im Kaiserreich | integrative Kraft von Nation und Militarismus, Vereine |
| 10 | `zaesur` | Zäsuren und Periodisierung | Novemberrevolution 1918/19: Räte oder Parlament? | Entstehung der Republik, Rätemodell, Eliten |
| 11 | `urteil` | Historisches Urteilen | Die Weimarer Reichsverfassung: demokratisch und obrigkeitsstaatlich | Weimarer Reichsverfassung |
| 12 | `regional` | Regionalgeschichte | 1923: Hitlerputsch und Reichsexekution gegen Sachsen | Justiz und Reichswehr, Umgang mit linken Alternativen |
| 13 | `methoden` | Methoden historischen Arbeitens | Endphase von Weimar und Erklärungen des Scheiterns | Endphase, Forschungsansätze |
| 14 | `quellen` | Quellenarbeit | 1933/34: Gleichschaltung und Herrschaftsstruktur des NS-Staats | Machtergreifung, Führerstaat, Polykratie, „Doppelstaat“ |
| 15 | `medien` | Medien und Öffentlichkeit | NS-Propaganda und Selbstdarstellung | Akzeptanz: Plakate, Filme, Lieder, Tondokumente |
| 16 | `wirtschaft` | Wirtschaft und Gesellschaft | Warum Zustimmung? NS-Sozial-, Wirtschafts- und Revisionspolitik | Akzeptanz: Ideologie, Wirtschaft/Soziales, Versailles |
| 17 | `gewalt` | Gewalt und Konflikt | NS-Terror: Gestapo, Lager, Volksgerichtshof, „Euthanasie“ | Ausschaltung von Gegnern, Pirna-Sonnenstein |
| 18 | `migration` | Migration und Mobilität | Entrechtung der Juden und Holocaust | Phasen der Entrechtung, Shoa, Rechtfertigungsversuche |
| 19 | `widerstand` | Widerstand und Anpassung | Verweigerung und Widerstand im NS-Staat | Merkmale, Motive, Formen, Ziele |
| 20 | `bildung` | Bildung und Sozialisation | Das Grundgesetz 1948/49: Entstehung und Legitimation | BRD: Entstehungsprozess, Grundgesetz, Wahlen |
| 21 | `alltag` | Alltag und Erfahrung | Opposition in der Ära Adenauer und Wiederbewaffnung | Integrations-/Reformfähigkeit |
| 22 | `erinnerung` | Erinnerung und Deutung | „Spiegel“-Affäre, APO und 1968 | Umgang mit Kritikern |
| 23 | `geschlecht` | Geschlecht und Teilhabe | Demokratie unter Druck: RAF, Rechtsradikalismus, neue Kräfte („Die Grünen“) | Radikalismus, Krisenmanagement, Grüne |
| 24 | `macht` | Macht und Herrschaft | DDR-Gründung 1948/49: Legitimation und Herrschaftsanspruch der SED | DDR: Gründungsprozess, Parteien, Wahlen, Verfassung |
| 25 | `technik` | Technik und Umwelt | SED-Herrschaft und Ministerium für Staatssicherheit | Herrschaftsstrukturen, Rolle des MfS |
| 26 | `fallstudie-2` | Fallstudie II | 17. Juni 1953, Mauerbau und die Haltung der Bevölkerung | frühe DDR, Selbstdarstellung vs. Bevölkerung, Verfolgung |
| 27 | `kontinuitaet` | Kontinuität und Wandel | Systemkrise, Opposition und Friedliche Revolution | Systemkrise, Bewegungen, Kirchen, bis März 1990 |
| 28 | `international` | Internationale Bezüge | Diktaturen vergleichen: NS, Stalinismus, DDR | Vergleichbarkeit, Totalitarismusdebatte |

### A2. LK 11 LB2 – Industriegesellschaft (16; Vorsilbe „Industrialisierung international“)

| Nr | ID (`ge-lk11-lb2-…`) | alt | neu | Lehrplanstelle (LK 11 LB2) |
|---|---|---|---|---|
| 1 | `fallstudie-1` | Fallstudie I | Pionierland England: Faktoren, Leitsektoren, Träger | Entwicklung der Industrialisierung in England |
| 2 | `strukturen` | Strukturen und Prozesse | Deutschlands später Start: Reformen, Zollverein, Pionierland Sachsen | späterer Beginn, auslösende Faktoren |
| 3 | `wirtschaft` | Wirtschaft und Gesellschaft | Vom Take-off zum Fließband: Deutschland bis in die 1920er Jahre | Leitsektoren, Phasen, Massenproduktion |
| 4 | `quellen` | Quellenarbeit | Bevölkerung, Verkehr, Umwelt, Zeitgefühl | Veränderungen der Lebenswelt, „Angst vor der Moderne“ |
| 5 | `alltag` | Alltag und Erfahrung | Arbeiterschaft: Arbeit, Wohnen, Familie | Entstehen der Arbeiterschaft, Lebensverhältnisse |
| 6 | `ideen` | Ideen und Ideologien | Karl Marx: Analyse, Klassenkampf, Gesellschaftsentwurf | Theorie von Karl Marx |
| 7 | `religion` | Religion und Weltbilder | Soziale Frage: Antworten von Kirchen und Unternehmern | Lösungsansätze: Kirchen, Unternehmer |
| 8 | `recht` | Recht und Verfassung | Soziale Frage: der Staat (Sozialgesetze bis in die 1920er) | Lösungsansätze: Staat |
| 9 | `akteure` | Akteure und Interessen | Arbeiterbewegung: Parteien und Gewerkschaften | Arbeiterbewegung, Revisionismus, USPD/KPD |
| 10 | `vergleich` | Historischer Vergleich | USA: Pionierzeit und 1920er – Land der „unbegrenzten Möglichkeiten“? | USA |
| 11 | `fallstudie-2` | Fallstudie II | UdSSR: Industrialisierung unter staatlicher Lenkung | UdSSR 1920er/30er |
| 12 | `theorie` | Theorien und Begriffe | Weltwirtschaftskrise: Deflationspolitik und New Deal | Weltwirtschaftskrise, Bewältigung |
| 13 | `erinnerung` | Erinnerung und Deutung | Wirtschaftswunder und Soziale Marktwirtschaft | BRD: Wirtschaftswunder, Selbstverständnis |
| 14 | `gewalt` | Gewalt und Konflikt | Die 1970er: Ölkrise und Strukturwandel | BRD: Krisen der 1970er |
| 15 | `medien` | Medien und Öffentlichkeit | DDR: Wirtschafts- und Sozialpolitik zwischen Plan und Wirklichkeit | DDR bis um 1960 und ab 1971 |
| 16 | `geschlecht` | Geschlecht und Teilhabe | Postindustrielle Gesellschaft und digitale Revolution | Auswirkungen, aktuelles Beispiel |

### A3. LK 12 LB1 – Herausforderung „Frieden“ (23; Vorsilbe „Herausforderung Frieden“)

| Nr | ID (`ge-lk12-lb1-…`) | alt | neu | Lehrplanstelle (LK 12 LB1) |
|---|---|---|---|---|
| 1 | `ideen` | Ideen und Ideologien | 1792: Revolution gegen monarchisches Prinzip | Revolutionskrieg 1792 |
| 2 | `macht` | Macht und Herrschaft | Napoleon und Preußen 1806/07 | Vierter Koalitionskrieg, Tilsit, Posen |
| 3 | `zaesur` | Zäsuren und Periodisierung | Preußische Reformen und Befreiungskriege | Befreiungskriege, Russlandfeldzug, Modernisierung |
| 4 | `strukturen` | Strukturen und Prozesse | Wiener Kongress: Friedensordnung durch Ausgleich | Europäische Friedensordnung, Deutscher Bund, Pentarchie |
| 5 | `akteure` | Akteure und Interessen | Bismarcks Bündnisse und die Berliner Konferenz | Konferenzdiplomatie unter Bismarck |
| 6 | `fallstudie-1` | Fallstudie I | Wege in den Ersten Weltkrieg: Imperialismus und Nationalismus | Erster Weltkrieg als Folge |
| 7 | `methoden` | Methoden historischen Arbeitens | Julikrise 1914 und die Kriegsschuldkontroverse | fachwissenschaftliche Kontroversen |
| 8 | `gewalt` | Gewalt und Konflikt | Totaler Krieg: Kriegführung und Waffentechnik | Charakter der Weltkriege |
| 9 | `medien` | Medien und Öffentlichkeit | Krieg um die Köpfe: Propaganda in beiden Weltkriegen | Beeinflussung der öffentlichen Meinung |
| 10 | `alltag` | Alltag und Erfahrung | Heimatfront: Hunger, Bombenkrieg, Dresden, Vertreibung | Rückwirkung auf die Zivilbevölkerung |
| 11 | `recht` | Recht und Verfassung | Die Pariser Friedensordnung 1919/20: Machtfrieden | Pariser Vorortverträge |
| 12 | `fallstudie-2` | Fallstudie II | Wege in den Zweiten Weltkrieg | expansive Außenpolitik und Ideologie |
| 13 | `urteil` | Historisches Urteilen | Appeasement: Nachgeben gegenüber dem Aggressor? | Appeasementpolitik |
| 14 | `regional` | Regionalgeschichte | Vernichtungskrieg und Besatzung in Polen und der Sowjetunion | ideologischer Eroberungs- und Vernichtungskrieg |
| 15 | `vergleich` | Historischer Vergleich | Potsdam 1945: Nachkriegsordnung in der Konfrontation | Potsdamer Konferenz |
| 16 | `theorie` | Theorien und Begriffe | Kubakrise und „Gleichgewicht des Schreckens“ | Konfliktmanagement, Abschreckung |
| 17 | `international` | Internationale Bezüge | Westintegration und deutsch-französische Aussöhnung | Adenauer; Aussöhnung mit Frankreich |
| 18 | `wirtschaft` | Wirtschaft und Gesellschaft | Europäische Integration: von der EGKS zur EU | Schritte der europäischen Integration |
| 19 | `quellen` | Quellenarbeit | Neue Ostpolitik: Ostverträge und innerdeutsche Verträge | Neue Ostpolitik, Berlin-Abkommen |
| 20 | `erinnerung` | Erinnerung und Deutung | KSZE und die Schlussakte von Helsinki | KSZE |
| 21 | `religion` | Religion und Weltbilder | Friedensbewegungen: „Schwerter zu Pflugscharen“ und Nachrüstungsprotest | Basisbewegungen BRD/DDR |
| 22 | `kontinuitaet` | Kontinuität und Wandel | Zwei-plus-Vier: Ende der Nachkriegsordnung | Zwei-plus-Vier-Vertrag |
| 23 | `geschlecht` | Geschlecht und Teilhabe | Konflikte heute: Staaten, NGOs, Privatleute | Anwenden auf ein aktuelles Beispiel |

### A4. LK 12 LB2 – Geschichtskultur und Identität (14; Vorsilbe „Geschichtskultur/Identität“)

| Nr | ID (`ge-lk12-lb2-…`) | alt | neu | Lehrplanstelle (LK 12 LB2) |
|---|---|---|---|---|
| 1 | `fallstudie-1` | Fallstudie I | Feindbilder: Deutsche und Polen von Grunwald bis 1945 | Identität durch Abgrenzung |
| 2 | `ideen` | Ideen und Ideologien | Kulturnation wird Staatsnation: Mythen im Kaiserreich | Arminius, Barbarossa, Friedrich II., Bismarck |
| 3 | `fallstudie-2` | Fallstudie II | Die Dolchstoßlegende | Mythen in Weimar und NS |
| 4 | `geschlecht` | Geschlecht und Teilhabe | Preußenkult im Film | Mythen und Instrumentalisierung |
| 5 | `recht` | Recht und Verfassung | Die Nürnberger Prozesse | Umgang mit NS-Belastungen |
| 6 | `strukturen` | Strukturen und Prozesse | Entnazifizierung: individuell und strukturell | Besatzungsmächte |
| 7 | `theorie` | Theorien und Begriffe | Antifaschismus als Staatsdoktrin der DDR | DDR |
| 8 | `gewalt` | Gewalt und Konflikt | Bundesrepublik: der Umgang mit NS-Verbrechen | Fallbeispiel NS-Verbrechen |
| 9 | `akteure` | Akteure und Interessen | Wie vom Krieg erzählen? Deutungen in der Bundesrepublik | Wertung und Aufarbeitung des Krieges |
| 10 | `quellen` | Quellenarbeit | Das Erbe von 1848 und „Erbe und Tradition“ in der DDR | Erinnerungskultur nach 1949 |
| 11 | `alltag` | Alltag und Erfahrung | DDR-Identitäten: verordnet und eigen | Identifikationsprobleme |
| 12 | `vergleich` | Historischer Vergleich | Entfeindung und Versöhnung: die Oder-Neiße-Grenze | Infragestellen tradierter Sichtweisen |
| 13 | `religion` | Religion und Weltbilder | Europa als Erinnerungsgemeinschaft? | europäische Identitätsproblematik |
| 14 | `wirtschaft` | Wirtschaft und Gesellschaft | Geschichte in digitalen Medien | Darstellung in digitalen Medien |

### A5. Bündelungen, dünne Stellen, Sonderfälle

- **Gebündelt:** Jakobiner + Direktorium (A1.2); Verfassungskonflikt + Reichseinigung (A1.6); Gleichschaltung + Herrschaftsstruktur (A1.14); 17. Juni + Mauer + Haltung der Bevölkerung (A1.26); DDR-Wirtschaft bis 1960 und ab 1971 (A2.15); Westintegration + Aussöhnung (A3.17); Erbe 1848 West + Traditionspflege Ost (A4.10).
- **Dünne Lehrplanstellen** (nur eine Zeile, Inhalt ist fachliche Ausarbeitung): A3.20 KSZE, A3.23 Konflikte heute, A4.4 Preußenkult, A4.13 Europa, A4.14 digitale Medien, A2.16 digitale Revolution. Falls 13 gute Aufgaben nicht gelingen, der Reihe nach zusammenlegen: A3.20 → A3.19; A4.4 → A4.3; A4.14 → Überblick `ge-lk12-lb2-geschichtskultur`; A2.16 → `ge-lk11-lb2-folgen`. Die freie ID entfällt dann.
- **A3.23 und A2.16** veralten: keine Tagesereignisse als Lösung, nur Analysekategorien und datierte Beispiele.
- **Wahlbereich „Politische Partizipation in den USA“ (LK 11)** fehlt: neu als `ge-lk11-lbw-usa` anlegen (neue ID, `neu: true`, `released: false`).
- **Ohne Lehrplanbezug:** `ge-lk11-lbw-projekt-partizipation`, `ge-lk11-lbw-debatte` (Unterrichtsmethoden, keine Inhalte) → streichen empfohlen. `ge-gk-lbw-regional-os`, `-biografie`, `-medienprojekt` ebenso (kein GK-Wahlbereich; Sachsen steckt in GK LB1).
- **GK-Themen ohne Deckung im GK-Lehrplan** (stehen nur im LK): `ge-gk-lb1-aufklaerung-staat`, `-revolutionen`, `-quellen-aufklaerung`, `-geschlecht-recht`, `ge-gk-lb3-sowjet-system`, `ge-gk-lb4-abrüstung`. Vorschläge zur Umwidmung in Abschnitt C.

## B. Regeln, Kürzel, Register

**Prüfstand:** Jahreszahlen, Quellenangaben und Forscherpositionen stammen aus Fachkenntnis und sind noch **nicht** gegen eine zweite Quelle geprüft. Das geschieht je Content-Paket vor dem Schreiben der Aufgaben. Lehrplaninhalte sind aus der Lehrplandatei gelesen.

### B1. Abgrenzung GK und LK (gilt für jedes Thema)

| | GK | LK |
|---|---|---|
| Ziel | Sachverhalt erklären, begründetes Sachurteil | Theorien und Kontroversen prüfen, Sach- und Werturteil mit offengelegtem Maßstab |
| Quellen | eine Quelle je Aufgabe, Leitfrage vorgegeben | zwei Quellen oder Quelle gegen Darstellung vergleichen, Standortgebundenheit |
| Forschung | Streit benennen | Positionen mit Vertretern zuordnen und an Belegen prüfen |
| Daten | ablesen, beschreiben | deuten, Aussagegrenzen bestimmen |
| Schlüssel | `ge:gk:…` | `ge:lk:…` |

Keine Aufgabe wortgleich in GK und LK. GK-Aufgaben dürfen nicht aus K9/K10 kopiert werden. Überblicksthemen prüfen nur Zusammenhänge über die Einzelthemen hinweg (Zeitstrahl, Zuordnung), keine Detailfragen der Einzelthemen.

### B2. Interaktionskürzel

Vorhanden: CP choicePick, MS multiSelect, CM clozeMulti (höchstens 2), MT matchTerms/pairMatch, CL classifySlots, SC sortChronology, CE causeEffect, SQ sourceQuote, ID idKey, IL imageLabelSlots, CD curveDraw, BC barChart, PC pieChart, NL numberLine, FC flashcardFlip.
Neu (Plan Abschnitt 3): **TL** timelineTask, **HM** historyMapTask, **SA** sourceAnalysisTask, **CT** constitutionTask.
Bau-Vorgabe: je Thema ≥ 13 verschiedene Aufgaben (Ziel 16), CP + MS + FC zusammen ≤ 35 %. CP/FC stehen deshalb nicht in den Themenzeilen; sie füllen höchstens den Rest.

### B3. Quellenregister (Q)

Echte, datierte Dokumente. Wortlaut und Fundstelle vor jedem Zitat an einer Edition prüfen (z. B. 100(0) Schlüsseldokumente, documentArchiv.de, verfassungen.de, LeMO, Avalon Project); Übersetzungen selbst anfertigen. Der Katalog enthält bewusst keine Zitattexte.

| Nr | Quelle | Nr | Quelle |
|---|---|---|---|
| Q1 | Locke, Two Treatises of Government, 1689 | Q2 | Montesquieu, De l’esprit des lois, 1748, XI,6 |
| Q3 | Rousseau, Du contrat social, 1762 | Q4 | Erklärung der Menschen- und Bürgerrechte, 26.8.1789 |
| Q5 | Französische Verfassungen 1791 und 1793 | Q6 | Gesetz über die Verdächtigen, 17.9.1793 |
| Q7 | Robespierre, Rede über die Grundsätze der politischen Moral, 5.2.1794 | Q8 | O. de Gouges, Erklärung der Rechte der Frau, 1791 |
| Q9 | Karlsbader Beschlüsse, 1819 | Q10 | Reden auf dem Hambacher Fest, 1832 |
| Q11 | Paulskirchenverfassung, 28.3.1849 | Q12 | Friedrich Wilhelm IV. an Bunsen, Dezember 1848 |
| Q13 | Bismarck, Budgetkommission, 30.9.1862 | Q14 | Indemnitätsgesetz, 1866 |
| Q15 | Reichsverfassung, 16.4.1871 | Q16 | Maigesetze 1873; Sozialistengesetz 21.10.1878 |
| Q17 | Kaiserliche Botschaft, 17.11.1881 | Q18 | Ausrufungen der Republik 9.11.1918 (Scheidemann, Liebknecht; Überlieferung prüfen) |
| Q19 | Weimarer Reichsverfassung, 11.8.1919 | Q20 | Hindenburg vor dem Untersuchungsausschuss, 18.11.1919 |
| Q21 | Reichstagsbrandverordnung 28.2.1933; Ermächtigungsgesetz 24.3.1933 | Q22 | O. Wels, Reichstagsrede, 23.3.1933 |
| Q23 | E. Fraenkel, The Dual State, 1941 | Q24 | Deutschland-Berichte der Sopade, 1934–1940 |
| Q25 | Nürnberger Gesetze, 15.9.1935 | Q26 | Protokoll der Wannsee-Konferenz, 20.1.1942 |
| Q27 | Flugblätter der Weißen Rose, 1942/43 | Q28 | Verhörprotokoll Georg Elser, 1939 |
| Q29 | Grundgesetz, 23.5.1949 | Q30 | DDR-Verfassungen 1949, 1968, 1974 |
| Q31 | Adenauer, Regierungserklärung, 20.9.1949 | Q32 | Stalin-Note, 10.3.1952 |
| Q33 | Der Spiegel, „Bedingt abwehrbereit“, 8.10.1962 (nur kurz zitieren) | Q34 | Notstandsgesetze, 1968 |
| Q35 | MfS-Richtlinie 1/76, Januar 1976 | Q36 | Forderungen der Streikenden, Juni 1953 (Bundesarchiv) |
| Q37 | Ulbricht, Pressekonferenz, 15.6.1961 | Q38 | Gründungsaufruf Neues Forum, September 1989 |
| Q39 | Brandt, Regierungserklärung, 28.10.1969 | Q40 | A. Smith, Wealth of Nations, 1776, I,1 |
| Q41 | F. List, Das nationale System der politischen Ökonomie, 1841 | Q42 | F. Engels, Lage der arbeitenden Klasse in England, 1845 |
| Q43 | Marx/Engels, Manifest der Kommunistischen Partei, 1848 | Q44 | J. H. Wichern, Rede Wittenberger Kirchentag, 1848 |
| Q45 | W. E. v. Ketteler, Die Arbeiterfrage und das Christenthum, 1864 | Q46 | Leo XIII., Rerum novarum, 1891 |
| Q47 | A. Krupp, „Ein Wort an die Angehörigen meiner gewerblichen Anlagen“, 1877 | Q48 | F. Lassalle, Offenes Antwortschreiben, 1863 |
| Q49 | E. Bernstein, Die Voraussetzungen des Sozialismus, 1899 | Q50 | Erfurter Programm, 1891 |
| Q51 | F. W. Taylor, Principles of Scientific Management, 1911 | Q52 | H. Ford, My Life and Work, 1922 |
| Q53 | Stalin, Rede an Wirtschaftsfunktionäre, 4.2.1931 | Q54 | F. D. Roosevelt, Antrittsrede, 4.3.1933 |
| Q55 | Notverordnungen der Regierung Brüning, 1930–1932 | Q56 | Düsseldorfer Leitsätze, 1949 |
| Q57 | L. Erhard, Wohlstand für Alle, 1957 | Q58 | VIII. Parteitag der SED, 1971, Beschlüsse |
| Q59 | F. J. Turner, The Significance of the Frontier, 1893 | Q60 | Dekret zur Levée en masse, 23.8.1793 |
| Q61 | Aufruf „An mein Volk“, 17.3.1813 | Q62 | Friede von Tilsit, Juli 1807 |
| Q63 | Wiener Kongressakte 9.6.1815; Heilige Allianz 1815 | Q64 | Kissinger Diktat, 15.6.1877 |
| Q65 | Kongoakte, 1885 | Q66 | Szögyény, Telegramm aus Berlin, 5.7.1914 („Blankoscheck“) |
| Q67 | Wilson, Vierzehn Punkte, 8.1.1918 | Q68 | Versailler Vertrag, 1919 (Art. 231) |
| Q69 | Hoßbach-Niederschrift, 1937 (Überlieferung problematisieren) | Q70 | Münchener Abkommen 1938; Chamberlain, 30.9.1938 |
| Q71 | Potsdamer Abkommen, 2.8.1945 | Q72 | Zwei-plus-Vier-Vertrag, 12.9.1990 |
| Q73 | UN-Charta, 1945 (Art. 2, 39, 42, 51) | Q74 | Kennedy, Fernsehansprache, 22.10.1962 |
| Q75 | Schuman-Erklärung, 9.5.1950 | Q76 | Élysée-Vertrag, 22.1.1963 |
| Q77 | Römische Verträge 1957; Vertrag von Maastricht 1992 | Q78 | Moskauer und Warschauer Vertrag 1970; Grundlagenvertrag 1972 |
| Q79 | KSZE-Schlussakte, 1.8.1975 | Q80 | Krefelder Appell, 1980 |
| Q81 | Kant, Zum ewigen Frieden, 1795 | Q82 | E. Renan, Qu’est-ce qu’une nation?, 1882 |
| Q83 | Fichte, Reden an die deutsche Nation, 1807/08 | Q84 | Tacitus, Annalen II,88 |
| Q85 | Brief der polnischen an die deutschen Bischöfe, 18.11.1965 | Q86 | Görlitzer Abkommen 1950; Grenzvertrag 14.11.1990 |
| Q87 | R. H. Jackson, Eröffnungsrede Nürnberg, 21.11.1945 | Q88 | K. Jaspers, Die Schuldfrage, 1946 |
| Q89 | R. v. Weizsäcker, Rede 8.5.1985 (nur kurz zitieren) | Q90 | Th. W. Adorno, Was bedeutet: Aufarbeitung der Vergangenheit, 1959 |
| Q91 | E. Nolte, FAZ 6.6.1986; J. Habermas, Die Zeit 11.7.1986 | Q92 | 13.–15. und 19. Amendment der US-Verfassung |
| Q93 | Plessy v. Ferguson 1896; Brown v. Board of Education 1954 | Q94 | Civil Rights Act 1964; Voting Rights Act 1965 |
| Q95 | Dawes Act 1887; Indian Citizenship Act 1924 | Q96 | M. L. King, Rede 28.8.1963 (urheberrechtlich geschützt, nur kurz) |
| Q97 | M. Juchacz, Rede in der Nationalversammlung, 19.2.1919 | Q98 | Gleichberechtigungsgesetz 1957 |
| Q99 | Preußisches Judenedikt 1812; Gleichberechtigungsgesetz 3.7.1869 | Q100 | H. v. Treitschke, Unsere Aussichten, 1879 (antisemitisch, nur eingeordnet) |
| Q101 | Genfer Konvention 1864; Haager Landkriegsordnung 1907; Genfer Konventionen 1949 | Q102 | Römisches Statut, 1998 |
| Q103 | UN-Resolution 1514 (XV), 1960 | Q104 | Nehru, „Tryst with Destiny“, 14.8.1947; Lumumba, Rede 30.6.1960 |
| Q105 | UN-Sicherheitsratsresolution 1373, 2001 | Q106 | The 9/11 Commission Report, 2004 |
| Q107 | Halbwachs; J. Assmann; P. Nora (siehe E2) | | |

### B4. Statistikregister (S)

Hier stehen nur Datensätze, keine Zahlen: Jeder Wert wird erst im Content-Paket gezogen und gegen eine zweite Quelle geprüft.

| Nr | Datensatz | Quelle |
|---|---|---|
| S1 | Bevölkerung, Städtewachstum, Erwerbssektoren 1800–1925 | Fischer/Krengel/Wietog, Sozialgeschichtliches Arbeitsbuch I–II; Statistisches Jahrbuch für das Deutsche Reich |
| S2 | Kohle, Roheisen, Stahl, Eisenbahnnetz im Ländervergleich | B. R. Mitchell, International Historical Statistics |
| S3 | BIP je Einwohner im Vergleich | Maddison Project Database |
| S4 | Reichstagswahlen 1871–1933 | Statistisches Jahrbuch; Falter u. a., Wahlen und Abstimmungen in der Weimarer Republik, 1986 |
| S5 | Arbeitslosigkeit, Preise, Produktion 1919–1939 | Petzina/Abelshauser/Faust, Sozialgeschichtliches Arbeitsbuch III; Spoerer/Streb, Neue deutsche Wirtschaftsgeschichte, 2013 |
| S6 | USA: Produktion, Autos, Arbeitslosigkeit | Historical Statistics of the United States |
| S7 | UdSSR: Planziele und Ergebnisse | R. W. Davies u. a., The Economic Transformation of the Soviet Union, 1994 |
| S8 | BRD: Wachstum, Arbeitslosigkeit, Sektoren | Destatis, lange Reihen; bpb, Zahlen und Fakten |
| S9 | DDR: Versorgung, Ausstattung, Flucht/Übersiedlung | Statistisches Jahrbuch der DDR (Propagandacharakter prüfen); bpb; Bundesarchiv |
| S10 | MfS: hauptamtliche und inoffizielle Mitarbeiter | Stasi-Unterlagen-Archiv; J. Gieseke, Die Stasi |
| S11 | Wahlen zum Bundestag, Parteimitglieder | Bundeswahlleiterin |
| S12 | Rüstungsausgaben, Atomsprengköpfe | SIPRI; Bulletin of the Atomic Scientists, Nuclear Notebook |
| S13 | UN-Friedensmissionen, Mitgliederzahl | un.org, Peacekeeping Data |

Keine Rechen- oder Schätzaufgaben mit Opferzahlen.

## C. Grundkurs 11/12 (50 Themen)

Spalten: Kern = Inhaltskern; Abgr. = Abgrenzung; „✎“ = 5–7 Interaktionen; Belege = Q/S aus B3/B4; I = Bild/Karte aus Abschnitt F (E = eigene Grafik/Karte). ★ = hat schon Ist-Aufgaben (werden ergänzt).

### C1. LB1 Moderne Gesellschaft in Wirtschaft und Politik (26 Ustd.)

| ID `ge-gk-lb1-…` · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `moderne-gesellschaft` ★ Überblick | Zusammenhang Industrialisierung – Ordnungsvorstellungen 1800–1920er | nur Verknüpfungen | TL, MT Begriffe, CE, CL Wirtschaft/Politik/Gesellschaft, SC, BC | S1, S2 | Modernisierung als Fortschritt? | E |
| `wirtschaft-wandel` Wirtschaftlicher Wandel um 1800 | vorindustrielle Struktur, Agrarreformen, Gewerbefreiheit, Zollverein, England als Vorreiter | Ausgangslage, endet ca. 1850 | TL, HM Zollverein, CE, CL alt/neu, IL Verlagssystem, SA | Q40, Q41, S1 | Preußische Reformen: Bauernbefreiung oder Landverlust | I22, E |
| `wirtschaft` ★ Wirtschaftlicher Wandel und soziale Frage | zwei Phasen, Leitsektoren, Massenproduktion, Sachsen; Entstehen der sozialen Frage | ab Take-off; Lösungen in `sozialstruktur` | CD Roheisen, BC, TL, CE, HM Sachsen, SA, MT Leitsektoren | Q42, S1, S2 | Lebensstandarddebatte (Hobsbawm – Hartwell) | I8 |
| `sozialstruktur` Sozialstruktur im Umbau → Vorschlag: „Soziale Frage und Lösungsansätze“ | Lebens- und Arbeitswelt; Staat, Kirchen, Unternehmer; Arbeiterbewegung, Parteien, Gewerkschaften, USPD/KPD | ohne Marx-Theorievergleich (LK) | CL Akteur/Maßnahme, TL, SA, CE, PC Erwerbssektoren, MT | Q17, Q44–Q47, Q50, S1 | Sozialgesetze: Fürsorge oder Herrschaftsmittel | E |
| `politik-partizipation` ★ Partizipation und Verfassung | liberale, nationale, konservative Ideen; Vormärz und 1848/49 | Ideen und Revolution bis 1849 | CL Idee zuordnen, TL, SQ, SA Lied/Flugblatt, CE, HM Zentren 1848 | Q9–Q12 | 1848 gescheitert – mit Nachwirkung? | I4, I6 |
| `buergertum` Bürgertum und Öffentlichkeit → Vorschlag: „Nation, Militarismus, Festkultur“ | integrative Kraft von Nation und Militär; Denkmäler, Feiertage, Vereine | Kaiserreich-Kultur, nicht Verfassung | SA, IL Denkmal, CL, TL Feiertage, CE, ID | Q83 | Wie militarisiert war das Kaiserreich? (Wehler – Ziemann) | I11, I1 |
| `verfassungsstaat` Verfassungsstaatliche Ordnung | Reichsgründung „von oben“, Verfassung 1871, Kulturkampf, Sozialistengesetz | ab 1862 | CT 1871, TL, SA, CE, PC Bundesratsstimmen, CL obrigkeitlich/demokratisch, HM 1871 | Q13–Q16, S4 | Sonderweg (Wehler – Blackbourn/Eley) | I1, I10 |
| `aufklaerung-staat`, `revolutionen`, `quellen-aufklaerung`, `geschlecht-recht` | **kein GK-Lehrplanbezug** (Aufklärung/Atlantische Revolutionen stehen im LK bzw. in Kl. 7) | – | – | – | – | – |

Die vier letzten: Vorschlag zur Umwidmung in Abschnitt C6.

### C2. LB2 Demokratie und Diktatur, erste Hälfte 20. Jh. (26 Ustd.)

| ID `ge-gk-lb2-…` · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `demokratie-diktatur-1` ★ Überblick | Weimar → NS: Linien und Brüche | nur Verknüpfungen | TL, CL Demokratie/Diktatur, CE, CT Vergleich 1919/1933, MT, SC | Q19, Q21 | Kontinuität 1918–1933 | E |
| `demokratie-modelle` Demokratiemodelle im Vergleich | Rätemodell vs. parlamentarische Demokratie 1918/19; Novemberrevolution bis Verfassung | 1918/19 | CT Räte/Parlament, TL, CL, SA, CE, MT | Q18, Q19 | verpasste Chancen 1918/19? | E |
| `weimar-krisen` Krisen der Weimarer Demokratie | Verfassungsschwächen, antidemokratische Gesinnung, 1923, Weltwirtschaftskrise | Belastungen, nicht Endphase | CT Art. 48, CD Arbeitslosigkeit, TL, CE, SA, CL | Q19, Q20, S5 | Dolchstoßlegende als Belastung | I12 |
| `parteien-weimar` Parteien, Wählerschaft, antidemokratische Gesinnung | Parteien, Milieus, „Republik ohne Republikaner“ | Wahlen/Milieus | BC Wahlen, PC, MT Partei/Milieu, SA Plakatbeschreibung, CL, CD | S4 | wer wählte NSDAP? (Falter) | E |
| `weimar-versagen` ★ Chancen, Krisen, Scheitern | Endphase 1930–33: Präsidialkabinette, Kamarilla, multikausales Urteil | Urteil über das Scheitern | TL, CE, CL Ursachenart, SA, CT Präsidialsystem, SC | Q19, Q55, S4, S5 | Bracher – Borchardt – Winkler | E |
| `ns-herrschaft` ★ Ideologie und Praxis | Machtausbau 1933/34, Führerstaat, Polykratie, SS-Staat, „Doppelstaat“ | Struktur; Terror separat | TL, CT Machtzentren, CE, SA, CL, SC | Q21–Q23 | Intentionalismus – Strukturalismus (Jäckel – Broszat/Mommsen) | E |
| `propaganda-medien` Propaganda und Medien (mit Anziehungskraft) | Gründe der Akzeptanz: Ideologie, Propaganda, Sozialpolitik, Revision | Zustimmung, ohne NS-Ästhetik als Schmuck | SA Text, CL Versprechen/Wirklichkeit, CE, BC, TL, MT | Q24, S5 | „Zustimmungsdiktatur“ (Aly, Kritik; Kershaw) | zu suchen (unproblematisches Motiv) |
| `diktatur-merkmale` Merkmale moderner Diktaturen (am Beispiel NS) | Gleichschaltung, Führerprinzip, Monopole, Verfolgung | kein Vergleich mit SU (LK) | CL, CT, MT, CE, SA, ID | Q21, Q23 | Übertragbarkeit auf andere Diktaturen | E |
| `widerstand-ethik` Widerstand und ethische Urteile | Motive, Formen, Ziele; Zivilcourage | handelnde Gegner | MT Gruppe/Ziel, CL Formen, TL, SA, ID, CE | Q27, Q28 | Widerstandsbegriff; „Resistenz“ (Broszat) | zu suchen |
| `opfergruppen` Verfolgte Gruppen | Entrechtung der Juden, Shoa; weitere Verfolgte; lokale Gemeinde | Menschen und Phasen, sachlich; keine Spielmechanik mit Schicksalen | TL Phasen, CL Maßnahme/Phase, SA Gesetz, CE, MT, HM Lagerorte | Q25, Q26 | wie funktionierte der Massenmord; Befehlsnotstand widerlegt | E |
| `justiz-unrecht` Justiz und Unrecht | KZ, Gestapo, Volksgerichtshof, „Euthanasie“, Pirna-Sonnenstein | Instrumente und Institutionen | CT Verfolgungsapparat, TL, SA, CL Recht/Unrecht, CE, MT | Q21, Q23 | Justiz: Werkzeug oder Mittäter | zu suchen |

### C3. LB3 Demokratie und Diktatur, zweite Hälfte 20. Jh. (26 Ustd.)

| ID `ge-gk-lb3-…` · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `demokratie-diktatur-2` ★ Überblick | doppelte Staatsgründung bis 1990 | nur Verknüpfungen | TL, HM Zonen, CL BRD/DDR, SC, MT, CE | Q29, Q30 | Abgrenzung und Verflechtung (Kleßmann) | I15 |
| `brd-demokratie` ★ Demokratieaufbau BRD | Grundgesetz als Weiterentwicklung Weimars und Gegenmodell zur Diktatur, Pluralismus | Gründung und Verfassung | CT GG, CL Weimar/GG, TL, SA, CE, MT | Q29, Q31 | Neubeginn oder Restauration | E |
| `ddr-diktatur` ★ SED-Diktatur und Teilung | Gründung DDR, Verfassung, Herrschaftsanspruch, Wahlen | Gründung 1945–1949/52 | TL, CT DDR 1949, SA Verfassung/Praxis, CE, CL, HM | Q30, Q32 | Legitimation der Gründung | I15 |
| `ddr-staat` Herrschaft in der DDR → Schwerpunkt „Krisen 1953 und 1961“ | 17. Juni, Mauerbau, Zwang zum Arrangement, Erinnerung | zwei Zäsuren | TL, SA Forderungen, HM Berlin, CE, CL Perspektiven, MT | Q36, Q37 | Volksaufstand oder „Putsch“ (SED-Deutung) | I16 |
| `sicherheitsorgane` Sicherheitsorgane und Überwachung | MfS: Aufbau, Aufgaben, Zersetzung | nur MfS | CT, CL Methode, BC Personal, SA Richtlinie (gekürzt), CE, TL | Q35, S10 | allmächtig? Grenzen der Kontrolle | zu suchen |
| `alltag-unfreiheit` Alltag unter Unfreiheit | Anpassung, Nischen, Jugend, Kirche | Erfahrungsebene | CL Anpassen/Verweigern, SA erfundener Beispieltext, CE, MT, TL, MS | S9 | „Nischengesellschaft“ (Gaus); Fürsorgediktatur (Jarausch) | zu suchen |
| `wirtschaft-plan` Planwirtschaft und Mangel → in LB3 als Teil „Anspruch und Wirklichkeit“ | Planung, Versorgung, Anspruch gegen Wirklichkeit (LK: Wirtschaftspolitik im Verlauf) | GK nur als Faktor der Akzeptanz; Lehrplanbezug schwach | CT Planablauf, BC, CD, CE, CL, MT | Q58, S9 | Ursachen des Niedergangs | E |
| `opposition-ost` Opposition im Osten | Bewegungen der 1980er, Friedliche Revolution, Demokratisierung | DDR 1980–1990 | TL 1989/90, SA Aufruf, CE, HM Demonstrationsorte, CL Forderungen, SC | Q38 | Revolution, Implosion oder beides | I24 |
| `vergleich-diktaturen` Demokratie und Diktatur im Vergleich | beide Diktaturen in Deutschland: Struktur, Bevölkerung, Selbstdarstellung, Terror | NS und DDR, ohne Stalinismus | CL Kriterien, CT, SA, MS, MT, CE | Q21, Q30 | Vergleichen ist nicht Gleichsetzen | E |
| `quellen-diktatur` Quellen zu Diktaturerfahrung → Schwerpunkt „Bundesrepublik: Rechtsstaat und Kritik“ | Rechtsradikalismus 1950er, APO/68, RAF, Schleyer, Sicherheitsgesetze | Lehrplaninhalt, sonst ungedeckt | TL, CE, SA, CL Protest/Gewalt, MT, SC | Q33, Q34 | 68 als „Umgründung“? Staat im Ausnahmezustand | zu suchen |
| `sowjet-system` Sowjetisches Herrschaftssystem | **kein GK-Bezug** (LK: Diktaturvergleich) | – | – | – | – | – |

### C4. LB4 Herausforderung „Frieden“ (18 Ustd.)

| ID `ge-gk-lb4-…` · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `frieden` ★ Überblick | Kriege, Ordnungen, Strategien im 20. Jh. | nur Verknüpfungen | TL, CL Macht/Ausgleich, MT, CE, SC, HM | Q73, Q81 | Ist dauerhafter Frieden möglich? | E |
| `kriegsursachen` Kriegsursachen analysieren | Ursachen und Charakter beider Weltkriege | Ursachen; Ordnungen separat | CL Ursache/Anlass, CE, TL, HM Bündnisse, SA, MT | Q66, Q69 | Fischer – Clark | E |
| `friedensordnungen` Friedensordnungen nach Kriegen | Versailles, Potsdam, Zwei-plus-Vier | drei Verträge vergleichen | HM Kartenstände, CL Machtfrieden/Ausgleich, TL, SA, MT, CE | Q68, Q71, Q72 | Versailles „zu hart oder zu schwach“ | I14, I15 |
| `kollektive-sicherheit` ★ Kollektive Sicherheit | Idee, Völkerbund als Vorläufer, Appeasement als Gegenbild | 1919–1939 | CT Völkerbund, TL, SA, CE, CL, MT | Q67, Q70 | Appeasement: verantwortbar? | zu suchen |
| `uno-system` UNO | Organe, Kapitel VII, Veto, Korea, Bosnien | nur UNO ab 1945 | CT UN-Organe, SA Art. 39/51, BC, TL, CE, HM | Q73, S13 | Blockade durch Veto; Srebrenica als Versagen | zu suchen |
| `kaltkrieg-frieden` ★ Friedenssicherung im Kalten Krieg | Kubakrise, Neue Ostpolitik, Entspannung | Blockkonfrontation | TL Oktober 1962, HM Reichweiten, SA, CE, CL, SC | Q74, Q78 | wer gab in Kuba nach? | I19 |
| `abrüstung` Abrüstung und Rüstungskontrolle | **nicht ausdrücklich im Lehrplan**; als „gewaltfreie Strategie“ vertretbar: Teststopp 1963, SALT, INF, KSZE | schmal halten | TL, BC, CD Sprengköpfe, MT, CE | Q79, S12 | Abschreckung oder Abrüstung | E |
| `aktuelle-konflikte` Aktuelle Konfliktfelder → Schwerpunkt „Europäische Integration und Westbindung“ | Adenauers Westintegration, Schuman, EGKS bis EU | Lehrplaninhalt, sonst ungedeckt | TL, HM Erweiterung, CT EU-Organe, SA, CE, MT | Q75–Q77 | Friedensprojekt oder Interessenpolitik | E |

Die Umwidmung von `aktuelle-konflikte` ist nötig, weil Appeasement, Integration, Westbindung im GK-Lehrplan stehen, aber kein eigenes Thema für die Integration existiert.

### C5. Wahlbereiche

| ID `ge-gk-lbw-…` · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `rezeptions-person` ★ Person oder Ereignis | Franz. Revolution, 1848, 1918, Bismarck, Thälmann in der Rezeption; Luther/Friedrich II. in der DDR | Wandel der Deutung | TL Deutungen, CL Zeit/Deutung, SA, MT, CE, ID Darstellungsart | Q82 | Traditionsbildung oder Instrumentalisierung | I11 |
| `rezeptions-wk1` ★ Erster Weltkrieg | Erinnerung im Vergleich der Nationen; Denkmäler, Friedhöfe | WK1-Gedächtnis | CL Nation/Form, SA, IL Denkmal, TL Gedenktage, MT, HM | Q68 | europäische Erinnerung? | zu suchen |
| `rezeptions-wk2` ★ Zweiter Weltkrieg | Gedächtnis in beiden Staaten: Shoa, Flucht, Wehrmacht, Widerstand, 8. Mai | Deutungen nach 1945 | TL, CL West/Ost, SA, CE, MT, SC | Q89, Q91 | Befreiung oder Niederlage; Wehrmachtsausstellung | zu suchen |
| `nation` ★ Frage nach der Nation | Staats-/Kulturnation, Staatsangehörigkeit, Identitätsverlust Ost | Begriff und Recht | CL Konzept, SA, TL Staatsangehörigkeitsrecht, MT, CE, MS | Q82, Q83 | verordnete Identität | E |
| `mythen` ★ Mythen | Legitimation durch Mythen: Jeanne d’Arc, US-Revolution im Film, Varusschlacht, Rütli | vier Fallbeispiele | CL Befund/Mythos, SA, HM, TL, MT, ID | Q84 | Was ist belegt? | I11 |
| `feindbilder` ★ Feindbilder | Entstehen und Abbau: Deutschland–Frankreich, Deutschland–Polen | zwei Paare, GK ohne Theorie | TL, CL Abgrenzung/Annäherung, SA, CE, HM, MT | Q76, Q85 | Versöhnung von oben oder unten | I18 |
| `regional-os`, `biografie`, `medienprojekt` | **kein GK-Wahlbereich** → streichen | – | – | – | – | – |

### C6. GK: vorgeschlagene Umwidmungen (Entscheidung Nutzer)

| ID | heute | Vorschlag (GK-Lehrplaninhalt) |
|---|---|---|
| `ge-gk-lb1-aufklaerung-staat` | Staatsideen der Aufklärung | England als Vorreiter der Industrialisierung |
| `ge-gk-lb1-revolutionen` | Atlantische Revolutionen | Revolution 1848/49: konservative und liberale Kräfte |
| `ge-gk-lb1-quellen-aufklaerung` | Quellen der Aufklärungsepoche | Arbeiterbewegung, Parteien, Gewerkschaften (dann ohne diesen Teil in `sozialstruktur`) |
| `ge-gk-lb1-geschlecht-recht` | Rechte und Geschlechterordnungen | Industrialisierung in Sachsen |
| `ge-gk-lb3-sowjet-system` | Sowjetisches Herrschaftssystem | streichen |

Ohne Zustimmung bleiben die Titel; die Themen bleiben dann leer und gesperrt.

## D. Leistungskurs 11

Titel der 44 Schablonenthemen: Tabellen A1 und A2 (Nr. = Zeilennummer dort). Alle Themen dieses Abschnitts: LK-Niveau nach B1; „Abgr.“ nennt die Grenze zum Nachbarthema.

### D1. LB1 Ordnungsvorstellungen und Partizipation (80 Ustd.)

| ID `ge-lk11-lb1-…` · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `ordnung-partizipation` ★ Überblick | Teilhabe von 1789 bis 1990 im Längsschnitt | nur Längsschnitt | TL, CL Staatsform, MT, CE, SC, CD Wahlberechtigte | Q4, Q19, Q29 | Fortschrittsgeschichte der Teilhabe? | E |
| `ordnungen` ★ Ordnungsmodelle im Vergleich | Monarchie, Republik, Räte, Diktatur als Typen | Systematik, keine Ereignisse | CT ×2, CL, MT, SA, MS | Q2, Q3, Q23 | Idealtyp gegen Wirklichkeit | E |
| `partizipation` ★ Wege und Grenzen der Teilhabe | Wahlrecht (Zensus, Dreiklassen, allgemein, Frauen), Petition, Protest | Formen, nicht Ideen | BC, PC Dreiklassen, TL, CL Form, CE, SA | Q11, Q15, Q19, S4 | formale gegen reale Teilhabe | E |
| `aufklaerung-ideen` Aufklärung: Staatsideen | Locke, Montesquieu, Rousseau: Volkssouveränität, Gewaltenteilung, Rechte | Theorie vor 1789 | MT Denker/Idee, CT Modell, SA ×2, CL, CE | Q1–Q3 | Rousseau: Demokrat oder Wegbereiter des Zwangs (Talmon) | I3 |
| A1.1 `theorie` 1789–1791 | Ständeversammlung bis Verfassung 1791 | endet 1791 | TL, CT 1791, SA Art. 1–6, CE, PC Stände, SC | Q4, Q5 | Revolutionsursachen (Lefebvre – Furet) | I7, I3 |
| A1.2 `fallstudie-1` Republik und Terreur | Republik, Jakobiner, Terreur, Direktorium; Ziele der Gruppen | ab 1792; Krieg 1792 in LK12 | TL, CL Gruppe/Ziel, SA ×2, CE, CT 1795 | Q5–Q8 | Terreur: Umstände oder Ideologie (Furet) | I2 (1830, nur als Rezeption kennzeichnen) |
| A1.3 `ideen` Drei Strömungen 1815–1848 | liberal, national, konservativ; Karlsbad, Hambach | Ideen, Revolution folgt | CL, SA ×2, MT, TL, HM Deutscher Bund, CE | Q9, Q10, Q83 | Liberalismus und Nationalismus: Partner oder Gegner | I6 |
| A1.4 `akteure` 1848/49 Kräfte | Bürgertum, Volk, Fürsten; doppelte Frontstellung | Handeln, nicht Verfassungstext | TL, CL Akteur/Ziel, SA, CE, HM, SC | Q12, Q43 | Verrat des Bürgertums? (Siemann) | I4 |
| A1.5 `recht` Paulskirchenverfassung | Grundrechte, Organe, groß-/kleindeutsch | Text und Aufbau | CT 1849, SA Grundrechte, CL, HM Lösungen, MT, CE | Q11, Q12 | zukunftsweisend oder illusionär | I4, I5 |
| A1.6 `vergleich` Weg zum Reich | Verfassungskonflikt, Indemnität, Spaltung der Liberalen, Kriege 1864–71 | 1862–1871 | TL, HM 1864/66/71, SA Gemälde, CE, CL Haltung, SC | Q13, Q14 | Bismarcks Planmäßigkeit (Gall, Pflanze) | I1 |
| A1.7 `strukturen` Reichsverfassung 1871 | Kaiser, Kanzler, Bundesrat, Reichstag | nur Verfassung | CT, CL demokratisch/obrigkeitlich, SA, PC, MT, CE | Q15 | konstitutionell oder verdeckt parlamentarisierend (Anderson) | E |
| A1.8 `religion` Kulturkampf und Sozialistengesetz | liberale Ära, konservative Wende, Gegner als „Reichsfeinde“ | Innenpolitik; Sozialgesetze in LB2 | TL, CE, SA Karikatur, CL, BC Zentrum/SPD, MT | Q16, S4 | Integration durch Ausgrenzung (Wehler) | I10 |
| A1.9 `kultur` Nation und Militarismus | Vereine, Feste, Denkmäler, Heer als Vorbild | Kultur; Mythen als Geschichtskultur in LK12 | SA, IL Denkmal, CL, TL, CE, ID | Q82 | Untertanenstaat? | I11 |
| A1.10 `zaesur` Novemberrevolution | Räte oder Nationalversammlung, Eliten in Militär/Verwaltung | 1918 bis Januar 1919 | TL, CT Räte/Parlament, SA ×2, CE, CL | Q18 | dritter Weg? (Kolb, Rürup) | E |
| A1.11 `urteil` Weimarer Verfassung | Grundrechte, Art. 48, Verhältniswahl, Präsident | Verfassungsurteil | CT, CL, SA Art., CE, MT, MS | Q19 | Verfassungsfehler oder Verfassungspraxis | E |
| A1.12 `regional` Krisenjahr 1923 | Hitlerputsch, Reichsexekution gegen Sachsen, Justiz, Reichswehr | 1919–1924 | TL, HM Sachsen/Thüringen, CL links/rechts, SA, CE, BC Strafmaß (nur belegt) | Q19, S5 | ungleiche Härte gegen links und rechts | zu suchen |
| A1.13 `methoden` Endphase und Scheitern | Präsidialkabinette, Kamarilla; Erklärungsansätze prüfen | Theorievergleich | CL Ansatz/Beleg, SA Forschungsposition (eigene Worte), CE, TL, BC, CD | S4, S5 | Bracher, Borchardt, Winkler, Peukert | E |
| A1.14 `quellen` 1933/34 und NS-Herrschaft | Gleichschaltung, Führerstaat, Polykratie, „Doppelstaat“ | Struktur | TL, CT, SA ×2, CE, CL Normen-/Maßnahmenstaat, SC | Q21–Q23 | Intentionalismus – Strukturalismus | E |
| A1.15 `medien` Propaganda | Selbstdarstellung, Lenkung, Medien | Mittel; Wirkung in Nr. 16 | SA Sprache, CL Technik, ID, CE, MT, TL | Q24 | Grenzen der Lenkung | zu suchen |
| A1.16 `wirtschaft` Warum Zustimmung? | Ideologie, Arbeit, Sozialpolitik, Revision; Rüstung und Ausgrenzung als Kehrseite | Akzeptanz | CL Angebot/Preis, BC, CD, SA, CE, HM Revision | Q24, S5 | Aly-Debatte; „Volksgemeinschaft“ als Begriff | E |
| A1.17 `gewalt` NS-Terror | Gestapo, KZ, Volksgerichtshof, „Euthanasie“, Pirna | Verfolgung von Gegnern; Juden in Nr. 18 | CT Apparat, TL, SA, CE, CL, MT | Q21, Q23 | Allgegenwart der Gestapo oder Denunziation (Gellately) | zu suchen (Gedenkort) |
| A1.18 `migration` Entrechtung und Holocaust | Phasen, Ghettos, Vernichtungslager, Verantwortung | sachlich, keine Spielmechanik, keine Zahlenaufgaben | TL, SA Gesetz/Protokoll, CL Phase, CE, HM, MT | Q25, Q26 | Entscheidungsprozess; Täterforschung (Browning – Goldhagen) | E (Karte) |
| A1.19 `widerstand` Widerstand | Merkmale, Motive, Formen, Ziele; Begriffstheorien | nur NS | CL Stufenmodell, MT, SA ×2, TL, CE | Q27, Q28 | Resistenz (Broszat), Stufen abweichenden Verhaltens (Peukert) | zu suchen |
| A1.20 `bildung` Grundgesetz | Parlamentarischer Rat, Lehren aus Weimar, Wahlen | 1948/49 | CT GG, CL Weimar/GG, SA Art. 1/20/79, TL, CE, MT | Q29, Q31 | Legitimation ohne Volksabstimmung | E |
| A1.21 `alltag` Opposition unter Adenauer | Wiederbewaffnung, SPD, außerparlamentarischer Protest, Integration | 1949–1963 | TL, CL Pro/Contra, SA ×2, CE, BC Wahlen, HM | Q31, Q32, S11 | Stalin-Note: verpasste Chance? | zu suchen |
| A1.22 `erinnerung` Spiegel, APO, 1968 | Pressefreiheit, Studentenbewegung, Notstandsgesetze | 1962–1969 | TL, SA, CL, CE, MT, SC | Q33, Q34, Q39 | „Umgründung“ der Republik (Görtemaker) | zu suchen |
| A1.23 `geschlecht` Demokratie unter Druck | RAF, Rechtsradikalismus 1950/60er, Grüne | 1950–1983 | TL, CL Protest/Terror/Partei, CE, SA, BC, MT | S11 | Sicherheit gegen Freiheitsrechte | zu suchen |
| A1.24 `macht` DDR-Gründung | SBZ, SED, Blockparteien, Einheitslisten, Verfassung | 1945–1950 | TL, CT 1949, SA Verfassung/Praxis, CE, CL, HM | Q30 | demokratischer Anspruch | I15 |
| A1.25 `technik` SED und MfS | Parteiaufbau, Nomenklatura, Stasi: Aufgaben, Maßnahmen | Apparat | CT, CL, SA Richtlinie, BC, CE, MT | Q30, Q35, S10 | Parteiherrschaft oder Stasi-Staat | zu suchen |
| A1.26 `fallstudie-2` 1953 und 1961 | Aufstand, Mauer, Selbstdarstellung gegen Haltung, Verfolgung | 1953–1961 | TL, SA ×2, HM Berlin, BC Fluchtzahlen, CE, CL | Q36, Q37, S9 | Charakter des 17. Juni | I16 |
| A1.27 `kontinuitaet` Friedliche Revolution | Krise, Frieden-/Umwelt-/Menschenrechtsgruppen, Kirchen, Volk, bis März 1990 | DDR 1987–1990 | TL, SA, HM, CE, CD Ausreisen, SC | Q38, S9 | Anteil von Opposition, Ausreise, Sowjetpolitik | I24 |
| A1.28 `international` Diktaturvergleich | NS, Stalin, DDR: Herrschaft, Zustimmung, Terror, Wirtschaft; Totalitarismus | drei Systeme (GK: zwei) | CL Kriterien, MT, SA Theorie, CT, MS | Q23 | Arendt, Friedrich/Brzezinski; Grenzen des Vergleichs | E |

### D2. LB2 Industriegesellschaft (50 Ustd.)

| ID `ge-lk11-lb2-…` · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `industriegesellschaft` ★ Überblick | vorindustriell → industriell → postindustriell | Modelle und Phasen | TL, CD Sektorenmodell, CL, MT, CE, SC | S1 | Sektorentheorie (Fourastié) | E |
| `industrialisierung` ★ Globaler Prozess | unterschiedliche Wege im Vergleich (England, D, USA, UdSSR) | Vergleich, keine Länderdetails | CL Weg/Merkmal, CD, BC, HM, TL, CE | S2, S3 | Great Divergence (Pomeranz) | E |
| `folgen` ★ Soziale und politische Folgen | erste Phase: Kapitalismus, Soziale Frage, Urbanisierung, „Revolution“-Begriff | Folgen, nicht Lösungen | CE, CD Städte, SA, CL, MT, BC | Q42, S1 | Revolution oder Evolution (Crafts) | I8 |
| `vorindustriell-merkmale` Vorindustrielle Gesellschaft | Gutswirtschaft, Feudallasten, Zünfte, Verlag, Manufaktur | vor 1800 | IL, CL, MT, CE, SA, SC | Q40 | Protoindustrialisierung (Mendels) | zu suchen |
| A2.1 `fallstudie-1` England | politische, soziale, wirtschaftliche Faktoren; Leitsektoren, Träger | England bis um 1850 | CL Faktor, TL, IL Dampfmaschine, CD, HM, CE | Q40, S2 | warum England zuerst (Allen, Mokyr) | I22 |
| A2.2 `strukturen` Später Start | Zersplitterung, Reformen, Zollverein, Sachsen | bis um 1850 | HM Zollverein, TL, CE, CL, SA, BC | Q41, S2 | Bedeutung des Zollvereins | E |
| A2.3 `wirtschaft` Take-off bis Fließband | Phasen, Eisenbahn, Schwerindustrie, Chemie/Elektro, Rationalisierung | 1850–1929 | CD ×2, TL, MT, SA Taylor, CE, CL | Q51, S1, S2 | Stufenmodell (Rostow) und Kritik | I8 |
| A2.4 `quellen` Lebenswelt im Wandel | Bevölkerung, Infrastruktur, Umwelt, Zeitgefühl | Querschnitt | CD, BC, HM Bahnnetz, SA ×2, CE, ID | S1 | „Angst vor der Moderne“ / Nervosität (Radkau) | zu suchen |
| A2.5 `alltag` Arbeiterschaft | Arbeit, Wohnen, Familie, Frauen- und Kinderarbeit | Lage, nicht Organisation | SA, IL Mietskaserne, BC Haushaltsbudget, CL, CE, PC | Q42, S1 | einheitliche Arbeiterklasse? | zu suchen |
| A2.6 `ideen` Karl Marx | Bedingungsanalyse, Klassenkampf, Gesellschaftsentwurf | Theorie | SA ×2, MT Begriffe, CE, CL Analyse/Prognose, SC | Q43 | Prognose gegen Verlauf | zu suchen |
| A2.7 `religion` Kirchen und Unternehmer | Wichern, Kolping, Ketteler, Rerum novarum; Krupp, Zeiss | nichtstaatlich | MT, CL, SA ×2, TL, CE | Q44–Q47 | Fürsorge und Kontrolle (Paternalismus) | zu suchen |
| A2.8 `recht` Staat | Versicherungen, Arbeiterschutz, Weimarer Sozialstaat 1927 | staatlich | TL, CT Versicherung, SA, CE, CL, PC Beiträge | Q17, Q19 | „Zuckerbrot und Peitsche“ | E |
| A2.9 `akteure` Arbeiterbewegung | ADAV, SDAP, Gewerkschaften, Revisionismus, USPD, KPD | Organisation | TL, CL Richtung, SA ×2, BC, MT | Q48–Q50, S4 | Reform oder Revolution | E |
| A2.10 `vergleich` USA | Frontier, Masseneinwanderung, Ford, 1920er | USA bis 1929 | HM, CD, SA, CL Chance/Kosten, CE, BC | Q52, Q59, S6 | Turner-These | zu suchen |
| A2.11 `fallstudie-2` UdSSR | NEP, Fünfjahrpläne, Kollektivierung, Zwang, Hungersnot | sachlich; keine Opferzahlaufgaben | TL, CT Planung, SA Rede, BC Plan/Ist, CE, HM | Q53, S7 | Modernisierung um welchen Preis; Holodomor-Einordnung | zu suchen |
| A2.12 `theorie` Weltwirtschaftskrise | Ursachen, Ausmaß, Brüning, New Deal; Folgen für Akzeptanz | 1929–1936 | CD, BC, CE Krisenkette, CL Maßnahme, SA ×2 | Q54, Q55, S5, S6 | Borchardt-Kontroverse; Wirkung des New Deal | E |
| A2.13 `erinnerung` Wirtschaftswunder | Ausgangslage, Soziale Marktwirtschaft, Wohlstand, Selbstverständnis | 1948–1966 | CD BIP, BC Ausstattung, SA, CL, CE, MT | Q56, Q57, S8 | Wunder oder Rekonstruktion (Abelshauser) | zu suchen |
| A2.14 `gewalt` 1970er | Ölkrisen, Strukturwandel, Arbeitslosigkeit | 1973–1985 | CD, PC Sektoren, CE, HM Reviere, CL, TL | S8 | Strukturbruch (Doering-Manteuffel/Raphael) | zu suchen |
| A2.15 `medien` DDR-Wirtschaft | Planung, Krise um 1960, „Einheit von Wirtschafts- und Sozialpolitik“ | 1949–1985 | TL, BC, SA Parteitag, CL Ziel/Ergebnis, CE, CD | Q58, S9 | Scheitern angelegt oder verschuldet (Steiner) | zu suchen |
| A2.16 `geschlecht` Digitale Revolution | Dienstleistung, Wissensarbeit, Transformation | Vergleich mit Industrialisierung | CL, CD Internetnutzung (belegt), PC, CE, MT, SA erfundener Beispieltext | S3, S8 | „dritte/vierte industrielle Revolution“ als Begriff | E |

### D3. Wahlbereiche LK 11

| ID · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `ge-lk11-lbw-frauen` ★ Frauen | bürgerliches Ideal und Wirklichkeit; Weimar, NS, Nachkrieg, BRD, DDR | Längsschnitt | TL, CL Recht/Rollenbild, SA ×2, BC, CE | Q8, Q97, Q98, Q19 | Emanzipation in der DDR verordnet? „Trümmerfrau“ als Mythos (Treber) | zu suchen |
| `ge-lk11-lbw-juden` ★ Juden | Antisemitismus, Emanzipation, Stedtl, Shoa, Leben nach 1945, Gegenwart | Längsschnitt über Teilhabe; NS-Details in A1.18 | TL, HM, SA, CL, CE, MT | Q99, Q100 | Emanzipation: Geschichte von Integration oder Scheitern | zu suchen |
| `ge-lk11-lbw-usa` **neu** USA | Sklaverei-Ende, Jim Crow, Indigene, Latinos, Bürgerrechtsbewegung, Gegenwart | Minderheitenrechte | TL, CT Gewaltenteilung/Amendments, HM, SA ×2, CE, CL | Q92–Q96 | Reichweite der Bürgerrechtsgesetze | I21 |
| `-projekt-partizipation`, `-debatte` | **kein Lehrplaninhalt** → streichen | – | – | – | – | – |

## E. Leistungskurs 12

Titel der 37 Schablonenthemen: Tabellen A3 und A4. Abgrenzung zum GK LB4: LK behandelt 1792 bis heute, mit Theorien und Kontroversen.

### E1. LB1 Herausforderung „Frieden“ (65 Ustd.)

| ID `ge-lk12-lb1-…` · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `frieden` ★ Überblick | Kriege und Ordnungen 1792 bis heute | nur Längsschnitt | TL, HM, CL Ordnungstyp, MT, CE, SC | Q81 | „ewiger Friede“ (Kant) | E |
| `kriegsursachen` ★ Kriegsursachen und Friedensordnungen | Stabilität im Vergleich: Zustandekommen, Anpassung, Recht und Gewalt | Vergleich über Epochen | CL Kriterien, CD Dauer, TL, SA, MT, CE | Q63, Q68, Q71, Q72 | Was macht Frieden stabil? | E |
| `institutionen` ★ Institutionen (UNO) | kollektive Sicherheit, Veto, Korea, Bosnien | nur UN-System | CT, SA Art. 39/51, TL, HM, BC, CE | Q73, S13 | Versagen in Srebrenica; Reform des Sicherheitsrats | zu suchen |
| A3.1 `ideen` 1792 | Revolutionsideen gegen monarchisches Prinzip, Levée en masse | Kriegsbeginn; Terreur in LK11 | TL, SA ×2, CL Motiv, CE, HM, MT | Q60 | Wer wollte den Krieg? (Blanning) | E |
| A3.2 `macht` 1806/07 | Koalition, Niederlage Preußens und Sachsens, Tilsit, Posen | 1803–1807 | HM Kartenvergleich, TL, CE, CL Gewinn/Verlust, SA, MT | Q62 | Kabinettspolitik gegen Expansion | I13, E |
| A3.3 `zaesur` Reformen und Befreiungskriege | Russlandfeldzug, Mobilisierung, Reformen | 1807–1815 | TL, CT Staatsreform, CL Reform/Zweck, SA Aufruf, CE, HM Feldzug | Q61 | „Befreiungskriege“ als nationaler Mythos | zu suchen |
| A3.4 `strukturen` Wiener Kongress | Pentarchie, Deutscher Bund, Interessenausgleich | 1814/15 | HM Europa 1815, CT Deutscher Bund, SA, CL, MT, CE | Q63 | Restauration oder Friedensleistung (Schroeder) | I9, I13 |
| A3.5 `akteure` Bismarck | Bündnissystem, Kissinger Diktat, Berliner Konferenz | 1871–1890 | HM Bündnisse, HM Afrika, SA ×2, TL, CE, CL | Q64, Q65 | „ehrlicher Makler“; koloniale Gewalt nicht ausblenden | I17 |
| A3.6 `fallstudie-1` Wege in den Ersten Weltkrieg | Imperialismus, Nationalismus, Bündnisse, Rüstung | bis Juni 1914 | HM, CD Flottenrüstung, CL Faktor, CE, TL, SA | S2 | Imperialismustheorien | I17 |
| A3.7 `methoden` Julikrise und Kontroverse | Juli 1914, Entscheidungen; Deutungen prüfen | Historiographie | TL Juli 1914, SA ×2, CL Position/Beleg, MT, CE | Q66 | Fischer (1961), Clark (2012), Krumeich | zu suchen |
| A3.8 `gewalt` Totaler Krieg | Stellungskrieg, Waffen, Wirtschaft; Vergleich WK1/WK2 | Front und Technik | CL WK1/WK2, TL, CE, HM Fronten, MT, SC | S2 | Begriff „totaler Krieg“ | zu suchen |
| A3.9 `medien` Propaganda | Mittel, Feindbilder, Zensur | Krieg; NS-Alltag in LK11 | SA erfundenes Plakat/Text, CL Technik, ID, CE, MT, TL | – (Plakate einzeln prüfen) | Wirkung von Propaganda begrenzt? | zu suchen |
| A3.10 `alltag` Heimatfront | Versorgung 1914–18, Bombenkrieg, Dresden, Vertreibung | Zivilbevölkerung in Deutschland | TL, HM Fluchtrichtungen, CE, SA, CL, CD Rationen (belegt) | S5 | Dresden in Erinnerung und Instrumentalisierung | zu suchen (ohne Leichen) |
| A3.11 `recht` Pariser Friedensordnung | Vorortverträge, neue Staaten, Belastungen | 1919/20 | HM vorher/nachher, SA Art. 231, CL, CE, MT, TL | Q67, Q68 | Machtfrieden; offene Chancen (Leonhard) | I14 |
| A3.12 `fallstudie-2` Weg in den Zweiten Weltkrieg | Revision, Expansion, Ideologie | 1933–1939; Reaktion in Nr. 13 | TL, HM, SA, CE, CL Revision/Expansion, SC | Q69 | Taylor (1961) gegen Programmthese (Hildebrand) | E |
| A3.13 `urteil` Appeasement | Motive, München, Alternativen | Perspektive der Westmächte | CL Argument, SA ×2, CE, TL, MT, HM | Q70 | „Guilty Men“ und Revisionismus | zu suchen |
| A3.14 `regional` Vernichtungskrieg | Besatzung Polen/SU, Entrechtung, Zwangsarbeit, „verbrannte Erde“ | sachlich, keine Täterrolle, keine Zahlenaufgaben | TL, HM, SA Befehl (eingeordnet), CL, CE, MT | Kommissarbefehl 6.6.1941 | Verantwortung der Wehrmacht | E |
| A3.15 `vergleich` Potsdam | Beschlüsse, Zonen, Grenzen, Konfrontation | 1945–1949 | HM Zonen, SA, CL Beschluss/offen, TL, CE, MT | Q71 | Teilung beschlossen oder entstanden | E |
| A3.16 `theorie` Kubakrise | Abschreckung, Entscheidung, Kommunikation | Oktober 1962 | TL, HM Reichweite, SA ×2, CE, CL Option, CD Sprengköpfe | Q74, S12 | Allison: Entscheidungsmodelle | I19 |
| A3.17 `international` Westintegration und Aussöhnung | Adenauer, Saar, Élysée, Jugendwerk | 1949–1963 | TL, SA, CL, CE, HM, MT | Q31, Q32, Q76 | Westbindung gegen Einheit | zu suchen |
| A3.18 `wirtschaft` Europäische Integration | EGKS, EWG, Binnenmarkt, EU, Erweiterung | Institutionen | TL, HM Erweiterung, CT, SA, CE, MT | Q75, Q77 | Föderation oder Staatenverbund | zu suchen |
| A3.19 `quellen` Neue Ostpolitik | Ostverträge, Berlin-Abkommen, Grundlagenvertrag | 1969–1973 | TL, HM, SA ×2, CE, CL Vertrag/Inhalt, MT | Q39, Q78 | „Wandel durch Annäherung“ | zu suchen |
| A3.20 `erinnerung` KSZE | Prinzipien, „Körbe“, Folgen für Opposition | 1973–1990 | CL Korb, SA Schlussakte, TL, CE, HM, MT | Q79 | Stabilisierung oder Aushöhlung | zu suchen |
| A3.21 `religion` Friedensbewegungen | Nachrüstung, Kirchen, „Schwerter zu Pflugscharen“ | Basis, nicht Staaten | TL, CL BRD/DDR, SA ×2, CE, MT | Q80 | Einfluss Ost auf westliche Bewegung | zu suchen |
| A3.22 `kontinuitaet` Zwei-plus-Vier | Verhandlungen, Souveränität, Grenze, Bündnis | 1989–1991 | TL, SA, CL Interesse/Staat, CE, HM, MT | Q72, Q86 | NATO-Osterweiterung: Zusagen umstritten | E |
| A3.23 `geschlecht` Konflikte heute | Staaten, NGOs, Privatleute; Analyseraster | datiertes Fallbeispiel, keine Tageslage | CL Akteur/Instrument, CT UN/Gerichtshof, SA erfundener Text, CE, MT, MS | Q73, Q102, Q105 | humanitäre Intervention | E |

### E2. LB2 Geschichtskultur und Identität (45 Ustd.)

| ID `ge-lk12-lb2-…` · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `geschichtskultur` ★ Überblick | Geschichte als Deutung, Formen der Geschichtskultur | Begriffe | CL Vergangenheit/Geschichte, MT, ID, SA, CE, TL | Q107 | Gedächtnistheorien (Halbwachs, Assmann, Nora) | E |
| `erinnerung` ★ Erinnerungskultur | Gedenktage, Denkmäler, öffentliche Geschichte; demokratische Identität | allgemein; NS-Aufarbeitung unten | TL Gedenktage, CL Medium, SA, IL Denkmal, MT, CE | Q89, Q90 | Schlussstrich-Debatte, Historikerstreit | zu suchen |
| `identitaet` ★ Identitätsbildung (Schwerpunkt Frankreich) | Staatsnation, Freiheit; Karl, Jeanne, Napoleon, Bastille | französische Mythen | CL Mythos/Befund, SA, TL, MT, CE, HM | Q82, Q4 | Lieux de mémoire | I2, I7 |
| `instrumentalisierung` Instrumentalisierung | konservative, liberale, sozialistische Deutungen der Franz. Revolution | Deutungsvergleich | CL Deutung, SA ×3, MT, CE | Burke 1790; Marx | Furet gegen marxistische Deutung | I7 |
| A4.1 `fallstudie-1` Feindbilder | Grunwald, Teilungen, Besatzung, Vertreibung | Abgrenzung | TL, HM Teilungen, CL Selbst-/Fremdbild, SA, CE, MT | Q85 | Tannenberg-Mythos | I18 |
| A4.2 `ideen` Mythen im Kaiserreich | Arminius, Barbarossa, Friedrich II., Bismarck; Denkmäler, Feiertage | 1871–1918 | CL Mythos/Botschaft, IL Denkmal, SA, TL, MT, CE | Q83, Q84 | Wozu braucht die Nation Mythen (Münkler) | I11 |
| A4.3 `fallstudie-2` Dolchstoß | Entstehung, Verbreitung, Widerlegung | Legende | CE, TL, SA Aussage 1919, CL Behauptung/Befund, ID, MT | Q20 | Wirkung auf Weimar (Barth) | I12 |
| A4.4 `geschlecht` Preußenkult im Film | Friedrich-Filme, Botschaften 1920er–1945 | Medium Film | CL Stilmittel, SA erfundene Szenenbeschreibung, TL, CE, MT | Filmografie (z. B. „Fridericus Rex“, 1922/23) | Unterhaltung oder Propaganda | zu suchen |
| A4.5 `recht` Nürnberger Prozesse | Anklagepunkte, Verfahren, Völkerrecht | Prozess; Völkerrecht in Wahlbereich | CT Gericht, TL, CL Anklagepunkt, SA, CE, MT | Q87 | „Siegerjustiz“-Vorwurf prüfen | I20 |
| A4.6 `strukturen` Entnazifizierung | Fragebogen, Spruchkammern, SBZ | individuell/strukturell | CL Kategorie/Zone, CT Spruchkammer, SA, BC, CE, TL | Q71 | „Mitläuferfabrik“ (Niethammer) | zu suchen |
| A4.7 `theorie` Antifaschismus | Staatsdoktrin, Gedenkstätten, Ausblendungen | DDR | SA ×2, CL Erinnert/Verschwiegen, CE, TL, MT | Q30 | verordneter Antifaschismus | zu suchen |
| A4.8 `gewalt` NS-Verbrechen in der BRD | Ulm, Ludwigsburg, Auschwitz-Prozess, Verjährungsdebatten | Justiz und Politik | TL, CL, SA, CE, BC Verfahren (belegt), MT | Q90 | Versäumnisse (Görtemaker/Safferling, Akte Rosenburg) | zu suchen |
| A4.9 `akteure` Deutungen des Krieges | Opferdiskurs, Wehrmacht, Widerstand, 8. Mai | Deutungsgeschichte | TL, CL Deutung, SA ×2, CE, MT | Q89, Q91 | Wehrmachtsausstellung, Historikerstreit | zu suchen |
| A4.10 `quellen` 1848-Erbe und Traditionspflege | Bezug beider Staaten, „Erbe und Tradition“ (Luther, Friedrich II.) | 1949–1989 | CL BRD/DDR, SA ×2, TL, MT, CE | Q11 | Aneignung je nach Zeitbedarf | I4 |
| A4.11 `alltag` DDR-Identitäten | verordnete/eigene Identität, Erinnerung im Konflikt | Mentalitäten | CL, SA erfundenes Zeitzeugeninterview, MS, CE, BC Umfragen (belegt), MT | S9 | „Ostalgie“; Zeitzeuge gegen Historiker | zu suchen |
| A4.12 `vergleich` Oder-Neiße | von Ablehnung zu Anerkennung | 1945–1991 | TL, HM, SA ×2, CE, CL | Q85, Q86 | Versöhnung von unten und oben | E |
| A4.13 `religion` Europäische Identität | Symbole, Gedenktage, Haus der Europäischen Geschichte | Konstrukt und Realität | CL, SA, MT, TL, CE, MS | Q75, Q82 | Europa als Erinnerungsgemeinschaft (Leggewie) | E |
| A4.14 `wirtschaft` Geschichte digital | Spiele, Videos, Wikis, Quellenprüfung | Medienkritik | ID Quellenart, CL Kriterium, SA erfundener Post, CE, MT, MS | – | Public History und Vereinfachung | E |

`Q107`: M. Halbwachs, Das kollektive Gedächtnis (postum 1950); J. Assmann, Das kulturelle Gedächtnis, 1992; P. Nora (Hg.), Les lieux de mémoire, 1984–1992.

### E3. Wahlbereiche LK 12

| ID · Titel | Kern | Abgr. | ✎ | Belege | Kontroverse | I |
|---|---|---|---|---|---|---|
| `ge-lk12-lbw-voelkerrecht` ★ Völkerrecht | Gefangene und Zivilisten von Antike bis heute; Rotes Kreuz, Haag, Genf, Gerichtshöfe, Waffentechnik | Normen; keine Gewaltdarstellung | TL, CL Norm/Vertrag, SA, CE, CT Gerichte, MT | Q101, Q102 | Wirkt Recht im Krieg? | zu suchen |
| `ge-lk12-lbw-entkolonialisierung` ★ | Etappen ab 1945; Indien, Indonesien, Tansania, Algerien, Kongo | Kolonialzeit nur als Voraussetzung | HM 1945/1975, TL, CL Übergangsform, SA ×2, CE, BC | Q103, Q104 | Folgen: koloniales Erbe oder spätere Politik | zu suchen |
| `ge-lk12-lbw-terror` ★ Terrorismus | Ziele, Methoden, ein Fallbeispiel 20. Jh., globaler Terror 21. Jh. | ohne Anleitungscharakter, keine Täterrolle | TL, CL Motivtyp, SA, CE, MT, MS | Q105, Q106 | Definition und Standortgebundenheit; Neuartigkeit | zu suchen (keine Opferbilder) |

## F. Bilder und Karten

Lizenz am 22.12.2026 aus den Metadaten der Wikimedia-Commons-Dateiseite gelesen (API `extmetadata`). Die Bilder selbst wurden **nicht angesehen**: Motiv, Qualität und Attribution beim Einbau prüfen. Präfix `https://commons.wikimedia.org/wiki/File:`.

| Code | Datei | Lizenz (laut Dateiseite), Urheber |
|---|---|---|
| I1 | `A v Werner - Kaiserproklamation am 18 Januar 1871 (3. Fassung 1885).jpg` | gemeinfrei, A. v. Werner |
| I2 | `Eugène Delacroix - La liberté guidant le peuple.jpg` (zeigt 1830) | gemeinfrei |
| I3 | `Declaration of the Rights of Man and of the Citizen in 1789.jpg` | gemeinfrei |
| I4 | `Frankfurt Nationalversammlung 1848.jpg` | gemeinfrei |
| I5, I6 | Germania (Paulskirche), Hambacher Zug | zu suchen |
| I7 | `Le Serment du Jeu de paume.jpg` | gemeinfrei, J.-L. David |
| I8 | `Adolph Menzel - Eisenwalzwerk - Google Art Project.jpg` | gemeinfrei |
| I9 | `Congress of Vienna.PNG` | CC BY-SA 3.0, nach J.-B. Isabey |
| I10 | `1890 Bismarcks Ruecktritt.jpg` | gemeinfrei, J. Tenniel |
| I11 | `Hermannsdenkmal.jpg` | CC BY-SA 3.0, Kaikanne |
| I12 | `Stab-in-the-back postcard.jpg` (nur mit Einordnung) | gemeinfrei laut Seite, Urheber unbekannt: nachprüfen |
| I13 | `Europe 1815 map en.png` (englisch; fachlich prüfen, sonst eigene Karte) | CC BY-SA 4.0, A. Altenhof |
| I14 | Europa nach 1919 | zu suchen |
| I15 | Besatzungszonen: geprüfte Datei nur GFDL, daher **nicht** nutzen | eigene Karte |
| I16 | `Bundesarchiv Bild 173-1321, Berlin, Mauerbau.jpg` | CC BY-SA 3.0 de, H. J. Wolf / Bundesarchiv |
| I17 | `Punch Rhodes Colossus.png` | gemeinfrei, E. L. Sambourne |
| I18 | `Jan Matejko, Bitwa pod Grunwaldem.jpg` | gemeinfrei |
| I19, I20 | U-2-Aufnahme Kuba, Anklagebank Nürnberg | zu suchen |
| I21 | `March on Washington edit.jpg` | gemeinfrei, W. K. Leffler |
| I22 | `Maquina vapor Watt ETSIIM.jpg` (Beschriftung) | CC BY-SA 3.0, N. Pérez |
| I24 | `Bundesarchiv Bild 183-1989-1023-022, Leipzig, Montagsdemonstration.jpg` | CC BY-SA 3.0 de, F. Gahlbeck / Bundesarchiv |

**E (selbst zeichnen):** Verfassungsschemata, Zeitstrahlen, Diagramme und alle Karten für HM (Zollverein, Reichseinigung, Europa 1815/1919, Zonen, Teilungen Polens, Entkolonialisierung). Eigene Karten vermeiden Lizenz- und Genauigkeitsprobleme.

## G. Content-Pakete (8–12 Themen)

Jedes Paket: handgeschriebene `__neu`-Themen, danach zweiter Leser für Daten, Zitate, Bildrechte (Plan G3).

| Paket | Themen | Anzahl | braucht |
|---|---|---|---|
| P1 | C1 ohne die vier ohne Bezug, plus C5 `nation`, `mythen` | 9 | TL, SA, HM, CT |
| P2 | C2 komplett | 11 | TL, SA, CT |
| P3 | C3 ohne `sowjet-system` | 10 | TL, SA, HM, CT |
| P4 | C4 und C5 `rezeptions-*`, `feindbilder` | 12 | TL, HM, SA, CT |
| P5 | D1: Überblick, `ordnungen`, `partizipation`, `aufklaerung-ideen`, A1.1–A1.7 | 11 | alle vier |
| P6 | D1: A1.8–A1.15 | 8 | TL, SA, CT |
| P7 | D1: A1.16–A1.23 (NS-Akzeptanz, Terror, Shoa, Widerstand, BRD) | 8 | TL, SA, CT, HM |
| P8 | D1: A1.24–A1.28 und D3 (ohne die zwei gestrichenen) | 8 | TL, SA, HM, CT |
| P9 | D2: vier benannte und A2.1–A2.6 | 10 | TL, HM, SA |
| P10 | D2: A2.7–A2.16 | 10 | TL, SA, CT, HM |
| P11 | E1: `frieden`, `kriegsursachen`, `institutionen`, A3.1–A3.8 | 11 | HM, TL, SA |
| P12 | E1: A3.9–A3.16 | 8 | HM, TL, SA |
| P13 | E1: A3.17–A3.23, E3 | 10 | HM, TL, SA, CT |
| P14 | E2: vier benannte, A4.1–A4.6 | 10 | SA, TL, CT |
| P15 | E2: A4.7–A4.14 | 8 | SA, TL, HM |

Summe 144 Themen (143 bestehende und `ge-lk11-lbw-usa`). Nicht enthalten sind 10 IDs: GK `aufklaerung-staat`, `revolutionen`, `quellen-aufklaerung`, `geschlecht-recht`, `sowjet-system`, `regional-os`, `biografie`, `medienprojekt`; LK 11 `projekt-partizipation`, `debatte`. Werden die vier GK-Umwidmungen aus C6 beschlossen, kommen diese in P1.

Reihenfolge: P2, P5 zuerst (dichtester Lehrplaninhalt, Pilot für GK/LK-Abgrenzung); P7 und P12 mit strengster Prüfung.

## H. Bedarf je neuem Widget

Gezählt sind die Themen, deren Interaktionszeile das Widget nennt (von 144). Alle vier werden gebraucht. Muss-Funktionen für die Oberstufe:

| Widget | Themen | Anforderungen aus diesem Katalog |
|---|---|---|
| **TL** timelineTask | 118 | Jahre, Monate und Tage (Juli 1914, Oktober 1962); Ereignisse legen, Zeiträume aufziehen; Spannen 1618–2000 und wenige Wochen |
| **SA** sourceAnalysisTask | 131 | Textstellen markieren (Aussage, Wertung, Absicht), zwei Quellen nebeneinander (LK), Bildpunkte antippen; Herkunftsangabe als Pflichtfeld; Kennzeichnung „erfundener Beispieltext“ |
| **HM** historyMapTask | 63 | Flächen einfärben/antippen, Wege (Feldzug, Flucht), zwei Kartenstände vergleichen; Kartensätze laut Abschnitt F |
| **CT** constitutionTask | 41 | mehrere Pfeilarten (wählt, ernennt, kontrolliert, löst auf, weist an), auch Parteiapparat/Überwachung und UN-Organe; zwei Schemata vergleichen |
