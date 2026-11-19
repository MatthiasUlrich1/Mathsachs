/**
 * Physik Gymnasium Sachsen, Klasse 7, Lernbereich 1: Kräfte.
 * Neu-Aufgabenbanken (händisch formuliert, ergänzen die freigegebenen Themen).
 *
 *   - ph-k7-lb1-kraftbegriff__neu  neu von ph-k7-lb1-kraftbegriff (Kraft als physikalische Größe)
 *   - ph-k7-lb1-gewichtskraft__neu  neu von ph-k7-lb1-gewichtskraft (Gewichtskraft F = m·g)
 *   - ph-k7-lb1-kraefte__neu  neu von ph-k7-lb1-kraefte (Kräfte vergleichen und addieren)
 *   - ph-k7-lb1-feder__neu  neu von ph-k7-lb1-feder (Federkraft und Hooke)
 *   - ph-k7-lb1-hebel  leeres Thema (Hebelgesetz)
 *   - ph-k7-lb1-reibung__neu  neu von ph-k7-lb1-reibung (Reibung)
 *   - ph-k7-lb1-magnet__neu  neu von ph-k7-lb1-magnet (Magnetische Kräfte)
 *   - ph-k7-lb1-elektrostatik__neu  neu von ph-k7-lb1-elektrostatik (Elektrostatische Kräfte)
 *   - ph-k7-lb1-feldlinien  leeres Thema (Feldlinienbilder magnetisch und elektrisch; mit Commons-Fotos)
 *
 * Regeln (siehe docs/PHYSIK-GYM-AUSBAU-PLAN.md und physik-agent-regeln):
 * - Alles bleibt neu: true / released: false (nur Prüfer und Entwickler sichtbar).
 * - Freigegebene Themen und Generatoren (physik7.ts) NICHT ändern; `__neu`-Bank
 *   disjunkt zum Parent (andere Szenarien/Aspekte, eigene dedupeKeys).
 * - Je Thema mindestens 10 unique Aufgaben (Ziel 12-15), wenig Richtig/Falsch und Lücken,
 *   Distraktoren aus demselben Lernbereich, Fachwissen je Aufgabe >= 2 Sätze.
 * - Prüfen: npx vitest run physikNeuQuality -t "K7 LB1"
 *
 * Ortsfaktor-Konvention (wie die freigegebenen Generatoren in physik7.ts): g ≈ 10 N/kg auf der Erde,
 * in der Aufgabe stets genannt; andere Himmelskörper: Mond ≈ 1,6 N/kg, Mars ≈ 3,7 N/kg, Jupiter ≈ 25 N/kg.
 */
import type { Rng } from '../lib/rng'
import { pick } from '../lib/rng'
import { classifySlotsTask as classifySlotsTaskBase } from './biologieHelpers'
import { meterReadTask } from './measureTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask as coordinateDrawTaskBase,
  dragDropSlotsTask as dragDropSlotsTaskBase,
  dragDropSortTask,
  imageLabelSlotsTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  numberLineTask as numberLineTaskBase,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import { emptyCoordinateScene, type CoordinateScene } from '../lib/coordinateScene'
import type { Task, Topic } from './types'

export const PHYSIK_K7_LB1_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k7-lb1-kraftbegriff__neu',
  'ph-k7-lb1-gewichtskraft__neu',
  'ph-k7-lb1-kraefte__neu',
  'ph-k7-lb1-feder__neu',
  'ph-k7-lb1-hebel',
  'ph-k7-lb1-reibung__neu',
  'ph-k7-lb1-magnet__neu',
  'ph-k7-lb1-elektrostatik__neu',
  'ph-k7-lb1-feldlinien',
]

// ─── lokale Hilfsfunktionen (nur Verpackung, keine Inhalte) ────────────────────

const KEY = 'k7lb1'

const shuffled = <T>(rng: Rng, list: readonly T[]): T[] => {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

interface McOpts {
  key: string
  q: string
  correct: string
  wrong: string[]
  expl: string
  fw: string
  instr?: string
}

/** Multiple-Choice mit gemischten Antworten, eigenem dedupeKey und aufgabenspezifischem Fachwissen. */
const mc = (rng: Rng, o: McOpts): Task =>
  choicePickTask({
    question: o.q,
    choices: shuffled(rng, [o.correct, ...o.wrong]),
    correct: o.correct,
    solution: o.correct,
    explanation: o.expl,
    instruction: o.instr ?? 'Wähle die richtige Antwort:',
    fachwissen: { text: o.fw },
    dedupeKey: `${KEY}-${o.key}`,
  })

interface MsOpts {
  key: string
  q: string
  correct: string[]
  wrong: string[]
  solution: string
  expl: string
  fw: string
}

const ms = (o: MsOpts): Task =>
  multiSelectTask({
    question: o.q,
    choices: [...o.correct, ...o.wrong],
    correct: o.correct,
    solution: o.solution,
    explanation: o.expl,
    instruction: 'Tippe alle zutreffenden Aussagen:',
    fachwissen: { text: o.fw },
    dedupeKey: `${KEY}-${o.key}`,
  })

interface PairOpts {
  key: string
  q: string
  /** left[i] gehört zu right[i]. */
  left: string[]
  right: string[]
  expl: string
  fw: string
  instr?: string
  /** Wenn gesetzt: Ursache-Wirkung-Darstellung mit diesen Spaltenüberschriften. */
  cause?: [string, string]
}

const pairs = (rng: Rng, o: PairOpts): Task => {
  const left = o.left.map((label, i) => ({ id: `l${i}`, label }))
  const rightAll = o.right.map((label, i) => ({ id: `r${i}`, label }))
  const correctLinks: Record<string, string> = {}
  left.forEach((l, i) => {
    correctLinks[l.id] = `r${i}`
  })
  const base = {
    question: o.q,
    left,
    right: shuffled(rng, rightAll),
    correctLinks,
    solution: o.left.map((l, i) => `${l} → ${o.right[i]}`).join('; '),
    explanation: o.expl,
    fachwissen: { text: o.fw },
    dedupeKey: `${KEY}-${o.key}`,
    ...(o.instr ? { instruction: o.instr } : {}),
  }
  return o.cause
    ? causeEffectTask({ ...base, leftTitle: o.cause[0], rightTitle: o.cause[1] })
    : pairMatchTask(base)
}

const sceneLine = (x1: number, y1: number, x2: number, y2: number, xMax: number, yMax: number): CoordinateScene =>
  emptyCoordinateScene({
    xRange: [0, xMax],
    yRange: [0, yMax],
    snap: 'integer',
    objects: [{ id: 'g', kind: 'line', x1, y1, x2, y2 }],
  })

/** Widget-Aufgaben (meterReadTask) nehmen kein Fachwissen im Input: hier nachträglich anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

/**
 * Lokale Wrapper: die geteilten Helfer übernehmen `dedupeKey` nicht aus dem Input.
 * Hier wird er nachträglich an die Aufgabe gehängt (geteilte Helfer bleiben unverändert).
 */
type WithKey<T> = T & { dedupeKey?: string }
const attachKey = (t: Task, dedupeKey?: string): Task => (dedupeKey?.trim() ? { ...t, dedupeKey: dedupeKey.trim() } : t)
const numberLineTask = (i: WithKey<Parameters<typeof numberLineTaskBase>[0]>): Task =>
  attachKey(numberLineTaskBase(i), i.dedupeKey)
const coordinateDrawTask = (i: WithKey<Parameters<typeof coordinateDrawTaskBase>[0]>): Task =>
  attachKey(coordinateDrawTaskBase(i), i.dedupeKey)
const dragDropSlotsTask = (i: WithKey<Parameters<typeof dragDropSlotsTaskBase>[0]>): Task =>
  attachKey(dragDropSlotsTaskBase(i), i.dedupeKey)
const classifySlotsTask = (rng: Rng, i: WithKey<Parameters<typeof classifySlotsTaskBase>[1]>): Task =>
  attachKey(classifySlotsTaskBase(rng, i), i.dedupeKey)

// ─── Commons-Fotos (Eisenfeilspäne) für das Thema Feldlinien ───────────────────

interface FotoQuelle {
  src: string
  alt: string
  attribution: string
}

const FOTO: Record<'hufeisen' | 'stab' | 'gleichnamig', FotoQuelle> = {
  hufeisen: {
    src: '/physik/hufeisenmagnet-eisenfeilspaene.jpg',
    alt: 'Foto: Eisenfeilspäne um einen Hufeisenmagneten auf hellem Untergrund',
    attribution:
      'Noguarde: Horseshoe Magnetic Filings (Flipped 180), Wikimedia Commons, CC BY-SA 4.0 — ' +
      'https://commons.wikimedia.org/wiki/File:Horseshoe_Magnetic_Filings_(Flipped_180).jpg ' +
      '(Ausschnitt, weiße Ränder ergänzt; Bearbeitung ebenfalls unter CC BY-SA 4.0)',
  },
  stab: {
    src: '/physik/stabmagnet-eisenfeilspaene.jpg',
    alt: 'Foto: Eisenfeilspäne um einen Stabmagneten',
    attribution:
      'MikeRun, Vera Wurmsdobler: Bar-magnet-iron-filings max, Wikimedia Commons, CC BY-SA 4.0 — ' +
      'https://commons.wikimedia.org/wiki/File:Bar-magnet-iron-filings_max.jpg ' +
      '(verkleinert, weiße Ränder ergänzt; Bearbeitung ebenfalls unter CC BY-SA 4.0)',
  },
  gleichnamig: {
    src: '/physik/stabmagnete-gleichnamig.jpg',
    alt: 'Foto: Eisenfeilspäne zwischen zwei Stabmagneten, die sich mit gleichnamigen Polen gegenüberliegen',
    attribution:
      'MikeRun, Vera Wurmsdobler: Bar-magnets-repelling-iron-filings max, Wikimedia Commons, CC BY-SA 4.0 — ' +
      'https://commons.wikimedia.org/wiki/File:Bar-magnets-repelling-iron-filings-max.jpg ' +
      '(verkleinert; Bearbeitung ebenfalls unter CC BY-SA 4.0)',
  },
}

interface FotoLabelOpts {
  key: string
  image: FotoQuelle
  q: string
  /** Drop-Felder (x/y) und Leader-Spitze (targetX/targetY) in Prozent der Bildfläche. */
  slots: Array<{ id: string; x: number; y: number; targetX: number; targetY: number; label: string }>
  distractors: string[]
  solution: string
  expl: string
  fw: string
}

/** Bildbeschriftung auf einem Commons-Foto; Slot i erhält Chip i. */
const fotoLabel = (rng: Rng, o: FotoLabelOpts): Task =>
  imageLabelSlotsTask({
    question: o.q,
    imageSrc: o.image.src,
    imageAlt: o.image.alt,
    attribution: o.image.attribution,
    drawLeaders: true,
    instruction:
      'Ziehe jede Beschreibung in das Feld, dessen Linie auf die passende Stelle des Fotos zeigt. Nicht alle Beschreibungen werden gebraucht.',
    items: [...o.slots.map((s) => ({ label: s.label })), ...o.distractors.map((label) => ({ label }))],
    slots: o.slots.map(({ id, x, y, targetX, targetY }) => ({ id, x, y, targetX, targetY })),
    correctSlots: o.slots.map((_, i) => i),
    solution: o.solution,
    explanation: o.expl,
    fachwissen: { text: o.fw },
    dedupeKey: `${KEY}-${o.key}`,
    rng,
  })

interface FotoMcOpts {
  key: string
  image: FotoQuelle
  q: string
  correct: string
  wrong: string[]
  expl: string
  fw: string
}

/** Multiple-Choice zu einem Commons-Foto (Bild mit Quellenangabe unter der Frage). */
const fotoMc = (rng: Rng, o: FotoMcOpts): Task =>
  choicePickTask({
    question: o.q,
    choices: shuffled(rng, [o.correct, ...o.wrong]),
    correct: o.correct,
    solution: o.correct,
    explanation: o.expl,
    instruction: 'Betrachte das Foto und wähle die richtige Antwort:',
    visualContent:
      `<figure style="margin:0;max-width:100%;text-align:center">` +
      `<img src=".${o.image.src}" alt="${o.image.alt}" style="display:block;max-width:100%;width:100%;height:auto;margin:0 auto;border-radius:4px" loading="lazy" decoding="async"/>` +
      `<figcaption style="margin-top:8px;font-size:0.72rem;line-height:1.35;opacity:0.85;text-align:left">${o.image.attribution}</figcaption>` +
      `</figure>`,
    fachwissen: { text: o.fw },
    dedupeKey: `${KEY}-${o.key}`,
  })

// ═══ 1. Kraftbegriff (Ergänzung) ═══════════════════════════════════════════════
// Parent: Definition, Einheit N, Betrag+Richtung, Kraftmesser, Wirkungen, Pfeile, 1 N.
// Hier: konkrete Situationen, Kraftpfeil-Maßstab, Angriffspunkt, Wechselwirkung,
// Größenordnungen, Kraftmesser ablesen/handhaben, kN-Umrechnung.

const kraftbegriffNeu: Topic['generate'] = mixedVariants(
  (rng) =>
    pairs(rng, {
      key: 'kb-wirkungen',
      q: 'Ordne jeder Situation die Wirkung der Kraft zu.',
      left: [
        'Ein Radfahrer tritt kräftig in die Pedale und wird schneller.',
        'Ein Tennisball trifft den Schläger und fliegt zurück.',
        'Eine Bremsbacke drückt gegen die Felge des rollenden Rades.',
        'Ein Gummiband wird auseinandergezogen.',
      ],
      right: [
        'Die Geschwindigkeit nimmt zu.',
        'Die Bewegungsrichtung ändert sich.',
        'Die Geschwindigkeit nimmt ab.',
        'Die Form des Körpers ändert sich.',
      ],
      cause: ['Situation', 'Wirkung der Kraft'],
      expl:
        'Eine Kraft kann die Geschwindigkeit vergrößern (Pedale), verkleinern (Bremse), die Richtung ändern (Tennisschläger) oder einen Körper verformen (Gummiband).',
      fw: 'Eine Kraft kann den Bewegungszustand eines Körpers ändern: Sie kann ihn schneller oder langsamer machen oder seine Richtung ändern. Außerdem kann eine Kraft einen Körper verformen. Beide Wirkungen treten oft gemeinsam auf.',
    }),
  () =>
    ms({
      key: 'kb-bewegungsaenderung',
      q: 'Bei welchen Vorgängen ändert eine Kraft den Bewegungszustand des Körpers? (mehrere möglich)',
      correct: [
        'Ein ruhender Fußball wird vom Spieler weggeschossen.',
        'Ein fallender Stein wird immer schneller.',
        'Ein rollender Ball wird vom Torwart gefangen und bleibt stehen.',
      ],
      wrong: [
        'Eine Spiralfeder wird mit der Hand zusammengedrückt und festgehalten.',
        'Ein Stück Knete wird zwischen den Fingern flachgedrückt.',
      ],
      solution: 'Fußball anstoßen, fallender Stein, Ball abfangen: Bewegungsänderung.',
      expl:
        'Beim Schuss, beim Fallen und beim Abfangen ändert sich die Geschwindigkeit. Feder und Knete werden dagegen nur verformt, ohne dass sich ihr Bewegungszustand ändert.',
      fw: 'Ändert sich die Geschwindigkeit eines Körpers oder seine Bewegungsrichtung, dann wirkt eine Kraft auf ihn. Wird ein Körper nur zusammengedrückt oder gedehnt, zeigt sich die Kraft an der Verformung.',
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'wagen',
        q: 'Du ziehst einen Experimentierwagen mit einem Federkraftmesser (Messbereich 0 bis 5 N) gleichmäßig über den Tisch. Welche Kraft zeigt der Kraftmesser an?',
        max: 5, major: 1, minor: 0.2, value: 2.6,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 1 N) liegen fünf Skalenabschnitte, ein Abschnitt entspricht also 1 N : 5 = 0,2 N. Der Zeiger steht bei 2,6 N.',
      },
      {
        id: 'tuer',
        q: 'An einer Schublade ist ein Kraftmesser (Messbereich 0 bis 10 N) eingehakt. Du ziehst die Schublade auf und liest in dem Moment die Kraft ab. Welche Kraft wird angezeigt?',
        max: 10, major: 2, minor: 0.5, value: 4.5,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 2 N) liegen vier Skalenabschnitte, ein Abschnitt entspricht also 0,5 N. Der Zeiger steht bei 4,5 N.',
      },
      {
        id: 'fein',
        q: 'Ein empfindlicher Kraftmesser (Messbereich 0 bis 3 N) wird von einem Gummiband gedehnt. Welche Kraft übt das Gummiband aus?',
        max: 3, major: 1, minor: 0.1, value: 1.7,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 1 N) liegen zehn Skalenabschnitte, ein Abschnitt entspricht also 0,1 N. Der Zeiger steht bei 1,7 N.',
      },
    ])
    return withFw(meterReadTask({
      question: s.q,
      instrument: 'kraftmesser',
      mode: 'read',
      min: 0,
      max: s.max,
      majorStep: s.major,
      minorStep: s.minor,
      unit: 'N',
      value: s.value,
      range: `Messbereich 0 … ${s.max} N`,
      solution: `${String(s.value).replace('.', ',')} N`,
      explanation: s.expl,
      dedupeKey: `${KEY}-kb-ablesen-${s.id}`,
    }), 'Beim Ablesen eines Kraftmessers bestimmt man zuerst den Wert eines Skalenabschnitts: Abstand der Zahlenmarken geteilt durch die Zahl der Abschnitte. Danach zählt man die Abschnitte ab der letzten Zahlenmarke. Man liest immer senkrecht von vorn auf die Skala.')
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Ein Gummiband wird an einen Kraftmesser gehängt und so gedehnt, dass es mit 3,5 N zieht. Stelle diese Anzeige am Kraftmesser (Messbereich 0 bis 5 N) ein.',
        max: 5, major: 1, minor: 0.5, value: 3.5,
      },
      {
        id: 'b',
        q: 'Zum Öffnen einer klemmenden Tür sind laut Messung 7 N nötig. Stelle diese Anzeige am Kraftmesser (Messbereich 0 bis 10 N) ein.',
        max: 10, major: 2, minor: 1, value: 7,
      },
    ])
    return withFw(meterReadTask({
      question: s.q,
      instrument: 'kraftmesser',
      mode: 'set',
      min: 0,
      max: s.max,
      majorStep: s.major,
      minorStep: s.minor,
      unit: 'N',
      value: s.value,
      range: `Messbereich 0 … ${s.max} N`,
      solution: `Zeiger bei ${String(s.value).replace('.', ',')} N`,
      explanation: `Der Zeiger muss auf ${String(s.value).replace('.', ',')} N stehen. Dafür zählt man die Skalenabschnitte ab der nächsten Zahlenmarke.`,
      dedupeKey: `${KEY}-kb-einstellen-${s.id}`,
    }), 'Jeder Kraftmesser hat einen Messbereich, den man nicht überschreiten darf. Innerhalb dieses Bereichs sind die Skalenabschnitte gleich groß, weil die Dehnung der Feder zur Kraft proportional ist.')
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'lok',
        q: 'Eine Elektrolokomotive übt beim Anfahren eine Zugkraft von 300 kN aus. Wie viele Newton sind das?',
        value: 300000,
        expl: '1 kN = 1000 N, also 300 kN = 300 · 1000 N = 300 000 N.',
      },
      {
        id: 'kran',
        q: 'Das Tragseil eines Baukrans wird mit einer Kraft von 45 kN belastet. Gib die Kraft in Newton an.',
        value: 45000,
        expl: '1 kN = 1000 N, also 45 kN = 45 · 1000 N = 45 000 N.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.value,
      solution: `${s.value.toLocaleString('de-DE')} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Bei großen Kräften verwendet man Kilonewton: 1 kN = 1000 N. Zum Umrechnen von kN in N multipliziert man mit 1000. Zugkräfte von Fahrzeugen und Seilkräfte an Kränen liegen im Bereich von Kilonewton.',
      },
      dedupeKey: `${KEY}-kb-kN-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'kb-pfeillaenge',
      q: 'In einer Zeichnung ist der Pfeil der Kraft F₁ doppelt so lang wie der Pfeil der Kraft F₂. Beide haben denselben Maßstab. Was folgt daraus?',
      correct: 'Der Betrag von F₁ ist doppelt so groß wie der Betrag von F₂.',
      wrong: [
        'F₁ wirkt doppelt so lange wie F₂.',
        'F₁ wirkt in die entgegengesetzte Richtung wie F₂.',
        'Der Körper, an dem F₁ angreift, hat die doppelte Masse.',
      ],
      expl:
        'Die Pfeillänge steht für den Betrag der Kraft. Bei gleichem Maßstab bedeutet ein doppelt so langer Pfeil eine doppelt so große Kraft.',
      fw: 'Ein Kraftpfeil zeigt drei Dinge: Der Pfeilanfang liegt am Angriffspunkt, die Pfeilspitze zeigt die Richtung, und die Länge ist ein Maß für den Betrag der Kraft. Der Maßstab legt fest, wie viel Newton einem Zentimeter entsprechen.',
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Eine Kraft wird mit dem Maßstab 1 cm ≙ 5 N als Pfeil gezeichnet. Der Pfeil ist 3,4 cm lang. Wie groß ist die Kraft?',
        value: 17,
        expl: 'F = 3,4 · 5 N = 17 N.',
      },
      {
        id: 'b',
        q: 'Im Maßstab 1 cm ≙ 20 N misst man einen Kraftpfeil von 2,5 cm Länge. Welchen Betrag hat die Kraft?',
        value: 50,
        expl: 'F = 2,5 · 20 N = 50 N.',
      },
      {
        id: 'c',
        q: 'Ein Kraftpfeil ist 4,5 cm lang gezeichnet; dabei gilt 1 cm ≙ 2 N. Wie groß ist die dargestellte Kraft?',
        value: 9,
        expl: 'F = 4,5 · 2 N = 9 N.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'decimal',
      unit: 'N',
      value: s.value,
      eps: 0.01,
      solution: `${s.value} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Der Maßstab einer Kraftdarstellung gibt an, wie viel Newton 1 cm Pfeillänge bedeuten. Den Betrag der Kraft erhält man, indem man die Pfeillänge mit diesem Wert multipliziert.',
      },
      dedupeKey: `${KEY}-kb-massstab-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'kb-massstab-umgekehrt',
      q: 'Eine Kraft von 12 N soll im Maßstab 1 cm ≙ 4 N gezeichnet werden. Wie lang wird der Kraftpfeil?',
      correct: '3 cm',
      wrong: ['48 cm', '8 cm', '0,33 cm'],
      expl: 'Die Länge ist der Betrag geteilt durch den Maßstab: 12 N : 4 N/cm = 3 cm.',
      fw: 'Um eine Kraft zu zeichnen, teilt man ihren Betrag durch den Maßstab. Bei 1 cm ≙ 4 N ergeben 12 N eine Pfeillänge von 3 cm. Die Pfeilspitze zeigt in Richtung der Kraft.',
    }),
  (rng) =>
    mc(rng, {
      key: 'kb-angriffspunkt',
      q: 'Zu einer vollständigen Angabe einer Kraft gehören der Betrag, die Richtung und …',
      correct: 'der Angriffspunkt',
      wrong: ['die Masse des Körpers', 'die Dauer der Messung', 'die Temperatur des Körpers'],
      expl:
        'Wo eine Kraft angreift, entscheidet über die Wirkung: Ein Tür öffnet sich leicht, wenn man an der Klinke drückt, aber kaum nahe den Scharnieren.',
      fw: 'Eine Kraft ist durch Betrag, Richtung und Angriffspunkt festgelegt. Im Kraftpfeil liegt der Pfeilanfang im Angriffspunkt. Dieselbe Kraft kann an verschiedenen Angriffspunkten verschiedene Wirkungen haben.',
    }),
  (rng) =>
    mc(rng, {
      key: 'kb-wechselwirkung',
      q: 'Du drückst mit der Hand gegen eine feste Wand. Welche Aussage ist richtig?',
      correct: 'Die Wand drückt mit gleich großer Kraft auf die Hand zurück.',
      wrong: [
        'Die Wand übt keine Kraft aus, weil sie in Ruhe bleibt.',
        'Die Wand drückt mit einer kleineren Kraft zurück.',
        'Nur die Hand übt eine Kraft aus, die Wand reagiert nicht.',
      ],
      expl:
        'Kräfte treten immer paarweise auf: Übt die Hand eine Kraft auf die Wand aus, übt die Wand eine gleich große, entgegengesetzte Kraft auf die Hand aus. Man spürt sie als Druck an der Handfläche.',
      fw: 'Wirkt ein Körper A mit einer Kraft auf einen Körper B, so wirkt B mit einer gleich großen, entgegengesetzt gerichteten Kraft auf A zurück (Wechselwirkung). Beide Kräfte greifen an verschiedenen Körpern an und heben sich deshalb nicht gegenseitig auf.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'kb-groessenordnung',
      q: 'Ordne jedem Gegenstand die Größenordnung seiner Gewichtskraft zu (g ≈ 10 N/kg).',
      left: [
        'Tafel Schokolade (100 g)',
        'Wasserflasche (1 L Wasser)',
        'Schülerin (50 kg)',
        'Kleinwagen (1 t)',
      ],
      right: ['etwa 1 N', 'etwa 10 N', 'etwa 500 N', 'etwa 10 000 N'],
      expl:
        'Mit F = m · g und g ≈ 10 N/kg: 0,1 kg → 1 N; 1 kg → 10 N; 50 kg → 500 N; 1000 kg → 10 000 N.',
      fw: 'Die Gewichtskraft berechnet man mit F = m · g, auf der Erde mit g ≈ 10 N/kg. Dabei muss man die Masse zuerst in Kilogramm angeben. Weil die Gewichtskraft proportional zur Masse wächst, kann man Größenordnungen im Kopf abschätzen.',
    }),
  () =>
    numberLineMultiTask({
      question:
        'Vier Kräfte sind in Kilonewton angegeben. Platziere jede Kraft dort auf dem Zahlenstrahl, wo ihr Wert in Newton liegt.',
      min: 0,
      max: 2000,
      step: 200,
      snap: 100,
      labelEvery: 5,
      items: [
        { id: 'a', label: '0,2 kN', value: 200 },
        { id: 'b', label: '0,5 kN', value: 500 },
        { id: 'c', label: '1,2 kN', value: 1200 },
        { id: 'd', label: '1,8 kN', value: 1800 },
      ],
      solution: '0,2 kN = 200 N; 0,5 kN = 500 N; 1,2 kN = 1200 N; 1,8 kN = 1800 N',
      explanation: 'Man multipliziert mit 1000 und setzt dann die Zahl auf die Skala: z. B. 1,2 kN = 1200 N.',
      instruction: 'Ziehe jede Karte an die passende Stelle der Skala (Einheit: N).',
      dedupeKey: `${KEY}-kb-kN-zahlenstrahl`,
    }),
  (rng) =>
    mc(rng, {
      key: 'kb-kraftmesser-waagerecht',
      q: 'Du willst mit einem Federkraftmesser die waagerechte Zugkraft messen, mit der du einen Wagen ziehst. Wie hältst du den Kraftmesser?',
      correct: 'Waagerecht, sodass die Messfeder in Richtung der Kraft liegt.',
      wrong: [
        'Immer senkrecht, egal in welche Richtung die Kraft wirkt.',
        'Schräg nach oben, damit die Feder nicht an der Hülse reibt.',
        'Die Feder wird mit der Hand festgehalten, damit sie nicht schwingt.',
      ],
      expl:
        'Ein Kraftmesser zeigt nur die Kraftkomponente an, die in Richtung seiner Feder wirkt. Deshalb muss die Feder in der Richtung der zu messenden Kraft liegen, hier also waagerecht.',
      fw: 'Ein Federkraftmesser misst die Dehnung einer Feder, die proportional zur wirkenden Kraft ist. Die Messung stimmt nur, wenn die Kraft längs der Feder wirkt und die Feder frei beweglich bleibt.',
    }),
  (rng) =>
    mc(rng, {
      key: 'kb-nullpunkt',
      q: 'Ein Federkraftmesser zeigt ohne angehängte Last 0,4 N an. Was tust du vor der Messung?',
      correct: 'Den Nullpunkt an der Skala so verstellen, dass der Zeiger bei 0 N steht.',
      wrong: [
        'Nichts, der Fehler von 0,4 N fällt bei jeder Messung weg.',
        'Eine größere Last anhängen, damit der Fehler relativ kleiner wird.',
        'Den Kraftmesser waagerecht halten und den Wert zum Ergebnis hinzuzählen.',
      ],
      expl:
        'Der Zeiger muss im unbelasteten Zustand auf 0 N stehen. Sonst enthält jeder gemessene Wert denselben Fehler von 0,4 N. Man justiert daher zuerst den Nullpunkt.',
      fw: 'Vor jeder Messung mit einem Kraftmesser prüft man den Nullpunkt: Ohne Last muss der Zeiger bei 0 N stehen. Ein verschobener Nullpunkt verfälscht alle Messwerte um den gleichen Betrag (systematischer Fehler).',
    }),
  () =>
    ms({
      key: 'kb-kraftpfeil-ablesen',
      q: 'Welche Angaben zu einer Kraft kann man einem Kraftpfeil im Maßstab entnehmen? (mehrere möglich)',
      correct: [
        'die Richtung der Kraft (Pfeilrichtung)',
        'den Betrag der Kraft (Pfeillänge)',
        'den Angriffspunkt (Pfeilanfang)',
      ],
      wrong: ['die Masse des Körpers', 'die Dauer, wie lange die Kraft wirkt'],
      solution: 'Richtung, Betrag und Angriffspunkt – nicht Masse oder Dauer.',
      expl:
        'Pfeilspitze, Pfeillänge und Pfeilanfang legen Richtung, Betrag und Angriffspunkt fest. Masse und Wirkungsdauer sind in einem Kraftpfeil nicht enthalten.',
      fw: 'Ein Kraftpfeil bündelt die drei Bestimmungsstücke einer Kraft in einer Zeichnung. Masse und Zeitdauer sind keine Eigenschaften der Kraft selbst und lassen sich daraus nicht ablesen.',
    }),
)

// ═══ 2. Gewichtskraft (Ergänzung) ═════════════════════════════════════════════
// Parent: g = 10 N/kg, F = m·g für kleine ganze Massen, Definition, Richtung, Formel.
// Hier: g ≈ 10 N/kg (wie Parent), Mond/Mars/Jupiter, Masse aus F, Masse vs. Gewichtskraft,
// Kraftmesser ablesen/einstellen, Waage, Schwerpunkt, Ortsfaktoren.

const gewichtskraftNeu: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      { id: 'ranzen', q: 'Ein voller Schulranzen hat die Masse 7,5 kg.', m: 7.5, F: 75 },
      { id: 'rad', q: 'Ein Fahrrad hat die Masse 14 kg.', m: 14, F: 140 },
      { id: 'aepfel', q: 'Eine Kiste Äpfel hat die Masse 12,5 kg.', m: 12.5, F: 125 },
    ])
    return valueTask({
      question: `${s.q} Berechne die Gewichtskraft auf der Erde (g ≈ 10 N/kg).`,
      answerKind: 'decimal',
      unit: 'N',
      value: s.F,
      eps: 0.05,
      solution: `${s.F} N`,
      explanation: `F = m · g = ${String(s.m).replace('.', ',')} kg · 10 N/kg = ${s.F} N.`,
      fachwissen: {
        text: 'Auf der Erde beträgt der Ortsfaktor etwa g ≈ 10 N/kg. Die Gewichtskraft eines Körpers der Masse m berechnet man mit F = m · g. Sie wächst proportional zur Masse und wirkt zum Erdmittelpunkt.',
      },
      dedupeKey: `${KEY}-gk-erde-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'mond',
        q: 'Ein Astronaut hat mit Raumanzug und Ausrüstung die Masse 120 kg. Auf dem Mond gilt g ≈ 1,6 N/kg. Wie groß ist seine Gewichtskraft auf dem Mond?',
        F: 192,
        sol: '192 N',
        expl: 'F = m · g = 120 kg · 1,6 N/kg = 192 N.',
      },
      {
        id: 'mars',
        q: 'Der Marsrover Curiosity hat die Masse 900 kg. Auf dem Mars gilt g ≈ 3,7 N/kg. Wie groß ist seine Gewichtskraft dort?',
        F: 3330,
        sol: '3330 N',
        expl: 'F = m · g = 900 kg · 3,7 N/kg = 3330 N.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.F,
      solution: s.sol,
      explanation: s.expl,
      fachwissen: {
        text: 'Der Ortsfaktor g hängt vom Himmelskörper ab, auf dem man sich befindet. Die Gewichtskraft F = m · g ist deshalb von Ort zu Ort verschieden, während die Masse m gleich bleibt.',
      },
      dedupeKey: `${KEY}-gk-fremd-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      { id: 'paket', q: 'Ein Paket hängt an einem Kraftmesser, der 80 N anzeigt.', F: '80', m: 8 },
      { id: 'zucker', q: 'Eine Tüte Zucker liegt auf einer Federwaage, die in Newton geeicht ist und 10 N anzeigt.', F: '10', m: 1 },
      { id: 'kasten', q: 'Ein Getränkekasten drückt mit 180 N auf eine Waage.', F: '180', m: 18 },
    ])
    return valueTask({
      question: `${s.q} Berechne die Masse in kg (g ≈ 10 N/kg).`,
      answerKind: 'integer',
      unit: 'kg',
      value: s.m,
      solution: `${s.m} kg`,
      explanation: `m = F : g = ${s.F} N : 10 N/kg = ${s.m} kg.`,
      fachwissen: {
        text: 'Aus F = m · g folgt für die Masse m = F : g. Misst man die Gewichtskraft in Newton, erhält man die Masse in Kilogramm, indem man durch den Ortsfaktor teilt.',
      },
      dedupeKey: `${KEY}-gk-masse-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'gk-astronaut-masse',
      q: 'Ein Astronaut hat auf der Erde die Masse 80 kg. Welche Masse hat er auf dem Mond (g ≈ 1,6 N/kg)?',
      correct: '80 kg – die Masse ändert sich nicht.',
      wrong: ['etwa 13 kg – ein Sechstel der Erdmasse.', 'etwa 480 kg – sechsmal so viel.', '0 kg – auf dem Mond ist man schwerelos.'],
      expl:
        'Die Masse ist eine Eigenschaft des Körpers und hängt nicht vom Ort ab. Nur die Gewichtskraft ist auf dem Mond kleiner: F = 80 kg · 1,6 N/kg = 128 N statt 800 N.',
      fw: 'Masse und Gewichtskraft sind verschiedene Größen: Die Masse (in kg) beschreibt die Stoffmenge, die Gewichtskraft (in N) hängt über F = m · g vom Ort ab. Beim Ortswechsel muss man daher genau unterscheiden, welche der beiden Größen sich ändert.',
    }),
  (rng) =>
    mc(rng, {
      key: 'gk-mond-sechstel',
      q: 'Wie verhält sich die Gewichtskraft desselben Körpers auf dem Mond (g ≈ 1,6 N/kg) zu der auf der Erde (g ≈ 10 N/kg)?',
      correct: 'Sie ist auf dem Mond etwa ein Sechstel so groß.',
      wrong: [
        'Sie ist auf dem Mond genauso groß.',
        'Sie ist auf dem Mond etwa halb so groß.',
        'Sie ist auf dem Mond etwa sechsmal so groß.',
      ],
      expl: 'Das Verhältnis der Ortsfaktoren ist 1,6 : 10 = 0,16, also etwa 1 : 6. Bei gleicher Masse gilt dasselbe für die Gewichtskräfte.',
      fw: 'Bei gleicher Masse verhalten sich die Gewichtskräfte an zwei Orten wie die dortigen Ortsfaktoren. Man bildet also den Quotienten der beiden g-Werte und kann ihn als Bruch oder Verhältnis angeben.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'gk-ortsfaktoren',
      q: 'Ordne jedem Himmelskörper den Ortsfaktor g an seiner Oberfläche zu.',
      left: ['Mond', 'Mars', 'Erde', 'Jupiter'],
      right: ['1,6 N/kg', '3,7 N/kg', '10 N/kg', '25 N/kg'],
      expl:
        'Je größer die Masse des Himmelskörpers (bei vergleichbarem Radius), desto größer der Ortsfaktor: Mond ≈ 1,6 N/kg, Mars ≈ 3,7 N/kg, Erde ≈ 10 N/kg, Jupiter ≈ 25 N/kg.',
      fw: 'Der Ortsfaktor g gibt an, welche Gewichtskraft ein Körper von 1 kg an einem Ort erfährt. Er ist umso größer, je mehr Masse der Himmelskörper hat. Der kleine Mond zieht deshalb viel schwächer als der riesige Jupiter.',
    }),
  () =>
    numberLineTask({
      dedupeKey: `${KEY}-gk-mond-zahlenstrahl`,
      question:
        'Ein Körper hat die Masse 10 kg. Markiere auf dem Zahlenstrahl seine Gewichtskraft auf dem Mond (g ≈ 1,6 N/kg) in N.',
      min: 0,
      max: 30,
      step: 1,
      labelStep: 5,
      value: 16,
      eps: 0.5,
      solution: '16 N',
      explanation: 'F = m · g = 10 kg · 1,6 N/kg = 16 N.',
    }),
  (rng) =>
    mc(rng, {
      key: 'gk-personenwaage',
      q: 'Eine Personenwaage mit Federn zeigt „60 kg“ an. Was wird auf der Waage tatsächlich gemessen?',
      correct: 'Die Gewichtskraft; die Skala rechnet sie mit g in eine Masse um.',
      wrong: [
        'Direkt die Masse, unabhängig vom Ort.',
        'Die Dichte der Person.',
        'Der Luftdruck, der auf die Person wirkt.',
      ],
      expl:
        'Die Feder wird durch die Gewichtskraft der Person zusammengedrückt. Die Skala ist so beschriftet, dass sie für g ≈ 10 N/kg die passende Masse in kg zeigt. Auf dem Mond würde dieselbe Waage deutlich weniger anzeigen.',
      fw: 'Federwaagen messen Kräfte, keine Massen. Die kg-Beschriftung gilt nur für den Ortsfaktor, bei dem die Waage geeicht wurde. Balkenwaagen, die Massen miteinander vergleichen, zeigen dagegen überall dasselbe Ergebnis.',
    }),
  (rng) =>
    mc(rng, {
      key: 'gk-schwerpunkt',
      q: 'In welchem Punkt zeichnet man die Gewichtskraft eines Körpers modellhaft ein?',
      correct: 'Im Schwerpunkt des Körpers.',
      wrong: [
        'Auf der Unterseite, an der er aufliegt.',
        'Am höchsten Punkt des Körpers.',
        'Dort, wo man den Körper anfasst.',
      ],
      expl:
        'Die Gewichtskraft wirkt auf jeden Teil des Körpers. In der Zeichnung fasst man alle Teilkräfte zu einem Pfeil zusammen, der im Schwerpunkt angreift.',
      fw: 'Der Schwerpunkt ist der Punkt, in dem man sich die gesamte Masse eines Körpers vereinigt denken kann. Der Pfeil der Gewichtskraft zeigt senkrecht nach unten zum Erdmittelpunkt.',
    }),
  () =>
    valueTask({
      question:
        'An einer Schraubenfeder-Waage hängt ein Körper, sie zeigt 36 N. Wie groß ist seine Masse (g ≈ 10 N/kg)?',
      answerKind: 'decimal',
      unit: 'kg',
      value: 3.6,
      eps: 0.02,
      solution: '3,6 kg',
      explanation: 'm = F : g = 36 N : 10 N/kg = 3,6 kg.',
      fachwissen: {
        text: 'Die Masse erhält man aus der gemessenen Gewichtskraft durch m = F : g. Weil g ≈ 10 N/kg ist, gehört zu jedem Kilogramm eine Kraft von etwa 10 N. Man teilt den Messwert also durch 10.',
      },
      dedupeKey: `${KEY}-gk-masse-dezimal`,
    }),
  () =>
    ms({
      key: 'gk-masse-vs-gewicht',
      q: 'Welche Aussagen zu Masse und Gewichtskraft sind richtig? (mehrere möglich)',
      correct: [
        'Die Masse eines Körpers ist am Äquator und am Nordpol gleich.',
        'Die Gewichtskraft desselben Körpers ist auf dem Mond kleiner als auf der Erde.',
        'Masse misst man in kg, Gewichtskraft in N.',
      ],
      wrong: [
        'Auf dem Mond ist ein Körper leichter, weil er dort weniger Masse hat.',
        'Die Gewichtskraft ist an jedem Ort der Erde und des Mondes gleich groß.',
      ],
      solution: 'Masse ortsunabhängig (kg); Gewichtskraft ortsabhängig (N).',
      expl:
        'Die Masse ändert sich beim Ortswechsel nicht. Die Gewichtskraft F = m · g folgt dem Ortsfaktor und ist auf dem Mond kleiner.',
      fw: 'Die Masse ist eine unveränderliche Eigenschaft eines Körpers. Die Gewichtskraft dagegen entsteht durch die Anziehung eines Himmelskörpers und hängt von dessen Ortsfaktor ab.',
    }),
  (rng) =>
    classifySlotsTask(rng, {
      dedupeKey: `${KEY}-gk-erde-mond-groessen`,
      question: 'Ein Körper wird von der Erde zum Mond gebracht. Was passiert mit den folgenden Größen?',
      slotLabels: ['bleibt gleich', 'ändert sich'],
      itemLabels: [
        'Masse in kg',
        'Gewichtskraft in N',
        'Volumen des Körpers',
        'Anzeige eines Federkraftmessers',
      ],
      correctSlots: [0, 1, 0, 1],
      solution: 'Masse und Volumen bleiben gleich; Gewichtskraft und Federkraftmesser-Anzeige ändern sich.',
      explanation:
        'Masse und Volumen gehören zum Körper selbst. Die Gewichtskraft hängt vom Ortsfaktor ab, und ein Federkraftmesser zeigt genau diese Kraft an.',
      fachwissen: {
        text: 'Manche Größen gehören zum Körper selbst, andere entstehen erst durch die Wechselwirkung mit dem Himmelskörper. Bei einem Ortswechsel muss man diese beiden Arten unterscheiden.',
      },
    }),
  () =>
    valueTask({
      question:
        'Ein Koffer hat die Masse 20 kg. Um wie viel Newton ist seine Gewichtskraft auf der Erde (g ≈ 10 N/kg) größer als auf dem Mond (g ≈ 1,6 N/kg)?',
      answerKind: 'integer',
      unit: 'N',
      value: 168,
      solution: '168 N',
      explanation: 'Erde: 20 · 10 N = 200 N; Mond: 20 · 1,6 N = 32 N. Differenz: 200 N − 32 N = 168 N.',
      fachwissen: {
        text: 'Um Gewichtskräfte an verschiedenen Orten zu vergleichen, berechnet man jeweils F = m · g und bildet dann die Differenz. Man kann auch rechnen: ΔF = m · (g_Erde − g_Mond).',
      },
      dedupeKey: `${KEY}-gk-koffer-differenz`,
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Ein Wägestück hängt ruhig an einem Federkraftmesser (Messbereich 0 bis 10 N). Welche Gewichtskraft wird angezeigt?',
        max: 10, major: 2, minor: 0.5, value: 6.5,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 2 N) liegen vier Skalenabschnitte, ein Abschnitt entspricht also 0,5 N. Der Zeiger steht bei 6,5 N; das Wägestück hat die Masse 0,65 kg.',
      },
      {
        id: 'b',
        q: 'Eine Tüte Reis hängt ruhig an einem Kraftmesser (Messbereich 0 bis 5 N). Lies die Gewichtskraft der Tüte ab.',
        max: 5, major: 1, minor: 0.2, value: 3.4,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 1 N) liegen fünf Skalenabschnitte, ein Abschnitt entspricht also 0,2 N. Der Zeiger steht bei 3,4 N; die Tüte hat die Masse 0,34 kg.',
      },
      {
        id: 'c',
        q: 'Ein Eimer mit Wasser hängt ruhig an einem Kraftmesser (Messbereich 0 bis 20 N). Welche Gewichtskraft zeigt der Kraftmesser?',
        max: 20, major: 5, minor: 1, value: 13,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 5 N) liegen fünf Skalenabschnitte, ein Abschnitt entspricht also 1 N. Der Zeiger steht bei 13 N; der Eimer hat die Masse 1,3 kg.',
      },
    ])
    return withFw(
      meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'read',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `${KEY}-gk-kraftmesser-lesen-${s.id}`,
      }),
      'Ein Körper, der ruhig am Kraftmesser hängt, wird von der Feder mit einer Kraft gehalten, die genau seiner Gewichtskraft entspricht. Die Skala zeigt diese Kraft in Newton an; mit g ≈ 10 N/kg lässt sich daraus die Masse berechnen.',
    )
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'erde-a',
        q: 'Ein Körper der Masse 0,35 kg wird an einen Kraftmesser (Messbereich 0 bis 5 N) gehängt (g ≈ 10 N/kg). Stelle die Anzeige ein, die du erwartest.',
        max: 5, major: 1, minor: 0.5, value: 3.5,
        expl: 'F = m · g = 0,35 kg · 10 N/kg = 3,5 N. Der Zeiger muss auf 3,5 N stehen.',
      },
      {
        id: 'erde-b',
        q: 'Eine Packung Mehl hat die Masse 1,2 kg. Sie wird an einen Kraftmesser (Messbereich 0 bis 20 N) gehängt (g ≈ 10 N/kg). Stelle die erwartete Anzeige ein.',
        max: 20, major: 5, minor: 1, value: 12,
        expl: 'F = m · g = 1,2 kg · 10 N/kg = 12 N. Der Zeiger muss auf 12 N stehen.',
      },
      {
        id: 'mond',
        q: 'Auf dem Mond (g ≈ 1,6 N/kg) hängt ein Gesteinsbrocken der Masse 2,5 kg an einem Kraftmesser (Messbereich 0 bis 5 N). Stelle die Anzeige ein, die der Kraftmesser dort zeigt.',
        max: 5, major: 1, minor: 0.5, value: 4,
        expl: 'F = m · g = 2,5 kg · 1,6 N/kg = 4 N. Der Zeiger muss auf 4 N stehen; auf der Erde würde derselbe Brocken 25 N anzeigen.',
      },
    ])
    return withFw(
      meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'set',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `Zeiger bei ${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `${KEY}-gk-kraftmesser-einstellen-${s.id}`,
      }),
      'Ein Kraftmesser zeigt die Gewichtskraft an, die du mit F = m · g aus der Masse berechnest. Zuerst rechnet man, dann überträgt man den Wert auf die Skala, indem man die Skalenabschnitte ab der nächsten Zahlenmarke zählt.',
    )
  },
)

// ═══ 3. Kräfte vergleichen und addieren (Ergänzung) ═══════════════════════════
// Parent: gleichsinnig/entgegengesetzt mit kleinen Zahlen, Kraftarten benennen.
// Hier: mehrere Kräfte (Tauziehen, Schlitten), Gleichgewicht, fehlende Kraft,
// Zahlenstrahl mit Vorzeichen, Kräftepfeile auf dem Gitter, Sortieren, Resultierende.

const kraefteNeu: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      {
        id: 'tau',
        q: 'Beim Tauziehen ziehen auf der linken Seite 4 Kinder mit je 250 N, auf der rechten Seite 3 Kinder mit je 300 N. Alle ziehen waagerecht am Seil. Wie groß ist der Betrag der Resultierenden?',
        v: 100,
        expl: 'Links: 4 · 250 N = 1000 N. Rechts: 3 · 300 N = 900 N. Entgegengesetzt gerichtet: 1000 N − 900 N = 100 N (nach links).',
      },
      {
        id: 'schlitten',
        q: 'Fünf Schlittenhunde ziehen mit je 180 N nach vorn. Die Reibung des Schlittens auf dem Schnee wirkt mit 650 N, der Luftwiderstand mit 100 N nach hinten. Wie groß ist der Betrag der Resultierenden?',
        v: 150,
        expl: 'Vorwärts: 5 · 180 N = 900 N. Rückwärts: 650 N + 100 N = 750 N. Resultierende: 900 N − 750 N = 150 N nach vorn.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.v,
      solution: `${s.v} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Bei mehreren Kräften auf einer Geraden addiert man zuerst alle Kräfte gleicher Richtung. Anschließend bildet man die Differenz der beiden Summen. Die Resultierende zeigt in die Richtung der größeren Summe.',
      },
      dedupeKey: `${KEY}-kr-mehrere-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'buch',
        q: 'Ein Lexikon mit der Gewichtskraft 12 N liegt in Ruhe auf einem Tisch. Mit welcher Kraft (in N) drückt der Tisch das Lexikon nach oben?',
        v: 12,
      },
      {
        id: 'lampe',
        q: 'Eine Lampe mit der Gewichtskraft 35 N hängt ruhig an einem Seil. Mit welcher Kraft (in N) zieht das Seil die Lampe nach oben?',
        v: 35,
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.v,
      solution: `${s.v} N`,
      explanation: `Der Körper ruht, also heben sich die Kräfte auf. Die nach oben gerichtete Kraft ist ebenso groß wie die Gewichtskraft: ${s.v} N.`,
      fachwissen: {
        text: 'Ruht ein Körper, sind die Kräfte im Gleichgewicht: Die Resultierende ist null. Zur nach unten gerichteten Gewichtskraft gehört dann eine gleich große Kraft nach oben, die von der Unterlage oder vom Seil ausgeübt wird.',
      },
      dedupeKey: `${KEY}-kr-gleichgewicht-${s.id}`,
    })
  },
  () =>
    numberLineTask({
      dedupeKey: `${KEY}-kr-resultierende-zahlenstrahl`,
      question:
        'Rechts gilt als positive Richtung. Auf einen Wagen wirkt F₁ = 40 N nach rechts und F₂ = 70 N nach links. Markiere die Resultierende in N auf dem Zahlenstrahl.',
      min: -100,
      max: 100,
      step: 10,
      labelStep: 50,
      value: -30,
      eps: 5,
      solution: '−30 N (30 N nach links)',
      explanation: 'F_res = 40 N − 70 N = −30 N. Das negative Vorzeichen heißt: nach links.',
    }),
  (rng) =>
    mc(rng, {
      key: 'kr-drei-kraefte',
      q: 'An einer Kiste wirken 20 N und 15 N nach rechts sowie 25 N nach links. Wie groß ist die Resultierende?',
      correct: '10 N nach rechts',
      wrong: ['60 N nach rechts', '10 N nach links', '30 N nach links'],
      expl: 'Nach rechts: 20 N + 15 N = 35 N. Nach links: 25 N. Differenz: 35 N − 25 N = 10 N nach rechts.',
      fw: 'Die Resultierende mehrerer Kräfte auf einer Geraden erhält man, indem man Kräfte nach rechts positiv und nach links negativ zählt und alle addiert. Das Vorzeichen des Ergebnisses gibt die Richtung an.',
    }),
  () =>
    ms({
      key: 'kr-gleichgewicht-faelle',
      q: 'In welchen Fällen sind die beiden Kräfte im Gleichgewicht (Resultierende = 0)? (mehrere möglich)',
      correct: [
        '8 N nach rechts und 8 N nach links',
        '12 N nach oben und 12 N nach unten',
        '7 N und 3 N nach rechts sowie 10 N nach links',
      ],
      wrong: [
        '5 N nach rechts und 3 N nach links',
        '4 N nach rechts und 6 N nach rechts',
      ],
      solution: '8 N ↔ 8 N, 12 N ↔ 12 N und 7 N + 3 N ↔ 10 N heben sich auf.',
      expl:
        'Gleichgewicht herrscht, wenn die Summe der Kräfte in der einen Richtung gleich der Summe in der anderen ist. Bei 5 N gegen 3 N bleiben 2 N übrig; zwei Kräfte in gleicher Richtung heben sich nie auf.',
      fw: 'Kräfte sind im Gleichgewicht, wenn ihre Resultierende null ist. Dazu müssen die Beträge in entgegengesetzten Richtungen gleich sein. Der Körper behält dann seinen Bewegungszustand bei.',
    }),
  () =>
    valueTask({
      question:
        'Eine Kiste ruht. Zwei Personen ziehen sie mit 35 N und 20 N nach rechts. Wie groß muss eine dritte Kraft nach links sein, damit die Kiste in Ruhe bleibt?',
      answerKind: 'integer',
      unit: 'N',
      value: 55,
      solution: '55 N',
      explanation: 'Nach rechts wirken 35 N + 20 N = 55 N. Für das Gleichgewicht braucht man nach links ebenfalls 55 N.',
      fachwissen: {
        text: 'Im Gleichgewicht ist die Summe der Kräfte nach rechts gleich der Summe der Kräfte nach links. Fehlt eine Kraft, bestimmt man sie als Differenz zwischen den beiden Summen.',
      },
      dedupeKey: `${KEY}-kr-fehlende-kraft`,
    }),
  (rng) =>
    mc(rng, {
      key: 'kr-seil-gleichgewicht',
      q: 'Ein Container mit der Gewichtskraft 4800 N hängt ruhig an einem Kran. Zwei gleiche Seile tragen ihn. Wie groß ist die Kraft in jedem Seil?',
      correct: '2400 N',
      wrong: ['4800 N', '9600 N', '1200 N'],
      expl: 'Der Container ruht, also ist die Summe der Seilkräfte nach oben gleich der Gewichtskraft nach unten: 4800 N. Auf zwei gleiche Seile verteilt, trägt jedes 4800 N : 2 = 2400 N.',
      fw: 'Ruht ein Körper, sind die Kräfte im Gleichgewicht: Die Summe der Kräfte nach oben ist gleich der Summe der Kräfte nach unten. Mehrere gleiche Seile teilen sich die zu tragende Kraft.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'kr-resultierende-zuordnen',
      q: 'Ordne jeder Kräftekombination die Resultierende zu.',
      left: [
        '5 N nach rechts und 5 N nach rechts',
        '8 N nach rechts und 3 N nach links',
        '4 N nach oben und 4 N nach unten',
        '9 N nach links und 2 N nach rechts',
      ],
      right: ['10 N nach rechts', '5 N nach rechts', '0 N', '7 N nach links'],
      expl: '5 + 5 = 10 (gleichsinnig); 8 − 3 = 5 nach rechts; 4 − 4 = 0; 9 − 2 = 7 nach links.',
      fw: 'Gleichgerichtete Kräfte addieren sich, entgegengesetzte werden voneinander subtrahiert. Die Resultierende zeigt in die Richtung der größeren Kraft.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'kr-kraeftegleichgewicht-bewegung',
      q: 'Ordne jedem Kräfteverhältnis die Wirkung auf den ruhenden Körper zu.',
      left: [
        'Die Summe der Kräfte nach rechts ist größer als die nach links.',
        'Die Summe der Kräfte nach rechts ist gleich der nach links.',
        'Die Summe der Kräfte nach rechts ist kleiner als die nach links.',
      ],
      right: [
        'Der Körper setzt sich nach rechts in Bewegung.',
        'Der Körper bleibt in Ruhe.',
        'Der Körper setzt sich nach links in Bewegung.',
      ],
      cause: ['Kräfteverhältnis', 'Wirkung'],
      expl: 'Die größere Seite bestimmt die Richtung der Resultierenden. Bei gleichen Summen ist die Resultierende null.',
      fw: 'Die Resultierende entscheidet, ob und wohin sich ein Körper in Bewegung setzt. Sie zeigt immer auf die Seite mit der größeren Kraftsumme. Sind beide Summen gleich, bleibt der Körper in Ruhe.',
    }),
  () =>
    coordinateClickTask({
      question:
        'Im Punkt O(0|0) greifen zwei Kräfte an: F₁ = 4 N nach rechts und F₂ = 7 N nach links (1 Kästchen entspricht 1 N). Die Resultierende wird als Pfeil gezeichnet, der in O beginnt. Wo liegt die Pfeilspitze?',
      x: -3,
      y: 0,
      xRange: [-8, 8],
      yRange: [-3, 3],
      cellSize: 28,
      markers: [{ x: 0, y: 0, label: 'O' }],
      instruction: 'Tippe auf die Spitze des Pfeils der Resultierenden:',
      solution: '(−3|0)',
      explanation: 'F_res = 4 N − 7 N = −3 N, also 3 Kästchen nach links: Spitze bei (−3|0).',
      fachwissen: {
        text: 'Auf dem Gitter lassen sich Kräfte als Pfeile addieren: Pfeile gleicher Richtung hängt man aneinander, entgegengesetzte Pfeile ziehen sich voneinander ab. Der Resultierenden-Pfeil beginnt im Angriffspunkt und endet am Ergebnis.',
      },
      dedupeKey: `${KEY}-kr-gitter-waagerecht`,
    }),
  () =>
    coordinateClickTask({
      question:
        'Eine Modellrakete steht im Punkt O(0|0). Ihr Antrieb drückt sie mit 6 N nach oben, ihre Gewichtskraft zieht sie mit 2 N nach unten (1 Kästchen entspricht 1 N). Der Pfeil der Resultierenden beginnt in O. Wo liegt seine Spitze?',
      x: 0,
      y: 4,
      xRange: [-4, 4],
      yRange: [-5, 8],
      cellSize: 28,
      markers: [{ x: 0, y: 0, label: 'O' }],
      instruction: 'Tippe auf die Spitze des Pfeils der Resultierenden:',
      solution: '(0|4)',
      explanation: 'F_res = 6 N − 2 N = 4 N nach oben, also 4 Kästchen über O: Spitze bei (0|4).',
      fachwissen: {
        text: 'Auch senkrecht wirkende Kräfte werden durch Differenzbildung zusammengefasst. Ist die Kraft nach oben größer als die nach unten, zeigt die Resultierende nach oben und der Körper steigt.',
      },
      dedupeKey: `${KEY}-kr-gitter-senkrecht`,
    }),
  () =>
    dragDropSortTask({
      question: 'Ordne die Kräftekombinationen nach dem Betrag ihrer Resultierenden (kleinste zuerst).',
      items: [
        { label: '6 N nach links und 6 N nach rechts', value: 0 },
        { label: '9 N nach rechts und 4 N nach links', value: 1 },
        { label: '3 N und 5 N beide nach rechts', value: 2 },
        { label: '7 N und 7 N beide nach rechts', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: '0 N < 5 N < 8 N < 14 N',
      explanation: 'Resultierende: 6 − 6 = 0 N; 9 − 4 = 5 N; 3 + 5 = 8 N; 7 + 7 = 14 N.',
      fachwissen: {
        text: 'Zum Vergleichen berechnet man zuerst jede Resultierende: gleiche Richtung addieren, entgegengesetzte Richtung subtrahieren. Danach ordnet man die Beträge der Größe nach.',
      },
      dedupeKey: `${KEY}-kr-sortieren`,
    }),
  (rng) =>
    mc(rng, {
      key: 'kr-resultierende-begriff',
      q: 'Was versteht man unter der Resultierenden mehrerer Kräfte?',
      correct: 'Die eine Kraft, die allein dieselbe Wirkung hätte wie alle Einzelkräfte zusammen.',
      wrong: [
        'Die größte der Einzelkräfte.',
        'Das Produkt aller Einzelkräfte.',
        'Die Kraft, die der Körper am Ende der Bewegung hat.',
      ],
      expl: 'Die Resultierende ersetzt alle Einzelkräfte durch eine einzige Kraft gleicher Wirkung. Sie ist die vorzeichenrichtige Summe der Einzelkräfte, nicht deren Produkt.',
      fw: 'Die Resultierende (Gesamtkraft) fasst alle an einem Körper angreifenden Kräfte zusammen. Auf einer Geraden ist sie die Summe der Einzelkräfte mit Vorzeichen. Sie bestimmt, wie sich der Körper bewegt.',
    }),
)

// ═══ 4. Federkraft und Hooke (Ergänzung; Parent über Fallback-Factory) ════════
// Parent: F = D·s berechnen (D, s gegeben), D härter, Einheit N/m, Formel sortieren.
// Hier: F-s-Diagramm zeichnen/ablesen (coordinateDrawTask/-Click), s aus F, D aus Messung,
// Messreihen, Elastizitätsgrenze, Federn vergleichen, Skalenlänge, Federung, Versuchsablauf.

const federNeu: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Eine Schraubenfeder wird mit Wägestücken belastet. Messwerte: bei 1 N ist sie 2 cm länger, bei 2 N 4 cm, bei 3 N 6 cm. Zeichne den Graphen der Kraft F in Abhängigkeit von der Verlängerung s (waagerecht: s in cm, senkrecht: F in N).',
        x2: 2, y2: 1, xMax: 10, yMax: 6,
        sol: 'Gerade durch (0|0) und (2|1)',
        expl: 'Die Messpunkte (2|1), (4|2), (6|3) liegen auf einer Geraden durch den Ursprung. F und s sind proportional: F = 0,5 N/cm · s.',
      },
      {
        id: 'b',
        q: 'Eine harte Feder liefert diese Messwerte: bei 2 N ist sie 1 cm länger, bei 4 N 2 cm, bei 6 N 3 cm. Zeichne den F-s-Graphen (waagerecht: s in cm, senkrecht: F in N).',
        x2: 1, y2: 2, xMax: 5, yMax: 10,
        sol: 'Gerade durch (0|0) und (1|2)',
        expl: 'Die Punkte (1|2), (2|4), (3|6) liegen auf einer Ursprungsgeraden mit der Steigung 2 N/cm. Die Feder ist härter als die Feder mit 0,5 N/cm.',
      },
      {
        id: 'c',
        q: 'Eine weiche Feder dehnt sich bei 1 N um 5 cm und bei 2 N um 10 cm. Zeichne den F-s-Graphen für Verlängerungen bis 10 cm (waagerecht: s in cm, senkrecht: F in N).',
        x2: 5, y2: 1, xMax: 10, yMax: 4,
        sol: 'Gerade durch (0|0) und (5|1)',
        expl: 'Die Punkte (5|1) und (10|2) liegen auf einer Ursprungsgeraden mit der Steigung 0,2 N/cm. Diese Feder ist weich: Man braucht wenig Kraft für viel Dehnung.',
      },
    ])
    return coordinateDrawTask({
      dedupeKey: `${KEY}-fe-graph-zeichnen-${s.id}`,
      question: s.q,
      solutionScene: sceneLine(0, 0, s.x2, s.y2, s.xMax, s.yMax),
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Werkzeug Gerade: tippe zwei Punkte, die auf der Geraden liegen.',
      snap: 'integer',
      solution: s.sol,
      explanation: s.expl,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Das F-s-Diagramm einer Feder (waagerecht: s in cm, senkrecht: F in N) enthält den Messpunkt P(4|2): Bei 2 N ist die Feder 4 cm länger. Die Feder folgt dem Hookeschen Gesetz. Wo liegt der Punkt für 3 N?',
        fx: 4, fy: 2, x: 6, y: 3,
        expl: 'F und s sind proportional. 3 N ist das 1,5-Fache von 2 N, also gehört die 1,5-fache Verlängerung dazu: 1,5 · 4 cm = 6 cm. Punkt (6|3).',
      },
      {
        id: 'b',
        q: 'Im F-s-Diagramm einer Feder (waagerecht: s in cm, senkrecht: F in N) ist P(3|2) eingezeichnet: Bei 2 N ist die Feder 3 cm länger. Die Feder folgt dem Hookeschen Gesetz. Wo liegt der Punkt für 4 N?',
        fx: 3, fy: 2, x: 6, y: 4,
        expl: 'Verdoppelt man die Kraft von 2 N auf 4 N, verdoppelt sich auch die Verlängerung von 3 cm auf 6 cm. Punkt (6|4).',
      },
    ])
    return coordinateClickTask({
      question: s.q,
      x: s.x,
      y: s.y,
      xRange: [0, 10],
      yRange: [0, 6],
      cellSize: 34,
      markers: [{ x: s.fx, y: s.fy, label: 'P' }],
      instruction: 'Tippe auf den gesuchten Punkt im Diagramm:',
      solution: `(${s.x}|${s.y})`,
      explanation: s.expl,
      fachwissen: {
        text: 'Im F-s-Diagramm liegen die Messpunkte einer Feder auf einer Ursprungsgeraden. Aus einem bekannten Punkt kann man weitere Punkte bestimmen, weil F und s zueinander proportional sind: Doppelte Kraft bedeutet doppelte Verlängerung.',
      },
      dedupeKey: `${KEY}-fe-diagramm-lesen-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      { id: 'a', D: 40, F: 6, s: 15 },
      { id: 'b', D: 50, F: 2, s: 4 },
      { id: 'c', D: 25, F: 3, s: 12 },
    ])
    return valueTask({
      question: `Eine Schraubenfeder mit der Federhärte D = ${s.D} N/m wird durch eine Kraft von ${s.F} N gedehnt. Um wie viel Zentimeter verlängert sie sich?`,
      answerKind: 'integer',
      unit: 'cm',
      value: s.s,
      solution: `${s.s} cm`,
      explanation: `s = F : D = ${s.F} N : ${s.D} N/m = ${s.F / s.D} m = ${s.s} cm.`,
      fachwissen: {
        text: 'Aus dem Hookeschen Gesetz F = D · s folgt für die Verlängerung s = F : D. Rechnet man mit D in N/m, erhält man s in Metern. Für Zentimeter multipliziert man mit 100.',
      },
      dedupeKey: `${KEY}-fe-verlaengerung-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      { id: 'a', m: 200, F: 2, s: 8, D: 25 },
      { id: 'b', m: 500, F: 5, s: 10, D: 50 },
      { id: 'c', m: 150, F: 1.5, s: 5, D: 30 },
    ])
    const fTxt = String(s.F).replace('.', ',')
    return valueTask({
      question: `Ein Wägestück der Masse ${s.m} g verlängert eine Feder um ${s.s} cm (g = 10 N/kg). Berechne die Federhärte D in N/m.`,
      answerKind: 'integer',
      unit: 'N/m',
      value: s.D,
      solution: `${s.D} N/m`,
      explanation: `Gewichtskraft: F = ${s.m / 1000} kg · 10 N/kg = ${fTxt} N. Verlängerung: ${s.s} cm = ${s.s / 100} m. D = F : s = ${fTxt} N : ${s.s / 100} m = ${s.D} N/m.`,
      fachwissen: {
        text: 'Die Federhärte erhält man aus einer Messung als D = F : s. Dabei muss man die Masse über F = m · g in eine Kraft umrechnen und die Verlängerung in Meter angeben. D beschreibt, wie viel Kraft pro Meter Verlängerung nötig ist.',
      },
      dedupeKey: `${KEY}-fe-haerte-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'fe-messreihe-proportional',
      q: 'Messreihe einer Feder: 1 N → 3 cm, 2 N → 6 cm, 3 N → 9 cm, 4 N → 12 cm. Was lässt sich daraus schließen?',
      correct: 'Die Verlängerung ist proportional zur Kraft; der Quotient F : s ist konstant.',
      wrong: [
        'Die Verlängerung nimmt mit wachsender Kraft ab.',
        'Die Verlängerung ist unabhängig von der Kraft.',
        'Der Quotient F : s wird mit wachsender Kraft immer größer.',
      ],
      expl: 'Jede Verdopplung der Kraft verdoppelt die Verlängerung, und F : s = 1 N : 3 cm bleibt in jeder Zeile gleich. Das ist das Hookesche Gesetz.',
      fw: 'Ein Hinweis auf Proportionalität ist, dass der Quotient zweier Größen in einer Messreihe konstant bleibt. Beim Hookeschen Gesetz ist F : s = D, also die Federhärte. Der Graph ist eine Gerade durch den Ursprung.',
    }),
  (rng) =>
    mc(rng, {
      key: 'fe-ausreisser',
      q: 'Zu einer Feder wurden diese Wertepaare (F | s) gemessen: (1 N | 2 cm), (2 N | 4 cm), (3 N | 7 cm), (4 N | 8 cm). Welches Wertepaar passt nicht zu einer Feder nach Hooke?',
      correct: '(3 N | 7 cm)',
      wrong: ['(1 N | 2 cm)', '(2 N | 4 cm)', '(4 N | 8 cm)'],
      expl: 'Aus den anderen Paaren folgt 2 cm pro Newton. Bei 3 N müssten es 6 cm sein, gemessen wurden 7 cm. Das ist ein Ausreißer, vermutlich ein Ablesefehler.',
      fw: 'Bei einer Feder nach Hooke ist die Verlängerung proportional zur Kraft. Ein Messpunkt, der deutlich von der Geraden durch den Ursprung abweicht, ist ein Ausreißer und sollte überprüft werden.',
    }),
  (rng) =>
    mc(rng, {
      key: 'fe-elastizitaetsgrenze',
      q: 'Eine Feder wird so weit gedehnt, dass sie danach nicht mehr in ihre Anfangslänge zurückgeht. Was ist geschehen?',
      correct: 'Die Elastizitätsgrenze wurde überschritten; das Hookesche Gesetz gilt dann nicht mehr.',
      wrong: [
        'Die Federhärte D ist durch die Dehnung größer geworden, das Gesetz gilt aber weiter.',
        'Die Masse der Feder hat zugenommen.',
        'Die Gewichtskraft des Wägestücks hat sich verändert.',
      ],
      expl: 'Jede Feder verformt sich nur bis zu einer Grenze elastisch. Darüber bleibt eine dauerhafte Verformung zurück, und F und s sind nicht mehr proportional.',
      fw: 'Das Hookesche Gesetz F = D · s gilt nur innerhalb der Elastizitätsgrenze. Wird sie überschritten, verformt sich die Feder bleibend (plastisch). Die Feder ist dann für Kraftmessungen unbrauchbar.',
    }),
  (rng) =>
    mc(rng, {
      key: 'fe-zwei-federn',
      q: 'Feder A wird bei 2 N um 4 cm gedehnt, Feder B bei 2 N nur um 2 cm. Welche Aussage ist richtig?',
      correct: 'Feder B ist härter: Sie hat mit 1 N/cm die größere Federhärte.',
      wrong: [
        'Feder A ist härter, weil sie sich stärker dehnt.',
        'Beide Federn haben dieselbe Federhärte, weil dieselbe Kraft wirkt.',
        'Feder B hat die kleinere Federhärte, weil sie sich weniger verlängert.',
      ],
      expl: 'D_A = 2 N : 4 cm = 0,5 N/cm, D_B = 2 N : 2 cm = 1 N/cm. Die Feder mit der größeren Federhärte verlängert sich bei gleicher Kraft weniger.',
      fw: 'Die Federhärte D = F : s ist größer, wenn bei gleicher Kraft die Verlängerung kleiner ist. Harte Federn setzen einer Dehnung mehr Widerstand entgegen als weiche.',
    }),
  (rng) => {
    const s = pick(rng, [
      { id: 'a', D: 100, F: 10, s: 10 },
      { id: 'b', D: 50, F: 5, s: 10 },
    ])
    return valueTask({
      question: `Ein Federkraftmesser hat den Messbereich 0 bis ${s.F} N. Die Feder im Inneren hat die Federhärte D = ${s.D} N/m. Wie lang ist die Skala (Verlängerung bei Höchstlast) in cm?`,
      answerKind: 'integer',
      unit: 'cm',
      value: s.s,
      solution: `${s.s} cm`,
      explanation: `s = F : D = ${s.F} N : ${s.D} N/m = ${s.F / s.D} m = ${s.s} cm.`,
      fachwissen: {
        text: 'Die Länge der Skala eines Kraftmessers ist die Verlängerung bei der größten messbaren Kraft: s = F_max : D. Eine weichere Feder liefert eine längere Skala und damit eine genauere Ablesung.',
      },
      dedupeKey: `${KEY}-fe-skalenlaenge-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'fe-skala-gleichmaessig',
      q: 'Warum haben Federkraftmesser eine Skala mit gleich großen Abschnitten?',
      correct: 'Weil die Verlängerung der Feder proportional zur Kraft ist.',
      wrong: [
        'Weil die Feder bei großen Kräften steifer wird.',
        'Weil die Feder bei kleinen Kräften besonders weich ist.',
        'Weil die Gewichtskraft nach unten hin zunimmt.',
      ],
      expl: 'Nach Hooke gehört zu jeder zusätzlichen Kraft von 1 N dieselbe zusätzliche Verlängerung. Darum sind die Skalenabschnitte gleich lang.',
      fw: 'Wegen F = D · s ist die Verlängerung proportional zur Kraft. Eine lineare Skala lässt sich dadurch einfach herstellen: Man misst die Länge für 1 N und teilt die Skala gleichmäßig weiter.',
    }),
  () =>
    valueTask({
      question:
        'Ein Pkw mit der Gesamtmasse 1200 kg (g = 10 N/kg) steht auf vier gleich belasteten Federn mit je D = 30 000 N/m. Wie weit federt jede Feder ein (in cm)?',
      answerKind: 'integer',
      unit: 'cm',
      value: 10,
      solution: '10 cm',
      explanation: 'Gewichtskraft: 1200 kg · 10 N/kg = 12 000 N. Auf jede Feder entfallen 3000 N. s = F : D = 3000 N : 30 000 N/m = 0,1 m = 10 cm.',
      fachwissen: {
        text: 'Bei mehreren gleich belasteten Federn teilt sich die Gewichtskraft gleichmäßig auf. Jede Feder verkürzt sich nach s = F : D. Fahrzeugfedern haben große Federhärten, damit sie große Kräfte mit kleinen Wegen tragen.',
      },
      dedupeKey: `${KEY}-fe-pkw-einfedern`,
    }),
  () =>
    dragDropSortTask({
      question: 'Ordne die Schritte, um die Kraft-Verlängerungs-Messreihe einer Schraubenfeder aufzunehmen.',
      items: [
        { label: 'Feder aufhängen und die Anfangslänge ohne Last ablesen', value: 0 },
        { label: 'Ein Wägestück anhängen', value: 1 },
        { label: 'Die neue Länge ablesen und die Verlängerung berechnen', value: 2 },
        { label: 'Kraft und Verlängerung in die Messtabelle eintragen', value: 3 },
        { label: 'Weitere Wägestücke anhängen und die Messung wiederholen', value: 4 },
      ],
      correctOrder: [0, 1, 2, 3, 4],
      solution: 'Anfangslänge → Wägestück → Verlängerung → Tabelle → weitere Messung',
      explanation: 'Erst die Anfangslänge, dann belasten, ablesen und notieren, anschließend mit größerer Last wiederholen.',
      fachwissen: {
        text: 'Für das Hookesche Gesetz misst man die Verlängerung s = Länge unter Last − Anfangslänge. Dazu muss die Anfangslänge der unbelasteten Feder vorher bekannt sein. Mehrere Messpunkte machen die Gerade im Diagramm sichtbar.',
      },
      dedupeKey: `${KEY}-fe-versuchsablauf`,
    }),
  (rng) =>
    pairs(rng, {
      key: 'fe-groessen',
      q: 'Ordne jedem Formelzeichen die Größe samt Einheit zu.',
      left: ['F', 'D', 's'],
      right: ['Federkraft in N', 'Federhärte in N/m', 'Verlängerung der Feder in m'],
      expl: 'F ist die Kraft (Newton), D die Federhärte (Newton pro Meter), s die Verlängerung (Meter).',
      fw: 'Im Hookeschen Gesetz F = D · s steht F für die Federkraft in N, D für die Federhärte in N/m und s für die Verlängerung in m. Die Einheit von D ergibt sich aus N : m.',
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Hooke-Versuch: Eine Schraubenfeder wird mit einem Kraftmesser (Messbereich 0 bis 5 N) auseinandergezogen, bis sie 6 cm länger ist. Welche Kraft zeigt der Kraftmesser?',
        max: 5, major: 1, minor: 0.2, value: 3.4,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 1 N) liegen fünf Skalenabschnitte, ein Abschnitt entspricht 0,2 N. Der Zeiger steht bei 3,4 N; die Feder hat demnach etwa D = 3,4 N : 0,06 m ≈ 57 N/m.',
      },
      {
        id: 'b',
        q: 'Eine weiche Feder wird mit einem Kraftmesser (Messbereich 0 bis 2 N) um 10 cm gedehnt. Welche Kraft liest du am Kraftmesser ab?',
        max: 2, major: 0.5, minor: 0.1, value: 1.3,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 0,5 N) liegen fünf Skalenabschnitte, ein Abschnitt entspricht 0,1 N. Der Zeiger steht bei 1,3 N; bei 10 cm Verlängerung ergibt das D = 13 N/m.',
      },
      {
        id: 'c',
        q: 'Eine harte Feder wird mit einem Kraftmesser (Messbereich 0 bis 20 N) um 2 cm gedehnt. Lies die Kraft ab.',
        max: 20, major: 5, minor: 1, value: 9,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 5 N) liegen fünf Skalenabschnitte, ein Abschnitt entspricht 1 N. Der Zeiger steht bei 9 N; bei 2 cm Verlängerung ergibt das D = 450 N/m.',
      },
    ])
    return withFw(
      meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'read',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `${KEY}-fe-kraftmesser-lesen-${s.id}`,
      }),
      'Beim Hooke-Versuch misst man die Kraft, die nötig ist, um die Feder um eine bestimmte Strecke zu dehnen. Der Kraftmesser zeigt die Federkraft direkt an; aus Kraft und Verlängerung lässt sich dann die Federhärte D = F : s bestimmen.',
    )
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Eine Feder hat die Federhärte D = 50 N/m. Sie soll um 6 cm gedehnt werden. Stelle am Kraftmesser (Messbereich 0 bis 5 N) die dafür nötige Kraft ein.',
        max: 5, major: 1, minor: 0.5, value: 3,
        expl: 'F = D · s = 50 N/m · 0,06 m = 3 N. Der Zeiger muss auf 3 N stehen.',
      },
      {
        id: 'b',
        q: 'Eine weiche Feder (D = 20 N/m) soll um 12 cm gedehnt werden. Stelle am Kraftmesser (Messbereich 0 bis 5 N) die nötige Kraft ein.',
        max: 5, major: 1, minor: 0.2, value: 2.4,
        expl: 'F = D · s = 20 N/m · 0,12 m = 2,4 N. Der Zeiger muss auf 2,4 N stehen.',
      },
    ])
    return withFw(
      meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'set',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `Zeiger bei ${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `${KEY}-fe-kraftmesser-einstellen-${s.id}`,
      }),
      'Nach dem Hookeschen Gesetz F = D · s gehört zu jeder Verlängerung eine bestimmte Kraft. Man rechnet die Verlängerung zuerst in Meter um und überträgt das Ergebnis dann auf die Skala des Kraftmessers.',
    )
  },
)

// ═══ 5. Hebelgesetz (leeres Thema) ═════════════════════════════════════════════
// Disjunkt zu ph-k7-lbw-hebel (Wippe mit F₁, l₁, l₂; Formel-MC; Schere; Slots).
// Hier: Brechstange, Schubkarre, Schraubenschlüssel, Balkenwaage, Lochstab, Weg am Hebel,
// einseitig/zweiseitig, Werkzeuge, Armlängen.

const hebel: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Den Deckel einer Farbdose hebelst du mit einem Schraubendreher auf. Der Dosenrand dient als Drehpunkt. Der Deckelrand wirkt 1,0 cm vom Drehpunkt entfernt mit 90 N auf den Schraubendreher, deine Hand drückt 15 cm vom Drehpunkt entfernt auf den Griff. Welche Kraft musst du aufbringen?',
        F: 6,
        expl: 'F · 15 cm = 90 N · 1,0 cm → F = 90 N·cm : 15 cm = 6 N.',
      },
      {
        id: 'b',
        q: 'Am Bremshebel eines Fahrrads drückt die Hand 9 cm vom Drehpunkt entfernt mit 30 N. Das Bremsseil greift 3 cm vom Drehpunkt entfernt am Hebel an. Mit welcher Kraft zieht der Hebel am Bremsseil?',
        F: 90,
        expl: 'F_Seil · 3 cm = 30 N · 9 cm → F_Seil = 270 N·cm : 3 cm = 90 N.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.F,
      solution: `${s.F} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Am Hebel im Gleichgewicht gilt: Kraft mal Kraftarm gleich Last mal Lastarm, also F · l_K = F_L · l_L. Die Arme werden vom Drehpunkt aus gemessen. Je länger der Kraftarm im Vergleich zum Lastarm, desto kleiner ist die nötige Kraft.',
      },
      dedupeKey: `${KEY}-hb-kraftarm-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Auf einer Wippe sitzt Anna (Gewichtskraft 400 N) 1,5 m vom Drehpunkt entfernt. Auf der anderen Seite sitzt Ben mit der Gewichtskraft 300 N. In welchem Abstand vom Drehpunkt muss Ben sitzen, damit die Wippe waagerecht im Gleichgewicht ist?',
        L: 2,
        expl: '400 N · 1,5 m = 300 N · l → l = 600 N·m : 300 N = 2,0 m.',
      },
      {
        id: 'b',
        q: 'Ein Vater (Gewichtskraft 750 N) sitzt 0,5 m vom Drehpunkt einer Wippe entfernt. Sein Kind hat die Gewichtskraft 250 N und sitzt auf der anderen Seite. In welchem Abstand vom Drehpunkt muss das Kind sitzen, damit die Wippe im Gleichgewicht ist?',
        L: 1.5,
        expl: '750 N · 0,5 m = 250 N · l → l = 375 N·m : 250 N = 1,5 m.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'decimal',
      unit: 'm',
      value: s.L,
      eps: 0.01,
      solution: `${String(s.L).replace('.', ',')} m`,
      explanation: s.expl,
      fachwissen: {
        text: 'Die Wippe ist ein zweiseitiger Hebel: Der Drehpunkt liegt zwischen den beiden Sitzen. Im Gleichgewicht gilt F₁ · l₁ = F₂ · l₂. Wer leichter ist, muss weiter vom Drehpunkt entfernt sitzen.',
      },
      dedupeKey: `${KEY}-hb-wippe-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Eine Radmutter muss so angezogen werden, dass das Produkt aus Kraft und Hebelarm 120 N·m beträgt. Der Schraubenschlüssel hat einen wirksamen Hebelarm von 0,30 m. Welche Kraft ist am Griff nötig?',
        F: 400,
        expl: 'F · 0,30 m = 120 N·m → F = 120 N·m : 0,30 m = 400 N.',
      },
      {
        id: 'b',
        q: 'Dieselbe Radmutter (Produkt aus Kraft und Hebelarm 120 N·m) wird mit einem Rohr verlängert, sodass der wirksame Hebelarm 0,60 m beträgt. Welche Kraft ist jetzt nötig?',
        F: 200,
        expl: 'F · 0,60 m = 120 N·m → F = 120 N·m : 0,60 m = 200 N. Doppelter Hebelarm, halbe Kraft.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.F,
      solution: `${s.F} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Um eine Schraube zu drehen, kommt es auf das Produkt aus Kraft und Hebelarm an. Bei gleichem Produkt ist die nötige Kraft umso kleiner, je länger der Hebelarm ist. Deshalb verwenden Monteure lange Schraubenschlüssel oder Verlängerungsrohre.',
      },
      dedupeKey: `${KEY}-hb-schluessel-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Ein Waagebalken ist am Drehpunkt gelagert. Links hängt im Abstand 20 cm ein Stück mit 50 g. Rechts hängt im Abstand 25 cm ein zweites Stück, und der Balken steht waagerecht. Welche Masse hat das zweite Stück (in g)?',
        m: 40,
        expl: '50 g · 20 cm = m · 25 cm → m = 1000 g·cm : 25 cm = 40 g.',
      },
      {
        id: 'b',
        q: 'Auf der linken Seite eines Waagebalkens hängt im Abstand 15 cm vom Drehpunkt ein Körper mit 60 g. Auf der rechten Seite hängt im Abstand 10 cm ein weiterer Körper. Der Balken ist im Gleichgewicht. Welche Masse hat der rechte Körper (in g)?',
        m: 90,
        expl: '60 g · 15 cm = m · 10 cm → m = 900 g·cm : 10 cm = 90 g.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'g',
      value: s.m,
      solution: `${s.m} g`,
      explanation: s.expl,
      fachwissen: {
        text: 'Hängen die Körper am selben Ort, sind ihre Gewichtskräfte proportional zu den Massen. Deshalb kann man das Hebelgesetz auch mit Massen schreiben: m₁ · l₁ = m₂ · l₂. Der Körper mit dem kürzeren Hebelarm muss die größere Masse haben.',
      },
      dedupeKey: `${KEY}-hb-balken-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Am Lochstab hängen links 4 Wägestücke am 3. Loch (Entfernung vom Drehpunkt: 3 Lochabstände). Rechts hängen Wägestücke am 6. Loch, der Stab ist waagerecht. Wie viele Wägestücke hängen rechts?',
        n: 2,
        expl: '4 · 3 = n · 6 → n = 12 : 6 = 2.',
      },
      {
        id: 'b',
        q: 'An einem Lochstab hängen links 6 Wägestücke am 2. Loch. Rechts hängen Wägestücke am 4. Loch, und der Stab ist im Gleichgewicht. Wie viele sind es?',
        n: 3,
        expl: '6 · 2 = n · 4 → n = 12 : 4 = 3.',
      },
      {
        id: 'c',
        q: 'Am Lochstab hängt links 1 Wägestück am 6. Loch. Rechts soll der Stab durch Wägestücke am 2. Loch ausgeglichen werden. Wie viele Wägestücke braucht man?',
        n: 3,
        expl: '1 · 6 = n · 2 → n = 6 : 2 = 3.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      value: s.n,
      solution: `${s.n}`,
      explanation: s.expl,
      fachwissen: {
        text: 'Im Schülerversuch am Lochstab zählt man Wägestücke und Lochabstände. Im Gleichgewicht ist die Zahl der Wägestücke links mal ihr Lochabstand gleich der Zahl rechts mal deren Lochabstand. Das ist das Hebelgesetz in einer anschaulichen Form.',
      },
      dedupeKey: `${KEY}-hb-lochstab-${s.id}`,
    })
  },
  () =>
    numberLineTask({
      dedupeKey: `${KEY}-hb-kraftarm-zahlenstrahl`,
      question:
        'Eine Last von 600 N wirkt im Abstand 0,2 m vom Drehpunkt eines Hebels. Mit einer Kraft von 150 N soll das Gleichgewicht hergestellt werden. Markiere den nötigen Kraftarm in m auf dem Zahlenstrahl.',
      min: 0,
      max: 1.2,
      step: 0.1,
      decimals: 1,
      labelStep: 0.2,
      value: 0.8,
      eps: 0.05,
      solution: '0,8 m',
      explanation: '150 N · l_K = 600 N · 0,2 m → l_K = 120 N·m : 150 N = 0,8 m.',
    }),
  (rng) =>
    mc(rng, {
      key: 'hb-kraftarm-verdoppeln',
      q: 'Bei einem Hebel mit gleicher Last und gleichem Lastarm wird der Kraftarm von 20 cm auf 40 cm verlängert. Wie ändert sich die nötige Kraft für das Gleichgewicht?',
      correct: 'Sie halbiert sich.',
      wrong: ['Sie verdoppelt sich.', 'Sie bleibt gleich.', 'Sie wird auf ein Viertel kleiner.'],
      expl: 'Das Produkt F · l_K muss gleich bleiben (= F_L · l_L). Wird l_K doppelt so groß, muss F halb so groß werden.',
      fw: 'Bei festem Produkt aus Last und Lastarm sind Kraft und Kraftarm umgekehrt proportional: Verdoppelt man den Kraftarm, halbiert sich die nötige Kraft. Das nutzt man bei langen Hebeln, um Kraft zu sparen.',
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Der Schwengel einer Handpumpe ist am Griff 60 cm vom Drehpunkt entfernt, die Kolbenstange greift 15 cm vom Drehpunkt an. Der Griff wird 20 cm nach unten gedrückt. Um welche Strecke bewegt sich die Kolbenstange (in cm)?',
        v: 5,
        expl: 'Die Wege verhalten sich wie die Abstände vom Drehpunkt: 15 : 60 = 1 : 4. Die Kolbenstange legt nur ein Viertel des Weges zurück: 20 cm : 4 = 5 cm.',
      },
      {
        id: 'b',
        q: 'An einer Balkenwaage ist der längere Arm 45 cm lang, der kürzere Arm 9 cm. Das Ende des längeren Arms senkt sich um 15 cm. Um wie viel hebt sich das Ende des kürzeren Arms (in cm)?',
        v: 3,
        expl: 'Die Wege verhalten sich wie die Armlängen: 9 : 45 = 1 : 5. Das kurze Ende bewegt sich nur ein Fünftel so weit: 15 cm : 5 = 3 cm.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'cm',
      value: s.v,
      solution: `${s.v} cm`,
      explanation: s.expl,
      fachwissen: {
        text: 'Am Hebel verhalten sich die Wege wie die Hebelarme. Was man an Kraft spart, muss man an Weg zusetzen: Der längere Arm bewegt sich weiter als der kürzere Arm.',
      },
      dedupeKey: `${KEY}-hb-weg-${s.id}`,
    })
  },
  (rng) =>
    classifySlotsTask(rng, {
      dedupeKey: `${KEY}-hb-hebelart-geraete`,
      question: 'Ordne jedes Gerät der Hebelart zu.',
      slotLabels: ['zweiseitiger Hebel', 'einseitiger Hebel'],
      itemLabels: ['Wippe', 'Zuckerzange', 'Balkenwaage', 'Gartenschaufel beim Anheben', 'Haushaltsschere', 'Türklinke'],
      correctSlots: [0, 1, 0, 1, 0, 1],
      solution:
        'Wippe, Balkenwaage, Haushaltsschere: zweiseitig; Zuckerzange, Gartenschaufel, Türklinke: einseitig.',
      explanation:
        'Beim zweiseitigen Hebel liegt der Drehpunkt zwischen den Angriffspunkten von Kraft und Last (Wippe, Waage, Schere). Beim einseitigen Hebel liegt der Drehpunkt an einem Ende (Zange am Gelenk, Schaufel an der oberen Hand, Klinke an der Achse), und Kraft und Last wirken auf derselben Seite.',
      fachwissen: {
        text: 'Beim zweiseitigen Hebel greifen Kraft und Last auf verschiedenen Seiten des Drehpunkts an. Beim einseitigen Hebel liegen beide auf einer Seite, der Drehpunkt sitzt am Ende. Für beide Hebelarten gilt das Hebelgesetz F · l_K = F_L · l_L.',
      },
    }),
  () =>
    ms({
      key: 'hb-gleichgewicht-faelle',
      q: 'An einem Hebel hängen links und rechts vom Drehpunkt Gewichte. In welchen Fällen ist der Hebel im Gleichgewicht? (mehrere möglich)',
      correct: [
        'links 4 N im Abstand 30 cm, rechts 6 N im Abstand 20 cm',
        'links 10 N im Abstand 12 cm, rechts 5 N im Abstand 24 cm',
        'links 8 N im Abstand 15 cm, rechts 6 N im Abstand 20 cm',
      ],
      wrong: [
        'links 5 N im Abstand 40 cm, rechts 8 N im Abstand 20 cm',
        'links 3 N im Abstand 10 cm, rechts 3 N im Abstand 20 cm',
      ],
      solution: 'Gleichgewicht, wenn F₁ · l₁ = F₂ · l₂ gilt: 120 = 120, 120 = 120 und 120 = 120.',
      expl:
        'Man vergleicht die Produkte aus Kraft und Abstand: 4 · 30 = 120 und 6 · 20 = 120; 10 · 12 = 120 und 5 · 24 = 120; 8 · 15 = 120 und 6 · 20 = 120. Bei 5 · 40 = 200 gegen 8 · 20 = 160 sowie bei 3 · 10 = 30 gegen 3 · 20 = 60 sind die Produkte verschieden.',
      fw: 'Ein Hebel ist im Gleichgewicht, wenn die Drehwirkung auf beiden Seiten gleich groß ist, also wenn Kraft mal Abstand auf beiden Seiten denselben Wert ergibt. Gleiche Kräfte genügen nicht, wenn die Abstände verschieden sind.',
    }),
  () =>
    dragDropSlotsTask({
      dedupeKey: `${KEY}-hb-hebelgesetz-bausteine`,
      question:
        'Baue das Hebelgesetz für eine Kraft F_K am Kraftarm l_K und eine Last F_L am Lastarm l_L. Einen Block brauchst du nicht.',
      items: [
        { label: 'F_K · l_K', value: 0 },
        { label: '=', value: 1 },
        { label: 'F_L · l_L', value: 2 },
        { label: 'F_K + l_L', value: 3 },
      ],
      correctSlots: [0, 1, 2],
      solution: 'F_K · l_K = F_L · l_L',
      explanation: 'Im Gleichgewicht sind die Produkte aus Kraft und zugehörigem Hebelarm auf beiden Seiten gleich.',
      checkMode: 'endsSwap',
      fachwissen: {
        text: 'Das Hebelgesetz vergleicht Produkte, keine Summen: Kraft mal Kraftarm ist gleich Last mal Lastarm. Man darf beide Seiten vertauschen, ohne dass sich die Aussage ändert.',
      },
    }),
  (rng) =>
    pairs(rng, {
      key: 'hb-armlaengen-folgen',
      q: 'Ordne jeder Veränderung am Hebel die Folge für die nötige Kraft zu (Last und Lastarm bleiben gleich).',
      left: ['Kraftarm doppelt so lang', 'Kraftarm halb so lang', 'Kraftarm gleich dem Lastarm'],
      right: [
        'Die nötige Kraft halbiert sich.',
        'Die nötige Kraft verdoppelt sich.',
        'Die nötige Kraft ist gleich der Last.',
      ],
      cause: ['Veränderung', 'Folge'],
      expl: 'Kraft und Kraftarm sind umgekehrt proportional: doppelter Arm → halbe Kraft, halber Arm → doppelte Kraft; sind beide Arme gleich lang, muss F = F_L gelten.',
      fw: 'Aus F · l_K = F_L · l_L folgt F = F_L · l_L : l_K. Das Verhältnis der Arme bestimmt, wie viel Kraft man spart. Sind beide Arme gleich lang, wirkt der Hebel nur als Umlenkung.',
    }),
  (rng) =>
    mc(rng, {
      key: 'hb-wippe-abstaende',
      q: 'Ein Erwachsener (Gewichtskraft 800 N) und ein Kind (Gewichtskraft 200 N) wippen im Gleichgewicht. Wie verhalten sich ihre Abstände zum Drehpunkt?',
      correct: 'Das Kind sitzt viermal so weit vom Drehpunkt entfernt wie der Erwachsene.',
      wrong: [
        'Das Kind sitzt halb so weit vom Drehpunkt entfernt wie der Erwachsene.',
        'Beide sitzen gleich weit vom Drehpunkt entfernt.',
        'Das Kind sitzt doppelt so weit vom Drehpunkt entfernt wie der Erwachsene.',
      ],
      expl:
        'Aus 800 N · l₁ = 200 N · l₂ folgt l₂ = 4 · l₁. Die Kraft des Kindes ist viermal kleiner, deshalb muss sein Hebelarm viermal länger sein.',
      fw: 'Beim Hebelgleichgewicht verhalten sich die Hebelarme umgekehrt wie die Kräfte. Eine kleinere Kraft braucht also einen größeren Abstand vom Drehpunkt, um dieselbe Drehwirkung zu erzeugen.',
    }),
)

// ═══ 6. Reibung (Ergänzung) ═══════════════════════════════════════════════════
// Parent: Richtung der Reibung (Bild), Haft/Gleit definiert, glatter Untergrund, Multi-Select.
// Hier: Abhängigkeiten, Verdoppeln, Haft vs. Gleit, Messprotokoll (Diagramm), nützlich/schädlich,
// Maßnahmen, Rollreibung, Reihenfolge der Reibungsarten, Alltagsfolgen.

const reibungNeu: Topic['generate'] = mixedVariants(
  (rng) =>
    mc(rng, {
      key: 'rb-auflageflaeche',
      q: 'Ein Quader wird einmal auf seiner großen Fläche und einmal auf einer kleinen Seitenfläche gleichmäßig über denselben Tisch gezogen. Was zeigt der Kraftmesser?',
      correct: 'Etwa dieselbe Gleitreibungskraft in beiden Fällen.',
      wrong: [
        'Auf der großen Fläche eine deutlich größere Kraft.',
        'Auf der kleinen Fläche eine deutlich größere Kraft.',
        'Auf der kleinen Fläche gar keine Reibungskraft.',
      ],
      expl:
        'Die Gleitreibungskraft hängt von der Anpresskraft und von der Beschaffenheit der Flächen ab, nicht von der Größe der Auflagefläche. Beide Male drückt der Quader mit derselben Gewichtskraft auf den Tisch.',
      fw: 'Die Gleitreibungskraft ist nahezu unabhängig von der Größe der Berührungsfläche. Entscheidend sind die Anpresskraft senkrecht zur Unterlage und die Rauigkeit der beiden aufeinander gleitenden Flächen.',
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'zwei',
        q: 'Ein Holzklotz wird gleichmäßig über einen Tisch gezogen; der Kraftmesser zeigt 4 N. Nun legt man einen zweiten, gleichen Klotz obenauf und zieht wieder gleichmäßig. Wie groß ist die Gleitreibungskraft jetzt?',
        v: 8,
        expl: 'Zwei Klötze drücken doppelt so stark auf den Tisch (doppelte Anpresskraft). Die Reibungskraft verdoppelt sich: 2 · 4 N = 8 N.',
      },
      {
        id: 'drei',
        q: 'Ein Ziegelstein wird mit 5 N gleichmäßig über den Boden gezogen. Anschließend zieht man drei gleiche Ziegelsteine aufeinander gestapelt über denselben Boden. Mit welcher Kraft muss man nun ziehen?',
        v: 15,
        expl: 'Drei Steine drücken dreimal so stark auf den Boden. Die Gleitreibungskraft wird dreimal so groß: 3 · 5 N = 15 N.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.v,
      solution: `${s.v} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Die Gleitreibungskraft ist proportional zur Anpresskraft, mit der der Körper senkrecht auf die Unterlage drückt. Verdoppelt man die Anpresskraft, verdoppelt sich die Reibungskraft. Bei gleicher Unterlage hängt der Faktor nur von den Oberflächen ab.',
      },
      dedupeKey: `${KEY}-rb-anpresskraft-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'rb-haft-gleit-vergleich',
      q: 'Ein Klotz beginnt bei 6 N zu rutschen. Danach muss man nur noch mit 4 N ziehen, damit er gleichmäßig weitergleitet. Was folgt daraus?',
      correct: 'Die größte Haftreibungskraft ist größer als die Gleitreibungskraft.',
      wrong: [
        'Die Gleitreibungskraft ist größer als die größte Haftreibungskraft.',
        'Haft- und Gleitreibungskraft sind immer gleich groß.',
        'Beim Rutschen wirkt keine Reibungskraft mehr.',
      ],
      expl:
        'Die Zugkraft muss zuerst die größte Haftreibungskraft (6 N) überwinden. Beim gleichmäßigen Gleiten hält die Zugkraft nur der Gleitreibungskraft (4 N) das Gleichgewicht.',
      fw: 'Die größte Haftreibungskraft ist in der Regel größer als die Gleitreibungskraft. Deshalb braucht man zum Losbrechen mehr Kraft als zum Weiterschieben. Beim gleichmäßigen Gleiten ist die Zugkraft gleich der Gleitreibungskraft.',
    }),
  () =>
    barChartTask({
      question:
        'Ein Holzklotz mit der Gewichtskraft 10 N wird gleichmäßig über vier verschiedene Untergründe gezogen. Messprotokoll der Zugkraft: Parkett 4 N, Teppich 7 N, Gummimatte 9 N, Eis 1 N. Stelle die Gleitreibungskräfte im Säulendiagramm dar.',
      categories: ['Parkett', 'Teppich', 'Gummimatte', 'Eis'],
      data: [4, 7, 9, 1],
      yMax: 10,
      step: 1,
      yLabel: 'Reibungskraft in N',
      solution: 'Parkett 4 N, Teppich 7 N, Gummimatte 9 N, Eis 1 N',
      explanation:
        'Beim gleichmäßigen Ziehen ist die Zugkraft gleich der Gleitreibungskraft. Raue Untergründe wie die Gummimatte erzeugen die größte Reibung, Eis die kleinste.',
      dedupeKey: `${KEY}-rb-untergruende-diagramm`,
    }),
  (rng) =>
    classifySlotsTask(rng, {
      dedupeKey: `${KEY}-rb-nuetzlich-unerwuenscht`,
      question: 'Ist die Reibung in diesen Situationen nützlich oder unerwünscht?',
      slotLabels: ['nützlich', 'unerwünscht'],
      itemLabels: [
        'Schuhsohle beim Gehen',
        'Kolben im Motorzylinder',
        'Bremsbelag an der Scheibenbremse',
        'Fahrradkette ohne Schmierung',
        'Streichholzkopf an der Reibfläche',
        'Kufen eines Rennrodels auf der Eisbahn',
      ],
      correctSlots: [0, 1, 0, 1, 0, 1],
      solution:
        'Nützlich: Schuhsohle, Bremsbelag, Streichholz. Unerwünscht: Kolben, ungeschmierte Kette, Rennrodel-Kufen.',
      explanation:
        'Beim Gehen, Bremsen und Anzünden braucht man die Reibung. Im Motor, an der Kette und an den Kufen kostet sie Energie und erzeugt Verschleiß und Wärme.',
      fachwissen: {
        text: 'Reibung ist nicht grundsätzlich gut oder schlecht. Sie ermöglicht Gehen, Bremsen und Greifen, behindert aber Maschinenteile, die gegeneinander gleiten sollen. Deshalb vergrößert man sie dort, wo man Halt braucht, und verkleinert sie dort, wo Teile gleiten sollen.',
      },
    }),
  (rng) =>
    pairs(rng, {
      key: 'rb-massnahmen',
      q: 'Ordne jeder Maßnahme ihre Wirkung auf die Reibung zu.',
      left: [
        'Öl zwischen zwei Metallteilen',
        'Kugellager statt Gleitlager',
        'Sand auf eine vereiste Treppe streuen',
        'Profil in den Reifen',
      ],
      right: [
        'Der Schmierfilm verringert die Gleitreibung.',
        'Rollreibung ersetzt die größere Gleitreibung.',
        'Die Haftreibung wird größer, man rutscht nicht weg.',
        'Das Wasser wird abgeleitet, die Haftung bleibt erhalten.',
      ],
      cause: ['Maßnahme', 'Wirkung'],
      expl:
        'Schmieren und Kugellager verringern die Reibung, Sand und Reifenprofil erhöhen die Haftung zwischen Sohle bzw. Reifen und Untergrund.',
      fw: 'Man kann die Reibung gezielt beeinflussen: Schmiermittel und Lager verringern sie, raue Oberflächen und Profile erhöhen sie. Rollen reibt weniger als Gleiten, deshalb sind Räder und Kugellager so wirksam.',
    }),
  (rng) =>
    mc(rng, {
      key: 'rb-rollen',
      q: 'Warum lässt sich eine schwere Kiste auf Rollen viel leichter bewegen als auf ihrer Unterseite?',
      correct: 'Die Rollreibung ist viel kleiner als die Gleitreibung.',
      wrong: [
        'Auf Rollen wird die Gewichtskraft der Kiste kleiner.',
        'Auf Rollen wirkt gar keine Reibungskraft.',
        'Die Haftreibung wird auf Rollen größer.',
      ],
      expl:
        'Beim Rollen lösen sich die Berührungspunkte ab, statt aufeinander zu gleiten. Die Rollreibungskraft ist deshalb meist nur ein Bruchteil der Gleitreibungskraft; die Gewichtskraft bleibt unverändert.',
      fw: 'Es gibt drei Reibungsarten: Haftreibung, Gleitreibung und Rollreibung. Bei gleicher Anpresskraft ist die Rollreibung am kleinsten. Das Rad gehört daher zu den wichtigsten Erfindungen, um Reibung zu verringern.',
    }),
  () =>
    dragDropSortTask({
      question:
        'Dieselbe Last wird auf derselben Unterlage losgezogen, gleitend bewegt oder auf Rollen gefahren. Ordne die Reibungskräfte der Größe nach (kleinste zuerst).',
      items: [
        { label: 'Rollreibungskraft', value: 0 },
        { label: 'Gleitreibungskraft', value: 1 },
        { label: 'größte Haftreibungskraft', value: 2 },
      ],
      correctOrder: [0, 1, 2],
      solution: 'Rollreibung < Gleitreibung < größte Haftreibung',
      explanation:
        'Rollen kostet am wenigsten Kraft. Zum Gleiten braucht man mehr, und zum Losbrechen aus der Ruhe muss man die größte Haftreibungskraft überwinden.',
      fachwissen: {
        text: 'Für denselben Körper und dieselbe Unterlage gilt meist: Rollreibung ist kleiner als Gleitreibung, und die größte Haftreibungskraft ist größer als die Gleitreibungskraft. Die Reibungsart bestimmt also, wie viel Kraft man aufwenden muss.',
      },
      dedupeKey: `${KEY}-rb-reihenfolge-arten`,
    }),
  (rng) =>
    mc(rng, {
      key: 'rb-nasse-fahrbahn',
      q: 'Bei Regen verlängert sich der Bremsweg eines Autos deutlich. Wie lässt sich das erklären?',
      correct: 'Der Wasserfilm verringert die Reibung zwischen Reifen und Straße, die Bremskraft wird kleiner.',
      wrong: [
        'Auf nasser Straße ist die Gewichtskraft des Autos kleiner.',
        'Die Reibung zwischen Reifen und Straße nimmt im Regen zu.',
        'Das Wasser vergrößert die Masse des Autos und damit die Reibung.',
      ],
      expl:
        'Die Bremskraft kommt von der Haftreibung zwischen Reifen und Straße. Mit Wasser auf der Fahrbahn ist sie kleiner, also braucht das Auto mehr Weg zum Anhalten.',
      fw: 'Beim Bremsen wirkt die Reibung zwischen Reifen und Fahrbahn der Bewegung entgegen. Ist sie klein, wie bei Nässe, Schnee oder Eis, ist die mögliche Bremskraft klein. Der Bremsweg wird länger, deshalb muss man den Abstand vergrößern.',
    }),
  (rng) =>
    mc(rng, {
      key: 'rb-gehen',
      q: 'Warum kommt man auf spiegelglattem Eis kaum vorwärts, obwohl man kräftig mit den Beinen abdrückt?',
      correct: 'Die Haftreibung zwischen Sohle und Eis ist so klein, dass die Sohle wegrutscht.',
      wrong: [
        'Auf Eis ist die Gewichtskraft der Person größer.',
        'Die Gleitreibung auf Eis ist besonders groß.',
        'Auf Eis wirkt keine Gewichtskraft auf die Person.',
      ],
      expl:
        'Beim Gehen drückt der Fuß nach hinten und die Haftreibung schiebt uns nach vorn. Ist die Haftreibung klein, rutscht die Sohle weg.',
      fw: 'Ohne Haftreibung könnte man nicht gehen, anfahren oder abbiegen. Die Haftreibungskraft zwischen Sohle und Boden wirkt der Abdruckrichtung des Fußes entgegen und treibt den Körper nach vorn.',
    }),
  (rng) =>
    mc(rng, {
      key: 'rb-waerme',
      q: 'Warum werden die Handflächen warm, wenn man sie kräftig aneinander reibt?',
      correct: 'Die Reibung wandelt die Bewegung der Hände teilweise in Wärme um.',
      wrong: [
        'Die Haut nimmt beim Reiben Wärme aus der Umgebungsluft auf.',
        'Die Reibungskraft selbst ist eine Form von Wärme.',
        'Beim Reiben steigt die Masse der Hände und sie erhitzen sich dadurch.',
      ],
      expl:
        'Die Reibungskraft wirkt der Bewegung entgegen und bremst sie. Dabei erwärmen sich die aneinander reibenden Flächen. Deshalb werden auch Bremsen und Lager warm.',
      fw: 'Wo zwei Flächen gegeneinander gleiten, erwärmen sie sich durch die Reibung. Das nutzt man beim Feuerbohren und bei Streichhölzern, es stört aber in Lagern und Motoren, die man deshalb schmiert.',
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'schrank',
        q: 'Ein Schrank wird mit 80 N seitlich geschoben und bleibt dabei in Ruhe. Wie groß ist in diesem Augenblick die Haftreibungskraft?',
        v: 80,
      },
      {
        id: 'sofa',
        q: 'Ein Sofa wird mit 150 N angeschoben, bewegt sich aber nicht. Wie groß ist die Haftreibungskraft auf das Sofa?',
        v: 150,
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.v,
      solution: `${s.v} N`,
      explanation: `Der Körper bleibt in Ruhe, also sind die Kräfte im Gleichgewicht. Die Haftreibungskraft ist genauso groß wie die Schubkraft: ${s.v} N.`,
      fachwissen: {
        text: 'Die Haftreibungskraft passt sich der angreifenden Kraft an, solange der Körper ruht. Sie ist ihr entgegengerichtet und gleich groß. Erst wenn die Schubkraft die größte Haftreibungskraft überschreitet, beginnt der Körper zu gleiten.',
      },
      dedupeKey: `${KEY}-rb-haft-gleichgewicht-${s.id}`,
    })
  },
  () =>
    ms({
      key: 'rb-abhaengigkeit',
      q: 'Wovon hängt die Gleitreibungskraft ab? (mehrere möglich)',
      correct: [
        'von der Anpresskraft, mit der der Körper auf die Unterlage drückt',
        'vom Material und der Rauigkeit der beiden Flächen',
      ],
      wrong: [
        'von der Größe der Berührungsfläche',
        'von der Länge der Strecke, die der Körper gleitet',
        'von der Temperatur der Raumluft',
      ],
      solution: 'Anpresskraft und Oberflächenbeschaffenheit.',
      expl:
        'Je stärker der Körper aufgedrückt wird und je rauer die Flächen sind, desto größer ist die Gleitreibungskraft. Die Größe der Berührungsfläche spielt (näherungsweise) keine Rolle.',
      fw: 'Die Gleitreibungskraft ist proportional zur Anpresskraft, und ihr Faktor hängt von den Materialien und der Rauigkeit der Flächen ab. Andere Größen wie die Fläche oder die Länge des Weges spielen in guter Näherung keine Rolle.',
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'holz',
        q: 'Ein Holzklotz wird mit einem Kraftmesser (Messbereich 0 bis 5 N) gleichmäßig über den Tisch gezogen. Welche Gleitreibungskraft wirkt auf den Klotz?',
        max: 5, major: 1, minor: 0.2, value: 2.2,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 1 N) liegen fünf Skalenabschnitte, ein Abschnitt entspricht 0,2 N. Der Zeiger steht bei 2,2 N. Beim gleichmäßigen Ziehen ist die Zugkraft genauso groß wie die Gleitreibungskraft.',
      },
      {
        id: 'ziegel',
        q: 'Ein Ziegelstein wird mit einem Kraftmesser (Messbereich 0 bis 10 N) gleichmäßig über den Betonboden gezogen. Wie groß ist die Gleitreibungskraft?',
        max: 10, major: 2, minor: 0.5, value: 6.5,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 2 N) liegen vier Skalenabschnitte, ein Abschnitt entspricht 0,5 N. Der Zeiger steht bei 6,5 N. Beim gleichmäßigen Ziehen ist die Zugkraft genauso groß wie die Gleitreibungskraft.',
      },
      {
        id: 'schlitten',
        q: 'Ein Kinderschlitten wird mit einem Kraftmesser (Messbereich 0 bis 20 N) gleichmäßig über eine Wiese gezogen. Welche Gleitreibungskraft liest du ab?',
        max: 20, major: 5, minor: 1, value: 8,
        expl: 'Zwischen zwei Zahlenmarken (Abstand 5 N) liegen fünf Skalenabschnitte, ein Abschnitt entspricht 1 N. Der Zeiger steht bei 8 N. Beim gleichmäßigen Ziehen ist die Zugkraft genauso groß wie die Gleitreibungskraft.',
      },
    ])
    return withFw(
      meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'read',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `${KEY}-rb-kraftmesser-lesen-${s.id}`,
      }),
      'Zieht man einen Körper mit gleichbleibender Geschwindigkeit, sind Zugkraft und Gleitreibungskraft im Gleichgewicht. Deshalb kann man die Gleitreibungskraft direkt am Kraftmesser ablesen, solange man gleichmäßig zieht.',
    )
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'doppelt',
        q: 'Ein Klotz wird gleichmäßig gezogen, der Kraftmesser zeigt 1,5 N. Nun wird ein zweiter, gleicher Klotz daraufgesetzt. Stelle die Anzeige am Kraftmesser (Messbereich 0 bis 5 N) ein, die du beim gleichmäßigen Ziehen erwartest.',
        max: 5, major: 1, minor: 0.5, value: 3,
        expl: 'Die Anpresskraft verdoppelt sich, also verdoppelt sich auch die Gleitreibungskraft: 2 · 1,5 N = 3 N. Der Zeiger muss auf 3 N stehen.',
      },
      {
        id: 'dreifach',
        q: 'Ein Backstein braucht beim gleichmäßigen Ziehen 2 N. Du stapelst drei gleiche Backsteine übereinander und ziehst den Stapel gleichmäßig. Stelle die erwartete Anzeige am Kraftmesser (Messbereich 0 bis 10 N) ein.',
        max: 10, major: 2, minor: 0.5, value: 6,
        expl: 'Die Anpresskraft wird dreimal so groß, also auch die Gleitreibungskraft: 3 · 2 N = 6 N. Der Zeiger muss auf 6 N stehen.',
      },
    ])
    return withFw(
      meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'set',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `Zeiger bei ${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `${KEY}-rb-kraftmesser-einstellen-${s.id}`,
      }),
      'Die Gleitreibungskraft ist proportional zur Anpresskraft. Legt man gleiche Körper übereinander, wächst die Anpresskraft mit der Zahl der Körper, und mit ihr die Kraft, die der Kraftmesser beim gleichmäßigen Ziehen anzeigt.',
    )
  },
)

// ═══ 7. Magnetische Kräfte (Ergänzung) ═══════════════════════════════════════
// Parent: Polwechselwirkung (Bild), Poldefinitionen, Magnetpole-MultiSelect/Slots.
// Hier: Erde als Magnet, magnetisierbare Stoffe, Stabmagnet teilen, Fernwirkung/Abstand,
// Magnetisieren/Entmagnetisieren, Elementarmagnete, Kompassnadel, Stärke am Magneten,
// Magnet nachweisen, Anwendungen.

const magnetNeu: Topic['generate'] = mixedVariants(
  (rng) =>
    mc(rng, {
      key: 'mg-erde-pol',
      q: 'Der Nordpol einer Kompassnadel zeigt zum geografischen Norden der Erde. Was bedeutet das für den Magnetpol der Erde im Norden?',
      correct: 'Dort liegt ein magnetischer Südpol, der den Nordpol der Nadel anzieht.',
      wrong: [
        'Dort liegt ein magnetischer Nordpol, der den Nordpol der Nadel anzieht.',
        'Dort liegt ein magnetischer Nordpol, der den Nordpol der Nadel abstößt.',
        'Die Erde hat keinen Magnetpol, die Nadel folgt der Schwerkraft.',
      ],
      expl:
        'Ungleichnamige Pole ziehen sich an. Wenn der Nordpol der Nadel zum geografischen Norden zeigt, muss dort ein magnetischer Südpol der Erde liegen.',
      fw: 'Die Erde wirkt wie ein riesiger Stabmagnet. Nahe dem geografischen Nordpol liegt ein magnetischer Südpol, nahe dem geografischen Südpol ein magnetischer Nordpol. Deshalb richtet sich eine Kompassnadel nach Norden und Süden aus.',
    }),
  (rng) =>
    classifySlotsTask(rng, {
      dedupeKey: `${KEY}-mg-stoffe-angezogen`,
      question: 'Welche Stoffe werden von einem Magneten angezogen und welche nicht?',
      slotLabels: ['wird angezogen', 'wird nicht angezogen'],
      itemLabels: ['Eisen', 'Kupfer', 'Nickel', 'Aluminium', 'Kobalt', 'Glas'],
      correctSlots: [0, 1, 0, 1, 0, 1],
      solution: 'Eisen, Nickel, Kobalt werden angezogen; Kupfer, Aluminium, Glas nicht.',
      explanation:
        'Nur die ferromagnetischen Stoffe Eisen, Nickel und Kobalt werden von Magneten deutlich angezogen. Kupfer, Aluminium und Glas reagieren nicht.',
      fachwissen: {
        text: 'Magnetisierbar sind vor allem die Metalle Eisen, Nickel und Kobalt sowie deren Legierungen, etwa Stahl. Andere Metalle wie Kupfer und Aluminium werden von einem Magneten praktisch nicht angezogen. Auch Glas, Holz und Kunststoffe reagieren nicht.',
      },
    }),
  (rng) =>
    mc(rng, {
      key: 'mg-teilen',
      q: 'Ein Stabmagnet wird in der Mitte durchgebrochen. Was erhält man?',
      correct: 'Zwei kleinere Magnete, jeder mit einem Nord- und einem Südpol.',
      wrong: [
        'Einen reinen Nordpol-Magneten und einen reinen Südpol-Magneten.',
        'Zwei unmagnetische Eisenstücke.',
        'Zwei Magnete, die nur noch an den Bruchstellen magnetisch sind.',
      ],
      expl:
        'Magnetpole lassen sich nicht trennen. An der Bruchstelle entstehen neue Pole: Jedes Teilstück hat wieder einen Nord- und einen Südpol.',
      fw: 'Im Modell der Elementarmagnete besteht ein Magnet aus winzigen, gleich ausgerichteten Magneten. Beim Teilen ändert sich an dieser Ordnung im Inneren der Teilstücke nichts. Man kann deshalb Nord- und Südpol nicht voneinander trennen.',
    }),
  (rng) =>
    mc(rng, {
      key: 'mg-fernwirkung',
      q: 'Ein Magnet zieht eine Eisenkugel an, die 2 cm entfernt in der Luft liegt. Was zeigt das?',
      correct: 'Magnetische Kräfte wirken auch ohne Berührung über eine Entfernung.',
      wrong: [
        'Magnetkräfte wirken nur bei direktem Kontakt.',
        'Die Luft zwischen Magnet und Kugel leitet die Kraft wie ein Seil weiter.',
        'Der Magnet schiebt die Kugel durch Luftdruck an.',
      ],
      expl:
        'Der Magnet erzeugt in seiner Umgebung ein Magnetfeld. Die Kraft auf die Kugel wirkt, obwohl sich beide nicht berühren (Fernwirkung).',
      fw: 'Um einen Magneten herum besteht ein Magnetfeld, in dem auf magnetisierbare Körper Kräfte wirken, ohne dass eine Berührung nötig ist. Solche Kräfte nennt man Fernkräfte. Auch die Gewichtskraft ist eine Fernkraft.',
    }),
  (rng) =>
    mc(rng, {
      key: 'mg-abstand',
      q: 'Wie verändert sich die Kraft, mit der ein Magnet eine Eisenkugel anzieht, wenn man die Kugel weiter vom Magneten wegbewegt?',
      correct: 'Die Anziehungskraft nimmt mit wachsendem Abstand ab.',
      wrong: [
        'Die Anziehungskraft nimmt mit wachsendem Abstand zu.',
        'Die Anziehungskraft bleibt bei jedem Abstand gleich.',
        'Die Anziehungskraft verschwindet schon bei 1 mm Abstand völlig.',
      ],
      expl:
        'Das Magnetfeld ist in der Nähe der Pole am stärksten und wird nach außen schwächer. Je weiter weg die Kugel liegt, desto kleiner ist die Kraft auf sie.',
      fw: 'Die Kraft eines Magneten auf einen anderen Körper nimmt mit dem Abstand schnell ab. In unmittelbarer Nähe der Pole ist sie am größten. Deshalb klebt ein Magnet fest am Eisen, wenn er es berührt.',
    }),
  (rng) =>
    mc(rng, {
      key: 'mg-magnetisieren',
      q: 'Wie kann man eine Stricknadel aus Stahl mit einem Stabmagneten magnetisieren?',
      correct: 'Mit einem Pol des Magneten mehrmals in dieselbe Richtung über die Nadel streichen.',
      wrong: [
        'Den Magneten mehrmals hin- und herbewegen, ohne abzusetzen.',
        'Die Nadel in Wasser tauchen und den Magneten daneben halten.',
        'Die Nadel stark erhitzen und mit dem Magneten berühren, bis sie glüht.',
      ],
      expl:
        'Streicht man immer in dieselbe Richtung, richten sich die Elementarmagnete in der Nadel gleichmäßig aus. Durch Hin- und Herbewegen würde man sie wieder durcheinanderbringen.',
      fw: 'Beim Magnetisieren werden die Elementarmagnete eines Stoffes in eine gemeinsame Richtung ausgerichtet. Das gelingt durch wiederholtes Streichen mit einem Pol in immer gleicher Richtung. Stahl behält die Magnetisierung, weicheres Eisen verliert sie rasch wieder.',
    }),
  (rng) =>
    mc(rng, {
      key: 'mg-entmagnetisieren',
      q: 'Wodurch kann ein Dauermagnet seine Magnetisierung verlieren?',
      correct: 'Durch starkes Erhitzen oder durch heftige Schläge.',
      wrong: [
        'Durch Lagern in einer dunklen Schublade.',
        'Durch kurzes Eintauchen in kaltes Wasser.',
        'Durch Abdecken mit einem Blatt Papier.',
      ],
      expl:
        'Hitze und Erschütterungen bringen die ausgerichteten Elementarmagnete wieder in Unordnung. Dunkelheit, Wasser und Papier haben darauf keinen Einfluss.',
      fw: 'Erhitzt man einen Magneten stark oder schlägt kräftig darauf, geraten die Elementarmagnete durcheinander und das Magnetfeld verschwindet. Deshalb sollte man Magnete weder stark erwärmen noch fallen lassen.',
    }),
  (rng) =>
    mc(rng, {
      key: 'mg-elementarmagnete',
      q: 'Im Modell der Elementarmagnete unterscheidet sich ein magnetisiertes Eisenstück von einem unmagnetisierten dadurch, dass …',
      correct: 'die Elementarmagnete im magnetisierten Stück gleich ausgerichtet sind, im anderen ungeordnet.',
      wrong: [
        'im magnetisierten Stück mehr Elementarmagnete vorhanden sind.',
        'im unmagnetisierten Stück keine Elementarmagnete vorhanden sind.',
        'die Elementarmagnete im magnetisierten Stück kleiner sind.',
      ],
      expl:
        'Alle Eisenstücke enthalten Elementarmagnete. Im unmagnetisierten Stück zeigen sie in alle Richtungen und heben ihre Wirkung auf. Im Magneten zeigen sie weitgehend in eine Richtung.',
      fw: 'Nach dem Modell der Elementarmagnete besteht ein magnetisierbarer Stoff aus winzigen Magneten. Sind sie ungeordnet, wirkt der Körper nach außen unmagnetisch. Sind sie überwiegend gleich ausgerichtet, ist der Körper ein Magnet.',
    }),
  (rng) =>
    mc(rng, {
      key: 'mg-kompassnadel-suedpol',
      q: 'Eine Kompassnadel liegt dicht neben dem Südpol eines Stabmagneten. Welcher Pol der Nadel zeigt zum Magneten?',
      correct: 'Der Nordpol der Nadel, weil er vom Südpol angezogen wird.',
      wrong: [
        'Der Südpol der Nadel, weil er vom Südpol angezogen wird.',
        'Der Nordpol der Nadel, weil er vom Südpol abgestoßen wird.',
        'Keiner, denn eine Kompassnadel reagiert nur auf die Erde.',
      ],
      expl:
        'Ungleichnamige Pole ziehen sich an. Deshalb dreht sich die Nadel so, dass ihr Nordpol zum Südpol des Stabmagneten zeigt.',
      fw: 'Eine Kompassnadel ist ein kleiner drehbarer Magnet. Sie richtet sich in jedem Magnetfeld so aus, dass ihr Nordpol zu einem Südpol hin und ihr Südpol zu einem Nordpol hin zeigt. In der Nähe eines Stabmagneten überwiegt dessen Feld das der Erde.',
    }),
  () =>
    barChartTask({
      question:
        'Ein Stabmagnet wird an fünf Stellen seiner Länge in einen Haufen Büroklammern getaucht. Beim Herausziehen hängen an: linkes Ende 12, linkes Viertel 4, Mitte 0, rechtes Viertel 4, rechtes Ende 12 Büroklammern. Zeichne das Säulendiagramm.',
      categories: ['Ende links', 'Viertel li.', 'Mitte', 'Viertel re.', 'Ende rechts'],
      data: [12, 4, 0, 4, 12],
      yMax: 12,
      step: 2,
      yLabel: 'Anzahl Büroklammern',
      solution: 'linkes Ende 12, links-mittig 4, Mitte 0, rechts-mittig 4, rechtes Ende 12',
      explanation:
        'An den Polen hängen die meisten Büroklammern, in der Mitte keine. Die Kraft des Magneten ist an den Polen am größten.',
      dedupeKey: `${KEY}-mg-bueroklammern-diagramm`,
    }),
  (rng) =>
    mc(rng, {
      key: 'mg-magnet-nachweis',
      q: 'Ein Stahlstab wird von einem Nordpol angezogen. Reicht das, um sicher zu sagen, dass der Stab selbst ein Magnet ist?',
      correct: 'Nein: Auch unmagnetisches Eisen wird angezogen. Erst eine Abstoßung beweist, dass der Stab ein Magnet ist.',
      wrong: [
        'Ja: Nur Magnete werden von Magneten angezogen.',
        'Ja: Wenn er angezogen wird, ist er ein Südpol.',
        'Nein: Er wird nur von der Erde angezogen, nicht vom Magneten.',
      ],
      expl:
        'Ein Magnet zieht jedes magnetisierbare Eisen an, auch wenn es nicht magnetisiert ist. Abstoßung gibt es nur zwischen zwei gleichnamigen Polen, also nur, wenn beide Körper Magnete sind.',
      fw: 'Anziehung allein beweist keinen Magnetismus, denn Magnete ziehen auch unmagnetisches Eisen an. Abstoßung dagegen tritt nur zwischen zwei Magneten mit gleichnamigen Polen auf und ist daher der sichere Nachweis.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'mg-anwendungen',
      q: 'Ordne jedem Gegenstand seine magnetische Funktion zu.',
      left: ['Kompass', 'Kühlschrankdichtung', 'Magnettafel', 'Magnetverschluss einer Tasche'],
      right: [
        'Die Nadel richtet sich im Magnetfeld der Erde aus.',
        'Magnetstreifen halten die Tür am Eisenblech geschlossen.',
        'Kleine Magnete halten Zettel am Eisenblech fest.',
        'Zwei Magnete ziehen sich an und halten die Klappe zu.',
      ],
      expl:
        'Kompass: Ausrichtung im Erdmagnetfeld. Die anderen Beispiele nutzen die Anziehung zwischen Magnet und Eisen bzw. zwischen zwei Magneten.',
      fw: 'Magnetische Kräfte werden vielfältig genutzt: zur Orientierung mit dem Kompass, zum Festhalten von Gegenständen und zum Verschließen von Türen und Taschen. Zwischen zwei Magneten oder zwischen Magnet und Eisen wirkt dabei eine Anziehungskraft.',
    }),
  () =>
    ms({
      key: 'mg-erdmagnetfeld',
      q: 'Welche Aussagen zum Magnetfeld der Erde stimmen? (mehrere möglich)',
      correct: [
        'Eine Kompassnadel richtet sich im Erdmagnetfeld nach Norden und Süden aus.',
        'Die magnetischen Pole der Erde liegen nicht genau an den geografischen Polen.',
        'Die Erde wirkt wie ein großer Stabmagnet.',
      ],
      wrong: [
        'Die Erde hat nur einen magnetischen Nordpol, aber keinen Südpol.',
        'Das Erdmagnetfeld wirkt nur an der Erdoberfläche, nicht im Weltraum.',
      ],
      solution: 'Nadel ausgerichtet, Pole verschoben, Erde wie ein Stabmagnet.',
      expl:
        'Das Erdmagnetfeld hat zwei Pole und reicht weit in den Weltraum. Seine Pole liegen einige hundert Kilometer von den geografischen Polen entfernt.',
      fw: 'Das Erdmagnetfeld ähnelt dem Feld eines Stabmagneten, dessen Achse etwas gegen die Drehachse der Erde geneigt ist. Es reicht weit in den Weltraum hinaus und schützt die Erde vor geladenen Teilchen von der Sonne.',
    }),
)

// ═══ 8. Elektrostatische Kräfte (Ergänzung) ═════════════════════════════════
// Parent: Abstoßung/Anziehung (Bild), Begriffe, MultiSelect, Slots.
// Hier: Reibungselektrizität mit Vorzeichen, Ladungserhaltung, Influenz (Luftballon, Papier),
// Elektroskop, Erdung, Abhängigkeit der Kraft, Alltag, Ladungsbilanz und -ausgleich.

const elektrostatikNeu: Topic['generate'] = mixedVariants(
  (rng) =>
    mc(rng, {
      key: 'es-glas-seide',
      q: 'Ein Glasstab wird mit einem Seidentuch gerieben. Welche Aussage über die Ladungen danach ist richtig?',
      correct: 'Der Glasstab ist positiv, das Seidentuch negativ geladen.',
      wrong: [
        'Beide sind positiv geladen.',
        'Beide sind negativ geladen.',
        'Der Glasstab ist negativ, das Seidentuch positiv geladen.',
      ],
      expl:
        'Beim Reiben gehen Elektronen vom Glas auf die Seide über. Das Glas hat dann einen Mangel an Elektronen (positiv), die Seide einen Überschuss (negativ).',
      fw: 'Beim Reiben zweier verschiedener Stoffe werden Elektronen von einem Körper auf den anderen übertragen. Der Körper mit Elektronenüberschuss ist negativ, der mit Elektronenmangel positiv geladen. Glas gibt dabei Elektronen an Seide ab.',
    }),
  (rng) =>
    mc(rng, {
      key: 'es-ladungserhaltung',
      q: 'Was geschieht beim Reiben eines Kunststofflineals mit einem Wolltuch?',
      correct: 'Elektronen wandern von einem Körper zum anderen; die Gesamtladung beider zusammen bleibt gleich.',
      wrong: [
        'Es entstehen neue positive Ladungen auf dem Tuch.',
        'Elektronen werden vernichtet und die Gesamtladung sinkt.',
        'Das Lineal erzeugt aus Reibungswärme neue negative Ladungen.',
      ],
      expl:
        'Ladungen werden beim Reiben nicht erzeugt, sondern nur getrennt: Was das eine Material an Elektronen gewinnt, verliert das andere. Die Summe der Ladungen bleibt gleich.',
      fw: 'Elektrische Ladung wird weder erzeugt noch vernichtet, sondern nur verschoben (Ladungserhaltung). Beim Reiben entsteht deshalb auf einem Körper eine negative und auf dem anderen eine gleich große positive Ladung. Die Summe bleibt null.',
    }),
  (rng) =>
    mc(rng, {
      key: 'es-luftballon-wand',
      q: 'Ein am Pullover geriebener Luftballon bleibt an einer ungeladenen Wand hängen. Wie lässt sich das erklären?',
      correct: 'Die Ladung des Ballons verschiebt Ladungen in der Wand; die nahen Ladungen sind ungleichnamig und ziehen den Ballon an (Influenz).',
      wrong: [
        'Die Wand ist immer positiv geladen und zieht deshalb jeden Ballon an.',
        'Die Reibung der Gummihaut auf der Wand hält den Ballon fest.',
        'Der Ballon wird von der Gewichtskraft an die Wand gedrückt.',
      ],
      expl:
        'Die negative Ladung des Ballons stößt in der Wand Elektronen ab und zieht positive Ladungen nach vorn. Die näheren, ungleichnamigen Ladungen ziehen stärker als die entfernteren gleichnamigen ab.',
      fw: 'Nähert sich ein geladener Körper einem Leiter oder Isolator, verschieben sich in diesem die Ladungen (Influenz). Dadurch entsteht an der Oberfläche eine ungleichnamige Ladung, und es wirkt eine Anziehungskraft. Deshalb werden auch ungeladene Körper angezogen.',
    }),
  (rng) =>
    mc(rng, {
      key: 'es-papier-springt',
      q: 'Ein geriebener Kamm zieht kleine Papierschnipsel an. Kurz nach der Berührung springen einige wieder weg. Was ist geschehen?',
      correct: 'Die Schnipsel haben bei der Berührung Ladung aufgenommen und werden nun als gleichnamig geladene Körper abgestoßen.',
      wrong: [
        'Die Schnipsel haben bei der Berührung Masse verloren und sind leichter geworden.',
        'Die Schwerkraft wirkt auf die Schnipsel plötzlich stärker als die Anziehung.',
        'Der Kamm hat sich beim Berühren schlagartig entladen und stößt alles ab.',
      ],
      expl:
        'Erst wirkt die Influenz und die Schnipsel werden angezogen. Bei der Berührung geht Ladung vom Kamm auf sie über. Nun tragen Kamm und Schnipsel gleichnamige Ladung und stoßen sich ab.',
      fw: 'Berührt ein geladener Körper einen leichten, ungeladenen, geht ein Teil der Ladung über. Beide haben dann gleichnamige Ladung und stoßen sich ab. Das beobachtet man bei Papierschnipseln und Staubpartikeln an geladenen Gegenständen.',
    }),
  (rng) =>
    mc(rng, {
      key: 'es-elektroskop-beruehren',
      q: 'Ein geladener Stab berührt die Kugel eines Elektroskops. Die beiden Metallblättchen spreizen sich. Warum?',
      correct: 'Beide Blättchen tragen jetzt gleichnamige Ladung und stoßen sich ab.',
      wrong: [
        'Beide Blättchen tragen jetzt ungleichnamige Ladung und ziehen sich an.',
        'Die Blättchen werden durch die Gewichtskraft nach außen gedrückt.',
        'Das Elektroskop wird durch die Berührung magnetisiert.',
      ],
      expl:
        'Ladung fließt vom Stab über Kugel und Stiel auf beide Blättchen. Weil beide dasselbe Vorzeichen haben, stoßen sie sich ab. Der Ausschlag zeigt, dass das Elektroskop geladen ist.',
      fw: 'Ein Elektroskop weist elektrische Ladung nach: Gleichnamig geladene Blättchen stoßen sich ab, ihr Winkel wird mit zunehmender Ladung größer. Ob die Ladung positiv oder negativ ist, zeigt das Elektroskop allein nicht an.',
    }),
  (rng) =>
    mc(rng, {
      key: 'es-elektroskop-erde',
      q: 'Ein geladenes Elektroskop zeigt einen großen Ausschlag. Du berührst die Kugel mit dem Finger, und die Blättchen fallen zusammen. Wie erklärst du das?',
      correct: 'Die Ladung fließt über den Körper zur Erde ab, das Elektroskop ist wieder neutral.',
      wrong: [
        'Der Finger lädt das Elektroskop mit der entgegengesetzten Ladung stärker auf.',
        'Die Wärme des Fingers lässt die Blättchen schrumpfen.',
        'Der Finger drückt die Blättchen mechanisch zusammen.',
      ],
      expl:
        'Der Körper ist im Vergleich zum Elektroskop sehr groß und leitet Ladung. Die überschüssige Ladung verteilt sich über Körper und Erde, die Blättchen sind nicht mehr geladen.',
      fw: 'Berührt man einen geladenen Körper mit der Hand, kann seine Ladung über den Körper zur Erde abfließen (Erdung). Der Körper ist dann entladen. Auf dieselbe Weise entlädt man Gegenstände, die sich elektrostatisch aufgeladen haben.',
    }),
  (rng) =>
    mc(rng, {
      key: 'es-abstand',
      q: 'Zwei kleine gleichnamig geladene Kugeln werden einander angenähert. Wie ändert sich die Kraft zwischen ihnen?',
      correct: 'Die Abstoßungskraft wird größer, je kleiner der Abstand ist.',
      wrong: [
        'Die Abstoßungskraft wird kleiner, je kleiner der Abstand ist.',
        'Die Kraft bleibt unabhängig vom Abstand gleich.',
        'Aus der Abstoßung wird bei kleinem Abstand eine Anziehung.',
      ],
      expl:
        'Die elektrische Kraft zwischen Ladungen wächst, wenn der Abstand kleiner wird. Je näher sich zwei gleichnamige Ladungen kommen, desto stärker stoßen sie sich ab.',
      fw: 'Die Kraft zwischen zwei Ladungen nimmt mit wachsendem Abstand ab und mit kleiner werdendem Abstand zu. Sie wächst außerdem mit der Größe der Ladungen. Gleichnamige Ladungen stoßen sich bei jedem Abstand ab.',
    }),
  (rng) =>
    mc(rng, {
      key: 'es-ladungsmenge',
      q: 'Zwei gleichnamig geladene Kugeln stoßen sich ab. Auf eine Kugel bringt man zusätzlich Ladung gleichen Vorzeichens auf. Was passiert mit der Kraft zwischen den Kugeln?',
      correct: 'Sie wird größer.',
      wrong: ['Sie wird kleiner.', 'Sie bleibt gleich.', 'Sie wechselt von Abstoßung zu Anziehung.'],
      expl:
        'Mehr Ladung bedeutet eine größere Kraft. Weil die zusätzliche Ladung dasselbe Vorzeichen hat, bleibt die Kraft abstoßend, sie wächst nur an.',
      fw: 'Die elektrische Kraft zwischen zwei Körpern wächst mit der Größe ihrer Ladungen. Mehr Ladung gleichen Vorzeichens vergrößert die Abstoßung, mehr Ladung ungleichnamiger Körper die Anziehung.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'es-alltag',
      q: 'Ordne jedem Alltagsvorgang die passende elektrostatische Erklärung zu.',
      left: [
        'Man zieht einen Wollpullover über den Kopf.',
        'Nach dem Gehen über einen Teppich berührt man die Türklinke.',
        'Zwei gleich geladene Luftballons hängen an Fäden nebeneinander.',
        'Ein geriebenes Kunststofflineal wird einem dünnen Wasserstrahl genähert.',
      ],
      right: [
        'Es knistert, die Haare stehen ab: Reibung trennt Ladungen.',
        'Ein kleiner Funke springt über: Die Ladung gleicht sich aus.',
        'Die Ballons weichen auseinander: Gleichnamige Ladungen stoßen sich ab.',
        'Der Strahl wird zum Lineal gebogen: Ladungen im Wasser verschieben sich (Influenz).',
      ],
      cause: ['Vorgang', 'Erklärung'],
      expl: 'Reibung trennt Ladungen, ein Funke gleicht sie aus, gleichnamige Ladungen stoßen sich ab und Influenz erklärt die Anziehung des ungeladenen Wasserstrahls.',
      fw: 'Elektrostatische Phänomene entstehen durch Trennung, Verschiebung und Ausgleich von Ladungen. Reibung trennt sie, Influenz verschiebt sie im Körper, und Funken entstehen beim Ausgleich zwischen Körpern mit unterschiedlicher Ladung.',
    }),
  (rng) =>
    classifySlotsTask(rng, {
      dedupeKey: `${KEY}-es-vorzeichen-reiben`,
      question: 'Welches Vorzeichen hat die Ladung der Körper nach dem Reiben?',
      slotLabels: ['positiv geladen', 'negativ geladen'],
      itemLabels: [
        'Glasstab (mit Seidentuch gerieben)',
        'Seidentuch (am Glasstab gerieben)',
        'Hartgummistab (mit Fell gerieben)',
        'Fell (am Hartgummistab gerieben)',
      ],
      correctSlots: [0, 1, 1, 0],
      solution: 'Glasstab: positiv; Seidentuch: negativ; Hartgummistab: negativ; Fell: positiv.',
      explanation:
        'Beide Körper tragen entgegengesetzte Ladungen. Glas gibt Elektronen an Seide ab, Fell gibt Elektronen an Hartgummi ab.',
      fachwissen: {
        text: 'Beim Reiben bekommt immer einer der beiden Körper einen Elektronenüberschuss (negativ) und der andere einen Elektronenmangel (positiv). Welcher Körper welche Ladung erhält, hängt von den Stoffen ab. Glas und Fell werden positiv, Seide und Hartgummi negativ.',
      },
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'ueberschuss',
        q: 'Im Modell enthält ein Körper 12 positive und 15 negative Elementarladungen. Wie viele negative Elementarladungen hat er mehr als positive?',
        v: 3,
        expl: '15 − 12 = 3. Der Körper ist negativ geladen, der Überschuss beträgt 3 Elementarladungen.',
      },
      {
        id: 'mangel',
        q: 'Ein Körper hat im Modell 20 positive und 16 negative Elementarladungen. Wie viele positive Elementarladungen hat er mehr als negative?',
        v: 4,
        expl: '20 − 16 = 4. Der Körper ist positiv geladen, der Überschuss beträgt 4 Elementarladungen.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      value: s.v,
      solution: `${s.v}`,
      explanation: s.expl,
      fachwissen: {
        text: 'Ein Körper ist elektrisch neutral, wenn er gleich viele positive und negative Ladungen trägt. Ein Überschuss an negativen Ladungen macht ihn negativ, ein Überschuss an positiven Ladungen positiv geladen. Es kommt nur auf die Differenz an.',
      },
      dedupeKey: `${KEY}-es-bilanz-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Kugel A trägt einen Überschuss von 8 Elektronen, die gleich große Kugel B ist neutral. Beide werden kurz berührt und wieder getrennt. Wie viele überschüssige Elektronen trägt jetzt jede Kugel?',
        v: 4,
        expl: 'Gleiche Kugeln teilen die Ladung gleichmäßig: 8 : 2 = 4 überschüssige Elektronen pro Kugel.',
      },
      {
        id: 'b',
        q: 'Kugel A hat 10 überschüssige Elektronen, die gleich große Kugel B hat 2 überschüssige Elektronen. Man berührt beide miteinander und trennt sie wieder. Wie viele überschüssige Elektronen hat dann jede Kugel?',
        v: 6,
        expl: 'Gesamtladung: 10 + 2 = 12 Elektronen. Gleiche Kugeln teilen sie gleichmäßig auf: 12 : 2 = 6 pro Kugel.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      value: s.v,
      solution: `${s.v}`,
      explanation: s.expl,
      fachwissen: {
        text: 'Berühren sich zwei gleich große leitende Kugeln, gleichen sich ihre Ladungen aus. Die Gesamtladung bleibt erhalten und verteilt sich gleichmäßig auf beide Kugeln. Jede Kugel trägt danach die Hälfte der Summe.',
      },
      dedupeKey: `${KEY}-es-ausgleich-${s.id}`,
    })
  },
  () =>
    ms({
      key: 'es-kugeln-ziehen-sich-an',
      q: 'Zwei kleine Kugeln hängen an Fäden und ziehen sich an. Was kann der Grund sein? (mehrere möglich)',
      correct: [
        'Die Kugeln sind ungleichnamig geladen.',
        'Eine Kugel ist geladen, die andere ist neutral (Influenz).',
      ],
      wrong: [
        'Beide Kugeln sind gleichnamig geladen.',
        'Beide Kugeln sind völlig ungeladen.',
      ],
      solution: 'Ungleichnamig geladen, oder eine geladen und eine neutral.',
      expl:
        'Ungleichnamige Ladungen ziehen sich an. Eine geladene Kugel zieht außerdem eine neutrale an, weil sich dort Ladungen verschieben. Gleichnamige Ladungen stoßen sich ab, und zwischen zwei neutralen Kugeln wirkt keine elektrische Kraft.',
      fw: 'Anziehung zwischen zwei Körpern spricht nicht zwingend für ungleichnamige Ladungen: Auch ein geladener und ein neutraler Körper ziehen sich an. Nur Abstoßung zeigt sicher, dass beide Körper gleichnamig geladen sind.',
    }),
)

// ═══ 9. Feldlinienbilder magnetisch und elektrisch (leeres Thema) ═══════════════
// Text, Koordinaten-Klicks (Marker) und Commons-Fotos von Eisenfeilspänen (Bildbeschriftung/MC);
// keine eigenen Schema-SVGs.

const feldlinien: Topic['generate'] = mixedVariants(
  (rng) =>
    mc(rng, {
      key: 'fl-richtung-magnet',
      q: 'In welcher Richtung verlaufen die Feldlinien außerhalb eines Stabmagneten?',
      correct: 'Vom Nordpol zum Südpol.',
      wrong: ['Vom Südpol zum Nordpol.', 'Von der Mitte des Magneten nach außen.', 'Nur parallel zur Magnetachse, ohne Richtung.'],
      expl:
        'Per Festlegung zeigt die Feldrichtung dorthin, wohin ein Nordpol gezogen würde. Außerhalb des Magneten laufen die Linien daher vom Nordpol zum Südpol; im Inneren schließen sie sich vom Süd- zum Nordpol.',
      fw: 'Magnetische Feldlinien sind geschlossene Linien. Außerhalb des Magneten zeigen sie vom Nordpol zum Südpol, im Inneren vom Südpol zum Nordpol. Die Richtung ist durch die Kraft auf einen Nordpol festgelegt.',
    }),
  (rng) =>
    mc(rng, {
      key: 'fl-richtung-elektrisch',
      q: 'Wie verlaufen die Feldlinien eines elektrischen Feldes zwischen zwei ungleichnamigen Ladungen?',
      correct: 'Sie beginnen an der positiven Ladung und enden an der negativen Ladung.',
      wrong: [
        'Sie beginnen an der negativen Ladung und enden an der positiven Ladung.',
        'Sie bilden geschlossene Kreise um beide Ladungen.',
        'Sie beginnen und enden jeweils an derselben Ladung.',
      ],
      expl:
        'Als Feldrichtung gilt die Kraftrichtung auf eine positive Probeladung. Sie wird von + abgestoßen und von − angezogen, daher laufen die Linien von + nach −.',
      fw: 'Elektrische Feldlinien beginnen auf positiven Ladungen und enden auf negativen. Sie sind im Gegensatz zu magnetischen Feldlinien nicht geschlossen. Die Richtung entspricht der Kraft auf eine kleine positive Probeladung.',
    }),
  (rng) =>
    mc(rng, {
      key: 'fl-dichte',
      q: 'Wo ist das Magnetfeld eines Stabmagneten am stärksten?',
      correct: 'Dort, wo die Feldlinien am dichtesten verlaufen, also an den Polen.',
      wrong: [
        'Dort, wo die Feldlinien am weitesten auseinanderliegen.',
        'In der Mitte außerhalb des Magneten, weit von den Polen entfernt.',
        'Überall gleich stark, denn Feldlinien sagen nichts über die Stärke.',
      ],
      expl:
        'Die Dichte der Feldlinien ist ein Maß für die Stärke des Feldes. An den Polen laufen die Linien zusammen, dort ist die Kraft auf magnetisierbare Körper am größten.',
      fw: 'Je dichter die Feldlinien gezeichnet sind, desto stärker ist das Feld an dieser Stelle. Bei einem Stabmagneten drängen sie sich an den Polen zusammen. Weit außen liegen sie weit auseinander, dort ist das Feld schwach.',
    }),
  (rng) =>
    mc(rng, {
      key: 'fl-kreuzung',
      q: 'Warum dürfen sich Feldlinien niemals schneiden?',
      correct: 'Am Kreuzungspunkt gäbe es zwei Kraftrichtungen für dieselbe Probe, die Feldrichtung wäre nicht eindeutig.',
      wrong: [
        'Weil sich gleiche Linien immer abstoßen.',
        'Weil Feldlinien sonst die Ladung der Probe verändern würden.',
        'Weil sich Linien in Zeichnungen nie kreuzen dürfen.',
      ],
      expl:
        'Die Feldlinie gibt an jedem Punkt die Richtung der Kraft an. Würden sich zwei Linien schneiden, hätte die Kraft dort zwei verschiedene Richtungen – das ist unmöglich.',
      fw: 'In jedem Punkt eines Feldes hat die Kraft auf eine Probe genau eine Richtung. Die Feldlinie, die durch diesen Punkt geht, zeigt diese Richtung als Tangente. Deshalb kann durch einen Punkt nur eine Feldlinie verlaufen.',
    }),
  (rng) =>
    mc(rng, {
      key: 'fl-homogen',
      q: 'Welches Feld ist in guter Näherung homogen, hat also parallele, gleich weit entfernte Feldlinien?',
      correct: 'Das elektrische Feld zwischen zwei großen parallelen, entgegengesetzt geladenen Platten.',
      wrong: [
        'Das Magnetfeld in der Umgebung eines einzelnen Stabmagneten.',
        'Das elektrische Feld in der Umgebung einer einzelnen Punktladung.',
        'Das elektrische Feld zwischen zwei gleichnamigen Punktladungen.',
      ],
      expl:
        'Zwischen zwei großen, gleichmäßig geladenen Platten laufen die Feldlinien parallel und gleich dicht von der positiven zur negativen Platte. Die anderen Felder werden nach außen schwächer.',
      fw: 'Ein homogenes Feld hat überall dieselbe Stärke und Richtung; seine Feldlinien sind parallele Geraden mit gleichem Abstand. Ein Plattenkondensator liefert zwischen den Platten ein solches Feld. Am Rand der Platten ist das Feld nicht mehr homogen.',
    }),
  (rng) =>
    mc(rng, {
      key: 'fl-eisenfeilspaene',
      q: 'Eisenfeilspäne werden auf ein Blatt über einem Stabmagneten gestreut. Das Blatt wird leicht angetippt. Was zeigt sich?',
      correct: 'Die Späne ordnen sich entlang der Feldlinien an und machen das Magnetfeld sichtbar.',
      wrong: [
        'Die Späne ordnen sich ungeordnet, weil das Feld in alle Richtungen gleich ist.',
        'Die Späne werden nur von den Polen angezogen und sammeln sich als Haufen.',
        'Die Späne bilden Linien, weil das Papier magnetisch ist.',
      ],
      expl:
        'Jeder Span wird im Magnetfeld selbst zum kleinen Magneten und richtet sich in Feldrichtung aus. Aneinandergereiht ergeben die Späne Linien, die den Feldlinien entsprechen.',
      fw: 'Eisenfeilspäne werden im Magnetfeld zu kleinen Magneten, die sich in Feldrichtung ausrichten und zu Ketten zusammenlagern. So entstehen Linienbilder, die dem Verlauf der Feldlinien folgen. Sie zeigen aber nicht, in welche Richtung die Linien weisen.',
    }),
  (rng) =>
    mc(rng, {
      key: 'fl-richtung-festlegung',
      q: 'Wie ist die Richtung einer magnetischen Feldlinie festgelegt?',
      correct: 'Sie zeigt in die Richtung, in die ein Nordpol (Probe) im Feld gezogen würde.',
      wrong: [
        'Sie zeigt in die Richtung, in die ein Südpol gezogen würde.',
        'Sie zeigt immer nach geografisch Norden.',
        'Sie zeigt immer vom stärkeren zum schwächeren Magneten.',
      ],
      expl:
        'Man legt die Feldrichtung über die Kraft auf einen Nordpol fest. Eine Kompassnadel stellt sich so ein, dass ihr Nordpol in Feldrichtung zeigt.',
      fw: 'Die Feldrichtung ist willkürlich, aber einheitlich festgelegt, damit alle Feldlinienbilder gleich gelesen werden. Eine frei drehbare Kompassnadel zeigt mit ihrem Nordpol in diese Richtung.',
    }),
  (rng) =>
    fotoLabel(rng, {
      key: 'fl-foto-hufeisen-bereiche',
      image: FOTO.hufeisen,
      q: 'Das Foto zeigt Eisenfeilspäne um einen Hufeisenmagneten. Ordne jedem markierten Bereich die passende Beschreibung zu.',
      slots: [
        { id: 'pol', x: 11, y: 22, targetX: 39.9, targetY: 20.2, label: 'Pol: Späne dicht gedrängt' },
        { id: 'zwischen', x: 89, y: 30, targetX: 51.3, targetY: 22, label: 'zwischen den Polenden: Linien fast parallel' },
        { id: 'aussen', x: 11, y: 86, targetX: 29.1, targetY: 87.6, label: 'weit entfernt: Feld schwach' },
      ],
      distractors: ['feldfreier Bereich ohne Linien', 'stärkstes Feld in der Biegung'],
      solution: 'Pol: Späne dicht gedrängt; zwischen den Polenden: Linien fast parallel; weit entfernt: Feld schwach',
      expl:
        'An den Polflächen drängen sich die Späne am dichtesten, dort ist das Feld am stärksten. Zwischen den beiden Polenden liegen die Späne in fast parallelen Linien, das Feld ist dort ungefähr gleichmäßig. Weit vom Magneten entfernt liegen die Späne ungeordnet und weit auseinander, das Feld ist schwach.',
      fw: 'Beim Hufeisenmagneten liegen die beiden Pole dicht beieinander, sodass sich die Feldlinien zwischen den Polenden konzentrieren. Dort ist das Feld stark und nahezu homogen. Außerhalb nimmt die Stärke mit dem Abstand schnell ab.',
    }),
  (rng) =>
    fotoLabel(rng, {
      key: 'fl-foto-stab-bereiche',
      image: FOTO.stab,
      q: 'Auf dem Foto liegt ein Stabmagnet unter einem Blatt mit Eisenfeilspänen. Ordne den markierten Stellen die richtige Beschreibung zu.',
      slots: [
        { id: 'pol', x: 89, y: 62, targetX: 65, targetY: 42.2, label: 'Pol: Späne am dichtesten' },
        { id: 'bogen', x: 11, y: 22, targetX: 50, targetY: 30.3, label: 'Linien im Bogen von Pol zu Pol' },
        { id: 'schwach', x: 89, y: 14, targetX: 78.6, targetY: 23.2, label: 'weit außen: Feld schwach' },
      ],
      distractors: ['feldfreier Bereich ohne Linien', 'Feld stärker als am Pol'],
      solution: 'Pol: Späne am dichtesten; Linien im Bogen von Pol zu Pol; weit außen: Feld schwach',
      expl:
        'An den Enden des Magneten drängen sich die Späne zusammen: Dort liegen die Pole und das Feld ist am stärksten. Über der Mitte verlaufen die Linien im Bogen vom einen Pol zum anderen. Am Bildrand sind die Linien weit auseinander, das Feld ist dort schwach.',
      fw: 'Das Linienbild der Eisenfeilspäne zeigt, wo das Feld stark ist: Je dichter die Späne liegen, desto stärker ist das Feld. Bei einem Stabmagneten ist das an den Polen der Fall. Außen laufen die Linien im Bogen von einem Pol zum anderen und werden mit dem Abstand schwächer.',
    }),
  (rng) =>
    fotoMc(rng, {
      key: 'fl-foto-gleichnamig',
      image: FOTO.gleichnamig,
      q: 'Das Foto zeigt Eisenfeilspäne zwischen zwei Stabmagneten, die einander mit je einem Pol gegenüberliegen. Was verrät das Linienbild?',
      correct: 'Die Linien laufen nicht von einem Magneten zum anderen, sondern biegen seitlich ab: Die Pole stoßen sich ab.',
      wrong: [
        'Die Linien verlaufen gerade von einem Magneten zum anderen: Die Pole ziehen sich an.',
        'Die Späne liegen in der Mitte am dichtesten: Dort ist das Feld am stärksten.',
        'Die Späne ordnen sich gar nicht: Zwischen den Magneten wirkt keine Kraft.',
      ],
      expl:
        'Bei Anziehung verbinden die Feldlinien den Nordpol des einen mit dem Südpol des anderen Magneten. Hier biegen sie von beiden Polen weg zur Seite ab, und zwischen den Polen bleibt ein Bereich mit schwachem Feld. Das ist typisch für zwei gleichnamige Pole, die sich abstoßen.',
      fw: 'Feldlinien beginnen an einem Nordpol und enden an einem Südpol. Stehen sich zwei gleichnamige Pole gegenüber, können sie nicht verbunden werden, die Linien weichen daher seitlich aus. In der Mitte dazwischen heben sich die Felder beider Magnete nahezu auf.',
    }),
  (rng) =>
    fotoMc(rng, {
      key: 'fl-foto-anordnung',
      image: FOTO.hufeisen,
      q: 'Auf dem Foto machen Eisenfeilspäne das Magnetfeld sichtbar. Welche Magnetform liegt unter dem Blatt?',
      correct: 'Ein Hufeisenmagnet: Zwei Pole liegen nebeneinander, die Späne drängen sich an beiden Polflächen.',
      wrong: [
        'Ein einzelner Stabmagnet: Die Späne drängen sich an den beiden Enden einer geraden Linie.',
        'Eine Magnetkugel: Die Späne ordnen sich rundum gleichmäßig an.',
        'Zwei Stabmagnete mit gleichnamigen Polen, die einander gegenüberliegen.',
      ],
      expl:
        'Das Bild zeigt zwei dicht beieinanderliegende Schenkel, die unten verbunden sind. An beiden Polflächen oben sammeln sich die Späne zu dichten Bärten, und zwischen den Schenkeln verlaufen die Linien fast parallel. Das ist das Bild eines Hufeisenmagneten.',
      fw: 'Beim Hufeisenmagneten sind die Pole zueinander gebogen, sodass sie einen kleinen Abstand haben. Dadurch entsteht zwischen ihnen ein starkes, nahezu gleichmäßiges Feld. Das macht den Hufeisenmagneten für Versuche besonders praktisch.',
    }),
  () =>
    coordinateClickTask({
      question:
        'Eine positive Punktladung Q sitzt im Ursprung O(0|0). Bei P(3|0) befindet sich eine kleine positive Probeladung. Die Kraft auf die Probeladung wird als Pfeil von 1 Kästchen Länge gezeichnet, der in P beginnt. Wo liegt die Pfeilspitze?',
      x: 4,
      y: 0,
      xRange: [-6, 6],
      yRange: [-4, 4],
      cellSize: 28,
      markers: [
        { x: 0, y: 0, label: '+Q', color: '#dc2626' },
        { x: 3, y: 0, label: 'P' },
      ],
      instruction: 'Tippe auf die Spitze des Kraftpfeils:',
      solution: '(4|0)',
      explanation:
        'Gleichnamige Ladungen stoßen sich ab. Die Probeladung wird von O weggedrückt, also nach rechts: Pfeilspitze bei (4|0). Das ist zugleich die Feldrichtung der positiven Punktladung.',
      fachwissen: {
        text: 'Die Richtung des elektrischen Feldes ist als Kraftrichtung auf eine positive Probeladung festgelegt. Man überlegt also, ob die Probeladung von der felderzeugenden Ladung angezogen oder abgestoßen wird.',
      },
      dedupeKey: `${KEY}-fl-probe-plus-quelle`,
    }),
  () =>
    coordinateClickTask({
      question:
        'Eine negative Punktladung Q sitzt im Ursprung O(0|0). Bei P(0|3) befindet sich eine kleine positive Probeladung. Die Kraft auf die Probeladung wird als Pfeil von 1 Kästchen Länge gezeichnet, der in P beginnt. Wo liegt die Pfeilspitze?',
      x: 0,
      y: 2,
      xRange: [-5, 5],
      yRange: [-5, 6],
      cellSize: 28,
      markers: [
        { x: 0, y: 0, label: '−Q', color: '#2563eb' },
        { x: 0, y: 3, label: 'P' },
      ],
      instruction: 'Tippe auf die Spitze des Kraftpfeils:',
      solution: '(0|2)',
      explanation:
        'Ungleichnamige Ladungen ziehen sich an. Die positive Probeladung wird zur negativen Ladung hingezogen, also nach unten: Pfeilspitze bei (0|2). So verlaufen die Feldlinien einer negativen Punktladung von außen nach innen.',
      fachwissen: {
        text: 'Die Richtung des elektrischen Feldes ist als Kraftrichtung auf eine positive Probeladung festgelegt. Gleichnamige Ladungen stoßen sich ab, ungleichnamige ziehen sich an; daraus folgt die Pfeilrichtung.',
      },
      dedupeKey: `${KEY}-fl-probe-minus-quelle`,
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'start',
        q: 'Zwischen zwei großen waagerechten Platten (oben +, unten −, Abstand 6 Kästchen) verlaufen die Feldlinien senkrecht. Eine Feldlinie beginnt an der oberen Platte im Punkt A(−2|3). In welchem Punkt endet sie an der unteren Platte?',
        x: -2, y: -3,
        markers: [{ x: -2, y: 3, label: 'A' }],
        expl: 'Im homogenen Feld verlaufen die Feldlinien parallel und senkrecht zu den Platten. Die Linie von A(−2|3) führt gerade nach unten und endet bei (−2|−3).',
      },
      {
        id: 'ende',
        q: 'Zwischen zwei großen waagerechten Platten (oben +, unten −, Abstand 6 Kästchen) verlaufen die Feldlinien senkrecht. Eine Feldlinie endet an der unteren Platte im Punkt B(3|−3). In welchem Punkt beginnt sie an der oberen Platte?',
        x: 3, y: 3,
        markers: [{ x: 3, y: -3, label: 'B' }],
        expl: 'Im homogenen Feld verlaufen die Feldlinien parallel und senkrecht zu den Platten. Die Linie, die in B(3|−3) endet, kommt senkrecht von oben und beginnt bei (3|3).',
      },
    ])
    return coordinateClickTask({
      question: s.q,
      x: s.x,
      y: s.y,
      xRange: [-5, 5],
      yRange: [-4, 4],
      cellSize: 30,
      markers: [
        { x: -4, y: 3, label: '+', color: '#dc2626' },
        { x: 0, y: 3, label: '+', color: '#dc2626' },
        { x: 4, y: 3, label: '+', color: '#dc2626' },
        { x: -4, y: -3, label: '−', color: '#2563eb' },
        { x: 0, y: -3, label: '−', color: '#2563eb' },
        { x: 4, y: -3, label: '−', color: '#2563eb' },
        ...s.markers,
      ],
      instruction: 'Tippe auf den gesuchten Punkt:',
      solution: `(${s.x}|${s.y})`,
      explanation: s.expl,
      fachwissen: {
        text: 'Zwischen den Platten eines Kondensators ist das Feld homogen: Die Feldlinien sind parallele Geraden, die senkrecht auf den Platten stehen und von der positiven zur negativen Platte laufen. Ihr Abstand ist überall gleich, das Feld ist überall gleich stark.',
      },
      dedupeKey: `${KEY}-fl-platten-${s.id}`,
    })
  },
  () =>
    ms({
      key: 'fl-aussagen',
      q: 'Welche Aussagen über Feldlinien stimmen? (mehrere möglich)',
      correct: [
        'Feldlinien sind ein Modell zur Beschreibung von Feldern.',
        'Die Tangente an eine Feldlinie zeigt die Kraftrichtung auf eine Probe.',
        'Je dichter die Feldlinien, desto stärker das Feld.',
      ],
      wrong: [
        'Feldlinien sind tatsächlich vorhandene, unsichtbare Fäden im Raum.',
        'Elektrische Feldlinien sind immer geschlossene Kurven.',
      ],
      solution: 'Modell, Tangente = Kraftrichtung, Dichte = Stärke.',
      expl:
        'Feldlinien sind nur gedachte Hilfslinien. Elektrische Feldlinien beginnen und enden auf Ladungen und sind nicht geschlossen; geschlossen sind nur die magnetischen.',
      fw: 'Feldlinien sind ein anschauliches Modell, kein reales Objekt. Sie geben die Kraftrichtung an jedem Punkt an, und ihre Dichte zeigt die Stärke des Feldes. Magnetische Feldlinien sind geschlossen, elektrische beginnen und enden an Ladungen.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'fl-bilder',
      q: 'Ordne jede Beschreibung eines Feldlinienbildes der passenden Feldquelle zu.',
      left: [
        'Linien laufen strahlenförmig von einem Punkt nach außen.',
        'Linien laufen von außen strahlenförmig auf einen Punkt zu.',
        'Parallele, gleich weit entfernte Linien zwischen zwei Flächen.',
        'Geschlossene Linien: außen von Nord nach Süd, innen von Süd nach Nord.',
      ],
      right: [
        'positive Punktladung',
        'negative Punktladung',
        'Plattenkondensator (zwischen den Platten)',
        'Stabmagnet',
      ],
      expl:
        'Die Feldlinienform verrät die Quelle: nach außen = positive Ladung, nach innen = negative Ladung, parallel = Plattenkondensator, geschlossen = Magnet.',
      fw: 'Das Feldlinienbild ist für jede Anordnung typisch und verrät die Quelle des Feldes. Man achtet auf die Form der Linien, auf ihre Richtung und darauf, ob sie irgendwo beginnen und enden oder in sich geschlossen sind.',
    }),
  (rng) =>
    classifySlotsTask(rng, {
      dedupeKey: `${KEY}-fl-magnet-oder-elektrisch`,
      question: 'Gehört die Aussage zum magnetischen Feld oder zum elektrischen Feld?',
      slotLabels: ['magnetisches Feld', 'elektrisches Feld'],
      itemLabels: [
        'Die Feldlinien sind geschlossene Kurven.',
        'Die Feldlinien beginnen auf positiven Ladungen.',
        'Eisenfeilspäne machen das Linienbild sichtbar.',
        'Die Feldrichtung ist die Kraftrichtung auf eine positive Probeladung.',
        'Eine Kompassnadel richtet sich entlang der Feldlinien aus.',
        'Die Feldlinien enden auf negativen Ladungen.',
      ],
      correctSlots: [0, 1, 0, 1, 0, 1],
      solution:
        'Magnetisch: geschlossene Linien, Eisenfeilspäne, Kompassnadel. Elektrisch: Beginn auf +, Probeladung, Ende auf −.',
      explanation:
        'Magnetische Feldlinien sind geschlossen und lassen sich mit Eisenfeilspänen oder Kompassnadel zeigen. Elektrische Feldlinien beginnen auf positiven und enden auf negativen Ladungen.',
      fachwissen: {
        text: 'Magnetische und elektrische Felder werden ähnlich durch Feldlinien beschrieben, unterscheiden sich aber in der Quelle: Magnetfelder haben keine Einzelpole, die Linien sind geschlossen. Elektrische Felder gehen von Ladungen aus, die Linien beginnen und enden dort.',
      },
    }),
)

export const PHYSIK_K7_LB1_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k7-lb1-kraftbegriff__neu': kraftbegriffNeu,
  'ph-k7-lb1-gewichtskraft__neu': gewichtskraftNeu,
  'ph-k7-lb1-kraefte__neu': kraefteNeu,
  'ph-k7-lb1-feder__neu': federNeu,
  'ph-k7-lb1-hebel': hebel,
  'ph-k7-lb1-reibung__neu': reibungNeu,
  'ph-k7-lb1-magnet__neu': magnetNeu,
  'ph-k7-lb1-elektrostatik__neu': elektrostatikNeu,
  'ph-k7-lb1-feldlinien': feldlinien,
}
