/**
 * Physik-Ergaenzungspool, Gruppe Mechanik, Teil 4 (B-Themen): einfache Niveaus fuer Kraefte,
 * freien Fall, Schweredruck/Hydraulik, Beschleunigung, Gravitation, F = m a, Goldene Regel,
 * Ballonauftrieb. Handgeschrieben, dedupeKey `ph:erg:mech:<slug>:<fakt>`.
 * Konventionen: g = 10 m/s^2 bzw. 10 N/kg (in den Aufgaben genannt), Wasser 1000 kg/m^3;
 * weitere Stoffwerte (Luft, Helium, Ortsfaktoren) stehen als "in dieser Aufgabe gegeben" im Text.
 */
import { makeKit, withScenarioGroups } from './physikErgMechKit'
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { cdSamplesFromFunction, cdVariant, swVariant } from './physikErgWidgetKit'

// ═══ 15. Kräfte als Pfeile (hs) ═════════════════════════════════════════════════
const KP = makeKit('kraefte-pfeil-addieren')

const kraeftePfeilAddieren: Topic['generate'] = mixedVariants(
  () =>
    KP.num({
      f: 'tauziehen-diff',
      q: 'Beim Tauziehen zieht Mannschaft A mit 300 N nach links und Mannschaft B mit 250 N nach rechts. Wie groß ist die resultierende Kraft auf das Seil? Gib sie in N an.',
      v: 50,
      u: 'N',
      e: 'Die Kräfte zeigen in entgegengesetzte Richtungen, man subtrahiert: 300 N − 250 N = 50 N. Die Resultierende zeigt nach links, zur stärkeren Mannschaft.',
      fw: 'Bei entgegengesetzten Kräften ist die Resultierende die Differenz der Beträge. Sie zeigt in die Richtung der größeren Kraft.',
    }),
  () =>
    KP.num({
      f: 'schlepper-summe',
      q: 'Zwei Schlepper ziehen ein Schiff in dieselbe Richtung, einer mit 400 N, der andere mit 600 N. Wie groß ist die Gesamtkraft auf das Schiff? Gib sie in N an.',
      v: 1000,
      u: 'N',
      e: 'Gleiche Richtung: Die Beträge werden addiert: 400 N + 600 N = 1 000 N.',
      fw: 'Kräfte in gleicher Richtung addiert man. Die Resultierende zeigt ebenfalls in diese Richtung.',
    }),
  () =>
    KP.num({
      f: 'massstab-pfeil',
      q: 'Ein Kraftpfeil ist 4 cm lang. Der Maßstab lautet: 1 cm entspricht 50 N. Wie groß ist die dargestellte Kraft? Gib sie in N an.',
      v: 200,
      u: 'N',
      e: 'Kraft = 4 · 50 N = 200 N.',
      fw: 'Die Länge des Kraftpfeils gibt den Betrag der Kraft an. Der Maßstab sagt, wie viel N einem Zentimeter entsprechen.',
    }),
  () =>
    KP.num({
      f: 'pfeillaenge',
      q: 'Eine Kraft von 300 N soll als Pfeil gezeichnet werden. Der Maßstab lautet: 1 cm entspricht 100 N. Wie lang muss der Pfeil sein? Gib die Länge in cm an.',
      v: 3,
      u: 'cm',
      e: 'Länge = 300 N : 100 N/cm = 3 cm.',
      fw: 'Beim Zeichnen rechnet man den Betrag mit dem Maßstab in eine Pfeillänge um.',
    }),
  () =>
    KP.num({
      f: 'gleichgewicht-gegenkraft',
      q: 'Eine Kiste wird mit 500 N nach links gezogen und bleibt in Ruhe. Mit welcher Kraft wirkt die Reibung insgesamt nach rechts? Gib sie in N an.',
      v: 500,
      u: 'N',
      e: 'Bleibt die Kiste in Ruhe, ist die resultierende Kraft null. Die Reibung muss also gleich groß, aber entgegengesetzt sein: 500 N.',
      fw: 'Kräftegleichgewicht: Die Summe aller Kräfte ist null. Dann bleibt ein Körper in Ruhe oder bewegt sich gleichförmig.',
    }),
  () =>
    KP.draw({
      f: 'draw-resultierende-gleich',
      q: 'Zwei Kräfte greifen im Punkt (1|2) an und zeigen beide nach rechts: F₁ mit 2 Kästchen Länge, F₂ mit 3 Kästchen Länge. Zeichne die resultierende Kraft als Strecke von (1|2) aus.',
      xMax: 7,
      yMax: 4,
      segments: [[1, 2, 6, 2]],
      tools: ['select', 'point', 'segment', 'delete'],
      sol: 'Strecke von (1|2) nach (6|2)',
      instr: 'Zeichne die Resultierende:',
      e: 'Gleiche Richtung: Die Längen addieren sich: 2 + 3 = 5 Kästchen. Die Resultierende reicht von (1|2) bis (6|2).',
      fw: 'Die Resultierende ersetzt die einzelnen Kräfte durch eine einzige Kraft mit derselben Wirkung.',
    }),
  () =>
    KP.draw({
      f: 'draw-resultierende-entgegen',
      q: 'Zwei Kräfte greifen im Punkt (3|2) an: F₁ zeigt nach rechts und ist 4 Kästchen lang, F₂ zeigt nach links und ist 1 Kästchen lang. Zeichne die resultierende Kraft als Strecke von (3|2) aus.',
      xMax: 8,
      yMax: 4,
      segments: [[3, 2, 6, 2]],
      tools: ['select', 'point', 'segment', 'delete'],
      sol: 'Strecke von (3|2) nach (6|2)',
      instr: 'Zeichne die Resultierende:',
      e: 'Entgegengesetzt: Die Länge ist 4 − 1 = 3 Kästchen. Die Resultierende zeigt nach rechts und reicht von (3|2) bis (6|2).',
      fw: 'Bei entgegengesetzten Kräften zeigt die Resultierende in die Richtung der größeren Kraft.',
    }),
  () =>
    KP.click({
      f: 'click-parallelogramm',
      q: 'Zwei Kräfte greifen im Ursprung (0|0) an: F₁ zeigt 3 Kästchen nach rechts, F₂ zeigt 2 Kästchen nach oben. Zeichnet man das Kräfteparallelogramm, endet die Resultierende in der gegenüberliegenden Ecke. Tippe diese Ecke an.',
      points: [[3, 2]],
      xMax: 5,
      yMax: 4,
      markers: [
        { x: 3, y: 0 },
        { x: 0, y: 2 },
      ],
      sol: '(3|2)',
      e: 'Das Parallelogramm hat die Ecken (0|0), (3|0), (0|2) und (3|2). Die Resultierende führt vom Ursprung zur gegenüberliegenden Ecke (3|2).',
      fw: 'Zwei Kräfte mit verschiedenen Richtungen setzt man zeichnerisch mit dem Kräfteparallelogramm zusammen.',
    }),
  () =>
    KP.ms({
      f: 'ms-kraftpfeil',
      q: 'Welche Aussagen über Kraftpfeile sind richtig?',
      ok: ['Die Länge des Pfeils zeigt den Betrag der Kraft.', 'Der Pfeil beginnt im Angriffspunkt der Kraft.'],
      bad: ['Die Farbe des Pfeils gibt die Richtung der Kraft an.', 'Alle Kräfte werden mit gleich langen Pfeilen gezeichnet.'],
      e: 'Ein Kraftpfeil zeigt Angriffspunkt, Richtung und Betrag. Die Länge gehört zum Betrag, die Pfeilspitze zur Richtung.',
      fw: 'Eine Kraft ist durch Betrag, Richtung und Angriffspunkt bestimmt. Der Pfeil stellt alle drei dar.',
    }),
  (rng) =>
    KP.pair(rng, {
      f: 'pair-situation-resultierende',
      q: 'Ordne jeder Situation die resultierende Kraft zu.',
      left: ['Zwei gleich starke Kinder ziehen in entgegengesetzte Richtungen an einem Seil.', 'Zwei Pferde ziehen mit 500 N und 400 N einen Wagen nach vorn.', 'Auf einen Körper wirken 5 N nach rechts und 3 N nach links.'],
      right: ['null (Gleichgewicht)', '900 N nach vorn', '2 N nach rechts'],
      e: 'Gleich große, entgegengesetzte Kräfte heben sich auf. In gleicher Richtung addiert man (500 + 400 = 900), in entgegengesetzter bildet man die Differenz (5 − 3 = 2).',
      fw: 'Zusammensetzen von Kräften: gleiche Richtung addieren, entgegengesetzte Richtung subtrahieren.',
    }),
  (rng) =>
    KP.mc(rng, {
      f: 'mc-tauziehen-gleich',
      q: 'Beim Tauziehen zieht jede Mannschaft mit 800 N. Das Seil bewegt sich nicht. Warum?',
      ok: 'Die beiden Kräfte sind gleich groß und entgegengesetzt, ihre Resultierende ist null.',
      bad: ['Es wirkt auf das Seil gar keine Kraft.', 'Die beiden Kräfte addieren sich zu 1 600 N, das Seil ist dadurch blockiert.', 'Die Kräfte wirken am selben Körper nach unten.'],
      e: 'Das Seil erfährt von beiden Seiten je 800 N in entgegengesetzter Richtung. Die Resultierende beträgt 800 N − 800 N = 0 N, das Seil bleibt in Ruhe.',
      fw: 'Ein Körper bleibt in Ruhe, wenn sich alle auf ihn wirkenden Kräfte aufheben.',
    }),
  () =>
    KP.cloze({
      f: 'cloze-addieren-subtrahieren',
      q: 'Ergänze die Regel zum Zusammensetzen von Kräften.',
      segs: ['Kräfte gleicher Richtung ', ' man, Kräfte entgegengesetzter Richtung ', ' man.'],
      acc: [['addiert', 'addieren', 'zählt zusammen'], ['subtrahiert', 'subtrahieren', 'zieht ab']],
      sol: 'addiert; subtrahiert',
      e: 'Gleiche Richtung: Beträge werden addiert. Entgegengesetzte Richtung: Der kleinere Betrag wird vom größeren abgezogen.',
      fw: 'Das gilt für Kräfte auf einer gemeinsamen Wirkungslinie. Bei schrägen Richtungen nutzt man das Kräfteparallelogramm.',
    }),
  () =>
    KP.txt({
      f: 'txt-resultierende',
      q: 'Wie heißt die einzelne Kraft, die dieselbe Wirkung hat wie mehrere Kräfte zusammen?',
      acc: ['Resultierende', 'resultierende Kraft', 'Gesamtkraft'],
      sol: 'Resultierende (resultierende Kraft)',
      e: 'Die Kraft, die mehrere Einzelkräfte ersetzt, nennt man Resultierende.',
      fw: 'Ist die Resultierende null, herrscht Kräftegleichgewicht.',
    }),
  (rng) =>
    KP.sort(rng, {
      f: 'sort-resultierende',
      q: 'Ordne die Fälle nach der Größe der resultierenden Kraft. Die kleinste steht zuerst.',
      items: [
        '4 N und 4 N in entgegengesetzter Richtung',
        '5 N und 3 N in entgegengesetzter Richtung',
        '5 N und 3 N in gleicher Richtung',
        '6 N und 6 N in gleicher Richtung',
      ],
      sol: '0 N < 2 N < 8 N < 12 N',
      e: '4 N − 4 N = 0 N; 5 N − 3 N = 2 N; 5 N + 3 N = 8 N; 6 N + 6 N = 12 N.',
      fw: 'Die Resultierende hängt von den Beträgen und von den Richtungen der Einzelkräfte ab.',
    }),
  () =>
    KP.nl({
      f: 'nl-resultierende',
      q: 'Drei Körper erhalten jeweils zwei Kräfte auf einer Geraden: A: 10 N und 20 N in gleicher Richtung. B: 40 N und 15 N in entgegengesetzter Richtung. C: 20 N und 15 N in entgegengesetzter Richtung. Setze die Beträge der Resultierenden (in N) auf die Skala.',
      min: 0,
      max: 40,
      step: 10,
      snap: 5,
      items: [
        { id: 'a', label: 'A', value: 30 },
        { id: 'b', label: 'B', value: 25 },
        { id: 'c', label: 'C', value: 5 },
      ],
      sol: 'A: 30 N, B: 25 N, C: 5 N',
      e: 'A: 10 N + 20 N = 30 N. B: 40 N − 15 N = 25 N. C: 20 N − 15 N = 5 N.',
      fw: 'Gleiche Richtung addieren, entgegengesetzte subtrahieren.',
    }),
)

// ═══ 16. Freier Fall (hs) ═══════════════════════════════════════════════════════
const FF = makeKit('freier-fall-einfach')

const freierFallEinfach: Topic['generate'] = withScenarioGroups(
  {
    [FF.dk('v-nach-2s')]: 'ph:erg:mech:szenario-ff-v-nach-t',
    [FF.dk('v-nach-3s')]: 'ph:erg:mech:szenario-ff-v-nach-t',
    [FF.dk('nl-v-nach-t')]: 'ph:erg:mech:szenario-ff-v-nach-t',
    [FF.dk('draw-v-t')]: 'ph:erg:mech:szenario-ff-v-nach-t',
  },
  mixedVariants(
    (rng) =>
      FF.mc(rng, {
        f: 'mc-vakuum-feder-stein',
        q: 'Eine Feder und ein Stein fallen gleichzeitig in einem luftleeren Raum. Was beobachtet man?',
        ok: 'Beide kommen gleichzeitig unten an.',
        bad: ['Der Stein kommt zuerst unten an.', 'Die Feder kommt zuerst unten an.', 'Beide bleiben schweben.'],
        e: 'Ohne Luft gibt es keinen Luftwiderstand. Dann fallen alle Körper gleich schnell, unabhängig von Masse und Form.',
        fw: 'Dass eine Feder an der Luft langsamer fällt als ein Stein, liegt am Luftwiderstand, nicht an der Masse.',
      }),
    () =>
      FF.num({
        f: 'v-nach-2s',
        q: 'Ein Stein fällt aus der Ruhe. Rechne mit g = 10 m/s² (ohne Luftwiderstand). Wie groß ist seine Geschwindigkeit nach 2 s? Gib sie in m/s an.',
        v: 20,
        u: 'm/s',
        e: 'v = g · t = 10 m/s² · 2 s = 20 m/s.',
        fw: 'Beim freien Fall wächst die Geschwindigkeit jede Sekunde um etwa 10 m/s (genauer 9,81 m/s²).',
      }),
    () =>
      FF.num({
        f: 'v-nach-3s',
        q: 'Ein Apfel fällt vom Baum, die Fallzeit beträgt 3 s. Rechne mit g = 10 m/s² und ohne Luftwiderstand. Mit welcher Geschwindigkeit kommt er unten an? Gib sie in m/s an.',
        v: 30,
        u: 'm/s',
        e: 'v = g · t = 10 m/s² · 3 s = 30 m/s. Das sind 108 km/h; in der Praxis ist die Fallzeit bei einem Apfel viel kürzer.',
        fw: 'Je länger der Fall dauert, desto größer wird die Geschwindigkeit.',
      }),
    () =>
      FF.num({
        f: 'zeit-aus-v',
        q: 'Ein frei fallender Körper hat am Ende 40 m/s erreicht. Rechne mit g = 10 m/s². Wie lange ist er schon gefallen? Gib die Zeit in s an.',
        v: 4,
        u: 's',
        e: 't = v : g = 40 m/s : 10 m/s² = 4 s.',
        fw: 'Aus v = g · t folgt t = v : g.',
      }),
    () =>
      FF.num({
        f: 'zuwachs-pro-sekunde',
        q: 'Um wie viel m/s wächst die Geschwindigkeit eines frei fallenden Körpers jede Sekunde (gerundet auf eine ganze Zahl)?',
        v: 10,
        u: 'm/s',
        e: 'Die Fallbeschleunigung beträgt g ≈ 9,81 m/s², gerundet 10 m/s². Die Geschwindigkeit wächst also jede Sekunde um etwa 10 m/s.',
        fw: 'Die Fallbeschleunigung g = 9,81 m/s² gilt auf der Erdoberfläche in Mitteleuropa ohne Luftwiderstand.',
      }),
    () =>
      FF.txt({
        f: 'txt-freier-fall',
        q: 'Wie nennt man die Bewegung eines Körpers, der nur unter dem Einfluss der Erdanziehung und ohne Luftwiderstand aus der Ruhe fällt?',
        acc: ['freier Fall', 'freien Fall', 'Freier Fall'],
        sol: 'freier Fall',
        e: 'Die Fallbewegung ohne Luftwiderstand heißt freier Fall.',
        fw: 'Beim freien Fall wirkt nur die Gewichtskraft. Er ist eine gleichmäßig beschleunigte Bewegung.',
      }),
    (rng) =>
      FF.sort(rng, {
        f: 'sort-fallhoehe',
        q: 'Ein Stein fällt aus verschiedenen Höhen ohne Luftwiderstand auf den Boden. Ordne die Höhen nach der Fallzeit, die kürzeste zuerst.',
        items: ['aus 1 m Höhe', 'aus 5 m Höhe', 'aus 20 m Höhe', 'aus 80 m Höhe'],
        sol: '1 m < 5 m < 20 m < 80 m',
        e: 'Je größer die Fallhöhe, desto länger dauert der Fall. Die Zeiten betragen etwa 0,45 s, 1 s, 2 s und 4 s.',
        fw: 'Je größer die Fallhöhe, desto größer sind Fallzeit und Endgeschwindigkeit (Je-desto-Zusammenhang).',
      }),
    cdVariant({
      key: FF.dk('draw-v-t'),
      question: 'Ein Stein fällt aus der Ruhe (g = 10 m/s², ohne Luftwiderstand). Zeichne das Diagramm der Geschwindigkeit über der Zeit von 0 bis 4 s (waagerecht: Zeit in s, senkrecht: Geschwindigkeit in m/s).',
      xAxis: { min: 0, max: 4, step: 1, label: 'Zeit t in s' },
      yAxis: { min: 0, max: 40, step: 10, label: 'Geschwindigkeit v in m/s' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => 10 * t, 0, 4, 17) },
      tolerance: { abs: 3 },
      features: [{ type: 'startsAt', y: 0, tol: 3 }],
      solution: 'Gerade durch den Ursprung: nach 1 s sind es 10 m/s, nach 2 s 20 m/s, nach 4 s 40 m/s.',
      explanation: 'v = g · t = 10 m/s² · t. Die Punkte (1|10), (2|20), (3|30) und (4|40) liegen auf einer Geraden durch den Ursprung.',
      fw: 'Im Geschwindigkeit-Zeit-Diagramm des freien Falls liegen die Punkte auf einer Geraden durch den Ursprung. Die Steigung der Geraden ist die Fallbeschleunigung.',
    }),
    swVariant({
      key: FF.dk('stoppuhr-fallzeit'),
      question: 'Eine Stahlkugel wird aus 20 m Höhe losgelassen und fällt frei nach unten. Miss mit der Stoppuhr, wie lange sie bis zum Boden braucht.',
      mode: 'measure',
      duration: 2,
      animation: { kind: 'fall', distanceLabel: 'h = 20 m' },
      solution: '2 s (±0,3 s)',
      explanation: 'Die Kugel braucht 2 s. Das passt zum freien Fall: Mit g = 10 m/s² fällt sie in 2 s gerade 5 m/s² · (2 s)² = 20 m tief.',
      fw: 'Beim freien Fall wächst die Fallstrecke schneller als die Zeit. Kurze Fallzeiten misst man von Hand nur ungenau, weil die Reaktionszeit des Menschen schon einige Zehntelsekunden beträgt.',
    }),
    (rng) =>
      FF.pair(rng, {
        f: 'cause-luftwiderstand',
        q: 'Ordne jedem Vorgang die Wirkung zu.',
        left: ['Ein Fallschirm öffnet sich.', 'Ein Blatt Papier wird zu einer Kugel zusammengeknüllt.', 'Hammer und Feder fallen auf dem Mond (ohne Lufthülle).'],
        right: ['Der Luftwiderstand wird größer, der Fall wird langsamer.', 'Es fällt schneller als das glatte Blatt.', 'Beide fallen gleichzeitig.'],
        cause: ['Vorgang', 'Wirkung'],
        e: 'Der Luftwiderstand bremst den Fall, besonders bei großer Fläche. Auf dem Mond gibt es keine Luft, daher fallen alle Körper gleich schnell.',
        fw: 'Der Luftwiderstand wächst mit der Fläche und der Geschwindigkeit des fallenden Körpers.',
      }),
    () =>
      FF.ms({
        f: 'ms-freier-fall-aussagen',
        q: 'Welche Aussagen über den freien Fall sind richtig?',
        ok: ['Die Geschwindigkeit wächst gleichmäßig an.', 'Im luftleeren Raum fallen alle Körper gleich schnell.'],
        bad: ['Schwere Körper fallen im Vakuum schneller als leichte.', 'Die Geschwindigkeit bleibt beim freien Fall konstant.'],
        e: 'Beim freien Fall nimmt die Geschwindigkeit mit der Zeit zu, und die Masse beeinflusst die Fallzeit nicht.',
        fw: 'Dass gleichzeitig losgelassene Körper im Vakuum gleichzeitig ankommen, zeigte Galilei mit Gedankenexperimenten.',
      }),
    (rng) =>
      FF.mc(rng, {
        f: 'mc-fallschirm',
        q: 'Warum fällt ein Fallschirmspringer mit geöffnetem Schirm viel langsamer?',
        ok: 'Die große Fläche des Schirms erzeugt einen großen Luftwiderstand.',
        bad: ['Mit Schirm wird er leichter.', 'Die Erde zieht ihn mit geöffnetem Schirm weniger an.', 'Der Schirm erzeugt zusätzliche Energie nach oben.'],
        e: 'Die Gewichtskraft bleibt gleich. Der Luftwiderstand wächst mit der Fläche und bremst den Fall, bis er mit der Gewichtskraft im Gleichgewicht steht.',
        fw: 'Erreicht der Luftwiderstand die Größe der Gewichtskraft, sinkt der Springer mit konstanter Geschwindigkeit.',
      }),
    () =>
      FF.nl({
        f: 'nl-v-nach-t',
        q: 'Ein Stein fällt aus der Ruhe (g = 10 m/s²). Setze seine Geschwindigkeiten nach 1 s, 2 s und 3 s auf die Skala (in m/s).',
        min: 0,
        max: 40,
        step: 10,
        snap: 5,
        items: [
          { id: 'a', label: '1 s', value: 10 },
          { id: 'b', label: '2 s', value: 20 },
          { id: 'c', label: '3 s', value: 30 },
        ],
        sol: 'nach 1 s: 10 m/s, nach 2 s: 20 m/s, nach 3 s: 30 m/s',
        e: 'Pro Sekunde kommen etwa 10 m/s hinzu: 10, 20, 30 m/s.',
        fw: 'Die Geschwindigkeit beim freien Fall ist proportional zur Fallzeit: v = g · t.',
      }),
    (rng) =>
      FF.mc(rng, {
        f: 'mc-mond-fall',
        q: 'Ein Astronaut lässt auf dem Mond einen Hammer fallen. Wie fällt er im Vergleich zur Erde ohne Luftwiderstand?',
        ok: 'Langsamer, weil die Anziehung des Mondes kleiner ist.',
        bad: ['Schneller, weil auf dem Mond keine Luft ist.', 'Genauso schnell, weil die Masse gleich bleibt.', 'Er schwebt, weil es keine Anziehung gibt.'],
        e: 'Die Fallbeschleunigung auf dem Mond (etwa 1,6 m/s²) ist kleiner als auf der Erde. Die fehlende Luft sorgt dafür, dass kein Luftwiderstand bremst.',
        fw: 'Die Fallbeschleunigung hängt vom Himmelskörper ab, nicht von der Masse des fallenden Körpers.',
      }),
    (rng) =>
      FF.sort(rng, {
        f: 'sort-fallschirm-ablauf',
        q: 'Bringe die Phasen eines Fallschirmsprungs in die richtige Reihenfolge.',
        items: [
          'Absprung aus dem Flugzeug',
          'Die Geschwindigkeit wächst, der Luftwiderstand nimmt zu.',
          'Der Schirm öffnet sich und bremst stark ab.',
          'Gleichmäßiges Sinken mit kleiner Geschwindigkeit',
          'Landung',
        ],
        sol: 'Absprung, schneller werden, Schirm öffnet, gleichmäßiges Sinken, Landung',
        e: 'Zuerst beschleunigt der Springer, dann bremst der geöffnete Schirm stark. Danach sinkt er mit gleichbleibender Geschwindigkeit, bis er landet.',
        fw: 'Beim gleichmäßigen Sinken sind Gewichtskraft und Luftwiderstand gleich groß.',
      }),
  ),
)

// ═══ 17. Schweredruck und Hydraulik (hs) ═════════════════════════════════════════
const SH = makeKit('schweredruck-hydraulik-einfach')

const schweredruckHydraulikEinfach: Topic['generate'] = withScenarioGroups(
  {
    [SH.dk('schweredruck-10m')]: 'ph:erg:mech:szenario-sh-schweredruck-wasser',
    [SH.dk('schweredruck-5m')]: 'ph:erg:mech:szenario-sh-schweredruck-wasser',
    [SH.dk('draw-druck-tiefe')]: 'ph:erg:mech:szenario-sh-schweredruck-wasser',
    [SH.dk('sort-tiefen')]: 'ph:erg:mech:szenario-sh-schweredruck-wasser',
    [SH.dk('hydraulik-kraft')]: 'ph:erg:mech:szenario-sh-presse',
    [SH.dk('hydraulik-weg')]: 'ph:erg:mech:szenario-sh-presse',
  },
  mixedVariants(
    () =>
      SH.num({
        f: 'druck-einfach',
        q: 'Eine Kraft von 200 N drückt senkrecht auf eine Fläche von 0,5 m². Wie groß ist der Druck? Gib ihn in Pa an (1 Pa = 1 N/m²).',
        v: 400,
        u: 'Pa',
        e: 'Druck = Kraft : Fläche = 200 N : 0,5 m² = 400 N/m² = 400 Pa.',
        fw: 'Der Druck p = F : A gibt an, wie stark eine Kraft auf eine Fläche wirkt. Die Einheit 1 Pa ist 1 N pro m².',
      }),
    () =>
      SH.num({
        f: 'schweredruck-10m',
        q: 'Ein Taucher ist 10 m tief im Wasser. Rechne mit der Dichte 1 000 kg/m³ und g = 10 N/kg (ohne Luftdruck). Wie groß ist der Schweredruck? Gib ihn in Pa an (p = ρ · g · h).',
        v: 100000,
        u: 'Pa',
        e: 'p = ρ · g · h = 1 000 kg/m³ · 10 N/kg · 10 m = 100 000 Pa (das sind 1 bar).',
        fw: 'Der Schweredruck wächst mit der Tiefe. Alle 10 m Wasser kommen etwa 1 bar hinzu.',
      }),
    () =>
      SH.num({
        f: 'schweredruck-5m',
        q: 'Ein Schwimmer taucht 5 m tief. Rechne mit der Dichte 1 000 kg/m³ und g = 10 N/kg (ohne Luftdruck). Wie groß ist der Schweredruck? Gib ihn in Pa an.',
        v: 50000,
        u: 'Pa',
        e: 'p = ρ · g · h = 1 000 kg/m³ · 10 N/kg · 5 m = 50 000 Pa.',
        fw: 'Der Schweredruck in einer Flüssigkeit hängt von der Dichte und der Tiefe ab, nicht von der Form des Gefäßes.',
      }),
    () =>
      SH.num({
        f: 'hydraulik-kraft',
        q: 'Eine hydraulische Presse hat einen kleinen Kolben mit 2 cm² Fläche und einen großen Kolben mit 20 cm². Auf den kleinen Kolben wirkt eine Kraft von 30 N. Welche Kraft entsteht am großen Kolben? Gib sie in N an.',
        v: 300,
        u: 'N',
        e: 'Der Druck ist überall gleich: p = 30 N : 2 cm² = 15 N/cm². Am großen Kolben: F = p · A = 15 N/cm² · 20 cm² = 300 N. Die Kraft wächst im Verhältnis der Flächen 1 : 10.',
        fw: 'In einer ruhenden Flüssigkeit breitet sich der Druck nach allen Seiten gleich aus. So kann eine kleine Kraft eine große Kraft erzeugen.',
      }),
    () =>
      SH.num({
        f: 'hydraulik-weg',
        q: 'Bei einer hydraulischen Presse ist die Fläche des großen Kolbens zehnmal so groß wie die des kleinen. Der kleine Kolben wird 10 cm nach unten gedrückt. Wie weit bewegt sich der große Kolben nach oben? Gib den Weg in cm an.',
        v: 1,
        u: 'cm',
        e: 'Die verdrängte Flüssigkeit hat das gleiche Volumen. Der große Kolben hat die zehnfache Fläche, also nur ein Zehntel des Weges: 10 cm : 10 = 1 cm.',
        fw: 'Was man an Kraft gewinnt, verliert man an Weg: Die Hydraulik spart keine Arbeit.',
      }),
    () =>
      SH.num({
        f: 'flaeche-gesucht',
        q: 'Auf eine Fläche wirkt die Kraft 600 N, der Druck beträgt 3 000 Pa. Wie groß ist die Fläche? Gib sie in m² an.',
        v: 0.2,
        dec: true,
        u: 'm²',
        sol: '0,2 m²',
        e: 'Aus p = F : A folgt A = F : p = 600 N : 3 000 N/m² = 0,2 m².',
        fw: 'Die Formel p = F : A lässt sich nach F oder A umstellen.',
      }),
    () =>
      SH.ms({
        f: 'ms-druck-fluessigkeit',
        q: 'Welche Aussagen über Druck in Flüssigkeiten sind richtig?',
        ok: ['Der Schweredruck nimmt mit der Tiefe zu.', 'In verbundenen Gefäßen steht die Flüssigkeit überall gleich hoch.'],
        bad: ['Der Schweredruck hängt von der Form des Gefäßes ab.', 'Der Druck in einer Flüssigkeit wirkt nur nach unten.'],
        e: 'Der Schweredruck hängt nur von Dichte und Tiefe ab und wirkt nach allen Seiten. In kommunizierenden Gefäßen stellt sich der gleiche Flüssigkeitsstand ein.',
        fw: 'Kommunizierende Gefäße sind unten verbundene Gefäße, zum Beispiel eine Gießkanne und ihr Tüllenrohr.',
      }),
    (rng) =>
      SH.pair(rng, {
        f: 'pair-anwendungen-prinzip',
        q: 'Ordne jeder Anwendung das passende Prinzip zu.',
        left: ['Hydraulische Bremse im Auto', 'Staumauer, die unten dicker ist', 'Gießkanne mit Tülle', 'Hebebühne in der Werkstatt'],
        right: ['Der Druck breitet sich in der Flüssigkeit überall gleich aus.', 'Der Schweredruck wächst mit der Tiefe.', 'Kommunizierende Gefäße haben gleichen Flüssigkeitsstand.', 'Kleine Kraft auf kleinen Kolben, große Kraft am großen Kolben.'],
        e: 'Die Bremse nutzt die gleichmäßige Druckausbreitung, die Staumauer den Schweredruck, die Gießkanne verbundene Gefäße, die Hebebühne das Flächenverhältnis der Kolben.',
        fw: 'Viele Geräte nutzen, dass Flüssigkeiten Druck weitergeben und mit der Tiefe stärkeren Druck erzeugen.',
      }),
    (rng) =>
      SH.sort(rng, {
        f: 'sort-tiefen',
        q: 'Ein Taucher befindet sich in verschiedenen Tiefen im Meer. Ordne die Tiefen nach dem Schweredruck, den kleinsten zuerst.',
        items: ['2 m tief', '5 m tief', '12 m tief', '30 m tief'],
        sol: '2 m < 5 m < 12 m < 30 m',
        e: 'Der Schweredruck wächst proportional zur Tiefe: Je tiefer, desto größer der Druck.',
        fw: 'Der Druck wächst in Wasser pro 10 m Tiefe um etwa 1 bar.',
      }),
    (rng) =>
      SH.mc(rng, {
        f: 'mc-ohren-tauchen',
        q: 'Ein Taucher spürt in größerer Tiefe stärkeren Druck auf den Ohren. Warum?',
        ok: 'Über ihm liegt mehr Wasser, dessen Gewicht den Druck erzeugt.',
        bad: ['Das Wasser ist weiter unten kälter und dadurch dichter als Eisen.', 'Seine Ohren werden mit der Tiefe größer.', 'Die Gewichtskraft des Tauchers wächst mit der Tiefe.'],
        e: 'Der Schweredruck entsteht durch das Gewicht der darüberliegenden Flüssigkeitssäule. Je tiefer, desto höher die Säule.',
        fw: 'Der Schweredruck p = ρ · g · h wächst linear mit der Tiefe h.',
      }),
    (rng) =>
      SH.pair(rng, {
        f: 'cause-druck-folgen',
        q: 'Ordne jeder Veränderung die Folge zu.',
        left: ['Der Taucher geht tiefer.', 'Die Fläche des großen Kolbens wird zehnmal so groß.', 'Der kleine Kolben wird 10 cm hinuntergedrückt (Flächenverhältnis 1 : 10).'],
        right: ['Der Schweredruck steigt.', 'Die Kraft am großen Kolben wird zehnmal so groß.', 'Der große Kolben bewegt sich nur 1 cm.'],
        cause: ['Veränderung', 'Folge'],
        e: 'Tiefer bedeutet größerer Druck. Das Flächenverhältnis legt sowohl das Kraftverhältnis als auch das umgekehrte Wegverhältnis fest.',
        fw: 'Bei der Hydraulik gilt: F₂ : F₁ = A₂ : A₁ und s₂ : s₁ = A₁ : A₂.',
      }),
    () =>
      SH.draw({
        f: 'draw-druck-tiefe',
        q: 'In Wasser wächst der Schweredruck um etwa 10 kPa je Meter Tiefe. Zeichne die Gerade im Diagramm (waagerecht: Tiefe in m, senkrecht: Druck in Einheiten zu 10 kPa) von der Tiefe 0 m bis 6 m.',
        xMax: 6,
        yMax: 6,
        segments: [[0, 0, 6, 6]],
        tools: ['select', 'point', 'segment', 'delete'],
        sol: 'Strecke von (0|0) nach (6|6)',
        instr: 'Zeichne die Gerade:',
        e: 'Pro Meter kommt 1 Einheit (10 kPa) hinzu. Bei 6 m sind es 6 Einheiten, also 60 kPa. Die Gerade verläuft von (0|0) nach (6|6).',
        fw: 'Der Schweredruck ist proportional zur Tiefe: Das Diagramm ist eine Ursprungsgerade.',
      }),
    () =>
      SH.cloze({
        f: 'cloze-schweredruck',
        q: 'Ergänze den Satz über den Schweredruck.',
        segs: ['Der Druck, den eine Flüssigkeit durch ihr eigenes Gewicht erzeugt, heißt ', 'druck. Er nimmt mit der ', ' zu.'],
        acc: [['Schwere', 'Schwere-'], ['Tiefe']],
        sol: 'Schwere(druck); Tiefe',
        e: 'Schweredruck entsteht durch die Gewichtskraft der darüberliegenden Flüssigkeit und wächst mit der Tiefe.',
        fw: 'Der Schweredruck hängt von der Dichte der Flüssigkeit, vom Ortsfaktor g und von der Tiefe ab.',
      }),
    () =>
      SH.txt({
        f: 'txt-kommunizierende-gefaesse',
        q: 'Wie nennt man Gefäße, die unten miteinander verbunden sind, so dass die Flüssigkeit von einem ins andere fließen kann?',
        acc: ['kommunizierende Gefäße', 'kommunizierende Gefaesse', 'verbundene Gefäße'],
        sol: 'kommunizierende Gefäße',
        e: 'Gefäße mit Flüssigkeitsverbindung heißen kommunizierende Gefäße. Die Flüssigkeit steht in allen Gefäßen gleich hoch.',
        fw: 'Das nutzt man bei Wasserwaagen aus Schläuchen und in Wassertürmen.',
      }),
    (rng) =>
      SH.pair(rng, {
        f: 'pair-druckeinheiten',
        q: 'Ordne jeder Druckangabe den gleichen Druck in Pa zu.',
        left: ['1 hPa', '1 N/cm²', '1 bar'],
        right: ['100 Pa', '10 000 Pa', '100 000 Pa'],
        e: '1 hPa = 100 Pa. 1 N/cm² = 10 000 N/m² = 10 000 Pa. 1 bar = 1 000 hPa = 100 000 Pa.',
        fw: 'Zum Umrechnen: 1 m² = 10 000 cm², daher ist 1 N/cm² gleich 10 000 N/m².',
      }),
  ),
)

// ═══ 18. Beschleunigung a = Δv/Δt (hs) ══════════════════════════════════════════
const BE = makeKit('beschleunigung-einfach')

const beschleunigungEinfach: Topic['generate'] = mixedVariants(
  () =>
    BE.num({
      f: 'anfahren-4',
      q: 'Ein Auto fährt an und erreicht nach 5 s die Geschwindigkeit 20 m/s. Wie groß ist seine Beschleunigung? Gib sie in m/s² an.',
      v: 4,
      u: 'm/s²',
      e: 'a = Δv : Δt = 20 m/s : 5 s = 4 m/s².',
      fw: 'Beschleunigung ist Geschwindigkeitsänderung pro Zeit: a = Δv : Δt. Die Einheit m/s² bedeutet: m/s pro Sekunde.',
    }),
  () =>
    BE.num({
      f: 'bremsen-5',
      q: 'Ein Auto bremst in 6 s von 30 m/s auf 0 m/s. Wie groß ist der Betrag seiner Bremsbeschleunigung? Gib ihn in m/s² an.',
      v: 5,
      u: 'm/s²',
      e: 'Δv = 30 m/s − 0 m/s = 30 m/s in 6 s: a = 30 m/s : 6 s = 5 m/s². Beim Bremsen wird die Geschwindigkeit kleiner, die Beschleunigung ist negativ (−5 m/s²).',
      fw: 'Beim Bremsen ist die Beschleunigung negativ. Ihr Betrag gibt an, wie schnell die Geschwindigkeit abnimmt.',
    }),
  () =>
    BE.num({
      f: 'dv-aus-a',
      q: 'Ein Motorrad beschleunigt gleichmäßig mit 2 m/s². Um wie viel m/s nimmt seine Geschwindigkeit in 4 s zu? Gib die Zunahme in m/s an.',
      v: 8,
      u: 'm/s',
      e: 'Δv = a · Δt = 2 m/s² · 4 s = 8 m/s.',
      fw: 'Aus a = Δv : Δt folgt Δv = a · Δt.',
    }),
  () =>
    BE.num({
      f: 'zeit-aus-a',
      q: 'Ein Zug soll seine Geschwindigkeit um 12 m/s erhöhen und beschleunigt dazu mit 3 m/s². Wie lange dauert das? Gib die Zeit in s an.',
      v: 4,
      u: 's',
      e: 'Δt = Δv : a = 12 m/s : 3 m/s² = 4 s.',
      fw: 'Aus a = Δv : Δt folgt Δt = Δv : a.',
    }),
  () =>
    BE.num({
      f: 'zug-72',
      q: 'Ein Zug fährt an und erreicht nach 20 s die Geschwindigkeit 72 km/h. Rechne zuerst 72 km/h in m/s um (1 m/s = 3,6 km/h). Wie groß ist die Beschleunigung? Gib sie in m/s² an.',
      v: 1,
      u: 'm/s²',
      e: '72 km/h : 3,6 = 20 m/s. Dann a = 20 m/s : 20 s = 1 m/s².',
      fw: 'Für a muss die Geschwindigkeit in m/s und die Zeit in s gemessen werden, damit man m/s² erhält.',
    }),
  cdVariant({
    key: BE.dk('draw-vt-a2'),
    question: 'Ein Auto beschleunigt aus dem Stand gleichmäßig mit 2 m/s². Zeichne das Geschwindigkeit-Zeit-Diagramm (waagerecht: Zeit in s, senkrecht: Geschwindigkeit in m/s) von 0 s bis 5 s.',
    xAxis: { min: 0, max: 5, step: 1, label: 'Zeit t in s' },
    yAxis: { min: 0, max: 10, step: 2, label: 'Geschwindigkeit v in m/s' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 2 * t, 0, 5, 21) },
    tolerance: { abs: 0.8 },
    features: [{ type: 'startsAt', y: 0, tol: 0.8 }],
    solution: 'Gerade von (0|0) nach (5|10); ihre Steigung ist die Beschleunigung 2 m/s².',
    explanation: 'Nach 5 s ist v = 2 m/s² · 5 s = 10 m/s. Die Gerade läuft von (0|0) nach (5|10), ihre Steigung ist die Beschleunigung 2 m/s².',
    fw: 'Im v-t-Diagramm ist die Steigung die Beschleunigung. Gleichmäßige Beschleunigung ergibt eine Gerade.',
  }),
  cdVariant({
    key: BE.dk('draw-vt-bremsen'),
    question: 'Ein Auto fährt mit 20 m/s und bremst dann gleichmäßig mit 4 m/s² bis zum Stillstand. Zeichne das Geschwindigkeit-Zeit-Diagramm vom Beginn des Bremsens bis zum Stillstand.',
    xAxis: { min: 0, max: 5, step: 1, label: 'Zeit t in s' },
    yAxis: { min: 0, max: 20, step: 5, label: 'Geschwindigkeit v in m/s' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 20 - 4 * t, 0, 5, 21) },
    tolerance: { abs: 1.8 },
    features: [
      { type: 'startsAt', y: 20, tol: 1.8 },
      { type: 'endsAt', y: 0, tol: 1.8 },
    ],
    solution: 'Fallende Gerade von (0|20) nach (5|0).',
    explanation: 'Die Geschwindigkeit sinkt jede Sekunde um 4 m/s: 20, 16, 12, 8, 4, 0 m/s. Nach 20 m/s : 4 m/s² = 5 s steht das Auto. Die Gerade fällt, ihre Steigung ist die Beschleunigung −4 m/s².',
    fw: 'Beim Bremsen sinkt die Geschwindigkeit gleichmäßig. Im v-t-Diagramm entsteht eine fallende Gerade mit negativer Steigung.',
  }),
  swVariant({
    key: BE.dk('stoppuhr-anfahren'),
    question: 'Ein Auto beschleunigt aus dem Stand auf 18 m/s. Die Stoppuhr wurde beim Anfahren gestartet und angehalten, als der Tacho 18 m/s zeigte. Welche Zeit zeigt die Stoppuhr?',
    mode: 'read',
    resolution: 0.2,
    value: 6,
    solution: '6 s',
    explanation: 'Der Sekundenzeiger steht bei 6 s. Daraus folgt die Beschleunigung a = Δv : Δt = 18 m/s : 6 s = 3 m/s².',
    fw: 'Für die Beschleunigung braucht man die Geschwindigkeitsänderung und die dafür benötigte Zeit. Die Zeit liest man an der Stoppuhr ab.',
  }),
  () =>
    BE.click({
      f: 'click-vt-3s',
      q: 'Ein Roller beschleunigt aus dem Stand gleichmäßig mit 2 m/s². Tippe im Geschwindigkeit-Zeit-Diagramm (Zeit in s, Geschwindigkeit in m/s) den Punkt für die Zeit 3 s an.',
      points: [[3, 6]],
      xMax: 5,
      yMax: 10,
      sol: '(3|6)',
      e: 'Nach 3 s ist v = 2 m/s² · 3 s = 6 m/s. Der Punkt ist (3|6).',
      fw: 'Bei gleichmäßiger Beschleunigung aus der Ruhe gilt v = a · t.',
    }),
  (rng) =>
    BE.pair(rng, {
      f: 'pair-vorgang-beschleunigung',
      q: 'Ordne jedem Vorgang die passende Beschreibung zu.',
      left: ['Ein Auto fährt an.', 'Ein Auto bremst.', 'Ein Auto fährt gleichförmig mit 50 km/h.', 'Ein Auto fährt mit gleichem Tempo durch eine Kurve.'],
      right: ['Die Geschwindigkeit wächst, a ist positiv.', 'Die Geschwindigkeit nimmt ab, a ist negativ.', 'Die Geschwindigkeit ändert sich nicht, a ist null.', 'Die Richtung ändert sich, es liegt eine Beschleunigung vor.'],
      e: 'Beschleunigung bedeutet jede Änderung der Geschwindigkeit, auch der Richtung. Bei konstanter Geschwindigkeit in gerader Linie ist a null.',
      fw: 'In der Physik nennt man auch Bremsen und Kurvenfahren Beschleunigung, weil sich die Geschwindigkeit (nach Betrag oder Richtung) ändert.',
    }),
  (rng) =>
    BE.sort(rng, {
      f: 'sort-beschleunigung',
      q: 'Ordne die Fahrzeuge nach der Größe ihrer Beschleunigung. Die kleinste steht zuerst.',
      items: [
        'Fahrrad: 0 auf 6 m/s in 6 s',
        'Auto: 0 auf 20 m/s in 10 s',
        'Motorrad: 0 auf 30 m/s in 10 s',
        'Sportwagen: 0 auf 28 m/s in 4 s',
      ],
      sol: '1 m/s² < 2 m/s² < 3 m/s² < 7 m/s²',
      e: 'Fahrrad: 6 : 6 = 1. Auto: 20 : 10 = 2. Motorrad: 30 : 10 = 3. Sportwagen: 28 : 4 = 7 (jeweils in m/s²).',
      fw: 'Um Beschleunigungen zu vergleichen, teilt man jede Geschwindigkeitsänderung durch die benötigte Zeit.',
    }),
  () =>
    BE.ms({
      f: 'ms-beschleunigung-aussagen',
      q: 'Welche Aussagen über die Beschleunigung sind richtig?',
      ok: ['Die Beschleunigung gibt an, wie schnell sich die Geschwindigkeit ändert.', 'Die Einheit der Beschleunigung ist m/s².'],
      bad: ['Beschleunigung ist der Weg, der pro Zeit zurückgelegt wird.', 'Beim Bremsen ist die Beschleunigung immer null.'],
      e: 'Beschleunigung ist Geschwindigkeitsänderung pro Zeit. Der Weg pro Zeit ist die Geschwindigkeit. Beim Bremsen ändert sich die Geschwindigkeit, a ist also nicht null.',
      fw: 'Positive Beschleunigung: schneller werden. Negative Beschleunigung: langsamer werden (Bremsen).',
    }),
  (rng) =>
    BE.mc(rng, {
      f: 'mc-steigung-vt',
      q: 'Was zeigt die Steigung der Linie im Geschwindigkeit-Zeit-Diagramm?',
      ok: 'die Beschleunigung',
      bad: ['den zurückgelegten Weg', 'die Masse des Körpers', 'die Zeit der Bewegung'],
      e: 'Die Steigung ist Geschwindigkeitsänderung durch Zeitänderung, also die Beschleunigung. Der Weg entspricht der Fläche unter der Linie.',
      fw: 'Im v-t-Diagramm: Steigung = Beschleunigung, Fläche unter der Kurve = Weg.',
    }),
  () =>
    BE.txt({
      f: 'txt-einheit-a',
      q: 'Wie lautet die Einheit der Beschleunigung? Schreibe sie mit „m“ und „s“, zum Beispiel m/s mit Hochzahl.',
      acc: ['m/s²', 'm/s^2', 'm/s2', 'Meter pro Sekunde zum Quadrat', 'm pro s²'],
      sol: 'm/s²',
      e: 'Die Geschwindigkeit ändert sich um so viel m/s in jeder Sekunde: (m/s) : s = m/s².',
      fw: '1 m/s² bedeutet: Die Geschwindigkeit wächst jede Sekunde um 1 m/s.',
    }),
  (rng) =>
    BE.pair(rng, {
      f: 'cause-dv-dt',
      q: 'Ordne jedem Fall die Wirkung auf die Beschleunigung zu.',
      left: ['größere Geschwindigkeitsänderung in gleicher Zeit', 'gleiche Geschwindigkeitsänderung in längerer Zeit', 'Die Geschwindigkeit ändert sich nicht.'],
      right: ['größere Beschleunigung', 'kleinere Beschleunigung', 'Beschleunigung null'],
      cause: ['Fall', 'Wirkung'],
      e: 'a = Δv : Δt: Mehr Δv bei gleichem Δt vergrößert a, mehr Δt bei gleichem Δv verkleinert a, Δv = 0 ergibt a = 0.',
      fw: 'Beschleunigung ist ein Quotient. Sie wächst mit Δv und sinkt mit wachsender Zeit Δt.',
    }),
  () =>
    BE.cloze({
      f: 'cloze-a-definition',
      q: 'Ergänze die Beschreibung der Beschleunigung.',
      segs: ['Die Beschleunigung ist die ', ' der Geschwindigkeit, geteilt durch die benötigte ', '.'],
      acc: [['Änderung', 'Veränderung', 'Zunahme'], ['Zeit']],
      sol: 'Änderung; Zeit',
      e: 'a = Δv : Δt: Geschwindigkeitsänderung durch Zeit.',
      fw: 'Das Zeichen Δ (Delta) steht für „Änderung von …“.',
    }),
  () =>
    BE.slots({
      f: 'slots-a-formel',
      q: 'Baue die Formel für die Beschleunigung. Einen Baustein brauchst du nicht.',
      items: ['a', '=', 'Δv', '/', 'Δt', '· Δt'],
      slots: [0, 1, 2, 3, 4],
      mode: 'strict',
      sol: 'a = Δv / Δt',
      e: 'Beschleunigung = Geschwindigkeitsänderung geteilt durch die dafür benötigte Zeit.',
      fw: 'Δv ist der Unterschied zwischen End- und Anfangsgeschwindigkeit.',
    }),
  () =>
    BE.nl({
      f: 'nl-v-nach-t-a2',
      q: 'Ein Auto beschleunigt aus dem Stand gleichmäßig mit 2 m/s². Setze seine Geschwindigkeiten nach 1 s, 2 s und 4 s auf die Skala (in m/s).',
      min: 0,
      max: 10,
      step: 2,
      snap: 1,
      items: [
        { id: 'a', label: '1 s', value: 2 },
        { id: 'b', label: '2 s', value: 4 },
        { id: 'c', label: '4 s', value: 8 },
      ],
      sol: 'nach 1 s: 2 m/s, nach 2 s: 4 m/s, nach 4 s: 8 m/s',
      e: 'v = a · t: 2 · 1 = 2, 2 · 2 = 4, 2 · 4 = 8 (jeweils in m/s).',
      fw: 'Bei gleichmäßiger Beschleunigung aus dem Stand wächst v proportional zur Zeit.',
    }),
)

// ═══ 19. Gravitationskraft qualitativ (hs) ═══════════════════════════════════════
const GK = makeKit('gravitationskraft-qualitativ')

const gravitationskraftQualitativ: Topic['generate'] = withScenarioGroups(
  {
    [GK.dk('gewicht-erde')]: 'ph:erg:mech:szenario-gk-gewicht-rechnen',
    [GK.dk('gewicht-mond')]: 'ph:erg:mech:szenario-gk-gewicht-rechnen',
    [GK.dk('gewicht-mars')]: 'ph:erg:mech:szenario-gk-gewicht-rechnen',
    [GK.dk('masse-mars')]: 'ph:erg:mech:szenario-gk-gewicht-rechnen',
  },
  mixedVariants(
    () =>
      GK.num({
        f: 'gewicht-erde',
        q: 'Eine Person hat die Masse 60 kg. Rechne mit dem Ortsfaktor g = 10 N/kg. Wie groß ist ihre Gewichtskraft auf der Erde? Gib sie in N an.',
        v: 600,
        u: 'N',
        e: 'F = m · g = 60 kg · 10 N/kg = 600 N.',
        fw: 'Die Gewichtskraft ist die Gravitationskraft der Erde auf einen Körper. Sie wächst mit der Masse.',
      }),
    () =>
      GK.num({
        f: 'gewicht-mond',
        q: 'Dieselbe Person (60 kg) steht auf dem Mond. In dieser Aufgabe ist der Ortsfaktor des Mondes mit 1,6 N/kg gegeben. Wie groß ist ihre Gewichtskraft dort? Gib sie in N an.',
        v: 96,
        u: 'N',
        e: 'F = m · g = 60 kg · 1,6 N/kg = 96 N. Das ist nur etwa ein Sechstel der Gewichtskraft auf der Erde.',
        fw: 'Der Mond hat weniger Masse als die Erde und zieht Körper schwächer an. Die Masse des Körpers bleibt dabei gleich.',
      }),
    () =>
      GK.num({
        f: 'gewicht-mars',
        q: 'Ein Roboter hat die Masse 20 kg. In dieser Aufgabe ist der Ortsfaktor des Mars mit 3,7 N/kg gegeben. Wie groß ist seine Gewichtskraft auf dem Mars? Gib sie in N an.',
        v: 74,
        u: 'N',
        e: 'F = m · g = 20 kg · 3,7 N/kg = 74 N.',
        fw: 'Der Ortsfaktor ist für jeden Himmelskörper anders und hängt von dessen Masse und Größe ab.',
      }),
    () =>
      GK.num({
        f: 'masse-mars',
        q: 'Auf dem Mars zeigt eine Federwaage für einen Gesteinsbrocken 37 N an. In dieser Aufgabe ist der Ortsfaktor des Mars mit 3,7 N/kg gegeben. Wie groß ist die Masse des Brockens? Gib sie in kg an.',
        v: 10,
        u: 'kg',
        e: 'Aus F = m · g folgt m = F : g = 37 N : 3,7 N/kg = 10 kg.',
        fw: 'Die Masse ist überall gleich. Aus der Gewichtskraft und dem Ortsfaktor des jeweiligen Ortes kann man sie berechnen.',
      }),
    (rng) =>
      GK.mc(rng, {
        f: 'mc-masse-mond',
        q: 'Ein Astronaut hat auf der Erde die Masse 80 kg. Welche Masse hat er auf dem Mond?',
        ok: '80 kg (die Masse bleibt gleich)',
        bad: ['etwa 13 kg', 'etwa 480 kg', '0 kg, weil er dort schwerelos ist'],
        e: 'Die Masse ist eine Eigenschaft des Körpers und ändert sich nicht mit dem Ort. Nur seine Gewichtskraft ist auf dem Mond kleiner.',
        fw: 'Masse (kg) und Gewichtskraft (N) sind verschiedene Größen: Masse bleibt gleich, Gewichtskraft hängt vom Ort ab.',
      }),
    (rng) =>
      GK.pair(rng, {
        f: 'pair-ortsfaktoren',
        q: 'Ordne jedem Himmelskörper seinen ungefähren Ortsfaktor zu (gerundete Werte, in dieser Aufgabe gegeben).',
        left: ['Mond', 'Mars', 'Erde', 'Jupiter'],
        right: ['1,6 N/kg', '3,7 N/kg', 'etwa 10 N/kg', 'etwa 25 N/kg'],
        e: 'Auf dem Mond ist der Ortsfaktor am kleinsten, auf dem Riesenplaneten Jupiter am größten. Die Erde liegt dazwischen bei etwa 9,8 N/kg.',
        fw: 'Der Ortsfaktor g gibt an, wie viel N Gewichtskraft auf 1 kg Masse am jeweiligen Ort wirken.',
      }),
    (rng) =>
      GK.sort(rng, {
        f: 'sort-gewichtskraft-orte',
        q: 'Ein Körper wird nacheinander an vier Orten gewogen (Ortsfaktoren gerundet und in dieser Aufgabe gegeben). Ordne die Orte nach der Gewichtskraft des Körpers, die kleinste zuerst.',
        items: ['auf dem Mond (1,6 N/kg)', 'auf dem Mars (3,7 N/kg)', 'auf der Erde (9,8 N/kg)', 'auf dem Jupiter (24,8 N/kg)'],
        sol: 'Mond < Mars < Erde < Jupiter',
        e: 'Die Gewichtskraft ist proportional zum Ortsfaktor: F = m · g. Der größte Ortsfaktor ergibt die größte Gewichtskraft.',
        fw: 'Dieselbe Masse hat an Orten mit größerem Ortsfaktor eine größere Gewichtskraft.',
      }),
    () =>
      GK.ms({
        f: 'ms-gravitation-je-desto',
        q: 'Welche Aussagen über die Anziehung zwischen Körpern sind richtig?',
        ok: ['Je größer die Masse eines Körpers, desto stärker zieht er andere Körper an.', 'Je kleiner der Abstand zweier Körper, desto stärker ist ihre Anziehung.'],
        bad: ['Die Anziehung wird größer, wenn der Abstand wächst.', 'Nur die Erde zieht Körper an.'],
        e: 'Gravitation wirkt zwischen allen Körpern. Sie wächst mit den Massen und nimmt mit wachsendem Abstand ab.',
        fw: 'Die Gravitation wirkt zwischen allen Körpern, ist aber nur bei sehr großen Massen wie Planeten deutlich spürbar.',
      }),
    (rng) =>
      GK.mc(rng, {
        f: 'mc-mondbahn',
        q: 'Was hält den Mond auf seiner Bahn um die Erde?',
        ok: 'die Anziehungskraft (Gravitation) der Erde',
        bad: ['die Anziehungskraft der Sonne allein', 'ein Seil aus unsichtbarer Materie', 'die Luft zwischen Erde und Mond'],
        e: 'Die Gravitationskraft der Erde zieht den Mond ständig zur Erde hin und krümmt seine Bahn zu einem Kreis.',
        fw: 'Ohne Gravitation würde der Mond geradeaus davonfliegen.',
      }),
    (rng) =>
      GK.pair(rng, {
        f: 'cause-gravitation',
        q: 'Ordne jeder Ursache die Wirkung auf die Gravitationskraft zu.',
        left: ['Die Masse eines Planeten ist größer.', 'Der Abstand zum Planeten wird größer.', 'Ein Körper wird zum Mond gebracht.'],
        right: ['Seine Anziehung ist stärker.', 'Die Anziehung wird schwächer.', 'Seine Gewichtskraft wird kleiner, seine Masse bleibt gleich.'],
        cause: ['Ursache', 'Wirkung'],
        e: 'Gravitation wächst mit der Masse des anziehenden Körpers und nimmt mit dem Abstand ab. Am Mond ist der Ortsfaktor kleiner als auf der Erde.',
        fw: 'Je-desto: Mehr Masse, mehr Anziehung. Mehr Abstand, weniger Anziehung.',
      }),
    () =>
      GK.txt({
        f: 'txt-gewichtskraft',
        q: 'Wie nennt man die Kraft, mit der die Erde einen Körper anzieht?',
        acc: ['Gewichtskraft', 'Gravitationskraft', 'Schwerkraft', 'Gewicht'],
        sol: 'Gewichtskraft (Schwerkraft)',
        e: 'Die Erdanziehung auf einen Körper heißt Gewichtskraft (auch Schwerkraft).',
        fw: 'Die Gewichtskraft zeigt zum Erdmittelpunkt und wird in Newton (N) gemessen.',
      }),
    () =>
      GK.meter({
        f: 'meter-gewicht-halbes-kilo',
        q: 'Ein Körper mit der Masse 0,5 kg hängt an einem Kraftmesser. Lies die Gewichtskraft ab (Ortsfaktor 10 N/kg).',
        max: 10,
        major: 2,
        minor: 0.5,
        v: 5,
        range: 'Messbereich 0 … 10 N',
        sol: '5 N',
        e: 'Gewichtskraft = 0,5 kg · 10 N/kg = 5 N. Der Zeiger steht bei 5 N.',
        fw: 'Ein Kraftmesser zeigt die Gewichtskraft eines hängenden Körpers an.',
      }),
    () =>
      GK.cloze({
        f: 'cloze-mond-gewicht',
        q: 'Ergänze den Satz zur Gewichtskraft auf dem Mond.',
        segs: ['Auf dem Mond ist die Gewichtskraft eines Körpers ', ' als auf der Erde, seine Masse bleibt ', '.'],
        acc: [['kleiner', 'geringer'], ['gleich', 'dieselbe', 'unverändert']],
        sol: 'kleiner; gleich',
        e: 'Der Ortsfaktor des Mondes ist kleiner. Die Masse dagegen hängt nicht vom Ort ab.',
        fw: 'Masse ist ortsunabhängig, die Gewichtskraft nicht.',
      }),
    () =>
      GK.ms({
        f: 'ms-schwerelosigkeit',
        q: 'Welche Aussagen über Schwerelosigkeit in einer Raumstation sind richtig?',
        ok: ['Station und Astronaut fallen gemeinsam um die Erde.', 'Die Gravitation der Erde wirkt in der Raumstation weiterhin.'],
        bad: ['Dort gibt es keine Erdanziehung mehr.', 'Schwerelosigkeit entsteht erst weit außerhalb des Sonnensystems.'],
        e: 'In einer Raumstation in etwa 400 km Höhe ist die Anziehung der Erde fast so groß wie am Boden. Weil Station und Astronaut zusammen frei fallen, spürt der Astronaut kein Gewicht.',
        fw: 'Schwerelosigkeit bedeutet Fall um die Erde, nicht fehlende Gravitation.',
      }),
  ),
)

// ═══ 20. Kraft, Masse, Beschleunigung an Beispielen (hs) ═════════════════════════
const GG = makeKit('grundgesetz-beispiele')

const grundgesetzBeispiele: Topic['generate'] = withScenarioGroups(
  {
    [GG.dk('f-aus-m-a')]: 'ph:erg:mech:szenario-gg-rechnen',
    [GG.dk('a-aus-f-m')]: 'ph:erg:mech:szenario-gg-rechnen',
    [GG.dk('m-aus-f-a')]: 'ph:erg:mech:szenario-gg-rechnen',
    [GG.dk('draw-f-a')]: 'ph:erg:mech:szenario-gg-diagramm',
    [GG.dk('click-f-a')]: 'ph:erg:mech:szenario-gg-diagramm',
  },
  mixedVariants(
    () =>
      GG.num({
        f: 'f-aus-m-a',
        q: 'Ein Wagen mit der Masse 2 kg wird mit 3 m/s² beschleunigt. Wie groß ist die dafür nötige Kraft? Gib sie in N an.',
        v: 6,
        u: 'N',
        e: 'F = m · a = 2 kg · 3 m/s² = 6 N.',
        fw: 'Das Grundgesetz der Mechanik lautet F = m · a. Kraft ist Masse mal Beschleunigung.',
      }),
    () =>
      GG.num({
        f: 'a-aus-f-m',
        q: 'Auf einen Wagen mit der Masse 5 kg wirkt eine Kraft von 10 N. Wie groß ist seine Beschleunigung? Gib sie in m/s² an.',
        v: 2,
        u: 'm/s²',
        e: 'a = F : m = 10 N : 5 kg = 2 m/s².',
        fw: 'Aus F = m · a folgt a = F : m. Bei gleicher Kraft beschleunigt eine größere Masse weniger.',
      }),
    () =>
      GG.num({
        f: 'm-aus-f-a',
        q: 'Eine Kraft von 12 N beschleunigt einen Körper mit 4 m/s². Welche Masse hat der Körper? Gib sie in kg an.',
        v: 3,
        u: 'kg',
        e: 'm = F : a = 12 N : 4 m/s² = 3 kg.',
        fw: 'Aus F = m · a folgt m = F : a.',
      }),
    () =>
      GG.num({
        f: 'fall-kraft',
        q: 'Ein Körper mit der Masse 3 kg fällt frei (a = 10 m/s²). Welche Kraft beschleunigt ihn? Gib sie in N an.',
        v: 30,
        u: 'N',
        e: 'F = m · a = 3 kg · 10 m/s² = 30 N. Das ist die Gewichtskraft des Körpers.',
        fw: 'Beim freien Fall ist die beschleunigende Kraft die Gewichtskraft F = m · g.',
      }),
    (rng) =>
      GG.mc(rng, {
        f: 'mc-doppelte-masse',
        q: 'Auf einen Wagen wirkt eine Kraft und beschleunigt ihn. Danach wird die Masse des Wagens verdoppelt, die Kraft bleibt gleich. Was geschieht mit der Beschleunigung?',
        ok: 'Sie halbiert sich.',
        bad: ['Sie verdoppelt sich.', 'Sie bleibt gleich.', 'Sie wird null.'],
        e: 'Aus a = F : m folgt: Bei gleicher Kraft und doppelter Masse wird a nur halb so groß.',
        fw: 'Je größer die Masse, desto kleiner die Beschleunigung bei gleicher Kraft.',
      }),
    (rng) =>
      GG.mc(rng, {
        f: 'mc-tischtuch',
        q: 'Ein Tischtuch wird mit einem schnellen Ruck unter dem Geschirr weggezogen, das Geschirr bleibt stehen. Wie erklärt man das?',
        ok: 'Das Geschirr ist träge und behält seinen Ruhezustand bei.',
        bad: ['Das Geschirr ist zu schwer für die Gewichtskraft.', 'Die Luft hält das Geschirr fest.', 'Das Tischtuch zieht das Geschirr nach oben.'],
        e: 'Wegen der Trägheit ändert sich die Geschwindigkeit des Geschirrs nur, wenn eine Kraft wirkt. Bei schnellem Ziehen wirkt die Reibung nur sehr kurz.',
        fw: 'Trägheit: Körper behalten ihren Bewegungszustand bei, solange keine resultierende Kraft auf sie wirkt.',
      }),
    (rng) =>
      GG.pair(rng, {
        f: 'pair-beispiel-gesetz',
        q: 'Ordne jedes Beispiel dem passenden Gesetz zu.',
        left: ['Fahrgäste werden beim Bremsen nach vorn geschleudert.', 'Ein schwerer Wagen lässt sich nur schwer anschieben.', 'Beim Absprung vom Boot treibt das Boot zurück.'],
        right: ['Trägheitsgesetz', 'Grundgesetz (F = m · a)', 'Wechselwirkungsgesetz'],
        e: 'Das Nachvorneschleudern zeigt die Trägheit. Der schwere Wagen zeigt, dass bei großer Masse mehr Kraft für gleiche Beschleunigung nötig ist. Der Rückstoß ist eine Wechselwirkung.',
        fw: 'Newtons drei Gesetze: 1. Trägheit, 2. F = m · a, 3. Wechselwirkung (Kraft und Gegenkraft).',
      }),
    (rng) =>
      GG.pair(rng, {
        f: 'cause-je-desto',
        q: 'Ordne jeder Veränderung die Wirkung zu.',
        left: ['Mehr Kraft bei gleicher Masse', 'Mehr Masse bei gleicher Kraft', 'Keine resultierende Kraft'],
        right: ['mehr Beschleunigung', 'weniger Beschleunigung', 'Die Geschwindigkeit bleibt gleich.'],
        cause: ['Veränderung', 'Wirkung'],
        e: 'a = F : m. Mehr F vergrößert a, mehr m verkleinert a. Ohne resultierende Kraft ist a = 0, die Geschwindigkeit bleibt gleich.',
        fw: 'Je-desto-Sätze fassen F = m · a anschaulich zusammen.',
      }),
    () =>
      GG.ms({
        f: 'ms-newton-aussagen',
        q: 'Welche Aussagen zu den Gesetzen von Newton sind richtig?',
        ok: ['Ohne resultierende Kraft bleibt ein Körper in Ruhe oder bewegt sich gleichförmig weiter.', 'Je größer die Masse, desto träger ist ein Körper.'],
        bad: ['Ein bewegter Körper braucht ständig eine Kraft, um sich weiter zu bewegen.', 'Im Vakuum fallen schwere Körper schneller als leichte.'],
        e: 'Trägheit: Der Bewegungszustand ändert sich nur durch eine Kraft. Ein Körper in gleichförmiger Bewegung braucht keine Kraft, nur um sie beizubehalten.',
        fw: 'Das Trägheitsgesetz widerspricht der Alltagserfahrung nur scheinbar: Dort bremsen Reibung und Luftwiderstand.',
      }),
    () =>
      GG.slots({
        f: 'slots-fma',
        q: 'Baue das Grundgesetz der Mechanik. Einen Baustein brauchst du nicht.',
        items: ['F', '=', 'm', '· a', '/ a'],
        slots: [0, 1, 2, 3],
        mode: 'strict',
        sol: 'F = m · a',
        e: 'Kraft gleich Masse mal Beschleunigung.',
        fw: 'Newtons zweites Gesetz verbindet die Kraft mit der Masse und der Beschleunigung eines Körpers.',
      }),
    () =>
      GG.draw({
        f: 'draw-f-a',
        q: 'Für einen Wagen mit der Masse 2 kg gilt a = F : 2 kg. Zeichne den Zusammenhang als Strecke von der Kraft 0 N bis zur Kraft 8 N (waagerecht: Kraft in N, senkrecht: Beschleunigung in m/s²).',
        xMax: 8,
        yMax: 6,
        segments: [[0, 0, 8, 4]],
        tools: ['select', 'point', 'segment', 'delete'],
        sol: 'Strecke von (0|0) nach (8|4)',
        instr: 'Zeichne die Strecke:',
        e: 'Bei F = 8 N ist a = 8 N : 2 kg = 4 m/s². Die Gerade läuft von (0|0) nach (8|4). Doppelte Kraft ergibt doppelte Beschleunigung.',
        fw: 'Bei fester Masse ist die Beschleunigung proportional zur Kraft.',
      }),
    () =>
      GG.click({
        f: 'click-f-a',
        q: 'Ein Wagen hat die Masse 2 kg. Auf ihn wirkt die Kraft 6 N. Tippe im Diagramm (waagerecht: Kraft in N, senkrecht: Beschleunigung in m/s²) den zugehörigen Punkt an.',
        points: [[6, 3]],
        xMax: 8,
        yMax: 6,
        sol: '(6|3)',
        e: 'a = F : m = 6 N : 2 kg = 3 m/s². Der Punkt ist (6|3).',
        fw: 'Jeder Punkt der Geraden im F-a-Diagramm gehört zu einer Kraft und der dadurch erzeugten Beschleunigung.',
      }),
    (rng) =>
      GG.sort(rng, {
        f: 'sort-masse-a',
        q: 'Auf vier Wagen wirkt jeweils die gleiche Kraft 12 N. Ordne die Wagen nach ihrer Beschleunigung, die kleinste zuerst.',
        items: ['Wagen mit 6 kg', 'Wagen mit 3 kg', 'Wagen mit 2 kg', 'Wagen mit 1 kg'],
        sol: '2 m/s² < 4 m/s² < 6 m/s² < 12 m/s²',
        e: 'a = F : m. Bei 6 kg: 2 m/s², bei 3 kg: 4 m/s², bei 2 kg: 6 m/s², bei 1 kg: 12 m/s². Je kleiner die Masse, desto größer die Beschleunigung.',
        fw: 'Bei gleicher Kraft ist die Beschleunigung umgekehrt zur Masse.',
      }),
    () =>
      GG.txt({
        f: 'txt-traegheit',
        q: 'Wie nennt man die Eigenschaft eines Körpers, seinen Bewegungszustand beizubehalten?',
        acc: ['Trägheit', 'Traegheit', 'träge'],
        sol: 'Trägheit',
        e: 'Die Eigenschaft heißt Trägheit. Sie ist umso größer, je größer die Masse ist.',
        fw: 'Das Trägheitsgesetz ist das erste Newtonsche Gesetz.',
      }),
    () =>
      GG.cloze({
        f: 'cloze-kraft-masse',
        q: 'Ergänze die Je-desto-Sätze.',
        segs: ['Je größer die ', ' auf einen Körper, desto größer seine Beschleunigung. Je größer die ', ' des Körpers, desto kleiner seine Beschleunigung.'],
        acc: [['Kraft', 'wirkende Kraft'], ['Masse']],
        sol: 'Kraft; Masse',
        e: 'a = F : m: Die Kraft steht im Zähler, die Masse im Nenner.',
        fw: 'Das Grundgesetz F = m · a erklärt, warum ein leerer Einkaufswagen leichter anzuschieben ist als ein voller.',
      }),
  ),
)

// ═══ 21. Goldene Regel und Kraftwandler (rs) ═════════════════════════════════════
const GR = makeKit('goldene-regel-kraftwandler')

const goldeneRegelKraftwandler: Topic['generate'] = withScenarioGroups(
  {
    [GR.dk('lose-rolle-kraft')]: 'ph:erg:mech:szenario-gr-lose-rolle',
    [GR.dk('lose-rolle-weg')]: 'ph:erg:mech:szenario-gr-lose-rolle',
    [GR.dk('sort-seilkraft')]: 'ph:erg:mech:szenario-gr-flaschenzug',
    [GR.dk('flaschenzug-vier')]: 'ph:erg:mech:szenario-gr-flaschenzug',
  },
  mixedVariants(
    () =>
      GR.num({
        f: 'lose-rolle-kraft',
        q: 'Mit einer losen Rolle wird eine Last von 200 N gehoben (ohne Reibung, Rolle als masselos angenommen). Welche Zugkraft ist nötig? Gib sie in N an.',
        v: 100,
        u: 'N',
        e: 'Die Last hängt an zwei Seilstücken, jedes trägt die Hälfte: 200 N : 2 = 100 N.',
        fw: 'Eine lose Rolle halbiert die nötige Kraft. Dafür muss man das Seil doppelt so weit ziehen.',
      }),
    () =>
      GR.num({
        f: 'lose-rolle-weg',
        q: 'Mit einer losen Rolle wird eine Last um 1 m gehoben. Wie viele Meter Seil muss man dafür durchziehen? Gib die Länge in m an.',
        v: 2,
        u: 'm',
        e: 'Die Kraft halbiert sich, dafür verdoppelt sich der Weg: 2 · 1 m = 2 m.',
        fw: 'Goldene Regel: Was man an Kraft spart, muss man an Weg zugeben.',
      }),
    () =>
      GR.num({
        f: 'flaschenzug-vier',
        q: 'Ein Flaschenzug hat 4 tragende Seilstücke. Die Last beträgt 800 N (ohne Reibung). Welche Zugkraft ist nötig? Gib sie in N an.',
        v: 200,
        u: 'N',
        e: 'Die Last verteilt sich auf 4 Seilstücke: 800 N : 4 = 200 N.',
        fw: 'Bei n tragenden Seilstücken ist die Zugkraft F = Last : n, der Zugweg ist n-mal so lang wie der Lastweg.',
      }),
    () =>
      GR.num({
        f: 'schiefe-ebene-kraft',
        q: 'Eine Last von 600 N wird über eine Rampe (Länge 3 m) 1 m hoch geschoben (ohne Reibung). Welche Kraft ist nötig? Gib sie in N an.',
        v: 200,
        u: 'N',
        e: 'Goldene Regel: Arbeit gleich. 600 N · 1 m = F · 3 m, also F = 600 J : 3 m = 200 N.',
        fw: 'Je flacher die schiefe Ebene, desto kleiner die nötige Kraft, aber desto länger der Weg.',
      }),
    () =>
      GR.num({
        f: 'hebel-kraft',
        q: 'Ein Hebel hat den Kraftarm 1 m und den Lastarm 0,25 m. Am Lastarm wirkt die Last 400 N. Welche Kraft muss man am Kraftarm aufbringen, damit Gleichgewicht herrscht? Gib sie in N an.',
        v: 100,
        u: 'N',
        e: 'Hebelgesetz: Kraft · Kraftarm = Last · Lastarm. F · 1 m = 400 N · 0,25 m = 100 N·m, also F = 100 N.',
        fw: 'Je länger der Kraftarm im Vergleich zum Lastarm, desto kleiner die nötige Kraft.',
      }),
    () =>
      GR.num({
        f: 'wirkungsgrad',
        q: 'Mit einem Flaschenzug wird Nutzarbeit von 600 J verrichtet. Aufgewendet werden dafür 800 J, der Rest geht durch Reibung verloren. Wie groß ist der Wirkungsgrad? Gib ihn in Prozent an.',
        v: 75,
        u: '%',
        e: 'Wirkungsgrad = Nutzarbeit : aufgewendete Arbeit = 600 J : 800 J = 0,75 = 75 %.',
        fw: 'Der Wirkungsgrad ist wegen der Reibung immer kleiner als 100 %.',
      }),
    (rng) =>
      GR.pair(rng, {
        f: 'pair-kraftwandler-wirkung',
        q: 'Ordne jedem Kraftwandler seine Wirkung zu.',
        left: ['feste Rolle', 'lose Rolle', 'schiefe Ebene', 'Keil'],
        right: ['ändert nur die Richtung der Kraft', 'halbe Kraft, doppelter Weg', 'weniger Kraft, dafür längerer Weg', 'wandelt eine Kraft in große Kräfte zur Seite um'],
        e: 'Die feste Rolle spart keine Kraft. Die lose Rolle halbiert sie bei doppeltem Weg. Die schiefe Ebene tauscht Kraft gegen Weg, der Keil erzeugt große Seitenkräfte.',
        fw: 'Kraftwandler ändern Betrag oder Richtung der Kraft, aber nicht die verrichtete Arbeit.',
      }),
    (rng) =>
      GR.pair(rng, {
        f: 'pair-werkzeug-kraftwandler',
        q: 'Ordne jedem Gerät den passenden Kraftwandler zu.',
        left: ['Brecheisen', 'Kran mit Seilrollen', 'Rampe für Rollstühle', 'Schraubstock mit Gewindespindel'],
        right: ['Hebel', 'Flaschenzug', 'schiefe Ebene', 'Schraube'],
        e: 'Das Brecheisen ist ein Hebel. Der Kran nutzt Rollen. Die Rampe ist eine schiefe Ebene. Die Gewindespindel ist eine um einen Zylinder gewickelte schiefe Ebene.',
        fw: 'Die einfachen Maschinen sind Hebel, Rolle, schiefe Ebene, Keil und Schraube.',
      }),
    () =>
      GR.ms({
        f: 'ms-goldene-regel',
        q: 'Welche Aussagen zur Goldenen Regel der Mechanik sind richtig?',
        ok: ['Was man an Kraft spart, muss man an Weg zugeben.', 'Ohne Reibung bleibt die verrichtete Arbeit mit und ohne Kraftwandler gleich.'],
        bad: ['Mit einer Rolle kann man Arbeit sparen.', 'Kraftwandler vergrößern die Energie des Lastgewichts.'],
        e: 'Kraftwandler tauschen Kraft gegen Weg. Die Arbeit W = F · s bleibt (ohne Reibung) gleich.',
        fw: 'Die Goldene Regel ist eine Folge der Energieerhaltung.',
      }),
    (rng) =>
      GR.mc(rng, {
        f: 'mc-rampe-vorteil',
        q: 'Warum schiebt man schwere Kisten gern über eine lange Rampe auf einen Lkw?',
        ok: 'Man braucht weniger Kraft, muss dafür aber einen längeren Weg zurücklegen.',
        bad: ['Man braucht insgesamt weniger Arbeit.', 'Die Kiste wird auf der Rampe leichter.', 'Der Weg ist kürzer als beim senkrechten Anheben.'],
        e: 'Die Rampe wirkt als schiefe Ebene: kleinere Kraft, längerer Weg, gleiche Arbeit.',
        fw: 'Je flacher die Rampe, desto kleiner die nötige Kraft.',
      }),
    () =>
      GR.cloze({
        f: 'cloze-goldene-regel',
        q: 'Ergänze die Goldene Regel der Mechanik.',
        segs: ['Was man an ', ' spart, muss man an ', ' zugeben.'],
        acc: [['Kraft'], ['Weg']],
        sol: 'Kraft; Weg',
        e: 'Mit weniger Kraft muss man die Last über einen längeren Weg bewegen. Das Produkt F · s bleibt gleich.',
        fw: 'Die Goldene Regel gilt für alle einfachen Maschinen, wenn man Reibung vernachlässigt.',
      }),
    () =>
      GR.slots({
        f: 'slots-goldene-regel',
        q: 'Baue die Gleichung der Goldenen Regel (gleiche Arbeit ohne und mit Kraftwandler). Einen Baustein brauchst du nicht.',
        items: ['F₁ · s₁', '=', 'F₂ · s₂', 'F₁ + s₁'],
        slots: [0, 1, 2],
        mode: 'strict',
        sol: 'F₁ · s₁ = F₂ · s₂',
        e: 'Die Arbeit ohne Wandler (Kraft mal Weg) ist gleich der Arbeit mit Wandler: F₁ · s₁ = F₂ · s₂.',
        fw: 'Kraft mal Weg ist die mechanische Arbeit W = F · s.',
      }),
    (rng) =>
      GR.sort(rng, {
        f: 'sort-seilkraft',
        q: 'Eine Last von 600 N wird mit verschiedenen Anordnungen gehoben (ohne Reibung). Ordne die Anordnungen nach der nötigen Zugkraft, die kleinste zuerst.',
        items: ['Flaschenzug mit 4 tragenden Seilstücken', 'Flaschenzug mit 3 tragenden Seilstücken', 'lose Rolle (2 tragende Seilstücke)', 'feste Rolle'],
        sol: '150 N < 200 N < 300 N < 600 N',
        e: 'Zugkraft = Last : Zahl der tragenden Seilstücke: 600 : 4 = 150 N, 600 : 3 = 200 N, 600 : 2 = 300 N. Die feste Rolle spart keine Kraft: 600 N.',
        fw: 'Je mehr tragende Seilstücke, desto kleiner die Zugkraft und desto länger der Zugweg.',
      }),
    (rng) =>
      GR.pair(rng, {
        f: 'cause-wandler-folge',
        q: 'Ordne jeder Veränderung die Folge zu.',
        left: ['Eine Rampe wird flacher gebaut.', 'Der Kraftarm eines Hebels wird länger.', 'Beim Heben treten Reibungsverluste auf.'],
        right: ['Es braucht weniger Kraft, aber einen längeren Weg.', 'Es braucht weniger Kraft.', 'Der Wirkungsgrad ist kleiner als 100 %.'],
        cause: ['Veränderung', 'Folge'],
        e: 'Flachere Ebene: weniger Kraft, mehr Weg. Längerer Kraftarm: weniger Kraft. Reibung: Teil der Arbeit geht verloren, der Wirkungsgrad sinkt unter 100 %.',
        fw: 'Der Wirkungsgrad ist das Verhältnis von Nutzarbeit zu aufgewendeter Arbeit.',
      }),
    () =>
      GR.txt({
        f: 'txt-wirkungsgrad',
        q: 'Wie nennt man das Verhältnis von Nutzarbeit zu aufgewendeter Arbeit?',
        acc: ['Wirkungsgrad'],
        sol: 'Wirkungsgrad',
        e: 'Wirkungsgrad = Nutzarbeit : aufgewendete Arbeit. Er wird oft in Prozent angegeben.',
        fw: 'Je größer die Reibung, desto kleiner der Wirkungsgrad.',
      }),
  ),
)

// ═══ 22. Statischer Auftrieb in Luft: Ballon (hs) ═══════════════════════════════
const AB = makeKit('auftrieb-heissluftballon')

const auftriebHeissluftballon: Topic['generate'] = withScenarioGroups(
  {
    [AB.dk('tragfaehigkeit-helium')]: 'ph:erg:mech:szenario-ab-tragfaehigkeit',
    [AB.dk('tragfaehigkeit-heissluft')]: 'ph:erg:mech:szenario-ab-tragfaehigkeit',
    [AB.dk('zuladung')]: 'ph:erg:mech:szenario-ab-tragfaehigkeit',
  },
  mixedVariants(
    () =>
      AB.num({
        f: 'verdraengte-luft',
        q: 'Ein Ballon verdrängt 1 000 m³ Luft. In dieser Aufgabe hat Luft die Dichte 1,2 kg/m³. Welche Masse hat die verdrängte Luft? Gib sie in kg an.',
        v: 1200,
        u: 'kg',
        e: 'Masse = Dichte · Volumen = 1,2 kg/m³ · 1 000 m³ = 1 200 kg. Das Gewicht dieser Luft ist die Auftriebskraft.',
        fw: 'Archimedisches Prinzip: Der Auftrieb ist so groß wie das Gewicht der verdrängten Luft (oder Flüssigkeit).',
      }),
    () =>
      AB.num({
        f: 'tragfaehigkeit-helium',
        q: 'Ein Ballon mit 100 m³ Heliumfüllung verdrängt 100 m³ Luft. In dieser Aufgabe gilt: Luft 1,2 kg/m³, Helium 0,2 kg/m³. Wie viel Masse kann der Ballon höchstens tragen (ohne Hülle)? Gib sie in kg an.',
        v: 100,
        u: 'kg',
        e: 'Verdrängte Luft: 100 m³ · 1,2 kg/m³ = 120 kg. Masse des Heliums: 100 m³ · 0,2 kg/m³ = 20 kg. Tragfähigkeit: 120 kg − 20 kg = 100 kg.',
        fw: 'Die Tragfähigkeit ist die Masse der verdrängten Luft minus die Masse der Füllung.',
      }),
    () =>
      AB.num({
        f: 'tragfaehigkeit-heissluft',
        q: 'Ein Heißluftballon hat 2 000 m³ Volumen. In dieser Aufgabe gilt: kalte Umgebungsluft 1,2 kg/m³, heiße Luft im Ballon 0,9 kg/m³. Wie viel Masse kann er (mit Hülle, Korb und Last zusammen) höchstens tragen? Gib sie in kg an.',
        v: 600,
        u: 'kg',
        e: 'Dichteunterschied: 1,2 − 0,9 = 0,3 kg/m³. Tragfähigkeit: 0,3 kg/m³ · 2 000 m³ = 600 kg.',
        fw: 'Je heißer die Luft im Ballon, desto kleiner ihre Dichte und desto größer die Tragfähigkeit.',
      }),
    () =>
      AB.num({
        f: 'zuladung',
        q: 'Ein Heißluftballon kann insgesamt 600 kg tragen. Hülle, Brenner und Korb wiegen zusammen 500 kg. Wie viel Masse darf man zusätzlich laden (Personen, Gepäck)? Gib sie in kg an.',
        v: 100,
        u: 'kg',
        e: 'Zuladung = Tragfähigkeit − Masse der Ausrüstung = 600 kg − 500 kg = 100 kg.',
        fw: 'Steigt die Gesamtmasse über die Tragfähigkeit, kann der Ballon nicht mehr abheben.',
      }),
    (rng) =>
      AB.mc(rng, {
        f: 'mc-warum-steigt',
        q: 'Warum steigt ein Heißluftballon nach oben?',
        ok: 'Die warme Luft im Ballon hat eine kleinere Dichte als die kalte Luft draußen, der Ballon ist insgesamt leichter als die verdrängte Luft.',
        bad: ['Die heiße Luft drückt gegen den Boden und schiebt den Ballon hoch.', 'Heiße Luft hat eine größere Dichte als kalte Luft.', 'Die Hülle wird durch das Feuer schwerelos.'],
        e: 'Auftrieb entsteht, wenn der Ballon (Füllung und Hülle) im Mittel weniger Masse hat als die gleiche Menge verdrängte Luft.',
        fw: 'Warme Luft dehnt sich aus, ihre Dichte sinkt. So entsteht der Auftrieb.',
      }),
    (rng) =>
      AB.pair(rng, {
        f: 'pair-ballonarten-fuellung',
        q: 'Ordne jedem Fluggerät die passende Füllung zu.',
        left: ['Montgolfière (1783)', 'Charlière (1783)', 'moderner Gasballon', 'Zeppelin (z. B. Hindenburg)'],
        right: ['heiße Luft', 'Wasserstoff', 'Helium', 'Traggas in Zellen, früher Wasserstoff'],
        e: 'Die Brüder Montgolfier füllten ihre Ballons mit heißer Luft, Jacques Charles nutzte Wasserstoff. Heute verwendet man aus Sicherheitsgründen Helium. Zeppeline haben Zellen mit Traggas, früher mit Wasserstoff gefüllt.',
        fw: 'Wasserstoff ist brennbar, Helium nicht. Deshalb setzt man heute Helium ein.',
      }),
    (rng) =>
      AB.pair(rng, {
        f: 'cause-ballon-steuerung',
        q: 'Ordne jeder Handlung beim Ballonfahren die Wirkung zu.',
        left: ['Der Brenner wird eingeschaltet.', 'Die Luft im Ballon kühlt ab.', 'Der Pilot wirft Ballast ab.'],
        right: ['Die Luft wird heißer, die Dichte sinkt, der Ballon steigt.', 'Die Dichte der Füllung steigt, der Ballon sinkt.', 'Die Gesamtmasse sinkt, der Ballon steigt.'],
        cause: ['Handlung', 'Wirkung'],
        e: 'Der Pilot steuert die Höhe über die Temperatur der Luft im Ballon und über den Ballast.',
        fw: 'Heiße Luft hat kleinere Dichte. Ballast ist zusätzliche Masse, die man abwerfen kann.',
      }),
    () =>
      AB.ms({
        f: 'ms-auftrieb-luft',
        q: 'Welche Aussagen über den Auftrieb in Luft sind richtig?',
        ok: ['Auch in Luft gibt es Auftrieb, er entspricht dem Gewicht der verdrängten Luft.', 'Ein Ballon steigt, wenn seine mittlere Dichte kleiner ist als die der Umgebungsluft.'],
        bad: ['Heiße Luft hat eine größere Dichte als kalte Luft.', 'Je mehr Ballast an Bord, desto höher steigt der Ballon.'],
        e: 'Das archimedische Prinzip gilt auch für Gase. Heiße Luft ist weniger dicht, und mehr Ballast verringert den Auftrieb im Verhältnis zur Masse.',
        fw: 'Ob ein Ballon steigt, sinkt oder schwebt, hängt von der mittleren Dichte im Vergleich zur Umgebungsluft ab.',
      }),
    (rng) =>
      AB.sort(rng, {
        f: 'sort-dichten-gase',
        q: 'Ordne die Stoffe nach ihrer Dichte (Werte in dieser Aufgabe gegeben), die kleinste Dichte zuerst.',
        items: ['Wasserstoff (0,09 kg/m³)', 'Helium (0,18 kg/m³)', 'heiße Luft im Ballon (0,9 kg/m³)', 'kalte Umgebungsluft (1,2 kg/m³)'],
        sol: 'Wasserstoff < Helium < heiße Luft < kalte Luft',
        e: 'Wasserstoff hat die kleinste Dichte, danach Helium, dann die heiße Luft. Die kalte Umgebungsluft ist am dichtesten.',
        fw: 'Alle Füllungen, die weniger dicht sind als die Umgebungsluft, erzeugen Auftrieb.',
      }),
    (rng) =>
      AB.sort(rng, {
        f: 'sort-fahrt-ablauf',
        q: 'Bringe die Phasen einer Heißluftballonfahrt in die richtige Reihenfolge.',
        items: [
          'Der Brenner heizt die Luft in der Hülle auf.',
          'Der Ballon richtet sich auf.',
          'Der Ballon hebt vom Boden ab.',
          'Der Pilot hält die Höhe mit kurzen Brennerstößen.',
          'Die Luft kühlt ab, der Ballon sinkt und landet.',
        ],
        sol: 'aufheizen, aufrichten, abheben, Höhe halten, abkühlen und landen',
        e: 'Zuerst muss die Luft erwärmt werden, damit sie Auftrieb erzeugt. Erst dann richtet sich der Ballon auf und hebt ab. Zum Landen lässt man die Luft abkühlen.',
        fw: 'Mit dem Brenner steuert der Pilot die Temperatur der Luft in der Hülle und damit die Höhe.',
      }),
    () =>
      AB.txt({
        f: 'txt-helium',
        q: 'Welches Gas füllt moderne Gasballons und Luftschiffe aus Sicherheitsgründen anstelle von brennbarem Wasserstoff?',
        acc: ['Helium'],
        sol: 'Helium',
        e: 'Helium ist ein Edelgas, das nicht brennt. Es ist nur wenig dichter als Wasserstoff.',
        fw: 'Das Unglück des Luftschiffs Hindenburg 1937 zeigte die Gefahr von Wasserstoff.',
      }),
    (rng) =>
      AB.mc(rng, {
        f: 'mc-hindenburg',
        q: 'Warum füllt man Gasballons heute mit Helium und nicht mit Wasserstoff?',
        ok: 'Helium ist nicht brennbar, Wasserstoff kann sich entzünden.',
        bad: ['Helium hat eine größere Dichte und trägt deshalb mehr.', 'Wasserstoff ist teurer als Helium und deshalb tabu.', 'Wasserstoff ist schwerer als Luft.'],
        e: 'Wasserstoff bildet mit Luft ein explosives Gemisch. Das ist beim Luftschiffunglück der Hindenburg passiert. Helium brennt nicht.',
        fw: 'Wasserstoff hat die kleinste Dichte und wäre besonders tragfähig, ist aber brennbar.',
      }),
    () =>
      AB.cloze({
        f: 'cloze-ballon-dichte',
        q: 'Ergänze den Satz zum Ballonauftrieb.',
        segs: ['Die Dichte der warmen Luft im Ballon ist ', ' als die der Umgebungsluft. Deshalb ist der Auftrieb ', ' als das Gewicht der Füllung.'],
        acc: [['kleiner', 'geringer'], ['größer', 'grösser', 'stärker']],
        sol: 'kleiner; größer',
        e: 'Die verdrängte kalte Luft hat mehr Masse als die warme Füllung. Der Überschuss ist die Tragfähigkeit.',
        fw: 'Auftrieb minus Gewichtskraft ergibt die Kraft, die den Ballon nach oben beschleunigt.',
      }),
    (rng) =>
      AB.pair(rng, {
        f: 'pair-pioniere',
        q: 'Ordne jeder Person oder Gruppe ihre Leistung zu.',
        left: ['Brüder Montgolfier', 'Jacques Charles', 'Graf Zeppelin'],
        right: ['Heißluftballon (1783)', 'Wasserstoffballon (1783)', 'lenkbares Starrluftschiff'],
        e: 'Die Montgolfiers ließen 1783 einen Heißluftballon steigen, Jacques Charles im selben Jahr einen Wasserstoffballon. Graf Zeppelin entwickelte lenkbare Starrluftschiffe.',
        fw: 'Ballonfahrten waren die ersten Flüge, bei denen Menschen die Erde verließen.',
      }),
  ),
)

export const MECH_PART4_GENERATORS = {
  kraeftePfeilAddieren,
  freierFallEinfach,
  schweredruckHydraulikEinfach,
  beschleunigungEinfach,
  gravitationskraftQualitativ,
  grundgesetzBeispiele,
  goldeneRegelKraftwandler,
  auftriebHeissluftballon,
}
