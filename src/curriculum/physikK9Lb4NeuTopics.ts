/**
 * Physik Gymnasium Sachsen, Klasse 9, Lernbereich 4: Physikalisches Praktikum.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K9_LB4_NEU_TOPIC_IDS:
 *
 *   - ph-k9-lb4-planung  Versuch planen (Ziel, Geräte, Sicherheit, Ablauf)
 *   - ph-k9-lb4-protokoll  Protokollieren (Gliederung, Messwerttabelle mit Einheiten, Ablesen)
 *   - ph-k9-lb4-auswertung  Auswertung und Fehler (systematisch/zufällig, relative Abweichung, Fehlerquellen)
 *   - ph-k9-lb4-diagramm  Diagramm aus Messwerten (Achsen, Maßstab, Ausgleichsgerade, Steigung)
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren (physik9.ts) werden
 *   nicht angefasst. HAND_WRITTEN (physik9.ts, ph-k9-lb4-praktikum) gewinnt bei Überschneidung;
 *   dessen Szenarien (Messfehler-Definition, Mittelwert gegen zufällige Fehler, Bedienfehler,
 *   Messreihe nach Zeit sortieren, abhängige Variable bei Feder und Weg-Zeit) werden hier nicht
 *   wiederholt.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k9n:), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen desselben Lernbereichs.
 * - Abgrenzung zu K8 LB4 (Forschungsfrage, Variablen, Messreihe, Messunsicherheit als Grundlagen):
 *   Hier steht das Praktikum als Ganzes im Mittelpunkt (Planung mit Sicherheit, Protokollgliederung,
 *   Fehlerarten, relative Abweichung in Prozent, Ausgleichsgerade und Steigung). Die Fachaufgaben
 *   aus K9 LB1 bis LB3 (Diode/LED, Transformator, Bewegungsgesetze) werden nicht wiederholt; sie
 *   liefern nur die Versuchskontexte, gefragt wird nach der Methode.
 * - Prüfen: npx vitest run physikNeuQuality -t "K9 LB4"
 *
 * Konventionen: Dezimalkomma, Einheiten nach DIN. Fallbeschleunigung wird in dieser Datei nicht
 * für Rechenaufgaben benötigt (g ≈ 9,81 m/s² nur als Hintergrund der Fallstrecken 4,9 m; 19,6 m; 44,1 m).
 * Relative Abweichung = |Messwert − Sollwert| : Sollwert. Die Genauigkeitsklasse von Zeigerinstrumenten
 * kommt bewusst nicht vor (über K9); stattdessen wird eine absolute Geräteabweichung (z. B. 0,1 V)
 * vorgegeben. Spannungsgrenzen für Schülerexperimente: höchstens 25 V Wechselspannung bzw. 60 V
 * Gleichspannung (Vorgaben zur Sicherheit im Unterricht, RiSU); Netzgeräte der Schulsammlung liefern
 * Schutzkleinspannung, die Netzspannung 230 V ist für Schülerversuche tabu.
 * Ausgleichsgeraden werden mit Gitterpunkten gezeichnet (Toleranz im Zeichenwerkzeug 0,15 Einheiten);
 * in jeder Diagramm-Aufgabe nennt der Text, welche Größe waagerecht und welche senkrecht aufgetragen ist
 * (das Koordinatengitter beschriftet die Achsen nur mit x und y).
 * Szenario-Gruppen (SCENARIO_GROUPS am Dateiende): Aufgaben zum selben Versuch teilen eine
 * Content-Identität und kommen höchstens einmal je Runde vor (Regel 0c).
 */
import { generateCoordinateSceneSvg, type CoordinateScene } from '../lib/coordinateScene'
import type { Rng } from '../lib/rng'
import { classifySlotsTask } from './biologieHelpers'
import {
  causeEffectTask,
  choicePickTask,
  circuitBuildTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSortTask,
  meterReadTask,
  mixedVariants,
  multiSelectTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K9_LB4_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k9-lb4-planung',
  'ph-k9-lb4-protokoll',
  'ph-k9-lb4-auswertung',
  'ph-k9-lb4-diagramm',
]

// ─── lokale Helfer (nur Verpackung, keine Inhalte) ────────────────────────────

const KEY = 'ph:k9n:lb4'

const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

interface McSpec {
  key: string
  q: string
  right: string
  wrong: string[]
  why: string
  fw: string
  hint?: string
}

/** Einfachauswahl; Antwortreihenfolge wird je Seed gemischt. */
const mc =
  (s: McSpec) =>
  (rng: Rng): Task =>
    choicePickTask({
      question: s.q,
      choices: shuffled(rng, [s.right, ...s.wrong]),
      correct: s.right,
      solution: s.right,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
      instruction: s.hint ?? 'Wähle die zutreffende Aussage:',
    })

interface MsSpec {
  key: string
  q: string
  right: string[]
  wrong: string[]
  why: string
  fw: string
  hint?: string
}

const ms =
  (s: MsSpec) =>
  (rng: Rng): Task =>
    multiSelectTask({
      question: s.q,
      choices: shuffled(rng, [...s.right, ...s.wrong]),
      correct: s.right,
      solution: s.right.join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
      instruction: s.hint ?? 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  /** left[i] gehört zu right[i]. */
  pairs: Array<[string, string]>
  why: string
  fw: string
  hint?: string
  leftTitle?: string
  rightTitle?: string
}

const pairParts = (s: PairSpec, rng: Rng) => {
  const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
  const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
  const correctLinks: Record<string, string> = {}
  s.pairs.forEach((_, i) => {
    correctLinks[`l${i}`] = `r${i}`
  })
  return {
    left,
    right: shuffled(rng, rightAll),
    correctLinks,
    solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
  }
}

const pm =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const p = pairParts(s, rng)
    return pairMatchTask({
      question: s.q,
      left: p.left,
      right: p.right,
      correctLinks: p.correctLinks,
      solution: p.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
      instruction: s.hint ?? 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
    })
  }

const ce =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const p = pairParts(s, rng)
    return causeEffectTask({
      question: s.q,
      left: p.left,
      right: p.right,
      correctLinks: p.correctLinks,
      solution: p.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
      leftTitle: s.leftTitle,
      rightTitle: s.rightTitle,
      instruction: s.hint,
    })
  }

interface ValSpec {
  key: string
  q: string
  value: number
  unit: string
  kind: 'integer' | 'decimal'
  solution: string
  why: string
  fw: string
  eps?: number
}

const val =
  (s: ValSpec) =>
  (): Task =>
    valueTask({
      question: s.q,
      answerKind: s.kind,
      unit: s.unit,
      value: s.value,
      solution: s.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
      eps: s.eps ?? 1e-6,
    })

interface SortSpec {
  key: string
  q: string
  /** Bereits in der richtigen Reihenfolge; die Anzeige wird gemischt. */
  inOrder: string[]
  why: string
  fw: string
}

const srt =
  (s: SortSpec) =>
  (rng: Rng): Task =>
    dragDropSortTask({
      question: s.q,
      items: s.inOrder.map((label, i) => ({ label, value: i })),
      correctOrder: s.inOrder.map((_, i) => i),
      solution: s.inOrder.join(' → '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
      rng,
    })

interface ClassSpec {
  key: string
  q: string
  slots: string[]
  /** [Text, Index des Fachs] */
  items: Array<[string, number]>
  why: string
  fw: string
  hint?: string
}

const cls =
  (s: ClassSpec) =>
  (rng: Rng): Task => ({
    ...classifySlotsTask(rng, {
      question: s.q,
      slotLabels: s.slots,
      itemLabels: s.items.map(([t]) => t),
      correctSlots: s.items.map(([, k]) => k),
      solution: s.items.map(([t, k]) => `${t} → ${s.slots[k]}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      instruction: s.hint ?? 'Ziehe jede Angabe in das passende Feld.',
    }),
    dedupeKey: `${KEY}-${s.key}`,
  })

/** Widget-Aufgaben (meterReadTask, circuitBuildTask, coordinateDrawTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string, key?: string): Task => ({
  ...t,
  fachwissen: { text },
  // coordinateDrawTask kennt keinen dedupeKey im Input: hier ergänzen.
  ...(key ? { dedupeKey: `${KEY}-${key}` } : {}),
})

type Pt = { x: number; y: number }

const gridScene = (xMax: number, yMax: number, line?: [Pt, Pt]): CoordinateScene => ({
  xRange: [0, xMax],
  yRange: [0, yMax],
  cellSize: 32,
  snap: 'integer',
  objects: line
    ? [{ id: 'g1', kind: 'line', x1: line[0].x, y1: line[0].y, x2: line[1].x, y2: line[1].y }]
    : [],
})

/** Bild der Messpunkte (ohne Lösungsgerade) für Zeichenaufgaben. */
const dataPointsSvg = (xMax: number, yMax: number, pts: Pt[]): string =>
  generateCoordinateSceneSvg({
    xRange: [0, xMax],
    yRange: [0, yMax],
    cellSize: 32,
    snap: 'integer',
    objects: pts.map((p, i) => ({ id: `d${i}`, kind: 'point' as const, x: p.x, y: p.y, color: '#c62828' })),
  })

// ─── ph-k9-lb4-planung: Versuch planen ────────────────────────────────────────

const planung: Topic['generate'] = mixedVariants(
  mc({
    key: 'plan-ziel',
    q: 'Für ein Praktikum soll das Versuchsziel schriftlich festgehalten werden. Welche Formulierung ist ein brauchbares, überprüfbares Ziel?',
    right: 'Untersuchen, wie die Fallzeit einer Stahlkugel von der Fallhöhe abhängt (Höhen von 0,20 m bis 1,20 m).',
    wrong: [
      'Das Fallen von Körpern untersuchen.',
      'Zeigen, dass die Fallzeit proportional zur Fallhöhe ist.',
      'Die Fallzeit mit einer Lichtschranke messen.',
    ],
    why: 'Ein Ziel nennt die untersuchte Abhängigkeit und den Bereich der Messungen. „Das Fallen untersuchen“ ist zu unbestimmt, die Lichtschranke beschreibt nur das Vorgehen, und „zeigen, dass“ nimmt ein Ergebnis vorweg, das zudem nicht stimmt: Die Fallzeit wächst langsamer als die Fallhöhe.',
    fw: 'Das Versuchsziel hält schriftlich fest, was der Versuch klären soll. Es muss so genau sein, dass sich daraus ergibt, welche Größen verändert und welche gemessen werden.',
  }),
  pm({
    key: 'plan-geraete',
    q: 'Ordne jeder Messgröße ein geeignetes Gerät zu.',
    pairs: [
      ['Fallzeit einer Kugel (etwa 0,5 s)', 'Lichtschranke mit elektronischem Zeitmesser'],
      ['Fallstrecke von 1,20 m', 'Maßband oder Meterstab'],
      ['Spannung an einer LED', 'Voltmeter, parallel zur LED geschaltet'],
      ['Stromstärke durch die LED', 'Amperemeter, in Reihe zur LED geschaltet'],
      ['Masse eines Wagens (etwa 400 g)', 'digitale Waage'],
    ],
    why: 'Das Gerät muss zur Messgröße und zur erwarteten Größenordnung passen. Eine Spannung misst man über dem Bauteil (parallel), eine Stromstärke im Stromkreis (in Reihe). Kurze Zeiten bestimmt man besser elektronisch als von Hand.',
    fw: 'Bei der Planung wählt man zu jeder Messgröße ein Gerät, dessen Messbereich und Genauigkeit zum erwarteten Wert passen. Spannungsmesser werden parallel, Strommesser in Reihe zum Bauteil geschaltet.',
  }),
  mc({
    key: 'plan-zeitmessgeraet',
    q: 'Ein Wagen auf der Fahrbahn braucht für eine Messstrecke von 0,50 m etwa 1,0 s. Diese Zeit soll auf etwa 0,01 s genau bestimmt werden. Welches Gerät ist dafür geeignet?',
    right: 'zwei Lichtschranken, die die Zeit elektronisch messen',
    wrong: [
      'eine Handstoppuhr, weil sie Hundertstelsekunden anzeigt',
      'eine Smartphone-Stoppuhr, die man per Fingertipp startet und stoppt',
      'eine Wanduhr mit Sekundenzeiger',
    ],
    why: 'Beim Starten und Stoppen von Hand entsteht eine Reaktionszeit von etwa 0,2 s. Sie ist viel größer als die geforderte Genauigkeit von 0,01 s. Die Anzeige in Hundertstelsekunden macht eine Handmessung nicht genauer. Lichtschranken lösen Start und Stopp selbst aus.',
    fw: 'Die Genauigkeit einer Messung ist nicht dasselbe wie die Zahl der Stellen in der Anzeige. Bei Messungen von Hand kommt zu jeder Zeitmessung noch die Reaktionszeit des Experimentierenden hinzu.',
  }),
  ms({
    key: 'plan-sicherheit-trafo',
    q: 'Ein Transformator wird im Praktikum an einem Netzgerät mit Wechselspannung betrieben. Welche Regeln gehören zum sicheren Experimentieren?',
    right: [
      'Die Schaltung nur bei ausgeschaltetem Netzgerät aufbauen oder verändern.',
      'Den Aufbau vor dem Einschalten von der Lehrkraft kontrollieren lassen.',
      'Die Spannung am Netzgerät zuerst auf null stellen und nach dem Einschalten langsam erhöhen.',
      'Bei Geruch, Rauch oder Funken sofort das Netzgerät ausschalten und die Lehrkraft rufen.',
    ],
    wrong: [
      'Kabel mit beschädigter Isolierung weiterverwenden, solange die Schaltung funktioniert.',
      'Die Primärspule an die Steckdose (230 V) anschließen, damit die Messwerte größer werden.',
      'Kabel bei eingeschalteter Spannung umstecken, wenn man dabei nur eine Hand benutzt.',
    ],
    why: 'Im Schülerexperiment wird nur an spannungsfreien Schaltungen gearbeitet und erst nach der Kontrolle eingeschaltet. Beschädigte Kabel sind auszusondern, und die Netzspannung von 230 V ist für Schülerversuche tabu.',
    fw: 'Die Sicherheit im Praktikum beruht auf drei Dingen: geeigneten Geräten, einem überlegten Vorgehen vor dem Einschalten und richtigem Verhalten bei Störungen. Gefährlich wird ein Stromkreis, wenn ein hoher Strom durch den Körper fließen kann.',
  }),
  srt({
    key: 'plan-ablauf-led',
    q: 'Ein Versuch zur Kennlinie einer LED wird vorbereitet und durchgeführt. Bringe die Arbeitsschritte in die sinnvolle Reihenfolge.',
    inOrder: [
      'Versuchsziel und Fragestellung festlegen',
      'Geräte auswählen und eine Schaltskizze zeichnen',
      'Schaltung bei ausgeschaltetem Netzgerät aufbauen und kontrollieren lassen',
      'Spannung schrittweise erhöhen und jeweils Spannung und Stromstärke notieren',
      'Messwerte auswerten und im Diagramm darstellen',
      'Ergebnis formulieren und Fehlerquellen diskutieren',
    ],
    why: 'Zuerst wird festgelegt, was untersucht werden soll, dann werden Geräte und Aufbau geplant. Gemessen wird erst nach dem kontrollierten Aufbau. Auswertung und Fehlerdiskussion folgen auf die Messung.',
    fw: 'Ein Praktikum verläuft in der Reihenfolge Planung, Aufbau, Messung, Auswertung, Ergebnis. Wer zuerst plant, spart später Messungen und vermeidet Gefahren.',
  }),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Plane den Versuchsaufbau für die Kennlinie der LED D1: Die LED liegt mit dem Vorwiderstand R1 an der Batterie. Die Stromstärke durch die LED und die Spannung an der LED sollen gleichzeitig gemessen werden. Achte auf die richtige Polung der LED.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'led', id: 'D1', label: 'D1' },
          { kind: 'ammeter', id: 'A1', label: 'A' },
          { kind: 'voltmeter', id: 'V1', label: 'V' },
          { kind: 'tee', id: 't1' },
          { kind: 'tee', id: 't2' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['A1', 'R1', 'D1'] },
          { type: 'series', a: 'A1', b: 'D1' },
          { type: 'series', a: 'R1', b: 'D1' },
          { type: 'parallel', a: 'V1', b: 'D1' },
          { type: 'noShortCircuit' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'c2', col: 0, row: 2 },
          { id: 'R1', col: 1, row: 0 },
          { id: 't1', col: 2, row: 0 },
          { id: 'c3', col: 3, row: 0, rot: 2 },
          { id: 'V1', col: 2, row: 1, rot: 1 },
          { id: 'D1', col: 3, row: 1, rot: 1 },
          { id: 'A1', col: 1, row: 2 },
          { id: 't2', col: 2, row: 2, rot: 2 },
          { id: 'c4', col: 3, row: 2, rot: 3 },
        ],
        solution:
          'Batterie, Vorwiderstand R1, LED D1 und Amperemeter A bilden einen Kreis; das Voltmeter V liegt parallel zur LED, und die Anode der LED zeigt zum Pluspol.',
        explanation:
          'Das Amperemeter misst die Stromstärke, die durch die LED fließt, und muss deshalb in Reihe zu ihr liegen. Das Voltmeter misst die Spannung an der LED und wird parallel zu ihr geschaltet. Der Vorwiderstand begrenzt die Stromstärke, und die LED leuchtet nur in Durchlassrichtung.',
        dedupeKey: `${KEY}-plan-aufbau-led-messschaltung`,
      }),
      'Strommesser stehen in Reihe, Spannungsmesser parallel zum untersuchten Bauteil. Schaltet man ein Amperemeter parallel, schließt man das Bauteil praktisch kurz.',
    ),
  mc({
    key: 'plan-messbereich-allgemein',
    q: 'Die Stromstärke in einer Schaltung ist vor dem Versuch unbekannt. Wie gehst du bei einem Messgerät mit mehreren Messbereichen vor?',
    right: 'Ich beginne mit dem größten Messbereich und schalte auf einen kleineren um, wenn der Zeiger nur wenig ausschlägt.',
    wrong: [
      'Ich beginne mit dem kleinsten Messbereich, weil man dort am genauesten abliest.',
      'Ich wähle den mittleren Messbereich und wechsle ihn während der Messung nie.',
      'Ich wähle den Messbereich beliebig, weil das Messgerät gegen Überlastung immer geschützt ist.',
    ],
    why: 'Ein zu kleiner Messbereich kann ein Zeigerinstrument überlasten und beschädigen. Mit dem größten Bereich ist das Gerät sicher, und durch Umschalten nach unten erreicht man, dass der Zeiger im oberen Teil der Skala steht.',
    fw: 'Ein Zeigerinstrument darf nur bis zum Endwert des eingestellten Messbereichs belastet werden. Die Ablesegenauigkeit ist im oberen Teil der Skala am besten.',
  }),
  mc({
    key: 'plan-messbereich-konkret',
    q: 'Du erwartest im Versuch eine Stromstärke von etwa 35 mA. Das Amperemeter hat die Messbereiche 3 mA, 30 mA, 300 mA und 3 A. Welchen Messbereich stellst du ein?',
    right: '300 mA',
    wrong: ['30 mA', '3 mA', '3 A'],
    why: 'Die Bereiche 3 mA und 30 mA liegen unter dem erwarteten Wert von 35 mA, das Gerät würde überlastet. Von den übrigen Bereichen ist 300 mA der kleinste, in dem der Zeiger bei 35 mA schon deutlich ausschlägt. Mit 3 A wäre der Ausschlag winzig und die Ablesung ungenau.',
    fw: 'Man wählt den kleinsten Messbereich, dessen Endwert größer ist als der erwartete Messwert. So ist das Gerät geschützt, und der Ausschlag ist möglichst groß.',
    hint: 'Wähle den Messbereich:',
  }),
  val({
    key: 'plan-anzahl-messungen',
    q: 'Im Fallversuch wird die Fallhöhe von 0,20 m bis 1,20 m in Schritten von 0,20 m verändert. Jede Fallhöhe wird dreimal gemessen. Wie viele Einzelmessungen sind insgesamt nötig?',
    value: 18,
    unit: 'Messungen',
    kind: 'integer',
    solution: '18 Messungen',
    why: 'Die Fallhöhen sind 0,20 m; 0,40 m; 0,60 m; 0,80 m; 1,00 m und 1,20 m, also sechs verschiedene Höhen. Bei je drei Wiederholungen sind das 6 · 3 = 18 Einzelmessungen.',
    fw: 'Bei der Planung rechnet man den Aufwand aus: Zahl der Einstellungen mal Zahl der Wiederholungen. Mehrere Messungen je Einstellung machen den Mittelwert verlässlicher.',
  }),
  ms({
    key: 'plan-geraete-trafo',
    q: 'Es soll untersucht werden, wie die Spannung an der Sekundärspule eines Transformators von der Windungszahl abhängt. Welche Geräte und Hilfsmittel gehören zum Aufbau?',
    right: [
      'eine Wechselspannungsquelle mit kleiner Spannung (Netzgerät)',
      'zwei Spulen mit verschiedenen Windungszahlen und ein Eisenkern',
      'zwei Voltmeter für Wechselspannung (Primär- und Sekundärseite)',
      'Verbindungskabel mit Sicherheitssteckern',
    ],
    wrong: [
      'eine Flachbatterie als Spannungsquelle',
      'eine Stoppuhr zur Zeitmessung',
      'ein Thermometer zur Messung der Kerntemperatur',
    ],
    why: 'Gemessen werden Spannungen, also braucht man zwei Voltmeter. Ein Transformator arbeitet nur mit sich ändernder Spannung. An einer Batterie entsteht auf der Sekundärseite dauerhaft keine Spannung.',
    fw: 'Zur Planung gehört eine Geräteliste: Für jede Messgröße braucht man ein passendes Messgerät, und die Spannungsquelle muss zur Art der Spannung passen, die das Bauteil braucht. Alles Überflüssige bleibt weg.',
  }),
  cls({
    key: 'plan-abschnitte-trafo',
    q: 'Zur Planung eines Transformatorversuchs sind Stichpunkte gesammelt worden. Ordne jeden Stichpunkt dem Planungsabschnitt zu.',
    slots: ['Ziel', 'Geräte', 'Sicherheit', 'Durchführung'],
    items: [
      ['Untersuchen, wie die Sekundärspannung von der Windungszahl der Sekundärspule abhängt', 0],
      ['Prüfen, ob das Verhältnis der Spannungen dem Verhältnis der Windungszahlen entspricht', 0],
      ['Wechselspannungs-Netzgerät 0 bis 12 V, zwei Spulen mit Eisenkern', 1],
      ['zwei Vielfachmessgeräte mit dem Messbereich 0 bis 30 V Wechselspannung', 1],
      ['Aufbau nur bei ausgeschaltetem Netzgerät verändern', 2],
      ['Nur Schutzkleinspannung verwenden, keine Spule an die Steckdose anschließen', 2],
      ['Primärspannung auf 6,0 V einstellen und die Sekundärspannung ablesen', 3],
      ['Sekundärspule wechseln und die Messung für jede Windungszahl wiederholen', 3],
    ],
    why: 'Das Ziel sagt, was untersucht wird. Unter Geräte stehen die benötigten Bauteile und Messgeräte, unter Sicherheit die Schutzregeln. Die Durchführung beschreibt, in welchen Schritten gemessen wird.',
    fw: 'Eine Versuchsplanung besteht aus Ziel, Geräten, Sicherheitshinweisen und Durchführung. Jeder Abschnitt beantwortet eine eigene Frage: Was wird untersucht, womit, wie sicher und in welchen Schritten.',
  }),
  srt({
    key: 'plan-umstecken',
    q: 'Im laufenden Versuch soll ein Messgerät an eine andere Stelle der Schaltung gesteckt werden. Bringe die Schritte in die richtige Reihenfolge.',
    inOrder: [
      'Spannung am Netzgerät auf null stellen und das Netzgerät ausschalten',
      'Das Messgerät an der neuen Stelle anschließen',
      'Den neuen Aufbau kontrollieren (Polung, Messbereich, keine losen Kabel)',
      'Das Netzgerät einschalten und die Spannung langsam erhöhen',
    ],
    why: 'Umgesteckt wird nur spannungsfrei. Danach wird kontrolliert, bevor wieder eingeschaltet wird, damit ein Fehler im Aufbau keinen Schaden anrichtet.',
    fw: 'Änderungen an einer Schaltung erfolgen immer im spannungsfreien Zustand. Nach jedem Umbau wird der Aufbau kontrolliert, bevor die Spannung wieder eingeschaltet wird.',
  }),
  mc({
    key: 'plan-vorversuch',
    q: 'Vor der eigentlichen Messreihe führst du einen Vorversuch durch. Wozu dient er?',
    right: 'Er zeigt die Größenordnung der Messwerte und hilft, Messbereiche, Schrittweite und Zahl der Messpunkte festzulegen.',
    wrong: [
      'Er liefert die endgültigen Messwerte, die später ins Protokoll übernommen werden.',
      'Er soll beweisen, dass das erwartete Ergebnis stimmt.',
      'Er ersetzt die Kontrolle des Aufbaus durch die Lehrkraft.',
    ],
    why: 'Im Vorversuch erkennt man grob, in welchem Bereich die Messwerte liegen und wo sie sich stark ändern. Mit diesem Wissen plant man die Messreihe. Die endgültigen Werte entstehen in der Hauptmessung, und die Kontrolle des Aufbaus bleibt unverzichtbar.',
    fw: 'Ein Vorversuch ist ein grober Probelauf. Er verhindert, dass der Messbereich zu klein oder die Schrittweite unbrauchbar gewählt wird.',
  }),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Plane den Aufbau zur Bestimmung des Widerstands R1: Die Stromstärke durch R1 und die Spannung an R1 sollen gleichzeitig gemessen werden. Die Schaltung soll mit dem Schalter S1 ein- und ausgeschaltet werden können.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'ammeter', id: 'A1', label: 'A' },
          { kind: 'voltmeter', id: 'V1', label: 'V' },
          { kind: 'tee', id: 't1' },
          { kind: 'tee', id: 't2' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['S1', 'A1', 'R1'] },
          { type: 'series', a: 'A1', b: 'R1' },
          { type: 'series', a: 'S1', b: 'R1' },
          { type: 'parallel', a: 'V1', b: 'R1' },
          { type: 'noShortCircuit' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'c2', col: 0, row: 2 },
          { id: 'S1', col: 1, row: 0, on: true },
          { id: 't1', col: 2, row: 0 },
          { id: 'c3', col: 3, row: 0, rot: 2 },
          { id: 'V1', col: 2, row: 1, rot: 1 },
          { id: 'R1', col: 3, row: 1, rot: 1 },
          { id: 'A1', col: 1, row: 2 },
          { id: 't2', col: 2, row: 2, rot: 2 },
          { id: 'c4', col: 3, row: 2, rot: 3 },
        ],
        solution:
          'Batterie, Schalter S1, Widerstand R1 und Amperemeter A bilden einen Kreis; das Voltmeter V liegt parallel zu R1.',
        explanation:
          'Das Amperemeter misst die Stromstärke durch R1 und muss deshalb in Reihe zu R1 liegen. Das Voltmeter misst die Spannung an R1 und wird parallel zu R1 geschaltet. Der Schalter liegt in Reihe im Stromkreis, damit man den Strom schnell unterbrechen und R1 nicht unnötig erwärmen muss.',
        dedupeKey: `${KEY}-plan-aufbau-widerstand-messschaltung`,
      }),
      'Zur Planung gehört eine Schaltskizze. Man prüft, ob jedes Messgerät an der Stelle steht, an der es die gewünschte Größe misst, bevor man aufbaut.',
    ),
  cls({
    key: 'plan-spannungsquelle-zulaessig',
    q: 'Für Schülerexperimente gibt es Obergrenzen für die Spannung. Ordne jede Spannungsquelle ein: Darf sie in einem Schülerexperiment verwendet werden?',
    slots: ['für Schülerexperimente zulässig', 'nicht zulässig'],
    items: [
      ['Netzgerät, eingestellt auf 12 V Wechselspannung', 0],
      ['Flachbatterie mit 4,5 V Gleichspannung', 0],
      ['Netzgerät, eingestellt auf 24 V Gleichspannung', 0],
      ['Steckdose mit 230 V Wechselspannung', 1],
      ['Netzgerät, eingestellt auf 40 V Wechselspannung', 1],
      ['Netzgerät, eingestellt auf 100 V Gleichspannung', 1],
    ],
    why: 'Für Schülerexperimente gelten die Grenzen von höchstens 25 V Wechselspannung und höchstens 60 V Gleichspannung. 12 V Wechselspannung, 4,5 V und 24 V Gleichspannung liegen darunter. 230 V, 40 V Wechselspannung und 100 V Gleichspannung überschreiten sie.',
    fw: 'Wie gefährlich ein Stromkreis ist, hängt von der Stromstärke ab, die durch den Körper fließt, und diese wächst mit der Spannung. Deshalb dürfen Schüler nur mit begrenzten Spannungen experimentieren, und Wechselspannung ist strenger begrenzt als Gleichspannung.',
    hint: 'Ziehe jede Spannungsquelle in das passende Feld.',
  }),
  ce({
    key: 'plan-stoerung-verhalten',
    q: 'Im Praktikum tritt eine Störung auf. Ordne jeder Situation das richtige Verhalten zu.',
    pairs: [
      ['Aus dem Netzgerät steigt Rauch auf', 'Netzgerät ausschalten und sofort die Lehrkraft rufen'],
      ['Die Isolierung eines Kabels ist an einer Stelle aufgerissen', 'Kabel nicht benutzen, aussortieren und der Lehrkraft melden'],
      ['Der Zeiger des Amperemeters schlägt bis zum Skalenende aus', 'Spannung ausschalten, Schaltung prüfen und einen größeren Messbereich wählen'],
      ['Wasser läuft über den Tisch zum Netzgerät', 'Netzgerät ausschalten, nicht in das Wasser greifen und die Lehrkraft rufen'],
    ],
    why: 'In allen Fällen wird zuerst die Spannungsquelle ausgeschaltet. Erst danach sucht man die Ursache. Beschädigte Geräte und Kabel werden nicht weiterverwendet, sondern gemeldet.',
    fw: 'Bei Störungen im Praktikum gilt: erst ausschalten, dann nachdenken. Mängel an Geräten meldet man der Lehrkraft, damit sie repariert oder ersetzt werden.',
    leftTitle: 'Situation',
    rightTitle: 'Verhalten',
  }),
)

// ─── ph-k9-lb4-protokoll: Protokollieren ──────────────────────────────────────

const protokoll: Topic['generate'] = mixedVariants(
  srt({
    key: 'prot-gliederung',
    q: 'Ein Versuchsprotokoll hat eine feste Gliederung. Bringe die Abschnitte in die übliche Reihenfolge.',
    inOrder: [
      'Kopf mit Titel, Name und Datum',
      'Aufgabe bzw. Versuchsziel',
      'Geräte und Versuchsaufbau mit Skizze',
      'Durchführung',
      'Messwerte in einer Tabelle',
      'Auswertung mit Rechnung und Diagramm',
      'Ergebnis und Fehlerdiskussion',
    ],
    why: 'Das Protokoll folgt dem Weg des Versuchs: Erst wird gesagt, was untersucht wird und womit, dann wie gearbeitet wurde, danach kommen die Messwerte, ihre Auswertung und das Ergebnis.',
    fw: 'Ein Versuchsprotokoll muss so geschrieben sein, dass jemand anderes den Versuch nachvollziehen und wiederholen kann. Die feste Gliederung sorgt dafür, dass keine wichtige Angabe fehlt.',
  }),
  pm({
    key: 'prot-abschnitt-inhalt',
    q: 'Ordne jedem Protokollabschnitt seinen Inhalt zu.',
    pairs: [
      ['Aufgabe', 'Fragestellung, die der Versuch beantworten soll'],
      ['Aufbau', 'beschriftete Skizze oder Schaltplan mit allen Geräten'],
      ['Durchführung', 'knappe Beschreibung, was in welcher Reihenfolge gemacht wurde'],
      ['Auswertung', 'Rechnungen, Diagramm und Mittelwerte aus den Messwerten'],
      ['Ergebnis', 'Antwort auf die Fragestellung mit Zahlenwert, Einheit und Abweichung'],
    ],
    why: 'Jeder Abschnitt hat eine eigene Aufgabe. Rechnungen gehören in die Auswertung, die Antwort auf die Ausgangsfrage ins Ergebnis, und die Skizze mit den Geräten in den Aufbau.',
    fw: 'Die Abschnitte eines Protokolls trennen Beschreibung, Messung und Auswertung. Dadurch erkennt man, was gemessen und was erst daraus berechnet wurde.',
  }),
  mc({
    key: 'prot-tabellenkopf',
    q: 'Im Fallversuch werden Fallhöhe und Fallzeit gemessen. Welcher Tabellenkopf entspricht den Regeln für Messwerttabellen?',
    right: 'Fallhöhe h in m | Fallzeit t in s',
    wrong: ['h | t', 'Fallhöhe h in s | Fallzeit t in m', 'Messung 1 | Messung 2'],
    why: 'Im Spaltenkopf stehen Größe, Formelzeichen und Einheit. Die Zahlen darunter werden dann ohne Einheit geschrieben. Vertauscht man die Einheiten, passt die Angabe nicht mehr zur Größe.',
    fw: 'In einer Messwerttabelle stehen Größe, Formelzeichen und Einheit einmal im Spaltenkopf, zum Beispiel „t in s“. Die Zahlenwerte in den Zeilen werden dann ohne Einheit geschrieben.',
    hint: 'Wähle den richtigen Tabellenkopf:',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Bei einem Versuch mit einem Widerstand steht der Zeiger des Amperemeters wie abgebildet. Für die Messwerttabelle brauchst du die Stromstärke in mA. Lies sie ab.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 30,
        majorStep: 5,
        minorStep: 1,
        unit: 'mA',
        value: 17,
        range: 'Messbereich 0 … 30 mA',
        solution: '17 mA',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 5 mA) liegen fünf Abschnitte, ein Abschnitt steht also für 1 mA. Der Zeiger steht zwei Abschnitte hinter der Zahlenmarke 15, die Stromstärke beträgt 17 mA.',
        dedupeKey: `${KEY}-prot-meter-strom-lesen`,
      }),
      'Vor dem Ablesen bestimmt man den Wert eines Skalenabschnitts: Abstand zweier Zahlenmarken geteilt durch die Zahl der Abschnitte dazwischen. Man blickt senkrecht auf die Skala und notiert die Zahl mit der Einheit.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Das Voltmeter ist im Messbereich 0 … 3 V angeschlossen. Auf der Skala ist auch der Wert für den größeren Messbereich aufgedruckt. Lies die Spannung für das Protokoll ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 3,
        majorStep: 0.5,
        minorStep: 0.1,
        unit: 'V',
        value: 2.4,
        range: 'Messbereich 0 … 3 V',
        otherScale: { max: 15, majorStep: 5, minorStep: 1 },
        solution: '2,4 V',
        explanation:
          'Maßgeblich ist die Skala des eingestellten Messbereichs 0 … 3 V. Zwischen den Zahlenmarken 2 und 2,5 liegen fünf Abschnitte zu je 0,1 V. Der Zeiger steht vier Abschnitte hinter der 2, also bei 2,4 V.',
        dedupeKey: `${KEY}-prot-meter-spannung-zweiskalen`,
      }),
      'Bei Geräten mit mehreren Messbereichen gilt immer die Skala des eingestellten Bereichs. Die zweite aufgedruckte Skala gehört zum anderen Bereich und darf nicht verwechselt werden.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Im Protokoll einer Gruppe steht „U = 4,5 V“ (Messbereich 0 … 6 V). Stelle den Zeiger des Voltmeters so ein, wie er bei diesem Eintrag gestanden haben muss.',
        instrument: 'voltmeter',
        mode: 'set',
        min: 0,
        max: 6,
        majorStep: 1,
        minorStep: 0.5,
        unit: 'V',
        value: 4.5,
        range: 'Messbereich 0 … 6 V',
        solution: 'Zeiger bei 4,5 V',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 1 V) liegt ein Teilstrich für 0,5 V. Die Angabe 4,5 V liegt auf dem Teilstrich zwischen den Zahlenmarken 4 und 5.',
        dedupeKey: `${KEY}-prot-meter-spannung-einstellen`,
      }),
      'Ein Protokolleintrag muss zur Skala des Geräts passen. Umgekehrt kann man aus einem Eintrag die Zeigerstellung rekonstruieren, wenn Messbereich und Teilung bekannt sind.',
    ),
  val({
    key: 'prot-umrechnen-ma',
    q: 'Das Amperemeter zeigt 0,35 A. In der Messwerttabelle steht im Spaltenkopf „I in mA“. Welche Zahl trägst du ein?',
    value: 350,
    unit: 'mA',
    kind: 'integer',
    solution: '350',
    why: 'Es gilt 1 A = 1000 mA. Also sind 0,35 A = 0,35 · 1000 mA = 350 mA. Die Zahl in der Tabelle muss zur Einheit im Spaltenkopf passen.',
    fw: 'Beim Umrechnen ändert sich nur die Einheit, nicht die Größe selbst: 1 A = 1000 mA. Die Zahl in der Tabelle muss immer zur Einheit im Spaltenkopf passen.',
  }),
  mc({
    key: 'prot-stellenzahl',
    q: 'Der Zeiger eines Voltmeters steht genau auf dem Teilstrich 3,4 V; der Abstand der Teilstriche beträgt 0,1 V. Welche Eintragung ist im Protokoll sinnvoll?',
    right: 'U = 3,4 V',
    wrong: ['U = 3 V', 'U = 3,4000 V', 'U = 3,43 V'],
    why: 'Die Skala erlaubt eine Angabe auf 0,1 V. „3 V“ wirft eine Stelle weg, „3,4000 V“ und „3,43 V“ täuschen eine Genauigkeit vor, die das Gerät nicht liefert.',
    fw: 'Die Stellenzahl eines Messwerts zeigt, wie genau gemessen wurde. Man schreibt so viele Stellen, wie die Skala hergibt, und nicht mehr.',
    hint: 'Wähle die sinnvolle Eintragung:',
  }),
  ms({
    key: 'prot-beobachtung',
    q: 'Im Fallversuch wurden zwei Kugeln (10 g und 20 g) aus 1,00 m Höhe fallen gelassen. Welche Aussagen gehören in den Messwert- bzw. Beobachtungsteil des Protokolls?',
    right: [
      'Die 10-g-Kugel braucht im Mittel 0,45 s, die 20-g-Kugel ebenfalls 0,45 s.',
      'Die Einzelmessungen schwanken zwischen 0,43 s und 0,47 s.',
      'Beide Kugeln schlagen für das Ohr gleichzeitig auf dem Boden auf.',
    ],
    wrong: [
      'Der Versuch bestätigt, dass alle Körper gleich schnell fallen.',
      'Die Schwankungen entstehen durch die Reaktionszeit beim Starten der Uhr.',
      'Die Masse beeinflusst die Fallzeit nicht, weil sich Gewichtskraft und Trägheit ausgleichen.',
    ],
    why: 'Zahlen und Beobachtungen halten fest, was gemessen oder gesehen wurde. Bestätigungen, Ursachen und Erklärungen sind Deutungen und gehören in die Auswertung oder in die Fehlerdiskussion.',
    fw: 'Messwerte und Beobachtungen werden ohne Erklärung notiert. Deutungen und Schlussfolgerungen stehen in der Auswertung, damit man Messung und Interpretation auseinanderhalten kann.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Zum Protokoll einer Abkühlungsmessung gehört die Wassertemperatur nach 5 min. Lies sie am Thermometer ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 50,
        majorStep: 10,
        minorStep: 1,
        unit: '°C',
        value: 37,
        solution: '37 °C',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 10 °C) liegen zehn Abschnitte, ein Abschnitt steht für 1 °C. Die Flüssigkeitssäule endet sieben Abschnitte über der Marke 30 °C, die Temperatur beträgt 37 °C.',
        dedupeKey: `${KEY}-prot-meter-thermometer-lesen`,
      }),
      'Auch bei Thermometern bestimmt man zuerst den Wert eines Skalenabschnitts. Man liest am oberen Ende der Flüssigkeitssäule ab, mit dem Auge in gleicher Höhe, und schreibt die Zahl mit der Einheit ins Protokoll.',
    ),
  mc({
    key: 'prot-ergebnissatz',
    q: 'Aus U = 4,5 V und I = 18 mA wurde der Widerstand R = 250 Ω berechnet. Auf dem Widerstand steht 240 Ω, die Herstellertoleranz beträgt 5 %. Welcher Ergebnissatz im Protokoll ist am besten?',
    right: 'Aus den Messwerten ergibt sich R = 250 Ω. Das sind etwa 4 % mehr als der Aufdruck von 240 Ω und damit innerhalb der Toleranz von 5 %.',
    wrong: [
      'Der Versuch hat gut funktioniert: Der Widerstand stimmt ungefähr mit dem Aufdruck überein.',
      'Es ergab sich R = 250 Ω. Das passt nicht zum Aufdruck von 240 Ω, die Messung war also falsch.',
      'Der Widerstand hat 250 Ω, weil sich sein Wert beim Messen durch das Erwärmen erhöht hat.',
    ],
    why: 'Ein Ergebnissatz nennt Zahlenwert mit Einheit, vergleicht mit dem Sollwert und bewertet die Abweichung. Die Abweichung ist 10 Ω von 240 Ω, das sind etwa 4 %, also weniger als 5 %. Die anderen Sätze sind ungenau, bewerten die Abweichung falsch oder erfinden eine Ursache.',
    fw: 'Das Ergebnis im Protokoll beantwortet die Ausgangsfrage in einem vollständigen Satz. Es enthält Zahlenwert und Einheit, bei Bedarf den Vergleich mit einem Sollwert und eine Bewertung.',
    hint: 'Wähle den besten Ergebnissatz:',
  }),
  ce({
    key: 'prot-mangel-verbesserung',
    q: 'Ordne jedem Mangel in einem Protokoll die passende Verbesserung zu.',
    pairs: [
      ['Messwerte stehen ohne Einheiten in der Tabelle', 'Größe, Formelzeichen und Einheit in den Spaltenkopf schreiben'],
      ['Die Skizze des Aufbaus hat keine Beschriftung', 'Bauteile, Messgeräte und Messstellen beschriften'],
      ['Ergebnis: „passt ungefähr“', 'Zahlenwert mit Einheit und Abweichung angeben'],
      ['Messwerte wurden erst zu Hause aus dem Gedächtnis aufgeschrieben', 'Werte sofort beim Messen im Protokoll notieren'],
    ],
    why: 'Jeder Mangel macht das Protokoll schwer nachvollziehbar. Die Verbesserung stellt jeweils her, was fehlt: vollständige Angaben, eindeutige Beschriftung, ein überprüfbares Ergebnis und ehrlich festgehaltene Messwerte.',
    fw: 'Ein gutes Protokoll ist vollständig, eindeutig beschriftet und zeitnah geführt. Das Ergebnis besteht aus einem Zahlenwert mit Einheit, nicht aus einer ungefähren Aussage.',
    leftTitle: 'Mangel',
    rightTitle: 'Verbesserung',
  }),
  mc({
    key: 'prot-korrektur',
    q: 'Beim Messen schreibst du versehentlich 0,54 s statt 0,45 s in die Tabelle. Wie korrigierst du richtig?',
    right: 'Den falschen Wert so durchstreichen, dass er lesbar bleibt, und den richtigen Wert daneben schreiben.',
    wrong: [
      'Den falschen Wert mit Korrekturflüssigkeit überdecken, damit die Tabelle sauber aussieht.',
      'Den Wert unauffällig überschreiben, damit niemand etwas bemerkt.',
      'Die ganze Tabelle auf einem neuen Blatt neu schreiben und das alte Blatt wegwerfen.',
    ],
    why: 'Ein Protokoll ist das Originaldokument der Messung. Korrekturen müssen nachvollziehbar bleiben, deshalb wird der alte Wert nur durchgestrichen und nicht unleserlich gemacht.',
    fw: 'Messwerte werden nie gelöscht oder unleserlich gemacht. Ein Durchstreichen lässt erkennen, was zuerst notiert wurde und was korrigiert wurde.',
  }),
  val({
    key: 'prot-spalte-widerstand',
    q: 'In deiner Messwerttabelle steht in der ersten Zeile U = 1,5 V und I = 12 mA. Du ergänzt eine Spalte „R in Ω“. Welche Zahl trägst du in der ersten Zeile ein?',
    value: 125,
    unit: 'Ω',
    kind: 'integer',
    solution: '125 Ω',
    why: 'Zuerst wird die Stromstärke in Ampere umgerechnet: 12 mA = 0,012 A. Dann ist R = U : I = 1,5 V : 0,012 A = 125 Ω.',
    fw: 'Berechnete Spalten einer Tabelle müssen in der Einheit ihres Spaltenkopfs stehen. Vor dem Rechnen werden die Größen in passende Einheiten umgerechnet, hier Milliampere in Ampere.',
  }),
  cls({
    key: 'prot-eintraege-pruefen',
    q: 'Prüfe die Einträge in den Messwerttabellen verschiedener Gruppen und ordne jeden Eintrag zu.',
    slots: ['sinnvoll notiert', 'Einheit fehlt', 'Stellenzahl passt nicht zur Messgenauigkeit'],
    items: [
      ['U = 3,4 V (Teilstrichabstand am Voltmeter 0,1 V)', 0],
      ['I = 17 mA (Teilstrichabstand am Amperemeter 1 mA)', 0],
      ['Spalte „Masse m“ mit dem Eintrag 250 (keine Einheit im Kopf)', 1],
      ['Spalte „Stromstärke I“ mit dem Eintrag 0,35 (keine Einheit im Kopf)', 1],
      ['t = 0,4512 s (Handstoppuhr, Anzeige in 0,01 s)', 2],
      ['T = 22 °C (Thermometer mit Teilstrichabstand 0,1 °C, Anzeige bei 21,8)', 2],
    ],
    why: 'Die ersten beiden Einträge geben Wert, Einheit und eine zur Skala passende Stellenzahl an. Bei den nächsten beiden fehlt die Einheit. Die letzten beiden geben mehr oder weniger Stellen an, als das Gerät hergibt.',
    fw: 'Ein Messwert besteht aus Zahl und Einheit, und seine Stellenzahl entspricht der Ablesegenauigkeit. Zu viele Stellen täuschen Genauigkeit vor, zu wenige verschenken sie.',
  }),
)

// ─── ph-k9-lb4-auswertung: Auswertung und Fehler ──────────────────────────────

const auswertung: Topic['generate'] = mixedVariants(
  cls({
    key: 'ausw-fehlerart',
    q: 'Ordne die Ursachen für Abweichungen der richtigen Fehlerart zu.',
    slots: ['systematischer Fehler', 'zufälliger Fehler'],
    items: [
      ['Das Amperemeter zeigt ohne Strom schon 0,02 A an.', 0],
      ['Am Anfang des Maßbands fehlen 2 cm; jede Länge wird um 2 cm zu klein gemessen.', 0],
      ['Die Stoppuhr geht um 1 % zu schnell.', 0],
      ['Die Handstoppuhr wird mal früher, mal später gedrückt.', 1],
      ['Beim Ablesen blickt man mal von links, mal von rechts auf den Zeiger.', 1],
      ['Die Spannung des Netzgeräts schwankt während der Messung leicht.', 1],
    ],
    why: 'Verstellter Nullpunkt, falsche Skala und eine falsch gehende Uhr verfälschen alle Werte in dieselbe Richtung: systematische Fehler. Ungleichmäßiges Auslösen, wechselnder Blickwinkel und Schwankungen der Quelle lassen die Werte mal nach oben, mal nach unten streuen: zufällige Fehler.',
    fw: 'Systematische Fehler verschieben alle Messwerte in dieselbe Richtung, zum Beispiel durch ein falsch eingestelltes Gerät. Zufällige Fehler streuen mal nach oben, mal nach unten und lassen sich durch häufiges Messen verkleinern.',
  }),
  mc({
    key: 'ausw-mittelung-wirkung',
    q: 'Du misst die Fallzeit zehnmal und bildest den Mittelwert. Der Zeitmesser läuft jedoch durch einen Gerätefehler bei jeder Messung 0,05 s zu lang. Was bewirkt das Mitteln?',
    right: 'Die zufälligen Schwankungen der Einzelwerte werden ausgeglichen, die Abweichung von 0,05 s bleibt im Mittelwert erhalten.',
    wrong: [
      'Auch die Abweichung von 0,05 s verschwindet, weil sich beim Mitteln alle Fehler aufheben.',
      'Der Mittelwert wird um die Hälfte der Abweichung, also um 0,025 s, kleiner.',
      'Das Mitteln verändert gar nichts, weil zehn Messungen zu wenige sind.',
    ],
    why: 'Der Gerätefehler wirkt bei jeder Messung gleich und ist damit systematisch. Er steckt in jedem Einzelwert und deshalb auch im Mittelwert. Nur die zufälligen Schwankungen gleichen sich aus.',
    fw: 'Mittelwertbildung verringert zufällige Fehler, aber keine systematischen. Systematische Fehler findet man nur durch Kontrolle des Geräts, etwa durch Vergleich mit einem genaueren Gerät.',
  }),
  val({
    key: 'ausw-mittelwert-geschwindigkeit',
    q: 'Ein Wagen legt auf der Fahrbahn die Strecke 1,20 m zurück. Fünf Zeitmessungen mit Lichtschranken ergeben 3,04 s; 2,97 s; 3,01 s; 2,99 s und 2,99 s. Bilde zuerst den Mittelwert der Zeit und berechne damit die Geschwindigkeit des Wagens.',
    value: 0.4,
    unit: 'm/s',
    kind: 'decimal',
    solution: '0,40 m/s',
    why: 'Die Summe der Zeiten ist 3,04 s + 2,97 s + 3,01 s + 2,99 s + 2,99 s = 15,00 s, der Mittelwert also 15,00 s : 5 = 3,00 s. Damit ist v = s : t = 1,20 m : 3,00 s = 0,40 m/s.',
    fw: 'Bei der Auswertung mittelt man zuerst die gemessene Größe und rechnet erst dann weiter. Der Mittelwert ist die Summe aller Messwerte geteilt durch ihre Anzahl; die Geschwindigkeit ergibt sich aus v = s : t.',
    eps: 0.005,
  }),
  val({
    key: 'ausw-relabw-netzgeraet',
    q: 'Ein Netzgerät ist auf 6,0 V Gleichspannung eingestellt. Ein genaues Messgerät zeigt am Ausgang 5,7 V an. Wie groß ist die relative Abweichung vom eingestellten Wert?',
    value: 5,
    unit: '%',
    kind: 'decimal',
    solution: '5 %',
    why: 'Die absolute Abweichung beträgt 6,0 V − 5,7 V = 0,3 V. Bezogen auf den eingestellten Wert ist das 0,3 V : 6,0 V = 0,05, also 5 %.',
    fw: 'Die relative Abweichung gibt an, wie groß die Abweichung im Verhältnis zum Sollwert ist: |Messwert − Sollwert| : Sollwert. Multipliziert man mit 100, erhält man Prozent.',
    eps: 0.01,
  }),
  val({
    key: 'ausw-relabw-wagen',
    q: 'Auf einer Fahrbahn soll ein Wagen mit 0,50 m/s fahren (Sollwert). Aus gemessenem Weg und gemessener Zeit ergibt sich 0,46 m/s. Wie groß ist die relative Abweichung?',
    value: 8,
    unit: '%',
    kind: 'decimal',
    solution: '8 %',
    why: 'Die absolute Abweichung beträgt 0,50 m/s − 0,46 m/s = 0,04 m/s. Bezogen auf den Sollwert: 0,04 : 0,50 = 0,08, also 8 %.',
    fw: 'Bei der relativen Abweichung wird immer durch den Sollwert geteilt, nicht durch den Messwert. Sie macht Messungen verschiedener Größen vergleichbar.',
    eps: 0.01,
  }),
  val({
    key: 'ausw-relabw-widerstand',
    q: 'Auf einem Widerstand steht der Wert 200 Ω. Aus gemessener Spannung und Stromstärke wird 194 Ω berechnet. Wie groß ist die relative Abweichung vom Aufdruck?',
    value: 3,
    unit: '%',
    kind: 'decimal',
    solution: '3 %',
    why: 'Die absolute Abweichung beträgt 200 Ω − 194 Ω = 6 Ω. Bezogen auf den Aufdruck: 6 Ω : 200 Ω = 0,03, also 3 %.',
    fw: 'Handelsübliche Widerstände haben eine Fertigungstoleranz von meist 5 % oder weniger. Eine kleinere Abweichung vom Aufdruck muss deshalb nicht auf einen Messfehler hindeuten.',
    eps: 0.01,
  }),
  mc({
    key: 'ausw-relabw-vergleich',
    q: 'Die Länge einer Fahrbahn (2,00 m) wird mit einer Abweichung von 2 cm gemessen, die Dicke eines Drahtes (5,0 mm) mit einer Abweichung von 0,2 mm. Welche Messung ist relativ genauer?',
    right: 'Die Längenmessung: 1 % gegenüber 4 % bei der Drahtdicke.',
    wrong: [
      'Die Dickenmessung, weil 0,2 mm weniger ist als 2 cm.',
      'Beide sind gleich genau, weil beide Abweichungen klein gegenüber einem Meter sind.',
      'Man kann die Genauigkeit nicht vergleichen, weil die Einheiten verschieden sind.',
    ],
    why: 'Bei der Länge sind 2 cm von 200 cm genau 1 %. Bei der Drahtdicke sind 0,2 mm von 5,0 mm genau 4 %. Die relative Abweichung hat keine Einheit und erlaubt deshalb den Vergleich.',
    fw: 'Absolute Abweichungen hängen von der Einheit und der Größe der Messgröße ab. Erst die relative Abweichung zeigt, wie gut eine Messung im Verhältnis zur gemessenen Größe ist.',
  }),
  ms({
    key: 'ausw-massnahmen-fallzeit',
    q: 'Welche Maßnahmen verringern die Abweichungen bei der Fallzeitmessung wirklich?',
    right: [
      'Die Zeit mit einer Lichtschranke statt mit der Handstoppuhr messen.',
      'Jede Fallhöhe mehrfach messen und den Mittelwert bilden.',
      'Die Fallhöhe mit einem Maßband bestimmen statt nach Augenmaß.',
    ],
    wrong: [
      'Nur die kürzeste gemessene Zeit verwenden, weil dort die Luftreibung am kleinsten war.',
      'Die Werte so runden, dass sie zum erwarteten Ergebnis passen.',
      'Nach der ersten Messung aufhören, weil weitere Messungen den Wert nicht ändern.',
    ],
    why: 'Eine Lichtschranke beseitigt die Reaktionszeit, mehrfaches Messen gleicht Schwankungen aus, und ein Maßband liefert eine genauere Höhe als das Augenmaß. Auswählen oder Anpassen von Werten verfälscht dagegen das Ergebnis.',
    fw: 'Fehler verringert man durch bessere Geräte und sorgfältige Verfahren, nicht durch das Auswählen passender Werte. Messwerte dürfen nie dem erwarteten Ergebnis angepasst werden.',
  }),
  mc({
    key: 'ausw-ausreisser-einfluss',
    q: 'Eine Messreihe der Fallzeit lautet 0,45 s; 0,46 s; 0,44 s; 0,61 s; 0,45 s. Wie wirkt sich der Wert 0,61 s auf den Mittelwert aus?',
    right: 'Mit dem Wert ist der Mittelwert etwa 0,48 s, ohne ihn 0,45 s: Ein einzelner Ausreißer verschiebt den Mittelwert deutlich.',
    wrong: [
      'Der Mittelwert bleibt bei 0,45 s, weil sich ein einzelner Wert beim Mitteln herausmittelt.',
      'Mit dem Wert ist der Mittelwert 0,45 s, ohne ihn etwa 0,48 s.',
      'Der Mittelwert wird kleiner, weil 0,61 s der größte Wert der Reihe ist.',
    ],
    why: 'Mit allen fünf Werten ist die Summe 2,41 s und der Mittelwert 2,41 s : 5 ≈ 0,48 s. Ohne 0,61 s ist die Summe 1,80 s und der Mittelwert 1,80 s : 4 = 0,45 s. Ein großer Wert zieht den Mittelwert nach oben.',
    fw: 'Der Mittelwert reagiert empfindlich auf einzelne Werte, die weit von den übrigen entfernt liegen. Deshalb prüft man auffällige Werte vor der Mittelung.',
  }),
  cls({
    key: 'ausw-toleranz-einordnen',
    q: 'Ein Widerstand mit dem Aufdruck 470 Ω hat eine Herstellertoleranz von 5 %. Fünf Gruppen berechnen aus ihren Messwerten den Widerstand. Ordne jedes Ergebnis ein.',
    slots: ['innerhalb der Toleranz', 'außerhalb der Toleranz'],
    items: [
      ['Gruppe A: 455 Ω', 0],
      ['Gruppe B: 490 Ω', 0],
      ['Gruppe C: 441 Ω', 1],
      ['Gruppe D: 497 Ω', 1],
    ],
    why: 'Fünf Prozent von 470 Ω sind 23,5 Ω. Der Toleranzbereich reicht also von 446,5 Ω bis 493,5 Ω. 455 Ω und 490 Ω liegen darin. 441 Ω (etwa 6 % zu wenig) und 497 Ω (etwa 6 % zu viel) liegen außerhalb. Dann sollte man die Fehlerquellen der Messung genauer untersuchen.',
    fw: 'Die Toleranz gibt an, wie weit der tatsächliche Wert eines Bauteils vom Aufdruck abweichen darf. Liegt ein Messergebnis innerhalb dieses Bereichs, ist die Abweichung nicht auffällig; liegt es außerhalb, muss man nach Fehlerquellen der Messung suchen.',
    hint: 'Ziehe jedes Ergebnis in das passende Feld.',
  }),
  val({
    key: 'ausw-abweichung-anzeige',
    q: 'Ein Voltmeter hat laut Hersteller eine größtmögliche Abweichung von 0,1 V. Es zeigt in einer Messung 2,0 V an. Wie groß ist die größtmögliche relative Abweichung dieser Anzeige?',
    value: 5,
    unit: '%',
    kind: 'decimal',
    solution: '5 %',
    why: 'Die absolute Abweichung beträgt höchstens 0,1 V. Bezogen auf die Anzeige ist das 0,1 V : 2,0 V = 0,05, also 5 %. Bei einer Anzeige von 8,0 V wären es nur 0,1 V : 8,0 V = 0,0125, also 1,25 %.',
    fw: 'Die absolute Abweichung eines Messgeräts ist bei jeder Anzeige etwa gleich groß. Die relative Abweichung hängt davon ab, wie groß der gemessene Wert ist: Kleine Messwerte sind relativ ungenauer.',
    eps: 0.01,
  }),
  val({
    key: 'ausw-nullpunkt-korrektur',
    q: 'Das Amperemeter (Messbereich 0 … 0,5 A) zeigt bei geöffnetem Stromkreis bereits 0,02 A an. In der Messreihe werden drei Werte abgelesen: 0,26 A; 0,27 A und 0,25 A. Welche Stromstärke ergibt sich nach Mittelwertbildung und Korrektur des Nullpunktfehlers?',
    value: 0.24,
    unit: 'A',
    kind: 'decimal',
    solution: '0,24 A',
    why: 'Der Mittelwert der Anzeigen ist (0,26 A + 0,27 A + 0,25 A) : 3 = 0,26 A. Der Nullpunktfehler von 0,02 A steckt in jeder Anzeige und damit auch im Mittelwert. Nach Abzug ergibt sich 0,26 A − 0,02 A = 0,24 A.',
    fw: 'Ein Nullpunktfehler ist ein systematischer Fehler, der alle Anzeigen um denselben Betrag verschiebt. Das Mitteln beseitigt ihn nicht; man muss ihn nachstellen oder den Fehlerwert vom Ergebnis abziehen.',
    eps: 0.0005,
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Bei geöffnetem Stromkreis (es fließt kein Strom) zeigt das Amperemeter die abgebildete Stellung. Lies den Wert ab, der als Nullpunktfehler zu korrigieren wäre.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 0.5,
        majorStep: 0.1,
        minorStep: 0.02,
        unit: 'A',
        value: 0.04,
        range: 'Messbereich 0 … 0,5 A',
        solution: '0,04 A',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 0,1 A) liegen fünf Abschnitte zu je 0,02 A. Der Zeiger steht zwei Abschnitte hinter der Null, der Nullpunktfehler beträgt 0,04 A.',
        dedupeKey: `${KEY}-ausw-meter-nullpunktfehler-lesen`,
      }),
      'Zeigt ein Messgerät ohne Messgröße schon einen Wert an, hat es einen Nullpunktfehler. Man liest ihn wie jeden anderen Messwert ab und zieht ihn von den Anzeigen ab oder stellt den Nullpunkt nach.',
    ),
  ce({
    key: 'ausw-fehlerquelle-massnahme',
    q: 'Ordne jeder Fehlerquelle die passende Maßnahme zu.',
    pairs: [
      ['Der Nullpunkt des Zeigerinstruments ist verstellt', 'Vor der Messung den Nullpunkt kontrollieren und nachstellen'],
      ['Schräger Blick auf den Zeiger (Parallaxe)', 'Senkrecht auf die Skala blicken'],
      ['Reaktionszeit beim Starten und Stoppen von Hand', 'automatische Zeitmessung mit einer Lichtschranke'],
      ['Die Einzelwerte streuen unregelmäßig', 'mehrfach messen und den Mittelwert bilden'],
    ],
    why: 'Jede Fehlerquelle verlangt eine eigene Gegenmaßnahme: Gerätefehler kontrolliert man am Gerät, Ablesefehler verhindert man durch die Blickrichtung, Reaktionszeiten durch Automatik, und Streuung gleicht man durch Mittelung aus.',
    fw: 'Wer eine Fehlerquelle benennen kann, kann auch gezielt dagegen vorgehen. Bei der Fehlerdiskussion im Protokoll nennt man deshalb Ursache und mögliche Verbesserung zusammen.',
    leftTitle: 'Fehlerquelle',
    rightTitle: 'Maßnahme',
  }),
  mc({
    key: 'ausw-abweichung-bewerten',
    q: 'Berechnet wird eine Sekundärspannung von 12,0 V, gemessen werden 11,4 V. Die Ablesegenauigkeit des Voltmeters beträgt 0,2 V. Wie ist die Abweichung von 0,6 V zu bewerten?',
    right: 'Sie ist größer als die Ablesegenauigkeit, es müssen weitere Ursachen vorliegen, zum Beispiel Verluste im nicht idealen Transformator.',
    wrong: [
      'Sie ist durch das Ablesen erklärbar, denn beim Ablesen sind immer 0,6 V Abweichung normal.',
      'Sie ist unbedeutend, weil 11,4 V und 12,0 V beide ungefähr 12 V sind.',
      'Sie zeigt, dass die Rechnung falsch ist, weil ein Transformator nie Spannung verliert.',
    ],
    why: 'Die Ablesung kann höchstens 0,2 V ausmachen, die Abweichung beträgt aber 0,6 V. Der Rest muss andere Gründe haben, etwa Verluste im Eisenkern und in den Spulen, die im Rechenmodell fehlen.',
    fw: 'Eine Abweichung kann nur dann allein durch die Messunsicherheit erklärt werden, wenn sie nicht größer ist als diese. Andernfalls sucht man weitere Ursachen, auch im Modell, das den Sollwert liefert.',
  }),
  srt({
    key: 'ausw-schritte',
    q: 'Eine Messreihe zur Fallzeit liegt vor. Bringe die Auswertungsschritte in eine sinnvolle Reihenfolge.',
    inOrder: [
      'Auffällige Einzelwerte prüfen und kennzeichnen',
      'Den Mittelwert der Fallzeit berechnen',
      'Mittelwert mit dem erwarteten Wert vergleichen und die relative Abweichung bestimmen',
      'Mögliche Fehlerquellen nennen und beurteilen',
      'Das Ergebnis als Antwortsatz mit Zahlenwert und Einheit formulieren',
    ],
    why: 'Zuerst müssen die Daten geprüft werden, dann folgt die Berechnung des Mittelwerts. Erst mit diesem Wert lässt sich die Abweichung bestimmen, und danach kann man Ursachen diskutieren und das Ergebnis formulieren.',
    fw: 'Die Auswertung baut Schritt für Schritt aufeinander auf: Daten prüfen, Größen berechnen, mit dem Sollwert vergleichen, Fehler diskutieren, Ergebnis formulieren. Ohne vorherige Prüfung der Daten sind alle weiteren Schritte unsicher.',
  }),
)

// ─── ph-k9-lb4-diagramm: Diagramm aus Messwerten ──────────────────────────────

const diagramm: Topic['generate'] = mixedVariants(
  mc({
    key: 'diag-achsen',
    q: 'Beim Fallversuch wird die Fallhöhe h eingestellt und die Fallzeit t gemessen. Du zeichnest das Diagramm „Fallzeit in Abhängigkeit von der Fallhöhe“. Wie beschriftest du die Achsen?',
    right: 'Waagerecht: Fallhöhe h in m; senkrecht: Fallzeit t in s.',
    wrong: [
      'Waagerecht: Fallzeit t in s; senkrecht: Fallhöhe h in m.',
      'Waagerecht: Nummer der Messung; senkrecht: Fallzeit t in s.',
      'Waagerecht: h; senkrecht: t. Einheiten stehen ja schon in der Tabelle.',
    ],
    why: 'Die eingestellte Größe wird waagerecht aufgetragen, die gemessene senkrecht. Beide Achsen tragen Größe, Formelzeichen und Einheit.',
    fw: 'Die eingestellte (unabhängige) Größe kommt auf die waagerechte Achse, die gemessene (abhängige) Größe auf die senkrechte Achse. Jede Achse wird mit Größe, Formelzeichen und Einheit beschriftet.',
  }),
  val({
    key: 'diag-massstab-cm',
    q: 'Die Zeitachse eines Diagramms soll von 0 s bis 0,8 s reichen und auf dem Blatt 16 cm lang sein. Wie viele Zentimeter entsprechen 0,1 s?',
    value: 2,
    unit: 'cm',
    kind: 'integer',
    solution: '2 cm',
    why: 'Die Achse umfasst 0,8 s : 0,1 s = 8 Abschnitte. Bei 16 cm Länge entfällt auf jeden Abschnitt 16 cm : 8 = 2 cm.',
    fw: 'Der Maßstab einer Achse gibt an, welcher Strecke auf dem Papier ein bestimmter Wert entspricht. Er muss auf der ganzen Achse gleichmäßig sein.',
  }),
  mc({
    key: 'diag-massstab-wahl',
    q: 'Die gemessenen Stromstärken liegen zwischen 12 mA und 58 mA. Die senkrechte Achse ist 15 cm lang. Welche Achsenteilung ist am besten geeignet?',
    right: 'Achse von 0 bis 60 mA; 10 mA entsprechen 2,5 cm.',
    wrong: [
      'Achse von 0 bis 600 mA; 100 mA entsprechen 2,5 cm.',
      'Achse von 12 bis 58 mA mit ungleichen Abständen, damit alle Punkte gut verteilt sind.',
      'Achse von 0 bis 60 mA; die ersten drei Teilstriche 1 cm, die übrigen 3 cm.',
    ],
    why: 'Eine Achse bis 60 mA nutzt die Länge von 15 cm aus, und mit 2,5 cm je 10 mA lassen sich Werte leicht eintragen und ablesen. Bis 600 mA würden sich alle Punkte unten drängen. Ungleichmäßige Teilungen verzerren das Diagramm.',
    fw: 'Der Maßstab wird so gewählt, dass die Messwerte das Diagramm möglichst ausfüllen und die Teilung gleichmäßig und leicht ablesbar ist. Gut sind Schritte von 1, 2, 5 oder 10 Einheiten je Zentimeter.',
  }),
  (): Task => ({
    ...coordinateClickTask({
      question:
        'Eine Messreihe an einem Transformator liefert diese Wertepaare (Primärspannung in V | Sekundärspannung in V): (4 | 1), (8 | 2) und (12 | 3). Trage die drei Messpunkte in das Diagramm ein (Primärspannung waagerecht, Sekundärspannung senkrecht).',
      x: 4,
      y: 1,
      points: [
        { x: 4, y: 1 },
        { x: 8, y: 2 },
        { x: 12, y: 3 },
      ],
      xRange: [0, 14],
      yRange: [0, 5],
      cellSize: 30,
      solution: 'Punkte (4 | 1), (8 | 2) und (12 | 3)',
      explanation:
        'Jedes Wertepaar ergibt einen Punkt: Der erste Wert gehört zur waagerechten, der zweite zur senkrechten Achse. Die drei Punkte liegen auf einer Geraden durch den Ursprung.',
    }),
    dedupeKey: `${KEY}-diag-punkte-eintragen-trafo`,
    fachwissen: {
      text: 'Ein Wertepaar (x | y) wird als Punkt eingetragen: Man geht auf der waagerechten Achse bis x und auf der senkrechten Achse bis y. Messpunkte werden als deutliche Punkte oder Kreuze markiert.',
    },
  }),
  (): Task => ({
    ...coordinateClickTask({
      question:
        'Die eingezeichnete Ausgleichsgerade gehört zu den Messpunkten eines Widerstandsversuchs (Spannung U in V waagerecht, Stromstärke I in mA senkrecht). Markiere den Punkt der Ausgleichsgeraden, der zu U = 5 V gehört.',
      x: 5,
      y: 10,
      xRange: [0, 8],
      yRange: [0, 16],
      cellSize: 30,
      markers: [
        { x: 1, y: 2.2, color: '#c62828' },
        { x: 2, y: 3.7, color: '#c62828' },
        { x: 3, y: 6.3, color: '#c62828' },
        { x: 4, y: 7.8, color: '#c62828' },
        { x: 6, y: 12.4, color: '#c62828' },
        { x: 7, y: 13.7, color: '#c62828' },
      ],
      guide: { from: { x: 0, y: 0 }, to: { x: 8, y: 16 } },
      solution: 'Punkt (5 | 10)',
      explanation:
        'Man geht auf der Spannungsachse bis 5 V, dann senkrecht nach oben bis zur Ausgleichsgeraden und liest dort I = 10 mA ab. Der gesuchte Punkt ist (5 | 10), er liegt zwischen den Messpunkten und nicht auf einem von ihnen.',
    }),
    dedupeKey: `${KEY}-diag-ablesen-gerade-widerstand`,
    fachwissen: {
      text: 'Aus der Ausgleichsgeraden liest man Werte ab, die nicht gemessen wurden (Interpolation). Dazu geht man vom gegebenen Wert auf einer Achse zur Geraden und von dort zur anderen Achse.',
    },
  }),
  (): Task => ({
    ...coordinateClickTask({
      question:
        'Ein Wagen mit Anfangsort 2 m fährt gleichförmig. Die eingezeichnete Ausgleichsgerade gehört zu seinen Messpunkten (Zeit t in s waagerecht, Ort s in m senkrecht). Markiere den Punkt der Ausgleichsgeraden, bei dem der Wagen den Ort 12 m erreicht.',
      x: 5,
      y: 12,
      xRange: [0, 8],
      yRange: [0, 18],
      cellSize: 28,
      markers: [
        { x: 0, y: 2.1, color: '#c62828' },
        { x: 1, y: 3.8, color: '#c62828' },
        { x: 2, y: 6.2, color: '#c62828' },
        { x: 3, y: 7.9, color: '#c62828' },
        { x: 4, y: 10.2, color: '#c62828' },
        { x: 6, y: 13.9, color: '#c62828' },
        { x: 7, y: 16.2, color: '#c62828' },
      ],
      guide: { from: { x: 0, y: 2 }, to: { x: 8, y: 18 } },
      solution: 'Punkt (5 | 12)',
      explanation:
        'Man geht auf der Ortsachse bis 12 m, dann waagerecht bis zur Ausgleichsgeraden und liest dort t = 5 s ab. Der Punkt (5 | 12) liegt zwischen den Messpunkten bei 4 s und 6 s.',
    }),
    dedupeKey: `${KEY}-diag-ablesen-gerade-wagen`,
    fachwissen: {
      text: 'Eine Gerade, die nicht durch den Ursprung geht, hat einen Achsenabschnitt. Hier ist er der Anfangsort, bei dem der Wagen zur Zeit null startet.',
    },
  }),
  (): Task =>
    withFw(
      coordinateDrawTask({
        question:
          'Bei einem Widerstandsversuch wurden diese Messpunkte aufgenommen (Spannung U in V waagerecht | Stromstärke I in mA senkrecht): (1 | 2,1), (2 | 3,8), (3 | 6,2), (4 | 8,1), (5 | 9,9), (6 | 12,1). Sie sind im Bild dargestellt. Zeichne die Ausgleichsgerade; sie geht bei einem Widerstand durch den Ursprung.',
        solutionScene: gridScene(6, 14, [
          { x: 0, y: 0 },
          { x: 6, y: 12 },
        ]),
        solution: 'Gerade durch den Ursprung und den Punkt (6 | 12)',
        explanation:
          'Die Messpunkte streuen leicht um eine Gerade durch den Ursprung. Eine gute Ausgleichsgerade, zum Beispiel durch (0 | 0) und (6 | 12), hat etwa gleich viele Punkte oberhalb und unterhalb. Sie muss nicht durch jeden Messpunkt gehen.',
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Zeichne die Gerade mit dem Linienwerkzeug durch zwei Gitterpunkte:',
        visualContent: dataPointsSvg(6, 14, [
          { x: 1, y: 2.1 },
          { x: 2, y: 3.8 },
          { x: 3, y: 6.2 },
          { x: 4, y: 8.1 },
          { x: 5, y: 9.9 },
          { x: 6, y: 12.1 },
        ]),
        xRange: [0, 6],
        yRange: [0, 14],
        snap: 'integer',
        tol: 0.15,
      }),
      'Eine Ausgleichsgerade ist die Gerade, die den Verlauf der Messpunkte am besten beschreibt. Sie verläuft so, dass etwa gleich viele Punkte oberhalb und unterhalb liegen, und kann auch Punkte auslassen.',
      'diag-zeichnen-gerade-widerstand',
    ),
  (): Task =>
    withFw(
      coordinateDrawTask({
        question:
          'Ein Wagen fährt gleichförmig. Seine Messpunkte (Zeit t in s waagerecht | Ort s in m senkrecht) lauten: (0 | 2,1), (1 | 3,8), (2 | 6,2), (3 | 7,9), (4 | 10,2), (5 | 11,9). Sie sind im Bild dargestellt. Zeichne die Ausgleichsgerade.',
        solutionScene: gridScene(5, 14, [
          { x: 0, y: 2 },
          { x: 5, y: 12 },
        ]),
        solution: 'Gerade durch (0 | 2) und (5 | 12)',
        explanation:
          'Die Messpunkte liegen um eine Gerade, die die senkrechte Achse bei etwa 2 m schneidet, denn dort steht der Wagen zur Zeit null. Die Gerade durch (0 | 2) und (5 | 12) beschreibt die Punkte gut.',
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Zeichne die Gerade mit dem Linienwerkzeug durch zwei Gitterpunkte:',
        visualContent: dataPointsSvg(5, 14, [
          { x: 0, y: 2.1 },
          { x: 1, y: 3.8 },
          { x: 2, y: 6.2 },
          { x: 3, y: 7.9 },
          { x: 4, y: 10.2 },
          { x: 5, y: 11.9 },
        ]),
        xRange: [0, 5],
        yRange: [0, 14],
        snap: 'integer',
        tol: 0.15,
      }),
      'Der Schnittpunkt der Ausgleichsgeraden mit der senkrechten Achse (Achsenabschnitt) gibt im Ort-Zeit-Diagramm den Ort zur Zeit null an. Man legt die Gerade so, dass sie den Verlauf aller Messpunkte möglichst gut beschreibt.',
      'diag-zeichnen-gerade-wagen',
    ),
  val({
    key: 'diag-steigung-iu',
    q: 'Zwei Punkte der Ausgleichsgeraden im I-U-Diagramm eines Widerstands sind (2,0 V | 10 mA) und (6,0 V | 30 mA). Berechne die Steigung der Geraden.',
    value: 5,
    unit: 'mA/V',
    kind: 'decimal',
    solution: '5 mA/V',
    why: 'Die Steigung ist der Quotient aus Höhenunterschied und Breitenunterschied: (30 mA − 10 mA) : (6,0 V − 2,0 V) = 20 mA : 4,0 V = 5 mA/V.',
    fw: 'Die Steigung einer Geraden bestimmt man mit einem Steigungsdreieck: Änderung des y-Werts geteilt durch die Änderung des x-Werts. Man wählt dafür zwei Punkte der Geraden, die weit auseinander liegen, damit der Ablesefehler klein bleibt.',
    eps: 0.001,
  }),
  val({
    key: 'diag-steigung-widerstand',
    q: 'Aus dem Diagramm der Stromstärke I über der Spannung U eines Widerstands ergibt sich die Steigung 2,5 mA/V. Welchen Widerstand hat das Bauteil?',
    value: 400,
    unit: 'Ω',
    kind: 'integer',
    solution: '400 Ω',
    why: 'Die Steigung ist I : U = 2,5 mA/V = 0,0025 A/V. Der Widerstand ist der Kehrwert: R = U : I = 1 V : 0,0025 A = 400 Ω.',
    fw: 'Im I-U-Diagramm eines Widerstands ist die Steigung der Kehrwert des Widerstands. Je steiler die Gerade, desto kleiner ist der Widerstand.',
  }),
  val({
    key: 'diag-steigung-trafo',
    q: 'Die Ausgleichsgerade im Diagramm Sekundärspannung über Primärspannung eines Transformators geht durch den Ursprung und durch den Punkt (16 V | 4 V). Bestimme ihre Steigung.',
    value: 0.25,
    unit: '',
    kind: 'decimal',
    solution: '0,25',
    why: 'Die Steigung ist 4 V : 16 V = 0,25. Die Einheiten V und V kürzen sich, die Steigung ist eine reine Zahl.',
    fw: 'Haben beide Achsen dieselbe Einheit, ist die Steigung eine Zahl ohne Einheit. Sie gibt dann das Verhältnis der beiden Größen an.',
    eps: 0.0005,
  }),
  mc({
    key: 'diag-deuten-trafo',
    q: 'Im Diagramm Sekundärspannung über Primärspannung hat die Ausgleichsgerade eines Transformators die Steigung 0,25. Was bedeutet das?',
    right: 'Die Sekundärspannung beträgt ein Viertel der Primärspannung.',
    wrong: [
      'Die Sekundärspannung ist um 0,25 V größer als die Primärspannung.',
      'Die Primärspannung beträgt ein Viertel der Sekundärspannung.',
      'Der Transformator hat einen Wirkungsgrad von 25 %.',
    ],
    why: 'Die Steigung ist der Quotient aus Sekundär- und Primärspannung. 0,25 bedeutet 1 : 4. Eine Steigung ist kein Zuwachs in Volt, und mit dem Wirkungsgrad hat sie nichts zu tun.',
    fw: 'Die Steigung einer Ausgleichsgeraden hat eine physikalische Bedeutung, die sich aus den Größen auf den Achsen ergibt. Sie ist stets der Quotient y : x und nicht die Differenz.',
  }),
  mc({
    key: 'diag-deuten-steil',
    q: 'In einem I-U-Diagramm (U waagerecht, I senkrecht) verläuft die Ausgleichsgerade von Widerstand A steiler als die von Widerstand B. Was folgt daraus?',
    right: 'Bei gleicher Spannung fließt durch A mehr Strom, A hat den kleineren Widerstand.',
    wrong: [
      'Bei gleicher Spannung fließt durch A mehr Strom, A hat den größeren Widerstand.',
      'A hat den kleineren Widerstand, weil bei gleicher Spannung weniger Strom fließt.',
      'Die Steigung sagt nichts über den Widerstand aus, nur der Ursprung der Geraden ist wichtig.',
    ],
    why: 'Eine steilere Gerade bedeutet bei derselben Spannung eine größere Stromstärke. Fließt bei gleicher Spannung mehr Strom, ist der Widerstand kleiner.',
    fw: 'Im I-U-Diagramm gibt die Steigung an, wie viel Stromstärke je Volt fließt (I : U). Der Widerstand ist dagegen R = U : I. Für den Vergleich zweier Geraden liest man bei derselben Spannung die beiden Stromstärken ab.',
  }),
  ms({
    key: 'diag-regeln',
    q: 'Welche Regeln gelten für ein sauberes Diagramm aus Messwerten?',
    right: [
      'Beide Achsen werden mit Größe und Einheit beschriftet.',
      'Der Maßstab ist auf jeder Achse gleichmäßig.',
      'Die Messpunkte werden als deutliche Punkte oder Kreuze eingetragen.',
      'Bei erkennbarem Zusammenhang wird eine Ausgleichsgerade oder Ausgleichskurve gezeichnet.',
    ],
    wrong: [
      'Alle Messpunkte werden der Reihe nach mit Strecken verbunden.',
      'Die Ausgleichsgerade muss durch jeden Messpunkt gehen.',
      'Die Achsen müssen immer beim kleinsten Messwert beginnen.',
    ],
    why: 'Beschriftung, gleichmäßige Teilung, sichtbare Messpunkte und eine Ausgleichslinie machen ein Diagramm lesbar. Ein Linienzug durch alle Punkte würde die zufälligen Messfehler als Eigenschaft des Vorgangs darstellen. Die Ausgleichsgerade muss nicht durch jeden Punkt gehen, und die Achsen müssen nicht beim kleinsten Messwert beginnen; bei einem proportionalen Zusammenhang gehört der Ursprung ins Diagramm.',
    fw: 'Ein Diagramm soll den Zusammenhang zwischen zwei Größen erkennen lassen, auch für jemanden, der den Versuch nicht kennt. Deshalb muss man am Diagramm selbst ablesen können, was aufgetragen ist, wie die Achsen geteilt sind und was gemessen wurde.',
  }),
  mc({
    key: 'diag-ausgleichsgerade-kriterium',
    q: 'Die Messpunkte streuen leicht um eine Gerade. Welche Gerade ist die beste Ausgleichsgerade?',
    right: 'Die Gerade, bei der die Punkte möglichst gleichmäßig auf beiden Seiten liegen und die Abstände insgesamt klein sind.',
    wrong: [
      'Die Gerade durch den ersten und den letzten Messpunkt.',
      'Die Gerade durch möglichst viele Punkte, auch wenn alle übrigen Punkte auf einer Seite liegen.',
      'Die Gerade durch den Punkt mit dem größten Messwert, weil er am genauesten ist.',
    ],
    why: 'Die Ausgleichsgerade soll alle Messpunkte gleichermaßen berücksichtigen. Die Gerade durch zwei Randpunkte würde deren Fehler übernehmen, und eine Gerade mit allen übrigen Punkten auf einer Seite wäre schief.',
    fw: 'Eine Ausgleichsgerade ersetzt die streuenden Messpunkte durch eine einzige Gerade, die den Zusammenhang beschreibt. Sie muss deshalb nicht durch Messpunkte gehen, sondern soll alle Punkte gleichermaßen berücksichtigen.',
  }),
  (): Task => ({
    ...coordinateClickTask({
      question:
        'Die Messpunkte einer Messreihe (Spannung U in V waagerecht, Stromstärke I in mA senkrecht) liegen bis auf einen nahe an der eingezeichneten Ausgleichsgeraden. Markiere den Ausreißer.',
      x: 4,
      y: 6,
      xRange: [0, 7],
      yRange: [0, 16],
      cellSize: 30,
      markers: [
        { x: 1, y: 2.6, color: '#c62828' },
        { x: 2, y: 4.9, color: '#c62828' },
        { x: 3, y: 7.6, color: '#c62828' },
        { x: 4, y: 6, color: '#c62828' },
        { x: 5, y: 12.4, color: '#c62828' },
        { x: 6, y: 14.8, color: '#c62828' },
      ],
      guide: { from: { x: 0, y: 0 }, to: { x: 6, y: 15 } },
      solution: 'Ausreißer bei (4 | 6)',
      explanation:
        'Fünf Punkte folgen der Geraden. Der Punkt bei U = 4 V liegt mit 6 mA weit unterhalb der Geraden, die dort etwa 10 mA erwarten lässt. Er ist der Ausreißer.',
    }),
    dedupeKey: `${KEY}-diag-ausreisser-markieren`,
    fachwissen: {
      text: 'Ein Ausreißer ist ein Messpunkt, der viel weiter von der Ausgleichsgeraden entfernt liegt als die übrigen. Er deutet auf einen Bedienfehler oder eine Störung hin; man lässt ihn nur mit Vermerk und Begründung im Protokoll weg.',
    },
  }),
  cls({
    key: 'diag-zusammenhang',
    q: 'Ordne jede Messreihe dem Diagramm zu, das sich beim Auftragen ergibt (erster Wert waagerecht, zweiter senkrecht).',
    slots: ['Ursprungsgerade', 'Gerade, aber nicht durch den Ursprung', 'keine Gerade'],
    items: [
      ['U in V: 2; 4; 6 → I in mA: 5; 10; 15', 0],
      ['Primärspannung in V: 4; 8; 12 → Sekundärspannung in V: 1; 2; 3', 0],
      ['t in s: 0; 2; 4 → Ort s in m: 3; 7; 11', 1],
      ['Zeit in min: 0; 5; 10 → Wassertemperatur in °C: 20; 30; 40', 1],
      ['t in s: 1; 2; 3 → Fallstrecke in m: 4,9; 19,6; 44,1', 2],
      ['U in V: 1,0; 1,8; 2,0; 2,2 → I in mA: 0; 0; 4; 20', 2],
    ],
    why: 'Bei der ersten Gruppe wächst der zweite Wert im gleichen Verhältnis wie der erste und beginnt bei null. In der zweiten Gruppe wächst er gleichmäßig, hat aber einen Anfangswert. Bei der dritten Gruppe steigt der zweite Wert immer schneller, es entsteht eine Kurve.',
    fw: 'Wertepaare, deren Quotient konstant ist, liegen auf einer Ursprungsgeraden (Proportionalität). Wächst der Wert gleichmäßig, aber mit Anfangswert, ergibt sich eine Gerade mit Achsenabschnitt, und steigt er immer schneller, entsteht eine Kurve.',
  }),
  mc({
    key: 'diag-achsenabschnitt-feder',
    q: 'Eine Schraubenfeder wird mit Wägestücken belastet. Im Diagramm (Gewichtskraft F in N waagerecht, Federlänge l in cm senkrecht) schneidet die Ausgleichsgerade die senkrechte Achse bei 12 cm. Was bedeutet dieser Schnittpunkt?',
    right: 'Die unbelastete Feder (F = 0 N) ist 12 cm lang.',
    wrong: [
      'Die Feder reißt bei einer Länge von 12 cm.',
      'Mit jedem Newton Gewichtskraft wird die Feder um 12 cm länger.',
      'Bei einer Gewichtskraft von 12 N ist die Feder 12 cm lang.',
    ],
    why: 'Der Schnittpunkt mit der senkrechten Achse gehört zu F = 0 N, also zur Feder ohne Belastung. Wie stark sich die Feder je Newton dehnt, zeigt dagegen die Steigung der Geraden.',
    fw: 'Der Achsenabschnitt einer Ausgleichsgeraden ist der y-Wert bei x = 0. Die Steigung gibt an, wie stark sich y ändert, wenn x um eine Einheit wächst. Beide Größen haben eine physikalische Bedeutung, die von den Achsen abhängt.',
    hint: 'Wähle die zutreffende Deutung:',
  }),
)

/**
 * Szenario-Gruppen: Aufgaben zum selben Versuch teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 10 eindeutige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // planung
  [`${KEY}-plan-ziel`]: 'k9lb4-szenario-fallversuch-planung',
  [`${KEY}-plan-anzahl-messungen`]: 'k9lb4-szenario-fallversuch-planung',
  [`${KEY}-plan-sicherheit-trafo`]: 'k9lb4-szenario-trafo-planung',
  [`${KEY}-plan-geraete-trafo`]: 'k9lb4-szenario-trafo-planung',
  [`${KEY}-plan-abschnitte-trafo`]: 'k9lb4-szenario-trafo-planung',
  [`${KEY}-plan-ablauf-led`]: 'k9lb4-szenario-led-kennlinie-planung',
  [`${KEY}-plan-aufbau-led-messschaltung`]: 'k9lb4-szenario-led-kennlinie-planung',
  // protokoll
  [`${KEY}-prot-tabellenkopf`]: 'k9lb4-szenario-fallversuch-protokoll',
  [`${KEY}-prot-beobachtung`]: 'k9lb4-szenario-fallversuch-protokoll',
  [`${KEY}-prot-stellenzahl`]: 'k9lb4-szenario-stellenzahl-voltmeter',
  [`${KEY}-prot-eintraege-pruefen`]: 'k9lb4-szenario-stellenzahl-voltmeter',
  // auswertung
  [`${KEY}-ausw-mittelung-wirkung`]: 'k9lb4-szenario-fallversuch-auswertung',
  [`${KEY}-ausw-massnahmen-fallzeit`]: 'k9lb4-szenario-fallversuch-auswertung',
  [`${KEY}-ausw-ausreisser-einfluss`]: 'k9lb4-szenario-fallversuch-auswertung',
  [`${KEY}-ausw-mittelwert-geschwindigkeit`]: 'k9lb4-szenario-wagen-fahrbahn-auswertung',
  [`${KEY}-ausw-relabw-wagen`]: 'k9lb4-szenario-wagen-fahrbahn-auswertung',
  [`${KEY}-ausw-relabw-widerstand`]: 'k9lb4-szenario-widerstand-toleranz',
  [`${KEY}-ausw-toleranz-einordnen`]: 'k9lb4-szenario-widerstand-toleranz',
  [`${KEY}-ausw-nullpunkt-korrektur`]: 'k9lb4-szenario-nullpunktfehler-amperemeter',
  [`${KEY}-ausw-meter-nullpunktfehler-lesen`]: 'k9lb4-szenario-nullpunktfehler-amperemeter',
  // diagramm
  [`${KEY}-diag-punkte-eintragen-trafo`]: 'k9lb4-szenario-trafo-diagramm',
  [`${KEY}-diag-steigung-trafo`]: 'k9lb4-szenario-trafo-diagramm',
  [`${KEY}-diag-deuten-trafo`]: 'k9lb4-szenario-trafo-diagramm',
  [`${KEY}-diag-ablesen-gerade-widerstand`]: 'k9lb4-szenario-iu-ausgleichsgerade',
  [`${KEY}-diag-zeichnen-gerade-widerstand`]: 'k9lb4-szenario-iu-ausgleichsgerade',
  [`${KEY}-diag-ablesen-gerade-wagen`]: 'k9lb4-szenario-wagen-ausgleichsgerade',
  [`${KEY}-diag-zeichnen-gerade-wagen`]: 'k9lb4-szenario-wagen-ausgleichsgerade',
  [`${KEY}-diag-steigung-widerstand`]: 'k9lb4-szenario-iu-steigung-widerstand',
  [`${KEY}-diag-deuten-steil`]: 'k9lb4-szenario-iu-steigung-widerstand',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K9_LB4_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k9-lb4-planung': withScenarioGroups(planung),
  'ph-k9-lb4-protokoll': withScenarioGroups(protokoll),
  'ph-k9-lb4-auswertung': withScenarioGroups(auswertung),
  'ph-k9-lb4-diagramm': withScenarioGroups(diagramm),
}
