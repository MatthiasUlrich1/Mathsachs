/**
 * Physik-Ergaenzungspool, Gruppe Mechanik, Teil 3: Schwerpunkt, Getriebe, Wechselwirkung,
 * Stoffe und Stoffeigenschaften. Alle Aufgaben handgeschrieben, dedupeKey
 * `ph:erg:mech:<slug>:<fakt>`. Stoffwerte (Dichte, Schmelz- und Siedetemperatur) sind
 * Lehrbuch-Naeherungen und stehen in den Aufgaben, wo sie gebraucht werden, als gegeben.
 */
import { makeKit, withScenarioGroups } from './physikErgMechKit'
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'

// ═══ 11. Schwerpunkt (rs) ═══════════════════════════════════════════════════════
const SP = makeKit('schwerpunkt')

const schwerpunkt: Topic['generate'] = mixedVariants(
  () =>
    SP.click({
      f: 'click-rechteck',
      q: 'Eine gleichmäßig dicke Rechteckplatte hat die Eckpunkte (1|1), (7|1), (7|5) und (1|5). Tippe ihren Schwerpunkt an.',
      points: [[4, 3]],
      xMax: 8,
      yMax: 6,
      markers: [
        { x: 1, y: 1 },
        { x: 7, y: 1 },
        { x: 7, y: 5 },
        { x: 1, y: 5 },
      ],
      sol: '(4|3)',
      e: 'Bei einer gleichmäßigen Rechteckplatte liegt der Schwerpunkt im Schnittpunkt der Diagonalen, in der Mitte: x = (1 + 7) : 2 = 4 und y = (1 + 5) : 2 = 3.',
      fw: 'Bei regelmäßigen, gleichmäßig dicken Körpern liegt der Schwerpunkt im geometrischen Mittelpunkt. Beim Rechteck ist das der Diagonalenschnittpunkt.',
    }),
  () =>
    SP.click({
      f: 'click-stab',
      q: 'Ein gleichmäßig dicker Stab liegt waagerecht und reicht von (1|2) bis (7|2). Tippe seinen Schwerpunkt an.',
      points: [[4, 2]],
      xMax: 8,
      yMax: 4,
      markers: [
        { x: 1, y: 2 },
        { x: 7, y: 2 },
      ],
      sol: '(4|2)',
      e: 'Der Schwerpunkt eines gleichmäßigen Stabs liegt in der Mitte seiner Länge: x = (1 + 7) : 2 = 4, y = 2.',
      fw: 'Unterstützt man einen gleichmäßigen Stab genau in seiner Mitte, bleibt er waagerecht im Gleichgewicht.',
    }),
  () =>
    SP.click({
      f: 'click-lote-schnitt',
      q: 'Eine unregelmäßige Pappscheibe wurde an zwei Punkten aufgehängt. Die beiden Lotlinien, die auf die Scheibe gezeichnet wurden, verlaufen entlang der senkrechten Geraden x = 4 und der waagerechten Geraden y = 2 (Scheibe im Koordinatensystem gezeichnet). Tippe den Schwerpunkt an.',
      points: [[4, 2]],
      xMax: 7,
      yMax: 5,
      markers: [
        { x: 4, y: 0 },
        { x: 4, y: 4 },
        { x: 0, y: 2 },
        { x: 6, y: 2 },
      ],
      sol: '(4|2)',
      e: 'Der Schwerpunkt liegt bei jeder Aufhängung senkrecht unter dem Aufhängepunkt, also auf der Lotlinie. Er liegt daher auf beiden Linien: im Schnittpunkt (4|2).',
      fw: 'Mit zwei Aufhängepunkten findet man den Schwerpunkt jeder flachen, unregelmäßigen Platte experimentell. Eine dritte Linie dient zur Kontrolle.',
    }),
  () =>
    SP.num({
      f: 'latte-gleichgewicht',
      q: 'Eine gleichmäßige Latte (2 m lang) liegt in der Mitte auf einer Kante. Links, 0,5 m von der Kante entfernt, hängt eine Masse von 3 kg. Wie weit rechts von der Kante muss eine Masse von 1 kg hängen, damit die Latte waagerecht im Gleichgewicht bleibt? Gib den Abstand in m an.',
      v: 1.5,
      dec: true,
      u: 'm',
      sol: '1,5 m',
      e: 'Gleichgewicht: Masse · Abstand links = Masse · Abstand rechts. 3 kg · 0,5 m = 1 kg · x, also x = 1,5 m.',
      fw: 'Die Latte liegt mit ihrem Schwerpunkt auf der Kante und trägt keinen eigenen Drehbeitrag. Im Gleichgewicht sind die Produkte aus Masse und Abstand links und rechts gleich.',
    }),
  () =>
    SP.num({
      f: 'rechteck-abstand',
      q: 'Eine gleichmäßig dicke Rechteckplatte ist 40 cm lang und 30 cm breit. Wie weit ist ihr Schwerpunkt von einer der 40 cm langen Kanten entfernt? Gib den Abstand in cm an.',
      v: 15,
      u: 'cm',
      e: 'Der Schwerpunkt liegt in der Mitte der Platte. Von einer langen Kante ist er die halbe Breite entfernt: 30 cm : 2 = 15 cm.',
      fw: 'Beim Rechteck liegt der Schwerpunkt in der Mitte der Länge und in der Mitte der Breite.',
    }),
  () =>
    SP.num({
      f: 'wippe-abstand',
      q: 'Auf einer gleichmäßigen Wippe sitzt links im Abstand 2 m vom Drehpunkt ein Kind mit 30 kg. Rechts sitzt ein Kind mit 20 kg. In welchem Abstand vom Drehpunkt muss es sitzen, damit die Wippe waagerecht im Gleichgewicht ist? Gib den Abstand in m an.',
      v: 3,
      u: 'm',
      e: '30 kg · 2 m = 20 kg · x, also x = 60 : 20 = 3 m. Das leichtere Kind sitzt weiter außen.',
      fw: 'Das Gleichgewicht an der Wippe ergibt sich aus gleich großen Drehwirkungen: Masse mal Abstand zum Drehpunkt.',
    }),
  (rng) =>
    SP.sort(rng, {
      f: 'sort-aufhaengen',
      q: 'So findest du den Schwerpunkt einer unregelmäßigen Pappscheibe. Bringe die Arbeitsschritte in die richtige Reihenfolge.',
      items: [
        'Die Scheibe an einem Punkt A aufhängen und ruhig hängen lassen.',
        'Mit einem Faden mit Gewicht (Lot) die senkrechte Linie von A aus auf die Scheibe zeichnen.',
        'Die Scheibe an einem anderen Punkt B aufhängen und wieder die Lotlinie zeichnen.',
        'Den Schnittpunkt der beiden Linien als Schwerpunkt markieren.',
      ],
      sol: 'aufhängen A, Lot zeichnen, aufhängen B, Schnittpunkt markieren',
      e: 'Zuerst liefert die Aufhängung bei A eine Linie, danach die Aufhängung bei B eine zweite. Erst wenn beide Linien vorhanden sind, ist ihr Schnittpunkt der Schwerpunkt.',
      fw: 'Ein hängender Körper kommt zur Ruhe, wenn sein Schwerpunkt senkrecht unter dem Aufhängepunkt liegt. Das nutzt man für die Linien.',
    }),
  (rng) =>
    SP.mc(rng, {
      f: 'mc-warum-zwei-lote',
      q: 'Warum liegt der Schwerpunkt einer aufgehängten Scheibe auf der Lotlinie durch den Aufhängepunkt?',
      ok: 'Die Scheibe hängt nur dann ruhig, wenn der Schwerpunkt senkrecht unter dem Aufhängepunkt liegt.',
      bad: ['Der Schwerpunkt liegt immer in der Nähe des Aufhängepunkts.', 'Der Faden verläuft immer durch die Mitte der Scheibe.', 'Die Scheibe ist am Aufhängepunkt am schwersten.'],
      e: 'Liegt der Schwerpunkt nicht senkrecht unter dem Aufhängepunkt, dreht ihn die Gewichtskraft nach unten, bis er dort liegt. In der Ruhelage ist er also genau unter dem Aufhängepunkt.',
      fw: 'Das Lot ist die senkrechte Linie durch den Aufhängepunkt. In der Ruhelage liegt der Schwerpunkt auf ihr.',
    }),
  () =>
    SP.ms({
      f: 'ms-kippbedingung',
      q: 'Welche Aussagen über Schwerpunkt und Kippen sind richtig?',
      ok: [
        'Ein Körper kippt, wenn das Lot durch den Schwerpunkt außerhalb der Standfläche liegt.',
        'Ein tiefer liegender Schwerpunkt macht einen Körper kippsicherer.',
      ],
      bad: [
        'Der Schwerpunkt liegt bei jedem Körper genau in seiner Mitte.',
        'Ein Körper kippt nur dann, wenn er schwerer als 10 kg ist.',
      ],
      e: 'Die Kippbedingung hängt von der Lage des Lots und der Standfläche ab, nicht von der Masse. Bei unregelmäßigen Körpern liegt der Schwerpunkt nicht in der Mitte.',
      fw: 'Rennwagen haben einen tiefen Schwerpunkt und eine breite Standfläche, damit sie in Kurven nicht kippen.',
    }),
  (rng) =>
    SP.pair(rng, {
      f: 'pair-schwerpunktlage',
      q: 'Ordne jedem Körper die Lage seines Schwerpunkts zu.',
      left: ['gleichmäßige Kreisscheibe', 'gleichmäßige Rechteckplatte', 'gleichmäßiger Stab', 'Hammer mit schwerem Eisenkopf am Holzstiel'],
      right: ['im Mittelpunkt des Kreises', 'im Schnittpunkt der Diagonalen', 'in der Mitte der Länge', 'nahe am schweren Kopf'],
      e: 'Bei gleichmäßigen, regelmäßigen Körpern liegt der Schwerpunkt im geometrischen Mittelpunkt. Beim Hammer verschiebt der schwere Kopf den Schwerpunkt in seine Richtung.',
      fw: 'Ist die Masse eines Körpers ungleichmäßig verteilt, liegt der Schwerpunkt näher am schwereren Teil.',
    }),
  (rng) =>
    SP.pair(rng, {
      f: 'cause-konstruktion',
      q: 'Ordne jeder Maßnahme die Wirkung auf die Standsicherheit zu.',
      left: ['Schwerer Ballast kommt tief in den Rumpf eines Bootes.', 'Ein Sportwagen wird besonders flach gebaut.', 'Schwere Bücher werden im obersten Regalfach gelagert.'],
      right: ['Der Schwerpunkt sinkt, das Boot kippt schwerer.', 'Der Schwerpunkt liegt tief, das Auto liegt sicher in der Kurve.', 'Der Schwerpunkt steigt, das Regal kippt leichter.'],
      cause: ['Maßnahme', 'Wirkung'],
      e: 'Ein tiefer Schwerpunkt erhöht die Standsicherheit, ein hoher verringert sie.',
      fw: 'Stabile Konstruktionen haben eine breite Basis und einen tiefen Schwerpunkt.',
    }),
  () =>
    SP.txt({
      f: 'txt-schwerpunkt',
      q: 'Wie nennt man den Punkt eines Körpers, in dem man sich seine gesamte Masse vereinigt denken kann und an dem man ihn im Gleichgewicht halten kann?',
      acc: ['Schwerpunkt', 'Massenmittelpunkt', 'Massemittelpunkt'],
      sol: 'Schwerpunkt',
      e: 'Der Punkt, in dem die gesamte Gewichtskraft angreift, heißt Schwerpunkt.',
      fw: 'Unterstützt man einen Körper genau im Schwerpunkt, bleibt er im Gleichgewicht.',
    }),
  () =>
    SP.cloze({
      f: 'cloze-schwerpunkt-lage',
      q: 'Ergänze den Satz über die Bestimmung des Schwerpunkts.',
      segs: ['Bei einem gleichmäßigen, regelmäßigen Körper liegt der Schwerpunkt im geometrischen ', '. Bei einem unregelmäßigen Körper findet man ihn durch Aufhängen an ', ' Punkten.'],
      acc: [['Mittelpunkt', 'Zentrum'], ['zwei', 'mehreren', 'verschiedenen', 'mindestens zwei']],
      sol: 'Mittelpunkt; zwei',
      e: 'Regelmäßige Körper haben ihren Schwerpunkt in der Mitte. Bei unregelmäßigen Körpern bestimmt man ihn aus dem Schnitt von Lotlinien, mindestens zwei.',
      fw: 'Ein dritter Aufhängepunkt dient zur Kontrolle: Alle Lotlinien müssen sich im selben Punkt treffen.',
    }),
  () =>
    SP.draw({
      f: 'draw-lotlinie',
      q: 'Eine Platte hängt im Punkt A = (2|6) an einem Nagel. Zeichne die Lotlinie durch A als senkrechte Strecke bis zum Boden bei (2|0). Auf dieser Linie liegt der Schwerpunkt.',
      xMax: 5,
      yMax: 6,
      segments: [[2, 6, 2, 0]],
      tools: ['select', 'point', 'segment', 'delete'],
      sol: 'senkrechte Strecke von (2|6) nach (2|0)',
      instr: 'Zeichne die Lotlinie:',
      e: 'Das Lot verläuft senkrecht nach unten durch den Aufhängepunkt. Im Koordinatensystem ist das die Strecke von (2|6) nach (2|0).',
      fw: 'Das Lot zeigt die Richtung der Schwerkraft an. Der Schwerpunkt hängt immer senkrecht unter dem Aufhängepunkt.',
    }),
  (rng) =>
    SP.mc(rng, {
      f: 'mc-stabiler-turm',
      q: 'Ein Turm aus Bauklötzen soll möglichst standsicher werden. Was ist am besten?',
      ok: 'Unten breite, schwere Klötze und oben schmale, leichte Klötze verwenden.',
      bad: ['Oben die schwersten Klötze verwenden.', 'Alle Klötze gleich hoch, aber schmal übereinander stapeln.', 'Den Turm auf nur einem kleinen Klotz beginnen lassen.'],
      e: 'Breite, schwere Klötze unten vergrößern die Standfläche und senken den Schwerpunkt. Dadurch muss der Turm weit geneigt werden, bis er kippt.',
      fw: 'Tiefer Schwerpunkt und große Standfläche sind die beiden Rezepte für Standsicherheit.',
    }),
)

// ═══ 12. Getriebe und Drehbewegung (rs) ═════════════════════════════════════════
const GT = makeKit('getriebe-drehbewegung')

const getriebeDrehbewegung: Topic['generate'] = mixedVariants(
  (rng) =>
    GT.pair(rng, {
      f: 'pair-getriebearten',
      q: 'Ordne jedem Getriebe die passende Wirkung zu.',
      left: ['Kurbeltrieb mit Pleuel', 'Zahnstange mit Ritzel', 'Schneckengetriebe', 'Exzenter'],
      right: ['Drehung wird zu Hin- und Herbewegung', 'Drehung wird zu geradliniger Bewegung', 'sehr große Untersetzung, Drehachse um 90° umgelenkt', 'Drehung wird zu Hubbewegung'],
      e: 'Kurbel und Pleuel erzeugen eine Hin- und Herbewegung. Zahnstange und Ritzel wandeln die Drehung in eine Geradführung um. Die Schnecke treibt ein Zahnrad mit sehr großer Untersetzung. Ein Exzenter hebt und senkt einen Stößel.',
      fw: 'Getriebe übertragen Bewegung und verändern ihre Art, Richtung oder Geschwindigkeit.',
    }),
  (rng) =>
    GT.pair(rng, {
      f: 'pair-maschine-getriebe',
      q: 'Ordne jeder Maschine das passende Getriebe zu.',
      left: ['Nähmaschine (Nadelbewegung)', 'Zahnstangenlenkung im Auto', 'Scheibenwischer', 'Fahrrad (Antrieb des Hinterrads)'],
      right: ['Kurbeltrieb', 'Zahnstange mit Ritzel', 'Kurbelgetriebe mit Gestänge', 'Kettentrieb'],
      e: 'Die Nähmaschine macht aus der Drehung des Antriebs eine Auf-und-ab-Bewegung der Nadel. Die Lenkung setzt die Drehung des Lenkrads in eine seitliche Verschiebung um. Der Scheibenwischer nutzt ein Gestänge, das Drehung in Hin- und Herschwenken umsetzt. Das Fahrrad überträgt die Kraft mit einer Kette.',
      fw: 'Die Wahl des Getriebes hängt davon ab, welche Bewegung die Maschine am Ende ausführen soll.',
    }),
  () =>
    GT.num({
      f: 'uebersetzung-20-40',
      q: 'Ein Zahnrad A mit 20 Zähnen treibt ein Zahnrad B mit 40 Zähnen an. Wie groß ist das Übersetzungsverhältnis i = z_B : z_A?',
      v: 2,
      e: 'i = z_B : z_A = 40 : 20 = 2.',
      fw: 'Das Übersetzungsverhältnis ist der Quotient der Zähnezahlen. Ist i größer als 1, dreht sich das getriebene Rad langsamer als das treibende.',
    }),
  () =>
    GT.num({
      f: 'drehzahl-b',
      q: 'Zahnrad A (20 Zähne) dreht sich mit 120 Umdrehungen pro Minute und treibt Zahnrad B (40 Zähne) an. Wie viele Umdrehungen pro Minute macht B?',
      v: 60,
      u: '1/min',
      e: 'B hat doppelt so viele Zähne, dreht sich also nur halb so schnell: 120 : 2 = 60 Umdrehungen pro Minute. Allgemein: n_A · z_A = n_B · z_B, also n_B = 120 · 20 : 40 = 60.',
      fw: 'Beim Zahnradgetriebe gilt: Zähnezahl mal Drehzahl ist an beiden Rädern gleich.',
    }),
  () =>
    GT.num({
      f: 'fahrrad-kette',
      q: 'Das Kettenblatt eines Fahrrads hat 48 Zähne, das Ritzel am Hinterrad 16 Zähne. Wie oft dreht sich das Hinterrad bei einer vollen Umdrehung der Pedale?',
      v: 3,
      u: 'mal',
      e: 'Bei einer Umdrehung des Kettenblatts laufen 48 Zähne durch. Das Ritzel hat 16 Zähne, dreht sich also 48 : 16 = 3-mal.',
      fw: 'Beim Kettenantrieb dreht sich das Rad mit weniger Zähnen schneller. Ein kleines Ritzel führt zu einer hohen Übersetzung ins Schnelle.',
    }),
  () =>
    GT.num({
      f: 'motor-untersetzung',
      q: 'Ein Motor dreht mit 1 500 Umdrehungen pro Minute. Er treibt ein Zahnrad mit 15 Zähnen an, das in ein Rad mit 75 Zähnen greift. Wie viele Umdrehungen pro Minute macht das große Rad?',
      v: 300,
      u: '1/min',
      e: 'Das große Rad hat fünfmal so viele Zähne, dreht sich also fünfmal langsamer: 1 500 : 5 = 300 Umdrehungen pro Minute.',
      fw: 'Eine Untersetzung vermindert die Drehzahl und vergrößert dafür die Kraftwirkung am Abtrieb.',
    }),
  () =>
    GT.num({
      f: 'zaehne-gesucht',
      q: 'Zahnrad A (24 Zähne) dreht sich mit 90 Umdrehungen pro Minute. Zahnrad B, das von A angetrieben wird, soll sich mit 30 Umdrehungen pro Minute drehen. Wie viele Zähne muss B haben?',
      v: 72,
      u: 'Zähne',
      e: 'Zähnezahl mal Drehzahl ist gleich: 24 · 90 = z_B · 30. Also z_B = 2 160 : 30 = 72 Zähne.',
      fw: 'Dreht sich das getriebene Rad dreimal langsamer, braucht es dreimal so viele Zähne.',
    }),
  (rng) =>
    GT.mc(rng, {
      f: 'mc-drehrichtung',
      q: 'Zwei Zahnräder greifen direkt ineinander. Wie drehen sie sich?',
      ok: 'in entgegengesetzten Richtungen',
      bad: ['beide in dieselbe Richtung', 'beide mit gleicher Drehzahl', 'nur das größere Rad dreht sich'],
      e: 'An der Berührstelle bewegen sich die Zahnflanken in dieselbe Richtung. Dadurch drehen sich die Räder in entgegengesetzten Richtungen, etwa das eine rechtsherum, das andere linksherum.',
      fw: 'Mit einem dritten Zwischenrad kann man die Drehrichtung wieder umkehren.',
    }),
  () =>
    GT.ms({
      f: 'ms-zahnrad-aussagen',
      q: 'Welche Aussagen über Zahnradgetriebe sind richtig?',
      ok: [
        'Das Rad mit weniger Zähnen dreht sich schneller.',
        'Das Übersetzungsverhältnis ergibt sich aus den Zähnezahlen der beiden Räder.',
      ],
      bad: [
        'Ein Zahnradgetriebe kann die zu verrichtende Arbeit verringern.',
        'Das Rad mit mehr Zähnen dreht sich immer schneller.',
      ],
      e: 'Greifen die Zähne ineinander, laufen gleich viele Zähne durch. Das Rad mit weniger Zähnen muss sich dafür öfter drehen. Arbeit lässt sich mit keinem Getriebe sparen, nur Kraft gegen Weg tauschen.',
      fw: 'Getriebe ändern Drehzahl und Drehmoment, aber nicht die Energie: Die Leistung bleibt (ohne Reibung) gleich.',
    }),
  (rng) =>
    GT.sort(rng, {
      f: 'sort-fahrrad-antrieb',
      q: 'Bringe die Teile des Fahrradantriebs in die Reihenfolge, in der die Kraft übertragen wird.',
      items: ['Pedal mit Kurbel', 'Kettenblatt vorn', 'Kette', 'Ritzel am Hinterrad', 'Hinterrad'],
      sol: 'Pedal, Kettenblatt, Kette, Ritzel, Hinterrad',
      e: 'Der Fuß treibt Pedal und Kurbel an. Diese drehen das Kettenblatt, das die Kette bewegt. Die Kette dreht das Ritzel, und das Ritzel nimmt das Hinterrad mit.',
      fw: 'Beim Fahrrad wird die Muskelkraft über die Kette vom vorderen Kettenblatt zum Ritzel am Hinterrad übertragen.',
    }),
  () =>
    GT.txt({
      f: 'txt-kurbeltrieb',
      q: 'Welches Getriebe wandelt die Drehung einer Kurbel in die Hin- und Herbewegung eines Kolbens um (zum Beispiel im Motor oder in der Nähmaschine)?',
      acc: ['Kurbeltrieb', 'Kurbelgetriebe', 'Kurbel', 'Pleuel', 'Kurbeltrieb mit Pleuel'],
      sol: 'Kurbeltrieb (Kurbel mit Pleuel)',
      e: 'Der Kurbeltrieb besteht aus Kurbel und Pleuelstange. Er macht aus einer Drehung eine Hin- und Herbewegung oder umgekehrt.',
      fw: 'Im Verbrennungsmotor wandelt der Kurbeltrieb die geradlinige Bewegung des Kolbens in eine Drehung der Kurbelwelle um.',
    }),
  (rng) =>
    GT.mc(rng, {
      f: 'mc-untersetzung-zweck',
      q: 'Ein Akkuschrauber hat ein Untersetzungsgetriebe hinter dem Motor. Wozu dient es?',
      ok: 'Es verkleinert die Drehzahl und vergrößert dafür das Drehmoment am Bit.',
      bad: ['Es erzeugt zusätzliche Energie für den Motor.', 'Es erhöht die Drehzahl und verkleinert das Drehmoment.', 'Es verändert nur die Farbe der Anzeige.'],
      e: 'Schnelllaufende, schwache Elektromotoren werden durch Untersetzung langsamer und kräftiger. Die Energie bleibt dabei (ohne Reibung) unverändert.',
      fw: 'Untersetzung: langsamer, dafür mehr Drehmoment. Übersetzung ins Schnelle: schneller, dafür weniger Drehmoment.',
    }),
  () =>
    GT.cloze({
      f: 'cloze-uebersetzung',
      q: 'Ergänze die Regel zum Zahnradgetriebe.',
      segs: ['Das Übersetzungsverhältnis ergibt sich aus den ', ' der beiden Räder. Das Rad mit weniger Zähnen dreht sich ', '.'],
      acc: [['Zähnezahlen', 'Zähnezahl', 'Zähnezahlen'], ['schneller']],
      sol: 'Zähnezahlen; schneller',
      e: 'Weil gleich viele Zähne durch die Berührstelle laufen, hat das Rad mit weniger Zähnen die größere Drehzahl.',
      fw: 'z₁ · n₁ = z₂ · n₂ gilt für alle direkt ineinandergreifenden Zahnräder.',
    }),
  (rng) =>
    GT.pair(rng, {
      f: 'cause-radgroesse-drehzahl',
      q: 'Ordne jeder Anordnung die Wirkung auf die Drehzahl zu.',
      left: ['Ein kleines Rad treibt ein großes Rad an.', 'Ein großes Rad treibt ein kleines Rad an.', 'Zwei gleich große Räder greifen ineinander.'],
      right: ['Die Drehzahl wird kleiner (Untersetzung).', 'Die Drehzahl wird größer.', 'Die Drehzahl bleibt gleich, die Drehrichtung kehrt sich um.'],
      cause: ['Anordnung', 'Wirkung'],
      e: 'Das getriebene Rad dreht sich langsamer, wenn es mehr Zähne hat, und schneller, wenn es weniger hat. Bei gleichen Zähnezahlen bleibt die Drehzahl gleich.',
      fw: 'Die Radgröße (Zähnezahl) bestimmt die Drehzahlverhältnisse im Getriebe.',
    }),
  () =>
    GT.slots({
      f: 'slots-uebersetzungsformel',
      q: 'Baue die Formel für das Übersetzungsverhältnis aus den Zähnezahlen. Einen Baustein brauchst du nicht.',
      items: ['i', '=', 'z₂', '/', 'z₁', '· z₁'],
      slots: [0, 1, 2, 3, 4],
      mode: 'strict',
      sol: 'i = z₂ / z₁',
      e: 'Das Übersetzungsverhältnis ist die Zähnezahl des getriebenen Rades geteilt durch die Zähnezahl des treibenden Rades.',
      fw: 'z₁ ist das treibende Rad, z₂ das getriebene Rad. Bei i > 1 dreht sich das getriebene Rad langsamer.',
    }),
  () =>
    GT.nl({
      f: 'nl-drehzahlen',
      q: 'Zahnrad A (20 Zähne) dreht sich mit 100 Umdrehungen pro Minute und treibt nacheinander drei verschiedene Räder an: Rad B mit 10 Zähnen, Rad C mit 40 Zähnen und Rad D mit 25 Zähnen. Setze die Drehzahlen von B, C und D auf die Skala (Umdrehungen pro Minute).',
      min: 0,
      max: 250,
      step: 50,
      snap: 10,
      items: [
        { id: 'b', label: 'B', value: 200 },
        { id: 'c', label: 'C', value: 50 },
        { id: 'd', label: 'D', value: 80 },
      ],
      sol: 'B: 200 pro min, C: 50 pro min, D: 80 pro min',
      e: 'n = 100 · 20 : z. B (10 Zähne): 2 000 : 10 = 200. C (40 Zähne): 2 000 : 40 = 50. D (25 Zähne): 2 000 : 25 = 80.',
      fw: 'Je weniger Zähne das getriebene Rad hat, desto größer ist seine Drehzahl.',
    }),
)

// ═══ 13. Wechselwirkungen von Körpern und ihre Folgen (gym, mitnutzbar rs) ══════
const WW = makeKit('wechselwirkung-folgen')

const wechselwirkungFolgen: Topic['generate'] = mixedVariants(
  (rng) =>
    WW.mc(rng, {
      f: 'mc-lkw-pkw',
      q: 'Ein schwerer Lkw stößt mit einem leichten Pkw zusammen. Welche Aussage über die Kräfte beim Stoß stimmt?',
      ok: 'Beide Fahrzeuge erfahren gleich große Kräfte, die entgegengesetzt gerichtet sind.',
      bad: ['Der Lkw übt die größere Kraft auf den Pkw aus als der Pkw auf den Lkw.', 'Der Pkw übt die größere Kraft aus, weil er sich stärker verformt.', 'Nur der Lkw übt eine Kraft aus, der Pkw nicht.'],
      e: 'Nach dem Wechselwirkungsprinzip sind die beiden Kräfte gleich groß. Der Pkw wird trotzdem stärker beschädigt und stärker abgebremst, weil seine Masse kleiner ist und er weniger stabil ist.',
      fw: 'Kraft und Gegenkraft sind immer gleich groß, auch wenn die Körper verschieden groß oder schwer sind.',
    }),
  () =>
    WW.ms({
      f: 'ms-wechselwirkungsprinzip',
      q: 'Welche Aussagen zum Wechselwirkungsprinzip sind richtig?',
      ok: [
        'Kraft und Gegenkraft greifen an verschiedenen Körpern an.',
        'Kraft und Gegenkraft sind gleich groß und entgegengesetzt gerichtet.',
      ],
      bad: [
        'Kraft und Gegenkraft greifen am selben Körper an und heben sich dort auf.',
        'Der größere Körper übt die größere Kraft aus.',
      ],
      e: 'Das Wechselwirkungsprinzip sagt: Übt Körper A eine Kraft auf B aus, übt B gleich große Kraft in Gegenrichtung auf A aus. Die beiden Kräfte wirken auf verschiedene Körper und heben sich daher nicht auf.',
      fw: 'Das Wechselwirkungsprinzip ist das 3. Newtonsche Gesetz (actio = reactio).',
    }),
  (rng) =>
    WW.pair(rng, {
      f: 'pair-kraft-gegenkraft',
      q: 'Ordne jeder Kraft ihre Gegenkraft zu.',
      left: ['Du drückst mit der Hand gegen eine Wand.', 'Die Erde zieht einen Apfel an.', 'Ein Schwimmer stößt das Wasser nach hinten.', 'Eine Rakete stößt Gase nach unten aus.'],
      right: ['Die Wand drückt mit gleich großer Kraft gegen deine Hand.', 'Der Apfel zieht die Erde mit gleich großer Kraft an.', 'Das Wasser schiebt den Schwimmer nach vorn.', 'Die Gase schieben die Rakete nach oben.'],
      e: 'Immer wirkt die Gegenkraft auf den anderen Körper: Wand, Erde, Wasser, Gase üben jeweils die gleich große entgegengesetzte Kraft aus.',
      fw: 'Beim Schwimmen und bei der Rakete beruht die Fortbewegung auf dem Rückstoß: Der Körper stößt Masse nach hinten und wird nach vorn geschoben.',
    }),
  (rng) =>
    WW.pair(rng, {
      f: 'cause-folgen-beispiele',
      q: 'Ordne jedem Vorgang die Folge der Wechselwirkung zu.',
      left: ['Ein Kind springt aus einem Boot ans Ufer.', 'Ein Fußball prallt gegen die Wand.', 'Ein Skater drückt sich von der Wand ab.'],
      right: ['Das Boot wird nach hinten gestoßen (Rückstoß).', 'Ball und Wand verformen sich kurz.', 'Der Skater bewegt sich von der Wand weg.'],
      cause: ['Vorgang', 'Folge'],
      e: 'Beim Absprung wirkt eine Kraft auf das Boot, deshalb treibt es zurück. Beim Aufprall verformen sich beide Körper. Beim Abdrücken wirkt die Wand mit einer Gegenkraft auf den Skater.',
      fw: 'Folgen von Wechselwirkungen: Verformung, Änderung des Bewegungszustands und Rückstoß.',
    }),
  () =>
    WW.num({
      f: 'kraft-gegenkraft-12000',
      q: 'Beim Zusammenstoß übt ein Pkw auf einen Lkw eine Kraft von 12 000 N aus. Wie groß ist die Kraft, die der Lkw gleichzeitig auf den Pkw ausübt? Gib sie in N an.',
      v: 12000,
      u: 'N',
      e: 'Nach dem Wechselwirkungsprinzip ist die Gegenkraft gleich groß: 12 000 N. Sie ist nur entgegengesetzt gerichtet.',
      fw: 'Kraft und Gegenkraft haben denselben Betrag, aber entgegengesetzte Richtungen und verschiedene Angriffskörper.',
    }),
  () =>
    WW.meter({
      f: 'meter-gegenkraft',
      q: 'Zwei Kraftmesser sind aneinander gehakt. Zieht man sie auseinander, zeigt der linke Kraftmesser die dargestellte Kraft. Welche Kraft zeigt der rechte Kraftmesser an?',
      max: 10,
      major: 2,
      minor: 0.5,
      v: 4.5,
      range: 'Messbereich 0 … 10 N',
      sol: '4,5 N',
      e: 'Beide Kraftmesser üben aufeinander gleich große Kräfte aus. Der rechte zeigt wie der linke 4,5 N.',
      fw: 'Kraft und Gegenkraft haben gleichen Betrag. Das kann man mit zwei Kraftmessern direkt prüfen.',
    }),
  () =>
    WW.draw({
      f: 'draw-kraftpfeile-laeufer',
      q: 'Zwei Eisläufer stehen nebeneinander: Läufer A bei (2|2), Läufer B bei (4|2). A stößt B mit einer Kraft von 2 Kästchen Länge nach rechts weg. Zeichne die Kraft auf B (von (4|2) nach rechts) und die Gegenkraft auf A (von (2|2) nach links) als zwei Strecken gleicher Länge.',
      xMax: 6,
      yMax: 4,
      segments: [
        [4, 2, 6, 2],
        [2, 2, 0, 2],
      ],
      tools: ['select', 'point', 'segment', 'delete'],
      sol: 'Strecken (4|2)–(6|2) und (2|2)–(0|2)',
      instr: 'Zeichne die beiden Kraftpfeile als Strecken:',
      e: 'Die Kraft auf B zeigt nach rechts, die Gegenkraft auf A nach links. Beide sind gleich lang, weil sie gleich groß sind. Die Läufer bewegen sich danach in entgegengesetzte Richtungen.',
      fw: 'Kraft und Gegenkraft haben gleichen Betrag und entgegengesetzte Richtung. Sie greifen an verschiedenen Körpern an.',
    }),
  (rng) =>
    WW.mc(rng, {
      f: 'mc-rakete-vakuum',
      q: 'Warum kann eine Rakete im luftleeren Weltraum beschleunigen?',
      ok: 'Die ausgestoßenen Gase üben eine Gegenkraft auf die Rakete aus.',
      bad: ['Die Gase stoßen sich von der umgebenden Luft ab.', 'Die Erde zieht die Rakete weiter an.', 'Die Rakete saugt im All Strahlung an.'],
      e: 'Die Rakete stößt Gas mit hoher Geschwindigkeit nach hinten aus. Die Gegenkraft des Gases schiebt sie nach vorn. Dafür braucht sie keine Luft.',
      fw: 'Rückstoßantriebe funktionieren auch im Vakuum, weil die Wechselwirkung nur zwischen Rakete und ausgestoßener Masse stattfindet.',
    }),
  () =>
    WW.txt({
      f: 'txt-wechselwirkungsprinzip',
      q: 'Unter welchem Namen kennt man das Gesetz „Kraft gleich Gegenkraft“ (Newtons 3. Gesetz) noch?',
      acc: ['Wechselwirkungsprinzip', 'Wechselwirkungsgesetz', 'actio gleich reactio', 'actio = reactio', 'Actio-Reactio', 'Reaktionsprinzip'],
      sol: 'Wechselwirkungsprinzip (actio = reactio)',
      e: 'Das 3. Newtonsche Gesetz heißt Wechselwirkungsprinzip oder „actio = reactio“.',
      fw: 'Es besagt: Übt Körper A auf B eine Kraft aus, übt B auf A eine gleich große Gegenkraft aus.',
    }),
  (rng) =>
    WW.sort(rng, {
      f: 'sort-gehen',
      q: 'Wie kommst du beim Gehen voran? Bringe die Vorgänge in die richtige Reihenfolge.',
      items: [
        'Dein Fuß drückt nach hinten gegen den Boden.',
        'Der Boden übt eine gleich große Kraft nach vorn auf deinen Fuß aus.',
        'Diese Kraft schiebt dich nach vorn.',
        'Du bewegst dich vorwärts.',
      ],
      sol: 'Fuß drückt nach hinten, Boden drückt nach vorn, Kraft schiebt, Bewegung',
      e: 'Die Kraft deines Fußes auf den Boden hat eine gleich große Gegenkraft des Bodens auf dich. Nur diese Gegenkraft wirkt auf deinen Körper und treibt ihn voran.',
      fw: 'Ohne die Gegenkraft des Bodens könntest du auf Glatteis nicht gehen: Dort ist die Gegenkraft zu klein.',
    }),
  () =>
    WW.cloze({
      f: 'cloze-kraeftepaar',
      q: 'Ergänze die Eigenschaften eines Kräftepaars.',
      segs: ['Kraft und Gegenkraft sind ', ' groß, entgegengesetzt gerichtet und greifen an ', ' Körpern an.'],
      acc: [['gleich'], ['verschiedenen', 'unterschiedlichen', 'zwei', 'zwei verschiedenen']],
      sol: 'gleich; verschiedenen',
      e: 'Das Kräftepaar hat gleichen Betrag, entgegengesetzte Richtung und wirkt auf zwei verschiedene Körper.',
      fw: 'Weil sie an verschiedenen Körpern angreifen, kann man sie nicht gegeneinander „aufheben“.',
    }),
  (rng) =>
    WW.pair(rng, {
      f: 'pair-folgen-arten',
      q: 'Ordne jeder Folge ein passendes Beispiel zu.',
      left: ['Verformung', 'Änderung des Bewegungszustands', 'Rückstoß'],
      right: ['Ein Tennisball wird vom Schläger zusammengedrückt.', 'Ein Fußball wird gekickt und fliegt los.', 'Ein Wasserschlauch schlägt zurück, wenn der Strahl herausschießt.'],
      e: 'Kräfte können Körper verformen oder ihren Bewegungszustand ändern. Der Rückstoß entsteht, wenn ein Körper Masse in eine Richtung ausstößt und selbst in die Gegenrichtung gedrückt wird.',
      fw: 'Wirkt eine Kraft auf einen Körper, verformt sie ihn, ändert ihre Geschwindigkeit oder beides.',
    }),
  (rng) =>
    WW.mc(rng, {
      f: 'mc-buch-auf-tisch',
      q: 'Ein Buch liegt auf dem Tisch. Die Erde zieht es mit der Gewichtskraft an. Was ist die Gegenkraft zu dieser Gewichtskraft im Sinne des Wechselwirkungsprinzips?',
      ok: 'Das Buch zieht die Erde mit gleich großer Kraft an.',
      bad: ['Der Tisch stützt das Buch mit gleich großer Kraft von unten.', 'Das Buch drückt mit gleich großer Kraft auf den Tisch.', 'Die Luft trägt das Buch mit gleich großer Kraft.'],
      e: 'Die Gegenkraft wirkt immer auf den anderen Wechselwirkungspartner: Die Erde zieht am Buch, deshalb zieht das Buch an der Erde. Die Stützkraft des Tisches hebt die Gewichtskraft im Gleichgewicht auf, ist aber ein anderes Kräftepaar.',
      fw: 'Eine Gegenkraft greift immer an dem Körper an, der die erste Kraft ausübt. Die Stützkraft gehört zum Paar Buch-Tisch.',
    }),
  (rng) =>
    WW.pair(rng, {
      f: 'pair-fehlvorstellungen',
      q: 'Ordne jeder falschen Vorstellung die richtige Aussage zu.',
      left: ['Der größere Körper übt die größere Kraft aus.', 'Kraft und Gegenkraft heben sich immer auf.', 'Ein ruhender Tisch übt keine Kraft auf ein Buch aus.'],
      right: ['Beide Körper üben gleich große Kräfte aufeinander aus.', 'Sie greifen an verschiedenen Körpern an und können sich nicht aufheben.', 'Der Tisch drückt mit einer Stützkraft gegen das Buch.'],
      e: 'Das Wechselwirkungsprinzip gilt für alle Körper gleich. Kräfte auf verschiedene Körper heben sich nicht auf, und ein ruhender Körper kann sehr wohl Kräfte ausüben.',
      fw: 'Häufige Fehlvorstellungen: „größer heißt stärkere Kraft“ oder „Ruhe bedeutet keine Kraft“.',
    }),
)

// ═══ 14. Reinstoffe, Stoffgemische und Stoffeigenschaften (gym) ═════════════════
const ST = makeKit('stoffe-stoffeigenschaften')

const stoffeStoffeigenschaften: Topic['generate'] = withScenarioGroups(
  {
    [ST.dk('masse-eisen')]: 'ph:erg:mech:szenario-st-dichte-rechnen',
    [ST.dk('volumen-kupfer')]: 'ph:erg:mech:szenario-st-dichte-rechnen',
    [ST.dk('dichte-quader')]: 'ph:erg:mech:szenario-st-dichte-rechnen',
    [ST.dk('mc-identifizieren')]: 'ph:erg:mech:szenario-st-dichte-rechnen',
  },
  mixedVariants(
    () =>
      ST.ms({
        f: 'ms-reinstoffe',
        q: 'Welche der folgenden Stoffe sind Reinstoffe?',
        ok: ['destilliertes Wasser', 'Kupfer aus einem reinen Kupferdraht'],
        bad: ['Meerwasser', 'Granit'],
        e: 'Ein Reinstoff besteht nur aus einer Stoffsorte. Destilliertes Wasser und reines Kupfer sind Reinstoffe. Meerwasser (Wasser mit Salzen) und Granit (mehrere Minerale) sind Gemische.',
        fw: 'Reinstoffe haben feste Kennwerte wie Schmelztemperatur und Siedetemperatur. Gemische haben je nach Zusammensetzung wechselnde Eigenschaften.',
      }),
    (rng) =>
      ST.pair(rng, {
        f: 'pair-trennverfahren',
        q: 'Ordne jedem Gemisch das geeignete Trennverfahren zu.',
        left: ['Sand und Wasser', 'Salzwasser (reines Wasser gewinnen)', 'Kies und Sand', 'Eisenfeilspäne und Sand'],
        right: ['Filtern', 'Destillieren', 'Sieben', 'Magnet'],
        e: 'Feststoff und Flüssigkeit trennt man durch Filtern. Beim Destillieren verdampft das Wasser und wird wieder verflüssigt. Teilchen verschiedener Größe trennt man durch Sieben, magnetisches Eisen mit einem Magneten.',
        fw: 'Trennverfahren nutzen unterschiedliche Stoffeigenschaften: Teilchengröße, Siedetemperatur, Magnetisierbarkeit.',
      }),
    () =>
      ST.num({
        f: 'dichte-quader',
        q: 'Ein Metallquader hat die Masse 54 g und das Volumen 20 cm³. Berechne die Dichte des Metalls in g/cm³.',
        v: 2.7,
        dec: true,
        u: 'g/cm³',
        sol: '2,7 g/cm³',
        e: 'Dichte = Masse : Volumen = 54 g : 20 cm³ = 2,7 g/cm³.',
        fw: 'Die Dichte ρ = m : V ist eine Stoffeigenschaft. Mit ihr kann man Stoffe unterscheiden und identifizieren.',
      }),
    () =>
      ST.num({
        f: 'masse-eisen',
        q: 'Ein Eisenstück hat das Volumen 50 cm³. In dieser Aufgabe ist die Dichte von Eisen mit 7,9 g/cm³ gegeben. Wie groß ist seine Masse? Gib sie in g an.',
        v: 395,
        u: 'g',
        e: 'Masse = Dichte · Volumen = 7,9 g/cm³ · 50 cm³ = 395 g.',
        fw: 'Aus ρ = m : V folgt m = ρ · V. Die Dichte stammt hier aus der Aufgabe und kann je nach Tabelle leicht abweichen.',
      }),
    () =>
      ST.num({
        f: 'volumen-kupfer',
        q: 'Ein Kupferblock hat die Masse 178 g. In dieser Aufgabe ist die Dichte von Kupfer mit 8,9 g/cm³ gegeben. Welches Volumen hat der Block? Gib es in cm³ an.',
        v: 20,
        u: 'cm³',
        e: 'Volumen = Masse : Dichte = 178 g : 8,9 g/cm³ = 20 cm³.',
        fw: 'Aus ρ = m : V folgt V = m : ρ. Das Volumen unregelmäßiger Körper kann man auf diese Weise bestimmen, wenn man Masse und Dichte kennt.',
      }),
    (rng) =>
      ST.mc(rng, {
        f: 'mc-identifizieren',
        q: 'Ein Metallstück hat die Masse 135 g und das Volumen 50 cm³. Tabelle (Dichte in g/cm³): Aluminium 2,7; Eisen 7,9; Kupfer 8,9; Blei 11,3. Um welchen Stoff handelt es sich?',
        ok: 'Aluminium',
        bad: ['Eisen', 'Kupfer', 'Blei'],
        e: 'Dichte = 135 g : 50 cm³ = 2,7 g/cm³. Dieser Wert gehört zu Aluminium.',
        fw: 'Mit der Dichte allein lässt sich ein Metall oft schon identifizieren. Zur Sicherheit prüft man weitere Eigenschaften wie Magnetisierbarkeit.',
      }),
    () =>
      ST.ms({
        f: 'ms-stoffeigenschaften',
        q: 'Welche Größen sind Stoffeigenschaften, die für den Stoff und nicht nur für einen einzelnen Körper gelten?',
        ok: ['Dichte', 'Siedetemperatur'],
        bad: ['Masse eines bestimmten Würfels', 'Länge eines bestimmten Stabs'],
        e: 'Dichte und Siedetemperatur sind für einen Reinstoff immer gleich. Masse und Länge hängen davon ab, wie groß der jeweilige Körper ist.',
        fw: 'Stoffeigenschaften erlauben es, Stoffe zu erkennen: Dichte, Schmelz- und Siedetemperatur, Leitfähigkeit, Löslichkeit, Magnetisierbarkeit.',
      }),
    (rng) =>
      ST.pair(rng, {
        f: 'pair-pruefverfahren',
        q: 'Ordne jeder Stoffeigenschaft das passende Prüfverfahren zu.',
        left: ['Magnetisierbarkeit', 'elektrische Leitfähigkeit', 'Löslichkeit in Wasser', 'Dichte'],
        right: ['einen Magneten an den Stoff halten', 'den Stoff in einen Stromkreis mit Lampe einbauen', 'den Stoff in Wasser rühren und beobachten', 'Masse und Volumen messen'],
        e: 'Jede Stoffeigenschaft hat ein einfaches Prüfverfahren: Magnet, Stromkreis, Wasser oder Messung von Masse und Volumen.',
        fw: 'Einfache Experimente helfen, Stoffe zu unterscheiden, auch ohne Labor.',
      }),
    (rng) =>
      ST.sort(rng, {
        f: 'sort-siedetemperatur',
        q: 'Ordne die Stoffe nach ihrer Siedetemperatur (Werte gerundet, in dieser Aufgabe gegeben). Die niedrigste Siedetemperatur steht zuerst.',
        items: [
          'Stickstoff (−196 °C)',
          'Ethanol (78 °C)',
          'Wasser (100 °C)',
          'Quecksilber (357 °C)',
        ],
        sol: 'Stickstoff < Ethanol < Wasser < Quecksilber',
        e: 'Negative Temperaturen sind kleiner als positive. Stickstoff siedet bei −196 °C, Ethanol bei 78 °C, Wasser bei 100 °C, Quecksilber bei 357 °C.',
        fw: 'Beim Destillieren verdampft der Stoff mit der niedrigeren Siedetemperatur zuerst. So trennt man Ethanol und Wasser.',
      }),
    () =>
      ST.nl({
        f: 'nl-schmelztemperaturen',
        q: 'Setze die Schmelztemperaturen (gerundet, in dieser Aufgabe gegeben) auf die Temperaturskala: Quecksilber −39 °C, Zinn 232 °C, Blei 327 °C, Aluminium 660 °C.',
        min: -100,
        max: 700,
        step: 100,
        snap: 1,
        tol: 20,
        items: [
          { id: 'hg', label: 'Hg', value: -39 },
          { id: 'sn', label: 'Sn', value: 232 },
          { id: 'pb', label: 'Pb', value: 327 },
          { id: 'al', label: 'Al', value: 660 },
        ],
        sol: 'Hg −39 °C, Sn 232 °C, Pb 327 °C, Al 660 °C',
        e: 'Quecksilber liegt knapp unter 0 °C, Zinn zwischen 200 °C und 300 °C, Blei knapp über 300 °C und Aluminium nahe 660 °C.',
        fw: 'Die Schmelztemperatur ist ein Kennwert des Stoffes. Metalle schmelzen in sehr unterschiedlichen Bereichen.',
      }),
    () =>
      ST.cloze({
        f: 'cloze-gemische',
        q: 'Ergänze die Merksätze zu Gemischen.',
        segs: ['Ein Gemisch, dessen Bestandteile man unterscheiden kann (zum Beispiel Sand und Wasser), nennt man ', '. Salzwasser ist ein ', ' Gemisch.'],
        acc: [['heterogen', 'heterogenes Gemisch', 'heterogenes'], ['homogenes', 'homogen']],
        sol: 'heterogen; homogenes',
        e: 'Bei einem heterogenen Gemisch erkennt man die Bestandteile, bei einem homogenen Gemisch (zum Beispiel einer Lösung) sieht man nur eine einheitliche Mischung.',
        fw: 'Homogene Gemische erscheinen überall gleichartig. Heterogene Gemische zeigen verschiedene Bestandteile nebeneinander.',
      }),
    () =>
      ST.meter({
        f: 'meter-siede-ethanol',
        q: 'Ein Thermometer zeigt die Temperatur an, bei der Ethanol in einem Reagenzglas siedet. Lies sie ab.',
        instrument: 'thermometer',
        unit: '°C',
        max: 120,
        major: 20,
        minor: 2,
        v: 78,
        range: 'Messbereich 0 … 120 °C',
        sol: '78 °C',
        e: 'Die Flüssigkeitssäule endet bei 78 °C. Das ist die Siedetemperatur von Ethanol.',
        fw: 'Die Siedetemperatur ist ein Stoffkennwert: Ethanol siedet bei 78 °C, Wasser bei 100 °C.',
      }),
    () =>
      ST.txt({
        f: 'txt-destillieren',
        q: 'Wie nennt man das Trennverfahren, das Flüssigkeiten mit verschiedenen Siedetemperaturen durch Verdampfen und erneutes Verflüssigen trennt?',
        acc: ['Destillieren', 'Destillation', 'destillieren'],
        sol: 'Destillieren (Destillation)',
        e: 'Beim Destillieren wird das Gemisch erhitzt. Der Stoff mit der niedrigeren Siedetemperatur verdampft zuerst und wird in einem Kühler wieder flüssig.',
        fw: 'Destillation nutzt unterschiedliche Siedetemperaturen. Auf diese Weise gewinnt man zum Beispiel reines Wasser aus Meerwasser.',
      }),
    (rng) =>
      ST.mc(rng, {
        f: 'mc-eisen-erkennen',
        q: 'Ein silbergrauer Stoff leitet den elektrischen Strom, wird von einem Magneten angezogen und hat die Dichte 7,9 g/cm³. Welcher der folgenden Stoffe ist es am wahrscheinlichsten?',
        ok: 'Eisen',
        bad: ['Kupfer', 'Aluminium', 'Blei'],
        e: 'Magnetisierbar sind unter den Metallen dieser Liste nur Eisen. Auch die Dichte 7,9 g/cm³ passt zu Eisen. Kupfer, Aluminium und Blei werden nicht von einem Magneten angezogen.',
        fw: 'Zur sicheren Identifikation kombiniert man mehrere Stoffeigenschaften.',
      }),
    () =>
      ST.draw({
        f: 'draw-m-v-holz',
        q: 'Ein Holz hat in dieser Aufgabe die Dichte 0,5 g/cm³. Zeichne das Masse-Volumen-Diagramm als Strecke von (0|0) bis zum Punkt für das Volumen 8 cm³ (waagerecht: Volumen in cm³, senkrecht: Masse in g).',
        xMax: 8,
        yMax: 6,
        segments: [[0, 0, 8, 4]],
        tools: ['select', 'point', 'segment', 'delete'],
        sol: 'Strecke von (0|0) nach (8|4)',
        instr: 'Zeichne die Strecke:',
        e: 'Masse = Dichte · Volumen = 0,5 g/cm³ · 8 cm³ = 4 g. Der Endpunkt ist (8|4). Die Ursprungsgerade hat die Steigung 0,5 g/cm³, das ist die Dichte.',
        fw: 'Im Masse-Volumen-Diagramm eines Stoffes liegen alle Punkte auf einer Geraden durch den Ursprung. Ihre Steigung ist die Dichte.',
      }),
  ),
)

export const MECH_PART3_GENERATORS = {
  schwerpunkt,
  getriebeDrehbewegung,
  wechselwirkungFolgen,
  stoffeStoffeigenschaften,
}
