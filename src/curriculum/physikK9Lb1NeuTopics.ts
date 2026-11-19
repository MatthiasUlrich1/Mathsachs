/**
 * Physik Gymnasium Sachsen, Klasse 9, Lernbereich 1: Grundlagen der Elektronik.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K9_LB1_NEU_TOPIC_IDS:
 *
 *   - ph-k9-lb1-diode  Diode (Durchlass-/Sperrrichtung, Kennlinie, Anwendungen)
 *   - ph-k9-lb1-transistor  Transistor (Einblick: Schalter und Verstärker, qualitativ)
 *   - ph-k9-lb1-led  LED (Durchlassspannung, Vorwiderstand berechnen und aufbauen)
 *   - ph-k9-lb1-digital  Digitale Grundschaltungen (Gatter, Pegel, Wahrheitstabellen)
 *   - ph-k9-lb1-halbleiter  Halbleiter: Dotierung und pn-Übergang
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren (physik9.ts) werden
 *   nicht angefasst. HAND_WRITTEN (physik9.ts, ph-k9-lb1-elektronik) gewinnt bei Überschneidung;
 *   dessen Szenarien (Durchlass/Sperr-Grundaussage, „Was bedeutet LED?“, Transistor-Anschlussanzahl)
 *   werden hier nicht wiederholt.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k9n:), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen desselben Lernbereichs.
 * - Regel 0c: Aufgaben mit demselben Szenario teilen sich über `grp(...)` gemeinsame contentIds
 *   (Mechanismus aus uniqueRound.ts) und kommen höchstens einmal in dieselbe Runde.
 * - Abgrenzung zu K6 LB4 (UND/ODER mit Lampen in Reihe/Parallel) und K7 LBW (Klingel, Wechselschaltung
 *   mit zwei Umschaltern): Hier geht es um Gatter als Bausteine mit Pegeln (0/1), Wahrheitstabellen und
 *   Transistorschaltungen. Die Schaltungsbau-Aufgaben nutzen LEDs (Pegelanzeige mit einem Umschalter,
 *   LED mit Vorwiderstand), keine UND-/ODER-Lampenschaltung und keine Wechselschaltung.
 * - Niveau: Transistor ist Einblick. Rechnungen mit Stromverstärkung B nur als eine Aufgabe (I_C = B · I_B,
 *   einmal als Zahleneingabe, einmal am Messgerät, nie beide in derselben Runde); sonst qualitativ
 *   (Schalter, Verstärker, Energie aus der Versorgungsquelle, Basisvorwiderstand).
 * - Fachwissen vor dem Prüfen enthält nur allgemeine Formeln und Hintergrund, nie die konkrete Antwort.
 * - Prüfen: npx vitest run physikNeuQuality -t "K9 LB1"
 *
 * Konventionen: technische Stromrichtung (von + nach −). Si-Diode und Basis-Emitter-Strecke:
 * etwa 0,7 V. LED-Durchlassspannungen (Richtwerte bei etwa 10 bis 20 mA): Infrarot 1,2 V, rot 1,9 V
 * (in Aufgaben meist 2,0 V), gelb/grün 2,1 V, weiß/blau 3,0 bis 3,2 V. Gängige LED-Ströme 10 bis 20 mA.
 * Vorwiderstände werden als rechnerischer Wert verlangt (nicht auf E-Reihen gerundet), außer in der
 * ausdrücklichen E12-Aufgabe. Keine Fallbeschleunigung nötig.
 * Es gibt kein Diodenbauteil im Schaltungsbaukasten (circuitBuildTask): Dort wird die LED verwendet.
 * Polung im Baukasten: Anode = Anschluss auf der Seite des Dreiecks (in Grundstellung links), Kathode =
 * Seite des Strichs; die Batterie hat ihren Pluspol (mit „+“ gekennzeichnet, langer Strich) in
 * Grundstellung links. Eine falsch gepolte LED bleibt dunkel, sodass jede Prüfregel scheitert, die ein
 * Leuchten der LED verlangt (closedLoop/logic).
 */
import type { Rng } from '../lib/rng'
import { classifySlotsTask } from './biologieHelpers'
import {
  choicePickTask,
  circuitBuildTask,
  causeEffectTask,
  coordinateClickTask,
  dragDropSortTask,
  meterReadTask,
  mixedVariants,
  multiSelectTask,
  numberLineTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import { CIRCUIT_DEFAULT_INSTRUCTION } from './circuitTaskHelpers'
import { SERIES_EXAMPLE } from '../lib/circuitExamples'
import type { Task, Topic } from './types'

export const PHYSIK_K9_LB1_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k9-lb1-diode',
  'ph-k9-lb1-transistor',
  'ph-k9-lb1-led',
  'ph-k9-lb1-digital',
  'ph-k9-lb1-halbleiter',
]

// ─── lokale Helfer (nur Verpackung, keine Inhalte) ────────────────────────────

const KEY = 'ph:k9n:lb1'

const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/**
 * Regel 0c: Aufgaben mit demselben Szenario teilen eine Gruppen-ID (contentIds). Eine Runde
 * (buildUniqueTaskRound) nimmt aus einer Gruppe höchstens eine Aufgabe.
 */
const grp =
  (gen: (rng: Rng) => Task, ...groups: string[]) =>
  (rng: Rng): Task => ({ ...gen(rng), contentIds: groups.map((g) => `${KEY}-grp-${g}`) })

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
      instruction: s.hint ?? 'Ziehe jede Aussage in das passende Feld.',
    }),
    dedupeKey: `${KEY}-${s.key}`,
  })

/** Widget-Aufgaben (meterReadTask, circuitBuildTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

const nl = (
  key: string,
  fw: string,
  input: Parameters<typeof numberLineTask>[0],
): ((rng: Rng) => Task) => {
  return () => ({ ...numberLineTask(input), dedupeKey: `${KEY}-${key}`, fachwissen: { text: fw } })
}

/** Hinweis zur Polung im Schaltungsbaukasten (für instruction, ohne die Lösung zu verraten). */
const LED_POLUNG_HINWEIS =
  ' Polung: Das Dreieck im Symbol der LED zeigt in ihre Durchlassrichtung. Die technische Stromrichtung verläuft außerhalb der Batterie vom Pluspol (Seite mit „+“, langer Strich) zum Minuspol. Eine falsch gepolte LED bleibt dunkel.'

// ─── ph-k9-lb1-diode: Diode (Durchlass, Sperr, Kennlinie) ─────────────────────

const diode: Topic['generate'] = mixedVariants(
  pm({
    key: 'diode-anschluesse',
    q: 'Ordne die Begriffe der Diode zu.',
    pairs: [
      ['Anode', 'Anschluss an der p-Schicht (Seite des Dreiecks)'],
      ['Kathode', 'Anschluss an der n-Schicht (Seite des Striches)'],
      ['Durchlassrichtung', 'Pluspol an der Anode, Minuspol an der Kathode'],
      ['Sperrrichtung', 'Pluspol an der Kathode, Minuspol an der Anode'],
    ],
    why: 'Die Diode besteht aus einer p- und einer n-Schicht. Die p-Seite heißt Anode, die n-Seite Kathode. Der Strom geht nur dann gut hindurch, wenn die Anode an der positiveren Seite liegt.',
    fw: 'Eine Diode ist ein Halbleiterbauteil mit zwei Anschlüssen. Sie besteht aus einer p-Schicht und einer n-Schicht, die zusammen einen pn-Übergang bilden.',
  }),
  mc({
    key: 'diode-dreieck',
    q: 'Im Schaltzeichen einer Diode zeigt das Dreieck in eine Richtung. Was bedeutet diese Richtung?',
    right: 'Sie zeigt die technische Stromrichtung, in der die Diode den Strom durchlässt.',
    wrong: [
      'Sie zeigt die Richtung, in der sich die Elektronen im Draht bewegen.',
      'Sie zeigt die einzige Richtung, in der die Diode sperrt.',
      'Sie zeigt die Richtung, in die die Diode Licht abstrahlt.',
    ],
    why: 'Das Dreieck ist wie ein Pfeil in technischer Stromrichtung gezeichnet, also von Plus nach Minus. In dieser Richtung ist die Diode durchlässig. Die Elektronen bewegen sich dabei entgegengesetzt zum Pfeil.',
    fw: 'In der Technik gilt die Vereinbarung, dass der Strom außerhalb der Spannungsquelle vom Pluspol zum Minuspol fließt. Schaltzeichen sind so gewählt, dass sie die Funktion des Bauteils andeuten.',
  }),
  grp(
    mc({
      key: 'diode-verpolt-laempchen',
      q: 'Eine Silizium-Diode liegt in Reihe mit einem Glühlämpchen an einer 4,5-V-Batterie. Die Kathode der Diode ist mit dem Pluspol der Batterie verbunden. Was ist zu beobachten?',
      right: 'Das Lämpchen bleibt dunkel, weil die Diode in Sperrrichtung gepolt ist.',
      wrong: [
        'Das Lämpchen leuchtet hell, weil eine Diode den Strom immer durchlässt.',
        'Das Lämpchen leuchtet nur halb so hell, weil die Diode den Strom halbiert.',
        'Das Lämpchen leuchtet heller als ohne Diode, weil die Diode den Strom verstärkt.',
      ],
      why: 'Mit der Kathode am Pluspol sperrt die Diode. Es fließt nur ein winziger Sperrstrom, der das Lämpchen nicht zum Glühen bringt. Die Batteriespannung fällt fast vollständig an der Diode ab.',
      fw: 'Ob eine Diode Strom durchlässt, hängt davon ab, wie ihre beiden Anschlüsse mit Plus- und Minuspol verbunden sind. Anode und Kathode dürfen deshalb nicht vertauscht werden.',
    }),
    'diode-sperrbetrieb',
  ),
  grp(
    val({
      key: 'diode-reihe-widerstand-strom',
      q: 'Eine Silizium-Diode (Durchlassspannung 0,7 V) liegt in Durchlassrichtung in Reihe mit einem Widerstand von 430 Ω an einer 5,0-V-Quelle. Berechne die Stromstärke.',
      value: 10,
      unit: 'mA',
      kind: 'integer',
      solution: '10 mA',
      why: 'An der Diode fallen 0,7 V ab, am Widerstand bleiben 5,0 V − 0,7 V = 4,3 V. Daraus folgt I = U / R = 4,3 V / 430 Ω = 0,010 A = 10 mA.',
      fw: 'In der Reihenschaltung ergeben die Teilspannungen zusammen die Quellenspannung, und durch alle Bauteile fließt dieselbe Stromstärke. Für den Widerstand gilt I = U / R.',
    }),
    'diode-reihe-rechnung',
  ),
  grp(
    val({
      key: 'diode-zwei-in-reihe-strom',
      q: 'Zwei Silizium-Dioden (Durchlassspannung je 0,7 V) liegen in Durchlassrichtung hintereinander in Reihe mit einem Widerstand von 180 Ω an einer 5,0-V-Quelle. Berechne die Stromstärke.',
      value: 20,
      unit: 'mA',
      kind: 'integer',
      solution: '20 mA',
      why: 'Die beiden Dioden nehmen zusammen 2 · 0,7 V = 1,4 V auf, am Widerstand bleiben 5,0 V − 1,4 V = 3,6 V. Daraus folgt I = 3,6 V / 180 Ω = 0,020 A = 20 mA.',
      fw: 'Bei Bauteilen in Reihe addieren sich die Teilspannungen. Die Stromstärke ist an allen Stellen des unverzweigten Stromkreises gleich groß.',
    }),
    'diode-reihe-rechnung',
  ),
  nl(
    'diode-zahlengerade-urest',
    'Bei einer Reihenschaltung teilt sich die Quellenspannung auf die Bauteile auf: Die Teilspannungen ergeben zusammen die Gesamtspannung. Eine leitende Silizium-Diode nimmt dabei etwa 0,7 V auf.',
    {
      question:
        'Eine Silizium-Diode (Durchlassspannung 0,7 V) liegt in Durchlassrichtung in Reihe mit einem Widerstand an einer 3,0-V-Quelle. Markiere auf der Zahlengeraden die Spannung am Widerstand.',
      min: 0,
      max: 3,
      step: 0.1,
      decimals: 1,
      labelStep: 0.5,
      value: 2.3,
      solution: '2,3 V',
      explanation: 'Die Spannungen in der Reihenschaltung addieren sich zur Quellenspannung: 3,0 V − 0,7 V = 2,3 V liegen am Widerstand.',
    },
  ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Voltmeter ist direkt an die Anschlüsse einer Silizium-Diode angeschlossen, die mit etwa 10 mA in Durchlassrichtung betrieben wird. Lies die Spannung ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 1,
        majorStep: 0.2,
        minorStep: 0.05,
        unit: 'V',
        value: 0.7,
        range: 'Messbereich 0 … 1 V',
        solution: '0,7 V',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 0,2 V) liegen vier Teilstriche, ein Teilstrich steht also für 0,05 V. Der Zeiger steht zwei Teilstriche hinter der 0,6: 0,7 V. Das ist die typische Durchlassspannung einer Silizium-Diode.',
        dedupeKey: `${KEY}-diode-meter-durchlass-lesen`,
      }),
      'Die Durchlassspannung einer Diode hängt vor allem vom Halbleitermaterial ab und ändert sich bei wachsender Stromstärke nur wenig. Beim Ablesen bestimmt man zuerst, wofür ein Teilstrich steht.',
    ),
  grp(
    (): Task =>
      withFw(
        meterReadTask({
          question:
            'Eine Silizium-Diode ist in Sperrrichtung in Reihe mit einem Widerstand von 1 kΩ an eine 6,0-V-Batterie angeschlossen. Der Sperrstrom ist so klein, dass er vernachlässigt werden kann. Stelle den Zeiger des Voltmeters, das an der Diode liegt, auf den angezeigten Wert ein.',
          instrument: 'voltmeter',
          mode: 'set',
          min: 0,
          max: 10,
          majorStep: 2,
          minorStep: 0.5,
          unit: 'V',
          value: 6,
          range: 'Messbereich 0 … 10 V',
          solution: 'Zeiger bei 6 V',
          explanation:
            'Fließt praktisch kein Strom, fällt am Widerstand keine Spannung ab (U = R · I ≈ 0 V). Die gesamte Batteriespannung von 6 V liegt dann an der sperrenden Diode.',
          dedupeKey: `${KEY}-diode-meter-sperr-einstellen`,
        }),
        'In einer Reihenschaltung gilt für jeden Widerstand U = R · I. Die Teilspannungen ergeben zusammen immer die Spannung der Quelle.',
      ),
    'diode-sperrbetrieb',
  ),
  (): Task => ({
    ...coordinateClickTask({
      question:
        'Eine Silizium-Diode wird mit der Spannung −3 V betrieben (Minuszeichen: Sperrrichtung). Markiere im Kennlinien-Diagramm (Spannung U in V waagerecht, Stromstärke I in mA senkrecht) den Punkt der Kennlinie bei dieser Spannung.',
      x: -3,
      y: 0,
      xRange: [-4, 2],
      yRange: [0, 10],
      solution: 'Punkt (−3 | 0)',
      explanation: 'In Sperrrichtung ist die Stromstärke praktisch null. Der Punkt der Kennlinie liegt deshalb bei U = −3 V auf der Rechtsachse, also bei I = 0 mA.',
      instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
    }),
    dedupeKey: `${KEY}-diode-kennlinie-sperrpunkt`,
    fachwissen: {
      text: 'In einer Kennlinie wird die Stromstärke über der Spannung aufgetragen. Negative Spannungswerte bedeuten bei einer Diode, dass sie in Sperrrichtung betrieben wird.',
    },
  }),
  ms({
    key: 'diode-anwendungen',
    q: 'Wofür werden Dioden in der Elektronik eingesetzt?',
    right: [
      'zum Gleichrichten von Wechselspannung',
      'als Verpolungsschutz, wenn Batterien falsch herum eingelegt werden können',
      'als Leuchtdiode (LED) zur Anzeige und Beleuchtung',
    ],
    wrong: [
      'zum Verstärken eines kleinen Stroms zu einem großen Strom',
      'zum stufenlosen Einstellen der Stromstärke wie ein regelbarer Widerstand',
      'zum Speichern von elektrischer Ladung wie ein Akku',
    ],
    why: 'Weil die Diode den Strom nur in einer Richtung durchlässt, kann sie Wechselstrom gleichrichten und Schaltungen bei falscher Polung schützen. Leuchtdioden sind Dioden, die in Durchlassrichtung Licht abstrahlen. Das Verstärken übernimmt der Transistor; Ladung speichern Kondensator und Akku.',
    fw: 'Eine Diode ist ein Bauteil, dessen Widerstand von der Stromrichtung abhängt. Welche Aufgaben sie in Schaltungen übernehmen kann, folgt aus dieser Eigenschaft.',
  }),
  mc({
    key: 'diode-gleichrichter-oszi',
    q: 'Eine Diode liegt in Reihe mit einem Widerstand an einer sinusförmigen Wechselspannung. Welcher Verlauf ergibt sich für die Spannung am Widerstand?',
    right: 'Nur jede zweite Halbwelle (die positiven) ist vorhanden, die negativen fehlen.',
    wrong: [
      'Die Wechselspannung bleibt vollständig erhalten.',
      'Es entsteht eine glatte, konstante Gleichspannung ohne jede Schwankung.',
      'Die Spannung ist doppelt so groß wie die der Quelle.',
    ],
    why: 'In einer Halbwelle ist die Diode in Durchlassrichtung gepolt und leitet. In der anderen Halbwelle sperrt sie, und am Widerstand liegt keine Spannung. Der Strom fließt also nur in einer Richtung, ist aber noch pulsierend.',
    fw: 'Eine Wechselspannung wechselt periodisch ihr Vorzeichen: Auf eine positive folgt eine negative Halbwelle. Wie die Diode jede Halbwelle behandelt, hängt von ihrer Polung ab.',
  }),
  ce({
    key: 'diode-sperrschicht-zustaende',
    q: 'Ordne jedem Betriebszustand der Diode zu, was am pn-Übergang geschieht.',
    leftTitle: 'Betriebszustand',
    rightTitle: 'Wirkung',
    pairs: [
      ['Durchlassrichtung mit mehr als etwa 0,7 V', 'Die Sperrschicht wird abgebaut, und es fließt ein großer Strom.'],
      ['Sperrrichtung mit kleiner Spannung', 'Die Sperrschicht wird breiter, und es fließt praktisch kein Strom.'],
      ['Sperrspannung über dem zulässigen Höchstwert', 'Die Sperrschicht bricht durch, der Strom steigt stark an, und die Diode kann zerstört werden.'],
    ],
    why: 'In Durchlassrichtung überwindet die äußere Spannung die Spannung der Sperrschicht, und Ladungsträger strömen durch den Übergang. In Sperrrichtung wird die Sperrschicht verbreitert, bis auf einen winzigen Sperrstrom nichts fließt. Wird die höchstzulässige Sperrspannung überschritten, kommt es zum Durchbruch.',
    fw: 'Am pn-Übergang bildet sich von selbst eine Sperrschicht ohne frei bewegliche Ladungsträger. Eine äußere Spannung kann diese Schicht verkleinern oder vergrößern.',
  }),
  mc({
    key: 'diode-kennlinie-beschreibung',
    q: 'Welche Aussage beschreibt die Kennlinie einer Silizium-Diode (Stromstärke I über Spannung U) richtig?',
    right: 'In Sperrrichtung ist I praktisch null; in Durchlassrichtung bleibt I bis etwa 0,7 V sehr klein und steigt danach steil an.',
    wrong: [
      'Die Kennlinie ist eine Gerade durch den Ursprung, die Stromstärke ist proportional zur Spannung.',
      'Die Stromstärke ist in beiden Richtungen gleich groß, nur das Vorzeichen ist anders.',
      'Die Stromstärke sinkt mit wachsender Durchlassspannung.',
    ],
    why: 'Eine Diode folgt nicht dem Ohmschen Gesetz. Bis zur Schwellenspannung von etwa 0,7 V fließt fast kein Strom, danach nimmt er mit kleinen Spannungszuwächsen sehr stark zu. In Sperrrichtung bleibt er praktisch null.',
    fw: 'Eine Kennlinie zeigt, wie die Stromstärke durch ein Bauteil von der angelegten Spannung abhängt. Bei einem ohmschen Widerstand ist sie eine Gerade durch den Ursprung.',
  }),
  cls({
    key: 'diode-polung-klassifizieren',
    q: 'Leitet die Diode, oder sperrt sie? Ordne jede Anschlussart zu.',
    slots: ['Die Diode leitet.', 'Die Diode sperrt.'],
    items: [
      ['Die Anode ist mit +4,5 V und die Kathode mit 0 V verbunden.', 0],
      ['Die Kathode ist mit +4,5 V und die Anode mit 0 V verbunden.', 1],
      ['Der Strich des Schaltzeichens zeigt zum Minuspol der Batterie.', 0],
      ['Der Strich des Schaltzeichens zeigt zum Pluspol der Batterie.', 1],
    ],
    why: 'Eine Diode leitet, wenn die Anode (p-Schicht) positiver ist als die Kathode (n-Schicht). Der Strich des Schaltzeichens steht an der Kathode; zeigt er zum Pluspol, ist die Diode in Sperrrichtung gepolt.',
    fw: 'Wie eine Diode angeschlossen ist, entscheidet über ihr Verhalten in der Schaltung. Man beurteilt das, indem man prüft, welche ihrer beiden Seiten näher am Pluspol liegt.',
  }),
)

// ─── ph-k9-lb1-transistor: Transistor (Einblick, qualitativ) ──────────────────

const transistor: Topic['generate'] = mixedVariants(
  pm({
    key: 'transistor-anschluss-rolle',
    q: 'Ordne beim npn-Transistor die Begriffe der passenden Beschreibung zu.',
    pairs: [
      ['Basis', 'Hier fließt der kleine Steuerstrom hinein.'],
      ['Kollektor', 'Hier tritt der große Laststrom ein.'],
      ['Emitter', 'Hier fließen Basis- und Kollektorstrom wieder heraus.'],
      ['Stromverstärkung B', 'Verhältnis von Kollektorstrom zu Basisstrom'],
    ],
    why: 'Beim npn-Transistor fließen Basis- und Kollektorstrom zusammen über den Emitter ab. Die Stromverstärkung B gibt an, wie viel mal größer der Kollektorstrom als der Basisstrom ist.',
    fw: 'Der bipolare Transistor ist ein Halbleiterbauteil mit drei Anschlüssen. Sie heißen Basis (B), Kollektor (C) und Emitter (E).',
  }),
  grp(
    val({
      key: 'transistor-kollektorstrom',
      q: 'Ein Transistor hat die Stromverstärkung B = 150. Durch die Basis fließt ein Strom von 0,2 mA. Berechne die Stärke des Kollektorstroms.',
      value: 30,
      unit: 'mA',
      kind: 'integer',
      solution: '30 mA',
      why: 'Aus B = I_C / I_B folgt I_C = B · I_B = 150 · 0,2 mA = 30 mA.',
      fw: 'Die Stromverstärkung B ist das Verhältnis von Kollektorstrom zu Basisstrom: B = I_C / I_B. Bei Kleinsignaltransistoren liegt sie oft bei einigen Hundert.',
    }),
    'transistor-kollektorstrom-rechnung',
  ),
  grp(
    (): Task =>
      withFw(
        meterReadTask({
          question:
            'Ein Transistor mit der Stromverstärkung B = 80 wird mit dem Basisstrom 0,25 mA betrieben. Stelle den Zeiger des Amperemeters im Kollektorkreis auf den Kollektorstrom ein.',
          instrument: 'amperemeter',
          mode: 'set',
          min: 0,
          max: 50,
          majorStep: 10,
          minorStep: 2,
          unit: 'mA',
          value: 20,
          range: 'Messbereich 0 … 50 mA',
          solution: 'Zeiger bei 20 mA',
          explanation:
            'Der Kollektorstrom ist I_C = B · I_B = 80 · 0,25 mA = 20 mA. Zwischen zwei Zahlenmarken (Abstand 10 mA) liegen fünf Teilstriche mit je 2 mA, 20 mA liegt also genau auf der Zahlenmarke 20.',
          dedupeKey: `${KEY}-transistor-meter-kollektorstrom`,
        }),
        'Das Amperemeter im Kollektorkreis misst den Laststrom, den der Transistor steuert. Beim Einstellen am Messgerät muss man den Messbereich beachten.',
      ),
    'transistor-kollektorstrom-rechnung',
  ),
  mc({
    key: 'transistor-basisschalter-offen',
    q: 'Ein Transistor schaltet eine Lampe. Der Schalter in der Basisleitung wird geöffnet. Was geschieht?',
    right: 'Der Basisstrom wird null, der Transistor sperrt, und die Lampe erlischt.',
    wrong: [
      'Die Lampe leuchtet unverändert weiter, weil der Kollektorstrom nicht vom Basisstrom abhängt.',
      'Die Lampe leuchtet heller, weil nun der gesamte Strom über den Kollektor fließt.',
      'Der Transistor wird zur Diode und lässt den Strom nur noch rückwärts durch.',
    ],
    why: 'Ohne Basisstrom kann zwischen Kollektor und Emitter kein nennenswerter Strom fließen. Der Transistor wirkt dann wie ein geöffneter Schalter, und der Lampenstromkreis ist unterbrochen.',
    fw: 'Ein Transistor kann einen großen Strom mit Hilfe eines kleinen Stroms schalten. Der große Strom fließt dabei zwischen Kollektor und Emitter.',
  }),
  grp(
    ms({
      key: 'transistor-eigenschaften',
      q: 'Welche Aussagen zum bipolaren Transistor sind richtig?',
      right: [
        'Ein kleiner Basisstrom kann einen viel größeren Kollektorstrom steuern.',
        'Er kann als elektronischer Schalter ohne bewegliche Teile arbeiten.',
        'Die Energie für das verstärkte Signal kommt aus der Spannungsquelle im Laststromkreis.',
      ],
      wrong: [
        'Er erzeugt zusätzliche Energie, sodass die abgegebene Leistung größer ist als alles, was zugeführt wird.',
        'Er lässt den Strom nur in einer Richtung durch, unabhängig vom Basisstrom.',
        'Er benötigt keine Versorgungsspannung, weil er die Energie aus dem Eingangssignal entnimmt.',
      ],
      why: 'Der Transistor steuert den Strom aus einer Hilfsquelle mit einem kleinen Steuerstrom. Er verstärkt also das Signal, ohne Energie zu erzeugen: Die zusätzliche Leistung stammt aus der Versorgungsspannung.',
      fw: 'Transistoren werden zum Schalten und zum Verstärken von Strömen eingesetzt. Auch für sie gilt der Energieerhaltungssatz.',
    }),
    'transistor-energie',
  ),
  grp(
    mc({
      key: 'transistor-verstaerker-energie',
      q: 'Ein Verstärker macht aus einem schwachen Mikrofonsignal ein starkes Lautsprechersignal. Woher stammt die zusätzliche Leistung?',
      right: 'Aus der Spannungsquelle (z. B. Batterie oder Netzteil) des Verstärkers; der Transistor steuert sie nur.',
      wrong: [
        'Der Transistor erzeugt sie selbst durch seine Halbleiterschichten.',
        'Sie stammt aus dem Mikrofon, das Energie gespeichert hat.',
        'Sie stammt aus der Umgebungswärme, die der Transistor aufnimmt.',
      ],
      why: 'Das schwache Eingangssignal steuert nur den Basisstrom. Die Leistung im Lautsprecherkreis liefert die Versorgungsquelle. Würde der Transistor Energie erzeugen, wäre das ein Widerspruch zur Energieerhaltung.',
      fw: 'Ein Verstärker macht aus einem schwachen Signal ein stärkeres. Dabei kann keine Energie aus dem Nichts entstehen.',
    }),
    'transistor-energie',
  ),
  grp(
    srt({
      key: 'transistor-daemmerungsschalter-kette',
      q: 'Eine Lampe soll bei Dunkelheit automatisch angehen. Ein Fotowiderstand (Widerstand steigt bei Dunkelheit) liegt zwischen Basis und Minuspol, ein fester Widerstand zwischen Pluspol und Basis. Bringe die Vorgänge in die richtige Reihenfolge.',
      inOrder: [
        'Es wird dunkel.',
        'Der Widerstand des Fotowiderstands steigt.',
        'Die Spannung an der Basis steigt über etwa 0,7 V.',
        'Ein Basisstrom fließt.',
        'Der Kollektorstrom schaltet die Lampe ein.',
      ],
      why: 'Zuerst ändert sich die Helligkeit und damit der Widerstand des Fotowiderstands. Dadurch steigt die Spannung an der Basis. Überschreitet sie etwa 0,7 V, fließt ein Basisstrom, und der Transistor schaltet den Laststrom für die Lampe.',
      fw: 'In einem Spannungsteiler aus zwei Widerständen erhält der größere Widerstand den größeren Anteil der Gesamtspannung. Die Spannung zwischen Basis und Emitter entscheidet darüber, ob ein Basisstrom fließt.',
    }),
    'transistor-daemmerung',
  ),
  grp(
    mc({
      key: 'transistor-daemmerung-vertauscht',
      q: 'In einer Schaltung mit Transistor liegt ein Fotowiderstand (Widerstand sinkt bei Helligkeit) zwischen Pluspol und Basis, ein fester Widerstand zwischen Basis und Minuspol. Die Lampe im Kollektorkreis leuchtet nur, wenn ein Basisstrom fließt. Wann leuchtet die Lampe?',
      right: 'Bei Helligkeit, weil dann der Widerstand des Fotowiderstands klein und die Spannung an der Basis hoch ist.',
      wrong: [
        'Bei Dunkelheit, weil dann der Widerstand des Fotowiderstands groß und die Spannung an der Basis hoch ist.',
        'Immer, weil der Transistor ständig einen Basisstrom erhält.',
        'Nie, weil der Fotowiderstand den Basisstrom stets sperrt.',
      ],
      why: 'Der Fotowiderstand liegt jetzt auf der Seite des Pluspols. Bei Helligkeit wird sein Widerstand klein, und fast die gesamte Spannung liegt am festen Widerstand, also zwischen Basis und Minuspol. Die Basisspannung steigt, ein Basisstrom fließt, und die Lampe leuchtet.',
      fw: 'Die Basisspannung wird durch das Verhältnis der beiden Widerstände des Spannungsteilers festgelegt. Vertauscht man die Bauteile, vertauscht man auch das Verhalten der Schaltung.',
    }),
    'transistor-daemmerung',
  ),
  mc({
    key: 'transistor-vorteil-schalter',
    q: 'Welchen Vorteil hat ein Transistor als Schalter gegenüber einem mechanischen Schalter?',
    right: 'Er schaltet ohne bewegliche Teile sehr schnell und ist extrem klein.',
    wrong: [
      'Er braucht zum Schalten überhaupt keine Steuerspannung.',
      'Er hat in jedem Zustand einen Widerstand von exakt null.',
      'Er schaltet größere Ströme als jeder mechanische Schalter.',
    ],
    why: 'Der Transistor wird elektrisch gesteuert und hat keine Kontakte, die sich abnutzen. Er kann millionen- bis milliardenfach pro Sekunde schalten und auf kleinstem Raum untergebracht werden.',
    fw: 'Ein Schalter kann von Hand, durch einen Magneten oder durch ein elektrisches Signal betätigt werden. In einem Prozessor müssen Milliarden Schaltvorgänge pro Sekunde möglich sein.',
  }),
  ce({
    key: 'transistor-basisstrom-wirkung',
    q: 'Ein Transistor steuert eine Lampe im Kollektorkreis. Ordne dem Basisstrom die Folge zu.',
    leftTitle: 'Basisstrom',
    rightTitle: 'Folge',
    pairs: [
      ['kein Basisstrom', 'Transistor sperrt, Lampe aus'],
      ['kleiner Basisstrom', 'Transistor leitet teilweise, Lampe leuchtet schwach'],
      ['ausreichend großer Basisstrom', 'Transistor leitet voll, Lampe leuchtet hell'],
    ],
    why: 'Der Kollektorstrom wächst mit dem Basisstrom. Ohne Basisstrom sperrt der Transistor. Bei einem kleinen Basisstrom ist der Kollektorstrom klein, und bei ausreichendem Basisstrom schaltet er voll durch.',
    fw: 'Der Kollektorstrom hängt vom Basisstrom ab. Im Schalterbetrieb wird zwischen zwei Zuständen umgeschaltet, im Verstärkerbetrieb nutzt man auch die Zustände dazwischen.',
  }),
  mc({
    key: 'transistor-npn-aufbau',
    q: 'Ein npn-Transistor besteht aus drei dotierten Halbleiterschichten. Wie heißen die Schichten, und wie sind sie angeordnet?',
    right: 'Emitter (n) – Basis (p) – Kollektor (n), wobei die Basis sehr dünn ist',
    wrong: [
      'Emitter (n) – Basis (n) – Kollektor (p), wobei der Kollektor sehr dünn ist',
      'Emitter (p) – Basis (n) – Kollektor (p), wobei die Basis sehr dünn ist',
      'Kollektor (p) – Emitter (n) – Basis (p), wobei der Emitter sehr dünn ist',
    ],
    why: 'Der npn-Transistor besteht aus zwei n-Schichten (Emitter und Kollektor) mit einer sehr dünnen p-Schicht dazwischen, der Basis. Er enthält also zwei pn-Übergänge hintereinander. Die Anordnung p – n – p gehört zum pnp-Transistor.',
    fw: 'Ein bipolarer Transistor besteht aus drei dotierten Schichten mit zwei pn-Übergängen. Je nach Reihenfolge der Schichten unterscheidet man npn- und pnp-Transistoren.',
  }),
  val({
    key: 'transistor-dichte-prozessor',
    q: 'Ein Prozessor enthält 15 Milliarden Transistoren auf einer Chipfläche von 150 mm². Wie viele Millionen Transistoren sitzen im Mittel auf 1 mm²?',
    value: 100,
    unit: 'Mio. pro mm²',
    kind: 'integer',
    solution: '100 Mio. pro mm²',
    why: 'Man teilt die Anzahl durch die Fläche: 15 000 Millionen / 150 mm² = 100 Millionen pro mm².',
    fw: 'Moderne Prozessoren enthalten viele Milliarden Transistoren, die als Schalter arbeiten. Die mittlere Dichte erhält man als Quotient aus Anzahl und Fläche.',
  }),
  cls({
    key: 'transistor-schalter-oder-verstaerker',
    q: 'Wird der Transistor hier als Schalter oder als Verstärker eingesetzt? Ordne jede Anwendung zu.',
    slots: ['Schalterbetrieb', 'Verstärkerbetrieb'],
    items: [
      ['Ein Transistor schaltet bei Berührung eines Sensors eine Signalleuchte ein.', 0],
      ['Ein Transistor macht das schwache Signal eines Mikrofons stärker.', 1],
      ['Transistoren in einem Prozessor stellen die Zustände 0 und 1 dar.', 0],
      ['Ein Transistor in einem Hörgerät lässt den Schall lauter erklingen.', 1],
      ['Ein Transistor schaltet den großen Motorstrom eines Spielzeugautos ein und aus.', 0],
      ['Ein Transistor steuert den Lautsprecherstrom eines Radios im Takt des Tonsignals.', 1],
    ],
    why: 'Im Schalterbetrieb gibt es nur die Zustände „sperrt“ und „leitet voll“. Im Verstärkerbetrieb folgt der Kollektorstrom dem schwankenden Basisstrom, sodass sich ein schwaches Signal in ein starkes verwandelt.',
    fw: 'Transistoren werden in zwei Betriebsarten eingesetzt. Im einen Fall zählen nur zwei Zustände, im anderen kommt es auf die Werte dazwischen an.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Zwischen Basis und Emitter eines durchgesteuerten Silizium-Transistors liegt ein Voltmeter. Lies die Spannung ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 2,
        majorStep: 0.5,
        minorStep: 0.1,
        unit: 'V',
        value: 0.7,
        range: 'Messbereich 0 … 2 V',
        solution: '0,7 V',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 0,5 V) liegen fünf Teilstriche, ein Teilstrich steht also für 0,1 V. Der Zeiger steht zwei Teilstriche hinter der 0,5: 0,7 V. Das entspricht der Durchlassspannung einer Silizium-Diode.',
        dedupeKey: `${KEY}-transistor-meter-basis-emitter`,
      }),
      'Die Basis-Emitter-Strecke eines Transistors verhält sich im Betrieb ähnlich wie eine Diode in Durchlassrichtung. Die Spannung an ihr bleibt bei wechselndem Basisstrom nahezu gleich.',
    ),
  srt({
    key: 'transistor-verstaerkerkette',
    q: 'Ein Mikrofon ist über einen Transistor mit einem Lautsprecher verbunden. Bringe den Weg des Signals in die richtige Reihenfolge.',
    inOrder: [
      'Schall trifft auf das Mikrofon.',
      'Das Mikrofon erzeugt eine schwache, schwankende Spannung.',
      'Diese Spannung steuert den Basisstrom des Transistors.',
      'Der Kollektorstrom schwankt im gleichen Takt, aber viel stärker.',
      'Der Lautsprecher strahlt den Schall lauter ab.',
    ],
    why: 'Das Mikrofon wandelt Schall in eine schwache elektrische Schwankung um. Sie steuert den Basisstrom, und der Kollektorstrom folgt diesem Verlauf mit größerer Stärke. Der Lautsprecher macht daraus wieder Schall.',
    fw: 'In einem Verstärker steuert ein schwaches Eingangssignal einen stärkeren Strom aus einer Versorgungsquelle. Zwischen Eingang und Ausgang liegt eine Folge von Wirkungen.',
  }),
  mc({
    key: 'transistor-basisvorwiderstand',
    q: 'Vor der Basis eines Transistors liegt in Schaltungen meist ein Vorwiderstand. Wozu dient er?',
    right: 'Er begrenzt den Basisstrom und schützt die Basis-Emitter-Strecke vor einem zu großen Strom.',
    wrong: [
      'Er verstärkt den Basisstrom, damit der Transistor überhaupt leitet.',
      'Er verhindert, dass ein Strom vom Kollektor in die Basis zurückfließt.',
      'Er hebt die Spannung zwischen Basis und Emitter deutlich über 0,7 V an, damit der Transistor schneller schaltet.',
    ],
    why: 'Die Basis-Emitter-Strecke verhält sich wie eine Diode in Durchlassrichtung: Schon eine kleine Spannungserhöhung ließe den Strom stark anwachsen. Der Vorwiderstand legt den Basisstrom fest und schützt den Transistor.',
    fw: 'Die Basis-Emitter-Strecke eines Transistors hat eine ähnliche Kennlinie wie eine Diode. Überlege, was bei einer Diode oberhalb der Durchlassspannung mit der Stromstärke geschieht.',
  }),
)

// ─── ph-k9-lb1-led: LED (Vorwiderstand) ───────────────────────────────────────

const led: Topic['generate'] = mixedVariants(
  grp(
    val({
      key: 'led-vorwiderstand-rot-5v',
      q: 'Eine rote LED (Durchlassspannung 2,0 V, Betriebsstrom 20 mA) soll an einer 5,0-V-Quelle betrieben werden. Berechne den rechnerisch nötigen Vorwiderstand.',
      value: 150,
      unit: 'Ω',
      kind: 'integer',
      solution: '150 Ω',
      why: 'Am Vorwiderstand müssen 5,0 V − 2,0 V = 3,0 V abfallen. Mit R = U / I = 3,0 V / 0,020 A ergibt sich 150 Ω.',
      fw: 'Der Vorwiderstand liegt in Reihe zur LED und übernimmt den Teil der Quellenspannung, den die LED nicht braucht. Er berechnet sich aus R = (U_Quelle − U_LED) / I.',
    }),
    'led-vorwiderstand-rechnung',
    'led-szenario-rot-5v',
  ),
  grp(
    val({
      key: 'led-vorwiderstand-gruen-9v',
      q: 'Eine grüne LED (Durchlassspannung 2,1 V, Betriebsstrom 15 mA) wird an einer 9,0-V-Blockbatterie betrieben. Berechne den rechnerisch nötigen Vorwiderstand.',
      value: 460,
      unit: 'Ω',
      kind: 'integer',
      solution: '460 Ω',
      why: 'Am Widerstand fallen 9,0 V − 2,1 V = 6,9 V ab. Daraus folgt R = 6,9 V / 0,015 A = 460 Ω.',
      fw: 'Je größer die Quellenspannung im Vergleich zur LED-Spannung ist, desto größer muss der Vorwiderstand sein. Bei der Berechnung setzt man die Durchlassspannung der verwendeten Farbe ein.',
    }),
    'led-vorwiderstand-rechnung',
    'led-szenario-gruen-9v',
  ),
  val({
    key: 'led-vorwiderstand-zwei-weiss-12v',
    q: 'Zwei weiße LEDs (Durchlassspannung je 3,0 V, Betriebsstrom 20 mA) werden hintereinander an der 12-V-Bordspannung eines Autos betrieben. Berechne den gemeinsamen Vorwiderstand.',
    value: 300,
    unit: 'Ω',
    kind: 'integer',
    solution: '300 Ω',
    why: 'Die beiden LEDs nehmen zusammen 2 · 3,0 V = 6,0 V auf. Am Widerstand bleiben 12 V − 6,0 V = 6,0 V. Damit ist R = 6,0 V / 0,020 A = 300 Ω.',
    fw: 'Bei LEDs in Reihe addieren sich ihre Durchlassspannungen, und durch alle fließt derselbe Strom. Ein gemeinsamer Vorwiderstand begrenzt diesen Strom.',
  }),
  grp(
    val({
      key: 'led-vorwiderstand-gelb-4komma5v',
      q: 'Eine gelbe LED (Durchlassspannung 2,1 V, Betriebsstrom 10 mA) wird an einer 4,5-V-Flachbatterie betrieben. Berechne den rechnerisch nötigen Vorwiderstand.',
      value: 240,
      unit: 'Ω',
      kind: 'integer',
      solution: '240 Ω',
      why: 'Am Widerstand liegen 4,5 V − 2,1 V = 2,4 V. Es folgt R = 2,4 V / 0,010 A = 240 Ω.',
      fw: 'Ein kleinerer Betriebsstrom verlangt bei gleicher Spannung einen größeren Vorwiderstand. LEDs leuchten schon bei 10 mA deutlich und sparen damit Batterieenergie.',
    }),
    'led-vorwiderstand-rechnung',
    'led-szenario-gelb-4komma5v',
  ),
  grp(
    val({
      key: 'led-strom-aus-widerstand',
      q: 'Eine rote LED (Durchlassspannung 2,0 V) ist über einen Vorwiderstand von 300 Ω an 5,0 V angeschlossen. Berechne die Stromstärke durch die LED.',
      value: 10,
      unit: 'mA',
      kind: 'integer',
      solution: '10 mA',
      why: 'Am Widerstand fallen 5,0 V − 2,0 V = 3,0 V ab. Die Stromstärke beträgt I = 3,0 V / 300 Ω = 0,010 A = 10 mA. Dieselbe Stromstärke fließt durch die LED.',
      fw: 'In der Reihenschaltung aus Vorwiderstand und LED ist die Stromstärke überall gleich. Man berechnet sie am einfachsten über die Spannung am Widerstand, I = U_R / R.',
    }),
    'led-strom-rechnung',
  ),
  grp(
    val({
      key: 'led-verlustleistung-prozent',
      q: 'Eine rote LED (2,0 V, 20 mA) wird mit einem Vorwiderstand an 5,0 V betrieben. Wie viel Prozent der von der Quelle abgegebenen Leistung werden im Vorwiderstand in Wärme umgesetzt?',
      value: 60,
      unit: '%',
      kind: 'integer',
      solution: '60 %',
      why: 'Die Quelle liefert P = 5,0 V · 0,020 A = 0,10 W. Im Widerstand werden P_R = 3,0 V · 0,020 A = 0,060 W umgesetzt. Das sind 0,060 W / 0,10 W = 60 %. Man kommt auch direkt über die Spannungsanteile: 3,0 V von 5,0 V.',
      fw: 'Die elektrische Leistung eines Bauteils ist P = U · I. In einer Reihenschaltung ist die Stromstärke an allen Bauteilen gleich.',
    }),
    'led-leistung-rechnung',
    'led-szenario-rot-5v',
  ),
  grp(
    val({
      key: 'led-vorwiderstand-leistung-mw',
      q: 'Eine grüne LED (2,1 V, 15 mA) wird mit einem Vorwiderstand an 9,0 V betrieben. Berechne die Leistung, die im Vorwiderstand in Wärme umgesetzt wird.',
      value: 103.5,
      unit: 'mW',
      kind: 'decimal',
      solution: '103,5 mW',
      why: 'Am Widerstand fallen 9,0 V − 2,1 V = 6,9 V ab. Die Leistung beträgt P = U · I = 6,9 V · 0,015 A = 0,1035 W = 103,5 mW.',
      fw: 'Die elektrische Leistung berechnet sich aus P = U · I. Weil Widerstände dabei erwärmt werden, muss der Vorwiderstand für diese Leistung ausgelegt sein.',
      eps: 0.05,
    }),
    'led-leistung-rechnung',
    'led-szenario-gruen-9v',
  ),
  nl(
    'led-zahlengerade-spannung-widerstand',
    'Bei der Reihenschaltung von LED und Vorwiderstand addieren sich die Teilspannungen zur Quellenspannung. Die LED hält dabei eine Spannung nahe ihrer Durchlassspannung fest.',
    {
      question:
        'Eine weiße LED (Durchlassspannung 3,2 V) wird mit einem Vorwiderstand an einer 5,0-V-Quelle betrieben. Markiere auf der Zahlengeraden die Spannung am Vorwiderstand.',
      min: 0,
      max: 5,
      step: 0.1,
      decimals: 1,
      labelStep: 1,
      value: 1.8,
      solution: '1,8 V',
      explanation: 'Die Quellenspannung verteilt sich auf LED und Widerstand: 5,0 V − 3,2 V = 1,8 V liegen am Vorwiderstand.',
    },
  ),
  mc({
    key: 'led-warum-vorwiderstand',
    q: 'Warum muss eine LED fast immer mit einem Vorwiderstand betrieben werden?',
    right: 'Oberhalb der Durchlassspannung steigt der Strom schon bei kleinen Spannungsänderungen stark an und würde die LED zerstören.',
    wrong: [
      'Der Vorwiderstand sorgt dafür, dass die LED die richtige Farbe bekommt.',
      'Ohne Vorwiderstand sperrt die LED, weil sie keine Spannung erhält.',
      'Der Vorwiderstand erhöht die Spannung an der LED auf die Durchlassspannung.',
    ],
    why: 'Die LED hat nach Überschreiten der Durchlassspannung einen sehr kleinen Widerstand. Schon eine geringfügig zu hohe Spannung ließe den Strom sprunghaft ansteigen und die LED durchbrennen. Der Vorwiderstand begrenzt ihn.',
    fw: 'Eine LED darf nur mit einer begrenzten Stromstärke betrieben werden, meist 10 bis 20 mA. Die Spannung von Batterien ist häufig größer als die Durchlassspannung der LED.',
  }),
  mc({
    key: 'led-e12-normwert',
    q: 'Für eine rote LED (2,0 V, höchstens 20 mA) an einer 9,0-V-Batterie ergibt die Rechnung R = 350 Ω. Aus der Normreihe E12 stehen 270 Ω, 330 Ω, 390 Ω und 470 Ω zur Verfügung. Welchen Widerstand wählst du, damit die LED möglichst hell, aber nicht über 20 mA, betrieben wird?',
    right: '390 Ω, weil der Strom dann gerade noch unter 20 mA bleibt',
    wrong: [
      '330 Ω, weil dieser Wert am nächsten bei 350 Ω liegt',
      '270 Ω, weil ein kleinerer Widerstand die LED heller leuchten lässt',
      '470 Ω, weil ein größerer Widerstand die LED sicher schützt, auch wenn sie dann merklich dunkler ist',
    ],
    why: 'Mit 390 Ω fließen I = 7,0 V / 390 Ω ≈ 18 mA, die LED bleibt innerhalb der Grenze. Mit 330 Ω wären es 21 mA, mit 270 Ω fast 26 mA, also zu viel. 470 Ω wäre zwar sicher (15 mA), die LED leuchtet damit aber schwächer als nötig.',
    fw: 'Widerstände gibt es nur in Normreihen wie der E12-Reihe. Die Stromstärke hängt vom tatsächlich eingebauten Wert ab und darf den zulässigen Höchstwert der LED nicht überschreiten.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question: 'Ein Amperemeter misst die Stromstärke durch eine rote LED mit Vorwiderstand. Lies die Stromstärke ab.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 30,
        majorStep: 5,
        minorStep: 1,
        unit: 'mA',
        value: 18,
        range: 'Messbereich 0 … 30 mA',
        solution: '18 mA',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 5 mA) liegen fünf Teilstriche, ein Teilstrich steht also für 1 mA. Der Zeiger steht drei Teilstriche hinter der 15: 18 mA.',
        dedupeKey: `${KEY}-led-meter-strom-lesen`,
      }),
      'Bei Messgeräten für kleine Stromstärken gibt es oft einen Messbereich in Milliampere. Man bestimmt zuerst, wofür ein Teilstrich steht, und zählt dann ab der nächsten Zahlenmarke.',
    ),
  grp(
    (): Task =>
      withFw(
        meterReadTask({
          question:
            'Eine rote LED (Durchlassspannung 2,0 V) liegt mit einem Vorwiderstand von 200 Ω an einer 6,0-V-Quelle. Stelle den Zeiger des Amperemeters auf die Stromstärke ein, die durch die LED fließt.',
          instrument: 'amperemeter',
          mode: 'set',
          min: 0,
          max: 30,
          majorStep: 5,
          minorStep: 1,
          unit: 'mA',
          value: 20,
          range: 'Messbereich 0 … 30 mA',
          solution: 'Zeiger bei 20 mA',
          explanation:
            'Am Widerstand fallen 6,0 V − 2,0 V = 4,0 V ab. Daraus folgt I = 4,0 V / 200 Ω = 0,020 A = 20 mA, also genau die Zahlenmarke 20.',
          dedupeKey: `${KEY}-led-meter-strom-einstellen`,
        }),
        'Die Stromstärke in der Reihenschaltung aus LED und Vorwiderstand ergibt sich aus der Spannung am Widerstand und dessen Widerstandswert. Beim Einstellen am Messgerät muss man den Messbereich beachten.',
      ),
    'led-strom-rechnung',
  ),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis, in dem die LED D1 über den Vorwiderstand R1 leuchtet und mit dem Schalter S1 geschaltet wird. Der Schalter soll geschlossen sein, wenn die LED leuchtet. Achte auf die richtige Polung der LED.',
        cols: SERIES_EXAMPLE.cols,
        rows: SERIES_EXAMPLE.rows,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'led', id: 'D1', label: 'D1' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['D1', 'R1', 'S1'] },
          { type: 'series', a: 'R1', b: 'D1' },
          { type: 'switchControls', switch: 'S1', target: 'D1' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 1, row: 0 },
          { id: 'S1', col: 2, row: 0, on: true },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'c3', col: 3, row: 1, rot: 3 },
          { id: 'D1', col: 2, row: 1 },
          { id: 'R1', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'Batterie, Schalter S1, Vorwiderstand R1 und LED D1 liegen in einem Kreis hintereinander; die Anode der LED zeigt zum Pluspol.',
        explanation:
          'Die LED leuchtet nur in Durchlassrichtung, also wenn ihre Anode auf der Seite des Pluspols liegt. Der Vorwiderstand liegt in Reihe und begrenzt die Stromstärke. Der Schalter im selben Kreis unterbricht den ganzen Stromweg.',
        instruction: CIRCUIT_DEFAULT_INSTRUCTION + LED_POLUNG_HINWEIS,
        dedupeKey: `${KEY}-led-bau-reihe`,
      }),
      'In einem Stromkreis mit LED muss die Stromstärke begrenzt werden. Außerdem darf man die Anschlüsse der LED nicht beliebig vertauschen.',
    ),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Zwei LEDs sollen an einer Batterie unabhängig voneinander geschaltet werden: D1 leuchtet genau dann, wenn S1 geschlossen ist, und D2 genau dann, wenn S2 geschlossen ist. Jede LED braucht ihren eigenen Vorwiderstand (R1 bzw. R2). Achte auf die Polung.',
        cols: 4,
        rows: 5,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'switch', id: 'S2', label: 'S2' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'resistor', id: 'R2', label: 'R2' },
          { kind: 'led', id: 'D1', label: 'D1' },
          { kind: 'led', id: 'D2', label: 'D2' },
          { kind: 'tee', id: 't1' },
          { kind: 'tee', id: 't2' },
          { kind: 'wire', id: 'w1' },
          { kind: 'wire', id: 'w2' },
          { kind: 'wire', id: 'w3' },
          { kind: 'wire', id: 'w4' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'logic', inputs: ['S1', 'S2'], output: 'D1', table: [false, false, true, true] },
          { type: 'logic', inputs: ['S1', 'S2'], output: 'D2', table: [false, true, false, true] },
          { type: 'series', a: 'R1', b: 'D1' },
          { type: 'series', a: 'R2', b: 'D2' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'w3', col: 0, row: 2, rot: 1 },
          { id: 'w4', col: 0, row: 3, rot: 1 },
          { id: 'c2', col: 0, row: 4 },
          { id: 't1', col: 1, row: 0 },
          { id: 'S1', col: 1, row: 1, rot: 1 },
          { id: 'R1', col: 1, row: 2, rot: 1 },
          { id: 'D1', col: 1, row: 3, rot: 1 },
          { id: 't2', col: 1, row: 4, rot: 2 },
          { id: 'w1', col: 2, row: 0 },
          { id: 'w2', col: 2, row: 4 },
          { id: 'c3', col: 3, row: 0, rot: 2 },
          { id: 'S2', col: 3, row: 1, rot: 1 },
          { id: 'R2', col: 3, row: 2, rot: 1 },
          { id: 'D2', col: 3, row: 3, rot: 1 },
          { id: 'c4', col: 3, row: 4, rot: 3 },
        ],
        solution: 'Zwei Zweige liegen parallel an der Batterie. Jeder Zweig besteht aus einem Schalter, einem Vorwiderstand und einer LED in Reihe; die Anoden zeigen zum Pluspol.',
        explanation:
          'In parallelen Zweigen arbeitet jede LED unabhängig von der anderen, denn jeder Zweig liegt an der vollen Quellenspannung. Mit je einem eigenen Vorwiderstand ist der Strom in jedem Zweig begrenzt, auch wenn sich die LEDs in der Durchlassspannung etwas unterscheiden.',
        instruction: CIRCUIT_DEFAULT_INSTRUCTION + LED_POLUNG_HINWEIS,
        dedupeKey: `${KEY}-led-bau-parallel`,
      }),
      'Bei LEDs an derselben Spannungsquelle entscheidet die Schaltung darüber, wie sich der Strom verteilt. Jede LED hat ihre eigene Kennlinie.',
    ),
  srt({
    key: 'led-sortieren-durchlassspannung',
    q: 'LEDs verschiedener Farben haben unterschiedliche Durchlassspannungen. Ordne nach der Durchlassspannung, beginnend mit der kleinsten.',
    inOrder: ['Infrarot-LED', 'rote LED', 'gelbe LED', 'blaue LED'],
    why: 'Die Durchlassspannung wächst mit der Energie des abgestrahlten Lichts. Infrarotes Licht hat die kleinste Energie (etwa 1,2 V), danach rot (etwa 1,9 V), gelb (etwa 2,1 V) und blau mit etwa 3 V. Es handelt sich um Richtwerte, die je nach Hersteller etwas abweichen.',
    fw: 'Die Durchlassspannung hängt vom Halbleitermaterial der LED und damit von der Farbe des Lichts ab. Bei der Berechnung des Vorwiderstands muss immer der Wert der verwendeten LED eingesetzt werden.',
  }),
  mc({
    key: 'led-polung-erkennen',
    q: 'An einer neuen LED sind die Anschlussbeine verschieden lang. Wie wird die LED richtig angeschlossen?',
    right: 'Das längere Bein (Anode) an den Pluspol, das kürzere (Kathode) an den Minuspol.',
    wrong: [
      'Das längere Bein (Kathode) an den Pluspol, das kürzere (Anode) an den Minuspol.',
      'Die Beinlänge ist unwichtig, jede Polung funktioniert gleich gut.',
      'Beide Beine müssen an den Pluspol, damit mehr Strom fließt.',
    ],
    why: 'Die längere Anode muss mit dem positiveren Anschluss verbunden werden, damit die LED in Durchlassrichtung betrieben wird. Zusätzlich ist die Kathodenseite am Gehäuse oft abgeflacht.',
    fw: 'LEDs sind Dioden und leuchten nur bei richtiger Polung. Am Gehäuse gibt es Merkmale, an denen man die beiden Anschlüsse unterscheiden kann.',
  }),
  mc({
    key: 'led-wechselspannung',
    q: 'Eine rote LED mit passendem Vorwiderstand wird an eine ungefährliche, sehr langsam wechselnde Wechselspannung angeschlossen (etwa ein Wechsel der Polung pro Sekunde). Was beobachtet man?',
    right: 'Sie leuchtet nur in den Halbwellen, in denen sie in Durchlassrichtung gepolt ist.',
    wrong: [
      'Sie leuchtet in beiden Halbwellen gleich hell.',
      'Sie bleibt dunkel, weil LEDs nur an Batterien funktionieren.',
      'Sie leuchtet nur in der Halbwelle, in der sie in Sperrrichtung gepolt ist.',
    ],
    why: 'Eine LED ist eine Diode. Sie leitet nur, wenn die Anode positiver ist als die Kathode, also in jeder zweiten Halbwelle. Bei so kleiner Frequenz sieht man ein deutliches Blinken.',
    fw: 'Bei Wechselspannung ändert sich die Polung der Anschlüsse periodisch. Eine LED ist ein Halbleiterbauteil mit pn-Übergang.',
  }),
  ms({
    key: 'led-vorteile-gluehlampe',
    q: 'Welche Vorteile hat eine LED gegenüber einer Glühlampe?',
    right: [
      'Sie wandelt einen größeren Anteil der elektrischen Energie in Licht um.',
      'Sie hat eine deutlich längere Lebensdauer.',
      'Sie schaltet sehr schnell, ohne erst zu glühen.',
    ],
    wrong: [
      'Sie braucht keinen Vorwiderstand und verträgt jede Spannung.',
      'Sie leuchtet in beiden Stromrichtungen.',
      'Sie funktioniert ohne Halbleiter.',
    ],
    why: 'In der Glühlampe wird der größte Teil der Energie als Wärme abgegeben, die LED strahlt einen viel größeren Teil als Licht ab. Dazu kommen längere Lebensdauer und schnelles Schalten. Dafür ist eine passende Spannung und meist ein Vorwiderstand nötig.',
    fw: 'Bei der Glühlampe entsteht Licht dadurch, dass ein Draht sehr heiß wird. Bei der LED entsteht Licht an einem pn-Übergang.',
  }),
  (): Task => ({
    ...coordinateClickTask({
      question:
        'Eine rote LED (Durchlassspannung 2,0 V) wird über einen Vorwiderstand von 150 Ω an 5,0 V betrieben. Markiere im Kennlinien-Diagramm (Spannung U in V waagerecht, Stromstärke I in mA senkrecht) den Betriebspunkt der LED.',
      x: 2,
      y: 20,
      xRange: [0, 4],
      yRange: [0, 25],
      solution: 'Punkt (2 | 20)',
      explanation: 'An der LED liegt die Durchlassspannung U = 2,0 V. Am Widerstand fallen 5,0 V − 2,0 V = 3,0 V ab, also fließt I = 3,0 V / 150 Ω = 0,020 A = 20 mA. Der Betriebspunkt ist (2 | 20).',
      instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
    }),
    dedupeKey: `${KEY}-led-kennlinie-betriebspunkt`,
    fachwissen: {
      text: 'Der Betriebspunkt eines Bauteils wird durch die Spannung an ihm und die Stromstärke durch es zugleich festgelegt. Die Stromstärke in einer Reihenschaltung erhält man aus der Spannung am Widerstand.',
    },
  }),
)

// ─── ph-k9-lb1-digital: Digitale Grundschaltungen ─────────────────────────────

const digital: Topic['generate'] = mixedVariants(
  grp(
    mc({
      key: 'digital-nicht-eingang-high',
      q: 'Ein Transistor arbeitet als NICHT-Gatter: Der Kollektor liegt über einen Widerstand an +5 V, der Emitter an 0 V, der Eingang an der Basis, der Ausgang am Kollektor. Welchen Pegel hat der Ausgang, wenn der Eingang auf 1 (hohe Spannung) liegt?',
      right: 'Ausgang 0, weil der Transistor leitet und den Ausgang nach unten zieht.',
      wrong: [
        'Ausgang 1, weil der Transistor die hohe Spannung verstärkt weitergibt.',
        'Ausgang 1, weil der Transistor sperrt.',
        'Ausgang 1, weil bei hohem Eingang auch der Ausgang hoch sein muss.',
      ],
      why: 'Bei hoher Eingangsspannung fließt ein Basisstrom, und der Transistor schaltet durch. Der Kollektor ist dann fast direkt mit 0 V verbunden, der Ausgang liegt auf Pegel 0.',
      fw: 'Ein Gatter ordnet den Eingangspegeln einen Ausgangspegel zu. Pegel 1 bedeutet eine hohe, Pegel 0 eine niedrige Spannung.',
    }),
    'digital-nicht-transistor',
  ),
  grp(
    srt({
      key: 'digital-nicht-wechsel-kette',
      q: 'Die Schaltung eines Transistor-NICHT-Gatters (Kollektorwiderstand an +5 V, Emitter an 0 V) hat am Eingang bisher den Pegel 0. Dann wechselt der Eingang auf den Pegel 1. Bringe die Folge der Vorgänge in die richtige Reihenfolge.',
      inOrder: [
        'Die Eingangsspannung an der Basis steigt über etwa 0,7 V.',
        'Es fließt ein Basisstrom.',
        'Der Transistor wird zwischen Kollektor und Emitter leitend.',
        'Der Kollektor wird fast mit 0 V verbunden.',
        'Der Ausgang fällt auf den Pegel 0.',
      ],
      why: 'Erst wenn die Basisspannung etwa 0,7 V übersteigt, fließt ein Basisstrom. Er macht die Strecke zwischen Kollektor und Emitter leitend und verbindet den Ausgang mit 0 V. Der Ausgangspegel ist damit 0, das Gegenteil des Eingangspegels.',
      fw: 'Ein Transistor kann einen Ausgang auf zwei Weisen beeinflussen: Er verbindet ihn mit Masse, oder er trennt ihn davon. Der Widerstand am Kollektor hält den Ausgang sonst auf der Versorgungsspannung.',
    }),
    'digital-nicht-transistor',
  ),
  grp(
    pm({
      key: 'digital-gatter-tabellen',
      q: 'Ordne jedem Gatter die Ausgangsfolge zu. Die Eingangskombinationen (A, B) sind der Reihe nach 00, 01, 10, 11.',
      pairs: [
        ['UND', '0 0 0 1'],
        ['ODER', '0 1 1 1'],
        ['NAND', '1 1 1 0'],
        ['NOR', '1 0 0 0'],
      ],
      why: 'UND liefert nur bei 11 eine 1. ODER liefert außer bei 00 immer eine 1. NAND ist das Gegenteil von UND, NOR das Gegenteil von ODER.',
      fw: 'Eine Wahrheitstabelle gibt für jede Eingangskombination den Ausgangspegel an. Mit n Eingängen gibt es 2^n Kombinationen.',
    }),
    'digital-wahrheitstabelle',
  ),
  grp(
    cls({
      key: 'digital-eingang-a1-b0',
      q: 'Am Eingang A liegt der Pegel 1, am Eingang B der Pegel 0. Welche Gatter liefern dann am Ausgang den Pegel 1, welche den Pegel 0? Ordne zu.',
      slots: ['Ausgang 1', 'Ausgang 0'],
      items: [
        ['UND-Gatter', 1],
        ['ODER-Gatter', 0],
        ['NAND-Gatter', 0],
        ['NOR-Gatter', 1],
      ],
      why: 'Bei A = 1 und B = 0 ist das UND nicht erfüllt (Ausgang 0), das ODER aber schon (Ausgang 1). NAND kehrt das UND um und liefert 1, NOR kehrt das ODER um und liefert 0.',
      fw: 'Für jede Eingangskombination gibt die Wahrheitstabelle eines Gatters den Ausgangspegel an. Man liest die Zeile ab, die zu den anliegenden Pegeln passt.',
    }),
    'digital-wahrheitstabelle',
  ),
  grp(
    val({
      key: 'digital-tabelle-zeilen',
      q: 'Ein UND-Gatter hat drei Eingänge. Wie viele Zeilen hat seine vollständige Wahrheitstabelle?',
      value: 8,
      unit: 'Zeilen',
      kind: 'integer',
      solution: '8 Zeilen',
      why: 'Jeder Eingang kann 0 oder 1 sein. Bei drei Eingängen gibt es 2 · 2 · 2 = 8 Kombinationen, also 8 Zeilen.',
      fw: 'Jeder Eingang eines Gatters kann den Pegel 0 oder 1 haben. Die Wahrheitstabelle enthält jede mögliche Kombination genau einmal.',
    }),
    'digital-drei-eingaenge',
  ),
  grp(
    val({
      key: 'digital-oder-einsen',
      q: 'Ein ODER-Gatter hat drei Eingänge. Bei wie vielen der 8 Eingangskombinationen ist der Ausgang 1?',
      value: 7,
      unit: 'Kombinationen',
      kind: 'integer',
      solution: '7 Kombinationen',
      why: 'Das ODER-Gatter gibt nur dann 0 aus, wenn alle Eingänge 0 sind. Das ist eine von 8 Kombinationen, bei den übrigen 7 ist der Ausgang 1.',
      fw: 'Beim ODER-Gatter entscheidet die Bedingung für den Ausgang über die Zahl der Einsen in der Wahrheitstabelle. Zählen kann man, indem man die Ausnahmen bestimmt.',
    }),
    'digital-drei-eingaenge',
  ),
  mc({
    key: 'digital-und-nicht-nand',
    q: 'Der Ausgang eines UND-Gatters wird an den Eingang eines NICHT-Gatters angeschlossen. Welche Funktion hat die Kombination?',
    right: 'NAND: Der Ausgang ist nur dann 0, wenn beide Eingänge 1 sind.',
    wrong: [
      'NOR: Der Ausgang ist nur dann 1, wenn beide Eingänge 0 sind.',
      'ODER: Der Ausgang ist 1, wenn mindestens ein Eingang 1 ist.',
      'UND: Der Ausgang ist 1, wenn beide Eingänge 1 sind.',
    ],
    why: 'Das UND-Gatter liefert nur bei 11 eine 1, das nachgeschaltete NICHT-Gatter kehrt das um. Es entsteht die Folge 1, 1, 1, 0, also die Tabelle des NAND-Gatters.',
    fw: 'Hintereinandergeschaltete Gatter ergeben neue Funktionen. Man bestimmt sie, indem man die Wahrheitstabelle Schritt für Schritt auswertet.',
  }),
  mc({
    key: 'digital-nand-verbunden',
    q: 'Beide Eingänge eines NAND-Gatters werden miteinander verbunden und mit demselben Signal belegt. Welche Funktion erhält man?',
    right: 'NICHT: Der Ausgang ist das Gegenteil des Eingangs.',
    wrong: [
      'UND: Der Ausgang ist gleich dem Eingang.',
      'NAND: Der Ausgang ist immer 1.',
      'NOR: Der Ausgang ist immer 0.',
    ],
    why: 'Sind beide Eingänge gleich, kommen nur die Kombinationen 00 und 11 vor. Das NAND liefert dafür 1 und 0. Der Ausgang ist also stets das Gegenteil des Eingangs.',
    fw: 'Wenn zwei Eingänge verbunden sind, treten nur zwei der vier Zeilen der Wahrheitstabelle auf. Man liest die Funktion aus diesen beiden Zeilen ab.',
  }),
  pm({
    key: 'digital-transistorschaltungen-funktion',
    q: 'Ein Gatter wird aus npn-Transistoren gebaut: Der Ausgang ist über einen Widerstand mit +5 V verbunden, die Basen sind die Eingänge. Ordne jeder Anordnung die Gatterfunktion zu.',
    pairs: [
      ['ein Transistor zwischen Ausgang und Masse', 'NICHT'],
      ['zwei Transistoren in Reihe zwischen Ausgang und Masse', 'NAND'],
      ['zwei Transistoren parallel zwischen Ausgang und Masse', 'NOR'],
    ],
    why: 'Der Ausgang wird nur dann nach unten gezogen, wenn der Weg nach Masse geschlossen ist. Bei einem Transistor genügt dessen Durchschalten (NICHT), bei zwei in Reihe müssen beide leiten (NAND), bei zwei parallelen genügt einer (NOR).',
    fw: 'In solchen Schaltungen zieht ein leitender Weg den Ausgang auf 0 V, während der Widerstand ihn sonst auf +5 V hält. Es kommt darauf an, wann der Weg nach Masse geschlossen ist.',
  }),
  ms({
    key: 'digital-lueftung-zustaende',
    q: 'Der Lüfter eines Gewächshauses soll laufen, wenn der Hauptschalter an ist UND mindestens ein Sensor „zu hoch“ meldet (Temperatur oder Luftfeuchte). Bei welchen Zuständen läuft der Lüfter?',
    right: [
      'Hauptschalter an, nur die Temperatur ist zu hoch',
      'Hauptschalter an, nur die Luftfeuchte ist zu hoch',
      'Hauptschalter an, Temperatur und Luftfeuchte sind zu hoch',
    ],
    wrong: [
      'Hauptschalter an, Temperatur und Luftfeuchte sind normal',
      'Hauptschalter aus, die Temperatur ist zu hoch',
      'Hauptschalter aus, Temperatur und Luftfeuchte sind zu hoch',
    ],
    why: 'Die beiden Sensoren werden mit ODER verknüpft, das Ergebnis mit dem Hauptschalter durch UND. Der Lüfter läuft also nur bei eingeschaltetem Hauptschalter und mindestens einer Meldung „zu hoch“.',
    fw: 'Gatter lassen sich zu Schaltnetzen kombinieren. Man wertet zuerst die innere Verknüpfung aus und dann die äußere.',
  }),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue eine Pegelanzeige für den Eingang eines Gatters: Der Umschalter U1 stellt den Eingang dar. In der Grundstellung des Umschalters (so, wie er nach dem Aufbau liegt) soll die LED D1 leuchten (Pegel 0), nach dem Umlegen stattdessen die LED D2 (Pegel 1). Beide LEDs teilen sich den Vorwiderstand R1.',
        cols: 4,
        rows: 5,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'changeover', id: 'U1', label: 'U1' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'led', id: 'D1', label: 'D1' },
          { kind: 'led', id: 'D2', label: 'D2' },
          { kind: 'tee', id: 't1' },
          { kind: 'wire', id: 'w1' },
          { kind: 'wire', id: 'w2' },
          { kind: 'wire', id: 'w3' },
          { kind: 'wire', id: 'w4' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
          { kind: 'corner', id: 'c5' },
        ],
        requires: [
          { type: 'logic', inputs: ['U1'], output: 'D1', table: [true, false] },
          { type: 'logic', inputs: ['U1'], output: 'D2', table: [false, true] },
          { type: 'closedLoop', through: ['R1', 'D1'] },
          { type: 'closedLoop', through: ['R1', 'D2'] },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'w1', col: 1, row: 0 },
          { id: 't1', col: 2, row: 0 },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'B', col: 0, row: 1, rot: 3 },
          { id: 'D1', col: 2, row: 1, rot: 3 },
          { id: 'w4', col: 3, row: 1, rot: 1 },
          { id: 'c3', col: 0, row: 2 },
          { id: 'R1', col: 1, row: 2 },
          { id: 'U1', col: 2, row: 2 },
          { id: 'w3', col: 3, row: 2, rot: 1 },
          { id: 'D2', col: 2, row: 3, rot: 1 },
          { id: 'w2', col: 3, row: 3, rot: 1 },
          { id: 'c4', col: 2, row: 4 },
          { id: 'c5', col: 3, row: 4, rot: 3 },
        ],
        solution: 'Die Batterie speist über den Vorwiderstand R1 den Umschalter U1; ein Ausgang führt zur LED D1, der andere zur LED D2, beide Anoden zeigen zum Umschalter, und beide Kathoden führen zum Minuspol zurück.',
        explanation:
          'Der Umschalter schickt den Strom entweder zu D1 oder zu D2. Nur die LED im gerade verbundenen Zweig leuchtet, die andere bleibt dunkel. Das entspricht einem Signal, das nur den Pegel 0 oder den Pegel 1 haben kann. Der gemeinsame Vorwiderstand begrenzt den Strom in beiden Fällen.',
        instruction: CIRCUIT_DEFAULT_INSTRUCTION + LED_POLUNG_HINWEIS,
        dedupeKey: `${KEY}-digital-bau-pegelanzeige`,
      }),
      'Digitale Signale kennen nur zwei Pegel, 0 und 1. Eine Anzeige kann zeigen, welcher der beiden Pegel gerade vorliegt.',
    ),
  mc({
    key: 'digital-digital-signal',
    q: 'Welches der folgenden Signale ist ein digitales Signal?',
    right: 'eine Spannung, die nur zwischen zwei Pegeln (niedrig und hoch) wechselt und als 0 oder 1 gelesen wird',
    wrong: [
      'die Spannung eines Mikrofons, die sich stufenlos mit der Lautstärke ändert',
      'die Spannung einer Solarzelle, die mit der Helligkeit gleitend ansteigt',
      'die sinusförmige Wechselspannung aus der Steckdose',
    ],
    why: 'Ein digitales Signal kennt nur zwei Zustände, die als 0 und 1 gedeutet werden. Mikrofon, Solarzelle und Netzspannung nehmen dagegen stufenlos beliebige Zwischenwerte an und sind analog.',
    fw: 'Digitale Signale sind unempfindlich gegen kleine Störungen, weil nur zwischen hohem und niedrigem Pegel unterschieden wird. Analoge Signale können jeden Wert zwischen Minimum und Maximum annehmen.',
  }),
  grp(
    cls({
      key: 'digital-spannung-zu-pegel',
      q: 'In einer Digitalschaltung mit 5 V Betriebsspannung wird die Spannung an einem Ausgang gemessen. Welchem Pegel entspricht sie?',
      slots: ['Pegel 0 (niedrig)', 'Pegel 1 (hoch)'],
      items: [
        ['0,3 V', 0],
        ['4,8 V', 1],
        ['0 V', 0],
        ['4,2 V', 1],
        ['0,8 V', 0],
        ['5,0 V', 1],
      ],
      why: 'Spannungen nahe 0 V gelten als niedriger Pegel (0), Spannungen nahe der Betriebsspannung von 5 V als hoher Pegel (1). Es kommt nicht auf den genauen Wert an, sondern darauf, in welchen der beiden Bereiche er fällt.',
      fw: 'Digitale Schaltungen unterscheiden nur einen niedrigen und einen hohen Spannungsbereich. Dazwischen liegt ein Bereich, der im Betrieb vermieden wird.',
    }),
    'digital-pegel-spannung',
  ),
  grp(
    (): Task =>
      withFw(
        meterReadTask({
          question:
            'Ein ODER-Gatter mit 5 V Betriebsspannung hat am Eingang A den Pegel 0 und am Eingang B den Pegel 1. Pegel 1 entspricht der Betriebsspannung, Pegel 0 entspricht 0 V. Stelle den Zeiger des Voltmeters am Ausgang des Gatters auf die Spannung ein, die es anzeigt.',
          instrument: 'voltmeter',
          mode: 'set',
          min: 0,
          max: 10,
          majorStep: 2,
          minorStep: 0.5,
          unit: 'V',
          value: 5,
          range: 'Messbereich 0 … 10 V',
          solution: 'Zeiger bei 5 V',
          explanation:
            'Beim ODER-Gatter genügt ein Eingang mit Pegel 1, damit der Ausgang 1 wird. Der Ausgang liegt also auf der Betriebsspannung von 5 V.',
          dedupeKey: `${KEY}-digital-meter-oder-ausgang`,
        }),
        'Der Ausgangspegel eines Gatters folgt aus seiner Wahrheitstabelle. Einem Pegel ist eine bestimmte Spannung zugeordnet.',
      ),
    'digital-pegel-spannung',
  ),
  cls({
    key: 'digital-aussagen-gatter',
    q: 'Welches Gatter beschreibt die Aussage? Ordne jede Aussage dem Gatter zu.',
    slots: ['UND', 'ODER', 'NICHT', 'NAND'],
    items: [
      ['Der Ausgang ist 1, wenn beide Eingänge 1 sind.', 0],
      ['Der Ausgang ist 1, wenn mindestens ein Eingang 1 ist.', 1],
      ['Der Ausgang ist das Gegenteil des Eingangs.', 2],
      ['Der Ausgang ist nur dann 0, wenn beide Eingänge 1 sind.', 3],
    ],
    why: 'UND verlangt beide Eingänge auf 1, ODER genügt einer. Das NICHT-Gatter hat nur einen Eingang und kehrt ihn um. NAND ist die Verneinung von UND: Es liefert 0 nur bei 11.',
    fw: 'Die Grundgatter UND, ODER und NICHT genügen, um jede digitale Schaltung zu beschreiben. Man erkennt ein Gatter an seiner Wahrheitstabelle.',
  }),
  mc({
    key: 'digital-doppelte-negation',
    q: 'Zwei NICHT-Gatter werden hintereinander geschaltet. Der Eingang des ersten liegt auf 1. Welchen Pegel hat der Ausgang des zweiten?',
    right: '1, denn die zweite Umkehrung macht die erste rückgängig.',
    wrong: [
      '0, denn jedes NICHT-Gatter liefert immer 0.',
      '0, denn der Pegel wird mit jedem Gatter kleiner.',
      '0, denn das zweite Gatter negiert nur den Pegel 0.',
    ],
    why: 'Das erste Gatter macht aus 1 eine 0, das zweite aus 0 wieder eine 1. Die doppelte Verneinung ergibt den ursprünglichen Pegel.',
    fw: 'Der Ausgang des ersten Gatters ist der Eingang des zweiten. Man wertet die beiden Gatter nacheinander aus.',
  }),
)

// ─── ph-k9-lb1-halbleiter: Halbleiter, Dotierung, pn-Übergang ─────────────────

const halbleiter: Topic['generate'] = mixedVariants(
  mc({
    key: 'halbleiter-silizium-valenz',
    q: 'Silizium ist der wichtigste Grundstoff der Elektronik. Wie viele Valenzelektronen hat ein Siliziumatom, und wie sind sie im Kristall gebunden?',
    right: 'vier; jedes Atom bindet sich mit vier Nachbaratomen durch gemeinsame Elektronenpaare',
    wrong: [
      'zwei; jedes Atom hängt nur an zwei Nachbarn',
      'sechs; die Elektronen sind frei beweglich wie bei Metallen',
      'acht; sie sind völlig frei und treiben einen Strom',
    ],
    why: 'Silizium hat vier Valenzelektronen. Im Kristall bildet jedes Atom mit vier Nachbarn Elektronenpaarbindungen. Bei tiefer Temperatur sitzen alle Elektronen fest in diesen Bindungen, es gibt fast keine freien Ladungsträger.',
    fw: 'Silizium steht in der 4. Hauptgruppe des Periodensystems. Reines Silizium hat bei tiefen Temperaturen kaum bewegliche Ladungsträger und leitet daher schlecht.',
  }),
  grp(
    mc({
      key: 'halbleiter-n-phosphor',
      q: 'Silizium wird mit einzelnen Phosphoratomen (fünf Valenzelektronen) dotiert. Was geschieht?',
      right: 'Jedes Phosphoratom liefert ein überzähliges, leicht bewegliches Elektron; es entsteht ein n-leitender Halbleiter.',
      wrong: [
        'Jedes Phosphoratom fängt ein Elektron ein; es entsteht ein p-leitender Halbleiter.',
        'Der Kristall wird negativ geladen, weil Phosphoratome Ladung mitbringen.',
        'Die Atome werden radioaktiv und senden Strahlung aus.',
      ],
      why: 'Vier der fünf Phosphorelektronen werden in die Bindungen zu den Nachbaratomen eingebaut. Das fünfte ist überzählig und kann sich im Kristall frei bewegen. Phosphor ist ein Donator, das Material n-leitend.',
      fw: 'Dotieren heißt, gezielt Fremdatome in einen Kristall einzubauen. Schon wenige Fremdatome verändern die Leitfähigkeit stark.',
    }),
    'halbleiter-dotieren-n-p',
  ),
  grp(
    mc({
      key: 'halbleiter-p-bor',
      q: 'Silizium wird mit Boratomen (drei Valenzelektronen) dotiert. Was entsteht?',
      right: 'Ein p-leitender Halbleiter, in dem fehlende Bindungselektronen („Löcher“) wie bewegliche positive Ladungen wirken.',
      wrong: [
        'Ein n-leitender Halbleiter, weil Bor zusätzliche Elektronen mitbringt.',
        'Ein Isolator, weil Bor alle Elektronen bindet.',
        'Ein Metall, weil Bor viele freie Elektronen liefert.',
      ],
      why: 'Ein Boratom hat nur drei Valenzelektronen und kann nicht alle vier Bindungen mit den Nachbarn absättigen. Es bleibt eine unbesetzte Stelle, ein Loch, in die Nachbarelektronen springen können. Das Loch wandert und wirkt wie eine positive Ladung.',
      fw: 'Ein Siliziumatom bildet im Kristall vier Bindungen zu seinen Nachbarn. Wenn ein Fremdatom eine andere Zahl von Valenzelektronen mitbringt, passt es nicht genau in dieses Muster.',
    }),
    'halbleiter-dotieren-n-p',
  ),
  mc({
    key: 'halbleiter-neutral',
    q: 'Ein Stück n-dotiertes Silizium enthält viele frei bewegliche Elektronen. Welche Gesamtladung hat das Stück?',
    right: 'Es ist elektrisch neutral, denn jedes freie Elektron wurde von einem Atom geliefert, das nun positiv ist.',
    wrong: [
      'Es ist stark negativ geladen, weil es zusätzliche Elektronen enthält.',
      'Es ist positiv geladen, weil Phosphoratome Protonen mitbringen.',
      'Die Ladung hängt von der Temperatur ab und ist mal positiv, mal negativ.',
    ],
    why: 'Ein Phosphoratom ist als Ganzes neutral. Gibt es ein Elektron ab, bleibt ein ortsfestes, positiv geladenes Atom zurück. Die Ladung der frei beweglichen Elektronen wird durch diese ortsfesten positiven Atomrümpfe ausgeglichen.',
    fw: 'Atome sind als Ganzes elektrisch neutral, denn sie enthalten gleich viele Protonen wie Elektronen. Ein Körper ist nur dann geladen, wenn Ladung hinzugekommen ist oder abgeführt wurde.',
  }),
  cls({
    key: 'halbleiter-n-p-zuordnen',
    q: 'Gehört die Aussage zum n-Halbleiter oder zum p-Halbleiter? Ordne zu.',
    slots: ['n-Halbleiter', 'p-Halbleiter'],
    items: [
      ['Er ist mit Phosphor dotiert.', 0],
      ['Seine beweglichen Ladungsträger sind Löcher.', 1],
      ['Seine Fremdatome haben fünf Valenzelektronen.', 0],
      ['Er ist mit Bor dotiert.', 1],
      ['Seine Fremdatome sind Akzeptoren.', 1],
      ['Seine beweglichen Ladungsträger sind Elektronen.', 0],
    ],
    why: 'n-Silizium enthält Donatoren wie Phosphor mit fünf Valenzelektronen, die Elektronen liefern. p-Silizium enthält Akzeptoren wie Bor mit drei Valenzelektronen, die Löcher erzeugen.',
    fw: 'Typische Dotierstoffe für Silizium sind Phosphor, Arsen und Bor. Der Buchstabe im Namen steht für das Vorzeichen der beweglichen Ladungsträger.',
  }),
  ce({
    key: 'halbleiter-einfluesse-leitfaehigkeit',
    q: 'Was geschieht im Silizium? Ordne jedem Eingriff die Folge für die beweglichen Ladungsträger zu.',
    leftTitle: 'Eingriff',
    rightTitle: 'Folge',
    pairs: [
      ['Reines Silizium wird beleuchtet.', 'Licht löst zusätzliche Elektronen aus den Bindungen, der Widerstand sinkt.'],
      ['Silizium wird mit Phosphor dotiert.', 'Es gibt bewegliche Elektronen im Überschuss, der Kristall wird n-leitend.'],
      ['Silizium wird mit Bor dotiert.', 'Es entstehen bewegliche Löcher, der Kristall wird p-leitend.'],
    ],
    why: 'Licht kann Elektronen aus den Bindungen lösen und so die Leitfähigkeit erhöhen. Phosphor liefert zusätzliche Elektronen, Bor erzeugt Löcher durch fehlende Bindungselektronen.',
    fw: 'Die Leitfähigkeit eines Halbleiters lässt sich durch Licht, Wärme und gezieltes Dotieren verändern. Entscheidend ist jeweils, wie viele bewegliche Ladungsträger vorhanden sind.',
  }),
  pm({
    key: 'halbleiter-begriffe',
    q: 'Ordne die Begriffe der Halbleitertechnik den Beschreibungen zu.',
    pairs: [
      ['Donator', 'Fremdatom, das ein bewegliches Elektron abgibt'],
      ['Akzeptor', 'Fremdatom, das ein Elektron aufnimmt und ein Loch hinterlässt'],
      ['Loch', 'unbesetzte Bindungsstelle, die sich wie eine positive Ladung bewegt'],
      ['Sperrschicht', 'Zone am pn-Übergang ohne frei bewegliche Ladungsträger'],
    ],
    why: 'Donatoren liefern Elektronen (n-Dotierung), Akzeptoren erzeugen Löcher (p-Dotierung). Am Übergang zwischen beiden Schichten bleibt eine Zone ohne bewegliche Ladungsträger, die Sperrschicht.',
    fw: 'Die Leitfähigkeit eines Halbleiters lässt sich durch gezielte Dotierung stark verändern. Am Übergang zwischen n- und p-Schicht entsteht eine besondere Zone.',
  }),
  grp(
    srt({
      key: 'halbleiter-sperrschicht-entstehung',
      q: 'Eine p-Schicht und eine n-Schicht werden zu einem pn-Übergang zusammengefügt. Bringe die Vorgänge in die Reihenfolge, in der sie ablaufen.',
      inOrder: [
        'Elektronen aus der n-Schicht diffundieren über die Grenze in die p-Schicht.',
        'Dort verbinden sie sich mit Löchern.',
        'Auf beiden Seiten der Grenze bleiben ortsfeste, geladene Atomrümpfe zurück: Die Sperrschicht entsteht.',
        'Das entstandene elektrische Feld bremst die weitere Diffusion.',
      ],
      why: 'Wegen des Konzentrationsunterschieds wandern Elektronen von n nach p und verschwinden dort in Löchern. Zurück bleiben geladene Atomrümpfe, die ein elektrisches Feld aufbauen. Dieses stoppt die Diffusion, ein Gleichgewicht stellt sich ein.',
      fw: 'Diffusion bedeutet, dass sich Teilchen von Orten hoher Konzentration zu Orten niedriger Konzentration bewegen. Die Sperrschicht entsteht von selbst, ohne äußere Spannung.',
    }),
    'halbleiter-sperrschicht-aufbau',
  ),
  grp(
    mc({
      key: 'halbleiter-grenzschicht-ladung',
      q: 'Wie sind die beiden Seiten der Sperrschicht eines pn-Übergangs geladen?',
      right: 'Die n-Seite der Sperrschicht ist positiv, die p-Seite negativ geladen.',
      wrong: [
        'Die n-Seite ist negativ, die p-Seite positiv geladen.',
        'Beide Seiten sind positiv geladen.',
        'Die Sperrschicht ist ungeladen und enthält gleich viele Elektronen und Löcher.',
      ],
      why: 'Aus der n-Seite sind Elektronen weggewandert, übrig bleiben die positiven Donatorrümpfe. Auf der p-Seite haben Elektronen die Löcher aufgefüllt, dort bleiben negative Akzeptorrümpfe. So entsteht ein elektrisches Feld von n nach p.',
      fw: 'In der Sperrschicht gibt es kaum bewegliche Ladungsträger, wohl aber ortsfeste Atomrümpfe. Welche Ladung diese tragen, hängt davon ab, welche Teilchen die Seite verlassen haben.',
    }),
    'halbleiter-sperrschicht-aufbau',
  ),
  ms({
    key: 'halbleiter-materialien',
    q: 'Welche Stoffe sind Halbleiter?',
    right: ['Silizium', 'Germanium', 'Galliumarsenid'],
    wrong: ['Kupfer', 'Porzellan', 'Eisen'],
    why: 'Silizium, Germanium und Galliumarsenid sind Halbleiter. Kupfer und Eisen sind Metalle und damit gute Leiter, Porzellan ist ein Isolator.',
    fw: 'Halbleiter leiten schlechter als Metalle, aber besser als Isolatoren. Ihre Leitfähigkeit lässt sich gezielt durch Dotieren, Wärme oder Licht verändern.',
  }),
  ms({
    key: 'halbleiter-bauteile',
    q: 'Welche dieser Bauteile bestehen im Wesentlichen aus Halbleitermaterial?',
    right: ['Leuchtdiode (LED)', 'Transistor', 'Solarzelle'],
    wrong: ['Glühlampe', 'Schiebewiderstand mit Widerstandsdraht', 'Kupferkabel'],
    why: 'LED, Transistor und Solarzelle nutzen pn-Übergänge in Silizium oder anderen Halbleitern. Glühlampe, Widerstandsdraht und Kupferkabel bestehen aus Metall.',
    fw: 'Viele Bauteile der Elektronik nutzen die besonderen Eigenschaften von Halbleitern. Andere Bauteile bestehen überwiegend aus Metallen.',
  }),
  val({
    key: 'halbleiter-dotierung-anzahl',
    q: 'Ein stark vereinfachter Modellkristall enthält 2 · 10⁹ Siliziumatome. Er wird so dotiert, dass auf 10⁷ Siliziumatome ein Phosphoratom kommt. Wie viele Phosphoratome sind im Kristall?',
    value: 200,
    unit: 'Phosphoratome',
    kind: 'integer',
    solution: '200 Phosphoratome',
    why: 'Man teilt die Zahl der Siliziumatome durch 10⁷: 2 · 10⁹ / 10⁷ = 200. Das sind sehr wenige Fremdatome, die aber die Leitfähigkeit stark erhöhen.',
    fw: 'Schon sehr wenige Fremdatome ändern die Leitfähigkeit von Silizium um mehrere Größenordnungen. Technisch kommt oft nur ein Fremdatom auf mehrere Millionen Siliziumatome.',
  }),
  srt({
    key: 'halbleiter-leitfaehigkeit-sortieren',
    q: 'Ordne die Stoffe nach ihrer elektrischen Leitfähigkeit bei Raumtemperatur, beginnend mit der größten.',
    inOrder: ['Kupfer', 'stark dotiertes Silizium', 'reines Silizium', 'Glas'],
    why: 'Metalle wie Kupfer leiten am besten. Dotiertes Silizium leitet deutlich besser als reines, das nur wenige freie Ladungsträger hat. Glas ist ein Isolator und leitet praktisch gar nicht.',
    fw: 'Die Leitfähigkeit von Halbleitern liegt zwischen der von Metallen und Isolatoren. Durch Dotieren lässt sie sich über viele Größenordnungen einstellen.',
  }),
  cls({
    key: 'halbleiter-temperatur-zuordnen',
    q: 'Wie verändert sich die elektrische Leitfähigkeit, wenn man den Stoff erwärmt? Ordne zu.',
    slots: ['Die Leitfähigkeit nimmt zu.', 'Die Leitfähigkeit nimmt ab.'],
    items: [
      ['Reines Silizium wird erwärmt.', 0],
      ['Ein Kupferdraht wird erwärmt.', 1],
      ['Ein Germaniumkristall wird erwärmt.', 0],
      ['Der Glühfaden einer Glühlampe wird heißer.', 1],
      ['Ein Heißleiter (NTC-Widerstand) wird erwärmt.', 0],
      ['Ein Eisendraht wird erwärmt.', 1],
    ],
    why: 'Bei Metallen behindern die stärker schwingenden Atomrümpfe die Elektronen, der Widerstand steigt. In Halbleitern werden durch die Wärme zusätzlich Elektronen aus ihren Bindungen gelöst, es stehen mehr bewegliche Ladungsträger zur Verfügung.',
    fw: 'Die Leitfähigkeit hängt davon ab, wie viele bewegliche Ladungsträger vorhanden sind und wie stark sie behindert werden. Bei Erwärmung überwiegt in Metallen und in Halbleitern jeweils ein anderer dieser beiden Effekte.',
  }),
  ms({
    key: 'halbleiter-gleichgewicht',
    q: 'An einem pn-Übergang liegt keine äußere Spannung an. Welche Aussagen sind richtig?',
    right: [
      'Die Sperrschicht ist entstanden, ohne dass eine Spannung angelegt wurde.',
      'Das elektrische Feld in der Sperrschicht bremst die weitere Diffusion der Ladungsträger.',
      'Es fließt insgesamt kein dauerhafter Strom, obwohl beide Seiten bewegliche Ladungsträger enthalten.',
    ],
    wrong: [
      'Elektronen fließen dauerhaft von der n-Schicht in die p-Schicht.',
      'Die Sperrschicht enthält besonders viele bewegliche Ladungsträger.',
      'Die p-Schicht ist als Ganzes negativ geladen, die n-Schicht als Ganzes positiv.',
    ],
    why: 'Die Diffusion der Ladungsträger baut die Sperrschicht auf. Deren elektrisches Feld wirkt der Diffusion entgegen, bis sich beide ausgleichen. Im Gleichgewicht fließt insgesamt kein Strom. Die Schichten sind als Ganzes weiterhin elektrisch neutral.',
    fw: 'Im pn-Übergang wirken zwei gegensätzliche Einflüsse: die Diffusion der Ladungsträger und ein elektrisches Feld. Erst eine äußere Spannung kann dieses Zusammenspiel verändern.',
  }),
)

export const PHYSIK_K9_LB1_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k9-lb1-diode': diode,
  'ph-k9-lb1-transistor': transistor,
  'ph-k9-lb1-led': led,
  'ph-k9-lb1-digital': digital,
  'ph-k9-lb1-halbleiter': halbleiter,
}
