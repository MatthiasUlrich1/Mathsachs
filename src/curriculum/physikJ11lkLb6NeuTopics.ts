/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 6: Einblick in die Relativitätstheorie.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB6_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb6-postulate  Postulate (Relativitätsprinzip, Konstanz von c, Michelson-Morley qualitativ,
 *                             Relativität der Gleichzeitigkeit)
 *   - ph-j11lk-lb6-zeit       Zeitdilatation (Lorentzfaktor γ, Lichtuhr, Myonen, GPS qualitativ)
 *   - ph-j11lk-lb6-laenge     Längenkontraktion (Einblick, Myonen aus Myonen-Sicht)
 *
 * Handgeschriebene Geschwister (physik11lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j11lk-lb6-relativitaet (Einblick in die Relativitätstheorie) und ph-j11lk-lb6-c (c als
 * Grenzgeschwindigkeit): c in allen Inertialsystemen gleich, bewegte Uhren gehen langsamer, Effekte bei
 * Geschwindigkeiten nahe c. Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: kein gleichnamiger Lernbereich; thematisch nah ist physikJ11gkLbwNeuTopics.ts.
 *   Die GK-Themen ph-j11gk-lbw-relativitaet („Relativität von Zeit und Raum“) und -lichtgeschwindigkeit sind
 *   handgeschrieben (physik11gk.ts), nicht in der Neu-Datei. Keine gleichen Szenarien, Zahlen oder
 *   Fragestämme. Leistungskurs: Lorentzfaktor γ als gegebene Formel, Lichtuhr als Herleitung nachvollziehen,
 *   Myonen aus der Höhenstrahlung in beiden Bezugssystemen, Zahlenwerte für GPS. Keine Lorentztransformation,
 *   keine relativistische Geschwindigkeitsaddition, keine relativistische Masse oder Energie.
 * - Sek I: physikK10Lb2NeuTopics.ts (Kosmos, Lichtjahr, Lichtgeschwindigkeit).
 *
 * Konventionen:
 * - c = 3,00·10⁸ m/s. Der Lorentzfaktor γ = 1/√(1 − v²/c²) steht im Fachwissen oder in der Aufgabe.
 *   Eingaben ohne Exponenten (µs, km, %, Vielfache von c).
 * - Bei den Myonen: Ruhelebensdauer 2,2 µs, Geschwindigkeit 0,98 c (γ ≈ 5,03).
 * - Diagramm-Aufgaben nennen die Achsen und die Einheit eines Kästchens (das Gitter beschriftet die Achsen nur
 *   mit x und y).
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen); die Erklärung
 *   nach dem Prüfen darf alles nennen.
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben mit demselben Datensatz teilen eine
 *   Content-Identität; jedes Thema behält mindestens 12 unabhängige Identitäten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema, eigener dedupeKey je Aufgabe (Präfix ph:j11lkn:),
 *   Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11LK LB6:"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import {
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_J11LK_LB6_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb6-postulate',
  'ph-j11lk-lb6-zeit',
  'ph-j11lk-lb6-laenge',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const K = 'ph:j11lkn:lb6-'

const fw = (text: string): Fachwissen => ({ text })

const shuf = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

type Gen = (rng: Rng) => Task

/** Dezimalkomma und Tausendergruppen für Lösungstexte. */
const de = (n: number): string => {
  const [int, dec] = String(n).split('.')
  const grouped = int!.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return dec ? `${grouped},${dec}` : grouped
}

/** Widget-Aufgaben nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, f: Fachwissen): Task => ({ ...t, fachwissen: f })

interface McInput {
  key: string
  q: string
  correct: string
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const mc =
  (o: McInput): Gen =>
  (rng) =>
    choicePickTask({
      question: o.q,
      choices: shuf(rng, [o.correct, ...o.wrong]),
      correct: o.correct,
      solution: o.correct,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe die richtige Antwort:',
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    })

interface MultiInput {
  key: string
  q: string
  correct: string[]
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
}

const multi =
  (o: MultiInput): Gen =>
  (rng) =>
    multiSelectTask({
      question: o.q,
      choices: shuf(rng, [...o.correct, ...o.wrong]),
      correct: o.correct,
      solution: o.correct.join('; '),
      explanation: o.explanation,
      instruction: 'Tippe alle zutreffenden Aussagen an:',
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    })

interface PairsInput {
  key: string
  q: string
  pairs: ReadonlyArray<readonly [string, string]>
  extra: string
  explanation: string
  fachwissen: Fachwissen
}

const pairs =
  (o: PairsInput): Gen =>
  (rng) => {
    const left = o.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightCore = o.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const right = shuf(rng, [...rightCore, { id: 'rx', label: o.extra }])
    const correctLinks: Record<string, string> = {}
    o.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return pairMatchTask({
      question: o.q,
      left,
      right,
      correctLinks,
      solution: o.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: o.explanation,
      instruction:
        'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    })
  }

interface CauseInput {
  key: string
  q: string
  pairs: ReadonlyArray<readonly [string, string]>
  extra: string
  leftTitle: string
  rightTitle: string
  explanation: string
  fachwissen: Fachwissen
}

const cause =
  (o: CauseInput): Gen =>
  (rng) => {
    const left = o.pairs.map(([l], i) => ({ id: `c${i}`, label: l }))
    const rightCore = o.pairs.map(([, r], i) => ({ id: `e${i}`, label: r }))
    const right = shuf(rng, [...rightCore, { id: 'ex', label: o.extra }])
    const correctLinks: Record<string, string> = {}
    o.pairs.forEach((_, i) => {
      correctLinks[`c${i}`] = `e${i}`
    })
    return causeEffectTask({
      question: o.q,
      left,
      right,
      correctLinks,
      leftTitle: o.leftTitle,
      rightTitle: o.rightTitle,
      solution: o.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: o.explanation,
      instruction:
        'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    })
  }

interface SortInput {
  key: string
  q: string
  /** Etiketten in der richtigen Reihenfolge. */
  labels: string[]
  explanation: string
  fachwissen: Fachwissen
}

const sort =
  (o: SortInput): Gen =>
  (rng) =>
    dragDropSortTask({
      question: o.q,
      items: o.labels.map((label, value) => ({ label, value })),
      correctOrder: o.labels.map((_, i) => i),
      solution: o.labels.join(' → '),
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
      rng,
    })

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  explanation: string
  fachwissen: Fachwissen
  /** Absolute Toleranz (Standard: 1 % des Sollwerts). */
  eps?: number
  /** Ganzzahlige Antwort (z. B. Anzahl). */
  integer?: boolean
}

const val =
  (o: ValueInput): Gen =>
  () =>
    valueTask({
      question: o.q,
      answerKind: o.integer ? 'integer' : 'decimal',
      unit: o.unit,
      value: o.value,
      solution: `${de(o.value)} ${o.unit}`,
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
      eps: o.eps ?? Math.max(Math.abs(o.value) * 0.01, 1e-6),
    })

interface NlInput {
  key: string
  q: string
  min: number
  max: number
  step: number
  labelEvery: number
  snap?: number
  tolerance?: number
  items: Array<{ id: string; label: string; value: number }>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

/** Zahlengerade mit mehreren Marken (numberLineMultiTask). */
const nl =
  (o: NlInput): Gen =>
  () =>
    withFw(
      numberLineMultiTask({
        question: o.q,
        min: o.min,
        max: o.max,
        step: o.step,
        labelEvery: o.labelEvery,
        ...(o.snap !== undefined ? { snap: o.snap } : {}),
        ...(o.tolerance !== undefined ? { tolerance: o.tolerance } : {}),
        items: o.items,
        solution: o.solution,
        explanation: o.explanation,
        instruction: o.instruction,
        dedupeKey: `${K}${o.key}`,
      }),
      o.fachwissen,
    )
interface ClickInput {
  key: string
  q: string
  x: number
  y: number
  xMax: number
  yMax: number
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
  /** Feste Markierungen im Gitter (z. B. Messpunkte). */
  markers?: Array<{ x: number; y: number; label?: string; color?: string }>
}

const click =
  (o: ClickInput): Gen =>
  () => ({
    ...coordinateClickTask({
      question: o.q,
      x: o.x,
      y: o.y,
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      solution: `(${o.x}|${o.y})`,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe auf den passenden Punkt im Gitter:',
      ...(o.markers ? { markers: o.markers } : {}),
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `${K}${o.key}`,
  })

type Pt = readonly [number, number]

interface DrawSegInput {
  key: string
  q: string
  xMax: number
  yMax: number
  segments: ReadonlyArray<readonly [Pt, Pt]>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

/** Strecken in ein Diagramm zeichnen (Endpunkte auf Gitterpunkten). */
const drawSeg =
  (o: DrawSegInput): Gen =>
  () => {
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: 34,
      snap: 'integer',
      objects: o.segments.map(([a, b], i) => ({
        id: `s${i + 1}`,
        kind: 'segment' as const,
        x1: a[0],
        y1: a[1],
        x2: b[0],
        y2: b[1],
      })),
    }
    return {
      ...coordinateDrawTask({
        question: o.q,
        solutionScene,
        solution: o.solution,
        explanation: o.explanation,
        allowedTools: ['select', 'segment', 'delete'],
        instruction: o.instruction,
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    }
  }


interface DrawPointsInput {
  key: string
  q: string
  xMax: number
  yMax: number
  points: ReadonlyArray<Pt>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
  /** Zellgröße in Pixeln (Standard 32). */
  cell?: number
}

/** Messpunkte in ein Diagramm eintragen (Punkte auf Gitterpunkten). */
const drawPoints =
  (o: DrawPointsInput): Gen =>
  () => {
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: o.cell ?? 32,
      snap: 'integer',
      objects: o.points.map((p, i) => ({
        id: `p${i + 1}`,
        kind: 'point' as const,
        x: p[0],
        y: p[1],
      })),
    }
    return {
      ...coordinateDrawTask({
        question: o.q,
        solutionScene,
        solution: o.solution,
        explanation: o.explanation,
        allowedTools: ['select', 'point', 'delete'],
        instruction: o.instruction,
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    }
  }

// ─── 1) Postulate, Michelson-Morley, Gleichzeitigkeit ────────────────────────

const FW_PO = {
  relprinzip: fw(
    'Ein Inertialsystem ist ein Bezugssystem, in dem ein kräftefreier Körper in Ruhe oder in gleichförmiger Bewegung bleibt. Zwei Inertialsysteme bewegen sich mit konstanter Geschwindigkeit gegeneinander.',
  ),
  pion: fw(
    'Nach der klassischen Geschwindigkeitsaddition addieren sich die Geschwindigkeit einer Quelle und die Geschwindigkeit des von ihr ausgesandten Objekts, gemessen im selben System. Diese Regel beschreibt Alltagsbewegungen sehr gut.',
  ),
  boot: fw(
    'Geschwindigkeiten gegenüber dem Wasser und die Strömungsgeschwindigkeit addieren sich vektoriell. Wer quer zur Strömung ans gegenüberliegende Ufer will, muss so schräg gegen die Strömung halten, dass deren Komponente ausgeglichen wird; dann gilt für die Geschwindigkeit quer zum Ufer √(u² − w²) mit der Bootsgeschwindigkeit u und der Strömungsgeschwindigkeit w.',
  ),
  michelsonErgebnis: fw(
    'Das Michelson-Interferometer spaltet Licht in zwei senkrecht zueinander laufende Teilbündel auf und überlagert sie wieder. Aus der Lage der Interferenzstreifen lassen sich kleinste Laufzeitunterschiede ablesen.',
  ),
  streifen: fw(
    'Beim Drehen eines Michelson-Interferometers ändert sich der Gangunterschied der beiden Arme um 2·L·(v/c)². Die Verschiebung der Streifen in Streifenbreiten ist dieser Gangunterschied geteilt durch die Wellenlänge λ.',
  ),
  blitze: fw(
    'Ein Ereignis ist ein Vorgang an einem bestimmten Ort zu einer bestimmten Zeit. Ob zwei Ereignisse gleichzeitig sind, stellt man fest, indem man Lichtsignale von beiden Orten auswertet und deren Laufzeiten berücksichtigt.',
  ),
  waggon: fw(
    'Licht breitet sich in jedem Inertialsystem mit derselben Geschwindigkeit c aus, unabhängig von der Bewegung der Lichtquelle. Ob ein Signal ein Ziel erreicht, beschreibt jedes System mit seinen eigenen Orten und Zeiten.',
  ),
  postulate: fw(
    'Die spezielle Relativitätstheorie beruht auf zwei Grundannahmen, die Einstein 1905 formulierte: einer über die Naturgesetze und einer über die Lichtgeschwindigkeit. Alles Weitere folgt daraus durch Überlegung und Rechnung.',
  ),
  michelsonSchritte: fw(
    'Bei einem Interferenzversuch entstehen Streifen erst, wenn zwei Teilbündel desselben Lichts nach verschiedenen Wegen zusammentreffen. Will man den Einfluss einer Änderung der Anordnung feststellen, vergleicht man das Ergebnis mit dem Ergebnis ohne diese Änderung.',
  ),
  begriffe: fw(
    'Zur Beschreibung der Relativitätstheorie braucht man klare Begriffe wie Ereignis, Bezugssystem und Inertialsystem. Jeder Begriff ist durch Messvorschriften festgelegt.',
  ),
  einholen: fw(
    'In einem Raum-Zeit-Diagramm trägt man den Ort waagerecht und die Zeit senkrecht auf; ein Lichtstrahl verläuft dann unter 45°, wenn der Ort in Lichtsekunden und die Zeit in Sekunden gemessen wird. Ein Treffen zweier Objekte entspricht dem Schnittpunkt ihrer Weltlinien.',
  ),
  groessenordnung: fw(
    'Das Verhältnis β = v/c zeigt, wie nahe eine Geschwindigkeit an der Lichtgeschwindigkeit liegt. Für Vergleiche über viele Größenordnungen verwendet man den Zehnerlogarithmus lg β.',
  ),
  gleichzeitigkeit: fw(
    'Um Zeitpunkte an verschiedenen Orten zu vergleichen, braucht man Uhren, die mit Lichtsignalen synchronisiert werden. Ein Ereignis ist durch Ort und Zeit festgelegt.',
  ),
  aether: fw(
    'Eine Welle braucht nach der Vorstellung des 19. Jahrhunderts ein Medium, in dem sie sich ausbreitet. Für Licht dachte man sich dieses Medium als Äther, der den Weltraum erfüllt.',
  ),
  weltlinie: fw(
    'Die Weltlinie eines Körpers zeigt seinen Ort in Abhängigkeit von der Zeit. Bei gleichförmiger Bewegung ist sie eine Gerade, und je schneller der Körper ist, desto flacher verläuft sie gegen die Ortsachse.',
  ),
} as const

const postulate: Topic['generate'] = mixedVariants(
  mc({
    key: 'po-mc-relativitaetsprinzip',
    q: 'In einem fensterlosen Waggon, der gleichförmig und geradlinig fährt, führt jemand Versuche zur Mechanik und zur Optik durch. Was sagt das Relativitätsprinzip dazu?',
    correct: 'Kein Versuch unterscheidet Ruhe von gleichförmiger Bewegung; die Naturgesetze haben in beiden Systemen dieselbe Form.',
    wrong: [
      'Nur mechanische Versuche sind vom Bewegungszustand unabhängig; optische Versuche würden die Geschwindigkeit verraten.',
      'Mit genügend genauen Messgeräten ließe sich die absolute Geschwindigkeit des Waggons gegenüber dem Weltraum bestimmen.',
      'Die Naturgesetze gelten exakt nur im Bezugssystem, das im Weltraum ruht; in anderen Systemen sind sie abgewandelt.',
    ],
    explanation:
      'Das Relativitätsprinzip besagt, dass alle Inertialsysteme gleichberechtigt sind: Kein Experiment, weder aus der Mechanik noch aus der Optik, zeigt eine absolute Geschwindigkeit. Einstein dehnte das schon von Galilei für die Mechanik bekannte Prinzip auf alle Naturgesetze aus. Ein bevorzugtes, ruhendes System gibt es nicht.',
    fachwissen: FW_PO.relprinzip,
  }),
  val({
    key: 'po-val-pion-klassisch',
    q: 'Neutrale Pionen fliegen mit 0,99975 c und senden beim Zerfall Photonen in Flugrichtung aus. Welche Geschwindigkeit der Photonen im Laborsystem sagt die klassische Geschwindigkeitsaddition voraus? Gib den Wert in Vielfachen von c an.',
    value: 2,
    unit: 'c',
    eps: 0.01,
    explanation:
      'Klassisch addieren sich die Geschwindigkeit der Quelle (0,99975 c) und die der Photonen relativ zur Quelle (c): 0,99975 c + c ≈ 2 c. Messungen in Teilchenbeschleunigern zeigen jedoch, dass die Photonen im Laborsystem mit sehr kleiner Unsicherheit nur die Geschwindigkeit c haben. Das ist ein direkter Beleg für das zweite Postulat: Die Lichtgeschwindigkeit hängt nicht von der Bewegung der Quelle ab.',
    fachwissen: FW_PO.pion,
  }),
  mc({
    key: 'po-mc-aether-erwartung',
    q: 'Im 19. Jahrhundert nahm man an, dass sich Licht in einem ruhenden Äther ausbreitet. Welche Folgerung ergab sich daraus für die Lichtgeschwindigkeit, die ein Beobachter auf der bewegten Erde misst?',
    correct: 'Sie sollte von der Richtung der Erdbewegung gegenüber dem Äther abhängen.',
    wrong: [
      'Sie sollte nur von der Frequenz des Lichts abhängen.',
      'Sie sollte in Richtung der Erdbewegung genauso groß sein wie entgegengesetzt dazu.',
      'Sie sollte nur von der Helligkeit der Lichtquelle abhängen.',
    ],
    explanation:
      'Bewegt sich die Erde mit 30 km/s durch den ruhenden Äther, sollte ein Lichtsignal in Bewegungsrichtung und quer dazu unterschiedlich lange brauchen, vergleichbar mit einem Schwimmer, der stromaufwärts, stromabwärts und quer zur Strömung unterschiedlich vorankommt. Genau diesen Laufzeitunterschied wollten Michelson und Morley nachweisen.',
    fachwissen: FW_PO.aether,
  }),
  mc({
    key: 'po-mc-michelson-ergebnis',
    q: 'Beim Michelson-Morley-Versuch wurde das Interferometer gedreht, während die Interferenzstreifen beobachtet wurden. Was zeigte sich?',
    correct: 'Keine nachweisbare Verschiebung der Streifen; die Lichtgeschwindigkeit war in beiden Armen gleich.',
    wrong: [
      'Eine Verschiebung von etwa 0,4 Streifenbreiten, wie nach der Ätherhypothese erwartet.',
      'Eine periodische Verschiebung, die zeigte, dass sich die Erde mit etwa 30 km/s durch den Äther bewegt.',
      'Die Streifen verschwanden ganz, weil sich die beiden Teilbündel gegenseitig auslöschten.',
    ],
    explanation:
      'Erwartet wurde eine Verschiebung um etwa 0,4 Streifenbreiten; beobachtet wurde keine nachweisbare Verschiebung. Die Lichtgeschwindigkeit ist demnach unabhängig von der Richtung relativ zur Erdbewegung. Dieses Nullergebnis stützte das zweite Postulat Einsteins und widerlegte die Vorstellung eines ruhenden Äthers.',
    fachwissen: FW_PO.michelsonErgebnis,
  }),
  val({
    key: 'po-val-michelson-streifen',
    q: 'Ein Michelson-Interferometer hat Arme mit der wirksamen Länge L = 11,0 m und arbeitet mit Licht der Wellenlänge 550 nm. Nach der Ätherhypothese würde sich die Erde mit v = 30 km/s durch den Äther bewegen (c = 3,00·10⁸ m/s). Wie groß wäre die erwartete Verschiebung der Streifen beim Drehen um 90°, ausgedrückt in Streifenbreiten?',
    value: 0.4,
    unit: 'Streifenbreiten',
    eps: 0.01,
    explanation:
      'Es ist (v/c)² = (3,0·10⁴/3,00·10⁸)² = 10⁻⁸. Der Gangunterschied ändert sich um 2·L·(v/c)² = 2 · 11,0 m · 10⁻⁸ = 2,2·10⁻⁷ m = 220 nm. Geteilt durch λ = 550 nm ergibt das 0,40 Streifenbreiten. Messbar war diese Verschiebung ohne Weiteres; trotzdem wurde keine gefunden.',
    fachwissen: FW_PO.streifen,
  }),
  val({
    key: 'po-val-ruderboot',
    q: 'Zur Veranschaulichung des Michelson-Versuchs rudern zwei gleich schnelle Boote (5,0 m/s relativ zum Wasser) je 100 m weit und wieder zurück: Boot A in Richtung der Strömung (3,0 m/s) und zurück, Boot B quer zur Strömung hin und zurück, wobei es genau auf den gegenüberliegenden Punkt zielt. Um wie viele Sekunden kommt Boot A später an als Boot B?',
    value: 12.5,
    unit: 's',
    eps: 0.1,
    explanation:
      'Boot A: 100 m / (5,0 + 3,0) m/s + 100 m / (5,0 − 3,0) m/s = 12,5 s + 50 s = 62,5 s. Boot B muss schräg gegen die Strömung halten; quer zum Ufer bleibt die Geschwindigkeit √(5,0² − 3,0²) m/s = 4,0 m/s. Hin und zurück sind das 200 m / 4,0 m/s = 50 s. Der Unterschied beträgt 12,5 s. Entsprechend sollte sich bei Licht im Äther ein Laufzeitunterschied zwischen den beiden Armen ergeben, der beim Drehen der Apparatur die Streifen verschiebt.',
    fachwissen: FW_PO.boot,
  }),
  cause({
    key: 'po-cause-blitze',
    q: 'Zwei Blitze schlagen an den beiden Enden eines fahrenden Zuges ein. Die Beobachterin auf dem Bahnsteig steht genau in der Mitte zwischen den Einschlagstellen, der Fahrgast in der Mitte des Zuges. Ordne jedem Beobachter die richtige Aussage zu.',
    pairs: [
      [
        'Beobachterin auf dem Bahnsteig, genau in der Mitte zwischen den Einschlagstellen',
        'Beide Blitze erreichen sie gleichzeitig; für sie schlugen sie gleichzeitig ein.',
      ],
      [
        'Fahrgast in der Zugmitte, der sich auf den vorderen Blitz zubewegt',
        'Er sieht den vorderen Blitz zuerst; für ihn schlug der vordere Blitz früher ein.',
      ],
      [
        'Beide Beobachter zusammen',
        'Gleichzeitigkeit hängt vom Bezugssystem ab; eine absolute Gleichzeitigkeit gibt es nicht.',
      ],
    ],
    extra: 'Der Fahrgast irrt sich, weil der Zug bewegt ist, und der Bahnsteig ist das richtige System.',
    leftTitle: 'Beobachter',
    rightTitle: 'Aussage',
    explanation:
      'Die Beobachterin sieht beide Lichtsignale zugleich und schließt, da die Wege gleich lang und die Geschwindigkeit c gleich sind, auf gleichzeitigen Einschlag. Der Fahrgast bewegt sich dem vorderen Signal entgegen und dem hinteren davon weg; er empfängt den vorderen Blitz zuerst und folgert, dass dieser früher einschlug. Weil c in beiden Systemen gleich ist, haben beide recht, und kein System ist ausgezeichnet.',
    fachwissen: FW_PO.blitze,
  }),
  mc({
    key: 'po-mc-waggon-mitte',
    q: 'In der Mitte eines Eisenbahnwaggons wird ein Lichtblitz ausgelöst. Der Waggon fährt mit hoher Geschwindigkeit an einem Bahnsteig vorbei. Welche Aussage über das Eintreffen des Lichts an den beiden Waggonenden ist richtig?',
    correct: 'Im Waggon treffen beide Signale gleichzeitig ein; vom Bahnsteig aus erreicht das Licht das hintere Ende zuerst.',
    wrong: [
      'Im Waggon erreicht das Licht das vordere Ende zuerst, weil der Waggon nach vorn fährt und das Licht mitnimmt.',
      'Auf dem Bahnsteig treffen beide Signale gleichzeitig ein, weil Licht in jedem System gleich schnell läuft.',
      'Im Waggon erreicht das Licht das hintere Ende zuerst, weil es gegen die Fahrtrichtung des Waggons läuft.',
    ],
    explanation:
      'Im Waggon sind beide Wege gleich lang und c ist in alle Richtungen gleich, also treffen beide Signale gleichzeitig ein. Vom Bahnsteig aus läuft das Licht ebenfalls mit c in beide Richtungen, aber das hintere Ende kommt dem Lichtsignal entgegen und das vordere läuft ihm davon. Für die Beobachterin am Bahnsteig kommt das Licht deshalb zuerst hinten an. Beide Aussagen sind richtig, sie gelten für verschiedene Bezugssysteme.',
    fachwissen: FW_PO.waggon,
  }),
  multi({
    key: 'po-multi-postulate',
    q: 'Welche Aussagen gehören zu den Postulaten der speziellen Relativitätstheorie von 1905?',
    correct: [
      'Die Naturgesetze haben in allen Inertialsystemen dieselbe Form.',
      'Die Lichtgeschwindigkeit im Vakuum hat in jedem Inertialsystem denselben Wert.',
      'Die Lichtgeschwindigkeit hängt nicht von der Bewegung der Lichtquelle ab.',
    ],
    wrong: [
      'Es gibt ein ausgezeichnetes Bezugssystem, den ruhenden Äther.',
      'Geschwindigkeiten addieren sich bei der Lichtausbreitung wie bei Autos.',
      'Zeit und Länge sind für alle Beobachter gleich.',
    ],
    explanation:
      'Einstein verlangt erstens die Gleichberechtigung aller Inertialsysteme und zweitens die Konstanz der Lichtgeschwindigkeit, unabhängig von Beobachter und Quelle. Aus beiden folgt, dass Zeit und Länge vom Bezugssystem abhängen. Ein ausgezeichneter Äther und die klassische Addition der Lichtgeschwindigkeit widersprechen den Postulaten.',
    fachwissen: FW_PO.postulate,
  }),
  sort({
    key: 'po-sort-michelson',
    q: 'Bringe die Arbeitsschritte des Michelson-Morley-Versuchs in eine sinnvolle Reihenfolge.',
    labels: [
      'Das Lichtbündel am halbdurchlässigen Spiegel in zwei senkrecht zueinander laufende Teilbündel aufspalten.',
      'Beide Teilbündel an Spiegeln zurückwerfen.',
      'Die Teilbündel wieder vereinigen und die Interferenzstreifen beobachten.',
      'Die Apparatur um 90° drehen.',
      'Die Lage der Streifen vor und nach dem Drehen vergleichen.',
    ],
    explanation:
      'Zuerst spaltet man das Licht auf und führt die Teilbündel durch die beiden Arme zurück. Beim Wiedervereinigen entstehen Interferenzstreifen, deren Lage vom Laufzeitunterschied abhängt. Dreht man die Apparatur, vertauschen die Arme ihre Orientierung zur Erdbewegung; verschieben sich die Streifen, ist die Lichtgeschwindigkeit richtungsabhängig. Zum Schluss steht der Vergleich der Lage vor und nach der Drehung.',
    fachwissen: FW_PO.michelsonSchritte,
  }),
  pairs({
    key: 'po-pairs-begriffe',
    q: 'In der Relativitätstheorie sind Begriffe fest definiert. Ordne jedem Begriff seine Bedeutung zu.',
    pairs: [
      [
        'Inertialsystem',
        'Bezugssystem, in dem ein kräftefreier Körper in Ruhe oder gleichförmiger Bewegung bleibt.',
      ],
      ['Ereignis', 'Vorgang an einem bestimmten Ort zu einer bestimmten Zeit.'],
      ['Äther (historisch)', 'Angenommenes ruhendes Medium, in dem sich das Licht ausbreitet.'],
      ['Relativitätsprinzip', 'Gleichberechtigung aller Inertialsysteme bei der Formulierung der Naturgesetze.'],
    ],
    extra: 'Bezugssystem mit konstanter Beschleunigung, in dem Scheinkräfte auftreten.',
    explanation:
      'Ein Inertialsystem ist durch das Trägheitsgesetz definiert, ein Ereignis durch Ort und Zeit. Der Äther war die historische Vorstellung eines Trägers der Lichtwellen. Das Relativitätsprinzip stellt alle Inertialsysteme gleich. Ein beschleunigtes Bezugssystem mit Scheinkräften ist dagegen gerade kein Inertialsystem.',
    fachwissen: FW_PO.begriffe,
  }),
  click({
    key: 'po-click-einholen',
    q: 'Zur Zeit t = 0 sendet eine Lampe im Punkt x = 0 einen Lichtblitz in +x-Richtung aus. Ein Raumschiff befindet sich zur selben Zeit bei x = 2 Ls und fliegt mit 0,5 c in +x-Richtung davon. Markiere im Raum-Zeit-Diagramm das Ereignis, bei dem der Blitz das Raumschiff erreicht. Waagerechte Achse x: Ort in Lichtsekunden (Ls), senkrechte Achse y: Zeit t in s.',
    x: 4,
    y: 4,
    xMax: 8,
    yMax: 8,
    markers: [
      { x: 0, y: 0, label: 'Lampe', color: '#c62828' },
      { x: 2, y: 0, label: 'Schiff', color: '#1565c0' },
    ],
    explanation:
      'Der Blitz hat die Weltlinie x = c·t, also x = t (in Ls und s). Das Raumschiff befindet sich bei x = 2 Ls + 0,5·t. Gleichsetzen: t = 2 + 0,5·t, also t = 4 s und x = 4 Ls; im Diagramm der Punkt (4 | 4). Im Ruhesystem der Lampe schließt der Blitz den Abstand mit 0,5 c auf; für Messungen im Raumschiff läuft der Blitz dagegen mit der vollen Geschwindigkeit c und nicht mit der klassisch erwarteten Relativgeschwindigkeit 0,5 c.',
    fachwissen: FW_PO.einholen,
  }),
  val({
    key: 'po-val-beta-quadrat-zug',
    q: 'Ein Schnellzug fährt mit 50 m/s. Relativistische Korrekturen wachsen mit (v/c)². Berechne (v/c)² für diesen Zug mit c = 3,00·10⁸ m/s und gib das Ergebnis in Einheiten von 10⁻¹⁴ an.',
    value: 2.78,
    unit: '·10⁻¹⁴',
    eps: 0.03,
    explanation:
      'Es ist v/c = 50/(3,00·10⁸) ≈ 1,67·10⁻⁷ und damit (v/c)² ≈ 2,78·10⁻¹⁴. Relativistische Abweichungen von der klassischen Rechnung sind bei Alltagsgeschwindigkeiten also winzig, sie liegen weit unterhalb jeder Messgenauigkeit.',
    fachwissen: FW_PO.groessenordnung,
  }),
  nl({
    key: 'po-nl-beta-groessenordnung',
    q: 'Das Verhältnis β = v/c unterscheidet sich bei verschiedenen Bewegungen um viele Größenordnungen. Ordne jeder Bewegung den Zehnerlogarithmus lg β zu (c = 3,00·10⁸ m/s).',
    min: -8,
    max: -2,
    step: 1,
    labelEvery: 1,
    snap: 0.1,
    tolerance: 0.3,
    items: [
      { id: 'a', label: 'Flugz.', value: -6.1 },
      { id: 'b', label: 'ISS', value: -4.6 },
      { id: 'c', label: 'Merkur', value: -3.8 },
    ],
    solution: 'Verkehrsflugzeug (250 m/s): −6,1; ISS (7,7 km/s): −4,6; Merkur um die Sonne (47,9 km/s): −3,8',
    explanation:
      'Für ein Verkehrsflugzeug mit 250 m/s ist β ≈ 8,3·10⁻⁷ und lg β ≈ −6,1. Die ISS fliegt mit 7,7 km/s: β ≈ 2,6·10⁻⁵ und lg β ≈ −4,6. Merkur umläuft die Sonne mit 47,9 km/s: β ≈ 1,6·10⁻⁴ und lg β ≈ −3,8. Alle drei Werte liegen weit von 0 (also β = 1) entfernt; relativistische Effekte sind dort sehr klein.',
    fachwissen: FW_PO.groessenordnung,
    instruction: 'Ziehe jede Bewegung auf ihren Wert von lg β (Flugzeug 250 m/s, ISS 7,7 km/s, Merkur 47,9 km/s):',
  }),
  multi({
    key: 'po-multi-gleichzeitigkeit',
    q: 'Welche Aussagen zur Relativität der Gleichzeitigkeit sind richtig?',
    correct: [
      'Ereignisse an verschiedenen Orten, die in einem System gleichzeitig sind, sind es im dazu bewegten System im Allgemeinen nicht.',
      'Zwei Ereignisse am selben Ort und zur selben Zeit sind in allen Inertialsystemen gleichzeitig.',
      'Die Relativität der Gleichzeitigkeit folgt aus der Konstanz der Lichtgeschwindigkeit.',
    ],
    wrong: [
      'Ob zwei Ereignisse gleichzeitig sind, hängt allein von der Genauigkeit der verwendeten Uhren ab.',
      'Die Reihenfolge von Ursache und Wirkung kann in einem bewegten System umgekehrt sein.',
      'Zwei Beobachter müssen sich über die Gleichzeitigkeit zweier Ereignisse einigen, wenn sie baugleiche Uhren verwenden.',
    ],
    explanation:
      'Ereignisse am selben Ort und zur selben Zeit fallen in jedem System zusammen. Für räumlich getrennte Ereignisse hängt die Gleichzeitigkeit vom Bewegungszustand ab, weil Lichtsignale in jedem System mit c laufen. Die Reihenfolge ursächlich verknüpfter Ereignisse bleibt dabei in jedem System erhalten, und baugleiche Uhren ändern nichts am Ergebnis.',
    fachwissen: FW_PO.gleichzeitigkeit,
  }),
  drawSeg({
    key: 'po-draw-weltlinien',
    q: 'Ein Raumschiff startet bei t = 0 im Ursprung und fliegt mit 0,75 c in +x-Richtung. Gleichzeitig verlässt ein Lichtblitz den Ursprung in +x-Richtung. Zeichne beide Weltlinien bis t = 8 s in das Raum-Zeit-Diagramm. Waagerechte Achse x: Ort in Lichtsekunden (Ls), senkrechte Achse y: Zeit t in s.',
    xMax: 8,
    yMax: 8,
    segments: [
      [[0, 0], [8, 8]],
      [[0, 0], [6, 8]],
    ],
    solution: 'Lichtblitz: (0 | 0) bis (8 | 8); Raumschiff: (0 | 0) bis (6 | 8)',
    explanation:
      'Der Lichtblitz legt pro Sekunde 1 Ls zurück, seine Weltlinie verläuft unter 45° von (0 | 0) nach (8 | 8). Das Raumschiff schafft nur 0,75 Ls pro Sekunde: Nach 8 s ist es bei x = 6 Ls, die Weltlinie endet bei (6 | 8). Sie ist steiler als die des Lichts. Jedes Objekt mit Masse hat eine Weltlinie, die steiler als die Lichtlinie verläuft.',
    fachwissen: FW_PO.weltlinie,
    instruction: 'Zeichne zwei Strecken mit dem Streckenwerkzeug durch die Gitterpunkte:',
  }),
)

// ─── 2) Zeitdilatation ───────────────────────────────────────────────────────

const FW_ZE = {
  gamma: fw(
    'Der Lorentzfaktor ist γ = 1/√(1 − v²/c²) mit β = v/c. Für die Zeit Δt in einem System, in dem sich eine Uhr mit v bewegt, gilt Δt = γ·Δt₀ mit der Eigenzeit Δt₀ der Uhr.',
  ),
  myonWeg: fw(
    'Myonen entstehen in der oberen Atmosphäre und zerfallen mit einer mittleren Lebensdauer von 2,2 µs, gemessen in ihrem Ruhesystem. Die im Erdsystem zurückgelegte Strecke ist das Produkt aus Geschwindigkeit und der im Erdsystem gemessenen Zeit.',
  ),
  myonAnteil: fw(
    'Nach der Zeit t sind von N₀ Myonen noch N = N₀·e^(−t/τ) nicht zerfallen, wobei τ die mittlere Lebensdauer im jeweiligen Bezugssystem ist. Im Erdsystem ist die Zeit t die Flugzeit über die Strecke bei Geschwindigkeit v.',
  ),
  gps: fw(
    'Für kleine Geschwindigkeiten gilt näherungsweise γ ≈ 1 + v²/(2·c²). Die Uhr im Satelliten geht dann um den Bruchteil v²/(2·c²) langsamer; über eine Zeit t summiert sich das zu Δt = t·v²/(2·c²).',
  ),
  lichtuhr: fw(
    'Eine Lichtuhr besteht aus zwei parallelen Spiegeln im Abstand L; ein Lichtpuls läuft zwischen ihnen hin und her. Eine Taktzeit ist der Weg 2·L geteilt durch c, gemessen in dem System, in dem die Uhr ruht.',
  ),
  dilatation: fw(
    'Für die Zeit im Erdsystem gilt Δt = γ·Δt₀ mit γ = 1/√(1 − v²/c²). Man berechnet γ zuerst und multipliziert dann mit der Eigenzeit der Raumschiffbesatzung.',
  ),
  gammaDiagramm: fw(
    'Der Lorentzfaktor hängt nur vom Verhältnis β = v/c ab: γ = 1/√(1 − β²). Im Diagramm trägt man β waagerecht und γ senkrecht auf; die Kurve beginnt bei β = 0 bei γ = 1.',
  ),
  aussagen: fw(
    'Zeitdilatation vergleicht dasselbe Zeitintervall, gemessen in verschiedenen Inertialsystemen. Der Zusammenhang wird durch den Lorentzfaktor γ = 1/√(1 − v²/c²) beschrieben.',
  ),
  lichtuhrSchritte: fw(
    'Der Lichtpuls läuft in jedem Inertialsystem mit c. Der Weg zwischen zwei Spiegelreflexionen hängt jedoch vom Bezugssystem ab, in dem man ihn misst; die Gleichungen ergeben sich aus dem Satz des Pythagoras und Weg = c · Zeit.',
  ),
  symmetrie: fw(
    'Zwei Beobachter in verschiedenen Inertialsystemen sind gleichberechtigt; keines ist ausgezeichnet. Die Eigenzeit einer Uhr wird in dem System gemessen, in dem sie ruht.',
  ),
  gpsNetto: fw(
    'Die Ortsbestimmung mit GPS beruht auf Laufzeiten von Signalen mit der Geschwindigkeit c. Ein Zeitfehler Δt führt zu einem Entfernungsfehler c·Δt.',
  ),
  begriffe: fw(
    'Für Zeitdilatation braucht man klare Begriffe: Eigenzeit, Zeit im bewegten System und den Faktor, der beide verknüpft. Der Faktor hängt nur von der Geschwindigkeit ab.',
  ),
  grenzwert: fw(
    'Der Lorentzfaktor γ = 1/√(1 − v²/c²) ist nur für Geschwindigkeiten mit v < c definiert. Für das Verhalten bei Annäherung an c lohnt sich ein Blick auf den Ausdruck unter der Wurzel.',
  ),
  experimente: fw(
    'Als Beleg für eine physikalische Aussage taugen nur Beobachtungen, die sich nicht ebenso gut mit einfacheren Ursachen erklären lassen. Die Zeitdilatation sagt voraus, dass bewegte Uhren und bewegte Teilchen einen messbar anderen Zeitablauf zeigen als ruhende.',
  ),
  zwillinge: fw(
    'Die Formel der Zeitdilatation setzt Beobachter voraus, die sich mit konstanter Geschwindigkeit gegeneinander bewegen. Zwei Beobachter lassen sich nur dann direkt vergleichen, wenn sie sich am selben Ort treffen.',
  ),
  reise: fw(
    'Die Besatzung misst ihre Eigenzeit Δt₀, im Erdsystem ist die Zeit Δt = γ·Δt₀ vergangen. Der Lorentzfaktor ist γ = 1/√(1 − v²/c²).',
  ),
} as const

const zeit: Topic['generate'] = mixedVariants(
  val({
    key: 'ze-val-myon-weg',
    q: 'Myonen aus der Höhenstrahlung haben in ihrem Ruhesystem die mittlere Lebensdauer 2,2 µs und fliegen mit 0,98 c (c = 3,00·10⁸ m/s). Berechne mit γ = 1/√(1 − v²/c²), welche Strecke sie im Erdsystem im Mittel bis zum Zerfall zurücklegen. Gib sie in km an.',
    value: 3.25,
    unit: 'km',
    eps: 0.04,
    explanation:
      'Es ist γ = 1/√(1 − 0,98²) = 1/√0,0396 ≈ 5,03. Im Erdsystem beträgt die mittlere Lebensdauer γ·2,2 µs ≈ 11,1 µs. Die Strecke ist s = v·t = 0,98 · 3,00·10⁸ m/s · 11,06·10⁻⁶ s ≈ 3 250 m = 3,25 km. Ohne Zeitdilatation wären es nur 0,98 · 3,00·10⁸ m/s · 2,2·10⁻⁶ s ≈ 0,65 km.',
    fachwissen: FW_ZE.myonWeg,
  }),
  val({
    key: 'ze-val-myon-anteil',
    q: 'Myonen entstehen in 10 km Höhe und fliegen mit 0,98 c senkrecht nach unten. Ihre mittlere Lebensdauer beträgt im Erdsystem 11,06 µs (Zeitdilatation berücksichtigt). Der Anteil der Myonen, der nach der Zeit t noch nicht zerfallen ist, beträgt e^(−t/τ). Welcher Anteil erreicht den Erdboden? Gib ihn in % an (c = 3,00·10⁸ m/s).',
    value: 4.6,
    unit: '%',
    eps: 0.1,
    explanation:
      'Die Flugzeit im Erdsystem ist t = 10 000 m / (0,98 · 3,00·10⁸ m/s) ≈ 34,0 µs. Mit τ = 11,06 µs ergibt sich t/τ ≈ 3,08 und e^(−3,08) ≈ 0,046, also 4,6 %. Ohne Zeitdilatation (τ = 2,2 µs) wäre der Anteil e^(−15,5) ≈ 2·10⁻⁷, praktisch kein Myon käme unten an. Dass am Boden viele Myonen ankommen, stützt die Zeitdilatation.',
    fachwissen: FW_ZE.myonAnteil,
  }),
  val({
    key: 'ze-val-gps-tag',
    q: 'Ein GPS-Satellit fliegt mit 3,87 km/s relativ zum Erdmittelpunkt. Nähere γ ≈ 1 + v²/(2·c²) (c = 3,00·10⁸ m/s). Um wie viele µs geht die Satellitenuhr wegen ihrer Bewegung pro Tag (86 400 s) gegenüber einer ruhenden Uhr nach (nur Bewegungseffekt)?',
    value: 7.2,
    unit: 'µs',
    eps: 0.1,
    explanation:
      'Es ist v/c = 3 870/(3,00·10⁸) = 1,29·10⁻⁵ und v²/(2·c²) = 8,3·10⁻¹¹. Das ist der Bruchteil, um den die Uhr langsamer geht. Pro Tag ergibt sich 86 400 s · 8,3·10⁻¹¹ ≈ 7,2·10⁻⁶ s = 7,2 µs. Der Effekt ist winzig, aber für die Ortsbestimmung wichtig: 7 µs entsprechen einer Laufzeit des Lichts von etwa 2 km.',
    fachwissen: FW_ZE.gps,
  }),
  val({
    key: 'ze-val-lichtuhr-weg',
    q: 'Eine Lichtuhr hat den Spiegelabstand L = 1,50 m, die Taktzeit im Ruhesystem ist 2·L/c = 10 ns. Die Uhr fliegt mit 0,60 c quer zur Verbindungslinie der Spiegel an einem Beobachter vorbei. Welche Strecke legt der Lichtpuls aus Sicht des Beobachters während eines Taktes zurück? Gib sie in m an.',
    value: 3.75,
    unit: 'm',
    eps: 0.04,
    explanation:
      'Für β = 0,60 ist γ = 1/√(1 − 0,36) = 1,25. Der Beobachter misst die Taktzeit 1,25 · 10 ns = 12,5 ns. Der Lichtpuls hat auch für ihn die Geschwindigkeit c, legt also in dieser Zeit c · 12,5 ns = 3,75 m zurück. Kontrolle über den schrägen Weg: Pro Hälfte des Taktes legt die Uhr 0,60 c · 6,25 ns = 1,125 m zurück, und √(1,50² + 1,125²) m = 1,875 m; zweimal ergibt das 3,75 m.',
    fachwissen: FW_ZE.lichtuhr,
  }),
  nl({
    key: 'ze-nl-dilatation',
    q: 'Eine Besatzung misst an Bord einen Flug von 60 Tagen (Eigenzeit). Ordne jeder Geschwindigkeit die im Erdsystem vergangene Zeit in Tagen zu (γ = 1/√(1 − v²/c²)).',
    min: 60,
    max: 160,
    step: 10,
    labelEvery: 3,
    snap: 1,
    tolerance: 3,
    items: [
      { id: 'a', label: '0,60 c', value: 75 },
      { id: 'b', label: '0,80 c', value: 100 },
      { id: 'c', label: '0,923 c', value: 156 },
    ],
    solution: '0,60 c: 75 Tage; 0,80 c: 100 Tage; 12/13 c ≈ 0,923 c: 156 Tage',
    explanation:
      'Für 0,60 c ist γ = 1,25 und Δt = 75 Tage. Für 0,80 c ist γ = 1/√0,36 = 1/0,6 = 5/3 und Δt = 100 Tage. Für 12/13 c ≈ 0,923 c ist 1 − β² = 25/169, also γ = 13/5 = 2,6 und Δt = 156 Tage. γ wächst mit zunehmender Geschwindigkeit immer schneller; die Marken liegen deshalb nicht gleichabständig.',
    fachwissen: FW_ZE.dilatation,
    instruction: 'Ziehe jede Geschwindigkeit auf die zugehörige Zeit im Erdsystem (in Tagen):',
  }),
  click({
    key: 'ze-click-gamma',
    q: 'Markiere im γ-β-Diagramm den Punkt für die Geschwindigkeit v = 0,60 c. Waagerechte Achse x: β = v/c in Einheiten von 0,1, senkrechte Achse y: Lorentzfaktor γ in Einheiten von 0,25.',
    x: 6,
    y: 5,
    xMax: 10,
    yMax: 12,
    markers: [{ x: 0, y: 4, label: 'v = 0', color: '#1565c0' }],
    explanation:
      'Für β = 0,6 ist γ = 1/√(1 − 0,36) = 1/0,8 = 1,25. In Einheiten von 0,25 sind das 5. Der Punkt liegt bei (6 | 5). Zum Vergleich liegt der Ausgangspunkt für v = 0 bei γ = 1, das ist bei y = 4. Bei β = 0,8 wäre γ ≈ 1,67; die Kurve steigt immer steiler an.',
    fachwissen: FW_ZE.gammaDiagramm,
    instruction: 'Tippe auf den passenden Punkt im Gitter:',
  }),
  multi({
    key: 'ze-multi-aussagen',
    q: 'Welche Aussagen zur Zeitdilatation sind richtig?',
    correct: [
      'Eine relativ zum Beobachter bewegte Uhr geht aus dessen Sicht langsamer.',
      'Die Eigenzeit ist die Zeit, die eine Uhr in ihrem eigenen Ruhesystem anzeigt.',
      'Der Effekt ist symmetrisch: Jedes System sieht die Uhr des anderen langsamer gehen.',
    ],
    wrong: [
      'Die bewegte Uhr geht wegen der Beschleunigung mechanisch kaputt und zeigt deshalb weniger Zeit an.',
      'Die ruhende Uhr geht in allen Bezugssystemen langsamer als die bewegte.',
      'Der Lorentzfaktor γ ist für jede Geschwindigkeit v > 0 kleiner als 1.',
    ],
    explanation:
      'Die bewegte Uhr geht aus Sicht des Beobachters langsamer, sie funktioniert aber einwandfrei; ihre Eigenzeit ist die Zeit in ihrem Ruhesystem. Weil kein System ausgezeichnet ist, gilt dasselbe in umgekehrter Rolle. Der Lorentzfaktor ist für v > 0 immer größer als 1, nicht kleiner.',
    fachwissen: FW_ZE.aussagen,
  }),
  sort({
    key: 'ze-sort-lichtuhr',
    q: 'Die Zeitdilatation lässt sich mit einer Lichtuhr herleiten. Bringe die Schritte der Herleitung in die richtige Reihenfolge.',
    labels: [
      'Im Ruhesystem der Uhr legt der Lichtpuls hin und zurück den Weg 2·L, die Taktzeit ist Δt₀ = 2·L/c.',
      'Im System des Beobachters bewegt sich die Uhr dagegen mit v; der Lichtpuls läuft auf einem schrägen, längeren Weg.',
      'Mit der Konstanz von c gilt c·Δt = 2·√(L² + (v·Δt/2)²).',
      'Quadrieren und Auflösen nach Δt ergibt Δt = Δt₀/√(1 − v²/c²) = γ·Δt₀.',
    ],
    explanation:
      'Zuerst bestimmt man die Taktzeit im Ruhesystem. Für den Beobachter wandert die Uhr in der Zwischenzeit weiter, der Lichtweg wird schräg und länger. Weil c in beiden Systemen gleich ist, muss die Taktzeit länger sein; das liefert die Gleichung für c·Δt. Umformen führt auf Δt = γ·Δt₀.',
    fachwissen: FW_ZE.lichtuhrSchritte,
  }),
  mc({
    key: 'ze-mc-symmetrie',
    q: 'Raumschiff A fliegt mit 0,8 c an Raumschiff B vorbei. Beide Besatzungen messen die Taktzeit der Uhr des jeweils anderen Schiffs und finden sie verlängert. Ist das ein Widerspruch?',
    correct: 'Nein: Jede Besatzung vergleicht die bewegte Uhr mit eigenen Uhren an verschiedenen Orten; deren Gleichzeitigkeit ist systemabhängig.',
    wrong: [
      'Ja: Nur eine der beiden Uhren kann tatsächlich langsamer gehen, die Messung der anderen Besatzung ist fehlerhaft.',
      'Ja: Das Schiff mit der größeren Masse hat die langsamere Uhr, die andere Besatzung misst falsch.',
      'Nein: Beide Uhren gehen tatsächlich langsamer und würden beim Wiedersehen weniger Zeit als jede ruhende Uhr anzeigen.',
    ],
    explanation:
      'Zeitdilatation bezieht sich immer auf den Vergleich einer bewegten Uhr mit mindestens zwei ruhenden Uhren desjenigen Systems, das misst. Beide Besatzungen haben recht, weil ihre Systeme gleichberechtigt sind und ihre Gleichzeitigkeitsdefinitionen verschieden. Ein Widerspruch entstünde erst, wenn beide Uhren am selben Ort verglichen werden müssten; dazu muss mindestens ein Schiff beschleunigen.',
    fachwissen: FW_ZE.symmetrie,
  }),
  mc({
    key: 'ze-mc-gps-netto',
    q: 'Die Uhren in GPS-Satelliten gehen wegen ihrer Bahngeschwindigkeit um etwa 7 µs pro Tag nach. Zusätzlich gehen sie wegen der geringeren Gravitation im Orbit (allgemeine Relativität) um etwa 45 µs pro Tag vor. Was folgt für das System?',
    correct: 'Die Satellitenuhren gehen um etwa 38 µs pro Tag vor; unkorrigiert wüchse der Ortsfehler täglich um etwa 11 km.',
    wrong: [
      'Die Satellitenuhren gehen um etwa 52 µs pro Tag nach, weil sich beide Effekte addieren; der Ortsfehler wüchse täglich um etwa 16 km.',
      'Die beiden Effekte heben sich genau auf, deshalb ist für die Satellitenuhren keine Korrektur nötig.',
      'Der Gravitationseffekt ist unbedeutend, nur die Bewegung zählt; der Ortsfehler bliebe unter 1 km pro Tag.',
    ],
    explanation:
      'Die Bewegung verlangsamt die Uhr (−7 µs pro Tag), die schwächere Gravitation beschleunigt sie (+45 µs pro Tag). Zusammen gehen die Uhren etwa 38 µs pro Tag vor. Mit c = 3,00·10⁸ m/s entspricht das einer Strecke von etwa 11 km pro Tag. Deshalb sind die Uhren im Satelliten von vornherein so eingestellt, dass sie auf der Erde mit der Sollfrequenz zu laufen scheinen.',
    fachwissen: FW_ZE.gpsNetto,
  }),
  pairs({
    key: 'ze-pairs-groessen',
    q: 'Bei der Zeitdilatation kommen mehrere Größen vor. Ordne jeder Größe ihre Bedeutung zu.',
    pairs: [
      ['Eigenzeit Δt₀', 'Zeit zwischen zwei Ereignissen am selben Ort, gemessen mit einer Uhr, die dort ruht.'],
      [
        'Zeit Δt im bewegten System',
        'Zeit zwischen denselben Ereignissen, gemessen in dem System, in dem sich die Uhr bewegt.',
      ],
      ['Lorentzfaktor γ', 'Verhältnis Δt/Δt₀ = 1/√(1 − v²/c²), das mindestens 1 beträgt.'],
      ['β = v/c', 'Verhältnis der Geschwindigkeit zur Lichtgeschwindigkeit.'],
    ],
    extra: 'Zeit, die das Licht im Vakuum für eine Strecke braucht.',
    explanation:
      'Die Eigenzeit wird mit der am Ort der Ereignisse ruhenden Uhr gemessen, die Zeit im bewegten System mit mehreren Uhren dieses Systems. Der Lorentzfaktor ist ihr Verhältnis und nie kleiner als 1. β ist die dimensionslose Geschwindigkeit. Die Laufzeit des Lichts für eine Strecke ist eine andere Größe und gehört zu keiner der vier Angaben.',
    fachwissen: FW_ZE.begriffe,
  }),
  mc({
    key: 'ze-mc-grenzwert',
    q: 'Was geschieht mit dem Lorentzfaktor γ = 1/√(1 − v²/c²), wenn sich die Geschwindigkeit der Lichtgeschwindigkeit nähert, und was folgt daraus für die Zeitdilatation?',
    correct: 'γ wächst über alle Grenzen, die Dilatation wird beliebig groß; für v = c wäre die Formel nicht definiert.',
    wrong: [
      'γ nähert sich null, die bewegte Uhr geht dann beliebig schnell, sobald v nahe c liegt.',
      'γ bleibt bei 1, weil die Lichtgeschwindigkeit eine Obergrenze für die Geschwindigkeit ist.',
      'γ wird für v → c kleiner als 1, die bewegten Uhren gehen dann immer schneller als ruhende.',
    ],
    explanation:
      'Für v → c geht der Radikand 1 − v²/c² gegen null, γ wächst über alle Grenzen: bei 0,99 c ist γ ≈ 7,1, bei 0,999 c schon etwa 22. Die Zeitdilatation wird beliebig groß. Bei v = c wäre durch null zu teilen, die Formel verliert dort ihren Sinn. γ ist stets mindestens 1.',
    fachwissen: FW_ZE.grenzwert,
  }),
  multi({
    key: 'ze-multi-experimente',
    q: 'Welche Beobachtungen bestätigen die Zeitdilatation?',
    correct: [
      'Myonen aus der Höhenstrahlung erreichen den Erdboden, obwohl ihre Ruhelebensdauer dafür zu kurz ist.',
      'Myonen im Speicherring leben messbar länger als ruhende Myonen.',
      'Atomuhren zeigen nach einem Flug um die Erde einen winzigen Unterschied zu Uhren am Boden.',
    ],
    wrong: [
      'Bewegte Quarzuhren laufen langsamer, weil ihre Schwingung durch den Fahrtwind gedämpft wird.',
      'Das Michelson-Morley-Experiment zeigt direkt, dass bewegte Uhren langsamer gehen und Längen kürzer werden.',
      'Beschleunigte Elektronen erreichen im Linearbeschleuniger c, ihre Uhren bleiben dann stehen.',
    ],
    explanation:
      'Myonen aus der Höhenstrahlung und im Speicherring zeigen, dass bewegte Teilchen länger leben, als ihre Ruhelebensdauer erwarten lässt. Flug-Atomuhren bestätigen den Effekt direkt, im Zusammenspiel mit einem Gravitationsanteil. Die drei anderen Aussagen sind keine Belege: Fahrtwind verändert die Zeit nicht; das Michelson-Morley-Experiment fand nur keinen Unterschied der Lichtgeschwindigkeit in verschiedenen Richtungen und zeigt Zeitdilatation und Längenkontraktion nicht direkt; und Elektronen erreichen c nie, ihr γ wird nur sehr groß.',
    fachwissen: FW_ZE.experimente,
  }),
  mc({
    key: 'ze-mc-zwillinge',
    q: 'Eine Zwillingsschwester reist mit 0,8 c zu einem Stern und kehrt zurück, ihr Bruder bleibt auf der Erde. Bei der Rückkehr ist sie jünger. Aus ihrer Sicht ist der Bruder bewegt und müsste doch jünger sein. Wie löst sich der scheinbare Widerspruch?',
    correct: 'Die Reisende wechselt beim Umkehren das Inertialsystem; die beiden Zwillinge sind nicht gleichberechtigt.',
    wrong: [
      'Die Zeitdilatation gilt nur für die Reisende, weil sie schneller als ihr Bruder ist.',
      'Beide sind bei der Rückkehr gleich alt, weil sich die Dilatationen beider Systeme aufheben.',
      'Der Bruder ist bei der Rückkehr jünger, weil aus Sicht der Schwester seine Uhr langsamer ging.',
    ],
    explanation:
      'Der Bruder bleibt in einem Inertialsystem, die Schwester wechselt beim Umkehren in ein anderes. Dadurch ist die Situation nicht symmetrisch. Beim Wiedersehen am selben Ort lässt sich der Zeitunterschied eindeutig feststellen: Die Reisende ist jünger. Ein ausgezeichnetes, ruhendes System gibt es nicht.',
    fachwissen: FW_ZE.zwillinge,
  }),
  val({
    key: 'ze-val-reise',
    q: 'Eine Sonde fliegt mit 0,96 c. Ihre Bordzeituhr zeigt für einen Messabschnitt 14 Tage an. Wie viele Tage sind im Erdsystem in dieser Zeit vergangen?',
    value: 50,
    unit: 'Tage',
    eps: 0.5,
    explanation:
      'Für β = 0,96 ist 1 − β² = 0,0784 und √0,0784 = 0,28, also γ = 1/0,28 ≈ 3,57. Im Erdsystem sind Δt = γ·Δt₀ = 3,57 · 14 Tage = 50 Tage vergangen. Die Bordzeit schreitet in der Zeit nur um 14 Tage voran.',
    fachwissen: FW_ZE.reise,
  }),
)

// ─── 3) Längenkontraktion (Einblick) ─────────────────────────────────────────

const FW_LA = {
  kontraktion: fw(
    'Misst man einen Körper in einem System, in dem er sich mit v bewegt, ist seine Länge in Bewegungsrichtung L = L₀/γ mit γ = 1/√(1 − v²/c²). Die Ruhelänge L₀ ist die Länge in dem System, in dem der Körper ruht.',
  ),
  myon: fw(
    'Im Ruhesystem der Myonen bewegt sich die Erde mit v auf sie zu, die Strecke durch die Atmosphäre ist dort eine bewegte Länge. Mit γ = 1/√(1 − v²/c²) ergibt sich die gemessene Länge aus der Ruhelänge im Erdsystem.',
  ),
  faktor: fw(
    'Für eine Ruhelänge L₀ gilt L = L₀/γ mit γ = 1/√(1 − β²). Für mehrere Geschwindigkeiten berechnet man γ jeweils einzeln und teilt L₀ durch den Wert.',
  ),
  reise: fw(
    'Die Entfernung zum Stern ist im Erdsystem eine Ruhelänge L₀. Im Raumschiff ist diese Entfernung auf L = L₀/γ verkürzt, und die Reisezeit im Schiff ist diese Länge geteilt durch die Geschwindigkeit.',
  ),
  diagramm: fw(
    'Das Verhältnis L/L₀ = 1/γ = √(1 − β²) hängt nur von β = v/c ab. Die Kurve beschreibt, wie die gemessene Länge von der Geschwindigkeit des Körpers abhängt.',
  ),
  umkehr: fw(
    'Aus L = L₀/γ lässt sich γ als L₀/L bestimmen; aus γ folgt β über β = √(1 − 1/γ²). Die Rechnung umgekehrt verwendet dieselben Beziehungen.',
  ),
  kugel: fw(
    'Eine ruhende Kugel hat in jeder Richtung denselben Durchmesser. Für eine Abmessung in Bewegungsrichtung gilt L = L₀/γ mit γ = 1/√(1 − v²/c²) und β = v/c.',
  ),
  garage: fw(
    'Eine Aussage wie „das Auto passt in die Garage“ vergleicht die Lage beider Autoenden mit den beiden Toren zu einem bestimmten Zeitpunkt. Dafür muss man zwei räumlich getrennte Ereignisse miteinander in Beziehung setzen.',
  ),
  querrichtung: fw(
    'Der Lorentzfaktor γ = 1/√(1 − v²/c²) verknüpft Messungen zweier Inertialsysteme, die sich mit v gegeneinander bewegen. Ob eine Abmessung davon betroffen ist, hängt von ihrer Richtung zur Relativbewegung ab.',
  ),
  aussagen: fw(
    'Die Längenkontraktion ist ein Ergebnis von Messungen in verschiedenen Inertialsystemen. Sie folgt wie die Zeitdilatation aus den beiden Postulaten Einsteins.',
  ),
  myonenSicht: fw(
    'Ein Bezugssystem wird durch den Körper festgelegt, der in ihm ruht. Nach dem Relativitätsprinzip darf man jedes Inertialsystem zur Beschreibung eines Vorgangs benutzen. Der Lorentzfaktor γ = 1/√(1 − v²/c²) hängt nur von der Relativgeschwindigkeit der Systeme ab.',
  ),
  begriffe: fw(
    'Die Länge eines Körpers hängt vom Bezugssystem ab, in dem man misst. Für Körper, die sich im Messsystem bewegen, braucht man eine genaue Messvorschrift.',
  ),
  sichten: fw(
    'Nach dem Relativitätsprinzip darf man einen Vorgang in jedem Inertialsystem beschreiben. Zeitdilatation und Längenkontraktion sind dabei zwei Folgen der Konstanz von c.',
  ),
  gegenseitig: fw(
    'Messungen in zwei Inertialsystemen, die sich mit der Relativgeschwindigkeit v gegeneinander bewegen, hängen über den Lorentzfaktor γ = 1/√(1 − v²/c²) zusammen. Kein Inertialsystem ist gegenüber einem anderen ausgezeichnet.',
  ),
  ranking: fw(
    'Für jede Aufgabe berechnet man γ aus der Geschwindigkeit und teilt die Ruhelänge durch γ. Die Ruhelängen allein bestimmen die Reihenfolge nicht.',
  ),
} as const

const laenge: Topic['generate'] = mixedVariants(
  val({
    key: 'la-val-raumschiff-laenge',
    q: 'Ein Raumschiff hat im Ruhesystem die Länge 120 m und fliegt mit 0,80 c an einem Beobachter vorbei. Welche Länge misst der Beobachter in Flugrichtung? Gib sie in m an.',
    value: 72,
    unit: 'm',
    eps: 0.8,
    explanation:
      'Für β = 0,80 ist γ = 1/√(1 − 0,64) = 1/0,6 = 5/3 ≈ 1,67. Die gemessene Länge ist L = L₀/γ = 120 m / (5/3) = 72 m. Quer zur Flugrichtung bleibt das Raumschiff unverändert.',
    fachwissen: FW_LA.kontraktion,
  }),
  val({
    key: 'la-val-myon-strecke',
    q: 'Myonen fliegen mit 0,98 c (γ = 5,03) senkrecht durch die Atmosphäre. Im Erdsystem ist die Strecke bis zum Boden 12,0 km lang. Welche Länge hat diese Strecke im Ruhesystem der Myonen? Gib sie in km an.',
    value: 2.39,
    unit: 'km',
    eps: 0.03,
    explanation:
      'Im Ruhesystem der Myonen bewegt sich die Erde mit 0,98 c auf sie zu, die Strecke ist kontrahiert: L = L₀/γ = 12,0 km / 5,03 ≈ 2,39 km. Die Myonen brauchen für diese Strecke 2 390 m / (0,98 · 3,00·10⁸ m/s) ≈ 8,1 µs; das ist knapp viermal die Ruhelebensdauer 2,2 µs, und etwa 2,5 % der Myonen erreichen den Boden, genau wie die Rechnung im Erdsystem ergibt.',
    fachwissen: FW_LA.myon,
  }),
  nl({
    key: 'la-nl-kontraktion',
    q: 'Ein Stab hat im Ruhesystem die Länge 100 m. Ordne jeder Geschwindigkeit, mit der er an einem Beobachter vorbeifliegt, die vom Beobachter gemessene Länge in Flugrichtung zu.',
    min: 0,
    max: 100,
    step: 10,
    labelEvery: 5,
    snap: 1,
    tolerance: 3,
    items: [
      { id: 'a', label: '0,60 c', value: 80 },
      { id: 'b', label: '0,80 c', value: 60 },
      { id: 'c', label: '0,96 c', value: 28 },
    ],
    solution: '0,60 c: 80 m; 0,80 c: 60 m; 0,96 c: 28 m',
    explanation:
      'Es gilt L = L₀·√(1 − β²). Für β = 0,60 ist √0,64 = 0,80 und L = 80 m. Für β = 0,80 ist √0,36 = 0,60 und L = 60 m. Für β = 0,96 ist √(1 − 0,9216) = 0,28 und L = 28 m. Die Verkürzung wächst mit der Geschwindigkeit immer schneller.',
    fachwissen: FW_LA.faktor,
    instruction: 'Ziehe jede Geschwindigkeit auf die zugehörige Länge (in m):',
  }),
  val({
    key: 'la-val-reise-bordzeit',
    q: 'Ein Stern ist im Erdsystem 4,4 Lichtjahre entfernt. Ein Raumschiff fliegt mit 0,80 c dorthin. Wie lange dauert der Flug nach der Bordzeit der Besatzung? Gib die Zeit in Jahren an.',
    value: 3.3,
    unit: 'Jahre',
    eps: 0.04,
    explanation:
      'Für β = 0,80 ist γ = 5/3. Aus Sicht des Raumschiffs ist die Entfernung auf L = 4,4 Lj / (5/3) = 2,64 Lj verkürzt. Mit 0,80 c dauert der Flug 2,64 Lj / (0,80 Lj/a) = 3,3 Jahre. Im Erdsystem dauert er 4,4/0,80 = 5,5 Jahre; 5,5 a / γ ergibt ebenfalls 3,3 a, die Zeitdilatation und die Längenkontraktion liefern dasselbe Ergebnis.',
    fachwissen: FW_LA.reise,
  }),
  drawPoints({
    key: 'la-draw-faktor',
    q: 'Das Verhältnis L/L₀ = 1/γ beschreibt, auf welchen Bruchteil sich ein bewegter Stab verkürzt. Trage die Punkte für v = 0, v = 0,60 c und v = 0,80 c in das Diagramm ein. Waagerechte Achse x: β = v/c in Einheiten von 0,1, senkrechte Achse y: L/L₀ in Einheiten von 0,1.',
    xMax: 10,
    yMax: 10,
    points: [
      [0, 10],
      [6, 8],
      [8, 6],
    ],
    solution: '(0 | 10), (6 | 8), (8 | 6)',
    explanation:
      'Für v = 0 ist L/L₀ = 1, im Gitter y = 10. Für β = 0,60 ist L/L₀ = √(1 − 0,36) = 0,80, also (6 | 8). Für β = 0,80 ist L/L₀ = √(1 − 0,64) = 0,60, also (8 | 6). Die Kurve fällt zunächst flach und dann immer steiler ab; bei β = 1 erreicht sie null.',
    fachwissen: FW_LA.diagramm,
    instruction: 'Setze drei Punkte mit dem Punktwerkzeug auf die Gitterpunkte:',
  }),
  val({
    key: 'la-val-geschwindigkeit',
    q: 'Ein Zug hat die Ruhelänge 200 m. Ein Beobachter misst bei der Vorbeifahrt in Fahrtrichtung die Länge 160 m. Wie groß ist die Geschwindigkeit des Zuges, ausgedrückt in Vielfachen von c?',
    value: 0.6,
    unit: 'c',
    eps: 0.005,
    explanation:
      'Aus L/L₀ = 160/200 = 0,80 = √(1 − β²) folgt 1 − β² = 0,64, also β² = 0,36 und β = 0,6. Der Zug fährt mit 0,6 c, das entspricht γ = 1,25. Ein echter Zug erreicht natürlich nur einen winzigen Bruchteil davon.',
    fachwissen: FW_LA.umkehr,
  }),
  mc({
    key: 'la-mc-kugel',
    q: 'Eine Kugel mit dem Ruhedurchmesser 2,0 m fliegt mit 0,80 c an einem Beobachter vorbei. Welche Ausdehnungen misst der Beobachter in und quer zur Flugrichtung?',
    correct: 'In Flugrichtung 1,2 m, quer dazu 2,0 m.',
    wrong: [
      'In Flugrichtung 2,0 m, quer dazu 1,2 m.',
      'In allen Richtungen 1,2 m.',
      'In Flugrichtung 3,3 m, quer dazu 2,0 m.',
    ],
    explanation:
      'Für β = 0,80 ist γ = 5/3. In Flugrichtung verkürzt sich der Durchmesser auf 2,0 m / (5/3) = 1,2 m, quer dazu bleibt er 2,0 m. Die gemessene Form ist ein in Flugrichtung abgeplattetes Ellipsoid. Der Wert 3,3 m entstünde, wenn man irrtümlich mit γ multiplizierte statt zu dividieren.',
    fachwissen: FW_LA.kugel,
  }),
  mc({
    key: 'la-mc-garage',
    q: 'Ein Auto mit der Ruhelänge 6,0 m fährt mit 0,80 c in eine Garage der Ruhelänge 4,0 m. Im Garagensystem misst das Auto 3,6 m und passt hinein, wenn beide Tore gleichzeitig geschlossen werden. Im Autosystem ist die Garage nur 2,4 m lang. Wie löst sich der scheinbare Widerspruch?',
    correct: 'Die im Garagensystem gleichzeitigen Torschlüsse sind im Autosystem nicht gleichzeitig; „es passt hinein“ hängt vom System ab.',
    wrong: [
      'Eine der beiden Längenmessungen ist falsch; das Auto passt in Wahrheit entweder immer oder nie in die Garage hinein.',
      'Das Auto wird beim Hineinfahren physikalisch zusammengedrückt, bis es in die Garage passt, und dehnt sich danach wieder.',
      'Die Garage dehnt sich im Autosystem durch die Bewegung aus, bis das Auto hineinpasst, und schrumpft später wieder.',
    ],
    explanation:
      'Für β = 0,80 ist γ = 5/3: Das Auto misst im Garagensystem 6,0 m / (5/3) = 3,6 m, die Garage im Autosystem 4,0 m / (5/3) = 2,4 m. Für den Garagenbesitzer schließen sich beide Tore gleichzeitig, während das Auto ganz drin ist. Im Autosystem ist die Garage kürzer als das Auto; dort schließt das vordere Tor früher als das hintere, die beiden Torschlüsse sind nicht gleichzeitig. Beide Beschreibungen sind widerspruchsfrei, weil Gleichzeitigkeit relativ ist.',
    fachwissen: FW_LA.garage,
  }),
  mc({
    key: 'la-mc-wuerfel',
    q: 'Ein Würfel mit der Kantenlänge 1,0 m fliegt mit 0,60 c in Richtung einer seiner Kanten an einem Beobachter vorbei. Welches Volumen misst der Beobachter?',
    correct: '0,80 m³',
    wrong: ['0,51 m³', '1,00 m³', '1,25 m³'],
    explanation:
      'Für β = 0,60 ist γ = 1,25. Nur die Kante in Flugrichtung verkürzt sich auf 1,0 m / 1,25 = 0,80 m; die beiden Kanten quer dazu bleiben 1,0 m lang. Das Volumen ist 0,80 m · 1,0 m · 1,0 m = 0,80 m³. Das Ergebnis 0,51 m³ (= 0,80³) entsteht, wenn man irrtümlich alle drei Kanten verkürzt; 1,25 m³ entsteht beim Multiplizieren mit γ statt beim Dividieren, und 1,00 m³ würde bedeuten, dass sich gar nichts ändert.',
    fachwissen: FW_LA.querrichtung,
  }),
  multi({
    key: 'la-multi-kontraktion',
    q: 'Welche Aussagen zur Längenkontraktion sind richtig?',
    correct: [
      'Die Ruhelänge L₀ ist die größte Länge, die irgendein Beobachter misst.',
      'Die Kontraktion tritt nur in Richtung der Bewegung auf, nicht quer dazu.',
      'Bei v = 0,1 c beträgt die Verkürzung der Länge weniger als 1 %.',
    ],
    wrong: [
      'Der Gegenstand wird durch die Bewegung zusammengedrückt, seine Atome rücken enger.',
      'Die Kontraktion gibt es nur beim Beschleunigen, nicht bei gleichförmiger Bewegung.',
      'Ein mitfliegender Beobachter misst ebenfalls die verkürzte Länge.',
    ],
    explanation:
      'Die Ruhelänge ist die längste Länge. Bei β = 0,1 ist γ ≈ 1,005 und die Verkürzung etwa 0,5 %. Die Kontraktion betrifft nur die Bewegungsrichtung. Sie ist kein Zusammendrücken durch Kräfte, sondern ein Ergebnis des Messens in einem System, in dem sich der Körper bewegt; der Körper selbst ändert sich nicht. Sie gilt für gleichförmige Bewegung, und wer mitfliegt, misst die Ruhelänge.',
    fachwissen: FW_LA.aussagen,
  }),
  multi({
    key: 'la-multi-myonen-sicht',
    q: 'Betrachte Myonen, die mit 0,98 c auf die Erde zufliegen, aus ihrem eigenen Ruhesystem. Welche Aussagen sind richtig?',
    correct: [
      'Die Atmosphäre ist in Flugrichtung verkürzt.',
      'Das Myon misst für sich die mittlere Lebensdauer von 2,2 µs.',
      'Die Erdoberfläche nähert sich ihm mit 0,98 c.',
    ],
    wrong: [
      'Die Lebensdauer des Myons ist auf etwa 11 µs verlängert.',
      'Die Atmosphäre ist in Flugrichtung länger als im Erdsystem.',
      'Die Erdoberfläche nähert sich ihm mit 1,98 c.',
    ],
    explanation:
      'Im Ruhesystem des Myons ruht das Myon, seine Lebensdauer ist die Eigenzeit von 2,2 µs. Die Erde und die Atmosphäre bewegen sich mit 0,98 c auf das Myon zu, die Atmosphäre ist in Flugrichtung auf etwa 1/5 verkürzt. Die verlängerte Lebensdauer von 11 µs gehört zum Erdsystem, und eine Geschwindigkeit von 1,98 c gibt es nicht.',
    fachwissen: FW_LA.myonenSicht,
  }),
  pairs({
    key: 'la-pairs-begriffe',
    q: 'Bei der Längenmessung bewegter Körper kommen verschiedene Größen vor. Ordne jeder Größe ihre Bedeutung zu.',
    pairs: [
      ['Ruhelänge L₀', 'Länge, gemessen in dem System, in dem der Körper ruht.'],
      ['Länge L = L₀/γ', 'Länge in Bewegungsrichtung, gemessen in einem System, in dem sich der Körper bewegt.'],
      ['Abmessung quer zur Bewegung', 'Ist in allen Inertialsystemen gleich groß.'],
      ['Gleichzeitige Ortsmessung', 'Vorschrift, um die Länge eines bewegten Stabes zu messen.'],
    ],
    extra: 'Länge, die durch Beschleunigung dauerhaft verkürzt wird.',
    explanation:
      'Die Ruhelänge wird im Ruhesystem gemessen. Die kontrahierte Länge gilt für Messungen in einem System, in dem sich der Körper bewegt, und setzt voraus, dass beide Enden gleichzeitig vermessen werden. Quer zur Bewegungsrichtung ändert sich nichts. Eine dauerhaft verkürzte Länge durch Beschleunigung gehört nicht zur Längenkontraktion.',
    fachwissen: FW_LA.begriffe,
  }),
  multi({
    key: 'la-multi-gegenseitig',
    q: 'Zwei Raumschiffe A und B haben im Ruhezustand dieselbe Länge. Sie fliegen mit gleichförmiger Geschwindigkeit 0,6 c aneinander vorbei. Welche Aussagen stimmen?',
    correct: [
      'Die Besatzung von A misst B in Flugrichtung als verkürzt.',
      'Die Besatzung von B misst A in Flugrichtung als verkürzt.',
      'Jede Besatzung misst ihr eigenes Schiff mit der Ruhelänge.',
    ],
    wrong: [
      'Nur das stärker beschleunigte Schiff ist wirklich verkürzt.',
      'Beide Besatzungen messen das andere Schiff in Ruhelänge.',
      'Das schnellere Schiff misst das andere als verlängert.',
    ],
    explanation:
      'Beide Systeme sind gleichberechtigt, die Relativgeschwindigkeit 0,6 c ist für beide gleich. Deshalb misst jede Besatzung das vorbeifliegende Schiff mit L = L₀/γ = 0,8 · L₀ und das eigene mit der Ruhelänge L₀. Die Verkürzung ist reziprok und keine absolute Eigenschaft eines Schiffs; ein „schnelleres“ Schiff gibt es nur relativ zum jeweiligen Beobachter.',
    fachwissen: FW_LA.gegenseitig,
  }),
  cause({
    key: 'la-cause-myon-sichten',
    q: 'Das Myonen-Experiment lässt sich in zwei Bezugssystemen beschreiben. Ordne jeder Beschreibung die zugehörige Aussage zu.',
    pairs: [
      [
        'Beschreibung im Erdsystem',
        'Die Myonen leben wegen der Zeitdilatation länger und erreichen den Boden.',
      ],
      [
        'Beschreibung im Ruhesystem der Myonen',
        'Die Atmosphäre ist verkürzt, die Myonen legen die kurze Strecke in ihrer Lebensdauer zurück.',
      ],
      [
        'Vergleich beider Beschreibungen',
        'Beide sagen denselben Anteil überlebender Myonen am Boden voraus.',
      ],
    ],
    extra: 'Im Ruhesystem der Myonen ist die Lichtgeschwindigkeit kleiner.',
    leftTitle: 'Bezugssystem',
    rightTitle: 'Aussage',
    explanation:
      'Im Erdsystem erklärt die Zeitdilatation, warum die Myonen die 10 bis 12 km lange Strecke schaffen. Im Ruhesystem der Myonen ist dafür die Längenkontraktion zuständig. Beide Beschreibungen führen zum selben messbaren Ergebnis, weil sich Zeitdilatation und Längenkontraktion genau ergänzen. Die Lichtgeschwindigkeit ist nach dem zweiten Postulat in beiden Systemen gleich.',
    fachwissen: FW_LA.sichten,
  }),
  sort({
    key: 'la-sort-laengen',
    q: 'Vier Stäbe fliegen mit verschiedenen Geschwindigkeiten an einem Beobachter vorbei. Ordne sie nach der vom Beobachter gemessenen Länge in Flugrichtung, beginnend mit der kürzesten.',
    labels: [
      'Ruhelänge 60 m, v = 0,96 c',
      'Ruhelänge 50 m, v = 0,80 c',
      'Ruhelänge 40 m, v = 0,60 c',
      'Ruhelänge 36 m, in Ruhe',
    ],
    explanation:
      'Mit L = L₀·√(1 − β²) ergeben sich 60 m · 0,28 = 16,8 m, 50 m · 0,60 = 30 m, 40 m · 0,80 = 32 m und 36 m · 1 = 36 m. Der Stab mit der größten Ruhelänge ist wegen seiner hohen Geschwindigkeit am kürzesten; die Ruhelängen allein bestimmen die Reihenfolge nicht.',
    fachwissen: FW_LA.ranking,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/** Szenario-Gruppen (Regel 0c): Aufgaben mit demselben Datensatz teilen eine Content-Identität. */
const SCENARIO_GROUPS: Record<string, string> = {
  // postulate
  [`${K}po-mc-aether-erwartung`]: 'j11lb6-szenario-michelson-morley',
  [`${K}po-mc-michelson-ergebnis`]: 'j11lb6-szenario-michelson-morley',
  [`${K}po-val-michelson-streifen`]: 'j11lb6-szenario-michelson-morley',
  [`${K}po-sort-michelson`]: 'j11lb6-szenario-michelson-morley',
  // zeit
  [`${K}ze-val-myon-weg`]: 'j11lb6-szenario-myonen-erdsystem',
  [`${K}ze-val-myon-anteil`]: 'j11lb6-szenario-myonen-erdsystem',
  [`${K}ze-val-gps-tag`]: 'j11lb6-szenario-gps-uhren',
  [`${K}ze-mc-gps-netto`]: 'j11lb6-szenario-gps-uhren',
  // laenge
  [`${K}la-val-myon-strecke`]: 'j11lb6-szenario-myonen-ruhesystem',
  [`${K}la-multi-myonen-sicht`]: 'j11lb6-szenario-myonen-ruhesystem',
  [`${K}la-cause-myon-sichten`]: 'j11lb6-szenario-myonen-ruhesystem',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LB6_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb6-postulate': withScenarioGroups(postulate),
  'ph-j11lk-lb6-zeit': withScenarioGroups(zeit),
  'ph-j11lk-lb6-laenge': withScenarioGroups(laenge),
}
