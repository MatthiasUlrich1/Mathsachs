/**
 * Physik Gymnasium Sachsen, Klasse 10, Lernbereich 3: Licht als Strahl und Welle.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 *   - ph-k10-lb3-strahl  Licht als Strahl (Modellgrenzen)
 *   - ph-k10-lb3-brechung  Brechung
 *   - ph-k10-lb3-totalreflexion  Totalreflexion und Lichtleitkabel
 *   - ph-k10-lb3-linse  Sammellinse
 *   - ph-k10-lb3-interferenz  Interferenz (Einblick)
 *   - ph-k10-lb3-beugung  Beugung am Spalt und Gitter
 *   - ph-k10-lb3-dispersion  Dispersion und Spektrum
 *   - ph-k10-lb3-cf  c = λ·f
 *   - ph-k10-lb3-em-spektrum  Elektromagnetisches Spektrum
 *
 * Handgeschriebenes Geschwister (physik10.ts): ph-k10-lb3-licht (Mischthema Licht als Strahl und
 * Welle: Reflexion/Brechung nur als Begriffsfrage, Spiegel-Winkel, c = λ·f mit Funkwellen in m/MHz).
 * Dessen Szenarien kommen hier nicht vor; c = λ·f wird hier ausschließlich mit Lichtwellenlängen
 * (nm) und Frequenzen in THz gerechnet.
 *
 * Abgrenzung:
 * - K6 LB1 (`brechung__neu`: Strohhalm, Münze, Becken, Speer, Fata Morgana, Fischglas; `sammellinse`:
 *   Brennpunkte, Parallel-/Brennpunktstrahl, Wölbung): hier keine dieser Szenarien. K10 bringt
 *   Brechungsgesetz über Winkeltabellen, Brechzahl und v = c/n, Grenzwinkel, Abbildungsgleichung
 *   1/f = 1/g + 1/b, Abbildungsmaßstab und Bildarten (reell/virtuell).
 * - K6 LBW `spektrum` (Regenbogen-Farbfolge, zweites Prisma, Herschel, Farbfilter, Natrium-Linie):
 *   hier Dispersion über Brechzahlen und Lichtgeschwindigkeit, Farbfehler, Spektrometer und
 *   Spektrenarten (Glühlampe, Gasentladung, Absorption) mit anderen Szenarien.
 * - `ph-k10-lb3-em-spektrum` (hier) vs. `ph-k10-lb4-spektrum` (physikK10Lb4NeuTopics.ts): hier nur
 *   Licht im Spektrum (Infrarot, sichtbar, Ultraviolett: Wellenlängen, Frequenzen, Wirkung,
 *   Nachweis, Reihenfolge); Radio, Mikrowellen und Hertzsche Wellen gehören zu LB4.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN (physik10.ts) gewinnt bei Überschneidung.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k10n:), mindestens 10 unique Aufgaben je
 *   Thema; Aufgaben zum selben Szenario teilen eine Content-Identität (SCENARIO_GROUPS).
 * - Konventionen: Dezimalkomma, Einheiten. c = 3,0·10⁸ m/s. Die Fallbeschleunigung g wird in diesem
 *   Lernbereich nicht benötigt (physik10.ts nutzt sie hier nicht). Zehnerpotenzen sparsam und in
 *   der Aufgabe erklärt (1 nm = 10⁻⁹ m, 1 µm = 10⁻⁶ m, 1 THz = 10¹² Hz). Tabellenwerte (n): Luft 1,0,
 *   Wasser 1,33, Kronglas 1,5, Flintglas 1,7, Diamant 2,4. Grenzwinkel gegen Luft: Wasser 49°,
 *   Kronglas 42° (n = 1,50), Flintglas 36°, Diamant 24°. Das Brechungsgesetz wird über Winkeltabellen und Messen behandelt;
 *   der Sinus kommt nur in einer Aufgabe mit angegebenen Sinuswerten vor.
 * Prüfen: npx vitest run physikNeuQuality -t "K10 LB3"
 */
import type { Rng } from '../lib/rng'
import {
  angleProtractorTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  dragDropSlotsTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  rayDiagramTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K10_LB3_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k10-lb3-strahl',
  'ph-k10-lb3-brechung',
  'ph-k10-lb3-totalreflexion',
  'ph-k10-lb3-linse',
  'ph-k10-lb3-interferenz',
  'ph-k10-lb3-beugung',
  'ph-k10-lb3-dispersion',
  'ph-k10-lb3-cf',
  'ph-k10-lb3-em-spektrum',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

const KEY = 'ph:k10n:'
const k = (short: string): string => `${KEY}${short}`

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
      dedupeKey: k(s.key),
      instruction: s.hint ?? 'Wähle die zutreffende Aussage:',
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
      dedupeKey: k(s.key),
      instruction: 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  pairs: Array<[string, string]>
  why: string
  fw: string
  leftTitle?: string
  rightTitle?: string
}

const buildLinks = (pairs: Array<[string, string]>, rng: Rng) => {
  const left = pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
  const rightAll = pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
  const correctLinks: Record<string, string> = {}
  pairs.forEach((_, i) => {
    correctLinks[`l${i}`] = `r${i}`
  })
  return { left, right: shuffled(rng, rightAll), correctLinks }
}

const pm =
  (s: PairSpec) =>
  (rng: Rng): Task =>
    pairMatchTask({
      question: s.q,
      ...buildLinks(s.pairs, rng),
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: k(s.key),
      instruction: 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
    })

/** Ursache-Wirkung-Zuordnung; die Wirkungen werden je Seed gemischt. */
const ce =
  (s: PairSpec) =>
  (rng: Rng): Task =>
    causeEffectTask({
      question: s.q,
      ...buildLinks(s.pairs, rng),
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: k(s.key),
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
    })

interface ValSpec {
  key: string
  q: string
  value: number
  unit?: string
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
      ...(s.unit ? { unit: s.unit } : {}),
      value: s.value,
      solution: `${de(s.value)}${s.unit ? ` ${s.unit}` : ''}`,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: k(s.key),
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
      dedupeKey: k(s.key),
    })

/** Widget-Aufgaben nehmen kein Fachwissen/keinen dedupeKey im Input: hier anhängen. */
const tag = (t: Task, key: string, fw: string): Task => ({ ...t, dedupeKey: k(key), fachwissen: { text: fw } })

// ─── ph-k10-lb3-strahl: Licht als Strahl (Modellgrenzen) ──────────────────────

const strahl: Topic['generate'] = mixedVariants(
  mc({
    key: 'strahl-spalt-streifen',
    q: 'Ein Laserstrahl trifft auf einen sehr engen Spalt von etwa 0,1 mm Breite. Auf dem Schirm dahinter erscheinen mehrere helle und dunkle Streifen. Welche Aussage über die Lichtmodelle trifft zu?',
    right: 'Das Strahlenmodell reicht hier nicht aus; das Streifenmuster erklärt nur das Wellenmodell.',
    wrong: [
      'Das Strahlenmodell erklärt das Muster: Jeder Strahl wird an den Spaltkanten reflektiert.',
      'Das Muster entsteht, weil der Laser aus vielen Lichtstrahlen verschiedener Farben besteht.',
      'Das Strahlenmodell gilt nur im Vakuum, in Luft braucht man grundsätzlich das Wellenmodell.',
    ],
    why: 'Das Strahlenmodell sagt hinter dem Spalt nur einen scharf begrenzten hellen Fleck voraus. Die Streifen entstehen, weil sich die vom Spalt ausgehenden Lichtwellen überlagern (Beugung und Interferenz). Dafür braucht man die Wellenlänge des Lichts.',
    fw: 'Das Strahlenmodell stellt Licht als geradlinige Linie dar und erklärt viele Alltagsbeobachtungen sehr einfach. Das Wellenmodell berücksichtigt zusätzlich die Wellenlänge des Lichts.',
  }),
  ms({
    key: 'strahl-multi-erklaerbar',
    q: 'Welche Beobachtungen lassen sich vollständig mit dem Strahlenmodell des Lichts erklären?',
    right: [
      'Der Mondschatten, der bei einer Sonnenfinsternis über die Erde wandert',
      'Das Spiegelbild einer Kerze in einem ebenen Spiegel',
      'Das umgekehrte Bild auf der Mattscheibe einer Lochkamera',
    ],
    wrong: [
      'Farbige Ringe auf einer dünnen Seifenhaut',
      'Helle und dunkle Streifen hinter einem sehr feinen Gitter',
    ],
    why: 'Schatten, Spiegelung und Lochkamerabild folgen allein daraus, dass sich Licht geradlinig ausbreitet und an Grenzflächen nach festen Regeln zurückgeworfen wird. Farbige Ringe und Streifenmuster entstehen durch Überlagerung von Wellen; das lässt sich mit Strahlen nicht beschreiben.',
    fw: 'Im Strahlenmodell wird ein schmales Lichtbündel als Gerade gezeichnet. Mit diesem Modell kann man Schatten, Reflexion, Brechung und Abbildungen konstruieren. Muster, die auf der Überlagerung von Wellen beruhen, gehören nicht dazu.',
  }),
  pm({
    key: 'strahl-paare-beobachtung',
    q: 'Ordne jeder Beobachtung den Vorgang zu, mit dem man sie im Strahlen- oder Wellenmodell erklärt.',
    pairs: [
      ['Der Schatten eines Fensterkreuzes hat scharfe Ränder.', 'Licht breitet sich in gleichmäßigen Stoffen geradlinig aus.'],
      ['Hinter einem sehr feinen Doppelspalt entsteht ein Streifenmuster.', 'Lichtwellen überlagern sich und verstärken oder schwächen sich.'],
      ['Hinter einem sehr dünnen Draht dringt Licht in den geometrischen Schatten.', 'Lichtwellen werden an engen Hindernissen gebeugt.'],
      ['Ein Lichtbündel knickt beim Eintritt ins Wasser ab.', 'Die Ausbreitungsgeschwindigkeit ändert sich an der Grenzfläche.'],
    ],
    why: 'Der scharfe Schatten und das Abknicken im Wasser lassen sich im Strahlenmodell beschreiben. Streifenmuster und Licht im Schattenraum eines dünnen Drahts zeigen dagegen Wellenverhalten: Interferenz und Beugung.',
    fw: 'Welle und Strahl sind zwei Modelle für dieselbe Sache. Welches Modell geeignet ist, entscheidet man danach, was man erklären will und wie groß Hindernisse oder Öffnungen im Vergleich zur Wellenlänge sind.',
  }),
  mc({
    key: 'strahl-bedingung-oeffnung',
    q: 'Licht der Wellenlänge 600 nm (1 nm = 10⁻⁹ m) geht durch verschiedene Öffnungen. Bei welcher Öffnung beschreibt das Strahlenmodell die Lichtausbreitung am besten?',
    right: 'bei einer Fensteröffnung von 1,2 m Breite',
    wrong: [
      'bei einem Spalt von 0,6 µm Breite',
      'bei einem Spalt von 2 µm Breite',
      'bei einem Spalt von 5 µm Breite',
    ],
    why: 'Die Wellenlänge 600 nm entspricht 0,6 µm. Bei den schmalen Spalten ist die Öffnung nur wenige Wellenlängen breit, dort ist die Beugung deutlich. Beim Fenster ist die Öffnung rund zwei Millionen Wellenlängen breit; das Licht verhält sich praktisch wie geradlinige Strahlen.',
    fw: 'Das Strahlenmodell beschreibt Licht als gerade Linien. Ob es ausreicht, hängt davon ab, wie groß die Abmessungen von Hindernissen und Öffnungen im Vergleich zur Wellenlänge sind. Es gilt 1 µm = 10⁻⁶ m = 1000 nm.',
    hint: 'Wähle die passende Öffnung:',
  }),
  val({
    key: 'strahl-spalt-verhaeltnis',
    q: 'Ein roter Laser sendet Licht der Wellenlänge 650 nm aus (1 nm = 10⁻⁹ m). Im Versuch ist der Spalt 0,13 mm breit (1 mm = 10⁻³ m). Wievielmal so groß wie die Wellenlänge ist die Spaltbreite?',
    value: 200,
    kind: 'integer',
    why: '0,13 mm = 0,13 · 10⁶ nm = 130 000 nm. Dann ist 130 000 nm : 650 nm = 200. Die Spaltbreite beträgt also das 200-Fache der Wellenlänge.',
    fw: 'Um zwei Längen zu vergleichen, rechnet man beide in dieselbe Einheit um. Es gilt 1 mm = 1 000 000 nm. Das Verhältnis aus Spaltbreite und Wellenlänge bestimmt, wie deutlich Beugung auftritt.',
  }),
  val({
    key: 'strahl-haar-wellenlaengen',
    q: 'Ein Haar ist 80 µm dick (1 µm = 10⁻⁶ m). Rotes Licht hat die Wellenlänge 640 nm (1 nm = 10⁻⁹ m). Wie viele Wellenlängen passen nebeneinander in die Haardicke?',
    value: 125,
    kind: 'integer',
    why: '80 µm = 80 000 nm. Es ist 80 000 nm : 640 nm = 125. Die Dicke des Haars entspricht also 125 Wellenlängen.',
    fw: 'Wellenlängen sichtbaren Lichts liegen im Bereich einiger Hundert Nanometer. Es gilt 1 µm = 1000 nm. Mit dem Vergleich "Hindernis : Wellenlänge" schätzt man ab, ob Wellenverhalten eine Rolle spielt.',
  }),
  val({
    key: 'strahl-sonne-laufzeit',
    q: 'Die Sonne ist etwa 1,5·10¹¹ m von der Erde entfernt (1,5·10¹¹ m = 150 Millionen Kilometer). Licht breitet sich mit c = 3,0·10⁸ m/s aus. Wie lange braucht das Sonnenlicht bis zur Erde? Gib die Zeit in Minuten an, gerundet auf eine Nachkommastelle.',
    value: 8.3,
    unit: 'min',
    kind: 'decimal',
    eps: 0.05,
    why: 't = s / c = 1,5·10¹¹ m : 3,0·10⁸ m/s = 500 s. Das sind 500 s : 60 = 8,33 min, gerundet 8,3 min. Wir sehen die Sonne also so, wie sie vor gut acht Minuten war.',
    fw: 'Licht breitet sich mit endlicher Geschwindigkeit aus, im Vakuum mit c = 3,0·10⁸ m/s. Bei gleichförmiger Bewegung gilt t = s / v. Die Zeit erhält man in Sekunden, wenn s in Metern und v in m/s eingesetzt werden.',
  }),
  val({
    key: 'strahl-laser-mond',
    q: 'Ein Laserpuls wird von der Erde zu einem Reflektor auf dem Mond geschickt und kommt nach 2,6 s wieder an. Das Licht breitet sich mit c = 3,0·10⁸ m/s aus. Wie weit ist der Mond entfernt? Gib die Entfernung in Kilometern an.',
    value: 390000,
    unit: 'km',
    kind: 'integer',
    why: 'Der Puls legt in 2,6 s den Hin- und Rückweg zurück: s = c · t = 3,0·10⁸ m/s · 2,6 s = 7,8·10⁸ m. Die einfache Entfernung ist die Hälfte: 3,9·10⁸ m = 390 000 km.',
    fw: 'Bei Laufzeitmessungen legt das Signal den Weg zum Ziel und zurück. Für die Entfernung gilt deshalb s = c · t / 2. Es gilt 1 km = 1000 m.',
  }),
  mc({
    key: 'strahl-lochkamera-beugung',
    q: 'Bei einer Lochkamera wird das Bild zunächst schärfer, wenn man das Loch von 3 mm auf 0,5 mm verkleinert. Verkleinert man es weiter auf 0,02 mm, wird das Bild wieder unschärfer. Was ist die Ursache?',
    right: 'Bei sehr kleinem Loch wird das Licht gebeugt und verteilt sich hinter der Öffnung.',
    wrong: [
      'Durch das winzige Loch kommt zu wenig Licht, deshalb ist das Bild unscharf.',
      'Am Rand des winzigen Lochs wird das Licht mehrfach reflektiert und trifft den Schirm doppelt.',
      'Das Strahlenmodell gilt nur für Öffnungen von mehr als 1 mm Breite, kleinere Löcher lassen kein Licht durch.',
    ],
    why: 'Zuerst wirkt das Strahlenmodell: Je kleiner das Loch, desto weniger Strahlen eines Gegenstandspunkts erreichen verschiedene Bildpunkte, das Bild wird schärfer. Wird das Loch nur noch wenige Zehntel Millimeter klein, wird die Beugung des Lichts am Rand sichtbar und verwischt das Bild wieder. Zu wenig Licht macht das Bild nur dunkler, nicht unschärfer.',
    fw: 'Eine Lochkamera bildet Gegenstände ohne Linse ab: Von jedem Punkt des Gegenstands gelangt nur ein schmales Lichtbündel durch das Loch auf den Schirm. Die Größe des Lochs bestimmt Schärfe und Helligkeit des Bildes.',
  }),
  srt({
    key: 'strahl-sort-groessen',
    q: 'Ordne die Längen nach ihrer Größe. Beginne mit der kleinsten.',
    inOrder: [
      'Atomdurchmesser: 0,1 nm',
      'Wellenlänge von grünem Licht: 550 nm',
      'Bakterium: 2 µm',
      'Haardicke: 70 µm',
      'Sandkorn: 0,5 mm',
    ],
    why: 'Zum Vergleichen rechnet man alles in nm um: 0,1 nm; 550 nm; 2 µm = 2000 nm; 70 µm = 70 000 nm; 0,5 mm = 500 000 nm. Die Wellenlänge des Lichts liegt zwischen Atom und Bakterium; Haar und Sandkorn sind für Licht große Hindernisse.',
    fw: 'Beim Vergleich von Längen mit verschiedenen Einheiten rechnet man zuerst alle Werte in dieselbe Einheit um. Es gilt 1 µm = 1000 nm und 1 mm = 1000 µm. Ob sich Licht als Strahl oder als Welle zeigt, hängt vom Größenverhältnis ab.',
  }),
  ce({
    key: 'strahl-ce-bedingung-wirkung',
    q: 'Ordne jedem Versuchsaufbau die zu erwartende Beobachtung zu.',
    pairs: [
      ['Sonnenlicht fällt an einem 5 cm breiten Brett vorbei.', 'Der Schatten hat einen klaren, geraden Rand.'],
      ['Ein Laser leuchtet durch einen Spalt von 0,05 mm Breite.', 'Auf dem Schirm erscheinen Beugungsstreifen.'],
      ['Ein Laser leuchtet durch zwei sehr enge Spalte dicht nebeneinander.', 'Ein regelmäßiges Muster aus hellen und dunklen Streifen entsteht.'],
      ['Ein Lichtbündel trifft schräg auf eine Glasplatte.', 'Das Bündel ändert beim Eintritt seine Richtung.'],
    ],
    why: 'Bei großen Hindernissen genügt das Strahlenmodell: gerader Schattenrand, Richtungsänderung durch Brechung. Bei Öffnungen von der Größenordnung weniger Hundert Wellenlängen oder kleiner zeigt sich das Wellenverhalten durch Beugung und Interferenz.',
    fw: 'Ein Hindernis oder eine Öffnung zeigt Wellenverhalten, wenn ihre Abmessungen nicht mehr sehr groß gegenüber der Wellenlänge sind. Ein Spalt und ein Doppelspalt erzeugen auf einem Schirm Muster, die man mit Strahlen nicht vorhersagen kann.',
    leftTitle: 'Versuchsaufbau',
    rightTitle: 'Beobachtung',
  }),
  ms({
    key: 'strahl-modell-aussagen',
    q: 'Welche Aussagen über physikalische Modelle wie das Strahlenmodell des Lichts sind richtig?',
    right: [
      'Ein Modell vereinfacht die Wirklichkeit und gilt nur in einem bestimmten Bereich.',
      'Widerspricht eine Beobachtung dem Modell, muss man das Modell einschränken oder durch ein besseres ersetzen.',
      'Man wählt das einfachste Modell, das die gerade untersuchte Beobachtung noch richtig beschreibt.',
    ],
    wrong: [
      'Ein Modell ist ein exaktes Abbild der Natur und gilt deshalb immer.',
      'Zwei Modelle für dasselbe Licht schließen sich aus; nur eines darf verwendet werden.',
    ],
    why: 'Das Strahlenmodell und das Wellenmodell ergänzen sich: Für Schatten und Linsen genügen Strahlen, für Beugung und Interferenz braucht man Wellen. Modelle sind Werkzeuge mit einem Gültigkeitsbereich, keine vollständigen Abbilder der Natur.',
    fw: 'Ein physikalisches Modell hebt bestimmte Eigenschaften hervor und lässt andere weg. Es wird an Experimenten geprüft. Für Licht verwendet man je nach Fragestellung das Strahlenmodell oder das Wellenmodell.',
  }),
)

// ─── ph-k10-lb3-brechung: Brechung ────────────────────────────────────────────

const brechung: Topic['generate'] = mixedVariants(
  () =>
    tag(
      angleProtractorTask({
        question:
          'Ein Lichtstrahl trifft unter dem Einfallswinkel 40° auf eine Wasseroberfläche. Die Abbildung zeigt den Winkel zwischen dem Lot und dem gebrochenen Strahl im Wasser. Miss diesen Brechungswinkel β.',
        mode: 'measure',
        angle: 29,
        tolerance: 2,
        solution: '29°',
        explanation:
          'Der gemessene Brechungswinkel beträgt etwa 29°. Er ist kleiner als der Einfallswinkel von 40°: Beim Übergang von Luft in Wasser wird der Strahl zum Lot hin gebrochen.',
      }),
      'brechung-messen-wasser',
      'Einfallswinkel und Brechungswinkel misst man immer zwischen dem Strahl und dem Einfallslot, nicht zur Grenzfläche. Das Lot steht im Auftreffpunkt senkrecht auf der Grenzfläche.',
    ),
  () =>
    tag(
      angleProtractorTask({
        question:
          'Ein Lichtstrahl verlässt eine Glasplatte und läuft in die Luft. Im Glas trifft er unter dem Winkel 25° zum Lot auf die Grenzfläche. Die Abbildung zeigt den Winkel zwischen dem Lot und dem Strahl in der Luft. Miss diesen Winkel.',
        mode: 'measure',
        angle: 39,
        tolerance: 2,
        solution: '39°',
        explanation:
          'In der Luft beträgt der Winkel zum Lot etwa 39°. Er ist größer als der Winkel von 25° im Glas: Beim Übergang aus dem Glas in die Luft wird der Strahl vom Lot weg gebrochen.',
      }),
      'brechung-messen-glas-luft',
      'Auch beim Übergang aus Glas in Luft misst man beide Winkel zwischen dem Strahl und dem Einfallslot, nie zur Grenzfläche. Das Lot steht im Auftreffpunkt senkrecht auf der Grenzfläche.',
    ),
  mc({
    key: 'brechung-luft-glas-richtung',
    q: 'Ein Lichtstrahl geht schräg von Luft in Kronglas über. Was geschieht mit seiner Richtung?',
    right: 'Er wird zum Lot hin gebrochen, weil sich Licht im Glas langsamer ausbreitet als in Luft.',
    wrong: [
      'Er wird vom Lot weg gebrochen, weil Glas dichter ist und das Licht abstößt.',
      'Er behält seine Richtung, solange der Einfallswinkel kleiner als 45° ist.',
      'Er wird zur Grenzfläche hin gebrochen, weil sich Licht im Glas schneller ausbreitet.',
    ],
    why: 'Im Glas ist die Lichtgeschwindigkeit kleiner als in Luft. Trifft ein Lichtbündel schräg auf die Grenzfläche, wird es deshalb zum Lot hin abgelenkt. Der Brechungswinkel ist dann kleiner als der Einfallswinkel.',
    fw: 'Beim Übergang in einen anderen durchsichtigen Stoff ändert Licht seine Ausbreitungsgeschwindigkeit. Trifft es schräg auf die Grenzfläche, ändert sich dabei auch die Richtung. Winkel werden vom Einfallslot aus gemessen.',
  }),
  val({
    key: 'brechung-ablenkung-wasser',
    q: 'Die Tabelle zeigt Messwerte für den Übergang von Luft in Wasser: Einfallswinkel α = 20° gehört zu β = 14,9°, α = 40° zu β = 28,9°, α = 60° zu β = 40,6°. Um wie viel Grad wird ein Lichtstrahl abgelenkt, der unter α = 60° einfällt? (Ablenkung = Einfallswinkel − Brechungswinkel)',
    value: 19.4,
    unit: '°',
    kind: 'decimal',
    eps: 0.05,
    why: 'Für α = 60° gehört in der Tabelle β = 40,6°. Die Ablenkung beträgt 60° − 40,6° = 19,4°.',
    fw: 'Die Ablenkung eines Lichtstrahls beim Übergang ist die Differenz aus Einfallswinkel und Brechungswinkel. Je schräger der Strahl auf die Grenzfläche trifft, desto stärker wird er abgelenkt.',
  }),
  val({
    key: 'brechung-brechzahl-sinus',
    q: 'Licht geht von Luft in eine unbekannte Flüssigkeit über. Gemessen werden α = 45° und β = 30°. Es gilt sin 45° = 0,71 und sin 30° = 0,50. Berechne die Brechzahl der Flüssigkeit und gib sie auf eine Nachkommastelle gerundet an.',
    value: 1.4,
    kind: 'decimal',
    eps: 0.05,
    why: 'n = sin 45° : sin 30° = 0,71 : 0,50 = 1,42. Gerundet ergibt sich n = 1,4. Die Flüssigkeit bricht das Licht ähnlich wie ein Öl.',
    fw: 'Für den Übergang aus Luft in einen Stoff gilt das Brechungsgesetz sin α : sin β = n. Die Brechzahl n ist eine Stoffgröße ohne Einheit. Je größer n ist, desto stärker wird Licht zum Lot hin gebrochen.',
  }),
  val({
    key: 'brechung-kleine-winkel',
    q: 'Für Plexiglas misst man bei Einfall aus Luft α = 10° und β = 6,7°. Schätze die Brechzahl für kleine Winkel ab und gib sie auf eine Nachkommastelle gerundet an.',
    value: 1.5,
    kind: 'decimal',
    eps: 0.05,
    why: 'n ≈ α : β = 10° : 6,7° = 1,49. Gerundet ergibt sich n = 1,5. Der genaue Wert für Plexiglas liegt bei 1,49.',
    fw: 'Für kleine Winkel ist der Sinus eines Winkels fast proportional zum Winkel selbst. Deshalb kann man dort die Brechzahl näherungsweise aus dem Verhältnis der Winkel bestimmen. Für große Winkel gilt diese Näherung nicht.',
  }),
  val({
    key: 'brechung-geschwindigkeit-diamant',
    q: 'Die Brechzahl von Diamant beträgt n = 2,4. Mit welcher Geschwindigkeit breitet sich Licht in Diamant aus? Rechne mit c = 3,0·10⁸ m/s und gib das Ergebnis in der Einheit 10⁸ m/s an.',
    value: 1.25,
    unit: '10⁸ m/s',
    kind: 'decimal',
    eps: 0.01,
    why: 'v = c / n = 3,0·10⁸ m/s : 2,4 = 1,25·10⁸ m/s. In Diamant ist Licht also weniger als halb so schnell wie im Vakuum.',
    fw: 'Die Brechzahl n eines Stoffes ist das Verhältnis der Lichtgeschwindigkeit im Vakuum zur Lichtgeschwindigkeit im Stoff: n = c / v. Daraus folgt v = c / n.',
  }),
  ms({
    key: 'brechung-multi-aussagen',
    q: 'Welche Aussagen über die Brechung von Licht an der Grenzfläche zwischen Luft und Wasser sind richtig?',
    right: [
      'Beim Übergang von Luft in Wasser wird ein schräg einfallender Strahl zum Lot hin gebrochen.',
      'Bei senkrechtem Einfall (α = 0°) ändert der Strahl seine Richtung nicht.',
      'Die Frequenz des Lichts ist im Wasser dieselbe wie in der Luft.',
    ],
    wrong: [
      'Beim Übergang von Wasser in Luft wird ein schräg einfallender Strahl zum Lot hin gebrochen.',
      'Der Brechungswinkel ist bei jedem Einfallswinkel gleich dem Einfallswinkel.',
    ],
    why: 'Von Luft in Wasser (langsameres Licht) wird zum Lot hin, von Wasser in Luft vom Lot weg gebrochen. Bei α = 0° fällt der Strahl entlang des Lots und bleibt gerade. Die Frequenz bleibt erhalten; nur Geschwindigkeit und Wellenlänge ändern sich.',
    fw: 'Die Brechzahl eines Stoffes gibt an, wie stark er Licht gegenüber dem Vakuum verlangsamt. Beim Übergang in einen anderen Stoff ändern sich Ausbreitungsgeschwindigkeit und Wellenlänge des Lichts.',
  }),
  val({
    key: 'brechung-umkehrbarkeit',
    q: 'Für Luft → Wasser gilt: Zum Einfallswinkel 40° gehört der Brechungswinkel 28,9°. Ein Taucher sendet im Wasser einen Lichtstrahl unter 28,9° zum Lot gegen die Wasseroberfläche. Unter welchem Winkel zum Lot verlässt der Strahl das Wasser?',
    value: 40,
    unit: '°',
    kind: 'integer',
    why: 'Lichtwege sind umkehrbar: Läuft der Strahl denselben Weg zurück, treten dieselben Winkel auf, nur in umgekehrter Rolle. Der Strahl verlässt das Wasser also unter 40° zum Lot und wird dabei vom Lot weg gebrochen.',
    fw: 'Einfallswinkel und Brechungswinkel werden vom Einfallslot aus gemessen. Eine Winkeltabelle gehört zu einem bestimmten Stoffpaar, hier Luft und Wasser.',
  }),
  ce({
    key: 'brechung-ce-uebergang-richtung',
    q: 'Ordne jedem Übergang die Brechungsrichtung zu.',
    pairs: [
      ['Luft → Kronglas, schräger Einfall', 'Der Strahl wird zum Lot hin gebrochen.'],
      ['Kronglas → Luft, schräger Einfall', 'Der Strahl wird vom Lot weg gebrochen.'],
      ['Luft → Wasser, senkrechter Einfall', 'Der Strahl ändert seine Richtung nicht.'],
    ],
    why: 'Entscheidend ist, ob das Licht in einen Stoff mit größerer oder kleinerer Brechzahl (langsameres oder schnelleres Licht) übergeht. Bei senkrechtem Einfall liegt der Strahl auf dem Lot und wird nicht abgelenkt.',
    fw: 'Die Richtung der Brechung hängt davon ab, in welchem der beiden Stoffe sich das Licht langsamer ausbreitet. Einen Sonderfall bilden Strahlen, die entlang des Einfallslots verlaufen.',
    leftTitle: 'Übergang',
    rightTitle: 'Brechungsrichtung',
  }),
  srt({
    key: 'brechung-sort-geschwindigkeit',
    q: 'Ordne die Stoffe nach der Ausbreitungsgeschwindigkeit des Lichts in ihnen. Beginne mit dem Stoff, in dem sich das Licht am schnellsten ausbreitet.',
    inOrder: [
      'Luft (n = 1,00)',
      'Wasser (n = 1,33)',
      'Kronglas (n = 1,50)',
      'Flintglas (n = 1,70)',
      'Diamant (n = 2,42)',
    ],
    why: 'Die Lichtgeschwindigkeit im Stoff ist v = c / n. Je größer die Brechzahl, desto kleiner ist v. Die Reihenfolge nach abnehmender Geschwindigkeit entspricht deshalb der Reihenfolge nach zunehmender Brechzahl.',
    fw: 'Zwischen Brechzahl n und Lichtgeschwindigkeit v im Stoff besteht der Zusammenhang n = c / v mit der Lichtgeschwindigkeit c im Vakuum. Eine große Brechzahl bedeutet ein stark verlangsamtes Licht.',
  }),
  pm({
    key: 'brechung-paare-begriffe',
    q: 'Ordne die Begriffe der Brechung ihrer Bedeutung zu.',
    pairs: [
      ['Einfallslot', 'Gerade, die im Auftreffpunkt senkrecht auf der Grenzfläche steht'],
      ['Einfallswinkel α', 'Winkel zwischen dem einfallenden Strahl und dem Lot'],
      ['Brechungswinkel β', 'Winkel zwischen dem gebrochenen Strahl und dem Lot'],
      ['Brechzahl n', 'Verhältnis der Lichtgeschwindigkeit im Vakuum zu der im Stoff'],
    ],
    why: 'Winkel werden bei der Brechung nie zur Grenzfläche selbst, sondern immer zum Einfallslot gemessen. Die Brechzahl ist als c / v definiert und hat keine Einheit.',
    fw: 'Zur Beschreibung der Brechung benutzt man das Einfallslot als Bezugslinie. Alle Winkel liegen zwischen einem Strahl und dem Lot. Strahl, Lot und gebrochener Strahl liegen in einer Ebene.',
  }),
  mc({
    key: 'brechung-planplatte',
    q: 'Ein Lichtstrahl trifft schräg auf eine dicke Glasplatte mit zwei parallelen Flächen und tritt auf der anderen Seite wieder in die Luft aus. Wie verläuft er nach der Platte?',
    right: 'Er läuft parallel zum einfallenden Strahl, ist aber seitlich versetzt.',
    wrong: [
      'Er liegt genau in der Verlängerung des einfallenden Strahls, ohne Versatz.',
      'Er läuft unter einem größeren Winkel zum Lot als der einfallende Strahl.',
      'Er wird zum Lot hin geknickt, weil er zweimal gebrochen wurde.',
    ],
    why: 'An der ersten Fläche wird der Strahl zum Lot hin gebrochen, an der zweiten um denselben Betrag vom Lot weg. Weil die Flächen parallel sind, hat er nach der Platte wieder die ursprüngliche Richtung, ist aber seitlich verschoben.',
    fw: 'Bei einer Platte mit parallelen Flächen sind die Einfallslote an beiden Flächen parallel. Der Strahl wird an jeder der beiden Flächen nach dem Brechungsgesetz gebrochen.',
  }),
  mc({
    key: 'brechung-wellenfront',
    q: 'Welche Vorstellung erklärt die Brechung des Lichts mit dem Wellenmodell?',
    right:
      'Der Teil der Wellenfront, der zuerst in den neuen Stoff eintritt, wird dort langsamer; dadurch schwenkt die Wellenfront und mit ihr der Strahl.',
    wrong: [
      'Ein Teil des Lichts wird an der Grenzfläche verschluckt, der Rest schwenkt dadurch ab.',
      'Im neuen Stoff ändert sich die Frequenz des Lichts, deshalb ändert sich die Richtung.',
      'Die Grenzfläche zieht die Lichtteilchen an, bis sie senkrecht darauf zulaufen.',
    ],
    why: 'Trifft eine ebene Wellenfront schräg auf die Grenzfläche, erreicht ein Ende der Front den Stoff zuerst und wird dort langsamer, während der andere Teil noch mit der alten Geschwindigkeit läuft. Die Front schwenkt und die Ausbreitungsrichtung ändert sich. Die Frequenz bleibt dabei gleich.',
    fw: 'Eine Wellenfront ist eine Fläche, auf der alle Punkte gleichzeitig dieselbe Schwingungsphase haben. Der Strahl steht senkrecht auf der Wellenfront. Ändert sich die Geschwindigkeit der Welle in einem Teil der Front, dreht sich die Front.',
  }),
)

// ─── ph-k10-lb3-totalreflexion: Totalreflexion und Lichtleitkabel ─────────────

const totalreflexion: Topic['generate'] = mixedVariants(
  mc({
    key: 'total-bedingungen',
    q: 'Unter welchen Bedingungen tritt an einer Grenzfläche Totalreflexion auf?',
    right:
      'Das Licht kommt aus dem Stoff mit der größeren Brechzahl und trifft unter einem Winkel auf, der größer als der Grenzwinkel ist.',
    wrong: [
      'Das Licht kommt aus dem Stoff mit der kleineren Brechzahl und trifft sehr flach auf die Grenzfläche.',
      'Das Licht kommt aus dem Stoff mit der größeren Brechzahl und trifft unter einem Winkel auf, der kleiner als der Grenzwinkel ist.',
      'Das Licht trifft aus Luft unter einem großen Einfallswinkel auf eine Glasplatte.',
    ],
    why: 'Totalreflexion gibt es nur beim Übergang in einen Stoff mit kleinerer Brechzahl (vom Lot weg gebrochen). Ab dem Grenzwinkel wäre der Brechungswinkel 90° oder größer; dann tritt kein Licht mehr aus und der gesamte Strahl wird reflektiert. Aus Luft in Glas ist das nie möglich, weil der Strahl dort zum Lot hin gebrochen wird.',
    fw: 'Wird an einer Grenzfläche das gesamte Licht zurückgeworfen und tritt kein gebrochener Strahl aus, spricht man von Totalreflexion. Der zugehörige Grenzwinkel hängt von den beiden beteiligten Stoffen ab.',
  }),
  ms({
    key: 'total-multi-tabelle-45',
    q: 'Grenzwinkel der Totalreflexion gegen Luft: Eis 50°, Wasser 49°, Plexiglas 42°, Kronglas 42°, Diamant 24°. Ein Lichtstrahl trifft im jeweiligen Stoff von innen unter 45° auf die Grenzfläche zur Luft. In welchen Stoffen wird er vollständig reflektiert?',
    right: ['Plexiglas', 'Kronglas', 'Diamant'],
    wrong: ['Eis', 'Wasser'],
    why: 'Totalreflexion tritt auf, wenn der Einfallswinkel größer als der Grenzwinkel ist. 45° ist größer als 42° und als 24°, aber kleiner als 49° und 50°. In Eis und Wasser tritt deshalb noch ein Teil des Lichts aus, der Rest wird nur teilweise reflektiert.',
    fw: 'Der Grenzwinkel ist der größte Einfallswinkel, bei dem noch ein gebrochener Strahl in den Stoff mit der kleineren Brechzahl austritt. Stoffe mit großer Brechzahl haben einen kleinen Grenzwinkel gegen Luft.',
  }),
  () =>
    tag(
      coordinateClickTask({
        question:
          'In einem Kronglasblock (Grenzwinkel gegen Luft: 42°) läuft ein Lichtstrahl von der markierten Lichtquelle bei (−3|−3) zum Ursprung. Die x-Achse ist die Grenzfläche (oben Luft, unten Glas), die y-Achse ist das Einfallslot. Der Einfallswinkel beträgt 45°. Tippe auf einen Rasterpunkt, durch den der Strahl nach dem Auftreffen läuft.',
        x: 1,
        y: -1,
        xRange: [-5, 5],
        yRange: [-5, 5],
        markers: [{ x: -3, y: -3, label: 'Lichtquelle' }],
        guide: { from: { x: -3, y: -3 }, to: { x: 0, y: 0 } },
        solutionRay: { from: { x: 0, y: 0 }, to: { x: 3, y: -3 } },
        acceptForwardRay: { from: { x: 0, y: 0 }, through: { x: 1, y: -1 } },
        solution: 'Der Strahl wird total reflektiert und läuft durch (1|−1) weiter, zum Beispiel auch durch (2|−2).',
        explanation:
          'Der Einfallswinkel 45° ist größer als der Grenzwinkel 42°. Es gibt keinen gebrochenen Strahl; der Strahl wird nach dem Reflexionsgesetz mit gleichem Winkel zum Lot zurückgeworfen und läuft nach rechts unten weiter, durch (1|−1).',
        instruction: 'Tippe auf einen Rasterpunkt des Strahls nach dem Auftreffen:',
      }),
      'total-koord-glas-45',
      'Winkel werden zwischen Strahl und Einfallslot gemessen. An einer Grenzfläche kann Licht reflektiert und gebrochen werden; ob und in welchem Maß, entscheidet der Vergleich des Einfallswinkels mit dem Grenzwinkel.',
    ),
  () =>
    tag(
      coordinateClickTask({
        question:
          'In einem Aquarium läuft ein Lichtstrahl im Wasser (Grenzwinkel gegen Luft: 49°) von der markierten Lichtquelle bei (−4|−2) zum Ursprung. Die x-Achse ist die Wasseroberfläche (oben Luft, unten Wasser), die y-Achse ist das Einfallslot. Der Einfallswinkel beträgt etwa 63°. Tippe auf einen Rasterpunkt, durch den der Strahl nach dem Auftreffen läuft.',
        x: 2,
        y: -1,
        xRange: [-5, 5],
        yRange: [-4, 4],
        markers: [{ x: -4, y: -2, label: 'Lichtquelle' }],
        guide: { from: { x: -4, y: -2 }, to: { x: 0, y: 0 } },
        solutionRay: { from: { x: 0, y: 0 }, to: { x: 4, y: -2 } },
        acceptForwardRay: { from: { x: 0, y: 0 }, through: { x: 2, y: -1 } },
        solution: 'Der Strahl wird total reflektiert und läuft durch (2|−1) weiter, zum Beispiel auch durch (4|−2).',
        explanation:
          'Der Einfallswinkel von etwa 63° ist größer als der Grenzwinkel 49°. Das Licht tritt nicht in die Luft aus, sondern wird an der Wasseroberfläche wie an einem Spiegel zurückgeworfen. Der reflektierte Strahl verläuft spiegelbildlich zum Lot und geht durch (2|−1).',
        instruction: 'Tippe auf einen Rasterpunkt des Strahls nach dem Auftreffen:',
      }),
      'total-koord-wasser-63',
      'Ob ein Strahl austritt oder reflektiert wird, entscheidet der Vergleich von Einfallswinkel und Grenzwinkel. Der Einfallswinkel wird zwischen Strahl und Einfallslot gemessen.',
    ),
  val({
    key: 'total-laufzeit-kabel-2km',
    q: 'Ein Lichtleitkabel ist 2,0 km lang. Der Glaskern hat die Brechzahl n = 1,5. Das Licht legt etwa die Länge des Kabels zurück. Wie lange braucht ein Lichtpuls durch das Kabel? Rechne mit c = 3,0·10⁸ m/s und gib die Zeit in Mikrosekunden an (1 µs = 10⁻⁶ s).',
    value: 10,
    unit: 'µs',
    kind: 'integer',
    why: 'Im Kern gilt v = c / n = 3,0·10⁸ m/s : 1,5 = 2,0·10⁸ m/s. Die Laufzeit ist t = s / v = 2000 m : 2,0·10⁸ m/s = 1,0·10⁻⁵ s = 10 µs.',
    fw: 'In einem Stoff mit der Brechzahl n breitet sich Licht mit der Geschwindigkeit v = c / n aus. Bei gleichförmiger Bewegung gilt t = s / v.',
  }),
  val({
    key: 'total-laufzeit-kabel-tiefsee',
    q: 'Ein Glasfaserkabel durch den Atlantik ist 6000 km lang. Der Kern hat die Brechzahl n = 1,5. Wie lange braucht ein Lichtpuls durch das Kabel, wenn man den Weg als gerade annimmt? Rechne mit c = 3,0·10⁸ m/s und gib die Zeit in Millisekunden an (1 ms = 10⁻³ s).',
    value: 30,
    unit: 'ms',
    kind: 'integer',
    why: 'Die Geschwindigkeit im Kern ist v = c / n = 2,0·10⁸ m/s. Die Strecke beträgt 6000 km = 6,0·10⁶ m. Dann ist t = 6,0·10⁶ m : 2,0·10⁸ m/s = 0,030 s = 30 ms.',
    fw: 'Die Signallaufzeit in einem Kabel hängt von der Brechzahl des Kerns ab, denn dort ist das Licht langsamer als im Vakuum. Es gilt v = c / n und t = s / v. Es gilt 1 km = 1000 m.',
  }),
  pm({
    key: 'total-paare-anwendungen',
    q: 'Ordne jeder Anwendung die passende Wirkungsweise zu.',
    pairs: [
      ['Umlenkprisma im Fernglas', 'Totalreflexion an der schrägen Glasfläche ersetzt einen Spiegel.'],
      ['Endoskop in der Medizin', 'Licht wird in dünnen Glasfasern um Kurven geleitet.'],
      ['Rückstrahler am Fahrrad', 'Kleine Prismen werfen das Licht durch mehrfache Totalreflexion zur Lichtquelle zurück.'],
      ['Datenkabel unter dem Meer', 'Lichtpulse laufen durch Totalreflexion im Glaskern über weite Strecken.'],
    ],
    why: 'In allen vier Geräten wird Licht an der Grenzfläche zwischen Glas und Luft oder zwischen Kern und Mantel total reflektiert. Dabei geht fast kein Licht verloren, anders als bei einem Metallspiegel.',
    fw: 'Totalreflexion verlustarm zu nutzen, ist der Vorteil gegenüber verspiegelten Flächen. Sie tritt im Glas auf, wenn Licht aus dem Glas unter einem genügend großen Winkel auf die Grenzfläche trifft.',
  }),
  srt({
    key: 'total-sort-grenzwinkel',
    q: 'Ordne die Stoffe nach der Größe ihres Grenzwinkels der Totalreflexion gegen Luft. Beginne mit dem kleinsten Grenzwinkel.',
    inOrder: ['Diamant (n = 2,42)', 'Flintglas (n = 1,70)', 'Kronglas (n = 1,50)', 'Wasser (n = 1,33)'],
    why: 'Je größer die Brechzahl, desto kleiner ist der Grenzwinkel gegen Luft. Die Grenzwinkel betragen etwa 24° (Diamant), 36° (Flintglas), 42° (Kronglas) und 49° (Wasser).',
    fw: 'Der Grenzwinkel gegen Luft ist für jeden Stoff verschieden und lässt sich aus der Brechzahl berechnen. Eine Tabelle der Grenzwinkel genügt zum Vergleichen verschiedener Stoffe.',
  }),
  mc({
    key: 'total-lichtleiter-aufbau',
    q: 'Eine Glasfaser besteht aus einem Kern und einem Mantel aus Glas. Wie müssen sich die Brechzahlen unterscheiden, damit das Licht im Kern geführt wird?',
    right: 'Der Kern hat eine größere Brechzahl als der Mantel, so tritt an der Grenze zum Mantel Totalreflexion auf.',
    wrong: [
      'Der Mantel hat eine größere Brechzahl als der Kern, dadurch wird das Licht in den Kern zurückgebogen.',
      'Kern und Mantel haben dieselbe Brechzahl, der Mantel schützt den Kern nur vor Kratzern.',
      'Der Mantel ist verspiegelt, die Brechzahlen von Kern und Mantel spielen keine Rolle.',
    ],
    why: 'Totalreflexion gibt es nur, wenn das Licht aus dem Stoff mit der größeren Brechzahl auf die Grenzfläche trifft. Deshalb muss der Kern die größere Brechzahl haben. Sind beide Brechzahlen gleich, gibt es keine Grenze für das Licht und es tritt in den Mantel über.',
    fw: 'Bei Lichtleitern verläuft das Licht im Kern und wird an der Grenzfläche zum Mantel reflektiert. Der Mantel schützt den Kern und legt die Grenzfläche fest, an der das Licht geführt wird.',
  }),
  mc({
    key: 'total-lichtleiter-biegung',
    q: 'Wird ein Lichtleiter zu stark geknickt, tritt an der Knickstelle seitlich Licht aus der Faser aus. Wie lässt sich das erklären?',
    right: 'An der Knickstelle trifft das Licht unter einem Winkel auf die Grenzfläche zum Mantel, der kleiner als der Grenzwinkel ist.',
    wrong: [
      'Beim Knicken wird der Kern dichter und verschluckt dadurch einen Teil des Lichts.',
      'Das Licht wird in der Knickstelle schneller und verlässt deshalb die Faser.',
      'An einer Knickstelle gilt das Reflexionsgesetz nicht mehr, deshalb geht Licht verloren.',
    ],
    why: 'In einer geraden Faser trifft das Licht stets flach auf die Grenzfläche, also über dem Grenzwinkel. In einer engen Biegung ändert sich die Lage der Grenzfläche, der Einfallswinkel wird dort kleiner als der Grenzwinkel und ein Teil des Lichts wird gebrochen und tritt aus.',
    fw: 'Ob an der Grenzfläche zwischen Kern und Mantel Totalreflexion eintritt, hängt vom Einfallswinkel ab. Die Lage der Grenzfläche zum Lichtstrahl ändert sich, wenn die Faser gebogen wird. Deshalb dürfen Glasfasern einen Mindest-Biegeradius nicht unterschreiten.',
  }),
  ce({
    key: 'total-ce-einfallswinkel',
    q: 'Das Licht läuft in Glas auf die Grenzfläche zur Luft. Ordne jedem Einfallswinkel das Ergebnis zu.',
    pairs: [
      ['Einfallswinkel kleiner als der Grenzwinkel', 'Ein Teil des Lichts tritt gebrochen aus, der Rest wird reflektiert.'],
      ['Einfallswinkel genau gleich dem Grenzwinkel', 'Der gebrochene Strahl verläuft gerade noch entlang der Grenzfläche.'],
      ['Einfallswinkel größer als der Grenzwinkel', 'Das gesamte Licht wird in das Glas zurückgeworfen.'],
    ],
    why: 'Unterhalb des Grenzwinkels gibt es immer einen gebrochenen und einen reflektierten Strahl. Beim Grenzwinkel selbst beträgt der Brechungswinkel 90°, der gebrochene Strahl läuft an der Grenzfläche entlang. Darüber gibt es keinen gebrochenen Strahl mehr.',
    fw: 'An jeder Grenzfläche wird ein Teil des Lichts reflektiert und ein Teil gebrochen. Mit wachsendem Einfallswinkel wird der Brechungswinkel beim Übergang vom Glas in die Luft immer größer.',
    leftTitle: 'Einfallswinkel',
    rightTitle: 'Ergebnis',
  }),
  () =>
    tag(
      angleProtractorTask({
        question:
          'Ein Lichtstrahl läuft durch den Mittelpunkt eines Halbzylinders aus Flintglas und trifft von innen auf die ebene Fläche. Bei einem bestimmten Einfallswinkel verläuft der austretende Strahl gerade noch an der ebenen Fläche entlang. Die Abbildung zeigt den Winkel zwischen dem Lot und dem einfallenden Strahl. Miss diesen Grenzwinkel.',
        mode: 'measure',
        angle: 36,
        tolerance: 2,
        solution: '36°',
        explanation:
          'Der gemessene Winkel beträgt etwa 36°. Das ist der Grenzwinkel der Totalreflexion von Flintglas gegen Luft. Bei größeren Einfallswinkeln tritt kein Licht mehr aus, es wird vollständig zurückgeworfen.',
      }),
      'total-messen-grenzwinkel-flintglas',
      'Der Grenzwinkel der Totalreflexion ist der Einfallswinkel, bei dem der Brechungswinkel 90° beträgt. Man misst ihn zwischen dem Einfallslot und dem einfallenden Strahl.',
    ),
  mc({
    key: 'total-taucher-boden',
    q: 'Ein Taucher blickt von unten sehr flach gegen die ruhige Wasseroberfläche. Dort sieht er keinen Himmel, sondern ein spiegelndes Bild des Meeresbodens. Wie lässt sich das erklären?',
    right: 'Das Licht vom Boden trifft unter einem Winkel größer als der Grenzwinkel auf die Oberfläche und wird vollständig zurückgeworfen.',
    wrong: [
      'Eine ruhige Wasseroberfläche wirkt aus jedem Blickwinkel wie ein ebener Spiegel.',
      'Das Licht vom Boden wird zur Wasseroberfläche hin gebrochen und bleibt dort hängen.',
      'Bei flachem Blick wird das Wasser optisch dichter und lässt kein Licht durch.',
    ],
    why: 'Das Licht vom Meeresboden läuft im Wasser (größere Brechzahl) zur Oberfläche. Trifft es sehr flach, also unter einem Winkel größer als etwa 49°, kann es nicht mehr in die Luft austreten und wird total reflektiert. Bei steilerem Blick sieht der Taucher dagegen den Himmel.',
    fw: 'Beim Übergang aus dem Wasser in die Luft wird Licht vom Lot weg gebrochen. An einer ruhigen Wasseroberfläche wird außerdem immer ein kleiner Teil des Lichts reflektiert.',
  }),
)

// ─── ph-k10-lb3-linse: Sammellinse ────────────────────────────────────────────

const linse: Topic['generate'] = mixedVariants(
  () =>
    tag(
      rayDiagramTask({
        question:
          "Eine Kerze (Pfeil, 2 cm hoch) steht 8 cm vor einer Sammellinse mit der Brennweite 4 cm (1 Kästchen = 1 cm; F und F' sind markiert). Markiere die Lage des Bildes der Pfeilspitze.",
        element: 'convexLens',
        mode: 'image',
        objectDistance: 8,
        objectHeight: 2,
        focalLength: 4,
        solution: 'Das Bild der Pfeilspitze liegt 8 Kästchen hinter der Linse und 2 Kästchen unter der Achse.',
        explanation:
          'Aus 1/f = 1/g + 1/b folgt 1/b = 1/4 cm − 1/8 cm = 1/8 cm, also b = 8 cm. Der Abbildungsmaßstab b/g ist 1: Das Bild ist ebenso hoch wie der Gegenstand und steht auf dem Kopf. Die Spitze liegt deshalb 2 Kästchen unter der Achse.',
      }),
      'linse-bild-2f',
      "Bei der Konstruktion liegt das Bild dort, wo sich Parallel-, Brennpunkt- und Mittelpunktstrahl hinter der Linse schneiden. Die Abbildungsgleichung 1/f = 1/g + 1/b liefert dieselbe Lage durch Rechnung.",
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Ein Dia (Pfeil, 1 cm hoch) steht 3 cm vor einer Sammellinse mit der Brennweite 2 cm (1 Kästchen = 1 cm; F und F' sind markiert). Markiere die Lage des Bildes der Pfeilspitze.",
        element: 'convexLens',
        mode: 'image',
        objectDistance: 3,
        objectHeight: 1,
        focalLength: 2,
        solution: 'Das Bild der Pfeilspitze liegt 6 Kästchen hinter der Linse und 2 Kästchen unter der Achse.',
        explanation:
          'Aus 1/f = 1/g + 1/b folgt 1/b = 1/2 cm − 1/3 cm = 1/6 cm, also b = 6 cm. Der Abbildungsmaßstab b/g = 2 sagt: Das Bild ist doppelt so hoch wie der Gegenstand (2 cm) und steht auf dem Kopf.',
      }),
      'linse-bild-vergroessert',
      'Der Abbildungsmaßstab ist das Verhältnis von Bildgröße zu Gegenstandsgröße; bei Linsen gilt B : G = b : g. Das Bild entsteht dort, wo sich die Strahlen eines Gegenstandspunkts hinter der Linse wieder schneiden.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Eine Briefmarke (Pfeil, 1 cm hoch) liegt 2 cm vor einer Sammellinse mit der Brennweite 3 cm (1 Kästchen = 1 cm; F und F' sind markiert) und wird durch die Linse betrachtet. Markiere die Lage des Bildes der Pfeilspitze.",
        element: 'convexLens',
        mode: 'image',
        objectDistance: 2,
        objectHeight: 1,
        focalLength: 3,
        solution: 'Das Bild der Pfeilspitze liegt 6 Kästchen vor der Linse (auf der Gegenstandsseite) und 3 Kästchen über der Achse.',
        explanation:
          'Aus 1/f = 1/g + 1/b folgt 1/b = 1/3 cm − 1/2 cm = −1/6 cm, also b = −6 cm. Das negative Vorzeichen bedeutet: Das Bild ist virtuell und liegt 6 cm vor der Linse. Es ist aufrecht und dreimal so hoch wie der Gegenstand.',
      }),
      'linse-bild-lupe',
      'Ein reelles Bild lässt sich auf einem Schirm auffangen, ein virtuelles nicht. Ob ein Bild reell oder virtuell ist, hängt vom Verhältnis der Gegenstandsweite zur Brennweite ab.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Eine Figur (Pfeil, 2 cm hoch) steht 6 cm vor einer Sammellinse mit der Brennweite 2 cm (1 Kästchen = 1 cm; F und F' sind markiert). Zeichne hinter der Linse alle drei Konstruktionsstrahlen, die von der Pfeilspitze ausgehen: Parallelstrahl, Brennpunktstrahl und Mittelpunktstrahl.",
        element: 'convexLens',
        mode: 'construct',
        objectDistance: 6,
        objectHeight: 2,
        focalLength: 2,
        rays: ['parallel', 'focal', 'central'],
        solution: "Parallelstrahl durch F', Brennpunktstrahl parallel zur Achse, Mittelpunktstrahl ungebrochen; alle drei schneiden sich im Bild.",
        explanation:
          "Der Parallelstrahl läuft hinter der Linse durch den Brennpunkt F'. Der Brennpunktstrahl verlässt die Linse parallel zur Achse (in der Höhe, in der er die Linse trifft). Der Mittelpunktstrahl geht ungebrochen durch die Linsenmitte. Alle drei schneiden sich im Bildpunkt, der unter der Achse liegt.",
      }),
      'linse-konstruktion-drei-strahlen',
      'Für die Bildkonstruktion genügen zwei der drei ausgezeichneten Strahlen: Parallelstrahl, Brennpunktstrahl und Mittelpunktstrahl. Ein dritter Strahl dient zur Kontrolle, da sich alle Strahlen eines Gegenstandspunktes im selben Bildpunkt schneiden.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Ein Pfeil (1 cm hoch) steht 2 cm vor einer Sammellinse mit der Brennweite 4 cm (1 Kästchen = 1 cm; F und F' sind markiert). Zeichne hinter der Linse den Parallelstrahl und den Mittelpunktstrahl, die von der Pfeilspitze ausgehen.",
        element: 'convexLens',
        mode: 'construct',
        objectDistance: 2,
        objectHeight: 1,
        focalLength: 4,
        rays: ['parallel', 'central'],
        solution: "Der Parallelstrahl läuft hinter der Linse durch F'; der Mittelpunktstrahl geht ungebrochen weiter. Beide laufen auseinander.",
        explanation:
          "Der Parallelstrahl läuft hinter der Linse durch den bildseitigen Brennpunkt F' (4 Kästchen hinter der Linse) und danach unter die Achse. Der Mittelpunktstrahl läuft ungebrochen nach rechts unten, steiler als der Parallelstrahl. Beide Strahlen laufen auseinander; ihre rückwärtigen Verlängerungen schneiden sich vor der Linse im virtuellen Bild.",
      }),
      'linse-konstruktion-lupe',
      "Ein Parallelstrahl läuft nach der Sammellinse durch den bildseitigen Brennpunkt F'. Ein Mittelpunktstrahl geht durch die Linsenmitte und behält seine Richtung bei.",
    ),
  val({
    key: 'linse-bildweite-rechnen',
    q: 'Eine Sammellinse hat die Brennweite f = 10 cm. Ein Gegenstand steht g = 15 cm vor der Linse. In welchem Abstand b hinter der Linse entsteht ein scharfes Bild?',
    value: 30,
    unit: 'cm',
    kind: 'integer',
    why: 'Aus 1/f = 1/g + 1/b folgt 1/b = 1/10 cm − 1/15 cm = 3/30 cm − 2/30 cm = 1/30 cm. Also ist b = 30 cm.',
    fw: 'Für dünne Linsen gilt die Abbildungsgleichung 1/f = 1/g + 1/b mit Brennweite f, Gegenstandsweite g und Bildweite b. Alle drei Größen werden von der Linsenmitte aus gemessen und müssen in derselben Einheit stehen.',
  }),
  val({
    key: 'linse-brennweite-bestimmen',
    q: 'In einem Versuch steht ein Gegenstand 24 cm vor einer Sammellinse. Auf einem Schirm 12 cm hinter der Linse entsteht ein scharfes Bild. Berechne die Brennweite der Linse.',
    value: 8,
    unit: 'cm',
    kind: 'integer',
    why: 'Aus 1/f = 1/g + 1/b folgt 1/f = 1/24 cm + 1/12 cm = 1/24 cm + 2/24 cm = 3/24 cm = 1/8 cm. Die Brennweite beträgt f = 8 cm.',
    fw: 'Die Brennweite einer Linse lässt sich aus einem Paar zusammengehöriger Werte (g, b) bestimmen: 1/f = 1/g + 1/b. Dazu addiert man die Kehrwerte der beiden Weiten und bildet vom Ergebnis den Kehrwert.',
  }),
  val({
    key: 'linse-kamera-sensor',
    q: 'Das Objektiv einer Kamera hat die Brennweite f = 5,0 cm und wird auf einen Baum scharfgestellt, der 2,0 m (200 cm) vor der Linse steht. Wie weit liegt der Sensor hinter der Linse? Gib b in cm auf eine Nachkommastelle gerundet an.',
    value: 5.1,
    unit: 'cm',
    kind: 'decimal',
    eps: 0.05,
    why: 'Aus 1/f = 1/g + 1/b folgt 1/b = 1/5,0 cm − 1/200 cm = 39/200 cm. Damit ist b = 200/39 cm = 5,13 cm, gerundet 5,1 cm. Der Sensor liegt nur wenig hinter der Brennweite.',
    fw: 'Liegt ein Gegenstand weit entfernt, ist 1/g sehr klein. Dann ist die Bildweite b nur wenig größer als die Brennweite f. Mit der Abbildungsgleichung 1/f = 1/g + 1/b lässt sich die genaue Lage des Bildes berechnen.',
  }),
  val({
    key: 'linse-projektor-massstab',
    q: 'Ein Dia ist 24 mm hoch. Sein Bild auf der Leinwand ist 1,44 m hoch. Wie groß ist der Abbildungsmaßstab? Gib das Verhältnis Bildgröße B : Gegenstandsgröße G als Zahl an.',
    value: 60,
    kind: 'integer',
    why: 'Beide Größen in dieselbe Einheit gebracht: B = 1,44 m = 1440 mm, G = 24 mm. Der Abbildungsmaßstab ist B : G = 1440 : 24 = 60. Das Bild ist also 60-mal so hoch wie das Dia.',
    fw: 'Der Abbildungsmaßstab ist das Verhältnis von Bildgröße B zu Gegenstandsgröße G. Bei Linsen gilt außerdem B : G = b : g. Größen müssen vor dem Teilen in dieselbe Einheit umgerechnet werden.',
  }),
  val({
    key: 'linse-projektor-dia-abstand',
    q: 'Ein Projektor hat eine Linse mit der Brennweite f = 10,0 cm. Die Leinwand steht 3,0 m (300 cm) hinter der Linse und zeigt das Dia scharf. Wie weit ist das Dia von der Linse entfernt? Gib g in cm auf eine Nachkommastelle gerundet an.',
    value: 10.3,
    unit: 'cm',
    kind: 'decimal',
    eps: 0.06,
    why: 'Aus 1/f = 1/g + 1/b folgt 1/g = 1/10 cm − 1/300 cm = 29/300 cm. Damit ist g = 300/29 cm = 10,34 cm, gerundet 10,3 cm. Das Dia steht knapp außerhalb der Brennweite.',
    fw: 'Für scharfe Bilder auf einem Schirm braucht man eine Gegenstandsweite, die größer als die Brennweite ist. Aus der Abbildungsgleichung 1/f = 1/g + 1/b folgt 1/g = 1/f − 1/b.',
  }),
  val({
    key: 'linse-brechwert-brille',
    q: 'Ein Brillenglas ist eine Sammellinse mit der Brennweite f = 25 cm. Der Brechwert wird in Dioptrien angegeben (1 dpt = 1/m). Wie groß ist der Brechwert des Brillenglases?',
    value: 4,
    unit: 'dpt',
    kind: 'integer',
    why: 'Die Brennweite in Metern ist f = 0,25 m. Damit ergibt sich D = 1 / 0,25 m = 4 /m = 4 dpt. Je kürzer die Brennweite, desto stärker bricht die Linse das Licht.',
    fw: 'Der Brechwert D einer Linse ist der Kehrwert ihrer Brennweite, D = 1 / f. Die Brennweite muss dabei in Metern eingesetzt werden, damit man das Ergebnis in Dioptrien (dpt) erhält.',
  }),
  srt({
    key: 'linse-sort-bildweite',
    q: 'Eine Sammellinse hat die Brennweite 10 cm. Ordne die Gegenstandsweiten nach der Bildweite b, zu der sie jeweils führen. Beginne mit der kleinsten Bildweite.',
    inOrder: ['g = 40 cm', 'g = 30 cm', 'g = 20 cm', 'g = 15 cm'],
    why: 'Mit 1/b = 1/f − 1/g erhält man b ≈ 13,3 cm für g = 40 cm, b = 15 cm für g = 30 cm, b = 20 cm für g = 20 cm und b = 30 cm für g = 15 cm. Je näher der Gegenstand an den Brennpunkt rückt, desto weiter hinten entsteht das Bild.',
    fw: 'Aus der Abbildungsgleichung 1/f = 1/g + 1/b folgt 1/b = 1/f − 1/g. Rückt der Gegenstand näher an die Linse, ändert sich die Bildweite entsprechend. Für g = f entsteht kein reelles Bild.',
  }),
  pm({
    key: 'linse-paare-bildarten',
    q: 'Eine Sammellinse hat die Brennweite f. Ordne jeder Lage des Gegenstands die Bildeigenschaften zu.',
    pairs: [
      ['Gegenstandsweite g größer als 2f', 'reell, verkleinert, umgekehrt (wie beim Fotoapparat)'],
      ['Gegenstandsweite g gleich 2f', 'reell, gleich groß, umgekehrt'],
      ['Gegenstandsweite g zwischen f und 2f', 'reell, vergrößert, umgekehrt (wie beim Projektor)'],
      ['Gegenstandsweite g kleiner als f', 'virtuell, vergrößert, aufrecht (wie bei der Lupe)'],
    ],
    why: 'Mit wachsender Gegenstandsweite wandert das Bild auf die Linse zu und wird kleiner. Innerhalb der Brennweite laufen die Strahlen hinter der Linse auseinander, es entsteht kein reelles Bild mehr, sondern ein vergrößertes virtuelles Bild.',
    fw: 'Reelle Bilder entstehen dort, wo sich Lichtstrahlen wirklich schneiden, und lassen sich auf einem Schirm auffangen. Virtuelle Bilder entstehen dort, wo sich nur die Verlängerungen der Strahlen schneiden. Bildgröße und Bildlage hängen vom Verhältnis g : f ab.',
    leftTitle: 'Lage des Gegenstands',
    rightTitle: 'Bildeigenschaften',
  }),
  mc({
    key: 'linse-haelfte-abgedeckt',
    q: 'Eine Sammellinse erzeugt auf einem Schirm das scharfe Bild einer Kerzenflamme. Nun wird die obere Hälfte der Linse mit Pappe abgedeckt. Was passiert mit dem Bild?',
    right: 'Das vollständige Bild bleibt erhalten, ist aber lichtschwächer.',
    wrong: [
      'Die obere Hälfte des Bildes verschwindet.',
      'Die untere Hälfte des Bildes verschwindet.',
      'Das Bild bleibt gleich hell, wird aber nur halb so groß.',
    ],
    why: 'Von jedem Gegenstandspunkt gehen Strahlen durch die ganze Linse. Auch die Strahlen durch die untere Hälfte schneiden sich im richtigen Bildpunkt. Es kommt nur halb so viel Licht an, daher ist das Bild dunkler, aber vollständig und gleich groß.',
    fw: 'Jeder Punkt eines leuchtenden Gegenstands sendet Licht in viele Richtungen aus. Ein Teil dieses Lichts fällt auf die Linse und wird hinter ihr zu einem Bildpunkt gebündelt.',
  }),
  ms({
    key: 'linse-multi-virtuell',
    q: 'Welche Aussagen über virtuelle Bilder bei einer Sammellinse sind richtig?',
    right: [
      'Ein virtuelles Bild lässt sich nicht auf einem Schirm auffangen.',
      'Die Lichtstrahlen laufen dort nicht wirklich zusammen, nur ihre Verlängerungen schneiden sich.',
      'Es entsteht, wenn der Gegenstand innerhalb der einfachen Brennweite steht.',
    ],
    wrong: [
      'Ein virtuelles Bild ist immer verkleinert.',
      'Ein virtuelles Bild steht immer auf dem Kopf.',
    ],
    why: 'Bei einem virtuellen Bild scheinen die Strahlen von einem Punkt herzukommen, laufen aber dort nicht zusammen. Bei einer Lupe ist das Bild vergrößert und aufrecht, nicht verkleinert und nicht umgekehrt.',
    fw: 'Beim Blick durch eine Lupe vereinigt die Augenlinse die einfallenden Lichtstrahlen auf der Netzhaut. Reelle und virtuelle Bilder unterscheiden sich darin, ob die Lichtstrahlen am Bildort wirklich zusammenlaufen.',
  }),
)

// ─── ph-k10-lb3-interferenz: Interferenz (Einblick) ───────────────────────────

const interferenz: Topic['generate'] = mixedVariants(
  mc({
    key: 'interferenz-ausloeschung',
    q: 'Zwei gleich starke Lichtwellen gleicher Wellenlänge treffen an einem Punkt so zusammen, dass ein Wellenberg der einen Welle auf ein Wellental der anderen fällt. Was wird dort beobachtet?',
    right: 'Die Wellen löschen sich aus; der Punkt bleibt dunkel.',
    wrong: [
      'Die Wellen verstärken sich; der Punkt ist heller als bei einer einzelnen Welle.',
      'Die Wellen behalten ihre Helligkeit, weil Licht nicht verschwinden kann.',
      'Die Wellen stoßen sich ab und laufen in verschiedene Richtungen weiter.',
    ],
    why: 'Bei der Überlagerung addieren sich die Auslenkungen. Ein Berg (+) und ein gleich großes Tal (−) ergeben zusammen null. An dieser Stelle ist die Helligkeit null. Die Energie geht nicht verloren, sondern wird auf andere Stellen des Musters verteilt.',
    fw: 'Wellen durchdringen sich ungestört. An jedem Ort addieren sich die Auslenkungen der einzelnen Wellen. Man nennt das Überlagerung oder Interferenz.',
  }),
  val({
    key: 'interferenz-gangunterschied-vielfaches',
    q: 'Zwei Teilbündel eines Lasers (Wellenlänge 650 nm) legen verschieden lange Wege zurück. Der Gangunterschied beträgt 1,95 µm (1 µm = 1000 nm). Wievielmal so groß wie die Wellenlänge ist der Gangunterschied?',
    value: 3,
    kind: 'integer',
    why: '1,95 µm = 1950 nm. Es ist 1950 nm : 650 nm = 3. Der Gangunterschied beträgt drei Wellenlängen, ein ganzzahliges Vielfaches. An dieser Stelle verstärken sich die Wellen: Es entsteht ein Maximum.',
    fw: 'Der Gangunterschied Δs ist der Unterschied der Wege, die zwei Wellen bis zum selben Punkt zurücklegen. Man gibt ihn in Vielfachen der Wellenlänge λ an. Zum Umrechnen gilt 1 µm = 1000 nm.',
  }),
  mc({
    key: 'interferenz-halbzahlig',
    q: 'Zwei Lichtwellen mit λ = 650 nm treffen mit einem Gangunterschied von 975 nm an einem Punkt des Schirms zusammen. Was wird dort beobachtet?',
    right: 'Ein Minimum (dunkel), weil der Gangunterschied das 1,5-Fache der Wellenlänge beträgt.',
    wrong: [
      'Ein Maximum (hell), weil der Gangunterschied größer als eine Wellenlänge ist.',
      'Ein Punkt mittlerer Helligkeit, weil der Gangunterschied keine ganze Zahl von Wellenlängen ist.',
      'Dunkel, aber nur wenn der Gangunterschied genau eine halbe Wellenlänge beträgt.',
    ],
    why: '975 nm : 650 nm = 1,5. Ein Gangunterschied von 1,5 λ ist ein ungeradzahliges Vielfaches von λ/2 (3 · λ/2). Dann trifft ein Wellenberg auf ein Wellental, die Wellen löschen sich aus. Dasselbe gilt für λ/2, 3λ/2, 5λ/2 und so weiter.',
    fw: 'Ob an einem Punkt ein Maximum oder ein Minimum entsteht, hängt vom Gangunterschied der beiden Wellen ab. Der Gangunterschied wird in Vielfachen der Wellenlänge angegeben.',
  }),
  () =>
    tag(
      numberLineMultiTask({
        question:
          'Hinter einem Doppelspalt liegt das Zentralmaximum bei 0. Die Zahlengerade zeigt den Abstand vom Zentralmaximum in Einheiten des Abstands zweier benachbarter heller Streifen (Maxima 1, 2 und 3 liegen an den beschrifteten Stellen). Ziehe die ersten drei dunklen Streifen (Minima) an ihre Stelle.',
        min: 0,
        max: 3,
        step: 0.5,
        snap: 0.5,
        labelEvery: 2,
        items: [
          { id: 'm1', label: '1. Min.', value: 0.5 },
          { id: 'm2', label: '2. Min.', value: 1.5 },
          { id: 'm3', label: '3. Min.', value: 2.5 },
        ],
        solution: 'Die Minima liegen genau in der Mitte zwischen zwei Maxima: bei 0,5, 1,5 und 2,5.',
        explanation:
          'Ein Maximum entsteht bei einem Gangunterschied von 0, λ, 2λ, …, ein Minimum bei λ/2, 3λ/2, 5λ/2, … Die Minima liegen deshalb genau in der Mitte zwischen zwei benachbarten Maxima, also bei 0,5, 1,5 und 2,5 Streifenabständen.',
      }),
      'interferenz-minima-zahlenstrahl',
      'Hinter einem Doppelspalt wechseln helle und dunkle Streifen regelmäßig ab. Das Zentralmaximum liegt gegenüber der Mitte zwischen den beiden Spalten.',
    ),
  pm({
    key: 'interferenz-paare-beobachtung',
    q: 'Ordne jeder Beobachtung die passende Erklärung zu.',
    pairs: [
      ['Eine Seifenblase schillert in Regenbogenfarben.', 'Licht wird an der Vorder- und Rückseite der dünnen Haut reflektiert; die Teilwellen überlagern sich je nach Farbe verstärkt oder geschwächt.'],
      ['Ein Ölfilm auf einer nassen Straße zeigt farbige Streifen.', 'Die Dicke des Films ändert sich, deshalb wird an verschiedenen Stellen jeweils eine andere Farbe verstärkt.'],
      ['Eine entspiegelte Brille schimmert schwach bläulich-violett.', 'Eine dünne Schicht löscht die Reflexion bei einer Wellenlänge durch Interferenz weitgehend aus.'],
      ['Zwei Erreger in einer Wellenwanne erzeugen Linien ruhigen Wassers.', 'Dort treffen Wellenberg und Wellental zusammen und löschen sich aus.'],
    ],
    why: 'Alle vier Erscheinungen beruhen auf Interferenz: Teilwellen, die verschieden lange Wege zurückgelegt haben, überlagern sich. Dabei gibt es Stellen mit Verstärkung und Stellen mit Auslöschung.',
    fw: 'Interferenz tritt bei allen Wellenarten auf, auch bei Wasser- und Schallwellen. Bei Licht zeigt sie sich besonders an sehr dünnen durchsichtigen Schichten, deren Dicke ungefähr so groß wie die Wellenlänge ist.',
  }),
  val({
    key: 'interferenz-doppelspalt-abstand',
    q: 'Ein Laser (λ = 600 nm = 6,0·10⁻⁷ m) beleuchtet einen Doppelspalt mit dem Spaltabstand d = 0,20 mm (2,0·10⁻⁴ m). Der Schirm ist L = 2,0 m entfernt. Wie groß ist der Abstand a benachbarter heller Streifen auf dem Schirm? Gib a in Millimetern an.',
    value: 6,
    unit: 'mm',
    kind: 'decimal',
    eps: 0.05,
    why: 'a = λ · L / d = 6,0·10⁻⁷ m · 2,0 m : 2,0·10⁻⁴ m = 6,0·10⁻³ m = 6,0 mm.',
    fw: 'Bei einem Doppelspalt mit Spaltabstand d und Schirmabstand L ist der Abstand benachbarter Maxima für kleine Winkel a ≈ λ · L / d. Das Ergebnis erhält man in Metern, wenn alle Größen in Metern eingesetzt werden.',
  }),
  val({
    key: 'interferenz-doppelspalt-wellenlaenge',
    q: 'Hinter einem Doppelspalt mit dem Spaltabstand d = 0,12 mm liegen benachbarte helle Streifen auf einem Schirm in 1,5 m Entfernung 5,0 mm auseinander. Berechne die Wellenlänge des Lichts in Nanometern (1 nm = 10⁻⁹ m).',
    value: 400,
    unit: 'nm',
    kind: 'integer',
    why: 'Aus a = λ · L / d folgt λ = a · d / L = 5,0·10⁻³ m · 1,2·10⁻⁴ m : 1,5 m = 4,0·10⁻⁷ m = 400 nm. Das ist violettes Licht.',
    fw: 'Bei einem Doppelspalt mit Spaltabstand d und Schirmabstand L gilt für kleine Winkel für den Abstand benachbarter Maxima a ≈ λ · L / d. Umgestellt nach λ erhält man λ ≈ a · d / L.',
  }),
  ce({
    key: 'interferenz-ce-aenderung',
    q: 'Bei einem Doppelspalt-Versuch wird eine Größe geändert. Ordne jeder Änderung die Wirkung auf den Abstand der hellen Streifen zu.',
    pairs: [
      ['Der Spaltabstand wird halbiert.', 'Der Abstand der Streifen wird doppelt so groß.'],
      ['Es wird rotes statt blaues Laserlicht verwendet.', 'Die Streifen liegen weiter auseinander.'],
      ['Der Schirm wird näher an den Doppelspalt gerückt.', 'Die Streifen liegen enger zusammen.'],
      ['Der Spaltabstand wird verdoppelt.', 'Der Abstand der Streifen halbiert sich.'],
    ],
    why: 'Der Streifenabstand ist a ≈ λ · L / d. Er wächst mit der Wellenlänge (rot hat die größere) und mit dem Schirmabstand L und ist umgekehrt proportional zum Spaltabstand d: Halbiert man d, verdoppelt sich a; verdoppelt man d, halbiert sich a.',
    fw: 'Der Abstand der Streifen hängt von der Wellenlänge, dem Spaltabstand und dem Schirmabstand ab. Gleich bleibt dabei das Muster aus abwechselnd hellen und dunklen Streifen.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  srt({
    key: 'interferenz-sort-farben',
    q: 'Ein Doppelspalt wird nacheinander mit vier einfarbigen Lasern gleicher Bauart beleuchtet (gleicher Spalt, gleicher Schirmabstand). Ordne die Farben nach dem Abstand der hellen Streifen auf dem Schirm. Beginne mit dem kleinsten Abstand.',
    inOrder: ['violettes Licht', 'blaues Licht', 'grünes Licht', 'rotes Licht'],
    why: 'Der Streifenabstand wächst mit der Wellenlänge. Violett hat die kleinste, Rot die größte Wellenlänge des sichtbaren Lichts. Deshalb liegen die Streifen bei Violett am engsten und bei Rot am weitesten auseinander.',
    fw: 'Die Farbe des Lichts hängt mit der Wellenlänge zusammen. Für Doppelspalt und Gitter hängt der Abstand der Maxima von der Wellenlänge ab.',
  }),
  mc({
    key: 'interferenz-koherenz-glueh',
    q: 'Zwei Glühlampen leuchten dicht nebeneinander auf einen Schirm. Dort überlagert sich ihr Licht, trotzdem erscheint kein Streifenmuster. Ein Laser hinter einem Doppelspalt liefert dagegen eines. Warum?',
    right: 'Die beiden Glühlampen senden unabhängig voneinander aus; zwischen ihren Wellen gibt es keine feste Phasenbeziehung, das Muster verschiebt sich ständig und verschwimmt.',
    wrong: [
      'Glühlampen senden weißes Licht aus, und weißes Licht kann sich nicht überlagern.',
      'Das Licht der Glühlampen ist zu schwach, um Interferenz zu zeigen.',
      'Interferenz gibt es nur bei Licht, das vorher durch einen Spalt gegangen ist.',
    ],
    why: 'Ein stehendes Interferenzmuster entsteht nur, wenn die Wellen eine feste Phasenbeziehung haben (kohärentes Licht). Bei zwei getrennten Glühlampen ändert sich die Phasenbeziehung unregelmäßig sehr schnell; das Muster wandert und mittelt sich weg. Beim Doppelspalt stammen beide Teilwellen von derselben Welle, ihre Phasenbeziehung bleibt fest.',
    fw: 'Ein Interferenzmuster ist nur sichtbar, wenn es sich während der Beobachtung nicht verschiebt. Laserlicht und das Licht einer Glühlampe unterscheiden sich stark in der Art, wie es entsteht.',
  }),
  mc({
    key: 'interferenz-energie',
    q: 'An den dunklen Stellen eines Interferenzmusters löschen sich die Lichtwellen aus. Was geschieht mit der Energie des Lichts?',
    right: 'Die Energie wird auf die hellen Stellen des Musters umverteilt; insgesamt geht sie nicht verloren.',
    wrong: [
      'Die Energie wird an den dunklen Stellen in Wärme umgewandelt.',
      'Die Energie geht an den dunklen Stellen verloren, weil sich die Wellen aufheben.',
      'Die Energie wird an den dunklen Stellen reflektiert und kehrt zur Lampe zurück.',
    ],
    why: 'Die Gesamtenergie bleibt erhalten. An den Stellen der Verstärkung kommt mehr Energie an als ohne Interferenz, an den Stellen der Auslöschung weniger. Im Mittel entspricht die Summe der Energie beider Teilbündel.',
    fw: 'Interferenz verteilt die Energie einer Welle im Raum um, sie erzeugt oder vernichtet keine. Die Energie pro Fläche und Zeit ist an den hellen Stellen größer als im Mittel.',
  }),
  () =>
    tag(
      coordinateClickTask({
        question:
          'Hinter einem Doppelspalt liegt das helle Zentralmaximum auf dem Schirm bei x = 0 (1 Kästchen = 1 mm; die x-Achse zeigt die Lage auf dem Schirm). Benachbarte helle Streifen haben 6 mm Abstand. Tippe auf die Stelle des ersten dunklen Streifens rechts vom Zentralmaximum.',
        x: 3,
        y: 0,
        xRange: [-8, 12],
        yRange: [-1, 1],
        markers: [{ x: 0, y: 0, label: 'Zentralmaximum' }],
        solution: 'Der erste dunkle Streifen liegt bei x = 3 mm.',
        explanation:
          'Dunkle Streifen liegen genau in der Mitte zwischen zwei hellen Streifen. Das erste Minimum liegt deshalb eine halbe Streifenbreite, also 3 mm, rechts vom Zentralmaximum.',
        instruction: 'Tippe auf die gesuchte Stelle auf der x-Achse:',
      }),
      'interferenz-koord-minimum',
      'Ein Maximum entsteht bei einem Gangunterschied von null oder einem ganzen Vielfachen der Wellenlänge. Zwischen zwei benachbarten Maxima liegt ein Minimum.',
    ),
  val({
    key: 'interferenz-wellenwanne-gang',
    q: 'In einer Wellenwanne erzeugen zwei Erreger Kreiswellen mit der Wellenlänge 2,0 cm. Ein Punkt P ist 13 cm vom einen und 9 cm vom anderen Erreger entfernt. Wie groß ist der Gangunterschied in Wellenlängen?',
    value: 2,
    kind: 'integer',
    why: 'Der Gangunterschied ist der Wegunterschied: 13 cm − 9 cm = 4 cm. Mit λ = 2,0 cm ergibt sich 4 cm : 2,0 cm = 2. Der Gangunterschied beträgt zwei Wellenlängen; in P entsteht ein Maximum, die Wasserwellen verstärken sich.',
    fw: 'Der Gangunterschied zweier Wellen ist die Differenz der Wege von den beiden Erregern bis zum betrachteten Punkt. Die Phasenlage der Erreger wird als gleich angenommen.',
  }),
)

// ─── ph-k10-lb3-beugung: Beugung am Spalt und Gitter ───────────────────────────

const beugung: Topic['generate'] = mixedVariants(
  mc({
    key: 'beugung-spalt-schmaler',
    q: 'Ein Laserstrahl fällt auf einen verstellbaren Spalt, hinter dem ein Schirm steht. Der Spalt wird von 0,2 mm auf 0,1 mm verengt. Wie ändert sich das Beugungsbild auf dem Schirm?',
    right: 'Das helle Zentralmaximum wird breiter, das Beugungsbild insgesamt weiter ausgedehnt.',
    wrong: [
      'Das Zentralmaximum wird schmaler, weil weniger Licht durch den Spalt tritt.',
      'Das Beugungsbild bleibt gleich und wird nur dunkler.',
      'Es entstehen zusätzliche Farben im Zentralmaximum.',
    ],
    why: 'Je enger der Spalt im Vergleich zur Wellenlänge, desto stärker wird das Licht gebeugt. Das Beugungsbild wird deshalb breiter. Es wird zugleich lichtschwächer, weil weniger Licht durchtritt; das ändert aber nichts an der Breite.',
    fw: 'Beim Durchgang durch einen engen Spalt breitet sich Licht hinter dem Spalt seitlich aus. Das entstehende Muster hat in der Mitte ein breites helles Zentralmaximum mit schwächeren Nebenmaxima.',
  }),
  ce({
    key: 'beugung-ce-aenderung',
    q: 'Ordne jeder Änderung am Versuchsaufbau die Wirkung auf das Beugungsbild zu.',
    pairs: [
      ['Der Spalt wird enger gemacht.', 'Das helle Zentralmaximum wird breiter.'],
      ['Am Gitter wird violettes statt rotes Licht verwendet.', 'Die Beugungswinkel werden kleiner.'],
      ['Es wird ein Gitter mit mehr Linien pro Millimeter benutzt.', 'Die Maxima 1. Ordnung liegen weiter vom Zentrum entfernt.'],
      ['Der Schirm wird doppelt so weit vom Gitter entfernt.', 'Der Abstand des 1. Maximums vom Zentrum verdoppelt sich.'],
    ],
    why: 'Die Beugung ist umso stärker, je kleiner die Spaltbreite oder der Gitterabstand im Vergleich zur Wellenlänge ist. Kürzere Wellenlängen (violett) werden weniger stark gebeugt als längere (rot). Der Abstand auf dem Schirm wächst proportional mit dem Schirmabstand.',
    fw: 'Der Abstand der Maxima hinter einem Gitter hängt von Wellenlänge, Gitterkonstante und Schirmabstand ab. Die Gitterkonstante d ist der Abstand zweier benachbarter Spalte und ergibt sich aus der Zahl der Linien pro Millimeter.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  val({
    key: 'beugung-gitterkonstante',
    q: 'Ein Gitter hat 500 Linien pro Millimeter. Wie groß ist die Gitterkonstante d, also der Abstand benachbarter Spalte? Gib d in Mikrometern an (1 mm = 1000 µm).',
    value: 2,
    unit: 'µm',
    kind: 'decimal',
    eps: 0.01,
    why: 'Auf 1 mm = 1000 µm liegen 500 Spalte. Der Abstand benachbarter Spalte ist 1000 µm : 500 = 2 µm. Zum Vergleich: Das ist nur wenige Wellenlängen sichtbaren Lichts.',
    fw: 'Die Gitterkonstante d ist der Abstand zweier benachbarter Spalte. Sie ist der Kehrwert der Linienzahl pro Längeneinheit: d = Länge : Anzahl der Linien. Die Einheit ergibt sich aus der Einheit der Länge.',
  }),
  val({
    key: 'beugung-gitter-abstand-max1',
    q: 'Ein Laser (λ = 650 nm = 6,5·10⁻⁷ m) beleuchtet ein Gitter mit der Gitterkonstante d = 10 µm (1,0·10⁻⁵ m). Der Schirm steht 2,0 m hinter dem Gitter. In welchem Abstand vom Zentralmaximum liegt das 1. Maximum? Gib den Abstand in Zentimetern an. Die Beugungswinkel sind klein.',
    value: 13,
    unit: 'cm',
    kind: 'integer',
    why: 'a = λ · L / d = 6,5·10⁻⁷ m · 2,0 m : 1,0·10⁻⁵ m = 0,13 m = 13 cm. Der Beugungswinkel beträgt dabei nur etwa 3,7°, die Näherung für kleine Winkel passt.',
    fw: 'Für kleine Beugungswinkel liegt das n-te Maximum bei a = n · λ · L / d (Wellenlänge λ, Schirmabstand L, Gitterkonstante d). Alle Längen setzt man in derselben Einheit ein, am besten in Metern.',
  }),
  val({
    key: 'beugung-gitter-wellenlaenge',
    q: 'Ein Gitter mit 200 Linien pro Millimeter (d = 5,0 µm) steht 2,0 m vor einem Schirm. Das 1. Maximum liegt 20 cm vom Zentralmaximum entfernt. Berechne die Wellenlänge des Lichts in Nanometern. Die Beugungswinkel sind klein.',
    value: 500,
    unit: 'nm',
    kind: 'integer',
    why: 'Aus a = λ · L / d folgt λ = a · d / L = 0,20 m · 5,0·10⁻⁶ m : 2,0 m = 5,0·10⁻⁷ m = 500 nm. Das ist grünes Licht.',
    fw: 'Für kleine Winkel gilt beim Gitter für das n-te Maximum a = n · λ · L / d. Löst man nach der Wellenlänge auf, erhält man λ = a · d / (n · L). Beim 1. Maximum ist n = 1.',
  }),
  val({
    key: 'beugung-gitter-dritte-ordnung',
    q: 'Das 1. Maximum liegt hinter einem Gitter 6,0 cm vom Zentralmaximum entfernt (Schirmabstand 2,0 m, kleine Winkel). Wo liegt das 3. Maximum? Gib den Abstand vom Zentralmaximum in Zentimetern an.',
    value: 18,
    unit: 'cm',
    kind: 'integer',
    why: 'Bei kleinen Winkeln liegen die Maxima gleichmäßig verteilt. Der Abstand des n-ten Maximums ist das n-Fache des Abstands des 1. Maximums: 3 · 6,0 cm = 18 cm.',
    fw: 'Für kleine Beugungswinkel ist der Abstand des n-ten Maximums vom Zentralmaximum proportional zur Ordnung n. Das Zentralmaximum hat die Ordnung 0.',
  }),
  mc({
    key: 'beugung-weisses-licht-gitter',
    q: 'Weißes Licht einer Glühlampe fällt durch ein Gitter auf einen Schirm. Wie sieht das Beugungsbild aus?',
    right: 'Das Zentralmaximum ist weiß; in den Maxima höherer Ordnung liegt Violett näher am Zentrum als Rot.',
    wrong: [
      'Auch das Zentralmaximum ist farbig, Rot liegt dort in der Mitte.',
      'Alle Maxima sind weiß, nur ihre Abstände wachsen mit der Ordnung.',
      'Das Zentralmaximum ist weiß; in den Maxima höherer Ordnung liegt Rot näher am Zentrum als Violett.',
    ],
    why: 'Im Zentralmaximum haben alle Farben den Gangunterschied null, sie überlagern sich zu Weiß. In den höheren Ordnungen liegt jedes Maximum bei einem anderen Ort, weil der Abstand mit der Wellenlänge wächst. Die kleinere Wellenlänge von Violett führt zu einem kleineren Abstand als bei Rot.',
    fw: 'Der Abstand eines Maximums vom Zentrum hängt bei einem Gitter von der Wellenlänge ab. Weißes Licht besteht aus Licht vieler Wellenlängen.',
  }),
  pm({
    key: 'beugung-paare-prisma-gitter',
    q: 'Weißes Licht wird einmal durch ein Prisma und einmal durch ein Gitter in Farben zerlegt. Ordne zu.',
    pairs: [
      ['Prisma: Welche Farbe wird am stärksten abgelenkt?', 'violettes Licht'],
      ['Gitter: Welche Farbe wird am stärksten abgelenkt?', 'rotes Licht'],
      ['Prisma: Wodurch entstehen die Farben?', 'Die Brechzahl des Glases hängt von der Farbe ab.'],
      ['Gitter: Wodurch entstehen die Farben?', 'Der Gangunterschied zwischen den Spalten hängt von der Wellenlänge ab.'],
    ],
    why: 'Beim Prisma werden kurze Wellenlängen stärker gebrochen, deshalb wird Violett am stärksten abgelenkt (Dispersion). Beim Gitter wächst der Beugungswinkel mit der Wellenlänge, deshalb wird Rot am stärksten abgelenkt (Interferenz).',
    fw: 'Prisma und Gitter zerlegen beide weißes Licht in ein Spektrum, aber nach verschiedenen Prinzipien. Das Prisma arbeitet mit Brechung, das Gitter mit Beugung und Interferenz.',
    leftTitle: 'Frage',
    rightTitle: 'Antwort',
  }),
  () =>
    tag(
      coordinateClickTask({
        question:
          'Hinter einem Gitter liegt das helle Zentralmaximum auf dem Schirm bei x = 0 (1 Kästchen = 1 cm; die x-Achse zeigt die Lage auf dem Schirm). Das 1. Maximum rechts liegt bei x = 4. Die Beugungswinkel sind klein. Tippe auf die beiden Maxima 2. Ordnung.',
        x: 8,
        y: 0,
        points: [
          { x: 8, y: 0 },
          { x: -8, y: 0 },
        ],
        xRange: [-10, 10],
        yRange: [-1, 1],
        markers: [
          { x: 0, y: 0, label: '0. Ordnung' },
          { x: 4, y: 0, label: '1. Ordnung' },
        ],
        solution: 'Die Maxima 2. Ordnung liegen bei x = 8 cm und x = −8 cm.',
        explanation:
          'Bei kleinen Winkeln liegen die Maxima gleichmäßig verteilt: Das 2. Maximum ist doppelt so weit vom Zentrum entfernt wie das 1. Maximum, also bei 8 cm. Das Muster ist symmetrisch, deshalb gibt es auch links ein Maximum bei −8 cm.',
        instruction: 'Tippe auf beide gesuchten Stellen der x-Achse:',
      }),
      'beugung-koord-ordnung-zwei',
      'Hinter einem Gitter liegen Maxima auf beiden Seiten des Zentralmaximums. Die Ordnung eines Maximums gibt an, um das Wievielfache der Wellenlänge sich die Wege benachbarter Spalte unterscheiden.',
    ),
  () =>
    tag(
      numberLineMultiTask({
        question:
          'Ein Gitter mit 250 Linien pro Millimeter (d = 4,0 µm) steht 2,0 m vor einem Schirm. Die Zahlengerade zeigt den Abstand vom Zentralmaximum in Zentimetern. Ziehe die Farben an die Stelle ihres 1. Maximums. Wellenlängen: violett 420 nm, grün 540 nm, rot 640 nm. Die Beugungswinkel sind klein.',
        min: 0,
        max: 40,
        step: 5,
        snap: 1,
        labelEvery: 1,
        items: [
          { id: 'v', label: 'violett', value: 21 },
          { id: 'g', label: 'grün', value: 27 },
          { id: 'r', label: 'rot', value: 32 },
        ],
        solution: 'violett bei 21 cm, grün bei 27 cm, rot bei 32 cm.',
        explanation:
          'Mit a = λ · L / d und L = 2,0 m, d = 4,0 µm ergibt sich a = λ · 0,5·10⁶ (in Metern). Für 420 nm: 0,21 m = 21 cm; für 540 nm: 0,27 m = 27 cm; für 640 nm: 0,32 m = 32 cm. Je größer die Wellenlänge, desto weiter außen liegt das 1. Maximum.',
      }),
      'beugung-zahlenstrahl-farben',
      'Für kleine Winkel liegt das 1. Maximum bei a = λ · L / d. Je größer die Wellenlänge, desto größer ist der Abstand. Die Wellenlängen müssen in Meter umgerechnet werden: 1 nm = 10⁻⁹ m.',
    ),
  mc({
    key: 'beugung-schall-licht',
    q: 'Man hört einen Radfahrer, der um eine Hausecke biegt, schon bevor man ihn sieht. Das Licht von ihm gelangt dagegen erst nach dem Abbiegen zum Auge. Was erklärt den Unterschied am besten?',
    right: 'Schallwellen haben Wellenlängen von Zentimetern bis Metern, ähnlich groß wie Hausecken und Türen; Lichtwellenlängen sind kleiner als ein Mikrometer.',
    wrong: [
      'Schall breitet sich nicht geradlinig aus, Licht breitet sich immer geradlinig aus.',
      'Schall ist eine Längswelle, Längswellen werden gebeugt, Querwellen wie Licht nicht.',
      'Licht wird in der Luft stärker absorbiert als Schall und erreicht deshalb den Beobachter nicht.',
    ],
    why: 'Beugung ist umso deutlicher, je näher die Abmessungen von Hindernis oder Öffnung an der Wellenlänge liegen. Schall hat Wellenlängen im Bereich von Zentimetern bis Metern und wird an Ecken stark gebeugt. Lichtwellenlängen sind mehr als 100 000-mal kleiner, die Beugung ist an Hausecken nicht wahrnehmbar.',
    fw: 'Alle Wellen werden an Hindernissen und Öffnungen gebeugt, also auch Schall und Licht. Wie stark man die Beugung bemerkt, hängt vom Verhältnis der Wellenlänge zur Größe des Hindernisses ab.',
  }),
  val({
    key: 'beugung-spalt-halbiert',
    q: 'Hinter einem Spalt von 0,10 mm Breite ist das helle Zentralmaximum auf dem Schirm 12 mm breit. Der Spalt wird auf 0,05 mm verengt (gleiches Licht, gleicher Schirmabstand). Wie breit ist das Zentralmaximum jetzt? Gib die Breite in Millimetern an.',
    value: 24,
    unit: 'mm',
    kind: 'integer',
    why: 'Die Breite des Zentralmaximums ist umgekehrt proportional zur Spaltbreite. Wird der Spalt halbiert, verdoppelt sich die Breite: 2 · 12 mm = 24 mm.',
    fw: 'Beim Einzelspalt ändert sich die Breite des Zentralmaximums für kleine Winkel proportional zu λ · L / b (Wellenlänge λ, Schirmabstand L, Spaltbreite b). Die Winkel müssen dabei klein sein.',
  }),
  srt({
    key: 'beugung-sort-gitter',
    q: 'Ein Laser beleuchtet nacheinander vier Gitter, der Schirm steht immer an derselben Stelle. Ordne die Gitter nach dem Abstand des 1. Maximums vom Zentrum. Beginne mit dem kleinsten Abstand.',
    inOrder: ['100 Linien pro mm', '200 Linien pro mm', '400 Linien pro mm', '800 Linien pro mm'],
    why: 'Je mehr Linien pro Millimeter, desto kleiner ist die Gitterkonstante d. Je kleiner d ist, desto stärker wird das Licht gebeugt und desto weiter außen liegt das 1. Maximum auf dem Schirm.',
    fw: 'Die Gitterkonstante d ist der Abstand benachbarter Spalte, also der Kehrwert der Linienzahl pro Längeneinheit. Der Beugungswinkel eines Maximums hängt von der Wellenlänge und von d ab.',
  }),
)

// ─── ph-k10-lb3-dispersion: Dispersion und Spektrum ────────────────────────────

const dispersion: Topic['generate'] = mixedVariants(
  mc({
    key: 'disp-ursache',
    q: 'Weißes Licht fällt schräg auf ein Glasprisma und wird hinter dem Prisma in Farben aufgefächert. Was ist die physikalische Ursache?',
    right: 'Die Brechzahl des Glases ist für Licht verschiedener Wellenlängen verschieden, deshalb werden die Farben unterschiedlich stark gebrochen.',
    wrong: [
      'Das Glas färbt das weiße Licht auf seinem Weg durch das Prisma ein.',
      'Die Farben werden im Glas unterschiedlich stark reflektiert und treffen dadurch verschiedene Stellen.',
      'Das Prisma beugt das Licht an seinen Kanten, wobei jede Farbe einen anderen Winkel erhält.',
    ],
    why: 'Die Brechzahl eines Stoffes hängt von der Wellenlänge ab (Dispersion). Weil jede Farbe eine etwas andere Brechzahl hat, wird sie beim Eintritt und Austritt unterschiedlich stark abgelenkt. Das Glas fügt dem Licht keine Farbe hinzu.',
    fw: 'Die Brechzahl eines Stoffes ist eine Stoffgröße, die man in Tabellen meist für eine bestimmte Lichtfarbe angibt. Weißes Licht ist ein Gemisch aus Licht vieler Wellenlängen.',
  }),
  mc({
    key: 'disp-planplatte-kein-spektrum',
    q: 'Weißes Licht fällt schräg auf eine dicke Glasplatte mit parallelen Flächen. Hinter der Platte sieht man kein Spektrum, nur einen schmalen farbigen Saum an den Rändern des Lichtbündels. Warum?',
    right: 'Die Farben werden an der ersten Fläche verschieden stark gebrochen, an der zweiten läuft jede Farbe wieder in die ursprüngliche Richtung; die parallelen Teilbündel überlagern sich zu Weiß.',
    wrong: [
      'Die Glasplatte lässt das Licht aller Farben ungebrochen durch, nur am Rand tritt Beugung auf.',
      'In einer Platte sind alle Farben gleich schnell, erst in einem Prisma werden sie verschieden schnell.',
      'Das Spektrum entsteht zwar, wird aber an der zweiten Fläche vollständig absorbiert.',
    ],
    why: 'Bei parallelen Flächen kehrt jede Farbe nach der zweiten Brechung in die Richtung des einfallenden Lichts zurück. Die Teilbündel sind nur gegeneinander versetzt und überdecken sich fast vollständig, nur am Rand bleibt ein Farbsaum.',
    fw: 'Bei einem Prisma stehen die beiden brechenden Flächen schräg zueinander, bei einer Platte sind sie parallel. An jeder Fläche wird jede Farbe nach dem Brechungsgesetz gebrochen.',
  }),
  mc({
    key: 'disp-diamant-feuer',
    q: 'Ein geschliffener Diamant blitzt in vielen Farben. Welche Eigenschaften des Diamanten sind dafür wichtig?',
    right: 'Die hohe Brechzahl und ihre deutliche Abhängigkeit von der Farbe: Das Licht wird im Stein stark abgelenkt und in Farben aufgefächert.',
    wrong: [
      'Diamant enthält farbige Einschlüsse, die das Licht einfärben.',
      'Diamant leuchtet selbst, weil er tagsüber aufgenommenes Sonnenlicht langsam wieder abgibt.',
      'Das Licht wird nur an der glatten Oberfläche wie von einem Metallspiegel zurückgeworfen und dringt nicht in den Stein ein.',
    ],
    why: 'Im Diamanten wird Licht stark gebrochen und mehrfach total reflektiert. Weil die Brechzahl farbabhängig ist, treten die Farben getrennt wieder aus. Man sieht je nach Blickrichtung einzelne Spektralfarben aufblitzen.',
    fw: 'Die Brechzahl bestimmt, wie stark Licht beim Übergang in einen Stoff abgelenkt wird. Zusätzlich beeinflusst ihre Abhängigkeit von der Wellenlänge, wie stark die Farben auseinanderlaufen.',
  }),
  srt({
    key: 'disp-sort-geschwindigkeit-glas',
    q: 'Weißes Licht läuft durch Kronglas. Ordne die Lichtfarben nach ihrer Ausbreitungsgeschwindigkeit im Glas. Beginne mit der schnellsten Farbe.',
    inOrder: ['rotes Licht', 'gelbes Licht', 'grünes Licht', 'blaues Licht', 'violettes Licht'],
    why: 'Die Brechzahl von Kronglas wächst von Rot (etwa 1,514) über Gelb (1,517), Grün (1,519) und Blau (1,522) bis Violett (1,527). Wegen v = c / n ist Rot am schnellsten und Violett am langsamsten.',
    fw: 'Für Licht einer bestimmten Farbe gilt im Stoff v = c / n mit der Lichtgeschwindigkeit c im Vakuum und der Brechzahl n für diese Farbe. Im Vakuum haben alle Farben dieselbe Geschwindigkeit.',
  }),
  srt({
    key: 'disp-sort-spektrometer',
    q: 'Ordne die Bauteile eines einfachen Prismenspektrometers in der Reihenfolge, in der das Licht sie durchläuft. Beginne mit der Lichtquelle.',
    inOrder: ['Lichtquelle', 'schmaler Spalt', 'Sammellinse (macht das Licht parallel)', 'Prisma', 'Schirm oder Fernrohr'],
    why: 'Der schmale Spalt erzeugt ein dünnes Lichtbündel, die Linse macht es parallel, das Prisma lenkt jede Wellenlänge in eine andere Richtung. Auf dem Schirm oder im Fernrohr erscheinen scharfe Bilder des Spalts in den verschiedenen Farben.',
    fw: 'Ein Spektrometer zerlegt Licht in seine Wellenlängen und macht das Spektrum sichtbar. Die Schärfe der Spektrallinien hängt wesentlich davon ab, wie schmal das einfallende Lichtbündel ist.',
  }),
  ms({
    key: 'disp-multi-aussagen',
    q: 'Welche Aussagen über Licht verschiedener Farben im Glas sind richtig?',
    right: [
      'Violettes Licht hat im Glas die größere Brechzahl als rotes Licht.',
      'Rotes Licht breitet sich im Glas schneller aus als violettes Licht.',
      'Beim Übergang von Luft in Glas bleibt die Frequenz einer Farbe gleich.',
    ],
    wrong: [
      'Im Vakuum ist violettes Licht langsamer als rotes Licht.',
      'Rotes Licht wird im Prisma stärker gebrochen als violettes Licht.',
    ],
    why: 'Im Vakuum breiten sich alle Farben gleich schnell aus. Im Glas ist die Brechzahl für kurzwelliges Licht größer, daher ist Violett langsamer und wird stärker zum Lot hin gebrochen. Die Frequenz legt die Farbe fest und ändert sich beim Übergang nicht.',
    fw: 'Die Dispersion beschreibt, wie die Brechzahl eines Stoffes von der Wellenlänge des Lichts abhängt. Für jede Farbe gilt im Stoff v = c / n mit der Brechzahl n für diese Farbe.',
  }),
  pm({
    key: 'disp-paare-anwendung',
    q: 'Ordne jeder Erscheinung oder Anwendung die passende Erklärung zu.',
    pairs: [
      ['Farbsäume an Kontrasträndern bei einer einfachen Kameralinse', 'Die Brennweite der Linse hängt von der Farbe des Lichts ab.'],
      ['Ein Achromat aus Kron- und Flintglas', 'Zwei Glassorten gleichen die Farbabhängigkeit der Brechung weitgehend aus.'],
      ['Spektrometer in der Astronomie', 'Das Spektrum eines Sterns verrät, welche Stoffe in seiner Atmosphäre vorkommen.'],
      ['Farbige Ränder am äußeren Rand einer dicken Brillenlinse', 'Am Rand wirkt die Linse wie ein Prisma und zerlegt weißes Licht.'],
    ],
    why: 'Eine Linse bricht Licht verschiedener Farben verschieden stark, deshalb entstehen Farbfehler. Durch die Kombination zweier Glassorten lassen sie sich verringern. Spektrometer nutzen die Zerlegung des Lichts zur Analyse.',
    fw: 'Dispersion ist in optischen Geräten teils störend (Farbfehler), teils nützlich (Spektrometer). Linsen bestehen aus gekrümmten Glasflächen, am Rand ähnelt ihre Form einem Prisma.',
  }),
  pm({
    key: 'disp-paare-spektrenarten',
    q: 'Ordne jeder Lichtquelle das Spektrum zu, das sich mit einem Spektrometer zeigt.',
    pairs: [
      ['Glühwendel einer Halogenlampe', 'durchgehendes Farbband ohne Lücken'],
      ['Neonröhre', 'einzelne helle Linien auf dunklem Grund'],
      ['Sonnenlicht nach dem Weg durch die kühlere Sonnenatmosphäre', 'durchgehendes Farbband mit dunklen Linien'],
    ],
    why: 'Glühende feste Körper senden Licht aller Wellenlängen aus (kontinuierliches Spektrum). Leuchtende Gase senden nur ganz bestimmte Wellenlängen aus (Linienspektrum). Gase vor einer hellen Lichtquelle nehmen genau diese Wellenlängen auf und erzeugen dunkle Linien (Absorptionsspektrum).',
    fw: 'Jeder Stoff sendet im gasförmigen Zustand und bei Anregung Licht nur bei bestimmten Wellenlängen aus und nimmt auch nur bei diesen Wellenlängen Licht auf. Daran kann man ihn erkennen.',
    leftTitle: 'Lichtquelle',
    rightTitle: 'Spektrum',
  }),
  ce({
    key: 'disp-ce-aufbau',
    q: 'Ordne jeder Änderung am Versuchsaufbau mit weißem Licht und Prisma die Wirkung auf dem Schirm zu.',
    pairs: [
      ['Flintglas statt Kronglas wird verwendet.', 'Die Farben werden stärker aufgefächert.'],
      ['Der Schirm wird weiter vom Prisma entfernt.', 'Das Farbband auf dem Schirm wird breiter.'],
      ['Das Glasprisma wird durch ein gleich geformtes, mit Wasser gefülltes Hohlprisma ersetzt.', 'Das Farbband wird schmaler, weil Wasser das Licht weniger stark nach Farben trennt.'],
      ['Ein einfarbiger Laser ersetzt das weiße Licht.', 'Es entsteht kein Farbband, nur ein einzelner abgelenkter Punkt.'],
    ],
    why: 'Flintglas hat die stärkere Dispersion als Kronglas, Wasser eine schwächere. Auf dem Schirm wächst die Breite des Farbbands mit dem Abstand. Ein Laser liefert nur eine Wellenlänge, die nur in eine Richtung abgelenkt wird.',
    fw: 'Die Breite eines Spektrums hängt vom Glas, von der Prismenform und vom Abstand des Schirms ab. Es können nur Farben auftreten, die im einfallenden Licht enthalten sind.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  val({
    key: 'disp-farbfehler-linse',
    q: 'Eine einfache Sammellinse hat für rotes Licht die Brennweite 10,0 cm und für violettes Licht 9,6 cm. Ein Gegenstand steht 30 cm vor der Linse. Wie weit liegen die scharfen Bilder für rotes und violettes Licht auseinander? Gib den Abstand in Zentimetern auf zwei Nachkommastellen an.',
    value: 0.88,
    unit: 'cm',
    kind: 'decimal',
    eps: 0.02,
    why: 'Rot: 1/b = 1/10,0 cm − 1/30 cm = 2/30 cm, also b = 15,00 cm. Violett: 1/b = 1/9,6 cm − 1/30 cm, also b = 288/20,4 cm ≈ 14,12 cm. Die Bildorte unterscheiden sich um etwa 0,88 cm (Farblängsfehler).',
    fw: 'Weil die Brechzahl von der Farbe abhängt, hat eine Linse für jede Farbe eine etwas andere Brennweite. Für jede Farbe gilt die Abbildungsgleichung 1/f = 1/g + 1/b mit der zugehörigen Brennweite.',
  }),
  val({
    key: 'disp-geschwindigkeitsunterschied',
    q: 'Für ein Glas gilt für rotes Licht n = 1,51 und für violettes Licht n = 1,53. Um wie viel ist rotes Licht im Glas schneller als violettes? Rechne mit c = 3,0·10⁸ m/s und gib den Unterschied in der Einheit 10⁶ m/s an, auf eine Nachkommastelle gerundet.',
    value: 2.6,
    unit: '10⁶ m/s',
    kind: 'decimal',
    eps: 0.05,
    why: 'Rot: v = c / n = 3,0·10⁸ m/s : 1,51 ≈ 198,7·10⁶ m/s. Violett: v = 3,0·10⁸ m/s : 1,53 ≈ 196,1·10⁶ m/s. Der Unterschied beträgt etwa 2,6·10⁶ m/s, also nur etwa 1,3 Prozent.',
    fw: 'In einem Stoff mit der Brechzahl n breitet sich Licht mit v = c / n aus. Weil sich die Brechzahlen für verschiedene Farben nur wenig unterscheiden, sind die Geschwindigkeitsunterschiede klein, reichen aber für sichtbare Farbaufspaltung.',
  }),
  val({
    key: 'disp-glasfaser-pulse',
    q: 'Zwei Lichtpulse verschiedener Farbe starten gleichzeitig am Anfang einer 10 km langen Glasfaser. Für die erste Farbe hat der Kern die Brechzahl 1,450, für die zweite Farbe 1,453. Rechne mit c = 3,0·10⁸ m/s. Um wie viele Nanosekunden kommt der schnellere Puls früher am Ende der Faser an? (1 ns = 10⁻⁹ s)',
    value: 100,
    unit: 'ns',
    kind: 'integer',
    why: 'Mit v = c / n und t = s / v ist t = s · n / c. Für die erste Farbe gilt t₁ = 10 000 m · 1,450 : 3,0·10⁸ m/s ≈ 48 333 ns, für die zweite t₂ = 10 000 m · 1,453 : 3,0·10⁸ m/s ≈ 48 433 ns. Der Unterschied beträgt 100 ns. Bei sehr schnellen Datenübertragungen verbreitern sich die Pulse dadurch, deshalb nutzt man möglichst einfarbiges Laserlicht.',
    fw: 'In einem Stoff mit der Brechzahl n breitet sich Licht mit v = c / n aus, die Laufzeit auf der Strecke s ist t = s / v. Die Brechzahl eines Stoffes hängt von der Wellenlänge des Lichts ab.',
  }),
  mc({
    key: 'disp-prisma-weisse-flaeche',
    q: 'Du betrachtest durch ein Prisma ein weißes Blatt, das auf einem schwarzen Tisch liegt. Wo siehst du farbige Säume?',
    right: 'Nur an den Rändern des Blattes; in seiner Mitte überlagern sich die Farben benachbarter Punkte wieder zu Weiß.',
    wrong: [
      'Über das ganze Blatt verteilt, weil jeder Punkt des Blattes als eigenes Farbband erscheint.',
      'Gar nicht, denn ein Prisma zerlegt nur das Licht einer einzelnen punktförmigen Lichtquelle.',
      'Nur auf dem schwarzen Tisch, weil dort die vom Blatt abgetrennten Farben übrig bleiben.',
    ],
    why: 'Das Prisma verschiebt das Bild für jede Farbe ein wenig anders. Im Inneren des Blattes kommen an jeder Stelle alle Farben an: Es bleibt weiß. Nur am Rand fehlt auf der einen Seite das Licht des benachbarten Punktes, dort bleibt ein farbiger Saum (auf der einen Seite rötlich, auf der anderen bläulich).',
    fw: 'Weißes Licht ist ein Gemisch vieler Farben. Ein Prisma lenkt jede Farbe um einen etwas anderen Winkel ab und verschiebt deshalb das Bild eines Gegenstands je nach Farbe ein wenig.',
    hint: 'Wähle die zutreffende Beobachtung:',
  }),
  ms({
    key: 'disp-multi-linse-spiegel',
    q: 'Welche Aussagen über Farbfehler bei optischen Geräten sind richtig?',
    right: [
      'Bei einer einfachen Sammellinse ist die Brennweite für blaues Licht kleiner als für rotes Licht.',
      'Ein Hohlspiegel hat für alle Farben dieselbe Brennweite, weil das Reflexionsgesetz nicht von der Wellenlänge abhängt.',
      'Der Farbfehler einer Linse entsteht, weil die Brechzahl des Glases von der Farbe abhängt.',
    ],
    wrong: [
      'Bei einer einfachen Sammellinse ist die Brennweite für rotes Licht kleiner als für blaues Licht.',
      'Ein Spiegelteleskop hat Farbfehler, weil Spiegel die Farben unterschiedlich stark reflektieren.',
    ],
    why: 'Blaues Licht hat im Glas die größere Brechzahl und wird stärker gebrochen; sein Brennpunkt liegt deshalb näher an der Linse. Bei der Reflexion an einem Spiegel gilt für jede Wellenlänge derselbe Winkel; deshalb nutzt man in großen Teleskopen als Objektiv Spiegel statt Linsen.',
    fw: 'Die Brennweite einer Linse hängt von der Brechzahl des Glases ab. Bei einem Spiegel wird das Licht nach dem Reflexionsgesetz zurückgeworfen: Einfallswinkel und Reflexionswinkel sind gleich.',
  }),
)

// ─── ph-k10-lb3-cf: c = λ·f ───────────────────────────────────────────────────

const cf: Topic['generate'] = mixedVariants(
  val({
    key: 'cf-frequenz-orange',
    q: 'Eine orangefarbene Leuchtdiode sendet Licht der Wellenlänge 600 nm aus (1 nm = 10⁻⁹ m). Berechne die Frequenz mit c = 3,0·10⁸ m/s. Gib sie in Terahertz an (1 THz = 10¹² Hz).',
    value: 500,
    unit: 'THz',
    kind: 'integer',
    why: 'f = c / λ = 3,0·10⁸ m/s : 6,0·10⁻⁷ m = 5,0·10¹⁴ Hz = 500 THz.',
    fw: 'Für jede Welle gilt: Ausbreitungsgeschwindigkeit = Wellenlänge · Frequenz. Für Licht im Vakuum ist c = λ · f. Die Wellenlänge muss dabei in Metern eingesetzt werden.',
  }),
  val({
    key: 'cf-wellenlaenge-violett',
    q: 'Licht hat im Vakuum die Frequenz 750 THz (1 THz = 10¹² Hz). Berechne die Wellenlänge mit c = 3,0·10⁸ m/s. Gib sie in Nanometern an (1 nm = 10⁻⁹ m).',
    value: 400,
    unit: 'nm',
    kind: 'integer',
    why: 'λ = c / f = 3,0·10⁸ m/s : 7,5·10¹⁴ Hz = 4,0·10⁻⁷ m = 400 nm. Das ist violettes Licht.',
    fw: 'Aus c = λ · f folgt für die Wellenlänge λ = c / f. Je größer die Frequenz, desto kleiner ist im Vakuum die Wellenlänge.',
  }),
  val({
    key: 'cf-laserpointer-frequenz',
    q: 'Ein grüner Laserpointer sendet Licht der Wellenlänge 532 nm aus (1 nm = 10⁻⁹ m). Berechne die Frequenz mit c = 3,0·10⁸ m/s. Gib sie in Terahertz an (1 THz = 10¹² Hz), gerundet auf eine ganze Zahl.',
    value: 564,
    unit: 'THz',
    kind: 'decimal',
    eps: 1,
    why: 'f = c / λ = 3,0·10⁸ m/s : 5,32·10⁻⁷ m = 5,64·10¹⁴ Hz = 564 THz.',
    fw: 'Die Frequenz von Licht ist sehr groß, sie liegt bei einigen Hundert Terahertz. Sie lässt sich aus c = λ · f berechnen und mit einem Taschenrechner auf die Einheit THz umrechnen.',
  }),
  val({
    key: 'cf-laserpointer-wasser',
    q: 'Das Licht desselben grünen Laserpointers (Wellenlänge 532 nm in Luft) läuft in Wasser mit der Brechzahl n = 1,33. Die Wellenlänge im Stoff ist λ = λ₀ / n, wobei λ₀ die Wellenlänge im Vakuum ist. Welche Wellenlänge hat das Licht im Wasser? Gib sie in Nanometern an.',
    value: 400,
    unit: 'nm',
    kind: 'integer',
    why: 'λ = 532 nm : 1,33 = 400 nm. Die Frequenz bleibt gleich, die Ausbreitungsgeschwindigkeit sinkt auf v = c / n; deshalb wird die Wellenlänge kleiner. Im Wasser ist sie nur noch etwa drei Viertel so groß wie in Luft.',
    fw: 'Beim Übergang in einen Stoff bleibt die Frequenz einer Welle gleich. Wegen v = λ · f ändert sich dann die Wellenlänge im gleichen Verhältnis wie die Geschwindigkeit.',
  }),
  val({
    key: 'cf-pulslaenge-fs',
    q: 'Ein Laser sendet einen Lichtpuls aus, der 10 fs lang dauert (1 fs = 10⁻¹⁵ s). Wie lang ist der Puls im Raum, wenn er sich mit c = 3,0·10⁸ m/s ausbreitet? Gib die Länge in Mikrometern an (1 µm = 10⁻⁶ m).',
    value: 3,
    unit: 'µm',
    kind: 'decimal',
    eps: 0.01,
    why: 'Die Länge des Pulses ist s = c · t = 3,0·10⁸ m/s · 1,0·10⁻¹⁴ s = 3,0·10⁻⁶ m = 3,0 µm. Das entspricht nur wenigen Wellenlängen sichtbaren Lichts.',
    fw: 'Ein Lichtpuls legt in der Zeit t die Strecke s = c · t zurück. Ultrakurze Laserpulse sind deshalb im Raum nur wenige Mikrometer lang.',
  }),
  ce({
    key: 'cf-ce-aenderungen',
    q: 'Ordne jeder Änderung die Folge für die Wellengrößen zu.',
    pairs: [
      ['Die Frequenz einer Lichtwelle im Vakuum wird verdoppelt.', 'Die Wellenlänge wird halbiert.'],
      ['Die Wellenlänge im Vakuum wird dreimal so groß.', 'Die Frequenz sinkt auf ein Drittel.'],
      ['Licht geht von Luft in Glas über.', 'Die Wellenlänge wird kleiner, die Frequenz bleibt gleich.'],
      ['Licht geht von Wasser in Luft über.', 'Die Wellenlänge wird größer, die Frequenz bleibt gleich.'],
    ],
    why: 'Im Vakuum ist c fest, deshalb sind λ und f umgekehrt proportional. Beim Übergang in einen anderen Stoff bleibt f gleich, v ändert sich; wegen v = λ · f ändert sich λ im selben Verhältnis wie v.',
    fw: 'Für jede Welle gilt: Ausbreitungsgeschwindigkeit v = Wellenlänge λ · Frequenz f. Für Licht im Vakuum ist v = c = 3,0·10⁸ m/s. Die Brechzahl n gibt an, um welchen Faktor Licht in einem Stoff langsamer ist als im Vakuum.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  mc({
    key: 'cf-frequenz-bleibt',
    q: 'Rotes Licht geht von Luft in Wasser über. Welche Größe bleibt dabei unverändert?',
    right: 'die Frequenz',
    wrong: ['die Wellenlänge', 'die Ausbreitungsgeschwindigkeit', 'Wellenlänge und Geschwindigkeit zusammen'],
    why: 'Die Frequenz wird von der Lichtquelle vorgegeben und bleibt an der Grenzfläche gleich. Die Geschwindigkeit ist im Wasser kleiner, deshalb wird auch die Wellenlänge kleiner.',
    fw: 'Die Beziehung v = λ · f verbindet Ausbreitungsgeschwindigkeit, Wellenlänge und Frequenz einer Welle. Wasser hat eine größere Brechzahl als Luft; Licht ist dort langsamer.',
    hint: 'Wähle die zutreffende Größe:',
  }),
  () =>
    tag(
      dragDropSlotsTask({
        question: 'Baue die Gleichung, mit der man aus der Wellenlänge λ und der Lichtgeschwindigkeit c die Frequenz f von Licht im Vakuum berechnet.',
        items: [
          { label: 'f', value: 0 },
          { label: '=', value: 1 },
          { label: 'c', value: 2 },
          { label: '/', value: 3 },
          { label: 'λ', value: 4 },
          { label: '·', value: 5 },
        ],
        correctSlots: [0, 1, 2, 3, 4],
        solution: 'f = c / λ',
        explanation:
          'Aus c = λ · f folgt durch Division durch λ die Gleichung f = c / λ. Die Frequenz ist die Lichtgeschwindigkeit geteilt durch die Wellenlänge.',
      }),
      'cf-formel-bauen',
      'Für Wellen gilt: Geschwindigkeit gleich Wellenlänge mal Frequenz. Um nach einer Größe aufzulösen, teilt man beide Seiten der Gleichung durch die andere Größe.',
    ),
  srt({
    key: 'cf-sort-frequenz',
    q: 'Ordne die Lichtfarben nach der Frequenz ihres Lichts. Beginne mit der kleinsten Frequenz.',
    inOrder: [
      'rotes Licht (λ = 700 nm)',
      'gelbes Licht (λ = 580 nm)',
      'grünes Licht (λ = 520 nm)',
      'blaues Licht (λ = 450 nm)',
      'violettes Licht (λ = 400 nm)',
    ],
    why: 'Im Vakuum ist f = c / λ. Je kleiner die Wellenlänge, desto größer die Frequenz. Die Reihenfolge nach wachsender Frequenz ist deshalb die Reihenfolge nach abnehmender Wellenlänge.',
    fw: 'Frequenz und Wellenlänge sind über c = λ · f gekoppelt. Wer eine der beiden Größen kennt, kann die andere berechnen.',
  }),
  ms({
    key: 'cf-multi-aussagen',
    q: 'Welche Aussagen über rotes und blaues Licht im Vakuum sind richtig?',
    right: [
      'Beide breiten sich mit derselben Geschwindigkeit aus.',
      'Blaues Licht hat die kleinere Wellenlänge und die größere Frequenz.',
      'Das Produkt aus Wellenlänge und Frequenz ist bei beiden gleich.',
    ],
    wrong: [
      'Rotes Licht ist im Vakuum schneller als blaues Licht.',
      'Rotes Licht hat die größere Frequenz, weil seine Wellenlänge größer ist.',
    ],
    why: 'Im Vakuum haben alle elektromagnetischen Wellen die Geschwindigkeit c. Weil c = λ · f gilt, hat die Welle mit der kleineren Wellenlänge die größere Frequenz. Blau hat deshalb die größere Frequenz.',
    fw: 'Wellenlänge λ, Frequenz f und Ausbreitungsgeschwindigkeit c einer Lichtwelle im Vakuum hängen über c = λ · f zusammen. Dabei gibt man die Wellenlänge in Metern und die Frequenz in Hertz (1/s) an.',
  }),
  () =>
    tag(
      coordinateClickTask({
        question:
          'Im Diagramm ist auf der x-Achse die Wellenlänge in Einheiten von 100 nm und auf der y-Achse die Frequenz in Einheiten von 100 THz aufgetragen (1 nm = 10⁻⁹ m, 1 THz = 10¹² Hz). Trage den Punkt für Licht der Wellenlänge 500 nm ein. Rechne mit c = 3,0·10⁸ m/s.',
        x: 5,
        y: 6,
        xRange: [0, 11],
        yRange: [0, 11],
        solution: 'Der Punkt liegt bei (5|6): λ = 500 nm und f = 600 THz.',
        explanation:
          'f = c / λ = 3,0·10⁸ m/s : 5,0·10⁻⁷ m = 6,0·10¹⁴ Hz = 600 THz. In den gewählten Einheiten ist das x = 5 und y = 6. Der Punkt gehört zu grünem Licht.',
        instruction: 'Tippe auf den Punkt im Koordinatensystem:',
      }),
      'cf-koord-lambda-f',
      'Zwischen Wellenlänge und Frequenz gilt im Vakuum f = c / λ. Im Diagramm f über λ ergeben die Wertepaare keine Gerade, sondern eine fallende Kurve.',
    ),
  () =>
    tag(
      numberLineMultiTask({
        question:
          'Ordne die Lichtfarben auf der Frequenzachse ein. Die Zahlengerade zeigt die Frequenz in Terahertz (1 THz = 10¹² Hz). Wellenlängen im Vakuum: rot 667 nm, grün 545 nm, blau 462 nm, violett 400 nm. Rechne mit c = 3,0·10⁸ m/s.',
        min: 300,
        max: 800,
        step: 100,
        snap: 50,
        tolerance: 25,
        labelEvery: 1,
        items: [
          { id: 'r', label: 'rot', value: 450 },
          { id: 'g', label: 'grün', value: 550 },
          { id: 'b', label: 'blau', value: 650 },
          { id: 'v', label: 'violett', value: 750 },
        ],
        solution: 'rot etwa 450 THz, grün etwa 550 THz, blau etwa 650 THz, violett etwa 750 THz.',
        explanation:
          'Mit f = c / λ ergibt sich: rot 3,0·10⁸ : 6,67·10⁻⁷ ≈ 4,5·10¹⁴ Hz = 450 THz; grün ≈ 550 THz; blau ≈ 650 THz; violett 3,0·10⁸ : 4,0·10⁻⁷ = 750 THz. Je kürzer die Wellenlänge, desto größer die Frequenz.',
      }),
      'cf-zahlenstrahl-frequenzen',
      'Die Frequenz von Licht erhält man im Vakuum aus f = c / λ. Wellenlängen in nm rechnet man mit 1 nm = 10⁻⁹ m in Meter um.',
    ),
  mc({
    key: 'cf-fehleranalyse',
    q: 'Ein Schüler berechnet die Frequenz von Licht mit λ = 500 nm so: f = c · λ = 3,0·10⁸ m/s · 5,0·10⁻⁷ m = 150. Was hat er falsch gemacht?',
    right: 'Er muss die Lichtgeschwindigkeit durch die Wellenlänge teilen: f = c / λ.',
    wrong: [
      'Er muss die Wellenlänge in Kilometern einsetzen.',
      'Er muss die Wellenlänge durch die Lichtgeschwindigkeit teilen: f = λ / c.',
      'Es ist alles richtig, nur die Einheit Hz fehlt hinter dem Ergebnis.',
    ],
    why: 'Aus c = λ · f folgt f = c / λ. Der Schüler hat multipliziert statt geteilt. Richtig ist f = 3,0·10⁸ m/s : 5,0·10⁻⁷ m = 6,0·10¹⁴ Hz. Das Ergebnis 150 hat nicht einmal die Einheit einer Frequenz.',
    fw: 'Bei Rechnungen mit Formeln hilft eine Einheitenprobe: Eine Frequenz hat die Einheit 1/s, eine Geschwindigkeit m/s und eine Länge m. Beim Umstellen einer Formel prüft man, ob auf beiden Seiten dieselbe Einheit steht.',
  }),
)

// ─── ph-k10-lb3-em-spektrum: Elektromagnetisches Spektrum ──────────────────────

const emSpektrum: Topic['generate'] = mixedVariants(
  () =>
    tag(
      numberLineMultiTask({
        question:
          'Die Zahlengerade zeigt die Wellenlänge in Nanometern. Setze jede Marke ungefähr auf eine typische Wellenlänge der Strahlung: UV-A-Strahlung sowie blaues, grünes und rotes Licht.',
        min: 200,
        max: 800,
        step: 100,
        snap: 50,
        tolerance: 50,
        labelEvery: 1,
        items: [
          { id: 'uv', label: 'UV-A', value: 350 },
          { id: 'b', label: 'blau', value: 450 },
          { id: 'g', label: 'grün', value: 550 },
          { id: 'r', label: 'rot', value: 650 },
        ],
        solution: 'UV-A etwa 350 nm, blau etwa 450 nm, grün etwa 550 nm, rot etwa 650 nm.',
        explanation:
          'Sichtbares Licht reicht von etwa 380 nm (violett) bis etwa 780 nm (rot). UV-A liegt mit 315 bis 380 nm kurzwellig davor. Typische Werte sind: UV-A etwa 350 nm, blau etwa 450 nm, grün etwa 550 nm, rot etwa 650 nm. Jede Marke gilt als richtig, wenn sie höchstens 50 nm daneben liegt.',
      }),
      'em-zahlenstrahl-wellenlaengen',
      'Das Auge nimmt nur einen kleinen Ausschnitt des elektromagnetischen Spektrums als Licht wahr. Kürzere und längere Wellenlängen schließen sich an beiden Seiten an und tragen eigene Namen.',
    ),
  srt({
    key: 'em-sort-wellenlaenge',
    q: 'Ordne die Strahlungsarten nach ihrer Wellenlänge. Beginne mit der kürzesten Wellenlänge.',
    inOrder: ['Ultraviolettstrahlung', 'violettes Licht', 'grünes Licht', 'rotes Licht', 'Infrarotstrahlung'],
    why: 'Ultraviolett liegt kurzwellig hinter dem Violetten, Infrarot langwellig hinter dem Roten. Im sichtbaren Bereich steigt die Wellenlänge von Violett (etwa 400 nm) über Grün (etwa 550 nm) bis Rot (etwa 700 nm).',
    fw: 'Infrarot-, sichtbare und Ultraviolettstrahlung sind elektromagnetische Wellen. Infrarot schließt sich an das rote Ende des sichtbaren Spektrums an, Ultraviolett an das violette Ende.',
  }),
  ce({
    key: 'em-ce-anwendung',
    q: 'Ordne jeder Beobachtung oder Anwendung die passende Erklärung zu.',
    pairs: [
      ['Eine Wärmebildkamera zeigt einen Heizkörper hell.', 'Sie misst Infrarotstrahlung, die jeder warme Körper aussendet.'],
      ['Eine Überwachungskamera zeigt nachts ein Bild, obwohl kein sichtbares Licht brennt.', 'Infrarotstrahler beleuchten die Szene; die Kamera erfasst die Strahlung, die das Auge nicht sieht.'],
      ['Am Strand tritt trotz kühler Brise ein Sonnenbrand auf.', 'UV-B-Strahlung schädigt die Hautzellen, unabhängig von der Temperatur.'],
      ['Pflanzen wachsen unter roten und blauen LED-Lampen.', 'Chlorophyll nimmt Licht in diesen Bereichen des sichtbaren Spektrums auf.'],
    ],
    why: 'Die Wirkung einer Strahlung hängt vom Spektralbereich ab. Infrarot wird als Wärme bemerkt und lässt sich mit Wärmebildkameras nachweisen, UV-Strahlung schädigt Zellen, sichtbares Licht treibt die Photosynthese an.',
    fw: 'Für Wirkung und Nachweis von Strahlung ist die Wellenlänge entscheidend. Infrarot, sichtbares Licht und Ultraviolett unterscheiden sich in Entstehung, Wirkung auf Stoffe und Nachweisverfahren.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Erklärung',
  }),
  val({
    key: 'em-frequenz-uv-c',
    q: 'Eine Entkeimungslampe sendet UV-C-Strahlung der Wellenlänge 250 nm aus (1 nm = 10⁻⁹ m). Berechne die Frequenz mit c = 3,0·10⁸ m/s. Gib sie in Terahertz an (1 THz = 10¹² Hz).',
    value: 1200,
    unit: 'THz',
    kind: 'integer',
    why: 'f = c / λ = 3,0·10⁸ m/s : 2,5·10⁻⁷ m = 1,2·10¹⁵ Hz = 1200 THz. Das ist mehr als das Doppelte der Frequenz von grünem Licht.',
    fw: 'Ultraviolettstrahlung hat kürzere Wellenlängen und deshalb größere Frequenzen als sichtbares Licht. Die Umrechnung erfolgt mit c = λ · f.',
  }),
  val({
    key: 'em-frequenz-ir-koerper',
    q: 'Ein menschlicher Körper sendet Wärmestrahlung mit der Wellenlänge von etwa 10 µm aus (1 µm = 10⁻⁶ m). Berechne die Frequenz mit c = 3,0·10⁸ m/s. Gib sie in Terahertz an (1 THz = 10¹² Hz).',
    value: 30,
    unit: 'THz',
    kind: 'integer',
    why: 'f = c / λ = 3,0·10⁸ m/s : 1,0·10⁻⁵ m = 3,0·10¹³ Hz = 30 THz. Das ist deutlich weniger als bei sichtbarem Licht.',
    fw: 'Infrarotstrahlung hat größere Wellenlängen und deshalb kleinere Frequenzen als sichtbares Licht. Jeder Körper sendet abhängig von seiner Temperatur Infrarotstrahlung aus.',
  }),
  val({
    key: 'em-faktor-ir-uv',
    q: 'Nahe Infrarotstrahlung hat die Wellenlänge 1,4 µm, UV-A-Strahlung die Wellenlänge 350 nm (1 µm = 1000 nm). Wievielmal so groß wie die UV-Wellenlänge ist die Infrarot-Wellenlänge?',
    value: 4,
    kind: 'integer',
    why: '1,4 µm = 1400 nm. Es ist 1400 nm : 350 nm = 4. Die Frequenz der UV-A-Strahlung ist deshalb viermal so groß wie die der Infrarotstrahlung.',
    fw: 'Zum Vergleich von Wellenlängen rechnet man in dieselbe Einheit um. Es gilt 1 µm = 1000 nm. Da c = λ · f gilt, verhalten sich die Frequenzen umgekehrt wie die Wellenlängen.',
  }),
  mc({
    key: 'em-fensterglas-uv',
    q: 'Hinter einer Fensterscheibe aus normalem Glas wird man trotz Sonnenschein kaum braun. Wie lässt sich das erklären?',
    right: 'Normales Fensterglas lässt sichtbares Licht durch, absorbiert aber den größten Teil der kurzwelligen UV-B-Strahlung.',
    wrong: [
      'Sichtbares Licht und UV-Strahlung werden an Glas gleich stark reflektiert.',
      'Hinter Glas ist die Sonne schwächer, weil Glas die Infrarotstrahlung reflektiert.',
      'UV-Strahlung breitet sich nur in Luft aus, nicht durch feste Stoffe.',
    ],
    why: 'Ob ein Stoff Strahlung durchlässt, hängt von der Wellenlänge ab. Fensterglas ist für sichtbares Licht durchlässig, nimmt aber kurzwelligere UV-B-Strahlung weitgehend auf. Deshalb bleibt hinter Glas die Bräunung der Haut weitgehend aus.',
    fw: 'Ob ein Stoff Strahlung durchlässt oder aufnimmt, wird durch die Wellenlänge der Strahlung mitbestimmt. Ultraviolettstrahlung wird in drei Bereiche eingeteilt: UV-A, UV-B und UV-C.',
  }),
  ms({
    key: 'em-multi-gemeinsam',
    q: 'Welche Aussagen gelten für Infrarotstrahlung, sichtbares Licht und Ultraviolettstrahlung gemeinsam?',
    right: [
      'Alle sind elektromagnetische Wellen.',
      'Alle breiten sich im Vakuum mit derselben Geschwindigkeit aus.',
      'Bei allen gilt der Zusammenhang c = λ · f.',
    ],
    wrong: [
      'Ultraviolettstrahlung hat eine größere Wellenlänge als sichtbares Licht.',
      'Infrarotstrahlung hat eine größere Frequenz als sichtbares Licht.',
    ],
    why: 'Infrarot, Licht und UV unterscheiden sich nur in Wellenlänge und Frequenz, nicht in der Art der Welle. Ultraviolett hat die kleinere Wellenlänge und die größere Frequenz als sichtbares Licht, Infrarot die größere Wellenlänge und die kleinere Frequenz.',
    fw: 'Das elektromagnetische Spektrum umfasst Wellen sehr verschiedener Wellenlänge, die sich in Entstehung, Nachweis und Wirkung unterscheiden. Infrarot, sichtbares Licht und Ultraviolett liegen dicht beieinander.',
  }),
  mc({
    key: 'em-waermebild-glas',
    q: 'Eine Wärmebildkamera zeigt eine Person hinter einer Glasscheibe nur als dunkle Fläche, obwohl man die Person mit bloßem Auge gut sieht. Wie lässt sich das erklären?',
    right: 'Glas ist für sichtbares Licht durchlässig, aber nicht für die langwellige Infrarotstrahlung, die der Körper aussendet.',
    wrong: [
      'Die Kamera misst nur sichtbares Licht, das der Körper selbst aussendet.',
      'Infrarotstrahlung kann sich in Luft nur ohne Hindernisse ausbreiten, Licht dagegen nicht.',
      'Glas reflektiert alle Strahlung gleich stark, die Kamera sieht deshalb nur das Spiegelbild.',
    ],
    why: 'Die Kamera erfasst die Infrarotstrahlung warmer Körper (Wellenlänge um 10 µm). Gewöhnliches Glas lässt diese langwellige Strahlung nicht durch. Sichtbares Licht dringt dagegen hindurch, deshalb sieht das Auge die Person.',
    fw: 'Wärmebildkameras arbeiten im Infrarotbereich und zeigen die Temperaturverteilung von Oberflächen. Jeder Körper sendet abhängig von seiner Temperatur Infrarotstrahlung aus.',
  }),
  ms({
    key: 'em-multi-uv-anwendungen',
    q: 'Welche Anwendungen nutzen Ultraviolettstrahlung?',
    right: [
      'Sicherheitsmerkmale auf Geldscheinen leuchten unter Schwarzlicht.',
      'Entkeimung von Trinkwasser mit einer Lampe.',
      'Nachweis von Verunreinigungen durch Fluoreszenz.',
    ],
    wrong: [
      'Datenübertragung per TV-Fernbedienung.',
      'Wärmebildaufnahmen von Gebäuden.',
    ],
    why: 'UV-Strahlung regt manche Stoffe zum Leuchten an (Fluoreszenz) und schädigt Mikroorganismen. Fernbedienungen und Wärmebildkameras arbeiten mit Infrarotstrahlung.',
    fw: 'Ultraviolettstrahlung ist energiereicher als sichtbares Licht und wirkt deshalb stärker auf Stoffe und Zellen. Das macht sie nützlich für Nachweisverfahren und Entkeimung, aber auch für Haut und Augen gefährlich.',
  }),
  mc({
    key: 'em-frequenz-bereich',
    q: 'Eine Strahlung hat die Frequenz 1,0·10¹⁵ Hz. Mit c = 3,0·10⁸ m/s und dem sichtbaren Bereich von etwa 380 nm bis 780 nm: Zu welchem Bereich gehört sie?',
    right: 'zum Ultraviolett, denn die Wellenlänge beträgt 300 nm und liegt unter 380 nm',
    wrong: [
      'zum sichtbaren Licht, denn 300 nm erscheint als Blau',
      'zum Infrarot, denn eine Frequenz von 10¹⁵ Hz ist sehr groß, also ist auch die Wellenlänge sehr lang',
      'zum sichtbaren Licht, denn die Wellenlänge beträgt 3 µm',
    ],
    why: 'λ = c / f = 3,0·10⁸ m/s : 1,0·10¹⁵ Hz = 3,0·10⁻⁷ m = 300 nm. Das ist kürzer als die Wellenlänge von violettem Licht (etwa 380 nm), die Strahlung gehört zum Ultraviolett. Große Frequenz bedeutet kleine Wellenlänge.',
    fw: 'Aus c = λ · f lässt sich die Wellenlänge berechnen. Die Grenzen zwischen den Spektralbereichen sind nicht scharf, aber für die Einordnung genügen die ungefähren Werte.',
  }),
  mc({
    key: 'em-auge-ir',
    q: 'Infrarotstrahlung ist wie sichtbares Licht eine elektromagnetische Welle. Warum sehen wir sie trotzdem nicht?',
    right: 'Die Sehzellen der Netzhaut sprechen nur auf einen schmalen Wellenlängenbereich an; Infrarot liegt außerhalb davon.',
    wrong: [
      'Infrarotstrahlung breitet sich nicht durch Luft aus.',
      'Infrarotstrahlung ist keine Welle, sondern ein Strom von Wärmeteilchen.',
      'Infrarotstrahlung ist zu schnell für das Auge.',
    ],
    why: 'Das Auge ist nur für Wellenlängen von etwa 380 nm bis 780 nm empfindlich. Infrarotstrahlung hat eine größere Wellenlänge, wird aber von der Haut als Wärme bemerkt. Ihre Geschwindigkeit ist im Vakuum genauso groß wie die des Lichts.',
    fw: 'Sehen ist an die Empfindlichkeit der Sehzellen gebunden. Andere Strahlungsarten lassen sich durch ihre Wirkung nachweisen, zum Beispiel durch Erwärmung oder Fluoreszenz.',
  }),
  ms({
    key: 'em-multi-uv-bereiche',
    q: 'Ultraviolettstrahlung teilt man in UV-A (315 bis 380 nm), UV-B (280 bis 315 nm) und UV-C (kürzer als 280 nm) ein. Welche Aussagen sind richtig?',
    right: [
      'UV-C hat von den drei Bereichen die größten Frequenzen und wird von der Atmosphäre fast vollständig zurückgehalten.',
      'UV-B kann Sonnenbrand verursachen und wird von der Ozonschicht zu einem großen Teil absorbiert.',
      'UV-A hat von den drei Bereichen die größte Wellenlänge und erreicht die Erdoberfläche am stärksten.',
    ],
    wrong: [
      'UV-A hat von den drei Bereichen die größte Frequenz, weil seine Wellenlänge am größten ist.',
      'Weil UV-Strahlung kurzwelliger ist als sichtbares Licht, ist sie energieärmer und für Zellen unschädlich.',
    ],
    why: 'Mit kleinerer Wellenlänge steigt die Frequenz (c = λ · f); UV-C hat deshalb die größten Frequenzen. Die Atmosphäre, vor allem das Ozon, hält UV-C vollständig und UV-B großenteils zurück; UV-A erreicht den Boden am stärksten. UV-Strahlung ist energiereicher als sichtbares Licht und kann Zellen schädigen.',
    fw: 'Wie stark eine Strahlung von der Atmosphäre und von Stoffen aufgenommen wird, hängt von ihrer Wellenlänge ab. Zwischen Wellenlänge und Frequenz gilt im Vakuum c = λ · f.',
  }),
  mc({
    key: 'em-sonnenbrille-uv',
    q: 'Zwei Sonnenbrillen sind gleich dunkel getönt, nur eine trägt das Siegel „UV 400“. Warum sollte man die Brille ohne Siegel besser nicht tragen?',
    right: 'Die Tönung schwächt nur das sichtbare Licht. Hinter dunklen Gläsern weitet sich die Pupille, und durchgelassene UV-Strahlung gelangt dann leichter ins Auge.',
    wrong: [
      'Dunkle Gläser schützen immer vor UV-Strahlung; das Siegel ist nur eine Angabe zur Kratzfestigkeit.',
      'UV-Strahlung ist für das Auge ungefährlich; nur sichtbares Licht kann die Netzhaut schädigen.',
      'Ohne Siegel lässt die Brille zu wenig sichtbares Licht durch, deshalb wird die Pupille zu klein.',
    ],
    why: 'Ob ein Glas UV-Strahlung zurückhält, hängt vom Material und einer Beschichtung ab, nicht von der Tönung. Dunkle Gläser ohne UV-Filter sind besonders ungünstig: Die Pupille wird größer, und die durchgelassene UV-Strahlung kann Hornhaut und Linse schädigen.',
    fw: 'Das Auge nimmt UV-Strahlung nicht wahr, sie kann aber Hornhaut und Netzhaut schädigen. Durchlässigkeit und Tönung eines Glases sind zwei verschiedene Eigenschaften.',
    hint: 'Wähle die zutreffende Begründung:',
  }),
  srt({
    key: 'em-sort-gluehfarben',
    q: 'Ein Eisenstab wird in einer Flamme immer stärker erhitzt. Ordne seine Erscheinung nach steigender Temperatur. Beginne mit der niedrigsten Temperatur.',
    inOrder: [
      'Der Stab ist warm, sendet aber nur unsichtbare Infrarotstrahlung aus.',
      'Der Stab glüht dunkelrot.',
      'Der Stab glüht orange.',
      'Der Stab glüht gelblich-weiß.',
    ],
    why: 'Jeder Körper sendet Wärmestrahlung aus. Bei niedriger Temperatur liegt sie ganz im Infrarot. Mit steigender Temperatur kommt zuerst rotes Licht hinzu (dunkelrot ab etwa 550 °C), dann Licht kürzerer Wellenlängen: orange bei etwa 900 °C, gelblich-weiß über 1200 °C.',
    fw: 'Die Strahlung, die ein heißer Körper aussendet, hängt von seiner Temperatur ab. Mit steigender Temperatur nimmt die abgestrahlte Leistung stark zu.',
  }),
)

const SCENARIO_GROUPS: Record<string, string> = {
  'brechung-messen-wasser': 'k10lb3-szenario-wasser-tabelle',
  'brechung-ablenkung-wasser': 'k10lb3-szenario-wasser-tabelle',
  'brechung-umkehrbarkeit': 'k10lb3-szenario-wasser-tabelle',
  'total-laufzeit-kabel-2km': 'k10lb3-szenario-kabel-laufzeit',
  'total-laufzeit-kabel-tiefsee': 'k10lb3-szenario-kabel-laufzeit',
  'linse-projektor-massstab': 'k10lb3-szenario-projektor',
  'linse-projektor-dia-abstand': 'k10lb3-szenario-projektor',
  'interferenz-doppelspalt-abstand': 'k10lb3-szenario-doppelspalt-rechnen',
  'interferenz-doppelspalt-wellenlaenge': 'k10lb3-szenario-doppelspalt-rechnen',
  'cf-laserpointer-frequenz': 'k10lb3-szenario-laser-532',
  'cf-laserpointer-wasser': 'k10lb3-szenario-laser-532',
  'interferenz-minima-zahlenstrahl': 'k10lb3-szenario-doppelspalt-minima',
  'interferenz-koord-minimum': 'k10lb3-szenario-doppelspalt-minima',
  'em-waermebild-glas': 'k10lb3-szenario-glas-strahlung',
  'em-fensterglas-uv': 'k10lb3-szenario-glas-strahlung',
  'em-ce-anwendung': 'k10lb3-szenario-glas-strahlung',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const short = task.dedupeKey?.startsWith(KEY) ? task.dedupeKey.slice(KEY.length) : task.dedupeKey
    const group = short ? SCENARIO_GROUPS[short] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K10_LB3_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k10-lb3-strahl': withScenarioGroups(strahl),
  'ph-k10-lb3-brechung': withScenarioGroups(brechung),
  'ph-k10-lb3-totalreflexion': withScenarioGroups(totalreflexion),
  'ph-k10-lb3-linse': withScenarioGroups(linse),
  'ph-k10-lb3-interferenz': withScenarioGroups(interferenz),
  'ph-k10-lb3-beugung': withScenarioGroups(beugung),
  'ph-k10-lb3-dispersion': withScenarioGroups(dispersion),
  'ph-k10-lb3-cf': withScenarioGroups(cf),
  'ph-k10-lb3-em-spektrum': withScenarioGroups(emSpektrum),
}
