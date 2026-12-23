/**
 * Geschichte K6 LB2 + LB3 densification (Sachsen Gym, lplanid=65).
 * Original German; Schüler-Fachwissen (kein Lehrplan-Meta); K6 LB2/LB3 freigegeben.
 * Quality: Distraktoren gleicher LB; Weniger Lücken; Chronologie ohne Spoiler;
 * TF→MC/Decision; verbleibende Gaps erschließbar.
 */
import type { BioBank } from './biologieBank'
import { geschichteReleasedBankGenerate } from './geschichteBank'
import type { Topic } from './types'

const fact = (
  concept: string,
  prompt: string,
  answer: string,
  wrong: [string, string, string],
  explanation: string,
  wissen: string,
  gap?: string,
  gapAccepted?: string[],
) => ({
  concept,
  prompt,
  answer,
  wrong,
  explanation,
  wissen,
  ...(gap && gapAccepted?.length ? { gap, gapAccepted } : {}),
})

const pair = (concept: string, term: string, meaning: string, wissen: string) => ({
  concept, term, meaning, wissen,
})

const sort = (
  concept: string,
  question: string,
  labels: string[],
  explanation: string,
  wissen: string,
) => ({ concept, question, labels, explanation, wissen })

const causeEffect = (cause: string, effect: string, wissen: string) => ({ cause, effect, wissen })

const source = (
  concept: string,
  question: string,
  sourceText: string,
  sourceLabel: string,
  correct: string,
  wrong: [string, string, string],
  explanation: string,
  wissen: string,
) => ({ concept, question, sourceText, sourceLabel, correct, wrong, explanation, wissen })

const k6Lb2Frankenreich: BioBank = {
  quelle: "Wikipedia: Frankenreich",
  url: "https://de.wikipedia.org/wiki/Frankenreich",
  conceptPrefix: "ge:k6:frankenreich",
  facts: [
    fact("voelkerwanderung", "Was meint die Völkerwanderung grob?", "Wanderungen vieler Völker in der Spätantike", ["Pilgerfahrten der Christen nach Jerusalem", "Umzug deutscher Siedler östlich der Elbe", "Flucht der Bauern in die neuen Städte"], "Viele Gruppen suchten neues Land und Sicherheit.", "Viele Gruppen suchten neues Land und Sicherheit. Großräumige Wanderungsbewegungen spätantiker Völker veränderten die politische Landkarte Europas. Daraus entstanden neue Herrschaftsräume — darunter das Frankenreich."),
    fact("franken", "Wer waren die Franken?", "Germanen, die ein Großreich gründeten", ["Römer, die aus Italien nach Norden zogen", "Slawen, die östlich der Elbe siedelten", "Araber, die aus Spanien einwanderten"], "Die Franken wurden zu einer prägenden Macht.", "Die Franken wurden zu einer prägenden Macht. Aus mehreren Gruppen entstand ein großes Reich in West- und Mitteleuropa. Karl der Große führte es zu einer Blüte."),
    fact("karl", "Wofür ist Karl der Große besonders bekannt?", "Für sein Großreich und die Kaiserkrönung", ["Für die Teilung des Reiches in Verdun", "Für den Gang nach Canossa zum Papst", "Für den Aufruf zum Ersten Kreuzzug"], "Er einte große Gebiete und förderte Kirche und Bildung.", "Karl der Große (reg. 768–814) einte große Gebiete und förderte Kirche und Bildung. Die Kaiserkrönung 800 und die karolingische Renaissance prägen sein Bild. Spätere Teilungen (Verdun) kamen erst unter seinen Enkeln."),
    fact("kaiser", "Wann wurde Karl der Große zum Kaiser gekrönt?", "Im Jahr 800 in Rom", ["Im Jahr 843 in Verdun", "Im Jahr 962 in Rom", "Im Jahr 768 in Aachen"], "Die Kaiserwürde verband Herrschaft und christliche Legitimation.", "Am Weihnachtstag 800 krönte Papst Leo III. Karl in Rom zum Kaiser. Die Würde verband weltliche Macht und christliche Legitimation. Das mittelalterliche Kaisertum knüpfte daran an."),
    fact("verwaltung", "Wie sicherte Karl Herrschaft über weite Gebiete?", "Durch Grafen, Königsboten und Erlasse", ["Durch Kurfürsten, Reichstage und Städte", "Durch Zünfte, Räte und Marktrechte", "Durch Mönche, Äbte und Klosterregeln"], "Königsboten kontrollierten die Grafschaften.", "Grafen verwalteten Bezirke vor Ort. Missi dominici (Königsboten) prüften Recht und Treue. Kapitularien regelten Verwaltung und Kirche schriftlich."),
    fact("bildung", "Was förderte die karolingische Renaissance?", "Bildung, Schrift und Kirchenreform", ["Fernhandel, Zünfte und Stadtrechte", "Burgenbau, Turniere und Minnesang", "Kreuzzüge, Ritterorden und Ablass"], "Kloster- und Hofschulen gewannen an Bedeutung.", "Karl förderte Schulen an Hof und Klöstern. Die karolingische Minuskel und Textpflege stärkten Schriftkultur. Kirchliche Reform sollte Glauben und Ordnung sichern."),
    fact("mission", "Welche Rolle spielte Mission im Frankenreich?", "Sie stützte den Ausbau der Herrschaft", ["Sie wurde vom König streng verboten", "Sie richtete sich allein an die Römer", "Sie ersetzte die Arbeit der Grafen"], "Missionare und Herrscher wirkten oft zusammen.", "Missionare und Herrscher wirkten oft zusammen. Christianisierung und Reichsausbau griffen ineinander — etwa bei den Sachsenkriegen. Kirche und Herrschaft stützten sich gegenseitig."),
    fact("erbe", "Welche langfristige Folge hatte das Frankenreich?", "Aus ihm entstanden spätere Reiche", ["Aus ihm ging die Antike hervor", "Es blieb dauerhaft ein Gesamtreich", "Es beendete das Kaisertum im Westen"], "Nachfolgerreiche und das spätere Kaisertum knüpften an karolingische Ordnung an.", "Nachfolgerreiche und das spätere Kaisertum knüpften an karolingische Ordnung an. Verwaltung, Kirche und Kaisertum wirkten als Vorbilder weiter. Verdun teilte das Erbe politisch."),
    fact("aachen", "Warum war Aachen wichtig?", "Es war eine bevorzugte Residenz Karls", ["Es war der Sitz des Papstes unter Karl", "Dort teilten die Enkel 843 das Reich", "Dort wurde Karl 800 zum Kaiser gekrönt"], "Karl hielt dort Hof und förderte Kultur.", "Karl hielt in Aachen Hof und ließ die Pfalzkapelle errichten. Die Stadt wurde Zentrum von Herrschaft, Liturgie und Bildung. Später knüpften deutsche Könige symbolisch daran an."),
    fact("einheit", "Was kennzeichnete die Blüte unter Karl?", "Große Herrschaft und kultureller Aufschwung", ["Teilung des Reiches unter drei Königen", "Machtverlust des Königs an die Städte", "Trennung des Königs von der Kirche"], "Macht, Kirche und Bildung wirkten zusammen.", "Macht, Kirche und Bildung wirkten zusammen. Weite Herrschaft, Kapitularien und Schulen trugen die Blüte. Nach Karls Tod zerfiel die Einheit unter den Erben."),
    fact("sachsenkriege", "Was waren die Sachsenkriege Karls?", "Lange Kämpfe zur Unterwerfung der Sachsen", ["Kurzer Streit um das Erbe seiner Enkel", "Abwehr sächsischer Ritter vor Jerusalem", "Aufstand der Städte gegen die Sachsen"], "Herrschaft und Mission griffen hier besonders eng ineinander.", "Über Jahrzehnte kämpfte Karl gegen sächsische Gruppen. Unterwerfung, Geiselstellung und Taufe sollten das Gebiet in das Frankenreich integrieren. Die Kriege zeigen, wie hart Herrschaftsausbau und Christianisierung verbunden sein konnten."),
    fact("kapitularien", "Was waren Kapitularien?", "Königliche Verordnungen in Kapiteln", ["Abgaben der Bauern an ihre Grundherren", "Treueeide der Vasallen auf den König", "Kirchen neben der Pfalz des Königs"], "Schriftliche Herrschaft ergänzte den Königshof.", "Kapitularien regelten Themen von Gericht über Kirche bis zu Maßen und Münzen. Sie zeigen, wie Karl Herrschaft schriftlich zu steuern suchte. Grafen und Missi sollten sie umsetzen."),
    fact("hofschule", "Warum förderte Karl Gelehrte am Hof?", "Für bessere Bildung und Verwaltung", ["Für den Aufbau städtischer Zünfte", "Für die Trennung von Reich und Kirche", "Für die Vorbereitung der Kreuzzüge"], "Alkuin und andere Gelehrte prägten die Hofkultur.", "Gelehrte wie Alkuin arbeiteten an Schulen, Texten und Reformen. Bessere Bildung sollte Klerus und Verwaltung stärken. So entstand die karolingische Renaissance."),
    fact("krone-bedeutung", "Was bedeutete die Kaiserkrönung 800 politisch?", "Karl stand in der Nachfolge römischer Kaiser", ["Karl wurde Nachfolger des Papstes in Rom", "Karl teilte seine Macht mit den Enkeln", "Karl gründete das Kaisertum der Ottonen"], "Papst und König handelten in einem spannungsreichen Bündnis.", "Die Krönung band Karl an Rom und die Kirche. Sie hob ihn über andere Könige hinaus und prägte das mittelalterliche Kaisertum. Zugleich blieb unklar, wer Kaiserwürde „vergeben“ durfte — Papst oder Herrscher."),
    fact("nachfolge", "Was geschah nach Karls Tod mit dem Frankenreich?", "Unter den Enkeln wurde es geteilt", ["Es fiel sofort an den Papst in Rom", "Es ging direkt an Otto I. über", "Es blieb dauerhaft in einer Hand"], "Erbteilung war im Frankenreich üblich.", "Ludwig der Fromme erbte zunächst das Gesamtreich. Streit unter den Söhnen und der Vertrag von Verdun (843) führten zu West-, Mittel- und Ostfranken. Einheit unter Karl war also nicht dauerhaft."),
    fact("dec-t1", "In welchem Jahr wurde Karl der Große in Rom zum Kaiser gekrönt?", "800", ["843", "962", "1095"], "Die Kaiserkrönung verband weltliche Macht und christliche Legitimation.", "Die Kaiserkrönung 800 markiert einen Höhepunkt des Frankenreichs. Papst Leo III. krönte Karl in Rom. Das Ereignis prägte das mittelalterliche Kaisertum."),
    fact("dec-t2", "Welche langfristige Folge hatte das Frankenreich für Europa?", "Daraus gingen spätere Reiche hervor", ["Daraus entstand die römische Republik", "Europa blieb ein einziges Königreich", "Die Kirche verlor dauerhaft ihre Macht"], "Nachfolgestaaten knüpften an karolingische Ordnung an.", "Nachfolgestaaten knüpften an karolingische Ordnung an. Kaisertum, Kirche und Verwaltung wirkten weiter. Verdun teilte das politische Erbe."),
    fact("dec-t3", "Womit sicherte Karl die Kontrolle über ferne Grafschaften?", "Mit Königsboten", ["Mit Ritterorden", "Mit Stadträten", "Mit Kurfürsten"], "Königsboten prüften Recht und Treue vor Ort.", "Missi dominici reisten in die Grafschaften und kontrollierten Amtsträger. Zusammen mit Kapitularien sicherten sie königliche Aufsicht. So wurde Herrschaft über weite Räume möglich."),
  ],
  pairs: [
    pair("p1", "Karl der Große", "Frankenkönig und Kaiser ab 800", "Prägte Reichsordnung, Kirche und Bildung. Die Kaiserkrönung band Herrschaft an christliche Legitimation."),
    pair("p2", "Völkerwanderung", "Spätantike Wanderungsbewegungen", "Veränderte Europas Landkarte und schuf Raum für neue Reiche wie das der Franken."),
    pair("p3", "Missi dominici", "Königsboten zur Kontrolle", "Prüften Grafschaften auf Recht und Treue und sicherten Karls Herrschaft vor Ort."),
    pair("p4", "Aachen", "Wichtige Residenz Karls", "Zentrum von Hof, Pfalzkapelle und karolingischer Bildung."),
    pair("p5", "Kapitularien", "Königliche Verordnungen", "Schriftliche Regeln zu Recht, Kirche und Verwaltung im Frankenreich."),
    pair("p6", "Karolingische Renaissance", "Bildung und Schriftkultur unter Karl", "Hof- und Klosterschulen, Textpflege und kirchliche Reform."),
  ],
  sorts: [
    sort("zeit", "Ordne chronologisch (früh → spät):", ["Völkerwanderung (spätantik)","Kaiserkrönung Karls des Großen","Vertrag von Verdun"], "Zuerst die Wanderungsbewegungen, dann die Kaiserkrönung Karls (800), schließlich der Vertrag von Verdun (843).", "Die Franken stiegen von kleinen Verbänden am Niederrhein zur führenden Macht in Westeuropa auf. Dabei spielte ihr Bündnis mit der römischen Kirche eine wichtige Rolle."),
  ],
  causeEffects: [
    causeEffect("Herrschaft über weite Gebiete", "Grafen und Königsboten zur Kontrolle nötig", "Weite Räume erfordern lokale Amtsträger und Aufsicht — sonst zerfällt königliche Macht."),
    causeEffect("Kaiserkrönung 800", "Christliche Legitimation königlicher Macht", "Die Krönung band Karl an Rom und hob ihn über andere Könige hinaus."),
    causeEffect("Förderung von Schulen und Schrift", "Karolingische Renaissance", "Bildung stärkte Klerus, Liturgie und Verwaltung."),
    causeEffect("Sachsenkriege", "Unterwerfung und Christianisierung der Sachsen", "Herrschaftsausbau und Mission verliefen hier oft gewaltsam."),
  ],
  sources: [
    source("src1", "Was betont die Quelle vor allem?", "„Der König sandte Vertrauensleute in die Grafschaften, damit Recht und Treue gewahrt bleiben.“", "Erfundener Beispieltext (karolingische Verwaltung)", "Kontrolle der Herrschaft durch Königsboten", ["Die Grafschaften sollen sich selbst verwalten", "Der König will das Reich unter Söhnen teilen", "Die Kirche soll an der Stelle des Königs richten"] as [string, string, string], "Missi dominici sicherten königliche Aufsicht.", "Missi dominici sicherten königliche Aufsicht. Sie prüften in den Grafschaften, ob die Anordnungen des Königs befolgt wurden."),
  ],
}

const k6Lb2Reichsbildung: BioBank = {
  quelle: "Wikipedia: Vertrag von Verdun",
  url: "https://de.wikipedia.org/wiki/Vertrag_von_Verdun",
  conceptPrefix: "ge:k6:reichsbildung",
  facts: [
    fact("teilung", "Was geschah nach Karls Tod langfristig mit dem Frankenreich?", "Es zerfiel in Nachfolgereiche", ["Es wurde zum Kirchenstaat", "Es blieb ein einziges Reich", "Es fiel an das Ostreich Byzanz"], "Erbteilung war im Frankenreich üblich.", "Erbteilung war im Frankenreich üblich. Unter Ludwig dem Frommen gab es noch Gesamtherrschaft, unter den Enkeln folgten Teilungen. Verdun 843 ist das bekannteste Beispiel."),
    fact("verdun", "Wofür steht der Vertrag von Verdun (843)?", "Für die Teilung unter Karls Enkeln", ["Für die Kaiserkrönung Karls in Rom", "Für das Ende des Investiturstreits", "Für die Wahl Ottos I. zum König"], "Drei Teile entstanden und prägten spätere Grenzen.", "In Verdun einigten sich Ludwig der Deutsche, Karl der Kahle und Lothar I. auf eine Dreiteilung. West-, Mittel- und Ostfranken entstanden. Die Teilung prägte spätere europäische Herrschaftsräume.", "Der Vertrag von ___ (843) teilte das Frankenreich.", ["Verdun"]),
    fact("enkel", "Wer waren die drei Vertragspartner von Verdun?", "Lothar I., Ludwig der Deutsche und Karl der Kahle", ["Karl der Große, Ludwig der Fromme und Pippin", "Otto I., Heinrich IV. und Friedrich Barbarossa", "Chlodwig, Pippin der Jüngere und Karl Martell"], "Die Brüder beendeten einen Erbstreit.", "Nach dem Tod Ludwigs des Frommen stritten die Söhne ums Erbe. Verdun regelte die Aufteilung unter den drei überlebenden Brüdern. Jeder erhielt einen Großraum."),
    fact("west", "Welcher Nachfolgeraum lag im Westen?", "Das Westfrankenreich, Vorläufer Frankreichs", ["Das Ostfrankenreich, Vorläufer Deutschlands", "Das Mittelreich Lothars mit Italien", "Das Reich der Sachsen östlich der Elbe"], "Westfranken wurde Grundlage späterer französischer Herrschaft.", "Karl der Kahle erhielt den Westen. Aus dem westfränkischen Reich entwickelte sich langfristig Frankreich. Sprache und Herrschaft trennten sich allmählich vom Osten."),
    fact("ost", "Welcher Nachfolgeraum lag im Osten?", "Das Ostfrankenreich, Vorläufer Deutschlands", ["Das Westfrankenreich, Vorläufer Frankreichs", "Das Mittelreich Lothars mit Italien", "Das Byzantinische Reich mit Konstantinopel"], "Ostfranken wurde wichtig für das spätere Reich.", "Der Enkel Ludwig, später „der Deutsche“ genannt, erhielt den Osten. Aus dem ostfränkischen Reich entwickelte sich später das römisch-deutsche Königtum. Verdun ist darum ein Schlüsseldatum der Staatenbildung."),
    fact("mitte", "Was wurde aus dem mittleren Teil?", "Er zerfiel rasch und blieb umkämpft", ["Er wurde zum mächtigsten Teilreich", "Er blieb ungeteilt beim Kaiserhaus", "Er fiel sofort an den Papst in Rom"], "Das Mittelreich war schwer zu halten.", "Lothar I. erhielt ein Mittelreich von der Nordsee bis Italien. Nur dessen nördlicher Teil hieß später nach seinem Sohn Lothar II. Lotharingien. Es war geografisch schwer zu verteidigen und zerfiel rasch. Seine Gebiete wurden später zwischen West und Ost umkämpft."),
    fact("lotharingien", "Was meint Lotharingien?", "Den Nordteil des Mittelreichs", ["Den Westteil des Frankenreichs", "Das Land östlich des Rheins", "Den Kirchenstaat in Italien"], "Der Name erinnert an Lothar II.", "Lotharingien hieß der nördliche Teil des Mittelreichs, den Lothar II., ein Sohn Lothars I., 855 erhielt. Er wurde später geteilt und umkämpft. Bis heute klingt der Name in „Lothringen“ nach."),
    fact("staaten", "Was meint Staatenbildung auf dem Boden des Frankenreichs?", "Aus den Teilen wurden neue Herrschaften", ["Die Teile schlossen sich wieder zusammen", "Die Könige gaben alle Macht an die Kirche", "Die Franken kehrten zum Wanderleben zurück"], "Teilung und lokale Macht schufen neue politische Einheiten.", "Aus West- und Ostfranken wuchsen langfristig Frankreich und das römisch-deutsche Reich. Verdun zeigt, wie aus Erbteilung politische Räume entstehen. Karten machen das sichtbar."),
    fact("karte", "Warum helfen Geschichtskarten bei Reichsteilungen?", "Sie machen Grenzverschiebungen sichtbar", ["Sie nennen die Gründe für jeden Streit", "Sie zeigen den Alltag der Bauern genau", "Sie geben die Verträge im Wortlaut wieder"], "Karten zeigen, wo west-, mittel- und ostfränkische Räume lagen.", "Karten zeigen, wo west-, mittel- und ostfränkische Räume lagen. Ohne Raumbezug bleiben Erbteilungen abstrakt. Besonders das Mittelreich wird erst auf der Karte verständlich."),
    fact("kontinuitaet", "Was blieb trotz Teilung oft erhalten?", "Christentum und lateinische Schrift", ["Ein gemeinsamer König für alle Teile", "Die feste Grenze des Gesamtreichs", "Ein einheitliches Heer aller Enkel"], "Kulturelle Kontinuität überdauerte politische Brüche.", "Kirche, Adel und lateinische Schriftkultur überdauerten die Teilung. Politische Grenzen änderten sich, kulturelle Grundlagen blieben verwandt. Darum wirkt das Frankenreich über Verdun hinaus."),
    fact("konflikt", "Welche Folge hatten Erbteilungen oft?", "Streit um Grenzen und Ansprüche", ["Stärkere Macht eines Gesamtkönigs", "Dauerhaften Frieden unter den Erben", "Wahl der Könige durch das Volk"], "Teilungen erzeugten Rivalität unter Herrschern.", "Teilungen erzeugten Rivalität unter Herrschern. Besonders um Lotharingien gab es lange Streit. Staatenbildung war kein friedlicher Plan, sondern Ergebnis von Konflikt und Kompromiss."),
    fact("vorverdun", "Was ging dem Vertrag von Verdun voraus?", "Bürgerkrieg unter Ludwigs Söhnen", ["Der Streit um die Investitur", "Die Kaiserkrönung Ottos I. in Rom", "Der Aufruf zum Ersten Kreuzzug"], "Verdun beendete einen offenen Machtkampf.", "Nach Ludwigs Tod kämpften die Brüder um Anteile. Schlachten und Bündnisse gingen dem Vertrag voraus. Verdun war ein Friedens- und Teilungskompromiss."),
    fact("bedeutung", "Warum gilt Verdun als Schlüsselereignis der europäischen Geschichte?", "Die Teilung wies auf spätere Reiche voraus", ["Der Vertrag vereinte das Reich wieder dauerhaft", "Der Papst erhielt die Herrschaft über Europa", "Die Enkel schafften das Königtum gemeinsam ab"], "West und Ost entwickelten sich danach unterschiedlich.", "Verdun markiert den Übergang von karolingischer Einheit zu getrennten Herrschaftsräumen. Frankreich und das deutsche Königtum haben hier eine wichtige Wurzel. Darum steht der Vertrag in vielen Schulbüchern zentral."),
    fact("dec-t1", "Welcher Vertrag teilte 843 das Frankenreich unter Karls Enkeln?", "Der Vertrag von Verdun", ["Der Vertrag von Meerssen", "Das Wormser Konkordat", "Der Vertrag von Ribemont"], "Die Teilung schuf west-, mittel- und ostfränkische Räume.", "Die Teilung schuf west-, mittel- und ostfränkische Räume. Sie prägte spätere europäische Staaten. Karten helfen, das zu verstehen."),
    fact("dec-t2", "Welche Folge hatten Erbteilungen nach Karl dem Großen?", "West-, Mittel- und Ostreich entstanden", ["Ein gemeinsames Kaiserreich blieb bestehen", "Freie Städte lösten die Könige ab", "Das Reich fiel an die Kirche in Rom"], "Verdun ist ein zentrales Beispiel für Erbteilung.", "Verdun ist ein zentrales Beispiel für Erbteilung. Erbteilungen führten zu Nachfolgereichen. Aus ihnen wuchsen langfristig europäische Staaten."),
    fact("dec-t3", "Wer erhielt bei Verdun ungefähr den Osten?", "Ludwig der Deutsche", ["Karl der Kahle", "Lothar I.", "Pippin von Aquitanien"], "Ostfranken wurde Vorläufer späterer deutscher Herrschaft.", "Der Enkel Ludwig, später „der Deutsche“ genannt, erhielt den Osten. Karl der Kahle den Westen, Lothar das Mittelreich. Die Namen helfen, die Karte zu lesen."),
  ],
  pairs: [
    pair("p1", "Verdun 843", "Bedeutende Reichsteilung", "Drei Teile unter Karls Enkeln — West-, Mittel- und Ostfranken."),
    pair("p2", "Westfranken", "Vorläufer Frankreichs", "Westlicher Nachfolgeraum unter Karl dem Kahlen."),
    pair("p3", "Ostfranken", "Vorläufer deutscher Herrschaft", "Östlicher Nachfolgeraum unter Ludwig dem Deutschen."),
    pair("p4", "Lotharingien", "Nordteil des Mittelreichs", "Er fiel 855 an Lothar II. und war später zwischen West und Ost umkämpft."),
    pair("p5", "Geschichtskarte", "Räumliche Darstellung von Wandel", "Macht Teilungen und Grenzverschiebungen sichtbar."),
  ],
  sorts: [
    sort("folge", "Ordne die Schritte in die richtige Reihenfolge:", ["Weite Herrschaft unter Karl","Reichsteilung (z. B. Verdun)","Dauerhafte Nachfolgestaaten"], "Zuerst karolingische Einheit, dann Teilung, schließlich neue Herrschaftsräume.", "Im Frankenreich galt Herrschaft als vererbbarer Besitz, den mehrere Söhne unter sich aufteilen konnten. Deshalb veränderten Todesfälle im Königshaus immer wieder die Landkarte."),
  ],
  causeEffects: [
    causeEffect("Erbteilung des Frankenreichs", "Entstehung west- und ostfränkischer Räume", "Erbteilung führt zu getrennten Herrschaftsräumen mit eigener Entwicklung."),
    causeEffect("Zerfall des Mittelreichs", "Grenzkonflikte und Machtverschiebungen", "Lotharingien wurde zwischen West und Ost umkämpft."),
    causeEffect("Nutzung von Geschichtskarten", "Teilungen räumlich nachvollziehbar", "Ohne Karte bleiben Verdun und Lotharingien abstrakt."),
    causeEffect("Vertrag von Verdun 843", "Politische Vorzeichnung späterer Staaten", "West- und Ostfranken wurden Wurzeln Frankreichs und des deutschen Königtums."),
  ],
}

const k6Lb2Missionierung: BioBank = {
  quelle: "Wikipedia: Christianisierung",
  url: "https://de.wikipedia.org/wiki/Christianisierung",
  conceptPrefix: "ge:k6:missionierung",
  facts: [
    fact("mission", "Was bedeutet Missionierung im Mittelalter?", "Verbreitung des christlichen Glaubens", ["Besiedlung und Rodung neuer Gebiete", "Vergabe von Land gegen Treue und Dienst", "Einsetzung von Bischöfen durch den König"], "Missionare predigten und tauften.", "Missionare predigten und tauften. Bonifatius wirkte im 8. Jahrhundert in Hessen und Thüringen und wurde 754 in Friesland getötet.", "Missionierung meint die Verbreitung des christlichen ___.", ["Glaubens"]),
    fact("taufe", "Warum war die Taufe zentral?", "Sie nahm in die Gemeinschaft der Christen auf", ["Sie machte jeden Getauften zu einem Mönch", "Sie befreite die Bauern von allen Abgaben", "Sie verlieh das Recht, den König zu wählen"], "Herrscher förderten oft Massentaufen.", "Herrscher förderten oft Massentaufen. Mit dem Wasserritus war meist ein öffentliches Bekenntnis verbunden, bei dem man den alten Göttern abschwor."),
    fact("herrscher", "Wie hingen Mission und Herrschaft zusammen?", "Der Glaube stützte die Macht der Herrscher", ["Herrscher hielten Glauben und Macht getrennt", "Herrscher untersagten den Bau von Kirchen", "Missionare lehnten jeden Schutz der Könige ab"], "Bekehrung konnte Herrschaft festigen.", "Bekehrung konnte Herrschaft festigen. Unter Karl dem Großen drohte die Sachsengesetzgebung um 782 sogar die Todesstrafe für die Verweigerung neuer kirchlicher Gebote an."),
    fact("kloster", "Welche Rolle spielten Klöster bei der Mission?", "Stützpunkte für Predigt und Bildung", ["Festungen für die Heere der Grafen", "Märkte für den Handel der Städte", "Pfalzen für die Hoftage der Könige"], "Mönche wirkten als Missionare und Kulturträger.", "Mönche wirkten als Missionare und Kulturträger. Fulda, 744 auf Anregung von Bonifatius gegründet, entwickelte sich zu einem bedeutenden Ausgangsort dieser Arbeit."),
    fact("heidnisch", "Was geschah mit vorchristlichen Bräuchen oft?", "Sie wurden verdrängt oder umgedeutet", ["Sie wurden von der Kirche vorgeschrieben", "Sie blieben alle unverändert bestehen", "Sie verschwanden schon am Tag der Taufe"], "Synkretismus und Konflikt kamen vor.", "Synkretismus und Konflikt kamen vor. Papst Gregor I. riet um 600, heidnische Tempel nicht zu zerstören, sondern für den christlichen Kult zu weihen."),
    fact("bischof", "Warum waren Bistümer wichtig?", "Sie organisierten die Kirche vor Ort", ["Sie wählten allein den Kaiser", "Sie verwalteten alle Handwerke", "Sie ersetzten die Arbeit der Klöster"], "Bistümer gliederten christliche Landschaften.", "Bistümer gliederten christliche Landschaften. An ihrer Spitze stand jeweils ein Bischof, der Priester weihte und die Gemeinden seines Sprengels beaufsichtigte."),
    fact("gewalt", "War Missionierung immer friedlich?", "Nein, auch Zwang und Krieg kamen vor", ["Ja, sie beruhte stets auf Freiwilligkeit", "Ja, denn Könige mischten sich nie ein", "Nein, sie geschah nur durch Kriege"], "Glaubensausbreitung und Machtpolitik hingen oft zusammen.", "Glaubensausbreitung und Machtpolitik hingen oft zusammen. Friedliche Predigt und gewaltsame Bekehrung kamen beide vor."),
    fact("alltag", "Welche Langzeitfolge hatte Christianisierung für den Jahreslauf?", "Kirchliche Feste gliederten das Jahr", ["Die Ernte bestimmte keine Arbeit mehr", "Alle alten Bräuche verschwanden sofort", "Die Arbeit ruhte das halbe Jahr lang"], "Das Kirchenjahr strukturierte Zeit mit Festen und Fasten.", "Das Kirchenjahr strukturierte Zeit mit Festen und Fasten. Christliche Rituale prägten den Alltag der Menschen.", "Das ___ gliederte das Jahr mit Festen und Fastenzeiten.", ["Kirchenjahr"]),
    fact("sachsen", "Was geschah bei der Christianisierung im mitteldeutschen Raum?", "Menschen wurden getauft, Bistümer entstanden", ["Die Bewohner behielten ihren Glauben unbehelligt", "Missionare mieden das Gebiet östlich der Saale", "Die Kirche verzichtete dort auf eigene Bistümer"], "Bistümer und Mission prägten den Raum nachhaltig.", "Bistümer und Mission prägten den Raum nachhaltig. Kirchliche Organisation folgte der Ausbreitung des Glaubens."),
    fact("lehrplan", "Welche historische Entwicklung erklärt Missionierung?", "Die Ausbreitung des christlichen Glaubens", ["Den Aufstieg der Zünfte in den Städten", "Die Teilung des Reiches in Verdun", "Den Streit um die Wahl der Kurfürsten"], "Mission, Klöster und Bistümer formten Herrschaft und Alltag.", "Mission, Klöster und Bistümer formten Herrschaft und Alltag. Glaubensausbreitung und politische Ordnung griffen ineinander."),
    fact("dec-t1", "Wie konnte Missionierung mit Herrschaft zusammenhängen?", "Sie konnte mit Zwang und Krieg verbunden sein", ["Sie verlief stets friedlich und ganz freiwillig", "Sie wurde von den Königen meist unterbunden", "Sie blieb ohne jeden Schutz durch Herrscher"], "Glaubensausbreitung und Machtpolitik hingen oft zusammen.", "Glaubensausbreitung und Machtpolitik hingen oft zusammen. Frieden war nicht die einzige Form. Kritisches Urteil ist gefordert."),
    fact("dec-t2", "Was trug zentral zur Christianisierung bei?", "Missionare, Klöster und Bistümer", ["Zünfte, Märkte und Stadträte", "Turniere, Burgen und Ritter", "Kurfürsten, Reichstage und Städte"], "Missionare predigten; Klöster und Bistümer organisierten den Glauben räumlich.", "Missionare predigten; Klöster und Bistümer organisierten den Glauben räumlich. Mission war zentral für die Ausbreitung des Christentums.")
  ],
  pairs: [
    pair("p1", "Missionierung", "Verbreitung des Christentums", "Oft mit Herrschaft verknüpft."),
    pair("p2", "Taufe", "Aufnahme in die Glaubensgemeinschaft", "Zentraler ritueller Akt."),
    pair("p3", "Bistum", "Kirchlicher Verwaltungsbezirk", "Organisierte Seelsorge räumlich."),
    pair("p4", "Kloster", "Stützpunkt von Mission und Bildung", "Mönche als Kulturträger.")
  ],
  causeEffects: [
    causeEffect("Missionierung neuer Gebiete", "Christliche Organisation durch Bistümer und Klöster", "In den eroberten sächsischen Gebieten entstanden um 800 kirchliche Sitze wie Paderborn, Münster und Osnabrück."),
    causeEffect("Taufe großer Gruppen", "Zugehörigkeit zur christlichen Gemeinschaft", "Häufig ließ sich zuerst der Herrscher taufen, und sein Gefolge schloss sich an, wie beim Frankenkönig Chlodwig um 500."),
    causeEffect("Verbindung von Herrschaft und Glauben", "Legitimation politischer Macht", "Geistliche salbten Könige, und im Gegenzug schützten und beschenkten die Herrscher die Kirche.")
  ],
}

const k6Lb2Ostkolonisation: BioBank = {
  quelle: "Wikipedia: Deutsche Ostsiedlung",
  url: "https://de.wikipedia.org/wiki/Deutsche_Ostsiedlung",
  conceptPrefix: "ge:k6:ostkolonisation",
  facts: [
    fact("begriff", "Was meint Ostkolonisation / Ostsiedlung grob?", "Siedlung und Landesausbau nach Osten", ["Kriegszüge christlicher Heere nach Jerusalem", "Wanderungen der Völker in der Spätantike", "Handelsfahrten der Hanse über die Ostsee"], "Siedler, Herren und Klöster erschlossen neue Räume.", "Siedler, Herren und Klöster erschlossen neue Räume. Vom 12. bis ins 14. Jahrhundert entstanden östlich von Elbe und Saale zahlreiche neue Dörfer und Städte."),
    fact("motive", "Welche Motive trieben die Ostsiedlung an?", "Land, Herrschaft, Wirtschaft und Mission", ["Pilgerfahrt, Ablass und das Heilige Grab", "Flucht vor den Heeren Karls des Großen", "Suche nach Seewegen nach Indien und China"], "Fürsten lockten Siedler mit Rechten.", "Fürsten lockten Siedler mit Rechten. Zugleich wuchs die Bevölkerung im Westen, sodass dort gutes Ackerland knapper wurde."),
    fact("lokator", "Was war ein Lokator?", "Ein Organisator, der Siedler anwarb", ["Ein Bote, der für den König Recht sprach", "Ein Ritter, der als Vasall ein Lehen hielt", "Ein Kaufmann, der für die Hanse reiste"], "Lokatoren vermittelten zwischen Herrn und Siedlern.", "Lokatoren vermittelten zwischen Herrn und Siedlern. Zum Lohn erhielt er meist größeren Grundbesitz und oft das erbliche Amt des Dorfschulzen.", "Ein ___ warb Siedler und legte Dörfer an.", ["Lokator"]),
    fact("recht", "Welche Rolle spielte Siedlerrecht?", "Günstige Rechte lockten Menschen an", ["Strenge Frondienste hielten Siedler fern", "Siedler verloren dort jedes Eigentum", "Nur Adlige durften neues Land bebauen"], "Deutsches Recht oder ähnliche Formen wurden oft übertragen.", "Deutsches Recht oder ähnliche Formen wurden oft übertragen. Zugewanderte erhielten häufig steuerfreie Anfangsjahre, erbliche Höfe und feste, begrenzte Abgaben.", "Attraktive ___ lockten Siedler an.", ["Rechte"]),
    fact("stadt", "Welche Folgen hatte Ostsiedlung für Städte?", "Viele Städte wurden neu gegründet", ["Die meisten Märkte wurden verboten", "Städte verloren alle eigenen Rechte", "Städte entstanden nur noch an der Nordsee"], "Städte entstanden entlang von Handelswegen.", "Städte entstanden entlang von Handelswegen. Das Magdeburger Recht und das Lübecker Recht dienten vielen dieser Gemeinwesen als Vorbild."),
    fact("kloster", "Welche Rolle spielten Klöster?", "Sie rodeten Land und missionierten", ["Sie wählten die Könige im Osten", "Sie führten die Zünfte der Städte", "Sie lehnten jeden Landbesitz ab"], "Zisterzienser waren bekannt für Landesausbau.", "Zisterzienser waren bekannt für Landesausbau. Das sächsische Kloster Altzella bei Nossen, 1162 gestiftet, ist ein regionales Beispiel für diese Tätigkeit."),
    fact("bevoelkerung", "Wen betraf die Ostsiedlung?", "Zuziehende und schon ansässige Menschen", ["Ausschließlich die Zuwanderer aus dem Westen", "Vor allem die Stadtbewohner in Italien", "Allein die Ritter und ihre Gefolgsleute"], "Kontakt konnte Kooperation oder Konflikt bedeuten.", "Kontakt konnte Kooperation oder Konflikt bedeuten. In der Gegend zwischen Saale und Neiße lebten schon lange vorher slawische Gruppen, darunter die Sorben."),
    fact("kultur", "Welche kulturellen Folgen gab es?", "Sprache, Recht und Wirtschaft wandelten sich", ["Die Regionen blieben in allem unverändert", "Alle Zuwanderer übernahmen nur slawisches Recht", "Der Ackerbau wurde in den Regionen aufgegeben"], "Landschaften und Siedlungsformen wandelten sich.", "Landschaften und Siedlungsformen wandelten sich. Ortsnamen auf -itz oder -ow sowie neue Formen wie das Waldhufendorf zeigen diesen Wandel bis heute."),
    fact("urteil", "Warum braucht das Thema kritisches Urteil?", "Es brachte Chancen und Konflikte zugleich", ["Es gibt darüber keinerlei Quellen mehr", "Es verlief überall vollkommen friedlich", "Es brachte allen Beteiligten nur Nachteile"], "Nicht nur „Erfolg“, sondern auch Folgen für Ansässige zählen.", "Nicht nur „Erfolg“, sondern auch Folgen für Ansässige zählen. Ältere nationalistische Deutungen als „deutscher Drang nach Osten“ gelten in der Forschung als überholt."),
    fact("lehrplan", "Welche historische Entwicklung gehört zur Ostsiedlung?", "Rodung, neue Dörfer und neue Städte", ["Teilung des Frankenreichs in Verdun", "Streit um die Einsetzung der Bischöfe", "Zerfall der römischen Republik"], "Siedler, Herren und Klöster erschlossen neue Räume nach Osten.", "Siedler, Herren und Klöster erschlossen neue Räume nach Osten. Neben Missionierung prägte das die Siedlungslandschaft."),
    fact("dec-t1", "Was meint Ostkolonisation / Ostsiedlung?", "Landesausbau und Siedlung im Osten", ["Eroberung Italiens durch die Kaiser", "Aufteilung des Reichs unter drei Erben", "Pilgerfahrten ins Heilige Land"], "Siedler, Herren und Klöster erschlossen neue Räume.", "Siedler, Herren und Klöster erschlossen neue Räume. Rechte lockten Zuwanderer. Das Thema gehört zur Reichsstruktur."),
    fact("dec-t2", "Wen betraf die Ostsiedlung außer den Zuwanderern?", "Die dort bereits lebende Bevölkerung", ["Vor allem die Kaufleute in Italien", "Allein die Mönche im Frankenreich", "Niemanden, das Land war menschenleer"], "Kooperation und Konflikt mit Ansässigen kamen vor.", "Kooperation und Konflikt mit Ansässigen kamen vor. Bereits ansässige Gruppen waren mitbetroffen. Kritisches Urteil ist nötig.")
  ],
  pairs: [
    pair("p1", "Ostsiedlung", "Mittelalterlicher Landesausbau nach Osten", "Siedler und Herren erschlossen Raum."),
    pair("p2", "Lokator", "Organisator von Siedlungen", "Warb Siedler an."),
    pair("p3", "Zisterzienser", "Orden mit starkem Landesausbau", "Klöster als Wirtschaftszentren."),
    pair("p4", "Stadtrecht", "Rechtliche Ordnung neuer Städte", "Lockte Handwerk und Handel.")
  ],
  causeEffects: [
    causeEffect("Lockende Siedlerrechte", "Zuzug von Bauern und Handwerkern", "Werber zogen durch dicht besiedelte Gegenden wie Flandern, Franken und Westfalen."),
    causeEffect("Klösterlicher Landesausbau", "Wirtschaftliche Erschließung neuer Gebiete", "Mönche und Laienbrüder rodeten Wald, entwässerten Sümpfe und legten Wirtschaftshöfe an."),
    causeEffect("Stadtneugründungen", "Wachstum von Markt und Handwerk", "Planmäßig angelegte Orte erkennt man oft noch am rechteckigen Platz und am regelmäßigen Straßennetz.")
  ],
}

const k6Lb2HeiligesReich: BioBank = {
  quelle: "Wikipedia: Heiliges Römisches Reich",
  url: "https://de.wikipedia.org/wiki/Heiliges_R%C3%B6misches_Reich",
  conceptPrefix: "ge:k6:heiliges-reich",
  facts: [
    fact("name", "Was war das Heilige Römische Reich?", "Ein Herrschaftsverband in Mitteleuropa", ["Ein Staat mit fester Hauptstadt Rom", "Die Fortsetzung der römischen Republik", "Ein Bund freier Handelsstädte an der See"], "Es verband Kaisertum und viele Territorien.", "Es verband Kaisertum und viele Territorien. Seit dem späten 15. Jahrhundert wurde zunehmend der Zusatz „Deutscher Nation“ verwendet."),
    fact("kaiser", "Wer stand symbolisch an der Spitze?", "Der römisch-deutsche Kaiser", ["Der Erzbischof von Mainz", "Der König von Frankreich", "Der Herzog von Sachsen"], "Kaiserwürde war prestigeträchtig, Macht oft begrenzt.", "Kaiserwürde war prestigeträchtig, Macht oft begrenzt. Die Krönung durch den Papst wurde letztmals 1530 an Karl V. vollzogen.", "An der Spitze stand der ___.", ["Kaiser"]),
    fact("wahl", "Wie wurde der König/Kaiser oft bestimmt?", "Durch die Wahl der Kurfürsten", ["Durch Ernennung des Vorgängers allein", "Durch die Abstimmung aller Stadtbürger", "Durch Los unter den Bischöfen"], "Wahlrecht der Kurfürsten prägte die Verfassung.", "Wahlrecht der Kurfürsten prägte die Verfassung. Die Goldene Bulle von 1356 legte sieben Berechtigte und den Ablauf in Frankfurt am Main verbindlich fest."),
    fact("territorien", "Wie war das Reich intern strukturiert?", "Aus vielen Fürsten- und Stadtherrschaften", ["Aus gleich großen Provinzen mit Statthaltern", "Aus drei Teilreichen der Enkel Karls", "Aus Grafschaften, die alle dem Papst gehörten"], "Macht war dezentral und gestuft.", "Macht war dezentral und gestuft. Neben Herzogtümern und Grafschaften gab es geistliche Territorien und Reichsstädte wie Nürnberg."),
    fact("spaet", "Was kennzeichnet das Spätmittelalter grob?", "Krisen und wachsende Städte", ["Völkerwanderung und Reichsgründung", "Kaiserkrönung Karls und Mission", "Ende der Städte und des Handels"], "Pest, Kriege und wirtschaftliche Umbrüche wirkten.", "Pest, Kriege und wirtschaftliche Umbrüche wirkten. Die Pestwelle von 1347 bis 1352 kostete in Europa ungefähr ein Drittel der Menschen das Leben."),
    fact("recht", "Welche Rolle spielte Recht im Reich?", "Landfrieden und Privilegien ordneten Macht", ["Ein einheitliches Gesetzbuch galt für alle gleich", "Allein der Wille des Kaisers galt als Recht", "Stände und Städte besaßen keinerlei Rechte"], "Rechtliche Ordnung war fragmentiert, aber wichtig.", "Rechtliche Ordnung war fragmentiert, aber wichtig. Der Ewige Landfriede von 1495 verbot die Fehde und schuf mit dem Reichskammergericht ein oberstes Gericht."),
    fact("kirche", "Wie war das Reich mit der Kirche verbunden?", "Eng, auch durch geistliche Fürsten", ["Kaum, Bischöfe hatten keine Macht", "Gar nicht, beides war streng getrennt", "Nur dadurch, dass der Papst Kaiser war"], "Bischöfe konnten zugleich Landesherren sein.", "Bischöfe konnten zugleich Landesherren sein. Drei der sieben Königswähler waren die Erzbischöfe von Mainz, Köln und Trier.", "Geistliche Fürsten und christliche ___ prägten das Reich.", ["Legitimation"]),
    fact("grenze", "Warum ist „Reich“ hier kein moderner Nationalstaat?", "Es beruhte auf Herrschaftsrechten, nicht auf Nation", ["Es hatte eine Hauptstadt mit zentraler Verwaltung", "Es wurde von einem gewählten Parlament regiert", "Es umfasste nur Menschen mit derselben Sprache"], "Mittelalterliche Herrschaft war personen- und rechtsbezogen.", "Mittelalterliche Herrschaft war personen- und rechtsbezogen. Es gab keine einheitliche Hauptstadt, und im Reich wurden viele verschiedene Sprachen gesprochen."),
    fact("sachsen", "Wie waren sächsische Fürsten mit dem Reich verbunden?", "Über die Kurwürde bei der Königswahl", ["Allein durch den Titel eines Grafen von Aachen", "Durch ein Bündnis als unabhängiges Königreich", "Durch das Recht, den Papst allein einzusetzen"], "Territoriale Herren trugen die gestufte Ordnung mit.", "Territoriale Herren trugen die gestufte Ordnung mit. Wahlrechte und Landesherrschaft banden Fürsten an das Kaisertum."),
    fact("lehrplan", "Was erklärt die Struktur des Heiligen Römischen Reichs?", "Eine gestufte Herrschaftsordnung", ["Eine strenge Herrschaft aus der Mitte", "Eine Verfassung mit gleichem Wahlrecht", "Ein Reich ohne Fürsten und Stände"], "Viele Territorien standen unter einem Kaiser mit begrenzter Zentralmacht.", "Viele Territorien standen unter einem Kaiser mit begrenzter Zentralmacht. Das unterscheidet das Reich klar vom modernen Nationalstaat."),
    fact("dec-t1", "Woraus bestand das Heilige Römische Reich vor allem?", "Aus vielen Territorien unter einem Kaiser", ["Aus einem Einheitsstaat mit einer Hauptstadt", "Aus den Besitzungen des Papstes in Italien", "Aus freien Städten ohne Fürsten und Kaiser"], "Macht war gestuft und dezentral.", "Macht war gestuft und dezentral. Kurfürsten wählten den König. Das unterscheidet es vom modernen Nationalstaat."),
    fact("dec-t2", "War das Heilige Römische Reich ein zentralistischer Nationalstaat?", "Nein, es bestand aus vielen Territorien", ["Ja, mit einer Verwaltung für das ganze Reich", "Ja, denn die Fürsten hatten keine Rechte", "Nein, es war eine Republik freier Bürger"], "Nation war kein mittelalterliches Ordnungsprinzip.", "Nation war kein mittelalterliches Ordnungsprinzip. Das Reich war ein Rechts- und Herrschaftsgefüge vieler Territorien.")
  ],
  pairs: [
    pair("p1", "Kaiser", "Symbolische Spitze des Reiches", "Macht oft durch Fürsten begrenzt."),
    pair("p2", "Kurfürst", "Fürst mit Königswahlrecht", "Prägte die Reichsverfassung."),
    pair("p3", "Territorium", "Landesherrschaft im Reichsgefüge", "Dezentrale Machtstruktur."),
    pair("p4", "Spätmittelalter", "Späte Phase mit Krisen und Wandel", "Städte und Strukturen verdichten sich.")
  ],
  sorts: [
    sort("ebenen", "Ordne die Herrschaftsebenen von oben nach unten (vereinfacht)", ["Kaiser","Fürsten / Kurfürsten","Lokale Herren und Städte"], "Symbolische Spitze, dann Territorialherren, dann lokale Ebene.", "Zum Reich gehörten Herrschaften ganz unterschiedlicher Größe, vom Kurfürstentum bis zum kleinen Rittergut. Rechte und Pflichten waren zwischen den Ebenen durch Herkommen und Verträge verteilt.")
  ],
  causeEffects: [
    causeEffect("Wahl durch Kurfürsten", "Kaiserliche Macht oft verhandelbar", "Kandidaten mussten den Wählern oft Zugeständnisse machen, seit 1519 schriftlich in einer Wahlkapitulation."),
    causeEffect("Viele Territorien", "Dezentrale Herrschaftsstruktur", "Fürsten erhoben Zölle, prägten Münzen und sprachen in ihren Ländern selbst Recht."),
    causeEffect("Geistliche Fürsten", "Verflechtung von Kirche und Herrschaft", "Der Erzbischof von Mainz leitete als Erzkanzler zugleich die Königswahl.")
  ],
}

const k6Lb2WeltlichGeistlich: BioBank = {
  quelle: "Wikipedia: Investiturstreit",
  url: "https://de.wikipedia.org/wiki/Investiturstreit",
  conceptPrefix: "ge:k6:weltlich-geistlich",
  facts: [
    fact("verflechtung", "Was meint Verflechtung weltlicher und geistlicher Macht?", "Herrscher und Kirche waren eng verbunden", ["Die Kirche blieb ohne Land und Herrschaft", "Herrscher mischten sich nie in Kirchenfragen", "Bischöfe durften nur in Klöstern leben"], "Bischöfe konnten Landesherren sein.", "Bischöfe konnten Landesherren sein. Schon die Herrscher aus der Familie der Ottonen gaben im 10. Jahrhundert Bischöfen weltliche Herrschaftsrechte."),
    fact("investitur", "Was war Investitur?", "Die Einsetzung eines Geistlichen ins Amt", ["Die Wahl des Königs durch die Kurfürsten", "Die Vergabe des Ritterschlags an Knappen", "Die Abgabe der Bauern an ihre Grundherren"], "Wer investierte, hatte großen Einfluss.", "Wer investierte, hatte großen Einfluss. Überreicht wurden dabei Ring und Stab als Zeichen der Amtsübertragung.", "Investitur meint die ___ eines Geistlichen.", ["Einsetzung"]),
    fact("streit", "Worum ging es im Investiturstreit grob?", "Wer die Bischöfe einsetzen darf", ["Wer den König wählen darf", "Wer die Zehntabgabe zahlen muss", "Wer ins Heilige Land ziehen darf"], "Beide Seiten beanspruchten Autorität.", "Beide Seiten beanspruchten Autorität. Heinrich IV. und Gregor VII. standen sich dabei gegenüber; 1122 brachte das Wormser Konkordat einen Ausgleich.", "Im Investiturstreit stritten Kaiser und ___ um Einsetzungsrecht.", ["Papst"]),
    fact("canossa", "Wofür steht „Gang nach Canossa“ symbolisch?", "Für die Buße Heinrichs IV. vor dem Papst", ["Für die Krönung Karls durch den Papst", "Für den Sieg des Kaisers über den Papst", "Für den Aufbruch zum Ersten Kreuzzug"], "Das Bild zeigt Machtprobe zwischen Kaiser und Papst.", "Das Bild zeigt Machtprobe zwischen Kaiser und Papst. Für den Konflikt und die zeitweilige Unterwerfung Heinrichs IV. vor dem Papst."),
    fact("zwei", "Was sind „zwei Schwerter“ / zwei Gewalten als Idee?", "Geistliche und weltliche Gewalt nebeneinander", ["Kaiser und Kurfürsten als zwei Heerführer", "Zwei Päpste, die gemeinsam die Kirche leiten", "Adel und Bauern als die beiden Stände im Heer"], "Theorie und Praxis wichen oft voneinander ab.", "Theorie und Praxis wichen oft voneinander ab. Die Deutung berief sich auf eine Stelle im Lukasevangelium und wurde von beiden Seiten unterschiedlich ausgelegt."),
    fact("bischof", "Warum waren Bischöfe politisch wichtig?", "Viele besaßen weltliche Herrschaft", ["Sie wählten allein jeden Papst", "Sie durften keine Ländereien besitzen", "Sie führten die Zünfte aller Städte an"], "Kirchengut bedeutete Macht.", "Kirchengut bedeutete Macht. Sie stellten den Königen Truppen, berieten am Hof und verwalteten ausgedehnte Ländereien."),
    fact("alltag", "Wie spürten Menschen die Verflechtung im Alltag?", "Durch Abgaben an geistliche Herren", ["Durch die freie Wahl ihrer Bischöfe", "Durch Verbote, eine Kirche zu betreten", "Durch Gerichte ganz ohne Kirchenmänner"], "Geistliche Grundherren waren häufig.", "Geistliche Grundherren waren häufig. Der Zehnte, ein Anteil an der Ernte, floss ursprünglich an die Pfarrei oder das Bistum."),
    fact("konflikt", "Welche Folge hatte die Verflechtung?", "Zusammenarbeit und Machtkämpfe", ["Dauerhaften Frieden zwischen beiden", "Die Auflösung aller Bistümer im Reich", "Das Ende der Königsherrschaft in Europa"], "Machtansprüche stießen aufeinander.", "Machtansprüche stießen aufeinander. Der Gang nach Canossa im Jahr 1077 ist das bekannteste Beispiel für eine solche Zuspitzung."),
    fact("urteil", "Wie hingen Freiheit und Abhängigkeit im Mittelalter zusammen?", "Schutz ging mit Abhängigkeit einher", ["Jeder Bauer konnte frei seinen Herrn wählen", "Abhängige hatten keinerlei Anspruch auf Schutz", "Freiheit war für alle Stände gleich geregelt"], "Wer Schutz suchte, gab Rechte ab — Ordnung statt moderner Freiheit.", "Wer Schutz suchte, gab Rechte ab — Ordnung statt moderner Freiheit. Weltliche und geistliche Herren boten Sicherheit gegen Pflichten."),
    fact("quelle", "Warum eignen sich bildliche Quellen zu Herrschaft und Kirche?", "Sie zeigen Macht und Glauben in Zeichen", ["Sie bilden jedes Ereignis wie ein Foto ab", "Sie brauchen keinerlei Deutung von uns", "Sie entstanden unabhängig von Auftraggebern"], "Bilder zeigen Amt, Würde und Ansprüche sichtbar.", "Bilder zeigen Amt, Würde und Ansprüche sichtbar. So wird die Verflechtung von Kaiser und Papst greifbar."),
    fact("dec-t1", "Wie verhielten sich weltliche und geistliche Macht im Mittelalter?", "Sie waren eng verflochten", ["Sie waren streng getrennt", "Die Kirche besaß keine Macht", "Könige waren zugleich Päpste"], "Kaiser, Papst und Bischöfe wirkten in Herrschaft zusammen.", "Kaiser, Papst und Bischöfe wirkten in Herrschaft zusammen. Konflikte wie der Investiturstreit zeigen Spannungen."),
    fact("dec-t2", "Worum ging es im Investiturstreit?", "Um die Einsetzung von Bischöfen", ["Um die Teilung des Frankenreichs", "Um die Wahl der Kurfürsten", "Um die Führung der Kreuzzüge"], "Kaiser und Papst stritten um Autorität.", "Kaiser und Papst stritten um Autorität. Strittig war, wer Bischöfe in ihr Amt einsetzen durfte. Wirtschaft der Neuzeit war nicht das Thema.")
  ],
  pairs: [
    pair("p1", "Investitur", "Einsetzung in geistliches Amt", "Oft mit weltlichen Rechten."),
    pair("p2", "Investiturstreit", "Konflikt Kaiser–Papst", "Wer setzt Bischöfe ein?"),
    pair("p3", "Canossa", "Symbol der Machtprobe", "Heinrich IV. und Gregor VII."),
    pair("p4", "Geistlicher Fürst", "Bischof als Landesherr", "Doppelrolle Kirche und Herrschaft.")
  ],
  causeEffects: [
    causeEffect("Recht zur Investitur", "Einfluss auf Bischöfe und Kirchengut", "Die so Eingesetzten waren dem Einsetzenden durch einen Treueeid verbunden."),
    causeEffect("Doppelrolle der Bischöfe", "Verflechtung von Kirche und Landesherrschaft", "Die drei rheinischen Erzbischöfe führten zugleich eigene Kurfürstentümer."),
    causeEffect("Konflikt Kaiser–Papst", "Öffentliche Machtproben und Kompromisse", "König Heinrich IV. wurde 1076 gebannt und musste um die Aufhebung des Banns bitten.")
  ],
  sources: [
    source("src1", "Welche Deutung passt am ehesten?", "„Wer den Hirtenstab vergibt, lenkt auch die Herde — und oft das Land dazu.“", "Erfundener Beispieltext (mittelalterliche Herrschaftslogik)", "Wer Bischöfe einsetzt, gewinnt weltlichen Einfluss", ["Wer Bischof wird, verliert allen Besitz an Land", "Die Vergabe des Stabes betrifft allein den Glauben", "Der König hat mit geistlichen Ämtern nichts zu tun"] as [string, string, string], "Investitur verband Amt und Macht.", "Investitur verband Amt und Macht. Ring und Stab standen dabei für die geistliche Würde.")
  ],
}

const k6Lb2Grundherrschaft: BioBank = {
  quelle: "Wikipedia: Grundherrschaft",
  url: "https://de.wikipedia.org/wiki/Grundherrschaft",
  conceptPrefix: "ge:k6:grundherrschaft",
  facts: [
    fact("begriff", "Was ist Grundherrschaft?", "Herrschaft über Land und abhängige Bauern", ["Herrschaft der Zünfte über das Handwerk", "Treuebund zwischen König und Kurfürsten", "Selbstverwaltung freier Dörfer ohne Herrn"], "Bodenbesitz war Herrschaftsgrund.", "Bodenbesitz war Herrschaftsgrund. Sie prägte das Leben auf dem Land, wo im Mittelalter die große Mehrheit der Menschen lebte.", "___ meint Herrschaft über Land und Bauern.", ["Grundherrschaft"]),
    fact("abgaben", "Was leisteten abhängige Bauern typischerweise?", "Abgaben aus Ernte und Viehzucht", ["Heeresdienst als Ritter zu Pferd", "Beratung des Königs am Hoftag", "Zölle für den Fernhandel der Stadt"], "Naturalabgaben waren häufig.", "Naturalabgaben waren häufig. Fällig wurden sie oft zu festen Terminen wie Michaelis oder Martini, etwa als Getreide, Hühner oder Eier.", "Bauern leisteten ___ an den Grundherrn.", ["Abgaben"]),
    fact("fron", "Was sind Frondienste?", "Pflichtarbeit der Bauern für den Herrn", ["Kriegsdienst der Vasallen zu Pferd", "Abgaben der Kaufleute auf dem Markt", "Gottesdienste der Mönche im Kloster"], "Fron band Arbeitskraft an den Herrn.", "Fron band Arbeitskraft an den Herrn. Verlangt wurden etwa Pflügen, Ernten, Holzfahren oder Bauarbeiten an einigen Tagen der Woche oder des Jahres."),
    fact("freiheit", "Was meint „Sicherheit statt Freiheit“ bei Grundherrschaft?", "Schutz im Tausch gegen Abhängigkeit", ["Gleiche Rechte für Bauern und Herren", "Freier Wegzug der Bauern zu jeder Zeit", "Abgaben ohne jede Gegenleistung des Herrn"], "Abhängige Bauern erhielten oft Schutz, zahlten aber mit Freiheit.", "Abhängige Bauern erhielten oft Schutz, zahlten aber mit Freiheit. Abgaben und Frondienste waren der Preis der Ordnung."),
    fact("boden", "Warum war Bodenbesitz Herrschaftsgrund?", "Land sicherte Erträge und Macht", ["Land gehörte allen gemeinsam", "Land brachte keinerlei Einkünfte", "Land durfte nur die Stadt besitzen"], "Wer Land kontrollierte, herrschte.", "Wer Land kontrollierte, herrschte. Die meisten Menschen lebten damals von der Landwirtschaft, und gutes Ackerland war begrenzt."),
    fact("hof", "Was war der Fronhof / Herrenhof?", "Wirtschaftlicher Mittelpunkt der Grundherrschaft", ["Treffpunkt der Zünfte in der mittelalterlichen Stadt", "Residenz, in der die Kurfürsten den König wählten", "Gemeinsamer Besitz der Bauern ohne Grundherrn"], "Bauern arbeiteten auch dort.", "Bauern arbeiteten auch dort. Dort lagen Wohnhaus, Scheunen und Ställe, und ein Verwalter, der Meier, beaufsichtigte die Arbeit."),
    fact("abhaengig", "Wie lebten viele Bauern?", "Abhängig von einem Grundherrn", ["Als freie Bürger mit Stadtrecht", "Als Vasallen mit eigenen Burgen", "Als Gleichgestellte des Adels"], "Rechte waren beschränkt.", "Rechte waren beschränkt. Ohne Erlaubnis durften Unfreie oft weder wegziehen noch außerhalb des Hofverbands heiraten."),
    fact("vergleich", "Welche Frage stellt Grundherrschaft für das Verständnis von Freiheit?", "Wie Schutz und Abhängigkeit zusammenhängen", ["Warum alle Bauern ihren Herrn wählten", "Wie Städte ganz ohne Regeln auskamen", "Weshalb Grundherren keine Rechte besaßen"], "Historische Abhängigkeiten schärfen den Blick auf Rechte und Pflichten.", "Historische Abhängigkeiten schärfen den Blick auf Rechte und Pflichten. Nicht jede Ordnung meint moderne Gleichheit."),
    fact("schaubild", "Warum helfen Schaubilder zur Grundherrschaft?", "Sie zeigen Abgaben und Dienste übersichtlich", ["Sie geben wieder, was Bauern wörtlich sagten", "Sie ersetzen alle schriftlichen Quellen", "Sie zeigen, wie ein Hof genau aussah"], "Beziehungen zwischen Herrn und Bauern sind gestuft und komplex.", "Beziehungen zwischen Herrn und Bauern sind gestuft und komplex. Visuelle Modelle machen Pflichten und Rechte klarer."),
    fact("lehen", "Wie hängt Grundherrschaft mit Lehnswesen zusammen?", "Beide regeln Herrschaft über Land", ["Beide regeln die Wahl des Königs", "Beide ordnen nur das Stadtleben", "Beide gelten allein für die Kirche"], "Lehen und Grundherrschaft greifen ineinander.", "Lehen und Grundherrschaft greifen ineinander. Wer ein Gut vom König erhielt, ließ es meist von Bauern bewirtschaften, deren Erträge den Kriegsdienst ermöglichten."),
    fact("dec-t1", "Was bedeutet Grundherrschaft?", "Herrschaft über Land und Bauern", ["Herrschaft des Rates über die Stadt", "Herrschaft des Papstes über Könige", "Herrschaft der Bauern über ihr Land"], "Abgaben und Frondienste waren typisch.", "Abgaben und Frondienste waren typisch. Bodenbesitz sicherte Macht. Der Herr sprach oft auch Recht über die Menschen auf seinen Gütern."),
    fact("dec-t2", "Was leisteten abhängige Bauern in der Grundherrschaft typischerweise?", "Abgaben und Frondienste", ["Heerbann und Ritterschlag", "Zölle und Marktgebühren", "Lehnseid und Hoftagsdienst"], "Sicherheit und Abhängigkeit hingen zusammen.", "Sicherheit und Abhängigkeit hingen zusammen. Bauern gaben dem Herrn einen Teil ihrer Erträge und arbeiteten für ihn.")
  ],
  pairs: [
    pair("p1", "Grundherrschaft", "Herrschaft über Land und Bauern", "Boden als Machtgrundlage."),
    pair("p2", "Frondienst", "Arbeitsleistung für den Herrn", "Typisch für abhängige Bauern."),
    pair("p3", "Abgabe", "Teil der Ernte an den Herrn", "Wirtschaftliche Pflicht."),
    pair("p4", "Fronhof", "Zentrum der Herrenwirtschaft", "Bauern arbeiten auch dort.")
  ],
  causeEffects: [
    causeEffect("Bodenbesitz des Herrn", "Anspruch auf Abgaben und Dienste", "Festgehalten wurden die Verpflichtungen häufig in Güterverzeichnissen, den Urbaren."),
    causeEffect("Frondienste der Bauern", "Bewirtschaftung des Herrenlandes", "Das Salland des Herrn wurde getrennt von den Hufen der Höfe bearbeitet."),
    causeEffect("Schutz durch den Herrn", "Eingeschränkte persönliche Freiheit", "Bei Fehden sollten die Hörigen in der befestigten Anlage Zuflucht finden können.")
  ],
}

const k6Lb2BurgRitter: BioBank = {
  quelle: "Wikipedia: Burg",
  url: "https://de.wikipedia.org/wiki/Burg",
  conceptPrefix: "ge:k6:burg-ritter",
  facts: [
    fact("burg", "Wozu dienten Burgen vor allem?", "Als Wehr- und Wohnsitz des Adels", ["Als Markt- und Lagerort der Zünfte", "Als Schule und Spital der Mönche", "Als Fluchtort allein für Kaufleute"], "Lage und Mauern sicherten Kontrolle über Land.", "Lage und Mauern sicherten Kontrolle über Land. Typische Teile waren Bergfried, Palas, Ringmauer, Tor und Brunnen."),
    fact("ritter", "Was kennzeichnete Rittertum?", "Adlige Krieger zu Pferd mit Ausbildung", ["Bauern, die als Fußvolk dienen mussten", "Mönche, die ohne Waffen Gebete hielten", "Kaufleute, die Söldner für sich anwarben"], "Page und Knappe führten zum Ritterschlag.", "Page und Knappe führten zum Ritterschlag. Mit etwa sieben Jahren begann die Lehre an einem fremden Hof, mit ungefähr 21 folgte die Schwertleite oder der Ritterschlag.", "Ritter waren adlige ___ zu Pferd.", ["Krieger"]),
    fact("hofisch", "Was meint höfische Kultur?", "Kunst und Umgangsformen an Fürstenhöfen", ["Arbeit und Bräuche auf dem Herrenhof", "Regeln und Gebete in den Klöstern", "Feste und Ordnungen der Handwerker"], "Dichtung, Musik und Etikette gehörten dazu.", "Dichtung, Musik und Etikette gehörten dazu. Epen wie das „Nibelungenlied“ oder Wolframs „Parzival“ entstanden um 1200 in diesem Umfeld."),
    fact("minne", "Was ist Minne in diesem Kontext?", "Höfische Liebesdichtung und Verehrung", ["Abgabe der Bauern an die Burgherren", "Zweikampf zweier Ritter mit der Lanze", "Treueeid des Vasallen beim Lehen"], "Minnesang verband Ritterideal und Kunst.", "Minnesang verband Ritterideal und Kunst. Walther von der Vogelweide gehört zu den bekanntesten Dichtern dieser Lieder."),
    fact("turnier", "Welche Rolle hatten Turniere?", "Kampfübung und Gewinn von Ansehen", ["Wahl eines neuen Königs durch Ritter", "Gericht über Streit unter Bauern", "Weihe neuer Mönche und Priester"], "Kämpfe waren ritualisiert und öffentlich.", "Kämpfe waren ritualisiert und öffentlich. Beim Tjost ritten zwei Gegner mit Lanzen aufeinander zu, beim Buhurt kämpften ganze Gruppen.", "Turniere dienten Übung und ___.", ["Prestige"]),
    fact("sachsen", "Was machen Burgen in der Region greifbar?", "Herrschaft und Adel vor Ort", ["Die Wahl der Könige in Rom", "Den Alltag der Mönche im Kloster", "Die Selbstverwaltung der Städte"], "Burgen zeigen, wie Macht im Raum organisiert war.", "Burgen zeigen, wie Macht im Raum organisiert war. Lage, Mauern und Versorgung erklären lokale Herrschaft."),
    fact("alltag", "Wie war der Alltag auf der Burg?", "Geprägt von Versorgung und Verteidigung", ["Bequem, mit geheizten Räumen überall", "Voller Feste und ganz ohne Arbeit", "Ruhig, da niemand die Burg versorgte"], "Viele Menschen dienten dem Burgherrn.", "Viele Menschen dienten dem Burgherrn. Die Räume waren oft kalt und dunkel, geheizt wurde meist nur ein kleiner Teil, etwa die Kemenate."),
    fact("ideale", "Welche Ideale verband das Rittertum oft?", "Tapferkeit, Treue und höfisches Benehmen", ["Armut, Keuschheit und stilles Gebet im Kloster", "Fleiß, Sparsamkeit und guter Handel", "Gehorsam, Feldarbeit und Frondienst"], "Ideal und Wirklichkeit wichen oft ab.", "Ideal und Wirklichkeit wichen oft ab. Kirche und Dichtung entwarfen Leitbilder, während Fehden und Plünderungen den Alltag vieler Bauern belasteten."),
    fact("wandel", "Wie veränderte sich die Bedeutung von Burgen später?", "Sie nahm durch neue Waffen und Herrschaft ab", ["Feuerwaffen machten ihre Mauern noch stärker", "Die Zünfte übernahmen sie als Werkstätten", "Alle Fürsten zogen dauerhaft in sie zurück"], "Feuerwaffen und Residenzstädte veränderten Macht.", "Feuerwaffen und Residenzstädte veränderten Macht. Seit dem 15. Jahrhundert konnten Kanonen hohe Mauern zerstören."),
    fact("lehrplan", "Was gehört zum Leben von Burg und Rittertum?", "Wehrbau, Standesideale und höfische Kultur", ["Zunftordnung, Ratswahl und Marktrecht", "Klosterregel, Armut und Schreibstube", "Frondienst, Dreschen und Stallarbeit allein"], "Rittertum verband Kampf, Dienst und höfische Umgangsformen.", "Rittertum verband Kampf, Dienst und höfische Umgangsformen. Minne und Turniere gehören zur höfischen Darstellung."),
    fact("dec-t1", "Wozu dienten Burgen im Mittelalter?", "Als Wehr-, Wohn- und Herrschaftssitz", ["Als Sitz der Zünfte und Stadträte", "Als Lager für den Handel der Hanse", "Als Ort für das Gebet der Mönche"], "Adel kontrollierte von dort Land und Leute.", "Adel kontrollierte von dort Land und Leute. Rittertum und höfische Kultur gehörten dazu. In Sachsen sind Burgen regionalgeschichtlich relevant."),
    fact("dec-t2", "Was meint Minne im Mittelalter?", "Höfische Verehrung und Liebe", ["Zweikampf beim Ritterturnier", "Abgabe an den Burgherrn", "Treueschwur beim Lehen"], "Minne gehört zur höfischen Kultur.", "Die Sänger richteten ihre Lieder häufig an eine höhergestellte, unerreichbare Dame. Überliefert sind viele Texte im Codex Manesse aus dem frühen 14. Jahrhundert.")
  ],
  pairs: [
    pair("p1", "Burg", "Wehr- und Herrschaftssitz", "Kontrolliert Land und Wege."),
    pair("p2", "Ritter", "Adliger Krieger zu Pferd", "Ausbildung als Page und Knappe."),
    pair("p3", "Minne", "Höfische Liebes- und Dienstkultur", "Thema der Dichtung."),
    pair("p4", "Turnier", "Ritualisierter Wettkampf", "Prestige und Übung.")
  ],
  causeEffects: [
    causeEffect("Erhöhung und Mauern der Burg", "Bessere Verteidigung und Kontrolle", "Häufig wählte man Bergsporne oder umgab die Anlage mit Wassergräben."),
    causeEffect("Ritterliche Ausbildung", "Kampfkraft und Standesbewusstsein", "Knappen übten Reiten, den Umgang mit Waffen und den Dienst bei Tisch."),
    causeEffect("Höfische Kultur", "Darstellung von Prestige und Idealen", "Große Feste wie der Mainzer Hoftag von 1184 zogen zahlreiche Fürsten und Gäste an.")
  ],
}

const k6Lb2AlltagFroemmigkeit: BioBank = {
  quelle: "Wikipedia: Volksfrömmigkeit",
  url: "https://de.wikipedia.org/wiki/Volksfr%C3%B6mmigkeit",
  conceptPrefix: "ge:k6:alltag-froemmigkeit",
  facts: [
    fact("volks", "Was meint Volksfrömmigkeit?", "Gelebter Glaube der Menschen im Alltag", ["Lehre der Theologen an den Universitäten", "Beschlüsse der Päpste über Kirchenrecht", "Regeln, die allein für Mönche galten"], "Heiligenverehrung und Rituale waren verbreitet.", "Heiligenverehrung und Rituale waren verbreitet. Wallfahrten, Prozessionen und das Vertrauen auf Reliquien gehörten für viele dazu.", "Volksfrömmigkeit ist gelebte religiöse ___ im Alltag.", ["Praxis"]),
    fact("pfarre", "Welche Rolle hatte die Pfarrkirche?", "Zentrum für Gottesdienst und Gemeinde", ["Sitz des Bischofs für das ganze Land", "Wohnort der Mönche hinter Klostermauern", "Versammlungsort allein für den Adel"], "Taufe, Messe und Begräbnis fanden dort statt.", "Taufe, Messe und Begräbnis fanden dort statt. Ihre Glocken gaben den Menschen den Tagesrhythmus vor.", "Die ___ war religiöses Zentrum der Gemeinde.", ["Pfarrkirche"]),
    fact("kalender", "Wie gliederte der kirchliche Festkalender das Jahr?", "Durch Fasttage, Feste und Heiligentage", ["Durch die Amtszeiten gewählter Konsuln", "Durch Markttage und Messen der Kaufleute", "Durch die Hoftage des Königs allein"], "Kirchenjahr strukturierte Arbeit und Feste.", "Kirchenjahr strukturierte Arbeit und Feste. Vor Ostern galten vierzig Tage Verzicht, und auch freitags wurde kein Fleisch gegessen."),
    fact("ritual", "Welche christlichen Rituale prägten Lebensläufe?", "Taufe, Beichte, Ehe und Begräbnis", ["Lehnseid, Ritterschlag und Turnier", "Gesellenprüfung und Meisterfeier", "Königswahl, Hoftag und Krönung"], "Sakramente begleiteten Stationen des Lebens.", "Sakramente begleiteten Stationen des Lebens. Das Vierte Laterankonzil verpflichtete 1215 alle Gläubigen, mindestens einmal im Jahr zu beichten und zu kommunizieren."),
    fact("jenseits", "Was meint Ausrichtung auf das Jenseits?", "Heil und ewiges Leben prägten das Denken", ["Besitz und Gewinn galten als höchstes Ziel", "Das Leben nach dem Tod war den Menschen egal", "Nur Mönche dachten über ihr Seelenheil nach"], "Angst vor Hölle und Hoffnung auf Himmel wirkten.", "Angst vor Hölle und Hoffnung auf Himmel wirkten. Wandbilder vom Weltgericht in den Kirchen führten auch Leseunkundigen diese Vorstellungen vor Augen."),
    fact("busse", "Welche Rolle spielten Buße und gute Werke?", "Sie sollten Schuld mildern und Heil fördern", ["Sie befreiten Bauern von allen Frondiensten", "Sie galten als nutzlos für das Seelenheil", "Sie waren allein den Priestern vorgeschrieben"], "Stiftungen und Almosen gehörten dazu.", "Stiftungen und Almosen gehörten dazu. Auch der Ablass, ein Nachlass zeitlicher Sündenstrafen, gewann im Spätmittelalter stark an Bedeutung."),
    fact("stiftung", "Was waren Stiftungen oft?", "Gaben zum Heil der eigenen Seele", ["Pflichtabgaben an den Grundherrn", "Löhne für Meister und Gesellen", "Zölle für den Schutz der Händler"], "Reiche sicherten Erinnerung und Gebet.", "Reiche sicherten Erinnerung und Gebet. Häufig wurde festgelegt, dass am Todestag jährlich eine Messe für den Verstorbenen gelesen wird."),
    fact("stadtland", "Wo prägte christliche Frömmigkeit den Alltag?", "In Stadt und Land, in vielen Formen", ["Fast nur in den Klöstern der Mönche", "Vor allem in Städten, kaum auf dem Land", "Allein an den Höfen der Könige"], "Pfarrkirchen, Feste und Rituale strukturierten beide Räume.", "Pfarrkirchen, Feste und Rituale strukturierten beide Räume. Unterschiede lagen im Alltag, nicht im Glaubensrahmen."),
    fact("quelle", "Warum helfen schriftliche Quellen zur Frömmigkeit?", "Gebete und Berichte zeigen gelebten Glauben", ["Sie zeigen genau, was jeder Mensch glaubte", "Sie stammen meist von einfachen Bauern selbst", "Sie müssen nicht kritisch geprüft werden"], "Texte zeigen Erwartungen an Buße, Almosen und Heil.", "Texte zeigen Erwartungen an Buße, Almosen und Heil. So wird Jenseitsorientierung belegbar."),
    fact("lehrplan", "Wie prägte Christentum den mittelalterlichen Alltag?", "Durch Rituale und das Kirchenjahr", ["Nur durch den Besuch an Ostern", "Allein durch Predigten für den Adel", "Kaum, Glaube blieb Sache der Mönche"], "Feste, Fasten und Sakramente gliederten Zeit und Moral.", "Feste, Fasten und Sakramente gliederten Zeit und Moral. Stadt und Land waren christlich durchdrungen."),
    fact("dec-t1", "Was gliederte den mittelalterlichen Alltag mit Festen und Fastenzeiten?", "Das Kirchenjahr", ["Das Amtsjahr", "Die Zunftordnung", "Der Lehnseid"], "Christliche Rituale strukturierten Zeit.", "Ostern, Pfingsten und Weihnachten bildeten Höhepunkte, dazu kamen zahlreiche Heiligentage. Selbst Termine für Abgaben und Märkte richteten sich nach diesen Tagen."),
    fact("dec-t2", "Worauf zielten Buße, gute Werke und Stiftungen?", "Auf Heil im Jenseits", ["Auf ein Lehen vom König", "Auf das Bürgerrecht der Stadt", "Auf den Ritterschlag"], "Angst und Hoffnung bezogen sich aufs Jenseits.", "Angst und Hoffnung bezogen sich aufs Jenseits. Buße, gute Werke und Stiftungen zielten auf Heil. Das prägte den Alltag.")
  ],
  pairs: [
    pair("p1", "Pfarrkirche", "Zentrum der Gemeinde", "Gottesdienst und Rituale."),
    pair("p2", "Festkalender", "Kirchliche Jahresgliederung", "Fasten und Feiertage."),
    pair("p3", "Buße", "Reue und Wiedergutmachung", "Bezug zum Seelenheil."),
    pair("p4", "Stiftung", "Gabe zur Seelenhilfe", "Memoria und Fürsorge.")
  ],
  causeEffects: [
    causeEffect("Kirchlicher Festkalender", "Gliederung von Arbeit und Feiern", "An gebotenen Feiertagen sollte die Feldarbeit ruhen."),
    causeEffect("Angst vor dem Gericht Gottes", "Buße, Almosen und Stiftungen", "Viele fürchteten eine Läuterungszeit im Fegefeuer und wollten sie verkürzen."),
    causeEffect("Pfarrkirche vor Ort", "Gemeinsame Rituale der Gemeinde", "Zum Gotteshaus gehörte meist der Friedhof, sodass auch die Verstorbenen Teil der Gemeinschaft blieben.")
  ],
  sources: [
    source("src1", "Worauf zielt die Haltung der Quelle?", "„Wer Almosen gibt und Buße tut, dem wird im Gericht barmherzig vergolten.“", "Erfundener Beispieltext (mittelalterliche Frömmigkeit)", "Gute Werke und Buße sollen der Seele nützen", ["Almosen sollen dem Geber Land und Lehen bringen", "Buße soll allein vor dem Stadtgericht schützen", "Wer glaubt, braucht weder Gaben noch Buße"] as [string, string, string], "Jenseitsorientierung prägte Handeln.", "Jenseitsorientierung prägte Handeln. Viele Stiftungsurkunden nennen das Gedenken an die Verstorbenen als Zweck.")
  ],
}

const k6Lb2Kloester: BioBank = {
  quelle: "Wikipedia: Kloster",
  url: "https://de.wikipedia.org/wiki/Kloster",
  conceptPrefix: "ge:k6:kloester",
  facts: [
    fact("lebensform", "Was kennzeichnet klösterliche Lebensform?", "Leben nach Regel mit Gebet und Arbeit", ["Leben als Ritter mit Lehen und Gefolge", "Leben allein, ohne Gemeinschaft und Vorsteher", "Leben mit eigenem Besitz und eigener Familie"], "Benediktsregel war weit verbreitet.", "Benediktsregel war weit verbreitet. Benedikt von Nursia verfasste seine Vorschriften im 6. Jahrhundert für die Mönche von Montecassino.", "Klösterliches Leben folgt einer ___.", ["Regel"]),
    fact("ora", "Was meint „ora et labora“?", "Bete und arbeite", ["Lies und schweige", "Glaube und gehorche", "Faste und spende"], "Arbeit war Teil der Spiritualität.", "Arbeit war Teil der Spiritualität. Die Formel fasst das benediktinische Ideal zusammen, stammt aber als Wortlaut erst aus späterer Zeit."),
    fact("wirtschaft", "Welche wirtschaftliche Rolle hatten Klöster?", "Sie bebauten Land und trieben Handel", ["Sie verzichteten auf jeden Landbesitz", "Sie lebten nur von Kriegsbeute", "Sie überließen alle Arbeit den Städten"], "Großklöster waren Wirtschaftszentren.", "Großklöster waren Wirtschaftszentren. Sie verfügten oft über Mühlen, Weinberge, Fischteiche und verstreuten Grundbesitz.", "Klöster bewirtschafteten ___ und produzierten.", ["Land"]),
    fact("bildung", "Warum waren Klöster Bildungsorte?", "Mönche lasen, schrieben und lehrten", ["Alle Bauern lernten dort das Lesen", "Ritter wurden dort für den Kampf erzogen", "Zünfte hielten dort ihre Meisterprüfung"], "Skriptorien bewahrten Wissen.", "Skriptorien bewahrten Wissen. Im Kloster St. Gallen ist eine der berühmtesten mittelalterlichen Büchersammlungen bis heute erhalten."),
    fact("bau", "Welche Ausstrahlung hatten Klosterbauwerke?", "Sie prägten Landschaft und Frömmigkeit", ["Sie blieben für die Umgebung bedeutungslos", "Sie dienten vor allem als Ritterburgen", "Sie standen nur in den großen Städten"], "Kirchen und Anlagen zeigten Bedeutung.", "Kirchen und Anlagen zeigten Bedeutung. Der um 820 gezeichnete St. Galler Klosterplan zeigt, wie man sich eine ideale Anlage vorstellte."),
    fact("orden", "Was unterscheidet Orden grob?", "Ihre Regeln und Schwerpunkte", ["Ihre verschiedenen Religionen", "Allein die Farbe ihrer Gebäude", "Ihre Zugehörigkeit zu einer Zunft"], "Benediktiner, Zisterzienser u. a. sind Beispiele.", "Benediktiner, Zisterzienser u. a. sind Beispiele. Im 13. Jahrhundert kamen Bettelorden wie Franziskaner und Dominikaner hinzu, die vor allem in Städten wirkten."),
    fact("mission", "Wie wirkten Klöster nach außen?", "Durch Seelsorge, Mission und Fürsorge", ["Durch Kriegszüge ihrer eigenen Ritter", "Durch die Wahl von Königen und Kaisern", "Kaum, sie blieben völlig abgeschlossen"], "Ausstrahlung war religiös und wirtschaftlich.", "Ausstrahlung war religiös und wirtschaftlich. Viele Häuser unterhielten Hospitäler oder Herbergen für Arme und Pilger."),
    fact("exkursion", "Warum sind Klosteranlagen als Quellen wertvoll?", "Sie machen Leben und Arbeit dort sichtbar", ["Sie sehen noch heute alle wie damals aus", "Sie ersetzen jede schriftliche Überlieferung", "Sie zeigen vor allem den Alltag der Ritter"], "Überreste zeigen Regel, Arbeit und Ausstrahlung.", "Überreste zeigen Regel, Arbeit und Ausstrahlung. Materielle Spuren ergänzen schriftliche Berichte."),
    fact("frauen", "Gab es auch Frauenklöster?", "Ja, Nonnen lebten dort nach Regeln", ["Nein, nur Männer durften ins Kloster", "Ja, aber ganz ohne feste Regeln", "Nein, Frauen traten in Ritterorden ein"], "Frauenklöster hatten eigene Bedeutung.", "Frauenklöster hatten eigene Bedeutung. Hildegard von Bingen leitete im 12. Jahrhundert einen Konvent und schrieb über Glauben und Heilkunde."),
    fact("lehrplan", "Welche Bedeutung hatten Klöster im Mittelalter?", "Zentren für Glauben, Arbeit und Bildung", ["Festungen zum Schutz der Königsmacht", "Gerichtsorte für die Bürger der Städte", "Rückzugsorte ohne Wirkung nach außen"], "Regel, Landbesitz und Schriftkultur prägten Regionen.", "Regel, Landbesitz und Schriftkultur prägten Regionen. Bauwerke machten die Institution weithin sichtbar."),
    fact("dec-t1", "Welche Bereiche verbanden Klöster im Mittelalter?", "Gebet, Arbeit, Wirtschaft und Bildung", ["Kriegsdienst, Turniere und Jagd", "Ratsherrschaft, Zölle und Fernhandel", "Königswahl, Heerbann und Gericht"], "Lebensform nach Regel prägte den Alltag.", "Der Tag der Mönche war durch feste Gebetszeiten gegliedert, die auch nachts eingehalten wurden. Das 910 gegründete Cluny wurde zum Ausgangspunkt einer weitreichenden Reformbewegung."),
    fact("dec-t2", "Welche wirtschaftliche Rolle hatten viele Klöster?", "Sie bewirtschafteten viel Land", ["Sie durften keinen Besitz haben", "Sie lebten allein vom Fernhandel", "Sie zahlten den Bauern Abgaben"], "Sie produzierten und handelten.", "Sie produzierten und handelten. Viele Klöster bewirtschafteten großen Landbesitz. Wirtschaft gehörte zur Ausstrahlung.")
  ],
  pairs: [
    pair("p1", "Klosterregel", "Ordnung für Gebet und Arbeit", "z. B. Benediktsregel."),
    pair("p2", "Skriptorium", "Schreibstube im Kloster", "Bewahrte und kopierte Texte."),
    pair("p3", "Zisterzienser", "Orden mit starkem Landesausbau", "Wirtschaftliche Ausstrahlung."),
    pair("p4", "Nonnenkloster", "Frauengemeinschaft nach Regel", "Eigene religiöse Zentren.")
  ],
  causeEffects: [
    causeEffect("Regelgebundenes Gemeinschaftsleben", "Stabile Ordnung von Gebet und Arbeit", "Abt oder Äbtissin führten die Gemeinschaft, und die Mitglieder gelobten ein Leben an einem festen Ort."),
    causeEffect("Skriptorien und Schulen", "Bewahrung und Weitergabe von Wissen", "Bücher wurden in mühevoller Handarbeit auf Pergament abgeschrieben."),
    causeEffect("Landbesitz der Klöster", "Wirtschaftliche und politische Ausstrahlung", "Äbte großer Reichsklöster nahmen sogar an den Versammlungen des Reiches teil.")
  ],
}

const k6Lb3Juden: BioBank = {
  quelle: "Wikipedia: Juden im Mittelalter",
  url: "https://de.wikipedia.org/wiki/Geschichte_der_Juden_in_Deutschland",
  conceptPrefix: "ge:k6:juden",
  facts: [
    fact("minderheit", "Welche besondere Stellung hatten Juden im christlichen Mittelalter?", "Eine religiöse Minderheit mit Sonderrecht", ["Eine Gruppe mit denselben Rechten wie Christen", "Die Mehrheit in den meisten großen Städten", "Ein eigener Stand unter den Reichsfürsten"], "Rechtliche Sonderstellungen waren häufig.", "Rechtliche Sonderstellungen waren häufig. Christliche Herrscher und Kirche grenzten sie rechtlich ab, etwa durch die Kleidervorschriften von 1215.", "Juden lebten als religiöse ___ in christlicher Gesellschaft.", ["Minderheit"]),
    fact("wirtschaft", "In welchen Bereichen wirkten Juden oft mit?", "In Handel, Geldwesen, Bildung und Medizin", ["In Ritterheeren, Turnieren und am Lehnshof", "In Domkapiteln, Klöstern und Bischofsämtern", "In Königswahlen als Kurfürsten des Reiches"], "Städtisches Leben bot Tätigkeitsfelder und Risiken zugleich.", "Städtisches Leben bot Tätigkeitsfelder und Risiken zugleich. Beiträge zur Kultur standen neben rechtlicher Ungleichheit."),
    fact("stadt", "Wo lebten viele Juden im Mittelalter?", "In Städten, oft in eigenen Vierteln", ["In Klöstern unter einer Ordensregel", "Auf Burgen als Gefolge von Rittern", "Meist auf Fronhöfen als Hörige"], "Städtisches Leben bot Chancen und Risiken.", "Städtisches Leben bot Chancen und Risiken. Gemeinden am Rhein wie in Speyer, Worms und Mainz, die SchUM-Städte, waren besonders bedeutend.", "Viele Juden lebten in mittelalterlichen ___.", ["Städten"]),
    fact("schutz", "Von wem hing der Schutz oft ab?", "Von Königen und Stadtherren", ["Vom Papst allein in jeder Stadt", "Von den Zünften der Handwerker", "Von den Bauern im Umland"], "Schutzbriefe konnten Sicherheit geben — und Abhängigkeit.", "Schutzbriefe konnten Sicherheit geben — und Abhängigkeit. Kaiser Friedrich II. bezeichnete sie 1236 als seine Kammerknechte."),
    fact("religion", "Was kennzeichnet jüdisches Gemeindeleben?", "Synagoge, Lernen und eigene Rituale", ["Kloster, Ordensregel und Gelübde", "Pfarrkirche, Taufe und Kirchenjahr", "Moschee, Freitagsgebet und Koranschule"], "Bildung hatte hohen Stellenwert.", "Bildung hatte hohen Stellenwert. Zu den Einrichtungen gehörten auch das Ritualbad Mikwe und der eigene Friedhof."),
    fact("beitrag", "Warum ist die Rolle als Mitgestalter wichtig?", "Juden prägten Kultur und Wirtschaft mit", ["Juden lebten abseits jeder Gesellschaft", "Juden traten erst in der Neuzeit hervor", "Juden sind nur als Verfolgte bedeutsam"], "Beiträge und Bedrohung gehören historisch zusammen.", "Beiträge und Bedrohung gehören historisch zusammen. Sonderrecht schränkte Rechte ein, verhinderte aber nicht jede Leistung."),
    fact("recht", "Wie war die Rechtsstellung oft?", "Geduldet, aber nicht gleichberechtigt", ["Gleichgestellt mit allen Christen", "Bevorzugt gegenüber dem Adel", "Völlig ungeregelt und ohne Sonderrecht"], "Duldung konnte widerrufen werden.", "Duldung konnte widerrufen werden. Von den christlichen Zünften und damit vom Handwerk waren sie meist ausgeschlossen."),
    fact("medizin", "Welche Rolle spielten Juden in der Medizin?", "Manche waren angesehene Ärzte", ["Nur Mönche durften Kranke heilen", "Sie führten alle Spitäler der Kirche", "Sie mieden jede Beschäftigung damit"], "Heilkunde war ein wichtiges städtisches Tätigkeitsfeld.", "Heilkunde war ein wichtiges städtisches Tätigkeitsfeld. Wissenstransfer lief oft über Gelehrte und Praktiker."),
    fact("bildung", "Warum war Bildung wichtig?", "Das Lernen der Schriften war zentral", ["Ohne Studium gab es kein Stadtrecht", "Die Kirche schrieb ihnen Schulen vor", "Nur Gelehrte durften am Markt handeln"], "Schulen und Gelehrte prägten Gemeinden.", "Schulen und Gelehrte prägten Gemeinden. Jungen lernten früh Hebräisch, und der Gelehrte Raschi aus Troyes wurde durch seine Kommentare berühmt."),
    fact("lehrplan", "Welche Haltung schärft die Geschichte jüdischer Minderheiten?", "Toleranz und Widerspruch gegen Ausgrenzung", ["Wegschauen, wenn andere ausgegrenzt werden", "Misstrauen gegenüber fremden Bräuchen", "Anpassung aller an einen einzigen Glauben"], "Sonderrecht, Beitrag und Verfolgung zeigen Ambivalenz.", "Sonderrecht, Beitrag und Verfolgung zeigen Ambivalenz. Urteil braucht beides: Leistung und Unrecht."),
    fact("dec-t1", "In welchen Bereichen wirkten Juden im Mittelalter mit?", "In Handel, Bildung und Medizin", ["Als Bischöfe in Domkirchen", "Als Ritter in Kreuzzugsheeren", "Als Meister in vielen Zünften"], "Zugleich waren sie Minderheit.", "Aus vielen Berufen waren Juden verdrängt, weil die Zünfte meist nur Christen aufnahmen. Außerdem verbot die Kirche den Christen, für geliehenes Geld Zinsen zu verlangen. Deshalb arbeitete ein Teil der Juden im Geldhandel. Viele hatten aber andere Berufe, und auch Christen verliehen Geld gegen Zinsen."),
    fact("dec-t2", "Welche Rechtsstellung hatten Juden im christlichen Mittelalter?", "Minderheit mit Sonderrecht", ["Bürger mit gleichem Recht", "Unfreie auf den Fronhöfen", "Eigener Stand im Adel"], "Duldung war widerrufbar.", "Duldung war widerrufbar. Für Juden galten eigene Rechtsregeln, und sie waren in der Minderzahl. Gleichberechtigung im modernen Sinn gab es nicht.")
  ],
  pairs: [
    pair("p1", "Minderheit", "Religiöse Gruppe unter Mehrheit", "Sonderrechtliche Stellung."),
    pair("p2", "Synagoge", "Zentrum jüdischen Gemeindelebens", "Gebet und Gelehrsamkeit."),
    pair("p3", "Schutzbrief", "Herrscherliche Duldungszusage", "Gegen Abgaben oft."),
    pair("p4", "Mitgestalter", "Beitrag zu Wirtschaft und Bildung", "Jüdische Ärzte und Kaufleute waren vielerorts gefragt.")
  ],
  causeEffects: [
    causeEffect("Sonderrechtliche Duldung", "Abhängigkeit vom Schutz des Herrn", "Für die gewährte Sicherheit flossen regelmäßig Zahlungen an den Herrscher oder die Stadt."),
    causeEffect("Tätigkeit in Handel und Medizin", "Wirtschaftlicher und kultureller Beitrag", "Kenntnisse mehrerer Sprachen und Verbindungen zwischen entfernten Gemeinden erleichterten diese Arbeit."),
    causeEffect("Leben in der Stadt", "Nähe zu Markt und Gemeindezentrum", "Synagoge, Schule und Wohnhäuser lagen häufig dicht beieinander in einer eigenen Gasse.")
  ],
}

const k6Lb3JudenVerfolgung: BioBank = {
  quelle: "Wikipedia: Judenverfolgung",
  url: "https://de.wikipedia.org/wiki/Judenverfolgung",
  conceptPrefix: "ge:k6:juden-verfolgung",
  facts: [
    fact("duldung", "Was meint Duldung hier?", "Eine Erlaubnis, die widerrufen werden konnte", ["Ein Recht, das für alle Zeiten gesichert war", "Volle Gleichstellung mit den christlichen Bürgern", "Ein Verbot, sich in der Stadt niederzulassen"], "Duldung ist nicht sichere Gleichstellung.", "Duldung ist nicht sichere Gleichstellung. Wer ohne Schutzbrief blieb oder die Zahlungen nicht leisten konnte, musste mit Ausweisung rechnen."),
    fact("ghetto", "Was war im Mittelalter eine Judengasse?", "Ein abgegrenztes Wohnviertel für Juden", ["Ein Zunfthaus für jüdische Handwerker", "Ein Rathaus mit eigenem Gericht der Stadt", "Ein Markt, auf dem nur Fremde handelten"], "Zwang und Kontrolle konnten zunehmen.", "Zwang und Kontrolle konnten zunehmen. Der Name Ghetto stammt erst aus Venedig, wo 1516 ein abgeschlossenes Viertel eingerichtet wurde.", "Eine ___ war eine Straße, in der die Juden einer Stadt wohnten.", ["Judengasse"]),
    fact("pogrom", "Was ist ein Pogrom?", "Gewalttat gegen eine jüdische Gemeinde", ["Steuer, die eine jüdische Gemeinde zahlte", "Schutzbrief des Königs für eine Gemeinde", "Wohnviertel, das nachts verschlossen wurde"], "Plünderung und Mord kamen vor.", "Plünderung und Mord kamen vor. Beim Ersten Kreuzzug 1096 wurden die Gemeinden in Worms und Mainz auf diese Weise heimgesucht.", "Ein ___ ist ein gewaltsamer Angriff auf Juden.", ["Pogrom"]),
    fact("pest", "Welcher Zusammenhang besteht mit dem „Schwarzen Tod“?", "Juden wurden fälschlich für die Pest verantwortlich gemacht", ["Juden blieben von der Krankheit als Gruppe völlig verschont", "Die Pest trat erst lange nach den Verfolgungen in Europa auf", "Die Verfolgungen endeten überall mit dem Ausbruch der Pest"], "Sündenbock-Mechanismen eskalierten Gewalt.", "Sündenbock-Mechanismen eskalierten Gewalt. Die Seuche traf alle Bevölkerungsgruppen, doch Gerüchte behaupteten, Brunnen seien vergiftet worden."),
    fact("vorurteil", "Welche Vorurteile schürten Gewalt?", "Ritualmordlügen und Wucher-Klischees", ["Streit um die Wahl des Königs", "Berichte über den Gang nach Canossa", "Klagen über zu hohe Frondienste"], "Feindbilder rechtfertigten Übergriffe.", "Feindbilder rechtfertigten Übergriffe. Keine dieser Anschuldigungen war wahr, dennoch wurden sie über Jahrhunderte weitererzählt."),
    fact("vertreibung", "Was folgte auf Verfolgung oft?", "Vertreibung, Flucht oder Zerstörung der Gemeinden", ["Sofortige Entschädigung durch die Stadtherren", "Volle Gleichstellung der Überlebenden", "Dauerhafter Schutz durch neue Stadtrechte"], "Viele Gemeinden wurden zerstört.", "Viele Gemeinden wurden zerstört. Schuldforderungen erloschen dabei oft, sodass Täter und Obrigkeiten materiell profitierten."),
    fact("stadt", "Wie zeigte sich Verfolgung in der Stadt?", "Durch Ausgrenzung und Übergriffe", ["Durch gleiches Bürgerrecht für alle", "Durch den Schutz aller Synagogen", "Durch freie Wahl des Wohnorts"], "Städtische Ordnung konnte schützen oder bedrohen.", "Städtische Ordnung konnte schützen oder bedrohen. In Straßburg wurden 1349 viele jüdische Einwohner ermordet, noch bevor die Pest die Stadt erreicht hatte."),
    fact("urteil", "Was zeigen Pogrome und Sündenbock-Logik über Gewalt?", "Vorurteile und Angst treffen Minderheiten", ["Gewalt trifft alle Gruppen stets gleich", "Gewalt entsteht nur durch Kriege von außen", "Angst führt von selbst zu mehr Toleranz"], "Gerüchte und Feindbilder rechtfertigten Übergriffe.", "Gerüchte und Feindbilder rechtfertigten Übergriffe. Duldung schützte nicht dauerhaft vor Verfolgung."),
    fact("quelle", "Wie sollte man Verfolgungsberichte lesen?", "Kritisch: Wer schrieb, und wozu?", ["Als wörtlich wahr, weil sie alt sind", "Nur mit Blick auf die genannten Zahlen", "Ohne Frage nach dem Verfasser"], "Quellenarbeit schützt vor naiver Übernahme.", "Quellenarbeit schützt vor naiver Übernahme. Die meisten Chroniken stammen von christlichen Verfassern, während jüdische Klagelieder die Sicht der Betroffenen zeigen."),
    fact("lehrplan", "Welche Erscheinungen gehören zu mittelalterlicher Judenverfolgung?", "Judengasse, Vertreibung und Pogrom", ["Lehen, Vasall und Treueeid", "Zunft, Markt und Stadtrecht", "Investitur, Bann und Buße"], "Ausgrenzung konnte rasch in Gewalt umschlagen.", "Ausgrenzung konnte rasch in Gewalt umschlagen. Sündenbock-Mechanismen eskalierten in Krisen."),
    fact("dec-t1", "Was geschah Juden zur Zeit des Schwarzen Todes häufig?", "Sie wurden zu Unrecht beschuldigt und verfolgt", ["Sie wurden überall unter besonderen Schutz gestellt", "Sie erhielten dieselben Rechte wie Christen", "Sie blieben von allen Vorwürfen völlig verschont"], "Sündenbock-Logik eskalierte Gewalt.", "Zwischen 1348 und 1351 wurden in Mitteleuropa Hunderte Gemeinden angegriffen oder vernichtet. Papst Clemens VI. erklärte 1348 die Vorwürfe für falsch, konnte die Gewalt aber nicht verhindern."),
    fact("dec-t2", "Was kennzeichnete die Duldung von Juden im Mittelalter?", "Sie war widerrufbar und unsicher", ["Sie war für immer fest zugesichert", "Sie bedeutete volle Gleichberechtigung", "Sie galt nur für getaufte Menschen"], "Sonderrecht blieb; Verfolgung konnte rasch folgen.", "Schutzbriefe galten oft nur für eine bestimmte Zahl von Jahren und mussten bezahlt werden. Herrscher konnten sie verpfänden oder an Städte weitergeben.")
  ],
  pairs: [
    pair("p1", "Pogrom", "Gewalt gegen jüdische Gemeinde", "Oft mit Plünderung."),
    pair("p2", "Judengasse", "Abgegrenztes Wohnviertel", "Kontrolle und Ausgrenzung."),
    pair("p3", "Schwarzer Tod", "Pestpandemie Mitte 14. Jh.", "Anlass für Verfolgungen. Die Seuche erreichte Europa 1347 über die Häfen des Mittelmeers."),
    pair("p4", "Sündenbock", "Unschuldigen die Schuld geben", "Mechanismen der Gewalt.")
  ],
  causeEffects: [
    causeEffect("Pestangst und Gerüchte", "Gewalt gegen jüdische Gemeinden", "Behauptungen über vergiftete Brunnen verbreiteten sich 1348 von Ort zu Ort."),
    causeEffect("Feindbilder und Legenden", "Rechtfertigung von Pogromen", "Solche Erzählungen entmenschlichten die Nachbarn und senkten die Hemmschwelle."),
    causeEffect("Widerruf der Duldung", "Vertreibung oder Vernichtung", "England wies 1290 und Spanien 1492 die jüdische Bevölkerung aus.")
  ],
  sources: [
    source("src1", "Welche Haltung zeigt die Quelle?", "„Man wies ihnen eigene Gassen zu und verbot den Umgang — angeblich zum Schutz, tatsächlich zur Trennung.“", "Erfundener Beispieltext (städtische Ausgrenzung)", "Sie entlarvt den Schutz als Vorwand zur Trennung", ["Sie lobt die eigenen Gassen als echten Schutz", "Sie fordert, die Trennung noch strenger zu machen", "Sie berichtet von gleichen Rechten für alle"] as [string, string, string], "Die Abtrennung war Ausgrenzung.", "Die Abtrennung war Ausgrenzung. In Frankfurt am Main entstand 1462 mit der Judengasse ein abgeschlossenes Wohngebiet.")
  ],
}

const k6Lb3Kreuzzuege: BioBank = {
  quelle: "Wikipedia: Kreuzzüge",
  url: "https://de.wikipedia.org/wiki/Kreuzzug",
  conceptPrefix: "ge:k6:kreuzzuege",
  facts: [
    fact("begriff", "Was waren die Kreuzzüge?", "Kriegszüge mit religiösem Anspruch", ["Pilgerreisen gänzlich ohne Waffen", "Handelsfahrten italienischer Städte", "Siedlungszüge nach Osten zur Elbe"], "Ab dem späten 11. Jahrhundert.", "Ab dem späten 11. Jahrhundert. Militärische Unternehmungen mit religiösem Anspruch, v. a. in den Vorderen Orient."),
    fact("jerusalem", "Warum war Jerusalem zentral?", "Die Stadt ist mehreren Religionen heilig", ["Die Stadt war der Sitz des Papstes", "Dort wurden die Kaiser des Reiches gekrönt", "Dort lag die Hauptstadt des Byzantinischen Reichs"], "Heiligkeit steigerte Mobilisierung.", "Heiligkeit steigerte Mobilisierung. Dort liegt die Grabeskirche, und 1099 eroberte ein Heer aus Westeuropa den Ort mit einem Massaker.", "Jerusalem ist für Christen eine ___ Stadt.", ["heilige"]),
    fact("motive", "Welche Motive spielten mit?", "Frömmigkeit, Macht, Abenteuer und Gewinn", ["Neugier auf Amerika und Seewege nach Indien", "Wunsch nach Gleichheit und freien Wahlen", "Allein die Suche nach neuen Handelswegen"], "Motive waren gemischt.", "Motive waren gemischt. Papst Urban II. rief 1095 in Clermont zu dem Unternehmen auf."),
    fact("dschihad", "Warum vergleicht man Kreuzzug und Dschihad als Kampfbegriffe?", "Beide dienten dazu, Gewalt religiös zu begründen", ["Beide Wörter bedeuten wörtlich „Fahrt zum Grab“", "Beide wurden vom Papst in Rom ausgerufen", "Beide bezeichnen ausschließlich friedliches Bemühen"], "Heilige Sprache sollte Kriege rechtfertigen.", "Heilige Sprache sollte Kriege rechtfertigen. Dschihad bedeutet wörtlich „Anstrengung“ und meint nicht nur Krieg. Vergleich heißt nicht Gleichsetzung jeder Praxis.", "Kreuzzug und ___ sind religiös aufgeladene Kampfbegriffe.", ["Dschihad"]),
    fact("gewalt", "Welche Folgen hatten Kreuzzüge?", "Gewalt, neue Herrschaften und Feindbilder", ["Dauerhaften Frieden zwischen den Religionen", "Das Ende des Handels im gesamten Mittelmeer", "Die Vereinigung der Kirchen in Ost und West"], "Zivilisten litten schwer.", "Zivilisten litten schwer. 1204 plünderten Teilnehmer des vierten Zuges sogar das christliche Konstantinopel."),
    fact("staaten", "Was entstanden zeitweise im Orient?", "Kreuzfahrerstaaten", ["Römische Provinzen", "Städte der Hanse", "Fränkische Teilreiche"], "Sie waren oft fragil.", "Sie waren oft fragil. Dazu gehörten das Königreich Jerusalem und das Fürstentum Antiochia; 1291 fiel mit Akkon die letzte große Festung."),
    fact("frage", "Warum ist „heiliger Krieg“ als Begriff kritisch zu prüfen?", "Er lässt Gewalt als gottgewollt erscheinen", ["Er bezeichnet in Wahrheit nur Handelsstreit", "Er wurde im Mittelalter nie verwendet", "Er meint ausschließlich die reine Verteidigung"], "Absolutheitsansprüche können Unrecht rechtfertigen.", "Absolutheitsansprüche können Unrecht rechtfertigen. Quellen zeigen Motive jenseits reiner Frömmigkeit."),
    fact("handel", "Gab es trotz Kriegen Kontakt?", "Ja, Handel und Austausch liefen weiter", ["Nein, beide Seiten mieden jeden Kontakt", "Ja, aber nur auf den Schlachtfeldern", "Nein, der Handel war völlig unterbrochen"], "Mit- und Gegeneinander zugleich.", "Mit- und Gegeneinander zugleich. Italienische Seestädte wie Venedig und Genua unterhielten Niederlassungen in den Häfen der Levante."),
    fact("urteil", "Zwischen welchen Polen muss man Kreuzzüge einordnen?", "Machtanspruch, Duldung und Austausch", ["Ritterturnier, Minnesang und Burgenbau", "Zunft, Ratsherrschaft und Stadtrecht", "Aussaat, Ernte und Frondienst"], "Gewalt und Kontakt bestanden oft zugleich.", "Gewalt und Kontakt bestanden oft zugleich. Pauschales Feiern oder Verdammen greift zu kurz."),
    fact("heute", "Welchen Gegenwartsbezug haben Debatten über „heilige Kriege“?", "Sie warnen vor Fanatismus im Namen der Religion", ["Sie zeigen, dass Religionen nur Krieg bringen", "Sie belegen, dass Abschottung Frieden schafft", "Sie haben für die Gegenwart keine Bedeutung"], "Historische Feindbilder warnen vor absoluten Wahrheitsansprüchen.", "Historische Feindbilder warnen vor absoluten Wahrheitsansprüchen. Urteil heißt: Gewalt im Namen der Religion ablehnen."),
    fact("dec-t1", "Warum brauchen Kreuzzüge kritisches Urteil?", "Gewalt wurde religiös gerechtfertigt", ["Es sind keine Quellen überliefert", "Sie verliefen völlig ohne Opfer", "Sie hatten keinerlei religiösen Anspruch"], "Absolutheitsanspruch, Duldung und Austausch sind zu bedenken.", "Absolutheitsanspruch, Duldung und Austausch sind zu bedenken. Kreuzzüge und Dschihad werden gegenübergestellt. Fanatismus soll abgelehnt werden."),
    fact("dec-t2", "Was waren Kreuzzüge vor allem?", "Kriegszüge mit Heilsversprechen", ["Handelsreisen mit Schutzbriefen", "Siedlungszüge in leeres Land", "Pilgerfahrten ohne jede Waffe"], "Gewalt und Feindbilder folgten.", "Gewalt und Feindbilder folgten. Kreuzzüge waren militärische Unternehmungen. Genau deshalb ist Urteil nötig.")
  ],
  pairs: [
    pair("p1", "Kreuzzug", "Christlicher Kriegszug mit Heilsanspruch", "Ab dem 11. Jahrhundert."),
    pair("p2", "Dschihad", "„Anstrengung“, auch religiös begründeter Kampf", "Als Kampfbegriff diente er wie der Kreuzzug zur Rechtfertigung von Gewalt; das Wort meint aber nicht nur Krieg."),
    pair("p3", "Jerusalem", "Heilige Stadt", "Mobilisierte Emotionen und Heere."),
    pair("p4", "Feindbild", "Vereinfachte Abwertung", "Kann lange nachwirken.")
  ],
  sorts: [
    sort("motive", "Ordne die Ereignisse vom frühesten zum spätesten:", ["Aufruf zum Ersten Kreuzzug","Vertrag zwischen Richard Löwenherz und Saladin","Kreuzfahrer plündern Konstantinopel"], "1095 rief der Papst zum Kreuzzug auf, 1192 folgte der Vertrag, 1204 die Plünderung.", "Wer an einem Zug teilnahm, handelte oft aus mehreren Beweggründen zugleich. Jüngere Adelssöhne ohne Erbe sahen darin zum Beispiel auch eine Möglichkeit zum Aufstieg.")
  ],
  causeEffects: [
    causeEffect("Heiligkeit Jerusalems", "Starke Mobilisierung von Kreuzfahrern", "Den Teilnehmern wurde zudem ein Ablass ihrer Sündenstrafen versprochen."),
    causeEffect("Religiöse Absolutheitsansprüche", "Legitimation von Gewalt", "Der Ruf „Gott will es“ soll die Menschen mitgerissen haben."),
    causeEffect("Krieg und Kontakt zugleich", "Mit- und Gegeneinander der Kulturen", "Sultan Saladin und Richard Löwenherz führten Krieg und verhandelten 1192 dennoch einen Vertrag.")
  ],
}

const k6Lb3AlAndalus: BioBank = {
  quelle: "Wikipedia: Al-Andalus",
  url: "https://de.wikipedia.org/wiki/Al-Andalus",
  conceptPrefix: "ge:k6:al-andalus",
  facts: [
    fact("begriff", "Was war Al-Andalus?", "Das muslimisch beherrschte Iberien", ["Das christliche Reich der Franken", "Ein Kreuzfahrerstaat im Orient", "Die Hauptstadt des Byzantinischen Reichs"], "Südspanien zeigt muslimisch-christliche Begegnung.", "Südspanien zeigt muslimisch-christliche Begegnung. 711 setzten Truppen aus Nordafrika über die Meerenge von Gibraltar, 1492 fiel mit Granada der letzte Herrschaftssitz."),
    fact("cordoba", "Wofür war Córdoba bekannt?", "Als Zentrum von Wissen und Macht", ["Als Sitz des Papstes in Spanien", "Als Hafen der Hanse im Norden", "Als Ort der Krönung Karls"], "Bibliotheken und Gelehrte prägten das Bild.", "Bibliotheken und Gelehrte prägten das Bild. Unter den Umayyaden wurde die Stadt 929 Sitz eines eigenen Kalifats."),
    fact("vielfalt", "Welche Religionsgruppen lebten dort?", "Muslime, Christen und Juden", ["Nur Muslime ohne Minderheiten", "Allein Christen und Germanen", "Nur Juden und Buddhisten"], "Zusammenleben war nicht konfliktfrei.", "Zusammenleben war nicht konfliktfrei. Zum Islam übergetretene Einheimische und arabisierte Christen, die Mozaraber, prägten die Gesellschaft mit.", "Es lebten Muslime, Christen und ___.", ["Juden"]),
    fact("duldung", "Was meint Duldung in diesem Kontext?", "Andere Religionen waren mit Auflagen erlaubt", ["Alle Religionen hatten dieselben Rechte", "Andere Religionen wurden sofort vertrieben", "Jeder musste den Glauben der Herrscher annehmen"], "Schutz gegen Abgaben und Einschränkungen.", "Schutz gegen Abgaben und Einschränkungen. Betroffene durften etwa keine neuen Gotteshäuser frei errichten und waren von hohen Ämtern teilweise ausgeschlossen.", "Andere Religionen wurden oft unter Auflagen ___.", ["geduldet"]),
    fact("austausch", "Welcher kulturelle Austausch fand statt?", "Sprache, Wissen und Baukunst wirkten hinüber", ["Jede Gruppe mied alles Wissen der anderen", "Nur Waffen wurden untereinander gehandelt", "Allein die lateinische Sprache setzte sich durch"], "Übersetzungen vermittelten Wissen.", "Übersetzungen vermittelten Wissen. Die Bewässerungstechnik und Pflanzen wie Zitrusfrüchte, Reis und Zuckerrohr veränderten die Landwirtschaft."),
    fact("konflikt", "Gab es in Al-Andalus nur friedliche Konvivenz?", "Nein, Duldung und Konflikt wechselten", ["Ja, alle lebten stets gleichberechtigt", "Nein, es herrschte ununterbrochen Krieg", "Ja, weil jede Gruppe für sich allein blieb"], "Zusammenleben war historisch brüchig und umkämpft.", "Zusammenleben war historisch brüchig und umkämpft. Idealisierung verfehlt die Quellenlage."),
    fact("architektur", "Welche Bauwerke prägen die Erinnerung?", "Moscheen und Paläste", ["Pfalzen und Hansekontore", "Amphitheater und Aquädukte", "Wehrtürme der Kreuzfahrer"], "Materielle Spuren bleiben sichtbar.", "Materielle Spuren bleiben sichtbar. Die Große Moschee von Córdoba und die Alhambra in Granada ziehen noch heute viele Besucher an."),
    fact("lehrplan", "Warum ist Al-Andalus ein wichtiges Beispiel?", "Dort trafen drei Religionen aufeinander", ["Dort lebte nur eine Religion für sich", "Dort herrschten durchgehend die Päpste", "Dort gab es niemals Krieg und Streit"], "Südspanien zeigt Duldung, Austausch und Konflikt im Wandel.", "Südspanien zeigt Duldung, Austausch und Konflikt im Wandel. Córdoba steht für kulturelle Blüte unter wechselnden Bedingungen."),
    fact("wissen", "Welche Wissensgebiete blühten?", "Philosophie, Medizin und Mathematik", ["Buchdruck, Dampfkraft und Elektrizität", "Allein das Kirchenrecht der Päpste", "Nur das Wissen über Ritterturniere"], "Gelehrte übersetzten und erweiterten Texte.", "Gelehrte übersetzten und erweiterten Texte. Ibn Ruschd, lateinisch Averroes, kommentierte dort im 12. Jahrhundert die Werke des Aristoteles."),
    fact("urteil", "Welches differenzierte Urteil ist angemessen?", "Weder verklären noch pauschal verurteilen", ["Als durchgehend friedliches Ideal feiern", "Als reine Zeit der Unterdrückung abtun", "Ohne Quellen nach heutigem Gefühl richten"], "Quellen und Wandel beachten.", "Quellen und Wandel beachten. 1066 wurden in Granada viele jüdische Einwohner ermordet, was die Grenzen der Duldung zeigt."),
    fact("dec-t1", "Wofür ist Al-Andalus ein historisches Beispiel?", "Für die Begegnung von Religionen", ["Für die Ostsiedlung an der Elbe", "Für die Teilung des Frankenreichs", "Für den Streit um die Investitur"], "Südspanien zeigt Duldung, Austausch und Konflikt.", "Südspanien zeigt Duldung, Austausch und Konflikt. Córdoba steht für kulturelle Blüte. Differenzierung ist nötig."),
    fact("dec-t2", "Welche Religionsgruppen lebten in Al-Andalus?", "Muslime, Christen und Juden", ["Nur Muslime und Buddhisten", "Allein Christen und Germanen", "Nur Christen und Hindus"], "Austausch und Konflikt kamen vor.", "Austausch und Konflikt kamen vor. Die Anhänger dreier Religionen lebten dort in wechselnden Verhältnissen.")
  ],
  pairs: [
    pair("p1", "Al-Andalus", "Muslimisch beherrschtes Iberien", "Sein Gebiet wurde im Lauf der Reconquista immer kleiner."),
    pair("p2", "Córdoba", "Kultur- und Wissenschaftszentrum", "Bedeutende Metropole."),
    pair("p3", "Duldung", "Zulassung unter Auflagen", "Nicht volle Gleichheit."),
    pair("p4", "Konvivenz", "Zusammenleben verschiedener Gruppen", "Historisch wechselhaft.")
  ],
  causeEffects: [
    causeEffect("Muslimische Herrschaft in Südspanien", "Duldung anderer Religionen unter Auflagen", "Nichtmuslime zahlten eine Kopfsteuer und konnten ihre Religion weiter ausüben."),
    causeEffect("Gelehrtenkultur in Córdoba", "Blüte von Wissenschaft und Architektur", "Herrscher wie al-Hakam II. ließen im 10. Jahrhundert Bücher in großer Zahl sammeln."),
    causeEffect("Wechselnde Machtverhältnisse", "Phasen von Druck und Konflikt", "Mit den Almoraviden und Almohaden kamen im 11. und 12. Jahrhundert strengere Dynastien aus Nordafrika.")
  ],
}

const k6Lb3Kulturtransfer: BioBank = {
  quelle: "Wikipedia: Islamische Wissenschaft",
  url: "https://de.wikipedia.org/wiki/Wissenschaft_im_islamischen_Mittelalter",
  conceptPrefix: "ge:k6:kulturtransfer",
  facts: [
    fact("medizin", "Welche Rolle spielte Medizin im Kulturkontakt?", "Heilwissen wurde übersetzt und gelehrt", ["Heilwissen blieb streng geheim in einer Stadt", "Heilwissen wanderte nur von Europa nach Osten", "Ärzte lehnten fremde Bücher durchweg ab"], "Gelehrte vermittelten Heilkunde über Sprachgrenzen.", "Gelehrte vermittelten Heilkunde über Sprachgrenzen. Transfer lief über Texte, Instrumente und Praxis.", "Medizinisches ___ wurde übersetzt und gelehrt.", ["Wissen"]),
    fact("wissenschaft", "Was kennzeichnet wissenschaftliche Blüte in islamischen Räumen?", "Forschung und Übersetzungen", ["Verzicht auf antike Schriften", "Verbot von Messungen am Himmel", "Lehre allein in lateinischer Sprache"], "Bibliotheken und Schulen waren Zentren.", "Bibliotheken und Schulen waren Zentren. In Bagdad förderten die Abbasiden im 8. und 9. Jahrhundert Übersetzungen. Bekannt ist das „Haus der Weisheit“, über dessen genaue Aufgaben die Forschung streitet.", "Blüte in Astronomie, Mathematik und ___.", ["Philosophie"]),
    fact("handel", "Wie förderte Handel den Transfer?", "Mit den Waren reisten Menschen und Ideen", ["Händler durften keine Nachrichten weitergeben", "Waren blieben stets im Herstellungsland", "Der Handel trennte die Kulturen voneinander"], "Mittelmeer und Landwege verbanden Räume.", "Mittelmeer und Landwege verbanden Räume. Die Technik der Papierherstellung gelangte so von China über Zentralasien bis nach Europa."),
    fact("uebersetzung", "Warum waren Übersetzungen wichtig?", "Sie machten Wissen in anderer Sprache zugänglich", ["Sie hielten fremdes Wissen von Europa fern", "Sie ersetzten das Forschen der Gelehrten ganz", "Sie dienten allein den Kaufleuten für Verträge"], "Arabisch, Latein und andere Sprachen spielten Rollen.", "Arabisch, Latein und andere Sprachen spielten Rollen. In Toledo übertrugen im 12. Jahrhundert christliche und jüdische Gelehrte, die Arabisch konnten, viele arabische Werke ins Lateinische."),
    fact("europa", "Wie wirkte Transfer auf Europa?", "Gelehrte entwickelten das Wissen weiter", ["Gelehrte verzichteten auf das neue Wissen", "Das Wissen blieb auf Spanien beschränkt", "Europa lieferte nur, ohne selbst zu lernen"], "Später Universitäten profitierten.", "Später Universitäten profitierten. Die indisch-arabischen Ziffern wurden durch Fibonaccis Rechenbuch von 1202 weithin bekannt."),
    fact("alltag", "Welche Alltagsgüter kamen über Handel?", "Gewürze und Stoffe", ["Kartoffeln und Mais", "Tomaten und Kakao", "Tabak und Gummi"], "Materieller Austausch begleitete Ideen.", "Materieller Austausch begleitete Ideen. Wörter wie „Zucker“, „Baumwolle“ und „Matratze“ verraten bis heute ihre arabische Herkunft."),
    fact("grenze", "War Transfer nur friedlich?", "Nein, es gab ihn auch trotz Konflikten", ["Ja, in Kriegszeiten ruhte er vollständig", "Ja, er setzte dauerhaften Frieden voraus", "Nein, Wissen kam nur als Kriegsbeute"], "Mit- und Gegeneinander.", "Mit- und Gegeneinander. Selbst während der Kreuzzugszeit handelten italienische Kaufleute mit Häfen in Ägypten und Syrien."),
    fact("quelle", "Woran erkennt man Transfer in Quellen?", "An Übersetzungen und übernommenen Formen", ["An völlig getrennten Sprachen und Schriften", "Allein an der Zahl der geführten Schlachten", "An Verboten, fremde Waren zu besitzen"], "Materielle und schriftliche Spuren.", "Materielle und schriftliche Spuren. Auch Lehnwörter wie „Algebra“ und „Ziffer“ sind sprachliche Hinweise."),
    fact("urteil", "Was zeigt kultureller Transfer trotz Kriegen?", "Austausch ist auch neben Konflikten möglich", ["Konflikte verhindern jeden Austausch völlig", "Austausch beendet von selbst jeden Krieg", "Nur Sieger können von anderen etwas lernen"], "Handel und Übersetzungen liefen nicht nur in Friedenszeiten.", "Handel und Übersetzungen liefen nicht nur in Friedenszeiten. Mit- und Gegeneinander schließen einander nicht aus."),
    fact("lehrplan", "Welche Felder trugen den Kulturkontakt besonders?", "Medizin, Wissenschaft und Handel", ["Ritterturniere, Minne und Jagd", "Lehnswesen, Fron und Zehnt", "Königswahl, Investitur und Bann"], "Über diese Wege zirkulierten Ideen und Praktiken.", "Über diese Wege zirkulierten Ideen und Praktiken. Materielle und geistige Güter hingen zusammen."),
    fact("dec-t1", "Welche Felder trugen den Kulturkontakt besonders?", "Medizin, Wissenschaft und Handel", ["Ritterturniere, Minne und Jagd", "Lehnswesen, Fron und Zehnt", "Königswahl, Investitur und Bann"], "Wissen wurde übersetzt und weitergegeben.", "Wissen wurde übersetzt und weitergegeben. Handel transportierte Ideen. Austausch bestand auch neben Konflikten."),
    fact("dec-t2", "Woran erkennt man wissenschaftlichen Kulturtransfer?", "An Übersetzungen und Gelehrtenkontakten", ["An getrennten Schulen ohne Briefwechsel", "An Kriegszügen und eroberten Burgen", "An Verboten fremder Bücher an Schulen"], "Europa profitierte später davon.", "Europa profitierte später davon. Übersetzungen und Gelehrtenkontakte belegen Transfer.")
  ],
  pairs: [
    pair("p1", "Übersetzung", "Vermittlung von Wissen zwischen Sprachen", "Schlüssel des Transfers."),
    pair("p2", "Medizin", "Heilkunde als Transferfeld", "Ärzte lernten aus übersetzten Werken arabischer und griechischer Autoren."),
    pair("p3", "Handelsnetz", "Wege für Waren und Ideen", "Mittelmeer und Landrouten."),
    pair("p4", "Gelehrtenkultur", "Pflege von Wissenschaft", "Bibliotheken und Schulen.")
  ],
  causeEffects: [
    causeEffect("Übersetzungen wissenschaftlicher Texte", "Weitergabe von Wissen über Sprachgrenzen", "Werke des Arztes Ibn Sina, lateinisch Avicenna, dienten lange als Lehrbuch an europäischen Universitäten."),
    causeEffect("Weite Handelsnetze", "Zirkulation von Waren und Ideen", "Die Seidenstraße und die Karawanenwege durch die Sahara gehörten zu diesen Verbindungen."),
    causeEffect("Gelehrtenzentren", "Blüte von Medizin und Astronomie", "Das Astrolabium wurde dort verfeinert und half bei der Bestimmung von Zeit und Gestirnhöhen.")
  ],
}

const k6Lb3ToleranzHeute: BioBank = {
  quelle: "Wikipedia: Religionsfreiheit",
  url: "https://de.wikipedia.org/wiki/Religionsfreiheit",
  conceptPrefix: "ge:k6:toleranz-heute",
  facts: [
    fact("vielfalt", "Was meint kulturelle Vielfalt?", "Zusammenleben verschiedener Lebensweisen", ["Anpassung aller an eine Lebensweise", "Getrennte Länder für jede einzelne Kultur", "Vorrang der ältesten Kultur vor anderen"], "Unterschiede prägen Gesellschaften dauerhaft.", "Unterschiede prägen Gesellschaften dauerhaft. Vielfalt verlangt Regeln des respektvollen Umgangs.", "Kulturelle ___ meint unterschiedliches Zusammenleben.", ["Vielfalt"]),
    fact("anwenden", "Wie kann historisches Wissen zu Kulturkontakt heute helfen?", "Es hilft, aktuelle Fälle einzuordnen", ["Es liefert fertige Urteile über Gruppen", "Es zeigt, dass Kontakt stets im Streit endet", "Es macht das Zuhören heute überflüssig"], "Vergangenheit liefert keine fertigen Rezepte, aber Orientierung.", "Vergangenheit liefert keine fertigen Rezepte, aber Orientierung. Konkrete Beispiele machen Urteil übbar."),
    fact("fundamentalismus", "Was kennzeichnet religiösen Fundamentalismus grob?", "Die eigene Deutung als einzig wahre setzen", ["Viele Deutungen nebeneinander achten", "Religion und Staat streng trennen", "Jeden Glauben gleich für wahr halten"], "Fundamentalismus und Terrorismus stehen für absolute Wahrheitsansprüche und Gewalt.", "Fundamentalismus und Terrorismus stehen für absolute Wahrheitsansprüche und Gewalt. Pluralität und absolute Alleingeltung stehen im Widerspruch.", "Fundamentalismus hängt mit ___ zusammen.", ["Absolutheitsanspruch"]),
    fact("terror", "Warum thematisiert man Terrorismus im Geschichtsunterricht?", "Gewalt im Namen von Ideologien wirkt bis heute", ["Terrorismus gehört allein zur fernen Vergangenheit", "Terrorismus geht stets nur von einer Religion aus", "Terrorismus hat mit Überzeugungen nichts zu tun"], "Fanatismus zerstört Zusammenleben und Rechte.", "Fanatismus zerstört Zusammenleben und Rechte. Historische Feindbilder helfen, Mechanismen zu erkennen."),
    fact("freiheit", "Was schützt Religionsfreiheit?", "Glauben zu haben, zu wechseln oder keinen zu haben", ["Allein den Glauben, den die Mehrheit im Land hat", "Jede Handlung, sobald sie religiös begründet wird", "Nur den Glauben, in den man hineingeboren wurde"], "Religionsfreiheit gehört zu den Grundrechten.", "Diese Freiheit ist in Deutschland als Grundrecht geschützt. Rechtliche Grenzen schützen zugleich die Freiheit anderer."),
    fact("toleranz", "Was meint Toleranz hier?", "Andere achten, ohne jedes eigene Urteil aufzugeben", ["Jeder Meinung zustimmen, um Streit zu vermeiden", "Andere dulden, solange sie sich völlig anpassen", "Sich für die Überzeugungen anderer nicht interessieren"], "Toleranz ≠ Beliebigkeit.", "Toleranz ≠ Beliebigkeit. Das Wort stammt vom lateinischen „tolerare“, was ertragen oder erdulden bedeutet."),
    fact("fanatismus", "Welche Haltung ist gegenüber religiösem Fanatismus angemessen?", "Aufmerksam sein und ihm widersprechen", ["Wegschauen, um Streit zu vermeiden", "Ganze Religionen dafür verurteilen", "Ihn als normale Meinung hinnehmen"], "Toleranz heißt nicht Gleichgültigkeit gegenüber Gewalt.", "Toleranz heißt nicht Gleichgültigkeit gegenüber Gewalt. Religionsfreiheit speist sich aus Schutz und Kritik zugleich."),
    fact("geschichte", "Warum hilft Geschichte bei aktuellen Debatten?", "Man erkennt Muster von Konflikt und Austausch", ["Man findet für jede Frage eine fertige Lösung", "Man sieht, dass sich alles genau wiederholt", "Man kann die Gegenwart ohne Prüfung deuten"], "Nicht Gleichsetzen, sondern urteilen lernen.", "Nicht Gleichsetzen, sondern urteilen lernen. Wer frühere Feindbilder kennt, kann ähnliche Redeweisen in heutigen Medien leichter bemerken."),
    fact("verantwortung", "Was meint Verantwortungsbereitschaft bei kultureller Vielfalt?", "Für Respekt und gegen Ausgrenzung eintreten", ["Die Verantwortung allein dem Staat überlassen", "Nur die eigene Gruppe bei Streit verteidigen", "Konflikten aus dem Weg gehen und schweigen"], "Urteil allein reicht nicht — Haltung wird im Handeln sichtbar.", "Urteil allein reicht nicht — Haltung wird im Handeln sichtbar. Geschichte schärft Sensibilität für Minderheitenrechte."),
    fact("beispiel", "Warum kann Religionsfreiheit in einer pluralen Gesellschaft Konflikte entschärfen?", "Sie schützt verschiedene Überzeugungen vor Zwang", ["Sie verpflichtet alle auf den Glauben der Mehrheit", "Sie verbietet jedes Gespräch über den Glauben", "Sie erlaubt jeder Gruppe, eigene Gesetze zu machen"], "Rechtlicher Schutz mindert Willkür gegen Minderheiten.", "Religionsfreiheit schützt Glauben, Glaubenswechsel und Nichtglauben in rechtlichen Grenzen. Sie verhindert, dass eine Gruppe den anderen ihren Weg aufzwingt. Genau deshalb ist sie für Vielfalt und Toleranz zentral."),
    fact("dec-t1", "Wozu hilft historisches Wissen zum Kulturzusammentreffen?", "Aktuelle Beispiele besser zu verstehen", ["Die Zukunft sicher vorherzusagen", "Heutige Konflikte gleichzusetzen", "Eine Kultur als beste zu beweisen"], "Ziel ist Einsatz für Toleranz.", "Ziel ist Einsatz für Toleranz. Kulturelle Vielfalt, Fundamentalismus und Terrorismus werden genannt. Geschichte schärft Urteil."),
    fact("dec-t2", "Welche Haltung ist gegenüber religiösem Fanatismus angemessen?", "Hinsehen und klar widersprechen", ["Schweigen, um niemanden zu reizen", "Alle Gläubigen misstrauisch ansehen", "Abwarten, bis er von selbst endet"], "Religionsfreiheit schließt Ablehnung von Fanatismus ein.", "Religionsfreiheit schließt Ablehnung von Fanatismus ein. Fanatismus soll abgelehnt werden. Genau das ist Werteorientierung.")
  ],
  pairs: [
    pair("p1", "Religionsfreiheit", "Recht auf Glauben oder Nichtglauben", "Grundrechtlicher Schutz."),
    pair("p2", "Fundamentalismus", "Absolutheitsanspruch", "Wer so denkt, lässt oft nur die eigene Auslegung gelten."),
    pair("p3", "Toleranz", "Achtung anderer Überzeugungen", "Der Begriff geht auf das lateinische Wort für ertragen zurück."),
    pair("p4", "Vielfalt", "Unterschiedliche Kulturen im Zusammenleben", "In vielen Städten leben heute Menschen mit sehr verschiedenen Bräuchen nebeneinander.")
  ],
  causeEffects: [
    causeEffect("Absolutheitsanspruch", "Gefahr von Intoleranz und Gewalt", "Ein Beispiel ist die Gewalt während der Konfessionskriege in Europa im 16. und 17. Jahrhundert."),
    causeEffect("Religionsfreiheit", "Schutz vielfältiger Überzeugungen", "Artikel 4 des Grundgesetzes garantiert die Freiheit des Glaubens und die ungestörte Religionsausübung."),
    causeEffect("Historisches Urteil üben", "Bessere Einschätzung aktueller Konflikte", "Dabei hilft es, Perspektiven der Beteiligten zu unterscheiden und Quellen auf ihre Absicht zu prüfen.")
  ],
  sources: [
    source("src1", "Welche Forderung steckt in der Aussage?", "„Wer Freiheit der Religion will, muss Fanatismus widersprechen — auch wenn der im Namen des eigenen Glaubens spricht.“", "Erfundener Beispieltext (Wertehaltung)", "Auch dem Fanatismus im eigenen Glauben widersprechen", ["Nur dem Fanatismus anderer Religionen widersprechen", "Religionsfreiheit allein für die Mehrheit sichern", "Zu Glaubensfragen am besten gar nichts sagen"] as [string, string, string], "Religionsfreiheit gilt für alle, nicht nur für die eigene Gruppe.", "Glaubensfreiheit endet dort, wo sie die Rechte anderer verletzt. In Deutschland schützt Artikel 4 des Grundgesetzes dieses Recht.")
  ],
}
/** Existing dense banks remapped / kept for LB2+LB3 continuity. */
export const GESCHICHTE_DENSE_K6_LB23_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k6-lb2-frankenreich': geschichteReleasedBankGenerate(k6Lb2Frankenreich),
  'ge-k6-lb2-reichsbildung': geschichteReleasedBankGenerate(k6Lb2Reichsbildung),
  'ge-k6-lb2-missionierung': geschichteReleasedBankGenerate(k6Lb2Missionierung),
  'ge-k6-lb2-ostkolonisation': geschichteReleasedBankGenerate(k6Lb2Ostkolonisation),
  'ge-k6-lb2-heiliges-reich': geschichteReleasedBankGenerate(k6Lb2HeiligesReich),
  'ge-k6-lb2-weltlich-geistlich': geschichteReleasedBankGenerate(k6Lb2WeltlichGeistlich),
  'ge-k6-lb2-grundherrschaft': geschichteReleasedBankGenerate(k6Lb2Grundherrschaft),
  'ge-k6-lb2-burg-ritter': geschichteReleasedBankGenerate(k6Lb2BurgRitter),
  'ge-k6-lb2-alltag-froemmigkeit': geschichteReleasedBankGenerate(k6Lb2AlltagFroemmigkeit),
  'ge-k6-lb2-kloester': geschichteReleasedBankGenerate(k6Lb2Kloester),
  'ge-k6-lb3-juden': geschichteReleasedBankGenerate(k6Lb3Juden),
  'ge-k6-lb3-juden-verfolgung': geschichteReleasedBankGenerate(k6Lb3JudenVerfolgung),
  'ge-k6-lb3-kreuzzuege': geschichteReleasedBankGenerate(k6Lb3Kreuzzuege),
  'ge-k6-lb3-al-andalus': geschichteReleasedBankGenerate(k6Lb3AlAndalus),
  'ge-k6-lb3-kulturtransfer': geschichteReleasedBankGenerate(k6Lb3Kulturtransfer),
  'ge-k6-lb3-toleranz-heute': geschichteReleasedBankGenerate(k6Lb3ToleranzHeute),
}
