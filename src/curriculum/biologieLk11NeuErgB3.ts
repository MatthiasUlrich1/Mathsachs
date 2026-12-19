/**
 * Biologie Jahrgangsstufe 11 Leistungskurs (Gymnasium Sachsen), Lernbereich 2 – Ergänzung B3:
 * Gärung im Vergleich zur Atmung, C4 und CAM im Vergleich, Energiefluss in der Zelle, Redoxbilanz, Enzymregulation.
 * Eigene IDs = bisher leere Themen, hier komplett neu gebaut (Werkzeugkasten `bank` aus `biologieLk11NeuErgB.ts`).
 * Abgrenzung: gaerung = Ablauf und Formen, gaerung-vergleich = Bilanz- und Versuchsvergleich mit der Atmung;
 * c3c4 = Grundprinzip, c4-cam = Standortanpassung, Tag-Nacht-Verlauf und Daten.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * ATP-Ausbeute der Zellatmung: etwa 30 bis 32 (aktuell), Schulbuchwert 36 bis 38; jeweils so gekennzeichnet.
 * Keine Bilder (keine geprüften frei lizenzierten Chloroplasten-/Mitochondrienbilder vorhanden).
 */
import type { Topic } from './types'
import { bank, gen, samples } from './biologieLk11NeuErgB'

// ═══ lb2 Gärung im Vergleich zur Atmung (Bilanz und Versuche) ═══════════════════

const gv = bank('ergB3', 'gaervgl', 'Wikipedia: Gärung', 'https://de.wikipedia.org/wiki/G%C3%A4rung')

const lactatStufentest = (v: number): number => 1 + 0.8 * Math.exp(0.28 * (v - 10))

const GAERUNG_VERGLEICH = gen(
  gv.calc(
    'glucosebedarf',
    'Eine Zelle benötigt 64 ATP. Bei der Gärung liefert eine Glucose in dieser Aufgabe 2 ATP, bei der Zellatmung 32 ATP (etwa 30 bis 32 nach neueren Angaben, Schulbuchwerte 36 bis 38). Wie viele Glucosemoleküle muss die Zelle bei Gärung mehr umsetzen als bei Zellatmung?',
    30,
    'Glucosemoleküle',
    '64 : 2 − 64 : 32 = 32 − 2 = 30',
    'Zuerst wird der Glucosebedarf für beide Wege berechnet, danach die Differenz gebildet.',
    'Der große Unterschied erklärt, warum Hefen bei Gärung sehr viel Zucker umsetzen. Auch Muskelzellen verbrauchen bei anaerober Arbeit schnell ihre Glucosevorräte.',
  ),
  gv.calc(
    'co2-mischung',
    'Eine Hefekultur setzt 3 mmol Glucose um: 1 mmol wird vollständig veratmet (6 CO₂ je Glucose), 2 mmol werden alkoholisch vergoren (2 CO₂ je Glucose). Wie viel mmol CO₂ entstehen insgesamt?',
    10,
    'mmol',
    '1 · 6 + 2 · 2 = 10',
    'Die CO₂-Mengen beider Wege werden getrennt berechnet und addiert.',
    'Aus der CO₂-Menge allein lässt sich nicht erkennen, ob geatmet oder vergoren wurde. Dazu muss zusätzlich der Sauerstoffverbrauch gemessen werden.',
  ),
  gv.calc(
    'energiedifferenz',
    'Ein ATP speichert in dieser Aufgabe 30 kJ. Wie viel kJ mehr werden je Glucose in ATP gespeichert, wenn die Zelle atmet (32 ATP) statt zu gären (2 ATP)?',
    900,
    'kJ',
    '(32 − 2) · 30 kJ = 900 kJ',
    'Die Differenz der ATP-Zahlen wird mit dem Energiegehalt je ATP multipliziert.',
    'Der Unterschied zeigt, wie viel Energie bei der Gärung in den Produkten verbleibt. In Ethanol und Lactat steckt noch ein großer Teil der Energie der Glucose.',
  ),
  gv.classify(
    'unterschied',
    'Gilt die Aussage nur für die Zellatmung, nur für die Gärung oder für beides? Ordne zu.',
    ['Nur Zellatmung', 'Nur Gärung', 'Beides'],
    [
      ['Der Citratzyklus ist beteiligt', 0],
      ['Hohe Energieausbeute je Glucose', 0],
      ['Pyruvat wird zur Regeneration von NAD⁺ reduziert', 1],
      ['Der Abbau läuft ohne Sauerstoff', 1],
      ['Glykolyse im Cytoplasma', 2],
      ['ATP-Bildung durch Substratkettenphosphorylierung', 2],
    ],
    'Beide Wege beginnen mit derselben Glykolyse. Sie unterscheiden sich im Schicksal des Pyruvats und im letzten Elektronenakzeptor.',
    'Bei der Atmung ist Sauerstoff der Elektronenakzeptor, bei der Gärung ein organisches Zwischenprodukt. Der Unterschied bestimmt, wie viel Energie aus der Glucose gewonnen wird.',
  ),
  gv.match(
    'endprodukte',
    'Ordne den Stoffwechselwegen ihre Endprodukte zu. Ein Endprodukt passt zu keinem Weg.',
    ['Zellatmung', 'Alkoholische Gärung', 'Milchsäuregärung', 'Buttersäuregärung'],
    [
      'CO₂ und Wasser',
      'Ethanol und CO₂',
      'Lactat',
      'Buttersäure, CO₂ und H₂',
    ],
    'Essigsäure durch Oxidation von Ethanol mit Sauerstoff',
    'Bei der Atmung wird Glucose vollständig oxidiert, bei den Gärungen bleiben organische Endprodukte mit viel Restenergie übrig. Die Essigsäurebildung aus Ethanol ist eine unvollständige Oxidation und keine Gärung.',
    'Die Endprodukte bestimmen den Einsatz in der Lebensmittelherstellung und in der Technik. Sie sind teils Genussmittel, teils Konservierungsstoffe.',
  ),
  gv.mc(
    'biomasse',
    'Hefe wird in zwei Ansätzen mit gleicher Zuckermenge kultiviert: einmal belüftet, einmal unter einer Paraffinölschicht ohne Sauerstoff. Der Ansatz ohne Sauerstoff bildet viel Ethanol, aber wenig Hefezellen. Warum?',
    'Die Gärung liefert wenig ATP je Zucker: Es wird viel Zucker umgesetzt, aber wenig Energie für Wachstum gewonnen.',
    [
      'Die Gärung hemmt die Zellteilung direkt, weil das gebildete Ethanol die DNA der Hefezellen verändert.',
      'Die Hefezellen bilden unter Luftabschluss keine Zellwände und können sich nicht vermehren.',
      'Unter Luftabschluss nimmt die Hefe weniger Zucker auf und verhungert dadurch langsam.',
    ],
    'Wachstum benötigt viel ATP für Synthesen. Der ATP-Gewinn der Gärung ist im Vergleich zur Atmung gering.',
    'Deshalb werden Hefen für die Backhefe-Herstellung belüftet kultiviert und für Wein und Bier ohne Sauerstoff angesetzt. Die Verfahren zielen auf verschiedene Produkte.',
  ),
  gv.cause(
    'versuch',
    'Welches Ergebnis ist zu erwarten? Ordne jedem Versuch das Ergebnis zu. Ein Ergebnis bleibt übrig.',
    [
      ['Hefe wird in belüfteter Zuckerlösung gerührt', 'Viel Biomasse, kaum Ethanol, die CO₂-Bildung stammt aus der Atmung'],
      ['Hefe wird luftdicht in Zuckerlösung verschlossen', 'Es entsteht viel Ethanol, die Zellzahl nimmt nur wenig zu'],
      ['Der belüfteten Hefe wird ein Hemmstoff der Atmungskette zugesetzt', 'Die Hefe wechselt zur Gärung und bildet nun Ethanol'],
    ],
    ['Die Hefe stirbt sofort ab, weil sie keine Gärung beherrscht'],
    'Hefen sind fakultativ anaerob. Sie wechseln je nach Sauerstoffangebot zwischen Atmung und Gärung und passen ihren Stoffwechsel an.',
    'Die Umstellung wird durch das Zusammenspiel von Enzymaktivitäten und Genregulation gesteuert. Sie ist Grundlage für Brau- und Backverfahren.',
  ),
  gv.curve(
    'lactat-stufentest~kurve',
    'Bei steigender Belastung bildet der Muskel zunehmend Milchsäure, weil die Atmung den Energiebedarf nicht mehr deckt. Die Lactatkonzentration im Blut ist ein Maß für diese Belastung.',
    {
      question:
        'Bei einem Stufentest auf dem Laufband wird die Geschwindigkeit schrittweise von 8 auf 18 km/h gesteigert. In dieser Aufgabe liegt die Lactatkonzentration bei 8 km/h bei etwa 1,5 mmol/L und bei 18 km/h bei etwa 8,5 mmol/L. Zeichne die Lactatkonzentration im Blut in Abhängigkeit von der Geschwindigkeit.',
      xAxis: { min: 8, max: 18, step: 2, label: 'Laufgeschwindigkeit in km/h' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Lactat in mmol/L' },
      target: { type: 'samples', points: samples(lactatStufentest, 8, 18, 40) },
      tolerance: { abs: 1 },
      xTolerance: 0.04,
      features: [{ type: 'monotonic', dir: 'increasing', from: 8, to: 18 }],
      solution: 'Zunächst flacher Verlauf bei etwa 1,5 bis 2 mmol/L, ab etwa 12 km/h immer steileres Ansteigen auf etwa 8,5 mmol/L.',
      explanation: 'Unterhalb der Schwelle wird Lactat ebenso schnell abgebaut wie gebildet, darüber häuft es sich an.',
    },
  ),
  gv.mc(
    'lactat-stufentest~mc',
    'Was bedeutet die „anaerobe Schwelle“ bei einem Stufentest?',
    'Ab dieser Belastung wird mehr Lactat gebildet als abgebaut werden kann, weil die Zellatmung den Energiebedarf nicht mehr allein deckt.',
    [
      'Ab dieser Belastung stellen die Muskelzellen die Zellatmung vollständig ein und gewinnen ATP nur noch aus Gärung.',
      'Ab dieser Belastung ist der Sauerstoffgehalt des Blutes auf null gesunken und die Zellen sterben ab.',
      'Ab dieser Belastung wird kein Lactat mehr gebildet, weil das Gleichgewicht zur Glucose verschoben wird.',
    ],
    'Schon bei geringer Belastung entsteht etwas Lactat, das von der Leber und vom Herzmuskel aufgenommen und weiter verwertet wird. Erst bei hoher Belastung wird der Abbau überfordert.',
    'Die Schwelle ist ein wichtiger Trainingsparameter. Ausdauertraining verschiebt sie zu höheren Belastungen, weil die Mitochondrienzahl in den Muskelzellen zunimmt.',
  ),
  gv.sort(
    'atp-quellen',
    'Ordne die ATP-Quellen des Muskels in der Reihenfolge, in der sie bei einem Sprint von etwa 400 Metern den Hauptteil des ATP liefern.',
    [
      'Der vorhandene ATP-Vorrat',
      'Kreatinphosphat überträgt Phosphat auf ADP',
      'Milchsäuregärung aus Glucose',
      'Zellatmung von Glucose und Fettsäuren',
    ],
    'Zunächst wird das vorhandene ATP genutzt, dann das schnell verfügbare Kreatinphosphat. Danach folgt die schnelle, aber ineffiziente Gärung, zuletzt die langsame, aber ergiebige Atmung.',
    'Jede Quelle hat eine eigene Kombination aus Schnelligkeit und Kapazität. Die Atmung hat die größte Kapazität, braucht aber eine Anlaufzeit.',
  ),
  gv.multi(
    'aussagen',
    'Welche Aussagen zum Vergleich von Zellatmung und Gärung treffen zu? Wähle alle zutreffenden aus.',
    [
      'Die Gärung liefert je Glucose deutlich weniger ATP als die Atmung.',
      'Bei der Atmung wird Glucose vollständig zu CO₂ oxidiert, bei der Gärung bleiben energiereiche Produkte zurück.',
      'Gärungen laufen auch in Zellen ohne Mitochondrien ab.',
    ],
    [
      'Bei der Gärung dient Sauerstoff als letzter Elektronenakzeptor.',
      'Die Endprodukte der Gärung sind energieärmer als CO₂ und Wasser.',
      'Die Glykolyse läuft nur bei der Atmung, nicht bei der Gärung ab.',
    ],
    'Die Gärung nutzt nur einen kleinen Teil der in der Glucose gespeicherten Energie. Sie benötigt keine Mitochondrien und keinen externen Elektronenakzeptor.',
    'In den Produkten steckt noch viel chemische Energie. Deshalb sind diese Stoffe Brennstoffe oder weiter verwertbar.',
  ),
  gv.text(
    'crabtree',
    'Wie heißt der Effekt, bei dem Hefe bei sehr hoher Glucosekonzentration auch bei ausreichend Sauerstoff Ethanol bildet? Gib den Namen ein (benannt nach einem Forscher).',
    ['Crabtree-Effekt', 'Crabtree Effekt', 'Crabtree'],
    'Crabtree-Effekt',
    'Der Effekt zeigt, dass die Gärung nicht nur bei Sauerstoffmangel auftritt. Bei viel Zucker können die Hefen schneller wachsen, wenn sie vergären.',
    'Eine ähnliche Erscheinung findet man bei vielen schnell wachsenden Tumorzellen. Sie wird nach einem anderen Forscher als Warburg-Effekt bezeichnet.',
  ),
  gv.mc(
    'ethanol-brennstoff',
    'Ethanol lässt sich als Brennstoff nutzen. Was zeigt das über die Gärung?',
    'Die Gärung oxidiert die Glucose nur teilweise, sodass im Ethanol noch viel Energie gebunden bleibt.',
    [
      'Die Gärung erzeugt Energie aus dem Nichts, weil Ethanol mehr Energie enthält als Glucose.',
      'Die Gärung bildet Ethanol aus CO₂ und Wasser unter Aufnahme von Lichtenergie.',
      'Die Gärung setzt die gesamte Energie der Glucose als Wärme frei und speichert nichts.',
    ],
    'Ein Brennstoff ist ein Stoff, der bei der Oxidation mit Sauerstoff viel Energie freisetzt. Je weniger ein Stoff bereits oxidiert ist, desto mehr Energie liefert er.',
    'Bioethanol wird aus Zucker oder Stärke durch Gärung gewonnen. Er ist dadurch ein Beispiel dafür, wie gespeicherte Sonnenenergie genutzt werden kann.',
  ),
  gv.cloze(
    'akzeptor',
    'Ergänze die fehlenden Begriffe.',
    'Bei der Zellatmung nimmt am Ende der Atmungskette ___ die Elektronen auf. Bei der Gärung dient ein organisches Zwischenprodukt wie ___ als Elektronenakzeptor.',
    [['Sauerstoff', 'O₂', 'O2'], ['Pyruvat', 'Acetaldehyd']],
    'Der letzte Elektronenakzeptor bestimmt, wie weit die Energie genutzt werden kann. Ein starker Akzeptor wie Sauerstoff ermöglicht eine viel größere Energieausbeute.',
    'Organismen, die statt Sauerstoff andere anorganische Akzeptoren wie Nitrat oder Sulfat nutzen, atmen anaerob. Dieser Weg ist von der Gärung zu unterscheiden.',
  ),
  gv.classify(
    'zelltyp',
    'Welcher Stoffwechselweg dominiert in der Zelle unter den angegebenen Bedingungen? Ordne zu.',
    ['Überwiegend Zellatmung', 'Milchsäure- oder Alkoholgärung'],
    [
      ['Muskelzelle in Ruhe', 0],
      ['Nervenzelle des Gehirns', 0],
      ['Hefe in belüfteter Kultur bei wenig Zucker', 0],
      ['Rotes Blutkörperchen (ohne Mitochondrien)', 1],
      ['Hefe im Gärfass ohne Sauerstoff', 1],
      ['Muskelzelle beim Maximalsprint', 1],
    ],
    'Zellen ohne Mitochondrien sind auf Gärung angewiesen. Ruhende Zellen mit Mitochondrien nutzen die Atmung, sofern Sauerstoff verfügbar ist.',
    'Der Stoffwechselweg wird je nach Zelltyp, Sauerstoffversorgung und Energiebedarf gewählt. Reifende rote Blutkörperchen verlieren ihre Mitochondrien.',
  ),
)

// ═══ lb2 C4 und CAM im Vergleich (Standort, Tag-Nacht, Daten) ═════════════════════

const cm = bank('ergB3', 'c4cam', 'Wikipedia: CAM-Pflanzen', 'https://de.wikipedia.org/wiki/CAM-Pflanzen')

/** Malatgehalt über 24 h: Anstieg nachts (18 bis 6 Uhr), Abfall tagsüber (6 bis 18 Uhr). */
const malatGang = (t: number): number => (t <= 6 ? 60 + (40 / 6) * t : t <= 18 ? 100 - (80 / 12) * (t - 6) : 20 + (40 / 6) * (t - 18))
/** Stomataöffnung über 24 h bei einer CAM-Pflanze. */
const camStomata = (t: number): number =>
  t <= 5 ? 80 : t <= 7 ? 80 - 37.5 * (t - 5) : t <= 17 ? 5 : t <= 19 ? 5 + 37.5 * (t - 17) : 80
const c4Licht = (i: number): number => -2 + 38 * (1 - Math.exp(-i / 700))

const C4CAM = gen(
  cm.curve(
    'malat~kurve',
    'CAM-Pflanzen binden CO₂ nachts als Malat und bauen es tagsüber wieder ab. Der Malatgehalt der Vakuole spiegelt diesen Tagesgang wider.',
    {
      question:
        'Zeichne den Malatgehalt eines CAM-Blattes über 24 Stunden (0 bis 24 Uhr). In dieser Aufgabe ist es von 6 bis 18 Uhr hell. Um Mitternacht beträgt der Gehalt 60 mmol/L.',
      xAxis: { min: 0, max: 24, step: 3, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Malat in mmol/L' },
      target: { type: 'samples', points: samples(malatGang, 0, 24, 48) },
      tolerance: { abs: 12 },
      xTolerance: 0.04,
      keyXs: [6, 18],
      features: [{ type: 'startsAt', y: 60, tol: 10 }],
      solution: 'Anstieg bis 6 Uhr auf etwa 100, Abfall bis 18 Uhr auf etwa 20, danach wieder Anstieg.',
      explanation: 'Nachts wird CO₂ als Malat gespeichert, tagsüber wird Malat verbraucht und liefert das CO₂ für den Calvin-Zyklus.',
    },
  ),
  cm.curve(
    'stomata~kurve',
    'CAM-Pflanzen öffnen ihre Spaltöffnungen vor allem in den kühlen Nachtstunden. Tagsüber bleiben sie weitgehend geschlossen, um Wasserverlust zu vermeiden.',
    {
      question:
        'Zeichne die Stomataöffnung eines CAM-Blattes über 24 Stunden (0 bis 24 Uhr, Tag von 6 bis 18 Uhr). In dieser Aufgabe beträgt sie um Mitternacht etwa 80 % des Maximalwerts, tagsüber nur noch etwa 5 %. Die Umstellung dauert jeweils etwa zwei Stunden.',
      xAxis: { min: 0, max: 24, step: 3, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Stomataöffnung in %' },
      target: { type: 'samples', points: samples(camStomata, 0, 24, 48) },
      tolerance: { abs: 12 },
      xTolerance: 0.04,
      keyXs: [6, 18],
      features: [{ type: 'startsAt', y: 80, tol: 10 }],
      solution: 'Hohe Öffnung bis etwa 5 Uhr, Abfall auf etwa 5 % bis 7 Uhr, flach bis 17 Uhr, Anstieg bis etwa 19 Uhr.',
      explanation: 'Das Muster ist gegenüber normalen C3-Pflanzen umgekehrt: nachts geöffnet, tagsüber geschlossen. Dadurch sinkt der Wasserverlust.',
    },
  ),
  cm.classify(
    'tag-nacht',
    'Läuft der Vorgang bei einer CAM-Pflanze nachts oder tagsüber ab? Ordne zu.',
    ['Nachts', 'Tagsüber'],
    [
      ['Stomata sind geöffnet', 0],
      ['PEP-Carboxylase bindet CO₂', 0],
      ['Malat wird in der Vakuole gespeichert', 0],
      ['Malat wird decarboxyliert', 1],
      ['Der Calvin-Zyklus nutzt das freigesetzte CO₂', 1],
      ['Die Lichtreaktion liefert ATP und NADPH', 1],
    ],
    'Die Aufnahme und Speicherung des CO₂ erfolgen im Dunkeln, die Verwertung im Licht. Die zeitliche Trennung ersetzt die räumliche Trennung der C4-Pflanzen.',
    'Am Tag sind die Stomata geschlossen, sodass das CO₂ aus der Säure im Blatt hoch konzentriert wird. Das unterdrückt die Photorespiration.',
  ),
  cm.match(
    'standorte',
    'Ordne jedem Standort oder jeder Pflanze den passenden Stoffwechselweg zu. Ein Stoffwechselweg passt zu keinem Eintrag.',
    ['Weizenfeld in Mitteleuropa', 'Maisfeld in Südeuropa', 'Opuntia in der Halbwüste', 'Eiskraut (Mesembryanthemum crystallinum) nach Trockenstress'],
    [
      'C3-Weg: kühle Temperaturen und ausreichend Wasser machen ihn günstig',
      'C4-Weg: hohe Temperaturen und viel Licht bei ausreichend Wasser begünstigen ihn',
      'CAM-Weg: extreme Wasserknappheit und kühle Nächte begünstigen ihn',
      'Pflanze wechselt bei Wasserstress vom C3- zum CAM-Stoffwechsel',
    ],
    'Pflanze lebt ausschließlich chemoautotroph und nutzt keinen dieser Wege',
    'Standortfaktoren wie Temperatur, Lichtstärke und Wasser bestimmen, welcher Weg Vorteile bringt. Das Eiskraut kann zwischen zwei Wegen umschalten.',
    'Solche fakultativen CAM-Pflanzen nutzen die Flexibilität des Stoffwechsels als Anpassung an schwankende Wasserverfügbarkeit. Die Umstellung kann Tage dauern.',
  ),
  cm.calc(
    'wasser',
    'Für 1 g Trockenmasse benötigt eine CAM-Pflanze in dieser Aufgabe etwa 50 g Wasser (gerundet). Wie viel Gramm Trockenmasse kann sie mit 1 Liter Wasser (1 000 g) aufbauen?',
    20,
    'g',
    '1 000 g : 50 g/g = 20 g',
    'Die verfügbare Wassermenge wird durch den Wasserbedarf je Gramm Trockenmasse geteilt.',
    'Diese Zahl ist ein Beispiel für die hohe Wassernutzungseffizienz der CAM-Pflanzen. Gleichzeitig wachsen die Pflanzen nur langsam.',
  ),
  cm.calc(
    'malat-glucose',
    'Eine CAM-Pflanze speichert nachts 36 mmol Malat. Je Malat wird tagsüber ein CO₂ freigesetzt, für ein Glucosemolekül werden 6 CO₂ benötigt. Wie viel mmol Glucose können tagsüber aus dem gespeicherten Malat aufgebaut werden?',
    6,
    'mmol',
    '36 mmol CO₂ : 6 = 6 mmol',
    'Die Menge an freigesetztem CO₂ entspricht der Menge an Malat. Sie wird durch den CO₂-Bedarf je Glucose geteilt.',
    'Die Menge an gespeicherter Säure begrenzt den Tagesgewinn. Deshalb kommt es bei CAM-Pflanzen auf eine große Vakuole an.',
  ),
  cm.cause(
    'standort',
    'Wie reagieren die Pflanzen auf die Umweltbedingungen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Heiße Wüste mit extremer Wasserknappheit', 'CAM-Pflanzen öffnen die Stomata nur nachts und sparen so Wasser'],
      ['Tropisches Grasland mit viel Licht und Wärme', 'C4-Gräser nutzen die CO₂-Pumpe und setzen sich gegenüber C3-Gräsern durch'],
      ['Eine fakultative CAM-Pflanze erhält nach langer Trockenheit reichlich Wasser', 'Sie schaltet auf C3-Fotosynthese mit tagsüber geöffneten Stomata um'],
    ],
    ['Alle Pflanzen erhöhen bei Regen ihre CAM-Aktivität'],
    'Die Wege sind keine Alternativen für jeden Ort, sondern Anpassungen an bestimmte Bedingungen. Wo Wasser reichlich ist, bringt der Mehraufwand der Spezialwege wenig.',
    'Die Stoffwechselwege können sich ökologisch ergänzen. In Savannen bestimmen sie die Verteilung von Gräsern und Bäumen.',
  ),
  cm.mc(
    'langsam',
    'CAM-Pflanzen wachsen meist langsam. Welche Erklärung trifft zu?',
    'Die nachts speicherbare CO₂-Menge ist durch die Vakuolengröße begrenzt, tagsüber sind die Stomata zu.',
    [
      'Sie besitzen keine RubisCO und müssen das CO₂ auf einem deutlich langsameren Weg verarbeiten.',
      'Sie betreiben nur nachts Fotosynthese, weil die Lichtreaktion bei ihnen im Dunkeln stattfindet.',
      'Sie verlieren durch starke Photorespiration einen großen Teil des fixierten Kohlenstoffs wieder.',
    ],
    'Die Speicherung begrenzt die Aufnahmerate, auch wenn Licht und Wasser im Überfluss wären. Auch die Aufnahme tagsüber ist stark eingeschränkt.',
    'Der geringe Zuwachs ist der Preis für die Wassereffizienz. Kulturpflanzen mit CAM, etwa die Ananas, werden deshalb nur in bestimmten Klimazonen angebaut.',
  ),
  cm.sort(
    'tageslauf',
    'Ordne den Tageslauf einer CAM-Pflanze.',
    [
      'Nachts öffnen sich die Stomata und CO₂ strömt ein',
      'PEP-Carboxylase bindet das CO₂, Malat wird in der Vakuole gespeichert',
      'Morgens schließen sich die Stomata',
      'Tagsüber wird Malat decarboxyliert und das CO₂ im Calvin-Zyklus gebunden',
      'Gegen Abend ist das Malat verbraucht und die Stomata öffnen sich wieder',
    ],
    'Die Bindung des CO₂ im Dunkeln und die Verwertung im Licht folgen aufeinander. Der Zyklus wiederholt sich täglich.',
    'Die zeitliche Trennung erfordert eine genaue Steuerung der Enzyme. Die PEP-Carboxylase ist am Tag gehemmt, damit CO₂ nicht gleichzeitig aufgenommen und freigesetzt wird.',
  ),
  cm.multi(
    'daten',
    'Gemessen wurde die Wasserdampfabgabe in g/(m²·h): Kaktus nachts 6 und tags 0,5; Mais tags 8 und nachts 0,3; Weizen tags 12 und nachts 0,2. Welche Schlüsse sind aus den Daten zulässig? Wähle alle zutreffenden aus.',
    [
      'Der Kaktus gibt tagsüber kaum Wasserdampf ab.',
      'Beim Kaktus liegt die Wasserabgabe überwiegend in der Nacht.',
      'Der Mais gibt tagsüber weniger Wasserdampf ab als der Weizen.',
    ],
    [
      'Der Kaktus nimmt tagsüber das meiste CO₂ auf.',
      'Der Weizen schließt seine Stomata tagsüber weitgehend.',
      'Der Mais gibt nachts mehr Wasserdampf ab als der Kaktus.',
    ],
    'Die Wasserabgabe ist ein Hinweis auf die Öffnung der Stomata. Aus den Werten allein lässt sich aber nur auf den Wasserverlust schließen, nicht direkt auf den Zuckergewinn.',
    'Das Verhältnis aus Wasserverlust und Zuckergewinn bestimmt die Wassernutzungseffizienz. Dafür müssen beide Größen gemessen werden.',
  ),
  cm.text(
    'vakuole',
    'In welchem Zellkompartiment wird die bei CAM-Pflanzen nachts gebildete Äpfelsäure (als Malat) gespeichert? Gib den Fachbegriff ein.',
    ['Vakuole', 'Zentralvakuole', 'Vakuolen'],
    'Vakuole',
    'Der Zellsaftraum kann große Mengen an Säure aufnehmen. Der niedrige pH-Wert dort schützt die empfindlichen Enzyme im Cytoplasma.',
    'Die Größe der Vakuole bestimmt die Speicherkapazität. Sukkulente Pflanzen besitzen deshalb sehr große Zellen.',
  ),
  cm.mc(
    'sauer',
    'Blätter von CAM-Pflanzen schmecken morgens deutlich saurer als am späten Nachmittag. Wie erklärt man das?',
    'Nachts wird Äpfelsäure gespeichert und tagsüber im Zuge der Decarboxylierung abgebaut.',
    [
      'Tagsüber nimmt die Pflanze Wasser auf und verdünnt dadurch die Säure im Blatt.',
      'Nachts wird die Säure durch die Wurzeln ausgeschieden und tagsüber wieder aufgenommen.',
      'Tagsüber wird durch die Lichtreaktion die Äpfelsäure zu Weinsäure umgebaut.',
    ],
    'Die Säure ist ein Speicher für CO₂. Ihr Gehalt schwankt deshalb mit dem Tag-Nacht-Wechsel.',
    'Dieser Tagesgang wurde schon im 19. Jahrhundert an Dickblattgewächsen beschrieben. Er gab dem CAM-Stoffwechsel seinen Namen.',
  ),
  cm.classify(
    'merkmale',
    'Zu welchem Stoffwechselweg gehört das Merkmal? Ordne zu.',
    ['C3-Weg', 'C4-Weg', 'CAM-Weg'],
    [
      ['Hohe Photorespiration bei Hitze', 0],
      ['Kranzanatomie der Blätter', 1],
      ['Hoher Lichtsättigungspunkt', 1],
      ['Räumliche Trennung der CO₂-Bindung', 1],
      ['Zeitliche Trennung der CO₂-Bindung', 2],
      ['Dicke, wasserspeichernde Blätter mit großen Vakuolen', 2],
    ],
    'Beim C3-Weg gibt es keine Anreicherung von CO₂, beim C4-Weg räumliche und beim CAM-Weg zeitliche Trennung. Sukkulenz ist typisch für CAM-Pflanzen.',
    'Die Merkmale gehören jeweils zusammen und ergeben Pflanzen mit einem charakteristischen Aussehen. Kakteen, Agaven und Ananas sind CAM-Pflanzen.',
  ),
  cm.cloze(
    'trennung',
    'Ergänze die fehlenden Begriffe.',
    'Bei C4-Pflanzen sind CO₂-Bindung und Calvin-Zyklus ___ getrennt, bei CAM-Pflanzen dagegen ___.',
    [['räumlich'], ['zeitlich']],
    'Das Prinzip ist in beiden Fällen die Anreicherung von CO₂ in der Umgebung der RubisCO. Nur die Art der Trennung ist verschieden.',
    'Beide Wege sind Beispiele für konvergente Evolution. Die Pflanzengruppen entwickelten sie unabhängig voneinander mehrfach.',
  ),
  cm.curve(
    'lichtkurve~c4',
    'C3-Pflanzen erreichen ihre Lichtsättigung schon bei mittlerer Beleuchtung, C4-Pflanzen nutzen auch sehr hohe Lichtstärken. Die Kurve zeigt Dunkelatmung bei null Licht und die Nettoaufnahme darüber.',
    {
      question:
        'Zeichne die Netto-CO₂-Aufnahme eines Maisblattes (C4-Pflanze) in Abhängigkeit von der Lichtstärke bis zu vollem Sonnenlicht von etwa 2 000 µmol Photonen/(m²·s). In dieser Aufgabe beträgt die Dunkelatmung −2, bei 2 000 liegt die Aufnahme bei etwa 34 µmol CO₂/(m²·s) und steigt auch dort noch an.',
      xAxis: { min: 0, max: 2000, step: 500, label: 'Lichtstärke in µmol/(m²·s)' },
      yAxis: { min: -4, max: 40, step: 4, label: 'CO₂-Aufnahme in µmol/(m²·s)' },
      target: { type: 'samples', points: samples(c4Licht, 0, 2000, 40) },
      tolerance: { abs: 3 },
      xTolerance: 0.04,
      features: [{ type: 'startsAt', y: -2, tol: 2 }, { type: 'monotonic', dir: 'increasing', from: 0, to: 2000 }],
      solution: 'Start bei −2, anfangs steiler Anstieg, danach flacher, aber bis 2 000 weiter ansteigend auf etwa 34.',
      explanation: 'C4-Pflanzen sättigen erst bei sehr hohen Lichtstärken, weil die CO₂-Pumpe die Fotosynthese unterstützt.',
    },
  ),
)

// ═══ lb2 Energiefluss in der Zelle ═══════════════════════════════════════════════

const ef = bank('ergB3', 'energie', 'Wikipedia: Adenosintriphosphat', 'https://de.wikipedia.org/wiki/Adenosintriphosphat')

const kreatinphosphat = (t: number): number => 15 + 85 * Math.exp(-t / 6)

const ENERGIEFLUSS = gen(
  ef.calc(
    'atp-umsatz',
    'Der ATP-Vorrat eines Erwachsenen beträgt in dieser Aufgabe etwa 50 g, der Tagesumsatz etwa 40 kg ATP (Größenordnung). Wie oft wird im Mittel jedes ATP-Molekül pro Tag erneuert?',
    800,
    'mal',
    '40 000 g : 50 g = 800',
    'Der Umsatz pro Tag wird durch den Vorrat geteilt. Das Ergebnis gibt die mittlere Zahl der Zyklen an.',
    'Der Mensch bildet also täglich ATP in einer Größenordnung seines Körpergewichts. Deshalb ist ATP kein Speicher, sondern ein sehr schnell umgesetzter Überträger.',
  ),
  ef.calc(
    'kopplung-bilanz',
    'Eine Synthese benötigt in dieser Aufgabe 20 kJ je mol. Sie wird mit der Spaltung von ATP gekoppelt, die 30 kJ je mol frei setzt. Wie viel kJ je mol werden bei der gekoppelten Reaktion insgesamt frei?',
    10,
    'kJ/mol',
    '30 kJ − 20 kJ = 10 kJ',
    'Die frei werdende Energie wird um den Bedarf der Synthese vermindert. Ein positiver Rest bedeutet, dass die Gesamtreaktion von selbst abläuft.',
    'Durch die Kopplung können endergone Reaktionen ablaufen, die allein nicht möglich wären. ATP wirkt als gemeinsames Zwischenglied vieler Reaktionen.',
  ),
  ef.calc(
    'wirkungsgrad-muskel',
    'Ein Muskel setzt 1 000 kJ chemische Energie um. In dieser Aufgabe wandelt er 25 % davon in mechanische Arbeit um. Wie viel kJ werden als Wärme frei?',
    750,
    'kJ',
    '1 000 kJ · 0,75 = 750 kJ',
    'Der nicht in Arbeit umgewandelte Anteil wird als Wärme frei. Er beträgt 100 % − 25 %.',
    'Die Wärme ist in der Kälte nützlich und im Sommer eine Belastung. Sie erklärt, warum intensive körperliche Arbeit zu starkem Schwitzen führt.',
  ),
  ef.calc(
    'photonen-atp',
    'Ein Mol rote Photonen enthält in dieser Aufgabe etwa 180 kJ Energie. Für die Bildung von 1 mol ATP werden 30 kJ benötigt. Wie viel mol ATP ließen sich theoretisch aus 1 mol Photonen aufbauen?',
    6,
    'mol',
    '180 kJ : 30 kJ = 6',
    'Die verfügbare Energie wird durch den Bedarf je ATP geteilt. In der Zelle ist die tatsächliche Ausbeute niedriger.',
    'Die Fotosynthese nutzt zwei Photonen je Elektron und bildet daraus ATP und NADPH. Verluste durch Wärme und Fluoreszenz verringern die Ausbeute.',
  ),
  ef.sort(
    'natriumpumpe',
    'Ordne die Schritte der Natrium-Kalium-Pumpe.',
    [
      'Drei Na⁺-Ionen binden von der Zellinnenseite an die Pumpe',
      'ATP phosphoryliert die Pumpe, ADP wird frei',
      'Die Pumpe ändert ihre Form und gibt die Na⁺-Ionen nach außen ab',
      'Zwei K⁺-Ionen binden von außen, das Phosphat wird abgespalten',
      'Die Pumpe gibt die K⁺-Ionen nach innen ab und kehrt in die Ausgangsform zurück',
    ],
    'ATP überträgt sein Phosphat auf das Protein und verändert dessen Form. Dadurch werden die Ionen entgegen ihrem Konzentrationsgefälle befördert.',
    'Die Pumpe verbraucht in Nervenzellen einen großen Teil des ATP. Das Konzentrationsgefälle ist die Grundlage von Ruhepotenzial und Erregungsleitung.',
  ),
  ef.classify(
    'waehrung',
    'Welche Energie- oder Elektronenwährung wird genutzt? Ordne zu.',
    ['ATP', 'NADH/NADPH', 'Protonengradient'],
    [
      ['Muskelkontraktion', 0],
      ['Phosphorylierung der Glucose in der Glykolyse', 0],
      ['Reduktion von 3-Phosphoglycerat im Calvin-Zyklus (Elektronen)', 1],
      ['Fettsäuresynthese als Reduktionsmittel', 1],
      ['Antrieb der ATP-Synthase', 2],
      ['Antrieb des Geißelmotors von Bakterien', 2],
    ],
    'ATP überträgt Energie durch Phosphatgruppen, die Dinukleotide transportieren Elektronen. Der Gradient ist ein elektrochemischer Speicher an einer Membran.',
    'Die drei Währungen sind ineinander umwandelbar. Der Protonengradient kann zum Beispiel ATP bilden und aus ATP wieder aufgebaut werden.',
  ),
  ef.cause(
    'kopplung',
    'Wie wirkt sich die Veränderung auf den Energiehaushalt der Zelle aus? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Eine energiebedürftige Synthese wird mit der ATP-Spaltung verbunden', 'Die Synthese läuft ab, obwohl sie allein nicht von selbst ablaufen würde'],
      ['Ein Muskel steigert seine Arbeit', 'Der ADP-Spiegel steigt und beschleunigt die Zellatmung (Atmungskontrolle)'],
      ['Cyanid blockiert die Atmungskette', 'Der ATP-Vorrat sinkt rasch und ATP-abhängige Prozesse versagen'],
    ],
    ['Der ATP-Spiegel steigt, weil kein ATP mehr verbraucht wird'],
    'ATP und ADP stehen im ständigen Wechsel. Verändert sich der Verbrauch oder die Bildung, folgt der Gegenspieler und passt sich an.',
    'Die Zelle hält die Konzentration von ATP erstaunlich konstant. Dafür sorgt eine Regelung über Rückkopplung zwischen Verbrauch und Bildung.',
  ),
  ef.mc(
    'kreatinphosphat~mc',
    'Wozu dient Kreatinphosphat im Muskel?',
    'Es überträgt Phosphat auf ADP und puffert so den ATP-Spiegel zu Beginn hoher Belastung.',
    [
      'Es wird zu Glucose abgebaut und liefert über die Atmung ATP für eine Stunde.',
      'Es bindet Sauerstoff im Muskel und wirkt damit wie Myoglobin als kurzzeitiger Gasspeicher.',
      'Es bildet bei der Spaltung Milchsäure, die den pH-Wert im Muskel senkt und die Kontraktion fördert.',
    ],
    'Die Reaktion läuft in beide Richtungen und wird durch das Enzym Kreatinkinase katalysiert. In Ruhe wird der Speicher wieder aufgefüllt.',
    'Der Vorrat reicht nur für wenige Sekunden. Danach muss der Muskel ATP auf anderen Wegen nachliefern.',
  ),
  ef.curve(
    'kreatinphosphat~kurve',
    'Der ATP-Spiegel im Muskel bleibt bei Belastung nahezu konstant, solange Kreatinphosphat vorhanden ist. Der Vorrat an Kreatinphosphat nimmt dagegen ab.',
    {
      question:
        'Ein Sprinter startet zur Zeit 0 und läuft 20 Sekunden maximal. Der Kreatinphosphat-Gehalt der Beinmuskulatur beträgt zu Beginn 100 % des Ruhewertes, nach 10 Sekunden etwa 31 %. Zeichne den Gehalt über 20 Sekunden.',
      xAxis: { min: 0, max: 20, step: 2, label: 'Zeit in s' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Kreatinphosphat in %' },
      target: { type: 'samples', points: samples(kreatinphosphat, 0, 20, 40) },
      tolerance: { abs: 8 },
      xTolerance: 0.04,
      features: [{ type: 'startsAt', y: 100, tol: 6 }, { type: 'monotonic', dir: 'decreasing', from: 0, to: 20 }],
      solution: 'Schneller Abfall von 100 % auf etwa 30 % in 10 Sekunden, danach Abflachen auf etwa 18 %.',
      explanation: 'Der Speicher wird zu Beginn rasch angezapft und fast aufgebraucht. Dann übernehmen Gärung und Atmung den ATP-Nachschub.',
    },
  ),
  ef.multi(
    'speicher',
    'Welche Formen dienen Zellen als Energiespeicher oder Energieüberträger? Wähle alle zutreffenden aus.',
    ['ATP', 'Glucose und Stärke', 'Ein Protonengradient an einer Membran'],
    ['ADP', 'Absorbiertes Licht im Chlorophyll als dauerhafter Speicher', 'Wärme im Cytoplasma'],
    'Chemische und elektrochemische Energie lassen sich in der Zelle speichern, Wärme und Anregungszustände nicht. ADP ist die entladene Form von ATP.',
    'Ein Speicher muss über längere Zeit Energie halten können. Deshalb gelten Strahlungs- und Wärmeenergie nicht als Speicherformen der Zelle.',
  ),
  ef.match(
    'umwandlung',
    'Ordne jeder Struktur die Energieumwandlung zu, die sie leistet. Eine Umwandlung passt zu keiner Struktur.',
    ['Fotosystem II', 'Atmungskette', 'ATP-Synthase', 'Myosinköpfchen'],
    [
      'Lichtenergie wird in chemische Energie umgewandelt',
      'Energie aus Redoxreaktionen wird in einen Protonengradienten umgewandelt',
      'Energie des Protonengradienten wird in chemische Energie von ATP umgewandelt',
      'Chemische Energie von ATP wird in mechanische Arbeit umgewandelt',
    ],
    'Wärme wird in Lichtenergie umgewandelt',
    'Jede Struktur ist ein Glied einer Energieumwandlungskette. Die Kette führt von der Sonne bis zur Arbeit der Zelle.',
    'Bei jeder Umwandlung geht ein Teil der Energie als Wärme verloren. Deshalb nimmt der nutzbare Anteil von Stufe zu Stufe ab.',
  ),
  ef.text(
    'energiekopplung',
    'Wie nennt man das Prinzip, bei dem eine energieliefernde Reaktion eine energiebedürftige Reaktion antreibt? Gib den Fachbegriff ein.',
    ['Energiekopplung', 'Kopplung', 'gekoppelte Reaktionen', 'Reaktionskopplung', 'energetische Kopplung'],
    'Energiekopplung',
    'Die beiden Reaktionen laufen über ein gemeinsames Zwischenprodukt ab, meist ATP. So können nicht spontane Reaktionen stattfinden.',
    'Ohne Kopplung wäre nur ein Teil der Stoffwechselvorgänge möglich. Sie ist ein Grundprinzip der Zellenergetik.',
  ),
  ef.mc(
    'gradient-sinn',
    'Warum koppeln Zellen den Elektronentransport über einen Protonengradienten an die ATP-Synthese, statt ATP direkt in jedem Schritt zu bilden?',
    'Der Gradient bündelt Energie aus mehreren Komplexen und kann für ATP, Transport oder Bewegung genutzt werden.',
    [
      'Der Gradient verhindert, dass Elektronen auf Sauerstoff übertragen werden und schützt dadurch die Zelle.',
      'Der Gradient liefert zusätzliche Elektronen, weil die Protonen selbst zu Wasserstoff reagieren.',
      'Der Gradient ist notwendig, weil das ADP sonst die innere Membran nicht durchqueren könnte.',
    ],
    'Ein einzelner Redoxschritt liefert nicht genug Energie für die Bildung von ATP. Durch Kopplung mehrerer Schritte wird die Energie gebündelt.',
    'Die Gradienten treiben auch den Transport von Stoffen und den Antrieb von Geißeln. So wird ein einziges Prinzip vielfältig genutzt.',
  ),
  ef.cloze(
    'phosphorylierung',
    'Ergänze die fehlenden Begriffe.',
    'ATP überträgt Energie meist durch die Übertragung einer ___ auf ein Substrat oder Enzym. Diesen Vorgang nennt man ___.',
    [['Phosphatgruppe', 'Phosphat', 'Phosphatrest', 'Phosphorylgruppe'], ['Phosphorylierung']],
    'Das phosphorylierte Molekül ist energiereicher und reaktiver als vorher. Die Energie wird später bei der Abspaltung für Arbeit genutzt.',
    'Phosphorylierung kann auch Enzyme ein- oder ausschalten. Sie ist daher zugleich ein Energie- und ein Regulationsmechanismus.',
  ),
  ef.multi(
    'atp-orte',
    'An welchen Orten einer Pflanzenzelle wird ATP gebildet? Wähle alle zutreffenden aus.',
    ['Thylakoidmembran des Chloroplasten', 'Innere Membran der Mitochondrien', 'Cytoplasma (Glykolyse)'],
    ['Kernhülle des Zellkerns', 'Membran des Golgi-Apparats', 'Membran der Zentralvakuole'],
    'Die ATP-Synthese ist an Membranen mit ATP-Synthase gebunden. Im Cytoplasma entsteht nur wenig ATP direkt durch Substratkettenphosphorylierung.',
    'Auch in den Mitochondrien entsteht ATP in der Matrix durch Substratkettenphosphorylierung. Der größte Teil entsteht aber an der inneren Membran.',
  ),
)

// ═══ lb2 Redoxbilanz von Stoffwechselwegen ═══════════════════════════════════════

const rb = bank('ergB3', 'redox', 'Wikipedia: Redoxreaktion', 'https://de.wikipedia.org/wiki/Redoxreaktion')

const REDOX_BILANZ = gen(
  rb.calc(
    'dg-nadh',
    'Die freie Enthalpie einer Elektronenübertragung berechnet man mit ΔG = −n · F · ΔE. Für die Oxidation von NADH durch Sauerstoff gilt in dieser Aufgabe n = 2, F = 96,5 kJ/(V·mol) und ΔE = 1,14 V. Wie viel kJ je mol werden frei (Betrag, gerundet auf ganze Zahlen)?',
    220,
    'kJ/mol',
    '2 · 96,5 · 1,14 ≈ 220',
    'Die Zahl der übertragenen Elektronen, die Faraday-Konstante und die Potenzialdifferenz werden multipliziert.',
    'Die Potenzialdifferenz ergibt sich aus der Differenz der Redoxpotenziale von Akzeptor und Donor. Je größer sie ist, desto mehr Energie wird frei.',
  ),
  rb.calc(
    'dg-allgemein',
    'Zwei Redoxpaare liegen in dieser Aufgabe 1,0 V auseinander, es werden je Reaktion 2 Elektronen übertragen (F = 96,5 kJ/(V·mol)). Wie viel kJ je mol werden frei (Betrag)?',
    193,
    'kJ/mol',
    '2 · 96,5 · 1,0 = 193',
    'Die Elektronenzahl, die Faraday-Konstante und die Potenzialdifferenz werden multipliziert.',
    'Die Faraday-Konstante verknüpft die elektrische mit der chemischen Energie. Mit ihr lassen sich Potenziale in Energien umrechnen.',
  ),
  rb.calc(
    'elektronen-schwefel',
    'Schwefel hat in Schwefelwasserstoff (H₂S) die Oxidationszahl −2 und in Sulfat (SO₄²⁻) die Oxidationszahl +6. Wie viele Elektronen werden bei der vollständigen Oxidation eines H₂S-Moleküls zu Sulfat abgegeben?',
    8,
    'Elektronen',
    '+6 − (−2) = 8',
    'Die Differenz der Oxidationszahlen entspricht der Zahl der abgegebenen Elektronen.',
    'Schwefelbakterien nutzen diese Energie zur ATP-Bildung. Die Oxidation läuft über Zwischenstufen wie elementaren Schwefel.',
  ),
  rb.calc(
    'elektronen-wasser',
    'Bei der Fotosynthese werden für die Bildung eines Glucosemoleküls 12 Wassermoleküle gespalten (2 H₂O → O₂ + 4 H⁺ + 4 e⁻). Wie viele Elektronen werden dem Wasser dabei insgesamt entzogen?',
    24,
    'Elektronen',
    '12 H₂O · 2 e⁻ je H₂O = 24',
    'Je gespaltenem Wassermolekül werden zwei Elektronen frei. Die Zahl der Wassermoleküle wird mit zwei multipliziert.',
    'Genau so viele Elektronen werden zur Reduktion von 6 CO₂ zu Glucose benötigt. Das Wasser ist die Elektronenquelle der gesamten Fotosynthese.',
  ),
  rb.calc(
    'elektronen-methan',
    'Kohlenstoff hat in CO₂ die Oxidationszahl +4 und in Methan (CH₄) die Oxidationszahl −4. Wie viele Elektronen nimmt ein Kohlenstoffatom bei der Reduktion von CO₂ zu CH₄ auf?',
    8,
    'Elektronen',
    '+4 − (−4) = 8',
    'Die Änderung der Oxidationszahl um acht Einheiten entspricht der Aufnahme von acht Elektronen.',
    'Methanbildende Archaeen gewinnen mit dieser Reaktion ihre Energie, indem sie Wasserstoff als Elektronenquelle nutzen. Sie leben in sauerstoffarmen Lebensräumen.',
  ),
  rb.classify(
    'donor-akzeptor',
    'Wirkt der Stoff im jeweiligen Vorgang als Elektronenspender oder als Elektronenempfänger? Ordne zu.',
    ['Elektronenspender (Donor)', 'Elektronenempfänger (Akzeptor)'],
    [
      ['Wasser bei der Fotolyse', 0],
      ['NADPH im Calvin-Zyklus', 0],
      ['Succinat im Citratzyklus', 0],
      ['NAD⁺ in der Glykolyse', 1],
      ['Sauerstoff in der Atmungskette', 1],
      ['CO₂ im Calvin-Zyklus', 1],
    ],
    'Spender werden bei der Reaktion oxidiert, Empfänger reduziert. Wo ein Stoff Elektronen verliert, nimmt immer ein anderer sie auf.',
    'Wasser und Succinat sind Elektronenquellen, Sauerstoff und CO₂ Elektronensenken. Dazwischen übernehmen Überträger wie NADPH die Rolle von Pendlern.',
  ),
  rb.sort(
    'potenzial',
    'Ordne die Redoxpaare nach steigendem Redoxpotenzial E°′ (vom negativsten zum positivsten Wert, Werte gerundet). In dieser Reihenfolge fließen die Elektronen durch die Atmungskette.',
    [
      'NAD⁺/NADH (−0,32 V)',
      'Ubichinon/Ubichinol (+0,04 V)',
      'Cytochrom c, Fe³⁺/Fe²⁺ (+0,25 V)',
      'O₂/H₂O (+0,82 V)',
    ],
    'Elektronen fließen spontan zu Redoxpaaren mit höherem Potenzial. Auf diesem Weg wird bei jedem Schritt Energie frei.',
    'Die Potenzialdifferenz zwischen Anfang und Ende bestimmt die insgesamt verfügbare Energie. Sie wird in kleinen Stufen genutzt.',
  ),
  rb.match(
    'redoxpaare',
    'Ordne jedem Redoxpaar seine Rolle im Stoffwechsel zu. Eine Rolle passt zu keinem Paar.',
    ['NAD⁺/NADH', 'FAD/FADH₂', 'NADP⁺/NADPH', 'O₂/H₂O'],
    [
      'Hauptüberträger des Abbaus, übergibt Elektronen an die Atmungskette',
      'Prosthetische Gruppe der Succinat-Dehydrogenase im Citratzyklus',
      'Reduktionsmittel für Biosynthesen und für den Calvin-Zyklus',
      'Endakzeptor der Atmungskette mit dem höchsten Potenzial',
    ],
    'Beweglicher Elektronenüberträger im Intermembranraum zwischen Komplex III und IV',
    'NAD und NADP unterscheiden sich nur durch eine Phosphatgruppe, haben aber unterschiedliche Aufgaben. FAD ist fest an ein Enzym gebunden.',
    'Die Rollen sind an die Reaktionen angepasst, in denen die Paare vorkommen. Sie bestimmen, wo ein Stoff Elektronen aufnimmt oder abgibt.',
  ),
  rb.mc(
    'nadph',
    'Zellen verwenden NAD⁺ vorwiegend im Abbau und NADPH vorwiegend im Aufbau. Welchen Vorteil hat diese Trennung?',
    'Die beiden Pools lassen sich unabhängig regulieren: viel NAD⁺ für den Abbau, viel NADPH für Synthesen.',
    [
      'Beide Überträger könnten sich sonst gegenseitig zu Wasser reduzieren und dadurch verbrauchen.',
      'NADPH kann im Gegensatz zu NADH Sauerstoff als Akzeptor nutzen und ist deshalb effizienter.',
      'NAD⁺ ist giftig für die Zelle und muss daher möglichst streng von NADP⁺ getrennt gehalten werden.',
    ],
    'Das Verhältnis von oxidierter zu reduzierter Form ist in den beiden Systemen unterschiedlich. Im Abbau liegt NAD⁺ im Überschuss vor, bei Synthesen dagegen NADPH.',
    'Die Trennung zeigt, wie Zellen durch kleine chemische Unterschiede verschiedene Stoffwechselbereiche voneinander abgrenzen. Sie wird durch spezifische Enzyme aufrechterhalten.',
  ),
  rb.cause(
    'ausgleich',
    'Wie wird die Redoxbilanz der Zelle ausgeglichen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die Glykolyse bildet NADH', 'Ohne Atmung oder Gärung bleibt kein NAD⁺ übrig, der Weg käme zum Stillstand'],
      ['Wasser gibt bei der Fotolyse Elektronen ab', 'Sauerstoff entsteht als Oxidationsprodukt'],
      ['Der Calvin-Zyklus reduziert 3-Phosphoglycerat', 'NADPH wird zu NADP⁺ oxidiert und kehrt zur Lichtreaktion zurück'],
    ],
    ['Es entsteht dauerhaft zusätzliches ATP, ohne dass Elektronen übertragen werden'],
    'Oxidation und Reduktion sind immer gekoppelt. Das Reduktionsmittel gibt Elektronen ab, das Oxidationsmittel nimmt sie auf.',
    'Die Überträger pendeln zwischen Quellen und Verbrauchern von Elektronen. Dadurch bleibt ihre Gesamtmenge in der Zelle konstant.',
  ),
  rb.multi(
    'aussagen',
    'Welche Aussagen zu Redoxreaktionen im Stoffwechsel sind richtig? Wähle alle zutreffenden aus.',
    [
      'Bei der Zellatmung wird Glucose oxidiert und Sauerstoff reduziert.',
      'Bei der Fotosynthese wird CO₂ reduziert und Wasser oxidiert.',
      'Elektronen fließen von Redoxpaaren mit niedrigerem zu solchen mit höherem Potenzial.',
    ],
    [
      'Bei der Fotosynthese wird CO₂ oxidiert und Wasser reduziert, sodass Sauerstoff entsteht.',
      'NADH ist in der Zelle ein typisches Oxidationsmittel für Biosynthesen.',
      'Reduktion bedeutet immer die Aufnahme von Sauerstoff durch den Stoff.',
    ],
    'Fotosynthese und Atmung sind spiegelbildliche Redoxprozesse. Die Fotosynthese verlagert Elektronen unter Energieaufwand zum Kohlenstoff, die Atmung gibt sie unter Energiegewinn an Sauerstoff weiter.',
    'Redoxreaktionen werden über Elektronen definiert, nicht über Sauerstoff. Die Definition über Sauerstoff ist ein historischer Spezialfall.',
  ),
  rb.text(
    'oxidationsmittel',
    'Wie nennt man einen Stoff, der Elektronen aufnimmt und dadurch einen anderen Stoff oxidiert? Gib den Fachbegriff ein.',
    ['Oxidationsmittel', 'Elektronenakzeptor', 'Elektronenempfänger', 'Akzeptor'],
    'Oxidationsmittel',
    'Das Oxidationsmittel wird dabei selbst reduziert. Sauerstoff ist in der Atmungskette das wichtigste Beispiel.',
    'Der Gegenspieler heißt Reduktionsmittel. Zusammen bilden beide ein Redoxpaar, das sich über seine Potenziale beschreiben lässt.',
  ),
  rb.cloze(
    'energie-redox',
    'Ergänze die fehlenden Begriffe.',
    'Je größer der Unterschied der Redoxpotenziale zwischen Donor und Akzeptor ist, desto ___ Energie wird bei der Elektronenübertragung frei. Das Paar O₂/H₂O hat in der Atmungskette das ___ Potenzial.',
    [['mehr', 'mehr als', 'umso mehr', 'viel'], ['höchste', 'höchstes', 'positivste', 'größte']],
    'Die frei werdende Energie wächst mit der Potenzialdifferenz. Sauerstoff ist deshalb ein besonders starker Elektronenempfänger.',
    'Die Potenzialdifferenz wird in der Atmungskette in kleine Stufen zerlegt. Dadurch kann die Energie in Teilbeträgen genutzt werden.',
  ),
  rb.mc(
    'gaerung-neutral',
    'Die alkoholische Gärung ist redoxneutral. Was bedeutet das?',
    'Das in der Glykolyse gebildete NADH wird bei der Reduktion eines Pyruvatabkömmlings wieder zu NAD⁺ oxidiert.',
    [
      'Die Gärung nimmt keine Elektronen von der Glucose auf und gibt auch keine ab, sodass keine Reaktion stattfindet.',
      'Die Gärung überträgt alle Elektronen auf Sauerstoff, sodass in der Zelle keine Ladung zurückbleibt.',
      'Die Gärung bildet gleich viel Wasserstoff und Sauerstoff, die sich gegenseitig aufheben.',
    ],
    'Die Elektronen der Glucose werden auf organische Zwischenprodukte übertragen. Es entsteht Ethanol oder Lactat, die selbst noch Energie enthalten.',
    'Die Bilanz zeigt, dass bei der Gärung keine Nettooxidation stattfindet. Daher ist die Energieausbeute so gering.',
  ),
  rb.classify(
    'oxidationszahl',
    'Welche Oxidationszahl hat das Kohlenstoffatom bzw. im Mittel die Kohlenstoffatome in der Verbindung? Ordne zu.',
    ['−4', '0', '+4'],
    [
      ['Methan (CH₄)', 0],
      ['Formaldehyd (CH₂O)', 1],
      ['Glucose (C₆H₁₂O₆), Mittelwert', 1],
      ['Kohlenstoffdioxid (CO₂)', 2],
      ['Kohlensäure (H₂CO₃)', 2],
      ['Carbonat-Ion (CO₃²⁻)', 2],
    ],
    'Die Oxidationszahl ergibt sich aus der Verteilung der Bindungselektronen. In Methan ist der Kohlenstoff maximal reduziert, in CO₂ maximal oxidiert.',
    'Die Oxidationsstufe des Kohlenstoffs entscheidet, wie viel Energie in einer Verbindung steckt. Fotosynthese reduziert Kohlenstoff, Atmung oxidiert ihn.',
  ),
)

// ═══ lb2 Enzymregulation im Stoffwechsel ═════════════════════════════════════════

const er = bank('ergB3', 'enzreg', 'Wikipedia: Allosterie', 'https://de.wikipedia.org/wiki/Allosterie')

const pfkKurve = (c: number): number => (100 * c ** 4) / (5 ** 4 + c ** 4)
const michaelis = (s: number): number => (100 * s) / (2 + s)

const ENZYMREGULATION = gen(
  er.curve(
    'pfk~kurve',
    'Allosterische Enzyme bestehen oft aus mehreren Untereinheiten, die zusammenarbeiten. Die Bindung eines Substratmoleküls erleichtert die Bindung der nächsten.',
    {
      question:
        'Zeichne die Aktivität der Phosphofructokinase (in Prozent der Maximalgeschwindigkeit) in Abhängigkeit von der Konzentration von Fructose-6-phosphat bei hoher ATP-Konzentration. In dieser Aufgabe erreicht sie bei 5 mM die Hälfte des Maximums.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Fructose-6-phosphat in mM' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Aktivität in % von Vmax' },
      target: { type: 'samples', points: samples(pfkKurve, 0, 10, 40) },
      tolerance: { abs: 10 },
      xTolerance: 0.04,
      keyXs: [5],
      features: [{ type: 'startsAt', y: 0, tol: 6 }, { type: 'monotonic', dir: 'increasing', from: 0, to: 10 }],
      solution: 'S-förmige Kurve: sehr flach bei niedrigen Konzentrationen, steiler Anstieg um 5 mM, Sättigung nahe 100 %.',
      explanation: 'Wegen der kooperativen Substratbindung reagiert das Enzym in einem engen Konzentrationsbereich sehr empfindlich.',
    },
  ),
  er.curve(
    'michaelis~kurve',
    'Bei Enzymen ohne Kooperativität hängt die Reaktionsgeschwindigkeit von der Substratkonzentration ab. Sie ändert sich zunächst deutlich und nähert sich dann einem Grenzwert.',
    {
      question:
        'Zeichne die Reaktionsgeschwindigkeit eines Enzyms nach Michaelis und Menten in Abhängigkeit von der Substratkonzentration. In dieser Aufgabe beträgt Vmax 100 % und KM 2 mM.',
      xAxis: { min: 0, max: 20, step: 2, label: 'Substratkonzentration in mM' },
      yAxis: { min: 0, max: 100, step: 20, label: 'v in % von Vmax' },
      target: { type: 'samples', points: samples(michaelis, 0, 20, 40) },
      tolerance: { abs: 8 },
      xTolerance: 0.04,
      keyXs: [2],
      features: [{ type: 'startsAt', y: 0, tol: 5 }, { type: 'monotonic', dir: 'increasing', from: 0, to: 20 }],
      solution: 'Hyperbel: bei 2 mM etwa 50 %, bei 20 mM etwa 91 %, nähert sich 100 %.',
      explanation: 'Bei hoher Substratkonzentration sind alle aktiven Zentren besetzt, sodass die Geschwindigkeit nicht weiter steigt.',
    },
  ),
  er.calc(
    'km-halb',
    'Ein Enzym hat in dieser Aufgabe eine Maximalgeschwindigkeit von 120 µmol/min und einen KM-Wert von 4 mM. Die Substratkonzentration beträgt 4 mM. Wie groß ist die Reaktionsgeschwindigkeit nach v = Vmax · [S] : (KM + [S])?',
    60,
    'µmol/min',
    '120 · 4 : (4 + 4) = 60',
    'Die Werte werden in die Gleichung eingesetzt. Wenn die Substratkonzentration gleich dem KM-Wert ist, ergibt sich die Hälfte von Vmax.',
    'Der KM-Wert ist ein Maß für die Affinität des Enzyms zum Substrat. Je kleiner er ist, desto besser bindet das Enzym sein Substrat.',
  ),
  er.calc(
    'mm-v',
    'Ein Enzym hat in dieser Aufgabe Vmax = 90 µmol/min und KM = 3 mM. Wie groß ist die Geschwindigkeit bei einer Substratkonzentration von 12 mM (v = Vmax · [S] : (KM + [S]))?',
    72,
    'µmol/min',
    '90 · 12 : (3 + 12) = 72',
    'Die Werte werden in die Michaelis-Menten-Gleichung eingesetzt. Die Konzentration liegt weit über dem KM-Wert und die Geschwindigkeit nähert sich Vmax.',
    'Die Gleichung beschreibt Enzyme mit hyperbolischer Kinetik. Allosterische Enzyme folgen ihr nicht, weil ihre Kinetik sigmoid ist.',
  ),
  er.calc(
    'kompetitiv',
    'Ein kompetitiver Hemmstoff erhöht den scheinbaren KM-Wert eines Enzyms von 4 mM auf 8 mM, Vmax bleibt bei 100 µmol/min. Wie groß ist die Geschwindigkeit bei [S] = 8 mM mit Hemmstoff (v = Vmax · [S] : (KM + [S]))?',
    50,
    'µmol/min',
    '100 · 8 : (8 + 8) = 50',
    'Der erhöhte KM-Wert wird in die Gleichung eingesetzt. Die Substratkonzentration entspricht dann dem KM-Wert und die Geschwindigkeit der Hälfte von Vmax.',
    'Ein kompetitiver Hemmstoff blockiert das aktive Zentrum zeitweise. Durch viel Substrat lässt sich die Hemmung überwinden, deshalb bleibt Vmax unverändert.',
  ),
  er.classify(
    'hemmtyp',
    'Zu welcher Hemmung gehört die Aussage? Ordne zu.',
    ['Kompetitive Hemmung', 'Allosterische (nicht kompetitive) Hemmung'],
    [
      ['Der Hemmstoff ähnelt dem Substrat', 0],
      ['Hohe Substratkonzentration hebt die Hemmung weitgehend auf', 0],
      ['Der Hemmstoff und das Substrat konkurrieren um das aktive Zentrum', 0],
      ['Der Hemmstoff bindet außerhalb des aktiven Zentrums', 1],
      ['Die Maximalgeschwindigkeit Vmax sinkt', 1],
      ['Die Bindung ändert die Form des Enzyms', 1],
    ],
    'Bei kompetitiver Hemmung wird das Substrat vom aktiven Zentrum verdrängt. Bei allosterischer Hemmung wird das Enzym an einer anderen Stelle in seiner Form verändert.',
    'Die Unterscheidung lässt sich auch an Kurven von Versuchsergebnissen erkennen. Sie ist für das Verständnis von Medikamenten und Giften wichtig.',
  ),
  er.match(
    'regulationsarten',
    'Ordne jeder Regulationsart ihre Beschreibung zu. Eine Beschreibung passt zu keiner Art.',
    ['Endprodukthemmung', 'Allosterische Aktivierung', 'Kovalente Modifikation', 'Zymogen-Aktivierung'],
    [
      'Das Endprodukt eines Weges hemmt ein Enzym am Anfang des Weges',
      'Ein Effektor stabilisiert an einer Bindestelle außerhalb des aktiven Zentrums die aktive Form',
      'Eine Kinase heftet eine Phosphatgruppe an das Enzym und verändert seine Aktivität',
      'Eine inaktive Vorstufe wird durch Abspaltung eines Peptids aktiviert',
    ],
    'Die Zelle verändert die Temperatur des Cytoplasmas, um alle Enzyme gleichzeitig zu steuern',
    'Die Mechanismen unterscheiden sich in Geschwindigkeit, Reversibilität und Spezifität. Viele Enzyme werden durch mehrere Mechanismen gleichzeitig reguliert.',
    'Die Aktivierung eines Zymogens ist irreversibel, die anderen Arten sind umkehrbar. Sie passt daher zu einmaligen Schalteraufgaben wie bei Verdauungsenzymen.',
  ),
  er.cause(
    'pfk',
    'Wie reagiert die Phosphofructokinase auf die Konzentration von Effektoren? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die ATP-Konzentration in der Zelle ist hoch', 'Das Enzym wird allosterisch gehemmt und die Glykolyse verlangsamt'],
      ['Die AMP-Konzentration steigt bei Energiemangel', 'Das Enzym wird aktiviert und die Glykolyse beschleunigt'],
      ['Die Citratkonzentration ist hoch, weil viel Brennstoff vorhanden ist', 'Das Enzym wird zusätzlich gehemmt'],
    ],
    ['Das Enzym wird bei Energiemangel irreversibel in Fragmente gespalten'],
    'Die Phosphofructokinase ist ein Sensor des Energiezustandes der Zelle. Sie misst das Verhältnis von ATP zu AMP und die Menge an Zwischenprodukten.',
    'So wird die Glykolyse nur dann beschleunigt, wenn die Zelle Energie benötigt. Bei vollen Speichern wird sie gedrosselt.',
  ),
  er.mc(
    'pfk-sinn',
    'Warum ist die Phosphofructokinase ein besonders günstiger Regulationspunkt der Glykolyse?',
    'Sie katalysiert einen praktisch irreversiblen Schritt und reagiert auf den Energiezustand der Zelle.',
    [
      'Sie ist das einzige Enzym der Glykolyse und kann daher alle weiteren Schritte allein steuern.',
      'Sie setzt als erstes Enzym ATP frei und liefert so die Energie für die Folgeschritte.',
      'Sie baut als letztes Enzym das Pyruvat ab und verhindert dadurch einen Rückstau der Zwischenprodukte.',
    ],
    'Regulationsstellen liegen meist an Schritten, die weit von einem Gleichgewicht entfernt sind. An diesen Stellen lässt sich der Fluss durch Veränderung der Enzymaktivität wirksam steuern.',
    'Die Regulation am Anfang eines Weges spart Material, weil keine Zwischenprodukte angehäuft werden. Das ist ein Prinzip der Stoffwechselregulation.',
  ),
  er.sort(
    'endprodukthemmung',
    'Ordne die Schritte einer Endprodukthemmung.',
    [
      'Eine Zelle bildet über eine Reaktionskette ein Endprodukt',
      'Das Endprodukt häuft sich in der Zelle an',
      'Es bindet an das allosterische Zentrum des ersten Enzyms der Kette',
      'Das Enzym nimmt seine inaktive Form an',
      'Die Produktion sinkt, bis der Spiegel fällt und das Enzym wieder aktiv wird',
    ],
    'Die Hemmung wirkt wie ein Thermostat: Mit steigender Konzentration wird die Bildung gebremst. Fällt sie, wird die Bremse gelöst.',
    'So bildet die Zelle nur so viel Endprodukt, wie sie benötigt. Das Prinzip ist ein Beispiel für negative Rückkopplung.',
  ),
  er.multi(
    'allosterie',
    'Welche Aussagen zu allosterischen Enzymen sind richtig? Wähle alle zutreffenden aus.',
    [
      'Der Effektor bindet an ein vom aktiven Zentrum getrenntes Zentrum.',
      'Die Bindung des Effektors führt zu einer Konformationsänderung.',
      'Effektoren können das Enzym sowohl aktivieren als auch hemmen.',
    ],
    [
      'Der Effektor konkurriert mit dem Substrat um das aktive Zentrum.',
      'Allosterische Enzyme folgen immer einer hyperbolischen Michaelis-Menten-Kurve.',
      'Die Bindung des Effektors zerstört die Primärstruktur des Enzyms.',
    ],
    'Das Wort „allosterisch“ bedeutet „an anderer Stelle“. Der Effektor wirkt durch eine Formänderung des Proteins über eine gewisse Entfernung.',
    'Viele allosterische Enzyme haben mehrere Untereinheiten. Dadurch ergeben sich sigmoide Kurven, die auf kleine Änderungen empfindlich reagieren.',
  ),
  er.text(
    'kinase',
    'Wie nennt man Enzyme, die Phosphatgruppen von ATP auf andere Moleküle übertragen? Gib den Fachbegriff ein.',
    ['Kinase', 'Kinasen', 'Proteinkinase', 'Proteinkinasen'],
    'Kinase',
    'Die Übertragung heißt Phosphorylierung. Sie kann die Form und damit die Aktivität des Zielproteins verändern.',
    'Das Gegenstück sind die Phosphatasen, die die Phosphatgruppen wieder entfernen. Beide zusammen ermöglichen eine reversible Regulation.',
  ),
  er.cloze(
    'km-definition',
    'Ergänze die fehlenden Begriffe.',
    'Der ___-Wert gibt die Substratkonzentration an, bei der die Reaktionsgeschwindigkeit die Hälfte der ___ erreicht.',
    [['KM', 'Km', 'Michaelis-Konstante', 'Michaeliskonstante'], ['Maximalgeschwindigkeit', 'Vmax', 'maximalen Geschwindigkeit']],
    'Ein kleiner Wert zeigt, dass das Enzym das Substrat mit hoher Affinität bindet. Ein großer Wert zeigt, dass viel Substrat nötig ist.',
    'Beide Größen lassen sich aus Messreihen bestimmen. Sie dienen dazu, Enzyme und ihre Hemmstoffe zu charakterisieren.',
  ),
  er.mc(
    'saettigung',
    'Zu einer Enzymlösung, die bereits mit Substrat gesättigt ist, wird weiteres Substrat gegeben. Was geschieht mit der Reaktionsgeschwindigkeit?',
    'Sie steigt kaum noch, weil alle aktiven Zentren der Enzyme bereits besetzt sind.',
    [
      'Sie sinkt deutlich, weil zu viel Substrat die Enzyme denaturiert.',
      'Sie steigt proportional weiter, weil die Zahl der Enzyme mit dem Substrat wächst.',
      'Sie bleibt gleich, weil Enzyme bei Sättigung ihre Aktivität dauerhaft verlieren.',
    ],
    'Bei Sättigung arbeitet jedes Enzymmolekül mit seiner Höchstgeschwindigkeit. Weitere Substratmoleküle müssen warten, bis ein aktives Zentrum frei wird.',
    'Um die Geschwindigkeit zu erhöhen, müsste die Enzymmenge steigen. Die Zelle kann das durch vermehrte Genexpression erreichen.',
  ),
  er.classify(
    'zeitskala',
    'Gehört der Vorgang zur schnellen oder zur langsamen Regulation von Enzymaktivität? Ordne zu.',
    ['Schnelle Regulation (Sekunden bis Minuten)', 'Langsame Regulation (Stunden bis Tage)'],
    [
      ['Allosterische Bindung eines Effektors', 0],
      ['Phosphorylierung durch eine Kinase', 0],
      ['Endprodukthemmung', 0],
      ['Änderung der Enzymmenge durch Genexpression', 1],
      ['Abbau von Enzymen im Proteasom', 1],
      ['Induktion eines Enzyms durch sein Substrat über Genaktivierung', 1],
    ],
    'Schnelle Mechanismen ändern die Aktivität vorhandener Enzymmoleküle. Langsame Mechanismen verändern die Zahl der Enzymmoleküle.',
    'Zellen nutzen beide Wege kombiniert. Kurzfristige Schwankungen gleicht die erste Ebene aus, langfristige Anpassungen die zweite.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════════

export const BIOLOGIE_LK11_NEU_ERG_B3_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk11-lb2-gaerung-vergleich': GAERUNG_VERGLEICH,
  'bi-lk11-lb2-c4-cam': C4CAM,
  'bi-lk11-lb2-energiefluss-zelle': ENERGIEFLUSS,
  'bi-lk11-lb2-redox-bilanz': REDOX_BILANZ,
  'bi-lk11-lb2-enzyme-regulation': ENZYMREGULATION,
}
