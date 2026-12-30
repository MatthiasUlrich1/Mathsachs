/**
 * Dense Geschichte subtopics under Sachsen Lehrplan LBs (lplanid=65).
 * Schlaukopf Gym-Themes mapped into correct Lernbereiche; Formulierungen original.
 * Alle Topics: released:false (Entwickler). K6 LB1 Rom bleibt in geschichte6.ts.
 */
import type { BioBank } from './biologieBank'
import { geschichteBankGenerate, geschichteReleasedBankGenerate } from './geschichteBank'
import type { Topic } from './types'

const fact = (
  concept: string,
  prompt: string,
  answer: string,
  wrong: [string, string, string],
  explanation: string,
  wissen: string,
  gap: string,
  gapAccepted: string[],
) => ({ concept, prompt, answer, wrong, explanation, wissen, gap, gapAccepted })

const pair = (concept: string, term: string, meaning: string, wissen: string) => ({
  concept, term, meaning, wissen,
})

const tf = (
  concept: string,
  statement: string,
  correct: boolean,
  explanation: string,
  wissen: string,
) => ({ concept, statement, correct, explanation, wissen })

const k5Quellen: BioBank = {
  quelle: "Wikipedia: Historische Quelle",
  url: "https://de.wikipedia.org/wiki/Historische_Quelle",
  conceptPrefix: "ge:k5:quellen",
  facts: [
    fact("primär", "Was ist eine Primärquelle?", "Ein Zeugnis aus der Zeit des Ereignisses selbst", ["Ein später verfasstes Werk über das Ereignis", "Das älteste Schulbuch, das das Ereignis erklärt", "Die erste Quelle, die ein Forscher dazu liest"], "Primärquellen entstehen in der Zeit des Geschehens.", "Primärquellen entstehen in der Zeit des Geschehens. Sekundärquellen werten sie später aus. Die Unterscheidung hilft, Nähe zum Ereignis einzuschätzen.", "Eine ___ entsteht in der Zeit des Ereignisses.", ["Primärquelle"]),
    fact("sekundär", "Was ist eine Sekundärquelle?", "Eine spätere Darstellung, die frühere Zeugnisse auswertet", ["Ein Zeugnis, das zur Zeit des Ereignisses selbst entstand", "Eine Quelle, die nur halb so glaubwürdig wie andere ist", "Eine Abschrift, die den Wortlaut einer Urkunde wiedergibt"], "Sekundärquellen entstehen später und ordnen Primärquellen ein.", "Sekundärquellen entstehen später und ordnen Primärquellen ein. Schulbücher gehören dazu. Sie ersetzen keine Quellenkritik.", "Eine ___ wertet Ereignisse später aus.", ["Sekundärquelle"]),
    fact("kritik", "Was prüft Quellenkritik vor allem?", "Herkunft, Absicht und Glaubwürdigkeit einer Quelle", ["Alter, Verkaufswert und Seltenheit eines Fundstücks", "Länge, Schmuck und Schönheit der Schrift einer Quelle", "Ob eine Quelle zur eigenen Meinung der Leser passt"], "Quellenkritik fragt, wer wann warum etwas hinterlassen hat.", "Quellenkritik fragt, wer wann warum etwas hinterlassen hat. Ohne Kritik drohen Fehlschlüsse. Das gilt für Texte, Bilder und Funde.", "Quellenkritik prüft Herkunft, Absicht und ___.", ["Glaubwürdigkeit","Aussagekraft"]),
    fact("überrest", "Was sind Überreste?", "Spuren, die nicht als Geschichtsbericht geschaffen wurden", ["Berichte, die für die Nachwelt verfasst wurden", "Darstellungen heutiger Forscher über frühere Zeiten", "Erzählungen, die man nur mündlich weitergegeben hat"], "Überreste wie Werkzeuge oder Akten entstanden oft für den Alltag.", "Überreste wie Werkzeuge oder Akten entstanden oft für den Alltag. Historiker erschließen daraus Informationen. Der Fundkontext ist wichtig.", "___ sind Spuren, die nicht als Geschichtserzählung gedacht waren.", ["Überreste"]),
    fact("tradition", "Was sind Traditionsquellen?", "Quellen, die bewusst Erinnerung weitergeben wollen", ["Spuren, die zufällig im Alltag zurückgeblieben sind", "Gegenstände, die man nur bei Grabungen finden kann", "Werke heutiger Forscher über vergangene Zeiten"], "Traditionsquellen wollen etwas bewahren oder deuten, etwa Chroniken.", "Traditionsquellen wollen etwas bewahren oder deuten, etwa Chroniken. Sie sind wertvoll, aber oft parteilich. Deshalb braucht es kritische Prüfung.", "Traditionsquellen wollen Erinnerung oder ___ weitergeben.", ["Deutung"]),
    fact("bild", "Warum sind Bildquellen besonders vorsichtig zu deuten?", "Weil sie Absichten und Sichtweisen zeigen", ["Weil sie stets das zeigen, was wirklich geschah", "Weil sie erst lange nach der Schrift entstanden", "Weil sie nichts über ihre Auftraggeber verraten"], "Bilder sind keine neutralen Abbilder.", "Bilder sind keine neutralen Abbilder. Künstler oder Auftraggeber setzen Schwerpunkte. Historiker fragen nach Kontext und Absicht.", "Bildquellen können ___ und Absichten enthalten.", ["Perspektiven","Symbole"]),
    fact("lücke", "Warum bleiben historische Deutungen oft unsicher?", "Weil Quellen lückenhaft oder parteiisch sind", ["Weil Forscher Quellen nicht vergleichen dürfen", "Weil alle Quellen erst heute geschrieben werden", "Weil man Funde grundsätzlich nicht datieren kann"], "Quellen decken nie alles ab.", "Quellen decken nie alles ab. Lücken und Interessen begrenzen Sicherheit. Deshalb sprechen Historiker von Rekonstruktion.", "Historische Deutung bleibt oft unsicher, weil Quellen ___ sein können.", ["lückenhaft","parteilich"]),
    fact("sachsen-fund", "Warum sind archäologische Funde in Sachsen für Orientierung wichtig?", "Weil sie regionale Vergangenheit materiell belegen", ["Weil sie alle Fragen zur Vergangenheit beantworten", "Weil sie stets mit genauen Jahreszahlen versehen sind", "Weil sie schriftliche Berichte überflüssig machen"], "Regionale Funde machen Vergangenheit vor Ort greifbar.", "Regionale Funde machen Vergangenheit vor Ort greifbar. Sie ergänzen schriftliche Quellen. Museumsbesuche helfen bei der Einordnung.", "Archäologische Funde belegen ___ Vergangenheit materiell.", ["regionale","lokale"]),
  ],
  pairs: [
    pair("p1", "Primärquelle", "Zeugnis aus der Zeit des Ereignisses", "Entsteht im Geschehen selbst."),
    pair("p2", "Quellenkritik", "Prüfung von Herkunft und Glaubwürdigkeit", "Ohne Kritik drohen Fehldeutungen."),
    pair("p3", "Überrest", "Spur ohne Geschichtserzählungsabsicht", "Werkzeuge und Akten sind typische Überreste."),
    pair("p4", "Traditionsquelle", "Bewusst weitergegebene Erinnerung", "Eine Chronik oder eine Sage will etwas für spätere Menschen festhalten. Sie erzählt aus einer bestimmten Sicht und muss deshalb geprüft werden."),
  ],
  trueFalse: [
    tf("t1", "Historiker prüfen Quellen auf Herkunft, Absicht und Glaubwürdigkeit.", true, "Quellenkritik ist Grundlage historischer Arbeit.", "Quellenkritik ist Grundlage historischer Arbeit. Sie gilt für Texte und Funde. Ohne sie entstehen leicht Fehlschlüsse."),
  ],
}

const k5Zeitrechnung: BioBank = {
  quelle: "Wikipedia: Chronologie",
  url: "https://de.wikipedia.org/wiki/Chronologie",
  conceptPrefix: "ge:k5:zeitrechnung",
  facts: [
    fact("zeitstrahl", "Wozu dient ein Zeitstrahl?", "Ereignisse von früher nach später zu ordnen", ["Entfernungen zwischen wichtigen Orten abzulesen", "Die Ursachen eines Ereignisses zu beweisen", "Die Echtheit von alten Funden zu überprüfen"], "Ein Zeitstrahl macht Abstände und Reihenfolgen sichtbar.", "Ein Zeitstrahl macht Abstände und Reihenfolgen sichtbar. Er ist ein zentrales Orientierungsinstrument. Epochengrenzen werden so vergleichbar.", "Der ___ ordnet Ereignisse chronologisch.", ["Zeitstrahl"]),
    fact("epoche", "Was meint „Epoche“?", "Einen längeren Zeitraum mit gemeinsamen Merkmalen", ["Ein Jahr, in dem etwas Wichtiges geschah", "Die Lebenszeit eines einzelnen Herrschers", "Einen Zeitraum von genau hundert Jahren"], "Epochen fassen Zeiträume mit typischen Merkmalen zusammen.", "Epochen fassen Zeiträume mit typischen Merkmalen zusammen. Grenzen sind oft fließend. Historiker setzen sie zur Orientierung.", "Eine ___ fasst einen längeren Zeitraum zusammen.", ["Epoche"]),
    fact("vc", "Was bedeutet „v. Chr.“?", "Vor Christus — Jahre vor Christi Geburt", ["Nach Christus — Jahre seit Christi Geburt", "Von Christus — Jahre zu Christi Lebzeiten", "Vor Chronik — Jahre ohne schriftliche Berichte"], "„v. Chr.“ heißt „vor Christus“: Man zählt die Jahre vor Christi Geburt rückwärts.", "„v. Chr.“ zählt rückwärts vor Beginn der christlichen Zeitrechnung. „n. Chr.“ zählt vorwärts. Antike Daten sind oft Schätzungen.", "___ bedeutet Jahre vor der christlichen Zeitrechnung.", ["v. Chr.","vor Christus"]),
    fact("nc", "Was bedeutet „n. Chr.“?", "Nach Christus — Jahre seit Christi Geburt", ["Vor Christus — Jahre vor Christi Geburt", "Neues Chronikjahr — Jahre seit der ersten Schrift", "Nach Caesar — Jahre seit dem Tod Caesars"], "„n. Chr.“ heißt „nach Christus“: Man zählt die Jahre seit Christi Geburt.", "„n. Chr.“ zählt Jahre nach dem Beginn der christlichen Zeitrechnung. Viele Kalender folgen diesem Schema. Andere Kulturen nutzen eigene Systeme.", "___ steht für Jahre nach Beginn der christlichen Zeitrechnung.", ["n. Chr.","nach Christus"]),
    fact("datierung", "Warum ist Datierung eine Orientierungshilfe?", "Weil sie Ereignisse in eine gemeinsame Zeitordnung bringt", ["Weil sie die Prüfung der Quellen überflüssig macht", "Weil sie zeigt, wer in einem Streit recht hatte", "Weil sie alle Ursachen eines Ereignisses erklärt"], "Datierung verbindet Ereignisse mit Jahren oder Epochen.", "Datierung verbindet Ereignisse mit Jahren oder Epochen. So werden Vergleiche möglich. Ohne Datierung bleibt Geschichte unübersichtlich.", "Datierung bringt Ereignisse in eine gemeinsame ___.", ["Zeitordnung","Ordnung"]),
    fact("unterschied", "Warum gibt es unterschiedliche Zeitrechnungen?", "Weil Kulturen eigene Kalender entwickelten", ["Weil die Sonne früher in jedem Land anders lief", "Weil jeder Forscher sein eigenes Startjahr wählt", "Weil ein Jahr früher überall zehn Monate hatte"], "Kalender und Epochenbezug hängen von Kultur und Religion ab.", "Kalender und Epochenbezug hängen von Kultur und Religion ab. Historiker rechnen Systeme oft um. Das erfordert Sorgfalt.", "Unterschiedliche Zeitrechnungen entstehen durch andere ___.", ["Bezugspunkte","Kalender"]),
    fact("rekonstruktion", "Was meint Geschichte als Rekonstruktion?", "Vergangenheit wird aus Quellen erschlossen und gedeutet", ["Vergangenheit wird von jedem Forscher frei erfunden", "Vergangenheit liegt in den Quellen vollständig vor", "Vergangenheit wird durch Nachspielen wiederholt"], "Vergangenheit ist nicht mehr direkt beobachtbar.", "Vergangenheit ist nicht mehr direkt beobachtbar. Historiker rekonstruieren sie aus Spuren. Deutungen können sich mit neuen Funden ändern.", "Geschichte ist eine ___ aus Quellen.", ["Rekonstruktion"]),
    fact("frage", "Warum ist Fragen an die Geschichte wichtig?", "Weil klare Fragen die Auswertung leiten", ["Weil Fragen die Quellen glaubwürdiger machen", "Weil Fragen die Prüfung der Belege ersetzen", "Weil Quellen nur eine einzige Frage zulassen"], "Gute historische Arbeit beginnt mit Fragen.", "Gute historische Arbeit beginnt mit Fragen. Sie steuern, wonach man in Quellen sucht. So wird Orientierung methodisch.", "Klare ___ steuern die Auswertung von Quellen.", ["Fragen"]),
  ],
  pairs: [
    pair("p1", "Chronologie", "Zeitliche Reihenfolge", "Ordnet, was früher und später geschah."),
    pair("p2", "Epoche", "Längerer Zeitraum mit Merkmalen", "Dient der Orientierung."),
    pair("p3", "Zeitstrahl", "Grafische chronologische Ordnung", "Macht Abstände sichtbar."),
    pair("p4", "Jahrhundert", "Zeitraum von hundert Jahren", "Mit Jahrhunderten lassen sich lange Zeiten übersichtlich ordnen. Das 1. Jahrhundert n. Chr. umfasst die Jahre 1 bis 100."),
  ],
  trueFalse: [
    tf("t1", "Ein Zeitstrahl zeigt Ereignisse in zufälliger Reihenfolge.", false, "Ein Zeitstrahl ist chronologisch geordnet.", "Ein Zeitstrahl ist chronologisch geordnet. Zufällige Reihenfolge zerstört Orientierung. Abstände werden so sichtbar."),
  ],
}

const k5SteinzeitDetail: BioBank = {
  quelle: "Wikipedia: Steinzeit",
  url: "https://de.wikipedia.org/wiki/Steinzeit",
  conceptPrefix: "ge:k5:steinzeit-detail",
  facts: [
    fact("paleo", "Wovon lebten Menschen in der Altsteinzeit vor allem?", "Von Jagen, Sammeln und Fischen", ["Von Ackerbau und dem Anbau von Getreide", "Von der Zucht von Rindern und Schafen", "Vom Handel mit Vorräten aus Städten"], "In der Altsteinzeit lebten Menschen als Jäger und Sammler.", "In der Altsteinzeit lebten Menschen als Jäger und Sammler. Gruppen waren oft mobil. Werkzeuge aus Stein und Knochen prägten den Alltag.", "Altsteinzeitliche Menschen lebten als ___.", ["Jäger und Sammler","Wildbeuter"]),
    fact("neo", "Was kennzeichnet die Jungsteinzeit besonders?", "Ackerbau, Viehzucht und sesshafte Dörfer", ["Jagd und Sammeln in wandernden Gruppen", "Städte, Schrift und Könige in Palästen", "Werkzeuge und Waffen aus Eisen"], "Im Neolithikum begannen Ackerbau und Viehzucht.", "Im Neolithikum begannen Ackerbau und Viehzucht. Sesshaftigkeit veränderte Gesellschaft und Landschaft. Das gilt als Umbruch zum bäuerlichen Leben.", "Die Jungsteinzeit bringt ___ und Viehzucht.", ["Ackerbau","Landwirtschaft"]),
    fact("revolution", "Was meint die „jungsteinzeitliche Revolution“?", "Den Übergang zum Ackerbau", ["Den Beginn der Arbeit mit Eisen", "Den Sturz der ersten Pharaonen", "Die Erfindung der Keilschrift"], "Der Begriff beschreibt den tiefen Wandel von Wildbeutern zu Bauern.", "Der Begriff beschreibt den tiefen Wandel von Wildbeutern zu Bauern. Vorräte, Dörfer und neue Arbeitsweisen entstanden. Die Naturbeziehung veränderte sich stark.", "Die jungsteinzeitliche Revolution meint den Übergang zur ___.", ["Landwirtschaft","Sesshaftigkeit"]),
    fact("feuer", "Welche Bedeutung hatte die Beherrschung des Feuers?", "Wärme, Schutz, Nahrung zubereiten, Licht", ["Schmelzen von Eisen für Werkzeuge und Waffen", "Brennen der ersten Ziegel für große Städte", "Antrieb für Räder und frühe Wagen"], "Feuer spendete Wärme und Licht und ermöglichte gekochte Nahrung.", "Feuer spendete Wärme und Licht und ermöglichte gekochte Nahrung. Es war zentral für Lagerleben. Die Kontrolle über Feuer war ein Kulturtechnik-Schritt.", "Feuer diente u. a. der ___.", ["Wärme","Nahrungszubereitung"]),
    fact("höhle", "Wofür sind Höhlenmalereien bekannt?", "Als frühe Kunst, vielleicht für Rituale", ["Als erste Schrift mit festen Zeichen", "Als genaue Karten der Jagdgebiete", "Als Schmuck von Königspalästen"], "Höhlenmalereien zeigen Tiere und Zeichen der Eiszeit.", "Höhlenmalereien zeigen Tiere und Zeichen der Eiszeit. Sie belegen symbolisches Denken. Der genaue Zweck wird diskutiert.", "Höhlenmalereien belegen frühe ___.", ["Bildkunst","Kunst"]),
    fact("sess", "Was bedeutet Sesshaftigkeit?", "Dauerhaftes Wohnen an einem Ort", ["Ständiges Weiterziehen mit den Herden", "Sitzen beim Herstellen von Werkzeugen", "Gemeinsames Jagen in festen Gruppen"], "Sesshaftigkeit meint festes Wohnen mit Häusern und Feldern.", "Sesshaftigkeit meint festes Wohnen mit Häusern und Feldern. Sie erleichtert Vorräte und Spezialisierung. Nomadisches Leben bleibt daneben bestehen.", "Sesshaftigkeit heißt dauerhaftes ___ an einem Ort.", ["Wohnen","Leben"]),
    fact("vergleich", "Worin unterscheiden sich Alt- und Jungsteinzeit besonders?", "Umherziehende Jäger statt sesshafter Bauern", ["Sesshafte Bauern statt umherziehender Händler", "Leben mit Feuer statt Leben ohne Feuer", "Werkzeuge aus Eisen statt Werkzeugen aus Bronze"], "Altsteinzeit: oft mobile Wildbeuter.", "Altsteinzeit: oft mobile Wildbeuter. Jungsteinzeit: Ackerbau, Viehzucht, Dörfer. Der Vergleich zeigt einen grundlegenden Lebenswandel.", "Die Jungsteinzeit bringt gegenüber der Altsteinzeit vor allem ___.", ["Sesshaftigkeit","Ackerbau"]),
    fact("natur", "Wie war das Verhältnis zur Natur in der Steinzeit grob geprägt?", "Durch starke Abhängigkeit und Nutzung lokaler Ressourcen", ["Durch völlige Unabhängigkeit von Wetter und Tieren", "Durch große Bewässerungsanlagen an den Flüssen", "Durch Handel mit Vorräten aus fernen Städten"], "Steinzeitliche Gruppen hingen von Klima, Tieren und Pflanzen ab.", "Steinzeitliche Gruppen hingen von Klima, Tieren und Pflanzen ab. Werkzeuge halfen bei der Nutzung. Religion und Kunst spiegelten oft Naturbezüge.", "Steinzeitliches Leben hing stark von der ___ ab.", ["Natur"]),
  ],
  pairs: [
    pair("p1", "Altsteinzeit", "Jagen und Sammeln, oft mobil", "Werkzeuge aus Stein und Knochen."),
    pair("p2", "Jungsteinzeit", "Ackerbau, Viehzucht, Sesshaftigkeit", "Der Übergang dorthin heißt auch neolithische Revolution."),
    pair("p3", "Sesshaftigkeit", "Dauerhaftes Wohnen an einem Ort", "Ermöglicht Vorräte und Spezialisierung."),
    pair("p4", "Faustkeil", "Steinwerkzeug der Altsteinzeit", "Der Faustkeil wurde aus einem Stein zurechtgeschlagen und lag gut in der Hand. Man konnte damit zum Beispiel schneiden, schaben und hacken."),
  ],
  trueFalse: [
    tf("t1", "Die Jungsteinzeit bringt Ackerbau und sesshafte Dörfer.", true, "Ackerbau und Viehzucht veränderten das Zusammenleben.", "Ackerbau und Viehzucht veränderten das Zusammenleben. Sesshaftigkeit wurde typisch. Das unterscheidet sie klar von vielen altsteinzeitlichen Lebensweisen."),
  ],
}

const k5Aegypten: BioBank = {
  quelle: "Wikipedia: Altes Ägypten",
  url: "https://de.wikipedia.org/wiki/Altes_%C3%84gypten",
  conceptPrefix: "ge:k5:aegypten",
  facts: [
    fact("nil", "Warum war der Nil für Ägypten entscheidend?", "Seine Überschwemmungen düngten die Felder", ["Sein Salzwasser hielt Schädlinge vom Land fern", "Er führte im Sommer gar kein Wasser mehr", "Er schützte das Land vor jeder Überflutung"], "Nilüberschwemmungen brachten fruchtbaren Schlamm.", "Nilüberschwemmungen brachten fruchtbaren Schlamm. Landwirtschaft hing vom Fluss ab. Kalender und Verwaltung organisierten Aussaat.", "Der Nil brachte ___ auf die Felder.", ["Schlamm","Fruchtbarkeit","Wasser"]),
    fact("pharao", "Wer stand an der Spitze des ägyptischen Staates?", "Der Pharao mit religiöser und politischer Macht", ["Ein Hohepriester, den das Volk jährlich wählte", "Ein oberster Schreiber, den die Bauern bestimmten", "Ein Rat aus Adligen, der die Gesetze abstimmte"], "Der Pharao galt als zentraler Herrscher.", "Der Pharao galt als zentraler Herrscher. Religion und Staat waren eng verbunden. Beamte unterstützten Verwaltung und Bauvorhaben.", "An der Spitze stand der ___.", ["Pharao"]),
    fact("beamte", "Welche Rolle hatten Beamte in Ägypten?", "Sie organisierten Verwaltung, Abgaben und Bauaufgaben", ["Sie wählten den Pharao und setzten ihn auch ab", "Sie bestellten die Felder und lieferten Korn ab", "Sie führten allein die Opfer in den Tempeln aus"], "Ohne Verwaltung funktionierte der Flussstaat nicht.", "Ohne Verwaltung funktionierte der Flussstaat nicht. Beamte erfassten Ernten und organisierten Arbeit. Schriftlichkeit war dafür wichtig.", "Beamte organisierten ___ und Bauaufgaben.", ["Verwaltung","Abgaben"]),
    fact("pyramide", "Wofür stehen die Pyramiden vor allem?", "Als gewaltige Grabbauten der Pharaonen", ["Als Tempel für Versammlungen des Volkes", "Als Speicher für das Getreide des Landes", "Als Festungen gegen Angriffe von außen"], "Pyramiden zeigen Organisation, Religion und Macht.", "Pyramiden zeigen Organisation, Religion und Macht. Tausende Arbeitskräfte waren nötig. Sie gehören zu den bekanntesten Zeugnissen der Hochkultur.", "Pyramiden sind monumentale ___ der Pharaonenzeit.", ["Grabbauten","Bauten"]),
    fact("schrift", "Welche Schrift ist für Ägypten besonders bekannt?", "Hieroglyphen", ["Keilschrift", "Runenschrift", "Buchstabenschrift"], "Die ägyptischen Bildzeichen dienten Kult, Verwaltung und Erinnerung.", "Die ägyptischen Bildzeichen dienten Kult, Verwaltung und Erinnerung. Schriftlichkeit stärkte den Staat. Lesen und Schreiben waren spezialisierte Fähigkeiten.", "In Ägypten sind ___ besonders bekannt.", ["Hieroglyphen"]),
    fact("religion", "Wie war Religion im alten Ägypten mit Herrschaft verbunden?", "Der Pharao galt als Mittler zwischen Göttern und Menschen", ["Der Pharao durfte keinen Tempel betreten", "Die Priester wählten jedes Jahr einen neuen Gott", "Götterkult und Herrschaft waren streng getrennt"], "Tempel, Götter und Rituale prägten den Alltag.", "Tempel, Götter und Rituale prägten den Alltag. Herrschaft wurde religiös begründet. Das stärkte Ordnung und Legitimation.", "Der Pharao galt als ___ zwischen Göttern und Menschen.", ["Mittler"]),
    fact("gesellschaft", "Wie war die ägyptische Gesellschaft grob gegliedert?", "Rangordnung mit Pharao, Beamten und Bauern", ["Gleiche Rechte für Pharao, Beamte und Bauern", "Wandernde Sippen ohne Könige und Beamte", "Herrschaft gewählter Bauern über die Beamten"], "Eine Gesellschaftspyramide hilft zur Orientierung.", "Eine Gesellschaftspyramide hilft zur Orientierung. Bauern trugen die Landwirtschaft. Oberschicht und Beamte organisierten den Staat.", "Die Gesellschaft war ___ gegliedert.", ["hierarchisch"]),
    fact("staat", "Warum gilt Ägypten als Beispiel früher Staatswerdung?", "Weil Herrschaft, Verwaltung und Schrift das Land ordneten", ["Weil jede Sippe ihre Felder völlig allein verwaltete", "Weil umherziehende Jäger sich selten absprachen", "Weil das Volk die Gesetze in Versammlungen beschloss"], "Fluss, Landwirtschaft und Verwaltung ermöglichten einen Staat.", "Fluss, Landwirtschaft und Verwaltung ermöglichten einen Staat. Schrift und Beamte steuerten Ressourcen. Natur und Organisation hingen zusammen.", "Ägypten zeigt frühe ___ mit Verwaltung und Schrift.", ["Staatswerdung","Staatlichkeit"]),
  ],
  pairs: [
    pair("p1", "Pharao", "Herrscher mit politischer und religiöser Macht", "Stand an der Spitze des Staates."),
    pair("p2", "Nil", "Lebensader mit fruchtbaren Überschwemmungen", "Grundlage der Landwirtschaft."),
    pair("p3", "Hieroglyphen", "Ägyptische Bilderschrift", "Wichtig für Kult und Verwaltung."),
    pair("p4", "Pyramide", "Grabbau für einen Pharao", "Die bekanntesten Pyramiden stehen bei Gizeh. Für ihren Bau mussten sehr viele Menschen zusammenarbeiten und versorgt werden."),
  ],
  trueFalse: [
    tf("t1", "Der Nil war für die ägyptische Landwirtschaft unerheblich.", false, "Ohne Nilüberschwemmungen wäre die Fruchtbarkeit stark eingeschränkt gewesen.", "Ohne Nilüberschwemmungen wäre die Fruchtbarkeit stark eingeschränkt gewesen. Der Fluss prägte Kalender und Staat. Deshalb ist er zentral für die Hochkultur."),
  ],
}

const k5Metallzeit: BioBank = {
  quelle: "Wikipedia: Metallzeit",
  url: "https://de.wikipedia.org/wiki/Metallzeit",
  conceptPrefix: "ge:k5:metallzeit",
  facts: [
    fact("metall", "Was kennzeichnet die Metallzeit besonders?", "Nutzung von Metallen für Werkzeuge, Waffen und Schmuck", ["Werkzeuge ausschließlich aus Stein und Holz", "Die erstmalige Zähmung von Rindern und Schafen", "Die erste Beherrschung und Nutzung des Feuers"], "Bronze- und Eisenzeit brachten neue Werkstoffe.", "Bronze- und Eisenzeit brachten neue Werkstoffe. Handwerk wurde spezialisierter. Handel mit Rohstoffen gewann an Bedeutung.", "Die Metallzeit nutzt ___ für Werkzeuge und Waffen.", ["Metalle","Metall"]),
    fact("bronze", "Woraus besteht Bronze vor allem?", "Aus Kupfer und Zinn", ["Aus Kupfer und Eisen", "Aus Eisen und Zinn", "Aus Gold und Silber"], "Bronze legierte Kupfer mit Zinn.", "Bronze legierte Kupfer mit Zinn. Sie war härter als reines Kupfer. Das veränderte Handwerk und Waffen.", "Bronze besteht vor allem aus Kupfer und ___.", ["Zinn"]),
    fact("spezial", "Warum förderte Metallverarbeitung Spezialisierung?", "Weil ihre Verarbeitung besonderes Können verlangte", ["Weil jede Familie nun alle Metalle selbst schmolz", "Weil Metallgeräte das Arbeiten überflüssig machten", "Weil Bauern das Pflügen nun ganz aufgeben konnten"], "Erzsuche, Schmelzen und Schmieden erfordern Können.", "Erzsuche, Schmelzen und Schmieden erfordern Können. Nicht alle arbeiteten gleich. Spezialisiertes Handwerk entstand.", "Metallverarbeitung fördert ___ und Arbeitsteilung.", ["Spezialisierung"]),
    fact("handel", "Warum wurde Fernhandel in der Metallzeit wichtiger?", "Weil Zinn und Kupfer oft von weit her kamen", ["Weil Kupfer und Zinn überall im Boden lagen", "Weil man Metalle erst mit Münzen nutzen konnte", "Weil jedes Dorf alle Rohstoffe selbst besaß"], "Metalle sind ungleich verteilt.", "Metalle sind ungleich verteilt. Handel verband Regionen. Das veränderte Kontakte und Macht.", "Fernhandel wurde wichtiger wegen knapper ___.", ["Rohstoffe","Metalle"]),
    fact("hoch", "Was kennzeichnet frühe Hochkulturen grob?", "Schrift, Städte, Arbeitsteilung, Herrschaft", ["Wandernde Gruppen, Jagd, Zelte, Sammeln", "Kleine Dörfer ohne Schrift und Herrscher", "Fabriken, Maschinen, Eisenbahn, Handel"], "Hochkulturen entwickelten Städte, Verwaltung und oft Schrift.", "Hochkulturen entwickelten Städte, Verwaltung und oft Schrift. Flusstäler boten günstige Bedingungen. Herrschaft und Religion waren eng verknüpft.", "Frühe Hochkulturen haben oft ___ und Städte.", ["Schrift","Verwaltung"]),
    fact("meso", "Wo lag Mesopotamien?", "Zwischen Euphrat und Tigris", ["Zwischen Nil und Rotem Meer", "Zwischen Indus und Ganges", "Zwischen Tiber und Arno"], "Mesopotamien liegt zwischen Euphrat und Tigris.", "Mesopotamien bedeutet „Land zwischen den Strömen“. Dort entstanden Stadtstaaten und eine frühe Schrift. Bewässerung war Grundlage der Landwirtschaft.", "Mesopotamien liegt zwischen ___ und Tigris.", ["Euphrat"]),
    fact("keil", "Welche Schrift entstand in Mesopotamien?", "Keilschrift", ["Hieroglyphen", "Runenschrift", "Buchstabenschrift"], "In Mesopotamien drückte man Schriftzeichen mit einem Griffel in feuchten Ton.", "In Mesopotamien drückte man Schriftzeichen mit einem Griffel in feuchten Ton. Sie diente Verwaltung und Literatur. Schrift macht komplexe Gesellschaften steuerbar.", "In Mesopotamien entstand die ___.", ["Keilschrift"]),
    fact("handwerk", "Warum ist spezialisiertes Handwerk ein Merkmal späterer Stein- und Metallzeiten?", "Weil nicht mehr alle dieselben Tätigkeiten ausübten", ["Weil nun jeder Mensch alle Geräte selbst herstellte", "Weil Handwerker kein Essen von Bauern mehr brauchten", "Weil es seither keine Bauern und Hirten mehr gab"], "Arbeitsteilung steigt mit komplexeren Techniken.", "Arbeitsteilung steigt mit komplexeren Techniken. Handwerker, Bauern und Herrscher erfüllen unterschiedliche Rollen. Das verändert Zusammenleben.", "Spezialisiertes Handwerk bedeutet stärkere ___.", ["Arbeitsteilung"]),
  ],
  pairs: [
    pair("p1", "Bronze", "Legierung aus Kupfer und Zinn", "Wichtiger Werkstoff der Bronzezeit."),
    pair("p2", "Keilschrift", "Schrift Mesopotamiens", "Oft auf Tontafeln."),
    pair("p3", "Hochkultur", "Städte, Schrift, zentrale Herrschaft", "Oft in Flusstälern."),
    pair("p4", "Erz", "Gestein, aus dem man Metall gewinnt", "Erz wurde aus dem Boden oder aus Bergwerken geholt. Im Ofen erhitzte man es stark, damit sich das Metall vom Gestein trennte."),
  ],
  trueFalse: [
    tf("t1", "In der Metallzeit verschwand jedes spezialisierte Handwerk.", false, "Gerade Handwerk und Spezialisierung nehmen zu.", "Gerade Handwerk und Spezialisierung nehmen zu. Metalle erfordern Können. Handel und Technik verändern Gesellschaften."),
  ],
}

const k5Athen: BioBank = {
  quelle: "Wikipedia: Attische Demokratie",
  url: "https://de.wikipedia.org/wiki/Attische_Demokratie",
  conceptPrefix: "ge:k5:athen",
  facts: [
    fact("polis", "Was war eine Polis im antiken Griechenland?", "Ein Stadtstaat mit eigenem Land und Gesetzen", ["Ein Königreich, das ganz Griechenland umfasste", "Ein Tempelbezirk, in dem nur Priester wohnten", "Ein Bündnis mehrerer Städte gegen die Perser"], "Die Polis war die typische politische Einheit Griechenlands.", "Die Polis war die typische politische Einheit Griechenlands. Bürger, Stadt und Umland bildeten eine Gemeinschaft. Verschiedene Poleis hatten unterschiedliche Verfassungen.", "Eine ___ war ein griechischer Stadtstaat.", ["Polis"]),
    fact("volk", "Was war die Volksversammlung in Athen?", "Die Versammlung der stimmberechtigten Bürger", ["Die Versammlung aller Bewohner samt Sklaven", "Der Rat der Ältesten, die auf Lebenszeit saßen", "Das Gericht aus Priestern auf der Akropolis"], "In der attischen Demokratie berieten Bürger über Gesetze und Politik.", "In der attischen Demokratie berieten Bürger über Gesetze und Politik. Teilhabe galt aber nur für freie Männer mit Bürgerrecht. Frauen, Sklaven und Metöken waren ausgeschlossen.", "Die ___ beriet über Gesetze und Politik.", ["Volksversammlung"]),
    fact("scherben", "Wozu diente das Scherbengericht in Athen?", "Zur Verbannung eines gefährlichen Politikers", ["Zur Wahl des obersten Heerführers der Stadt", "Zur Bestrafung von Dieben mit dem Tod", "Zur Verteilung von Ackerland an die Armen"], "Beim Ostrakismos schrieben Bürger Namen auf Scherben.", "Beim Ostrakismos schrieben Bürger Namen auf Scherben. Wer die meisten Stimmen erhielt, musste Athen für zehn Jahre verlassen, sofern genug Bürger abgestimmt hatten. Es sollte Machtmissbrauch vorbeugen.", "Das Scherbengericht diente der ___.", ["Verbannung"]),
    fact("ausschluss", "Wer hatte in Athen keine politischen Mitbestimmungsrechte?", "Unter anderem Frauen, Sklaven und Metöken", ["Freie Männer mit dem Bürgerrecht Athens", "Arme Bürger, die kein Land besaßen", "Männer, die kein Amt ausgeübt hatten"], "Die attische Demokratie war keine moderne Gleichheit.", "Die attische Demokratie war keine moderne Gleichheit. Viele Menschen lebten in der Polis ohne Stimmrecht. Das gehört zur kritischen Bewertung des antiken Demokratieverständnisses.", "Ohne Stimmrecht blieben u. a. Frauen, Sklaven und ___.", ["Metöken"]),
    fact("500", "Wann etwa entwickelte sich die attische Demokratie entscheidend?", "Um 500 v. Chr.", ["Um 1200 v. Chr.", "Um 323 v. Chr.", "Um 44 v. Chr."], "Um 508 v. Chr. begannen die Reformen des Kleisthenes. Im 5. Jahrhundert v. Chr. entfaltete sich die Demokratie.", "Im 5. Jahrhundert v. Chr. wurde Athen zu einem zentralen Beispiel politischer Mitbestimmung freier Bürger. Reformen und Praxis prägten das Bild. Der Vergleich mit heute bleibt wichtig.", "Die attische Demokratie entwickelte sich um ___ v. Chr.", ["500"]),
    fact("gegenwart", "Warum ist attische Demokratie für die Gegenwart interessant?", "Weil sie Mitbestimmung und ihre Grenzen zeigt", ["Weil sie allen Bewohnern gleiche Rechte gab", "Weil sie genau wie heutige Parlamente arbeitete", "Weil sie das Wahlrecht für Frauen einführte"], "Athen zeigt, dass Demokratie historisch gewachsen ist.", "Athen zeigt, dass Demokratie historisch gewachsen ist. Zugleich macht der Ausschluss vieler Gruppen Grenzen klar. So lässt sich antikes und heutiges Demokratieverständnis vergleichen.", "Attische Demokratie zeigt frühe ___ und ihre Grenzen.", ["Mitbestimmung"]),
    fact("bürger", "Wer galt in Athen als politisch berechtigter Bürger?", "Freie Männer mit Bürgerrecht der Polis", ["Alle Einwohner einschließlich der Sklaven", "Alle freien Erwachsenen, auch die Frauen", "Alle Zugezogenen, die Steuern bezahlten"], "Bürgerrecht war an Herkunft und Status gebunden.", "Bürgerrecht war an Herkunft und Status gebunden. Nicht jeder Bewohner war Bürger. Das prägte politische Teilhabe.", "Politisch berechtigt waren freie Männer mit ___.", ["Bürgerrecht"]),
    fact("vielfalt", "Warum spricht man von politischer Vielfalt im antiken Griechenland?", "Weil die Poleis verschiedene Ordnungen hatten", ["Weil alle Poleis dieselbe Verfassung besaßen", "Weil ein König alle Poleis gemeinsam regierte", "Weil jede Polis eine andere Sprache sprach"], "Griechenland war kulturell verbunden, politisch aber vielfältig.", "Griechenland war kulturell verbunden, politisch aber vielfältig. Athen und Sparta stehen für unterschiedliche Modelle. Das zeigt Vielfalt innerhalb einer Kultur.", "Politische Vielfalt meint unterschiedliche ___ der Poleis.", ["Ordnungen","Verfassungen"]),
  ],
  pairs: [
    pair("p1", "Polis", "Griechischer Stadtstaat", "Politische Grundeinheit der Antike."),
    pair("p2", "Volksversammlung", "Bürgerversammlung in Athen", "Entscheidungen über Politik und Gesetze."),
    pair("p3", "Scherbengericht", "Verbannung durch Abstimmung", "Sollte Machtmissbrauch vorbeugen."),
    pair("p4", "Metöke", "Zugezogener ohne Bürgerrecht", "Metöken lebten und arbeiteten in Athen, viele als Handwerker oder Händler. Sie waren frei, durften aber nicht in der Volksversammlung abstimmen."),
  ],
  trueFalse: [
    tf("t1", "In der attischen Demokratie hatten alle Einwohner einschließlich Sklaven und Frauen volles Stimmrecht.", false, "Nur freie Männer mit Bürgerrecht waren stimmberechtigt.", "Nur freie Männer mit Bürgerrecht waren stimmberechtigt. Frauen, Sklaven und Metöken blieben ausgeschlossen. Das ist zentral für die Bewertung."),
  ],
}

const k5Sparta: BioBank = {
  quelle: "Wikipedia: Sparta",
  url: "https://de.wikipedia.org/wiki/Sparta",
  conceptPrefix: "ge:k5:sparta",
  facts: [
    fact("militär", "Wofür war Sparta besonders bekannt?", "Für ein ganz auf den Krieg ausgerichtetes Leben", ["Für Volksversammlung, Redefreiheit und Theater", "Für weiten Seehandel und eine riesige Flotte", "Für berühmte Philosophen und Geschichtsschreiber"], "Sparta galt als Militärstaat.", "Sparta galt als Militärstaat. Erziehung und Alltag waren auf Disziplin und Kampf ausgerichtet. Das unterschied es deutlich von Athen.", "Sparta war besonders ___ geprägt.", ["militärisch"]),
    fact("spartiaten", "Wer waren die Spartiaten?", "Die Bürger Spartas mit vollen Rechten", ["Unfreie Bauern, die für andere arbeiten mussten", "Freie Nachbarn ohne politische Mitsprache", "Zugewanderte Händler aus anderen Städten"], "Spartiaten bildeten die herrschende Bürgerschaft.", "Spartiaten bildeten die herrschende Bürgerschaft. Ihre Zahl war begrenzt. Militärdienst und Gemeinschaft prägten ihren Status.", "Vollberechtigte Bürger Spartas hießen ___.", ["Spartiaten"]),
    fact("heloten", "Wer waren die Heloten?", "Unfreie Bauern, die für Sparta arbeiteten", ["Freie Bürger mit Stimmrecht in Sparta", "Gewählte Aufseher über die Könige Spartas", "Freie Händler aus den Nachbarorten"], "Heloten arbeiteten die Felder und waren unfrei.", "Heloten arbeiteten die Felder und waren unfrei. Sparta kontrollierte sie streng. Das System sicherte die Versorgung der Spartiaten.", "Heloten waren ___ Landbewohner.", ["unfreie","abhängige"]),
    fact("erziehung", "Worauf zielte die spartanische Erziehung stark ab?", "Auf Gehorsam und Kampfkraft", ["Auf Redekunst für die Debatten im Volk", "Auf Lesen, Schreiben und Philosophie", "Auf Seefahrt und Handel im Ausland"], "Jungen wurden früh gemeinschaftlich erzogen.", "Jungen wurden früh gemeinschaftlich erzogen. Härte und Gehorsam standen im Vordergrund. Das diente der Kriegsfähigkeit des Staates.", "Spartanische Erziehung betonte Disziplin und ___.", ["militärische Tüchtigkeit","Gehorsam"]),
    fact("vergleich", "Worin unterschied sich Sparta deutlich von Athen?", "Durch die viel stärker militärische Ordnung", ["Durch die viel größere Redefreiheit für alle", "Durch das volle Stimmrecht für die Heloten", "Durch den Verzicht auf Könige und Beamte"], "Beide waren griechische Poleis, aber verschieden organisiert.", "Beide waren griechische Poleis, aber verschieden organisiert. Athen betonte Bürgerversammlung, Sparta Disziplin und Militär. Der Vergleich zeigt politische Vielfalt.", "Sparta war stärker ___ ausgerichtet als Athen.", ["militärisch"]),
    fact("periöken", "Wer waren in Sparta die Periöken?", "Freie Nachbarn ohne Mitsprache in Sparta", ["Unfreie Bauern, die den Spartiaten gehörten", "Die vollberechtigten Krieger Spartas", "Gewählte Beamte, die Könige überwachten"], "Periöken lebten in eigenen Orten, oft als Handwerker oder Händler.", "Periöken lebten in eigenen Orten, oft als Handwerker oder Händler. Sie waren frei und leisteten Heeresdienst, durften in Sparta aber nicht mitbestimmen. Sie standen zwischen den Spartiaten und den unfreien Heloten.", "Die Periöken waren frei, hatten in Sparta aber keine politischen ___.", ["Rechte"]),
    fact("ordnung", "Warum spricht man bei Sparta von einem Militärstaat?", "Weil Erziehung und Alltag auf Krieg ausgerichtet waren", ["Weil ein einzelner Feldherr alle Gesetze allein erließ", "Weil die Heloten das ganze Heer Spartas befehligten", "Weil Sparta ununterbrochen mit Athen Krieg führte"], "Militärische Bereitschaft war Organisationsprinzip.", "Militärische Bereitschaft war Organisationsprinzip. Unfreie Arbeit der Heloten ermöglichte den Spartiaten Konzentration auf Waffen. Das prägte das Bild Spartas.", "Sparta galt als ___, weil Kriegsfähigkeit zentral war.", ["Militärstaat"]),
    fact("vielfalt", "Was zeigt der Vergleich Athen–Sparta für Griechenland?", "Verschiedene Ordnungen, aber gemeinsame Kultur", ["Völlig gleiche Ordnungen in allen Poleis", "Getrennte Sprachen und Götter je Polis", "Gemeinsame Herrschaft unter einem König"], "Götterwelt und Sprache verbanden viele Griechen.", "Götterwelt und Sprache verbanden viele Griechen. Politische Ordnungen unterschieden sich stark. Vielfalt und Einheit gehören zusammen.", "Athen und Sparta zeigen politische ___ in Griechenland.", ["Vielfalt"]),
  ],
  pairs: [
    pair("p1", "Spartiaten", "Vollberechtigte Bürger Spartas", "Militärisch und politisch zentral."),
    pair("p2", "Heloten", "Unfreie abhängige Landbewohner", "Sicherten die Versorgung."),
    pair("p3", "Militärstaat", "Stark auf Kriegsfähigkeit ausgerichtet", "Kennzeichen Spartas."),
    pair("p4", "Periöken", "Freie Nachbarn ohne Mitsprache in Sparta", "Die Periöken lebten in eigenen Orten im Umland. Viele arbeiteten als Handwerker oder Händler und leisteten auch Kriegsdienst."),
  ],
  trueFalse: [
    tf("t1", "Sparta und Athen hatten dieselbe politische Ordnung.", false, "Beide waren Poleis, aber unterschiedlich organisiert.", "Beide waren Poleis, aber unterschiedlich organisiert. Athen betonte Bürgerversammlung, Sparta Militär und Disziplin. Genau das zeigt Vielfalt."),
  ],
}

const k5GriechenKultur: BioBank = {
  quelle: "Wikipedia: Antikes Griechenland",
  url: "https://de.wikipedia.org/wiki/Antikes_Griechenland",
  conceptPrefix: "ge:k5:griechen-kultur",
  facts: [
    fact("götter", "Was kennzeichnet die griechische Götterwelt?", "Viele Götter mit menschlichen Eigenschaften", ["Ein einziger Gott ohne Gestalt und Geschichten", "Götter in Tiergestalt, die niemand darstellen darf", "Götter, die ohne feste Aufgaben und Mythen sind"], "Die Griechen verehrten viele Götter wie Zeus oder Athene.", "Die Griechen verehrten viele Götter wie Zeus oder Athene. Mythen erklärten Welt und Werte. Kulte verbanden die Poleis kulturell.", "Die griechische Religion kannte viele ___.", ["Götter"]),
    fact("olympia", "Wofür stehen die Olympischen Spiele der Antike?", "Sportwettkämpfe aller Griechen zu Ehren des Zeus", ["Sportwettkämpfe nur für Athener zu Ehren Athenes", "Kämpfe von Gladiatoren zur Unterhaltung des Volkes", "Wettkämpfe der Griechen gegen die persischen Feinde"], "In Olympia traten Athleten aus verschiedenen Poleis an.", "In Olympia traten Athleten aus verschiedenen Poleis an. Die Spiele hatten religiösen Charakter. Sie zeigten kulturelle Einheit trotz politischer Vielfalt.", "Die Olympischen Spiele waren ___ Wettkämpfe.", ["sportliche","panhellenische"]),
    fact("kunst", "Welche Künste prägten das antike Griechenland besonders?", "Tempelbau, Skulptur, Theater und Dichtung", ["Pyramidenbau, Hieroglyphen und Mumienmasken", "Buchmalerei, Glasfenster und Kirchenbau", "Triumphbögen, Aquädukte und Thermenbau"], "Kunst und Architektur vermittelten religiöse und politische Botschaften.", "Kunst und Architektur vermittelten religiöse und politische Botschaften. Theater behandelte Konflikte und Werte. Viele Werke wurden später Vorbild.", "Griechische Kultur prägte Tempelbau, Skulptur und ___.", ["Theater","Dichtung"]),
    fact("einheit", "Worin lag kulturelle Einheit Griechenlands trotz vieler Poleis?", "In Sprache, Götterwelt und Festspielen", ["In einer gemeinsamen Regierung für alle Poleis", "In einem einheitlichen Heer unter einem König", "In gleichen Gesetzen und gleichen Verfassungen"], "Griechen teilten wichtige kulturelle Bezugspunkte.", "Griechen teilten wichtige kulturelle Bezugspunkte. Politisch blieben sie getrennt. Einheit und Vielfalt gehören zum Bild der Epoche.", "Kulturelle Einheit lag u. a. in Sprache und ___.", ["Götterwelt","Spielen"]),
    fact("theater", "Welche Rolle spielte das Theater?", "Es zeigte öffentlich Mythen und Konflikte", ["Es wurde nur heimlich für Priester gespielt", "Es diente nur der Ausbildung von Soldaten", "Es ersetzte die Feste zu Ehren der Götter"], "Tragödien und Komödien wurden vor Publikum aufgeführt.", "Tragödien und Komödien wurden vor Publikum aufgeführt. Sie reflektierten Werte und Konflikte. Theater war Teil der Poliskultur.", "Theater behandelte öffentlich Mythen und ___.", ["Konflikte","Fragen"]),
    fact("tempel", "Wofür standen griechische Tempel?", "Als Häuser der Götter und Kultorte", ["Als Markthallen für Händler und Bauern", "Als Grabbauten für verstorbene Könige", "Als Wohnpaläste der gewählten Beamten"], "Tempel waren Zentren des Kults.", "Tempel waren Zentren des Kults. Architektur zeigte Können und Werte. Sie gehörten zur kulturellen Landschaft der Poleis.", "Tempel waren vor allem ___.", ["Kultorte"]),
    fact("panhellenisch", "Was bedeutet panhellenisch grob?", "Ganzgriechisch — mehrere Poleis betreffend", ["Nur die Stadt Athen betreffend", "Nur die Halbinsel Peloponnes betreffend", "Nur die Griechen in Kleinasien betreffend"], "Panhellenische Feste verbanden Griechen über Polisgrenzen hinweg.", "Panhellenische Feste verbanden Griechen über Polisgrenzen hinweg. Olympia ist das bekannteste Beispiel. So entstand ein gemeinsamer Kulturraum.", "Panhellenisch meint ___ Feste oder Bezüge.", ["ganzgriechische","überpoleis"]),
    fact("vergleich", "Was erklärt die gemeinsame Kultur der Griechen?", "Warum sich getrennte Poleis verbunden fühlten", ["Warum alle Poleis gleich regiert wurden", "Warum die Poleis nie Krieg gegeneinander führten", "Warum Griechenland ein einziger Staat war"], "Sprache, Götter und Feste verbanden die Griechen, obwohl jede Polis selbstständig war.", "Einheit und Vielfalt muss man unterscheiden. Gemeinsame Kultur erklärt Austausch. Politische Unterschiede bleiben sichtbar.", "Kulturelle Einheit erklärt Gemeinsamkeiten trotz politischer ___.", ["Vielfalt"]),
  ],
  pairs: [
    pair("p1", "Olympische Spiele", "Panhellenische Wettkämpfe", "Religiös und sportlich."),
    pair("p2", "Götterwelt", "Viele Götter mit Mythen", "Kulturelle Gemeinsamkeit."),
    pair("p3", "Tempel", "Kultort und Architektur", "Ausdruck von Religion und Ordnung."),
    pair("p4", "Theater", "Aufführungen von Tragödien und Komödien", "In Athen gehörten Aufführungen zu den Festen für den Gott Dionysos. Die Zuschauer saßen auf Rängen rund um den Spielplatz."),
  ],
  trueFalse: [
    tf("t1", "Olympische Spiele verbanden griechische Poleis kulturell trotz politischer Vielfalt.", true, "Athleten aus verschiedenen Poleis traten an.", "Athleten aus verschiedenen Poleis traten an. Die Spiele hatten religiösen Charakter. Sie sind ein Beispiel panhellenischer Kultur."),
  ],
}

const k6Lehnswesen: BioBank = {
  quelle: "Wikipedia: Lehnswesen",
  url: "https://de.wikipedia.org/wiki/Lehnswesen",
  conceptPrefix: "ge:k6:lehnswesen",
  facts: [
    fact("lehen", "Was war ein Lehen im Mittelalter?", "Land oder ein Recht gegen Treue und Dienst", ["Eine Abgabe der Bauern an die Kirche jedes Jahr", "Ein Stück Land, das der Bauer frei besaß", "Ein Schutzbrief des Königs für die Kaufleute"], "Im Lehnswesen vergab ein Lehnsherr Land oder Rechte an einen Vasallen.", "Im Lehnswesen vergab ein Lehnsherr Land oder Rechte an einen Vasallen. Dafür schuldete der Vasall Treue und meist militärische Dienste. Herrschaft war persönlich gebunden.", "Ein ___ war ein Gut oder Recht gegen Treue und Dienste.", ["Lehen"]),
    fact("vasall", "Welche Hauptpflicht hatte ein Vasall?", "Treue, Kriegsdienst und Rat", ["Frondienst auf den Feldern", "Abgaben aus Handel und Handwerk", "Gebet und Gehorsam nach Ordensregel"], "Ein Vasall war durch Treueeid gebunden.", "Ein Vasall war durch Treueeid gebunden. Er musste den Herrn beraten und oft Kriegsdienst leisten. Das Verhältnis beruhte auf gegenseitigen Pflichten.", "Ein Vasall schuldete vor allem ___ und Dienst.", ["Treue"]),
    fact("herr", "Was leistete der Lehnsherr dem Vasallen?", "Schutz und ein Lehen", ["Lohn in festen Monatsraten", "Frondienste auf dem Feld", "Heeresfolge und Rat"], "Der Herr gewährte Land, Einkünfte oder Rechte.", "Der Herr gewährte Land, Einkünfte oder Rechte. Dafür erwartete er Treue. So entstand ein Netz persönlicher Bindungen.", "Der Lehnsherr gewährte Schutz und ___.", ["Lehen"]),
    fact("personal", "Warum war mittelalterliche Herrschaft oft persönlich?", "Sie beruhte auf Treue zwischen Personen", ["Sie beruhte auf Ämtern mit fester Amtszeit", "Sie beruhte auf Wahlen durch alle Einwohner", "Sie beruhte auf Gesetzen eines Parlaments"], "Lehnswesen knüpfte Macht an Personen.", "Lehnswesen knüpfte Macht an Personen. Vasallität war kein moderner Beamtenstaat. Das erklärt Strukturen der Epoche.", "Herrschaft lief oft über persönliche ___.", ["Bindungen","Treue"]),
    fact("heer", "Warum war Heeresfolge wichtig?", "Der Herr brauchte seine Vasallen im Krieg", ["Die Bauern wählten so ihren Grundherrn", "Die Städte bezahlten so ihre Stadtmauern", "Die Mönche sicherten so ihre Klosterregel"], "Militärische Hilfe war Kern der Gegenleistung.", "Militärische Hilfe war Kern der Gegenleistung. Ohne Heeresfolge fehlte dem Herrn Macht. Das prägte Politik und Krieg.", "Vasallen schuldeten oft ___.", ["Heeresfolge","Kriegsdienst"]),
    fact("grund", "Wie hängen Lehnswesen und Grundherrschaft zusammen?", "Beide ordnen Herrschaft über Land", ["Beide regeln die Wahl des Königs", "Beide gelten nur für die Städte", "Beide dienen allein der Mission"], "Auf dem Land war Grundherrschaft zentral.", "Auf dem Land war Grundherrschaft zentral. Lehen konnten Rechte an Land und Leuten umfassen. Beides prägte Abhängigkeit.", "Beide betreffen Herrschaft über ___.", ["Land"]),
    fact("eid", "Wozu diente der Treueeid?", "Er band Herr und Vasall aneinander", ["Er befreite den Vasallen von Diensten", "Er machte den Vasallen zum Eigentümer", "Er ersetzte die Vergabe eines Lehens"], "Der Eid machte das Verhältnis öffentlich und verbindlich.", "Der Eid machte das Verhältnis öffentlich und verbindlich. Bruch galt als schweres Vergehen. Rituale sicherten Ordnung.", "Der ___ bekräftigte die Bindung.", ["Treueeid","Eid"]),
    fact("netz", "Was entstand durch viele Lehnsbindungen?", "Ein gestuftes Netz von Herrschaft", ["Ein Staat mit Beamten und Gehältern", "Ein Bund freier und gleicher Bauern", "Ein Reich ohne Zwischengewalten"], "Könige, Herzöge und lokale Herren waren oft mehrfach gebunden.", "Könige, Herzöge und lokale Herren waren oft mehrfach gebunden. Macht war gestuft. Das erklärt mittelalterliche Politik.", "Lehnsbindungen bildeten ein ___ von Herrschaft.", ["Netz"]),
  ],
  pairs: [
    pair("p1", "Lehen", "Gut oder Recht gegen Dienst", "Kern des Lehnswesens."),
    pair("p2", "Vasall", "Treuepflichtiger Gefolgsmann", "Schuldete Dienst dem Herrn."),
    pair("p3", "Treueeid", "Bekräftigt die Bindung", "Öffentlich und verbindlich."),
  ],
  trueFalse: [
    tf("t1", "Ein Lehen wurde ohne jede Gegenleistung vergeben.", false, "Gegenleistung war Treue und Dienst.", "Gegenleistung war Treue und Dienst. Ohne das fehlt der Kern des Lehnswesens. Herrschaft war vertraglich-persönlich gedacht."),
  ],
}

const k6AlltagStaende: BioBank = {
  quelle: "Wikipedia: Ständeordnung",
  url: "https://de.wikipedia.org/wiki/St%C3%A4ndeordnung",
  conceptPrefix: "ge:k6:alltag-staende",
  facts: [
    fact("stände", "Was meint die mittelalterliche Ständeordnung grob?", "Gruppen mit ungleichen Rechten und Pflichten", ["Gleiche Rechte für Adlige, Bürger und Bauern", "Wahl des Standes durch jeden mit 14 Jahren", "Ämter, die jedes Jahr neu vergeben werden"], "Klerus, Adel und Bauern oder Bürger wurden oft unterschieden.", "Klerus, Adel und Bauern oder Bürger wurden oft unterschieden. Rechte und Pflichten hingen vom Stand ab. Mobilität war begrenzt.", "Die Ständeordnung gliedert Gesellschaft nach Rechten und ___.", ["Pflichten"]),
    fact("bauer", "Wie lebten viele Bauern unter Grundherrschaft?", "Abhängig, mit Abgaben und Diensten", ["Frei, mit eigenem Land ohne Lasten", "Als Vasallen mit Pferd und Rüstung", "Als Bürger mit Sitz im Stadtrat"], "Bauern arbeiteten das Land und leisteten Abgaben.", "Bauern arbeiteten das Land und leisteten Abgaben. Frondienste banden Arbeitskraft. Alltag war von Pflichten geprägt.", "Viele Bauern leisteten Abgaben und ___.", ["Frondienste"]),
    fact("alltag", "Was prägte den Alltag auf dem Land stark?", "Feldarbeit, Abgaben und Kirchenfeste", ["Turniere, Minnesang und höfische Feste", "Fernhandel, Zunftwahlen und Markttage", "Schulbesuch, Lektüre und Reisen"], "Jahreszeiten und Kirche strukturierten Zeit.", "Jahreszeiten und Kirche strukturierten Zeit. Arbeit bestimmte den Tag. Religion durchdrang den Alltag.", "Alltag auf dem Land war von Arbeit und ___ geprägt.", ["Religion","Kirche"]),
    fact("adel", "Welche Rolle hatte der Adel oft?", "Er übte Herrschaft aus und kämpfte", ["Er bebaute die Felder der Grundherren", "Er leitete die Werkstätten der Zünfte", "Er lebte nach Regel in Armut im Kloster"], "Adlige übten Herrschaft aus und kämpften.", "Adlige übten Herrschaft aus und kämpften. Besitz und Stand sicherten Einfluss. Leben unterschied sich stark vom Bauernalltag.", "Der Adel übte oft ___ aus.", ["Herrschaft"]),
    fact("klerus", "Welche Aufgabe hatte der Klerus?", "Seelsorge und Bildung", ["Kriegsdienst und Burgenschutz", "Ackerbau und Frondienst", "Handwerk und Fernhandel"], "Mönche und Priester prägten Religion und Schriftkultur.", "Mönche und Priester prägten Religion und Schriftkultur. Klöster waren Wirtschafts- und Bildungsorte. Der Klerus bildete einen eigenen Stand.", "Der Klerus prägte Religion und ___.", ["Bildung","Kirche"]),
    fact("freiheit", "Was meint „Stadtluft macht frei“ grob?", "In der Stadt konnten Abhängige frei werden", ["In der Stadt galten keine Regeln und Gesetze", "Vom Land aus durfte niemand in die Stadt ziehen", "In der Stadt hatten alle die gleichen Rechte"], "Wer lange in einer Stadt lebte, konnte aus grundherrlicher Abhängigkeit herauswachsen.", "Wer lange in einer Stadt lebte, konnte aus grundherrlicher Abhängigkeit herauswachsen. Das machte Städte attraktiv. Freiheit war aber an Regeln gebunden.", "Stadtluft macht ___.", ["frei"]),
    fact("christlich", "Warum spricht man von christlicher Durchdringung des Alltags?", "Glaube und Kirchenjahr prägten das Leben", ["Nur Mönche und Priester befolgten Gebote", "Der Glaube spielte nur am Königshof mit", "Kirche und Alltag waren streng getrennt"], "Sonntage, Feste und Moralvorstellungen strukturierten Zeit.", "Sonntage, Feste und Moralvorstellungen strukturierten Zeit. Kirchenbauten prägten Orte. Christentum war Alltagskultur.", "Das ___ durchdrang den mittelalterlichen Alltag.", ["Christentum"]),
    fact("vergleich", "Warum lohnt der Vergleich von Stadt und Land?", "Rechte und Arbeit unterschieden sich stark", ["Beide hatten genau dieselbe Lebensweise", "In beiden herrschte dieselbe Zunftordnung", "Auf dem Land lebten allein die Adligen"], "Stadt und Land bildeten unterschiedliche Erfahrungsräume.", "Stadt und Land bildeten unterschiedliche Erfahrungsräume. Handel und Handwerk prägten Städte. Abhängigkeit prägte oft das Land.", "Stadt und Land unterscheiden sich in Lebensformen und ___.", ["Rechten"]),
  ],
  pairs: [
    pair("p1", "Ständeordnung", "Gruppen mit unterschiedlichen Rechten", "Prägte mittelalterliche Gesellschaft."),
    pair("p2", "Frondienst", "Arbeitsleistung für den Grundherrn", "Typisch für abhängige Bauern."),
    pair("p3", "Klerus", "Geistlicher Stand", "Kirche, Bildung, Kult."),
  ],
  trueFalse: [
    tf("t1", "Im Mittelalter hatten alle Menschen dieselben Rechte unabhängig vom Stand.", false, "Rechte und Pflichten hingen stark vom Stand ab.", "Rechte und Pflichten hingen stark vom Stand ab. Bauern, Adel und Klerus lebten unterschiedlich. Das ist Kern der Ständeordnung."),
  ],
}

const k6Staedte: BioBank = {
  quelle: "Wikipedia: Mittelalterliche Stadt",
  url: "https://de.wikipedia.org/wiki/Stadt_des_Mittelalters",
  conceptPrefix: "ge:k6:staedte",
  facts: [
    fact("markt", "Warum war der Markt für Städte zentral?", "Dort wurde gehandelt und getauscht", ["Dort wurde das Korn angebaut", "Dort fanden die Königswahlen statt", "Dort lag die Burg des Grundherrn"], "Märkte zogen Händler und Handwerker an.", "Märkte zogen Händler und Handwerker an. Abgaben und Regeln ordneten den Handel. Der Markt war wirtschaftliches Herz.", "Der ___ war wirtschaftliches Zentrum der Stadt.", ["Markt"]),
    fact("zunft", "Was war eine Zunft?", "Ein Zusammenschluss von Handwerkern", ["Ein Bündnis von Kaufleuten und Städten", "Ein Rat, der aus reichen Familien bestand", "Ein Orden von Mönchen in der Stadt"], "Zünfte kontrollierten Lehre, Meisterrecht und Preise.", "Zünfte kontrollierten Lehre, Meisterrecht und Preise. Sie schützten Mitglieder und setzten Regeln. Handwerk war organisiert.", "Eine ___ organisierte Handwerker.", ["Zunft"]),
    fact("mauer", "Wozu dienten Stadtmauern?", "Zum Schutz der Stadt", ["Zum Schmuck der Kirchen", "Zur Lagerung der Ernte", "Zur Trennung der Zünfte"], "Mauern schützten vor Überfällen und markierten Rechtsraum.", "Mauern schützten vor Überfällen und markierten Rechtsraum. Tore kontrollierten Zugang. Sie prägten das Stadtbild.", "Stadtmauern dienten dem ___.", ["Schutz"]),
    fact("bürger", "Wer waren Stadtbürger grob?", "Bewohner mit besonderen Rechten und Pflichten", ["Alle Menschen, die sich in der Stadt aufhielten", "Abhängige Bauern, die dem Stadtherrn gehörten", "Adlige, die auf Burgen vor den Toren lebten"], "Bürgerrecht in der Stadt brachte Teilhabe und Pflichten.", "Bürgerrecht in der Stadt brachte Teilhabe und Pflichten. Nicht jeder Einwohner war Bürger. Stadtluft und Recht hingen zusammen.", "Stadtbürger hatten besondere ___ und Pflichten.", ["Rechte"]),
    fact("handel", "Warum wuchsen viele Städte durch Handel?", "Handel brachte Wohlstand und neue Berufe", ["Handel machte die Handwerker überflüssig", "Handel verdrängte alle Märkte aus der Stadt", "Handel zwang die Bewohner zurück aufs Land"], "Fernhandel und lokale Märkte stärkten Städte.", "Fernhandel und lokale Märkte stärkten Städte. Reichtum ermöglichte Bauten und Selbstverwaltung. Handel veränderte Gesellschaft.", "Städte wuchsen oft durch ___.", ["Handel"]),
    fact("selbst", "Was meint städtische Selbstverwaltung grob?", "Städte schufen eigene Räte und Regeln", ["Der Grundherr entschied jede Stadtfrage", "Jede Zunft bildete eine eigene Stadt", "Der Kaiser ernannte alle Handwerker"], "Räte und Amtleute organisierten Ordnung.", "Räte und Amtleute organisierten Ordnung. Privilegien sicherten Rechte gegenüber Herren. Selbstverwaltung war ein städtisches Merkmal.", "Städte bildeten oft eigene ___.", ["Organe","Regeln"]),
    fact("attraktiv", "Warum zogen Städte Menschen an?", "Wegen Arbeit und mehr Freiheit", ["Wegen kostenloser Wohnungen für alle", "Wegen völliger Freiheit von Abgaben", "Wegen größerer Äcker für jede Familie"], "Chancen auf Arbeit und Freistatus lockten.", "Chancen auf Arbeit und Freistatus lockten. Gleichzeitig gab es städtische Regeln. Attraktivität war relativ zum Land.", "Städte lockten mit Handel, Handwerk und ___.", ["Freiheit"]),
    fact("kirche", "Welche Rolle spielten Kirchen in Städten?", "Zentren für Glauben, Bildung und Fürsorge", ["Festungen, in denen das Stadtheer wohnte", "Zunfthäuser für Meister und Gesellen", "Orte, die nur Geistliche betreten durften"], "Kirchen prägten Skyline und Alltag.", "Kirchen prägten Skyline und Alltag. Geistliche Institutionen besaßen Einfluss. Stadt und Kirche waren eng verbunden.", "Kirchen waren religiöse ___ der Stadt.", ["Zentren"]),
    fact("patrizier", "Wer waren Patrizier in der Stadt?", "Reiche Familien mit Einfluss im Rat", ["Handwerksgesellen ohne eigene Werkstatt", "Zugezogene Bauern ohne Bürgerrecht", "Mönche, die das Stadtspital leiteten"], "Patrizier stellten oft Ratsherren.", "Patrizier stellten oft Ratsherren. Reichtum aus Handel sicherte Macht. Soziale Schichtung prägte die Stadt.", "___ waren die städtische Oberschicht mit Ratseinfluss.", ["Patrizier"]),
    fact("hanse", "Was war die Hanse?", "Ein Bund von Kaufleuten und Städten", ["Ein Zusammenschluss der Handwerker einer Stadt", "Ein Bündnis der Kurfürsten zur Königswahl", "Ein Ritterorden zum Schutz der Pilger"], "Hansestädte kooperierten über weite Netze.", "Hansestädte kooperierten über weite Netze. Handel und Recht wurden abgestimmt. Die Hanse prägte Wirtschaft und Politik.", "Die ___ verband Kaufleute und Städte im Seehandel.", ["Hanse"]),
    fact("schichtung", "Wie war die soziale Schichtung in der Stadt grob?", "Gestuft, mit ungleichen Rechten", ["Ohne jeden Unterschied zwischen Bürgern", "Mit Zunftmeistern ganz unten", "Mit Tagelöhnern an der Spitze des Rates"], "Rechtsstellung hing vom Stand in der Stadt ab.", "Rechtsstellung hing vom Stand in der Stadt ab. Zünfte organisierten Handwerk. Schaubilder machen Schichtung sichtbar.", "Städtische ___ meint unterschiedliche Rechte der Gruppen.", ["Schichtung"]),
  ],
  pairs: [
    pair("p1", "Zunft", "Handwerkerzusammenschluss", "Regelte Lehre und Qualität."),
    pair("p2", "Stadtmauer", "Schutz und Rechtsgrenze", "Prägte das Stadtbild."),
    pair("p3", "Markt", "Ort des Handels", "Wirtschaftliches Zentrum."),
    pair("p4", "Hanse", "Kaufleute- und Städtebund", "Nord- und Ostseehandel."),
    pair("p5", "Patrizier", "Städtische Oberschicht", "Oft im Rat vertreten."),
  ],
  trueFalse: [
    tf("t1", "Mittelalterliche Städte hatten weder Markt noch Handwerk.", false, "Markt und Handwerk waren zentral.", "Markt und Handwerk waren zentral. Zünfte organisierten Produktion. Genau das machte Städte attraktiv."),
  ],
}

const k6Islam: BioBank = {
  quelle: "Wikipedia: Islam",
  url: "https://de.wikipedia.org/wiki/Islam",
  conceptPrefix: "ge:k6:islam",
  facts: [
    fact("entstehung", "Wann und wo entstand der Islam?", "Im 7. Jahrhundert in Arabien", ["Im 1. Jahrhundert in Palästina", "Im 11. Jahrhundert in Spanien", "Im 4. Jahrhundert in Ägypten"], "Mohammed verkündete den Islam in Mekka und Medina.", "Mohammed verkündete den Islam in Mekka und Medina. Rasch entstand eine neue Glaubensgemeinschaft. Das 7. Jahrhundert markiert den Beginn.", "Der Islam entstand im ___ Jahrhundert auf der Arabischen Halbinsel.", ["7.","siebten"]),
    fact("koran", "Was ist der Koran?", "Die heilige Schrift des Islam", ["Das Gebetshaus der Muslime", "Die Pilgerfahrt nach Mekka", "Der Nachfolger des Propheten"], "Muslime sehen den Koran als Offenbarung.", "Muslime sehen den Koran als Offenbarung. Er prägt Glauben und Praxis. Schriftlichkeit war für die Religion zentral.", "Die heilige Schrift des Islam ist der ___.", ["Koran"]),
    fact("ausbreitung", "Wie breitete sich der Islam rasch aus?", "Durch Eroberungen, Handel und Mission", ["Allein durch friedliche Predigt in Europa", "Durch die Kreuzzüge in den Vorderen Orient", "Durch die Völkerwanderung germanischer Stämme"], "In kurzer Zeit entstanden große Herrschaftsräume.", "In kurzer Zeit entstanden große Herrschaftsräume. Handel verband Regionen. Religion und Politik wirkten zusammen.", "Der Islam breitete sich durch Eroberungen, Handel und ___ aus.", ["Mission"]),
    fact("mekka", "Warum ist Mekka wichtig?", "Als Ziel der Wallfahrt", ["Als Sitz der Abbasiden", "Als Hauptstadt von Al-Andalus", "Als Ort der Kreuzfahrerstaaten"], "Mekka ist zentraler Wallfahrtsort.", "Mekka ist zentraler Wallfahrtsort. Die Kaaba ist religiöses Symbol. Orientierung im Glauben bezieht sich darauf.", "Mekka ist Zentrum der ___.", ["Wallfahrt"]),
    fact("fünf", "Was sind die fünf Säulen des Islam grob?", "Wichtige religiöse Pflichten der Gläubigen", ["Die fünf ältesten Moscheen der islamischen Welt", "Die fünf heiligen Bücher, die Muslime lesen", "Fünf Länder, in denen der Islam zuerst galt"], "Die Säulen strukturieren religiöse Praxis.", "Die Säulen strukturieren religiöse Praxis. Nicht alle Details muss man auswendig können, aber die Idee zentraler Pflichten ist wichtig. Glaube und Alltag sind verbunden.", "Die fünf Säulen sind zentrale religiöse ___.", ["Pflichten"]),
    fact("kultur", "Welche kulturellen Leistungen entstanden in islamischen Reichen?", "Wissenschaft, Baukunst und Schriftkultur", ["Buchdruck, Dampfkraft und Fabrikarbeit", "Minnesang, Ritterturniere und Wappenkunst", "Allein Kriegstechnik und Festungsbau"], "Städte wie Bagdad oder Córdoba wurden Zentren.", "Städte wie Bagdad oder Córdoba wurden Zentren. Gelehrte übersetzten und erweiterten Wissen. Architektur prägte Landschaften.", "Islamische Reiche förderten Wissenschaft und ___.", ["Architektur","Schriftkultur"]),
    fact("vielfalt", "Warum ist der Islam keine einheitliche politische Form?", "Es entstanden verschiedene Reiche und Richtungen", ["Er hatte seit Beginn nur einen einzigen Herrscher", "Er verbot seinen Anhängern jede Art von Staat", "Er blieb stets auf eine einzige Stadt beschränkt"], "Sunniten und Schiiten sind bekannte Richtungen.", "Sunniten und Schiiten sind bekannte Richtungen. Herrschaftsformen wechselten. Vielfalt gehört zur Geschichte.", "Der Islam entwickelte unterschiedliche Reiche und ___.", ["Richtungen"]),
    fact("begegnung", "Warum ist Kenntnis des Islam für europäische Geschichte wichtig?", "Begegnungen mit ihm prägten auch Europa", ["Er hatte mit Europa nie irgendeinen Kontakt", "Er ist erst in der Neuzeit entstanden", "Er betraf Europa allein durch die Kreuzzüge"], "Handel, Konflikte und Austausch verbanden christliche und islamische Räume.", "Handel, Konflikte und Austausch verbanden christliche und islamische Räume. Urteil braucht Wissen statt Vorurteil.", "Begegnung von Religionen prägte ___ Geschichte.", ["europäische"]),
  ],
  pairs: [
    pair("p1", "Koran", "Heilige Schrift des Islam", "Prägt Glauben und Praxis."),
    pair("p2", "Mekka", "Heiliger Ort und Wallfahrtsziel", "Zentral im Islam."),
    pair("p3", "Fünf Säulen", "Zentrale religiöse Pflichten", "Strukturieren die Praxis."),
  ],
  trueFalse: [
    tf("t1", "Der Islam entstand im 7. Jahrhundert auf der Arabischen Halbinsel.", true, "Mohammed verkündete den neuen Glauben in Mekka und Medina.", "Mohammed verkündete den neuen Glauben in Mekka und Medina. Rasch entstand eine Gemeinschaft. Das Jahrhundert markiert den Beginn."),
  ],
}

const k6Begegnung: BioBank = {
  quelle: "Wikipedia: Kreuzzüge",
  url: "https://de.wikipedia.org/wiki/Kreuzzug",
  conceptPrefix: "ge:k6:begegnung",
  facts: [
    fact("kreuzzug", "Was waren die Kreuzzüge?", "Kriegszüge christlicher Heere in den Orient", ["Friedliche Pilgerfahrten ohne Waffen nach Rom", "Handelsreisen italienischer Städte in den Orient", "Siedlungszüge deutscher Bauern nach Osten"], "Ab dem späten 11.", "Ab dem späten 11. Jahrhundert zogen Kreuzfahrer aus religiösen und politischen Motiven. Gewalt und Herrschaftsansprüche prägten viele Züge. Folgen waren tiefgreifend.", "Kreuzzüge waren ___ Unternehmungen christlicher Heere.", ["militärische"]),
    fact("motive", "Welche Motive spielten bei Kreuzzügen eine Rolle?", "Glaube, Macht, Abenteuer und Gewinn", ["Suche nach Seewegen nach Amerika", "Wunsch nach Gleichheit aller Stände", "Allein der Schutz der Handelsstädte"], "Frömmigkeit und Ablassversprechen wirkten.", "Frömmigkeit und Ablassversprechen wirkten. Fürsten suchten Macht und Land. Motive waren gemischt.", "Motive waren Religion, Herrschaft und ___.", ["Interessen","Abenteuer"]),
    fact("mitgegen", "Was meint Mit- und Gegeneinander von Kulturen?", "Austausch und Konflikt treten zugleich auf", ["Auf jeden Konflikt folgt dauerhafter Frieden", "Zwei Kulturen leben völlig ohne Kontakt", "Eine Kultur übernimmt alles von der anderen"], "Handel, Wissen und Allianzen existierten neben Kriegen.", "Handel, Wissen und Allianzen existierten neben Kriegen. Begegnung ist nicht nur Konflikt. Begegnung meint Austausch und Konflikt zugleich.", "Zwischen Kulturen gab es Austausch und zugleich ___.", ["Konflikte","Konflikt","Kriege","Krieg","Streit","Kampf"]),
    fact("handel", "Wie verband Handel christliche und islamische Räume?", "Waren und Wissen reisten übers Mittelmeer", ["Er ruhte während der gesamten Kreuzzugszeit", "Er lief allein über die Nordsee und die Hanse", "Er brachte Waren, aber niemals Kenntnisse"], "Kaufleute handelten trotz Konflikten.", "Kaufleute handelten trotz Konflikten. Städte profitierten. Austausch prägte Wirtschaft und Kultur.", "Handel verband Räume über ___ und Wege.", ["Mittelmeer"]),
    fact("jerusalem", "Warum war Jerusalem besonders umkämpft?", "Es ist mehreren Religionen heilig", ["Es war die Hauptstadt des Kaisers", "Es lag an der Grenze zu Al-Andalus", "Es war der reichste Hafen der Hanse"], "Juden, Christen und Muslime beziehen sich auf die Stadt.", "Juden, Christen und Muslime beziehen sich auf die Stadt. Heiligkeit steigerte Konflikte. Symbolik war enorm.", "Jerusalem ist für mehrere Religionen ___.", ["heilig"]),
    fact("folgen", "Welche Folgen hatten Kreuzzüge?", "Gewalt, neue Herrschaften und Feindbilder", ["Dauerhaften Frieden zwischen den Religionen", "Das Ende des Handels im gesamten Mittelmeer", "Die Vereinigung der Kirchen in Ost und West"], "Kreuzfahrerstaaten entstanden zeitweise.", "Kreuzfahrerstaaten entstanden zeitweise. Erinnerungen und Feindbilder wirkten nach. Geschichte verlangt differenzierte Bewertung.", "Kreuzzüge hinterließen Gewalt und ___.", ["Feindbilder","Herrschaft"]),
    fact("urteil", "Warum ist kritisches Urteil hier wichtig?", "Gewalt und Vorurteile müssen geprüft werden", ["Die Quellen berichten stets unparteiisch", "Die Sieger hatten in jedem Fall recht", "Heutige Maßstäbe erklären bereits alles"], "Ziel ist Toleranz und Ablehnung von Fanatismus.", "Ziel ist Toleranz und Ablehnung von Fanatismus. Begegnung soll verstanden, nicht verklärt werden. Urteil braucht Quellen.", "Kritisches Urteil hinterfragt religiöse ___ und Vorurteile.", ["Gewalt"]),
    fact("heute", "Welchen Gegenwartsbezug hat das Thema?", "Es schärft den Blick für Religionsfreiheit", ["Es zeigt, dass Toleranz überflüssig ist", "Es beweist, dass Abschottung Frieden bringt", "Es belegt, dass Religionen nur streiten"], "Historische Konflikte erklären nicht automatisch heutige, aber Muster von Vorurteilen wiederholen sich.", "Historische Konflikte erklären nicht automatisch heutige, aber Muster von Vorurteilen wiederholen sich. Bildung stärkt Zusammenleben.", "Das Thema schärft den Blick für Religionsfreiheit und ___.", ["Respekt","Toleranz"]),
  ],
  pairs: [
    pair("p1", "Kreuzzug", "Militärische Unternehmung mit religiösem Anspruch", "Ab dem 11. Jahrhundert."),
    pair("p2", "Jerusalem", "Heilige Stadt mehrerer Religionen", "Besonders umkämpft."),
    pair("p3", "Feindbild", "Vereinfachte Abwertung einer Gruppe", "Kann lange nachwirken."),
  ],
  trueFalse: [
    tf("t1", "Begegnung von Christentum und Islam bestand nur aus Frieden ohne Konflikte.", false, "Es gab Handel und Austausch, aber auch Kriege wie die Kreuzzüge.", "Es gab Handel und Austausch, aber auch Kriege wie die Kreuzzüge. Mit- und Gegeneinander gehören zusammen."),
  ],
}

export const GESCHICHTE_DENSE_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k5-lb1-quellen': geschichteBankGenerate(k5Quellen),
  'ge-k5-lb1-zeitrechnung': geschichteBankGenerate(k5Zeitrechnung),
  'ge-k5-lb2-steinzeit': geschichteBankGenerate(k5SteinzeitDetail),
  'ge-k5-lb2-aegypten': geschichteBankGenerate(k5Aegypten),
  'ge-k5-lb2-metallzeit': geschichteBankGenerate(k5Metallzeit),
  'ge-k5-lb3-athen': geschichteBankGenerate(k5Athen),
  'ge-k5-lb3-sparta': geschichteBankGenerate(k5Sparta),
  'ge-k5-lb3-kultur': geschichteBankGenerate(k5GriechenKultur),
  'ge-k6-lb2-lehnswesen': geschichteReleasedBankGenerate(k6Lehnswesen, 'Jährlich gewählter Beamter der römischen Republik'),
  'ge-k6-lb2-alltag-staende': geschichteReleasedBankGenerate(k6AlltagStaende, 'Bund von Kaufleuten und Städten für den Seehandel'),
  'ge-k6-lb2-staedte': geschichteReleasedBankGenerate(k6Staedte),
  // Christentum-Alltag/Klöster → LB2 (alltag-froemmigkeit, kloester); LB3 fokussiert Juden/Islam/Begegnung
  'ge-k6-lb3-islam': geschichteReleasedBankGenerate(k6Islam, 'Schreibstube in einem christlichen Kloster'),
  'ge-k6-lb3-begegnung': geschichteReleasedBankGenerate(k6Begegnung, 'Reichsteilung unter den Enkeln Karls des Großen'),
}
