/**
 * Dense Geschichte subtopics K7–Oberstufe (Sachsen Lehrplan lplanid=65).
 * Inspiration: Schlaukopf/Klett/Wikipedia DE — Formulierungen original.
 */
import type { BioBank } from './biologieBank'
import { geschichteBankGenerate } from './geschichteBank'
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

const k7_lb1_renaissance: BioBank = {
  quelle: 'Wikipedia: Renaissance',
  url: 'https://de.wikipedia.org/wiki/Renaissance',
  conceptPrefix: 'ge:k7:renaissance',
  facts: [
    fact('humanismus', 'Was betonte der Humanismus besonders?', 'Bildung, Antike und die Würde des Menschen', ['Gehorsam, Glaube und Rückzug aus der Welt', 'Waffenkunst, Ehre und Treue zum Lehnsherrn', 'Handel, Zunftrecht und Freiheit der Städte'], 'Humanisten studierten antike Texte und förderten Bildung.', 'Humanisten studierten antike Texte und förderten Bildung. Petrarca im 14. Jahrhundert und später Erasmus von Rotterdam gelten als wichtige Vertreter.', 'Der Humanismus betonte Bildung und die Würde des ___.', ['Menschen']),
    fact('renaissance', 'Was meint „Renaissance“ wörtlich?', 'Wiedergeburt, nämlich der Antike', ['Erneuerung, nämlich der Kirche', 'Aufklärung, nämlich durch Vernunft', 'Entdeckung, nämlich neuer Länder'], 'Der Begriff beschreibt kulturelle Erneuerung.', 'Der Begriff beschreibt kulturelle Erneuerung. Geprägt wurde die Epochenbezeichnung vor allem durch Jacob Burckhardts Buch von 1860.', 'Renaissance bedeutet wörtlich ___.', ['Wiedergeburt']),
    fact('kunst', 'Welche Kunstmerkmale sind typisch?', 'Perspektive, Naturstudium und ideale Körper', ['Goldgrund, flache Figuren und starre Haltung', 'Farbflächen ohne erkennbare Gegenstände', 'Spitzbögen, Glasfenster und Heiligenscheine'], 'Malerei und Skulptur entwickelten neue Techniken.', 'Malerei und Skulptur entwickelten neue Techniken. Werke wie Leonardos „Mona Lisa“ oder Michelangelos „David“ entstanden um 1500.', 'Renaissancekunst nutzte oft die Zentral___.', ['perspektive', 'Perspektive']),
    fact('druck', 'Warum war der Buchdruck wichtig?', 'Texte erreichten rascher viele Menschen', ['Texte wurden seltener und viel teurer', 'Texte durfte allein die Kirche lesen', 'Texte wurden nur noch von Hand kopiert'], 'Gedruckte Bücher beschleunigten Wissensverbreitung.', 'Gedruckte Bücher beschleunigten Wissensverbreitung. Johannes Gutenberg entwickelte um 1450 in Mainz den Satz mit beweglichen Metalllettern.', 'Der Buchdruck beschleunigte die ___ von Texten.', ['Verbreitung']),
    fact('italien', 'Warum spielte Italien eine Vorreiterrolle?', 'Reiche Städte und Fürsten förderten Künstler', ['Dort herrschte ein einziger König über alles', 'Dort gab es seit der Antike keine Kirche mehr', 'Dort wurden zuerst Dampfmaschinen gebaut'], 'Handelsstädte wie Florenz finanzierten Kunst.', 'Handelsstädte wie Florenz finanzierten Kunst. In Florenz traten besonders die Medici als Auftraggeber hervor.', 'Italienische Städte förderten Kunst und ___.', ['Gelehrsamkeit', 'Bildung']),
    fact('weltbild', 'Wie veränderte sich das Menschenbild?', 'Der denkende Mensch rückte in den Mittelpunkt', ['Der Mensch galt allein als sündiges Werkzeug', 'Der Mensch zählte nur noch als Teil des Standes', 'Der Mensch galt als unfähig, etwas zu lernen'], 'Individualität und Bildung gewannen an Wert.', 'Individualität und Bildung gewannen an Wert. Selbstbildnisse wie das von Albrecht Dürer aus dem Jahr 1500 zeigen ein neues Selbstbewusstsein.', 'Der Mensch rückte stärker in den ___.', ['Mittelpunkt']),
    fact('wissenschaft', 'Welche wissenschaftlichen Ansätze wuchsen?', 'Beobachtung, Messung und Experiment', ['Gehorsam gegenüber alten Lehrsätzen', 'Deutung der Natur allein aus der Bibel', 'Verzicht auf Zahlen und Berechnungen'], 'Gelehrte prüften Natur genauer.', 'Gelehrte prüften Natur genauer. Nikolaus Kopernikus veröffentlichte 1543 sein Modell mit der Sonne im Mittelpunkt.', 'Wissenschaft setzte auf Beobachtung und ___.', ['Experimente', 'Mathematik']),
    fact('sachsen', 'Welche Wirkung hatten die Ideen später in Sachsen?', 'Sie förderten Bildung und Reformation', ['Sie führten zur Schließung der Universität', 'Sie verdrängten den Buchdruck aus dem Land', 'Sie blieben dort völlig ohne jede Wirkung'], 'Kulturelle Strömungen erreichten deutsche Territorien.', 'Kulturelle Strömungen erreichten deutsche Territorien. Die Universität Wittenberg, 1502 gegründet, wurde zu einem Treffpunkt humanistisch gebildeter Gelehrter.', 'Ideen beeinflussten später Bildung und ___ in Sachsen.', ['Reformation']),
  ],
  pairs: [
    pair('p1', 'Humanismus', 'Bildung und Menschenwürde', 'Antike als Vorbild'),
    pair('p2', 'Renaissance', 'Kulturelle Wiedergeburt', 'Kunst und Denken'),
    pair('p3', 'Buchdruck', 'Schnellere Textverbreitung', 'Verändert Debatte'),
  ],
  trueFalse: [
    tf('t1', 'Die Renaissance betonte Antike, Kunst und ein neues Menschenbild.', true, 'Kulturelle Erneuerung ist Kennzeichen.', 'Kulturelle Erneuerung ist Kennzeichen. Humanismus und Kunst hängen zusammen. Italien war ein Zentrum.'),
  ],
}

const k7_lb1_entdeckungen: BioBank = {
  quelle: 'Wikipedia: Zeitalter der Entdeckungen',
  url: 'https://de.wikipedia.org/wiki/Zeitalter_der_Entdeckungen',
  conceptPrefix: 'ge:k7:entdeckungen',
  facts: [
    fact('motive', 'Motive europäischer Entdeckungsfahrten?', 'Handel, Macht, Mission und Neugier', ['Flucht vor der Pest und vor Hungersnot', 'Suche nach Kohle für neue Fabriken', 'Befreiung der Völker in fernen Ländern'], 'Gewürze, Gold und Konkurrenz spielten eine Rolle.', 'Gewürze, Gold und Konkurrenz spielten eine Rolle. Seit der osmanischen Eroberung Konstantinopels 1453 suchten Kaufleute verstärkt nach Seewegen nach Asien.', 'Motive waren Handel, Macht und ___.', ['Mission', 'Technik']),
    fact('kolumbus', 'Was erreichte Kolumbus 1492?', 'Er erreichte Inseln in der Karibik', ['Er umsegelte Afrika bis nach Indien', 'Er umrundete als Erster die Erde', 'Er eroberte das Reich der Azteken'], 'Die Fahrt veränderte die Weltgeschichte.', 'Die Fahrt veränderte die Weltgeschichte. Er segelte im Auftrag der spanischen Krone und glaubte zunächst, Asien erreicht zu haben.', '1492 landete Kolumbus in der ___.', ['Karibik']),
    fact('folgen', 'Folgen für indigene Völker?', 'Gewalt, Krankheiten und Ausbeutung', ['Gleiche Rechte wie die Eroberer', 'Friedlicher Handel zum Vorteil aller', 'Kaum Veränderungen im Alltag'], 'Epidemien und Zwangsherrschaft waren verheerend.', 'Epidemien und Zwangsherrschaft waren verheerend. Der Dominikaner Bartolomé de Las Casas klagte das Vorgehen der Eroberer schon im 16. Jahrhundert an.', 'Indigene litten unter Gewalt und ___.', ['Krankheiten', 'Ausbeutung']),
    fact('global', 'Was meint globale Verflechtung?', 'Die dauerhafte Verbindung der Kontinente', ['Die Trennung Europas von anderen Erdteilen', 'Den Tausch von Waren innerhalb eines Dorfes', 'Die Vereinigung aller Staaten zu einem Reich'], 'Waren, Menschen und Ideen zirkulierten weltweit.', 'Waren, Menschen und Ideen zirkulierten weltweit. Kartoffel, Mais und Tomate kamen nach Europa, Pferde und Weizen nach Amerika.', 'Entdeckungen verbanden Kontinente durch Handel und ___.', ['Herrschaft']),
    fact('handel', 'Welche Handelsnetze entstanden?', 'Atlantikhandel samt Handel mit Versklavten', ['Handel allein entlang der alten Seidenstraße', 'Handel ausschließlich zwischen Hansestädten', 'Tauschhandel innerhalb einzelner Grundherrschaften'], 'Plantagenwirtschaft und Kolonialhandel wuchsen.', 'Plantagenwirtschaft und Kolonialhandel wuchsen. Millionen versklavte Menschen wurden über Jahrhunderte aus Afrika verschleppt.', 'Es entstand ein ___ Handel über Ozeane.', ['globaler', 'atlantischer']),
    fact('urteil', 'Warum kritisches Urteil nötig?', 'Die Gebiete waren längst bewohnt', ['Die Fahrten haben nie stattgefunden', 'Die Europäer fanden leeres Land vor', 'Die Berichte stammen erst von heute'], 'Orte waren für indigene Völker keine leeren Räume.', 'Orte waren für indigene Völker keine leeren Räume. In Mittel- und Südamerika bestanden etwa die Reiche der Azteken und der Inka.', '„Entdeckung“ spiegelt oft eine ___ Perspektive.', ['europäische']),
    fact('technik', 'Technische Hilfen?', 'Bessere Schiffe, Kompass und Karten', ['Dampfschiffe, Funk und Leuchttürme', 'Ruderboote und Fahrten nach Gefühl', 'Fernrohr, Schiffsschraube und Echolot'], 'Karavellen und Seekarten erleichterten Fahrten.', 'Karavellen und Seekarten erleichterten Fahrten. Die Bestimmung der geografischen Breite gelang mit Jakobsstab und Astrolabium.', 'Fahrten brauchten bessere Schiffe und ___.', ['Navigation', 'Kompass']),
    fact('macht', 'Machtverschiebung in Europa?', 'Seefahrende Staaten gewannen Vorsprung', ['Die Seemächte verloren sofort jeden Einfluss', 'Allein Binnenländer wurden jetzt mächtiger', 'Alle Staaten wurden gleich reich und stark'], 'Später folgten Niederlande, England und Frankreich.', 'Später folgten Niederlande, England und Frankreich. Portugal und Spanien teilten 1494 im Vertrag von Tordesillas ihre Interessengebiete auf.', 'Seefahrermächte gewannen durch Kolonien an ___.', ['Macht', 'Einfluss']),
  ],
  pairs: [
    pair('p1', 'Karavelle', 'Seetüchtiges Schiff', 'Weite Fahrten'),
    pair('p2', 'Kolonialismus', 'Herrschaft über fremde Gebiete', 'Oft mit Gewalt'),
    pair('p3', 'Frühglobalisierung', 'Weltverflechtung', 'Handel verbindet Kontinente'),
  ],
  trueFalse: [
    tf('t1', 'Entdeckungsfahrten hatten für indigene Völker oft zerstörerische Folgen.', true, 'Gewalt und Krankheiten trafen hart.', 'Gewalt und Krankheiten trafen hart. Handel und Herrschaft verflochten die Welt. Kritik gehört zur Bewertung.'),
  ],
}

const k7_lb1_reformation_krieg: BioBank = {
  quelle: 'Wikipedia: Reformation',
  url: 'https://de.wikipedia.org/wiki/Reformation',
  conceptPrefix: 'ge:k7:reformation-krieg',
  facts: [
    fact('luther', 'Wofür steht Luther?', 'Kritik am Ablass und Reform der Kirche', ['Verteidigung des Ablasses für die Kirche', 'Führung der Bauern im Kampf um die Macht', 'Einberufung des Konzils gegen Reformen'], '1517 löste er eine breite Bewegung aus.', '1517 löste er eine breite Bewegung aus. Seine 95 Thesen verbreiteten sich durch den Druck rasch im ganzen Reich.', 'Luther kritisierte die ___praxis.', ['Ablass']),
    fact('konfession', 'Was entstand politisch-religiös?', 'Rivalisierende Konfessionen und Konflikte', ['Eine vereinte Kirche unter neuem Papst', 'Ein Verbot des Glaubens durch die Fürsten', 'Frieden zwischen allen Fürsten im Reich'], 'Protestantismus und Katholizismus standen sich gegenüber.', 'Protestantismus und Katholizismus standen sich gegenüber. Fürsten schlossen Bündnisse wie den Schmalkaldischen Bund von 1531.', 'Es entstanden konkurrierende ___.', ['Konfessionen']),
    fact('krieg', 'Was war der Dreißigjährige Krieg?', 'Ein Krieg um Glauben und Macht ab 1618', ['Ein Krieg der Bauern gegen ihre Herren ab 1524', 'Ein Krieg um das Erbe in Spanien ab 1701', 'Ein Krieg Preußens um Schlesien ab 1756'], 'Mitteleuropa litt unter Zerstörung und Seuchen.', 'Mitteleuropa litt unter Zerstörung und Seuchen. Als Auslöser gilt der Prager Fenstersturz im Mai 1618.', 'Der Krieg dauerte bis ___.', ['1648']),
    fact('westfalen', 'Was brachte der Westfälische Frieden?', 'Frieden mit mehreren anerkannten Konfessionen', ['Frieden mit einer einzigen erlaubten Konfession', 'Ein starker Kaiser ohne Rechte der Fürsten', 'Die Auflösung des Heiligen Römischen Reiches'], 'Souveränität der Staaten wuchs.', 'Souveränität der Staaten wuchs. Verhandelt wurde in Münster und Osnabrück, wo die Verträge 1648 geschlossen wurden.', '1648 entstand eine neue Friedens___.', ['ordnung']),
    fact('folgen', 'Folgen für die Bevölkerung?', 'Hunger, Seuchen und große Verluste', ['Wachsender Wohlstand in allen Regionen', 'Schonung der Dörfer durch die Heere', 'Kaum spürbare Folgen für den Alltag'], 'Alltag war von Not geprägt.', 'Alltag war von Not geprägt. In manchen Gegenden ging die Einwohnerzahl um mehr als die Hälfte zurück.', 'Die Bevölkerung litt unter Hunger und ___.', ['Seuchen', 'Zerstörung']),
    fact('sachsen', 'Rolle Sachsens?', 'Kernland der Reformation, später Kriegsgebiet', ['Zentrum der Gegenreformation und kriegsfrei', 'Neutraler Kirchenstaat unter dem Papst', 'Teil Frankreichs ohne eigenen Kurfürsten'], 'Kursachsen förderte früh evangelische Lehre.', 'Kursachsen förderte früh evangelische Lehre. Luther fand nach dem Wormser Reichstag 1521 Schutz auf der Wartburg unter Kurfürst Friedrich dem Weisen.', 'Sachsen war Kernland der ___.', ['Reformation']),
    fact('augsburg', 'Augsburger Religionsfrieden 1555?', 'Die Landesherren bestimmten die Konfession', ['Jeder Untertan wählte seine Konfession frei', 'Der Kaiser legte eine Konfession für alle fest', 'Calvinisten wurden vollständig gleichgestellt'], 'Ein vorläufiger Modus vivendi entstand.', 'Ein vorläufiger Modus vivendi entstand. Untertanen anderen Glaubens erhielten das Recht auszuwandern, Calvinisten blieben ausgeschlossen.', '1555 regelte Augsburg die ___ der Landesherren.', ['Konfession']),
    fact('macht', 'Warum Religions- und Machtkonflikt?', 'Weil Glaube Herrschaft und Bündnisse prägte', ['Weil Glaube damals reine Privatsache war', 'Weil Fürsten in Glaubensfragen nichts galten', 'Weil alle Gegner derselben Konfession angehörten'], 'Kirche und Staat waren eng verknüpft.', 'Kirche und Staat waren eng verknüpft. Wer als Fürst den Glauben wechselte, gewann oft auch Zugriff auf Kirchengut.', 'Konfession beeinflusste Herrschaft und ___.', ['Bündnisse']),
  ],
  pairs: [
    pair('p1', 'Ablass', 'Erlass von Sündenstrafen', 'Kritikpunkt Luthers'),
    pair('p2', 'Konfession', 'Religiöse Richtung', 'Protestantisch/katholisch'),
    pair('p3', 'Westfälischer Frieden', 'Ordnung 1648', 'Kriegsende'),
  ],
  trueFalse: [
    tf('t1', 'Der Dreißigjährige Krieg verband religiöse und machtpolitische Konflikte.', true, 'Konfession und Herrschaft waren verknüpft.', 'Konfession und Herrschaft waren verknüpft. Die Bevölkerung litt schwer. 1648 endete der Krieg.'),
  ],
}

const k7_lb2_absolutismus_frankreich: BioBank = {
  quelle: 'Wikipedia: Absolutismus',
  url: 'https://de.wikipedia.org/wiki/Absolutismus',
  conceptPrefix: 'ge:k7:abs-fr',
  facts: [
    fact('ludwig', 'Wofür steht Ludwig XIV.?', 'Absolutismus mit starker Königsgewalt', ['Königtum unter Aufsicht eines Parlaments', 'Herrschaft gewählter Vertreter des Volkes', 'Herrschaft eines Rates reicher Kaufleute'], 'Er gilt als Inbegriff des Sonnenkönigs.', 'Er gilt als Inbegriff des Sonnenkönigs. Er regierte von 1643 bis 1715 und nach Mazarins Tod 1661 ohne leitenden Minister.', 'Ludwig XIV. steht für ___ Herrschaft.', ['absolutistische']),
    fact('versailles', 'Funktion von Versailles?', 'Hof, Prunk und Kontrolle des Adels', ['Sitz des gewählten Parlaments', 'Grenzfestung gegen fremde Heere', 'Universität für die Söhne der Bürger'], 'Prachtbauten zeigten Herrschaftsanspruch.', 'Prachtbauten zeigten Herrschaftsanspruch. 1682 verlegte der König seinen Regierungssitz dorthin.', 'Versailles diente der ___ von Macht.', ['Repräsentation', 'Kontrolle']),
    fact('merkantil', 'Was meint Merkantilismus?', 'Staatliche Lenkung für volle Staatskassen', ['Freien Handel ganz ohne Zölle des Staates', 'Gemeinsamen Besitz von Land und Fabriken', 'Verzicht auf Handel mit anderen Ländern'], 'Export und Manufakturen wurden gefördert.', 'Export und Manufakturen wurden gefördert. Finanzminister Colbert setzte dieses Programm unter anderem mit hohen Einfuhrzöllen um.', 'Merkantilismus stärkt Handel und Staat___.', ['skasse']),
    fact('heer', 'Bedeutung des stehenden Heeres?', 'Macht im Innern und Kriege nach außen', ['Schmuck des Hofes ohne Kriegseinsatz', 'Schutz des Parlaments vor dem König', 'Ersatz für Beamte und Steuerwesen'], 'Soldaten banden Ressourcen.', 'Soldaten banden Ressourcen. Kasernen, Uniformen und regelmäßiger Sold unterschieden diese Truppen von angeworbenen Söldnerhaufen.', 'Das stehende Heer sicherte Macht und ___.', ['Kriegführung']),
    fact('grenzen', 'Grenzen absolutistischer Macht?', 'Geld, alte Rechte und lokale Mächte', ['Ein gewähltes Parlament mit Vetorecht', 'Ein oberstes Gericht über dem König', 'Freie Wahlen in allen Provinzen'], 'Vollständige Kontrolle war Illusion.', 'Vollständige Kontrolle war Illusion. Adel, Parlamente als Gerichtshöfe und Provinzstände konnten Vorhaben verzögern oder blockieren.', 'Grenzen lagen u. a. bei den ___.', ['Finanzen']),
    fact('hof', 'Wie diente der Hof?', 'Zeremonien und Gunst banden den Adel', ['Der Hof schützte den Adel vor dem König', 'Der Hof diente den Bürgern zur Mitsprache', 'Der Hof hielt den König vor allen verborgen'], 'Nähe zum König bedeutete Einfluss.', 'Nähe zum König bedeutete Einfluss. Schon beim morgendlichen Aufstehen des Monarchen galt eine genaue Rangfolge.', 'Der Hof steuerte den Adel durch ___.', ['Zeremoniell', 'Gunst']),
    fact('rechte', 'Welche Rechte beanspruchte der König?', 'Gesetze, Verwaltung und Krieg', ['Nur Beratung der Stände', 'Allein die Leitung der Kirche', 'Ein Amt auf Zeit nach Wahlen'], 'Stände wurden zurückgedrängt.', 'Stände wurden zurückgedrängt. Die Generalstände wurden zwischen 1614 und 1789 nicht mehr einberufen.', 'Der König beanspruchte oberste ___.', ['Gesetzgebung', 'Gewalt']),
    fact('urteil', 'Warum kein Allmachtsmärchen?', 'Weil lokale Mächte und Geldnot Grenzen setzten', ['Weil das Parlament jedes Gesetz verbieten durfte', 'Weil der König jedes Jahr neu gewählt wurde', 'Weil die Könige auf jede Herrschaft verzichteten'], 'Anspruch und Wirklichkeit klaffen.', 'Anspruch und Wirklichkeit klaffen. Nachrichten brauchten oft Tage, und viele Ämter waren käuflich und damit schwer zu lenken.', 'Absolutismus zeigt Anspruch und ___.', ['Wirklichkeit']),
  ],
  pairs: [
    pair('p1', 'Sonnenkönig', 'Beiname Ludwigs XIV.', 'Zentrale Herrschaft'),
    pair('p2', 'Versailles', 'Hof und Machtzentrum', 'Repräsentation'),
    pair('p3', 'Merkantilismus', 'Staatliche Handelsförderung', 'Starke Staatskasse'),
  ],
  trueFalse: [
    tf('t1', 'Ludwig XIV. gilt als klassisches Beispiel absolutistischer Herrschaft.', true, 'Versailles und zentrale Gewalt prägen das Bild.', 'Versailles und zentrale Gewalt prägen das Bild. Der Adel wurde an den Hof gebunden. Grenzen der Macht blieben.'),
  ],
}

const k7_lb2_aufklaerung: BioBank = {
  quelle: 'Wikipedia: Aufklärung',
  url: 'https://de.wikipedia.org/wiki/Aufkl%C3%A4rung',
  conceptPrefix: 'ge:k7:aufklaerung',
  facts: [
    fact('vernunft', 'Zentrum der Aufklärung?', 'Vernunft, Kritik und eigenes Denken', ['Gehorsam, Tradition und Glaubenseifer', 'Ehre, Standesrecht und Gefolgschaft', 'Gefühl, Sagen und die Sehnsucht nach früher'], 'Kant forderte Mut zum eigenen Verstand.', 'Kant forderte Mut zum eigenen Verstand. Die Bewegung prägte vor allem das 18. Jahrhundert und gab dem „Zeitalter“ seinen Namen.', 'Aufklärung stellt ___ ins Zentrum.', ['Vernunft']),
    fact('kritik', 'Worauf richtete sich Kritik?', 'Auf Herrschaft, Kirche und Vorrechte', ['Auf Schulen, Bücher und Bildung', 'Auf Vernunft, Forschung und Kritik', 'Auf Toleranz, Freiheit und Rechtsschutz'], 'Privilegien wurden hinterfragt.', 'Privilegien wurden hinterfragt. Voltaire spottete über Intoleranz und setzte sich für das Opfer eines Justizirrtums, Jean Calas, ein.', 'Kritik richtete sich auf Herrschaft und ___.', ['Kirche', 'Vorrechte']),
    fact('rechte', 'Ideen für Menschenrechte?', 'Freiheit, Rechtsgleichheit und Würde', ['Gehorsam, Standesrecht und Vorrechte', 'Erbherrschaft, Lehnstreue und Frondienst', 'Glaubenszwang, Zensur und Folter'], 'Naturrechtliche Argumente wurden stark.', 'Naturrechtliche Argumente wurden stark. John Locke hatte bereits um 1690 Leben, Freiheit und Eigentum als schützenswert beschrieben.', 'Ideen von Freiheit und ___ gewannen.', ['Gleichheit', 'Würde']),
    fact('oeffentlichkeit', 'Bürgerliche Öffentlichkeit?', 'Orte und Medien für offene Debatten', ['Geheime Räte am Hof des Königs', 'Versammlungen allein für Geistliche', 'Amtliche Erlasse ohne Widerspruch'], 'Salons und Zeitschriften zählten.', 'Salons und Zeitschriften zählten. Auch Kaffeehäuser, Lesegesellschaften und die französische „Encyclopédie“ gehörten dazu.', 'Öffentlichkeit meint öffentliche ___.', ['Debatte', 'Diskussion']),
    fact('toleranz', 'Warum religiöse Toleranz?', 'Weil Glaubenszwang der Vernunft widersprach', ['Weil man jede Religion verbieten wollte', 'Weil die Könige selbst keinen Glauben hatten', 'Weil es nur noch eine einzige Konfession gab'], 'Vielfalt sollte friedlich möglich sein.', 'Vielfalt sollte friedlich möglich sein. Lessing warb 1779 in „Nathan der Weise“ mit der Ringparabel für gegenseitige Achtung.', 'Aufklärer kritisierten religiösen ___.', ['Zwang']),
    fact('bildung', 'Rolle der Bildung?', 'Sie sollte Menschen mündig machen', ['Sie sollte Gehorsam ohne Fragen lehren', 'Sie sollte dem Adel vorbehalten bleiben', 'Sie sollte alte Bräuche unverändert halten'], 'Schulen und Akademien wurden gefördert.', 'Schulen und Akademien wurden gefördert. Rousseaus Roman „Émile“ von 1762 löste Debatten über Erziehung aus.', 'Bildung sollte ___ ermöglichen.', ['Mündigkeit', 'Fortschritt']),
    fact('absolutismus', 'Verhältnis zum Absolutismus?', 'Kritik und Hoffnung auf Reformen von oben', ['Zustimmung zur Macht ohne jede Bedingung', 'Ablehnung jeder Reform durch die Herrscher', 'Völlige Gleichgültigkeit gegenüber Herrschaft'], 'Aufgeklärter Absolutismus ist Schlagwort.', 'Aufgeklärter Absolutismus ist Schlagwort. Joseph II. in Österreich erließ 1781 ein Toleranzpatent und hob die Leibeigenschaft auf.', 'Es gab Kritik und Hoffnung auf Reform von ___.', ['oben']),
    fact('wirkung', 'Spätere Wirkung?', 'Revolutionen und Forderung nach Verfassungen', ['Rückkehr zur Ständeordnung ohne Widerspruch', 'Stärkung des Gottesgnadentums in Europa', 'Ende aller Debatten über Recht und Macht'], 'Ideen wirkten über Europa hinaus.', 'Ideen wirkten über Europa hinaus. Die amerikanische Unabhängigkeitserklärung von 1776 greift diese Gedanken sichtbar auf.', 'Aufklärung beeinflusste Forderungen nach ___.', ['Verfassung', 'Revolution']),
  ],
  pairs: [
    pair('p1', 'Vernunft', 'Kritisches Denken', 'Kernidee'),
    pair('p2', 'Öffentlichkeit', 'Öffentliche Debatte', 'Presse und Salons'),
    pair('p3', 'Toleranz', 'Duldung von Überzeugungen', 'Gegen Glaubenszwang'),
  ],
  trueFalse: [
    tf('t1', 'Die Aufklärung betonte Vernunft, Kritik und Mündigkeit.', true, 'Selbst denken wurde Leitidee.', 'Selbst denken wurde Leitidee. Herrschaft und Kirche wurden kritisiert. Ideen wirkten auf Revolutionen.'),
  ],
}

const k7_lb2_preussen_sachsen: BioBank = {
  quelle: 'Wikipedia: Preußen',
  url: 'https://de.wikipedia.org/wiki/Preu%C3%9Fen',
  conceptPrefix: 'ge:k7:preussen-sachsen',
  facts: [
    fact('preussen', 'Preußen im Absolutismus?', 'Militärstaat mit straffer Verwaltung', ['Handelsrepublik mit starker Kriegsflotte', 'Wahlkönigtum unter Führung des Adels', 'Kirchenstaat unter einem Erzbischof'], 'Friedrich II. prägte das Bild.', 'Das Königreich der Hohenzollern stieg zur europäischen Großmacht auf. Friedrich Wilhelm I., der „Soldatenkönig“, baute Heer und Behörden bis 1740 stark aus.', 'Preußen galt als ___staat.', ['Militär']),
    fact('friedrich', 'Friedrich II. grob?', 'Machtkriege und Selbstbild als Aufklärer', ['Friedenspolitik und Abkehr vom Heer', 'Glaubenskriege gegen die Aufklärung', 'Volksherrschaft mit gewähltem Parlament'], 'Er führte Schlesienkriege.', 'Er führte Schlesienkriege. 1740 ließ er Schlesien besetzen und bezeichnete sich später als ersten Diener des Staates.', 'Friedrich II. verband Kriege und ___ Selbstbild.', ['aufklärerisches']),
    fact('sachsen', 'Lage Sachsens?', 'Kurfürstentum mit Hof zwischen Großmächten', ['Preußische Provinz ohne eigenen Herrscher', 'Freie Reichsstadt unter einem Rat der Bürger', 'Habsburgisches Kronland mit Sitz in Wien'], 'Dresden wurde kulturelles Zentrum.', 'Dresden wurde kulturelles Zentrum. Von 1697 bis 1763 waren die sächsischen Kurfürsten – mit einer Unterbrechung ab 1706 – auch Könige von Polen.', 'Sachsen lag zwischen europäischen ___.', ['Großmächten']),
    fact('rivalitaet', 'Warum Rivalität Preußen–Sachsen?', 'Sie stritten um Gebiete, Rang und Einfluss', ['Sie stritten um Kolonien in Übersee', 'Sie stritten um die Krone Frankreichs', 'Sie stritten um die Führung der Hanse'], 'Der Siebenjährige Krieg betraf beide.', 'Der Siebenjährige Krieg betraf beide. 1756 marschierten preußische Truppen überraschend in das Nachbarland ein.', 'Rivalität betraf Territorien und ___.', ['Einfluss', 'Rang']),
    fact('verwaltung', 'Warum Verwaltung zentral?', 'Sie ordnete Steuern, Heer und Recht', ['Sie ersetzte den König durch Beamte', 'Sie befreite die Untertanen von Abgaben', 'Sie gab den Ständen das letzte Wort'], 'Beamte setzten Politik um.', 'Beamte setzten Politik um. Das Generaldirektorium bündelte seit 1723 in Berlin wichtige Aufgaben.', 'Verwaltung organisierte Steuern und ___.', ['Heer', 'Recht']),
    fact('militaer', 'Bedeutung des Militärs in Preußen?', 'Stütze der Macht und Vorbild der Gesellschaft', ['Kleine Leibwache ohne Einfluss auf den Staat', 'Söldnertruppe, die nur im Krieg bestand', 'Bürgerwehr unter Führung der Zünfte'], 'Disziplin wurde Tugend.', 'Disziplin wurde Tugend. Junker stellten die Offiziere, und das Kantonsystem regelte die Rekrutierung der Bauernsöhne.', 'Das Militär war Rückgrat preußischer ___.', ['Macht']),
    fact('kultur', 'Kulturelle Rolle Sachsens?', 'Hof, Musik und Kunst machten Dresden berühmt', ['Große Flotten machten Dresden zur Seemacht', 'Bildersturm vertrieb alle Künstler aus Dresden', 'Allein das Heer prägte das Bild Dresdens'], 'August der Starke prägte das Bild.', 'August der Starke prägte das Bild. Zwinger, Frauenkirche und die Sammlungen im Grünen Gewölbe stammen aus dieser Blütezeit.', 'Dresden wurde für ___ und Kunst berühmt.', ['Musik', 'Hofkultur']),
    fact('vergleich', 'Nutzen des Vergleichs?', 'Verschiedene Wege der Herrschaft erkennen', ['Beweisen, dass beide Staaten gleich waren', 'Festlegen, welcher Staat der bessere war', 'Zeigen, dass Herrschaft überall gleich bleibt'], 'Militärstaat versus Hofkultur hilft zur Orientierung.', 'Militärstaat versus Hofkultur hilft zur Orientierung. Beide Länder lagen nebeneinander, setzten ihre Mittel aber sehr unterschiedlich ein.', 'Der Vergleich macht unterschiedliche ___ sichtbar.', ['Wege', 'Profile']),
  ],
  pairs: [
    pair('p1', 'Friedrich II.', 'Preußischer König', 'Kriege und Aufklärungsbild'),
    pair('p2', 'Kursachsen', 'Hofkultur und Territorium', 'Dresden als Zentrum'),
    pair('p3', 'Militärstaat', 'Macht über Heer', 'Preußenbild'),
  ],
  trueFalse: [
    tf('t1', 'Preußen und Sachsen rivalisierten mit unterschiedlicher Prägung.', true, 'Militär und Hofkultur sind Vergleichspunkte.', 'Militär und Hofkultur sind Vergleichspunkte. Kriege betrafen beide. Regionalgeschichte wird greifbar.'),
  ],
}

const k8_lb1_napoleon_wiener: BioBank = {
  quelle: 'Wikipedia: Wiener Kongress',
  url: 'https://de.wikipedia.org/wiki/Wiener_Kongress',
  conceptPrefix: 'ge:k8:napoleon-wiener',
  facts: [
    fact('napoleon', 'Wirkung Napoleons auf deutsche Staaten?', 'Krieg, Rheinbund und Ende des Alten Reiches', ['Frieden und Stärkung des Alten Reiches', 'Gründung eines deutschen Nationalstaats', 'Rückkehr zu den alten Grenzen ohne Reformen'], '1806 endete das Heilige Römische Reich.', '1806 endete das Heilige Römische Reich. Der Reichsdeputationshauptschluss von 1803 hatte bereits viele geistliche Territorien aufgehoben.', 'Napoleon bewirkte das Ende des Alten ___.', ['Reichs']),
    fact('befreiung', 'Was waren die Befreiungskriege?', 'Kriege gegen Napoleons Herrschaft ab 1813', ['Kriege Preußens um die Einigung ab 1864', 'Kriege der Bauern gegen die Fürsten ab 1524', 'Kriege um die Unabhängigkeit ab 1776'], 'Viele hofften auf Freiheit und Einheit.', 'Viele hofften auf Freiheit und Einheit. Die Völkerschlacht bei Leipzig im Oktober 1813 brachte die Entscheidung in Deutschland.', 'Befreiungskriege richteten sich gegen ___ Herrschaft.', ['napoleonische']),
    fact('wiener', 'Ziel des Wiener Kongresses 1814/15?', 'Eine stabile Ordnung unter den Großmächten', ['Die Einführung der Demokratie in allen Staaten', 'Die Gründung eines deutschen Einheitsstaates', 'Die Abschaffung der Monarchien in Europa'], 'Gleichgewicht und Legitimität waren Leitideen.', 'Gleichgewicht und Legitimität waren Leitideen. Neben Österreich, Preußen, Russland und Großbritannien verhandelte auch das besiegte Frankreich mit.', 'Der Kongress suchte eine stabile ___.', ['Ordnung']),
    fact('bund', 'Was war der Deutsche Bund?', 'Ein Bund souveräner deutscher Staaten', ['Ein Nationalstaat mit einem Kaiser', 'Ein Bündnis deutscher Staaten mit Napoleon', 'Ein Zollgebiet ohne eigene Versammlung'], 'Souveräne Staaten blieben bestehen.', 'Souveräne Staaten blieben bestehen. Seine Gesandten trafen sich in Frankfurt am Main in der Bundesversammlung.', 'Der Deutsche Bund war ein ___.', ['Staatenbund']),
    fact('restauration', 'Was meint Restauration?', 'Wiederherstellung der alten Fürstenordnung', ['Einführung einer Republik nach Wahlen', 'Umbau der Wirtschaft durch neue Fabriken', 'Übernahme der Macht durch das Bürgertum'], 'Fürsten sicherten ihre Macht.', 'Fürsten sicherten ihre Macht. In Frankreich kehrten mit Ludwig XVIII. die Bourbonen auf den Thron zurück.', 'Restauration meint Wiederherstellung alter ___.', ['Ordnung', 'Dynastien']),
    fact('metternich', 'Politik Metternichs?', 'Ordnung bewahren und Opposition überwachen', ['Die deutsche Einheit mit Verfassung fördern', 'Die Presse befreien und Vereine fördern', 'Die Monarchien schrittweise abschaffen'], 'Karlsbader Beschlüsse sind Stichwort.', 'Karlsbader Beschlüsse sind Stichwort. 1819 wurden Pressezensur und die Überwachung der Universitäten beschlossen.', 'Metternich steht für konservative ___.', ['Stabilitätspolitik', 'Überwachung']),
    fact('enttaeuschung', 'Warum Liberale enttäuscht?', 'Weil Einheit und Verfassung ausblieben', ['Weil ein starkes deutsches Parlament entstand', 'Weil Napoleon an der Macht bleiben durfte', 'Weil der Bund alle Fürsten absetzte'], 'Hoffnungen der Befreiungskriege wurden enttäuscht.', 'Hoffnungen der Befreiungskriege wurden enttäuscht. Viele Burschenschafter protestierten 1817 beim Wartburgfest gegen die neue Ordnung.', 'Es fehlten nationale Einheit und ___.', ['Verfassung']),
    fact('sachsen', 'Folge 1815 für Sachsen?', 'Große Gebietsverluste an Preußen', ['Große Gebietsgewinne von Preußen', 'Umwandlung in eine Republik', 'Aufgehen im Königreich Bayern'], 'Sachsen blieb Königreich, aber verkleinert.', 'Sachsen blieb Königreich, aber verkleinert. Weil der König lange zu Napoleon gehalten hatte, fiel mehr als die Hälfte des Territoriums weg.', 'Sachsen verlor 1815 Gebiete an ___.', ['Preußen']),
  ],
  pairs: [
    pair('p1', 'Wiener Kongress', 'Neuordnung 1814/15', 'Gleichgewicht'),
    pair('p2', 'Deutscher Bund', 'Staatenbund nach 1815', 'Keine Nation'),
    pair('p3', 'Restauration', 'Dynastische Ordnung', 'Gegen Revolution'),
  ],
  trueFalse: [
    tf('t1', 'Der Wiener Kongress stellte eine konservative Ordnung her.', true, 'Der Deutsche Bund war kein Nationalstaat.', 'Der Deutsche Bund war kein Nationalstaat. Restauration sicherte Fürsten. Liberale blieben enttäuscht.'),
  ],
}

const k8_lb1_vormaerz_1848: BioBank = {
  quelle: 'Wikipedia: Deutsche Revolution 1848/1849',
  url: 'https://de.wikipedia.org/wiki/Deutsche_Revolution_1848/1849',
  conceptPrefix: 'ge:k8:vormaerz-1848',
  facts: [
    fact('vormaerz', 'Kennzeichen des Vormärz?', 'Ruf nach Freiheit und Einheit trotz Überwachung', ['Pressefreiheit und Wahlen in allen Staaten', 'Kriege gegen Frankreich um die Befreiung', 'Zufriedenheit der Liberalen mit dem Bund'], 'Opposition wurde beobachtet.', 'Opposition wurde beobachtet. Beim Hambacher Fest 1832 versammelten sich Zehntausende unter den Farben Schwarz-Rot-Gold.', 'Vormärz meint Forderungen unter ___.', ['Überwachung']),
    fact('1848', 'Forderungen 1848?', 'Grundrechte, Verfassungen und nationale Einheit', ['Frondienste, Zunftzwang und Grundherrschaft', 'Stärkere Zensur und mehr Fürstenmacht', 'Auflösung der Parlamente und Vereine'], 'Märzforderungen sind ein Begriff.', 'Märzforderungen sind ein Begriff. Nach den Berliner Barrikadenkämpfen im März lenkte der preußische König zunächst ein.', '1848 forderte man Grundrechte und ___.', ['Einheit', 'Verfassung']),
    fact('paulskirche', 'Paulskirchenversammlung?', 'Beratung über Verfassung und Grundrechte', ['Beratung der Fürsten über Europas Grenzen', 'Ausrufung des Kaisers in Versailles', 'Gründung des Zollvereins der Staaten'], 'Frankfurt wurde Symbol parlamentarischen Versuchs.', 'Frankfurt wurde Symbol parlamentarischen Versuchs. Das Parlament trat am 18. Mai 1848 erstmals zusammen und wählte Heinrich von Gagern zum Präsidenten.', 'In der Paulskirche beriet die National___.', ['versammlung']),
    fact('scheitern', 'Warum Scheitern?', 'Uneinigkeit, Gegenmacht und fehlende Mittel', ['Eingreifen Frankreichs gegen das Parlament', 'Ein Verbot der Versammlung schon vor Beginn', 'Der freiwillige Rücktritt aller Fürsten'], 'Militär blieb bei den Fürsten.', 'Militär blieb bei den Fürsten. Friedrich Wilhelm IV. lehnte im April 1849 die ihm angebotene Kaiserkrone ab.', 'Die Revolution scheiterte u. a. an ___.', ['Uneinigkeit', 'Gegenrevolution']),
    fact('grundrechte', 'Bedeutung der Grundrechte 1849?', 'Vorbild für spätere Verfassungen', ['Geltendes Recht bis zum Jahr 1918', 'Regelwerk allein für den Adel', 'Vorlage der Verfassung von 1871'], 'Presse- und Glaubensfreiheit waren Themen.', 'Presse- und Glaubensfreiheit waren Themen. Manche Formulierungen finden sich fast wörtlich in der Weimarer Verfassung und im Grundgesetz wieder.', 'Grundrechte wurden später zum ___.', ['Vorbild']),
    fact('sozial', 'Soziale Fragen?', 'Armut, Arbeitslosigkeit und Hungerprotest', ['Streit um Ämter und Titel unter Adligen', 'Überfluss an Arbeit und steigende Löhne', 'Sorge des Bürgertums um Kolonialbesitz'], 'Hungerkrisen verstärkten Unruhe.', 'Hungerkrisen verstärkten Unruhe. Der schlesische Weberaufstand von 1844 hatte die Not schon vorher sichtbar gemacht.', 'Soziale Not verstärkte den ___.', ['Protest', 'Unruhe']),
    fact('national', 'Schwierige Nationalfrage?', 'Streit um Grenzen und die Rolle Österreichs', ['Einigkeit aller über Grenzen und Staatsform', 'Fehlendes Interesse an einer Nation überhaupt', 'Verbot der Frage durch die Nationalversammlung'], 'Großdeutsch versus kleindeutsch.', 'Großdeutsch versus kleindeutsch. Im Vielvölkerstaat der Habsburger lebten viele Menschen, die keine Deutschen waren.', 'Nationalfrage: großdeutsch oder ___.', ['kleindeutsch']),
    fact('erbe', 'Erbe trotz Scheiterns?', 'Parlamentsdebatte und Forderung nach Verfassung', ['Ein geeinter Nationalstaat seit dem Jahr 1849', 'Die dauerhafte Abschaffung der Zensur', 'Der Verzicht der Fürsten auf ihre Macht'], '1848 wurde Erinnerungsort.', '1848 wurde Erinnerungsort. In der Schweiz und in Amerika setzten geflohene Achtundvierziger ihr politisches Engagement fort.', 'Erbe blieb parlamentarischer ___.', ['Debatte', 'Forderungen']),
  ],
  pairs: [
    pair('p1', 'Vormärz', 'Zeit vor 1848', 'Opposition und Überwachung'),
    pair('p2', 'Paulskirche', 'Nationalversammlung', 'Verfassung'),
    pair('p3', 'Märzforderungen', 'Rechte und Einheit', 'Kern 1848'),
  ],
  trueFalse: [
    tf('t1', '1848/49 forderte Freiheit und Einheit, scheiterte aber weitgehend.', true, 'Fürsten und Uneinigkeit stoppten den Versuch.', 'Fürsten und Uneinigkeit stoppten den Versuch. Die Paulskirche bleibt Symbol. Grundrechte wirkten als Vorbild.'),
  ],
}

const k8_lb1_kaiserreich: BioBank = {
  quelle: 'Wikipedia: Deutsches Kaiserreich',
  url: 'https://de.wikipedia.org/wiki/Deutsches_Kaiserreich',
  conceptPrefix: 'ge:k8:kaiserreich',
  facts: [
    fact('gruendung', 'Reichsgründung 1871?', 'Einigung unter Preußen nach drei Kriegen', ['Einigung durch eine Abstimmung des Volkes', 'Einigung durch Beschluss der Paulskirche', 'Einigung unter Führung Österreichs'], 'Wilhelm I. wurde Kaiser.', 'Drei Kriege zwischen 1864 und 1871 gingen diesem Schritt voraus. Ausgerufen wurde das Reich am 18. Januar 1871 im Spiegelsaal von Versailles.', '1871 entstand das Reich unter ___ Führung.', ['preußischer']),
    fact('verfassung', 'Verfassungsprägung?', 'Starker Kaiser, begrenztes Parlament', ['Schwacher Kaiser, allmächtiges Parlament', 'Gewählter Präsident mit Notverordnungen', 'Herrschaft von Räten der Arbeiter'], 'Preußen dominierte den Bundesrat.', 'Preußen dominierte den Bundesrat. Der Reichstag wurde von Männern ab 25 Jahren gewählt, konnte den Kanzler aber nicht stürzen.', 'Die Verfassung gewährte dem Kaiser starke ___.', ['Macht', 'Stellung']),
    fact('bismarck', 'Bismarcks Innenpolitik?', 'Kulturkampf und Sozialistengesetz', ['Frauenwahlrecht, Achtstundentag und Räte', 'Bodenreform, Enteignungen und Planwirtschaft', 'Abrüstung, Völkerbund und Kriegsverzicht'], 'Er integrierte und spaltete zugleich.', 'Er integrierte und spaltete zugleich. Kranken-, Unfall- und Altersversicherung entstanden zwischen 1883 und 1889.', 'Bismarck verband Repression und soziale ___.', ['Versicherung', 'Politik']),
    fact('militarismus', 'Rolle des Militarismus?', 'Heer und militärische Werte galten viel', ['Das Heer stand unter Kontrolle des Reichstags', 'Das Heer wurde schrittweise aufgelöst', 'Offiziere hatten geringes Ansehen im Land'], 'Uniform und Disziplin waren Prestige.', 'Uniform und Disziplin waren Prestige. Die Zabern-Affäre von 1913 löste eine Debatte über die Sonderstellung der Armee aus.', 'Im Kaiserreich genoss das ___ hohes Ansehen.', ['Militär', 'Heer']),
    fact('industrie', 'Reich und Industrialisierung?', 'Wachstum stärkte Macht und Wandel', ['Der Staat verbot den Bau neuer Fabriken', 'Die Wirtschaft blieb beim Ackerbau stehen', 'Das Handwerk verdrängte die Industrie'], 'Städte explodierten.', 'Die Bevölkerung der großen Städte wuchs sehr rasch. Gegen Ende des Jahrhunderts wurden Chemie und Elektrotechnik zu neuen Stärken.', 'Industrialisierung stärkte Macht und ___.', ['Wandel', 'Wirtschaft']),
    fact('nation', 'Inszenierung der Nation?', 'Feste, Denkmäler und nationale Mythen', ['Verzicht auf Gedenktage und Denkmäler', 'Verehrung der Verfassung der Paulskirche', 'Feiern zu Ehren des Deutschen Bundes'], 'Sedantag prägte Alltag.', 'Sedantag prägte Alltag. Das Niederwalddenkmal am Rhein und das Völkerschlachtdenkmal in Leipzig sind Beispiele.', 'Nation wurde durch Feste und ___ inszeniert.', ['Denkmäler', 'Mythen']),
    fact('konflikte', 'Innere Konflikte?', 'Klassengegensätze, Minderheiten, Spaltung', ['Einigkeit aller Schichten und Konfessionen', 'Kämpfe zwischen den Heeren der Bundesstaaten', 'Ein Staat ganz ohne Parteien und Verbände'], 'Sozialdemokratie wuchs trotz Verbote.', 'Sozialdemokratie wuchs trotz Verbote. Polnische, dänische und französischsprachige Untertanen gerieten unter Anpassungsdruck.', 'Trotz Nation blieben innere ___.', ['Konflikte', 'Spaltungen']),
    fact('ende', 'Ende des Kaiserreichs?', '1918 mit Niederlage und Revolution', ['1919 durch Beschluss des Reichstags', '1923 nach der Inflationskrise', '1933 mit der Ernennung Hitlers'], 'Wilhelm II. dankte ab.', 'Streiks und Meutereien erschütterten im Herbst das Land. Am 9. November 1918 wurde in Berlin die Republik ausgerufen.', 'Das Kaiserreich endete ___.', ['1918']),
  ],
  pairs: [
    pair('p1', 'Reichsgründung', '1871 unter Preußen', 'Einigung von oben'),
    pair('p2', 'Bismarck', 'Leitfigur', 'Innen- und Außenpolitik'),
    pair('p3', 'Obrigkeitsstaat', 'Starke Exekutive', 'Begrenzte Demokratie'),
  ],
  trueFalse: [
    tf('t1', 'Das Kaiserreich entstand 1871 als obrigkeitsstaatliche Einigung.', true, 'Parlamentarische Macht blieb begrenzt.', 'Parlamentarische Macht blieb begrenzt. Militarismus und Nation prägten das Bild. 1918 endete das Reich.'),
  ],
}

const k8_lb2_england: BioBank = {
  quelle: 'Wikipedia: Industrielle Revolution',
  url: 'https://de.wikipedia.org/wiki/Industrielle_Revolution',
  conceptPrefix: 'ge:k8:ind-england',
  facts: [
    fact('pionier', 'Warum England als Pionier?', 'Kohle, Kapital, Märkte und Erfindungen', ['Große Wälder, Zünfte und Binnenzölle', 'Ein absoluter König, der Fabriken plante', 'Verzicht auf Kolonien und Fernhandel'], 'Textilindustrie war Vorreiter.', 'Textilindustrie war Vorreiter. Auch politische Stabilität nach 1688 und eine leistungsfähige Landwirtschaft begünstigten den Vorsprung.', 'England gilt als ___ der Industriellen Revolution.', ['Pionier', 'Vorreiter']),
    fact('dampf', 'Bedeutung der Dampfmaschine?', 'Antrieb ohne Wasserlauf und Muskelkraft', ['Antrieb, der ganz ohne Brennstoff auskam', 'Antrieb, der nur an Flüssen nutzbar war', 'Antrieb allein für Geräte in der Landwirtschaft'], 'Fabriken konnten flexibler entstehen.', 'Fabriken konnten flexibler entstehen. James Watt verbesserte die Maschine entscheidend und ließ 1769 einen getrennten Kondensator patentieren.', 'Die Dampfmaschine lieferte neuen ___.', ['Antrieb']),
    fact('fabriken', 'Was veränderte das Fabriksystem?', 'Arbeitsteilung, Maschinen und feste Zeiten', ['Freie Zeiteinteilung in der eigenen Stube', 'Fertigung eines ganzen Stücks durch einen Meister', 'Rückkehr zu den Regeln der alten Zünfte'], 'Löhne und Arbeitszeiten wurden zentral.', 'Löhne und Arbeitszeiten wurden zentral. Die Fabrikglocke ersetzte den Rhythmus von Tageslicht und Jahreszeit.', 'Das Fabriksystem brachte Maschinen und ___.', ['Arbeitsteilung', 'Disziplin']),
    fact('stadt', 'Folgen für Städte?', 'Rasches Wachstum, Enge und neue Nöte', ['Abwanderung der Menschen aufs Land', 'Mehr Wohnraum als Menschen ihn brauchten', 'Sinkende Einwohnerzahl durch Fabrikarbeit'], 'Wohnungsnot und Hygieneprobleme wuchsen.', 'Wohnungsnot und Hygieneprobleme wuchsen. Manchester wuchs im 19. Jahrhundert binnen weniger Jahrzehnte um ein Vielfaches.', 'Städte wuchsen rasch und mit sozialen ___.', ['Problemen', 'Konflikten']),
    fact('rohstoffe', 'Welche Rohstoffe waren zentral?', 'Kohle, Eisen und Baumwolle', ['Holz, Wolle und Gewürze', 'Erdöl, Kautschuk und Uran', 'Gold, Silber und Seide'], 'Bergbau und Hütten wuchsen.', 'Bergbau und Hütten wuchsen. Koks ersetzte bei der Verhüttung zunehmend die knapp werdende Holzkohle.', 'Zentrale Rohstoffe waren Kohle und ___.', ['Eisen', 'Baumwolle']),
    fact('weltmarkt', 'Verbindung zum Weltmarkt?', 'Ausfuhren und Kolonialhandel trugen das Wachstum', ['Hohe Mauern aus Zöllen beendeten den Außenhandel', 'Die Fabriken belieferten ausschließlich das Umland', 'Die Rohstoffe stammten allein aus England selbst'], 'Rohstoffe und Absatzmärkte waren global.', 'Rohstoffe und Absatzmärkte waren global. Die Londoner Weltausstellung von 1851 führte diese Stellung der ganzen Welt vor.', 'Wachstum hing mit ___ und Kolonien zusammen.', ['Export', 'Weltmarkt']),
    fact('soziale', 'Soziale Frage in England?', 'Armut, Kinderarbeit und Proteste der Arbeiter', ['Streit um Glaubensfragen zwischen den Kirchen', 'Überfluss an Wohnraum und hohe Löhne', 'Verarmung allein der adligen Landbesitzer'], 'Gewerkschaften und Reformen folgten später.', 'Gewerkschaften und Reformen folgten später. Das Fabrikgesetz von 1833 begrenzte erstmals wirksamer die Arbeitszeit von Kindern.', 'Arbeiter litten unter Armut und ___.', ['Kinderarbeit', 'Ausbeutung']),
    fact('transfer', 'Warum Vorbild für andere Länder?', 'Andere übernahmen Technik und Organisation', ['England zwang alle Länder zum Fabrikbau', 'Andere Länder kauften nur noch Fertigwaren', 'England verschenkte seine Fabriken ins Ausland'], 'Deutschland und andere holten auf.', 'Deutschland und andere holten auf. Unternehmer vom Kontinent reisten auf die Insel und warben Facharbeiter an.', 'Andere Länder übernahmen Technik und ___.', ['Organisation', 'Muster']),
  ],
  pairs: [
    pair('p1', 'Dampfmaschine', 'Neuer Antrieb', 'Fabrikstandorte flexibel'),
    pair('p2', 'Fabriksystem', 'Maschinen und Disziplin', 'Arbeitsteilung'),
    pair('p3', 'Kohle', 'Energieträger der Epoche', 'Bergbau wächst'),
  ],
  trueFalse: [
    tf('t1', 'England war Pionier der Industriellen Revolution.', true, 'Kohle, Kapital und Technik kamen zusammen.', 'Kohle, Kapital und Technik kamen zusammen. Fabriken veränderten Arbeit. Soziale Probleme folgten.'),
  ],
}

const k8_lb2_deutschland: BioBank = {
  quelle: 'Wikipedia: Industrialisierung',
  url: 'https://de.wikipedia.org/wiki/Industrialisierung',
  conceptPrefix: 'ge:k8:ind-deutschland',
  facts: [
    fact('spaeter', 'Industrialisierung in Deutschland?', 'Später als England, dann rasches Aufholen', ['Früher als England, dann rascher Rückfall', 'Gleichzeitig mit England und gleich schnell', 'Erst nach dem Ende des Ersten Weltkriegs'], 'Eisenbahn und Schwerindustrie waren zentral.', 'Eisenbahn und Schwerindustrie waren zentral. Die erste deutsche Eisenbahn fuhr 1835 zwischen Nürnberg und Fürth.', 'Deutschland holte gegenüber England ___.', ['auf']),
    fact('bahn', 'Rolle der Eisenbahn?', 'Transport, Märkte und Nachfrage nach Kohle und Stahl', ['Personenverkehr ohne Wirkung auf die Industrie', 'Ersatz für Kohle und Stahl als Güter', 'Transport allein für Heer und Hof'], 'Regionen wurden verbunden.', 'Regionen wurden verbunden. Die Strecke Leipzig–Dresden, 1839 vollendet, war die erste deutsche Ferneisenbahn.', 'Die Eisenbahn steigerte Transport und ___.', ['Nachfrage', 'Märkte']),
    fact('sachsen', 'Industrialisierung in Sachsen?', 'Früh industriell mit Textil und Maschinenbau', ['Spät industriell mit Werften und Seehandel', 'Geprägt vom Bergbau auf Steinkohle an der Ruhr', 'Bis 1900 ein Land ohne nennenswerte Fabriken'], 'Chemnitz und Leipzig sind Beispiele.', 'Chemnitz und Leipzig sind Beispiele. In Chemnitz baute Richard Hartmann Lokomotiven und Werkzeugmaschinen.', 'Sachsen war früh ___ geprägt.', ['industriell']),
    fact('zollverein', 'Bedeutung des Zollvereins?', 'Er schuf einen größeren Binnenmarkt', ['Er erhöhte die Zölle zwischen den Mitgliedern', 'Er vereinte die Staaten zu einem Kaiserreich', 'Er verbot den Handel mit dem Ausland'], 'Handel innerhalb deutscher Staaten wuchs.', 'Handel innerhalb deutscher Staaten wuchs. Er trat am 1. Januar 1834 in Kraft, Österreich blieb außerhalb.', 'Der Zollverein erleichterte den ___.', ['Binnenmarkt', 'Handel']),
    fact('leitsektoren', 'Wichtige Leitsektoren?', 'Textil, Kohle, Stahl, später Chemie und Elektro', ['Fischerei, Holz, Salz, später Weinbau und Tabak', 'Seide, Glas, Porzellan, später Uhren und Schmuck', 'Erdöl, Kautschuk, Autos, später Flugzeugbau'], 'Schwerindustrie prägte das Ruhrgebiet.', 'Schwerindustrie prägte das Ruhrgebiet. Firmen wie Siemens, BASF und Bayer standen für die zweite Phase.', 'Leitsektoren waren u. a. Kohle und ___.', ['Stahl', 'Eisen']),
    fact('arbeiterschaft', 'Entstehung der Arbeiterschaft?', 'Lohnarbeit in Fabriken ließ sie entstehen', ['Zünfte schufen sie durch neue Meisterstellen', 'Der Adel stellte sie aus seinen Söhnen', 'Sie entstand erst nach dem Jahr 1918'], 'Wohnen und Alltag veränderten sich.', 'Wohnen und Alltag veränderten sich. Viele Menschen zogen dafür vom Land in die wachsenden Industriestädte.', 'Fabriken schufen eine neue ___.', ['Arbeiterschaft', 'Klasse']),
    fact('soziale-frage', 'Soziale Frage in DE?', 'Wohnungsnot, Niedriglöhne, Gesundheitsrisiken', ['Überfluss, Freizeit und hohe Löhne', 'Streit um Titel und Vorrechte des Adels', 'Mangel an Arbeitskräften in den Städten'], 'Arbeiterbewegung entstand.', 'Arbeiterbewegung entstand. Manche Familien vermieteten sogar Betten stundenweise an Schlafgänger.', 'Die soziale Frage betraf Löhne und ___.', ['Wohnung', 'Gesundheit']),
    fact('staat', 'Staatliche Reaktionen?', 'Sozialversicherung und zugleich Kontrolle', ['Frauenwahlrecht und zugleich Achtstundentag', 'Enteignung der Fabriken und Planwirtschaft', 'Verbot der Fabriken und Schutz der Zünfte'], 'Bismarcksche Sozialgesetze sind Stichwort.', 'Bismarcksche Sozialgesetze sind Stichwort. Das Sozialistengesetz galt von 1878 bis 1890.', 'Der Staat reagierte mit sozialer ___ und Kontrolle.', ['Versicherung', 'Politik']),
  ],
  pairs: [
    pair('p1', 'Zollverein', 'Wirtschaftlicher Zusammenschluss', 'Binnenmarkt'),
    pair('p2', 'Eisenbahn', 'Transport und Nachfrage', 'Netz wächst'),
    pair('p3', 'Schwerindustrie', 'Kohle und Stahl', 'Machtfaktor'),
  ],
  trueFalse: [
    tf('t1', 'Deutschland industrialisierte später, dann rasch und regional stark.', true, 'Eisenbahn und Schwerindustrie waren zentral.', 'Eisenbahn und Schwerindustrie waren zentral. Sachsen war früh geprägt. Die soziale Frage verschärfte sich.'),
  ],
}

const k8_lb2_folgen: BioBank = {
  quelle: 'Wikipedia: Soziale Frage',
  url: 'https://de.wikipedia.org/wiki/Soziale_Frage',
  conceptPrefix: 'ge:k8:ind-folgen',
  facts: [
    fact('stadt', 'Urbane Folgen?', 'Wachstum, Enge, Hygienenot, neue Lebensweise', ['Schrumpfung, Leerstand und Rückkehr aufs Land', 'Weite Wohnungen mit Gärten für alle Arbeiter', 'Stadtmauern, Zunftordnung und Torwachen'], 'Mieten und Wohnungsnot stiegen.', 'Mieten und Wohnungsnot stiegen. Mietskasernen mit engen Hinterhöfen wurden in Berlin zum typischen Bild.', 'Städte wuchsen mit sozialen ___.', ['Problemen']),
    fact('arbeit', 'Wandel der Arbeit?', 'Takt, Schicht und Abhängigkeit von Maschinen', ['Freie Wahl der Zeiten und eigenes Werkzeug', 'Arbeit nach Jahreszeiten auf dem eigenen Hof', 'Ausbildung zum Meister für jeden Arbeiter'], 'Körperliche Belastung blieb hoch.', 'Körperliche Belastung blieb hoch. Arbeitstage von zwölf Stunden und mehr waren lange verbreitet.', 'Fabrikarbeit brachte Schicht und ___.', ['Takt', 'Disziplin']),
    fact('umwelt', 'Umweltfolgen?', 'Rauch, Abwässer und Flächenverbrauch', ['Sauberere Flüsse durch die neuen Fabriken', 'Ausbreitung der Wälder rund um die Städte', 'Rückgang der Luftbelastung durch Kohle'], 'Flüsse und Luft wurden belastet.', 'Flüsse und Luft wurden belastet. Die Emscher im Ruhrgebiet diente jahrzehntelang als offener Abwasserkanal.', 'Industrie belastete Luft und ___.', ['Wasser', 'Umwelt']),
    fact('familie', 'Folgen für Familien?', 'Neue Rollen, Kinderarbeit, Schulfragen', ['Gleiche Löhne für Männer, Frauen, Kinder', 'Arbeit und Wohnen blieben stets vereint', 'Kinder durften keine Fabrik mehr betreten'], 'Haushalt und Erwerb trennten sich stärker.', 'Haushalt und Erwerb trennten sich stärker. Preußen schränkte 1839 die Beschäftigung von Kindern unter neun Jahren in Fabriken ein.', 'Kinderarbeit war Teil der sozialen ___.', ['Frage', 'Probleme']),
    fact('bewegung', 'Arbeiterbewegung?', 'Gewerkschaften und Parteien forderten Rechte', ['Zünfte und Gilden kehrten mit Vorrechten zurück', 'Unternehmerverbände führten die Streiks an', 'Arbeiter verzichteten auf jeden Zusammenschluss'], 'Streiks und Reformforderungen wuchsen.', 'Streiks und Reformforderungen wuchsen. 1863 entstand in Leipzig der Allgemeine Deutsche Arbeiterverein unter Ferdinand Lassalle.', 'Arbeiter organisierten sich in ___ und Parteien.', ['Gewerkschaften']),
    fact('geschlecht', 'Geschlechteraspekte?', 'Auch Frauen und Kinder leisteten Erwerbsarbeit', ['Allein Männer verdienten das Geld der Familie', 'Frauen bekamen in Fabriken stets höhere Löhne', 'Heimarbeit von Frauen gab es seither gar nicht'], 'Löhne und Rechte waren ungleich.', 'Löhne und Rechte waren ungleich. Frauen erhielten für vergleichbare Tätigkeiten meist deutlich weniger Geld als Männer.', 'Frauen- und Kinderarbeit prägte die ___.', ['Industrie', 'Fabrik']),
    fact('fortschritt', 'Doppelgesicht des Fortschritts?', 'Mehr Güter, aber soziale und Umweltkosten', ['Mehr Güter ohne jede soziale oder Umweltlast', 'Weniger Güter bei steigender Armut aller', 'Gleiche Vorteile und Lasten für alle Schichten'], 'Industrialisierung brachte Chancen und Risiken.', 'Industrialisierung brachte Chancen und Risiken. Güter wurden billiger und vielfältiger, während viele Arbeitende zunächst wenig davon hatten.', 'Fortschritt brachte Produktion und ___.', ['Kosten', 'Risiken']),
    fact('gegenwart', 'Gegenwartsbezug?', 'Arbeit, Umwelt und Gerechtigkeit bleiben Themen', ['Alle damaligen Probleme sind weltweit gelöst', 'Die Fragen betreffen allein das 19. Jahrhundert', 'Technik wirft heute keine sozialen Fragen auf'], 'Industrialisierung formt moderne Gesellschaften.', 'Industrialisierung formt moderne Gesellschaften. Heute stellt die Digitalisierung erneut Fragen nach Qualifikation und sicherer Beschäftigung.', 'Das Thema schärft den Blick für soziale ___.', ['Gerechtigkeit', 'Fragen']),
  ],
  pairs: [
    pair('p1', 'Soziale Frage', 'Armut und Arbeitsbedingungen', 'Kernkonflikt'),
    pair('p2', 'Urbanisierung', 'Stadtwachstum', 'Enge und Hygiene'),
    pair('p3', 'Arbeiterbewegung', 'Organisation der Lohnabhängigen', 'Rechte fordern'),
  ],
  trueFalse: [
    tf('t1', 'Industrialisierung brachte Fortschritt und schwere soziale Kosten.', true, 'Technik hat oft ein Doppelgesicht aus Chance und Risiko.', 'Technik hat oft ein Doppelgesicht aus Chance und Risiko. Stadt, Arbeit und Umwelt veränderten sich. Bewegungen forderten Reform.'),
  ],
}

const k8_lb4_imperialismus: BioBank = {
  quelle: 'Wikipedia: Imperialismus',
  url: 'https://de.wikipedia.org/wiki/Imperialismus',
  conceptPrefix: 'ge:k8:imperialismus',
  facts: [
    fact('begriff', 'Was meint Imperialismus?', 'Streben von Mächten nach Herrschaft über andere', ['Streben nach Gleichheit aller Völker der Welt', 'Rückzug eines Staates auf sein eigenes Gebiet', 'Bündnis kleiner Staaten gegen die Großmächte'], 'Kolonien wurden Machtfaktoren.', 'Kolonien wurden Machtfaktoren. Die Jahrzehnte zwischen etwa 1880 und 1914 gelten als Hochphase dieser Entwicklung.', 'Imperialismus meint Ausgreifen nach Herrschaft und ___.', ['Märkten', 'Prestige']),
    fact('motive', 'Welche Motive spielten eine Rolle?', 'Wirtschaft, Machtkampf, Mission, Rassismus', ['Selbstbestimmung, Abrüstung und Freihandel', 'Schutz fremder Staaten vor jedem Einfluss', 'Flucht vor Glaubenskriegen in Europa'], 'Sozialdarwinistische Ideen legitimierten Herrschaft.', 'Sozialdarwinistische Ideen legitimierten Herrschaft. Auf der Berliner Kongokonferenz 1884/85 berieten die Mächte über Afrika, ohne Afrikaner zu beteiligen.', 'Motive waren Wirtschaft, Macht und ___.', ['Mission', 'Ideologie']),
    fact('deutschland', 'Deutsches Kolonialreich?', 'Spät erworben und mit Gewalt beherrscht', ['Schon seit 1492 in Amerika aufgebaut', 'Größer und älter als das britische Weltreich', 'Erst unter der Weimarer Republik gegründet'], 'Deutsche Truppen verübten an Herero und Nama einen Völkermord.', 'Deutsche Truppen verübten an Herero und Nama einen Völkermord. Der Krieg von 1904 bis 1908 in Deutsch-Südwestafrika wird heute als Völkermord anerkannt.', 'Deutschland erwarb spät begrenzte ___.', ['Kolonien']),
    fact('konkurrenz', 'Folge der Konkurrenz?', 'Spannungen zwischen den Großmächten', ['Gemeinsame Abrüstung der Großmächte', 'Auflösung der europäischen Bündnisse', 'Verzicht Europas auf neue Gebiete'], 'Krisen in Afrika und Asien eskalierten.', 'Krisen in Afrika und Asien eskalierten. Die Faschodakrise 1898 und die Marokkokrisen 1905 und 1911 sind Beispiele.', 'Imperialismus steigerte ___ zwischen Mächten.', ['Spannungen', 'Konkurrenz']),
    fact('gewalt', 'Kolonialgewalt?', 'Militärische Unterwerfung und Ausbeutung', ['Kämpfe allein zwischen Europäern um Grenzen', 'Gewalt, die erst nach 1945 einsetzte', 'Gewalt, die allein von Missionaren ausging'], 'Widerstand der kolonisierten Menschen wurde gebrochen.', 'Widerstand der kolonisierten Menschen wurde gebrochen. Der Maji-Maji-Krieg in Deutsch-Ostafrika von 1905 bis 1907 forderte sehr viele Opfer.', 'Kolonialherrschaft beruhte oft auf ___.', ['Gewalt', 'Ausbeutung']),
    fact('ideologie', 'Legitimation?', '„Zivilisierungsmission“ und Überlegenheit', ['Auftrag des Völkerbunds zur Verwaltung', 'Selbstbestimmungsrecht der Völker', 'Volkssouveränität in den Kolonien'], 'Rassismus war Teil der Rechtfertigung.', 'Rassismus war Teil der Rechtfertigung. Kolonisierte Menschen erhielten meist weniger Rechte und wurden in getrennten Rechtsordnungen geführt.', 'Herrschaft wurde mit ___ideen gerechtfertigt.', ['Überlegenheits', 'Zivilisierungs']),
    fact('weltkrieg', 'Bezug zum Ersten Weltkrieg?', 'Er verschärfte Konflikte und Bündnisse', ['Er einte die Großmächte bis zum Jahr 1918', 'Er begann erst nach dem Ende des Krieges', 'Er blieb ohne Bezug zu den Spannungen'], 'Krisen vor 1914 hatten globale Dimension.', 'Krisen vor 1914 hatten globale Dimension. Deutschlands Forderung nach einem „Platz an der Sonne“ verschärfte die Rivalität mit Großbritannien.', 'Imperiale Rivalität verschärfte ___ vor 1914.', ['Konflikte', 'Spannungen']),
    fact('urteil', 'Warum kritisches Urteil?', 'Weil Gewalt und Opfer benannt werden müssen', ['Weil allein die Sicht der Mächte überliefert ist', 'Weil die Kolonialzeit ohne jede Folge blieb', 'Weil man Quellen der Zeit nicht prüfen kann'], 'Bewertung braucht mehrere Perspektiven.', 'Bewertung braucht mehrere Perspektiven. Heute wird auch über die Rückgabe von Kulturgütern und menschlichen Gebeinen verhandelt.', 'Bewertung muss ___ der Kolonisierten einbeziehen.', ['Perspektiven', 'Erfahrungen']),
  ],
  pairs: [
    pair('p1', 'Kolonie', 'Beherrschtes Gebiet', 'Ausbeutung und Herrschaft'),
    pair('p2', 'Rassismus', 'Abwertung von Menschengruppen', 'Legitimierte Gewalt'),
    pair('p3', 'Weltpolitik', 'Globale Machtansprüche', 'Vor 1914'),
  ],
  trueFalse: [
    tf('t1', 'Imperialismus bedeutete Herrschaft, Ausbeutung und wachsende Rivalität.', true, 'Gewalt und Ideologie gehörten dazu.', 'Gewalt und Ideologie gehörten dazu. Deutschland kam spät dazu. Spannungen trugen zur Vorkriegskrise bei.'),
  ],
}

const k8_lb4_buendnisse: BioBank = {
  quelle: 'Wikipedia: Julikrise 1914',
  url: 'https://de.wikipedia.org/wiki/Julikrise',
  conceptPrefix: 'ge:k8:buendnisse',
  facts: [
    fact('buendnisse', 'Bündnissystem vor 1914?', 'Zwei Blöcke erhöhten die Eskalationsgefahr', ['Ein Völkerbund schlichtete alle Konflikte', 'Jeder Staat blieb ohne jeden Verbündeten', 'NATO und Warschauer Pakt standen sich gegenüber'], 'Verpflichtungen zogen Staaten hinein.', 'Verpflichtungen zogen Staaten hinein. Aus dem Dreibund scherte Italien 1914 zunächst aus und wechselte 1915 die Seite.', 'Bündnisse erhöhten die Gefahr der ___.', ['Eskalation']),
    fact('ruesten', 'Wettrüsten?', 'Aufrüstung zu Land und See schürte Misstrauen', ['Gemeinsame Abrüstung schuf neues Vertrauen', 'Allein Österreich rüstete sein Heer auf', 'Flotten spielten für die Mächte keine Rolle'], 'Deutsch-britischer Flottenwettlauf ist Beispiel.', 'Deutsch-britischer Flottenwettlauf ist Beispiel. Mit der „Dreadnought“ von 1906 begann eine neue Generation von Schlachtschiffen.', 'Wettrüsten steigerte ___.', ['Misstrauen', 'Spannung']),
    fact('militaer', 'Rolle der Militärs?', 'Ihre Pläne verengten den Handlungsspielraum', ['Sie drängten die Politik zum langen Verhandeln', 'Sie hatten für den Kriegsfall keine Pläne', 'Sie durften erst nach Volksabstimmungen planen'], 'Fahrpläne der Mobilmachung wirkten eskalierend.', 'Fahrpläne der Mobilmachung wirkten eskalierend. Der deutsche Schlieffenplan sah den Angriff auf Frankreich durch das neutrale Belgien vor.', 'Mobilmachung verkürzte diplomatische ___.', ['Spielräume', 'Zeit']),
    fact('nationalismus', 'Nationalismus?', 'Übersteigerter Stolz erschwerte Kompromisse', ['Er förderte den Verzicht auf Gebietsansprüche', 'Er verband die Völker zu gemeinsamem Handeln', 'Er verschwand in den Jahren vor dem Krieg'], 'Feindbilder wurden gepflegt.', 'Feindbilder wurden gepflegt. Der Panslawismus und die französischen Revanchegedanken nach 1871 sind Beispiele.', 'Nationalismus erschwerte ___.', ['Kompromisse']),
    fact('krisen', 'Vorkriegskrisen?', 'Marokkokrisen und Balkankriege', ['Ruhrbesetzung und Inflationskrise', 'Berlin-Blockade und Kubakrise', 'Sudetenkrise und Spanischer Bürgerkrieg'], 'Diplomatie hielt Kriege zeitweise auf.', 'Diplomatie hielt Kriege zeitweise auf. Österreich-Ungarns Annexion Bosniens 1908 verschärfte die Lage auf dem Balkan zusätzlich.', 'Krisen übten ___ zwischen den Mächten.', ['Konfrontation']),
    fact('geheim', 'Problem geheimer Absprachen?', 'Unklare Pflichten erschwerten die Einschätzung', ['Alle Zusagen waren jedem Staat genau bekannt', 'Die Parlamente handelten alle Zusagen offen aus', 'Sie verpflichteten die Staaten zur Abrüstung'], 'Die Öffentlichkeit erkannte die Eskalation oft erst spät.', 'Die Öffentlichkeit erkannte die Eskalation oft erst spät. Der Zweibund von 1879 zwischen Berlin und Wien war ein geheimes Bündnis.', 'Geheime Absprachen minderten ___.', ['Transparenz']),
    fact('julikrise', 'Julikrise 1914?', 'Das Attentat setzte eine Bündniskette in Gang', ['Das Attentat wurde rasch friedlich beigelegt', 'Der Überfall auf Polen löste die Bündnisse aus', 'Die Oktoberrevolution erzwang den Kriegsbeginn'], 'Mobilmachungen folgten rasch.', 'Mobilmachungen folgten rasch. Am 23. Juli stellte Wien Serbien ein befristetes Ultimatum, am 28. Juli folgte die Kriegserklärung.', 'Das Attentat von ___ löste die Krise aus.', ['Sarajevo']),
    fact('verantwortung', 'Kriegsausbruch und Verantwortung?', 'Mehrere Akteure trugen zur Eskalation bei', ['Allein das Attentat machte den Krieg unvermeidbar', 'Keine Regierung traf dabei eigene Entscheidungen', 'Der Krieg begann durch ein bloßes Missgeschick'], 'Historiker diskutieren Anteile differenziert.', 'Historiker diskutieren Anteile differenziert. Die Debatte erhielt durch Fritz Fischer 1961 und Christopher Clark 2012 neue Anstöße.', 'Zur Eskalation trugen mehrere ___ bei.', ['Faktoren', 'Akteure']),
  ],
  pairs: [
    pair('p1', 'Entente', 'Bündnisblock gegen Mittelmächte', 'Vor 1914'),
    pair('p2', 'Wettrüsten', 'Aufrüstung der Mächte', 'Misstrauen'),
    pair('p3', 'Julikrise', 'Eskalation 1914', 'Sarajevo'),
  ],
  trueFalse: [
    tf('t1', 'Bündnisse und Wettrüsten erhöhten die Eskalationsgefahr vor 1914.', true, 'Die Julikrise zog Blöcke hinein.', 'Die Julikrise zog Blöcke hinein. Mobilmachung verkürzte Spielräume. Verantwortung ist multipel.'),
  ],
}

const k8_lb4_ursachen_wk1: BioBank = {
  quelle: 'Wikipedia: Erster Weltkrieg',
  url: 'https://de.wikipedia.org/wiki/Erster_Weltkrieg',
  conceptPrefix: 'ge:k8:ursachen-wk1',
  facts: [
    fact('langfristig', 'Langfristige Ursachen?', 'Imperialismus, Nationalismus, Rüstung, Bündnisse', ['Inflation, Arbeitslosigkeit, Putsche, Wirtschaftskrise', 'Teilung Europas, Atomwaffen, Blockbildung, Spionage', 'Glaubensspaltung, Lehnswesen, Zünfte, Erbfolge'], 'Strukturelle Spannungen bestanden vor 1914.', 'Strukturelle Spannungen bestanden vor 1914. Die Spannungen bauten sich über mehrere Jahrzehnte auf, besonders auf dem Balkan.', 'Langfristig wirkten Imperialismus und ___.', ['Nationalismus', 'Bündnisse']),
    fact('anlass', 'Unmittelbarer Anlass?', 'Das Attentat auf Franz Ferdinand in Sarajevo', ['Die Ermordung des russischen Zaren in Russland', 'Der Einmarsch deutscher Truppen in Polen', 'Die Ausrufung des Kaisers in Versailles'], 'Die Julikrise folgte.', 'Die Julikrise folgte. Die Schüsse fielen am 28. Juni 1914; der Täter Gavrilo Princip gehörte zu einer Gruppe junger Verschwörer.', 'Der Anlass war das Attentat von ___.', ['Sarajevo']),
    fact('schuldfrage', 'Kriegsschuldfrage?', 'Umstritten; mehrere Staaten tragen Verantwortung', ['Heute geklärt; allein Serbien ist verantwortlich', 'Heute geklärt; allein Russland ist verantwortlich', 'Unerforscht, weil alle Akten vernichtet wurden'], 'Propaganda prägte Deutungen nach 1918.', 'Propaganda prägte Deutungen nach 1918. Artikel 231 des Friedensvertrags machte diese Frage in den 1920er Jahren zum Dauerstreit.', 'Die Kriegsschuldfrage blieb politisch ___.', ['umkämpft']),
    fact('stellungskrieg', 'Charakter an der Westfront?', 'Stellungskrieg mit enormen Verlusten', ['Rascher Vormarsch mit geringen Verlusten', 'Seeschlachten ohne Kämpfe an Land', 'Kleine Gefechte fern der großen Heere'], 'Materialschlachten prägten das Bild.', 'Materialschlachten prägten das Bild. Die Schlacht um Verdun 1916 dauerte etwa zehn Monate.', 'An der Westfront herrschte oft ___.', ['Stellungskrieg']),
    fact('total', 'Warum „totaler“ Krieg?', 'Weil Wirtschaft und Zivilisten einbezogen waren', ['Weil er sämtliche Staaten der Erde erfasste', 'Weil ausschließlich Berufssoldaten kämpften', 'Weil er ohne Unterbrechung dreißig Jahre dauerte'], 'Frauenarbeit und Rationierung zählten.', 'Frauenarbeit und Rationierung zählten. Kriegsanleihen und das Hilfsdienstgesetz von 1916 sollten alle Kräfte mobilisieren.', 'Der Krieg bezog Wirtschaft und ___ ein.', ['Heimatfront', 'Propaganda']),
    fact('ende', 'Ende 1918?', 'Militärische Erschöpfung und Umbrüche', ['Militärischer Sieg der Mittelmächte', 'Eroberung Berlins durch die Alliierten', 'Friedensschluss ohne politische Folgen'], 'In Deutschland folgte Revolution.', 'In Deutschland folgte Revolution. Der Waffenstillstand trat am 11. November in Compiègne in Kraft.', '1918 endete der Krieg mit ___ der Mittelmächte.', ['Niederlage', 'Erschöpfung']),
    fact('opfer', 'Menschliche Kosten?', 'Millionen Tote und Verwundete, auch Zivilisten', ['Einige Tausend Tote, ausschließlich Soldaten', 'Hohe Verluste allein unter den Offizieren', 'Vor allem Schäden an Gebäuden und Maschinen'], 'Gedenken bleibt Aufgabe.', 'Gedenken bleibt Aufgabe. Viele Überlebende kehrten mit Verstümmelungen oder seelischen Verletzungen zurück.', 'Der Krieg forderte Millionen ___.', ['Tote', 'Opfer']),
    fact('nachwirkung', 'Nachwirkungen?', 'Versailles, Revolutionen und neue Staaten', ['Potsdam, Besatzungszonen und Teilung', 'Wien, Restauration und Deutscher Bund', 'Rückkehr zur Ordnung des Jahres 1913'], 'Die Zwischenkriegszeit begann.', 'Die Zwischenkriegszeit begann. In Osteuropa gingen die Kämpfe in mehreren Regionen noch jahrelang weiter.', 'Nachwirkungen waren Versailles und ___.', ['Revolutionen', 'Neuordnung']),
  ],
  pairs: [
    pair('p1', 'Sarajevo', 'Attentat 1914', 'Anlass der Julikrise'),
    pair('p2', 'Stellungskrieg', 'Front ohne Bewegung', 'Hohe Verluste'),
    pair('p3', 'Heimatfront', 'Zivilgesellschaft im Krieg', 'Propaganda und Wirtschaft'),
  ],
  trueFalse: [
    tf('t1', 'Ursachen des Ersten Weltkriegs waren strukturell und situativ verschränkt.', true, 'Sarajevo war Anlass, nicht alleinige Ursache.', 'Sarajevo war Anlass, nicht alleinige Ursache. Bündnisse und Nationalismus zählten. Die Schuldfrage blieb umkämpft.'),
  ],
}

const k8_lbw_alltag: BioBank = {
  quelle: 'Wikipedia: Heimatfront',
  url: 'https://de.wikipedia.org/wiki/Heimatfront',
  conceptPrefix: 'ge:k8:alltag-wk1',
  facts: [
    fact('heimatfront', 'Was meint Heimatfront?', 'Die Zivilbevölkerung im Krieg hinter der Front', ['Die zweite Grabenlinie hinter den Soldaten', 'Die Grenze zwischen den verfeindeten Staaten', 'Die Ausbildung der Rekruten in den Kasernen'], 'Alltag wurde vom Krieg geprägt.', 'Alltag wurde vom Krieg geprägt. Lebensmittelkarten, lange Schlangen und Sammelaktionen gehörten bald zum Alltag.', 'Heimatfront meint Zivilgesellschaft unter ___.', ['Kriegsbedingungen']),
    fact('feldpost', 'Bedeutung der Feldpost?', 'Sie verband Soldaten und Angehörige', ['Sie übermittelte Befehle an die Front', 'Sie diente allein den Zeitungsredaktionen', 'Sie war Soldaten im Krieg verboten'], 'Briefe sind wichtige Quellen.', 'Briefe sind wichtige Quellen. Allein in Deutschland wurden Milliarden Sendungen verschickt, die teilweise der Zensur unterlagen.', 'Feldpost verband Front und ___.', ['Heimat', 'Angehörige']),
    fact('versorgung', 'Versorgungsprobleme?', 'Hunger, Rationierung und Ersatzstoffe', ['Überfluss, Preissenkung und Vorräte', 'Absatzmangel, weil niemand etwas kaufte', 'Knappheit allein bei teuren Luxuswaren'], 'Hungerwinter sind Stichwort.', 'Hungerwinter sind Stichwort. Im Winter 1916/17 wurde die Steckrübe zum wichtigsten Nahrungsmittel.', 'Zivilisten litten unter Hunger und ___.', ['Rationierung', 'Knappheit']),
    fact('frauen', 'Rolle von Frauen?', 'Sie arbeiteten und trugen mehr Verantwortung', ['Sie mussten alle Berufe den Männern überlassen', 'Sie kämpften in großer Zahl in den Gräben', 'Sie blieben vom Krieg im Alltag unberührt'], 'Geschlechterrollen verschoben sich zeitweise.', 'Geschlechterrollen verschoben sich zeitweise. Als Schaffnerinnen oder Munitionsarbeiterinnen übernahmen viele bisher Männern vorbehaltene Tätigkeiten.', 'Frauen übernahmen Arbeit in ___ und Versorgung.', ['Fabrik', 'Betrieb']),
    fact('propaganda', 'Kriegspropaganda im Alltag?', 'Plakate und Presse lenkten die Meinung', ['Der Staat verzichtete auf jede Beeinflussung', 'Private Tagebücher ersetzten die Zeitungen', 'Plakate informierten sachlich über Verluste'], 'Durchhalteparolen prägten Öffentlichkeit.', 'Durchhalteparolen prägten Öffentlichkeit. Werbung für Kriegsanleihen war an Litfaßsäulen und in Schulen allgegenwärtig.', 'Propaganda steuerte Meinung durch Presse und ___.', ['Plakate', 'Feindbilder']),
    fact('verlust', 'Erfahrungen von Verlust?', 'Trauer, Ungewissheit und Kriegsversehrte', ['Verluste, die nur Berufssoldaten betrafen', 'Rasche Heimkehr aller Männer ohne Schäden', 'Schweigen der Heimat, da niemand etwas erfuhr'], 'Familien warteten auf Nachrichten.', 'Familien warteten auf Nachrichten. Verlustlisten in Zeitungen und amtliche Benachrichtigungen waren gefürchtet.', 'Alltag war von Trauer und ___ geprägt.', ['Ungewissheit', 'Verlust']),
    fact('quellen', 'Alltagsquellen?', 'Briefe, Tagebücher und Erinnerungen', ['Schlachtpläne und Befehle des Stabes', 'Verträge und Noten der Diplomaten', 'Gesetzblätter und amtliche Erlasse'], 'Perspektiven der Zivilbevölkerung werden sichtbar.', 'Perspektiven der Zivilbevölkerung werden sichtbar. Historiker vergleichen solche Zeugnisse mit amtlichen Akten, weil Zensur und Selbstzensur wirkten.', 'Alltag erschließt sich über Briefe und ___.', ['Tagebücher', 'Erinnerungen']),
    fact('dimension', 'Neue Dimension von Krieg?', 'Der Krieg erfasste die ganze Gesellschaft', ['Der Krieg blieb auf die Front beschränkt', 'Der Krieg betraf allein Berufssoldaten', 'Der Krieg wurde nach festen Turnierregeln geführt'], 'Der Blick auf Gesellschaft und Politik erweitert das Thema.', 'Auch Kinder wurden für Sammelaktionen und Kriegsanleihen eingespannt. Luftangriffe, U-Boot-Krieg und Seeblockade trafen auch Menschen fern der Schützengräben.', 'Der Krieg erfasste auch den ___.', ['Alltag', 'Zivilbereich']),
  ],
  pairs: [
    pair('p1', 'Heimatfront', 'Zivilgesellschaft im Krieg', 'Versorgung und Propaganda'),
    pair('p2', 'Feldpost', 'Briefe Front–Heimat', 'Wichtige Quelle'),
    pair('p3', 'Rationierung', 'Zuteilung knapper Güter', 'Hungergefahr'),
  ],
  trueFalse: [
    tf('t1', 'Im Ersten Weltkrieg wurde der Alltag zur Heimatfront.', true, 'Versorgung, Propaganda und Verlust prägten Zivilisten.', 'Versorgung, Propaganda und Verlust prägten Zivilisten. Feldpost ist zentrale Quelle. Krieg wurde total.'),
  ],
}

const k9_lb1_versailles: BioBank = {
  quelle: 'Wikipedia: Versailler Vertrag',
  url: 'https://de.wikipedia.org/wiki/Versailler_Vertrag',
  conceptPrefix: 'ge:k9:versailles',
  facts: [
    fact('vertrag', 'Was regelte Versailles 1919?', 'Friedensbedingungen für Deutschland nach 1918', ['Besatzungszonen für Deutschland nach 1945', 'Neue Grenzen in Europa nach Napoleon', 'Bündnisse der Mittelmächte vor 1914'], 'Gebiete, Abrüstung und Reparationen waren zentral.', 'Gebiete, Abrüstung und Reparationen waren zentral. Die deutsche Delegation durfte an den Verhandlungen nicht gleichberechtigt teilnehmen.', 'Versailles legte Friedensbedingungen für ___ fest.', ['Deutschland']),
    fact('reparationen', 'Was waren Reparationen?', 'Leistungen als Ausgleich für Kriegsschäden', ['Kredite der Sieger für den Wiederaufbau', 'Anleihen der Bürger zur Kriegsfinanzierung', 'Beiträge der Staaten zum Völkerbund'], 'Sie belasteten Politik und Wirtschaft.', 'Sie belasteten Politik und Wirtschaft. Die Gesamtsumme wurde 1921 festgelegt und später durch Dawes- und Young-Plan neu geregelt.', 'Reparationen dienten der Wiedergutmachung von Kriegs___.', ['schäden']),
    fact('schuld', 'Kriegsschuldartikel?', 'Verantwortung Deutschlands und der Verbündeten', ['Verantwortung aller Staaten zu gleichen Teilen', 'Alleinige Verantwortung Österreich-Ungarns', 'Verzicht auf jede Zuweisung von Verantwortung'], 'Der Artikel war politisch hoch umkämpft.', 'Der Artikel war politisch hoch umkämpft. Er steht als Artikel 231 im Vertragstext und diente als rechtliche Grundlage für Forderungen.', 'Der Artikel schrieb Deutschland Verantwortung für Kriegs___ zu.', ['schäden']),
    fact('voelkerbund', 'Aufgabe des Völkerbunds?', 'Frieden sichern und Zusammenarbeit fördern', ['Die Mittelmächte militärisch zusammenfassen', 'Die Regierungen der Mitglieder ersetzen', 'Die Wirtschaft Europas zentral planen'], 'Möglichkeiten blieben begrenzt.', 'Möglichkeiten blieben begrenzt. Er hatte seinen Sitz in Genf, und die USA traten ihm nie bei.', 'Der Völkerbund sollte Konflikte ___ regeln.', ['friedlich']),
    fact('gebiete', 'Gebietsfolgen für DE?', 'Gebietsverluste und neue Grenzen', ['Gebietsgewinne im Osten und Westen', 'Die Teilung in vier Besatzungszonen', 'Unveränderte Grenzen und Kolonien'], 'Elsass-Lothringen ging an Frankreich.', 'Elsass-Lothringen ging an Frankreich. Auch Posen und große Teile Westpreußens wurden an Polen abgetreten.', 'Deutschland erlitt Gebiets___.', ['verluste']),
    fact('abrüstung', 'Militärische Auflagen?', 'Begrenzung von Heer, Flotte und Waffen', ['Auflösung jeder bewaffneten Truppe', 'Allgemeine Wehrpflicht für alle Männer', 'Abrüstung allein für die Luftwaffe'], 'Das Berufsheer wurde begrenzt.', 'Das Berufsheer wurde begrenzt. Die Armee durfte höchstens 100 000 Mann umfassen, und die Wehrpflicht war verboten.', 'Versailles begrenzte das deutsche ___.', ['Militär', 'Heer']),
    fact('deutung', 'Deutung in DE?', 'Viele empfanden ihn als hart und demütigend', ['Die meisten begrüßten ihn als gerechten Frieden', 'Die Parteien nahmen ihn fast gar nicht wahr', 'Vor allem die Rechte feierte ihn als Erfolg'], 'Gegner der Republik nutzten das propagandistisch.', 'Gegner der Republik nutzten das propagandistisch. In der Weimarer Republik sprach man häufig abwertend vom „Diktat“.', 'Viele empfanden Versailles als ___.', ['hart', 'demütigend']),
    fact('ordnung', 'Teil der Nachkriegsordnung?', 'Ja, neben weiteren Friedensverträgen', ['Nein, er war der einzige Friedensvertrag', 'Nein, er regelte nur Wirtschaftsfragen', 'Ja, aber er trat nie in Kraft'], 'Mehrere Verträge ordneten Europa neu.', 'Mehrere Verträge ordneten Europa neu. Österreich unterzeichnete in Saint-Germain, Ungarn in Trianon.', 'Versailles war Teil der Nachkriegs___.', ['ordnung']),
  ],
  pairs: [
    pair('p1', 'Versailles', 'Friedensvertrag 1919', 'Bedingungen für DE'),
    pair('p2', 'Reparationen', 'Wiedergutmachung', 'Politische Last'),
    pair('p3', 'Völkerbund', 'Friedensinstitution', 'Begrenzte Macht'),
  ],
  trueFalse: [
    tf('t1', 'Der Versailler Vertrag prägte die Nachkriegsordnung und war in Deutschland umkämpft.', true, 'Reparationen und Schuldartikel belasteten die Debatte.', 'Reparationen und Schuldartikel belasteten die Debatte. Der Völkerbund blieb schwach. Deutungen wirkten auf Weimar.'),
  ],
}

const k9_lb1_europa_ordnung: BioBank = {
  quelle: 'Wikipedia: Zwischenkriegszeit',
  url: 'https://de.wikipedia.org/wiki/Zwischenkriegszeit',
  conceptPrefix: 'ge:k9:europa-ordnung',
  facts: [
    fact('staaten', 'Neue Staaten nach 1918?', 'Große Reiche zerfielen, Völker wollten Selbstbestimmung', ['Der Völkerbund gründete sie auf bisher leerem Gebiet', 'Die Kaiserreiche teilten ihr Land freiwillig auf', 'Die USA verlangten überall Volksabstimmungen und Kolonien'], 'Grenzen und Minderheiten blieben strittig.', 'Grenzen und Minderheiten blieben strittig. Polen, die Tschechoslowakei und die baltischen Länder sind Beispiele.', 'Neue Staaten entstanden, weil alte ___ zerfielen.', ['Reiche']),
    fact('selbstbestimmung', 'Selbstbestimmung?', 'Recht auf eigene Staaten, teils unerfüllt', ['Recht der Sieger, alle Grenzen allein festzulegen', 'Recht jedes Herrschers, sein Erbland zu behalten', 'Recht der Völker, das überall vollständig erfüllt wurde'], 'Minderheitenprobleme blieben.', 'Minderheitenprobleme blieben. US-Präsident Wilson hatte 1918 in seinen Vierzehn Punkten dafür geworben.', 'Selbstbestimmung wurde oft nur ___ umgesetzt.', ['unvollständig', 'teilweise']),
    fact('sowjet', 'Sowjetrussland/UdSSR?', 'Ein revolutionäres Gegenmodell zu liberalen Staaten', ['Eine Fortsetzung des alten Zarenreiches ohne Bruch', 'Eine parlamentarische Demokratie nach Weimarer Art', 'Ein enger Verbündeter der USA seit dem Kriegsende'], 'Bürgerkrieg und Aufbau der Sowjetmacht folgten.', 'Bürgerkrieg und Aufbau der Sowjetmacht folgten. Die Sowjetunion wurde im Dezember 1922 offiziell gegründet.', 'In Russland entstand ein ___ System.', ['revolutionäres', 'sowjetisches']),
    fact('wirtschaft', 'Wirtschaftliche Lage?', 'Kriegsfolgen, Inflation und später Weltkrise', ['Dauerhafter Aufschwung ohne Unterbrechung', 'Planwirtschaft in allen Staaten Europas', 'Wohlstand durch den Wegfall aller Schulden'], 'Soziale Unruhe wuchs.', 'Soziale Unruhe wuchs. Der Börsenkrach in New York im Oktober 1929 traf auch Europa hart.', 'NachkriegsEuropa litt unter wirtschaftlichen ___.', ['Krisen', 'Folgen']),
    fact('demokratien', 'Politische Systeme?', 'Demokratien und Diktaturen konkurrierten', ['Alle neuen Demokratien blieben stabil', 'Die Monarchien herrschten unverändert weiter', 'Alle Staaten wurden sofort Räterepubliken'], 'Autoritäre Lösungen gewannen mancherorts.', 'Autoritäre Lösungen gewannen mancherorts. In Italien übernahm Mussolini 1922 die Regierung, in Polen putschte Piłsudski 1926.', 'Demokratien und ___ konkurrierten.', ['Diktaturen']),
    fact('minderheiten', 'Minderheitenfrage?', 'Neue Grenzen schufen neue Konflikte', ['Alle Volksgruppen erhielten eigene Staaten', 'Die Grenzen folgten genau den Sprachen', 'Der Völkerbund beendete jeden Streit sofort'], 'Schutzregelungen blieben schwach.', 'Schutzregelungen blieben schwach. Millionen Menschen lebten in Ländern, deren Mehrheit eine andere Sprache sprach.', 'Minderheiten und Grenzfragen blieben ___.', ['konfliktträchtig', 'strittig']),
    fact('kultur', 'Gesellschaftliche Umbrüche?', 'Rollenbilder, Medien und Alltag wandelten sich', ['Alltag und Rollen blieben wie vor dem Krieg', 'Das Radio verschwand aus den Haushalten', 'Frauen verloren überall das Wahlrecht'], 'Neue Freizeit- und Medienwelten entstanden.', 'Neue Freizeit- und Medienwelten entstanden. Radio, Kino und Sportveranstaltungen erreichten nun ein Massenpublikum.', 'Alltag und ___ wandelten sich.', ['Geschlechterrollen', 'Medien']),
    fact('unsicherheit', 'Grundgefühl der Epoche?', 'Friedenshoffnung bei großer Unsicherheit', ['Feste Gewissheit eines dauerhaften Friedens', 'Allgemeine Zufriedenheit mit den Grenzen', 'Vollständige Abkehr von aller Politik'], 'Die Ordnung blieb fragil.', 'Die Ordnung blieb fragil. Der Briand-Kellogg-Pakt von 1928 ächtete den Krieg, sah aber keine Zwangsmittel vor.', 'Die Nachkriegsordnung blieb ___.', ['fragil', 'unsicher']),
  ],
  pairs: [
    pair('p1', 'Selbstbestimmung', 'Anspruch auf eigenen Staat', 'Oft unvollständig'),
    pair('p2', 'Zwischenkriegszeit', '1918–1939', 'Fragile Ordnung'),
    pair('p3', 'Minderheiten', 'Gruppen in neuen Staaten', 'Konfliktpotenzial'),
  ],
  trueFalse: [
    tf('t1', 'Nach 1918 entstand eine fragile europäische Neuordnung.', true, 'Neue Staaten und alte Konflikte bestanden nebeneinander.', 'Neue Staaten und alte Konflikte bestanden nebeneinander. Wirtschaftskrisen belasteten. Demokratien waren gefährdet.'),
  ],
}

const k9_lb2_weimar: BioBank = {
  quelle: 'Wikipedia: Weimarer Republik',
  url: 'https://de.wikipedia.org/wiki/Weimarer_Republik',
  conceptPrefix: 'ge:k9:weimar',
  facts: [
    fact('verfassung', 'Weimarer Verfassung?', 'Demokratie mit starkem Reichspräsidenten', ['Monarchie mit starkem deutschen Kaiser', 'Räterepublik ohne gewähltes Parlament', 'Demokratie mit rein zeremoniellem Präsidenten'], 'Grundrechte wurden festgeschrieben.', 'Grundrechte wurden festgeschrieben. Sie trat im August 1919 in Kraft und gab erstmals auch Frauen gleiche Staatsbürgerrechte.', 'Weimar war eine parlamentarische ___.', ['Demokratie']),
    fact('krisen', 'Frühe Krisen?', 'Putschversuche, Inflation und Gewalt', ['Wirtschaftswunder und Vollbeschäftigung', 'Weltwirtschaftskrise und Notverordnungen', 'Lange Ruhe unter breiten Mehrheiten'], '1923 war ein Krisenjahr.', '1923 war ein Krisenjahr. Der Kapp-Putsch scheiterte 1920 an einem Generalstreik, der Hitler-Putsch 1923 in München.', 'Frühe Weimarer Jahre waren von ___ geprägt.', ['Krisen', 'Gewalt']),
    fact('inflation', 'Hyperinflation 1923?', 'Das Geld verlor rasend schnell an Wert', ['Die Preise sanken über mehrere Jahre', 'Die Ersparnisse gewannen stark an Wert', 'Die Banken gaben nur noch Goldmünzen aus'], 'Mittelschichten verloren Vermögen.', 'Mittelschichten verloren Vermögen. Im November 1923 kostete ein US-Dollar rund 4,2 Billionen Mark.', '1923 entwertete sich das ___.', ['Geld']),
    fact('stabil', 'Relative Stabilisierung?', 'Mitte der 1920er Jahre wurde es ruhiger', ['Erst nach 1930 kehrte wieder Ruhe ein', 'Schon 1919 war die Republik gefestigt', 'Von 1921 bis 1923 herrschte Aufschwung'], '„Goldene Zwanziger“ sind Schlagwort.', '„Goldene Zwanziger“ sind Schlagwort. Die neue Rentenmark und amerikanische Kredite halfen dabei.', 'Zeitweise gab es relative ___.', ['Stabilisierung', 'Ruhe']),
    fact('parteien', 'Parteisystem?', 'Viele Parteien, teils an den Extremen', ['Zwei große Parteien im Wechsel', 'Eine Einheitspartei mit Wahlliste', 'Wahlen ohne jede Parteibindung'], 'Koalitionen waren schwierig.', 'Koalitionen waren schwierig. Zwischen 1919 und 1933 amtierten rund zwanzig Kabinette.', 'Das Parteiensystem war ___.', ['zersplittert', 'polarisiert']),
    fact('praesident', 'Rolle des Reichspräsidenten?', 'Große Vollmachten durch Notverordnungen', ['Rein zeremonielle Aufgaben ohne Macht', 'Ernennung durch den Kanzler auf Zeit', 'Vorsitz im Reichstag ohne eigene Rechte'], 'Artikel 48 wurde kritisch genutzt.', 'Artikel 48 wurde kritisch genutzt. Friedrich Ebert und ab 1925 Paul von Hindenburg hatten dieses Amt inne.', 'Der Präsident besaß weite ___.', ['Vollmachten', 'Macht']),
    fact('kultur', 'Kultur der Weimarer Zeit?', 'Vielfalt und Moderne in Kunst und Film', ['Staatlich vorgeschriebene Einheitskunst', 'Stillstand, weil Kinos verboten waren', 'Rückkehr zur höfischen Kunst'], 'Berlin wurde Symbol der Moderne.', 'Berlin wurde Symbol der Moderne. Das Bauhaus, Filme wie „Metropolis“ und Brechts Theater stehen dafür.', 'Weimar kannte kulturelle ___.', ['Vielfalt', 'Moderne']),
    fact('belastung', 'Belastungen der Republik?', 'Kriegsfolgen, Dolchstoßlegende, Gegner', ['Breite Zustimmung aller Lager zur Republik', 'Fehlen jeder Opposition im Reichstag', 'Sorge um die Verwaltung der Besatzungszonen'], 'Akzeptanz blieb brüchig.', 'Akzeptanz blieb brüchig. Politische Morde trafen unter anderem Matthias Erzberger 1921 und Walther Rathenau 1922.', 'Die Republik war von inneren ___ belastet.', ['Gegnern', 'Konflikten']),
  ],
  pairs: [
    pair('p1', 'Weimarer Verfassung', 'Demokratische Ordnung 1919', 'Starker Präsident'),
    pair('p2', 'Hyperinflation', 'Geldentwertung 1923', 'Soziale Erschütterung'),
    pair('p3', 'Präsidialkabinett', 'Regierung gestützt auf Präsident', 'Endphase'),
  ],
  trueFalse: [
    tf('t1', 'Die Weimarer Republik hatte Chancen und schwere Krisen.', true, 'Verfassung und Kultur standen unter Druck.', 'Verfassung und Kultur standen unter Druck. Inflation und Gewalt belasteten. Die Akzeptanz blieb brüchig.'),
  ],
}

const k9_lb2_aufstieg_ns: BioBank = {
  quelle: 'Wikipedia: Machtergreifung',
  url: 'https://de.wikipedia.org/wiki/Machtergreifung',
  conceptPrefix: 'ge:k9:aufstieg-ns',
  facts: [
    fact('krise', 'Weltwirtschaftskrise Wirkung?', 'Massenarbeitslosigkeit und Radikalisierung', ['Steigende Löhne und Vertrauen in die Republik', 'Starke Inflation bei Vollbeschäftigung', 'Kaum Folgen für die Wahlergebnisse'], 'NSDAP gewann Stimmen.', 'NSDAP gewann Stimmen. 1932 waren rund sechs Millionen Menschen ohne Arbeit gemeldet.', 'Die Krise steigerte ___.', ['Radikalisierung', 'Arbeitslosigkeit']),
    fact('propaganda', 'NS-Propaganda?', 'Feindbilder, Massenrituale, neue Medien', ['Sachliche Debatten über Gegenargumente', 'Verzicht auf Plakate, Radio und Film', 'Werbung allein im kleinen privaten Kreis'], 'Jugend und Straßenkampf wurden mobilisiert.', 'Jugend und Straßenkampf wurden mobilisiert. Joseph Goebbels organisierte Wahlkämpfe mit Flugzeugreisen, Plakaten und Schallplatten.', 'Propaganda nutzte Feindbilder und ___.', ['Massenrituale', 'Medien']),
    fact('elite', 'Rolle alter Eliten?', 'Teile unterschätzten Hitler und banden ihn ein', ['Alle Eliten wehrten ihn bis zuletzt ab', 'Die Eliten hatten zu Hitler keinerlei Kontakt', 'Die Eliten wählten Hitler zum Reichspräsidenten'], 'Ernennung zum Reichskanzler 1933.', 'Ernennung zum Reichskanzler 1933. Franz von Papen und Kreise um Hindenburg glaubten, die neue Regierung lenken zu können.', 'Teile der Eliten hofften auf ___.', ['Einbindung', 'Zähmung']),
    fact('macht', 'Machtübertragung 1933?', 'Als Kanzler baute Hitler rasch die Diktatur aus', ['Als Präsident übernahm Hitler die Regierung', 'Nach einem Putsch regierte Hitler ohne Amt', 'Nach klarer absoluter Mehrheit regierte er allein'], 'Ermächtigungsgesetz folgte.', 'Ermächtigungsgesetz folgte. Nach dem Reichstagsbrand setzte eine Notverordnung wichtige Grundrechte außer Kraft.', '1933 wurde Hitler ___.', ['Reichskanzler']),
    fact('ermaechigung', 'Ermächtigungsgesetz?', 'Gesetze konnten ohne den Reichstag entstehen', ['Gesetze brauchten nun zwei Lesungen mehr', 'Der Präsident verlor sein Amt an den Kanzler', 'Die Länder durften Reichsgesetze aufheben'], 'Gewaltenteilung wurde ausgehebelt.', 'Gewaltenteilung wurde ausgehebelt. Die SPD-Abgeordneten stimmten am 23. März 1933 als einzige Fraktion dagegen.', 'Das Ermächtigungsgesetz schwächte den ___.', ['Reichstag', 'Parlamentarismus']),
    fact('gleichschaltung', 'Gleichschaltung?', 'Anpassung von Staat und Gesellschaft ans Regime', ['Gleiche Rechte für alle Gruppen der Gesellschaft', 'Stärkung der Länder und ihrer Parlamente', 'Angleichung der Renten an die Löhne'], 'Länder und Verbände verloren Autonomie.', 'Länder und Verbände verloren Autonomie. Die Gewerkschaften wurden im Mai 1933 zerschlagen, bis Juli waren alle anderen Parteien aufgelöst oder verboten.', 'Gleichschaltung passte Gesellschaft an die ___ an.', ['NS-Herrschaft', 'Diktatur']),
    fact('gewalt', 'Gewalt und Terror früh?', 'SA-Terror und Ausschaltung von Gegnern', ['Verzicht auf Gewalt bis zum Kriegsbeginn', 'Offene Debatten mit allen Gegnern', 'Verfolgung allein durch ordentliche Gerichte'], 'Erste Lager entstanden 1933.', 'Erste Lager entstanden 1933. Im März 1933 wurde in Dachau bei München ein Lager eröffnet, das dauerhaft bestand.', 'Gegner wurden durch ___ ausgeschaltet.', ['Terror', 'Gewalt']),
    fact('ursachen', 'Ursachenbündel?', 'Krise, Propaganda, Eliten und Mobilisierung', ['Allein der Ausgang einer einzigen Wahl', 'Allein der Druck aus dem Ausland', 'Ein Befehl des früheren Kaisers'], 'Erklärungen brauchen mehrere Perspektiven.', 'Erklärungen brauchen mehrere Perspektiven. Die NSDAP erhielt im November 1932 etwa ein Drittel der Stimmen und damit keine Mehrheit.', 'Der Aufstieg hatte mehrere ___.', ['Ursachen', 'Faktoren']),
  ],
  pairs: [
    pair('p1', 'Weltwirtschaftskrise', 'Ab 1929', 'Massenarbeitslosigkeit'),
    pair('p2', 'Ermächtigungsgesetz', '1933', 'Ende parlamentarischer Kontrolle'),
    pair('p3', 'Gleichschaltung', 'Anpassung an NS', 'Zerstörung von Pluralität'),
  ],
  trueFalse: [
    tf('t1', 'Der NS-Aufstieg nutzte Krise, Propaganda und Elitenversagen.', true, '1933 folgte rasch der Ausbau der Diktatur.', '1933 folgte rasch der Ausbau der Diktatur. Ermächtigung und Terror waren zentral. Verantwortung ist geteilt zu analysieren.'),
  ],
}

const k9_lb3_terror: BioBank = {
  quelle: 'Wikipedia: NS-Staat',
  url: 'https://de.wikipedia.org/wiki/NS-Staat',
  conceptPrefix: 'ge:k9:terror',
  facts: [
    fact('terror', 'Instrumente des Terrors?', 'Gestapo, Lager, Denunziation und Gewalt', ['Freie Presse, Wahlen und Parteien', 'Unabhängige Gerichte und Anwälte', 'Volksabstimmungen und offene Debatten'], 'Angst sollte Widerstand brechen.', 'Angst sollte Widerstand brechen. Schon Gerüchte über Verhaftungen und die sogenannte „Schutzhaft“ schüchterten viele ein.', 'Terror nutzte Gestapo und ___.', ['Lager', 'Denunziation']),
    fact('gestapo', 'Was war die Gestapo?', 'Die politische Geheimpolizei des Regimes', ['Ein unabhängiges Gericht für Beamte', 'Die Parteiarmee in braunen Uniformen', 'Der Geheimdienst der Wehrmacht'], 'Sie verfolgte Gegner systematisch.', 'Sie verfolgte Gegner systematisch. Seit 1936 stand sie unter der Gesamtleitung Heinrich Himmlers als Chef der deutschen Polizei.', 'Die Gestapo war politische ___.', ['Geheimpolizei', 'Polizei']),
    fact('lager', 'Konzentrationslager früh?', 'Haft und Terror gegen Gegner und Verfolgte', ['Unterbringung gefangener Soldaten im Krieg', 'Ausbildungslager für Rekruten der Wehrmacht', 'Gefängnisse für gerichtlich verurteilte Diebe'], 'System wurde ausgeweitet.', 'System wurde ausgeweitet. In Sachsen bestanden 1933 frühe Haftorte etwa in Sachsenburg bei Frankenberg.', 'Lager dienten Haft und ___.', ['Terror', 'Verfolgung']),
    fact('recht', 'Recht im NS?', 'Es wurde gebeugt und diente dem Unrecht', ['Es wurde vom Völkerbund in Genf gesetzt', 'Es wurde durch Volksabstimmungen gestärkt', 'Es blieb allein Sache freier Richter'], 'Willkür trat an Stelle von Schutz.', 'Willkür trat an Stelle von Schutz. Der 1934 errichtete Volksgerichtshof verhängte später Tausende Todesurteile.', 'Recht wurde ideologisch ___.', ['gebeugt', 'missbraucht']),
    fact('verfolgung', 'Verfolgte Gruppen?', 'Juden, politische Gegner, Sinti, Roma u. a.', ['Allein Menschen mit anderer Staatsangehörigkeit', 'Vor allem Offiziere und höhere Beamte', 'Ausschließlich Anhänger früherer Monarchen'], 'Ausgrenzung eskalierte schrittweise.', 'Ausgrenzung eskalierte schrittweise. Menschen mit Behinderungen wurden zwangssterilisiert und im Rahmen der „Euthanasie“ ermordet.', 'Viele Gruppen wurden systematisch ___.', ['verfolgt', 'ausgegrenzt']),
    fact('alltag', 'Alltag unter Diktatur?', 'Anpassung, Mitmachen, Angst, kleine Nischen', ['Offener Streit und freie Meinungsäußerung', 'Vollständiger Widerstand der Bevölkerung', 'Ein Leben ohne jede Berührung mit Politik'], 'Zustimmung und Opportunismus mischten sich.', 'Zustimmung und Opportunismus mischten sich. Organisationen wie Hitlerjugend und Deutsche Arbeitsfront erfassten große Teile der Bevölkerung.', 'Alltag war von Angst und ___ geprägt.', ['Anpassung', 'Propaganda']),
    fact('propaganda', 'Propaganda und Terror?', 'Beide sicherten gemeinsam die Herrschaft', ['Propaganda endete, als der Terror begann', 'Der Terror machte Propaganda überflüssig', 'Beide richteten sich allein nach außen'], 'Öffentlichkeit wurde gesteuert.', 'Öffentlichkeit wurde gesteuert. Der „Volksempfänger“ brachte Reden der Führung in viele Wohnzimmer.', 'Herrschaft ruhte auf Propaganda und ___.', ['Terror']),
    fact('sachsen', 'Regionalbezug?', 'Sachsen war ein NS-Gau mit Verfolgung vor Ort', ['Sachsen behielt eine freie Landesregierung', 'Sachsen gehörte nicht zum Deutschen Reich', 'Sachsen blieb von Verfolgungen ausgenommen'], 'Lokale Quellen zeigen Alltag der Diktatur.', 'Lokale Quellen zeigen Alltag der Diktatur. Die Gedenkstätte Pirna-Sonnenstein erinnert an die dort 1940/41 ermordeten Kranken.', 'Auch in Sachsen gab es NS-___ und Verfolgung.', ['Herrschaft', 'Strukturen']),
  ],
  pairs: [
    pair('p1', 'Gestapo', 'Politische Geheimpolizei', 'Verfolgt Gegner'),
    pair('p2', 'Konzentrationslager', 'Haft und Terror', 'System der Gewalt'),
    pair('p3', 'Gleichschaltung', 'Erfassung der Gesellschaft', 'Pluralität zerstört'),
  ],
  trueFalse: [
    tf('t1', 'Die NS-Diktatur sicherte Herrschaft durch Terror und Gleichschaltung.', true, 'Gestapo und Lager waren zentrale Instrumente.', 'Gestapo und Lager waren zentrale Instrumente. Recht wurde gebeugt. Alltag war von Angst geprägt.'),
  ],
}

const k9_lb3_holocaust: BioBank = {
  quelle: 'Wikipedia: Holocaust',
  url: 'https://de.wikipedia.org/wiki/Holocaust',
  conceptPrefix: 'ge:k9:holocaust',
  facts: [
    fact('begriff', 'Was meint Holocaust/Shoah?', 'Den Völkermord an den europäischen Juden', ['Den Krieg gegen die Sowjetunion ab 1941', 'Die Gewalt der Pogromnacht von 1938', 'Die Prozesse gegen NS-Täter in Nürnberg'], 'Millionen Menschen wurden ermordet.', 'Millionen Menschen wurden ermordet. Das hebräische Wort „Shoah“ bedeutet große Katastrophe.', 'Holocaust meint den ___ an den Juden.', ['Völkermord', 'Mord']),
    fact('stufen', 'Eskalationsstufen?', 'Ausgrenzung, Entrechtung, Deportation, Mord', ['Mord, Deportation, Entrechtung, Ausgrenzung', 'Deportation, Ausgrenzung, Mord, Entrechtung', 'Entrechtung, Mord, Ausgrenzung, Deportation'], 'Nürnberger Gesetze sind frühe Zäsur.', 'Nürnberger Gesetze sind frühe Zäsur. Beim Novemberpogrom 1938 brannten Synagogen, und viele jüdische Männer wurden inhaftiert.', 'Auf Ausgrenzung folgten Deportation und ___.', ['Vernichtung']),
    fact('wannsee', 'Wannsee-Konferenz?', 'Organisation des bereits begonnenen Massenmords', ['Verkündung der Nürnberger Rassegesetze', 'Absprache mit Stalin über die Teilung Polens', 'Planung der Pogrome vom November 1938'], 'Bürokratie organisierte Völkermord.', 'Bürokratie organisierte Völkermord. Sie fand im Januar 1942 in Berlin unter Leitung von Reinhard Heydrich statt.', 'Wannsee steht für bürokratische ___ des Mords.', ['Koordination', 'Organisation']),
    fact('lager', 'Vernichtungslager?', 'Orte der industriellen Ermordung von Menschen', ['Lager für gefangene gegnerische Soldaten', 'Frühe Haftlager für politische Gegner seit 1933', 'Gefängnisse für verurteilte Straftäter'], 'Auschwitz ist zentrales Symbol.', 'Auschwitz ist zentrales Symbol. Sie lagen im besetzten Polen, etwa in Treblinka, Sobibor und Belzec.', 'Vernichtungslager dienten der Massen___.', ['vernichtung', 'ermordung']),
    fact('taeter', 'Täterschaft?', 'Führung, Behörden und viele Helfer', ['Die Abgeordneten der Nationalversammlung von 1919', 'Die Siegermächte des Ersten Weltkriegs', 'Der Völkerbund und seine Kommissionen'], 'Mitläufertum und Gehorsam sind Themen.', 'Mitläufertum und Gehorsam sind Themen. Auch Polizeibataillone, Teile der Wehrmacht und Bahnverwaltungen waren beteiligt.', 'Am Holocaust waren viele ___ beteiligt.', ['Täter', 'Beteiligte']),
    fact('opfer', 'Opfergruppen?', 'Vor allem Juden, dazu weitere Gruppen', ['Allein Angehörige der christlichen Kirchen', 'Allein politische Gegner aus Deutschland', 'Allein Menschen, die Widerstand leisteten'], 'Roma und andere zählten dazu.', 'Roma und andere zählten dazu. Auch sowjetische Kriegsgefangene und polnische Zivilisten starben in sehr großer Zahl.', 'Neben Juden wurden weitere Gruppen ___.', ['verfolgt', 'ermordet']),
    fact('erinnerung', 'Erinnerungskultur?', 'Gedenken, Bildung, Einsatz gegen Antisemitismus', ['Schlussstrich, Schweigen und Abriss der Gedenkorte', 'Gedenken allein durch Angehörige im Privaten', 'Erinnern nur an die eigenen gefallenen Soldaten'], 'Zeugnisse der Überlebenden sind zentral.', 'Zeugnisse der Überlebenden sind zentral. Seit 1996 ist der 27. Januar in Deutschland Gedenktag für die Opfer des Nationalsozialismus.', 'Erinnerung dient Bildung und ___.', ['Verantwortung', 'Gedenken']),
    fact('leugnung', 'Warum Leugnung verboten/gefährlich?', 'Weil sie Täter entlastet und Opfer verletzt', ['Weil sie allein den Gedenkstätten Geld kostet', 'Weil sie vor allem Urheberrechte verletzt', 'Weil sie nur ausländische Gerichte beschäftigt'], 'Fakten sind historisch gesichert.', 'Fakten sind historisch gesichert. Zahlreiche Täterdokumente, Überreste der Lager und Aussagen vor Gericht belegen das Geschehen.', 'Leugnung verletzt Opfer und verfälscht ___.', ['Geschichte', 'Fakten']),
  ],
  pairs: [
    pair('p1', 'Shoah', 'Hebräischer Begriff für Katastrophe', 'Völkermord'),
    pair('p2', 'Auschwitz', 'Vernichtungslager', 'Symbol der Shoah'),
    pair('p3', 'Nürnberger Gesetze', 'Entrechtung 1935', 'Stufe der Ausgrenzung'),
  ],
  trueFalse: [
    tf('t1', 'Der Holocaust war der systematische Völkermord an den europäischen Juden.', true, 'Ausgrenzung eskalierte bis zur Vernichtung.', 'Ausgrenzung eskalierte bis zur Vernichtung. Bürokratie und Täterschaft sind zu benennen. Erinnerung bleibt Aufgabe.'),
  ],
}

const k9_lb3_widerstand: BioBank = {
  quelle: 'Wikipedia: Widerstand gegen den Nationalsozialismus',
  url: 'https://de.wikipedia.org/wiki/Widerstand_gegen_den_Nationalsozialismus',
  conceptPrefix: 'ge:k9:widerstand',
  facts: [
    fact('formen', 'Formen des Widerstands?', 'Von Verweigerung bis zum Attentatsversuch', ['Allein Streiks der freien Gewerkschaften', 'Allein Reden der Opposition im Reichstag', 'Allein Klagen vor unabhängigen Gerichten'], 'Risiko war extrem hoch.', 'Risiko war extrem hoch. Georg Elser versuchte bereits 1939 allein, Hitler in München zu töten.', 'Widerstand reichte von Alltag bis zu ___.', ['Attentaten', 'Organisation']),
    fact('weiss', 'Weiße Rose?', 'Studierende protestierten mit Flugblättern', ['Offiziere planten ein Attentat auf Hitler', 'Arbeiter organisierten einen Generalstreik', 'Diplomaten berieten im Exil eine Verfassung'], 'Geschwister Scholl sind bekannt.', 'Geschwister Scholl sind bekannt. Hans und Sophie Scholl wurden im Februar 1943 nach ihrer Verhaftung hingerichtet.', 'Die Weiße Rose nutzte ___.', ['Flugblätter']),
    fact('20juli', '20. Juli 1944?', 'Attentat und Umsturzversuch um Stauffenberg', ['Flugblattaktion der Geschwister Scholl in München', 'Anschlag Georg Elsers im Münchner Bierkeller', 'Kapitulation der Wehrmacht vor den Alliierten'], 'Das Attentat scheiterte.', 'Das Attentat scheiterte. Claus Schenk Graf von Stauffenberg platzierte die Bombe im Hauptquartier „Wolfschanze“.', 'Am 20. Juli 1944 scheiterte ein ___.', ['Attentat', 'Umsturzversuch']),
    fact('motive', 'Welche Motive spielten eine Rolle?', 'Ethische, religiöse und politische Gründe', ['Allein die Sorge um den eigenen Besitz', 'Allein der Wunsch nach einem höheren Amt', 'Allein der Befehl ausländischer Regierungen'], 'Menschen handelten unter Lebensgefahr.', 'Menschen handelten unter Lebensgefahr. Pfarrer wie Dietrich Bonhoeffer beriefen sich auf ihr Gewissen.', 'Motive waren ethisch, religiös oder ___.', ['politisch', 'militärisch']),
    fact('grenzen', 'Grenzen des Widerstands?', 'Überwachung und Terror erschwerten ihn', ['Gesetze schützten die Widerstehenden', 'Das Regime duldete offene Opposition', 'Mehrere Parteien blieben legal bestehen'], 'Die Mehrheit passte sich an.', 'Die Mehrheit passte sich an. Ein breiter Rückhalt in der Bevölkerung fehlte, und Verrat drohte ständig.', 'Terror erschwerte ___.', ['Organisation', 'Widerstand']),
    fact('zivilcourage', 'Zivilcourage?', 'Unrecht nicht mitmachen und anderen helfen', ['Anordnungen rasch und genau befolgen', 'Unrecht beobachten und sich heraushalten', 'Verdächtige den Behörden sofort melden'], 'Kleine Handlungen konnten Leben retten.', 'Kleine Handlungen konnten Leben retten. Manche versteckten Verfolgte oder halfen mit Lebensmitteln und Papieren.', 'Zivilcourage meint Mut gegen ___.', ['Unrecht']),
    fact('erinnerung', 'Erinnerung an Widerstand?', 'Würdigen ohne Mythos vom breiten Widerstand', ['Darstellen, dass fast alle Widerstand leisteten', 'Bestreiten, dass es je Widerstand gegeben hat', 'Gedenken allein an die Offiziere von 1944'], 'Differenzierung ist nötig.', 'Differenzierung ist nötig. In der Bundesrepublik galten die Verschwörer vom Juli lange vielen noch als Verräter.', 'Erinnerung braucht ___ statt Mythos.', ['Differenzierung', 'Genauigkeit']),
    fact('lehren', 'Welche Lehren lassen sich ziehen?', 'Menschenrechte brauchen aktive Verteidigung', ['Rechte bleiben auch ohne Einsatz bestehen', 'Demokratie schützt sich stets von selbst', 'Allein der Staat ist dafür verantwortlich'], 'Historische Muster helfen, Gegenwart besser zu urteilen.', 'Historische Muster helfen, Gegenwart besser zu urteilen. Artikel 20 des Grundgesetzes kennt heute ausdrücklich ein Widerstandsrecht.', 'Demokratie braucht aktive ___.', ['Verteidigung', 'Bürger']),
  ],
  pairs: [
    pair('p1', 'Weiße Rose', 'Studierendenwiderstand', 'Flugblätter'),
    pair('p2', '20. Juli', 'Attentat 1944', 'Umsturzversuch'),
    pair('p3', 'Zivilcourage', 'Mut gegen Unrecht', 'Alltagshandeln'),
  ],
  trueFalse: [
    tf('t1', 'Widerstand gegen den NS war vielfältig und lebensgefährlich.', true, 'Er blieb Minderheit, aber moralisch bedeutsam.', 'Er blieb Minderheit, aber moralisch bedeutsam. Formen reichten vom Alltag bis zum Attentat. Erinnerung braucht Differenzierung.'),
  ],
}

const k9_lb4_ausgleich: BioBank = {
  quelle: 'Wikipedia: Locarno-Verträge',
  url: 'https://de.wikipedia.org/wiki/Locarno-Vertr%C3%A4ge',
  conceptPrefix: 'ge:k9:ausgleich',
  facts: [
    fact('rapallo', 'Rapallo 1922?', 'Annäherung an Sowjetrussland', ['Garantie der Grenze zu Frankreich', 'Aufnahme in den Völkerbund', 'Neuregelung der Reparationen'], 'Beide Staaten waren isoliert.', 'Beide Staaten waren isoliert. Beide Seiten verzichteten dabei gegenseitig auf den Ersatz von Kriegsschäden.', 'Rapallo war eine ___ zwischen DE und Sowjetrussland.', ['Annäherung']),
    fact('locarno', 'Locarno 1925?', 'Garantie der Westgrenzen und Entspannung', ['Garantie der Ostgrenzen und Aufrüstung', 'Ende aller Zahlungen an die Sieger', 'Bündnis mit Sowjetrussland gegen Westen'], 'Stresemann steht dafür.', 'Stresemann steht dafür. Briand und Stresemann erhielten 1926 gemeinsam den Friedensnobelpreis.', 'Locarno brachte ___ im Westen.', ['Garantien', 'Entspannung']),
    fact('voelkerbund', 'Beitritt DE zum Völkerbund?', 'Ein Schritt zur internationalen Einbindung', ['Ein Schritt zurück in die Isolation', 'Die Rückgabe aller Kolonien an Berlin', 'Das Ende des Vertrags von Versailles'], 'Außenpolitik suchte Anerkennung.', 'Außenpolitik suchte Anerkennung. Die Aufnahme erfolgte im September 1926 mit einem ständigen Sitz im Rat.', 'Der Beitritt diente internationaler ___.', ['Einbindung', 'Anerkennung']),
    fact('revision', 'Revision der Nachkriegsordnung?', 'Viele Deutsche wollten den Vertrag ändern', ['Die meisten hielten den Vertrag für gerecht', 'Allein Frankreich wollte die Grenzen ändern', 'Die Frage spielte in Wahlen keine Rolle'], 'Methoden unterschieden sich.', 'Methoden unterschieden sich. Stresemann setzte dabei auf Gespräche, die radikale Rechte auf offene Konfrontation.', 'Viele erstrebten ___ von Versailles.', ['Revision']),
    fact('ausgleich', 'Ausgleichspolitik?', 'Verhandeln und Verträge statt Konfrontation', ['Drohen und Aufrüsten statt Verhandlungen', 'Rückzug aus allen Verträgen und Bündnissen', 'Grenzen mit Gewalt rasch verändern'], 'Wirtschaftliche Verflechtung half zeitweise.', 'Wirtschaftliche Verflechtung half zeitweise. Der Young-Plan von 1929 und die vorzeitige Rheinlandräumung 1930 gehören in diesen Zusammenhang.', 'Ausgleich setzte auf Verhandlungen und ___.', ['Verträge']),
    fact('grenzen', 'Ostgrenzen?', 'Sie waren weniger abgesichert als die im Westen', ['Sie wurden in Locarno mitgarantiert wie im Westen', 'Sie waren zwischen allen Staaten unumstritten', 'Sie wurden vom Völkerbund 1926 neu gezogen'], 'Polenpolitik blieb konfliktträchtig.', 'Polenpolitik blieb konfliktträchtig. Ein dem Westabkommen entsprechender Vertrag mit Warschau über die Grenze kam nicht zustande.', 'Ostgrenzen waren weniger ___.', ['abgesichert', 'garantiert']),
    fact('erfolg', 'Grenzen des Erfolgs?', 'Die Entspannung blieb brüchig und umstritten', ['Der Frieden war damit dauerhaft gesichert', 'Alle Parteien trugen diesen Kurs gemeinsam', 'Alle Vertragsfragen waren damit gelöst'], 'Nationalisten lehnten ab.', 'Nationalisten lehnten ab. Mit dem Tod des Außenministers 1929 und der Wirtschaftskrise verlor dieser Kurs an Rückhalt.', 'Entspannung blieb ___.', ['fragil', 'umstritten']),
    fact('kontrast', 'Kontrast zur NS-Zeit?', 'Aggressive Expansion ersetzte den Ausgleich', ['Das Regime führte den Kurs unverändert fort', 'Das Regime verzichtete ganz auf Außenpolitik', 'Das Regime band sich enger an den Völkerbund'], 'Bruch der Ordnung folgte.', 'Bruch der Ordnung folgte. Bereits im Oktober 1933 verließ Deutschland die Abrüstungskonferenz und die Genfer Organisation.', 'NS ersetzte Ausgleich durch ___.', ['Expansion', 'Aggression']),
  ],
  pairs: [
    pair('p1', 'Locarno', 'Verträge 1925', 'Westgarantie'),
    pair('p2', 'Stresemann', 'Außenpolitiker der Verständigung', 'Völkerbund'),
    pair('p3', 'Revision', 'Änderung von Versailles', 'Politisches Ziel'),
  ],
  trueFalse: [
    tf('t1', 'In den 1920ern gab es Phasen außenpolitischen Ausgleichs.', true, 'Locarno und Völkerbund sind Stichworte.', 'Locarno und Völkerbund sind Stichworte. Revision blieb Ziel vieler. Die Entspannung war fragil.'),
  ],
}

const k9_lb4_aggression: BioBank = {
  quelle: 'Wikipedia: Appeasement-Politik',
  url: 'https://de.wikipedia.org/wiki/Appeasement-Politik',
  conceptPrefix: 'ge:k9:aggression',
  facts: [
    fact('expansion', 'NS-Expansion?', 'Schrittweiser Bruch der Nachkriegsordnung', ['Strenges Einhalten aller alten Verträge', 'Verzicht auf Gebiete zugunsten des Friedens', 'Abrüstung nach den Regeln des Völkerbunds'], 'Rheinland, Österreich, Sudetenland sind Stationen.', 'Rheinland, Österreich, Sudetenland sind Stationen. 1935 wurde die Wehrpflicht wieder eingeführt, im März 1939 die restliche Tschechoslowakei besetzt.', 'NS betrieb schrittweise ___.', ['Expansion']),
    fact('appeasement', 'Appeasement?', 'Nachgeben in der Hoffnung auf Frieden', ['Frühes militärisches Eingreifen', 'Bündnis aller Mächte gegen Hitler 1933', 'Völliger Abbruch der Beziehungen zu Berlin'], 'München 1938 ist Symbol.', 'München 1938 ist Symbol. Der britische Premierminister Neville Chamberlain ist eng mit diesem Kurs verbunden.', 'Appeasement meint ___ in Hoffnung auf Frieden.', ['Nachgeben']),
    fact('muenchen', 'Münchner Abkommen?', 'Abtretung des Sudetenlands ohne Beteiligung Prags', ['Schutz der Tschechoslowakei durch ein Heeresbündnis', 'Teilung Polens zwischen Deutschland und der UdSSR', 'Anschluss Österreichs nach dem Einmarsch der Truppen'], 'Kurze Atempause, kein dauernder Frieden.', 'Kurze Atempause, kein dauernder Frieden. Unterzeichner waren Deutschland, Italien, Großbritannien und Frankreich.', '1938 wurde das ___ abgetreten.', ['Sudetenland']),
    fact('bruch', 'Bruch der Ordnung?', 'Man brach Verträge und Versprechen', ['Verträge wurden streng eingehalten', 'Streit wurde vor Gerichten beigelegt', 'Grenzen wurden durch Abstimmungen gesichert'], 'Völkerrecht wurde missachtet.', 'Völkerrecht wurde missachtet. Die Kriegspläne wurden hinter öffentlichen Friedensbeteuerungen verborgen.', 'Die NS-Politik ___ Verträge.', ['brach', 'verletzte']),
    fact('krieg', 'Kriegsbeginn 1939?', 'Der deutsche Überfall auf Polen', ['Der deutsche Angriff auf die UdSSR', 'Der Einmarsch ins Rheinland', 'Der Anschluss Österreichs'], 'Bündnisse zogen weitere Staaten hinein.', 'Bündnisse zogen weitere Staaten hinein. Am 1. September begann der Angriff, zwei Tage später erklärten London und Paris den Krieg.', 'Der Überfall auf ___ löste den Krieg aus.', ['Polen']),
    fact('ideologie', 'Ideologische Triebkräfte?', 'Rassismus, „Lebensraum“ und Gewaltbereitschaft', ['Freihandel, Völkerrecht und Verständigung', 'Gottesgnadentum, Erbfolge und Lehnstreue', 'Klassenkampf, Räte und Weltrevolution'], 'Expansion war Programm, nicht Zufall.', 'Expansion war Programm, nicht Zufall. Hitler hatte solche Ziele bereits in „Mein Kampf“ niedergeschrieben.', 'Expansion folgte rassistischer ___.', ['Ideologie', 'Programmatik']),
    fact('urteil', 'Bewertung Appeasement?', 'Sie vermied Krieg kurz und ermutigte den Angreifer', ['Sie sicherte den Frieden in Europa auf Dauer', 'Sie hielt Hitler von weiteren Forderungen ab', 'Sie führte 1938 unmittelbar zum Kriegsausbruch'], 'Historiker urteilen differenziert.', 'Historiker urteilen differenziert. Zu bedenken ist auch die Erinnerung an die Verluste von 1914 bis 1918, die viele Zeitgenossen prägte.', 'Appeasement wirkte langfristig als ___ der Aggression.', ['Ermutigung']),
    fact('lehren', 'Lehren für Frieden?', 'Aggression braucht früh klare Grenzen', ['Forderungen sollte man stets erfüllen', 'Jeder Streit verlangt sofortigen Krieg', 'Gespräche zwischen Staaten sind nutzlos'], 'Institutionen und Abschreckung gehören zusammen.', 'Institutionen und Abschreckung gehören zusammen. Die Charta der Vereinten Nationen von 1945 verbietet deshalb die Androhung und Anwendung von Gewalt.', 'Gegen Aggression braucht es klare ___.', ['Grenzen', 'Haltung']),
  ],
  pairs: [
    pair('p1', 'Appeasement', 'Nachgeben der Westmächte', 'München 1938'),
    pair('p2', 'Sudetenland', '1938 abgetreten', 'Schwächung der ČSR'),
    pair('p3', '1. September 1939', 'Überfall auf Polen', 'Kriegsbeginn'),
  ],
  trueFalse: [
    tf('t1', 'NS-Expansion brach die Nachkriegsordnung und führte in den Krieg.', true, 'Appeasement stoppte die Aggression nicht dauerhaft.', 'Appeasement stoppte die Aggression nicht dauerhaft. 1939 begann der Weltkrieg. Ideologie trieb Expansion.'),
  ],
}

const k10_lb1_allianz_bruch: BioBank = {
  quelle: 'Wikipedia: Konferenz von Jalta',
  url: 'https://de.wikipedia.org/wiki/Konferenz_von_Jalta',
  conceptPrefix: 'ge:k10:allianz-bruch',
  facts: [
    fact('allianz', 'Kriegsallianz USA–UdSSR?', 'Gemeinsam gegen die Achsenmächte trotz Gegensätzen', ['Ein dauerhaftes Bündnis gleich gesinnter Demokratien', 'Ein Bündnis mit Deutschland gegen Großbritannien', 'Ein reines Handelsabkommen ohne gemeinsamen Krieg'], 'Notbündnis gegen Hitler-Deutschland.', 'Notbündnis gegen Hitler-Deutschland. Die USA lieferten im Rahmen des Lend-Lease-Programms große Mengen an Material.', 'Die Allianz richtete sich gegen die ___.', ['Achsenmächte']),
    fact('jalta', 'Jalta 1945?', 'Beratung der Sieger über die Nachkriegsordnung', ['Kapitulation der Wehrmacht vor den Alliierten', 'Gründung der beiden deutschen Staaten', 'Unterzeichnung des Zwei-plus-Vier-Vertrags'], 'Interessengegensätze wurden sichtbar.', 'Interessengegensätze wurden sichtbar. Im Februar trafen sich Roosevelt, Churchill und Stalin auf der Krim.', 'In Jalta berieten die ___ über die Nachkriegsordnung.', ['Sieger']),
    fact('potsdam', 'Potsdam 1945?', 'Beschlüsse über Deutschland unter Besatzung', ['Beschluss zur sofortigen Einheit Deutschlands', 'Gründung der NATO durch die Siegermächte', 'Einführung der D-Mark in allen Zonen'], 'Vier Zonen entstanden.', 'Vier Zonen entstanden. Im Schloss Cecilienhof wurde im Sommer 1945 über Entmilitarisierung und Entnazifizierung verhandelt.', 'Potsdam regelte u. a. die ___ Deutschlands.', ['Besatzung', 'Behandlung']),
    fact('bruch', 'Bruch der Sieger?', 'Misstrauen und Systemkonflikt beendeten sie', ['Ein Streit um Kolonien führte 1945 zum Krieg', 'Der Rückzug der USA aus Europa beendete sie', 'Die Gründung der UNO machte sie überflüssig'], 'Kalter Krieg begann.', 'Aus den Verbündeten wurden binnen weniger Jahre Gegner. Churchill sprach 1946 in Fulton von einem „Eisernen Vorhang“.', 'Misstrauen führte zum ___ der Allianz.', ['Bruch']),
    fact('ideologie', 'Systemgegensatz?', 'Demokratie mit Markt gegen kommunistische Diktatur', ['Monarchie mit Ständen gegen bürgerliche Republik', 'Zwei Demokratien mit verschiedenen Wahlsystemen', 'Christliche gegen muslimisch geprägte Staaten'], 'Propaganda verstärkte Feindbilder.', 'Propaganda verstärkte Feindbilder. Beide Seiten hielten ihre Ordnung für die überlegene und zukunftsfähige.', 'Es standen unterschiedliche ___ gegeneinander.', ['Systeme', 'Ideologien']),
    fact('atom', 'Atombombe Wirkung?', 'Neues Machtgefälle und Abschreckung', ['Rascher Verzicht aller Staaten auf Waffen', 'Sofortiger Gleichstand beider Mächte 1945', 'Kein Einfluss auf die Politik der Siegermächte'], 'Rüstungswettlauf folgte.', 'Rüstungswettlauf folgte. Die Sowjetunion zündete 1949 ihren ersten eigenen Sprengsatz.', 'Die Atombombe prägte ___.', ['Abschreckung', 'Macht']),
    fact('osteuropa', 'Osteuropa?', 'Die sowjetische Einflusssphäre festigte sich', ['Überall entstanden bald freie Demokratien', 'Die USA übernahmen dort die Besatzung', 'Die Staaten traten geschlossen der NATO bei'], 'Teilung Europas zeichnete sich ab.', 'Teilung Europas zeichnete sich ab. In der Tschechoslowakei übernahmen die Kommunisten im Februar 1948 die Macht.', 'In Osteuropa festigte sich sowjetische ___.', ['Einfluss', 'Kontrolle']),
    fact('deutschland', 'Deutschlandfrage?', 'Besatzung mit verschiedenen Zielen der Sieger', ['Ein Friedensvertrag, der schon 1945 die Einheit regelte', 'Selbstverwaltung ohne jede fremde Besatzung', 'Rückkehr zu den Grenzen und Gesetzen von 1937'], 'Teilung wurde wahrscheinlich.', 'Teilung wurde wahrscheinlich. Streit entstand vor allem über Reparationen und die wirtschaftliche Einheit.', 'Die Sieger verfolgten unterschiedliche ___ in DE.', ['Ziele', 'Interessen']),
  ],
  pairs: [
    pair('p1', 'Jalta', 'Konferenz 1945', 'Nachkriegsordnung'),
    pair('p2', 'Potsdam', 'Besatzungsregelungen', 'Deutschland'),
    pair('p3', 'Kalter Krieg', 'Konflikt ohne direkten Weltkrieg der Blöcke', 'Nach 1945'),
  ],
  trueFalse: [
    tf('t1', 'Die Kriegsallianz zerbrach rasch im Systemkonflikt.', true, 'Jalta und Potsdam zeigten schon Gegensätze.', 'Jalta und Potsdam zeigten schon Gegensätze. Einflusszonen entstanden. Der Kalte Krieg begann.'),
  ],
}

const k10_lb1_kaltkrieg_phasen: BioBank = {
  quelle: 'Wikipedia: Kalter Krieg',
  url: 'https://de.wikipedia.org/wiki/Kalter_Krieg',
  conceptPrefix: 'ge:k10:kaltkrieg-phasen',
  facts: [
    fact('containment', 'Eindämmungspolitik?', 'US-Kurs gegen die Ausbreitung des Kommunismus', ['US-Kurs des Rückzugs aus der Weltpolitik', 'Sowjetischer Kurs gegen den Kommunismus', 'US-Kurs der Annäherung an Moskau ab 1969'], 'Truman-Doktrin und Marshallplan sind Stichworte.', 'Truman-Doktrin und Marshallplan sind Stichworte. George F. Kennan lieferte 1946/47 wichtige Überlegungen für diesen Kurs.', 'Containment meint ___ des Kommunismus.', ['Eindämmung']),
    fact('block', 'Blockbildung?', 'NATO und Warschauer Pakt als Bündnisse', ['Dreibund und Entente als Bündnisse', 'Völkerbund und UNO als Bündnisse', 'EWG und RGW als Militärbündnisse'], 'Europa war geteilt.', 'Beide Seiten sicherten ihren Einfluss auch militärisch ab. Das westliche Bündnis entstand 1949 in Washington, das östliche 1955 in Warschau.', 'Blöcke organisierten sich in Militär___.', ['bündnissen', 'pakt']),
    fact('korea', 'Koreakrieg?', 'Ein heißer Krieg mit Beteiligung beider Blöcke', ['Ein Handelsstreit, der ohne Waffen beigelegt wurde', 'Ein direkter Krieg zwischen den USA und der UdSSR', 'Ein Bürgerkrieg ganz ohne fremde Beteiligung'], 'Stellvertreterkriege wurden typisch.', 'Stellvertreterkriege wurden typisch. Er begann 1950 und endete 1953 mit einem Waffenstillstand nahe dem 38. Breitengrad.', 'Korea war ein ___ Krieg im Ost-West-Konflikt.', ['heißer', 'stellvertretender']),
    fact('kuba', 'Kubakrise 1962?', 'Atomare Konfrontation kurz vor der Eskalation', ['Erster Abwurf einer Atombombe im Kalten Krieg', 'Krieg zwischen US- und sowjetischen Heeren', 'Abriegelung Westberlins mit anschließender Luftbrücke'], 'Direktleitung und Abrüstungsansätze folgten.', 'Direktleitung und Abrüstungsansätze folgten. Anlass war die Stationierung sowjetischer Raketen in der Karibik.', 'Die Kubakrise brachte die Welt nahe an einen ___.', ['Atomkrieg', 'Krieg']),
    fact('entspannung', 'Entspannungspolitik?', 'Phasen mit Gesprächen und Rüstungskontrolle', ['Phasen mit Abbruch aller Kontakte', 'Die Auflösung von NATO und Warschauer Pakt', 'Ein Friedensvertrag, der den Konflikt 1955 beendete'], 'SALT und KSZE sind Stichworte.', 'SALT und KSZE sind Stichworte. Die Schlussakte von Helsinki wurde 1975 von 35 Staaten unterzeichnet.', 'Entspannung suchte ___ und Kontrolle.', ['Verhandlungen', 'Rüstungskontrolle']),
    fact('ruestung', 'Rüstungswettlauf?', 'Gegenseitige atomare Aufrüstung', ['Gemeinsame Abrüstung ab 1947', 'Aufrüstung allein auf westlicher Seite', 'Wettlauf um Heere ganz ohne Atomwaffen'], 'Gleichgewicht des Schreckens.', 'Gleichgewicht des Schreckens. Der Sputnik-Schock von 1957 zeigte, dass Raketen nun auch die USA erreichen konnten.', 'Abschreckung beruhte auf nuklearer ___.', ['Aufrüstung', 'Rüstung']),
    fact('ende', 'Ende des Kalten Kriegs?', 'Reformdruck, Rüstungslasten, Umbrüche 1989/91', ['Ein militärischer Sieg der NATO über die UdSSR', 'Ein Friedensvertrag der Blöcke im Jahr 1975', 'Die Kubakrise und ihre unmittelbaren Folgen'], 'Sowjetunion löste sich auf.', 'Sowjetunion löste sich auf. Gorbatschows Politik von Glasnost und Perestroika seit Mitte der 1980er Jahre war dafür wichtig.', 'Umbrüche 1989/91 beendeten den ___.', ['Kalten Krieg']),
    fact('phasen', 'Warum Phasen wichtig?', 'Weil sich Härte und Methoden wandelten', ['Weil der Konflikt gleichmäßig verlief', 'Weil jede Phase ein neuer Weltkrieg war', 'Weil er nur wenige Monate dauerte'], 'Eskalation und Entspannung wechselten.', 'Eskalation und Entspannung wechselten. Wer Zeitabschnitte unterscheidet, erkennt, dass der Verlauf offen und nicht vorbestimmt war.', 'Der Kalte Krieg verlief in unterschiedlichen ___.', ['Phasen']),
  ],
  pairs: [
    pair('p1', 'Containment', 'Eindämmung', 'US-Strategie'),
    pair('p2', 'Kubakrise', '1962', 'Nukleare Eskalationsgefahr'),
    pair('p3', 'Entspannung', 'Dialogphasen', 'Rüstungskontrolle'),
  ],
  trueFalse: [
    tf('t1', 'Der Kalte Krieg verlief in Phasen von Eskalation und Entspannung.', true, 'Kubakrise und Containment sind Schlüssel.', 'Kubakrise und Containment sind Schlüssel. Blöcke rüsteten abschreckend. 1989/91 endete die Ordnung.'),
  ],
}

const k10_lb2_teilung: BioBank = {
  quelle: 'Wikipedia: Deutsche Teilung',
  url: 'https://de.wikipedia.org/wiki/Deutsche_Teilung',
  conceptPrefix: 'ge:k10:teilung',
  facts: [
    fact('zonen', 'Besatzungszonen?', 'Vier Siegermächte verwalteten das Land', ['Die USA verwalteten das Land allein', 'Die Vereinten Nationen verwalteten es', 'Eine gewählte Reichsregierung verwaltete es'], 'Unterschiedliche Politik in den Zonen.', 'Unterschiedliche Politik in den Zonen. Berlin wurde gesondert in vier Sektoren geteilt.', 'Deutschland wurde in vier ___ geteilt.', ['Zonen', 'Besatzungszonen']),
    fact('blockade', 'Berlin-Blockade 1948/49?', 'Sperrung Westberlins und Luftbrücke', ['Mauerbau und Ausbau der Grenzanlagen', 'Aufstand in Ost-Berlin und Panzereinsatz', 'Ultimatum zur Räumung ganz Westdeutschlands'], 'Teilung vertiefte sich.', 'Teilung vertiefte sich. Rund elf Monate lang versorgten Flugzeuge die Bevölkerung mit Lebensmitteln und Kohle.', 'Die Luftbrücke versorgte West___.', ['berlin', 'Berlin']),
    fact('staaten', 'Zwei Staaten 1949?', 'Gründung von BRD und DDR', ['Beitritt der DDR zur BRD', 'Aufteilung in vier Besatzungszonen', 'Beitritt beider Staaten zur UNO'], 'Konkurrierende Systeme.', 'Konkurrierende Systeme. Vorausgegangen waren die Währungsreform von 1948 und die Beratungen des Parlamentarischen Rates.', '1949 entstanden BRD und ___.', ['DDR']),
    fact('mauer', 'Mauerbau 1961?', 'Abriegelung West-Berlins gegen die Flucht', ['Öffnung der Grenze für Reisende aus der DDR', 'Sperrung der Zufahrtswege für die Luftbrücke', 'Befestigung der Grenze durch die Westmächte'], 'Familien wurden getrennt.', 'Familien wurden getrennt. Die Sperrmaßnahmen begannen in der Nacht zum 13. August.', '1961 wurde die Berliner ___ gebaut.', ['Mauer']),
    fact('flucht', 'Fluchtbewegungen?', 'Viele Menschen flohen aus der DDR in den Westen', ['Die meisten Flüchtenden zogen in die DDR', 'Vor 1961 gab es kaum Fluchtbewegungen', 'Nach dem Mauerbau nahm die Flucht stark zu'], 'Repression und Perspektivlosigkeit trieben Menschen.', 'Repression und Perspektivlosigkeit trieben Menschen. Bis 1961 gingen etwa 2,7 Millionen Menschen diesen Weg.', 'Viele flohen aus der ___.', ['DDR']),
    fact('alltag', 'Alltag der Teilung?', 'Getrennte Welten, wenig Kontakt', ['Freie Reisen in beide Richtungen', 'Gemeinsame Schulen und Behörden', 'Völliger Abbruch auch jeder Post'], 'Grenzen prägten Biografien.', 'Grenzen prägten Biografien. Westpakete und Verwandtenbesuche hielten dennoch viele Verbindungen aufrecht.', 'Teilung prägte getrennte ___.', ['Lebenswelten', 'Alltage']),
    fact('status', 'Berlin-Status?', 'Sonderstatus und Krisenherd', ['Gewöhnliche Stadt der Bundesrepublik', 'Neutrale Stadt unter Aufsicht der UNO', 'Gemeinsame Hauptstadt beider Staaten'], 'Vier-Mächte-Verantwortung blieb.', 'Vier-Mächte-Verantwortung blieb. 1971 regelte ein Abkommen der Alliierten Zugang und Besuche neu.', 'Berlin war besonderer ___ im Konflikt.', ['Status', 'Krisenherd']),
    fact('zäsur', 'Mauer als Zäsur?', 'Sichtbares Zeichen von Teilung und Unfreiheit', ['Beginn der deutschen Teilung in Besatzungszonen', 'Ergebnis eines Abkommens mit den Westmächten', 'Ende der Fluchtbewegung aus den Ostgebieten'], 'Erinnerung bleibt zentral.', 'Erinnerung bleibt zentral. Bis 1989 wurden viele Menschen bei Fluchtversuchen an ihr getötet.', 'Die Mauer symbolisierte ___ und Unfreiheit.', ['Teilung']),
  ],
  pairs: [
    pair('p1', 'Berlin-Blockade', '1948/49', 'Luftbrücke'),
    pair('p2', 'Mauerbau', '1961', 'Abriegelung'),
    pair('p3', 'Zwei Staaten', 'BRD und DDR 1949', 'Systemkonflikt'),
  ],
  trueFalse: [
    tf('t1', 'Deutschlands Teilung vertiefte sich von Zonen über Staaten bis zur Mauer.', true, 'Berlin war Krisenherd des Kalten Kriegs.', 'Berlin war Krisenherd des Kalten Kriegs. Flucht und Repression prägten. Die Mauer wurde Symbol.'),
  ],
}

const k10_lb2_zwei_staaten: BioBank = {
  quelle: 'Wikipedia: Deutsche Demokratische Republik',
  url: 'https://de.wikipedia.org/wiki/Deutsche_Demokratische_Republik',
  conceptPrefix: 'ge:k10:zwei-staaten',
  facts: [
    fact('brd', 'BRD-System?', 'Parlamentarische Demokratie, soziale Marktwirtschaft', ['Präsidialdemokratie mit zentraler Planwirtschaft', 'Führungsanspruch einer Partei mit Plan', 'Räterepublik mit verstaatlichten Betrieben'], 'Grundgesetz als Basis.', 'Grundgesetz als Basis. Ludwig Erhard prägte als Wirtschaftsminister das Leitbild im Westen seit 1949.', 'Die BRD war eine parlamentarische ___.', ['Demokratie']),
    fact('ddr', 'DDR-System?', 'SED-Herrschaft, Planwirtschaft, Überwachung', ['Mehrparteiensystem, Marktwirtschaft, freie Presse', 'Monarchie, Ständeordnung, Zunftwirtschaft', 'Präsidialsystem, Gewaltenteilung, Wettbewerb'], 'Stasi überwachte die Gesellschaft.', 'Stasi überwachte die Gesellschaft. Die Verfassung sicherte der Staatspartei seit 1968 ausdrücklich die führende Rolle zu.', 'Die DDR war eine ___ unter SED-Führung.', ['Diktatur', 'Diktatur']),
    fact('hallstein', 'Hallstein-Doktrin?', 'Alleinvertretungsanspruch gegen eine DDR-Anerkennung', ['Anerkennung beider Staaten durch Bonn als Ausland', 'Verzicht Bonns auf Kontakte zu allen Oststaaten', 'Anspruch der DDR, für ganz Deutschland zu sprechen'], 'Später aufgeweicht.', 'Die neue Ostpolitik rückte nach 1969 von dieser Linie ab. Sie wurde 1955 formuliert und führte 1957 zum Abbruch der Beziehungen zu Jugoslawien.', 'Hallstein beanspruchte ___ der BRD.', ['Alleinvertretung']),
    fact('block', 'Blockbindung?', 'BRD in der NATO, DDR im Warschauer Pakt', ['DDR in der NATO, BRD im Warschauer Pakt', 'Beide Staaten blieben blockfrei und neutral', 'Beide Staaten traten 1955 der NATO bei'], 'Sicherheit hing an Blöcken.', 'Sicherheit hing an Blöcken. Beide deutschen Armeen, Bundeswehr und NVA, wurden Mitte der 1950er Jahre aufgebaut.', 'Beide Staaten waren ___ gebunden.', ['block', 'militärisch']),
    fact('wirtschaft', 'Wirtschaftsvergleich?', 'Wirtschaftswunder im Westen, Mangel im Osten', ['Wirtschaftswunder im Osten, Mangel im Westen', 'Planwirtschaft in beiden Staaten mit gleichem Erfolg', 'Marktwirtschaft in beiden Staaten mit gleichem Erfolg'], 'Konsum und Versorgung unterschieden sich.', 'Konsum und Versorgung unterschieden sich. Währungsreform und Marshallplan gaben den Westzonen früh Auftrieb.', 'Im Westen sprach man vom Wirtschafts___.', ['wunder']),
    fact('ideologie', 'Systemkonflikt im Alltag?', 'Propaganda und Ringen um Legitimität', ['Gegenseitiges Lob beider Regierungen', 'Völliger Verzicht auf jede Werbung für sich', 'Ein Streit allein über Sportergebnisse'], 'Beide Seiten deuteten Geschichte.', 'Beide Seiten deuteten Geschichte. In Schulbüchern und Medien stellte jeder Staat sich als das bessere Deutschland dar.', 'Beide Staaten kämpften um ___.', ['Legitimität', 'Deutung']),
    fact('menschen', 'Menschenrechte?', 'Schutz im Westen, Einschränkung in der DDR', ['Schutz in der DDR, Einschränkung im Westen', 'Gleicher Schutz durch dieselbe Verfassung', 'Überwachung durch die Vereinten Nationen in beiden'], 'Reise und Meinungsfreiheit differierten.', 'Reise und Meinungsfreiheit differierten. Wer in der SED-Diktatur offen Kritik übte, riskierte Berufsverbot oder Haft.', 'In der DDR waren Rechte stark ___.', ['eingeschränkt']),
    fact('wandel', 'Wandel der Beziehungen?', 'Von Konfrontation zu geregelten Kontakten', ['Von geregelten Kontakten zu offenem Krieg', 'Von voller Einheit zu getrennten Staaten', 'Stillstand ohne Verträge bis zum Jahr 1989'], 'Grundlagenvertrag ist Stichwort.', 'Grundlagenvertrag ist Stichwort. Willy Brandts Besuch in Erfurt 1970 war das erste Treffen beider Regierungschefs.', 'Beziehungen wandelten sich von Konfrontation zu ___.', ['Kontakten', 'Verträgen']),
  ],
  pairs: [
    pair('p1', 'Grundgesetz', 'Verfassung der BRD', 'Demokratie'),
    pair('p2', 'SED', 'Führungspartei der DDR', 'Diktatur'),
    pair('p3', 'Hallstein-Doktrin', 'Alleinvertretungsanspruch', 'Außenpolitik'),
  ],
  trueFalse: [
    tf('t1', 'BRD und DDR verkörperten konkurrierende Systeme im Ost-West-Konflikt.', true, 'Demokratie versus SED-Diktatur.', 'Demokratie versus SED-Diktatur. Wirtschaft und Alltag differierten. Beziehungen wandelten sich später.'),
  ],
}

const k10_lb2_deutsche_frage: BioBank = {
  quelle: 'Wikipedia: Neue Ostpolitik',
  url: 'https://de.wikipedia.org/wiki/Neue_Ostpolitik',
  conceptPrefix: 'ge:k10:deutsche-frage',
  facts: [
    fact('frage', 'Deutsche Frage?', 'Status und Zukunft der geteilten Nation', ['Die Höhe der Reparationen nach 1919', 'Die Rolle Preußens im Kaiserreich', 'Die Verteilung der Marshallplan-Gelder'], 'Sie blieb im Kalten Krieg offen.', 'Sie blieb im Kalten Krieg offen. Die Präambel des Grundgesetzes hielt an der Wiedervereinigung als Ziel fest.', 'Die deutsche Frage betraf die ___ Nation.', ['geteilte']),
    fact('ostpolitik', 'Neue Ostpolitik?', 'Entspannung und Ostverträge unter Brandt', ['Westbindung und NATO-Beitritt unter Adenauer', 'Verhandlungen zur Einheit unter Kohl', 'Abbruch der Ostkontakte unter Erhard'], '„Wandel durch Annäherung“.', '„Wandel durch Annäherung“. Egon Bahr prägte 1963 in Tutzing die Leitidee für diesen Kurs.', 'Ostpolitik setzte auf Entspannung und ___.', ['Verträge', 'Annäherung']),
    fact('grundlagen', 'Grundlagenvertrag?', 'Regelung des Verhältnisses von BRD und DDR', ['Regelung der Einheit mit den Siegermächten', 'Beitritt der DDR zum Geltungsbereich des Grundgesetzes', 'Anerkennung Polens Westgrenze durch Moskau'], 'Beide Staaten akzeptierten Existenz praktisch.', 'Beide Staaten akzeptierten Existenz praktisch. Er wurde 1972 unterzeichnet und sah den Austausch Ständiger Vertretungen vor.', 'Der Grundlagenvertrag regelte das Verhältnis der zwei ___.', ['Staaten']),
    fact('ksze', 'Welche Rolle spielte die KSZE?', 'Ein Forum für Sicherheit und Zusammenarbeit', ['Ein Militärbündnis der westlichen Staaten', 'Ein Wirtschaftsbund der östlichen Staaten', 'Ein Gericht für Grenzstreit in Europa'], 'Menschenrechtskorb wurde Bezugspunkt.', 'Menschenrechtskorb wurde Bezugspunkt. Bürgerrechtsgruppen im Ostblock beriefen sich später auf die Schlussakte von Helsinki.', 'Die KSZE thematisiert auch ___.', ['Menschenrechte', 'Sicherheit']),
    fact('grenzen', 'Anerkennung von Grenzen?', 'Anerkennung ohne Verzicht auf die Einheit', ['Anerkennung mit Verzicht auf die Einheit', 'Ablehnung aller Nachkriegsgrenzen', 'Forderung nach den Grenzen von 1937'], 'Spannungsfeld blieb.', 'Verträge mit östlichen Nachbarn waren in Bonn heftig umstritten. Der Moskauer und der Warschauer Vertrag von 1970 bildeten dafür die Grundlage.', 'Grenzen wurden realpolitisch ___.', ['anerkannt']),
    fact('kritik', 'Kritik an Ostpolitik?', 'Sie festige die Teilung und stärke die DDR', ['Sie gefährde die Mitgliedschaft in der EWG', 'Sorge um den Bestand der Montanunion', 'Streit, ob die DDR der NATO beitreten solle'], 'Historisch differenziert zu bewerten.', 'Historisch differenziert zu bewerten. Die CDU/CSU scheiterte 1972 mit einem Misstrauensvotum gegen den Kanzler.', 'Kritik und Chance gehören zur ___.', ['Bewertung', 'Debatte']),
    fact('mensch', 'Menschliche Erleichterungen?', 'Besuche und Reisen wurden teils leichter', ['Die Mauer wurde abschnittsweise abgebaut', 'Alle DDR-Bürger durften frei in den Westen', 'Besuche wurden ab 1972 ganz verboten'], 'Familien profitierten begrenzt.', 'Familien profitierten begrenzt. Passierscheinabkommen hatten schon seit 1963 Verwandte in Berlin zeitweise wieder zusammengebracht.', 'Ostpolitik brachte teilweise menschliche ___.', ['Erleichterungen']),
    fact('einheit', 'Pfad zur Einheit?', 'Entspannung half, doch erst 1989 kam der Umbruch', ['Die Ostverträge vereinigten beide Staaten', 'Die Einheit ergab sich aus der KSZE von 1975', 'Die Einheit wurde 1972 im Grundlagenvertrag geplant'], 'Friedliche Revolution war entscheidend.', 'Friedliche Revolution war entscheidend. Erst die Proteste vieler Menschen und Gorbatschows Kurs öffneten diesen Weg.', 'Die Einheit folgte dem Umbruch von ___.', ['1989']),
  ],
  pairs: [
    pair('p1', 'Ostpolitik', 'Entspannung unter Brandt', 'Verträge'),
    pair('p2', 'Grundlagenvertrag', 'BRD–DDR', 'Regelung der Beziehungen'),
    pair('p3', 'KSZE', 'Sicherheitskonferenz', 'Menschenrechte'),
  ],
  trueFalse: [
    tf('t1', 'Die Ostpolitik suchte Entspannung und regelte das Verhältnis zur DDR.', true, 'Einheit folgte erst dem Umbruch 1989.', 'Einheit folgte erst dem Umbruch 1989. Verträge erleichterten Kontakte. Kritik bleibt Teil der Bewertung.'),
  ],
}

const k10_lb3_osteuropa_1989: BioBank = {
  quelle: 'Wikipedia: Revolutionen im Jahr 1989',
  url: 'https://de.wikipedia.org/wiki/Revolutionen_im_Jahr_1989',
  conceptPrefix: 'ge:k10:osteuropa-1989',
  facts: [
    fact('gorbi', 'Gorbatschow-Reformen?', 'Offenheit und Umbau schwächten alte Kontrolle', ['Zensur und Säuberungen stärkten die Kontrolle', 'Marktfreiheit kam über Nacht für alle Staaten', 'Die Truppen sicherten jede Regierung in Osteuropa'], 'Reformdruck wirkte auf Satellitenstaaten.', 'Reformdruck wirkte auf Satellitenstaaten. Die sogenannte Breschnew-Doktrin, also das Recht zum Eingreifen, wurde faktisch aufgegeben.', 'Glasnost und Perestroika waren ___.', ['Reformen']),
    fact('polen', 'Polen/Solidarnosc?', 'Gewerkschaft und Gespräche öffneten den Wandel', ['Die Armee der UdSSR führte selbst Reformen ein', 'Ein bewaffneter Aufstand stürzte die Regierung', 'Die Staatspartei setzte freie Wahlen allein durch'], 'Runde Tische wurden Modell.', 'Runde Tische wurden Modell. Im Juni 1989 gewann die Opposition die teilweise freien Wahlen deutlich.', 'Solidarnosc war eine wichtige ___.', ['Bewegung', 'Opposition']),
    fact('1989', '1989 in Osteuropa?', 'Rasche Systemwechsel in mehreren Staaten', ['Festigung der kommunistischen Regierungen', 'Krieg zwischen NATO und Warschauer Pakt', 'Anschluss dieser Staaten an die Sowjetunion'], 'Dominosteine fielen.', 'Ein Umbruch ermutigte jeweils den nächsten. Ungarn begann im Mai, die Grenzanlagen zu Österreich abzubauen.', '1989 kam es zu System___.', ['wechseln', 'umbrüchen']),
    fact('ddr', 'DDR 1989?', 'Flucht, Montagsdemonstrationen, Mauerfall', ['Aufstand am 17. Juni und Panzereinsatz', 'Mauerbau, Kollektivierung, neue Grenze', 'Luftbrücke, Währungsreform, Blockade'], 'Friedliche Revolution.', 'Friedliche Revolution. Am 9. Oktober zogen in Leipzig etwa 70 000 Menschen friedlich über den Ring.', 'In der DDR führten Proteste zum ___.', ['Mauerfall', 'Umbruch']),
    fact('gewaltarm', 'Oft gewaltarm?', 'Vieles verlief friedlich, aber nicht überall', ['Alle Umbrüche endeten in Bürgerkriegen', 'Kein Umbruch kostete ein Menschenleben', 'Die Wechsel kamen durch Militärputsche'], 'Rumänien war blutiger.', 'Rumänien war blutiger. In der Tschechoslowakei sprach man von der „Samtenen Revolution“.', 'Viele Umbrüche verliefen relativ ___.', ['friedlich', 'gewaltarm']),
    fact('souveraen', 'Souveränitätsgewinn?', 'Staaten lösten sich aus Moskaus Vorherrschaft', ['Moskau übernahm die Regierungen direkt', 'Die Staaten traten geschlossen der UdSSR bei', 'Souverän wurden allein die Staaten im Westen'], 'Warschauer Pakt bröckelte.', 'Warschauer Pakt bröckelte. Bis 1991 zogen sowjetische Truppen aus Ungarn und der Tschechoslowakei ab.', 'Staaten gewannen nationale ___.', ['Souveränität']),
    fact('udssr', 'Ende der UdSSR?', '1991 Auflösung nach Krise und Nationalbewegungen', ['1989 Auflösung durch den Fall der Berliner Mauer', '1985 Auflösung beim Amtsantritt Gorbatschows', '1993 Auflösung durch den Vertrag von Maastricht'], 'Kalter Krieg endete.', 'Nationale Bewegungen forderten immer offener Unabhängigkeit. Im August 1991 scheiterte ein Putschversuch konservativer Funktionäre in Moskau.', '1991 löste sich die ___ auf.', ['Sowjetunion', 'UdSSR']),
    fact('europa', 'Bedeutung für Europa?', 'Ende der Teilung und neue Integration', ['Neue Teilung entlang derselben Grenze', 'Ende der europäischen Zusammenarbeit', 'Stärkung des Warschauer Pakts in Europa'], 'EU und NATO erweiterten sich später.', 'EU und NATO erweiterten sich später. 2004 traten acht Staaten aus Mittel- und Osteuropa der Europäischen Union bei.', '1989/91 beendete die europäische ___.', ['Teilung']),
  ],
  pairs: [
    pair('p1', 'Perestroika', 'Umbau in der UdSSR', 'Reformpolitik'),
    pair('p2', 'Mauerfall', '9. Nov. 1989', 'Symbol des Umbruchs'),
    pair('p3', 'Friedliche Revolution', 'DDR 1989', 'Massenprotest'),
  ],
  trueFalse: [
    tf('t1', '1989/91 brachten Umbrüche das Ende der osteuropäischen kommunistischen Ordnung.', true, 'Reformdruck und Proteste wirkten zusammen.', 'Reformdruck und Proteste wirkten zusammen. Die DDR erlebte eine friedliche Revolution. Die UdSSR endete 1991.'),
  ],
}

const k10_lb3_einigung: BioBank = {
  quelle: 'Wikipedia: Deutsche Wiedervereinigung',
  url: 'https://de.wikipedia.org/wiki/Deutsche_Wiedervereinigung',
  conceptPrefix: 'ge:k10:einigung',
  facts: [
    fact('weg', 'Weg zur Einheit?', 'Revolution, Verhandlungen und Beitritt der DDR', ['Volksentscheid über eine neue Verfassung', 'Beschluss der vier Mächte ohne die Deutschen', 'Zusammenschluss durch den Grundlagenvertrag'], 'Artikel 23 GG (a. F.) Beitritt.', 'Artikel 23 GG (a. F.) Beitritt. Am 18. März 1990 fand die erste freie Volkskammerwahl statt.', 'Die Einheit folgte auf die friedliche ___.', ['Revolution']),
    fact('zwei-plus-vier', 'Zwei-plus-Vier-Vertrag?', 'Regelung der äußeren Fragen der Einheit', ['Regelung der inneren Angleichung der Gesetze', 'Friedensvertrag zum Ende des Ersten Weltkriegs', 'Aufnahme der neuen Länder in die EU'], 'Vollsouveränität Deutschlands.', 'Vollsouveränität Deutschlands. Unterzeichnet wurde er im September 1990 in Moskau von beiden deutschen Staaten, den USA, der Sowjetunion, Großbritannien und Frankreich.', 'Zwei-plus-Vier regelte die ___ Aspekte.', ['außenpolitischen', 'internationalen']),
    fact('waehrung', 'Währungsunion?', 'Die D-Mark kam vor der Einheit in die DDR', ['Die Ost-Mark galt nach der Einheit im Westen', 'Der Euro ersetzte 1990 beide Währungen', 'Die D-Mark kam erst 1995 in die neuen Länder'], 'Wirtschaftlicher Schock folgte teilweise.', 'Wirtschaftlicher Schock folgte teilweise. Sie trat am 1. Juli 1990 in Kraft, und viele Betriebe verloren danach ihre Absatzmärkte.', 'Die Währungsunion brachte die ___ in die DDR.', ['D-Mark']),
    fact('kosten', 'Herausforderungen?', 'Wirtschaftsumbau, Treuhand, soziale Brüche', ['Sofort gleiche Löhne und Lebensverhältnisse', 'Aufbau einer zentralen Planwirtschaft', 'Wiederaufbau zerbombter Städte und Rationierung'], 'Ost-West-Unterschiede blieben spürbar.', 'Ost-West-Unterschiede blieben spürbar. Die Arbeitslosigkeit stieg im Osten stark an, und viele junge Menschen zogen weg.', 'Einheit brachte wirtschaftliche ___.', ['Herausforderungen', 'Brüche']),
    fact('eu', 'Europäische Integration?', 'Die Einheit war in Europas Einigung eingebettet', ['Das vereinte Land trat aus der EG aus', 'Das vereinte Land wurde bündnisfrei', 'Die Einheit beendete die europäische Zusammenarbeit'], 'Maastricht folgte bald.', 'Maastricht folgte bald. Partner in Paris und London hatten anfangs Vorbehalte gegen ein größeres Deutschland.', 'Deutsche Einheit und europäische ___ hingen zusammen.', ['Integration', 'Einigung']),
    fact('erinnerung', 'Erinnerung an 1989/90?', 'Freiheit, Engagement und offene Fragen', ['Ein Wandel ohne jede Belastung', 'Allein die Leistung der Staatspartei', 'Ein militärischer Sieg des Westens'], 'Multiperspektivität nötig.', 'Multiperspektivität nötig. Seit 1990 ist der 3. Oktober als Tag der Deutschen Einheit gesetzlicher Feiertag.', 'Erinnerung betont Freiheit und ___.', ['Bürgerengagement', 'Transformation']),
    fact('souveraen', 'Souveränität?', 'Deutschland erhielt die volle Souveränität', ['Die vier Mächte behielten ihre Vorbehaltsrechte', 'Die Souveränität ging an die EG über', 'Souverän wurden nur die westlichen Länder'], 'Truppenregelungen wurden neu gefasst.', 'Truppenregelungen wurden neu gefasst. Die letzten russischen Soldaten verließen das Land 1994.', '1990 erlangte Deutschland volle ___.', ['Souveränität']),
    fact('gegenwart', 'Gegenwartsbezug?', 'Demokratie, Einheit, europäische Verantwortung', ['Alle Folgen der Teilung sind abgeschlossen', 'Die Fragen betreffen allein Ostdeutschland', 'Europa spielt für die Einheit keine Rolle mehr'], 'Ost-West-Unterschiede und Populismus fordern Bildung.', 'Ost-West-Unterschiede und Populismus fordern Bildung. Gedenkstätten, Museen und Zeitzeugengespräche halten die Erfahrungen zugänglich.', 'Einheit bleibt Thema von Demokratie und ___.', ['Verantwortung', 'Zusammenhalt']),
  ],
  pairs: [
    pair('p1', 'Zwei-plus-Vier', 'Außenvertrag 1990', 'Souveränität'),
    pair('p2', 'Währungsunion', 'D-Mark in der DDR', 'Wirtschaftsschock'),
    pair('p3', 'Beitritt', 'DDR zur BRD', 'Artikel 23 a. F.'),
  ],
  trueFalse: [
    tf('t1', 'Die deutsche Einheit 1990 war innen- und außenpolitisch geregelt.', true, 'Zwei-plus-Vier und Beitritt sind Schlüssel.', 'Zwei-plus-Vier und Beitritt sind Schlüssel. Transformation blieb herausfordernd. Europa und Einheit hängen zusammen.'),
  ],
}

const gk_lb1_wirtschaft: BioBank = {
  quelle: 'Wikipedia: Soziale Frage',
  url: 'https://de.wikipedia.org/wiki/Soziale_Frage',
  conceptPrefix: 'ge:gk:wirtschaft',
  facts: [
    fact('industrie', 'Industrialisierung und Gesellschaft?', 'Wirtschaftlicher Wandel veränderte Klassen und Alltag', ['Neue Technik ließ die Gesellschaftsordnung unverändert', 'Die Stände gewannen durch Fabriken neue Vorrechte', 'Der Wandel blieb auf die Landwirtschaft beschränkt'], 'Kapitalismus und Lohnarbeit wuchsen.', 'Kapitalismus und Lohnarbeit wuchsen. Aus Handwerkern und Landarbeitern wurden vielfach Fabrikbeschäftigte ohne eigene Produktionsmittel.', 'Industrialisierung veränderte ___ und Alltag.', ['Klassen', 'Gesellschaft']),
    fact('soziale', 'Soziale Frage?', 'Armut und Arbeitsnot als politisches Problem', ['Der Streit um die deutsche Nationalgrenze', 'Der Konflikt zwischen Kaiser und Papst', 'Die Frage nach den Vorrechten des Adels'], 'Bewegungen forderten Reform.', 'Bewegungen forderten Reform. Kirchen, Unternehmer und Sozialisten schlugen dafür sehr verschiedene Wege vor.', 'Die soziale Frage thematisiert Armut und ___.', ['Arbeit', 'Bedingungen']),
    fact('loesungen', 'Lösungsansätze?', 'Sozialversicherung, Gewerkschaften, Parteien', ['Zunftzwang, Frondienste, Grundherrschaft', 'Schutzzölle, Kolonien, Flottenbau', 'Notverordnungen, Zensur, Sondergerichte'], 'Staat und Bewegung reagierten unterschiedlich.', 'Staat und Bewegung reagierten unterschiedlich. Johann Hinrich Wichern, Adolph Kolping und Karl Marx stehen für unterschiedliche Ansätze.', 'Lösungen lagen u. a. in sozialer ___.', ['Versicherung', 'Organisation']),
    fact('kapitalismus', 'Kapitalismus als Ordnung?', 'Privateigentum an Produktionsmitteln und Markt', ['Staatseigentum an Produktionsmitteln und Plan', 'Grundherrschaft mit Abgaben und Diensten', 'Selbstversorgung der Dörfer ohne Handel'], 'Krisen und Wachstum gehörten dazu.', 'Krisen und Wachstum gehörten dazu. Adam Smith hatte 1776 die Vorteile von Arbeitsteilung und Wettbewerb beschrieben.', 'Kapitalismus basiert auf Markt und ___.', ['Privateigentum', 'Konkurrenz']),
    fact('sachsen', 'Regional: Sachsen?', 'Früh industriell mit Textil und Maschinenbau', ['Spät industriell mit Werften und Seehandel', 'Geprägt von Steinkohle und Stahl wie die Ruhr', 'Bis 1900 fast ohne Fabriken und Gewerbe'], 'Vergleich schärft den Blick.', 'Vergleich schärft den Blick. Die Leipziger Messe und ein dichtes Eisenbahnnetz förderten den Austausch.', 'Sachsen war früh ___.', ['industriell']),
    fact('politik', 'Politik und Wirtschaft?', 'Interessenkonflikte wirken auf die Gesetze', ['Die Wirtschaft entwickelt sich ohne Politik', 'Die Technik legt jedes Gesetz allein fest', 'Der Staat hielt sich aus allen Konflikten heraus'], 'Wirtschaft und Politik gehören zusammen.', 'Wirtschaft und Politik gehören zusammen. Schutzzölle von 1879 zeigen, wie Verbände Entscheidungen beeinflussten.', 'Wirtschaft und ___ greifen ineinander.', ['Politik']),
    fact('lange', 'Lange Linie bis 1920er?', 'Von der Frühindustrie zur Massenproduktion', ['Von der Massenproduktion zurück zum Handwerk', 'Vom Fabriksystem zur Planwirtschaft ab 1871', 'Von der Heimarbeit zur Zunftordnung'], 'Fließband und Automatisierung folgten.', 'Fließband und Automatisierung folgten. Henry Fords Montageband von 1913 wurde auch in Europa zum Vorbild.', 'Die Linie führt zur Massen___.', ['produktion']),
    fact('urteil', 'Beurteilen von Lösungen?', 'Chancen und Grenzen von Reformen abwägen', ['Den Erfolg allein am Gewinn der Firmen messen', 'Maßstäbe von heute ungeprüft anlegen', 'Allein die Absicht der Regierung bewerten'], 'Quellen und Interessen prüfen.', 'Quellen und Interessen prüfen. Zu fragen ist jeweils, wem eine Maßnahme nützte und wen sie nicht erreichte.', 'Lösungen sind auf Chancen und ___ zu prüfen.', ['Grenzen']),
  ],
  pairs: [
    pair('p1', 'Soziale Frage', 'Armut und Arbeit', 'Politisches Problem'),
    pair('p2', 'Sozialversicherung', 'Staatliche Absicherung', 'Reformantwort'),
    pair('p3', 'Kapitalismus', 'Markt und Privateigentum', 'Wirtschaftsordnung'),
  ],
  trueFalse: [
    tf('t1', 'Wirtschaftlicher Wandel und soziale Frage prägen die moderne Gesellschaft.', true, 'Industrialisierung veränderte Klassen und Politik.', 'Industrialisierung veränderte Klassen und Politik. Reformen und Konflikte folgten. Sachsen bietet Regionalbezug.'),
  ],
}

const gk_lb1_politik_partizipation: BioBank = {
  quelle: 'Wikipedia: Partizipation',
  url: 'https://de.wikipedia.org/wiki/Politische_Partizipation',
  conceptPrefix: 'ge:gk:politik-partizipation',
  facts: [
    fact('verfassung', 'Verfassung und Partizipation?', 'Sie regelt Mitwirkung und begrenzt Macht', ['Sie legt allein die Steuersätze fest', 'Sie überträgt alle Macht an das Heer', 'Sie ordnet nur den Aufbau der Gemeinden'], 'Rechtsstaat schützt Rechte.', 'Rechtsstaat schützt Rechte. Grundrechte binden auch die Regierenden und können vor Gericht geltend gemacht werden.', 'Verfassungen regeln ___.', ['Mitbestimmung', 'Machtbegrenzung']),
    fact('wahlrecht', 'Wahlrecht als Schlüssel?', 'Wahlen schufen Teilhabe, lange für wenige', ['Seit 1800 durften alle Erwachsenen wählen', 'Wahlen ersetzten jede Form von Protest', 'Vor 1919 gab es in Deutschland keine Wahlen'], 'Frauenwahlrecht kam später.', 'Frauenwahlrecht kam später. In Preußen galt bis 1918 das Dreiklassenwahlrecht, das Wohlhabende bevorzugte.', 'Wahlrecht ist zentrale Form der ___.', ['Partizipation', 'Teilhabe']),
    fact('1848', '1848 als Bezug?', 'Ein Anlauf zu parlamentarischer Mitbestimmung', ['Die erfolgreiche Gründung eines Nationalstaats', 'Die Einführung des Frauenwahlrechts', 'Die Errichtung einer Räteherrschaft'], 'Scheitern und Erbe.', 'Gewählte Abgeordnete berieten 1848/49 in Frankfurt am Main. Die Paulskirche beschloss einen Grundrechtekatalog, konnte ihn aber nicht dauerhaft durchsetzen.', '1848 steht für parlamentarische ___.', ['Mitbestimmung', 'Debatte']),
    fact('kaiserreich', 'Grenzen im Kaiserreich?', 'Der Obrigkeitsstaat begrenzte die Kontrolle', ['Der Reichstag wählte und stürzte den Kanzler', 'Parteien waren bis 1918 vollständig verboten', 'Der Kaiser hatte nur zeremonielle Aufgaben'], 'Reichstag ohne volle Regierungsmacht.', 'Reichstag ohne volle Regierungsmacht. Der Kanzler wurde vom Kaiser ernannt und entlassen.', 'Im Kaiserreich blieb demokratische Kontrolle ___.', ['begrenzt']),
    fact('ideen', 'Politische Ideen?', 'Liberale, nationale und konservative Ideen', ['Eine einzige, von allen geteilte Staatsidee', 'Vor allem die Lehre vom Gottesgnadentum', 'Allein wirtschaftliche Fragen ohne Ideen'], 'Umsetzung war umkämpft.', 'Umsetzung war umkämpft. Daneben entwickelten sich Sozialismus und politischer Katholizismus als eigene Lager.', 'Ideen von Freiheit und Nation waren ___.', ['umkämpft']),
    fact('buerger', 'Bürgerliche Öffentlichkeit?', 'Presse, Vereine und Debatten', ['Geheime Räte am Fürstenhof', 'Befehle der Militärbehörden', 'Zensurämter der Regierungen'], 'Meinungsbildung wurde öffentlich.', 'Meinungsbildung wurde öffentlich. Lesegesellschaften, Turn- und Gesangvereine boten im 19. Jahrhundert solche Treffpunkte.', 'Öffentlichkeit ermöglicht politische ___.', ['Debatte', 'Meinung']),
    fact('ausschluss', 'Wer war ausgeschlossen?', 'Lange Frauen, Arme und Minderheiten', ['Vor allem besitzende Männer in Städten', 'Vor allem der Adel und die Offiziere', 'Seit 1848 niemand mehr in Deutschland'], 'Kämpfe um Inklusion folgten.', 'Kämpfe um Inklusion folgten. Preußische Vereinsgesetze untersagten Frauen bis 1908 die Mitgliedschaft in politischen Organisationen.', 'Lange waren viele Gruppen von Rechten ___.', ['ausgeschlossen']),
    fact('gegenwart', 'Gegenwartsbezug?', 'Teilhabe muss gesichert und erweitert werden', ['Teilhabe ist seit 1949 für alle abgeschlossen', 'Teilhabe ist allein Aufgabe der Regierung', 'Teilhabe beschränkt sich auf den Wahltag'], 'Wahlbeteiligung und Protest zählen.', 'Wahlbeteiligung und Protest zählen. Neben Abstimmungen zählen Petitionen, Demonstrationen und ehrenamtliches Engagement.', 'Demokratie braucht aktive ___.', ['Teilhabe', 'Bürger']),
  ],
  pairs: [
    pair('p1', 'Wahlrecht', 'Teilhabe an Wahlen', 'Historisch umkämpft'),
    pair('p2', 'Rechtsstaat', 'Machtbegrenzung durch Recht', 'Schutz von Rechten'),
    pair('p3', 'Öffentlichkeit', 'Debatte und Presse', 'Partizipationsraum'),
  ],
  trueFalse: [
    tf('t1', 'Politische Partizipation und Verfassung prägen moderne Gesellschaften.', true, 'Wahlrecht und Öffentlichkeit sind Schlüssel.', 'Wahlrecht und Öffentlichkeit sind Schlüssel. Ausschlüsse waren lange Realität. Demokratie braucht aktive Teilhabe.'),
  ],
}

const gk_lb2_weimar_versagen: BioBank = {
  quelle: 'Wikipedia: Weimarer Republik',
  url: 'https://de.wikipedia.org/wiki/Weimarer_Republik',
  conceptPrefix: 'ge:gk:weimar-versagen',
  facts: [
    fact('chancen', 'Chancen Weimars?', 'Demokratische Verfassung und kulturelle Blüte', ['Starker Kaiser und geschlossene alte Eliten', 'Volle Staatskassen und Frieden mit allen', 'Ein Zweiparteiensystem mit festen Mehrheiten'], 'Stabilisierung Mitte der 1920er.', 'Stabilisierung Mitte der 1920er. Frauen erhielten das Wahlrecht, und die Arbeitslosenversicherung wurde 1927 eingeführt.', 'Weimar hatte demokratische ___.', ['Chancen', 'Potenziale']),
    fact('krisen', 'Welche Krisen belasteten die Republik?', 'Gewalt, Inflation und Polarisierung', ['Kolonialkriege und Glaubensstreit', 'Wohnungsüberschuss und Deflation ab 1919', 'Besatzung in vier Zonen und Blockade'], 'Belastung durch Kriegsfolgen.', 'Belastung durch Kriegsfolgen. Die Ruhrbesetzung 1923 und die Weltwirtschaftskrise ab 1929 verschärften die Lage.', 'Krisen belasteten die ___.', ['Republik', 'Demokratie']),
    fact('enden', 'Endphase?', 'Präsidialkabinette und Übergabe der Macht', ['Stabile Mehrheiten im Reichstag bis 1933', 'Rückkehr des Kaisers auf den Thron', 'Sturz der Regierung durch einen Räteaufstand'], 'Eliten unterschätzten Hitler.', 'Eliten unterschätzten Hitler. Ab 1930 regierten Kanzler vor allem mit Notverordnungen nach Artikel 48.', 'Die Endphase führte zur Macht___.', ['übertragung']),
    fact('warum', 'Warum Scheitern?', 'Krise, Gegner, Institutionen und Eliten', ['Allein die Höhe der Reparationen', 'Allein ein Artikel der Verfassung', 'Allein der Druck ausländischer Mächte'], 'Kein monokausales Modell.', 'Kein monokausales Modell. Die Forschung betont, dass das Ende keineswegs zwangsläufig war.', 'Das Scheitern hatte mehrere ___.', ['Ursachen', 'Faktoren']),
    fact('kultur', 'Kultur trotz Krise?', 'Moderne Kunst und Alltagskultur blühten', ['Kunst diente allein dem Kaiserhof', 'Jedes moderne Werk wurde sofort verboten', 'Das Kulturleben ruhte bis 1933 fast ganz'], 'Ambivalenz der Epoche.', 'Ambivalenz der Epoche. Kabaretts, Illustrierte und der Tonfilm prägten das Leben in den Städten.', 'Trotz Krise gab es kulturelle ___.', ['Blüte', 'Moderne']),
    fact('lehren', 'Lehren für Demokratie?', 'Institutionen, Kompromiss und Wehrhaftigkeit', ['Stärkerer Vorrang der Exekutive vor allem', 'Verzicht auf Parteien zugunsten der Einheit', 'Vertrauen, dass Demokratie sich selbst schützt'], 'Gegenwartsbezug bewusst setzen.', 'Die Republik scheiterte auch daran, dass zu wenige sie aktiv verteidigten. Das Grundgesetz führte deshalb das konstruktive Misstrauensvotum ein.', 'Demokratie braucht Wehrhaftigkeit und ___.', ['Kompromiss', 'Institutionen']),
    fact('propaganda', 'Rolle von Propaganda gegen Weimar?', 'Legenden und Feindbilder untergruben sie', ['Sachliche Kritik stärkte ihre Institutionen', 'Ihre Gegner verzichteten auf Plakate', 'Die Dolchstoßlegende nützte vor allem ihr'], 'Medien wurden instrumentalisiert.', 'Medien wurden instrumentalisiert. Hindenburg stützte 1919 selbst die Dolchstoßlegende, als er vor einem Untersuchungsausschuss der Nationalversammlung aussagte.', 'Propaganda untergrub die ___ der Republik.', ['Akzeptanz']),
    fact('komplex', 'Anspruch und Wirklichkeit?', 'Die Verfassung versprach mehr, als gesichert war', ['Verfassung und Alltag deckten sich vollständig', 'Die Verfassung sah gar keine Grundrechte vor', 'Die Verfassung trat erst nach 1933 in Kraft'], 'Chancen und Grenzen sind abzuwägen.', 'Grundrechte und Sozialreformen standen neben dem Notstandsartikel und politischer Gewalt. Viele Richter und Offiziere standen dem neuen Staat ablehnend gegenüber.', 'Zwischen Anspruch und ___ klaffte vieles.', ['Wirklichkeit', 'Praxis']),
  ],
  pairs: [
    pair('p1', 'Präsidialkabinett', 'Endphase Weimars', 'Schwächung des Parlaments'),
    pair('p2', 'Dolchstoßlegende', 'Mythos gegen Republik', 'Propaganda'),
    pair('p3', 'Machtübertragung', '1933', 'Weg in die Diktatur'),
  ],
  trueFalse: [
    tf('t1', 'Weimar scheiterte an einem Ursachenbündel, nicht an einem Zufall.', true, 'Krise, Feinde und Elitenversagen zählten.', 'Krise, Feinde und Elitenversagen zählten. Demokratie braucht Wehrhaftigkeit. Anspruch und Wirklichkeit klafften.'),
  ],
}

const gk_lb2_ns_herrschaft: BioBank = {
  quelle: 'Wikipedia: Nationalsozialismus',
  url: 'https://de.wikipedia.org/wiki/Nationalsozialismus',
  conceptPrefix: 'ge:gk:ns-herrschaft',
  facts: [
    fact('ideologie', 'NS-Ideologie?', 'Rassismus, Führerprinzip, „Volksgemeinschaft“', ['Rechtsgleichheit, Parteienvielfalt, Toleranz', 'Gottesgnadentum, Ständeordnung, Lehnstreue', 'Klassenkampf, Räteherrschaft, Internationalismus'], 'Judenfeindschaft war zentral.', 'Judenfeindschaft war zentral. Grundlegende Elemente hatte Hitler bereits in den 1920er Jahren öffentlich vertreten.', 'NS-Ideologie basierte auf ___ und Gewalt.', ['Rassismus']),
    fact('praxis', 'Herrschaftspraxis?', 'Terror, Propaganda, Gleichschaltung', ['Gewaltenteilung, Wahlen, freie Presse', 'Föderalismus, Vetorecht, Opposition', 'Richterwahl, Volksentscheid, Pluralismus'], 'Alltag wurde durchherrscht.', 'Alltag wurde durchherrscht. Eine Verfassung wurde nicht förmlich aufgehoben, aber durch Sondergesetze ausgehöhlt.', 'Praxis verband Terror und ___.', ['Propaganda']),
    fact('krieg', 'Krieg und Vernichtung?', 'Eroberungs- und Vernichtungskrieg im Osten', ['Reiner Verteidigungskrieg an den Grenzen', 'Begrenzter Feldzug um Kolonien in Übersee', 'Stellungskrieg um die Grenze von 1914'], 'Holocaust und Kriegsverbrechen.', 'Holocaust und Kriegsverbrechen. Der Überfall auf die Sowjetunion im Juni 1941 war von Anfang an als Vernichtungskrieg geplant.', 'Der Krieg war mit ___ verknüpft.', ['Vernichtung', 'Verbrechen']),
    fact('zustand', 'Zustimmung und Zwang?', 'Begeisterung, Opportunismus und Angst', ['Freie Wahl zwischen mehreren Parteien', 'Offene Debatte mit Schutz der Kritiker', 'Völlige Trennung von Alltag und Politik'], 'Differenzierung nötig.', 'Differenzierung nötig. Die Berichte der Sicherheitsdienste zeigen, dass die Stimmung schwankte.', 'Herrschaft ruhte auf Zwang und ___.', ['Zustimmung', 'Opportunismus']),
    fact('institutionen', 'Institutionen?', 'Partei und Staat mit Doppelstrukturen', ['Klare Trennung der drei Gewalten', 'Starke Länder mit eigenen Parlamenten', 'Unabhängige Gerichte über der Partei'], 'Kompetenzchaos und Rivalität.', 'Kompetenzchaos und Rivalität. Sonderbehörden wie die Organisation Todt traten neben die alten Ministerien.', 'Partei und Staat waren ___.', ['verwoben']),
    fact('widerstand', 'Widerstand?', 'Es gab ihn, doch riskant und begrenzt', ['Er war breit getragen und erfolgreich', 'Er entstand erst nach Kriegsende', 'Er wurde vom Regime offen geduldet'], 'Erinnerung differenziert.', 'Erinnerung differenziert. Zu nennen sind etwa die Gruppe um Stauffenberg und einzelne Christen wie Bonhoeffer.', 'Widerstand blieb ___.', ['begrenzt', 'riskant']),
    fact('erbe', 'Historisches Erbe?', 'Verantwortung und Bildung zur Demokratie', ['Schlussstrich unter die Erinnerung', 'Gedenken allein an deutsche Kriegsverluste', 'Verantwortung allein der damaligen Führung'], 'Bildung gegen Antisemitismus.', 'Bildung gegen Antisemitismus. Gedenkstätten wie Buchenwald und Dachau sind heute Lernorte.', 'Erbe fordert ___ und Bildung.', ['Verantwortung', 'Erinnerung']),
    fact('analyse', 'Anspruch vs. Wirklichkeit?', 'Versprochene Gemeinschaft, doch Ausgrenzung', ['Versprochene Gleichheit, für alle eingelöst', 'Versprochene Freiheit, durch Gerichte gesichert', 'Versprochener Frieden, bis 1945 gehalten'], 'Gefordert ist kritisches Urteil.', 'Filmaufnahmen begeisterter Massen waren oft gezielt inszeniert. Wer nicht dazugehören sollte, verlor Rechte, Eigentum und oft das Leben.', 'Zwischen Propaganda und ___ klaffte Gewalt.', ['Wirklichkeit', 'Praxis']),
  ],
  pairs: [
    pair('p1', 'Führerprinzip', 'Hierarchische Befehlsgewalt', 'Anti-demokratisch'),
    pair('p2', 'Volksgemeinschaft', 'Propagandamythos', 'Ausgrenzung real'),
    pair('p3', 'Vernichtungskrieg', 'Krieg im Osten', 'Verbrechen'),
  ],
  trueFalse: [
    tf('t1', 'NS-Herrschaft verband Ideologie, Terror und Vernichtung.', true, 'Anspruch der Propaganda und Wirklichkeit klafften.', 'Anspruch der Propaganda und Wirklichkeit klafften. Rassismus war zentral. Die Verbrechen reichten von Entrechtung über Zwangsarbeit bis zum Völkermord.'),
  ],
}

const gk_lb3_brd_demokratie: BioBank = {
  quelle: 'Wikipedia: Bundesrepublik Deutschland',
  url: 'https://de.wikipedia.org/wiki/Bundesrepublik_Deutschland',
  conceptPrefix: 'ge:gk:brd-demokratie',
  facts: [
    fact('gg', 'Grundgesetz?', 'Verfassung mit Grundrechten und Gewaltenteilung', ['Gesetz mit Vollmacht für die Regierung allein', 'Vertrag der Siegermächte über die Einheit', 'Verfassung mit Führungsanspruch einer Partei'], 'Lehren aus Weimar und NS.', 'Lehren aus Weimar und NS. Der Parlamentarische Rat erarbeitete den Text und verkündete ihn am 23. Mai 1949.', 'Das Grundgesetz sichert ___.', ['Grundrechte', 'Demokratie']),
    fact('wehrhaft', 'Wehrhafte Demokratie?', 'Die Ordnung wehrt sich gegen ihre Feinde', ['Die Armee darf die Regierung absetzen', 'Jede Mehrheit darf Grundrechte aufheben', 'Der Staat verbietet jede Form von Protest'], 'Parteiverbote möglich.', 'Parteiverbote möglich. 1952 und 1956 verbot das Bundesverfassungsgericht zwei Parteien, die SRP und die KPD.', 'Wehrhafte Demokratie schützt die ___.', ['Verfassung', 'Ordnung']),
    fact('parteien', 'Parteienstaat?', 'Parteien wirken an der Willensbildung mit', ['Parteien sind laut Grundgesetz verboten', 'Eine Staatspartei führt alle anderen an', 'Parteien dürfen erst nach der Wahl entstehen'], 'Wettbewerb und Kontrolle.', 'Wettbewerb und Kontrolle. Artikel 21 verlangt, dass ihre innere Ordnung demokratischen Grundsätzen entspricht.', 'Parteien tragen zur politischen ___ bei.', ['Willensbildung']),
    fact('rechtsstaat', 'Rechtsstaat?', 'Macht ist an Recht und Gerichte gebunden', ['Die Regierung steht über den Gesetzen', 'Die Gerichte folgen Weisungen der Parteien', 'Das Parlament spricht selbst die Urteile'], 'Grundrechte einklagbar.', 'Grundrechte einklagbar. Das Bundesverfassungsgericht in Karlsruhe kann Gesetze für nichtig erklären.', 'Rechtsstaat bindet Macht an ___.', ['Recht']),
    fact('integration', 'Westbindung?', 'Einbindung in westliche Bündnisse', ['Einbindung in den Warschauer Pakt', 'Neutralität zwischen beiden Blöcken', 'Wirtschaftliche Selbstversorgung'], 'NATO und EG/EU.', 'Die Bonner Politik suchte den engen Anschluss an die westlichen Nachbarn. Die Römischen Verträge von 1957 gehören zu den Meilensteinen dieses Kurses.', 'Die BRD band sich an den ___.', ['Westen']),
    fact('wandel', 'Demokratischer Wandel?', 'Mehr Rechte und gesellschaftliche Öffnung', ['Stillstand der Gesellschaft seit 1949', 'Rückbau der Grundrechte nach 1968', 'Abschaffung der Wahlen zum Bundestag'], '1968 und Reformen sind Stichworte.', '1968 und Reformen sind Stichworte. Die Strafbarkeit homosexueller Handlungen wurde 1969 gelockert und erst 1994 ganz gestrichen.', 'Demokratie entwickelte sich durch ___.', ['Wandel', 'Reform']),
    fact('grenzen', 'Grenzen und Konflikte?', 'Skandale, Terror und soziale Konflikte', ['Ein Alltag ganz ohne politischen Streit', 'Mehrere Putsche des Militärs seit 1949', 'Die Absetzung der Verfassung durch Notstand'], 'Stabilität war nicht selbstverständlich.', 'Stabilität war nicht selbstverständlich. Die Spiegel-Affäre 1962 und der „Deutsche Herbst“ 1977 sind bekannte Beispiele.', 'Demokratie wurde durch Konflikte ___.', ['geprüft', 'herausgefordert']),
    fact('vergleich', 'Vergleich zur DDR?', 'Offene Gesellschaft gegen Diktatur mit Überwachung', ['Zwei Diktaturen mit verschiedenen Parteien', 'Zwei Demokratien mit verschiedener Wirtschaft', 'Freie Wahlen in der DDR, Einparteienstaat im Westen'], 'Systeme sollen verglichen und unterschieden werden.', 'Bundesrepublik und DDR entstanden 1949 unter entgegengesetzten politischen Vorzeichen. Zu prüfen sind etwa Wahlen, Pressefreiheit und der Schutz durch unabhängige Gerichte.', 'Im Vergleich zur DDR war die BRD ___.', ['demokratisch', 'offen']),
  ],
  pairs: [
    pair('p1', 'Grundgesetz', 'Verfassung der BRD', 'Grundrechte'),
    pair('p2', 'Wehrhafte Demokratie', 'Schutz vor Verfassungsfeinden', 'Lehren aus NS'),
    pair('p3', 'Rechtsstaat', 'Machtbindung an Recht', 'Unabhängige Gerichte'),
  ],
  trueFalse: [
    tf('t1', 'Die BRD baute eine wehrhafte parlamentarische Demokratie auf.', true, 'Grundgesetz und Rechtsstaat sind Fundament.', 'Grundgesetz und Rechtsstaat sind Fundament. Westbindung prägte. Der Vergleich zur DDR schärft den Blick.'),
  ],
}

const gk_lb3_ddr_diktatur: BioBank = {
  quelle: 'Wikipedia: Ministerium für Staatssicherheit',
  url: 'https://de.wikipedia.org/wiki/Ministerium_f%C3%BCr_Staatssicherheit',
  conceptPrefix: 'ge:gk:ddr-diktatur',
  facts: [
    fact('sed', 'SED-Herrschaft?', 'Führung einer Partei ohne freie Kontrolle', ['Wettbewerb mehrerer Parteien um Mehrheiten', 'Herrschaft eines frei gewählten Parlaments', 'Aufsicht unabhängiger Gerichte über die Partei'], 'Blockparteien ohne echte Opposition.', 'Blockparteien ohne echte Opposition. Die Einheitslisten der Nationalen Front ließen bei Wahlen keine echte Entscheidung zu.', 'Die SED beanspruchte die ___.', ['Führung', 'Macht']),
    fact('stasi', 'Was war die Stasi?', 'Ein Überwachungsapparat zur Machtsicherung', ['Ein unabhängiges Verfassungsgericht', 'Eine Beschwerdestelle für Bürgerrechte', 'Die reguläre Armee an der Grenze'], 'IM-System durchdrang Alltag.', 'IM-System durchdrang Alltag. Am Ende arbeiteten rund 90 000 Hauptamtliche und weit mehr Inoffizielle für das Ministerium.', 'Die Stasi diente der ___.', ['Überwachung', 'Sicherung']),
    fact('grenze', 'Grenze und Schießbefehl?', 'Abriegelung mit tödlicher Gewalt', ['Grenzschutz mit freier Ausreise', 'Zollkontrolle ohne Waffen', 'Sperre allein gegen Einreisende'], 'Maueropfer erinnern.', 'An die Getöteten erinnert heute unter anderem die Gedenkstätte an der Bernauer Straße. Der 18-jährige Peter Fechter verblutete 1962 an der Berliner Sperranlage.', 'Die Grenze wurde mit ___ gesichert.', ['Gewalt', 'Schießbefehl']),
    fact('wirtschaft', 'Planwirtschaft?', 'Zentrale Planung mit Versorgungsengpässen', ['Freier Wettbewerb privater Unternehmen', 'Soziale Marktwirtschaft mit Tarifpartnern', 'Selbstverwaltete Betriebe ohne Plan'], 'Mangelwirtschaft prägte Alltag.', 'Mangelwirtschaft prägte Alltag. Für ein Auto der Marke Trabant mussten Familien oft mehr als zehn Jahre warten.', 'Planwirtschaft führte oft zu ___.', ['Mangel', 'Engpässen']),
    fact('widerstand', 'Opposition?', 'Bürgerrechtler, Kirchenräume, Ausreiseanträge', ['Oppositionsfraktionen in der Volkskammer', 'Freie Verlage und unabhängige Gerichte', 'Zugelassene Gegenparteien bei jeder Wahl'], '1989 eskalierte Protest.', '1989 eskalierte Protest. Die Ausbürgerung Wolf Biermanns 1976 löste Proteste von Künstlern aus.', 'Opposition nutzte oft kirchliche ___.', ['Räume', 'Schutzräume']),
    fact('ideologie', 'Anspruch vs. Wirklichkeit?', 'Versprechen gegen Unfreiheit und Mangel', ['Freiheit und Wohlstand wie versprochen', 'Rechtsstaat und freie Wahlen im Alltag', 'Überfluss bei voller Reisefreiheit'], 'Legitimationskrise wuchs.', 'Legitimationskrise wuchs. Schon am 17. Juni 1953 hatte ein Volksaufstand die Führung erschüttert.', 'Zwischen Anspruch und ___ klaffte vieles.', ['Wirklichkeit', 'Alltag']),
    fact('1989', 'Zusammenbruch?', 'Massenprotest und unfähige Führung', ['Militärische Niederlage gegen den Westen', 'Sturz durch die Armee der DDR', 'Abwahl bei freien Wahlen 1986'], 'Friedliche Revolution.', 'Friedliche Revolution. Im Oktober 1989 musste Staats- und Parteichef Erich Honecker sein Amt aufgeben.', '1989 brach die SED-___ zusammen.', ['Herrschaft', 'Diktatur']),
    fact('aufarbeitung', 'Aufarbeitung?', 'Akten, Gedenken, demokratische Bildung', ['Aktenvernichtung und Schlussstrich', 'Erinnerung allein an soziale Leistungen', 'Verschluss aller Akten für die Betroffenen'], 'Opferperspektive zentral.', 'Opferperspektive zentral. Seit 1992 können Betroffene Einsicht in die über sie angelegten Unterlagen nehmen.', 'Aufarbeitung braucht Akten und ___.', ['Gedenken', 'Bildung']),
  ],
  pairs: [
    pair('p1', 'SED', 'Staatspartei', 'Führungsanspruch'),
    pair('p2', 'Stasi', 'Geheimpolizei der DDR', 'Überwachung'),
    pair('p3', 'Schießbefehl', 'Gewalt an der Grenze', 'Unfreiheit'),
  ],
  trueFalse: [
    tf('t1', 'Die DDR war eine SED-Diktatur mit Überwachung und Unfreiheit.', true, 'Anspruch und Alltag klafften auseinander.', 'Anspruch und Alltag klafften auseinander. Stasi und Grenze sicherten Macht. 1989 endete das System.'),
  ],
}

const gk_lb4_kollektive_sicherheit: BioBank = {
  quelle: 'Wikipedia: Kollektive Sicherheit',
  url: 'https://de.wikipedia.org/wiki/Kollektive_Sicherheit',
  conceptPrefix: 'ge:gk:kollektive-sicherheit',
  facts: [
    fact('begriff', 'Kollektive Sicherheit?', 'Staaten wehren Aggression gemeinsam ab', ['Jeder Staat schützt sich allein', 'Zwei Bündnisse halten sich in Schach', 'Ein neutraler Staat schlichtet allein'], 'Idee hinter Völkerbund und UNO.', 'Idee hinter Völkerbund und UNO. Ein Angriff auf ein Mitglied soll dabei als Sache aller gelten.', 'Kollektive Sicherheit meint gemeinsame Abwehr von ___.', ['Aggression']),
    fact('voelkerbund', 'Völkerbund Grenzen?', 'Gute Idee, aber schwach in der Durchsetzung', ['Starkes Heer, aber ohne eigene Versammlung', 'Alle Großmächte dabei, aber ohne Satzung', 'Erfolgreich bis 1945, dann überflüssig'], 'Mächtige fehlten oder blockierten.', 'Mächtige fehlten oder blockierten. Die Besetzung der Mandschurei 1931 und Abessiniens 1935 blieb weitgehend folgenlos.', 'Der Völkerbund blieb in der Durchsetzung ___.', ['schwach']),
    fact('uno', 'Welche Rolle hat die UNO?', 'Zentrale Organisation kollektiver Sicherheit', ['Militärbündnis der westlichen Staaten', 'Weltregierung über den Nationalstaaten', 'Handelsorganisation zur Senkung der Zölle'], 'Sicherheitsrat mit Vetomacht.', 'Sicherheitsrat mit Vetomacht. Die Gründungsurkunde wurde im Juni 1945 in San Francisco unterzeichnet.', 'Die UNO ist zentrale Organisation kollektiver ___.', ['Sicherheit']),
    fact('veto', 'Veto-Problem?', 'Ständige Mitglieder können Beschlüsse blockieren', ['Jeder Mitgliedstaat kann den Rat überstimmen', 'Die Generalversammlung hebt Beschlüsse auf', 'Der Generalsekretär entscheidet allein'], 'Reformdebatten dauern an.', 'Reformdebatten dauern an. Dieses Recht haben China, Frankreich, Großbritannien, Russland und die USA.', 'Vetos können Maßnahmen ___.', ['blockieren']),
    fact('frieden', 'Friedenssicherung Mittel?', 'Diplomatie, Sanktionen, Blauhelme', ['Eroberung, Teilung, Besatzung', 'Zensur, Verbote, Ausweisung', 'Schweigen, Abwarten, Rückzug'], 'Erfolge und Scheitern analysieren.', 'Erfolge und Scheitern analysieren. Das Massaker von Srebrenica 1995 zeigte die Grenzen eines schwachen Mandats.', 'Mittel der Friedenssicherung sind oft ___.', ['begrenzt']),
    fact('recht', 'Völkerrecht?', 'Regeln zwischen Staaten, schwer durchzusetzen', ['Gesetze eines Staates für alle anderen', 'Regeln, die ein Weltgericht stets durchsetzt', 'Absprachen ohne schriftliche Verträge'], 'Kriegsverbot und Menschenrechte.', 'Kriegsverbot und Menschenrechte. Der Internationale Strafgerichtshof in Den Haag arbeitet seit 2002.', 'Völkerrecht setzt Regeln zwischen ___.', ['Staaten']),
    fact('geschichte', 'Historische Linie?', 'Vom Völkerbund zur UNO nach zwei Kriegen', ['Von der UNO zum Völkerbund nach 1945', 'Vom Wiener Kongress direkt zur NATO', 'Vom Zollverein zum Sicherheitsrat'], 'Institutionen sind Antworten auf Katastrophen.', 'Institutionen sind Antworten auf Katastrophen. Anders als früher kann der Sicherheitsrat nun verbindliche Beschlüsse fassen.', 'Institutionen antworten auf Welt___.', ['kriege', 'katastrophen']),
    fact('urteil', 'Kritisches Urteil?', 'Hoher Anspruch, doch abhängig von Macht', ['Stets wirksam, unabhängig von Interessen', 'In keinem Konflikt von irgendeinem Nutzen', 'Frei vom Einfluss der Großmächte'], 'Chancen und Grenzen gehören zusammen.', 'Chancen und Grenzen gehören zusammen. Als Maßstab eignet sich der Vergleich zwischen den Zielen der Charta und einzelnen Konflikten.', 'Kollektive Sicherheit hat Chancen und ___.', ['Grenzen']),
  ],
  pairs: [
    pair('p1', 'Völkerbund', 'Nach WK1', 'Schwache Durchsetzung'),
    pair('p2', 'UNO', 'Nach 1945', 'Sicherheitsrat'),
    pair('p3', 'Veto', 'Blockade durch Großmächte', 'Strukturproblem'),
  ],
  trueFalse: [
    tf('t1', 'Kollektive Sicherheit sucht gemeinsame Abwehr von Aggression.', true, 'UNO folgt auf den schwachen Völkerbund.', 'UNO folgt auf den schwachen Völkerbund. Vetos begrenzen Handlung. Anspruch und Machtinteressen spannungsreich.'),
  ],
}

const gk_lb4_kaltkrieg_frieden: BioBank = {
  quelle: 'Wikipedia: Abschreckung',
  url: 'https://de.wikipedia.org/wiki/Abschreckung_(Politik)',
  conceptPrefix: 'ge:gk:kaltkrieg-frieden',
  facts: [
    fact('abschreckung', 'Nukleare Abschreckung?', 'Drohende Zerstörung soll Krieg verhindern', ['Vollständige Abrüstung soll Krieg verhindern', 'Ein Raketenschild soll jeden Treffer abwehren', 'Ein Erstschlag soll den Konflikt entscheiden'], 'Gleichgewicht des Schreckens.', 'Gleichgewicht des Schreckens. Beide Seiten hielten Waffen bereit, um auch nach einem ersten Schlag antworten zu können.', 'Abschreckung droht mit gegenseitiger ___.', ['Zerstörung']),
    fact('risiko', 'Risiko der Logik?', 'Fehlkalkulation und Eskalation bleiben möglich', ['Der Frieden ist damit vollständig gesichert', 'Waffen verlieren jede politische Bedeutung', 'Kleine Staaten können keinen Krieg mehr führen'], 'Kubakrise zeigt Gefahr.', 'Kubakrise zeigt Gefahr. 1983 meldete ein sowjetisches Frühwarnsystem fälschlich einen Raketenangriff.', 'Abschreckung bleibt ___.', ['riskant', 'gefährlich']),
    fact('entspannung', 'Entspannung und Abrüstung?', 'Verträge minderten die Risiken', ['Kein Vertrag kam je zustande', 'Alle Atomwaffen wurden bis 1975 vernichtet', 'Die Blöcke lösten sich um 1970 auf'], 'SALT/INF sind Beispiele.', 'SALT/INF sind Beispiele. Der Atomwaffensperrvertrag von 1968 sollte die Zahl der Atommächte begrenzen.', 'Abrüstungsverträge minderten ___.', ['Risiken', 'Spannungen']),
    fact('proxy', 'Stellvertreterkriege?', 'Lokale Kriege im Rahmen des Blockkonflikts', ['Direkte Kriege zwischen USA und UdSSR', 'Kriege, die allein die UNO führte', 'Handelskriege innerhalb eines Blocks'], 'Zivilbevölkerung litt.', 'Zivilbevölkerung litt. Vietnam, Angola und Afghanistan sind bekannte Schauplätze.', 'Stellvertreterkriege waren Teil des Kalten ___.', ['Kriegs']),
    fact('ksze', 'KSZE-Beitrag?', 'Dialog und Normen für Menschenrechte', ['Ein Militärbündnis gegen den Osten', 'Ein Boykott der Staaten des Ostblocks', 'Die Regelung der deutschen Einheit'], 'Helsinki-Effekte.', 'Die Zusagen von 1975 wirkten in den Ostblock hinein. Oppositionelle gründeten Helsinki-Gruppen, um die zugesagten Freiheiten einzufordern.', 'KSZE stärkte Dialog und ___.', ['Menschenrechte', 'Normen']),
    fact('ende', 'Friedensgewinn 1989/91?', 'Ende der Blöcke ohne großen Ost-West-Krieg', ['Ende der Blöcke durch einen Atomkrieg', 'Festigung beider Blöcke auf Dauer', 'Ende aller Kriege auf der Welt'], 'Neue Konflikte folgten anderswo.', 'Neue Konflikte folgten anderswo. Die Zerfallskriege in Jugoslawien begannen bereits 1991.', 'Das Ende des Kalten Kriegs war ein ___.', ['Friedensgewinn', 'Umbruch']),
    fact('lehren', 'Welche Lehren lassen sich ziehen?', 'Dialog, Rüstungskontrolle, Institutionen', ['Aufrüstung ohne jede Absprache', 'Abbruch der Kontakte bei Krisen', 'Verzicht auf internationale Verträge'], 'Gegenwartsbezug zu aktuellen Konflikten.', 'Verträge wie der INF-Vertrag von 1987 entstanden aus langen Verhandlungen. Nach 1962 richteten Washington und Moskau eine direkte Fernschreibverbindung ein.', 'Frieden braucht Kommunikation und ___.', ['Rüstungskontrolle', 'Institutionen']),
    fact('ambivalenz', 'Ambivalenz?', 'Sie bremste den großen Krieg und schuf Angst', ['Sie schuf Vertrauen und machte Waffen unnötig', 'Sie führte zum Weltkrieg und zur Abrüstung', 'Sie blieb ohne Wirkung auf die Menschen'], 'Chancen und Grenzen sind abzuwägen.', 'Ein direkter Krieg zwischen den Supermächten blieb aus, doch anderswo wurde gekämpft. Die großen Friedensdemonstrationen der frühen 1980er Jahre spiegeln diese Angst.', 'Abschreckung verhinderte Krieg und erzeugte ___.', ['Angst', 'Risiko']),
  ],
  pairs: [
    pair('p1', 'Abschreckung', 'Kriegsverhinderung durch Drohung', 'Nuklear'),
    pair('p2', 'Kubakrise', 'Eskalationsgefahr', '1962'),
    pair('p3', 'Rüstungskontrolle', 'Verträge zur Begrenzung', 'Entspannung'),
  ],
  trueFalse: [
    tf('t1', 'Im Kalten Krieg sicherte Abschreckung einen fragilen Frieden.', true, 'Risiken und Entspannung gehörten zusammen.', 'Risiken und Entspannung gehörten zusammen. Stellvertreterkriege tobten. 1989/91 endete die Blockkonfrontation.'),
  ],
}

const lk11_lb1_ordnungen: BioBank = {
  quelle: 'Wikipedia: Staatsform',
  url: 'https://de.wikipedia.org/wiki/Staatsform',
  conceptPrefix: 'ge:lk11:ordnungen',
  facts: [
    fact('vergleich', 'Ordnungsmodelle vergleichen?', 'Monarchie, Republik, Diktatur nach Macht und Teilhabe', ['Monarchie, Republik, Diktatur nach Größe und Bevölkerung', 'Staaten nach Wirtschaftszweigen und Handelsvolumen', 'Staaten nach Konfession und Sprache der Herrschenden'], 'Kriterien: Legitimation, Kontrolle, Rechte.', 'Kriterien: Legitimation, Kontrolle, Rechte. Aristoteles unterschied bereits in der Antike Verfassungen danach, wer herrscht und zu wessen Nutzen.', 'Vergleich nutzt Kriterien wie Macht und ___.', ['Teilhabe', 'Kontrolle']),
    fact('monarchie', 'Monarchie?', 'Herrschaft eines Monarchen, absolut oder begrenzt', ['Herrschaft eines auf Zeit gewählten Präsidenten', 'Herrschaft eines Monarchen, stets ohne Verfassung', 'Herrschaft gewählter Räte ohne Staatsoberhaupt'], 'Übergänge waren historisch fließend.', 'Übergänge waren historisch fließend. Großbritannien entwickelte sich schrittweise zu einer parlamentarischen Form.', 'Monarchien können absolut oder ___ sein.', ['konstitutionell']),
    fact('republik', 'Republik?', 'Ohne erbliches Staatsoberhaupt, Formen variieren', ['Stets mit direkter Abstimmung über alle Gesetze', 'Stets mit freien Wahlen und gesicherten Rechten', 'Mit erblichem Staatsoberhaupt und Parlament'], 'Weimar und BRD sind Beispiele.', 'Weimar und BRD sind Beispiele. Die römische Variante unterschied sich deutlich von heutigen Demokratien, weil viele ausgeschlossen waren.', 'Republiken verzichten auf erbliches ___.', ['Staatsoberhaupt', 'Königtum']),
    fact('diktatur', 'Diktatur?', 'Konzentrierte Macht ohne demokratische Kontrolle', ['Geteilte Macht mit unabhängigen Gerichten', 'Befristete Macht nach freien Wahlen', 'Ererbte Macht, gebunden an eine Verfassung'], 'Terror und Propaganda häufig.', 'Terror und Propaganda häufig. Die Opposition wird unterdrückt, und Gerichte verlieren ihre Unabhängigkeit.', 'Diktaturen konzentrieren ___ ohne Kontrolle.', ['Macht']),
    fact('legitimation', 'Legitimation?', 'Die Begründung, warum Herrschaft gelten soll', ['Die Mittel, mit denen Gesetze vollstreckt werden', 'Die Verteilung der Ämter nach einer Wahl', 'Die Anerkennung eines Staates durch Nachbarn'], 'Ideen wandeln sich.', 'Was als rechtmäßig gilt, verändert sich im Lauf der Zeit. Max Weber unterschied traditionale, charismatische und rationale Herrschaft.', 'Legitimation begründet ___.', ['Herrschaft']),
    fact('wandel', 'Historischer Wandel?', 'Von ständischer zu moderner Teilhabe', ['Von moderner Teilhabe zurück zu Ständen', 'Kein Wandel seit der Frühen Neuzeit', 'Ein plötzlicher Sprung ohne Konflikte'], 'Revolutionen und Reformen.', 'Revolutionen und Reformen. 1789 ersetzte die französische Nationalversammlung die Vertretung nach Ständen.', 'Ordnungen wandeln sich durch Reform und ___.', ['Revolution']),
    fact('messung', 'Wie vergleichen?', 'An Institutionen, Rechten und Praxis', ['An den Namen, die Staaten sich selbst geben', 'Allein am Wortlaut ihrer Verfassungen', 'An Fläche, Bevölkerung und Heeresstärke'], 'Anspruch und Wirklichkeit prüfen.', 'Anspruch und Wirklichkeit prüfen. Dieselben Kriterien sollten an alle untersuchten Fälle angelegt werden.', 'Vergleich prüft Institutionen und ___.', ['Praxis', 'Rechte']),
    fact('urteil', 'Normatives Urteil?', 'Maßstäbe wie Menschenrechte offenlegen', ['Maßstäbe verschweigen, um neutral zu wirken', 'Maßstäbe der untersuchten Herrscher übernehmen', 'Den Erfolg eines Systems als Maßstab setzen'], 'Transparenz der Kriterien.', 'Transparenz der Kriterien. Zeitgenössische Vorstellungen sollten dabei von heutigen Wertungen unterschieden werden.', 'Urteile brauchen offengelegte ___.', ['Maßstäbe', 'Kriterien']),
  ],
  pairs: [
    pair('p1', 'Monarchie', 'Herrschaft eines Monarchen', 'Variantenreich'),
    pair('p2', 'Diktatur', 'Machtkonzentration', 'Ohne Kontrolle'),
    pair('p3', 'Legitimation', 'Begründung von Herrschaft', 'Historisch wandelbar'),
  ],
  trueFalse: [
    tf('t1', 'Politische Ordnungen lassen sich nach Macht und Teilhabe vergleichen.', true, 'Anspruch und Praxis sind zu trennen.', 'Anspruch und Praxis sind zu trennen. Legitimation wandelt sich. Demokratie und Rechte sind Maßstäbe.'),
  ],
}

const lk11_lb1_partizipation: BioBank = {
  quelle: 'Wikipedia: Politische Partizipation',
  url: 'https://de.wikipedia.org/wiki/Politische_Partizipation',
  conceptPrefix: 'ge:lk11:partizipation-wege',
  facts: [
    fact('wege', 'Wege der Teilhabe?', 'Wahlen, Protest, Vereine, Öffentlichkeit', ['Erbfolge, Ernennung, Ämterkauf, Hofdienst', 'Zensur, Verbot, Überwachung, Haft', 'Steuern, Wehrdienst, Frondienst, Zoll'], 'Formen erweiterten sich historisch.', 'Formen erweiterten sich historisch. Auch Petitionen und Flugschriften gehörten im 19. Jahrhundert dazu.', 'Teilhabe umfasst Wahlen und ___.', ['Protest', 'Öffentlichkeit']),
    fact('grenzen', 'Grenzen der Teilhabe?', 'Rechtliche Ausschlüsse und praktische Hürden', ['Allein technische Probleme beim Auszählen', 'Ausschlüsse, die es nur in Diktaturen gab', 'Hürden, die seit 1848 vollständig entfallen sind'], 'Klasse, Geschlecht, Herkunft.', 'Klasse, Geschlecht, Herkunft. In der Schweiz erhielten Frauen das Stimmrecht auf Bundesebene erst 1971.', 'Teilhabe war historisch oft ___.', ['begrenzt', 'ausschließlich']),
    fact('protest', 'Protest als Partizipation?', 'Widerspruch kann Politik verändern', ['Wirkung hat allein der Gang zur Wahl', 'Protest gilt rechtlich als Straftat', 'Protest bleibt eine private Angelegenheit'], '1848 und 1989 als Beispiele.', '1848 und 1989 als Beispiele. Montagsdemonstrationen im Herbst 1989 trugen zum Ende der SED-Herrschaft bei.', 'Protest kann politische ___ verändern.', ['Entscheidungen', 'Politik']),
    fact('zivil', 'Zivilgesellschaft?', 'Engagement jenseits von Staat und Markt', ['Die Verwaltung mit ihren Behörden', 'Die Unternehmen eines Landes am Markt', 'Die Gesamtheit aller Parlamente'], 'Vereine und Initiativen.', 'Vereine und Initiativen. Gewerkschaften, Kirchengemeinden und Bürgerinitiativen sind typische Träger.', 'Zivilgesellschaft engagiert sich jenseits von ___.', ['Staat', 'Markt']),
    fact('medien', 'Medienrolle?', 'Sie stellen Öffentlichkeit her, auch manipulativ', ['Sie spiegeln die Wirklichkeit stets neutral', 'Sie bleiben ohne Einfluss auf die Politik', 'Sie dienen in Demokratien allein der Regierung'], 'Pressefreiheit umkämpft.', 'Pressefreiheit umkämpft. Die Zensur der Karlsbader Beschlüsse traf besonders Zeitungen und Flugschriften.', 'Medien können Öffentlichkeit ___ und manipulieren.', ['herstellen']),
    fact('inklusion', 'Inklusionskämpfe?', 'Frauen, Arbeiter und Minderheiten forderten Rechte', ['Regierungen gewährten Rechte stets ohne Druck', 'Rechte erhielten zuerst die Ärmsten im Staat', 'Der Adel erkämpfte Rechte für alle Gruppen'], 'Lange Zeiträume.', 'Viele Rechte wurden erst nach Jahrzehnten erstritten. Olympe de Gouges forderte schon 1791 gleiche Rechte für Bürgerinnen.', 'Rechte wurden oft ___ erkämpft.', ['erkämpft', 'erstritten']),
    fact('demokratie', 'Demokratiequalität?', 'Neben Wahlen zählen Rechte, Kontrolle, Vielfalt', ['Allein die regelmäßige Wahl macht sie aus', 'Allein die Höhe der Wahlbeteiligung zählt', 'Der Wille der Mehrheit darf alle Rechte aufheben'], 'Wehrhaftigkeit zählt.', 'Wehrhaftigkeit zählt. Unabhängige Gerichte und eine freie Presse begrenzen die Regierenden auch zwischen den Abstimmungen.', 'Demokratie braucht Rechte und ___.', ['Kontrolle', 'Pluralität']),
    fact('gegenwart', 'Aktuelle Herausforderung?', 'Teilhabe gegen Demokratiefeindschaft sichern', ['Teilhabe auf wenige Fachleute beschränken', 'Teilhabe gilt als dauerhaft gesichert', 'Teilhabe durch Gehorsam gegenüber Ämtern ersetzen'], 'Bildung und Engagement.', 'Bildung und Engagement. Desinformation in sozialen Netzwerken und Drohungen gegen Mandatsträger werden derzeit diskutiert.', 'Demokratie braucht gegenwärtige ___.', ['Teilnahme', 'Verteidigung']),
  ],
  pairs: [
    pair('p1', 'Protest', 'Öffentlicher Widerspruch', 'Kann Politik ändern'),
    pair('p2', 'Zivilgesellschaft', 'Engagement jenseits Staat/Markt', 'Vereine'),
    pair('p3', 'Pressefreiheit', 'Bedingung öffentlicher Kontrolle', 'Umkämpft'),
  ],
  trueFalse: [
    tf('t1', 'Politische Teilhabe hat viele Wege und historische Grenzen.', true, 'Rechte wurden oft erkämpft.', 'Rechte wurden oft erkämpft. Protest und Öffentlichkeit zählen. Demokratiequalität geht über den Wahlakt hinaus.'),
  ],
}

const lk11_lb2_industrialisierung: BioBank = {
  quelle: 'Wikipedia: Industrielle Revolution',
  url: 'https://de.wikipedia.org/wiki/Industrielle_Revolution',
  conceptPrefix: 'ge:lk11:ind-global',
  facts: [
    fact('global', 'Industrialisierung global?', 'Ungleichzeitig, mit Zentren und Peripherien', ['Überall gleichzeitig und im selben Tempo', 'Auf England beschränkt bis zum Jahr 1945', 'Von den Kolonien ausgehend nach Europa'], 'Transfer von Technik und Kapital.', 'Transfer von Technik und Kapital. Großbritannien begann früh, Japan holte seit der Meiji-Zeit ab 1868 rasch auf.', 'Industrialisierung verlief ___.', ['ungleichzeitig', 'global vernetzt']),
    fact('technik', 'Technologietransfer?', 'Ideen und Maschinen wanderten über Grenzen', ['Jedes Land erfand seine Technik ganz allein', 'Ausfuhrverbote verhinderten jede Weitergabe', 'Technik gelangte erst nach 1945 ins Ausland'], 'Konkurrenz trieb Übernahme.', 'Konkurrenz trieb Übernahme. Britische Ausfuhrverbote für Maschinen konnten die Verbreitung nicht dauerhaft aufhalten.', 'Technik wurde zwischen Regionen ___.', ['transferiert', 'übernommen']),
    fact('weltmarkt', 'Weltmarkt?', 'Rohstoffe, Absatz und Abhängigkeiten', ['Nationale Selbstversorgung ohne Handel', 'Gleiche Preise und Chancen für alle Regionen', 'Handel allein zwischen Industriestaaten'], 'Kolonialismus verknüpft.', 'Kolonialismus verknüpft. Baumwolle aus den US-Südstaaten, lange von Versklavten geerntet, speiste europäische Spinnereien.', 'Weltmarkt schuf ___ und Abhängigkeiten.', ['Verflechtungen', 'Handel']),
    fact('arbeit', 'Fabrik und Arbeit?', 'Lohnarbeit mit neuer Disziplin vielerorts', ['Rückgang der Lohnarbeit in allen Industrien', 'Freie Zeiteinteilung an den Maschinen', 'Fabriksystem als rein englische Erscheinung'], 'Migration folgte.', 'Fabrikarbeit zog Menschen über weite Entfernungen an. Millionen Menschen aus Europa wanderten im 19. Jahrhundert nach Amerika aus.', 'Fabrikarbeit prägte neue ___.', ['Disziplin', 'Lohnarbeit']),
    fact('ungleich', 'Ungleichheit?', 'Es entstanden Gewinner- und Verliererregionen', ['Alle Regionen gewannen im gleichen Maß', 'Die Unterschiede zwischen Regionen verschwanden', 'Vor allem die Rohstoffländer wurden am reichsten'], 'Imperiale Strukturen.', 'Imperiale Strukturen. In Indien geriet das traditionelle Textilhandwerk durch Importe unter schweren Druck.', 'Industrialisierung erzeugte globale ___.', ['Ungleichheit']),
    fact('umwelt', 'Umweltfolgen international?', 'Ressourcenverbrauch und Emissionen wuchsen', ['Der Verbrauch an Rohstoffen ging zurück', 'Die Folgen blieben ganz auf England begrenzt', 'Frühe Umweltgesetze stoppten die Belastung'], 'Heute Klimadebatte.', 'Kohle, später Öl und Gas lieferten die Energie für dieses Wachstum. Der Kohlendioxidgehalt der Atmosphäre ist seit dem 18. Jahrhundert deutlich gestiegen.', 'Industrie steigerte Ressourcen___ und Emissionen.', ['verbrauch']),
    fact('vergleich', 'Vergleich England–DE–Welt?', 'Verschiedene Wege und Geschwindigkeiten', ['Ein einheitlicher Weg in derselben Reihenfolge', 'Gleicher Beginn in allen Ländern um 1760', 'Genaue Kopie des englischen Modells überall'], 'Der Blick ist international und vergleichend.', 'Kapital, Rohstoffe und staatliche Eingriffe spielten je nach Land eine andere Rolle. Spätstarter konnten erprobte Techniken übernehmen und mit Banken und Staat gezielt fördern.', 'Pfade der Industrialisierung waren ___.', ['unterschiedlich']),
    fact('folgen', 'Politische Folgen global?', 'Arbeiterbewegung, Imperialismus, Migration', ['Stärkung der Zünfte und Grundherrschaft', 'Ende aller Rivalitäten zwischen den Mächten', 'Rückgang von Parteien und Verbänden'], 'Weltgeschichte veränderte sich.', 'Weltgeschichte veränderte sich. 1864 wurde in London die Internationale Arbeiterassoziation gegründet.', 'Folgen waren u. a. Imperialismus und ___.', ['Migration', 'Arbeiterbewegung']),
  ],
  pairs: [
    pair('p1', 'Weltmarkt', 'Globale Handelsverflechtung', 'Rohstoffe und Absatz'),
    pair('p2', 'Technologietransfer', 'Wanderung von Innovationen', 'Konkurrenz'),
    pair('p3', 'Peripherie', 'Abhängige Regionen', 'Ungleichheit'),
  ],
  trueFalse: [
    tf('t1', 'Industrialisierung war ein ungleicher globaler Prozess.', true, 'Weltmarkt und Transfer prägten ihn.', 'Weltmarkt und Transfer prägten ihn. Ungleichheit wuchs. Politische Folgen waren international.'),
  ],
}

const lk11_lb2_folgen: BioBank = {
  quelle: 'Wikipedia: Arbeiterbewegung',
  url: 'https://de.wikipedia.org/wiki/Arbeiterbewegung',
  conceptPrefix: 'ge:lk11:ind-folgen',
  facts: [
    fact('arbeiter', 'Arbeiterbewegung?', 'Organisation für Lohn, Rechte und Politik', ['Zusammenschluss der Unternehmer gegen Löhne', 'Rückkehr zu den Regeln der Handwerkszünfte', 'Staatliche Behörde zur Aufsicht über Fabriken'], 'Gewerkschaften und Parteien.', 'Gewerkschaften und Parteien. Die Erste Internationale und der 1. Mai als Kampftag zeigen die grenzüberschreitende Vernetzung.', 'Arbeiter organisierten sich für ___.', ['Rechte', 'Lohn']),
    fact('migration', 'Migration?', 'Menschen folgten der Arbeit und flohen vor Not', ['Die Bevölkerung blieb weithin an ihrem Ort', 'Vor allem Wohlhabende zogen in die Fabrikstädte', 'Die Wanderung führte überwiegend aufs Land'], 'Städte wuchsen.', 'Ganze Familien verließen ihre Heimatregion, um Lohnarbeit zu finden. Viele Polen zogen aus den preußischen Ostprovinzen ins Ruhrgebiet.', 'Industrialisierung löste ___ aus.', ['Migration', 'Wanderung']),
    fact('imperialismus', 'Link zu Imperialismus?', 'Industriemächte suchten Märkte und Rohstoffe', ['Industriemächte verzichteten auf fremde Märkte', 'Die Expansion endete mit der Industrialisierung', 'Kolonien waren die ersten Industriezentren'], 'Konkurrenz global.', 'Europäische Mächte wetteiferten weltweit um Einflussgebiete. Kautschuk, Kupfer und Baumwolle wurden oft unter Zwang gewonnen.', 'Industriemächte suchten Märkte und ___.', ['Rohstoffe', 'Kolonien']),
    fact('sozial', 'Soziale Konflikte?', 'Streiks, Armut und Kämpfe um Reformen', ['Einigkeit zwischen Arbeit und Kapital', 'Konflikte allein zwischen Adelsfamilien', 'Glaubenskriege zwischen den Konfessionen'], 'Staat reagierte unterschiedlich.', 'Staat reagierte unterschiedlich. Der Streik der Textilarbeiter in Crimmitschau 1903/04 wurde weit über Sachsen hinaus beachtet.', 'Soziale Konflikte äußerten sich in ___.', ['Streiks', 'Protest']),
    fact('geschlecht', 'Geschlechterfolgen?', 'Frauenarbeit und spätere Kämpfe um Rechte', ['Rückzug aller Frauen aus der Erwerbsarbeit', 'Sofort gleiche Löhne für Männer und Frauen', 'Volles Wahlrecht für Frauen seit 1848'], 'Doppelbelastung.', 'Neben der Lohnarbeit blieb der Haushalt meist an den Frauen hängen. Clara Zetkin trat für die Gleichberechtigung arbeitender Frauen ein.', 'Frauenarbeit prägte die industrielle ___.', ['Gesellschaft', 'Arbeitswelt']),
    fact('politik', 'Politische Ordnungen?', 'Druck auf Verfassung, Sozialpolitik, Parteien', ['Stärkung der Stände und ihrer Vorrechte', 'Rückzug des Staates aus der Gesetzgebung', 'Ende der Debatten über das Wahlrecht'], 'Sozialgesetze folgten.', 'Sozialgesetze folgten. In Großbritannien forderten die Chartisten ab 1838 ein breiteres Wahlrecht.', 'Industrialisierung erzeugte politischen ___.', ['Druck', 'Wandel']),
    fact('kultur', 'Alltagskultur?', 'Neues Zeitgefühl, Konsum und Milieus', ['Fortbestand der ländlichen Lebensweise', 'Angleichung aller Klassen in ihrer Freizeit', 'Höfische Kultur als Vorbild der Arbeiter'], 'Vereine und Freizeit.', 'Vereine und Freizeit. Arbeitersportvereine und Konsumgenossenschaften boten eigene Angebote.', 'Alltagskultur prägte neue ___.', ['Milieus', 'Konsumformen']),
    fact('ambivalenz', 'Ambivalenz der Folgen?', 'Chancen auf Wohlstand und Ausbeutung zugleich', ['Wohlstand für alle ohne soziale Kosten', 'Verelendung ohne jeden Zuwachs an Gütern', 'Folgen allein für die Wirtschaft, nicht sozial'], 'Technik und Fortschritt haben oft ein Doppelgesicht.', 'Technik und Fortschritt haben oft ein Doppelgesicht. Höhere Lebenserwartung steht neben gesundheitlichen Schäden durch Arbeit und Umwelt.', 'Folgen zeigen Chancen und ___.', ['Ausbeutung', 'Kosten']),
  ],
  pairs: [
    pair('p1', 'Arbeiterbewegung', 'Organisation der Lohnabhängigen', 'Rechte und Politik'),
    pair('p2', 'Migration', 'Wanderung zur Arbeit', 'Urbanisierung'),
    pair('p3', 'Imperialismus', 'Globale Expansion', 'Rohstoffe und Märkte'),
  ],
  trueFalse: [
    tf('t1', 'Industrialisierung erzeugte soziale, politische und globale Folgen.', true, 'Arbeiterbewegung und Imperialismus gehören dazu.', 'Arbeiterbewegung und Imperialismus gehören dazu. Migration und Konflikte folgten. Ambivalenz bleibt.'),
  ],
}

const lk12_lb1_kriegsursachen: BioBank = {
  quelle: 'Wikipedia: Kriegsursache',
  url: 'https://de.wikipedia.org/wiki/Kriegsursache',
  conceptPrefix: 'ge:lk12:kriegsursachen',
  facts: [
    fact('ursachen', 'Kriegsursachen analysieren?', 'Strukturelle und situative Faktoren trennen', ['Den letzten Anlass als Ursache setzen', 'Schuld allein nach dem Kriegsausgang verteilen', 'Allein die Erklärungen der Sieger übernehmen'], 'Bündnisse, Interessen, Ideologien.', 'Bündnisse, Interessen, Ideologien. Schon Thukydides trennte beim Peloponnesischen Krieg den Anlass von tieferen Gründen.', 'Analyse unterscheidet strukturelle und ___ Faktoren.', ['situative']),
    fact('frieden', 'Friedensordnungen?', 'Verträge und Institutionen nach Kriegen', ['Waffenruhen ohne jede weitere Regelung', 'Militärbündnisse zur Vorbereitung von Kriegen', 'Zollabkommen zwischen Handelspartnern'], 'Westfalen, Wien, Versailles, 1945.', 'Westfalen, Wien, Versailles, 1945. Die Regelungen von 1648 und 1815 bezogen auch Unterlegene in eine Ordnung ein.', 'Nach Kriegen entstehen oft Friedens___.', ['ordnungen', 'verträge']),
    fact('versagen', 'Versagen von Ordnungen?', 'Schwache Durchsetzung und offene Konflikte', ['Zu starke Mittel gegen jeden Vertragsbruch', 'Völlige Zufriedenheit aller Beteiligten', 'Fehlen jeder schriftlichen Vereinbarung'], '1919 und Appeasement als Fälle.', '1919 und Appeasement als Fälle. Der Völkerbund verfügte über keine eigenen Truppen.', 'Ordnungen scheitern an Durchsetzung und ___.', ['Konflikten', 'Revision']),
    fact('sicherheit', 'Sicherheitsdilemmata?', 'Rüstung aus Furcht erzeugt Gegenrüstung', ['Rüstung einer Seite schafft bei beiden Vertrauen', 'Abrüstung einer Seite zwingt andere zum Angriff', 'Bündnisse beseitigen die Furcht vor Angriffen'], 'Vor 1914 und im Kalten Krieg.', 'Vor 1914 und im Kalten Krieg. Weil Absichten anderer unsicher sind, wirken auch Schutzmaßnahmen leicht bedrohlich.', 'Sicherheitsdilemmata treiben ___.', ['Aufrüstung', 'Misstrauen']),
    fact('ideologie', 'Ideologien?', 'Feindbilder und Heilsversprechen eskalieren', ['Sie bleiben ohne Einfluss auf Entscheidungen', 'Sie wirken stets in Richtung Ausgleich', 'Sie spielten nur in antiken Kriegen eine Rolle'], 'Nationalismus, Rassismus, Revolution.', 'Nationalismus, Rassismus, Revolution. Sie können Gegner entmenschlichen und Kompromisse als Verrat erscheinen lassen.', 'Ideologien können Konflikte ___.', ['eskalieren', 'antrieben']),
    fact('lernen', 'Historisches Lernen?', 'Muster erkennen ohne falsche Gleichsetzung', ['Frühere Fälle eins zu eins auf heute übertragen', 'Jedes Ereignis für völlig unvergleichbar halten', 'Jahreszahlen sammeln, ohne sie zu deuten'], 'Analogien vorsichtig nutzen.', 'Analogien vorsichtig nutzen. Zu jedem Vergleich gehört die Frage, worin sich die Fälle unterscheiden.', 'Lernen heißt Muster ___ prüfen.', ['vorsichtig', 'kritisch']),
    fact('akteure', 'Welche Akteure sind zu beachten?', 'Staaten, Militärs, Bewegungen, Wirtschaft', ['Allein die Staatsoberhäupter der Mächte', 'Allein die Generalstäbe der Armeen', 'Allein die großen Banken und Konzerne'], 'Verantwortung differenziert.', 'Verantwortung differenziert. Auch Medien und öffentliche Stimmungen können Entscheidungen beeinflussen.', 'Mehrere ___ tragen Verantwortung.', ['Akteure']),
    fact('praevention', 'Prävention?', 'Diplomatie und Recht frühzeitig nutzen', ['Gespräche erst nach Kriegsbeginn aufnehmen', 'Allein auf höchste Rüstung setzen', 'Krisen abwarten, bis sie sich selbst lösen'], 'Gegenwartsbezug.', 'Die KSZE zeigte seit 1975, wie Gesprächsforen Spannungen mindern können. Frühwarnsysteme und Vermittlung durch Dritte gehören zu den heutigen Instrumenten.', 'Prävention braucht Diplomatie und ___.', ['Institutionen', 'Recht']),
  ],
  pairs: [
    pair('p1', 'Sicherheitsdilemma', 'Aufrüstung aus Furcht', 'Eskalationsgefahr'),
    pair('p2', 'Friedensordnung', 'Nachkriegsregelung', 'Fragil'),
    pair('p3', 'Prävention', 'Frühe Krisenbearbeitung', 'Diplomatie'),
  ],
  trueFalse: [
    tf('t1', 'Kriegsursachen sind strukturell und situativ zu analysieren.', true, 'Friedensordnungen können scheitern.', 'Friedensordnungen können scheitern. Sicherheitsdilemmata eskalieren. Prävention braucht Institutionen.'),
  ],
}

const lk12_lb1_institutionen: BioBank = {
  quelle: 'Wikipedia: Vereinte Nationen',
  url: 'https://de.wikipedia.org/wiki/Vereinte_Nationen',
  conceptPrefix: 'ge:lk12:institutionen',
  facts: [
    fact('uno', 'UNO-Rolle?', 'Forum und Werkzeug zur Konfliktbearbeitung', ['Weltregierung mit eigener Befehlsgewalt', 'Militärbündnis gegen einzelne Mächte', 'Sonderbank zur Finanzierung von Kriegen'], 'Charta verbietet Angriffskrieg prinzipiell.', 'Charta verbietet Angriffskrieg prinzipiell. Die Generalversammlung zählt inzwischen 193 Mitgliedstaaten.', 'Die UNO dient internationaler ___.', ['Konfliktbearbeitung', 'Zusammenarbeit']),
    fact('diplomatie', 'Diplomatie?', 'Verhandeln an Stelle sofortiger Gewalt', ['Drohen mit Fristen an Stelle von Gesprächen', 'Abbruch der Beziehungen im Konfliktfall', 'Entscheidung eines Streits durch ein Gericht'], 'Kanäle und Kompromisse.', 'Kanäle und Kompromisse. Das Wiener Übereinkommen über diplomatische Beziehungen von 1961 schützt Botschaften und ihr Personal.', 'Diplomatie setzt auf ___.', ['Verhandeln', 'Kompromiss']),
    fact('abruestung', 'Abrüstung?', 'Begrenzung von Arsenalen durch Verträge', ['Ausbau von Arsenalen durch Bündnisse', 'Verlegung der Waffen in andere Länder', 'Geheimhaltung der Bestände vor den Partnern'], 'Kontrolle und Vertrauen nötig.', 'Kontrolle und Vertrauen nötig. Das Chemiewaffenübereinkommen trat 1997 in Kraft und sieht Inspektionen vor.', 'Abrüstung braucht Verträge und ___.', ['Kontrolle', 'Vertrauen']),
    fact('grenzen', 'Grenzen von Institutionen?', 'Sie hängen von Macht und Willen der Staaten ab', ['Sie setzen Beschlüsse mit eigenem Heer durch', 'Sie handeln unabhängig von ihren Mitgliedern', 'Sie bleiben in jedem Konflikt ohne Nutzen'], 'Reformdebatten.', 'Über eine Reform des Sicherheitsrats wird seit Jahrzehnten gestritten. Ohne eigene Streitkräfte ist die Weltorganisation auf Beiträge der Staaten angewiesen.', 'Wirksamkeit hängt vom ___ der Mitglieder ab.', ['Willen', 'Machtkalkül']),
    fact('regional', 'Regionale Organisationen?', 'Sie ergänzen die globalen Strukturen', ['Sie ersetzen die Vereinten Nationen', 'Sie dürfen nur Handelsfragen regeln', 'Sie heben das Völkerrecht regional auf'], 'Arbeitsteilung.', 'Kapitel VIII der UN-Charta sieht Zusammenschlüsse in den Weltregionen ausdrücklich vor. Die Afrikanische Union und die NATO haben jeweils eigene Aufgaben und Verfahren.', 'Regionale Organisationen ___ globale Strukturen.', ['ergänzen']),
    fact('recht', 'Völkerrechtliche Normen?', 'Gewaltverbot, Menschenrechte, Kriegsrecht', ['Fehderecht, Beuterecht, Strandrecht', 'Zollrecht, Patentrecht, Steuerrecht', 'Führerprinzip, Lebensraum, Blockbefehl'], 'Durchsetzung lückenhaft.', 'Durchsetzung lückenhaft. Die Genfer Konventionen von 1949 schützen Verwundete, Gefangene und Zivilpersonen.', 'Völkerrecht setzt internationale ___.', ['Normen', 'Regeln']),
    fact('fall', 'Fallbezug?', 'Erfolge und Scheitern an Fällen prüfen', ['Theorien ohne Blick auf Konflikte vertreten', 'Allein die Selbstdarstellung der Organe übernehmen', 'Allein die Zahl der Beschlüsse auszählen'], 'Das Thema ist problemorientiert zu bearbeiten.', 'Die Vermittlung beim Friedensschluss in Mosambik 1992 gilt als Erfolg. Ruanda 1994 und Osttimor 1999 eignen sich für einen Vergleich.', 'Urteil braucht konkrete ___.', ['Fälle', 'Konflikte']),
    fact('frieden', 'Dauerhafter Frieden?', 'Ein Prozess aus Institutionen und Ausgleich', ['Ein Zustand, den ein Vertrag für immer sichert', 'Die Vorherrschaft der stärksten Militärmacht', 'Eine Folge wirtschaftlichen Wachstums allein'], 'Mehrdimensional.', 'Verträge allein reichen ohne Rückhalt in der Bevölkerung selten aus. Die deutsch-französische Aussöhnung seit dem Élysée-Vertrag von 1963 ist ein oft genanntes Beispiel.', 'Frieden ist ein ___ aus vielen Faktoren.', ['Prozess']),
  ],
  pairs: [
    pair('p1', 'UNO', 'Globale Organisation', 'Konfliktbearbeitung'),
    pair('p2', 'Abrüstung', 'Vertragsbegrenzung von Waffen', 'Vertrauen'),
    pair('p3', 'Völkerrecht', 'Internationale Normen', 'Lückenhafte Durchsetzung'),
  ],
  trueFalse: [
    tf('t1', 'Internationale Institutionen helfen bei Konfliktlösung – mit Grenzen.', true, 'Wirksamkeit hängt vom Willen der Mächte ab.', 'Wirksamkeit hängt vom Willen der Mächte ab. Diplomatie und Abrüstung zählen. Frieden ist ein Prozess.'),
  ],
}

const lk12_lb2_erinnerung: BioBank = {
  quelle: 'Wikipedia: Erinnerungskultur',
  url: 'https://de.wikipedia.org/wiki/Erinnerungskultur',
  conceptPrefix: 'ge:lk12:erinnerung',
  facts: [
    fact('begriff', 'Erinnerungskultur?', 'Öffentliche Formen des Gedenkens und Deutens', ['Private Erinnerungen, die niemand teilt', 'Die Lagerung von Akten in den Archiven', 'Die fachliche Methode der Altertumsforschung'], 'Denkmäler, Gedenktage, Medien.', 'Denkmäler, Gedenktage, Medien. Aleida und Jan Assmann unterscheiden das kommunikative vom kulturellen Gedächtnis.', 'Erinnerungskultur meint öffentliche Formen des ___.', ['Gedenkens', 'Deutens']),
    fact('denkmal', 'Denkmäler?', 'Träger von Deutungen der Vergangenheit', ['Neutrale Abbilder ohne jede Aussage', 'Zeugnisse allein über die dargestellte Zeit', 'Unveränderliche Urteile der Wissenschaft'], 'Umstritten und wandelbar.', 'Umstritten und wandelbar. Die Proteste gegen Kolonialdenkmäler, besonders im Jahr 2020, zeigen diese Debatten.', 'Denkmäler tragen ___ von Geschichte.', ['Deutungen', 'Botschaften']),
    fact('konflikt', 'Erinnerungskonflikte?', 'Gruppen streiten um die Deutungsmacht', ['Alle Gruppen sind sich über Deutungen einig', 'Forschende verbieten abweichende Ansichten', 'Gestritten wird allein über Jahreszahlen'], 'Opfer- und Täterperspektiven.', 'Opfer- und Täterperspektiven. Der Historikerstreit von 1986 ist ein bekanntes Beispiel aus der Bundesrepublik.', 'Erinnerung ist oft ___.', ['umkämpft', 'konfliktträchtig']),
    fact('medien', 'Medien und Geschichte?', 'Filme und Netz prägen Geschichtsbilder', ['Allein Schulbücher formen Geschichtsbilder', 'Filme bilden Vergangenheit stets getreu ab', 'Medien bleiben für Erinnerung ohne Bedeutung'], 'Kritikfähigkeit nötig.', 'Kritikfähigkeit nötig. Spielfilme verdichten und dramatisieren, weshalb ein Abgleich mit Quellen sinnvoll ist.', 'Medien prägen historische ___.', ['Bilder', 'Deutungen']),
    fact('opfer', 'Opfergedenken?', 'Würdigung ohne Instrumentalisierung', ['Nutzung der Opfer für Tagespolitik', 'Schweigen, um Konflikte zu vermeiden', 'Gedenken an eine einzige Gruppe allein'], 'Ethik der Erinnerung.', 'Ethik der Erinnerung. Die „Stolpersteine“ von Gunter Demnig nennen einzelne Namen vor früheren Wohnorten.', 'Gedenken soll Opfer ___ ohne Missbrauch.', ['würdigen']),
    fact('schule', 'Schule und Erinnerung?', 'Bildung gegen Mythen und Hass', ['Vermittlung eines vorgeschriebenen Stolzes', 'Lernen von Daten ohne jede Deutung', 'Verzicht auf strittige Kapitel der Geschichte'], 'Multiperspektivität.', 'Im Unterricht sollen Lernende nicht überwältigt werden. Der Beutelsbacher Konsens von 1976 verlangt, Kontroverses auch kontrovers darzustellen.', 'Schule stärkt gegen Mythen und ___.', ['Hass', 'Vereinfachung']),
    fact('wandel', 'Wandel der Erinnerung?', 'Deutungen ändern sich mit Zeit und Politik', ['Einmal gefundene Deutungen gelten für immer', 'Allein neue Funde verändern das Gedenken', 'Jede Generation übernimmt das alte Bild'], 'Neue Quellen und Debatten.', 'Neue Quellen und Debatten. Die Ausstellung zu den Verbrechen der Wehrmacht löste in den 1990er Jahren heftige Diskussionen aus.', 'Erinnerung wandelt sich mit ___.', ['Generationen', 'Politik']),
    fact('verantwortung', 'Verantwortung?', 'Demokratien gestalten Erinnerung bewusst', ['Erinnerung entsteht ohne jedes Zutun', 'Allein die Regierung legt das Gedenken fest', 'Verantwortung endet mit den Zeitzeugen'], 'Partizipation möglich.', 'Partizipation möglich. Bürgerinitiativen haben viele Gedenkorte erst angestoßen.', 'Erinnerung ist demokratische ___.', ['Aufgabe', 'Verantwortung']),
  ],
  pairs: [
    pair('p1', 'Denkmal', 'Materielles Gedenken', 'Deutungsangebot'),
    pair('p2', 'Gedenktag', 'Rituelles Erinnern', 'Öffentlichkeit'),
    pair('p3', 'Deutungsmacht', 'Wer Geschichte erklärt', 'Umkämpft'),
  ],
  trueFalse: [
    tf('t1', 'Erinnerungskultur formt öffentliche Geschichtsbilder – oft umkämpft.', true, 'Denkmäler und Medien tragen Deutungen.', 'Denkmäler und Medien tragen Deutungen. Opfergedenken braucht Ethik. Schule stärkt gegen Mythen.'),
  ],
}

const lk12_lb2_identitaet: BioBank = {
  quelle: 'Wikipedia: Nationale Identität',
  url: 'https://de.wikipedia.org/wiki/Nationale_Identit%C3%A4t',
  conceptPrefix: 'ge:lk12:identitaet',
  facts: [
    fact('identitaet', 'Historische Identität?', 'Selbstbilder aus Erzählungen über Geschichte', ['Eigenschaften, die biologisch vererbt werden', 'Angaben, die im Ausweis eingetragen sind', 'Ergebnisse, die allein die Forschung festlegt'], 'Nation, Region, Europa.', 'Nation, Region, Europa. Ernest Renan beschrieb die Nation 1882 als tägliches Plebiszit.', 'Identität speist sich aus Geschichts___.', ['erzählungen', 'bildern']),
    fact('narrative', 'Narrative?', 'Sinnstiftende Erzählungen über Vergangenheit', ['Listen von Daten ohne jede Verknüpfung', 'Amtliche Urkunden aus staatlichen Archiven', 'Frei erfundene Romane ohne jeden Zeitbezug'], 'Können einschließen oder ausgrenzen.', 'Können einschließen oder ausgrenzen. Sie wählen aus, verbinden Ereignisse und lassen anderes weg.', 'Narrative stiften ___ über Vergangenheit.', ['Sinn']),
    fact('politik', 'Geschichtspolitik?', 'Nutzung von Geschichte für heutige Ziele', ['Erforschung der Politik früherer Zeiten', 'Aufbewahrung politischer Akten im Archiv', 'Verzicht des Staates auf jedes Gedenken'], 'Kritik nötig.', 'Regierungen und Parteien greifen gern auf passende Vergangenheitsbilder zurück. Gedenktage, Straßennamen und Museen sind häufige Felder dieser Auseinandersetzung.', 'Geschichtspolitik nutzt Vergangenheit für ___.', ['Gegenwartsziele', 'Politik']),
    fact('mythos', 'Was sind nationale Mythen?', 'Vereinfachte, oft heroische Erzählungen', ['Quellenkritisch gesicherte Darstellungen', 'Sagen ohne jede Wirkung auf die Gegenwart', 'Amtliche Zahlen zur Geschichte eines Staates'], 'Können mobilisieren und täuschen.', 'Können mobilisieren und täuschen. Die Verklärung Hermanns des Cheruskers im 19. Jahrhundert ist ein Beispiel.', 'Nationale Mythen sind oft ___.', ['vereinfacht', 'heroisch']),
    fact('vielfalt', 'Vielfalt der Identitäten?', 'Menschen gehören mehreren Gruppen an', ['Jeder Mensch hat genau eine Zugehörigkeit', 'Regionale Bindungen schließen nationale aus', 'Europäische Identität ersetzt alle anderen'], 'Spannungen aushalten.', 'Spannungen aushalten. Ein Mensch kann sich zugleich als Sachse, Deutscher und Europäer verstehen.', 'Menschen haben oft multiple ___.', ['Identitäten', 'Zugehörigkeiten']),
    fact('ausgrenzung', 'Welches Risiko bergen Identitätserzählungen?', 'Sie können Feindbilder erzeugen', ['Sie führen stets zu mehr Verständigung', 'Sie bleiben ohne politische Folgen', 'Sie ersetzen die Forschung durch Fakten'], 'Kritik an Exklusion.', 'Ein betontes Wir kann andere ausdrücklich ausschließen. Die Zerfallskriege in Jugoslawien wurden auch mit historischen Legenden angeheizt.', 'Identitätserzählungen können ___ erzeugen.', ['Feindbilder', 'Ausgrenzung']),
    fact('europa', 'Europäische Bezüge?', 'Nationale und europäische Sichten überlagern sich', ['Nationale Sichten sind in Europa verschwunden', 'Europa besitzt eine einheitliche Meistererzählung', 'Nationale Geschichte schließt europäische aus'], 'Lokale, nationale und internationale Ebenen greifen ineinander.', 'Lokale, nationale und internationale Ebenen greifen ineinander. Ein polnischer, ein französischer und ein deutscher Blick auf dasselbe Ereignis können deutlich auseinandergehen.', 'Narrative können national und ___ sein.', ['europäisch']),
    fact('bildung', 'Welches Ziel hat historische Bildung beim Umgang mit Identität?', 'Reflexion statt Indoktrination', ['Festigung eines Nationalstolzes', 'Ablehnung jeder Zugehörigkeit', 'Übernahme eines amtlichen Bildes'], 'Urteilsfähigkeit.', 'Geschichtsbilder sollen nicht einfach vorgegeben werden. Kontroverse Deutungen sollen sichtbar bleiben, damit Lernende eigene Positionen begründen.', 'Bildung zielt auf ___ über Identität.', ['Reflexion', 'Urteil']),
  ],
  pairs: [
    pair('p1', 'Narrativ', 'Sinnstiftende Erzählung', 'Kann ausgrenzen'),
    pair('p2', 'Geschichtspolitik', 'Politische Nutzung von Geschichte', 'Kritik nötig'),
    pair('p3', 'Mythos', 'Vereinfachte Heroenerzählung', 'Mobilisiert'),
  ],
  trueFalse: [
    tf('t1', 'Historische Identitäten entstehen aus umkämpften Erzählungen.', true, 'Geschichtspolitik und Mythen sind zu reflektieren.', 'Geschichtspolitik und Mythen sind zu reflektieren. Vielfalt aushalten. Bildung zielt auf Urteil, nicht Indoktrination.'),
  ],
}

export const GESCHICHTE_DENSE_UPPER_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k7-lb1-renaissance': geschichteBankGenerate(k7_lb1_renaissance),
  'ge-k7-lb1-entdeckungen': geschichteBankGenerate(k7_lb1_entdeckungen),
  'ge-k7-lb1-reformation-krieg': geschichteBankGenerate(k7_lb1_reformation_krieg),
  'ge-k7-lb2-absolutismus-frankreich': geschichteBankGenerate(k7_lb2_absolutismus_frankreich),
  'ge-k7-lb2-aufklaerung': geschichteBankGenerate(k7_lb2_aufklaerung),
  'ge-k7-lb2-preussen-sachsen': geschichteBankGenerate(k7_lb2_preussen_sachsen),
  'ge-k8-lb1-napoleon-wiener': geschichteBankGenerate(k8_lb1_napoleon_wiener),
  'ge-k8-lb1-vormaerz-1848': geschichteBankGenerate(k8_lb1_vormaerz_1848),
  'ge-k8-lb1-kaiserreich': geschichteBankGenerate(k8_lb1_kaiserreich),
  'ge-k8-lb2-england': geschichteBankGenerate(k8_lb2_england),
  'ge-k8-lb2-deutschland': geschichteBankGenerate(k8_lb2_deutschland),
  'ge-k8-lb2-folgen': geschichteBankGenerate(k8_lb2_folgen),
  'ge-k8-lb4-imperialismus': geschichteBankGenerate(k8_lb4_imperialismus),
  'ge-k8-lb4-buendnisse': geschichteBankGenerate(k8_lb4_buendnisse),
  'ge-k8-lb4-ursachen-wk1': geschichteBankGenerate(k8_lb4_ursachen_wk1),
  'ge-k8-lbw-alltag': geschichteBankGenerate(k8_lbw_alltag),
  'ge-k9-lb1-versailles': geschichteBankGenerate(k9_lb1_versailles),
  'ge-k9-lb1-europa-ordnung': geschichteBankGenerate(k9_lb1_europa_ordnung),
  'ge-k9-lb2-weimar': geschichteBankGenerate(k9_lb2_weimar),
  'ge-k9-lb2-aufstieg-ns': geschichteBankGenerate(k9_lb2_aufstieg_ns),
  'ge-k9-lb3-terror': geschichteBankGenerate(k9_lb3_terror),
  'ge-k9-lb3-holocaust': geschichteBankGenerate(k9_lb3_holocaust),
  'ge-k9-lb3-widerstand': geschichteBankGenerate(k9_lb3_widerstand),
  'ge-k9-lb4-ausgleich': geschichteBankGenerate(k9_lb4_ausgleich),
  'ge-k9-lb4-aggression': geschichteBankGenerate(k9_lb4_aggression),
  'ge-k10-lb1-allianz-bruch': geschichteBankGenerate(k10_lb1_allianz_bruch),
  'ge-k10-lb1-kaltkrieg-phasen': geschichteBankGenerate(k10_lb1_kaltkrieg_phasen),
  'ge-k10-lb2-teilung': geschichteBankGenerate(k10_lb2_teilung),
  'ge-k10-lb2-zwei-staaten': geschichteBankGenerate(k10_lb2_zwei_staaten),
  'ge-k10-lb2-deutsche-frage': geschichteBankGenerate(k10_lb2_deutsche_frage),
  'ge-k10-lb3-osteuropa-1989': geschichteBankGenerate(k10_lb3_osteuropa_1989),
  'ge-k10-lb3-einigung': geschichteBankGenerate(k10_lb3_einigung),
  'ge-gk-lb1-wirtschaft': geschichteBankGenerate(gk_lb1_wirtschaft),
  'ge-gk-lb1-politik-partizipation': geschichteBankGenerate(gk_lb1_politik_partizipation),
  'ge-gk-lb2-weimar-versagen': geschichteBankGenerate(gk_lb2_weimar_versagen),
  'ge-gk-lb2-ns-herrschaft': geschichteBankGenerate(gk_lb2_ns_herrschaft),
  'ge-gk-lb3-brd-demokratie': geschichteBankGenerate(gk_lb3_brd_demokratie),
  'ge-gk-lb3-ddr-diktatur': geschichteBankGenerate(gk_lb3_ddr_diktatur),
  'ge-gk-lb4-kollektive-sicherheit': geschichteBankGenerate(gk_lb4_kollektive_sicherheit),
  'ge-gk-lb4-kaltkrieg-frieden': geschichteBankGenerate(gk_lb4_kaltkrieg_frieden),
  'ge-lk11-lb1-ordnungen': geschichteBankGenerate(lk11_lb1_ordnungen),
  'ge-lk11-lb1-partizipation': geschichteBankGenerate(lk11_lb1_partizipation),
  'ge-lk11-lb2-industrialisierung': geschichteBankGenerate(lk11_lb2_industrialisierung),
  'ge-lk11-lb2-folgen': geschichteBankGenerate(lk11_lb2_folgen),
  'ge-lk12-lb1-kriegsursachen': geschichteBankGenerate(lk12_lb1_kriegsursachen),
  'ge-lk12-lb1-institutionen': geschichteBankGenerate(lk12_lb1_institutionen),
  'ge-lk12-lb2-erinnerung': geschichteBankGenerate(lk12_lb2_erinnerung),
  'ge-lk12-lb2-identitaet': geschichteBankGenerate(lk12_lb2_identitaet),
}
