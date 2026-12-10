/**
 * Physik-Ergaenzungspool, Gruppe Elektrik, Teil 2 (handgeschriebene Aufgaben):
 *   - ph-erg-elek-elektromotor-gleichstrom        Gleichstrommotor, Aufbau und Wirkprinzip (hs, mitnutzbar rs)
 *   - ph-erg-elek-uvw-regel-motor                 UVW-Regel, Kraft auf Leiter im Magnetfeld (gym)
 *   - ph-erg-elek-spannungsquellen-klemmspannung  Leerlauf-/Klemmspannung, Innenwiderstand qualitativ (hs, mitnutzbar rs)
 *
 * Konventionen UVW-Regel: rechte Hand, technische Stromrichtung (Plus nach Minus) als Daumen, Magnetfeld
 * (ausserhalb des Magneten Nord nach Sued) als Zeigefinger, Kraft als Mittelfinger (F = I · l × B).
 * Zeichenebene: x nach rechts, y nach oben, z aus der Zeichenebene auf den Betrachter zu.
 */
import { pick } from '../lib/rng'
import { ergTopic, makeKit, withScenarioGroups } from './physikErgElekKit'
import { mixedVariants } from './taskHelpers'
import type { PhysikErgTopic } from './physikErgaenzung'
import { emptyCoordinateScene } from '../lib/coordinateScene'
import { cdSamplesFromFunction, cdVariant } from './physikErgWidgetKit'
import { coordinateDrawTask } from './taskHelpers'

// ═══ 3. Elektromotor und Gleichstrommotor ═════════════════════════════════════════════════
const M = makeKit('motor')

const motor = mixedVariants(
  (rng) =>
    M.pair(
      rng,
      'pair-bauteile',
      'Ein einfacher Gleichstrommotor besteht aus mehreren Teilen. Ordne jedem Teil seine Aufgabe zu.',
      [
        ['Dauermagnet', 'Er erzeugt das Magnetfeld, in dem sich die Spule dreht.'],
        ['Rotor mit Spule', 'Er dreht sich, wenn Strom durch die Spule fließt.'],
        ['Kommutator (Polwender)', 'Er kehrt nach jeder halben Umdrehung die Stromrichtung in der Spule um.'],
        ['Kohlebürsten', 'Sie führen den Strom von außen auf den sich drehenden Kommutator.'],
      ],
      'Der Magnet erzeugt das Feld, die Spule im Feld erfährt eine Kraft und dreht sich. Damit sie sich weiter in dieselbe Richtung dreht, wechselt der Kommutator die Stromrichtung. Die Bürsten schleifen am Kommutator und leiten den Strom zu.',
      'Ein Elektromotor wandelt elektrische Energie in Bewegungsenergie um. Er besteht aus einem feststehenden Teil mit Magnetfeld und einem drehbaren Teil mit Spule, dazu kommen Teile, die den Strom in die Spule bringen.',
    ),
  (rng) =>
    M.mc(
      rng,
      'mc-prinzip',
      'Warum dreht sich die Spule in einem Elektromotor, wenn Strom durch sie fließt?',
      'Auf einen stromdurchflossenen Leiter im Magnetfeld wirkt eine Kraft.',
      [
        'Der Strom erwärmt die Spule, sie dehnt sich aus und dreht sich dadurch.',
        'Der Dauermagnet zieht die Spule dauerhaft zu seinem Nordpol.',
        'Die Batterie schiebt die Elektronen aus der Spule heraus.',
      ],
      'Fließt Strom durch einen Draht im Magnetfeld, wirkt auf den Draht eine Kraft. Die Spule hat auf zwei Seiten Drähte mit entgegengesetzter Stromrichtung. Die Kräfte zeigen in entgegengesetzte Richtungen und drehen die Spule.',
      'Strom und Magnetfeld wirken zusammen: Ein Draht, durch den Strom fließt, wird im Magnetfeld mit einer Kraft zur Seite gedrückt. Diese Kraft nutzt der Elektromotor, um sich zu drehen.',
    ),
  (rng) =>
    M.mc(
      rng,
      'mc-kommutator',
      'Wozu braucht ein Gleichstrommotor den Kommutator (Polwender)?',
      'Er kehrt nach einer halben Umdrehung die Stromrichtung in der Spule um, sodass sie sich in dieselbe Richtung weiterdreht.',
      [
        'Er erhöht die Spannung der Batterie.',
        'Er verhindert, dass in der Spule Strom fließt.',
        'Er kühlt die Spule beim Drehen.',
      ],
      'Ohne Kommutator würde die Spule nach einer halben Umdrehung zurückgedrückt. Durch das Umpolen des Stromes wirkt die Kraft auch auf der anderen Seite wieder in Drehrichtung. Die Spule dreht sich kontinuierlich weiter.',
      'Eine Spule im Magnetfeld würde sich nur bis zu einer bestimmten Stellung drehen und dann hin- und herpendeln. Der Polwender sorgt dafür, dass der Strom genau dann die Richtung wechselt und der Motor weiterläuft.',
    ),
  (rng) =>
    M.pair(
      rng,
      'cause-aenderung',
      'Was geschieht, wenn man am Motor etwas ändert? Ordne jeder Änderung die Wirkung zu.',
      [
        ['Die Stromstärke wird größer.', 'Der Motor dreht sich schneller.'],
        ['Die Anschlüsse an der Batterie werden vertauscht.', 'Die Drehrichtung kehrt sich um.'],
        ['Die Spule hat mehr Windungen.', 'Die Kraft auf die Spule wird größer.'],
        ['Der Stromkreis wird unterbrochen.', 'Der Motor bleibt stehen.'],
      ],
      'Je größer der Strom und je mehr Windungen die Spule hat, desto größer ist die Kraft und desto stärker dreht der Motor. Vertauscht man die Pole der Batterie, kehrt sich die Kraftrichtung um. Ohne Strom wirkt keine Kraft.',
      'Die Kraft auf die Spule hängt von der Stromstärke und von der Windungszahl ab. Je mehr Strom und je mehr Windungen, desto stärker wirkt der Motor.',
      ['Änderung', 'Wirkung'],
    ),
  () =>
    M.ms(
      'ms-geraete',
      'In welchen Geräten arbeitet ein Elektromotor?',
      ['Akkuschrauber', 'Waschmaschine', 'Elektroauto'],
      ['Glühlampe', 'Toaster (Heizdraht)'],
      'Akkuschrauber, Waschmaschine und Elektroauto drehen etwas: Bohrer, Trommel und Räder. Die Glühlampe wandelt elektrische Energie in Licht und Wärme um, der Heizdraht im Toaster in Wärme. Ein Motor ist dafür nicht nötig.',
      'Ein Elektromotor wird gebraucht, wenn elektrische Energie in Bewegung umgewandelt werden soll. Wo Licht oder Wärme entstehen soll, genügen ein Glühdraht oder ein Heizdraht.',
    ),
  () =>
    M.sort(
      'sort-kette',
      'Beim Fahren eines Elektroautos wird Energie umgewandelt. Ordne die Stationen in der richtigen Reihenfolge, beginne mit dem Speicher.',
      ['chemische Energie im Akku', 'elektrische Energie in den Leitungen', 'Bewegungsenergie des Motors und der Räder'],
      'Der Akku speichert chemische Energie. Beim Fahren fließt elektrischer Strom zum Motor. Der Motor wandelt die elektrische Energie in Bewegungsenergie um.',
      'Eine Energiekette zeigt, in welcher Reihenfolge Energie weitergegeben und umgewandelt wird. Der Motor sitzt am Ende der Kette, weil er die Energie in Bewegung umsetzt.',
      'Akku → Leitungen → Motor',
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Elektromotor nimmt die elektrische Leistung 500 W auf und gibt die mechanische Leistung 400 W ab. Wie groß ist sein Wirkungsgrad? Gib ihn in Prozent an.', v: 80, e: 'Wirkungsgrad = abgegebene Leistung : aufgenommene Leistung = 400 W : 500 W = 0,8 = 80 %.' },
      { q: 'Ein Spielzeugmotor nimmt die elektrische Leistung 20 W auf und gibt die mechanische Leistung 15 W ab. Wie groß ist sein Wirkungsgrad? Gib ihn in Prozent an.', v: 75, e: 'Wirkungsgrad = abgegebene Leistung : aufgenommene Leistung = 15 W : 20 W = 0,75 = 75 %.' },
    ])
    return M.num('eta', s.q, s.v, s.e, 'Der Wirkungsgrad gibt an, welcher Anteil der aufgenommenen Energie als nutzbare Energie ankommt. Er ist der Quotient aus Nutzleistung und aufgenommener Leistung und wird meist in Prozent angegeben.', { unit: '%' })
  },
  () =>
    M.num(
      'p-nutz',
      'Ein Motor nimmt die elektrische Leistung 800 W auf. Sein Wirkungsgrad beträgt 75 %. Wie groß ist die mechanische Leistung, die er abgibt?',
      600,
      '75 % = 0,75. Mechanische Leistung = 0,75 · 800 W = 600 W. Die restlichen 200 W werden in Wärme umgewandelt.',
      'Ein Teil der elektrischen Energie wird im Motor nicht in Bewegung umgewandelt, sondern erwärmt Spule und Lager. Der Wirkungsgrad sagt, wie viel Prozent der aufgenommenen Leistung als Bewegung abgegeben werden.',
      { unit: 'W' },
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Motor liegt an 12 V. Durch ihn fließt die Stromstärke 2,5 A. Wie groß ist die elektrische Leistung, die er aufnimmt?', v: 30, e: 'P = U · I = 12 V · 2,5 A = 30 W.' },
      { q: 'Ein Spielzeugmotor liegt an 6 V. Durch ihn fließt die Stromstärke 0,5 A. Wie groß ist die elektrische Leistung, die er aufnimmt?', v: 3, e: 'P = U · I = 6 V · 0,5 A = 3 W.' },
    ])
    return M.num('p-aufnahme', s.q, s.v, s.e, 'Auch bei einem Motor berechnet man die aufgenommene elektrische Leistung aus der Spannung am Motor und der Stromstärke durch den Motor: Leistung gleich Spannung mal Stromstärke.', { unit: 'W' })
  },
  () =>
    M.meter(
      'meter-strom',
      'Ein kleiner Gleichstrommotor läuft an einem Netzgerät. Lies am Amperemeter die Stromstärke durch den Motor ab.',
      { instrument: 'amperemeter', min: 0, max: 3, major: 0.5, minor: 0.1, unit: 'A', value: 0.8 },
      'Der Zeiger steht auf dem achten Teilstrich hinter der 0: 0,8 A.',
      'Ein Amperemeter misst die Stromstärke. Für den Motor wird es in den Stromkreis eingebaut, sodass der gesamte Motorstrom durch das Gerät fließt. Zwischen zwei Zahlen sind hier fünf Teilstriche zu zählen.',
    ),
  () =>
    M.circuit(
      'circuit-motor',
      {
        question: 'Baue einen Stromkreis, in dem sich der Motor M1 dreht, sobald der Schalter S1 geschlossen ist.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'motor', id: 'M1', label: 'M1' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [{ type: 'closedLoop', through: ['M1', 'S1'] }, { type: 'switchControls', switch: 'S1', target: 'M1' }],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 1, row: 0 },
          { id: 'S1', col: 2, row: 0, on: true },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'c3', col: 3, row: 1, rot: 3 },
          { id: 'M1', col: 2, row: 1 },
          { id: 'w1', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'Batterie, Schalter S1 und Motor M1 liegen in einem Kreis hintereinander.',
        explanation: 'Der Motor braucht einen geschlossenen Stromkreis mit der Batterie. Der Schalter liegt in Reihe dazu: Ist er offen, fließt kein Strom und der Motor steht, ist er geschlossen, dreht sich der Motor.',
      },
      'Ein Elektromotor läuft nur in einem geschlossenen Stromkreis. Ein Schalter in Reihe öffnet oder schließt diesen Kreis und schaltet so den Motor ein oder aus.',
    ),
  (rng) =>
    M.classify(
      rng,
      'classify-energie',
      'In welche Energieform wandelt das Gerät die elektrische Energie hauptsächlich um? Ordne zu.',
      ['Bewegung', 'Wärme', 'Licht'],
      [
        ['Mixer', 0],
        ['Elektrische Herdplatte', 1],
        ['Glühlampe', 2],
        ['Akkuschrauber', 0],
        ['Tauchsieder', 1],
        ['LED-Taschenlampe', 2],
      ],
      'Mixer und Akkuschrauber enthalten einen Elektromotor und erzeugen Bewegung. Herdplatte und Tauchsieder besitzen einen Heizdraht und erzeugen Wärme. Glühlampe und LED-Taschenlampe geben vor allem Licht ab.',
      'Elektrische Geräte wandeln elektrische Energie in andere Formen um. Nur Geräte mit einem Motor erzeugen aus der elektrischen Energie Bewegung.',
    ),
  () =>
    M.cloze(
      'cloze-stator',
      'Ergänze den Satz zum Aufbau des Motors.',
      ['Der feststehende Teil eines Motors heißt Stator, der sich drehende Teil mit der Spule heißt ', '.'],
      [['Rotor', 'Läufer', 'Anker']],
      'Rotor',
      'Der drehbare Teil des Motors mit der Spule wird Rotor oder Läufer genannt. Er wird durch das Magnetfeld des Stators in Drehung versetzt.',
      'Bei elektrischen Maschinen unterscheidet man den feststehenden Teil, den Stator, vom drehbaren Teil. Das lateinische Wort „rotare“ bedeutet „sich drehen“.',
    ),
  () =>
    M.ms(
      'ms-drehrichtung',
      'Welche Maßnahmen ändern die Drehrichtung eines Gleichstrommotors mit Dauermagnet?',
      ['Die Anschlüsse an der Batterie vertauschen.', 'Die Magnetfeldrichtung umkehren, indem man den Magneten umgekehrt einbaut.'],
      ['Die Spannung verdoppeln.', 'Eine Spule mit mehr Windungen einbauen.'],
      'Die Drehrichtung hängt von der Stromrichtung in der Spule und von der Feldrichtung ab. Kehrt man eine von beiden um, kehrt sich auch die Kraft um. Die Spannung oder die Windungszahl ändern nur die Stärke der Kraft.',
      'Die Kraft auf einen Leiter im Magnetfeld ändert ihre Richtung, wenn man die Stromrichtung oder die Feldrichtung umkehrt. Kehrt man beides um, bleibt die Kraftrichtung gleich.',
    ),
  (rng) =>
    M.mc(
      rng,
      'mc-warm',
      'Ein Elektromotor wird beim Laufen warm. Wie erklärt man das?',
      'Ein Teil der elektrischen Energie wird durch den Widerstand der Spule und durch Reibung in Wärme umgewandelt.',
      [
        'Der Motor nimmt zusätzlich Wärme aus der Luft auf.',
        'Der Dauermagnet erzeugt beim Drehen Wärme, weil er schwächer wird.',
        'Der Strom wird im Motor in Spannung umgewandelt.',
      ],
      'Die Spule hat einen Widerstand, deshalb erwärmt sich der Draht bei Stromfluss. Außerdem entsteht Reibung an den Lagern und an den Kohlebürsten. Dieser Teil der Energie steht nicht als Bewegung zur Verfügung.',
      'Keine Maschine setzt die gesamte aufgenommene Energie in Nutzenergie um. Bei Motoren geht ein Teil als Wärme verloren, deshalb ist ihr Wirkungsgrad kleiner als 100 %.',
    ),
  (rng) =>
    M.pair(
      rng,
      'pair-anwendung',
      'Was bewegt der Elektromotor in diesem Gerät? Ordne zu.',
      [
        ['Mixer', 'das Rührwerk'],
        ['Waschmaschine', 'die Trommel'],
        ['Elektroauto', 'die Räder'],
        ['Staubsauger', 'das Gebläse, das die Luft ansaugt'],
      ],
      'In jedem dieser Geräte treibt der Elektromotor ein drehendes Teil an: Rührwerk, Trommel, Räder oder Gebläse.',
      'Elektromotoren stecken in vielen Geräten des Alltags. Ihre Drehbewegung wird je nach Gerät für unterschiedliche Zwecke genutzt.',
    ),
  () =>
    M.click(
      'click-drehzahl',
      {
        q: 'Ein Spielzeugmotor dreht sich bei der Spannung 3 V mit 1 000 Umdrehungen je Minute (in dieser Aufgabe so gegeben). Die Drehzahl ist zur Spannung proportional. Im Diagramm sind waagerecht die Spannung in V und senkrecht die Drehzahl in Tausend Umdrehungen je Minute aufgetragen. Der Punkt P für 3 V ist eingezeichnet. Wo liegt der Punkt für 6 V?',
        x: 6,
        y: 2,
        xRange: [0, 8],
        yRange: [0, 4],
        cell: 36,
        markers: [{ x: 3, y: 1, label: 'P' }],
        sol: '(6|2)',
        expl: 'Die Drehzahl ist zur Spannung proportional. 6 V sind das Doppelte von 3 V, also ist auch die Drehzahl doppelt so groß: 2 · 1 000 = 2 000 Umdrehungen je Minute. Der Punkt liegt bei (6|2).',
      },
      'Je größer die Spannung am Motor, desto größer ist die Stromstärke und desto größer sind Kraft und Drehzahl. Bei diesem Motor kann man die Drehzahl näherungsweise als proportional zur Spannung ansehen.',
    ),
)

const MOTOR_GROUPS: Record<string, string[]> = {
  wirkungsgrad: ['eta', 'p-nutz'],
}

// ═══ 4. UVW-Regel, elektromotorisches Prinzip ═════════════════════════════════════════════
const U = makeKit('uvw')

const KONV =
  'Benutze die UVW-Regel mit der rechten Hand und der technischen Stromrichtung (Daumen: Strom von Plus nach Minus, Zeigefinger: Magnetfeld von Nord nach Süd, Mittelfinger: Kraft).'

const uvwClick = (k: string, q: string, tx: number, ty: number, expl: string) =>
  U.click(
    k,
    {
      q,
      x: tx,
      y: ty,
      xRange: [0, 10],
      yRange: [0, 10],
      cell: 28,
      markers: [{ x: 5, y: 5, label: 'Leiter' }],
      sol: `(${tx}|${ty})`,
      expl,
    },
    'Die Kraft auf einen stromdurchflossenen Leiter im Magnetfeld steht senkrecht auf der Stromrichtung und senkrecht auf der Feldrichtung. Mit den drei Fingern der rechten Hand lässt sich ihre Richtung finden, wenn man die Reihenfolge Ursache, Vermittlung, Wirkung einhält.',
  )

const uvw = mixedVariants(
  (rng) =>
    U.pair(
      rng,
      'pair-uvw',
      'Die UVW-Regel ordnet jedem Finger eine Größe zu. Ordne zu.',
      [
        ['U – Ursache (Daumen)', 'Richtung des Stromes'],
        ['V – Vermittlung (Zeigefinger)', 'Richtung des Magnetfeldes'],
        ['W – Wirkung (Mittelfinger)', 'Richtung der Kraft auf den Leiter'],
      ],
      'Der Strom ist die Ursache der Kraft. Das Magnetfeld vermittelt die Wirkung. Die Kraft auf den Leiter ist die Wirkung. So kann man die drei Buchstaben und die drei Finger leicht merken.',
      'Bei der UVW-Regel gehören zu den drei Fingern der Hand die drei Größen Strom, Magnetfeld und Kraft. Die Buchstaben stehen für Ursache, Vermittlung und Wirkung.',
    ),
  () =>
    uvwClick(
      'click-kraft-oben',
      `Eine Leiterschaukel hängt im homogenen Magnetfeld zwischen einem Nordpol links und einem Südpol rechts. Das Feld verläuft also von links nach rechts. Durch den Leiter (im Bild der Punkt in der Mitte) fließt der Strom aus der Zeichenebene heraus auf dich zu. ${KONV} Tippe auf die Spitze eines Kraftpfeils der Länge 3 Kästchen, der am Leiter beginnt.`,
      5,
      8,
      'Daumen (Strom) zeigt auf dich zu, Zeigefinger (Feld) nach rechts, dann zeigt der Mittelfinger nach oben. Die Kraft wirkt nach oben, die Leiterschaukel wird angehoben. Der Pfeil endet bei (5|8).',
    ),
  () =>
    uvwClick(
      'click-kraft-unten',
      `Eine Leiterschaukel hängt im homogenen Magnetfeld zwischen einem Nordpol links und einem Südpol rechts, das Feld verläuft also von links nach rechts. Durch den Leiter (im Bild der Punkt in der Mitte) fließt der Strom in die Zeichenebene hinein, von dir weg. ${KONV} Tippe auf die Spitze eines Kraftpfeils der Länge 3 Kästchen, der am Leiter beginnt.`,
      5,
      2,
      'Dreht man den Strom um, ist der Daumen von dir weg gerichtet. Bei Zeigefinger nach rechts zeigt der Mittelfinger jetzt nach unten. Die Kraft wirkt nach unten. Der Pfeil endet bei (5|2).',
    ),
  () =>
    uvwClick(
      'click-kraft-links',
      `Ein Leiter liegt im homogenen Magnetfeld, das von unten nach oben verläuft (Nordpol unten, Südpol oben). Durch den Leiter (im Bild der Punkt in der Mitte) fließt der Strom aus der Zeichenebene heraus auf dich zu. ${KONV} Tippe auf die Spitze eines Kraftpfeils der Länge 3 Kästchen, der am Leiter beginnt.`,
      2,
      5,
      'Daumen (Strom) zeigt auf dich zu, Zeigefinger (Feld) nach oben, dann zeigt der Mittelfinger nach links. Die Kraft wirkt nach links. Der Pfeil endet bei (2|5).',
    ),
  () =>
    uvwClick(
      'click-feldrichtung',
      `Durch einen Leiter (im Bild der Punkt in der Mitte) fließt der Strom aus der Zeichenebene heraus auf dich zu. Der Leiter wird nach oben gedrückt. In welche Richtung verläuft das Magnetfeld? ${KONV} Tippe auf die Spitze eines Feldpfeils der Länge 3 Kästchen, der am Leiter beginnt.`,
      8,
      5,
      'Der Daumen zeigt auf dich zu, der Mittelfinger (Kraft) nach oben. Dann muss der Zeigefinger nach rechts zeigen. Das Feld verläuft von links nach rechts, der Nordpol des Magneten liegt links. Der Pfeil endet bei (8|5).',
    ),
  (rng) =>
    U.mc(
      rng,
      'mc-ausser-ebene',
      `Zwischen einem Nordpol links und einem Südpol rechts verläuft ein Leiter senkrecht. Der Strom fließt in ihm nach oben. ${KONV} In welche Richtung wirkt die Kraft auf den Leiter?`,
      'in die Zeichenebene hinein (von dir weg)',
      ['aus der Zeichenebene heraus (auf dich zu)', 'nach oben', 'nach rechts'],
      'Daumen (Strom) zeigt nach oben, Zeigefinger (Feld) nach rechts. Der Mittelfinger steht senkrecht auf beiden und zeigt von dir weg in die Zeichenebene hinein. Die Kraft steht immer senkrecht auf Strom und Feld, deshalb kommen nach oben und nach rechts nicht infrage.',
      'Die Kraft auf den Leiter steht senkrecht auf der Stromrichtung und senkrecht auf dem Magnetfeld. Sie kann deshalb auch aus der Zeichenebene heraus oder in sie hinein zeigen.',
    ),
  (rng) =>
    U.pair(
      rng,
      'pair-richtungen',
      `In jeder Zeile verläuft ein Leiter in einem Magnetfeld. ${KONV} Ordne jeder Situation die Richtung der Kraft zu.`,
      [
        ['Strom nach rechts, Feld aus der Zeichenebene heraus', 'nach unten'],
        ['Strom nach rechts, Feld in die Zeichenebene hinein', 'nach oben'],
        ['Strom nach oben, Feld aus der Zeichenebene heraus', 'nach rechts'],
        ['Strom nach unten, Feld aus der Zeichenebene heraus', 'nach links'],
      ],
      'Mit der rechten Hand: Strom nach rechts und Feld auf dich zu liefern eine Kraft nach unten. Kehrt man das Feld um, kehrt sich die Kraft um (nach oben). Strom nach oben bei Feld auf dich zu ergibt eine Kraft nach rechts, Strom nach unten die entgegengesetzte Kraft nach links.',
      'Wenn man entweder die Stromrichtung oder die Feldrichtung umkehrt, kehrt sich die Kraftrichtung um. Ändert man beide, bleibt die Kraftrichtung gleich.',
    ),
  (rng) =>
    U.pair(
      rng,
      'cause-umkehr',
      'Ein Leiter hängt im Magnetfeld und wird durch eine Kraft zur Seite gedrückt. Was geschieht, wenn man etwas ändert? Ordne zu.',
      [
        ['Die Stromrichtung wird umgekehrt.', 'Die Kraft zeigt in die Gegenrichtung.'],
        ['Stromrichtung und Magnetpole werden beide vertauscht.', 'Die Kraftrichtung bleibt unverändert.'],
        ['Die Stromstärke wird verdoppelt.', 'Die Kraft wird doppelt so groß.'],
        ['Der Leiter liegt parallel zu den Feldlinien.', 'Es wirkt keine Kraft.'],
      ],
      'Eine Umkehr der Stromrichtung kehrt die Kraftrichtung um. Werden Strom und Feld umgekehrt, heben sich beide Änderungen auf. Die Kraft ist zur Stromstärke proportional. Liegt der Leiter parallel zum Feld, gibt es keine Kraft.',
      'Die Kraft auf den Leiter ist am größten, wenn er senkrecht zu den Feldlinien liegt, und null, wenn er parallel zu ihnen liegt. Außerdem wächst sie mit der Stromstärke.',
      ['Änderung', 'Wirkung'],
    ),
  () =>
    U.ms(
      'ms-faktoren',
      'Von welchen Größen hängt die Kraft auf einen stromdurchflossenen Leiter im Magnetfeld ab?',
      ['von der Stromstärke im Leiter', 'von der Stärke des Magnetfeldes', 'von der Länge des Leiterstücks im Magnetfeld'],
      ['von der Farbe der Isolierung des Leiters', 'von der Länge der Zuleitungen außerhalb des Feldes'],
      'Je größer der Strom, je stärker das Feld und je länger der Leiter im Feld, desto größer ist die Kraft. Die Farbe der Isolierung spielt keine Rolle. Die Zuleitungen außerhalb des Feldes tragen nicht bei, weil dort kein Magnetfeld wirkt.',
      'Nur der Teil des Leiters, der sich im Magnetfeld befindet, erfährt eine Kraft. Diese Kraft wächst, wenn Stromstärke, Feldstärke oder Leiterlänge im Feld größer werden (Je-desto-Zusammenhang).',
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Auf eine Leiterschaukel wirkt bei der Stromstärke 2 A die Kraft 0,1 N (Werte in dieser Aufgabe gegeben). Feld und Länge im Feld bleiben gleich. Wie groß ist die Kraft bei 6 A?', v: 0.3, u: 'N', e: 'Die Kraft ist proportional zur Stromstärke. 6 A sind das Dreifache von 2 A, also ist auch die Kraft dreimal so groß: 3 · 0,1 N = 0,3 N.' },
      { q: 'Ein 10 cm langes Leiterstück im Magnetfeld erfährt bei einer bestimmten Stromstärke die Kraft 0,4 N (Wert in dieser Aufgabe gegeben). Wie groß ist die Kraft, wenn nur noch 5 cm des Leiters im gleichen Feld liegen und der Strom gleich bleibt?', v: 0.2, u: 'N', e: 'Die Kraft ist proportional zur Länge des Leiters im Feld. 5 cm sind die Hälfte von 10 cm, also halbiert sich die Kraft: 0,4 N : 2 = 0,2 N.' },
    ])
    return U.num('prop', s.q, s.v, s.e, 'Bei gleichem Magnetfeld ist die Kraft auf den Leiter zur Stromstärke und zur Länge des Leiters im Feld proportional. Verdoppelt man eine dieser Größen, verdoppelt sich die Kraft.', { unit: s.u })
  },
  () =>
    U.sort(
      'sort-kraft',
      'Eine Leiterschaukel hängt im gleichen Magnetfeld. Ordne die vier Versuche nach der Kraft auf die Schaukel, die kleinste zuerst.',
      ['Strom 1 A, 4 cm im Feld', 'Strom 2 A, 4 cm im Feld', 'Strom 2 A, 8 cm im Feld', 'Strom 4 A, 8 cm im Feld'],
      'Die Kraft ist zum Produkt aus Stromstärke und Länge im Feld proportional: 1·4 = 4, 2·4 = 8, 2·8 = 16, 4·8 = 32 (in A·cm). Je größer das Produkt, desto größer die Kraft.',
      'Wegen der doppelten Abhängigkeit von Stromstärke und Länge muss man beide Größen berücksichtigen. Wird eine Größe verdoppelt, verdoppelt sich die Kraft; werden beide verdoppelt, vervierfacht sie sich.',
      '1 A, 4 cm < 2 A, 4 cm < 2 A, 8 cm < 4 A, 8 cm',
    ),
  () =>
    U.tag(
    coordinateDrawTask({
      question:
        'Eine Leiterschaukel hängt im Magnetfeld, das von links nach rechts verläuft. Der Leiter liegt im Bild bei P(5|5). Der Strom fließt aus der Zeichenebene heraus auf dich zu. Zeichne den Kraftpfeil der Länge 3 Kästchen als Strecke vom Leiter aus. Benutze die UVW-Regel mit der rechten Hand und der technischen Stromrichtung.',
      solutionScene: emptyCoordinateScene({
        xRange: [0, 10],
        yRange: [0, 10],
        snap: 'integer',
        objects: [{ id: 'f', kind: 'segment', x1: 5, y1: 5, x2: 5, y2: 8 }],
      }),
      allowedTools: ['select', 'segment', 'delete'],
      instruction: 'Werkzeug Strecke: tippe erst den Anfangspunkt, dann die Pfeilspitze.',
      snap: 'integer',
      solution: 'Strecke von (5|5) nach (5|8)',
      explanation:
        'Daumen (Strom) zeigt auf dich zu, Zeigefinger (Feld) nach rechts, Mittelfinger (Kraft) nach oben. Der Kraftpfeil beginnt bei (5|5) und endet bei (5|8).',
    }),
      'draw-kraftpfeil',
      'Die Kraft auf einen stromdurchflossenen Leiter im Magnetfeld steht senkrecht auf der Stromrichtung und senkrecht auf der Feldrichtung. Mit der UVW-Regel findet man ihre Richtung eindeutig.',
    ),
  (rng) =>
    U.mc(
      rng,
      'mc-gegenlaeufig',
      'Eine rechteckige Leiterschleife steht im Magnetfeld und wird von Strom durchflossen. Warum beginnt sie sich zu drehen?',
      'Auf die beiden gegenüberliegenden Seiten wirken entgegengesetzt gerichtete Kräfte.',
      [
        'Auf alle vier Seiten wirkt eine Kraft in dieselbe Richtung.',
        'Das Magnetfeld verändert die Stromrichtung ständig.',
        'Der Strom fließt nur durch eine der beiden Seiten.',
      ],
      'In den beiden langen Seiten der Schleife fließt der Strom in entgegengesetzte Richtungen. Nach der UVW-Regel zeigen die Kräfte deshalb in entgegengesetzte Richtungen. Das ergibt ein Drehmoment, das die Schleife dreht.',
      'In einer Leiterschleife fließt der Strom auf der einen Seite hin und auf der gegenüberliegenden Seite zurück. Wegen der umgekehrten Stromrichtung ist auch die Kraft umgekehrt.',
    ),
  (rng) =>
    U.mc(
      rng,
      'mc-totpunkt',
      'In welcher Stellung wirkt auf eine stromdurchflossene Leiterschleife im homogenen Magnetfeld kein Drehmoment?',
      'Wenn die Schleife senkrecht zu den Feldlinien steht (Feldlinien durchstoßen die Schleifenfläche).',
      [
        'Wenn die Schleife parallel zu den Feldlinien steht.',
        'Nur wenn der Strom ausgeschaltet ist.',
        'Wenn die Schleife schräg im Feld steht.',
      ],
      'Steht die Schleifenfläche senkrecht zu den Feldlinien, zeigen die Kräfte auf alle Seiten in der Schleifenebene nach außen oder innen. Sie heben sich auf und drehen die Schleife nicht. In der Stellung parallel zu den Feldlinien ist das Drehmoment am größten.',
      'Ein Motor hat Stellungen, in denen die Kräfte nicht drehen. Dort muss der Polwender die Stromrichtung wechseln. Außerdem sorgt der Schwung dafür, dass die Schleife über diese Stellung hinwegläuft.',
    ),
  () =>
    U.ms(
      'ms-rechte-hand',
      'Welche Aussagen zur UVW-Regel mit der rechten Hand und der technischen Stromrichtung sind richtig?',
      ['Der Daumen zeigt in die technische Stromrichtung.', 'Der Zeigefinger zeigt in Richtung des Magnetfeldes.', 'Der Mittelfinger zeigt in Richtung der Kraft.'],
      ['Der Mittelfinger zeigt in Richtung des Magnetfeldes.', 'Der Daumen zeigt in Richtung der Kraft.'],
      'Daumen steht für die Ursache (Strom), Zeigefinger für die Vermittlung (Magnetfeld) und Mittelfinger für die Wirkung (Kraft). Die drei Finger stehen senkrecht aufeinander, genau wie die drei Richtungen.',
      'Die drei gespreizten Finger der rechten Hand bilden ein Dreibein. Es hilft, Strom, Feld und Kraft in der richtigen Reihenfolge zuzuordnen. Man spricht auch von der Dreifingerregel.',
    ),
  () =>
    U.cloze(
      'cloze-uvw',
      'Ergänze die Bedeutung der Buchstaben in der UVW-Regel.',
      ['U steht für Ursache, V für Vermittlung und W für ', '.'],
      [['Wirkung']],
      'Wirkung',
      'Der Strom ist die Ursache, das Magnetfeld vermittelt, und die Kraft auf den Leiter ist die Wirkung.',
      'Ursache, Vermittlung und Wirkung sind die drei Schritte, die zum Mechanismus der Kraft auf einen Leiter im Magnetfeld gehören.',
    ),
)

const UVW_GROUPS: Record<string, string[]> = {
  kraftpfeil: ['click-kraft-oben', 'draw-kraftpfeil'],
}

// ═══ 5. Spannungsquellen, Klemmspannung, Innenwiderstand ══════════════════════════════════
const Q = makeKit('quelle')

const quelle = mixedVariants(
  (rng) =>
    Q.pair(
      rng,
      'pair-quellen',
      'Ordne jeder Spannungsquelle zu, wie sie elektrische Energie bereitstellt.',
      [
        ['Batterie', 'Chemische Energie wird frei, sie ist nicht wieder aufladbar.'],
        ['Akku', 'Chemische Energie wird frei, er kann wieder aufgeladen werden.'],
        ['Solarzelle', 'Licht wird in elektrische Energie umgewandelt.'],
        ['Generator', 'Bewegungsenergie wird in elektrische Energie umgewandelt.'],
        ['Netzgerät', 'Es wandelt die Netzspannung in eine kleine Spannung um.'],
      ],
      'Batterie und Akku liefern ihre Energie aus einer chemischen Reaktion. Ein Akku kann nach der Entladung wieder aufgeladen werden. Die Solarzelle nutzt Licht, der Generator Bewegung. Ein Netzgerät erzeugt keine Energie, es passt die Netzspannung an.',
      'Eine Spannungsquelle liefert elektrische Energie. Je nach Art kommt diese Energie aus einer chemischen Reaktion, aus Licht oder aus Bewegung.',
    ),
  (rng) =>
    Q.mc(
      rng,
      'mc-leerlauf',
      'Die Spannung einer Batterie wird gemessen, ohne dass ein Gerät angeschlossen ist. Wie heißt dieser Wert?',
      'Leerlaufspannung',
      ['Klemmspannung', 'Nennstrom', 'Innenspannung'],
      'Ohne angeschlossenes Gerät fließt kein Strom. Die dann gemessene Spannung heißt Leerlaufspannung. Sie ist der größte Wert, den die Quelle liefern kann.',
      'Man unterscheidet zwei Messungen an einer Spannungsquelle: ohne angeschlossenes Gerät (Leerlauf) und mit angeschlossenem Gerät (unter Last). Die Namen der beiden Spannungen beziehen sich darauf.',
    ),
  () =>
    Q.meter(
      'meter-leerlauf',
      'Ein Voltmeter ist direkt an eine neue Monozelle angeschlossen. Es ist kein Gerät angeschlossen. Lies die Leerlaufspannung ab.',
      { instrument: 'voltmeter', min: 0, max: 3, major: 0.5, minor: 0.1, unit: 'V', value: 1.6 },
      'Der Zeiger steht auf dem sechsten Teilstrich hinter der 1: 1,6 V. Das ist die Leerlaufspannung der neuen Zelle.',
      'Das Voltmeter wird an die beiden Anschlüsse der Spannungsquelle gelegt. Wenn kein Verbraucher angeschlossen ist, misst es die Leerlaufspannung. Zähle die Teilstriche zwischen den Zahlen genau ab.',
    ),
  () =>
    Q.meter(
      'meter-klemm',
      'Dieselbe Monozelle versorgt jetzt eine Glühlampe, die leuchtet. Ein Voltmeter liegt an den Anschlüssen der Zelle. Lies die Klemmspannung ab.',
      { instrument: 'voltmeter', min: 0, max: 3, major: 0.5, minor: 0.1, unit: 'V', value: 1.3 },
      'Der Zeiger steht auf dem dritten Teilstrich hinter der 1: 1,3 V. Unter Last ist die Klemmspannung kleiner als die Leerlaufspannung.',
      'Wenn ein Gerät angeschlossen ist, fließt Strom, und ein Teil der Spannung fällt am Innenwiderstand der Quelle ab. Das Voltmeter an den Klemmen zeigt dann einen kleineren Wert als im Leerlauf.',
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Eine Batterie hat die Leerlaufspannung 4,5 V. Wird sie belastet, zeigt das Voltmeter an den Klemmen 4,1 V. Um wie viel Volt ist die Spannung durch die Belastung gesunken?', v: 0.4, e: '4,5 V − 4,1 V = 0,4 V. Diese Spannung fällt am Innenwiderstand der Batterie ab.' },
      { q: 'Ein Akku hat die Leerlaufspannung 9,0 V. Wird er belastet, zeigt das Voltmeter an den Klemmen 8,4 V. Um wie viel Volt ist die Spannung durch die Belastung gesunken?', v: 0.6, e: '9,0 V − 8,4 V = 0,6 V. Diese Spannung fällt am Innenwiderstand des Akkus ab.' },
    ])
    return Q.num('abfall', s.q, s.v, s.e, 'Unter Last ist die Klemmspannung kleiner als die Leerlaufspannung. Der Unterschied der beiden Werte ist der Teil der Spannung, der im Innern der Quelle am Innenwiderstand verloren geht.', { unit: 'V' })
  },
  (rng) =>
    Q.pair(
      rng,
      'cause-last',
      'Wie verhält sich die Klemmspannung einer Batterie? Ordne jeder Situation die Folge zu.',
      [
        ['Es ist kein Gerät angeschlossen.', 'Die Klemmspannung ist gleich der Leerlaufspannung.'],
        ['Ein Gerät mit großer Stromstärke wird angeschlossen.', 'Die Klemmspannung sinkt deutlich.'],
        ['Ein Gerät mit sehr kleiner Stromstärke wird angeschlossen.', 'Die Klemmspannung ist nur wenig kleiner als die Leerlaufspannung.'],
        ['Die Batterie ist fast leer und ihr Innenwiderstand ist groß.', 'Schon bei kleiner Last bricht die Klemmspannung stark ein.'],
      ],
      'Je größer der Strom, desto größer ist der Spannungsabfall am Innenwiderstand und desto kleiner ist die Klemmspannung. Eine fast leere Batterie hat einen großen Innenwiderstand, deshalb sinkt die Spannung schon bei kleinem Strom stark.',
      'Der Spannungsabfall am Innenwiderstand wächst mit der Stromstärke. Ohne Strom entsteht kein Abfall, dann ist die Klemmspannung gleich der Leerlaufspannung.',
      ['Situation', 'Folge'],
    ),
  () =>
    Q.ms(
      'ms-innenwiderstand',
      'Welche Aussagen zum Innenwiderstand einer Spannungsquelle sind richtig?',
      ['Jede wirkliche Spannungsquelle hat einen Innenwiderstand.', 'Im Ersatzschaltbild denkt man sich den Innenwiderstand in Reihe zur Quelle.'],
      ['Die Klemmspannung ist immer größer als die Leerlaufspannung.', 'Eine volle und eine leere Batterie haben denselben Innenwiderstand.'],
      'Im Ersatzschaltbild besteht eine reale Quelle aus einer idealen Quelle und einem Widerstand in Reihe. Fließt Strom, fällt an diesem Widerstand Spannung ab. Die Klemmspannung ist deshalb kleiner als die Leerlaufspannung. Der Innenwiderstand wächst, wenn die Batterie entladen wird.',
      'Auch in der Spannungsquelle selbst muss der Strom durch Material fließen, das einen Widerstand hat. Diesen Widerstand fasst man im Innenwiderstand zusammen.',
    ),
  cdVariant({
    key: 'ph:erg:elek:quelle:draw-kennlinie',
    question: 'Eine Batterie hat die Leerlaufspannung 6 V. Bei der Stromstärke 2 A beträgt ihre Klemmspannung 2 V (Werte in dieser Aufgabe gegeben). Die Klemmspannung sinkt gleichmäßig mit der Stromstärke. Zeichne die Kennlinie der Batterie für Stromstärken von 0 bis 2 A (waagerecht I in A, senkrecht U in V).',
    xAxis: { min: 0, max: 4, step: 1, label: 'Stromstärke I in A' },
    yAxis: { min: 0, max: 8, step: 2, label: 'Klemmspannung U in V' },
    domain: [0, 2],
    target: { type: 'samples', points: cdSamplesFromFunction((i) => 6 - 2 * i, 0, 2, 9) },
    tolerance: { abs: 0.6 },
    features: [
      { type: 'startsAt', y: 6, tol: 0.7 },
      { type: 'endsAt', y: 2, tol: 0.7 },
    ],
    solution: 'Fallende Gerade von (0 | 6) nach (2 | 2).',
    explanation: 'Ohne Strom (I = 0) ist die Klemmspannung gleich der Leerlaufspannung: Punkt (0|6). Bei 2 A beträgt sie 2 V: Punkt (2|2). Die Kennlinie ist die fallende Gerade durch beide Punkte, pro Ampere sinkt die Spannung um 2 V.',
    fw: 'Die Kennlinie einer Spannungsquelle zeigt, wie die Klemmspannung mit der Stromstärke fällt. Bei ohmschem Innenwiderstand ist sie eine Gerade, die bei der Leerlaufspannung beginnt.',
  }),
  () =>
    Q.click(
      'click-kennlinie',
      {
        q: 'Für eine Batterie ist die Klemmspannung U in Abhängigkeit von der Stromstärke I aufgetragen. Die Kennlinie ist eine Gerade durch die Punkte (0|6) und (2|2), die Werte sind in V und A. Der Punkt (2|2) ist markiert. Wo liegt der Punkt für die Stromstärke 1 A?',
        x: 1,
        y: 4,
        xRange: [0, 4],
        yRange: [0, 8],
        cell: 36,
        markers: [{ x: 2, y: 2, label: 'Q' }],
        sol: '(1|4)',
        expl: 'Von 0 A bis 2 A sinkt die Klemmspannung um 4 V, also sinkt sie je Ampere um 2 V. Bei 1 A sind es 6 V − 2 V = 4 V. Der Punkt liegt bei (1|4).',
      },
      'Auf einer geraden Kennlinie ändert sich die Klemmspannung bei gleichen Stromänderungen um gleich viel. Aus zwei bekannten Punkten kann man deshalb jeden Zwischenwert ablesen.',
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Drei Batterien mit je 1,5 V werden in Reihe geschaltet. Wie groß ist die Gesamtspannung?', v: 4.5, e: 'Bei der Reihenschaltung addieren sich die Spannungen: 3 · 1,5 V = 4,5 V.' },
      { q: 'Vier Batterien mit je 1,5 V werden in Reihe geschaltet. Wie groß ist die Gesamtspannung?', v: 6, e: 'Bei der Reihenschaltung addieren sich die Spannungen: 4 · 1,5 V = 6 V.' },
    ])
    return Q.num('reihe', s.q, s.v, s.e, 'Schaltet man Batterien so hintereinander, dass der Pluspol der einen am Minuspol der nächsten liegt, addieren sich ihre Spannungen. Das nutzt man zum Beispiel in der Taschenlampe.', { unit: 'V' })
  },
  () =>
    Q.num(
      'parallel-kapazitaet',
      'Zwei gleiche Akkus mit je 2 000 mAh werden parallel geschaltet. Wie groß ist die Gesamtkapazität der Schaltung in mAh?',
      4000,
      'Bei der Parallelschaltung bleibt die Spannung gleich, die Kapazitäten addieren sich: 2 000 mAh + 2 000 mAh = 4 000 mAh.',
      'Die Kapazität eines Akkus gibt an, wie lange er einen bestimmten Strom liefern kann. Schaltet man gleiche Akkus parallel, können sie gemeinsam länger Strom liefern, die Spannung ändert sich nicht.',
      { unit: 'mAh' },
    ),
  (rng) =>
    Q.mc(
      rng,
      'mc-parallel',
      'Zwei gleiche Batterien mit je 1,5 V werden parallel geschaltet. Was gilt für die Schaltung?',
      'Die Spannung beträgt weiter 1,5 V, die Schaltung kann den Strom aber länger liefern.',
      [
        'Die Spannung beträgt 3,0 V und die Schaltung hält gleich lange.',
        'Die Spannung beträgt 0,75 V und die Schaltung hält doppelt so lange.',
        'Die Spannung beträgt 1,5 V und die Schaltung hält nur halb so lange.',
      ],
      'Bei der Parallelschaltung liegen beide Batterien an derselben Spannung. Der Strom teilt sich auf beide auf, jede Batterie wird weniger belastet. Deshalb reicht die gemeinsame Ladung länger.',
      'Reihenschaltung vergrößert die Spannung, Parallelschaltung vergrößert die Kapazität. Das gilt für gleiche Batterien und Akkus.',
    ),
  () =>
    Q.circuit(
      'circuit-reihe',
      {
        question: 'Baue eine Schaltung, in der die beiden Batterien B1 und B2 in Reihe geschaltet sind und gemeinsam die Lampe L1 versorgen.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B1', label: 'B1' },
          { kind: 'battery', id: 'B2', label: 'B2' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [{ type: 'closedLoop', through: ['B1', 'B2', 'L1'] }, { type: 'series', a: 'B1', b: 'B2' }],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B1', col: 1, row: 0 },
          { id: 'B2', col: 2, row: 0 },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'c3', col: 3, row: 1, rot: 3 },
          { id: 'L1', col: 2, row: 1 },
          { id: 'w1', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'B1, B2 und die Lampe L1 liegen in einem einzigen Kreis hintereinander.',
        explanation: 'In der Reihenschaltung liegt der Minuspol der einen Batterie am Pluspol der anderen. Dann addieren sich die Spannungen, und die Lampe bekommt die doppelte Spannung einer einzelnen Batterie.',
      },
      'Bei der Reihenschaltung von Spannungsquellen werden die Batterien hintereinander in denselben Stromkreis gelegt. Der Strom fließt nacheinander durch beide.',
    ),
  (rng) =>
    Q.classify(
      rng,
      'classify-aufladbar',
      'Ist die Spannungsquelle wiederaufladbar? Ordne zu.',
      ['wiederaufladbar (Akku)', 'nicht wiederaufladbar (Batterie)'],
      [
        ['Akku im Smartphone', 0],
        ['Alkali-Mangan-Batterie in der Fernbedienung', 1],
        ['Autobatterie (Blei-Akkumulator)', 0],
        ['Zink-Kohle-Batterie', 1],
        ['Lithium-Ionen-Akku im Laptop', 0],
        ['Knopfzelle in einer Armbanduhr', 1],
      ],
      'Akkus enthalten eine chemische Reaktion, die man durch Laden wieder umkehren kann. Batterien werden nur einmal entladen. Auch die Autobatterie ist ein Akku, denn sie wird bei der Fahrt wieder geladen.',
      'Der Name „Batterie“ wird im Alltag auch für Akkus verwendet. Physikalisch ist der Unterschied wichtig: Nur Akkus können durch Zufuhr elektrischer Energie wieder aufgeladen werden.',
    ),
  () =>
    Q.sort(
      'sort-spannung',
      'Ordne die Spannungsquellen nach ihrer üblichen Nennspannung, die kleinste zuerst.',
      ['Mignonzelle (AA): 1,5 V', 'Blockbatterie: 9 V', 'Autobatterie: 12 V', 'Steckdose im Haus: 230 V'],
      'Eine Mignonzelle liefert 1,5 V, eine Blockbatterie 9 V, eine Autobatterie 12 V. Die Steckdose im Haus hat 230 V.',
      'Die Nennspannung ist der übliche Wert, den ein Hersteller angibt. Sie ist bei Batterien und Akkus ein Maß für die chemische Zusammensetzung und die Zahl der in Reihe liegenden Zellen.',
      '1,5 V < 9 V < 12 V < 230 V',
    ),
  () =>
    Q.meter(
      'meter-einstellen',
      'Stelle am Voltmeter die Leerlaufspannung einer neuen 9-V-Blockbatterie ein.',
      { instrument: 'voltmeter', mode: 'set', min: 0, max: 10, major: 2, minor: 0.5, unit: 'V', value: 9 },
      'Die Blockbatterie hat die Nennspannung 9 V. Der Zeiger steht zwei Teilstriche hinter der 8: 9 V.',
      'Die Leerlaufspannung einer neuen Batterie liegt in der Nähe ihrer Nennspannung. Auf der Skala zählt man die Teilstriche zwischen den Zahlen ab, um den Zeiger genau zu platzieren.',
    ),
  (rng) =>
    Q.mc(
      rng,
      'mc-warum-sinkt',
      'Eine Batterie wird mit einem Gerät belastet, durch das ein großer Strom fließt. Warum sinkt dabei die Klemmspannung?',
      'Im Innern der Batterie fällt am Innenwiderstand eine Spannung ab, die mit dem Strom wächst.',
      [
        'Die Batterie verliert sofort ihre ganze Ladung.',
        'Das Gerät erzeugt selbst eine Gegenspannung.',
        'Die Elektronen werden durch den großen Strom langsamer.',
      ],
      'Der Strom muss auch durch das Innere der Batterie fließen. Dort hat er den Innenwiderstand zu überwinden und verursacht einen Spannungsabfall. Er wächst mit dem Strom, daher bleibt für das Gerät weniger Spannung übrig.',
      'Von der Leerlaufspannung geht der Spannungsabfall am Innenwiderstand ab. Das Ergebnis ist die Klemmspannung, die am angeschlossenen Gerät anliegt.',
    ),
)

const QUELLE_GROUPS: Record<string, string[]> = {
  kennlinie: ['draw-kennlinie', 'click-kennlinie'],
}

export const PHYSIK_ERG_ELEK_PART2: PhysikErgTopic[] = [
  ergTopic('ph-erg-elek-elektromotor-gleichstrom', 'Elektromotor und Gleichstrommotor: Aufbau, Wirkprinzip, Anwendung', 'hs', withScenarioGroups('motor', MOTOR_GROUPS, motor)),
  ergTopic('ph-erg-elek-uvw-regel-motor', 'UVW-Regel, elektromotorisches Prinzip und Gleichstrommotor (Gymnasium)', 'gym', withScenarioGroups('uvw', UVW_GROUPS, uvw)),
  ergTopic('ph-erg-elek-spannungsquellen-klemmspannung', 'Spannungsquellen: Leerlaufspannung, Klemmspannung, Innenwiderstand (qualitativ)', 'hs', withScenarioGroups('quelle', QUELLE_GROUPS, quelle)),
]
