/**
 * Physik-Ergaenzungspool, Gruppe Elektrik, Teil 6 (handgeschriebene Aufgaben, alle hs):
 *   - ph-erg-elek-halbleiter-einfach      Leiter, Halbleiter, Isolator; NTC, LDR, Diode, LED, Solarzelle
 *   - ph-erg-elek-elektromagnet-einfach   Elektromagnet, je-desto, Anwendungen
 *   - ph-erg-elek-transformator-einfach   Transformator mit einfachen Windungszahlen
 *
 * Konventionen: kleine ganze Zahlen; Transformator: U1/U2 = N1/N2 ohne Verluste; Modellwerte sind in der
 * Aufgabe gegeben.
 */
import { pick } from '../lib/rng'
import { SERIES_EXAMPLE } from '../lib/circuitExamples'
import { ergTopic, makeKit, withScenarioGroups } from './physikErgElekKit'
import { iconBelongTask, mixedVariants, paramSliderTask } from './taskHelpers'
import type { PhysikErgTopic } from './physikErgaenzung'
import { cdSamplesFromFunction, cdVariant } from './physikErgWidgetKit'

// ═══ 16. Halbleiter (einfach) ═════════════════════════════════════════════════════════════
const H = makeKit('hleinfach')

const hIcon = (k: string, q: string, correctId: string, sol: string, expl: string, fw: string) =>
  H.tag(
    iconBelongTask({
      question: q,
      options: [
        { id: 'solar', label: 'Solarzelle', icon: '☀️' },
        { id: 'led', label: 'Leuchtdiode (LED)', icon: '💡' },
        { id: 'ntc', label: 'Heißleiter (NTC)', icon: '🌡️' },
        { id: 'klingel', label: 'Klingel', icon: '🔔' },
      ],
      correctId,
      solution: sol,
      explanation: expl,
    }),
    k,
    fw,
  )

const hleinfach = mixedVariants(
  (rng) =>
    H.classify(
      rng,
      'classify-stoffe',
      'Ist der Stoff ein Leiter, ein Halbleiter oder ein Isolator? Ordne zu.',
      ['Leiter', 'Halbleiter', 'Isolator'],
      [
        ['Aluminium', 0],
        ['Silicium', 1],
        ['Papier', 2],
        ['Messing', 0],
        ['Germanium', 1],
        ['Kunststoff', 2],
      ],
      'Metalle wie Aluminium und Messing leiten gut. Silicium und Germanium leiten nur ein wenig und gehören zu den Halbleitern. Papier und Kunststoff leiten praktisch nicht.',
      'Leiter, Halbleiter und Isolatoren unterscheiden sich in ihrer Leitfähigkeit. Halbleiter liegen dazwischen und lassen sich durch Wärme, Licht oder Zusätze steuern.',
    ),
  () =>
    hIcon('icon-solar', 'Welches Bauelement wandelt Licht in elektrische Energie um?', 'solar', 'Solarzelle', 'Die Solarzelle besteht aus einem Halbleiter und liefert bei Beleuchtung eine Spannung. So arbeitet auch ein Taschenrechner ohne Batterie.', 'Solarzellen nutzen die Eigenschaft von Halbleitern, bei Lichteinfall Ladungsträger freizusetzen. Daraus entsteht eine elektrische Spannung.'),
  () =>
    hIcon('icon-ntc', 'Welches Bauelement ändert seinen Widerstand stark mit der Temperatur und wird deshalb als Temperaturfühler eingesetzt?', 'ntc', 'Heißleiter (NTC)', 'Beim Heißleiter sinkt der Widerstand, wenn es wärmer wird. Aus dem Widerstand kann man die Temperatur bestimmen.', 'Heißleiter sind Halbleiter. Mit steigender Temperatur wird ihr Widerstand kleiner, deshalb eignen sie sich für Thermometer und Temperaturregelungen.'),
  () =>
    hIcon('icon-led', 'Welches Bauelement leuchtet, wenn Strom in der richtigen Richtung durch es fließt, und wird dabei kaum warm?', 'led', 'Leuchtdiode (LED)', 'Die LED ist eine Diode aus Halbleitermaterial, die bei Stromfluss Licht abgibt. Sie wird dabei viel weniger warm als eine Glühlampe.', 'Leuchtdioden sind Halbleiterbauelemente. Sie lassen den Strom nur in einer Richtung durch und senden dabei Licht aus.'),
  () =>
    H.circuit(
      'circuit-led',
      {
        question: 'Baue einen Stromkreis, in dem die Leuchtdiode D1 über den Vorwiderstand R1 leuchtet, sobald der Schalter S1 geschlossen ist.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'led', id: 'D1', label: 'D1' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [{ type: 'closedLoop', through: ['D1', 'R1', 'S1'] }, { type: 'series', a: 'D1', b: 'R1' }],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 1, row: 0 },
          { id: 'S1', col: 2, row: 0, on: true },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'c3', col: 3, row: 1, rot: 3 },
          { id: 'D1', col: 2, row: 1 },
          { id: 'R1', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'Batterie, Schalter S1, Leuchtdiode D1 und Widerstand R1 liegen in einem Kreis hintereinander.',
        explanation: 'Der Vorwiderstand begrenzt den Strom durch die Leuchtdiode, sonst würde sie zerstört. Schalter, LED und Widerstand liegen in Reihe im geschlossenen Kreis.',
      },
      'Eine LED verträgt nur einen kleinen Strom. Deshalb schaltet man einen Vorwiderstand in Reihe, der den Strom begrenzt.',
    ),
  (rng) =>
    H.pair(
      rng,
      'pair-bauelement',
      'Ordne jedem Bauelement seine Wirkung zu.',
      [
        ['Diode', 'lässt den Strom nur in einer Richtung durch'],
        ['Leuchtdiode (LED)', 'leuchtet, wenn Strom in Durchlassrichtung fließt'],
        ['Solarzelle', 'wandelt Licht in elektrische Energie um'],
        ['Heißleiter (NTC)', 'sein Widerstand sinkt bei Erwärmung'],
        ['Fotowiderstand', 'sein Widerstand sinkt bei Beleuchtung'],
      ],
      'Alle fünf Bauelemente bestehen aus Halbleitermaterial. Die Diode wirkt wie ein Ventil für den Strom, die LED sendet Licht aus, die Solarzelle erzeugt Spannung aus Licht, NTC und Fotowiderstand reagieren auf Temperatur und Licht.',
      'Halbleiterbauelemente erfüllen sehr verschiedene Aufgaben. Gemeinsam ist ihnen, dass sie ihre Leitfähigkeit durch Wärme, Licht oder Spannung ändern.',
    ),
  (rng) =>
    H.pair(
      rng,
      'cause-aenderung',
      'Wie reagiert das Bauelement? Ordne jeder Änderung die Folge zu.',
      [
        ['Auf eine Solarzelle fällt mehr Licht.', 'Sie liefert mehr elektrische Energie.'],
        ['Ein Heißleiter wird heißer.', 'Sein Widerstand wird kleiner.'],
        ['Ein Fotowiderstand wird abgedunkelt.', 'Sein Widerstand wird größer.'],
        ['Eine LED wird falsch herum angeschlossen.', 'Sie sperrt, es fließt kein Strom und sie leuchtet nicht.'],
      ],
      'Halbleiterbauelemente reagieren auf Licht und Wärme. Eine Diode oder LED lässt den Strom nur in Durchlassrichtung durch. Falsch herum angeschlossen sperrt sie.',
      'Die Leitfähigkeit von Halbleitern lässt sich durch äußere Einflüsse steuern. Das macht sie für Sensoren und elektronische Schaltungen nützlich.',
      ['Änderung', 'Folge'],
    ),
  (rng) =>
    H.mc(
      rng,
      'mc-diode',
      'Eine Diode ist falsch herum in einen Stromkreis eingebaut. Was geschieht?',
      'Es fließt (fast) kein Strom, die Diode sperrt.',
      [
        'Der Strom fließt doppelt so stark.',
        'Die Diode wird kurzgeschlossen und alles leuchtet heller.',
        'Der Strom fließt, aber in die Gegenrichtung.',
      ],
      'Eine Diode lässt den Strom nur in einer Richtung durch (Durchlassrichtung). In der anderen Richtung sperrt sie. Deshalb ist der Stromkreis praktisch unterbrochen.',
      'Die Diode wirkt wie ein Rückschlagventil für den Strom. Man erkennt die Durchlassrichtung am Pfeil im Schaltzeichen.',
    ),
  () =>
    H.ms(
      'ms-anwendungen',
      'Wo sind Halbleiterbauelemente im Einsatz?',
      ['Taschenrechner mit Solarzelle', 'Dämmerungsschalter mit Fotowiderstand', 'Digitales Thermometer mit Temperaturfühler'],
      ['Kupferkabel im Haus', 'Schmelzsicherung'],
      'Solarzellen, Fotowiderstände und Temperaturfühler aus Halbleitern gibt es in vielen Geräten. Kupferkabel sind Leiter aus Metall, in der Sicherung schmilzt ein Metalldraht.',
      'Halbleiter reagieren auf Licht und Temperatur. Das nutzt man in Sensoren und Solarzellen.',
    ),
  () =>
    H.sort(
      'sort-leitfaehigkeit',
      'Ordne die Stoffe nach ihrer elektrischen Leitfähigkeit, den schlechtesten Leiter zuerst.',
      ['Gummi', 'Silicium', 'Eisen', 'Silber'],
      'Gummi ist ein Isolator, Silicium ein Halbleiter. Eisen leitet gut, Silber leitet von allen Metallen am besten.',
      'Die Leitfähigkeit reicht über viele Größenordnungen: von praktisch null bei Isolatoren bis zu sehr großen Werten bei Metallen wie Silber und Kupfer.',
      'Gummi < Silicium < Eisen < Silber',
    ),
  () =>
    H.num(
      'zellen',
      'Eine einzelne Solarzelle aus Silicium liefert in dieser Aufgabe die Spannung 0,5 V. Wie viele solcher Zellen muss man in Reihe schalten, um 3 V zu erhalten?',
      6,
      'Bei der Reihenschaltung addieren sich die Spannungen. Anzahl = 3 V : 0,5 V = 6.',
      'Eine Solarzelle liefert nur eine kleine Spannung. Um größere Spannungen zu erreichen, schaltet man viele Zellen in Reihe, wie in einem Solarmodul.',
      { unit: 'Zellen' },
    ),
  () =>
    H.num(
      'modul',
      'Ein Solarmodul liefert bei Sonnenschein die Leistung 200 W. Wie viel Energie liefert es in 5 Stunden? Gib das Ergebnis in kWh an.',
      1,
      '200 W = 0,2 kW. Energie = Leistung · Zeit = 0,2 kW · 5 h = 1 kWh.',
      'Die gelieferte Energie ergibt sich aus der Leistung und der Zeit. Rechnet man die Leistung in kW, erhält man die Energie in kWh.',
      { unit: 'kWh' },
    ),
  () =>
    H.cloze(
      'cloze-diode',
      'Ergänze den Satz.',
      ['Ein Bauelement, das den Strom nur in einer Richtung durchlässt, heißt ', '.'],
      [['Diode']],
      'Diode',
      'Eine Diode besteht aus Halbleitermaterial und lässt den Strom nur in Durchlassrichtung durch. In der Gegenrichtung sperrt sie.',
      'Dioden sind die einfachsten Halbleiterbauelemente. Ihre Eigenschaft ist die Grundlage vieler elektronischer Schaltungen.',
    ),
  () =>
    H.sort(
      'sort-solar',
      'Eine Gartenlampe wird von einer Solarzelle gespeist. Ordne die Energieumwandlungen in der richtigen Reihenfolge. Beginne mit der Quelle.',
      ['Sonnenlicht', 'elektrische Energie aus der Solarzelle', 'chemische Energie im Akku', 'Licht der LED am Abend'],
      'Die Solarzelle wandelt das Sonnenlicht in elektrische Energie um. Sie wird im Akku als chemische Energie gespeichert. Abends versorgt der Akku die LED, die Licht abgibt.',
      'Eine Solarlampe speichert die tagsüber gewonnene Energie in einem Akku. So kann sie auch nachts leuchten.',
      'Sonnenlicht → Strom → Akku → LED-Licht',
    ),
  cdVariant({
    key: 'ph:erg:elek:hleinfach:draw-diode',
    question: 'Eine Silizium-Diode leitet in Durchlassrichtung erst ab einer Spannung von etwa 0,7 V (Punkt im Diagramm). In Sperrrichtung fließt praktisch kein Strom. Zeichne die Kennlinie der Diode, also die Stromstärke in Abhängigkeit von der Spannung (negative Spannung bedeutet Sperrrichtung).',
    xAxis: { min: -2, max: 1, step: 0.5, label: 'Spannung U in V' },
    yAxis: { min: 0, max: 20, step: 5, label: 'Stromstärke I in mA' },
    background: { points: [{ x: 0.7, y: 0 }] },
    sample: cdSamplesFromFunction((u) => (u <= 0.7 ? 0 : 20 * ((Math.exp((u - 0.7) * 10) - 1) / (Math.exp(3) - 1))), -2, 1, 61),
    features: [
      { type: 'flat', from: -2, to: 0.5, tol: 1.2 },
      { type: 'monotonic', dir: 'increasing', from: 0.7, to: 1, minChange: 8 },
      { type: 'endsAt', y: 20, tol: 6 },
    ],
    solution: 'Flache Linie bei etwa 0 mA für negative Spannungen und bis etwa 0,7 V, danach ein steiler Anstieg.',
    explanation: 'In Sperrrichtung (negative Spannung) fließt praktisch kein Strom, die Kennlinie liegt auf der Spannungsachse. In Durchlassrichtung bleibt der Strom bis etwa 0,7 V sehr klein, danach steigt er sehr steil an. Die Diode wirkt wie ein Ventil für den Strom.',
    fw: 'Eine Diode leitet den Strom nur in einer Richtung. Ihre Kennlinie ist keine Gerade, weil der Widerstand von der Spannung abhängt.',
  }),
  (rng) =>
    H.pair(
      rng,
      'pair-alltag',
      'Welches Halbleiterbauelement steckt in diesem Gerät? Ordne zu.',
      [
        ['Taschenrechner ohne Batterie', 'Solarzelle'],
        ['Straßenlampe, die abends von selbst angeht', 'Fotowiderstand'],
        ['Digitales Fieberthermometer', 'Heißleiter (NTC)'],
        ['Kontrollleuchte am Fernseher', 'Leuchtdiode (LED)'],
      ],
      'Das Gerät benutzt die passende Eigenschaft: Licht liefert Strom (Solarzelle), Licht ändert den Widerstand (Fotowiderstand), Wärme ändert den Widerstand (NTC) oder Strom erzeugt Licht (LED).',
      'Im Alltag begegnen uns Halbleiterbauelemente überall: als Sensoren, Lichtquellen und Energiewandler.',
    ),
)

const HLEINFACH_GROUPS: Record<string, string[]> = {
  alltag: ['pair-alltag', 'icon-ntc'],
  energie: ['zellen', 'modul'],
}

// ═══ 17. Elektromagnet (einfach) ═════════════════════════════════════════════════════════
const E = makeKit('emag')

const emag = mixedVariants(
  (rng) =>
    E.pair(
      rng,
      'pair-bauteile',
      'Ein einfacher Elektromagnet besteht aus mehreren Teilen. Ordne jedem Teil seine Aufgabe zu.',
      [
        ['Spule', 'Draht, der in vielen Windungen aufgewickelt ist'],
        ['Eisenkern', 'verstärkt das Magnetfeld der Spule'],
        ['Batterie', 'liefert den Strom für die Spule'],
        ['Schalter', 'schaltet den Magneten ein und aus'],
      ],
      'Fließt Strom durch die Spule, entsteht ein Magnetfeld. Der Eisenkern in der Spule verstärkt es. Mit dem Schalter kann man den Strom und damit das Magnetfeld ein- und ausschalten.',
      'Ein Elektromagnet ist eine Spule mit Eisenkern, die nur dann magnetisch ist, wenn ein Strom durch sie fließt.',
    ),
  (rng) =>
    E.pair(
      rng,
      'cause-aenderung',
      'Was geschieht mit dem Elektromagneten? Ordne jeder Änderung die Wirkung zu.',
      [
        ['Die Spule hat mehr Windungen.', 'Der Magnet wird stärker.'],
        ['Die Stromstärke wird größer.', 'Der Magnet trägt mehr Eisenteile.'],
        ['Ein Eisenkern wird in die Spule geschoben.', 'Der Magnet wird viel stärker.'],
        ['Der Strom wird abgeschaltet.', 'Die Eisenteile fallen ab.'],
      ],
      'Je mehr Windungen, je größer der Strom und mit einem Eisenkern wird das Magnetfeld stärker. Ohne Strom hat der Elektromagnet fast keine Wirkung mehr, die Teile fallen ab.',
      'Ein Elektromagnet ist nur so stark, wie es Strom, Windungen und Kern erlauben. Man kann seine Stärke gezielt einstellen.',
      ['Änderung', 'Wirkung'],
    ),
  () =>
    E.num(
      'klammern',
      'Ein Elektromagnet hält bei der Stromstärke 1 A vier Büroklammern. Die Zahl der Büroklammern ist in dieser Aufgabe proportional zur Stromstärke. Wie viele Büroklammern hält er bei 3 A?',
      12,
      '3 A sind das Dreifache von 1 A. Also hält der Magnet auch dreimal so viele Klammern: 3 · 4 = 12.',
      'Je größer die Stromstärke, desto stärker ist der Elektromagnet. In dieser Aufgabe wird das durch eine einfache Rechnung beschrieben: doppelter Strom, doppelte Zahl der Klammern.',
      { unit: 'Klammern' },
    ),
  () =>
    E.bars(
      'bar-windungen',
      {
        q: 'Ein Elektromagnet trägt bei gleicher Stromstärke pro 50 Windungen 3 Büroklammern (in dieser Aufgabe so gegeben). Zeichne ein Säulendiagramm, wie viele Klammern er bei 50, 100, 150 und 200 Windungen trägt.',
        categories: ['50 Wdg.', '100 Wdg.', '150 Wdg.', '200 Wdg.'],
        data: [3, 6, 9, 12],
        yMax: 12,
        step: 3,
        yLabel: 'Anzahl Klammern',
        table: 'Je 50 Windungen: 3 Büroklammern',
        sol: '50: 3, 100: 6, 150: 9, 200: 12',
        expl: 'Pro 50 Windungen kommen 3 Klammern dazu: 50 Windungen → 3, 100 → 6, 150 → 9, 200 → 12.',
      },
      'Bei gleicher Stromstärke wird ein Elektromagnet mit der Windungszahl stärker. In dieser Aufgabe wird das durch eine feste Zahl Klammern je 50 Windungen beschrieben.',
    ),
  (rng) =>
    E.mc(
      rng,
      'mc-eisen',
      'Welcher Kern in der Spule verstärkt das Magnetfeld am stärksten?',
      'ein Kern aus Eisen',
      ['ein Kern aus Holz', 'ein Kern aus Kunststoff', 'ein Kern aus Kupfer'],
      'Eisen ist ferromagnetisch. Es wird im Feld der Spule selbst zum Magneten und verstärkt das Feld stark. Holz, Kunststoff und Kupfer sind nicht ferromagnetisch.',
      'Nur Eisen, Nickel und Kobalt werden von Magneten angezogen und können ein Magnetfeld verstärken.',
    ),
  () =>
    E.ms(
      'ms-vorteile',
      'Welche Vorteile hat ein Elektromagnet gegenüber einem Dauermagneten?',
      ['Er lässt sich ein- und ausschalten.', 'Seine Stärke lässt sich über den Strom einstellen.'],
      ['Er wirkt auch ohne Strom unverändert weiter.', 'Er braucht keine Energie.'],
      'Ein Elektromagnet wirkt nur, solange Strom fließt. Das macht ihn schaltbar. Mit dem Strom ändert man seine Stärke. Dafür braucht er elektrische Energie, ein Dauermagnet nicht.',
      'Elektromagnete sind steuerbar. Das ist der Grund, warum sie in Klingeln, Relais und Kränen verwendet werden.',
    ),
  (rng) =>
    E.pair(
      rng,
      'pair-anwendung',
      'Wozu wird der Elektromagnet in diesem Gerät gebraucht? Ordne zu.',
      [
        ['Elektrische Klingel', 'zieht den Klöppel an die Glocke'],
        ['Schrottplatzkran', 'hebt Eisenteile an'],
        ['Relais', 'schaltet mit einem kleinen Strom einen großen Strom'],
        ['Lautsprecher', 'bewegt die Membran im Takt des Tons'],
      ],
      'Der Magnet zieht Eisenteile an oder bewegt eine Membran. Weil man ihn ein- und ausschalten kann, lässt er Lasten wieder los und folgt dem Takt eines Signals.',
      'Elektromagnete wandeln elektrische Signale in Bewegung um. Sie sind deshalb in vielen Geräten zu finden.',
    ),
  (rng) =>
    E.classify(
      rng,
      'classify-magnet',
      'Gehört die Eigenschaft zum Dauermagneten oder zum Elektromagneten? Ordne zu.',
      ['Dauermagnet', 'Elektromagnet'],
      [
        ['Ist ohne Strom magnetisch.', 0],
        ['Lässt sich ausschalten.', 1],
        ['Seine Stärke hängt von der Windungszahl ab.', 1],
        ['Hält einen Zettel am Kühlschrank.', 0],
      ],
      'Ein Dauermagnet ist immer magnetisch. Ein Elektromagnet ist nur magnetisch, solange Strom fließt, und seine Stärke ist über Strom und Windungszahl einstellbar.',
      'Dauermagnete und Elektromagnete unterscheiden sich in der Entstehung des Magnetfeldes: im einen Fall durch das Material, im anderen durch den Strom.',
    ),
  () =>
    E.sort(
      'sort-kran',
      'Ein Kran mit Elektromagnet hebt ein Eisenteil auf einem Schrottplatz. Ordne die Schritte in der richtigen Reihenfolge. Beginne mit dem ersten Schritt.',
      [
        'Der Magnet wird über das Eisenteil gefahren.',
        'Der Strom wird eingeschaltet.',
        'Das Eisenteil wird angehoben und transportiert.',
        'Der Strom wird ausgeschaltet.',
        'Das Eisenteil fällt ab.',
      ],
      'Erst wenn der Magnet über dem Teil steht, schaltet man ihn ein. Danach wird das Teil transportiert. Beim Ausschalten verschwindet das Magnetfeld, und das Teil fällt ab.',
      'Der Elektromagnet hält die Last nur, solange Strom fließt. Deshalb kann man ihn gezielt zum Greifen und Loslassen benutzen.',
      'Positionieren → Einschalten → Transport → Ausschalten → Abwerfen',
    ),
  () =>
    E.cloze(
      'cloze-magnet',
      'Ergänze den Satz.',
      ['Eine Spule mit Eisenkern, durch die Strom fließt, wirkt wie ein ', '.'],
      [['Magnet', 'Elektromagnet', 'Magnet (Elektromagnet)']],
      'Magnet',
      'Ein stromdurchflossener Draht erzeugt ein Magnetfeld, die Spule verstärkt es durch viele Windungen. Der Eisenkern erhöht die Wirkung noch einmal.',
      'Die magnetische Wirkung des elektrischen Stromes lässt sich durch Spulen und Eisenkerne so verstärken, dass man damit schwere Eisenteile heben kann.',
    ),
  () =>
    E.click(
      'click-klammern',
      {
        q: 'Ein Elektromagnet trägt bei gleicher Stromstärke pro 50 Windungen 3 Büroklammern (in dieser Aufgabe so gegeben). Im Diagramm sind waagerecht die Windungen in Einheiten von 50 und senkrecht die Zahl der Klammern aufgetragen. Der Punkt P(1|3) ist eingezeichnet. Wo liegt der Punkt für 150 Windungen?',
        x: 3,
        y: 9,
        xRange: [0, 5],
        yRange: [0, 14],
        cell: 28,
        markers: [{ x: 1, y: 3, label: 'P' }],
        sol: '(3|9)',
        expl: '150 Windungen sind 3 Einheiten zu je 50 Windungen. Der Magnet trägt dann 3 · 3 = 9 Klammern. Der Punkt liegt bei (3|9).',
      },
      'Bei gleichem Strom wächst die Stärke des Elektromagneten mit der Windungszahl. In dieser Aufgabe ist der Zusammenhang proportional beschrieben.',
    ),
  () =>
    E.meter(
      'meter-spule',
      'Ein Elektromagnet wird an ein Netzgerät angeschlossen. Lies am Amperemeter die Stromstärke ab.',
      { instrument: 'amperemeter', min: 0, max: 3, major: 0.5, minor: 0.1, unit: 'A', value: 1.4 },
      'Der Zeiger steht vier Teilstriche hinter der 1: 1,4 A.',
      'Die Stromstärke bestimmt, wie stark ein Elektromagnet ist. Ein Amperemeter misst sie. Zwischen zwei Zahlen liegen hier fünf Teilstriche.',
    ),
  () =>
    E.sort(
      'sort-staerke',
      'Vier Elektromagnete haben den gleichen Eisenkern und die gleiche Stromstärke. Ordne sie nach ihrer Stärke, den schwächsten zuerst.',
      ['20 Windungen', '50 Windungen', '100 Windungen', '300 Windungen'],
      'Bei gleichem Strom und Kern wird der Elektromagnet mit der Windungszahl stärker. Der mit 300 Windungen ist am stärksten.',
      'Je mehr Windungen eine Spule hat, desto stärker ist ihr Magnetfeld.',
      '20 < 50 < 100 < 300 Windungen',
    ),
  () =>
    E.cloze(
      'cloze-kern',
      'Ergänze den Satz zum Elektromagneten.',
      ['Mit einem Kern aus ', ' wird die Wirkung der Spule stark verstärkt.'],
      [['Eisen', 'weichem Eisen']],
      'Eisen',
      'Eisen ist ferromagnetisch und verstärkt das Magnetfeld der Spule stark. Holz oder Kunststoff verstärken es nicht.',
      'Ein Kern aus Eisen wird im Feld der Spule selbst magnetisch und verstärkt dadurch das Feld.',
    ),
  (rng) =>
    E.mc(
      rng,
      'mc-aus',
      'Ein Elektromagnet mit weichem Eisenkern hält Eisennägel. Der Strom wird abgeschaltet. Was geschieht?',
      'Die Nägel fallen ab, weil der Magnetismus fast ganz verschwindet.',
      [
        'Die Nägel bleiben hängen, weil der Magnet dauerhaft magnetisch bleibt.',
        'Die Nägel werden stärker festgehalten.',
        'Die Nägel springen nach oben.',
      ],
      'Das Magnetfeld des Elektromagneten besteht nur, solange Strom fließt. Ein Kern aus weichem Eisen verliert den Magnetismus beim Abschalten fast vollständig, deshalb fallen die Nägel ab.',
      'Die Schaltbarkeit macht den Elektromagneten besonders nützlich. Mit dem Strom ein- und ausschalten bedeutet greifen und loslassen.',
    ),
)

const EMAG_GROUPS: Record<string, string[]> = {
  klammern: ['bar-windungen', 'click-klammern'],
}

// ═══ 18. Transformator (einfach) ═════════════════════════════════════════════════════════
const T = makeKit('trafo')

const trafo = mixedVariants(
  (rng) =>
    T.pair(
      rng,
      'pair-bauteile',
      'Ein Transformator besteht aus mehreren Teilen. Ordne jedem Teil seine Aufgabe zu.',
      [
        ['Primärspule', 'wird an die Wechselspannung angeschlossen'],
        ['Sekundärspule', 'liefert die umgewandelte Spannung'],
        ['Eisenkern', 'führt das wechselnde Magnetfeld von einer Spule zur anderen'],
        ['Wechselspannung', 'erzeugt in der Primärspule ein sich änderndes Magnetfeld'],
      ],
      'Die Wechselspannung an der Primärspule erzeugt ein ständig wechselndes Magnetfeld. Der Eisenkern leitet es zur Sekundärspule. Dort wird eine Spannung induziert.',
      'Ein Transformator wandelt eine Wechselspannung in eine andere um. Er besteht aus zwei Spulen auf einem gemeinsamen Eisenkern.',
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Transformator hat auf der Primärseite 1 000 Windungen und auf der Sekundärseite 100 Windungen. An die Primärspule werden 230 V angelegt. Wie groß ist die Spannung an der Sekundärspule?', v: 23, e: 'Es gilt U1 : U2 = N1 : N2. Das Windungsverhältnis ist 1 000 : 100 = 10. Also ist U2 = 230 V : 10 = 23 V.' },
      { q: 'Ein Spielzeugtrafo hat auf der Primärseite 60 Windungen und auf der Sekundärseite 600 Windungen. An die Primärspule werden 6 V angelegt. Wie groß ist die Spannung an der Sekundärspule?', v: 60, e: 'Es gilt U1 : U2 = N1 : N2. Die Sekundärseite hat 10-mal so viele Windungen wie die Primärseite, also ist U2 = 10 · 6 V = 60 V.' },
    ])
    return T.num('spannung', s.q, s.v, s.e, 'Bei einem Transformator ohne Verluste verhalten sich die Spannungen wie die Windungszahlen: U1 zu U2 gleich N1 zu N2. Mehr Windungen auf der Sekundärseite bedeuten eine größere Sekundärspannung.', { unit: 'V' })
  },
  () =>
    T.num(
      'windungen',
      'Ein Netzgerät soll aus 230 V die Spannung 12 V erzeugen. Die Primärspule hat 1 150 Windungen. Wie viele Windungen muss die Sekundärspule haben?',
      60,
      'Es gilt N2 = N1 · U2 : U1 = 1 150 · 12 V : 230 V = 60. Die Sekundärspule braucht 60 Windungen.',
      'Das Verhältnis der Windungszahlen entspricht dem Verhältnis der Spannungen. Ist die gewünschte Spannung kleiner, braucht die Sekundärspule weniger Windungen.',
      { unit: 'Windungen' },
    ),
  (rng) =>
    T.mc(
      rng,
      'mc-gleichspannung',
      'Warum arbeitet ein Transformator nicht mit Gleichspannung?',
      'Nur ein sich änderndes Magnetfeld erzeugt in der Sekundärspule eine Spannung.',
      [
        'Gleichspannung ist zu klein für einen Transformator.',
        'Gleichspannung kann nicht durch eine Spule fließen.',
        'Gleichspannung erwärmt den Eisenkern so stark, dass er schmilzt.',
      ],
      'Bei Gleichspannung ändert sich das Magnetfeld im Kern nicht. Ohne Änderung wird keine Spannung induziert. Bei Wechselspannung ändert sich das Feld ständig, deshalb entsteht in der Sekundärspule eine Wechselspannung.',
      'Induktion gibt es nur, wenn sich das Magnetfeld ändert. Der Transformator nutzt das, deshalb braucht er Wechselspannung.',
    ),
  () =>
    T.ms(
      'ms-aussagen',
      'Welche Aussagen zum Transformator sind richtig?',
      ['Er braucht eine Wechselspannung.', 'Mehr Windungen auf der Sekundärseite als auf der Primärseite ergeben eine höhere Spannung.', 'Ein Teil der Energie geht als Wärme im Kern und in den Spulen verloren.'],
      ['Er erzeugt zusätzliche Energie.', 'Er arbeitet nur mit Gleichspannung.'],
      'Ein Transformator wandelt Spannungen um, erzeugt aber keine Energie. Wegen der Verluste ist die abgegebene Leistung etwas kleiner als die aufgenommene. Er braucht Wechselspannung, weil nur sich ändernde Felder induzieren.',
      'Der Transformator ist ein Umwandler, kein Energieerzeuger. Seine Verluste sind klein, aber nie null.',
    ),
  (rng) =>
    T.pair(
      rng,
      'cause-windungen',
      'Wie wirken sich die Windungszahlen aus? Ordne jeder Situation die Folge zu.',
      [
        ['Die Sekundärspule hat mehr Windungen als die Primärspule.', 'Die Spannung wird größer (hochtransformiert).'],
        ['Die Sekundärspule hat weniger Windungen als die Primärspule.', 'Die Spannung wird kleiner (heruntertransformiert).'],
        ['An die Primärspule wird Gleichspannung gelegt.', 'Nach dem Einschalten entsteht keine Sekundärspannung mehr.'],
        ['Der Trafo wird stark belastet.', 'Er wird warm, ein Teil der Energie geht verloren.'],
      ],
      'Das Verhältnis der Spannungen entspricht dem der Windungszahlen. Bei Gleichspannung ändert sich das Magnetfeld nicht, also gibt es keine Induktion. Unter Last erwärmt sich der Trafo durch Verluste.',
      'Die Windungszahlen bestimmen, ob ein Transformator die Spannung vergrößert oder verkleinert.',
      ['Situation', 'Folge'],
    ),
  (rng) =>
    T.classify(
      rng,
      'classify-anwendung',
      'Wird die Spannung kleiner oder größer? Ordne zu.',
      ['Spannung wird kleiner', 'Spannung wird größer'],
      [
        ['Handy-Ladegerät aus der Steckdose', 0],
        ['Trafo einer Spielzeugeisenbahn', 0],
        ['Umspannwerk am Kraftwerk vor einer Fernleitung', 1],
        ['Umspannwerk am Stadtrand hinter der Fernleitung', 0],
      ],
      'Ladegerät und Spielzeugtrafo machen aus den 230 V der Steckdose eine kleine ungefährliche Spannung. Am Kraftwerk wird die Spannung für den Transport stark erhöht, am Stadtrand wieder verkleinert.',
      'Die Spannung wird je nach Zweck verändert: klein für sichere Geräte, groß für den Transport über weite Strecken.',
    ),
  () =>
    T.sort(
      'sort-weg',
      'Ordne den Weg der elektrischen Energie vom Kraftwerk zur Steckdose. Beginne mit dem Kraftwerk.',
      [
        'Generator im Kraftwerk',
        'Transformator erhöht die Spannung',
        'Hochspannungsleitung über weite Strecken',
        'Transformator verkleinert die Spannung',
        'Steckdose im Haus',
      ],
      'Im Kraftwerk entsteht die Spannung im Generator. Für den Transport wird sie erhöht. Am Ziel verkleinern Transformatoren sie wieder auf 230 V für die Steckdose.',
      'Die Hochspannungsübertragung spart Energie, denn bei hoher Spannung ist die Stromstärke klein und die Wärmeverluste in den Leitungen sind gering.',
      'Generator → Hoch → Fernleitung → Runter → Steckdose',
    ),
  () =>
    T.sort(
      'sort-sekundaer',
      'Ein Transformator hat 100 Windungen auf der Primärseite und liegt an 10 V. Ordne die Sekundärspulen nach der entstehenden Spannung, die kleinste zuerst.',
      ['10 Windungen', '50 Windungen', '100 Windungen', '200 Windungen'],
      'Die Sekundärspannung ist U2 = 10 V · N2 : 100. Das ergibt 1 V, 5 V, 10 V und 20 V. Je mehr Windungen, desto größer die Spannung.',
      'Bei gleicher Primärseite ist die Sekundärspannung zur Windungszahl der Sekundärspule proportional.',
      '1 V < 5 V < 10 V < 20 V',
    ),
  () =>
    T.bars(
      'bar-spannung',
      {
        q: 'Ein Transformator hat 100 Primärwindungen und liegt an der Spannung 20 V. Zeichne ein Säulendiagramm der Sekundärspannung für die Sekundärwindungen 50, 100, 200 und 300.',
        categories: ['50 Wdg.', '100 Wdg.', '200 Wdg.', '300 Wdg.'],
        data: [10, 20, 40, 60],
        yMax: 60,
        step: 10,
        yLabel: 'Spannung in V',
        table: 'Primärspule: 100 Windungen, 20 V',
        sol: '50 Wdg.: 10 V, 100 Wdg.: 20 V, 200 Wdg.: 40 V, 300 Wdg.: 60 V',
        expl: 'Es gilt U2 = 20 V · N2 : 100. Das ergibt für 50 Windungen 10 V, für 100 Windungen 20 V, für 200 Windungen 40 V und für 300 Windungen 60 V.',
      },
      'Die Sekundärspannung ist zur Windungszahl der Sekundärspule proportional, wenn die Primärseite unverändert bleibt.',
    ),
  () =>
    T.meter(
      'meter-sekundaer',
      'An einem Transformator liegt auf der Sekundärseite ein Voltmeter. Lies die Sekundärspannung ab.',
      { instrument: 'voltmeter', min: 0, max: 10, major: 2, minor: 0.5, unit: 'V', value: 6 },
      'Der Zeiger steht genau auf der Zahl 6: 6 V.',
      'Das Voltmeter misst die Spannung zwischen den Anschlüssen der Sekundärspule. Auf der Skala liegen zwischen zwei Zahlen vier Teilstriche.',
    ),
  () =>
    T.cloze(
      'cloze-kern',
      'Ergänze den Satz zum Aufbau.',
      ['Ein Transformator besteht aus zwei Spulen auf einem gemeinsamen ', '.'],
      [['Eisenkern', 'Kern', 'Eisenkern (Kern)']],
      'Eisenkern',
      'Der Eisenkern verbindet die beiden Spulen magnetisch und leitet das Magnetfeld.',
      'Der gemeinsame Eisenkern sorgt dafür, dass fast das gesamte Magnetfeld der Primärspule die Sekundärspule durchsetzt.',
    ),
  (rng) =>
    T.mc(
      rng,
      'mc-hoch',
      'Warum überträgt man elektrische Energie über weite Strecken mit Hochspannung?',
      'Bei gleicher Leistung ist die Stromstärke kleiner, und die Wärmeverluste in den Leitungen sind geringer.',
      [
        'Bei Hochspannung fließen die Elektronen schneller und kommen eher an.',
        'Hochspannung ist ungefährlicher als niedrige Spannung.',
        'Mit Hochspannung kann man Energie erzeugen.',
      ],
      'Die Leistung ist das Produkt aus Spannung und Stromstärke. Bei hoher Spannung genügt eine kleine Stromstärke, und die Wärmeverluste der Leitung wachsen mit der Stromstärke. So geht weniger Energie verloren.',
      'Bei der Energieübertragung möchte man Verluste klein halten. Deshalb transformiert man die Spannung hoch und die Stromstärke herunter.',
    ),
  (rng) =>
    T.formula(
      rng,
      'slots-formel',
      'Setze die Formel zusammen, die für einen Transformator ohne Verluste die Spannungen U1, U2 und die Windungszahlen N1, N2 verknüpft.',
      ['U1', '/', 'U2', '=', 'N1', '/', 'N2'],
      ['·'],
      'U1 / U2 = N1 / N2',
      'Die Spannungen verhalten sich wie die Windungszahlen: U1 zu U2 gleich N1 zu N2.',
      'Diese Beziehung gilt nur für einen idealen Transformator ohne Verluste. Sie erlaubt, aus drei bekannten Größen die vierte zu berechnen.',
    ),
)

const TRAFO_GROUPS: Record<string, string[]> = {
  windungen: ['spannung', 'windungen'],
}

export const PHYSIK_ERG_ELEK_PART6: PhysikErgTopic[] = [
  ergTopic('ph-erg-elek-halbleiter-einfach', 'Leitungsmodell von Halbleitern (einfach, ohne Dotierung)', 'hs', withScenarioGroups('hleinfach', HLEINFACH_GROUPS, hleinfach)),
  ergTopic('ph-erg-elek-elektromagnet-einfach', 'Elektromagnet und magnetische Wirkung des Stromes (einfach)', 'hs', withScenarioGroups('emag', EMAG_GROUPS, emag)),
  ergTopic('ph-erg-elek-transformator-einfach', 'Transformator ohne Hochspannungsrechnung', 'hs', withScenarioGroups('trafo', TRAFO_GROUPS, trafo)),
]

void SERIES_EXAMPLE
void paramSliderTask
