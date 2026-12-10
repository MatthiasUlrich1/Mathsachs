/**
 * Physik-Ergaenzungspool, Gruppe OstMw, Teil 6 (Gym ST Qualifikationsphase, Wellenoptik eA):
 *   - ph-erg-ostmw-interferometer (eA)
 *   - ph-erg-ostmw-roentgenstrahlung-bragg (eA)
 *
 * Alle Aufgaben handgeschrieben (eigene Formulierungen). dedupeKey: `ph:erg:ostmw:<slug>:<fakt>`.
 * Konstanten (hc = 1,24 keV·nm, Netzebenenabstaende) sind in den Aufgaben als gegeben angegeben.
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { K, ce, cloze, draw, eqs, mc, ms, pm, seg, slider, slots, srt, val, withScenarioGroups } from './physikErgOstMwKit'
import { cdSamplesFromFunction, cdVariant } from './physikErgWidgetKit'

// ─── ph-erg-ostmw-interferometer ───────────────────────────────────────────────

const m = K('interf')

const interf: Topic['generate'] = mixedVariants(
  mc({
    key: m('streifen-halbe'),
    q: 'Im Michelson-Interferometer wird ein Spiegel um λ/2 verschoben. Was beobachtet man am Interferenzmuster?',
    right: 'Das Muster wandert um genau einen Streifen weiter, denn der Gangunterschied ändert sich um λ (Hin- und Rückweg).',
    wrong: [
      'Das Muster wandert um zwei Streifen weiter.',
      'Das Muster bleibt unverändert, weil sich nur die Weglänge im Gerät ändert.',
      'Das Muster verschwindet vollständig.',
    ],
    why: 'Das Licht läuft zum Spiegel und zurück. Bei einer Verschiebung um λ/2 wird der Weg um 2 · λ/2 = λ länger. Der Gangunterschied ändert sich um eine ganze Wellenlänge, ein Streifen ist durchgelaufen.',
    fw: 'Zählt man die durchlaufenden Streifen N, so ist die Spiegelverschiebung Δs = N · λ/2.',
  }),
  ms({
    key: m('aussagen'),
    q: 'Welche Aussagen zum Michelson-Interferometer sind richtig?',
    right: [
      'Der Strahlteiler zerlegt das Licht in zwei Teilstrahlen, die an zwei Spiegeln reflektiert und wieder überlagert werden.',
      'Das Interferenzmuster entsteht aus dem Gangunterschied der beiden Teilstrahlen.',
      'Die Kohärenzlänge des Lichts begrenzt den nutzbaren Gangunterschied.',
    ],
    wrong: [
      'Beide Teilstrahlen laufen immer über genau dieselbe Strecke.',
      'Für ein Interferenzmuster braucht man zwei verschiedene Lichtquellen.',
      'Das Gerät misst nur Winkel, keine Längen.',
    ],
    why: 'Der Strahlteiler erzeugt aus einer Quelle zwei kohärente Teilstrahlen. Nach der Reflexion treffen sie zusammen und interferieren. Ist der Gangunterschied größer als die Kohärenzlänge, verschwindet das Muster.',
    fw: 'Zwei verschiedene Lichtquellen sind nicht kohärent, deshalb teilt man das Licht einer Quelle auf.',
  }),
  mc({
    key: m('mach-zehnder'),
    q: 'Worin unterscheidet sich das Mach-Zehnder-Interferometer vom Michelson-Interferometer?',
    right: 'Die Teilstrahlen laufen auf getrennten Wegen von einem ersten zu einem zweiten Strahlteiler, sie werden nicht zurückgespiegelt.',
    wrong: [
      'Es verwendet keinen Strahlteiler.',
      'Es funktioniert nur mit Schall statt mit Licht.',
      'Die Teilstrahlen laufen beim Mach-Zehnder-Aufbau immer auf demselben Weg.',
    ],
    why: 'Beim Mach-Zehnder-Aufbau teilt der erste Strahlteiler das Licht, zwei Spiegel lenken die Teilstrahlen um, und ein zweiter Strahlteiler vereinigt sie. Der Messweg wird nur einmal durchlaufen, deshalb ist der Aufbau für Proben in einem Arm gut geeignet.',
    fw: 'Mach-Zehnder-Anordnungen sind auch in der Quantenoptik und in optischen Modulatoren verbreitet.',
  }),
  mc({
    key: m('gravitationswellen'),
    q: 'Warum können Michelson-Interferometer mit mehreren Kilometern langen Armen Gravitationswellen nachweisen?',
    right: 'Eine Gravitationswelle ändert die Armlängen minimal und gegenläufig, und das Interferometer kann solche winzigen Längenänderungen über die Phasenverschiebung messen.',
    wrong: [
      'Gravitationswellen erzeugen Licht, das im Interferometer sichtbar wird.',
      'Gravitationswellen verändern die Lichtfrequenz im Interferometer so stark, dass das Muster verschwindet.',
      'Weil lange Arme die Gravitation abschirmen.',
    ],
    why: 'Eine Gravitationswelle dehnt einen Arm und staucht den anderen. Die Phasendifferenz der Teilstrahlen ändert sich, und das Interferenzmuster am Detektor verschiebt sich. Lange Arme und viele Reflexionen erhöhen die Empfindlichkeit.',
    fw: 'Der Nachweis gelang erstmals 2015 mit den LIGO-Detektoren. Die gemessenen Längenänderungen sind kleiner als ein Tausendstel des Protonendurchmessers.',
  }),
  val({
    key: m('streifenzahl'),
    q: 'Ein Spiegel des Michelson-Interferometers wird um 0,1 mm verschoben. Das Licht hat die Wellenlänge 500 nm. Wie viele Interferenzstreifen laufen durch das Gesichtsfeld? (N = 2·Δs : λ, 1 mm = 1 000 000 nm)',
    value: 400,
    unit: '',
    kind: 'integer',
    why: 'Δs = 0,1 mm = 100 000 nm. N = 2 · 100 000 nm : 500 nm = 400. Es laufen 400 Streifen durch.',
    fw: 'Jeder Streifen entspricht einer Spiegelverschiebung von λ/2 = 250 nm. Streifenzählung erlaubt so Längenmessungen mit Nanometer-Genauigkeit.',
  }),
  val({
    key: m('verschiebung'),
    q: 'Bei der Wellenlänge 600 nm werden während der Verschiebung eines Spiegels 1 000 Streifen gezählt. Um wie viele Millimeter wurde der Spiegel verschoben?',
    value: 0.3,
    unit: 'mm',
    kind: 'decimal',
    why: 'Δs = N · λ/2 = 1 000 · 300 nm = 300 000 nm = 0,3 mm.',
    fw: 'Mit Interferometern kalibriert man Messschlitten, Linearführungen und Längennormale.',
  }),
  val({
    key: m('brechzahl-gas'),
    q: 'Eine 5 cm lange Gaszelle steht im Arm eines Michelson-Interferometers (Licht läuft zweimal hindurch). Beim Füllen mit Gas laufen 50 Streifen durch (λ = 600 nm). Aus 2·L·(n − 1) = N·λ folgt die Brechzahl-Differenz n − 1. Wie groß ist n − 1? (1 cm = 10 000 000 nm)',
    value: 0.0003,
    unit: '',
    kind: 'decimal',
    why: 'L = 5 cm = 50 000 000 nm. N·λ = 50 · 600 nm = 30 000 nm. n − 1 = 30 000 nm : (2 · 50 000 000 nm) = 0,0003. Die Brechzahl ist also n = 1,0003.',
    fw: 'Die Brechzahl von Luft ist etwa 1,0003. Sie lässt sich mit Interferometern sehr genau bestimmen.',
  }),
  val({
    key: m('ligo'),
    q: 'Eine Gravitationswelle ändert die relative Länge eines Detektorarms um h = 10⁻²¹. Der Arm ist 4 000 m lang. Um wie viele Einheiten von 10⁻¹⁸ m ändert sich seine Länge?',
    value: 4,
    unit: '· 10⁻¹⁸ m',
    kind: 'integer',
    why: 'ΔL = h · L = 10⁻²¹ · 4 000 m = 4 · 10⁻¹⁸ m. Das ist sehr viel kleiner als ein Atomkern.',
    fw: 'Deshalb braucht man Spiegel mit extrem geringer Rauigkeit und Aufhängungen, die Erschütterungen unterdrücken.',
  }),
  eqs({
    key: m('gleichung-verschiebung'),
    q: 'Bei λ = 0,5 µm werden 400 Streifen gezählt. Aus N = 2·Δs : λ folgt 400 = 2·Δs : 0,5. Wegen 2 : 0,5 = 4 lautet sie 4·Δs = 400 (Δs in µm). Löse nach Δs.',
    start: { ax: 4, b: 0, cx: 0, d: 400 },
    buttons: [
      { kind: 'div', n: 4 },
      { kind: 'mul', n: 4 },
      { kind: 'sub', n: 4 },
      { kind: 'add', n: 400 },
    ],
    ops: [{ kind: 'div', n: 4 }],
    x: 100,
    why: 'Teile durch 4: Δs = 100 µm = 0,1 mm. Das stimmt mit der direkten Rechnung N·λ/2 = 400 · 0,25 µm = 100 µm überein.',
    fw: 'Aus der Zahl der durchlaufenden Streifen erhält man die Verschiebung des Spiegels.',
    instruction: 'Tippe die Umformung, bis Δs (als x) allein steht:',
  }),
  slider({
    key: m('regler-verschiebung'),
    q: 'Bei der Wellenlänge 600 nm sollen genau 3 Streifen durch das Gesichtsfeld laufen. Um wie viele Nanometer muss der bewegliche Spiegel verschoben werden?',
    label: 'Spiegelverschiebung in nm',
    min: 0,
    max: 1500,
    step: 100,
    start: 300,
    correct: 900,
    instruction: 'Stelle die Verschiebung ein:',
    solution: 'Δs = 900 nm',
    why: 'Je Streifen verschiebt man um λ/2 = 300 nm. Für 3 Streifen: 3 · 300 nm = 900 nm.',
    fw: 'Die Messgenauigkeit ist besser als ein Streifen, weil man Bruchteile des Streifenabstands erkennen kann.',
  }),
  cdVariant({
    key: m('intensitaet-zeichnen'),
    question: 'Der bewegliche Spiegel eines Michelson-Interferometers wird in Schritten von λ/4 verschoben (x = Anzahl der Schritte, 0 bis 4). Bei x = 0 ist der Detektor hell (Intensität 4 Einheiten). Eine Verschiebung um λ/4 ändert den Gangunterschied um λ/2. Zeichne den Verlauf der Intensität am Detektor.',
    xAxis: { min: 0, max: 4, step: 1, label: 'Schritte der Länge λ/4' },
    yAxis: { min: 0, max: 4, step: 1, label: 'Intensität in Einheiten' },
    target: { type: 'samples', points: cdSamplesFromFunction((x) => 4 * Math.cos((Math.PI * x) / 2) ** 2, 0, 4, 65) },
    keyXs: [1, 2, 3],
    tolerance: { abs: 0.5 },
    features: [
      { type: 'startsAt', y: 4, tol: 0.5 },
      { type: 'passesThrough', x: 1, y: 0, tolX: 0.25, tolY: 0.7 },
      { type: 'passesThrough', x: 2, y: 4, tolX: 0.25, tolY: 0.7 },
      { type: 'passesThrough', x: 3, y: 0, tolX: 0.25, tolY: 0.7 },
    ],
    solution: 'Wellenlinie zwischen 4 und 0 Einheiten: hell bei 0, 2 und 4 Schritten, dunkel bei 1 und 3 Schritten.',
    explanation: 'Bei einer Verschiebung um λ/4 ändert sich der Gangunterschied um λ/2: hell wird dunkel. Bei zwei Schritten ist der Gangunterschied λ, es ist wieder hell. Die Intensität folgt I = 4 · cos²(π · x : 2), eine Wellenlinie mit Maxima bei x = 0, 2 und 4.',
    fw: 'Beim Verschieben des Spiegels wandern helle und dunkle Interferenzstreifen am Detektor vorbei. Die Intensität wechselt dabei stetig, nicht sprunghaft.',
  }),
  slots({
    key: m('bauteile'),
    q: 'Ordne den Bauteilen des Michelson-Interferometers ihre Aufgabe zu.',
    items: ['Strahlteiler', 'fester Spiegel', 'verschiebbarer Spiegel', 'Schirm oder Detektor', 'Zerstreuungslinse'],
    correctSlots: [0, 1, 2, 3],
    slotLabels: [
      'teilt das Licht in zwei Teilstrahlen',
      'reflektiert einen Teilstrahl mit fester Weglänge',
      'reflektiert den anderen Teilstrahl, sein Weg wird verändert',
      'zeigt das Interferenzmuster',
    ],
    solution: 'Strahlteiler; fester Spiegel; verschiebbarer Spiegel; Schirm oder Detektor',
    why: 'Der Strahlteiler teilt, zwei Spiegel reflektieren, der Schirm zeigt das Muster. Die Zerstreuungslinse gehört nicht zum Grundaufbau.',
    fw: 'Häufig wird zusätzlich eine Aufweitungslinse benutzt, damit die Streifen größer erscheinen.',
  }),
  srt({
    key: m('sort-weg'),
    q: 'Ordne den Weg des Lichts im Michelson-Interferometer.',
    inOrder: [
      'Lichtquelle sendet einen Strahl aus',
      'Strahlteiler teilt den Strahl in zwei Teilstrahlen',
      'Beide Teilstrahlen werden an Spiegeln reflektiert',
      'Der Strahlteiler überlagert die zurückkehrenden Teilstrahlen',
      'Am Schirm entsteht das Interferenzmuster',
    ],
    why: 'Das Licht wird zuerst geteilt, geht auf getrennten Wegen zu den Spiegeln und zurück, wird am Strahlteiler wieder vereinigt und interferiert am Schirm.',
    fw: 'Der Gangunterschied entsteht durch unterschiedlich lange Wege der Teilstrahlen.',
  }),
  cloze({
    key: m('luecke-streifen'),
    q: 'Ergänze die Messprinzipien des Interferometers.',
    segments: [
      'Verschiebt man einen Spiegel um λ/2, so wandert das Muster um ',
      ' Streifen. Die Verschiebung ist deshalb Δs = N · ',
      '.',
    ],
    accepted: [['einen', '1', 'genau einen', 'einen Streifen'], ['λ/2', 'λ : 2', 'lambda/2', 'λ/ 2', 'λ/2 (halbe Wellenlänge)']],
    solution: 'einen; λ/2',
    why: 'Jede Verschiebung um λ/2 ändert den Weg um λ und führt zum Durchlaufen eines Streifens. Zählt man N Streifen, ist Δs = N·λ/2.',
    fw: 'Das Prinzip erlaubt Längenmessungen im Nanometerbereich mit sichtbarem Licht.',
  }),
  cloze({
    key: m('luecke-kohaerenz'),
    q: 'Ergänze die Aussagen zur Kohärenz.',
    segments: [
      'Man teilt das Licht einer Quelle, weil zwei getrennte Lichtquellen nicht ',
      ' sind. Ist der Gangunterschied größer als die ',
      ', verschwindet das Interferenzmuster.',
    ],
    accepted: [['kohärent', 'kohaerent'], ['Kohärenzlänge', 'Kohaerenzlaenge', 'Kohärenzlänge des Lichts']],
    solution: 'kohärent; Kohärenzlänge',
    why: 'Nur Licht mit fester Phasenbeziehung interferiert dauerhaft. Eine einzelne Quelle liefert über einen begrenzten Gangunterschied (Kohärenzlänge) kohärente Teilstrahlen. Laser haben Kohärenzlängen von Metern bis Kilometern, weißes Licht nur wenige Mikrometer.',
    fw: 'Weißlichtinterferometrie nutzt die kurze Kohärenzlänge, um Oberflächen sehr genau zu vermessen.',
  }),
  pm({
    key: m('anwendung-prinzip'),
    q: 'Ordne jeder Anwendung das Prinzip zu.',
    pairs: [
      ['Längenmessung im Nanometerbereich', 'Streifenzahl N entspricht Δs = N·λ/2'],
      ['Brechzahlbestimmung eines Gases', 'Streifenverschiebung beim Füllen der Gaszelle'],
      ['Gravitationswellendetektor', 'Armlängenänderung ändert den Gangunterschied'],
      ['Weißlichtinterferometrie', 'Streifen nur bei sehr kleinem Gangunterschied (kurze Kohärenzlänge)'],
    ],
    why: 'Alle Anwendungen nutzen, dass kleine Weglängenänderungen als Verschiebung des Interferenzmusters sichtbar werden.',
    fw: 'Das Michelson-Morley-Experiment (1887) war das erste berühmte Interferometerexperiment und widerlegte die Äthertheorie.',
  }),
  ce({
    key: m('ursache-wirkung'),
    q: 'Ordne jeder Veränderung die Wirkung zu.',
    leftTitle: 'Veränderung',
    rightTitle: 'Wirkung',
    pairs: [
      ['Ein Spiegel wird um λ/4 verschoben.', 'Hell wird zu dunkel.'],
      ['Ein Spiegel wird um λ/2 verschoben.', 'Das Muster ist wieder gleich (ein Streifen weiter).'],
      ['Der Gangunterschied ist größer als die Kohärenzlänge.', 'Das Interferenzmuster verschwindet.'],
      ['Gas wird in einen Arm eingelassen.', 'Das Muster verschiebt sich, weil sich die optische Weglänge ändert.'],
    ],
    why: 'Ein Gangunterschied von λ/2 bedeutet Auslöschung, von λ Verstärkung. Verschiebung des Spiegels um λ/4 führt zum Gangunterschied λ/2. Im Gas ändert sich die Lichtgeschwindigkeit und damit die optische Weglänge.',
    fw: 'Die optische Weglänge ist n·s und nicht nur s.',
  }),
)

const interfGroups: Record<string, string> = {
  [m('streifenzahl')]: m('szenario-streifen'),
  [m('gleichung-verschiebung')]: m('szenario-streifen'),
  [m('verschiebung')]: m('szenario-verschiebung'),
  [m('regler-verschiebung')]: m('szenario-verschiebung'),
  [m('bauteile')]: m('szenario-aufbau'),
  [m('sort-weg')]: m('szenario-aufbau'),
  [m('ligo')]: m('szenario-ligo'),
  [m('gravitationswellen')]: m('szenario-ligo'),
  [m('luecke-kohaerenz')]: m('szenario-kohaerenz'),
  [m('aussagen')]: m('szenario-kohaerenz'),
}

export const OSTMW_INTERF: Topic['generate'] = withScenarioGroups(interfGroups, interf)

// ─── ph-erg-ostmw-roentgenstrahlung-bragg ──────────────────────────────────────

const x = K('bragg')

const bragg: Topic['generate'] = mixedVariants(
  mc({
    key: x('welle'),
    q: 'Wodurch wurde gezeigt, dass Röntgenstrahlung eine elektromagnetische Welle ist?',
    right: 'Durch Beugung und Interferenz am Kristallgitter (Laue, 1912), die nur Wellen zeigen.',
    wrong: [
      'Durch ihre Ablenkung in einem Magnetfeld.',
      'Durch ihre Ausbreitung nur im Vakuum.',
      'Durch ihre Fähigkeit, Kristalle zu erwärmen.',
    ],
    why: 'Max von Laue schlug 1912 vor, Kristalle als natürliche Beugungsgitter für Röntgenstrahlung zu verwenden. Die beobachteten Beugungsmuster beweisen die Wellennatur und zeigen, dass die Wellenlänge von der Größenordnung der Atomabstände ist.',
    fw: 'Röntgenstrahlen werden im Magnetfeld nicht abgelenkt, sie sind ungeladen, im Unterschied zu Elektronenstrahlen.',
  }),
  ms({
    key: x('aussagen'),
    q: 'Welche Aussagen zur Bragg-Reflexion sind richtig?',
    right: [
      'Konstruktive Interferenz tritt auf, wenn 2·d·sin θ = n·λ gilt.',
      'Der Winkel θ wird zwischen dem Röntgenstrahl und der Netzebene gemessen, nicht zum Lot.',
      'Aus den Winkeln der Maxima kann man den Netzebenenabstand berechnen.',
    ],
    wrong: [
      'Der Gangunterschied benachbarter Netzebenen ist d · sin θ.',
      'Für sichtbares Licht erhält man am Kristall dieselben Bragg-Maxima.',
      'Der Winkel θ ist der Einfallswinkel zum Lot.',
    ],
    why: 'Der Gangunterschied der an benachbarten Netzebenen reflektierten Strahlen beträgt 2·d·sin θ, mit dem Glanzwinkel θ zur Netzebene. Bei ganzzahligen Vielfachen von λ gibt es Maxima. Sichtbares Licht hat zu große Wellenlängen für den Atomabstand.',
    fw: 'William Henry Bragg und sein Sohn William Lawrence Bragg erhielten 1915 den Nobelpreis für die Kristallstrukturanalyse mit Röntgenstrahlen.',
  }),
  mc({
    key: x('roehre'),
    q: 'Wie entsteht Röntgenstrahlung in einer Röntgenröhre?',
    right: 'Schnelle Elektronen werden in der Anode abgebremst, dabei entstehen Bremsstrahlung und charakteristische Linien.',
    wrong: [
      'Die Glühkathode sendet direkt Röntgenstrahlung aus.',
      'Die Anode erzeugt sie durch Radioaktivität.',
      'Ein Magnetfeld erzeugt sie aus der Hochspannung.',
    ],
    why: 'In der Röhre werden Elektronen mit der Spannung U beschleunigt und treffen auf die Anode. Beim Abbremsen entsteht ein kontinuierliches Bremsspektrum mit einer kurzwelligen Grenze. Zusätzlich treten für das Anodenmaterial charakteristische Linien auf.',
    fw: 'Je höher die Röhrenspannung, desto kleiner die kürzeste Wellenlänge und desto durchdringender die Strahlung.',
  }),
  mc({
    key: x('kristall-statt-gitter'),
    q: 'Warum verwendet man für Röntgenbeugung Kristalle statt eines optischen Strichgitters?',
    right: 'Die Wellenlängen liegen bei etwa 0,1 nm, das ist nur mit dem Atomabstand im Kristall vergleichbar, ein Strichgitter wäre viel zu grob.',
    wrong: [
      'Kristalle sind billiger als Strichgitter.',
      'Strichgitter lassen Röntgenstrahlung nicht durch.',
      'Kristalle erzeugen Röntgenstrahlung selbst.',
    ],
    why: 'Beugung ist deutlich nur, wenn der Gitterabstand etwa so groß wie die Wellenlänge ist. Optische Gitter haben Linienabstände von Mikrometern, Kristalle Netzebenenabstände von etwa 0,1 bis 0,5 nm.',
    fw: 'Mit sehr feinen Streifenmustern und streifendem Einfall kann man Röntgenstrahlung auch an künstlichen Gittern beugen.',
  }),
  val({
    key: x('lambda'),
    q: 'Ein Kristall hat den Netzebenenabstand d = 0,28 nm. Das 1. Maximum erscheint unter dem Glanzwinkel θ = 30° (sin 30° = 0,5). Welche Wellenlänge hat die Röntgenstrahlung?',
    value: 0.28,
    unit: 'nm',
    kind: 'decimal',
    why: 'Aus 2·d·sin θ = n·λ mit n = 1: λ = 2 · 0,28 nm · 0,5 = 0,28 nm.',
    fw: 'Steinsalz (NaCl) hat einen Netzebenenabstand in dieser Größenordnung; es war einer der ersten Kristalle für Bragg-Messungen.',
  }),
  val({
    key: x('ordnung-2'),
    q: 'Röntgenstrahlung mit λ = 0,15 nm trifft auf einen Kristall mit d = 0,30 nm. Unter welchem Glanzwinkel erscheint das Maximum 2. Ordnung? (sin 30° = 0,5)',
    value: 30,
    unit: '°',
    kind: 'integer',
    why: 'Aus 2·d·sin θ = n·λ folgt sin θ = n·λ : (2·d) = 2 · 0,15 nm : 0,60 nm = 0,5. Der Glanzwinkel ist θ = 30°.',
    fw: 'Für die 1. Ordnung wäre sin θ = 0,25, also θ ≈ 14,5°.',
  }),
  val({
    key: x('netzebenenabstand'),
    q: 'Röntgenstrahlung mit λ = 0,1 nm zeigt am Kristall in der 1. Ordnung einen Glanzwinkel von 30° (sin 30° = 0,5). Wie groß ist der Netzebenenabstand d?',
    value: 0.1,
    unit: 'nm',
    kind: 'decimal',
    why: 'Aus 2·d·sin θ = λ folgt d = λ : (2·sin θ) = 0,1 nm : (2 · 0,5) = 0,1 nm.',
    fw: 'Auf diese Weise bestimmt man Gitterkonstanten in der Kristallographie, wenn die Wellenlänge bekannt ist.',
  }),
  val({
    key: x('grenzwellenlaenge'),
    q: 'Die kürzeste Wellenlänge einer Röntgenröhre ist λ_min = 1,24 nm·kV : U (in dieser Aufgabe gegeben, U in kV). Welche Grenzwellenlänge ergibt sich bei der Röhrenspannung U = 31 kV?',
    value: 0.04,
    unit: 'nm',
    kind: 'decimal',
    why: 'λ_min = 1,24 nm·kV : 31 kV = 0,04 nm.',
    fw: 'Die Grenzwellenlänge folgt aus h·c = e·U·λ_min: Ein Elektron kann höchstens seine gesamte Energie e·U in ein Photon geben.',
  }),
  val({
    key: x('max-ordnung'),
    q: 'Röntgenstrahlung mit λ = 0,14 nm trifft auf einen Kristall mit d = 0,30 nm. Welche höchste Ordnung n kann überhaupt auftreten? (Es muss gelten n·λ ≤ 2·d.)',
    value: 4,
    unit: '',
    kind: 'integer',
    why: 'Wegen sin θ ≤ 1 gilt n ≤ 2·d : λ = 0,60 nm : 0,14 nm ≈ 4,3. Die höchste mögliche Ordnung ist n = 4.',
    fw: 'Kleinere Wellenlängen erlauben mehr Ordnungen, zeigen aber alle Maxima bei kleineren Winkeln.',
  }),
  slider({
    key: x('regler-winkel'),
    q: 'Röntgenstrahlung mit λ = 0,2 nm trifft auf einen Kristall mit dem Netzebenenabstand d = 0,2 nm. Wo liegt das Maximum 1. Ordnung (Glanzwinkel θ zur Netzebene)?',
    label: 'Glanzwinkel in Grad',
    min: 0,
    max: 90,
    step: 5,
    start: 10,
    correct: 30,
    instruction: 'Stelle den Glanzwinkel ein:',
    solution: 'θ = 30°',
    why: 'sin θ = λ : (2·d) = 0,2 : 0,4 = 0,5, also θ = 30°.',
    fw: 'Bei kleinerem Netzebenenabstand liegt das Maximum bei größerem Winkel.',
  }),
  draw({
    key: x('strahl-zeichnen'),
    q: 'Eine Netzebene verläuft waagerecht bei y = 2. Ein Röntgenstrahl kommt von (2 | 4) und trifft die Netzebene in (4 | 2) (Glanzwinkel 45°). Zeichne den einfallenden Strahl und den reflektierten Strahl bis y = 4.',
    xMax: 6,
    yMax: 4,
    objects: [seg('ein', 2, 4, 4, 2), seg('aus', 4, 2, 6, 4)],
    instruction: 'Zeichne zwei Strecken: einfallend und reflektiert:',
    solution: 'einfallend (2|4)–(4|2), reflektiert (4|2)–(6|4)',
    why: 'Der Strahl läuft mit 45° zur Netzebene hin. Bei der Bragg-Reflexion gilt das Reflexionsgesetz: Der reflektierte Strahl verlässt die Ebene im gleichen Winkel von 45°, also nach (6 | 4).',
    fw: 'Die Bragg-Reflexion ähnelt der Spiegelung an einer Ebene, tritt aber nur bei bestimmten Winkeln auf, bei denen alle Netzebenen konstruktiv interferieren.',
  }),
  cloze({
    key: x('luecke-roentgen'),
    q: 'Ergänze die Aussagen zur Röntgenstrahlung.',
    segments: [
      'Röntgenstrahlung ist eine elektromagnetische Welle mit sehr ',
      ' Wellenlänge, etwa 10⁻¹⁰ m. Sie entsteht, wenn schnelle ',
      ' in der Anode abgebremst werden.',
    ],
    accepted: [['kurzer', 'kleiner', 'geringer', 'kurzer Wellenlänge'], ['Elektronen']],
    solution: 'kurzer; Elektronen',
    why: 'Röntgenstrahlung hat Wellenlängen von etwa 0,01 nm bis 10 nm, weit unter dem sichtbaren Bereich. In der Röntgenröhre erzeugen abgebremste Elektronen das Bremsspektrum.',
    fw: 'Wilhelm Conrad Röntgen entdeckte die Strahlung 1895 und nannte sie „X-Strahlen“.',
  }),
  cloze({
    key: x('luecke-bragg'),
    q: 'Ergänze die Bragg-Bedingung.',
    segments: [
      'Konstruktive Interferenz am Kristall gilt für 2·d·sin θ = n·',
      '. Dabei ist θ der Winkel zwischen Strahl und ',
      '.',
    ],
    accepted: [['λ', 'lambda', 'Wellenlänge'], ['Netzebene', 'Netzebenen', 'der Netzebene', 'Kristallebene']],
    solution: 'λ; Netzebene',
    why: 'Der Gangunterschied zweier an benachbarten Netzebenen reflektierter Strahlen beträgt 2·d·sin θ. Er muss ein Vielfaches der Wellenlänge sein.',
    fw: 'Der Glanzwinkel wird anders als in der Optik zur Fläche selbst gemessen, nicht zum Lot.',
  }),
  pm({
    key: x('groessen'),
    q: 'Ordne jeder Größe in der Bragg-Gleichung ihre Bedeutung zu.',
    pairs: [
      ['d', 'Abstand benachbarter Netzebenen'],
      ['θ', 'Glanzwinkel zwischen Strahl und Netzebene'],
      ['n', 'Ordnung des Maximums'],
      ['λ', 'Wellenlänge der Röntgenstrahlung'],
    ],
    why: 'In 2·d·sin θ = n·λ bestimmt d die Kristallstruktur, θ den Reflexionsort im Winkelraum, n die Ordnung und λ die Strahlung.',
    fw: 'Kennt man drei der vier Größen, kann man die vierte berechnen.',
  }),
  pm({
    key: x('anwendungen'),
    q: 'Ordne jeder Anwendung das physikalische Prinzip zu.',
    pairs: [
      ['Röntgenaufnahme in der Medizin', 'unterschiedliche Absorption in Knochen und Gewebe'],
      ['Kristallstrukturanalyse', 'Beugung am Kristallgitter und Auswertung der Maxima'],
      ['Werkstoffprüfung auf Risse', 'Durchstrahlung zeigt Fehlstellen durch Unterschiede in der Schwächung'],
      ['Röntgenröhre', 'Abbremsung schneller Elektronen in der Anode'],
    ],
    why: 'In der Medizin und Werkstoffprüfung nutzt man die unterschiedliche Absorption, in der Strukturanalyse die Beugung an Netzebenen. Die Röhre erzeugt die Strahlung durch abgebremste Elektronen.',
    fw: 'Röntgenstrahlung ist ionisierend: Man begrenzt die Dosis und schützt sich durch Abschirmung (Blei).',
  }),
  ce({
    key: x('ursache-wirkung'),
    q: 'Ordne jeder Änderung die Wirkung auf die Bragg-Maxima zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    pairs: [
      ['Die Wellenlänge wird größer.', 'Die Maxima erscheinen bei größeren Glanzwinkeln.'],
      ['Der Netzebenenabstand wird größer.', 'Die Maxima erscheinen bei kleineren Glanzwinkeln.'],
      ['Die Röhrenspannung wird erhöht.', 'Die kürzeste Wellenlänge sinkt, die Strahlung durchdringt mehr.'],
      ['Die Wellenlänge ist größer als 2·d.', 'Es gibt kein Bragg-Maximum.'],
    ],
    why: 'Aus sin θ = n·λ : (2d) folgt: Größeres λ oder kleineres d ergibt größere Winkel. Ist λ > 2d, wäre sin θ > 1, die Bedingung ist nicht erfüllbar. Höhere Spannung erzeugt kleinere Grenzwellenlängen.',
    fw: 'Deshalb ist sichtbares Licht (λ ≈ 500 nm) für Kristallbeugung ungeeignet.',
  }),
  srt({
    key: x('sort-spektrum'),
    q: 'Ordne die Strahlungsarten nach der Wellenlänge, die kleinste zuerst.',
    inOrder: ['Röntgenstrahlung', 'Ultraviolett', 'sichtbares Licht', 'Infrarot', 'Mikrowellen'],
    why: 'Röntgenstrahlung hat die kürzeste Wellenlänge dieser Gruppe (etwa 0,1 nm), dann folgen UV (etwa 100 nm), sichtbares Licht (400 bis 700 nm), Infrarot (Mikrometer) und Mikrowellen (Millimeter bis Zentimeter).',
    fw: 'Röntgenstrahlung liegt im elektromagnetischen Spektrum zwischen UV- und Gammastrahlung.',
  }),
)

const braggGroups: Record<string, string> = {
  [x('lambda')]: x('szenario-bragg-grundlage'),
  [x('luecke-bragg')]: x('szenario-bragg-grundlage'),
  [x('ordnung-2')]: x('szenario-ordnung'),
  [x('max-ordnung')]: x('szenario-ordnung'),
  [x('netzebenenabstand')]: x('szenario-d-bestimmen'),
  [x('regler-winkel')]: x('szenario-d-bestimmen'),
  [x('grenzwellenlaenge')]: x('szenario-roehre'),
  [x('roehre')]: x('szenario-roehre'),
}

export const OSTMW_BRAGG: Topic['generate'] = withScenarioGroups(braggGroups, bragg)
