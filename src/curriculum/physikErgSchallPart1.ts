/**
 * Physik-Ergaenzungspool, Gruppe Schall, Teil 1 (Themen 1 bis 3):
 *   - ph-erg-schall-schallerzeugung-schallquellen   (Niveau hs)
 *   - ph-erg-schall-resonanz-erzwungene-schwingung  (Niveau rs)
 *   - ph-erg-schall-musikinstrumente-bau            (Niveau hs)
 *
 * Alle Aufgaben handgeschrieben (eigene Formulierungen). dedupeKey: `ph:erg:schall:<slug>:<fakt>`.
 * Szenario-Gruppen (contentIds) verhindern, dass zwei Aufgaben zum selben Fakt in einer Runde landen.
 * Werte (Frequenzen, Laengen) sind Rechenwerte dieser Aufgaben, keine Messdaten.
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { cdSamplesFromFunction, cdVariant, swVariant } from './physikErgWidgetKit'
import { K, ce, click, cloze, mc, ms, pm, slider, srt, val, withScenarioGroups } from './physikErgSchallKit'

// ─── ph-erg-schall-schallerzeugung-schallquellen ───────────────────────────────

const e = K('erzeugung')

const erzeugung: Topic['generate'] = mixedVariants(
  mc({
    key: e('saite'),
    q: 'Du zupfst eine Gitarrensaite und hörst einen Ton. Was geschieht dabei mit der Saite?',
    right: 'Die Saite schwingt sehr schnell hin und her.',
    wrong: [
      'Die Saite dreht sich schnell um sich selbst.',
      'Die Saite bleibt in Ruhe, nur die Luft im Raum bewegt sich.',
      'Die Saite wird kurz sehr heiß und knistert.',
    ],
    why: 'Eine Saite, die du zupfst, wird ausgelenkt und schwingt dann hin und her. Diese Schwingung stößt die Luft an, und wir hören einen Ton. Wird die Saite mit dem Finger festgehalten, hört die Schwingung auf und der Ton verstummt.',
    fw: 'Schall entsteht immer dann, wenn ein Körper schwingt. Schwingen heißt: Der Körper bewegt sich schnell hin und her um seine Ruhelage.',
  }),
  ms({
    key: e('quellen'),
    q: 'Bei welchen Körpern entsteht Schall durch Schwingungen?',
    right: ['eine angeschlagene Stimmgabel', 'die Membran eines laufenden Lautsprechers', 'eine gezupfte Gitarrensaite'],
    wrong: ['ein ruhender Gummiball auf dem Tisch', 'ein still hängendes Pendel', 'ein Stein am Boden'],
    why: 'Stimmgabel, Lautsprechermembran und Saite schwingen schnell hin und her und bringen dadurch die Luft in Schwingung. Ein Ball, ein ruhendes Pendel oder ein Stein bewegen sich nicht und senden deshalb keinen Schall aus.',
    fw: 'Körper, die Schall aussenden, heißen Schallquellen. Ob eine Schallquelle tönt, hängt davon ab, ob sie gerade schwingt.',
  }),
  pm({
    key: e('quelle-teil'),
    q: 'Bei jedem Instrument und Gerät schwingt ein bestimmter Teil. Ordne zu.',
    pairs: [
      ['Gitarre', 'die gezupfte Saite'],
      ['Trommel', 'das gespannte Fell'],
      ['Blockflöte', 'die Luft im Rohr'],
      ['Lautsprecher', 'die Membran'],
    ],
    why: 'Bei der Gitarre schwingt die Saite, bei der Trommel das Fell. Bei der Flöte schwingt die Luftsäule im Rohr, beim Lautsprecher die Membran. Immer ist ein schwingender Körper die Schallquelle.',
    fw: 'Schallquellen können fest, flüssig oder gasförmig sein. Bei vielen Instrumenten schwingt ein Teil direkt, ein anderer Teil schwingt mit und macht den Ton lauter.',
  }),
  ce({
    key: e('je-desto'),
    q: 'Ordne jeder Veränderung am Schwingungsvorgang zu, wie sich der Ton dadurch verändert.',
    leftTitle: 'Veränderung',
    rightTitle: 'Folge für den Ton',
    pairs: [
      ['Die Frequenz wird größer.', 'Der Ton klingt höher.'],
      ['Die Amplitude wird größer.', 'Der Ton klingt lauter.'],
      ['Die Frequenz wird kleiner.', 'Der Ton klingt tiefer.'],
      ['Die Amplitude wird kleiner.', 'Der Ton klingt leiser.'],
    ],
    why: 'Die Frequenz gibt an, wie viele Schwingungen pro Sekunde stattfinden: je größer, desto höher der Ton. Die Amplitude ist die größte Auslenkung: je größer, desto lauter der Ton.',
    fw: 'Zwei Größen beschreiben einen Ton: die Frequenz bestimmt die Tonhöhe, die Amplitude die Lautstärke. Beide kann man getrennt verändern.',
  }),
  srt({
    key: e('sort-tonhoehe'),
    q: 'Ordne die Schallquellen nach der Tonhöhe. Beginne mit dem tiefsten Ton.',
    inOrder: ['tiefe Saite eines Kontrabasses', 'Männerstimme beim Sprechen', 'Kinderstimme beim Sprechen', 'Pfeifton mit dem Mund'],
    why: 'Die tiefe Kontrabasssaite schwingt nur etwa 40-mal pro Sekunde, eine Männerstimme rund 120-mal, eine Kinderstimme rund 300-mal. Beim Pfeifen sind es oft über 1 000 Schwingungen pro Sekunde. Je mehr Schwingungen pro Sekunde, desto höher der Ton.',
    fw: 'Die Tonhöhe hängt von der Frequenz ab. Große, schwere und lange Schwinger haben meist kleine Frequenzen, kleine und leichte meist große.',
  }),
  val({
    key: e('frequenz-saite'),
    q: 'Eine Gitarrensaite schwingt in 2 Sekunden genau 600-mal hin und her. Wie viele Schwingungen sind das pro Sekunde (Frequenz)?',
    value: 300,
    unit: 'Hz',
    kind: 'integer',
    why: 'Die Frequenz ist die Anzahl der Schwingungen pro Sekunde: 600 : 2 = 300. Die Saite schwingt also mit 300 Hz.',
    fw: 'Die Frequenz misst man in Hertz (Hz). 1 Hz bedeutet eine Schwingung pro Sekunde. Man berechnet sie als Anzahl der Schwingungen geteilt durch die Zeit.',
  }),
  val({
    key: e('frequenz-muecke'),
    q: 'Eine Mücke schlägt in 5 Sekunden 2 500-mal mit den Flügeln. Wie groß ist die Frequenz der Flügelschläge?',
    value: 500,
    unit: 'Hz',
    kind: 'integer',
    why: 'Frequenz = Anzahl : Zeit = 2 500 : 5 = 500 pro Sekunde. Die Flügel schwingen mit 500 Hz. Das ist hoch genug, dass wir ein Summen hören.',
    fw: 'Schwingungen, die schnell genug sind, nehmen wir als Ton wahr. Das Summen von Insekten entsteht durch ihre schnellen Flügelschläge.',
  }),
  val({
    key: e('periode-50hz'),
    q: 'Eine Saite schwingt mit der Frequenz 50 Hz, also 50-mal pro Sekunde. Wie lange dauert eine einzige Schwingung? Gib die Zeit in Millisekunden an (1 s = 1 000 ms).',
    value: 20,
    unit: 'ms',
    kind: 'integer',
    why: 'In einer Sekunde passen 50 Schwingungen. Eine Schwingung dauert deshalb 1 s : 50 = 0,02 s. Das sind 20 Millisekunden.',
    fw: 'Die Dauer einer Schwingung heißt Periodendauer. Je größer die Frequenz ist, desto kürzer dauert eine einzelne Schwingung.',
  }),
  val({
    key: e('sirene-loecher'),
    q: 'Bei einer Lochsirene bläst ein Luftstrahl gegen eine rotierende Scheibe mit 20 Löchern. Die Scheibe dreht sich 30-mal in der Sekunde. Wie oft pro Sekunde kommt ein Luftstoß durch ein Loch?',
    value: 600,
    unit: 'Hz',
    kind: 'integer',
    why: 'Pro Umdrehung kommen 20 Löcher am Luftstrahl vorbei, das sind 20 Luftstöße. Bei 30 Umdrehungen pro Sekunde sind es 20 · 30 = 600 Luftstöße pro Sekunde. Der Ton hat damit 600 Hz.',
    fw: 'Eine Sirene erzeugt Schall, indem sie einen Luftstrahl in schneller Folge unterbricht. Dreht man die Scheibe schneller, wird der Ton höher.',
  }),
  cdVariant({
    key: e('schwingungsbild-hoeher'),
    question:
      'Das Schwingungsbild von Ton A ist grau gestrichelt gegeben: Die Auslenkung beträgt höchstens 2 mm, Höchstwerte liegen bei 0 ms, 4 ms und 8 ms. Ton B hat dieselbe Amplitude, aber doppelt so viele Schwingungen pro Sekunde, und beginnt ebenfalls bei 0 ms mit einem Höchstwert. Zeichne das Schwingungsbild von Ton B von 0 bis 8 ms.',
    xAxis: { min: 0, max: 8, step: 1, label: 'Zeit t in ms' },
    yAxis: { min: -3, max: 3, step: 1, label: 'Auslenkung in mm' },
    background: { curves: [{ points: cdSamplesFromFunction((t) => 2 * Math.cos((Math.PI * t) / 2), 0, 8, 65), label: 'Ton A', dashed: true }] },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 2 * Math.cos(Math.PI * t), 0, 8, 129) },
    tolerance: { abs: 0.7 },
    xTolerance: 0.03,
    checkpoints: 24,
    features: [{ type: 'startsAt', y: 2, tol: 0.8 }],
    solution: 'Wellenlinie mit Höchstwerten bei 0, 2, 4, 6 und 8 ms und Tiefstwerten bei 1, 3, 5 und 7 ms, jeweils 2 mm vom Ruhewert entfernt.',
    explanation:
      'Doppelte Frequenz heißt: Eine Schwingung dauert nur halb so lang. Ton A braucht 4 ms pro Schwingung, Ton B also 2 ms. Die Kurve von Ton B hat deshalb in derselben Zeit doppelt so viele Berge und Täler, die Höhe von 2 mm bleibt gleich.',
    fw: 'Im Schwingungsbild liegt die Zeit waagerecht. Je höher ein Ton ist, desto enger liegen die Höchstwerte der Kurve nebeneinander.',
  }),
  click({
    key: e('schwingungsbild-lauter'),
    q: 'Ton A hat die Höchstwerte 1 mm bei 0 ms, 4 ms und 8 ms (markiert). Ton B hat die gleiche Tonhöhe, aber eine doppelt so große Auslenkung. Auslenkung senkrecht in mm, Zeit waagerecht in ms. Wo liegen die Höchstwerte von Ton B bei 4 ms und bei 8 ms?',
    points: [
      { x: 4, y: 2 },
      { x: 8, y: 2 },
    ],
    markers: [
      { x: 0, y: 1, label: 'A' },
      { x: 4, y: 1, label: 'A' },
      { x: 8, y: 1, label: 'A' },
    ],
    xRange: [0, 10],
    yRange: [0, 4],
    cell: 30,
    instruction: 'Tippe die beiden gesuchten Höchstwerte von Ton B an:',
    solution: 'Punkte (4 | 2) und (8 | 2)',
    why: 'Gleiche Tonhöhe bedeutet gleiche Frequenz: Die Höchstwerte liegen zu denselben Zeiten wie bei Ton A (0, 4, 8 ms). Die Auslenkung ist aber doppelt so groß, also 2 mm statt 1 mm. Ton B klingt lauter.',
    fw: 'Die Amplitude ist die größte Auslenkung eines Schwingers. Sie bestimmt die Lautstärke, ändert aber nichts an der Tonhöhe.',
  }),
  cloze({
    key: e('luecke-grundlagen'),
    q: 'Ergänze die Sätze über die Entstehung von Schall.',
    segments: ['Schall entsteht, wenn ein Körper ', '. Die Frequenz misst man in der Einheit ', '.'],
    accepted: [['schwingt', 'vibriert', 'zittert'], ['Hertz', 'Hz']],
    solution: 'schwingt; Hertz',
    why: 'Ein schwingender Körper stößt die Luft rhythmisch an und erzeugt so Schall. Die Frequenz gibt die Schwingungen pro Sekunde an. Dafür verwendet man die Einheit Hertz (Hz).',
    fw: 'Die Frequenz beschreibt, wie oft sich ein Vorgang pro Sekunde wiederholt. Ihre Einheit ist nach einem deutschen Physiker des 19. Jahrhunderts benannt.',
  }),
  mc({
    key: e('schwingungsbild-ton-geraeusch'),
    q: 'Auf einem Bildschirm werden die Schwingungsbilder einer Stimmgabel und einer zerknüllten Chipstüte gezeigt. Welche Beschreibung stimmt?',
    right: 'Die Stimmgabel zeigt eine gleichmäßige, sich regelmäßig wiederholende Wellenlinie, die Chipstüte eine unregelmäßige Linie ohne Muster.',
    wrong: [
      'Die Stimmgabel zeigt eine unregelmäßige Linie, die Chipstüte eine gleichmäßige Wellenlinie.',
      'Beide Schallquellen zeigen die gleiche regelmäßige Wellenlinie.',
      'Beide Schallquellen zeigen nur eine gerade Linie, weil Schall nicht sichtbar ist.',
    ],
    why: 'Eine Stimmgabel schwingt gleichmäßig mit einer einzigen Frequenz und erzeugt einen Ton. Beim Zerknüllen der Tüte entstehen viele unterschiedliche, wechselnde Schwingungen, die man als Geräusch hört. Das Schwingungsbild ist daher unregelmäßig.',
    fw: 'Mit einem Mikrofon und einem Oszilloskop kann man Schall sichtbar machen. Töne haben ein regelmäßiges Schwingungsbild, Geräusche ein unregelmäßiges, Knalle zeigen einen kurzen, kräftigen Ausschlag.',
  }),
  pm({
    key: e('schallarten'),
    q: 'Ordne jeder Schallart das passende Beispiel zu.',
    pairs: [
      ['Ton', 'angeschlagene Stimmgabel'],
      ['Klang', 'gestrichene Geigensaite'],
      ['Geräusch', 'raschelndes Papier'],
      ['Knall', 'platzender Luftballon'],
    ],
    why: 'Eine Stimmgabel erzeugt einen reinen Ton mit nur einer Frequenz. Eine Geigensaite gibt einen Klang aus mehreren Tönen zugleich. Papier raschelt als unregelmäßiges Geräusch, und ein platzender Ballon erzeugt einen sehr kurzen, lauten Knall.',
    fw: 'Man unterscheidet Schallarten nach ihrem Schwingungsbild. Ein Ton ist regelmäßig und einfach, ein Klang regelmäßig und aus mehreren Tönen gemischt. Bei einem Geräusch ist das Muster unregelmäßig, ein Knall ist ein sehr kurzer, kräftiger Schallstoß.',
  }),
  pm({
    key: e('technik'),
    q: 'Ordne zu, wie bei diesen Dingen der Schall entsteht.',
    pairs: [
      ['Lautsprecher', 'Eine Membran wird von einer Spule im Magnetfeld hin und her bewegt.'],
      ['Lochsirene', 'Eine Lochscheibe unterbricht einen Luftstrahl in schneller Folge.'],
      ['Stimme', 'Der Atemstrom bringt die Stimmbänder zum Schwingen.'],
      ['Glocke', 'Ein Klöppel schlägt an, die Glocke schwingt nach.'],
    ],
    why: 'Der Lautsprecher bewegt eine Membran, die Sirene zerhackt einen Luftstrahl. Bei der Stimme schwingen die Stimmbänder im Atemstrom, bei der Glocke schwingt das Metall nach dem Anschlag. In allen Fällen entsteht Schall durch Schwingungen.',
    fw: 'In Technik und Natur gibt es viele Wege, einen Körper oder die Luft zum Schwingen zu bringen. Entscheidend ist immer, dass etwas schnell hin und her bewegt wird.',
  }),
  pm({
    key: e('natur-quellen'),
    q: 'Auch Tiere erzeugen Schall. Ordne jedem Tier zu, wie der Laut entsteht.',
    pairs: [
      ['Grille', 'Sie reibt die Flügel aneinander.'],
      ['Biene', 'Sie schlägt sehr schnell mit den Flügeln.'],
      ['Frosch', 'Luft strömt über Stimmbänder, eine Schallblase verstärkt den Ton.'],
      ['Specht', 'Er hämmert mit dem Schnabel auf Holz.'],
    ],
    why: 'Die Grille zirpt, indem sie die Flügel aneinander reibt. Die Biene brummt durch ihren schnellen Flügelschlag, der Frosch quakt mit Stimmbändern und Schallblase. Der Specht erzeugt Klopfgeräusche durch Schnabelschläge auf Holz.',
    fw: 'Viele Tiere nutzen Schall, um sich zu verständigen oder Partner anzulocken. Dafür haben sich ganz unterschiedliche Schallquellen entwickelt.',
  }),
  ms({
    key: e('nachweis'),
    q: 'Wie kannst du zeigen, dass eine tönende Stimmgabel schwingt?',
    right: [
      'Die Zinken kurz ins Wasser tauchen: Das Wasser spritzt.',
      'Einen leichten Tischtennisball an einem Faden an die Zinken halten: Er wird weggestoßen.',
      'Die Zinken vorsichtig an die Lippen halten: Es kitzelt.',
    ],
    wrong: [
      'Die Stimmgabel wiegen: Sie wird beim Tönen leichter.',
      'Die Stimmgabel in den Kühlschrank legen und die Temperatur messen.',
    ],
    why: 'Eine schwingende Stimmgabel stößt Wasser weg, stößt einen leichten Ball an und kitzelt auf der Haut. Ihre Masse ändert sich beim Tönen nicht, und die Kühlschranktemperatur hat mit dem Schwingen nichts zu tun.',
    fw: 'Schwingungen sind oft zu schnell und zu klein, um sie mit dem Auge zu sehen. Mit einem Hilfskörper wie Wasser oder einem leichten Ball kann man sie sichtbar oder fühlbar machen.',
  }),
)

const erzeugungGroups: Record<string, string> = {
  [e('saite')]: e('szenario-schwingender-teil'),
  [e('quelle-teil')]: e('szenario-schwingender-teil'),
  [e('frequenz-saite')]: e('szenario-frequenz-zaehlen'),
  [e('frequenz-muecke')]: e('szenario-frequenz-zaehlen'),
}

// ─── ph-erg-schall-resonanz-erzwungene-schwingung ──────────────────────────────

const r = K('resonanz')

const resonanz: Topic['generate'] = mixedVariants(
  ce({
    key: r('erreger-resonator'),
    q: 'Ein Erreger bringt einen Resonator zum Mitschwingen. Ordne jedem Erreger den passenden Resonator zu.',
    leftTitle: 'Erreger',
    rightTitle: 'Resonator (schwingt mit)',
    pairs: [
      ['angeschlagene Stimmgabel', 'Resonanzkasten, auf dem sie steht'],
      ['gezupfte Gitarrensaite', 'hohler Holzkorpus der Gitarre'],
      ['Sängerin mit lang gehaltenem Ton', 'Weinglas auf dem Tisch'],
      ['laut aufgedrehte Bassbox', 'Fensterscheibe im Raum'],
    ],
    why: 'Die Stimmgabel regt den Kasten an, die Saite den Korpus, die Stimme das Glas und die Bassbox die Scheibe. Der Erreger gibt den Takt vor, der Resonator schwingt im Takt des Erregers mit.',
    fw: 'Bei einer erzwungenen Schwingung wird ein schwingungsfähiger Körper von außen immer wieder angestoßen. Der angestoßene Körper heißt Resonator, der Taktgeber heißt Erreger.',
  }),
  mc({
    key: r('bedingung'),
    q: 'Wann schwingt ein Resonator besonders stark mit?',
    right: 'Wenn die Frequenz des Erregers gleich oder fast gleich der Eigenfrequenz des Resonators ist.',
    wrong: [
      'Wenn der Erreger möglichst laut ist, ganz gleich mit welcher Frequenz.',
      'Wenn die Erregerfrequenz viel größer ist als die Eigenfrequenz.',
      'Wenn der Resonator möglichst schwer und starr ist.',
    ],
    why: 'Stimmt der Takt des Erregers mit der Eigenfrequenz überein, wird bei jedem Anstoß Energie im richtigen Moment zugeführt. Die Amplitude schaukelt sich auf. Bei anderen Frequenzen schwingt der Resonator nur schwach.',
    fw: 'Jeder schwingungsfähige Körper hat eine Eigenfrequenz, mit der er nach einem einmaligen Anstoß von selbst schwingt. Ein Erreger kann den Körper mit einer anderen Frequenz zwingen, aber nur mit wenig Wirkung.',
  }),
  ms({
    key: r('beispiele'),
    q: 'Bei welchen Vorgängen spielt Resonanz die entscheidende Rolle?',
    right: [
      'Eine zweite Stimmgabel gleicher Tonhöhe tönt mit, wenn die erste angeschlagen wird.',
      'Ein Kind bringt eine Schaukel durch Anstoßen im richtigen Takt auf große Höhe.',
      'Ein Weinglas klirrt mit, wenn ein Ton genau zu seiner Eigenfrequenz erklingt.',
    ],
    wrong: [
      'Ein Echo kommt von einer Felswand zurück.',
      'Ein Vorhang dämpft den Schall im Raum.',
      'Der Donner ist später zu hören als der Blitz.',
    ],
    why: 'Stimmgabel, Schaukel und Weinglas werden jeweils im Takt ihrer Eigenfrequenz angeregt und schwingen stark mit. Echo, Dämpfung durch einen Vorhang und der Abstand zwischen Blitz und Donner haben mit Resonanz nichts zu tun.',
    fw: 'Resonanz tritt bei Schall, Mechanik und Elektrik auf. Entscheidend ist immer die Übereinstimmung zwischen dem Takt des Erregers und der Eigenfrequenz des Systems.',
  }),
  pm({
    key: r('resonanzkoerper'),
    q: 'Ordne jedem Instrument den Resonanzkörper zu, der den Ton verstärkt.',
    pairs: [
      ['Gitarre', 'hohler Holzkorpus mit Schallloch'],
      ['Geige', 'Korpus aus Decke und Boden mit f-Löchern'],
      ['Klavier', 'Resonanzboden aus Holz hinter den Saiten'],
      ['Stimmgabel', 'Holzkasten mit einer offenen Seite'],
    ],
    why: 'Die Saite allein bewegt nur wenig Luft. Der Resonanzkörper schwingt mit und strahlt den Schall über eine große Fläche ab. So klingt das Instrument viel lauter.',
    fw: 'Ein Resonanzkörper verstärkt den Schall, ohne selbst Energie zu erzeugen. Er gibt die Energie der Saite nur schneller und über eine größere Fläche an die Luft ab.',
  }),
  slider({
    key: r('slider-erregerfrequenz'),
    q: 'Ein Federpendel führt eine Schwingung in 0,5 s aus, wenn man es kurz anstößt und dann sich selbst überlässt. Du regst es nun mit einem Motor an. Auf welche Erregerfrequenz musst du den Motor einstellen, damit Resonanz auftritt?',
    label: 'Erregerfrequenz in Hz',
    min: 0,
    max: 6,
    step: 0.5,
    start: 1,
    correct: 2,
    instruction: 'Stelle den Regler auf die gesuchte Erregerfrequenz:',
    solution: '2 Hz',
    why: 'Eine Schwingung dauert 0,5 s. In einer Sekunde passen also 1 : 0,5 = 2 Schwingungen, die Eigenfrequenz beträgt 2 Hz. Für Resonanz muss der Motor ebenfalls mit 2 Hz anregen.',
    fw: 'Die Eigenfrequenz ist der Kehrwert der Periodendauer. Eine kurze Schwingungsdauer bedeutet eine hohe Eigenfrequenz.',
  }),
  cdVariant({
    key: r('kurve-spitze'),
    question:
      'Ein Pendel hat die Eigenfrequenz 3 Hz. Wird es mit 1 Hz oder mit 5 Hz angeregt, schwingt es nur mit 1 cm Amplitude (Punkte im Diagramm). Bei Anregung mit der Eigenfrequenz erreicht die Amplitude 8 cm. Zeichne die Resonanzkurve, also die Amplitude in Abhängigkeit von der Erregerfrequenz, von 0 bis 6 Hz.',
    xAxis: { min: 0, max: 6, step: 1, label: 'Erregerfrequenz f in Hz' },
    yAxis: { min: 0, max: 10, step: 2, label: 'Amplitude in cm' },
    background: { points: [{ x: 1, y: 1 }, { x: 5, y: 1 }] },
    sample: cdSamplesFromFunction((f) => 0.4 + 7.6 / (1 + ((f - 3) / 0.586) ** 2), 0, 6, 61),
    features: [
      { type: 'extremaCount', kind: 'max', count: 1 },
      { type: 'maximum', x: 3, tol: 0.5, value: 8, valueTol: 1.5 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 2.6 },
      { type: 'monotonic', dir: 'decreasing', from: 3.4, to: 6 },
      { type: 'passesThrough', x: 1, y: 1, tolX: 0.4, tolY: 1.5 },
      { type: 'passesThrough', x: 5, y: 1, tolX: 0.4, tolY: 1.5 },
    ],
    solution: 'Berg mit einer deutlichen Spitze von 8 cm bei 3 Hz; bei 1 Hz und 5 Hz liegt die Kurve nur bei etwa 1 cm.',
    explanation:
      'Die größte Amplitude tritt bei der Eigenfrequenz auf, hier bei 3 Hz, und beträgt dort 8 cm. Links und rechts davon fällt die Kurve steil ab und läuft durch die gegebenen Punkte bei 1 Hz und 5 Hz.',
    fw: 'Eine Resonanzkurve zeigt, wie stark ein Resonator bei verschiedenen Erregerfrequenzen mitschwingt. Sie hat die Form eines Berges mit einer deutlichen Spitze.',
  }),
  swVariant({
    key: r('stoppuhr-pendel-periode'),
    question: 'Ein Fadenpendel soll später von einem Motor zum Mitschwingen gebracht werden. Dafür muss man seine Eigenfrequenz kennen. Miss mit der Stoppuhr, wie lange das Pendel für fünf volle Schwingungen braucht.',
    mode: 'measure',
    duration: 10,
    animation: { kind: 'pendulum', periods: 5 },
    solution: '10 s (±0,3 s) für fünf Schwingungen',
    explanation:
      'Fünf volle Schwingungen dauern 10 s. Eine Schwingung dauert also 10 s : 5 = 2 s, die Eigenfrequenz beträgt 1 : 2 s = 0,5 Hz. Bei mehreren Schwingungen fällt der Messfehler beim Start und Stopp weniger ins Gewicht.',
    fw: 'Die Schwingungsdauer misst man genauer, wenn man mehrere Schwingungen auf einmal stoppt und durch ihre Anzahl teilt. Die Eigenfrequenz ist der Kehrwert der Schwingungsdauer.',
  }),
  click({
    key: r('kurve-daempfung'),
    q: 'Die Resonanzspitze des Pendels aus der Aufgabe davor liegt ohne Dämpfung bei 3 Hz und 8 cm (markiert). Durch eine Bremse wird die Spitze auf die halbe Höhe gesenkt, die Eigenfrequenz bleibt gleich. Erregerfrequenz in Hz waagerecht, Amplitude in cm senkrecht. Wo liegt die neue Spitze?',
    points: [{ x: 3, y: 4 }],
    markers: [{ x: 3, y: 8, label: 'ungedämpft' }],
    xRange: [0, 6],
    yRange: [0, 10],
    cell: 30,
    solution: 'Punkt (3 | 4)',
    why: 'Die Dämpfung verändert die Eigenfrequenz nicht, deshalb liegt die Spitze weiter bei 3 Hz. Die Höhe halbiert sich auf 4 cm. Starke Dämpfung macht die Kurve flacher und verhindert große Ausschläge.',
    fw: 'Dämpfung entzieht dem Schwinger Energie, zum Beispiel durch Reibung. Je stärker gedämpft wird, desto niedriger ist die Resonanzspitze.',
  }),
  cloze({
    key: r('luecke-resonanz'),
    q: 'Ergänze die Aussage über erzwungene Schwingungen.',
    segments: [
      'Stimmt die Frequenz des Erregers mit der ',
      ' des schwingenden Körpers überein, so tritt ',
      ' auf und die Amplitude wird besonders groß.',
    ],
    accepted: [['Eigenfrequenz', 'Resonanzfrequenz'], ['Resonanz']],
    solution: 'Eigenfrequenz; Resonanz',
    why: 'Wenn der Erreger genau im Takt der Eigenfrequenz anstößt, wird dem Körper bei jeder Schwingung Energie zugeführt. Man nennt das Resonanz. Die Amplitude wächst, bis die Dämpfung die Zufuhr ausgleicht.',
    fw: 'Das Wort Resonanz stammt vom lateinischen Wort für Widerhall. In der Physik bezeichnet es das starke Mitschwingen bei passender Anregung.',
  }),
  ce({
    key: r('eigenfrequenz-je-desto'),
    q: 'Die Eigenfrequenz hängt von Länge, Spannung und Masse ab. Ordne jeder Änderung die Folge zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    pairs: [
      ['Man verlängert die schwingende Saite.', 'Die Eigenfrequenz sinkt.'],
      ['Man spannt die Saite stärker.', 'Die Eigenfrequenz steigt.'],
      ['Man hängt mehr Masse an ein Federpendel.', 'Das Pendel schwingt langsamer.'],
      ['Man verkürzt ein Fadenpendel.', 'Das Pendel schwingt schneller.'],
    ],
    why: 'Eine längere Saite schwingt langsamer, eine stärker gespannte schneller. Mehr Masse macht ein Federpendel träger, ein kürzeres Fadenpendel schwingt schneller.',
    fw: 'Die Eigenfrequenz eines Schwingers wird von seinem Bau bestimmt. Zusammenhänge der Form je länger, desto tiefer oder je stärker gespannt, desto höher kann man mit Experimenten leicht überprüfen.',
  }),
  srt({
    key: r('sort-pendel'),
    q: 'Vier Fadenpendel mit gleicher Masse hängen am selben Ort. Ordne sie nach ihrer Eigenfrequenz. Beginne mit der kleinsten Eigenfrequenz.',
    inOrder: ['Pendel mit 4 m Fadenlänge', 'Pendel mit 1 m Fadenlänge', 'Pendel mit 25 cm Fadenlänge', 'Pendel mit 1 cm Fadenlänge'],
    why: 'Je länger der Faden, desto langsamer schwingt das Pendel. Für die Schwingungsdauer ergeben sich etwa 4,0 s, 2,0 s, 1,0 s und 0,2 s. Die längste Schwingungsdauer gehört also zur kleinsten Eigenfrequenz.',
    fw: 'Bei einem Fadenpendel hängt die Schwingungsdauer von der Fadenlänge ab. Die Masse des Pendelkörpers spielt dagegen keine Rolle.',
  }),
  val({
    key: r('schaukel-takt'),
    q: 'Ein Kind schwingt auf einer Schaukel und führt in 20 Sekunden 10 Schwingungen aus, ohne dass jemand nachhilft. Mit welcher Frequenz müsste man die Schaukel anstoßen, um Resonanz zu erreichen?',
    value: 0.5,
    unit: 'Hz',
    kind: 'decimal',
    eps: 0.01,
    why: 'Die Eigenfrequenz ist 10 Schwingungen : 20 s = 0,5 Schwingungen pro Sekunde. Für Resonanz muss man genau in diesem Takt anstoßen, also alle 2 Sekunden einmal.',
    fw: 'Zum Aufschaukeln muss man im Takt der Eigenfrequenz anstoßen, und zwar zum richtigen Zeitpunkt. Zu schnelles oder zu langsames Anstoßen bremst die Schaukel eher.',
  }),
  val({
    key: r('stimmgabel-mitschwingen'),
    q: 'Eine Stimmgabel tönt mit 440 Hz und bringt eine zweite, gleich gestimmte Stimmgabel zum Mitschwingen. Wie viele Schwingungen führt die zweite Stimmgabel in 0,5 Sekunden aus?',
    value: 220,
    unit: '',
    kind: 'integer',
    why: 'Bei Resonanz schwingt die zweite Gabel mit der Frequenz des Erregers, also mit 440 Hz. In 0,5 s sind das 440 · 0,5 = 220 Schwingungen.',
    fw: 'Ein Resonator schwingt immer mit der Frequenz des Erregers, nicht mit einer eigenen. Nur die Stärke des Mitschwingens hängt davon ab, wie gut die Frequenzen übereinstimmen.',
  }),
  val({
    key: r('pendel-periode'),
    q: 'Ein Pendel hat die Eigenfrequenz 0,25 Hz. Wie lange dauert eine Schwingung?',
    value: 4,
    unit: 's',
    kind: 'integer',
    why: 'Die Frequenz 0,25 Hz bedeutet 0,25 Schwingungen pro Sekunde. Eine Schwingung dauert dann 1 s : 0,25 = 4 s.',
    fw: 'Periodendauer und Frequenz sind Kehrwerte voneinander. Wenn man die eine Größe kennt, erhält man die andere durch Teilen von 1 durch den Wert.',
  }),
  mc({
    key: r('bruecke-gleichschritt'),
    q: 'Marschierende Soldaten müssen beim Überqueren einer kleinen Brücke den Gleichschritt aufheben. Warum?',
    right: 'Der gleichmäßige Takt der Schritte könnte der Eigenfrequenz der Brücke entsprechen. Sie würde dann immer stärker schwingen.',
    wrong: [
      'Im Gleichschritt belasten die Soldaten die Brücke mit dem doppelten Gewicht.',
      'Im Gleichschritt gehen die Soldaten zu schnell, die Brücke wird heiß.',
      'Der Gleichschritt erzeugt Infraschall, der die Brücke zersetzt.',
    ],
    why: 'Jeder Schritt ist ein kleiner Anstoß. Passt der Takt zur Eigenfrequenz der Brücke, schaukelt sich die Schwingung auf und kann Schäden verursachen. Wenn jeder einzeln geht, gibt es keinen gleichmäßigen Takt.',
    fw: 'Bauwerke wie Brücken, Türme und Masten haben Eigenfrequenzen. Treffen regelmäßige Anregungen wie Schritte oder Wind genau diese Frequenz, kann eine Resonanzkatastrophe entstehen.',
  }),
  ms({
    key: r('katastrophe-massnahmen'),
    q: 'Wie lässt sich eine Resonanzkatastrophe bei einem Bauwerk vermeiden?',
    right: [
      'Schwingungsdämpfer einbauen, die Schwingungsenergie aufnehmen.',
      'Die Eigenfrequenz durch Versteifen oder Zusatzmasse verschieben.',
      'Regelmäßige Anregungen im Bereich der Eigenfrequenz vermeiden.',
    ],
    wrong: [
      'Das Bauwerk ohne jede Dämpfung bauen.',
      'Die Anregung genau auf die Eigenfrequenz abstimmen.',
    ],
    why: 'Dämpfer verkleinern die Amplitude. Eine verschobene Eigenfrequenz liegt außerhalb der gefährlichen Anregungen. Wer regelmäßige Anregung vermeidet, nimmt dem Erreger die Wirkung. Ohne Dämpfung oder mit passender Anregung wird die Gefahr größer.',
    fw: 'Ingenieure berechnen die Eigenfrequenzen von Bauwerken und prüfen, welche Erreger auftreten können. Schwingungstilger in Hochhäusern und Brücken verringern gefährliche Ausschläge.',
  }),
  pm({
    key: r('situationen'),
    q: 'Resonanz kann nützlich oder schädlich sein. Ordne jeder Situation die Folge zu.',
    pairs: [
      ['Stimmgabel steht auf einem Resonanzkasten.', 'Der Ton wird lauter, klingt aber kürzer.'],
      ['Ein Weinglas wird mit einem lauten, passenden Ton angesungen.', 'Das Glas schwingt stark mit und kann zerspringen.'],
      ['Eine Waschmaschine schleudert bei einer bestimmten Drehzahl.', 'Das Gerät wackelt besonders stark.'],
      ['Eine Schaukel wird im Takt angestoßen.', 'Die Schwingweite wächst von Stoß zu Stoß.'],
    ],
    why: 'Der Resonanzkasten verstärkt den Ton, der Energievorrat der Gabel ist aber schneller aufgebraucht. Bei Glas, Waschmaschine und Schaukel trifft der Takt des Erregers die Eigenfrequenz, und die Schwingung schaukelt sich auf.',
    fw: 'Resonanz nutzt man bei Instrumenten gezielt. Bei Maschinen und Bauwerken versucht man sie zu vermeiden.',
  }),
  mc({
    key: r('kasten-kuerzer'),
    q: 'Eine angeschlagene Stimmgabel klingt auf einem Resonanzkasten lauter, aber kürzer als frei in der Hand. Wie lässt sich das erklären?',
    right: 'Der Kasten schwingt mit und strahlt mehr Schall ab, dadurch gibt die Gabel ihre Schwingungsenergie schneller ab.',
    wrong: [
      'Der Kasten erhöht die Frequenz der Gabel, sodass sie schneller schwingt.',
      'Der Kasten erzeugt zusätzliche Energie aus der Luft.',
      'Der Kasten dämpft die Gabel so, dass sie keine Energie mehr abgibt.',
    ],
    why: 'Die Energie der Stimmgabel ist begrenzt. Der Kasten überträgt sie über eine große Fläche an die Luft, der Ton wird lauter. Dafür ist die Energie früher aufgebraucht und der Ton klingt schneller aus.',
    fw: 'Ein Resonanzkörper erzeugt keine Energie. Er verteilt vorhandene Schwingungsenergie nur schneller und wirkungsvoller an die Luft.',
  }),
  pm({
    key: r('begriffe'),
    q: 'Ordne jedem Begriff die passende Erklärung zu.',
    pairs: [
      ['Erreger', 'Teil, der die Schwingung von außen antreibt'],
      ['Resonator', 'schwingungsfähiger Körper, der angeregt wird'],
      ['Eigenfrequenz', 'Frequenz, mit der ein Körper nach einem Anstoß von selbst schwingt'],
      ['Dämpfung', 'Verlust von Schwingungsenergie, zum Beispiel durch Reibung'],
    ],
    why: 'Der Erreger gibt den Takt vor, der Resonator folgt ihm. Die Eigenfrequenz gehört zum Resonator selbst. Die Dämpfung entzieht ihm laufend Energie und begrenzt die Amplitude.',
    fw: 'Diese vier Begriffe beschreiben jede erzwungene Schwingung. Wer sie kennt, kann Resonanzvorgänge bei Instrumenten, Bauwerken und Maschinen erklären.',
  }),
)

const resonanzGroups: Record<string, string> = {
  [r('kurve-spitze')]: r('szenario-resonanzkurve'),
  [r('kurve-daempfung')]: r('szenario-resonanzkurve'),
  [r('schaukel-takt')]: r('szenario-pendel-takt'),
  [r('pendel-periode')]: r('szenario-pendel-takt'),
  [r('bruecke-gleichschritt')]: r('szenario-bauwerk'),
  [r('katastrophe-massnahmen')]: r('szenario-bauwerk'),
}

// ─── ph-erg-schall-musikinstrumente-bau ────────────────────────────────────────

const i = K('instrumente')

const instrumente: Topic['generate'] = mixedVariants(
  mc({
    key: i('gummiband'),
    q: 'Du baust eine Gummiband-Gitarre aus einer Schuhschachtel. Wie klingt das Gummiband, wenn du es stärker auseinanderziehst und dann zupfst?',
    right: 'Der Ton wird höher.',
    wrong: ['Der Ton wird tiefer.', 'Der Ton bleibt gleich, er wird nur lauter.', 'Es entsteht gar kein Ton mehr.'],
    why: 'Ein stärker gespanntes Gummiband schwingt schneller. Die Frequenz steigt, und der Ton klingt höher. Bei einer Gitarre dreht man deshalb an den Wirbeln, um die Saiten höher zu stimmen.',
    fw: 'Die Tonhöhe einer Saite hängt von ihrer Spannung, Länge und Dicke ab. Man kann sie mit einfachen Mitteln ausprobieren.',
  }),
  mc({
    key: i('flaschenorgel-wasser'),
    q: 'Du bläst quer über die Öffnung einer Flasche. Dann füllst du Wasser nach, sodass die Flasche voller ist. Wie verändert sich der Ton?',
    right: 'Er wird höher, weil die Luftsäule über dem Wasser kürzer wird.',
    wrong: [
      'Er wird tiefer, weil das Wasser schwerer ist als Luft.',
      'Er bleibt gleich, weil die Flasche gleich groß bleibt.',
      'Er wird tiefer, weil die Luftsäule über dem Wasser länger wird.',
    ],
    why: 'Beim Anblasen schwingt die Luft in der Flasche. Mit mehr Wasser bleibt weniger Platz für die Luftsäule. Eine kürzere Luftsäule schwingt schneller und gibt einen höheren Ton.',
    fw: 'Bei Blasinstrumenten schwingt eine Luftsäule. Ihre Länge bestimmt die Tonhöhe: Lange Luftsäulen klingen tief, kurze hoch.',
  }),
  ms({
    key: i('saite-hoeher'),
    q: 'Mit welchen Änderungen klingt eine Saite höher? Alles andere bleibt dabei gleich.',
    right: ['Die Saite stärker spannen.', 'Die Saite mit dem Finger kürzer greifen.', 'Eine dünnere Saite aufziehen.'],
    wrong: ['Die Saite lockerer spannen.', 'Eine dickere Saite aufziehen.'],
    why: 'Stärkere Spannung, kürzere Länge und geringere Dicke lassen eine Saite schneller schwingen. Eine lockerere oder dickere Saite schwingt langsamer und klingt tiefer.',
    fw: 'Bei Saiteninstrumenten sind tiefe Töne meist an langen, dicken Saiten zu finden und hohe Töne an kurzen, dünnen. Beim Spielen verkürzt man die Saite mit den Fingern.',
  }),
  pm({
    key: i('anregung'),
    q: 'Wie wird bei diesen Instrumenten der Ton erzeugt? Ordne zu.',
    pairs: [
      ['Gitarre', 'Die Saiten werden gezupft.'],
      ['Geige', 'Die Saiten werden mit einem Bogen gestrichen.'],
      ['Trommel', 'Das Fell wird mit Schlägeln geschlagen.'],
      ['Panflöte', 'Man bläst quer über die Rohrenden.'],
    ],
    why: 'Saiten kann man zupfen, streichen oder anschlagen. Bei Trommeln schlägt man auf das Fell, bei Pfeifen und Flöten bläst man Luft über die Öffnung. In allen Fällen wird ein schwingungsfähiger Körper angeregt.',
    fw: 'Instrumente teilt man nach der Art der Schallerzeugung in Saiten-, Blas- und Schlaginstrumente ein. Die Art der Anregung beeinflusst auch den Klang.',
  }),
  pm({
    key: i('bauteile'),
    q: 'Viele Instrumente haben ähnliche Bauteile. Ordne jedem Bauteil seine Aufgabe zu.',
    pairs: [
      ['Steg', 'Gibt die Schwingung der Saiten an den Resonanzkörper weiter.'],
      ['Griffloch', 'Verkürzt beim Öffnen die schwingende Luftsäule.'],
      ['Wirbel', 'Spannt die Saite und stimmt sie.'],
      ['Schallloch', 'Lässt den Schall aus dem hohlen Korpus nach außen.'],
    ],
    why: 'Der Steg überträgt die Saitenschwingung auf den Korpus. Durch Löcher in Flöten wird die schwingende Luftsäule verkürzt. Mit den Wirbeln verändert man die Spannung, und das Schallloch lässt den Schall hinaus.',
    fw: 'Jedes Bauteil eines Instruments erfüllt eine bestimmte Aufgabe für die Schallerzeugung. Dazu gehören das Anregen, das Übertragen und das Abstrahlen.',
  }),
  val({
    key: i('pfeife-halbe-laenge'),
    q: 'In dieser Aufgabe gilt: Wird eine Pfeife auf die halbe Länge gekürzt, verdoppelt sich die Frequenz. Eine Pfeife von 40 cm Länge klingt mit 400 Hz. Welche Frequenz hat eine Pfeife von 20 cm Länge?',
    value: 800,
    unit: 'Hz',
    kind: 'integer',
    why: 'Die Länge wird halbiert, also wird die Frequenz verdoppelt: 400 Hz · 2 = 800 Hz. Die kürzere Pfeife klingt höher.',
    fw: 'Bei einer Panflöte sind die Pfeifen nach der Länge geordnet. Die kürzesten Pfeifen geben die höchsten Töne, die längsten die tiefsten.',
  }),
  val({
    key: i('pfeife-laenge-gesucht'),
    q: 'Bei einer Panflöte gilt in dieser Aufgabe: Länge mal Frequenz ist für alle Pfeifen gleich. Eine Pfeife von 30 cm Länge klingt mit 300 Hz. Wie lang muss eine Pfeife sein, die mit 900 Hz klingt?',
    value: 10,
    unit: 'cm',
    kind: 'integer',
    why: 'Länge mal Frequenz ergibt 30 cm · 300 Hz = 9 000. Für 900 Hz folgt die Länge 9 000 : 900 = 10 cm. Die dreifache Frequenz gehört zu einem Drittel der Länge.',
    fw: 'Bei gleicher Bauart wird die Frequenz einer Pfeife umso größer, je kürzer sie ist. Beim Bau einer Panflöte kann man damit die Längen vorab ausrechnen.',
  }),
  val({
    key: i('flasche-luftsaeule'),
    q: 'Eine Flasche für eine Flaschenorgel ist vereinfacht innen 25 cm hoch. Du füllst 8 cm Wasser ein. Wie lang ist die schwingende Luftsäule über dem Wasser?',
    value: 17,
    unit: 'cm',
    kind: 'integer',
    why: 'Die Luftsäule reicht vom Wasserspiegel bis zur Öffnung. Ihre Länge ist 25 cm − 8 cm = 17 cm.',
    fw: 'Für den Messplan einer Flaschenorgel notiert man für jede Flasche die Wasserhöhe und die Länge der Luftsäule. Mit mehr Wasser wird die Luftsäule kürzer.',
  }),
  click({
    key: i('diagramm-pfeifen'),
    q: 'Drei Pfeifen einer Panflöte sind 10 cm, 20 cm und 40 cm lang. Im Diagramm ist die Länge in Einheiten von 10 cm (waagerecht) gegen die Frequenz in Einheiten von 100 Hz (senkrecht) aufgetragen. Die Pfeifen mit 10 cm (800 Hz) und 20 cm (400 Hz) sind markiert. Es gilt: Halbe Länge bedeutet doppelte Frequenz. Wo liegt der Punkt der 40-cm-Pfeife?',
    points: [{ x: 4, y: 2 }],
    markers: [
      { x: 1, y: 8 },
      { x: 2, y: 4 },
    ],
    xRange: [0, 5],
    yRange: [0, 10],
    cell: 32,
    solution: 'Punkt (4 | 2)',
    why: 'Die Pfeife mit 40 cm ist doppelt so lang wie die mit 20 cm. Ihre Frequenz ist deshalb halb so groß: 400 Hz : 2 = 200 Hz. Das sind 2 Einheiten von 100 Hz, der Punkt liegt bei (4 | 2).',
    fw: 'Trägt man die Frequenz über der Länge auf, so fällt die Kurve zunächst steil und dann immer flacher ab. Messpunkte aus einem Messplan lassen diesen Zusammenhang erkennen.',
  }),
  cloze({
    key: i('luecke-luftsaeule'),
    q: 'Ergänze die Sätze über Blasinstrumente.',
    segments: ['Bei einer Flöte schwingt eine ', ' im Rohr. Je kürzer sie ist, desto ', ' klingt der Ton.'],
    accepted: [['Luftsäule', 'Luft'], ['höher']],
    solution: 'Luftsäule; höher',
    why: 'Beim Blasinstrument bringt der Luftstrom die Luft im Rohr zum Schwingen. Eine kürzere Luftsäule schwingt schneller, deshalb wird der Ton höher.',
    fw: 'Bei Blasinstrumenten schwingt keine Saite, sondern ein anderer Körper im Rohr. Löcher im Rohr verändern die schwingende Länge beim Spielen.',
  }),
  mc({
    key: i('gedeckt-offen'),
    q: 'Zwei Orgelpfeifen sind gleich lang. Die eine ist oben offen, die andere oben verschlossen (gedeckt). Was stimmt?',
    right: 'Die gedeckte Pfeife klingt tiefer, etwa eine Oktave unter der offenen.',
    wrong: [
      'Die offene Pfeife klingt tiefer, etwa eine Oktave unter der gedeckten.',
      'Beide klingen gleich hoch, nur die gedeckte ist leiser.',
      'Die gedeckte Pfeife klingt höher, weil weniger Luft schwingt.',
    ],
    why: 'Bei einer gedeckten Pfeife legt die Schwingung einen doppelt so langen Weg zurück wie bei einer offenen. Die Frequenz ist deshalb nur halb so groß, der Ton liegt eine Oktave tiefer. Man spart so Länge bei tiefen Orgeltönen.',
    fw: 'Bei Pfeifen unterscheidet man offene und gedeckte Bauart. Eine Oktave bedeutet, dass sich die Frequenz verdoppelt oder halbiert.',
  }),
  val({
    key: i('gedeckt-frequenz'),
    q: 'Eine offene Pfeife klingt mit 400 Hz. Eine gleich lange gedeckte Pfeife klingt in dieser Aufgabe eine Oktave tiefer, also mit der halben Frequenz. Welche Frequenz hat sie?',
    value: 200,
    unit: 'Hz',
    kind: 'integer',
    why: 'Eine Oktave tiefer bedeutet die halbe Frequenz: 400 Hz : 2 = 200 Hz.',
    fw: 'Oktaven sind in der Musik besonders wichtig: Zwei Töne im Abstand einer Oktave haben das Frequenzverhältnis 2 zu 1. Sie klingen sehr ähnlich, nur in verschiedener Höhe.',
  }),
  srt({
    key: i('sort-panfloete'),
    q: 'Die Pfeifen einer Panflöte sind 14 cm, 28 cm, 7 cm und 21 cm lang. Ordne sie nach der Tonhöhe. Beginne mit dem tiefsten Ton.',
    inOrder: ['Pfeife, 28 cm lang', 'Pfeife, 21 cm lang', 'Pfeife, 14 cm lang', 'Pfeife, 7 cm lang'],
    why: 'Je kürzer die Pfeife ist, desto höher klingt sie. Die längste Pfeife mit 28 cm gibt also den tiefsten Ton, die kürzeste mit 7 cm den höchsten.',
    fw: 'Bei einer Panflöte stehen die Pfeifen nach ihrer Länge geordnet nebeneinander. Man bläst quer über die Öffnungen, und die Luftsäule im Rohr schwingt.',
  }),
  mc({
    key: i('klangfarbe'),
    q: 'Eine Geige und eine Flöte spielen denselben Ton mit gleicher Tonhöhe und gleicher Lautstärke. Trotzdem erkennst du die Instrumente am Klang. Woran liegt das?',
    right: 'Jedes Instrument erzeugt zusätzlich verschieden starke Obertöne, die die Klangfarbe bestimmen.',
    wrong: [
      'Der Grundton der Geige hat eine andere Frequenz als der der Flöte.',
      'Die Geige schwingt in Luft, die Flöte im Vakuum.',
      'Die beiden Instrumente unterscheiden sich nur in der Lautstärke.',
    ],
    why: 'Neben dem Grundton klingen auch Obertöne mit, deren Stärke vom Instrument abhängt. Daraus ergibt sich ein jeweils eigenes Klangbild. Grundton und Lautstärke sind hier gleich, die Klangfarbe nicht.',
    fw: 'Ein Instrumentenklang besteht aus dem Grundton und mehreren Obertönen mit höheren Frequenzen. Das Mischungsverhältnis nennt man Klangfarbe.',
  }),
  pm({
    key: i('bauplan'),
    q: 'Aus Alltagsgegenständen kann man einfache Instrumente bauen. Ordne zu, was jeweils entsteht.',
    pairs: [
      ['Schuhschachtel mit Gummibändern', 'Gummiband-Gitarre'],
      ['Flaschen mit unterschiedlich viel Wasser', 'Flaschenorgel'],
      ['Strohhalme verschiedener Länge, nebeneinander geklebt', 'Panflöte'],
      ['Töpfe und Dosen mit Kochlöffeln', 'Schlagzeug aus Haushaltsgegenständen'],
    ],
    why: 'Gespannte Gummibänder schwingen wie Saiten, Luftsäulen in Flaschen oder Strohhalmen wie Pfeifen. Töpfe und Dosen sind Schlaginstrumente, die beim Anschlagen schwingen.',
    fw: 'Zum Bau eigener Instrumente genügen oft einfache Dinge. Wichtig ist, dass ein Teil gut schwingen kann und sich Länge, Spannung oder Füllung verändern lassen.',
  }),
  srt({
    key: i('sort-bauschritte'),
    q: 'Bringe die Arbeitsschritte beim Bau und Prüfen einer Flaschenorgel in eine sinnvolle Reihenfolge. Beginne mit dem ersten Schritt.',
    inOrder: [
      'Mehrere gleiche Flaschen bereitstellen',
      'Die Flaschen unterschiedlich hoch mit Wasser füllen',
      'Quer über die Flaschenöffnungen blasen',
      'Töne vergleichen und die Wasserhöhen notieren',
    ],
    why: 'Zuerst braucht man das Material. Dann werden die Flaschen verschieden hoch gefüllt, danach erzeugt man die Töne. Zum Schluss vergleicht man sie und hält die Messwerte im Messplan fest.',
    fw: 'Beim Experimentieren plant man erst den Aufbau, führt dann den Versuch durch und wertet ihn zuletzt aus. Ein Messplan hilft, die Werte nicht zu verwechseln.',
  }),
  srt({
    key: i('sort-saiten'),
    q: 'Vier Saiten sind gleich stark gespannt. Ordne sie nach der Tonhöhe. Beginne mit dem tiefsten Ton.',
    inOrder: [
      'dicke Saite, ganze Länge',
      'mitteldicke Saite, ganze Länge',
      'dünne Saite, ganze Länge',
      'dünne Saite, auf halber Länge gegriffen',
    ],
    why: 'Dickere Saiten schwingen langsamer und klingen tiefer als dünnere. Wenn man eine Saite mit dem Finger auf die halbe Länge verkürzt, steigt die Frequenz auf das Doppelte. Deshalb klingt die gegriffene dünne Saite am höchsten.',
    fw: 'Tonhöhe und Saitenbau hängen zusammen: Dicke und lange Saiten klingen tief. Mit den Fingern verkürzt man die schwingende Länge und erzeugt so höhere Töne.',
  }),
)

const instrumenteGroups: Record<string, string> = {
  [i('gummiband')]: i('szenario-saitenspannung'),
  [i('saite-hoeher')]: i('szenario-saitenspannung'),
  [i('gedeckt-offen')]: i('szenario-gedeckt'),
  [i('gedeckt-frequenz')]: i('szenario-gedeckt'),
}

export const SCHALL_ERZEUGUNG: Topic['generate'] = withScenarioGroups(erzeugungGroups, erzeugung)
export const SCHALL_RESONANZ: Topic['generate'] = withScenarioGroups(resonanzGroups, resonanz)
export const SCHALL_INSTRUMENTE: Topic['generate'] = withScenarioGroups(instrumenteGroups, instrumente)
