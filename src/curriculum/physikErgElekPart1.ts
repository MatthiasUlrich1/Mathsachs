/**
 * Physik-Ergaenzungspool, Gruppe Elektrik, Teil 1 (handgeschriebene Aufgaben):
 *   - ph-erg-elek-elektrische-leistung-und-arbeit  P = U·I, E = P·t, Kosten, Zaehler (hs, mitnutzbar rs)
 *   - ph-erg-elek-kurzschluss-sicherungen          Kurzschluss, Ueberlast, Sicherungen (hs, mitnutzbar rs)
 *
 * Konventionen: Netzspannung 230 V; Strompreis in Rechenaufgaben stets in der Aufgabe gegeben
 * (0,30 € je kWh, glatte Zahlen). Typische Leistungen sind Groessenordnungen und als solche formuliert.
 */
import { pick } from '../lib/rng'
import { METER_EXAMPLE, SERIES_EXAMPLE } from '../lib/circuitExamples'
import { ergTopic, makeKit, withScenarioGroups } from './physikErgElekKit'
import { mixedVariants } from './taskHelpers'
import type { PhysikErgTopic } from './physikErgaenzung'

// ═══ 1. Elektrische Leistung und Arbeit ═══════════════════════════════════════════════════
const L = makeKit('leistung')

const leistung = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Haartrockner liegt an 230 V. Durch ihn fließt die Stromstärke 4 A. Wie groß ist seine Leistung?', v: 920, e: 'P = U · I = 230 V · 4 A = 920 W.' },
      { q: 'Ein Wasserkocher liegt an 230 V. Durch ihn fließt die Stromstärke 8 A. Wie groß ist seine Leistung?', v: 1840, e: 'P = U · I = 230 V · 8 A = 1 840 W.' },
      { q: 'Ein Toaster liegt an 230 V. Durch ihn fließt die Stromstärke 3 A. Wie groß ist seine Leistung?', v: 690, e: 'P = U · I = 230 V · 3 A = 690 W.' },
    ])
    return L.num('p-ui', s.q, s.v, s.e, 'Die elektrische Leistung gibt an, wie viel elektrische Energie ein Gerät in jeder Sekunde umsetzt. Man berechnet sie aus der Spannung am Gerät und der Stromstärke durch das Gerät. Die Einheit ist das Watt (W): 1 W = 1 V · 1 A.', { unit: 'W' })
  },
  (rng) => {
    const s = pick(rng, [
      { q: 'Auf dem Typschild eines Staubsaugers steht: 230 V, 1 150 W. Wie groß ist die Stromstärke im Betrieb?', v: 5, e: 'Aus P = U · I folgt I = P : U = 1 150 W : 230 V = 5 A.' },
      { q: 'Auf dem Typschild einer Mikrowelle steht: 230 V, 1 380 W. Wie groß ist die Stromstärke im Betrieb?', v: 6, e: 'Aus P = U · I folgt I = P : U = 1 380 W : 230 V = 6 A.' },
      { q: 'Auf dem Typschild eines Heizlüfters steht: 230 V, 2 300 W. Wie groß ist die Stromstärke im Betrieb?', v: 10, e: 'Aus P = U · I folgt I = P : U = 2 300 W : 230 V = 10 A.' },
    ])
    return L.num('i-pu', s.q, s.v, s.e, 'Leistung, Spannung und Stromstärke hängen zusammen. Kennt man die Leistung auf dem Typschild und die Netzspannung, kann man die Formel so umstellen, dass die Stromstärke allein auf einer Seite steht.', { unit: 'A' })
  },
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Fernseher mit der Leistung 100 W läuft 5 Stunden. Wie viel Energie nimmt er auf? Gib das Ergebnis in kWh an.', v: 0.5, e: '100 W = 0,1 kW. E = P · t = 0,1 kW · 5 h = 0,5 kWh.' },
      { q: 'Eine Lampe mit der Leistung 60 W brennt 10 Stunden. Wie viel Energie nimmt sie auf? Gib das Ergebnis in kWh an.', v: 0.6, e: '60 W = 0,06 kW. E = P · t = 0,06 kW · 10 h = 0,6 kWh.' },
      { q: 'Ein Heizlüfter mit der Leistung 2 kW läuft 3 Stunden. Wie viel Energie nimmt er auf? Gib das Ergebnis in kWh an.', v: 6, e: 'E = P · t = 2 kW · 3 h = 6 kWh.' },
    ])
    return L.num('e-pt', s.q, s.v, s.e, 'Die elektrische Arbeit (Energie) ist das Produkt aus Leistung und Zeit. Rechnet man die Leistung in kW und die Zeit in h, erhält man die Energie sofort in kWh. Dabei sind 1 000 W = 1 kW.', { unit: 'kWh' })
  },
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Wäschetrockner nimmt bei einem Durchgang 3 kWh auf. Eine kWh kostet 0,30 €. Wie teuer ist ein Durchgang?', v: 0.9, e: 'Kosten = Energie · Preis = 3 kWh · 0,30 €/kWh = 0,90 €.', sol: '0,90 €' },
      { q: 'Ein Backofen nimmt bei einem Kuchen 2 kWh auf. Eine kWh kostet 0,30 €. Wie teuer ist das Backen?', v: 0.6, e: 'Kosten = Energie · Preis = 2 kWh · 0,30 €/kWh = 0,60 €.', sol: '0,60 €' },
      { q: 'Ein Geschirrspüler nimmt bei einem Programm 1,5 kWh auf. Eine kWh kostet 0,30 €. Wie teuer ist ein Programm?', v: 0.45, e: 'Kosten = Energie · Preis = 1,5 kWh · 0,30 €/kWh = 0,45 €.', sol: '0,45 €' },
    ])
    return L.num('kosten', s.q, s.v, s.e, 'Der Stromzähler misst die Energie in kWh. Der Stromanbieter berechnet die Kosten, indem er die verbrauchte Energie mit dem Preis für eine Kilowattstunde malnimmt.', { unit: '€', sol: s.sol, eps: 1e-6 })
  },
  (rng) => {
    const s = pick(rng, [
      { q: 'Der Stromzähler einer Wohnung zeigt am Monatsanfang 5 120 kWh und am Monatsende 5 205 kWh. Wie viel Energie wurde in diesem Monat verbraucht?', v: 85, e: 'Verbrauch = Zählerstand am Ende − Zählerstand am Anfang = 5 205 kWh − 5 120 kWh = 85 kWh.' },
      { q: 'Der Stromzähler eines Hauses zeigt am 1. Januar 7 410 kWh und am 1. April 7 680 kWh. Wie viel Energie wurde in diesen drei Monaten verbraucht?', v: 270, e: 'Verbrauch = 7 680 kWh − 7 410 kWh = 270 kWh.' },
    ])
    return L.num('zaehler', s.q, s.v, s.e, 'Ein Stromzähler zählt die verbrauchte Energie immer weiter hoch. Den Verbrauch in einem Zeitraum erhält man deshalb aus zwei Ablesungen, indem man den alten vom neuen Zählerstand abzieht.', { unit: 'kWh' })
  },
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Toaster hat die Leistung 800 W. Gib die Leistung in kW an.', v: 0.8, u: 'kW', e: '1 kW = 1 000 W. Also 800 W : 1 000 = 0,8 kW.' },
      { q: 'Ein Elektroherd hat eine Kochplatte mit der Leistung 2,5 kW. Gib die Leistung in W an.', v: 2500, u: 'W', e: '1 kW = 1 000 W. Also 2,5 · 1 000 W = 2 500 W.' },
      { q: 'Ein Heizlüfter nimmt in einer Stunde die Energie 4 500 Wh auf. Gib die Energie in kWh an.', v: 4.5, u: 'kWh', e: '1 kWh = 1 000 Wh. Also 4 500 Wh : 1 000 = 4,5 kWh.' },
    ])
    return L.num('umrechnung', s.q, s.v, s.e, 'Die Vorsilbe „Kilo“ bedeutet tausend. Von der kleineren Einheit (W, Wh) zur größeren (kW, kWh) teilt man durch 1 000, in die andere Richtung multipliziert man mit 1 000.', { unit: s.u })
  },
  (rng) => {
    const s = pick(rng, [
      { q: 'Eine Steckdose ist mit 16 A abgesichert. Die Netzspannung beträgt 230 V. Welche Leistung dürfen alle angeschlossenen Geräte zusammen höchstens haben?', v: 3680, e: 'P = U · I = 230 V · 16 A = 3 680 W.' },
      { q: 'Ein Stromkreis im Keller ist mit 10 A abgesichert. Die Netzspannung beträgt 230 V. Welche Leistung dürfen alle angeschlossenen Geräte zusammen höchstens haben?', v: 2300, e: 'P = U · I = 230 V · 10 A = 2 300 W.' },
    ])
    return L.num('sicherung-pmax', s.q, s.v, s.e, 'Eine Sicherung begrenzt die Stromstärke in einem Stromkreis. Über P = U · I lässt sich daraus ausrechnen, welche Gesamtleistung die angeschlossenen Geräte nicht überschreiten dürfen.', { unit: 'W' })
  },
  () =>
    L.meter(
      'meter-amp',
      'Eine Glühlampe liegt an 12 V. Lies am Amperemeter die Stromstärke durch die Lampe ab.',
      { instrument: 'amperemeter', min: 0, max: 3, major: 0.5, minor: 0.1, unit: 'A', value: 1.5 },
      'Der Zeiger steht auf der Mitte zwischen 1 und 2: 1,5 A. Daraus folgt die Leistung der Lampe: P = U · I = 12 V · 1,5 A = 18 W.',
      'Um die Leistung eines Geräts zu bestimmen, misst man die Stromstärke mit dem Amperemeter. Zusammen mit der bekannten Spannung kann man dann P = U · I berechnen.',
    ),
  (rng) =>
    L.mc(
      rng,
      'mc-led',
      'Eine LED-Lampe und eine Glühlampe leuchten gleich hell und brennen gleich lange. Welche Aussage stimmt?',
      'Die LED-Lampe hat die kleinere Leistung und nimmt in dieser Zeit weniger Energie auf.',
      [
        'Die Glühlampe hat die kleinere Leistung und nimmt in dieser Zeit weniger Energie auf.',
        'Beide haben dieselbe Leistung, weil sie gleich hell leuchten.',
        'Die LED-Lampe hat die kleinere Leistung, nimmt aber in dieser Zeit gleich viel Energie auf.',
      ],
      'Die Glühlampe setzt viel Energie in Wärme um und gibt nur wenig als Licht ab. Die LED-Lampe liefert dieselbe Helligkeit mit kleinerer Leistung, zum Beispiel 8 W statt 60 W. Weil E = P · t gilt, braucht sie bei gleicher Zeit weniger Energie.',
      'Bei Lampen kommt es darauf an, wie viel von der aufgenommenen Energie als Licht ankommt. Der Rest wird zu Wärme. Je kleiner die Leistung bei gleicher Helligkeit ist, desto weniger Energie wird in derselben Zeit gebraucht.',
    ),
  () =>
    L.ms(
      'ms-standby',
      'Der Fernseher ist mit der Fernbedienung ausgeschaltet. Das rote Standby-Licht leuchtet noch. Welche Aussagen sind richtig?',
      ['Auch im Standby nimmt das Gerät eine kleine Leistung auf.', 'Mit einer Steckerleiste mit Schalter kann man das Gerät ganz vom Netz trennen und so Energie sparen.'],
      ['Im Standby ist die Leistung genau 0 W.', 'Im Standby entstehen keine Stromkosten, weil das Gerät nichts anzeigt.'],
      'Im Standby bleiben zum Beispiel der Empfänger für die Fernbedienung und die Anzeige in Betrieb. Dafür fließt ein kleiner Strom, die Leistung ist größer als null. Über viele Stunden summiert sich das zu Energie und Kosten. Ein Schalter in der Steckerleiste trennt das Gerät vollständig vom Netz.',
      'Viele Geräte haben auch im Bereitschaftsbetrieb (Standby) eine kleine Leistungsaufnahme. Weil E = P · t gilt, entsteht auch bei kleiner Leistung ein Verbrauch, wenn das Gerät den ganzen Tag angeschlossen ist.',
    ),
  (rng) =>
    L.mc(
      rng,
      'mc-kombi',
      'An einer Steckdose sind höchstens 3 680 W erlaubt. Es läuft schon ein Wasserkocher mit 2 000 W. Welches weitere Gerät darf gleichzeitig laufen, ohne dass die Sicherung auslöst?',
      'ein Toaster mit 800 W',
      ['ein Heizlüfter mit 2 000 W', 'ein Backofen mit 3 000 W', 'ein Staubsauger mit 1 800 W'],
      'Für das zweite Gerät bleiben 3 680 W − 2 000 W = 1 680 W. Der Toaster mit 800 W passt. Der Staubsauger mit 1 800 W überschreitet die Grenze (zusammen 3 800 W), der Heizlüfter (zusammen 4 000 W) und der Backofen (zusammen 5 000 W) ebenfalls.',
      'Die Leistungen aller gleichzeitig laufenden Geräte an einem Stromkreis werden addiert. Die Summe darf die Leistung nicht überschreiten, die zur Absicherung des Stromkreises gehört.',
    ),
  () =>
    L.ms(
      'ms-typschild',
      'Auf dem Typschild eines Haartrockners steht: 230 V ~, 50 Hz, 1 600 W. Was kann man daraus ablesen?',
      ['Das Gerät ist für die Netzspannung 230 V gebaut.', 'Das Gerät nimmt im Betrieb die Leistung 1 600 W auf.'],
      ['Das Gerät verbraucht in jeder Stunde genau 230 Wh.', 'Durch das Gerät fließen immer 50 A.'],
      'Das Typschild nennt die Nennspannung und die Nennleistung. Die 50 Hz geben die Frequenz der Wechselspannung an. Wie viel Energie das Gerät verbraucht, hängt von der Betriebsdauer ab (E = P · t). Die Stromstärke ergibt sich aus P : U und beträgt hier etwa 7 A.',
      'Das Typschild eines Geräts nennt die wichtigsten elektrischen Daten, zum Beispiel Nennspannung, Frequenz und Nennleistung. Die verbrauchte Energie steht dort nicht, weil sie von der Betriebsdauer abhängt.',
    ),
  (rng) =>
    L.pair(
      rng,
      'pair-geraete',
      'Ordne jedem Gerät die Leistung zu, die auf seinem Typschild typischerweise steht.',
      [
        ['Handy-Ladegerät', '5 W'],
        ['LED-Lampe', '10 W'],
        ['Fernseher', '100 W'],
        ['Wasserkocher', '2 000 W'],
      ],
      'Geräte, die Wärme erzeugen (Wasserkocher, Herd, Heizlüfter), haben die größte Leistung. Geräte mit Elektronik wie Ladegerät oder LED-Lampe kommen mit wenigen Watt aus. Der Fernseher liegt dazwischen.',
      'Die Leistung eines Geräts zeigt, wie schnell es Energie umsetzt. Geräte, die etwas erwärmen, brauchen viel Leistung, weil Wärme viel Energie erfordert. Die Zahlen sind typische Größenordnungen und können je nach Gerät abweichen.',
    ),
  () =>
    L.sort(
      'sort-p-ui',
      'Vier Geräte werden betrieben. Gegeben sind Spannung und Stromstärke. Ordne die Geräte nach ihrer Leistung, die kleinste zuerst.',
      ['Taschenlampe: 3 V, 0,5 A', 'Spielzeugauto: 6 V, 2 A', 'Laptop-Netzteil: 19 V, 3 A', 'Staubsauger: 230 V, 5 A'],
      'Mit P = U · I: Taschenlampe 3 V · 0,5 A = 1,5 W, Spielzeugauto 6 V · 2 A = 12 W, Laptop-Netzteil 19 V · 3 A = 57 W, Staubsauger 230 V · 5 A = 1 150 W.',
      'Die Leistung eines Geräts bekommt man erst, wenn man Spannung und Stromstärke miteinander multipliziert. Ein Gerät mit großer Stromstärke muss nicht die größte Leistung haben, wenn seine Spannung klein ist.',
      '1,5 W < 12 W < 57 W < 1 150 W',
    ),
  (rng) =>
    L.classify(
      rng,
      'classify-einheiten',
      'Gehört die Einheit zur Leistung oder zur Energie (Arbeit)? Ordne zu.',
      ['Leistung', 'Energie (Arbeit)'],
      [
        ['Watt (W)', 0],
        ['Kilowatt (kW)', 0],
        ['Kilowattstunde (kWh)', 1],
        ['Wattstunde (Wh)', 1],
        ['Joule (J)', 1],
      ],
      'Watt und Kilowatt messen die Leistung, also Energie je Zeit. Wattstunde, Kilowattstunde und Joule sind Einheiten der Energie, denn sie entstehen aus Leistung mal Zeit (Wh, kWh) oder sind die Grundeinheit der Energie (J).',
      'Leistung und Energie werden oft verwechselt. Die Leistung sagt, wie schnell Energie umgesetzt wird, die Energie sagt, wie viel insgesamt umgesetzt wurde. Eine Einheit mit „-stunde“ am Ende gehört immer zur Energie.',
    ),
  (rng) =>
    L.pair(
      rng,
      'cause-aenderung',
      'Was ändert sich, wenn man eine Größe beim Betrieb eines Geräts ändert? Ordne zu.',
      [
        ['Die Leistung des Geräts wird verdoppelt, die Betriebsdauer bleibt gleich.', 'Die aufgenommene Energie verdoppelt sich.'],
        ['Das Gerät läuft nur halb so lange, die Leistung bleibt gleich.', 'Die aufgenommene Energie halbiert sich.'],
        ['Der Preis für eine kWh steigt, der Verbrauch bleibt gleich.', 'Die Stromkosten steigen.'],
        ['Das Gerät wird vom Netz getrennt.', 'Es wird keine Energie mehr aufgenommen.'],
      ],
      'Wegen E = P · t ist die Energie zur Leistung und zur Zeit proportional: doppelte Leistung oder doppelte Zeit bedeuten doppelte Energie, halbe Zeit bedeutet halbe Energie. Die Kosten ergeben sich aus der Energie und dem Preis je kWh.',
      'Die aufgenommene Energie wächst im gleichen Verhältnis wie die Leistung und wie die Betriebsdauer. Wird eine der beiden Größen null, ist auch die Energie null.',
      ['Änderung', 'Folge'],
    ),
  () =>
    L.bars(
      'bar-energie',
      {
        q: 'Vier Geräte laufen an einem Tag unterschiedlich lange. Die Leistung und die Betriebsdauer stehen in der Tabelle. Zeichne ein Säulendiagramm der aufgenommenen Energie je Gerät in Wh.',
        categories: ['Lampe', 'Fernseher', 'Computer', 'Haartrockner'],
        data: [200, 300, 400, 500],
        yMax: 600,
        step: 100,
        yLabel: 'Energie in Wh',
        table: 'Gerät | Leistung | Dauer\nLampe | 50 W | 4 h\nFernseher | 100 W | 3 h\nComputer | 200 W | 2 h\nHaartrockner | 1 000 W | 0,5 h',
        sol: 'Lampe 200 Wh, Fernseher 300 Wh, Computer 400 Wh, Haartrockner 500 Wh',
        expl: 'Mit E = P · t: Lampe 50 W · 4 h = 200 Wh, Fernseher 100 W · 3 h = 300 Wh, Computer 200 W · 2 h = 400 Wh, Haartrockner 1 000 W · 0,5 h = 500 Wh. Der Haartrockner hat die größte Leistung, braucht aber nur kurz; die Energie hängt von beidem ab.',
      },
      'Die aufgenommene Energie hängt von der Leistung und von der Dauer ab. Ein Gerät mit sehr großer Leistung kann bei kurzer Betriebsdauer weniger Energie aufnehmen als ein schwächeres Gerät, das lange läuft.',
    ),
  () =>
    L.circuit(
      'circuit-messen',
      {
        question: 'Du willst die Leistung der Lampe L1 bestimmen. Baue eine Schaltung, mit der du die Stromstärke durch die Lampe und die Spannung an der Lampe messen kannst.',
        ...METER_EXAMPLE,
        requires: [
          { type: 'closedLoop', through: ['L1'] },
          { type: 'series', a: 'A1', b: 'L1' },
          { type: 'parallel', a: 'V1', b: 'L1' },
        ],
        solution: 'Das Amperemeter liegt in Reihe mit der Lampe, das Voltmeter parallel zur Lampe.',
        explanation: 'Die Stromstärke misst man, indem der Strom durch das Amperemeter fließt: es wird in Reihe mit der Lampe geschaltet. Die Spannung misst man an den beiden Anschlüssen der Lampe: das Voltmeter wird parallel zur Lampe geschaltet. Dann ist P = U · I.',
      },
      'Zur Leistungsbestimmung braucht man zwei Messwerte. Ein Amperemeter muss vom ganzen Strom durchflossen werden, ein Voltmeter wird dagegen an die beiden Anschlüsse des Bauteils gelegt, dessen Spannung man wissen will.',
    ),
  (rng) =>
    L.formula(
      rng,
      'slots-formel',
      'Setze die Formel für die elektrische Energie E zusammen, die ein Gerät mit der Leistung P in der Zeit t aufnimmt.',
      ['E', '=', 'P', '·', 't'],
      ['U'],
      'E = P · t',
      'Energie ist Leistung mal Zeit: Je größer die Leistung und je länger die Zeit, desto mehr Energie wird aufgenommen. Die Spannung U wird hier nicht gebraucht.',
      'Die elektrische Arbeit W oder E beschreibt, wie viel Energie ein Gerät in einer bestimmten Zeit umsetzt. Sie ergibt sich aus der Leistung und der Zeit, in der diese Leistung anliegt.',
    ),
  () =>
    L.cloze(
      'cloze-kwh',
      'Ergänze den Satz zur Einheit kWh.',
      ['Eine Kilowattstunde ist die Energie, die ein Gerät mit der Leistung 1 kW in einer ', ' aufnimmt.'],
      [['Stunde', '1 Stunde', 'Stunde (h)']],
      'Stunde',
      'Die Einheit kWh entsteht aus kW · h. Ein Gerät mit 1 kW nimmt in einer Stunde also 1 kWh auf.',
      'Die Einheiten der elektrischen Energie sind aus Leistung und Zeit zusammengesetzt. Das erkennt man am Namen: Kilowatt mal Stunde ergibt Kilowattstunde.',
    ),
)

const LEISTUNG_GROUPS: Record<string, string[]> = {
  'steckdose-16a': ['sicherung-pmax', 'mc-kombi'],
  'energie-pt': ['e-pt', 'bar-energie'],
}

// ═══ 2. Kurzschluss und Sicherungen ═══════════════════════════════════════════════════
const K = makeKit('kurzschluss')

const kurzschluss = mixedVariants(
  (rng) =>
    K.mc(
      rng,
      'mc-was-ist',
      'Was versteht man unter einem Kurzschluss?',
      'Der Strom findet einen Weg mit sehr kleinem Widerstand und wird dadurch sehr groß.',
      [
        'Der Stromkreis wird durch einen Schalter geöffnet und der Strom ist null.',
        'Die Spannung der Steckdose fällt kurz aus.',
        'Ein Gerät nimmt für kurze Zeit eine sehr kleine Leistung auf.',
      ],
      'Beim Kurzschluss verbindet ein Leiter ohne Verbraucher die beiden Pole der Spannungsquelle. Der Widerstand ist dann sehr klein und die Stromstärke wird sehr groß. Der Leiter kann sich stark erwärmen.',
      'Verbraucher im Stromkreis sorgen für einen Widerstand, der die Stromstärke begrenzt. Fehlt dieser Widerstand, weil die Pole der Quelle direkt verbunden sind, wächst die Stromstärke stark an.',
    ),
  () =>
    K.ms(
      'ms-folgen',
      'Ein Kabel mit beschädigter Isolierung berührt ein zweites Kabel, sodass ein Kurzschluss entsteht. Welche Folgen sind möglich?',
      ['Die Stromstärke wird sehr groß.', 'Die Leitungen erwärmen sich stark und es kann ein Brand entstehen.'],
      ['Die Spannung der Steckdose steigt auf das Doppelte.', 'Alle angeschlossenen Geräte laufen schneller.'],
      'Die Stromstärke steigt, weil nur noch der sehr kleine Widerstand der Leitungen im Weg ist. Nach P = U · I wird dabei viel Energie in Wärme umgesetzt. Isolierung kann schmelzen, Gegenstände in der Nähe können sich entzünden.',
      'Ein großer Strom erwärmt jeden Leiter, durch den er fließt. Darum ist ein Kurzschluss gefährlich, wenn nichts den Strom rechtzeitig unterbricht.',
    ),
  (rng) =>
    K.pair(
      rng,
      'pair-ursache',
      'Wie entsteht der Fehler? Ordne jeder Ursache die Folge zu.',
      [
        ['Die Isolierung eines Kabels ist durchgescheuert und beide Drähte berühren sich.', 'Es entsteht ein Kurzschluss.'],
        ['An eine Mehrfachsteckdose werden mehrere Heizgeräte gleichzeitig angeschlossen.', 'Die Leitung wird überlastet.'],
        ['Der Schalter wird geöffnet.', 'Der Stromkreis ist unterbrochen, es fließt kein Strom.'],
        ['Ein Metallgegenstand stellt eine Verbindung zwischen Außenleiter und Schutzleiter her.', 'Es fließt ein großer Strom gegen Erde.'],
      ],
      'Beim Kurzschluss berühren sich Leiter, ohne dass ein Verbraucher dazwischen liegt. Bei der Überlastung werden zu viele Verbraucher gleichzeitig betrieben, der Gesamtstrom wird zu groß. Ein offener Schalter trennt den Stromkreis.',
      'Zu große Ströme entstehen auf zwei Wegen: durch einen Kurzschluss, bei dem der Widerstand klein wird, und durch Überlastung, bei der zu viele Geräte gleichzeitig laufen. Beide Fälle erwärmen die Leitungen.',
      ['Ursache', 'Folge'],
    ),
  (rng) =>
    K.pair(
      rng,
      'pair-schutz',
      'Ordne jedem Schutzelement die richtige Beschreibung zu.',
      [
        ['Schmelzsicherung', 'Ein dünner Draht schmilzt bei zu großer Stromstärke durch und muss danach ersetzt werden.'],
        ['Leitungsschutzschalter (Sicherungsautomat)', 'Er schaltet bei zu großer Stromstärke ab und kann danach wieder eingeschaltet werden.'],
        ['FI-Schalter', 'Er schaltet ab, wenn ein Fehlerstrom über den Körper oder die Erde fließt.'],
        ['Schutzleiter', 'Er leitet bei einem Fehler im Gerät den Strom sicher zur Erde ab.'],
      ],
      'Schmelzsicherung und Leitungsschutzschalter schützen die Leitung vor zu großer Stromstärke. Der FI-Schalter schützt Menschen, weil er einen Fehlerstrom bemerkt. Der Schutzleiter führt Fehlerströme zur Erde.',
      'In der Hausinstallation arbeiten mehrere Schutzeinrichtungen zusammen. Jede hat eine eigene Aufgabe: die Leitung schützen, den Menschen schützen oder den Fehlerstrom ableiten.',
    ),
  () =>
    K.num(
      'i-gesamt',
      'In einer Küche sind an einem Stromkreis (230 V) gleichzeitig ein Wasserkocher mit 2 300 W und ein Toaster mit 920 W angeschlossen. Wie groß ist die Stromstärke in der gemeinsamen Zuleitung?',
      14,
      'Gesamtleistung: 2 300 W + 920 W = 3 220 W. Stromstärke: I = P : U = 3 220 W : 230 V = 14 A.',
      'Mehrere Geräte an einer Steckdosenleiste liegen parallel an derselben Spannung. Ihre Leistungen addieren sich, und damit auch ihre Ströme in der gemeinsamen Zuleitung.',
      { unit: 'A' },
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Stromkreis ist mit einer 16-A-Sicherung abgesichert. Ein Heizlüfter und ein Wasserkocher laufen gleichzeitig. Durch den Heizlüfter fließen 9 A, durch den Wasserkocher 8 A. Wie groß ist der Gesamtstrom?', v: 17, e: 'Die Ströme addieren sich: 9 A + 8 A = 17 A. Das ist mehr als 16 A.' },
      { q: 'Ein Stromkreis ist mit einer 10-A-Sicherung abgesichert. Eine Lampe zieht 1 A, ein Fernseher 1 A und ein Staubsauger 5 A. Wie groß ist der Gesamtstrom?', v: 7, e: 'Die Ströme addieren sich: 1 A + 1 A + 5 A = 7 A. Das ist weniger als 10 A.' },
    ])
    return K.num('i-summe', s.q, s.v, s.e, 'Laufen mehrere Geräte an einem Stromkreis gleichzeitig, fließen die Einzelströme in der gemeinsamen Zuleitung zusammen. Der Gesamtstrom ist die Summe der Einzelströme.', { unit: 'A' })
  },
  (rng) =>
    K.mc(
      rng,
      'mc-ueberlast',
      'In einem Stromkreis ist eine Sicherung mit 16 A eingebaut. Die laufenden Geräte würden zusammen 20 A ziehen. Was passiert?',
      'Die Sicherung löst aus und unterbricht den Stromkreis.',
      [
        'Die Sicherung erhöht die Spannung, damit weniger Strom fließt.',
        'Die Geräte laufen weiter, nur die Leitung wird etwas wärmer.',
        'Die Sicherung teilt den Strom auf zwei Leitungen auf.',
      ],
      'Eine Sicherung ist so gewählt, dass sie vor der gefährlichen Erwärmung der Leitung auslöst. Fließen 20 A statt der erlaubten 16 A, unterbricht sie den Stromkreis. Danach fließt kein Strom mehr.',
      'Eine Sicherung ist eine bewusst eingebaute Schwachstelle im Stromkreis. Sie öffnet den Kreis, sobald die Stromstärke den Nennwert deutlich überschreitet, und schützt so die Leitung vor Überhitzung.',
    ),
  () =>
    K.circuit(
      'circuit-sicherung',
      {
        question: 'Baue einen Stromkreis, in dem die Lampe L1 durch die Sicherung F1 geschützt ist: Batterie, Sicherung und Lampe liegen in einem Kreis hintereinander.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'fuse', id: 'F1', label: 'F1' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [{ type: 'closedLoop', through: ['L1', 'F1'] }, { type: 'series', a: 'F1', b: 'L1' }],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 1, row: 0 },
          { id: 'F1', col: 2, row: 0 },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'c3', col: 3, row: 1, rot: 3 },
          { id: 'L1', col: 2, row: 1 },
          { id: 'w1', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'Batterie, Sicherung F1 und Lampe L1 liegen in einem einzigen Kreis hintereinander.',
        explanation: 'Die Sicherung muss in Reihe mit dem Verbraucher liegen, damit der ganze Strom durch sie fließt. Schmilzt der Draht in der Sicherung bei zu großer Stromstärke, ist der Kreis unterbrochen und die Lampe geht aus.',
      },
      'Eine Sicherung schützt nur dann, wenn der gesamte Strom durch sie hindurchfließt. Deshalb schaltet man sie in Reihe zu dem, was sie schützen soll.',
    ),
  () =>
    K.circuit(
      'circuit-kurzschlussweg',
      {
        question: 'Baue die Schaltung so auf, dass die Lampe L1 leuchtet, wenn der Schalter S1 geschlossen ist. Die Schaltung darf in keiner Schalterstellung einen Kurzschluss enthalten.',
        ...SERIES_EXAMPLE,
        requires: [{ type: 'closedLoop', through: ['L1', 'S1'] }, { type: 'noShortCircuit' }],
        solution: 'Batterie, Schalter S1 und Lampe L1 liegen in einem Kreis hintereinander, keine Leitung überbrückt die Batterie.',
        explanation: 'Der Strom muss durch die Lampe fließen. Würde eine Leitung ohne Verbraucher beide Pole der Batterie verbinden, wäre das ein Kurzschluss. Mit Schalter und Lampe in Reihe ist der Widerstand der Lampe immer im Stromkreis.',
      },
      'Ein Kurzschluss entsteht, wenn zwischen den Polen der Spannungsquelle kein Verbraucher liegt. In Schaltplänen erkennt man ihn daran, dass es einen Weg von Pol zu Pol gibt, der nur aus Leitungen besteht.',
    ),
  (rng) =>
    K.classify(
      rng,
      'classify-gefahr',
      'Was ist im Haushalt richtig und was ist gefährlich? Ordne zu.',
      ['sicher', 'gefährlich'],
      [
        ['Ein defektes Kabel von einer Fachkraft austauschen lassen', 0],
        ['Ein Gerät mit beschädigtem Kabel weiter benutzen', 1],
        ['Vor dem Auswechseln der Sicherung den Stromkreis abschalten', 0],
        ['Eine durchgebrannte Sicherung mit Draht überbrücken', 1],
        ['Eine Steckdose mit zu vielen Geräten überlasten', 1],
        ['Den Stecker an der Steckerhülle ziehen, nicht am Kabel', 0],
      ],
      'Beschädigte Kabel und überbrückte Sicherungen nehmen den Schutz weg und können einen Brand oder einen Stromschlag verursachen. Sicher ist, Fehler beheben zu lassen, vor Arbeiten abzuschalten und den Stecker richtig zu ziehen.',
      'Schutzeinrichtungen funktionieren nur, wenn man sie nicht umgeht. Eine durchgebrannte Sicherung zeigt einen Fehler an. Die Ursache muss gefunden und beseitigt werden.',
    ),
  (rng) =>
    K.mc(
      rng,
      'mc-sicherung-draht',
      'Warum ersetzt man eine durchgebrannte Schmelzsicherung nicht durch einen dicken Kupferdraht?',
      'Der Draht würde nicht durchschmelzen. Bei Überlastung könnten die Leitungen heiß werden und brennen.',
      [
        'Kupfer leitet den Strom schlechter als der Draht der Sicherung.',
        'Der Kupferdraht erhöht die Spannung im Haus.',
        'Der Kupferdraht wäre zu teuer.',
      ],
      'Die Schmelzsicherung soll bei zu großer Stromstärke als schwächste Stelle durchschmelzen und den Stromkreis öffnen. Ein dicker Draht hält viel mehr Strom aus. Dann würden die Leitungen in der Wand zuerst überhitzen.',
      'Der Sicherungsdraht ist so dünn gewählt, dass er schmilzt, bevor die Hauszuleitung gefährlich warm wird. Eine Überbrückung hebt diesen Schutz auf.',
    ),
  () =>
    K.cloze(
      'cloze-fi',
      'Ergänze den Satz zum FI-Schalter.',
      ['Der FI-Schalter schaltet den Stromkreis ab, wenn ein ', ' fließt, zum Beispiel durch den Körper eines Menschen zur Erde.'],
      [['Fehlerstrom', 'Fehlstrom']],
      'Fehlerstrom',
      'Der FI-Schalter vergleicht den Strom in der Hinleitung mit dem Strom in der Rückleitung. Fließt ein Teil des Stromes woanders ab, zum Beispiel über einen Menschen, sind beide Ströme verschieden und er schaltet in kurzer Zeit ab.',
      'Ein FI-Schalter (Fehlerstrom-Schutzschalter) schützt Menschen. Er reagiert auf kleine Ströme, die eine Sicherung noch nicht bemerken würde, die für einen Menschen aber gefährlich sein können.',
    ),
  () =>
    K.sort(
      'sort-rangfolge',
      'Ordne die Schritte nach einem ausgelösten Sicherungsautomaten in sinnvoller Reihenfolge. Beginne mit dem ersten Schritt.',
      [
        'Die Geräte am Stromkreis ausschalten oder ausstecken',
        'Die Ursache suchen, zum Beispiel ein defektes Gerät oder zu viele Verbraucher',
        'Das defekte Gerät entfernen oder die Anzahl der Verbraucher verringern',
        'Den Sicherungsautomaten wieder einschalten',
      ],
      'Zuerst nimmt man die Last vom Stromkreis, dann sucht man die Ursache und beseitigt sie. Erst danach schaltet man den Sicherungsautomaten wieder ein, sonst löst er sofort wieder aus.',
      'Eine ausgelöste Sicherung zeigt, dass im Stromkreis etwas nicht stimmt. Wer sie einfach wieder einschaltet, ohne die Ursache zu beseitigen, riskiert denselben Fehler noch einmal.',
      'Geräte ausschalten, Ursache suchen, Fehler beseitigen, Automaten einschalten',
    ),
  (rng) =>
    K.pair(
      rng,
      'pair-nennstrom',
      'Welche Sicherung passt zu welcher Aufgabe? Ordne die Nennströme zu (Netzspannung 230 V).',
      [
        ['Lampenstromkreis, höchstens etwa 2 300 W', '10 A'],
        ['Steckdosenstromkreis, höchstens etwa 3 680 W', '16 A'],
        ['Eine Leitung, die höchstens 1 150 W führen soll', '5 A'],
        ['Eine Leitung, die höchstens 4 600 W führen soll', '20 A'],
      ],
      'Der Nennstrom ergibt sich aus I = P : U. 2 300 W : 230 V = 10 A, 3 680 W : 230 V = 16 A, 1 150 W : 230 V = 5 A und 4 600 W : 230 V = 20 A.',
      'Die Sicherung wird passend zur Leitung gewählt: Die größte Leistung, die in dem Stromkreis erlaubt ist, geteilt durch die Netzspannung ergibt den Nennstrom der Sicherung.',
    ),
  () =>
    K.meter(
      'meter-gesamtstrom',
      'Ein Amperemeter misst den Gesamtstrom in einem Stromkreis, der mit 16 A abgesichert ist. Lies die Stromstärke ab.',
      { instrument: 'amperemeter', min: 0, max: 20, major: 5, minor: 1, unit: 'A', value: 13 },
      'Der Zeiger steht 3 Teilstriche hinter der 10: 13 A. Das ist weniger als 16 A, die Sicherung löst also nicht aus.',
      'Mit einem Amperemeter in der Zuleitung misst man den Gesamtstrom aller laufenden Geräte. Diesen Wert vergleicht man mit dem Nennstrom der Sicherung.',
    ),
  () =>
    K.click(
      'click-leistung-strom',
      {
        q: 'Im Diagramm ist waagerecht die Gesamtleistung aller Geräte in Einheiten von 100 W und senkrecht die Stromstärke in A aufgetragen (Netzspannung 230 V). Der Punkt P(46|20) gehört zur Leistung 4 600 W. Der Punkt für 2 300 W fehlt noch. Wo liegt er?',
        x: 23,
        y: 10,
        xRange: [0, 50],
        yRange: [0, 24],
        cell: 16,
        markers: [{ x: 46, y: 20, label: 'P' }],
        sol: '(23|10)',
        expl: 'Bei 230 V gilt I = P : 230 V. Für 2 300 W ergibt sich I = 2 300 W : 230 V = 10 A. Der Punkt liegt bei (23|10): 23 Einheiten zu 100 W und 10 A. Zur Kontrolle: 2 300 W ist die Hälfte von 4 600 W, also muss auch die Stromstärke halb so groß sein wie bei P (20 A : 2 = 10 A).',
      },
      'Bei fester Spannung wächst die Stromstärke im gleichen Verhältnis wie die Gesamtleistung. Wer Geräte hinzuschaltet, erhöht deshalb den Strom in der Zuleitung.',
    ),
  () =>
    K.ms(
      'ms-ueberlast-vermeiden',
      'Wie kann man eine Überlastung eines Stromkreises vermeiden?',
      ['Große Verbraucher wie Wasserkocher und Heizlüfter an verschiedene Stromkreise anschließen.', 'Nicht mehrere Mehrfachsteckdosen hintereinanderstecken.'],
      ['Die Sicherung durch eine mit größerem Nennstrom ersetzen.', 'Möglichst viele Geräte an eine einzige Steckdose anschließen.'],
      'Die Gesamtleistung an einem Stromkreis muss unter dem Wert bleiben, der zur Sicherung gehört. Verteilt man starke Verbraucher auf mehrere Stromkreise, bleibt jeder Kreis im erlaubten Bereich. Eine stärkere Sicherung schützt die Leitung nicht mehr.',
      'Die Leitungen in der Wand sind für einen bestimmten Strom ausgelegt. Die Sicherung wird darauf abgestimmt und darf nicht ohne Not verändert werden.',
    ),
  (rng) =>
    K.formula(
      rng,
      'slots-i-pu',
      'Setze die Formel zusammen, mit der man aus der Leistung P und der Spannung U die Stromstärke I berechnet.',
      ['I', '=', 'P', '/', 'U'],
      ['·'],
      'I = P / U',
      'Aus P = U · I folgt durch Teilen durch U die Gleichung I = P / U. Ein Malzeichen wird nicht gebraucht.',
      'Die Formel für die Leistung lässt sich nach der Stromstärke umstellen. So kann man berechnen, wie viel Strom ein Gerät mit bekannter Leistung aus dem Netz zieht.',
    ),
)

const KURZSCHLUSS_GROUPS: Record<string, string[]> = {
  gesamtstrom: ['i-gesamt', 'i-summe'],
  'sicherung-bauen': ['circuit-sicherung', 'circuit-kurzschlussweg'],
}

export const PHYSIK_ERG_ELEK_PART1: PhysikErgTopic[] = [
  ergTopic('ph-erg-elek-elektrische-leistung-und-arbeit', 'Elektrische Leistung P = U·I und elektrische Arbeit E = P·t', 'hs', withScenarioGroups('leistung', LEISTUNG_GROUPS, leistung)),
  ergTopic('ph-erg-elek-kurzschluss-sicherungen', 'Kurzschluss und Sicherungen', 'hs', withScenarioGroups('kurzschluss', KURZSCHLUSS_GROUPS, kurzschluss)),
]
