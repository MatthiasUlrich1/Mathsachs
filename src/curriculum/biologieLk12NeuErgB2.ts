/**
 * Biologie Jahrgangsstufe 12 Leistungskurs (Gymnasium Sachsen), Lernbereich 2 – Ergänzung B2:
 * Signaltransduktion (Kaskaden, Verstärkung), Hormonachsen und Rückkopplung, spezifische Immunantwort (klonale Selektion, MHC),
 * unspezifische Abwehr (Barrieren, Phagocytose, Entzündung). Werkzeugkasten `bank` aus `biologieGk12NeuErgA.ts`.
 * Eigene IDs = bisher leere Themen, hier komplett neu gebaut. Abgrenzung siehe Kopf von `biologieLk12NeuErgB.ts`.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * Keine Bilder (keine geprüften frei lizenzierten Abbildungen zu diesen Themen vorhanden).
 */
import { cdSamplesFromFunction } from './curveDrawTaskHelpers'
import type { Topic } from './types'
import { bank, gen } from './biologieGk12NeuErgA'

const P = 'lk12B2'

// ═══ Signaltransduktion Kaskaden (bi-lk12-lb2-signaltransduktion) ═════════════

const sg = bank('kask', 'Wikipedia: Signaltransduktion', 'https://de.wikipedia.org/wiki/Signaltransduktion', P)

const campPuls = (t: number): number => (t <= 1.5 ? 10 + 80 * Math.sin((Math.PI / 2) * (t / 1.5)) : 10 + 80 * Math.exp(-(t - 1.5) / 1.8))

const SIGNALTRANSDUKTION = gen(
  sg.sort(
    'g-protein-zyklus',
    'Bringe die Schritte des G-Protein-Zyklus an einem aktivierten Rezeptor in die richtige Reihenfolge.',
    [
      'Der Ligand bindet an den Rezeptor',
      'Das G-Protein tauscht gebundenes GDP gegen GTP aus',
      'Die α-Untereinheit löst sich vom Rest des G-Proteins',
      'Die α-Untereinheit aktiviert ein Zielenzym, z. B. die Adenylatcyclase',
      'Die α-Untereinheit spaltet das GTP zu GDP und wird dadurch inaktiv',
    ],
    'Der Nukleotidaustausch am G-Protein schaltet es an, die Spaltung des gebundenen Nukleotids schaltet es von selbst wieder aus. Das G-Protein dient also als molekularer Schalter mit eingebauter Zeitbegrenzung.',
    'Der Name G-Protein leitet sich von den Guanin-Nukleotiden ab, die es bindet. Dieser Mechanismus wird von vielen Rezeptoren genutzt.',
  ),
  sg.calc(
    'verstaerkung-camp',
    'Ein besetzter Rezeptor aktiviert in dieser Aufgabe 50 G-Proteine. Jedes aktivierte G-Protein aktiviert eine Adenylatcyclase, und jede Adenylatcyclase bildet 200 cAMP-Moleküle. Wie viele cAMP-Moleküle entstehen durch einen besetzten Rezeptor?',
    10000,
    'cAMP-Moleküle',
    '50 · 1 · 200 = 10 000',
    'Auf jeder Stufe wird die Zahl der Moleküle mit dem jeweiligen Faktor multipliziert.',
    'Die Verstärkung erlaubt es, mit sehr wenigen Signalmolekülen große Zellantworten auszulösen. Hormone wirken deshalb schon in Konzentrationen von Milliardstel Mol je Liter.',
  ),
  sg.calc(
    'verstaerkung-kinasen',
    'In einer Kinasekaskade aktiviert in dieser Aufgabe jedes aktive Enzym 20 Moleküle der nächsten Stufe. Nach dem Rezeptor folgen 3 Stufen. Wie viele Moleküle der letzten Stufe sind durch ein einzelnes aktives Molekül der ersten Stufe aktiviert?',
    8000,
    'Moleküle',
    '20 · 20 · 20 = 8 000',
    'Der Verstärkungsfaktor wird auf jeder Stufe erneut angewendet, die Ergebnisse werden also multipliziert.',
    'Die Verstärkung wächst mit der Zahl der Stufen exponentiell. Kaskaden bieten außerdem Möglichkeiten, das Signal an mehreren Stellen zu regulieren.',
  ),
  sg.curve(
    'camp-puls',
    'cAMP wird durch die Adenylatcyclase gebildet und durch die Phosphodiesterase wieder abgebaut. Dadurch bleibt ein Hormonsignal zeitlich begrenzt.',
    {
      question:
        'Eine Zelle erhält zur Zeit 0 einen kurzen Hormonpuls. Der cAMP-Spiegel steigt in dieser Aufgabe innerhalb von 1,5 min von 10 auf etwa 90 relative Einheiten und fällt dann innerhalb weniger Minuten wieder auf etwa den Ausgangswert. Zeichne den Verlauf über 10 min.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Zeit in min' },
      yAxis: { min: 0, max: 100, step: 25, label: 'cAMP (rel. Einheiten)' },
      target: { type: 'samples', points: cdSamplesFromFunction(campPuls, 0, 10, 40) },
      tolerance: { abs: 14 },
      features: [
        { type: 'maximum', x: 1.5, tol: 1, value: 90, valueTol: 18 },
        { type: 'startsAt', y: 10, tol: 14 },
        { type: 'endsAt', y: 10.7, tol: 16 },
      ],
      solution: 'Schneller Anstieg auf etwa 90 bei 1,5 min, danach allmählicher Abfall bis fast zum Ausgangswert von etwa 10.',
      explanation: 'Der Anstieg kommt durch die Bildung von cAMP, der Abfall durch den Abbau mit Phosphodiesterase. Ohne Nachschub endet das Signal.',
    },
  ),
  sg.classify(
    'rolle',
    'Welche Rolle spielt der Stoff in der Signalkette? Ordne zu.',
    ['Erster Bote (Ligand)', 'Second Messenger', 'Enzym der Kette'],
    [
      ['Adrenalin', 0],
      ['Glucagon', 0],
      ['cAMP', 1],
      ['IP₃', 1],
      ['Ca²⁺-Ionen im Cytoplasma', 1],
      ['Adenylatcyclase', 2],
      ['Proteinkinase A', 2],
    ],
    'Der Ligand trägt die Information in die Zelle. Second Messenger verteilen sie dort schnell, Enzyme setzen sie um.',
    'Second Messenger sind kleine Moleküle oder Ionen und können sich schnell im Cytoplasma verteilen. Sie werden rasch gebildet und ebenso schnell wieder abgebaut.',
  ),
  sg.match(
    'ip3-weg',
    'Ordne den Bestandteilen des IP₃-Signalwegs ihre Aufgabe zu. Eine Aufgabe passt zu keinem Bestandteil.',
    ['Phospholipase C', 'IP₃', 'DAG', 'Calmodulin'],
    [
      'Spaltet ein Membranlipid in zwei Second Messenger',
      'Öffnet Calciumkanäle im endoplasmatischen Reticulum',
      'Aktiviert in der Membran die Proteinkinase C',
      'Bindet Calcium-Ionen und aktiviert Zielenzyme',
    ],
    'Baut cAMP zu AMP ab',
    'Die Spaltung eines Membranlipids liefert zwei Botenstoffe gleichzeitig. Einer wirkt im Cytoplasma, der andere bleibt in der Membran.',
    'Calcium-Ionen sind in der Ruhe in sehr niedriger Konzentration im Cytoplasma vorhanden. Schon eine geringe Freisetzung ändert deshalb die Konzentration stark.',
  ),
  sg.mc(
    'gtpase',
    'Die α-Untereinheit des G-Proteins spaltet gebundenes GTP langsam selbst zu GDP. Welche Bedeutung hat das für die Signalübertragung?',
    'Das aktive G-Protein schaltet sich nach kurzer Zeit selbst ab, sodass das Signal nicht dauerhaft bestehen bleibt.',
    [
      'Die Spaltung liefert die Energie, mit der der Rezeptor den nächsten Liganden bindet.',
      'Die Spaltung verstärkt das Signal, weil bei jedem Vorgang zusätzlich ein Second Messenger entsteht.',
      'Die Spaltung sorgt dafür, dass das G-Protein dauerhaft an die Membran gebunden bleibt.',
    ],
    'Ein Schalter, der sich selbst zurückstellt, begrenzt die Dauer einer Antwort. Fällt diese Zeitbegrenzung aus, hat das erhebliche Folgen für die Zelle.',
    'Die Aktivität des G-Proteins hängt vom gebundenen Nukleotid ab. Wie schnell dieses umgewandelt wird, bestimmt die Dauer der Antwort.',
  ),
  sg.multi(
    'abschalten',
    'Mit welchen Mechanismen beendet die Zelle ein Signal? Wähle alle zutreffenden aus.',
    [
      'Phosphodiesterase baut cAMP zu AMP ab.',
      'Phosphatasen entfernen Phosphatgruppen von Zielproteinen.',
      'Der Rezeptor wird phosphoryliert und durch Endocytose aufgenommen.',
    ],
    [
      'Kinasen entfernen die Phosphatgruppen wieder.',
      'Adenylatcyclase baut cAMP ab.',
      'Der Ligand wird in der Zelle verstärkt vermehrt.',
    ],
    'Ein Signal kann auf verschiedenen Ebenen beendet werden. Dazu gehört der Abbau des Botenstoffs, die Umkehr einer Modifikation und die Entfernung des Rezeptors.',
    'Ohne Abschaltmechanismen wäre die Zelle dauerhaft aktiviert. Fehler in diesen Mechanismen können Krankheiten verursachen.',
  ),
  sg.cause(
    'hemmstoffe',
    'Ein Stoff greift in die cAMP-Kaskade ein. Ordne jedem Eingriff die Folge zu. Eine Folge passt nicht.',
    [
      ['Hemmung der Phosphodiesterase (z. B. durch Koffein)', 'Das cAMP bleibt länger erhöht'],
      ['Hemmung der Adenylatcyclase', 'Es entsteht kein cAMP, die Proteinkinase A bleibt inaktiv'],
      ['Hemmung der Phosphatase', 'Zielproteine bleiben länger phosphoryliert'],
    ],
    ['Der Ligand wird in der Zelle verstärkt gebildet'],
    'Jedes Enzym der Kette kann als Angriffspunkt dienen. Wie sich die Hemmung auswirkt, hängt davon ab, ob das Enzym den Botenstoff bildet oder abbaut.',
    'Kinasen und Phosphatasen wirken als Gegenspieler und halten das Gleichgewicht der Phosphorylierung. Viele Medikamente und Naturstoffe greifen an einem dieser Enzyme an.',
    { left: 'Eingriff', right: 'Folge' },
  ),
  sg.text(
    'pde',
    'Welches Enzym baut den Second Messenger cAMP zu AMP ab und beendet so das Signal? Gib den Namen ein.',
    ['Phosphodiesterase', 'PDE', 'cAMP-Phosphodiesterase'],
    'Phosphodiesterase',
    'Das Enzym spaltet eine Bindung im Ring des Botenstoffs. Dadurch kann der Stoff nicht mehr an seine Zielproteine binden.',
    'Hemmstoffe dieses Enzyms werden als Medikamente eingesetzt, etwa gegen Herzschwäche oder Erektionsstörungen. Es gibt viele Varianten des Enzyms mit unterschiedlicher Verteilung.',
  ),
  sg.calc(
    'pde-gleichgewicht',
    'Ein Second Messenger wird mit konstanter Rate gebildet und mit einer Halbwertszeit von 1 min abgebaut. Der Spiegel ist im Gleichgewicht proportional zur Halbwertszeit. Die Halbwertszeit steigt durch einen Hemmstoff auf 4 min. Um welchen Faktor steigt der Gleichgewichtsspiegel bei gleicher Bildungsrate?',
    4,
    'fach',
    '4 min : 1 min = 4; der Spiegel ist 4-mal so hoch',
    'Bei gleicher Bildung bestimmt die Abbaudauer, wie hoch sich der Spiegel einstellt. Man setzt die beiden Halbwertszeiten ins Verhältnis.',
    'Ein langsamer Abbau wirkt wie eine verstärkte Bildung. Daher verändern Hemmstoffe des Abbaus die Zellantwort stark.',
  ),
  sg.cloze(
    'kinase',
    'Ergänze die fehlenden Begriffe.',
    'Die Proteinkinase A überträgt Phosphatgruppen von ___ auf Zielproteine. Dadurch ändert sich deren ___.',
    [['ATP'], ['Aktivität', 'Konformation', 'Raumstruktur', 'Struktur', 'Funktion']],
    'Eine Phosphatgruppe trägt zwei negative Ladungen. Sie verändert dadurch die Faltung eines Proteins und damit seine Eigenschaften.',
    'Das Anfügen und Entfernen von Phosphatgruppen ist ein universeller, reversibler Schaltmechanismus. Etwa ein Drittel aller Proteine einer menschlichen Zelle wird phosphoryliert.',
  ),
  sg.classify(
    'wegzuordnung',
    'Zu welchem Signalweg gehört der Baustein? Ordne zu.',
    ['cAMP-Weg', 'IP₃/DAG-Weg'],
    [
      ['Adenylatcyclase', 0],
      ['Proteinkinase A', 0],
      ['cAMP', 0],
      ['Phospholipase C', 1],
      ['IP₃', 1],
      ['Proteinkinase C', 1],
      ['Calciumfreisetzung aus dem ER', 1],
    ],
    'Beide Wege beginnen an G-Protein-gekoppelten Rezeptoren, führen aber über verschiedene Enzyme zu verschiedenen Second Messengern. Sie sind unabhängig regulierbar.',
    'Eine Zelle besitzt oft beide Wege und kann sie unterschiedlich nutzen. Zwischen den Wegen gibt es Querverbindungen.',
  ),
  sg.sort(
    'glucagon-kaskade',
    'Bringe die Schritte der Glucagonwirkung auf eine Leberzelle in die richtige Reihenfolge.',
    [
      'Glucagon bindet an den Rezeptor',
      'Ein G-Protein aktiviert die Adenylatcyclase',
      'cAMP wird gebildet',
      'Die Proteinkinase A wird aktiviert',
      'Die Phosphorylasekinase wird phosphoryliert und aktiviert die Glykogenphosphorylase',
      'Glykogen wird zu Glucose-1-phosphat abgebaut',
    ],
    'Jede Stufe dieser Kette aktiviert mehrere Moleküle der nächsten Stufe. Am Ende stehen sehr viele Glucosebausteine, die aus einem einzigen Hormonmolekül freigesetzt werden.',
    'Die Leberzelle gibt die gebildete Glucose in das Blut ab. Dadurch steigt der Blutzuckerspiegel.',
  ),
  sg.multi(
    'kaskaden-eigenschaften',
    'Welche Aussagen zu Kinasekaskaden sind richtig? Wähle alle richtigen aus.',
    [
      'Jede Stufe kann das Signal verstärken.',
      'Die Phosphorylierung ist durch Phosphatasen umkehrbar.',
      'Kaskaden bieten mehrere Stellen, an denen das Signal reguliert werden kann.',
    ],
    [
      'Kinasen entfernen Phosphatgruppen von ihren Zielproteinen.',
      'Die Signalstärke nimmt in jeder Stufe grundsätzlich ab.',
      'Verschiedene Kaskaden laufen in der Zelle immer völlig getrennt ab.',
    ],
    'Kinasen übertragen Phosphat, Phosphatasen entfernen es. Beide Enzymgruppen arbeiten als Gegenspieler und steuern so die Aktivität von Proteinen.',
    'Zwischen verschiedenen Signalwegen gibt es viele Querverbindungen, die als Crosstalk bezeichnet werden. Dadurch kann die Zelle verschiedene Signale gemeinsam verrechnen.',
  ),
)

// ═══ Hormonachsen und Feedback (bi-lk12-lb2-hormonachsen) ═══════════════════

const ha = bank('achsen', 'Wikipedia: Hypothalamus-Hypophysen-System', 'https://de.wikipedia.org/wiki/Hypothalamus-Hypophysen-System', P)

const cortisolTag = (t: number): number => 3 + 10 * Math.exp(-(((t - 8) / 3) ** 2)) + 5 * Math.exp(-(((t - 11) / 7) ** 2))

const HORMONACHSEN = gen(
  ha.classify(
    'ebenen',
    'Auf welcher Ebene der Hormonachse wird das Hormon gebildet? Ordne zu.',
    ['Hypothalamus', 'Hypophysenvorderlappen', 'Periphere Drüse'],
    [
      ['TRH (Thyreotropin-Releasing-Hormon)', 0],
      ['CRH (Corticotropin-Releasing-Hormon)', 0],
      ['GnRH', 0],
      ['TSH', 1],
      ['ACTH', 1],
      ['LH', 1],
      ['Thyroxin', 2],
      ['Cortisol', 2],
      ['Testosteron', 2],
    ],
    'Die Hormonachsen sind dreistufig aufgebaut. Jede Ebene steuert die nächste und wird selbst von den Endhormonen kontrolliert.',
    'Der Hypothalamus verbindet das Nervensystem mit dem Hormonsystem. Er empfängt Informationen über Stress, Temperatur und Hormonspiegel.',
  ),
  ha.sort(
    'schilddruese',
    'Bringe die Schritte der Regelung der Schilddrüse in die richtige Reihenfolge.',
    [
      'Der Hypothalamus setzt TRH frei',
      'Die Hypophyse schüttet TSH aus',
      'Die Schilddrüse bildet und setzt Thyroxin frei',
      'Ein hoher Thyroxinspiegel hemmt die Freisetzung von TRH und TSH',
    ],
    'Die Achse beginnt mit dem übergeordneten Zentrum und endet in der Zieldrüse. Das Endhormon wirkt auf die übergeordneten Ebenen zurück.',
    'Dieser Mechanismus hält die Thyroxinkonzentration in engen Grenzen. Schilddrüsenhormone steuern den Grundumsatz der Körperzellen.',
  ),
  ha.cause(
    'schilddruese-stoerung',
    'Eine Störung der Schilddrüsenachse verändert die Hormonspiegel. Ordne jeder Störung das Laborbild zu. Ein Laborbild passt nicht.',
    [
      ['Primäre Hypothyreose (Schilddrüse bildet zu wenig Thyroxin)', 'Thyroxin niedrig, TSH hoch'],
      ['Basedow-Krankheit (Antikörper aktivieren den TSH-Rezeptor)', 'Thyroxin hoch, TSH niedrig'],
      ['Jodmangel mit Kropfbildung', 'Thyroxin niedrig bis normal, TSH dauerhaft erhöht'],
    ],
    ['Thyroxin hoch und TSH hoch bei intakter Rückkopplung'],
    'Bei intakter Rückkopplung unterdrückt ein hoher Thyroxinspiegel die TSH-Bildung. Ist die Schilddrüse selbst gestört, entkoppeln sich die beiden Werte.',
    'TSH ist daher ein empfindlicher Suchtest für Schilddrüsenerkrankungen. Er verändert sich oft früher als das Thyroxin.',
    { left: 'Störung', right: 'Laborbild' },
  ),
  ha.curve(
    'cortisol-tag',
    'Cortisol wird nicht gleichmäßig, sondern in einem Tagesrhythmus freigesetzt. Dabei spielen Hypothalamus und Hypophyse eine Rolle.',
    {
      question:
        'Der Cortisolspiegel im Blut hat in dieser Aufgabe in den frühen Morgenstunden (gegen 2 Uhr) seinen niedrigsten Wert von etwa 3 µg/dL und steigt dann zu einem Maximum von etwa 17 µg/dL gegen 8 Uhr an. Danach sinkt er im Tagesverlauf wieder ab. Zeichne den Verlauf über 24 Stunden.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 20, step: 5, label: 'Cortisol in µg/dL' },
      target: { type: 'samples', points: cdSamplesFromFunction(cortisolTag, 0, 24, 48) },
      tolerance: { abs: 3.5 },
      features: [{ type: 'maximum', x: 8, tol: 2.5, value: 17, valueTol: 4 }],
      solution: 'Niedrige Werte in der Nacht, steiler Anstieg am frühen Morgen auf ein Maximum um 8 Uhr, dann langsames Absinken über den Tag.',
      explanation: 'Die Freisetzung von Cortisol folgt einem von der inneren Uhr gesteuerten Rhythmus. Das Maximum am Morgen bereitet den Körper auf den Tag vor.',
    },
  ),
  ha.mc(
    'positive-rueckkopplung',
    'In der Zyklusmitte steigt der LH-Spiegel stark an und löst den Eisprung aus. Welche Besonderheit der Regelung liegt vor?',
    'Ein stark erhöhter Östrogenspiegel wirkt hier ausnahmsweise fördernd auf die LH-Freisetzung, also als positive Rückkopplung.',
    [
      'Östrogen hemmt wie sonst die LH-Freisetzung, die Hypophyse gleicht das aber durch Speicherhormone aus.',
      'Die Hypophyse wird von den Eierstöcken abgetrennt und schüttet LH ungeregelt aus.',
      'Progesteron aus dem Gelbkörper löst die Freisetzung als hemmender Gegenspieler aus.',
    ],
    'Die meisten Hormonachsen werden durch negative Rückkopplung stabil gehalten. Positive Rückkopplung ist die Ausnahme und führt zu einem sich verstärkenden Anstieg.',
    'Der Anstieg endet mit dem Eisprung, weil sich dann die hormonelle Situation grundlegend ändert. Ein ähnlicher Mechanismus verstärkt auch die Wehen bei der Geburt.',
  ),
  ha.calc(
    'halbwertszeit',
    'Thyroxin hat in dieser Aufgabe eine Halbwertszeit von 7 Tagen. Eine Patientin nimmt einmalig 100 µg Thyroxin auf und danach nichts mehr. Wie viel µg sind nach 21 Tagen noch im Körper?',
    12.5,
    'µg',
    '21 d : 7 d = 3 Halbwertszeiten; 100 → 50 → 25 → 12,5',
    'Man bestimmt die Zahl der Halbwertszeiten und halbiert die Menge entsprechend oft.',
    'Wegen der langen Halbwertszeit genügt bei Thyroxin eine einmalige Tablette am Tag. Die Wirkung einer Dosisänderung ist erst nach Wochen vollständig.',
  ),
  ha.multi(
    'hypophyse',
    'Welche Aussagen zum Hypothalamus-Hypophysen-System sind richtig? Wähle alle richtigen aus.',
    [
      'Releasinghormone gelangen über ein Pfortadersystem zum Hypophysenvorderlappen.',
      'ADH und Oxytocin werden im Hypothalamus gebildet und im Hypophysenhinterlappen freigesetzt.',
      'Der Hypophysenvorderlappen bildet eigene Hormone, die auf Zieldrüsen wirken.',
    ],
    [
      'Der Hypophysenhinterlappen bildet ADH in eigenen Drüsenzellen.',
      'Releasinghormone gelangen über die Lymphe in den Hypophysenhinterlappen.',
      'Der Hypothalamus untersteht der Hypophyse und wird von ihr gesteuert.',
    ],
    'Vorder- und Hinterlappen der Hypophyse unterscheiden sich in Entstehung und Anbindung an den Hypothalamus. Der eine besteht aus Drüsengewebe, der andere aus Nervengewebe.',
    'Das Pfortadersystem ermöglicht den Transport kleiner Hormonmengen auf kurzem Weg. Dadurch genügen sehr geringe Konzentrationen der Releasinghormone.',
  ),
  ha.match(
    'zielorgane',
    'Ordne den Hypophysenhormonen ihr Zielorgan zu. Ein Zielorgan passt zu keinem Hormon.',
    ['TSH', 'ACTH', 'LH', 'ADH'],
    ['Schilddrüse', 'Nebennierenrinde', 'Keimdrüsen (Hoden, Eierstöcke)', 'Sammelrohre der Niere'],
    'Inselzellen der Bauchspeicheldrüse',
    'Viele Hypophysenhormone sind glandotrop, sie regen also andere Drüsen zur Hormonbildung an. ADH wirkt dagegen direkt auf ein Organ.',
    'Der Name vieler Hormone verrät ihre Wirkung, zum Beispiel TSH als Thyreoidea-stimulierendes Hormon. Die Hormone der Hypophyse steuern so zahlreiche Funktionen.',
  ),
  ha.mc(
    'labor',
    'Bei einer Patientin ist das TSH stark erhöht und das freie Thyroxin erniedrigt. Welche Ursache ist am wahrscheinlichsten?',
    'Die Schilddrüse selbst arbeitet unzureichend, und die Hypophyse versucht dies durch mehr TSH auszugleichen.',
    [
      'Eine Überfunktion der Schilddrüse hemmt die Hypophyse und senkt dadurch den Thyroxinspiegel.',
      'Die Hypophyse ist ausgefallen und bildet kein TSH, weshalb es erhöht gemessen wird.',
      'Die Patientin hat zu viel Thyroxin in Tablettenform eingenommen.',
    ],
    'Bei einer intakten Rückkopplung antwortet die Hypophyse auf einen niedrigen Hormonspiegel mit vermehrter Ausschüttung. Daraus lässt sich ableiten, auf welcher Ebene die Störung liegt.',
    'Zusätzlich zum Laborbild beurteilt man Symptome wie Müdigkeit, Kälteempfindlichkeit und Gewichtszunahme. Die häufigste Ursache in Industrieländern ist eine Autoimmunerkrankung der Schilddrüse.',
  ),
  ha.classify(
    'rueckkopplung',
    'Handelt es sich um eine negative oder eine positive Rückkopplung? Ordne zu.',
    ['Negative Rückkopplung', 'Positive Rückkopplung'],
    [
      ['Thyroxin hemmt die Freisetzung von TSH', 0],
      ['Cortisol hemmt die Freisetzung von CRH', 0],
      ['Insulin senkt den Blutzucker und verringert so den Reiz zur Insulinfreisetzung', 0],
      ['Der Östrogenspitzenwert löst den LH-Anstieg vor dem Eisprung aus', 1],
      ['Wehen führen zu mehr Oxytocin, das die Wehen verstärkt', 1],
    ],
    'Negative Rückkopplung stabilisiert einen Sollwert, positive verstärkt eine Veränderung. In Hormonsystemen überwiegt die stabilisierende Form.',
    'Positive Rückkopplung endet mit einem Ereignis, das den Kreislauf unterbricht. Beim Eisprung oder der Geburt ist dies der Fall.',
  ),
  ha.text(
    'cortisol',
    'Welches Hormon der Nebennierenrinde wird unter dem Einfluss von ACTH gebildet und hemmt die Freisetzung von CRH und ACTH? Gib den Namen ein.',
    ['Cortisol', 'Kortisol', 'Hydrocortison', 'Hydrokortison'],
    'Cortisol',
    'Das Hormon wirkt bei Stress auf den Stoffwechsel und dämpft Entzündungen. Seine Rückwirkung auf die übergeordneten Zentren begrenzt die Stressreaktion.',
    'Synthetische Abkömmlinge werden als Medikamente zur Hemmung von Entzündungen und Immunreaktionen eingesetzt. Bei langer Anwendung wirken sie auch auf die Achse zurück.',
  ),
  ha.cause(
    'cortisol-stoerungen',
    'Ordne jeder Störung der Cortisolachse die Folge zu. Eine Folge passt nicht.',
    [
      ['Langzeittherapie mit Cortisontabletten', 'ACTH sinkt, die Nebennierenrinde verkümmert, Absetzen nur schrittweise'],
      ['ACTH-bildender Hypophysentumor', 'Cortisol dauerhaft erhöht, Stammfettsucht und Bluthochdruck'],
      ['Ausfall der Nebennierenrinde', 'Cortisol niedrig, ACTH erhöht'],
    ],
    ['Cortisol und ACTH sind beide dauerhaft stark erniedrigt'],
    'Auch bei der Cortisolachse ist die Rückkopplung entscheidend. Von welcher Ebene die Störung ausgeht, zeigt sich an der Richtung der Veränderungen.',
    'Ein plötzliches Absetzen von Cortison nach langer Anwendung kann gefährlich werden. Die eigene Hormonbildung muss sich erst wieder erholen.',
    { left: 'Störung', right: 'Folge' },
  ),
  ha.cloze(
    'pfortader',
    'Ergänze die fehlenden Begriffe.',
    'Die Releasinghormone erreichen den ___ über ein Pfortadersystem. Die Hormone ADH und Oxytocin werden dagegen im ___ gebildet.',
    [['Hypophysenvorderlappen', 'HVL', 'Adenohypophyse', 'Hypophysenvorderlappen (HVL)'], ['Hypothalamus']],
    'Die beiden Teile der Hypophyse sind unterschiedlich an den Hypothalamus angebunden. Beim einen werden Hormone über das Blut herangeführt, beim anderen laufen Nervenfasern hinein.',
    'Die Freisetzung der Hinterlappenhormone erfolgt über Nervenendigungen, die Hormone ins Blut abgeben. Man spricht von Neurosekretion.',
  ),
  ha.calc(
    'dosis',
    'Zur Behandlung einer Schilddrüsenunterfunktion beträgt die Thyroxindosis in dieser Aufgabe 1,6 µg je kg Körpergewicht und Tag. Wie viel µg Thyroxin braucht eine Patientin mit 75 kg Körpergewicht täglich?',
    120,
    'µg',
    '1,6 µg/kg · 75 kg = 120 µg',
    'Die Dosis je Kilogramm wird mit dem Körpergewicht multipliziert.',
    'In der Praxis wird die Dosis anhand der TSH-Werte angepasst. Individuelle Faktoren wie Alter, Begleiterkrankungen und Aufnahme im Darm beeinflussen den Bedarf.',
  ),
  ha.sort(
    'stressachse',
    'Bringe die Schritte der Stressachse in die richtige Reihenfolge.',
    [
      'Der Hypothalamus setzt CRH frei',
      'Die Hypophyse schüttet ACTH aus',
      'Die Nebennierenrinde bildet Cortisol',
      'Cortisol steigert die Glucosebereitstellung im Blut',
      'Cortisol hemmt die Freisetzung von CRH und ACTH',
    ],
    'Die Stressachse folgt dem gleichen Aufbau wie andere Hormonachsen. Besonders ist, dass das Endhormon die Stoffwechsellage verändert und zugleich den Regelkreis schließt.',
    'Neben dieser Achse reagiert der Körper über das Nervensystem auf Stress. Das Nebennierenmark setzt dabei Adrenalin frei.',
  ),
)

// ═══ Spezifische Immunantwort (bi-lk12-lb2-immun-spezifisch) ═════════════════

const is = bank('spez', 'Wikipedia: Adaptive Immunantwort', 'https://de.wikipedia.org/wiki/Adaptive_Immunantwort', P)

const titer = (t: number): number => {
  const p = t < 4 ? 0 : 15 * Math.sin(Math.min(1, (t - 4) / 8) * (Math.PI / 2)) * (t <= 12 ? 1 : Math.exp(-(t - 12) / 16))
  const s = t < 28 ? 0 : 85 * Math.sin(Math.min(1, (t - 28) / 7) * (Math.PI / 2)) * (t <= 35 ? 1 : Math.exp(-(t - 35) / 25))
  return p + s
}

const IMMUN_SPEZ = gen(
  is.sort(
    'humoral',
    'Bringe die Schritte der humoralen Immunantwort in die richtige Reihenfolge.',
    [
      'Eine antigenpräsentierende Zelle nimmt das Antigen auf und zeigt Bruchstücke auf MHC-II-Molekülen',
      'Eine passende T-Helferzelle erkennt den Komplex mit ihrem Rezeptor und wird aktiviert',
      'Die T-Helferzelle aktiviert über Botenstoffe eine B-Zelle, die dasselbe Antigen gebunden hat',
      'Die B-Zelle teilt sich zu einem Klon aus Plasmazellen und Gedächtniszellen',
      'Die Plasmazellen sezernieren große Mengen Antikörper',
    ],
    'Für eine wirksame Antikörperantwort sind mehrere Zelltypen nötig. Die T-Helferzelle ist die zentrale Schaltstelle.',
    'Die Reihenfolge stellt sicher, dass eine Antwort nur bei einem echten Erreger erfolgt. Mehrere unabhängige Erkennungsschritte verhindern Fehlalarme.',
  ),
  is.classify(
    'mhc',
    'Gehört die Aussage zu MHC-I- oder zu MHC-II-Molekülen? Ordne zu.',
    ['MHC I', 'MHC II'],
    [
      ['Kommt auf nahezu allen kernhaltigen Körperzellen vor', 0],
      ['Zeigt Bruchstücke von Proteinen aus dem Cytoplasma, z. B. von Viren', 0],
      ['Wird von CD8-T-Zellen erkannt', 0],
      ['Kommt vor allem auf antigenpräsentierenden Zellen vor', 1],
      ['Zeigt Bruchstücke aufgenommener Erreger oder Fremdstoffe', 1],
      ['Wird von CD4-T-Helferzellen erkannt', 1],
    ],
    'Die beiden MHC-Klassen melden unterschiedliche Informationen an verschiedene T-Zell-Typen. So kann das Immunsystem passend reagieren.',
    'Die beiden MHC-Klassen unterscheiden sich in Bau, Vorkommen und den T-Zellen, mit denen sie wechselwirken. Beim Menschen heißen die Moleküle HLA-Moleküle.',
  ),
  is.match(
    'zellen',
    'Ordne den Zellen ihre Aufgabe zu. Eine Aufgabe passt zu keiner Zelle.',
    ['Zytotoxische T-Zelle', 'T-Helferzelle', 'Plasmazelle', 'Gedächtniszelle'],
    [
      'Tötet infizierte Zellen mithilfe von Perforin und Enzymen',
      'Aktiviert B-Zellen und andere T-Zellen über Botenstoffe',
      'Gibt große Mengen eines Antikörpers ab',
      'Langlebig und ermöglicht eine schnelle Zweitreaktion',
    ],
    'Verschlingt Erreger unspezifisch und baut sie ab',
    'Die spezifische Abwehr beruht auf der Arbeitsteilung verschiedener Lymphocyten. Jeder Typ erfüllt eine eigene Aufgabe.',
    'Alle Zelltypen entstehen aus Vorläufern im Knochenmark. Die T-Zellen reifen im Thymus, die B-Zellen im Knochenmark.',
  ),
  is.calc(
    'klon',
    'Eine aktivierte B-Zelle teilt sich in dieser Aufgabe alle 8 Stunden. Wie viele Zellen sind aus ihr nach 48 Stunden entstanden, wenn sich alle Zellen teilen und keine abstirbt?',
    64,
    'Zellen',
    '48 h : 8 h = 6 Teilungen; 2⁶ = 64',
    'Man bestimmt die Zahl der Teilungen. Bei jeder Teilung verdoppelt sich die Zellzahl.',
    'Die klonale Vermehrung ist die Grundlage der Immunantwort. Nach wenigen Tagen entstehen so Millionen von Zellen derselben Spezifität.',
  ),
  is.curve(
    'titer',
    'Beim ersten Kontakt mit einem Antigen verläuft die Antikörperbildung langsam. Beim zweiten Kontakt kann das Immunsystem schneller und stärker antworten.',
    {
      question:
        'Ein Mensch erhält an Tag 0 eine erste Impfung mit einem Antigen und an Tag 28 eine zweite Impfung mit demselben Antigen. Zeichne die Antikörperkonzentration. Erstreaktion in dieser Aufgabe: Beginn nach etwa 4 Tagen, Maximum etwa 15 an Tag 12, danach langsamer Abfall. Zweitreaktion: Beginn nach etwa 1 bis 2 Tagen, Maximum etwa 90 um Tag 35.',
      xAxis: { min: 0, max: 42, step: 7, label: 'Zeit in Tagen' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Antikörper (rel. Einheiten)' },
      target: { type: 'samples', points: cdSamplesFromFunction(titer, 0, 42, 84) },
      tolerance: { abs: 13 },
      features: [
        { type: 'startsAt', y: 0, tol: 10 },
        { type: 'maximum', x: 35, tol: 5, value: 85, valueTol: 18 },
      ],
      solution: 'Kleiner, später Gipfel um Tag 12 (etwa 15), nach der zweiten Impfung rascher, viel höherer Anstieg auf etwa 85 bis 90 um Tag 35.',
      explanation: 'Die Gedächtniszellen aus der ersten Reaktion antworten schneller, stärker und länger. Darauf beruhen Auffrischimpfungen.',
    },
  ),
  is.mc(
    'zweitantwort',
    'Bei einem zweiten Kontakt mit demselben Erreger bildet der Körper schneller und mehr Antikörper als beim ersten. Was ist der wichtigste Grund?',
    'Nach dem Erstkontakt gibt es viele langlebige Gedächtniszellen für dieses Antigen, die schneller aktiviert werden.',
    [
      'Die Antikörper des Erstkontakts wandeln sich in Plasmazellen um und bilden sofort mehr Antikörper.',
      'Der Erreger verändert beim Zweitkontakt seine Oberfläche so, dass er leichter erkannt wird.',
      'Die Phagocyten des Körpers merken sich den Erreger und geben ihr Wissen an die B-Zellen weiter.',
    ],
    'Die Zahl der passenden Zellen ist nach der ersten Begegnung deutlich erhöht. Außerdem sind sie leichter aktivierbar als noch nie aktivierte Zellen.',
    'Bei vielen Infektionskrankheiten erkrankt man nur einmal im Leben. Dieser Schutz kann Jahre bis Jahrzehnte anhalten.',
  ),
  is.multi(
    'klonale-selektion',
    'Welche Aussagen zur klonalen Selektion sind richtig? Wähle alle richtigen aus.',
    [
      'Die Rezeptorvielfalt der B-Zellen besteht schon vor dem Kontakt mit dem Antigen.',
      'Jede B-Zelle trägt Rezeptoren mit nur einer Spezifität.',
      'Das Antigen aktiviert aus der vorhandenen Vielfalt nur die passende Zelle zur Vermehrung.',
    ],
    [
      'Das Antigen verändert die Rezeptoren der B-Zellen so, dass sie genau passen.',
      'Eine einzelne B-Zelle bildet Antikörper gegen viele verschiedene Antigene.',
      'Plasmazellen wechseln nach Bedarf die Spezifität ihrer Antikörper.',
    ],
    'Die Vielfalt entsteht zufällig durch Neukombination von Genabschnitten. Das Antigen wählt anschließend nur aus.',
    'Die Theorie der klonalen Selektion stammt von Burnet. Sie ersetzte frühere Vorstellungen, nach denen das Antigen die Form des Antikörpers vorgibt.',
  ),
  is.text(
    'epitop',
    'Wie heißt der kleine Abschnitt eines Antigens, den ein Antikörper oder ein Rezeptor tatsächlich bindet?',
    ['Epitop', 'Antigendeterminante', 'Determinante', 'Epitope'],
    'Epitop',
    'Ein Antigen besitzt meist mehrere solcher Bereiche. Verschiedene Antikörper können daher an dasselbe Antigen binden.',
    'Die Bindung beruht auf der Passung von Form und Ladung, ähnlich dem Schlüssel-Schloss-Prinzip. Kleine Veränderungen am Antigen können die Bindung verhindern.',
  ),
  is.calc(
    'vielfalt',
    'Für die schwere Kette eines Antikörpers stehen in dieser Aufgabe 40 V-, 25 D- und 6 J-Gensegmente zur Verfügung, für die leichte Kette 40 V- und 5 J-Segmente. Je ein Segment jeder Sorte wird kombiniert. Wie viele verschiedene Antikörper-Kombinationen sind damit möglich?',
    1200000,
    'Kombinationen',
    'schwere Kette 40 · 25 · 6 = 6 000; leichte Kette 40 · 5 = 200; 6 000 · 200 = 1 200 000',
    'Die Kombinationen jeder Kette werden einzeln berechnet und anschließend multipliziert.',
    'Durch ungenaues Zusammenfügen der Segmente und zusätzliche Mutationen entstehen noch mehr Varianten. Die tatsächliche Vielfalt liegt deshalb weit höher.',
  ),
  is.cause(
    'erkennung',
    'Ordne jeder Erkennungssituation die Folge zu. Eine Folge passt nicht.',
    [
      ['Eine infizierte Körperzelle zeigt Virusbruchstücke auf MHC I', 'Sie wird von einer zytotoxischen T-Zelle zerstört'],
      ['Eine antigenpräsentierende Zelle zeigt Bruchstücke auf MHC II', 'Eine T-Helferzelle wird aktiviert'],
      ['Antikörper binden ein Bakterientoxin', 'Das Toxin wird neutralisiert'],
      ['Antikörper bedecken die Oberfläche eines Bakteriums', 'Phagocyten erkennen und fressen es leichter'],
    ],
    ['Das Bakterium wird sofort chemisch aufgelöst'],
    'Die spezifische Immunantwort besteht aus Erkennung, Aktivierung und Wirkung. Die Folge hängt davon ab, welche Zelle das Antigen erkennt.',
    'Die zweite Ebene der Wirkung nutzt häufig Zellen und Stoffe der unspezifischen Abwehr. Beide Abwehrsysteme ergänzen sich.',
    { left: 'Situation', right: 'Folge' },
  ),
  is.classify(
    'antikoerperklassen',
    'Zu welcher Antikörperklasse passt die Eigenschaft? Ordne zu.',
    ['IgM', 'IgG', 'IgA', 'IgE'],
    [
      ['Erster Antikörper in der Erstantwort, als Pentamer gebaut', 0],
      ['Häufigster Antikörper im Blut, kann die Plazenta passieren', 1],
      ['In Schleimhautsekreten und Muttermilch, als Dimer', 2],
      ['Bindet an Mastzellen und ist an Allergien beteiligt', 3],
      ['Verleiht dem Neugeborenen Nestschutz über die Plazenta', 1],
      ['Schützt Schleimhäute von Darm und Atemwegen', 2],
    ],
    'Die Antikörperklassen unterscheiden sich im Bau des konstanten Teils. Davon hängt ab, wo sie vorkommen und welche Wirkungen sie auslösen.',
    'Bei der Antwort kann eine B-Zelle die Klasse wechseln, ohne die Spezifität zu ändern. Die Bindungsstelle bleibt dabei unverändert.',
  ),
  is.mc(
    'toleranz',
    'T-Zellen, die körpereigene Strukturen stark erkennen, werden im Thymus meist aussortiert. Welche Bedeutung hat das?',
    'Das Immunsystem lernt, zwischen körpereigen und fremd zu unterscheiden, und greift den eigenen Körper normalerweise nicht an.',
    [
      'Der Körper bildet auf diese Weise ein Gedächtnis gegen häufig vorkommende Krankheitserreger.',
      'Aussortierte T-Zellen werden zu Plasmazellen und bilden die Antikörper gegen Fremdstoffe.',
      'Die Auslese erhöht die Vielfalt der Rezeptoren, weil nur gleichartige Zellen überleben.',
    ],
    'Bei der Entwicklung der T-Zellen entstehen auch Rezeptoren, die auf körpereigene Moleküle passen. Solche Zellen würden ohne Auslese Schaden anrichten.',
    'Der Thymus bildet sich nach der Pubertät weitgehend zurück. Ein großer Teil der T-Zellen eines Erwachsenen ist früher entstanden.',
  ),
  is.cloze(
    'reifung',
    'Ergänze die fehlenden Begriffe.',
    'T-Zellen entstehen im Knochenmark und reifen im ___. B-Zellen reifen im ___.',
    [['Thymus'], ['Knochenmark']],
    'Die Reifungsorte sind für die Entwicklung der Immunzellen entscheidend. Dort werden die Rezeptoren erzeugt und auf ihre Brauchbarkeit überprüft.',
    'Die Reifung der Zellen findet an verschiedenen Orten des Körpers statt. Dort werden Rezeptoren geprüft, bevor die Zellen in den Kreislauf gelangen.',
  ),
  is.calc(
    'igg-abbau',
    'Der Antikörper-Titer eines Patienten beträgt 160 Einheiten. Die Halbwertszeit von IgG beträgt in dieser Aufgabe etwa 21 Tage. Wie hoch ist der Titer nach 63 Tagen ohne Neubildung?',
    20,
    'Einheiten',
    '63 : 21 = 3 Halbwertszeiten; 160 → 80 → 40 → 20',
    'Man bestimmt die Zahl der Halbwertszeiten und halbiert den Titer entsprechend oft.',
    'Der Titer sinkt nach einer Impfung allmählich ab. Die Gedächtniszellen bleiben aber länger erhalten als die Antikörper selbst.',
  ),
  is.mc(
    'auffrischung',
    'Manche Impfstoffe werden mehrfach gegeben, etwa im Abstand von Wochen. Wozu dient die zweite Dosis?',
    'Der erneute Kontakt aktiviert die Gedächtniszellen, vergrößert ihre Zahl und verbessert die Bindung der Antikörper.',
    [
      'Die zweite Dosis ersetzt die Antikörper, die nach der ersten Impfung vollständig abgebaut wurden.',
      'Die zweite Dosis tötet Erreger ab, die sich nach der ersten Impfung im Körper angesiedelt haben.',
      'Die zweite Dosis verändert das Erbgut der B-Zellen so, dass sie auch andere Antigene erkennen.',
    ],
    'Eine erste Impfung erzeugt meist nur eine kleine Zahl an Gedächtniszellen. Bei jedem weiteren Kontakt wird dieser Pool größer.',
    'Ob und wann aufgefrischt werden muss, hängt vom Impfstoff ab. Manche Impfstoffe schützen lebenslang, andere nur für einige Jahre.',
  ),
)

// ═══ Unspezifische Abwehr (bi-lk12-lb2-immun-unspezifisch) ══════════════════

const iu = bank('unspez', 'Wikipedia: Angeborenes Immunsystem', 'https://de.wikipedia.org/wiki/Angeborenes_Immunsystem', P)

const neutro = (t: number): number => (t <= 24 ? 100 * Math.sin((Math.PI / 2) * (t / 24)) ** 1.5 : 40 + 60 * Math.exp(-(t - 24) / 14))

const IMMUN_UNSPEZ = gen(
  iu.classify(
    'barrieren',
    'Um welche Art von Barriere handelt es sich? Ordne zu.',
    ['Mechanisch', 'Chemisch', 'Mikrobiologisch'],
    [
      ['Verhornte Oberhaut', 0],
      ['Flimmerhärchen der Bronchien', 0],
      ['Magensäure', 1],
      ['Lysozym in der Tränenflüssigkeit', 1],
      ['Saurer pH-Wert der Hautoberfläche', 1],
      ['Normale Bakterienflora des Darms', 2],
      ['Milchsäurebakterien der Scheidenflora', 2],
    ],
    'Der Körper verfügt über Schutzmechanismen, die schon vor dem Eindringen wirken. Sie behindern Erreger durch Bau, Chemie oder Konkurrenz.',
    'Die äußeren Barrieren sind die erste Verteidigungslinie. Sie wirken ohne Verzögerung und gegen alle Erreger gleichermaßen.',
  ),
  iu.sort(
    'phagocytose',
    'Bringe die Schritte der Phagocytose in die richtige Reihenfolge.',
    [
      'Der Phagocyt erkennt und bindet den Erreger an seiner Oberfläche',
      'Die Zellmembran umschließt den Erreger',
      'Der Erreger liegt in einem Phagosom im Zellinneren',
      'Das Phagosom verschmilzt mit einem Lysosom',
      'Enzyme und reaktive Sauerstoffverbindungen bauen den Erreger ab',
    ],
    'Die Phagocytose beginnt mit der Erkennung und endet mit dem Abbau. Das Lysosom liefert die dafür nötigen Enzyme.',
    'Makrophagen und dendritische Zellen zeigen anschließend Bruchstücke auf MHC-II-Molekülen. So verbinden sie die unspezifische mit der spezifischen Abwehr.',
  ),
  iu.cause(
    'entzuendung',
    'Ordne jedem Entzündungszeichen die zugrunde liegende Ursache zu. Eine Ursache passt nicht.',
    [
      ['Rötung und Überwärmung', 'Mediatoren wie Histamin erweitern die Gefäße, die Durchblutung nimmt zu'],
      ['Schwellung', 'Die Gefäßwände werden durchlässiger, Flüssigkeit tritt in das Gewebe aus'],
      ['Schmerz', 'Mediatoren wie Prostaglandine und Bradykinin reizen Nervenendigungen'],
    ],
    ['Die Kapillaren verengen sich und die Durchblutung sinkt'],
    'Alle klassischen Entzündungszeichen gehen auf Botenstoffe zurück, die Gefäße und Nerven beeinflussen. Sie sind meist Teil einer sinnvollen Abwehrreaktion.',
    'Entzündungshemmende Medikamente wie Ibuprofen blockieren die Bildung der Prostaglandine. Dadurch werden Schmerz und Schwellung gemildert.',
    { left: 'Entzündungszeichen', right: 'Ursache' },
  ),
  iu.multi(
    'komplement',
    'Welche Aussagen zum Komplementsystem sind richtig? Wähle alle richtigen aus.',
    [
      'Es besteht aus Proteinen im Blutplasma, die sich nacheinander aktivieren.',
      'Es kann Löcher in die Membran von Bakterien bohren.',
      'Es markiert Erreger, sodass Phagocyten sie leichter aufnehmen.',
    ],
    [
      'Seine Proteine werden erst nach einer Impfung gebildet.',
      'Es erkennt Antigene so spezifisch wie Antikörper.',
      'Es ist ausschließlich Teil der zellulären Abwehr durch Lymphocyten.',
    ],
    'Das System ist schon beim ersten Kontakt mit einem Erreger bereit und muss nicht erst gebildet werden. Es kann auf verschiedenen Wegen aktiviert werden.',
    'Der Name beschreibt die Rolle als Ergänzung der Antikörperwirkung. Antikörper können das Komplementsystem ebenfalls aktivieren.',
  ),
  iu.match(
    'zellen',
    'Ordne den Zellen der unspezifischen Abwehr ihre Aufgabe zu. Eine Aufgabe passt zu keiner Zelle.',
    ['Neutrophiler Granulocyt', 'Makrophage', 'Natürliche Killerzelle', 'Mastzelle'],
    [
      'Häufigste weiße Blutzelle, erster Phagocyt am Entzündungsort',
      'Langlebige Fresszelle im Gewebe, die Antigene präsentiert',
      'Zerstört virusinfizierte oder entartete Zellen ohne vorherige Sensibilisierung',
      'Setzt bei Verletzung Histamin frei und löst Entzündung aus',
    ],
    'Bildet große Mengen spezifischer Antikörper',
    'Die Zellen der unspezifischen Abwehr sind unmittelbar einsatzbereit. Sie unterscheiden sich in ihrer Lebensdauer und ihren Aufgaben.',
    'Die meisten dieser Zellen entstehen im Knochenmark aus gemeinsamen Vorläufern. Bei einer Infektion werden sie in großer Zahl nachgebildet.',
  ),
  iu.mc(
    'nk-zellen',
    'Natürliche Killerzellen töten Zellen, auf denen MHC-I-Moleküle fehlen. Wie lässt sich dieses Prinzip erklären?',
    'MHC I sendet an NK-Zellen ein Hemmsignal. Fehlt es, wie bei manchen Virusinfektionen und Tumoren, wird die Zelle angegriffen.',
    [
      'MHC I aktiviert die NK-Zellen, sodass nur Zellen mit vielen MHC-I-Molekülen angegriffen werden.',
      'NK-Zellen erkennen das fehlende MHC I anhand von Antikörpern, die auf der Zelle sitzen.',
      'Zellen ohne MHC I werden von NK-Zellen übersehen und können sich ungehindert vermehren.',
    ],
    'Manche Viren und Tumorzellen senken die Zahl ihrer MHC-I-Moleküle, um den T-Zellen zu entgehen. NK-Zellen schließen diese Lücke.',
    'Die Strategie wird als „fehlendes Selbst“ bezeichnet. Sie ergänzt die Erkennung fremder Moleküle durch die Kontrolle auf gesunde Merkmale.',
  ),
  iu.calc(
    'bakterienwachstum',
    'Bakterien verdoppeln sich in dieser Aufgabe alle 20 Minuten. Zu Beginn einer Infektion sind es 100 Bakterien, die Abwehr hat noch nicht eingegriffen. Wie viele Bakterien sind nach 2 Stunden vorhanden?',
    6400,
    'Bakterien',
    '120 min : 20 min = 6 Verdopplungen; 100 · 2⁶ = 6 400',
    'Man bestimmt die Zahl der Verdopplungen und multipliziert den Anfangswert mit der entsprechenden Zweierpotenz.',
    'Das schnelle Wachstum erklärt, warum die unspezifische Abwehr sofort einsatzbereit sein muss. Die spezifische Antwort braucht mehrere Tage.',
  ),
  iu.curve(
    'neutrophile',
    'Bei einer bakteriellen Infektion wandern Neutrophile aus dem Blut in das Gewebe ein. Ihre Zahl am Entzündungsort ändert sich zeitlich.',
    {
      question:
        'In dieser Aufgabe steigt die Zahl der Neutrophilen im infizierten Gewebe innerhalb von 24 Stunden auf ihren Höchstwert (100 relative Einheiten) und sinkt dann innerhalb der nächsten 24 Stunden auf etwa die Hälfte. Zeichne den Verlauf über 48 Stunden.',
      xAxis: { min: 0, max: 48, step: 12, label: 'Zeit in h' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Neutrophile (rel. Einheiten)' },
      target: { type: 'samples', points: cdSamplesFromFunction(neutro, 0, 48, 48) },
      tolerance: { abs: 14 },
      features: [
        { type: 'startsAt', y: 0, tol: 12 },
        { type: 'maximum', x: 24, tol: 6, value: 100, valueTol: 18 },
      ],
      solution: 'Anstieg von null auf das Maximum nach etwa 24 Stunden, danach Abfall auf etwa die Hälfte bei 48 Stunden.',
      explanation: 'Lockstoffe der Entzündung rufen die Neutrophilen herbei. Nach Beseitigung der Erreger nimmt die Zahl wieder ab.',
    },
  ),
  iu.text(
    'chemotaxis',
    'Wie nennt man die gerichtete Wanderung von Zellen, etwa von Phagocyten, entlang eines Konzentrationsgefälles eines Lockstoffs?',
    ['Chemotaxis', 'chemotaktische Bewegung'],
    'Chemotaxis',
    'Die Zellen erkennen den Stoff über Rezeptoren und bewegen sich in Richtung der höheren Konzentration. Als Lockstoffe wirken Bruchstücke von Bakterien, Komplementfaktoren und Botenstoffe.',
    'Auf diese Weise findet das Immunsystem den Ort der Infektion. Die Zellen verlassen dazu die Blutgefäße durch deren Wand.',
  ),
  iu.classify(
    'angeboren-erworben',
    'Gehört der Vorgang zur angeborenen oder zur erworbenen Immunabwehr? Ordne zu.',
    ['Angeborene Abwehr', 'Erworbene (adaptive) Abwehr'],
    [
      ['Erkennung bakterieller Bausteine durch Toll-like-Rezeptoren', 0],
      ['Wirkt schon wenige Minuten nach dem Eindringen des Erregers', 0],
      ['Natürliche Killerzellen', 0],
      ['Rezeptorvielfalt durch Neukombination von Genabschnitten', 1],
      ['Ausbildung von Gedächtniszellen', 1],
      ['Erkennung von Peptiden auf MHC-Molekülen durch T-Zellen', 1],
    ],
    'Die angeborene Abwehr erkennt Muster, die vielen Erregern gemeinsam sind. Die erworbene Abwehr erkennt einzelne Antigene mit sehr hoher Spezifität.',
    'Beide Systeme sind eng verzahnt. Die angeborene Abwehr gibt der erworbenen Abwehr die Signale zum Start.',
  ),
  iu.cause(
    'interferon',
    'Ordne jeder Beobachtung in der Virusabwehr ihre Folge zu. Eine Folge passt nicht.',
    [
      ['Eine virusinfizierte Zelle setzt Interferone frei', 'Benachbarte Zellen werden gewarnt'],
      ['Eine Nachbarzelle erhält das Interferonsignal', 'Sie bildet Proteine, die die Virusvermehrung hemmen'],
      ['Interferone erreichen natürliche Killerzellen', 'Diese werden zur Zerstörung infizierter Zellen angeregt'],
    ],
    ['Das Virus wird durch Interferone direkt chemisch zerstört'],
    'Interferone sind Botenstoffe, die den Schutz benachbarter Zellen vorbereiten. Sie töten die Viren aber nicht selbst.',
    'Interferone verursachen auch typische Symptome einer Virusinfektion wie Fieber und Gliederschmerzen. Medikamentös werden sie zum Beispiel bei einigen Formen von Hepatitis eingesetzt.',
    { left: 'Beobachtung', right: 'Folge' },
  ),
  iu.mc(
    'fieber',
    'Bei vielen Infektionen steigt die Körpertemperatur auf 38 bis 39 °C. Welchen Nutzen hat Fieber?',
    'Die höhere Temperatur hemmt die Vermehrung vieler Erreger und beschleunigt die Aktivität der Immunzellen.',
    [
      'Die höhere Temperatur tötet alle Erreger im Körper sofort ab und macht Antikörper entbehrlich.',
      'Die höhere Temperatur senkt die Zahl der Immunzellen und entlastet damit das Abwehrsystem.',
      'Die höhere Temperatur verhindert, dass Entzündungsbotenstoffe im Körper wirken können.',
    ],
    'Fieber wird durch Botenstoffe ausgelöst, die den Sollwert im Temperaturzentrum des Hypothalamus verschieben. Es ist keine Fehlfunktion, sondern Teil der Abwehr.',
    'Sehr hohes Fieber ist dagegen gefährlich, weil es Zellen und Organe schädigen kann. Der Nutzen einer Fiebersenkung wird deshalb von Fall zu Fall abgewogen.',
  ),
  iu.multi(
    'tlr',
    'Toll-like-Rezeptoren (TLR) erkennen typische Muster von Krankheitserregern. Welche Aussagen dazu sind richtig? Wähle alle richtigen aus.',
    [
      'Sie erkennen Bausteine, die bei vielen Erregern vorkommen, z. B. Bestandteile der bakteriellen Zellwand.',
      'Ihre Aktivierung löst Signalketten aus, die zur Bildung von Botenstoffen der Entzündung führen.',
      'Sie sitzen auf Zellen des angeborenen Immunsystems, z. B. auf Makrophagen.',
    ],
    [
      'Jeder dieser Rezeptoren entsteht durch Neukombination von Genabschnitten und ist deshalb individuell verschieden.',
      'Sie bilden nach der ersten Erkennung ein Gedächtnis gegen das Antigen.',
      'Sie erkennen ausschließlich körpereigene Strukturen.',
    ],
    'Die Rezeptoren sind im Erbgut festgelegt und bei allen Menschen sehr ähnlich. Sie stellen die erste Erkennungsstufe der Abwehr dar.',
    'Die Entdeckung der Toll-like-Rezeptoren wurde 2011 mit dem Nobelpreis für Medizin geehrt. Sie erklärt, wie die Immunabwehr „Gefahrensignale“ erkennt.',
  ),
  iu.calc(
    'fresskapazitaet',
    'Ein Makrophage nimmt in dieser Aufgabe 5 Bakterien pro Stunde auf. Wie viele Bakterien nehmen 40 Makrophagen in 6 Stunden auf?',
    1200,
    'Bakterien',
    '5 · 40 · 6 = 1 200',
    'Aufnahmerate, Zellzahl und Zeit werden miteinander multipliziert.',
    'Die tatsächliche Leistung hängt von der Art der Bakterien und von der Aktivierung der Zellen ab. Bei sehr schnellem Bakterienwachstum reicht sie allein oft nicht aus.',
  ),
  iu.cloze(
    'lysozym',
    'Ergänze die fehlenden Begriffe.',
    'Das Enzym Lysozym spaltet den ___ der bakteriellen Zellwand. Es kommt zum Beispiel in ___ vor.',
    [['Peptidoglycan', 'Murein', 'Peptidoglykan'], ['Tränenflüssigkeit', 'Tränen', 'Speichel', 'Nasensekret', 'Tränenflüssigkeit und Speichel']],
    'Die Zellwand vieler Bakterien besteht aus einem Netz aus Zuckern und Peptiden. Wird es zerstört, platzt das Bakterium durch den inneren Druck.',
    'Das Enzym wurde von Alexander Fleming entdeckt, der auch das Penicillin fand. Es ist ein Beispiel für chemische Barrieren an Schleimhäuten.',
  ),
)

export const BIOLOGIE_LK12_NEU_ERG_B2_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk12-lb2-signaltransduktion': SIGNALTRANSDUKTION,
  'bi-lk12-lb2-hormonachsen': HORMONACHSEN,
  'bi-lk12-lb2-immun-spezifisch': IMMUN_SPEZ,
  'bi-lk12-lb2-immun-unspezifisch': IMMUN_UNSPEZ,
}
