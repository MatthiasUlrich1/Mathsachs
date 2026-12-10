/**
 * Physik-Ergaenzungspool, Gruppe Elektrik, Teil 4 (handgeschriebene Aufgaben, alle gym):
 *   - ph-erg-elek-potenziometer-spannungsteiler  Potenziometer, Spannungsteiler U1/U2 = R1/R2
 *   - ph-erg-elek-elektromagnet                  Magnetfeld um Leiter und Spule, Elektromagnet
 *   - ph-erg-elek-selbstinduktion                Selbstinduktion, Lenz, Abschaltfunke (qualitativ)
 *
 * Konventionen: technische Stromrichtung; Rechte-Hand-Regel fuer die Spule: Finger in Stromrichtung der
 * Windungen, Daumen zeigt zum Nordpol. Verlaufskurven der Selbstinduktion sind als Modell in der Aufgabe gegeben.
 */
import { pick } from '../lib/rng'
import { ergTopic, makeKit, withScenarioGroups } from './physikErgElekKit'
import { mixedVariants, paramSliderTask } from './taskHelpers'
import type { PhysikErgTopic } from './physikErgaenzung'
import { cdSamplesFromFunction, cdVariant } from './physikErgWidgetKit'

// ═══ 9. Potenziometer, Spannungsteiler ════════════════════════════════════════════════════
const P = makeKit('poti')

const poti = mixedVariants(
  (rng) =>
    P.pair(
      rng,
      'pair-aufbau',
      'Ein Potenziometer hat drei Anschlüsse. Ordne jedem Teil seine Aufgabe zu.',
      [
        ['Widerstandsbahn', 'Bahn aus Widerstandsmaterial zwischen den beiden äußeren Anschlüssen'],
        ['Äußere Anschlüsse', 'werden an die Spannungsquelle gelegt'],
        ['Schleifer', 'gleitet auf der Bahn und greift eine Teilspannung ab'],
        ['Mittelanschluss', 'führt die abgegriffene Teilspannung zum Verbraucher'],
      ],
      'Die Spannung der Quelle liegt über der ganzen Widerstandsbahn. Der Schleifer berührt die Bahn an einer wählbaren Stelle. Zwischen Schleifer und einem Ende liegt nur ein Teil der Spannung.',
      'Ein Potenziometer ist ein Widerstand mit verschiebbarem Abgriff. Je nach Schleiferstellung ändert sich das Teilungsverhältnis der Bahn.',
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Zwei Widerstände R1 = 100 Ω und R2 = 300 Ω liegen in Reihe an der Spannung 12 V. Wie groß ist die Teilspannung U2 am Widerstand R2?', v: 9, e: 'Gesamtwiderstand 400 Ω. Der Strom ist I = 12 V : 400 Ω = 0,03 A. Dann ist U2 = R2 · I = 300 Ω · 0,03 A = 9 V.' },
      { q: 'Zwei Widerstände R1 = 200 Ω und R2 = 100 Ω liegen in Reihe an der Spannung 6 V. Wie groß ist die Teilspannung U2 am Widerstand R2?', v: 2, e: 'Gesamtwiderstand 300 Ω. Der Strom ist I = 6 V : 300 Ω = 0,02 A. Dann ist U2 = R2 · I = 100 Ω · 0,02 A = 2 V.' },
    ])
    return P.num('teiler', s.q, s.v, s.e, 'In der Reihenschaltung fließt durch beide Widerstände derselbe Strom. Die Gesamtspannung verteilt sich so, dass an jedem Widerstand die Spannung U = R · I anliegt. Zuerst bestimmt man deshalb die Stromstärke aus Gesamtspannung und Gesamtwiderstand.', { unit: 'V' })
  },
  () =>
    P.num(
      'verhaeltnis',
      'In einer Reihenschaltung ist R1 = 40 Ω und R2 = 10 Ω. Am Widerstand R2 liegt die Spannung 2 V. Wie groß ist die Spannung U1 am Widerstand R1?',
      8,
      'Es gilt U1 : U2 = R1 : R2 = 40 Ω : 10 Ω = 4. Also ist U1 = 4 · 2 V = 8 V.',
      'In der Reihenschaltung verhalten sich die Teilspannungen wie die zugehörigen Widerstände. Der größere Widerstand erhält die größere Teilspannung.',
      { unit: 'V' },
    ),
  () =>
    P.num(
      'schleifer',
      'Ein Potenziometer mit gleichmäßiger Bahn liegt an 10 V. Der Schleifer steht bei 30 % der Bahnlänge, vom Minuspol aus gemessen. Welche Spannung wird zwischen Schleifer und Minuspol abgegriffen?',
      3,
      'Bei gleichmäßiger Bahn ist die Teilspannung proportional zur Länge: 30 % von 10 V = 0,3 · 10 V = 3 V.',
      'Bei einer gleichmäßigen Widerstandsbahn ist der Widerstand proportional zur Länge. Dann ist auch die abgegriffene Spannung proportional zum Abstand des Schleifers vom Bezugspol.',
      { unit: 'V' },
    ),
  () =>
    P.meter(
      'meter-teil',
      'Ein Potenziometer liegt an 10 V. Ein Voltmeter misst die Teilspannung zwischen Schleifer und Minuspol. Lies die Teilspannung ab.',
      { instrument: 'voltmeter', min: 0, max: 10, major: 2, minor: 0.5, unit: 'V', value: 3.5 },
      'Der Zeiger steht auf dem dritten Teilstrich hinter der 2, also bei 3,5 V.',
      'Die Teilspannung am Potenziometer kann jeden Wert zwischen 0 V und der Quellenspannung annehmen. Auf der Skala zählt man die Teilstriche zwischen den Zahlen ab.',
    ),
  () =>
    P.tag(
      paramSliderTask({
        question: 'Ein Potenziometer mit gleichmäßiger Bahn liegt an 10 V. Stelle den Schleifer so ein, dass zwischen Schleifer und Minuspol 4 V abgegriffen werden. Die Stellung wird in Prozent der Bahnlänge vom Minuspol aus angegeben.',
        params: [{ id: 'p', label: 'Schleiferstellung in %', min: 0, max: 100, step: 10, start: 0 }],
        correct: { p: 40 },
        solution: '40 %',
        explanation: 'Die Teilspannung ist proportional zur Bahnlänge. 4 V sind 4/10 der Quellenspannung 10 V, der Schleifer muss also bei 40 % stehen.',
      }),
      'slider-schleifer',
      'Bei gleichmäßiger Bahn teilt der Schleifer die Spannung im Verhältnis der Längenabschnitte. Man setzt die gewünschte Teilspannung ins Verhältnis zur Quellenspannung.',
    ),
  () =>
    P.circuit(
      'circuit-teiler',
      {
        question: 'Baue einen Spannungsteiler aus der Batterie, den Widerständen R1 und R2 und dem Voltmeter V1: R1 und R2 liegen im Stromkreis, das Voltmeter misst die Spannung am Widerstand R2.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'resistor', id: 'R2', label: 'R2' },
          { kind: 'voltmeter', id: 'V1', label: 'V1' },
          { kind: 'tee', id: 't1' },
          { kind: 'tee', id: 't2' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['R1', 'R2'] },
          { type: 'parallel', a: 'V1', b: 'R2' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'c2', col: 0, row: 2 },
          { id: 'w1', col: 1, row: 0 },
          { id: 't1', col: 2, row: 0 },
          { id: 'c3', col: 3, row: 0, rot: 2 },
          { id: 'V1', col: 2, row: 1, rot: 1 },
          { id: 'R2', col: 3, row: 1, rot: 1 },
          { id: 'R1', col: 1, row: 2 },
          { id: 't2', col: 2, row: 2, rot: 2 },
          { id: 'c4', col: 3, row: 2, rot: 3 },
        ],
        solution: 'R1 und R2 liegen in Reihe an der Batterie, das Voltmeter liegt parallel zu R2.',
        explanation: 'In der Reihenschaltung teilt sich die Spannung auf R1 und R2 auf. Ein Voltmeter wird immer parallel zu dem Bauteil geschaltet, dessen Spannung man messen will, hier also zu R2.',
      },
      'Beim Spannungsteiler liegen zwei Widerstände in Reihe an der Quelle. Die Teilspannung greift man an einem der beiden Widerstände ab und misst sie mit einem Voltmeter parallel dazu.',
    ),
  (rng) =>
    P.mc(
      rng,
      'mc-regelbereich',
      'Eine Lampe soll mit einem Potenziometer von ganz dunkel bis zur vollen Helligkeit geregelt werden. Welche Schaltung ist dafür nötig?',
      'Der Spannungsteiler: Quelle an beiden äußeren Anschlüssen, Lampe zwischen Schleifer und einem Ende.',
      [
        'Das Potenziometer in Reihe mit der Lampe, dann sinkt die Spannung an der Lampe nie unter einen Mindestwert.',
        'Die Lampe an beide äußeren Anschlüsse, die Quelle am Schleifer.',
        'Das Potenziometer parallel zur Quelle, ohne die Lampe am Schleifer anzuschließen.',
      ],
      'Im Spannungsteiler lässt sich die Spannung an der Lampe von 0 V bis zur vollen Quellenspannung einstellen. Bei der Reihenschaltung bleibt immer der Widerstand der Lampe im Kreis, ihre Spannung wird dort nie ganz null.',
      'Zwei Schaltungen kommen für das Regeln in Frage: der Vorwiderstand und der Spannungsteiler. Nur der Spannungsteiler erreicht den vollen Regelbereich von 0 V bis U.',
    ),
  () =>
    P.ms(
      'ms-anwendungen',
      'Wo wird ein Potenziometer eingesetzt?',
      ['als Lautstärkeregler an einem Verstärker', 'als Dimmer-Drehknopf für Lampen', 'als Abgriff in einem Joystick-Sensor'],
      ['als Schmelzsicherung im Haus', 'als Transformator für die Netzspannung'],
      'Ein Potenziometer stellt eine Spannung stufenlos ein. Deshalb steckt es in Lautstärkereglern, Dimmern und Sensoren, bei denen eine Stellung in eine Spannung umgesetzt wird. Eine Sicherung und ein Transformator haben andere Aufgaben.',
      'Das Potenziometer wandelt eine Drehung oder Verschiebung in eine Spannung um. Auf diese Weise können Geräte Einstellungen des Menschen erkennen.',
    ),
  (rng) =>
    P.pair(
      rng,
      'cause-schleifer',
      'Ein Potenziometer mit gleichmäßiger Bahn liegt an der Spannung U. Was geschieht mit der Teilspannung zwischen Schleifer und Minuspol? Ordne zu.',
      [
        ['Der Schleifer steht am Minuspol-Ende.', 'Die Teilspannung ist 0 V.'],
        ['Der Schleifer steht in der Mitte der Bahn.', 'Die Teilspannung ist halb so groß wie U.'],
        ['Der Schleifer steht am Pluspol-Ende.', 'Die Teilspannung ist gleich U.'],
        ['Die Quellenspannung wird verdoppelt (Schleifer unverändert).', 'Auch die Teilspannung wird doppelt so groß.'],
      ],
      'Bei gleichmäßiger Bahn ist die Teilspannung proportional zur Länge zwischen Schleifer und Minuspol. Am Anfang ist die Länge null, in der Mitte die Hälfte und am Ende die ganze Bahn. Bei doppelter Quellenspannung verdoppelt sich jede Teilspannung.',
      'Der Schleifer teilt die Bahn in zwei Abschnitte. Die Teilspannungen verhalten sich wie die Widerstände der beiden Abschnitte.',
      ['Situation', 'Teilspannung'],
    ),
  () =>
    P.sort(
      'sort-teiler',
      'Zwei Widerstände liegen jeweils in Reihe an der Spannung 12 V. Ordne die Schaltungen nach der Spannung am Widerstand R2, die kleinste zuerst.',
      ['R1 = 300 Ω, R2 = 100 Ω', 'R1 = 200 Ω, R2 = 100 Ω', 'R1 = 100 Ω, R2 = 100 Ω', 'R1 = 100 Ω, R2 = 300 Ω'],
      'Die Spannung an R2 ist U · R2 : (R1 + R2): 3 V bei 100 : 400, 4 V bei 100 : 300, 6 V bei 100 : 200 und 9 V bei 300 : 400.',
      'Die Teilspannung an R2 hängt vom Verhältnis von R2 zum Gesamtwiderstand ab. Ein größerer Anteil am Gesamtwiderstand bedeutet eine größere Teilspannung.',
      '3 V < 4 V < 6 V < 9 V',
    ),
  () =>
    P.click(
      'click-kennlinie',
      {
        q: 'Ein Potenziometer liegt an 10 V. Im Diagramm ist waagerecht die Schleiferstellung in Einheiten von 10 % der Bahnlänge (vom Minuspol aus) und senkrecht die abgegriffene Spannung in V aufgetragen. Der Punkt P(2|2) ist eingezeichnet. Wo liegt der Punkt für die Schleiferstellung 70 %?',
        x: 7,
        y: 7,
        xRange: [0, 10],
        yRange: [0, 10],
        cell: 26,
        markers: [{ x: 2, y: 2, label: 'P' }],
        sol: '(7|7)',
        expl: 'Bei 20 % werden 2 V abgegriffen. Die Teilspannung ist proportional zur Stellung, also gehören 70 % zu 7 V. Der Punkt liegt bei (7|7).',
      },
      'Bei gleichmäßiger Bahn ist die Teilspannung proportional zur Schleiferstellung. Die Kennlinie ist eine Ursprungsgerade.',
    ),
  (rng) =>
    P.classify(
      rng,
      'classify-schaltungen',
      'Gehört die Eigenschaft zum Vorwiderstand (Regelwiderstand in Reihe) oder zum Spannungsteiler? Ordne zu.',
      ['Vorwiderstand', 'Spannungsteiler'],
      [
        ['Die Spannung am Verbraucher lässt sich von 0 V bis zur Quellenspannung einstellen.', 1],
        ['Der Regelwiderstand liegt in Reihe mit dem Verbraucher.', 0],
        ['Der Verbraucher liegt zwischen Schleifer und einem Ende der Bahn.', 1],
        ['Die Spannung am Verbraucher bleibt immer größer als 0 V.', 0],
      ],
      'Beim Vorwiderstand bleibt der Verbraucher stets im Stromkreis, deshalb liegt an ihm immer eine Restspannung. Beim Spannungsteiler wird die Spannung zwischen Schleifer und Ende abgegriffen und kann bis auf null sinken.',
      'Es gibt zwei Möglichkeiten, einen Verbraucher mit einem Regelwiderstand zu steuern. Sie unterscheiden sich im Regelbereich und in der Belastung der Quelle.',
    ),
  () =>
    P.cloze(
      'cloze-verhaeltnis',
      'Ergänze den Satz zur Reihenschaltung zweier Widerstände.',
      ['Die Teilspannungen verhalten sich wie die zugehörigen ', '.'],
      [['Widerstände', 'Widerstandswerte']],
      'Widerstände',
      'Durch beide Widerstände fließt derselbe Strom, die Spannung ist U = R · I. Deshalb ist das Verhältnis der Spannungen gleich dem Verhältnis der Widerstände.',
      'Der Quotient der Teilspannungen U1 : U2 ist gleich dem Quotienten der Widerstände R1 : R2. Mit dieser Beziehung lassen sich Teilspannungen ohne Strom berechnen.',
    ),
  (rng) =>
    P.pair(
      rng,
      'pair-einsatz',
      'Was stellt das Potenziometer in diesem Gerät ein? Ordne zu.',
      [
        ['Lautstärkeregler', 'die Spannung am Eingang des Verstärkers'],
        ['Dimmer', 'die Spannung an der Lampe und damit ihre Helligkeit'],
        ['Joystick-Sensor', 'eine Spannung, die der Stellung des Hebels entspricht'],
        ['Drehregler am Netzgerät', 'die Ausgangsspannung des Geräts'],
      ],
      'In allen Beispielen wird eine mechanische Stellung in eine Spannung umgesetzt, die das Gerät auswertet oder verwendet.',
      'Ein Potenziometer liefert eine einstellbare Spannung. Das macht es zu einem einfachen Bedienelement und Sensor.',
    ),
)

const POTI_GROUPS: Record<string, string[]> = {
  schleifer10: ['schleifer', 'slider-schleifer'],
  reihenteiler: ['teiler', 'sort-teiler'],
}

// ═══ 10. Elektromagnet ═══════════════════════════════════════════════════════════════════
const E = makeKit('magnet')

const magnet = mixedVariants(
  (rng) =>
    E.pair(
      rng,
      'pair-regel',
      'Mit der Rechte-Hand-Regel findet man die Richtung des Magnetfeldes. Ordne zu.',
      [
        ['Gerader Leiter: Daumen der rechten Hand', 'zeigt in die technische Stromrichtung'],
        ['Gerader Leiter: gekrümmte Finger', 'zeigen in die Richtung der Feldlinien um den Leiter'],
        ['Spule: gekrümmte Finger', 'zeigen in die Stromrichtung der Windungen'],
        ['Spule: Daumen', 'zeigt zum Nordpol der Spule'],
      ],
      'Beim geraden Leiter gibt der Daumen die Stromrichtung vor, die Finger umgreifen den Leiter wie die Feldlinien. Bei der Spule ist es umgekehrt: Die Finger folgen dem Strom, der Daumen zeigt zum Nordpol.',
      'Die Rechte-Hand-Regel verbindet Stromrichtung und Magnetfeldrichtung. Sie gilt für die technische Stromrichtung von Plus nach Minus.',
    ),
  (rng) =>
    E.mc(
      rng,
      'mc-leiter',
      'Wie verlaufen die Feldlinien um einen geraden, stromdurchflossenen Leiter?',
      'als Kreise um den Leiter, in Ebenen senkrecht zum Leiter',
      ['als Geraden, die vom Leiter wegzeigen', 'als Geraden, parallel zum Leiter', 'als Kreise, die den Leiter an einem Punkt berühren'],
      'Die Feldlinien sind geschlossene Kreise, die den Leiter umgeben. Ihre Ebenen stehen senkrecht zur Stromrichtung. Mit der Rechten-Hand-Regel findet man ihren Umlaufsinn.',
      'Das Magnetfeld des geraden Leiters hat weder Anfang noch Ende. Es umkreist den Strom und wird mit wachsendem Abstand schwächer.',
    ),
  (rng) =>
    E.mc(
      rng,
      'mc-spule',
      'Welchem bekannten Magneten ähnelt das Magnetfeld einer lang gestreckten, stromdurchflossenen Spule?',
      'dem Stabmagneten mit Nord- und Südpol an den Enden',
      ['einem Hufeisenmagneten mit gleichen Polen', 'einer Magnetnadel ohne Pole', 'einem Magneten mit nur einem Pol'],
      'Im Innern der Spule verlaufen die Feldlinien gerade und parallel, außen schließen sie sich von einem Ende zum anderen. Das entspricht dem Feldlinienbild eines Stabmagneten.',
      'Eine Spule bündelt die Felder der einzelnen Windungen. Dadurch entsteht ein starkes Feld im Innern und ein Feld außen, das dem eines Stabmagneten gleicht.',
    ),
  () =>
    E.ms(
      'ms-erhoehen',
      'Wie kann man die Anziehungskraft eines Elektromagneten vergrößern?',
      ['die Windungszahl der Spule erhöhen', 'die Stromstärke erhöhen', 'einen Eisenkern in die Spule schieben'],
      ['den Draht der Spule rot anstreichen', 'die Spule nur kurz anschließen'],
      'Mehr Windungen, ein größerer Strom und ein Eisenkern verstärken das Feld. Die Farbe des Drahtes spielt keine Rolle, und die Anziehungskraft hängt vom Strom und nicht davon ab, wie kurz man ihn einschaltet.',
      'Das Feld einer Spule wächst mit der Windungszahl und mit der Stromstärke. Ein Eisenkern wird selbst magnetisch und verstärkt das Feld stark.',
    ),
  (rng) =>
    E.pair(
      rng,
      'cause-aenderung',
      'Was geschieht, wenn man am Elektromagneten etwas ändert? Ordne zu.',
      [
        ['Die Windungszahl wird verdoppelt.', 'Das Feld wird stärker.'],
        ['Ein Eisenkern wird in die Spule geschoben.', 'Das Feld wird sehr viel stärker.'],
        ['Die Stromrichtung wird umgekehrt.', 'Nord- und Südpol vertauschen sich.'],
        ['Der Strom wird abgeschaltet.', 'Der Magnetismus verschwindet fast vollständig.'],
      ],
      'Windungszahl und Stromstärke erhöhen das Feld. Ein Eisenkern verstärkt es um ein Vielfaches. Kehrt man den Strom um, kehrt sich auch das Feld um. Ohne Strom hat ein Kern aus weichem Eisen kaum noch Magnetismus.',
      'Der große Vorteil eines Elektromagneten ist, dass man ihn ein- und ausschalten und in der Stärke und Richtung ändern kann.',
      ['Änderung', 'Folge'],
    ),
  () =>
    E.click(
      'click-nordpol-rechts',
      {
        q: 'Eine Spule liegt waagerecht. Auf der dir zugewandten Seite der Windungen fließt der Strom (technische Stromrichtung) von oben nach unten. Die beiden Enden der Spule sind mit A (links) und B (rechts) markiert. Tippe auf das Ende, das der Nordpol ist.',
        x: 9,
        y: 5,
        xRange: [0, 10],
        yRange: [0, 10],
        cell: 26,
        markers: [{ x: 1, y: 5, label: 'A' }, { x: 9, y: 5, label: 'B' }],
        sol: 'Ende B (rechts), bei (9|5)',
        expl: 'Rechte-Hand-Regel für die Spule: Die Finger zeigen in Stromrichtung der Windungen, der Daumen zum Nordpol. Auf der Vorderseite fließt der Strom nach unten, auf der Rückseite nach oben. Der Daumen zeigt dann nach rechts: Der Nordpol liegt bei B.',
      },
      'Die Pole einer Spule ergeben sich aus der Stromrichtung in den Windungen. Mit der Rechten-Hand-Regel für die Spule kann man den Nordpol bestimmen.',
    ),
  () =>
    E.click(
      'click-nordpol-links',
      {
        q: 'Eine Spule liegt waagerecht. Auf der dir zugewandten Seite der Windungen fließt der Strom (technische Stromrichtung) von unten nach oben. Die beiden Enden der Spule sind mit A (links) und B (rechts) markiert. Tippe auf das Ende, das der Nordpol ist.',
        x: 1,
        y: 5,
        xRange: [0, 10],
        yRange: [0, 10],
        cell: 26,
        markers: [{ x: 1, y: 5, label: 'A' }, { x: 9, y: 5, label: 'B' }],
        sol: 'Ende A (links), bei (1|5)',
        expl: 'Kehrt man die Stromrichtung gegenüber der vorigen Anordnung um, vertauschen sich die Pole. Die Finger folgen dem Strom, der Daumen zeigt jetzt nach links: Der Nordpol liegt bei A.',
      },
      'Kehrt man die Stromrichtung in der Spule um, vertauschen sich Nord- und Südpol. Das ist ein Hinweis darauf, dass die Felder der einzelnen Windungen zusammenwirken.',
    ),
  (rng) =>
    E.pair(
      rng,
      'pair-anwendung',
      'Wie wird der Elektromagnet in diesem Gerät genutzt? Ordne zu.',
      [
        ['Relais', 'Ein kleiner Strom schaltet über den Magneten einen großen Strom.'],
        ['Klingel', 'Der Magnet zieht einen Klöppel an, der die Glocke schlägt.'],
        ['Schrottplatzkran', 'Der Magnet hebt Eisenteile und lässt sie nach dem Abschalten los.'],
        ['Lautsprecher', 'Eine Spule im Feld eines Magneten bewegt die Membran.'],
      ],
      'Alle Geräte nutzen, dass man das Magnetfeld mit dem Strom steuern kann: Es lässt sich ein- und ausschalten und im Takt eines Signals verändern.',
      'Elektromagneten sind steuerbar. Deshalb werden sie als Schalter, Antrieb oder Hebezeug eingesetzt.',
    ),
  () =>
    E.sort(
      'sort-staerke',
      'Vier Elektromagnete haben unterschiedliche Spulen. Ordne sie nach der Stärke ihres Magnetfeldes, die schwächste zuerst.',
      ['100 Windungen, 1 A, ohne Kern', '200 Windungen, 1 A, ohne Kern', '200 Windungen, 2 A, ohne Kern', '200 Windungen, 2 A, mit Eisenkern'],
      'Das Feld ist ungefähr proportional zum Produkt aus Windungszahl und Stromstärke: 100, 200 und 400. Der Eisenkern verstärkt das Feld der letzten Spule noch einmal um ein Vielfaches.',
      'Windungszahl, Stromstärke und Kernmaterial wirken zusammen. Werden zwei Größen größer, ist das Feld meist deutlich stärker.',
      '100 W < 200 W < 200 W und 2 A < mit Eisenkern',
    ),
  () =>
    E.meter(
      'meter-spule',
      'Ein Elektromagnet wird von einem Netzgerät betrieben. Lies am Amperemeter die Stromstärke durch die Spule ab.',
      { instrument: 'amperemeter', min: 0, max: 3, major: 0.5, minor: 0.1, unit: 'A', value: 1.2 },
      'Der Zeiger steht zwei Teilstriche hinter der 1: 1,2 A.',
      'Die Stromstärke bestimmt die Stärke des Magnetfeldes der Spule. Zwischen zwei Zahlen liegen hier fünf Teilstriche.',
    ),
  () =>
    E.ms(
      'ms-eisenkern',
      'Welche Aussagen zum Eisenkern in einer Spule sind richtig?',
      ['Der Kern verstärkt das Magnetfeld der Spule stark.', 'Ein Kern aus weichem Eisen ist nur magnetisch, solange Strom fließt.'],
      ['Der Kern vergrößert die Stromstärke in der Spule.', 'Der Kern muss aus Kupfer sein, damit er magnetisch wird.'],
      'Eisen wird im Feld der Spule selbst zum Magneten und verstärkt es. Weiches Eisen verliert den Magnetismus nach dem Abschalten fast ganz. Kupfer ist nicht magnetisch. Die Stromstärke ändert der Kern nicht.',
      'Eisen, Nickel und Kobalt sind ferromagnetisch. Ein Kern aus diesen Stoffen kann das Feld einer Spule um das Hundertfache oder mehr verstärken.',
    ),
  () =>
    E.cloze(
      'cloze-aufbau',
      'Ergänze den Satz zum Aufbau.',
      ['Ein Elektromagnet besteht aus einer ', ' mit einem Eisenkern.'],
      [['Spule', 'Drahtspule']],
      'Spule',
      'Die Spule bündelt das Magnetfeld des Stromes. Der Eisenkern verstärkt es.',
      'Beim Elektromagneten erzeugt der Strom in den Windungen der Spule das Magnetfeld. Die Windungen wirken wie viele hintereinandergeschaltete Leiterschleifen.',
    ),
  (rng) =>
    E.classify(
      rng,
      'classify-feld',
      'Zu welchem Leiter gehört die Beschreibung des Feldlinienbildes? Ordne zu.',
      ['gerader Leiter', 'lang gestreckte Spule'],
      [
        ['Die Feldlinien sind Kreise um den Leiter.', 0],
        ['Im Innern verlaufen die Feldlinien gerade und parallel.', 1],
        ['Es gibt keinen Nord- und Südpol, das Feld hat nur einen Umlaufsinn.', 0],
        ['Das Feldlinienbild ähnelt dem eines Stabmagneten.', 1],
      ],
      'Der gerade Leiter hat ringförmig geschlossene Feldlinien ohne Pole. Die Spule hat Pole an den Enden und im Innern ein fast gleichmäßiges Feld.',
      'Die Form des Leiters bestimmt das Feldlinienbild. Mit der Spule erzeugt man ein Feld, das dem eines Stabmagneten gleicht.',
    ),
  () =>
    E.sort(
      'sort-relais',
      'Ordne den Ablauf in einem Relais. Beginne mit dem ersten Schritt.',
      [
        'Ein kleiner Steuerstrom fließt durch die Spule.',
        'Die Spule wird zum Elektromagneten.',
        'Der Magnet zieht einen Anker aus Eisen an.',
        'Der Arbeitskontakt schließt.',
        'Im zweiten Stromkreis fließt ein großer Strom.',
      ],
      'Der Steuerstrom magnetisiert die Spule, der Magnet bewegt den Anker, und der Anker schließt den Arbeitskontakt. Erst dann kann im zweiten Stromkreis Strom fließen.',
      'Ein Relais ist ein Schalter, der von einem Elektromagneten betätigt wird. So kann ein schwacher Strom einen starken Strom schalten.',
      'Steuerstrom → Magnet → Anker → Kontakt → Laststrom',
    ),
)

const MAGNET_GROUPS: Record<string, string[]> = {
  nordpol: ['click-nordpol-rechts', 'click-nordpol-links'],
}

// ═══ 11. Selbstinduktion ═════════════════════════════════════════════════════════════════
const I = makeKit('selbst')

const selbst = mixedVariants(
  (rng) =>
    I.mc(
      rng,
      'mc-lenz',
      'Eine Lampe liegt in Reihe mit einer Spule mit Eisenkern an einer Gleichspannung. Nach dem Einschalten leuchtet sie erst nach kurzer Zeit voll auf. Wie erklärt man das?',
      'Der wachsende Strom ändert das Magnetfeld der Spule, es wird eine Spannung induziert, die dem Anwachsen des Stromes entgegenwirkt.',
      [
        'Die Spule speichert zuerst Ladung und gibt sie später an die Lampe ab.',
        'Die Lampe braucht immer eine gewisse Zeit, um sich zu erwärmen, die Spule spielt keine Rolle.',
        'Die Spule erzeugt beim Einschalten sofort die doppelte Spannung.',
      ],
      'Beim Einschalten wächst der Strom, und damit wächst das Magnetfeld in der Spule. Die Änderung des Feldes induziert eine Spannung in der Spule selbst. Nach der Regel von Lenz wirkt sie der Ursache entgegen, also dem Anwachsen des Stromes. Der Strom steigt deshalb nur allmählich.',
      'Ändert sich der Strom in einer Spule, ändert sich das eigene Magnetfeld. Dadurch entsteht in der Spule selbst eine Induktionsspannung. Man nennt das Selbstinduktion.',
    ),
  (rng) =>
    I.mc(
      rng,
      'mc-abschalt',
      'Eine Spule mit Eisenkern liegt an einer Gleichspannung. Beim Öffnen des Schalters springt ein Funke zwischen den Kontakten über. Warum?',
      'Der Strom nimmt sehr schnell ab, dabei wird in der Spule eine hohe Spannung induziert, die den Strom aufrechterhalten will.',
      [
        'Beim Öffnen wird die gesamte Energie der Batterie auf einmal freigesetzt.',
        'Die Luft zwischen den Kontakten ist ein guter Leiter.',
        'Die Spule erzeugt Strom aus Luft.',
      ],
      'Das Magnetfeld bricht beim Abschalten rasch zusammen. Diese schnelle Änderung induziert eine große Spannung, die in Richtung des bisherigen Stromes wirkt. Sie kann so groß werden, dass die Luft zwischen den Kontakten leitend wird.',
      'Je schneller sich der Strom in einer Spule ändert, desto größer ist die induzierte Spannung. Beim Ausschalten ändert sich der Strom besonders schnell.',
    ),
  (rng) =>
    I.pair(
      rng,
      'cause-aenderung',
      'Was bewirkt die Selbstinduktion? Ordne jeder Situation die Folge zu.',
      [
        ['Eine Spule wird an Gleichspannung eingeschaltet.', 'Der Strom steigt nur allmählich auf seinen Endwert.'],
        ['Der Stromkreis mit einer Spule wird plötzlich geöffnet.', 'Es entsteht eine hohe Spannung und ein Funke.'],
        ['In die Spule wird ein Eisenkern geschoben.', 'Die Induktivität wird sehr viel größer.'],
        ['Die Windungszahl der Spule wird erhöht.', 'Die Induktivität wird größer.'],
      ],
      'Beim Einschalten bremst die Induktionsspannung den Stromanstieg. Beim Ausschalten wirkt sie in Stromrichtung und kann sehr groß werden. Ein Eisenkern und mehr Windungen vergrößern die Induktivität der Spule.',
      'Die Induktivität ist ein Maß dafür, wie stark eine Spule Stromänderungen entgegenwirkt. Sie hängt von Windungszahl, Querschnitt, Länge und Kernmaterial ab.',
      ['Situation', 'Folge'],
    ),
  () =>
    I.click(
      'click-verlauf',
      {
        q: 'Eine Spule wird an eine Gleichspannung geschaltet. Der Strom steigt zu Beginn näherungsweise gleichmäßig um 2 A je ms. Diese lineare Näherung gilt nur für die ersten Millisekunden. Später flacht der Anstieg ab, der Endwert liegt bei 20 A. Im Diagramm sind waagerecht die Zeit in ms und senkrecht die Stromstärke in A aufgetragen. Der Punkt P(1|2) ist eingezeichnet. Wo liegt der Punkt für t = 3 ms?',
        x: 3,
        y: 6,
        xRange: [0, 6],
        yRange: [0, 8],
        cell: 32,
        markers: [{ x: 1, y: 2, label: 'P' }],
        sol: '(3|6)',
        expl: 'Mit der Anfangssteigung 2 A je ms ist der Strom nach 3 ms näherungsweise 6 A. Der Punkt liegt bei (3|6). Der wirkliche Verlauf liegt etwas darunter, weil der Anstieg allmählich abflacht. Ohne Spule wäre die Stromstärke sofort 20 A.',
      },
      'Beim Einschalten bremst die Selbstinduktion den Stromanstieg. Erst wenn sich der Strom nicht mehr ändert, ist keine Induktionsspannung mehr vorhanden.',
    ),
  cdVariant({
    key: 'ph:erg:elek:selbst:draw-verlauf',
    question: 'Eine Spule wird an eine Gleichspannung geschaltet. Der Strom steigt von 0 A auf den Endwert 6 A, den er nach langer Zeit erreicht. Gemessen wurden 3,8 A nach 1 ms und 5,7 A nach 3 ms (Punkte im Diagramm). Zeichne den Verlauf der Stromstärke von 0 bis 5 ms.',
    xAxis: { min: 0, max: 5, step: 1, label: 'Zeit t in ms' },
    yAxis: { min: 0, max: 8, step: 2, label: 'Stromstärke I in A' },
    background: { points: [{ x: 1, y: 3.8 }, { x: 3, y: 5.7 }] },
    sample: cdSamplesFromFunction((t) => 6 * (1 - Math.exp(-t)), 0, 5, 41),
    features: [
      { type: 'startsAt', y: 0, tol: 0.8 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 4 },
      { type: 'approaches', y: 6, tol: 0.8, from: 3.5 },
      { type: 'passesThrough', x: 1, y: 3.8, tolX: 0.35, tolY: 0.9 },
    ],
    solution: 'Ansteigende Kurve, die bei 0 A beginnt, anfangs steil ansteigt und sich immer flacher dem Endwert 6 A nähert.',
    explanation: 'Beim Einschalten wirkt die Selbstinduktion dem Anwachsen des Stromes entgegen: Der Strom springt nicht sofort auf 6 A, sondern steigt allmählich. Anfangs ändert er sich schnell, später immer langsamer, bis er den Endwert erreicht. Erst dann ist keine Induktionsspannung mehr vorhanden.',
    fw: 'Die Selbstinduktion verzögert den Stromanstieg. Das Schaubild der Stromstärke steigt deshalb allmählich an, statt sofort auf den Endwert zu springen.',
  }),
  () =>
    I.num(
      'anstieg',
      'Beim Einschalten einer Spule hat die Stromstärke zu Beginn die Anfangssteigung 2 A je ms. Nach wie vielen ms würde der Strom bei dieser gleichbleibenden Steigung (Tangente an die Kurve) 8 A erreichen? Der wirkliche Strom braucht etwas länger, weil sein Anstieg abflacht.',
      4,
      'Zeit = Stromstärke : Anstiegsrate = 8 A : (2 A/ms) = 4 ms (lineare Näherung mit der Anfangssteigung).',
      'Wegen der Selbstinduktion steigt der Strom in einer Spule nicht sofort, sondern allmählich an. Der Anstieg ist zu Beginn am steilsten und wird danach flacher. Die gleichmäßige Steigung gilt deshalb nur als Näherung für die ersten Millisekunden.',
      { unit: 'ms' },
    ),
  () =>
    I.ms(
      'ms-anwendungen',
      'Wo nutzt man die Selbstinduktion?',
      ['in der Zündspule eines Ottomotors, die den Zündfunken erzeugt', 'in einer Drossel, die Stromschwankungen dämpft'],
      ['in einer Schmelzsicherung', 'in einer Glühlampe zur Erzeugung von Licht'],
      'In der Zündspule erzeugt das schnelle Abschalten des Stromes eine hohe Spannung für die Zündkerze. Eine Drossel nutzt, dass eine Spule Änderungen des Stromes entgegenwirkt. Sicherung und Glühlampe beruhen auf der Wärmewirkung.',
      'Spulen wirken Stromänderungen entgegen. Das kann man zur Erzeugung hoher Spannungen oder zur Glättung von Strömen nutzen.',
    ),
  (rng) =>
    I.pair(
      rng,
      'pair-anwendung',
      'Welche Aufgabe hat die Spule in diesem Bauteil? Ordne zu.',
      [
        ['Zündspule', 'erzeugt durch schnelles Abschalten eine hohe Spannung für den Zündfunken'],
        ['Drossel', 'dämpft schnelle Änderungen der Stromstärke'],
        ['Funkenstrecke an einem Schalter', 'zeigt, dass beim Öffnen eine große Spannung entsteht'],
        ['Spule im Netzteil', 'glättet den Strom hinter dem Gleichrichter'],
      ],
      'Die Spule wirkt jeder Stromänderung entgegen. Man nutzt das gezielt, um hohe Spannungen zu erzeugen oder Stromschwankungen zu dämpfen.',
      'Die Wirkung der Selbstinduktion kann nützlich oder störend sein. Hohe Abschaltspannungen können Bauteile zerstören, wenn man sie nicht begrenzt.',
    ),
  () =>
    I.sort(
      'sort-funke',
      'Ordne den Ablauf beim Abschaltfunken. Beginne mit dem ersten Schritt.',
      [
        'Der Schalter im Stromkreis mit der Spule wird geöffnet.',
        'Der Strom nimmt sehr schnell ab.',
        'Das Magnetfeld der Spule bricht schnell zusammen.',
        'In der Spule wird eine hohe Spannung induziert.',
        'Zwischen den Schalterkontakten springt ein Funke über.',
      ],
      'Das Öffnen des Schalters lässt den Strom schnell sinken. Das Magnetfeld bricht zusammen, und die Änderung induziert in der Spule eine große Spannung. Diese kann einen Funken zwischen den Kontakten erzeugen.',
      'Je schneller sich das Magnetfeld ändert, desto größer wird die Induktionsspannung. Das erklärt, warum der Funke beim Öffnen und nicht beim Schließen entsteht.',
      'Öffnen → Strom sinkt → Feld bricht zusammen → Spannung → Funke',
    ),
  (rng) =>
    I.classify(
      rng,
      'classify-ein-aus',
      'Gilt die Aussage beim Einschalten oder beim Ausschalten einer Spule? Ordne zu.',
      ['Einschalten', 'Ausschalten'],
      [
        ['Die Induktionsspannung wirkt der Stromrichtung entgegen.', 0],
        ['Die Induktionsspannung ist wie der bisherige Strom gerichtet.', 1],
        ['Die Lampe in Reihe leuchtet verzögert auf.', 0],
        ['Zwischen den Schalterkontakten kann ein Funke entstehen.', 1],
      ],
      'Beim Einschalten wächst der Strom, und die Induktionsspannung bremst diesen Anstieg. Beim Ausschalten nimmt der Strom ab, und die Induktionsspannung will ihn aufrechterhalten.',
      'Nach der Regel von Lenz wirkt die Induktionsspannung immer ihrer Ursache entgegen. Beim Einschalten wirkt sie also dem Anwachsen entgegen, beim Ausschalten dem Abnehmen.',
    ),
  () =>
    I.cloze(
      'cloze-lenz',
      'Ergänze die Regel von Lenz.',
      ['Die Induktionsspannung wirkt stets ihrer ', ' entgegen.'],
      [['Ursache', 'Ursache (Änderung)']],
      'Ursache',
      'Die Ursache ist die Änderung des Stromes und damit des Magnetfeldes. Die Induktionsspannung wirkt dieser Änderung entgegen.',
      'Die Regel von Lenz sagt, dass die Wirkung der Induktion ihrer Ursache entgegengerichtet ist. Sie folgt aus dem Prinzip der Energieerhaltung.',
    ),
  () =>
    I.ms(
      'ms-induktivitaet',
      'Wovon hängt die Induktivität einer Spule ab?',
      ['von der Windungszahl', 'vom Querschnitt der Spule', 'vom Material des Kerns'],
      ['von der Farbe der Isolierung des Drahtes', 'von der Art des Schalters im Stromkreis'],
      'Die Induktivität hängt von der Bauform der Spule und vom Kern ab: mehr Windungen, größerer Querschnitt und ein Eisenkern vergrößern sie. Die Farbe der Isolierung und der Schalter ändern sie nicht.',
      'Die Induktivität ist eine Eigenschaft der Spule selbst. Sie beschreibt, wie stark die Spule auf Stromänderungen reagiert.',
    ),
  (rng) =>
    I.pair(
      rng,
      'pair-begriffe',
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Selbstinduktion', 'Eine Stromänderung in einer Spule induziert in ihr selbst eine Spannung.'],
        ['Regel von Lenz', 'Die Induktionsspannung wirkt ihrer Ursache entgegen.'],
        ['Induktivität', 'Maß dafür, wie stark eine Spule Stromänderungen entgegenwirkt.'],
        ['Abschaltfunke', 'Funke an den Kontakten eines Schalters beim Unterbrechen eines Spulenstromes.'],
      ],
      'Die vier Begriffe gehören zusammen: Die Selbstinduktion folgt der Regel von Lenz, ihre Stärke wird durch die Induktivität angegeben, und eine Folge beim Abschalten ist der Funke.',
      'Wer die Begriffe der Selbstinduktion unterscheiden kann, versteht, warum Schalter in Stromkreisen mit Spulen besonders belastet werden.',
    ),
  () =>
    I.sort(
      'sort-induktivitaet',
      'Vier Spulen mit gleichem Querschnitt und gleicher Länge unterscheiden sich in Windungszahl und Kern. Ordne sie nach ihrer Induktivität, die kleinste zuerst.',
      ['100 Windungen, ohne Kern', '200 Windungen, ohne Kern', '100 Windungen, mit Eisenkern', '200 Windungen, mit Eisenkern'],
      'Mehr Windungen vergrößern die Induktivität. Ein Eisenkern vergrößert sie noch viel stärker als eine Verdopplung der Windungen. Deshalb hat die Spule mit 200 Windungen und Eisenkern die größte Induktivität.',
      'Der Eisenkern verstärkt das Magnetfeld der Spule um ein Vielfaches. Damit wirkt er sich auf die Induktivität viel stärker aus als eine moderate Erhöhung der Windungszahl.',
      '100 ohne Kern < 200 ohne Kern < 100 mit Kern < 200 mit Kern',
    ),
  (rng) =>
    I.pair(
      rng,
      'pair-lenz-situation',
      'Eine Spule liegt in einem Stromkreis. Wie wirkt die Induktionsspannung in der jeweiligen Situation? Ordne zu.',
      [
        ['Der Strom wächst.', 'Die Induktionsspannung wirkt dem Strom entgegen.'],
        ['Der Strom nimmt ab.', 'Die Induktionsspannung wirkt in Richtung des bisherigen Stromes.'],
        ['Der Strom ist konstant.', 'Es wird keine Induktionsspannung erzeugt.'],
        ['Der Strom wird sehr schnell abgeschaltet.', 'Die Induktionsspannung kann sehr groß werden.'],
      ],
      'Nach der Regel von Lenz wirkt die Induktionsspannung der Stromänderung entgegen. Bei konstantem Strom ändert sich das Feld nicht, es gibt keine Induktion. Je schneller die Änderung, desto größer die Spannung.',
      'Induktionsspannung entsteht nur, solange sich der Strom und damit das Magnetfeld ändert. Ihre Größe hängt von der Geschwindigkeit der Änderung ab.',
    ),
)

const SELBST_GROUPS: Record<string, string[]> = {
  anstieg: ['click-verlauf', 'draw-verlauf', 'anstieg'],
}

export const PHYSIK_ERG_ELEK_PART4: PhysikErgTopic[] = [
  ergTopic('ph-erg-elek-potenziometer-spannungsteiler', 'Potenziometerschaltung (Spannungsteiler)', 'gym', withScenarioGroups('poti', POTI_GROUPS, poti)),
  ergTopic('ph-erg-elek-elektromagnet', 'Magnetfeld um stromdurchflossene Leiter und Spulen, Elektromagnet', 'gym', withScenarioGroups('magnet', MAGNET_GROUPS, magnet)),
  ergTopic('ph-erg-elek-selbstinduktion', 'Selbstinduktion (Gymnasium Jg. 9)', 'gym', withScenarioGroups('selbst', SELBST_GROUPS, selbst)),
]
