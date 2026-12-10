/**
 * Physik-Ergaenzungspool, Gruppe Elektrik, Teil 3 (handgeschriebene Aufgaben):
 *   - ph-erg-elek-energiespeicher                Akku, Kondensator, Pumpspeicher, Schwungrad (rs)
 *   - ph-erg-elek-eigenleitung-halbleiter        Leiter, Halbleiter, Isolator; Elektron-Loch-Paare; NTC, LDR (rs)
 *   - ph-erg-elek-stromwirkungen-oersted         Waerme-, Licht-, Magnet-, chemische Wirkung; Oersted-Versuch (gym)
 *
 * Konventionen: Speicherenergie E = U · Q (Q in Ah, E in Wh); Zahlenwerte von Geraeten sind typische
 * Groessenordnungen und stehen, wo sie gebraucht werden, in der Aufgabe. NTC-Verhalten als Modell in der Aufgabe gegeben.
 */
import { pick } from '../lib/rng'
import { ergTopic, makeKit, withScenarioGroups } from './physikErgElekKit'
import { iconBelongTask, mixedVariants } from './taskHelpers'
import type { PhysikErgTopic } from './physikErgaenzung'
import { cdSamplesFromFunction, cdVariant } from './physikErgWidgetKit'

// ═══ 6. Energiespeicher ═══════════════════════════════════════════════════════════════════
const S = makeKit('speicher')

const speicher = mixedVariants(
  (rng) =>
    S.classify(
      rng,
      'classify-speicherart',
      'In welcher Energieform speichert der Speicher die Energie? Ordne zu.',
      ['chemische Energie', 'Energie im elektrischen Feld', 'mechanische Energie', 'thermische Energie'],
      [
        ['Akku im Smartphone', 0],
        ['Kondensator in einem Blitzgerät', 1],
        ['Pumpspeicherwerk (Wasser im oberen Becken)', 2],
        ['Schwungrad', 2],
        ['Warmwasserspeicher', 3],
        ['Autobatterie', 0],
      ],
      'Im Akku und in der Autobatterie steckt die Energie in chemischen Stoffen. Der Kondensator speichert Ladung im elektrischen Feld. Das Wasser im oberen Becken und das Schwungrad besitzen Lage- bzw. Bewegungsenergie. Der Warmwasserspeicher hält Energie als Wärme.',
      'Energie kann in verschiedenen Formen gespeichert werden. Wichtig ist, dass sie bei Bedarf wieder in elektrische Energie oder in eine andere nutzbare Form zurückverwandelt werden kann.',
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Akku hat die Spannung 3,7 V und die Kapazität 3 Ah. Wie viel Energie ist in ihm gespeichert? Gib das Ergebnis in Wh an.', v: 11.1, e: 'E = U · Q = 3,7 V · 3 Ah = 11,1 Wh.' },
      { q: 'Eine Autobatterie hat die Spannung 12 V und die Kapazität 50 Ah. Wie viel Energie ist in ihr gespeichert? Gib das Ergebnis in Wh an.', v: 600, e: 'E = U · Q = 12 V · 50 Ah = 600 Wh.' },
      { q: 'Ein Fahrradakku hat die Spannung 36 V und die Kapazität 10 Ah. Wie viel Energie ist in ihm gespeichert? Gib das Ergebnis in Wh an.', v: 360, e: 'E = U · Q = 36 V · 10 Ah = 360 Wh.' },
    ])
    return S.num('wh', s.q, s.v, s.e, 'Die Kapazität eines Akkus wird in Amperestunden (Ah) angegeben. Multipliziert man sie mit der Spannung, erhält man die gespeicherte Energie in Wattstunden: 1 V · 1 Ah = 1 Wh.', { unit: 'Wh', eps: 1e-6 })
  },
  () =>
    S.num(
      'powerbank',
      'Eine Powerbank speichert die Energie 36 Wh. Ein Smartphone-Akku fasst 12 Wh (beide Werte in dieser Aufgabe gegeben, Verluste werden nicht berücksichtigt). Wie oft kann man das Smartphone mit der Powerbank vollständig laden?',
      3,
      'Anzahl der Ladungen = 36 Wh : 12 Wh = 3. In der Praxis sind es wegen der Verluste beim Laden etwas weniger.',
      'Die gespeicherte Energie einer Powerbank wird durch die Energie geteilt, die ein Ladevorgang braucht. Reale Geräte haben Verluste, deshalb erreicht man die berechnete Zahl nicht ganz.',
      { unit: 'mal' },
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein Elektroauto hat einen Akku mit 60 kWh. Es verbraucht auf 100 km die Energie 15 kWh. Wie weit kommt es mit einer Ladung?', v: 400, e: 'Der Akku reicht für 60 kWh : 15 kWh = 4 Strecken zu je 100 km. Reichweite = 4 · 100 km = 400 km.' },
      { q: 'Ein E-Bike hat einen Akku mit 500 Wh. Es verbraucht auf 10 km die Energie 100 Wh. Wie weit kommt es mit einer Ladung?', v: 50, e: 'Der Akku reicht für 500 Wh : 100 Wh = 5 Strecken zu je 10 km. Reichweite = 5 · 10 km = 50 km.' },
    ])
    return S.num('reichweite', s.q, s.v, s.e, 'Die Reichweite ergibt sich aus der gespeicherten Energie und dem Energieverbrauch je Strecke. Je größer der Akku und je sparsamer das Fahrzeug, desto weiter kommt man.', { unit: 'km' })
  },
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein leerer Autoakku (60 kWh) wird an einer Ladestation mit der Leistung 20 kW geladen. Verluste werden nicht berücksichtigt. Wie lange dauert das vollständige Laden?', v: 3, e: 'Zeit = Energie : Leistung = 60 kWh : 20 kW = 3 h.' },
      { q: 'Ein leerer Autoakku (44 kWh) wird an einer Wallbox mit der Leistung 11 kW geladen. Verluste werden nicht berücksichtigt. Wie lange dauert das vollständige Laden?', v: 4, e: 'Zeit = Energie : Leistung = 44 kWh : 11 kW = 4 h.' },
    ])
    return S.num('ladezeit', s.q, s.v, s.e, 'Die Energie, die in den Akku fließt, ist das Produkt aus Ladeleistung und Ladezeit. Stellt man E = P · t nach der Zeit um, erhält man die Ladedauer.', { unit: 'h' })
  },
  () =>
    S.num(
      'wirkungsgrad',
      'Ein Pumpspeicherwerk nimmt beim Hochpumpen des Wassers 100 kWh elektrische Energie auf. Beim späteren Turbinenbetrieb gibt es 75 kWh ab. Wie groß ist der Wirkungsgrad dieses Speicherzyklus? Gib ihn in Prozent an.',
      75,
      'Wirkungsgrad = zurückgewonnene Energie : eingesetzte Energie = 75 kWh : 100 kWh = 0,75 = 75 %.',
      'Bei jedem Speichervorgang geht ein Teil der Energie als Wärme verloren. Der Wirkungsgrad des gesamten Zyklus aus Laden und Entladen gibt an, welcher Anteil der eingesetzten Energie wieder zur Verfügung steht.',
      { unit: '%' },
    ),
  () =>
    S.num(
      'speicherdauer',
      'Ein Heimspeicher fasst 6 kWh. Ein Haus nimmt gleichmäßig die Leistung 500 W auf. Wie lange kann der Speicher das Haus versorgen, wenn er vollständig geladen ist (Verluste werden nicht berücksichtigt)?',
      12,
      '500 W = 0,5 kW. Zeit = Energie : Leistung = 6 kWh : 0,5 kW = 12 h.',
      'Die Lastzeit eines Speichers ist die Zeit, in der er eine bestimmte Leistung liefern kann. Sie ergibt sich aus der gespeicherten Energie geteilt durch die abgegebene Leistung.',
      { unit: 'h' },
    ),
  (rng) =>
    S.pair(
      rng,
      'pair-eigenschaft',
      'Ordne jedem Energiespeicher seine typische Eigenschaft zu.',
      [
        ['Kondensator', 'gibt die Energie sehr schnell ab, speichert aber nur wenig'],
        ['Akku', 'speichert viel Energie, das Laden dauert aber Minuten bis Stunden'],
        ['Pumpspeicherwerk', 'speichert sehr große Energiemengen für das Stromnetz'],
        ['Schwungrad', 'speichert Bewegungsenergie und gleicht kurze Schwankungen aus'],
      ],
      'Der Kondensator lädt und entlädt sich sehr schnell, kann aber im Verhältnis zur Größe wenig Energie halten. Der Akku bietet viel Energie bei langsamerem Laden. Pumpspeicherwerke sind die größten Speicher im Netz. Ein Schwungrad hilft kurzzeitig.',
      'Jeder Speicher hat Stärken und Schwächen. Ein Speicher, der viel Energie fasst, ist meist langsamer als einer, der schnell Energie abgeben kann.',
    ),
  (rng) =>
    S.pair(
      rng,
      'pair-einsatz',
      'Welcher Speicher passt zu welchem Einsatz? Ordne zu.',
      [
        ['Smartphone', 'Lithium-Ionen-Akku'],
        ['Motor eines Pkw anlassen', 'Blei-Akkumulator (Autobatterie)'],
        ['Stromnetz bei Überschuss und Bedarf ausgleichen', 'Pumpspeicherwerk'],
        ['Blitz einer Kamera', 'Kondensator'],
      ],
      'Im Smartphone braucht man einen leichten Akku mit viel Energie. Beim Anlassen des Motors muss die Batterie kurzzeitig einen hohen Strom liefern. Für das Stromnetz braucht man sehr große Speicher. Der Blitz braucht in kurzer Zeit viel Leistung.',
      'Die Anforderungen an einen Speicher hängen vom Einsatz ab: Gewicht, benötigte Energie, Geschwindigkeit der Abgabe und Kosten.',
    ),
  (rng) =>
    S.mc(
      rng,
      'mc-solar',
      'Warum braucht man bei Solar- und Windstrom Energiespeicher?',
      'Die Sonne scheint und der Wind weht nicht immer dann, wenn der Strom gebraucht wird.',
      [
        'Solaranlagen und Windräder erzeugen nur Wechselstrom, der nicht fließen kann.',
        'Strom aus Wind und Sonne ist zu gefährlich, um ihn direkt zu nutzen.',
        'Ohne Speicher würden Solarzellen schnell kaputtgehen.',
      ],
      'Wind und Sonne liefern ihre Energie unregelmäßig. Nachts gibt es keinen Solarstrom, bei Flaute keinen Windstrom. Ein Speicher nimmt Überschüsse auf und gibt sie bei Bedarf wieder ab.',
      'Erzeugung und Verbrauch von Strom fallen zeitlich oft auseinander. Speicher gleichen diesen Unterschied aus und machen erneuerbare Energien besser nutzbar.',
    ),
  () =>
    S.ms(
      'ms-pumpspeicher',
      'Wie arbeitet ein Pumpspeicherwerk? Welche Aussagen sind richtig?',
      ['Bei Stromüberschuss wird Wasser mit Pumpen in das obere Becken gefördert.', 'Bei Strombedarf fließt das Wasser durch Turbinen nach unten und treibt Generatoren an.'],
      ['Das Wasser wird beim Betrieb verbraucht und muss ersetzt werden.', 'Das Werk gibt insgesamt mehr Energie ab, als es aufgenommen hat.'],
      'Die Energie wird als Lageenergie des Wassers im oberen Becken gespeichert. Das Wasser wird nicht verbraucht, es wird nur hin und her gepumpt. Wegen der Verluste ist die abgegebene Energie kleiner als die aufgenommene.',
      'Das Pumpspeicherwerk wandelt elektrische Energie in Lageenergie des Wassers und später wieder zurück. Dabei gehen immer Teile der Energie durch Reibung und Wärme verloren.',
    ),
  () =>
    S.sort(
      'sort-pumpspeicher',
      'Ordne die Schritte beim Speichern und späteren Abgeben von Energie in einem Pumpspeicherwerk. Beginne mit dem ersten Schritt.',
      [
        'Im Stromnetz gibt es mehr Strom als gebraucht wird.',
        'Pumpen fördern Wasser in das obere Becken.',
        'Bei hohem Bedarf fließt das Wasser nach unten durch Turbinen.',
        'Generatoren speisen elektrische Energie ins Netz ein.',
      ],
      'Zuerst entsteht ein Überschuss, mit dem Wasser nach oben gepumpt wird. Später treibt das herabfließende Wasser Turbinen an. Die Generatoren liefern dann elektrische Energie ins Netz.',
      'Ein Speicherzyklus besteht aus Laden und Entladen. Beim Pumpspeicherwerk wird zuerst Lageenergie aufgebaut und später wieder in elektrische Energie umgewandelt.',
      'Überschuss → Hochpumpen → Turbinen → Einspeisen',
    ),
  () =>
    S.bars(
      'bar-energie',
      {
        q: 'In der Tabelle stehen Spannung und Kapazität von vier Akkus. Zeichne ein Säulendiagramm der in ihnen gespeicherten Energie in Wh.',
        categories: ['Handy', 'Kamera', 'Tablet', 'Laptop'],
        data: [10, 20, 30, 60],
        yMax: 60,
        step: 10,
        yLabel: 'Energie in Wh',
        table: 'Gerät | Spannung | Kapazität\nHandy | 4 V | 2,5 Ah\nKamera | 8 V | 2,5 Ah\nTablet | 6 V | 5 Ah\nLaptop | 12 V | 5 Ah',
        sol: 'Handy 10 Wh, Kamera 20 Wh, Tablet 30 Wh, Laptop 60 Wh',
        expl: 'Mit E = U · Q: Handy 4 V · 2,5 Ah = 10 Wh, Kamera 8 V · 2,5 Ah = 20 Wh, Tablet 6 V · 5 Ah = 30 Wh, Laptop 12 V · 5 Ah = 60 Wh.',
      },
      'Die gespeicherte Energie eines Akkus hängt von Spannung und Kapazität ab. Eine große Kapazität in Ah allein genügt nicht, um zwei Akkus zu vergleichen; man muss auch die Spannung beachten.',
    ),
  () =>
    S.draw(
      'draw-entladung',
      {
        q: 'Ein Akku speichert 100 Wh und gibt gleichmäßig die Leistung 20 W ab (Verluste werden nicht berücksichtigt). Zeichne, wie die gespeicherte Energie mit der Zeit abnimmt: waagerecht die Zeit in h, senkrecht die gespeicherte Energie in Einheiten von 10 Wh.',
        x1: 0,
        y1: 10,
        x2: 5,
        y2: 0,
        xMax: 6,
        yMax: 10,
        sol: 'Gerade durch (0|10) und (5|0)',
        expl: 'Zu Beginn sind 100 Wh gespeichert, das sind 10 Einheiten: Punkt (0|10). Die Entladezeit beträgt 100 Wh : 20 W = 5 h. Dann ist der Akku leer: Punkt (5|0). Die Gerade durch beide Punkte zeigt das gleichmäßige Entladen.',
      },
      'Gibt ein Akku eine konstante Leistung ab, nimmt die gespeicherte Energie gleichmäßig ab. Das Schaubild ist eine fallende Gerade, die bei der Entladezeit die Zeitachse trifft.',
    ),
  (rng) =>
    S.mc(
      rng,
      'mc-kondensator',
      'Was unterscheidet einen Kondensator von einem Akku?',
      'Der Kondensator kann sehr schnell geladen und entladen werden, speichert aber bei gleicher Größe viel weniger Energie.',
      [
        'Der Kondensator speichert bei gleicher Größe viel mehr Energie als ein Akku.',
        'Der Kondensator speichert die Energie in chemischen Stoffen.',
        'Der Kondensator kann nur einmal verwendet werden.',
      ],
      'Im Kondensator wird Ladung im elektrischen Feld gespeichert, es läuft keine chemische Reaktion ab. Deshalb sind Laden und Entladen sehr schnell möglich. Die gespeicherte Energie ist aber klein im Vergleich zu einem Akku gleicher Größe.',
      'Kondensator und Akku sind beide elektrische Speicher, arbeiten aber nach verschiedenen Prinzipien. Das erklärt, warum man sie für unterschiedliche Aufgaben einsetzt.',
    ),
  (rng) =>
    S.mc(
      rng,
      'mc-altern',
      'Ein Elektroauto hat nach vielen Jahren eine deutlich kürzere Reichweite als neu. Was ist die wahrscheinlichste Ursache?',
      'Die nutzbare Kapazität des Akkus ist durch viele Ladezyklen gesunken.',
      [
        'Die Elektronen im Akku haben sich im Laufe der Zeit verbraucht.',
        'Das Auto ist durch das Alter schwerer geworden und braucht deshalb mehr Energie je Kilometer.',
        'Die Spannung der Steckdose ist mit den Jahren kleiner geworden.',
      ],
      'Akkus altern durch Ladezyklen und Zeit. Ihre nutzbare Kapazität nimmt ab. Dann ist weniger Energie gespeichert, und die Reichweite sinkt.',
      'Die Kapazität eines Akkus ist keine feste Größe. Sie nimmt durch Alterung, tiefe Entladung und hohe Temperaturen ab.',
    ),
  (rng) =>
    S.pair(
      rng,
      'cause-folge',
      'Wie hängen die Größen zusammen? Ordne jeder Änderung die Folge zu.',
      [
        ['Die Kapazität eines Akkus wird bei gleicher Spannung verdoppelt.', 'Die gespeicherte Energie verdoppelt sich.'],
        ['Die Ladeleistung wird verdoppelt (gleiche Energie).', 'Die Ladezeit halbiert sich.'],
        ['Der Wirkungsgrad eines Speicherzyklus liegt unter 100 %.', 'Man bekommt weniger Energie zurück, als man hineingesteckt hat.'],
        ['Mehrere gleiche Akkus werden in Reihe geschaltet.', 'Die Gesamtspannung wird größer.'],
      ],
      'Nach E = U · Q ist die Energie bei gleicher Spannung proportional zur Kapazität. Nach t = E : P halbiert sich die Ladezeit bei doppelter Leistung. Verluste führen dazu, dass der Wirkungsgrad kleiner als 100 % ist. Bei Reihenschaltung addieren sich die Spannungen.',
      'Zwischen Energie, Leistung, Zeit, Spannung und Kapazität bestehen einfache Zusammenhänge. Mit ihnen lassen sich viele Fragen zu Speichern beantworten.',
      ['Änderung', 'Folge'],
    ),
  () =>
    S.cloze(
      'cloze-ah',
      'Ergänze den Satz zur Kapazität.',
      ['Die Kapazität eines Akkus wird meist in ', ' (Ah) angegeben.'],
      [['Amperestunden', 'Amperestunde']],
      'Amperestunden',
      'Ah steht für Amperestunden: Ein Akku mit 3 Ah kann theoretisch 3 Stunden lang den Strom 1 A liefern.',
      'Die Kapazität gibt an, welche elektrische Ladung ein Akku abgeben kann. Sie wird in Amperestunden angegeben, weil Strom mal Zeit die Ladung ergibt.',
    ),
)

const SPEICHER_GROUPS: Record<string, string[]> = {
  'u-mal-q': ['wh', 'bar-energie'],
  'e-auto': ['reichweite', 'ladezeit'],
  'pumpspeicher': ['ms-pumpspeicher', 'sort-pumpspeicher'],
}

// ═══ 7. Eigenleitung in Halbleitern ═══════════════════════════════════════════════════════
const H = makeKit('halbleiter')

const halbleiter = mixedVariants(
  (rng) =>
    H.classify(
      rng,
      'classify-leiter',
      'Ist der Stoff ein Leiter, ein Halbleiter oder ein Isolator? Ordne zu.',
      ['Leiter', 'Halbleiter', 'Isolator'],
      [
        ['Kupfer', 0],
        ['Silicium', 1],
        ['Glas', 2],
        ['Germanium', 1],
        ['Eisen', 0],
        ['Porzellan', 2],
      ],
      'Metalle wie Kupfer und Eisen haben sehr viele frei bewegliche Elektronen. Silicium und Germanium haben nur wenige freie Ladungsträger. Glas und Porzellan haben praktisch keine freien Ladungsträger.',
      'Wie gut ein Stoff den Strom leitet, hängt von der Zahl der frei beweglichen Ladungsträger ab. Danach unterscheidet man Leiter, Halbleiter und Isolatoren.',
    ),
  (rng) =>
    H.mc(
      rng,
      'mc-elektron-loch',
      'Durch Wärme oder Licht wird in einem Siliciumkristall ein Elektron aus seiner Bindung gelöst. Was entsteht dabei?',
      'Ein frei bewegliches Elektron und eine Lücke (Loch), die sich wie eine positive Ladung bewegen kann.',
      [
        'Zwei freie Elektronen, ohne dass etwas fehlt.',
        'Ein Ion, das fest im Kristall sitzt.',
        'Ein neues Siliciumatom.',
      ],
      'Das gelöste Elektron kann sich im Kristall bewegen. An seiner früheren Stelle fehlt ein Elektron, es bleibt ein Loch. Dorthin können Elektronen der Nachbarbindung springen, das Loch wandert und wirkt wie eine positive Ladung. Man nennt beides ein Elektron-Loch-Paar.',
      'In einem reinen Halbleiter sind bei tiefer Temperatur alle Elektronen in den Bindungen fest. Durch Energiezufuhr entstehen einzelne bewegliche Elektronen und Löcher.',
    ),
  (rng) =>
    H.pair(
      rng,
      'cause-temperatur',
      'Wie ändert sich der Widerstand? Ordne jeder Situation die Folge zu.',
      [
        ['Ein Heißleiter (NTC) wird erwärmt.', 'Es entstehen mehr Ladungsträger, der Widerstand sinkt.'],
        ['Ein Metalldraht wird erwärmt.', 'Die Atome schwingen stärker, der Widerstand steigt.'],
        ['Ein Fotowiderstand wird stärker beleuchtet.', 'Licht erzeugt zusätzliche Ladungsträger, der Widerstand sinkt.'],
        ['Ein Halbleiter wird stark abgekühlt.', 'Fast alle Ladungsträger sind gebunden, er leitet kaum noch.'],
      ],
      'Bei Halbleitern entstehen mit steigender Temperatur oder Beleuchtung mehr Elektron-Loch-Paare, der Widerstand sinkt. Bei Metallen ändert sich die Zahl der freien Elektronen kaum, aber die stärker schwingenden Atome behindern die Elektronen. Der Widerstand wächst.',
      'Metalle und Halbleiter verhalten sich bei Erwärmung entgegengesetzt. Bei Metallen steigt der Widerstand, bei Halbleitern fällt er, weil mehr Ladungsträger frei werden.',
      ['Situation', 'Folge'],
    ),
  cdVariant({
    key: 'ph:erg:elek:halbleiter:draw-ntc',
    question: 'Ein NTC-Widerstand hat bei 0 °C den Widerstand 8 kΩ. In dieser Aufgabe halbiert sich sein Widerstand bei jeder Erwärmung um 20 °C. Zeichne die Kennlinie, also den Widerstand in Abhängigkeit von der Temperatur, von 0 °C bis 60 °C.',
    xAxis: { min: 0, max: 60, step: 10, label: 'Temperatur in °C' },
    yAxis: { min: 0, max: 8, step: 1, label: 'Widerstand in kΩ' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 8 * 0.5 ** (t / 20), 0, 60, 61) },
    keyXs: [20, 40],
    tolerance: { abs: 0.7 },
    features: [
      { type: 'startsAt', y: 8, tol: 0.8 },
      { type: 'monotonic', dir: 'decreasing', from: 0, to: 60 },
    ],
    solution: 'Fallende, nach unten gekrümmte Kurve durch (0 | 8), (20 | 4), (40 | 2) und (60 | 1), keine Gerade.',
    explanation: 'Bei 0 °C sind es 8 kΩ, bei 20 °C die Hälfte, also 4 kΩ. Bei weiteren 20 °C halbiert sich der Widerstand wieder: 2 kΩ bei 40 °C und 1 kΩ bei 60 °C. Die Punkte liegen auf einer fallenden Kurve, die immer flacher wird.',
    fw: 'Bei einem Heißleiter fällt der Widerstand mit steigender Temperatur stark ab. Die Kennlinie ist keine Gerade, sondern eine fallende Kurve.',
  }),
  (rng) => {
    const s = pick(rng, [
      { q: 'Ein NTC hat bei 20 °C den Widerstand 4 kΩ. Bei jeder Erwärmung um 20 °C halbiert sich sein Widerstand (in dieser Aufgabe so gegeben). Wie groß ist der Widerstand bei 60 °C?', v: 1, e: '20 °C → 4 kΩ, 40 °C → 2 kΩ, 60 °C → 1 kΩ. Zweimal halbiert: 4 kΩ : 2 : 2 = 1 kΩ.' },
      { q: 'Ein NTC hat bei 0 °C den Widerstand 16 kΩ. Bei jeder Erwärmung um 20 °C halbiert sich sein Widerstand (in dieser Aufgabe so gegeben). Wie groß ist der Widerstand bei 40 °C?', v: 4, e: '0 °C → 16 kΩ, 20 °C → 8 kΩ, 40 °C → 4 kΩ. Zweimal halbiert: 16 kΩ : 2 : 2 = 4 kΩ.' },
    ])
    return H.num('ntc-modell', s.q, s.v, s.e, 'Bei einem Heißleiter nimmt der Widerstand mit steigender Temperatur ab. In dieser Aufgabe wird das durch eine einfache Regel beschrieben: Bei jeder gleichen Temperaturerhöhung halbiert sich der Widerstand.', { unit: 'kΩ' })
  },
  (rng) =>
    H.pair(
      rng,
      'pair-bauelement',
      'Welches Bauelement oder welcher Stoff passt zu welcher Anwendung? Ordne zu.',
      [
        ['Dämmerungsschalter einer Straßenlampe', 'Fotowiderstand (LDR)'],
        ['Digitales Fieberthermometer', 'NTC-Widerstand'],
        ['Taschenrechner ohne Batterie', 'Solarzelle'],
        ['Stromkabel in der Wand', 'Metall (Leiter)'],
      ],
      'Der Fotowiderstand ändert seinen Widerstand mit der Beleuchtung und meldet, ob es dunkel ist. Der NTC ändert ihn mit der Temperatur. Die Solarzelle wandelt Licht in elektrische Energie. Ein Stromkabel besteht aus einem Metall, weil dessen viele freie Elektronen den Strom gut leiten.',
      'Halbleiter reagieren empfindlich auf Temperatur und Licht. Diese Eigenschaft nutzt man in Fühlern und Solarzellen. Für die Stromleitung im Haus braucht man dagegen Leiter wie Kupfer.',
    ),
  () =>
    H.sort(
      'sort-leitfaehigkeit',
      'Ordne die Stoffe nach der Leitfähigkeit bei Zimmertemperatur, der schlechteste Leiter zuerst.',
      ['Glas', 'reines Silicium', 'Eisen', 'Kupfer'],
      'Glas ist ein Isolator und leitet praktisch nicht. Reines Silicium leitet als Halbleiter nur sehr wenig. Eisen ist ein Metall mit guter, Kupfer mit noch besserer Leitfähigkeit.',
      'Die Leitfähigkeit eines Stoffes hängt von der Zahl und Beweglichkeit der Ladungsträger ab. Metalle leiten am besten, Isolatoren am schlechtesten, Halbleiter liegen dazwischen.',
      'Glas < reines Silicium < Eisen < Kupfer',
    ),
  () =>
    H.ms(
      'ms-ladungstraeger',
      'Welche Aussagen zu freien Ladungsträgern sind richtig?',
      ['In Metallen sind sehr viele Elektronen frei beweglich.', 'In einem Isolator gibt es fast keine freien Ladungsträger.', 'Bei Halbleitern steigt die Zahl der freien Ladungsträger mit der Temperatur.'],
      ['In einem Halbleiter gibt es bei jeder Temperatur gleich viele freie Ladungsträger.', 'Ein Isolator leitet gut, weil er viele Ionen enthält.'],
      'Die Leitfähigkeit eines Stoffes hängt von den freien Ladungsträgern ab: viele in Metallen, kaum welche in Isolatoren. Bei Halbleitern lösen Wärme und Licht Elektronen aus ihren Bindungen, deshalb steigt ihre Zahl mit der Temperatur.',
      'Freie Ladungsträger sind Elektronen oder Löcher, die sich durch den Stoff bewegen können. Je mehr es von ihnen gibt, desto besser leitet der Stoff.',
    ),
  () =>
    H.cloze(
      'cloze-ntc',
      'Ergänze den Satz zum Heißleiter.',
      ['Bei einem Heißleiter (NTC) nimmt der Widerstand mit steigender Temperatur ', '.'],
      [['ab', 'sinkt', 'wird kleiner', 'verringert sich']],
      'ab',
      'Mit steigender Temperatur entstehen mehr bewegliche Ladungsträger. Der Stoff leitet besser, sein Widerstand wird kleiner. Der Name NTC steht für „negativer Temperaturkoeffizient“.',
      'Heißleiter leiten bei Wärme besser als bei Kälte. Das nutzt man in Temperaturfühlern, weil man aus dem Widerstand die Temperatur ableiten kann.',
    ),
  (rng) =>
    H.mc(
      rng,
      'mc-solarzelle',
      'Wie erzeugt Licht in einer Solarzelle eine elektrische Spannung?',
      'Das Licht löst Elektronen aus ihren Bindungen im Halbleiter. Es entstehen bewegliche Ladungsträger, die in der Zelle getrennt werden.',
      [
        'Das Licht erwärmt die Zelle so stark, dass sie wie ein Heizdraht Strom erzeugt.',
        'Das Licht wird in der Zelle wie in einem Spiegel reflektiert und in Strom umgewandelt.',
        'Das Licht lädt die Zelle chemisch auf wie einen Akku.',
      ],
      'In einer Solarzelle wird die Energie des Lichts genutzt, um Elektron-Loch-Paare zu erzeugen. Eine Schicht im Innern der Zelle trennt die Ladungen, so entsteht eine Spannung. Es ist keine Wärme- oder Spiegelwirkung.',
      'Eine Solarzelle besteht aus einem Halbleiter, meist Silicium. Das einfallende Licht setzt in ihm Ladungsträger frei, die eine elektrische Spannung aufbauen können.',
    ),
  () =>
    H.meter(
      'meter-thermo',
      'Ein NTC-Fühler misst die Temperatur eines Wasserbades. Zur Kontrolle hängt ein Thermometer im Bad. Lies die Temperatur ab.',
      { instrument: 'thermometer', min: 0, max: 100, major: 10, minor: 2, unit: '°C', value: 64 },
      'Der Flüssigkeitsspiegel steht zwei Teilstriche hinter der 60: 64 °C.',
      'Ein Thermometer zeigt die Temperatur an einer Skala. Bei dieser Skala liegen zwischen zwei Zahlen vier kleine Striche, jeder steht für 2 °C.',
    ),
  (rng) =>
    H.pair(
      rng,
      'pair-ladungstraeger',
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Kristallgitter', 'regelmäßige Anordnung der Atome in Silicium'],
        ['Freies Elektron', 'beweglicher, negativ geladener Ladungsträger'],
        ['Loch (Defektelektron)', 'Stelle, an der in einer Bindung ein Elektron fehlt; wirkt wie eine positive Ladung'],
        ['Elektron-Loch-Paar', 'entsteht, wenn Wärme oder Licht ein Elektron aus seiner Bindung löst'],
      ],
      'Die Atome im Siliciumkristall sind regelmäßig angeordnet. Löst sich ein Elektron aus seiner Bindung, ist es frei beweglich und lässt ein Loch zurück. Beides zusammen nennt man Elektron-Loch-Paar.',
      'Die Leitung in Halbleitern lässt sich mit freien Elektronen und Löchern beschreiben. Beide können sich im Kristall bewegen, in entgegengesetzte Richtungen.',
    ),
  () =>
    H.sort(
      'sort-ntc',
      'Ein NTC-Widerstand wird auf verschiedene Temperaturen gebracht. Ordne die Temperaturen nach dem Widerstand des NTC, der kleinste Widerstand zuerst.',
      ['80 °C', '60 °C', '20 °C', '0 °C'],
      'Je höher die Temperatur, desto kleiner ist der Widerstand eines NTC. Der kleinste Widerstand gehört deshalb zu 80 °C, der größte zu 0 °C.',
      'Bei einem Heißleiter fällt der Widerstand mit steigender Temperatur. Deshalb ist die Reihenfolge nach dem Widerstand genau umgekehrt wie die nach der Temperatur.',
      '80 °C → 60 °C → 20 °C → 0 °C',
    ),
  (rng) =>
    H.classify(
      rng,
      'classify-metall-hl',
      'Gilt die Aussage für Metalle oder für Halbleiter? Ordne zu.',
      ['Metalle', 'Halbleiter'],
      [
        ['Der Widerstand steigt bei Erwärmung.', 0],
        ['Der Widerstand sinkt bei Erwärmung.', 1],
        ['Die Zahl der freien Elektronen ist sehr groß und ändert sich kaum mit der Temperatur.', 0],
        ['Die Zahl der freien Ladungsträger wächst stark mit der Temperatur.', 1],
        ['Stärker schwingende Atomrümpfe behindern die Elektronen.', 0],
        ['Wärme löst Elektronen aus den Bindungen.', 1],
      ],
      'In Metallen sind die freien Elektronen immer da. Wird es wärmer, behindern die schwingenden Atomrümpfe sie stärker, der Widerstand wächst. In Halbleitern werden durch Wärme erst Ladungsträger frei, der Widerstand sinkt.',
      'Der unterschiedliche Temperaturverlauf des Widerstands ist ein wichtiges Merkmal, um Metalle von Halbleitern zu unterscheiden.',
    ),
  () =>
    H.num(
      'ldr',
      'Ein Fotowiderstand hat im Dunkeln den Widerstand 20 kΩ und bei Sonnenlicht 2 kΩ (Werte in dieser Aufgabe gegeben). Um welchen Faktor ist sein Widerstand im Dunkeln größer als bei Sonnenlicht?',
      10,
      'Faktor = 20 kΩ : 2 kΩ = 10. Im Dunkeln ist der Widerstand zehnmal so groß.',
      'Ein Fotowiderstand (LDR) ändert seinen Widerstand mit der Beleuchtung. Je mehr Licht auf ihn fällt, desto mehr Ladungsträger werden frei und desto kleiner wird der Widerstand.',
    ),
  () =>
    H.ms(
      'ms-silicium',
      'Welche Aussagen zum Siliciumkristall sind richtig?',
      ['Jedes Siliciumatom ist mit vier Nachbaratomen verbunden.', 'Bei sehr tiefer Temperatur sind fast alle Elektronen in den Bindungen gebunden.'],
      ['Im Kristall sind bei jeder Temperatur alle Elektronen frei beweglich.', 'Silicium ist ein Metall mit sehr guter Leitfähigkeit.'],
      'Im Kristallgitter bildet jedes Siliciumatom vier Bindungen zu seinen Nachbarn. Bei sehr tiefer Temperatur sind alle Elektronen gebunden, der Kristall verhält sich fast wie ein Isolator. Silicium ist ein Halbleiter und kein Metall.',
      'Silicium ist das wichtigste Halbleitermaterial. Seine Eigenschaften hängen vom Aufbau des Kristalls und vom Zustand der Elektronen in den Bindungen ab.',
    ),
)

const HALBLEITER_GROUPS: Record<string, string[]> = {
  'ntc-modell': ['draw-ntc', 'ntc-modell', 'sort-ntc'],
  'temperatur-vergleich': ['cause-temperatur', 'classify-metall-hl'],
}

// ═══ 8. Wirkungen des elektrischen Stromes, Oersted-Versuch ═══════════════════════════════
const O = makeKit('oersted')

const icon = (k: string, q: string, correctId: string, explain: string, fw: string) =>
  O.tag(
    iconBelongTask({
      question: q,
      options: [
        { id: 'waerme', label: 'Wärmewirkung', icon: '🔥' },
        { id: 'licht', label: 'Lichtwirkung', icon: '💡' },
        { id: 'magnet', label: 'magnetische Wirkung', icon: '🧲' },
        { id: 'chemie', label: 'chemische Wirkung', icon: '⚗️' },
      ],
      correctId,
      solution: { waerme: 'Wärmewirkung', licht: 'Lichtwirkung', magnet: 'magnetische Wirkung', chemie: 'chemische Wirkung' }[correctId]!,
      explanation: explain,
    }),
    k,
    fw,
  )

const oersted = mixedVariants(
  (rng) =>
    O.pair(
      rng,
      'pair-geraet-wirkung',
      'Welche Wirkung des elektrischen Stromes nutzt das Gerät? Ordne zu.',
      [
        ['Toaster', 'Wärmewirkung'],
        ['Leuchtdiode in einer Taschenlampe', 'Lichtwirkung'],
        ['Türklingel mit Elektromagnet', 'magnetische Wirkung'],
        ['Vernickeln einer Schraube im Bad', 'chemische Wirkung'],
      ],
      'Im Toaster erwärmt der Strom den Heizdraht. Die LED wandelt elektrische Energie in Licht um. In der Klingel zieht ein Elektromagnet den Klöppel an. Beim Vernickeln scheidet der Strom das Metall aus der Lösung ab.',
      'Der elektrische Strom hat vier Wirkungen: Er erwärmt Leiter, kann Licht erzeugen, ein Magnetfeld aufbauen und chemische Veränderungen bewirken. Viele Geräte nutzen eine dieser Wirkungen.',
    ),
  (rng) =>
    O.classify(
      rng,
      'classify-wirkung',
      'Welche Wirkung des elektrischen Stromes zeigt sich? Ordne zu.',
      ['Wärmewirkung', 'Lichtwirkung', 'magnetische Wirkung', 'chemische Wirkung'],
      [
        ['Eine Schmelzsicherung brennt durch.', 0],
        ['Ein Kompass neben einem Kabel schlägt aus.', 2],
        ['Eine Leuchtstoffröhre leuchtet.', 1],
        ['Wasser wird mit Strom in Wasserstoff und Sauerstoff zerlegt.', 3],
        ['Ein Bügeleisen wird heiß.', 0],
        ['Ein Relais zieht einen Schalter an.', 2],
      ],
      'Die Sicherung und das Bügeleisen zeigen die Wärmewirkung. Die Leuchtstoffröhre leuchtet. Die Kompassnadel und das Relais zeigen die magnetische Wirkung, die Zerlegung des Wassers die chemische Wirkung (Elektrolyse).',
      'Oft treten mehrere Wirkungen gleichzeitig auf, zum Beispiel Wärme und Licht bei einer Glühlampe. Man ordnet ein Gerät der Wirkung zu, die für seinen Zweck wichtig ist.',
    ),
  (rng) =>
    O.mc(
      rng,
      'mc-oersted',
      'Ein Kompass liegt unter einem Draht, der in Nord-Süd-Richtung verläuft. Der Draht wird an eine Batterie angeschlossen. Was beobachtet man?',
      'Die Magnetnadel wird aus der Nord-Süd-Richtung abgelenkt.',
      [
        'Die Magnetnadel bleibt in Ruhe, weil Draht und Nadel aus Metall sind.',
        'Die Magnetnadel dreht sich ständig im Kreis.',
        'Die Magnetnadel wird vom Draht angezogen und bleibt daran haften.',
      ],
      'Fließt Strom durch den Draht, entsteht um ihn ein Magnetfeld. Es wirkt auf die Magnetnadel und lenkt sie ab. Schaltet man den Strom aus, kehrt die Nadel in die Nord-Süd-Richtung zurück.',
      'Hans Christian Oersted entdeckte 1820, dass ein elektrischer Strom eine Magnetnadel ablenkt. Damit war gezeigt, dass Elektrizität und Magnetismus zusammenhängen.',
    ),
  (rng) =>
    O.mc(
      rng,
      'mc-umkehr',
      'Beim Oersted-Versuch wird die Magnetnadel abgelenkt. Nun vertauscht man die Anschlüsse der Batterie. Was geschieht?',
      'Die Magnetnadel wird in die entgegengesetzte Richtung abgelenkt.',
      [
        'Die Magnetnadel wird gar nicht mehr abgelenkt.',
        'Die Magnetnadel wird noch einmal in dieselbe Richtung abgelenkt.',
        'Die Magnetnadel wird stärker abgelenkt, weil die Spannung größer wird.',
      ],
      'Die Richtung des Magnetfeldes um den Draht hängt von der Stromrichtung ab. Kehrt man den Strom um, kehrt sich das Magnetfeld um, und die Nadel schlägt in die Gegenrichtung aus.',
      'Die magnetische Wirkung des Stromes ist richtungsabhängig. Das unterscheidet sie von der Wärmewirkung, die bei beiden Stromrichtungen gleich ist.',
    ),
  (rng) =>
    O.pair(
      rng,
      'cause-je-desto',
      'Je größer der Strom, desto stärker die Wirkung. Ordne jeder Änderung die Folge zu.',
      [
        ['Die Stromstärke im Heizdraht wird größer.', 'Der Draht wird heißer.'],
        ['Die Stromstärke im Draht über der Magnetnadel wird größer.', 'Die Nadel wird stärker abgelenkt.'],
        ['Die Stromstärke durch die Glühlampe wird größer.', 'Die Lampe leuchtet heller.'],
        ['Der Strom wird abgeschaltet.', 'Alle Wirkungen verschwinden.'],
      ],
      'In allen drei Fällen wächst die Wirkung mit der Stromstärke: Wärme, Magnetfeld und Helligkeit. Ohne Strom gibt es keine der Wirkungen.',
      'Die Stärke jeder Wirkung des Stromes hängt von der Stromstärke ab. Ist kein Strom vorhanden, wirkt auch nichts.',
      ['Änderung', 'Folge'],
    ),
  () =>
    O.circuit(
      'circuit-klingel',
      {
        question: 'Baue einen Stromkreis, in dem die Klingel K1 ertönt, solange der Taster T1 gedrückt (geschlossen) ist.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'button', id: 'T1', label: 'T1' },
          { kind: 'buzzer', id: 'K1', label: 'K1' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [{ type: 'closedLoop', through: ['K1', 'T1'] }, { type: 'switchControls', switch: 'T1', target: 'K1' }],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 1, row: 0 },
          { id: 'T1', col: 2, row: 0, on: true },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'c3', col: 3, row: 1, rot: 3 },
          { id: 'K1', col: 2, row: 1 },
          { id: 'w1', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'Batterie, Taster T1 und Klingel K1 liegen in einem Kreis hintereinander.',
        explanation: 'Die Klingel arbeitet mit einem Elektromagneten und braucht einen geschlossenen Stromkreis. Der Taster in Reihe schließt den Kreis nur, solange er gedrückt wird, dann fließt Strom und die Klingel ertönt.',
      },
      'In einer elektrischen Klingel nutzt man die magnetische Wirkung des Stromes. Ein Taster schließt den Stromkreis nur so lange, wie man ihn drückt.',
    ),
  () =>
    O.ms(
      'ms-oersted-versuch',
      'Welche Aussagen zum Oersted-Versuch sind richtig?',
      ['Die Magnetnadel wird nur abgelenkt, solange Strom fließt.', 'Die Ablenkung zeigt, dass um den stromdurchflossenen Draht ein Magnetfeld besteht.'],
      ['Der Draht ist selbst ein Dauermagnet, der auch ohne Strom auf die Nadel wirkt.', 'Die Nadel wird abgelenkt, weil der Draht warm wird.'],
      'Ohne Strom ist der Draht unmagnetisch, die Nadel zeigt nach Norden. Mit Strom entsteht ein Magnetfeld, das die Nadel ablenkt. Die Erwärmung des Drahtes spielt dabei keine Rolle.',
      'Das Magnetfeld um einen Draht ist eine Folge des Stromes, nicht des Materials. Es besteht nur, solange Strom fließt.',
    ),
  () =>
    O.sort(
      'sort-versuch',
      'Ordne die Schritte des Oersted-Versuchs in sinnvoller Reihenfolge. Beginne mit dem ersten Schritt.',
      [
        'Eine Magnetnadel liegt frei drehbar in Nord-Süd-Richtung.',
        'Ein Draht wird parallel über der Nadel gespannt.',
        'Der Stromkreis wird geschlossen.',
        'Die Ablenkung der Nadel wird beobachtet.',
        'Die Batterie wird umgepolt und die Ablenkung erneut beobachtet.',
      ],
      'Zuerst baut man den Versuch so auf, dass die Nadel in Ruhe nach Norden zeigt und der Draht parallel dazu liegt. Dann schließt man den Stromkreis, beobachtet die Ablenkung und kehrt anschließend die Stromrichtung um.',
      'Ein Versuch wird immer erst aufgebaut, dann durchgeführt und beobachtet. Die Umkehr der Stromrichtung ist ein zweiter Durchlauf, der die Richtungsabhängigkeit zeigt.',
      'Nadel → Draht → Stromkreis → Beobachten → Umpolen',
    ),
  (rng) =>
    O.mc(
      rng,
      'mc-staerker',
      'Wie kann man erreichen, dass die Magnetnadel beim Oersted-Versuch stärker abgelenkt wird?',
      'Die Stromstärke im Draht erhöhen.',
      [
        'Den Draht dünner machen, ohne die Stromstärke zu ändern.',
        'Die Magnetnadel gegen eine Nadel aus Eisen tauschen.',
        'Den Stromkreis offen lassen.',
      ],
      'Das Magnetfeld des Drahtes wird mit größerer Stromstärke stärker, deshalb wirkt eine größere Kraft auf die Nadel. Ein offener Stromkreis liefert gar kein Magnetfeld.',
      'Je größer die Stromstärke im Leiter, desto stärker sein Magnetfeld. Das erkennt man an der Ablenkung der Magnetnadel.',
    ),
  () =>
    O.cloze(
      'cloze-nadel',
      'Ergänze den Satz zum Oersted-Versuch.',
      ['Fließt Strom durch einen Draht, wird eine in der Nähe liegende ', ' abgelenkt.'],
      [['Magnetnadel', 'Kompassnadel', 'Kompass']],
      'Magnetnadel',
      'Die Ablenkung der Magnetnadel zeigt, dass der stromdurchflossene Draht ein Magnetfeld erzeugt.',
      'Die Entdeckung von Oersted war der Anfang der Elektrodynamik. Sie zeigte erstmals, dass elektrischer Strom und Magnetismus miteinander verknüpft sind.',
    ),
  (rng) =>
    O.pair(
      rng,
      'pair-alltag',
      'Welche Wirkung des Stromes steckt hinter dem Vorgang? Ordne zu.',
      [
        ['Eine überlastete Leitung wird heiß.', 'Wärmewirkung'],
        ['Eine Autohupe ertönt, weil ein Elektromagnet die Membran bewegt.', 'magnetische Wirkung'],
        ['Eine Neonröhre am Eingang leuchtet.', 'Lichtwirkung'],
        ['Eine Silberschale wird in einem Bad mit Strom versilbert.', 'chemische Wirkung'],
      ],
      'Eine überlastete Leitung erwärmt sich durch den Strom. Die Hupe nutzt einen Elektromagneten, die Neonröhre leuchtet durch Gasentladung. Beim Versilbern scheiden sich Silberteilchen durch den Strom ab.',
      'Alltagsvorgänge lassen sich oft einer der vier Wirkungen des Stromes zuordnen. Wichtig ist, was geschieht und nicht, um welches Gerät es sich handelt.',
    ),
  () =>
    icon(
      'icon-toaster',
      'Ein Toaster wird eingeschaltet und sein Draht glüht rötlich. Welche Wirkung des Stromes wird hauptsächlich genutzt?',
      'waerme',
      'Im Toaster erwärmt der Strom einen Draht mit hohem Widerstand, der die Brotscheibe röstet. Das ist die Wärmewirkung.',
      'Fließt ein Strom durch einen Draht, erwärmt er sich. Bei Heizgeräten ist das erwünscht, bei Kabeln und Sicherungen kann es gefährlich werden.',
    ),
  () =>
    icon(
      'icon-sicherung',
      'In einer Schmelzsicherung schmilzt bei zu großer Stromstärke ein dünner Draht und unterbricht den Stromkreis. Welche Wirkung des Stromes nutzt die Sicherung?',
      'waerme',
      'Der große Strom erwärmt den dünnen Draht so stark, dass er schmilzt. Die Wärmewirkung des Stromes wird hier zum Schutz genutzt.',
      'Weil sich ein Draht bei stärkerem Strom stärker erwärmt, kann man ihn als Sicherung einsetzen. Er schmilzt, bevor die Leitungen im Haus zu heiß werden.',
    ),
  () =>
    icon(
      'icon-klingel',
      'In einer elektrischen Klingel zieht ein Elektromagnet einen kleinen Hammer an, der auf die Glocke schlägt. Welche Wirkung des Stromes wird genutzt?',
      'magnet',
      'Der Strom in der Spule erzeugt ein Magnetfeld, das den eisernen Hammer anzieht. Das ist die magnetische Wirkung.',
      'Elektromagneten lassen sich mit dem Strom ein- und ausschalten. Deshalb werden sie in Klingeln, Relais und Kränen genutzt.',
    ),
  () =>
    icon(
      'icon-lampe',
      'Eine LED-Lampe leuchtet, ohne dass ihr Gehäuse nennenswert warm wird. Welche Wirkung des Stromes wird hier hauptsächlich genutzt?',
      'licht',
      'Die LED wandelt elektrische Energie überwiegend direkt in Licht um und nur zu einem kleinen Teil in Wärme. Das ist die Lichtwirkung.',
      'Beim Leuchten von Lampen unterscheidet man Lichtwirkung und Wärmewirkung. Glühlampen erzeugen viel Wärme, LEDs wenig.',
    ),
  () =>
    icon(
      'icon-galvanik',
      'Beim Verchromen wird ein Metallteil in ein Bad getaucht, und mit Hilfe von Strom scheidet sich Chrom auf dem Teil ab. Welche Wirkung des Stromes wird genutzt?',
      'chemie',
      'Der Strom bewirkt in der Lösung eine chemische Veränderung: Metallteilchen aus der Lösung scheiden sich auf dem Werkstück ab. Das ist die chemische Wirkung.',
      'Leitende Flüssigkeiten wie Salzlösungen werden durch den Strom chemisch verändert. Dieses Verfahren nennt man Elektrolyse und nutzt es zum Beschichten und zur Gewinnung von Metallen.',
    ),
)

const OERSTED_GROUPS: Record<string, string[]> = {
  'icon-waerme': ['icon-toaster', 'icon-sicherung'],
  'icon-andere': ['icon-klingel', 'icon-lampe'],
}

export const PHYSIK_ERG_ELEK_PART3: PhysikErgTopic[] = [
  ergTopic('ph-erg-elek-energiespeicher', 'Energiespeicher: Akku, Batterie, Kondensator, Pumpspeicher', 'rs', withScenarioGroups('speicher', SPEICHER_GROUPS, speicher)),
  ergTopic('ph-erg-elek-eigenleitung-halbleiter', 'Eigenleitung in Halbleitern: Aufbau und Ladungsträger', 'rs', withScenarioGroups('halbleiter', HALBLEITER_GROUPS, halbleiter)),
  ergTopic('ph-erg-elek-stromwirkungen-oersted', 'Wirkungen des elektrischen Stromes: Wärme, Licht, Magnetismus (Oersted-Versuch)', 'gym', withScenarioGroups('oersted', OERSTED_GROUPS, oersted)),
]
