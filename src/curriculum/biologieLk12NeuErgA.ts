/**
 * Biologie Jahrgangsstufe 12 Leistungskurs (Gymnasium Sachsen), Lernbereich 1 „Genetik“, Ergänzung A:
 * Genetik (Konstanz und Variabilität), DNA/Gene/Proteinbiosynthese, Anwendungen der Genetik.
 * Weitere LK-12-Themen: `biologieLk12NeuErgA2.ts` bis `A4.ts` (nutzen `ext` und `bank` aus dieser bzw. der GK-11-Datei).
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Schwerpunkte (Abgrenzung zum Grundkurs `bi-gk12-lb1-*` und zur Klasse 10):
 *  - genetik: Mutation vs. Modifikation, inter-/intrachromosomale Rekombination, Kopplung erkennen, Mutationsebenen, Fehlverteilung.
 *  - dna: Eukaryot/Prokaryot-Vergleich der Genexpression, tRNA und Wobble, Rechnen mit Genen, Mutationen auf Sequenzebene.
 *  - anwendung: Anwendungsfelder (rot/grün/weiß), Gene Drive, mRNA-Impfstoff, CAR-T, Nutzen-Risiko, Resistenzentwicklung.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben. `key` = Identität; Teil vor `~` = Fakt-Gruppe.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 */
import { bioFw } from './biologieHelpers'
import { bank, gen, pts, type Gen } from './biologieGk11NeuErgA'
import { pedigreeTask, punnettTask } from './taskHelpers'
import type { PedigreeTaskInput } from './pedigreeTaskHelpers'
import type { PunnettTaskInput } from './punnettTaskHelpers'
import type { Topic } from './types'

export { bank, gen, pts }
export type { Gen }

/** Zusätzliche Werkzeuge (Kreuzungsschema, Stammbaum), gleiche Identitäten wie `bank(code, ...)`. */
export function ext(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:gk11:erg:${code}:${k}`
  const fact = (k: string) => id(k.split('~')[0]!)
  const fw = (t: string) => bioFw(t, quelle, url)
  return {
    punnett:
      (k: string, w: string, input: Omit<PunnettTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...punnettTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    pedigree:
      (k: string, w: string, input: Omit<PedigreeTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...pedigreeTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
  }
}

// ═══ Genetik: Konstanz und Variabilität (bi-lk12-lb1-genetik__neu) ═══════════

const ge = bank('lk12-genetik', 'Wikipedia: Rekombination (Genetik)', 'https://de.wikipedia.org/wiki/Rekombination_(Genetik)')
const gex = ext('lk12-genetik', 'Wikipedia: Rekombination (Genetik)', 'https://de.wikipedia.org/wiki/Rekombination_(Genetik)')

const GENETIK = gen(
  ge.calc(
    'kombi-chromosomen',
    'Die Keimzellen des Menschen enthalten 23 Chromosomen (n = 23). Wie viele genetisch verschiedene Keimzelltypen können allein durch die zufällige Verteilung der mütterlichen und väterlichen Chromosomen entstehen (ohne Crossing-over)?',
    8388608,
    'Typen',
    '2²³ = 8 388 608',
    'Jedes der 23 Chromosomenpaare ist unabhängig von den anderen zwei Möglichkeiten ausgesetzt. Die Zahlen der Möglichkeiten multiplizieren sich.',
    'In der Metaphase I ordnen sich die homologen Paare in der Äquatorialebene an. Wie die Partner zu den Polen gezogen werden, hängt für jedes Paar vom Zufall ab.',
  ),
  ge.calc(
    'kombi-zygoten',
    'Eine Pflanzenart hat 2n = 8 Chromosomen. Wie viele genetisch verschiedene Zygoten sind durch die Neukombination ganzer Chromosomen zweier bestimmter Eltern möglich (ohne Crossing-over)?',
    256,
    'Zygoten',
    'Pro Elter 2⁴ = 16 Keimzelltypen; 16 · 16 = 256',
    'Zuerst bestimmt man, wie viele Keimzelltypen ein Elter bilden kann. Bei der Befruchtung kann jeder Typ des einen Elters mit jedem Typ des anderen zusammentreffen.',
    'Die Zahl der Möglichkeiten wächst mit der Zahl der Chromosomenpaare exponentiell. Schon bei wenigen Paaren ergibt sich eine große Vielfalt an Nachkommen.',
  ),
  ge.calc(
    'nondisjunction',
    'Bei einer Meiose tritt in der ersten Reifeteilung eine Fehlverteilung für Chromosom 21 auf: Beide Homologe wandern zum selben Pol. Wie viele der vier entstehenden Keimzellen enthalten dadurch 24 Chromosomen?',
    2,
    'Keimzellen',
    'Die Zelle mit beiden Homologen teilt sich in zwei Keimzellen mit 24 Chromosomen; die andere ergibt zwei mit 22.',
    'Nach der ersten Reifeteilung entstehen zwei Tochterzellen, die in der zweiten Reifeteilung jeweils geteilt werden. Die Fehlverteilung betrifft also immer beide Teilungsprodukte einer Tochterzelle.',
    'Eine Fehlverteilung von Chromosomen führt zu einer abweichenden Chromosomenzahl in den Keimzellen. Nach der Befruchtung entstehen daraus Zygoten mit Trisomie oder Monosomie.',
  ),
  ge.mc(
    'modifikation-klon',
    'Ein Pflanzenklon wird geteilt. Eine Hälfte wächst im Hochgebirge, die andere im Tal, und beide unterscheiden sich stark in der Wuchshöhe. Samen beider Hälften ergeben im selben Beet gleich hohe Pflanzen. Wie ist das zu deuten?',
    'Der Unterschied ist umweltbedingt: eine Modifikation innerhalb der Reaktionsnorm, keine erbliche Veränderung.',
    [
      'Im Hochgebirge ist eine Mutation aufgetreten, die im Beet durch Reparatursysteme wieder rückgängig gemacht wurde.',
      'Beide Hälften besitzen verschiedene Allele, die sich unter gleichen Bedingungen allmählich aneinander angleichen.',
      'Durch die Selektion im Beet haben sich alle Samen innerhalb einer Generation gleichzeitig genetisch verändert.',
    ],
    'Gleiche Genotypen können unter verschiedenen Bedingungen unterschiedlich aussehen. Verschwindet der Unterschied bei gleichen Bedingungen, lag er nicht im Erbgut.',
    'Klone haben dieselbe Erbinformation, daher eignen sie sich für Versuche zum Umwelteinfluss. Phänotypische Unterschiede zwischen ihnen gehen auf äußere Bedingungen zurück.',
  ),
  ge.classify(
    'mutation-modifikation',
    'Handelt es sich um eine Mutation oder um eine Modifikation? Ordne zu.',
    ['Mutation', 'Modifikation'],
    [
      ['Fehlen des Pigments Melanin durch einen Defekt im Gen der Tyrosinase', 0],
      ['Sonnenbräune der Haut nach einem Urlaub am Meer', 1],
      ['Trisomie 21 durch eine Fehlverteilung bei der Meiose', 0],
      ['Blaue oder rosa Blüten derselben Hortensie je nach Boden-pH', 1],
      ['Dunkles Fell an Ohren und Pfoten des Himalaya-Kaninchens bei kühlen Temperaturen', 1],
      ['Verlust eines Chromosomenarms in einer Keimbahnzelle', 0],
    ],
    'Eine Mutation verändert das Erbgut selbst, eine Modifikation nur dessen Ausprägung. Modifikationen sind an den Umweltfaktor gebunden, der sie auslöst.',
    'Mutationen können weitergegeben werden, wenn sie Keimzellen betreffen. Modifikationen werden nicht vererbt, nur die Fähigkeit zur Reaktion.',
  ),
  ge.cause(
    'rekombinationsvorgang',
    'Welches Ergebnis hat welcher Vorgang? Ordne zu. Ein Ergebnis bleibt übrig.',
    [
      ['Zufällige Verteilung homologer Chromosomen in der ersten Reifeteilung', 'Neue Kombination ganzer mütterlicher und väterlicher Chromosomen (interchromosomale Rekombination)'],
      ['Austausch von Chromatidstücken zwischen homologen Chromosomen', 'Neue Allelkombination innerhalb eines Chromosoms (intrachromosomale Rekombination)'],
      ['Zufällige Verschmelzung von Ei- und Spermienzelle', 'Zygote mit einer neuen Kombination aus zwei haploiden Genomen'],
      ['Fehlverteilung eines Chromosoms in der Meiose', 'Keimzelle mit abweichender Chromosomenzahl'],
    ],
    ['Zielgerichtete Anpassung des Genotyps an die Umwelt'],
    'Die Vorgänge wirken an unterschiedlichen Stellen der Keimzellbildung und der Befruchtung. Zusammen erhöhen sie die genetische Variabilität der Nachkommen.',
    'Rekombination erzeugt neue Kombinationen vorhandener Allele. Sie ist neben der Mutation die zweite Quelle genetischer Variabilität.',
    { left: 'Vorgang', right: 'Ergebnis' },
  ),
  gex.punnett(
    'testkreuzung-dihybrid',
    'Bei unabhängig vererbten Genen bildet ein Dihybrider vier gleich häufige Keimzelltypen. Ein Rezessiver bildet nur einen Typ.',
    {
      question: 'Eine Pflanze mit dem Genotyp AaBb wird mit einer doppelt rezessiven Pflanze (aabb) gekreuzt. Die Gene liegen auf verschiedenen Chromosomen. Ergänze die Genotypen der Nachkommen.',
      parent1: 'AaBb',
      parent2: 'aabb',
      mode: 'grid',
      givenCells: [0, 1, 2, 3, 4, 5, 6, 7],
      parentLabels: ['AaBb', 'aabb'],
      solution: 'AaBb, Aabb, aaBb, aabb, jeweils zu gleichen Teilen',
      explanation: 'Der Rezessive liefert nur ab-Keimzellen. Jede Keimzelle des Dihybriden findet sich daher im Genotyp der Nachkommen wieder.',
    },
  ),
  gex.punnett(
    'kreuzung-aabb-aabb',
    'Aus der Kreuzung ergeben sich 16 gleich wahrscheinliche Kombinationen. Phänotypen lassen sich erst nach Festlegung der Dominanz aus den Genotypen ableiten.',
    {
      question: 'Eine Pflanze mit AaBb wird mit einer Pflanze der Form Aabb gekreuzt (A und B dominant, Gene frei kombinierbar). Ergänze die fehlenden Genotypen.',
      parent1: 'AaBb',
      parent2: 'Aabb',
      mode: 'grid',
      givenCells: [0, 3, 5, 6, 9, 10, 12, 15],
      parentLabels: ['AaBb', 'Aabb'],
      solution: 'Jede Zelle ergibt sich aus Keimzelle des Elters 1 plus Keimzelle des Elters 2.',
      explanation: 'Aabb bildet die Keimzellen Ab und ab, jeweils zweimal aufgeführt. Jede Zelle des Rasters kombiniert eine Keimzelle der Spalte mit der Keimzelle der Zeile.',
    },
  ),
  ge.calc(
    'phaenotyp-anteil',
    'Zwei Pflanzen mit den Genotypen AaBb und Aabb werden gekreuzt (A und B jeweils dominant, die Gene werden frei kombiniert). Wie viel Prozent der Nachkommen zeigen das Merkmal A (dominant) und das Merkmal b (rezessiv)?',
    37.5,
    '%',
    'Aa × Aa: ¾ zeigen A; Bb × bb: ½ zeigen b; ¾ · ½ = 3/8 = 37,5 %',
    'Bei freier Kombinierbarkeit rechnet man jedes Gen einzeln und multipliziert die Anteile. So spart man sich das große Kreuzungsschema.',
    'Die Produktregel gilt, wenn die Gene auf verschiedenen Chromosomen liegen und unabhängig verteilt werden. Bei gekoppelten Genen darf sie nicht benutzt werden.',
  ),
  ge.classify(
    'testkreuzung-ergebnis',
    'Eine Testkreuzung AaBb × aabb liefert die genannte Verteilung der Nachkommen. Welcher Fall liegt jeweils vor? Ordne zu.',
    ['Gene frei kombinierbar', 'Vollständig gekoppelt', 'Unvollständig gekoppelt'],
    [
      ['AaBb : Aabb : aaBb : aabb = 25 : 25 : 25 : 25', 0],
      ['AaBb : aabb = 50 : 50, keine anderen Genotypen', 1],
      ['AaBb : aabb : Aabb : aaBb = 45 : 45 : 5 : 5', 2],
      ['AaBb : Aabb : aaBb : aabb = 24 : 26 : 25 : 25', 0],
      ['AaBb : aabb : Aabb : aaBb = 38 : 38 : 12 : 12', 2],
      ['Aabb : aaBb = 50 : 50, keine anderen Genotypen', 1],
    ],
    'Bei freier Kombinierbarkeit entstehen vier Nachkommentypen etwa gleich häufig. Liegen die Gene auf demselben Chromosom, bleiben die Allele einer Elternform häufiger zusammen.',
    'Die Abweichung von der Gleichverteilung zeigt die Kopplung an. Je seltener die neuen Kombinationen, desto näher liegen die Gene beieinander.',
  ),
  ge.mc(
    'kopplung-schluss',
    'Eine Testkreuzung AaBb × aabb ergibt 480 Nachkommen: 235 AaBb, 240 aabb, 3 Aabb und 2 aaBb. Welche Schlussfolgerung ist zulässig?',
    'Die Gene liegen auf demselben Chromosom dicht beieinander, ein Crossing-over zwischen ihnen ist selten.',
    [
      'Die Gene liegen auf verschiedenen Chromosomen und werden unabhängig voneinander verteilt.',
      'Die Allele A und B sind rezessiv, deshalb treten die Elterntypen am häufigsten auf.',
      'Bei der Meiose findet in diesem Fall niemals ein Crossing-over statt, auch nicht an anderen Genorten.',
    ],
    'Die meisten Nachkommen gleichen den Elternformen. Die neuen Kombinationen sind sehr selten, aber vorhanden.',
    'Gekoppelte Gene werden gemeinsam vererbt, solange keine Rekombination zwischen ihnen stattfindet. Die Häufigkeit der Rekombinanten dient als Maß für den Abstand.',
  ),
  ge.sort(
    'meiose-i-ablauf',
    'Ordne die Ereignisse der Meiose, die zur intra- und interchromosomalen Rekombination beitragen, in ihrer zeitlichen Abfolge.',
    [
      'Homologe Chromosomen lagern sich zu Paaren zusammen (Tetraden)',
      'Zwischen Nicht-Schwesterchromatiden findet Crossing-over statt',
      'Die Tetraden ordnen sich in der Äquatorialebene an',
      'Die homologen Chromosomen werden zu den Polen gezogen',
      'In der zweiten Reifeteilung werden die Schwesterchromatiden getrennt',
    ],
    'Die Paarung der Homologen ist Voraussetzung für das Crossing-over. Die Verteilung auf die Pole folgt erst danach.',
    'Meiose I trennt die Homologen, Meiose II die Chromatiden. Dadurch entstehen aus einer diploiden Zelle vier haploide Zellen.',
  ),
  ge.classify(
    'mutationsebene',
    'Auf welcher Ebene verändert die Mutation das Erbgut? Ordne zu.',
    ['Genmutation', 'Chromosomenmutation', 'Genommutation'],
    [
      ['Austausch einer einzelnen Base im Gen für die β-Kette des Hämoglobins', 0],
      ['Verlust eines Teilstücks am kurzen Arm von Chromosom 5', 1],
      ['Fehlen eines X-Chromosoms bei einer Frau (45,X)', 2],
      ['Umkehr eines Chromosomenabschnitts um 180°', 1],
      ['Einfügen eines einzelnen Nucleotids in ein Gen', 0],
      ['Verdreifachung des gesamten Chromosomensatzes in Pflanzenzellen', 2],
    ],
    'Man unterscheidet, ob einzelne Basen, Teile eines Chromosoms oder ganze Chromosomen beziehungsweise Chromosomensätze betroffen sind. Die Ebene bestimmt auch, wie man die Mutation nachweist.',
    'Genmutationen sieht man nur durch Sequenzierung. Chromosomen- und Genommutationen lassen sich im Karyogramm erkennen.',
  ),
  ge.text(
    'chiasma',
    'Wie heißt die im Mikroskop sichtbare Überkreuzungsstelle zweier Chromatiden homologer Chromosomen in der Prophase I der Meiose?',
    ['Chiasma', 'Chiasmata', 'Chiasmen', 'das Chiasma'],
    'Chiasma (Plural Chiasmata)',
    'An diesen Stellen waren die Chromatiden zuvor aufgebrochen und mit dem jeweils anderen Partner neu verbunden worden.',
    'Die Überkreuzungsstellen halten die Homologen bis zur Anaphase I zusammen. Pro Chromosomenpaar sind meist ein bis drei davon sichtbar.',
  ),
  ge.text(
    'reaktionsnorm',
    'Wie heißt der genetisch festgelegte Spielraum, innerhalb dessen sich die Ausprägung eines Merkmals bei gleichem Genotyp unter verschiedenen Umweltbedingungen verändern kann?',
    ['Reaktionsnorm', 'die Reaktionsnorm', 'Modifikationsbreite'],
    'Reaktionsnorm',
    'Nicht das Merkmal selbst, sondern die Spanne möglicher Ausprägungen ist vererbt. Sie kann bei verschiedenen Genotypen unterschiedlich groß sein.',
    'Man erkennt die Spanne, wenn man genetisch gleiche Individuen unter verschiedenen Bedingungen aufzieht. Typisch sind graduelle Übergänge zwischen den Extremen.',
  ),
  ge.match(
    'begriffe-rekombination',
    'Welche Beschreibung passt zu welchem Begriff? Ordne zu. Eine Beschreibung passt zu keinem Begriff.',
    ['Rekombinant', 'Kopplungsgruppe', 'Homologe Chromosomen', 'Tetrade'],
    [
      'Nachkomme mit einer Allelkombination, die bei keinem der Eltern vorliegt',
      'Gesamtheit der Gene eines Chromosoms, die gemeinsam weitergegeben werden',
      'Chromosomenpaar aus einem mütterlichen und einem väterlichen Chromosom mit gleichen Genorten',
      'Gepaarte Homologe mit insgesamt vier Chromatiden in der Prophase I',
    ],
    'Chromosom, das bei Säugetieren das Geschlecht bestimmt',
    'Die Begriffe beschreiben unterschiedliche Ebenen der Keimzellbildung. Man muss sie klar voneinander trennen, um Kopplungsexperimente zu verstehen.',
    'Die Zahl der Kopplungsgruppen entspricht bei einer Art der haploiden Chromosomenzahl. So lässt sie sich aus Kreuzungsexperimenten bestimmen.',
  ),
  ge.cloze(
    'crossing-over-zeit',
    'Ergänze zum Crossing-over.',
    'Das Crossing-over findet in der ___ der ___ Reifeteilung statt und führt zu neuen Allelkombinationen auf einem Chromosom.',
    [['Prophase'], ['ersten', 'Meiose I', '1.']],
    'Zu diesem Zeitpunkt liegen die homologen Chromosomen gepaart nebeneinander. Später sind sie nicht mehr in Kontakt.',
    'Die zweite Reifeteilung gleicht in ihrem Ablauf einer Mitose. Der Austausch homologer Abschnitte ist dort nicht mehr möglich.',
  ),
  ge.multi(
    'variabilitaet-aussagen',
    'Welche Aussagen zur genetischen Variabilität sind zutreffend? Wähle alle zutreffenden aus.',
    [
      'Mutationen sind die einzige Quelle völlig neuer Allele.',
      'Rekombination erzeugt neue Kombinationen bereits vorhandener Allele.',
      'Modifikationen verändern den Phänotyp, ohne dass sich die Basenfolge ändert.',
    ],
    [
      'Crossing-over schafft neue Allele durch Veränderung einzelner Basen.',
      'Modifikationen werden zuverlässig auf die Nachkommen vererbt.',
      'Eine freie Kombination von Genen ist nur bei Genen auf demselben Chromosom möglich.',
    ],
    'Man muss unterscheiden, ob neue Allele entstehen oder bestehende neu gemischt werden. Außerdem entscheidet der Ort der Veränderung darüber, ob sie weitergegeben wird.',
    'Mutation und Rekombination liefern das Material für die Selektion. Modifikationen sind für die Evolution unmittelbar bedeutungslos, weil sie nicht im Erbgut liegen.',
  ),
  ge.curve(
    'variationskurve',
    'Bei vielen quantitativen Merkmalen sind mittlere Ausprägungen häufig und extreme selten. Das ist die Folge des Zusammenwirkens vieler Gene und Umweltfaktoren.',
    {
      question: 'Die Körperlänge von 1000 erwachsenen Individuen einer Population wird gemessen. Zeichne die Häufigkeitsverteilung der Körperlänge als Kurve.',
      xAxis: { min: 140, max: 200, step: 10, label: 'Körperlänge in cm' },
      yAxis: { min: 0, max: 200, step: 50, label: 'Anzahl der Individuen' },
      sample: pts([140, 2], [150, 20], [160, 90], [170, 180], [175, 190], [180, 160], [190, 50], [200, 4]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 172, tol: 12 },
        { type: 'startsAt', y: 2, tol: 25 },
        { type: 'endsAt', y: 4, tol: 25 },
      ],
      solution: 'Glockenförmige Kurve mit einem Maximum in der Mitte und flach auslaufenden Rändern.',
      explanation: 'Die meisten Individuen liegen nahe am Mittelwert. Sehr kleine und sehr große Werte sind selten.',
    },
  ),
  ge.mc(
    'mutationsrate',
    'Warum sind die meisten spontanen Mutationen in einer Population nicht sofort an Veränderungen des Phänotyps zu erkennen?',
    'Viele Mutationen liegen in nicht codierenden Bereichen, sind stumm oder werden als rezessive Allele überdeckt.',
    [
      'Mutationen betreffen nur die Chromosomen von Körperzellen und verändern niemals die Erbinformation selbst.',
      'Zellen können jede Mutation sofort und vollständig rückgängig machen, bevor sie sich überhaupt auswirkt.',
      'Mutationen treten ausschließlich in Keimzellen auf und werden dort ausnahmslos wieder ausgesondert.',
    ],
    'Auf der Ebene von DNA, Protein und Merkmal können Veränderungen unterschiedlich weit durchschlagen. Zudem liegen viele Gene in zwei Kopien vor.',
    'Reparatursysteme beseitigen die meisten Schäden, aber nicht alle. Nicht erkennbare Mutationen bleiben als verborgene Variabilität in der Population erhalten.',
  ),
)

// ═══ DNA, Gene und Proteinbiosynthese (bi-lk12-lb1-dna) ══════════════════════

const dn = bank('lk12-dna', 'Wikipedia: Proteinbiosynthese', 'https://de.wikipedia.org/wiki/Proteinbiosynthese')

const DNA = gen(
  dn.calc(
    'chargaff',
    'In der doppelsträngigen DNA eines Bakteriums beträgt der Guaningehalt 22 % aller Basen. Wie viel Prozent der Basen sind Adenin?',
    28,
    '%',
    'G = C = 22 %, zusammen 44 %; A + T = 56 %; A = T = 28 %',
    'Im Doppelstrang ist jeder Base ein fester Partner zugeordnet. Die Mengen der Partner sind deshalb jeweils gleich groß.',
    'Aus den Basenanteilen einer DNA lassen sich weitere Anteile berechnen. Solche Regelmäßigkeiten fand Erwin Chargaff bei Analysen verschiedener Arten.',
  ),
  dn.calc(
    'protein-codierung',
    'Ein Protein besteht aus 330 Aminosäuren. Wie viele Nucleotide umfasst der codierende Abschnitt der zugehörigen mRNA einschließlich des Stoppcodons?',
    993,
    'Nucleotide',
    '330 · 3 = 990; plus 3 für das Stoppcodon = 993',
    'Jede Aminosäure wird durch ein Triplett festgelegt. Zusätzlich muss das Ende der Kette durch ein eigenes Triplett markiert sein.',
    'Das Startcodon ist selbst ein Codon für eine Aminosäure und ist daher in der Zahl der Aminosäuren schon enthalten. Das Stoppcodon codiert dagegen keine Aminosäure.',
  ),
  dn.calc(
    'plasmid-laenge',
    'Ein ringförmiges Bakterienplasmid besteht aus 2500 Basenpaaren. In dieser Aufgabe gilt ein Abstand von 0,34 nm zwischen aufeinanderfolgenden Basenpaaren. Wie lang wäre die DNA in nm, wenn man sie gestreckt hätte?',
    850,
    'nm',
    '2500 · 0,34 nm = 850 nm',
    'Die Länge ergibt sich aus der Zahl der Schritte entlang der Doppelhelix mal dem Abstand pro Schritt. Die Packung der DNA in der Zelle spielt dabei keine Rolle.',
    'Die gestreckte DNA ist um ein Vielfaches länger als die Zelle, in der sie liegt. Deshalb ist sie in der Zelle stark verdrillt und gefaltet.',
  ),
  dn.calc(
    'okazaki-primer',
    'Ein Abschnitt des Folgestrangs umfasst 3000 Nucleotide und wird in Okazaki-Fragmente von jeweils 150 Nucleotiden zerlegt (in dieser Aufgabe gegeben). Wie viele RNA-Primer sind für diesen Abschnitt nötig?',
    20,
    'Primer',
    '3000 : 150 = 20 Fragmente, jedes beginnt mit einem Primer',
    'Die DNA-Polymerase kann einen Strang nur an einem vorhandenen Anfang verlängern. Jedes neue Teilstück braucht daher einen eigenen Startpunkt.',
    'Am Leitstrang genügt ein Primer pro Replikationsgabel. Der Folgestrang wird dagegen in Stücken synthetisiert und später verbunden.',
  ),
  dn.seq(
    'translation-bakterium',
    'Beim Übersetzen wird die mRNA in Dreiergruppen gelesen. Das Ribosom beginnt am Startcodon und hört am Stoppcodon auf.',
    {
      question: 'Eine mRNA wird von einem Ribosom abgelesen. Bestimme die Aminosäuren, die nacheinander in die Kette eingebaut werden.',
      mode: 'translate',
      sequence: 'AUGGAACCUUGGAAAUAG',
      solution: 'Met–Glu–Pro–Trp–Lys–Stop',
      explanation: 'AUG = Met, GAA = Glu, CCU = Pro, UGG = Trp, AAA = Lys, UAG = Stoppcodon.',
    },
  ),
  dn.seq(
    'mutation-insertion',
    'Wird in ein Gen eine Zahl von Basen eingefügt, die durch drei teilbar ist, bleibt das Leseraster dahinter erhalten. Die Folge für das Protein hängt dann von den eingefügten Codons ab.',
    {
      question: 'Vergleiche die ursprüngliche und die mutierte mRNA. Bestimme Position, Art und Folge der Veränderung.',
      mode: 'mutate',
      sequence: 'AUGGCUGAAUUCAAA',
      mutation: { kind: 'insertion', position: 6, bases: 'GGC' },
      solution: 'Insertion von drei Basen (GGC), Leseraster bleibt erhalten, zusätzliche Aminosäure Gly',
      explanation: 'Zwischen GCU und GAA entsteht ein neues Codon GGC. Alle übrigen Codons bleiben unverändert.',
    },
  ),
  dn.seq(
    'mutation-nonsense-trp',
    'Das Codon für Tryptophan unterscheidet sich von einem Stoppcodon nur in der dritten Base. Eine Veränderung an dieser Stelle hat deshalb besonders schwere Folgen.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Bestimme Position, Art und Folge der Veränderung.',
      mode: 'mutate',
      sequence: 'AUGCUUAAAGGUUGGUAA',
      mutation: { kind: 'substitution', position: 14, to: 'A' },
      solution: 'Substitution an Base 15, Nonsense (Trp wird Stop)',
      explanation: 'UGG wird zu UGA. Das ist ein Stoppcodon, die Kette bricht an dieser Stelle ab.',
    },
  ),
  dn.seq(
    'gegenstrang-antiparallel',
    'Die beiden Stränge der DNA sind antiparallel. Wenn man beide Stränge in Leserichtung von 5′ nach 3′ aufschreibt, muss man deshalb die Reihenfolge des Gegenstrangs umkehren.',
    {
      question: 'Ein DNA-Einzelstrang ist von 5′ nach 3′ gegeben. Schreibe den komplementären Strang ebenfalls von 5′ nach 3′.',
      sequence: 'GGATCCTTA',
      orientation: 'reversed',
      solution: 'TAAGGATCC',
      explanation: 'Der komplementäre Strang lautet 3′-CCTAGGAAT-5′, von 5′ nach 3′ gelesen TAAGGATCC.',
    },
  ),
  dn.classify(
    'pro-euk-expression',
    'Gilt die Aussage für Bakterien (Prokaryoten) oder für Zellen des Menschen (Eukaryoten)? Ordne zu.',
    ['Bakterien (Prokaryoten)', 'Menschliche Zellen (Eukaryoten)'],
    [
      ['Die Translation beginnt, noch während die Transkription läuft', 0],
      ['Die prä-mRNA erhält eine Kappe und wird gespleißt', 1],
      ['Ein Chromosom hat nur einen Replikationsursprung', 0],
      ['Jedes Chromosom hat viele Replikationsursprünge', 1],
      ['Eine mRNA trägt oft mehrere Gene hintereinander', 0],
      ['Transkription im Zellkern, Translation im Cytoplasma', 1],
    ],
    'Ein Zellkern trennt bei Eukaryoten Transkription und Translation räumlich. Bakterien besitzen keinen Zellkern, ihre Chromosomen sind meist klein.',
    'Die Unterschiede in der Genexpression erlauben Bakterien schnelle Reaktionen. Eukaryoten gewinnen durch die Reifung der RNA zusätzliche Kontrollmöglichkeiten.',
  ),
  dn.sort(
    'translation-ablauf',
    'Ordne die Schritte der Translation bei Eukaryoten.',
    [
      'Die kleine Ribosomenuntereinheit bindet an die mRNA',
      'Die Initiator-tRNA paart mit dem Startcodon AUG',
      'Die große Untereinheit lagert sich an, das Ribosom ist vollständig',
      'Aminosäuren werden nacheinander durch Peptidbindungen verknüpft',
      'Am Stoppcodon bindet ein Freisetzungsfaktor, die Kette wird gelöst',
    ],
    'Das Ribosom entsteht erst am Startcodon aus seinen Untereinheiten. Am Ende zerfällt es wieder in diese.',
    'Die Translation lässt sich in Initiation, Elongation und Termination gliedern. Jedes Codon wird vom Ribosom nacheinander gelesen.',
  ),
  dn.match(
    'enzyme-expression',
    'Welche Aufgabe gehört zu welchem Enzym oder Komplex? Ordne zu. Eine Aufgabe passt zu keinem.',
    ['RNA-Polymerase', 'DNA-Polymerase', 'Aminoacyl-tRNA-Synthetase', 'Spleißosom'],
    [
      'Bildet einen RNA-Strang an einem DNA-Matrizenstrang',
      'Verlängert einen Primer mit Desoxyribonucleotiden von 5′ nach 3′',
      'Verknüpft eine tRNA mit der zu ihr passenden Aminosäure',
      'Schneidet Introns aus der prä-mRNA heraus und verbindet die Exons',
    ],
    'Schneidet doppelsträngige DNA an palindromischen Erkennungssequenzen',
    'Jedes dieser Enzyme setzt eine Information um und sorgt für Genauigkeit. Fehler an diesen Stellen führen zu veränderten Genprodukten.',
    'Die Genauigkeit der Proteinbiosynthese hängt auch von der richtigen Beladung der tRNAs ab. Das zuständige Enzym prüft, ob die Aminosäure passt.',
  ),
  dn.mc(
    'wobble',
    'Der Mensch besitzt deutlich weniger verschiedene tRNAs als es Codons für Aminosäuren gibt. Wie ist das möglich?',
    'Die Paarung an der dritten Codonbase ist weniger streng, sodass eine tRNA mehrere Codons erkennen kann.',
    [
      'Jede tRNA bindet nur an die ersten beiden Codonbasen, die dritte Base wird vom Ribosom nie gelesen.',
      'Ribosomen ergänzen fehlende tRNAs durch eigene rRNA-Moleküle, die währenddessen als Adapter wirken.',
      'Manche Codons werden ganz ohne tRNA direkt von Enzymen in die passende Aminosäure übersetzt.',
    ],
    'Die Zuordnung zwischen Codon und Anticodon folgt nicht an jeder der drei Positionen denselben strengen Regeln. Die dritte Position erlaubt Ausnahmen.',
    'Die Lockerung der Paarung ist als Wobble-Hypothese bekannt. Sie erklärt auch, warum viele Austausche in der dritten Codonbase stumm sind.',
  ),
  dn.mc(
    'meselson-stahl',
    'Bakterien wachsen über viele Generationen in 15N-Medium und haben schwere DNA. Dann werden sie in 14N-Medium überführt. Welche DNA-Dichten findet man nach der zweiten Teilung, wenn die Replikation semikonservativ verläuft?',
    'Je zur Hälfte leichte DNA und DNA mittlerer Dichte (ein alter und ein neuer Strang).',
    [
      'Nur DNA mittlerer Dichte, weil sich alte und neue Stücke gleichmäßig mischen.',
      'Je zur Hälfte schwere DNA und leichte DNA, weil die Ausgangs-DNA erhalten bleibt.',
      'Zu drei Vierteln schwere DNA und zu einem Viertel leichte DNA nach zwei Teilungen.',
    ],
    'Bei der semikonservativen Replikation behält jede Tochter-DNA einen Strang der Ausgangs-DNA. Die neuen Stränge bestehen aus dem leichten Stickstoff-Isotop.',
    'Matthew Meselson und Franklin Stahl trennten DNA verschiedener Dichte in einer Cäsiumchlorid-Lösung durch Zentrifugation. Damit widerlegten sie andere Modelle der Replikation.',
  ),
  dn.multi(
    'gen-begriff',
    'Welche Aussagen zum Gen bei Eukaryoten treffen zu? Wähle alle zutreffenden aus.',
    [
      'Viele Gene enthalten Introns, die vor der Translation entfernt werden.',
      'Durch alternatives Spleißen kann ein Gen mehrere Proteine liefern.',
      'Manche Gene tragen die Information für RNA-Moleküle, die nicht in Protein übersetzt werden.',
    ],
    [
      'Der größte Teil der menschlichen DNA codiert für Proteine.',
      'Jedes Gen enthält genau die Information für ein einziges Protein ohne Ausnahme.',
      'Gene liegen ausschließlich im Zellkern, nie in anderen Zellbestandteilen.',
    ],
    'Die Beziehung zwischen Gen und Genprodukt ist vielfältiger als es das einfache Schema „ein Gen, ein Protein“ vermuten lässt. Auch der Anteil codierender Bereiche am Genom ist gering.',
    'Mitochondrien besitzen eigene DNA mit wenigen Genen. Zu den Produkten zählen auch tRNA und rRNA, die bei der Translation mitwirken.',
  ),
  dn.cloze(
    'codon-anticodon',
    'Ergänze die Begriffe zur Translation.',
    'Das ___ der mRNA bindet an das komplementäre ___ der tRNA, die die zugehörige Aminosäure trägt.',
    [['Codon', 'Triplett'], ['Anticodon']],
    'Die Paarung geschieht zwischen jeweils drei Basen. Auf diese Weise wird die Reihenfolge der Basen in die Reihenfolge von Aminosäuren übersetzt.',
    'Die tRNA ist das Bindeglied zwischen Nucleinsäure- und Proteinsprache. Ihre Raumstruktur erinnert an ein Kleeblatt.',
  ),
  dn.text(
    'startcodon',
    'Wie lautet die Basenfolge des Startcodons in der mRNA?',
    ['AUG', 'aug'],
    'AUG',
    'Dieses Triplett legt zugleich die Aminosäure fest, mit der jede Proteinkette beginnt. Die Aminosäure wird später oft abgespalten.',
    'Das Ribosom sucht das Startsignal und legt daran das Leseraster fest. Ein Fehler bei der Wahl des Startpunkts verschiebt alle folgenden Codons.',
  ),
  dn.cause(
    'mutation-ort',
    'Welche Folge hat die Mutation an dieser Stelle des Gens? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Verlust von drei Basen in der Mitte eines Exons', 'Eine Aminosäure fehlt, der Rest der Kette bleibt unverändert'],
      ['Mutation der Spleißstelle am Anfang eines Introns', 'Das Intron wird nicht richtig entfernt, die mRNA ist verändert'],
      ['Austausch einer Base im Promotor an der Bindestelle der RNA-Polymerase', 'Die Ablesehäufigkeit des Gens ändert sich, die Aminosäuresequenz bleibt gleich'],
      ['Austausch der dritten Base eines Codons ohne Wechsel der Aminosäure', 'Das Protein bleibt unverändert'],
    ],
    ['Die DNA-Polymerase wird dauerhaft ausgeschaltet'],
    'Der Ort der Mutation im Gen bestimmt, was sich ändert: Steuerelement, Sequenz oder Reifung der RNA. Nicht jede Veränderung der DNA verändert das Protein.',
    'Mutationen in Regelbereichen und Spleißstellen können Krankheiten verursachen. Dabei kann der codierende Teil unverändert sein.',
    { left: 'Mutation', right: 'Folge' },
  ),
)

// ═══ Anwendungen und ethische Perspektiven (bi-lk12-lb1-anwendung) ═══════════

const an = bank('lk12-anw', 'Wikipedia: Gentechnik', 'https://de.wikipedia.org/wiki/Gentechnik')

const ANWENDUNG = gen(
  an.classify(
    'farben',
    'Zu welchem Anwendungsbereich der Gentechnik gehört das Beispiel? Ordne zu.',
    ['Rote Gentechnik (Medizin)', 'Grüne Gentechnik (Landwirtschaft)', 'Weiße Gentechnik (Industrie)'],
    [
      ['Herstellung von Humaninsulin in gentechnisch veränderten Bakterien', 0],
      ['Mais mit eingebautem Gen für ein Insektengift', 1],
      ['Waschmittelenzyme aus gentechnisch veränderten Mikroorganismen', 2],
      ['Therapeutische Antikörper aus Zellkulturen', 0],
      ['Raps, der gegen ein Unkrautvernichtungsmittel unempfindlich ist', 1],
      ['Fermentative Herstellung von Vitaminen in veränderten Mikroorganismen', 2],
    ],
    'Die Farben bezeichnen das Einsatzgebiet, nicht die verwendete Technik. Die Arbeitsmethoden ähneln sich über alle Bereiche hinweg.',
    'Gentechnisch veränderte Mikroorganismen werden in der Industrie in geschlossenen Anlagen eingesetzt. Bei Pflanzen findet die Nutzung dagegen oft auf Feldern statt.',
  ),
  an.mc(
    'gene-drive',
    'Was unterscheidet ein Gene Drive, das mit CRISPR/Cas9 aufgebaut ist, von normaler Vererbung?',
    'Bei Heterozygoten wird das Konstrukt in mehr als der Hälfte der Keimzellen weitergegeben, weil es das Gegenstück-Allel ersetzt.',
    [
      'Das Konstrukt wird ausschließlich über das Y-Chromosom weitergegeben und tritt daher nur bei Männchen auf.',
      'Das Konstrukt erhöht die Mutationsrate im gesamten Genom der Tiere, ohne selbst vererbt zu werden.',
      'Das Konstrukt muss in jeder Generation neu in die Tiere eingebracht werden und breitet sich nicht von allein aus.',
    ],
    'Nach den Mendelschen Regeln erhält ein Nachkomme von einem heterozygoten Elter ein bestimmtes Allel zur Hälfte der Fälle. Ein Gene Drive verschiebt dieses Verhältnis.',
    'Gene Drives werden zum Beispiel für Stechmücken diskutiert, die Malaria übertragen. Eine Freisetzung wäre kaum rückholbar und wird deshalb ethisch und ökologisch kontrovers bewertet.',
  ),
  an.calc(
    'kennzeichnung',
    'In der EU gilt für zufällige Spuren zugelassener gentechnisch veränderter Pflanzen eine Kennzeichnungsschwelle von 0,9 % (in dieser Aufgabe gegeben). Wie viele gentechnisch veränderte Körner dürfen in einer Charge von 20 000 Maiskörnern höchstens enthalten sein, damit keine Kennzeichnung nötig ist?',
    180,
    'Körner',
    '0,9 % von 20 000 = 180',
    'Der Anteil wird auf die Gesamtzahl der Körner einer Charge bezogen. Man bildet einen Prozentanteil dieser Zahl.',
    'Eine Kennzeichnungspflicht soll Verbrauchern die Wahl ermöglichen. Unvermeidbare Spuren dürfen unterhalb einer Schwelle ohne Kennzeichnung auftreten.',
  ),
  an.calc(
    'insulin-dosen',
    'Ein Fermenter mit 10 000 L Kultur liefert in dieser Aufgabe 0,5 g Insulin pro Liter. Eine Tagesdosis beträgt in dieser Aufgabe 5 mg. Für wie viele Tagesdosen reicht die Menge aus einem Ansatz?',
    1000000,
    'Dosen',
    '10 000 L · 0,5 g/L = 5000 g = 5 000 000 mg; 5 000 000 mg : 5 mg = 1 000 000',
    'Man berechnet zuerst die Gesamtmenge und rechnet dann Gramm in Milligramm um. Danach teilt man durch die Menge pro Dosis.',
    'Die Herstellung in Mikroorganismen ist skalierbar. Man verwendet großtechnische Fermenter, in denen die Bakterien unter kontrollierten Bedingungen wachsen.',
  ),
  an.match(
    'anwendungen-verfahren',
    'Welches Verfahren gehört zu welcher Anwendung? Ordne zu. Eine Beschreibung passt zu keiner Anwendung.',
    ['Pharming', 'Xenotransplantation', 'CAR-T-Zelltherapie', 'Gene Drive'],
    [
      'Gewinnung eines menschlichen Proteins aus der Milch transgener Nutztiere',
      'Übertragung von Organen gentechnisch veränderter Tiere auf den Menschen',
      'Eigene T-Zellen eines Patienten erhalten einen künstlichen Rezeptor gegen Tumorzellen',
      'Genetisches Element, das sich bevorzugt in einer Population ausbreitet',
    ],
    'Kreuzung zweier Sorten ohne gezielten Eingriff ins Erbgut',
    'Alle vier Beispiele greifen gezielt ins Erbgut ein oder nutzen gentechnisch veränderte Organismen. Sie unterscheiden sich in Zielorganismus und Zweck.',
    'Die Verfahren sind unterschiedlich weit entwickelt. Manche werden schon klinisch angewendet, andere befinden sich in der Forschung.',
  ),
  an.classify(
    'nutzen-risiko',
    'Beschreibt die Aussage einen möglichen Nutzen oder ein mögliches Risiko des Anbaus von gentechnisch verändertem Mais? Ordne zu.',
    ['Möglicher Nutzen', 'Mögliches Risiko'],
    [
      ['Geringerer Einsatz von Insektiziden', 0],
      ['Auskreuzung des Transgens in verwandte Wildpflanzen', 1],
      ['Weniger Ernteverlust durch Fraßschäden', 0],
      ['Entstehung von Schädlingen, die gegen das Insektengift unempfindlich sind', 1],
      ['Abhängigkeit der Landwirte von patentiertem Saatgut', 1],
      ['Geringere Belastung der Körner mit Pilzgiften, weil weniger Fraßstellen entstehen', 0],
    ],
    'Eine Bewertung berücksichtigt Chancen und Gefahren zugleich. Die Argumente lassen sich oft dem Anbau, der Umwelt oder der Gesellschaft zuordnen.',
    'Bei der Risikoabschätzung muss man zwischen belegten und vermuteten Folgen unterscheiden. Auch ein belegter Vorteil kann Nachteile an anderer Stelle haben.',
  ),
  an.sort(
    'car-t-ablauf',
    'Ordne die Schritte einer CAR-T-Zelltherapie.',
    [
      'Aus dem Blut des Patienten werden T-Zellen gewonnen',
      'In die T-Zellen wird mit einem Vektor das Gen für den künstlichen Rezeptor eingebracht',
      'Die veränderten T-Zellen werden im Labor vermehrt',
      'Der Patient erhält eine Chemotherapie, die die eigenen Lymphozyten verringert',
      'Die veränderten T-Zellen werden dem Patienten per Infusion zurückgegeben',
    ],
    'Die Zellen stammen vom Patienten selbst. Sie werden außerhalb des Körpers verändert und anschließend zurückgegeben.',
    'Der künstliche Rezeptor erkennt ein Oberflächenmolekül der Tumorzellen. Die Therapie wird vor allem bei bestimmten Leukämien und Lymphomen eingesetzt.',
  ),
  an.cause(
    'anbau-risiko',
    'Welche Folge kann der Anbau jeweils haben? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Dauerhafter Anbau von Bt-Pflanzen ohne Flächen mit nicht-transgenen Pflanzen', 'Selektion von Schädlingen mit Resistenz gegen das Bt-Toxin'],
      ['Wiederholter Einsatz desselben Totalherbizids auf resistenten Kulturen', 'Selektion herbizidresistenter Wildkräuter'],
      ['Verwendung eines Antibiotikaresistenzgens als Markergen', 'Diskussion über die Übertragung auf Bakterien durch horizontalen Gentransfer'],
      ['Freisetzung eines Gene Drive in einer Wildpopulation', 'Veränderung der gesamten Population, kaum rückholbar'],
    ],
    ['Sofortige Ausrottung aller Krankheitserreger'],
    'Die Folgen beruhen meist auf Selektion: Wer gegen die eingesetzte Maßnahme unempfindlich ist, vermehrt sich stärker. Das ist ein bekanntes Muster bei dauerhaftem Selektionsdruck.',
    'Risikoabschätzung heißt, solche Folgen vor dem Einsatz zu bedenken. Vorbeugende Maßnahmen können sie verzögern oder abschwächen.',
    { left: 'Maßnahme', right: 'mögliche Folge' },
  ),
  an.mc(
    'xenotransplantation',
    'Für Organspenden von Schweinen auf Menschen werden die Tiere gentechnisch verändert. Warum?',
    'Gene für Oberflächenmoleküle, die eine schnelle Abstoßung auslösen, werden ausgeschaltet.',
    [
      'Die Tiere sollen schneller wachsen, damit sie bereits nach wenigen Wochen als Spender dienen können.',
      'Die Organe sollen mithilfe fremder Gene dauerhaft die Blutgruppe 0 des Empfängers erhalten.',
      'Die Tiere sollen durch eingebaute Gene gegen sämtliche Krankheitserreger vollständig geschützt sein.',
    ],
    'Das Immunsystem des Menschen erkennt Gewebe eines anderen Tieres als fremd. Eine Veränderung der Spender soll diese Reaktion abschwächen.',
    'Schweine liefern Organe von ähnlicher Größe wie beim Menschen. Weil ein Mangel an Spenderorganen besteht, wird die Xenotransplantation erforscht.',
  ),
  an.multi(
    'mrna-impfstoff',
    'Welche Aussagen zu mRNA-Impfstoffen treffen zu? Wähle alle zutreffenden aus.',
    [
      'Die mRNA enthält die Bauanleitung für ein Antigen, das die Körperzellen selbst herstellen.',
      'Die mRNA gelangt nicht in den Zellkern und wird nicht in das Erbgut eingebaut.',
      'Die mRNA wird nach einiger Zeit von zelleigenen Enzymen abgebaut.',
    ],
    [
      'Die mRNA verändert dauerhaft die Basenfolge der DNA in den Körperzellen.',
      'Der Impfstoff enthält abgeschwächte, vermehrungsfähige Viren.',
      'Nach der Impfung wird die mRNA lebenslang weiter nachgebildet.',
    ],
    'Die Zellen übersetzen die mRNA an ihren Ribosomen in ein Protein. Das Immunsystem lernt dieses Protein als Merkmal des Erregers kennen.',
    'Die mRNA ist in Lipidpartikel verpackt, damit sie in Zellen gelangt. Wegen ihrer geringen Haltbarkeit wirkt sie nur kurze Zeit.',
  ),
  an.text(
    'pharming',
    'Wie nennt man die Herstellung von Arzneimitteln in transgenen Tieren oder Pflanzen (Kunstwort aus Pharmazie und Landwirtschaft)?',
    ['Pharming', 'Molecular Farming', 'Molecular pharming'],
    'Pharming',
    'Die Fremdgene werden mit Steuerelementen verknüpft, sodass das Protein nur in einem bestimmten Organ gebildet wird, zum Beispiel in der Milchdrüse. Anschließend wird das Produkt aus dem Erzeugnis aufgereinigt.',
    'Die Methode bietet sich für Proteine an, die in Bakterien nicht richtig gefaltet oder verändert werden. Sie ist aber aufwändig und muss streng überwacht werden.',
  ),
  an.mc(
    'refugium',
    'Für den Anbau von Bt-Mais werden Flächen mit nicht-transgenem Mais als Refugium vorgeschrieben. Welche Wirkung ist damit beabsichtigt?',
    'Dort überlebende, anfällige Insekten paaren sich mit resistenten Tieren und verlangsamen so die Ausbreitung der Resistenz.',
    [
      'Die Insekten sollen auf den nicht-transgenen Flächen gesammelt und anschließend gezielt vernichtet werden.',
      'Die Pollen der nicht-transgenen Pflanzen verhindern die Bildung des Bt-Toxins im Nachbarfeld.',
      'Das Refugium dient dazu, Bodenorganismen vor dem Toxin der Bt-Pflanzen zu schützen.',
    ],
    'Resistenzallele sind anfangs meist selten und liegen heterozygot vor. Wie schnell sie sich ausbreiten, hängt davon ab, wer sich mit wem paart.',
    'Die Strategie nutzt Grundlagen der Populationsgenetik. Sie setzt voraus, dass die Resistenz rezessiv vererbt wird.',
  ),
  an.match(
    'organismen-werkzeug',
    'Welche Rolle spielt der Organismus in der Gentechnik? Ordne zu. Eine Beschreibung passt zu keinem Organismus.',
    ['Escherichia coli', 'Agrobacterium tumefaciens', 'CHO-Zellen (Eierstockzellen des Hamsters)', 'Bacillus thuringiensis'],
    [
      'Wirtszelle für die Herstellung einfacher Proteine wie Humaninsulin',
      'Überträgt über ein Plasmid Fremdgene in Pflanzenzellen',
      'Zelllinie, in der größere therapeutische Proteine mit tierischen Zuckerketten entstehen',
      'Lieferant des Gens für ein Insektengift, das in Nutzpflanzen eingebaut wird',
    ],
    'Quelle einer hitzestabilen DNA-Polymerase für die PCR',
    'Die Wahl des Wirtsorganismus hängt vom Produkt und der Aufgabe ab. Manche Proteine brauchen Zellen, die sie nach der Translation verändern können.',
    'Natürliche Eigenschaften von Organismen werden als Werkzeuge genutzt. So stammen viele Hilfsmittel der Gentechnik aus Bakterien.',
  ),
  an.curve(
    'resistenzentwicklung',
    'Unter dem Selektionsdruck eines Insektengifts breiten sich Resistenzallele aus. Anfangs sind resistente Tiere selten, später dominieren sie, bis fast alle Tiere resistent sind.',
    {
      question: 'In einem Gebiet wird 12 Jahre lang ausschließlich Bt-Mais ohne Refugium angebaut. Zeichne den Verlauf des Anteils resistenter Schädlinge in der Population.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit t in Jahren' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Anteil resistenter Tiere (%)' },
      sample: pts([0, 1], [2, 3], [4, 10], [6, 40], [8, 80], [10, 95], [12, 99]),
      features: [
        { type: 'startsAt', y: 1, tol: 8 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 10, minChange: 70 },
        { type: 'approaches', y: 97, tol: 8, from: 10.5 },
      ],
      solution: 'Anfangs flacher Anstieg, dann steiler Anstieg, am Ende Sättigung nahe 100 %.',
      explanation: 'Zu Beginn sind Resistenzallele selten. Bei dauerhaftem Selektionsdruck haben resistente Tiere einen Vorteil und ihr Anteil wächst immer schneller, bis fast alle Tiere resistent sind.',
    },
  ),
  an.cloze(
    'xeno-begriffe',
    'Ergänze zur Xenotransplantation.',
    'Bei der Xenotransplantation stammt das Spenderorgan von einer anderen ___; gentechnische Veränderungen sollen die ___ durch das Immunsystem verringern.',
    [['Art', 'Spezies', 'Tierart'], ['Abstoßung', 'Abstoßungsreaktion']],
    'Das Immunsystem bekämpft Gewebe, das es als nicht körpereigen erkennt. Bei Transplantationen muss man diese Reaktion abschwächen.',
    'Zwischen den Spezies bestehen Unterschiede in Oberflächenmolekülen der Zellen. Zusätzlich muss das Risiko der Übertragung von Erregern bedacht werden.',
  ),
)

export const BIOLOGIE_LK12_NEU_ERG_A_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk12-lb1-genetik__neu': GENETIK,
  'bi-lk12-lb1-dna': DNA,
  'bi-lk12-lb1-anwendung': ANWENDUNG,
}
