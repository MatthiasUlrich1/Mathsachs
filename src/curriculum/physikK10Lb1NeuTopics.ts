/**
 * Physik Gymnasium Sachsen, Klasse 10, Lernbereich 1: Mechanische Schwingungen und Wellen.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 *   - ph-k10-lb1-amplitude  Amplitude und Periodendauer (y-t-Diagramm lesen und zeichnen)
 *   - ph-k10-lb1-frequenz  Frequenz f = 1/T
 *   - ph-k10-lb1-pendel  Fadenpendel (T = 2π·√(l/g))
 *   - ph-k10-lb1-feder  Federschwinger (T = 2π·√(m/D))
 *   - ph-k10-lb1-welle  Wellengeschwindigkeit (c = λ·f, mechanische Wellen)
 *
 * Handgeschriebenes Geschwister (physik10.ts): ph-k10-lb1-schwingung (Mischthema: f = 1/T mit
 * f ∈ {1, 2, 4, 5, 10} Hz, qualitative Aussagen zu Feder-/Fadenpendel, Amplitude als Definition
 * und auf dem Zahlenstrahl). Neu-Aufgaben wiederholen diese Szenarien nicht.
 *
 * Abgrenzung:
 * - Die Themen amplitude/frequenz/pendel/feder/welle untereinander sauber trennen: amplitude =
 *   y-t-Diagramme, Umkehrpunkte, Dämpfung, Messen von T; frequenz = Umrechnen f ↔ T und Zählen von
 *   Schwingungen; pendel = nur Fadenpendel (Länge, g, Ort); feder = nur Federschwinger (m, D,
 *   Kraftmesser); welle = c = λ·f bei Seil, Wasser, Schall (Transversal/Longitudinal).
 * - c = λ·f für Licht und Funkwellen gehört zu K10 LB3 (`ph-k10-lb3-cf`), hier nur mechanische Wellen.
 * - K6 LB2 (Bewegungsarten) behandelt Schwingungen nur als „hin und her“; hier wird gemessen und gerechnet.
 * - K7 LB1 (Federkraft, Hooke) wird nur als Kennlinie für D benutzt, nicht neu eingeführt.
 *
 * Konventionen: g = 9,81 m/s² (physik10.ts verwendet kein g; jede Aufgabe mit g nennt den Wert);
 * Schallgeschwindigkeit in Luft 340 m/s, in Wasser 1500 m/s (jeweils in der Aufgabe genannt).
 * Dezimalkomma, Einheiten. Kleine Auslenkungen (Winkel unter etwa 10°), ungedämpft, soweit nicht anders
 * gesagt. Zehnerpotenzen werden vermieden (kHz, µs, ms sind in der Aufgabe erklärt).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN (physik10.ts) gewinnt bei Überschneidung.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k10n:), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen desselben Lernbereichs.
 * Prüfen: npx vitest run physikNeuQuality -t "K10 LB1"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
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

export const PHYSIK_K10_LB1_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k10-lb1-amplitude',
  'ph-k10-lb1-frequenz',
  'ph-k10-lb1-pendel',
  'ph-k10-lb1-feder',
  'ph-k10-lb1-welle',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Dezimalkomma für Lösungstexte. */
const de = (n: number): string => String(n).replace('.', ',')

const K = 'ph:k10n:lb1-'

interface McSpec {
  key: string
  q: string
  right: string
  wrong: string[]
  why: string
  fw: string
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
      dedupeKey: K + s.key,
      instruction: 'Wähle die zutreffende Aussage:',
    })

interface MsSpec {
  key: string
  q: string
  right: string[]
  wrong: string[]
  why: string
  fw: string
}

const ms =
  (s: MsSpec) =>
  (): Task =>
    multiSelectTask({
      question: s.q,
      choices: [...s.right, ...s.wrong],
      correct: s.right,
      solution: s.right.join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      instruction: 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  pairs: Array<[string, string]>
  why: string
  fw: string
}

const pm =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return pairMatchTask({
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      instruction: 'Tippe links eine Angabe, dann rechts die passende Zuordnung.',
    })
  }

interface CeSpec {
  key: string
  q: string
  /** [Ursache, Wirkung] */
  pairs: Array<[string, string]>
  why: string
  fw: string
  leftTitle?: string
  rightTitle?: string
}

/** Ursache-Wirkung-Zuordnung; die Wirkungen werden je Seed gemischt. */
const ce =
  (s: CeSpec) =>
  (rng: Rng): Task => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return causeEffectTask({
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
    })
  }

interface ValSpec {
  key: string
  q: string
  value: number
  unit: string
  kind: 'integer' | 'decimal'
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
      unit: s.unit || undefined,
      value: s.value,
      solution: `${de(s.value)} ${s.unit}`.trim(),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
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
  (): Task =>
    dragDropSortTask({
      question: s.q,
      items: s.inOrder.map((label, i) => ({ label, value: i })),
      correctOrder: s.inOrder.map((_, i) => i),
      solution: s.inOrder.join(' → '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
    })

/** Widget-Aufgaben (meterReadTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

// ─── ph-k10-lb1-amplitude: Amplitude und Periodendauer ────────────────────────

/** Messpunkte einer Schwingung A = 5 cm, T = 8 s, Start in der Ruhelage (jede Sekunde, gerundet). */
const AMP_MARKER_T8 = [
  { x: 0, y: 0 },
  { x: 1, y: 3.5 },
  { x: 2, y: 5 },
  { x: 3, y: 3.5 },
  { x: 4, y: 0 },
  { x: 5, y: -3.5 },
  { x: 6, y: -5 },
  { x: 7, y: -3.5 },
  { x: 8, y: 0 },
  { x: 9, y: 3.5 },
  { x: 10, y: 5 },
  { x: 11, y: 3.5 },
  { x: 12, y: 0 },
]

/** Messpunkte einer Schwingung A = 4 cm, T = 4 s, Start im höchsten Punkt (alle 0,5 s, gerundet). */
const AMP_MARKER_T4_START_TOP = [
  { x: 0, y: 4 },
  { x: 0.5, y: 2.8 },
  { x: 1, y: 0 },
  { x: 1.5, y: -2.8 },
  { x: 2, y: -4 },
  { x: 2.5, y: -2.8 },
  { x: 3, y: 0 },
  { x: 3.5, y: 2.8 },
  { x: 4, y: 4 },
  { x: 4.5, y: 2.8 },
  { x: 5, y: 0 },
  { x: 5.5, y: -2.8 },
  { x: 6, y: -4 },
]

const amplitude: Topic['generate'] = mixedVariants(
  val({
    key: 'a-schaukel-umkehrpunkte',
    q: 'Eine Schaukel pendelt zwischen zwei Umkehrpunkten, die 1,6 m auseinanderliegen. Die Ruhelage liegt genau in der Mitte zwischen ihnen. Wie groß ist die Amplitude? Gib sie in Metern an.',
    value: 0.8,
    unit: 'm',
    kind: 'decimal',
    why: 'Die Amplitude wird von der Ruhelage aus gemessen. Der Abstand zwischen den beiden Umkehrpunkten umfasst zwei Amplituden, also ist A = 1,6 m : 2 = 0,8 m.',
    fw: 'Die Amplitude ist die größte Auslenkung eines Schwingers aus seiner Ruhelage. Sie hat die Einheit einer Länge, zum Beispiel Meter oder Zentimeter.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein Federpendel startet in der Ruhelage und bewegt sich zunächst nach oben (positive y-Richtung). Seine Amplitude beträgt 3 cm, seine Periodendauer 4 s. Trage im y-t-Diagramm die Auslenkung zu den Zeiten t = 0 s, 1 s, 2 s, 3 s und 4 s ein. Waagerechte Achse: Zeit t in s, senkrechte Achse: Auslenkung y in cm.',
      x: 0,
      y: 0,
      points: [
        { x: 0, y: 0 },
        { x: 1, y: 3 },
        { x: 2, y: 0 },
        { x: 3, y: -3 },
        { x: 4, y: 0 },
      ],
      xRange: [0, 5],
      yRange: [-4, 4],
      solution: 'Punkte (0 | 0), (1 | 3), (2 | 0), (3 | −3) und (4 | 0)',
      explanation:
        'Eine Periode dauert 4 s und besteht aus vier gleich langen Vierteln von je 1 s. Nach dem ersten Viertel ist das Pendel im oberen Umkehrpunkt (y = 3 cm), nach dem zweiten wieder in der Ruhelage, nach dem dritten im unteren Umkehrpunkt (y = −3 cm) und nach dem vierten wieder in der Ruhelage.',
      instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: K + 'a-punkte-feder-3cm',
      fachwissen: {
        text: 'Im y-t-Diagramm wird die Auslenkung y gegen die Zeit t aufgetragen. Bei einer ungedämpften Schwingung wiederholt sich die Kurve nach jeder Periodendauer.',
      },
    }),
  (): Task =>
    coordinateClickTask({
      question:
        'Das y-t-Diagramm zeigt Messpunkte einer Pendelschwingung (waagerechte Achse: Zeit t in s, senkrechte Achse: Auslenkung y in cm). Der Körper startet bei t = 0 s in der Ruhelage. Markiere den höchsten und den tiefsten Punkt der ersten Periode.',
      x: 2,
      y: 5,
      points: [
        { x: 2, y: 5 },
        { x: 6, y: -5 },
      ],
      xRange: [0, 12],
      yRange: [-6, 6],
      markers: AMP_MARKER_T8,
      solution: 'Höchster Punkt (2 | 5), tiefster Punkt (6 | −5)',
      explanation:
        'Der höchste Punkt liegt bei t = 2 s mit y = 5 cm, der tiefste bei t = 6 s mit y = −5 cm. Beide haben den Abstand 5 cm von der Zeitachse, das ist die Amplitude. Nach 8 s ist die Periode zu Ende.',
      instruction: 'Tippe den höchsten und den tiefsten Punkt der Kurve an:',
      dedupeKey: K + 'a-lesen-extrema-t8',
      fachwissen: {
        text: 'Die Amplitude kann man im y-t-Diagramm als größte Höhe der Kurve über der Zeitachse ablesen. Die Zeitachse entspricht der Ruhelage des Schwingers.',
      },
    }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein Körper wird im höchsten Punkt losgelassen (t = 0 s) und schwingt. Das y-t-Diagramm zeigt Messpunkte seiner Auslenkung (waagerechte Achse: Zeit t in s, senkrechte Achse: Auslenkung y in cm). Markiere den Punkt, an dem der Körper zum ersten Mal nach dem Start wieder im höchsten Punkt ist.',
      x: 4,
      y: 4,
      xRange: [0, 6],
      yRange: [-5, 5],
      markers: AMP_MARKER_T4_START_TOP,
      solution: 'Punkt (4 | 4)',
      explanation:
        'Nach dem Start im höchsten Punkt (0 | 4) ist der Körper erst bei t = 4 s wieder dort. Eine vollständige Schwingung ist also nach 4 s abgeschlossen, die Periodendauer beträgt T = 4 s.',
      instruction: 'Tippe den gesuchten Punkt der Kurve an:',
      dedupeKey: K + 'a-lesen-periode-t4',
      fachwissen: {
        text: 'Die Periodendauer ist die Zeit für eine vollständige Schwingung. Im y-t-Diagramm ist sie der waagerechte Abstand zwischen zwei Punkten der Kurve mit gleicher Auslenkung und gleicher Bewegungsrichtung.',
      },
    }),
  val({
    key: 'a-zehn-schwingungen',
    q: 'Zur Messung der Periodendauer eines Fadenpendels stoppt Lena die Zeit für 10 vollständige Schwingungen und erhält 14 s. Berechne die Periodendauer einer einzelnen Schwingung.',
    value: 1.4,
    unit: 's',
    kind: 'decimal',
    why: 'Für 10 Schwingungen werden 14 s gebraucht, also dauert eine Schwingung T = 14 s : 10 = 1,4 s.',
    fw: 'Die Periodendauer T ist die Zeit für eine vollständige Schwingung. Misst man die Zeit für mehrere Schwingungen, so teilt man sie durch deren Anzahl.',
  }),
  ms({
    key: 'a-schaukel-ausschwingen',
    q: 'Ein Kind lässt sich auf der Schaukel nach einem Anstoß ausschwingen und schiebt nicht mehr nach. Welche Aussagen über die Schaukelbewegung treffen zu?',
    right: [
      'Die Amplitude wird von Schwingung zu Schwingung kleiner.',
      'Die Periodendauer bleibt dabei nahezu gleich.',
      'Bewegungsenergie wird durch Reibung an die Umgebung abgegeben.',
    ],
    wrong: [
      'Die Periodendauer nimmt im gleichen Maß ab wie die Amplitude.',
      'Die Schaukel schwingt zum Schluss schneller als zu Beginn.',
      'Die Amplitude bleibt gleich, weil die Ruhelage gleich bleibt.',
    ],
    why: 'Reibung und Luftwiderstand entziehen der Schaukel Energie, deshalb wird die Amplitude kleiner (gedämpfte Schwingung). Die Dauer einer Schwingung hängt vom Aufbau der Schaukel ab und ändert sich dabei kaum.',
    fw: 'Reibung und Luftwiderstand entziehen einem frei schwingenden Körper Energie; man spricht von einer gedämpften Schwingung. Ohne neuen Anstoß kommt die Schwingung irgendwann zur Ruhe.',
  }),
  pm({
    key: 'a-diagrammgroessen',
    q: 'Ein y-t-Diagramm zeigt die Auslenkung y eines Schwingers in Abhängigkeit von der Zeit t. Ordne jede Angabe zum Diagramm der passenden Größe zu.',
    pairs: [
      ['Höhe eines Maximums über der Zeitachse', 'Amplitude'],
      ['Zeit zwischen zwei aufeinanderfolgenden Maxima', 'Periodendauer'],
      ['Zeitachse (Auslenkung y = 0)', 'Ruhelage'],
      ['Abstand eines Maximums vom nächsten Minimum', 'doppelte Amplitude'],
    ],
    why: 'Senkrechte Abstände im y-t-Diagramm beschreiben Auslenkungen: vom Maximum bis zur Zeitachse ist es eine Amplitude, vom Maximum bis zum Minimum sind es zwei. Waagerechte Abstände beschreiben Zeiten: zwischen zwei Maxima liegt eine Periodendauer.',
    fw: 'Im y-t-Diagramm liest man die Auslenkung in senkrechter Richtung und die Zeit in waagerechter Richtung ab. Größen, die eine Zeit beschreiben, findet man deshalb als waagerechte Abstände, Größen der Auslenkung als senkrechte.',
  }),
  val({
    key: 'a-sensor-maxima',
    q: 'Ein Bewegungssensor registriert die Maxima der Auslenkung eines Federpendels bei den Zeiten 0,3 s, 1,5 s, 2,7 s und 3,9 s. Wie groß ist die Periodendauer?',
    value: 1.2,
    unit: 's',
    kind: 'decimal',
    why: 'Zwischen zwei aufeinanderfolgenden Maxima liegt genau eine Periode: 1,5 s − 0,3 s = 1,2 s. Dieselbe Differenz ergibt sich auch bei 2,7 s − 1,5 s und 3,9 s − 2,7 s.',
    fw: 'Die Periodendauer ist der zeitliche Abstand zwischen zwei gleichen Zuständen der Schwingung, zum Beispiel zwischen zwei aufeinanderfolgenden Maxima. Sie wird in Sekunden angegeben.',
  }),
  srt({
    key: 'a-reihenfolge-periode',
    q: 'Ein Fadenpendel wird nach rechts ausgelenkt und dann losgelassen. Ordne die Stationen einer vollständigen Schwingung in der Reihenfolge, in der der Körper sie durchläuft. Beginne mit dem Start.',
    inOrder: [
      'rechter Umkehrpunkt (Start)',
      'Ruhelage, Körper bewegt sich nach links',
      'linker Umkehrpunkt',
      'Ruhelage, Körper bewegt sich nach rechts',
      'rechter Umkehrpunkt (Ende der Periode)',
    ],
    why: 'Der Körper fällt vom rechten Umkehrpunkt zur Ruhelage, schwingt weiter zum linken Umkehrpunkt und kehrt um. Er durchläuft die Ruhelage nun in die Gegenrichtung und erreicht wieder den rechten Umkehrpunkt: Damit ist eine Periode vollständig.',
    fw: 'Eine vollständige Schwingung ist erst beendet, wenn der Körper wieder im selben Zustand ist wie am Anfang, also mit gleicher Lage und gleicher Bewegungsrichtung. Die Ruhelage wird dabei zweimal durchlaufen, aber jeweils in eine andere Richtung.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Ein Pendel mit einer großen Pappscheibe als Bremse wird mit der Amplitude 16 cm gestartet. Mit jeder vollständigen Schwingung halbiert sich die Amplitude. Stelle die Amplitude zu Beginn und nach 1, 2 und 3 vollständigen Schwingungen im Säulendiagramm dar.',
      categories: ['Start', 'nach 1', 'nach 2', 'nach 3'],
      data: [16, 8, 4, 2],
      yMax: 16,
      step: 2,
      yLabel: 'Amplitude in cm',
      solution: '16 cm, 8 cm, 4 cm, 2 cm',
      explanation:
        'Jede Schwingung halbiert die Amplitude: 16 cm, dann 8 cm, 4 cm und schließlich 2 cm. Die Säulen werden von links nach rechts immer niedriger; die Periodendauer ändert sich dabei kaum.',
      dedupeKey: K + 'a-saeulen-daempfung',
    }),
    fachwissen: {
      text: 'Bei einer gedämpften Schwingung nimmt die Amplitude von Schwingung zu Schwingung ab. Wie schnell das geschieht, hängt von der Stärke der Reibung ab.',
    },
  }),
  val({
    key: 'a-umkehrpunkte-zeit',
    q: 'Ein Pendelkörper braucht für den Weg vom linken zum rechten Umkehrpunkt 0,8 s. Wie groß ist die Periodendauer?',
    value: 1.6,
    unit: 's',
    kind: 'decimal',
    why: 'Der Weg von einem Umkehrpunkt zum anderen ist nur eine halbe Schwingung. Für die ganze Schwingung braucht der Körper den doppelten Zeitraum: T = 2 · 0,8 s = 1,6 s.',
    fw: 'Eine vollständige Schwingung führt vom Ausgangszustand wieder zum selben Zustand zurück, also hin und wieder zurück. Die Zeit für diesen ganzen Weg ist die Periodendauer.',
  }),
  val({
    key: 'a-feder-extremlagen',
    q: 'Ein Körper hängt an einer Schraubenfeder. In der Ruhelage ist er 30 cm von der Decke entfernt. Beim Schwingen liegt sein tiefster Punkt 38 cm und sein höchster Punkt 22 cm unter der Decke. Welche Amplitude hat die Schwingung? Gib sie in Zentimetern an.',
    value: 8,
    unit: 'cm',
    kind: 'integer',
    why: 'Vom tiefsten zum höchsten Punkt sind es 38 cm − 22 cm = 16 cm, also zwei Amplituden. Auch einzeln gemessen von der Ruhelage aus ergibt sich 38 cm − 30 cm = 8 cm bzw. 30 cm − 22 cm = 8 cm.',
    fw: 'Die Amplitude ist die größte Auslenkung eines Schwingers aus seiner Ruhelage. Bei einer symmetrischen Schwingung ist sie nach oben und nach unten gleich groß.',
  }),
  mc({
    key: 'a-geschwindigkeit-ruhelage',
    q: 'Ein Fadenpendel schwingt hin und her. An welcher Stelle seiner Bahn hat der Pendelkörper die größte Geschwindigkeit?',
    right: 'Beim Durchgang durch die Ruhelage, also durch die tiefste Stelle der Bahn.',
    wrong: [
      'In den Umkehrpunkten, weil dort die rücktreibende Kraft am größten ist.',
      'Auf halber Strecke zwischen Ruhelage und Umkehrpunkt, weil er dort am meisten Schwung hat.',
      'Überall gleich, weil die Periodendauer immer gleich bleibt.',
    ],
    why: 'In den Umkehrpunkten kehrt sich die Bewegungsrichtung um, dort ist die Geschwindigkeit kurz null. In der Ruhelage ist die gesamte Höhenenergie in Bewegungsenergie umgewandelt, deshalb ist der Körper dort am schnellsten.',
    fw: 'Die Bewegungsenergie eines Pendelkörpers und seine Höhenenergie wandeln sich während der Schwingung ständig ineinander um. Ohne Reibung bleibt die Summe beider Energien konstant.',
  }),
  mc({
    key: 'a-mehrfachmessung',
    q: 'Warum stoppt man bei der Messung der Periodendauer meist die Zeit für 10 oder 20 Schwingungen und nicht nur für eine einzige?',
    right: 'Der Fehler beim Starten und Stoppen von Hand verteilt sich auf viele Schwingungen und fällt für eine Periode kaum noch ins Gewicht.',
    wrong: [
      'Die Periodendauer eines Pendels ändert sich in den ersten Schwingungen noch, deshalb muss man mitteln.',
      'Eine Stoppuhr kann Zeiten unter etwa einer Sekunde grundsätzlich nicht messen.',
      'Die Amplitude bleibt nur bei einer ganzen Messreihe von 10 Schwingungen konstant.',
    ],
    why: 'Die Reaktionszeit beim Drücken der Stoppuhr beträgt etwa 0,2 s. Bei einer einzelnen Periode von 1 s wäre das ein großer Fehler, bei 10 Perioden (10 s) verteilt er sich und der Fehler der Einzelperiode sinkt auf etwa ein Zehntel.',
    fw: 'Beim Messen der Periodendauer wird die Zeit mit einer Stoppuhr von Hand gestartet und gestoppt. Dabei kommt zur Anzeige der Stoppuhr die Reaktionszeit des Menschen hinzu, sie beträgt etwa 0,2 s.',
  }),
)

// ─── ph-k10-lb1-frequenz: Frequenz f = 1/T ────────────────────────────────────

const frequenz: Topic['generate'] = mixedVariants(
  val({
    key: 'f-stimmgabel-t',
    q: 'Eine Stimmgabel schwingt mit der Frequenz 440 Hz (Kammerton a′). Berechne die Periodendauer und gib sie in Millisekunden an (1 ms = 0,001 s). Runde auf zwei Nachkommastellen.',
    value: 2.27,
    unit: 'ms',
    kind: 'decimal',
    eps: 0.03,
    why: 'T = 1 / f = 1 / 440 Hz ≈ 0,00227 s. Das sind etwa 2,27 ms, denn 1 s entspricht 1000 ms.',
    fw: 'Frequenz und Periodendauer sind Kehrwerte voneinander: f = 1/T und T = 1/f. Die Einheit der Frequenz ist 1 Hz = 1/s, ein Hertz entspricht also einer Schwingung pro Sekunde.',
  }),
  val({
    key: 'f-herzschlag-90',
    q: 'Im Ruhezustand schlägt das Herz von Jonas 90-mal in einer Minute. Berechne die Frequenz des Herzschlags in Hertz.',
    value: 1.5,
    unit: 'Hz',
    kind: 'decimal',
    why: 'Eine Minute hat 60 s, also ist f = 90 : 60 s = 1,5 Schläge pro Sekunde = 1,5 Hz. Die Periodendauer beträgt dann T = 1 / 1,5 Hz ≈ 0,67 s.',
    fw: 'Die Frequenz gibt an, wie viele Schwingungen oder Perioden pro Sekunde ablaufen. Werden die Schwingungen pro Minute gezählt, muss man zuerst auf Sekunden umrechnen.',
  }),
  val({
    key: 'f-wippe-18',
    q: 'Beim Spielen auf einer Wippe zählt Mia 18 vollständige Auf-und-ab-Bewegungen in 30 s. Berechne die Frequenz der Wippbewegung.',
    value: 0.6,
    unit: 'Hz',
    kind: 'decimal',
    why: 'f = Anzahl : Zeit = 18 : 30 s = 0,6 Hz. Eine Bewegung dauert demnach T = 1 / 0,6 Hz ≈ 1,7 s.',
    fw: 'Die Frequenz ist der Quotient aus der Anzahl der Schwingungen und der dafür gebrauchten Zeit: f = n / t. Sie wird in Hertz angegeben.',
  }),
  val({
    key: 'f-ultraschall-40khz',
    q: 'Der Ultraschallsensor einer Einparkhilfe schwingt mit der Frequenz 40 kHz (1 kHz = 1000 Hz). Berechne die Periodendauer in Mikrosekunden (1 µs = 0,000001 s).',
    value: 25,
    unit: 'µs',
    kind: 'integer',
    why: '40 kHz sind 40 000 Hz. Damit ist T = 1 / 40 000 Hz = 0,000025 s = 25 µs.',
    fw: 'Bei hohen Frequenzen verwendet man Vorsätze: 1 kHz = 1000 Hz. Die zugehörigen Periodendauern sind sehr kurz und werden in Millisekunden (0,001 s) oder Mikrosekunden (0,000001 s) angegeben.',
  }),
  val({
    key: 'f-muecke-fluegel',
    q: 'Eine Mücke schlägt in 20 s insgesamt 12 000-mal mit den Flügeln. Berechne die Frequenz des Flügelschlags.',
    value: 600,
    unit: 'Hz',
    kind: 'integer',
    why: 'f = 12 000 : 20 s = 600 Schläge pro Sekunde = 600 Hz. Das entspricht einer Periodendauer von etwa 1,7 ms.',
    fw: 'Die Frequenz gibt die Zahl der Schwingungen pro Sekunde an. Man erhält sie, indem man die gezählte Anzahl durch die Zeit teilt.',
  }),
  val({
    key: 'f-saite-anzahl',
    q: 'Eine Gitarrensaite schwingt mit der Frequenz 250 Hz. Wie viele vollständige Schwingungen führt sie in 0,4 s aus?',
    value: 100,
    unit: '',
    kind: 'integer',
    why: 'Bei f = 250 Hz sind es 250 Schwingungen pro Sekunde. In 0,4 s sind das n = f · t = 250 / s · 0,4 s = 100 Schwingungen.',
    fw: 'Die Frequenz f gibt die Schwingungen pro Sekunde an. In der Zeit t führt ein Schwinger deshalb n = f · t vollständige Schwingungen aus.',
  }),
  srt({
    key: 'f-sort-frequenzen',
    q: 'Ordne die folgenden schwingenden Systeme nach ihrer Frequenz. Beginne mit der kleinsten Frequenz.',
    inOrder: [
      'Pendel mit T = 2,0 s',
      'Ruhepuls mit 72 Schlägen pro Minute',
      'Gitarrensaite (tiefes E) mit f = 82 Hz',
      'Lautsprechermembran mit T = 0,50 ms',
      'Hundepfeife mit f = 25 kHz',
    ],
    why: 'Umgerechnet ergeben sich 0,5 Hz (Pendel), 1,2 Hz (Puls: 72 : 60), 82 Hz (Saite), 2000 Hz (Membran: 1 / 0,0005 s) und 25 000 Hz (Hundepfeife). Je kürzer die Periodendauer, desto größer die Frequenz.',
    fw: 'Zum Vergleichen rechnet man alle Angaben auf dieselbe Größe um, hier auf die Frequenz in Hertz. Eine Periodendauer wird dazu in Sekunden angegeben und mit f = 1/T umgerechnet.',
  }),
  mc({
    key: 'f-saite-gespannt',
    q: 'Ein Gitarrist spannt eine Saite stärker, sodass sie doppelt so viele Schwingungen pro Sekunde ausführt. Wie ändert sich ihre Periodendauer?',
    right: 'Sie wird halb so groß, weil Frequenz und Periodendauer Kehrwerte sind.',
    wrong: [
      'Sie verdoppelt sich, weil mehr Schwingungen pro Sekunde mehr Zeit brauchen.',
      'Sie bleibt gleich, weil die Spannung nur die Lautstärke verändert.',
      'Sie wird viermal so groß, weil die Frequenz quadratisch eingeht.',
    ],
    why: 'Aus f = 1/T folgt: Wird f doppelt so groß, so wird T halb so groß. Mit doppelt so vielen Schwingungen pro Sekunde braucht jede einzelne nur die halbe Zeit.',
    fw: 'Frequenz f und Periodendauer T sind über die Gleichung f = 1/T miteinander verknüpft. Die Frequenz wird in Hertz (1 Hz = 1/s), die Periodendauer in Sekunden angegeben.',
  }),
  mc({
    key: 'f-t-08-frage',
    q: 'Ein Pendel hat die Periodendauer 0,8 s. Welche Aussage über seine Frequenz ist richtig?',
    right: 'Sie beträgt 1,25 Hz, weil die Frequenz der Kehrwert der Periodendauer ist.',
    wrong: [
      'Sie beträgt 0,8 Hz, weil Frequenz und Periodendauer denselben Zahlenwert haben.',
      'Sie beträgt 12,5 Hz, weil man 10 durch 0,8 teilen muss.',
      'Sie beträgt 0,2 Hz, weil sich f und T zu 1 ergänzen.',
    ],
    why: 'f = 1 / T = 1 / 0,8 s = 1,25 Hz. Das Pendel führt also 1,25 Schwingungen pro Sekunde aus; der Zahlenwert von f ist nur dann gleich dem von T, wenn T = 1 s ist.',
    fw: 'Zwischen Frequenz und Periodendauer gilt f = 1/T. Die Periodendauer wird in Sekunden eingesetzt, die Frequenz ergibt sich in Hertz.',
  }),
  ms({
    key: 'f-gleichwertige-angaben',
    q: 'Eine Schwingung hat die Frequenz 2,5 Hz. Welche Angaben beschreiben dieselbe Schwingung?',
    right: [
      'Die Periodendauer beträgt 0,4 s.',
      'Sie führt 150 Schwingungen in einer Minute aus.',
      'Sie führt 5 Schwingungen in 2 s aus.',
    ],
    wrong: [
      'Die Periodendauer beträgt 2,5 s.',
      'Sie führt 25 Schwingungen in 20 s aus.',
      'Die Periodendauer beträgt 0,25 s.',
    ],
    why: 'T = 1 / 2,5 Hz = 0,4 s. In einer Minute sind es 2,5 · 60 = 150 Schwingungen, in 2 s sind es 2,5 · 2 = 5. 25 Schwingungen in 20 s ergeben nur 1,25 Hz, und T = 2,5 s bzw. 0,25 s gehören zu 0,4 Hz bzw. 4 Hz.',
    fw: 'Dieselbe Schwingung kann man mit Frequenz, Periodendauer oder der Zahl der Schwingungen in einer bestimmten Zeit angeben. Man prüft jede Angabe, indem man sie in eine gemeinsame Größe umrechnet.',
  }),
  pm({
    key: 'f-paare-t-zu-f',
    q: 'Ordne jeder Periodendauer die passende Frequenz zu.',
    pairs: [
      ['T = 0,04 s', 'f = 25 Hz'],
      ['T = 20 ms', 'f = 50 Hz'],
      ['T = 0,008 s', 'f = 125 Hz'],
      ['T = 0,2 ms', 'f = 5 kHz'],
    ],
    why: 'Mit f = 1/T ergibt sich 1 / 0,04 s = 25 Hz, 1 / 0,020 s = 50 Hz, 1 / 0,008 s = 125 Hz und 1 / 0,0002 s = 5000 Hz = 5 kHz. Eine Millisekunde ist 0,001 s.',
    fw: 'Eine Periodendauer in Millisekunden rechnet man mit 1 ms = 0,001 s in Sekunden um, bevor man den Kehrwert bildet. Frequenzen ab 1000 Hz werden gern in Kilohertz angegeben.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Vier Schwinger haben die Frequenzen 50 Hz, 100 Hz, 200 Hz und 250 Hz. Berechne jeweils die Periodendauer in Millisekunden (1 ms = 0,001 s) und stelle sie im Säulendiagramm dar.',
      categories: ['50 Hz', '100 Hz', '200 Hz', '250 Hz'],
      data: [20, 10, 5, 4],
      yMax: 20,
      step: 1,
      yLabel: 'Periodendauer in ms',
      solution: '20 ms, 10 ms, 5 ms, 4 ms',
      explanation:
        'T = 1/f ergibt 1/50 s = 20 ms, 1/100 s = 10 ms, 1/200 s = 5 ms und 1/250 s = 4 ms. Je größer die Frequenz, desto niedriger die Säule: Eine verdoppelte Frequenz halbiert die Periodendauer.',
      dedupeKey: K + 'f-saeulen-t-aus-f',
    }),
    fachwissen: {
      text: 'Zur Frequenz f gehört die Periodendauer T = 1/f. Eine Millisekunde ist ein Tausendstel einer Sekunde.',
    },
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein Pendel startet in der Ruhelage und bewegt sich zunächst in positive y-Richtung. Seine Frequenz beträgt 0,125 Hz, seine Amplitude 2 cm. Trage im y-t-Diagramm die Auslenkung zu den Zeiten t = 0 s, 2 s, 4 s, 6 s und 8 s ein. Waagerechte Achse: Zeit t in s, senkrechte Achse: Auslenkung y in cm.',
      x: 0,
      y: 0,
      points: [
        { x: 0, y: 0 },
        { x: 2, y: 2 },
        { x: 4, y: 0 },
        { x: 6, y: -2 },
        { x: 8, y: 0 },
      ],
      xRange: [0, 9],
      yRange: [-3, 3],
      solution: 'Punkte (0 | 0), (2 | 2), (4 | 0), (6 | −2) und (8 | 0)',
      explanation:
        'Aus f = 0,125 Hz folgt T = 1 / 0,125 Hz = 8 s. Ein Viertel der Periode dauert 2 s: Bei t = 2 s ist das Pendel im oberen Umkehrpunkt (y = 2 cm), bei 4 s in der Ruhelage, bei 6 s im unteren Umkehrpunkt (y = −2 cm) und bei 8 s wieder in der Ruhelage.',
      instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: K + 'f-punkte-aus-frequenz',
      fachwissen: {
        text: 'Aus der Frequenz erhält man die Periodendauer mit T = 1/f. Eine Periode lässt sich in vier gleich lange Viertel teilen, in denen das Pendel abwechselnd Umkehrpunkt und Ruhelage erreicht.',
      },
    }),
)

// ─── ph-k10-lb1-pendel: Fadenpendel ───────────────────────────────────────────

/** T² gegen l: T² = 4π²/g · l ≈ 4,0 s²/m · l (g = 9,81 m/s²). */
const pendelT2Scene: CoordinateScene = {
  xRange: [0, 4],
  yRange: [0, 16],
  snap: 'integer',
  objects: [{ id: 't2-l-gerade', kind: 'line', x1: 0, y1: 0, x2: 4, y2: 16 }],
}

const pendel: Topic['generate'] = mixedVariants(
  val({
    key: 'p-kronleuchter',
    q: 'Ein Kronleuchter hängt an einer 6,0 m langen Kette von der Decke einer Halle und schwingt als Fadenpendel mit kleiner Amplitude. Berechne seine Periodendauer. Verwende g = 9,81 m/s².',
    value: 4.91,
    unit: 's',
    kind: 'decimal',
    eps: 0.02,
    why: 'T = 2π · √(l / g) = 2π · √(6,0 m / 9,81 m/s²) = 2π · 0,782 s ≈ 4,91 s.',
    fw: 'Für ein Fadenpendel gilt T = 2π · √(l/g), solange die Auslenkung klein bleibt (Winkel unter etwa 10°). Dabei ist l die Pendellänge und g die Fallbeschleunigung.',
  }),
  val({
    key: 'p-sekundenpendel',
    q: 'Bei einem Sekundenpendel (kleine Amplitude) dauert der Weg von einem Umkehrpunkt zum anderen genau 1,0 s. Berechne die Länge dieses Pendels in Metern. Verwende g = 9,81 m/s².',
    value: 0.99,
    unit: 'm',
    kind: 'decimal',
    eps: 0.01,
    why: 'Der Weg von Umkehrpunkt zu Umkehrpunkt ist eine halbe Schwingung, also ist T = 2,0 s. Aus T = 2π · √(l/g) folgt l = g · T² / (4π²) = 9,81 m/s² · 4,0 s² / 39,48 ≈ 0,99 m.',
    fw: 'Löst man T = 2π · √(l/g) nach der Länge auf, so erhält man l = g · T² / (4π²). Eine Periode umfasst Hin- und Rückweg.',
  }),
  val({
    key: 'p-mond-1m',
    q: 'Ein Fadenpendel der Länge 1,00 m schwingt auf dem Mond, wo die Fallbeschleunigung g = 1,62 m/s² beträgt. Berechne die Periodendauer bei kleiner Amplitude.',
    value: 4.94,
    unit: 's',
    kind: 'decimal',
    eps: 0.02,
    why: 'T = 2π · √(l / g) = 2π · √(1,00 m / 1,62 m/s²) = 2π · 0,786 s ≈ 4,94 s. Auf der Erde wären es nur etwa 2,01 s.',
    fw: 'Die Fallbeschleunigung g hängt vom Ort ab. Sie geht in die Formel T = 2π · √(l/g) für das Fadenpendel ein.',
  }),
  val({
    key: 'p-g-bestimmen',
    q: 'Bei einem Versuch misst eine Schülergruppe an einem Fadenpendel der Länge 0,80 m für 10 Schwingungen (kleine Amplitude) die Zeit 18,0 s. Berechne daraus die Fallbeschleunigung g in m/s².',
    value: 9.75,
    unit: 'm/s²',
    kind: 'decimal',
    eps: 0.06,
    why: 'Eine Schwingung dauert T = 18,0 s : 10 = 1,80 s. Aus T = 2π · √(l/g) folgt g = 4π² · l / T² = 39,48 · 0,80 m / (1,80 s)² ≈ 9,75 m/s².',
    fw: 'Mit einem Fadenpendel lässt sich die Fallbeschleunigung messen. Man misst die Länge und die Periodendauer und löst T = 2π · √(l/g) nach g auf.',
  }),
  val({
    key: 'p-foucault',
    q: 'Im Pariser Panthéon hing 1851 ein Foucault-Pendel mit einer 67 m langen Aufhängung. Berechne seine Periodendauer bei kleiner Amplitude. Verwende g = 9,81 m/s².',
    value: 16.4,
    unit: 's',
    kind: 'decimal',
    eps: 0.05,
    why: 'T = 2π · √(67 m / 9,81 m/s²) = 2π · 2,61 s ≈ 16,4 s. Ein so langes Pendel schwingt sehr langsam.',
    fw: 'Die Rechnung mit T = 2π · √(l/g) gilt für kleine Auslenkwinkel (unter etwa 10°). Bei sehr langen Pendeln entspricht ein kleiner Winkel schon einer Auslenkung von mehreren Metern.',
  }),
  val({
    key: 'p-schaukel-laenge',
    q: 'Eine Schaukel mit kleiner Amplitude lässt sich als Fadenpendel auffassen. Sie schwingt mit der Periodendauer 3,0 s. Welche Pendellänge (von der Aufhängung bis zum Schwerpunkt) hat sie? Verwende g = 9,81 m/s².',
    value: 2.24,
    unit: 'm',
    kind: 'decimal',
    eps: 0.02,
    why: 'Aus T = 2π · √(l/g) folgt l = g · T² / (4π²) = 9,81 m/s² · 9,0 s² / 39,48 ≈ 2,24 m.',
    fw: 'Eine Schaukel mit kleiner Amplitude verhält sich wie ein Fadenpendel. Für die Länge gilt l = g · T² / (4π²), wenn T bekannt ist.',
  }),
  val({
    key: 'p-kuckucksuhr-pro-minute',
    q: 'Bei einer Kuckucksuhr schwingt ein Pendel der Länge 0,25 m mit kleiner Amplitude. Wie viele vollständige Schwingungen führt es etwa in einer Minute aus? Verwende g = 9,81 m/s² und runde auf eine ganze Zahl.',
    value: 60,
    unit: '',
    kind: 'integer',
    why: 'T = 2π · √(0,25 m / 9,81 m/s²) ≈ 1,003 s. In 60 s sind das 60 s : 1,003 s ≈ 59,8, gerundet 60 Schwingungen.',
    fw: 'Aus der Pendellänge erhält man die Periodendauer T = 2π · √(l/g). Die Zahl der Schwingungen in einer Zeit t ist dann t / T.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Vier Fadenpendel mit den Längen 0,25 m, 1,00 m, 2,25 m und 4,00 m schwingen mit kleiner Amplitude. Berechne ihre Periodendauern (g = 9,81 m/s²) und stelle sie, gerundet auf halbe Sekunden, im Säulendiagramm dar.',
      categories: ['l = 0,25 m', 'l = 1,00 m', 'l = 2,25 m', 'l = 4,00 m'],
      data: [1, 2, 3, 4],
      yMax: 5,
      step: 0.5,
      yLabel: 'Periodendauer in s',
      solution: 'etwa 1,0 s, 2,0 s, 3,0 s und 4,0 s',
      explanation:
        'T = 2π · √(l/g) liefert 1,003 s, 2,006 s, 3,009 s und 4,012 s; gerundet auf halbe Sekunden sind das 1,0 s, 2,0 s, 3,0 s und 4,0 s. Vierfache Länge bedeutet doppelte Periodendauer, neunfache Länge dreifache Periodendauer.',
      dedupeKey: K + 'p-saeulen-t-laenge',
    }),
    fachwissen: {
      text: 'Die Periodendauer eines Fadenpendels berechnet man mit T = 2π · √(l/g), solange die Auslenkung klein bleibt (Winkel unter etwa 10°). Dabei ist l die Pendellänge und g die Fallbeschleunigung.',
    },
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Für Fadenpendel mit kleiner Amplitude (g = 9,81 m/s²) soll das Quadrat der Periodendauer, T², in Abhängigkeit von der Pendellänge l dargestellt werden. Berechne T² für l = 4 m und zeichne die Gerade, die für Längen von 0 m bis 4 m gilt. Waagerechte Achse: Länge l in m, senkrechte Achse: T² in s² (die Punkte rasten auf ganzzahligen Werten ein, runde T² auf eine ganze Zahl).',
      solutionScene: pendelT2Scene,
      solution: 'Gerade durch (0 | 0) und (4 | 16)',
      explanation:
        'T² = 4π²/g · l = 39,48 / 9,81 s²/m · l ≈ 4,0 s²/m · l. Für l = 4 m ergibt sich T² ≈ 16,1 s², gerundet 16 s². Die Gerade verläuft durch (0 | 0) und (4 | 16), denn für l = 0 m ist auch T² = 0 s².',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: K + 'p-gerade-t2-l',
    fachwissen: {
      text: 'Quadriert man beide Seiten von T = 2π · √(l/g), so erhält man T² = 4π²/g · l. Die Periodendauer T wird in s, die Länge l in m und g in m/s² eingesetzt.',
    },
  }),
  ce({
    key: 'p-faktoren-laenge',
    q: 'Die Länge eines Fadenpendels wird geändert, alles andere bleibt gleich. Ordne jeder Änderung die Wirkung auf die Periodendauer zu.',
    pairs: [
      ['Pendellänge vervierfachen', 'Periodendauer wird doppelt so groß'],
      ['Pendellänge auf ein Viertel verkürzen', 'Periodendauer halbiert sich'],
      ['Pendellänge neunmal so groß machen', 'Periodendauer wird dreimal so groß'],
      ['Pendellänge auf ein Neuntel verkürzen', 'Periodendauer sinkt auf ein Drittel'],
    ],
    why: 'Da T proportional zu √l ist, wirkt die Länge nur mit ihrer Wurzel: √4 = 2, √(1/4) = 1/2, √9 = 3 und √(1/9) = 1/3. Das Faktorverhältnis der Längen wird also „gewurzelt“.',
    fw: 'Für das Fadenpendel gilt bei kleiner Auslenkung T = 2π · √(l/g). Zum Vergleich setzt man die geänderte Länge in die Formel ein und bildet das Verhältnis der Periodendauern.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  ms({
    key: 'p-t-groesser',
    q: 'Ein Fadenpendel schwingt mit kleiner Amplitude. Bei welchen Änderungen wird seine Periodendauer größer?',
    right: ['Der Faden wird verlängert.', 'Das Pendel wird auf dem Mond aufgebaut.'],
    wrong: [
      'Der Pendelkörper wird durch einen schwereren ersetzt.',
      'Das Pendel wird etwas weiter ausgelenkt (weiterhin kleiner Winkel).',
      'Der Faden wird verkürzt.',
    ],
    why: 'T = 2π · √(l/g) wird mit größerem l und mit kleinerem g größer; auf dem Mond ist g kleiner. Die Masse und eine kleine Amplitude kommen in der Formel nicht vor, ein kürzerer Faden verkleinert T.',
    fw: 'Für die Periodendauer eines Fadenpendels mit kleiner Auslenkung gilt die Formel T = 2π · √(l/g). Man prüft jede Änderung, indem man ihre Auswirkung auf die Größen in dieser Formel betrachtet.',
  }),
  srt({
    key: 'p-sort-himmelskoerper',
    q: 'Ein Fadenpendel der Länge 1,00 m schwingt mit kleiner Amplitude nacheinander auf vier Himmelskörpern. Ordne sie nach der Periodendauer, beginnend mit der größten.',
    inOrder: [
      'Mond (g = 1,62 m/s²)',
      'Mars (g = 3,71 m/s²)',
      'Erde (g = 9,81 m/s²)',
      'Jupiter (g = 24,8 m/s²)',
    ],
    why: 'Die Periodendauer T = 2π · √(l/g) ist umso größer, je kleiner g ist. Es ergeben sich etwa 4,94 s (Mond), 3,26 s (Mars), 2,01 s (Erde) und 1,26 s (Jupiter).',
    fw: 'Die Periodendauer eines Fadenpendels mit kleiner Auslenkung berechnet man mit T = 2π · √(l/g). Die Fallbeschleunigung g ist von Himmelskörper zu Himmelskörper verschieden.',
  }),
  mc({
    key: 'p-standuhr-nachstellen',
    q: 'Eine Pendeluhr geht jeden Tag einige Minuten nach, ihr Pendel braucht also für eine Schwingung etwas zu lange. Wie kann man die Uhr nachstellen?',
    right: 'Das Pendel verkürzen, indem man die Pendellinse am Stab ein Stück nach oben schiebt.',
    wrong: [
      'Das Pendel verlängern, indem man die Pendellinse am Stab ein Stück nach unten schiebt.',
      'Eine schwerere Pendellinse anbringen, damit das Pendel schneller nach unten fällt.',
      'Das Pendel weiter auslenken, damit es den Weg schneller zurücklegt.',
    ],
    why: 'Eine kürzere Pendellänge verkleinert die Periodendauer. Eine schwerere Linse oder eine größere (noch kleine) Amplitude ändern T praktisch nicht, eine Verlängerung würde die Uhr noch langsamer machen.',
    fw: 'Bei einer Pendeluhr bestimmt die Periodendauer des Pendels den Gang des Uhrwerks. Für sie gilt bei kleinem Ausschlag T = 2π · √(l/g).',
  }),
  mc({
    key: 'p-zwei-massen',
    q: 'Zwei gleich lange Fäden tragen eine Stahlkugel (200 g) und eine Holzkugel (50 g). Beide Pendel werden gleich weit ausgelenkt (kleiner Winkel) und gleichzeitig losgelassen. Was beobachtet man?',
    right: 'Beide Pendel schwingen im Gleichtakt, weil die Masse in der Formel für die Periodendauer nicht vorkommt.',
    wrong: [
      'Das schwerere Pendel schwingt langsamer, weil es mehr Masse bewegen muss.',
      'Das schwerere Pendel schwingt schneller, weil die Anziehungskraft auf es größer ist.',
      'Das leichtere Pendel kommt zur Ruhe, weil es weniger Energie speichert.',
    ],
    why: 'Eine größere Masse wird zwar stärker angezogen, ist aber auch träger; beide Effekte gleichen sich aus. Deshalb ist T bei gleicher Länge und gleichem g für beide Kugeln gleich.',
    fw: 'Für das Fadenpendel mit kleiner Auslenkung gilt T = 2π · √(l/g). Die Gewichtskraft eines Körpers ist F = m · g; die Trägheit eines Körpers wächst mit seiner Masse.',
  }),
  mc({
    key: 'p-laenge-messen',
    q: 'Beim Aufbau eines Fadenpendels (Kugel an dünnem Faden) wird die Pendellänge l bestimmt. Welche Strecke ist mit l gemeint?',
    right: 'Der Abstand vom Aufhängepunkt bis zum Mittelpunkt der Kugel.',
    wrong: [
      'Die Länge des Fadens allein, ohne die Kugel.',
      'Der Abstand vom Aufhängepunkt bis zur Unterkante der Kugel.',
      'Der Weg, den die Kugel während einer Periode zurücklegt.',
    ],
    why: 'In der Formel steht die Länge bis zum Schwerpunkt des Pendelkörpers, bei einer Kugel also bis zu ihrem Mittelpunkt. Misst man nur den Faden, wird l zu klein, und der berechnete Wert von T weicht vom gemessenen ab.',
    fw: 'Das Fadenpendel ist ein Modell mit masselosem, nicht dehnbarem Faden. Die Formel T = 2π · √(l/g) gilt nur für kleine Auslenkwinkel, und die Länge l muss so gemessen werden, wie es dieses Modell vorsieht.',
  }),
  mc({
    key: 'p-kleinwinkel',
    q: 'Für einen Versuch hängt eine Kugel an einem 1,00 m langen Faden. Die Periodendauer soll mit der Formel für das Fadenpendel vorhergesagt und dann gemessen werden. Wie weit darf man die Kugel am Anfang seitlich aus der Ruhelage ziehen, damit die Formel gut stimmt?',
    right: 'Nur wenige Zentimeter, etwa 8 cm, das entspricht einem Winkel von rund 5°.',
    wrong: [
      'Etwa 60 cm, denn bei größerer Auslenkung lässt sich die Zeit genauer stoppen.',
      'Etwa 1 m, sodass der Faden zu Beginn waagerecht liegt und die Kugel am meisten Schwung bekommt.',
      'Beliebig weit, wenn die Kugel dafür entsprechend schwerer gewählt wird.',
    ],
    why: 'Die Formel T = 2π · √(l/g) setzt kleine Auslenkwinkel voraus (unter etwa 10°). Bei 8 cm Auslenkung ist der Winkel rund 5°. Bei 60 cm sind es etwa 37°, bei waagerechtem Faden 90°: Dann ist die gemessene Periodendauer merklich größer als die berechnete.',
    fw: 'Die Formel T = 2π · √(l/g) ist eine Näherung für das Fadenpendel. Wie gut sie die gemessene Periodendauer trifft, hängt vom Auslenkwinkel ab, den man aus Fadenlänge und seitlicher Auslenkung erhält (sin α = Auslenkung : Fadenlänge).',
  }),
)

// ─── ph-k10-lb1-feder: Federschwinger ─────────────────────────────────────────

/** F-s-Kennlinie einer Feder mit D = 40 N/m = 0,4 N/cm. */
const federKennlinieScene: CoordinateScene = {
  xRange: [0, 12],
  yRange: [0, 6],
  snap: 'integer',
  objects: [{ id: 'f-s-gerade', kind: 'line', x1: 0, y1: 0, x2: 10, y2: 4 }],
}

const feder: Topic['generate'] = mixedVariants(
  val({
    key: 'd-t-berechnen',
    q: 'Ein Körper der Masse 0,20 kg hängt an einer Schraubenfeder mit der Federkonstante D = 20 N/m und schwingt senkrecht auf und ab. Berechne die Periodendauer.',
    value: 0.63,
    unit: 's',
    kind: 'decimal',
    eps: 0.01,
    why: 'T = 2π · √(m / D) = 2π · √(0,20 kg / 20 N/m) = 2π · 0,1 s ≈ 0,63 s.',
    fw: 'Für einen Federschwinger gilt T = 2π · √(m/D) mit der Masse m des Körpers in kg und der Federkonstante D in N/m. Die Federkonstante gibt an, welche Kraft zum Dehnen der Feder um 1 m nötig ist.',
  }),
  val({
    key: 'd-federkonstante-aus-t',
    q: 'Ein Körper der Masse 0,40 kg schwingt an einer Schraubenfeder mit der Periodendauer 0,50 s. Berechne die Federkonstante D in N/m.',
    value: 63,
    unit: 'N/m',
    kind: 'decimal',
    eps: 0.5,
    why: 'Aus T = 2π · √(m/D) folgt D = 4π² · m / T² = 39,48 · 0,40 kg / (0,50 s)² ≈ 63 N/m.',
    fw: 'Löst man T = 2π · √(m/D) nach D auf, erhält man D = 4π² · m / T². Mit der Periodendauer und der Masse lässt sich so die Federkonstante bestimmen.',
  }),
  val({
    key: 'd-masse-aus-t',
    q: 'Eine Feder mit der Federkonstante D = 100 N/m trägt einen Körper, der mit der Periodendauer 0,50 s schwingt. Berechne die Masse des Körpers in Kilogramm.',
    value: 0.63,
    unit: 'kg',
    kind: 'decimal',
    eps: 0.01,
    why: 'Aus T = 2π · √(m/D) folgt m = D · T² / (4π²) = 100 N/m · 0,25 s² / 39,48 ≈ 0,63 kg.',
    fw: 'Löst man T = 2π · √(m/D) nach der Masse auf, erhält man m = D · T² / (4π²). Federkonstante und Periodendauer müssen in N/m und s eingesetzt werden.',
  }),
  val({
    key: 'd-auto-aufbau',
    q: 'Der Aufbau eines Autos (Masse 1200 kg) ruht auf Federn, die zusammen wie eine einzige Feder mit D = 48 000 N/m wirken. Berechne die Periodendauer, mit der der Aufbau nach einem Schlagloch ohne Stoßdämpfer auf und ab schwingen würde.',
    value: 0.99,
    unit: 's',
    kind: 'decimal',
    eps: 0.01,
    why: 'T = 2π · √(m / D) = 2π · √(1200 kg / 48 000 N/m) = 2π · √0,025 s² = 2π · 0,158 s ≈ 0,99 s. Ohne Dämpfer würde das Auto etwa einmal pro Sekunde auf und ab wippen.',
    fw: 'Auch große Systeme wie Fahrzeugaufbauten schwingen auf ihren Federn nach der Formel des Federschwingers. Die Federkonstante D wird dabei in N/m eingesetzt, auch wenn der Zahlenwert groß ist.',
  }),
  val({
    key: 'd-frequenz',
    q: 'Ein Körper der Masse 0,25 kg hängt an einer Schraubenfeder mit D = 100 N/m und schwingt senkrecht. Berechne die Frequenz seiner Schwingung in Hertz.',
    value: 3.18,
    unit: 'Hz',
    kind: 'decimal',
    eps: 0.02,
    why: 'T = 2π · √(0,25 kg / 100 N/m) = 2π · 0,05 s ≈ 0,314 s. Daraus folgt f = 1 / T ≈ 3,18 Hz.',
    fw: 'Zuerst berechnet man die Periodendauer mit T = 2π · √(m/D). Die Frequenz ist dann der Kehrwert f = 1/T.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Eine Schraubenfeder wird mit einem Kraftmesser so weit gezogen, bis sie 6,0 cm länger ist als im entspannten Zustand. Lies die dazu nötige Zugkraft am Kraftmesser ab.',
        instrument: 'kraftmesser',
        mode: 'read',
        min: 0,
        max: 5,
        majorStep: 1,
        minorStep: 0.2,
        unit: 'N',
        value: 3,
        range: 'Messbereich 0 … 5 N',
        solution: '3 N',
        explanation:
          'Zwischen zwei Zahlen liegen 5 Teilstriche, ein Teilstrich steht also für 0,2 N. Der Zeiger steht auf dem Strich bei 3 N. Mit D = F / s = 3 N / 0,060 m ergäbe sich eine Federkonstante von 50 N/m.',
        dedupeKey: K + 'd-kraftmesser-lesen-6cm',
      }),
      'Zum Ablesen bestimmt man zuerst, wofür ein Teilstrich steht: Man teilt den Abstand zweier beschrifteten Werte durch die Zahl der Teilstriche dazwischen. Bei einer Schraubenfeder ist die Zugkraft proportional zur Dehnung.',
    ),
  val({
    key: 'd-aus-dehnung-t',
    q: 'Ein Körper der Masse 0,50 kg dehnt eine Schraubenfeder im Ruhezustand um 10 cm. Anschließend wird er etwas nach unten gezogen und losgelassen. Berechne die Periodendauer der Schwingung. Verwende g = 9,81 N/kg und rechne die Dehnung zuerst in Meter um.',
    value: 0.63,
    unit: 's',
    kind: 'decimal',
    eps: 0.01,
    why: 'Die Gewichtskraft F = m · g = 0,50 kg · 9,81 N/kg = 4,905 N dehnt die Feder um 0,10 m, also ist D = F / s = 4,905 N / 0,10 m ≈ 49 N/m. Damit gilt T = 2π · √(m / D) = 2π · √(0,50 kg / 49 N/m) ≈ 0,63 s.',
    fw: 'Bei kleiner Dehnung ist die Federkraft proportional zur Dehnung: F = D · s. Der Quotient D = F/s heißt Federkonstante und wird in N/m angegeben. Für die Gewichtskraft gilt F = m · g, für die Schwingung T = 2π · √(m/D).',
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Eine Schraubenfeder hat die Federkonstante D = 40 N/m. Zeichne in das Diagramm die Gerade, die die Zugkraft F in Abhängigkeit von der Dehnung s beschreibt. Waagerechte Achse: Dehnung s in cm, senkrechte Achse: Kraft F in N.',
      solutionScene: federKennlinieScene,
      solution: 'Gerade durch den Ursprung und den Punkt (10 | 4)',
      explanation:
        'D = 40 N/m bedeutet 0,4 N je cm. Bei s = 10 cm ist F = 0,4 N/cm · 10 cm = 4 N. Die Kennlinie ist deshalb die Ursprungsgerade durch (0 | 0) und (10 | 4).',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: K + 'd-gerade-kennlinie-40',
    fachwissen: {
      text: 'Bei einer Schraubenfeder gilt bei kleiner Dehnung F = D · s mit der Federkonstante D in N/m. Im F-s-Diagramm werden Dehnung s (waagerecht) und Kraft F (senkrecht) gegeneinander aufgetragen.',
    },
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Federschwinger mit D = 25 N/m wird um 16 cm aus der Ruhelage nach unten gezogen und dann losgelassen. Stelle am Kraftmesser die zusätzliche Kraft ein, mit der man dazu ziehen muss (16 cm = 0,16 m).',
        instrument: 'kraftmesser',
        mode: 'set',
        min: 0,
        max: 5,
        majorStep: 1,
        minorStep: 0.2,
        unit: 'N',
        value: 4,
        startValue: 0,
        range: 'Messbereich 0 … 5 N',
        solution: 'Markierung bei 4 N',
        explanation:
          'Die Federkraft ist F = D · s = 25 N/m · 0,16 m = 4 N. Mit dieser Kraft muss man die Feder zusätzlich zur Gewichtskraft des Körpers nach unten ziehen.',
        dedupeKey: K + 'd-kraftmesser-einstellen-16cm',
      }),
      'Die Kraft, die eine Schraubenfeder bei kleiner Dehnung ausübt, berechnet man mit F = D · s. Die Dehnung s muss dazu in Meter eingesetzt werden.',
    ),
  ce({
    key: 'd-faktoren-m-d',
    q: 'Bei einem Federschwinger wird nur eine Größe geändert. Ordne jeder Änderung die Wirkung auf die Periodendauer zu.',
    pairs: [
      ['Masse des Körpers vervierfachen', 'Periodendauer verdoppelt sich'],
      ['Masse des Körpers neunmal so groß machen', 'Periodendauer verdreifacht sich'],
      ['Feder mit vierfacher Federkonstante (härtere Feder)', 'Periodendauer halbiert sich'],
      ['Feder mit neunfacher Federkonstante', 'Periodendauer sinkt auf ein Drittel'],
    ],
    why: 'In T = 2π · √(m/D) steht die Masse im Zähler, die Federkonstante im Nenner, beide unter der Wurzel. Vierfache Masse wirkt wie √4 = 2, neunfache wie √9 = 3; eine vierfache bzw. neunfache Federkonstante wirkt umgekehrt wie 1/2 bzw. 1/3.',
    fw: 'Für den Federschwinger gilt T = 2π · √(m/D) mit der Masse m in kg und der Federkonstante D in N/m. Zum Vergleich setzt man die geänderten Werte in die Formel ein und bildet das Verhältnis der Periodendauern.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  mc({
    key: 'd-mond-gleicher-schwinger',
    q: 'Ein senkrecht hängender Federschwinger wird mit demselben Körper und derselben Feder auf dem Mond aufgebaut, wo die Fallbeschleunigung viel kleiner ist als auf der Erde. Wie ändert sich seine Periodendauer im Vergleich zur Erde?',
    right: 'Sie bleibt gleich, denn sie hängt nur von der Masse und der Federkonstante ab.',
    wrong: [
      'Sie wird größer, weil die Fallbeschleunigung auf dem Mond kleiner ist.',
      'Sie wird kleiner, weil die Feder auf dem Mond weniger gedehnt wird.',
      'Der Körper schwingt auf dem Mond nicht, weil die Gewichtskraft zu klein ist.',
    ],
    why: 'Auf dem Mond hängt der Körper zwar weniger weit durch, aber die rücktreibende Kraft der Feder ist bei gleicher Auslenkung gleich groß. In T = 2π · √(m/D) kommt g nicht vor, deshalb ändert sich T nicht.',
    fw: 'Bei einem senkrecht hängenden Federschwinger liegt die Ruhelage dort, wo Gewichtskraft und Federkraft im Gleichgewicht sind. Die Gewichtskraft ist F = m · g, die Federkraft F = D · s.',
  }),
  ms({
    key: 'd-einflussgroessen',
    q: 'Welche Größen beeinflussen die Periodendauer eines senkrecht schwingenden Federschwingers (kleine Amplitude)?',
    right: ['Die Masse des Körpers.', 'Die Federkonstante der Feder.'],
    wrong: [
      'Die Amplitude der Schwingung.',
      'Der Ort des Versuchs (Erde oder Mond).',
      'Die Richtung, in die man den Körper zuerst auslenkt.',
    ],
    why: 'Nur m und D stehen in T = 2π · √(m/D). Weder die Amplitude noch der Ort (g) noch die Anfangsrichtung kommen in der Formel vor.',
    fw: 'Für die Periodendauer eines Federschwingers mit kleiner Amplitude gibt es eine Formel, in der die Masse m in kg und die Federkonstante D in N/m vorkommen: T = 2π · √(m/D). Man prüft jede genannte Größe daran, ob sie dort eine Rolle spielt.',
  }),
  srt({
    key: 'd-sort-periodendauer',
    q: 'Fünf Federschwinger haben die angegebenen Werte. Ordne sie nach der Periodendauer, beginnend mit der kleinsten.',
    inOrder: [
      'm = 0,10 kg; D = 100 N/m',
      'm = 0,10 kg; D = 25 N/m',
      'm = 0,40 kg; D = 25 N/m',
      'm = 0,90 kg; D = 25 N/m',
      'm = 0,40 kg; D = 4,0 N/m',
    ],
    why: 'T = 2π · √(m/D) ergibt etwa 0,20 s, 0,40 s, 0,79 s, 1,19 s und 1,99 s. Kleine Masse und große Federkonstante geben kurze Periodendauern, große Masse und kleine Federkonstante lange.',
    fw: 'Zum Vergleichen berechnet man für jeden Schwinger die Periodendauer mit T = 2π · √(m/D). Weil nur der Quotient m/D eingeht, reicht es auch, diese Quotienten zu vergleichen.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Ein Federschwinger mit D = 40 N/m wird nacheinander mit den Massen 0,25 kg, 1,00 kg, 2,25 kg und 4,00 kg belastet. Berechne jeweils die Periodendauer und stelle sie, gerundet auf halbe Sekunden, im Säulendiagramm dar.',
      categories: ['m = 0,25 kg', 'm = 1,00 kg', 'm = 2,25 kg', 'm = 4,00 kg'],
      data: [0.5, 1, 1.5, 2],
      yMax: 2.5,
      step: 0.5,
      yLabel: 'Periodendauer in s',
      solution: 'etwa 0,5 s, 1,0 s, 1,5 s und 2,0 s',
      explanation:
        'T = 2π · √(m/D) ergibt 0,497 s, 0,993 s, 1,490 s und 1,987 s; gerundet auf halbe Sekunden sind das 0,5 s, 1,0 s, 1,5 s und 2,0 s. Vierfache Masse bedeutet doppelte Periodendauer.',
      dedupeKey: K + 'd-saeulen-t-masse',
    }),
    fachwissen: {
      text: 'Für den Federschwinger gilt T = 2π · √(m/D) mit der Masse m in kg und der Federkonstante D in N/m. Die Periodendauer wird in Sekunden angegeben.',
    },
  }),
)

// ─── ph-k10-lb1-welle: Wellengeschwindigkeit ──────────────────────────────────

/** Momentaufnahme einer Seilwelle: A = 3 cm, λ = 8 m, Punkte alle 1 m (gerundet). */
const WELLE_MARKER_L8 = [
  { x: 0, y: 0 },
  { x: 1, y: 2.1 },
  { x: 2, y: 3 },
  { x: 3, y: 2.1 },
  { x: 4, y: 0 },
  { x: 5, y: -2.1 },
  { x: 6, y: -3 },
  { x: 7, y: -2.1 },
  { x: 8, y: 0 },
  { x: 9, y: 2.1 },
  { x: 10, y: 3 },
  { x: 11, y: 2.1 },
  { x: 12, y: 0 },
]

const welle: Topic['generate'] = mixedVariants(
  val({
    key: 'w-seilwelle-c',
    q: 'Auf einem langen Gummiseil läuft eine Welle mit der Frequenz 2,5 Hz und der Wellenlänge 0,80 m. Berechne die Ausbreitungsgeschwindigkeit der Welle in m/s.',
    value: 2,
    unit: 'm/s',
    kind: 'decimal',
    why: 'c = λ · f = 0,80 m · 2,5 Hz = 2,0 m/s. Ein Wellenberg legt auf dem Seil also in jeder Sekunde 2,0 m zurück.',
    fw: 'Für jede periodische Welle gilt c = λ · f: Ausbreitungsgeschwindigkeit gleich Wellenlänge mal Frequenz. Die Wellenlänge λ ist der Abstand zweier benachbarter Wellenberge, die Frequenz f wird in Hz angegeben.',
  }),
  val({
    key: 'w-boje-berge',
    q: 'Eine Boje auf dem Meer wird alle 4,0 s von einem Wellenberg angehoben. Der Abstand zweier benachbarter Wellenberge beträgt 12 m. Mit welcher Geschwindigkeit laufen die Wellen? Gib sie in m/s an.',
    value: 3,
    unit: 'm/s',
    kind: 'decimal',
    why: 'Die Boje wird alle 4,0 s angehoben, also ist T = 4,0 s und f = 1 / 4,0 s = 0,25 Hz. Mit λ = 12 m gilt c = λ · f = 12 m · 0,25 Hz = 3,0 m/s; äquivalent legt die Welle in einer Periode 12 m zurück: 12 m / 4,0 s.',
    fw: 'Die Frequenz einer Welle stimmt mit der Frequenz überein, mit der jeder einzelne Punkt schwingt. Wellenlänge, Frequenz und Ausbreitungsgeschwindigkeit hängen über c = λ · f zusammen.',
  }),
  val({
    key: 'w-schall-440-lambda',
    q: 'Ein Ton mit der Frequenz 440 Hz breitet sich in Luft mit der Geschwindigkeit 340 m/s aus. Berechne die Wellenlänge in Metern. Runde auf zwei Nachkommastellen.',
    value: 0.77,
    unit: 'm',
    kind: 'decimal',
    eps: 0.005,
    why: 'Aus c = λ · f folgt λ = c / f = 340 m/s / 440 Hz ≈ 0,77 m.',
    fw: 'Aus c = λ · f erhält man durch Umstellen die Wellenlänge λ = c/f. Für Schall in Luft ist c etwa 340 m/s.',
  }),
  val({
    key: 'w-fledermaus-lambda',
    q: 'Eine Fledermaus sendet Ultraschall mit der Frequenz 50 kHz (1 kHz = 1000 Hz) aus. Schall breitet sich in Luft mit 340 m/s aus. Berechne die Wellenlänge in Millimetern.',
    value: 6.8,
    unit: 'mm',
    kind: 'decimal',
    eps: 0.05,
    why: '50 kHz sind 50 000 Hz. Damit ist λ = c / f = 340 m/s / 50 000 Hz = 0,0068 m = 6,8 mm. Solche kurzen Wellen werden schon von kleinen Insekten reflektiert.',
    fw: 'Je höher die Frequenz bei gleicher Ausbreitungsgeschwindigkeit, desto kürzer die Wellenlänge. Mit 1 m = 1000 mm rechnet man Meter in Millimeter um.',
  }),
  val({
    key: 'w-echolot-tiefe',
    q: 'Ein Forschungsschiff sendet einen Schallimpuls senkrecht nach unten. Das Echo vom Meeresboden kehrt nach 0,40 s zurück. Schall breitet sich im Wasser mit 1500 m/s aus. Wie tief ist das Wasser? Gib die Tiefe in Metern an.',
    value: 300,
    unit: 'm',
    kind: 'integer',
    why: 'In 0,40 s legt der Schall 1500 m/s · 0,40 s = 600 m zurück, aber das ist Hin- und Rückweg. Die Tiefe ist die Hälfte: 600 m : 2 = 300 m.',
    fw: 'Schallwellen breiten sich in einem Stoff mit konstanter Geschwindigkeit aus, die vom Stoff abhängt. Mit der Laufzeit eines Signals lässt sich daher ein Weg bestimmen: s = c · t.',
  }),
  srt({
    key: 'w-echolot-ablauf',
    q: 'Ordne die Schritte einer Wassertiefenmessung mit dem Echolot in die richtige Reihenfolge.',
    inOrder: [
      'Das Schiff sendet einen kurzen Schallimpuls nach unten.',
      'Der Impuls läuft durch das Wasser zum Meeresboden und wird dort reflektiert.',
      'Das Echo erreicht das Schiff und wird registriert.',
      'Die Laufzeit zwischen Senden und Empfangen wird gemessen.',
      'Aus Laufzeit und Schallgeschwindigkeit wird die Tiefe berechnet.',
    ],
    why: 'Erst wird der Impuls gesendet, dann läuft er hin und zurück, anschließend wird das Echo empfangen. Aus der gemessenen Zeit folgt die Tiefe über s = c · t / 2, weil der Schall den Weg zweimal zurücklegt.',
    fw: 'Beim Echolot nutzt man die Reflexion von Schallwellen und ihre bekannte Ausbreitungsgeschwindigkeit. Das Echo hat den Weg zum Hindernis und zurück zurückgelegt.',
  }),
  val({
    key: 'w-erdbeben-laufzeit',
    q: 'Eine Erdbebenwelle (Longitudinalwelle) läuft mit 6,0 km/s durch die Erdkruste. Die Messstation liegt 450 km vom Erdbebenherd entfernt. Nach welcher Zeit trifft die Welle dort ein? Gib sie in Sekunden an.',
    value: 75,
    unit: 's',
    kind: 'integer',
    why: 'Bei konstanter Geschwindigkeit gilt t = s / c = 450 km / 6,0 km/s = 75 s. Man kann mit Kilometern und Sekunden direkt rechnen, weil die Geschwindigkeit in km/s gegeben ist.',
    fw: 'Bei gleichförmiger Ausbreitung einer Welle gilt c = s/t. Die Einheit km/s darf man direkt mit Kilometern und Sekunden verwenden, ohne in Meter umzurechnen.',
  }),
  val({
    key: 'w-schall-lambda-f',
    q: 'Bei einem Experiment mit zwei Mikrofonen misst man für einen Ton in Luft die Wellenlänge 0,50 m. Die Schallgeschwindigkeit beträgt 340 m/s. Berechne die Frequenz des Tons in Hertz.',
    value: 680,
    unit: 'Hz',
    kind: 'integer',
    why: 'Aus c = λ · f folgt f = c / λ = 340 m/s / 0,50 m = 680 Hz.',
    fw: 'Aus c = λ · f erhält man durch Umstellen die Frequenz f = c/λ. Bei gleichem Medium bleibt c konstant.',
  }),
  ms({
    key: 'w-transversal-welcher',
    q: 'Welche dieser Wellen sind Transversalwellen, bei denen die Teilchen quer zur Ausbreitungsrichtung schwingen?',
    right: [
      'Eine Welle auf einem Seil, dessen Ende man auf und ab bewegt.',
      'Eine Welle auf einer gezupften Gitarrensaite.',
    ],
    wrong: [
      'Eine Schallwelle in Luft.',
      'Eine Welle auf einer Schraubenfeder, deren Ende man längs der Feder hin- und herschiebt.',
      'Eine Schallwelle im Wasser.',
    ],
    why: 'Beim Seil und bei der Saite bewegen sich die Teilchen senkrecht zur Laufrichtung der Welle. In Luft und Wasser schwingen die Teilchen beim Schall längs der Ausbreitungsrichtung, ebenso bei der längs gestoßenen Feder: das sind Longitudinalwellen mit Verdichtungen und Verdünnungen.',
    fw: 'Man unterscheidet Wellen nach der Schwingungsrichtung der Teilchen: Bei Transversalwellen schwingen sie quer, bei Longitudinalwellen längs zur Ausbreitungsrichtung. Beide Wellenarten transportieren Energie, aber keinen Stoff über größere Strecken.',
  }),
  pm({
    key: 'w-messgroessen',
    q: 'Ordne jeder Größe einer Welle zu, wie man sie an einer laufenden Welle bestimmen kann.',
    pairs: [
      ['Wellenlänge λ', 'Abstand zweier benachbarter Wellenberge'],
      ['Periodendauer T', 'Zeit zwischen zwei Wellenbergen an einem festen Ort'],
      ['Frequenz f', 'Anzahl der Wellenberge, die pro Sekunde an einem Ort vorbeilaufen'],
      ['Ausbreitungsgeschwindigkeit c', 'Weg, den ein Wellenberg in einer Sekunde zurücklegt'],
    ],
    why: 'λ ist ein Abstand im Raum, T und f beschreiben die zeitliche Wiederholung an einem Ort, und c gibt an, wie schnell sich ein Zustand der Welle fortbewegt.',
    fw: 'Eine Welle ist räumlich und zeitlich periodisch. Die Wellenlänge beschreibt die räumliche Periode, die Periodendauer die zeitliche; beide sind über c = λ/T = λ · f verbunden.',
  }),
  mc({
    key: 'w-korken-teich',
    q: 'Auf einem Teich läuft eine Welle an einem schwimmenden Korken vorbei. Wie bewegt sich der Korken?',
    right: 'Er hebt und senkt sich etwa an derselben Stelle; die Welle transportiert Energie, aber kein Wasser.',
    wrong: [
      'Er wird mit der Geschwindigkeit der Welle in Ausbreitungsrichtung mitgetragen.',
      'Er bleibt in Ruhe, weil die Welle unter ihm hindurchläuft.',
      'Er wird von jedem Wellenberg ein Stück weitergeschoben und bleibt dort liegen.',
    ],
    why: 'Die Wasserteilchen schwingen um ihre Ruhelage; der Korken macht diese Bewegung mit. Nur die Form der Welle wandert, nicht das Wasser selbst.',
    fw: 'Eine Wasserwelle entsteht durch eine Störung, die sich über die Wasseroberfläche ausbreitet. Man beschreibt sie durch Wellenlänge, Frequenz und Ausbreitungsgeschwindigkeit.',
  }),
  mc({
    key: 'w-medienwechsel',
    q: 'Ein Lautsprecher in der Luft sendet einen Ton mit 1000 Hz aus. Der Schall tritt ins Wasser über, wo er viel schneller ist. Was passiert mit Frequenz und Wellenlänge?',
    right: 'Die Frequenz bleibt gleich, die Wellenlänge wird größer.',
    wrong: [
      'Die Frequenz wird größer, die Wellenlänge bleibt gleich.',
      'Beide bleiben gleich, nur die Lautstärke ändert sich.',
      'Die Frequenz wird kleiner, die Wellenlänge bleibt gleich.',
    ],
    why: 'Die Frequenz wird von der Quelle bestimmt und ändert sich beim Übergang nicht. Wegen c = λ · f wird die Wellenlänge im Wasser mit dem größeren c ebenfalls größer.',
    fw: 'Zwischen Ausbreitungsgeschwindigkeit c, Wellenlänge λ und Frequenz f gilt c = λ · f. Die Frequenz wird in Hz angegeben, Schall breitet sich in verschiedenen Stoffen verschieden schnell aus.',
  }),
  ce({
    key: 'w-faktoren-f-lambda',
    q: 'Eine Wellenmaschine erzeugt Seilwellen. Das Seil bleibt gleich gespannt, die Ausbreitungsgeschwindigkeit ändert sich also nicht. Ordne jeder Änderung der Frequenz die Wirkung auf die Wellenlänge zu.',
    pairs: [
      ['Frequenz verdoppeln', 'Wellenlänge halbiert sich'],
      ['Frequenz halbieren', 'Wellenlänge verdoppelt sich'],
      ['Frequenz verdreifachen', 'Wellenlänge sinkt auf ein Drittel'],
      ['Frequenz auf ein Fünftel verringern', 'Wellenlänge wird fünfmal so groß'],
    ],
    why: 'Bei konstantem c ist λ = c / f. Wird f mit einem Faktor multipliziert, so wird λ durch denselben Faktor geteilt: Frequenz und Wellenlänge verhalten sich umgekehrt zueinander.',
    fw: 'Zwischen Ausbreitungsgeschwindigkeit c, Wellenlänge λ und Frequenz f gilt c = λ · f. Die Ausbreitungsgeschwindigkeit hängt vom Medium und seinen Eigenschaften ab, nicht von der Frequenz der Quelle.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Eine Wellenmaschine erzeugt Wellen, die sich mit der Geschwindigkeit 4,0 m/s ausbreiten. Berechne die Wellenlängen für die Erregerfrequenzen 1 Hz, 2 Hz, 4 Hz und 8 Hz und stelle sie im Säulendiagramm dar.',
      categories: ['1 Hz', '2 Hz', '4 Hz', '8 Hz'],
      data: [4, 2, 1, 0.5],
      yMax: 4,
      step: 0.5,
      yLabel: 'Wellenlänge in m',
      solution: '4,0 m, 2,0 m, 1,0 m und 0,5 m',
      explanation:
        'Mit λ = c / f ergibt sich 4,0 m / 1 Hz = 4,0 m, 2,0 m, 1,0 m und 0,5 m. Mit jeder Verdopplung der Frequenz halbiert sich die Wellenlänge.',
      dedupeKey: K + 'w-saeulen-lambda-aus-f',
    }),
    fachwissen: {
      text: 'Aus c = λ · f erhält man durch Umstellen λ = c/f. Die Wellenlänge wird in m, die Frequenz in Hz und die Geschwindigkeit in m/s angegeben.',
    },
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Das Bild zeigt Messpunkte einer Momentaufnahme einer Seilwelle (waagerechte Achse: Ort x in m, senkrechte Achse: Auslenkung y in cm). Markiere die beiden Wellenberge, aus deren Abstand sich die Wellenlänge bestimmen lässt.',
      x: 2,
      y: 3,
      points: [
        { x: 2, y: 3 },
        { x: 10, y: 3 },
      ],
      xRange: [0, 12],
      yRange: [-4, 4],
      markers: WELLE_MARKER_L8,
      solution: 'Wellenberge bei (2 | 3) und (10 | 3)',
      explanation:
        'Die beiden Wellenberge liegen bei x = 2 m und x = 10 m. Ihr Abstand 10 m − 2 m = 8 m ist die Wellenlänge λ.',
      instruction: 'Tippe die beiden Wellenberge der Kurve an:',
      dedupeKey: K + 'w-lesen-lambda-momentaufnahme',
      fachwissen: {
        text: 'Ein y-x-Diagramm (Wellenbild) zeigt die Auslenkung aller Punkte der Welle zu einem festen Zeitpunkt, ein y-t-Diagramm dagegen die Auslenkung eines einzelnen Punktes über die Zeit. Im Wellenbild liest man Abstände in Ausbreitungsrichtung ab.',
      },
    }),
)

// ─── Szenario-Gruppen (Regel 0c) ───────────────────────────────────────────────

/**
 * Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit höchstens eine davon
 * in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die dedupeKeys bleiben verschieden.
 * Jedes Thema behält danach mindestens 11 eindeutige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // amplitude
  [K + 'a-schaukel-ausschwingen']: 'k10lb1-szenario-daempfung',
  [K + 'a-saeulen-daempfung']: 'k10lb1-szenario-daempfung',
  [K + 'a-reihenfolge-periode']: 'k10lb1-szenario-pendelbahn',
  [K + 'a-umkehrpunkte-zeit']: 'k10lb1-szenario-pendelbahn',
  // frequenz
  [K + 'f-herzschlag-90']: 'k10lb1-szenario-herzschlag',
  [K + 'f-sort-frequenzen']: 'k10lb1-szenario-herzschlag',
  // pendel
  [K + 'p-mond-1m']: 'k10lb1-szenario-pendel-himmelskoerper',
  [K + 'p-sort-himmelskoerper']: 'k10lb1-szenario-pendel-himmelskoerper',
  [K + 'p-saeulen-t-laenge']: 'k10lb1-szenario-pendel-t-laenge',
  [K + 'p-gerade-t2-l']: 'k10lb1-szenario-pendel-t-laenge',
  [K + 'p-t-groesser']: 'k10lb1-szenario-pendel-masse',
  [K + 'p-zwei-massen']: 'k10lb1-szenario-pendel-masse',
  // feder
  [K + 'd-mond-gleicher-schwinger']: 'k10lb1-szenario-feder-ort',
  [K + 'd-einflussgroessen']: 'k10lb1-szenario-feder-ort',
  // welle
  [K + 'w-echolot-tiefe']: 'k10lb1-szenario-echolot',
  [K + 'w-echolot-ablauf']: 'k10lb1-szenario-echolot',
  [K + 'w-faktoren-f-lambda']: 'k10lb1-szenario-wellenmaschine',
  [K + 'w-saeulen-lambda-aus-f']: 'k10lb1-szenario-wellenmaschine',
  [K + 'w-schall-440-lambda']: 'k10lb1-szenario-schall-luft',
  [K + 'w-schall-lambda-f']: 'k10lb1-szenario-schall-luft',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K10_LB1_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k10-lb1-amplitude': withScenarioGroups(amplitude),
  'ph-k10-lb1-frequenz': withScenarioGroups(frequenz),
  'ph-k10-lb1-pendel': withScenarioGroups(pendel),
  'ph-k10-lb1-feder': withScenarioGroups(feder),
  'ph-k10-lb1-welle': withScenarioGroups(welle),
}
