/**
 * Physik-Ergaenzungspool, Gruppe Strahlung, Teil 1:
 *   - ph-erg-strahl-atommodell     (Niveau hs, mitnutzbar fuer rs)
 *   - ph-erg-strahl-halbwertszeit  (Niveau hs, mitnutzbar fuer rs)
 *
 * Alle Aufgaben handgeschrieben (eigene Formulierungen). dedupeKey: `ph:erg:strahl:<slug>:<fakt>`.
 * Zahlenwerte (Halbwertszeiten, Groessenverhaeltnisse) sind Naeherungen und stehen, wo sie gebraucht
 * werden, als "in dieser Aufgabe gegeben" im Text.
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { K, bar, ce, click, cloze, mc, ms, nl, pm, srt, val, withScenarioGroups } from './physikErgStrahlKit'
import { cdSamplesFromFunction, cdVariant } from './physikErgWidgetKit'

// ─── ph-erg-strahl-atommodell ──────────────────────────────────────────────────

const a = K('atommodell')

const atommodell: Topic['generate'] = mixedVariants(
  mc({
    key: a('masse-im-kern'),
    q: 'Wo befindet sich fast die gesamte Masse eines Atoms?',
    right: 'Im winzigen Atomkern, der aus Protonen und Neutronen besteht.',
    wrong: [
      'In der Atomhülle, weil die Elektronen so schwer sind.',
      'Gleichmäßig verteilt im ganzen Atom.',
      'In den Elektronen, die den Kern umkreisen.',
    ],
    why: 'Protonen und Neutronen sind jeweils fast 2 000-mal so schwer wie ein Elektron. Weil sie im Kern sitzen, steckt dort fast die ganze Masse des Atoms. Die Hülle mit den leichten Elektronen trägt dazu kaum etwas bei.',
    fw: 'Ein Atom besteht aus einem sehr kleinen, schweren Kern und einer Hülle aus Elektronen. Die Masse des Atoms liegt praktisch ganz im Kern.',
  }),
  pm({
    key: a('teilchen-eigenschaften'),
    q: 'Ordne jedem Teilchen zu, wo es sich im Atom befindet und welche Ladung es hat.',
    leftTitle: 'Teilchen',
    rightTitle: 'Ort und Ladung',
    pairs: [
      ['Proton', 'im Kern, positiv geladen'],
      ['Neutron', 'im Kern, elektrisch neutral'],
      ['Elektron', 'in der Hülle, negativ geladen'],
    ],
    why: 'Protonen und Neutronen bilden den Kern. Das Proton trägt eine positive Ladung, das Neutron ist ungeladen. Die Elektronen bewegen sich in der Hülle und sind negativ geladen.',
    fw: 'Die Bausteine des Atoms unterscheiden sich in Ort, Ladung und Masse. Im Kern sitzen Protonen und Neutronen, die Elektronen gehören zur Hülle.',
  }),
  val({
    key: a('elektronen-kohlenstoff'),
    q: 'Ein neutrales Kohlenstoffatom hat im Kern 6 Protonen. Wie viele Elektronen hat seine Hülle?',
    value: 6,
    unit: '',
    kind: 'integer',
    why: 'Ein Atom ist nach außen neutral. Die positiven Ladungen der Protonen werden deshalb von ebenso vielen negativen Elektronen ausgeglichen: 6 Protonen, also 6 Elektronen.',
    fw: 'In einem neutralen Atom ist die Zahl der Elektronen gleich der Zahl der Protonen.',
  }),
  val({
    key: a('neutronen-natrium'),
    q: 'Ein Natriumatom hat die Ordnungszahl 11 und die Massenzahl 23. Wie viele Neutronen hat sein Kern?',
    value: 12,
    unit: '',
    kind: 'integer',
    why: 'Die Massenzahl 23 ist die Anzahl aller Teilchen im Kern. Davon sind 11 Protonen (Ordnungszahl). Es bleiben 23 − 11 = 12 Neutronen.',
    fw: 'Massenzahl = Protonenzahl + Neutronenzahl. Die Ordnungszahl gibt die Zahl der Protonen an.',
  }),
  val({
    key: a('massenzahl-sauerstoff'),
    q: 'Der Kern eines Sauerstoffatoms enthält 8 Protonen und 8 Neutronen. Wie groß ist die Massenzahl?',
    value: 16,
    unit: '',
    kind: 'integer',
    why: 'Die Massenzahl zählt alle Teilchen im Kern: 8 Protonen + 8 Neutronen = 16.',
    fw: 'Protonen und Neutronen heißen zusammen Nukleonen. Ihre Anzahl ist die Massenzahl.',
  }),
  srt({
    key: a('modelle-zeitleiste'),
    q: 'Die Vorstellung vom Atom hat sich im Lauf der Zeit verändert. Bringe die Modelle in die Reihenfolge ihrer Entstehung (ältestes zuerst).',
    inOrder: [
      'Dalton: Atome sind kleine, unteilbare Kugeln',
      'Thomson: Atom als Kugel mit eingelagerten Elektronen',
      'Rutherford: winziger Kern und große Hülle',
      'Bohr: Elektronen kreisen auf bestimmten Schalen',
    ],
    why: 'John Dalton stellte sich Atome um 1808 als unteilbare Kugeln vor. Um 1903 entwickelte Thomson sein Modell mit eingelagerten Elektronen. Rutherford fand 1911 den Atomkern. Niels Bohr ordnete die Elektronen 1913 auf Schalen an.',
    fw: 'Neue Messungen und Experimente führten dazu, dass Modelle des Atoms verbessert oder ersetzt wurden.',
  }),
  pm({
    key: a('modelle-forscher'),
    q: 'Ordne jedem Forscher die Kernaussage seines Atommodells zu.',
    leftTitle: 'Forscher',
    rightTitle: 'Modell',
    pairs: [
      ['Dalton', 'Atome sind unteilbare Kugeln.'],
      ['Thomson', 'Elektronen stecken in einer positiv geladenen Kugel.'],
      ['Rutherford', 'Fast die ganze Masse liegt in einem winzigen Kern.'],
      ['Bohr', 'Elektronen bewegen sich auf festen Schalen um den Kern.'],
    ],
    why: 'Jedes Modell fasst zusammen, was zu seiner Zeit über das Atom bekannt war. Dalton: Kugeln. Thomson: Elektronen in positiver Masse. Rutherford: Kern und Hülle. Bohr: Elektronen auf Schalen.',
    fw: 'Atommodelle sind Vorstellungen, die Beobachtungen erklären sollen. Wenn neue Messungen nicht mehr passen, wird das Modell erweitert.',
  }),
  mc({
    key: a('rutherford-folgerung'),
    q: 'Beim Streuversuch von Rutherford fliegen fast alle Alphateilchen ungehindert durch eine hauchdünne Goldfolie. Nur sehr wenige werden stark abgelenkt. Was folgerte Rutherford daraus?',
    right: 'Ein Atom ist fast leer. Seine Masse und positive Ladung sitzen in einem sehr kleinen Kern.',
    wrong: [
      'Ein Atom ist eine massive Kugel, die gleichmäßig mit Masse gefüllt ist.',
      'Gold hat keine Atome, sondern besteht aus einer zusammenhängenden Masse.',
      'Alphateilchen sind zu schwer, um mit Atomen zu wechselwirken.',
    ],
    why: 'Wenn die Masse gleichmäßig verteilt wäre, würden alle Teilchen abgelenkt. Weil fast alle ungehindert hindurchfliegen, muss das Atom überwiegend leer sein. Die wenigen starken Ablenkungen zeigen einen sehr kleinen, schweren und positiv geladenen Kern.',
    fw: 'Rutherford und seine Mitarbeiter beschossen dünne Goldfolie mit Alphateilchen. Aus der Verteilung der abgelenkten Teilchen schloss er auf einen kleinen Atomkern.',
  }),
  ce({
    key: a('rutherford-beobachtungen'),
    q: 'Ordne jeder Beobachtung aus dem Streuversuch die Folgerung zu.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Folgerung',
    pairs: [
      ['Fast alle Alphateilchen fliegen geradeaus durch die Folie.', 'Der größte Teil des Atoms ist leer.'],
      ['Einzelne Teilchen werden stark abgelenkt oder zurückgeworfen.', 'Im Atom gibt es einen sehr kleinen, schweren Kern.'],
      ['Die Alphateilchen werden vom Kern abgestoßen.', 'Der Kern ist positiv geladen.'],
    ],
    why: 'Der freie Durchflug zeigt, dass Atome überwiegend leer sind. Starke Ablenkung und Rückprall deuten auf einen kleinen Kern mit großer Masse. Alphateilchen sind positiv geladen, ihre Abstoßung zeigt die positive Ladung des Kerns.',
    fw: 'Aus Messungen werden Schlüsse auf den Bau des Atoms gezogen. Das ist typisch für die Modellbildung in der Physik.',
  }),
  cloze({
    key: a('luecke-kern-huelle'),
    q: 'Ergänze die Sätze über den Bau eines Atoms.',
    segments: [
      'Im Atomkern befinden sich Protonen und ',
      '. Die ',
      ' bewegen sich in der Atomhülle.',
    ],
    accepted: [['Neutronen'], ['Elektronen']],
    solution: 'Neutronen; Elektronen',
    why: 'Der Kern besteht aus Protonen und Neutronen. Die negativ geladenen Elektronen bilden die Atomhülle.',
    fw: 'Kern und Hülle unterscheiden sich stark in Größe und Masse. Der Kern ist klein und schwer, die Hülle groß und leicht.',
  }),
  val({
    key: a('groessenverhaeltnis-stadion'),
    q: 'Der Atomkern ist viel kleiner als das ganze Atom. In dieser Aufgabe gilt: Er ist 10 000-mal kleiner. Stell dir ein Atom so groß wie ein Fußballstadion mit 100 m Durchmesser vor. Wie groß wäre dann der Kern?',
    value: 1,
    unit: 'cm',
    kind: 'integer',
    why: '100 m : 10 000 = 0,01 m = 1 cm. Der Kern wäre also nur so groß wie eine Erbse. In Wirklichkeit ist der Kern sogar noch etwas kleiner im Verhältnis; für diese Aufgabe gilt der Faktor 10 000.',
    fw: 'Das Atom ist im Vergleich zum Kern riesig. Fast der ganze Raum eines Atoms ist leer und wird nur von den Elektronen der Hülle durchquert.',
  }),
  srt({
    key: a('groessen-ordnung'),
    q: 'Ordne nach der Größe (kleinstes zuerst).',
    inOrder: ['Atomkern', 'Atom', 'Bakterie', 'Sandkorn'],
    why: 'Ein Atomkern misst nur wenige Billiardstel Meter, ein Atom etwa ein Zehnmilliardstel Meter. Eine Bakterie ist mit etwa einem Millionstel Meter viel größer als ein Atom, und ein Sandkorn mit einem halben Millimeter ist noch größer.',
    fw: 'Atome sind mit bloßem Auge und selbst im Lichtmikroskop nicht zu sehen. Der Atomkern ist nochmals viel kleiner.',
  }),
  mc({
    key: a('isotope'),
    q: 'Kohlenstoff gibt es mit 6, 7 oder 8 Neutronen im Kern. Alle Atome haben 6 Protonen. Wie nennt man diese Atome?',
    right: 'Isotope des Kohlenstoffs: gleiche Protonenzahl, aber verschiedene Neutronenzahl.',
    wrong: [
      'Ionen des Kohlenstoffs: gleiche Neutronenzahl, aber verschiedene Elektronenzahl.',
      'Verschiedene Elemente, weil sich ihre Massenzahl unterscheidet.',
      'Moleküle, weil sie aus mehreren Teilchen bestehen.',
    ],
    why: 'Das Element wird durch die Protonenzahl festgelegt. Atome mit gleicher Protonenzahl, aber verschiedener Neutronenzahl, sind Isotope desselben Elements. Sie haben verschiedene Massenzahlen.',
    fw: 'Isotope eines Elements verhalten sich chemisch fast gleich, ihre Kerne unterscheiden sich aber in der Masse und manchmal in der Stabilität.',
  }),
  val({
    key: a('neutronen-c14'),
    q: 'Das Kohlenstoff-Isotop C-14 hat die Massenzahl 14 und die Ordnungszahl 6. Wie viele Neutronen enthält sein Kern?',
    value: 8,
    unit: '',
    kind: 'integer',
    why: 'Massenzahl minus Ordnungszahl ergibt die Neutronenzahl: 14 − 6 = 8 Neutronen.',
    fw: 'Die Zahl hinter dem Elementnamen (C-14) ist die Massenzahl. Die Ordnungszahl bleibt für alle Isotope eines Elements gleich.',
  }),
  ms({
    key: a('atom-aussagen'),
    q: 'Welche Aussagen über den Aufbau eines Atoms stimmen?',
    right: [
      'Ein Atom ist nach außen elektrisch neutral.',
      'Der Atomkern ist im Vergleich zum ganzen Atom sehr klein.',
      'Die Zahl der Protonen bestimmt das Element.',
    ],
    wrong: [
      'Im Atomkern befinden sich auch Elektronen.',
      'Neutronen sind negativ geladen.',
    ],
    why: 'Protonen und Elektronen heben sich in der Ladung auf, deshalb ist das Atom neutral. Der Kern ist winzig gegenüber der Hülle. Die Protonenzahl (Ordnungszahl) legt fest, um welches Element es sich handelt. Elektronen sind in der Hülle, und Neutronen sind ungeladen.',
    fw: 'Kern aus Protonen und Neutronen, Hülle aus Elektronen: Dieses Bild geht auf Rutherford zurück.',
  }),
  pm({
    key: a('begriffe-kernphysik'),
    q: 'Ordne jedem Begriff die passende Erklärung zu.',
    leftTitle: 'Begriff',
    rightTitle: 'Erklärung',
    pairs: [
      ['Ordnungszahl', 'Anzahl der Protonen im Kern'],
      ['Massenzahl', 'Anzahl der Protonen und Neutronen zusammen'],
      ['Isotope', 'Atome mit gleicher Ordnungszahl, aber verschiedener Massenzahl'],
      ['Atomhülle', 'Raum, in dem sich die Elektronen bewegen'],
    ],
    why: 'Die Ordnungszahl zählt die Protonen und legt das Element fest. Die Massenzahl zählt Protonen und Neutronen. Isotope unterscheiden sich nur in der Neutronenzahl. Die Hülle gehört den Elektronen.',
    fw: 'Mit Ordnungszahl und Massenzahl lässt sich jeder Kern genau beschreiben.',
  }),
  mc({
    key: a('modellgrenzen'),
    q: 'Das Schalenmodell von Bohr erklärt viele Beobachtungen, zum Beispiel beim Wasserstoff, aber nicht alles bei größeren Atomen. Was sagt das über Modelle?',
    right: 'Ein Modell ist eine vereinfachte Vorstellung. Es gilt nur für bestimmte Beobachtungen und kann später verbessert werden.',
    wrong: [
      'Ein Modell ist ein exaktes Foto der Wirklichkeit und darf nie geändert werden.',
      'Ein Modell, das nicht alles erklärt, war von Anfang an falsch und nutzlos.',
      'Ein Modell ist erst gültig, wenn man das Atom mit bloßem Auge sieht.',
    ],
    why: 'Modelle vereinfachen, damit man etwas verstehen und vorhersagen kann. Wenn neue Beobachtungen nicht mehr passen, wird das Modell erweitert oder ersetzt. Das Bohrsche Modell war deshalb ein wichtiger Schritt, aber nicht das Ende.',
    fw: 'Atome sind zu klein, um sie direkt zu sehen. Deshalb arbeitet man mit Modellen, die an Messungen geprüft werden.',
  }),
  pm({
    key: a('modellgrenzen-zuordnen'),
    q: 'Jedes Atommodell konnte etwas nicht erklären. Ordne jedem Modell seine Grenze zu.',
    leftTitle: 'Modell',
    rightTitle: 'Grenze',
    pairs: [
      ['Daltons Kugelmodell', 'Es erklärt nicht, dass Atome elektrisch geladene Teilchen enthalten.'],
      ['Thomsons Modell', 'Es erklärt nicht, warum einzelne Alphateilchen stark abgelenkt werden.'],
      ['Rutherfords Kern-Hülle-Modell', 'Es erklärt nicht, warum die Elektronen nicht in den Kern stürzen.'],
      ['Bohrs Schalenmodell', 'Es beschreibt größere Atome nur ungenau.'],
    ],
    why: 'Mit jedem Schritt wurden Erklärungslücken kleiner, aber keines der Modelle war vollständig. Dalton kannte keine Elektronen, Thomson kannte keinen Kern, Rutherford keine festen Schalen, und Bohrs Schalen passen genau nur bei sehr einfachen Atomen.',
    fw: 'Die Entwicklung der Atommodelle zeigt, wie Forschung arbeitet: Ein Modell wird getestet, seine Grenzen werden sichtbar und es wird verbessert.',
  }),
)

const atommodellGroups: Record<string, string> = {
  [a('rutherford-folgerung')]: a('szenario-rutherford'),
  [a('rutherford-beobachtungen')]: a('szenario-rutherford'),
  [a('modellgrenzen')]: a('szenario-modellgrenzen'),
  [a('modellgrenzen-zuordnen')]: a('szenario-modellgrenzen'),
  [a('groessenverhaeltnis-stadion')]: a('szenario-groesse'),
  [a('groessen-ordnung')]: a('szenario-groesse'),
}

// ─── ph-erg-strahl-halbwertszeit ───────────────────────────────────────────────

const h = K('hwz')

const halbwertszeit: Topic['generate'] = mixedVariants(
  val({
    key: h('kerne-zwei-hwz'),
    q: 'Eine Probe enthält 100 000 radioaktive Kerne. Die Halbwertszeit beträgt 5 Tage. Wie viele unzerfallene Kerne sind nach 10 Tagen noch vorhanden?',
    value: 25000,
    unit: '',
    kind: 'integer',
    why: '10 Tage sind 10 : 5 = 2 Halbwertszeiten. Nach der ersten bleiben 50 000 Kerne, nach der zweiten 25 000 Kerne.',
    fw: 'Nach jeder Halbwertszeit hat sich die Zahl der unzerfallenen Kerne halbiert.',
  }),
  val({
    key: h('masse-drei-hwz'),
    q: 'Von 160 mg eines radioaktiven Stoffes mit einer Halbwertszeit von 3 Tagen ist nach 9 Tagen noch ein Teil unzerfallen. Wie viel Milligramm sind das?',
    value: 20,
    unit: 'mg',
    kind: 'integer',
    why: '9 Tage sind 3 Halbwertszeiten. 160 mg → 80 mg → 40 mg → 20 mg.',
    fw: 'Die Halbierung wiederholt sich nach jeder Halbwertszeit. Aus 160 mg werden nacheinander 80, 40 und 20 mg.',
  }),
  val({
    key: h('anzahl-hwz'),
    q: 'Von 64 Gramm einer radioaktiven Substanz sind noch 4 Gramm unzerfallen. Wie viele Halbwertszeiten sind vergangen?',
    value: 4,
    unit: '',
    kind: 'integer',
    why: 'Halbieren, bis 4 erreicht sind: 64 → 32 → 16 → 8 → 4. Das sind 4 Halbierungen, also 4 Halbwertszeiten.',
    fw: 'Man kann die Halbierungsfolge auch rückwärts nutzen, um die vergangene Zeit abzuzählen.',
  }),
  val({
    key: h('iod-achtel'),
    q: 'Iod-131 wird in der Medizin eingesetzt. In dieser Aufgabe beträgt seine Halbwertszeit 8 Tage. Nach wie vielen Tagen ist nur noch ein Achtel der Kerne unzerfallen?',
    value: 24,
    unit: 'Tage',
    kind: 'integer',
    why: 'Ein Achtel erreicht man nach 3 Halbierungen: 1 → 1/2 → 1/4 → 1/8. Das sind 3 Halbwertszeiten, also 3 · 8 Tage = 24 Tage.',
    fw: 'Nach n Halbwertszeiten ist noch der Bruchteil (1/2)^n der Kerne übrig, also 1/2, 1/4, 1/8, 1/16 und so weiter.',
  }),
  val({
    key: h('technetium-18h'),
    q: 'In der Diagnostik wird Technetium-99m verwendet. In dieser Aufgabe hat es eine Halbwertszeit von 6 Stunden. Ein Patient erhält eine Menge von 80 Einheiten. Wie viele Einheiten sind nach 18 Stunden noch aktiv?',
    value: 10,
    unit: 'Einheiten',
    kind: 'integer',
    why: '18 Stunden sind 3 Halbwertszeiten. 80 → 40 → 20 → 10. Es sind noch 10 Einheiten übrig.',
    fw: 'Stoffe mit kurzer Halbwertszeit zerfallen schnell. Deshalb belasten sie den Körper nur kurz.',
  }),
  val({
    key: h('c14-alter'),
    q: 'Lebende Bäume enthalten einen bekannten Anteil an Kohlenstoff-14. Eine Holzprobe hat nur noch ein Viertel dieses Anteils. In dieser Aufgabe beträgt die Halbwertszeit von C-14 5 700 Jahre. Wie alt ist das Holz?',
    value: 11400,
    unit: 'Jahre',
    kind: 'integer',
    why: 'Ein Viertel bedeutet zwei Halbierungen (1 → 1/2 → 1/4), also 2 Halbwertszeiten. 2 · 5 700 Jahre = 11 400 Jahre.',
    fw: 'Bei der C-14-Methode vergleicht man den Anteil des radioaktiven C-14 in einer Probe mit dem Anteil in lebenden Organismen. Nach dem Tod wird kein neues C-14 mehr aufgenommen.',
  }),
  cdVariant({
    key: h('kurve-punkte'),
    question: 'Zu Beginn (Zeit 0) sind 16 Tausend Kerne unzerfallen, die Halbwertszeit beträgt 1 Zeiteinheit. Waagerecht ist die Zeit in Halbwertszeiten, senkrecht die Zahl der unzerfallenen Kerne in Tausend aufgetragen. Zeichne die Zerfallskurve von 0 bis 4 Halbwertszeiten.',
    xAxis: { min: 0, max: 5, step: 1, label: 'Zeit in Halbwertszeiten' },
    yAxis: { min: 0, max: 16, step: 2, label: 'Kerne in Tausend' },
    domain: [0, 4],
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 16 * 0.5 ** t, 0, 4, 33) },
    keyXs: [1, 2, 3],
    tolerance: { abs: 1.3 },
    features: [
      { type: 'startsAt', y: 16, tol: 1.3 },
      { type: 'monotonic', dir: 'decreasing', from: 0, to: 4 },
    ],
    solution: 'Fallende Kurve durch (0 | 16), (1 | 8), (2 | 4), (3 | 2) und (4 | 1), zuerst steil, dann immer flacher.',
    explanation: 'Nach jeder Halbwertszeit halbiert sich die Zahl: 16 → 8 → 4 → 2 → 1 (in Tausend). Die Kurve fällt zuerst steil und dann immer flacher, eine Gerade wäre falsch.',
    fw: 'Die Zerfallskurve fällt nie senkrecht auf null. Sie nähert sich der waagerechten Achse an, weil immer wieder die Hälfte übrig bleibt.',
  }),
  cdVariant({
    key: h('kurve-iod'),
    question: 'Eine Probe enthält anfangs 100 % des Iod-Isotops I-131. In dieser Aufgabe beträgt seine Halbwertszeit 8 Tage. Zeichne, wie der Anteil der noch nicht zerfallenen Kerne in den ersten 32 Tagen abnimmt.',
    xAxis: { min: 0, max: 32, step: 8, label: 'Zeit t in Tagen' },
    yAxis: { min: 0, max: 100, step: 20, label: 'unzerfallene Kerne in %' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 100 * 0.5 ** (t / 8), 0, 32, 65) },
    keyXs: [8, 16, 24],
    tolerance: { abs: 7 },
    features: [
      { type: 'startsAt', y: 100, tol: 7 },
      { type: 'monotonic', dir: 'decreasing', from: 0, to: 32 },
    ],
    solution: 'Fallende Kurve durch 100 % bei 0 Tagen, 50 % bei 8 Tagen, 25 % bei 16 Tagen, etwa 12 % bei 24 Tagen und etwa 6 % bei 32 Tagen.',
    explanation: 'Nach jeder Halbwertszeit von 8 Tagen halbiert sich der Anteil: 100 %, 50 %, 25 %, 12,5 %, 6,25 %. Die Kurve wird immer flacher und erreicht die Null nie ganz.',
    fw: 'Bei der Zerfallskurve ist die Zeit bis zur Halbierung überall gleich lang. Deshalb liegen die Punkte nach 8, 16 und 24 Tagen auf der Kurve in gleichen Abständen der Höhe 1/2, 1/4 und 1/8.',
  }),
  click({
    key: h('hwz-ablesen'),
    q: 'Das Diagramm zeigt die Zahl der unzerfallenen Kerne (in Tausend, senkrecht) eines Stoffes in Abhängigkeit von der Zeit (in Tagen, waagerecht). Zu Beginn sind es 8 Tausend. Markiert sind die Messpunkte bei 0, 3, 6 und 9 Tagen mit den Werten 8, 4, 2 und 1 Tausend. Tippe den Punkt an, bei dem zum ersten Mal nur noch die Hälfte des Anfangswerts vorhanden ist. Dieser Punkt zeigt die Halbwertszeit.',
    points: [{ x: 3, y: 4 }],
    markers: [
      { x: 0, y: 8, label: 'A' },
      { x: 6, y: 2, label: 'C' },
      { x: 9, y: 1, label: 'D' },
    ],
    xRange: [0, 10],
    yRange: [0, 9],
    cell: 28,
    instruction: 'Tippe den fehlenden Punkt der Kurve an, der die Halbwertszeit anzeigt:',
    solution: '(3 | 4), also eine Halbwertszeit von 3 Tagen',
    why: 'Anfangs sind es 8 Tausend Kerne. Die Hälfte davon sind 4 Tausend. Diesen Wert erreicht die Kurve bei 3 Tagen. Die Halbwertszeit beträgt daher 3 Tage. Zur Kontrolle: Nach 6 Tagen sind es 2 Tausend, also wieder die Hälfte.',
    fw: 'Am Zerfallsdiagramm liest man die Halbwertszeit ab, indem man die Zeit sucht, bei der nur noch die Hälfte des Anfangswerts übrig ist.',
  }),
  bar({
    key: h('balken-80'),
    q: 'Zu Beginn sind 80 radioaktive Kerne vorhanden. Baue das Balkendiagramm: Wie viele unzerfallene Kerne sind zu Beginn und nach 1, 2 und 3 Halbwertszeiten noch da?',
    categories: ['Start', '1 HWZ', '2 HWZ', '3 HWZ'],
    data: [80, 40, 20, 10],
    yMax: 80,
    step: 10,
    yLabel: 'Kerne',
    visual: 'Anfangszahl der Kerne: 80\nHWZ = Halbwertszeit',
    solution: 'Start 80, 1 HWZ 40, 2 HWZ 20, 3 HWZ 10',
    why: 'Bei jeder Halbwertszeit halbiert sich die Zahl: 80 → 40 → 20 → 10.',
    fw: 'Die Balken werden von links nach rechts jeweils halb so hoch. Das ist ein typisches Bild für einen exponentiellen Abfall.',
  }),
  bar({
    key: h('balken-64'),
    q: 'Eine Probe enthält anfangs 64 Gramm eines radioaktiven Stoffes. Stelle die noch unzerfallene Masse zu Beginn und nach 1, 2 und 3 Halbwertszeiten als Balken dar.',
    categories: ['Start', '1 HWZ', '2 HWZ', '3 HWZ'],
    data: [64, 32, 16, 8],
    yMax: 64,
    step: 8,
    yLabel: 'Masse in g',
    visual: 'Anfangsmasse: 64 g\nHWZ = Halbwertszeit',
    solution: 'Start 64 g, 1 HWZ 32 g, 2 HWZ 16 g, 3 HWZ 8 g',
    why: '64 g → 32 g → 16 g → 8 g. Pro Halbwertszeit bleibt die Hälfte der Masse übrig.',
    fw: 'Die Halbwertszeit gilt für jede beliebige Menge: Immer halbiert sich der noch vorhandene Rest.',
  }),
  nl({
    key: h('zeitstrahl'),
    q: 'Ein radioaktiver Stoff hat eine Halbwertszeit von 12 Jahren. Trage auf der Zeitachse ein, nach wie vielen Jahren noch die Hälfte, noch ein Viertel und noch ein Achtel der Kerne vorhanden ist.',
    min: 0,
    max: 40,
    step: 20,
    snap: 4,
    tolerance: 2,
    items: [
      { id: 'a', label: 'Hälfte', value: 12 },
      { id: 'b', label: 'Viertel', value: 24 },
      { id: 'c', label: 'Achtel', value: 36 },
    ],
    instruction: 'Ziehe jede Beschriftung an die passende Zeit (in Jahren).',
    solution: 'Hälfte nach 12 Jahren, Viertel nach 24 Jahren, Achtel nach 36 Jahren',
    why: 'Nach 1 Halbwertszeit (12 Jahre) ist die Hälfte übrig, nach 2 (24 Jahre) ein Viertel, nach 3 (36 Jahre) ein Achtel.',
    fw: 'Die Zeitpunkte liegen in gleichen Abständen, nämlich jeweils eine Halbwertszeit auseinander.',
  }),
  pm({
    key: h('hwz-anwendungen'),
    q: 'Je nach Anwendung braucht man Stoffe mit passender Halbwertszeit. Ordne zu.',
    leftTitle: 'Anwendung',
    rightTitle: 'passende Halbwertszeit',
    pairs: [
      ['Untersuchung im Körper (Tracer)', 'einige Stunden'],
      ['Altersbestimmung von Holz aus der Steinzeit', 'einige tausend Jahre'],
      ['Altersbestimmung von sehr altem Gestein', 'Milliarden Jahre'],
      ['Strahlender Müll, der sicher gelagert werden muss', 'Jahrtausende und länger'],
    ],
    why: 'Ein Tracer soll nach der Untersuchung schnell zerfallen, damit der Patient nicht lange bestrahlt wird. Für das Alter von Holz passt C-14 mit einigen tausend Jahren, für Gestein braucht man Stoffe mit Milliarden Jahren. Atommüll strahlt oft sehr lange.',
    fw: 'Halbwertszeiten reichen von Sekundenbruchteilen bis zu Milliarden Jahren. Sie entscheiden, wofür sich ein Stoff eignet und wie lange man ihn sicher lagern muss.',
  }),
  srt({
    key: h('hwz-sortieren'),
    q: 'Ordne die Stoffe nach ihrer Halbwertszeit (kürzeste zuerst). Die Werte sind gerundet und in dieser Aufgabe gegeben.',
    inOrder: [
      'Technetium-99m (6 Stunden)',
      'Iod-131 (8 Tage)',
      'Kohlenstoff-14 (5 700 Jahre)',
      'Uran-238 (4,5 Milliarden Jahre)',
    ],
    why: '6 Stunden sind weniger als 8 Tage. 8 Tage sind weniger als 5 700 Jahre. Und 5 700 Jahre sind sehr viel weniger als 4,5 Milliarden Jahre.',
    fw: 'Wer Zeitangaben in verschiedenen Einheiten vergleicht, rechnet am besten alles in dieselbe Einheit um.',
  }),
  mc({
    key: h('hwz-restmenge'),
    q: 'Ein Stoff hat eine Halbwertszeit von 4 Tagen. Nach 8 Tagen sagt ein Schüler: Jetzt ist alles zerfallen. Was stimmt?',
    right: 'Das stimmt nicht: Nach 8 Tagen sind 2 Halbwertszeiten vergangen, es ist noch ein Viertel der Kerne übrig.',
    wrong: [
      'Das stimmt: Nach zwei Halbwertszeiten ist alles zerfallen.',
      'Das stimmt nicht: Es ist noch die Hälfte der Kerne übrig.',
      'Das stimmt nicht: Es sind noch drei Viertel der Kerne übrig.',
    ],
    why: 'Eine Halbwertszeit bedeutet, dass die Hälfte zerfällt, nicht alles. Nach 4 Tagen ist noch die Hälfte da, nach 8 Tagen noch ein Viertel.',
    fw: 'Die Halbwertszeit ist nicht die Zeit bis zum vollständigen Zerfall. Es bleibt immer wieder die Hälfte des Rests übrig.',
  }),
  mc({
    key: h('hwz-unabhaengig-menge'),
    q: 'Eine Probe hat 1 g Radium, eine andere 1 kg Radium. Welche Aussage über die Halbwertszeit ist richtig?',
    right: 'Beide Proben haben dieselbe Halbwertszeit, denn sie hängt nur vom Stoff ab, nicht von der Menge.',
    wrong: [
      'Die größere Probe hat eine längere Halbwertszeit, weil mehr Kerne da sind.',
      'Die kleinere Probe hat eine längere Halbwertszeit, weil sie weniger Kerne hat.',
      'Die Halbwertszeit hängt davon ab, wie warm die Probe ist.',
    ],
    why: 'Die Halbwertszeit ist eine Eigenschaft des Stoffes (genauer des Kerns). In der größeren Probe zerfallen in derselben Zeit mehr Kerne, aber ebenfalls die Hälfte der vorhandenen.',
    fw: 'Äußere Bedingungen wie Druck oder Temperatur ändern die Halbwertszeit nicht.',
  }),
  cloze({
    key: h('luecke-bruchteile'),
    q: 'Ergänze die Sätze über die Halbierung.',
    segments: [
      'Nach einer Halbwertszeit ist noch ',
      ' der Kerne unzerfallen, nach zwei Halbwertszeiten noch ',
      '.',
    ],
    accepted: [
      ['die Hälfte', 'Hälfte', 'ein Halb', 'ein halb', '1/2', 'halb'],
      ['ein Viertel', 'Viertel', '1/4', 'ein Vierter'],
    ],
    solution: 'die Hälfte; ein Viertel',
    why: 'Nach der ersten Halbwertszeit bleibt die Hälfte übrig. Nach der zweiten wird diese Hälfte noch einmal halbiert: ein Viertel des Anfangswerts.',
    fw: 'Die Bruchteile verkleinern sich der Reihe nach: 1/2, 1/4, 1/8, 1/16.',
  }),
  ce({
    key: h('kurz-lang-folgen'),
    q: 'Die Länge der Halbwertszeit hat Folgen. Ordne jeder Eigenschaft die passende Folge zu.',
    leftTitle: 'Eigenschaft',
    rightTitle: 'Folge',
    pairs: [
      ['sehr kurze Halbwertszeit', 'Die Strahlung ist stark, hört aber schnell auf. Das ist gut für Diagnose.'],
      ['sehr lange Halbwertszeit', 'Die Strahlung ist schwächer, hält aber extrem lange an. Das erschwert die Entsorgung.'],
      ['nach 10 Halbwertszeiten', 'Nur noch etwa ein Tausendstel der Kerne ist übrig.'],
    ],
    why: 'Kurzlebige Stoffe geben ihre Strahlung schnell ab, belasten den Körper also nur kurz. Langlebige Stoffe müssen sehr lange sicher gelagert werden. Nach 10 Halbierungen bleibt 1/1 024 übrig, also gut ein Tausendstel.',
    fw: 'Auch nach vielen Halbwertszeiten geht die Zahl der Kerne nie ganz auf null, sie wird nur sehr klein.',
  }),
)

const hwzGroups: Record<string, string> = {
  [h('balken-80')]: h('szenario-balken'),
  [h('balken-64')]: h('szenario-balken'),
  [h('kurve-punkte')]: h('szenario-kurve'),
  [h('hwz-ablesen')]: h('szenario-kurve'),
}

export const STRAHL_ATOMMODELL: Topic['generate'] = withScenarioGroups(atommodellGroups, atommodell)
export const STRAHL_HALBWERTSZEIT: Topic['generate'] = withScenarioGroups(hwzGroups, halbwertszeit)
