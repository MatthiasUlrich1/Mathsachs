/**
 * Physik Gymnasium Sachsen, Klasse 6, Wahlbereiche: Wahlbereiche.
 * Neu-Aufgabenbanken (händisch formuliert, `neu: true` / `released: false`).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K6_LBW_NEU_TOPIC_IDS:
 *
 *   - ph-k6-lbw-sehen__neu  neu von ph-k6-lbw-sehen (Sehen und Fotografieren)
 *   - ph-k6-lbw-lochkamera__neu  neu von ph-k6-lbw-lochkamera (Lochkamera)
 *   - ph-k6-lbw-auge__neu  neu von ph-k6-lbw-auge (Auge und Sehvorgang)
 *   - ph-k6-lbw-daemmung__neu  neu von ph-k6-lbw-daemmung (Wärmedämmung)
 *   - ph-k6-lbw-daemmstoff__neu  neu von ph-k6-lbw-daemmstoff (Dämmstoffe vergleichen)
 *   - ph-k6-lbw-farben__neu  neu von ph-k6-lbw-farben (Farben)
 *   - ph-k6-lbw-filter__neu  neu von ph-k6-lbw-filter (Farbfilter)
 *   - ph-k6-lbw-spektrum__neu  neu von ph-k6-lbw-spektrum (Spektrum und Prisma)
 *
 * Regeln (siehe docs/PHYSIK-GYM-AUSBAU-PLAN.md und physik-agent-regeln):
 * - Alles bleibt neu: true / released: false (nur Prüfer und Entwickler sichtbar).
 * - Freigegebene Themen und Generatoren (physik6.ts) NICHT ändern; `__neu`-Bank
 *   disjunkt zum Parent (andere Szenarien/Aspekte, eigene dedupeKeys).
 * - Je Thema mindestens 10 unique Aufgaben (Ziel 12-15), wenig Richtig/Falsch und Lücken,
 *   Distraktoren aus demselben Lernbereich, Fachwissen je Aufgabe >= 2 Sätze.
 * - Einträge dürfen keinen HAND_WRITTEN-Key in physikGenerators.ts überschreiben
 *   (außer den leeren IDs, die dort keinen handgeschriebenen Generator haben).
 * - Prüfen: npx vitest run physikNeuQuality -t "K6 LBW"
 */
import type { Rng } from '../lib/rng'
import { barChartTableSvg } from '../lib/barChartLogic'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  dragDropSortTask,
  imageLabelSlotsTask,
  mixedVariants,
  multiSelectTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import { meterReadTask, rayDiagramTask } from './measureTaskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_K6_LBW_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k6-lbw-sehen__neu',
  'ph-k6-lbw-lochkamera__neu',
  'ph-k6-lbw-auge__neu',
  'ph-k6-lbw-daemmung__neu',
  'ph-k6-lbw-daemmstoff__neu',
  'ph-k6-lbw-farben__neu',
  'ph-k6-lbw-filter__neu',
  'ph-k6-lbw-spektrum__neu',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ──────────────────────────────────

const shuffled = <T,>(rng: Rng, list: readonly T[]): T[] => {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

const fw = (text: string): Fachwissen => ({ text })

/** Widget-Aufgabe mit aufgabenspezifischem Fachwissen und eigenem dedupeKey. */
const tagged = (task: Task, dedupeKey: string, know: string): Task => ({
  ...task,
  fachwissen: fw(know),
  dedupeKey,
})

interface McInput {
  question: string
  correct: string
  wrong: string[]
  explanation: string
  fachwissen: string
  dedupeKey: string
  instruction?: string
}

/** Einfachauswahl mit gemischten Antworten. */
const mc = (rng: Rng, o: McInput): Task =>
  choicePickTask({
    question: o.question,
    choices: shuffled(rng, [o.correct, ...o.wrong]),
    correct: o.correct,
    solution: o.correct,
    explanation: o.explanation,
    fachwissen: fw(o.fachwissen),
    dedupeKey: o.dedupeKey,
    ...(o.instruction ? { instruction: o.instruction } : {}),
  })

interface MultiInput {
  question: string
  correct: string[]
  wrong: string[]
  explanation: string
  fachwissen: string
  dedupeKey: string
}

const multi = (o: MultiInput): Task =>
  multiSelectTask({
    question: o.question,
    choices: [...o.correct, ...o.wrong],
    correct: o.correct,
    solution: o.correct.join('; '),
    explanation: o.explanation,
    fachwissen: fw(o.fachwissen),
    dedupeKey: o.dedupeKey,
  })

interface PairInput {
  question: string
  pairs: Array<[string, string]>
  explanation: string
  fachwissen: string
  dedupeKey: string
  instruction?: string
  /** Ursache-Wirkung-Darstellung statt neutraler Zuordnung. */
  cause?: { leftTitle: string; rightTitle: string }
}

const pairs = (rng: Rng, o: PairInput): Task => {
  const left = o.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
  const rightInOrder = o.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
  const right = shuffled(rng, rightInOrder)
  const correctLinks: Record<string, string> = {}
  o.pairs.forEach((_, i) => {
    correctLinks[`l${i}`] = `r${i}`
  })
  const common = {
    question: o.question,
    left,
    right,
    correctLinks,
    solution: o.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
    explanation: o.explanation,
    fachwissen: fw(o.fachwissen),
    dedupeKey: o.dedupeKey,
    ...(o.instruction ? { instruction: o.instruction } : {}),
  }
  return o.cause
    ? causeEffectTask({ ...common, leftTitle: o.cause.leftTitle, rightTitle: o.cause.rightTitle })
    : pairMatchTask(common)
}

interface SortInput {
  question: string
  /** Elemente in der RICHTIGEN Reihenfolge; das Widget mischt sie selbst. */
  inOrder: string[]
  explanation: string
  fachwissen: string
  dedupeKey: string
  solution?: string
}

const sort = (rng: Rng, o: SortInput): Task =>
  dragDropSortTask({
    question: o.question,
    items: o.inOrder.map((label, value) => ({ label, value })),
    correctOrder: o.inOrder.map((_, i) => i),
    solution: o.solution ?? o.inOrder.join(' → '),
    explanation: o.explanation,
    fachwissen: fw(o.fachwissen),
    dedupeKey: o.dedupeKey,
    rng,
  })

interface ValueInput {
  question: string
  value: number
  unit: string
  /** Lösungstext inklusive Einheit. */
  solution: string
  explanation: string
  fachwissen: string
  dedupeKey: string
  eps?: number
}

const val = (o: ValueInput): Task =>
  valueTask({
    question: o.question,
    answerKind: Number.isInteger(o.value) ? 'integer' : 'decimal',
    unit: o.unit,
    value: o.value,
    solution: o.solution,
    explanation: o.explanation,
    fachwissen: fw(o.fachwissen),
    dedupeKey: o.dedupeKey,
    ...(o.eps != null ? { eps: o.eps } : {}),
  })

// ─── 1. Sehen und Fotografieren ─────────────────────────────────────────────
// Parent: Licht ins Auge, Baum bei Tag, Taschenlampe/Buch, dunkler Raum, Kerze,
// Spiegelbild, Fotografie braucht Licht, Reihenfolge Lichtquelle → Gegenstand → Auge.
// Neu: Kamera-Praxis (Belichtungszeit, Blende, Blitz, Gegenlicht), diffuse Streuung,
// Sichtbarkeit im Straßenverkehr.

const sehenBank: Array<(rng: Rng) => Task> = [
  (rng) =>
    mc(rng, {
      question:
        'Die Lehrerin hält ein weißes Blatt hoch. Auch die Schüler in den hinteren Reihen und an den Seiten können es gut sehen. Wie kommt das?',
      correct: 'Die raue Papieroberfläche streut das Licht in alle Richtungen.',
      wrong: [
        'Das Papier sendet selbst Licht in alle Richtungen aus.',
        'Das Licht wird am Papier wie an einem Spiegel nur in eine Richtung zurückgeworfen.',
        'Das Licht geht durch das Papier hindurch und trifft so alle Augen.',
      ],
      explanation:
        'Das Raumlicht trifft auf das Blatt. Die raue Oberfläche wirft es in viele verschiedene Richtungen zurück, daher gelangt von jedem Punkt des Blattes Licht zu jedem Platz im Raum. Das Blatt selbst leuchtet nicht.',
      fachwissen:
        'Raue Oberflächen wie Papier streuen auftreffendes Licht nach allen Seiten (diffuse Reflexion). Deshalb sieht man ein beleuchtetes Blatt aus jeder Richtung, während ein Spiegel das Licht nur in eine ganz bestimmte Richtung zurückwirft.',
      dedupeKey: 'k6lbw-sehen-diffus-blatt',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Bei einem Konzert sitzt du in der letzten Reihe, etwa 50 m von der Bühne entfernt, und machst ein Foto mit Blitz. Das Bild bleibt fast schwarz. Warum nützt der Blitz hier kaum etwas?',
      correct:
        'Das Blitzlicht verteilt sich auf eine riesige Fläche, sodass die Sängerin nur sehr wenig Licht abbekommt und noch weniger zur Kamera zurückkommt.',
      wrong: [
        'Licht reicht nur wenige Meter weit und hört dann einfach auf.',
        'Der Blitz leuchtet nur dann, wenn der Gegenstand näher als 2 m ist.',
        'Weit entfernte Gegenstände werfen grundsätzlich kein Licht zurück.',
      ],
      explanation:
        'Der Blitz leuchtet in einen großen Raumbereich. Auf die 50 m entfernte Bühne fällt nur ein winziger Teil des Lichts, und von dem Wenigen erreicht ebenfalls nur ein winziger Teil die Kamera. Deshalb bringt ein Blitz nur bei nahen Motiven etwas.',
      fachwissen:
        'Licht breitet sich von einer Lichtquelle nach allen Seiten aus und verteilt sich dabei auf immer größere Flächen. Je weiter ein Gegenstand von der Lichtquelle entfernt ist, desto kleiner wird die Beleuchtung auf seiner Oberfläche. Ein Blitz hilft deshalb nur bei nahen Motiven.',
      dedupeKey: 'k6lbw-sehen-blitz-entfernung',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Für ein Nachtfoto einer Stadt stellt Mara die Kamera auf ein Stativ und lässt den Verschluss mehrere Sekunden lang offen. Warum macht sie das?',
      correct: 'So kann über längere Zeit Licht auf den Sensor fallen, bis das Bild hell genug ist.',
      wrong: [
        'Das Licht der Lampen braucht mehrere Sekunden, bis es bei der Kamera ankommt.',
        'Der Sensor sendet in dieser Zeit selbst Licht zur Stadt aus.',
        'Je länger der Verschluss offen ist, desto schärfer wird auch alles Bewegte.',
      ],
      explanation:
        'Bei wenig Licht muss die Belichtungszeit lang sein, damit genug Licht gesammelt wird. Das Stativ verhindert, dass die Kamera dabei wackelt und das Bild verwischt. Das Licht selbst ist praktisch ohne Verzögerung da.',
      fachwissen:
        'Die Belichtungszeit ist die Zeit, in der Licht auf den Sensor oder Film fällt. Je weniger Licht vorhanden ist, desto länger muss belichtet werden. Das Licht braucht für 1 km nur etwa 3 Millionstel Sekunden, eine Verzögerung spielt also nie eine Rolle.',
      dedupeKey: 'k6lbw-sehen-nachtfoto-stativ',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Welche Kameraeinstellung bewirkt was? Ordne jeder Einstellung ihre Wirkung zu.',
      pairs: [
        ['Verschluss länger geöffnet', 'Mehr Licht gelangt auf den Sensor, das Bild wird heller, bewegte Dinge verwischen.'],
        ['Blendenöffnung verkleinert', 'Weniger Licht gelangt auf den Sensor, das Bild wird dunkler.'],
        ['Blitz eingeschaltet', 'Nahe Gegenstände werden zusätzlich beleuchtet und werfen mehr Licht zur Kamera.'],
        ['Kamera auf dem Stativ', 'Auch lange Belichtungszeiten verwackeln das Bild nicht.'],
      ],
      explanation:
        'Helligkeit und Schärfe eines Fotos hängen davon ab, wie viel Licht in welcher Zeit auf den Sensor fällt. Die Zeit stellt der Verschluss ein, die durchgelassene Lichtmenge die Blende. Ein Blitz liefert zusätzliches Licht, ein Stativ verhindert Verwackeln.',
      fachwissen:
        'Die Blende ist eine verstellbare Öffnung im Objektiv, die die Lichtmenge regelt. Der Verschluss bestimmt, wie lange Licht auf den Sensor fällt. Beides zusammen legt die Belichtung fest: viel Licht ergibt ein helles, wenig Licht ein dunkles Bild.',
      dedupeKey: 'k6lbw-sehen-einstellungen-wirkung',
      cause: { leftTitle: 'Einstellung', rightTitle: 'Wirkung' },
    }),
  () =>
    multi({
      question:
        'Ein Foto in einem schwach beleuchteten Zimmer wird zu dunkel. Welche Maßnahmen machen das Foto heller? (mehrere möglich)',
      correct: ['Die Belichtungszeit verlängern', 'Die Blende weiter öffnen', 'Eine zusätzliche Lampe einschalten'],
      wrong: [
        'Die Kamera vorher lange im Dunkeln liegen lassen',
        'Eine dunkle Folie vor das Objektiv halten',
        'Den Gegenstand weiter von der Lampe wegstellen',
      ],
      explanation:
        'Heller wird das Bild, wenn mehr Licht auf den Sensor fällt: durch längere Zeit, größere Blendenöffnung oder eine stärkere Beleuchtung. Eine Folie vor dem Objektiv oder ein größerer Abstand zur Lampe lassen weniger Licht ankommen. Die Kamera sammelt im Dunkeln kein Licht „vor“.',
      fachwissen:
        'Die Helligkeit eines Fotos hängt von der Lichtmenge ab, die auf den Sensor fällt. Sie lässt sich durch Zeit, Blendenöffnung und Beleuchtung beeinflussen. Ein Gegenstand wird um so schwächer beleuchtet, je weiter er von der Lampe entfernt ist.',
      dedupeKey: 'k6lbw-sehen-dunkles-foto-massnahmen',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Du fotografierst mit Blitz durch eine Fensterscheibe nach draußen. Auf dem Foto erscheint ein heller Fleck, der zur Scheibe gehört. Woher kommt er?',
      correct: 'Die glatte Scheibe wirft einen Teil des Blitzlichts zur Kamera zurück.',
      wrong: [
        'Die Scheibe leuchtet nach dem Blitz kurz selbst hell auf.',
        'Das Blitzlicht wird von der Scheibe vollständig verschluckt.',
        'Draußen leuchtet ein Gegenstand heller als die Sonne.',
      ],
      explanation:
        'Glas lässt das meiste Licht hindurch, wirft aber einen kleinen Teil an der glatten Oberfläche gerichtet zurück. Trifft der Blitz senkrecht auf die Scheibe, läuft dieses Licht direkt zur Kamera. Ein schräger Blickwinkel oder ein ausgeschalteter Blitz verhindert den Fleck.',
      fachwissen:
        'An glatten Oberflächen wird Licht gerichtet zurückgeworfen (Spiegelung), auch an durchsichtigem Glas. Der zurückgeworfene Anteil ist klein, bei einer hellen Lichtquelle wie einem Blitz aber deutlich sichtbar.',
      dedupeKey: 'k6lbw-sehen-blitz-fensterscheibe',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Welche Aufnahmeeinstellung passt zu welchem Motiv?',
      pairs: [
        ['Fußballspieler im Sprint', 'sehr kurze Belichtungszeit, etwa 1/1000 s'],
        ['Sternenhimmel auf dem Stativ', 'lange Belichtungszeit, etwa 30 s'],
        ['Strandfoto bei grellem Sonnenschein', 'kurze Belichtungszeit und kleine Blendenöffnung'],
        ['Wasserfall als weicher Schleier', 'längere Belichtungszeit, etwa 1 s, auf dem Stativ'],
      ],
      explanation:
        'Schnelle Bewegungen erfordern eine sehr kurze Zeit, damit sie „eingefroren“ werden. Bei Dunkelheit muss lange belichtet werden, bei grellem Licht reichen kurze Zeit und kleine Blende. Wer Bewegung bewusst verwischen will, belichtet länger.',
      fachwissen:
        'Die Belichtungszeit wird in Sekunden oder Sekundenbruchteilen angegeben, zum Beispiel 1/1000 s oder 30 s. Kurze Zeiten halten Bewegungen scharf fest, lange Zeiten sammeln mehr Licht, lassen bewegte Dinge aber verwischen.',
      dedupeKey: 'k6lbw-sehen-motiv-einstellung',
    }),
  () =>
    val({
      question:
        'Für ein Sternspur-Foto werden 20 Aufnahmen mit je 30 s Belichtungszeit lückenlos hintereinander gemacht und später übereinandergelegt. Wie viele Minuten lang wurde insgesamt belichtet?',
      value: 10,
      unit: 'min',
      solution: '10 min',
      explanation: '20 · 30 s = 600 s. Da 1 min = 60 s sind, ergibt das 600 s : 60 = 10 min.',
      fachwissen:
        'Die Sterne scheinen wegen der Erddrehung über den Himmel zu wandern. Bei langer Belichtung zeichnen sie dadurch Striche, die Sternspuren. Mehrere kurze Aufnahmen übereinanderzulegen ergibt dasselbe wie eine einzige sehr lange Belichtung.',
      dedupeKey: 'k6lbw-sehen-sternspur-minuten',
    }),
  (rng) =>
    sort(rng, {
      question: 'Ordne die Belichtungszeiten von der kürzesten zur längsten.',
      inOrder: ['1/1000 s', '1/125 s', '1/2 s', '4 s'],
      explanation:
        '1/1000 s ist ein Tausendstel Sekunde, 1/125 s ein Hundertfünfundzwanzigstel, 1/2 s eine halbe Sekunde und 4 s vier ganze Sekunden. Je größer der Nenner des Bruchs, desto kürzer die Zeit.',
      fachwissen:
        'Belichtungszeiten kürzer als eine Sekunde schreibt man als Bruch, zum Beispiel 1/60 s. Haben zwei Brüche denselben Zähler, ist der Bruch mit dem größeren Nenner der kleinere Wert. Zeiten über einer Sekunde schreibt man wie gewöhnliche Sekunden.',
      dedupeKey: 'k6lbw-sehen-belichtungszeiten-sortieren',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Auf einem Foto steht eine Person vor einem großen, hellen Fenster und ist nur als dunkler Umriss zu erkennen. Was ist der Grund?',
      correct:
        'Das helle Fensterlicht überstrahlt alles; von der Vorderseite der Person kommt viel weniger Licht zur Kamera.',
      wrong: [
        'Das Fensterlicht geht durch die Person hindurch und wird dabei dunkel.',
        'Die Person steht im Schatten des Fensters und wirft deshalb kein Licht zurück.',
        'Die Kamera zeigt nur Gegenstände, die selbst leuchten.',
      ],
      explanation:
        'Das Fenster sendet viel Licht zur Kamera, die Person wird dagegen nur von der Seite des Raumes her beleuchtet und wirft wenig Licht zurück. Die Kamera stellt sich auf das viele Licht des Fensters ein, daher wirkt die Person dunkel. Man nennt das Gegenlicht.',
      fachwissen:
        'Sehr helle und sehr dunkle Bildbereiche gleichzeitig kann ein Sensor nur schlecht erfassen. Bei Gegenlicht kommt vom Motiv selbst weniger Licht an als vom hellen Hintergrund. Ein Blitz oder eine Lampe von vorn gleicht den Unterschied aus.',
      dedupeKey: 'k6lbw-sehen-gegenlicht-umriss',
    }),
  () =>
    multi({
      question:
        'Warum sind Kinder mit hellen Jacken und Reflektoren im Dunkeln für Autofahrer früher zu erkennen? (mehrere möglich)',
      correct: [
        'Helle Kleidung wirft mehr Licht der Scheinwerfer zurück als dunkle.',
        'Reflektoren werfen das Scheinwerferlicht gebündelt zur Lichtquelle zurück.',
        'Dunkle Kleidung verschluckt viel Licht und ist deshalb schwerer zu sehen.',
      ],
      wrong: [
        'Reflektoren speichern Strom und leuchten damit von selbst.',
        'Je dunkler die Kleidung, desto mehr Licht sendet sie aus.',
      ],
      explanation:
        'Ein Gegenstand ist nur zu sehen, wenn Licht von ihm in das Auge des Fahrers gelangt. Helle Stoffe werfen viel, dunkle wenig Scheinwerferlicht zurück. Reflektoren sind so gebaut, dass sie das Licht genau in Richtung der Lichtquelle zurückschicken, ohne selbst zu leuchten.',
      fachwissen:
        'Beleuchtete Körper senden kein eigenes Licht aus, sondern werfen auftreffendes Licht zurück. Helle Oberflächen werfen mehr Licht zurück als dunkle. Rückstrahler und Reflexstreifen bündeln das zurückgeworfene Licht in Richtung der Lichtquelle.',
      dedupeKey: 'k6lbw-sehen-strassenverkehr-reflektoren',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Mit dem Handy im Automatikmodus wird der Vollmond am Nachthimmel oft nur ein weißer, überbelichteter Fleck. Wie lässt sich das erklären?',
      correct: 'Die Automatik stellt sich auf den dunklen Himmel ein, dadurch bekommt der helle Mond viel zu viel Licht.',
      wrong: [
        'Der Mond sendet kein Licht zur Erde und lässt sich deshalb nicht fotografieren.',
        'Der Mond ist zu klein, um auf dem Sensor überhaupt zu erscheinen.',
        'Mondlicht kann das Objektiv nicht durchdringen.',
      ],
      explanation:
        'Der Himmel um den Mond ist sehr dunkel, deshalb wählt die Automatik eine lange Belichtung oder hohe Empfindlichkeit. Der Mond reflektiert aber Sonnenlicht ziemlich hell und wird dadurch überbelichtet. Mit kürzerer Belichtungszeit zeigt er seine Krater und Meere.',
      fachwissen:
        'Der Mond leuchtet nicht selbst, sondern wirft Sonnenlicht zur Erde zurück. Für die Kamera ist er trotzdem ein sehr helles Objekt vor einem dunklen Hintergrund. Die Belichtung muss dann von Hand verkürzt werden, damit Einzelheiten sichtbar bleiben.',
      dedupeKey: 'k6lbw-sehen-vollmond-ueberbelichtet',
    }),
]

// ─── 2. Lochkamera ──────────────────────────────────────────────────────────
// Parent: Bild steht auf dem Kopf, Strahlenkreuzung, Öffnung größer/kleiner,
// Größen B, G, b, g benennen, Rechnung B = G·b/g mit Zufallstripeln, Formel bauen.
// Neu: Umstellen nach G, g, b; Alltagsmaßstäbe (Baum, Kirchturm, Sonnenbild);
// Faktorenvergleich, Mehrfachlöcher, Wanddicke, Laubbaum-Sonnenflecken.

const lochkameraBank: Array<(rng: Rng) => Task> = [
  () =>
    val({
      question:
        'Du baust eine Lochkamera aus einer Dose: Von der Öffnung bis zum Pergamentpapier-Schirm sind es 12 cm. Du richtest sie auf einen 8 m hohen Baum, der 20 m entfernt steht. Wie hoch ist das Bild des Baums auf dem Schirm?',
      value: 4.8,
      unit: 'cm',
      eps: 0.05,
      solution: '4,8 cm',
      explanation:
        'Es gilt B/G = b/g. Also ist B = G · b / g = 8 m · 12 cm / 20 m = 96 cm : 20 = 4,8 cm. Die Einheit m kürzt sich, deshalb bleibt cm übrig.',
      fachwissen:
        'Bei der Lochkamera sind Gegenstand und Bild ähnliche Dreiecke mit der Öffnung als gemeinsamer Spitze. Deshalb gilt B/G = b/g, wobei B die Bildgröße, G die Gegenstandsgröße, b die Bildweite und g die Gegenstandsweite ist. Gleiche Einheiten kürzen sich im Verhältnis b/g.',
      dedupeKey: 'k6lbw-loch-baum-dose-bild',
    }),
  () =>
    val({
      question:
        'Auf dem Schirm einer Lochkamera (Öffnung bis Schirm: 15 cm) ist das Bild eines Kindes 6 cm hoch. Das Kind steht 4 m vor der Öffnung. Wie groß ist das Kind?',
      value: 160,
      unit: 'cm',
      solution: '160 cm',
      explanation:
        'Aus B/G = b/g folgt G = B · g / b. Mit g = 400 cm gilt G = 6 cm · 400 cm / 15 cm = 2400 cm : 15 = 160 cm.',
      fachwissen:
        'Die Formel B/G = b/g lässt sich nach jeder Größe umstellen. Sucht man die Gegenstandsgröße, rechnet man G = B · g / b. Alle Längen müssen dafür in derselben Einheit angegeben werden, zum Beispiel in cm.',
      dedupeKey: 'k6lbw-loch-kind-gegenstandsgroesse',
    }),
  () =>
    val({
      question:
        'Mit einer Lochkamera (Öffnung bis Schirm: 10 cm) wird ein Kirchturm von 60 m Höhe fotografiert. Sein Bild ist auf dem Schirm 3 cm hoch. Wie weit steht der Turm von der Öffnung entfernt?',
      value: 200,
      unit: 'm',
      solution: '200 m',
      explanation:
        'Aus B/G = b/g folgt g = G · b / B = 60 m · 10 / 3 = 600 m : 3 = 200 m. Der Turm ist 200 m weit entfernt.',
      fachwissen:
        'Mit der Lochkamera lassen sich Entfernungen bestimmen, wenn Gegenstandsgröße, Bildgröße und Bildweite bekannt sind. Man stellt die Formel B/G = b/g nach der Gegenstandsweite um: g = G · b / B.',
      dedupeKey: 'k6lbw-loch-kirchturm-entfernung',
    }),
  () =>
    val({
      question:
        'Das Bild eines 12 m hohen Hauses, das 30 m von der Öffnung entfernt steht, soll auf dem Schirm 8 cm hoch sein. Wie lang muss die Lochkamera (Abstand Öffnung–Schirm) sein?',
      value: 20,
      unit: 'cm',
      solution: '20 cm',
      explanation:
        'Aus B/G = b/g folgt b = B · g / G = 8 cm · 30 m / 12 m = 240 cm : 12 = 20 cm. Die Kamera muss also 20 cm lang sein.',
      fachwissen:
        'Die Bildweite b ist der Abstand zwischen Öffnung und Schirm. Je größer b ist, desto größer wird das Bild bei gleichem Gegenstand und gleicher Entfernung. Nach b umgestellt lautet die Formel b = B · g / G.',
      dedupeKey: 'k6lbw-loch-haus-kameralaenge',
    }),
  () =>
    val({
      question:
        'Sonnenlicht fällt durch ein kleines Loch in einem Karton auf einen Schirm in 1,5 m Abstand (1500 mm). Die Sonne hat einen Durchmesser von rund 1 400 000 km und ist rund 150 000 000 km entfernt. Wie groß ist das Sonnenbild auf dem Schirm?',
      value: 14,
      unit: 'mm',
      eps: 0.5,
      solution: '14 mm',
      explanation:
        'B = G · b / g = 1 400 000 km · 1500 mm / 150 000 000 km. Der Bruch 1 400 000 / 150 000 000 ist etwa 1/107, also B ≈ 1500 mm : 107 ≈ 14 mm. Das Sonnenbild ist nur etwa so groß wie ein Fingernagel.',
      fachwissen:
        'Auch sehr große, weit entfernte Gegenstände wie die Sonne bilden sich in einer Lochkamera ab. Das Verhältnis aus Sonnendurchmesser und Entfernung beträgt etwa 1 : 107, die Sonne erscheint daher unter einem kleinen Sehwinkel. Auf einem Schirm im Abstand b entsteht ein Bild mit etwa b/107 Durchmesser.',
      dedupeKey: 'k6lbw-loch-sonnenbild-groesse',
    }),
  () =>
    val({
      question:
        'Eine Lochkamera zeigt eine Laterne aus 8 m Entfernung 3 cm hoch. Die Laterne wird bei gleicher Kamera auf 4 m herangeschoben. Wie hoch ist ihr Bild jetzt?',
      value: 6,
      unit: 'cm',
      solution: '6 cm',
      explanation:
        'Bei gleichem b ist B umgekehrt proportional zu g: B = G · b / g. Halbiert man g auf die Hälfte, verdoppelt sich B. Also ist das Bild nun 2 · 3 cm = 6 cm hoch.',
      fachwissen:
        'Bei fester Kamera (b ist gleich) und gleichem Gegenstand gilt: Halbe Entfernung bedeutet doppelte Bildgröße, doppelte Entfernung bedeutet halbe Bildgröße. Man nennt das umgekehrt proportional, denn B ist proportional zu 1/g.',
      dedupeKey: 'k6lbw-loch-laterne-halber-abstand',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Der Schirm einer Lochkamera wird doppelt so weit von der Öffnung weggeschoben. Der Gegenstand bleibt stehen. Wie hoch wird das Bild?',
      correct: 'doppelt so hoch',
      wrong: ['halb so hoch', 'genauso hoch wie vorher', 'viermal so hoch'],
      explanation:
        'Die Bildhöhe ist B = G · b / g. Verdoppelt man b, während G und g gleich bleiben, verdoppelt sich B. Das Bild wird zugleich dunkler, weil sich dasselbe Licht auf eine größere Fläche verteilt.',
      fachwissen:
        'Die Bildgröße B ist bei der Lochkamera proportional zur Bildweite b: doppeltes b ergibt doppeltes B. Das Licht verteilt sich dann aber auf eine größere Fläche, das Bild wird deshalb lichtschwächer.',
      dedupeKey: 'k6lbw-loch-schirm-doppelt-weit',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Unter einem Laubbaum sieht man auf dem Boden viele runde helle Flecken, obwohl die Lücken zwischen den Blättern eckig sind. Wie entstehen die runden Flecken?',
      correct: 'Jede Lücke wirkt wie das Loch einer Lochkamera und bildet die runde Sonne ab.',
      wrong: [
        'Die Blätter sind rund und werfen deshalb runde Schatten.',
        'Das Licht wird an den Blättern zu Kreisen gebrochen.',
        'Die Flecken sind Spiegelbilder der Baumkrone auf dem Boden.',
      ],
      explanation:
        'Jede kleine Lücke zwischen den Blättern ist eine Lochkamera ohne Schirmgehäuse. Auf dem Boden entsteht davon jeweils ein Bild der Sonne, und die Sonne ist rund. Bei einer Sonnenfinsternis sind diese Flecken sichelförmig, wie die teilweise verdeckte Sonne.',
      fachwissen:
        'Eine kleine Öffnung bildet einen weit entfernten leuchtenden Gegenstand ab, ganz gleich, wie die Öffnung geformt ist. Es entsteht ein Bild der Sonne und nicht ein Abbild des Lochs. Je weiter der Boden von den Blättern entfernt ist, desto größer, aber auch unschärfer werden die Sonnenbilder.',
      dedupeKey: 'k6lbw-loch-laubbaum-sonnenflecken',
    }),
  (rng) =>
    mc(rng, {
      question:
        'In die Vorderwand einer Lochkamera werden zwei Löcher nebeneinander gestochen. Was zeigt der Schirm dann?',
      correct: 'Zwei gegeneinander verschobene Bilder desselben Gegenstands.',
      wrong: [
        'Ein einziges, doppelt so helles Bild ohne Verschiebung.',
        'Gar kein Bild mehr, weil sich die Lichtbündel auslöschen.',
        'Ein aufrechtes statt eines umgekehrten Bildes.',
      ],
      explanation:
        'Jedes Loch erzeugt für sich ein Bild. Weil die Löcher an verschiedenen Stellen liegen, sind die beiden Bilder gegeneinander verschoben. Wer ein einziges scharfes Bild haben will, braucht genau ein kleines Loch.',
      fachwissen:
        'Jede Öffnung einer Lochkamera erzeugt ein eigenes Bild. Bei mehreren Löchern überlagern sich mehrere gegeneinander versetzte Bilder. Lichtbündel löschen sich nicht aus, sie laufen ungestört durcheinander.',
      dedupeKey: 'k6lbw-loch-zwei-loecher',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Eine Kerzenflamme vor einer Lochkamera wird langsam nach oben gehoben. Wie wandert ihr Bild auf dem Schirm?',
      correct: 'Das Bild wandert nach unten.',
      wrong: [
        'Das Bild wandert nach oben.',
        'Das Bild bleibt an derselben Stelle.',
        'Das Bild wird nur kleiner, wandert aber nicht.',
      ],
      explanation:
        'Das Lichtbündel einer Flamme läuft durch die Öffnung geradlinig weiter. Hebt man die Flamme, trifft der Strahl durch das Loch weiter unten auf den Schirm. Das Bild ist ja auf den Kopf gestellt, deshalb bewegt es sich entgegengesetzt zum Gegenstand.',
      fachwissen:
        'Das Licht breitet sich geradlinig aus und kreuzt sich in der Öffnung. Dadurch ist das Bild auf dem Schirm um 180° gedreht und seitenverkehrt. Bewegt sich der Gegenstand nach oben, bewegt sich sein Bild nach unten, und umgekehrt.',
      dedupeKey: 'k6lbw-loch-flamme-bildwanderung',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Für die Öffnung einer Lochkamera nimmt man dünne Alufolie statt dicken Karton. Welchen Vorteil hat das?',
      correct:
        'Im dicken Karton wirkt das Loch wie ein Tunnel und schneidet Licht aus schrägen Richtungen ab; dünne Folie lässt es durch.',
      wrong: [
        'Alufolie sendet selbst Licht zum Schirm.',
        'Dünne Folie dreht das Bild wieder aufrecht.',
        'Dicker Karton lässt zu viel Licht durch das Material hindurch.',
      ],
      explanation:
        'Am dünnen Rand der Folie kann Licht aus einem weiten Bereich durch die Öffnung gelangen. In einem dicken Karton ist das Loch dagegen ein kurzer Tunnel, durch den nur Licht in Achsrichtung kommt. Das Bild wird dunkler und am Rand beschnitten.',
      fachwissen:
        'Je dünner die Wand um die Öffnung ist, desto mehr Licht aus verschiedenen Richtungen gelangt hindurch. Ein dicker Rand begrenzt das Lichtbündel wie eine Röhre. Das Loch selbst muss glatt und klein sein, damit das Bild scharf bleibt.',
      dedupeKey: 'k6lbw-loch-dicke-wand',
    }),
  () =>
    multi({
      question:
        'Bei einer Lochkamera soll das Bild eines Baumes auf dem Schirm größer werden. Welche Änderungen helfen dabei? (mehrere möglich)',
      correct: [
        'Den Schirm weiter von der Öffnung entfernen (b größer)',
        'Den Baum näher an die Öffnung heranholen (g kleiner)',
      ],
      wrong: [
        'Das Loch vergrößern',
        'Den Schirm näher an die Öffnung schieben',
        'Den Baum weiter von der Kamera wegstellen',
      ],
      explanation:
        'Aus B = G · b / g folgt: B wächst, wenn b größer oder g kleiner wird. Ein größeres Loch macht das Bild nur heller und unschärfer, nicht größer. Schirm näher oder Baum weiter weg verkleinern das Bild.',
      fachwissen:
        'Die Bildgröße B = G · b / g steigt mit der Bildweite b und sinkt mit der Gegenstandsweite g. Die Lochgröße beeinflusst die Helligkeit und die Schärfe, aber nicht den Maßstab des Bildes.',
      dedupeKey: 'k6lbw-loch-bild-groesser-machen',
    }),
  (rng) =>
    sort(rng, {
      question:
        'Vier gleich große Bäume stehen in verschiedenen Entfernungen vor derselben Lochkamera. Ordne die Bäume nach der Größe ihres Bildes, das kleinste Bild zuerst.',
      inOrder: ['Baum in 40 m Entfernung', 'Baum in 20 m Entfernung', 'Baum in 10 m Entfernung', 'Baum in 5 m Entfernung'],
      explanation:
        'Bei gleicher Kamera gilt B = G · b / g: Je größer die Entfernung g, desto kleiner das Bild. Der Baum bei 40 m hat das kleinste, der bei 5 m das größte Bild. Das Bild des 5-m-Baums ist achtmal so hoch wie das des 40-m-Baums.',
      fachwissen:
        'Bei einer Lochkamera mit fester Bildweite b ist die Bildgröße umgekehrt proportional zur Gegenstandsweite g. Halbiert man g, verdoppelt sich das Bild. Zwischen 40 m und 5 m liegen drei Halbierungen, das Bild wächst um den Faktor 2 · 2 · 2 = 8.',
      dedupeKey: 'k6lbw-loch-baeume-bildgroesse-ordnen',
    }),
]

// ─── 3. Auge und Sehvorgang ─────────────────────────────────────────────────
// Parent: Netzhaut, Augenlinse, umgekehrtes Bild, Pupille und Helligkeit, Sehnerv,
// Lochkamera ↔ Auge, Sehvorgang-Reihenfolge.
// Neu: Iris/Hornhaut/Glaskörper, Stäbchen/Zapfen, Dunkeladaptation, blinder Fleck,
// Kurzsichtigkeit, zwei Augen, Kamera-Vergleich, Netzhautbild berechnen, Tieraugen.
// Bildaufgaben: Commons-Zeichnung ohne Beschriftung (Querschnitt durch das Auge).

/**
 * Augenquerschnitt, unbeschriftet. Das Original (907 x 649 px) wurde nur durch weiße
 * Ränder auf 1400 x 760 px erweitert, damit die Drop-Felder neben dem Auge liegen.
 * Slot-Positionen in Prozent der erweiterten Fläche; Leader-Spitzen (targetX/targetY)
 * liegen auf der jeweiligen Struktur.
 */
const AUGE_BILD = {
  imageSrc: '/physik/auge-querschnitt.jpg',
  imageAlt: 'Querschnitt durch ein Auge mit einem Lichtstrahl, ohne Beschriftung',
  attribution:
    'Chris Sullivan: Eye anatomy drawing that is unlabeled for teaching, Wikimedia Commons, ' +
    'CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Eye_anatomy_drawing_that_is_unlabeled_for_teaching.jpg ' +
    '(weiße Ränder ergänzt, sonst unverändert; Bearbeitung ebenfalls unter CC BY-SA 4.0)',
  slots: {
    hornhaut: { id: 'hornhaut', x: 11, y: 47, targetX: 30.1, targetY: 47.4 },
    iris: { id: 'iris', x: 11, y: 20, targetX: 39.6, targetY: 38.2 },
    pupille: { id: 'pupille', x: 11, y: 74, targetX: 40.2, targetY: 50.5 },
    linse: { id: 'linse', x: 50, y: 8, targetX: 47.1, targetY: 44.1 },
    glaskoerper: { id: 'glaskoerper', x: 89, y: 46, targetX: 58.6, targetY: 40.8 },
    netzhaut: { id: 'netzhaut', x: 89, y: 20, targetX: 55.0, targetY: 27.9 },
    sehnerv: { id: 'sehnerv', x: 89, y: 74, targetX: 76.4, targetY: 61.8 },
  },
} as const

type AugeTeil = keyof typeof AUGE_BILD.slots

const AUGE_NAMEN: Record<AugeTeil, string> = {
  hornhaut: 'Hornhaut',
  iris: 'Iris',
  pupille: 'Pupille',
  linse: 'Augenlinse',
  glaskoerper: 'Glaskörper',
  netzhaut: 'Netzhaut',
  sehnerv: 'Sehnerv',
}

/** Beschriftung des Augenquerschnitts mit einer Teilmenge der Strukturen. */
const augeBild = (
  rng: Rng,
  o: {
    parts: AugeTeil[]
    distractors: string[]
    question: string
    solution: string
    explanation: string
    fachwissen: string
    dedupeKey: string
  },
): Task =>
  imageLabelSlotsTask({
    question: o.question,
    imageSrc: AUGE_BILD.imageSrc,
    imageAlt: AUGE_BILD.imageAlt,
    attribution: AUGE_BILD.attribution,
    drawLeaders: true,
    instruction:
      'Ziehe jeden Namen in das Feld, dessen Linie auf den passenden Teil des Auges zeigt. Nicht alle Namen werden gebraucht.',
    items: [...o.parts.map((p) => ({ label: AUGE_NAMEN[p] })), ...o.distractors.map((label) => ({ label }))],
    slots: o.parts.map((p) => AUGE_BILD.slots[p]),
    correctSlots: o.parts.map((_, i) => i),
    solution: o.solution,
    explanation: o.explanation,
    fachwissen: fw(o.fachwissen),
    dedupeKey: o.dedupeKey,
    rng,
  })

const augeBank: Array<(rng: Rng) => Task> = [
  (rng) =>
    mc(rng, {
      question: 'Welcher Teil des Auges liegt direkt hinter der durchsichtigen Hornhaut und bestimmt die Augenfarbe?',
      correct: 'die Regenbogenhaut (Iris)',
      wrong: ['die Netzhaut', 'der Glaskörper', 'die Augenlinse'],
      explanation:
        'Hinter der Hornhaut liegt die Iris, ein farbiger Muskelring mit der Pupille als Loch in der Mitte. Die Netzhaut ist die lichtempfindliche Schicht im Augenhintergrund, der Glaskörper füllt das Augeninnere aus, und die Linse sitzt hinter der Iris.',
      fachwissen:
        'Die Hornhaut ist die durchsichtige Vorderwand des Auges und bricht das Licht schon stark. Dahinter liegt die farbige Iris. Sie verengt oder erweitert die Pupille und regelt so, wie viel Licht ins Auge fällt.',
      dedupeKey: 'k6lbw-auge-iris-augenfarbe',
    }),
  (rng) =>
    mc(rng, {
      question: 'Nachts sehen wir kaum Farben, sondern nur Hell und Dunkel. Wie lässt sich das erklären?',
      correct: 'Bei wenig Licht sind nur die Stäbchen aktiv, die nicht zwischen Farben unterscheiden.',
      wrong: [
        'Nachts entstehen auf der Netzhaut gar keine Bilder.',
        'Die Pupille filtert nachts alle Farben heraus.',
        'Die Zapfen verwandeln die Farben nachts in Grautöne um und geben sie an die Stäbchen weiter.',
      ],
      explanation:
        'Die Netzhaut enthält zwei Arten von Lichtsinneszellen. Die Stäbchen sind sehr lichtempfindlich, erkennen aber nur Helligkeit. Die Zapfen unterscheiden Farben, brauchen jedoch viel Licht und arbeiten daher in der Dämmerung kaum.',
      fachwissen:
        'Auf der Netzhaut liegen zwei Arten von Lichtsinneszellen, Stäbchen und Zapfen. Stäbchen sprechen auch auf sehr schwaches Licht an, liefern aber nur Hell-Dunkel-Eindrücke. Zapfen ermöglichen das Farbensehen bei hellem Licht.',
      dedupeKey: 'k6lbw-auge-staebchen-zapfen-nacht',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Du gehst aus einer hellen Küche in einen dunklen Keller und siehst zuerst fast nichts. Nach einigen Minuten erkennst du Umrisse. Was ist im Auge geschehen?',
      correct: 'Die Pupille hat sich geweitet und die Netzhaut ist empfindlicher geworden.',
      wrong: [
        'Im Keller ist es von selbst heller geworden.',
        'Die Hornhaut sendet jetzt selbst Licht aus.',
        'Die Augenlinse ist dicker geworden und hat dadurch die Helligkeit erhöht.',
      ],
      explanation:
        'Das Auge passt sich in zwei Schritten an: Die Pupille wird innerhalb von Sekunden weiter, danach steigt über Minuten die Empfindlichkeit der Netzhaut. Die vollständige Dunkeladaptation dauert etwa eine halbe Stunde.',
      fachwissen:
        'Die Anpassung des Auges an Dunkelheit nennt man Dunkeladaptation. Sie dauert bis zu etwa 30 Minuten. Ein kurzer Blick in helles Licht, etwa in eine Taschenlampe, macht sie sofort wieder zunichte.',
      dedupeKey: 'k6lbw-auge-dunkeladaptation-keller',
    }),
  (rng) =>
    mc(rng, {
      question:
        'An der Stelle, an der der Sehnerv die Netzhaut verlässt, gibt es keine Lichtsinneszellen. Welche Folge hat das für das Sehen?',
      correct: 'Fällt ein Bild genau auf diese Stelle, wird es nicht wahrgenommen (blinder Fleck).',
      wrong: [
        'An dieser Stelle ist das Bild besonders scharf.',
        'An dieser Stelle sieht man nur Schwarz-Weiß.',
        'An dieser Stelle sieht man doppelt so viele Farben.',
      ],
      explanation:
        'Ohne Lichtsinneszellen kann kein Signal entstehen. Man bemerkt den blinden Fleck im Alltag nicht, weil das zweite Auge die Lücke ausgleicht und das Gehirn die Umgebung ergänzt. Mit einem Auge und einem Testbild kann man ihn aber nachweisen.',
      fachwissen:
        'Dort, wo die Nervenfasern der Netzhaut gebündelt als Sehnerv das Auge verlassen, liegt der blinde Fleck. Er enthält keine Stäbchen oder Zapfen. Im Alltag stört er nicht, weil sich die Blickfelder beider Augen überlappen.',
      dedupeKey: 'k6lbw-auge-blinder-fleck',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Bei Kurzsichtigkeit ist der Augapfel oft zu lang. Wo entsteht dann das scharfe Bild eines weit entfernten Baumes?',
      correct: 'vor der Netzhaut',
      wrong: ['hinter der Netzhaut', 'genau auf der Netzhaut', 'auf der Hornhaut'],
      explanation:
        'Ist der Augapfel zu lang, treffen sich die Lichtstrahlen schon vor der Netzhaut. Auf der Netzhaut selbst ist das Bild dann unscharf. Ein Gegenstand in der Nähe wird dagegen scharf gesehen, daher der Name Kurzsichtigkeit.',
      fachwissen:
        'Normalsichtige Augen bilden entfernte Gegenstände genau auf der Netzhaut ab. Bei Kurzsichtigkeit liegt das scharfe Bild entfernter Gegenstände vor der Netzhaut, bei Weitsichtigkeit läge es dahinter. Eine passende Brille gleicht den Unterschied aus.',
      dedupeKey: 'k6lbw-auge-kurzsichtig-bildort',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Ordne jedem Teil des Auges seine Aufgabe zu.',
      pairs: [
        ['Hornhaut', 'durchsichtige Vorderwand, die das Auge schützt und das Licht schon stark bündelt'],
        ['Iris', 'farbiger Muskelring, der die Größe der Pupille einstellt'],
        ['Glaskörper', 'durchsichtige Gallertmasse, die den Augapfel ausfüllt und in Form hält'],
        ['Zapfen', 'Lichtsinneszellen für das Farbensehen bei hellem Licht'],
        ['Stäbchen', 'Lichtsinneszellen für das Hell-Dunkel-Sehen bei wenig Licht'],
      ],
      explanation:
        'Das Licht tritt durch Hornhaut, Pupille und Linse ein und durchquert den Glaskörper. Auf der Netzhaut sitzen Stäbchen und Zapfen. Die Iris sorgt dafür, dass weder zu viel noch zu wenig Licht ankommt.',
      fachwissen:
        'Der Augapfel besteht aus lichtdurchlässigen Teilen (Hornhaut, Linse, Glaskörper), die das Licht auf die Netzhaut lenken, und aus Bauteilen, die die Lichtmenge regeln, wie der Iris. Die Sinneszellen der Netzhaut wandeln Licht in Nervensignale um.',
      dedupeKey: 'k6lbw-auge-teile-aufgaben',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Hält man ein Auge zu, trifft man mit einem Finger die Spitze eines Stiftes viel schlechter. Wie kommt das?',
      correct:
        'Mit zwei Augen sieht man den Gegenstand aus leicht verschiedenen Richtungen; das Gehirn gewinnt daraus den Eindruck der Entfernung.',
      wrong: [
        'Mit einem Auge kommt nur halb so viel Licht in den Kopf.',
        'Die Netzhaut eines einzelnen Auges ist zu klein für das Abschätzen von Entfernungen.',
        'Das zugehaltene Auge schickt störende Signale an das Gehirn.',
      ],
      explanation:
        'Die Augen sitzen etwa 6 cm auseinander. Dadurch sind die beiden Netzhautbilder leicht verschieden, und das Gehirn berechnet daraus die Entfernung (räumliches Sehen). Mit einem Auge fehlt dieser Unterschied.',
      fachwissen:
        'Räumliches Sehen entsteht, weil beide Augen den Gegenstand aus etwas anderen Richtungen sehen. Das Gehirn vergleicht die zwei Bilder und schätzt die Entfernung. Für nahe Gegenstände funktioniert das besonders gut, für sehr ferne kaum.',
      dedupeKey: 'k6lbw-auge-zwei-augen-raeumlich',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Welche Teile einer Kamera entsprechen welchen Teilen des Auges?',
      pairs: [
        ['Sensor (oder Film)', 'Netzhaut'],
        ['Blende', 'Iris mit Pupille'],
        ['Objektiv', 'Augenlinse mit Hornhaut'],
        ['Bildverarbeitung im Gerät', 'Gehirn'],
      ],
      explanation:
        'Kamera und Auge arbeiten ähnlich: Das Objektiv bzw. die Augenlinse bündelt das Licht, die Blende bzw. die Iris regelt die Lichtmenge, und Sensor bzw. Netzhaut fangen das Bild auf. Die Auswertung übernimmt in der Kamera ein Prozessor, im Körper das Gehirn.',
      fachwissen:
        'Das Auge lässt sich mit einer Kamera vergleichen, besitzt aber zusätzlich eine Selbstregelung. Es stellt die Pupille automatisch auf die Helligkeit ein und verändert die Wölbung der Linse, um verschieden weit entfernte Gegenstände scharf abzubilden.',
      dedupeKey: 'k6lbw-auge-kamera-vergleich',
    }),
  () =>
    val({
      question:
        'Ein 10 m hoher Baum steht 50 m vor dir. Der Abstand zwischen Augenlinse und Netzhaut beträgt etwa 17 mm. Wie hoch ist das Bild des Baums auf der Netzhaut?',
      value: 3.4,
      unit: 'mm',
      eps: 0.05,
      solution: '3,4 mm',
      explanation:
        'Es gilt B/G = b/g. Mit G = 10 m = 10 000 mm und g = 50 m = 50 000 mm ist B = 10 000 mm · 17 mm / 50 000 mm = 3,4 mm. Das Netzhautbild ist also winzig und steht auf dem Kopf.',
      fachwissen:
        'Das Auge erzeugt auf der Netzhaut ein verkleinertes, umgekehrtes Bild. Für die Größe des Netzhautbildes gilt näherungsweise dieselbe Beziehung wie bei der Lochkamera: B/G = b/g, mit der Bildweite b ≈ 17 mm. Je weiter ein Gegenstand entfernt ist, desto kleiner wird sein Netzhautbild.',
      dedupeKey: 'k6lbw-auge-netzhautbild-baum',
    }),
  () =>
    val({
      question:
        'Eine 1,80 m große Person steht 6 m von dir entfernt. Die Bildweite im Auge beträgt etwa 17 mm. Wie groß ist ihr Bild auf der Netzhaut?',
      value: 5.1,
      unit: 'mm',
      eps: 0.05,
      solution: '5,1 mm',
      explanation:
        'B = G · b / g = 1800 mm · 17 mm / 6000 mm = 5,1 mm. Dabei wurden G = 1,80 m = 1800 mm und g = 6 m = 6000 mm in mm umgerechnet.',
      fachwissen:
        'Mit B = G · b / g lässt sich die Größe von Netzhautbildern abschätzen. Rückt die Person auf die halbe Entfernung heran, verdoppelt sich das Netzhautbild. Das Gehirn schließt aus der Bildgröße und anderen Hinweisen auf die Entfernung.',
      dedupeKey: 'k6lbw-auge-netzhautbild-person',
    }),
  () =>
    tagged(
      rayDiagramTask({
        question:
          'Modell eines Auges: Die Augenlinse wirkt wie eine Sammellinse mit der Brennweite 2 cm (1 Kästchen = 1 cm). Ein Gegenstand (Pfeil) steht 6 cm vor der Linse. Markiere die Stelle, an der das scharfe Bild der Pfeilspitze entsteht, also dort, wo bei einem normalsichtigen Auge die Netzhaut liegt.',
        element: 'convexLens',
        mode: 'image',
        objectDistance: 6,
        objectHeight: 2,
        focalLength: 2,
        solution: 'Das scharfe Bild liegt 3 Kästchen hinter der Linse, 1 Kästchen unter der Achse, auf dem Kopf stehend.',
        explanation:
          'Das Bild liegt 3 Kästchen hinter der Linse und steht auf dem Kopf. Bei einem normalsichtigen Auge muss die Netzhaut genau dort liegen. Ist der Augapfel länger, liegt das Bild vor der Netzhaut und das Bild auf der Netzhaut ist unscharf.',
      }),
      'k6lbw-auge-modell-bildort',
      'Die Augenlinse bündelt das Licht wie eine Sammellinse und erzeugt ein umgekehrtes, verkleinertes Bild. Es ist nur dann scharf, wenn es genau auf der Netzhaut entsteht. Passt der Abstand zwischen Linse und Netzhaut nicht, spricht man von einem Sehfehler.',
    ),
  (rng) =>
    sort(rng, {
      question: 'Ordne die Situationen nach der Pupillengröße, die kleinste Pupille zuerst.',
      inOrder: ['grelle Mittagssonne am Strand', 'Leseecke im Wohnzimmer', 'Dämmerung im Wald', 'sternenklare Nacht ohne Lampen'],
      explanation:
        'Je weniger Licht vorhanden ist, desto weiter öffnet sich die Pupille. Bei Sonnenschein ist sie nur etwa 2 mm weit, im Zimmer etwa 3 bis 4 mm, in der Dämmerung etwa 5 bis 6 mm und in einer dunklen Nacht bis zu etwa 8 mm.',
      fachwissen:
        'Die Pupille passt sich der Helligkeit an: Bei viel Licht verengt die Iris sie, bei wenig Licht erweitert sie sich. Der Durchmesser schwankt zwischen etwa 2 mm und 8 mm. Dadurch bleibt die Lichtmenge auf der Netzhaut in einem günstigen Bereich.',
      dedupeKey: 'k6lbw-auge-pupillengroesse-ordnen',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Katzen sehen in der Dämmerung besser als Menschen, und ihre Augen leuchten im Scheinwerferlicht. Was ist der Grund?',
      correct:
        'Hinter ihrer Netzhaut liegt eine spiegelnde Schicht, die Licht zurückwirft, sodass die Sinneszellen es ein zweites Mal nutzen können.',
      wrong: [
        'Katzenaugen senden in der Dämmerung selbst Licht aus.',
        'Katzen haben keine Pupille und lassen immer das gesamte Licht ein.',
        'Die Linse einer Katze vergrößert Gegenstände stark.',
      ],
      explanation:
        'Das zurückgeworfene Licht durchquert die Netzhaut noch einmal, wodurch auch schwaches Licht besser genutzt wird. Im Scheinwerferlicht wird dieses Licht zum Fahrer zurückgeworfen, die Augen leuchten, ohne selbst Lichtquellen zu sein.',
      fachwissen:
        'Katzen besitzen hinter der Netzhaut eine Reflexschicht, das Tapetum lucidum. Sie wirft Licht auf die Netzhaut zurück und verbessert das Sehen bei wenig Licht. Das Leuchten der Augen im Dunkeln ist reflektiertes Licht.',
      dedupeKey: 'k6lbw-auge-katze-daemmerung',
    }),
  () =>
    multi({
      question: 'Welche Aussagen zu Kurz- und Weitsichtigkeit sind richtig? (mehrere möglich)',
      correct: [
        'Bei Kurzsichtigkeit liegt das scharfe Bild weit entfernter Gegenstände vor der Netzhaut.',
        'Bei Weitsichtigkeit läge das scharfe Bild naher Gegenstände hinter der Netzhaut.',
        'Beide Sehfehler entstehen, weil Augenlänge und Brechkraft nicht zusammenpassen.',
      ],
      wrong: [
        'Kurzsichtige sehen nahe Gegenstände immer unscharf.',
        'Bei beiden Sehfehlern ist die Netzhaut beschädigt.',
      ],
      explanation:
        'Kurzsichtige sehen nahe Dinge gut, ferne verschwommen, weil das Bild vor der Netzhaut entsteht. Bei Weitsichtigkeit liegt es zu weit hinten. Die Netzhaut ist dabei nicht defekt, sondern Augenlänge und Brechkraft sind nur nicht aufeinander abgestimmt.',
      fachwissen:
        'Damit ein scharfes Bild auf die Netzhaut fällt, müssen die Länge des Augapfels und die Brechkraft von Hornhaut und Linse zusammenpassen. Ist das nicht so, spricht man von Kurz- oder Weitsichtigkeit. Brillen und Kontaktlinsen gleichen das aus.',
      dedupeKey: 'k6lbw-auge-sehfehler-aussagen',
    }),
  (rng) =>
    augeBild(rng, {
      parts: ['hornhaut', 'linse', 'netzhaut', 'sehnerv'],
      distractors: ['Lederhaut', 'Aderhaut'],
      question:
        'Die Zeichnung zeigt einen Schnitt durch ein Auge. Das Licht tritt von links ein. Beschrifte vier Teile des Auges.',
      solution: 'Hornhaut, Augenlinse, Netzhaut, Sehnerv',
      explanation:
        'Die gewölbte, durchsichtige Vorderwand ist die Hornhaut, dahinter sitzt die Augenlinse. Das Bild entsteht auf der Netzhaut an der Rückwand, und der Sehnerv führt ihre Signale als Bündel aus dem Augapfel hinaus. Lederhaut und Aderhaut sind weitere Hüllen des Augapfels, die hier nicht markiert sind.',
      fachwissen:
        'Das Licht durchläuft im Auge der Reihe nach Hornhaut, Pupille, Augenlinse und Glaskörper und trifft dann auf die Netzhaut. Dort entsteht das scharfe, umgekehrte Bild, dessen Signale der Sehnerv zum Gehirn leitet.',
      dedupeKey: 'k6lbw-auge-bild-lichtweg',
    }),
  (rng) =>
    augeBild(rng, {
      parts: ['iris', 'pupille', 'linse', 'glaskoerper'],
      distractors: ['Augenlid', 'Lederhaut', 'Bindehaut'],
      question:
        'An diesem Augenschnitt sind vier Stellen markiert, die für Lichtmenge und Bündelung wichtig sind. Ordne die Namen zu.',
      solution: 'Iris, Pupille, Augenlinse, Glaskörper',
      explanation:
        'Der farbige Ring ist die Iris. Das Loch in ihrer Mitte, durch das der Lichtstrahl fällt, ist die Pupille. Dahinter bündelt die Augenlinse das Licht, und der große durchsichtige Raum bis zur Rückwand ist vom Glaskörper ausgefüllt.',
      fachwissen:
        'Die Iris verändert die Größe der Pupille und regelt so, wie viel Licht ins Auge gelangt. Die Augenlinse bündelt das Licht auf der Netzhaut, und der Glaskörper hält den Augapfel in Form, ohne das Licht zu stören.',
      dedupeKey: 'k6lbw-auge-bild-blende',
    }),
  (rng) =>
    augeBild(rng, {
      parts: ['hornhaut', 'iris', 'pupille', 'linse', 'glaskoerper', 'netzhaut', 'sehnerv'],
      distractors: ['Aderhaut', 'Tränendrüse'],
      question:
        'Benenne alle sieben markierten Teile des Auges auf der Zeichnung. Zwei Namen bleiben übrig.',
      solution: 'Hornhaut, Iris, Pupille, Augenlinse, Glaskörper, Netzhaut, Sehnerv',
      explanation:
        'Vorn liegen Hornhaut, Iris mit Pupille und Augenlinse. Das Augeninnere füllt der Glaskörper, an der Rückwand liegt die Netzhaut, und der Sehnerv verlässt das Auge nach hinten. Aderhaut und Tränendrüse gehören nicht zu den markierten Stellen.',
      fachwissen:
        'Das Auge ähnelt einer Kamera: Hornhaut und Augenlinse bündeln das Licht, die Iris regelt mit der Pupille die Lichtmenge, die Netzhaut fängt das Bild auf. Der Glaskörper füllt den Raum dazwischen, der Sehnerv leitet die Signale ans Gehirn.',
      dedupeKey: 'k6lbw-auge-bild-alle',
    }),
]

// ─── 4. Wärmedämmung ────────────────────────────────────────────────────────
// Parent: Luftschicht/Dämmstoff, Poren, Wärmebrücke, Verglasung, Außenwand, ruhende Luft,
// Dachfenster, Metallbrücke, Maßnahmen (Multi).
// Neu: Daunen, Thermoskanne, Rettungsfolie, Zwiebelprinzip, Heizwärmeverluste im Haus,
// Lüften, Rohrdämmung, Sommerhitze, Wandaufbau.

const daemmungBank: Array<(rng: Rng) => Task> = [
  (rng) =>
    mc(rng, {
      question:
        'Eine Daunenjacke wärmt gut, solange sie aufgeplustert ist, und deutlich schlechter, wenn sie platt zusammengedrückt wird. Warum?',
      correct: 'Zwischen den lockeren Federn ist viel ruhende Luft eingeschlossen, die Wärme schlecht leitet.',
      wrong: [
        'Die Federn erzeugen beim Plustern Wärme.',
        'Lockere Federn leiten die Körperwärme besser nach außen.',
        'Beim Zusammendrücken wird die Körperwärme in der Jacke gespeichert und geht verloren.',
      ],
      explanation:
        'Nicht die Federn selbst, sondern die Luft zwischen ihnen dämmt. Wird die Jacke zusammengedrückt, entweicht ein Großteil der Luft und die dämmende Schicht wird dünn. Dann fließt die Körperwärme schneller nach außen.',
      fachwissen:
        'Ruhende Luft ist ein sehr schlechter Wärmeleiter. Dämmende Materialien wie Daunen, Wolle oder Schaumstoff schließen viel Luft in kleinen Räumen ein, in der sie nicht strömen kann. Je mehr Luft eingeschlossen ist, desto besser dämmt das Material.',
      dedupeKey: 'k6lbw-daemmung-daunenjacke',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Zwischen den Doppelwänden einer Thermoskanne befindet sich fast keine Luft. Warum hilft das, den Tee lange heiß zu halten?',
      correct: 'Wo kaum Luft ist, kann Wärme kaum geleitet oder mit der Luft weitergetragen werden.',
      wrong: [
        'Das Vakuum erzeugt Kälte, die den Tee langsam abkühlt.',
        'Das Vakuum zieht die Wärme zurück in den Tee.',
        'Ohne Luft kann kein Licht durch die Kannenwand gelangen.',
      ],
      explanation:
        'Wärme wird durch Teilchen weitergegeben. Im fast leeren Zwischenraum gibt es kaum Teilchen, die die Wärme von der inneren zur äußeren Wand tragen könnten. Dazu kommt eine verspiegelte Oberfläche, die Wärmestrahlung zurückwirft.',
      fachwissen:
        'Wärme wird durch Leitung, durch Strömung und durch Strahlung übertragen. In einem Vakuum fallen Leitung und Strömung weg. Die Spiegelschicht der Thermoskanne wirft zusätzlich Wärmestrahlung zurück, sodass der Tee seine Wärme lange behält.',
      dedupeKey: 'k6lbw-daemmung-thermoskanne-vakuum',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Nach einem Unfall oder Marathon bekommen Menschen eine dünne, glänzende Rettungsfolie umgelegt. Wie schützt sie vor Auskühlen?',
      correct: 'Die glänzende Folie wirft Wärmestrahlung des Körpers zum Körper zurück.',
      wrong: [
        'Die Folie erzeugt selbst Wärme.',
        'Die Folie leitet die Körperwärme besonders gut ab.',
        'Die Folie pumpt kalte Luft von der Haut weg.',
      ],
      explanation:
        'Der Körper gibt Wärme auch als Strahlung ab. Die metallisch glänzende Folie wirft einen großen Teil davon zurück, außerdem hält sie den Wind ab. Sie ist so dünn und leicht, dass sie in einem Erste-Hilfe-Set Platz findet.',
      fachwissen:
        'Jeder warme Körper gibt Wärme auch als Strahlung ab. Blanke, glänzende Metalloberflächen werfen Wärmestrahlung zurück, statt sie durchzulassen oder zu verschlucken. Rettungsfolien nutzen das, ohne selbst zu heizen.',
      dedupeKey: 'k6lbw-daemmung-rettungsfolie',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Welches Dämmprinzip steckt in welchem Alltagsgegenstand?',
      pairs: [
        ['Doppelverglasung', 'eingeschlossene Luft oder Gas zwischen den Scheiben'],
        ['Wollpullover', 'viel ruhende Luft zwischen den Wollfasern'],
        ['Thermoskanne', 'fast luftleerer Zwischenraum und verspiegelte Wände'],
        ['Iglu aus Schneeblöcken', 'Schnee mit vielen Lufteinschlüssen schützt vor Kälte'],
      ],
      explanation:
        'In allen Fällen wird der Wärmefluss verringert, weil Luft oder Vakuum Wärme schlecht weiterleiten. Beim Fenster und beim Pullover sind es kleine Lufträume, bei der Thermoskanne fast keine Teilchen, und der Neuschnee im Iglu besteht zum großen Teil aus Luft.',
      fachwissen:
        'Gute Wärmedämmung nutzt Lufteinschlüsse oder Vakuum. Je kleiner die Luftkammern sind, desto weniger kann die Luft darin zirkulieren und Wärme transportieren. Auch lockerer Schnee dämmt aus diesem Grund recht gut.',
      dedupeKey: 'k6lbw-daemmung-alltag-prinzipien',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Bei Frost ist es besser, mehrere dünne Kleidungsschichten übereinander zu tragen als einen einzigen dicken Pullover. Warum?',
      correct: 'Zwischen den Schichten bleibt zusätzliche ruhende Luft eingeschlossen.',
      wrong: [
        'Dünne Stoffe erzeugen durch Reibung Wärme.',
        'Dünne Schichten leiten die Körperwärme schneller nach innen zurück.',
        'Mehrere Schichten sind schwerer und halten deshalb die Kälte ab.',
      ],
      explanation:
        'Jede Schicht schließt in sich und zwischen den Lagen Luft ein. So entstehen mehrere dämmende Luftpolster hintereinander. Außerdem kann man einzelne Schichten ausziehen, wenn einem zu warm wird.',
      fachwissen:
        'Das Zwiebelprinzip nutzt, dass ruhende Luft zwischen den Kleidungsschichten dämmt. Eng anliegende Kleidung hat weniger Luft als lockere, mehrlagige Kleidung. Zu eng gepresste Schichten dämmen schlechter, weil die Luftpolster zusammengedrückt werden.',
      dedupeKey: 'k6lbw-daemmung-zwiebelprinzip',
    }),
  () =>
    val({
      question:
        'Im Wohnzimmer sind es 21 °C, draußen herrschen −4 °C. Wie groß ist der Temperaturunterschied zwischen innen und außen?',
      value: 25,
      unit: '°C',
      solution: '25 °C',
      explanation: '21 °C − (−4 °C) = 21 °C + 4 °C = 25 °C. Der Unterschied beträgt 25 Grad Celsius.',
      fachwissen:
        'Je größer der Temperaturunterschied zwischen innen und außen ist, desto mehr Wärme fließt durch eine ungedämmte Wand nach außen. Den Unterschied berechnet man als Differenz der beiden Temperaturen, bei negativen Werten wird aus dem Minus ein Plus.',
      dedupeKey: 'k6lbw-daemmung-temperaturunterschied',
    }),
  () =>
    val({
      question:
        'Über das Dach eines Hauses gehen im Jahr 4 500 kWh Heizwärme verloren. Nach der Dämmung ist es nur noch ein Drittel davon. Wie viele kWh werden im Jahr gespart?',
      value: 3000,
      unit: 'kWh',
      solution: '3000 kWh',
      explanation:
        'Ein Drittel von 4 500 kWh ist 4 500 kWh : 3 = 1 500 kWh. Gespart werden 4 500 kWh − 1 500 kWh = 3 000 kWh.',
      fachwissen:
        'Die Heizwärme misst man in Kilowattstunden (kWh). Dämmung verringert die Wärmeverluste, ohne dass die Räume kälter werden, und spart so Heizenergie. Ein Dach verliert in ungedämmten Häusern oft ein Fünftel bis ein Viertel der gesamten Heizwärme.',
      dedupeKey: 'k6lbw-daemmung-dachsanierung-ersparnis',
    }),
  () =>
    tagged(
      meterReadTask({
        question:
          'Der Tee in einer Thermoskanne hat zu Beginn 90 °C. Nach 6 Stunden ist er um 14 Grad Celsius abgekühlt. Stelle am Thermometer die Temperatur nach 6 Stunden ein.',
        instrument: 'thermometer',
        mode: 'set',
        min: 0,
        max: 100,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: 76,
        solution: '76 °C',
        explanation: '90 °C − 14 °C = 76 °C. Die Thermoskanne hält den Tee auch nach 6 Stunden noch fast so heiß wie am Anfang.',
      }),
      'k6lbw-daemmung-thermoskanne-einstellen',
      'Eine gute Thermoskanne verliert in Stunden nur wenige Grad. Die Temperaturabnahme ist der Unterschied zwischen Anfangs- und Endtemperatur. Am Thermometer endet die Flüssigkeitssäule bei der Endtemperatur.',
    ),
  () =>
    tagged(
      meterReadTask({
        question:
          'Im Winter misst Jan mit einem Thermometer die Temperatur an der Innenseite einer ungedämmten Außenwand. Die Raumluft hat 21 °C. Welche Wandtemperatur zeigt das Thermometer?',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 40,
        majorStep: 5,
        minorStep: 1,
        unit: '°C',
        value: 15,
        solution: '15 °C',
        explanation:
          'Das Thermometer zeigt 15 °C. Die Wand ist damit 6 °C kälter als die Raumluft, weil Wärme durch die ungedämmte Wand nach außen fließt. Bei einer gedämmten Wand wäre der Unterschied kleiner.',
      }),
      'k6lbw-daemmung-wandtemperatur-ablesen',
      'Eine ungedämmte Außenwand leitet Wärme nach außen und ist innen deutlich kälter als die Raumluft. Eine gute Dämmung hält die Wandoberfläche im Raum warm und verhindert Zugluft und Feuchte.',
    ),
  () =>
    tagged(
      meterReadTask({
        question:
          'Nach einer Dämmung misst Jan wieder die Temperatur an der Innenseite derselben Außenwand. Die Raumluft hat wie vorher 21 °C. Welche Wandtemperatur zeigt das Thermometer jetzt?',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 40,
        majorStep: 5,
        minorStep: 1,
        unit: '°C',
        value: 20,
        solution: '20 °C',
        explanation:
          'Das Thermometer zeigt 20 °C. Die Wand ist nur noch 1 °C kälter als die Raumluft. Vorher waren es 15 °C, die Dämmung hat die Wand innen also deutlich wärmer gemacht.',
      }),
      'k6lbw-daemmung-wandtemperatur-saniert',
      'Eine Dämmschicht verringert den Wärmefluss nach außen. Dadurch bleibt die Innenseite der Wand fast so warm wie die Raumluft. Das spart Heizenergie und verhindert kalte Wände.',
    ),
  (rng) =>
    mc(rng, {
      question:
        'Im Winter sollte man lieber mehrmals kurz stoßlüften, als ein Fenster dauerhaft gekippt zu lassen. Wieso ist das günstiger?',
      correct:
        'Beim Stoßlüften tauscht sich die Luft rasch aus, während Wände und Möbel warm bleiben; ein gekipptes Fenster kühlt den Raum dauerhaft aus.',
      wrong: [
        'Gekippte Fenster lassen zwar Kälte herein, aber keine Wärme hinaus.',
        'Stoßlüften erwärmt die Zimmerluft durch die kalte Außenluft.',
        'Gekippte Fenster dämmen besser, weil die Luft im Spalt ruhig steht.',
      ],
      explanation:
        'Bei einem dauerhaft gekippten Fenster strömt ständig Wärme nach außen, und die Wand rund um das Fenster kühlt aus. Beim Stoßlüften wird nur die Luft ausgetauscht; die Wärme steckt zum großen Teil in Wänden und Möbeln und bleibt im Raum.',
      fachwissen:
        'Die warme Raumluft enthält nur wenig Wärme im Vergleich zu Wänden, Boden und Möbeln. Beim Stoßlüften wird die Luft schnell ausgetauscht, die Gegenstände im Raum kühlen kaum ab. Dauerhaft gekippte Fenster senken dagegen die Wandtemperatur und erhöhen den Heizbedarf.',
      dedupeKey: 'k6lbw-daemmung-stosslueften',
    }),
  () =>
    multi({
      question: 'Welche Beispiele nutzen eingeschlossene Luft als Wärmedämmung? (mehrere möglich)',
      correct: ['Schlafsack mit Daunenfüllung', 'Fenster mit Doppelverglasung', 'Mütze aus grob gestrickter Wolle'],
      wrong: ['Kochtopf aus Kupfer', 'Heizkörper aus Stahl', 'Trinkflasche aus blankem Aluminium'],
      explanation:
        'Daunen, Doppelglas und Strickwolle schließen Luft ein und bremsen den Wärmefluss. Kupfer, Stahl und Aluminium sind Metalle, die Wärme gut leiten; Töpfe und Heizkörper sollen Wärme sogar gut weitergeben.',
      fachwissen:
        'Metalle leiten Wärme sehr gut, deshalb dämmen sie nicht. Stoffe mit vielen kleinen Lufträumen wie Daunen, Wolle oder Schaumstoff leiten Wärme schlecht. Töpfe und Heizkörper werden aus Metall gebaut, weil sie Wärme schnell weitergeben sollen.',
      dedupeKey: 'k6lbw-daemmung-luft-beispiele',
    }),
  (rng) =>
    sort(rng, {
      question: 'Ordne den Aufbau einer außen gedämmten Hauswand von außen nach innen.',
      inOrder: ['Außenputz', 'Dämmschicht', 'Mauerwerk', 'Innenputz'],
      explanation:
        'Bei einer außen gedämmten Wand sitzt der Außenputz als Schutz ganz außen. Darunter liegt die Dämmschicht, dann folgt das tragende Mauerwerk und innen der Innenputz. So bleibt das Mauerwerk warm und speichert Wärme.',
      fachwissen:
        'Eine Außendämmung schützt das tragende Mauerwerk vor der Kälte, es bleibt im Winter warm und kann Wärme speichern. Die Schichten einer Wand beschreibt man von außen nach innen. Der Putz außen schützt vor Regen, der Putz innen bildet die Wohnfläche.',
      dedupeKey: 'k6lbw-daemmung-wandaufbau-ordnen',
    }),
  (rng) =>
    mc(rng, {
      question: 'Warmwasserrohre im kalten Keller werden mit Schaumstoff ummantelt. Warum?',
      correct: 'So geht auf dem Weg zum Wasserhahn weniger Wärme an den kalten Keller verloren.',
      wrong: [
        'Damit das Wasser durch den Schaumstoff schneller fließt.',
        'Damit die Rohre Wärme besser an den Keller abgeben.',
        'Damit der Schaumstoff das Wasser zusätzlich erwärmt.',
      ],
      explanation:
        'Der Schaumstoff enthält viele kleine Luftbläschen und dämmt gut. Ohne Hülle würde das warme Wasser im Rohr seine Wärme an die kalte Umgebung abgeben und am Wasserhahn kühler ankommen. Mit Hülle spart man Energie.',
      fachwissen:
        'Warmes Wasser in einem Rohr gibt Wärme an die kältere Umgebung ab, am schnellsten durch das metallene Rohr. Eine Dämmhülle aus Schaumstoff verringert diesen Wärmefluss deutlich. Die Wärme bleibt im Wasser und muss nicht neu erzeugt werden.',
      dedupeKey: 'k6lbw-daemmung-rohrisolierung',
    }),
  (rng) =>
    mc(rng, {
      question: 'Ein gut gedämmtes Haus bleibt im Sommer oft angenehm kühl. Wie lässt sich das erklären?',
      correct: 'Die Dämmung bremst auch den Wärmefluss von außen nach innen.',
      wrong: [
        'Dämmstoffe erzeugen Kälte.',
        'Die Dämmung lässt Wärme schneller nach außen entweichen.',
        'Die Dämmschicht kühlt das Haus durch Verdunstung.',
      ],
      explanation:
        'Wärme fließt immer vom Wärmeren zum Kälteren. Im Winter fließt sie von innen nach außen, im Sommer von außen nach innen. Eine Dämmschicht erschwert den Wärmefluss in beide Richtungen.',
      fachwissen:
        'Dämmstoffe behindern den Wärmefluss und wirken daher in beide Richtungen. Im Winter halten sie die Wärme im Haus, im Sommer die Hitze draußen. Kälte „erzeugt“ ein Dämmstoff nicht; er verlangsamt nur den Temperaturausgleich.',
      dedupeKey: 'k6lbw-daemmung-sommerhitze',
    }),
  () => {
    const table = barChartTableSvg(
      'Wärmeverluste eines Hauses',
      'Weg',
      'kWh pro Jahr',
      ['Dach', 'Außenwände', 'Fenster', 'Keller', 'Lüftung'],
      [5000, 6000, 3000, 2000, 4000],
    )
    return barChartTask({
      question:
        'Ein ungedämmtes Haus verliert Heizwärme über die in der Tabelle genannten Wege. Stelle die Verluste als Säulendiagramm dar, die Höhe der Säulen gibt die Verluste in Tausend kWh pro Jahr an.',
      categories: ['Dach', 'Außenwände', 'Fenster', 'Keller', 'Lüftung'],
      data: [5, 6, 3, 2, 4],
      yMax: 8,
      step: 1,
      yLabel: 'Tausend kWh pro Jahr',
      visualContent: table,
      solution: 'Dach 5, Außenwände 6, Fenster 3, Keller 2, Lüftung 4 (jeweils Tausend kWh)',
      explanation:
        '5000 kWh sind 5 Tausend kWh, 6000 kWh sind 6 Tausend kWh und so weiter. Zusammen verliert das Haus 20 000 kWh im Jahr, am meisten über die Außenwände.',
      instruction:
        'Ziehe die Spitze jeder Säule auf die passende Höhe oder bewege eine ausgewählte Säule mit den Pfeiltasten.',
      dedupeKey: 'k6lbw-daemmung-verluste-ungedaemmt',
    })
  },
  () => {
    const table = barChartTableSvg(
      'Wärmeverluste nach der Sanierung',
      'Weg',
      'kWh pro Jahr',
      ['Dach', 'Außenwände', 'Fenster', 'Keller', 'Lüftung'],
      [1000, 2000, 1000, 1000, 3000],
    )
    return barChartTask({
      question:
        'Das Haus wurde saniert: Dach, Wände, Fenster und Keller sind gedämmt. Stelle die neuen Verluste aus der Tabelle als Säulendiagramm dar, die Höhe gibt Tausend kWh pro Jahr an.',
      categories: ['Dach', 'Außenwände', 'Fenster', 'Keller', 'Lüftung'],
      data: [1, 2, 1, 1, 3],
      yMax: 8,
      step: 1,
      yLabel: 'Tausend kWh pro Jahr',
      visualContent: table,
      solution: 'Dach 1, Außenwände 2, Fenster 1, Keller 1, Lüftung 3 (jeweils Tausend kWh)',
      explanation:
        'Nach der Sanierung gehen insgesamt nur noch 8000 kWh im Jahr verloren, vorher waren es 20 000 kWh. Jetzt ist die Lüftung der größte Verlustposten, weil sie nicht durch Dämmung verringert wird.',
      instruction:
        'Ziehe die Spitze jeder Säule auf die passende Höhe oder bewege eine ausgewählte Säule mit den Pfeiltasten.',
      dedupeKey: 'k6lbw-daemmung-verluste-saniert',
    })
  },
]

// ─── 5. Dämmstoffe vergleichen ──────────────────────────────────────────────
// Parent: bester Stoff, Mineralwolle, Metall, Styropor vs. Vollholz, ungeeignet, ruhende Luft,
// 10-cm-Schichten, Vergleichskriterium; Sortierung Metall<Vollholz<Styropor<Mineralwolle.
// Neu: Messreihen aus Becher-Versuchen, faire Versuchsplanung, Messwerte deuten,
// Naturdämmstoffe, Feuchtigkeit, Porengröße, Abkühlrate.

const daemmstoffBank: Array<(rng: Rng) => Task> = [
  () =>
    barChartTask({
      question:
        'Vier gleiche Becher enthalten je 200 ml Wasser mit 80 °C und sind unterschiedlich verpackt. In der Tabelle steht die Wassertemperatur nach 20 Minuten. Stelle für jeden Becher dar, um wie viel Grad Celsius das Wasser abgekühlt ist.',
      categories: ['ohne Hülle', 'Zeitung', 'Wolle', 'Styropor'],
      data: [30, 25, 15, 10],
      yMax: 35,
      step: 5,
      yLabel: 'Abkühlung in °C',
      visualContent: barChartTableSvg(
        'Temperatur nach 20 min',
        'Becher',
        'Wasser in °C',
        ['ohne Hülle', 'Zeitung', 'Wolle', 'Styropor'],
        [50, 55, 65, 70],
      ),
      solution: 'ohne Hülle 30 °C, Zeitung 25 °C, Wolle 15 °C, Styropor 10 °C',
      explanation:
        'Die Abkühlung ist Anfangstemperatur minus Endtemperatur: 80 − 50 = 30, 80 − 55 = 25, 80 − 65 = 15 und 80 − 70 = 10 (jeweils in °C). Am wenigsten kühlt der Becher mit Styropor ab, er dämmt also am besten.',
      instruction:
        'Ziehe die Spitze jeder Säule auf die passende Höhe oder bewege eine ausgewählte Säule mit den Pfeiltasten.',
      dedupeKey: 'k6lbw-daemmstoff-becher-abkuehlung',
    }),
  () =>
    barChartTask({
      question:
        'In vier gleichen Bechern liegen je 50 g Eis, die verschieden verpackt sind. Nach einer halben Stunde wurde gemessen, wie viel Eis noch übrig ist. Stelle für jeden Becher dar, wie viel Gramm Eis geschmolzen sind.',
      categories: ['ohne Hülle', 'Zeitung', 'Wolle', 'Styropor'],
      data: [40, 30, 15, 10],
      yMax: 45,
      step: 5,
      yLabel: 'geschmolzen in g',
      visualContent: barChartTableSvg(
        'Eisrest nach 30 min',
        'Becher',
        'Eisrest in g',
        ['ohne Hülle', 'Zeitung', 'Wolle', 'Styropor'],
        [10, 20, 35, 40],
      ),
      solution: 'ohne Hülle 40 g, Zeitung 30 g, Wolle 15 g, Styropor 10 g',
      explanation:
        'Geschmolzen ist die Anfangsmenge minus der Rest: 50 − 10 = 40, 50 − 20 = 30, 50 − 35 = 15 und 50 − 40 = 10 (jeweils in g). Je besser ein Stoff dämmt, desto weniger Eis schmilzt.',
      instruction:
        'Ziehe die Spitze jeder Säule auf die passende Höhe oder bewege eine ausgewählte Säule mit den Pfeiltasten.',
      dedupeKey: 'k6lbw-daemmstoff-eis-schmelzen',
    }),
  () =>
    multi({
      question:
        'Du willst mit Bechern und Heißwasser vergleichen, wie gut verschiedene Dämmstoffe sind. Was muss bei allen Bechern gleich sein, damit der Vergleich fair ist? (mehrere möglich)',
      correct: [
        'die Wassermenge',
        'die Anfangstemperatur des Wassers',
        'die Dicke der Dämmschicht',
        'die Zeit bis zur Messung',
      ],
      wrong: ['die Art des Dämmstoffs', 'die Farbe des Thermometers'],
      explanation:
        'Verändert werden darf nur das, was man untersuchen will: der Dämmstoff. Alles andere (Wassermenge, Anfangstemperatur, Dicke, Messzeit) muss gleich bleiben, sonst weiß man nicht, woran ein Unterschied liegt. Die Farbe des Thermometers hat keinen Einfluss.',
      fachwissen:
        'Bei einem fairen Versuch ändert man immer nur eine Größe und hält alle anderen konstant. Hier ist die untersuchte Größe die Art des Dämmstoffs. Wassermenge, Starttemperatur, Schichtdicke und Messzeit müssen daher gleich sein.',
      dedupeKey: 'k6lbw-daemmstoff-fairer-versuch',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Zwei Becher wurden mit je 80 °C heißem Wasser gefüllt und verschieden gedämmt. Nach 30 Minuten hat Becher A noch 62 °C, Becher B noch 71 °C. Welche Aussage ist richtig?',
      correct: 'Der Dämmstoff von Becher B ist besser, weil das Wasser dort weniger Wärme abgegeben hat.',
      wrong: [
        'Der Dämmstoff von Becher A ist besser, weil das Wasser dort stärker abgekühlt ist.',
        'Beide Dämmstoffe sind gleich gut, da beide unter 80 °C liegen.',
        'Becher B ist schlechter gedämmt, weil dort das Wasser heißer ist.',
      ],
      explanation:
        'Becher A hat 80 − 62 = 18 °C verloren, Becher B nur 80 − 71 = 9 °C. Wer weniger Wärme verliert, ist besser gedämmt. Becher B hat also den besseren Dämmstoff.',
      fachwissen:
        'Ein guter Dämmstoff erkennt man daran, dass sich der Inhalt eines Gefäßes nur langsam abkühlt. Verglichen wird die Temperaturabnahme in derselben Zeit. Die kleinere Abnahme gehört zum besseren Dämmstoff.',
      dedupeKey: 'k6lbw-daemmstoff-messwerte-deuten',
    }),
  () =>
    val({
      question:
        'Wasser kühlt in einem Becher in 40 Minuten von 85 °C auf 61 °C ab. Um wie viel Grad Celsius sinkt die Temperatur im Durchschnitt pro Minute?',
      value: 0.6,
      unit: '°C pro Minute',
      eps: 0.01,
      solution: '0,6 °C pro Minute',
      explanation:
        'Die Abkühlung beträgt 85 °C − 61 °C = 24 °C. Geteilt durch 40 Minuten ergibt das 24 : 40 = 0,6 °C pro Minute.',
      fachwissen:
        'Die durchschnittliche Abkühlung pro Zeit berechnet man als Temperaturabnahme geteilt durch die Zeit. Ein guter Dämmstoff verringert diesen Wert. In Wirklichkeit kühlt das Wasser anfangs schneller ab und später langsamer, weil der Temperaturunterschied zur Umgebung kleiner wird.',
      dedupeKey: 'k6lbw-daemmstoff-abkuehlrate',
    }),
  (rng) =>
    mc(rng, {
      question: 'Beton ist schwer und dicht und dämmt deshalb viel schlechter als leichter Schaumstoff. Wieso?',
      correct: 'Beton enthält kaum Luft und leitet die Wärme dadurch gut weiter.',
      wrong: [
        'Beton erzeugt beim Erhärten dauerhaft Wärme.',
        'Schwere Stoffe speichern Kälte und geben sie ab.',
        'Schaumstoff verschluckt die Wärme komplett.',
      ],
      explanation:
        'Leichte Dämmstoffe bestehen zum großen Teil aus Luft in winzigen Poren. Ein dichter Stoff wie Beton hat diese Luftpolster nicht und leitet Wärme besser. Deshalb werden Betonwände zusätzlich gedämmt.',
      fachwissen:
        'Wie gut ein Stoff Wärme leitet, hängt stark von seinem Luftanteil ab. Je leichter und poröser ein Material ist, desto weniger Wärme leitet es meist. Dichte, schwere Stoffe wie Beton, Stein oder Metall leiten Wärme gut.',
      dedupeKey: 'k6lbw-daemmstoff-beton-schaumstoff',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Ordne jedem Dämmstoff seine Beschreibung zu.',
      pairs: [
        ['Styropor', 'aufgeschäumter Kunststoff mit vielen geschlossenen Luftbläschen'],
        ['Mineralwolle', 'feine Glas- oder Steinfasern, die viel Luft einschließen'],
        ['Zellulose', 'aus recyceltem Altpapier, wird in Hohlräume eingeblasen'],
        ['Kork', 'Rinde der Korkeiche mit vielen kleinen Luftzellen'],
      ],
      explanation:
        'Alle diese Dämmstoffe wirken, weil sie sehr viel Luft in winzigen Hohlräumen festhalten. Sie unterscheiden sich darin, woraus sie bestehen und wo man sie einsetzt: Styropor als Platten an der Fassade, Mineralwolle in Dach und Wand, Zellulose als Einblasdämmung, Kork als Platten.',
      fachwissen:
        'Dämmstoffe werden aus künstlichen und aus natürlichen Rohstoffen hergestellt. Allen gemeinsam ist ein hoher Luftanteil in kleinen, geschlossenen oder faserigen Hohlräumen. Dadurch leiten sie Wärme schlecht.',
      dedupeKey: 'k6lbw-daemmstoff-stoffe-zuordnen',
    }),
  () =>
    multi({
      question: 'Welche Dämmstoffe bestehen aus nachwachsenden Rohstoffen? (mehrere möglich)',
      correct: ['Schafwolle', 'Kork', 'Holzfaserplatten'],
      wrong: ['Styropor (aus Erdöl)', 'Steinwolle', 'Schaumglas'],
      explanation:
        'Schafwolle, Kork und Holzfasern wachsen nach. Styropor wird aus Erdöl hergestellt, Steinwolle aus geschmolzenem Gestein und Schaumglas aus aufgeschäumtem Glas, also aus Rohstoffen, die nicht nachwachsen.',
      fachwissen:
        'Nachwachsende Rohstoffe stammen von Pflanzen oder Tieren und können immer wieder gewonnen werden. Dämmstoffe aus Schafwolle, Kork oder Holzfasern gehören dazu. Erdöl, Gestein und Glas sind dagegen nicht nachwachsend.',
      dedupeKey: 'k6lbw-daemmstoff-nachwachsend',
    }),
  (rng) =>
    mc(rng, {
      question: 'Eine durchnässte Mineralwolleschicht dämmt viel schlechter als trockene. Wieso?',
      correct: 'Wasser füllt die Lufträume zwischen den Fasern und leitet Wärme viel besser als Luft.',
      wrong: [
        'Nasse Fasern erzeugen durch Verdunsten zusätzliche Wärme.',
        'Wasser färbt die Fasern dunkel und strahlt dadurch Wärme ab.',
        'Nasse Fasern werden schwerer und drücken die Wand zusammen.',
      ],
      explanation:
        'Die Dämmwirkung beruht auf der Luft zwischen den Fasern. Dringt Wasser ein, verdrängt es die Luft, und Wasser leitet Wärme etwa 20-mal besser als ruhende Luft. Dämmstoffe müssen deshalb trocken eingebaut werden.',
      fachwissen:
        'Wasser leitet Wärme deutlich besser als Luft. Feuchte Dämmstoffe verlieren darum einen großen Teil ihrer Wirkung. Bei Dämmstoffen kommt es also auf Schutz vor Nässe an, etwa durch Folien und eine dichte Außenhaut.',
      dedupeKey: 'k6lbw-daemmstoff-nass',
    }),
  (rng) =>
    sort(rng, {
      question:
        'Vier Becher wurden gleich befüllt (80 °C heißes Wasser) und verschieden verpackt. Die Tabelle nennt die Temperatur nach 20 min. Ordne die Hüllen vom schlechtesten zum besten Dämmstoff.',
      inOrder: [
        'ohne Hülle: 47 °C',
        'Alufolie: 50 °C',
        'Wellpappe: 58 °C',
        'Schaumstoff: 68 °C',
      ],
      solution: 'ohne Hülle → Alufolie → Wellpappe → Schaumstoff',
      explanation:
        'Der Becher mit der höchsten Endtemperatur hat am wenigsten Wärme verloren und ist daher am besten gedämmt. Das ist der Schaumstoff mit 68 °C. Ohne Hülle kühlt das Wasser mit 47 °C am stärksten ab.',
      fachwissen:
        'Je höher die Endtemperatur nach gleicher Zeit und gleicher Anfangstemperatur, desto besser dämmt die Hülle. Die Reihenfolge der Dämmwirkung ist also die Reihenfolge der Endtemperaturen von niedrig nach hoch.',
      dedupeKey: 'k6lbw-daemmstoff-huellen-ordnen',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Warum dämmt ein Stoff mit vielen winzigen Luftporen besser als eine große Luftkammer gleicher Dicke?',
      correct:
        'In großen Hohlräumen kann die Luft zirkulieren und trägt dabei Wärme mit, in winzigen Poren bleibt sie ruhig.',
      wrong: [
        'Kleine Poren erzeugen zusätzliche Wärme.',
        'In großen Luftkammern ist weniger Luft als in kleinen Poren.',
        'Große Luftkammern lassen Licht hindurch, das den Raum erwärmt.',
      ],
      explanation:
        'In einer großen Luftkammer steigt warme Luft auf und kalte sinkt ab, es entsteht eine Strömung, die Wärme schnell weitergibt. In winzigen Poren kann sich keine Strömung ausbilden, die Luft ruht und leitet Wärme sehr schlecht.',
      fachwissen:
        'Strömende Luft transportiert Wärme (Konvektion). In kleinen Hohlräumen, wie in Schaumstoff oder Mineralwolle, bleibt die Luft praktisch in Ruhe. Deshalb sind Dämmstoffe so aufgebaut, dass viele kleine Lufträume entstehen.',
      dedupeKey: 'k6lbw-daemmstoff-poren-statt-kammer',
    }),
  () =>
    tagged(
      meterReadTask({
        question:
          'Becher-Versuch: 200 ml Wasser mit 80 °C stehen 20 Minuten in einer Wollhülle. Lies am Thermometer die Wassertemperatur nach 20 Minuten ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 100,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: 66,
        solution: '66 °C',
        explanation:
          'Das Thermometer zeigt 66 °C. Das Wasser hat sich um 80 °C − 66 °C = 14 °C abgekühlt. Diese Abkühlung kann man mit der Abkühlung anderer Hüllen nach gleicher Zeit vergleichen.',
      }),
      'k6lbw-daemmstoff-thermometer-wolle',
      'Beim Becher-Versuch liest man die Wassertemperatur nach einer festen Zeit ab. Die Abkühlung ist Anfangstemperatur minus Endtemperatur. Je kleiner die Abkühlung, desto besser dämmt die Hülle.',
    ),
  () =>
    tagged(
      meterReadTask({
        question:
          'Becher-Versuch: 200 ml Wasser mit 80 °C stehen 20 Minuten ohne Hülle auf dem Tisch. Lies am Thermometer die Wassertemperatur ab. Um wie viel Grad Celsius ist das Wasser abgekühlt?',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 100,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: 48,
        solution: '48 °C, also 32 °C Abkühlung',
        explanation:
          'Das Thermometer zeigt 48 °C. Die Abkühlung beträgt 80 °C − 48 °C = 32 °C. Ohne Hülle gibt das Wasser seine Wärme am schnellsten ab.',
      }),
      'k6lbw-daemmstoff-thermometer-ohne-huelle',
      'Ohne Hülle kühlt das Wasser am stärksten ab. Aus dem Messwert am Thermometer und der Anfangstemperatur bestimmt man die Abkühlung. Dieser Wert ist die Vergleichsgröße für alle Hüllen.',
    ),
  () =>
    tagged(
      meterReadTask({
        question:
          'Becher-Versuch: Wasser mit 80 °C steht 20 Minuten in einer Schaumstoffhülle. Der Versuchsleiter hat nach dieser Zeit eine Abkühlung von 12 °C gemessen. Stelle am Thermometer die Wassertemperatur ein, die er abgelesen hat.',
        instrument: 'thermometer',
        mode: 'set',
        min: 0,
        max: 100,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: 68,
        solution: '68 °C',
        explanation: '80 °C − 12 °C = 68 °C. Mit der Schaumstoffhülle bleibt das Wasser deutlich wärmer als ohne Hülle.',
      }),
      'k6lbw-daemmstoff-thermometer-schaumstoff-einstellen',
      'Die Endtemperatur ist Anfangstemperatur minus Abkühlung. Am Thermometer endet die Flüssigkeitssäule bei diesem Wert. Eine kleine Abkühlung bedeutet eine gute Dämmung.',
    ),
]

// ─── 6. Farben ──────────────────────────────────────────────────────────────
// Parent: weißes Licht enthält Farben, Prisma, roter/blauer Filter, ohne Licht, Dispersion,
// Mischen zu Weiß, Filter schwächen Anteile.
// Neu: additive Mischung (Lichter), subtraktive Mischung (Farbstoffe), Körperfarben und Beleuchtung,
// Bildschirm, räumliche Farbmischung.

const farbenBank: Array<(rng: Rng) => Task> = [
  (rng) =>
    mc(rng, {
      question:
        'Auf einer weißen Wand überlagern sich die Lichtkegel einer roten und einer grünen Lampe. Welche Farbe sieht man im Überlappungsbereich?',
      correct: 'Gelb',
      wrong: ['Braun', 'Orange', 'Weiß'],
      explanation:
        'Beim Mischen von Lichtfarben addiert sich das Licht: Rot und Grün ergeben zusammen Gelb. Braun entsteht nur beim Mischen von Farbstoffen im Malkasten, und Weiß ergäbe sich erst mit allen drei Grundfarben Rot, Grün und Blau.',
      fachwissen:
        'Bei der Mischung von Lichtfarben (additive Farbmischung) addieren sich die Lichter. Die Grundfarben sind Rot, Grün und Blau. Rot und Grün ergeben Gelb, Rot und Blau ergeben Magenta, Grün und Blau ergeben Cyan, alle drei zusammen ergeben Weiß.',
      dedupeKey: 'k6lbw-farben-additiv-rot-gruen',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Drei Scheinwerfer in den Grundfarben Rot, Grün und Blau leuchten auf eine weiße Wand. Welche Farbe entsteht, wo sich die Lichtkegel überlappen?',
      pairs: [
        ['Rot und Grün', 'Gelb'],
        ['Rot und Blau', 'Magenta (Purpur)'],
        ['Grün und Blau', 'Cyan (Türkis)'],
        ['Rot, Grün und Blau zusammen', 'Weiß'],
      ],
      explanation:
        'Lichter addieren sich: Zwei Grundfarben ergeben eine Mischfarbe, alle drei zusammen ergeben wieder weißes Licht. Das Mischergebnis ist immer heller als die einzelnen Lichter.',
      fachwissen:
        'Die additive Farbmischung kommt bei Bildschirmen, Projektoren und Bühnenlicht zum Einsatz. Aus nur drei Lichtfarben lassen sich fast alle Farben erzeugen. Alle drei in voller Stärke ergeben Weiß, fehlen alle, bleibt es schwarz.',
      dedupeKey: 'k6lbw-farben-additiv-uebersicht',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Ein Fernsehbildschirm zeigt eine weiße Fläche. Unter der Lupe sieht man winzige rote, grüne und blaue Punkte. Wie entsteht der weiße Eindruck?',
      correct: 'Alle drei Punktfarben leuchten gleichzeitig, und das Auge mischt sie zu Weiß.',
      wrong: [
        'Eine zusätzliche weiße Lampe im Gerät leuchtet durch die Punkte.',
        'Die Punkte verschlucken alle Farben, bis nur noch Weiß übrig bleibt.',
        'Die Punkte sind in Wirklichkeit weiß und nur gefärbt.',
      ],
      explanation:
        'Die Punkte sind zu klein und liegen zu dicht, um einzeln gesehen zu werden. Das Licht der drei Grundfarben trifft gemeinsam das Auge und wird als Weiß empfunden. Soll Schwarz erscheinen, leuchten die Punkte nicht.',
      fachwissen:
        'Bildschirme erzeugen Farben aus winzigen Punkten in den Grundfarben Rot, Grün und Blau. Durch unterschiedliche Helligkeit der Punkte entstehen alle Farbeindrücke. Das Auge kann die einzelnen Punkte aus normaler Entfernung nicht trennen.',
      dedupeKey: 'k6lbw-farben-bildschirm-pixel',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Mischt man gelbe und cyanblaue Wasserfarbe, entsteht ein Grünton. Mischt man dagegen gelbes und blaues Licht gleicher Stärke, entsteht ein weißlicher Ton. Wie lässt sich der Unterschied erklären?',
      correct:
        'Farbstoffe verschlucken Teile des Lichts, bei der Mischung bleibt nur das übrig, was beide durchlassen; bei Lichtern addieren sich die Anteile.',
      wrong: [
        'Farbstoffe senden selbst Licht aus, das sich mit dem anderen Farbstoff mischt.',
        'Bei Wasserfarben trifft kein Licht auf das Papier.',
        'Gelb und Cyan sind Spektralfarben, die sich zu Grün addieren.',
      ],
      explanation:
        'Gelbe Farbe wirft Rot und Grün zurück und verschluckt Blau. Cyanblaue Farbe wirft Grün und Blau zurück und verschluckt Rot. Zurückgeworfen wird von beiden nur das Grün. Bei der Mischung von Lichtern addieren sich dagegen alle Anteile.',
      fachwissen:
        'Bei der Mischung von Farbstoffen (subtraktive Farbmischung) verschluckt jeder Farbstoff einen Teil des Lichts. Mit jeder weiteren Farbe wird mehr Licht verschluckt, das Gemisch wird dunkler. Die Grundfarben der Farbstoffmischung sind Gelb, Cyan und Magenta.',
      dedupeKey: 'k6lbw-farben-subtraktiv-vs-additiv',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Welche Farbe entsteht, wenn man die folgenden Druckfarben (Farbstoffe) mischt?',
      pairs: [
        ['Gelb und Cyan', 'Grün'],
        ['Gelb und Magenta', 'Rot'],
        ['Cyan und Magenta', 'Blauviolett'],
        ['Gelb, Cyan und Magenta', 'Dunkelgrau bis Schwarz'],
      ],
      explanation:
        'Jede Druckfarbe verschluckt einen Teil des Lichts. Je mehr Farben übereinander liegen, desto weniger Licht wird zurückgeworfen. Alle drei zusammen verschlucken fast alles und sehen dunkel aus.',
      fachwissen:
        'Drucker mischen Farben subtraktiv mit Gelb, Cyan und Magenta. Dabei entstehen alle weiteren Farben durch Übereinanderlegen. Weil die Mischung aller drei nie ganz schwarz wird, verwendet man in der Praxis zusätzlich eine schwarze Druckfarbe.',
      dedupeKey: 'k6lbw-farben-druckfarben-mischen',
    }),
  (rng) =>
    mc(rng, {
      question: 'Warum sieht eine reife Tomate im Sonnenlicht rot aus?',
      correct: 'Sie wirft vor allem rotes Licht zurück und verschluckt die anderen Farbanteile.',
      wrong: [
        'Sie sendet selbst rotes Licht aus.',
        'Sie lässt nur rotes Licht hindurch und wirft nichts zurück.',
        'Sie färbt das Sonnenlicht beim Auftreffen vollständig rot ein.',
      ],
      explanation:
        'Sonnenlicht enthält alle Spektralfarben. Die Oberfläche der Tomate verschluckt Blau und Grün weitgehend und wirft Rot zurück. Nur dieses rote Licht gelangt in das Auge, und der Gegenstand erscheint rot.',
      fachwissen:
        'Die Farbe eines beleuchteten Gegenstands entsteht dadurch, dass er einen Teil des auftreffenden Lichts zurückwirft und den Rest verschluckt (absorbiert). Er erscheint in der Farbe des zurückgeworfenen Lichts. Ohne Licht oder bei einer Beleuchtung ohne diese Farbe sehen wir die Farbe nicht.',
      dedupeKey: 'k6lbw-farben-koerperfarbe-tomate',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Eine blaue Jeans wird nur vom gelben Licht einer Natriumdampf-Straßenlaterne beleuchtet. Wie wirkt die Hose?',
      correct: 'fast schwarz bis dunkelgrau',
      wrong: ['kräftig blau', 'leuchtend gelb', 'weiß'],
      explanation:
        'Das Natriumlicht enthält fast nur gelbes Licht, aber kein Blau. Die blaue Jeans wirft nur blaues Licht zurück und verschluckt Gelb. Weil sie kein Gelb zurückwirft und kein Blau auftrifft, erscheint sie fast schwarz.',
      fachwissen:
        'Ein Gegenstand kann nur die Farben zurückwerfen, die im Licht der Lichtquelle vorkommen. Fehlt in der Beleuchtung die Körperfarbe, erscheint der Gegenstand dunkel. Unter einer Natriumdampflampe sehen deshalb viele Farben verfälscht aus.',
      dedupeKey: 'k6lbw-farben-jeans-natriumlicht',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Wie erscheinen die Gegenstände unter der jeweiligen Beleuchtung?',
      pairs: [
        ['Grünes Blatt im roten Licht', 'fast schwarz'],
        ['Gelbe Zitrone im grünen Licht', 'grün'],
        ['Weißes Papier im blauen Licht', 'blau'],
        ['Rote Tomate im weißen Licht', 'rot'],
      ],
      explanation:
        'Entscheidend ist, was die Körperfarbe zurückwirft: Das Blatt wirft kein Rot zurück, die Zitrone wirft Grün zurück, Papier wirft jedes auftreffende Licht zurück, und die Tomate wirft aus dem weißen Licht den roten Anteil zurück.',
      fachwissen:
        'Weiße Körper werfen alle Farben zurück und erscheinen in der Farbe des Lichts. Farbige Körper werfen nur ihre eigene Farbe zurück. Trifft diese nicht auf, erscheint der Körper dunkel, weil er das vorhandene Licht verschluckt.',
      dedupeKey: 'k6lbw-farben-beleuchtung-wirkung',
      cause: { leftTitle: 'Gegenstand und Licht', rightTitle: 'Eindruck' },
    }),
  (rng) =>
    mc(rng, {
      question: 'Warum erscheint ein Blatt Papier im Tageslicht weiß?',
      correct: 'Es wirft alle Farbanteile des Lichts gleichmäßig zurück.',
      wrong: [
        'Es sendet selbst weißes Licht aus.',
        'Es verschluckt alle Farben, so bleibt nur Weiß übrig.',
        'Es lässt das gesamte Licht durch sich hindurch.',
      ],
      explanation:
        'Weißes Papier verschluckt kaum Licht, sondern streut alle Spektralfarben in alle Richtungen. In der Summe sieht das Auge weißes Licht. Ein schwarzes Papier verschluckt dagegen fast alles.',
      fachwissen:
        'Weiße Oberflächen werfen nahezu alles auftreffende Licht zurück, schwarze Oberflächen verschlucken fast alles. Graue Flächen werfen einen Teil aller Farben zurück. Eine Farbe ist also kein Stoff, den der Körper „enthält“, sondern ein Eindruck vom zurückgeworfenen Licht.',
      dedupeKey: 'k6lbw-farben-weisses-papier',
    }),
  () =>
    multi({
      question: 'Welche Aussagen zur Mischung von Lichtfarben sind richtig? (mehrere möglich)',
      correct: [
        'Rot, Grün und Blau sind die Grundfarben der Lichtmischung.',
        'Alle drei Grundfarben zusammen ergeben Weiß.',
        'Die Mischung zweier Lichtfarben ist heller als jede einzelne.',
      ],
      wrong: [
        'Die Mischung von Lichtern verschluckt immer mehr Licht und wird dunkler.',
        'Aus rotem und grünem Licht entsteht Braun.',
      ],
      explanation:
        'Lichter addieren sich. Deshalb wird das Gemisch heller und nicht dunkler, und aus den drei Grundfarben ergibt sich Weiß. Braun entsteht nur bei Farbstoffen, die einen Teil des Lichts verschlucken, nicht bei Lichtern.',
      fachwissen:
        'Bei der additiven Farbmischung gilt: Je mehr Lichtfarben dazukommen, desto heller wird das Ergebnis. Rot und Grün ergeben Gelb. Braun und viele Erdtöne sind Körperfarben, die mit zurückgeworfenem Licht entstehen und nicht als reine Lichtfarbe auftreten.',
      dedupeKey: 'k6lbw-farben-lichtmischung-aussagen',
    }),
  () =>
    multi({
      question:
        'Ein blaues Auto steht im Sonnenlicht. Welche Anteile des Sonnenlichts verschluckt der Lack hauptsächlich? (mehrere möglich)',
      correct: ['rotes Licht', 'grünes Licht'],
      wrong: ['blaues Licht', 'kein einziger Anteil'],
      explanation:
        'Der Lack erscheint blau, weil er überwiegend blaues Licht zurückwirft. Rot und Grün des Sonnenlichts werden dagegen weitgehend verschluckt und in Wärme umgewandelt.',
      fachwissen:
        'Ein farbiger Körper verschluckt (absorbiert) alle Anteile des Lichts bis auf seine Farbe. Das verschluckte Licht wandelt sich in Wärme um. Deshalb werden dunkle und farbige Autos in der Sonne wärmer als weiße.',
      dedupeKey: 'k6lbw-farben-blaues-auto-absorbiert',
    }),
  (rng) =>
    mc(rng, {
      question:
        'In einem Zeitungsbild oder einem Gemälde aus lauter kleinen roten und grünen Punkten wirkt die Fläche aus einigen Metern Entfernung gelb. Warum?',
      correct: 'Das Auge kann die Punkte nicht mehr trennen, das Licht beider Farben trifft gemeinsam dieselben Sinneszellen.',
      wrong: [
        'Die Punkte verschmelzen zu einem gelben Farbstoff.',
        'Rote und grüne Farbstoffe geben zusammen immer Gelb.',
        'Aus der Entfernung dringt gelbes Licht aus dem Papier.',
      ],
      explanation:
        'Aus der Nähe sieht man die einzelnen Punkte. Aus der Ferne liegen sie im Auge so dicht beieinander, dass das Licht beider Farben auf dieselben Stellen der Netzhaut fällt. So entsteht der Farbeindruck Gelb, wie bei einer Lichtmischung.',
      fachwissen:
        'Liegen Farbpunkte so dicht, dass sie das Auge nicht mehr einzeln unterscheidet, mischen sich ihre Farben im Auge (räumliche Farbmischung). Die Maler des Pointillismus und viele Druckverfahren nutzen das aus.',
      dedupeKey: 'k6lbw-farben-raeumliche-mischung',
    }),
]

// ─── 7. Farbfilter ──────────────────────────────────────────────────────────
// Parent: weißes Licht → roter Filter rot; Rot+Grün-Filter hintereinander dunkel;
// "Filter lässt seine Farbe durch"; ohne Licht; blauer Filter; Abbildung; Weg des Lichts.
// Neu: Mischfarbfilter (Gelb, Cyan, Magenta), farbiges Licht auf Filter, Betrachten durch Filter,
// Erwärmung, Transmission (Prozent), Helligkeitsreihenfolge, Graufilter, Rotlicht.

const filterBank: Array<(rng: Rng) => Task> = [
  (rng) =>
    mc(rng, {
      question: 'Weißes Licht fällt auf einen gelben Farbfilter. Was geschieht mit den Farbanteilen?',
      correct: 'Blaues Licht wird verschluckt, rotes und grünes Licht gelangen hindurch.',
      wrong: [
        'Nur ein einziger gelber Farbanteil kommt durch, alles andere wird gespiegelt.',
        'Blaues Licht gelangt hindurch, Rot und Grün werden verschluckt.',
        'Das gesamte Licht wird verschluckt, sodass Gelb hinzugefügt wird.',
      ],
      explanation:
        'Rotes und grünes Licht ergeben zusammen den Eindruck Gelb. Der Filter lässt diese beiden Anteile durch und verschluckt das blaue Licht. Hinter dem Filter ist das Licht daher gelb und etwas dunkler als das weiße Licht davor.',
      fachwissen:
        'Ein Farbfilter lässt einen Teil des Spektrums hindurch und verschluckt den Rest. Ein gelber Filter verschluckt Blau und lässt Rot und Grün durch. Ein Filter kann dem Licht keine Farbe hinzufügen, er kann nur Anteile wegnehmen.',
      dedupeKey: 'k6lbw-filter-gelb-anteile',
    }),
  (rng) =>
    mc(rng, {
      question: 'Blaues Licht trifft auf einen roten Farbfilter. Was ist dahinter zu sehen?',
      correct: 'fast nichts, es ist dunkel',
      wrong: ['violettes Licht', 'blaues Licht, nur etwas schwächer', 'rotes Licht'],
      explanation:
        'Der rote Filter lässt nur rotes Licht hindurch. Im blauen Licht ist aber kein Rot enthalten, das hindurchgehen könnte. Das blaue Licht wird verschluckt, und dahinter bleibt es fast dunkel. Der Filter erzeugt keine neue Farbe.',
      fachwissen:
        'Ein Filter kann nur die Farben durchlassen, die im auftreffenden Licht enthalten sind. Ist die Filterfarbe im Licht nicht vorhanden, bleibt nichts übrig. Die Wirkung eines Filters hängt also immer von der Farbe des Lichts ab, das auf ihn trifft.',
      dedupeKey: 'k6lbw-filter-blaues-licht-rotfilter',
    }),
  (rng) =>
    mc(rng, {
      question: 'Ein Farbfilter in einem Scheinwerfer wird nach einer Stunde Betrieb heiß. Woran liegt das?',
      correct: 'Das im Filter verschluckte Licht wird dort in Wärme umgewandelt.',
      wrong: [
        'Der Filter erzeugt aus dem Licht neues Licht und heizt sich dabei auf.',
        'Heißes Glas färbt das Licht und wird dadurch noch heißer.',
        'Die Lampe erwärmt nur den Filter und nie die Umgebung.',
      ],
      explanation:
        'Der Filter verschluckt alle Farbanteile außer seiner eigenen. Die Energie des verschluckten Lichts verschwindet nicht, sondern wird zu Wärme. Je mehr Licht ein Filter verschluckt, desto mehr heizt er sich auf.',
      fachwissen:
        'Verschlucktes Licht wird in Wärme umgewandelt. Starke Scheinwerfer erhitzen ihre Farbfilter deshalb stark, und Filter müssen hitzebeständig sein. Auch dunkle Kleidung wird in der Sonne wärmer als helle, weil sie mehr Licht verschluckt.',
      dedupeKey: 'k6lbw-filter-erwaermung',
    }),
  () =>
    val({
      question:
        'Jeder von mehreren gleichen Folienfiltern lässt die Hälfte des auftreffenden Lichts hindurch. Wie viel Prozent des ursprünglichen Lichts kommen hinter drei hintereinanderliegenden Filtern an?',
      value: 12.5,
      unit: '%',
      eps: 0.1,
      solution: '12,5 %',
      explanation:
        'Nach dem ersten Filter sind es 50 %, nach dem zweiten 25 % und nach dem dritten 12,5 %. Man rechnet 1/2 · 1/2 · 1/2 = 1/8 = 12,5 %.',
      fachwissen:
        'Jeder Filter lässt nur einen Teil des Lichts hindurch. Bei hintereinanderliegenden Filtern wirkt jeder Filter auf das Licht, das der vorige durchgelassen hat. Man rechnet daher Schritt für Schritt von Filter zu Filter.',
      dedupeKey: 'k6lbw-filter-drei-halbe-prozent',
    }),
  () =>
    val({
      question:
        'Ein Filter lässt 80 % des Lichts hindurch. Zwei dieser Filter liegen hintereinander. Wie viel Prozent des ursprünglichen Lichts kommen am Ende an?',
      value: 64,
      unit: '%',
      solution: '64 %',
      explanation:
        'Der zweite Filter lässt 80 % von dem durch, was der erste durchgelassen hat. Also sind es 80 % von 80 % = 0,8 · 0,8 = 0,64 = 64 % des ursprünglichen Lichts.',
      fachwissen:
        'Bei hintereinanderliegenden Filtern wird der Durchlassanteil des zweiten Filters auf das schon geschwächte Licht angewendet. Man darf die Prozentwerte daher nicht einfach addieren oder abziehen, sondern rechnet vom schon geschwächten Licht weiter.',
      dedupeKey: 'k6lbw-filter-zwei-mal-achtzig',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Auf einem weißen Blatt steht eine rote Schrift. Du betrachtest das Blatt durch einen grünen Farbfilter. Was siehst du?',
      correct: 'ein grünes Blatt mit fast schwarzer Schrift',
      wrong: ['ein weißes Blatt mit roter Schrift', 'ein rotes Blatt mit grüner Schrift', 'ein grünes Blatt mit grüner Schrift'],
      explanation:
        'Das weiße Blatt wirft alle Farben zurück; der grüne Filter lässt davon nur Grün zu dir durch. Die rote Schrift wirft nur Rot zurück, und das blockiert der Filter. Dort kommt kein Licht an, die Schrift sieht fast schwarz aus.',
      fachwissen:
        'Ein farbiger Filter lässt nur Licht seiner Farbe zum Auge. Gegenstände, die genau diese Farbe nicht zurückwerfen, erscheinen dunkel. Weiße Flächen nehmen die Farbe des Filters an, weil sie alle Farben zurückwerfen.',
      dedupeKey: 'k6lbw-filter-gruen-rote-schrift',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Eine Geheimbotschaft ist mit rotem Stift auf weißes Papier geschrieben. Durch einen roten Folienfilter betrachtet ist sie nicht mehr lesbar. Warum?',
      correct: 'Das weiße Papier und die rote Schrift erscheinen beide rot, es gibt keinen Unterschied.',
      wrong: [
        'Der rote Filter verschluckt die rote Schrift vollständig.',
        'Der rote Filter macht das weiße Papier schwarz.',
        'Rote Schrift sendet kein Licht und kann daher nie gelesen werden.',
      ],
      explanation:
        'Das weiße Papier wirft alle Farben zurück, der rote Filter lässt davon nur Rot hindurch. Die rote Schrift wirft ebenfalls Rot zurück. Beide Stellen sehen also gleich rot und gleich hell aus, und die Schrift verschwindet.',
      fachwissen:
        'Gegenstände sind nur zu unterscheiden, wenn ihr zurückgeworfenes Licht verschieden ist. Durch einen Filter der gleichen Farbe verschwindet der Unterschied zwischen einer weißen und einer gleichfarbigen Fläche. Mit einem andersfarbigen Filter bleibt die Schrift sichtbar.',
      dedupeKey: 'k6lbw-filter-geheimschrift-rot',
    }),
  () =>
    multi({
      question: 'Wo werden Farbfilter sinnvoll genutzt? (mehrere möglich)',
      correct: [
        'in Bühnenscheinwerfern, um farbiges Licht zu erzeugen',
        'vor einer Taschenlampe, um nachts rotes Licht zu bekommen',
        'in Foto- und Filmlampen, um die Lichtfarbe anzupassen',
      ],
      wrong: [
        'um Licht in einer Farbe zu erzeugen, die im weißen Licht gar nicht vorkommt',
        'um zusätzliche Lichtenergie zu erzeugen',
      ],
      explanation:
        'Filter färben vorhandenes Licht durch Wegnehmen von Anteilen. Sie machen aus weißem Lampenlicht farbiges Licht. Neue Farben oder zusätzliche Energie können sie nicht erzeugen, denn sie verschlucken immer einen Teil des Lichts.',
      fachwissen:
        'Farbfilter werden im Theater, beim Film und in der Fotografie eingesetzt, um die Farbe des Lichts zu verändern. Sie nehmen Anteile weg, fügen aber keine hinzu. Deshalb ist das gefilterte Licht stets schwächer als das ungefilterte.',
      dedupeKey: 'k6lbw-filter-einsatzorte',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Welches Licht ist hinter dem Filter zu sehen?',
      pairs: [
        ['Gelber Filter, weißes Licht', 'gelbes Licht'],
        ['Gelber Filter, blaues Licht', 'fast dunkel'],
        ['Cyanfilter, weißes Licht', 'türkisfarbenes Licht'],
        ['Magentafilter, rotes Licht', 'rotes Licht'],
      ],
      explanation:
        'Gelb lässt Rot und Grün durch, Cyan lässt Grün und Blau durch, Magenta lässt Rot und Blau durch. Es kommt hinter dem Filter nur das an, was im Licht enthalten ist und vom Filter durchgelassen wird. Blau hat im gelben Filter keine Chance.',
      fachwissen:
        'Mischfarbfilter lassen jeweils zwei Grundfarben des Lichts durch: Gelb lässt Rot und Grün durch, Cyan lässt Grün und Blau durch, Magenta lässt Rot und Blau durch. Das hindurchtretende Licht besteht aus dem Teil des einfallenden Lichts, den der Filter passieren lässt.',
      dedupeKey: 'k6lbw-filter-mischfarbfilter',
      cause: { leftTitle: 'Filter und Licht', rightTitle: 'Ergebnis' },
    }),
  (rng) =>
    sort(rng, {
      question:
        'Weißes Licht fällt jeweils auf die beschriebene Anordnung. Ordne die Anordnungen nach der Helligkeit des Lichts dahinter, die hellste zuerst.',
      inOrder: [
        'kein Filter',
        'ein gelber Filter',
        'zwei gelbe Filter hintereinander',
        'ein gelber und ein blauer Filter hintereinander',
      ],
      explanation:
        'Ohne Filter geht das ganze Licht durch. Jeder zusätzliche Filter verschluckt weiteres Licht, zwei gelbe Filter also mehr als einer. Gelb und Blau zusammen sperren fast alles: Gelb verschluckt das Blau, Blau verschluckt das Rot und Grün.',
      fachwissen:
        'Jeder Filter verschluckt einen Teil des Lichts, deshalb wird es mit jedem weiteren Filter dunkler. Filter, die verschiedene Anteile sperren, schwächen das Licht besonders stark, weil jeder etwas anderes wegnimmt.',
      dedupeKey: 'k6lbw-filter-helligkeit-ordnen',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Eine graue Sonnenbrille macht alles dunkler, verändert die Farben aber kaum. Wie lässt sich das erklären?',
      correct: 'Ein Graufilter schwächt alle Farbanteile des Lichts gleich stark ab.',
      wrong: [
        'Ein Graufilter lässt nur graues Licht hindurch.',
        'Ein Graufilter verschluckt nur Rot und lässt Blau und Grün frei.',
        'Ein Graufilter erzeugt neue Farben, die die alten ausgleichen.',
      ],
      explanation:
        'Das Verhältnis der Farbanteile bleibt erhalten, wenn jeder Anteil um denselben Faktor kleiner wird. Deshalb behalten Farben ihren Eindruck, nur die Helligkeit nimmt ab. Bei einem farbigen Filter ändern sich dagegen die Farben.',
      fachwissen:
        'Ein Graufilter schwächt alle Farben des Lichts gleichmäßig. Er verändert daher nicht die Farbe, sondern nur die Helligkeit. Sonnenbrillen sollen außerdem schädliche UV-Strahlung blockieren, die man nicht sieht.',
      dedupeKey: 'k6lbw-filter-graufilter-sonnenbrille',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Bei Sternbeobachtungen leuchten viele mit roten Taschenlampen. Was ist der Vorteil von rotem Licht?',
      correct: 'Rotes Licht blendet an die Dunkelheit gewöhnte Augen viel weniger als weißes Licht.',
      wrong: [
        'Rotes Licht ist heller als weißes Licht.',
        'Rotes Licht lässt Sterne heller erscheinen.',
        'Rotes Licht macht die Pupille besonders eng.',
      ],
      explanation:
        'Die Augen brauchen im Dunkeln bis zu etwa einer halben Stunde, um sich anzupassen. Rotes Licht stört diese Anpassung kaum, sodass man Sternkarten lesen kann und trotzdem schwache Sterne sieht. Mit weißem Licht müsste man sich neu anpassen.',
      fachwissen:
        'Rotes Licht blendet im Dunkeln viel weniger als weißes oder blaues Licht. Astronomen und Jäger nutzen deshalb rote Lampen. Man erzeugt sie, indem man das Licht einer Lampe durch eine rote Folie filtert.',
      dedupeKey: 'k6lbw-filter-rotlicht-sternbeobachtung',
    }),
]

// ─── 8. Spektrum und Prisma ─────────────────────────────────────────────────
// Parent: Prisma zerlegt weißes Licht, Dispersion, Violett/Blau stärker abgelenkt, Regenbogen aus Tropfen,
// Spektrum rot bis violett, optisches Gitter, Prisma-Abbildung, Ablauf als Sortierung.
// Neu: Farbreihenfolge im Regenbogen, Wellenlängenskala, Newtons Versuche (zweites Prisma, Einzelfarbe),
// Infrarot und Ultraviolett, Linienspektren, Regenbogen-Beobachtung, Nebenbogen, Abgrenzung zum Farbfilter.

const spektrumBank: Array<(rng: Rng) => Task> = [
  (rng) =>
    sort(rng, {
      question: 'Ordne die Farben des Hauptregenbogens von außen nach innen, die äußerste Farbe zuerst.',
      inOrder: ['Rot', 'Gelb', 'Grün', 'Blau', 'Violett'],
      explanation:
        'Im Hauptregenbogen liegt Rot außen und Violett innen. Dazwischen folgen Orange, Gelb, Grün und Blau. Diese Reihenfolge entspricht der Reihenfolge im Spektrum, die von Rot bis Violett reicht.',
      fachwissen:
        'Das Sonnenlicht enthält alle Spektralfarben, sie liegen im Farbband in einer festen Reihenfolge. Die Farben gehen fließend ineinander über. Wassertropfen im Regen zerlegen das Licht ähnlich wie ein Glasprisma.',
      dedupeKey: 'k6lbw-spektrum-regenbogen-farbfolge',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Ein Prisma wirft das Farbband von Sonnenlicht an die Wand. Nun hält Lena eine rote Folie zwischen Sonne und Prisma. Was ist an der Wand zu sehen?',
      correct: 'Nur der rote Streifen des Farbbandes, die übrigen Farben fehlen.',
      wrong: [
        'Das ganze Farbband, nur etwas dunkler.',
        'Ein Farbband, in dem alle Farben rötlich sind.',
        'Ein weißer Fleck, weil sich die Farben mischen.',
      ],
      explanation:
        'Die rote Folie lässt aus dem weißen Sonnenlicht nur den roten Anteil hindurch. Das Prisma bekommt dadurch nur rotes Licht und kann nichts weiter zerlegen. Deshalb bleibt ein roter Streifen übrig.',
      fachwissen:
        'Ein Farbfilter nimmt dem Licht Farbanteile weg, noch bevor es das Prisma erreicht. Ein Prisma kann nur die Farben ordnen, die im Licht vorhanden sind. Ohne den grünen oder blauen Anteil gibt es keinen grünen oder blauen Streifen an der Wand.',
      dedupeKey: 'k6lbw-spektrum-rotfolie-vor-prisma',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Hinter ein Prisma, das weißes Licht zerlegt, wird direkt ein zweites, umgekehrt stehendes Prisma gestellt. Was entsteht hinter dem zweiten Prisma?',
      correct: 'Die Farben werden wieder zu weißem Licht vereint.',
      wrong: [
        'Die Farben spalten sich noch weiter in neue Farben auf.',
        'Es bleibt nur das rote Licht übrig.',
        'Das Licht wird vollständig dunkel.',
      ],
      explanation:
        'Das zweite Prisma lenkt jede Farbe um den entgegengesetzten Winkel ab, sodass sich alle Farben wieder in einer Richtung treffen. Aus dem Farbband entsteht wieder weißes Licht. Das zeigt, dass das Prisma die Farben nur trennt und nicht erzeugt.',
      fachwissen:
        'Der Physiker Isaac Newton zeigte um 1666, dass sich das Spektrum mit einem zweiten Prisma wieder zu weißem Licht zusammensetzen lässt. Die Farben stecken schon im weißen Licht, das Prisma trennt sie nur.',
      dedupeKey: 'k6lbw-spektrum-zweites-prisma',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Aus dem Farbband hinter einem Prisma wird mit einer Blende nur das rote Licht herausgegriffen und auf ein zweites Prisma gerichtet. Was geschieht?',
      correct: 'Das rote Licht wird abgelenkt, aber nicht in weitere Farben zerlegt.',
      wrong: [
        'Es spaltet sich wieder in alle Spektralfarben auf.',
        'Es wird zu weißem Licht.',
        'Es wird zu Violett.',
      ],
      explanation:
        'Rotes Licht besteht schon aus nur einer Farbe, es enthält nichts, was ein weiteres Prisma trennen könnte. Es wird nur abgelenkt. Newton schloss daraus, dass das Prisma keine Farben erzeugt oder verändert, sondern nur sortiert.',
      fachwissen:
        'Einfarbiges Licht lässt sich mit einem Prisma nicht weiter zerlegen. Es wird lediglich gebrochen, Rot dabei schwächer als Blau oder Violett. Weißes Licht dagegen ist ein Gemisch vieler Farben.',
      dedupeKey: 'k6lbw-spektrum-einzelfarbe-zweites-prisma',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Hinter einem Prisma legt man ein Thermometer knapp hinter das rote Ende des sichtbaren Farbbandes. Obwohl man dort nichts sieht, steigt die Temperatur. Was trifft das Thermometer?',
      correct: 'unsichtbare Infrarotstrahlung (Wärmestrahlung)',
      wrong: ['ultraviolette Strahlung', 'violettes Licht', 'der Schatten des Prismas'],
      explanation:
        'Jenseits des roten Endes folgt Infrarotstrahlung. Sie ist für das Auge unsichtbar, erwärmt aber Gegenstände. Das entdeckte der Astronom Wilhelm Herschel im Jahr 1800. Am anderen Ende, hinter Violett, liegt die Ultraviolettstrahlung.',
      fachwissen:
        'Neben dem sichtbaren Licht gibt es unsichtbare Strahlung. Infrarotstrahlung liegt hinter dem roten Ende des Spektrums und erwärmt Gegenstände. Ultraviolettstrahlung liegt hinter dem violetten Ende und kann Sonnenbrand auslösen.',
      dedupeKey: 'k6lbw-spektrum-herschel-infrarot',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Ordne den Strahlungsarten ihre Eigenschaften zu.',
      pairs: [
        ['Infrarotstrahlung', 'liegt hinter dem roten Ende, ist unsichtbar und erwärmt Gegenstände'],
        ['Sichtbares Licht', 'liegt dazwischen und wird vom Auge als Farben wahrgenommen'],
        ['Ultraviolettstrahlung', 'liegt hinter dem violetten Ende, ist unsichtbar und kann Sonnenbrand verursachen'],
      ],
      explanation:
        'Das sichtbare Licht ist nur ein schmaler Ausschnitt eines größeren Spektrums. Am roten Ende schließt sich die Infrarotstrahlung an, am violetten Ende die Ultraviolettstrahlung. Beide erkennt das Auge nicht, aber Körper und Gegenstände reagieren darauf.',
      fachwissen:
        'Infrarot, sichtbares Licht und Ultraviolett gehören zum selben Spektrum. Im Farbband schließt Infrarot am roten und Ultraviolett am violetten Ende an. Infrarotstrahlung spürt man als Wärme, UV-Strahlung bräunt die Haut und kann sie schädigen.',
      dedupeKey: 'k6lbw-spektrum-unsichtbare-strahlung',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Durch ein Prisma betrachtet zeigt eine gelbe Natriumdampflampe nur eine schmale gelbe Linie statt eines durchgehenden Regenbogenbandes. Was folgt daraus?',
      correct: 'Das Licht der Lampe besteht fast nur aus einer einzigen Farbe.',
      wrong: [
        'Das Prisma ist für gelbes Licht defekt.',
        'Die Lampe enthält alle Farben, aber das Prisma lässt nur Gelb durch.',
        'Gelbes Licht lässt sich nicht brechen.',
      ],
      explanation:
        'Eine Glühlampe ergibt ein durchgehendes Farbband, weil ihr Licht alle Farben enthält. Natriumdampf sendet dagegen fast nur gelbes Licht aus, deshalb entsteht hinter dem Prisma nur eine Linie. Aus dem Spektrum lässt sich so auf die Art der Lichtquelle schließen.',
      fachwissen:
        'Das Licht mancher Lampen, etwa der Natriumdampflampe, besteht fast nur aus einer oder wenigen Farben und liefert ein Linienspektrum. Glühende feste Körper wie die Glühwendel senden ein durchgehendes Spektrum aus. Mit einem Prisma lässt sich beides unterscheiden.',
      dedupeKey: 'k6lbw-spektrum-natrium-linie',
    }),
  (rng) =>
    pairs(rng, {
      question: 'Welches Spektrum sieht man hinter einem Prisma bei der jeweiligen Lichtquelle?',
      pairs: [
        ['Glühlampe', 'ein durchgehendes Farbband von Rot bis Violett'],
        ['roter Laserpointer', 'nur ein roter Punkt oder eine rote Linie'],
        ['Neonröhre mit rotorangem Licht', 'einige einzelne helle Linien im roten und orangen Bereich'],
      ],
      explanation:
        'Glühende Körper senden alle Farben aus und ergeben ein lückenloses Band. Ein Laser gibt Licht einer einzigen Farbe ab. Leuchtendes Neongas sendet nur einzelne Farben aus, die als getrennte Linien erscheinen.',
      fachwissen:
        'Das Spektrum einer Lichtquelle verrät, welche Farben ihr Licht enthält. Glühende feste Körper strahlen ein durchgehendes Spektrum aus. Leuchtende Gase und Laser senden nur einzelne Farben aus und zeigen Linien.',
      dedupeKey: 'k6lbw-spektrum-quellen-zuordnen',
    }),
  (rng) =>
    mc(rng, {
      question: 'Du möchtest einen Regenbogen beobachten. Wie müssen Sonne und Regenschauer zu dir stehen?',
      correct: 'Die Sonne steht in deinem Rücken, der Regen fällt vor dir.',
      wrong: [
        'Die Sonne steht vor dir, der Regen fällt hinter dir.',
        'Sonne und Regen stehen beide vor dir.',
        'Die Sonne steht direkt über dir, der Regen seitlich.',
      ],
      explanation:
        'Das Sonnenlicht tritt in die Regentropfen ein, wird gebrochen, an der Rückseite des Tropfens reflektiert und beim Austritt noch einmal gebrochen. Dadurch kehrt es in Richtung der Sonne zurück, zu einem Beobachter, der die Sonne im Rücken hat.',
      fachwissen:
        'Ein Regenbogen entsteht durch Brechung und Spiegelung des Sonnenlichts in Wassertropfen. Das Licht wird dabei zur Seite zurückgelenkt, aus der es gekommen ist. Man sieht den Bogen deshalb in der Gegenrichtung der Sonne, wenn man die Sonne im Rücken hat.',
      dedupeKey: 'k6lbw-spektrum-regenbogen-standort',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Bei bedecktem Himmel regnet es stark, aber ein Regenbogen ist nicht zu sehen. Wie lässt sich das erklären?',
      correct: 'Ohne direktes Sonnenlicht fehlt das helle weiße Licht, das die Tropfen in Farben zerlegen könnten.',
      wrong: [
        'Regentropfen zerlegen Licht nur, wenn es nicht regnet.',
        'Bei starkem Regen sind die Tropfen zu groß und verschlucken alle Farben.',
        'Der Regenbogen steht dann hinter den Wolken und ist von hinten nicht zu sehen.',
      ],
      explanation:
        'Für einen Regenbogen braucht man helles Sonnenlicht und Regentropfen in der Luft. Bei dichten Wolken kommt kaum direktes Licht durch, und die Tropfen können es nicht zerlegen. Typisch ist ein Regenbogen bei einem Schauer, wenn gleichzeitig die Sonne scheint.',
      fachwissen:
        'Ein Regenbogen entsteht nur, wenn Sonnenlicht auf Wassertropfen trifft. Die Tropfen zerlegen das weiße Licht in seine Farben. Fehlt eines von beiden, sieht man keinen Bogen.',
      dedupeKey: 'k6lbw-spektrum-regenbogen-ohne-sonne',
    }),
  () =>
    multi({
      question: 'Was zerlegt weißes Licht in seine Farben? (mehrere möglich)',
      correct: ['ein Glasprisma', 'Wassertropfen im Sonnenlicht', 'die Rückseite einer CD im Licht einer Lampe'],
      wrong: ['eine rote Weinflasche', 'ein blauer Folienfilter im Scheinwerfer'],
      explanation:
        'Prisma und Wassertropfen lenken die Farben verschieden stark ab und fächern sie auf, die CD tut es mit ihren feinen Rillen. Rote Weinflasche und blauer Filter zerlegen nichts, sondern schlucken Farbanteile und lassen nur einen Teil des Lichts hindurch.',
      fachwissen:
        'Ein Prisma zerlegt weißes Licht, indem es jede Farbe unterschiedlich stark ablenkt. Auch Wassertropfen und das feine Rillenmuster einer CD spalten Licht in Farben auf. Farbige Gläser und Filter dagegen schlucken Farben und erzeugen nicht das ganze Spektrum.',
      dedupeKey: 'k6lbw-spektrum-farbzerleger',
    }),
  (rng) =>
    mc(rng, {
      question:
        'Eine Fernbedienung sendet unsichtbare Infrarotstrahlung aus. Filmt man ihre Sendediode mit einer Handykamera, sieht man beim Tastendruck ein helles Leuchten. Was folgt daraus?',
      correct: 'Der Kamerasensor kann Infrarotstrahlung erfassen, die das menschliche Auge nicht sieht.',
      wrong: [
        'Die Fernbedienung sendet beim Filmen zusätzlich sichtbares Licht aus.',
        'Infrarotstrahlung ist in Wirklichkeit rotes Licht, das das Auge nur nicht bemerkt.',
        'Die Kamera erzeugt das Leuchten selbst und nimmt nichts von der Fernbedienung auf.',
      ],
      explanation:
        'Das Auge reagiert nur auf sichtbares Licht und damit nicht auf Infrarot. Viele Kamerasensoren sind auch für Infrarot empfindlich und zeigen es als helles Leuchten. So lässt sich testen, ob eine Fernbedienung noch sendet.',
      fachwissen:
        'Infrarotstrahlung liegt jenseits des roten Endes des Spektrums und ist unsichtbar. Fernbedienungen nutzen sie, um Befehle an das Gerät zu senden. Manche Kameras können sie erfassen, das Auge nicht.',
      dedupeKey: 'k6lbw-spektrum-fernbedienung-handykamera',
    }),
]

// ─── Export ─────────────────────────────────────────────────────────────────

export const PHYSIK_K6_LBW_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k6-lbw-sehen__neu': mixedVariants(...sehenBank),
  'ph-k6-lbw-lochkamera__neu': mixedVariants(...lochkameraBank),
  'ph-k6-lbw-auge__neu': mixedVariants(...augeBank),
  'ph-k6-lbw-daemmung__neu': mixedVariants(...daemmungBank),
  'ph-k6-lbw-daemmstoff__neu': mixedVariants(...daemmstoffBank),
  'ph-k6-lbw-farben__neu': mixedVariants(...farbenBank),
  'ph-k6-lbw-filter__neu': mixedVariants(...filterBank),
  'ph-k6-lbw-spektrum__neu': mixedVariants(...spektrumBank),
}
