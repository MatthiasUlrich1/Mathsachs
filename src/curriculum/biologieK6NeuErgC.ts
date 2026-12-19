/**
 * Biologie K6 (Gymnasium Sachsen) — Ergänzung C: neue, handgeschriebene Aufgaben für
 * Lernbereich 4 (Wald als Lebensgemeinschaft), Lernbereich 5 (Pflanzliche und tierische Zellen)
 * und die Wahlbereiche (Spinnen, Weichtiere, Schnecken, Muscheln, Kopffüßer, Heilpflanzen, Pfütze).
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (gesperrte und freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Bilder: Zelle und Mikroskop als unveränderte Wikimedia-Commons-Dateien (Quellen in
 * `public/anatomy/ATTRIBUTION.md`), Drop-Felder liegen als UI-Overlay über den vorhandenen Nummern.
 * Nahrungsketten und -netze: `foodWebTask`.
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
import { POND_PLANKTON_ASSET, type AnatomyAsset, type AnatomySlotDef } from './anatomyAssets'
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, stopwatchTask, textTask } from './taskHelpers'
import { cdSamplesFromFunction, curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import { foodWebTask, type FoodWebTaskInput } from './foodWebTaskHelpers'
import { microscopeTask, type MicroscopeTaskInput } from './microscopeTaskHelpers'
import type { StopwatchTaskInput } from './measureTaskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

/** Werkzeugkasten je Thema: `code` = kurzer Themenname für die Identitäten. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k6:ergC:${code}:${k}`
  const fact = (k: string) => id(k.split('~')[0]!)
  const fw = (t: string) => bioFw(t, quelle, url)
  const ids = (k: string) => ({ dedupeKey: id(k), contentIds: [fact(k)] })
  return {
    id,
    fw,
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
    /** Stoppuhr (ablesen): Zeit `value` in Sekunden. */
    stopRead:
      (k: string, w: string, input: Omit<StopwatchTaskInput, 'mode' | 'dedupeKey'>): Gen =>
      () => ({
        ...stopwatchTask({ ...input, mode: 'read', dedupeKey: id(k) }),
        fachwissen: fw(w),
        contentIds: [fact(k)],
      }),
    /** Nahrungskette / Nahrungsnetz zeichnen oder Rollen zuordnen. */
    food:
      (k: string, w: string, input: Omit<FoodWebTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...foodWebTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    /** Mikroskop-Widget (Teile, Vergrößerung, Scharfstellen). */
    mic:
      (k: string, w: string, input: Omit<MicroscopeTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...microscopeTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    /** Kurze Eingabe (Zahl/Wort): `accepted` = akzeptierte Antworten. */
    text:
      (k: string, q: string, accepted: string[], solution: string, e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution, explanation: e, fachwissen: fw(w), ...ids(k) }),
    img:
      (
        k: string,
        q: string,
        asset: AnatomyAsset,
        slotIds: string[],
        distractors: string[],
        e: string,
        w: string,
      ): Gen =>
      (rng) => {
        const slots = slotIds.map((sid) => asset.slots.find((s) => s.id === sid)!)
        return imageLabelSlotsTask({
          question: q,
          imageSrc: asset.imageSrc,
          imageAlt: asset.imageAlt,
          attribution: asset.attribution,
          drawLeaders: asset.drawLeaders,
          items: [...slots.map((s) => ({ label: s.label })), ...distractors.map((label) => ({ label }))],
          slots: slots.map(({ id: sid, x, y, targetX, targetY }) => ({ id: sid, x, y, targetX, targetY })),
          correctSlots: slots.map((_, i) => i),
          solution: slots.map((s, i) => `${i + 1}: ${s.label}`).join('; '),
          explanation: e,
          fachwissen: fw(w),
          instruction: 'Ziehe die Bezeichnungen in die Felder.',
          rng,
          ...ids(k),
        })
      },
  }
}

function withIds(t: Task, o: { dedupeKey: string; contentIds: string[] }): Task {
  return { ...t, dedupeKey: o.dedupeKey, contentIds: o.contentIds }
}

const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

// ═══ Bilder (Wikimedia Commons, unverändert; Felder nur UI-Overlay) ═════════════

const slotDef = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): AnatomySlotDef => ({
  id,
  label,
  x,
  y,
  targetX,
  targetY,
  functionDe: label,
  wissen: label,
  concept: `bio:k6:ergC:bild:${id}`,
})

/** Pflanzenzelle mit Nummern 1 bis 7 (domdomegg, CC BY 4.0). Felder auf den Nummern am linken Rand. */
const PLANT_CELL_ASSET: AnatomyAsset = {
  id: 'plant-cell-numbers',
  imageSrc: '/anatomy/zelle-pflanze-nummern.svg',
  imageAlt: 'Schema einer Pflanzenzelle mit den Nummern 1 bis 7 an Linien zu den Zellbestandteilen',
  attribution:
    'domdomegg: „Simple diagram of plant cell (numbers)“. Wikimedia Commons, CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/ · https://commons.wikimedia.org/wiki/File:Simple_diagram_of_plant_cell_(numbers).svg (Datei unverändert; Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Pflanzenzelle',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Pflanzenzelle',
  distractors: [],
  slots: [
    slotDef('zellplasma', 'Zellplasma', 11, 31.9, 32.4, 31.9),
    slotDef('zellkern', 'Zellkern', 11, 38.9, 39.6, 38.9),
    slotDef('zellmembran', 'Zellmembran', 11, 45.9, 26.3, 45.9),
    slotDef('zellwand', 'Zellwand', 11, 52.9, 24.7, 52.9),
    slotDef('mitochondrium', 'Mitochondrium', 11, 63.3, 46.0, 63.3),
    slotDef('vakuole', 'Vakuole', 11, 70.3, 59.9, 70.3),
    slotDef('chloroplast', 'Chloroplast', 11, 77.3, 32.6, 77.3),
  ],
}

/** Tierzelle mit Nummern 1 bis 4 (domdomegg, CC BY 4.0). */
const ANIMAL_CELL_ASSET: AnatomyAsset = {
  id: 'animal-cell-numbers',
  imageSrc: '/anatomy/zelle-tier-nummern.svg',
  imageAlt: 'Schema einer Tierzelle mit den Nummern 1 bis 4 an Linien zu den Zellbestandteilen',
  attribution:
    'domdomegg: „Simple diagram of animal cell (numbers)“. Wikimedia Commons, CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/ · https://commons.wikimedia.org/wiki/File:Simple_diagram_of_animal_cell_(numbers).svg (Datei unverändert; Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Tierzelle',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Tierzelle',
  distractors: [],
  slots: [
    slotDef('zellplasma', 'Zellplasma', 7, 31.6, 27.9, 31.6),
    slotDef('zellkern', 'Zellkern', 7, 38.8, 37.7, 38.8),
    slotDef('zellmembran', 'Zellmembran', 7, 45.9, 13.8, 45.9),
    slotDef('mitochondrium', 'Mitochondrium', 7, 63.7, 44.7, 63.7),
  ],
}

/** Lichtmikroskop ohne Beschriftung (Tomia, CC BY 2.5). Felder außen, Linien als UI-Overlay. */
const MICROSCOPE_ASSET: AnatomyAsset = {
  id: 'microscope-blank',
  imageSrc: '/anatomy/mikroskop-blank.svg',
  imageAlt: 'Lichtmikroskop im Längsschnitt ohne Beschriftung',
  attribution:
    'Tomia: „Microscope-blank“. Wikimedia Commons, CC BY 2.5 — https://creativecommons.org/licenses/by/2.5/ · https://commons.wikimedia.org/wiki/File:Microscope-blank.svg (Datei unverändert; Drop-Felder und Linien nur UI-Overlay)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Lichtmikroskop',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Lichtmikroskop',
  distractors: [],
  slots: [
    slotDef('okular', 'Okular', 88, 6, 66, 6.5),
    slotDef('tubus', 'Tubus', 88, 20, 66, 30),
    slotDef('revolver', 'Objektivrevolver', 88, 34, 70, 45.5),
    slotDef('objektiv', 'Objektiv', 31, 58, 64.5, 54),
    slotDef('objekttisch', 'Objekttisch', 88, 72, 80, 60.5),
    slotDef('spiegel', 'Spiegel', 86, 97, 64, 82),
    slotDef('stativ', 'Stativ', 31, 44, 16, 52),
    slotDef('grobtrieb', 'Grobtrieb', 6, 70, 34, 71.5),
    slotDef('fuss', 'Fuß', 14, 97, 20, 90),
  ],
}

// ═══ LB4 Wald als Lebensgemeinschaft ════════════════════════════════════════

const wd = bank('wald', 'Wikipedia: Wald', 'https://de.wikipedia.org/wiki/Wald')

const WALD = gen(
  wd.classify(
    'schichten-pflanzen',
    'In welcher Schicht eines naturnahen Laubmischwaldes wächst die Pflanze? Ordne zu.',
    ['Baumschicht', 'Strauchschicht', 'Krautschicht', 'Moosschicht'],
    [
      ['Rotbuche', 0],
      ['Haselnuss', 1],
      ['Waldmeister', 2],
      ['Frauenhaarmoos', 3],
      ['Schwarzer Holunder', 1],
      ['Buschwindröschen', 2],
    ],
    'Hohe Bäume bilden die Baumschicht, Haselnuss und Holunder die Strauchschicht. Waldmeister und Buschwindröschen gehören zur Krautschicht, Moose bedecken den Boden.',
    'Ein naturnaher Wald ist wie ein Haus in Stockwerken gegliedert. Jede Schicht hat eigene Licht-, Feuchtigkeits- und Temperaturbedingungen, daher wachsen dort verschiedene Pflanzen.',
  ),
  wd.sort(
    'schichten-hoehe',
    'Ordne die Waldschichten nach ihrer Höhe über dem Boden (niedrigste zuerst).',
    ['Moosschicht', 'Krautschicht', 'Strauchschicht', 'Baumschicht'],
    'Moose liegen unmittelbar am Boden, darüber wachsen Kräuter und Sträucher. Die Kronen der Bäume bilden das oberste Stockwerk.',
    'Die Stockwerke eines Waldes unterscheiden sich in der Höhe der Pflanzen. In den Bäumen ist es hell und windig, am Boden dunkler und feuchter.',
  ),
  wd.cause(
    'klima-ursache',
    'Welche Folge hat die Bedingung im Wald? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Geschlossenes Kronendach im Sommer', 'Nur wenig Licht erreicht den Waldboden'],
      ['Laub fällt im Herbst auf den Boden', 'Bodentiere und Pilze zersetzen es zu Humus'],
      ['Tiefe Temperaturen im Winter', 'Waldtiere überwintern durch Winterruhe oder Winterschlaf'],
      ['Dichte Bodenvegetation', 'Die Luft bleibt am Boden feucht'],
    ],
    ['Der Boden trocknet im Sommer besonders schnell aus'],
    'Das Kronendach fängt das meiste Licht ab, die Laubstreu wird von Zersetzern abgebaut. Dichte Pflanzen am Boden halten Feuchtigkeit fest.',
    'Im Wald hängen Licht, Temperatur und Feuchtigkeit eng zusammen. Veränderungen in der Krone wirken sich auf alle Stockwerke darunter aus.',
  ),
  wd.match(
    'tiere-schichten',
    'Welches Waldtier passt zu welcher Beschreibung? Eine Beschreibung bleibt übrig.',
    ['Buntspecht', 'Reh', 'Regenwurm', 'Eichhörnchen'],
    [
      'Klettert an Stämmen und hackt Insekten aus der Rinde',
      'Frisst Triebe und Kräuter der unteren Schichten',
      'Zieht Laub in den Boden und lockert ihn',
      'Springt von Ast zu Ast und sammelt Samen',
    ],
    'Lebt im Wasser und filtert Plankton',
    'Jedes Tier nutzt einen eigenen Teil des Waldes. So konkurrieren die Arten kaum miteinander.',
    'Der Wald bietet vielen Tieren Nahrung und Verstecke in verschiedenen Höhen. Man spricht von verschiedenen ökologischen Nischen.',
  ),
  wd.multi(
    'faktoren-boden',
    'Wie unterscheidet sich der Waldboden von der Baumkrone? Wähle alle zutreffenden Aussagen.',
    [
      'Am Boden ist es dunkler',
      'Am Boden ist die Luft feuchter',
      'Am Boden schwankt die Temperatur weniger',
    ],
    ['Am Boden weht der Wind stärker', 'Am Boden fällt mehr Sonnenlicht ein'],
    'Die Krone fängt Licht und Wind ab. Darunter ist es schattig, ruhig, feucht und ausgeglichener.',
    'Licht, Wind, Feuchtigkeit und Temperatur ändern sich vom Kronendach zum Boden. Solche Umweltfaktoren bestimmen, welche Lebewesen in einer Schicht leben.',
  ),
  wd.curve(
    'licht-jahr',
    'Pflanzen am Waldboden brauchen Licht zum Wachsen. Wie viel Licht dort ankommt, wird mit einem Lichtmessgerät erfasst und ändert sich im Lauf des Jahres.',
    {
      question:
        'Zeichne den Verlauf der Lichtstärke am Waldboden eines Buchenwaldes über ein Jahr (Monat 0 = Jahresanfang). In dieser Aufgabe messen die Forscher ohne Laub etwa 40 Einheiten und mit dichtem Laub etwa 5 Einheiten.',
      xAxis: { min: 0, max: 12, step: 1, label: 'Zeit t in Monaten' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Lichtstärke (E)' },
      sample: [
        [0, 40],
        [4.5, 40],
        [5.2, 5],
        [9.8, 5],
        [10.5, 40],
        [12, 40],
      ],
      features: [
        { type: 'startsAt', y: 40, tol: 10 },
        { type: 'minimum', x: 7.5, tol: 2.7 },
        { type: 'endsAt', y: 40, tol: 10 },
      ],
      solution: 'Hoch bis zum Frühjahr, im belaubten Sommer niedrig, nach dem Laubfall wieder hoch.',
      explanation: 'Mit dem Laubaustrieb im Mai wird es am Boden dunkel. Nach dem Laubfall im Oktober kommt wieder viel Licht an.',
    },
  ),
  wd.classify(
    'aspekte',
    'Zu welchem Jahreszeitenaspekt des Laubwaldes passt die Beobachtung? Ordne zu.',
    ['Frühjahr', 'Sommer', 'Herbst'],
    [
      ['Buschwindröschen und Leberblümchen blühen', 0],
      ['Dichtes Blätterdach, es ist dunkel am Boden', 1],
      ['Laub färbt sich bunt und fällt', 2],
      ['Die Bäume treiben ihre Blätter aus', 0],
      ['Bucheckern und Eicheln reifen und fallen', 2],
      ['Nur Schattenpflanzen gedeihen am Boden', 1],
    ],
    'Im Frühjahr blühen Frühblüher im noch lichten Wald. Im Sommer beschattet das Laub den Boden, im Herbst folgen Laubfärbung und Fruchtreife.',
    'Ein Laubwald sieht im Lauf des Jahres sehr unterschiedlich aus. Diese Veränderungen nennt man jahreszeitliche Aspekte.',
  ),
  wd.mc(
    'fruehblueher-warum',
    'Buschwindröschen blühen im März und April. Welcher Grund erklärt diesen Blühzeitpunkt am besten?',
    'Noch kahle Bäume lassen viel Licht auf den Waldboden',
    [
      'Im Sommer ist es im Wald zu warm für Blüten',
      'Sie brauchen kein Licht für ihr Wachstum',
      'Nur im Frühjahr gibt es Insekten im Wald',
    ],
    'Frühblüher nutzen das kurze helle Zeitfenster. Wenn die Bäume Laub tragen, ziehen sie ihre oberirdischen Teile bereits wieder ein.',
    'Frühblüher speichern Reservestoffe in Zwiebeln, Knollen oder Wurzelstöcken. Daraus treiben sie im zeitigen Frühjahr rasch aus.',
  ),
  wd.mc(
    'totholz',
    'In einem naturnahen Wald bleibt ein umgestürzter Baum liegen. Welche Bedeutung hat dieses Totholz?',
    'Es dient Pilzen, Käfern und Höhlenbrütern als Lebensraum',
    [
      'Es verhindert, dass neue Bäume im Wald wachsen',
      'Es hat keine Bedeutung für die Lebewesen im Wald',
      'Es muss immer entfernt werden, weil es Gift abgibt',
    ],
    'Totholz ist ein wertvoller Lebensraum. Es wird langsam zersetzt und gibt Nährstoffe an den Boden zurück.',
    'Abgestorbene Bäume werden im Wald langsam abgebaut. In der Forstwirtschaft wurde Totholz früher oft entfernt, heute sieht man es differenzierter.',
  ),
  wd.classify(
    'laub-nadel',
    'Laubbaum oder Nadelbaum? Ordne zu.',
    ['Laubbaum', 'Nadelbaum'],
    [
      ['Stieleiche', 0],
      ['Fichte', 1],
      ['Rotbuche', 0],
      ['Waldkiefer', 1],
      ['Hainbuche', 0],
      ['Weißtanne', 1],
    ],
    'Eiche, Buche und Hainbuche tragen Laubblätter, Fichte, Kiefer und Tanne Nadeln.',
    'Mischwälder bestehen aus Laub- und Nadelbäumen. In Sachsen wurden früher vor allem Fichten in großen Reinbeständen angepflanzt.',
  ),
  wd.match(
    'messgeraete',
    'Welches Messgerät misst welche Größe im Wald? Eine Größe bleibt übrig.',
    ['Thermometer', 'Luxmeter', 'Hygrometer', 'Windmesser'],
    ['Temperatur', 'Lichtstärke', 'Luftfeuchtigkeit', 'Windgeschwindigkeit'],
    'Luftdruck',
    'Mit den Geräten lassen sich die Umweltfaktoren der einzelnen Waldschichten vergleichen. Digitale Messgeräte zeigen die Werte sofort an.',
    'Wer Lebensräume vergleichen will, misst Umweltfaktoren mit geeigneten Geräten. Wichtig ist, dass man immer in gleicher Höhe und zur gleichen Zeit misst.',
  ),
  wd.text(
    'temperaturunterschied',
    'Im Wald werden um 12 Uhr in der Baumschicht 19 °C und am Waldboden 14 °C gemessen. Wie viel Grad Celsius ist es am Boden kühler?',
    ['5', '5 °C', '5°C', '5 Grad'],
    '5 °C',
    '19 °C − 14 °C = 5 °C. Am Boden ist es kühler, weil das Blätterdach Sonnenstrahlung abfängt.',
    'Beim Vergleich von Messwerten bildet man die Differenz. Die Temperatur im Wald unterscheidet sich zwischen den Schichten um einige Grad.',
  ),
  wd.text(
    'fruehblueher-begriff',
    'Wie heißen Pflanzen wie Buschwindröschen oder Scharbockskraut, die im zeitigen Frühjahr blühen, bevor die Bäume Laub tragen?',
    ['Frühblüher', 'Frühjahrsblüher', 'Frühlingsblüher', 'Frühjahrsgeophyten'],
    'Frühblüher',
    'Sie blühen vor dem Laubaustrieb und sind im Sommer oberirdisch oft kaum noch zu sehen.',
    'Diese Pflanzen haben unterirdische Speicherorgane mit Reservestoffen. Sie nutzen damit die kurze Zeit mit viel Licht am Boden.',
  ),
  wd.cloze(
    'krautschicht',
    'Ergänze den fehlenden Begriff.',
    'Gräser, Farne und niedrige Blütenpflanzen, die dicht über dem Boden wachsen, bilden im Wald die ___schicht.',
    [['Kraut', 'Kräuter']],
    'Die niedrig wachsenden Pflanzen bilden die Krautschicht.',
    'Die Pflanzen der Bodennähe sind an wenig Licht angepasst. Viele haben große, dünne Blätter, um das schwache Licht gut zu nutzen.',
  ),
  wd.cause(
    'eingriff',
    'Wie wirkt sich der Eingriff im Wald aus? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Kahlschlag einer großen Fläche', 'Der Boden trocknet aus und heizt sich stark auf'],
      ['Mehrere alte Bäume werden gefällt', 'Mehr Licht erreicht den Boden, junge Pflanzen wachsen'],
      ['Totholz wird weggeräumt', 'Käfer und Pilze verlieren ihren Lebensraum'],
      ['Wege werden angelegt', 'Der Lebensraum der Tiere wird zerschnitten'],
    ],
    ['Die Bäume werden schneller zersetzt'],
    'Wer in den Wald eingreift, verändert Licht, Boden und Lebensräume. Kleine Lücken fördern die Verjüngung, große Kahlflächen schaden dem Boden.',
    'Förster planen Eingriffe so, dass der Wald dauerhaft gesund bleibt. Sie berücksichtigen dabei Licht, Boden und die Lebensräume der Tiere.',
  ),
)

// ═══ LB4 Nahrungsnetz im Wald ═══════════════════════════════════════════════

const nh = bank('nahrung', 'Wikipedia: Nahrungsnetz', 'https://de.wikipedia.org/wiki/Nahrungsnetz')

const NAHRUNG = gen(
  nh.food(
    'kette-eiche',
    'Eine Nahrungskette zeigt, wer sich von wem ernährt. Am Anfang steht immer ein Produzent, danach folgen Konsumenten verschiedener Ordnung.',
    {
      question: 'Zeichne die Nahrungskette eines Eichenwaldes mit diesen vier Lebewesen.',
      variant: 'chain',
      nodes: [
        { id: 'eiche', label: 'Eiche' },
        { id: 'raupe', label: 'Raupe' },
        { id: 'meise', label: 'Blaumeise' },
        { id: 'sperber', label: 'Sperber' },
      ],
      solution: 'Eiche → Raupe → Blaumeise → Sperber',
      explanation: 'Die Raupe frisst Eichenblätter, die Blaumeise frisst die Raupe und der Sperber die Meise. Pfeile zeigen vom Gefressenen zum Fresser.',
    },
  ),
  nh.food(
    'kette-fichte',
    'Auch im Nadelwald ernähren sich Lebewesen in Ketten voneinander. Der Pfeil zeigt die Richtung, in die Stoffe und Energie weitergegeben werden.',
    {
      question: 'Zeichne die Nahrungskette eines Fichtenwaldes.',
      variant: 'chain',
      nodes: [
        { id: 'fichte', label: 'Fichte' },
        { id: 'kaefer', label: 'Borkenkäfer' },
        { id: 'specht', label: 'Buntspecht' },
        { id: 'habicht', label: 'Habicht' },
      ],
      solution: 'Fichte → Borkenkäfer → Buntspecht → Habicht',
      explanation: 'Der Borkenkäfer lebt von der Fichte, der Buntspecht holt Käferlarven aus der Rinde, der Habicht erbeutet auch Spechte.',
    },
  ),
  nh.food(
    'kette-buche',
    'In Mastjahren tragen Buchen und Eichen besonders viele Früchte. Davon profitieren kleine Säugetiere, deren Zahl dann zunimmt.',
    {
      question: 'Zeichne die Nahrungskette mit Buche, Rötelmaus, Hermelin und Uhu.',
      variant: 'chain',
      nodes: [
        { id: 'buche', label: 'Buche' },
        { id: 'maus', label: 'Rötelmaus' },
        { id: 'hermelin', label: 'Hermelin' },
        { id: 'uhu', label: 'Uhu' },
      ],
      solution: 'Buche → Rötelmaus → Hermelin → Uhu',
      explanation: 'Die Maus frisst Bucheckern, das Hermelin jagt Mäuse und der Uhu erbeutet auch Hermeline.',
    },
  ),
  nh.food(
    'netz-eiche',
    'Mehrere Nahrungsketten, die sich verzweigen und verbinden, bilden ein Nahrungsnetz. Die meisten Tiere haben mehr als eine Nahrungsquelle.',
    {
      question: 'Zeichne das Nahrungsnetz: Wer wird von wem gefressen?',
      nodes: [
        { id: 'eiche', label: 'Eiche', level: 0, col: 0.7 },
        { id: 'brom', label: 'Brombeere', level: 0, col: 3.3 },
        { id: 'raupe', label: 'Raupe', level: 1, col: 0.7 },
        { id: 'maus', label: 'Rötelmaus', level: 1, col: 3.3 },
        { id: 'meise', label: 'Blaumeise', level: 2, col: 0.7 },
        { id: 'fuchs', label: 'Fuchs', level: 2, col: 3.3 },
        { id: 'sperber', label: 'Sperber', level: 3, col: 0.7 },
      ],
      edges: [
        ['eiche', 'raupe'],
        ['eiche', 'maus'],
        ['brom', 'maus'],
        ['raupe', 'meise'],
        ['maus', 'fuchs'],
        ['meise', 'sperber'],
      ],
      givenEdges: [['raupe', 'meise']],
      solution:
        'Eiche → Raupe und Eiche → Rötelmaus; Brombeere → Rötelmaus; Raupe → Blaumeise; Rötelmaus → Fuchs; Blaumeise → Sperber',
      explanation: 'Die Maus nutzt Eicheln und Brombeeren, die Raupe frisst Eichenblätter. Fuchs und Sperber stehen am Ende der Ketten.',
    },
  ),
  nh.food(
    'rollen-buchenwald',
    'Im Ökosystem unterscheidet man Produzenten, Konsumenten und Destruenten. Konsumenten teilt man nach ihrer Stellung in der Kette in Ordnungen ein.',
    {
      question: 'Welche Rolle hat jedes Lebewesen eines Buchenwaldes im Nahrungsnetz? Ordne zu.',
      nodes: [
        { id: 'fuchs', label: 'Fuchs', level: 0 },
        { id: 'regen', label: 'Regenwurm', level: 3 },
        { id: 'buche', label: 'Rotbuche', level: 2 },
        { id: 'reh', label: 'Reh', level: 1 },
        { id: 'maus', label: 'Waldmaus', level: 1 },
        { id: 'pilz', label: 'Waldchampignon', level: 3 },
      ],
      roles: {
        buche: 'producer',
        reh: 'consumer1',
        maus: 'consumer1',
        fuchs: 'consumer2',
        regen: 'decomposer',
        pilz: 'decomposer',
      },
      solution:
        'Rotbuche: Produzent; Reh und Waldmaus: Konsument 1. Ordnung; Fuchs: Konsument 2. Ordnung; Regenwurm und Waldchampignon: Destruent.',
      explanation: 'Pflanzen bauen organische Stoffe auf, Pflanzenfresser und Fleischfresser sind Konsumenten, Regenwurm und Pilz zersetzen totes Material.',
    },
  ),
  nh.food(
    'rollen-fichtenwald',
    'Konsumenten erster Ordnung ernähren sich von Pflanzen, die zweiter Ordnung von Pflanzenfressern. Pilze bauen totes organisches Material ab.',
    {
      question: 'Welche Rolle spielt jedes Lebewesen des Fichtenwaldes im Nahrungsnetz? Ordne zu.',
      nodes: [
        { id: 'luchs', label: 'Luchs', level: 3 },
        { id: 'heidel', label: 'Heidelbeere', level: 1 },
        { id: 'hirsch', label: 'Rothirsch', level: 0 },
        { id: 'kauz', label: 'Raufußkauz', level: 2 },
        { id: 'streu', label: 'Stockschwämmchen', level: 3 },
        { id: 'fichte', label: 'Fichte', level: 0 },
      ],
      roles: {
        fichte: 'producer',
        heidel: 'producer',
        hirsch: 'consumer1',
        kauz: 'consumer2',
        luchs: 'consumer2',
        streu: 'decomposer',
      },
      solution:
        'Fichte und Heidelbeere: Produzenten; Rothirsch: Konsument 1. Ordnung; Raufußkauz und Luchs: Konsument 2. Ordnung; Stockschwämmchen: Destruent.',
      explanation: 'Fichte und Heidelbeere bauen mit Licht Nährstoffe auf, der Hirsch frisst Pflanzen, Kauz und Luchs jagen Tiere. Das Stockschwämmchen zersetzt totes Holz.',
    },
  ),
  nh.classify(
    'rollen-sortieren',
    'Welche Rolle hat das Lebewesen im Wald? Ordne zu.',
    ['Produzent', 'Konsument', 'Destruent'],
    [
      ['Waldmeister', 0],
      ['Wildschwein', 1],
      ['Stockschwämmchen', 2],
      ['Heidelbeere', 0],
      ['Kohlmeise', 1],
      ['Regenwurm', 2],
    ],
    'Grüne Pflanzen sind Produzenten, Tiere sind Konsumenten. Pilze und viele Bodentiere bauen totes Material ab.',
    'Die Aufgabenverteilung im Wald nennt man Rollen im Ökosystem. Die Destruenten schließen den Stoffkreislauf.',
  ),
  nh.cause(
    'folgen-netz',
    'Was geschieht im Nahrungsnetz, wenn sich ein Glied verändert? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Es gibt ein Mastjahr mit sehr vielen Eicheln', 'Mäuse und Wildschweine finden mehr Nahrung'],
      ['Viele Füchse werden gejagt', 'Die Zahl der Mäuse kann stark ansteigen'],
      ['Der Borkenkäfer vermehrt sich massenhaft', 'Buntspechte finden viel Nahrung'],
      ['Ein Fichtenwald wird gerodet', 'Käfer und Vögel des Waldes verlieren Nahrung'],
    ],
    ['Pflanzen bilden plötzlich Fleisch'],
    'Alle Lebewesen im Nahrungsnetz sind voneinander abhängig. Ändert sich eine Population, hat das Folgen für ihre Beute und ihre Fressfeinde.',
    'In einem Nahrungsnetz regulieren sich die Bestandsgrößen gegenseitig. Fällt ein Glied aus oder vermehrt es sich stark, gerät das Gleichgewicht aus der Balance.',
  ),
  nh.mc(
    'pfeilrichtung',
    'In einem Nahrungsnetz zeigt ein Pfeil von der Raupe zur Kohlmeise. Was bedeutet das?',
    'Die Kohlmeise frisst die Raupe',
    [
      'Die Raupe frisst die Kohlmeise',
      'Die Raupe wird später zur Kohlmeise',
      'Raupe und Meise nutzen dasselbe Nest',
    ],
    'Der Pfeil geht vom Gefressenen zum Fresser. Er zeigt damit auch die Richtung des Energieflusses.',
    'In Nahrungsnetzen verbindet man Lebewesen durch Pfeile. Die Pfeile machen sichtbar, wie Stoffe und Energie in einem Ökosystem weitergegeben werden.',
  ),
  nh.sort(
    'kette-reihenfolge',
    'Ordne die Lebewesen einer Nahrungskette so, wie die Energie von einem zum nächsten fließt (Anfang zuerst).',
    ['Haselstrauch', 'Haselmaus', 'Waldkauz', 'Destruenten im Boden'],
    'Die Kette beginnt beim Erzeuger, dann folgen die Pflanzenfresser und die Fleischfresser. Zuletzt zersetzen Destruenten die toten Reste.',
    'Nahrungsketten zeigen den Weg von Stoffen und Energie durch ein Ökosystem. Jedes Glied der Kette ernährt sich von dem Glied davor.',
  ),
  nh.multi(
    'produzenten',
    'Welche Lebewesen sind Produzenten? Wähle alle richtigen.',
    ['Rotbuche', 'Waldmeister', 'Heidelbeere'],
    ['Reh', 'Fuchs', 'Hallimasch'],
    'Produzenten bauen mit Licht, Wasser und Kohlenstoffdioxid organische Stoffe auf. Reh und Fuchs sind Konsumenten, der Hallimasch ist ein Pilz.',
    'Lebewesen werden nach ihrer Rolle im Ökosystem unterschieden. Dabei kommt es vor allem darauf an, wie sie sich ernähren.',
  ),
  nh.cloze(
    'rollen-luecke',
    'Ergänze die fehlenden Begriffe.',
    'Lebewesen, die mit Licht organische Stoffe aufbauen, heißen ___. Pilze und Bodenbakterien, die Totes abbauen, nennt man ___.',
    [['Produzenten', 'Produzent'], ['Destruenten', 'Destruent', 'Zersetzer']],
    'Grüne Pflanzen sind Produzenten, Pilze und Bakterien Destruenten.',
    'Im Ökosystem erfüllen die Lebewesen unterschiedliche Aufgaben. Zusammen sorgen sie dafür, dass Stoffe im Kreislauf bleiben.',
  ),
  nh.match(
    'rolle-beispiel',
    'Welches Lebewesen steht für welche Rolle im Wald? Ein Eintrag bleibt übrig.',
    ['Produzent', 'Konsument 1. Ordnung', 'Konsument 2. Ordnung', 'Destruent'],
    ['Fichte', 'Reh', 'Fuchs', 'Pilz im Totholz'],
    'Fallaub am Boden',
    'Das Fallaub ist Nahrung für Zersetzer, aber selbst kein Lebewesen mit einer Rolle. Die anderen vier Beispiele nehmen jeweils eine eigene Stellung ein.',
    'Jede Rolle im Nahrungsnetz ist an eine bestimmte Art der Ernährung gebunden. Die Ordnung eines Konsumenten zählt man ausgehend von den Pflanzen.',
  ),
  nh.classify(
    'ernaehrungstypen',
    'Wie ernährt sich das Waldtier? Ordne zu.',
    ['Pflanzenfresser', 'Fleischfresser', 'Allesfresser'],
    [
      ['Reh', 0],
      ['Waldkauz', 1],
      ['Wildschwein', 2],
      ['Eichhörnchen', 0],
      ['Hermelin', 1],
      ['Dachs', 2],
    ],
    'Reh und Eichhörnchen fressen überwiegend Pflanzliches, Waldkauz und Hermelin jagen Tiere. Wildschwein und Dachs nutzen pflanzliche und tierische Nahrung.',
    'Die Art der Nahrung entscheidet, an welcher Stelle ein Tier im Nahrungsnetz steht. Allesfresser sind sehr flexibel und können mehrere Rollen einnehmen.',
  ),
)

// ═══ LB4 Moose, Farne und Pilze ═════════════════════════════════════════════

const sp = bank('sporen', 'Wikipedia: Sporenpflanzen', 'https://de.wikipedia.org/wiki/Sporenpflanzen')

const SPOREN = gen(
  sp.classify(
    'gruppen',
    'Zu welcher Gruppe gehört das Lebewesen? Ordne zu.',
    ['Moose', 'Farne', 'Pilze'],
    [
      ['Frauenhaarmoos', 0],
      ['Adlerfarn', 1],
      ['Fliegenpilz', 2],
      ['Torfmoos', 0],
      ['Gemeiner Wurmfarn', 1],
      ['Steinpilz', 2],
    ],
    'Moose sind kleine Pflanzen ohne echte Wurzeln, Farne haben Wedel, Pilze besitzen kein Blattgrün und bestehen aus Fäden.',
    'Moose, Farne und Pilze vermehren sich nicht durch Samen. Sie bilden stattdessen winzige Sporen, die der Wind verbreitet.',
  ),
  sp.match(
    'merkmale',
    'Welches Merkmal passt zu welcher Gruppe? Ein Merkmal bleibt übrig.',
    ['Moose', 'Farne', 'Pilze'],
    [
      'Kleine Pflänzchen mit winzigen Blättchen, aber ohne echte Wurzeln',
      'Große gefiederte Wedel und echte Wurzeln',
      'Kein Blattgrün, Körper aus feinen Fäden',
    ],
    'Blüten und Samen in Früchten',
    'Moose haben statt Wurzeln nur Haftfäden. Farne tragen auf der Wedelunterseite Sporenhäufchen. Pilze ernähren sich von organischen Stoffen.',
    'Moose, Farne und Pilze unterscheiden sich in Bau und Ernährung. Gemeinsam ist ihnen, dass sie sich durch Sporen verbreiten.',
  ),
  sp.sort(
    'farn-zyklus',
    'Ordne die Entwicklung eines Farns (Anfang zuerst).',
    [
      'Eine Spore keimt am feuchten Boden',
      'Ein kleiner herzförmiger Vorkeim wächst',
      'Spermienzellen schwimmen im Wasser zur Eizelle',
      'Eine junge Farnpflanze wächst heran',
      'Auf den Wedeln reifen neue Sporen',
    ],
    'Aus der Spore entsteht zuerst ein winziger Vorkeim. Nach der Befruchtung wächst daraus der Farn, der später wieder Sporen bildet.',
    'Farne haben einen Generationswechsel, bei dem zwei verschieden aussehende Entwicklungsformen aufeinander folgen. Sie wachsen bevorzugt an feuchten, schattigen Standorten.',
  ),
  sp.mc(
    'spore-same',
    'Was unterscheidet eine Spore von einem Samen?',
    'Eine Spore ist einzellig, ein Same enthält einen Embryo',
    [
      'Sporen sind größer als Samen und enthalten viele Zellen',
      'Sporen entstehen nur in den Blüten von Blütenpflanzen',
      'Ein Same ist einzellig, eine Spore enthält einen Embryo',
    ],
    'Die Spore ist eine einzelne Zelle ohne Vorrat, der Same eine Mehrzell-Einheit mit Embryo und Nährstoffen. Deshalb müssen Sporen in feuchter Umgebung keimen.',
    'Moose, Farne und Samenpflanzen verbreiten sich mit unterschiedlichen Einheiten. Beide Formen dienen dazu, neue Pflanzen entstehen zu lassen.',
  ),
  sp.classify(
    'spore-same-merkmal',
    'Gehört die Aussage zu Sporen oder zu Samen? Ordne zu.',
    ['Sporen', 'Samen'],
    [
      ['Einzellige, winzige Verbreitungseinheit', 0],
      ['Enthält Embryo und Nährgewebe', 1],
      ['Entsteht in Sporenkapseln oder Sporenhäufchen', 0],
      ['Entsteht nach der Bestäubung einer Blüte', 1],
      ['Wird von Farnen und Moosen gebildet', 0],
      ['Wird von Nadelbäumen und Blütenpflanzen gebildet', 1],
    ],
    'Sporen findet man bei Moosen, Farnen und Pilzen, Samen bei Samenpflanzen.',
    'Die Verbreitung durch Sporen kommt ohne Blüten aus. Die Samenpflanzen haben mit der Samenbildung eine geschütztere Form der Fortpflanzung entwickelt.',
  ),
  sp.cause(
    'moos-bau',
    'Welche Folge hat die Eigenschaft der Moose? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Moose besitzen keine echten Wurzeln', 'Wasser wird über die ganze Oberfläche aufgenommen'],
      ['Torfmoos hat Zellen zum Wasserspeichern', 'Es kann ein Vielfaches seines Gewichts an Wasser speichern'],
      ['Moospolster bedecken den Boden', 'Die Feuchtigkeit bleibt am Waldboden länger erhalten'],
      ['Sporenkapseln stehen auf langen Stielen', 'Der Wind verbreitet die Sporen weit'],
    ],
    ['Moose bilden Blüten mit Samen'],
    'Moose nehmen Wasser mit der gesamten Oberfläche auf und geben es nur langsam ab. Dadurch halten sie Feuchtigkeit im Wald.',
    'Moose sind an feuchte Standorte gebunden. Viele Arten trocknen aus und werden bei Regen wieder grün.',
  ),
  sp.multi(
    'pilze-aussagen',
    'Welche Aussagen über Pilze sind richtig?',
    [
      'Pilze besitzen kein Blattgrün',
      'Der Pilzkörper besteht aus feinen Fäden, den Hyphen',
      'Der Fruchtkörper dient der Bildung von Sporen',
    ],
    ['Pilze betreiben Fotosynthese mit Blattgrün', 'Pilze bilden Samen in Früchten und Blüten'],
    'Pilze können keine Fotosynthese betreiben, weil ihnen Chlorophyll fehlt. Deshalb leben sie von organischen Stoffen.',
    'Pilze sind weder Pflanzen noch Tiere, sondern bilden ein eigenes Reich. Pilze nehmen ihre Nährstoffe aus der Umgebung auf.',
  ),
  sp.classify(
    'pilz-bau',
    'Zu welchem Teil des Pilzes gehört die Aussage? Ordne zu.',
    ['Pilzgeflecht im Boden', 'Fruchtkörper (Hut und Stiel)'],
    [
      ['Netz aus feinen Fäden im Boden', 0],
      ['Bildet Sporen an Lamellen oder Röhren', 1],
      ['Nimmt Wasser und Mineralstoffe auf', 0],
      ['Ist nur zeitweise im Herbst sichtbar', 1],
      ['Kann viele Jahre im Boden leben', 0],
    ],
    'Das Pilzgeflecht liegt im Boden und versorgt den Pilz, der Fruchtkörper verbreitet die Sporen.',
    'Pilze bestehen aus verschiedenen Teilen mit unterschiedlichen Aufgaben. Sie ernähren sich nicht durch Fotosynthese.',
  ),
  sp.match(
    'pilzarten',
    'Welche Beschreibung passt zu welchem Pilz? Eine Beschreibung bleibt übrig.',
    ['Fliegenpilz', 'Steinpilz', 'Pfifferling', 'Grüner Knollenblätterpilz'],
    [
      'Roter Hut mit weißen Flocken, giftig',
      'Brauner Hut, Röhren statt Lamellen, Speisepilz',
      'Gelber trichterförmiger Fruchtkörper mit Leisten, Speisepilz',
      'Weiße Lamellen und Knolle am Stielgrund, tödlich giftig',
    ],
    'Grüne Blättchen mit Sporenhäufchen',
    'Pilze sollten nur Kenner sammeln, einige Arten sind lebensgefährlich. Zur Sicherheit lässt man gesammelte Pilze von einer Pilzberatungsstelle prüfen.',
    'Zur Bestimmung betrachtet man Hutfarbe, Unterseite des Hutes und Stielform. Schon kleine Unterschiede können über Genießbarkeit oder Gift entscheiden.',
  ),
  sp.mc(
    'mykorrhiza',
    'Birken und Steinpilze leben oft nebeneinander. Was ist mit Mykorrhiza gemeint?',
    'Eine Lebensgemeinschaft von Pilzgeflecht und Baumwurzel',
    [
      'Ein Pilz, der Bäume schädigt und zum Absterben bringt',
      'Ein Pilz, der nur auf totem Holz im Wald wächst',
      'Eine Wurzel, die Sporen und Pilzfäden bildet',
    ],
    'Der Pilz liefert dem Baum Wasser und Mineralstoffe, der Baum gibt dem Pilz Zucker ab. Beide gewinnen, man nennt das Symbiose.',
    'Zwischen Pilzen und Pflanzen gibt es viele Beziehungen. Manche sind für beide Seiten nützlich, andere schaden einem Partner.',
  ),
  sp.cloze(
    'vermehrung',
    'Ergänze die fehlenden Begriffe.',
    'Moose, Farne und Pilze vermehren sich durch ___, Blütenpflanzen dagegen durch ___.',
    [['Sporen', 'Spore'], ['Samen']],
    'Sporen bilden Moose, Farne und Pilze, Samen Blütenpflanzen und Nadelbäume.',
    'Die Verbreitungseinheiten unterscheiden sich im Bau. Sporen sind sehr klein und leicht, Samen größer und oft mit Vorrat ausgestattet.',
  ),
  sp.text(
    'myzel',
    'Wie heißt das unterirdische Fadengeflecht eines Pilzes, aus dem der Fruchtkörper wächst?',
    ['Myzel', 'Mycel', 'Pilzgeflecht', 'Hyphengeflecht'],
    'Myzel',
    'Die Fäden des Pilzes (Hyphen) bilden zusammen das Myzel. Es durchzieht Boden oder Holz.',
    'Der unterirdische Teil eines Pilzes kann sehr große Flächen einnehmen. Der Fruchtkörper über der Erde ist nur die Fortpflanzungsstruktur.',
  ),
  sp.classify(
    'sporen-samenpflanzen',
    'Vermehrt sich die Pflanze durch Sporen oder durch Samen? Ordne zu.',
    ['Sporenpflanze', 'Samenpflanze'],
    [
      ['Frauenhaarmoos', 0],
      ['Rotbuche', 1],
      ['Adlerfarn', 0],
      ['Waldkiefer', 1],
      ['Torfmoos', 0],
      ['Waldmeister', 1],
    ],
    'Moose und Farne bilden Sporen. Rotbuche, Waldkiefer und Waldmeister bilden Samen.',
    'Im Wald wachsen beide Gruppen nebeneinander. Sie unterscheiden sich in der Art, wie sie ihre Nachkommen verbreiten.',
  ),
  sp.mc(
    'feucht-warum',
    'Moose und Farne wachsen meist an feuchten, schattigen Stellen. Was ist der Grund dafür?',
    'Ihre Spermienzellen schwimmen im Wasser zur Eizelle',
    [
      'Sie brauchen kein Wasser zum Leben und Wachsen',
      'Sie nutzen nur das Licht aus den Baumkronen',
      'Sie sind giftig und meiden daher die Sonne',
    ],
    'Bei der Befruchtung schwimmen Spermienzellen durch einen Wasserfilm. Trockene Orte sind daher ungeeignet.',
    'Moose und Farne wachsen häufig in Wäldern, an Bächen und in Mooren. Trockene, sonnige Flächen besiedeln sie nur selten.',
  ),
)

// ═══ LB4 Wald: Bedeutung, Gefährdung, Schutz ═══════════════════════════════

const ws = bank('waldschutz', 'Wikipedia: Waldschäden', 'https://de.wikipedia.org/wiki/Waldsch%C3%A4den')

const WALDSCHUTZ = gen(
  ws.classify(
    'funktionen',
    'Welche Funktion des Waldes beschreibt die Aussage? Ordne zu.',
    ['Nutzfunktion', 'Schutzfunktion', 'Erholungsfunktion'],
    [
      ['Holz für Möbel und Häuser', 0],
      ['Filtert Staub aus der Luft', 1],
      ['Wanderwege und Spaziergänge', 2],
      ['Wurzeln halten den Hang fest', 1],
      ['Wald speichert Regenwasser bei Starkregen', 1],
      ['Ruhe und frische Luft für Menschen', 2],
    ],
    'Holz zu liefern ist eine Nutzfunktion. Staub binden, Boden festhalten und Wasser speichern sind Schutzfunktionen, Wandern und Erholen die dritte Funktion.',
    'Der Wald erfüllt viele Aufgaben zugleich. Förster müssen abwägen, welche Funktion an welcher Stelle Vorrang hat.',
  ),
  ws.cause(
    'schaeden',
    'Welche Folge hat die Ursache für den Wald? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Mehrjährige Trockenheit und Hitze', 'Fichten werden geschwächt und vom Borkenkäfer befallen'],
      ['Sehr saurer Regen', 'Der Boden versauert und Wurzeln werden geschädigt'],
      ['Starker Sturm', 'Flach wurzelnde Fichten stürzen um (Windwurf)'],
      ['Wald besteht nur aus einer Baumart', 'Schädlinge können sich rasch ausbreiten'],
    ],
    ['Laubbäume wachsen deutlich schneller'],
    'Trockenstress, Luftschadstoffe, Sturm und Monokulturen schwächen den Wald. Geschwächte Bäume werden leichter von Schädlingen befallen.',
    'Waldschäden haben meist mehrere Ursachen, die zusammenwirken. Ein gesunder, artenreicher Mischwald ist widerstandsfähiger als ein Reinbestand.',
  ),
  ws.match(
    'schadbild',
    'Woran erkennt man das Waldschadensbild? Ein Eintrag bleibt übrig.',
    ['Kronenverlichtung', 'Borkenkäferbefall', 'Windwurf', 'Waldbrand'],
    [
      'Nadeln oder Blätter fehlen, die Krone wirkt licht',
      'Bohrmehl und Fraßgänge unter der Rinde',
      'Entwurzelte oder abgebrochene Bäume nach Sturm',
      'Verkohlte Stämme und Asche in trockenen Wäldern',
    ],
    'Mehr Artenvielfalt durch Mischwald',
    'Förster beobachten jedes Jahr den Zustand der Baumkronen. Aus der Kronenverlichtung schließen sie auf die Gesundheit der Bäume.',
    'Der Waldzustand wird regelmäßig erfasst und berichtet. Die Ergebnisse zeigen, ob sich der Wald verbessert oder verschlechtert.',
  ),
  ws.sort(
    'waldumbau',
    'Ordne die Schritte, mit denen ein Förster einen Fichtenwald zu einem Mischwald umbaut (erster Schritt zuerst).',
    [
      'Boden und Standort untersuchen',
      'Standortgerechte Laubbaumarten auswählen',
      'Junge Bäume pflanzen und vor Wildverbiss schützen',
      'Die Pflanzen pflegen und die besten fördern',
    ],
    'Zuerst prüft man den Standort, dann wählt man passende Baumarten und pflanzt sie. Später folgen Pflege und Auslese.',
    'Beim Waldumbau werden Reinbestände schrittweise in Mischwälder überführt. Das macht den Wald widerstandsfähiger gegen Trockenheit, Sturm und Schädlinge.',
  ),
  ws.multi(
    'massnahmen',
    'Welche Maßnahmen helfen dem Wald? Wähle alle richtigen.',
    [
      'Fichtenwälder zu Mischwald umbauen',
      'Totholz im Wald liegen lassen',
      'Nicht mehr Holz fällen als nachwächst',
    ],
    ['Große Flächen im Wald kahl schlagen', 'Müll im Wald vergraben oder liegen lassen'],
    'Mischwald, Totholz und nachhaltige Holznutzung stärken den Wald. Kahlschläge und Müll schaden Boden und Lebewesen.',
    'Schutz gelingt, wenn Wirtschaft, Naturschutz und Erholung zusammen betrachtet werden. Viele Forstbetriebe orientieren sich an Naturnähe.',
  ),
  ws.mc(
    'nachhaltig',
    'Was bedeutet nachhaltige Forstwirtschaft?',
    'Es wird nur so viel Holz genutzt, wie nachwächst',
    [
      'Der Wald wird gar nicht mehr genutzt oder betreten',
      'Es wird jedes Jahr mehr Holz gefällt als nachwächst',
      'Es werden nur Nadelbäume im ganzen Wald angepflanzt',
    ],
    'Nachhaltig heißt, dass auch künftige Generationen noch Holz ernten können. Der Wald behält dabei seinen Vorrat und seine Funktionen.',
    'Der Begriff Nachhaltigkeit stammt ursprünglich aus der sächsischen Forstwirtschaft. Er geht auf Hans Carl von Carlowitz zurück.',
  ),
  ws.mc(
    'fichte-anfaellig',
    'Warum leiden Fichtenreinbestände bei langer Trockenheit besonders stark?',
    'Sie haben flache Wurzeln und werden leicht vom Borkenkäfer befallen',
    [
      'Fichten haben tiefe Wurzeln und brauchen Grundwasser',
      'Fichten werfen ihr Laub ab und verlieren dadurch Wasser',
      'Der Borkenkäfer befällt nur kerngesunde, starke Bäume',
    ],
    'Fichten erreichen mit flachen Wurzeln tiefere Bodenschichten schlecht. Bei Trockenheit bilden sie weniger Harz und können sich gegen Borkenkäfer kaum wehren.',
    'In Sachsen wurden früher viele Fichtenforste außerhalb ihres natürlichen Verbreitungsgebietes angelegt. Nach heißen, trockenen Sommern zeigte sich ihre Schwäche.',
  ),
  ws.classify(
    'verhalten',
    'Wie verhält man sich im Wald richtig? Ordne zu.',
    ['Schützt den Wald', 'Schadet dem Wald'],
    [
      ['Auf den Wegen bleiben', 0],
      ['Im Sommer ein Feuer machen', 1],
      ['Abfall wieder mitnehmen', 0],
      ['Pflanzen ausreißen', 1],
      ['Hunde in der Brutzeit anleinen', 0],
      ['Zweige von jungen Bäumen abbrechen', 1],
    ],
    'Wege nutzen, Müll mitnehmen und Hunde anleinen schützen Pflanzen und Tiere. Feuer, Ausreißen und Abbrechen schaden dem Wald.',
    'Im Wald brüten und rasten viele Tiere. Schon kleine Störungen können Bruten gefährden und zu Waldbränden führen.',
  ),
  ws.curve(
    'holzvorrat-uebernutzung',
    'Der Holzvorrat eines Waldes ändert sich, wenn Holz geerntet wird und neues nachwächst. Entscheidend ist das Verhältnis von Entnahme und Zuwachs.',
    {
      question:
        'Zeichne, wie sich der Holzvorrat in 50 Jahren verändert, wenn jedes Jahr mehr Holz entnommen wird, als nachwächst. Der Anfangsvorrat beträgt in dieser Aufgabe 100 Einheiten.',
      xAxis: { min: 0, max: 50, step: 10, label: 'Zeit t in Jahren' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Holzvorrat (E)' },
      sample: cdSamplesFromFunction((t) => 100 - 1.2 * t, 0, 50, 26),
      features: [
        { type: 'startsAt', y: 100, tol: 14 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 50, minChange: 20 },
      ],
      solution: 'Eine fallende Kurve: Der Vorrat sinkt Jahr für Jahr.',
      explanation: 'Wird mehr entnommen als nachwächst, schrumpft der Vorrat. Das ist keine nachhaltige Nutzung.',
    },
  ),
  ws.classify(
    'waldarten',
    'Ist der Wald naturnah oder ein Forst mit nur einer Baumart? Ordne die Beschreibung zu.',
    ['Naturnaher Mischwald', 'Fichtenreinbestand'],
    [
      ['Viele Baumarten verschiedenen Alters', 0],
      ['Alle Bäume gleich alt und gleich hoch', 1],
      ['Viel Totholz und Höhlenbäume', 0],
      ['Schädlinge breiten sich besonders schnell aus', 1],
      ['Mehrere Schichten von Moos bis Krone', 0],
      ['Dichter Schatten und wenig Pflanzen am Boden', 1],
    ],
    'Mischwälder sind vielfältig gegliedert und bieten vielen Arten Lebensraum. Reinbestände sind einförmig und anfälliger.',
    'Wälder unterscheiden sich in ihrer Naturnähe stark. Das beeinflusst Artenvielfalt und Widerstandskraft.',
  ),
  ws.text(
    'tabelle',
    'In einem Waldgebiet haben Förster den Anteil deutlich geschädigter Bäume bestimmt (Werte in dieser Aufgabe gegeben): 2018: 18 %, 2020: 29 %. Um wie viele Prozentpunkte ist der Anteil gestiegen?',
    ['11', '11 Prozentpunkte', '11 %', '11%'],
    '11 Prozentpunkte',
    '29 % − 18 % = 11 Prozentpunkte. Der Anteil geschädigter Bäume hat zugenommen.',
    'Der Waldzustand wird mit Stichproben bewertet. Ein steigender Anteil deutlich geschädigter Bäume zeigt, dass die Gefährdung zunimmt.',
  ),
  ws.text(
    'monokultur',
    'Wie nennt man einen Wald oder Forst, in dem fast nur eine einzige Baumart wächst?',
    ['Monokultur', 'Reinbestand', 'Fichtenmonokultur', 'Forst'],
    'Monokultur',
    'In einer Monokultur wächst nur eine Baumart, zum Beispiel Fichte. Solche Wälder bieten wenig Lebensräume und sind anfällig.',
    'Naturnahe Wälder sind Mischwälder mit verschiedenen Baumarten und Altersstufen. Sie bieten mehr Tieren Lebensraum.',
  ),
  ws.cloze(
    'nachhaltig-luecke',
    'Ergänze den fehlenden Begriff.',
    'Wird mehr Holz gefällt, als im gleichen Zeitraum nachwächst, ist die Nutzung nicht ___.',
    [['nachhaltig']],
    'Nachhaltig ist die Nutzung nur, wenn der Wald dabei nicht schrumpft.',
    'Der Begriff stammt aus der Forstwirtschaft. Er beschreibt eine Nutzung, bei der die Natur auch für spätere Generationen leistungsfähig bleibt.',
  ),
  ws.cause(
    'bedeutung',
    'Welche Leistung erbringt der Wald dadurch? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Bäume nehmen Kohlenstoffdioxid auf', 'Der Wald bremst den Anstieg des Treibhausgases in der Luft'],
      ['Wurzeln durchziehen den Boden', 'Hänge rutschen seltener ab'],
      ['Blätter verdunsten Wasser', 'Die Luft wird gekühlt und feuchter'],
      ['Kronen fangen Regen ab', 'Das Wasser sickert langsam in den Boden ein'],
    ],
    ['Der Boden versauert stärker'],
    'Wälder binden Kohlenstoff, halten den Boden fest und regeln den Wasserhaushalt. Davon profitieren auch Menschen, die nicht im Wald leben.',
    'Wälder sind Klimaschützer und Wasserspeicher. Sie bieten außerdem Lebensraum für die meisten Landlebewesen Mitteleuropas.',
  ),
)

// ═══ LB5 Zellen im Vergleich ════════════════════════════════════════════════

const ze = bank('zellen', 'Wikipedia: Zelle (Biologie)', 'https://de.wikipedia.org/wiki/Zelle_(Biologie)')

const ZELLEN = gen(
  ze.img(
    'bild-pflanze-1',
    'Beschrifte die Pflanzenzelle: Welcher Zellbestandteil gehört zu welcher Nummer?',
    PLANT_CELL_ASSET,
    ['zellkern', 'zellwand', 'vakuole', 'chloroplast'],
    ['Zellplasma'],
    'Der Zellkern liegt im Zellplasma, die Zellwand bildet die äußere Begrenzung. Chloroplasten sind grün, die große Vakuole füllt viel Raum aus.',
    'Pflanzenzellen sind meist eckig und von einer festen Hülle umgeben. Im Inneren liegen die Zellbestandteile im flüssigen Zellplasma.',
  ),
  ze.img(
    'bild-pflanze-2',
    'Beschrifte die Pflanzenzelle: Ordne die Bezeichnungen den Nummern zu.',
    PLANT_CELL_ASSET,
    ['zellplasma', 'zellmembran', 'mitochondrium', 'zellwand'],
    ['Zellkern'],
    'Das Zellplasma füllt die Zelle, die Zellmembran liegt innen an der Zellwand an. Mitochondrien sind kleine Organellen im Plasma.',
    'Eine Pflanzenzelle ist von außen nach innen mehrfach umhüllt. Die Reihenfolge der Hüllen ist wichtig für den Stoffaustausch.',
  ),
  ze.img(
    'bild-tier',
    'Beschrifte die Tierzelle: Welcher Zellbestandteil gehört zu welcher Nummer?',
    ANIMAL_CELL_ASSET,
    ['zellplasma', 'zellkern', 'zellmembran', 'mitochondrium'],
    ['Zellwand', 'Chloroplast'],
    'Auch Tierzellen haben Zellkern, Zellplasma, Zellmembran und Mitochondrien. Zellwand und Chloroplasten fehlen ihnen.',
    'Tierzellen sind meist runder oder gestreckter als Pflanzenzellen. Ihre Form wird nicht durch eine feste Zellwand festgelegt.',
  ),
  ze.classify(
    'pflanze-oder-beide',
    'Kommt der Zellbestandteil nur in Pflanzenzellen vor oder in Pflanzen- und Tierzellen? Ordne zu.',
    ['Nur in Pflanzenzellen', 'In Pflanzen- und Tierzellen'],
    [
      ['Zellwand', 0],
      ['Zellkern', 1],
      ['Chloroplast', 0],
      ['Mitochondrium', 1],
      ['Große Zellsaftvakuole', 0],
      ['Zellmembran', 1],
    ],
    'Zellwand, Chloroplasten und die große Vakuole findet man nur bei Pflanzen. Kern, Mitochondrien und Membran haben alle Zellen.',
    'Die Gemeinsamkeiten von Tier- und Pflanzenzelle zeigen, dass beide Lebewesen verwandt sind. Die Unterschiede hängen mit Ernährung und Stützfunktion zusammen.',
  ),
  ze.match(
    'aufgaben',
    'Welcher Zellbestandteil erfüllt welche Aufgabe? Eine Aufgabe bleibt übrig.',
    ['Zellkern', 'Mitochondrium', 'Chloroplast', 'Zellwand'],
    [
      'Steuert die Zelle und enthält die Erbinformation',
      'Setzt Energie aus Nährstoffen frei',
      'Bildet mit Licht Traubenzucker',
      'Gibt der Pflanzenzelle Halt und Form',
    ],
    'Speichert Fett für den Winter',
    'Jeder Zellbestandteil hat eine eigene Aufgabe. Die Zelle funktioniert nur, wenn alle Teile zusammenarbeiten.',
    'Die Zellbestandteile nennt man Zellorganellen. Sie sind wie Organe der Zelle, jedes hat seine Aufgabe.',
  ),
  ze.cause(
    'bau-funktion',
    'Warum hat die Pflanzenzelle diesen Bestandteil? Ordne die Folge zu. Eine Folge bleibt übrig.',
    [
      ['Zellwand aus festem Material', 'Die Zelle behält ihre Form'],
      ['Große Zellsaftvakuole', 'Die Zelle ist prall mit Wasser gefüllt und stabil'],
      ['Chloroplasten in Blattzellen', 'Licht kann zur Zuckerbildung genutzt werden'],
      ['Zellmembran', 'Der Stoffaustausch mit der Umgebung wird geregelt'],
    ],
    ['Die Zelle kann sich fortbewegen'],
    'Wand und Vakuole geben der Zelle Stabilität, Chloroplasten ermöglichen die Zuckerbildung. Die Membran lässt nur bestimmte Stoffe durch.',
    'Der Bau der Zellbestandteile passt zu ihren Aufgaben. Das ist ein Grundprinzip in der Biologie: Struktur und Funktion gehören zusammen.',
  ),
  ze.mc(
    'tier-chloroplast',
    'Warum besitzen Tierzellen keine Chloroplasten?',
    'Tiere betreiben keine Fotosynthese, sondern fressen',
    [
      'Tiere nehmen niemals irgendwelche Nährstoffe auf',
      'Chloroplasten würden die Zellmembran zerstören',
      'Tiere leben ausschließlich im Dunkeln',
    ],
    'Chloroplasten braucht man nur, wenn Licht zur Herstellung von Zucker genutzt wird. Tiere fressen dagegen andere Lebewesen.',
    'Zellen sind je nach Aufgabe unterschiedlich ausgestattet. Pflanzen und Tiere unterscheiden sich in mehreren Zellbestandteilen.',
  ),
  ze.multi(
    'tierzelle-aussagen',
    'Welche Aussagen über die Tierzelle sind richtig? Wähle alle richtigen.',
    [
      'Sie ist von einer Zellmembran umgeben',
      'Der Zellkern enthält die Erbinformation',
      'Sie besitzt Mitochondrien',
    ],
    ['Sie besitzt eine Zellwand', 'Sie enthält Chloroplasten'],
    'Tierzellen haben Membran, Kern und Mitochondrien. Eine feste Wand und Chloroplasten besitzen sie nicht.',
    'Tierische Zellen sind kleine, sehr verschieden geformte Einheiten. Es gibt Tierzellen vieler Typen, etwa Muskel-, Nerven- und Blutzellen.',
  ),
  ze.sort(
    'zelle-aussen-innen',
    'Ordne die Teile einer Pflanzenzelle von außen nach innen (äußerster Teil zuerst).',
    ['Zellwand', 'Zellmembran', 'Zellplasma', 'Zellkern'],
    'Die Zellwand umgibt die Zelle von außen, innen folgt die Zellmembran. Im Zellplasma liegt der Zellkern.',
    'Pflanzenzellen sind in mehreren Schichten aufgebaut. Der Kern ist das Zentrum der Steuerung.',
  ),
  ze.sort(
    'organisationsstufen',
    'Ordne die Organisationsstufen eines Lebewesens vom Kleinsten zum Größten.',
    ['Zelle', 'Gewebe', 'Organ', 'Organsystem', 'Organismus'],
    'Gleichartige Zellen bilden ein Gewebe, mehrere Gewebe ein Organ. Organe arbeiten in Organsystemen und bilden zusammen den Organismus.',
    'Vielzellige Lebewesen sind in Stufen aufgebaut. Die Zelle ist die kleinste Einheit, die alle Kennzeichen des Lebens zeigt.',
  ),
  ze.classify(
    'zellbeispiele',
    'Stammt die Zelle von einer Pflanze oder von einem Tier? Ordne zu.',
    ['Pflanzliche Zelle', 'Tierische Zelle'],
    [
      ['Zelle aus der Zwiebelhaut', 0],
      ['Zelle der Mundschleimhaut', 1],
      ['Zelle aus dem Blatt der Wasserpest', 0],
      ['Muskelzelle', 1],
      ['Zelle aus der Kartoffelknolle', 0],
      ['Nervenzelle', 1],
    ],
    'Zwiebel, Wasserpest und Kartoffel sind Pflanzen. Mundschleimhaut, Muskel und Nerv gehören zu Tieren, also auch zum Menschen.',
    'Alle Gewebe von Pflanzen und Tieren bestehen aus Zellen. Die Zellen sind je nach Aufgabe unterschiedlich gebaut.',
  ),
  ze.text(
    'zellplasma',
    'Wie heißt die gallertartige Flüssigkeit im Inneren einer Zelle, in der Zellkern und Organellen liegen?',
    ['Zellplasma', 'Cytoplasma', 'Zytoplasma', 'Plasma'],
    'Zellplasma',
    'Das Zellplasma füllt die Zelle zwischen Membran und Organellen aus. In ihm laufen viele chemische Vorgänge ab.',
    'Das Innere der Zelle besteht aus Wasser mit gelösten Stoffen. Die Organellen sind darin eingebettet.',
  ),
  ze.match(
    'zelltypen',
    'Welche Zelle erfüllt welche Aufgabe im Körper? Eine Aufgabe bleibt übrig.',
    ['Muskelzelle', 'Nervenzelle', 'Rote Blutzelle', 'Schließzelle eines Blattes'],
    [
      'Zieht sich zusammen und bewegt Körperteile',
      'Leitet Signale durch den Körper weiter',
      'Transportiert Sauerstoff im Blut',
      'Öffnet und verschließt die Spaltöffnung',
    ],
    'Bildet Zucker im Dunkeln',
    'Die Zellen eines Lebewesens sind auf unterschiedliche Aufgaben spezialisiert. Ihr Bau passt jeweils zu ihrer Aufgabe.',
    'Vielzeller bestehen nicht aus lauter gleichen Zellen. Man spricht von Arbeitsteilung zwischen verschiedenen Zelltypen.',
  ),
  ze.cause(
    'turgor',
    'Was geschieht in der Pflanze? Ordne die Folge zu. Eine Folge bleibt übrig.',
    [
      ['Die Vakuolen der Blattzellen sind prall mit Wasser gefüllt', 'Das Blatt ist straff und fest'],
      ['Die Pflanze wird lange nicht gegossen', 'Die Vakuolen verlieren Wasser und die Pflanze welkt'],
      ['Eine welke Pflanze wird kräftig gegossen', 'Die Zellen füllen sich wieder und die Blätter richten sich auf'],
      ['Die feste Zellwand umgibt die Zelle', 'Die Zelle platzt auch bei viel Wasser nicht'],
    ],
    ['Die Zellkerne verschwinden'],
    'Der Wasserdruck in den Vakuolen drückt die Zellmembran gegen die feste Zellwand. Fehlt das Wasser, lässt dieser Druck nach und das Gewebe erschlafft.',
    'Pflanzen haben kein Skelett. Ihre Festigkeit hängt auch davon ab, wie viel Wasser in ihren Zellen steckt.',
  ),
  ze.text(
    'vakuole-begriff',
    'Wie heißt der große, mit Zellsaft gefüllte Raum in einer ausgewachsenen Pflanzenzelle?',
    ['Vakuole', 'Zellsaftvakuole', 'Zellsaftraum', 'große Vakuole'],
    'Vakuole',
    'Die Vakuole speichert Wasser und gelöste Stoffe wie Zucker oder Farbstoffe. Sie kann den größten Teil der Zelle einnehmen.',
    'In jungen Zellen gibt es viele kleine solcher Räume, die später zu einem großen verschmelzen. Sie sind von einer eigenen Hülle umgeben.',
  ),
  ze.classify(
    'organisationsstufe-beispiel',
    'Auf welcher Organisationsstufe steht das Beispiel? Ordne zu.',
    ['Zelle', 'Gewebe', 'Organ', 'Organismus'],
    [
      ['Nervenzelle', 0],
      ['Muskelgewebe', 1],
      ['Herz', 2],
      ['Katze', 3],
      ['Magen', 2],
      ['Knochengewebe', 1],
    ],
    'Eine einzelne Nervenzelle ist die kleinste Einheit. Muskel- und Knochengewebe sind Verbände gleichartiger Zellen, Herz und Magen bestehen aus mehreren Geweben.',
    'Auf jeder Stufe entsteht etwas, das die Stufe darunter allein nicht leisten kann. So arbeiten viele Teile zu einem Ganzen zusammen.',
  ),
  ze.cloze(
    'kern-mito',
    'Ergänze die fehlenden Begriffe.',
    'Der ___ steuert die Zelle. In den ___ wird Energie für die Zelle bereitgestellt.',
    [['Zellkern', 'Kern'], ['Mitochondrien', 'Mitochondrium']],
    'Der Zellkern enthält die Erbinformation und steuert die Zelle. Mitochondrien stellen Energie bereit.',
    'In jedem Lebewesen müssen Bau, Wachstum und Energieversorgung der Zellen geregelt werden. Dazu dienen spezielle Zellbestandteile.',
  ),
)

// ═══ LB5 Mikroskop und Zellorganellen ═══════════════════════════════════════

const mi = bank('mikroskop', 'Wikipedia: Lichtmikroskop', 'https://de.wikipedia.org/wiki/Lichtmikroskop')

const MIKROSKOP = gen(
  mi.img(
    'bild-1',
    'Beschrifte das Lichtmikroskop. Ziehe die Bezeichnungen in die Felder; die Linien zeigen auf die Teile.',
    MICROSCOPE_ASSET,
    ['okular', 'tubus', 'objektiv', 'objekttisch', 'spiegel'],
    ['Deckglas'],
    'Durch das Okular schaut man, darunter liegt der Tubus mit dem Objektiv. Auf dem Objekttisch liegt das Präparat, darunter lenkt ein Spiegel Licht hindurch.',
    'Ein Lichtmikroskop vergrößert Objekte mit Linsen. Das Licht muss das Präparat durchdringen, deshalb ist es von unten beleuchtet.',
  ),
  mi.img(
    'bild-2',
    'Beschrifte weitere Teile des Lichtmikroskops. Ziehe die Bezeichnungen in die Felder.',
    MICROSCOPE_ASSET,
    ['revolver', 'grobtrieb', 'stativ', 'fuss'],
    ['Objektträger'],
    'Der Revolver trägt mehrere Objektive, der Grobtrieb bewegt den Tubus oder Tisch, das Stativ trägt alle Teile und der Fuß sorgt für festen Stand.',
    'Mikroskope sind empfindliche Geräte. Man trägt sie immer mit beiden Händen, eine Hand am Stativ und die andere unter dem Fuß.',
  ),
  mi.sort(
    'bedienung',
    'Ordne die Schritte beim Mikroskopieren (erster Schritt zuerst).',
    [
      'Das Objektiv mit der kleinsten Vergrößerung einschwenken',
      'Das Präparat auf den Objekttisch legen und festklemmen',
      'Das Objektiv von der Seite aus nah an das Präparat heranfahren',
      'Durch das Okular schauen und mit dem Grobtrieb scharf stellen',
      'Mit dem Feintrieb das Bild nachstellen',
    ],
    'Man beginnt mit der kleinsten Vergrößerung und fährt das Objektiv von der Seite heran, damit es das Präparat nicht berührt. Erst danach stellt man scharf.',
    'Mikroskope sind empfindliche Geräte, ein falscher Handgriff kann Linse oder Präparat beschädigen. Deshalb arbeitet man in einer festen Reihenfolge.',
  ),
  mi.text(
    'vergroesserung-1',
    'Das Okular vergrößert 10-fach, das Objektiv 40-fach. Wie groß ist die Gesamtvergrößerung? (Zahl eingeben)',
    ['400', '400fach', '400-fach', '400x', '400 fach'],
    '400-fach',
    '10 · 40 = 400. Die Vergrößerungen von Okular und Objektiv werden multipliziert.',
    'Auf Okular und Objektiv sind Vergrößerungszahlen eingraviert, zum Beispiel 10x. Die Gesamtvergrößerung ergibt sich aus beiden Linsen.',
  ),
  mi.text(
    'vergroesserung-2',
    'Ein Mikroskop soll das Präparat 200-fach vergrößern. Das Okular vergrößert 10-fach. Wie stark muss das Objektiv vergrößern? (Zahl eingeben)',
    ['20', '20fach', '20-fach', '20x', '20 fach'],
    '20-fach',
    '200 : 10 = 20. Das Objektiv muss 20-fach vergrößern.',
    'Okular und Objektiv sind zwei Linsensysteme, die nacheinander vergrößern. Man wählt am Revolver das passende Objektiv aus.',
  ),
  mi.text(
    'zellgroesse',
    'Eine Zelle erscheint im Mikroskop bei 400-facher Vergrößerung 2 mm lang. Wie lang ist die Zelle in Wirklichkeit in Mikrometern? (1 mm = 1000 µm; Zahl eingeben)',
    ['5', '5 µm', '5µm', '5 Mikrometer', '5 um'],
    '5 µm',
    '2 mm : 400 = 0,005 mm. Das sind 5 µm.',
    'Zellen sind sehr klein. Ihre Größe gibt man meist in Mikrometern an; ein Mikrometer ist ein Tausendstel Millimeter.',
  ),
  mi.text(
    'sehfeld',
    'Bei 100-facher Vergrößerung hat das Sehfeld in dieser Aufgabe 1,8 mm Durchmesser. Bei 400-facher Vergrößerung ist der sichtbare Ausschnitt viermal kleiner. Wie groß ist das Sehfeld dann in mm?',
    ['0,45', '0.45', '0,45 mm', '0.45 mm'],
    '0,45 mm',
    '1,8 mm : 4 = 0,45 mm. Je stärker die Vergrößerung, desto kleiner der sichtbare Ausschnitt.',
    'Bei starker Vergrößerung sieht man weniger vom Präparat, dafür genauer. Deshalb sucht man ein Objekt zuerst mit schwacher Vergrößerung.',
  ),
  mi.match(
    'teile-aufgabe',
    'Welcher Teil des Mikroskops hat welche Aufgabe? Eine Aufgabe bleibt übrig.',
    ['Okular', 'Objektiv', 'Spiegel', 'Feintrieb'],
    [
      'Hier schaut man hinein, die Linse vergrößert nochmals',
      'Liegt nahe am Präparat und erzeugt das erste vergrößerte Bild',
      'Lenkt Licht durch das Präparat',
      'Stellt das Bild genau scharf',
    ],
    'Trägt alle Teile des Mikroskops',
    'Jeder Teil hat eine feste Aufgabe. Okular und Objektiv sind die beiden Linsen, die zusammen die Vergrößerung ergeben.',
    'Mikroskope bestehen aus optischen Teilen und mechanischen Teilen. Die optischen Teile erzeugen das Bild, die mechanischen halten und bewegen es.',
  ),
  mi.classify(
    'praeparat',
    'Ist das Material gleich zum Mikroskopieren geeignet oder muss man es erst dünn schneiden? Ordne zu.',
    ['Gleich geeignet (dünn, durchsichtig)', 'Erst dünn schneiden oder abstreifen'],
    [
      ['Zwiebelhäutchen', 0],
      ['Stück einer Kartoffelknolle', 1],
      ['Blättchen der Wasserpest', 0],
      ['Ein Stück Holz', 1],
      ['Abstrich der Mundschleimhaut', 0],
      ['Ein ganzer Regenwurm', 1],
    ],
    'Dünne, durchsichtige Gewebe lassen genug Licht durch. Dicke Stücke müssen erst in dünne Scheiben geschnitten werden.',
    'Für das Mikroskopieren bereitet man Material meist vor. Wie man es vorbereitet, hängt von seiner Dicke und Beschaffenheit ab.',
  ),
  mi.sort(
    'zwiebel-praeparat',
    'Ordne die Schritte beim Herstellen eines Zwiebelhaut-Präparats (erster Schritt zuerst).',
    [
      'Einen Tropfen Wasser auf den Objektträger geben',
      'Ein Zwiebelhäutchen abziehen und in den Tropfen legen',
      'Das Deckglas schräg ansetzen und langsam absenken',
      'Überstehendes Wasser mit Filterpapier abtupfen',
    ],
    'Das Häutchen muss im Wasser liegen, bevor das Deckglas aufgesetzt wird. Schräges Absenken verhindert Luftblasen.',
    'Ein Frischpräparat wird kurz vor dem Mikroskopieren hergestellt. Dabei arbeitet man mit Pinzette, Pipette und Filterpapier.',
  ),
  mi.cause(
    'fehler',
    'Was kann die Ursache für das Problem sein? Ordne zu. Eine Ursache bleibt übrig.',
    [
      ['Das Bild bleibt völlig dunkel', 'Die Lichtquelle ist aus oder der Spiegel zeigt nicht zum Licht'],
      ['Im Bild sind viele Luftblasen', 'Das Deckglas wurde nicht schräg aufgesetzt'],
      ['Das Objektiv berührt das Präparat', 'Das Objektiv wurde zu schnell abgesenkt'],
      ['Das Bild ist bei 400-facher Vergrößerung unscharf', 'Es wurde nicht mit dem Feintrieb nachgestellt'],
    ],
    ['Das Okular ist zu groß'],
    'Meist sind Beleuchtung, Deckglas oder Fokussierung die Ursache. Mit der richtigen Technik lassen sich die Probleme vermeiden.',
    'Mikroskopieren erfordert Übung. Wer systematisch vorgeht, findet Fehler schnell.',
  ),
  mi.mc(
    'duenn',
    'Warum muss ein Präparat im Durchlichtmikroskop sehr dünn sein?',
    'Das Licht muss durch das Präparat hindurchtreten können',
    [
      'Dicke Präparate sind zu schwer für den Objekttisch',
      'Dünne Präparate vergrößern sich von selbst',
      'Das Okular kann nur dünne Objekte sehen',
    ],
    'Dicke Präparate lassen kaum Licht durch, das Bild bleibt dunkel. Nur dünne Schichten zeigen Einzelheiten.',
    'Im Biologieunterricht benutzt man meist ein Durchlichtmikroskop. Zellen sind darin als winzige, durchscheinende Einheiten sichtbar.',
  ),
  mi.classify(
    'sichtbar',
    'Womit kann man das Objekt sehen? Ordne zu.',
    ['Mit bloßem Auge', 'Nur mit dem Lichtmikroskop', 'Nur mit dem Elektronenmikroskop'],
    [
      ['Ameise', 0],
      ['Zwiebelzelle', 1],
      ['Ribosom', 2],
      ['Menschenhaar', 0],
      ['Chloroplast', 1],
      ['Virus', 2],
    ],
    'Ameise und Haar sieht man mit bloßem Auge, Zellen und Chloroplasten mit dem Lichtmikroskop. Viren und Ribosomen zeigt nur das Elektronenmikroskop.',
    'Die Größe eines Objekts bestimmt, welches Gerät man braucht. Je kleiner das Objekt, desto stärker muss die Vergrößerung sein.',
  ),
  mi.multi(
    'regeln',
    'Welche Regeln gelten beim Arbeiten mit dem Mikroskop? Wähle alle richtigen.',
    [
      'Mit der kleinsten Vergrößerung beginnen',
      'Das Mikroskop mit beiden Händen tragen',
      'Die Linsen nicht mit den Fingern berühren',
    ],
    ['Gleich mit dem stärksten Objektiv beginnen', 'Bei 400-facher Vergrößerung mit dem Grobtrieb scharf stellen'],
    'Mit der kleinsten Vergrößerung findet man das Objekt am leichtesten. Fingerabdrücke verschmutzen die Linsen und Grobtrieb bei starker Vergrößerung kann das Präparat zerstören.',
    'Mikroskope sind wertvolle, empfindliche Geräte. Sorgfältiger Umgang schützt Linsen und Präparate.',
  ),
  mi.mic(
    'widget-teile',
    'Das Lichtmikroskop besteht aus optischen Teilen, die das Bild erzeugen, und mechanischen Teilen, die halten und bewegen. Beide Gruppen arbeiten zusammen.',
    {
      question: 'Beschrifte die nummerierten Teile des Lichtmikroskops.',
      parts: ['okular', 'tubus', 'revolver', 'objektiv', 'tisch', 'grobtrieb'],
      extraNames: ['Kondensor'],
      solution: 'Okular, Tubus, Objektivrevolver, Objektiv, Objekttisch, Grobtrieb',
      explanation: 'Oben sitzt das Okular, der Revolver trägt die Objektive, das Präparat liegt auf dem Objekttisch. Der Grobtrieb stellt grob scharf.',
    },
  ),
  mi.mic(
    'widget-einstellen',
    'Mikroskope haben mehrere Objektive mit verschiedener Vergrößerung. Man wählt sie durch Drehen des Revolvers.',
    {
      question: 'Stelle eine 100-fache Gesamtvergrößerung ein.',
      mode: 'magnify',
      target: 100,
      solution: 'Okular 10x mit Objektiv 10x',
      explanation: 'Gesamtvergrößerung = Okular mal Objektiv, also 10 · 10 = 100.',
    },
  ),
  mi.mic(
    'widget-berechnen',
    'Auf Okular und Objektiv ist die jeweilige Vergrößerung eingraviert. Aus beiden Angaben ergibt sich, wie stark das Bild insgesamt vergrößert wird.',
    {
      question: 'Wie stark vergrößert dieses Mikroskop insgesamt?',
      mode: 'magnify',
      ask: 'compute',
      eyepiece: 10,
      objective: 4,
      solution: '40-fach',
      explanation: '10 · 4 = 40.',
    },
  ),
  mi.mic(
    'widget-scharf-zwiebel',
    'Beim Scharfstellen nähert man sich dem Präparat zuerst mit dem Grobtrieb. Bei starker Vergrößerung ist der scharfe Bereich sehr schmal.',
    {
      question: 'Stelle das Zwiebelhaut-Präparat bei 40-facher Objektivvergrößerung scharf.',
      mode: 'focus',
      specimen: 'zwiebel',
      objective: 40,
      focusAt: 52,
      solution: 'Grobtrieb 50, Feintrieb +2',
      explanation: 'Bei starker Vergrößerung trifft man den scharfen Bereich nur mit dem Feintrieb.',
    },
  ),
  mi.mic(
    'widget-scharf-elodea',
    'Wasserpest-Blättchen sind dünn und durchsichtig, daher gut zu mikroskopieren. Das Scharfstellen erfordert etwas Übung.',
    {
      question: 'Stelle das Blättchen der Wasserpest bei 10-facher Objektivvergrößerung scharf.',
      mode: 'focus',
      specimen: 'elodea',
      objective: 10,
      focusAt: 65,
      solution: 'Grobtrieb 65 (ggf. Feintrieb nachstellen)',
      explanation: 'Mit dem Grobtrieb nähert man sich dem scharfen Bereich, dann stellt man fein nach.',
    },
  ),
  mi.text(
    'deckglas',
    'Wie heißt die dünne Glasplatte, mit der man ein Frischpräparat auf dem Objektträger abdeckt?',
    ['Deckglas', 'Deckgläschen'],
    'Deckglas',
    'Das Deckglas drückt das Präparat flach und schützt das Objektiv vor Wasser.',
    'Das Präparat liegt auf einer größeren Glasplatte. Eine zweite, sehr dünne Platte sorgt dafür, dass es flach liegt und nicht austrocknet.',
  ),
)

// ═══ LB5 Zelltheorie und Geschichte ═════════════════════════════════════════

const zt = bank('zelltheorie', 'Wikipedia: Zelltheorie', 'https://de.wikipedia.org/wiki/Zelltheorie')

const ZELLTHEORIE = gen(
  zt.match(
    'forscher',
    'Welcher Forscher gehört zu welcher Entdeckung? Eine Entdeckung bleibt übrig.',
    ['Robert Hooke', 'Antoni van Leeuwenhoek', 'Matthias Schleiden', 'Theodor Schwann'],
    [
      'Sah im Kork kleine Kammern und nannte sie Zellen',
      'Beobachtete mit selbst geschliffenen Linsen winzige Lebewesen im Wasser',
      'Erkannte, dass Pflanzen aus Zellen bestehen',
      'Erkannte, dass auch Tiere aus Zellen bestehen',
    ],
    'Entdeckte die Fotosynthese',
    'Hooke untersuchte im 17. Jahrhundert Kork, Leeuwenhoek sah Einzeller. Schleiden und Schwann dehnten die Beobachtung im 19. Jahrhundert auf Pflanzen und Tiere aus.',
    'Die Zelltheorie ist das Ergebnis der Arbeit vieler Forscher über zwei Jahrhunderte. Sie wurde erst durch Verbesserungen am Mikroskop möglich.',
  ),
  zt.sort(
    'zeitleiste',
    'Ordne die Entdeckungen zeitlich (früheste zuerst).',
    [
      'Hooke beschreibt Zellen im Kork',
      'Leeuwenhoek sieht Einzeller im Wassertropfen',
      'Schleiden: Pflanzen bestehen aus Zellen',
      'Schwann: Tiere bestehen aus Zellen',
      'Virchow: Zellen entstehen aus Zellen',
    ],
    'Hooke und Leeuwenhoek wirkten im 17. Jahrhundert, Schleiden, Schwann und Virchow im 19. Jahrhundert.',
    'Die Entdeckungen bauen aufeinander auf. Mit besseren Mikroskopen erkannten die Forscher immer mehr Einzelheiten.',
  ),
  zt.mc(
    'virchow',
    'Welcher Forscher erkannte, dass neue Zellen nur durch Teilung aus bereits vorhandenen Zellen entstehen?',
    'Rudolf Virchow',
    ['Robert Hooke', 'Matthias Schleiden', 'Antoni van Leeuwenhoek'],
    'Virchow fasste das Ergebnis in dem Satz zusammen, dass jede Zelle aus einer Zelle hervorgeht. Er arbeitete als Arzt und Forscher.',
    'Bis in das 19. Jahrhundert glaubten manche, dass Leben aus unbelebter Materie von selbst entstehen kann. Die Zelltheorie widerlegte das.',
  ),
  zt.mc(
    'mikroskop-noetig',
    'Warum konnten Zellen erst im 17. Jahrhundert entdeckt werden?',
    'Erst das Mikroskop machte so kleine Strukturen sichtbar',
    [
      'Vorher gab es keine Zellen in Lebewesen',
      'Zellen entstanden erst durch die Erfindung des Mikroskops',
      'Kork enthielt früher keine Zellen',
    ],
    'Zellen sind meist nur wenige Hundertstel Millimeter groß und mit bloßem Auge nicht zu erkennen. Linsensysteme machten sie erstmals sichtbar.',
    'Neue Geräte führen oft zu neuen Entdeckungen. Die Biologie entwickelte sich im 17. Jahrhundert stark weiter.',
  ),
  zt.multi(
    'zelltheorie-aussagen',
    'Welche Aussagen gehören zur Zelltheorie? Wähle alle richtigen.',
    [
      'Alle Lebewesen bestehen aus einer oder mehreren Zellen',
      'Die Zelle ist die kleinste lebende Einheit',
      'Zellen entstehen durch Teilung aus vorhandenen Zellen',
    ],
    ['Zellen entstehen von selbst aus Schleim', 'Nur Pflanzen bestehen aus Zellen'],
    'Die drei Kernaussagen der Zelltheorie betreffen Aufbau, Bedeutung und Entstehung der Zellen. Spontane Entstehung wurde widerlegt.',
    'Die Zelltheorie gehört zu den wichtigsten Grundlagen der Biologie. Sie gilt für alle Pflanzen, Tiere, Pilze und Bakterien.',
  ),
  zt.classify(
    'einzeller-vielzeller',
    'Ist das Lebewesen ein Einzeller oder ein Vielzeller? Ordne zu.',
    ['Einzeller', 'Vielzeller'],
    [
      ['Pantoffeltierchen', 0],
      ['Eiche', 1],
      ['Amöbe', 0],
      ['Regenwurm', 1],
      ['Hefezelle', 0],
      ['Mensch', 1],
    ],
    'Pantoffeltierchen, Amöbe und Hefe bestehen nur aus einer Zelle. Eiche, Regenwurm und Mensch sind aus vielen Zellen aufgebaut.',
    'Leeuwenhoek entdeckte als einer der Ersten sehr kleine Lebewesen im Wasser. Sie sind Lebewesen, obwohl sie winzig sind.',
  ),
  zt.sort(
    'zellteilung',
    'Ordne die Schritte der Zellteilung einer Tierzelle (erster Schritt zuerst).',
    [
      'Die Erbinformation wird verdoppelt',
      'Der Zellkern teilt sich in zwei Kerne',
      'Das Zellplasma wird in der Mitte eingeschnürt',
      'Zwei Tochterzellen sind entstanden',
    ],
    'Vor der Teilung wird die Erbinformation kopiert. Dann teilt sich der Kern und zuletzt die ganze Zelle.',
    'Durch Zellteilung wachsen Lebewesen und ersetzen alte Zellen. Dabei erhalten beide neuen Zellen dieselbe Erbinformation.',
  ),
  zt.text(
    'teilung-rechnung',
    'Eine Zelle teilt sich in dieser Aufgabe alle 20 Minuten in zwei Zellen. Wie viele Zellen sind nach 2 Stunden aus einer Zelle entstanden?',
    ['64'],
    '64 Zellen',
    '2 Stunden sind 6 Zeiträume von 20 Minuten. Die Zahl verdoppelt sich sechsmal: 2 · 2 · 2 · 2 · 2 · 2 = 64.',
    'Zellen vermehren sich durch Teilung. Einzeller wie Bakterien können sich unter günstigen Bedingungen sehr schnell teilen.',
  ),
  zt.curve(
    'teilung-rechnung~kurve',
    'Bakterien und andere Einzeller vermehren sich durch Zellteilung. Wie schnell sich die Zahl der Zellen ändert, hängt von der Teilungszeit ab.',
    {
      question:
        'Eine Zelle teilt sich in dieser Aufgabe alle 20 Minuten in zwei Zellen. Zeichne die Zellzahl in 2 Stunden (bei 0 min gibt es 1 Zelle).',
      xAxis: { min: 0, max: 120, step: 20, label: 'Zeit t in min' },
      yAxis: { min: 0, max: 70, step: 10, label: 'Anzahl der Zellen' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => 2 ** (t / 20), 0, 120, 61) },
      tolerance: { abs: 8 },
      features: [{ type: 'startsAt', y: 1, tol: 8 }],
      solution: 'Eine immer steiler werdende Kurve von 1 Zelle auf 64 Zellen.',
      explanation: 'Die Zellzahl verdoppelt sich alle 20 Minuten. Die Kurve steigt deshalb zuerst flach und dann immer steiler an.',
    },
  ),
  zt.mc(
    'brown',
    'Der Botaniker Robert Brown beschrieb 1831 einen wichtigen Bestandteil der Zelle. Um welchen handelt es sich?',
    'Den Zellkern',
    ['Die Zellwand', 'Die Mitochondrien', 'Den Chloroplasten'],
    'Brown entdeckte bei der Untersuchung von Orchideen den Zellkern und gab ihm seinen Namen. Ohne Zellkern kann eine Zelle auf Dauer nicht arbeiten.',
    'Mit besseren Mikroskopen erkannte man im 19. Jahrhundert immer mehr Zellbestandteile. Brown war einer der ersten Forscher, die diese Strukturen beschrieben.',
  ),
  zt.text(
    'tochterzelle',
    'Wie nennt man die beiden neuen Zellen, die bei einer Zellteilung aus einer Mutterzelle entstehen?',
    ['Tochterzellen', 'Tochterzelle'],
    'Tochterzellen',
    'Aus einer Mutterzelle entstehen zwei Tochterzellen. Beide besitzen dieselbe Erbinformation.',
    'Zellteilung ist die Grundlage für Wachstum und Erneuerung. Bei Einzellern führt sie zur Vermehrung.',
  ),
  zt.text(
    'urzeugung',
    'Früher glaubte man, dass Maden von selbst aus faulendem Fleisch entstehen. Wie nennt man diese widerlegte Vorstellung?',
    ['Urzeugung', 'Spontanzeugung', 'Generatio spontanea', 'Spontane Zeugung'],
    'Urzeugung (Spontanzeugung)',
    'Die Vorstellung hielt sich über viele Jahrhunderte. Erst genaue Versuche zeigten, dass Lebewesen nur aus anderen Lebewesen hervorgehen.',
    'Der Italiener Francesco Redi prüfte diese Annahme im 17. Jahrhundert mit Versuchsgläsern. Sein Vorgehen gilt als frühes Beispiel für ein Experiment mit Kontrolle.',
  ),
  zt.cause(
    'redi-versuch',
    'Redi stellte Gläser mit Fleisch auf, manche offen, manche mit Gaze verschlossen. Welche Folge hat die Bedingung? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Das Glas ist offen', 'Fliegen legen Eier auf das Fleisch und Maden schlüpfen'],
      ['Das Glas ist mit Gaze verschlossen', 'Keine Fliegen erreichen das Fleisch und es entstehen keine Maden'],
      ['Beide Gläser enthalten dasselbe Fleisch', 'Nur der Zugang der Fliegen unterscheidet die Gläser'],
      ['Maden erscheinen nur im offenen Glas', 'Maden entstehen aus Fliegeneiern und nicht von selbst'],
    ],
    ['Das Fleisch im Gaze-Glas wird zu Maden'],
    'Der einzige Unterschied zwischen den Gläsern war der Zugang für Fliegen. Daraus folgt, dass Maden aus Eiern von Fliegen entstehen.',
    'Gute Versuche verändern immer nur eine Bedingung. Nur dann kann man die Ursache für ein Ergebnis eindeutig erkennen.',
  ),
  zt.classify(
    'jahrhundert',
    'In welchem Jahrhundert fand das Ereignis statt? Ordne zu.',
    ['17. Jahrhundert', '19. Jahrhundert'],
    [
      ['Hooke beschreibt Kammern im Kork', 0],
      ['Leeuwenhoek beobachtet Bakterien', 0],
      ['Brown benennt den Zellkern', 1],
      ['Schwann: Auch Tiere bestehen aus Zellen', 1],
      ['Hooke baut ein Mikroskop mit mehreren Linsen', 0],
      ['Virchow: Zellen entstehen aus Zellen', 1],
    ],
    'Hooke und Leeuwenhoek arbeiteten im 17. Jahrhundert mit frühen Mikroskopen. Brown, Schwann und Virchow forschten im 19. Jahrhundert.',
    'Die Mikroskope wurden im Lauf der Jahrhunderte immer besser. Das erlaubte immer genauere Beobachtungen.',
  ),
  zt.text(
    'teilung-start5',
    'In dieser Aufgabe beginnen 5 Bakterien. Jede Zelle teilt sich jede Stunde in zwei Zellen. Wie viele Bakterien sind es nach 3 Stunden?',
    ['40'],
    '40 Bakterien',
    'Nach jeder Stunde verdoppelt sich die Zahl: 5, 10, 20, 40. Man kann auch rechnen: 5 · 2 · 2 · 2 = 40.',
    'Die Zahl der Zellen wächst bei gleichbleibender Teilungszeit immer schneller. Bakterien teilen sich bei guten Bedingungen besonders rasch.',
  ),
  zt.match(
    'begriffe',
    'Welche Erklärung passt zu welchem Begriff? Eine Erklärung bleibt übrig.',
    ['Einzeller', 'Vielzeller', 'Gewebe', 'Tochterzelle'],
    [
      'Lebewesen aus einer einzigen Zelle',
      'Lebewesen aus sehr vielen Zellen',
      'Verband gleichartiger Zellen mit gleicher Aufgabe',
      'Zelle, die bei der Teilung aus einer Mutterzelle entsteht',
    ],
    'Zellbestandteil, der Energie aus Zucker freisetzt',
    'Die Fachbegriffe beschreiben den Aufbau und die Vermehrung von Lebewesen. Sie sind Grundlage für das Verständnis der Zelltheorie.',
    'Zellen sind je nach Lebewesen unterschiedlich organisiert. Vielzeller haben Zellen mit verschiedenen Aufgaben.',
  ),
  zt.cause(
    'entdeckung-bedeutung',
    'Welche Bedeutung hatte die Entdeckung? Ordne zu. Eine Bedeutung bleibt übrig.',
    [
      ['Hooke betrachtete Kork mit dem Mikroskop', 'Der Begriff Zelle entstand'],
      ['Leeuwenhoek schliff eigene Linsen', 'Kleinstlebewesen im Wasser wurden erstmals gesehen'],
      ['Schleiden und Schwann verglichen Pflanzen und Tiere', 'Alle Lebewesen bestehen aus Zellen'],
      ['Virchow untersuchte die Zellteilung', 'Zellen entstehen aus bereits vorhandenen Zellen'],
    ],
    ['Es wurde die Fotosynthese erklärt'],
    'Jede Entdeckung baute auf der vorherigen auf. Zusammen führten sie zur Zelltheorie.',
    'Wissenschaft ist ein Gemeinschaftswerk. Neue Beobachtungen erweitern bekannte Theorien.',
  ),
)

// ═══ LB5 Mitochondrien und Chloroplasten ═══════════════════════════════════

const oe = bank('organellen', 'Wikipedia: Zellorganell', 'https://de.wikipedia.org/wiki/Zellorganell')

const ORGANELLEN = gen(
  oe.classify(
    'autotroph',
    'Ernährt sich das Lebewesen autotroph oder heterotroph? Ordne zu.',
    ['Autotroph (baut selbst Nährstoffe auf)', 'Heterotroph (nimmt Nährstoffe auf)'],
    [
      ['Rotbuche', 0],
      ['Reh', 1],
      ['Grünalge', 0],
      ['Fliegenpilz', 1],
      ['Frauenhaarmoos', 0],
      ['Fuchs', 1],
    ],
    'Pflanzen, Moose und Algen stellen mit Chloroplasten selbst Nährstoffe her. Tiere und Pilze müssen organische Stoffe aufnehmen.',
    'Lebewesen unterscheiden sich darin, woher sie ihre Nährstoffe beziehen. Die Begriffe stammen aus dem Griechischen: autos heißt selbst, heteros heißt anders.',
  ),
  oe.match(
    'organell-vorgang',
    'Welches Organell ist an welchem Vorgang beteiligt? Ein Vorgang bleibt übrig.',
    ['Chloroplast', 'Mitochondrium', 'Zellkern'],
    [
      'Fotosynthese: Aufbau von Zucker mit Licht',
      'Zellatmung: Energiegewinnung aus Zucker',
      'Speicherung der Erbinformation',
    ],
    'Verdauung von Nahrung im Zellplasma',
    'Chloroplasten bauen Zucker auf, Mitochondrien setzen Energie frei. Im Kern liegt die Erbinformation.',
    'Auf- und Abbau von Stoffen finden in verschiedenen Organellen statt. Die Arbeitsteilung macht die Zelle leistungsfähig.',
  ),
  oe.cause(
    'organell-folge',
    'Welche Folge hat die Bedingung für die Zelle? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Licht fällt auf Chloroplasten', 'Traubenzucker und Sauerstoff entstehen'],
      ['Muskelzellen enthalten sehr viele Mitochondrien', 'Viel Energie für Bewegung wird bereitgestellt'],
      ['Blattzellen enthalten viele Chloroplasten', 'Das Blatt erscheint grün'],
      ['Eine Pflanze steht lange im Dunkeln', 'Die Fotosynthese kommt zum Erliegen'],
    ],
    ['Der Zellkern verschwindet'],
    'Chloroplasten brauchen Licht, damit sie Zucker bilden können. Mitochondrien liefern Energie dort, wo viel gebraucht wird.',
    'Der Bedarf einer Zelle bestimmt, wie viele Organellen sie besitzt. Aktive Zellen haben besonders viele davon.',
  ),
  oe.classify(
    'chloroplasten-zelle',
    'Enthält die Zelle Chloroplasten? Ordne zu.',
    ['Enthält Chloroplasten', 'Enthält keine Chloroplasten'],
    [
      ['Zelle aus dem Palisadengewebe eines Blattes', 0],
      ['Zelle einer Wurzel', 1],
      ['Zelle der Grünalge', 0],
      ['Muskelzelle', 1],
      ['Zelle aus der Kartoffelknolle', 1],
      ['Schließzelle der Spaltöffnung', 0],
    ],
    'Blattzellen, Algen und Schließzellen sind grün und führen Fotosynthese durch. Wurzel-, Knollen- und Muskelzellen werden nicht belichtet oder gehören zu Tieren.',
    'Pflanzen bestehen aus Zellen mit unterschiedlichen Aufgaben. Nicht jede Zelle eines Lebewesens ist gleich ausgestattet.',
  ),
  oe.mc(
    'muskel-mito',
    'Muskelzellen enthalten besonders viele Mitochondrien. Wie lässt sich das erklären?',
    'Muskeln brauchen viel Energie aus den Mitochondrien',
    [
      'Mitochondrien speichern Fett für den Winter',
      'Mitochondrien bilden die Muskelfasern selbst',
      'Mitochondrien erzeugen Wärme nur für den Zellkern',
    ],
    'Die Mitochondrien stellen die Energie bereit, die die Muskelzellen zum Zusammenziehen benötigen. Je mehr Arbeit die Zelle leistet, desto mehr Mitochondrien hat sie.',
    'Mitochondrien sind etwa so groß wie Bakterien. In einer einzelnen Zelle können wenige bis sehr viele davon vorkommen.',
  ),
  oe.sort(
    'energiekette',
    'Ordne den Weg der Energie in einer grünen Pflanzenzelle (erster Schritt zuerst).',
    [
      'Chloroplasten fangen Licht ein',
      'Traubenzucker wird gebildet',
      'Der Zucker wird zu den Mitochondrien gebracht',
      'Mitochondrien setzen nutzbare Energie frei',
    ],
    'Die Lichtenergie steckt nach der Fotosynthese im Zucker. In den Mitochondrien wird daraus Energie für die Zelle.',
    'In Pflanzenzellen arbeiten zwei Organellen zusammen. Das eine baut Zucker auf, das andere nutzt ihn zur Energiegewinnung.',
  ),
  oe.multi(
    'atmung-aussagen',
    'Welche Aussagen über die Zellatmung sind richtig? Wähle alle richtigen.',
    [
      'Sie findet in den Mitochondrien statt',
      'Dabei wird Sauerstoff verbraucht',
      'Sie läuft in Pflanzen- und Tierzellen ab',
    ],
    ['Sie findet in den Chloroplasten statt', 'Dabei wird Sauerstoff erzeugt'],
    'Zellatmung braucht Sauerstoff und liefert Energie. Sie findet in allen Zellen mit Mitochondrien statt.',
    'Fotosynthese und Zellatmung sind Gegenspieler im Stoffwechsel. Das eine baut Zucker auf, das andere baut ihn ab.',
  ),
  oe.text(
    'chlorophyll',
    'Wie heißt der grüne Farbstoff in den Chloroplasten, der das Licht für die Fotosynthese einfängt?',
    ['Chlorophyll', 'Blattgrün'],
    'Chlorophyll',
    'Chlorophyll absorbiert vor allem rotes und blaues Licht und lässt grünes Licht zurückstrahlen. Deshalb erscheinen Blätter grün.',
    'Blätter erscheinen grün, weil sie einen Teil des Sonnenlichts aufnehmen und grünes Licht zurückwerfen. Der Farbstoff steckt in kleinen Organellen der Zelle.',
  ),
  oe.cloze(
    'foto-gleichung',
    'Ergänze die fehlenden Begriffe.',
    'Bei der Fotosynthese entstehen aus Wasser und ___ mithilfe von Licht Traubenzucker und ___.',
    [['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2'], ['Sauerstoff']],
    'Pflanzen nehmen Kohlenstoffdioxid und Wasser auf und bilden Zucker. Als Nebenprodukt entsteht Sauerstoff.',
    'Die Fotosynthese ist der Gegenvorgang zur Zellatmung. Sie findet in den Chloroplasten statt.',
  ),
  oe.classify(
    'foto-stoffe',
    'Ist der Stoff Ausgangsstoff oder Produkt der Fotosynthese? Ordne zu.',
    ['Ausgangsstoff', 'Produkt'],
    [
      ['Wasser', 0],
      ['Kohlenstoffdioxid', 0],
      ['Traubenzucker', 1],
      ['Sauerstoff', 1],
    ],
    'Wasser und Kohlenstoffdioxid werden aufgenommen, Zucker und Sauerstoff entstehen.',
    'Die Fotosynthese wandelt Lichtenergie in chemische Energie um. Die Pflanze nutzt den Zucker zum Wachsen und als Energiequelle.',
  ),
  oe.classify(
    'atmung-stoffe',
    'Ist der Stoff Ausgangsstoff oder Produkt der Zellatmung? Ordne zu.',
    ['Ausgangsstoff', 'Produkt'],
    [
      ['Traubenzucker', 0],
      ['Sauerstoff', 0],
      ['Kohlenstoffdioxid', 1],
      ['Wasser', 1],
    ],
    'Bei der Zellatmung werden Zucker und Sauerstoff verbraucht. Es entstehen Kohlenstoffdioxid, Wasser und nutzbare Energie.',
    'Die Zellatmung läuft in den Mitochondrien ab. Sie ist die Umkehrung der Fotosynthese.',
  ),
  oe.mc(
    'blattzelle-organellen',
    'Welche Zellorganellen enthält eine grüne Blattzelle?',
    'Chloroplasten und Mitochondrien',
    [
      'Nur Chloroplasten, Mitochondrien fehlen',
      'Nur Mitochondrien, Chloroplasten fehlen',
      'Weder Chloroplasten noch Mitochondrien',
    ],
    'Grüne Zellen brauchen beide Organellen: die einen bauen Zucker auf, die anderen nutzen ihn zur Energiegewinnung.',
    'In einer Zelle können mehrere Arten von Organellen nebeneinander vorkommen. Welche das sind, hängt von den Aufgaben der Zelle ab.',
  ),
  oe.curve(
    'foto-licht',
    'Bei der Fotosynthese entsteht Sauerstoff, der als Bläschen an einer Wasserpest aufsteigt. Man zählt die Bläschen bei verschiedener Lichtstärke.',
    {
      question:
        'Zeichne, wie sich die Zahl der Sauerstoffbläschen pro Minute mit der Lichtstärke ändert. Bei sehr hellem Licht ist in dieser Aufgabe das Kohlenstoffdioxid im Wasser der begrenzende Faktor.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Lichtstärke (E)' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Bläschen pro Minute' },
      sample: cdSamplesFromFunction((x) => 40 * (1 - Math.exp(-x / 25)), 0, 100, 51),
      features: [
        { type: 'startsAt', y: 0, tol: 8 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 55, minChange: 15 },
        { type: 'approaches', y: 38, tol: 7, from: 75 },
      ],
      solution: 'Die Kurve steigt zunächst an und verläuft bei hoher Lichtstärke waagerecht.',
      explanation: 'Mit mehr Licht läuft die Fotosynthese schneller. Ab einer bestimmten Lichtstärke begrenzt ein anderer Faktor, hier das Kohlenstoffdioxid, den Vorgang.',
    },
  ),
  oe.mc(
    'atmung-pflanze',
    'Pflanzen betreiben Fotosynthese. Warum brauchen ihre Zellen trotzdem Mitochondrien?',
    'Auch nachts und in Wurzeln liefern Mitochondrien Energie',
    [
      'Pflanzen brauchen keine Energie, nur Zucker und Wasser',
      'Mitochondrien stellen in Pflanzen die Chloroplasten her',
      'Pflanzen atmen nicht, sie bilden nur Zucker aus Licht',
    ],
    'Alle lebenden Zellen benötigen ständig Energie, auch wenn kein Licht vorhanden ist. Die Zellatmung versorgt sie damit.',
    'Auch Pflanzen führen Stoffwechselvorgänge durch, die Energie brauchen. Nicht alle ihre Teile werden belichtet.',
  ),
)

// ═══ Wahlbereich Spinnen ════════════════════════════════════════════════════

const sn = bank('spinnen', 'Wikipedia: Webspinnen', 'https://de.wikipedia.org/wiki/Webspinnen')

const SPINNEN = gen(
  sn.match(
    'arten',
    'Welche Besonderheit gehört zu welcher Spinne? Eine Besonderheit bleibt übrig.',
    ['Gartenkreuzspinne', 'Wolfspinne', 'Wasserspinne', 'Springspinne'],
    [
      'Baut ein rundes Fangnetz mit Speichen',
      'Jagt am Boden und trägt den Eikokon am Hinterleib',
      'Lebt in einer Luftglocke unter Wasser',
      'Springt ihre Beute an und sieht sehr gut',
    ],
    'Hat sechs Beine und Flügel',
    'Spinnen haben sich auf verschiedene Weise an ihren Lebensraum angepasst. Nicht alle bauen Netze.',
    'In Mitteleuropa leben mehr als tausend Spinnenarten. Sie besiedeln Wiesen, Wälder, Häuser und sogar Gewässer.',
  ),
  sn.classify(
    'netz-oder-jagd',
    'Fängt die Spinne ihre Beute mit einem Netz oder jagt sie ohne Netz? Ordne zu.',
    ['Fängt mit Netz', 'Jagt ohne Netz'],
    [
      ['Gartenkreuzspinne', 0],
      ['Wolfspinne', 1],
      ['Trichterspinne', 0],
      ['Krabbenspinne', 1],
      ['Zitterspinne', 0],
      ['Springspinne', 1],
    ],
    'Kreuzspinne, Trichterspinne und Zitterspinne bauen Fangnetze. Wolfs-, Krabben- und Springspinnen jagen Beute ohne Netz.',
    'Die Jagdweise ist bei Spinnen sehr verschieden. Netzbauer warten, Jäger laufen oder lauern ihrer Beute auf.',
  ),
  sn.sort(
    'radnetz-bau',
    'Ordne die Schritte beim Bau eines Radnetzes (erster Schritt zuerst).',
    [
      'Ein Faden wird vom Wind getragen und an einem Ast befestigt',
      'Rahmen und Speichenfäden werden gespannt',
      'Eine Hilfsspirale verstärkt das Gerüst',
      'Die klebrige Fangspirale wird eingewebt',
    ],
    'Erst entsteht das tragende Gerüst, dann folgt die klebrige Fangspirale. Nur diese Fäden fangen Beute.',
    'Der Netzbau ist ein angeborenes Verhalten. Eine junge Spinne kann ein Netz bauen, ohne es von anderen gelernt zu haben.',
  ),
  sn.cause(
    'beutefang',
    'Was geschieht beim Beutefang? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Eine Fliege zappelt im Netz', 'Schwingungen laufen über die Fäden zur Spinne'],
      ['Die Spinne beißt die Beute', 'Gift lähmt das Beutetier'],
      ['Die Spinne spritzt Verdauungssaft in die Beute', 'Das Innere der Beute wird flüssig und wird aufgesaugt'],
      ['Die Spinne bewegt ihre Spinnwarzen', 'Spinnfäden werden gebildet'],
    ],
    ['Die Beute wird mit Zähnen zerkaut'],
    'Spinnen fangen Beute mit Netz und Gift. Sie verdauen außerhalb des Körpers und saugen die flüssige Nahrung auf.',
    'Spinnen können feste Nahrung nicht kauen. Ihre Mundwerkzeuge sind zum Greifen und zum Saugen gebaut.',
  ),
  sn.multi(
    'seide',
    'Welche Aussagen über Spinnenseide sind richtig? Wähle alle richtigen.',
    [
      'Sie ist sehr reißfest bei geringem Gewicht',
      'Sie ist dehnbar',
      'Sie wird in Spinndrüsen im Hinterleib gebildet',
    ],
    ['Sie wird aus dem Mund gesponnen', 'Sie besteht aus Pflanzenfasern'],
    'Spinnenseide besteht aus Eiweiß. Sie entsteht in Drüsen und tritt an den Spinnwarzen am Hinterleib aus.',
    'Spinnenseide gehört zu den belastbarsten Naturfasern. Forscher untersuchen sie als Vorbild für neue Werkstoffe.',
  ),
  sn.mc(
    'eigenes-netz',
    'Warum bleibt eine Kreuzspinne nicht an ihrem eigenen Fangnetz kleben?',
    'Sie läuft auf den nicht klebrigen Speichenfäden',
    [
      'Sie klebt am Netz und befreit sich dann mit Gift',
      'Die Fäden werden nur für Fremde klebrig, weil sie sie riechen',
      'Sie schwebt ständig knapp über dem Netz',
    ],
    'Nur die Spirale ist klebrig. Auf den Radialfäden und mit ölig geschützten Beinen kommt die Spinne ungehindert voran.',
    'Fangnetze haben klebrige und nicht klebrige Fäden. Die Spinne kennt ihre Wege im Netz genau.',
  ),
  sn.classify(
    'geschlechter',
    'Gehört die Beschreibung zum Männchen oder zum Weibchen? Ordne zu.',
    ['Männchen', 'Weibchen'],
    [
      ['Ist meist kleiner und schlanker', 0],
      ['Legt die Eier in einen Eikokon', 1],
      ['Zupft vorsichtig am Netz des Weibchens (Balz)', 0],
      ['Bewacht oder trägt den Eikokon', 1],
      ['Überträgt das Samenpaket mit den Tastern', 0],
    ],
    'Männchen werben mit Balzsignalen und übertragen Samen. Weibchen legen die Eier und sorgen für den Kokon.',
    'Beim Balzverhalten muss das Männchen vorsichtig sein, damit es nicht als Beute angesehen wird. Es verwendet besondere Signale, zum Beispiel Zupfen am Netz.',
  ),
  sn.sort(
    'entwicklung',
    'Ordne die Entwicklung einer Kreuzspinne (erster Schritt zuerst).',
    [
      'Das Weibchen legt Eier in einen Kokon',
      'Die Jungspinnen schlüpfen',
      'Sie wachsen und häuten sich mehrmals',
      'Die Spinne wird geschlechtsreif',
      'Paarung',
    ],
    'Aus den Eiern im Kokon schlüpfen kleine Spinnen. Sie wachsen durch mehrere Häutungen heran und können sich dann paaren.',
    'Spinnen haben einen festen Außenpanzer. Zum Wachsen müssen sie ihn immer wieder abstreifen.',
  ),
  sn.text(
    'spinnwarzen',
    'Wie heißen die Organe am Hinterleib der Spinne, aus denen der Spinnfaden austritt?',
    ['Spinnwarzen', 'Spinnwarze', 'Spinndrüsen'],
    'Spinnwarzen',
    'Aus den Spinnwarzen tritt flüssiges Eiweiß aus, das an der Luft zu einem Faden erstarrt.',
    'Spinnenseide wird in besonderen Drüsen im Hinterleib gebildet. Eine Spinne kann mehrere Fadentypen herstellen.',
  ),
  sn.cloze(
    'beinzahl',
    'Ergänze den fehlenden Begriff.',
    'Spinnen besitzen ___ Beine und einen Körper aus zwei Abschnitten, dem Vorderkörper und dem Hinterleib.',
    [['acht', '8']],
    'Alle Spinnen haben acht Laufbeine. Dies unterscheidet sie von den Insekten.',
    'Spinnen gehören zu den Gliederfüßern. Ihr Körper hat zwei Abschnitte und keine Flügel.',
  ),
  sn.mc(
    'wasserspinne',
    'Die Wasserspinne lebt unter Wasser und atmet trotzdem Luft. Wie macht sie das?',
    'Sie transportiert Luftblasen in ihr Gespinst unter Wasser',
    [
      'Sie hat Kiemen wie ein Fisch und atmet Wasser',
      'Sie nimmt Sauerstoff über ihre Eiersäckchen auf',
      'Sie bleibt immer an der Wasseroberfläche sitzen',
    ],
    'Die Spinne baut unter Wasser eine Taucherglocke aus Seide und füllt sie mit Luft. Aus dieser Luftvorratskammer atmet sie.',
    'Die Wasserspinne ist die einzige Spinnenart, die fast ihr ganzes Leben unter Wasser verbringt. Sie ist an das Leben im Wasser auf besondere Weise angepasst.',
  ),
  sn.match(
    'netztypen',
    'Welche Fangweise gehört zu welcher Spinne? Ein Eintrag bleibt übrig.',
    ['Radnetz', 'Trichternetz', 'Baldachinnetz', 'Hetzjagd am Boden'],
    ['Gartenkreuzspinne', 'Labyrinthspinne', 'Baldachinspinne', 'Wolfspinne'],
    'Weberknecht',
    'Der Weberknecht gehört nicht zu den Webspinnen und baut kein Netz. Er hat keine Spinndrüsen.',
    'Die Gestalt des Netzes verrät oft die Art. Fachleute bestimmen Spinnen auch anhand ihrer Netze.',
  ),
  sn.classify(
    'spinne-insekt',
    'Gehört das Merkmal zu den Spinnen oder zu den Insekten? Ordne zu.',
    ['Spinnen', 'Insekten'],
    [
      ['Acht Beine', 0],
      ['Sechs Beine', 1],
      ['Zwei Körperabschnitte', 0],
      ['Drei Körperabschnitte', 1],
      ['Keine Fühler', 0],
      ['Meist Flügel', 1],
    ],
    'Spinnen haben acht Beine, zwei Körperabschnitte und keine Fühler. Insekten haben sechs Beine, drei Körperabschnitte, Fühler und oft Flügel.',
    'Beide Gruppen gehören zu den Gliederfüßern. Man erkennt sie schnell an der Zahl der Beine.',
  ),
  sn.mc(
    'weberknecht',
    'Weberknechte sehen aus wie Spinnen, gehören aber nicht zu den Webspinnen. Welche Begründung stimmt?',
    'Ihnen fehlen Spinndrüsen und die Körpergliederung',
    [
      'Sie haben sechs Beine wie Insekten',
      'Sie bauen größere Netze als alle Webspinnen',
      'Sie gehören zu den Wirbeltieren mit Rückgrat',
    ],
    'Weberknechte besitzen einen gedrungenen, ungeteilten Körper und ernähren sich ohne Netz. Sie sind mit den Spinnen verwandt, bilden aber eine eigene Gruppe.',
    'Der Name Weberknecht führt in die Irre. Die Tiere weben nicht und haben sehr lange, dünne Beine.',
  ),
)

// ═══ Wahlbereich Weichtiere ═════════════════════════════════════════════════

const wt = bank('weichtiere', 'Wikipedia: Weichtiere', 'https://de.wikipedia.org/wiki/Weichtiere')

const WEICHTIERE = gen(
  wt.classify(
    'klassen',
    'Zu welcher Gruppe der Weichtiere gehört das Tier? Ordne zu.',
    ['Schnecken', 'Muscheln', 'Kopffüßer'],
    [
      ['Weinbergschnecke', 0],
      ['Teichmuschel', 1],
      ['Gemeine Sepia', 2],
      ['Wegschnecke', 0],
      ['Miesmuschel', 1],
      ['Gemeiner Kalmar', 2],
    ],
    'Schnecken haben Kriechfuß und meist ein Gehäuse, Muscheln zwei Schalenklappen, Kopffüßer Fangarme am Kopf.',
    'Die Weichtiere sind die zweitgrößte Tiergruppe. Sie leben an Land, im Süßwasser und im Meer.',
  ),
  wt.match(
    'koerperteile',
    'Welcher Körperteil der Weichtiere hat welche Aufgabe? Eine Aufgabe bleibt übrig.',
    ['Fuß', 'Mantel', 'Eingeweidesack', 'Kopf'],
    [
      'Dient der Fortbewegung',
      'Scheidet die Schale ab',
      'Enthält Herz, Darm und andere Organe',
      'Trägt Fühler und Augen',
    ],
    'Bildet einen Panzer aus Chitin',
    'Der Grundbauplan der Weichtiere besteht aus Kopf, Fuß, Mantel und Eingeweidesack. Je nach Gruppe sind diese Teile unterschiedlich gestaltet.',
    'Der weiche Körper der Weichtiere gab der Gruppe ihren Namen. Zum Schutz bilden viele eine Kalkschale.',
  ),
  wt.cause(
    'schale-schutz',
    'Welche Folge hat die Eigenschaft? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Der Körper ist weich und ohne Skelett', 'Er ist ohne Schutz leicht verletzlich'],
      ['Der Mantel scheidet Kalk ab', 'Eine feste Schale entsteht'],
      ['Schnecken bilden Schleim', 'Sie gleiten ohne Verletzung über raue Flächen'],
      ['Nacktschnecken haben kein Gehäuse', 'Sie sind auf feuchte Stellen angewiesen'],
    ],
    ['Sie legen Eier mit hartem Chitinpanzer'],
    'Schale und Schleim schützen den weichen Körper. Ohne Gehäuse trocknen Schnecken leicht aus.',
    'Die Schale vieler Weichtiere wächst mit dem Tier. Je nach Gruppe fehlt sie oder ist stark verändert.',
  ),
  wt.multi(
    'welche-tiere',
    'Welche dieser Tiere sind Weichtiere? Wähle alle richtigen.',
    ['Weinbergschnecke', 'Teichmuschel', 'Gemeiner Krake'],
    ['Seestern', 'Regenwurm', 'Flusskrebs'],
    'Schnecke, Muschel und Krake gehören zu den Weichtieren. Seestern, Regenwurm und Flusskrebs gehören anderen Tiergruppen an.',
    'Viele Tiere sehen auf den ersten Blick ähnlich aus. Der Bauplan zeigt, zu welcher Gruppe sie gehören.',
  ),
  wt.sort(
    'winterstarre',
    'Ordne die Schritte, mit denen die Weinbergschnecke den Winter überdauert (erster Schritt zuerst).',
    [
      'Im Herbst gräbt sich die Schnecke in den Boden ein',
      'Sie verschließt ihr Gehäuse mit einem Kalkdeckel',
      'In der Winterstarre sinken Herzschlag und Atmung',
      'Im Frühjahr öffnet sie den Deckel und kriecht heraus',
    ],
    'Im Herbst zieht sich die Schnecke zurück und verschließt das Haus. Im Frühling beginnt sie wieder zu fressen.',
    'Kalte Temperaturen und Trockenheit sind für Schnecken lebensbedrohlich. Die Winterstarre schützt sie.',
  ),
  wt.mc(
    'tintenfisch-weichtier',
    'Tintenfische haben keine große Schale und werden trotzdem zu den Weichtieren gezählt. Warum?',
    'Sie haben Mantel und Fuß, die Schale ist zurückgebildet',
    [
      'Sie haben einen Chitinpanzer wie die Krebse',
      'Sie leben wie Muscheln festgewachsen am Boden',
      'Sie besitzen Flügel zum Schwimmen im offenen Meer',
    ],
    'Beim Tintenfisch ist die Schale nur noch ein innerer Rest. Kopf und Fuß bilden zusammen die Arme.',
    'Zu den Weichtieren zählt man Tiere mit gleichem Grundbauplan. Äußere Ähnlichkeit allein reicht nicht für die Zuordnung.',
  ),
  wt.classify(
    'lebensraum',
    'Wo lebt das Weichtier? Ordne zu.',
    ['An Land', 'Im Süßwasser', 'Im Meer'],
    [
      ['Weinbergschnecke', 0],
      ['Teichmuschel', 1],
      ['Miesmuschel', 2],
      ['Nacktschnecke', 0],
      ['Spitzschlammschnecke', 1],
      ['Gemeiner Krake', 2],
    ],
    'Weinberg- und Nacktschnecke leben an Land, Teichmuschel und Spitzschlammschnecke im Süßwasser. Miesmuschel und Krake leben im Meer.',
    'Die Weichtiere haben alle Lebensräume besiedelt. Dabei haben sich Atmung und Körperbau angepasst.',
  ),
  wt.text(
    'eingeweidesack',
    'Wie heißt der Körperabschnitt der Weichtiere, in dem Herz, Darm und Geschlechtsorgane liegen?',
    ['Eingeweidesack', 'Eingeweidesäckchen'],
    'Eingeweidesack',
    'Der Eingeweidesack enthält die wichtigsten Organe. Beim Schneckenhaus liegt er geschützt im Gehäuse.',
    'Die Organe der Weichtiere sind in einem Teil zusammengefasst. Er wird vom Mantel umhüllt.',
  ),
  wt.cloze(
    'schale-kalk',
    'Ergänze den fehlenden Begriff.',
    'Die Schale der meisten Weichtiere besteht hauptsächlich aus ___.',
    [['Kalk', 'Calciumcarbonat', 'Kalkstein']],
    'Der Mantel scheidet Kalk ab, der erhärtet und die Schale bildet.',
    'Zum Wachsen bauen die Tiere ihre Schale am Rand weiter. Ältere Teile bleiben erhalten.',
  ),
  wt.match(
    'fortbewegung',
    'Wie bewegt sich das Weichtier fort? Eine Bewegungsart bleibt übrig.',
    ['Weinbergschnecke', 'Teichmuschel', 'Tintenfisch', 'Miesmuschel'],
    [
      'Kriecht auf einem Schleimband',
      'Schiebt den Fuß in den Sand und zieht sich nach',
      'Stößt Wasser aus und schwimmt durch Rückstoß',
      'Sitzt mit Haftfäden an Felsen fest',
    ],
    'Fliegt mit Flügeln',
    'Weichtiere haben ihren Fuß unterschiedlich verändert. Bei Schnecken dient er zum Kriechen, bei Kopffüßern wurde er zu Fangarmen.',
    'Die Fortbewegung ist ein wichtiges Merkmal beim Vergleich der Gruppen. Manche Weichtiere sind fast ortsfest, andere schnelle Schwimmer.',
  ),
  wt.classify(
    'ernaehrung',
    'Wie ernährt sich das Weichtier? Ordne zu.',
    ['Raspelt Pflanzen ab', 'Filtert Plankton', 'Fängt Beute'],
    [
      ['Weinbergschnecke', 0],
      ['Teichmuschel', 1],
      ['Gemeiner Kalmar', 2],
      ['Nacktschnecke', 0],
      ['Miesmuschel', 1],
      ['Gemeiner Krake', 2],
    ],
    'Schnecken raspeln, Muscheln filtern und Kopffüßer fangen Beute. Jede Gruppe nutzt eine eigene Nahrungsquelle.',
    'Die Ernährungsweise hängt mit dem Körperbau zusammen. Muscheln haben keinen Kopf, daher filtern sie das Wasser.',
  ),
  wt.mc(
    'schleim',
    'Eine Weinbergschnecke kriecht über raue Steine, ohne sich zu verletzen. Warum?',
    'Eine Schleimschicht schützt die Fußsohle',
    [
      'Sie hat eine harte Hornsohle am Fuß',
      'Sie springt schnell von Stein zu Stein',
      'Sie hebt den Fuß ständig vom Boden an',
    ],
    'Der Schleim wird von Drüsen am Fuß abgegeben. Er schmiert die Fläche und schützt vor Verletzungen.',
    'Auch ihre Spuren aus getrocknetem Schleim sind auf Steinen zu sehen. Der Schleim hilft zusätzlich gegen Austrocknung.',
  ),
  wt.text(
    'kriechstrecke',
    'Eine Weinbergschnecke kriecht in dieser Aufgabe in 5 Minuten 30 cm weit. Wie viele Zentimeter schafft sie bei gleichem Tempo in einer Stunde?',
    ['360', '360 cm'],
    '360 cm',
    '1 Stunde hat 60 Minuten, also 12 Zeiträume von 5 Minuten. 12 · 30 cm = 360 cm, das sind 3,6 m.',
    'Schnecken sind sehr langsam. Ihr Tempo hängt von Temperatur und Feuchtigkeit ab.',
  ),
  wt.classify(
    'schalenform',
    'Welche Schale hat das Weichtier? Ordne zu.',
    ['Gehäuse aus einem Stück', 'Zwei Schalenklappen', 'Keine oder nur innere Schalenreste'],
    [
      ['Weinbergschnecke', 0],
      ['Teichmuschel', 1],
      ['Wegschnecke', 2],
      ['Posthornschnecke', 0],
      ['Miesmuschel', 1],
      ['Gemeiner Krake', 2],
    ],
    'Weinberg- und Posthornschnecke tragen ein Gehäuse, Muscheln zwei Klappen. Bei Wegschnecke und Krake fehlt die äußere Schale.',
    'Die Form der Schale ist ein wichtiges Bestimmungsmerkmal. Schalen von Schnecken und Muscheln lassen sich leicht unterscheiden.',
  ),
)

// ═══ Wahlbereich Schnecken ══════════════════════════════════════════════════

const sc = bank('schnecken', 'Wikipedia: Schnecken', 'https://de.wikipedia.org/wiki/Schnecken')

const SCHNECKEN = gen(
  sc.text(
    'kriechfuss',
    'Mit welchem Körperteil kriechen Schnecken über den Boden?',
    ['Fuß', 'Kriechfuß', 'Kriechsohle', 'Muskelfuß'],
    'Kriechfuß',
    'Der Fuß der Schnecke ist ein breiter Muskel an der Unterseite. Er bewegt sich in Wellen und schiebt das Tier voran.',
    'Schnecken besitzen keine Beine und kommen trotzdem sicher über Boden, Blätter und Rinde. Dabei hinterlassen sie eine Spur.',
  ),
  sc.cause(
    'bau-funktion',
    'Welche Aufgabe erfüllt der Körperteil der Schnecke? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Radula mit vielen kleinen Zähnchen', 'Pflanzenteile werden abgeraspelt'],
      ['Schleimdrüsen am Fuß', 'Die Fußsohle gleitet und bleibt geschützt'],
      ['Muskelwellen im Fuß', 'Das Tier schiebt sich vorwärts'],
      ['Kalkdeckel am Gehäuseeingang', 'Das Gehäuse ist im Winter dicht verschlossen'],
    ],
    ['Der Körper wird in Segmente gegliedert'],
    'Radula, Schleim, Fußmuskulatur und Deckel sind gemeinsam für Ernährung, Schutz und Fortbewegung wichtig.',
    'Die Schnecke ist für ein Leben an Land gut ausgerüstet, wenn die Luft feucht genug ist. Trockenheit ist ihr größter Feind.',
  ),
  sc.sort(
    'beobachtung',
    'Ordne die Schritte beim Beobachten einer Weinbergschnecke (erster Schritt zuerst).',
    [
      'Die Schnecke auf eine feuchte Glasscheibe setzen',
      'Die Kriechsohle von unten betrachten',
      'Mit einem Pinsel vorsichtig einen Fühler berühren',
      'Die Schnecke an ihrem Fundort wieder aussetzen',
    ],
    'Auf Glas kann man die Muskelwellen der Fußsohle von unten sehen. Zum Schluss setzt man das Tier an den Fundort zurück.',
    'Tiere beobachtet man schonend. Nach dem Versuch bringt man sie in ihren Lebensraum zurück.',
  ),
  sc.stopRead(
    'kriech-zeit',
    'Beim Beobachten einer Schnecke wird die Zeit für eine Strecke gestoppt. Die Zeit lässt sich an der Uhr ablesen.',
    {
      question: 'Eine Schnecke kriecht 10 cm weit. Die Stoppuhr zeigt ihre Zeit. Lies sie ab.',
      resolution: 0.2,
      value: 98.6,
      solution: '1 min 38,6 s',
      explanation: 'Der große Zeiger zeigt die Sekunden, der kleine die Minuten: 1 min 38,6 s.',
    },
  ),
  sc.text(
    'tempo',
    'Eine Schnecke kriecht in dieser Aufgabe in 2 Minuten 12 cm. Wie viele Zentimeter pro Minute sind das?',
    ['6', '6 cm', '6 cm/min'],
    '6 cm pro Minute',
    '12 cm : 2 min = 6 cm pro Minute.',
    'Die Geschwindigkeit ergibt sich aus Strecke und Zeit. Bei Schnecken rechnet man in Zentimetern pro Minute.',
  ),
  sc.text(
    'zeit-strecke',
    'Eine Schnecke kriecht in dieser Aufgabe 6 cm pro Minute. Wie viele Minuten braucht sie für 1,5 m?',
    ['25', '25 min', '25 Minuten'],
    '25 Minuten',
    '1,5 m sind 150 cm. 150 cm : 6 cm pro Minute = 25 Minuten.',
    'Aus Strecke und Geschwindigkeit kann man die Zeit berechnen. Dazu rechnet man zuerst in gleiche Einheiten um.',
  ),
  sc.match(
    'koerperteile',
    'Welcher Teil der Schnecke hat welche Aufgabe? Eine Aufgabe bleibt übrig.',
    ['Obere Fühler', 'Untere Fühler', 'Fuß', 'Atemloch'],
    [
      'Tragen die Augen',
      'Tasten und riechen',
      'Kriechen auf Schleim',
      'Atemöffnung der Lunge',
    ],
    'Bildet Spinnfäden',
    'Die Fühler sind einstülpbar. Bei Gefahr zieht die Schnecke sie blitzschnell ein.',
    'Die Landschnecke hat einen Kopf mit zwei Fühlerpaaren. Die oberen sind länger als die unteren.',
  ),
  sc.classify(
    'land-wasser',
    'Lebt die Schnecke an Land oder im Wasser? Ordne zu.',
    ['An Land', 'Im Wasser'],
    [
      ['Weinbergschnecke', 0],
      ['Spitzschlammschnecke', 1],
      ['Wegschnecke', 0],
      ['Posthornschnecke', 1],
      ['Bänderschnecke', 0],
      ['Tellerschnecke', 1],
    ],
    'Weinberg-, Weg- und Bänderschnecke leben an Land. Spitzschlamm-, Posthorn- und Tellerschnecke leben in Gewässern.',
    'Schnecken haben viele Lebensräume erobert. Gehäuseform und Atmung unterscheiden sich je nach Lebensraum.',
  ),
  sc.multi(
    'fuehler',
    'Welche Reize nimmt eine Schnecke mit ihren Fühlern und Augen wahr? Wähle alle richtigen.',
    ['Hell und Dunkel', 'Berührungen', 'Gerüche'],
    ['Schallwellen (Hören)', 'Magnetfelder'],
    'Schnecken orientieren sich über Licht, Berührung und Geruch. Ohren oder einen Magnetsinn besitzen sie nicht.',
    'Die Fühler der Landschnecken sind mit vielen Sinneszellen besetzt. Scharfe Bilder können die einfach gebauten Augen aber nicht liefern.',
  ),
  sc.mc(
    'zwitter',
    'Weinbergschnecken sind Zwitter. Was bedeutet das?',
    'Jedes Tier hat weibliche und männliche Organe',
    [
      'Sie vermehren sich ohne Paarung durch Teilung',
      'Sie leben abwechselnd an Land und im Wasser',
      'Das Männchen trägt die Eier in der Schale aus',
    ],
    'Bei der Paarung tauschen beide Tiere Samenpakete aus. Beide legen danach Eier.',
    'Zwitter treffen beim Fortpflanzen jedes Tier als potenziellen Partner an. Das erhöht die Chance, einen Partner zu finden.',
  ),
  sc.sort(
    'fortpflanzung',
    'Ordne die Fortpflanzung der Weinbergschnecke (erster Schritt zuerst).',
    [
      'Zwei Schnecken tauschen Samenpakete aus',
      'Jede legt Eier in eine Erdhöhle',
      'Nach einigen Wochen schlüpfen kleine Schnecken',
      'Die Jungtiere haben schon ein kleines Gehäuse',
    ],
    'Nach dem Austausch legen beide Tiere Eier. Die Jungtiere sind bei der Geburt schon vollständig ausgebildet.',
    'Schnecken legen ihre Eier meist geschützt in feuchte Erde. Sie betreiben keine Brutpflege.',
  ),
  sc.cloze(
    'radula',
    'Ergänze den fehlenden Begriff.',
    'Zum Fressen raspelt die Schnecke Pflanzenteile mit ihrer ___ ab.',
    [['Radula', 'Raspelzunge']],
    'Die Radula ist eine Zunge mit sehr vielen kleinen Zähnchen. Sie raspelt wie eine Feile Nahrung ab.',
    'Die Mundwerkzeuge der Schnecken sind zum Abschaben gebaut. Auch Algen werden damit von Steinen gekratzt.',
  ),
  sc.mc(
    'nacktschnecke-regen',
    'Nacktschnecken sieht man besonders oft nach Regen. Wie lässt sich das erklären?',
    'Sie brauchen Feuchtigkeit und trocknen sonst aus',
    [
      'Sie lieben es, im Wasser zu schwimmen',
      'Regen bringt sie zum schnellen Wachsen',
      'Sie fressen nur bei Regen frische Pflanzen',
    ],
    'Ihre Haut ist ungeschützt und gibt bei Trockenheit Wasser ab. Deshalb sind sie nachts und bei Feuchtigkeit aktiv.',
    'Das fehlende Gehäuse macht Nacktschnecken empfindlich gegen Austrocknung. Tagsüber verstecken sie sich unter Steinen und Blättern.',
  ),
  sc.match(
    'arten',
    'Welche Schnecke passt zu welcher Beschreibung? Eine Beschreibung bleibt übrig.',
    ['Weinbergschnecke', 'Wegschnecke', 'Posthornschnecke', 'Spitzschlammschnecke'],
    [
      'Großes kugelförmiges Gehäuse, lebt an Land',
      'Kein Gehäuse, lebt an Land',
      'Flaches, scheibenförmiges Gehäuse im Wasser',
      'Spitz zulaufendes Gehäuse, lebt im Teich',
    ],
    'Zwei Schalenklappen, filtert Plankton',
    'Gehäuseform und Lebensraum helfen beim Bestimmen. Nicht alle Schnecken tragen ein Gehäuse.',
    'Es gibt in Mitteleuropa Hunderte Schneckenarten. Viele Arten bleiben klein und werden kaum bemerkt.',
  ),
)

// ═══ Wahlbereich Muscheln ═══════════════════════════════════════════════════

const mu = bank('muscheln', 'Wikipedia: Muscheln', 'https://de.wikipedia.org/wiki/Muscheln')

const MUSCHELN = gen(
  mu.cause(
    'bau-funktion',
    'Welche Aufgabe hat der Körperteil der Muschel? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Kiemen', 'Atmung und Filtern von Plankton'],
      ['Schließmuskeln', 'Halten die beiden Schalenklappen zusammen'],
      ['Schloss und Band', 'Öffnen die Klappen wie ein Scharnier'],
      ['Beilförmiger Fuß', 'Gräbt die Muschel in Sand oder Schlamm ein'],
    ],
    ['Raspeln von Pflanzen'],
    'Die Kiemen filtern das Wasser, Schließmuskeln und Schloss bewegen die Klappen. Der Fuß dient dem Graben.',
    'Muscheln sind durch ihren Körperbau gut an ein Leben im Wasser angepasst. Einen Kopf mit Augen haben sie nicht.',
  ),
  mu.sort(
    'wasserstrom',
    'Ordne den Weg des Wassers durch eine Teichmuschel (erster Schritt zuerst).',
    [
      'Wasser strömt durch die Einströmöffnung ein',
      'Die Kiemen nehmen Sauerstoff auf und filtern Nahrung',
      'Die Nahrung wird zum Mund geleitet',
      'Das gefilterte Wasser verlässt die Muschel durch die Ausströmöffnung',
    ],
    'Das Wasser fließt durch die Muschel hindurch. Die Kiemen halten dabei Plankton zurück.',
    'Muscheln besitzen zwei Öffnungen für das Wasser. Sie liegen nahe beieinander am hinteren Körperende.',
  ),
  mu.text(
    'filter-1',
    'Eine Miesmuschel filtert in dieser Aufgabe 2 Liter Wasser pro Stunde. Wie viele Liter filtert sie in 24 Stunden?',
    ['48', '48 l', '48 Liter'],
    '48 Liter',
    '24 · 2 Liter = 48 Liter.',
    'Muscheln filtern große Wassermengen. So reinigen sie Gewässer, nehmen dabei aber auch Schadstoffe auf.',
  ),
  mu.text(
    'filter-2',
    'In einer Muschelbank filtert jede Miesmuschel in dieser Aufgabe 2 Liter pro Stunde. Wie viele Liter filtern 50 Muscheln in einer Stunde?',
    ['100', '100 l', '100 Liter'],
    '100 Liter',
    '50 · 2 Liter = 100 Liter.',
    'Viele Muscheln leben dicht beieinander in Muschelbänken. Gemeinsam filtern sie sehr viel Wasser.',
  ),
  mu.sort(
    'perle',
    'Ordne die Entstehung einer Perle in einer Perlmuschel (erster Schritt zuerst).',
    [
      'Ein Fremdkörper gelangt zwischen Schale und Mantel',
      'Der Mantel umschließt den Fremdkörper mit einem Säckchen',
      'Perlmutt wird Schicht für Schicht abgelagert',
      'Eine Perle ist entstanden',
    ],
    'Der Mantel umhüllt den Reiz mit Perlmuttschichten. Dadurch wächst die Perle langsam.',
    'Perlen entstehen in lebenden Muscheln. Zuchtperlen bildet man künstlich, indem ein Kern eingesetzt wird.',
  ),
  mu.match(
    'arten',
    'Welche Muschel passt zu welcher Beschreibung? Eine Beschreibung bleibt übrig.',
    ['Teichmuschel', 'Miesmuschel', 'Schwertmuschel', 'Flussperlmuschel'],
    [
      'Lebt eingegraben im Schlamm von Seen und Teichen',
      'Sitzt mit Haftfäden an Felsen im Meer',
      'Gräbt sich schnell tief in den Sand ein',
      'Lebt in sauberen Bächen und ist stark gefährdet',
    ],
    'Raspelt Algen von Steinen',
    'Muscheln besiedeln verschiedene Lebensräume. Einige Arten sind stark bedroht.',
    'Muscheln unterscheiden sich in Schalenform, Größe und Lebensweise. In sauberen Gewässern kommen besonders viele Arten vor.',
  ),
  mu.multi(
    'aussagen',
    'Welche Aussagen über Muscheln sind richtig? Wähle alle richtigen.',
    [
      'Sie besitzen keinen Kopf mit Augen und Fühlern',
      'Die Schale besteht aus zwei Klappen',
      'Sie filtern Nahrung aus dem Wasser',
    ],
    ['Sie raspeln Nahrung mit einer Radula', 'Sie schwimmen mit Fangarmen durch Rückstoß'],
    'Muscheln haben keinen Kopf und keine Radula. Sie ernähren sich von Plankton, das sie aus dem Wasser filtern.',
    'Der Körperbau der Muscheln unterscheidet sich stark von Schnecken und Kopffüßern. Gemeinsam ist nur der Grundbauplan der Weichtiere.',
  ),
  mu.mc(
    'wasserreinigung',
    'Muscheln gelten als natürliche Wasserreiniger. Warum?',
    'Sie filtern Wasser und halten Schwebstoffe zurück',
    [
      'Sie scheiden Chemikalien aus, die Wasser reinigen',
      'Sie wandeln Salzwasser in Süßwasser um',
      'Sie fressen nur Schlamm vom Gewässerboden',
    ],
    'Beim Filtern bleiben Schwebteilchen in den Kiemen hängen. Das Wasser wird dadurch klarer.',
    'Muscheln können Stoffe aus dem Wasser in ihrem Körper anreichern. Darum sind sie auch Anzeiger für Gewässerverschmutzung.',
  ),
  mu.classify(
    'nutzen',
    'Welchen Nutzen haben Muscheln? Ordne zu.',
    ['Nutzen für den Menschen', 'Nutzen für das Ökosystem'],
    [
      ['Miesmuscheln als Speise', 0],
      ['Zuchtperlen für Schmuck', 0],
      ['Reinigung des Wassers durch Filtern', 1],
      ['Nahrung für Enten und Fische', 1],
      ['Perlmutt für Knöpfe', 0],
      ['Muschelbänke als Lebensraum', 1],
    ],
    'Speise, Schmuck und Knöpfe nutzen dem Menschen. Wasserreinigung, Nahrung und Muschelbänke nutzen den Lebewesen im Gewässer.',
    'Muscheln erfüllen wichtige Aufgaben im Ökosystem. Der Mensch nutzt sie aber auch wirtschaftlich.',
  ),
  mu.text(
    'byssus',
    'Wie heißen die zähen Fäden, mit denen sich Miesmuscheln an Steinen festheften?',
    ['Byssusfäden', 'Byssus', 'Haftfäden', 'Byssusfaeden'],
    'Byssusfäden',
    'Die Fäden werden von einer Drüse am Fuß gebildet. Sie härten im Wasser aus.',
    'Miesmuscheln sind festgewachsen und können sich kaum fortbewegen. Sie sitzen in dichten Gruppen an Felsen.',
  ),
  mu.cloze(
    'filtrierer',
    'Ergänze den fehlenden Begriff.',
    'Muscheln ernähren sich als ___: Sie filtern kleine Teilchen aus dem Wasser.',
    [['Filtrierer', 'Filtrierern', 'Filtrierer']],
    'Muscheln sind Filtrierer. Sie leben von Plankton und Schwebstoffen.',
    'Diese Ernährungsweise hat sich bei vielen Wassertieren entwickelt, die sich nicht aktiv bewegen. Sie kommt auch bei Schwämmen und Seescheiden vor.',
  ),
  mu.classify(
    'koerperbau',
    'Besitzt eine Teichmuschel dieses Körperteil? Ordne zu.',
    ['Besitzt sie', 'Fehlt ihr'],
    [
      ['Kiemen', 0],
      ['Fuß', 0],
      ['Mantel', 0],
      ['Raspelzunge', 1],
      ['Fühler mit Augen', 1],
      ['Kopf', 1],
    ],
    'Muscheln haben Kiemen, Fuß und Mantel. Kopf, Fühler, Augen und Radula fehlen ihnen.',
    'Weil Muscheln Nahrung filtern, brauchen sie keinen Kopf zum Beuteerwerb. Das unterscheidet sie von Schnecken.',
  ),
  mu.curve(
    'algen-sinken',
    'In einem Aquarium mit Algen im Wasser werden Muscheln eingesetzt. Man misst täglich, wie trüb das Wasser ist.',
    {
      question:
        'Zeichne den Algengehalt im Wasser über 10 Tage, nachdem Muscheln eingesetzt wurden. Zu Beginn sind es in dieser Aufgabe 100 Einheiten.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Algengehalt (E)' },
      sample: cdSamplesFromFunction((t) => 100 * Math.exp(-0.3 * t) + 4, 0, 10, 21),
      features: [
        { type: 'startsAt', y: 100, tol: 12 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 10, minChange: 40 },
      ],
      solution: 'Eine fallende Kurve: Der Algengehalt sinkt, zuerst schnell, dann langsamer.',
      explanation: 'Die Muscheln filtern die Algen heraus. Je weniger Algen es gibt, desto langsamer sinkt der Gehalt.',
    },
  ),
  mu.mc(
    'geschlossen',
    'Eine lebende Muschel ist schwer zu öffnen, eine tote öffnet sich von selbst. Warum?',
    'Schließmuskeln halten die Klappen zu und erschlaffen im Tod',
    [
      'Tote Muscheln schrumpfen und lösen sich von der Schale',
      'Nur lebende Muscheln besitzen ein Schloss am Rand',
      'Das Wasser drückt die Schale von innen auf',
    ],
    'Zum Schließen ziehen die Muskeln die Klappen zusammen. Das Band öffnet die Schale, wenn die Kraft nachlässt.',
    'Muscheln, die roh geerntet werden, reagieren auf Berührung mit dem Schließen. Beim Kochen öffnen sich gesunde Muscheln, und geschlossen gebliebene werden nicht gegessen.',
  ),
)

// ═══ Wahlbereich Kopffüßer ══════════════════════════════════════════════════

const kf = bank('kopffuesser', 'Wikipedia: Kopffüßer', 'https://de.wikipedia.org/wiki/Kopff%C3%BC%C3%9Fer')

const KOPFFUESSER = gen(
  kf.match(
    'arten',
    'Welches Merkmal gehört zu welchem Kopffüßer? Ein Merkmal bleibt übrig.',
    ['Gemeiner Krake', 'Gemeiner Kalmar', 'Gemeine Sepia', 'Perlboot'],
    [
      'Acht Arme und kein Gehäuse',
      'Torpedoförmiger Körper mit zehn Armen',
      'Zehn Arme und ein kalkiger Rückenschulp im Körper',
      'Äußere gekammerte Schale',
    ],
    'Zwei Schalenklappen und ein Schloss',
    'Kopffüßer sind sehr verschieden gebaut. Nur das Perlboot trägt noch eine große äußere Schale.',
    'Die Kopffüßer bilden eine eigene Klasse der Weichtiere. Sie leben alle im Meer.',
  ),
  kf.classify(
    'armzahl',
    'Hat das Tier acht oder zehn Arme? Ordne zu.',
    ['Acht Arme', 'Zehn Arme'],
    [
      ['Gemeiner Krake', 0],
      ['Gemeine Sepia', 1],
      ['Gemeiner Kalmar', 1],
      ['Riesenkrake', 0],
      ['Blauringkrake', 0],
      ['Zwergtintenfisch', 1],
    ],
    'Kraken haben acht Arme, Sepien und Kalmare zehn, darunter zwei längere Fangarme.',
    'Die Anzahl der Arme ist ein wichtiges Bestimmungsmerkmal. Die Arme sitzen rund um den Kopf, daher der Name der Gruppe.',
  ),
  kf.cause(
    'anpassung',
    'Welche Aufgabe hat der Körperteil? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Trichter am Mantel', 'Wasser wird ausgestoßen und treibt das Tier zurück'],
      ['Tintenbeutel', 'Eine dunkle Wolke verwirrt Feinde'],
      ['Farbzellen in der Haut', 'Das Tier passt seine Farbe der Umgebung an'],
      ['Saugnäpfe an den Armen', 'Die Beute wird festgehalten'],
    ],
    ['Der Körper wird vor Austrocknung geschützt'],
    'Rückstoß, Tinte, Farbwechsel und Saugnäpfe helfen bei Fortbewegung, Flucht, Tarnung und Beutefang.',
    'Kopffüßer sind aktive Räuber im Meer. Ihre Körperteile sind besonders gut an schnelles Schwimmen und Jagen angepasst.',
  ),
  kf.sort(
    'rueckstoss',
    'Ordne die Schritte des Rückstoßschwimmens (erster Schritt zuerst).',
    [
      'Der Mantel füllt sich mit Wasser',
      'Die Mantelöffnung schließt sich',
      'Muskeln pressen das Wasser durch den Trichter',
      'Das Tier schießt in die Gegenrichtung',
    ],
    'Das Wasser wird mit Kraft aus dem Körper gestoßen. Nach dem Rückstoßprinzip bewegt sich das Tier in die Gegenrichtung.',
    'Der Trichter lässt sich in verschiedene Richtungen drehen. So steuert das Tier seine Bewegung.',
  ),
  kf.multi(
    'intelligenz',
    'Welche Beobachtungen zeigen, dass Kraken lernen können? Wähle alle richtigen.',
    [
      'Sie öffnen Schraubverschlüsse von Gläsern',
      'Sie finden den Weg durch ein einfaches Labyrinth',
      'Sie ändern ihr Verhalten nach Erfahrungen',
    ],
    ['Sie bauen Nester aus Zweigen wie Vögel', 'Sie verständigen sich mit Lauten wie Wale'],
    'Kraken lösen Aufgaben und merken sich Erfahrungen. Nester wie Vögel bauen sie nicht, und Laute zur Verständigung nutzen sie kaum.',
    'Kraken haben das größte Gehirn unter den wirbellosen Tieren. Forscher beobachten sie in Aquarien mit Versuchsaufgaben.',
  ),
  kf.mc(
    'fortbewegung-vergleich',
    'Wie unterscheiden sich Kopffüßer von Schnecken und Muscheln in der Fortbewegung?',
    'Sie schwimmen durch Rückstoß, Schnecken kriechen',
    [
      'Sie kriechen auf einem Schleimband wie die Schnecken',
      'Sie bewegen sich mit Flügeln durch das Wasser',
      'Sie sind wie Muscheln fest am Boden verwachsen',
    ],
    'Der Fuß der Kopffüßer wurde zu Armen und zum Trichter umgebildet. Dadurch sind sie schnelle Schwimmer geworden.',
    'Der Körperbau der Weichtiere ist bei den drei Gruppen sehr verschieden. Bei Kopffüßern führte das zu einem aktiven Leben als Räuber.',
  ),
  kf.text(
    'strecke',
    'Ein Tintenfisch schwimmt in dieser Aufgabe 4 Sekunden lang mit 3 Metern pro Sekunde. Wie viele Meter legt er zurück?',
    ['12', '12 m', '12 Meter'],
    '12 Meter',
    '3 m/s · 4 s = 12 m.',
    'Mit Rückstoß können Kopffüßer sehr schnell schwimmen. Die Strecke berechnet man aus Geschwindigkeit und Zeit.',
  ),
  kf.text(
    'saugnaepfe',
    'Ein Krake hat in dieser Aufgabe 8 Arme mit je 240 Saugnäpfen. Wie viele Saugnäpfe sind das insgesamt?',
    ['1920'],
    '1920 Saugnäpfe',
    '8 · 240 = 1920.',
    'Kraken besitzen an ihren Armen sehr viele Saugnäpfe. Damit können sie greifen, Dinge halten und schmecken.',
  ),
  kf.text(
    'tinte',
    'Wie heißt die dunkle Flüssigkeit, die Kopffüßer zur Verwirrung ihrer Feinde ausstoßen?',
    ['Tinte', 'Tintenwolke', 'Sepia'],
    'Tinte',
    'Die Tinte wird im Tintenbeutel gebildet. Im Wasser bildet sie eine dunkle Wolke, hinter der das Tier flüchtet.',
    'Viele Kopffüßer haben einen solchen Beutel. Er mündet in der Nähe des Trichters.',
  ),
  kf.cloze(
    'name',
    'Ergänze den fehlenden Begriff.',
    'Die Arme der Tintenfische sitzen rund um den Kopf. Deshalb nennt man die Tiere ___.',
    [['Kopffüßer', 'Kopffüsser']],
    'Der Fuß der Weichtiere ist bei diesen Tieren zu Armen am Kopf umgebildet.',
    'Der Name beschreibt den Körperbau der Tiere. Die Arme gehören zum Fuß der Weichtiere.',
  ),
  kf.sort(
    'fortpflanzung',
    'Ordne die Fortpflanzung eines Kraken (erster Schritt zuerst).',
    [
      'Das Männchen übergibt Samenpakete',
      'Das Weibchen legt Eier in eine Höhle',
      'Das Weibchen bewacht und belüftet die Eier',
      'Junge Kraken schlüpfen',
    ],
    'Nach der Paarung legt das Weibchen die Eier ab und schützt sie. Dann schlüpfen die Jungen.',
    'Kopffüßer betreiben teilweise Brutpflege. Bei Kraken bewacht das Weibchen die Eier.',
  ),
  kf.match(
    'vorteil',
    'Welche Anpassung bringt welchen Vorteil? Ein Vorteil bleibt übrig.',
    ['Farbwechsel der Haut', 'Torpedoförmiger Körper', 'Saugnäpfe', 'Schulp der Sepia'],
    [
      'Tarnung vor Feinden und Beute',
      'Schnelles Schwimmen mit wenig Widerstand',
      'Sicheres Greifen und Festhalten',
      'Regelung des Auftriebs im Wasser',
    ],
    'Schutz vor Austrocknung',
    'Die Anpassungen helfen den Tieren beim Überleben im Meer. Jede erfüllt eine eigene Aufgabe.',
    'Kopffüßer leben in unterschiedlichen Tiefen. Ihre Anpassungen helfen ihnen in jedem Lebensraum.',
  ),
  kf.classify(
    'vergleich-klassen',
    'Zu welcher Gruppe der Weichtiere gehört die Aussage? Ordne zu.',
    ['Schnecken', 'Muscheln', 'Kopffüßer'],
    [
      ['Kriecht auf einer Fußsohle', 0],
      ['Besitzt zwei Schalenklappen', 1],
      ['Stößt Wasser aus einem Trichter aus', 2],
      ['Filtert Plankton aus dem Wasser', 1],
      ['Raspelt Nahrung, hat meist ein Gehäuse', 0],
      ['Besitzt einen Tintenbeutel', 2],
    ],
    'Jede Gruppe hat ein eigenes Merkmal: Kriechsohle bei Schnecken, zwei Klappen bei Muscheln, Trichter und Tinte bei Kopffüßern.',
    'Der Vergleich zeigt die Vielfalt der Weichtiere. Aus demselben Grundbauplan haben sich völlig verschiedene Lebensformen entwickelt.',
  ),
  kf.mc(
    'kein-fisch',
    'Tintenfische sind keine Fische. Warum?',
    'Sie sind Weichtiere ohne Wirbelsäule',
    [
      'Sie leben ausschließlich an Land',
      'Sie haben Flügel statt Flossen am Körper',
      'Sie haben ein Innenskelett aus Knochen',
    ],
    'Tintenfische gehören zu den Weichtieren und sind wirbellos. Fische haben dagegen eine Wirbelsäule.',
    'Namen in der Umgangssprache führen oft in die Irre. Fachleute ordnen Tiere nach ihrem Körperbau.',
  ),
)

// ═══ Wahlbereich Pflanzen helfen heilen ═════════════════════════════════════

const he = bank('heilen', 'Wikipedia: Heilpflanze', 'https://de.wikipedia.org/wiki/Heilpflanze')

const HEILEN = gen(
  he.match(
    'anwendung',
    'Wofür wird die Heilpflanze traditionell verwendet? Eine Anwendung bleibt übrig.',
    ['Kamille', 'Salbei', 'Spitzwegerich', 'Baldrian'],
    [
      'Tee bei Magenbeschwerden und Entzündungen',
      'Gurgeln bei Halsschmerzen',
      'Saft bei Husten, Blätter auf Insektenstichen',
      'Wurzel als beruhigendes Mittel',
    ],
    'Sofortige Heilung aller Krankheiten',
    'Heilpflanzen werden seit Jahrhunderten genutzt. Sie ersetzen aber bei ernsten Erkrankungen keinen Arzt.',
    'Wirkstoffe der Pflanzen können lindern und helfen, haben aber auch Nebenwirkungen. Dosierung und richtige Anwendung sind entscheidend.',
  ),
  he.classify(
    'pflanzenteil',
    'Welcher Pflanzenteil wird verwendet? Ordne zu.',
    ['Blüten', 'Blätter', 'Wurzel'],
    [
      ['Kamille', 0],
      ['Pfefferminze', 1],
      ['Baldrian', 2],
      ['Ringelblume', 0],
      ['Spitzwegerich', 1],
      ['Salbei', 1],
    ],
    'Von Kamille und Ringelblume nutzt man die Blüten, von Pfefferminze, Spitzwegerich und Salbei die Blätter, von Baldrian die Wurzel.',
    'Je nach Art sammelt man unterschiedliche Pflanzenteile. Der Zeitpunkt des Sammelns beeinflusst den Wirkstoffgehalt.',
  ),
  he.cause(
    'wirkstoffe',
    'Welche Wirkung haben die Inhaltsstoffe? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Ätherische Öle der Pfefferminze', 'Entspannen die Muskeln von Magen und Darm'],
      ['Schleimstoffe des Spitzwegerichs', 'Lindern Reizungen im Hals'],
      ['Salicin der Weidenrinde', 'Wirkt schmerzstillend'],
      ['Bitterstoffe', 'Regen die Verdauungssäfte an'],
    ],
    ['Färben das Wasser dauerhaft grün'],
    'Inhaltsstoffe wirken auf verschiedene Weise. Aus der Rinde der Weide wurde später der Wirkstoff für Aspirin entwickelt.',
    'Pflanzen bilden viele Wirkstoffe zum Schutz vor Fressfeinden. Der Mensch kann manche davon als Medizin nutzen.',
  ),
  he.sort(
    'tee',
    'Ordne die Schritte bei der Zubereitung eines Kräutertees (erster Schritt zuerst).',
    [
      'Die Pflanzenteile abmessen',
      'Mit kochendem Wasser übergießen',
      'Zugedeckt einige Minuten ziehen lassen',
      'Den Tee abseihen',
    ],
    'Beim Aufguss lösen sich die Wirkstoffe im heißen Wasser. Zugedeckt gehen ätherische Öle nicht verloren.',
    'Ein Aufguss ist die einfachste Zubereitung. Er eignet sich für Blüten und Blätter.',
  ),
  he.multi(
    'sammeln',
    'Welche Regeln gelten beim Sammeln von Heilpflanzen? Wähle alle richtigen.',
    [
      'Pflanzen sammeln, die man sicher bestimmen kann',
      'Nicht an stark befahrenen Straßen sammeln',
      'Geschützte Arten stehen lassen',
    ],
    ['Ganze Bestände mitnehmen', 'Alle ähnlich aussehenden Pflanzen einsammeln'],
    'Man sammelt nur sichere Arten, an sauberen Orten und schont die Bestände. Verwechslungen können gefährlich sein.',
    'Viele Heilpflanzen haben giftige Doppelgänger. Wer sammelt, muss die Pflanze genau kennen.',
  ),
  he.mc(
    'fingerhut',
    'Der Rote Fingerhut enthält Stoffe, die dem Herzen helfen können. Warum sammelt man ihn trotzdem nicht für Tee?',
    'Alle Teile sind stark giftig',
    [
      'Er schmeckt viel zu bitter für einen Tee',
      'Er wächst nur im kalten Hochgebirge',
      'Er enthält überhaupt keine Wirkstoffe',
    ],
    'Der Fingerhut ist eine wertvolle Arzneipflanze, aber auch eine der giftigsten Pflanzen unserer Wälder. Er wird nur von Fachleuten verarbeitet.',
    'Zwischen Heilwirkung und Giftwirkung entscheidet oft die Menge. Das gilt für viele Pflanzenstoffe.',
  ),
  he.classify(
    'giftig',
    'Ist die Pflanze als Tee geeignet oder giftig? Ordne zu.',
    ['Als Tee geeignet', 'Giftig'],
    [
      ['Kamille', 0],
      ['Fingerhut', 1],
      ['Pfefferminze', 0],
      ['Herbstzeitlose', 1],
      ['Thymian', 0],
      ['Maiglöckchen', 1],
    ],
    'Kamille, Pfefferminze und Thymian eignen sich für Tee. Fingerhut, Herbstzeitlose und Maiglöckchen sind giftig.',
    'Auch bei hübschen Pflanzen im Garten oder Wald ist Vorsicht geboten. Kinder sollten keine unbekannten Pflanzen essen.',
  ),
  he.text(
    'weide',
    'Aus der Rinde welcher Baumart gewann man ursprünglich den Wirkstoff, aus dem später Aspirin entwickelt wurde?',
    ['Weide', 'Weiden', 'Silberweide', 'Weidenrinde'],
    'Weide',
    'In der Weidenrinde steckt Salicin, das im Körper schmerzlindernd wirkt. Daraus entwickelte man später Acetylsalicylsäure.',
    'Viele Medikamente gehen auf Pflanzenstoffe zurück. Heute stellt man Wirkstoffe oft künstlich im Labor her.',
  ),
  he.cloze(
    'wirkstoffe-begriff',
    'Ergänze den fehlenden Begriff.',
    'Stoffe aus Pflanzen, die im Körper eine Wirkung haben, nennt man ___.',
    [['Wirkstoffe', 'Wirkstoff', 'Inhaltsstoffe']],
    'Die Wirkstoffe sind für die Heilwirkung verantwortlich.',
    'Pflanzen enthalten sehr viele verschiedene Stoffe. Nur einige davon haben eine Wirkung auf den Menschen.',
  ),
  he.match(
    'merkmale',
    'Woran erkennt man die Pflanze? Ein Merkmal bleibt übrig.',
    ['Echte Kamille', 'Spitzwegerich', 'Pfefferminze', 'Ringelblume'],
    [
      'Weiße Zungenblüten, gelber hohler Blütenboden, würziger Duft',
      'Lanzettliche Blätter mit parallelen Nerven in einer Rosette',
      'Vierkantiger Stängel und Minzgeruch',
      'Orange Blüten und etwas klebrige Blätter',
    ],
    'Rote Beeren und glänzende schwarze Samen',
    'Wer sammelt, muss die Pflanzen sicher erkennen. Dazu helfen Bestimmungsbücher oder Apps, die man mit Merkmalen abgleicht.',
    'Wichtige Merkmale sind Blattform, Blütenfarbe, Geruch und Standort. Eine einzige Eigenschaft reicht zur sicheren Bestimmung nicht aus.',
  ),
  he.mc(
    'arztbesuch',
    'Ein Kind hat seit mehreren Tagen hohes Fieber. Was ist am sinnvollsten?',
    'Zum Arzt gehen, Kräutertee kann allenfalls unterstützen',
    [
      'Nur Kräutertee trinken und abwarten',
      'Eine unbekannte Pflanze aus dem Garten kochen',
      'Alle Heilpflanzen gleichzeitig verwenden',
    ],
    'Heilpflanzen können leichte Beschwerden lindern. Bei starken oder lange andauernden Beschwerden braucht man ärztliche Hilfe.',
    'Auch natürliche Mittel haben Nebenwirkungen und können sich mit Medikamenten vertragen oder nicht. Deshalb ist Vorsicht wichtig.',
  ),
  he.match(
    'zubereitung',
    'Welche Zubereitung passt zu welcher Beschreibung? Eine Beschreibung bleibt übrig.',
    ['Aufguss', 'Salbe', 'Tinktur', 'Umschlag'],
    [
      'Pflanzenteile werden mit heißem Wasser übergossen',
      'Pflanzenauszug in Fett oder Öl',
      'Pflanzenauszug in Alkohol',
      'Feuchtes Tuch mit Pflanzenteilen auf der Haut',
    ],
    'Pflanze roh essen',
    'Aus Heilpflanzen stellt man verschiedene Arzneiformen her. Welche man wählt, hängt von der Pflanze und der Anwendung ab.',
    'Je nach Wirkstoff löst sich der Stoff am besten in Wasser, Öl oder Alkohol. Daraus ergeben sich die verschiedenen Zubereitungen.',
  ),
  he.classify(
    'wirkung',
    'Wofür wird die Pflanze hauptsächlich verwendet? Ordne zu.',
    ['Beruhigen', 'Husten und Hals', 'Haut und Wunden'],
    [
      ['Baldrian', 0],
      ['Thymian', 1],
      ['Ringelblume', 2],
      ['Melisse', 0],
      ['Spitzwegerich', 1],
      ['Arnika', 2],
    ],
    'Baldrian und Melisse beruhigen, Thymian und Spitzwegerich helfen bei Husten, Ringelblume und Arnika bei Haut und Prellungen.',
    'Jede Heilpflanze hat ein Hauptanwendungsgebiet. Das hängt mit den enthaltenen Wirkstoffen zusammen.',
  ),
  he.sort(
    'trocknen',
    'Ordne die Schritte beim Trocknen und Lagern von Heilkräutern (erster Schritt zuerst).',
    [
      'An einem trockenen Tag nach Abtrocknen des Taus sammeln',
      'Locker bündeln und kopfüber aufhängen',
      'An einem luftigen, schattigen Ort trocknen lassen',
      'Trocken in dunklen Gläsern aufbewahren',
    ],
    'Trockene Pflanzen sammelt man ohne Tau. Danach trocknet man sie im Schatten und lagert sie dunkel und trocken.',
    'Zu viel Sonne zerstört ätherische Öle. Feuchte Kräuter können schimmeln.',
  ),
)

// ═══ Wahlbereich Leben in der Pfütze ════════════════════════════════════════

const pf = bank('pfuetze', 'Wikipedia: Plankton', 'https://de.wikipedia.org/wiki/Plankton')

const PFUETZE = gen(
  pf.img(
    'bild-krebse',
    'Beschrifte die beiden Kleinstkrebse aus dem Wassertropfen der Pfütze.',
    POND_PLANKTON_ASSET,
    ['wasserfloh', 'huepferling'],
    ['Pantoffeltierchen', 'Rädertierchen'],
    'Der Wasserfloh ist ein durchsichtiger Krebs mit zweiklappiger Schale. Der Hüpferling hat einen birnenförmigen Körper.',
    'Beide Tiere gehören zu den Krebstieren und schweben im Wasser. Sie sind wichtige Nahrung für Fische und Kaulquappen.',
  ),
  pf.match(
    'bewegung',
    'Wie bewegt sich das Kleinstlebewesen? Eine Bewegungsart bleibt übrig.',
    ['Pantoffeltierchen', 'Amöbe', 'Augentierchen', 'Wasserfloh'],
    [
      'Wimpern schlagen im Takt',
      'Bildet Scheinfüßchen und fließt vorwärts',
      'Eine Geißel zieht oder schiebt',
      'Große Ruderantennen bewegen sich ruckartig',
    ],
    'Muskelfuß mit Schleim',
    'Kleinstlebewesen haben sehr unterschiedliche Bewegungsorgane. Man erkennt sie am Mikroskop gut an ihrer Bewegung.',
    'Im Wassertropfen findet man verschiedene Bewegungsweisen. Die Tiere sind meist durchsichtig und gut zu beobachten.',
  ),
  pf.classify(
    'einzeller-vielzeller',
    'Ist das Lebewesen aus einer Zelle oder aus vielen Zellen aufgebaut? Ordne zu.',
    ['Einzeller', 'Vielzeller'],
    [
      ['Pantoffeltierchen', 0],
      ['Wasserfloh', 1],
      ['Amöbe', 0],
      ['Rädertierchen', 1],
      ['Augentierchen', 0],
      ['Mückenlarve', 1],
    ],
    'Pantoffeltierchen, Amöbe und Augentierchen sind einzellig. Wasserfloh, Rädertierchen und Mückenlarve bestehen aus vielen Zellen.',
    'Im Wassertropfen leben Einzeller und kleine Vielzeller nebeneinander. Man unterscheidet sie unter dem Mikroskop an Größe und Bau.',
  ),
  pf.classify(
    'rolle',
    'Ist das Lebewesen Produzent oder Konsument? Ordne zu.',
    ['Produzent', 'Konsument'],
    [
      ['Grünalge', 0],
      ['Wasserfloh', 1],
      ['Wasserpest', 0],
      ['Libellenlarve', 1],
      ['Pantoffeltierchen', 1],
      ['Rückenschwimmer', 1],
    ],
    'Algen und Wasserpest betreiben Fotosynthese. Wasserfloh, Libellenlarve, Pantoffeltierchen und Rückenschwimmer ernähren sich von anderen Lebewesen.',
    'Auch in kleinen Gewässern gibt es Nahrungsbeziehungen. Pflanzen und Algen bilden die Grundlage.',
  ),
  pf.food(
    'kette-teich',
    'Auch in einem kleinen Gewässer ernähren sich Lebewesen voneinander. Algen stehen am Anfang vieler Ketten.',
    {
      question: 'Zeichne die Nahrungskette eines Tümpels mit diesen vier Lebewesen.',
      variant: 'chain',
      nodes: [
        { id: 'alge', label: 'Grünalge' },
        { id: 'floh', label: 'Wasserfloh' },
        { id: 'molch', label: 'Teichmolch' },
        { id: 'natter', label: 'Ringelnatter' },
      ],
      solution: 'Grünalge → Wasserfloh → Teichmolch → Ringelnatter',
      explanation: 'Der Wasserfloh frisst Algen, der Teichmolch frisst Wasserflöhe und die Ringelnatter erbeutet Molche.',
    },
  ),
  pf.cause(
    'bedingungen',
    'Welche Folge hat die Bedingung für Lebewesen in der Pfütze? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die Pfütze trocknet aus', 'Manche Einzeller bilden widerstandsfähige Dauerformen'],
      ['Wenig Wasser, viel Sonne', 'Die Wassertemperatur schwankt stark'],
      ['Sonnenlicht fällt ins Wasser', 'Algen wachsen und bilden Sauerstoff'],
      ['Im warmen Wasser fehlt Sauerstoff', 'Die Mückenlarve atmet über ein Atemrohr an der Oberfläche'],
    ],
    ['Fische wandern aus dem Meer ein'],
    'Pfützen und Tümpel verändern sich schnell. Die Lebewesen sind an Austrocknung und große Temperaturschwankungen angepasst.',
    'In kleinen Gewässern sind die Lebensbedingungen oft extrem. Dennoch findet man dort viele Arten.',
  ),
  pf.mc(
    'pfuetze-teich',
    'Wodurch unterscheidet sich eine Pfütze von einem Teich?',
    'Sie ist flach und trocknet zeitweise aus',
    [
      'Sie enthält immer Salzwasser aus dem Meer',
      'Sie ist viel tiefer als ein ganzer Teich',
      'Sie hat immer einen Zufluss aus einem Bach',
    ],
    'Eine Pfütze ist ein vorübergehendes Gewässer. Ein Teich hält dauerhaft Wasser und bietet stabilere Bedingungen.',
    'Kleine Gewässer sind wichtige Lebensräume für Amphibien und Insekten. Sie werden in der Landschaft immer seltener.',
  ),
  pf.multi(
    'wassertropfen',
    'Was kann man unter dem Mikroskop in einem Wassertropfen aus einer Pfütze finden? Wähle alle richtigen.',
    ['Einzellige Algen', 'Pantoffeltierchen', 'Wasserflöhe'],
    ['Forellen', 'Seesterne'],
    'Im Wassertropfen findet man Algen, Einzeller und kleine Krebse. Forellen und Seesterne sind viel zu groß oder leben im Meer.',
    'Ein einziger Tropfen kann Hunderte Kleinstlebewesen enthalten. Man erkennt sie meist nur durch ihre Bewegung.',
  ),
  pf.text(
    'groesse',
    'Ein Pantoffeltierchen erscheint bei 100-facher Vergrößerung 20 mm lang. Wie lang ist es in Wirklichkeit in Mikrometern? (1 mm = 1000 µm; Zahl eingeben)',
    ['200', '200 µm', '200µm', '200 Mikrometer', '200 um'],
    '200 µm',
    '20 mm : 100 = 0,2 mm. Das sind 200 µm.',
    'Einzeller sind oft nur Bruchteile eines Millimeters lang. Mit bloßem Auge sind sie kaum zu erkennen.',
  ),
  pf.text(
    'wimpern',
    'Wie heißen die vielen feinen Härchen, mit denen sich das Pantoffeltierchen fortbewegt?',
    ['Wimpern', 'Wimper', 'Cilien', 'Zilien'],
    'Wimpern',
    'Das Pantoffeltierchen trägt auf seiner Oberfläche viele Wimpern. Sie schlagen wellenförmig und treiben es voran.',
    'Das Pantoffeltierchen gehört zu den Einzellern und ernährt sich von Bakterien, die es in eine Mundöffnung strudelt. Es wird etwa einen Fünftelmillimeter lang.',
  ),
  pf.cloze(
    'plankton',
    'Ergänze den fehlenden Begriff.',
    'Kleinstlebewesen, die frei im Wasser schweben, bezeichnet man als ___.',
    [['Plankton']],
    'Plankton umfasst winzige Algen und Tiere, die mit der Strömung treiben.',
    'Diese Lebewesen treiben frei im Wasser und werden von der Strömung getragen. Man fängt sie mit sehr feinen Netzen.',
  ),
  pf.sort(
    'groesse-reihe',
    'Ordne die Lebewesen nach ihrer Körpergröße (das kleinste zuerst).',
    ['Bakterium', 'Pantoffeltierchen', 'Wasserfloh', 'Kaulquappe'],
    'Bakterien sind die kleinsten Lebewesen dieser Reihe. Ein Wasserfloh ist mit bloßem Auge erkennbar, eine Kaulquappe noch größer.',
    'Die Größenunterschiede im Wasser sind enorm. Sie reichen von Bakterien bis zu großen Wirbeltieren.',
  ),
  pf.match(
    'bestimmung',
    'Welche Beschreibung passt zu welchem Tier? Eine Beschreibung bleibt übrig.',
    ['Wasserfloh', 'Hüpferling', 'Mückenlarve', 'Rädertierchen'],
    [
      'Durchsichtiger Körper in zweiklappiger Schale mit Ruderantennen',
      'Birnenförmiger Körper mit einem Auge und zwei Eiersäckchen',
      'Langgestreckt, hängt mit Atemrohr an der Wasseroberfläche',
      'Wimpernkranz am Vorderende, der wie ein Rädchen aussieht',
    ],
    'Schneckenhaus mit Fühlern',
    'Zum Bestimmen vergleicht man Körperform und Merkmale mit Abbildungen oder einem Bestimmungsschlüssel.',
    'Kleine Wassertiere sind oft durchsichtig. Man erkennt sie am besten unter dem Mikroskop.',
  ),
  pf.mc(
    'algen-brauchen',
    'Grünalgen in der Pfütze wachsen gut. Was brauchen sie dazu?',
    'Licht, Wasser, Kohlenstoffdioxid und Salze',
    [
      'Nur Dunkelheit und tiefe Kälte im Winter',
      'Fleisch und Blut von Kleintieren',
      'Sauerstoff als einzige Nahrung im Wasser',
    ],
    'Algen betreiben Fotosynthese und bauen daraus ihre Nährstoffe auf. Dafür benötigen sie Licht und gelöste Stoffe.',
    'Algen sind die Grundlage vieler Nahrungsketten im Wasser. Sie bilden außerdem Sauerstoff.',
  ),
)

// ═══ Export ══════════════════════════════════════════════════════════════════

export const BIOLOGIE_K6_NEU_ERG_C_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k6-lb4-wald__neu': WALD,
  'bi-k6-lb4-nahrung__neu': NAHRUNG,
  'bi-k6-lb4-sporempflanzen': SPOREN,
  'bi-k6-lb4-waldschutz': WALDSCHUTZ,
  'bi-k6-lb5-zellen__neu': ZELLEN,
  'bi-k6-lb5-mikroskop__neu': MIKROSKOP,
  'bi-k6-lb5-zelltheorie': ZELLTHEORIE,
  'bi-k6-lb5-organellen-energie': ORGANELLEN,
  'bi-k6-lbw-spinnen__neu': SPINNEN,
  'bi-k6-lbw-weichtiere__neu': WEICHTIERE,
  'bi-k6-lbw-schnecken__neu': SCHNECKEN,
  'bi-k6-lbw-muscheln__neu': MUSCHELN,
  'bi-k6-lbw-kopffuesser__neu': KOPFFUESSER,
  'bi-k6-lbw-heilen__neu': HEILEN,
  'bi-k6-lbw-pfuetze__neu': PFUETZE,
}
