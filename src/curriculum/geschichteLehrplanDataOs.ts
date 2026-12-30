/**
 * Lehrplan-Gliederung und Zuordnung: Oberschule Sachsen · Geschichte (Lehrplan Oberschule Geschichte, Fassung 2004/2009/2019).
 * Quelle/Belege/Seitenzahlen: docs/lehrplan-mapping/oberschule-sachsen-geschichte.md
 * Nur Gliederung + Zuordnung auf den Master Gymnasium Sachsen Geschichte (K5-K10, ohne Jahrgangsstufen 11/12),
 * keine eigenen Aufgaben. Der Lehrplan trennt HS und RS inhaltlich nicht: Klassen 5-9 sind für beide Bildungsgänge
 * identisch (gleiche Struktur und gleiche Zuordnung); der Realschulbildungsgang hat zusätzlich Klasse 10.
 *
 * Quellen sind klassenqualifiziert: `geschichte-klasse-N:<topicId>`. `sources: []` = Platzhalter (Outline, noch ohne Aufgaben).
 */
import { qualifyRef } from './packMapping'
import type { PackTopicMapping } from './packMapping'
import type { GeschichteAreaSpec, GeschichteGradeSpec, GeschichteMappingTable } from './geschichteLehrplanTypes'

type Track = 'hs' | 'rs'

/** Zeile: [Themenkürzel, Titel, Schlagwörter, Master-Themen-IDs (unqualifiziert, ge-kN-...), Bemerkung?] */
type Row = readonly [suffix: string, title: string, keywords: readonly string[], masters: readonly string[], note?: string]

interface AreaDef {
  id: string
  title: string
  ustd?: number
  rows: readonly Row[]
}

interface GradeDef {
  n: number
  areas: readonly AreaDef[]
}

/** Klassen 5-9: für HS und RS gleich. */
const GRADES_5_TO_9: readonly GradeDef[] = [
  {
    n: 5,
    areas: [
      {
        id: 'lb1',
        title: 'Alltägliche Begegnungen mit Geschichte',
        ustd: 4,
        rows: [
          ['begegnungen-medien', 'Geschichte im Alltag begegnen und sich informieren (Fernsehen, Printmedien, Internet)', ['Medien', 'Spuren', 'Information'], ['ge-k5-lb1-orientierung'], 'Teilabdeckung: Master behandelt Spurensuche, Archiv/Museum und Zeitordnung, nicht Fernsehen/Internet als Medien.'],
          ['quellen', 'Quellenbegriff und Vielfalt historischer Quellen (Gegenstände, Bilder, Schriften, mündliche Berichte)', ['Quellen', 'Sachquelle', 'Zeitzeugen'], ['ge-k5-lb1-quellen']],
        ],
      },
      {
        id: 'lb2',
        title: 'Längsschnitt: Auf den Spuren der frühen Menschen',
        ustd: 14,
        rows: [
          ['lebensweise', 'Nomaden und Sesshafte: Wohnen und Nahrungserwerb in der Alt- und Jungsteinzeit', ['Steinzeit', 'Nomaden', 'Sesshaftigkeit'], ['ge-k5-lb2-steinzeit']],
          ['vergleich-epochen', 'Lebensweise von der Altsteinzeit bis zur Eisenzeit vergleichen (Kleidung, Totenkult, Höhlenmalerei)', ['Vergleich', 'Höhlenmalerei', 'Eisenzeit'], ['ge-k5-lb2-steinzeit-hochkultur']],
          ['arbeitsteilung', 'Entstehung der Arbeitsteilung: Ackerbauern, Viehzüchter, Handwerker, Händler', ['Arbeitsteilung', 'Metall', 'Handel'], ['ge-k5-lb2-metallzeit'], 'Master enthält auch Mesopotamien und Keilschrift.'],
          ['aegypten', 'Hochkultur Ägypten: Nil, Pharao, Religion, Bauwerke', ['Ägypten', 'Pharao', 'Pyramiden'], ['ge-k5-lb2-aegypten']],
          ['aegypten-gesellschaft', 'Ägypten: Staatswesen, Gesellschaft, Schrift und Verwaltung', ['Gesellschaft', 'Hieroglyphen', 'Beamte'], ['ge-k5-lb2-gesellschaftspyramide']],
          ['zeit-einordnen', 'Ereignisse zeitlich einordnen (Zeitleiste, Bilder ordnen)', ['Zeitleiste', 'Zeitrechnung', 'Chronologie'], ['ge-k5-lb1-zeitrechnung']],
        ],
      },
      {
        id: 'lb3',
        title: 'Griechenland als Wurzel der europäischen Kultur',
        ustd: 7,
        rows: [
          ['kultur', 'Gemeinsamkeiten mit heute: Kunst, Kultur, Religion, Wortschatz', ['Olympia', 'Theater', 'Götter'], ['ge-k5-lb3-kultur']],
          ['demokratie', 'Die Demokratie in Athen um 500 v. Chr. (Volksversammlung, Scherbengericht)', ['Demokratie', 'Volksversammlung', 'Scherbengericht'], ['ge-k5-lb3-athen']],
          ['mitbestimmung', 'Wer durfte nicht mitbestimmen? Frauen, Sklaven und Zugezogene', ['Frauen', 'Sklaven', 'Bürgerrecht'], ['ge-k5-lb3-ohne-mitbestimmung'], 'LP-Bemerkung zur Werteorientierung (Rechte von Frauen).'],
          ['archaeologie', 'Arbeit der Archäologen und gegenständliche Quellen (Schliemann, Troja)', ['Archäologie', 'Troja', 'Sachquelle'], ['ge-erg-archaeologie'], 'Kein passender Master: ge-k5-lb1-archaologie-sachsen ist regional und im Wahlbereich vergeben.'],
        ],
      },
      {
        id: 'lbw1',
        title: 'Wahlbereich: Regional- bzw. Heimatgeschichte',
        rows: [
          ['besiedlung-heimat', 'Frühe Besiedlung des Heimatraumes und Sachsens (Funde, Museen, Exkursion)', ['Sachsen', 'Funde', 'Heimat'], ['ge-k5-lb1-archaologie-sachsen']],
        ],
      },
    ],
  },
  {
    n: 6,
    areas: [
      {
        id: 'lb1',
        title: 'Rom auf dem Weg zur Weltmacht',
        ustd: 11,
        rows: [
          ['anfaenge-republik', 'Sagenhafte Gründung Roms und frühe Republik', ['Romulus', 'Republik', 'Patrizier'], ['ge-k6-lb1-anfaenge', 'ge-k6-lb1-begriffe']],
          ['weltmacht-kriege', 'Aufstieg zur Großmacht: die Punischen Kriege', ['Karthago', 'Hannibal', 'Expansion'], ['ge-k6-lb1-punische-kriege']],
          ['karten', 'Das Römische Reich auf Geschichtskarten', ['Karte', 'Provinzen', 'Weltreich'], ['ge-k6-lb1-weltreich']],
          ['caesar-augustus', 'Von der Republik zur Alleinherrschaft: Caesar und Augustus', ['Caesar', 'Augustus', 'Alleinherrschaft'], ['ge-k6-lb1-caesar-augustus']],
          ['alltag-kaiserzeit', 'Alltag im Kaiserreich unter Augustus: Wohnen, Straßenbau, Brot und Spiele, Legionäre', ['Alltag', 'Insula', 'Spiele'], ['ge-k6-lb1-kaiserzeit-gesellschaft'], 'LP-Lernziel „Sich positionieren zu Darstellungen Roms in Massenmedien“ (Comic, Film) hat keinen Master.'],
        ],
      },
      {
        id: 'lb2',
        title: 'Die römische Zivilisation und ihre prägenden Wirkungen für Europa',
        ustd: 12,
        rows: [
          ['nachwirkungen', 'Was von Rom blieb: Recht, Sprache, Handel, Lehnwörter, Ortsnamen', ['Latein', 'Recht', 'Lehnwörter'], ['ge-k6-lb1-rom']],
          ['germanien', 'Römer und Germanen: Limes und Kulturaustausch', ['Germanen', 'Limes', 'Austausch'], ['ge-k6-lb1-germanen']],
          ['frankenreich', 'Von der Antike zum Mittelalter: Völkerwanderung, Frankenreich und Karl der Große', ['Völkerwanderung', 'Franken', 'Karl der Große'], ['ge-k6-lb2-frankenreich']],
          ['staatenbildung', 'Reichsteilung und Staatenbildung auf dem Boden des Frankenreichs', ['Verdun', 'Reichsteilung', 'Karten'], ['ge-k6-lb2-reichsbildung']],
        ],
      },
      {
        id: 'lb3',
        title: 'Fallbeispiel: Die Stadt im europäischen Mittelalter',
        ustd: 10,
        rows: [
          ['stadtleben', 'Leben in der mittelalterlichen Stadt: Stadtbild, Bevölkerung, Zünfte, Alltag', ['Stadt', 'Markt', 'Zunft'], ['ge-k6-lb2-staedte']],
          ['stadtrechte', 'Stadtrechte, Kampf um die Stadtherrschaft und Städtebünde', ['Stadtluft', 'Stadtherr', 'Hanse'], ['ge-erg-stadtrechte'], 'Kein eigener Master; ge-k6-lb2-staedte (Hanse nur am Rand) ist in „stadtleben“ vergeben.'],
          ['minderheiten', 'Minderheiten in der Stadt: jüdisches Leben, Duldung und Verfolgung', ['Juden', 'Minderheit', 'Pogrom'], ['ge-k6-lb3-juden', 'ge-k6-lb3-juden-verfolgung'], 'LP nennt „Minderheiten“ nur als Bemerkung.'],
        ],
      },
      {
        id: 'lb4',
        title: 'Querschnitt: Zusammentreffen der Religionen im europäischen Mittelalter',
        ustd: 7,
        rows: [
          ['religioeses-leben', 'Formen religiösen Lebens: Frömmigkeit im Alltag und im Kloster', ['Frömmigkeit', 'Kirche', 'Kloster'], ['ge-k6-lb2-alltag-froemmigkeit', 'ge-k6-lb2-kloester']],
          ['religionen', 'Judentum, Christentum und Islam: Entstehung und Verbreitung', ['Religionen', 'Islam', 'Christentum'], ['ge-k6-lb3-religionen', 'ge-k6-lb3-islam']],
          ['kreuzzuege', 'Kreuzzüge als Zusammenstoß von Kulturen', ['Kreuzzug', 'Jerusalem', 'Saladin'], ['ge-k6-lb3-kreuzzuege', 'ge-k6-lb3-begegnung']],
          ['suedspanien', 'Zusammenleben in Südspanien und Einflüsse auf die europäische Kultur', ['Al-Andalus', 'Córdoba', 'Austausch'], ['ge-k6-lb3-al-andalus', 'ge-k6-lb3-kulturtransfer']],
        ],
      },
      {
        id: 'lb5',
        title: 'Längsschnitt: Freiheit und Unfreiheit in der Geschichte',
        ustd: 10,
        rows: [
          ['antike-sklaven', 'Freie und Sklaven in der Antike', ['Sklaverei', 'Freie', 'Antike'], ['ge-erg-antike-sklaven'], 'Kein freier Master: Sklaven kommen nur am Rand in vergebenen Themen vor (K5 Athen ohne Mitbestimmung, K6 Kaiserzeit).'],
          ['bauern-mittelalter', 'Freie und abhängige Bauern: Grundherrschaft und Lehnswesen', ['Grundherrschaft', 'Frondienst', 'Lehen'], ['ge-k6-lb2-grundherrschaft', 'ge-k6-lb2-lehnswesen', 'ge-k6-lb2-alltag-staende']],
          ['gegenwart', 'Unfreiheit in der Zeitgeschichte: Diskriminierung, Verfolgung, Vertreibung, Kinderarbeit', ['Diskriminierung', 'Verfolgung', 'Kinderarbeit'], ['ge-erg-unfreiheit-gegenwart'], 'Kein Master auf Niveau: Kinderarbeit-Master sind Klasse 8, NS-/Vertreibungsthemen Klasse 9.'],
          ['aufbegehren', 'Aufbegehren gegen Unfreiheit: Sklavenaufstände und Bauernaufstände', ['Spartacus', 'Bauernkrieg', 'Aufstand'], ['ge-erg-aufbegehren'], 'Kein passender Master: Sklavenaufstände fehlen; ge-k7-lbw-reformation-gerechtigkeit setzt Luther voraus und ist in Klasse 7 vergeben.'],
        ],
      },
      {
        id: 'lbw1',
        title: 'Wahlbereich: Regional- bzw. Heimatgeschichte',
        rows: [
          ['ostsiedlung', 'Ostkolonisation und der Heimatort im Mittelalter', ['Ostsiedlung', 'Sachsen', 'Dorf'], ['ge-k6-lb2-ostkolonisation', 'ge-k6-lbw-besiedlung']],
          ['ritterburgen', 'Ritterburgen in Sachsen und Mittelalter erleben', ['Burg', 'Ritter', 'Sachsen'], ['ge-k6-lb2-burg-ritter'], 'Master ohne ausdrücklichen Sachsenbezug.'],
        ],
      },
    ],
  },
  {
    n: 7,
    areas: [
      {
        id: 'lb1',
        title: 'Entdeckung und Eroberung der Welt für Europa',
        ustd: 10,
        rows: [
          ['entdeckungsfahrten', 'Entdeckungsfahrten: Kolumbus, Magellan, Voraussetzungen und Weltbild', ['Kolumbus', 'Magellan', 'Seewege'], ['ge-k7-lb1-entdeckungen']],
          ['eroberung', 'Eroberer und Ureinwohner: Zerstörung einer indianischen Hochkultur', ['Azteken', 'Inka', 'Eroberung'], ['ge-k7-lb1-amerika-hochkultur']],
          ['sklaverei-kolonien', 'Sklaverei, Dreieckshandel und Rechtfertigung der Kolonialherrschaft', ['Sklaverei', 'Dreieckshandel', 'Kolonien'], ['ge-erg-sklavenhandel'], 'Kein Master.'],
          ['oekologie', 'Ökologische Folgen in der Alten und Neuen Welt (Pflanzen, Tiere, Krankheiten)', ['Kartoffel', 'Seuchen', 'Austausch'], ['ge-erg-oekologie-austausch'], 'Kein eigener Master; ge-k7-lb1-entdeckungen (mit einzelnen Fragen zum Austausch) ist vergeben.'],
        ],
      },
      {
        id: 'lb2',
        title: 'Das Europa der Reformationszeit',
        ustd: 10,
        rows: [
          ['neues-denken', 'Neues Denken zu Beginn der Neuzeit: Renaissance, Humanismus, Kopernikus, Leonardo', ['Renaissance', 'Humanismus', 'Kopernikus'], ['ge-k7-lb1-renaissance', 'ge-k7-lb1-humanismus']],
          ['buchdruck', 'Gutenbergs Buchdruck und Medienentwicklung', ['Gutenberg', 'Buchdruck', 'Medien'], ['ge-k7-lb1-erfindungen-weltbild'], 'Teilabdeckung: Übertragung auf die Medien der Gegenwart fehlt.'],
          ['luther-sachsen', 'Martin Luther und Sachsen als Kernland der Reformation', ['Luther', 'Wittenberg', 'Sachsen'], ['ge-k7-lbw-reformation-sachsen']],
          ['folgen', 'Folgen der Reformation: Glaubensspaltung, Bauernkrieg, Gegenreformation, Kriege', ['Konfession', 'Gegenreformation', 'Krieg'], ['ge-k7-lb1-reformation-krieg', 'ge-k7-lbw-reformation-katholisch', 'ge-k7-lbw-reformation-gerechtigkeit'], 'LP: nur „Einblick“; Bauernkrieg im LP nicht ausdrücklich genannt.'],
        ],
      },
      {
        id: 'lb3',
        title: 'Revolution und Reform im Europa der Neuzeit',
        ustd: 10,
        rows: [
          ['absolutismus', 'Absolutismus in Frankreich unter Ludwig XIV. und seine Machtstützen', ['Ludwig XIV.', 'Versailles', 'Merkantilismus'], ['ge-k7-lb2-absolutismus-frankreich', 'ge-k7-lb2-machtstuetzzen']],
          ['aufklaerung', 'Reformideen der Aufklärung', ['Aufklärung', 'Vernunft', 'Gewaltenteilung'], ['ge-k7-lb2-aufklaerung']],
          ['franzoesische-revolution', 'Französische Revolution 1789 bis 1794', ['1789', 'Bastille', 'Menschenrechte'], ['ge-k7-lb3-franzoesische-revolution', 'ge-k7-lb3-konstitutionelle-monarchie']],
          ['herrscherportraets', 'Herrscher und ihre Porträts: August der Starke, Friedrich II. und andere', ['Herrscherporträt', 'August der Starke', 'Friedrich II.'], ['ge-k7-lb2-preussen-sachsen', 'ge-k7-lb2-august-barock'], 'Peter der Große und Katharina die Große (Bemerkungen) fehlen.'],
        ],
      },
      {
        id: 'lb4',
        title: 'Deutsche Staaten und Europa im 19. Jahrhundert',
        ustd: 10,
        rows: [
          ['napoleon-wien', 'Neuordnung durch Napoleon und den Wiener Kongress (mit Karikaturen)', ['Napoleon', 'Wiener Kongress', 'Deutscher Bund'], ['ge-k7-lb3-napoleon', 'ge-k8-lb1-napoleon-wiener', 'ge-k7-lb3-karikatur'], 'ge-k8-lb1-napoleon-wiener ist eine Klasse höher (HS-Niveau prüfen).'],
          ['revolution-1848', 'Europäische Revolution 1848/49: Wartburgfest, Hambacher Fest, Paulskirche', ['1848', 'Paulskirche', 'Liberalismus'], ['ge-k8-lb1-vormaerz-1848'], 'Master eine Klasse höher (HS-Niveau prüfen).'],
          ['reichsgruendung', 'Aspekte der deutschen Reichsgründung 1871', ['Bismarck', '1871', 'Reichsgründung'], ['ge-k8-lb1-kaiserreich', 'ge-k8-lb1-reichseinigung'], 'Master eine Klasse höher (HS-Niveau prüfen).'],
        ],
      },
      {
        id: 'lb5',
        title: 'Längsschnitt: Fortschritt und Stagnation in Wirtschaft und Gesellschaft',
        ustd: 10,
        rows: [
          ['seuchen-medizin', 'Krankheiten und Seuchen vom Mittelalter bis zur Neuzeit, medizinische Entdeckungen', ['Pest', 'Cholera', 'Robert Koch'], ['ge-erg-seuchen-medizin'], 'Kein Master.'],
          ['industrialisierung', 'Zeit der Industrialisierung in England und Deutschland', ['Dampfmaschine', 'Eisenbahn', 'Fabrik'], ['ge-k8-lb2-industrialisierung', 'ge-k8-lb2-england', 'ge-k8-lb2-deutschland'], 'Master eine Klasse höher (HS-Niveau prüfen).'],
          ['soziale-frage', 'Die soziale Frage und Lösungsversuche', ['soziale Frage', 'Gewerkschaften', 'Marx'], ['ge-k8-lb2-folgen', 'ge-k8-lb2-soziale-frage'], 'Master eine Klasse höher (HS-Niveau prüfen).'],
        ],
      },
      {
        id: 'lbw1',
        title: 'Wahlbereich: Regional- bzw. Heimatgeschichte',
        rows: [
          ['erfindungen-alltag', 'Industrialisierung in Sachsen und Erfindungen, die den Alltag verändern', ['Erfindungen', 'Alltag', 'Sachsen'], ['ge-k8-lbw-alltag-industrie'], 'Master eine Klasse höher, ohne ausdrücklichen Sachsenbezug. Weitere LP-Beispiele (Reformation im Heimatort, Absolutismus in Sachsen) sind über LB 2 und LB 3 berührt.'],
        ],
      },
    ],
  },
  {
    n: 8,
    areas: [
      {
        id: 'lb1',
        title: 'Krieg und Kriegserfahrung der Völker Europas',
        ustd: 8,
        rows: [
          ['ursachen', 'Ursachen des Ersten Weltkrieges: Imperialismus, Militarismus, Nationalismus', ['Imperialismus', 'Militarismus', 'Nationalismus'], ['ge-k8-lb4-imperialismus', 'ge-k8-lb4-wettruesten', 'ge-k8-lb4-nationalismus-wk1']],
          ['anlass', 'Anlass, Bündnisse und Kriegsausbruch 1914', ['Attentat', 'Bündnisse', 'Julikrise'], ['ge-k8-lb4-ursachen-wk1', 'ge-k8-lb4-buendnisse']],
          ['kriegserfahrung', 'Kriegserfahrung an der Front und in der Heimat 1914 bis 1918', ['Stellungskrieg', 'Materialschlacht', 'Heimatfront'], ['ge-k8-lb4-kriegsverlauf-wk1', 'ge-k8-lbw-alltag', 'ge-k8-lbw-kriegstechnik']],
          ['bildquellen-propaganda', 'Geschichte aus Bildquellen rekonstruieren: Plakate, Postkarten, Propaganda', ['Plakat', 'Propaganda', 'Bildquelle'], ['ge-k8-lbw-massenmedien']],
          ['expressionismus', 'Reaktionen der Menschen am Beispiel des Expressionismus', ['Expressionismus', 'Kunst', 'Antikriegsbewegung'], ['ge-erg-expressionismus'], 'Kein Master.'],
        ],
      },
      {
        id: 'lb2',
        title: 'Wege aus dem Krieg – Europa im Umbruch',
        ustd: 8,
        rows: [
          ['russland-1917', 'Revolution 1917 in Russland und Gründung der Sowjetunion', ['Lenin', 'Oktoberrevolution', 'Sowjetunion'], ['ge-k9-lb1-oktober-stalin'], 'Master eine Klasse höher; er enthält auch den Stalinismus (LB 3).'],
          ['revolution-1918', 'Revolution 1918 in Deutschland: Ende der Monarchie, Ausrufung der Republik', ['Novemberrevolution', 'Republik', '1918'], ['ge-k9-lb1-novemberrevolution'], 'Master eine Klasse höher.'],
          ['versailles', 'Versailler Vertrag und neue Nationalstaaten', ['Versailles', 'Völkerbund', 'Nationalstaaten'], ['ge-k9-lb1-versailles', 'ge-k9-lb1-europa-ordnung', 'ge-k9-lb1-nach-wk1'], 'Master eine Klasse höher. LP-Ziel Dokumentarfilm/Tonquellen hat keinen Master.'],
        ],
      },
      {
        id: 'lb3',
        title: 'Querschnitt: Demokratie und Diktatur in Europa',
        ustd: 10,
        rows: [
          ['weimar-etappen', 'Etappen der Weimarer Republik: Krisenjahre, „Goldene Zwanziger“, Weltwirtschaftskrise', ['Weimar', 'Inflation', 'Weltwirtschaftskrise'], ['ge-k9-lb2-weimar', 'ge-k9-lb2-demokratie-diktatur'], 'Master eine Klasse höher.'],
          ['sowjetunion', 'Die Sowjetunion zwischen den Weltkriegen und Grenzen der Quellenkritik (Schauprozesse, Gulag)', ['Stalin', 'Kollektivierung', 'Gulag'], ['ge-erg-sowjetunion'], 'Kein freier Master: ge-k9-lb1-oktober-stalin ist in LB 2 vergeben.'],
          ['mitbestimmung', 'Demokratie oder Diktatur: Mitbestimmung des Volkes', ['Wahlen', 'Verfassung', 'Mitbestimmung'], ['ge-k9-lb2-wahlverhalten', 'ge-k9-lb2-praesidial'], 'Teilabdeckung: nur Weimar; Vergleich mit der Sowjetunion (Personenkult) fehlt. Master eine Klasse höher.'],
          ['politische-gegner', 'Umgang mit politischen Gegnern: Putschversuche, Hitlerprozess, politische Morde', ['Putsch', 'Justiz', 'politische Morde'], ['ge-k9-lb2-putsche-krisen', 'ge-k9-lbw-justiz'], 'Master eine Klasse höher; Justiz-Master reicht bis in die NS-Zeit, Sowjetunion fehlt.'],
        ],
      },
      {
        id: 'lb4',
        title: 'Herrschaft und Alltag im Nationalsozialismus',
        ustd: 14,
        rows: [
          ['ideologie-machtuebernahme', 'NS-Ideologie, Aufstieg und Machtübernahme', ['NSDAP', 'Ideologie', '1933'], ['ge-k9-lb2-aufstieg-ns', 'ge-k9-lb2-ernennung'], 'Master eine Klasse höher.'],
          ['fuehrerstaat', 'Führerstaat: Gleichschaltung und Herrschaftsapparat', ['Gleichschaltung', 'Führerstaat', 'Gestapo'], ['ge-k9-lb2-gleichschaltung', 'ge-k9-lb3-ns-diktatur'], 'Master eine Klasse höher.'],
          ['ausgrenzung', 'Ausgrenzung, Entrechtung und Verfolgung', ['Verfolgung', 'Nürnberger Gesetze', 'Konzentrationslager'], ['ge-k9-lb2-terror-beginn', 'ge-k9-lb3-terror'], 'Master eine Klasse höher.'],
          ['zweiter-weltkrieg', 'Verlauf des Zweiten Weltkrieges und Expansionspolitik', ['Weltkrieg', 'Expansion', 'Kapitulation'], ['ge-k9-lb3-krieg-verlauf', 'ge-k9-lb4-aggression'], 'Master eine Klasse höher.'],
          ['widerstand', 'Formen des Widerstandes', ['Weiße Rose', '20. Juli', 'Zivilcourage'], ['ge-k9-lb3-widerstand', 'ge-k9-lbw-widerstand-formen'], 'Master eine Klasse höher. Sächsische Beispiele (Andritzki, Goerdeler) nur teilweise.'],
          ['kinder-jugend', 'Alltag von Kindern und Jugendlichen im NS-Staat', ['Hitlerjugend', 'BDM', 'Alltag'], ['ge-k9-lbw-alltag-ns', 'ge-k9-lb3-volksgemeinschaft'], 'Teilabdeckung: Master behandeln den Alltag allgemein; Hitlerjugend/BDM, nicht organisierte und jüdische Kinder kaum. Master eine Klasse höher.'],
          ['propaganda', 'Formen der NS-Propaganda (Olympische Spiele, Plakate, Film)', ['Propaganda', 'Olympia 1936', 'Film'], ['ge-erg-propaganda'], 'Kein Master zur NS-Propaganda.'],
        ],
      },
      {
        id: 'lb5',
        title: 'Völkermord und Kriegsverbrechen',
        ustd: 10,
        rows: [
          ['holocaust', 'Die Shoah: Ausgrenzung, Wannsee-Konferenz, Vernichtungslager', ['Shoah', 'Wannsee-Konferenz', 'Auschwitz'], ['ge-k9-lb3-holocaust'], 'Master eine Klasse höher.'],
          ['kriegsverbrechen', 'Kriegsverbrechen im Zweiten Weltkrieg: Kommissarbefehl, Zwangsarbeit, Kriegsgefangene, Städtebombardierungen', ['Kriegsverbrechen', 'Zwangsarbeit', 'Bombenkrieg'], ['ge-erg-kriegsverbrechen'], 'Kein passender Master: ge-k9-lb3-krieg-folgen (Bombenkrieg, Flucht) ist in Klasse 10 LB 2 vergeben.'],
          ['aufarbeitung', 'Juristische Aufarbeitung: Nürnberger Prozesse und Internationaler Strafgerichtshof', ['Nürnberger Prozesse', 'Den Haag', 'Menschenrechte'], ['ge-erg-strafprozesse'], 'Kein Master.'],
        ],
      },
      {
        id: 'lbw1',
        title: 'Wahlbereich: Regional- bzw. Heimatgeschichte',
        rows: [
          ['spurensuche', 'Spuren der Weltkriege und der NS-Zeit in Sachsen: Gedenkstätten und Archive', ['Gedenkstätte', 'Spurensuche', 'Sachsen'], ['ge-k9-lbw-gedenkstaette'], 'Master eine Klasse höher.'],
        ],
      },
    ],
  },
  {
    n: 9,
    areas: [
      {
        id: 'lb1',
        title: 'Die Mauer – ein Symbol für die Teilung Deutschlands, Europas und der Welt',
        ustd: 17,
        rows: [
          ['kriegsende-potsdam', 'Nach 1945: Potsdamer Konferenz, Besatzungszonen, Speziallager', ['Potsdam', 'Besatzungszonen', 'Speziallager'], ['ge-k10-lb1-potsdam', 'ge-k10-lb2-nachkriegs-1945'], 'Master eine Klasse höher.'],
          ['zwei-staaten-gruendung', 'Gründung der beiden deutschen Staaten 1949', ['Adenauer', 'Ulbricht', 'Verfassungen'], ['ge-k10-lb2-doppelstaat', 'ge-k10-lb2-integration-west-ost', 'ge-k10-lb2-ost-west'], 'Master eine Klasse höher.'],
          ['17-juni-mauerbau', '17. Juni 1953, Mauerbau 1961 und deutsch-deutsche Grenze', ['17. Juni', 'Mauerbau', 'Grenze'], ['ge-k10-lb2-teilung', 'ge-k10-lb2-mauer'], 'Master eine Klasse höher.'],
          ['alltag-ost-west', 'Alltag in Ost und West: SED-Herrschaft, MfS, Marktwirtschaft und Planwirtschaft', ['Wirtschaftswunder', 'Planwirtschaft', 'MfS'], ['ge-k10-lb2-zwei-staaten', 'ge-k10-lbw-alltag-ddr', 'ge-k10-lbw-70er'], 'Master eine Klasse höher.'],
          ['kalter-krieg', 'Teilung in Europa und der Welt: Blockbildung, Korea, Kuba, Vietnam', ['NATO', 'Warschauer Vertrag', 'Kubakrise'], ['ge-k10-lb1-blockbildung', 'ge-k10-lb1-stellvertreter', 'ge-k10-lb1-kaltkrieg-phasen', 'ge-k10-lb1-feindbilder'], 'Master eine Klasse höher. LP-Ziel Spielfilme als Informationsquelle (LB 1) hat keinen Master.'],
        ],
      },
      {
        id: 'lb2',
        title: 'Längsschnitt: Europa im Aufbruch',
        ustd: 13,
        rows: [
          ['integration', 'Aussöhnung und europäische Integration bis zur Europäischen Union', ['Élysée-Vertrag', 'EU', 'Maastricht'], ['ge-k10-lb3-europarat-einigung', 'ge-k10-lb3-wandel-europa'], 'Master eine Klasse höher. Zeitzeugenbefragung (LP) hat keinen Master.'],
          ['ostpolitik', 'Annäherung zwischen Ost und West: Neue Ostpolitik', ['Ostpolitik', 'Brandt', 'Entspannung'], ['ge-k10-lb2-deutsche-frage'], 'Master eine Klasse höher.'],
          ['ostblock', 'Reformversuche und Zusammenbruch des Ostblocks', ['Prager Frühling', 'Solidarność', 'Gorbatschow'], ['ge-k10-lb3-osteuropa-1989', 'ge-k10-lb3-glasnost-perestroika'], 'Master eine Klasse höher.'],
          ['friedliche-revolution', 'Friedliche Revolution in der DDR 1989', ['Montagsdemonstrationen', 'Mauerfall', 'Opposition'], ['ge-k10-lbw-friedliche-revolution', 'ge-k10-lbw-opposition'], 'Master eine Klasse höher.'],
          ['wiedervereinigung', 'Deutsche Einheit 1990 und Stellung dazu', ['Einigungsvertrag', 'Zwei-plus-Vier', '3. Oktober'], ['ge-k10-lb3-einigung', 'ge-k10-lb3-transformation'], 'Master eine Klasse höher.'],
        ],
      },
      {
        id: 'lb3',
        title: 'USA und Europa',
        ustd: 10,
        rows: [
          ['aufstieg-weltmacht', 'Aufstieg der USA zur Weltmacht im 20. Jahrhundert', ['Weltkriege', 'Marshallplan', 'NATO'], ['ge-k10-lb1-usa-udssr', 'ge-k10-lb1-allianz-bruch'], 'Teilabdeckung: Master behandeln das Verhältnis USA–UdSSR, nicht den Aufstieg seit dem Ersten Weltkrieg. Master eine Klasse höher.'],
          ['verhaeltnis-werte', 'Europa und die USA heute: Werte, 11. September, „American Way of Life“', ['Wertegemeinschaft', 'Terror', 'American Way of Life'], ['ge-erg-usa-europa'], 'Kein Master (auch kein Master zum Spielfilm als Quelle zu US-Werten).'],
        ],
      },
      {
        id: 'lb4',
        title: 'Fallbeispiel: Historische Wurzeln eines aktuellen Konflikts',
        ustd: 10,
        rows: [
          ['konflikt', 'Ein aktueller Konflikt: historische Wurzeln, Lösungsversuche, Rolle Europas und der Vereinten Nationen', ['Konflikt', 'Vereinte Nationen', 'Friedensmission'], ['ge-erg-konflikt-heute'], 'Kein Master; Konflikt frei wählbar.'],
        ],
      },
      {
        id: 'lbw1',
        title: 'Wahlbereich: Regional- bzw. Heimatgeschichte',
        rows: [
          ['sachsen-nach-1945', 'Nachkriegszeit in Sachsen und Alltag in der DDR vor Ort', ['Sachsen', 'SBZ', 'Nachkriegszeit'], ['ge-k10-lb2-sachsen-sbz'], 'Master eine Klasse höher.'],
        ],
      },
    ],
  },
]

/** Klasse 10: nur Realschulbildungsgang. */
const GRADE_10: GradeDef = {
  n: 10,
  areas: [
    {
      id: 'lb1',
      title: 'Querschnitt: Ost und West – Jugend im geteilten Deutschland',
      ustd: 10,
      rows: [
        ['jugend-50er', 'Jung sein in den 1950er Jahren in Ost und West', ['Jugend', '1950er', 'Popkultur'], ['ge-k10-lbw-50er'], 'Teilabdeckung: Master behandelt den Alltag allgemein, Jugend nur teilweise.'],
        ['schule-rollen', 'Schulalltag, Bildungswege und Rolle von Jungen und Mädchen', ['Schule', 'Geschlechterrollen', 'Bildungswege'], ['ge-erg-jugend-schule'], 'Kein Master.'],
        ['identitaet', 'Identitätsfindung: FDJ, kirchliche Jugendgruppen, Popkultur, Medien; Zeitzeugenbefragung', ['FDJ', 'Junge Gemeinde', 'Zeitzeugen'], ['ge-erg-jugend-identitaet'], 'Kein Master.'],
      ],
    },
    {
      id: 'lb2',
      title: 'Längsschnitt: Migration und Integration – Flucht und Vertreibung in der Geschichte',
      ustd: 10,
      rows: [
        ['auswanderung-19jh', 'Auswanderung von Deutschen und Sorben nach Amerika im 19. Jahrhundert', ['Auswanderung', 'Amerika', 'Sorben'], ['ge-k8-lbw-migration'], 'Teilabdeckung: Master behandelt auch Ruhrpolen; Sorben und Ankunft in Amerika fehlen weitgehend.'],
        ['flucht-vertreibung', 'Flucht und Vertreibung im Gefolge des Zweiten Weltkrieges', ['Flucht', 'Vertreibung', 'Aufnahme'], ['ge-k9-lb3-krieg-folgen'], 'Teilabdeckung: Master enthält auch Bombenkrieg und Gefangenschaft; Ankunft und Integration fehlen.'],
        ['migration-heute', 'Ein aktuelles Beispiel: Gastarbeiter, Asylrecht, Integration', ['Gastarbeiter', 'Asyl', 'Integration'], ['ge-erg-migration-heute'], 'Kein Master.'],
      ],
    },
    {
      id: 'lb3',
      title: 'Fallbeispiel: Held oder Tyrann – Die Rolle der Persönlichkeit in der Geschichte',
      ustd: 10,
      rows: [
        ['persoenlichkeit', 'Eine Persönlichkeit beurteilen: Einfluss, Rollenverständnis, Bewertungsmaßstäbe', ['Persönlichkeit', 'Urteil', 'Perspektiven'], ['ge-erg-persoenlichkeit'], 'Kein passender Master: Napoleon, August, Preußen sind in Klasse 7 vergeben; Alexander-Master ist Klasse 5 (Niveau zu niedrig).'],
        ['film-darstellung', 'Darstellung von Persönlichkeiten in Dokumentar- und Spielfilmen beurteilen', ['Spielfilm', 'Dokumentarfilm', 'Dekonstruktion'], ['ge-erg-dokumentation'], 'Kein Master.'],
      ],
    },
    {
      id: 'lb4',
      title: 'Fallbeispiel: „Wahrheit“ und „Manipulation“ – Instrumentalisierung der Vergangenheit',
      ustd: 10,
      rows: [
        ['manipulation', 'Manipulation von Geschichte: Dolchstoßlegende und ein weiteres Beispiel', ['Dolchstoßlegende', 'Fälschung', 'Fake News'], ['ge-erg-manipulation'], 'Kein Master.'],
        ['konstrukt', 'Geschichte als Konstrukt: Quellenlage, Perspektiven, Grenzen der Forschung', ['Quellenkritik', 'Deutung', 'Perspektive'], ['ge-erg-konstrukt'], 'Kein Master auf Klassenstufe 10 (Quellen-Master sind Klasse 5).'],
      ],
    },
    {
      id: 'lbw1',
      title: 'Wahlbereich: Regional- bzw. Heimatgeschichte',
      rows: [
        ['erinnerungsorte', 'Erinnern in der Region: Straßennamen, Gedenkstätten, Umgang mit der DDR-Geschichte', ['Erinnerung', 'Gedenkstätte', 'DDR-Geschichte'], ['ge-k10-lbw-erinnerung-teilung']],
      ],
    },
  ],
}

const prefixOf = (track: Track, n: number): string => `os-ge-${track}-k${n}`

function buildGrades(track: Track, defs: readonly GradeDef[]): GeschichteGradeSpec[] {
  return defs.map((g) => ({
    id: `os-${track}-geschichte-klasse-${g.n}`,
    gradeTitle: `Klasse ${g.n}`,
    areas: g.areas.map(
      (a): GeschichteAreaSpec => ({
        id: a.id,
        title: a.title,
        ...(a.ustd !== undefined ? { ustd: a.ustd } : {}),
        topics: a.rows.map(([suffix, title, keywords]) => [`${prefixOf(track, g.n)}-${a.id}-${suffix}`, title, keywords] as const),
      }),
    ),
  }))
}

/** `ge-k5-lb2-steinzeit` -> `geschichte-klasse-5:ge-k5-lb2-steinzeit` */
function qualifyMaster(masterId: string): string {
  if (masterId.startsWith('ge-erg-')) return `geschichte-erg:${masterId}` // Ergänzungspool
  const m = /^ge-k(\d+)-/.exec(masterId)
  if (!m) throw new Error(`Ungültige Master-ID: ${masterId}`)
  return qualifyRef(`geschichte-klasse-${m[1]}`, masterId)
}

function buildMappings(track: Track, defs: readonly GradeDef[]): GeschichteMappingTable {
  const out: Record<string, PackTopicMapping> = {}
  for (const g of defs) {
    for (const a of g.areas) {
      for (const [suffix, , , masters, note] of a.rows) {
        out[`${prefixOf(track, g.n)}-${a.id}-${suffix}`] = {
          sources: masters.map(qualifyMaster),
          ...(note ? { note } : {}),
        }
      }
    }
  }
  return out
}

/** oberschule-sachsen-hs-geschichte (Klassen 5-9) */
export const OS_HS_GESCHICHTE_GRADES: readonly GeschichteGradeSpec[] = buildGrades('hs', GRADES_5_TO_9)
export const OS_HS_GESCHICHTE_MAPPINGS: GeschichteMappingTable = buildMappings('hs', GRADES_5_TO_9)

/** oberschule-sachsen-rs-geschichte (Klassen 5-10) */
export const OS_RS_GESCHICHTE_GRADES: readonly GeschichteGradeSpec[] = buildGrades('rs', [...GRADES_5_TO_9, GRADE_10])
export const OS_RS_GESCHICHTE_MAPPINGS: GeschichteMappingTable = buildMappings('rs', [...GRADES_5_TO_9, GRADE_10])
