/**
 * Physik-Ergaenzungspool, Gruppe OstMw, Teil 4 (Gym ST Qualifikationsphase, Licht):
 *   - ph-erg-ostmw-dispersion-streuung-ga (gA)
 *   - ph-erg-ostmw-dispersion-streuung-ea (eA)
 *
 * Alle Aufgaben handgeschrieben (eigene Formulierungen). dedupeKey: `ph:erg:ostmw:<slug>:<fakt>`.
 * Lichtgeschwindigkeit c = 300 000 km/s bzw. 3,0·10⁸ m/s; Brechzahlen und Cauchy-Konstanten sind in den Aufgaben gegeben.
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { K, ce, click, cloze, draw, mc, ms, pm, seg, slider, srt, val, withScenarioGroups } from './physikErgOstMwKit'
import { cdSamplesFromFunction, cdVariant } from './physikErgWidgetKit'

// ─── ph-erg-ostmw-dispersion-streuung-ga ───────────────────────────────────────

const d = K('dispga')

const dispga: Topic['generate'] = mixedVariants(
  mc({
    key: d('definition'),
    q: 'Was versteht man unter Dispersion des Lichtes?',
    right: 'Die Brechzahl eines Stoffes hängt von der Wellenlänge (Farbe) des Lichtes ab.',
    wrong: [
      'Die Streuung des Lichtes an kleinen Teilchen in der Luft.',
      'Die Ablenkung von Licht an einem Spalt.',
      'Die Schwächung des Lichtes beim Durchgang durch dunkles Glas.',
    ],
    why: 'In einem Stoff breitet sich Licht je nach Wellenlänge unterschiedlich schnell aus. Daher ist die Brechzahl n = c : c_Stoff für verschiedene Farben verschieden. Weißes Licht wird beim Brechen in seine Farben zerlegt.',
    fw: 'Dispersion zeigt sich im Prisma als Spektrum und im Regenbogen als farbiger Bogen. Sie ist der Grund für Farbsäume an einfachen Linsen.',
  }),
  ms({
    key: d('aussagen'),
    q: 'Welche Aussagen zu Prisma, Gitter und Spektrum sind richtig?',
    right: [
      'Im Prisma wird violettes Licht stärker abgelenkt als rotes.',
      'Am Gitter wird rotes Licht stärker abgelenkt als violettes.',
      'Beide Geräte zerlegen weißes Licht in ein Spektrum, aber nach verschiedenen Ursachen.',
    ],
    wrong: [
      'Im Prisma wird rotes Licht stärker abgelenkt als violettes.',
      'Am Gitter wird violettes Licht stärker abgelenkt als rotes.',
      'Prismen- und Gitterspektrum haben die gleiche Farbreihenfolge.',
    ],
    why: 'Im Prisma sorgt die Dispersion dafür, dass kurzwelliges violettes Licht (größere Brechzahl) am stärksten gebrochen wird. Am Gitter wird dagegen langwelliges rotes Licht am stärksten gebeugt, denn der Beugungswinkel wächst mit der Wellenlänge. Die Farbreihenfolge ist also umgekehrt.',
    fw: 'Das Gitterspektrum ist weitgehend linear in der Wellenlänge, das Prismenspektrum nicht. Das macht Gitter in der Messtechnik besser.',
  }),
  mc({
    key: d('himmelsblau'),
    q: 'Warum erscheint der wolkenlose Himmel tagsüber blau?',
    right: 'Kurzwelliges blaues Licht wird an den Luftmolekülen stärker gestreut als langwelliges rotes Licht.',
    wrong: [
      'Die Luft ist ein blauer Farbstoff, der das Sonnenlicht blau färbt.',
      'Das blaue Licht wird vom Meer in den Himmel reflektiert.',
      'Rotes Licht wird in der Luft vollständig absorbiert.',
    ],
    why: 'Je kürzer die Wellenlänge, desto stärker die Streuung an kleinen Teilchen. Das gestreute blaue Licht kommt aus allen Richtungen am Beobachter an, deshalb erscheint der Himmel blau.',
    fw: 'Streuung an Teilchen, die klein gegen die Wellenlänge sind, heißt Rayleigh-Streuung. Qualitativ gilt: Je kleiner die Wellenlänge, desto stärker die Streuung.',
  }),
  mc({
    key: d('regenbogen'),
    q: 'Beim Hauptregenbogen sieht man den äußeren Rand des Bogens in einer bestimmten Farbe. Welche Farbe ist es und warum?',
    right: 'Rot, denn rotes Licht wird im Wassertropfen weniger stark gebrochen und tritt unter einem etwas größeren Winkel aus.',
    wrong: [
      'Violett, denn violettes Licht wird am wenigsten gebrochen.',
      'Grün, denn die mittlere Farbe liegt außen.',
      'Weiß, denn dort wird alles Licht gleich reflektiert.',
    ],
    why: 'Im Tropfen wird das Licht gebrochen, innen reflektiert und beim Austreten nochmals gebrochen. Wegen der Dispersion treten die Farben unter leicht verschiedenen Winkeln aus (Rot etwa 42°, Violett etwa 40°). Rot erscheint deshalb oben bzw. außen im Bogen.',
    fw: 'Beim Nebenregenbogen ist die Farbreihenfolge wegen der zweiten Reflexion im Tropfen umgekehrt.',
  }),
  mc({
    key: d('abendrot'),
    q: 'Warum ist die Sonne kurz vor dem Untergang rot?',
    right: 'Das Licht legt einen langen Weg durch die Atmosphäre zurück, dabei wird das Blau weggestreut und das langwellige Rot bleibt übrig.',
    wrong: [
      'Die Sonne wird abends kälter und strahlt deshalb rotes Licht aus.',
      'Die Atmosphäre fügt abends rote Farbstoffe hinzu.',
      'Bei flachem Einfall wird das Licht an der Erdoberfläche rot gefärbt.',
    ],
    why: 'Bei tiefem Sonnenstand ist der Weg des Lichts durch die Luft viel länger. Blaues Licht wird dabei weitgehend aus dem direkten Strahl herausgestreut. Das direkte Licht ist deshalb rötlich.',
    fw: 'Dieselbe Streuung, die den Himmel tagsüber blau färbt, lässt die Sonne abends rot erscheinen.',
  }),
  val({
    key: d('lichtgeschwindigkeit-glas'),
    q: 'Rotes Licht hat in einem Glas die Brechzahl 1,5. Wie groß ist seine Ausbreitungsgeschwindigkeit im Glas? (c = 300 000 km/s)',
    value: 200000,
    unit: 'km/s',
    kind: 'integer',
    why: 'Aus n = c : c_Glas folgt c_Glas = c : n = 300 000 km/s : 1,5 = 200 000 km/s.',
    fw: 'Für violettes Licht ist die Brechzahl etwas größer, die Geschwindigkeit im Glas also etwas kleiner. Das ist die Ursache der Dispersion.',
  }),
  val({
    key: d('wellenlaenge-aus-frequenz'),
    q: 'Gelbgrünes Licht hat die Frequenz 5,0·10¹⁴ Hz (c = 3,0·10⁸ m/s). Welche Wellenlänge hat es in Nanometern? (1 nm = 10⁻⁹ m)',
    value: 600,
    unit: 'nm',
    kind: 'integer',
    why: 'λ = c : f = 3,0·10⁸ m/s : 5,0·10¹⁴ Hz = 6,0·10⁻⁷ m = 600 nm.',
    fw: 'Das sichtbare Licht liegt grob zwischen 400 nm (violett) und 700 nm (rot).',
  }),
  val({
    key: d('gitter-lambda'),
    q: 'Ein Gitter hat die Gitterkonstante g = 2 000 nm. Im 1. Maximum erscheint eine Linie unter dem Winkel mit sin α = 0,3. Welche Wellenlänge hat das Licht? (λ = g · sin α für die 1. Ordnung)',
    value: 600,
    unit: 'nm',
    kind: 'integer',
    why: 'In der 1. Ordnung gilt λ = g · sin α = 2 000 nm · 0,3 = 600 nm.',
    fw: 'Mit einem Gitter lassen sich Wellenlängen aus Beugungswinkeln bestimmen. Das ist die Grundlage der Spektroskopie.',
  }),
  slider({
    key: d('regler-wellenlaenge'),
    q: 'Das sichtbare Spektrum reicht in dieser Aufgabe von 400 nm (violett) bis 700 nm (rot). Grünes Licht liegt genau in der Mitte. Welche Wellenlänge hat es?',
    label: 'Wellenlänge in nm',
    min: 400,
    max: 700,
    step: 25,
    start: 400,
    correct: 550,
    instruction: 'Stelle die Wellenlänge der Mitte des Spektrums ein:',
    solution: '550 nm',
    why: 'Die Mitte zwischen 400 nm und 700 nm ist (400 + 700) : 2 = 550 nm. Das ist etwa die Wellenlänge, bei der das Auge am empfindlichsten ist (Grün).',
    fw: 'Die Augenempfindlichkeit ist bei etwa 555 nm am größten. Deshalb wirken grüne Lichter bei gleicher Leistung am hellsten.',
  }),
  draw({
    key: d('kurve-zeichnen'),
    q: 'Für ein Glas gilt: Violett (400 nm) hat die Brechzahl 1,53, Rot (700 nm) hat 1,50. Zeichne die n(λ)-Kurve als eine Strecke. Waagerecht steht λ in Einheiten von 100 nm (x = 4 bis 7), senkrecht (n − 1,40) in Einheiten von 0,01 (y = 13 für n = 1,53, y = 10 für n = 1,50).',
    xMax: 7,
    yMax: 14,
    objects: [seg('n', 4, 13, 7, 10)],
    instruction: 'Zeichne die Kurve als Strecke von Violett nach Rot:',
    solution: 'Strecke von (4|13) nach (7|10)',
    why: 'Bei 400 nm gilt y = (1,53 − 1,40) : 0,01 = 13, bei 700 nm gilt y = (1,50 − 1,40) : 0,01 = 10. Die Strecke fällt von links oben nach rechts unten: Mit wachsender Wellenlänge sinkt die Brechzahl.',
    fw: 'Eine solche Kurve heißt Dispersionskurve. Für durchsichtige Stoffe fällt sie im sichtbaren Bereich zu größeren Wellenlängen hin ab.',
  }),
  cloze({
    key: d('luecke-dispersion'),
    q: 'Ergänze die Aussagen zur Dispersion.',
    segments: [
      'Die Brechzahl hängt von der ',
      ' ab. Violettes Licht wird im Prisma ',
      ' gebrochen als rotes. Am Gitter wird dagegen ',
      ' Licht stärker abgelenkt.',
    ],
    accepted: [['Wellenlänge', 'Farbe', 'Frequenz'], ['stärker'], ['rotes', 'rot', 'langwelliges']],
    solution: 'Wellenlänge; stärker; rotes',
    why: 'Kurzwelliges Licht hat in Glas die größere Brechzahl und wird stärker gebrochen. Beim Gitter wächst der Beugungswinkel mit der Wellenlänge, deshalb wird langwelliges Licht stärker abgelenkt.',
    fw: 'Prisma und Gitter liefern also Spektren mit entgegengesetzter Reihenfolge der Farben, bezogen auf den Ablenkwinkel.',
  }),
  cloze({
    key: d('luecke-streuung'),
    q: 'Ergänze die Aussagen zur Streuung des Lichtes in der Atmosphäre.',
    segments: [
      'Kurzwelliges Licht wird in der Atmosphäre ',
      ' gestreut als langwelliges. Deshalb ist der Himmel tagsüber ',
      ' und die tiefstehende Sonne ',
      '.',
    ],
    accepted: [['stärker'], ['blau'], ['rot', 'rötlich', 'orange', 'orangerot']],
    solution: 'stärker; blau; rot',
    why: 'Das gestreute Licht ist überwiegend blau. Am Abend geht das direkte Licht durch viel Luft, das Blau ist weggestreut, übrig bleibt Rot.',
    fw: 'Mit der Tyndall-Streuung an Teilchen in Flüssigkeiten sieht man dieselbe Streuung im Labor: Ein Lichtbündel in trübem Wasser wird sichtbar.',
  }),
  pm({
    key: d('erscheinung-ursache'),
    q: 'Ordne jede Erscheinung der Ursache zu.',
    pairs: [
      ['Himmelsblau', 'stärkere Streuung kurzer Wellenlängen an Luftmolekülen'],
      ['Abendrot', 'langer Weg durch die Atmosphäre, Blau wird weggestreut'],
      ['Regenbogen', 'Brechung, Reflexion und Dispersion in Wassertropfen'],
      ['Tyndall-Effekt', 'Streuung an Teilchen macht das Lichtbündel sichtbar'],
    ],
    why: 'Himmelsblau und Abendrot gehen auf Streuung zurück. Beim Regenbogen wirken Brechung, Reflexion und Dispersion zusammen. Der Tyndall-Effekt zeigt Streuung an Teilchen in Kolloiden.',
    fw: 'Streuung und Dispersion sind verschiedene Effekte: Streuung ändert die Richtung einzelner Lichtanteile, Dispersion lässt Farben verschieden gebrochen werden.',
  }),
  ce({
    key: d('ursache-wirkung'),
    q: 'Ordne jeder Ursache die Wirkung zu.',
    leftTitle: 'Ursache',
    rightTitle: 'Wirkung',
    pairs: [
      ['Die Brechzahl ist für Violett größer als für Rot.', 'Das Prisma lenkt Violett stärker ab.'],
      ['Der Beugungswinkel wächst mit der Wellenlänge.', 'Das Gitter lenkt Rot stärker ab.'],
      ['Blaues Licht wird stärker gestreut als rotes.', 'Der Himmel ist blau.'],
      ['Das Sonnenlicht hat bei Sonnenuntergang einen langen Weg in der Atmosphäre.', 'Die Sonne erscheint rot.'],
    ],
    why: 'Im Prisma gilt: größere Brechzahl, stärkere Ablenkung. Am Gitter wächst der Beugungswinkel mit der Wellenlänge. Die stärkere Streuung von Blau erklärt Himmelsblau und Abendrot.',
    fw: 'Alle vier Zusammenhänge folgen aus der Abhängigkeit der Lichtausbreitung von der Wellenlänge.',
  }),
  srt({
    key: d('sort-wellenlaenge'),
    q: 'Ordne die Farben nach ihrer Wellenlänge, die kleinste zuerst.',
    inOrder: ['Violett', 'Blau', 'Grün', 'Gelb', 'Rot'],
    why: 'Die Wellenlängen wachsen von Violett (etwa 400 nm) über Blau, Grün und Gelb bis Rot (etwa 700 nm).',
    fw: 'Die Reihenfolge entspricht dem Regenbogen von innen nach außen. Merkhilfe: Violett ist kurzwellig und energiereich, Rot langwellig.',
  }),
  srt({
    key: d('sort-ablenkung-prisma'),
    q: 'Weißes Licht fällt auf ein Glasprisma. Ordne die Farben nach der Stärke ihrer Ablenkung, die schwächste zuerst.',
    inOrder: ['Rot', 'Gelb', 'Grün', 'Blau', 'Violett'],
    why: 'Die Brechzahl ist für kurze Wellenlängen größer. Deshalb wird Violett am stärksten abgelenkt und Rot am schwächsten.',
    fw: 'Newton zerlegte 1666 weißes Licht mit einem Prisma und setzte es mit einem zweiten Prisma wieder zusammen.',
  }),
  click({
    key: d('klick-blau'),
    q: 'Die Skala zeigt die Wellenlänge in Einheiten von 100 nm (x = 3 bis 8). Tippe die Stelle für blaugrünes Licht der Wellenlänge 500 nm an.',
    points: [{ x: 5, y: 0 }],
    xRange: [3, 8],
    yRange: [0, 1],
    cell: 45,
    instruction: 'Tippe die Stelle für 500 nm an:',
    solution: 'x = 5 (500 nm)',
    why: '500 nm sind 5 Einheiten zu je 100 nm. Blaugrünes Licht liegt im kurzwelligen Teil des sichtbaren Bereichs.',
    fw: 'Der sichtbare Bereich beginnt bei etwa 4 (400 nm) und endet bei etwa 7 (700 nm).',
  }),
)

const dispgaGroups: Record<string, string> = {
  [d('kurve-zeichnen')]: d('szenario-kurve'),
  [d('lichtgeschwindigkeit-glas')]: d('szenario-kurve'),
  [d('gitter-lambda')]: d('szenario-gitter'),
  [d('aussagen')]: d('szenario-gitter'),
  [d('wellenlaenge-aus-frequenz')]: d('szenario-wellenlaenge'),
  [d('sort-wellenlaenge')]: d('szenario-wellenlaenge'),
  [d('himmelsblau')]: d('szenario-streuung'),
  [d('luecke-streuung')]: d('szenario-streuung'),
}

export const OSTMW_DISPGA: Topic['generate'] = withScenarioGroups(dispgaGroups, dispga)

// ─── ph-erg-ostmw-dispersion-streuung-ea ───────────────────────────────────────

const e = K('dispea')

const dispea: Topic['generate'] = mixedVariants(
  mc({
    key: e('cauchy'),
    q: 'Die Cauchy-Näherung beschreibt die Brechzahl durchsichtiger Stoffe als n(λ) = A + B : λ² mit B > 0. Was folgt daraus?',
    right: 'Die Brechzahl sinkt mit wachsender Wellenlänge und nähert sich für große Wellenlängen dem Wert A.',
    wrong: [
      'Die Brechzahl steigt mit wachsender Wellenlänge.',
      'Die Brechzahl ist für alle Wellenlängen gleich A.',
      'Die Brechzahl ist für kleine Wellenlängen kleiner als A.',
    ],
    why: 'Der Term B : λ² ist positiv und wird mit wachsendem λ kleiner. Deshalb fällt n(λ) von einem großen Wert bei kurzen Wellenlängen auf A für lange Wellenlängen ab (normale Dispersion).',
    fw: 'Die Cauchy-Formel gilt gut im Sichtbaren und in durchsichtigen Stoffen, nicht in der Nähe von Absorptionsbanden.',
  }),
  ms({
    key: e('gitter-prisma'),
    q: 'Welche Aussagen zur spektralen Zerlegung mit einem Gitter sind richtig?',
    right: [
      'Für Maxima gilt g · sin α = k · λ mit k = 0, 1, 2, …',
      'Die Gitterkonstante ist der Kehrwert der Linienzahl pro Länge.',
      'Die Anzahl der beobachtbaren Ordnungen ist durch sin α ≤ 1 begrenzt.',
    ],
    wrong: [
      'Der Winkel wächst mit abnehmender Wellenlänge.',
      'Bei einem Gitter mit mehr Linien pro Millimeter werden die Winkel kleiner.',
      'Das Gitter funktioniert nur für sichtbares Licht.',
    ],
    why: 'Die Gittergleichung g · sin α = k · λ liefert größere Winkel für größere Wellenlängen und für kleinere Gitterkonstanten (mehr Linien pro mm). Weil sin α höchstens 1 sein kann, gibt es nur endlich viele Ordnungen. Gitter funktionieren für alle Wellenlängen, die kleiner als g sind, z. B. auch für Röntgenstrahlung am Kristall.',
    fw: 'Gitterspektrometer erreichen eine hohe Auflösung und sind Standardgeräte in der Astronomie und Chemie.',
  }),
  mc({
    key: e('achromat'),
    q: 'Wozu verwendet man in Objektiven achromatische Linsen (Achromate)?',
    right: 'Sie verkleinern den Farbfehler, indem eine Sammellinse und eine Zerstreuungslinse aus Gläsern verschiedener Dispersion kombiniert werden.',
    wrong: [
      'Sie lassen nur eine Farbe durch und löschen alle anderen aus.',
      'Sie vergrößern den Farbfehler, damit Farben kräftiger erscheinen.',
      'Sie ersetzen die Linsen durch Spiegel, die frei von Dispersion sind, aber Licht stark schlucken.',
    ],
    why: 'Eine einfache Linse hat für Blau eine kürzere Brennweite als für Rot (Farbfehler). Kombiniert man eine Sammel- und eine Zerstreuungslinse aus Gläsern mit unterschiedlicher Dispersion, so heben sich die Farbfehler für zwei Wellenlängen weitgehend auf.',
    fw: 'Spiegelteleskope haben keinen Farbfehler, weil sich die Reflexion nicht wellenlängenabhängig verhält.',
  }),
  mc({
    key: e('mie'),
    q: 'Warum sehen Wolken aus Wassertröpfchen weiß aus und der klare Himmel blau?',
    right: 'Tröpfchen sind groß gegen die Wellenlänge, ihre Mie-Streuung hängt kaum von der Wellenlänge ab; Moleküle streuen nach Rayleigh stark wellenlängenabhängig.',
    wrong: [
      'Wolken färben das Licht weiß, weil sie Weißlicht selbst aussenden.',
      'Tröpfchen und Moleküle streuen beide proportional zu 1 : λ⁴.',
      'Wolken absorbieren die blauen Anteile.',
    ],
    why: 'Bei Teilchen, die klein gegen die Wellenlänge sind, gilt die Rayleigh-Streuung (I proportional zu 1 : λ⁴), daher der blaue Himmel. Bei Teilchen von der Größenordnung der Wellenlänge oder größer (Wolkentröpfchen) streut die Mie-Streuung alle Farben nahezu gleich, das Ergebnis ist weiß.',
    fw: 'Auch Milch und Nebel erscheinen aus demselben Grund weiß.',
  }),
  val({
    key: e('cauchy-wert'),
    q: 'Für ein Glas gilt n(λ) = 1,500 + B : λ² mit B = 4 000 nm². Berechne die Brechzahl für λ = 400 nm (ohne Einheit).',
    value: 1.525,
    unit: '',
    kind: 'decimal',
    why: 'B : λ² = 4 000 nm² : (400 nm)² = 4 000 : 160 000 = 0,025. Damit ist n = 1,500 + 0,025 = 1,525.',
    fw: 'Mit der Cauchy-Formel lässt sich n(λ) aus zwei Messwerten bestimmen und für andere Wellenlängen berechnen.',
  }),
  val({
    key: e('rayleigh-faktor'),
    q: 'Die Rayleigh-Streuung ist proportional zu 1 : λ⁴. Um welchen Faktor wird Licht der Wellenlänge 400 nm stärker gestreut als Licht der Wellenlänge 800 nm?',
    value: 16,
    unit: '',
    kind: 'integer',
    why: 'Das Verhältnis ist (800 nm : 400 nm)⁴ = 2⁴ = 16. Violettes Licht wird also 16-mal stärker gestreut als Infrarot mit doppelter Wellenlänge.',
    fw: 'Die starke Wellenlängenabhängigkeit ist der Grund, weshalb der Himmel blau und nicht violett wirkt: Das Sonnenspektrum und die Augenempfindlichkeit haben im Blau mehr Anteil.',
  }),
  val({
    key: e('gitter-lambda-ea'),
    q: 'Ein Gitter hat 1 000 Linien pro Millimeter. Das 1. Maximum einer Linie liegt unter dem Winkel 30° (sin 30° = 0,5). Welche Wellenlänge hat das Licht?',
    value: 500,
    unit: 'nm',
    kind: 'integer',
    why: 'Gitterkonstante: g = 1 mm : 1 000 = 1 µm = 1 000 nm. Aus g · sin α = λ folgt λ = 1 000 nm · 0,5 = 500 nm.',
    fw: 'Zwischen Linienzahl N pro Millimeter und Gitterkonstante gilt g = 1 mm : N.',
  }),
  val({
    key: e('gitterkonstante'),
    q: 'Rotes Licht der Wellenlänge 600 nm erzeugt an einem Gitter in der 2. Ordnung ein Maximum mit sin α = 0,6. Wie groß ist die Gitterkonstante?',
    value: 2000,
    unit: 'nm',
    kind: 'integer',
    why: 'Aus g · sin α = k · λ folgt g = k · λ : sin α = 2 · 600 nm : 0,6 = 2 000 nm.',
    fw: '2 000 nm = 2 µm entsprechen 500 Linien pro Millimeter.',
  }),
  val({
    key: e('max-ordnung'),
    q: 'Ein Gitter hat die Gitterkonstante 2 000 nm. Licht der Wellenlänge 600 nm fällt senkrecht auf das Gitter. Wie viele Ordnungen (ohne die 0. Ordnung) treten auf einer Seite auf?',
    value: 3,
    unit: '',
    kind: 'integer',
    why: 'Es muss k · λ ≤ g gelten (sin α ≤ 1): k ≤ 2 000 nm : 600 nm = 3,33. Also sind die Ordnungen 1, 2 und 3 möglich, die 4. würde sin α = 1,2 verlangen.',
    fw: 'Die höchste Ordnung ist die größte ganze Zahl kleiner als oder gleich g : λ.',
  }),
  slider({
    key: e('regler-winkel'),
    q: 'Ein Gitter hat 1 000 Linien pro Millimeter. Licht der Wellenlänge 500 nm fällt senkrecht ein. Unter welchem Winkel liegt das 1. Maximum?',
    label: 'Beugungswinkel in Grad',
    min: 0,
    max: 90,
    step: 5,
    start: 10,
    correct: 30,
    instruction: 'Stelle den Winkel des 1. Maximums ein:',
    solution: 'α = 30°',
    why: 'g = 1 000 nm. Aus sin α = λ : g = 500 nm : 1 000 nm = 0,5 folgt α = 30°.',
    fw: 'Je größer die Wellenlänge, desto größer der Winkel: Rotes Licht (700 nm) hätte hier sin α = 0,7, also α ≈ 44°.',
  }),
  click({
    key: e('klick-farbfehler'),
    q: 'Eine einfache Sammellinse hat für rotes Licht den Brennpunkt bei x = 10 cm hinter der Linse. Für blaues Licht liegt der Brennpunkt 2 cm näher an der Linse. Tippe den Brennpunkt für Blau an (Achse in cm).',
    points: [{ x: 8, y: 1 }],
    markers: [{ x: 10, y: 1, label: 'Rot' }],
    xRange: [0, 12],
    yRange: [0, 2],
    cell: 28,
    instruction: 'Tippe den Brennpunkt für Blau auf der Achse an:',
    solution: 'x = 8 cm',
    why: 'Blaues Licht wird wegen der größeren Brechzahl stärker gebrochen und kommt früher zusammen: Der Brennpunkt liegt bei 10 cm − 2 cm = 8 cm.',
    fw: 'Dieser Längsfehler heißt chromatische Aberration. Achromate gleichen ihn für zwei Farben aus.',
  }),
  cdVariant({
    key: e('dispersionskurve'),
    question: 'Für ein Glas gilt n = 1,500 + 4 000 nm² : λ². Zeichne die Dispersionskurve für Wellenlängen von 400 nm bis 800 nm. Auf der senkrechten Achse steht der Betrag n − 1,500 in Einheiten von 0,001.',
    xAxis: { min: 400, max: 800, step: 100, label: 'Wellenlänge λ in nm' },
    yAxis: { min: 0, max: 30, step: 5, label: '(n − 1,500) in 0,001' },
    target: { type: 'samples', points: cdSamplesFromFunction((l) => 4_000_000 / (l * l), 400, 800, 81) },
    keyXs: [500, 600],
    tolerance: { abs: 2.2 },
    features: [
      { type: 'startsAt', y: 25, tol: 2.5 },
      { type: 'monotonic', dir: 'decreasing', from: 400, to: 800 },
    ],
    solution: 'Fallende Kurve durch (400 | 25), (500 | 16), (600 | 11), (700 | 8) und (800 | 6), anfangs steil, dann flach.',
    explanation: 'Die y-Werte sind 4 000 : 160 000 = 0,025 → 25, dann 0,016 → 16 bei 500 nm, 0,011 → 11 bei 600 nm, 0,008 → 8 bei 700 nm und 0,00625 → etwa 6 bei 800 nm. Die Kurve fällt anfangs steil und flacht dann ab.',
    fw: 'Im sichtbaren Bereich ist die Dispersion bei kurzen Wellenlängen am stärksten, im Roten und Infraroten ist sie gering.',
  }),
  cloze({
    key: e('luecke-cauchy'),
    q: 'Ergänze die Aussagen zur Dispersion und Streuung.',
    segments: [
      'Nach Cauchy gilt n = A + B : λ². Mit wachsender Wellenlänge ',
      ' die Brechzahl. Die Rayleigh-Streuung ist proportional zu 1 : λ',
      ', blaues Licht wird deshalb ',
      ' gestreut als rotes.',
    ],
    accepted: [['sinkt', 'nimmt ab', 'fällt', 'wird kleiner'], ['⁴', '^4', '4', 'hoch 4'], ['stärker']],
    solution: 'sinkt; ⁴; stärker',
    why: 'Der Term B : λ² verkleinert sich mit λ, also fällt n. Bei der Rayleigh-Streuung steht λ in der vierten Potenz im Nenner, sehr kurze Wellen werden deshalb viel stärker gestreut.',
    fw: 'Mie-Streuung an größeren Teilchen ist dagegen nur schwach wellenlängenabhängig.',
  }),
  cloze({
    key: e('luecke-gitter'),
    q: 'Ergänze die Gittergleichung.',
    segments: [
      'Für Maxima am Gitter gilt g · sin α = ',
      ' · λ. Die Gitterkonstante g ist der ',
      ' der Linienzahl pro Länge.',
    ],
    accepted: [['k', 'n', 'm', 'der Ordnung k', 'Ordnung'], ['Kehrwert', 'Kehrwert']],
    solution: 'k; Kehrwert',
    why: 'k ist die Ordnung des Maximums (0, 1, 2, …). Die Gitterkonstante ergibt sich aus dem Linienabstand: g = 1 : N.',
    fw: 'Ein Gitter mit 600 Linien pro Millimeter hat g = 1 : 600 mm ≈ 1,67 µm.',
  }),
  pm({
    key: e('formel-zuordnung'),
    q: 'Ordne jeder Größe oder Beziehung ihre Formel zu.',
    pairs: [
      ['Gittergleichung (Maxima)', 'g · sin α = k · λ'],
      ['Cauchy-Näherung', 'n(λ) = A + B : λ²'],
      ['Rayleigh-Streuung', 'I ∼ 1 : λ⁴'],
      ['Brechzahl und Lichtgeschwindigkeit im Stoff', 'n = c : c_Stoff'],
    ],
    why: 'Die vier Beziehungen gehören zum Thema Dispersion und Streuung. Die Gittergleichung verbindet Winkel und Wellenlänge, die Cauchy-Formel beschreibt n(λ), die Rayleigh-Streuung die Intensität des gestreuten Lichts, und n verbindet c mit der Ausbreitung im Stoff.',
    fw: 'Alle Beziehungen sind Näherungen: Die Cauchy-Formel gilt nur außerhalb von Absorptionsbanden.',
  }),
  ce({
    key: e('ursache-wirkung'),
    q: 'Ordne jeder Änderung die Wirkung auf das Beugungsbild zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    pairs: [
      ['Die Wellenlänge wird größer.', 'Die Maxima rücken auseinander.'],
      ['Das Gitter hat mehr Linien pro Millimeter.', 'Die Beugungswinkel werden größer.'],
      ['Weißes Licht statt einer Farbe', 'Es entstehen Spektren statt einzelner Linien.'],
      ['Die Wellenlänge wird kleiner als bisher', 'Es sind mehr Ordnungen sichtbar.'],
    ],
    why: 'Aus sin α = k·λ : g folgt: größeres λ oder kleineres g bedeuten größere Winkel. Weißes Licht besteht aus allen Wellenlängen, jede erzeugt Maxima bei anderem Winkel. Für kleinere λ gilt k ≤ g : λ für mehr k.',
    fw: 'Im weißen Licht ist das Zentralmaximum (k = 0) weiß, die höheren Ordnungen zeigen Spektren.',
  }),
  srt({
    key: e('sort-winkel'),
    q: 'Rotes, grünes, blaues und violettes Licht fallen auf dasselbe Gitter. Ordne die Farben nach dem Beugungswinkel im 1. Maximum, den kleinsten zuerst.',
    inOrder: ['Violett', 'Blau', 'Grün', 'Rot'],
    why: 'sin α = λ : g. Der Winkel ist umso größer, je größer die Wellenlänge. Violett (kurzwellig) hat den kleinsten Winkel, Rot den größten.',
    fw: 'Beim Gitter ist die Farbreihenfolge also gegenüber dem Prisma umgekehrt, bezogen auf die Ablenkung.',
  }),
)

const dispeaGroups: Record<string, string> = {
  [e('gitter-lambda-ea')]: e('szenario-1000-linien'),
  [e('regler-winkel')]: e('szenario-1000-linien'),
  [e('cauchy-wert')]: e('szenario-cauchy'),
  [e('dispersionskurve')]: e('szenario-cauchy'),
  [e('gitterkonstante')]: e('szenario-2000-nm'),
  [e('max-ordnung')]: e('szenario-2000-nm'),
}

export const OSTMW_DISPEA: Topic['generate'] = withScenarioGroups(dispeaGroups, dispea)
