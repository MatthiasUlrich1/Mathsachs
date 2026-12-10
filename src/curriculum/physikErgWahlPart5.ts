/**
 * Physik-Ergaenzungspool, Gruppe Wahl, Teil 5: Messwerterfassung und Videoanalyse (rs), Aufgabenpraktikum (ost).
 * Handgeschriebene Aufgaben (eigene Formulierungen). Zahlen sind Rechenwerte dieser Aufgaben: g = 10 m/s², Luft 1,2 kg/m³.
 */
import { emptyCoordinateScene } from '../lib/coordinateScene'
import {
  barChartTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSlotsTask,
  equationStepsTask,
} from './taskHelpers'
import type { PhysikErgTopic } from './physikErgaenzung'
import { kit, makeTopic } from './physikErgWahlKit'

// ─── Messwerterfassung und Videoanalyse (rs) ───────────────────────────────────
const va = kit('videoanalyse')
const vaGroups: Record<string, string> = {
  [va.key('zeitabstand')]: va.key('szenario-bildrate'),
  [va.key('zeitabstand-luecke')]: va.key('szenario-bildrate'),
  [va.key('geschwindigkeit')]: va.key('szenario-bewegung'),
  [va.key('beschleunigung')]: va.key('szenario-bewegung'),
  [va.key('xt-punkte')]: va.key('szenario-xt'),
  [va.key('ausgleichsgerade')]: va.key('szenario-xt'),
  [va.key('abtastrate-name')]: va.key('szenario-abtast'),
  [va.key('abtastrate-rechnen')]: va.key('szenario-abtast'),
  [va.key('gleichfoermig-klick')]: va.key('szenario-klick'),
  [va.key('fall-klick')]: va.key('szenario-klick'),
}
const videoanalyse = makeTopic(
  'ph-erg-wahl-messwerterfassung-videoanalyse',
  'Messwerterfassung mit Sensoren und Videoanalyse von Bewegungen',
  'rs',
  vaGroups,
  [
    va.tag(
      () =>
        coordinateClickTask({
          question:
            'Ein Ball rollt gleichmäßig durch das Videobild. In Bild 0 liegt er bei (1|2), in Bild 1 bei (3|2), in Bild 2 bei (5|2). Tippe an, wo er in Bild 3 liegt.',
          x: 7,
          y: 2,
          xRange: [0, 10],
          yRange: [0, 6],
          cellSize: 30,
          markers: [
            { x: 1, y: 2, label: '0' },
            { x: 3, y: 2, label: '1' },
            { x: 5, y: 2, label: '2' },
          ],
          instruction: 'Tippe auf den gesuchten Punkt im Bild:',
          solution: '(7|2)',
          explanation: 'Von Bild zu Bild wandert der Ball um 2 Kästchen nach rechts. Von (5|2) aus folgt (7|2).',
        }),
      'gleichfoermig-klick',
      'Bei gleichmäßiger Bewegung legt der Körper in gleichen Zeiten gleiche Wege zurück. Die Ortspunkte im Videobild haben daher gleiche Abstände.',
    ),
    va.tag(
      () =>
        coordinateClickTask({
          question:
            'Ein Ball fällt senkrecht. In Bild 0 ist er auf der Höhe 10, danach beträgt sein Abstand zur Startstelle in Bild n genau n · n Kästchen. Tippe die Ballpositionen für die Bilder 0 bis 3 an (waagerecht bei x = 4).',
          x: 4,
          y: 10,
          points: [
            { x: 4, y: 10 },
            { x: 4, y: 9 },
            { x: 4, y: 6 },
            { x: 4, y: 1 },
          ],
          xRange: [0, 8],
          yRange: [0, 11],
          cellSize: 28,
          instruction: 'Tippe alle vier Positionen an:',
          solution: '(4|10), (4|9), (4|6), (4|1)',
          explanation: 'Abstände 0, 1, 4 und 9 Kästchen unter der Starthöhe 10: Bild 0 bei 10, Bild 1 bei 9, Bild 2 bei 6, Bild 3 bei 1. Die Abstände zwischen den Bildern werden größer, der Ball wird schneller.',
        }),
      'fall-klick',
      'Beim freien Fall legt ein Körper in gleichen Zeitabschnitten immer größere Wege zurück. Das sieht man an den Ortspunkten.',
    ),
    va.val({
      k: 'zeitabstand',
      q: 'Eine Kamera nimmt 25 Bilder pro Sekunde auf. Wie viele Sekunden liegen zwischen zwei aufeinanderfolgenden Bildern?',
      v: 0.04,
      unit: 's',
      kind: 'decimal',
      eps: 0.0005,
      why: 'Zeitabstand = 1 s : 25 = 0,04 s.',
      fw: 'Aus der Bildrate erhält man den Zeitabstand zwischen zwei Bildern als Kehrwert: 1 geteilt durch die Zahl der Bilder pro Sekunde.',
    }),
    va.val({
      k: 'massstab',
      q: 'Im Video ist ein Meterstab (1 m) 200 Pixel lang. Ein Ball legt zwischen zwei Bildern 50 Pixel zurück. Wie viele Zentimeter sind das in Wirklichkeit?',
      v: 25,
      unit: 'cm',
      kind: 'integer',
      why: '200 Pixel entsprechen 100 cm, also gehören 2 Pixel zu 1 cm. 50 Pixel entsprechen 25 cm.',
      fw: 'Der Maßstab rechnet Bildlängen in wirkliche Längen um. Man legt ihn mit einer Strecke bekannter Länge im Bild fest.',
    }),
    va.val({
      k: 'geschwindigkeit',
      q: 'Ein Ball legt in 5 Bildern bei 25 Bildern pro Sekunde eine Strecke von 0,5 m zurück. Wie groß ist seine mittlere Geschwindigkeit in m/s?',
      v: 2.5,
      unit: 'm/s',
      kind: 'decimal',
      eps: 0.01,
      why: '5 Bilder dauern 5 mal 0,04 s = 0,2 s. v = 0,5 m : 0,2 s = 2,5 m/s.',
      fw: 'Die Geschwindigkeit ist Weg durch Zeit. Die Zeit erhält man aus der Zahl der Bilder und der Bildrate.',
    }),
    va.val({
      k: 'beschleunigung',
      q: 'Aus der Videoanalyse folgt: Ein Wagen hat zu Beginn die Geschwindigkeit 1 m/s und nach 0,4 s die Geschwindigkeit 3 m/s. Wie groß ist seine mittlere Beschleunigung in m/s²?',
      v: 5,
      unit: 'm/s²',
      kind: 'integer',
      why: 'a = Geschwindigkeitsänderung : Zeit = (3 m/s − 1 m/s) : 0,4 s = 2 m/s : 0,4 s = 5 m/s².',
      fw: 'Die Beschleunigung gibt an, wie stark sich die Geschwindigkeit pro Sekunde ändert. Man bestimmt sie aus zwei Geschwindigkeiten und dem Zeitabstand.',
    }),
    va.tag(
      () =>
        barChartTask({
          question: 'Aus den Ortspunkten eines beschleunigten Wagens wurden die Wege zwischen aufeinanderfolgenden Bildern bestimmt (Tabelle). Stelle die Wege im Säulendiagramm dar.',
          categories: ['Bild 1-2', 'Bild 2-3', 'Bild 3-4', 'Bild 4-5'],
          data: [4, 8, 12, 16],
          yMax: 16,
          step: 4,
          yLabel: 'Weg in cm',
          visualContent: 'Bild 1-2: 4 cm · Bild 2-3: 8 cm · Bild 3-4: 12 cm · Bild 4-5: 16 cm',
          solution: '4, 8, 12, 16 cm',
          explanation: 'Der Weg zwischen zwei Bildern wächst um immer 4 cm. Weil die Zeit zwischen den Bildern gleich ist, wächst die Geschwindigkeit gleichmäßig an: gleichmäßig beschleunigte Bewegung.',
        }),
      'wege-diagramm',
      'Bei gleichen Zeitabständen zeigt die Länge der Wegabschnitte die Geschwindigkeit an. Wachsen sie gleichmäßig, wird die Bewegung gleichmäßig schneller.',
    ),
    va.mc({
      k: 'perspektive',
      q: 'Ein Ball fliegt schräg auf die Kamera zu. Welcher Fehler entsteht dabei in der Videoanalyse?',
      ok: 'Der Maßstab gilt nur in der Ebene, in der er festgelegt wurde; Wege außerhalb dieser Ebene erscheinen verkürzt oder verlängert.',
      bad: [
        'Das Video zeigt den Ball immer in der richtigen Größe, egal wie weit er entfernt ist.',
        'Die Bildrate ändert sich, wenn sich der Ball auf die Kamera zubewegt.',
        'Der Ball wird beim Zubewegen auf die Kamera automatisch schneller.',
      ],
      why: 'Ein Gegenstand, der näher an der Kamera ist, erscheint größer. Der festgelegte Maßstab passt dann nicht mehr, und die berechneten Wege sind falsch.',
      fw: 'Für gute Videoanalysen steht die Kamera senkrecht zur Bewegungsebene, und der Maßstab liegt in dieser Ebene.',
    }),
    va.ms({
      k: 'fehlerquellen',
      q: 'Welche Ursachen verfälschen die Ergebnisse einer Videoanalyse?',
      ok: [
        'Die Kamera steht nicht senkrecht zur Bewegungsebene.',
        'Der Maßstab liegt nicht in der Ebene der Bewegung.',
        'Die Bildrate des Videos wurde falsch angenommen.',
      ],
      bad: [
        'Der Ball ist rot und nicht blau.',
        'Die Videodatei wurde als MP4 statt als AVI gespeichert.',
        'Im Raum ist das Licht eingeschaltet.',
      ],
      why: 'Perspektive, falscher Maßstab und falsche Bildrate verändern die berechneten Werte. Farbe, Dateiformat und eingeschaltetes Licht ändern daran nichts.',
      fw: 'Wer die Fehlerquellen kennt, plant die Aufnahme so, dass sie möglichst gering bleiben.',
    }),
    va.srt({
      k: 'ablauf',
      q: 'Bringe die Schritte einer Videoanalyse in eine sinnvolle Reihenfolge. Beginne mit dem ersten Schritt.',
      order: [
        'Die Bewegung mit einem Maßstab im Bild aufnehmen',
        'Den Maßstab in der Software festlegen',
        'In jedem Bild den Ort des Körpers markieren',
        'Die Zeit aus der Bildrate berechnen',
        'Weg-Zeit-Diagramm erstellen und auswerten',
      ],
      why: 'Der Maßstab muss schon bei der Aufnahme im Bild sein. Danach legt man ihn fest, markiert die Orte und berechnet die Zeiten. Am Ende steht die Auswertung im Diagramm.',
      fw: 'Eine Videoanalyse macht aus Bildern Messwerte. Jeder Schritt baut auf dem vorhergehenden auf.',
    }),
    va.tag(
      () =>
        coordinateDrawTask({
          question:
            'Bei einem Wagen wurden diese Wertepaare (Zeit in Bildern | Ort in cm) gemessen: (0|0), (1|2), (2|4), (3|6). Trage die vier Messpunkte im Weg-Zeit-Diagramm ein.',
          solutionScene: emptyCoordinateScene({
            xRange: [0, 5],
            yRange: [0, 8],
            snap: 'integer',
            objects: [
              { id: 'p0', kind: 'point', x: 0, y: 0 },
              { id: 'p1', kind: 'point', x: 1, y: 2 },
              { id: 'p2', kind: 'point', x: 2, y: 4 },
              { id: 'p3', kind: 'point', x: 3, y: 6 },
            ],
          }),
          allowedTools: ['select', 'point', 'delete'],
          instruction: 'Werkzeug Punkt: tippe auf die vier Gitterpunkte.',
          snap: 'integer',
          xRange: [0, 5],
          yRange: [0, 8],
          solution: '(0|0), (1|2), (2|4), (3|6)',
          explanation: 'Jedes Wertepaar ergibt einen Punkt im Diagramm. Die Punkte liegen auf einer Geraden: In jedem Bild kommt der gleiche Weg dazu, die Bewegung ist gleichmäßig.',
        }),
      'xt-punkte',
      'Im Weg-Zeit-Diagramm liegen die Messpunkte einer gleichmäßigen Bewegung auf einer Geraden. Die Steigung ist die Geschwindigkeit.',
    ),
    va.tag(
      () =>
        coordinateDrawTask({
          question: 'Die Messpunkte (0|0), (1|2), (2|4) und (3|6) liegen im Weg-Zeit-Diagramm. Zeichne die Gerade, die durch (0|0) und (4|8) verläuft.',
          solutionScene: emptyCoordinateScene({
            xRange: [0, 5],
            yRange: [0, 8],
            snap: 'integer',
            objects: [{ id: 'g', kind: 'line', x1: 0, y1: 0, x2: 4, y2: 8 }],
          }),
          allowedTools: ['select', 'line', 'delete'],
          instruction: 'Werkzeug Gerade: tippe zwei Gitterpunkte, durch die die Gerade gehen soll.',
          snap: 'integer',
          xRange: [0, 5],
          yRange: [0, 8],
          solution: 'Gerade durch (0|0) und (4|8)',
          explanation: 'Die Gerade passt zu allen Messpunkten. Pro Bild steigt sie um 2, die Geschwindigkeit beträgt also 2 cm je Bild.',
        }),
      'ausgleichsgerade',
      'Eine Ausgleichsgerade fasst Messpunkte zusammen. Aus ihrer Steigung liest man die Geschwindigkeit ab.',
    ),
    va.cz({
      k: 'zeitabstand-luecke',
      q: 'Ergänze den Satz zur Videoanalyse.',
      seg: ['Aus der Bildrate ergibt sich der ', ' zwischen zwei Bildern.'],
      acc: [['Zeitabstand', 'zeitliche Abstand', 'Abstand in der Zeit']],
      sol: 'Zeitabstand',
      why: 'Bei 25 Bildern je Sekunde liegen 0,04 s zwischen zwei Bildern. Dieser Zeitabstand dient als Zeitmaß für die Auswertung.',
      fw: 'Eine Videoanalyse hat ihre eigene Uhr: Die Bildrate gibt den Takt an, in dem Messpunkte entstehen.',
    }),
    va.pm({
      k: 'begriffe',
      q: 'Ordne jedem Begriff der Messwerterfassung seine Bedeutung zu.',
      pairs: [
        ['Abtastrate', 'Anzahl der Messwerte pro Sekunde'],
        ['Bildrate', 'Anzahl der Bilder pro Sekunde'],
        ['Maßstab', 'Umrechnung von Bildlänge in wirkliche Länge'],
        ['Ausgleichsgerade', 'Gerade, die am besten zu den Messpunkten passt'],
      ],
      leftTitle: 'Begriff',
      rightTitle: 'Bedeutung',
      why: 'Die Abtastrate gehört zu Sensoren, die Bildrate zu Videos. Der Maßstab macht aus Pixeln Meter, die Ausgleichsgerade fasst Messpunkte zusammen.',
      fw: 'Sensoren und Kameras liefern Messwerte in festem Takt. Die Zahl der Werte pro Sekunde bestimmt, wie fein man eine Bewegung erfasst.',
    }),
    va.ce({
      k: 'aenderung-folge',
      q: 'Veränderungen bei der Aufnahme haben Folgen für die Auswertung. Ordne jeder Veränderung die Folge zu.',
      leftTitle: 'Veränderung',
      rightTitle: 'Folge',
      pairs: [
        ['Die Bildrate wird verdoppelt.', 'Der Zeitabstand zwischen den Bildern halbiert sich.'],
        ['Die Abtastrate ist zu niedrig.', 'Schnelle Vorgänge werden nicht erfasst.'],
        ['Der Maßstab wird zu klein angenommen.', 'Die berechnete Geschwindigkeit fällt zu klein aus.'],
        ['Die Kamera steht schräg zur Bewegung.', 'Die Wege werden verzerrt dargestellt.'],
      ],
      why: 'Doppelt so viele Bilder bedeuten halb so lange Abstände. Bei zu seltenen Messungen fallen schnelle Änderungen durchs Raster. Ein zu kleiner Maßstab ergibt zu kurze Wege, und eine schräge Aufnahme verfälscht Längen.',
      fw: 'Aufnahme und Auswertung hängen eng zusammen. Wer die Folgen kennt, wählt Bildrate und Maßstab passend.',
    }),
    va.txt({
      k: 'abtastrate-name',
      q: 'Wie nennt man die Anzahl der Messwerte, die ein Sensor pro Sekunde aufnimmt?',
      acc: ['Abtastrate', 'die Abtastrate', 'Messrate', 'Abtastfrequenz'],
      sol: 'Abtastrate',
      why: 'Die Abtastrate gibt an, wie oft ein Sensor pro Sekunde einen Wert liest, zum Beispiel 20-mal je Sekunde.',
      fw: 'Je höher die Abtastrate, desto genauer lassen sich schnelle Veränderungen verfolgen. Eine zu niedrige Rate verpasst Einzelheiten.',
    }),
    va.val({
      k: 'abtastrate-rechnen',
      q: 'Ein Sensor misst 20-mal pro Sekunde. Wie viele Messwerte erhält man in 3 Sekunden?',
      v: 60,
      kind: 'integer',
      why: '20 Messwerte je Sekunde mal 3 Sekunden = 60 Messwerte.',
      fw: 'Die Zahl der Messwerte ergibt sich aus Abtastrate mal Messdauer. Sie legt fest, wie groß die Messreihe wird.',
    }),
  ],
)

// ─── Aufgabenpraktikum: Loesungsstrategien (ost) ───────────────────────────────
const ap = kit('praktikum')
const apGroups: Record<string, string> = {
  [ap.key('fermi-atem')]: ap.key('szenario-fermi'),
  [ap.key('fermi-luft')]: ap.key('szenario-fermi'),
  [ap.key('fermi-name')]: ap.key('szenario-fermi'),
  [ap.key('ek-fahrrad')]: ap.key('szenario-energie'),
  [ap.key('energie-slots')]: ap.key('szenario-energie'),
  [ap.key('modell-freier-fall')]: ap.key('szenario-energie'),
  [ap.key('nutzwert-a')]: ap.key('szenario-nutzwert'),
  [ap.key('nutzwert-gewinner')]: ap.key('szenario-nutzwert'),
  [ap.key('nutzwert-ablauf')]: ap.key('szenario-nutzwert'),
}
const aufgabenpraktikum = makeTopic(
  'ph-erg-wahl-aufgabenpraktikum-loesungsstrategien',
  'Aufgabenpraktikum: Lösungsstrategien (Bilanzen, Modelle, Nutzwertanalyse)',
  'ost',
  apGroups,
  [
    ap.tag(
      () =>
        equationStepsTask({
          question:
            'Kräftebilanz: Ein Körper hängt an zwei gleichen Seilen und an einem weiteren Seil mit der festen Kraft 6 N nach oben. Die Gewichtskraft beträgt 20 N. Im Gleichgewicht gilt 2x + 6 = 20 (x: Kraft je Seil in N). Bestimme x durch Umformen.',
          start: { ax: 2, b: 6, cx: 0, d: 20 },
          buttons: [
            { kind: 'sub', n: 6 },
            { kind: 'add', n: 6 },
            { kind: 'div', n: 2 },
            { kind: 'mul', n: 2 },
          ],
          solutionOps: [
            { kind: 'sub', n: 6 },
            { kind: 'div', n: 2 },
          ],
          solution: 7,
          explanation: '2x + 6 = 20 | − 6 ergibt 2x = 14. Danach | : 2 ergibt x = 7. Jedes der beiden Seile trägt 7 N.',
        }),
      'kraefte-gleichung',
      'Im Gleichgewicht ist die Summe der nach oben wirkenden Kräfte gleich der Summe der nach unten wirkenden Kräfte. Daraus erhält man eine Gleichung für die gesuchte Kraft.',
    ),
    ap.val({
      k: 'fermi-atem',
      q: 'Fermi-Abschätzung: Ein Mensch atmet in Ruhe etwa 15-mal pro Minute. Wie viele Atemzüge sind das an einem Tag?',
      v: 21600,
      kind: 'integer',
      why: 'Ein Tag hat 24 · 60 = 1 440 Minuten. 15 Atemzüge je Minute ergeben 15 · 1 440 = 21 600 Atemzüge.',
      fw: 'Bei Fermi-Aufgaben zerlegt man eine Frage in einfache, grob abschätzbare Schritte. Es geht um die richtige Größenordnung, nicht um viele Stellen.',
    }),
    ap.val({
      k: 'fermi-luft',
      q: 'Schätze die Masse der Luft in einem Klassenzimmer von 8 m Länge, 6 m Breite und 3 m Höhe. Die Dichte der Luft beträgt 1,2 kg/m³. Wie viele kg Luft sind es?',
      v: 172.8,
      unit: 'kg',
      kind: 'decimal',
      eps: 0.1,
      why: 'Volumen = 8 m · 6 m · 3 m = 144 m³. Masse = Dichte · Volumen = 1,2 kg/m³ · 144 m³ = 172,8 kg.',
      fw: 'Mit Masse = Dichte mal Volumen kann man viele Alltagsmengen abschätzen. Auch bei unsichtbarer Luft kommen überraschend große Massen heraus.',
    }),
    ap.val({
      k: 'ek-fahrrad',
      q: 'Energiebilanz: Ein Fahrrad mit Fahrer hat zusammen die Masse 100 kg und rollt mit 5 m/s. Wie groß ist seine kinetische Energie in J? (E = ½ · m · v²)',
      v: 1250,
      unit: 'J',
      kind: 'integer',
      why: 'E = 0,5 · 100 kg · (5 m/s)² = 50 kg · 25 m²/s² = 1 250 J.',
      fw: 'Bei der Energiebilanz vergleicht man Anfangs- und Endzustand. Die kinetische Energie hängt quadratisch von der Geschwindigkeit ab.',
    }),
    ap.val({
      k: 'hangabtrieb',
      q: 'Kräftebilanz: Eine Kiste mit der Masse 50 kg (Gewichtskraft 500 N) steht auf einer Rampe. Die Hangabtriebskraft ist die Gewichtskraft mal sin α. Mit sin α = 0,2 ergibt sich welche Kraft in N?',
      v: 100,
      unit: 'N',
      kind: 'integer',
      why: 'F = 500 N · 0,2 = 100 N. Um die Kiste an der Rampe zu halten, braucht man mindestens diese Kraft.',
      fw: 'Auf einer schiefen Ebene zerlegt man die Gewichtskraft in zwei Teile: Der Teil entlang der Rampe zieht hangabwärts, der Teil senkrecht dazu drückt auf die Rampe.',
    }),
    ap.tag(
      () =>
        dragDropSlotsTask({
          question:
            'Energiebilanz beim reibungsfreien Fall aus der Höhe h: Am Anfang hat der Körper nur potenzielle Energie, unmittelbar vor dem Aufprall nur kinetische. Setze beide Terme gleich.',
          items: [
            { label: 'm · g · h', value: 0 },
            { label: '=', value: 1 },
            { label: '½ · m · v²', value: 2 },
            { label: 'm · v', value: 3 },
            { label: 'm · g · v', value: 4 },
          ],
          correctSlots: [0, 1, 2],
          solution: 'm · g · h = ½ · m · v²',
          explanation: 'Die potenzielle Energie m · g · h wird vollständig in kinetische Energie ½ · m · v² umgewandelt. Daraus folgt v = √(2 · g · h), unabhängig von der Masse.',
          instruction: 'Ziehe drei passende Bausteine in die Felder.',
          checkMode: 'strict',
        }),
      'energie-slots',
      'Die Energieerhaltung besagt: Die Summe aus potenzieller und kinetischer Energie bleibt ohne Reibung konstant.',
    ),
    ap.mc({
      k: 'modell-freier-fall',
      q: 'Eine kompakte Stahlkugel fällt 2 m tief. Welche Modellannahme ist sinnvoll?',
      ok: 'Der Luftwiderstand kann vernachlässigt werden, das Modell des freien Falls reicht aus.',
      bad: [
        'Man muss den Luftwiderstand genau berechnen, weil er den Fall bestimmt.',
        'Die Kugel fällt wegen ihrer Masse gleichmäßig mit konstanter Geschwindigkeit.',
        'Der freie Fall gilt nur für sehr leichte Körper.',
      ],
      why: 'Bei einer kompakten, schweren Kugel und kurzer Strecke ist die Luftreibung klein gegen die Gewichtskraft. Das einfache Modell des freien Falls ist ausreichend.',
      fw: 'Ein Modell wählt man so einfach wie möglich und so genau wie nötig. Seine Gültigkeit begründet man mit einer Abschätzung der vernachlässigten Einflüsse.',
    }),
    ap.ms({
      k: 'modell-aussagen',
      q: 'Welche Aussagen zur Modellbildung stimmen?',
      ok: [
        'Jedes Modell hat einen Gültigkeitsbereich.',
        'Idealisierungen und Annahmen müssen offengelegt werden.',
        'Ergebnisse sind auf Plausibilität zu prüfen.',
      ],
      bad: [
        'Ein Modell gilt immer, wenn die Rechnung richtig ist.',
        'Je mehr Einflüsse man berücksichtigt, desto einfacher wird das Modell.',
        'Annahmen müssen nicht genannt werden, wenn das Ergebnis stimmt.',
      ],
      why: 'Modelle gelten nur in einem begrenzten Bereich. Man nennt seine Annahmen und prüft das Ergebnis. Mehr Einflüsse machen ein Modell komplizierter, nicht einfacher.',
      fw: 'Beim Lösen von Aufgaben legt man zuerst die Annahmen fest. So bleibt nachvollziehbar, wann das Ergebnis gilt.',
    }),
    ap.val({
      k: 'nutzwert-a',
      q: 'Nutzwertanalyse: Die Kriterien Kosten, Effizienz und Aufwand haben die Gewichte 3, 2 und 1. Variante A erhält dafür die Punkte 4, 3 und 2. Wie groß ist der Nutzwert von A (gewichtete Summe)?',
      v: 20,
      kind: 'integer',
      why: '3 · 4 + 2 · 3 + 1 · 2 = 12 + 6 + 2 = 20.',
      fw: 'Beim Nutzwert multipliziert man die Punkte je Kriterium mit dem Gewicht und addiert alles. Wichtigere Kriterien zählen mehr.',
    }),
    ap.mc({
      k: 'nutzwert-gewinner',
      q: 'Gewichte: Kosten 3, Effizienz 2, Aufwand 1. Variante A hat die Punkte 4, 3, 2 (Nutzwert 20). Variante B erhält 5, 2, 3. Welche Variante wird nach der Nutzwertanalyse gewählt?',
      ok: 'Variante B mit dem Nutzwert 22',
      bad: ['Variante A mit dem Nutzwert 20', 'Beide sind gleich gut', 'Variante B mit dem Nutzwert 10'],
      why: 'Für B gilt: 3 · 5 + 2 · 2 + 1 · 3 = 15 + 4 + 3 = 22. Das ist mehr als 20, also gewinnt B.',
      fw: 'Die Entscheidung folgt dem größten Nutzwert. Ändern sich die Gewichte, kann sich die Rangfolge ändern.',
      instr: 'Wähle die richtige Entscheidung:',
    }),
    ap.srt({
      k: 'nutzwert-ablauf',
      q: 'Bringe die Schritte einer Nutzwertanalyse in eine sinnvolle Reihenfolge. Beginne mit dem ersten Schritt.',
      order: [
        'Kriterien festlegen',
        'Die Kriterien gewichten',
        'Jede Variante je Kriterium mit Punkten bewerten',
        'Gewichtete Summen berechnen',
        'Entscheidung begründen und auf Plausibilität prüfen',
      ],
      why: 'Erst legt man fest, wonach entschieden wird, und gewichtet das. Dann bewertet man die Varianten, rechnet und begründet die Entscheidung.',
      fw: 'Eine Nutzwertanalyse macht Entscheidungen nachvollziehbar, weil Kriterien und Gewichte offenliegen.',
    }),
    ap.pm({
      k: 'methoden',
      q: 'Ordne jeder Methode ihren Zweck im Aufgabenpraktikum zu.',
      pairs: [
        ['Fermi-Abschätzung', 'Größenordnung mit groben Annahmen finden'],
        ['Kräftebilanz', 'Summe aller Kräfte auf einen Körper aufstellen'],
        ['Energiebilanz', 'zugeführte, gespeicherte und abgegebene Energie vergleichen'],
        ['Nutzwertanalyse', 'Varianten mit gewichteten Kriterien bewerten'],
      ],
      leftTitle: 'Methode',
      rightTitle: 'Zweck',
      why: 'Fermi-Aufgaben liefern die Größenordnung, Bilanzen beruhen auf Erhaltungssätzen oder Gleichgewichten. Die Nutzwertanalyse hilft beim Entscheiden.',
      fw: 'Im Aufgabenpraktikum wählt man die Methode passend zur Fragestellung. Bilanzen sind für Kräfte und Energien, Fermi-Aufgaben für Schätzungen.',
    }),
    ap.cz({
      k: 'plausibilitaet-luecke',
      q: 'Ergänze den Satz zur Auswertung.',
      seg: ['Jedes Ergebnis prüft man abschließend auf ', ', zum Beispiel nach Größenordnung und Einheit.'],
      acc: [['Plausibilität', 'Plausibilitaet']],
      sol: 'Plausibilität',
      why: 'Eine Plausibilitätsprüfung deckt Rechen- und Einheitenfehler auf, bevor man das Ergebnis weitergibt.',
      fw: 'Wer ein Ergebnis mit einer groben Abschätzung vergleicht, erkennt grobe Fehler sofort.',
    }),
    ap.ce({
      k: 'idealisierung-folge',
      q: 'Idealisierungen verändern das Ergebnis. Ordne jeder Vernachlässigung die Folge für das berechnete Ergebnis zu.',
      leftTitle: 'Vernachlässigt wird …',
      rightTitle: 'Folge',
      pairs: [
        ['die Reibung auf der Bahn', 'Die berechnete Endgeschwindigkeit ist zu groß.'],
        ['der Luftwiderstand bei schnellem Fall', 'Die berechnete Fallzeit ist zu kurz.'],
        ['Wärmeverluste am Gefäß', 'Der berechnete Wirkungsgrad ist zu hoch.'],
        ['die Masse der Seilrolle', 'Die berechnete Beschleunigung ist zu groß.'],
      ],
      why: 'Ohne Reibung wird weniger Energie abgegeben, deshalb ist die Geschwindigkeit zu groß. Ohne Luftwiderstand fällt der Körper rechnerisch schneller. Ohne Wärmeverluste scheint mehr Nutzenergie anzukommen. Ohne Rollenmasse ist weniger Masse zu beschleunigen.',
      fw: 'Beim Vereinfachen fragt man: In welche Richtung verändert die Annahme das Ergebnis? So schätzt man die Unsicherheit ab.',
    }),
    ap.val({
      k: 'unsicherheit',
      q: 'Eine Länge wird zu 20,0 cm bestimmt, die Messunsicherheit beträgt 0,5 cm. Wie groß ist die relative Unsicherheit in Prozent?',
      v: 2.5,
      unit: '%',
      kind: 'decimal',
      eps: 0.01,
      why: 'Relative Unsicherheit = 0,5 cm : 20,0 cm = 0,025, das sind 2,5 %.',
      fw: 'Die relative Unsicherheit setzt die Unsicherheit ins Verhältnis zum Messwert. Sie macht Ergebnisse unterschiedlicher Größe vergleichbar.',
    }),
    ap.txt({
      k: 'fermi-name',
      q: 'Nach welchem italienischen Physiker (Nachname) sind Abschätzaufgaben benannt, bei denen man mit groben Annahmen die Größenordnung bestimmt?',
      acc: ['Fermi', 'Enrico Fermi', 'Fermi-Aufgaben'],
      sol: 'Enrico Fermi',
      why: 'Enrico Fermi (1901 bis 1954) war bekannt für seine Abschätzungen. Nach ihm heißen die Fermi-Aufgaben.',
      fw: 'Fermi-Aufgaben trainieren, mit unvollständigen Daten sinnvoll zu rechnen. Dabei zählt die Größenordnung.',
    }),
  ],
)

export const PHYSIK_ERG_WAHL_PART5: PhysikErgTopic[] = [videoanalyse, aufgabenpraktikum]
