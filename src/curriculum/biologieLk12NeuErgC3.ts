/**
 * Biologie Jahrgangsstufe 12 Leistungskurs (Gymnasium Sachsen), Lernbereich 4 – Ergänzung C3:
 * Progression und Spezialisierung, Sozialdarwinismus und Wissenschaftsabgrenzung, Molekulare Homologien und Stammbäume,
 * Stammesgeschichte und kulturelle Evolution. Alle vier Themen waren leer und sind hier komplett neu gebaut.
 * Abgrenzung: abgrenzung = Wissenschaftstheorie, Hypothesenprüfung, Punktualismus, Sozialdarwinismus;
 * phylogenie = molekulare Daten, Distanzverfahren, Sequenzvergleich, Domänen; mensch = Datierung, Fossilien, Gen-Kultur-Koevolution.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Keine Bilder (keine geprüften frei lizenzierten Assets).
 * Werkzeugkasten `bank` aus `biologieLk11NeuErgB.ts`; Sequenzaufgaben mit `sequenceTask`.
 */
import type { Task, Topic } from './types'
import { bioFw } from './biologieHelpers'
import { bank, gen, samples } from './biologieLk11NeuErgB'
import { sequenceTask, type SequenceTaskInput } from './sequenceTaskHelpers'

const NS = 'lk12c3'
const W = 'https://de.wikipedia.org/wiki/'

/** Sequenzaufgabe mit Fachwissen und Identität (Werkzeugkasten `bank` kennt `sequenceTask` nicht). */
const seqGen =
  (key: string, fw: string, quelle: string, url: string, input: SequenceTaskInput) =>
  (): Task => ({
    ...sequenceTask(input),
    fachwissen: bioFw(fw, quelle, url),
    dedupeKey: `bio:lk11:${NS}:${key}`,
    contentIds: [`bio:lk11:${NS}:${key.split('~')[0]!}`],
  })

// ═══ lb4 Progression und Spezialisierung ═══════════════════════════════════════════

const pr = bank(NS, 'prog', 'Wikipedia: Evolution', W + 'Evolution')

const diffusionsZeit = (x: number): number => 500 * x * x

const PROGRESSION = gen(
  pr.calc(
    'ov~calc',
    'Ein würfelförmiger Organismus hat eine Kantenlänge von 4 mm. Wie groß ist sein Verhältnis von Oberfläche zu Volumen in mm⁻¹ (Oberfläche eines Würfels 6 · a², Volumen a³)?',
    1.5,
    'mm⁻¹',
    'A : V = 6 · 16 : 64 = 96 : 64 = 1,5 mm⁻¹',
    'Oberfläche und Volumen werden getrennt berechnet und durch einander geteilt.',
    'Bei Vergrößerung wächst das Volumen schneller als die Oberfläche. Deshalb braucht ein großer Organismus Transportsysteme für Stoffe.',
  ),
  pr.curve(
    'diffusion~kurve',
    'Stoffe gelangen durch Diffusion nur über sehr kurze Strecken schnell zu den Zellen. Die Diffusionszeit wächst mit dem Quadrat der Strecke.',
    {
      question:
        'Zeichne die Zeit, die Sauerstoff für die Diffusion über eine Strecke x benötigt. In dieser Aufgabe beträgt sie t = 500 s · (x : 1 mm)², also 500 s bei 1 mm und 2 000 s bei 2 mm. Zeichne bis 3 mm.',
      xAxis: { min: 0, max: 3, step: 0.5, label: 'Strecke x in mm' },
      yAxis: { min: 0, max: 5000, step: 1000, label: 'Diffusionszeit in s' },
      target: { type: 'samples', points: samples(diffusionsZeit, 0, 3, 30) },
      tolerance: { abs: 450 },
      xTolerance: 0.1,
      features: [
        { type: 'passesThrough', x: 0, y: 0 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 3 },
      ],
      solution: 'Eine nach oben gekrümmte Parabel durch den Ursprung mit 500 s bei 1 mm, 2 000 s bei 2 mm und 4 500 s bei 3 mm.',
      explanation: 'Verdoppelt sich die Strecke, vervierfacht sich die Zeit. Größere Körper benötigen deshalb Transportsysteme.',
    },
  ),
  pr.calc(
    'diffusion~calc',
    'Die Diffusionszeit von Sauerstoff beträgt in dieser Aufgabe t = 500 s · (x : 1 mm)². Wie lange dauert die Diffusion über eine Strecke von 2 mm in Sekunden?',
    2000,
    's',
    '500 s · 2² = 500 s · 4 = 2 000 s',
    'Die Strecke wird quadriert und mit 500 s multipliziert.',
    'Die Zeit steigt quadratisch mit der Strecke. Darum reicht reine Diffusion nur für sehr kleine oder sehr flache Körper.',
  ),
  pr.classify(
    'herz~classify',
    'Welche Herz- und Kreislaufform haben die Tiere? Ordne zu.',
    ['Zwei Kammern, einfacher Kreislauf', 'Drei Kammern (zwei Vorhöfe, eine Kammer)', 'Vier Kammern, getrennter Doppelkreislauf'],
    [
      ['Knochenfisch', 0],
      ['Hai', 0],
      ['Frosch', 1],
      ['Eidechse', 1],
      ['Taube', 2],
      ['Mensch', 2],
      ['Krokodil', 2],
    ],
    'Im Verlauf der Wirbeltierevolution wurden Lungen- und Körperkreislauf zunehmend getrennt. Bei Amphibien und den meisten Reptilien trennt die Herzscheidewand die Blutströme nur unvollständig.',
    'Beim Vierkammerherz strömt sauerstoffreiches und -armes Blut nicht mehr gemischt. Das ermöglicht einen hohen Stoffwechsel bei gleichwarmen Tieren.',
  ),
  pr.classify(
    'landgang~classify',
    'Bei welcher Gruppe gehört die Anpassung an das Landleben? Ordne zu.',
    ['Landpflanzen', 'Landwirbeltiere'],
    [
      ['Cuticula und regelbare Spaltöffnungen', 0],
      ['Mit Lignin verstärkte Leitgewebe', 0],
      ['Samen mit Schutzhülle', 0],
      ['Amnion und Eischale', 1],
      ['Verhornte Haut', 1],
      ['Lungen mit großer innerer Oberfläche', 1],
    ],
    'Der Übergang vom Wasser zum Land stellte Pflanzen und Tiere vor ähnliche Probleme: Austrocknung, fehlender Auftrieb und Gasaustausch in der Luft. Beide Gruppen lösten sie auf unterschiedliche Weise.',
    'Die Strukturen entstanden unabhängig voneinander und nicht gleichzeitig. Man vergleicht sie deshalb als Beispiele für Problemlösungen mit ähnlichem Selektionsdruck.',
  ),
  pr.sort(
    'pflanzen~sort',
    'Ordne die Gruppen der Landpflanzen in der Reihenfolge, in der sie erstmals im Fossilbericht auftreten.',
    [
      'Moosähnliche Landpflanzen mit Sporen',
      'Gefäßpflanzen mit Leitgewebe',
      'Nacktsamer mit Samenanlagen',
      'Bedecktsamer mit Blüten und Früchten',
    ],
    'Jede neue Gruppe erweiterte die Unabhängigkeit vom Wasser. Das gilt für Wasserleitung ebenso wie für die Befruchtung.',
    'Die zeitlichen Abstände betragen jeweils viele Millionen Jahre. Ältere Gruppen sind meist neben den jüngeren erhalten geblieben.',
  ),
  pr.sort(
    'tetrapoden~sort',
    'Ordne die fossilen Formen von den ältesten zu den jüngeren auf dem Weg zu den Landwirbeltieren.',
    [
      'Eusthenopteron (Fleischflosser mit Flossenknochen)',
      'Tiktaalik (Flossen mit Handgelenkansätzen, Hals)',
      'Ichthyostega (Vierfüßer mit Fingern)',
      'Frühe Amnioten (Eier mit Schale und Amnion)',
    ],
    'Die Übergangsformen zeigen Merkmale von Fischen und Landwirbeltieren in verschiedenen Mischungen. Man ordnet sie nach den Altersangaben der Fundschichten.',
    'Die Fundorte liegen auf mehreren Kontinenten. Die Funde ergänzen sich zu einem Bild, aber keine der Formen muss unmittelbar vom Vorgänger abstammen.',
  ),
  pr.match(
    'nerven~match',
    'Ordne den Tiergruppen das Nervensystem zu. Eine Beschreibung passt zu keiner Gruppe.',
    ['Hohltiere (Nesseltiere)', 'Ringelwürmer und Gliederfüßer', 'Wirbeltiere', 'Säugetiere'],
    [
      'Nervennetz aus verteilten Nervenzellen ohne zentrale Verarbeitungsstelle',
      'Paarige Ganglien je Segment, durch Konnektive verbunden, mit Oberschlundganglion',
      'Rückenmark und Gehirn mit mehreren Abschnitten, durch Wirbelsäule geschützt',
      'Stark vergrößerte und durch Furchen gefaltete Großhirnrinde',
    ],
    'Nervensystem fehlt, die Reize werden nur hormonell weitergegeben',
    'Die Gruppen unterscheiden sich in der Zentralisierung der Nervenzellen. Eine stärkere Bündelung ermöglicht komplexere Verrechnung von Reizen.',
    'Die Nervensysteme von Gliederfüßern und Wirbeltieren sind unabhängig voneinander in ihrer Lage entstanden. Der Gegensatz bauchseitig und rückenseitig wird in der Entwicklungsbiologie untersucht.',
  ),
  pr.classify(
    'progspez~classify',
    'Beschreibt das Beispiel eine Progression oder eine Spezialisierung? Ordne zu.',
    ['Progression (Erweiterung von Funktionen)', 'Spezialisierung (Anpassung an enge Bedingungen)'],
    [
      ['Entstehung des Amnions bei Landwirbeltieren', 0],
      ['Vierkammerherz mit getrenntem Doppelkreislauf', 0],
      ['Gewebedifferenzierung mit Leitgewebe bei Gefäßpflanzen', 0],
      ['Langer, gebogener Schnabel des Kolibris für Blütennektar', 1],
      ['Ernährung des Koalas fast ausschließlich von Eukalyptusblättern', 1],
      ['Flossenähnliche Gliedmaßen bei Walen', 1],
    ],
    'Progression erweitert die Leistungsfähigkeit oder die Zahl besiedelbarer Lebensräume. Spezialisierung verbessert die Nutzung einer engen Nische.',
    'Beide Begriffe beschreiben Entwicklungsrichtungen ohne Ziel und ohne Wertung. Spezialisten sind bei Änderung ihres Lebensraums stärker gefährdet.',
  ),
  pr.calc(
    'hzv~calc',
    'Das Schlagvolumen des Herzens beträgt 70 mL, die Herzfrequenz 72 Schläge pro Minute. Wie groß ist das Herzzeitvolumen in L/min?',
    5.04,
    'L/min',
    '70 mL · 72 = 5 040 mL = 5,04 L pro Minute',
    'Schlagvolumen und Frequenz werden multipliziert und in Liter umgerechnet.',
    'Das Herzzeitvolumen bestimmt, wie viel Blut den Körper pro Zeit durchströmt. Es ist bei Belastung stark erhöht.',
  ),
  pr.calc(
    'lunge~calc',
    'Die Gasaustauschfläche der Lunge des Menschen beträgt in dieser Aufgabe etwa 100 m², die äußere Körperoberfläche 2 m². Wievielmal größer ist die Austauschfläche der Lunge?',
    50,
    '',
    '100 m² : 2 m² = 50',
    'Die beiden Flächen werden durcheinander geteilt.',
    'Die Lunge ist durch Einstülpung und Aufzweigung stark vergrößert. Das ermöglicht den Gasaustausch bei hohem Bedarf in dichter Anordnung.',
  ),
  pr.cause(
    'pflanzen~cause',
    'Welche Anpassung der Landpflanzen löst das Problem? Ordne zu. Eine Anpassung bleibt übrig.',
    [
      ['Gefahr der Austrocknung an der Luft', 'Cuticula und regelbare Spaltöffnungen'],
      ['Kein Auftrieb des Wassers', 'Festigungsgewebe mit Lignin'],
      ['Befruchtung ohne Wasser als Transportmittel', 'Pollen und Pollenschlauch bei Samenpflanzen'],
    ],
    ['Alle Landpflanzen leben ausschließlich im Wasser'],
    'Die Anforderungen des Lebens an Land unterscheiden sich in mehreren Punkten vom Leben im Wasser. Die Pflanzen lösten sie schrittweise.',
    'Die Anpassungen sind nicht alle gleich alt. Spaltöffnungen und Cuticula sind älter als der Pollenschlauch.',
  ),
  pr.cause(
    'wirbeltiere~cause',
    'Welche Anpassung löste das Problem der Landwirbeltiere? Ordne zu. Eine Anpassung bleibt übrig.',
    [
      ['Eier werden an Land abgelegt', 'Eischale und Amnion verhindern das Austrocknen des Embryos'],
      ['Wasserverlust über die Haut', 'Verhornte Haut oder Schuppen bilden eine Barriere'],
      ['Atmung in der Luft', 'Lungen mit großer innerer Oberfläche ersetzen die Kiemen'],
    ],
    ['Landwirbeltiere atmen weiterhin nur über die Kiemen'],
    'Die Amnioten legen ihre Eier unabhängig vom Wasser. Dadurch können sie auch trockene Lebensräume dauerhaft besiedeln.',
    'Die Anpassungen entstanden nicht gleichzeitig. Sie lassen sich an fossilen Formen und heutigen Gruppen vergleichen.',
  ),
  pr.text(
    'alveolen~text',
    'Wie heißen die kleinen Bläschen der Säugerlunge, in denen der Gasaustausch zwischen Luft und Blut stattfindet?',
    ['Alveolen', 'Lungenbläschen', 'Lungenalveolen', 'Alveole'],
    'Alveolen',
    'Die Bläschen sind von dichten Kapillarnetzen umgeben. Ihre Wand ist nur eine sehr dünne Zellschicht.',
    'Der Mensch besitzt mehrere hundert Millionen davon. Sie schaffen die große innere Oberfläche der Lunge.',
  ),
  pr.multi(
    'prog~multi',
    'Welche Aussagen zu Progression und Spezialisierung sind zutreffend? Wähle alle zutreffenden aus.',
    [
      'Progressive Merkmale können die Zahl besiedelbarer Lebensräume erweitern.',
      'Spezialisten sind bei Änderungen ihres Lebensraums besonders gefährdet.',
      'Beide Entwicklungen ergeben sich aus Selektion und verlaufen ohne Ziel.',
    ],
    [
      'Höher entwickelte Arten sind an alle Umweltbedingungen besser angepasst als einfach gebaute.',
      'Spezialisierung ist eine Entwicklung, die auf ein bestimmtes Ziel hinläuft.',
      'Einfach gebaute heutige Arten sind frühere Entwicklungsstufen der komplexen Arten.',
    ],
    'Eine Merkmalsänderung wird nur im Vergleich mit den Lebensbedingungen bewertet. Eine allgemeine Rangfolge der Arten lässt sich daraus nicht ableiten.',
    'Alle heutigen Arten haben eine gleich lange Stammesgeschichte hinter sich. Einfach gebaute Gruppen bleiben erfolgreich, wenn sie zu ihrer Umwelt passen.',
  ),
  pr.cloze(
    'herz~cloze',
    'Ergänze die fehlenden Begriffe.',
    'Beim Vierkammerherz gelangt das sauerstoffreiche Blut aus der ___ in den linken Vorhof. Die Herzscheidewand trennt den Lungenkreislauf vom ___.',
    [['Lunge'], ['Körperkreislauf', 'Körperkreislauf']],
    'Der Weg des Blutes zeigt, wie die beiden Kreisläufe hintereinander durchlaufen werden. Die Trennung hält sauerstoffreiches und sauerstoffarmes Blut auseinander.',
    'Die Trennung gilt als wichtige Voraussetzung für den hohen Energiebedarf gleichwarmer Tiere. Bei Krokodilen besteht sie, auch wenn sie nicht zu den Säugern gehören.',
  ),
)

// ═══ lb4 Sozialdarwinismus und Wissenschaftsabgrenzung ═══════════════════════════════

const ag = bank(NS, 'abg', 'Wikipedia: Sozialdarwinismus', W + 'Sozialdarwinismus')

const punktuell = (t: number): number => (t < 40 ? 10 : t < 50 ? 10 + 20 * ((t - 40) / 10) ** 2 * (3 - 2 * ((t - 40) / 10)) : 30)
const gradual = (t: number): number => 10 + 0.2 * t

const ABGRENZUNG = gen(
  ag.curve(
    'punktual~kurve',
    'Nach dem Modell des unterbrochenen Gleichgewichts (Eldredge und Gould) bleibt eine Art lange fast unverändert (Stasis). Merkmalsänderungen treten gebündelt bei der Artbildung in kurzer Zeit auf.',
    {
      question:
        'Zeichne den Verlauf eines Merkmals einer Art im Fossilbericht nach dem Modell des unterbrochenen Gleichgewichts. In dieser Aufgabe liegt der Wert bis 40 000 Jahre bei etwa 10, ändert sich dann innerhalb von 10 000 Jahren auf etwa 30 und bleibt danach konstant.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Zeit in 1 000 Jahren' },
      yAxis: { min: 0, max: 40, step: 10, label: 'Merkmalswert' },
      target: { type: 'samples', points: samples(punktuell, 0, 100, 50) },
      tolerance: { abs: 6 },
      xTolerance: 0.06,
      features: [
        { type: 'flat', from: 0, to: 35, tol: 4 },
        { type: 'flat', from: 55, to: 100, tol: 4 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 100 },
      ],
      solution: 'Treppenförmiger Verlauf: waagerecht bei etwa 10, steiler Anstieg zwischen 40 und 50, danach waagerecht bei etwa 30.',
      explanation: 'Die Veränderung konzentriert sich auf einen kurzen Zeitraum, davor und danach bleibt das Merkmal stabil.',
    },
  ),
  ag.curve(
    'gradual~kurve',
    'Nach der Vorstellung des Gradualismus verändert sich ein Merkmal gleichmäßig. Die Änderung erfolgt Schritt für Schritt über lange Zeiträume.',
    {
      question:
        'Zeichne den Verlauf eines Merkmals nach der Vorstellung des Gradualismus. In dieser Aufgabe steigt der Wert gleichmäßig von 10 bei 0 auf 30 bei 100 000 Jahren.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Zeit in 1 000 Jahren' },
      yAxis: { min: 0, max: 40, step: 10, label: 'Merkmalswert' },
      target: { type: 'samples', points: samples(gradual, 0, 100, 20) },
      tolerance: { abs: 4 },
      xTolerance: 0.06,
      features: [
        { type: 'startsAt', y: 10, tol: 4 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 100 },
      ],
      solution: 'Eine gleichmäßig ansteigende Gerade von 10 auf 30.',
      explanation: 'Die Rate der Änderung bleibt über den gesamten Zeitraum etwa gleich.',
    },
  ),
  ag.classify(
    'modelle~classify',
    'Gehört die Aussage zum Gradualismus oder zum Modell des unterbrochenen Gleichgewichts? Ordne zu.',
    ['Gradualismus', 'Unterbrochenes Gleichgewicht'],
    [
      ['Merkmale ändern sich allmählich und mit annähernd gleicher Rate', 0],
      ['Fehlende Zwischenformen erklären sich vor allem durch die lückenhafte Überlieferung der Fossilien', 0],
      ['Arten bleiben lange Zeit nahezu unverändert (Stasis)', 1],
      ['Neue Arten erscheinen im Fossilbericht scheinbar plötzlich', 1],
      ['Artbildung erfolgt rasch in kleinen, isolierten Randpopulationen', 1],
    ],
    'Beide Modelle erklären dieselben Fossilreihen verschieden. Sie unterscheiden sich in der erwarteten Geschwindigkeit der Veränderung.',
    'Das Modell des unterbrochenen Gleichgewichts wurde 1972 vorgestellt. Beide Muster kommen im Fossilbericht vor, welches überwiegt, ist je nach Gruppe verschieden.',
  ),
  ag.sort(
    'tiktaalik~sort',
    'Ordne die Schritte, mit denen die Suche nach der Übergangsform Tiktaalik der hypothetisch-deduktiven Methode folgte.',
    [
      'Aus der Abstammungslehre folgt: Landwirbeltiere stammen von Fleischflossern ab',
      'Vorhersage: In Süßwasserschichten von etwa 375 Mio. Jahren liegen Übergangsformen',
      'Gezielte Suche in passenden Gesteinen auf der Ellesmere-Insel',
      'Fund eines Fossils mit Merkmalen von Fisch und Landwirbeltier',
      'Der Befund bestätigt die Vorhersage und stützt die Hypothese',
    ],
    'Die Methode leitet aus einer Hypothese eine überprüfbare Folgerung ab und prüft sie an der Natur. Ein bestätigender Fund stützt die Hypothese, beweist sie aber nicht endgültig.',
    'Die Entdeckung wurde 2004 gemacht und 2006 veröffentlicht. Sie gilt als Beispiel für eine gezielte Fossiliensuche mit überprüfbarer Erwartung.',
  ),
  ag.mc(
    'naturalistisch~mc',
    'Aus der Beobachtung „In der Natur setzen sich die Stärksten durch“ wird gefolgert, der Staat solle Schwache nicht unterstützen. Welcher Fehler liegt vor?',
    'Aus einem beschriebenen Naturvorgang wird ohne weitere Begründung eine moralische Forderung abgeleitet.',
    [
      'Es wird behauptet, dass Selektion nur bei Tieren wirkt und nicht beim Menschen.',
      'Es wird angenommen, dass es in der Natur keinerlei Konkurrenz um Ressourcen gibt.',
      'Es wird die Evolutionstheorie als eine Quelle für sittliche Normen gewürdigt.',
    ],
    'Die Biologie beschreibt, was in der Natur geschieht. Ob etwas geschehen soll, gehört in die Ethik und nicht in die Naturwissenschaft.',
    'Der Gedanke wurde im 19. und 20. Jahrhundert genutzt, um soziale Ungleichheit und Rassenlehre zu rechtfertigen. Er hat mit der Aussage der Evolutionstheorie nichts zu tun.',
  ),
  ag.match(
    'personen~match',
    'Ordne den Personen ihren Beitrag zu. Ein Beitrag passt zu keiner Person.',
    ['Herbert Spencer', 'Francis Galton', 'Stephen Jay Gould', 'Karl Popper'],
    [
      'Prägte die Formel vom „Überleben der Tauglichsten“ und übertrug Selektion auf die Gesellschaft',
      'Führte den Begriff Eugenik ein und forderte die gezielte Auswahl erwünschter Erbanlagen',
      'Entwickelte mit Eldredge das Modell des unterbrochenen Gleichgewichts',
      'Forderte, dass wissenschaftliche Aussagen grundsätzlich widerlegbar sein müssen',
    ],
    'Beschrieb die Struktur der DNA als Doppelhelix',
    'Die Personen stehen für Positionen, die in der Diskussion um Evolution und Gesellschaft unterschiedlich zu bewerten sind. Spencer und Galton vertraten Ideen, die heute als wissenschaftlich unhaltbar und ethisch abzulehnen gelten.',
    'Die Frage, was Wissenschaft ausmacht, wird in der Wissenschaftstheorie diskutiert. Sie betrifft auch das Verhältnis zu anderen Weltdeutungen.',
  ),
  ag.multi(
    'fehlvorstellung~multi',
    'Welche Aussagen sind wissenschaftlich zutreffend? Wähle alle zutreffenden aus.',
    [
      'Mutationen entstehen ungerichtet, Selektion wirkt auf die vorhandene Variation.',
      'Mensch und Schimpanse stammen von gemeinsamen Vorfahren ab, nicht einer vom anderen.',
      'Evolution betrifft Populationen, nicht einzelne Individuen.',
    ],
    [
      'Individuen passen sich im Lauf ihres Lebens an und vererben die Anpassung.',
      'Evolution strebt über die Zeit zu immer höherer Komplexität.',
      'Eine Theorie ist in der Wissenschaft nur eine noch unbewiesene Vermutung.',
    ],
    'Fehlvorstellungen zur Evolution beruhen häufig auf Zielvorstellungen oder auf der Gleichsetzung von Individuum und Population. Die Wissenschaftssprache verwendet den Begriff Theorie anders als die Alltagssprache.',
    'Die Aussagen lassen sich anhand von Beobachtungen und Experimenten überprüfen. Dazu zählen Untersuchungen an Bakterienpopulationen und der Fossilbericht.',
  ),
  ag.classify(
    'abgrenzung~classify',
    'Ist die Aussage naturwissenschaftlich prüfbar oder nicht? Ordne zu.',
    ['Naturwissenschaftlich prüfbar', 'Naturwissenschaftlich nicht prüfbar'],
    [
      ['Der Wal stammt von landlebenden Verwandten der Paarhufer ab', 0],
      ['Durch Selektion nimmt der Anteil resistenter Bakterien unter Antibiotika zu', 0],
      ['Die Erdatmosphäre enthielt vor 2,4 Milliarden Jahren kaum Sauerstoff', 0],
      ['Ein höherer Plan lenkt die Evolution, der sich mit keiner Beobachtung widerlegen lässt', 1],
      ['Der Sinn des Lebens liegt in einem Zweck außerhalb der Natur', 1],
      ['Die Natur ist von einer göttlichen Macht gewollt', 1],
    ],
    'Prüfbar ist, was zu Vorhersagen führt, die durch Beobachtung bestätigt oder widerlegt werden können. Aussagen, die sich jeder Prüfung entziehen, gehören zu Glauben oder Weltanschauung.',
    'Diese Abgrenzung wertet beide Bereiche nicht gegeneinander. Sie beschreibt, welche Art von Fragen die Naturwissenschaft beantworten kann.',
  ),
  ag.mc(
    'noma~mc',
    'Gould schlug vor, Wissenschaft und Religion als „sich nicht überlappende Lehrbereiche“ zu betrachten. Was ist damit gemeint?',
    'Die Wissenschaft behandelt Tatsachen und Gesetzmäßigkeiten, die Religion Fragen nach Sinn und Werten.',
    [
      'Die Wissenschaft behandelt Fragen nach dem Sinn, die Religion die Tatsachen der Natur.',
      'Wissenschaft und Religion beantworten dieselben Fragen und widerlegen sich gegenseitig.',
      'Wissenschaft und Religion sind für den Menschen gleich unwichtig und müssen getrennt werden.',
    ],
    'Der Vorschlag soll Konflikte vermeiden, die aus der Verwechslung der Zuständigkeiten entstehen. Er wird in der Fachwelt kontrovers diskutiert.',
    'Dahinter steht die Unterscheidung zwischen Aussagen über die Welt und Aussagen über Werte. Beide Arten von Aussagen werden mit unterschiedlichen Methoden begründet.',
  ),
  ag.cloze(
    'theorie',
    'Ergänze die fehlenden Begriffe.',
    'In den Naturwissenschaften ist eine ___ ein gut belegtes Erklärungssystem, aus dem sich überprüfbare ___ ableiten lassen.',
    [['Theorie'], ['Vorhersagen', 'Hypothesen', 'Folgerungen']],
    'Der Begriff unterscheidet sich vom Alltag, wo er oft „Vermutung“ bedeutet. In der Wissenschaft ist eine Theorie durch viele unabhängige Belege gestützt.',
    'Theorien werden an neuen Befunden geprüft und bei Widerspruch geändert. Dadurch entwickelt sich Wissen weiter.',
  ),
  ag.text(
    'naturalistisch~text',
    'Wie nennt man den Fehler, aus dem Sein (was in der Natur ist) auf das Sollen (was geschehen soll) zu schließen?',
    ['naturalistischer Fehlschluss', 'Naturalistischer Fehlschluss', 'naturalistischer Trugschluss', 'Sein-Sollen-Fehlschluss', 'Sein-Sollens-Fehlschluss'],
    'naturalistischer Fehlschluss',
    'Der Begriff geht auf die Philosophie zurück. Er wird auch bei Debatten über Moral und Biologie verwendet.',
    'Wer aus Beobachtungen Normen ableitet, braucht eine zusätzliche Begründung. Diese liegt in der Beobachtung selbst nicht.',
  ),
  ag.cause(
    'id~cause',
    'Gegen welche Befunde richten sich die Behauptungen der „Intelligent-Design“-Bewegung, und welcher Befund spricht dagegen? Ordne zu. Ein Befund bleibt übrig.',
    [
      ['Behauptung: Das Bakteriengeißel-System ist nicht auf Vorstufen zurückführbar', 'Teilstrukturen erfüllen in anderen Zusammenhängen eigene Funktionen'],
      ['Behauptung: Das Auge ist zu komplex, um schrittweise zu entstehen', 'Lebende Tiere zeigen Zwischenstufen vom Lichtsinn bis zum Linsenauge'],
      ['Behauptung: Es gibt keine Übergangsfossilien', 'Fossilien von Urvögeln und frühen Walen zeigen Übergangsmerkmale'],
    ],
    ['Alle genannten Behauptungen wurden bisher nicht untersucht'],
    'Die Behauptungen wurden anhand von Befunden aus Biochemie, Vergleichender Anatomie und Paläontologie geprüft. Die Gegenbefunde zeigen, dass die behaupteten Hindernisse nicht bestehen.',
    'Die Bewegung gilt nicht als Naturwissenschaft, weil sie keine überprüfbaren Vorhersagen liefert. Gerichte in den USA entschieden, dass sie nicht in den Biologieunterricht gehört.',
  ),
  ag.calc(
    'zeitskala~calc',
    'Die gesamte Erdgeschichte von 4,5 Milliarden Jahren wird auf einen Tag (86 400 s) gestaucht. Der moderne Mensch gibt es seit etwa 300 000 Jahren. Wie viele Sekunden vor Mitternacht erscheint er, auf ganze Sekunden gerundet?',
    6,
    's',
    '300 000 : 4 500 000 000 · 86 400 s ≈ 5,8 s, gerundet 6 s',
    'Der Anteil an der Erdgeschichte wird auf die Sekunden eines Tages übertragen.',
    'Die Darstellung macht das Ausmaß der Zeiträume sichtbar. Für eine Veränderung durch Evolution steht sehr viel Zeit zur Verfügung.',
  ),
  ag.cause(
    'vorhersage~cause',
    'Welche Vorhersage folgt aus der Hypothese? Ordne zu. Eine Vorhersage bleibt übrig.',
    [
      ['Wale stammen von landlebenden Verwandten der Paarhufer ab', 'Es gibt fossile Formen mit Hinterbeinen und walartigen Schädelmerkmalen'],
      ['Alle Lebewesen haben einen gemeinsamen Ursprung', 'Der genetische Code ist bei allen Lebewesen weitgehend gleich'],
      ['Antibiotika üben einen Selektionsdruck auf Bakterienpopulationen aus', 'Der Anteil resistenter Bakterien nimmt bei Antibiotikaeinsatz zu'],
    ],
    ['Alle Arten sind seit ihrer Entstehung unverändert geblieben'],
    'Eine gute Hypothese liefert Folgerungen, die ihr widersprechen könnten. Diese Folgerungen können durch Funde oder Experimente bestätigt oder widerlegt werden.',
    'Viele Vorhersagen aus der Evolutionstheorie wurden später durch Funde bestätigt. Das stützt ihren Status als gut belegte Theorie.',
  ),
  ag.multi(
    'weltbild~multi',
    'Welche Merkmale kennzeichnen naturwissenschaftliche Erkenntnisgewinnung? Wähle alle zutreffenden aus.',
    [
      'Aussagen müssen durch Beobachtung oder Experiment prüfbar sein.',
      'Erklärungen verzichten auf übernatürliche Ursachen.',
      'Ergebnisse müssen von anderen Forschenden wiederholt werden können.',
    ],
    [
      'Gut gesicherte Theorien gelten für alle Zeiten als endgültig bewiesen.',
      'Eine Aussage gilt als wahr, wenn viele Menschen an sie glauben.',
      'Anerkannte Autoritäten entscheiden, welche Hypothese gilt.',
    ],
    'Naturwissenschaftliche Aussagen werden an der Wirklichkeit geprüft und sind jederzeit durch neue Befunde revidierbar. Das unterscheidet sie von Aussagen, die sich auf Glauben oder Autorität stützen.',
    'Die Überprüfbarkeit durch andere sorgt dafür, dass Irrtümer erkannt werden. Veröffentlichungen werden daher vor ihrer Annahme von Fachleuten begutachtet.',
  ),
  ag.calc(
    'stasis~calc',
    'Eine Art zeigt im Fossilbericht über 5 Millionen Jahre kaum Veränderung. Dann ändert sie sich innerhalb von 50 000 Jahren stark. Wie viel Prozent des Zeitraums von 5 Millionen Jahren entfallen auf die Phase der raschen Änderung?',
    1,
    '%',
    '50 000 : 5 000 000 = 0,01 = 1 %',
    'Der Zeitraum der Veränderung wird auf die gesamte Zeitspanne bezogen.',
    'Auf geologischen Zeitskalen sind 50 000 Jahre sehr kurz. Im Fossilbericht erscheint eine solche Änderung deshalb als Sprung.',
  ),
)

// ═══ lb4 Molekulare Homologien und Stammbäume ═════════════════════════════════════

const ph = bank(NS, 'phyl', 'Wikipedia: Molekulare Phylogenetik', W + 'Molekulare_Phylogenetik')

const hybridZeit = (t: number): number => 0.3 * t

const PHYLOGENIE = gen(
  ph.sort(
    'hybrid~sort',
    'Bei der DNA-Hybridisierung wird die Schmelztemperatur der Hybrid-DNA aus je einem Strang von Mensch und einer Vergleichsart gemessen. Ordne die Vergleichsarten von der geringsten zur größten Verwandtschaftsdistanz, bezogen auf den in dieser Aufgabe gegebenen Rückgang der Schmelztemperatur ΔT.',
    [
      'Art A (ΔT = 1,6 °C)',
      'Art B (ΔT = 2,3 °C)',
      'Art C (ΔT = 3,6 °C)',
      'Art D (ΔT = 7,3 °C)',
    ],
    'Je mehr Basenpaarungen in der Hybrid-DNA nicht passen, desto früher schmilzt der Doppelstrang. Der Rückgang der Schmelztemperatur ist deshalb ein Maß für den Unterschied der Sequenzen.',
    'Das Verfahren wurde in den 1980er Jahren zum Vergleich von Primaten und Vögeln genutzt. Heute ersetzt der direkte Sequenzvergleich es weitgehend.',
  ),
  ph.mc(
    'hybrid~mc',
    'Der Rückgang der Schmelztemperatur ΔT einer Hybrid-DNA zwischen zwei Arten ist größer als der einer Hybrid-DNA zwischen zwei anderen Arten. Welche Aussage ist begründet?',
    'Die Sequenzen der ersten beiden Arten unterscheiden sich stärker, deshalb passen weniger Basen zusammen.',
    [
      'Die ersten beiden Arten haben mehr gemeinsame Basenpaare und sind deshalb enger verwandt.',
      'Die Hybrid-DNA der ersten beiden Arten enthält mehr Guanin und ist deshalb stabiler.',
      'Die ersten beiden Arten besitzen eine größere Zahl von Chromosomen.',
    ],
    'Im Doppelstrang halten Wasserstoffbrücken die Basen zusammen. Fehlpaarungen verringern diese Haltekräfte und senken den Schmelzpunkt.',
    'Aus der Differenz der Schmelztemperaturen lassen sich Verwandtschaftsgrade und grobe Trennungszeiten schätzen. Voraussetzung ist eine annähernd gleichmäßige Änderung der Sequenzen.',
  ),
  ph.calc(
    'upgma~calc',
    'Ein Stammbaum soll aus Distanzen berechnet werden (UPGMA). Gegeben sind die Distanzen A–B = 4, A–C = 10 und B–C = 10. Zuerst werden A und B zusammengefasst, die Astlänge von jeder Art zum gemeinsamen Knoten ist die halbe Distanz. Der Knoten (AB) hat zu C die Distanz 10, sein Abstand zur Wurzel beträgt 5. Wie lang ist der Ast vom Knoten (AB) zur Wurzel?',
    3,
    '',
    'Höhe von (AB) = 4 : 2 = 2; Höhe der Wurzel = 10 : 2 = 5; Ast = 5 − 2 = 3',
    'Die Höhe eines Knotens ist die halbe Distanz der zusammengefassten Gruppen. Die Astlänge ist die Differenz der Höhen.',
    'Das Verfahren setzt eine gleichmäßige Änderungsrate in allen Linien voraus. Man bezeichnet das als molekulare Uhr.',
  ),
  ph.calc(
    'cytc~calc',
    'Cytochrom c besteht bei zwei Arten aus je 104 Aminosäuren, von denen sich in dieser Aufgabe 13 unterscheiden. Wie viel Prozent der Aminosäuren sind verschieden?',
    12.5,
    '%',
    '13 : 104 = 0,125 = 12,5 %',
    'Die Zahl der Unterschiede wird auf die Gesamtzahl bezogen.',
    'Das Protein ist für den Vergleich zwischen weit entfernten Arten geeignet, weil seine Funktion in der Atmungskette stark eingeschränkt ist. Viele Positionen sind deshalb konserviert.',
  ),
  seqGen(
    'seq-mut~mutate',
    'Beim Vergleich homologer Gene zweier Arten werden einzelne Basenaustausche festgestellt. Ob ein Austausch die Aminosäure verändert, hängt vom Codon ab. Viele Austausche bleiben daher ohne Folge für das Protein.',
    'Wikipedia: Molekulare Phylogenetik',
    W + 'Molekulare_Phylogenetik',
    {
      question: 'Die mRNA-Abschnitte zweier Arten werden verglichen: Art A oben, Art B unten. Bestimme die Veränderung.',
      mode: 'mutate',
      sequence: 'AUGGCUGAAUUC',
      mutation: { kind: 'substitution', position: 8, to: 'G' },
      solution: 'Substitution an Base 9, stumme Mutation (Glu bleibt Glu)',
      explanation: 'GAA wird zu GAG. Beide Codons stehen für Glutaminsäure, die Aminosäuresequenz bleibt gleich.',
    },
  ),
  seqGen(
    'seq-trans~translate',
    'Beim Sequenzvergleich werden zunächst die Aminosäuresequenzen der Arten bestimmt. Erst der Vergleich zeigt, an welchen Stellen sich Proteine unterscheiden. Der Code wird dabei mithilfe der Codesonne oder -tabelle gelesen.',
    'Wikipedia: Molekulare Phylogenetik',
    W + 'Molekulare_Phylogenetik',
    {
      question: 'Übersetze den mRNA-Abschnitt der Art A in die Aminosäuresequenz, um sie mit der der Art B vergleichen zu können.',
      mode: 'translate',
      sequence: 'AUGAAAGGCUUUUAA',
      solution: 'Met–Lys–Gly–Phe–Stop',
      explanation: 'AUG = Met, AAA = Lys, GGC = Gly, UUU = Phe, UAA = Stoppcodon.',
    },
  ),
  ph.classify(
    'domaenen~classify',
    'Welcher Domäne des Lebens ordnet der Vergleich der rRNA die Merkmale zu? Ordne zu.',
    ['Bacteria', 'Archaea', 'Eukarya'],
    [
      ['Zellwand aus Murein (Peptidoglykan)', 0],
      ['Ringförmiges Chromosom ohne Zellkern, Zellmembran mit Esterlipiden', 0],
      ['Membranlipide mit Etherbindungen', 1],
      ['Ringförmiges Chromosom mit histonähnlichen Proteinen, kein Zellkern', 1],
      ['Zellkern und Mitochondrien', 2],
      ['Ribosomen größer, Chromosomen im Zellkern', 2],
    ],
    'Carl Woese verglich die Sequenzen der ribosomalen RNA und ordnete die Lebewesen in drei Domänen. Zwei davon besitzen keinen Zellkern, unterscheiden sich aber stark im Aufbau.',
    'Die Bakterien und die Archaeen sind nicht näher miteinander verwandt als jede der beiden Gruppen mit den Eukaryoten. Das Ergebnis veränderte den Stammbaum des Lebens grundlegend.',
  ),
  ph.mc(
    'rrna~mc',
    'Warum eignet sich die Sequenz der ribosomalen RNA für Vergleiche zwischen allen Lebewesen?',
    'Sie kommt in allen Zellen vor, ist lebenswichtig und hat konservierte und veränderliche Abschnitte.',
    [
      'Sie ist die einzige Nukleinsäure, die ohne jede Mutation an Nachkommen weitergegeben wird.',
      'Sie unterscheidet sich zwischen allen Arten vollständig und ist daher stets eindeutig.',
      'Sie wird nur bei höheren Lebewesen gebildet und erlaubt so die Rangordnung der Arten.',
    ],
    'Gut geeignete Vergleichsmoleküle sind in allen betrachteten Gruppen vorhanden und ändern sich in der Evolution langsam. Veränderliche Abschnitte lösen nahe Verwandte auf, konservierte weit entfernte.',
    'Die ribosomale RNA liegt in vielen Kopien vor und lässt sich daher leicht nachweisen. Deshalb sind Datenbanken mit rRNA-Sequenzen sehr umfangreich.',
  ),
  ph.cause(
    'endosymbiose~cause',
    'Welcher Sequenzbefund stützt die Endosymbiontentheorie? Ordne zu. Ein Befund bleibt übrig.',
    [
      ['Vergleich der rRNA aus Mitochondrien mit der von Bakterien', 'Die nächsten Verwandten sind α-Proteobakterien'],
      ['Vergleich der rRNA aus Chloroplasten mit der von Bakterien', 'Die nächsten Verwandten sind Cyanobakterien'],
      ['Aufbau der Erbinformation in Mitochondrien und Chloroplasten', 'Meist ringförmige DNA ohne Histone wie bei Bakterien'],
    ],
    ['Die Erbinformation der Organellen ist mit der des Zellkerns identisch'],
    'Mitochondrien und Chloroplasten besitzen eine eigene DNA und eigene Ribosomen. Aus deren Sequenzen lässt sich ablesen, mit welchen Bakterien sie am nächsten verwandt sind.',
    'Die Theorie gilt als gut belegt, weil sich mehrere unabhängige Befunde decken. Dazu gehören Membranaufbau, Teilung und Sequenzvergleich.',
  ),
  ph.mc(
    'hgt~mc',
    'Warum lässt sich die Verwandtschaft von Bakterien nicht immer in einem einfachen, verzweigten Stammbaum darstellen?',
    'Gene können zwischen nicht verwandten Arten übertragen werden, daher weichen Genstammbäume ab.',
    [
      'Bakterien haben keine Gene, die sich zwischen verschiedenen Arten vergleichen lassen.',
      'Die Bakterien vermehren sich geschlechtlich und mischen dadurch ihr Erbgut ständig.',
      'Bakterien ändern ihre Gene nur gezielt und nicht zufällig, daher fehlen Unterschiede.',
    ],
    'Der Gentransfer erfolgt durch Aufnahme von DNA, durch Plasmide oder durch Viren. Er verknüpft Zweige des Stammbaums, die sonst getrennt wären.',
    'Man spricht deshalb statt eines Baumes auch von einem Netz. Die Bedeutung des Gentransfers ist für Bakterien und Archaeen besonders groß.',
  ),
  ph.classify(
    'ortho~classify',
    'Liegen orthologe oder paraloge Gene vor? Ordne zu.',
    ['Orthologe (nach Artaufspaltung)', 'Paraloge (nach Genverdopplung)'],
    [
      ['Hämoglobin-α-Gen von Mensch und Schimpanse', 0],
      ['Myoglobin-Gen von Mensch und Pferd', 0],
      ['Hämoglobin-α- und Hämoglobin-β-Gen im Menschen', 1],
      ['Zwei Opsin-Gene für Rot- und Grünsehen auf dem X-Chromosom des Menschen', 1],
    ],
    'Für Stammbäume der Arten werden orthologe Gene verglichen. Paraloge Gene entstanden durch Verdopplung im selben Genom und haben danach oft unterschiedliche Aufgaben übernommen.',
    'Wer beide verwechselt, erhält falsche Verwandtschaftsbeziehungen. Deshalb wird vor dem Vergleich geprüft, wie die Gene verwandt sind.',
  ),
  ph.text(
    'mrca~text',
    'Wie nennt man den jüngsten Vorfahren, von dem zwei Arten gemeinsam abstammen? Gib den deutschen Begriff ein.',
    ['letzter gemeinsamer Vorfahre', 'jüngster gemeinsamer Vorfahre', 'gemeinsamer Vorfahre', 'letzter gemeinsamer Vorfahr', 'jüngster gemeinsamer Vorfahr'],
    'letzter gemeinsamer Vorfahre',
    'Im Stammbaum entspricht er dem Verzweigungspunkt, an dem sich die beiden Linien trennen. Er muss nicht fossil bekannt sein.',
    'Verschiedene Paare von Arten haben verschiedene gemeinsame Vorfahren. Je weiter zurück er liegt, desto größer sind meist die Sequenzunterschiede.',
  ),
  ph.calc(
    'bootstrap~calc',
    'Ein Stammbaum wird aus einer Sequenzmatrix 1 000-mal mit zufällig neu gezogenen Positionen berechnet. In 940 Wiederholungen entsteht dieselbe Gruppierung. Wie hoch ist der Bootstrap-Wert in Prozent?',
    94,
    '%',
    '940 : 1 000 = 0,94 = 94 %',
    'Die Zahl der übereinstimmenden Wiederholungen wird auf alle Wiederholungen bezogen.',
    'Der Wert gibt an, wie stabil eine Gruppierung gegenüber Zufallsschwankungen in den Daten ist. Hohe Werte sprechen für eine gut gestützte Verzweigung.',
  ),
  ph.multi(
    'molekular~multi',
    'Welche Vorteile haben molekulare Daten gegenüber rein morphologischen Merkmalen für Stammbäume? Wähle alle zutreffenden aus.',
    [
      'Sie liefern sehr viele Merkmale, die sich statistisch auswerten lassen.',
      'Sie erlauben den Vergleich von Organismen ohne gemeinsame Körpermerkmale.',
      'Sie können auch für Arten ohne Fossilien gewonnen werden.',
    ],
    [
      'Sie ergeben immer genau denselben Stammbaum wie morphologische Merkmale.',
      'Sie sind frei von Rückmutationen und Mehrfachaustauschen.',
      'Sie ersetzen Fossilien bei der absoluten Altersbestimmung vollständig.',
    ],
    'Gen- und Proteinsequenzen sind in allen Lebewesen vorhanden und lassen sich genau vergleichen. Auch molekulare Daten haben Fehlerquellen, etwa mehrfache Austausche an derselben Stelle.',
    'Die besten Ergebnisse entstehen durch die Kombination beider Datenarten. Unterschiedliche Bäume weisen oft auf Konvergenzen oder Gentransfer hin.',
  ),
  ph.curve(
    'divergenz~kurve',
    'Sequenzen verändern sich im Lauf der Zeit durch Mutationen. Bei annähernd gleichmäßiger Änderungsrate wächst der Unterschied mit der Zeit seit der Trennung der Linien.',
    {
      question:
        'Zeichne den Rückgang der Schmelztemperatur ΔT einer Hybrid-DNA in Abhängigkeit von der Zeit seit der Trennung der Arten. In dieser Aufgabe beträgt er 0,3 °C je 1 Million Jahre und ist ab 0 Jahren null. Zeichne bis 20 Millionen Jahre.',
      xAxis: { min: 0, max: 20, step: 5, label: 'Zeit seit Trennung in Mio. a' },
      yAxis: { min: 0, max: 7, step: 1, label: 'ΔT in °C' },
      target: { type: 'samples', points: samples(hybridZeit, 0, 20, 20) },
      tolerance: { abs: 0.7 },
      xTolerance: 0.08,
      features: [
        { type: 'passesThrough', x: 0, y: 0 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 20 },
      ],
      solution: 'Eine Gerade durch den Ursprung mit dem Wert 6 °C bei 20 Millionen Jahren.',
      explanation: 'Bei gleichmäßiger Änderung wächst der Unterschied proportional zur Zeit. Das ist die Grundlage der molekularen Uhr.',
    },
  ),
  ph.cloze(
    'hybrid~cloze',
    'Ergänze die fehlenden Begriffe.',
    'Bei der DNA-Hybridisierung entstehen Doppelstränge aus je einem Strang zweier Arten. Je mehr Basen fehlgepaart sind, desto ___ ist die Schmelztemperatur und desto ___ sind die Arten verwandt.',
    [['niedriger', 'geringer', 'tiefer'], ['entfernter', 'weniger eng', 'weitläufiger']],
    'Die Hybrid-DNA dient als Maß für die Ähnlichkeit der Sequenzen. Die Schmelztemperatur des Doppelstrangs hängt von der Zahl passender Basenpaare ab.',
    'Für den Vergleich werden Einzelstränge markiert und anschließend bei steigender Temperatur getrennt. Der Rückgang der Schmelztemperatur wird mit einer Referenz verglichen.',
  ),
)

// ═══ lb4 Stammesgeschichte und kulturelle Evolution ═══════════════════════════════════

const mn = bank(NS, 'mensch', 'Wikipedia: Evolution des Menschen', W + 'Evolution_des_Menschen')

/** Hirnvolumen in cm³ gegen das Alter in Mio. Jahren (in dieser Aufgabe gegebene Stützpunkte). */
const hirnPunkte: Array<[number, number]> = [
  [0, 1350],
  [0.3, 1350],
  [1, 950],
  [2, 600],
  [3.5, 450],
  [4, 450],
]
const hirnVolumen = (t: number): number => {
  for (let i = 1; i < hirnPunkte.length; i++) {
    const [x0, y0] = hirnPunkte[i - 1]!
    const [x1, y1] = hirnPunkte[i]!
    if (t <= x1) return y0 + ((y1 - y0) * (t - x0)) / (x1 - x0)
  }
  return 450
}
const c14 = (t: number): number => 100 * 0.5 ** (t / 5.73)

const MENSCH = gen(
  mn.calc(
    'c14~calc',
    'Ein Knochenfund enthält noch 25 % des ursprünglichen Gehalts an ¹⁴C. Die Halbwertszeit von ¹⁴C beträgt 5 730 Jahre. Wie alt ist der Fund in Jahren?',
    11460,
    'Jahre',
    '25 % = (½)² → zwei Halbwertszeiten: 2 · 5 730 = 11 460 Jahre',
    'Zuerst wird bestimmt, wie viele Halbwertszeiten vergangen sind.',
    'Die Methode gilt für organisches Material bis zu einem Alter von etwa 50 000 Jahren. Danach ist zu wenig ¹⁴C übrig, um es verlässlich zu messen.',
  ),
  mn.curve(
    'c14~kurve',
    'Radioaktive Isotope zerfallen mit einer festen Halbwertszeit. Nach jeder Halbwertszeit ist nur noch die Hälfte des ¹⁴C vorhanden.',
    {
      question:
        'Zeichne den Anteil des noch vorhandenen ¹⁴C in Abhängigkeit vom Alter einer Probe bis 25 000 Jahre. Die Halbwertszeit beträgt 5 730 Jahre. Am Anfang sind es 100 %.',
      xAxis: { min: 0, max: 25, step: 5, label: 'Alter in 1 000 Jahren' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Anteil ¹⁴C in %' },
      target: { type: 'samples', points: samples(c14, 0, 25, 50) },
      tolerance: { abs: 9 },
      xTolerance: 0.06,
      features: [
        { type: 'startsAt', y: 100, tol: 8 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 25 },
        { type: 'passesThrough', x: 5.73, y: 50, tolX: 1.5, tolY: 10 },
      ],
      solution: 'Exponentiell fallende Kurve mit 100 % bei 0, 50 % bei 5 730 Jahren und etwa 25 % bei 11 460 Jahren.',
      explanation: 'Die Kurve verläuft zunächst steil und dann flacher. In gleichen Zeitabständen halbiert sich der Wert.',
    },
  ),
  mn.curve(
    'hirn~kurve',
    'Das Gehirnvolumen nahm in der Stammesgeschichte des Menschen zu. Die Zunahme verlief in der jüngeren Zeit schneller als bei den ältesten Vertretern.',
    {
      question:
        'Zeichne das Gehirnvolumen in Abhängigkeit vom Alter der Fossilien. In dieser Aufgabe sind es heute etwa 1 350 cm³, vor 1 Mio. Jahren etwa 950 cm³, vor 2 Mio. Jahren etwa 600 cm³ und vor 3,5 Mio. Jahren etwa 450 cm³.',
      xAxis: { min: 0, max: 4, step: 1, label: 'Alter in Mio. Jahren' },
      yAxis: { min: 0, max: 1500, step: 300, label: 'Gehirnvolumen in cm³' },
      target: { type: 'samples', points: samples(hirnVolumen, 0, 4, 40) },
      tolerance: { abs: 170 },
      xTolerance: 0.1,
      features: [{ type: 'monotonic', dir: 'decreasing', from: 0, to: 3.5 }],
      solution: 'Von etwa 1 350 cm³ heute fallend auf etwa 450 cm³ bei 3,5 Mio. Jahren, am stärksten zwischen 0 und 2 Mio. Jahren.',
      explanation: 'Die Kurve zeigt die Zunahme des Gehirnvolumens in Richtung Gegenwart. Die Werte sind gerundet und gelten für typische Vertreter der Zeitabschnitte.',
    },
  ),
  mn.classify(
    'bipedie~classify',
    'Spricht das Skelettmerkmal für aufrechten Gang oder für Klettern auf allen Vieren? Ordne zu.',
    ['Spricht für aufrechten Gang', 'Spricht für Klettern oder vierfüßige Fortbewegung'],
    [
      ['Das Hinterhauptsloch liegt weit unten an der Schädelbasis', 0],
      ['Das Becken ist kurz, breit und schüsselförmig', 0],
      ['Die Wirbelsäule ist doppelt S-förmig gebogen', 0],
      ['Die Arme sind lang, die Fingerknochen gekrümmt', 1],
      ['Die große Zehe ist abspreizbar und greifend', 1],
      ['Das Becken ist lang und schmal', 1],
    ],
    'Die Fortbewegungsweise prägt den Bau von Becken, Wirbelsäule, Schädel und Füßen. Aus Fossilien lässt sich deshalb auf sie schließen.',
    'Manche frühen Vertreter zeigen Merkmale von beiden Weisen. Das spricht für einen schrittweisen Übergang.',
  ),
  mn.cause(
    'ooa~cause',
    'Welche Aussage stützt der Befund im Zusammenhang mit der Out-of-Africa-Hypothese? Ordne zu. Eine Aussage bleibt übrig.',
    [
      ['Die genetische Vielfalt ist in afrikanischen Populationen am größten', 'Die Menschen existieren dort am längsten und haben mehr Zeit für Mutationen gehabt'],
      ['Die tiefsten Verzweigungen im mtDNA-Stammbaum liegen in Afrika', 'Die ältesten Linien stammen aus Afrika'],
      ['Alle heutigen Menschen unterscheiden sich genetisch nur wenig', 'Die gemeinsame Abstammung ist erdgeschichtlich jung'],
    ],
    ['In jeder Weltregion haben sich Menschen vollständig unabhängig entwickelt'],
    'Nach der Out-of-Africa-Hypothese entstand der moderne Mensch in Afrika und breitete sich von dort aus. Die genetischen Daten sprechen gegen eine vollständig unabhängige Entwicklung in verschiedenen Regionen.',
    'Heute wird ein Modell diskutiert, bei dem sich frühe Menschengruppen teilweise mit anderen Formen vermischt haben. Die Mehrzahl der Gene stammt aus Afrika.',
  ),
  mn.calc(
    'neandertaler~calc',
    'Ein menschliches Genom hat etwa 3 Milliarden Basenpaare. In dieser Aufgabe stammen 2 % davon von Neandertalern. Wie viele Millionen Basenpaare sind das?',
    60,
    'Mio. Basenpaare',
    '2 % von 3 000 Millionen = 60 Millionen',
    'Der Prozentsatz wird auf die Gesamtzahl der Basenpaare angewandt.',
    'Bei heutigen Menschen außerhalb Afrikas sind es etwa 1 bis 2 Prozent Neandertaler-DNA. Sie geht auf Vermischung vor rund 50 000 Jahren zurück.',
  ),
  mn.mc(
    'laktase~mc',
    'Die Fähigkeit, Milchzucker auch im Erwachsenenalter zu verdauen, ist in Bevölkerungen mit langer Milchviehhaltung häufig. Welche Erklärung ist begründet?',
    'Wo Milch wichtig für die Ernährung war, hatten Träger der Mutation einen Vorteil, das Allel nahm zu.',
    [
      'Milchverzehr verändert das Gen jedes Einzelnen, und diese Veränderung wird vererbt.',
      'Die Mutation entstand gezielt, weil die Bevölkerung Milch dringend benötigte.',
      'Das Allel verbreitete sich allein durch Zufall und brachte keinerlei Vorteil.',
    ],
    'Eine Mutation, die die Laktase im Erwachsenenalter aktiv hält, wirkt sich nur in bestimmten Umwelten vorteilhaft aus. Die Kultur der Milchnutzung veränderte also die Selektion.',
    'Man nennt dieses Zusammenwirken Gen-Kultur-Koevolution. Die Mutation ist an mehreren Stellen der Erde unabhängig entstanden.',
  ),
  mn.sort(
    'werkzeug~sort',
    'Ordne die Werkzeugkulturen vom ältesten zum jüngsten Beginn.',
    [
      'Oldowan (einfache Geröllgeräte)',
      'Acheuléen (Faustkeile)',
      'Moustérien (Abschlaggeräte mit Zurichtung)',
      'Aurignacien (Klingen, Kunst, Schmuck)',
    ],
    'Mit der Zeit werden Werkzeuge vielfältiger und weiter spezialisiert. Der Fund der Geräte lässt sich meist anhand der Schichten datieren.',
    'Die Kulturen sind jeweils bestimmten Menschenformen zugeordnet, die Zuordnungen überschneiden sich aber. Neue Funde verschieben die Altersangaben immer wieder.',
  ),
  mn.classify(
    'kultur~classify',
    'Gehört die Eigenschaft zur biologischen oder zur kulturellen Evolution? Ordne zu.',
    ['Biologische Evolution', 'Kulturelle Evolution'],
    [
      ['Weitergabe über Gene an die Nachkommen', 0],
      ['Veränderung durch Mutation und Rekombination', 0],
      ['Anpassung verläuft über viele Generationen', 0],
      ['Weitergabe durch Sprache, Schrift und Nachahmung', 1],
      ['Erworbenes Wissen wird auch an nicht verwandte Personen weitergegeben', 1],
      ['Veränderungen können innerhalb einer Generation auftreten', 1],
    ],
    'Die kulturelle Evolution beruht auf Tradition und Lernen. Beim Menschen wirkt sie schneller als die biologische Evolution.',
    'Beide Prozesse beeinflussen einander. Kulturelle Entwicklungen verändern die Umwelt und damit auch die biologische Selektion.',
  ),
  mn.calc(
    'variabilitaet~calc',
    'In einer Untersuchung der genetischen Variabilität des Menschen liegen in dieser Aufgabe 85 % der Variation innerhalb von Populationen und 6 % zwischen Populationen derselben Großgruppe. Wie viel Prozent der Variation liegen zwischen den Großgruppen?',
    9,
    '%',
    '100 % − 85 % − 6 % = 9 %',
    'Die Anteile ergeben zusammen 100 %. Der gesuchte Anteil ist der Rest.',
    'Die meiste genetische Variation besteht innerhalb von Bevölkerungen. Das spricht gegen scharfe biologische Grenzen zwischen Gruppen.',
  ),
  mn.mc(
    'rasse~mc',
    'Warum ist der Begriff „Rasse“ für den Menschen biologisch nicht tragfähig?',
    'Die genetische Variation liegt überwiegend innerhalb von Populationen, scharfe Gruppengrenzen fehlen.',
    [
      'Alle Menschen sind genetisch vollkommen identisch und unterscheiden sich nicht.',
      'Menschen unterscheiden sich äußerlich nicht voneinander und sind nicht vergleichbar.',
      'Der Begriff ist unbrauchbar, weil Menschen biologisch gar keine Säugetiere sind.',
    ],
    'Merkmale wie Hautfarbe sind an Umweltbedingungen wie Sonneneinstrahlung gekoppelt und ändern sich entlang von Gradienten. Sie sind kein Hinweis auf getrennte Abstammungslinien.',
    'Eine Einteilung in Rassen findet in der Genetik keine Stütze. Rassistische Ideologien beruhen auf wissenschaftlich unhaltbaren Annahmen.',
  ),
  mn.match(
    'fossil~match',
    'Ordne den fossilen Formen ihre Merkmale zu. Ein Merkmal passt zu keiner Form.',
    ['Australopithecus afarensis („Lucy“)', 'Homo erectus', 'Homo neanderthalensis', 'Homo floresiensis'],
    [
      'Aufrechter Gang bei kleinem Gehirn von etwa 400 bis 500 cm³ und mit Klettermerkmalen',
      'Weit verbreitete Form mit einem Gehirnvolumen zwischen 800 und 1 100 cm³',
      'Kräftig gebauter Mensch Europas und Vorderasiens mit Kälteanpassung, dessen DNA teils im heutigen Menschen vorkommt',
      'Kleinwüchsige Form von einer indonesischen Insel',
    ],
    'Direkter Vorfahre des heutigen Schimpansen',
    'Die Formen stammen aus unterschiedlichen Zeiträumen und von verschiedenen Kontinenten. Sie bilden eher ein Gebüsch aus Linien als eine einzelne Reihe.',
    'Der Mensch stammt nicht von lebenden Menschenaffen ab. Beide gehen auf gemeinsame Vorfahren zurück.',
  ),
  mn.mc(
    'mtdna~mc',
    'Warum wird mitochondriale DNA häufig für Stammbäume des Menschen genutzt?',
    'Sie wird nur über die Mutter vererbt und rekombiniert nicht, Mutationen lassen sich so verfolgen.',
    [
      'Sie stammt von beiden Eltern und mischt sich in jeder Generation vollständig neu.',
      'Sie mutiert nie und bleibt daher über alle Generationen hinweg völlig unverändert.',
      'Sie liegt als einzige DNA im Zellkern und ist dort besonders gut zugänglich für Tests.',
    ],
    'Die Weitergabe ohne Rekombination erlaubt es, Verwandtschaftslinien über viele Generationen zu verfolgen. Zusätzlich liegt die DNA in vielen Kopien pro Zelle vor.',
    'Die Methode betrachtet nur die mütterliche Linie. Ergänzend werden Y-Chromosom und Kerngenom untersucht.',
  ),
  mn.sort(
    'stamm~sort',
    'Ordne die Gruppen nach dem Zeitpunkt ihres ersten Auftretens im Fossilbericht, beginnend mit der ältesten.',
    [
      'Ardipithecus ramidus',
      'Australopithecus afarensis',
      'Homo habilis',
      'Homo erectus',
      'Homo sapiens',
    ],
    'Die Altersangaben beruhen auf radiometrischer Datierung und der Lage in den Schichten. Neue Funde können die Zeitpunkte verschieben.',
    'Die zeitliche Abfolge zeigt nicht, dass jede Form aus der vorherigen hervorgegangen ist. Mehrere Arten lebten zeitweise nebeneinander.',
  ),
  mn.calc(
    'ausbreitung~calc',
    'Menschen breiteten sich nach dieser Aufgabe in etwa 25 000 Jahren von Ostafrika über etwa 12 000 km nach Australien aus. Wie groß ist die mittlere Ausbreitungsgeschwindigkeit in Metern pro Jahr?',
    480,
    'm/Jahr',
    '12 000 000 m : 25 000 Jahre = 480 m/Jahr',
    'Die Strecke wird in Meter umgerechnet und durch die Zeit geteilt.',
    'Die Geschwindigkeit ist sehr gering. Die Ausbreitung verlief in vielen kleinen Schritten über zahlreiche Generationen.',
  ),
  mn.cloze(
    'denisova',
    'Ergänze den fehlenden Begriff.',
    'Aus fossiler DNA wurde gezeigt, dass sich Vorfahren des modernen Menschen mit ___ und mit Denisova-Menschen vermischten.',
    [['Neandertalern', 'Neandertaler', 'dem Neandertaler']],
    'Die Untersuchung alter DNA aus Knochen ist seit dem Jahr 2010 möglich geworden. Sie ergänzt Fossilfunde und Werkzeuge durch genetische Befunde.',
    'In den Genomen heutiger Menschen finden sich Anteile dieser Gruppen. Sie sind je nach Herkunft verschieden groß.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════════

export const BIOLOGIE_LK12_NEU_ERG_C3_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk12-lb4-progression': PROGRESSION,
  'bi-lk12-lb4-abgrenzung': ABGRENZUNG,
  'bi-lk12-lb4-phylogenie': PHYLOGENIE,
  'bi-lk12-lb4-mensch': MENSCH,
}
