/**
 * Physik-Ergaenzungspool, Gruppe Schall, Teil 2 (Themen 4 bis 6):
 *   - ph-erg-schall-schallausbreitung    (Niveau rs)
 *   - ph-erg-schall-schallgeschwindigkeit (Niveau rs)
 *   - ph-erg-schall-hoerbereiche-laerm   (Niveau rs, mitnutzbar fuer hs)
 *
 * Alle Aufgaben handgeschrieben (eigene Formulierungen). dedupeKey: `ph:erg:schall:<slug>:<fakt>`.
 * Stoffwerte (Schallgeschwindigkeit, Pegel) sind Naeherungswerte und stehen, wo sie gebraucht werden,
 * in der Aufgabe selbst ("in dieser Aufgabe gilt").
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { cdSamplesFromFunction, cdVariant, swVariant } from './physikErgWidgetKit'
import { K, ce, click, cloze, mc, ms, nl, pm, srt, val, withScenarioGroups } from './physikErgSchallKit'

// ─── ph-erg-schall-schallausbreitung ───────────────────────────────────────────

const a = K('ausbreitung')

const ausbreitung: Topic['generate'] = mixedVariants(
  mc({
    key: a('vakuum'),
    q: 'Zwei Astronauten stehen außerhalb ihrer Raumstation im Weltraum zwei Meter voneinander entfernt. Sie rufen sich ohne Funk laut etwas zu. Warum hören sie einander nicht?',
    right: 'Im luftleeren Raum gibt es keine Teilchen, die den Schall weitergeben können.',
    wrong: [
      'Im Weltraum ist es so kalt, dass der Schall sofort gefriert.',
      'Der Schall ist im Weltraum so langsam, dass er nie ankommt.',
      'Die Raumanzüge verschlucken den Schall vollständig.',
    ],
    why: 'Schall ist eine Schwingung von Teilchen, die ihre Bewegung an Nachbarteilchen weitergeben. Im Vakuum gibt es keine Teilchen, die schwingen könnten. Deshalb breitet sich dort kein Schall aus. Licht und Funkwellen brauchen dagegen keinen Stoff.',
    fw: 'Schall braucht ein Medium, also Luft, Wasser oder einen festen Körper. Das lässt sich im Versuch zeigen: Eine Klingel unter einer Glasglocke wird leiser, wenn man die Luft herauspumpt.',
  }),
  pm({
    key: a('medien-beispiele'),
    q: 'Schall kann sich in verschiedenen Stoffen ausbreiten. Ordne jedem Stoff das passende Beispiel zu.',
    pairs: [
      ['Luft', 'Man hört eine Unterhaltung im Nachbarraum bei offener Tür.'],
      ['Wasser', 'Ein Taucher hört einen Schiffsmotor aus großer Entfernung.'],
      ['Eisenbahnschiene aus Stahl', 'Man hört einen Zug mit dem Ohr an der Schiene früher als in der Luft.'],
      ['Vakuum', 'Auch laute Klingeln sind nicht zu hören.'],
    ],
    why: 'In Luft, Wasser und Stahl pflanzt sich Schall fort, in festen Stoffen und Wasser sogar schneller als in Luft. Im Vakuum fehlt jede Möglichkeit zur Weitergabe, deshalb bleibt es dort still.',
    fw: 'Schall breitet sich in Gasen, Flüssigkeiten und festen Körpern aus. Je enger die Teilchen gekoppelt sind, desto leichter geben sie die Schwingung weiter.',
  }),
  swVariant({
    key: a('stoppuhr-echo'),
    question: 'Du stehst weit entfernt vor einer glatten Felswand und rufst laut. Miss mit der Stoppuhr, wie viel Zeit zwischen deinem Ruf und dem Echo vergeht.',
    mode: 'measure',
    duration: 2,
    animation: { kind: 'signal', labels: ['Ruf', 'Echo'] },
    instruction: 'Starte die Stoppuhr beim Ruf und stoppe sie, wenn das Echo zu hören ist:',
    solution: '2 s (±0,3 s)',
    explanation:
      'Zwischen Ruf und Echo vergehen 2 s. Der Schall läuft zur Wand und zurück. Mit 340 m/s legt er in 2 s insgesamt 680 m zurück, die Wand ist also nur die Hälfte entfernt, nämlich 340 m.',
    fw: 'Beim Echo gehört die gemessene Zeit zu Hin- und Rückweg. Deshalb teilt man den zurückgelegten Weg durch zwei, um den Abstand zur Wand zu erhalten.',
  }),
  val({
    key: a('echo-felswand'),
    q: 'Du rufst vor einer Felswand. Nach 1,2 s hörst du das Echo. Schall legt in Luft 340 m in einer Sekunde zurück. Wie weit ist die Felswand entfernt?',
    value: 204,
    unit: 'm',
    kind: 'integer',
    why: 'In 1,2 s legt der Schall 340 m/s · 1,2 s = 408 m zurück. Das ist Hin- und Rückweg. Die Wand ist also nur die Hälfte entfernt: 408 m : 2 = 204 m.',
    fw: 'Beim Echo läuft der Schall zur Wand und wieder zurück. Die gemessene Zeit gehört deshalb zum doppelten Abstand.',
  }),
  val({
    key: a('echolot-tiefe'),
    q: 'Ein Echolot sendet einen Ultraschallimpuls senkrecht nach unten. Das Echo vom Boden kommt nach 0,4 s zurück. In dieser Aufgabe gilt für Schall im Wasser v = 1 500 m/s. Wie tief ist das Wasser?',
    value: 300,
    unit: 'm',
    kind: 'integer',
    why: 'Der Impuls legt in 0,4 s 1 500 m/s · 0,4 s = 600 m zurück, das ist der Weg hinab und wieder herauf. Die Wassertiefe ist die Hälfte davon: 300 m.',
    fw: 'Ein Echolot misst die Laufzeit eines Schallimpulses bis zum Meeresboden und zurück. Weil die Schallgeschwindigkeit im Wasser bekannt ist, lässt sich daraus die Tiefe berechnen.',
  }),
  val({
    key: a('echo-mindestabstand'),
    q: 'Das Ohr kann einen Ruf und sein Echo getrennt wahrnehmen, wenn mindestens 0,1 s dazwischen liegen. Der Schall legt in Luft 340 m pro Sekunde zurück. Wie weit muss eine schallhart reflektierende Wand mindestens entfernt sein?',
    value: 17,
    unit: 'm',
    kind: 'integer',
    why: 'In 0,1 s legt der Schall 340 m/s · 0,1 s = 34 m zurück. Das ist der Hin- und Rückweg. Die Wand muss also mindestens 34 m : 2 = 17 m entfernt sein.',
    fw: 'In kleinen Räumen folgt das Echo so schnell, dass es mit dem Ruf verschmilzt und man es als Nachhall hört. Ein deutlich getrenntes Echo gibt es erst bei größeren Abständen.',
  }),
  val({
    key: a('echo-zeit'),
    q: 'Ein Rufer steht 51 m von einer Hauswand entfernt. Nach wie vielen Sekunden hört er sein Echo? (In Luft legt der Schall 340 m pro Sekunde zurück.)',
    value: 0.3,
    unit: 's',
    kind: 'decimal',
    eps: 0.01,
    why: 'Der Schall muss 51 m hin und 51 m zurück laufen, insgesamt 102 m. Dafür braucht er 102 m : 340 m/s = 0,3 s.',
    fw: 'Aus der Laufzeit des Schalls und seiner Geschwindigkeit ergibt sich die zurückgelegte Strecke. Beim Echo muss man den Hin- und Rückweg beachten.',
  }),
  ce({
    key: a('raumakustik'),
    q: 'Räume klingen je nach Einrichtung sehr verschieden. Ordne jeder Einrichtung die Wirkung auf den Schall zu.',
    leftTitle: 'Einrichtung',
    rightTitle: 'Wirkung',
    pairs: [
      ['Teppich und schwere Vorhänge', 'Der Nachhall nimmt ab.'],
      ['kahle Wände aus Fliesen und Beton', 'Der Raum hallt stark.'],
      ['Schaumstoffplatten im Tonstudio', 'Reflexionen fehlen, der Raum klingt trocken.'],
      ['gewölbte Reflektorwand im Konzertsaal', 'Der Schall wird gleichmäßig im Saal verteilt.'],
    ],
    why: 'Weiche, poröse Stoffe absorbieren Schall und verringern den Nachhall. Harte glatte Flächen reflektieren ihn und lassen den Raum hallen. Gewölbte Reflektoren lenken den Schall gezielt zum Publikum.',
    fw: 'Die Akustik eines Raumes hängt davon ab, wie Wände, Boden und Möbel den Schall zurückwerfen oder aufnehmen. Konzertsäle und Studios werden gezielt dafür gebaut.',
  }),
  cloze({
    key: a('luecke-reflexion-absorption'),
    q: 'Ergänze die Sätze über Reflexion und Absorption.',
    segments: [
      'Trifft Schall auf eine glatte, harte Wand, so wird er größtenteils ',
      '. Weiche Stoffe wie Wolle oder Schaumstoff ',
      ' den Schall dagegen zum großen Teil.',
    ],
    accepted: [
      ['reflektiert', 'zurückgeworfen'],
      ['absorbieren', 'verschlucken', 'schlucken', 'dämpfen'],
    ],
    solution: 'reflektiert; absorbieren',
    why: 'An harten, glatten Flächen wird Schall zurückgeworfen: Er wird reflektiert. Weiche, poröse Stoffe nehmen die Schallenergie auf und wandeln sie in Wärme um. Sie absorbieren den Schall.',
    fw: 'Trifft Schall auf ein Hindernis, teilt er sich je nach Material auf verschiedene Wege auf. Harte, glatte Flächen verhalten sich dabei ganz anders als weiche, poröse.',
  }),
  mc({
    key: a('beugung-ecke'),
    q: 'Hinter einer Hausecke hörst du ein Gespräch, siehst die Sprechenden aber nicht. Wie lässt sich das erklären?',
    right: 'Schall hat Wellenlängen von einigen Zentimetern bis Metern und wird an Kanten gebeugt, Licht hat viel kleinere Wellenlängen.',
    wrong: [
      'Der Schall ist viel schneller als das Licht und holt die Sprechenden daher ein.',
      'Schall besteht aus kleinen Teilchen, die um die Ecke fliegen.',
      'Die Ohren nehmen auch Licht auf und können so um die Ecke schauen.',
    ],
    why: 'Wellen werden an Kanten gebeugt, wenn ihre Wellenlänge nicht klein gegen die Größe der Öffnung oder des Hindernisses ist. Schall hat große Wellenlängen und läuft um die Ecke. Sichtbares Licht hat Wellenlängen von weniger als einem Tausendstel Millimeter und wirft scharfe Schatten.',
    fw: 'Beugung nennt man das Eindringen einer Welle in den Schattenraum hinter einem Hindernis. Sie tritt umso stärker auf, je größer die Wellenlänge ist.',
  }),
  ms({
    key: a('laengswelle'),
    q: 'Welche Aussagen über die Ausbreitung von Schall in Luft stimmen?',
    right: [
      'Schall breitet sich als Längswelle mit Verdichtungen und Verdünnungen der Luft aus.',
      'Die Luftteilchen schwingen nur um ihre Ruhelage hin und her.',
      'Zur Ausbreitung braucht Schall einen Stoff, in dem er sich fortpflanzen kann.',
    ],
    wrong: [
      'Die Luftteilchen wandern vom Sprecher bis zum Ohr.',
      'Im Vakuum breitet sich Schall langsamer aus als in Luft.',
    ],
    why: 'In einer Schallwelle schwingen die Teilchen in Ausbreitungsrichtung hin und her und erzeugen Zonen höherer und niedrigerer Dichte. Die Teilchen wandern dabei nicht mit, nur die Schwingung wird weitergegeben. Ohne Stoff gibt es keine Ausbreitung.',
    fw: 'Bei einer Längswelle schwingen die Teilchen in Richtung der Ausbreitung, bei einer Querwelle senkrecht dazu. Schall in Gasen und Flüssigkeiten ist immer eine Längswelle.',
  }),
  click({
    key: a('interferenz-ausloeschung'),
    q: 'Zwei Schallwellen treffen am Ohr zusammen. Welle A hat zu den Zeiten 1 ms, 2 ms und 3 ms die Auslenkungen +2, +1 und −1 (in willkürlichen Einheiten, markiert). Welle B ist genau gegenphasig, hat also zu denselben Zeiten die Auslenkungen −2, −1 und +1. Zeit waagerecht, Auslenkung senkrecht. Welche Auslenkungen hat die Summe der beiden Wellen zu den drei Zeiten?',
    points: [
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 3, y: 0 },
    ],
    markers: [
      { x: 1, y: 2, label: 'A' },
      { x: 2, y: 1, label: 'A' },
      { x: 3, y: -1, label: 'A' },
    ],
    xRange: [0, 4],
    yRange: [-3, 3],
    cell: 36,
    instruction: 'Tippe die drei Punkte der Summe an:',
    solution: 'Punkte (1 | 0), (2 | 0), (3 | 0)',
    why: 'Die Auslenkungen werden addiert: 2 + (−2) = 0, 1 + (−1) = 0 und −1 + 1 = 0. Gegenphasige Wellen gleicher Stärke löschen sich vollständig aus. Es entsteht Stille.',
    fw: 'Überlagern sich zwei Wellen, addieren sich ihre Auslenkungen an jedem Ort und zu jeder Zeit. Diese Überlagerung heißt Interferenz.',
  }),
  click({
    key: a('interferenz-verstaerkung'),
    q: 'Zwei gleiche Schallwellen A und B schwingen gleichphasig. Jede hat zu den Zeiten 1 ms, 2 ms und 3 ms die Auslenkungen +1, +2 und +1 (in willkürlichen Einheiten, Welle A markiert). Zeit waagerecht, Auslenkung senkrecht. Welche Auslenkungen hat die Summe zu den drei Zeiten?',
    points: [
      { x: 1, y: 2 },
      { x: 2, y: 4 },
      { x: 3, y: 2 },
    ],
    markers: [
      { x: 1, y: 1, label: 'A' },
      { x: 2, y: 2, label: 'A' },
      { x: 3, y: 1, label: 'A' },
    ],
    xRange: [0, 4],
    yRange: [0, 5],
    cell: 36,
    instruction: 'Tippe die drei Punkte der Summe an:',
    solution: 'Punkte (1 | 2), (2 | 4), (3 | 2)',
    why: 'Die Auslenkungen werden zu jeder Zeit addiert: 1 + 1 = 2, 2 + 2 = 4 und 1 + 1 = 2. Gleichphasige Wellen verstärken sich: Die Summe hat die doppelte Amplitude, der Ton klingt lauter.',
    fw: 'Bei der Überlagerung kommt es auf die Phase an. Gleichphasige Wellen verstärken sich, gegenphasige schwächen sich ab oder löschen sich aus.',
  }),
  mc({
    key: a('antischall'),
    q: 'Kopfhörer mit aktiver Geräuschunterdrückung dämpfen Lärm von außen auch ohne dicke Polster. Wie funktioniert das?',
    right: 'Ein Mikrofon misst den Lärm, der Lautsprecher sendet eine gegenphasige Welle, sodass sich beide weitgehend auslöschen.',
    wrong: [
      'Der Lautsprecher spielt den Lärm doppelt so laut ab, damit das Gehirn ihn ausblendet.',
      'Die Kopfhörer pumpen die Luft aus dem Gehörgang.',
      'Der Lautsprecher sendet sehr hohe Töne, die jeden Lärm übertönen.',
    ],
    why: 'Das Mikrofon erfasst den störenden Schall. Der Lautsprecher erzeugt dazu einen Gegenschall mit umgekehrter Auslenkung. Beide Wellen überlagern sich und löschen sich weitgehend aus. Das klappt besonders gut bei gleichmäßigem, tiefem Lärm wie einem Motorbrummen.',
    fw: 'Zwei gegenphasige Wellen gleicher Stärke löschen sich durch Interferenz aus. Ein solcher Gegenschall heißt auch Antischall. Er muss sehr genau zum Störschall passen.',
  }),
  srt({
    key: a('sort-echolot'),
    q: 'Ein Echolot misst die Wassertiefe. Bringe die Schritte in die richtige Reihenfolge. Beginne mit dem ersten Schritt.',
    inOrder: [
      'Der Sender schickt einen kurzen Ultraschallimpuls nach unten.',
      'Der Impuls trifft den Meeresboden und wird reflektiert.',
      'Der Empfänger registriert das Echo.',
      'Aus der Laufzeit wird die Tiefe berechnet.',
    ],
    why: 'Zuerst wird der Impuls ausgesendet. Er läuft zum Boden, wird dort zurückgeworfen und kehrt zum Schiff zurück. Das Echo wird empfangen. Die Zeit zwischen Senden und Empfangen ergibt mit der Schallgeschwindigkeit die Tiefe.',
    fw: 'Ein Echolot arbeitet mit Reflexion. Es misst nur die Zeit, die der Impuls für Hin- und Rückweg braucht. Daraus folgt die Entfernung zum reflektierenden Boden.',
  }),
  pm({
    key: a('phaenomene'),
    q: 'Ordne jedem Phänomen die passende Erklärung zu.',
    pairs: [
      ['Echo in einer Schlucht', 'Der Schall wird an einer entfernten Wand zurückgeworfen.'],
      ['Nachhall in einer Kirche', 'Der Schall wird vielfach zwischen den Wänden hin und her reflektiert.'],
      ['gedämpfter Klang in einem Raum mit Teppichen', 'Weiche Stoffe nehmen Schallenergie auf (Absorption).'],
      ['Gespräch hinter einer Ecke ist hörbar', 'Die Schallwellen werden an der Kante gebeugt.'],
    ],
    why: 'Ein Echo entsteht durch einmalige Reflexion an einer fernen Fläche, Nachhall durch viele Reflexionen. Teppiche nehmen Schall auf. Hinter einer Ecke hört man das Gespräch, weil der Schall dort hin gebeugt wird.',
    fw: 'Reflexion, Absorption und Beugung bestimmen, wie sich Schall in Räumen und im Freien ausbreitet. Meist treten mehrere dieser Vorgänge gleichzeitig auf.',
  }),
  ms({
    key: a('materialien-reflexion'),
    q: 'Welche Materialien werfen Schall gut zurück?',
    right: ['glatte Fliesen', 'eine Glasscheibe', 'eine Betonwand'],
    wrong: ['ein dicker Vorhang', 'eine Schaumstoffplatte'],
    why: 'Harte, glatte und dichte Oberflächen wie Fliesen, Glas und Beton reflektieren den Schall gut. Vorhang und Schaumstoff sind weich und porös und absorbieren stark.',
    fw: 'Ob ein Material Schall reflektiert oder absorbiert, hängt von Härte, Dichte und Oberfläche ab. Für Lärmschutz und Raumakustik wählt man deshalb gezielt Materialien aus.',
  }),
  cloze({
    key: a('luecke-abstand'),
    q: 'Ergänze die Aussage über die Ausbreitung von Schall im Raum.',
    segments: [
      'Mit wachsendem Abstand von der Schallquelle wird der Schall ',
      ', weil sich seine Energie auf eine immer ',
      ' Fläche verteilt.',
    ],
    accepted: [['leiser', 'schwächer'], ['größere', 'größer']],
    solution: 'leiser; größere',
    why: 'Die Schallquelle sendet nach allen Seiten aus. Mit dem Abstand wächst die Fläche, auf die sich die Energie verteilt. Pro Flächenstück kommt weniger an, der Schall wird leiser.',
    fw: 'Die Lautstärke nimmt mit dem Abstand von der Schallquelle ab. Wer Lärm vermeiden will, kann deshalb einfach mehr Abstand einhalten.',
  }),
)

const ausbreitungGroups: Record<string, string> = {
  [a('echo-felswand')]: a('szenario-echo-rechnen'),
  [a('echo-zeit')]: a('szenario-echo-rechnen'),
  [a('stoppuhr-echo')]: a('szenario-echo-rechnen'),
  [a('interferenz-ausloeschung')]: a('szenario-ueberlagerung'),
  [a('interferenz-verstaerkung')]: a('szenario-ueberlagerung'),
}

// ─── ph-erg-schall-schallgeschwindigkeit ───────────────────────────────────────

const g = K('geschwindigkeit')

const geschwindigkeit: Topic['generate'] = mixedVariants(
  swVariant({
    key: g('stoppuhr-blitz-donner'),
    question: 'Bei einem Gewitter schlägt in der Ferne ein Blitz ein. Miss mit der Stoppuhr, wie viel Zeit zwischen Blitz und Donner vergeht.',
    mode: 'measure',
    duration: 7,
    animation: { kind: 'signal' },
    solution: '7 s (±0,3 s)',
    explanation:
      'Zwischen Blitz und Donner vergehen 7 s. Das Licht kommt praktisch ohne Verzögerung an, die Zeit ist also die Laufzeit des Schalls. Daraus folgt die Entfernung s = 340 m/s · 7 s = 2 380 m, also gut 2 km.',
    fw: 'Die Zeit zwischen Blitz und Donner misst man am besten mit einer Stoppuhr, die man beim Blitz startet. Die Reaktionszeit des Menschen verursacht dabei einen Messfehler von einigen Zehntelsekunden.',
  }),
  val({
    key: g('donner-abstand'),
    q: 'Zwischen Blitz und Donner vergehen 6 Sekunden. Der Schall legt in Luft 340 m in einer Sekunde zurück, die Laufzeit des Lichts kann man vernachlässigen. Wie weit ist das Gewitter entfernt?',
    value: 2040,
    unit: 'm',
    kind: 'integer',
    why: 'Der Schall braucht 6 s bis zu dir. In dieser Zeit legt er s = v · t = 340 m/s · 6 s = 2 040 m zurück. Das Gewitter ist rund 2 km entfernt.',
    fw: 'Licht ist so schnell, dass man den Blitz praktisch im selben Augenblick sieht. Die Zeit bis zum Donner ist deshalb die Laufzeit des Schalls. Als Faustregel entsprechen 3 Sekunden etwa einem Kilometer.',
  }),
  val({
    key: g('donner-zeit'),
    q: 'Ein Blitz schlägt 1,7 km von dir entfernt ein. Der Schall legt 340 m pro Sekunde zurück. Wie viele Sekunden nach dem Blitz hörst du den Donner?',
    value: 5,
    unit: 's',
    kind: 'integer',
    why: '1,7 km sind 1 700 m. Die Laufzeit ist t = s : v = 1 700 m : 340 m/s = 5 s.',
    fw: 'Die Laufzeit des Schalls folgt aus Strecke und Geschwindigkeit: t = s : v. Dabei müssen Längen in Metern und Geschwindigkeiten in Metern pro Sekunde angegeben sein.',
  }),
  val({
    key: g('klatschmessung'),
    q: 'Zwei Schüler stehen 170 m voneinander entfernt auf einem Sportplatz. Der erste schlägt zwei Bretter zusammen. Der zweite startet seine Stoppuhr, wenn er das Zusammenschlagen sieht, und stoppt, wenn er den Knall hört. Er misst 0,5 s (Reaktionszeit vernachlässigt). Wie groß ist die Schallgeschwindigkeit?',
    value: 340,
    unit: 'm/s',
    kind: 'integer',
    why: 'Das Licht kommt praktisch sofort an, nur der Schall braucht 0,5 s für 170 m. Die Geschwindigkeit ist v = s : t = 170 m : 0,5 s = 340 m/s.',
    fw: 'Mit Strecke und Zeit lässt sich die Geschwindigkeit einer Welle bestimmen. Bei Schall muss die Strecke groß genug sein, damit die Zeit gut messbar ist.',
  }),
  val({
    key: g('wasser-laufzeit'),
    q: 'In dieser Aufgabe breitet sich Schall im Wasser mit 1 500 m/s aus. Ein Taucher hört einen Hammerschlag auf einem Steg, der 300 m entfernt liegt. Der Schall läuft die ganze Strecke im Wasser. Nach welcher Zeit hört der Taucher den Schlag?',
    value: 0.2,
    unit: 's',
    kind: 'decimal',
    eps: 0.005,
    why: 'Die Laufzeit ist t = s : v = 300 m : 1 500 m/s = 0,2 s. In Luft hätte der Schall für dieselbe Strecke fast eine Sekunde gebraucht.',
    fw: 'In Wasser ist Schall deutlich schneller als in Luft. Deshalb kommen Unterwassergeräusche viel früher an.',
  }),
  val({
    key: g('temperatur-formel'),
    q: 'Für die Schallgeschwindigkeit in Luft gilt näherungsweise: c = 331 m/s plus 0,6 m/s für jedes Grad Celsius Lufttemperatur. Wie groß ist c bei 25 °C?',
    value: 346,
    unit: 'm/s',
    kind: 'integer',
    why: 'Für 25 °C ergibt sich c = 331 m/s + 0,6 m/s · 25 = 331 m/s + 15 m/s = 346 m/s.',
    fw: 'In wärmerer Luft bewegen sich die Teilchen schneller und geben die Schwingung rascher weiter. Deshalb steigt die Schallgeschwindigkeit mit der Temperatur.',
  }),
  srt({
    key: g('sort-medien'),
    q: 'Ordne die Stoffe nach der Schallgeschwindigkeit bei etwa 20 °C. Beginne mit der kleinsten.',
    inOrder: ['Kohlenstoffdioxid', 'Luft', 'Wasser', 'Stahl'],
    why: 'Typische Werte sind etwa 270 m/s in Kohlenstoffdioxid, 340 m/s in Luft, 1 500 m/s in Wasser und rund 5 000 m/s in Stahl. In festen Stoffen sind die Teilchen am stärksten gekoppelt, deshalb breitet sich Schall dort am schnellsten aus.',
    fw: 'Die Schallgeschwindigkeit hängt vom Stoff und von der Temperatur ab. Gase haben die kleinsten Werte, Flüssigkeiten größere und feste Körper meist die größten.',
  }),
  pm({
    key: g('werte-zuordnung'),
    q: 'Ordne jedem Medium die passende Ausbreitungsgeschwindigkeit zu.',
    pairs: [
      ['Schall in Luft bei 20 °C', 'etwa 340 m/s'],
      ['Schall in Wasser', 'etwa 1 500 m/s'],
      ['Schall in Stahl', 'etwa 5 000 m/s'],
      ['Licht im Vakuum', 'etwa 300 000 km/s'],
    ],
    why: 'Schall ist in Luft vergleichsweise langsam, in Wasser rund viermal so schnell und in Stahl noch deutlich schneller. Licht ist mit etwa 300 000 km/s fast eine Million Mal so schnell wie Schall in Luft.',
    fw: 'Schall und Licht unterscheiden sich in der Geschwindigkeit um Größenordnungen. Deshalb sieht man Blitze vor dem Donner und Feuerwerk vor dem Knall.',
  }),
  mc({
    key: g('blitz-donner-warum'),
    q: 'Bei einem Gewitter siehst du den Blitz und hörst den Donner erst einige Sekunden später. Wie lässt sich das erklären?',
    right: 'Licht ist viel schneller als Schall und kommt praktisch ohne Verzögerung an.',
    wrong: [
      'Der Donner entsteht erst Sekunden nach dem Blitz in der Wolke.',
      'Schall wird in den Wolken stark abgebremst.',
      'Die Augen reagieren schneller als die Ohren.',
    ],
    why: 'Blitz und Donner entstehen im selben Augenblick. Das Licht erreicht uns mit rund 300 000 km/s fast ohne Verzögerung. Der Schall legt nur etwa 340 m pro Sekunde zurück und braucht für jeden Kilometer rund 3 Sekunden.',
    fw: 'Bei weiter entfernten Ereignissen zeigt sich der Unterschied der Geschwindigkeiten besonders deutlich. Man kann ihn nutzen, um die Entfernung des Gewitters abzuschätzen.',
  }),
  mc({
    key: g('temperatur-luft'),
    q: 'Wie ändert sich die Schallgeschwindigkeit in Luft, wenn die Lufttemperatur steigt?',
    right: 'Sie nimmt zu, weil die Luftteilchen sich schneller bewegen und die Schwingung rascher weitergeben.',
    wrong: [
      'Sie nimmt ab, weil sich die Luft ausdehnt.',
      'Sie bleibt gleich, nur die Lautstärke ändert sich.',
      'Sie nimmt zu, weil die Luft bei Wärme schwerer wird.',
    ],
    why: 'In wärmerer Luft bewegen sich die Teilchen schneller. Sie stoßen einander häufiger und geben die Schwingung schneller weiter. Pro Grad Erwärmung steigt die Schallgeschwindigkeit um etwa 0,6 m/s.',
    fw: 'Die Schallgeschwindigkeit in Luft ist nicht konstant, sondern hängt von der Temperatur ab. Der Wert von 340 m/s gilt für etwa 15 bis 20 °C.',
  }),
  click({
    key: g('diagramm-wasser'),
    q: 'In dieser Aufgabe legt Schall im Wasser 1,5 km pro Sekunde zurück. Im Diagramm ist die Zeit in s (waagerecht) gegen die Strecke in km (senkrecht) aufgetragen. Für 2 s ist der Punkt markiert. Wo liegt der Punkt für 4 s?',
    points: [{ x: 4, y: 6 }],
    markers: [{ x: 2, y: 3 }],
    xRange: [0, 6],
    yRange: [0, 9],
    cell: 30,
    solution: 'Punkt (4 | 6)',
    why: 'Bei gleichbleibender Geschwindigkeit ist die Strecke proportional zur Zeit. Für 4 s ergibt sich s = 1,5 km/s · 4 s = 6 km. Die Punkte liegen auf einer Geraden durch den Ursprung.',
    fw: 'Im Weg-Zeit-Diagramm liegen Punkte gleichmäßiger Bewegung auf einer Geraden. Je größer die Geschwindigkeit, desto steiler verläuft die Gerade.',
  }),
  cdVariant({
    key: g('diagramm-stahl'),
    question: 'In dieser Aufgabe legt Schall in einer langen Stahlschiene 5 km pro Sekunde zurück. Zeichne das Weg-Zeit-Diagramm für die ersten 4 Sekunden (Zeit waagerecht, Strecke senkrecht).',
    xAxis: { min: 0, max: 4, step: 1, label: 'Zeit t in s' },
    yAxis: { min: 0, max: 20, step: 5, label: 'Strecke s in km' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 5 * t, 0, 4, 17) },
    tolerance: { abs: 1.5 },
    features: [{ type: 'startsAt', y: 0, tol: 1.5 }],
    solution: 'Gerade durch den Ursprung; nach 1 s sind es 5 km, nach 2 s 10 km, nach 4 s 20 km.',
    explanation:
      'Bei gleichbleibender Geschwindigkeit ist die Strecke proportional zur Zeit: s = 5 km/s · t. Die Punkte (1 | 5), (2 | 10), (3 | 15) und (4 | 20) liegen auf einer Ursprungsgeraden.',
    fw: 'Im Weg-Zeit-Diagramm liegen Punkte gleichmäßiger Bewegung auf einer Geraden. Je größer die Geschwindigkeit, desto steiler verläuft die Gerade.',
  }),
  val({
    key: g('mach-zahl'),
    q: 'Ein Flugzeug fliegt mit 680 m/s. Die Schallgeschwindigkeit in der Flughöhe beträgt 340 m/s. Die Mach-Zahl ist der Quotient aus Fluggeschwindigkeit und Schallgeschwindigkeit. Welche Mach-Zahl hat das Flugzeug?',
    value: 2,
    unit: '',
    kind: 'integer',
    why: 'Mach-Zahl = 680 m/s : 340 m/s = 2. Das Flugzeug fliegt mit Mach 2, also doppelt so schnell wie der Schall.',
    fw: 'Die Mach-Zahl gibt an, wievielmal schneller ein Körper ist als der Schall in seiner Umgebung. Bei Mach 1 fliegt man gerade mit Schallgeschwindigkeit, bei größeren Werten schneller als der Schall.',
  }),
  mc({
    key: g('ueberschall'),
    q: 'Ein Flugzeug fliegt mit Mach 1,5. Was bedeutet das?',
    right: 'Es fliegt schneller als der Schall, überholt den von ihm erzeugten Schall und verursacht einen Überschallknall.',
    wrong: [
      'Es fliegt mit der 1,5-fachen Lichtgeschwindigkeit.',
      'Es fliegt langsamer als der Schall, aber 1,5-mal so schnell wie ein Auto.',
      'Es fliegt mit genau der Schallgeschwindigkeit, der Rest ist Messungenauigkeit.',
    ],
    why: 'Mach 1,5 bedeutet 1,5-fache Schallgeschwindigkeit. Das Flugzeug ist schneller als der Schall, den es selbst aussendet. Die Schallwellen stauen sich zu einer Stoßfront, die am Boden als Überschallknall zu hören ist.',
    fw: 'Die Schallgeschwindigkeit ist eine Grenze, die man bei der Fortbewegung in Luft zu Überschallflug überwinden muss. Beim Durchbrechen entsteht ein lauter Knall.',
  }),
  val({
    key: g('wellenlaenge'),
    q: 'Ein Ton hat die Frequenz 680 Hz und breitet sich in Luft mit 340 m/s aus. Für Wellen gilt v = λ · f. Wie groß ist die Wellenlänge λ?',
    value: 0.5,
    unit: 'm',
    kind: 'decimal',
    eps: 0.005,
    why: 'Aus v = λ · f folgt λ = v : f = 340 m/s : 680 Hz = 0,5 m. Zwei aufeinanderfolgende Verdichtungen haben also einen Abstand von einem halben Meter.',
    fw: 'Die Wellenlänge ist der Abstand zweier gleichartiger Punkte einer Welle, etwa zweier Verdichtungen. Frequenz und Wellenlänge sind über die Ausbreitungsgeschwindigkeit verknüpft.',
  }),
  cloze({
    key: g('luecke-festkoerper'),
    q: 'Ergänze die Aussage über die Schallgeschwindigkeit in verschiedenen Stoffen.',
    segments: ['In festen Körpern breitet sich Schall ', ' aus als in Gasen, weil die Teilchen dort fester gekoppelt sind.'],
    accepted: [['schneller']],
    solution: 'schneller',
    why: 'In festen Körpern sind die Teilchen eng gekoppelt und geben eine Schwingung rasch weiter. In Gasen liegen sie weit auseinander, deshalb ist Schall dort langsamer.',
    fw: 'Die Kopplung der Teilchen und ihre Trägheit bestimmen, wie schnell sich eine Störung ausbreitet. Deshalb unterscheiden sich die Schallgeschwindigkeiten von Gasen, Flüssigkeiten und Festkörpern.',
  }),
  ce({
    key: g('aenderungen'),
    q: 'Ordne jeder Veränderung die passende Folge zu.',
    leftTitle: 'Veränderung',
    rightTitle: 'Folge',
    pairs: [
      ['Der Blitz schlägt doppelt so weit entfernt ein.', 'Der Donner kommt doppelt so spät an.'],
      ['Die Luft wird kälter.', 'Der Schall breitet sich etwas langsamer aus.'],
      ['Der Schall geht von Luft in Wasser über.', 'Die Schallgeschwindigkeit wird mehr als vierfach so groß.'],
      ['Die Frequenz eines Tons wird in derselben Luft verdoppelt.', 'Die Wellenlänge wird halbiert.'],
    ],
    why: 'Die Laufzeit wächst mit der Strecke, bei doppeltem Abstand also auf das Doppelte. Kältere Luft verlangsamt den Schall. Wasser leitet Schall rund 4,4-mal schneller als Luft. Bei fester Geschwindigkeit halbiert eine doppelte Frequenz die Wellenlänge.',
    fw: 'Aus v = s : t und v = λ · f lassen sich viele Zusammenhänge ableiten. Man kann sie als Je-desto-Aussagen formulieren.',
  }),
  ms({
    key: g('aussagen'),
    q: 'Welche Aussagen über die Schallgeschwindigkeit stimmen?',
    right: [
      'Schall breitet sich in Stahl schneller aus als in Luft.',
      'Licht ist viel schneller als Schall.',
      'In Luft von 20 °C beträgt die Schallgeschwindigkeit etwa 340 m/s.',
    ],
    wrong: [
      'Im Vakuum beträgt die Schallgeschwindigkeit etwa 340 m/s.',
      'In Wasser ist Schall langsamer als in Luft.',
    ],
    why: 'Stahl leitet Schall schneller als Luft, Licht übertrifft die Schallgeschwindigkeit um ein Millionenfaches. In Luft von 20 °C sind es rund 340 m/s. Im Vakuum gibt es keinen Schall, und in Wasser ist er schneller als in Luft.',
    fw: 'Wer die Größenordnungen der Schallgeschwindigkeiten kennt, kann Messergebnisse überprüfen. Die Werte hängen vom Stoff und von der Temperatur ab.',
  }),
)

const geschwindigkeitGroups: Record<string, string> = {
  [g('donner-abstand')]: g('szenario-donner'),
  [g('donner-zeit')]: g('szenario-donner'),
  [g('blitz-donner-warum')]: g('szenario-donner'),
  [g('diagramm-wasser')]: g('szenario-weg-zeit-diagramm'),
  [g('diagramm-stahl')]: g('szenario-weg-zeit-diagramm'),
  [g('stoppuhr-blitz-donner')]: g('szenario-donner'),
}

// ─── ph-erg-schall-hoerbereiche-laerm ──────────────────────────────────────────

const l = K('laerm')

const laerm: Topic['generate'] = mixedVariants(
  nl({
    key: l('dezibel-skala'),
    q: 'Der Schallpegel wird in Dezibel (dB) gemessen. Trage ein, wie laut leises Flüstern, Straßenverkehr an einer Hauptstraße und ein Rockkonzert in Bühnennähe ungefähr sind.',
    min: 0,
    max: 140,
    step: 20,
    snap: 10,
    tolerance: 10,
    items: [
      { id: 'a', label: 'Wispern', value: 30 },
      { id: 'b', label: 'Verkehr', value: 70 },
      { id: 'c', label: 'Konzert', value: 110 },
    ],
    instruction: 'Ziehe jede Beschriftung ungefähr an den passenden Pegel (auf 10 dB genau).',
    solution: 'Wispern etwa 30 dB, Verkehr etwa 70 dB, Konzert etwa 110 dB',
    why: 'Leises Flüstern liegt bei etwa 30 dB, Straßenverkehr an einer Hauptstraße bei rund 70 dB und ein Rockkonzert in Bühnennähe bei etwa 110 dB. Ab etwa 120 bis 130 dB liegt die Schmerzgrenze.',
    fw: 'Der Schallpegel wird in Dezibel gemessen. Die Skala ist so gewählt, dass sie den riesigen Bereich hörbarer Intensitäten übersichtlich darstellt. Schon wenige Dezibel mehr bedeuten deutlich mehr Schallenergie.',
  }),
  pm({
    key: l('bereiche'),
    q: 'Schall wird nach seiner Frequenz eingeteilt. Ordne jedem Beispiel den passenden Bereich zu.',
    pairs: [
      ['tiefes Grollen eines Elefanten mit 15 Hz', 'Infraschall'],
      ['Gespräch mit etwa 500 Hz', 'Hörschall (Hörbereich des Menschen)'],
      ['Ortungsruf einer Fledermaus mit 70 kHz', 'Ultraschall'],
    ],
    why: 'Der Mensch hört etwa von 16 Hz bis 20 kHz. Frequenzen darunter heißen Infraschall, Frequenzen darüber Ultraschall. Elefanten verständigen sich mit sehr tiefen Rufen, Fledermäuse orten mit sehr hohen Tönen.',
    fw: 'Die Grenzen des Hörbereichs gelten für junge Menschen mit gesundem Gehör. Mit dem Alter sinkt die Obergrenze deutlich.',
  }),
  mc({
    key: l('hoerbereich-mensch'),
    q: 'In welchem Frequenzbereich hört ein gesunder junger Mensch?',
    right: 'etwa von 16 Hz bis 20 000 Hz',
    wrong: ['etwa von 2 Hz bis 2 000 Hz', 'etwa von 200 Hz bis 200 000 Hz', 'etwa von 16 000 Hz bis 20 Millionen Hz'],
    why: 'Der Hörbereich des Menschen reicht von etwa 16 Hz (sehr tiefer Ton) bis etwa 20 000 Hz = 20 kHz (sehr hoher Ton). Alles darunter ist Infraschall, alles darüber Ultraschall.',
    fw: 'Die Hörfähigkeit hängt vom Alter ab. Im Lauf des Lebens nimmt vor allem die Empfindlichkeit für hohe Töne ab.',
  }),
  mc({
    key: l('verdopplung-3db'),
    q: 'Ein zweiter, gleich lauter Lautsprecher wird zugeschaltet, die Schallintensität verdoppelt sich. Wie ändert sich der Pegel ungefähr?',
    right: 'Er steigt um etwa 3 dB.',
    wrong: ['Er steigt um etwa 1 dB.', 'Er steigt um etwa 10 dB.', 'Er verdoppelt sich, steigt also um den ganzen alten Wert.'],
    why: 'Die Dezibel-Skala ist logarithmisch aufgebaut. Eine Verdopplung der Schallintensität entspricht etwa 3 dB mehr. Zehnmal so viel Intensität wären 10 dB mehr.',
    fw: 'Pegelangaben in Dezibel darf man nicht einfach addieren. Zwei gleiche Schallquellen sind im Pegel deutlich weniger als doppelt so hoch, obwohl sie die doppelte Schallenergie abgeben.',
  }),
  val({
    key: l('zwei-maschinen'),
    q: 'Eine Maschine erzeugt am Arbeitsplatz einen Pegel von 80 dB. Eine zweite, gleiche Maschine läuft daneben. In dieser Aufgabe gilt: Verdoppelt sich die Schallintensität, so steigt der Pegel um 3 dB. Wie hoch ist der Pegel mit beiden Maschinen?',
    value: 83,
    unit: 'dB',
    kind: 'integer',
    why: 'Zwei gleiche Maschinen geben doppelte Schallintensität ab. Der Pegel steigt um 3 dB: 80 dB + 3 dB = 83 dB. Er verdoppelt sich also nicht.',
    fw: 'Der Pegel wächst langsamer als die Intensität. Deshalb ist es sinnvoll, eine laute Maschine leiser zu machen, statt nur die Anzahl zu begrenzen.',
  }),
  val({
    key: l('gehoerschutz-rechnen'),
    q: 'In einer Disco herrscht ein Pegel von 105 dB. Ein Gehörschutz senkt den Pegel am Ohr um 25 dB. Wie hoch ist der Pegel am Ohr mit Gehörschutz?',
    value: 80,
    unit: 'dB',
    kind: 'integer',
    why: 'Der Gehörschutz verringert den Pegel um 25 dB: 105 dB − 25 dB = 80 dB. Das liegt unter der Schwelle von etwa 85 dB, ab der Dauerbelastung das Gehör schädigen kann.',
    fw: 'Dauerhafte Pegel über etwa 85 dB können das Gehör schädigen. Schon ein Gehörschutz mit geringer Dämmung verringert das Risiko deutlich.',
  }),
  val({
    key: l('khz-umrechnen'),
    q: 'Fledermäuse rufen mit einer Frequenz von 80 kHz. Gib diese Frequenz in Hz an. (1 kHz = 1 000 Hz)',
    value: 80000,
    unit: 'Hz',
    kind: 'integer',
    why: 'Ein Kilohertz sind 1 000 Hertz. 80 kHz sind daher 80 · 1 000 Hz = 80 000 Hz. Das liegt weit über der Hörgrenze von 20 000 Hz.',
    fw: 'Die Vorsilbe Kilo bedeutet das Tausendfache. Bei hohen Frequenzen verwendet man kHz, bei sehr tiefen Hz.',
  }),
  ms({
    key: l('laermwirkungen'),
    q: 'Welche Wirkungen kann dauerhafter Lärm auf Menschen haben?',
    right: [
      'Schlafstörungen',
      'Stress und Konzentrationsprobleme',
      'dauerhafter Hörverlust bei langer hoher Belastung',
    ],
    wrong: [
      'Das Gehör wird durch ständigen Lärm empfindlicher.',
      'Lärm verbessert das Lernen, weil das Gehirn trainiert wird.',
    ],
    why: 'Lärm stört den Schlaf, erhöht den Stress und lässt die Konzentration sinken. Sehr hohe oder lange Belastung kann Hörzellen dauerhaft schädigen. Das Gehör wird dadurch nicht empfindlicher, sondern schlechter.',
    fw: 'Lärm ist unerwünschter Schall. Ob ein Geräusch als Lärm empfunden wird, hängt von Lautstärke, Dauer und Situation ab.',
  }),
  ce({
    key: l('laermwirkungen-zuordnen'),
    q: 'Lärm kann auf unterschiedliche Weise wirken. Ordne jeder Situation die Folge zu.',
    leftTitle: 'Situation',
    rightTitle: 'mögliche Folge',
    pairs: [
      ['nächtlicher Lärm an einer Hauptstraße', 'Der Schlaf wird gestört, die Erholung fehlt.'],
      ['Dauerlärm im Klassenzimmer', 'Die Konzentration sinkt, Fehler nehmen zu.'],
      ['sehr lauter Knall direkt am Ohr', 'Hörzellen können dauerhaft geschädigt werden.'],
      ['jahrelanger Verkehrslärm', 'Stress und ein erhöhtes Risiko für Herz-Kreislauf-Erkrankungen.'],
    ],
    why: 'Nachts verhindert Lärm den erholsamen Schlaf, im Unterricht stört er die Konzentration. Ein sehr lauter Knall kann Hörzellen zerstören. Lang andauernder Lärm wirkt als Stress und belastet das Herz-Kreislauf-System.',
    fw: 'Lärm wirkt auf Ohr und Körper. Auch Schall, der nicht laut genug ist, um das Ohr zu schädigen, kann auf Dauer belasten.',
  }),
  ms({
    key: l('laermschutz-massnahmen'),
    q: 'Welche Maßnahmen schützen vor Lärm?',
    right: ['eine Schallschutzwand an der Straße', 'Gehörschutz beim Arbeiten mit lauten Maschinen', 'Schallschutzfenster'],
    wrong: ['den Lautsprecher im Zimmer lauter stellen', 'ein Fenster zur Straße dauerhaft kippen'],
    why: 'Wände und Fenster mit guter Dämmung halten Schall zurück, Gehörschutz senkt den Pegel am Ohr. Lauter stellen oder Fenster kippen erhöht die Belastung.',
    fw: 'Lärmschutz kann an der Quelle, auf dem Ausbreitungsweg oder am Empfänger ansetzen. Am wirksamsten ist es meist, den Lärm gar nicht erst entstehen zu lassen.',
  }),
  pm({
    key: l('massnahmen-prinzip'),
    q: 'Jede Lärmschutzmaßnahme wirkt auf eine bestimmte Weise. Ordne zu.',
    pairs: [
      ['Schallschutzwand', 'Sie schirmt Schall ab und wirft ihn zurück.'],
      ['Dämmung mit Mineralwolle', 'Sie nimmt Schallenergie auf (Absorption).'],
      ['Gehörstöpsel', 'Sie senken den Pegel direkt am Ohr.'],
      ['Flüsterasphalt', 'Er verringert das Rollgeräusch der Reifen an der Quelle.'],
    ],
    why: 'Eine Wand reflektiert und schirmt ab, Mineralwolle absorbiert. Stöpsel schützen direkt am Ohr, und Flüsterasphalt senkt das Reifengeräusch dort, wo es entsteht.',
    fw: 'Man unterscheidet Maßnahmen an der Quelle, am Übertragungsweg und am Ohr. Alle verringern den Schallpegel, der beim Menschen ankommt.',
  }),
  pm({
    key: l('pegel-zuordnung'),
    q: 'Ordne jeder Schallquelle den ungefähren Schallpegel zu.',
    pairs: [
      ['Flüstern', 'etwa 30 dB'],
      ['normales Gespräch', 'etwa 60 dB'],
      ['Presslufthammer', 'etwa 100 dB'],
      ['Düsenflugzeug in der Nähe', 'etwa 130 dB'],
    ],
    why: 'Flüstern ist mit etwa 30 dB sehr leise, ein normales Gespräch liegt bei rund 60 dB. Ein Presslufthammer erreicht etwa 100 dB, ein Düsenflugzeug in der Nähe etwa 130 dB und damit die Schmerzgrenze.',
    fw: 'Die Pegelangaben sind Richtwerte. Der tatsächliche Wert hängt stark vom Abstand zur Schallquelle ab.',
  }),
  srt({
    key: l('sort-pegel'),
    q: 'Ordne die Schallquellen nach ihrem Pegel. Beginne mit der leisesten.',
    inOrder: ['Kühlschrank im Zimmer', 'Staubsauger', 'Kettensäge', 'Silvesterböller direkt am Ohr'],
    why: 'Ein Kühlschrank erreicht etwa 40 dB, ein Staubsauger rund 70 dB, eine Kettensäge etwa 110 dB. Ein Böller direkt am Ohr kann kurzzeitig über 140 dB erreichen und das Gehör sofort schädigen.',
    fw: 'Je höher der Pegel, desto kürzer darf man ihm ausgesetzt sein, ohne das Gehör zu gefährden. Kurze, sehr laute Knalle sind besonders gefährlich.',
  }),
  pm({
    key: l('ultraschall-anwendungen'),
    q: 'Ultraschall wird in Natur und Technik genutzt. Ordne jeder Anwendung ihre Funktionsweise zu.',
    pairs: [
      ['Ultraschalluntersuchung in der Medizin', 'Aus den Echos an Gewebegrenzen entsteht ein Bild.'],
      ['Fledermaus im Dunkeln', 'Sie ortet Beute über die Echos ihrer Rufe.'],
      ['Echolot am Schiff', 'Aus der Laufzeit des Echos ergibt sich die Wassertiefe.'],
      ['Ultraschallbad für Schmuck', 'Starke Schwingungen lösen Schmutz von der Oberfläche.'],
    ],
    why: 'Bei Ultraschalluntersuchung, Fledermausortung und Echolot werden die Echos von Ultraschallimpulsen ausgewertet. Im Reinigungsbad nutzt man die Energie der schnellen Schwingungen, um Schmutz zu lösen.',
    fw: 'Ultraschall hat Frequenzen über 20 kHz. Er breitet sich gut gebündelt aus und wird von Grenzflächen reflektiert. Deshalb eignet er sich für Messungen und Bilder.',
  }),
  cloze({
    key: l('luecke-ultra-infra'),
    q: 'Ergänze die Bezeichnungen für Schall außerhalb des Hörbereichs.',
    segments: ['Schall mit Frequenzen über 20 000 Hz nennt man ', ', Schall mit Frequenzen unter 16 Hz nennt man ', '.'],
    accepted: [['Ultraschall'], ['Infraschall']],
    solution: 'Ultraschall; Infraschall',
    why: 'Ultra bedeutet jenseits, infra bedeutet unterhalb. Ultraschall liegt oberhalb, Infraschall unterhalb des Hörbereichs.',
    fw: 'Beide Schallarten kann man nicht hören. Sie wirken aber trotzdem auf Materie und teilweise auf den Körper.',
  }),
  val({
    key: l('lautheit-faustregel'),
    q: 'Als Faustregel gilt: Steigt der Pegel um 10 dB, empfinden wir den Schall etwa doppelt so laut. Ein Staubsauger hat 70 dB. Bei welchem Pegel empfindet man es etwa viermal so laut?',
    value: 90,
    unit: 'dB',
    kind: 'integer',
    why: 'Doppelt so laut bedeutet 10 dB mehr. Viermal so laut sind zwei Verdopplungen, also 2 · 10 dB = 20 dB mehr: 70 dB + 20 dB = 90 dB.',
    fw: 'Die empfundene Lautstärke wächst langsamer als die Schallenergie. Für die Wahrnehmung gilt eine eigene Regel, die man nicht mit der Intensität verwechseln darf.',
  }),
  val({
    key: l('pegel-abstand'),
    q: 'Im Freien sinkt der Pegel einer kleinen Schallquelle in dieser Aufgabe bei jeder Verdopplung des Abstands um 6 dB. In 2 m Abstand misst man 80 dB. Welchen Pegel misst man in 8 m Abstand?',
    value: 68,
    unit: 'dB',
    kind: 'integer',
    why: 'Von 2 m auf 8 m verdoppelt sich der Abstand zweimal: 2 m → 4 m → 8 m. Der Pegel sinkt also um 2 · 6 dB = 12 dB: 80 dB − 12 dB = 68 dB.',
    fw: 'Mit dem Abstand wird jeder Schall leiser, weil sich seine Energie auf eine größere Fläche verteilt. Abstand ist deshalb ein einfaches und wirksames Mittel gegen Lärm.',
  }),
  ms({
    key: l('tiere-ultraschall'),
    q: 'Welche Lebewesen nutzen oder hören Ultraschall?',
    right: ['Fledermäuse beim Orten von Beute', 'Delfine bei der Ortung', 'Hunde hören noch höhere Töne als Menschen'],
    wrong: ['Menschen beim normalen Sprechen', 'Elefanten bei ihren tiefen Rufen'],
    why: 'Fledermäuse und Delfine orten mit Ultraschall, Hunde hören höhere Frequenzen als Menschen. Die normale Sprache liegt im Hörbereich des Menschen, und die tiefen Rufe der Elefanten gehören teilweise zum Infraschall.',
    fw: 'Viele Tiere haben einen anderen Hörbereich als der Mensch. Manche hören Ultraschall, andere Infraschall.',
  }),
)

const laermGroups: Record<string, string> = {
  [l('dezibel-skala')]: l('szenario-pegel-werte'),
  [l('pegel-zuordnung')]: l('szenario-pegel-werte'),
  [l('verdopplung-3db')]: l('szenario-pegel-addieren'),
  [l('zwei-maschinen')]: l('szenario-pegel-addieren'),
  [l('bereiche')]: l('szenario-infra-ultra'),
  [l('luecke-ultra-infra')]: l('szenario-infra-ultra'),
  [l('laermwirkungen')]: l('szenario-wirkungen'),
  [l('laermwirkungen-zuordnen')]: l('szenario-wirkungen'),
}

export const SCHALL_AUSBREITUNG: Topic['generate'] = withScenarioGroups(ausbreitungGroups, ausbreitung)
export const SCHALL_GESCHWINDIGKEIT: Topic['generate'] = withScenarioGroups(geschwindigkeitGroups, geschwindigkeit)
export const SCHALL_LAERM: Topic['generate'] = withScenarioGroups(laermGroups, laerm)
