/**
 * Physik Gymnasium Sachsen, Klasse 10, Wahlbereiche.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 *   - ph-k10-lbw-teleskop  Fernrohrtypen
 *   - ph-k10-lbw-digital  Analog und digital
 *   - ph-k10-lbw-pixel  Bildpunkte und Auflösung
 *
 * Handgeschriebene Geschwister (physik10.ts): ph-k10-lbw-fernrohr (Fernrohre: Objektiv/Okular nur
 * als Begriffsfragen), ph-k10-lbw-medien (Sender, Kanal, Empfänger), ph-k10-lbw-fernsehen
 * (Bildzeilen, Zeilenzahl). Deren Szenarien kommen hier nicht vor.
 *
 * Abgrenzung:
 * - Teleskop: Bauarten (Kepler, Galilei, Newton-Spiegelteleskop, Prismenfernglas), Vergrößerung
 *   V = f(Objektiv)/f(Okular), Tubuslänge, Zwischenbild und Bildkonstruktion. Nicht hier, weil in
 *   `physikK10Lb2NeuTopics.ts` (beobachtung) bereits behandelt: V = 1 200 mm : 20 mm, Lichtsammlung
 *   über den Durchmesser (Pupille), Standorte von Sternwarten, Lichtweg im einfachen Fernrohr.
 *   Die Sammellinse als Bauteil (Abbildungsgleichung, Bildarten) gehört zu `ph-k10-lb3-linse`;
 *   hier nur als Objektiv bzw. Okular mit anderen Werten und Szenarien.
 * - Digital: Abtasten, Quantisieren, Bit/Byte, Binärzahlen, Datenrate. Modulation und Funk bleiben bei
 *   K10 LB4; Pixel und Megapixel einfach bei K6 LB1 (`digitalbild`): hier nicht.
 * - Pixel: Auflösung, Farbtiefe, Speicherbedarf, Pixeldichte, Bildwiederholrate, Subpixel und
 *   Farbmischung. Keine Megapixel-Grundaufgaben (K6) und keine Zeilenzahlen (physik10.ts).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN (physik10.ts) gewinnt bei Überschneidung.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k10n:), mindestens 10 unique Aufgaben je
 *   Thema; Aufgaben zum selben Szenario teilen eine Content-Identität (SCENARIO_GROUPS).
 * - Konventionen: Dezimalkomma, Einheiten. Die Fallbeschleunigung g und die Lichtgeschwindigkeit c
 *   werden in diesen Themen nicht benötigt (physik10.ts nutzt sie hier nicht). Vorsätze und
 *   Zehnerpotenzen sparsam und in der Aufgabe erklärt: 1 kB = 1 000 Byte, 1 MB = 1 000 000 Byte,
 *   1 kbit = 1 000 Bit, 1 Byte = 8 Bit, 1 µs = 10⁻⁶ s. Abbildungsgleichung 1/f = 1/g + 1/b wie in
 *   `ph-k10-lb3-linse`. Brennweiten von Fernrohren in mm.
 * Prüfen: npx vitest run physikNeuQuality -t "K10 LBW"
 */
import type { Rng } from '../lib/rng'
import { generateCoordinateSceneSvg, type CoordinateScene } from '../lib/coordinateScene'
import { classifySlotsTask } from './biologieHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  rayDiagramTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K10_LBW_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k10-lbw-teleskop',
  'ph-k10-lbw-digital',
  'ph-k10-lbw-pixel',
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

interface ClsSpec {
  key: string
  q: string
  slots: string[]
  /** [Begriff, Index des Faches in slots] */
  items: Array<[string, number]>
  why: string
  fw: string
}

/** Zuordnung vieler Begriffe zu wenigen Kategorien (Ziehen in Felder). */
const cls =
  (s: ClsSpec) =>
  (rng: Rng): Task => ({
    ...classifySlotsTask(rng, {
      question: s.q,
      slotLabels: s.slots,
      itemLabels: s.items.map(([t]) => t),
      correctSlots: s.items.map(([, i]) => i),
      solution: s.items.map(([t, i]) => `${t} → ${s.slots[i]}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      instruction: 'Ziehe jede Angabe in das passende Feld.',
    }),
    dedupeKey: k(s.key),
  })

/** Widget-Aufgaben nehmen kein Fachwissen/keinen dedupeKey im Input: hier anhängen. */
const tag = (t: Task, key: string, fw: string): Task => ({ ...t, dedupeKey: k(key), fachwissen: { text: fw } })

// ─── ph-k10-lbw-teleskop: Fernrohrtypen ───────────────────────────────────────

const teleskop: Topic['generate'] = mixedVariants(
  mc({
    key: 'lbw-tel-kepler-bild',
    q: 'Du betrachtest mit einem astronomischen Fernrohr nach Kepler (Objektiv und Okular sind Sammellinsen) eine Kirchturmuhr. Wie erscheint dir das Bild?',
    right: 'auf dem Kopf stehend und seitenvertauscht, aber unter größerem Sehwinkel',
    wrong: [
      'aufrecht und seitenrichtig, weil das Okular die Umkehrung des Objektivs rückgängig macht',
      'aufrecht, aber seitenvertauscht, weil nur das Objektiv das Bild spiegelt',
      'auf dem Kopf stehend und verkleinert, weil das Objektiv ein kleines Zwischenbild erzeugt',
    ],
    why: 'Das Objektiv erzeugt ein umgekehrtes, seitenvertauschtes Zwischenbild. Das Okular wirkt wie eine Lupe und vergrößert den Sehwinkel, dreht das Bild aber nicht zurück. Das Endbild steht deshalb auf dem Kopf. Bei astronomischen Beobachtungen stört das nicht; für Beobachtungen auf der Erde richtet man das Bild mit Umkehrprismen auf.',
    fw: 'Ein Fernrohr besteht aus einem Objektiv und einem Okular. Das Objektiv erzeugt ein Zwischenbild des fernen Gegenstands, das man durch das Okular wie durch eine Lupe betrachtet.',
  }),
  pm({
    key: 'lbw-tel-typen-merkmale',
    q: 'Ordne jedem Fernrohr seine Bauart zu.',
    pairs: [
      ['Kepler-Fernrohr', 'Objektiv und Okular sind beides Sammellinsen'],
      ['Galilei-Fernrohr (Opernglas)', 'Sammellinse als Objektiv, Zerstreuungslinse als Okular'],
      ['Newton-Spiegelteleskop', 'Hohlspiegel als Objektiv, ein kleiner ebener Spiegel lenkt das Licht zum Okular'],
      ['Prismenfernglas', 'Kepler-Bauart mit zwei Prismen, die den Strahlengang falten'],
    ],
    why: 'Das Kepler-Fernrohr kommt mit zwei Sammellinsen aus. Galilei setzt als Okular eine Zerstreuungslinse ein. Beim Newton-Teleskop bündelt ein Hohlspiegel das Licht, ein kleiner ebener Fangspiegel lenkt es seitlich zum Okular. Ein Prismenfernglas ist ein Kepler-Fernrohr, bei dem Prismen das Bild aufrichten und den Strahlengang falten, sodass das Fernglas kurz bleibt.',
    fw: 'Fernrohre unterscheidet man nach der Art des Objektivs (Linse oder Hohlspiegel) und des Okulars (Sammel- oder Zerstreuungslinse). Zusätzliche Bauteile wie Prismen oder Fangspiegel ändern die Lage des Bildes oder des Okulars.',
    leftTitle: 'Fernrohr',
    rightTitle: 'Bauart',
  }),
  val({
    key: 'lbw-tel-v-refraktor',
    q: 'Ein Linsenfernrohr (Refraktor) für Hobbyastronomen hat ein Objektiv mit der Brennweite 900 mm. Man setzt ein Okular mit der Brennweite 25 mm ein. Wie groß ist die Vergrößerung des Fernrohrs?',
    value: 36,
    unit: 'fach',
    kind: 'integer',
    why: 'V = f(Objektiv) : f(Okular) = 900 mm : 25 mm = 36. Der Sehwinkel, unter dem man den Gegenstand sieht, wird also 36-mal so groß.',
    fw: 'Die Vergrößerung eines Fernrohrs mit zwei Sammellinsen ist das Verhältnis der Brennweiten: V = f(Objektiv) / f(Okular). Beide Brennweiten müssen dafür in derselben Einheit eingesetzt werden.',
  }),
  val({
    key: 'lbw-tel-okular-gesucht',
    q: 'Ein Fernrohr hat ein Objektiv mit der Brennweite 1,50 m. Man möchte eine 100-fache Vergrößerung erreichen. Welche Brennweite muss das Okular haben? Gib sie in Millimetern an.',
    value: 15,
    unit: 'mm',
    kind: 'integer',
    why: 'Aus V = f(Objektiv) / f(Okular) folgt f(Okular) = f(Objektiv) / V. Mit 1,50 m = 1 500 mm ergibt sich f(Okular) = 1 500 mm : 100 = 15 mm.',
    fw: 'Aus V = f(Objektiv) / f(Okular) erhält man durch Umstellen f(Okular) = f(Objektiv) / V. Für die Rechnung müssen beide Brennweiten in derselben Einheit stehen; es gilt 1 m = 1 000 mm.',
  }),
  val({
    key: 'lbw-tel-tubus-kepler',
    q: 'Ein Kepler-Fernrohr in Normalstellung (das Zwischenbild liegt in der gemeinsamen Brennebene beider Linsen) vergrößert 20-fach. Das Okular hat die Brennweite 30 mm. Wie lang ist der Tubus, also der Abstand zwischen Objektiv und Okular? Gib die Länge in Millimetern an.',
    value: 630,
    unit: 'mm',
    kind: 'integer',
    why: 'Aus V = f(Objektiv) / f(Okular) folgt f(Objektiv) = 20 · 30 mm = 600 mm. Beim Kepler-Fernrohr addieren sich beide Brennweiten: L = 600 mm + 30 mm = 630 mm.',
    fw: 'Beim Kepler-Fernrohr in Normalstellung fällt der bildseitige Brennpunkt des Objektivs mit dem gegenstandsseitigen Brennpunkt des Okulars zusammen. Der Linsenabstand ist deshalb die Summe der beiden Brennweiten: L = f(Objektiv) + f(Okular).',
  }),
  val({
    key: 'lbw-tel-galilei-laenge',
    q: 'Ein Opernglas nach Galilei hat ein Objektiv mit der Brennweite 120 mm. Als Okular dient eine Zerstreuungslinse, deren Brennweite den Betrag 40 mm hat; das Fernrohr ist für ein fernes Objekt auf unendlich eingestellt (Normalstellung). Wie groß ist der Abstand zwischen Objektiv und Okular? Gib ihn in Millimetern an.',
    value: 80,
    unit: 'mm',
    kind: 'integer',
    why: 'Die Zerstreuungslinse steht vor dem Brennpunkt des Objektivs, und zwar um den Betrag ihrer Brennweite: L = 120 mm − 40 mm = 80 mm. Das Opernglas ist damit kürzer als ein Kepler-Fernrohr gleicher Vergrößerung (V = 120 mm : 40 mm = 3), das 160 mm lang wäre.',
    fw: 'Beim Galilei-Fernrohr steht die Zerstreuungslinse vor dem Brennpunkt des Objektivs, sodass kein reelles Zwischenbild entsteht. Der Abstand der Linsen ist die Differenz der Brennweitenbeträge: L = f(Objektiv) − |f(Okular)|.',
  }),
  val({
    key: 'lbw-tel-mondbild',
    q: 'Der Mond hat einen Durchmesser von 3 500 km und ist 384 000 km von der Erde entfernt. Das Objektiv eines Fernrohrs hat die Brennweite 1 000 mm. Wie groß ist das Zwischenbild des Mondes? Gib den Durchmesser in Millimetern an, gerundet auf ganze Millimeter.',
    value: 9,
    unit: 'mm',
    kind: 'integer',
    eps: 0.5,
    why: 'Der Mond ist so weit entfernt, dass sein Bild praktisch in der Brennebene liegt (b ≈ f = 1 000 mm). Aus B/G = b/g folgt B = G · f / g = 3 500 km · 1 000 mm / 384 000 km ≈ 9,1 mm, also etwa 9 mm.',
    fw: 'Bei sehr weit entfernten Gegenständen laufen die Lichtbündel nahezu parallel ein, das Bild entsteht praktisch in der Brennebene (b ≈ f). Für den Abbildungsmaßstab gilt B / G = b / g mit Bildgröße B, Gegenstandsgröße G, Bildweite b und Gegenstandsweite g.',
  }),
  mc({
    key: 'lbw-tel-spiegel-vorteil',
    q: 'Die größten astronomischen Teleskope sind Spiegelteleskope und keine Linsenfernrohre. Welcher Grund ist ausschlaggebend?',
    right: 'Ein Spiegel kann von hinten gestützt werden und hat keinen Farbfehler; eine sehr große Linse würde sich durchbiegen.',
    wrong: [
      'Ein Spiegel reflektiert das Licht vollständig, eine Linse lässt dagegen immer einen großen Teil des Lichts verloren gehen.',
      'Ein Hohlspiegel hat bei gleichem Durchmesser immer die größere Brennweite und vergrößert deshalb viel stärker.',
      'Im Spiegelteleskop erscheint das Bild aufrecht, in einem Linsenfernrohr steht es dagegen immer auf dem Kopf.',
    ],
    why: 'Eine Linse kann nur am Rand gehalten werden und verformt sich bei großem Durchmesser unter ihrem Gewicht; außerdem bricht sie Licht verschiedener Farben unterschiedlich stark (Farbfehler). Ein Spiegel wird von hinten gestützt, und das Licht wird nur reflektiert, nicht gebrochen. Ein Spiegel reflektiert allerdings auch nicht alles Licht, und das Bild kann je nach Bauart umgekehrt sein.',
    fw: 'Man unterscheidet Fernrohre, deren Objektiv das Licht bricht (Linse), und solche, deren Objektiv es reflektiert (Hohlspiegel). Beide bilden einen sehr weit entfernten Gegenstand in der Brennebene ab.',
  }),
  ms({
    key: 'lbw-tel-newton-aussagen',
    q: 'Welche Aussagen zum Newton-Spiegelteleskop sind richtig?',
    right: [
      'Ein Hohlspiegel am Ende des Tubus übernimmt die Aufgabe des Objektivs.',
      'Ein kleiner ebener Fangspiegel lenkt das Lichtbündel seitlich zum Okular.',
      'Das Objektiv erzeugt keinen Farbfehler, weil das Licht nicht gebrochen wird.',
    ],
    wrong: [
      'Das Licht muss durch den Hauptspiegel hindurch, deshalb besteht er aus klarem Glas.',
      'Der Fangspiegel vergrößert das Zwischenbild wie ein Okular.',
    ],
    why: 'Beim Newton-Teleskop reflektiert ein Hohlspiegel das Licht und bündelt es. Ein kleiner ebener Spiegel lenkt es zur Seite, wo das Okular das Zwischenbild vergrößert. Der Hauptspiegel ist an seiner Vorderseite verspiegelt, das Licht geht nicht durch ihn hindurch. Ein ebener Spiegel erzeugt kein vergrößertes Bild.',
    fw: 'Ein Hohlspiegel bündelt parallel einfallendes Licht in seinem Brennpunkt. Das Okular dient wie bei jedem Fernrohr dazu, das Zwischenbild zu betrachten.',
  }),
  ms({
    key: 'lbw-tel-kepler-galilei-vergleich',
    q: 'Ein Kepler-Fernrohr und ein Galilei-Fernrohr haben das gleiche Objektiv und die gleiche Vergrößerung. Welche Aussagen zum Vergleich beider Bauarten sind richtig?',
    right: [
      'Das Galilei-Fernrohr zeigt ein aufrechtes Bild, das Kepler-Fernrohr ein umgekehrtes.',
      'Das Galilei-Fernrohr ist kürzer, weil seine Zerstreuungslinse vor dem Brennpunkt des Objektivs steht.',
      'Beim Kepler-Fernrohr entsteht ein reelles Zwischenbild, auf das man eine Skala oder ein Fadenkreuz legen kann.',
    ],
    wrong: [
      'Beim Galilei-Fernrohr entsteht zwischen den Linsen ein reelles Zwischenbild, das man auf einem Schirm auffangen kann.',
      'Das Okular des Galilei-Fernrohrs ist eine Sammellinse mit besonders kleiner Brennweite.',
    ],
    why: 'Beim Kepler-Fernrohr liegt das reelle Zwischenbild in der Brennebene zwischen den Linsen; das Endbild steht auf dem Kopf. Beim Galilei-Fernrohr fängt die Zerstreuungslinse die Strahlen ab, bevor sich ein Zwischenbild bildet; das virtuelle Endbild ist aufrecht, und der Tubus ist um zwei Okularbrennweiten kürzer (Differenz statt Summe der Brennweiten).',
    fw: 'Fernrohre unterscheiden sich in Länge, Bildlage und Zwischenbild. Ein reelles Bild lässt sich auf einem Schirm auffangen, ein virtuelles nicht.',
  }),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Das Objektiv eines Fernrohrs wird auf der optischen Bank nachgestellt: Eine Sammellinse mit der Brennweite 2 cm bildet einen Pfeil (4 cm hoch) ab, der 6 cm vor der Linse steht (1 Kästchen = 1 cm; F und F' sind markiert). Markiere die Lage des Zwischenbildes der Pfeilspitze.",
        element: 'convexLens',
        mode: 'image',
        objectDistance: 6,
        objectHeight: 4,
        focalLength: 2,
        solution: 'Das Zwischenbild der Pfeilspitze liegt 3 Kästchen hinter der Linse und 2 Kästchen unter der Achse.',
        explanation:
          "Aus 1/f = 1/g + 1/b folgt 1/b = 1/2 cm − 1/6 cm = 1/3 cm, also b = 3 cm. Das Zwischenbild liegt damit zwischen F' und 2F'. Der Abbildungsmaßstab b/g = 1/2 halbiert die Höhe: Das Bild ist 2 cm hoch und steht auf dem Kopf, die Spitze liegt 2 Kästchen unter der Achse.",
      }),
      'lbw-tel-zwischenbild-objektiv',
      'Das Zwischenbild entsteht dort, wo sich die Strahlen eines Gegenstandspunkts hinter dem Objektiv wieder schneiden. Mit der Abbildungsgleichung 1/f = 1/g + 1/b und dem Abbildungsmaßstab B / G = b / g lassen sich Lage und Größe berechnen.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Das Okular eines Fernrohrs wirkt wie eine Lupe: Eine Sammellinse mit der Brennweite 6 cm hat das Zwischenbild (Pfeil, 1 cm hoch) 3 cm vor sich (1 Kästchen = 1 cm; F und F' sind markiert). Markiere die Lage des Bildes der Pfeilspitze, das man beim Blick durch die Linse sieht.",
        element: 'convexLens',
        mode: 'image',
        objectDistance: 3,
        objectHeight: 1,
        focalLength: 6,
        solution: 'Das Bild der Pfeilspitze liegt 6 Kästchen vor der Linse (auf der Gegenstandsseite) und 2 Kästchen über der Achse.',
        explanation:
          'Aus 1/f = 1/g + 1/b folgt 1/b = 1/6 cm − 1/3 cm = −1/6 cm, also b = −6 cm. Das negative Vorzeichen bedeutet: Das Bild ist virtuell und liegt 6 cm vor der Linse. Es ist aufrecht (bezogen auf das Zwischenbild) und doppelt so hoch (b/g = 2); das Auge sieht es unter einem größeren Sehwinkel.',
      }),
      'lbw-tel-okular-lupe',
      'Ob das Bild einer Sammellinse reell oder virtuell ist, hängt vom Verhältnis der Gegenstandsweite zur Brennweite ab. Das Okular eines Kepler-Fernrohrs wirkt für das Zwischenbild wie eine Lupe.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Der Hauptspiegel eines Spiegelteleskops wird auf der optischen Bank nachgebaut: Ein Hohlspiegel mit der Brennweite 2 cm hat einen Pfeil (1 cm hoch) in 3 cm Abstand vor sich (1 Kästchen = 1 cm). Der Hohlspiegel ist vereinfacht als senkrechte Linie gezeichnet; die Schraffur zeigt seine Rückseite, die spiegelnde Fläche schaut zum Pfeil. Der Brennpunkt F ist markiert. Markiere die Lage des Bildes der Pfeilspitze.',
        element: 'concaveMirror',
        mode: 'image',
        objectDistance: 3,
        objectHeight: 1,
        focalLength: 2,
        solution: 'Das Bild der Pfeilspitze liegt 6 Kästchen links vom Spiegel (auf der Seite des Pfeils) und 2 Kästchen unter der Achse.',
        explanation:
          'Für den Hohlspiegel gilt dieselbe Abbildungsgleichung: 1/b = 1/2 cm − 1/3 cm = 1/6 cm, also b = 6 cm. Das reelle Bild liegt auf der Seite des Gegenstands, vor dem Spiegel. Wegen b/g = 2 ist es doppelt so hoch wie der Pfeil (2 cm) und steht auf dem Kopf.',
      }),
      'lbw-tel-hohlspiegel-bild',
      'Für einen Hohlspiegel gilt wie für eine Sammellinse die Abbildungsgleichung 1/f = 1/g + 1/b. Die Brennpunkte sind in der Zeichnung markiert.',
    ),
  srt({
    key: 'lbw-tel-newton-lichtweg',
    q: 'Ordne den Weg des Lichts im Newton-Spiegelteleskop beim Blick auf Jupiter. Beginne mit dem ersten Schritt.',
    inOrder: [
      'Das Licht von Jupiter fällt als nahezu paralleles Bündel in den offenen Tubus.',
      'Der Hohlspiegel am Tubusende reflektiert das Licht und bündelt es.',
      'Ein kleiner ebener Fangspiegel lenkt das Bündel zur Seite des Tubus.',
      'Das Okular wirkt wie eine Lupe auf das Zwischenbild.',
    ],
    why: 'Zuerst trifft das Licht auf den Hauptspiegel am Ende des Tubus, der es bündelt und zurückwirft. Bevor sich das Bündel im Brennpunkt vereinigt, lenkt der Fangspiegel es aus dem Tubus. Außerhalb des Tubus entsteht das Zwischenbild, das man mit dem Okular wie mit einer Lupe betrachtet.',
    fw: 'Ein Spiegelteleskop arbeitet mit reflektiertem statt gebrochenem Licht. Hohlspiegel bündeln Lichtbündel, ebene Spiegel ändern nur deren Richtung, und ein Okular wirkt auf ein Zwischenbild wie eine Lupe.',
  }),
  ce({
    key: 'lbw-tel-brennweite-wirkung',
    q: 'An einem Kepler-Fernrohr wird nur das jeweils Genannte geändert. Ordne jeder Änderung die Wirkung auf die Vergrößerung zu.',
    pairs: [
      ['Okular mit halber Brennweite einsetzen', 'Die Vergrößerung verdoppelt sich.'],
      ['Okular mit dreifacher Brennweite einsetzen', 'Die Vergrößerung sinkt auf ein Drittel.'],
      ['Objektiv mit vierfacher Brennweite einsetzen', 'Die Vergrößerung wird viermal so groß.'],
      ['Objektiv und Okular durch Linsen mit doppelter Brennweite ersetzen', 'Die Vergrößerung bleibt gleich.'],
    ],
    why: 'Es gilt V = f(Objektiv) / f(Okular). Eine halbierte Okularbrennweite verdoppelt V, eine verdreifachte Okularbrennweite drittelt V, eine vervierfachte Objektivbrennweite vervierfacht V. Werden beide Brennweiten mit demselben Faktor multipliziert, kürzt sich der Faktor im Bruch.',
    fw: 'Die Vergrößerung eines Kepler-Fernrohrs ist V = f(Objektiv) / f(Okular). Sie hängt nur vom Verhältnis der beiden Brennweiten ab.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  () =>
    tag(
      numberLineMultiTask({
        question:
          'Drei Linsenfernrohre haben diese Brennweiten: A: Objektiv 750 mm, Okular 30 mm. B: Objektiv 900 mm, Okular 20 mm. C: Objektiv 840 mm, Okular 12 mm. Ziehe jedes Fernrohr auf seine Vergrößerung.',
        min: 0,
        max: 80,
        step: 10,
        labelEvery: 2,
        items: [
          { id: 'a', label: 'A', value: 25 },
          { id: 'b', label: 'B', value: 45 },
          { id: 'c', label: 'C', value: 70 },
        ],
        solution: 'A: 25-fach, B: 45-fach, C: 70-fach.',
        explanation:
          'Mit V = f(Objektiv) / f(Okular) ergibt sich für A: 750 : 30 = 25, für B: 900 : 20 = 45 und für C: 840 : 12 = 70. Das Fernrohr mit dem längsten Objektiv ist nicht das stärkste: Entscheidend ist das Verhältnis der Brennweiten.',
        instruction: 'Ziehe A, B und C auf die Vergrößerung V (Zahlenstrahl):',
      }),
      'lbw-tel-zahlenstrahl-vergroesserung',
      'Die Vergrößerung ist V = f(Objektiv) / f(Okular). Sie hängt vom Verhältnis der Brennweiten ab, nicht von einer einzelnen Brennweite.',
    ),
)

// ─── ph-k10-lbw-digital: Analog und digital ───────────────────────────────────

/** Dreiecksignal u(t) mit 1 V ... 5 V und der Periode 8 ms (nur das Signal, ohne Lösungspunkte). */
const dreieckSignalSvg: string = generateCoordinateSceneSvg({
  xRange: [0, 8],
  yRange: [0, 6],
  cellSize: 32,
  snap: 'integer',
  objects: [
    { id: 's1', kind: 'segment', x1: 0, y1: 1, x2: 4, y2: 5, color: '#c62828' },
    { id: 's2', kind: 'segment', x1: 4, y1: 5, x2: 8, y2: 1, color: '#c62828' },
  ],
})

/** Lösung: Abtastwerte alle 2 ms. */
const abtastScene: CoordinateScene = {
  xRange: [0, 8],
  yRange: [0, 6],
  snap: 'integer',
  objects: [
    { id: 'p0', kind: 'point', x: 0, y: 1 },
    { id: 'p1', kind: 'point', x: 2, y: 3 },
    { id: 'p2', kind: 'point', x: 4, y: 5 },
    { id: 'p3', kind: 'point', x: 6, y: 3 },
    { id: 'p4', kind: 'point', x: 8, y: 1 },
  ],
}

/** Gemessene Spannungen (Rohwerte) für die Quantisierungsaufgabe. */
const rohwerte: Array<{ x: number; y: number; label: string }> = [
  { x: 1, y: 0.6, label: '0,6' },
  { x: 2, y: 1.8, label: '1,8' },
  { x: 3, y: 3.4, label: '3,4' },
  { x: 4, y: 4.2, label: '4,2' },
  { x: 5, y: 2.9, label: '2,9' },
  { x: 6, y: 1.2, label: '1,2' },
]

const digital: Topic['generate'] = mixedVariants(
  cls({
    key: 'lbw-dig-analog-digital',
    q: 'Ordne jede Anzeige oder Speicherung der passenden Signalart zu.',
    slots: ['analog', 'digital'],
    items: [
      ['Quecksilberthermometer (Höhe der Säule)', 0],
      ['Zeigertachometer im Auto', 0],
      ['Schallplatte (Verlauf der Rille)', 0],
      ['Ziffernanzeige einer Küchenwaage', 1],
      ['MP3-Datei auf einem Smartphone', 1],
      ['Strichcode an der Supermarktkasse', 1],
    ],
    why: 'Bei einem Quecksilberthermometer, einem Zeigertachometer und einer Schallplattenrille ändert sich die Anzeige oder der Rillenverlauf stufenlos mit der Größe. Eine Ziffernanzeige zeigt nur bestimmte Werte, eine MP3-Datei besteht aus Zahlen, und ein Strichcode kodiert eine Zahl in einem festen Muster: Das sind digitale Darstellungen.',
    fw: 'Ein analoges Signal kann innerhalb eines Bereichs jeden Wert annehmen und ändert sich stufenlos. Ein digitales Signal besteht aus einer endlichen Zahl erlaubter Werte, die als Zahlen oder Bitfolgen dargestellt werden.',
  }),
  () =>
    tag(
      coordinateDrawTask({
        question:
          'Das Bild zeigt ein dreieckförmiges Spannungssignal. Es wird alle 2 ms gemessen; die erste Messung erfolgt bei t = 0 ms, die letzte bei t = 8 ms. Setze die Punkte, die als Messwerte entstehen. Waagerechte Achse: Zeit t in ms, senkrechte Achse: Spannung u in V.',
        solutionScene: abtastScene,
        visualContent: dreieckSignalSvg,
        solution: 'Fünf Punkte: (0 | 1), (2 | 3), (4 | 5), (6 | 3), (8 | 1)',
        explanation:
          'Bei t = 0, 2, 4, 6 und 8 ms liest man am Signal die Spannungen 1 V, 3 V, 5 V, 3 V und 1 V ab. Diese fünf Punkte sind die Abtastwerte. Was zwischen den Messzeitpunkten geschieht, ist in den Messwerten nicht mehr enthalten.',
        allowedTools: ['select', 'point', 'delete'],
        instruction: 'Wähle das Werkzeug „Punkt“ und setze einen Punkt für jeden Messzeitpunkt.',
      }),
      'lbw-dig-abtasten-dreieck',
      'Beim Abtasten misst man den Wert eines Signals in festen Zeitabständen. Der Zeitabstand ist der Kehrwert der Abtastrate.',
    ),
  val({
    key: 'lbw-dig-abtastabstand',
    q: 'Ein Telefon digitalisiert Sprache mit der Abtastrate 8 kHz (8 000 Messungen pro Sekunde). Wie viel Zeit liegt zwischen zwei aufeinanderfolgenden Messungen? Gib die Zeit in Mikrosekunden (µs) an (1 µs = 10⁻⁶ s).',
    value: 125,
    unit: 'µs',
    kind: 'integer',
    why: 'Zwischen zwei Messungen liegt T = 1 / f = 1 / 8 000 s = 0,000 125 s. Das sind 125 µs.',
    fw: 'Die Abtastrate f gibt an, wie viele Messungen pro Sekunde erfolgen. Zwischen zwei Messungen liegt der Zeitabstand T = 1 / f.',
  }),
  val({
    key: 'lbw-dig-cd-datenrate',
    q: 'Eine Audio-CD speichert Stereoton (2 Kanäle) mit der Abtastrate 44,1 kHz, also 44 100 Messungen pro Sekunde und Kanal. Jeder Messwert wird mit 16 Bit gespeichert. Wie groß ist die Datenrate? Gib sie in kbit/s an (1 kbit = 1 000 Bit), gerundet auf eine Nachkommastelle.',
    value: 1411.2,
    unit: 'kbit/s',
    kind: 'decimal',
    eps: 0.05,
    why: 'Datenrate = Abtastrate · Bit je Messwert · Kanäle = 44 100 /s · 16 Bit · 2 = 1 411 200 bit/s. Das sind 1 411,2 kbit/s.',
    fw: 'Die Datenrate ergibt sich aus Abtastrate, Bitzahl je Messwert und Zahl der Kanäle: Datenrate = Abtastrate · Bit je Messwert · Kanäle. Sie wird in Bit pro Sekunde (bit/s) angegeben.',
  }),
  val({
    key: 'lbw-dig-diktiergeraet',
    q: 'Ein Diktiergerät nimmt Sprache einkanalig mit der Abtastrate 16 kHz auf und speichert jeden Messwert mit 16 Bit. Wie viel Speicher belegen 10 Minuten Aufnahme? Gib den Speicherbedarf in MB an (1 Byte = 8 Bit; 1 MB = 1 000 000 Byte).',
    value: 19.2,
    unit: 'MB',
    kind: 'decimal',
    eps: 0.05,
    why: 'Pro Sekunde fallen 16 000 · 16 Bit = 256 000 Bit an, das sind 32 000 Byte. In 600 s ergibt das 32 000 Byte/s · 600 s = 19 200 000 Byte = 19,2 MB.',
    fw: 'Ein Byte besteht aus 8 Bit. Die Datenmenge ergibt sich aus der Datenrate und der Aufnahmedauer: Datenmenge = Datenrate · Zeit.',
  }),
  val({
    key: 'lbw-dig-stufenbreite',
    q: 'Ein Analog-Digital-Wandler digitalisiert Spannungen von 0 V bis 6,4 V mit 6 Bit. Der Bereich wird in gleich breite Stufen eingeteilt. Wie breit ist eine Stufe? Gib die Breite in Volt an.',
    value: 0.1,
    unit: 'V',
    kind: 'decimal',
    eps: 0.005,
    why: 'Mit 6 Bit gibt es 2⁶ = 64 Stufen. Die Stufenbreite ist 6,4 V : 64 = 0,1 V.',
    fw: 'Mit n Bit lassen sich 2ⁿ verschiedene Werte darstellen. Teilt man einen Messbereich in gleich breite Stufen, ist die Stufenbreite der Messbereich geteilt durch die Zahl der Stufen.',
  }),
  val({
    key: 'lbw-dig-binaer-dezimal',
    q: 'Ein Sensor meldet die Binärzahl 10110. Welche Dezimalzahl ist das?',
    value: 22,
    kind: 'integer',
    why: 'Die Stellenwerte von rechts nach links sind 1, 2, 4, 8 und 16. Für 10110 zählen die Stellen mit einer 1: 16 + 4 + 2 = 22.',
    fw: 'Im Binärsystem haben die Stellen von rechts nach links die Werte 1, 2, 4, 8, 16 und so weiter (Zweierpotenzen). Eine 1 an einer Stelle zählt ihren Stellenwert, eine 0 zählt nichts.',
  }),
  val({
    key: 'lbw-dig-dezimal-binaer',
    q: 'Der Messwert 37 soll als Binärzahl gespeichert werden. Wie lautet die Binärzahl? Gib nur Nullen und Einsen ein.',
    value: 100101,
    kind: 'integer',
    why: '37 = 32 + 4 + 1. Die Stellenwerte 32, 4 und 1 bekommen eine 1, die Stellenwerte 16, 8 und 2 eine 0. Von links nach rechts steht deshalb 100101.',
    fw: 'Man zerlegt die Zahl in Zweierpotenzen (1, 2, 4, 8, 16, 32, ...). Für jede enthaltene Zweierpotenz schreibt man eine 1, für jede nicht enthaltene eine 0, von der größten Potenz bis zur 1.',
  }),
  () =>
    tag(
      barChartTask({
        question:
          'Wie viele verschiedene Werte (Stufen) lassen sich mit 1, 2, 3, 4 und 5 Bit darstellen? Ziehe jeden Balken auf die richtige Höhe.',
        categories: ['1 Bit', '2 Bit', '3 Bit', '4 Bit', '5 Bit'],
        data: [2, 4, 8, 16, 32],
        yMax: 32,
        step: 2,
        yLabel: 'Anzahl Stufen',
        solution: '2, 4, 8, 16 und 32 Stufen.',
        explanation:
          'Mit n Bit gibt es 2ⁿ Bitmuster: 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16 und 2⁵ = 32. Jedes zusätzliche Bit verdoppelt die Zahl der Stufen; der Zuwachs ist also nicht gleichmäßig, sondern wird immer größer.',
      }),
      'lbw-dig-balken-stufen',
      'Ein Bit kann zwei Zustände annehmen, 0 oder 1. Für n Bit ist die Zahl der verschiedenen Bitmuster 2ⁿ, also n-mal die Zahl 2 miteinander multipliziert.',
    ),
  () =>
    tag(
      coordinateClickTask({
        question:
          'Ein Wandler hat Stufen im Abstand von 2 V (erlaubte Werte 0 V, 2 V, 4 V und 6 V) und ordnet jeden Messwert der nächstgelegenen Stufe zu. Zu den Zeiten t = 1 ms bis 6 ms wurden nacheinander diese Spannungen gemessen: 0,6 V; 1,8 V; 3,4 V; 4,2 V; 2,9 V und 1,2 V (rote Punkte). Tippe für jeden Zeitpunkt den quantisierten Wert. Waagerechte Achse: Zeit t in ms, senkrechte Achse: Spannung u in V.',
        x: 1,
        y: 0,
        points: [
          { x: 1, y: 0 },
          { x: 2, y: 2 },
          { x: 3, y: 4 },
          { x: 4, y: 4 },
          { x: 5, y: 2 },
          { x: 6, y: 2 },
        ],
        xRange: [0, 7],
        yRange: [0, 6],
        markers: rohwerte.map((p) => ({ x: p.x, y: p.y, color: '#c62828' })),
        solution: 'Quantisierte Werte: 0 V, 2 V, 4 V, 4 V, 2 V und 2 V (Punkte (1 | 0), (2 | 2), (3 | 4), (4 | 4), (5 | 2), (6 | 2)).',
        explanation:
          'Jeder Messwert wird auf die nächste Stufe gesetzt: 0,6 V liegt näher an 0 V als an 2 V, 1,8 V näher an 2 V, 3,4 V näher an 4 V, 4,2 V näher an 4 V, 2,9 V näher an 2 V als an 4 V und 1,2 V näher an 2 V als an 0 V. Die Abweichung zwischen Messwert und Stufe ist der Quantisierungsfehler.',
        instruction: 'Tippe sechs Punkte, einen für jeden Zeitpunkt (Raster: ganze ms, ganze V).',
      }),
      'lbw-dig-quantisieren-stufen',
      'Beim Quantisieren wird jeder gemessene Wert einem von endlich vielen erlaubten Werten zugeordnet, meist dem nächstgelegenen. Dabei entsteht eine kleine Abweichung, der Quantisierungsfehler.',
    ),
  ce({
    key: 'lbw-dig-aenderung-wirkung',
    q: 'Eine Tonaufnahme wird digital gespeichert. Ordne jeder Änderung bei der Digitalisierung die Wirkung zu.',
    pairs: [
      ['Abtastrate verdoppeln', 'Der Zeitverlauf wird genauer erfasst, die Datenrate verdoppelt sich.'],
      ['Ein Bit mehr je Messwert', 'Es gibt doppelt so viele Stufen, die Abstufung wird feiner.'],
      ['Von Stereo auf Mono wechseln', 'Die Datenrate halbiert sich, es wird nur noch ein Kanal gespeichert.'],
      ['Messwerte mit 8 statt 16 Bit speichern', 'Das Signal wird gröber abgestuft: statt 65 536 nur noch 256 Stufen.'],
    ],
    why: 'Die Abtastrate bestimmt, wie fein der Zeitverlauf erfasst wird, und geht direkt in die Datenrate ein. Die Bitzahl legt die Zahl der Stufen fest: 2¹⁶ = 65 536, 2⁸ = 256. Ein Kanal weniger spart die Hälfte der Daten, kostet aber den Stereoeindruck.',
    fw: 'Die Datenrate ist das Produkt aus Abtastrate, Bit je Messwert und Zahl der Kanäle. Mit n Bit lassen sich 2ⁿ Stufen darstellen.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  mc({
    key: 'lbw-dig-stoerung',
    q: 'Warum lässt sich ein digitales Signal bei der Übertragung besser gegen Störungen schützen als ein analoges?',
    right: 'Der Empfänger muss nur zwischen wenigen erlaubten Werten unterscheiden und kann kleine Abweichungen wieder korrigieren.',
    wrong: [
      'Digitale Signale werden mit höherer Spannung gesendet und sind deshalb unempfindlich gegen jede Störung.',
      'Bei digitalen Signalen entstehen auf der Leitung keine Störungen, weil nur Nullen und Einsen übertragen werden.',
      'Digitale Signale laufen schneller durch das Kabel als analoge, sodass Störungen nicht mehr wirken können.',
    ],
    why: 'Auch ein digitales Signal wird auf dem Weg verrauscht. Weil aber nur wenige Werte erlaubt sind, kann der Empfänger jeden gestörten Wert wieder dem nächsten erlaubten Wert zuordnen und das Signal so erneuern. Bei einem analogen Signal ist jede Abweichung unmittelbar ein Fehler in der Information.',
    fw: 'Auf dem Übertragungsweg wird jedes Signal durch Rauschen und andere Störungen verändert. Wie stark sich das auswirkt, hängt davon ab, wie genau der Empfänger die Werte unterscheiden muss.',
  }),
  ms({
    key: 'lbw-dig-ms-digitalisierung',
    q: 'Welche Aussagen zur Digitalisierung eines Tons sind richtig?',
    right: [
      'Beim Abtasten wird die Spannung in festen Zeitabständen gemessen.',
      'Beim Quantisieren wird jeder Messwert einer von endlich vielen Stufen zugeordnet.',
      'Ist die Abtastrate zu niedrig, gehen schnelle Änderungen des Signals verloren.',
    ],
    wrong: [
      'Beim Digitalisieren entsteht eine Kopie, die dem Original genau gleicht.',
      'Die Zahl der Stufen hängt nur von der Abtastrate ab, nicht von der Bitzahl.',
    ],
    why: 'Abtasten bedeutet, in festen Zeitabständen zu messen; Quantisieren bedeutet, die Messwerte auf endlich viele Stufen zu runden. Ändert sich das Signal zwischen zwei Messungen stark, geht das verloren. Weil gerundet wird, weicht das digitale Signal vom Original ab. Die Zahl der Stufen ist 2ⁿ und hängt von der Bitzahl n ab.',
    fw: 'Ein Analog-Digital-Wandler wandelt ein stufenlos veränderliches Signal in Zahlen um. Aus diesen Zahlen kann ein Digital-Analog-Wandler später wieder ein analoges Signal erzeugen.',
  }),
  srt({
    key: 'lbw-dig-sort-datenraten',
    q: 'Ordne die Audioformate nach ihrer Datenrate. Beginne mit der kleinsten Datenrate.',
    inOrder: [
      'Telefonsprache: 0,064 Mbit/s',
      'MP3-Musik: 128 kbit/s',
      'CD-Stereoton: 1 411 kbit/s',
      'Hi-Res-Audio: 4,6 Mbit/s',
    ],
    why: 'Zum Vergleichen rechnet man in eine Einheit um: 0,064 Mbit/s = 64 kbit/s. Die Reihenfolge ist 64 kbit/s, 128 kbit/s, 1 411 kbit/s und 4,6 Mbit/s = 4 600 kbit/s.',
    fw: 'Die Datenrate gibt an, wie viele Bit pro Sekunde übertragen oder gespeichert werden. Es gilt 1 Mbit/s = 1 000 kbit/s.',
  }),
  srt({
    key: 'lbw-dig-sort-kette',
    q: 'Ordne die Schritte, mit denen ein Ton aufgenommen, gespeichert und wiedergegeben wird. Beginne mit dem ersten Schritt.',
    inOrder: [
      'Das Mikrofon wandelt den Schall in eine analoge Spannung um.',
      'Die Spannung wird in festen Zeitabständen gemessen.',
      'Jeder Messwert wird einer Stufe zugeordnet.',
      'Die Stufennummern werden als Binärzahlen gespeichert.',
      'Beim Abspielen entsteht aus den Zahlen wieder eine analoge Spannung für den Lautsprecher.',
    ],
    why: 'Das Mikrofon liefert ein analoges Signal. Es wird abgetastet (feste Zeitabstände) und quantisiert (Stufen). Die Stufennummern speichert man als Binärzahlen. Erst bei der Wiedergabe wandelt ein Digital-Analog-Wandler die Zahlen zurück in eine Spannung.',
    fw: 'Bei der Digitalisierung wird ein analoges Signal in mehreren Schritten in Zahlen umgewandelt. Zur Wiedergabe muss die Umwandlung in die Gegenrichtung erfolgen.',
  }),
)

// ─── ph-k10-lbw-pixel: Bildpunkte und Auflösung ───────────────────────────────

/** Speicherbedarf in MB für 3 Byte je Pixel: Gerade durch (0 | 0) und (4 | 12). */
const speicherScene: CoordinateScene = {
  xRange: [0, 4],
  yRange: [0, 12],
  snap: 'integer',
  objects: [{ id: 'speicher-gerade', kind: 'line', x1: 0, y1: 0, x2: 4, y2: 12 }],
}

const pixel: Topic['generate'] = mixedVariants(
  val({
    key: 'lbw-pix-speicher-hd',
    q: 'Ein Foto hat die Auflösung 1 920 × 1 080 Pixel und speichert jedes Pixel mit 24 Bit (je 8 Bit für Rot, Grün und Blau). Wie viel Speicher braucht das Bild unkomprimiert? Gib den Speicherbedarf in MB an (1 Byte = 8 Bit; 1 MB = 1 000 000 Byte), gerundet auf eine Nachkommastelle.',
    value: 6.2,
    unit: 'MB',
    kind: 'decimal',
    eps: 0.05,
    why: '1 920 · 1 080 = 2 073 600 Pixel. Jedes Pixel braucht 24 Bit = 3 Byte, zusammen 6 220 800 Byte. Das sind etwa 6,2 MB.',
    fw: 'Der Speicherbedarf eines unkomprimierten Bildes ergibt sich aus der Zahl der Pixel und der Farbtiefe: Bits = Breite · Höhe · Bit je Pixel. Acht Bit sind ein Byte.',
  }),
  val({
    key: 'lbw-pix-farben-12bit',
    q: 'Eine ältere Grafikkarte speichert die Farbe jedes Pixels mit 12 Bit. Wie viele verschiedene Farben kann ein Pixel damit darstellen?',
    value: 4096,
    kind: 'integer',
    why: 'Mit 12 Bit gibt es 2¹² = 4 096 verschiedene Bitmuster, also 4 096 darstellbare Farben.',
    fw: 'Die Farbtiefe gibt an, wie viele Bit für die Farbe eines Pixels zur Verfügung stehen. Mit n Bit lassen sich 2ⁿ verschiedene Zustände unterscheiden.',
  }),
  val({
    key: 'lbw-pix-strichbild',
    q: 'Ein Strichbild (nur Schwarz und Weiß, 1 Bit pro Pixel) hat 800 × 600 Pixel. Wie groß ist es unkomprimiert? Gib die Größe in kB an (1 kB = 1 000 Byte; 1 Byte = 8 Bit).',
    value: 60,
    unit: 'kB',
    kind: 'integer',
    why: '800 · 600 = 480 000 Pixel mit je 1 Bit ergeben 480 000 Bit. Geteilt durch 8 sind das 60 000 Byte = 60 kB.',
    fw: 'Bei einem Bild mit nur zwei Farbwerten reicht 1 Bit je Pixel. Die Gesamtzahl der Bits ist dann gleich der Zahl der Pixel; acht Bit ergeben ein Byte.',
  }),
  val({
    key: 'lbw-pix-dichte',
    q: 'Ein Smartphone-Display ist 6,0 cm breit und zeigt in dieser Richtung 1 080 Pixel. Wie viele Pixel liegen auf einer Strecke von 1 cm (Pixeldichte)?',
    value: 180,
    unit: 'Pixel/cm',
    kind: 'integer',
    why: 'Pixeldichte = Pixelzahl : Länge = 1 080 Pixel : 6,0 cm = 180 Pixel/cm. Ein Pixel ist damit etwa 0,056 mm breit.',
    fw: 'Die Pixeldichte gibt an, wie viele Pixel auf eine bestimmte Länge fallen. Eine hohe Pixeldichte bedeutet kleine Pixel und ein feineres Bild.',
  }),
  val({
    key: 'lbw-pix-bildzeit-144hz',
    q: 'Ein Gaming-Monitor hat die Bildwiederholrate 144 Hz. Wie lange steht ein einzelnes Bild zur Verfügung, bevor das nächste folgt? Gib die Zeit in Millisekunden an (1 ms = 0,001 s), gerundet auf eine Nachkommastelle.',
    value: 6.9,
    unit: 'ms',
    kind: 'decimal',
    eps: 0.05,
    why: 'Die Zeit für ein Bild ist T = 1 / f = 1 / 144 s ≈ 0,00694 s. Das sind etwa 6,9 ms.',
    fw: 'Die Bildwiederholrate in Hertz (Hz) gibt an, wie oft pro Sekunde das Bild neu aufgebaut wird. Die Zeit für ein Bild ist der Kehrwert dieser Rate.',
  }),
  val({
    key: 'lbw-pix-video-datenrate',
    q: 'Ein unkomprimiertes Video hat die Auflösung 1 280 × 720 Pixel mit 24 Bit je Pixel und 30 Bilder pro Sekunde. Wie viele Daten fallen pro Sekunde an? Gib die Datenmenge in MB pro Sekunde an (1 MB = 1 000 000 Byte), gerundet auf eine Nachkommastelle.',
    value: 82.9,
    unit: 'MB/s',
    kind: 'decimal',
    eps: 0.05,
    why: 'Ein Einzelbild hat 1 280 · 720 = 921 600 Pixel zu je 3 Byte, also 2 764 800 Byte. Bei 30 Bildern pro Sekunde sind das 82 944 000 Byte/s, also etwa 82,9 MB/s.',
    fw: 'Die Datenmenge pro Sekunde ist die Größe eines Einzelbildes mal die Zahl der Bilder pro Sekunde. Ein Einzelbild enthält Breite · Höhe · Bit je Pixel an Daten.',
  }),
  () =>
    tag(
      barChartTask({
        question:
          'Graustufenbilder speichern jedes Pixel mit 8 Bit (1 Byte). Trage für jede Auflösung (Breite × Höhe in Pixel) den unkomprimierten Speicherbedarf in MB ein (1 MB = 1 000 000 Byte).',
        categories: ['1000×500', '1000×1000', '2000×1000', '2000×2000'],
        data: [0.5, 1, 2, 4],
        yMax: 4,
        step: 0.5,
        yLabel: 'Speicher in MB',
        solution: '0,5 MB, 1 MB, 2 MB und 4 MB.',
        explanation:
          'Bei 1 Byte je Pixel ist der Speicherbedarf in Byte gleich der Pixelzahl: 1000 · 500 = 500 000 Byte = 0,5 MB, 1000 · 1000 = 1 000 000 Byte = 1 MB, 2000 · 1000 = 2 MB und 2000 · 2000 = 4 MB.',
      }),
      'lbw-pix-balken-graustufen',
      'Der Speicherbedarf wächst mit der Zahl der Pixel. Bei 8 Bit je Pixel belegt jedes Pixel genau ein Byte.',
    ),
  () =>
    tag(
      coordinateDrawTask({
        question:
          'Ein Bild speichert jedes Pixel mit 24 Bit (3 Byte), unkomprimiert. Zeichne die Gerade, die den Speicherbedarf in Abhängigkeit von der Pixelzahl darstellt. Waagerechte Achse: Pixelzahl in Millionen, senkrechte Achse: Speicherbedarf in MB (1 MB = 1 000 000 Byte).',
        solutionScene: speicherScene,
        solution: 'Gerade durch den Ursprung und den Punkt (4 | 12)',
        explanation:
          '1 Million Pixel brauchen 3 Millionen Byte = 3 MB. Bei 4 Millionen Pixeln sind es 12 MB. Der Zusammenhang ist eine Ursprungsgerade durch (0 | 0) und (4 | 12) mit der Steigung 3 MB je Million Pixel.',
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
      }),
      'lbw-pix-gerade-speicher',
      'Der Speicherbedarf ergibt sich als Produkt aus Pixelzahl und Bytes je Pixel. Bei fester Farbtiefe sind beide Größen deshalb durch einen festen Faktor verbunden.',
    ),
  ce({
    key: 'lbw-pix-aenderung-dateigroesse',
    q: 'Die Größe eines unkomprimierten Bildes wird durch Pixelzahl und Farbtiefe bestimmt. Ordne jeder Änderung die neue Dateigröße zu.',
    pairs: [
      ['Breite und Höhe jeweils verdoppeln', 'Die Datei wird viermal so groß.'],
      ['Nur die Breite halbieren', 'Die Datei wird halb so groß.'],
      ['Farbtiefe von 24 Bit auf 8 Bit senken', 'Die Datei wird ein Drittel so groß.'],
      ['Breite verdoppeln und Höhe halbieren', 'Die Datei bleibt gleich groß.'],
    ],
    why: 'Die Größe ist proportional zu Breite · Höhe · Farbtiefe. Verdoppelt man beide Seiten, wird die Pixelzahl 2 · 2 = 4-mal so groß. Halbierte Breite halbiert die Pixelzahl. Von 24 auf 8 Bit bleibt ein Drittel. Bei doppelter Breite und halber Höhe bleibt das Produkt gleich.',
    fw: 'Der Speicherbedarf eines unkomprimierten Bildes ist proportional zu Breite · Höhe · Bit je Pixel. Ändert man mehrere dieser Größen, multiplizieren sich die Faktoren.',
    leftTitle: 'Änderung',
    rightTitle: 'Dateigröße',
  }),
  mc({
    key: 'lbw-pix-subpixel-weiss',
    q: 'Unter der Lupe sieht man auf einem Bildschirm viele kleine rote, grüne und blaue Leuchtflächen (Subpixel). Wie entsteht daraus für das Auge die Farbe Weiß?',
    right: 'Alle drei Subpixel leuchten hell; das Auge kann sie nicht einzeln trennen und mischt die Farben zu Weiß.',
    wrong: [
      'Die Subpixel leuchten abwechselnd so schnell, dass das Auge nur noch den Mittelwert Weiß sieht.',
      'Die drei Farben löschen sich gegenseitig aus, übrig bleibt ungefiltertes weißes Licht.',
      'Das Auge nimmt nur das hellste der drei Subpixel wahr, und dieses wirkt dann weiß.',
    ],
    why: 'Die Subpixel sind so klein, dass das Auge ihr Licht nicht getrennt wahrnimmt. Bei der additiven Farbmischung addieren sich die Lichtanteile: Rot, Grün und Blau in voller Helligkeit ergeben den Eindruck Weiß. Löschen oder abwechselndes Leuchten spielt dabei keine Rolle.',
    fw: 'Ein Bildschirm-Pixel besteht aus drei Subpixeln, die in den Grundfarben Rot, Grün und Blau leuchten. Durch unterschiedliche Helligkeiten der Subpixel lassen sich viele Farben mischen.',
  }),
  pm({
    key: 'lbw-pix-farben-subpixel',
    q: 'Ordne jeder Farbe zu, welche Subpixel eines Pixels dafür leuchten.',
    pairs: [
      ['Rot', 'nur das rote Subpixel leuchtet'],
      ['Gelb', 'rotes und grünes Subpixel leuchten'],
      ['Cyan (Türkisblau)', 'grünes und blaues Subpixel leuchten'],
      ['Magenta (Purpur)', 'rotes und blaues Subpixel leuchten'],
    ],
    why: 'Auf dem Bildschirm addieren sich die Lichtanteile der Subpixel: Rot und Grün ergeben Gelb, Grün und Blau ergeben Cyan, Rot und Blau ergeben Magenta. Reines Rot entsteht, wenn nur das rote Subpixel leuchtet.',
    fw: 'Auf einem Bildschirm entstehen alle Farben durch additive Farbmischung. Je heller ein Subpixel leuchtet, desto größer ist sein Anteil an der Mischfarbe.',
    leftTitle: 'Farbe',
    rightTitle: 'Leuchtende Subpixel',
  }),
  mc({
    key: 'lbw-pix-sehwinkel',
    q: 'Auf einem Full-HD-Fernseher fällt das Pixelraster aus 0,5 m Entfernung auf, aus 4 m Entfernung nicht mehr. Wie lässt sich das erklären?',
    right: 'Benachbarte Pixel erscheinen mit wachsendem Abstand unter kleinerem Sehwinkel; unter etwa einer Bogenminute trennt das Auge sie nicht mehr.',
    wrong: [
      'Mit wachsendem Abstand werden die Pixel selbst kleiner, deshalb sind sie aus der Ferne nicht mehr zu sehen.',
      'Aus größerer Entfernung leuchten die Pixel heller und überstrahlen dadurch die dunklen Zwischenräume.',
      'Das Licht benachbarter Pixel vermischt sich auf dem längeren Weg durch die Luft zu einem Mischton.',
    ],
    why: 'Die Pixel bleiben gleich groß, aber der Winkel zwischen den Blickrichtungen zu zwei benachbarten Pixeln wird mit dem Abstand kleiner. Das Auge kann Punkte nur trennen, wenn dieser Sehwinkel größer als etwa eine Bogenminute (1/60 Grad) ist. Deshalb braucht ein Bildschirm bei kleinem Betrachtungsabstand eine höhere Pixeldichte.',
    fw: 'Der Sehwinkel ist der Winkel zwischen den Blickrichtungen zu den beiden Enden einer Strecke. Er hängt von der Länge der Strecke und von der Entfernung des Auges ab.',
  }),
  srt({
    key: 'lbw-pix-sort-pixelzahl',
    q: 'Ordne die Bildschirmauflösungen nach der Gesamtzahl der Pixel. Beginne mit der kleinsten Pixelzahl.',
    inOrder: ['1366 × 768', '1280 × 1024', '1600 × 900', '1920 × 1080'],
    why: 'Die Gesamtzahl ist Breite · Höhe: 1366 · 768 = 1 049 088, 1280 · 1024 = 1 310 720, 1600 · 900 = 1 440 000 und 1920 · 1080 = 2 073 600. Die Reihenfolge der Breiten oder der Höhen allein liefert eine andere Ordnung.',
    fw: 'Die Gesamtzahl der Pixel ergibt sich aus Breite mal Höhe. Sie wird oft in Megapixeln angegeben (1 Megapixel = 1 Million Pixel).',
  }),
  ms({
    key: 'lbw-pix-wiederholrate-aussagen',
    q: 'Welche Aussagen zur Bildwiederholrate eines Bildschirms sind richtig?',
    right: [
      'Bei 60 Hz wird das Bild 60-mal pro Sekunde neu aufgebaut.',
      'Eine höhere Bildwiederholrate lässt schnelle Bewegungen flüssiger wirken.',
      'Die Bildwiederholrate sagt nichts über die Zahl der Pixel aus.',
    ],
    wrong: [
      'Die Bildwiederholrate gibt an, wie viele Pixel der Bildschirm hat.',
      'Bei höherer Bildwiederholrate bleibt jedes Bild länger sichtbar.',
    ],
    why: 'Die Bildwiederholrate in Hertz zählt, wie oft pro Sekunde das Bild aufgefrischt wird; 60 Hz bedeuten 60 Bilder pro Sekunde. Mit höherer Rate sind die Bewegungsschritte kleiner und die Bewegung wirkt flüssiger, jedes Bild steht aber kürzer (T = 1 / f). Mit der Zahl der Pixel hat die Rate nichts zu tun.',
    fw: 'Die Bildwiederholrate wird in Hertz (Hz) angegeben. 1 Hz bedeutet einen Vorgang pro Sekunde.',
  }),
  ce({
    key: 'lbw-pix-wirkung-auswahl',
    q: 'Ordne jeder Änderung an Bild oder Bildschirm die sichtbare Wirkung zu.',
    pairs: [
      ['Mehr Pixel pro cm auf dem Bildschirm', 'Das Bild wirkt feiner, schräge Kanten erscheinen glatter.'],
      ['Von 256 Farben auf über 16 Millionen Farben wechseln', 'Farbverläufe werden weich statt gestuft.'],
      ['Von 30 Hz auf 120 Hz Bildwiederholrate wechseln', 'Schnelle Bewegungen wirken flüssiger.'],
      ['Farbtiefe auf 1 Bit senken', 'Es gibt nur noch zwei Werte, Zwischentöne fehlen.'],
    ],
    why: 'Eine höhere Pixeldichte macht das Raster feiner. 256 Farben entsprechen 8 Bit, über 16 Millionen Farben entsprechen 24 Bit; mit mehr Farben sind die Stufen in einem Verlauf nicht mehr sichtbar. Eine höhere Wiederholrate erfasst Bewegungen in kleineren Zeitschritten. Mit 1 Bit bleiben nur zwei Werte, etwa Schwarz und Weiß.',
    fw: 'Auflösung, Farbtiefe und Bildwiederholrate sind unabhängige Eigenschaften einer Darstellung. Jede bestimmt einen anderen Aspekt, den man im Bild wahrnehmen kann.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
)

// ─── Szenario-Gruppen und Verdrahtung ─────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 11 eindeutige Slots.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // teleskop
  'lbw-tel-newton-aussagen': 'k10lbw-szenario-newton-teleskop',
  'lbw-tel-newton-lichtweg': 'k10lbw-szenario-newton-teleskop',
  'lbw-tel-kepler-bild': 'k10lbw-szenario-kepler-galilei',
  'lbw-tel-kepler-galilei-vergleich': 'k10lbw-szenario-kepler-galilei',
  'lbw-tel-typen-merkmale': 'k10lbw-szenario-newton-teleskop',
  // digital
  'lbw-dig-cd-datenrate': 'k10lbw-szenario-audio-datenraten',
  'lbw-dig-sort-datenraten': 'k10lbw-szenario-audio-datenraten',
  'lbw-dig-ms-digitalisierung': 'k10lbw-szenario-ad-wandlung',
  'lbw-dig-sort-kette': 'k10lbw-szenario-ad-wandlung',
  // pixel
  'lbw-pix-subpixel-weiss': 'k10lbw-szenario-subpixel',
  'lbw-pix-farben-subpixel': 'k10lbw-szenario-subpixel',
  'lbw-pix-bildzeit-144hz': 'k10lbw-szenario-wiederholrate',
  'lbw-pix-wiederholrate-aussagen': 'k10lbw-szenario-wiederholrate',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const short = task.dedupeKey?.startsWith(KEY) ? task.dedupeKey.slice(KEY.length) : task.dedupeKey
    const group = short ? SCENARIO_GROUPS[short] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K10_LBW_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k10-lbw-teleskop': withScenarioGroups(teleskop),
  'ph-k10-lbw-digital': withScenarioGroups(digital),
  'ph-k10-lbw-pixel': withScenarioGroups(pixel),
}
