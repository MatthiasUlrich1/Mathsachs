/**
 * Physik-Ergaenzungspool, Gruppe OstEm, Teil 6 (Gym ST Qualifikationsphase):
 *   - ph-erg-ostem-lichtgeschwindigkeit-messverfahren
 *   - ph-erg-ostem-planck-experiment-led-methode
 *   - ph-erg-ostem-quantenobjekte-wellenfunktion-machzehnder
 * Alle Aufgaben handgeschrieben. dedupeKey: `ph:erg:ostem:<slug>:<fakt>`.
 * Konstanten (c, e, h·c) sind in den Aufgaben als gegeben angegeben.
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { K, ce, click, cloze, draw, eqs, mc, ms, pm, seg, slots, srt, val, withScenarioGroups } from './physikErgOstEmKit'

// ─── ph-erg-ostem-lichtgeschwindigkeit-messverfahren ───────────────────────────

const c = K('lichtc')

const lichtc: Topic['generate'] = mixedVariants(
  mc({
    key: c('roemer'),
    q: 'Wie schloss Ole Römer 1676 aus Beobachtungen am Jupitermond Io auf eine endliche Lichtgeschwindigkeit?',
    right: 'Die Verfinsterungen von Io kamen verspätet, wenn die Erde auf ihrer Bahn weiter vom Jupiter entfernt war; das Licht brauchte für den längeren Weg mehr Zeit.',
    wrong: [
      'Io wurde bei Annäherung der Erde heller, weil das Licht stärker wurde.',
      'Die Umlaufzeit von Io änderte sich, weil die Gravitation des Jupiters schwankt.',
      'Er maß mit einer Stoppuhr direkt die Zeit, die das Licht von Io zur Erde brauchte.',
    ],
    why: 'Io verschwindet regelmäßig im Schatten des Jupiters. Die beobachteten Zeitpunkte wichen je nach Erdposition ab: bis zu etwa 1000 s Verspätung, wenn die Erde auf der anderen Seite der Sonne stand. Der zusätzliche Weg ist der Durchmesser der Erdbahn.',
    fw: 'Römers Idee war der erste Nachweis einer endlichen Lichtgeschwindigkeit. Sein Wert war mit etwa 220 000 km/s wegen der damals ungenauen Erdbahn zu klein.',
  }),
  mc({
    key: c('fizeau'),
    q: 'Wie funktioniert das Messverfahren von Fizeau (1849)?',
    right: 'Ein Lichtstrahl geht durch die Lücke eines schnell rotierenden Zahnrads zu einem fernen Spiegel; bei passender Drehzahl wird das zurückkehrende Licht vom nächsten Zahn verdeckt.',
    wrong: [
      'Ein Lichtstrahl trifft auf einen rotierenden Spiegel, und man misst die Verschiebung des Lichtflecks.',
      'Zwei Beobachter auf Bergen decken abwechselnd Laternen ab und messen die Zeit.',
      'Man misst die Verschiebung von Interferenzstreifen bei verschiedenen Richtungen.',
    ],
    why: 'Das Licht läuft hin und zurück, in dieser Zeit dreht sich das Rad um eine halbe Zahnteilung. Aus Drehzahl, Zähnezahl und Entfernung folgt c. Die Drehspiegelmethode stammt von Foucault, das Interferenzverfahren von Michelson.',
    fw: 'Fizeau kam auf etwa 313 000 km/s. Die Messstrecke war etwa 8,6 km lang.',
  }),
  ms({
    key: c('grenze'),
    q: 'Welche Aussagen zur Lichtgeschwindigkeit sind richtig?',
    right: [
      'Im Vakuum beträgt sie etwa 300 000 km/s.',
      'In Wasser und Glas ist sie kleiner als im Vakuum.',
      'Kein Körper mit Masse kann sie erreichen.',
    ],
    wrong: [
      'Sie ist in Wasser größer als im Vakuum.',
      'Sie hängt vom Bewegungszustand der Lichtquelle im Vakuum ab.',
      'Man kann mit genügend Energie schneller als das Licht im Vakuum werden.',
    ],
    why: 'Die Brechzahl n = c/v ist größer als 1, also ist die Geschwindigkeit im Medium kleiner. Im Vakuum ist c unabhängig von der Quelle und eine Grenzgeschwindigkeit für Körper und Signale.',
    fw: 'Seit 1983 ist der Meter über die Lichtgeschwindigkeit definiert: c = 299 792 458 m/s exakt.',
  }),
  ms({
    key: c('verfahren'),
    q: 'Welche Zuordnungen von Verfahren und Idee sind richtig?',
    right: [
      'Römer nutzte astronomische Beobachtungen am Jupitermond.',
      'Foucault nutzte einen schnell rotierenden Spiegel.',
      'Fizeau nutzte ein rotierendes Zahnrad.',
    ],
    wrong: [
      'Römer nutzte ein Zahnrad auf einem Berg.',
      'Fizeau nutzte die Verschiebung von Spektrallinien.',
      'Foucault nutzte Laufzeitmessung mit Radar.',
    ],
    why: 'Römer: Astronomie. Fizeau: Zahnrad (terrestrisch, 1849). Foucault: Drehspiegel (1862). Heute misst man c mit Lasern, Frequenzen und Wellenlängen.',
    fw: 'Die Genauigkeit stieg von etwa 30 % (Römer) auf besser als 1 Teil in 10⁹.',
  }),
  val({
    key: c('roemer-rechnung'),
    q: 'Die Verspätung der Io-Verfinsterungen beträgt zwischen Erdnähe und Erdferne etwa 1000 s. Der zusätzliche Lichtweg ist der Durchmesser der Erdbahn, 3,0 · 10⁸ km. Berechne c in km/s.',
    value: 300000,
    unit: 'km/s',
    kind: 'integer',
    why: 'c = s/t = 3,0 · 10⁸ km / 1000 s = 3,0 · 10⁵ km/s = 300 000 km/s.',
    fw: 'Römer rechnete mit einer größeren Verspätung von etwa 22 Minuten und kam deshalb auf einen zu kleinen Wert.',
    eps: 100,
  }),
  val({
    key: c('fizeau-zeit'),
    q: 'Bei Fizeaus Verfahren hat das Rad N = 720 Zähne und dreht sich mit f = 13 Umdrehungen je Sekunde. Das Licht muss in der Zeit zurückkehren, in der sich das Rad um eine halbe Zahnteilung weiterdreht: t = 1/(2·N·f). Berechne t in µs (auf eine Nachkommastelle gerundet).',
    value: 53.4,
    unit: 'µs',
    kind: 'decimal',
    why: 't = 1 / (2 · 720 · 13 s⁻¹) = 1 / 18 720 s ≈ 5,34 · 10⁻⁵ s = 53,4 µs.',
    fw: 'Bei Fizeaus Aufbau legte das Licht in dieser kurzen Zeit hin und zurück etwa 16 km zurück.',
    eps: 0.2,
  }),
  val({
    key: c('mond'),
    q: 'Der Mond ist im Mittel 384 000 km von der Erde entfernt. Ein Laserpuls läuft zu einem Reflektor auf dem Mond und zurück. Wie lange braucht er mit c = 300 000 km/s (auf eine Nachkommastelle gerundet)?',
    value: 2.6,
    unit: 's',
    kind: 'decimal',
    why: 'Der Gesamtweg beträgt 2 · 384 000 km = 768 000 km. Laufzeit t = 768 000 km / 300 000 km/s = 2,56 s ≈ 2,6 s.',
    fw: 'Solche Messungen mit Laser-Reflektoren (seit 1969) liefern den Mondabstand auf Millimeter genau.',
    eps: 0.05,
  }),
  val({
    key: c('sonne'),
    q: 'Die Sonne ist 150 Millionen km von der Erde entfernt. Wie viele Minuten braucht ihr Licht bis zur Erde (c = 300 000 km/s, auf eine Nachkommastelle gerundet)?',
    value: 8.3,
    unit: 'min',
    kind: 'decimal',
    why: 't = 150 000 000 km / 300 000 km/s = 500 s = 500/60 min ≈ 8,3 min.',
    fw: 'Wir sehen die Sonne also immer so, wie sie vor etwa 8 Minuten war.',
    eps: 0.05,
  }),
  val({
    key: c('brechzahl-wasser'),
    q: 'Wasser hat die Brechzahl n = 1,33. Berechne die Lichtgeschwindigkeit in Wasser aus v = c/n mit c = 300 000 km/s in der Einheit 10⁵ km/s (auf zwei Nachkommastellen gerundet).',
    value: 2.26,
    unit: '10⁵ km/s',
    kind: 'decimal',
    why: 'v = 300 000 km/s / 1,33 ≈ 225 600 km/s ≈ 2,26 · 10⁵ km/s.',
    fw: 'Foucault zeigte 1850, dass Licht in Wasser langsamer ist als in Luft, im Einklang mit der Wellentheorie.',
    eps: 0.02,
  }),
  val({
    key: c('brechzahl-glas'),
    q: 'In einem Glas breitet sich Licht mit 200 000 km/s aus. Wie groß ist die Brechzahl n = c/v (mit c = 300 000 km/s)?',
    value: 1.5,
    unit: '',
    kind: 'decimal',
    why: 'n = c/v = 300 000 km/s / 200 000 km/s = 1,5.',
    fw: 'Die Brechzahl gibt an, um welchen Faktor das Licht im Medium langsamer ist als im Vakuum.',
    eps: 0.01,
  }),
  eqs({
    key: c('gleichung-n'),
    q: 'In einem Stoff mit der Brechzahl n = 2 ist das Licht langsamer. Mit der Geschwindigkeit x in 10³ km/s gilt: 2 · x = 300. Löse die Gleichung nach x.',
    start: { ax: 2, b: 0, cx: 0, d: 300 },
    buttons: [
      { kind: 'div', n: 2 },
      { kind: 'mul', n: 2 },
      { kind: 'sub', n: 2 },
      { kind: 'add', n: 300 },
    ],
    ops: [{ kind: 'div', n: 2 }],
    x: 150,
    why: 'Teile beide Seiten durch 2: x = 300 : 2 = 150. Die Geschwindigkeit beträgt 150 000 km/s.',
    fw: 'Aus n·v = c folgt v = c/n.',
    instruction: 'Tippe die Umformung, bis x allein steht:',
  }),
  srt({
    key: c('chronologie'),
    q: 'Ordne die Verfahren zur Bestimmung der Lichtgeschwindigkeit zeitlich, das früheste zuerst.',
    inOrder: ['Römer: Jupitermond Io (1676)', 'Fizeau: Zahnrad (1849)', 'Foucault: Drehspiegel (1862)', 'Laser-Laufzeit zum Mond (ab 1969)'],
    why: 'Die Verfahren wurden immer genauer: Astronomie (1676), Zahnrad (1849), Drehspiegel (1862), Laser und Reflektoren auf dem Mond (1969).',
    fw: 'Heute ist c festgelegt, und die Länge wird aus der Laufzeit des Lichtes abgeleitet.',
  }),
  pm({
    key: c('verfahren-prinzip'),
    q: 'Ordne jedem Verfahren das Messprinzip zu.',
    pairs: [
      ['Römer', 'Zeitunterschied der Io-Verfinsterungen bei wechselnder Erdposition'],
      ['Fizeau', 'Zahnrad blockiert das zurückkehrende Licht bei passender Drehzahl'],
      ['Foucault', 'Drehspiegel lenkt das zurückkehrende Licht seitlich ab'],
      ['Laser-Entfernungsmessung', 'Laufzeit eines Pulses zu einem Reflektor und zurück'],
    ],
    why: 'Jedes Verfahren macht die winzige Laufzeit des Lichtes messbar, durch große Strecken oder schnelle Bewegung.',
    fw: 'Mit modernen Atomuhren lassen sich Laufzeiten von Pikosekunden messen.',
  }),
  pm({
    key: c('groessenordnungen'),
    q: 'Ordne jeder Strecke die Lichtlaufzeit zu.',
    pairs: [
      ['Erde – Mond (einfach)', 'etwa 1,3 s'],
      ['Sonne – Erde', 'etwa 8,3 min'],
      ['Sonne – Neptun', 'etwa 4 Stunden'],
      ['1 Lichtjahr', 'Strecke, die das Licht in einem Jahr zurücklegt'],
    ],
    why: '384 000 km / 300 000 km/s ≈ 1,3 s; 150 Mio. km → 500 s; Neptun ist etwa 4,5 Mrd. km von der Sonne entfernt, das sind etwa 4,2 h. Ein Lichtjahr sind etwa 9,5 · 10¹² km.',
    fw: 'Die Laufzeit des Lichtes bestimmt, wie aktuell Informationen über ferne Objekte sind.',
  }),
  ce({
    key: c('ursache-wirkung'),
    q: 'Ordne jeder Beobachtung die Folgerung zu.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Folgerung',
    pairs: [
      ['Io-Verfinsterungen kommen bei größerer Entfernung später', 'Licht braucht Zeit für den Weg'],
      ['Licht ist in Wasser langsamer als in Luft', 'Brechzahl von Wasser größer als 1'],
      ['Teilchen mit Masse erreichen c nicht', 'c ist Grenzgeschwindigkeit'],
      ['Gemessenes c unabhängig vom Bewegungszustand der Quelle', 'Konstanz von c im Vakuum'],
    ],
    why: 'Die Messungen zeigen eine endliche, konstante Lichtgeschwindigkeit, die in Medien kleiner ist. Sie bildet die Grundlage der Relativitätstheorie.',
    fw: 'Die Konstanz von c ist das zweite Postulat der Speziellen Relativitätstheorie.',
  }),
  cloze({
    key: c('luecke-brechzahl'),
    q: 'Ergänze die Definition der Brechzahl.',
    segments: ['Die Brechzahl eines Stoffes ist n = ', ', wobei v die Lichtgeschwindigkeit im ', ' ist.'],
    accepted: [['c/v', 'c : v', 'c durch v', 'c geteilt durch v', 'c / v'], ['Stoff', 'Medium', 'Material', 'Glas', 'Wasser', 'Stoff (Medium)']],
    solution: 'c/v; Stoff',
    why: 'n = c/v mit c im Vakuum. Weil v < c, ist n > 1.',
    fw: 'Je größer die Brechzahl, desto stärker wird das Licht beim Übergang in den Stoff zum Lot hin gebrochen.',
  }),
  slots({
    key: c('slots-fizeau'),
    q: 'Ordne beim Fizeau-Versuch den Teilen ihre Aufgabe zu.',
    items: ['Zahnrad', 'Spiegel', 'Lichtquelle', 'Prisma'],
    correctSlots: [0, 1],
    slotLabels: ['Unterbricht den Lichtstrahl in schneller Folge:', 'Wirft das Licht nach der langen Strecke zurück:'],
    solution: 'Zahnrad; Spiegel',
    why: 'Das Zahnrad zerlegt das Licht in kurze Pulse. Der ferne Spiegel schickt sie zurück. Wird das Rad so schnell gedreht, dass ein Zahn den zurückkehrenden Puls blockiert, kennt man die Laufzeit.',
    fw: 'Je größer die Entfernung zum Spiegel, desto geringer muss die Drehzahl für denselben Effekt sein.',
  }),
)

const lichtcGroups: Record<string, string> = {
  [c('mond')]: c('szenario-laufzeit'),
  [c('sonne')]: c('szenario-laufzeit'),
  [c('groessenordnungen')]: c('szenario-laufzeit'),
  [c('brechzahl-wasser')]: c('szenario-brechzahl'),
  [c('brechzahl-glas')]: c('szenario-brechzahl'),
  [c('gleichung-n')]: c('szenario-brechzahl'),
}

export const OSTEM_LICHTC: Topic['generate'] = withScenarioGroups(lichtcGroups, lichtc)

// ─── ph-erg-ostem-planck-experiment-led-methode ────────────────────────────────

const l = K('led')

const led: Topic['generate'] = mixedVariants(
  mc({
    key: l('prinzip'),
    q: 'Warum kann man mit der LED-Methode das Planck’sche Wirkungsquantum bestimmen?',
    right: 'Bei der Schwellenspannung gibt jedes Elektron die Energie e·U_S ab, und diese wird zu einem Photon mit h·f = h·c/λ: e·U_S = h·c/λ.',
    wrong: [
      'Die LED leuchtet bei jeder Spannung, nur die Helligkeit hängt von h ab.',
      'Die Schwellenspannung ist proportional zur Helligkeit der LED.',
      'Die LED wandelt Photonen in Strom um, die Spannung gibt direkt die Lichtleistung.',
    ],
    why: 'Erst bei einer bestimmten Mindestspannung (Schwellenspannung) beginnt die LED zu leuchten. Dann reicht die Energie e·U_S der Elektronen gerade aus, um Photonen der Energie h·f zu erzeugen. Mit f = c/λ folgt h = e·U_S·λ/c.',
    fw: 'Die Methode ist einfach, aber ungenau, weil die Schwellenspannung nicht scharf ablesbar ist.',
  }),
  ms({
    key: l('fehler'),
    q: 'Welche Fehlerquellen beeinflussen die LED-Methode?',
    right: [
      'Die Schwellenspannung lässt sich nicht scharf ablesen, weil die LED allmählich zu leuchten beginnt.',
      'Die Wellenlängenangabe des Herstellers ist ein Mittelwert, die LED strahlt ein Wellenlängenband ab.',
      'Der Spannungsabfall am Vorwiderstand oder an den Zuleitungen verfälscht die Messung.',
    ],
    wrong: [
      'Die Farbe des Gehäuses der LED.',
      'Die Länge des Messkabels, wenn der Strom null ist.',
      'Die Uhrzeit der Messung.',
    ],
    why: 'Der Übergang zwischen „dunkel“ und „leuchtet“ ist fließend. Die Wellenlänge ist nur eine Angabe für das Maximum, die tatsächliche Strahlung hat eine spektrale Breite. Zusätzlich fällt Spannung an den Zuleitungen ab.',
    fw: 'Mit mehreren LEDs und einer Ausgleichsgeraden lässt sich die Unsicherheit verringern.',
  }),
  mc({
    key: l('vergleich'),
    q: 'Wie unterscheidet sich die LED-Methode von der Gegenfeldmethode zum Photoeffekt?',
    right: 'Bei der LED wird elektrische Energie in Photonen umgewandelt, beim Photoeffekt Lichtenergie in kinetische Energie der Elektronen.',
    wrong: [
      'Beide Verfahren benötigen eine Fotozelle und ein Vakuum.',
      'Bei der LED-Methode misst man die Austrittsarbeit, beim Photoeffekt die Schwellenspannung.',
      'Beide Verfahren liefern genau denselben Messwert für die Lichtgeschwindigkeit.',
    ],
    why: 'Die LED ist die Umkehrung des Photoeffekts: Elektronen gewinnen im elektrischen Feld Energie e·U und geben sie als Photon ab. Beim Photoeffekt nimmt ein Elektron die Photonenenergie auf.',
    fw: 'Beide Verfahren liefern dasselbe h, wenn man sie sorgfältig auswertet.',
  }),
  val({
    key: l('h-rot'),
    q: 'Eine rote LED (λ = 630 nm) leuchtet ab U_S = 1,9 V. Berechne h = e·U_S·λ/c mit e = 1,6 · 10⁻¹⁹ C und c = 3,0 · 10⁸ m/s in der Einheit 10⁻³⁴ J·s (auf eine Nachkommastelle gerundet).',
    value: 6.4,
    unit: '10⁻³⁴ J·s',
    kind: 'decimal',
    why: 'h = 1,6 · 10⁻¹⁹ C · 1,9 V · 630 · 10⁻⁹ m / (3,0 · 10⁸ m/s) = 1,915 · 10⁻²⁵ / 3,0 · 10⁸ J·s ≈ 6,38 · 10⁻³⁴ J·s ≈ 6,4 · 10⁻³⁴ J·s.',
    fw: 'Der Literaturwert ist 6,63 · 10⁻³⁴ J·s. Die LED-Methode liegt meist wenige Prozent darunter.',
    eps: 0.05,
  }),
  val({
    key: l('h-gruen'),
    q: 'Eine grüne LED (λ = 565 nm) leuchtet ab U_S = 2,2 V. Berechne h = e·U_S·λ/c mit e = 1,6 · 10⁻¹⁹ C und c = 3,0 · 10⁸ m/s in der Einheit 10⁻³⁴ J·s (auf eine Nachkommastelle gerundet).',
    value: 6.6,
    unit: '10⁻³⁴ J·s',
    kind: 'decimal',
    why: 'h = 1,6 · 10⁻¹⁹ · 2,2 · 565 · 10⁻⁹ / (3,0 · 10⁸) J·s = 1,989 · 10⁻²⁵ / 3,0 · 10⁸ J·s ≈ 6,63 · 10⁻³⁴ J·s ≈ 6,6 · 10⁻³⁴ J·s.',
    fw: 'Die Rechnung nutzt die Beziehung f = c/λ. Mit λ = 565 nm ist f ≈ 5,3 · 10¹⁴ Hz.',
    eps: 0.05,
  }),
  val({
    key: l('photonenenergie'),
    q: 'Eine blaue LED strahlt bei λ = 470 nm. Berechne mit h·c = 1240 eV·nm die Photonenenergie in eV (auf zwei Nachkommastellen gerundet). Sie entspricht e·U_S.',
    value: 2.64,
    unit: 'eV',
    kind: 'decimal',
    why: 'E = h·c/λ = 1240 eV·nm / 470 nm ≈ 2,64 eV. Die Schwellenspannung liegt dann bei etwa 2,6 V.',
    fw: 'In der Einheit eV hat die Energie denselben Zahlenwert wie die Spannung in V.',
    eps: 0.02,
  }),
  val({
    key: l('abweichung'),
    q: 'Eine Messung mit der roten LED liefert h = 6,38 · 10⁻³⁴ J·s. Der Literaturwert beträgt 6,63 · 10⁻³⁴ J·s. Wie groß ist die relative Abweichung in Prozent (auf eine Nachkommastelle gerundet)?',
    value: 3.8,
    unit: '%',
    kind: 'decimal',
    why: 'Abweichung = (6,63 − 6,38) / 6,63 = 0,25 / 6,63 ≈ 0,0377 ≈ 3,8 %.',
    fw: 'Die relative Abweichung wird auf den Literaturwert bezogen. Sie gehört zu jeder Auswertung.',
    eps: 0.1,
  }),
  eqs({
    key: l('gleichung-lambda'),
    q: 'Die Schwellenspannung einer LED beträgt 2,0 V, die Photonenenergie also 2 eV. Es gilt h·c = 1240 eV·nm. Mit der Wellenlänge x in nm gilt: 2 · x = 1240. Löse die Gleichung nach x.',
    start: { ax: 2, b: 0, cx: 0, d: 1240 },
    buttons: [
      { kind: 'div', n: 2 },
      { kind: 'mul', n: 2 },
      { kind: 'sub', n: 2 },
      { kind: 'add', n: 1240 },
    ],
    ops: [{ kind: 'div', n: 2 }],
    x: 620,
    why: 'Teile beide Seiten durch 2: x = 1240 : 2 = 620. Die Wellenlänge beträgt 620 nm (orange).',
    fw: 'Aus E = h·c/λ folgt λ = h·c/E.',
    instruction: 'Tippe die Umformung, bis x allein steht:',
  }),
  draw({
    key: l('gerade'),
    q: 'In der Näherung U_S = 0,4 V je 10¹⁴ Hz geht die Gerade durch den Ursprung (x: f in 10¹⁴ Hz, y: U_S in V). Zeichne die Gerade als Strecke von (0 | 0) bis zum Punkt bei f = 5 · 10¹⁴ Hz.',
    xMax: 6,
    yMax: 4,
    objects: [seg('s0', 0, 0, 5, 2)],
    instruction: 'Zeichne die Strecke von (0 | 0) bis (5 | 2):',
    solution: 'Strecke (0|0)–(5|2)',
    why: 'Bei f = 5 · 10¹⁴ Hz ist U_S = 0,4 · 5 V = 2 V. Weil e·U_S = h·f, geht die Gerade durch den Ursprung, ihre Steigung ist h/e.',
    fw: 'In der Praxis verschiebt die Gerade sich durch den Spannungsabfall an der LED etwas vom Ursprung weg.',
  }),
  click({
    key: l('punkte'),
    q: 'Bei der LED-Methode gilt näherungsweise U_S = 0,4 V je 10¹⁴ Hz. Tippe im Diagramm (x: f in 10¹⁴ Hz, y: U_S in V) die Punkte für f = 5 · 10¹⁴ Hz und f = 10 · 10¹⁴ Hz an.',
    points: [
      { x: 5, y: 2 },
      { x: 10, y: 4 },
    ],
    xRange: [0, 11],
    yRange: [0, 5],
    cell: 30,
    instruction: 'Tippe die beiden Messpunkte an:',
    solution: '(5 | 2) und (10 | 4)',
    why: 'U_S = 0,4 V · 5 = 2 V und U_S = 0,4 V · 10 = 4 V. Eine UV-LED mit 10 · 10¹⁴ Hz (300 nm) hätte tatsächlich eine höhere Schwellenspannung.',
    fw: 'Je kürzer die Wellenlänge der LED, desto höher die Schwellenspannung.',
  }),
  pm({
    key: l('farben'),
    q: 'Ordne jeder LED-Farbe die typische Wellenlänge und Schwellenspannung zu.',
    pairs: [
      ['Rot', 'etwa 630 nm, etwa 1,9 V'],
      ['Grün', 'etwa 565 nm, etwa 2,2 V'],
      ['Blau', 'etwa 470 nm, etwa 2,6 V'],
      ['Infrarot', 'etwa 950 nm, etwa 1,3 V'],
    ],
    why: 'Je kürzer die Wellenlänge, desto größer die Photonenenergie und damit die Schwellenspannung. Infrarot hat die kleinste Energie.',
    fw: 'Die Werte sind typische Größenordnungen und schwanken je nach Bauart und Hersteller.',
  }),
  pm({
    key: l('auswertung'),
    q: 'Ordne jedem Merkmal der Auswertung seine Bedeutung zu.',
    pairs: [
      ['Steigung der U_S(f)-Geraden', 'h/e'],
      ['Photonenenergie', 'h·f = h·c/λ'],
      ['Schwellenspannung', 'Spannung, ab der die LED zu leuchten beginnt'],
      ['Mehrere LEDs verschiedener Farbe', 'ermöglichen eine Ausgleichsgerade'],
    ],
    why: 'Aus mehreren Messpunkten lässt sich die Gerade zeichnen. Ihre Steigung liefert h/e, mit e dann h.',
    fw: 'Die Auswertung als Gerade verringert den Einfluss einzelner Messfehler.',
  }),
  ce({
    key: l('ursache-wirkung'),
    q: 'Ordne jeder Änderung die Wirkung auf die Schwellenspannung zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    pairs: [
      ['LED mit kürzerer Wellenlänge verwenden', 'Schwellenspannung steigt'],
      ['LED mit längerer Wellenlänge verwenden', 'Schwellenspannung sinkt'],
      ['Helligkeit durch größeren Strom erhöhen', 'Schwellenspannung bleibt (näherungsweise) gleich'],
      ['Zusätzlicher Spannungsabfall am Vorwiderstand', 'Messwert wird verfälscht'],
    ],
    why: 'e·U_S = h·c/λ: Kleinere Wellenlänge heißt größere Photonenenergie. Die Helligkeit ändert nur die Zahl der Photonen, nicht ihre Energie.',
    fw: 'Das ist dieselbe Aussage wie beim Photoeffekt: Die Energie hängt von der Frequenz, nicht von der Intensität ab.',
  }),
  cloze({
    key: l('luecke-energie'),
    q: 'Ergänze die Energiebilanz der LED.',
    segments: ['Bei der Schwellenspannung gilt e·U_S = ', ', also ist die Elektronenenergie gleich der Energie eines ', '.'],
    accepted: [['h·f', 'h*f', 'h f', 'hf', 'h · f', 'h·c/λ', 'h c / λ'], ['Photons', 'Lichtquants', 'Photon', 'Quants']],
    solution: 'h·f; Photons',
    why: 'Ein Elektron, das die Spannung U_S durchläuft, gewinnt e·U_S und gibt sie als Photon der Energie h·f ab.',
    fw: 'Die Methode macht die Energieportionen des Lichtes direkt sichtbar.',
  }),
  srt({
    key: l('sort-ablauf'),
    q: 'Bringe die Schritte der LED-Methode in die richtige Reihenfolge.',
    inOrder: [
      'LED mit Vorwiderstand und regelbarer Spannungsquelle aufbauen',
      'Spannung langsam erhöhen, bis die LED gerade zu leuchten beginnt',
      'Schwellenspannung U_S ablesen und Wellenlänge notieren',
      'Mit mehreren Farben wiederholen und h aus e·U_S·λ/c berechnen',
    ],
    why: 'Zuerst baut man die Schaltung, dann sucht man den Beginn des Leuchtens, liest U_S ab und wiederholt mit anderen Farben, damit man mitteln kann.',
    fw: 'Abgedunkelte Umgebung erleichtert das Erkennen des ersten Leuchtens.',
  }),
)

const ledGroups: Record<string, string> = {
  [l('h-rot')]: l('szenario-rechnung'),
  [l('h-gruen')]: l('szenario-rechnung'),
  [l('gerade')]: l('szenario-gerade'),
  [l('punkte')]: l('szenario-gerade'),
  [l('abweichung')]: l('szenario-rechnung'),
}

export const OSTEM_LED: Topic['generate'] = withScenarioGroups(ledGroups, led)

// ─── ph-erg-ostem-quantenobjekte-wellenfunktion-machzehnder ────────────────────

const q = K('mz')

const mz: Topic['generate'] = mixedVariants(
  mc({
    key: q('betragsquadrat'),
    q: 'Was bedeutet das Betragsquadrat |ψ|² der Wellenfunktion?',
    right: 'Es gibt die Wahrscheinlichkeit an, das Quantenobjekt bei einer Messung am betreffenden Ort anzutreffen.',
    wrong: [
      'Es gibt die Masse des Quantenobjekts an diesem Ort an.',
      'Es gibt die Geschwindigkeit des Quantenobjekts an diesem Ort an.',
      'Es gibt die Lautstärke des Quantenobjekts an diesem Ort an.',
    ],
    why: 'Nach Max Born ist |ψ|² die Aufenthaltswahrscheinlichkeitsdichte. Über alle Orte summiert ergibt sie 1: Das Objekt wird irgendwo gefunden. Die Wellenfunktion selbst ist keine direkt messbare Größe.',
    fw: 'Die Born’sche Wahrscheinlichkeitsdeutung ist Grundlage der Quantenmechanik.',
  }),
  mc({
    key: q('interferenz-einzelphoton'),
    q: 'Einzelne Photonen laufen nacheinander durch ein Mach-Zehnder-Interferometer, ohne dass man erfährt, welchen Weg sie nehmen. Was zeigt sich nach vielen Photonen?',
    right: 'Ein Interferenzmuster: An einem Detektor kommen (bei gleichen Armen) alle Photonen an, am anderen keines.',
    wrong: [
      'Beide Detektoren zählen gleich viele Photonen, weil jedes Photon genau einen Weg nimmt.',
      'Es gibt kein Muster, jedes Photon wird zufällig verteilt.',
      'Das Muster entsteht nur, wenn viele Photonen gleichzeitig durch das Gerät laufen.',
    ],
    why: 'Auch einzelne Photonen interferieren mit sich selbst. Die Wellenfunktion läuft über beide Arme. Am zweiten Strahlteiler überlagern sich die Anteile, so dass sie sich an einem Ausgang verstärken und am anderen auslöschen.',
    fw: 'Das Experiment zeigt, dass Interferenz keine Eigenschaft vieler Teilchen ist, sondern des einzelnen Quantenobjekts.',
  }),
  mc({
    key: q('messproblem'),
    q: 'Was meint man mit dem Messproblem der Quantenmechanik?',
    right: 'Offen ist, wie aus der Überlagerung mehrerer Möglichkeiten bei einer Messung genau ein Ergebnis wird.',
    wrong: [
      'Dass Messgeräte in der Quantenphysik immer ungenau sind.',
      'Dass sich Quantenobjekte nicht messen lassen.',
      'Dass die Messung länger dauert als in der klassischen Physik.',
    ],
    why: 'Die Schrödinger-Gleichung beschreibt eine kontinuierliche Entwicklung der Wellenfunktion, die Messung liefert aber ein bestimmtes Ergebnis. Die Kopenhagener Deutung spricht vom Kollaps der Wellenfunktion. Andere Deutungen wie die Viele-Welten-Interpretation geben andere Antworten.',
    fw: 'Das Messproblem ist bis heute Gegenstand physikalischer und philosophischer Debatten.',
  }),
  ms({
    key: q('delayed-choice'),
    q: 'Welche Aussagen zum Delayed-Choice-Experiment sind richtig?',
    right: [
      'Der zweite Strahlteiler wird erst eingefügt oder entfernt, nachdem das Photon den ersten passiert hat.',
      'Mit zweitem Strahlteiler zeigt sich Interferenz, ohne ihn ein Welcher-Weg-Ergebnis.',
      'Das Ergebnis passt zur Komplementarität: Wellen- und Teilchenbild schließen sich je Messanordnung gegenseitig aus.',
    ],
    wrong: [
      'Das Photon schickt eine Nachricht in die Vergangenheit und ändert dadurch seinen früheren Weg.',
      'Das Experiment widerlegt die Quantentheorie.',
      'Es zeigt, dass Photonen schneller als das Licht sind.',
    ],
    why: 'Die Wahl der Messanordnung entscheidet, ob Interferenz oder Weginformation beobachtet wird. Es ist keine Signalübertragung nötig: Man deutet das Ergebnis als Eigenschaft der Gesamtanordnung, nicht als Entscheidung des Photons im Vorhinein.',
    fw: 'Wheeler schlug das Experiment 1978 vor, es wurde seither mehrfach verwirklicht.',
  }),
  ms({
    key: q('deutung'),
    q: 'Welche Aussagen zur Kopenhagener Deutung sind richtig?',
    right: [
      'Die Wellenfunktion beschreibt Wahrscheinlichkeiten für Messergebnisse.',
      'Eigenschaften wie der Ort sind vor der Messung im Allgemeinen nicht festgelegt.',
      'Bei der Messung wird ein bestimmtes Ergebnis mit der vorhergesagten Wahrscheinlichkeit gefunden.',
    ],
    wrong: [
      'Quantenobjekte haben stets einen festen Ort, der nur unbekannt ist.',
      'Jede Messung liefert ein vorhersagbares Ergebnis, es gibt keinen Zufall.',
      'Die Wellenfunktion ist ein reales materielles Feld, das mit Geräten direkt messbar ist.',
    ],
    why: 'Die Quantenmechanik macht im Allgemeinen nur statistische Vorhersagen. Das Ergebnis einer Einzelmessung ist zufällig, die Häufigkeiten stimmen aber mit |ψ|² überein.',
    fw: 'Die Deutung wurde vor allem von Bohr und Heisenberg geprägt. Einstein lehnte den fundamentalen Zufall ab.',
  }),
  val({
    key: q('amplitude'),
    q: 'Die Wellenfunktion eines Photons hat am Ort A die Amplitude ψ = 0,6 (normiert). Mit welcher Wahrscheinlichkeit wird das Photon bei einer Ortsmessung dort nachgewiesen (in Prozent)?',
    value: 36,
    unit: '%',
    kind: 'integer',
    why: 'P = |ψ|² = 0,6² = 0,36 = 36 %.',
    fw: 'Die Gesamtwahrscheinlichkeit über alle möglichen Orte ist 100 %.',
  }),
  val({
    key: q('komplement'),
    q: 'Ein Photon kann an zwei Orten A und B nachgewiesen werden, sonst nirgends. Am Ort A beträgt die Wahrscheinlichkeit 36 %. Wie groß ist sie am Ort B?',
    value: 64,
    unit: '%',
    kind: 'integer',
    why: 'Die Wahrscheinlichkeiten ergeben zusammen 100 %: 100 % − 36 % = 64 %. Die Amplitude beträgt dann √0,64 = 0,8.',
    fw: 'Diese Bedingung nennt man Normierung der Wellenfunktion.',
  }),
  val({
    key: q('arm-blockiert'),
    q: 'In einem Mach-Zehnder-Interferometer mit zwei 50:50-Strahlteilern wird ein Arm blockiert. Mit welcher Wahrscheinlichkeit erreicht ein einzelnes Photon den Detektor D1 (in Prozent)? Es gilt: 50 % laufen im offenen Arm, davon gehen am zweiten Strahlteiler je die Hälfte zu D1 und D2.',
    value: 25,
    unit: '%',
    kind: 'integer',
    why: 'Mit 50 % kommt das Photon in den offenen Arm, am zweiten Strahlteiler geht es zur Hälfte zu D1: 50 % · 50 % = 25 %. Ebenso 25 % für D2, die restlichen 50 % werden im blockierten Arm absorbiert.',
    fw: 'Ohne Blockade käme das Photon bei gleich langen Armen sicher an einem Detektor an: Der Weg über den blockierten Arm beseitigt die Interferenz.',
  }),
  val({
    key: q('zaehlrate'),
    q: 'Es werden 800 Photonen nacheinander in das Interferometer geschickt, ein Arm ist blockiert (je 25 % für D1 und D2). Wie viele Photonen erwartet man am Detektor D1?',
    value: 200,
    unit: '',
    kind: 'integer',
    why: '25 % von 800 sind 0,25 · 800 = 200. Wegen des Zufalls schwankt die tatsächliche Zahl um diesen Erwartungswert.',
    fw: 'Quantenmechanik liefert Wahrscheinlichkeiten. Die Häufigkeiten bei vielen Photonen stimmen mit den vorhergesagten Werten überein.',
  }),
  ce({
    key: q('ursache-wirkung'),
    q: 'Ordne jeder Versuchsanordnung die Beobachtung zu.',
    leftTitle: 'Anordnung',
    rightTitle: 'Beobachtung',
    pairs: [
      ['Zwei Strahlteiler, beide Arme offen', 'Interferenz: ein Detektor zählt alles'],
      ['Zweiter Strahlteiler entfernt', 'Welcher-Weg-Information, beide Detektoren je 50 %'],
      ['Ein Arm blockiert', 'keine Interferenz, 25 % je Detektor'],
      ['Detektor im Arm, der den Weg verrät', 'Interferenzmuster verschwindet'],
    ],
    why: 'Interferenz ist nur zu sehen, wenn das System nicht erfährt oder verrät, welchen Weg das Photon nahm. Jede Weginformation zerstört sie.',
    fw: 'Komplementarität nach Bohr: Wellen- und Teilchenverhalten ergänzen sich, treten aber nie in derselben Messung gleichzeitig auf.',
  }),
  ce({
    key: q('begriffe-folge'),
    q: 'Ordne jeder Aussage der Quantentheorie die Folge zu.',
    leftTitle: 'Aussage',
    rightTitle: 'Folge',
    pairs: [
      ['Wellenfunktion ist eine Überlagerung', 'mehrere Messergebnisse sind möglich'],
      ['|ψ|² ist die Wahrscheinlichkeit', 'Einzelergebnisse sind zufällig, Häufigkeiten vorhersagbar'],
      ['Weginformation liegt vor', 'keine Interferenz'],
      ['Messung am Ort', 'ein bestimmtes Ergebnis wird gefunden'],
    ],
    why: 'Die Quantentheorie sagt Wahrscheinlichkeiten voraus. Beobachtet man den Weg, verschwindet die Überlagerung. Eine Messung liefert ein bestimmtes Ergebnis.',
    fw: 'Diese Eigenschaften unterscheiden Quantenobjekte von klassischen Teilchen und klassischen Wellen.',
  }),
  pm({
    key: q('experimente'),
    q: 'Ordne jedem Experiment seine Kernaussage zu.',
    pairs: [
      ['Doppelspalt mit einzelnen Elektronen', 'Interferenzmuster baut sich Punkt für Punkt auf'],
      ['Mach-Zehnder mit Einzelphotonen', 'Interferenz mit sich selbst, Wegwahl zerstört sie'],
      ['Delayed Choice', 'spätere Wahl der Messanordnung entscheidet über Interferenz'],
      ['Photoeffekt', 'Licht überträgt Energie in Portionen'],
    ],
    why: 'Alle Experimente zeigen Wesenszüge von Quantenobjekten: Wellen- und Teilcheneigenschaften, Wahrscheinlichkeit und Komplementarität.',
    fw: 'Der Doppelspaltversuch mit Elektronen wurde 1961 von Jönsson, mit Einzelelektronen 1976 gezeigt.',
  }),
  pm({
    key: q('bauteile'),
    q: 'Ordne jedem Bauteil im Mach-Zehnder-Interferometer seine Aufgabe zu.',
    pairs: [
      ['Strahlteiler 1', 'teilt die Wellenfunktion auf zwei Arme'],
      ['Spiegel', 'lenkt die Teilstrahlen zum zweiten Strahlteiler'],
      ['Strahlteiler 2', 'überlagert die beiden Teilstrahlen'],
      ['Detektoren D1 und D2', 'weisen einzelne Photonen nach'],
    ],
    why: 'Die beiden Strahlteiler bilden mit den Spiegeln eine Raute. Die Überlagerung am zweiten Strahlteiler entscheidet über die Verteilung auf D1 und D2.',
    fw: 'Das Mach-Zehnder-Interferometer wird auch in der Telekommunikation als optischer Modulator eingesetzt.',
  }),
  slots({
    key: q('slots-bauteile'),
    q: 'Ordne den Aufgaben die Bauteile des Mach-Zehnder-Interferometers zu.',
    items: ['Strahlteiler', 'Spiegel', 'Detektor', 'Gitter'],
    correctSlots: [0, 1, 2],
    slotLabels: ['Teilt und überlagert die Teilstrahlen:', 'Lenkt die Arme um:', 'Weist einzelne Photonen nach:'],
    solution: 'Strahlteiler; Spiegel; Detektor',
    why: 'Die Strahlteiler teilen und überlagern. Spiegel führen die Teilstrahlen zusammen. Detektoren registrieren einzelne Photonen. Ein Gitter wird im Mach-Zehnder-Aufbau nicht benötigt.',
    fw: 'Einzelphotonendetektoren sind empfindlich genug, um einzelne Lichtquanten zu zählen.',
  }),
  srt({
    key: q('sort-weg'),
    q: 'Bringe die Stationen eines Photons im Mach-Zehnder-Interferometer in die richtige Reihenfolge.',
    inOrder: ['Photon trifft auf den ersten Strahlteiler', 'Wellenfunktion läuft über beide Arme', 'Beide Teile überlagern sich am zweiten Strahlteiler', 'Ein Detektor registriert das Photon'],
    why: 'Der erste Strahlteiler erzeugt die Überlagerung, dann laufen beide Anteile über die Arme. Am zweiten Strahlteiler interferieren sie, und der Nachweis liefert genau ein Ergebnis.',
    fw: 'Beschrieben wird das ganze Geschehen durch eine Wellenfunktion, der Nachweis erfolgt als einzelnes, punktförmiges Ereignis.',
  }),
  cloze({
    key: q('luecke-born'),
    q: 'Ergänze die Born’sche Wahrscheinlichkeitsdeutung.',
    segments: ['Das Betragsquadrat der ', ' gibt die ', ' an, das Quantenobjekt an einem Ort nachzuweisen.'],
    accepted: [['Wellenfunktion', 'Wellenfunktion ψ', 'ψ-Funktion', 'Psi-Funktion'], ['Wahrscheinlichkeit', 'Aufenthaltswahrscheinlichkeit', 'Wahrscheinlichkeitsdichte']],
    solution: 'Wellenfunktion; Wahrscheinlichkeit',
    why: '|ψ|² ist die Wahrscheinlichkeitsdichte, ein Quantenobjekt bei einer Messung an einem bestimmten Ort zu finden.',
    fw: 'Max Born erhielt 1954 den Nobelpreis für diese statistische Deutung.',
  }),
  cloze({
    key: q('luecke-komplementaer'),
    q: 'Ergänze die Komplementarität.',
    segments: ['Welcher-Weg-Information und ', ' schließen sich in derselben Messanordnung gegenseitig aus.'],
    accepted: [['Interferenz', 'Interferenzmuster', 'Überlagerung']],
    solution: 'Interferenz',
    why: 'Kennt man den Weg, entfällt die Interferenz. Interferenz ist nur sichtbar, wenn der Weg unbestimmt bleibt.',
    fw: 'Die Komplementarität formulierte Niels Bohr 1927.',
  }),
)

const mzGroups: Record<string, string> = {
  [q('amplitude')]: q('szenario-wahrscheinlichkeit'),
  [q('komplement')]: q('szenario-wahrscheinlichkeit'),
  [q('arm-blockiert')]: q('szenario-blockade'),
  [q('zaehlrate')]: q('szenario-blockade'),
}

export const OSTEM_MACHZEHNDER: Topic['generate'] = withScenarioGroups(mzGroups, mz)
