/**
 * Biologie-Ergänzungspool, Gruppe OekoEvo (Katalog: docs/lehrplan-mapping/biologie-ergaenzung-katalog.md).
 * Einträge: { id: 'bio-erg-<slug>', title, level, generate }; dedupeKey je Aufgabe 'bio:erg:<slug>:<fakt>'.
 * Freigegeben am 19.12.2026 (BIOLOGIE_ERG_RELEASED_IDS).
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben. Schlüssel `k`: Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Evolution ohne finale Formulierungen. Keine Bilder (nur Widgets ohne Fremdbilder).
 */
import type { Rng } from '../lib/rng'
import {
  bioFw,
  classifySlotsTask,
  clozeBlanksTask,
  matchTermsTask,
  mcTask,
  multiPickTask,
  shuffle,
  sortChronologyTask,
} from './biologieHelpers'
import type { BiologieErgTopic } from './biologieErgaenzung'
import { causeEffectTask, mixedVariants, stopwatchTask, textTask, valueTask } from './taskHelpers'
import { cdSamplesFromFunction, curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import { foodWebTask, type FoodWebTaskInput } from './foodWebTaskHelpers'
import { idKeyTask, type IdKeyTaskInput } from './idKeyTaskHelpers'
import type { StopwatchTaskInput } from './measureTaskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

/** Werkzeugkasten je Thema: `slug` = Katalog-Slug (ID ohne `bio-erg-`). */
function bank(slug: string, quelle: string, url: string) {
  const id = (k: string) => `bio:erg:${slug}:${k}`
  const fact = (k: string) => id(k.split('~')[0]!)
  const fw = (t: string) => bioFw(t, quelle, url)
  const ids = (k: string) => ({ dedupeKey: id(k), contentIds: [fact(k)] })
  return {
    mc:
      (k: string, q: string, correct: string, wrong: string[], e: string, w: string): Gen =>
      (rng) =>
        mcTask(rng, { question: q, correct, wrong, explanation: e, fachwissen: fw(w), ...ids(k) }),
    multi:
      (k: string, q: string, correct: string[], wrong: string[], e: string, w: string): Gen =>
      (rng) =>
        multiPickTask(rng, { question: q, correct, wrong, explanation: e, fachwissen: fw(w), ...ids(k) }),
    match:
      (k: string, q: string, terms: string[], meanings: string[], distractor: string, e: string, w: string): Gen =>
      (rng) =>
        matchTermsTask(rng, {
          question: q,
          terms,
          meanings,
          distractor,
          solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
          explanation: e,
          fachwissen: fw(w),
          ...ids(k),
        }),
    /** items: [Text, Index des Fachs]. Mit weniger Fächern als Einträgen = Aussage → Kategorie. */
    classify:
      (
        k: string,
        q: string,
        slotLabels: string[],
        items: Array<[string, number]>,
        e: string,
        w: string,
        distractors: string[] = [],
      ): Gen =>
      (rng) =>
        withIds(
          classifySlotsTask(rng, {
            question: q,
            slotLabels,
            itemLabels: items.map((i) => i[0]),
            correctSlots: items.map((i) => i[1]),
            distractors,
            solution: items.map((i) => `${i[0]} → ${slotLabels[i[1]]}`).join('; '),
            explanation: e,
            fachwissen: fw(w),
          }),
          ids(k),
        ),
    cause:
      (
        k: string,
        q: string,
        pairs: Array<[string, string]>,
        distractorEffects: string[],
        e: string,
        w: string,
        leftTitle?: string,
        rightTitle?: string,
      ): Gen =>
      (rng) => {
        const left = pairs.map((p, i) => ({ id: `c${i}`, label: p[0] }))
        const core = pairs.map((p, i) => ({ id: `e${i}`, label: p[1] }))
        const dis = distractorEffects.map((label, i) => ({ id: `x${i}`, label }))
        const links: Record<string, string> = {}
        pairs.forEach((_, i) => {
          links[`c${i}`] = `e${i}`
        })
        return causeEffectTask({
          question: q,
          left,
          right: shuffle(rng, [...core, ...dis]),
          correctLinks: links,
          solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
          explanation: e,
          fachwissen: fw(w),
          ...(leftTitle ? { leftTitle } : {}),
          ...(rightTitle ? { rightTitle } : {}),
          ...ids(k),
        })
      },
    /** labels in der RICHTIGEN Reihenfolge angeben; die App mischt. */
    sort:
      (k: string, q: string, labels: string[], e: string, w: string): Gen =>
      (rng) =>
        sortChronologyTask(rng, {
          question: q,
          labels,
          solution: labels.join(' → '),
          explanation: e,
          fachwissen: fw(w),
          ...ids(k),
        }),
    cloze:
      (k: string, q: string, template: string, accepted: string[][], e: string, w: string): Gen =>
      () =>
        clozeBlanksTask({
          question: q,
          template,
          accepted,
          solution: accepted.map((a) => a[0]).join(', '),
          explanation: e,
          fachwissen: fw(w),
          ...ids(k),
        }),
    curve:
      (k: string, w: string, input: Omit<CurveDrawTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...curveDrawTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    stopRead:
      (k: string, w: string, input: Omit<StopwatchTaskInput, 'mode' | 'dedupeKey'>): Gen =>
      () => ({
        ...stopwatchTask({ ...input, mode: 'read', dedupeKey: id(k) }),
        fachwissen: fw(w),
        contentIds: [fact(k)],
      }),
    key:
      (k: string, w: string, input: Omit<IdKeyTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...idKeyTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    web:
      (k: string, w: string, input: Omit<FoodWebTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...foodWebTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    text:
      (k: string, q: string, accepted: string[], solution: string, e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution, explanation: e, fachwissen: fw(w), ...ids(k) }),
    calc:
      (
        k: string,
        q: string,
        value: number,
        answerKind: 'integer' | 'decimal',
        unit: string,
        solution: string,
        e: string,
        w: string,
      ): Gen =>
      () => ({
        ...valueTask({
          question: q,
          answerKind,
          unit,
          value,
          solution,
          explanation: e,
          fachwissen: fw(w),
          dedupeKey: id(k),
        }),
        contentIds: [fact(k)],
      }),
  }
}

function withIds(t: Task, o: { dedupeKey: string; contentIds: string[] }): Task {
  return { ...t, dedupeKey: o.dedupeKey, contentIds: o.contentIds }
}

const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

const WIKI_OEKOSYSTEM = 'https://de.wikipedia.org/wiki/%C3%96kosystem'

// ═══ 1 · Erschließungsfeld Wechselwirkungen (hs) ═════════════════════════════

const ef = bank('ef-wechselwirkungen', 'Wikipedia: Ökosystem', WIKI_OEKOSYSTEM)

const EF_WECHSELWIRKUNGEN = gen(
  ef.classify(
    'abiot-biot',
    'Jedes Lebewesen wird von seiner Umwelt beeinflusst. Ordne jedem Einfluss die passende Gruppe zu.',
    ['Abiotischer Faktor', 'Biotischer Faktor'],
    [
      ['Lichtstärke am Standort', 0],
      ['Fressfeinde einer Art', 1],
      ['Feuchtigkeit des Bodens', 0],
      ['Konkurrenz um Nahrung', 1],
      ['Lufttemperatur', 0],
      ['Krankheitserreger', 1],
    ],
    'Abiotische Faktoren stammen aus der unbelebten Natur, zum Beispiel Licht, Wasser und Temperatur. Biotische Faktoren gehen von anderen Lebewesen aus.',
    'Zur Umwelt eines Lebewesens gehören sowohl die Bedingungen der unbelebten Natur als auch alle anderen Lebewesen in der Umgebung. Beide Arten von Einflüssen wirken gleichzeitig und bestimmen, wo eine Art vorkommen kann.',
  ),
  ef.classify(
    'variablen',
    'Kressesamen werden in zwei Schalen ausgesät. Eine Schale steht hell, die andere dunkel. Ordne zu, was im Versuch verändert wird, was gleich bleibt und was gemessen wird.',
    ['Wird verändert', 'Bleibt gleich', 'Wird gemessen'],
    [
      ['Helligkeit der Schale', 0],
      ['Höhe der Keimlinge nach 6 Tagen', 2],
      ['Erde in beiden Schalen', 1],
      ['Wassermenge je Tag', 1],
      ['Anzahl gekeimter Samen', 2],
      ['Temperatur im Raum', 1],
    ],
    'Bei einem aussagekräftigen Versuch wird nur eine Bedingung verändert. Alle anderen Bedingungen hält man gleich, sonst weiß man nicht, welche Ursache den Unterschied bewirkt.',
    'Ein Versuch beantwortet eine genau gestellte Frage. Dazu legt man fest, welche Größe man absichtlich ändert und welche Größe man als Ergebnis beobachtet und notiert.',
  ),
  ef.cause(
    'wirkungsgefuege',
    'In Lebensgemeinschaften beeinflusst eine Veränderung viele andere Größen. Ordne jeder Veränderung die wahrscheinlichste Folge zu. Eine Folge passt zu keiner Veränderung.',
    [
      ['Im Sommer fällt wochenlang kein Regen', 'Der Boden trocknet aus und Pflanzen wachsen schlechter'],
      ['Die Zahl der Feldmäuse steigt stark an', 'Mäusebussarde und Füchse finden mehr Nahrung'],
      ['Ein dichter Wald wird stark aufgelichtet', 'Am Boden fällt mehr Licht und mehr Kräuter wachsen'],
    ],
    ['Die Pflanzen im Wald benötigen kein Wasser mehr'],
    'Umweltfaktoren und Lebewesen stehen in Wechselwirkung. Eine Änderung bei einem Faktor wirkt sich meist auf mehrere andere Glieder des Gefüges aus.',
    'In einem Ökosystem hängen Pflanzen, Tiere und unbelebte Faktoren eng zusammen. Veränderungen wirken sich deshalb über mehrere Stufen aus.',
    'Veränderung',
    'Folge',
  ),
  ef.sort(
    'versuchsplan',
    'Ein Versuch soll klären, ob Kressesamen im Dunkeln anders wachsen als im Hellen. Bringe die Arbeitsschritte in die richtige Reihenfolge.',
    [
      'Eine Frage zum Wachstum aufschreiben',
      'Eine begründete Vermutung aufstellen',
      'Den Versuch planen und nur eine Bedingung verändern',
      'Den Versuch durchführen und Messwerte notieren',
      'Die Werte auswerten und mit der Vermutung vergleichen',
    ],
    'Man beginnt mit der Frage und der Vermutung, plant dann den Versuch, führt ihn durch und wertet ihn aus. Erst die Auswertung zeigt, ob die Vermutung stimmt.',
    'Naturwissenschaftliches Arbeiten folgt einem festen Weg von der Frage bis zur Auswertung. So lassen sich Ergebnisse nachvollziehen und von anderen wiederholen.',
  ),
  ef.curve(
    'curve-kresse',
    'Messwerte werden in einem Diagramm dargestellt: Auf der waagerechten Achse steht die Zeit, auf der senkrechten Achse die gemessene Größe. Zwischen den Messpunkten verbindet man die Werte zu einer Kurve.',
    {
      question:
        'Im Versuch wurde die Höhe der Kresse in der hellen Schale gemessen: Tag 0: 0 cm, Tag 2: 1 cm, Tag 4: 3 cm, Tag 6: 6 cm, Tag 8: 8 cm. Zeichne das Diagramm der Messreihe.',
      xAxis: { min: 0, max: 8, step: 1, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Höhe h in cm' },
      target: {
        type: 'samples',
        points: [
          [0, 0],
          [2, 1],
          [4, 3],
          [6, 6],
          [8, 8],
        ],
      },
      tolerance: { abs: 1 },
      features: [{ type: 'monotonic', dir: 'increasing', from: 0, to: 8, minChange: 5 }],
      solution: 'Kurve durch die Punkte (0|0), (2|1), (4|3), (6|6) und (8|8).',
      explanation: 'Die Kresse wächst in der hellen Schale von Tag zu Tag etwas schneller. Die Höhe nimmt dabei nie ab.',
    },
  ),
  ef.calc(
    'mittelwert',
    'Vier gleiche Bohnenkeimlinge wachsen unter denselben Bedingungen. Nach einer Woche sind sie 10 cm, 12 cm, 14 cm und 12 cm hoch. Wie groß ist die mittlere Höhe?',
    12,
    'integer',
    'cm',
    '12 cm',
    'Man addiert alle Werte (10 + 12 + 14 + 12 = 48) und teilt durch die Anzahl der Messungen (48 : 4 = 12).',
    'Einzelne Messwerte streuen auch bei gleichen Bedingungen. Der Mittelwert aus mehreren Messungen ist deshalb zuverlässiger als ein einzelner Wert.',
  ),
  ef.calc(
    'sonne-schatten',
    'An einem Sommertag misst ein Schüler in der Sonne 24 °C und im Schatten 17 °C. Wie groß ist der Unterschied?',
    7,
    'integer',
    '°C',
    '7 °C',
    'Man bildet die Differenz: 24 °C − 17 °C = 7 °C.',
    'Die Temperatur kann auf kleinem Raum stark schwanken. Sonne und Schatten schaffen innerhalb eines Gartens verschiedene Lebensbedingungen.',
  ),
  ef.web(
    'kette-wiese',
    'Die Lebewesen einer Wiese sind durch Fressen und Gefressenwerden verbunden. Auf einem Wassergraben am Rand leben Frösche und Schlangen.',
    {
      question: 'Zeichne eine Nahrungskette von der Wiese bis zur Ringelnatter.',
      variant: 'chain',
      nodes: [
        { id: 'gras', label: 'Gras' },
        { id: 'heu', label: 'Heuschrecke' },
        { id: 'frosch', label: 'Grasfrosch' },
        { id: 'natter', label: 'Ringelnatter' },
      ],
      solution: 'Gras → Heuschrecke → Grasfrosch → Ringelnatter',
      explanation: 'Die Heuschrecke frisst Gras, der Grasfrosch frisst die Heuschrecke und die Ringelnatter frisst den Frosch. Der Pfeil zeigt jeweils zum Fresser.',
    },
  ),
  ef.match(
    'beziehungen',
    'Zwischen Lebewesen bestehen verschiedene Beziehungen. Ordne jeder Beziehung das passende Beispiel zu. Ein Beispiel passt zu keiner Beziehung.',
    ['Räuber und Beute', 'Konkurrenz', 'Symbiose'],
    [
      'Ein Fuchs fängt eine Feldmaus',
      'Zwei Pflanzenarten nehmen sich gegenseitig das Licht weg',
      'Knöllchenbakterien leben in den Wurzeln einer Erbse',
    ],
    'Ein Stein erwärmt sich in der Sonne',
    'Beim Räuber-Beute-Verhältnis frisst ein Tier das andere. Bei Konkurrenz brauchen zwei Lebewesen dasselbe knappe Gut, bei der Symbiose nützt das Zusammenleben beiden Partnern.',
    'Lebewesen beeinflussen sich auf unterschiedliche Weise. Manche Beziehungen schaden einem Partner, andere sind für beide Seiten von Vorteil.',
  ),
  ef.mc(
    'waldboden',
    'Im Sommer wachsen in einem dichten Buchenwald am Boden nur wenige Kräuter. Welche Erklärung passt am besten?',
    'Die dichten Baumkronen halten viel Licht ab',
    [
      'Die Kräuter werden dort von Rehen kahl gefressen',
      'Im Wald ist es im Sommer zu kalt für Pflanzen',
      'Der Waldboden ist im Sommer völlig ausgetrocknet',
    ],
    'Für die Fotosynthese brauchen Pflanzen Licht. Unter dem geschlossenen Blätterdach kommt davon nur wenig am Boden an.',
    'Pflanzen unterscheiden sich in ihren Ansprüchen an Licht, Wasser und Boden. Auf dem Waldboden wachsen vor allem Arten, die dort ihre Bedingungen finden.',
  ),
  ef.multi(
    'wasser-messreihe',
    'Drei gleiche Bohnenpflanzen stehen bei gleicher Wärme und gleichem Licht. Sie erhalten täglich 10 ml, 40 ml oder 150 ml Wasser. Nach zehn Tagen sind sie 6 cm, 14 cm und 5 cm hoch. Welche Schlüsse sind nach dieser Messreihe berechtigt?',
    ['Die Pflanze mit 40 ml wuchs am besten', 'Zu wenig und zu viel Wasser bremsen das Wachstum'],
    [
      'Je mehr Wasser, desto höher wächst die Pflanze',
      'Wasser hat keinen Einfluss auf die Höhe der Pflanze',
      'Das Ergebnis gilt genauso für alle anderen Pflanzenarten',
    ],
    'Die mittlere Wassermenge brachte den größten Zuwachs. Bei Dauernässe fehlt den Wurzeln Sauerstoff, zu wenig Wasser bremst die Stoffaufnahme.',
    'Aus einer Messreihe darf man nur Schlüsse ziehen, die die Daten stützen. Ergebnisse mit einer Pflanzenart lassen sich nicht ohne Prüfung auf andere übertragen.',
  ),
  ef.mc(
    'wiederholung',
    'Warum führt man einen Versuch mit mehreren gleichen Ansätzen durch?',
    'Zufällige Abweichungen fallen dann weniger ins Gewicht',
    [
      'Dann wird die Vermutung sicher bestätigt',
      'Dann sind keine Messwerte mehr aufzuschreiben',
      'Dann erhält man bei allen Ansätzen dieselbe Zahl',
    ],
    'Bei mehreren Ansätzen gleichen sich zufällige Unterschiede zwischen einzelnen Pflanzen oder Messungen teilweise aus. Das macht das Ergebnis verlässlicher.',
    'Kein Lebewesen gleicht dem anderen genau, und jede Messung hat kleine Ungenauigkeiten. Wiederholungen helfen, Zufall von echten Wirkungen zu unterscheiden.',
  ),
  ef.mc(
    'kontrolle',
    'In einem Versuch steht ein Topf unter normalen Bedingungen, an ihm wird nichts verändert. Wozu dient dieser Vergleichsansatz?',
    'Man erkennt, ob die veränderte Bedingung eine Wirkung hat',
    [
      'Man spart dadurch Zeit bei der Auswertung',
      'Man ersetzt damit die Messung an den anderen Töpfen',
      'Man erhält so immer das erwartete Ergebnis',
    ],
    'Ohne Vergleichsansatz weiß man nicht, wie die Pflanze ohne Veränderung gewachsen wäre. Erst der Vergleich zeigt, was die veränderte Bedingung bewirkt.',
    'Der Vergleichsansatz wird Kontrolle genannt. Er hat in jeder Hinsicht dieselben Bedingungen wie die anderen Ansätze, nur die untersuchte Größe wird nicht verändert.',
  ),
  ef.text(
    'symbiose',
    'Knöllchenbakterien leben in den Wurzeln von Erbsen. Die Pflanze versorgt sie mit Zucker, die Bakterien liefern ihr Stickstoffverbindungen. Wie heißt eine solche Beziehung, von der beide Partner Vorteile haben?',
    ['Symbiose', 'Mutualismus'],
    'Symbiose',
    'Beide Partner ziehen Nutzen aus dem Zusammenleben: Die Pflanze erhält Stickstoff, die Bakterien erhalten Nahrung.',
    'Zwischen Lebewesen bestehen verschiedene Beziehungen. Manche schaden einem Partner, bei anderen tauschen beide Seiten Stoffe aus und haben dadurch Vorteile.',
  ),
  ef.sort(
    'trockenheit',
    'Eine lange Trockenzeit wirkt sich auf ein Ökosystem aus. Bringe die Folgen in eine sinnvolle Reihenfolge.',
    [
      'Es regnet über Wochen nicht',
      'Der Boden trocknet aus',
      'Pflanzen welken und wachsen kaum noch',
      'Pflanzenfresser finden weniger Nahrung',
    ],
    'Die Ursache steht am Anfang, die Folgen reichen über Boden und Pflanzen bis zu den Pflanzenfressern. Jede Stufe hängt von der vorherigen ab.',
    'Ein Wirkungsgefüge zeigt, wie Veränderungen über mehrere Stufen weitergegeben werden. Die Nahrungsgrundlage aller Tiere sind letztlich Pflanzen.',
  ),
)

// ═══ 2 · Umweltfaktoren messen und protokollieren (hs) ═══════════════════════

const um = bank('umweltfaktoren-messen-protokollieren', 'Wikipedia: Umweltfaktor', 'https://de.wikipedia.org/wiki/Umweltfaktor')

/** Tagesgang der Lufttemperatur: Minimum 12 °C um 5 Uhr, Maximum 27 °C um 15 Uhr, 15 °C um Mitternacht. */
const tagesgangTemp = (t: number): number => {
  const ease = (a: number, b: number, u: number) => a + ((b - a) * (1 - Math.cos(Math.PI * u))) / 2
  if (t <= 5) return ease(15, 12, t / 5)
  if (t <= 15) return ease(12, 27, (t - 5) / 10)
  return ease(27, 15, (t - 15) / 9)
}

const UMWELTFAKTOREN_MESSEN = gen(
  um.match(
    'geraet-faktor',
    'Welches Messgerät misst welchen Umweltfaktor? Ordne zu. Ein Faktor wird mit keinem der Geräte gemessen.',
    ['Thermometer', 'Luxmeter', 'Indikatorpapier', 'Feuchtemessgerät'],
    ['Lufttemperatur in °C', 'Lichtstärke in Lux', 'pH-Wert einer Bodenlösung', 'Feuchtigkeit des Bodens'],
    'Windgeschwindigkeit in m/s',
    'Jeder Umweltfaktor braucht ein passendes Messgerät: Das Thermometer zeigt die Temperatur, das Luxmeter die Helligkeit, das Indikatorpapier färbt sich je nach pH-Wert und die Sonde erfasst die Bodenfeuchte.',
    'Abiotische Faktoren lassen sich mit einfachen Geräten messen. Nur gemessene Werte erlauben den Vergleich verschiedener Standorte.',
  ),
  um.calc(
    'thermometer-ablesen',
    'Ein Thermometer hat zwischen den Marken 20 °C und 30 °C fünf gleich große Skalenteile. Die Flüssigkeitssäule endet am dritten Teilstrich oberhalb der 20-°C-Marke. Welche Temperatur wird angezeigt?',
    26,
    'integer',
    '°C',
    '26 °C',
    'Fünf Skalenteile umfassen 10 °C, also steht ein Teilstrich für 2 °C. Drei Teilstriche über 20 °C ergeben 20 °C + 6 °C = 26 °C.',
    'Zum Ablesen bestimmt man zuerst, wie viele Grad ein Skalenteil umfasst. Dann zählt man von einer beschrifteten Marke aus weiter.',
  ),
  um.sort(
    'protokoll',
    'Zu einem Versuch gehört ein Protokoll. Ordne die Teile des Protokolls in der üblichen Reihenfolge.',
    ['Fragestellung', 'Material', 'Durchführung', 'Beobachtung', 'Auswertung'],
    'Das Protokoll hält fest, was gefragt wurde, womit gearbeitet wurde, wie vorgegangen wurde und was beobachtet wurde. Zum Schluss steht die Deutung der Ergebnisse.',
    'Ein Protokoll macht einen Versuch für andere nachvollziehbar. Sie sollen den Versuch genauso wiederholen können.',
  ),
  um.curve(
    'tagesgang',
    'Die Lufttemperatur ändert sich im Verlauf eines Tages. Sie ist meist am frühen Morgen am niedrigsten und am Nachmittag am höchsten.',
    {
      question:
        'An einem klaren Sommertag misst eine Klasse im Schulgarten die Lufttemperatur. Um 5 Uhr zeigt das Thermometer 12 °C (niedrigster Wert), um 15 Uhr 27 °C (höchster Wert) und um 24 Uhr 15 °C. Zeichne den Tagesgang der Temperatur.',
      xAxis: { min: 0, max: 24, step: 3, label: 'Uhrzeit in h' },
      yAxis: { min: 5, max: 30, step: 5, label: 'Temperatur in °C' },
      target: { type: 'samples', points: cdSamplesFromFunction(tagesgangTemp, 0, 24, 49) },
      keyXs: [5, 15],
      tolerance: { abs: 2 },
      features: [
        { type: 'maximum', x: 15, tol: 3 },
        { type: 'minimum', x: 5, tol: 3 },
      ],
      solution: 'Kurve mit dem Minimum von 12 °C um 5 Uhr und dem Maximum von 27 °C um 15 Uhr.',
      explanation: 'Nach Sonnenaufgang erwärmen sich Boden und Luft, bis am Nachmittag das Maximum erreicht ist. Danach kühlt es bis zum nächsten Morgen wieder ab.',
    },
  ),
  um.cause(
    'standort-vorkommen',
    'Standortbedingungen entscheiden mit, welche Arten dort wachsen. Ordne jeder Bedingung die passende Folge zu. Eine Folge passt zu keiner Bedingung.',
    [
      ['Sehr wenig Licht am Waldboden', 'Es wachsen schattenverträgliche Pflanzen wie Sauerklee'],
      ['Trockener, sonniger Sandboden', 'Es wachsen trockenheitsverträgliche Arten wie Heidekraut'],
      ['Dauernd feuchter Boden am Bachufer', 'Es wachsen Arten wie die Sumpfdotterblume'],
    ],
    ['Es wachsen nur Pflanzen ohne Wurzeln'],
    'Jede Art ist an bestimmte Bedingungen angepasst. Sie kommt nur dort vor, wo Licht, Wasser und Boden zu ihren Ansprüchen passen.',
    'Das Vorkommen einer Pflanzenart hängt von mehreren Umweltfaktoren zugleich ab. Mit Messgeräten lassen sich die Bedingungen eines Standorts vergleichen.',
    'Bedingung',
    'Folge',
  ),
  um.multi(
    'messfehler',
    'Welche Fehler können eine Temperaturmessung im Freien verfälschen?',
    [
      'Das Thermometer liegt in der prallen Sonne',
      'Der Wert wird abgelesen, bevor die Anzeige sich eingestellt hat',
      'Die Skala wird schräg von der Seite abgelesen',
    ],
    [
      'Die Messung wird zur selben Tageszeit wiederholt',
      'Das Thermometer bleibt während der Messung an derselben Stelle',
      'Der Wert wird sofort nach dem Ablesen notiert',
    ],
    'Direkte Sonne erwärmt das Messgerät selbst, und eine zu kurze Wartezeit liefert noch nicht den Endwert. Beim schrägen Ablesen entsteht ein Ablesefehler.',
    'Messwerte sind nie völlig genau. Sorgfältiges Arbeiten und gleiche Bedingungen bei jeder Messung halten die Fehler klein.',
  ),
  um.stopRead(
    'stoppuhr-thermometer',
    'Zeitmessungen gehören zum Messen von Umweltfaktoren. Man liest die Zeit an der Stoppuhr genau ab und notiert sie mit Einheit.',
    {
      question:
        'Ein Thermometer wird aus dem Klassenraum in einen Bach getaucht. Die Stoppuhr zeigt, wann sich die Anzeige nicht mehr verändert. Lies die Zeit ab.',
      value: 47.4,
      solution: 'Die Anzeige hat sich nach 47,4 s eingestellt.',
      explanation: 'Die Stoppuhr zeigt 47,4 s. Erst nach dieser Wartezeit darf man die Temperatur ablesen.',
    },
  ),
  um.calc(
    'bodenfeuchte-mittel',
    'An vier Stellen einer Wiese wird die Bodenfeuchte gemessen: 22 %, 30 %, 26 % und 30 %. Wie groß ist der Mittelwert?',
    27,
    'integer',
    '%',
    '27 %',
    'Die Summe beträgt 22 + 30 + 26 + 30 = 108. Geteilt durch 4 ergibt das 27.',
    'Der Boden ist selten überall gleich feucht. Mehrere Messstellen und der Mittelwert beschreiben die Fläche besser als ein einzelner Wert.',
  ),
  um.mc(
    'mehrfach-messen',
    'Warum misst man an jedem Standort mehrmals und bildet den Mittelwert?',
    'Einzelne Ausreißer fallen weniger ins Gewicht',
    [
      'Die Messgeräte zeigen sonst keine Werte an',
      'Das Messergebnis fällt dann immer höher aus',
      'Die Messungen dauern sonst zu kurz für ein Protokoll',
    ],
    'Ein einzelner Wert kann zufällig zu hoch oder zu niedrig sein. Der Mittelwert aus mehreren Messungen gleicht solche Abweichungen aus.',
    'Messungen unterliegen Zufallsschwankungen. Wiederholungen machen sichtbar, wie stark die Werte streuen.',
  ),
  um.classify(
    'ph-bereich',
    'Der pH-Wert beschreibt, wie sauer oder alkalisch eine Lösung ist. Ordne jedem pH-Wert den passenden Bereich zu.',
    ['Sauer', 'Neutral', 'Alkalisch'],
    [
      ['pH 4', 0],
      ['pH 7', 1],
      ['pH 9', 2],
      ['pH 5,5', 0],
      ['pH 8', 2],
    ],
    'Werte unter 7 sind sauer, genau 7 ist neutral und Werte über 7 sind alkalisch. Je weiter ein Wert von 7 entfernt liegt, desto stärker ist die Wirkung.',
    'Der pH-Wert des Bodens beeinflusst, welche Pflanzen dort wachsen. Moor- und Heideböden sind sauer, Kalkböden eher alkalisch.',
  ),
  um.calc(
    'lichtanteil',
    'Ein Luxmeter zeigt auf einer Wiese 40 000 lx und im Wald 2 000 lx (Werte in dieser Aufgabe gegeben). Wie viel Prozent des Lichts der Wiese kommen im Wald an?',
    5,
    'integer',
    '%',
    '5 %',
    'Man teilt den Wert im Wald durch den Wert auf der Wiese: 2 000 : 40 000 = 0,05. Das entspricht 5 %.',
    'Ein Blätterdach hält einen großen Teil des Sonnenlichts ab. Deshalb herrschen im Wald andere Lichtbedingungen als auf freier Fläche.',
  ),
  um.classify(
    'protokoll-teile',
    'Ein Klasse untersucht, ob die Lichtstärke die Zahl der Moosarten beeinflusst. Ordne jede Angabe dem passenden Teil des Protokolls zu.',
    ['Fragestellung', 'Durchführung', 'Beobachtung', 'Auswertung'],
    [
      ['Beeinflusst die Lichtstärke die Zahl der Moosarten?', 0],
      ['Das Luxmeter wurde waagerecht in 10 cm Höhe gehalten', 1],
      ['Um 11 Uhr zeigte das Gerät im Schatten 3 200 lx', 2],
      ['Im schattigen Bereich wuchsen mehr Moosarten, die Vermutung wurde bestätigt', 3],
      ['Der Boden wurde auf einer Fläche von 1 m² abgesucht', 1],
      ['Auf der sonnigen Fläche wurden zwei Moosarten gezählt', 2],
    ],
    'Die Frage steht am Anfang. Wie man vorgeht, gehört zur Durchführung, die gemessenen Werte zur Beobachtung und die Deutung zur Auswertung.',
    'Ein Protokoll trennt Beobachtung und Deutung. So lässt sich später prüfen, ob die Schlüsse zu den Messwerten passen.',
  ),
  um.mc(
    'temperatur-messen',
    'Wie misst man die Lufttemperatur an einem Standort möglichst genau?',
    'Im Schatten, in einem Meter Höhe, nach kurzer Wartezeit',
    [
      'In der Sonne, in einem Meter Höhe, nach kurzer Wartezeit',
      'Im Schatten, direkt über heißem Asphalt, nach kurzer Wartezeit',
      'Im Schatten, in einem Meter Höhe, ohne jede Wartezeit',
    ],
    'Die Lufttemperatur misst man im Schatten, damit Strahlung das Gerät nicht aufheizt. Die Anzeige braucht außerdem etwas Zeit, bis sie sich eingestellt hat.',
    'Bodennahe Luft wird von der Unterlage stark beeinflusst. Deshalb legt man für Vergleiche eine feste Messhöhe fest.',
  ),
  um.sort(
    'messablauf',
    'Du misst die Bodenfeuchte an einem Standort und vergleichst ihn mit einem zweiten. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Messgerät auswählen und prüfen',
      'Messstellen festlegen',
      'An jeder Stelle messen und den Wert notieren',
      'Den Mittelwert je Standort bilden',
      'Die Standorte vergleichen und deuten',
    ],
    'Man bereitet die Messung vor, misst an mehreren Stellen und fasst die Werte zusammen. Erst dann vergleicht man die Standorte.',
    'Vergleiche zwischen Standorten sind nur sinnvoll, wenn überall gleich gemessen wurde. Deshalb legt man Gerät und Messstellen vorher fest.',
  ),
  um.cloze(
    'protokoll-luecke',
    'Ergänze den Fachbegriff.',
    'Ein Protokoll enthält Fragestellung, Material, Durchführung, Beobachtung und ___.',
    [['Auswertung']],
    'Zum Abschluss deutet man die Beobachtungen und beantwortet die Fragestellung.',
    'Die einzelnen Teile eines Protokolls bauen aufeinander auf. Der letzte Teil verbindet die Messwerte mit der gestellten Frage.',
  ),
)

// ═══ 3 · Nahrungsnetze und Zeigerarten (hs) ══════════════════════════════════

const nz = bank('nahrungsnetze-zeigerarten', 'Wikipedia: Nahrungsnetz', 'https://de.wikipedia.org/wiki/Nahrungsnetz')

const NZ_COUPLETS: IdKeyTaskInput['couplets'] = [
  {
    id: '1',
    feature: 'Körperbau',
    a: { text: 'Wurmförmiger Körper ohne Beine', value: 'ohne Beine', taxon: 'tubifex' },
    b: { text: 'Körper mit Beinen', value: 'mit Beinen', goto: '2' },
  },
  {
    id: '2',
    feature: 'Beinpaare',
    a: { text: 'Mehr als drei Beinpaare', value: 'viele Beinpaare', goto: '3' },
    b: { text: 'Drei Beinpaare', value: 'drei Beinpaare', goto: '4' },
  },
  {
    id: '3',
    feature: 'Körperform',
    a: { text: 'Körper seitlich zusammengedrückt', value: 'seitlich schmal', taxon: 'flohkrebs' },
    b: { text: 'Körper von oben flachgedrückt', value: 'flach', taxon: 'assel' },
  },
  {
    id: '4',
    feature: 'Schwanzfäden',
    a: { text: 'Zwei Schwanzfäden am Hinterende', value: 'zwei Fäden', taxon: 'steinfliege' },
    b: { text: 'Drei Schwanzfäden am Hinterende', value: 'drei Fäden', taxon: 'eintagsfliege' },
  },
]

const NZ_TAXA: IdKeyTaskInput['taxa'] = [
  {
    id: 'tubifex',
    label: 'Schlammröhrenwurm',
    description: 'Ein rotes, fadenförmiges Tier ohne Beine, das mit dem Vorderende im Schlamm steckt.',
    traits: { Körperbau: 'ohne Beine' },
  },
  {
    id: 'flohkrebs',
    label: 'Bachflohkrebs',
    description: 'Ein etwa 1 cm langes Tier aus dem Bach mit vielen Beinpaaren, dessen Körper von der Seite her schmal erscheint und das sich zwischen Steinen und Laub bewegt.',
    traits: { Körperbau: 'mit Beinen', Beinpaare: 'viele Beinpaare', Körperform: 'seitlich schmal' },
  },
  {
    id: 'assel',
    label: 'Wasserassel',
    description: 'Ein graubraunes Tier mit sieben Beinpaaren und einem breiten, von oben flachgedrückten Körper, das am Gewässergrund Laub frisst.',
    traits: { Körperbau: 'mit Beinen', Beinpaare: 'viele Beinpaare', Körperform: 'flach' },
  },
  {
    id: 'steinfliege',
    label: 'Steinfliegenlarve',
    description: 'Eine flache Larve unter einem Stein im schnell fließenden Bach. Sie hat drei Beinpaare und am Hinterende zwei lange Fäden.',
    traits: { Körperbau: 'mit Beinen', Beinpaare: 'drei Beinpaare', Schwanzfäden: 'zwei Fäden' },
  },
  {
    id: 'eintagsfliege',
    label: 'Eintagsfliegenlarve',
    description: 'Eine schlanke Larve aus einem sauberen Bach mit drei Beinpaaren, blättchenförmigen Kiemen am Hinterleib und drei Fäden am Hinterende.',
    traits: { Körperbau: 'mit Beinen', Beinpaare: 'drei Beinpaare', Schwanzfäden: 'drei Fäden' },
  },
]

const NAHRUNGSNETZE_ZEIGERARTEN = gen(
  nz.web(
    'wiesennetz',
    'In einem Nahrungsnetz sind mehrere Nahrungsketten verbunden. Ein Tier kann mehrere Arten fressen und von mehreren Arten gefressen werden.',
    {
      question: 'Zeichne alle Fressbeziehungen des Wiesen-Nahrungsnetzes: Gras, Klee, Feldmaus, Feldhase, Rotfuchs und Mäusebussard.',
      variant: 'web',
      nodes: [
        { id: 'gras', label: 'Gras', level: 0, col: 1 },
        { id: 'klee', label: 'Klee', level: 0, col: 3 },
        { id: 'maus', label: 'Feldmaus', level: 1, col: 0.5 },
        { id: 'hase', label: 'Feldhase', level: 1, col: 3 },
        { id: 'fuchs', label: 'Rotfuchs', level: 2, col: 1.5 },
        { id: 'bussard', label: 'Mäusebussard', level: 2, col: 3.5 },
      ],
      edges: [
        ['gras', 'maus'],
        ['gras', 'hase'],
        ['klee', 'hase'],
        ['maus', 'fuchs'],
        ['hase', 'fuchs'],
        ['maus', 'bussard'],
      ],
      optionalEdges: [['klee', 'maus']],
      solution: 'Gras → Feldmaus, Gras → Feldhase, Klee → Feldhase, Feldmaus → Rotfuchs, Feldhase → Rotfuchs, Feldmaus → Mäusebussard',
      explanation: 'Die Pfeile zeigen vom Gefressenen zum Fresser. Die Feldmaus wird von zwei Arten gefressen, daher ist es ein Netz und keine einfache Kette.',
    },
  ),
  nz.web(
    'rollen-wald',
    'Im Wald erfüllen die Lebewesen verschiedene Aufgaben im Nahrungsnetz. Sie stellen Nährstoffe her, fressen andere Lebewesen oder zersetzen Totes.',
    {
      question: 'Ordne jedem Lebewesen seine Rolle im Nahrungsnetz des Waldes zu.',
      nodes: [
        { id: 'birke', label: 'Birke', level: 1, col: 0.5 },
        { id: 'raupe', label: 'Raupe', level: 0, col: 2 },
        { id: 'meise', label: 'Blaumeise', level: 3, col: 3.5 },
        { id: 'sperber', label: 'Sperber', level: 2, col: 1 },
        { id: 'wurm', label: 'Regenwurm', level: 0, col: 4 },
      ],
      roles: { birke: 'producer', raupe: 'consumer1', meise: 'consumer2', sperber: 'consumer3', wurm: 'decomposer' },
      solution: 'Birke: Produzent; Raupe: Konsument 1. Ordnung; Blaumeise: Konsument 2. Ordnung; Sperber: Konsument 3. Ordnung; Regenwurm: Destruent.',
      explanation: 'Die Birke baut Nährstoffe selbst auf. Die Raupe frisst Blätter, die Blaumeise frisst Raupen und der Sperber frisst Kleinvögel. Der Regenwurm zersetzt Falllaub.',
    },
  ),
  nz.mc(
    'ausfall-maus',
    'In einem Wiesen-Netz sterben die Feldmäuse durch eine Krankheit. Welche Folge ist wahrscheinlich?',
    'Mäusebussard und Fuchs müssen sich andere Beute suchen',
    [
      'Die Gräser auf der Wiese wachsen nicht mehr nach',
      'Die Zahl der Mäusebussarde steigt stark an',
      'Der Fuchs nimmt dadurch an Körpergröße zu',
    ],
    'Fällt eine Art im Netz aus, fehlt ihren Fressfeinden eine Nahrungsquelle. Hat ein Räuber mehrere Beutearten, kann er auf andere ausweichen.',
    'Nahrungsnetze machen Abhängigkeiten sichtbar. Je mehr Verbindungen ein Netz hat, desto besser lässt sich der Ausfall einer Art ausgleichen.',
  ),
  nz.classify(
    'zeigerarten',
    'Manche Arten zeigen durch ihr Vorkommen bestimmte Bedingungen an. Ordne jede Art dem passenden Standort zu.',
    ['Nährstoffreicher Boden', 'Saubere Luft', 'Sauberes, sauerstoffreiches Wasser'],
    [
      ['Brennnessel', 0],
      ['Schwarzer Holunder', 0],
      ['Bartflechte', 1],
      ['Bachflohkrebs', 2],
      ['Steinfliegenlarve', 2],
    ],
    'Brennnessel und Holunder wachsen vor allem auf stickstoffreichen Böden. Bartflechten vertragen Luftschadstoffe schlecht, Bachflohkrebse und Steinfliegenlarven brauchen viel Sauerstoff im Wasser.',
    'Manche Arten stellen hohe Ansprüche an ihre Umwelt und fehlen bei Belastung. Ihr Vorkommen oder Fehlen lässt daher Rückschlüsse auf Boden, Wasser oder Luft zu.',
  ),
  nz.key(
    'schluessel-eintagsfliege',
    'Mit einem Bestimmungsschlüssel lassen sich Kleintiere im Bach bestimmen. Aus den gefundenen Arten schließt man auf die Wasserqualität.',
    {
      question: 'Bestimme das Tier, das bei einer Bachuntersuchung gefunden wurde.',
      mode: 'walk',
      specimen: 'eintagsfliege',
      couplets: NZ_COUPLETS,
      taxa: NZ_TAXA,
      solution: 'Weg 1b → 2b → 4b: Eintagsfliegenlarve',
      explanation: 'Das Tier hat Beine (1b), drei Beinpaare (2b) und drei Schwanzfäden (4b).',
    },
  ),
  nz.key(
    'schluessel-assel',
    'Bei einem Bestimmungsschlüssel wählt man in jeder Nummer die Aussage, die zum Tier passt. Dabei zählt man nur sichtbare Merkmale wie Beine und Körperform.',
    {
      question: 'Bestimme das Tier, das in einem Laubhaufen am Gewässergrund gefunden wurde.',
      mode: 'walk',
      specimen: 'assel',
      couplets: NZ_COUPLETS,
      taxa: NZ_TAXA,
      solution: 'Weg 1b → 2a → 3b: Wasserassel',
      explanation: 'Das Tier hat Beine (1b), mehr als drei Beinpaare (2a) und einen von oben flachgedrückten Körper (3b).',
    },
  ),
  nz.cause(
    'eingriff-netz',
    'Eingriffe in ein Nahrungsnetz wirken sich auf andere Arten aus. Ordne jedem Eingriff die passende Folge zu. Eine Folge passt zu keinem Eingriff.',
    [
      ['Alle Rotfüchse eines Gebiets werden gejagt', 'Feldmäuse und Feldhasen vermehren sich stärker'],
      ['Ein Mittel tötet viele Insekten auf dem Feld', 'Insektenfresser wie Meisen finden weniger Nahrung'],
      ['Eine Wiese wird kahl gemäht', 'Pflanzenfresser verlieren Nahrung und Versteck'],
    ],
    ['Alle Pflanzen auf der Wiese wachsen schneller nach'],
    'Fällt ein Räuber aus, können seine Beutetiere zunehmen. Fehlt dagegen die Nahrung am Anfang der Kette, trifft das alle Tiere darüber.',
    'Jede Art ist durch Fressbeziehungen mit anderen verbunden. Eingriffe an einer Stelle wirken daher auf viele andere Arten.',
    'Eingriff',
    'Folge',
  ),
  nz.multi(
    'produzenten',
    'Welche Lebewesen sind Produzenten im Nahrungsnetz?',
    ['Gras', 'Algen', 'Löwenzahn'],
    ['Feldhase', 'Marienkäfer', 'Weinbergschnecke'],
    'Produzenten stellen mithilfe von Licht aus Kohlenstoffdioxid und Wasser organische Stoffe her. Tiere müssen diese Stoffe mit der Nahrung aufnehmen.',
    'Alle Nahrungsketten beginnen bei Lebewesen, die ihre Nährstoffe selbst aufbauen. Von ihnen hängt die Energieversorgung der übrigen Lebewesen ab.',
  ),
  nz.classify(
    'rollen',
    'Jedes Lebewesen hat in der Nahrungskette eine Rolle. Ordne zu.',
    ['Produzent', 'Konsument', 'Destruent'],
    [
      ['Weizen', 0],
      ['Kohlmeise', 1],
      ['Bakterien im Boden', 2],
      ['Heuschrecke', 1],
      ['Regenwurm', 2],
    ],
    'Produzenten bauen organische Stoffe auf, Konsumenten ernähren sich von anderen Lebewesen und Destruenten bauen Totes ab.',
    'Die drei Rollen bilden zusammen einen Kreislauf der Stoffe. Ohne Destruenten würden sich tote Reste ansammeln und Mineralstoffe fehlen.',
  ),
  nz.mc(
    'destruenten',
    'Welche Aufgabe haben Destruenten im Nahrungsnetz?',
    'Sie zersetzen tote Pflanzen und Tiere zu Mineralstoffen',
    [
      'Sie bauen mithilfe von Sonnenlicht Traubenzucker auf',
      'Sie fressen ausschließlich lebende Pflanzen',
      'Sie jagen die Tiere an der Spitze des Netzes',
    ],
    'Destruenten wie Bakterien, Pilze und viele Bodentiere ernähren sich von Totem. Dabei werden Mineralstoffe frei, die Pflanzen wieder aufnehmen.',
    'Auch am Ende jeder Nahrungskette bleibt etwas übrig, zum Beispiel Laub, Kot und tote Tiere. Diese Reste werden im Boden weiter verarbeitet.',
  ),
  nz.calc(
    'bachflohkrebse',
    'In einem Bach werden an drei Stellen 12, 9 und 15 Bachflohkrebse gezählt. Wie viele sind es im Mittel je Stelle?',
    12,
    'integer',
    'Tiere',
    '12 Tiere',
    'Die Summe beträgt 12 + 9 + 15 = 36. Geteilt durch 3 ergibt das 12.',
    'Eine Zählung an mehreren Stellen zeigt, wie häufig eine Art im Gewässer vorkommt. Der Mittelwert gleicht Zufallsunterschiede zwischen den Stellen aus.',
  ),
  nz.calc(
    'energie-stufe',
    'Von der Energie einer Stufe der Nahrungskette gelangen etwa 10 % in die nächste Stufe (Angabe in dieser Aufgabe). Die Pflanzen eines Feldes enthalten 10 000 kJ. Wie viel kJ erreichen die Pflanzenfresser?',
    1000,
    'integer',
    'kJ',
    '1 000 kJ',
    'Zehn Prozent von 10 000 kJ sind 1 000 kJ.',
    'Bei jeder Stufe geht ein großer Teil der Energie verloren, zum Beispiel durch Atmung und Wärme. Deshalb sind Nahrungsketten meist kurz.',
  ),
  nz.sort(
    'kette-waldkauz',
    'Ordne die Lebewesen einer Nahrungskette so, dass der Energiefluss vom Gefressenen zum Fresser verläuft.',
    ['Löwenzahn', 'Feldmaus', 'Waldkauz'],
    'Der Löwenzahn wird von der Feldmaus gefressen und die Feldmaus vom Waldkauz. Die Energie fließt in dieser Richtung.',
    'Eine Nahrungskette beginnt immer mit einer Pflanze. Dann folgen Pflanzenfresser und danach Fleischfresser.',
  ),
  nz.classify(
    'gewaesserguete',
    'Kleintiere im Bach zeigen die Wasserqualität an. Ordne jedes Tier dem passenden Hinweis zu.',
    ['Hinweis auf sauberes Wasser', 'Hinweis auf stark belastetes Wasser'],
    [
      ['Steinfliegenlarve', 0],
      ['Schlammröhrenwurm', 1],
      ['Eintagsfliegenlarve', 0],
      ['Rote Zuckmückenlarve', 1],
    ],
    'Steinfliegen- und Eintagsfliegenlarven brauchen viel Sauerstoff. Schlammröhrenwürmer und Rote Zuckmückenlarven kommen auch in sauerstoffarmem, nährstoffreichem Wasser zurecht.',
    'Wie viel Sauerstoff im Wasser gelöst ist, bestimmt, welche Tiere dort leben können. Biologen schließen daraus auf die Gewässergüte.',
  ),
  nz.text(
    'zeigerart-begriff',
    'Flechten reagieren empfindlich auf Schadstoffe in der Luft. Wie nennt man Arten, deren Vorkommen etwas über die Umweltbedingungen verrät?',
    ['Zeigerart', 'Zeigerarten', 'Indikatorart', 'Bioindikator', 'Zeigerorganismus'],
    'Zeigerart',
    'Das Vorkommen oder Fehlen solcher Arten liefert Hinweise auf Luft-, Boden- oder Wasserqualität. Deshalb nennt man sie Zeigerarten.',
    'Manche Arten stellen hohe Ansprüche an ihren Lebensraum. Messungen von Umweltfaktoren ergänzen die Beobachtung solcher Arten.',
  ),
)

// ═══ 4 · Lebensräume Feld und Park (hs) ══════════════════════════════════════

const fp = bank('lebensraeume-feld-park', 'Wikipedia: Agrarökosystem', 'https://de.wikipedia.org/wiki/Agrar%C3%B6kosystem')

const LEBENSRAEUME_FELD_PARK = gen(
  fp.classify(
    'art-lebensraum',
    'Manche Arten findet man vor allem auf dem Feld, andere vor allem im Park. Ordne jede Art dem passenden Lebensraum zu.',
    ['Feld', 'Park'],
    [
      ['Feldlerche', 0],
      ['Kornblume', 0],
      ['Eichhörnchen', 1],
      ['Rosskastanie', 1],
      ['Rebhuhn', 0],
      ['Stockente am Parkteich', 1],
    ],
    'Feldlerche, Kornblume und Rebhuhn leben in offenem Ackerland. Im Park finden Eichhörnchen und Stockente Bäume und Wasser.',
    'Ein Lebensraum bietet bestimmte Bedingungen wie Platz, Nahrung und Verstecke. Feld und Park unterscheiden sich in Bewuchs, Pflege und Störung durch Menschen.',
  ),
  fp.web(
    'kette-feld',
    'Auf dem Feld gibt es Nahrungsketten. Sie beginnen bei den Pflanzen, die dort wachsen.',
    {
      question: 'Zeichne die Nahrungskette eines Weizenfeldes mit Weizen, Feldmaus und Rotfuchs.',
      variant: 'chain',
      nodes: [
        { id: 'weizen', label: 'Weizen' },
        { id: 'maus', label: 'Feldmaus' },
        { id: 'fuchs', label: 'Rotfuchs' },
      ],
      solution: 'Weizen → Feldmaus → Rotfuchs',
      explanation: 'Die Feldmaus frisst Weizenkörner und wird vom Rotfuchs gefressen. Der Pfeil zeigt jeweils zum Fresser.',
    },
  ),
  fp.multi(
    'beobachtungsbogen',
    'Bei einer Exkursion in den Park führt die Klasse einen Beobachtungsbogen. Welche Angaben gehören hinein?',
    ['Datum, Uhrzeit und Wetter', 'Standort der Beobachtung', 'Name oder Beschreibung der gefundenen Art'],
    ['Namen aller Parkbesucher', 'Vermutungen statt Beobachtungen', 'Öffnungszeiten des Parkcafés'],
    'Ein Beobachtungsbogen hält fest, wann, wo und was beobachtet wurde. Nur so kann man die Funde später vergleichen und auswerten.',
    'Bei einer Exkursion zählt genaues Beobachten. Alles Notierte soll sich auf das Gesehene beziehen und nicht auf Vermutungen.',
  ),
  fp.cause(
    'bewirtschaftung',
    'Die Pflege einer Fläche verändert ihre Lebewelt. Ordne jeder Maßnahme die passende Folge zu. Eine Folge passt zu keiner Maßnahme.',
    [
      ['Der Landwirt pflügt das Feld im Herbst', 'Der Boden wird gelockert und Pflanzenreste werden untergemischt'],
      ['Das Feld wird mit Pflanzenschutzmitteln gespritzt', 'Ackerwildkräuter und Insekten werden weniger'],
      ['Der Rasen im Park wird oft gemäht', 'Nur niedrige Pflanzen wie Gänseblümchen kommen zurecht'],
    ],
    ['Im Park wächst hohes Gras mit vielen Blüten'],
    'Pflügen, Spritzen und Mähen greifen jeweils anders in den Lebensraum ein. Welche Arten bleiben, hängt davon ab, wie oft und wie stark eingegriffen wird.',
    'Felder und Parks werden vom Menschen bewirtschaftet oder gepflegt. Diese Eingriffe bestimmen mit, welche Pflanzen und Tiere dort leben können.',
    'Maßnahme',
    'Folge',
  ),
  fp.sort(
    'exkursion',
    'Die Klasse untersucht einen Park. Bringe die Schritte der Exkursion in die richtige Reihenfolge.',
    [
      'Ziel und Fragestellung der Exkursion festlegen',
      'Beobachtungsbogen und Material vorbereiten',
      'Vor Ort beobachten und Arten notieren',
      'Die Funde in der Schule auswerten und vergleichen',
      'Die Ergebnisse auf einem Plakat vorstellen',
    ],
    'Erst planen und vorbereiten, dann vor Ort beobachten. Danach folgen Auswertung und Vorstellung der Ergebnisse.',
    'Eine Exkursion liefert Informationen aus erster Hand. Je besser sie vorbereitet ist, desto leichter lassen sich die Beobachtungen später nutzen.',
  ),
  fp.match(
    'tier-besonderheit',
    'Welche Besonderheit passt zu welchem Tier? Ordne zu. Eine Besonderheit passt zu keinem der Tiere.',
    ['Feldlerche', 'Feldhamster', 'Eichhörnchen'],
    [
      'Legt ihr Nest am Boden im Getreide an',
      'Legt in unterirdischen Bauen einen Wintervorrat an',
      'Klettert auf Bäumen und versteckt Nüsse im Boden',
    ],
    'Lebt als Meeressäuger im Salzwasser',
    'Die Feldlerche brütet am Boden, der Feldhamster sammelt Körner in seinem Bau und das Eichhörnchen vergräbt Nüsse. Jede Besonderheit passt zum Lebensraum der Art.',
    'Tiere nutzen ihren Lebensraum auf unterschiedliche Weise. Der Bau, das Nest und die Vorratshaltung zeigen, wie sie mit den dortigen Bedingungen zurechtkommen.',
  ),
  fp.calc(
    'artenvielfalt',
    'Auf einem Acker zählt die Klasse 4 Wildkrautarten, auf einer Parkwiese 12. Das Wievielfache an Arten hat die Parkwiese im Vergleich zum Acker?',
    3,
    'integer',
    '-fache',
    '3-fache',
    'Man teilt 12 durch 4 und erhält 3.',
    'Die Zahl der Arten zeigt, wie vielfältig ein Lebensraum ist. Auf intensiv bewirtschafteten Äckern bleibt meist wenig Platz für Wildkräuter.',
  ),
  fp.calc(
    'mohn-mittel',
    'In einem Getreidefeld wird an vier Probeflächen von je 1 m² gezählt, wie viele Mohnblüten dort stehen: 6, 8, 5 und 5. Wie viele Blüten sind es im Mittel je Quadratmeter?',
    6,
    'integer',
    'Blüten',
    '6 Blüten',
    'Die Summe ist 6 + 8 + 5 + 5 = 24. Geteilt durch 4 ergibt das 6.',
    'Auf einem Feld verteilen sich Wildkräuter ungleichmäßig. Mehrere Probeflächen und der Mittelwert beschreiben den Bestand besser als eine einzelne Zählung.',
  ),
  fp.mc(
    'feld-vielfalt',
    'Warum gibt es in einem intensiv bewirtschafteten Getreidefeld meist weniger Pflanzenarten als in einem Park?',
    'Auf dem Feld wird eine Art angebaut und Wildkräuter werden bekämpft',
    [
      'Auf dem Feld fehlen im Sommer Licht und Wasser für Pflanzen',
      'Im Park wird jedes Jahr der gesamte Rasen neu eingesät',
      'Getreide scheidet Stoffe aus, die alle Samen töten',
    ],
    'Auf einem Acker wächst fast nur die angebaute Nutzpflanze. Pflügen und Spritzen halten andere Arten klein.',
    'Die Pflanzenvielfalt eines Ortes hängt davon ab, wie stark der Mensch eingreift. Weniger Eingriffe lassen mehr Arten nebeneinander wachsen.',
  ),
  fp.mc(
    'park-pflege',
    'Was gehört zur Pflege eines Parks?',
    'Rasen mähen, Wege freihalten und Bäume kontrollieren',
    [
      'Alle Pflanzen jährlich pflügen und neu aussäen',
      'Die Fläche sich selbst überlassen und nie eingreifen',
      'Mineraldünger in großen Mengen auf alle Beete streuen',
    ],
    'Ein Park wird gepflegt, damit er für Menschen nutzbar bleibt. Dazu gehören das Mähen, die Kontrolle der Bäume und das Freihalten der Wege.',
    'Anders als ein Feld dient ein Park der Erholung. Seine Pflege richtet sich nach den Bedürfnissen der Besucher und nach dem Schutz der Pflanzen.',
  ),
  fp.classify(
    'einfluss-mensch',
    'Menschliche Maßnahmen wirken sich auf die Artenvielfalt aus. Ordne jede Maßnahme zu.',
    ['Fördert die Vielfalt', 'Verringert die Vielfalt'],
    [
      ['Blühstreifen am Feldrand anlegen', 0],
      ['Hecken zwischen Äckern pflanzen', 0],
      ['Wildkräuter mit Gift bekämpfen', 1],
      ['Eine Wiese im Park nur zweimal im Jahr mähen', 0],
      ['Den Rasen jede Woche kurz mähen', 1],
      ['Einen Totholzhaufen liegen lassen', 0],
    ],
    'Blühstreifen, Hecken, seltenes Mähen und Totholz bieten Nahrung und Verstecke. Gift und sehr häufiges Mähen lassen vielen Arten keinen Lebensraum.',
    'Strukturreiche Flächen bieten mehr Nischen als gleichförmige. Schon kleine Änderungen in der Pflege können die Vielfalt deutlich verändern.',
  ),
  fp.text(
    'bodenbrueter',
    'Wie nennt man Vögel wie die Feldlerche, die ihr Nest direkt am Boden anlegen?',
    ['Bodenbrüter', 'Bodenbrueter'],
    'Bodenbrüter',
    'Feldlerchen bauen ihr Nest in einer Mulde im Feld. Bei der Ernte oder beim Mähen sind die Gelege daher gefährdet.',
    'Vögel legen ihre Nester an verschiedenen Orten an, zum Beispiel in Bäumen, in Höhlen oder am Boden. Bodennester sind für Fressfeinde und Maschinen leichter zu erreichen.',
  ),
  fp.multi(
    'feldarten',
    'Welche Arten sind typisch für Äcker und Feldränder?',
    ['Kornblume', 'Klatschmohn', 'Feldhase'],
    ['Rosskastanie', 'Teichrose', 'Zierkirsche'],
    'Kornblume und Klatschmohn sind klassische Ackerwildkräuter, und der Feldhase lebt im offenen Gelände. Kastanie und Zierkirsche stehen meist in Parks und Gärten, die Teichrose wächst im Wasser.',
    'Äcker bieten offene, regelmäßig umgebrochene Flächen. Daran sind Arten angepasst, die schnell keimen und blühen.',
  ),
  fp.curve(
    'mais-wuchs',
    'Pflanzen eines Feldes wachsen in der Vegetationszeit unterschiedlich schnell. Landwirte messen die Wuchshöhe, um den Zustand ihrer Kultur zu beurteilen.',
    {
      question:
        'Auf einem Maisfeld misst ein Landwirt: Anfang Mai 0 m (Aussaat), Anfang Juni 0,3 m, Anfang Juli 1,5 m, Anfang August 2,6 m, Anfang September 2,7 m. Zeichne den Verlauf der Wuchshöhe.',
      xAxis: { min: 0, max: 4, step: 1, label: 'Monate seit Anfang Mai' },
      yAxis: { min: 0, max: 3, step: 0.5, label: 'Höhe h in m' },
      target: {
        type: 'samples',
        points: [
          [0, 0],
          [1, 0.3],
          [2, 1.5],
          [3, 2.6],
          [4, 2.7],
        ],
      },
      tolerance: { abs: 0.35 },
      features: [{ type: 'monotonic', dir: 'increasing', from: 0, to: 4, minChange: 2 }],
      solution: 'Kurve durch (0|0), (1|0,3), (2|1,5), (3|2,6) und (4|2,7).',
      explanation: 'Im Juni und Juli wächst der Mais am schnellsten, danach flacht die Kurve ab. Die Pflanzen erreichen ihre Endhöhe.',
    },
  ),
  fp.cloze(
    'monokultur',
    'Ergänze den Fachbegriff.',
    'Wird auf einer großen Fläche über Jahre nur eine Kulturart angebaut, spricht man von einer ___.',
    [['Monokultur']],
    'Auf einer solchen Fläche wächst nur eine Nutzpflanze. Das erleichtert die Ernte, bietet aber wenigen Arten Lebensraum.',
    'Felder werden meist für den Anbau einer einzigen Nutzpflanze bewirtschaftet. Die übrige Pflanzenwelt wird auf dem Acker zurückgedrängt.',
  ),
)

// ═══ 5 · Stoffkreisläufe qualitativ (hs) ═════════════════════════════════════

const sk = bank('stoffkreislaeufe-qualitativ', 'Wikipedia: Stoffkreislauf', 'https://de.wikipedia.org/wiki/Stoffkreislauf')

const STOFFKREISLAEUFE_QUALITATIV = gen(
  sk.sort(
    'kohlenstoff-weg',
    'Kohlenstoff wandert durch ein Ökosystem. Bringe die Stationen in die richtige Reihenfolge, beginne bei der Luft.',
    [
      'Die Pflanze nimmt Kohlenstoffdioxid aus der Luft auf',
      'Die Pflanze baut in der Fotosynthese Traubenzucker auf',
      'Ein Tier frisst die Pflanze',
      'Das Tier gibt bei der Atmung Kohlenstoffdioxid an die Luft ab',
    ],
    'Pflanzen binden Kohlenstoff aus der Luft in Zucker. Tiere nehmen ihn mit der Nahrung auf und setzen ihn bei der Atmung wieder frei.',
    'Kohlenstoff wird in der Natur immer wieder verwendet. Er geht dabei nicht verloren, sondern wechselt zwischen Luft, Lebewesen und Boden.',
  ),
  sk.classify(
    'rollen-wald',
    'Im Wald erfüllen die Lebewesen verschiedene Aufgaben im Kreislauf der Stoffe. Ordne zu.',
    ['Produzent', 'Konsument', 'Destruent'],
    [
      ['Fichte', 0],
      ['Wildschwein', 1],
      ['Schimmelpilz auf Falllaub', 2],
      ['Moos', 0],
      ['Habicht', 1],
      ['Bakterien im Kompost', 2],
    ],
    'Fichte und Moos stellen ihre organischen Stoffe selbst her. Wildschwein und Habicht fressen andere Lebewesen, Pilze und Bakterien bauen Totes ab.',
    'Im Kreislauf der Stoffe ergänzen sich drei Gruppen. Pflanzen bauen auf, Tiere nutzen und Zersetzer geben die Stoffe an den Boden zurück.',
  ),
  sk.cause(
    'eingriff',
    'Eingriffe stören Stoffkreisläufe. Ordne jedem Eingriff die passende Folge zu. Eine Folge passt zu keinem Eingriff.',
    [
      ['Ein Teich wird durch Dünger überdüngt', 'Algen vermehren sich massenhaft, später fehlt am Grund Sauerstoff'],
      ['Ein Wald wird großflächig gerodet', 'Es wird weniger Kohlenstoffdioxid durch Fotosynthese gebunden'],
      ['Falllaub wird jedes Jahr aus dem Garten entfernt', 'Dem Boden fehlen Nährstoffe, die Zersetzer sonst freisetzen'],
    ],
    ['Die Zahl der Räuber nimmt dauerhaft ab'],
    'Überschüssige Nährsalze fördern das Algenwachstum, das später beim Abbau viel Sauerstoff verbraucht. Ohne Bäume wird weniger Kohlenstoff gebunden, ohne Laub fehlen dem Boden Nährstoffe.',
    'Stoffkreisläufe sind im Gleichgewicht, wenn Aufbau und Abbau zusammenpassen. Eingriffe des Menschen können einzelne Teile des Kreislaufs verstärken oder unterbrechen.',
    'Eingriff',
    'Folge',
  ),
  sk.match(
    'prozess',
    'Ordne jedem Vorgang die passende Wirkung im Kreislauf zu. Eine Wirkung passt zu keinem Vorgang.',
    ['Fotosynthese', 'Atmung', 'Zersetzung'],
    [
      'Pflanzen binden Kohlenstoffdioxid und bilden Zucker',
      'Lebewesen setzen Kohlenstoffdioxid frei',
      'Tote Reste werden zu Mineralstoffen abgebaut',
    ],
    'Wasser verdunstet über den Meeren',
    'Bei der Fotosynthese wird Kohlenstoffdioxid gebunden, bei der Atmung wieder frei. Die Zersetzung macht aus toten Resten Mineralstoffe.',
    'Im Kreislauf greifen Aufbau und Abbau ineinander. Die Prozesse laufen gleichzeitig an verschiedenen Orten und in verschiedenen Lebewesen ab.',
  ),
  sk.mc(
    'humus',
    'Was entsteht, wenn Destruenten tote Pflanzenreste abbauen?',
    'Humus und Mineralstoffe, die Pflanzen wieder aufnehmen',
    [
      'Neue Samen, aus denen sofort Pflanzen wachsen',
      'Zucker, den Tiere unmittelbar als Nahrung nutzen',
      'Wasser, das nicht mehr aus dem Boden verdunstet',
    ],
    'Beim Abbau werden organische Stoffe in einfachere Stoffe umgewandelt. Pflanzen nehmen die Mineralstoffe anschließend mit den Wurzeln auf.',
    'Bakterien, Pilze und Bodentiere ernähren sich von toten Pflanzenresten. Dabei verändern sich diese Reste stark und werden Teil des Bodens.',
  ),
  sk.multi(
    'co2-quellen',
    'Bei welchen Vorgängen gelangt Kohlenstoffdioxid in die Luft?',
    ['Atmung von Tieren', 'Atmung von Pflanzen', 'Abbau toter Reste durch Zersetzer'],
    ['Fotosynthese der Laubblätter', 'Aufnahme von Wasser durch die Wurzeln', 'Bildung von Zucker in den Blättern'],
    'Alle Lebewesen veratmen Nährstoffe und geben dabei Kohlenstoffdioxid ab, auch Pflanzen und Zersetzer. Die Fotosynthese verbraucht es dagegen.',
    'Der Gehalt der Luft an Kohlenstoffdioxid ergibt sich aus der Aufnahme und der Abgabe durch Lebewesen. Beide Vorgänge laufen ständig nebeneinander ab.',
  ),
  sk.web(
    'kette-laub',
    'Im Waldboden gibt es eigene Nahrungsketten. Sie beginnen mit abgestorbenem Laub, das vom Boden aufgenommen wird.',
    {
      question: 'Zeichne die Nahrungskette im Waldboden: Falllaub, Regenwurm, Maulwurf und Mäusebussard.',
      variant: 'chain',
      nodes: [
        { id: 'laub', label: 'Falllaub' },
        { id: 'wurm', label: 'Regenwurm' },
        { id: 'maulwurf', label: 'Maulwurf' },
        { id: 'bussard', label: 'Mäusebussard' },
      ],
      solution: 'Falllaub → Regenwurm → Maulwurf → Mäusebussard',
      explanation: 'Der Regenwurm frisst Falllaub, der Maulwurf frisst den Regenwurm und der Mäusebussard erbeutet gelegentlich einen Maulwurf. Der Pfeil zeigt zum Fresser.',
    },
  ),
  sk.calc(
    'laubabbau',
    'In einem Beutel liegen 400 g Falllaub. Nach einem Jahr haben Zersetzer 300 g davon abgebaut. Wie viel Laub ist noch übrig?',
    100,
    'integer',
    'g',
    '100 g',
    'Man zieht den abgebauten Teil ab: 400 g − 300 g = 100 g.',
    'Zersetzer verarbeiten Laub nach und nach. Wie schnell das geht, hängt unter anderem von Wärme, Feuchtigkeit und Bodentieren ab.',
  ),
  sk.calc(
    'co2-gehalt',
    'Die Luft enthält etwa 0,04 % Kohlenstoffdioxid (Angabe in dieser Aufgabe). Wie viel ml Kohlenstoffdioxid enthalten 1 000 ml Luft?',
    0.4,
    'decimal',
    'ml',
    '0,4 ml',
    'Man berechnet 0,04 % von 1 000 ml: 1 000 ml · 0,0004 = 0,4 ml.',
    'Kohlenstoffdioxid kommt in der Luft nur in kleinen Mengen vor. Trotzdem ist es der Ausgangsstoff, aus dem Pflanzen mithilfe von Licht Zucker aufbauen.',
  ),
  sk.text(
    'destruenten-begriff',
    'Pflanzenreste werden von Pilzen und Bakterien zu Mineralstoffen abgebaut. Wie nennt man diese Lebewesen?',
    ['Destruenten', 'Zersetzer', 'Reduzenten', 'Destruent'],
    'Destruenten (Zersetzer)',
    'Bakterien und Pilze ernähren sich von totem Material. Dabei entstehen Stoffe, die Pflanzen wieder aufnehmen können.',
    'Im Boden leben viele Lebewesen, die Totes abbauen. Ohne sie würden sich Laub, Holz und tote Tiere ansammeln.',
  ),
  sk.sort(
    'naehrsalz-weg',
    'Nährsalze wandern durch ein Ökosystem. Bringe die Stationen in die richtige Reihenfolge, beginne bei den Wurzeln.',
    [
      'Die Wurzeln nehmen Mineralstoffe aus dem Boden auf',
      'Ein Tier frisst die Pflanze',
      'Das Tier stirbt und seine Reste fallen zu Boden',
      'Zersetzer geben die Mineralstoffe an den Boden zurück',
    ],
    'Die Mineralstoffe wandern vom Boden in die Pflanze und mit der Nahrung ins Tier. Nach dem Tod gelangen sie über die Zersetzer wieder in den Boden.',
    'Mineralstoffe werden nicht verbraucht, sondern wiederverwendet. Der Boden ist der Speicher, aus dem Pflanzen sie immer wieder aufnehmen.',
  ),
  sk.cloze(
    'co2-luecke',
    'Ergänze das Wort.',
    'Pflanzen nehmen aus der Luft ___ auf und bauen daraus mithilfe von Licht Traubenzucker auf.',
    [['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2']],
    'Der Kohlenstoff im Traubenzucker stammt aus der Luft. Das Gas gelangt über die Spaltöffnungen ins Blatt.',
    'Pflanzen bilden Traubenzucker mit Licht, Wasser und einem Gas aus der Luft. Dieser Vorgang ist die Grundlage der meisten Nahrungsketten.',
  ),
  sk.classify(
    'zwei-kreislaeufe',
    'Kohlenstoff und Nährsalze werden jeweils im Kreis geführt. Ordne jede Aussage dem passenden Kreislauf zu.',
    ['Kohlenstoff-Kreislauf', 'Nährsalz-Kreislauf'],
    [
      ['Die Fotosynthese bindet Kohlenstoffdioxid', 0],
      ['Wurzeln nehmen gelöste Mineralstoffe auf', 1],
      ['Die Atmung setzt Kohlenstoffdioxid frei', 0],
      ['Zersetzer geben Mineralstoffe an den Boden ab', 1],
      ['Tiere nehmen mit Pflanzenfutter Zucker auf', 0],
      ['Dünger liefert Stickstoffverbindungen für die Pflanzen', 1],
    ],
    'Im Kohlenstoff-Kreislauf wechselt Kohlenstoff zwischen Luft, Pflanzen, Tieren und Zersetzern. Im Nährsalz-Kreislauf geht es um Mineralstoffe, die zwischen Boden und Pflanzen wandern.',
    'Kohlenstoff gelangt als Gas aus der Luft in die Lebewesen. Mineralstoffe stammen dagegen aus dem Boden und werden mit dem Wasser aufgenommen.',
  ),
  sk.mc(
    'ueberduengung',
    'Warum kann zu viel Dünger auf Feldern einen nahe gelegenen Teich schädigen?',
    'Gelangen Nährsalze ins Wasser, vermehren sich Algen und verbrauchen später Sauerstoff',
    [
      'Gelangen Nährsalze ins Wasser, sinken die Algen sofort auf den Grund und bleiben unverändert',
      'Gelangen Nährsalze ins Wasser, verlieren die Fische Schuppen und Flossen',
      'Gelangen Nährsalze ins Wasser, wird das Wasser sauber und völlig klar',
    ],
    'Algen wachsen bei viel Nährsalz stark. Sterben sie ab, verbrauchen Zersetzer beim Abbau viel Sauerstoff, und Fische können ersticken.',
    'Auf Feldern erhöht Dünger den Ertrag, weil Mineralstoffe das Pflanzenwachstum fördern. Regen kann einen Teil davon aus dem Boden auswaschen.',
  ),
  sk.mc(
    'rodung',
    'Was ist eine Folge, wenn ein Wald großflächig gerodet wird?',
    'Es wird weniger Kohlenstoffdioxid durch Fotosynthese gebunden',
    [
      'Es wird mehr Sauerstoff durch die Wurzeln gebildet',
      'Es nehmen alle Nährsalze im Boden zu',
      'Es bleibt die Wasserspeicherung des Bodens unverändert',
    ],
    'Bäume binden Kohlenstoffdioxid und speichern den Kohlenstoff in ihrem Holz. Fehlen sie, fällt diese Wirkung weg, und der Boden verliert Nährstoffe durch Regen.',
    'Wälder sind große Speicher für Kohlenstoff. Außerdem halten ihre Wurzeln den Boden fest und binden Wasser.',
  ),
)

// ═══ 6 · Nachhaltige Entwicklung, AGENDA 21 (hs) ═════════════════════════════

const nh = bank('nachhaltige-entwicklung-agenda21', 'Wikipedia: Nachhaltigkeit', 'https://de.wikipedia.org/wiki/Nachhaltigkeit')

const NACHHALTIGE_ENTWICKLUNG = gen(
  nh.classify(
    'saeulen',
    'Nachhaltige Entwicklung stützt sich auf drei Säulen. Ordne jede Maßnahme der Säule zu, zu der sie vor allem gehört.',
    ['Ökologie', 'Ökonomie', 'Soziales'],
    [
      ['Eine Streuobstwiese schützen', 0],
      ['Kakaobauern erhalten faire Löhne', 2],
      ['Ein Betrieb senkt Kosten durch weniger Verpackung', 1],
      ['Abfälle trennen und recyceln', 0],
      ['Alle Kinder erhalten gleiche Bildungschancen', 2],
      ['Regionale Betriebe schaffen Arbeitsplätze', 1],
    ],
    'Die ökologische Säule betrifft den Schutz der Natur, die ökonomische die Wirtschaft und die soziale das Zusammenleben und die Gerechtigkeit. Viele Maßnahmen berühren mehrere Säulen.',
    'Nachhaltigkeit verbindet Umwelt, Wirtschaft und Gesellschaft. Eine Maßnahme ist besonders gut, wenn sie keine der drei Seiten vernachlässigt.',
  ),
  nh.match(
    'begriff-beispiel',
    'Ordne jedem Begriff das passende Beispiel zu. Ein Beispiel passt zu keinem Begriff.',
    ['Nachhaltigkeit', 'Recycling', 'Lokal handeln'],
    [
      'Es wird nur so viel Holz geerntet, wie nachwächst',
      'Aus Altpapier wird neues Papier hergestellt',
      'Die Klasse legt einen Schulgarten an',
    ],
    'Ein Unternehmen steigert den Gewinn um jeden Preis',
    'Nachhaltig wirtschaftet, wer nicht mehr nutzt als nachwächst. Recycling führt Stoffe in den Kreislauf zurück, und lokales Handeln beginnt im eigenen Umfeld.',
    'Nachhaltige Entwicklung zeigt sich in vielen kleinen Beispielen. Schon Schulen und Familien können dazu beitragen.',
  ),
  nh.cause(
    'zielkonflikt',
    'Entscheidungen haben Vorteile und Nachteile für Umwelt, Wirtschaft und Menschen. Ordne jeder Entscheidung die passende Folge zu. Eine Folge passt zu keiner Entscheidung.',
    [
      ['Ein Gewerbegebiet wird auf einer Wiese gebaut', 'Arbeitsplätze entstehen, aber Lebensraum geht verloren'],
      ['Billige Kleidung wird aus fernen Ländern bezogen', 'Die Preise sinken, aber lange Transportwege und niedrige Löhne belasten'],
      ['Eine Parkplatzreihe wird durch einen Radweg ersetzt', 'Es gibt weniger Abgase, aber Autofahrer müssen weiter laufen'],
    ],
    ['Alle drei Bereiche profitieren ohne jeden Nachteil'],
    'Bei vielen Entscheidungen stehen Interessen gegeneinander. Man spricht von einem Zielkonflikt, den man abwägen muss.',
    'Nachhaltige Entscheidungen verlangen, mehrere Ziele zugleich zu betrachten. Selten lässt sich alles gleichzeitig vollständig erreichen.',
    'Entscheidung',
    'Folge',
  ),
  nh.multi(
    'entscheidungen',
    'Welche Entscheidungen sind nachhaltig?',
    ['Regionale und saisonale Lebensmittel kaufen', 'Defekte Geräte reparieren lassen', 'Mit Fahrrad oder Bus zur Schule fahren'],
    ['Jedes Jahr ein neues Handy kaufen', 'Beim Zähneputzen das Wasser laufen lassen', 'Kurze Wege mit dem Elterntaxi fahren'],
    'Kurze Transportwege, Reparaturen und umweltfreundliche Verkehrsmittel sparen Energie und Rohstoffe. Häufiger Neukauf und Wasserverschwendung belasten die Umwelt.',
    'Jede Konsumentscheidung hat Folgen für Ressourcen und Klima. Wer bewusst wählt, kann seinen Einfluss verringern.',
  ),
  nh.sort(
    'projekt',
    'Eure Klasse will an der Schule Energie sparen. Bringe die Planungsschritte des Projekts in die richtige Reihenfolge.',
    [
      'Ein Problem an der Schule beschreiben',
      'Ziele und Maßnahmen festlegen',
      'Aufgaben verteilen und umsetzen',
      'Ergebnisse prüfen und anderen vorstellen',
    ],
    'Ein Projekt beginnt mit der Beschreibung des Problems, dann folgen Ziele, Umsetzung und Auswertung.',
    'Wer ein Projekt plant, geht Schritt für Schritt vor. Das erleichtert die Zusammenarbeit und macht Erfolge überprüfbar.',
  ),
  nh.calc(
    'oekobilanz',
    'Eine Pendlerin fährt an 5 Tagen je Woche 5 km zur Arbeit und 5 km zurück. Das Auto verursacht 150 g CO2 je km (Wert in dieser Aufgabe gegeben). Wie viel g CO2 sind das in einer Woche?',
    7500,
    'integer',
    'g',
    '7 500 g',
    'Pro Tag fährt sie 5 km + 5 km = 10 km, in der Woche 50 km. Das ergibt 50 · 150 g = 7 500 g.',
    'Der Ausstoß von Kohlenstoffdioxid hängt von der Strecke und vom Verkehrsmittel ab. Eine einfache Rechnung macht den eigenen Beitrag sichtbar.',
  ),
  nh.calc(
    'papier',
    'Eine Klasse verbraucht 40 Blatt Papier pro Woche. Wird beidseitig gedruckt, halbiert sich der Verbrauch. Wie viele Blatt werden in 10 Wochen eingespart?',
    200,
    'integer',
    'Blatt',
    '200 Blatt',
    'In 10 Wochen werden 400 Blatt verbraucht. Halbiert ergibt das 200 Blatt, also werden 200 Blatt gespart.',
    'Papier wird aus Holz hergestellt und benötigt Wasser und Energie. Wer weniger verbraucht, schont diese Ressourcen.',
  ),
  nh.calc(
    'wasser',
    'Eine Dusche von 5 Minuten verbraucht 9 Liter Wasser je Minute. Ein Vollbad benötigt 120 Liter (Werte in dieser Aufgabe gegeben). Wie viel Liter spart man mit der Dusche?',
    75,
    'integer',
    'Liter',
    '75 Liter',
    'Die Dusche braucht 5 · 9 = 45 Liter. Der Unterschied zum Vollbad beträgt 120 − 45 = 75 Liter.',
    'Trinkwasser ist ein wertvolles Gut, das aufbereitet werden muss. Sparsamer Verbrauch senkt den Energieaufwand für Aufbereitung und Erwärmung.',
  ),
  nh.mc(
    'agenda21',
    'Was ist die AGENDA 21?',
    'Ein Aktionsprogramm der UN-Konferenz 1992 in Rio de Janeiro für nachhaltige Entwicklung',
    [
      'Ein Gesetz, das alle Städte zur Verbrennung ihres Mülls auf Deponien verpflichtet',
      'Ein Vertrag, der den weltweiten Handel mit allen Holzprodukten vollständig verbietet',
      'Ein Bericht über die Bevölkerungszahl aller Länder im Jahr 2021 nach Städten',
    ],
    'Auf der UN-Konferenz für Umwelt und Entwicklung wurde ein Programm für das 21. Jahrhundert beschlossen. Es fordert von Staaten und Gemeinden, Umwelt, Wirtschaft und soziale Gerechtigkeit gemeinsam zu berücksichtigen.',
    'Vertreter vieler Staaten trafen sich in den 1990er Jahren zu einer großen Umweltkonferenz. Ihr Ziel war, Wege für eine zukunftsfähige Entwicklung der Erde zu finden.',
  ),
  nh.cloze(
    'leitgedanke',
    'Ergänze den Leitgedanken.',
    'Der Leitgedanke der AGENDA 21 lautet: Global denken, ___ handeln.',
    [['lokal', 'vor Ort']],
    'Probleme wie der Klimawandel sind weltweit, doch jeder kann in seiner Umgebung etwas tun. Viele Städte haben dazu eigene Programme entwickelt.',
    'Ein Leitsatz fasst zusammen, wie weltweite Ziele erreicht werden sollen. Sie werden in Gemeinden, Schulen und Familien umgesetzt.',
  ),
  nh.classify(
    'rohstoffe',
    'Nachhaltig wirtschaften heißt auch, Rohstoffe klug zu nutzen. Ordne jeden Rohstoff oder jede Energiequelle zu.',
    ['Erneuerbar', 'Nicht erneuerbar'],
    [
      ['Holz aus nachhaltiger Forstwirtschaft', 0],
      ['Erdöl', 1],
      ['Sonnenenergie', 0],
      ['Kohle', 1],
      ['Windenergie', 0],
      ['Erdgas', 1],
    ],
    'Holz wächst nach, Sonne und Wind stehen dauernd zur Verfügung. Erdöl, Kohle und Erdgas entstanden über Millionen Jahre und sind begrenzt.',
    'Eine nachhaltige Nutzung verbraucht nicht mehr, als sich erneuern kann. Bei fossilen Rohstoffen ist ein Vorrat nach der Förderung nicht mehr nutzbar.',
  ),
  nh.mc(
    'nachhaltig-definition',
    'Wann ist eine Entwicklung nachhaltig?',
    'Wenn sie heutige Bedürfnisse erfüllt, ohne die Chancen künftiger Generationen zu verschlechtern',
    [
      'Wenn sie in kürzester Zeit einen möglichst großen Gewinn für heutige Unternehmen erzielt',
      'Wenn sie die Natur völlig unberührt lässt und jede Nutzung durch Menschen verbietet',
      'Wenn sie die Wirtschaft eines einzelnen Landes stärkt, unabhängig von den Folgen für andere',
    ],
    'Nachhaltig heißt, Ressourcen so zu nutzen, dass auch spätere Generationen sie noch nutzen können. Man muss Umwelt, Wirtschaft und Gesellschaft gemeinsam betrachten.',
    'Der Begriff geht auf die Forstwirtschaft zurück, wo nur so viel Holz geschlagen wird, wie nachwächst. Später wurde er auf die ganze Welt ausgeweitet.',
  ),
  nh.text(
    'dritte-saeule',
    'Zur nachhaltigen Entwicklung gehören die Säulen Ökologie und Ökonomie. Wie heißt die dritte Säule?',
    ['Soziales', 'Gesellschaft', 'Soziale Gerechtigkeit', 'sozial'],
    'Soziales',
    'Die dritte Säule betrifft die Menschen: Gerechtigkeit, Bildung und gute Lebensbedingungen für alle.',
    'Nachhaltigkeit wird oft als Dreieck mit drei Eckpunkten dargestellt. Zwei davon betreffen Natur und Wirtschaft, der dritte betrifft die Menschen in der Gesellschaft.',
  ),
  nh.sort(
    'abfallrangfolge',
    'Beim Umgang mit Abfall gilt eine Rangfolge. Ordne die Maßnahmen vom wichtigsten Ziel bis zur letzten Möglichkeit.',
    ['Abfall vermeiden', 'Gegenstände wiederverwenden', 'Stoffe recyceln', 'Rest beseitigen'],
    'Am besten entsteht gar kein Abfall. Was entsteht, nutzt man zuerst erneut, dann verwertet man die Stoffe, und nur der Rest wird beseitigt.',
    'Die Abfallwirtschaft richtet sich danach, wie viele Rohstoffe und wie viel Energie ein Verfahren verbraucht. Je geringer der Aufwand, desto höher steht es in der Rangfolge.',
  ),
  nh.cause(
    'konsum-folge',
    'Unser Verhalten wirkt sich auf die Umwelt aus. Ordne jeder Handlung die passende Folge zu. Eine Folge passt zu keiner Handlung.',
    [
      ['Ein Smartphone wird schon nach zwei Jahren ersetzt', 'Es entsteht mehr Elektroschrott und Rohstoffe werden verbraucht'],
      ['Man trinkt Leitungswasser statt Flaschenwasser', 'Es fallen weniger Verpackungsmüll und Transporte an'],
      ['Man benutzt eine wiederverwendbare Einkaufstasche', 'Es landen weniger Plastiktüten im Müll'],
    ],
    ['Der Konsum hat keinerlei Einfluss auf die Umwelt'],
    'Jede Konsumentscheidung hat Folgen für Rohstoffe, Energie und Abfall. Kleine Änderungen im Alltag summieren sich bei vielen Menschen.',
    'Auch Verpackung und Transport verursachen Umweltbelastungen. Ein bewusster Einkauf kann sie verringern.',
    'Handlung',
    'Folge',
  ),
)

// ═══ 7 · Rudimentäre Organe (rs) ═════════════════════════════════════════════

const ru = bank('rudimentaere-organe', 'Wikipedia: Rudimentäres Organ', 'https://de.wikipedia.org/wiki/Rudiment%C3%A4res_Organ')

const RUDIMENTAERE_ORGANE = gen(
  ru.classify(
    'merkmal-typ',
    'Körperbau liefert Hinweise auf Verwandtschaft. Ordne jedes Beispiel dem richtigen Begriff zu.',
    ['Rudiment', 'Homologie', 'Analogie'],
    [
      ['Steißbein des Menschen', 0],
      ['Vordergliedmaße von Fledermaus und Arm des Menschen', 1],
      ['Flügel einer Libelle und Flügel einer Möwe', 2],
      ['Beckenreste im Körper eines Wals', 0],
      ['Vordergliedmaße von Pferd und Hand des Menschen', 1],
      ['Flossen von Hai und Delfin', 2],
    ],
    'Rudimente sind zurückgebildete Reste von Organen. Homologe Organe haben denselben Grundbauplan, analoge Organe ähnliche Funktion bei unterschiedlichem Ursprung.',
    'Ähnlichkeiten im Körperbau haben verschiedene Ursachen. Entscheidend ist, ob sie auf gemeinsame Vorfahren zurückgehen oder auf ähnliche Anforderungen der Umwelt.',
  ),
  ru.match(
    'tier-rudiment',
    'Welches Tier trägt welches Rudiment? Ordne zu. Eine Angabe passt zu keinem der Tiere.',
    ['Wal', 'Strauß', 'Mensch'],
    [
      'Kleine Beckenknochen ohne Verbindung zur Wirbelsäule',
      'Verkleinerte Flügel, die zum Fliegen nicht taugen',
      'Steißbein am unteren Ende der Wirbelsäule',
    ],
    'Zusätzliche Flügel am Rücken',
    'Beim Wal liegen Reste des Beckens frei im Körper, beim Strauß sind die Flügel zum Fliegen zu klein, und der Mensch hat ein Steißbein.',
    'Rudimentäre Organe sind verkleinert und haben ihre ursprüngliche Aufgabe meist verloren. Sie geben Hinweise auf Vorfahren mit anderer Lebensweise.',
  ),
  ru.cause(
    'lebensweise',
    'Bei Tieren mit besonderer Lebensweise sind Organe zurückgebildet. Ordne jeder Lebensweise die passende Rückbildung zu. Eine Rückbildung passt zu keiner Lebensweise.',
    [
      ['Ein Fisch lebt dauerhaft in lichtloser Höhle', 'Die Augen sind zurückgebildet oder fehlen'],
      ['Ein Bandwurm lebt im Darm seines Wirts', 'Ein eigener Darm fehlt'],
      ['Eine Laus lebt im Haar ihres Wirts', 'Flügel fehlen'],
    ],
    ['Die Tiere bilden größere Augen aus'],
    'Wo ein Organ keinen Vorteil mehr bringt, werden Mutationen, die es verkleinern, nicht mehr aussortiert. Über viele Generationen kann das Organ dann schwinden.',
    'Parasiten und Höhlenbewohner leben unter besonderen Bedingungen. Organe, die dort ohne Nutzen sind, kommen bei ihnen nur noch verkleinert vor oder fehlen ganz.',
    'Lebensweise',
    'Rückbildung',
  ),
  ru.mc(
    'wurmfortsatz',
    'Der Wurmfortsatz des Blinddarms gilt beim Menschen als rudimentäres Organ. Was bedeutet das?',
    'Er ist gegenüber dem Organ der Vorfahren verkleinert und weniger bedeutsam',
    [
      'Er ist ein völlig neues Organ, das erst beim Menschen entstand',
      'Er ist bei jedem Menschen krank und muss deshalb entfernt werden',
      'Er wächst ein Leben lang weiter und wird dabei immer größer',
    ],
    'Rudimentär heißt zurückgebildet, nicht völlig wertlos. Der Wurmfortsatz enthält Gewebe des Immunsystems, ist aber viel kleiner als der entsprechende Darmabschnitt von Pflanzenfressern.',
    'Pflanzenfresser wie Kaninchen haben einen langen Blinddarm, in dem Pflanzenkost verarbeitet wird. Beim Menschen ist dieser Abschnitt stark verkürzt.',
  ),
  ru.multi(
    'menschen-rudimente',
    'Welche Merkmale gelten beim Menschen als rudimentär?',
    ['Steißbein der Wirbelsäule', 'Wurmfortsatz am Blinddarm', 'Weisheitszähne im Kiefer'],
    ['Gegenstellbarer Daumen', 'Herz mit vier Kammern', 'Schweißdrüsen der Haut'],
    'Steißbein, Wurmfortsatz und Weisheitszähne sind verkleinerte Reste von Strukturen der Vorfahren. Daumen, Herz und Schweißdrüsen sind voll funktionsfähig.',
    'Der Mensch trägt Merkmale, die an seine Stammesgeschichte erinnern. Manche sind verkleinert und haben ihre frühere Bedeutung verloren.',
  ),
  ru.text(
    'atavismus',
    'Bei manchen Pferden werden Fohlen mit zusätzlichen Zehen geboren, wie sie ihre Vorfahren hatten. Wie nennt man ein solches Wiederauftreten eines Merkmals der Vorfahren?',
    ['Atavismus', 'Rückschlag'],
    'Atavismus',
    'Pferde stammen von Tieren mit mehreren Zehen ab. Selten schalten sich Erbanlagen ein, die dieses frühere Merkmal wieder ausprägen.',
    'Manche Erbanlagen aus der Stammesgeschichte bleiben im Erbgut erhalten, werden aber normalerweise nicht abgelesen. Fehlsteuerungen in der Entwicklung können sie wieder zum Vorschein bringen.',
  ),
  ru.sort(
    'rueckbildung-ablauf',
    'Fische besiedeln eine lichtlose Höhle. Bringe die Schritte der Rückbildung ihrer Augen in eine sinnvolle Reihenfolge.',
    [
      'Eine Fischpopulation besiedelt eine lichtlose Höhle',
      'Sehen bringt dort keinen Vorteil mehr für Überleben und Fortpflanzung',
      'Mutationen, die die Augen verkleinern, werden nicht mehr ausgelesen',
      'Nach vielen Generationen sind die Augen fast verschwunden',
    ],
    'Ohne Nutzen für das Überleben verliert die Selektion ihre erhaltende Wirkung auf das Organ. So kann es sich im Verlauf vieler Generationen zurückbilden.',
    'Die Rückbildung eines Organs erfolgt nicht im Leben eines Einzeltiers. Sie verändert die Häufigkeit von Erbanlagen in der Population über viele Generationen.',
  ),
  ru.mc(
    'strauss',
    'Warum zählen die Flügel des Straußes zu den rückgebildeten Organen?',
    'Sie sind verkleinert und zum Fliegen ungeeignet',
    [
      'Sie sind größer als bei allen flugfähigen Vögeln',
      'Sie bestehen ausschließlich aus Haut ohne jede Feder',
      'Sie wachsen erst im Alter von einigen Jahren',
    ],
    'Die Vorfahren der flugunfähigen Laufvögel konnten fliegen. Beim Strauß dienen die Flügel nur noch dem Gleichgewicht beim Laufen und bei der Balz.',
    'Flugunfähige Vögel haben flugfähige Vorfahren. Ihre Flügel sind im Verhältnis zum Körper klein und ohne Auftrieb.',
  ),
  ru.cloze(
    'homolog',
    'Ergänze den Fachbegriff.',
    'Organe mit gleichem Grundbauplan und gemeinsamer Abstammung, aber unterschiedlicher Funktion, nennt man ___.',
    [['homolog', 'homologe Organe', 'homologe']],
    'Der Arm des Menschen und der Flügel der Fledermaus haben dieselben Knochen, nutzen sie aber unterschiedlich. Das zeigt einen gemeinsamen Ursprung.',
    'Aus dem Bau eines Organs lässt sich auf Verwandtschaft schließen. Entscheidend ist der Grundbauplan und nicht die Aufgabe.',
  ),
  ru.cause(
    'rudiment-hinweis',
    'Rudimente liefern Hinweise auf die Vorfahren. Ordne jedem Befund den passenden Schluss zu. Ein Schluss passt zu keinem Befund.',
    [
      ['Wale haben Beckenreste im Körper', 'Ihre Vorfahren besaßen Hinterbeine'],
      ['Pythons tragen kleine Reste von Hinterbeinen', 'Ihre Vorfahren hatten Beine'],
      ['Der Mensch besitzt ein Steißbein', 'Gemeinsame Vorfahren hatten einen Schwanz'],
    ],
    ['Die Tiere sind nicht miteinander verwandt'],
    'Zurückgebildete Organe sind Spuren früherer Bauteile. Sie zeigen, dass die Vorfahren dieser Tiere anders gebaut waren.',
    'Rudimente gehören zu den Belegen für die Evolution. Sie sind nur erklärbar, wenn sich Lebewesen über lange Zeiträume verändert haben.',
    'Befund',
    'Schluss',
  ),
  ru.calc(
    'wirbelzahl',
    'Die Wirbelsäule des Menschen hat 24 freie Wirbel. Dazu kommen 5 Wirbel im Kreuzbein und 4 im Steißbein (Werte in dieser Aufgabe gegeben). Wie viele Wirbel sind es insgesamt?',
    33,
    'integer',
    'Wirbel',
    '33 Wirbel',
    'Man addiert: 24 + 5 + 4 = 33.',
    'Kreuzbein und Steißbein bestehen aus verwachsenen Wirbeln. Beim Steißbein ist die Zahl der Wirbel gegenüber Tieren mit langem Schwanz stark verringert.',
  ),
  ru.classify(
    'rudiment-atavismus',
    'Rudiment oder Atavismus? Ordne jede Beobachtung zu.',
    ['Rudiment', 'Atavismus'],
    [
      ['Alle Menschen besitzen ein Steißbein', 0],
      ['Ein Fohlen wird mit drei Zehen je Fuß geboren', 1],
      ['Ein Kind kommt mit auffälliger Körperbehaarung zur Welt', 1],
      ['Wale tragen kleine Beckenknochen im Körper', 0],
      ['Ein Mensch besitzt rudimentäre Muskeln zum Bewegen der Ohren', 0],
    ],
    'Rudimente sind bei allen Individuen einer Art als verkleinerte Reste vorhanden. Atavismen treten nur bei einzelnen Individuen auf und erinnern an Merkmale der Vorfahren.',
    'Beide Erscheinungen sind Zeugnisse der Stammesgeschichte. Sie unterscheiden sich darin, ob das Merkmal bei jedem Tier der Art zu finden ist.',
  ),
  ru.text(
    'rueckbildung-begriff',
    'Die Augen des Grottenolms sind im Verlauf der Stammesgeschichte stark verkleinert worden. Wie heißt der Fachbegriff für die Verkleinerung oder den Verlust eines Organs?',
    ['Rückbildung', 'Reduktion', 'Rueckbildung', 'Reduktion von Organen'],
    'Rückbildung',
    'Der Grottenolm lebt in lichtlosen Höhlen, seine Augen sind unter der Haut kaum noch funktionsfähig.',
    'Bei Tieren, die dauerhaft in lichtlosen Höhlen leben, bringen Augen keinen Vorteil. Solche Organe kommen dann nur noch verkleinert vor oder fehlen ganz.',
  ),
  ru.multi(
    'rueckbildung-tiere',
    'Bei welchen Tieren sind Augen oder Flügel infolge der Lebensweise zurückgebildet?',
    ['Grottenolm', 'Blinder Höhlenfisch', 'Menschenfloh'],
    ['Fledermaus', 'Waldkauz', 'Mäusebussard'],
    'Grottenolm und Höhlenfische haben kaum oder keine Augen, Flöhe haben keine Flügel. Fledermaus, Waldkauz und Mäusebussard können dagegen fliegen und gut wahrnehmen.',
    'Rückbildungen treten vor allem bei Höhlenbewohnern und Parasiten auf. Bei ihnen bringen bestimmte Organe keinen Vorteil mehr.',
  ),
  ru.sort(
    'wirbelsaeule',
    'Die Wirbelsäule des Menschen besteht aus mehreren Abschnitten. Ordne sie von oben nach unten.',
    ['Halswirbel', 'Brustwirbel', 'Lendenwirbel', 'Kreuzbein', 'Steißbein'],
    'Die Wirbelsäule beginnt am Schädel mit den Halswirbeln und endet mit dem Steißbein. Dazwischen liegen Brustwirbelsäule, Lendenwirbelsäule und das Kreuzbein.',
    'Die Wirbelsäule gliedert sich in Abschnitte mit unterschiedlichen Aufgaben. Am unteren Ende liegen verwachsene Wirbel, die kaum noch beweglich sind.',
  ),
)

// ═══ 8 · Übergang Wasser-Land (rs) ═══════════════════════════════════════════

const wl = bank('uebergang-wasser-land', 'Wikipedia: Tiktaalik', 'https://de.wikipedia.org/wiki/Tiktaalik')

const UEBERGANG_WASSER_LAND = gen(
  wl.sort(
    'zeitleiste',
    'Bringe die Gruppen in die Reihenfolge, in der sie in der Erdgeschichte erstmals auftraten (früheste zuerst).',
    [
      'Quastenflosser mit fleischigen Flossen',
      'Tiktaalik mit Hals und flossenartigen Armen',
      'Ichthyostega mit vier Gliedmaßen',
      'Erste Reptilien mit Schalenei',
    ],
    'Die Quastenflosser sind die ältesten dieser Gruppen. Tiktaalik lebte vor etwa 375 Millionen Jahren, Ichthyostega kurz danach, und die ersten Reptilien erschienen im Karbon.',
    'Der Weg von den Fischen zu den Landwirbeltieren verlief über viele Millionen Jahre. Aus dieser Zeit sind Fossilien erhalten, die Zwischenstufen zeigen.',
  ),
  wl.classify(
    'fisch-lurch',
    'Fische und Lurche unterscheiden sich in mehreren Merkmalen. Ordne jedes Merkmal der passenden Gruppe zu.',
    ['Fischartig', 'Lurchartig'],
    [
      ['Erwachsenes Tier atmet über Kiemen', 0],
      ['Erwachsenes Tier atmet über Lungen und Haut', 1],
      ['Paarige Flossen ohne Zehen', 0],
      ['Vier Gliedmaßen mit Zehen', 1],
      ['Körper mit Schuppen', 0],
      ['Dünne, feuchte, drüsenreiche Haut', 1],
    ],
    'Fische atmen mit Kiemen und bewegen sich mit Flossen. Lurche haben Gliedmaßen mit Zehen und eine dünne Haut, über die sie auch Gase austauschen.',
    'Beim Übergang vom Wasser zum Land veränderten sich Atmung, Fortbewegung und Haut. Übergangsformen zeigen Merkmale beider Gruppen.',
  ),
  wl.cause(
    'anpassung',
    'Der Wechsel in einen neuen Lebensraum begünstigt bestimmte Merkmale. Ordne jeder Umweltbedingung die passende Folge zu. Eine Folge passt zu keiner Bedingung.',
    [
      ['Flache Gewässer trocknen zeitweise aus', 'Tiere mit kräftigen Flossen und Lungen erreichen das nächste Wasser häufiger'],
      ['Am Ufer gibt es viel Nahrung wie Insekten', 'Tiere, die kurz an Land gehen können, ernähren sich besser und haben mehr Nachkommen'],
      ['Im Wasser jagen viele große Räuber', 'Flache Zonen und Ufer bieten Rückzugsräume vor Fressfeinden'],
    ],
    ['Alle Fische entwickeln sofort Beine'],
    'Wo ein Merkmal Vorteile bringt, überleben dessen Träger häufiger. So können sich neue Merkmale in einer Population über viele Generationen ausbreiten.',
    'Die Vorfahren der Landwirbeltiere lebten in flachen, wechselnden Gewässern. Dort waren Merkmale, die das Leben außerhalb des Wassers erleichtern, im Vorteil.',
    'Umweltbedingung',
    'Folge',
  ),
  wl.mc(
    'tiktaalik',
    'Warum gilt Tiktaalik als Übergangsform?',
    'Er zeigt Merkmale von Fischen und von Landwirbeltieren zugleich',
    [
      'Er war ein Reptil mit Federn und mit Flügeln',
      'Er war das erste Säugetier und lebte im Meer',
      'Er war ein reiner Landbewohner ohne Verwandtschaft zu Fischen',
    ],
    'Tiktaalik hatte Schuppen und Flossen wie ein Fisch, aber auch einen beweglichen Hals und stützende Knochen in den Flossen. Das ist eine Mischung aus beiden Gruppen.',
    'Der Fund stammt aus Gesteinen des Devons in Nordkanada. Er wurde 2004 entdeckt und wird seither intensiv untersucht.',
  ),
  wl.multi(
    'anpassungen-land',
    'Welche Veränderungen halfen Wirbeltieren beim Leben an Land?',
    ['Gliedmaßen mit Knochen und Gelenken', 'Lungen zur Atmung von Luft', 'Ein Beckengürtel, der mit der Wirbelsäule verbunden ist'],
    ['Kiemen mit großer Oberfläche', 'Eine Schwimmblase mit Gas', 'Flossensäume zum Steuern im Wasser'],
    'An Land muss das Körpergewicht getragen werden, deshalb sind stabile Gliedmaßen und ein fester Beckengürtel nötig. Außerdem muss Sauerstoff aus der Luft aufgenommen werden.',
    'Im Wasser trägt der Auftrieb den Körper. An Land fehlt er, daher mussten Skelett und Muskeln anders gebaut sein.',
  ),
  wl.match(
    'fossil-fund',
    'Ordne jedem Fossil den passenden Fund zu. Ein Fund passt zu keinem der Fossilien.',
    ['Tiktaalik', 'Ichthyostega', 'Quastenflosser'],
    [
      'Fund in Nordkanada, Übergang zwischen Fischen und Landwirbeltieren',
      'Fund in Grönland, Vierbeiner mit Fischschwanz',
      'Fleischige Flossen, eine Art lebt noch heute im Indischen Ozean',
    ],
    'Fossil eines Trilobiten mit Facettenaugen',
    'Tiktaalik wurde in Kanada gefunden, Ichthyostega in Grönland. Vom Quastenflosser lebt mit Latimeria noch heute eine Gruppe.',
    'Fossilfunde an verschiedenen Orten belegen den Übergang vom Wasser zum Land. Jeder Fund zeigt eine andere Zwischenstufe der Entwicklung.',
  ),
  wl.calc(
    'devon-dauer',
    'Das Devon dauerte etwa von vor 419 bis vor 359 Millionen Jahren. Wie viele Millionen Jahre umfasste das Devon?',
    60,
    'integer',
    'Mio. Jahre',
    '60 Mio. Jahre',
    'Man bildet die Differenz: 419 − 359 = 60 Millionen Jahre.',
    'Erdzeitalter dauern meist viele Millionen Jahre. Die Entwicklung der Landwirbeltiere verlief über einen großen Teil des Devons.',
  ),
  wl.calc(
    'fossil-abstand',
    'Ichthyostega lebte vor etwa 365 Millionen Jahren, die ersten Reptilien vor etwa 315 Millionen Jahren. Wie viele Millionen Jahre liegen dazwischen?',
    50,
    'integer',
    'Mio. Jahre',
    '50 Mio. Jahre',
    'Man bildet die Differenz: 365 − 315 = 50 Millionen Jahre.',
    'Die Altersangaben fossiler Funde machen deutlich, wie viel Zeit zwischen den Entwicklungsschritten lag. Alle Zahlen sind gerundete Näherungswerte.',
  ),
  wl.text(
    'quastenflosser',
    'Wie heißt die Gruppe von Fischen mit fleischigen, von Knochen gestützten Flossen, zu der der heute noch lebende Latimeria gehört?',
    ['Quastenflosser', 'Fleischflosser', 'Quastenflossler'],
    'Quastenflosser',
    'Die Flossen dieser Fische enthalten Knochen und Muskeln, die an die Gliedmaßen der Landwirbeltiere erinnern. Man hielt die Gruppe lange für ausgestorben, bis 1938 ein lebendes Tier gefangen wurde.',
    'Die nächsten Verwandten der Landwirbeltiere unter den Fischen haben kräftige, gelenkige Flossen. Sie stützen sich auf Knochen, die in ähnlicher Anordnung auch in den Beinen vorkommen.',
  ),
  wl.mc(
    'lungenatmung',
    'Warum konnten Fische mit Lungen in sauerstoffarmen Gewässern besser überleben?',
    'Sie konnten zusätzlich Luft atmen',
    [
      'Sie konnten Sauerstoff über längere Flossen aufnehmen',
      'Sie konnten ihre Kiemen tiefer unter Wasser verstecken',
      'Sie benötigten insgesamt weniger Nahrung zum Wachsen',
    ],
    'In warmem, flachem Wasser löst sich wenig Sauerstoff. Tiere, die auch Luft nutzen, haben dann einen Vorteil.',
    'Aus Ausstülpungen des Darms entwickelten sich Lungen. Sie sind bei Lungenfischen und Landwirbeltieren zu finden.',
  ),
  wl.cloze(
    'devon-luecke',
    'Ergänze den Namen des Erdzeitalters.',
    'Der Übergang der Wirbeltiere vom Wasser an Land fand im Erdzeitalter ___ statt.',
    [['Devon']],
    'Im Devon entstanden die ersten Landwirbeltiere, die wichtigsten Übergangsfossilien stammen aus Gesteinen dieses Zeitalters.',
    'Die Erdgeschichte wird in Zeitalter gegliedert, die nach Gesteinen und Fundorten benannt sind. Jedes dauerte viele Millionen Jahre.',
  ),
  wl.classify(
    'vorteile-lebensraum',
    'Wasser und Land bieten verschiedene Vorteile. Ordne jeden Vorteil dem passenden Lebensraum zu.',
    ['Vorteil des Landes', 'Vorteil des Wassers'],
    [
      ['Viel Sauerstoff in der Luft', 0],
      ['Der Auftrieb trägt das Körpergewicht', 1],
      ['Neue Nahrungsquellen wie Insekten und Pflanzen', 0],
      ['Gleichmäßige Temperatur', 1],
      ['Weniger Wasserräuber', 0],
      ['Schutz vor Austrocknung', 1],
    ],
    'Die Luft enthält deutlich mehr Sauerstoff als Wasser und bot neue Nahrung. Dafür trägt das Wasser den Körper und hält die Haut feucht.',
    'Ein Lebensraumwechsel bringt Vorteile und Nachteile. Ob er sich durchsetzt, hängt davon ab, ob Tiere damit häufiger überleben und Nachkommen haben.',
  ),
  wl.cause(
    'merkmal-funktion',
    'Neue Körperbaumerkmale erleichtern das Leben an Land. Ordne jedem Merkmal die passende Funktion zu. Eine Funktion passt zu keinem Merkmal.',
    [
      ['Kräftige Gliedmaßen mit Gelenken', 'Sie tragen den Körper und ermöglichen das Laufen'],
      ['Lungen', 'Sie nehmen Sauerstoff aus der Luft auf'],
      ['Verbindung des Beckens mit der Wirbelsäule', 'Das Körpergewicht wird auf die Hinterbeine übertragen'],
    ],
    ['Sie leiten Schallwellen im Wasser'],
    'Mit Gliedmaßen, Lungen und festem Becken konnte sich der Körper an Land bewegen und atmen.',
    'Die Veränderungen entstanden schrittweise über viele Generationen. Jede Zwischenstufe war für ihre Träger nützlich.',
    'Merkmal',
    'Funktion',
  ),
  wl.multi(
    'fossil-aussage',
    'Was lässt sich aus Funden wie Tiktaalik ableiten?',
    ['Landwirbeltiere entstanden aus fischartigen Vorfahren', 'Der Übergang verlief schrittweise über viele Generationen'],
    [
      'Alle heutigen Fische stammen von Tiktaalik ab',
      'Die Übergangsform war das Ziel der Entwicklung',
      'Das Landleben entstand innerhalb weniger Jahre',
    ],
    'Übergangsformen zeigen Merkmale zweier Gruppen und belegen die Verwandtschaft. Sie sind Zwischenstufen und nicht Vorfahren aller heutigen Tiere einer Gruppe.',
    'Die Evolution folgt keinem Ziel. Merkmale breiten sich aus, wenn ihre Träger häufiger überleben und Nachkommen haben.',
  ),
  wl.sort(
    'erdzeitalter',
    'Ordne die Erdzeitalter von dem ältesten zum jüngsten.',
    ['Kambrium', 'Silur', 'Devon', 'Karbon', 'Perm'],
    'Auf das Kambrium folgen Ordovizium, Silur, Devon, Karbon und Perm. Im Devon erschienen die ersten Landwirbeltiere.',
    'Die Erdgeschichte wird in Zeitalter gegliedert, die nach Gesteinen und Fossilien benannt sind. Ältere Zeitalter liegen in tieferen Gesteinsschichten.',
  ),
)

// ═══ 9 · Fossilien modellhaft nachbilden (rs) ════════════════════════════════

const fo = bank('fossilien-modelle', 'Wikipedia: Fossil', 'https://de.wikipedia.org/wiki/Fossil')

const FOSSILIEN_MODELLE = gen(
  fo.classify(
    'fossilart',
    'Fossilien entstehen auf verschiedene Weise. Ordne jedes Beispiel der passenden Fossilart zu.',
    ['Abdruck', 'Steinkern', 'Einschluss'],
    [
      ['Blattabdruck im Schiefer', 0],
      ['Käfer im Bernstein', 2],
      ['Mammut im Dauerfrostboden', 2],
      ['Mit Sediment gefüllter Hohlraum einer aufgelösten Muschelschale', 1],
      ['Trittsiegel im Sandstein', 0],
      ['Ammonit als ausgefüllte Innenform', 1],
    ],
    'Ein Abdruck zeigt die Außenform in einer Gesteinsschicht. Ein Steinkern entsteht, wenn Sediment einen Hohlraum füllt, und ein Einschluss bewahrt den Körper in Harz oder Eis.',
    'Fossilien sind Reste oder Spuren von Lebewesen aus früheren Erdzeitaltern. Je nach Material und Umgebung bleiben sie auf unterschiedliche Weise erhalten.',
  ),
  fo.sort(
    'modell-abdruck',
    'Du stellst den Abdruck einer Muschel im Modell nach. Bringe die Arbeitsschritte in die richtige Reihenfolge.',
    [
      'Ton flach ausrollen',
      'Die Muschel fest in den Ton drücken',
      'Die Muschel vorsichtig entfernen',
      'Gips anrühren und in die Form gießen',
      'Nach dem Aushärten den Abguss lösen und mit dem Original vergleichen',
    ],
    'Zuerst entsteht die Hohlform im Ton, danach wird sie mit Gips ausgegossen. Erst nach dem Aushärten kann man Abguss und Original vergleichen.',
    'Modelle machen Vorgänge der Erdgeschichte im Klassenraum verständlich. Man darf sie aber nicht mit dem echten Fossil gleichsetzen.',
  ),
  fo.sort(
    'fossilisation',
    'Ein Fisch wird zum Fossil. Bringe die Schritte der Entstehung in die richtige Reihenfolge.',
    [
      'Ein toter Fisch sinkt auf den Grund eines Sees',
      'Schlamm bedeckt ihn rasch und schließt die Luft ab',
      'Weitere Schichten pressen die Ablagerung zu Gestein',
      'Mineralien verfestigen die Knochen',
      'Abtragung legt das Fossil Millionen Jahre später frei',
    ],
    'Ohne rasche Einbettung zersetzen Aasfresser und Fäulnis den Körper. Nur unter Sauerstoffabschluss und unter neuen Schichten bleibt er erhalten.',
    'Fossilien bilden sich aus Resten, die schnell in Sediment eingebettet werden. Weichteile gehen meist verloren, Hartteile bleiben erhalten.',
  ),
  fo.match(
    'entstehung',
    'Ordne jeder Fossilart die passende Entstehung zu. Eine Aussage passt zu keiner Fossilart.',
    ['Abdruck', 'Versteinerung', 'Bernsteineinschluss'],
    [
      'Hohlform im Sediment, die die Gestalt eines Körpers wiedergibt',
      'Mineralien ersetzen organische Stoffe im Gewebe',
      'Harz umschließt einen Organismus und erhärtet',
    ],
    'Ein Fossil entsteht nur an der Erdoberfläche',
    'Beim Abdruck bleibt nur die Form erhalten. Bei der Versteinerung wandelt sich das Gewebe in Mineralien um, und im Bernstein wird der Körper in Harz eingeschlossen.',
    'Fossilien entstehen unter besonderen Bedingungen. Je nachdem, wo und wie ein Lebewesen eingebettet wird, bleibt mehr oder weniger von ihm erhalten.',
  ),
  fo.cause(
    'bedingungen',
    'Nicht jedes Lebewesen wird zum Fossil. Ordne jeder Bedingung die passende Folge zu. Eine Folge passt zu keiner Bedingung.',
    [
      ['Rasche Bedeckung mit Schlamm', 'Aasfresser und Fäulnis können kaum wirken'],
      ['Kein Sauerstoff am Gewässergrund', 'Zersetzer arbeiten kaum, der Körper bleibt erhalten'],
      ['Weicher Körper ohne Skelett', 'Es entstehen nur selten Fossilien'],
    ],
    ['Harte Teile werden immer zuerst zerstört'],
    'Fossilisation braucht schnelle Einbettung und wenig Sauerstoff. Weichteile zerfallen sonst, bevor sie im Gestein erhalten bleiben.',
    'Aus der Erdgeschichte kennen wir daher vor allem Lebewesen mit Hartteilen. Von vielen weichen Tieren fehlen Funde.',
    'Bedingung',
    'Folge',
  ),
  fo.mc(
    'quallen',
    'Warum sind Fossilien von Quallen viel seltener als solche von Muscheln?',
    'Weichteile zerfallen schnell, bevor Gestein sie umschließt',
    [
      'Quallen sind erst viel später entstanden als Muscheln',
      'Quallen leben im Süßwasser und bilden dort keine Reste',
      'Muscheln werden vom Meer häufiger an Land gespült',
    ],
    'Muscheln besitzen feste Schalen, die lange erhalten bleiben. Quallen bestehen fast vollständig aus weichem Gewebe, das rasch verfällt.',
    'Dass ein Lebewesen als Fossil überliefert wird, hängt von seinem Körperbau und den Umgebungsbedingungen ab. Die Fossilüberlieferung ist deshalb lückenhaft.',
  ),
  fo.multi(
    'modellgrenzen',
    'Wo liegen die Grenzen des Gipsabdrucks als Modell für ein Fossil?',
    [
      'Das Modell entsteht in Minuten statt in Millionen Jahren',
      'Der Gips ist kein versteinertes Gewebe wie bei einem echten Fossil',
      'Der Gips ersetzt nicht den natürlichen Druck im Gestein',
    ],
    [
      'Der Abdruck zeigt keine Form der Schale',
      'Aus dem Modell kann man nichts über Fossilien lernen',
      'Echte Fossilien entstehen ebenfalls innerhalb weniger Minuten',
    ],
    'Ein Modell zeigt einen Aspekt, etwa die Form eines Abdrucks. Zeit, Druck und chemische Vorgänge der echten Fossilisation lassen sich im Klassenraum nicht nachstellen.',
    'Jedes Modell vereinfacht das Original. Man muss deshalb benennen, welche Eigenschaften übereinstimmen und welche nicht.',
  ),
  fo.calc(
    'sediment',
    'In einem See lagern sich in 100 Jahren etwa 5 cm Sediment ab (Angabe in dieser Aufgabe). Eine Fossilschicht liegt 60 cm unter der Oberfläche. Wie alt ist die Schicht ungefähr?',
    1200,
    'integer',
    'Jahre',
    '1 200 Jahre',
    '60 cm sind 12 · 5 cm. Also hat die Ablagerung 12 · 100 Jahre = 1 200 Jahre gedauert.',
    'Ungestörte Schichten lagern sich nacheinander ab. Aus der Dicke und der Ablagerungsgeschwindigkeit lässt sich das Alter schätzen.',
  ),
  fo.calc(
    'schichten-unterschied',
    'Schicht A liegt 120 cm, Schicht B 40 cm unter der Oberfläche. In diesem See lagern sich 2 cm Sediment in 100 Jahren ab (Angabe in dieser Aufgabe). Wie viele Jahre älter ist A als B?',
    4000,
    'integer',
    'Jahre',
    '4 000 Jahre',
    'Der Abstand beträgt 120 cm − 40 cm = 80 cm. Das sind 40 · 2 cm, also 40 · 100 Jahre = 4 000 Jahre.',
    'Der Altersunterschied zweier Schichten lässt sich aus ihrem Abstand berechnen. Voraussetzung ist, dass sich Sediment gleichmäßig abgelagert hat.',
  ),
  fo.calc(
    'massstab',
    'Das Modell eines Ammoniten ist dreimal so groß wie das Original. Das Modell hat einen Durchmesser von 9 cm. Wie groß ist das Original?',
    3,
    'integer',
    'cm',
    '3 cm',
    'Das Modell ist 3-mal so groß wie das Original. Also teilt man 9 cm durch 3 und erhält 3 cm.',
    'Modelle werden oft vergrößert oder verkleinert, damit man Einzelheiten besser sieht. Den Maßstab muss man beim Übertragen auf das Original beachten.',
  ),
  fo.mc(
    'schichtenfolge',
    'In einem ungestörten Profil liegen Fossilien in drei Schichten übereinander. Welche Aussage über das Alter gilt?',
    'Die unterste Schicht ist die älteste',
    [
      'Die oberste Schicht ist die älteste',
      'Alle Schichten sind gleich alt',
      'Das Alter hängt von der Farbe des Gesteins ab',
    ],
    'Sedimente lagern sich Schicht auf Schicht ab. Was unten liegt, wurde zuerst abgelagert.',
    'Geologen untersuchen Gesteinsprofile, um die Geschichte eines Gebiets zu rekonstruieren. Ein Profil ist ein senkrechter Anschnitt durch den Boden oder das Gestein.',
  ),
  fo.text(
    'steinkern',
    'Löst sich die Schale einer Muschel auf und füllt Sediment den Hohlraum, bleibt eine ausgefüllte Innenform übrig. Wie heißt sie?',
    ['Steinkern'],
    'Steinkern',
    'Der Steinkern gibt die Form des Innenraums wieder. Die Schale selbst fehlt, oft ist nur ihr Abdruck zu sehen.',
    'Bei Schalen von Muscheln, Schnecken oder Ammoniten lösen sich die Kalkschalen oft im Gestein auf. Zurück bleibt eine Form aus dem Material der Umgebung.',
  ),
  fo.classify(
    'fossil-oder-nicht',
    'Nicht alles Alte ist ein Fossil. Ordne zu, was ein Fossil ist und was nicht.',
    ['Fossil', 'Kein Fossil'],
    [
      ['Käfer in 40 Millionen Jahre altem Bernstein', 0],
      ['Muschelschale vom gestrigen Strandspaziergang', 1],
      ['Abdruck eines Farnblatts im Schiefer', 0],
      ['Skelett im Biologieraum der Schule', 1],
      ['Trittspur eines Sauriers im Sandstein', 0],
      ['Gipsabguss einer Muschel aus dem Unterricht', 1],
    ],
    'Fossilien sind Reste oder Spuren von Lebewesen aus der Erdgeschichte. Frische Reste und Nachbildungen sind keine Fossilien.',
    'Ein Fossil muss in Gestein oder einem anderen Material über sehr lange Zeit überliefert sein. Modelle ahmen diese Vorgänge nur nach.',
  ),
  fo.cloze(
    'bernstein',
    'Ergänze das Wort.',
    'Wird ein kleines Tier von Baumharz umschlossen, bleibt es nach Millionen Jahren im ___ erhalten.',
    [['Bernstein']],
    'Harz erhärtet an der Luft und wird mit der Zeit zu Bernstein. Selbst feine Körperteile bleiben darin sichtbar.',
    'Manche Fossilien zeigen ungewöhnlich viele Einzelheiten. Das liegt daran, dass der Körper unter Luftabschluss eingeschlossen wurde.',
  ),
  fo.curve(
    'c14-zerfall',
    'Radioaktive Stoffe zerfallen mit der Zeit. Der Zeitraum, in dem sich die vorhandene Menge halbiert, ist die Halbwertszeit. Für die Datierung junger Fossilien nutzt man ein Kohlenstoffisotop.',
    {
      question:
        'Der Anteil des Kohlenstoffisotops 14C in einem Rest halbiert sich alle 5 000 Jahre (vereinfachte Angabe in dieser Aufgabe). Zu Beginn sind es 100 %. Zeichne den Verlauf des Anteils für 20 000 Jahre (Zeitachse in Tausend Jahren).',
      xAxis: { min: 0, max: 20, step: 5, label: 'Zeit t in 1 000 Jahren' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Anteil von 14C in %' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => 100 * Math.pow(0.5, t / 5), 0, 20, 41) },
      keyXs: [5, 10],
      tolerance: { abs: 8 },
      features: [
        { type: 'startsAt', y: 100, tol: 6 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 20, minChange: 60 },
      ],
      solution: 'Fallende Kurve: 100 % bei 0, 50 % bei 5 000, 25 % bei 10 000, etwa 12 % bei 15 000 und etwa 6 % bei 20 000 Jahren.',
      explanation: 'Nach jeder Halbwertszeit bleibt nur die Hälfte übrig. Die Kurve fällt zuerst steil und läuft dann flach aus.',
    },
  ),
)

// ═══ 10 · Experimentieren, Protokollieren und Diagramme (rs) ═════════════════

const ex = bank('experimentieren-diagramme-os', 'Wikipedia: Experiment', 'https://de.wikipedia.org/wiki/Experiment')

const EXPERIMENTIEREN_DIAGRAMME = gen(
  ex.curve(
    'puls-erholung',
    'Nach einer Belastung sinkt der Puls wieder auf den Ruhewert. Messwerte stellt man als Punkte in einem Diagramm dar und verbindet sie zu einer Kurve.',
    {
      question:
        'Nach einem Lauf wird der Puls einer Schülerin gemessen: 0 min: 150, 1 min: 120, 2 min: 100, 3 min: 90, 4 min: 84, 5 min: 80 Schläge pro Minute. Zeichne das Diagramm der Wertetabelle.',
      xAxis: { min: 0, max: 5, step: 1, label: 'Zeit t in min' },
      yAxis: { min: 60, max: 160, step: 20, label: 'Puls in 1/min' },
      target: {
        type: 'samples',
        points: [
          [0, 150],
          [1, 120],
          [2, 100],
          [3, 90],
          [4, 84],
          [5, 80],
        ],
      },
      tolerance: { abs: 8 },
      features: [{ type: 'monotonic', dir: 'decreasing', from: 0, to: 5, minChange: 40 }],
      solution: 'Kurve durch (0|150), (1|120), (2|100), (3|90), (4|84), (5|80).',
      explanation: 'Der Puls fällt am Anfang schnell und nähert sich dann dem Ruhewert. Deshalb wird die Kurve flacher.',
    },
  ),
  ex.curve(
    'keimrate-temperatur',
    'Viele Lebensvorgänge hängen von der Temperatur ab. Man untersucht das mit Messreihen bei mehreren Temperaturen und trägt die Ergebnisse in ein Diagramm ein.',
    {
      question:
        'Samen keimen bei verschiedenen Temperaturen: 10 °C: 20 %, 20 °C: 70 %, 30 °C: 95 %, 40 °C: 40 % der Samen. Zeichne die Keimrate in Abhängigkeit von der Temperatur.',
      xAxis: { min: 10, max: 40, step: 10, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Keimrate in %' },
      target: {
        type: 'samples',
        points: [
          [10, 20],
          [20, 70],
          [30, 95],
          [40, 40],
        ],
      },
      tolerance: { abs: 12 },
      features: [{ type: 'maximum', x: 30, tol: 5 }],
      solution: 'Kurve durch (10|20), (20|70), (30|95) und (40|40) mit dem Maximum bei 30 °C.',
      explanation: 'Die Keimrate steigt zuerst mit der Temperatur und fällt bei großer Wärme wieder ab. Das Optimum liegt im Versuch bei 30 °C.',
    },
  ),
  ex.calc(
    'mittelwert',
    'Die Keimdauer von vier Samen eines Versuchs beträgt 6, 7, 9 und 6 Tage. Wie groß ist der Mittelwert?',
    7,
    'integer',
    'Tage',
    '7 Tage',
    'Die Summe beträgt 6 + 7 + 9 + 6 = 28. Geteilt durch 4 ergibt das 7.',
    'Der Mittelwert fasst eine Messreihe in einer Zahl zusammen. Er hängt von allen Werten ab, auch von einem einzelnen Ausreißer.',
  ),
  ex.calc(
    'keimrate-prozent',
    'Von 40 Samen keimen im Versuch 34. Wie viel Prozent der Samen keimen?',
    85,
    'integer',
    '%',
    '85 %',
    'Man teilt 34 durch 40: 34 : 40 = 0,85. Das sind 85 %.',
    'Prozentwerte machen Versuche mit unterschiedlicher Anzahl von Samen vergleichbar. Man gibt dazu den Anteil an der Gesamtzahl an.',
  ),
  ex.calc(
    'prozent-aenderung',
    'Bei 20 °C keimen 12 Samen, bei 30 °C keimen 18 Samen. Um wie viel Prozent ist die Zahl bei 30 °C höher als bei 20 °C?',
    50,
    'integer',
    '%',
    '50 %',
    'Der Unterschied beträgt 18 − 12 = 6. Bezogen auf 12 sind das 6 : 12 = 0,5, also 50 %.',
    'Eine prozentuale Änderung bezieht sich immer auf den Ausgangswert. Damit lassen sich Zuwächse verschiedener Messreihen vergleichen.',
  ),
  ex.calc(
    'wachstumsrate',
    'Eine Pflanze wächst gleichmäßig in 8 Tagen von 4 cm auf 20 cm. Wie viele cm wächst sie pro Tag?',
    2,
    'integer',
    'cm',
    '2 cm pro Tag',
    'Der Zuwachs beträgt 20 cm − 4 cm = 16 cm. Geteilt durch 8 Tage ergibt das 2 cm pro Tag.',
    'Die Wachstumsrate zeigt, wie schnell sich eine Größe ändert. In einem Diagramm entspricht sie der Steigung der Kurve.',
  ),
  ex.sort(
    'protokoll-digital',
    'Ein Experiment mit Sensor und Tabellenkalkulation wird durchgeführt. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Fragestellung und Vermutung formulieren',
      'Versuch mit Sensor aufbauen',
      'Messreihe aufnehmen',
      'Messwerte in eine Tabelle übertragen',
      'Diagramm erstellen und Ergebnis deuten',
    ],
    'Man plant zuerst den Versuch, misst dann, hält die Werte in einer Tabelle fest und zeichnet erst danach das Diagramm.',
    'Digitale Messwerterfassung liefert viele Werte in kurzer Zeit. Eine geordnete Tabelle ist die Grundlage für jedes Diagramm.',
  ),
  ex.multi(
    'diagrammaussagen',
    'Bohnenpflanzen wurden bei 10, 20, 30 und 40 °C gehalten. Nach 10 Tagen waren sie 2 cm, 9 cm, 12 cm und 3 cm hoch. Welche Aussagen stützt die Wertetabelle?',
    [
      'Bei 30 °C war die Höhe im Versuch am größten',
      'Zu niedrige und zu hohe Temperaturen bremsen das Wachstum',
      'Von 10 °C auf 20 °C nahm die Höhe um 7 cm zu',
    ],
    [
      'Je wärmer es ist, desto höher wachsen die Pflanzen',
      'Bei 40 °C wachsen die Pflanzen am besten',
      'Zwischen 20 °C und 30 °C sinkt die Höhe',
    ],
    'Man liest zuerst die Werte ab und vergleicht sie dann. Ein Maximum zeigt, dass es einen günstigsten Bereich gibt.',
    'Aus Tabellen und Diagrammen kann man Tendenzen, Extremwerte und Zusammenhänge ablesen. Aussagen müssen immer zu den Werten passen.',
  ),
  ex.classify(
    'variablen',
    'Ein Fisch wird bei verschiedenen Wassertemperaturen beobachtet, dabei werden seine Kiemenschläge pro Minute gezählt. Ordne jede Größe zu.',
    ['Wird verändert', 'Wird gemessen', 'Bleibt gleich'],
    [
      ['Wassertemperatur', 0],
      ['Zahl der Kiemenschläge je Minute', 1],
      ['Fischart und Größe', 2],
      ['Dauer jeder Zählung', 2],
      ['Lichtverhältnisse im Raum', 2],
    ],
    'Die Temperatur ist die Größe, deren Wirkung man prüft. Gemessen wird die Reaktion des Fisches, alles andere muss gleich bleiben.',
    'Ein Experiment untersucht den Einfluss einer Größe auf eine andere. Damit das gelingt, hält man alle übrigen Bedingungen konstant.',
  ),
  ex.cause(
    'messunsicherheit',
    'Messwerte sind nie völlig genau. Ordne jeder Messsituation die passende Wirkung zu. Eine Wirkung passt zu keiner Messsituation.',
    [
      ['Es wird nur ein einziges Mal gemessen', 'Ein zufälliger Fehler bleibt unbemerkt'],
      ['Mehrere Messungen werden gemittelt', 'Der Wert wird zuverlässiger und die Streuung ist erkennbar'],
      ['Die Skala wird schräg von der Seite abgelesen', 'Es entsteht ein Ablesefehler, der alle Werte gleich verschiebt'],
    ],
    ['Der Messwert wird dadurch automatisch richtig'],
    'Zufällige Fehler lassen sich durch Wiederholungen verkleinern. Fehler beim Ablesen entstehen dagegen jedes Mal auf dieselbe Weise.',
    'Jede Messung hat eine Unsicherheit. Wer sie abschätzt und angibt, macht sein Ergebnis überprüfbar.',
    'Messsituation',
    'Wirkung',
  ),
  ex.mc(
    'ausreisser',
    'In einer Messreihe weicht ein Wert stark von allen anderen ab. Was ist sinnvoll?',
    'Die Messung wiederholen und die Ursache der Abweichung prüfen',
    [
      'Den Wert sofort löschen, damit die Kurve glatt wird',
      'Alle anderen Werte dem abweichenden Wert angleichen',
      'Den Wert unverändert lassen und die Kurve nach ihm ausrichten',
    ],
    'Ein Ausreißer kann auf einen Messfehler oder auf ein echtes Ergebnis hinweisen. Das lässt sich nur durch Wiederholen und Prüfen klären.',
    'Werte dürfen nicht nach Wunsch verändert oder weggelassen werden. Alle Entscheidungen im Umgang mit Daten gehören ins Protokoll.',
  ),
  ex.stopRead(
    'atemfrequenz-stoppuhr',
    'Zeitmessungen gehören zu vielen Experimenten. Man liest die Zeit an der Stoppuhr genau ab und notiert sie mit Einheit.',
    {
      question: 'Beim Versuch zur Atemfrequenz wird nach dem Treppenlaufen die Dauer von 20 Atemzügen gemessen. Lies die Zeit an der Stoppuhr ab.',
      value: 48.2,
      solution: 'Die 20 Atemzüge dauerten 48,2 s.',
      explanation: 'Die Stoppuhr zeigt 48,2 s. Daraus lässt sich später die Zahl der Atemzüge pro Minute berechnen.',
    },
  ),
  ex.mc(
    'diagrammtyp',
    'Welches Diagramm eignet sich, um den Verlauf der Temperatur über einen Tag darzustellen?',
    'Ein Liniendiagramm mit der Zeit auf der waagerechten Achse',
    [
      'Ein Kreisdiagramm mit einem Sektor für jede Stunde',
      'Ein Säulendiagramm ohne Beschriftung der Achsen',
      'Eine Tabelle, die nur den höchsten Wert zeigt',
    ],
    'Ein Verlauf über die Zeit wird am besten mit einer Linie dargestellt. Die Achsen müssen mit Größe und Einheit beschriftet sein.',
    'Die Wahl des Diagramms hängt davon ab, was gezeigt werden soll. Kreisdiagramme zeigen Anteile, Liniendiagramme Verläufe.',
  ),
  ex.match(
    'fachbegriffe',
    'Ordne jedem Begriff die passende Erklärung zu. Eine Erklärung passt zu keinem Begriff.',
    ['Mittelwert', 'Maximum', 'Messunsicherheit'],
    [
      'Summe aller Werte geteilt durch ihre Anzahl',
      'Der größte Wert einer Messreihe',
      'Mögliche Abweichung des Messwerts vom wahren Wert',
    ],
    'Verhältnis zweier Größen als Bruch',
    'Der Mittelwert fasst eine Reihe zusammen, das Maximum nennt den größten Wert, und die Messunsicherheit beschreibt, wie genau eine Messung ist.',
    'Für die Auswertung von Daten braucht man einheitliche Begriffe. Sie erlauben es, Ergebnisse knapp und eindeutig zu beschreiben.',
  ),
  ex.cloze(
    'digital',
    'Ergänze das Wort.',
    'Mit einem Sensor werden Messwerte direkt an einen Computer übertragen und dort in einer ___ gespeichert, aus der man Diagramme erstellen kann.',
    [['Tabellenkalkulation', 'Tabelle', 'Software']],
    'Die Werte stehen anschließend in Zeilen und Spalten. Daraus kann das Programm Diagramme zeichnen und Mittelwerte berechnen.',
    'Digitale Messgeräte erfassen Werte schnell und in gleichen Zeitabständen. Computerprogramme helfen beim Ordnen und Darstellen.',
  ),
)

// ═══ 11 · Software bei evolutionsbiologischen Themen (rs) ════════════════════

const sw = bank('software-evolution', 'Wikipedia: Selektion (Evolution)', 'https://de.wikipedia.org/wiki/Selektion_(Evolution)')

const SOFTWARE_EVOLUTION = gen(
  sw.curve(
    'anteil-dunkel',
    'Eine Simulation zeigt in jeder Generation den Anteil einer Falterform an. Beim Auswerten liest man den Verlauf der Häufigkeit über die Generationen ab.',
    {
      question:
        'In einer Simulation sitzen Falter auf dunkler Baumrinde, helle Falter werden häufiger gefressen. Der Anteil dunkler Falter beträgt zu Beginn 5 %. Zeichne, wie sich der Anteil dunkler Falter über 10 Generationen entwickeln könnte.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Generation' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Anteil dunkler Falter in %' },
      sample: cdSamplesFromFunction((g) => 100 / (1 + 19 * Math.exp(-0.6 * g)), 0, 10, 41),
      features: [
        { type: 'startsAt', y: 5, tol: 6 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 10, minChange: 50 },
        { type: 'endsAt', y: 95, tol: 10 },
      ],
      solution: 'Ansteigende, S-förmige Kurve von etwa 5 % auf etwa 95 %.',
      explanation: 'Dunkle Falter werden seltener gefressen und haben mehr Nachkommen. Ihr Anteil nimmt zu, zuerst langsam, dann schneller, am Ende nähert er sich 100 %.',
    },
  ),
  sw.curve(
    'anteil-hell',
    'Ändert sich die Umwelt, verschiebt sich auch die Auslese. Das lässt sich in Simulationen leicht ausprobieren.',
    {
      question:
        'In der Simulation wird die Rinde nun hell gestellt. Zu Beginn sind 85 % der Falter dunkel. Zeichne, wie sich der Anteil dunkler Falter über 10 Generationen verändern könnte.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Generation' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Anteil dunkler Falter in %' },
      sample: cdSamplesFromFunction((g) => 100 - 100 / (1 + 5.67 * Math.exp(-0.6 * g)) , 0, 10, 41),
      features: [
        { type: 'startsAt', y: 85, tol: 8 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 10, minChange: 50 },
        { type: 'endsAt', y: 8, tol: 10 },
      ],
      solution: 'Fallende Kurve von etwa 85 % auf unter 10 %.',
      explanation: 'Jetzt fallen dunkle Falter auf der hellen Rinde auf und werden häufiger gefressen. Helle Falter hinterlassen mehr Nachkommen, der Anteil der dunklen sinkt.',
    },
  ),
  sw.calc(
    'prozent-aenderung',
    'In der Simulation steigt die Zahl der dunklen Falter von 40 auf 50. Um wie viel Prozent hat sie zugenommen?',
    25,
    'integer',
    '%',
    '25 %',
    'Die Zunahme beträgt 50 − 40 = 10. Bezogen auf den Anfangswert 40 sind das 10 : 40 = 0,25, also 25 %.',
    'Prozentuale Änderungen beziehen sich immer auf den Anfangswert. Dadurch kann man Verläufe verschiedener Simulationen vergleichen.',
  ),
  sw.calc(
    'anzahl-hell',
    'In der Simulation leben 500 Falter, davon sind 30 % hell. Wie viele helle Falter sind das?',
    150,
    'integer',
    'Falter',
    '150 Falter',
    'Man berechnet 30 % von 500: 500 · 0,3 = 150.',
    'Simulationen arbeiten mit Anteilen und Zahlen zugleich. Beides lässt sich ineinander umrechnen.',
  ),
  sw.calc(
    'verdopplung',
    'In einer Simulation verdoppelt sich der Anteil einer Falterform in jeder Generation. Er beträgt zu Beginn 3 %. Wie groß ist er nach 3 Generationen?',
    24,
    'integer',
    '%',
    '24 %',
    'Nach der 1. Generation sind es 6 %, nach der 2. 12 % und nach der 3. 24 %.',
    'Solche Verdopplungen sind in Modellen für kurze Zeit möglich. In der Natur wird der Anstieg durch begrenzte Ressourcen und weitere Faktoren gebremst.',
  ),
  sw.sort(
    'bedienschritte',
    'Du führst eine Selektionssimulation am Computer aus. Bringe die Bedienschritte in die richtige Reihenfolge.',
    [
      'Anfangshäufigkeit der Falterformen festlegen',
      'Selektionsdruck einstellen',
      'Anzahl der Generationen wählen',
      'Simulation starten',
      'Verlaufsdiagramm ablesen und deuten',
    ],
    'Erst legt man die Ausgangsbedingungen fest, dann startet man den Lauf. Das Ergebnis wertet man am Ende aus.',
    'Computermodelle brauchen genau definierte Einstellungen. Ändert man eine Einstellung, kann man die Wirkung im Ergebnis vergleichen.',
  ),
  sw.cause(
    'selektionsdruck',
    'Der Selektionsdruck bestimmt den Verlauf einer Simulation. Ordne jeder Einstellung die passende Wirkung zu. Eine Wirkung passt zu keiner Einstellung.',
    [
      ['Räuber erkennen helle Falter auf dunkler Rinde leicht', 'Helle Falter werden häufiger gefressen und haben weniger Nachkommen'],
      ['Der Selektionsdruck wird erhöht', 'Der Anteil ändert sich in weniger Generationen'],
      ['Der Selektionsdruck wird auf null gestellt', 'Die Häufigkeit bleibt bis auf Zufallsschwankungen gleich'],
    ],
    ['Alle Falter färben sich in der Simulation sofort um'],
    'Selektion wirkt über Unterschiede im Überleben und in der Fortpflanzung. Ohne Unterschiede gibt es keine Auslese, und der Anteil ändert sich nicht gerichtet.',
    'Ein Simulationsprogramm rechnet mit Zahlen für Überleben und Fortpflanzung. Damit lässt sich zeigen, wie stark eine Auslese wirkt.',
    'Einstellung',
    'Wirkung',
  ),
  sw.multi(
    'deutung',
    'In einer Simulation steigt der Anteil einer Falterform über zehn Generationen von 10 % auf 85 %. Welche Deutungen sind sinnvoll?',
    [
      'Die Form hat im Modell einen Überlebensvorteil',
      'Der Anteil verändert sich in der Population, nicht im einzelnen Tier',
      'Mit weiteren Generationen würde sich der Anteil 100 % nähern',
    ],
    [
      'Einzelne Falter haben die Form durch Anstrengung erworben',
      'Die Simulation beweist, dass es in der Natur genauso läuft',
      'Der Anteil muss sich auf jeden Fall bei 50 % einpendeln',
    ],
    'Selektion verändert die Häufigkeit von Erbanlagen in einer Population. Einzelne Individuen behalten ihre Merkmale ihr Leben lang.',
    'Eine Simulation zeigt, was unter bestimmten Annahmen geschieht. Ob die Natur dasselbe Ergebnis liefert, muss man durch Beobachtungen prüfen.',
  ),
  sw.multi(
    'grenzen',
    'Welche Grenzen haben Simulationen?',
    [
      'Sie vereinfachen, viele Faktoren der Natur fehlen',
      'Die Ergebnisse hängen von den eingegebenen Annahmen ab',
    ],
    [
      'Sie liefern immer genau die Werte der Natur',
      'Sie kommen ohne jede Annahme aus',
      'Sie ersetzen Beobachtungen im Freiland vollständig',
    ],
    'Ein Modell enthält nur die Einflüsse, die man eingibt. Ergebnisse gelten daher nur unter diesen Bedingungen.',
    'Simulationen sind Werkzeuge für Vorhersagen und Vergleiche. Beobachtungen und Experimente in der Natur bleiben notwendig.',
  ),
  sw.match(
    'begriffe',
    'Ordne jedem Begriff die passende Erklärung zu. Eine Erklärung passt zu keinem Begriff.',
    ['Selektionsdruck', 'Generation', 'Allelhäufigkeit'],
    [
      'Stärke, mit der die Umwelt Träger bestimmter Merkmale benachteiligt',
      'Alle Nachkommen, die auf ihre Eltern folgen',
      'Anteil einer Genvariante an allen Varianten in einer Population',
    ],
    'Zahl der Gene in einer einzelnen Zelle',
    'Der Selektionsdruck beschreibt die Stärke der Auslese, die Generation eine Folge von Eltern und Nachkommen, und die Allelhäufigkeit den Anteil einer Genvariante.',
    'Evolution lässt sich mit Zahlen beschreiben. In Simulationen werden die Anteile von Genvarianten über viele Generationen verfolgt.',
  ),
  sw.classify(
    'modell-natur',
    'Eine Simulation ist ein Modell. Ordne jede Aussage dem Modell oder der Natur zu.',
    ['In der Simulation', 'In der Natur'],
    [
      ['Der Selektionsdruck wird eingestellt', 0],
      ['Räuber jagen frei lebende Falter', 1],
      ['Zehn Generationen laufen in Sekunden ab', 0],
      ['Die Umwelt ändert sich unvorhersehbar', 1],
      ['Viele Faktoren wirken gleichzeitig auf die Tiere', 1],
      ['Der Zufall kann als Option zugeschaltet werden', 0],
    ],
    'Im Modell bestimmt der Anwender die Bedingungen und den Ablauf. In der Natur wirken viele Einflüsse zugleich und ändern sich ohne Vorgabe.',
    'Modelle machen Zusammenhänge sichtbar, indem sie vieles weglassen. Ihre Ergebnisse müssen mit der Wirklichkeit verglichen werden.',
  ),
  sw.text(
    'selektion-begriff',
    'Wie heißt der Vorgang, bei dem Träger günstiger Merkmale häufiger überleben und sich häufiger fortpflanzen als andere?',
    ['Selektion', 'natürliche Selektion', 'Auslese', 'natürliche Auslese'],
    'Selektion (natürliche Auslese)',
    'In der Simulation vermehren sich die besser angepassten Falter stärker. Dadurch nimmt ihr Anteil in der Population zu.',
    'Individuen einer Population unterscheiden sich in ihren Merkmalen. Welche Merkmale sich ausbreiten, hängt von den Bedingungen der Umwelt ab.',
  ),
  sw.mc(
    'zufall',
    'In einer Simulation schwanken die Werte bei wenigen Tieren stärker als bei vielen. Warum?',
    'Der Zufall wirkt stärker, wenn nur wenige Tiere beteiligt sind',
    [
      'Der Selektionsdruck ist bei wenigen Tieren immer größer',
      'Das Programm rechnet bei wenigen Tieren ungenauer',
      'Wenige Tiere können sich nicht fortpflanzen',
    ],
    'Bei kleinen Zahlen können einzelne Zufallsereignisse den Anteil deutlich verändern. Bei großen Zahlen gleichen sie sich aus.',
    'Auch in der Natur spielt Zufall eine Rolle, vor allem in kleinen Populationen. Deshalb wiederholt man Simulationen mehrmals.',
  ),
  sw.mc(
    'birkenspanner',
    'Welches Beispiel aus der Natur passt zu einer Simulation mit wechselndem Anteil heller und dunkler Falter?',
    'Der Birkenspanner in englischen Industriegebieten',
    [
      'Die Ausbreitung der Kartoffel in ganz Europa',
      'Das Zugverhalten der Rauchschwalbe nach Afrika',
      'Die Blütezeit der Winterlinde im Frühsommer',
    ],
    'Im 19. Jahrhundert nahmen in Industriegebieten dunkle Birkenspanner zu, weil sie auf rußgeschwärzter Rinde besser getarnt waren.',
    'Der Birkenspanner ist ein Nachtfalter, der tagsüber auf Baumrinde sitzt. Seine Färbung entscheidet mit darüber, ob Vögel ihn entdecken.',
  ),
  sw.cloze(
    'modell',
    'Ergänze das Wort.',
    'Eine Simulation ist ein ___ der Wirklichkeit: Sie vereinfacht und zeigt nur ausgewählte Zusammenhänge.',
    [['Modell']],
    'Ein Modell hebt wichtige Eigenschaften hervor und lässt andere weg. Dadurch wird ein Zusammenhang überschaubar.',
    'Naturwissenschaftler stellen Vorgänge nach, die zu groß, zu klein oder zu langsam für direkte Beobachtung sind. Dabei lassen sie bewusst vieles weg, um das Wesentliche zu zeigen.',
  ),
)

// ═══ 12 · Artbegriff und Fünf-Reiche-System (gym) ════════════════════════════

const ar = bank('artbegriff-fuenf-reiche', 'Wikipedia: Art (Biologie)', 'https://de.wikipedia.org/wiki/Art_(Biologie)')

const AR_COUPLETS: IdKeyTaskInput['couplets'] = [
  {
    id: '1',
    feature: 'Zellkern',
    a: { text: 'Zellen ohne echten Zellkern', value: 'ohne Kern', taxon: 'bakterien' },
    b: { text: 'Zellen mit echtem Zellkern', value: 'mit Kern', goto: '2' },
  },
  {
    id: '2',
    feature: 'Zellzahl',
    a: { text: 'Einzellig', value: 'einzellig', taxon: 'protisten' },
    b: { text: 'Vielzellig', value: 'vielzellig', goto: '3' },
  },
  {
    id: '3',
    feature: 'Ernährung',
    a: { text: 'Stellt mit Chloroplasten durch Fotosynthese Nährstoffe selbst her', value: 'autotroph', taxon: 'pflanzen' },
    b: { text: 'Nimmt organische Stoffe anderer Lebewesen auf', value: 'heterotroph', goto: '4' },
  },
  {
    id: '4',
    feature: 'Zellwand',
    a: { text: 'Zellen mit Zellwand aus Chitin, Aufnahme gelöster Nährstoffe durch Pilzfäden', value: 'Chitinwand', taxon: 'pilze' },
    b: { text: 'Zellen ohne Zellwand, Nahrung wird verdaut', value: 'keine Wand', taxon: 'tiere' },
  },
]

const AR_TAXA: IdKeyTaskInput['taxa'] = [
  {
    id: 'bakterien',
    label: 'Bakterien',
    description: 'Ein winziger Organismus aus einer einzigen Zelle, dessen Erbgut frei im Zellplasma liegt.',
    traits: { Zellkern: 'ohne Kern' },
  },
  {
    id: 'protisten',
    label: 'Protisten',
    description: 'Ein Lebewesen aus Pfützenwasser, das aus einer einzigen Zelle mit Zellkern besteht und sich mit Wimpern fortbewegt.',
    traits: { Zellkern: 'mit Kern', Zellzahl: 'einzellig' },
  },
  {
    id: 'pflanzen',
    label: 'Pflanzen',
    description: 'Ein vielzelliges Lebewesen mit Zellkern, das mit grünen Chloroplasten aus Licht und Kohlenstoffdioxid Nährstoffe herstellt.',
    traits: { Zellkern: 'mit Kern', Zellzahl: 'vielzellig', Ernährung: 'autotroph' },
  },
  {
    id: 'pilze',
    label: 'Pilze',
    description: 'Ein vielzelliges Lebewesen mit Zellkern, das aus feinen Fäden besteht, keine Fotosynthese betreibt und totes Holz zersetzt.',
    traits: { Zellkern: 'mit Kern', Zellzahl: 'vielzellig', Ernährung: 'heterotroph', Zellwand: 'Chitinwand' },
  },
  {
    id: 'tiere',
    label: 'Tiere',
    description: 'Ein vielzelliges Lebewesen mit Zellkern, dessen Zellen keine Zellwand besitzen und das seine Nahrung verdaut.',
    traits: { Zellkern: 'mit Kern', Zellzahl: 'vielzellig', Ernährung: 'heterotroph', Zellwand: 'keine Wand' },
  },
]

const ARTBEGRIFF_FUENF_REICHE = gen(
  ar.classify(
    'reich-zuordnen',
    'Ordne jedes Lebewesen dem passenden Reich zu.',
    ['Bakterien', 'Protisten', 'Pilze', 'Pflanzen', 'Tiere'],
    [
      ['Escherichia coli', 0],
      ['Pantoffeltierchen', 1],
      ['Steinpilz', 2],
      ['Rotbuche', 3],
      ['Feldhase', 4],
      ['Bäckerhefe', 2],
    ],
    'Escherichia coli hat keinen Zellkern, das Pantoffeltierchen ist einzellig mit Kern. Steinpilz und Hefe gehören zu den Pilzen, Buche zu den Pflanzen und Hase zu den Tieren.',
    'Das Fünf-Reiche-System gliedert die Lebewesen nach Zellbau, Zellzahl und Ernährung. Es wurde in den 1960er Jahren vorgeschlagen.',
  ),
  ar.classify(
    'kuenstlich-natuerlich',
    'Man kann Lebewesen nach einzelnen Merkmalen oder nach Verwandtschaft ordnen. Ordne jede Gruppierung zu.',
    ['Künstliches System', 'Natürliches System'],
    [
      ['Alle Tiere, die fliegen', 0],
      ['Alle Säugetiere', 1],
      ['Alle Giftpflanzen', 0],
      ['Alle Raubkatzen', 1],
      ['Alle Zierpflanzen im Garten', 0],
      ['Alle Insekten', 1],
    ],
    'Künstliche Systeme fassen Lebewesen nach einem Merkmal oder Nutzen zusammen, auch wenn sie nicht verwandt sind. Natürliche Systeme gruppieren nach gemeinsamer Abstammung.',
    'Flugfähigkeit, Giftigkeit oder Nutzen für Menschen sind keine Hinweise auf nahe Verwandtschaft. Moderne Systeme beruhen deshalb auf Verwandtschaft.',
  ),
  ar.key(
    'schluessel-pilze',
    'Mit einem Schlüssel lassen sich Lebewesen den Reichen zuordnen. Er fragt nach Zellkern, Zellzahl, Ernährung und Zellwand.',
    {
      question: 'Ordne das beschriebene Lebewesen mit dem Schlüssel einem Reich zu.',
      mode: 'walk',
      specimen: 'pilze',
      couplets: AR_COUPLETS,
      taxa: AR_TAXA,
      solution: 'Weg 1b → 2b → 3b → 4a: Pilze',
      explanation: 'Das Lebewesen hat einen Zellkern (1b), ist vielzellig (2b), nimmt organische Stoffe auf (3b) und hat Zellwände aus Chitin (4a).',
    },
  ),
  ar.key(
    'schluessel-protisten',
    'Ein Bestimmungsschlüssel führt Schritt für Schritt zu einem Ergebnis. Man wählt in jeder Nummer die Aussage, die zum Lebewesen passt.',
    {
      question: 'Ordne das beschriebene Lebewesen mit dem Schlüssel einem Reich zu.',
      mode: 'walk',
      specimen: 'protisten',
      couplets: AR_COUPLETS,
      taxa: AR_TAXA,
      solution: 'Weg 1b → 2a: Protisten',
      explanation: 'Das Lebewesen hat einen Zellkern (1b) und besteht aus einer einzigen Zelle (2a).',
    },
  ),
  ar.sort(
    'rangstufen',
    'Die Systematik ordnet Arten in Gruppen, die immer größer werden. Ordne die Rangstufen von der kleinsten bis zur größten.',
    ['Art', 'Gattung', 'Familie', 'Ordnung', 'Klasse', 'Stamm', 'Reich'],
    'Mehrere Arten bilden eine Gattung, mehrere Gattungen eine Familie, und so weiter bis zum Reich. Jede Stufe umfasst die darunter liegende.',
    'Die Rangstufen helfen, Verwandtschaft überschaubar darzustellen. Je höher die Stufe, desto weiter entfernt sind die Verwandtschaftsgrade.',
  ),
  ar.cause(
    'hybride',
    'Ob zwei Gruppen eine Art bilden, zeigt sich an der Fortpflanzung. Ordne jedem Befund die passende Folgerung zu. Eine Folgerung passt zu keinem Befund.',
    [
      ['Pferd und Esel paaren sich', 'Das Maultier, das entsteht, ist unfruchtbar'],
      ['Zwei Populationen paaren sich und haben fruchtbaren Nachwuchs', 'Sie gehören nach dem biologischen Artbegriff zu einer Art'],
      ['Zwei Populationen paaren sich in der Natur nie miteinander', 'Sie sind fortpflanzungsmäßig getrennt und gelten als verschiedene Arten'],
    ],
    ['Beide Eltern bilden sofort eine neue Art'],
    'Der biologische Artbegriff stützt sich auf fruchtbare Nachkommen. Paarungen verschiedener Arten bleiben oft ohne Nachwuchs oder der Nachwuchs ist unfruchtbar.',
    'Die Fortpflanzungsgemeinschaft ist das Kriterium des biologischen Artbegriffs. Äußere Ähnlichkeit allein reicht nicht aus.',
    'Befund',
    'Folgerung',
  ),
  ar.mc(
    'artbegriff',
    'Welche Aussage beschreibt den biologischen Artbegriff?',
    'Lebewesen, die sich untereinander fortpflanzen und fruchtbare Nachkommen haben',
    [
      'Lebewesen mit gleichem Aussehen und gleicher Körpergröße in allen Merkmalen',
      'Lebewesen, die im selben Lebensraum leben und dieselbe Nahrung fressen',
      'Lebewesen, die im Volksmund denselben Namen tragen und ähnlich klingen',
    ],
    'Eine Art ist eine Fortpflanzungsgemeinschaft, die von anderen getrennt ist. Dabei kommt es auf fruchtbaren Nachwuchs an.',
    'Der Begriff geht auf den Biologen Ernst Mayr zurück. Er betrachtet, wie Gruppen von Lebewesen zueinander stehen, und nicht nur ihr Aussehen.',
  ),
  ar.mc(
    'ringspezies',
    'Bei einer Ringspezies sind benachbarte Populationen kreuzbar, die beiden Enden der Kette aber nicht. Was folgt daraus für den Artbegriff?',
    'Die Grenze zwischen Arten lässt sich hier nicht scharf ziehen',
    [
      'Alle Populationen müssen zu einer einzigen Art zusammengefasst werden',
      'Jede Population muss als eigene Art gelten, ohne Ausnahme',
      'Der biologische Artbegriff gilt in allen Fällen ohne Probleme',
    ],
    'Die Übergänge sind fließend, daher lässt sich der Begriff hier nicht eindeutig anwenden. Silbermöwe und Heringsmöwe um den Nordpol werden als Beispiel genannt.',
    'Der biologische Artbegriff stützt sich auf die Fortpflanzung. Bei fossilen Funden oder bei Lebewesen ohne geschlechtliche Fortpflanzung lässt er sich gar nicht prüfen.',
  ),
  ar.multi(
    'pilz-merkmale',
    'Welche Merkmale passen zu Pilzen?',
    ['Zellwand aus Chitin', 'Aufnahme organischer Stoffe aus der Umgebung', 'Zellen mit Zellkern'],
    ['Fotosynthese mit Chloroplasten', 'Zellen ohne Zellkern', 'Zellwand aus Zellulose'],
    'Pilze sind Eukaryoten mit Chitin in der Zellwand. Sie ernähren sich heterotroph und betreiben keine Fotosynthese.',
    'Pilze bilden ein eigenes Reich, das sowohl von Pflanzen als auch von Tieren verschieden ist. Sie zersetzen oft tote Stoffe.',
  ),
  ar.match(
    'reich-merkmal',
    'Ordne jedem Reich das passende Merkmal zu. Ein Merkmal passt zu keinem der Reiche.',
    ['Bakterien', 'Pflanzen', 'Tiere', 'Protisten'],
    [
      'Zellen ohne Zellkern',
      'Fotosynthese in Chloroplasten',
      'Vielzellig, Zellen ohne Zellwand',
      'Einzellige Lebewesen mit Zellkern',
    ],
    'Zellwand aus Chitin',
    'Bakterien sind Prokaryoten, Pflanzen betreiben Fotosynthese, Tiere haben keine Zellwand, und Protisten sind einzellige Eukaryoten.',
    'Jedes Reich hat typische Merkmale, die sich im Zellbau und in der Ernährung zeigen. Einige Gruppen lassen sich nur schwer einordnen.',
  ),
  ar.text(
    'hybride-begriff',
    'Wie nennt man Nachkommen aus der Paarung zweier verschiedener Arten, zum Beispiel ein Maultier?',
    ['Hybride', 'Hybrid', 'Bastard', 'Bastarde'],
    'Hybride',
    'Maultiere stammen von einem Eselhengst und einer Pferdestute. Sie sind meist unfruchtbar, weil ihre Chromosomen nicht richtig paaren.',
    'Zwischen nahe verwandten Arten kommt es vereinzelt zu Paarungen. Der Nachwuchs trägt Merkmale beider Eltern.',
  ),
  ar.text(
    'gattungsname',
    'Der wissenschaftliche Name der Kohlmeise lautet Parus major. Wie heißt ihre Gattung?',
    ['Parus', 'Parus major'],
    'Parus',
    'Der wissenschaftliche Name besteht aus zwei Teilen. Der erste Teil bezeichnet die Gattung, der zweite die Art innerhalb der Gattung.',
    'Carl von Linné führte im 18. Jahrhundert die zweiteilige Benennung ein. Sie wird weltweit einheitlich verwendet.',
  ),
  ar.cause(
    'merkmal-ernaehrung',
    'Zellbau und Ernährung hängen zusammen. Ordne jedem Merkmal die passende Folge zu. Eine Folge passt zu keinem Merkmal.',
    [
      ['Zellen mit Chloroplasten', 'Das Lebewesen stellt Zucker durch Fotosynthese selbst her'],
      ['Weder Zellwand noch Chlorophyll', 'Das Lebewesen muss organische Nahrung aufnehmen'],
      ['Zellwand aus Chitin und keine Chloroplasten', 'Gelöste organische Stoffe werden über Pilzfäden aufgenommen'],
    ],
    ['Das Lebewesen lebt ausschließlich von Mineralstoffen im Boden'],
    'Chloroplasten sind der Ort der Fotosynthese. Wer sie nicht besitzt, muss organische Stoffe aufnehmen.',
    'Die Ernährungsweise ist ein wichtiges Merkmal zur Unterscheidung der Reiche. Sie hängt mit dem Aufbau der Zellen zusammen.',
    'Merkmal',
    'Folge',
  ),
  ar.mc(
    'liger',
    'Löwe und Tiger können in Gefangenschaft Nachkommen haben. Warum gelten sie trotzdem als verschiedene Arten?',
    'Sie leben getrennt und paaren sich in der Natur nicht miteinander',
    [
      'Sie unterscheiden sich in der Größe um das Zehnfache',
      'Sie fressen unterschiedliche Beutetiere im selben Gebiet',
      'Sie tragen zwar dasselbe Fell, aber andere Zähne',
    ],
    'Im Freiland begegnen sich beide Arten kaum und paaren sich nicht. Die Fortpflanzung in Gefangenschaft sagt über die Verhältnisse in der Natur wenig aus.',
    'Für den biologischen Artbegriff zählt die Fortpflanzung unter natürlichen Bedingungen. In Gefangenschaft sind Paarungen möglich, die in der Natur nicht vorkommen.',
  ),
  ar.classify(
    'gattung-zuordnen',
    'Arten werden zu Gattungen zusammengefasst. Ordne jede Art ihrer Gattung zu.',
    ['Gattung Felis', 'Gattung Panthera'],
    [
      ['Hauskatze', 0],
      ['Löwe', 1],
      ['Wildkatze', 0],
      ['Tiger', 1],
    ],
    'Hauskatze und Wildkatze gehören zur Gattung Felis, Löwe und Tiger zur Gattung Panthera. Beide Gattungen gehören zur Familie der Katzen.',
    'In der Systematik fasst man nahe verwandte Arten zu Gattungen zusammen. Mehrere Gattungen bilden dann eine Familie.',
  ),
)

// ═══ 13 · Ultimate und proximate Betrachtung (gym) ═══════════════════════════

const up = bank('ultimate-proximate', 'Wikipedia: Proximate und ultimate Ursachen', 'https://de.wikipedia.org/wiki/Proximate_und_ultimate_Ursachen')

const ULTIMATE_PROXIMATE = gen(
  up.classify(
    'aussage-ebene',
    'In der Biologie fragt man nach unmittelbaren Ursachen und nach evolutionären Gründen. Ordne jede Aussage der passenden Ebene zu.',
    ['Proximat (Mechanismus)', 'Ultimat (Selektionsvorteil)'],
    [
      ['Kürzer werdende Tage lösen Hormonänderungen aus', 0],
      ['Zugvögel mit Winterquartier überlebten häufiger und hatten mehr Nachkommen', 1],
      ['Der Gesang wird im Frühling durch Testosteron angeregt', 0],
      ['Männchen mit kräftigem Reviergesang gewannen häufiger ein Revier und Partnerinnen', 1],
      ['Junge Vögel lernen die Gesangsstrophe von älteren Männchen', 0],
      ['Besser getarnte Falter wurden seltener gefressen', 1],
    ],
    'Proximate Erklärungen beschreiben Auslöser, Mechanismen und Entwicklung. Ultimate Erklärungen nennen den Vorteil für Überleben und Fortpflanzung in der Stammesgeschichte.',
    'Eine Verhaltensweise lässt sich auf zwei Ebenen erklären. Beide Ebenen ergänzen sich und schließen sich nicht aus.',
  ),
  up.multi(
    'ohne-finalismus',
    'Welche Formulierungen sind frei von finaler (zielgerichteter) Begründung?',
    [
      'Vögel mit Zugverhalten überlebten häufiger und hinterließen mehr Nachkommen',
      'Besser getarnte Tiere wurden seltener gefressen und ihre Merkmale breiteten sich aus',
      'Individuen mit kräftigerem Gesang pflanzten sich häufiger fort',
    ],
    [
      'Der Vogel zieht nach Süden, um im Winter nicht zu verhungern',
      'Die Giraffe streckte ihren Hals, damit sie Blätter erreicht',
      'Die Frösche färbten sich grün, um besser getarnt zu sein',
    ],
    'Gute Erklärungen nennen Ursachen aus der Vergangenheit, etwa Unterschiede im Überleben. Formulierungen mit „um zu“ oder „damit“ unterstellen ein Ziel, das es in der Evolution nicht gibt.',
    'Selektion wirkt nur auf vorhandene Unterschiede. Sie plant nicht, und kein Merkmal entsteht, weil es später nützlich wäre.',
  ),
  up.match(
    'frage-typ',
    'Ordne jeder Frage den passenden Antworttyp zu. Ein Antworttyp passt zu keiner Frage.',
    [
      'Wie funktioniert der Gesang mit Hormonen und Stimmorgan?',
      'Warum hat sich Reviergesang in der Evolution durchgesetzt?',
      'Wie lernt ein Jungvogel seine Gesangsstrophe?',
    ],
    ['Mechanismus (proximat)', 'Selektionsvorteil (ultimat)', 'Individualentwicklung (proximat)'],
    'Zielgerichtete Planung der Art',
    'Wie-Fragen zielen auf Mechanismus und Entwicklung, die Warum-Frage nach der Evolution auf den Selektionsvorteil. Eine geplante Zielsetzung gibt es nicht.',
    'Der Verhaltensforscher Tinbergen unterschied vier Fragen: Ursache, Entwicklung, Funktion und Stammesgeschichte. Die ersten beiden gelten als proximat, die anderen als ultimat.',
  ),
  up.cause(
    'ebenen',
    'Zugverhalten lässt sich auf verschiedenen Ebenen erklären. Ordne jedem Befund die passende Erklärung zu. Eine Erklärung passt zu keinem Befund.',
    [
      ['Die Tage werden im Herbst kürzer', 'Hormone verändern sich und lösen Zugunruhe aus'],
      ['Im Winter gibt es bei uns kaum Insekten', 'Vögel, die im Winter wegzogen, überlebten häufiger'],
      ['Räuber erkennen helle Falter auf dunkler Rinde', 'Der Anteil dunkler Falter nahm in der Population zu'],
    ],
    ['Der Vogel kennt sein Ziel und plant die Reise'],
    'Die kürzer werdende Tageslänge ist ein Auslöser, die Nahrungsknappheit eine Selektionsbedingung. Zugunruhe und Zug sind Teil des angeborenen Programms.',
    'Auslöser und evolutionäre Ursachen sind verschiedene Ebenen. Ein Auslöser erklärt, wann etwas geschieht, die Selektion, warum es sich durchgesetzt hat.',
    'Befund',
    'Erklärung',
  ),
  up.mc(
    'proximate-frage',
    'Welche Frage ist eine proximate Frage?',
    'Wie steuert die Tageslänge den Beginn des Vogelzugs?',
    [
      'Warum entstand Zugverhalten im Verlauf der Evolution?',
      'Welchen Vorteil bringt das Wandern in wärmere Gebiete?',
      'Seit wann gibt es Zugvögel in der Stammesgeschichte?',
    ],
    'Proximate Fragen beschäftigen sich mit Auslösern und inneren Abläufen. Fragen nach Vorteil und Entstehung sind ultimate Fragen.',
    'Die Unterscheidung hilft, Antworten richtig einzuordnen. Der Begriff proximat bedeutet „nahe liegend“, ultimat bedeutet „letztlich“.',
  ),
  up.mc(
    'gesang-ultimat',
    'Welche Aussage zum Gesang der Kohlmeise ist eine ultimate Erklärung?',
    'Männchen mit lauterem Gesang gewannen häufiger Weibchen und Reviere',
    [
      'Die Syrinx erzeugt den Ton durch schwingende Membranen',
      'Hormone im Frühjahr regen die Männchen zum Singen an',
      'Jungvögel üben den Gesang in den ersten Lebensmonaten',
    ],
    'Eine ultimate Erklärung nennt, was dem Merkmal in der Stammesgeschichte einen Vorteil für die Fortpflanzung verschaffte. Die anderen Aussagen beschreiben Bau, Auslöser und Lernen.',
    'Verhalten hat körperliche Grundlagen und einen evolutionären Hintergrund. Beides gehört zu einer vollständigen Erklärung.',
  ),
  up.sort(
    'zugunruhe',
    'Ordne die Ursachenkette zum Beginn des Vogelzugs.',
    [
      'Die Tageslänge nimmt ab',
      'Die Hormonausschüttung verändert sich',
      'Der Vogel zeigt Zugunruhe',
      'Der Vogel fliegt in Richtung Süden',
    ],
    'Ein äußerer Reiz verändert zuerst den Hormonhaushalt, dieser löst das Verhalten aus. Am Ende steht der Abflug.',
    'Proximate Ursachen bilden eine Kette von Reiz über innere Vorgänge bis zum Verhalten. Jede Stufe lässt sich einzeln untersuchen.',
  ),
  up.sort(
    'selektionsablauf',
    'Wie führt Selektion zu einer Veränderung der Population? Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Individuen einer Population unterscheiden sich in einem Merkmal',
      'Einige überleben wegen des Merkmals häufiger',
      'Sie hinterlassen mehr Nachkommen',
      'Der Anteil des Merkmals in der Population steigt',
    ],
    'Variation ist die Voraussetzung. Dann entscheidet Überleben und Fortpflanzung, und über die Generationen verschiebt sich die Häufigkeit.',
    'Der Vorgang der Selektion kann ohne Ziel erklärt werden. Er beruht nur auf Unterschieden zwischen Individuen und ihren Folgen.',
  ),
  up.text(
    'finalismus',
    'Wie nennt man die irrige Vorstellung, Entwicklungen verliefen mit einem Ziel, das die Lebewesen oder die Natur anstreben?',
    ['Finalismus', 'Teleologie', 'finale Erklärung', 'teleologisches Denken'],
    'Finalismus (Teleologie)',
    'Zielgerichtete Formulierungen wie „um zu“ klingen anschaulich, treffen aber die Ursachen nicht. Eine biologische Erklärung nennt Ursachen, keine Absichten.',
    'In der Biologie erklärt man Merkmale nicht mit einem Ziel in der Zukunft. Erklärungen verweisen auf Ursachen in der Gegenwart und in der Vergangenheit.',
  ),
  up.classify(
    'final-oder-kausal',
    'Manche Aussagen unterstellen ein Ziel, andere nennen Ursachen. Ordne jede Aussage zu.',
    ['Final (zielgerichtet)', 'Kausal (ursächlich)'],
    [
      ['Der Hirsch bekam ein Geweih, um zu kämpfen', 0],
      ['Hirsche mit größerem Geweih paarten sich häufiger', 1],
      ['Das Chamäleon wechselt die Farbe, damit es getarnt ist', 0],
      ['Frostharte Pflanzen überlebten kalte Winter häufiger', 1],
      ['Der Maulwurf bekam Grabhände, weil er graben wollte', 0],
      ['Vögel mit besserem Flug entkamen Räubern häufiger', 1],
    ],
    'Aussagen mit „um zu“, „damit“ oder „wollte“ nennen ein Ziel. Kausale Aussagen beschreiben, welche Unterschiede im Überleben zur Ausbreitung eines Merkmals führten.',
    'Finale Formulierungen sind in der Alltagssprache verbreitet. Für biologische Erklärungen müssen sie in Ursache-Wirkungs-Aussagen umformuliert werden.',
  ),
  up.calc(
    'zugstrecke',
    'Ein Weißstorch legt auf seinem Zug in den Süden 3 200 km in 16 Tagen zurück (Werte in dieser Aufgabe gegeben). Wie viele km sind das durchschnittlich pro Tag?',
    200,
    'integer',
    'km',
    '200 km pro Tag',
    'Man teilt die Strecke durch die Zeit: 3 200 km : 16 Tage = 200 km pro Tag.',
    'Eine Zugstrecke ist ein Teil des Verhaltens, dessen Ursachen man untersucht. Die tägliche Strecke zeigt, wie viel Energie die Tiere aufwenden.',
  ),
  up.cloze(
    'selektion-luecke',
    'Ergänze den Fachbegriff.',
    'Merkmale, die Überleben und Fortpflanzung verbessern, werden in einer Population häufiger. Diesen Vorgang nennt man ___.',
    [['Selektion', 'natürliche Selektion', 'Auslese']],
    'Die Träger günstiger Merkmale hinterlassen mehr Nachkommen. Dadurch steigt der Anteil dieser Merkmale in der Population.',
    'Dieser Vorgang führt zur Anpassung von Populationen an ihre Umwelt. Er wirkt auf Unterschiede zwischen Individuen.',
  ),
  up.mc(
    'giraffenhals',
    'Wie erklärt die moderne Evolutionsbiologie den langen Hals der Giraffe?',
    'Giraffen mit längerem Hals fanden häufiger Nahrung und hatten mehr Nachkommen',
    [
      'Giraffen streckten ihren Hals und gaben die Streckung an die Jungen weiter',
      'Giraffen wollten höhere Blätter erreichen, deshalb wuchs der Hals',
      'Der Hals wuchs, um die Art vor dem Aussterben zu bewahren',
    ],
    'Erworbene Eigenschaften werden nicht vererbt, und Merkmale entstehen nicht aus einem Wunsch heraus. Vorhandene Unterschiede im Halswuchs wirkten sich auf den Fortpflanzungserfolg aus.',
    'Die Vorstellung, dass benutzte Organe sich vergrößern und das vererbt wird, geht auf Lamarck zurück. Sie wurde durch die Selektionstheorie ersetzt.',
  ),
  up.classify(
    'frage-ebene',
    'Ordne jede Frage zum Balzverhalten der passenden Ebene zu.',
    ['Proximate Frage', 'Ultimate Frage'],
    [
      ['Welche Hormone steuern die Balz?', 0],
      ['Weshalb wurde Balzverhalten in der Evolution ausgelesen?', 1],
      ['Wie entwickelt sich das Verhalten im Jungtier?', 0],
      ['Welchen Vorteil hat Balzverhalten bei der Partnerwahl?', 1],
    ],
    'Die Fragen nach Hormonen und Entwicklung betreffen den Mechanismus. Die Fragen nach Auslese und Vorteil betreffen den evolutionären Hintergrund.',
    'Tinbergen entwickelte vier Fragen, mit denen man Verhalten vollständig erklärt. Sie beschreiben Mechanismus, Entwicklung, Funktion und Evolution.',
  ),
  up.calc(
    'tarnanteil',
    'In einer Population von 100 Faltern sind 20 getarnt. Nach der Auslese überleben 18 getarnte und 32 nicht getarnte Falter. Wie viel Prozent der Überlebenden sind getarnt?',
    36,
    'integer',
    '%',
    '36 %',
    'Es überleben 18 + 32 = 50 Falter. Davon sind 18 getarnt: 18 : 50 = 0,36, also 36 %.',
    'Vor der Auslese waren 20 % der Falter getarnt. Rechnet man den Anteil danach neu aus, zeigt sich die Wirkung der Selektion.',
  ),
)

// ═══ 14 · Modellexperiment zur Selektion (gym) ═══════════════════════════════

const mo = bank('modellexperiment-selektion', 'Wikipedia: Birkenspanner', 'https://de.wikipedia.org/wiki/Birkenspanner')

const MODELLEXPERIMENT_SELEKTION = gen(
  mo.sort(
    'versuchsablauf',
    'Im Modellversuch suchen „Räuber“ helle und dunkle Papierpunkte auf einem Untergrund. Bringe den Versuchsablauf in die richtige Reihenfolge.',
    [
      'Gleich viele helle und dunkle Punkte auf dem Untergrund verteilen',
      'Eine Person sammelt in begrenzter Zeit Punkte auf',
      'Die übrigen Punkte nach Farbe zählen und notieren',
      'Die Überlebenden werden verdoppelt',
      'Die nächste Runde beginnt mit den neuen Anteilen',
    ],
    'Erst wird die Ausgangslage hergestellt, dann folgt die Auslese. Danach wertet man aus und lässt die Überlebenden „Nachkommen“ bilden.',
    'Das Modell stellt Selektion über mehrere Generationen nach. Jede Runde entspricht einer Generation.',
  ),
  mo.curve(
    'haeufigkeit',
    'In Modellversuchen verfolgt man, wie sich die Anteile der Farbformen von Runde zu Runde ändern. Der Anteil wird in Prozent angegeben.',
    {
      question:
        'Im Modellversuch auf dunklem Untergrund wurde der Anteil dunkler Punkte nach jeder Runde bestimmt: Start 50 %, nach Runde 1: 58 %, 2: 66 %, 3: 74 %, 4: 80 %, 5: 85 %. Zeichne die Messreihe.',
      xAxis: { min: 0, max: 5, step: 1, label: 'Runde' },
      yAxis: { min: 40, max: 100, step: 10, label: 'Anteil dunkler Punkte in %' },
      target: {
        type: 'samples',
        points: [
          [0, 50],
          [1, 58],
          [2, 66],
          [3, 74],
          [4, 80],
          [5, 85],
        ],
      },
      tolerance: { abs: 5 },
      features: [{ type: 'monotonic', dir: 'increasing', from: 0, to: 5, minChange: 20 }],
      solution: 'Kurve durch (0|50), (1|58), (2|66), (3|74), (4|80), (5|85).',
      explanation: 'Der Anteil dunkler Punkte nimmt von Runde zu Runde zu, weil sie auf dem dunklen Untergrund seltener gefunden werden.',
    },
  ),
  mo.calc(
    'prozentanteil',
    'Nach der Auslese bleiben 36 dunkle und 12 helle Punkte übrig. Wie viel Prozent der übrigen Punkte sind dunkel?',
    75,
    'integer',
    '%',
    '75 %',
    'Es bleiben 36 + 12 = 48 Punkte. Der Anteil der dunklen beträgt 36 : 48 = 0,75, also 75 %.',
    'Anteile in Prozent machen Runden mit unterschiedlicher Gesamtzahl vergleichbar. Aus ihrer Veränderung liest man die Wirkung der Auslese ab.',
  ),
  mo.calc(
    'ueberleben',
    'Von 40 dunklen Punkten werden in der Runde 10 aufgesammelt. Wie viel Prozent der dunklen Punkte überleben?',
    75,
    'integer',
    '%',
    '75 %',
    'Es bleiben 40 − 10 = 30 Punkte übrig. 30 : 40 = 0,75, das sind 75 %.',
    'Die Überlebensrate gibt an, welcher Anteil einer Gruppe die Auslese übersteht. Unterschiede zwischen den Gruppen sind die Grundlage der Selektion.',
  ),
  mo.cause(
    'tarnung',
    'Die Färbung entscheidet im Modell über den Fund durch den „Räuber“. Ordne jeder Situation die passende Wirkung zu. Eine Wirkung passt zu keiner Situation.',
    [
      ['Ein dunkler Punkt liegt auf dunklem Untergrund', 'Er wird vom Räuber seltener gefunden und überlebt häufiger'],
      ['Ein heller Punkt liegt auf dunklem Untergrund', 'Er fällt auf und wird häufiger aufgesammelt'],
      ['Der Untergrund wird gegen einen hellen ausgetauscht', 'Nun überleben helle Punkte häufiger'],
    ],
    ['Alle Punkte werden gleich häufig gefunden'],
    'Wie gut ein Merkmal schützt, hängt vom Untergrund ab. Ändert sich die Umwelt, kann sich auch die Richtung der Auslese ändern.',
    'Im Modell gibt es keinen Vorteil an sich. Ein Merkmal ist nur dann günstig, wenn es zu den Bedingungen der Umwelt passt.',
    'Situation',
    'Wirkung',
  ),
  mo.multi(
    'modellgrenzen',
    'Welche Grenzen hat der Modellversuch mit Papierpunkten?',
    [
      'Der Räuber ist ein Mensch und kein Vogel',
      'Die Zahl der Runden ist klein, in der Natur gibt es viele Generationen',
      'Echte Falter haben Erbanlagen, die Punkte nicht besitzen',
    ],
    [
      'Das Modell zeigt gar keine Auslese',
      'Die Punkte können sich selbst vermehren',
      'Das Modell gilt ausschließlich für den Birkenspanner',
    ],
    'Ein Modell bildet nur einen Teil der Wirklichkeit ab. Vererbung, Dauer und Verhalten von Vögeln werden im Versuch vereinfacht.',
    'Mit Modellen kann man die Wirkungsweise der Auslese zeigen. Beweise für das Geschehen in der Natur liefern erst Beobachtungen am Original.',
  ),
  mo.match(
    'uebertragung',
    'Übertrage das Modell auf das Original. Ordne jedem Teil des Modells das passende Gegenstück in der Natur zu. Ein Gegenstück passt zu keinem Teil.',
    ['Papierpunkte', 'Sammelnde Person', 'Farbiger Untergrund', 'Verdoppeln der Übrigen'],
    ['Beutetiere wie Falter', 'Fressfeinde wie Vögel', 'Baumrinde im Lebensraum', 'Fortpflanzung der Überlebenden'],
    'Mutation, die neue Farben erzeugt',
    'Die Punkte stehen für die Falter, die Person für die Vögel und der Untergrund für die Rinde. Das Verdoppeln der übrig gebliebenen Punkte ahmt die Fortpflanzung nach.',
    'Modelle werden mit Analogien beschrieben. Man benennt, welcher Teil des Modells welchem Teil der Wirklichkeit entspricht.',
  ),
  mo.mc(
    'birkenspanner',
    'Welche Beobachtung beim Birkenspanner passt zum Ergebnis des Modellversuchs?',
    'In rußgeschwärzten Gebieten wurden dunkle Falter häufiger',
    [
      'In rußgeschwärzten Gebieten wurden helle Falter häufiger',
      'In sauberen Wäldern wurden dunkle Falter häufiger',
      'Einzelne Falter änderten ihre Farbe innerhalb eines Tages',
    ],
    'Auf rußgeschwärzter Rinde waren dunkle Falter besser getarnt und wurden von Vögeln seltener gefressen. Ihre Nachkommen wurden dadurch häufiger.',
    'Seit dem 19. Jahrhundert ist die Zunahme dunkler Birkenspanner in englischen Industriegebieten dokumentiert. Nach besserer Luftreinhaltung wurden helle Falter wieder häufiger.',
  ),
  mo.mc(
    'selektionsdruck',
    'Was bedeutet im Modell ein hoher Selektionsdruck?',
    'Pro Runde werden sehr viele auffällige Punkte aufgesammelt',
    [
      'Alle Punkte werden in jeder Runde gleich oft gefunden',
      'Die Punkte vermehren sich zwischen den Runden besonders schnell',
      'Der Untergrund wechselt nach jeder einzelnen Runde',
    ],
    'Je stärker die Auslese, desto stärker sinkt der Anteil der schlecht angepassten Form. Der Anteil ändert sich dann in wenigen Runden deutlich.',
    'Der Selektionsdruck beschreibt, wie stark Unterschiede im Überleben die Häufigkeit eines Merkmals verändern. Er lässt sich im Modell durch die Zahl der gesammelten Punkte einstellen.',
  ),
  mo.text(
    'fitness',
    'Wie nennt man in der Evolutionsbiologie den Beitrag eines Individuums mit seinen Merkmalen zur Zahl fortpflanzungsfähiger Nachkommen?',
    ['Fitness', 'Reproduktionserfolg', 'Fortpflanzungserfolg', 'Angepasstheit'],
    'Fitness',
    'Individuen mit hoher Fitness hinterlassen mehr Nachkommen als andere. Fitness bedeutet also nicht körperliche Stärke.',
    'Die Fitness hängt immer von der Umwelt ab. Dasselbe Merkmal kann in einem Lebensraum von Vorteil sein und im anderen nicht.',
  ),
  mo.classify(
    'ergebnis-deutung',
    'Aus dem Ergebnis des Modellversuchs lässt sich auf den Untergrund schließen. Ordne jede Beobachtung dem passenden Untergrund zu.',
    ['Dunkler Untergrund', 'Heller Untergrund'],
    [
      ['Der Anteil dunkler Punkte nimmt zu', 0],
      ['Der Anteil heller Punkte nimmt zu', 1],
      ['Helle Punkte werden besonders schnell gefunden', 0],
      ['Dunkle Punkte werden besonders schnell gefunden', 1],
      ['Nach mehreren Runden überwiegen dunkle Punkte stark', 0],
      ['Nach mehreren Runden überwiegen helle Punkte stark', 1],
    ],
    'Der Untergrund entscheidet, welche Punkte auffallen. Die Form, die weniger auffällt, wird von Runde zu Runde häufiger.',
    'Aus dem Verlauf der Anteile kann man auf die Bedingungen der Auslese schließen. Das gilt im Modell und in der Natur.',
  ),
  mo.sort(
    'birkenspanner-geschichte',
    'Die Geschichte des Birkenspanners in England lässt sich als Folge von Ereignissen darstellen. Bringe die Ereignisse in die richtige Reihenfolge.',
    [
      'Vor der Industrialisierung überwiegen helle Falter',
      'Ruß färbt die Baumrinde in Industriegebieten dunkel',
      'Helle Falter werden häufiger gefressen',
      'Dunkle Falter werden zur häufigeren Form',
      'Nach besserer Luftreinhaltung nehmen helle Falter wieder zu',
    ],
    'Die Umweltveränderung kam zuerst, danach änderten sich die Überlebenschancen. Wird die Rinde wieder heller, kehrt sich die Entwicklung um.',
    'Der Birkenspanner ist ein Beispiel für Anpassung durch Selektion, die man innerhalb weniger Jahrzehnte beobachten konnte. Die Beobachtungen stammen vor allem aus England im 19. und 20. Jahrhundert.',
  ),
  mo.cloze(
    'raeuber',
    'Ergänze das Wort.',
    'Im Modellversuch steht die sammelnde Person für den ___.',
    [['Räuber', 'Fressfeind', 'Fressfeinde', 'Feind']],
    'Die Person sucht Punkte, wie Vögel nach Faltern suchen. Wer auffällt, wird eher gefunden.',
    'Im Modell wird ein Teil der Natur durch eine Handlung ersetzt. Dadurch lässt sich ein Ergebnis in kurzer Zeit erzeugen.',
  ),
  mo.multi(
    'konstante-bedingungen',
    'Welche Bedingungen müssen im Modellversuch in allen Runden gleich bleiben?',
    ['Zeit zum Sammeln je Runde', 'Anzahl der Punkte zu Beginn', 'Untergrund und Beleuchtung'],
    ['Farbe der gesammelten Punkte', 'Anteil dunkler Punkte nach der Auslese', 'Anzahl der übrig bleibenden Punkte'],
    'Wenn man Bedingungen gleich hält, lassen sich Unterschiede im Ergebnis auf die Farbe der Punkte zurückführen. Verändert werden dürfen nur die Messgrößen.',
    'Jeder Versuch hat Größen, die man festhält, und Größen, die sich ergeben. Die Aussagekraft hängt davon ab, dass nur eine Bedingung wirkt.',
  ),
  mo.calc(
    'auslese-anteil',
    'Zu Beginn liegen 50 dunkle und 50 helle Punkte auf dunklem Untergrund. Es werden 10 dunkle und 40 helle Punkte aufgesammelt. Wie viel Prozent der übrig gebliebenen Punkte sind dunkel?',
    80,
    'integer',
    '%',
    '80 %',
    'Es bleiben 40 dunkle und 10 helle, zusammen 50 Punkte. 40 : 50 = 0,8, das sind 80 %.',
    'Schon in einer Runde kann sich der Anteil stark verschieben, wenn eine Form deutlich auffälliger ist. Mehrere Runden verstärken diese Verschiebung.',
  ),
)

export const BIOLOGIE_ERG_OEKOEVO_TOPICS: readonly BiologieErgTopic[] = [
  {
    id: 'bio-erg-ef-wechselwirkungen',
    title: 'Erschließungsfeld Wechselwirkungen (Organismen und Umwelt; Methodentraining Experimentieren und Auswerten)',
    level: 'hs',
    generate: EF_WECHSELWIRKUNGEN,
  },
  {
    id: 'bio-erg-umweltfaktoren-messen-protokollieren',
    title: 'Experimentelles Ermitteln zweier abiotischer Umweltfaktoren und Protokollieren',
    level: 'hs',
    generate: UMWELTFAKTOREN_MESSEN,
  },
  {
    id: 'bio-erg-nahrungsnetze-zeigerarten',
    title: 'Einfache Nahrungsnetze im Ökosystem; Zeigerarten und Messen von Umweltfaktoren',
    level: 'hs',
    generate: NAHRUNGSNETZE_ZEIGERARTEN,
  },
  { id: 'bio-erg-lebensraeume-feld-park', title: 'Lebensräume Feld und Park', level: 'hs', generate: LEBENSRAEUME_FELD_PARK },
  {
    id: 'bio-erg-stoffkreislaeufe-qualitativ',
    title: 'Stoffkreisläufe in ausgewählten Lebensräumen (qualitativ)',
    level: 'hs',
    generate: STOFFKREISLAEUFE_QUALITATIV,
  },
  {
    id: 'bio-erg-nachhaltige-entwicklung-agenda21',
    title: 'Nachhaltige Entwicklung: drei Säulen, AGENDA 21',
    level: 'hs',
    generate: NACHHALTIGE_ENTWICKLUNG,
  },
  {
    id: 'bio-erg-rudimentaere-organe',
    title: 'Rückbildung und rudimentäre Organe als Evolutionsbelege',
    level: 'rs',
    generate: RUDIMENTAERE_ORGANE,
  },
  {
    id: 'bio-erg-uebergang-wasser-land',
    title: 'Übergang Wasser–Land: Fische, Lurche, Landwirbeltiere',
    level: 'rs',
    generate: UEBERGANG_WASSER_LAND,
  },
  {
    id: 'bio-erg-fossilien-modelle',
    title: 'Fossilien modellhaft nachbilden: Abdruck, Versteinerung, Einschluss',
    level: 'rs',
    generate: FOSSILIEN_MODELLE,
  },
  {
    id: 'bio-erg-experimentieren-diagramme-os',
    title: 'Experimentieren und Protokollieren (digitale Messwerterfassung), Diagramme und Wertetabellen',
    level: 'rs',
    generate: EXPERIMENTIEREN_DIAGRAMME,
  },
  {
    id: 'bio-erg-software-evolution',
    title: 'Anwenden von Software bei evolutionsbiologischen Themen',
    level: 'rs',
    generate: SOFTWARE_EVOLUTION,
  },
  {
    id: 'bio-erg-artbegriff-fuenf-reiche',
    title: 'Biologischer Artbegriff, Ordnungssysteme und Fünf-Reiche-System',
    level: 'gym',
    generate: ARTBEGRIFF_FUENF_REICHE,
  },
  {
    id: 'bio-erg-ultimate-proximate',
    title: 'Ultimate und proximate Betrachtungsebene',
    level: 'gym',
    generate: ULTIMATE_PROXIMATE,
  },
  {
    id: 'bio-erg-modellexperiment-selektion',
    title: 'Modellexperiment zur Selektion',
    level: 'gym',
    generate: MODELLEXPERIMENT_SELEKTION,
  },
]
