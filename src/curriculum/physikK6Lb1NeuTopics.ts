/**
 * Physik Gymnasium Sachsen, Klasse 6, Lernbereich 1: Licht und seine Eigenschaften.
 * Neu-Aufgabenbanken (alles neu: true / released: false, nur für Prüfer und Entwickler).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K6_LB1_NEU_TOPIC_IDS:
 *
 *   - ph-k6-lb1-lichtquellen__neu  Ergänzung zu ph-k6-lb1-lichtquellen
 *   - ph-k6-lb1-lichtverschmutzung  Lichtverschmutzung und intelligentes Licht
 *   - ph-k6-lb1-lichtdurchlaessigkeit  Lichtdurchlässige und lichtundurchlässige Körper
 *   - ph-k6-lb1-ausbreitung__neu  Ergänzung zu ph-k6-lb1-ausbreitung
 *   - ph-k6-lb1-schatten__neu  Ergänzung zu ph-k6-lb1-schatten
 *   - ph-k6-lb1-kernschatten__neu  Ergänzung zu ph-k6-lb1-kernschatten
 *   - ph-k6-lb1-lampenposition__neu  Ergänzung zu ph-k6-lb1-lampenposition
 *   - ph-k6-lb1-lichtstrahl__neu  Ergänzung zu ph-k6-lb1-lichtstrahl
 *   - ph-k6-lb1-spiegel__neu  Ergänzung zu ph-k6-lb1-spiegel
 *   - ph-k6-lb1-winkelspiegel  Winkelspiegel, Periskop und Kaleidoskop
 *   - ph-k6-lb1-brechung__neu  Ergänzung zu ph-k6-lb1-brechung
 *   - ph-k6-lb1-sammellinse  Sammellinsen: Brennpunkt und Brennweite
 *   - ph-k6-lb1-optische-geraete  Einfache optische Geräte
 *   - ph-k6-lb1-digitalbild  Digitale Bildentstehung
 *   - ph-k6-lb1-sonne-mond-erde__neu  Ergänzung zu ph-k6-lb1-sonne-mond-erde
 *
 * Regeln: Alles bleibt neu: true / released: false; freigegebene Generatoren (physik6.ts)
 * werden nicht angefasst; jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k6n:).
 * Prüfen: npx vitest run physikNeuQuality -t "K6 LB1"
 */
import { randInt, type Rng } from '../lib/rng'
import { classifySlotsTask } from './biologieHelpers'
import {
  angleProtractorTask,
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineTask,
  pairMatchTask,
  rayDiagramTask,
  rulerMeasureTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K6_LB1_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k6-lb1-lichtquellen__neu',
  'ph-k6-lb1-lichtverschmutzung',
  'ph-k6-lb1-lichtdurchlaessigkeit',
  'ph-k6-lb1-ausbreitung__neu',
  'ph-k6-lb1-schatten__neu',
  'ph-k6-lb1-kernschatten__neu',
  'ph-k6-lb1-lampenposition__neu',
  'ph-k6-lb1-lichtstrahl__neu',
  'ph-k6-lb1-spiegel__neu',
  'ph-k6-lb1-winkelspiegel',
  'ph-k6-lb1-brechung__neu',
  'ph-k6-lb1-sammellinse',
  'ph-k6-lb1-optische-geraete',
  'ph-k6-lb1-digitalbild',
  'ph-k6-lb1-sonne-mond-erde__neu',
]

// ─── Kleine Bausteine (nur in dieser Datei) ──────────────────────────────────

type Build = (rng: Rng) => Task

const KEY = 'ph:k6n'

const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = randInt(rng, 0, i)
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Fachwissen und dedupeKey an eine Aufgabe hängen (für Helfer ohne eigene Felder). */
const tag = (task: Task, key: string, know: string): Task => ({
  ...task,
  fachwissen: { text: know },
  dedupeKey: `${KEY}:${key}`,
})

interface McSpec {
  key: string
  q: string
  ok: string
  wrong: string[]
  why: string
  know: string
  instruction?: string
}

const mc =
  (s: McSpec): Build =>
  (rng) =>
    choicePickTask({
      question: s.q,
      choices: shuffled(rng, [s.ok, ...s.wrong]),
      correct: s.ok,
      solution: s.ok,
      explanation: s.why,
      fachwissen: { text: s.know },
      dedupeKey: `${KEY}:${s.key}`,
      instruction: s.instruction ?? 'Tippe die richtige Antwort:',
    })

interface MsSpec {
  key: string
  q: string
  ok: string[]
  wrong: string[]
  why: string
  know: string
}

const ms =
  (s: MsSpec): Build =>
  () =>
    multiSelectTask({
      question: s.q,
      choices: [...s.ok, ...s.wrong],
      correct: s.ok,
      solution: s.ok.join('; '),
      explanation: s.why,
      fachwissen: { text: s.know },
      dedupeKey: `${KEY}:${s.key}`,
      instruction: 'Tippe alle zutreffenden Aussagen:',
    })

interface PairSpec {
  key: string
  q: string
  pairs: Array<[string, string]>
  extra?: string[]
  why: string
  know: string
  cause?: [string, string]
}

const pairs =
  (s: PairSpec): Build =>
  (rng) => {
    const left = s.pairs.map((p, i) => ({ id: `l${i}`, label: p[0] }))
    const rightAll = [
      ...s.pairs.map((p, i) => ({ id: `r${i}`, label: p[1] })),
      ...(s.extra ?? []).map((label, i) => ({ id: `x${i}`, label })),
    ]
    const right = shuffled(rng, rightAll)
    const correctLinks = Object.fromEntries(left.map((l, i) => [l.id, `r${i}`]))
    const base = {
      question: s.q,
      left,
      right,
      correctLinks,
      solution: s.pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.know },
      dedupeKey: `${KEY}:${s.key}`,
    }
    return s.cause
      ? causeEffectTask({ ...base, leftTitle: s.cause[0], rightTitle: s.cause[1] })
      : pairMatchTask(base)
  }

const val =
  (s: {
    key: string
    q: string
    value: number
    unit: string
    kind: 'integer' | 'decimal'
    why: string
    know: string
    eps?: number
  }): Build =>
  () =>
    valueTask({
      question: s.q,
      answerKind: s.kind,
      unit: s.unit,
      value: s.value,
      solution: `${String(s.value).replace('.', ',')} ${s.unit}`,
      explanation: s.why,
      fachwissen: { text: s.know },
      dedupeKey: `${KEY}:${s.key}`,
      ...(s.eps != null ? { eps: s.eps } : {}),
    })

/** Echte Reihenfolge: `items` stehen in der richtigen Reihenfolge, die Anzeige wird gemischt. */
const order =
  (s: { key: string; q: string; items: string[]; why: string; know: string }): Build =>
  (rng) =>
    dragDropSortTask({
      question: s.q,
      items: s.items.map((label, value) => ({ label, value })),
      correctOrder: s.items.map((_, i) => i),
      solution: s.items.join(' → '),
      explanation: s.why,
      fachwissen: { text: s.know },
      dedupeKey: `${KEY}:${s.key}`,
      rng,
    })

const classify =
  (s: {
    key: string
    q: string
    slots: string[]
    items: Array<[string, number]>
    why: string
    know: string
    instruction?: string
  }): Build =>
  (rng) =>
    tag(
      classifySlotsTask(rng, {
        question: s.q,
        slotLabels: s.slots,
        itemLabels: s.items.map((i) => i[0]),
        correctSlots: s.items.map((i) => i[1]),
        solution: s.items.map((i) => `${i[0]} → ${s.slots[i[1]]}`).join('; '),
        explanation: s.why,
        fachwissen: { text: s.know },
        ...(s.instruction ? { instruction: s.instruction } : {}),
      }),
      s.key,
      s.know,
    )

// ─── 1. Lichtquellen und beleuchtete Körper (Ergänzung) ───────────────────────

const lichtquellenNeu: Topic['generate'] = mixedVariants(
  classify({
    key: 'lq:lagerfeuer',
    q: 'Eine Sommernacht am Lagerfeuer, kein Mond am Himmel. Ordne jedem Beispiel zu, ob es eine Lichtquelle oder ein beleuchteter Körper ist.',
    slots: ['Lichtquelle', 'beleuchteter Körper'],
    items: [
      ['Lagerfeuer', 0],
      ['Gesichter der Kinder', 1],
      ['Zeltwand', 1],
      ['Glühwürmchen im Gras', 0],
      ['Baumstämme am Rand der Lichtung', 1],
      ['Sterne am Himmel', 0],
    ],
    why: 'Lagerfeuer, Glühwürmchen und Sterne erzeugen selbst Licht. Gesichter, Zeltwand und Baumstämme werfen nur das Licht des Feuers zurück.',
    know: 'Eine Lichtquelle sendet selbst Licht aus, weil in ihr Energie in Licht umgewandelt wird. Ein beleuchteter Körper wirft nur das Licht zurück, das auf ihn fällt, und ist deshalb nur sichtbar, solange er angestrahlt wird.',
  }),
  classify({
    key: 'lq:drei-gruppen',
    q: 'Ordne jedem Beispiel die passende Gruppe zu.',
    slots: ['natürliche Lichtquelle', 'künstliche Lichtquelle', 'beleuchteter Körper'],
    items: [
      ['Blitz', 0],
      ['Handy-Bildschirm', 1],
      ['Planet Mars', 2],
      ['Polarlicht', 0],
      ['LED-Taschenlampe', 1],
      ['Planet Saturn', 2],
    ],
    why: 'Blitz und Polarlicht entstehen in der Natur und leuchten selbst. Bildschirm und Taschenlampe sind vom Menschen gebaute Lichtquellen. Mars und Saturn werden von der Sonne beschienen.',
    know: 'Natürliche Lichtquellen wie Sonne, Sterne oder Blitze entstehen ohne Zutun des Menschen. Künstliche Lichtquellen wie Lampen oder Bildschirme wandeln zum Beispiel elektrische Energie in Licht um, und Planeten leuchten nur, weil sie Sonnenlicht zurückwerfen.',
  }),
  mc({
    key: 'lq:gluehwuermchen',
    q: 'Ein Glühwürmchen leuchtet in der Dämmerung. Welche Aussage trifft zu?',
    ok: 'Es ist eine natürliche Lichtquelle, weil es selbst Licht erzeugt.',
    wrong: [
      'Es ist ein beleuchteter Körper, weil es Mondlicht zurückwirft.',
      'Es ist keine Lichtquelle, weil Tiere kein Licht erzeugen können.',
      'Es ist eine künstliche Lichtquelle, weil es winzig klein ist.',
    ],
    why: 'Das Leuchten entsteht im Körper des Käfers durch einen chemischen Vorgang, ohne dass Licht von außen nötig ist.',
    know: 'Manche Lebewesen, etwa Leuchtkäfer oder Tiefseefische, erzeugen Licht in ihrem Körper. Sie zählen deshalb zu den natürlichen Lichtquellen.',
  }),
  mc({
    key: 'lq:dunkelzimmer',
    q: 'Eine Katze sitzt in einem völlig dunklen Raum ohne jede Lichtquelle. Warum siehst du sie nicht?',
    ok: 'Von der Katze gelangt kein Licht in dein Auge.',
    wrong: [
      'Die Augen senden Sehstrahlen aus, die im Dunkeln zu schwach sind.',
      'Die Dunkelheit ist ein Stoff, der das Licht der Katze aufsaugt.',
      'Dein Auge kann im Dunkeln nicht scharf stellen, obwohl Licht von der Katze kommt.',
    ],
    why: 'Sehen kann man nur, was Licht in das eigene Auge schickt. Ohne Lichtquelle gibt es nichts, was die Katze zurückwerfen könnte.',
    know: 'Wir sehen einen Körper, wenn Licht von ihm in unser Auge gelangt. Das Auge sendet kein Licht aus, es empfängt nur welches.',
  }),
  order({
    key: 'lq:lichtweg-heft',
    q: 'Du liest abends bei Lampenlicht in deinem Heft. Ordne den Weg des Lichts, das dir das Lesen ermöglicht, in der richtigen Reihenfolge.',
    items: ['Schreibtischlampe', 'Heftseite', 'Pupille', 'Augenlinse', 'Netzhaut'],
    why: 'Die Lampe sendet Licht aus. Die Heftseite streut es zurück, es tritt durch die Pupille ein, wird von der Augenlinse gebündelt und trifft auf die Netzhaut.',
    know: 'Das Licht einer Lichtquelle wird vom beleuchteten Körper in alle Richtungen zurückgestreut, ein Teil davon gelangt ins Auge. Erst auf der Netzhaut entsteht der Seheindruck.',
  }),
  ms({
    key: 'lq:natuerlich',
    q: 'Welche dieser Dinge sind natürliche Lichtquellen? (mehrere möglich)',
    ok: ['Blitz', 'Glühwürmchen', 'Fixstern Sirius'],
    wrong: ['Planet Venus', 'Taschenlampe', 'Kerze'],
    why: 'Blitz, Glühwürmchen und der Stern Sirius erzeugen selbst Licht. Die Venus wird nur beschienen, Taschenlampe und Kerze sind vom Menschen gemacht.',
    know: 'Sterne sind weit entfernte Sonnen und leuchten selbst. Planeten dagegen zeigen nur das Licht ihres Sterns, das von ihnen zurückgeworfen wird.',
  }),
  pairs({
    key: 'lq:energie',
    q: 'Aus welcher Energie entsteht das Licht dieser Lichtquellen? Ordne zu.',
    pairs: [
      ['Glühlampe', 'elektrische Energie'],
      ['Kerzenflamme', 'chemische Energie des Wachses'],
      ['Sonne', 'Energie aus Vorgängen im Sonneninneren'],
      ['Glühwürmchen', 'chemische Energie aus der Nahrung'],
    ],
    extra: ['Bewegungsenergie des Windes'],
    why: 'Die Glühlampe braucht elektrischen Strom, die Kerze verbrennt Wachs, die Sonne gewinnt ihre Energie aus Vorgängen in ihrem Inneren und das Glühwürmchen nutzt Energie aus seinem Stoffwechsel.',
    know: 'Eine Lichtquelle erzeugt Licht nicht aus dem Nichts, sondern wandelt Energie um. Die Art der Energie unterscheidet die Lichtquellen voneinander.',
  }),
  mc({
    key: 'lq:punktfoermig',
    q: 'Welche Lichtquelle verhält sich aus großer Entfernung am ehesten wie eine punktförmige Lichtquelle?',
    ok: 'ein einzelner Stern am Nachthimmel',
    wrong: [
      'eine Leuchtstoffröhre im Klassenzimmer',
      'eine Reihe von Fackeln am Wegesrand',
      'ein großes Fenster an einem hellen Tag',
    ],
    why: 'Je weiter eine Lichtquelle entfernt ist, desto kleiner erscheint sie. Ein Stern ist so weit weg, dass er nur noch als Lichtpunkt wirkt.',
    know: 'Eine Lichtquelle gilt als punktförmig, wenn ihre Ausdehnung im Vergleich zum Abstand vernachlässigt werden kann. Ausgedehnte Lichtquellen wie Leuchtröhren haben dagegen merkbare Breite.',
  }),
  mc({
    key: 'lq:venus',
    q: 'Die Venus ist am Abendhimmel sehr hell zu sehen, obwohl sie keine Lichtquelle ist. Warum?',
    ok: 'Sie wirft Sonnenlicht in Richtung Erde zurück.',
    wrong: [
      'Sie erzeugt wie ein Stern in ihrem Inneren selbst Licht.',
      'Sie leuchtet durch ihre Eigenwärme glühend wie eine Glühlampe.',
      'Sie wird nicht von der Sonne, sondern vom Mond beleuchtet.',
    ],
    why: 'Die Venus ist ein beleuchteter Körper. Ihre dichte Wolkendecke wirft viel Sonnenlicht zurück, das wir von der Erde aus sehen.',
    know: 'Planeten besitzen keine eigene Lichtquelle. Sie sind nur sichtbar, weil sie das Licht der Sonne reflektieren.',
  }),
  mc({
    key: 'lq:gluehlampe',
    q: 'Wie entsteht das Licht einer klassischen Glühlampe?',
    ok: 'Der Draht wird durch den Strom so heiß, dass er glüht und Licht aussendet.',
    wrong: [
      'Das Glas der Birne leuchtet von selbst, wenn Strom fließt.',
      'Das Gas in der Birne verbrennt mit heller Flamme.',
      'Der Strom erzeugt Licht, ohne dass sich der Draht erwärmt.',
    ],
    why: 'Der Wolframdraht erreicht rund 2 500 Grad Celsius und strahlt dabei Licht aus. Ein großer Teil der Energie wird dabei in Wärme umgewandelt.',
    know: 'Eine Glühlampe ist ein Temperaturstrahler: Ein heißer Körper sendet Licht aus. Weil viel Energie als Wärme verloren geht, sind LED-Lampen sparsamer.',
  }),
  mc({
    key: 'lq:sterne-tag',
    q: 'Sterne sind Lichtquellen und leuchten auch am Tag. Warum sehen wir sie dann nicht?',
    ok: 'Das gestreute Sonnenlicht in der Atmosphäre ist viel heller und überstrahlt sie.',
    wrong: [
      'Die Sterne schalten sich am Tag aus.',
      'Das Licht der Sterne braucht den ganzen Tag, um bei uns anzukommen.',
      'Am Tag sind Sterne keine Lichtquellen, sondern beleuchtete Körper.',
    ],
    why: 'Der Tageshimmel ist durch das Streulicht der Sonne so hell, dass das schwache Sternenlicht daneben nicht auffällt.',
    know: 'Die Lufthülle der Erde streut Sonnenlicht in alle Richtungen und hellt den Himmel auf. Schwache Lichtpunkte gehen darin unter, bis es dunkel wird.',
  }),
  mc({
    key: 'lq:tablet-papier',
    q: 'Warum kannst du ein Tablet im dunklen Zimmer lesen, eine Buchseite aus Papier aber nicht?',
    ok: 'Das Tablet erzeugt selbst Licht, das Papier wirft nur auffallendes Licht zurück.',
    wrong: [
      'Papier saugt alles Licht auf und gibt es nie wieder ab.',
      'Die Buchstaben auf dem Papier leuchten nur schwach nach.',
      'Papier ist eine schwächere Lichtquelle als ein Tablet.',
    ],
    why: 'Der Bildschirm ist eine Lichtquelle. Das Papier ist ein beleuchteter Körper und ohne Lichtquelle bleibt es dunkel.',
    know: 'Ein beleuchteter Körper kann nur das Licht zurückwerfen, das ihn erreicht. Fehlt jede Lichtquelle, gelangt auch nichts davon in unser Auge.',
  }),
)

// ─── 2. Lichtverschmutzung und intelligentes Licht ───────────────────────────

const lichtverschmutzung: Topic['generate'] = mixedVariants(
  mc({
    key: 'lv:definition',
    q: 'Was versteht man unter Lichtverschmutzung?',
    ok: 'künstliches Licht, das die Nacht aufhellt, wo und wann es nicht gebraucht wird',
    wrong: [
      'Staub auf Lampen, der sie dunkler macht',
      'verschmutzte Scheiben, die weniger Licht durchlassen',
      'Licht, das Pflanzen im Gewächshaus schadet',
    ],
    why: 'Lichtverschmutzung ist unnötige oder zu starke künstliche Beleuchtung im Freien, die Mensch und Natur stört.',
    know: 'Künstliche Beleuchtung hellt in Siedlungsgebieten den Nachthimmel auf und stört dunkle Lebensräume. Das gilt als Umweltproblem, auch wenn man es nicht anfassen kann.',
  }),
  mc({
    key: 'lv:himmel',
    q: 'Warum ist der Himmel über einer beleuchteten Großstadt nachts nie richtig dunkel?',
    ok: 'Nach oben und zur Seite abgestrahltes Licht wird an Luftteilchen gestreut.',
    wrong: [
      'Die Stadt erzeugt Wärme, die den Himmel leuchten lässt.',
      'Die Luft über der Stadt leuchtet von allein.',
      'Über Städten wird mehr Mondlicht zurückgeworfen als anderswo.',
    ],
    why: 'Licht, das nicht auf den Boden fällt, wird in der Luft gestreut und erzeugt die Aufhellung des Himmels, die sich über der Stadt wie eine Glocke zeigt.',
    know: 'Luftmoleküle und Dunst streuen Licht in alle Richtungen. Strahlen Leuchten auch nach oben, entsteht so ein heller Schleier am Nachthimmel.',
  }),
  ms({
    key: 'lv:natur',
    q: 'Welche Folgen kann zu viel künstliches Licht in der Nacht für die Natur haben? (mehrere möglich)',
    ok: [
      'Insekten umkreisen Lampen, bis sie erschöpft sind.',
      'Zugvögel verlieren an hell beleuchteten Türmen die Orientierung.',
      'Nachtaktive Tiere meiden beleuchtete Gebiete.',
    ],
    wrong: [
      'Pflanzen wachsen dadurch immer schneller und gesünder.',
      'Sterne leuchten dadurch heller.',
      'Nachtaktive Insekten finden dadurch leichter Nahrung.',
    ],
    why: 'Viele Tiere richten sich nach natürlicher Dunkelheit. Kunstlicht lockt sie in die Irre oder vertreibt sie.',
    know: 'Viele Tierarten sind auf natürliche Dunkelheit angewiesen, um sich zu orientieren, zu jagen oder Fressfeinden auszuweichen. Dauerhelle Nächte bringen ihren Rhythmus durcheinander.',
  }),
  classify({
    key: 'lv:massnahmen',
    q: 'Ordne die Beleuchtungsmaßnahmen danach, ob sie Lichtverschmutzung verringern oder verstärken.',
    slots: ['verringert Lichtverschmutzung', 'verstärkt Lichtverschmutzung'],
    items: [
      ['Leuchte mit Abschirmung, die nur nach unten strahlt', 0],
      ['Strahler, der eine Hauswand und den Himmel anstrahlt', 1],
      ['Bewegungsmelder am Hofeingang', 0],
      ['Leuchtreklame, die die ganze Nacht an bleibt', 1],
      ['warmweiße Lampe mit wenig Blauanteil', 0],
      ['Kugelleuchte, die in alle Richtungen strahlt', 1],
    ],
    why: 'Abschirmung, Sensoren und warmes Licht beschränken die Beleuchtung auf Ort, Zeit und Farbe, die nötig sind. Strahler und Kugelleuchten schicken Licht auch dorthin, wo es nichts nützt.',
    know: 'Gute Beleuchtung strahlt nur dorthin, wo Licht gebraucht wird, und nur dann, wenn es gebraucht wird. Abgeschirmte Leuchten, Sensoren und gedimmte Lampen erreichen das.',
  }),
  pairs({
    key: 'lv:ursache-wirkung',
    q: 'Ordne jeder Beleuchtungssituation die passende Folge zu.',
    cause: ['Beleuchtung', 'Folge'],
    pairs: [
      ['Kugelleuchten strahlen auch nach oben', 'Der Nachthimmel wird aufgehellt.'],
      ['Straßenlaterne leuchtet direkt ins Schlafzimmer', 'Das Streulicht stört den Schlaf.'],
      ['Hell angestrahlter Turm in einer Zugvogel-Nacht', 'Vögel verlieren die Orientierung.'],
      ['Offene Lampen am Sommerabend', 'Insekten umkreisen die Lampe.'],
    ],
    extra: ['Das Gras wächst schneller.'],
    why: 'Jede Folge hat ihre Ursache in der Art, wie und wohin das Licht strahlt.',
    know: 'Licht breitet sich geradlinig aus und wird an Luftteilchen gestreut. Wohin eine Lampe strahlt, entscheidet deshalb darüber, was beleuchtet und was gestört wird.',
  }),
  val({
    key: 'lv:brenndauer',
    q: 'Eine Straßenlaterne brannte bisher 12 Stunden pro Nacht. Mit Bewegungsmelder leuchtet sie nur noch 3 Stunden. Um wie viel Prozent sinkt die Brenndauer?',
    value: 75,
    unit: '%',
    kind: 'integer',
    why: 'Die Brenndauer sinkt um 12 h − 3 h = 9 h. Das sind 9 : 12 = 0,75, also 75 %.',
    know: 'Intelligentes Licht schaltet nur dann voll ein, wenn jemand da ist. Dadurch wird die Brenndauer deutlich kürzer und es entsteht weniger Streulicht.',
  }),
  val({
    key: 'lv:dimmen',
    q: 'Eine Parkplatzbeleuchtung leuchtet mit 100 % Helligkeit. Nach 23 Uhr wird sie auf 40 % gedimmt. Um wie viel Prozent sinkt die Helligkeit?',
    value: 60,
    unit: '%',
    kind: 'integer',
    why: '100 % − 40 % = 60 %. Die Helligkeit sinkt also um 60 Prozentpunkte.',
    know: 'Gedimmte Leuchten brauchen weniger Energie und erzeugen weniger Streulicht. In den späten Nachtstunden reicht meist ein Bruchteil der Helligkeit.',
  }),
  mc({
    key: 'lv:smart',
    q: 'Was ist mit „intelligentem Licht“ in der Straßenbeleuchtung gemeint?',
    ok: 'Lampen, die per Sensor oder Zeitplan nur dann und so hell leuchten, wie es nötig ist',
    wrong: [
      'Lampen, die sich selbst reparieren, wenn sie ausfallen',
      'Lampen, die immer mit voller Helligkeit leuchten',
      'Lampen, die nur Sonnenlicht verwenden',
    ],
    why: 'Sensoren erkennen Fußgänger oder Fahrzeuge, die Steuerung regelt Helligkeit und Zeit.',
    know: 'Intelligentes Licht passt sich an: Bewegungsmelder, Dämmerungsschalter und Zeitschaltungen sorgen dafür, dass Beleuchtung nicht unnötig brennt. So werden Energie und Insekten geschont.',
  }),
  mc({
    key: 'lv:nachtfalter',
    q: 'Warum umkreisen Nachtfalter eine Straßenlaterne so lange?',
    ok: 'Sie richten ihren Flug nach hellen Lichtquellen aus und kommen davon nicht mehr los.',
    wrong: [
      'Sie nutzen das Licht, um ihre Nahrung zu finden.',
      'Sie sind blind und folgen deshalb der Wärme.',
      'Das Licht zieht sie magnetisch an.',
    ],
    why: 'Nachtfalter orientieren sich normalerweise an weit entfernten Lichtern wie dem Mond. Eine nahe Lampe verwirrt diese Orientierung.',
    know: 'Viele nachtaktive Insekten halten ihre Flugrichtung relativ zu einer hellen Lichtquelle. Bei einer nahen Lampe führt das zu Kreisbahnen, die kaum noch zu verlassen sind.',
  }),
  mc({
    key: 'lv:farbe',
    q: 'Welches Licht stört nachtaktive Tiere und den menschlichen Schlafrhythmus weniger?',
    ok: 'warmweißes Licht mit geringem Blauanteil',
    wrong: [
      'kaltweißes, bläuliches Licht',
      'möglichst helles Licht jeder Farbe',
      'Licht, das möglichst weit nach oben leuchtet',
    ],
    why: 'Der Blauanteil wirkt besonders stark auf Insekten und auf die innere Uhr des Menschen. Warmes Licht ist deshalb schonender.',
    know: 'Blaues Licht streut stärker in der Luft und beeinflusst den Schlaf-Wach-Rhythmus stärker als rotes Licht. Deshalb gelten warmweiße Lampen als verträglichere Nachtbeleuchtung.',
  }),
  mc({
    key: 'lv:sterne',
    q: 'Warum sieht man in einer Großstadt nachts viel weniger Sterne als auf dem Land?',
    ok: 'Das Streulicht der Stadtbeleuchtung hellt den Himmel auf, schwache Sterne gehen darin unter.',
    wrong: [
      'Über Städten gibt es weniger Sterne.',
      'Die Hochhäuser verdecken fast den ganzen Himmel.',
      'Die Stadtluft lässt das Licht der Sterne nicht durch.',
    ],
    why: 'Die Sterne sind überall gleich hell, aber der aufgehellte Himmel lässt den Kontrast verschwinden.',
    know: 'Das Auge erkennt schwache Lichtpunkte nur vor einem sehr dunklen Hintergrund. Streulicht zerstört diesen Kontrast, weshalb in der Stadt nur die hellsten Sterne zu sehen sind.',
  }),
  mc({
    key: 'lv:abschirmung',
    q: 'Eine Leuchte soll einen Parkplatz ausleuchten, ohne den Himmel aufzuhellen. Welche Bauform ist geeignet?',
    ok: 'ein Gehäuse, das das Licht nur nach unten abstrahlt',
    wrong: [
      'eine Kugelleuchte aus Milchglas',
      'ein Strahler auf einem Mast, der schräg nach oben zeigt',
      'viele schwache Lampen ohne Abschirmung in allen Höhen',
    ],
    why: 'Nur nach unten gerichtetes Licht erreicht den Boden und geht nicht in die Luft darüber.',
    know: 'Eine Abschirmung lenkt das Licht auf die Fläche, die beleuchtet werden soll. Licht, das nach oben entweicht, wird gestreut und trägt zur Himmelsaufhellung bei.',
  }),
  ms({
    key: 'lv:streulicht',
    q: 'Was kann in einer Wohnung störendes Streulicht von außen verursachen? (mehrere möglich)',
    ok: [
      'Straßenlaternen, die seitlich ins Fenster strahlen',
      'helle Werbetafeln gegenüber dem Haus',
      'ungeschirmte Kugelleuchten im Nachbargarten',
    ],
    wrong: [
      'dunkle Vorhänge vor dem Fenster',
      'das Licht des Vollmonds',
      'ein Bewegungsmelder, der nur eine Minute leuchtet',
    ],
    why: 'Ungerichtetes Kunstlicht dringt in Räume ein. Vorhänge schützen davor, und ein Bewegungsmelder strahlt nur kurz.',
    know: 'Licht von künstlichen Quellen fällt auch dort hin, wo es nicht gebraucht wird, wenn es nicht abgeschirmt ist. Das Mondlicht ist natürlich und gehört nicht zur Lichtverschmutzung.',
  }),
)

// ─── 3. Lichtdurchlässige und lichtundurchlässige Körper ─────────────────────

const lichtdurchlaessigkeit: Topic['generate'] = mixedVariants(
  classify({
    key: 'ld:materialien',
    q: 'Ordne jedes Material zu: durchsichtig, durchscheinend oder lichtundurchlässig.',
    slots: ['durchsichtig', 'durchscheinend', 'lichtundurchlässig'],
    items: [
      ['Fensterscheibe aus Klarglas', 0],
      ['Pergamentpapier', 1],
      ['Aluminiumfolie', 2],
      ['klares Wasser im Glas', 0],
      ['Milchglasscheibe', 1],
      ['Ziegelstein', 2],
    ],
    why: 'Durch Klarglas und klares Wasser sieht man scharf hindurch. Pergament und Milchglas lassen Licht durch, aber kein klares Bild. Folie und Ziegel lassen kein Licht durch.',
    know: 'Durchsichtige Körper lassen Licht ungestört hindurch, sodass man scharfe Bilder sieht. Durchscheinende Körper lassen Licht zwar durch, streuen es aber, und lichtundurchlässige Körper lassen kein Licht passieren.',
  }),
  classify({
    key: 'ld:beobachtungen',
    q: 'Ordne die Beobachtung dem Material zu, das sie am besten erklärt.',
    slots: ['durchsichtig', 'durchscheinend', 'lichtundurchlässig'],
    items: [
      ['Eine Kerze dahinter erkennst du scharf.', 0],
      ['Du siehst, dass dahinter Licht brennt, aber keine Umrisse.', 1],
      ['Hinter dem Material ist es völlig dunkel.', 2],
      ['Der Schatten ist kaum zu erkennen.', 0],
      ['Der Schatten ist blass und verschwommen.', 1],
      ['Der Schatten ist tiefschwarz und scharf.', 2],
    ],
    why: 'Je mehr Licht ungestört hindurchgeht, desto schwächer ist der Schatten. Streuung macht Schatten blass und unscharf, und ein lichtundurchlässiger Körper wirft einen tiefschwarzen Schatten.',
    know: 'Ob man durch ein Material hindurchsieht, hängt davon ab, ob das Licht geordnet oder gestreut hindurchgeht. Der Schatten verrät, wie viel Licht den Körper passiert.',
  }),
  mc({
    key: 'ld:badfenster',
    q: 'Ein Badezimmerfenster soll Licht hereinlassen, aber keinen Einblick von außen erlauben. Welches Material passt?',
    ok: 'Milchglas, das durchscheinend ist',
    wrong: [
      'Klarglas, das durchsichtig ist',
      'Stahlblech, das lichtundurchlässig ist',
      'klares Plexiglas',
    ],
    why: 'Milchglas lässt Licht durch, zerstreut es aber so, dass keine Umrisse erkennbar sind.',
    know: 'Durchscheinende Stoffe wie Milchglas streuen das Licht in viele Richtungen. Dadurch bleibt es im Raum hell, aber ein Bild kommt nicht mehr durch.',
  }),
  mc({
    key: 'ld:fairer-test',
    q: 'Du willst prüfen, wie viel Licht verschiedene Papiere durchlassen. Welches Vorgehen ergibt einen fairen Vergleich?',
    ok: 'Gleiche Lampe im gleichen Abstand, jeweils ein Blatt davor, Helligkeit dahinter mit demselben Lichtsensor messen',
    wrong: [
      'Für jedes Papier eine andere Lampe benutzen und die Helligkeit schätzen',
      'Die Blätter nacheinander näher an die Lampe halten und fühlen, wie warm sie werden',
      'Immer nur das dickste Papier mit allen Lampen testen',
    ],
    why: 'Nur wenn Lampe, Abstand und Messgerät gleich bleiben, liegt ein Unterschied wirklich am Papier.',
    know: 'Bei einem fairen Test ändert man nur eine Größe, hier das Material, und hält alle anderen konstant. Gemessen wird mit einem Gerät, nicht mit dem Augenmaß.',
  }),
  val({
    key: 'ld:zwei-folien',
    q: 'Eine Sonnenschutzfolie lässt die Hälfte des Lichts durch. Wie viel Prozent des ursprünglichen Lichts kommen hinter zwei Folien übereinander an?',
    value: 25,
    unit: '%',
    kind: 'integer',
    why: 'Die erste Folie lässt 50 % durch. Die zweite lässt davon wieder die Hälfte durch, also 25 % des ursprünglichen Lichts.',
    know: 'Jede Schicht schwächt das Licht um den gleichen Anteil. Mehrere Schichten hintereinander lassen deshalb immer weniger Licht durch, aber nicht plötzlich gar keins.',
  }),
  val({
    key: 'ld:sonnenbrille',
    q: 'Das Glas einer Sonnenbrille lässt 40 % des Sonnenlichts durch. Wie viel Prozent des Lichts werden verschluckt oder zurückgeworfen?',
    value: 60,
    unit: '%',
    kind: 'integer',
    why: '100 % − 40 % = 60 %. Dieser Anteil gelangt nicht ins Auge.',
    know: 'Das Licht, das ein Material nicht durchlässt, wird zurückgeworfen oder in Wärme umgewandelt. Durchgelassenes, zurückgeworfenes und verschlucktes Licht ergeben zusammen 100 %.',
  }),
  (() => {
    const b: Build = () =>
      tag(
        barChartTask({
          question:
            'Ein Lichtsensor misst, wie viel Prozent des Lichts hinter verschiedenen Materialien ankommen: Fensterglas 90 %, Backpapier 50 %, Pappe 0 %, Sonnenbrille 30 %. Zeichne das Säulendiagramm.',
          categories: ['Fensterglas', 'Backpapier', 'Pappe', 'Sonnenbrille'],
          data: [90, 50, 0, 30],
          yMax: 100,
          step: 10,
          yLabel: 'Licht in %',
          solution: 'Fensterglas 90 %, Backpapier 50 %, Pappe 0 %, Sonnenbrille 30 %',
          explanation:
            'Jede Säule bekommt die Höhe des gemessenen Prozentwerts. Pappe lässt kein Licht durch, daher bleibt ihre Säule bei 0.',
          instruction: 'Ziehe jede Säule auf die richtige Höhe:',
        }),
        'ld:messreihe',
        'Die Lichtdurchlässigkeit gibt an, welcher Anteil des Lichts ein Material durchdringt. Ein Säulendiagramm macht Unterschiede zwischen Materialien auf einen Blick sichtbar.',
      )
    return b
  })(),
  mc({
    key: 'ld:fensterschatten',
    q: 'Warum wirft eine klare Fensterscheibe fast keinen Schatten?',
    ok: 'Sie lässt fast das gesamte Licht ungestört hindurch.',
    wrong: [
      'Sie wirft das gesamte Licht zurück.',
      'Sie verschluckt das Licht vollständig.',
      'Das Licht läuft um das Glas herum.',
    ],
    why: 'Wo Licht fast ungehindert durchgeht, bleibt der Bereich dahinter hell. Nur ein kleiner Teil geht durch Reflexion und Verschluckung verloren.',
    know: 'Ein Schatten entsteht dort, wo Licht vom Körper abgefangen wird. Je weniger Licht der Körper abfängt, desto schwächer ist sein Schatten.',
  }),
  mc({
    key: 'ld:wolken',
    q: 'Warum wird es unter einer dichten Wolkendecke deutlich dunkler als unter einem dünnen Wolkenschleier?',
    ok: 'Je dicker die Schicht, desto weniger Licht kommt hindurch.',
    wrong: [
      'Hinter dicken Wolken ist die Sonne weiter von der Erde entfernt.',
      'Dünne Wolken sind lichtundurchlässig, dicke durchsichtig.',
      'Dicke Wolken lassen Wärme, aber kein Licht durch.',
    ],
    why: 'In einer dicken Wolkenschicht wird das Licht stärker gestreut und geschwächt. Durch dünne Wolken kommt noch viel Licht.',
    know: 'Auch durchscheinende Stoffe halten Licht zurück, und zwar umso mehr, je dicker die Schicht ist. Eine dicke Wolkenschicht lässt nur noch einen Bruchteil des Sonnenlichts nach unten.',
  }),
  ms({
    key: 'ld:durchscheinend',
    q: 'Welche Gegenstände sind durchscheinend, aber nicht durchsichtig? (mehrere möglich)',
    ok: ['Pergamentpapier', 'Duschwand aus Milchglas', 'Lampenschirm aus hellem Stoff'],
    wrong: ['Fensterglas', 'Aluminiumfolie', 'Keramikfliese'],
    why: 'Pergament, Milchglas und heller Stoff lassen Licht durch, streuen es aber. Fensterglas ist durchsichtig, Folie und Fliese sind lichtundurchlässig.',
    know: 'Durchscheinende Stoffe streuen das Licht im Inneren und lassen daher keine scharfen Bilder zu. Lampenschirme nutzen das, um Licht weich und blendfrei zu verteilen.',
  }),
  pairs({
    key: 'ld:verwendung',
    q: 'Welche Eigenschaft ist für den Gegenstand wichtig? Ordne zu.',
    pairs: [
      ['Brillenglas', 'muss klar durchsichtig sein'],
      ['Lampenschirm', 'soll das Licht weich verteilen und durchscheinen'],
      ['Rollladen', 'soll möglichst kein Licht durchlassen'],
      ['Sonnenbrille', 'lässt nur einen Teil des Lichts durch'],
    ],
    extra: ['soll das Licht vollständig zurückwerfen'],
    why: 'Die Eigenschaft eines Materials bestimmt, wofür man es einsetzt.',
    know: 'Bei der Wahl eines Materials kommt es darauf an, wie viel Licht durchgelassen wird und ob ein Bild erhalten bleibt. Deshalb sind Brillen klar, Lampenschirme durchscheinend und Rollläden dicht.',
  }),
  order({
    key: 'ld:rangfolge',
    q: 'Ordne die Materialien nach ihrer Lichtdurchlässigkeit, das lichtdurchlässigste zuerst.',
    items: ['klares Fensterglas', 'Pergamentpapier', 'dicker Karton'],
    why: 'Klarglas lässt fast alles Licht durch, Pergament noch einen deutlichen Teil, dicker Karton gar nichts.',
    know: 'Die Lichtdurchlässigkeit eines Materials lässt sich in Prozent des durchgelassenen Lichts angeben. Klares Glas liegt bei rund 90 %, dicker Karton bei 0 %.',
  }),
  mc({
    key: 'ld:meer',
    q: 'Wasser ist durchsichtig. Warum ist es trotzdem in 200 Metern Meerestiefe fast dunkel?',
    ok: 'Auf dem langen Weg wird das Licht im Wasser immer weiter geschwächt.',
    wrong: [
      'Wasser wird ab fünf Metern Tiefe lichtundurchlässig.',
      'Die Sonne scheint nur auf die Wasseroberfläche.',
      'Das Salz im Meerwasser verschluckt alles Licht schon nach einem Meter.',
    ],
    why: 'Jeder Meter Wasser schluckt und streut einen Teil des Lichts, bis in großer Tiefe fast nichts mehr ankommt.',
    know: 'Auch durchsichtige Stoffe schwächen Licht ein wenig. Wegen der großen Wassertiefe addiert sich das, und das Tageslicht erreicht den Meeresgrund nicht.',
  }),
  mc({
    key: 'ld:nebel',
    q: 'Warum sieht man bei dichtem Nebel Gegenstände nur verschwommen und Lichter nur als helle Flecken?',
    ok: 'Winzige Wassertröpfchen streuen das Licht in viele Richtungen.',
    wrong: [
      'Nebel ist lichtundurchlässig wie eine Wand.',
      'Nebel verschluckt alle Farben außer Grau.',
      'Nebel sendet selbst Licht aus, das die Lichter überstrahlt.',
    ],
    why: 'Nebel ist durchscheinend: Er lässt Licht durch, aber die Tröpfchen lenken es ständig ab, sodass keine scharfen Bilder entstehen.',
    know: 'Nebel besteht aus feinen Wassertröpfchen, die das Licht streuen. Dadurch verschwimmen Umrisse, obwohl das Licht den Nebel durchdringt.',
  }),
)

// ─── 4. Geradlinige Ausbreitung (Ergänzung) ───────────────────────────────────

const ausbreitungNeu: Topic['generate'] = mixedVariants(
  mc({
    key: 'ab:visieren',
    q: 'Ein Tischler prüft mit einem Auge, ob eine Latte gerade ist, indem er an ihrer Kante entlangschaut. Worauf beruht das?',
    ok: 'Licht läuft geradlinig von der Kante in sein Auge, Unebenheiten stehen im Weg.',
    wrong: [
      'Licht biegt sich um jede Erhebung herum zu seinem Auge.',
      'Das Auge sendet einen geraden Strahl zur Latte.',
      'Licht läuft nur an geraden Gegenständen entlang.',
    ],
    why: 'Wäre die Kante nicht gerade, würden Erhebungen die Sicht auf weiter entfernte Teile versperren.',
    know: 'Weil sich Licht in gleichmäßigem Stoff geradlinig ausbreitet, kann man mit dem Auge „peilen“. Handwerker und Landvermesser nutzen das, um gerade Linien zu prüfen.',
  }),
  mc({
    key: 'ab:schlauch',
    q: 'Durch einen geraden Gartenschlauch kannst du hindurchsehen, durch einen zur Schlaufe gelegten nicht. Warum?',
    ok: 'Das Licht kann den Schlauch nur auf einer geraden Linie durchlaufen.',
    wrong: [
      'Im gebogenen Schlauch ist das Licht zu schwach, weil es einen längeren Weg hat.',
      'Der gebogene Schlauch ist innen undurchsichtig.',
      'Licht gleitet an der Innenwand entlang und kommt dann nicht mehr heraus.',
    ],
    why: 'Im gebogenen Schlauch gibt es keine gerade Linie von einem Ende zum anderen, die Wand fängt das Licht ab.',
    know: 'Licht läuft nur auf geraden Wegen durch Röhren. Ist das Rohr gebogen, trifft das Licht auf die Innenwand und kommt am anderen Ende nicht an.',
  }),
  mc({
    key: 'ab:weltraum',
    q: 'Das Licht der Sonne erreicht die Erde durch den fast luftleeren Weltraum. Was folgt daraus?',
    ok: 'Licht kann sich auch ohne Stoff wie Luft oder Wasser ausbreiten.',
    wrong: [
      'Licht braucht wie Schall immer Luft zur Ausbreitung.',
      'Licht kommt nur an, weil der Weltraum nicht ganz leer ist.',
      'Licht wird im Vakuum geradlinig, auf der Erde aber nicht.',
    ],
    why: 'Zwischen Sonne und Erde befindet sich fast nichts, trotzdem kommt das Licht an. Es braucht also kein Medium.',
    know: 'Schall braucht einen Stoff zum Weiterlaufen, Licht nicht. Deshalb sehen wir Sterne und Sonne, ihr Geräusch hören wir aber nicht.',
  }),
  mc({
    key: 'ab:mauer',
    q: 'Du stehst dicht vor einer hohen Mauer und siehst die Sonne dahinter nicht. Wie kannst du sie ohne Hilfsmittel sehen?',
    ok: 'Weiter von der Mauer zurückgehen, bis die Gerade von deinem Auge über die Mauerkante bis zur Sonne verläuft.',
    wrong: [
      'Seitlich an der Mauer entlanggehen, ohne den Abstand zu ändern, bis das Licht um die Kante biegt.',
      'Näher an die Mauer herantreten, damit das Licht über sie kriecht.',
      'Warten, bis das Licht stark genug ist, um durch die Mauer zu dringen.',
    ],
    why: 'Du siehst die Sonne, wenn die gerade Verbindung zwischen Auge und Sonne über der Mauerkante verläuft. Das gelingt in größerem Abstand.',
    know: 'Licht kann Hindernisse nicht umbiegen. Ob etwas verdeckt wird, entscheidet nur die gerade Verbindungslinie zwischen Auge und Gegenstand.',
  }),
  mc({
    key: 'ab:lichtschranke',
    q: 'Wie funktioniert die Lichtschranke an einer Aufzugtür?',
    ok: 'Ein Lichtstrahl trifft auf einen Empfänger, wird er unterbrochen, löst das ein Signal aus.',
    wrong: [
      'Die Tür misst die Wärme des Lichts und öffnet sich dann.',
      'Das Licht biegt sich um die Person herum und meldet sie.',
      'Der Empfänger sendet selbst Licht zur Person.',
    ],
    why: 'Der Strahl läuft geradlinig vom Sender zum Empfänger. Ein Körper dazwischen unterbricht ihn.',
    know: 'Eine Lichtschranke nutzt die geradlinige Ausbreitung, weil der Strahl nur auf einer Linie zum Empfänger gelangt. Ist der Weg versperrt, merkt die Elektronik den Ausfall des Lichts.',
  }),
  mc({
    key: 'ab:pfaehle',
    q: 'Drei Messstäbe stehen genau in einer Flucht. Du peilst mit einem Auge entlang der Reihe. Wie viele Stäbe siehst du?',
    ok: 'nur den vordersten, weil er die anderen verdeckt',
    wrong: [
      'alle drei nebeneinander',
      'keinen, weil sie zu dicht stehen',
      'den hintersten, weil er am höchsten wirkt',
    ],
    why: 'Der erste Stab liegt genau auf der Sehgeraden und versperrt den Blick auf die dahinter stehenden.',
    know: 'Liegen Gegenstände auf einer Geraden durch das Auge, verdeckt der vorderste die übrigen. So erkennen Vermesser, ob Punkte in einer Flucht liegen.',
  }),
  val({
    key: 'ab:pappen1',
    q: 'Vier Pappen stehen im gleichen Abstand hintereinander. Ein Lichtstrahl geht durch das Loch der ersten Pappe (4 cm über dem Tisch) und der zweiten (6 cm). In welcher Höhe muss das Loch der dritten Pappe liegen?',
    value: 8,
    unit: 'cm',
    kind: 'integer',
    why: 'Der Strahl steigt von Pappe zu Pappe um 2 cm. Also liegt das dritte Loch bei 6 cm + 2 cm = 8 cm.',
    know: 'Licht läuft auf einer Geraden, die bei gleichem Pappenabstand pro Schritt gleich viel steigt oder fällt. Aus zwei Löchern lässt sich das dritte deshalb vorhersagen.',
  }),
  val({
    key: 'ab:pappen2',
    q: 'Vier gleich weit auseinanderstehende Pappen werden von einem Lichtstrahl durchquert. Er trifft das erste Loch in 10 cm, das zweite in 8 cm Höhe über dem Tisch. In welcher Höhe liegt das Loch der vierten Pappe?',
    value: 4,
    unit: 'cm',
    kind: 'integer',
    why: 'Der Strahl sinkt pro Pappe um 2 cm: 10, 8, 6, 4. Das vierte Loch liegt bei 4 cm.',
    know: 'Eine gerade Linie hat überall dieselbe Steigung. Sinkt der Strahl zwischen zwei Pappen um 2 cm, dann tut er das auch zwischen allen weiteren.',
  }),
  () =>
    tag(
      numberLineTask({
        question:
          'Eine kleine Lampe sitzt in 2 cm Höhe. Genau in der Mitte zwischen Lampe und Wand steht eine Pappe mit einem Loch in 5 cm Höhe. In welcher Höhe trifft der Lichtstrahl durch das Loch die Wand?',
        min: 0,
        max: 14,
        step: 1,
        value: 8,
        labelStep: 2,
        solution: '8 cm',
        explanation:
          'Bis zur Pappe steigt der Strahl um 5 cm − 2 cm = 3 cm. Bis zur Wand ist der Weg doppelt so lang, er steigt also um 6 cm: 2 cm + 6 cm = 8 cm.',
      }),
      'ab:lochfleck',
      'Ein Lichtstrahl steigt oder fällt auf seinem geraden Weg gleichmäßig. Doppelt so weit von der Lampe entfernt ist auch die Höhenänderung doppelt so groß.',
    ),
  () =>
    tag(
      angleProtractorTask({
        question:
          'Ein Sonnenstrahl fällt auf einen waagerechten Boden. Das Geodreieck zeigt den Winkel zwischen dem Sonnenstrahl und dem Boden (Sonnenhöhe). Miss ihn.',
        mode: 'measure',
        angle: 47,
        tolerance: 2,
        solution: '47°',
        explanation: 'Am Geodreieck liest man zwischen Boden und Strahl 47° ab.',
      }),
      'ab:sonnenhoehe',
      'Die Sonnenstrahlen laufen geradlinig zur Erde, ihr Winkel zum Boden heißt Sonnenhöhe. Mittags im Sommer ist sie in Sachsen mit etwa 60° am größten.',
    ),
  ms({
    key: 'ab:nicht-geradlinig',
    q: 'In welchen Fällen verläuft Licht nicht auf einer einzigen Geraden? (mehrere möglich)',
    ok: [
      'beim Übergang von Luft in Wasser',
      'an einem Spiegel',
      'in Luft mit stark unterschiedlichen Temperaturen',
    ],
    wrong: ['in gleichmäßig warmer Luft', 'im luftleeren Raum'],
    why: 'Geradlinig verläuft Licht nur in einem gleichmäßigen Stoff. Beim Wechsel des Stoffs wird es gebrochen, am Spiegel zurückgeworfen und in ungleich warmer Luft langsam abgelenkt.',
    know: 'Die geradlinige Ausbreitung gilt in einem gleichmäßigen Stoff. An Grenzflächen und bei starken Temperaturunterschieden ändert das Licht seine Richtung.',
  }),
  pairs({
    key: 'ab:anwendungen',
    q: 'Was nutzt die geradlinige Ausbreitung des Lichts? Ordne zu.',
    pairs: [
      ['Lichtschranke an einer Garagentür', 'Ein unterbrochener Strahl löst Stopp aus.'],
      ['Laserwasserwaage am Bau', 'Sie markiert eine gerade Linie an der Wand.'],
      ['Visierstäbe der Landvermesser', 'Drei Stäbe stehen genau in einer Flucht.'],
    ],
    extra: ['Das Licht umrundet Hindernisse.'],
    why: 'Alle drei Geräte beruhen darauf, dass Licht geradeaus läuft.',
    know: 'Weil sich Licht geradlinig ausbreitet, lassen sich Strecken und Flächen durch Lichtstrahlen markieren. Auch das Unterbrechen eines Strahls ist ein zuverlässiges Signal.',
  }),
)

// ─── 5. Schatten und Lichtquelle (Ergänzung) ──────────────────────────────────

const shadowTip = (
  key: string,
  lamp: { x: number; y: number },
  stickX: number,
  h: number,
  tipX: number,
  xRange: [number, number],
  yRange: [number, number],
  why: string,
): Build => {
  return () =>
    coordinateClickTask({
      question: `Eine Punktlampe steht an der markierten Stelle, ein senkrechter Stab (${h} Einheiten hoch) steht auf dem Boden (x-Achse). Tippe das Ende des Schattens auf dem Boden.`,
      x: tipX,
      y: 0,
      xRange,
      yRange,
      solution: `(${tipX}|0)`,
      explanation: why,
      markers: [
        { x: lamp.x, y: lamp.y, label: 'Lampe', color: '#f59e0b' },
        { x: stickX, y: h, label: 'Stabspitze', color: '#475569' },
      ],
      guide: { from: { x: stickX, y: 0 }, to: { x: stickX, y: h } },
      solutionRay: { from: lamp, to: { x: tipX, y: 0 } },
      instruction: 'Tippe den Punkt am Ende des Schattens:',
      fachwissen: {
        text: 'Das Licht läuft von der Lampe geradlinig an der Stabspitze vorbei und trifft dahinter den Boden. Dieser Punkt ist das Ende des Schattens, zwischen Stabfuß und Schattenende ist es dunkel.',
      },
      dedupeKey: `${KEY}:${key}`,
    })
}

const schattenNeu: Topic['generate'] = mixedVariants(
  shadowTip(
    'sc:spitze-a',
    { x: -2, y: 6 },
    2,
    3,
    6,
    [-3, 9],
    [0, 7],
    'Der Strahl von der Lampe (−2|6) über die Stabspitze (2|3) geht je 4 nach rechts und 3 nach unten. Nach zwei Schritten erreicht er den Boden bei (6|0).',
  ),
  shadowTip(
    'sc:spitze-b',
    { x: -4, y: 6 },
    0,
    4,
    8,
    [-5, 9],
    [0, 7],
    'Von (−4|6) über die Stabspitze (0|4) geht der Strahl je 4 nach rechts und 2 nach unten. Nach drei Schritten erreicht er den Boden bei (8|0).',
  ),
  shadowTip(
    'sc:spitze-c',
    { x: 0, y: 8 },
    1,
    6,
    4,
    [-2, 7],
    [0, 9],
    'Von (0|8) über die Stabspitze (1|6) geht der Strahl je 1 nach rechts und 2 nach unten. Nach vier Schritten erreicht er den Boden bei (4|0).',
  ),
  () =>
    tag(
      barChartTask({
        question:
          'Ein 40 cm hoher Stab wirft an einem Frühlingstag diese Schattenlängen: morgens 100 cm, vormittags 60 cm, mittags 40 cm, nachmittags 60 cm, abends 100 cm. Zeichne das Säulendiagramm.',
        categories: ['morgens', 'vormittags', 'mittags', 'nachmittags', 'abends'],
        data: [100, 60, 40, 60, 100],
        yMax: 100,
        step: 20,
        yLabel: 'Schatten in cm',
        solution: 'morgens 100, vormittags 60, mittags 40, nachmittags 60, abends 100 (cm)',
        explanation:
          'Mittags steht die Sonne am höchsten, der Schatten ist am kürzesten. Morgens und abends steht sie tief, der Schatten ist am längsten.',
        instruction: 'Ziehe jede Säule auf die richtige Höhe:',
      }),
      'sc:tagesverlauf',
      'Je höher die Sonne steht, desto kürzer ist der Schatten eines Gegenstands. Morgens und abends steht sie tief, daher sind die Schatten dann lang.',
    ),
  () =>
    tag(
      rulerMeasureTask({
        question:
          'Die Sonne steht 45° über dem Horizont. Ein senkrechter Stab ist in der Zeichnung 75 mm hoch. Zeichne die Länge seines Schattens auf dem waagerechten Boden.',
        mode: 'draw',
        lengthCm: 7.5,
        tolerance: 0.2,
        solution: '7,5 cm',
        explanation:
          'Bei einer Sonnenhöhe von 45° ist der Schatten genauso lang wie der Stab selbst, also 7,5 cm.',
        instruction: 'Ziehe den Endpunkt am Lineal auf die gesuchte Länge:',
      }),
      'sc:45grad',
      'Steht die Sonne genau 45° hoch, ist der Schatten so lang wie der Gegenstand. Steht sie höher, wird der Schatten kürzer als der Gegenstand, steht sie tiefer, länger.',
    ),
  val({
    key: 'sc:mitte',
    q: 'Eine Punktlampe, ein 6 cm hoher Pappturm und eine Wand: Der Turm steht genau in der Mitte zwischen Lampe und Wand. Wie hoch ist sein Schatten an der Wand?',
    value: 12,
    unit: 'cm',
    kind: 'integer',
    why: 'Die Wand ist doppelt so weit von der Lampe entfernt wie der Turm. Deshalb ist der Schatten doppelt so hoch: 2 · 6 cm = 12 cm.',
    know: 'Bei einer Punktlampe wächst die Schattengröße im gleichen Verhältnis wie der Abstand der Wand von der Lampe. Doppelter Abstand bedeutet doppelte Schattengröße.',
  }),
  val({
    key: 'sc:dreifach',
    q: 'Eine Punktlampe steht 20 cm vor einer Pappfigur, die 4 cm hoch ist. Die Wand ist 60 cm von der Lampe entfernt. Wie hoch wird der Schatten der Figur?',
    value: 12,
    unit: 'cm',
    kind: 'integer',
    why: 'Die Wand ist 60 : 20 = 3-mal so weit entfernt wie die Figur. Der Schatten ist daher 3 · 4 cm = 12 cm hoch.',
    know: 'Das Verhältnis aus Schattengröße und Gegenstandsgröße ist gleich dem Verhältnis der Abstände von der Lampe. So lässt sich die Schattengröße vorhersagen.',
  }),
  mc({
    key: 'sc:mittag-norden',
    q: 'In Dresden steht ein Mast senkrecht auf dem Boden. Um die Mittagszeit zeigt sein Schatten nach …',
    ok: 'Norden',
    wrong: ['Süden', 'Osten', 'Westen'],
    why: 'Mittags steht die Sonne bei uns im Süden. Der Schatten liegt auf der gegenüberliegenden Seite, also im Norden.',
    know: 'Der Schatten liegt immer auf der Seite, die der Sonne abgewandt ist. Auf der Nordhalbkugel steht die Sonne mittags im Süden, daher zeigt der Schatten zum Norden.',
  }),
  mc({
    key: 'sc:uhrzeigersinn',
    q: 'Auf einer Sonnenuhr in Sachsen wandert der Schattenstab-Schatten im Lauf des Tages …',
    ok: 'im Uhrzeigersinn von West über Nord nach Ost',
    wrong: [
      'gegen den Uhrzeigersinn von West über Süd nach Ost',
      'im Uhrzeigersinn von Ost über Süd nach West',
      'gar nicht, er bleibt an einer Stelle',
    ],
    why: 'Die Sonne wandert von Osten über Süden nach Westen. Der Schatten läuft entgegengesetzt, also von West über Nord nach Ost, und das ist der Uhrzeigersinn.',
    know: 'Die Sonne scheint am Himmel von Ost nach West zu wandern, weil sich die Erde dreht. Ihr Schatten bewegt sich dabei in die Gegenrichtung.',
  }),
  mc({
    key: 'sc:hand-wand',
    q: 'Du hältst deine Hand zwischen eine Lampe und die Wand und bewegst sie dicht an die Wand heran. Der Schatten der Hand …',
    ok: 'wird kleiner und schärfer',
    wrong: [
      'wird größer und unschärfer',
      'bleibt gleich groß, aber heller',
      'verschwindet ganz',
    ],
    why: 'Je näher der Gegenstand an der Wand ist, desto weniger wächst sein Schatten und desto weniger verschwimmt der Rand.',
    know: 'Der Schatten hat fast die Größe des Gegenstands, wenn dieser dicht an der Wand steht. Weit von der Wand entfernt ist der Schatten groß und sein Rand unscharf.',
  }),
  pairs({
    key: 'sc:schattenbilder',
    q: 'Welche Schattenform entsteht auf einer Wand, wenn das Licht aus weiter Entfernung kommt? Ordne zu.',
    pairs: [
      ['Münze, Licht fällt senkrecht auf die Fläche', 'Kreis'],
      ['Münze, Licht fällt von der Kante', 'schmaler Strich'],
      ['Würfel, Licht fällt senkrecht auf eine Fläche', 'Quadrat'],
      ['Kegel, Licht fällt senkrecht zu seiner Achse', 'Dreieck'],
    ],
    extra: ['Sechseck'],
    why: 'Der Schatten ist die Umrissform des Körpers, gesehen aus Richtung des Lichts.',
    know: 'Bei weit entfernten Lichtquellen gleicht die Schattenform dem Umriss des Gegenstands in Lichtrichtung. Je nach Blickwinkel kann derselbe Körper sehr unterschiedliche Schatten werfen.',
  }),
  ms({
    key: 'sc:kleiner',
    q: 'Wie kann man den Schatten eines Gegenstands auf einer Wand verkleinern? (mehrere möglich)',
    ok: [
      'Die Lampe weiter vom Gegenstand wegstellen.',
      'Den Gegenstand näher an die Wand rücken.',
    ],
    wrong: [
      'Die Wand weiter hinter den Gegenstand stellen.',
      'Die Lampe näher an den Gegenstand heranrücken.',
    ],
    why: 'Das Verhältnis „Abstand Lampe–Wand zu Abstand Lampe–Gegenstand“ muss kleiner werden: Lampe weg vom Gegenstand oder Gegenstand zur Wand.',
    know: 'Die Größe des Schattens hängt davon ab, wie weit die Wand und der Gegenstand von der Lampe entfernt sind. Verringert sich dieses Verhältnis, schrumpft der Schatten.',
  }),
  mc({
    key: 'sc:blauer-himmel',
    q: 'Draußen bei blauem Himmel ist ein Schatten nicht völlig schwarz. Woher kommt das Licht im Schatten?',
    ok: 'vom Himmelslicht und vom Licht, das die Umgebung zurückwirft',
    wrong: [
      'Die Sonne scheint durch den Gegenstand hindurch.',
      'Schatten leuchten schwach von selbst.',
      'Der Schatten wirft Licht zurück zur Sonne.',
    ],
    why: 'Neben dem direkten Sonnenlicht gibt es Streulicht vom Himmel und Licht von Wänden und Boden, das auch in den Schatten fällt.',
    know: 'Auch dort, wo kein direktes Sonnenlicht ankommt, erreicht gestreutes Licht den Boden. Deshalb wirken Schatten im Freien nicht tiefschwarz.',
  }),
  mc({
    key: 'sc:zwei-kinder',
    q: 'Zwei Kinder stehen nebeneinander in der Sonne. Anna ist größer als Ben. Wessen Schatten ist länger?',
    ok: 'Annas Schatten, weil sie größer ist',
    wrong: [
      'Bens Schatten, weil er näher am Boden ist',
      'beide gleich lang, weil die Sonne gleich hoch steht',
      'Das lässt sich nicht sagen, weil die Sonne beide in verschiedener Höhe trifft.',
    ],
    why: 'Die Sonne steht für beide gleich hoch. Ein größerer Gegenstand wirft dann einen längeren Schatten.',
    know: 'Bei gleicher Sonnenhöhe ist die Schattenlänge proportional zur Körpergröße. Mit dieser Regel schätzt man Höhen, etwa von Bäumen, aus Schattenlängen.',
  }),
)

// ─── 6. Kern- und Halbschatten (Ergänzung) ───────────────────────────────────

const edgePoints = (
  key: string,
  q: string,
  lamps: Array<{ x: number; y: number }>,
  plate: Array<{ x: number; y: number }>,
  want: Array<{ x: number; y: number }>,
  xRange: [number, number],
  yRange: [number, number],
  why: string,
  know: string,
): Build => {
  return () =>
    coordinateClickTask({
      question: q,
      x: want[0]!.x,
      y: want[0]!.y,
      points: want,
      xRange,
      yRange,
      solution: want.map((p) => `(${p.x}|${p.y})`).join(' und '),
      explanation: why,
      markers: [
        { x: lamps[0]!.x, y: lamps[0]!.y, label: 'Lampe A', color: '#f59e0b' },
        { x: lamps[1]!.x, y: lamps[1]!.y, label: 'Lampe B', color: '#f59e0b' },
        { x: plate[0]!.x, y: plate[0]!.y, color: '#475569' },
        { x: plate[1]!.x, y: plate[1]!.y, color: '#475569' },
      ],
      guide: { from: plate[0]!, to: plate[1]! },
      instruction: 'Tippe die beiden Randpunkte auf dem Boden:',
      fachwissen: { text: know },
      dedupeKey: `${KEY}:${key}`,
    })
}

const kernschattenNeu: Topic['generate'] = mixedVariants(
  edgePoints(
    'ks:kern-a',
    'Zwei Punktlampen (A und B) beleuchten ein waagerechtes Brett, dessen Enden markiert sind. Auf dem Boden (x-Achse) entsteht ein Kernschatten. Tippe die beiden Punkte, die den Kernschatten begrenzen.',
    [
      { x: -2, y: 6 },
      { x: 2, y: 6 },
    ],
    [
      { x: -2, y: 3 },
      { x: 2, y: 3 },
    ],
    [
      { x: -2, y: 0 },
      { x: 2, y: 0 },
    ],
    [-7, 7],
    [0, 7],
    'Die Randstrahlen laufen von den Lampen über die Brettkanten zum Boden. Lampe A liefert die Linie über (−2|3) nach (−2|0), Lampe B über (2|3) nach (2|0).',
    'Im Kernschatten sind beide Lampen vom Körper verdeckt. Seine Ränder liegen dort, wo die Randstrahlen der beiden Lampen den Boden treffen.',
  ),
  edgePoints(
    'ks:kern-b',
    'Zwei Punktlampen leuchten auf ein waagerechtes Brett mit markierten Enden. Auf dem Boden (x-Achse) entsteht ein Kernschatten. Tippe die beiden Punkte, die ihn begrenzen.',
    [
      { x: -1, y: 8 },
      { x: 1, y: 8 },
    ],
    [
      { x: -2, y: 4 },
      { x: 2, y: 4 },
    ],
    [
      { x: -3, y: 0 },
      { x: 3, y: 0 },
    ],
    [-6, 6],
    [0, 9],
    'Lampe A (−1|8) über die Brettkante (−2|4): je 1 nach links und 4 nach unten, nach zwei Schritten bei (−3|0). Entsprechend liefert Lampe B über (2|4) den Punkt (3|0).',
    'Die Randstrahlen werden mit einem Lineal durch Lampe und Brettkante gezeichnet und bis zum Boden verlängert. Dort, wo sich die Schatten beider Lampen überdecken, liegt der Kernschatten.',
  ),
  edgePoints(
    'ks:halb-c',
    'Zwei Punktlampen leuchten auf ein waagerechtes Brett mit markierten Enden. Neben dem Kernschatten entsteht auf dem Boden (x-Achse) beiderseits Halbschatten. Tippe die beiden äußeren Punkte, an denen der Halbschatten endet.',
    [
      { x: -1, y: 4 },
      { x: 1, y: 4 },
    ],
    [
      { x: -2, y: 2 },
      { x: 2, y: 2 },
    ],
    [
      { x: -5, y: 0 },
      { x: 5, y: 0 },
    ],
    [-6, 6],
    [0, 5],
    'Der Halbschatten endet dort, wo ein Randstrahl einer Lampe den Boden trifft: von Lampe A (−1|4) über die Kante (2|2) bis (5|0), von Lampe B über (−2|2) bis (−5|0).',
    'Der Halbschatten reicht so weit, wie wenigstens eine der beiden Lampen vom Körper verdeckt wird. Außerhalb von ihm erreicht das Licht beider Lampen den Boden.',
  ),
  classify({
    key: 'ks:zonen',
    q: 'Zwei Lampen, A und B, beleuchten einen Körper, hinter dem ein Schirm steht. Ordne die Beobachtung der Stelle auf dem Schirm zu.',
    slots: ['Kernschatten', 'Halbschatten', 'volle Helligkeit'],
    items: [
      ['Von hier sind beide Lampen nicht zu sehen.', 0],
      ['Von hier sieht man Lampe A, aber nicht Lampe B.', 1],
      ['Von hier sieht man Lampe B, aber nicht Lampe A.', 1],
      ['Von hier sind beide Lampen frei zu sehen.', 2],
    ],
    why: 'Wo beide Lampen verdeckt sind, ist Kernschatten. Wo nur eine Lampe verdeckt ist, herrscht Halbschatten. Wo beide zu sehen sind, ist es voll hell.',
    know: 'Der Schattentyp hängt davon ab, wie viele Lichtquellen von einer Stelle aus noch sichtbar sind. Keine sichtbar bedeutet Kernschatten, einige sichtbar Halbschatten.',
  }),
  pairs({
    key: 'ks:ursache-wirkung',
    q: 'Welche Wirkung hat die Lichtquelle auf den Schatten? Ordne zu.',
    cause: ['Lichtquelle', 'Schatten'],
    pairs: [
      ['sehr kleine Lampe', 'scharf begrenzter Schatten'],
      ['lange Leuchtstoffröhre', 'breiter Halbschatten mit weichem Rand'],
      ['Gegenstand dicht vor der Wand', 'schmaler Halbschatten, klare Umrisse'],
      ['mehrere Lampen aus verschiedenen Richtungen', 'mehrere Schatten, die sich teilweise überlagern'],
    ],
    extra: ['kein Schatten'],
    why: 'Eine ausgedehnte Lichtquelle erzeugt einen Halbschatten, weil von verschiedenen Punkten der Quelle unterschiedlich viel Licht hinter den Körper gelangt.',
    know: 'Eine ausgedehnte Lichtquelle verhält sich wie viele nebeneinanderliegende Punktlampen, deshalb entsteht neben dem Kernschatten ein Halbschatten. Eine sehr kleine Lampe erzeugt nur einen scharfen Schatten.',
  }),
  mc({
    key: 'ks:op',
    q: 'Warum hat eine Operationsleuchte viele Lampen, die aus verschiedenen Richtungen leuchten?',
    ok: 'Damit die Hände der Ärzte keinen tiefen Kernschatten auf das Operationsfeld werfen.',
    wrong: [
      'Damit das Licht möglichst viel Wärme erzeugt.',
      'Damit die Lampen länger halten, weil sich die Belastung verteilt.',
      'Damit sich die Schatten zu einem einzigen Schatten vereinigen.',
    ],
    why: 'Deckt eine Hand eine Lampe ab, leuchten die anderen weiter. Das Feld bleibt hell, höchstens ein schwacher Halbschatten entsteht.',
    know: 'Mehrere Lampen aus verschiedenen Richtungen füllen Schatten gegenseitig auf. Ein Kernschatten kann nur dort entstehen, wo alle Lampen verdeckt sind.',
  }),
  mc({
    key: 'ks:flutlicht',
    q: 'Im Fußballstadion mit vier Flutlichtmasten wirft ein Spieler mehrere Schatten gleichzeitig. Warum?',
    ok: 'Jeder Mast ist eine eigene Lichtquelle und erzeugt einen eigenen Schatten.',
    wrong: [
      'Das Licht der Masten wird am Rasen zurückgeworfen und erzeugt dort weitere Schatten.',
      'Die Masten werfen Licht von unten gegen den Spieler.',
      'Der Spieler bewegt sich so schnell, dass sein Schatten mehrfach erscheint.',
    ],
    why: 'Jede Lampe wirft den Schatten in die ihr abgewandte Richtung. Die Schatten liegen deshalb in verschiedene Richtungen.',
    know: 'Mehrere Lichtquellen erzeugen mehrere Schatten, die sich teilweise überlagern. Die Überlagerung beider Schatten ist besonders dunkel.',
  }),
  mc({
    key: 'ks:softbox',
    q: 'Fotografen nutzen große, mattweiße Leuchtflächen („Softboxen“), um Menschen zu fotografieren. Wie wirken die Schatten im Gesicht?',
    ok: 'weich mit breitem Halbschatten und verlaufenden Rändern',
    wrong: [
      'hart und scharf wie bei einer Punktlampe',
      'gar nicht vorhanden, weil Licht durch alles geht',
      'ausschließlich als tiefschwarzer Kernschatten',
    ],
    why: 'Eine große Leuchtfläche ist wie viele Lampen nebeneinander. Das ergibt einen breiten Halbschatten und weiche Übergänge.',
    know: 'Je größer die Lichtquelle im Vergleich zum Gegenstand, desto breiter ist der Halbschatten. Fotografen nutzen das, um Gesichter weicher und freundlicher zu zeigen.',
  }),
  mc({
    key: 'ks:pfahl',
    q: 'Der Schatten eines Pfahls in der Sonne ist am Fuß scharf, am Ende aber unscharf. Warum?',
    ok: 'Die Sonne ist keine Punktlampe, der Halbschatten wird mit dem Abstand zum Pfahl breiter.',
    wrong: [
      'Der Pfahl ist oben dünner und wirft deshalb einen weicheren Schatten.',
      'Der Boden wirft Licht von unten gegen den Schatten.',
      'Das Licht wird mit der Entfernung schwächer und verblasst am Rand.',
    ],
    why: 'Die Sonne hat eine merkbare Ausdehnung am Himmel. Je weiter ein Schattenpunkt vom Pfahl entfernt ist, desto größer ist dort der Halbschatten.',
    know: 'Die Sonne ist eine ausgedehnte Lichtquelle, sie scheint am Himmel als Scheibe. Deshalb sind Schattenränder umso unschärfer, je weiter der Schatten vom Gegenstand entfernt ist.',
  }),
  mc({
    key: 'ks:abstand-lampen',
    q: 'Zwei punktförmige Lampen leuchten auf einen Körper, Körper und Schirm bleiben fest. Die Lampen werden weiter voneinander weggerückt. Was ändert sich?',
    ok: 'Der Kernschatten wird schmaler, der Halbschatten breiter.',
    wrong: [
      'Der Kernschatten wird breiter, der Halbschatten schmaler.',
      'Beide Schattenarten bleiben unverändert.',
      'Beide Schatten verschwinden.',
    ],
    why: 'Die Schatten beider Lampen verschieben sich stärker gegeneinander. Der überdeckte Teil (Kernschatten) wird kleiner, die Randstreifen (Halbschatten) größer.',
    know: 'Der Kernschatten ist der Bereich, in dem sich die Schatten beider Lampen überlagern. Verschieben sich die Lampen auseinander, überlagern sie sich weniger.',
  }),
  ms({
    key: 'ks:schaerfer',
    q: 'Was macht den Rand eines Schattens schärfer? (mehrere möglich)',
    ok: [
      'eine kleinere Lichtquelle verwenden',
      'den Gegenstand dichter an den Schirm rücken',
      'eine weiter entfernte Lichtquelle verwenden',
    ],
    wrong: ['eine zweite Lampe daneben stellen', 'eine größere Leuchtfläche verwenden'],
    why: 'Kleine, weit entfernte Quellen verhalten sich wie Punktlampen. Ein dichter Schirm lässt dem Halbschatten kaum Raum.',
    know: 'Die Breite des Halbschattens wächst mit der Größe der Lichtquelle und dem Abstand zwischen Gegenstand und Schirm. Wer scharfe Schatten will, verkleinert beides.',
  }),
  val({
    key: 'ks:drei-lampen',
    q: 'Drei kleine Lampen leuchten aus verschiedenen Richtungen auf einen Gegenstand, der Schirm steht weit entfernt. Wie viele einzelne Schatten sind zu sehen?',
    value: 3,
    unit: 'Schatten',
    kind: 'integer',
    why: 'Jede der drei Lampen wirft einen eigenen Schatten, der Schirm steht weit entfernt, daher sind die Schatten voneinander getrennt.',
    know: 'Jede Punktlampe erzeugt für sich einen eigenen Schatten. Nur wenn der Schirm nah ist, überlagern sich die Schatten.',
  }),
)

// ─── 7. Lampenposition einstellen (Ergänzung) ────────────────────────────────

const lampSpot = (
  key: string,
  tip: { x: number; y: number },
  stickX: number,
  h: number,
  lamp: { x: number; y: number },
  xRange: [number, number],
  yRange: [number, number],
  why: string,
): Build => {
  return () =>
    coordinateClickTask({
      question: `Ein senkrechter Stab (${h} Einheiten hoch) wirft einen Schatten, dessen Ende bei (${tip.x}|0) liegt. Die Punktlampe soll in der Höhe y = ${lamp.y} stehen. Tippe ihren Platz.`,
      x: lamp.x,
      y: lamp.y,
      xRange,
      yRange,
      solution: `(${lamp.x}|${lamp.y})`,
      explanation: why,
      markers: [
        { x: tip.x, y: 0, label: 'Schattenende', color: '#475569' },
        { x: stickX, y: h, label: 'Stabspitze', color: '#475569' },
      ],
      guide: { from: { x: stickX, y: 0 }, to: { x: stickX, y: h } },
      solutionRay: { from: lamp, to: { x: tip.x, y: 0 } },
      instruction: 'Tippe die Stelle, an der die Lampe stehen muss:',
      fachwissen: {
        text: 'Das Licht läuft von der Lampe geradlinig über die Stabspitze bis zum Ende des Schattens. Die Lampe liegt deshalb auf der Verlängerung der Linie vom Schattenende durch die Stabspitze.',
      },
      dedupeKey: `${KEY}:${key}`,
    })
}

const lampenpositionNeu: Topic['generate'] = mixedVariants(
  lampSpot(
    'lp:spot-a',
    { x: 4, y: 0 },
    2,
    3,
    { x: 0, y: 6 },
    [-2, 6],
    [0, 7],
    'Vom Schattenende (4|0) zur Stabspitze (2|3) geht es 2 nach links und 3 nach oben. Nach einem weiteren Schritt dieser Art liegt die Lampe bei (0|6).',
  ),
  lampSpot(
    'lp:spot-b',
    { x: 6, y: 0 },
    3,
    4,
    { x: 0, y: 8 },
    [-2, 7],
    [0, 9],
    'Vom Schattenende (6|0) zur Stabspitze (3|4) geht es 3 nach links und 4 nach oben. Noch ein Schritt weiter liegt die Lampe bei (0|8).',
  ),
  lampSpot(
    'lp:spot-c',
    { x: 3, y: 0 },
    1,
    3,
    { x: -1, y: 6 },
    [-3, 5],
    [0, 7],
    'Vom Schattenende (3|0) zur Stabspitze (1|3) geht es 2 nach links und 3 nach oben. Noch ein Schritt weiter liegt die Lampe bei (−1|6).',
  ),
  () =>
    tag(
      rulerMeasureTask({
        question:
          'Eine Punktlampe steht 9,0 cm von einer Wand entfernt. Ein kleiner Gegenstand soll an der Wand einen doppelt so großen Schatten werfen, wie er selbst ist. Zeichne den Abstand zwischen Lampe und Gegenstand.',
        mode: 'draw',
        lengthCm: 4.5,
        tolerance: 0.2,
        solution: '4,5 cm',
        explanation:
          'Der Schatten ist doppelt so groß, wenn die Wand doppelt so weit von der Lampe entfernt ist wie der Gegenstand. Der Gegenstand steht also bei 9,0 cm : 2 = 4,5 cm.',
        instruction: 'Ziehe den Endpunkt am Lineal auf die gesuchte Länge:',
      }),
      'lp:doppelt',
      'Bei einer Punktlampe verhält sich die Schattengröße zur Gegenstandsgröße wie der Abstand Lampe–Wand zum Abstand Lampe–Gegenstand. Soll der Schatten doppelt so groß sein, muss der Gegenstand in der Mitte zwischen Lampe und Wand stehen.',
    ),
  () =>
    tag(
      rulerMeasureTask({
        question:
          'Eine Punktlampe steht 12,0 cm von einer Wand entfernt. Ein Pappstern soll an der Wand einen dreimal so großen Schatten werfen, wie er selbst ist. Zeichne den Abstand zwischen Lampe und Stern.',
        mode: 'draw',
        lengthCm: 4,
        tolerance: 0.2,
        solution: '4,0 cm',
        explanation:
          'Der Schatten ist dreimal so groß, wenn die Wand dreimal so weit von der Lampe entfernt ist wie der Stern. Der Stern steht bei 12,0 cm : 3 = 4,0 cm.',
        instruction: 'Ziehe den Endpunkt am Lineal auf die gesuchte Länge:',
      }),
      'lp:dreifach',
      'Der Vergrößerungsfaktor des Schattens ist der Quotient aus Abstand Lampe–Wand und Abstand Lampe–Gegenstand. Für den Faktor 3 steht der Gegenstand ein Drittel des Weges von der Lampe zur Wand entfernt.',
    ),
  val({
    key: 'lp:wandabstand',
    q: 'Eine Punktlampe steht 25 cm vor einem 4 cm hohen Pappturm. Sein Schatten an der Wand ist 12 cm hoch. Wie weit ist die Wand vom Turm entfernt?',
    value: 50,
    unit: 'cm',
    kind: 'integer',
    why: 'Der Schatten ist 12 : 4 = 3-mal so hoch wie der Turm. Die Wand ist daher 3 · 25 cm = 75 cm von der Lampe entfernt, vom Turm also 75 cm − 25 cm = 50 cm.',
    know: 'Der Schatten wird so oft größer wie der Abstand der Wand von der Lampe größer ist als der des Gegenstands. Zieht man den Abstand Lampe–Gegenstand ab, bleibt der Abstand zwischen Gegenstand und Wand.',
  }),
  pairs({
    key: 'lp:hoehe',
    q: 'Welche Lampenposition passt zu welchem Schatten auf dem Tisch? Ordne zu.',
    cause: ['Lampenposition', 'Schatten'],
    pairs: [
      ['Lampe tief und weit vom Gegenstand', 'langer Schatten'],
      ['Lampe hoch über dem Gegenstand', 'kurzer Schatten'],
      ['Lampe senkrecht über dem Gegenstand', 'Schatten fast nur direkt darunter'],
    ],
    extra: ['kein Schatten auf dem Tisch möglich'],
    why: 'Je flacher das Licht auf den Tisch fällt, desto länger wird der Schatten. Fällt es senkrecht von oben, bleibt der Schatten unter dem Gegenstand.',
    know: 'Die Schattenlänge hängt vom Winkel ab, unter dem das Licht einfällt. Flaches Licht erzeugt lange, steiles Licht kurze Schatten.',
  }),
  ms({
    key: 'lp:verlaengern',
    q: 'Wie lässt sich der Schatten eines Bleistifts auf dem Tisch verlängern? (mehrere möglich)',
    ok: ['Die Lampe tiefer stellen.', 'Die Lampe seitlich weiter vom Bleistift entfernen.'],
    wrong: ['Die Lampe höher stellen.', 'Die Lampe seitlich näher an den Bleistift heranschieben.'],
    why: 'Der Schatten wird länger, wenn das Licht flacher auf den Tisch fällt. Das erreicht man mit tieferer Lampe oder größerem seitlichem Abstand.',
    know: 'Flacheres Licht verlängert Schatten. Das erkennt man auch an der tiefstehenden Sonne am Morgen und am Abend.',
  }),
  mc({
    key: 'lp:kreis',
    q: 'Du führst eine Taschenlampe langsam auf einem Kreis um einen Pfahl auf dem Tisch. Wie bewegt sich der Schatten?',
    ok: 'Er liegt immer auf der Seite gegenüber der Lampe und wandert mit ihr um den Pfahl.',
    wrong: [
      'Er bleibt an derselben Stelle.',
      'Er wandert in derselben Richtung wie die Lampe, auf ihrer Seite.',
      'Er verschwindet, sobald die Lampe die Seite wechselt.',
    ],
    why: 'Der Schatten liegt stets auf der Seite des Pfahls, die von der Lampe abgewandt ist.',
    know: 'Lampe, Gegenstand und Schatten liegen auf einer Geraden, der Gegenstand steht dazwischen. Bewegt sich die Lampe, wandert der Schatten daher auf der Gegenseite mit.',
  }),
  mc({
    key: 'lp:abend',
    q: 'Am Abend steht die Sonne tief im Westen. Der Schatten eines Hauses fällt dann vor allem nach …',
    ok: 'Osten',
    wrong: ['Westen', 'Süden', 'Norden'],
    why: 'Der Schatten liegt gegenüber der Sonne. Steht sie im Westen, zeigt er nach Osten, und weil sie tief steht, ist er lang.',
    know: 'Die Richtung des Schattens ist stets der Richtung zur Sonne entgegengesetzt. Dass die Sonne abends tief steht, macht den Schatten besonders lang.',
  }),
  mc({
    key: 'lp:laterne',
    q: 'Du gehst abends auf eine Straßenlaterne zu. Dein Schatten, der hinter dir liegt, wird …',
    ok: 'kürzer',
    wrong: ['länger', 'breiter bei gleicher Länge', 'gar nicht kürzer oder länger'],
    why: 'Je näher du der Lampe kommst, desto steiler fällt das Licht auf dich und desto kürzer wird dein Schatten.',
    know: 'Bei einer nahen Lampe wächst der Schatten mit dem Abstand zu ihr. Entfernst du dich, wird er länger, nähert du dich, schrumpft er.',
  }),
  mc({
    key: 'lp:winter',
    q: 'Warum sind Schatten mittags im Winter länger als mittags im Sommer?',
    ok: 'Die Sonne steht im Winter mittags niedriger am Himmel.',
    wrong: [
      'Im Winter ist die Sonne weiter von der Erde entfernt und wirft größere Schatten.',
      'Im Winter sind die Gegenstände größer.',
      'Im Sommer ist die Sonne kleiner.',
    ],
    why: 'Eine tiefer stehende Sonne bedeutet flacheres Licht und damit längere Schatten.',
    know: 'Die Sonnenhöhe ändert sich im Jahreslauf, weil die Erdachse geneigt ist. Im Winter steht die Sonne mittags tiefer als im Sommer.',
  }),
)

// ─── 8. Lichtstrahl tippen (Ergänzung) ───────────────────────────────────────

const backRay = (
  key: string,
  a: { x: number; y: number },
  b: { x: number; y: number },
  lamp: { x: number; y: number },
  xRange: [number, number],
  yRange: [number, number],
  why: string,
): Build => {
  return () =>
    coordinateClickTask({
      question:
        'Ein Lichtstrahl geht nacheinander durch zwei Löcher von Blenden (markiert). Die Lampe sitzt auf der senkrechten Achse bei x = 0 und der Strahl verläuft geradlinig. Tippe den Ort der Lampe.',
      x: lamp.x,
      y: lamp.y,
      xRange,
      yRange,
      solution: `(${lamp.x}|${lamp.y})`,
      explanation: why,
      markers: [
        { x: a.x, y: a.y, label: 'Loch 1', color: '#475569' },
        { x: b.x, y: b.y, label: 'Loch 2', color: '#475569' },
      ],
      solutionRay: { from: lamp, to: b },
      instruction: 'Tippe den Platz der Lampe:',
      fachwissen: {
        text: 'Licht läuft geradlinig, deshalb liegen Lampe und beide Löcher auf einer Geraden. Verlängert man die Verbindungslinie der Löcher rückwärts, findet man die Lampe.',
      },
      dedupeKey: `${KEY}:${key}`,
    })
}

const lichtstrahlNeu: Topic['generate'] = mixedVariants(
  backRay(
    'ls:rueckwaerts-a',
    { x: 2, y: 2 },
    { x: 4, y: 3 },
    { x: 0, y: 1 },
    [0, 6],
    [0, 6],
    'Von Loch 1 (2|2) zu Loch 2 (4|3) geht es 2 nach rechts und 1 nach oben. Rückwärts von (2|2) aus 2 nach links und 1 nach unten erreicht man die Lampe bei (0|1).',
  ),
  backRay(
    'ls:rueckwaerts-b',
    { x: 3, y: 1 },
    { x: 6, y: 2 },
    { x: 0, y: 0 },
    [0, 7],
    [0, 4],
    'Von Loch 1 (3|1) zu Loch 2 (6|2) geht es 3 nach rechts und 1 nach oben. Rückwärts von (3|1) aus 3 nach links und 1 nach unten ergibt die Lampe bei (0|0).',
  ),
  backRay(
    'ls:rueckwaerts-c',
    { x: 2, y: 5 },
    { x: 4, y: 4 },
    { x: 0, y: 6 },
    [0, 6],
    [0, 7],
    'Von Loch 1 (2|5) zu Loch 2 (4|4) geht es 2 nach rechts und 1 nach unten. Rückwärts von (2|5) aus 2 nach links und 1 nach oben ergibt die Lampe bei (0|6).',
  ),
  pairs({
    key: 'ls:buendel',
    q: 'Welche Art von Lichtbündel passt zum Beispiel? Ordne zu.',
    pairs: [
      ['paralleles Lichtbündel', 'Sonnenlicht, das auf die Erde trifft'],
      ['auseinanderlaufendes Lichtbündel', 'Licht einer Taschenlampe ohne Linse'],
      ['zusammenlaufendes Lichtbündel', 'Licht hinter einer Lupe in Richtung Brennpunkt'],
      ['einzelner Lichtstrahl', 'idealisiertes Modell für einen Laserstrahl'],
    ],
    extra: ['Licht, das hinter einem Hindernis verschwindet'],
    why: 'Die Sonne ist so weit entfernt, dass ihre Strahlen praktisch parallel ankommen. Eine Taschenlampe streut auseinander, eine Lupe bündelt zusammen.',
    know: 'Ein Lichtbündel besteht aus vielen Lichtstrahlen. Je nach Verlauf unterscheidet man paralleles, auseinanderlaufendes und zusammenlaufendes Bündel.',
  }),
  mc({
    key: 'ls:idealisierung',
    q: 'Warum zeichnet man Licht als dünne Linie, obwohl echtes Licht immer eine gewisse Breite hat?',
    ok: 'Das Modell zeigt nur die Richtung des Lichts, die Breite ist dafür unwichtig.',
    wrong: [
      'Echtes Licht ist wirklich unendlich dünn.',
      'Breite Lichtbündel kann man nicht zeichnen.',
      'Jedes Lichtteilchen fliegt genau auf einer Linie und hat deshalb keine Breite.',
    ],
    why: 'Ein Lichtstrahl ist ein Modell, das den Weg des Lichts vereinfacht darstellt. So lassen sich Richtungen und Winkel leicht untersuchen.',
    know: 'Modelle lassen unwichtige Eigenschaften weg, um das Wesentliche zu zeigen. Beim Lichtstrahl ist das wesentliche die Ausbreitungsrichtung.',
  }),
  mc({
    key: 'ls:absorption',
    q: 'Ein Lichtbündel trifft auf eine matte, tiefschwarze Fläche. Was geschieht mit dem Licht überwiegend?',
    ok: 'Es wird von der Fläche verschluckt und in Wärme umgewandelt.',
    wrong: [
      'Es wird wie an einem Spiegel zurückgeworfen.',
      'Es geht ungehindert hindurch.',
      'Es bleibt an der Fläche stehen und leuchtet weiter.',
    ],
    why: 'Schwarze Flächen werfen kaum Licht zurück, sondern nehmen es auf. Deshalb werden sie in der Sonne so heiß.',
    know: 'Trifft Licht auf einen Körper, kann es zurückgeworfen, durchgelassen oder aufgenommen werden. Dunkle, matte Flächen nehmen den größten Teil auf und erwärmen sich dabei.',
  }),
  mc({
    key: 'ls:kerze',
    q: 'Wie viele Lichtstrahlen gehen im Modell von einer Kerzenflamme aus?',
    ok: 'Unzählig viele, von jedem Punkt der Flamme in alle Richtungen.',
    wrong: [
      'Genau einer in Blickrichtung des Betrachters.',
      'Zwei, einer nach links und einer nach rechts.',
      'Nur so viele, wie Personen die Flamme ansehen.',
    ],
    why: 'Jeder Punkt der Flamme sendet Licht in alle Richtungen aus. Wer die Flamme sieht, bekommt einen kleinen Teil davon ins Auge.',
    know: 'Eine Lichtquelle sendet nicht gezielt zu einzelnen Beobachtern, sondern in alle Richtungen. Zeichnet man Strahlen, wählt man nur einige davon aus.',
  }),
  mc({
    key: 'ls:zeichnen',
    q: 'Wie zeichnest du einen Lichtstrahl in einer Skizze richtig?',
    ok: 'Als gerade Linie mit dem Lineal und einer Pfeilspitze in Ausbreitungsrichtung',
    wrong: [
      'Als Wellenlinie ohne Pfeilspitze',
      'Als Kreisbogen um die Lichtquelle',
      'Als gestrichelte Linie mit Pfeilspitze zur Lichtquelle',
    ],
    why: 'Licht läuft geradlinig, daher zeichnet man den Strahl mit dem Lineal. Der Pfeil zeigt, in welche Richtung das Licht läuft.',
    know: 'In Skizzen zeigt die Pfeilspitze am Lichtstrahl in die Richtung, in die das Licht läuft. Der Pfeil zeigt von der Lichtquelle weg.',
  }),
  mc({
    key: 'ls:spalt',
    q: 'Ein Lichtbündel wird durch einen immer schmaleren Spalt begrenzt. Was gilt im Modell?',
    ok: 'Das Bündel nähert sich einem einzelnen Lichtstrahl.',
    wrong: [
      'Das Licht wird immer breiter.',
      'Der Strahl verlässt die Gerade.',
      'Der Spalt macht das Licht farbig.',
    ],
    why: 'Je schmaler der Spalt, desto weniger breit ist das Bündel. Im Grenzfall bleibt nur eine Richtung, der Lichtstrahl.',
    know: 'Der Lichtstrahl ist als Grenzfall eines unendlich schmalen Lichtbündels gedacht. Mit Spalten und Lochblenden kann man ihn näherungsweise im Experiment erzeugen.',
  }),
  ms({
    key: 'ls:merkmale',
    q: 'Welche Aussagen zum Lichtstrahl im Modell stimmen? (mehrere möglich)',
    ok: [
      'Er hat eine Richtung.',
      'Er ist unendlich dünn gedacht.',
      'Er verläuft in gleichmäßigem Stoff geradlinig.',
    ],
    wrong: ['Er braucht Staub, um zu existieren.', 'Er wird mit der Entfernung immer krummer.'],
    why: 'Der Lichtstrahl ist ein Modell mit Richtung, ohne Breite, der geradeaus läuft.',
    know: 'Im Strahlenmodell denkt man sich das Licht als dünne Linien mit Pfeil. Dieses Modell erklärt Schatten, Spiegelung und vieles mehr.',
  }),
  () =>
    tag(
      angleProtractorTask({
        question:
          'Der Lichtkegel einer Taschenlampe wird durch zwei Randstrahlen begrenzt. Das Geodreieck zeigt den Winkel zwischen diesen Randstrahlen. Miss den Öffnungswinkel des Lichtkegels.',
        mode: 'measure',
        angle: 36,
        tolerance: 2,
        solution: '36°',
        explanation: 'Zwischen den beiden Randstrahlen liest man am Geodreieck 36° ab.',
      }),
      'ls:oeffnung',
      'Der Öffnungswinkel beschreibt, wie stark ein Lichtbündel auseinanderläuft. Ein kleiner Winkel ergibt einen engen, ein großer einen weiten Lichtkegel.',
    ),
  () =>
    tag(
      angleProtractorTask({
        question:
          'Die Randstrahlen eines Lichtkegels liegen auf beiden Seiten jeweils 15° neben der Mittelachse. Stelle den Öffnungswinkel zwischen den beiden Randstrahlen ein.',
        mode: 'draw',
        angle: 30,
        tolerance: 2,
        solution: '30°',
        explanation: 'Beide Seiten zusammen ergeben 15° + 15° = 30° Öffnungswinkel.',
      }),
      'ls:oeffnung-zeichnen',
      'Der gesamte Öffnungswinkel eines symmetrischen Lichtkegels ist doppelt so groß wie der Winkel zwischen einem Randstrahl und der Mittelachse. Man misst ihn zwischen den beiden äußeren Randstrahlen.',
    ),
)

// ─── 9. Spiegelung am ebenen Spiegel (Ergänzung) ─────────────────────────────

const mirrorImage = (
  key: string,
  obj: { x: number; y: number },
  img: { x: number; y: number },
  mirror: { from: { x: number; y: number }; to: { x: number; y: number } },
  mirrorText: string,
  xRange: [number, number],
  yRange: [number, number],
  why: string,
): Build => {
  return () =>
    coordinateClickTask({
      question: `Ein Gegenstand steht vor einem ebenen Spiegel (${mirrorText}). Tippe die Stelle, an der sein Spiegelbild zu sehen ist.`,
      x: img.x,
      y: img.y,
      xRange,
      yRange,
      solution: `(${img.x}|${img.y})`,
      explanation: why,
      markers: [{ x: obj.x, y: obj.y, label: 'Gegenstand', color: '#f59e0b' }],
      guide: mirror,
      instruction: 'Tippe den Ort des Spiegelbilds:',
      fachwissen: {
        text: 'Das Spiegelbild liegt so weit hinter dem Spiegel, wie der Gegenstand davor steht. Die Verbindungslinie von Gegenstand und Bild steht senkrecht auf dem Spiegel.',
      },
      dedupeKey: `${KEY}:${key}`,
    })
}

const spiegelNeu: Topic['generate'] = mixedVariants(
  mirrorImage(
    'sp:bild-b',
    { x: 2, y: 3 },
    { x: 2, y: -3 },
    { from: { x: -4, y: 0 }, to: { x: 5, y: 0 } },
    'die waagerechte Linie bei y = 0',
    [-4, 5],
    [-5, 5],
    'Der Gegenstand ist 3 Einheiten über dem Spiegel (y = 0). Das Bild liegt 3 Einheiten darunter: (2|−3).',
  ),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Eine Kerze (Pfeil) steht 3 cm vor einem ebenen Spiegel (1 Kästchen = 1 cm). Markiere, wo das Spiegelbild der Kerzenspitze zu sehen ist.',
        element: 'planeMirror',
        mode: 'image',
        objectDistance: 3,
        objectHeight: 2,
        solution: 'Das Bild liegt 3 Kästchen hinter dem Spiegel, auf gleicher Höhe wie die Spitze.',
        explanation:
          'Das Spiegelbild liegt so weit hinter dem Spiegel, wie der Gegenstand davor steht: 3 Kästchen. Die Höhe über der Achse bleibt gleich.',
      }),
      'sp:bildpunkt-kerze',
      'Das Spiegelbild liegt so weit hinter dem Spiegel, wie der Gegenstand davor steht. Die Verbindungslinie von Gegenstand und Bild steht senkrecht auf dem Spiegel.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Ein Stift (Pfeil) steht 5 cm vor einem ebenen Spiegel und ist 1 cm hoch (1 Kästchen = 1 cm). Wo erscheint die Spitze seines Spiegelbilds?',
        element: 'planeMirror',
        mode: 'image',
        objectDistance: 5,
        objectHeight: 1,
        solution: 'Das Bild liegt 5 Kästchen hinter dem Spiegel, 1 Kästchen über der Achse.',
        explanation:
          'Der Abstand zum Spiegel ist 5 Kästchen, also liegt das Bild 5 Kästchen hinter dem Spiegel. Es ist genauso hoch wie der Stift.',
      }),
      'sp:bildpunkt-stift',
      'Gegenstand und Bild liegen symmetrisch zum Spiegel. Gleiche Höhe über der Achse, gleicher Abstand zur Spiegelfläche.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Ein Lichtstrahl geht von der Pfeilspitze zum markierten Punkt in der Mitte des Spiegels. Das Einfallslot ist eingezeichnet. Vervollständige den reflektierten Strahl.',
        element: 'planeMirror',
        mode: 'construct',
        objectDistance: 3,
        objectHeight: 2,
        rays: ['reflection'],
        hits: [0],
        showNormal: true,
        solution: 'Der reflektierte Strahl verläuft spiegelbildlich zum einfallenden Strahl, mit gleichem Winkel zum Lot.',
        explanation:
          'Der einfallende Strahl kommt von oben links. Der reflektierte Strahl hat zum Lot denselben Winkel und läuft deshalb nach unten links vom Spiegel weg.',
      }),
      'sp:reflexion-mitte',
      'Beim Reflexionsgesetz sind Einfallswinkel und Reflexionswinkel gleich groß, beide werden vom Lot aus gemessen. Einfallender Strahl, Lot und reflektierter Strahl liegen in einer Ebene.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Zwei Lichtstrahlen gehen von der Pfeilspitze zum Spiegel und treffen ihn an den markierten Punkten. Die Einfallslote sind eingezeichnet. Vervollständige beide reflektierten Strahlen.',
        element: 'planeMirror',
        mode: 'construct',
        objectDistance: 4,
        objectHeight: 2,
        rays: ['reflection', 'reflection'],
        hits: [0, -2],
        showNormal: true,
        solution: 'Beide Strahlen werden so reflektiert, dass Einfalls- und Reflexionswinkel zum Lot gleich sind.',
        explanation:
          'An jedem Auftreffpunkt wird der Strahl am Lot gespiegelt. Der Strahl, der tiefer auftrifft, läuft nach der Reflexion steiler nach unten.',
      }),
      'sp:reflexion-zwei',
      'Jeder Lichtstrahl wird für sich nach dem Reflexionsgesetz zurückgeworfen. Verlängert man die reflektierten Strahlen rückwärts, schneiden sie sich im Bild hinter dem Spiegel.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Eine Lampe (Pfeilspitze) leuchtet auf einen ebenen Spiegel. Der Strahl trifft den Spiegel im markierten Punkt oberhalb der Achse. Vervollständige den reflektierten Strahl.',
        element: 'planeMirror',
        mode: 'construct',
        objectDistance: 2,
        objectHeight: 3,
        rays: ['reflection'],
        hits: [1],
        showNormal: true,
        solution: 'Der reflektierte Strahl läuft nach links unten vom Spiegel weg, mit gleichem Winkel zum Lot.',
        explanation:
          'Der einfallende Strahl fällt von links oben schräg nach unten auf den Spiegel, ungefähr unter 45° zum Lot. Der reflektierte Strahl hat zum Lot denselben Winkel, liegt aber auf der anderen Seite des Lots und läuft nach links unten vom Spiegel weg.',
      }),
      'sp:reflexion-steil',
      'Der Einfallswinkel wird immer zwischen einfallendem Strahl und Lot gemessen, nicht zur Spiegelfläche. Der Reflexionswinkel ist genauso groß, aber auf der anderen Seite des Lots.',
    ),
  val({
    key: 'sp:abstand',
    q: 'Du stehst 1,5 m vor einem großen ebenen Spiegel. Wie weit bist du von deinem Spiegelbild entfernt?',
    value: 3,
    unit: 'm',
    kind: 'decimal',
    why: 'Das Spiegelbild liegt 1,5 m hinter dem Spiegel. Von dir bis zum Bild sind es 1,5 m + 1,5 m = 3 m.',
    know: 'Das Spiegelbild scheint genauso weit hinter dem Spiegel zu liegen, wie der Gegenstand davor steht. Der Abstand zum Bild ist deshalb doppelt so groß wie der Abstand zum Spiegel.',
  }),
  val({
    key: 'sp:ganzkoerper',
    q: 'Wie hoch muss ein an der Wand hängender Spiegel mindestens sein, damit sich ein 1,70 m großer Mensch darin ganz sehen kann?',
    value: 85,
    unit: 'cm',
    kind: 'integer',
    why: 'Der Spiegel muss nur halb so hoch sein wie die Person: 170 cm : 2 = 85 cm, wenn er in der richtigen Höhe hängt.',
    know: 'Von den Augen reicht ein Strahl zum Kopf und einer zum Fuß, beide treffen den Spiegel genau in der Mitte der jeweiligen Strecke. Unabhängig vom Abstand zum Spiegel genügt daher die halbe Körpergröße.',
  }),
  val({
    key: 'sp:winkel-halb',
    q: 'Der einfallende und der reflektierte Lichtstrahl bilden einen Winkel von 70°. Wie groß ist der Einfallswinkel (zum Lot)?',
    value: 35,
    unit: '°',
    kind: 'integer',
    why: 'Der Winkel zwischen den beiden Strahlen besteht aus Einfalls- und Ausfallswinkel. Beide sind gleich, also 70° : 2 = 35°.',
    know: 'Einfallswinkel und Ausfallswinkel sind beide vom Lot aus gemessen und gleich groß. Der gesamte Winkel zwischen einfallendem und reflektiertem Strahl ist daher doppelt so groß wie der Einfallswinkel.',
  }),
  val({
    key: 'sp:drehen',
    q: 'Ein Spiegel wird um 10° gedreht, der einfallende Lichtstrahl bleibt unverändert. Um wie viel Grad dreht sich der reflektierte Strahl?',
    value: 20,
    unit: '°',
    kind: 'integer',
    why: 'Dreht man den Spiegel um 10°, ändert sich das Lot ebenfalls um 10°. Einfalls- und Ausfallswinkel ändern sich um je 10°, der reflektierte Strahl dreht sich also um 20°.',
    know: 'Dreht man den Spiegel um einen Winkel, dreht sich der reflektierte Strahl um den doppelten Winkel. Messgeräte mit Lichtzeiger nutzen das, um kleine Drehungen sichtbar zu machen.',
  }),
  () =>
    tag(
      angleProtractorTask({
        question:
          'Das Geodreieck zeigt den Winkel zwischen einem einfallenden und dem am ebenen Spiegel reflektierten Lichtstrahl. Miss diesen Winkel.',
        mode: 'measure',
        angle: 80,
        tolerance: 2,
        solution: '80°',
        explanation:
          'Zwischen den beiden Strahlen liest man 80° ab. Der Einfallswinkel zum Lot beträgt davon die Hälfte, also 40°.',
      }),
      'sp:messen-gesamtwinkel',
      'Einfallender und reflektierter Strahl liegen symmetrisch zum Lot. Der Winkel zwischen ihnen ist die Summe aus Einfalls- und Ausfallswinkel.',
    ),
  () =>
    tag(
      angleProtractorTask({
        question:
          'Ein Lichtstrahl trifft so auf einen ebenen Spiegel, dass sein Einfallswinkel zum Lot 30° beträgt. Stelle den Winkel zwischen dem einfallenden Strahl und der Spiegelfläche ein.',
        mode: 'draw',
        angle: 60,
        tolerance: 2,
        solution: '60°',
        explanation:
          'Lot und Spiegelfläche stehen senkrecht aufeinander (90°). Der Winkel zur Spiegelfläche beträgt 90° − 30° = 60°.',
      }),
      'sp:glanzwinkel',
      'Das Lot steht senkrecht auf der Spiegelfläche. Der Winkel zwischen Strahl und Spiegel ergänzt den Einfallswinkel zu 90°.',
    ),
  mc({
    key: 'sp:spiegelschrift',
    q: 'Auf der Vorderseite vieler Krankenwagen steht das Wort AMBULANZ in Spiegelschrift. Warum?',
    ok: 'Im Rückspiegel eines Fahrzeugs davor ist das Wort dann richtig lesbar.',
    wrong: [
      'Spiegelschrift ist aus der Ferne besser zu erkennen.',
      'Das Wort spiegelt sich in der Windschutzscheibe des Krankenwagens.',
      'Die Schrift ist aus Platzgründen so gedreht.',
    ],
    why: 'Der Spiegel vertauscht rechts und links. Zweimal vertauscht ergibt wieder die richtige Schrift.',
    know: 'Im ebenen Spiegel erscheint das Bild seitenverkehrt. Schreibt man ein Wort seitenverkehrt, ist es im Spiegel richtig herum zu lesen.',
  }),
  mc({
    key: 'sp:uhr',
    q: 'Im Spiegel siehst du eine Uhr, die 8:45 zeigt (Zifferblatt ohne Zahlen). Wie spät ist es wirklich?',
    ok: '3:15 Uhr',
    wrong: ['8:45 Uhr', '9:15 Uhr', '2:45 Uhr'],
    why: 'Der Spiegel vertauscht rechts und links. Die Zeigerstellung 8:45 im Bild entspricht in Wirklichkeit 12:00 − 8:45 = 3:15.',
    know: 'Im ebenen Spiegel werden Links und Rechts vertauscht. Bei einer Uhr entspricht das einer Spiegelung an der senkrechten Achse durch die 12 und die 6.',
  }),
  mc({
    key: 'sp:diffus',
    q: 'Warum erkennst du dich in einem Spiegel, aber nicht auf einer weiß gestrichenen Zimmerwand?',
    ok: 'Der Spiegel wirft parallele Strahlen geordnet zurück, die raue Wand streut das Licht in alle Richtungen.',
    wrong: [
      'Die Wand absorbiert das Licht vollständig.',
      'Der Spiegel erzeugt selbst Bilder.',
      'Auf der Wand gilt das Reflexionsgesetz nicht.',
    ],
    why: 'Auf einer rauen Fläche trifft jeder Strahl auf eine anders geneigte Stelle, wird in eine andere Richtung zurückgeworfen und kein Bild entsteht.',
    know: 'Auch an einer rauen Wand gilt das Reflexionsgesetz, aber an jeder winzigen Stelle mit anderer Neigung. Das Licht wird gestreut, deshalb sieht man dort kein Spiegelbild.',
  }),
  mc({
    key: 'sp:virtuell',
    q: 'Das Spiegelbild im ebenen Spiegel lässt sich nicht auf einem Schirm hinter dem Spiegel auffangen. Warum?',
    ok: 'Das Bild liegt nur scheinbar hinter dem Spiegel, dort kommt kein Licht an.',
    wrong: [
      'Spiegelbilder sind zu hell für einen Schirm.',
      'Der Spiegel verschluckt das Bild.',
      'Hinter dem Spiegel ist es zu dunkel für ein Bild.',
    ],
    why: 'Die Strahlen verlaufen nur scheinbar von dem Bildpunkt hinter dem Spiegel. Tatsächlich gelangt dort kein Licht hin.',
    know: 'Unser Gehirn verlängert die ins Auge gelangten Strahlen geradlinig nach hinten und sieht dort ein Bild. Weil dort kein Licht ankommt, nennt man es ein scheinbares Bild.',
  }),
  mc({
    key: 'sp:umkehr',
    q: 'Du siehst im Rückspiegel die Augen des Fahrers hinter dir. Was folgt daraus?',
    ok: 'Er kann in demselben Spiegel auch dich sehen, der Lichtweg ist umkehrbar.',
    wrong: [
      'Er sieht dich nicht, weil Licht nur in eine Richtung läuft.',
      'Er sieht nur dein Spiegelbild, aber nicht dich.',
      'Er sieht dich nur, wenn der Spiegel gedreht wird.',
    ],
    why: 'Lichtwege lassen sich umkehren: Läuft Licht von seinem Auge über den Spiegel zu deinem, läuft es auch den umgekehrten Weg.',
    know: 'Das Reflexionsgesetz gilt in beiden Richtungen, deshalb ist jeder Lichtweg umkehrbar. Sehen sich zwei Personen im Spiegel, sehen sie sich gegenseitig.',
  }),
  ms({
    key: 'sp:eigenschaften',
    q: 'Welche Eigenschaften hat das Spiegelbild im ebenen Spiegel? (mehrere möglich)',
    ok: [
      'Es ist genauso groß wie der Gegenstand.',
      'Es liegt so weit hinter dem Spiegel, wie der Gegenstand davor steht.',
      'Es ist seitenverkehrt.',
    ],
    wrong: ['Es steht auf dem Kopf.', 'Es ist kleiner als der Gegenstand.'],
    why: 'Bildgröße und Abstand stimmen mit dem Gegenstand überein, nur links und rechts sind vertauscht.',
    know: 'Das Spiegelbild im ebenen Spiegel ist gleich groß, aufrecht und seitenverkehrt. Es liegt hinter dem Spiegel im gleichen Abstand wie der Gegenstand davor.',
  }),
  order({
    key: 'sp:rueckspiegel',
    q: 'Du siehst im Rückspiegel ein Auto hinter dir. Ordne den Weg des Sonnenlichts, das dir dieses Bild zeigt.',
    items: ['Sonne', 'Auto hinter dir', 'Rückspiegel', 'dein Auge'],
    why: 'Das Auto wirft Sonnenlicht zurück. Der Spiegel lenkt es zu deinem Auge um.',
    know: 'Das Licht läuft von der Lichtquelle zum beleuchteten Körper, von dort zum Spiegel und weiter ins Auge. An jeder Station ändert es nur die Richtung, nicht das Wesen.',
  }),
)

// ─── 10. Winkelspiegel, Periskop und Kaleidoskop ─────────────────────────────

const cornerRay = (
  key: string,
  lamp: { x: number; y: number },
  hitA: { x: number; y: number },
  hitB: { x: number; y: number },
  why: string,
): Build => {
  return () =>
    coordinateClickTask({
      question:
        'Zwei ebene Spiegel stehen im Winkel von 90° zueinander: Einer liegt auf der x-Achse, der andere auf der y-Achse. Ein Lichtstrahl von der Lampe trifft den Spiegel auf der x-Achse im markierten Punkt. Tippe den Punkt, an dem er danach den anderen Spiegel trifft.',
      x: hitB.x,
      y: hitB.y,
      xRange: [0, 7],
      yRange: [0, 5],
      solution: `(${hitB.x}|${hitB.y})`,
      explanation: why,
      markers: [
        { x: lamp.x, y: lamp.y, label: 'Lampe', color: '#f59e0b' },
        { x: hitA.x, y: hitA.y, label: 'Treffpunkt 1', color: '#475569' },
      ],
      solutionRay: { from: hitA, to: hitB },
      instruction: 'Tippe den zweiten Treffpunkt auf der y-Achse:',
      fachwissen: {
        text: 'Am Spiegel ist der Ausfallswinkel gleich dem Einfallswinkel. Im Winkelspiegel mit 90° wird der Strahl zweimal reflektiert und läuft danach parallel zu seiner ursprünglichen Richtung zurück.',
      },
      dedupeKey: `${KEY}:${key}`,
    })
}

const winkelspiegel: Topic['generate'] = mixedVariants(
  val({
    key: 'wk:60',
    q: 'Zwei ebene Spiegel stehen im Winkel von 60° zueinander. Wie viele Spiegelbilder eines Gegenstands zwischen den Spiegeln siehst du?',
    value: 5,
    unit: 'Bilder',
    kind: 'integer',
    why: 'Anzahl der Bilder = 360° : 60° − 1 = 6 − 1 = 5.',
    know: 'Bei einem Winkel α, der sich in 360° ganzzahlig teilen lässt, entstehen 360° : α − 1 Bilder. Bei 60° sind es 5, bei 90° nur 3.',
  }),
  val({
    key: 'wk:40',
    q: 'Der Winkel zwischen zwei ebenen Spiegeln beträgt 40°. Wie viele Spiegelbilder eines Gegenstands entstehen?',
    value: 8,
    unit: 'Bilder',
    kind: 'integer',
    why: '360° : 40° = 9, abzüglich dem Gegenstand selbst bleiben 9 − 1 = 8 Bilder.',
    know: 'Je kleiner der Winkel zwischen den Spiegeln, desto mehr Bilder entstehen. Weil die Bilder immer wieder neu gespiegelt werden, ordnen sie sich auf einem Kreis um die Spiegelkante an.',
  }),
  () =>
    tag(
      angleProtractorTask({
        question:
          'Zwischen zwei ebenen Spiegeln sollen sich 7 Spiegelbilder eines Gegenstands bilden. Stelle den Winkel zwischen den Spiegeln ein.',
        mode: 'draw',
        angle: 45,
        tolerance: 2,
        solution: '45°',
        explanation: '7 Bilder plus der Gegenstand sind 8 Teile. 360° : 8 = 45°.',
      }),
      'wk:winkel-fuer-7',
      'Zum Winkel α zwischen den Spiegeln gehören 360° : α − 1 Bilder. Aus der gewünschten Bildzahl lässt sich der Winkel durch Umkehren berechnen.',
    ),
  () =>
    tag(
      angleProtractorTask({
        question:
          'Beim Periskop soll ein waagerecht einfallender Lichtstrahl durch einen ebenen Spiegel senkrecht nach oben gelenkt werden. Stelle den Winkel zwischen Spiegel und einfallendem Strahl ein.',
        mode: 'draw',
        angle: 45,
        tolerance: 2,
        solution: '45°',
        explanation:
          'Eine Ablenkung um 90° gelingt, wenn der Spiegel den einfallenden Strahl unter 45° trifft: Einfallswinkel zum Lot und Ausfallswinkel betragen dann je 45°.',
      }),
      'wk:periskop-winkel',
      'Ein Strahl wird um den doppelten Winkel zwischen Lot und Strahl abgelenkt. Für 90° Ablenkung steht der Spiegel deshalb unter 45° zum Strahl.',
    ),
  cornerRay(
    'wk:ecke-a',
    { x: 4, y: 3 },
    { x: 2, y: 0 },
    { x: 0, y: 3 },
    'Der Strahl läuft von (4|3) nach (2|0): 2 nach links und 3 nach unten. Nach der Spiegelung an der x-Achse läuft er 2 nach links und 3 nach oben und erreicht die y-Achse bei (0|3).',
  ),
  cornerRay(
    'wk:ecke-b',
    { x: 6, y: 2 },
    { x: 3, y: 0 },
    { x: 0, y: 2 },
    'Der Strahl läuft von (6|2) nach (3|0): 3 nach links und 2 nach unten. Nach der Spiegelung läuft er 3 nach links und 2 nach oben und trifft die y-Achse bei (0|2).',
  ),
  mc({
    key: 'wk:periskop-bau',
    q: 'Wie sind die beiden Spiegel in einem Periskop angeordnet?',
    ok: 'parallel zueinander, jeder unter 45° zur Rohrachse',
    wrong: [
      'senkrecht zueinander, jeder unter 45° zur Rohrachse',
      'parallel zueinander, jeder senkrecht zur Rohrachse',
      'im Winkel von 60° zueinander',
    ],
    why: 'Der obere Spiegel lenkt das Licht von waagerecht nach senkrecht. Der untere lenkt es wieder in die Waagerechte zum Auge.',
    know: 'Im Periskop lenken zwei parallele, um 45° geneigte Spiegel das Licht zweimal um 90° ab. So kann man über ein Hindernis oder, im U-Boot, über die Wasseroberfläche sehen.',
  }),
  order({
    key: 'wk:periskop-weg',
    q: 'Ordne den Weg des Lichts in einem U-Boot-Periskop, vom beobachteten Schiff bis zum Auge.',
    items: ['Schiff an der Wasseroberfläche', 'oberer Spiegel', 'unterer Spiegel', 'Auge des Beobachters'],
    why: 'Das Licht kommt vom Schiff, wird am oberen Spiegel nach unten und am unteren zum Auge gelenkt.',
    know: 'Beim Periskop trifft das Licht zuerst den oberen, dann den unteren Spiegel. Ein Spiegel ändert die Richtung, der Weg des Lichts bleibt sonst eine Gerade.',
  }),
  mc({
    key: 'wk:aufrecht',
    q: 'Das Bild im Periskop steht aufrecht und ist seitenrichtig. Warum?',
    ok: 'Zwei Spiegelungen heben die seitenverkehrte Wirkung des einzelnen Spiegels wieder auf.',
    wrong: [
      'Das Periskop dreht das Bild mit einer Linse.',
      'Die Spiegel sind besonders glatt.',
      'Das Bild wird im Rohr einmal um 180° gedreht.',
    ],
    why: 'Eine einzelne Spiegelung vertauscht Rechts und Links. Eine zweite im Periskop vertauscht beides noch einmal, das Ergebnis ist wieder richtig.',
    know: 'Zwei aufeinanderfolgende Spiegelungen kehren sich in ihrer Wirkung auf. Deshalb liefert das Periskop wieder ein seitenrichtiges Bild.',
  }),
  mc({
    key: 'wk:kaleidoskop',
    q: 'Wie entstehen die symmetrischen Muster in einem Kaleidoskop?',
    ok: 'Mehrere Spiegel, meist drei im Winkel von 60°, spiegeln bunte Teilchen vielfach.',
    wrong: [
      'Eine Linse zerlegt das Licht in Farben.',
      'Die Teilchen leuchten selbst in symmetrischen Mustern.',
      'Ein einziger Spiegel dreht das Bild mehrfach.',
    ],
    why: 'Die Spiegel erzeugen von den Teilchen mehrere Bilder, die sich zu einem symmetrischen Muster zusammenfügen.',
    know: 'Im Kaleidoskop stehen Spiegel im Winkel zueinander, sodass viele Spiegelbilder entstehen. Dreht man das Rohr, verändern sich die Teilchen und damit das Muster.',
  }),
  mc({
    key: 'wk:seitenrichtig',
    q: 'Im Winkelspiegel mit 90° siehst du in der Mitte ein Bild deines Gesichts. Was ist daran besonders?',
    ok: 'Es ist seitenrichtig, weil es durch zwei Spiegelungen entstanden ist.',
    wrong: [
      'Es steht auf dem Kopf.',
      'Es ist kleiner als dein Gesicht.',
      'Es ist seitenverkehrt wie in einem einzelnen Spiegel.',
    ],
    why: 'Das mittlere Bild entsteht durch Spiegelung an beiden Spiegeln nacheinander. Zwei Spiegelungen heben die Seitenvertauschung auf.',
    know: 'Im Winkelspiegel sieht man sich so, wie andere einen sehen. Darum nutzen manche Friseure und Optiker solche Spiegel.',
  }),
  mc({
    key: 'wk:rueckstrahler',
    q: 'Ein Rückstrahler am Fahrrad besteht aus vielen kleinen „Würfelecken“ aus drei zueinander senkrechten Spiegelflächen. Was bewirkt das?',
    ok: 'Das Licht wird fast genau in Richtung der Lichtquelle zurückgeworfen.',
    wrong: [
      'Das Licht wird gleichmäßig in alle Richtungen gestreut.',
      'Das Licht wird verschluckt und danach neu ausgesendet.',
      'Das Licht läuft hindurch und trifft hinten auf einen Schirm.',
    ],
    why: 'Nach drei Spiegelungen läuft der Strahl parallel zu seiner Einfallsrichtung zurück, in die Richtung des Autoscheinwerfers.',
    know: 'Drei zueinander senkrechte Spiegel werfen einen Lichtstrahl in die Richtung zurück, aus der er kam. So leuchtet der Rückstrahler hell, wenn ihn ein Auto anstrahlt.',
  }),
  pairs({
    key: 'wk:geraete',
    q: 'Wie sind die Spiegel in diesen Geräten angeordnet? Ordne zu.',
    pairs: [
      ['Periskop', 'zwei parallele Spiegel unter 45° zur Rohrachse'],
      ['Kaleidoskop', 'drei Spiegel im Winkel von 60°'],
      ['Rückstrahler (Würfelecke)', 'drei Spiegel senkrecht zueinander'],
      ['Winkelspiegel beim Friseur', 'zwei Spiegel im Winkel von 90°'],
    ],
    extra: ['ein gewölbter Spiegel'],
    why: 'Jedes Gerät nutzt eine passende Anordnung ebener Spiegel für seinen Zweck.',
    know: 'Mehrere ebene Spiegel können das Licht auf verschiedenste Weise umlenken. Die Anordnung entscheidet, ob Bilder vervielfacht, hochgehoben oder zurückgeworfen werden.',
  }),
)

// ─── 11. Brechung und Prisma (Ergänzung) ─────────────────────────────────────

const brechungNeu: Topic['generate'] = mixedVariants(
  mc({
    key: 'br:strohhalm',
    q: 'Ein gerader Strohhalm steht schräg in einem Wasserglas und sieht an der Wasseroberfläche geknickt aus. Warum?',
    ok: 'Das Licht wird beim Übergang vom Wasser in die Luft gebrochen.',
    wrong: [
      'Der Strohhalm verbiegt sich im Wasser.',
      'Das Wasser wirft das Licht wie ein Spiegel zurück.',
      'Das Wasser färbt den Strohhalm.',
    ],
    why: 'Die Lichtstrahlen vom eingetauchten Teil ändern an der Wasseroberfläche ihre Richtung. Das Auge verlängert sie geradlinig und „sieht“ den Strohhalm an einer anderen Stelle.',
    know: 'Beim Übergang in einen anderen durchsichtigen Stoff ändert Licht seine Richtung, das nennt man Brechung. Das Auge erkennt diese Änderung nicht und glaubt, die Strahlen kämen geradlinig.',
  }),
  mc({
    key: 'br:muenze',
    q: 'Eine Münze liegt auf dem Boden einer Tasse und ist vom Tassenrand knapp verdeckt. Gießt man Wasser in die Tasse, wird die Münze sichtbar. Warum?',
    ok: 'Das Licht von der Münze wird an der Wasseroberfläche vom Lot weg gebrochen und gelangt über den Rand ins Auge.',
    wrong: [
      'Das Wasser macht die Münze heller.',
      'Das Wasser hebt die Münze tatsächlich an.',
      'Das Wasser verstärkt das Licht vom Tassenrand.',
    ],
    why: 'Beim Übergang vom Wasser in die Luft werden die Strahlen vom Lot weggebrochen und verlaufen flacher. Dadurch erreichen sie das Auge über den Rand.',
    know: 'Licht aus Wasser wird beim Austritt in die Luft vom Lot weg gebrochen. Gegenstände unter Wasser scheinen deshalb höher zu liegen, als sie wirklich sind.',
  }),
  mc({
    key: 'br:becken',
    q: 'Ein Schwimmbecken ist 2,0 m tief, wirkt aber von oben flacher. Warum?',
    ok: 'Das Licht vom Boden wird an der Wasseroberfläche gebrochen, der Boden scheint höher zu liegen.',
    wrong: [
      'Das Wasser drückt den Boden hoch.',
      'Das Licht läuft im Wasser auf einem Bogen nach unten.',
      'Der Boden wirft kein Licht zurück.',
    ],
    why: 'Strahlen vom Boden verlaufen nach der Brechung flacher. Verlängert das Auge sie geradlinig, kreuzen sie sich in geringerer Tiefe.',
    know: 'Wegen der Brechung erscheinen Gegenstände unter Wasser näher an der Oberfläche. Deshalb schätzt man die Tiefe von Gewässern meist zu gering.',
  }),
  mc({
    key: 'br:speer',
    q: 'Ein Angler will mit einem Speer einen Fisch treffen, den er schräg von oben im Wasser sieht. Wohin muss er zielen?',
    ok: 'etwas unterhalb der Stelle, an der er den Fisch sieht',
    wrong: [
      'genau auf die Stelle, an der er den Fisch sieht',
      'etwas oberhalb der Stelle, an der er den Fisch sieht',
      'weit hinter den Fisch',
    ],
    why: 'Der Fisch liegt tiefer als sein Bild. Wer genau auf das Bild zielt, trifft darüber.',
    know: 'Die Brechung lässt Gegenstände unter Wasser höher erscheinen. Wer sie greifen oder treffen will, muss deshalb tiefer ansetzen.',
  }),
  mc({
    key: 'br:fata',
    q: 'An einem heißen Sommertag wirkt die Straße in der Ferne wie nass, obwohl sie trocken ist. Wie kommt das?',
    ok: 'Das Licht wird in der unterschiedlich warmen Luft über dem Asphalt gebrochen und zum Auge hin abgelenkt.',
    wrong: [
      'Der Asphalt schwitzt Wasser aus.',
      'Die heiße Luft ist ein Spiegel aus Wasserdampf.',
      'Der Himmel färbt den Asphalt blau.',
    ],
    why: 'Die Luftschichten über dem heißen Boden brechen das Licht ähnlich wie Wasser. Das Himmelslicht gelangt so von unten in das Auge und sieht aus wie eine spiegelnde Pfütze.',
    know: 'Warme und kalte Luft brechen das Licht verschieden stark. Ändert sich die Temperatur über dem Boden stark, kann das Licht gebogen werden und Luftspiegelungen entstehen.',
  }),
  mc({
    key: 'br:fischglas',
    q: 'Ein Goldfisch im kugelförmigen Glas wirkt von außen größer als er ist. Wie kommt das?',
    ok: 'Das runde, wassergefüllte Glas wirkt wie eine Lupe, es bricht das Licht.',
    wrong: [
      'Das Glas macht den Fisch durch Spiegelung größer.',
      'Das Wasser zieht den Fisch auseinander.',
      'Der Fisch schwimmt näher an die Glaswand, als er tatsächlich ist.',
    ],
    why: 'Die gewölbte Glaswand und das Wasser brechen die Lichtstrahlen so, dass der Fisch vergrößert erscheint.',
    know: 'Gewölbte durchsichtige Körper brechen Licht wie Linsen. Eine wassergefüllte Glaskugel vergrößert deshalb, was hinter ihr liegt.',
  }),
  ms({
    key: 'br:alltag',
    q: 'Welche dieser Beobachtungen beruhen auf Brechung? (mehrere möglich)',
    ok: [
      'Ein Löffel im Wasserglas wirkt geknickt.',
      'Ein Schwimmbad wirkt flacher, als es ist.',
      'Ein Wassertropfen auf einem Blatt vergrößert die Blattadern.',
    ],
    wrong: [
      'Dein Spiegelbild im Badezimmerspiegel.',
      'Dein Schatten auf dem Boden.',
      'Das Aufleuchten eines Rückstrahlers im Scheinwerferlicht.',
    ],
    why: 'Löffel, Schwimmbad und Tropfen zeigen Licht, das beim Übergang zwischen Stoffen seine Richtung ändert. Spiegelbild und Rückstrahler beruhen auf Reflexion, der Schatten auf geradliniger Ausbreitung.',
    know: 'Brechung entsteht beim Übergang von Licht zwischen zwei durchsichtigen Stoffen. Reflexion und Schattenbildung sind eigene Erscheinungen.',
  }),
  pairs({
    key: 'br:erklaerung',
    q: 'Welche Lichterscheinung steckt hinter der Beobachtung? Ordne zu.',
    pairs: [
      ['Ein Bleistift im Wasserglas wirkt geknickt.', 'Brechung'],
      ['Ein Baum spiegelt sich im ruhigen See.', 'Reflexion'],
      ['Der Baum wirft einen Schatten.', 'geradlinige Ausbreitung'],
      ['Durch Milchglas sieht man nur verschwommene Flecken.', 'Streuung'],
    ],
    extra: ['Beugung'],
    why: 'Jede Beobachtung lässt sich einer Lichterscheinung zuordnen: Brechung ändert die Richtung beim Stoffwechsel, Reflexion wirft zurück, Schatten entstehen durch geraden Lauf und Milchglas streut.',
    know: 'Licht kann sich geradlinig ausbreiten, reflektiert, gebrochen oder gestreut werden. Welche Erscheinung auftritt, hängt von den Stoffen ab, auf die das Licht trifft.',
  }),
  val({
    key: 'br:ablenkung-30',
    q: 'Ein Lichtstrahl trifft unter 30° zum Lot auf eine Wasseroberfläche. Im Wasser beträgt der Winkel zum Lot nur noch 22°. Um wie viel Grad wird der Strahl von seiner ursprünglichen Richtung abgelenkt?',
    value: 8,
    unit: '°',
    kind: 'integer',
    why: 'Die Ablenkung ist der Unterschied der beiden Winkel zum Lot: 30° − 22° = 8°.',
    know: 'Beim Übergang von Luft in Wasser wird der Strahl zum Lot hin gebrochen, der Winkel zum Lot wird kleiner. Der Unterschied zum Einfallswinkel zeigt, wie stark der Strahl abgelenkt wird.',
  }),
  val({
    key: 'br:ablenkung-50',
    q: 'Bei einem Versuch mit einem Wasserbecken fällt der Strahl unter 50° zum Lot ein und läuft im Wasser unter 35° zum Lot weiter. Um wie viel Grad wird er abgelenkt?',
    value: 15,
    unit: '°',
    kind: 'integer',
    why: 'Die Ablenkung beträgt 50° − 35° = 15°.',
    know: 'Je größer der Einfallswinkel, desto stärker lenkt die Brechung ab. Bei senkrechtem Einfall bleibt der Strahl dagegen ungebrochen.',
  }),
  mc({
    key: 'br:messreihe',
    q: 'Eine Messreihe Luft → Wasser ergibt: Einfallswinkel 20° / 40° / 60° und Brechungswinkel 15° / 29° / 41°. Welche Aussage stimmt?',
    ok: 'Der Brechungswinkel ist immer kleiner als der Einfallswinkel und wird mit ihm größer.',
    wrong: [
      'Der Brechungswinkel ist immer größer als der Einfallswinkel.',
      'Der Brechungswinkel ist immer gleich dem Einfallswinkel.',
      'Der Brechungswinkel wird kleiner, wenn der Einfallswinkel wächst.',
    ],
    why: 'In jeder Zeile der Messreihe ist der Brechungswinkel kleiner als der Einfallswinkel (15° < 20°, 29° < 40°, 41° < 60°). Beide Werte steigen von Zeile zu Zeile.',
    know: 'Beim Übergang aus Luft in Wasser wird das Licht zum Lot hin gebrochen, der Brechungswinkel ist also kleiner als der Einfallswinkel. Je schräger das Licht einfällt, desto größer ist auch der Brechungswinkel.',
  }),
  () =>
    tag(
      angleProtractorTask({
        question:
          'Ein Lichtbündel durchläuft ein Glasprisma. Das Geodreieck zeigt den Winkel zwischen der ursprünglichen Richtung des Bündels und seiner Richtung nach dem Prisma. Miss die Gesamtablenkung.',
        mode: 'measure',
        angle: 39,
        tolerance: 2,
        solution: '39°',
        explanation:
          'Am Geodreieck liest man 39° ab. Das Licht wird an beiden Prismenflächen zur dicken Seite, der Basis, gebrochen.',
      }),
      'br:prisma-ablenkung',
      'Im Prisma wird Licht an der Ein- und der Austrittsfläche jeweils zur Basis hin abgelenkt. Beide Ablenkungen addieren sich, deshalb ändert das Bündel seine Richtung deutlich.',
    ),
  classify({
    key: 'br:richtung',
    q: 'Ein Lichtstrahl trifft schräg auf die Grenzfläche zwischen zwei Stoffen. Ordne jeden Fall zu: Wie verläuft der Strahl danach?',
    slots: ['wird zum Lot hin gebrochen', 'wird vom Lot weg gebrochen', 'wird nicht abgelenkt'],
    items: [
      ['von Luft in Wasser', 0],
      ['von Wasser in Luft', 1],
      ['von Luft in Glas', 0],
      ['von Glas in Luft', 1],
      ['von Luft in Wasser, senkrecht zur Oberfläche einfallend', 2],
      ['von Glas in Luft, senkrecht zur Oberfläche einfallend', 2],
    ],
    why: 'Beim Übergang in Wasser oder Glas knickt der Strahl zum Lot hin, beim Austritt in die Luft vom Lot weg. Fällt der Strahl senkrecht ein, läuft er geradeaus weiter.',
    know: 'Das Lot steht senkrecht auf der Grenzfläche. Beim Eintritt in Wasser oder Glas wird Licht zum Lot hin gebrochen, beim Austritt in die Luft vom Lot weg, und bei senkrechtem Einfall bleibt es ungebrochen.',
    instruction: 'Ziehe jede Aussage in das passende Feld:',
  }),
)

// ─── 12. Sammellinsen: Brennpunkt und Brennweite ─────────────────────────────

const sammellinse: Topic['generate'] = mixedVariants(
  () =>
    tag(
      rayDiagramTask({
        question:
          "Ein Gegenstand (Pfeil) steht vor einer Sammellinse. F und F' markieren die Brennpunkte (1 Kästchen = 1 cm). Vervollständige hinter der Linse den Parallelstrahl, der von der Pfeilspitze ausgeht.",
        element: 'convexLens',
        mode: "construct",
        objectDistance: 4,
        objectHeight: 2,
        focalLength: 2,
        rays: ['parallel'],
        solution: "Der Parallelstrahl wird an der Linse zum Brennpunkt hinter der Linse gebrochen und läuft durch ihn hindurch.",
        explanation:
          "Der Strahl verläuft vor der Linse parallel zur optischen Achse. An der Linse wird er so gebrochen, dass er durch den Brennpunkt F' auf der anderen Seite geht und danach unter die Achse läuft.",
      }),
      "sl:strahl-parallel-a",
      "Ein Strahl, der parallel zur optischen Achse auf eine Sammellinse trifft, läuft nach der Brechung durch den Brennpunkt. Die Brennweite f ist der Abstand zwischen Linsenmitte und Brennpunkt.",
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Eine kleine Figur (Pfeil) steht vor einer Sammellinse mit markierten Brennpunkten F und F' (1 Kästchen = 1 cm). Zeichne hinter der Linse den Parallelstrahl von der Pfeilspitze.",
        element: 'convexLens',
        mode: "construct",
        objectDistance: 6,
        objectHeight: 1,
        focalLength: 3,
        rays: ['parallel'],
        solution: "Hinter der Linse läuft der Strahl durch den rechten Brennpunkt F' und weiter unter die Achse.",
        explanation:
          "Der Strahl fällt in Höhe der Pfeilspitze parallel zur Achse ein. Hinter der Linse geht er durch den Brennpunkt F' und verläuft dann abwärts.",
      }),
      "sl:strahl-parallel-b",
      "Alle Strahlen, die parallel zur Achse einfallen, treffen sich nach der Linse im Brennpunkt. Je kürzer die Brennweite, desto steiler laufen die Strahlen hinter der Linse zusammen.",
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Von der Spitze des Pfeils geht ein Lichtstrahl durch den linken Brennpunkt F auf die Sammellinse (1 Kästchen = 1 cm). Vervollständige den Strahl hinter der Linse.",
        element: 'convexLens',
        mode: "construct",
        objectDistance: 6,
        objectHeight: 2,
        focalLength: 3,
        rays: ['focal'],
        solution: "Der Brennpunktstrahl verlässt die Linse parallel zur optischen Achse.",
        explanation:
          "Ein Strahl durch den vorderen Brennpunkt trifft die Linse unterhalb der Achse. Dahinter läuft er parallel zur optischen Achse weiter, in gleicher Höhe wie am Auftreffpunkt.",
      }),
      "sl:strahl-brennpunkt-a",
      "Ein Strahl, der durch den Brennpunkt auf der Gegenstandsseite läuft, verlässt die Sammellinse parallel zur optischen Achse. Das ist die Umkehrung des Parallelstrahls.",
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Ein Lichtstrahl geht von der Spitze des Pfeils durch den linken Brennpunkt F und trifft die Sammellinse (1 Kästchen = 1 cm). Ergänze seinen Weg hinter der Linse.",
        element: 'convexLens',
        mode: "construct",
        objectDistance: 3,
        objectHeight: 1,
        focalLength: 2,
        rays: ['focal'],
        solution: "Hinter der Linse läuft der Strahl waagerecht, parallel zur optischen Achse.",
        explanation:
          "Der Strahl durch F trifft die Linse unterhalb der Achse. Danach verläuft er parallel zur Achse weiter, ohne sie noch einmal zu schneiden.",
      }),
      "sl:strahl-brennpunkt-b",
      "Brennpunktstrahl und Parallelstrahl sind Umkehrungen voneinander. Wird der Weg des Lichts umgekehrt, bleibt er derselbe.",
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Zeichne hinter der Sammellinse den Parallelstrahl und den Mittelpunktstrahl, die von der Pfeilspitze ausgehen (1 Kästchen = 1 cm).",
        element: 'convexLens',
        mode: "construct",
        objectDistance: 6,
        objectHeight: 2,
        focalLength: 2,
        rays: ['parallel','central'],
        solution: "Der Parallelstrahl läuft hinter der Linse durch den Brennpunkt F', der Mittelpunktstrahl geht ohne Knick weiter.",
        explanation:
          "Der Parallelstrahl wird zum Brennpunkt gebrochen. Der Mittelpunktstrahl geht durch die Linsenmitte und wird nicht abgelenkt. Beide schneiden sich unter der Achse, dort liegt der Bildpunkt.",
      }),
      "sl:strahl-parallel-mittel",
      "Der Strahl durch die Linsenmitte, der Mittelpunktsstrahl, wird von einer dünnen Linse nicht abgelenkt. Dort sind die beiden Linsenflächen nahezu parallel, deshalb heben sich die Brechungen auf.",
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Vervollständige alle drei besonderen Strahlen hinter der Sammellinse, die von der Pfeilspitze ausgehen: Parallelstrahl, Brennpunktstrahl und Mittelpunktstrahl (1 Kästchen = 1 cm).",
        element: 'convexLens',
        mode: "construct",
        objectDistance: 6,
        objectHeight: 2,
        focalLength: 3,
        rays: ['parallel','focal','central'],
        solution: "Parallelstrahl durch F', Brennpunktstrahl parallel zur Achse, Mittelpunktstrahl ohne Knick; alle drei treffen sich in einem Punkt.",
        explanation:
          "Der Parallelstrahl geht hinter der Linse durch F', der Brennpunktstrahl läuft parallel zur Achse weiter und der Mittelpunktstrahl bleibt gerade. Alle drei schneiden sich im Bildpunkt der Spitze.",
      }),
      "sl:strahl-drei",
      "Von jedem Punkt eines Gegenstands gehen unendlich viele Strahlen aus. Drei davon lassen sich leicht zeichnen: Parallel-, Brennpunkt- und Mittelpunktstrahl. Ihr Schnittpunkt ist der Bildpunkt.",
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Ein Gegenstand (Pfeil) steht vor einer Sammellinse mit markierten Brennpunkten F und F' (1 Kästchen = 1 cm). Markiere die Stelle, an der die Spitze abgebildet wird.",
        element: 'convexLens',
        mode: "image",
        objectDistance: 4,
        objectHeight: 2,
        focalLength: 2,
        solution: "Das Bild liegt 4 Kästchen hinter der Linse, 2 Kästchen unter der Achse.",
        explanation:
          "Parallelstrahl und Mittelpunktstrahl schneiden sich 4 Kästchen hinter der Linse, 2 Kästchen unter der Achse. Das Bild ist umgekehrt und genauso groß wie der Gegenstand.",
      }),
      "sl:bildpunkt-2f",
      "Der Bildpunkt liegt dort, wo sich mindestens zwei der besonderen Strahlen hinter der Linse schneiden. Man findet ihn, indem man Parallel- und Mittelpunktstrahl zeichnet.",
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          "Ein Gegenstand (Pfeil) steht weit vor einer Sammellinse mit markierten Brennpunkten F und F' (1 Kästchen = 1 cm). Wo entsteht das Bild der Pfeilspitze?",
        element: 'convexLens',
        mode: "image",
        objectDistance: 6,
        objectHeight: 2,
        focalLength: 2,
        solution: "Das Bild liegt 3 Kästchen hinter der Linse, 1 Kästchen unter der Achse.",
        explanation:
          "Der Parallelstrahl geht hinter der Linse durch F', der Mittelpunktstrahl bleibt gerade. Sie schneiden sich 3 Kästchen hinter der Linse, 1 Kästchen unter der Achse. Das Bild ist umgekehrt und kleiner.",
      }),
      "sl:bildpunkt-weit",
      "Steht ein Gegenstand sehr weit vor der Linse, laufen die Strahlen von ihm fast parallel auf sie zu. Sein Bild liegt dann nahe am Brennpunkt und ist klein.",
    ),
  () =>
    tag(
      rulerMeasureTask({
        question:
          'Mit einer Sammellinse wird paralleles Sonnenlicht gebündelt. Der kleinste, hellste Fleck entsteht, wenn das Papier so weit hinter der Linse liegt, wie die Strecke zeigt (Originalgröße). Miss die Brennweite.',
        mode: 'measure',
        lengthCm: 6.5,
        tolerance: 0.2,
        solution: '6,5 cm',
        explanation: 'Die Strecke misst 6,5 cm. Das ist der Abstand zwischen Linse und Brennpunkt, also f = 6,5 cm.',
      }),
      'sl:brennweite-messen',
      'Paralleles Licht wird von einer Sammellinse im Brennpunkt gebündelt. Den Abstand zwischen Linse und dem kleinsten Lichtfleck nennt man Brennweite.',
    ),
  () =>
    tag(
      rulerMeasureTask({
        question:
          'Eine Sammellinse hat die Brennweite 4,5 cm. Ein Gegenstand soll in der doppelten Brennweite vor der Linse stehen. Zeichne den Abstand zwischen Gegenstand und Linse.',
        mode: 'draw',
        lengthCm: 9,
        tolerance: 0.2,
        solution: '9,0 cm',
        explanation: 'Doppelte Brennweite: 2 · 4,5 cm = 9,0 cm.',
        instruction: 'Ziehe den Endpunkt am Lineal auf die gesuchte Länge:',
      }),
      'sl:doppelte-brennweite',
      'Die doppelte Brennweite 2f ist ein wichtiger Abstand zur Linse. Steht der Gegenstand genau dort, ist das Bild gleich groß wie er.',
    ),
  val({
    key: 'sl:brennpunkte',
    q: 'Eine Sammellinse hat die Brennweite 7,5 cm. Wie weit sind ihre beiden Brennpunkte voneinander entfernt?',
    value: 15,
    unit: 'cm',
    kind: 'decimal',
    why: 'Jeder Brennpunkt liegt 7,5 cm von der Linsenmitte entfernt, auf beiden Seiten. Zusammen sind das 2 · 7,5 cm = 15 cm.',
    know: 'Eine Sammellinse hat zwei Brennpunkte, auf jeder Seite einen, im gleichen Abstand zur Mitte. Der Abstand der beiden Brennpunkte ist die doppelte Brennweite.',
  }),
  order({
    key: 'sl:woelbung',
    q: 'Ordne die Sammellinsen nach der Stärke ihrer Wölbung, die am stärksten gewölbte zuerst.',
    items: ['Linse mit f = 2 cm', 'Linse mit f = 5 cm', 'Linse mit f = 8 cm', 'Linse mit f = 12 cm'],
    why: 'Je stärker eine Linse gewölbt ist, desto stärker bricht sie das Licht und desto kürzer ist ihre Brennweite.',
    know: 'Stark gewölbte Linsen bündeln Licht schon nach kurzer Strecke und haben daher eine kurze Brennweite. Flache Linsen haben eine lange Brennweite.',
  }),
  pairs({
    key: 'sl:begriffe',
    q: 'Ordne jedem Begriff die passende Bedeutung zu.',
    pairs: [
      ['optische Achse', 'Gerade durch die Linsenmitte, senkrecht zur Linse'],
      ['Brennpunkt', 'Punkt, in dem sich paralleles Licht nach der Linse trifft'],
      ['Brennweite', 'Abstand zwischen Linsenmitte und Brennpunkt'],
      ['Mittelpunktsstrahl', 'Strahl, der ungebrochen durch die Linsenmitte geht'],
    ],
    extra: ['Linse, die Licht verteilt'],
    why: 'Die Begriffe beschreiben die wichtigsten Größen am Strahlengang einer Sammellinse.',
    know: 'Mit optischer Achse, Brennpunkt und Brennweite beschreibt man Linsen. Mit ihnen lässt sich der Weg des Lichts durch die Linse zeichnen.',
  }),
  mc({
    key: 'sl:form',
    q: 'Woran erkennst du eine Sammellinse?',
    ok: 'Sie ist in der Mitte dicker als am Rand.',
    wrong: [
      'Sie ist am Rand dicker als in der Mitte.',
      'Sie hat zwei ebene Flächen.',
      'Sie hat auf beiden Seiten eine nach innen gewölbte Fläche.',
    ],
    why: 'Die Wölbung nach außen bricht das Licht zur Mitte hin zusammen.',
    know: 'Sammellinsen sind in der Mitte dick und am Rand dünn. Zerstreuungslinsen sind umgekehrt in der Mitte dünn.',
  }),
  mc({
    key: 'sl:woelbung-brennweite',
    q: 'Zwei Sammellinsen aus gleichem Glas: Linse A ist stärker gewölbt als Linse B. Was gilt?',
    ok: 'Linse A hat die kürzere Brennweite.',
    wrong: [
      'Linse A hat die längere Brennweite.',
      'Beide haben die gleiche Brennweite.',
      'Die Brennweite hängt nur von der Farbe des Glases ab.',
    ],
    why: 'Eine stärkere Wölbung bricht das Licht stärker, so trifft es sich schon näher an der Linse.',
    know: 'Die Brennweite hängt von der Wölbung und vom Linsenmaterial ab. Stärker gewölbte Linsen haben kürzere Brennweiten.',
  }),
  mc({
    key: 'sl:flasche',
    q: 'Warum ist eine volle, kugelförmige Glasflasche im Gras bei Sonnenschein gefährlich?',
    ok: 'Sie kann das Sonnenlicht wie eine Sammellinse bündeln und trockenes Material entzünden.',
    wrong: [
      'Sie spiegelt die Sonne wie ein Hohlspiegel in alle Richtungen.',
      'Das Glas wird heiß und setzt das Gras in Brand.',
      'Sie reflektiert das Sonnenlicht wie ein ebener Spiegel auf einen Punkt.',
    ],
    why: 'Im Brennpunkt entsteht ein sehr kleiner, heißer Lichtfleck. Trockenes Gras kann sich daran entzünden.',
    know: 'Gewölbte, wassergefüllte Gefäße wirken wie Sammellinsen. Das gebündelte Sonnenlicht erhitzt eine kleine Stelle stark, deshalb sind solche Funde im Wald ein Brandrisiko.',
  }),
  mc({
    key: 'sl:zerstreuung',
    q: 'Ein paralleles Lichtbündel fällt durch eine Linse und läuft dahinter auseinander. Was für eine Linse ist es?',
    ok: 'eine Zerstreuungslinse',
    wrong: ['eine Sammellinse', 'ein Planglas', 'ein Hohlspiegel'],
    why: 'Eine Sammellinse würde das Bündel zusammenführen. Läuft es auseinander, handelt es sich um eine Zerstreuungslinse.',
    know: 'Zerstreuungslinsen sind in der Mitte dünn und am Rand dick. Sie lassen paralleles Licht auseinanderlaufen und haben keinen echten Brennpunkt hinter der Linse.',
  }),
  mc({
    key: 'sl:zwei-brennpunkte',
    q: 'Wie viele Brennpunkte hat eine Sammellinse?',
    ok: 'zwei, einen auf jeder Seite der Linse',
    wrong: ['nur einen auf der Lichtaustrittsseite', 'drei', 'keinen, nur die Brennweite'],
    why: 'Licht kann von beiden Seiten kommen. Auf jeder Seite gibt es deshalb einen Brennpunkt.',
    know: 'Beide Brennpunkte liegen in gleichem Abstand von der Linsenmitte auf der optischen Achse. Von welcher Seite das Licht kommt, ist für die Bündelung gleich.',
  }),
  ms({
    key: 'sl:wirken',
    q: 'Welche Dinge wirken als Sammellinse? (mehrere möglich)',
    ok: ['Lupenglas', 'Wasserkugel', 'Wassertropfen auf einem Blatt'],
    wrong: ['Fensterscheibe', 'Planspiegel', 'Pappe mit Loch'],
    why: 'Gewölbte, durchsichtige Körper bündeln Licht. Ebene Scheiben, Spiegel und Pappe tun das nicht.',
    know: 'Eine Sammellinse muss durchsichtig und nach außen gewölbt sein. Das trifft für Lupen, Wasserkugeln und Tropfen zu.',
  }),
)

// ─── 13. Einfache optische Geräte ─────────────────────────────────────────────

const optischeGeraete: Topic['generate'] = mixedVariants(
  mc({
    key: 'og:lupe-abstand',
    q: 'Wo muss ein Gegenstand stehen, damit du ihn mit einer Lupe vergrößert siehst?',
    ok: 'innerhalb der einfachen Brennweite, also näher an der Lupe als der Brennpunkt',
    wrong: [
      'weiter von der Lupe weg als die doppelte Brennweite',
      'genau im Abstand der doppelten Brennweite',
      'beliebig weit von der Lupe entfernt',
    ],
    why: 'Nur wenn der Gegenstand innerhalb der Brennweite liegt, entsteht ein aufrechtes, vergrößertes Bild.',
    know: 'Eine Lupe ist eine Sammellinse mit kurzer Brennweite. Liegt der Gegenstand näher als die Brennweite, sieht man ein vergrößertes, aufrechtes Bild.',
  }),
  mc({
    key: 'og:lupe-bild',
    q: 'Welches Bild liefert eine Lupe, wenn du einen Käfer innerhalb der Brennweite betrachtest?',
    ok: 'ein aufrechtes, vergrößertes Bild, das sich nicht auf einem Schirm auffangen lässt',
    wrong: [
      'ein umgekehrtes, verkleinertes Bild, das sich auffangen lässt',
      'ein umgekehrtes, vergrößertes Bild auf dem Schirm',
      'ein Bild, das größer und gleichzeitig kleiner ist',
    ],
    why: 'Das Lupenbild ist scheinbar: Die Strahlen laufen nach der Linse auseinander, das Auge sieht ein vergrößertes Bild hinter dem Gegenstand.',
    know: 'Mit der Lupe sieht man ein scheinbares Bild, das aufrecht und vergrößert ist. Es lässt sich nicht auf einem Schirm abbilden.',
  }),
  pairs({
    key: 'og:aufgaben',
    q: 'Welche Aufgabe erfüllt das Gerät? Ordne zu.',
    pairs: [
      ['Lupe', 'zeigt Kleines vergrößert'],
      ['Fotoapparat', 'bildet die Umgebung verkleinert auf dem Sensor ab'],
      ['Diaprojektor', 'zeigt ein Bild vergrößert auf der Leinwand'],
      ['Mikroskop', 'zeigt winzige Gegenstände stark vergrößert'],
    ],
    extra: ['sendet selbst Licht aus'],
    why: 'Alle vier Geräte nutzen Linsen, aber für verschiedene Zwecke.',
    know: 'Optische Geräte nutzen Linsen, um Bilder zu vergrößern oder zu verkleinern. Je nach Gerät und Abstand entstehen unterschiedliche Bilder.',
  }),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Ein Käfer (Pfeil) sitzt 2 cm vor einer Lupe mit der Brennweite 3 cm (1 Kästchen = 1 cm). Wo siehst du durch die Lupe die Spitze des Käfers?',
        element: 'convexLens',
        mode: 'image',
        objectDistance: 2,
        objectHeight: 1,
        focalLength: 3,
        solution: 'Das Bild liegt 6 Kästchen vor der Linse, 3 Kästchen über der Achse.',
        explanation:
          'Hinter der Linse laufen Parallelstrahl und Mittelpunktstrahl auseinander. Verlängert man sie rückwärts, schneiden sie sich 6 Kästchen vor der Linse, 3 Kästchen über der Achse. Dort sieht das Auge die Spitze: aufrecht und vergrößert.',
      }),
      'og:lupe-bildpunkt',
      'Liegt der Gegenstand innerhalb der Brennweite, laufen die Strahlen hinter der Linse auseinander. Das Auge verlängert sie rückwärts und sieht ein aufrechtes, vergrößertes Bild auf der Gegenstandsseite.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Eine Ameise (Pfeil) ist 2 cm von einer Lupe entfernt, deren Brennweite 4 cm beträgt (1 Kästchen = 1 cm). Markiere die Stelle, an der das Auge die Spitze der Ameise sieht.',
        element: 'convexLens',
        mode: 'image',
        objectDistance: 2,
        objectHeight: 1,
        focalLength: 4,
        solution: 'Das Bild liegt 4 Kästchen vor der Linse, 2 Kästchen über der Achse.',
        explanation:
          'Die rückwärts verlängerten Strahlen schneiden sich 4 Kästchen vor der Linse, 2 Kästchen über der Achse. Das Bild ist doppelt so groß wie die Ameise und steht aufrecht.',
      }),
      'og:lupe-ameise',
      'Eine Lupe ist eine Sammellinse mit kurzer Brennweite. Je näher der Gegenstand am Brennpunkt liegt, desto größer erscheint das Bild, aber es lässt sich nicht auf einem Schirm auffangen.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Ein Dia (Pfeil, 1 cm hoch) steht 3 cm vor dem Objektiv eines Projektors mit der Brennweite 2 cm (1 Kästchen = 1 cm). Markiere, wo die Spitze auf der Leinwand abgebildet wird.',
        element: 'convexLens',
        mode: 'image',
        objectDistance: 3,
        objectHeight: 1,
        focalLength: 2,
        solution: 'Das Bild liegt 6 Kästchen hinter der Linse, 2 Kästchen unter der Achse.',
        explanation:
          'Parallelstrahl und Mittelpunktstrahl schneiden sich 6 Kästchen hinter der Linse, 2 Kästchen unter der Achse. Das Bild ist umgekehrt und doppelt so groß wie das Dia.',
      }),
      'og:projektor-bildpunkt',
      'Steht ein Gegenstand zwischen einfacher und doppelter Brennweite vor der Linse, entsteht hinter ihr ein umgekehrtes, vergrößertes Bild. Ein Schirm an dieser Stelle fängt es auf.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Ein Baum (Pfeil, 2 cm hoch im Modell) steht 6 cm vor dem Objektiv eines Fotoapparats mit der Brennweite 2 cm (1 Kästchen = 1 cm). Markiere, wo der Sensor die Baumspitze abbildet.',
        element: 'convexLens',
        mode: 'image',
        objectDistance: 6,
        objectHeight: 2,
        focalLength: 2,
        solution: 'Das Bild liegt 3 Kästchen hinter der Linse, 1 Kästchen unter der Achse.',
        explanation:
          'Parallelstrahl und Mittelpunktstrahl schneiden sich 3 Kästchen hinter der Linse, 1 Kästchen unter der Achse. Das Bild ist umgekehrt und kleiner als der Baum.',
      }),
      'og:foto-bildpunkt',
      'Steht der Gegenstand weiter als die doppelte Brennweite vor dem Objektiv, entsteht hinter ihm ein verkleinertes, umgekehrtes Bild. Genau dort muss der Sensor liegen.',
    ),
  () =>
    tag(
      rayDiagramTask({
        question:
          'Ein Fotoapparat bildet einen Baum (Pfeil) ab. Vervollständige hinter dem Objektiv den Parallelstrahl und den Brennpunktstrahl von der Baumspitze (1 Kästchen = 1 cm).',
        element: 'convexLens',
        mode: 'construct',
        objectDistance: 6,
        objectHeight: 2,
        focalLength: 2,
        rays: ['parallel', 'focal'],
        solution: 'Der Parallelstrahl läuft hinter der Linse durch den Brennpunkt, der Brennpunktstrahl parallel zur Achse weiter.',
        explanation:
          'Der Parallelstrahl wird zum Brennpunkt hinter der Linse gebrochen. Der Brennpunktstrahl verlässt die Linse parallel zur optischen Achse. Beide schneiden sich unter der Achse: Das Bild ist umgekehrt.',
      }),
      'og:foto-strahlen',
      'Zur Konstruktion des Bildes genügen zwei der drei besonderen Strahlen. Dort, wo sie sich hinter dem Objektiv schneiden, liegt der Bildpunkt der Pfeilspitze.',
    ),
  order({
    key: 'og:projektor-weg',
    q: 'Ordne den Weg des Lichts im Diaprojektor, von der Lampe bis zum Zuschauer.',
    items: ['Projektorlampe', 'Dia', 'Objektiv', 'Leinwand', 'Auge des Zuschauers'],
    why: 'Die Lampe durchleuchtet das Dia, das Objektiv bildet es auf die Leinwand ab, die das Licht zurückwirft zu den Zuschauern.',
    know: 'Im Projektor durchstrahlt Licht das Dia, das Objektiv erzeugt ein vergrößertes Bild auf der Leinwand. Die Leinwand ist ein beleuchteter Körper und wirft das Licht in den Raum zurück.',
  }),
  mc({
    key: 'og:dia-kopf',
    q: 'Beim Diaprojektor legt man das Dia kopfstehend ein. Warum?',
    ok: 'Das Bild auf der Leinwand entsteht umgekehrt, so steht es dann aufrecht.',
    wrong: [
      'Dadurch wird das Bild heller.',
      'Dadurch wird das Dia weniger heiß.',
      'Das Licht der Lampe trifft dann zuerst die Bildmitte.',
    ],
    why: 'Eine Sammellinse erzeugt ein umgekehrtes Bild. Dreht man das Dia, erscheint das Bild aufrecht.',
    know: 'Das Objektiv des Projektors liefert ein reelles, umgekehrtes Bild des Dias. Man muss es deshalb verkehrt herum einsetzen.',
  }),
  mc({
    key: 'og:projektor-groesser',
    q: 'Das Projektionsbild soll größer werden. Was tut man?',
    ok: 'Den Projektor weiter von der Leinwand entfernen und neu scharfstellen.',
    wrong: [
      'Den Projektor näher an die Leinwand rücken.',
      'Das Dia näher an die Lampe schieben.',
      'Die Leinwand verdunkeln.',
    ],
    why: 'Je weiter die Leinwand vom Objektiv entfernt ist, desto größer wird das Bild. Zum Nachfokussieren stellt man den Abstand zwischen Dia und Objektiv neu ein.',
    know: 'Bildgröße und Abstand zur Leinwand hängen zusammen: größerer Abstand bedeutet ein größeres, aber lichtschwächeres Bild. Scharf wird es nur bei passendem Linsenabstand.',
  }),
  mc({
    key: 'og:foto-bild',
    q: 'Welches Bild entsteht im Fotoapparat auf dem Sensor?',
    ok: 'ein verkleinertes, umgekehrtes Bild',
    wrong: [
      'ein vergrößertes, aufrechtes Bild',
      'ein gleich großes, aufrechtes Bild',
      'ein vergrößertes, umgekehrtes Bild',
    ],
    why: 'Der Gegenstand steht weit vor dem Objektiv, deshalb liefert die Sammellinse ein kleines, umgekehrtes Bild.',
    know: 'Beim Fotografieren steht der Gegenstand weit außerhalb der doppelten Brennweite. Dann entsteht ein verkleinertes, umgekehrtes Bild, das die Kamera umdreht.',
  }),
  mc({
    key: 'og:fokus',
    q: 'Was geschieht beim Scharfstellen eines Fotoapparats?',
    ok: 'Das Objektiv wird gegenüber dem Sensor verschoben, bis das Bild genau auf ihm liegt.',
    wrong: [
      'Der Sensor wird in der Kamera vergrößert.',
      'Das Objektiv wird kleiner gemacht, damit mehr Licht hindurchgeht.',
      'Die Brennweite wird zu null gesetzt.',
    ],
    why: 'Nahe und ferne Gegenstände bilden sich in unterschiedlichem Abstand hinter dem Objektiv ab. Die Linse muss nachgestellt werden.',
    know: 'Nur wenn das Bild genau auf dem Sensor entsteht, ist es scharf. Dafür wird der Abstand zwischen Objektiv und Sensor an die Entfernung des Gegenstands angepasst.',
  }),
  mc({
    key: 'og:lupe-wahl',
    q: 'Du suchst unter mehreren Sammellinsen die Lupe, die am stärksten vergrößert. Welche nimmst du?',
    ok: 'die Linse mit der kürzesten Brennweite',
    wrong: [
      'die Linse mit der längsten Brennweite',
      'die Linse mit dem größten Durchmesser',
      'die Linse mit der flachsten Wölbung',
    ],
    why: 'Eine stark gewölbte Linse mit kurzer Brennweite bricht das Licht am stärksten und vergrößert deshalb am meisten.',
    know: 'Die Vergrößerung einer Lupe wächst, wenn ihre Brennweite kürzer wird. Der Durchmesser bestimmt nur, wie viel man auf einmal sieht und wie hell das Bild ist.',
  }),
  val({
    key: 'og:kinofilm',
    q: 'Ein Kinofilm läuft mit 24 Bildern pro Sekunde und dauert 90 Minuten. Aus wie vielen Einzelbildern besteht er?',
    value: 129600,
    unit: 'Bilder',
    kind: 'integer',
    why: '90 min = 5 400 s. Dann sind es 5 400 · 24 = 129 600 Einzelbilder.',
    know: 'Ein Film besteht aus vielen Einzelbildern, die so schnell nacheinander gezeigt werden, dass das Auge sie als Bewegung sieht. Im Kino sind es meist 24 Bilder pro Sekunde.',
  }),
  val({
    key: 'og:zeitlupe',
    q: 'Eine Handykamera nimmt 240 Bilder pro Sekunde auf, der Film wird mit 24 Bildern pro Sekunde abgespielt. Wie lange dauert die Wiedergabe eines 2 Sekunden langen Sprungs?',
    value: 20,
    unit: 's',
    kind: 'integer',
    why: 'In 2 s entstehen 480 Bilder. Bei 24 Bildern pro Sekunde dauert die Wiedergabe 480 : 24 = 20 s, also zehnmal so lange.',
    know: 'Bei Zeitlupe nimmt die Kamera viele Bilder pro Sekunde auf und zeigt sie langsamer. Das Verhältnis der Bildraten bestimmt, wie stark der Vorgang gedehnt wird.',
  }),
  ms({
    key: 'og:linsen',
    q: 'In welchen Geräten steckt eine Sammellinse? (mehrere möglich)',
    ok: ['Lupe', 'Diaprojektor', 'Objektiv eines Fotoapparats', 'Objektiv eines Fernglases'],
    wrong: ['Winkelspiegel beim Friseur', 'Rückstrahler am Fahrrad', 'Planspiegel im Bad'],
    why: 'Lupe, Projektor, Fotoobjektiv und Fernglas bündeln Licht mit Sammellinsen. Die anderen Geräte arbeiten mit Spiegeln.',
    know: 'Sammellinsen sind der Kern vieler optischer Geräte. Geräte mit ebenen oder würfelartigen Spiegeln lenken Licht dagegen nur um.',
  }),
)

// ─── 14. Digitale Bildentstehung ──────────────────────────────────────────────

const pixelLetter = (key: string, letter: string, q: string, want: Array<{ x: number; y: number }>): Build => {
  return () =>
    coordinateClickTask({
      question: q,
      x: want[0]!.x,
      y: want[0]!.y,
      points: want,
      xRange: [0, 4],
      yRange: [0, 5],
      solution: want.map((p) => `(${p.x}|${p.y})`).join(', '),
      explanation: `Die Pixel ${want.map((p) => `(${p.x}|${p.y})`).join(', ')} bilden den Buchstaben ${letter}.`,
      instruction: 'Tippe alle Pixel, die schwarz sein sollen:',
      fachwissen: {
        text: 'Ein digitales Bild besteht aus einem Raster einzelner Bildpunkte, den Pixeln. Jedes Pixel hat einen eigenen Helligkeits- oder Farbwert, zusammen ergeben sie das Bild.',
      },
      dedupeKey: `${KEY}:${key}`,
    })
}

const digitalbild: Topic['generate'] = mixedVariants(
  mc({
    key: 'db:pixel',
    q: 'Was ist ein Pixel?',
    ok: 'ein einzelner Bildpunkt mit eigenem Helligkeits- oder Farbwert',
    wrong: [
      'ein ganzer Bildausschnitt',
      'ein Teil des Objektivs',
      'ein Gerät zum Speichern von Bildern',
    ],
    why: 'Ein digitales Bild ist aus vielen kleinen Punkten aufgebaut. Jeder Punkt heißt Pixel.',
    know: 'Pixel ist die Abkürzung für „picture element“. Die Pixel liegen in Zeilen und Spalten und bilden zusammen das Bild.',
  }),
  mc({
    key: 'db:sensor',
    q: 'Welche Aufgabe hat der Bildsensor einer Digitalkamera?',
    ok: 'Er wandelt das einfallende Licht in elektrische Signale um.',
    wrong: [
      'Er bündelt das Licht zu einem Bild.',
      'Er speichert das Bild dauerhaft auf einer Speicherkarte.',
      'Er verkleinert das Bild optisch.',
    ],
    why: 'Das Objektiv erzeugt das Bild, der Sensor misst für jedes Pixel, wie viel Licht ankommt, und wandelt es in elektrische Signale um.',
    know: 'Ein Bildsensor besteht aus Millionen winziger lichtempfindlicher Zellen. Jede misst die Helligkeit an ihrem Ort, aus den Messwerten wird später das Bild berechnet.',
  }),
  val({
    key: 'db:mp-12',
    q: 'Ein Smartphone-Foto hat 4 000 Pixel in der Breite und 3 000 Pixel in der Höhe. Wie viele Megapixel (1 Megapixel = 1 Million Pixel) sind das?',
    value: 12,
    unit: 'Megapixel',
    kind: 'integer',
    why: '4 000 · 3 000 = 12 000 000 Pixel, das sind 12 Megapixel.',
    know: 'Die Pixelzahl eines Bildes ist das Produkt aus Breite und Höhe in Pixeln. Eine Million Pixel nennt man ein Megapixel.',
  }),
  val({
    key: 'db:mp-24',
    q: 'Eine Kamera nimmt Bilder mit 6 000 mal 4 000 Pixeln auf. Wie viele Megapixel hat der Sensor mindestens?',
    value: 24,
    unit: 'Megapixel',
    kind: 'integer',
    why: '6 000 · 4 000 = 24 000 000, also 24 Megapixel.',
    know: 'Mehr Pixel bedeuten feinere Details. Die Pixelzahl allein sagt aber noch nichts über die Qualität der Optik und des Sensors.',
  }),
  pixelLetter(
    'db:buchstabe-l',
    'L',
    'Auf diesem Bildraster steht jeder Gitterpunkt für ein Pixel. Färbe Pixel so, dass ein „L“ entsteht: ein senkrechter Strich aus 4 Pixeln, dessen unteres Ende bei (1|1) liegt, und ein waagerechter Fuß aus 3 Pixeln, der bei (1|1) beginnt.',
    [
      { x: 1, y: 1 },
      { x: 1, y: 2 },
      { x: 1, y: 3 },
      { x: 1, y: 4 },
      { x: 2, y: 1 },
      { x: 3, y: 1 },
    ],
  ),
  pixelLetter(
    'db:buchstabe-t',
    'T',
    'Auf diesem Bildraster steht jeder Gitterpunkt für ein Pixel. Färbe Pixel so, dass ein „T“ entsteht: ein waagerechter Balken aus 3 Pixeln in der obersten Zeile y = 4 (von x = 1 bis x = 3) und ein senkrechter Strich, der von der Mitte des Balkens bis y = 1 nach unten reicht.',
    [
      { x: 1, y: 4 },
      { x: 2, y: 4 },
      { x: 3, y: 4 },
      { x: 2, y: 3 },
      { x: 2, y: 2 },
      { x: 2, y: 1 },
    ],
  ),
  () =>
    tag(
      numberLineTask({
        question:
          'Die Helligkeit eines Graustufen-Pixels wird als Zahl von 0 (schwarz) bis 255 (weiß) gespeichert. Markiere den Wert, der genau in der Mitte zwischen Schwarz und Weiß liegt.',
        min: 0,
        max: 255,
        step: 1,
        value: 128,
        eps: 3,
        labelStep: 51,
        solution: 'etwa 128',
        explanation: 'Die Mitte zwischen 0 und 255 ist 127,5, also etwa 128. Das ist ein mittleres Grau.',
      }),
      'db:graustufen',
      'Bei Graustufen steht jede Zahl für eine Helligkeit: 0 ist schwarz, 255 weiß. Ein digitales Bild besteht letztlich aus einer Tabelle solcher Zahlen.',
    ),
  mc({
    key: 'db:zoom',
    q: 'Vergrößert man ein Foto am Computer stark, erscheinen kleine Kästchen. Warum?',
    ok: 'Man sieht die einzelnen Pixel, aus denen das Bild besteht.',
    wrong: [
      'Beim Vergrößern entstehen Fehler in der Bilddatei.',
      'Der Bildschirm ist für so große Bilder zu klein.',
      'Beim Vergrößern wird das Foto automatisch in Quadrate zerlegt.',
    ],
    why: 'Je stärker man vergrößert, desto größer werden die einzelnen Bildpunkte. Irgendwann erkennt man sie als Kästchen.',
    know: 'Jedes digitale Bild hat eine feste Anzahl Pixel. Vergrößert man es über seine Auflösung hinaus, werden die Pixel selbst sichtbar.',
  }),
  mc({
    key: 'db:pixelgroesse',
    q: 'Zwei Kameras haben gleich große Sensoren. Kamera B hat viermal so viele Pixel wie Kamera A. Was ist bei B kleiner?',
    ok: 'Die einzelnen Pixel, sie fangen jeweils weniger Licht ein.',
    wrong: [
      'Das Objektiv, weil es mehr Pixel zeichnen muss.',
      'Die Brennweite, weil mehr Pixel mehr Platz brauchen.',
      'Nichts, weil mehr Pixel nur ein besseres Display bedeuten.',
    ],
    why: 'Auf gleicher Fläche liegen mehr Pixel, jedes ist also kleiner und empfängt weniger Licht.',
    know: 'Bei gleicher Sensorfläche bedeutet mehr Pixel kleinere Pixel. Kleine Pixel sammeln weniger Licht und neigen bei wenig Licht stärker zum Bildrauschen.',
  }),
  pairs({
    key: 'db:begriffe',
    q: 'Ordne jedem Begriff die passende Beschreibung zu.',
    pairs: [
      ['Pixel', 'kleinster Bildpunkt eines digitalen Bildes'],
      ['Bildsensor', 'wandelt Licht in elektrische Signale um'],
      ['Auflösung', 'Anzahl der Pixel in Breite und Höhe'],
      ['Megapixel', 'eine Million Bildpunkte'],
    ],
    extra: ['Licht einer einzigen Farbe'],
    why: 'Die vier Begriffe beschreiben, aus welchen Teilen ein digitales Bild besteht und wie man es misst.',
    know: 'Die Auflösung eines Bildes gibt an, wie viele Pixel es hat. Je mehr Pixel auf einer bestimmten Bildgröße, desto feiner sind die Details.',
  }),
  order({
    key: 'db:weg',
    q: 'Ordne den Weg vom Motiv bis zum Foto auf dem Handydisplay.',
    items: ['Licht vom Motiv', 'Objektiv', 'Bildsensor', 'Speichern der Zahlenwerte', 'Anzeige auf dem Display'],
    why: 'Das Objektiv erzeugt ein Bild auf dem Sensor. Der misst die Helligkeiten und speichert sie als Zahlen. Aus den Zahlen wird das Bild auf dem Display erzeugt.',
    know: 'Eine Digitalkamera wandelt Licht zuerst in elektrische Signale und diese in Zahlen um. Das Display erzeugt aus den Zahlen wieder Licht und damit ein Bild.',
  }),
  val({
    key: 'db:icon',
    q: 'Ein kleines Symbol auf dem Handy hat 16 Pixel in der Breite und 16 Pixel in der Höhe. Aus wie vielen Pixeln besteht es insgesamt?',
    value: 256,
    unit: 'Pixel',
    kind: 'integer',
    why: '16 · 16 = 256. Das Symbol besteht aus 256 Pixeln.',
    know: 'Die Pixel eines Bildes liegen in Zeilen und Spalten. Die Gesamtzahl erhält man, indem man die Anzahl in einer Zeile mit der Anzahl der Zeilen multipliziert.',
  }),
  mc({
    key: 'db:digital',
    q: 'Was bedeutet es, dass ein Foto „digital“ gespeichert ist?',
    ok: 'Das Bild liegt als Zahlenwerte vor.',
    wrong: [
      'Das Bild ist auf Papier gedruckt.',
      'Das Bild besteht aus Lichtstrahlen im Gerät.',
      'Das Bild ist nur auf einem Film sichtbar.',
    ],
    why: 'Bei digitalen Bildern werden Helligkeits- und Farbwerte der Pixel als Zahlen gespeichert.',
    know: 'Digitale Daten bestehen aus Zahlen, die sich verlustfrei kopieren lassen. Ein klassischer Film speichert dagegen das Bild durch chemische Veränderungen.',
  }),
  mc({
    key: 'db:digitalzoom',
    q: 'Was geschieht beim Digitalzoom einer Handykamera?',
    ok: 'Ein Ausschnitt des Bildes wird vergrößert, es entstehen keine zusätzlichen Details.',
    wrong: [
      'Die Brennweite des Objektivs wird verlängert.',
      'Der Sensor bekommt mehr Pixel.',
      'Das Licht wird gebündelt.',
    ],
    why: 'Beim Digitalzoom werden die vorhandenen Pixel nur größer dargestellt oder aus ihnen neue berechnet. Echte Details kommen nicht dazu.',
    know: 'Optischer Zoom verändert die Brennweite und damit das Bild auf dem Sensor. Digitaler Zoom schneidet nur einen Teil des Bildes aus und dehnt ihn, deshalb leidet die Schärfe.',
  }),
  ms({
    key: 'db:verpixelt',
    q: 'Was kann dazu führen, dass ein Foto auf dem Bildschirm „verpixelt“ wirkt? (mehrere möglich)',
    ok: [
      'sehr starkes Heranzoomen mit dem Digitalzoom',
      'eine niedrige Auflösung in den Kameraeinstellungen',
      'zu wenige Pixel für die Größe der Anzeige',
    ],
    wrong: ['ein sehr sauberes Objektiv', 'zu viele Megapixel'],
    why: 'Wenn das Bild weniger Pixel hat, als die Anzeige braucht, werden die Pixel sichtbar groß.',
    know: 'Ein Foto wirkt scharf, wenn auf der Anzeige mindestens so viele Pixel zur Verfügung stehen, wie das Bild hat. Zu geringe Auflösung oder Ausschnitte lassen einzelne Pixel hervortreten.',
  }),
)

// ─── 15. Sonne, Mond und Erde (Ergänzung) ────────────────────────────────────

const sonneMondErdeNeu: Topic['generate'] = mixedVariants(
  val({
    key: 'sme:vollmonde',
    q: 'Von einem Vollmond bis zum nächsten vergehen etwa 29,5 Tage. Wie viele Vollmonde gibt es ungefähr in einem Jahr (gerundet auf ganze Zahlen)?',
    value: 12,
    unit: 'Vollmonde',
    kind: 'integer',
    why: '365 Tage : 29,5 Tage ≈ 12,4. Gerundet sind das 12 Vollmonde.',
    know: 'Die Mondphasen wiederholen sich etwa alle 29,5 Tage. Weil ein Jahr 365 Tage hat, gibt es meist 12, manchmal 13 Vollmonde.',
  }),
  val({
    key: 'sme:groesse',
    q: 'Die Sonne hat einen Durchmesser von etwa 1 400 000 km, der Mond von etwa 3 500 km. Wie oft passt der Monddurchmesser in den Sonnendurchmesser?',
    value: 400,
    unit: 'mal',
    kind: 'integer',
    why: '1 400 000 km : 3 500 km = 400. Die Sonne ist rund 400-mal größer, aber auch etwa 400-mal weiter entfernt.',
    know: 'Sonne und Mond erscheinen am Himmel fast gleich groß, weil die Sonne zwar 400-mal größer, aber auch rund 400-mal weiter entfernt ist. Deshalb kann der Mond die Sonne bei einer Sonnenfinsternis genau verdecken.',
  }),
  mc({
    key: 'sme:jahreszeiten',
    q: 'Warum gibt es auf der Erde Jahreszeiten?',
    ok: 'Die Erdachse ist geneigt, daher fällt das Sonnenlicht im Lauf des Jahres unterschiedlich steil ein.',
    wrong: [
      'Die Erde ist im Sommer näher an der Sonne.',
      'Die Sonne wandert im Winter weiter von der Erde weg.',
      'Der Mond verdeckt im Winter die Sonne.',
    ],
    why: 'Die Neigung der Erdachse ändert im Jahr die Höhe der Sonne am Himmel. Im Sommer fällt das Licht steiler ein und erwärmt stärker.',
    know: 'Die Erde ist im Januar der Sonne sogar etwas näher als im Juli. Entscheidend für die Jahreszeiten ist die Neigung der Erdachse von etwa 23,4°.',
  }),
  mc({
    key: 'sme:tagnacht',
    q: 'Woher kommt der Wechsel von Tag und Nacht?',
    ok: 'Die Erde dreht sich einmal in 24 Stunden um ihre Achse.',
    wrong: [
      'Die Sonne umkreist die Erde einmal am Tag.',
      'Der Mond verdeckt nachts die Sonne.',
      'Die Sonne schaltet nachts ihr Licht aus.',
    ],
    why: 'Durch die Drehung der Erde wendet sich jeder Ort der Sonne zu und wieder von ihr ab.',
    know: 'Die Hälfte der Erde wird stets von der Sonne beleuchtet. Dreht sich die Erde, gelangt ein Ort vom Tag in die Nacht und umgekehrt.',
  }),
  mc({
    key: 'sme:erdschatten',
    q: 'Eine Mitschülerin sagt: „Die Mondphasen entstehen, weil die Erde ihren Schatten auf den Mond wirft.“ Was stimmt?',
    ok: 'Das ist falsch: Wir sehen je nach Stellung des Mondes mehr oder weniger von seiner beleuchteten Seite.',
    wrong: [
      'Das ist richtig, der Erdschatten wandert über den Mond.',
      'Das ist richtig, aber nur bei Neumond.',
      'Das ist falsch: Wolken verdecken den Mond im Lauf des Monats unterschiedlich stark.',
    ],
    why: 'Der Erdschatten trifft den Mond nur bei einer Mondfinsternis. Die Phasen entstehen, weil man von der Erde aus verschieden große Teile der beleuchteten Mondhälfte sieht.',
    know: 'Von der Sonne wird immer die eine Hälfte des Mondes beleuchtet. Je nach Stellung von Sonne, Erde und Mond sehen wir davon mehr oder weniger.',
  }),
  mc({
    key: 'sme:sichel',
    q: 'In Dresden siehst du abends eine Mondhälfte, deren rechte Seite hell ist. Welche Phase ist das?',
    ok: 'zunehmender Mond (erstes Viertel)',
    wrong: ['abnehmender Mond (letztes Viertel)', 'Vollmond', 'Neumond'],
    why: 'Auf der Nordhalbkugel ist beim zunehmenden Mond die rechte Seite beleuchtet, beim abnehmenden die linke.',
    know: 'Beim zunehmenden Mond wird auf der Nordhalbkugel der Beleuchtungsanteil von rechts her größer. Beim abnehmenden Mond schrumpft er von rechts her, sodass nur die linke Seite hell bleibt.',
  }),
  order({
    key: 'sme:zeitspannen',
    q: 'Ordne die Vorgänge nach der Dauer, den kürzesten zuerst.',
    items: [
      'einmal Drehung der Erde um die eigene Achse',
      'Mondphasenzyklus (Neumond bis Neumond)',
      'Umlauf der Erde um die Sonne',
    ],
    why: 'Die Erde dreht sich in etwa einem Tag, der Mondphasenzyklus dauert rund 29,5 Tage, ein Sonnenumlauf rund 365 Tage.',
    know: 'Tag, Monat und Jahr beruhen auf Bewegungen im Sonnensystem. Die Drehung der Erde dauert einen Tag, der Mondphasenzyklus etwa einen Monat, der Sonnenumlauf ein Jahr.',
  }),
  pairs({
    key: 'sme:zeiten',
    q: 'Welche Zeitspanne gehört zu welchem Vorgang? Ordne zu.',
    pairs: [
      ['ca. 24 Stunden', 'Die Erde dreht sich einmal um ihre Achse.'],
      ['ca. 29,5 Tage', 'Zeit von Vollmond bis zum nächsten Vollmond'],
      ['ca. 365 Tage', 'Die Erde umrundet die Sonne einmal.'],
      ['ca. 12 Stunden', 'Tageslänge zur Tagundnachtgleiche im Frühling'],
    ],
    extra: ['ca. 7 Tage für den Umlauf des Mondes'],
    why: 'Die Zeitspannen ergeben sich aus den Bewegungen von Erde und Mond.',
    know: 'Zum Frühlings- und Herbstbeginn sind Tag und Nacht überall auf der Erde ungefähr gleich lang. Die Erde braucht für einen Sonnenumlauf rund 365 Tage.',
  }),
  mc({
    key: 'sme:gebundene-rotation',
    q: 'Wir sehen von der Erde aus immer dieselbe Seite des Mondes. Warum?',
    ok: 'Der Mond dreht sich in derselben Zeit einmal um sich selbst, in der er die Erde umrundet.',
    wrong: [
      'Der Mond dreht sich überhaupt nicht.',
      'Die Rückseite des Mondes ist unbeleuchtet.',
      'Die Erde dreht sich mit dem Mond mit.',
    ],
    why: 'Eigendrehung und Umlauf dauern etwa gleich lang, deshalb bleibt die gleiche Seite zur Erde gerichtet.',
    know: 'Die Rückseite des Mondes wird von der Sonne genauso beleuchtet wie die Vorderseite. Wir sehen sie nur nicht von der Erde aus.',
  }),
  mc({
    key: 'sme:nicht-monatlich',
    q: 'Der Mond umrundet die Erde einmal im Monat. Warum gibt es trotzdem nicht jeden Monat eine Sonnen- und Mondfinsternis?',
    ok: 'Die Mondbahn ist gegen die Erdbahn leicht geneigt, meist liegen Sonne, Erde und Mond nicht genau auf einer Linie.',
    wrong: [
      'Der Mond ist für Finsternisse zu klein.',
      'Die Sonne ist manchmal zu hell, um verdeckt zu werden.',
      'Finsternisse gibt es nur bei Halbmond.',
    ],
    why: 'Finsternisse brauchen eine Stellung auf einer Geraden. Wegen der Neigung der Mondbahn liegen die drei Körper meist etwas oberhalb oder unterhalb dieser Linie.',
    know: 'Die Mondbahn ist um etwa 5° gegen die Erdbahn geneigt. Nur wenn Neu- oder Vollmond zugleich nahe der Schnittlinie der Bahnebenen liegt, kommt es zur Finsternis.',
  }),
  mc({
    key: 'sme:blutmond',
    q: 'Bei einer totalen Mondfinsternis erscheint der Mond oft rötlich statt völlig dunkel. Woran liegt das?',
    ok: 'Die Lufthülle der Erde bricht rotes Licht in den Erdschatten hinein.',
    wrong: [
      'Der Mond leuchtet bei Finsternis von selbst rot.',
      'Der Erdschatten ist rot gefärbt.',
      'Die Sonne wird bei Finsternis rot.',
    ],
    why: 'Die Atmosphäre lenkt rotes Sonnenlicht um die Erde herum in den Kernschatten. Dieses schwache rote Licht beleuchtet den Mond.',
    know: 'Blaues Licht wird in der Atmosphäre stärker gestreut, rotes wird gebrochen und gelangt in den Schatten der Erde. Das gleiche Prinzip macht den Himmel bei Sonnenuntergang rot.',
  }),
  mc({
    key: 'sme:sicherheit',
    q: 'Wie beobachtet man eine Sonnenfinsternis sicher?',
    ok: 'Mit einer speziellen Finsternisbrille oder indirekt über eine Projektion',
    wrong: [
      'Mit einer normalen Sonnenbrille, wenn man nur kurz hinsieht',
      'Mit bloßem Auge, solange die Sonne teilweise verdeckt ist',
      'Durch ein Fernglas ohne Filter',
    ],
    why: 'Auch bei teilweiser Verdeckung ist die Sonne gefährlich hell. Nur geprüfte Filter oder Projektion schützen die Augen.',
    know: 'Das gebündelte Sonnenlicht kann die Netzhaut dauerhaft schädigen, auch wenn der Schmerz fehlt. Normale Sonnenbrillen schützen dagegen nicht ausreichend.',
  }),
  classify({
    key: 'sme:finsternisse',
    q: 'Ordne jede Aussage der passenden Finsternis zu.',
    slots: ['Sonnenfinsternis', 'Mondfinsternis'],
    items: [
      ['Der Schatten des Mondes trifft die Erde.', 0],
      ['Der Mond steht im Schatten der Erde.', 1],
      ['Sie tritt bei Neumond auf.', 0],
      ['Sie tritt bei Vollmond auf.', 1],
      ['Man sieht sie von der gesamten Nachtseite der Erde.', 1],
      ['Totalität ist nur in einem schmalen Streifen zu sehen.', 0],
    ],
    why: 'Bei einer Sonnenfinsternis steht der Mond zwischen Sonne und Erde, bei einer Mondfinsternis steht die Erde zwischen Sonne und Mond.',
    know: 'Der Mondschatten ist klein und überstreicht nur einen schmalen Streifen der Erde. Der Erdschatten ist groß genug, um den Mond ganz zu verdunkeln, deshalb sieht man ihn auf der ganzen Nachtseite.',
  }),
)

export const PHYSIK_K6_LB1_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k6-lb1-lichtquellen__neu': lichtquellenNeu,
  'ph-k6-lb1-lichtverschmutzung': lichtverschmutzung,
  'ph-k6-lb1-lichtdurchlaessigkeit': lichtdurchlaessigkeit,
  'ph-k6-lb1-ausbreitung__neu': ausbreitungNeu,
  'ph-k6-lb1-schatten__neu': schattenNeu,
  'ph-k6-lb1-kernschatten__neu': kernschattenNeu,
  'ph-k6-lb1-lampenposition__neu': lampenpositionNeu,
  'ph-k6-lb1-lichtstrahl__neu': lichtstrahlNeu,
  'ph-k6-lb1-spiegel__neu': spiegelNeu,
  'ph-k6-lb1-winkelspiegel': winkelspiegel,
  'ph-k6-lb1-brechung__neu': brechungNeu,
  'ph-k6-lb1-sammellinse': sammellinse,
  'ph-k6-lb1-optische-geraete': optischeGeraete,
  'ph-k6-lb1-digitalbild': digitalbild,
  'ph-k6-lb1-sonne-mond-erde__neu': sonneMondErdeNeu,
}
