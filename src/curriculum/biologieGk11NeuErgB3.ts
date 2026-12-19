/**
 * Biologie Jahrgangsstufe 11 Grundkurs (Gymnasium Sachsen), Lernbereich 3 „Ökologie und Nachhaltigkeit“ —
 * Ergänzung B3: Stoffkreisläufe, Faktoren und Nische, Schädlinge, Naturschutz (bisher leere Themen, neu gebaut).
 * Schlüsselkonvention und Werkzeugkasten: siehe `biologieGk11NeuErgB.ts` (`bank`).
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Keine Bilder.
 */
import type { Topic } from './types'
import { bank, gen, samples } from './biologieGk11NeuErgB'

// ═══ lb3 Stoffkreisläufe und Energiefluss ═══════════════════════════════════

const kr = bank('ergB3', 'kreis', 'Wikipedia: Stickstoffkreislauf', 'https://de.wikipedia.org/wiki/Stickstoffkreislauf')

const co2Jahre = (t: number): number => 415 + 2.5 * t + 3 * Math.cos(2 * Math.PI * (t - 0.4))
const ammonium = (t: number): number => 20 * Math.exp(-t / 8)
const nitrit = (t: number): number => 16 * (Math.exp(-t / 8) - Math.exp(-t / 2))

const KREISLAUF = gen(
  kr.food(
    'rollen-antarktis',
    'Im Südpolarmeer beginnt das Nahrungsnetz mit mikroskopisch kleinen Algen. Die Rollen ergeben sich aus der Stellung im Energiefluss.',
    {
      question: 'Ordne jedem Lebewesen des Südpolarmeeres seine Rolle im Nahrungsnetz zu.',
      nodes: [
        { id: 'phyto', label: 'Kieselalgen', level: 0, col: 0.6 },
        { id: 'krill', label: 'Krill', level: 1, col: 1.2 },
        { id: 'pinguin', label: 'Adeliepinguin', level: 2, col: 2.2 },
        { id: 'robbe', label: 'Seeleopard', level: 3, col: 3.2 },
        { id: 'bakt', label: 'Meeresbakterien', level: 0, col: 3.6 },
      ],
      roles: { phyto: 'producer', krill: 'consumer1', pinguin: 'consumer2', robbe: 'consumer3', bakt: 'decomposer' },
      solution:
        'Kieselalgen: Produzent; Krill: Konsument 1. Ordnung; Adeliepinguin: Konsument 2. Ordnung; Seeleopard: Konsument 3. Ordnung; Meeresbakterien: Destruent.',
      explanation: 'Die Algen erzeugen organische Stoffe, der Krill frisst sie, Pinguine fressen Krill und Seeleoparden erbeuten Pinguine. Bakterien zersetzen tote Organismen.',
    },
  ),
  kr.food(
    'netz-watt',
    'Im Wattenmeer ernähren sich viele Tiere von Algen im Schlick oder von Muscheln. Mehrere Ketten sind miteinander verbunden.',
    {
      question: 'Zeichne das Nahrungsnetz im Wattenmeer: Wer wird von wem gefressen?',
      nodes: [
        { id: 'alge', label: 'Kieselalgen', level: 0, col: 2 },
        { id: 'schnecke', label: 'Wattschnecke', level: 1, col: 0.6 },
        { id: 'muschel', label: 'Herzmuschel', level: 1, col: 3.4 },
        { id: 'krabbe', label: 'Strandkrabbe', level: 2, col: 0.6 },
        { id: 'austern', label: 'Austernfischer', level: 2, col: 3.4 },
        { id: 'moewe', label: 'Silbermöwe', level: 3, col: 0.6 },
      ],
      edges: [
        ['alge', 'schnecke'],
        ['alge', 'muschel'],
        ['schnecke', 'krabbe'],
        ['muschel', 'austern'],
        ['krabbe', 'moewe'],
      ],
      givenEdges: [['alge', 'muschel']],
      solution: 'Kieselalgen → Wattschnecke → Strandkrabbe → Silbermöwe; Kieselalgen → Herzmuschel → Austernfischer',
      explanation: 'Aus den Kieselalgen gehen zwei Ketten hervor. Die Schnecke wird von der Krabbe gefressen, die Muschel vom Austernfischer, und die Möwe erbeutet die Krabbe.',
    },
  ),
  kr.classify(
    'n-prozesse~a',
    'Welchen Teilprozess des Stickstoffkreislaufs betreiben die Organismen? Ordne zu.',
    ['Stickstofffixierung', 'Nitrifikation', 'Denitrifikation', 'Ammonifikation'],
    [
      ['Knöllchenbakterien an Lupinenwurzeln', 0],
      ['Nitrosomonas oxidiert Ammonium zu Nitrit', 1],
      ['Nitrobacter oxidiert Nitrit zu Nitrat', 1],
      ['Bakterien in staunassem Boden bilden aus Nitrat Luftstickstoff', 2],
      ['Destruenten spalten Ammonium aus abgestorbenem Eiweiß ab', 3],
    ],
    'Knöllchenbakterien binden den Stickstoff der Luft. Nitrifizierer oxidieren Ammonium über Nitrit zu Nitrat. Denitrifizierer geben ihn bei Sauerstoffmangel wieder als N₂ an die Luft ab, und Destruenten setzen Ammonium aus Eiweiß frei.',
    'Im Stickstoffkreislauf folgen mehrere mikrobielle Teilprozesse aufeinander. Jeder wird von einer eigenen Gruppe von Bakterien getragen.',
  ),
  kr.match(
    'n-prozesse~b',
    'Ordne jedem Teilprozess des Stickstoffkreislaufs sein Ergebnis zu. Ein Ergebnis passt zu keinem Prozess.',
    ['Stickstofffixierung', 'Nitrifikation', 'Denitrifikation', 'Ammonifikation'],
    [
      'N₂ wird zu Ammonium reduziert',
      'Ammonium wird über Nitrit zu Nitrat oxidiert',
      'Nitrat wird zu N₂ reduziert, meist ohne Sauerstoff',
      'Organisch gebundener Stickstoff wird zu Ammonium abgebaut',
    ],
    'CO₂ wird in organische Stoffe eingebaut',
    'Die Fixierung reduziert N₂ zu Ammonium, die Nitrifikation oxidiert dieses zu Nitrat, die Denitrifikation schließt den Kreis zurück zu N₂, und die Ammonifikation setzt Ammonium aus toter Substanz frei.',
    'Einige dieser Prozesse sind Oxidationen, andere Reduktionen. Welche Bedingungen sie brauchen, unterscheidet sich deutlich.',
  ),
  kr.sort(
    'nitrifikation-reihe',
    'Ordne die Stufen des Stickstoffs von abgestorbener organischer Substanz bis zur Aufnahme durch die Pflanze.',
    [
      'Stickstoff in Eiweißen abgestorbener Lebewesen',
      'Ammonium (NH₄⁺)',
      'Nitrit (NO₂⁻)',
      'Nitrat (NO₃⁻)',
      'Aufnahme von Nitrat durch die Wurzel',
    ],
    'Destruenten setzen aus dem Eiweiß Ammonium frei. Es wird von zwei Bakteriengruppen stufenweise über Nitrit zu Nitrat oxidiert, das Pflanzen aufnehmen können.',
    'Zwischen dem abgestorbenen Eiweiß und der Pflanze liegen mehrere bakterielle Umsetzungen. Pflanzen können Stickstoff überwiegend nur in einer bestimmten gelösten Form aufnehmen.',
  ),
  kr.cause(
    'n-folgen',
    'Welche Folge hat die Bedingung für den Stickstoffhaushalt? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Ein Boden wird dauerhaft staunass', 'Bei Sauerstoffmangel entweicht Stickstoff als N₂ aus dem Boden'],
      ['Ein Acker erhält mehr Nitratdünger, als die Pflanzen aufnehmen', 'Nitrat wird ausgewaschen und gelangt ins Grundwasser'],
      ['Auf einem Feld werden Lupinen angebaut und untergepflügt', 'Knöllchenbakterien haben Stickstoff gebunden und reichern den Boden an'],
    ],
    ['Der Stickstoff verschwindet dadurch vollständig aus dem Kreislauf'],
    'Bodenbedingungen und Bewirtschaftung entscheiden, ob Stickstoff verfügbar bleibt, verloren geht oder ins Wasser gelangt. Überschüsse belasten Gewässer und Trinkwasser.',
    'Gelöste Stoffe werden mit dem Sickerwasser verlagert. Das ist wichtig für den Schutz von Gewässern und Trinkwasser.',
  ),
  kr.classify(
    'c-quelle-senke',
    'Setzt der Vorgang CO₂ in die Atmosphäre frei (Quelle) oder entzieht er der Atmosphäre CO₂ (Senke)? Ordne zu.',
    ['CO₂-Quelle', 'CO₂-Senke'],
    [
      ['Verbrennung von Kohle', 0],
      ['Zellatmung von Tieren und Pilzen', 0],
      ['Brandrodung von Wald', 0],
      ['Fotosynthese in einem wachsenden Wald', 1],
      ['Bildung von Kalkschalen durch Meerestiere', 1],
      ['Wachstum eines Moores mit Torfbildung', 1],
    ],
    'Verbrennung, Atmung und Brandrodung setzen Kohlenstoff als CO₂ frei. Fotosynthese, Kalkbildung und Torfbildung legen Kohlenstoff langfristig fest.',
    'Im Kohlenstoffkreislauf stehen Speicher wie Atmosphäre, Biomasse, Boden, Ozeane und Gesteine über viele Prozesse in Verbindung. Der Mensch verschiebt durch fossile Brennstoffe Kohlenstoff in die Atmosphäre.',
  ),
  kr.calc(
    'zehn-prozent',
    'Die Produzenten einer Wiese speichern in dieser Aufgabe 20 000 kJ Energie. Von einer Stufe zur nächsten gelangen jeweils etwa 10 % weiter. Wie viel kJ erreichen die Konsumenten 3. Ordnung?',
    20,
    'kJ',
    '20 000 · 0,1 · 0,1 · 0,1 = 20',
    'Von den Produzenten gehen 2 000 kJ an die Konsumenten 1. Ordnung, 200 kJ an die 2. Ordnung und 20 kJ an die 3. Ordnung.',
    'Bei jedem Übergang geht der größte Teil der Energie durch Atmung als Wärme und über nicht gefressene oder unverdaute Anteile verloren. Deshalb gibt es nur wenige Trophiestufen.',
  ),
  kr.calc(
    'futter-fleisch',
    'In dieser Aufgabe werden aus 10 kg Futter durchschnittlich 1 kg Rindfleisch-Zuwachs gebildet. Wie viel kg Futter braucht ein Mastrind für einen Zuwachs von 450 kg?',
    4500,
    'kg',
    '450 · 10 = 4 500',
    'Für jedes Kilogramm Zuwachs sind 10 kg Futter nötig. Für 450 kg Zuwachs sind das 4 500 kg.',
    'Weil bei jeder Stufe der Nahrungskette Energie verloren geht, benötigt Fleischerzeugung mehr Fläche als pflanzliche Ernährung. Das ist ein Argument in der Diskussion um Ernährung und Landnutzung.',
  ),
  kr.calc(
    'c-co2',
    'Ein Hektar Wald bindet in dieser Aufgabe 6 t Kohlenstoff im Jahr. Wie viel t CO₂ entspricht das? (Molare Massen: C 12 g/mol, CO₂ 44 g/mol)',
    22,
    't CO₂',
    '6 t · 44 : 12 = 22 t',
    'Auf 12 g Kohlenstoff kommen 44 g CO₂. 6 t Kohlenstoff entsprechen daher 6 · 44 : 12 = 22 t CO₂.',
    'Kohlenstoffmengen werden häufig als Masse Kohlenstoff, Klimabilanzen dagegen als Masse CO₂ angegeben. Der Umrechnungsfaktor ergibt sich aus den molaren Massen.',
  ),
  kr.curve(
    'co2-jahresgang',
    'Auf der Nordhalbkugel nehmen Pflanzen im Sommer viel CO₂ auf. Seit Jahrzehnten wird der CO₂-Gehalt der Atmosphäre an Messstationen aufgezeichnet.',
    {
      question:
        'Zeichne den CO₂-Gehalt der Atmosphäre über drei Jahre. In dieser Aufgabe steigt der Jahresmittelwert um 2,5 ppm pro Jahr, und im Jahresgang schwankt der Wert um etwa ±3 ppm mit einem Maximum im Mai und einem Minimum im Oktober.',
      xAxis: { min: 0, max: 3, step: 0.5, label: 'Zeit in Jahren ab Januar' },
      yAxis: { min: 410, max: 430, step: 5, label: 'CO₂ in ppm' },
      target: { type: 'samples', points: samples(co2Jahre, 0, 3, 72) },
      tolerance: { abs: 2.2 },
      xTolerance: 0.04,
      features: [{ type: 'extremaCount', kind: 'max', count: 3 }],
      solution: 'Drei Wellen mit Maxima im Mai (bei etwa 0,4; 1,4 und 2,4 Jahren) auf einem insgesamt ansteigenden Trend.',
      explanation: 'Im Sommer binden die Pflanzen mehr CO₂, im Winter überwiegt die Freisetzung. Dem Jahresgang überlagert sich der Anstieg durch die Verbrennung fossiler Stoffe.',
    },
  ),
  kr.curve(
    'nitrit-verlauf',
    'Ammonium, das in ein Gewässer gelangt, wird von Bakterien oxidiert. Dabei entsteht zunächst Nitrit, das weiter zu Nitrat umgesetzt wird.',
    {
      question:
        'Die gestrichelte Linie zeigt die abnehmende Ammoniumkonzentration. Zeichne die Konzentration des Zwischenprodukts Nitrit über 20 Tage. In dieser Aufgabe steigt sie zunächst an und erreicht etwa am 4. Tag den Höchstwert von etwa 7,5.',
      xAxis: { min: 0, max: 20, step: 4, label: 'Zeit in Tagen' },
      yAxis: { min: 0, max: 20, step: 5, label: 'Konzentration (rel.)' },
      target: { type: 'samples', points: samples(nitrit, 0, 20, 40) },
      tolerance: { abs: 2.2 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 3.7, tol: 2 },
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'startsAt', y: 0, tol: 1.5 },
      ],
      background: { curves: [{ points: samples(ammonium, 0, 20, 40), label: 'Ammonium', dashed: true }] },
      solution: 'Beginn bei null, Anstieg auf etwa 7,5 am 4. Tag, danach langsame Abnahme gegen null.',
      explanation: 'Nitrit wird aus Ammonium gebildet und zugleich zu Nitrat weiter oxidiert. Deshalb steigt es zuerst an und sinkt, wenn das Ammonium aufgebraucht ist.',
    },
  ),
  kr.mc(
    'trophiestufen',
    'Warum gibt es in Nahrungsketten selten mehr als vier oder fünf Glieder?',
    'Bei jedem Schritt geht der größte Teil der Energie verloren, sodass für höhere Stufen zu wenig übrig bleibt.',
    [
      'Die Tiere höherer Stufen sind meist zu klein, um andere Tiere zu fressen und zu verdauen.',
      'Es gibt auf der Erde nicht genügend verschiedene Arten, um längere Ketten zu bilden.',
      'Die Nahrung wird bei jeder Stufe giftiger, sodass höhere Glieder sich nicht halten können.',
    ],
    'Energie wird in Wärme umgewandelt und nicht wiederverwendet. Daher nimmt die verfügbare Energie nach oben stark ab, und Spitzenräuber sind selten.',
    'Ökologische Pyramiden stellen Energie, Biomasse oder Individuenzahl je Stufe dar. Die Energiepyramide ist immer nach oben verjüngt.',
  ),
  kr.multi(
    'energieverluste',
    'Welche Vorgänge führen dazu, dass von einer Trophiestufe nur ein Teil der Energie an die nächste weitergegeben wird? Wähle alle zutreffenden aus.',
    ['Wärmeabgabe durch Zellatmung', 'Unverdauliche Anteile werden mit dem Kot ausgeschieden', 'Teile wie Knochen oder Wurzeln werden nicht gefressen'],
    ['Energie wird bei der Nahrungsaufnahme vernichtet', 'Pflanzen speichern keine Energie', 'Fressfeinde nehmen nur die Hälfte jeder Mahlzeit auf'],
    'Die Energie bleibt insgesamt erhalten, wird aber in Wärme umgewandelt oder bleibt in nicht genutzten Resten. Beides steht der nächsten Stufe nicht mehr zur Verfügung.',
    'Energie lässt sich nicht erzeugen oder vernichten. Sie wird nur umgewandelt, in der Biosphäre am Ende meist in Wärme.',
  ),
  kr.text(
    'rhizobien',
    'Wie heißen die Bakterien, die in Wurzelknöllchen von Schmetterlingsblütlern leben und Luftstickstoff binden? Gib einen Namen ein.',
    ['Knöllchenbakterien', 'Rhizobien', 'Rhizobium', 'Knöllchenbakterium'],
    'Knöllchenbakterien (Rhizobien)',
    'Die Bakterien heißen Knöllchenbakterien oder Rhizobien. Sie leben in Symbiose mit ihren Wirtspflanzen.',
    'Die Pflanze liefert dem Partner Kohlenhydrate und erhält dafür Stickstoffverbindungen. Deshalb werden Lupine und Klee zur Verbesserung des Bodens angebaut.',
  ),
  kr.sort(
    'c-weg',
    'Ordne den Weg eines Kohlenstoffatoms von der Atmosphäre durch eine Nahrungskette bis zur Rückkehr.',
    [
      'Kohlenstoffdioxid der Luft',
      'Aufbau von Glucose in einer Pflanze',
      'Aufnahme des Pflanzenmaterials durch einen Pflanzenfresser',
      'Abbau der Glucose in der Zellatmung des Tieres',
      'Kohlenstoffdioxid in der Ausatemluft',
    ],
    'Kohlenstoff wird durch Fotosynthese organisch gebunden und gelangt über die Nahrung zu den Konsumenten. Durch Atmung kehrt er als CO₂ in die Luft zurück.',
    'Der Kreislauf kann auf unterschiedlich langen Wegen ablaufen. Er dauert über die Atmung nur Tage, über Kohle und Erdöl dagegen Jahrmillionen.',
  ),
)

// ═══ lb3 Abio- und biotische Faktoren und Nische ════════════════════════════

const fa = bank('ergB3', 'fakt', 'Wikipedia: Ökologische Potenz', 'https://de.wikipedia.org/wiki/%C3%96kologische_Potenz')

const sonneNetto = (i: number): number => 16 * (1 - Math.exp(-i / 20)) - 2.5
const schattenNetto = (i: number): number => 6 * (1 - Math.exp(-i / 8)) - 1.2
const buche = (x: number): number => 100 * Math.exp(-(((x - 55) / 22) ** 2))
const aurelia = (t: number): number => 200 / (1 + 20 * Math.exp(-0.5 * t))
const caudatum = (t: number): number =>
  t < 6 ? 10 + (70 * (1 - Math.exp(-t / 1.8))) / (1 - Math.exp(-6 / 1.8)) : 80 * Math.exp(-(((t - 6) / 6) ** 2))

const FAKTOREN = gen(
  fa.classify(
    'wasserhaushalt',
    'Zu welchem Typ gehört die Pflanze nach ihrem Wasserhaushalt? Ordne zu.',
    ['Xerophyt', 'Mesophyt', 'Hygrophyt'],
    [
      ['Hauswurz auf Felsen', 0],
      ['Heidekraut auf Sandboden', 0],
      ['Rotbuche im Laubwald', 1],
      ['Wiesen-Schwingel', 1],
      ['Sumpfdotterblume am Bachufer', 2],
      ['Sumpf-Schwertlilie', 2],
    ],
    'Hauswurz und Heidekraut sind an Trockenheit angepasst. Buche und Wiesen-Schwingel wachsen bei mittlerer Feuchte. Sumpfdotterblume und Schwertlilie brauchen dauerhaft feuchte Böden.',
    'Pflanzen unterscheiden sich in ihren Ansprüchen an das Wasserangebot ihres Standorts. Der Bau von Blättern und Wurzeln spiegelt diese Ansprüche wider.',
  ),
  fa.match(
    'licht-begriffe',
    'Ordne die Begriffe zur Lichtnutzung ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Sonnenblatt', 'Schattenblatt', 'Lichtsättigung', 'Kompensationspunkt'],
    [
      'Dick, mit mehrschichtigem Palisadengewebe',
      'Dünn und großflächig, mit wenig Palisadengewebe',
      'Lichtstärke, ab der die Fotosyntheserate nicht weiter steigt',
      'Lichtstärke, bei der Fotosynthese und Atmung gleich groß sind',
    ],
    'Lichtstärke, bei der die Pflanze zu blühen beginnt',
    'Sonnenblätter sind kompakt gebaut und nutzen starkes Licht, Schattenblätter fangen auch wenig Licht ein. Sättigung und Kompensationspunkt beschreiben, wie sich die Rate mit der Lichtstärke ändert.',
    'Dieselbe Pflanze kann im Außenbereich der Krone Sonnenblätter und im Inneren Schattenblätter bilden. Die Bildung wird durch die Lichtverhältnisse beim Austrieb gesteuert.',
  ),
  fa.curve(
    'schattenblatt',
    'Sonnen- und Schattenblätter unterscheiden sich in ihrer Lichtnutzung. Die gestrichelte Linie zeigt die Netto-CO₂-Aufnahme eines Sonnenblattes.',
    {
      question:
        'Zeichne die Netto-CO₂-Aufnahme eines Schattenblattes in Abhängigkeit von der Lichtstärke. In dieser Aufgabe atmet es im Dunkeln schwächer als das Sonnenblatt (−1,2 Einheiten) und erreicht bei viel Licht nur einen Höchstwert von etwa 4,8.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Lichtstärke in klx' },
      yAxis: { min: -4, max: 14, step: 2, label: 'Netto-CO₂-Aufnahme (Einh.)' },
      target: { type: 'samples', points: samples(schattenNetto, 0, 60, 60) },
      tolerance: { abs: 1.2 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: -1.2, tol: 1.2 },
        { type: 'approaches', y: 4.8, tol: 1.2, from: 30 },
      ],
      background: { curves: [{ points: samples(sonneNetto, 0, 60, 60), label: 'Sonnenblatt', dashed: true }] },
      solution: 'Beginn bei −1,2, Nulldurchgang schon bei etwa 2 klx, danach Sättigung bei etwa 4,8 (deutlich unter dem Sonnenblatt).',
      explanation: 'Das Schattenblatt hat einen geringeren Atmungsverlust und kommt schon bei schwachem Licht auf positive Werte. Dafür sättigt es früh und erreicht bei starkem Licht weniger.',
    },
  ),
  fa.curve(
    'toleranz-buche',
    'Die Wirkung eines Umweltfaktors auf Wachstum und Vermehrung einer Art lässt sich in einer Toleranzkurve darstellen. Am Optimum ist die Leistung am größten.',
    {
      question:
        'Zeichne die Wuchsleistung von Rotbuchen in Abhängigkeit vom Wassergehalt des Bodens (in % der nutzbaren Feldkapazität). In dieser Aufgabe liegt das Optimum bei etwa 55 %, bei sehr trockenem und bei staunassem Boden wachsen die Bäume kaum.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Bodenwasser in % nutzb. FK' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Relative Wuchsleistung in %' },
      target: { type: 'samples', points: samples(buche, 0, 100, 50) },
      tolerance: { abs: 12 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 55, tol: 10 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Glockenförmige Kurve mit einem Maximum bei etwa 55 % und Werten nahe null an beiden Rändern.',
      explanation: 'Zu wenig und zu viel Wasser mindern die Leistung. Zwischen den Grenzen liegt der Toleranzbereich, in dessen Mitte das Optimum liegt.',
    },
  ),
  fa.curve(
    'konkurrenz-paramecium',
    'Zwei Arten von Pantoffeltierchen wachsen einzeln in Nährlösung gut. In einer Mischkultur nutzen beide dasselbe Futter. Die gestrichelte Linie zeigt die Art Paramecium aurelia.',
    {
      question:
        'Zeichne die Zellzahl der zweiten Art (Paramecium caudatum) in der Mischkultur über 20 Tage. In dieser Aufgabe steigt sie zunächst an und erreicht etwa am 6. Tag 80 Zellen. Danach unterliegt sie im Wettbewerb.',
      xAxis: { min: 0, max: 20, step: 4, label: 'Zeit in Tagen' },
      yAxis: { min: 0, max: 200, step: 50, label: 'Zellzahl je Probe' },
      target: { type: 'samples', points: samples(caudatum, 0, 20, 40) },
      tolerance: { abs: 20 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 6, tol: 2.5 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      background: { curves: [{ points: samples(aurelia, 0, 20, 40), label: 'P. aurelia', dashed: true }] },
      solution: 'Anstieg bis etwa 80 Zellen am 6. Tag, danach stetige Abnahme gegen null.',
      explanation: 'Die zweite Art wird verdrängt, weil die erste dieselbe Nahrung besser nutzt. Zwei Arten mit gleicher Nische können auf Dauer nicht nebeneinander bestehen (Konkurrenzausschlussprinzip).',
    },
  ),
  fa.mc(
    'nische-teilung',
    'Mehrere Laubsänger-Arten leben im selben Wald und ernähren sich von Insekten. Wie ist das Nebeneinander möglich?',
    'Jede Art sucht Nahrung in einem anderen Bereich der Bäume, die Nischen überlappen wenig.',
    [
      'Die Arten fressen abwechselnd dasselbe Futter, ohne sich zu begegnen.',
      'Die Arten konkurrieren nicht, weil sie nicht lebendig sind.',
      'Nur die stärkste Art bleibt dauerhaft übrig, die anderen sind Gäste.',
    ],
    'Unterschiede in Nahrungssuche, Höhe und Zeit verringern die Konkurrenz. Man spricht von Einnischung oder Nischendifferenzierung.',
    'Die ökologische Nische umfasst alle Ansprüche und Wirkungen einer Art. Je stärker sich zwei Nischen überlappen, desto größer ist die Konkurrenz.',
  ),
  fa.match(
    'toleranz-begriffe',
    'Ordne die Begriffe zur Toleranzkurve ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Optimum', 'Pessimum', 'Stenök', 'Euryök'],
    [
      'Bereich, in dem die Art am besten gedeiht',
      'Bereich, in dem die Art zwar überlebt, sich aber kaum vermehrt',
      'Nur geringe Schwankungen des Faktors werden vertragen',
      'Starke Schwankungen des Faktors werden vertragen',
    ],
    'Mittelwert aller gemessenen Werte des Faktors',
    'Zwischen den Toleranzgrenzen liegt der Bereich, in dem Leben möglich ist. Arten mit engem Bereich sind spezialisiert, solche mit weitem Bereich sind anpassungsfähig.',
    'Die Toleranzkurve ist glockenförmig, weil Leistung und Fortpflanzung in der Mitte am besten sind. Beide Enden sind durch Stress und Sterben gekennzeichnet.',
  ),
  fa.classify(
    'sten-eury',
    'Hat die Art gegenüber dem genannten Faktor einen engen (stenök) oder einen weiten (euryök) Toleranzbereich? Ordne zu.',
    ['Stenök (enger Bereich)', 'Euryök (weiter Bereich)'],
    [
      ['Bachforelle gegenüber dem Sauerstoffgehalt', 0],
      ['Riffkoralle gegenüber der Wassertemperatur', 0],
      ['Torfmoos gegenüber dem Nährstoffgehalt', 0],
      ['Rotfuchs gegenüber dem Lebensraumtyp', 1],
      ['Haussperling gegenüber dem Lebensraumtyp', 1],
      ['Löwenzahn gegenüber dem Standort', 1],
    ],
    'Forelle, Koralle und Torfmoos kommen nur unter engen Bedingungen zurecht und zeigen sie dadurch an. Fuchs, Sperling und Löwenzahn besiedeln viele verschiedene Standorte.',
    'Stenöke Arten sind oft Zeigerarten, weil ihr Vorkommen Bedingungen anzeigt. Euryöke Arten sind weit verbreitet, aber selten gute Indikatoren.',
  ),
  fa.cause(
    'standort-folgen',
    'Welche Wirkung hat die Veränderung auf die Lebensgemeinschaft? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Ein Boden trocknet dauerhaft aus', 'Xerophyten gewinnen gegenüber Mesophyten an Boden'],
      ['Im Mai schließt sich das Kronendach des Buchenwaldes', 'Frühblüher müssen vorher austreiben und blühen'],
      ['Eine konkurrenzstarke Art besetzt dieselbe Nische wie eine schwächere', 'Die schwächere Art wird verdrängt oder weicht aus'],
    ],
    ['Alle Arten erreichen nun ihr Optimum'],
    'Standortbedingungen entscheiden, welche Arten sich durchsetzen. Zeitliche Einnischung und Verdrängung folgen aus Licht, Wasser und Konkurrenz.',
    'Pflanzen am Waldboden müssen sich an den Jahresgang des Lichts anpassen. Viele speichern dafür Reservestoffe in unterirdischen Organen.',
  ),
  fa.calc(
    'waldlicht',
    'Im Freiland beträgt die Lichtstärke in dieser Aufgabe 50 klx. Am Boden eines dichten Buchenwaldes kommen 2 % davon an. Wie viel klx sind das?',
    1,
    'klx',
    '50 klx · 0,02 = 1 klx',
    '2 % von 50 klx sind 1 klx. Das liegt etwa im Bereich des Kompensationspunktes von Schattenblättern.',
    'Nur Pflanzen mit niedrigem Kompensationspunkt können dauerhaft im tiefen Schatten wachsen. Alle anderen werden dort von der Konkurrenz um Licht ausgeschlossen.',
  ),
  fa.calc(
    'rgt-regel',
    'Nach der RGT-Regel verdoppelt bis vervierfacht sich oft die Reaktionsgeschwindigkeit bei 10 °C mehr. In dieser Aufgabe gilt eine Verdopplung je 10 °C. Bei 10 °C beträgt die Rate 3 Einheiten. Wie hoch ist sie bei 30 °C?',
    12,
    'Einheiten',
    '3 · 2 · 2 = 12',
    'Von 10 °C auf 30 °C sind es zwei Schritte von je 10 °C. Die Rate verdoppelt sich zweimal: 3 · 4 = 12.',
    'Die Regel gilt nur innerhalb des Toleranzbereichs. Bei zu hohen Temperaturen werden die Enzyme geschädigt, und die Rate sinkt wieder.',
  ),
  fa.multi(
    'xerophyt-merkmale',
    'Welche Merkmale sind typisch für Xerophyten? Wähle alle zutreffenden aus.',
    ['Dicke Kutikula', 'In Gruben eingesenkte Spaltöffnungen', 'Gewebe zur Speicherung von Wasser', 'Dichte Behaarung der Blätter'],
    ['Große, dünne Blätter mit Spaltöffnungen an der Oberseite', 'Durchlüftungsgewebe in Stängel und Wurzel', 'Wasserausscheidung durch Hydathoden'],
    'Dicke Wachsschichten, eingesenkte Spaltöffnungen, Speichergewebe und Haare begrenzen die Wasserabgabe. Die anderen Merkmale gehören zu Pflanzen feuchter oder nasser Standorte.',
    'Pflanzen trockener Standorte müssen Wasser sparen und zugleich Kohlenstoffdioxid aufnehmen. Beides lässt sich nur durch besondere Bauweisen vereinbaren.',
  ),
  fa.sort(
    'wasserstufen',
    'Ordne die Pflanzen nach dem Wasserangebot ihres Standortes, vom trockensten zum nassesten.',
    ['Hauswurz auf einer Felskuppe', 'Rotbuche im Laubwald', 'Sumpfdotterblume am Bach', 'Seerose im Teich'],
    'Die Hauswurz wächst auf Fels, die Buche auf mäßig feuchtem Boden, die Sumpfdotterblume im Nassboden und die Seerose im Wasser.',
    'Pflanzen lassen sich entlang eines Gradienten der Bodenfeuchte anordnen. Dabei ändern sich Blattform, Wurzelsystem und Gewebe.',
  ),
  fa.text(
    'xerophyt',
    'Wie nennt man Pflanzen, die an trockene Standorte mit geringem Wasserangebot angepasst sind? Gib den Fachbegriff ein.',
    ['Xerophyten', 'Xerophyt', 'Trockenpflanzen'],
    'Xerophyten',
    'Das Wort stammt aus dem Griechischen: „xeros“ heißt trocken. Kakteen und viele Pflanzen der Steppe gehören dazu.',
    'Die Gruppe ist durch gemeinsame Anpassungen definiert und umfasst Arten unterschiedlicher Verwandtschaft. Manche sparen Wasser, andere speichern es.',
  ),
  fa.mc(
    'konkurrenz-nische',
    'Zwei Arten stimmen in allen Ansprüchen an Nahrung und Lebensraum überein und leben im selben Gebiet. Was ist langfristig zu erwarten?',
    'Eine Art verdrängt die andere (Konkurrenzausschluss), es sei denn, sie unterscheiden sich in der Nutzung.',
    [
      'Beide Arten bleiben trotz gleicher Ansprüche dauerhaft in gleicher Zahl nebeneinander bestehen.',
      'Beide Arten sterben durch die gegenseitige Konkurrenz in kurzer Zeit gemeinsam aus.',
      'Die Arten verschmelzen durch Kreuzung zu einer neuen gemeinsamen Art.',
    ],
    'Wenn keine Nische frei bleibt, setzt sich die konkurrenzstärkere Art durch. Die andere wird verdrängt oder weicht auf andere Ressourcen aus.',
    'Das Konkurrenzausschlussprinzip beruht auf Experimenten und Modellrechnungen. In der Natur führen kleine Unterschiede in der Nutzung meist zu Koexistenz.',
  ),
)

// ═══ lb3 Monokulturen, Schädlinge und Insektensterben ═══════════════════════

const sc = bank('ergB3', 'schaed', 'Wikipedia: Integrierter Pflanzenschutz', 'https://de.wikipedia.org/wiki/Integrierter_Pflanzenschutz')

const resistenz = (t: number): number => 100 / (1 + 49 * Math.exp(-0.8 * t))
const insekten = (t: number): number => 100 * 0.95 ** t

const SCHAEDLINGE = gen(
  sc.classify(
    'methoden',
    'Welcher Bekämpfungsart gehört die Maßnahme an? Ordne zu.',
    ['Chemische Bekämpfung', 'Biologische Bekämpfung', 'Vorbeugende Anbaumaßnahme'],
    [
      ['Spritzen eines Insektizids', 0],
      ['Einsatz eines Herbizids gegen Unkraut', 0],
      ['Marienkäferlarven gegen Blattläuse einsetzen', 1],
      ['Schlupfwespen gegen den Maiszünsler ausbringen', 1],
      ['Fruchtwechsel auf dem Acker', 2],
      ['Anbau resistenter Sorten', 2],
    ],
    'Insektizid und Herbizid sind chemische Mittel. Marienkäfer und Schlupfwespen sind natürliche Feinde der Schädlinge. Fruchtwechsel und resistente Sorten beugen dem Befall vor.',
    'Der integrierte Pflanzenschutz kombiniert mehrere Verfahren und nutzt chemische Mittel erst, wenn andere nicht ausreichen. Ziel ist, Schäden niedrig und Nebenwirkungen gering zu halten.',
  ),
  sc.sort(
    'ips-ablauf',
    'Ordne die Schritte des integrierten Pflanzenschutzes in sinnvoller Reihenfolge.',
    [
      'Vorbeugen durch Sortenwahl und Fruchtfolge',
      'Bestände regelmäßig beobachten und Schädlinge zählen',
      'Prüfen, ob die Schadschwelle überschritten ist',
      'Nützlinge fördern oder gezielt einsetzen',
      'Chemisches Mittel gezielt als letzte Möglichkeit anwenden',
    ],
    'Zuerst werden Befall und Schaden vermieden, dann wird beobachtet. Erst wenn die Schadschwelle überschritten ist und mildere Mittel nicht reichen, kommen chemische Verfahren infrage.',
    'Der integrierte Pflanzenschutz stützt sich auf Wissen über Biologie der Schädlinge. Die Entscheidung folgt dem Prinzip: so wenig chemische Mittel wie nötig.',
  ),
  sc.match(
    'begriffe',
    'Ordne die Begriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Monokultur', 'Schadschwelle', 'Nützling', 'Resistenz'],
    [
      'Anbau einer einzigen Kulturpflanze auf großer Fläche',
      'Befallsstärke, ab der sich eine Bekämpfung wirtschaftlich lohnt',
      'Tier, das Schädlinge frisst oder parasitiert',
      'Unempfindlichkeit eines Schädlings gegen ein Bekämpfungsmittel',
    ],
    'Pflanze, die ohne Zutun des Menschen auf einem Acker wächst',
    'Monokulturen sind einheitliche Bestände, die Schadschwelle gibt den Zeitpunkt der Bekämpfung an, Nützlinge fressen Schädlinge, und Resistenz bezeichnet die Unempfindlichkeit gegen ein Mittel.',
    'Der Pflanzenschutz verwendet feste Begriffe für Befall, Bekämpfung und Anpassung der Schädlinge. Sie werden in der Landwirtschaft täglich gebraucht.',
  ),
  sc.mc(
    'monokultur-anfaellig',
    'Warum sind große Monokulturen besonders anfällig für Schädlinge?',
    'Ein Schädling findet überall Nahrung, und natürliche Gegenspieler fehlen oft.',
    [
      'Die Pflanzen einer Monokultur sind schon vor dem Befall immer krank und geschwächt.',
      'Schädlinge können nur in Monokulturen leben und kommen sonst nirgends vor.',
      'Monokulturen enthalten zu viele verschiedene Arten, die sich gegenseitig anstecken.',
    ],
    'Einheitliche Bestände ermöglichen die rasche Ausbreitung von Schädlingen. Wenige Strukturen im Umfeld bieten Nützlingen zu wenig Lebensraum.',
    'Vielfalt wirkt wie eine Versicherung: Fällt eine Art aus, springen andere ein. Monokulturen fehlt diese Absicherung.',
  ),
  sc.cause(
    'bekaempfung-folgen',
    'Welche Folge hat die Maßnahme? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Dasselbe Insektizid wird jahrelang eingesetzt', 'Unempfindliche Individuen überleben und vermehren sich, die Resistenz nimmt zu'],
      ['Ein Breitbandinsektizid trifft auch die Gegenspieler der Schädlinge', 'Die Schädlinge vermehren sich danach oft stärker'],
      ['Am Feldrand werden Blühstreifen angelegt', 'Nützlinge und Bestäuber finden Nahrung und Unterschlupf'],
    ],
    ['Alle Schädlinge werden dauerhaft ausgerottet'],
    'Dauerhafter Einsatz desselben Mittels wirkt als Selektion. Breitwirkstoffe schädigen auch Nützlinge, während naturnahe Strukturen sie fördern.',
    'Schädlingsbekämpfung hat immer Wirkungen auf das ganze Ökosystem. Eine genaue Abwägung von Nutzen und Nebenwirkungen ist deshalb nötig.',
  ),
  sc.curve(
    'resistenz-verlauf',
    'Nicht alle Individuen einer Schädlingspopulation reagieren gleich auf ein Insektizid. Wenige tragen von Anfang an eine Unempfindlichkeit.',
    {
      question:
        'Zeichne den Anteil resistenter Schädlinge in der Population über 12 Behandlungen mit demselben Mittel. In dieser Aufgabe beginnt der Anteil bei 2 % und nähert sich nach vielen Behandlungen fast 100 %.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zahl der Behandlungen' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Resistente Tiere in %' },
      target: { type: 'samples', points: samples(resistenz, 0, 12, 48) },
      tolerance: { abs: 10 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: 2, tol: 8 },
        { type: 'approaches', y: 99, tol: 8, from: 10 },
      ],
      solution: 'S-förmige Kurve: Anfang flach bei 2 %, steiler Anstieg um die 5. Behandlung, Annäherung an 100 %.',
      explanation: 'Jede Behandlung tötet vor allem empfindliche Tiere. Die Nachkommen der Überlebenden sind häufiger resistent, der Anteil steigt immer schneller und flacht erst nahe 100 % ab.',
    },
  ),
  sc.curve(
    'insektenbiomasse',
    'In Langzeitstudien wurde die Biomasse von Fluginsekten in Schutzgebieten über Jahrzehnte gemessen und ging deutlich zurück. Als Ursachen werden Landnutzung, Pestizide und Verlust von Lebensräumen diskutiert.',
    {
      question:
        'Zeichne die relative Insektenbiomasse über 27 Jahre. In dieser Aufgabe beträgt sie zu Beginn 100 % und nimmt jedes Jahr um 5 % des jeweiligen Vorjahreswertes ab.',
      xAxis: { min: 0, max: 27, step: 3, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Relative Biomasse in %' },
      target: { type: 'samples', points: samples(insekten, 0, 27, 54) },
      tolerance: { abs: 9 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: 100, tol: 8 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 27, minChange: 50 },
      ],
      solution: 'Abnehmende Kurve von 100 % auf etwa 25 % nach 27 Jahren; zu Beginn steiler, später flacher.',
      explanation: 'Eine feste prozentuale Abnahme je Jahr ergibt eine exponentiell abfallende Kurve. Nach 27 Jahren bleibt etwa ein Viertel übrig.',
    },
  ),
  sc.calc(
    'schadschwelle',
    'Auf 20 Getreidetrieben werden 14 Blattläuse gezählt. Die Schadschwelle liegt in dieser Aufgabe bei 50 Blattläusen je 100 Triebe. Wie viele Blattläuse sind es je 100 Triebe?',
    70,
    'Blattläuse je 100 Triebe',
    '14 · 100 : 20 = 70',
    'Auf 100 Triebe hochgerechnet sind es 5 · 14 = 70 Blattläuse. Das ist mehr als die Schadschwelle von 50.',
    'Die Schadschwelle verhindert unnötigen Mitteleinsatz, weil kleine Bestände keinen wirtschaftlichen Schaden anrichten. Gezählt wird regelmäßig an Stichproben.',
  ),
  sc.calc(
    'biomasse-prozent',
    'In einem Schutzgebiet sinkt der Fang von Fluginsekten in dieser Aufgabe von 1 500 g auf 360 g je Fanggerät und Saison. Um wie viel Prozent ist die Biomasse zurückgegangen?',
    76,
    '%',
    '(1 500 − 360) : 1 500 = 0,76 = 76 %',
    'Der Rückgang beträgt 1 140 g. Das sind 76 % der ursprünglichen Menge.',
    'Prozentuale Veränderungen vergleichen Anfangs- und Endwert. Der Rückgang betrifft nicht nur die Arten, sondern auch die Zahl der Individuen.',
  ),
  sc.calc(
    'marienkaefer',
    'Eine Marienkäferlarve frisst in dieser Aufgabe etwa 25 Blattläuse am Tag. Die Larve lebt 15 Tage. Wie viele Blattläuse frisst sie in dieser Zeit?',
    375,
    'Blattläuse',
    '25 · 15 = 375',
    '25 Blattläuse an 15 Tagen ergeben 375 Blattläuse.',
    'Natürliche Gegenspieler können Schädlingsbestände spürbar verringern. Ihr Einsatz ist ein Kernstück der biologischen Bekämpfung.',
  ),
  sc.multi(
    'insektenschutz',
    'Welche Maßnahmen können das Insektensterben abmildern? Wähle alle zutreffenden aus.',
    ['Blühstreifen und Hecken anlegen', 'Weniger Pestizide einsetzen', 'Nächtliche Beleuchtung reduzieren', 'Naturnahe Flächen miteinander vernetzen'],
    ['Randstreifen häufiger mähen und Totholz entfernen', 'Totalherbizide auf Feldrainen ausbringen', 'Wiesen mehrmals im Jahr mulchen'],
    'Mehr Strukturvielfalt, weniger Gifte und weniger Störungen geben Insekten Nahrung und Lebensraum. Häufiges Mähen und Totalherbizide entziehen ihnen beides.',
    'Insekten sind Bestäuber und Nahrung für viele andere Tiere. Ihr Rückgang wirkt sich daher auf ganze Nahrungsnetze aus.',
  ),
  sc.classify(
    'monokultur-bilanz',
    'Ist die Folge ein Vorteil für den Landwirt oder ein Nachteil für Natur und Betrieb? Ordne zu.',
    ['Vorteil für den Landwirt', 'Nachteil für Natur und Betrieb'],
    [
      ['Einheitliche Bearbeitung mit großen Maschinen', 0],
      ['Hoher Ertrag je Fläche in guten Jahren', 0],
      ['Geringer Arbeitsaufwand je Hektar', 0],
      ['Hohe Anfälligkeit für Massenvermehrung von Schädlingen', 1],
      ['Wenig Lebensraum für Bestäuber und Nützlinge', 1],
      ['Einseitiger Entzug von Nährstoffen aus dem Boden', 1],
    ],
    'Gleichförmige Felder lassen sich mit wenig Aufwand bewirtschaften. Zugleich fehlen Strukturen für Nützlinge, und der Boden wird einseitig beansprucht.',
    'Die Abwägung zwischen Ertrag und ökologischen Folgen ist ein Kernproblem der Landwirtschaft. Lösungen verbinden Wirtschaftlichkeit mit Vielfalt, etwa durch Fruchtfolgen.',
  ),
  sc.text(
    'nuetzling',
    'Wie nennt man ein Tier, das Schädlinge frisst oder parasitiert und dadurch dem Menschen nutzt? Gib den Fachbegriff ein.',
    ['Nützling', 'Nuetzling', 'Nützlinge'],
    'Nützling',
    'Zu dieser Gruppe zählen zum Beispiel Marienkäfer, Schwebfliegen, Florfliegen und Schlupfwespen. Auch Vögel und Fledermäuse fressen viele Insekten.',
    'Der Begriff beschreibt die Rolle aus Sicht des Menschen und ist kein ökologisches Maß. Im Ökosystem erfüllen auch Schädlinge Aufgaben als Nahrung für andere Tiere.',
  ),
  sc.mc(
    'bio-risiko',
    'Ein Schädling wird durch die gezielte Freisetzung einer fremden Art bekämpft. Welches Risiko besteht dabei?',
    'Die eingeführte Art kann sich selbst ausbreiten und heimische Arten verdrängen oder fressen.',
    [
      'Die eingeführte Art ist immer unfruchtbar und stirbt sofort.',
      'Der Schädling wird durch die Freisetzung nur noch resistenter.',
      'Biologische Bekämpfung funktioniert grundsätzlich nur mit chemischen Mitteln.',
    ],
    'Gebietsfremde Nützlinge können zu neuen Schädlingen werden. Deshalb prüft man vor Freisetzungen sorgfältig, ob ein Risiko für heimische Arten besteht.',
    'Biologische Bekämpfung gilt als umweltschonender als chemische. Sie ist aber nicht frei von Risiken und braucht Wissen über das Ökosystem.',
  ),
  sc.food(
    'netz-feld',
    'Auch im Feld bestehen Nahrungsbeziehungen. Nützlinge greifen in das Netz ein und halten Schädlinge in Grenzen.',
    {
      question: 'Zeichne das Nahrungsnetz eines Getreidefeldes: Wer wird von wem gefressen?',
      nodes: [
        { id: 'weizen', label: 'Winterweizen', level: 0, col: 2 },
        { id: 'laus', label: 'Blattlaus', level: 1, col: 2 },
        { id: 'kaefer', label: 'Marienkäfer', level: 2, col: 0.8 },
        { id: 'fliege', label: 'Schwebfliege', level: 2, col: 3.2 },
        { id: 'lerche', label: 'Feldlerche', level: 3, col: 2 },
      ],
      edges: [
        ['weizen', 'laus'],
        ['laus', 'kaefer'],
        ['laus', 'fliege'],
        ['kaefer', 'lerche'],
        ['fliege', 'lerche'],
      ],
      givenEdges: [['weizen', 'laus']],
      solution: 'Winterweizen → Blattlaus → Marienkäfer → Feldlerche; Blattlaus → Schwebfliege → Feldlerche',
      explanation: 'Die Blattlaus ernährt sich vom Weizen und wird von Marienkäfer und Schwebfliege (deren Larven) gefressen. Beide dienen der Feldlerche als Nahrung.',
    },
  ),
)

// ═══ lb3 Naturschutz, Klima und Management ══════════════════════════════════

const na = bank('ergB3', 'natur', 'Wikipedia: Treibhauseffekt', 'https://de.wikipedia.org/wiki/Treibhauseffekt')

const nitratBach = (x: number): number =>
  5 + (x >= 4 ? 20 * Math.exp(-(x - 4) / 3) * (1 - Math.exp(-(x - 4) / 0.2)) : 0)
const renaturierung = (t: number): number => 12 + 22 * (1 - Math.exp(-t / 6))

const NATURSCHUTZ = gen(
  na.curve(
    'nitrat-bach',
    'Bei einer Exkursion wird der Nitratgehalt eines Baches an mehreren Stellen gemessen. Aus einer Drainage fließt Wasser von Ackerflächen zu.',
    {
      question:
        'Zeichne den Nitratgehalt des Baches entlang einer Fließstrecke von 10 km. In dieser Aufgabe beträgt er zunächst etwa 5 mg/L. Bei km 4 mündet eine Drainage von Ackerflächen und erhöht ihn stark, danach sinkt er allmählich wieder.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Fließstrecke in km' },
      yAxis: { min: 0, max: 30, step: 5, label: 'Nitrat in mg/L' },
      target: { type: 'samples', points: samples(nitratBach, 0, 10, 50) },
      tolerance: { abs: 4 },
      xTolerance: 0.04,
      features: [
        { type: 'startsAt', y: 5, tol: 3 },
        { type: 'maximum', x: 4.5, tol: 1.5 },
      ],
      solution: 'Waagerecht bei etwa 5 mg/L bis km 4, dann steiler Anstieg auf etwa 20 mg/L, danach langsame Abnahme in Richtung 8 bis 10 mg/L.',
      explanation: 'Das zufließende Wasser bringt Nitrat aus der Düngung mit. Weiter flussabwärts nehmen Pflanzen Nitrat auf und mischt sich das Wasser mit sauberem Zufluss, sodass der Gehalt sinkt.',
    },
  ),
  na.curve(
    'artenzahl-renat',
    'Ein begradigter Bach wird zurückgebaut: Das Bett wird verbreitert, Uferstrukturen und Kiesbänke entstehen. Die Zahl der Arten wirbelloser Tiere wird jährlich gezählt.',
    {
      question:
        'Zeichne die Zahl nachgewiesener Arten über 20 Jahre nach der Renaturierung. In dieser Aufgabe starten 12 Arten, und die Zahl steigt zunächst rasch und nähert sich dann etwa 34 Arten.',
      xAxis: { min: 0, max: 20, step: 5, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 40, step: 10, label: 'Zahl der Arten' },
      target: { type: 'samples', points: samples(renaturierung, 0, 20, 40) },
      tolerance: { abs: 4 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: 12, tol: 3 },
        { type: 'approaches', y: 33, tol: 4, from: 14 },
      ],
      solution: 'Anstieg von 12 Arten, zunächst steil, später abflachend, Annäherung an etwa 34 Arten.',
      explanation: 'Neue Strukturen bieten zusätzliche Nischen, die von weiteren Arten besiedelt werden. Mit der Zeit sind die erreichbaren Lebensräume besetzt, und die Zunahme verlangsamt sich.',
    },
  ),
  na.classify(
    'massnahmen',
    'Welchem Hauptziel dient die Maßnahme vor allem? Ordne zu.',
    ['Klimaschutz', 'Artenschutz', 'Gewässerschutz'],
    [
      ['Wiedervernässung entwässerter Moore', 0],
      ['Aufforstung mit standortgerechtem Mischwald', 0],
      ['Blühstreifen am Ackerrand', 1],
      ['Leitzäune für wandernde Amphibien', 1],
      ['Pufferstreifen entlang eines Baches', 2],
      ['Rückbau eines Wehrs und Anschluss der Aue', 2],
    ],
    'Intakte Moore und Wälder binden Kohlenstoff. Blühstreifen und Amphibienzäune helfen bedrohten Arten. Pufferstreifen und Wehrrückbau verbessern die Wasserqualität und Durchgängigkeit der Gewässer.',
    'Viele Maßnahmen dienen mehreren Zielen zugleich. Ein Moor etwa bindet Kohlenstoff, hält Wasser zurück und ist Lebensraum seltener Arten.',
  ),
  na.match(
    'treibhausgase',
    'Ordne jedem Treibhausgas seine Besonderheit zu. Eine Besonderheit passt zu keinem Gas.',
    ['Kohlenstoffdioxid', 'Methan', 'Distickstoffmonoxid (Lachgas)', 'Wasserdampf'],
    [
      'Entsteht vor allem bei der Verbrennung fossiler Brennstoffe',
      'Entsteht unter anderem im Pansen von Wiederkäuern und im Nassreisanbau',
      'Entsteht unter anderem durch Stickstoffdüngung der Böden',
      'Wichtigstes natürliches Treibhausgas, Gehalt hängt von der Temperatur ab',
    ],
    'Edelgas, das Wärmestrahlung stark absorbiert',
    'Kohlenstoffdioxid stammt vor allem aus der Verbrennung, Methan aus Verdauung und Reisanbau, Lachgas aus gedüngten Böden. Wasserdampf ist das häufigste natürliche Treibhausgas.',
    'Mehrere Gase tragen zum Treibhauseffekt bei, unterscheiden sich aber in Quellen und Wirkung. Methan und Lachgas sind je Molekül wirksamer als Kohlenstoffdioxid, kommen aber in geringerer Menge vor.',
  ),
  na.sort(
    'treibhauseffekt-ablauf',
    'Ordne die Schritte, die zum zusätzlichen Treibhauseffekt führen.',
    [
      'Sonnenstrahlung erreicht die Erdoberfläche und erwärmt sie.',
      'Die Erdoberfläche strahlt Wärmestrahlung ab.',
      'Treibhausgase in der Atmosphäre absorbieren einen Teil dieser Strahlung.',
      'Die Gase geben einen Teil der Wärme wieder Richtung Erde ab.',
      'Die mittlere Temperatur der unteren Atmosphäre steigt.',
    ],
    'Ohne Treibhausgase würde die Wärmestrahlung weitgehend ins Weltall entweichen. Mehr Gase halten mehr Wärme in der unteren Atmosphäre.',
    'Der natürliche Treibhauseffekt macht die Erde bewohnbar. Der zusätzliche Effekt entsteht durch den Anstieg von Gasen wie CO₂ und Methan durch menschliche Tätigkeiten.',
  ),
  na.cause(
    'klimafolgen',
    'Welche Folge hat die Veränderung für Lebewesen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Das Meereis der Arktis schmilzt früher im Jahr', 'Eisbären verlieren Jagdfläche auf dem Eis'],
      ['Der Frühling beginnt in Mitteleuropa früher', 'Das Futterangebot für Brutvögel und deren Brutzeit passen zeitlich nicht mehr zusammen'],
      ['Das Meer nimmt mehr CO₂ aus der Luft auf', 'Das Wasser wird saurer, Kalkschalen werden angegriffen'],
    ],
    ['Alle Arten wandern nach Süden aus'],
    'Veränderte Temperaturen verschieben Lebensräume und zeitliche Abläufe. Mehr gelöstes CO₂ senkt den pH-Wert des Meerwassers und gefährdet Organismen mit Kalkskelett.',
    'Klimaveränderungen wirken auf Arten unterschiedlich. Besonders gefährdet sind Arten mit engem Toleranzbereich oder wenig Ausweichmöglichkeiten.',
  ),
  na.classify(
    'zeigerpflanzen',
    'Worauf weist das Vorkommen der Zeigerpflanze hin? Ordne zu.',
    ['Stickstoffreicher Boden', 'Nährstoffarmer, saurer Boden', 'Dauerhaft feuchter Boden'],
    [
      ['Große Brennnessel', 0],
      ['Schwarzer Holunder', 0],
      ['Besenheide', 1],
      ['Heidelbeere', 1],
      ['Sumpfdotterblume', 2],
      ['Mädesüß', 2],
    ],
    'Brennnessel und Holunder wachsen auf Böden mit viel Stickstoff. Besenheide und Heidelbeere zeigen magere, saure Böden an. Sumpfdotterblume und Mädesüß wachsen bei hoher Bodenfeuchte.',
    'Zeigerpflanzen helfen, Standortbedingungen ohne Messgeräte einzuschätzen. Ihre Bindung an bestimmte Bedingungen ist in Zeigerwert-Tabellen erfasst.',
  ),
  na.calc(
    'ph-faktor',
    'Regenwasser hat in dieser Aufgabe den pH-Wert 5,0. Ein saurer Regen hat den pH-Wert 4,0. Um welchen Faktor ist die H⁺-Konzentration im sauren Regen höher?',
    10,
    'fach',
    '10^(5 − 4) = 10',
    'Ein Unterschied von einer pH-Einheit bedeutet einen Faktor 10 in der H⁺-Konzentration.',
    'Der pH-Wert ist eine logarithmische Größe. Eine Verschiebung um wenige Einheiten verändert die Konzentration daher um mehrere Zehnerpotenzen.',
  ),
  na.calc(
    'nitrat-grenzwert',
    'Der Grenzwert für Nitrat im Trinkwasser beträgt 50 mg/L. Eine Probe aus einem Brunnen enthält 38 mg/L. Wie viel mg/L liegt die Probe unter dem Grenzwert?',
    12,
    'mg/L',
    '50 − 38 = 12',
    'Die Differenz zwischen Grenzwert und Messwert beträgt 12 mg/L.',
    'Nitrat gelangt vor allem durch Düngung und Tierhaltung ins Grundwasser. Zu hohe Gehalte sind besonders für Säuglinge gesundheitlich bedenklich.',
  ),
  na.calc(
    'moor-co2',
    'Ein entwässertes Moor setzt in dieser Aufgabe 20 t CO₂ je Hektar und Jahr frei. Wie viel t CO₂ vermeidet die Wiedervernässung von 150 ha in einem Jahr?',
    3000,
    't CO₂',
    '150 · 20 = 3 000',
    '150 Hektar zu je 20 t ergeben 3 000 t CO₂ im Jahr.',
    'Entwässerte Moore zersetzen ihren Torf und geben den gespeicherten Kohlenstoff ab. Wiedervernässung stoppt diesen Prozess und kann die Torfbildung wieder in Gang setzen.',
  ),
  na.multi(
    'schutzmassnahmen',
    'Welche Maßnahmen dienen dem Schutz naturnaher Ökosysteme? Wähle alle zutreffenden aus.',
    ['Ausweisung von Schutzgebieten', 'Verbund von Lebensräumen durch Korridore', 'Extensive Beweidung von Magerrasen', 'Rückführung von Gewässern in einen naturnahen Zustand'],
    ['Zusätzliche Düngung artenreicher Wiesen', 'Entfernung aller Hecken aus der Feldflur', 'Entwässerung von Feuchtgebieten'],
    'Schutzgebiete, Verbundkorridore und angepasste Nutzung erhalten Lebensräume. Düngung, Heckenentfernung und Entwässerung zerstören sie.',
    'Naturschutz bedeutet oft, bestimmte traditionelle Nutzungsformen zu erhalten. Ohne sie verbuschen manche Flächen, und Arten verschwinden.',
  ),
  na.mc(
    'biotopverbund',
    'Warum sind Korridore zwischen Schutzgebieten (Biotopverbund) sinnvoll?',
    'Tiere und Pflanzen können zwischen den Gebieten wandern, sodass Populationen nicht isoliert bleiben.',
    [
      'Sie machen die Schutzgebiete für den Straßenverkehr und für Besucher besser zugänglich.',
      'Sie senken die Zahl der Arten in den Gebieten, damit die Konkurrenz kleiner wird.',
      'Sie ersetzen den Schutz der einzelnen Gebiete, die dann entfallen können.',
    ],
    'Kleine isolierte Populationen sind anfälliger für Zufallsereignisse und Verlust genetischer Vielfalt. Verbindungen erlauben Austausch und Wiederbesiedlung.',
    'Straßen, Siedlungen und Felder zerschneiden Landschaften. Brücken und Gehölzstreifen können diese Barrieren für Wildtiere durchlässiger machen.',
  ),
  na.mc(
    'eingriffsregelung',
    'Was verlangt die Eingriffsregelung des Naturschutzrechts, wenn für ein Bauvorhaben in Natur und Landschaft eingegriffen wird?',
    'Unvermeidbare Beeinträchtigungen müssen durch Maßnahmen ausgeglichen oder ersetzt werden.',
    [
      'Eingriffe sind in Natur und Landschaft ausnahmslos und ohne Einzelfallprüfung verboten.',
      'Eingriffe sind erlaubt, wenn sie wirtschaftlich nützlich sind, und zwar ohne Auflagen.',
      'Der Eingriff muss nur dokumentiert werden, ein Ausgleich ist nicht erforderlich.',
    ],
    'Vermeidbare Eingriffe sind zu unterlassen. Für den verbleibenden Eingriff werden Ausgleichs- oder Ersatzmaßnahmen festgelegt, etwa neue Biotope.',
    'Die Regelung gilt bundesweit und wird in den Ländern durch eigene Naturschutzgesetze ergänzt. Sachsen hat dafür ein eigenes Landesgesetz.',
  ),
  na.mc(
    'schutzgebiet-sachsen',
    'Welches der genannten Schutzgebiete liegt in Sachsen?',
    'Nationalpark Sächsische Schweiz',
    ['Nationalpark Bayerischer Wald', 'Nationalpark Eifel', 'Nationalpark Wattenmeer'],
    'Der Nationalpark Sächsische Schweiz liegt im Elbsandsteingebirge und grenzt an Tschechien. Die anderen Nationalparks befinden sich in anderen Bundesländern.',
    'Schutzgebiete gibt es in verschiedenen Kategorien, zum Beispiel Nationalpark, Naturschutzgebiet und Biosphärenreservat. Sie unterscheiden sich in Schutzziel und erlaubter Nutzung.',
  ),
  na.text(
    'renaturierung',
    'Wie nennt man die Rückführung eines stark veränderten Gewässers oder Feuchtgebiets in einen naturnahen Zustand? Gib den Fachbegriff ein.',
    ['Renaturierung', 'Renaturierung (Rückbau)', 'Renaturieren'],
    'Renaturierung',
    'Beispiele sind der Rückbau von Uferbefestigungen, das Zulassen von Windungen und die Wiedervernässung von Mooren.',
    'Solche Maßnahmen verbessern Lebensräume und Selbstreinigung. Ob sie erfolgreich sind, wird durch Beobachtung der Artenzahl und Wasserqualität kontrolliert.',
  ),
)

export const BIOLOGIE_GK11_NEU_ERG_B3_GENERATORS: Record<string, Topic['generate']> = {
  'bi-gk11-lb3-kreislauf': KREISLAUF,
  'bi-gk11-lb3-faktoren': FAKTOREN,
  'bi-gk11-lb3-schaedlinge': SCHAEDLINGE,
  'bi-gk11-lb3-naturschutz': NATURSCHUTZ,
}
