/**
 * Physik-Ergaenzungspool, Gruppe Elektrik, Teil 7 (handgeschriebene Aufgaben, hs):
 *   - ph-erg-elek-widerstand-einflussgroessen  Widerstand eines Leiters: Laenge, Querschnitt, Material
 *   - ph-erg-elek-hertzsche-wellen-einfach     Funk, Rundfunk, Mobilfunk (qualitativ)
 *
 * Konventionen: R = rho * l / A mit rho in Ohm*mm^2/m, l in m, A in mm^2. Materialwerte stehen als
 * gerundete Tabellenwerte in der Aufgabe (Kupfer 0,017; Eisen 0,10; Konstantan 0,50).
 */
import { pick } from '../lib/rng'
import { SERIES_EXAMPLE } from '../lib/circuitExamples'
import { ergTopic, makeKit, withScenarioGroups } from './physikErgElekKit'
import { mixedVariants } from './taskHelpers'
import type { PhysikErgTopic } from './physikErgaenzung'

// ═══ 19. Widerstand eines Leiters ═════════════════════════════════════════════════════════
const W = makeKit('rdraht')
const TAB = 'Gegeben (gerundet): Kupfer 0,017, Eisen 0,10, Konstantan 0,50 (jeweils in Ω·mm²/m).'

const rdraht = mixedVariants(
  (rng) =>
    W.pair(
      rng,
      'cause-jedesto',
      'Ein Draht wird verändert. Wie ändert sich sein Widerstand (bei gleichem Material)? Ordne zu.',
      [
        ['Der Draht wird doppelt so lang.', 'Der Widerstand wird doppelt so groß.'],
        ['Der Draht wird halb so lang.', 'Der Widerstand wird halb so groß.'],
        ['Der Querschnitt wird doppelt so groß.', 'Der Widerstand wird halb so groß.'],
        ['Der Querschnitt wird halb so groß.', 'Der Widerstand wird doppelt so groß.'],
      ],
      'Der Widerstand ist proportional zur Länge und umgekehrt proportional zum Querschnitt: je länger, desto größer; je dicker, desto kleiner.',
      'Ein langer Draht hemmt die Elektronen auf einem längeren Weg. Ein dicker Draht bietet ihnen mehr Platz.',
      ['Änderung', 'Widerstand'],
    ),
  () =>
    W.num(
      'kupfer',
      `${TAB} Ein Kupferdraht ist 100 m lang und hat den Querschnitt 1 mm². Wie groß ist sein Widerstand? Gib das Ergebnis in Ω an.`,
      1.7,
      'R = ρ · l : A = 0,017 Ω·mm²/m · 100 m : 1 mm² = 1,7 Ω.',
      'Der Widerstand eines Drahtes ergibt sich aus dem spezifischen Widerstand ρ, der Länge l und dem Querschnitt A: R = ρ · l / A.',
      { unit: 'Ω', eps: 0.01, kind: 'decimal' },
    ),
  () =>
    W.num(
      'konstantan',
      `${TAB} Ein Konstantandraht ist 2 m lang und hat den Querschnitt 0,5 mm². Wie groß ist sein Widerstand? Gib das Ergebnis in Ω an.`,
      2,
      'R = ρ · l : A = 0,50 Ω·mm²/m · 2 m : 0,5 mm² = 2 Ω.',
      'Konstantan hat einen großen spezifischen Widerstand und eignet sich deshalb für Widerstandsdrähte und Heizdrähte.',
      { unit: 'Ω' },
    ),
  () =>
    W.num(
      'eisen',
      `${TAB} Ein Eisendraht ist 10 m lang und hat den Querschnitt 2 mm². Wie groß ist sein Widerstand? Gib das Ergebnis in Ω an.`,
      0.5,
      'R = ρ · l : A = 0,10 Ω·mm²/m · 10 m : 2 mm² = 0,5 Ω.',
      'Man setzt Länge, Querschnitt und den Tabellenwert des Materials in die Formel R = ρ · l / A ein.',
      { unit: 'Ω', eps: 0.01, kind: 'decimal' },
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Draht hat den Widerstand 4 Ω. Ein zweiter Draht aus demselben Material ist dreimal so lang und hat den gleichen Querschnitt. Wie groß ist sein Widerstand?', v: 12, e: 'Der Widerstand ist proportional zur Länge: 3 · 4 Ω = 12 Ω.' },
      { q: 'Ein Draht hat den Widerstand 6 Ω. Ein zweiter Draht aus demselben Material ist gleich lang und hat den doppelten Querschnitt. Wie groß ist sein Widerstand?', v: 3, e: 'Der Widerstand ist umgekehrt proportional zum Querschnitt: 6 Ω : 2 = 3 Ω.' },
    ])
    return W.num('verhaeltnis', s.q, s.v, s.e, 'Bei gleichem Material gilt: Der Widerstand wächst mit der Länge und sinkt mit dem Querschnitt. Daraus ergibt sich das Ergebnis durch Verhältnisrechnung.', { unit: 'Ω' })
  },
  () =>
    W.sort(
      'sort-material',
      `${TAB} Ordne die Materialien nach ihrem spezifischen Widerstand, den kleinsten zuerst.`,
      ['Kupfer', 'Eisen', 'Konstantan'],
      'Kupfer hat mit 0,017 den kleinsten Wert, Eisen mit 0,10 einen mittleren, Konstantan mit 0,50 den größten.',
      'Gute Leiter wie Kupfer haben einen kleinen spezifischen Widerstand. Legierungen wie Konstantan haben einen großen.',
      'Kupfer < Eisen < Konstantan',
    ),
  (rng) =>
    W.mc(
      rng,
      'mc-kabel',
      'Warum haben Leitungen für große Stromstärken (zum Beispiel für den Herd) einen größeren Querschnitt?',
      'Ein größerer Querschnitt hat weniger Widerstand, sodass sich die Leitung weniger erwärmt.',
      [
        'Ein größerer Querschnitt macht den Strom schneller.',
        'Ein dickes Kabel hat mehr Widerstand und schützt dadurch.',
        'Der Querschnitt hat keinen Einfluss auf die Erwärmung.',
      ],
      'Bei großem Strom entsteht im Draht viel Wärme. Ein größerer Querschnitt verringert den Widerstand und damit die Erwärmung, so bleibt die Leitung sicher.',
      'Der Querschnitt einer Leitung wird nach der Stromstärke gewählt, die sie führen soll.',
    ),
  () =>
    W.ms(
      'ms-einfluss',
      'Wovon hängt der Widerstand eines Drahtes ab?',
      ['von seiner Länge', 'von seinem Querschnitt', 'von seinem Material'],
      ['von der Farbe seiner Isolierung', 'von der Marke der Batterie'],
      'Länge, Querschnitt und Material bestimmen den Widerstand. Farbe der Isolierung und Marke der Batterie spielen keine Rolle.',
      'Der Widerstand ist eine Eigenschaft des Leiters. Er hängt von dessen Form und Material ab.',
    ),
  (rng) =>
    W.pair(
      rng,
      'pair-anwendung',
      'Welche Eigenschaft nutzt man hier? Ordne zu.',
      [
        ['Heizdraht im Toaster', 'Material mit großem spezifischem Widerstand'],
        ['Stromkabel im Haus', 'Kupfer mit kleinem spezifischem Widerstand'],
        ['Verlängerungskabel auf der Trommel', 'Lange Leitung mit größerem Widerstand, daher Erwärmung beim Abrollen vermeiden'],
        ['Dimmer oder Schiebewiderstand', 'Änderung der Länge des stromführenden Drahtes'],
      ],
      'Ein Heizdraht soll sich stark erwärmen, ein Kabel nur wenig. Beim Schiebewiderstand ändert man die Länge des Widerstandsdrahtes und damit den Widerstand.',
      'Der Widerstand lässt sich durch Material, Länge und Querschnitt gezielt einstellen.',
    ),
  () =>
    W.cloze(
      'cloze-je',
      'Ergänze den Satz.',
      ['Je länger ein Draht ist, desto ', ' ist sein Widerstand.'],
      [['größer', 'höher']],
      'größer',
      'Ein längerer Draht bietet den Elektronen einen längeren Weg mit mehr Zusammenstößen. Der Widerstand ist proportional zur Länge.',
      'Länge und Widerstand sind proportional. Der doppelte Draht hat den doppelten Widerstand.',
    ),
  () =>
    W.click(
      'click-laenge',
      {
        q: 'Ein bestimmter Draht hat bei der Länge 1 m den Widerstand 2 Ω. Im Diagramm ist waagerecht die Länge in m und senkrecht der Widerstand in Ω aufgetragen. Der Punkt P(1|2) ist eingezeichnet. Wo liegt der Punkt für die Länge 4 m?',
        x: 4,
        y: 8,
        xRange: [0, 5],
        yRange: [0, 10],
        cell: 28,
        markers: [{ x: 1, y: 2, label: 'P' }],
        sol: '(4|8)',
        expl: 'Der Widerstand ist proportional zur Länge: 4 m haben 4 · 2 Ω = 8 Ω. Der Punkt liegt bei (4|8).',
      },
      'Der Zusammenhang zwischen Länge und Widerstand ist proportional. Das Diagramm zeigt eine Ursprungsgerade.',
    ),
  () =>
    W.circuit(
      'circuit-heizdraht',
      {
        question: 'Baue einen Stromkreis, in dem der Heizdraht R1 und die Kontrolllampe L1 hintereinander an der Batterie liegen. Der Schalter S1 schaltet beide.',
        ...SERIES_EXAMPLE,
        requires: [{ type: 'closedLoop', through: ['L1', 'L2', 'S1'] }, { type: 'series', a: 'L1', b: 'L2' }],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 1, row: 0 },
          { id: 'S1', col: 2, row: 0, on: true },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'c3', col: 3, row: 1, rot: 3 },
          { id: 'L1', col: 2, row: 1 },
          { id: 'L2', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'Batterie, Schalter, L1 und L2 liegen in einem Kreis hintereinander.',
        explanation: 'Bei Reihenschaltung fließt derselbe Strom durch beide Bauteile, und der Schalter schaltet beide gleichzeitig.',
      },
      'Beim Aufbau eines Stromkreises liegen alle Bauteile hintereinander im geschlossenen Kreis.',
    ),
  () =>
    W.num(
      'strom',
      'Ein Heizdraht hat den Widerstand 46 Ω und liegt an der Spannung 230 V. Welche Stromstärke fließt durch ihn?',
      5,
      'I = U : R = 230 V : 46 Ω = 5 A.',
      'Der Widerstand legt fest, wie viel Strom bei einer Spannung fließt. Es gilt I = U / R.',
      { unit: 'A' },
    ),
  (rng) =>
    W.classify(
      rng,
      'classify-wirkung',
      'Wird der Widerstand größer oder kleiner? Ordne zu.',
      ['Widerstand wird größer', 'Widerstand wird kleiner'],
      [
        ['Der Draht wird verlängert.', 0],
        ['Ein dickerer Draht wird verwendet.', 1],
        ['Der Draht wird gekürzt.', 1],
        ['Ein dünnerer Draht wird verwendet.', 0],
      ],
      'Längere und dünnere Drähte haben mehr Widerstand, kürzere und dickere weniger.',
      'Zwei Größen wirken gegensätzlich: Die Länge vergrößert, der Querschnitt verkleinert den Widerstand.',
    ),
  () =>
    W.sort(
      'sort-laenge',
      'Vier Drähte aus Kupfer haben den gleichen Querschnitt, aber verschiedene Längen. Ordne sie nach ihrem Widerstand, den kleinsten zuerst.',
      ['2 m', '5 m', '20 m', '100 m'],
      'Bei gleichem Querschnitt und Material wächst der Widerstand mit der Länge. Der kürzeste Draht hat den kleinsten Widerstand.',
      'Der Widerstand ist proportional zur Länge.',
      '2 m < 5 m < 20 m < 100 m',
    ),
)

const RDRAHT_GROUPS: Record<string, string[]> = {
  rechnung: ['kupfer', 'eisen'],
  laenge: ['click-laenge', 'sort-laenge'],
}

// ═══ 20. Hertzsche Wellen (qualitativ) ═══════════════════════════════════════════════════
const F = makeKit('funk')

const funk = mixedVariants(
  (rng) =>
    F.pair(
      rng,
      'pair-teile',
      'Ordne jedem Teil der Funkübertragung seine Aufgabe zu.',
      [
        ['Sender', 'erzeugt die elektromagnetischen Wellen'],
        ['Sendeantenne', 'strahlt die Wellen in den Raum ab'],
        ['Empfangsantenne', 'fängt die Wellen auf'],
        ['Empfänger', 'macht aus dem Signal wieder Ton oder Bild'],
      ],
      'Der Sender erzeugt hochfrequente Wechselströme, die Antenne strahlt sie als Wellen ab. Eine Empfangsantenne nimmt sie auf, und der Empfänger gewinnt die Information zurück.',
      'Funk überträgt Informationen ohne Kabel durch elektromagnetische Wellen, die sich mit Lichtgeschwindigkeit ausbreiten.',
    ),
  (rng) =>
    F.pair(
      rng,
       'pair-dienste',
      'Welche Wellen werden hier genutzt? Ordne zu.',
      [
        ['UKW-Radio', 'Radiowellen um 100 MHz'],
        ['Mobilfunk (Handy)', 'Mikrowellen im Bereich von etwa 1 bis 3 GHz'],
        ['WLAN', 'Mikrowellen um 2,4 GHz oder 5 GHz'],
        ['Fernbedienung am Fernseher', 'Infrarotlicht'],
      ],
      'Die Dienste nutzen unterschiedliche Frequenzbereiche. Die Angaben sind gerundete Größenordnungen.',
      'Elektromagnetische Wellen unterscheiden sich in der Frequenz. Jede Anwendung benutzt einen Bereich, der dafür festgelegt ist.',
    ),
  (rng) =>
    F.mc(
      rng,
      'mc-ausbreitung',
      'Mit welcher Geschwindigkeit breiten sich Funkwellen im leeren Raum aus?',
      'mit Lichtgeschwindigkeit, etwa 300 000 km/s',
      ['mit Schallgeschwindigkeit, etwa 340 m/s', 'mit etwa 1 000 km/s', 'mit der Geschwindigkeit des Senders'],
      'Funkwellen sind elektromagnetische Wellen wie das Licht und breiten sich im Vakuum mit der Lichtgeschwindigkeit aus. Sie brauchen keine Luft.',
      'Elektromagnetische Wellen sind sehr schnell: Funksignale umrunden die Erde in einem Bruchteil einer Sekunde.',
    ),
  () =>
    F.num(
      'laufzeit',
      'Ein Funksignal breitet sich mit 300 000 km/s aus. Wie lange braucht es für 600 000 km? Gib die Zeit in s an.',
      2,
      't = s : v = 600 000 km : 300 000 km/s = 2 s.',
      'Aus Weg und Geschwindigkeit berechnet man die Laufzeit: t = s / v. Funk braucht für große Entfernungen nur wenige Sekunden.',
      { unit: 's' },
    ),
  () =>
    F.num(
      'laufzeit-erde',
      'Ein Funksignal breitet sich mit 300 000 km/s aus. Der Mond ist etwa 384 000 km entfernt, hier gerundet auf 360 000 km. Wie lange braucht ein Funksignal zum Mond? Gib die Zeit in s an.',
      1.2,
      't = s : v = 360 000 km : 300 000 km/s = 1,2 s.',
      'Die Laufzeit ergibt sich aus Entfernung durch Geschwindigkeit. Zum Mond braucht ein Signal etwas mehr als eine Sekunde.',
      { unit: 's', eps: 0.01, kind: 'decimal' },
    ),
  () =>
    F.cloze(
      'cloze-antenne',
      'Ergänze den Satz zum Radio.',
      ['Die ', ' eines Radios fängt die elektromagnetischen Wellen des Senders auf.'],
      [['Antenne', 'Empfangsantenne']],
      'Antenne',
      'Die Wellen des Senders erzeugen in der Antenne einen schwachen Wechselstrom. Das Radio verstärkt ihn und macht daraus Ton.',
      'Eine Empfangsantenne wandelt elektromagnetische Wellen in elektrische Signale um.',
    ),
  () =>
    F.ms(
      'ms-funk',
      'Welche Geräte arbeiten mit elektromagnetischen Wellen?',
      ['Handy', 'WLAN-Router', 'Radio', 'Garagentoröffner mit Funkfernbedienung'],
      ['Telefon mit Schnur', 'Kofferradio ohne Antenne und ohne Empfang'],
      'Handy, Router, Radio und Funkfernbedienung senden oder empfangen Funkwellen. Ein Telefon mit Schnur überträgt das Signal über ein Kabel.',
      'Funktechnik arbeitet ohne Kabel. Alle Funkgeräte senden oder empfangen elektromagnetische Wellen.',
    ),
  (rng) =>
    F.classify(
      rng,
      'classify-reichweite',
      'Hat das Gerät eine kleine oder eine große Reichweite? Ordne zu.',
      ['kleine Reichweite (einige Meter)', 'große Reichweite (viele Kilometer)'],
      [
        ['Funkfernbedienung eines Autos', 0],
        ['Bluetooth-Kopfhörer', 0],
        ['Radiosender', 1],
        ['Mobilfunkmast', 1],
      ],
      'Kleine Geräte senden mit wenig Leistung und erreichen nur wenige Meter. Radiosender und Mobilfunkmasten senden mit großer Leistung und erreichen viele Kilometer.',
      'Die Reichweite hängt von der Sendeleistung und der Antenne ab.',
    ),
  () =>
    F.sort(
      'sort-frequenz',
      'Ordne die Funkdienste nach ihrer Frequenz, die kleinste zuerst.',
      ['Langwellenrundfunk (etwa 200 kHz)', 'UKW-Radio (etwa 100 MHz)', 'Mobilfunk (etwa 2 GHz)', 'WLAN (etwa 5 GHz)'],
      '200 kHz sind 0,2 MHz. Danach folgen 100 MHz, 2 GHz (= 2 000 MHz) und 5 GHz (= 5 000 MHz).',
      'Von Langwelle über UKW bis zu Mobilfunk und WLAN nimmt die Frequenz zu. Die Angaben sind gerundet.',
      'Langwelle < UKW < Mobilfunk < WLAN',
    ),
  () =>
    F.sort(
      'sort-ablauf',
      'Ein Radiosender überträgt Musik. Ordne die Schritte in der richtigen Reihenfolge. Beginne mit dem ersten Schritt.',
      [
        'Das Mikrofon wandelt Schall in ein elektrisches Signal um.',
        'Der Sender erzeugt daraus hochfrequente Wellen.',
        'Die Sendeantenne strahlt die Wellen ab.',
        'Die Empfangsantenne fängt die Wellen auf.',
        'Der Lautsprecher macht aus dem Signal wieder Schall.',
      ],
      'Der Schall wird zuerst in ein Signal umgewandelt, gesendet und empfangen und am Ende im Lautsprecher wieder hörbar gemacht.',
      'Bei jeder Funkübertragung wird die Information in Wellen verpackt und beim Empfänger wieder herausgeholt.',
      'Mikrofon → Sender → Sendeantenne → Empfangsantenne → Lautsprecher',
    ),
  (rng) =>
    F.pair(
      rng,
      'cause-aenderung',
      'Was geschieht beim Funk? Ordne jeder Situation die Folge zu.',
      [
        ['Das Handy ist weit vom Mobilfunkmast entfernt.', 'Der Empfang wird schlechter.'],
        ['Man fährt in einen langen Tunnel.', 'Der Radioempfang bricht ab, weil Wände die Wellen abschirmen.'],
        ['Der Sender stellt seine Frequenz anders ein.', 'Man muss das Radio auf die neue Frequenz stellen.'],
        ['Ein Sender sendet mit mehr Leistung.', 'Seine Reichweite wird größer.'],
      ],
      'Die Stärke des Signals nimmt mit der Entfernung ab, Wände und Beton schirmen es ab. Mehr Sendeleistung vergrößert die Reichweite, und ein Radio muss auf die Frequenz des Senders abgestimmt sein.',
      'Empfang hängt von Entfernung, Hindernissen, Sendeleistung und Frequenz ab.',
      ['Situation', 'Folge'],
    ),
  () =>
    F.ms(
      'ms-sicherheit',
      'Welche Verhaltensweisen sind sinnvoll, um die Belastung durch Handystrahlung zu verringern?',
      ['Telefonate mit Freisprecheinrichtung oder Headset führen', 'Das Handy bei schlechtem Empfang nicht lange am Kopf halten'],
      ['Das Handy in Alufolie wickeln und dann telefonieren', 'Das Handy während des Gesprächs möglichst fest an den Kopf pressen'],
      'Mit Abstand zum Körper ist die Belastung kleiner, bei schlechtem Empfang sendet das Handy mit mehr Leistung. Alufolie verhindert das Telefonieren, Pressen vergrößert die Belastung.',
      'Je größer der Abstand zum Handy, desto kleiner die Belastung durch Funkwellen. Die Grenzwerte sind gesetzlich festgelegt.',
    ),
  () =>
    F.cloze(
      'cloze-wellen',
      'Ergänze den Satz.',
      ['Funkwellen gehören zu den ', ' Wellen.'],
      [['elektromagnetischen']],
      'elektromagnetischen',
      'Funkwellen, Licht und Röntgenstrahlung sind elektromagnetische Wellen. Sie unterscheiden sich in ihrer Frequenz.',
      'Elektromagnetische Wellen bilden ein Spektrum von Radiowellen bis zur Gammastrahlung.',
    ),
  (rng) =>
    F.mc(
      rng,
      'mc-mobil',
      'Warum besteht das Mobilfunknetz aus vielen Funkzellen mit je einem Mast?',
      'Ein Mast hat nur eine begrenzte Reichweite und kann nur eine begrenzte Zahl Gespräche übertragen.',
      ['Die Masten sind nur zur Dekoration da.', 'Nur ein Mast darf gleichzeitig senden.', 'Die Wellen können nicht durch die Luft laufen.'],
      'Eine Funkzelle deckt nur ein Gebiet ab. Viele Zellen erreichen jedes Gebiet und verteilen die Gespräche auf mehrere Masten.',
      'Beim Wechsel von einer Zelle in die nächste wird die Verbindung automatisch weitergereicht.',
    ),
)

const FUNK_GROUPS: Record<string, string[]> = {
  laufzeit: ['laufzeit', 'laufzeit-erde'],
}

export const PHYSIK_ERG_ELEK_PART7: PhysikErgTopic[] = [
  ergTopic('ph-erg-elek-widerstand-einflussgroessen', 'Elektrischer Widerstand eines Leiters: Einflussgrößen (qualitativ, einfache Einsetzaufgaben)', 'hs', withScenarioGroups('rdraht', RDRAHT_GROUPS, rdraht)),
  ergTopic('ph-erg-elek-hertzsche-wellen-einfach', 'Hertzsche Wellen: Funk, Rundfunk, Mobilfunk (qualitativ)', 'hs', withScenarioGroups('funk', FUNK_GROUPS, funk)),
]
