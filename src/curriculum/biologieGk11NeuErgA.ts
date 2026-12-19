/**
 * Biologie Jahrgangsstufe 11 Grundkurs (Gymnasium Sachsen), Lernbereich 1, Ergänzung A:
 * neue, handgeschriebene Aufgaben für Zellen, Organellen, Gewebe, Osmose, Transport und Wassertransport.
 * Die Themen Mikroskop-Praktikum, Genregulation, Replikation, Proteinbiosynthese und Enzyme
 * stehen in `biologieGk11NeuErgA2.ts` (nutzt den Werkzeugkasten `bank` aus dieser Datei).
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * Bilder: nur vorhandene Commons-Dateien (Zelle, Bakterium, Laubblatt), Quellen in `public/anatomy/ATTRIBUTION.md`.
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
import type { AnatomyAsset, AnatomySlotDef } from './anatomyAssets'
import { LEAF_CROSS_SECTION_ASSET } from './anatomyAssetsK6'
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, textTask, valueTask } from './taskHelpers'
import { curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import { microscopeTask, type MicroscopeTaskInput } from './microscopeTaskHelpers'
import { sequenceTask, type SequenceTaskInput } from './sequenceTaskHelpers'
import type { Task, Topic } from './types'

export type Gen = (rng: Rng) => Task

// ═══ Bilder (vorhandene Dateien, Geometrie wie in den K6/K7/K9-Dateien) ══════

const cellSlot = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): AnatomySlotDef => ({
  id,
  x,
  y,
  targetX,
  targetY,
  label,
  functionDe: label,
  wissen: label,
  concept: `bio:gk11:ergA:bild:${id}`,
})

/** Pflanzenzelle mit Nummern 1 bis 7 (domdomegg, CC BY 4.0). */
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
    cellSlot('zellplasma', 'Zellplasma', 11, 31.9, 32.4, 31.9),
    cellSlot('zellkern', 'Zellkern', 11, 38.9, 39.6, 38.9),
    cellSlot('zellmembran', 'Zellmembran', 11, 45.9, 26.3, 45.9),
    cellSlot('zellwand', 'Zellwand', 11, 52.9, 24.7, 52.9),
    cellSlot('mitochondrium', 'Mitochondrium', 11, 63.3, 46.0, 63.3),
    cellSlot('vakuole', 'Vakuole', 11, 70.3, 59.9, 70.3),
    cellSlot('chloroplast', 'Chloroplast', 11, 77.3, 32.6, 77.3),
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
    cellSlot('zellplasma', 'Zellplasma', 7, 31.6, 27.9, 31.6),
    cellSlot('zellkern', 'Zellkern', 7, 38.8, 37.7, 38.8),
    cellSlot('zellmembran', 'Zellmembran', 7, 45.9, 13.8, 45.9),
    cellSlot('mitochondrium', 'Mitochondrium', 7, 63.7, 44.7, 63.7),
  ],
}

/** Bakterium (Stäbchen mit Kapsel), Nummern 1,3,5,8,9,10,11 (domdomegg, CC BY 4.0). */
const BACTERIUM_ASSET: AnatomyAsset = {
  id: 'bacterium-numbers',
  imageSrc: '/anatomy/bacterium-numbers.svg',
  imageAlt: 'Vereinfachte Bakterienzelle im Längsschnitt, Bauteile mit den Nummern 1, 3, 5, 8, 9, 10 und 11 markiert',
  attribution:
    'domdomegg: „Simple diagram of bacterium (numbers)“. Wikimedia Commons, CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/ · https://commons.wikimedia.org/wiki/File:Simple_diagram_of_bacterium_(numbers).svg (Datei unverändert, Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Bakterien',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Bakterien',
  distractors: [],
  slots: [
    cellSlot('plasma', 'Zellplasma', 16, 30.5, 45.3, 30.3),
    cellSlot('membran', 'Zellmembran', 16, 36.9, 36.2, 36.6),
    cellSlot('wand', 'Zellwand', 16, 43.3, 34.4, 43.3),
    cellSlot('kapsel', 'Kapsel', 16, 49.6, 30.9, 49.4),
    cellSlot('nucleoid', 'Nucleoid', 16, 62.4, 63.8, 62.2),
    cellSlot('plasmid', 'Plasmid', 16, 68.8, 50.3, 68.8),
    cellSlot('geissel', 'Geißel', 16, 87.9, 60.9, 87.9),
  ],
}

// ═══ Werkzeugkasten je Thema (auch von Erg A2 genutzt) ═══════════════════════

/** `code` = kurzer Themenname für die Identitäten. */
export function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:gk11:erg:${code}:${k}`
  const fact = (k: string) => id(k.split('~')[0]!)
  const fw = (t: string) => bioFw(t, quelle, url)
  const ids = (k: string) => ({ dedupeKey: id(k), contentIds: [fact(k)] })
  const withIds = (t: Task, k: string): Task => ({ ...t, ...ids(k) })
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
          k,
        ),
    cause:
      (
        k: string,
        q: string,
        pairs: Array<[string, string]>,
        distractorEffects: string[],
        e: string,
        w: string,
        titles?: { left: string; right: string },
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
          ...(titles ? { leftTitle: titles.left, rightTitle: titles.right } : {}),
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
    seq:
      (k: string, w: string, input: Omit<SequenceTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...sequenceTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    mic:
      (k: string, w: string, input: Omit<MicroscopeTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...microscopeTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    /** Kurze Eingabe (Wort): `accepted` = akzeptierte Antworten. */
    text:
      (k: string, q: string, accepted: string[], solution: string, e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution, explanation: e, fachwissen: fw(w), ...ids(k) }),
    /** Rechenaufgabe: Zahl (integer oder decimal). */
    calc:
      (k: string, q: string, value: number, unit: string, solution: string, e: string, w: string): Gen =>
      () =>
        ({
          ...valueTask({
            question: q,
            answerKind: Number.isInteger(value) ? 'integer' : 'decimal',
            value,
            unit,
            solution,
            explanation: e,
            fachwissen: fw(w),
            dedupeKey: id(k),
          }),
          contentIds: [fact(k)],
        }) as Task,
    /** Bildbeschriftung: `slotIds` wählt die Felder, `distractors` sind überzählige Bezeichnungen. */
    img:
      (
        k: string,
        q: string,
        asset: AnatomyAsset,
        slotIds: string[],
        distractors: string[],
        e: string,
        w: string,
        instruction = 'Ziehe die Bezeichnungen in die Felder.',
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
          instruction,
          rng,
          ...ids(k),
        })
      },
  }
}

export const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

/** Stützpunkte einer Referenzkurve. */
export const pts = (...p: Array<[number, number]>): Array<[number, number]> => p

// ═══ Zellen, Gewebe und Organe (bi-gk11-lb1-zellen__neu) ═════════════════════

const zl = bank('zellen', 'Wikipedia: Zelle (Biologie)', 'https://de.wikipedia.org/wiki/Zelle_(Biologie)')

const ZELLEN = gen(
  zl.sort(
    'ebenen-mensch',
    'Ordne die Organisationsstufen des menschlichen Körpers vom Einfachen zum Komplexen.',
    ['Herzmuskelzelle', 'Herzmuskelgewebe', 'Herz', 'Herz-Kreislauf-System', 'Mensch'],
    'Gleichartig differenzierte Zellen bilden ein Gewebe, mehrere Gewebe ein Organ, mehrere Organe ein Organsystem. Alle Organsysteme zusammen bilden den Organismus.',
    'Vielzellige Lebewesen sind in Ebenen gegliedert, auf denen jeweils neue Leistungen auftreten. Eine einzelne Zelle kann nicht, was ein Organ leistet.',
  ),
  zl.classify(
    'stufen-mensch',
    'Auf welcher Organisationsstufe steht das Beispiel? Ordne zu.',
    ['Zelle', 'Gewebe', 'Organ'],
    [
      ['Erythrocyt', 0],
      ['Nervenzelle', 0],
      ['Oberhautepithel', 1],
      ['Fettgewebe', 1],
      ['Niere', 2],
      ['Magen', 2],
    ],
    'Erythrocyt und Nervenzelle sind einzelne Zellen. Oberhautepithel und Fettgewebe sind Verbände gleichartiger Zellen. Niere und Magen bestehen aus mehreren Geweben.',
    'Organisationsstufen lassen sich daran unterscheiden, ob ein Beispiel aus einem Zelltyp, aus gleichartigen Zellen mit gemeinsamer Aufgabe oder aus mehreren Geweben besteht. Je höher die Stufe, desto komplexer sind die Leistungen.',
  ),
  zl.classify(
    'stufen-pflanze',
    'Auf welcher Organisationsstufe steht das Beispiel einer Blütenpflanze? Ordne zu.',
    ['Zelle', 'Gewebe', 'Organ'],
    [
      ['Schließzelle', 0],
      ['Wurzelhaarzelle', 0],
      ['Palisadengewebe', 1],
      ['Xylem', 1],
      ['Laubblatt', 2],
      ['Sprossachse', 2],
    ],
    'Schließzelle und Wurzelhaarzelle sind einzelne spezialisierte Zellen. Palisadengewebe und Xylem sind Zellverbände. Laubblatt und Sprossachse sind Organe aus verschiedenen Geweben.',
    'Auch Pflanzen sind hierarchisch aus Bausteinen verschiedener Größe aufgebaut. Je höher die Stufe, desto mehr unterschiedliche Bestandteile wirken zusammen.',
  ),
  zl.match(
    'zelltyp-bau',
    'Welche Besonderheit passt zu welchem Zelltyp? Ordne zu. Eine Besonderheit passt zu keinem.',
    ['Erythrocyt des Menschen', 'Herzmuskelzelle', 'Schließzelle', 'Zelle einer Speicheldrüse'],
    [
      'Reif ohne Zellkern, Raum für viel Hämoglobin',
      'Sehr viele Mitochondrien für den hohen ATP-Bedarf',
      'Ungleich verdickte Zellwände, Form ändert sich mit dem Turgor',
      'Ausgeprägtes raues ER und Golgi-Apparat für die Sekretbildung',
    ],
    'Zellwand aus Lignin mit Tüpfeln, die Zelle ist tot',
    'Die Form und die Ausstattung einer Zelle hängen eng mit ihrer Aufgabe zusammen. Aus dem Bau lässt sich oft auf die Funktion schließen.',
    'Differenzierte Zellen besitzen alle dieselben Gene, nutzen aber nur einen Teil davon. Das Ergebnis ist ein typischer Bau, der zur Aufgabe passt.',
  ),
  zl.mc(
    'em-aufloesung',
    'Ribosomen sind nur im Elektronenmikroskop zu erkennen, im Lichtmikroskop jedoch nicht. Wie ist das zu erklären?',
    'Elektronenstrahlen haben eine kleinere Wellenlänge als Licht, die Auflösung ist höher.',
    [
      'Das Elektronenmikroskop vergrößert nur stärker, das Auflösungsvermögen ist gleich.',
      'Ribosomen sind im Lichtmikroskop zu stark gefärbt und überstrahlt.',
      'Im Elektronenmikroskop werden lebende Zellen in Wasser betrachtet.',
    ],
    'Entscheidend ist nicht die Vergrößerung, sondern das Auflösungsvermögen. Es hängt von der Wellenlänge der Strahlung ab.',
    'Das Auflösungsvermögen ist der kleinste Abstand, bei dem zwei Punkte noch getrennt erscheinen. Beim Lichtmikroskop liegt diese Grenze bei etwa 0,2 Mikrometern.',
  ),
  zl.multi(
    'em-strukturen',
    'Welche Strukturen lassen sich erst im Elektronenmikroskop erkennen? Wähle alle zutreffenden aus.',
    ['Ribosomen', 'Cristae im Mitochondrium', 'Aufbau der Zellmembran als Doppelschicht'],
    ['Zellwand einer Pflanzenzelle', 'Zellkern', 'Große Zellsaftvakuole'],
    'Ribosomen, Cristae und der Membranaufbau liegen unter der Auflösungsgrenze des Lichtmikroskops. Zellwand, Zellkern und große Vakuole sind schon mit Licht sichtbar.',
    'Das Lichtmikroskop löst Strukturen ab etwa 0,2 Mikrometern auf. Zellkern und Zellwand sind dafür groß genug, viele Feinstrukturen sind es nicht.',
  ),
  zl.calc(
    'em-bild-groesse',
    'Auf einer elektronenmikroskopischen Aufnahme misst eine Zelle 4,5 cm. Die Vergrößerung beträgt 3000-fach (in dieser Aufgabe gegeben). Wie groß ist die Zelle in Wirklichkeit? Gib die Länge in Mikrometern an.',
    15,
    'µm',
    '4,5 cm = 45 000 µm; 45 000 µm : 3000 = 15 µm',
    'Die Bildgröße wird durch die Vergrößerung geteilt. Zuerst rechnet man 4,5 cm in Mikrometer um: 45 000 µm.',
    'Die Vergrößerung ist das Verhältnis von Bildgröße zu tatsächlicher Größe. Zellen sind meist nur wenige bis einige Dutzend Mikrometer groß.',
  ),
  zl.calc(
    'oberflaeche-volumen',
    'Eine würfelförmige Modellzelle hat 10 µm Kantenlänge. Berechne das Verhältnis ihrer Oberfläche zu ihrem Volumen in µm⁻¹ (Oberfläche 6 · a², Volumen a³).',
    0.6,
    'µm⁻¹',
    'Oberfläche 600 µm², Volumen 1000 µm³: 600 : 1000 = 0,6 µm⁻¹',
    'Der Würfel hat sechs Flächen von je 100 µm², also 600 µm². Das Volumen ist 10 · 10 · 10 = 1000 µm³.',
    'Wächst eine Zelle, nimmt ihr Volumen schneller zu als ihre Oberfläche. Das begrenzt die Zellgröße, weil die Versorgung über die Membran erfolgt.',
  ),
  zl.cause(
    'bau-leistung',
    'Welche Leistung ergibt sich aus der Besonderheit der Zelle? Ordne zu. Eine Leistung bleibt übrig.',
    [
      ['Sehr viel raues ER und viele Ribosomen', 'Bildung und Ausscheidung großer Proteinmengen'],
      ['Dichter Besatz mit Mitochondrien', 'Hohe ATP-Bildung für Arbeitsleistung'],
      ['Zellkern fehlt bei reifen Erythrocyten', 'Mehr Platz für Hämoglobin, aber keine Teilung mehr'],
      ['Viele Chloroplasten im Palisadengewebe', 'Hohe Lichtausnutzung bei der Fotosynthese'],
    ],
    ['Die Zelle kann sich besonders schnell teilen'],
    'Struktur und Funktion hängen zusammen: Welche Organellen reichlich vorhanden sind, bestimmt, was die Zelle besonders gut kann.',
    'Spezialisierte Zellen unterscheiden sich in der Ausstattung mit Organellen. Das ist Ausdruck unterschiedlicher Genaktivität.',
  ),
  zl.multi(
    'stammzellen',
    'Welche Aussagen zu Stammzellen und Differenzierung treffen zu? Wähle alle zutreffenden aus.',
    [
      'Bei der Differenzierung werden Gene nicht verloren, sondern unterschiedlich aktiviert.',
      'Totipotente Zellen können einen vollständigen Organismus bilden.',
      'Adulte Stammzellen können meist nur eine begrenzte Zahl von Zelltypen bilden.',
    ],
    [
      'Differenzierte Zellen enthalten weniger Gene als die befruchtete Eizelle.',
      'Stammzellen kommen ausschließlich im Embryo vor.',
      'Differenzierte Körperzellen des Menschen lassen sich nie wieder umprogrammieren.',
    ],
    'Alle Körperzellen eines Menschen tragen dasselbe Genom. Unterschiedliche Aktivität der Gene führt zu verschiedenen Zelltypen. Auch im Erwachsenen gibt es Stammzellen, etwa im Knochenmark.',
    'Stammzellen können sich teilen und dabei Zellen hervorbringen, die sich spezialisieren. Wie viele verschiedene Zelltypen sie bilden können, nennt man ihr Differenzierungspotenzial.',
  ),
  zl.classify(
    'pro-eukaryot',
    'Gilt das Merkmal für Bakterienzellen (Procyten) oder für die Zellen von Pflanzen und Tieren (Eucyten)? Ordne zu.',
    ['Bakterienzelle (Procyte)', 'Pflanzen- und Tierzelle (Eucyte)'],
    [
      ['DNA liegt frei als Nucleoid im Zellplasma', 0],
      ['Ringförmige Zusatz-DNA (Plasmid)', 0],
      ['Zellwand mit Murein', 0],
      ['Chromosomen im Zellkern mit Kernhülle', 1],
      ['Mitochondrien', 1],
      ['Endoplasmatisches Reticulum', 1],
    ],
    'Procyten besitzen keinen Zellkern und keine membranumgrenzten Organellen. Eucyten haben einen Zellkern und Kompartimente wie Mitochondrien und ER.',
    'Die Unterteilung der Zelle in Reaktionsräume unterscheidet die beiden Zelltypen grundlegend. Bakterien sind meist deutlich kleiner als Zellen von Pflanzen und Tieren.',
  ),
  zl.text(
    'zelltheorie',
    'Welche beiden Forscher gelten als Begründer der Zelltheorie (1838 und 1839)? Nenne den Nachnamen eines von ihnen.',
    ['Schleiden', 'Schwann', 'Matthias Schleiden', 'Theodor Schwann'],
    'Schleiden (Pflanzen) und Schwann (Tiere)',
    'Der eine Botaniker und der andere Zoologe erkannten, dass Pflanzen und Tiere aus Zellen aufgebaut sind.',
    'Die Zelltheorie sagt, dass alle Lebewesen aus Zellen bestehen und dass die Zelle die kleinste lebende Einheit ist. Rudolf Virchow ergänzte später, dass jede Zelle aus einer Zelle hervorgeht.',
  ),
  zl.img(
    'pflanze-spezifisch',
    'Das Schema zeigt eine Pflanzenzelle. Drei der Bestandteile kommen in Tierzellen nicht vor. Beschrifte sie.',
    PLANT_CELL_ASSET,
    ['zellwand', 'vakuole', 'chloroplast'],
    ['Zellkern', 'Mitochondrium'],
    'Zellwand, Vakuole und Chloroplasten sind typisch für Pflanzenzellen. Zellkern und Mitochondrien besitzen auch Tierzellen.',
    'Pflanzenzellen und Tierzellen stimmen in vielen Merkmalen überein. Die Unterschiede hängen mit der Lebensweise und der Gestalt der Organismen zusammen.',
    'Ziehe die Bezeichnungen in die Felder. Zwei Bezeichnungen passen nicht.',
  ),
  zl.img(
    'tierzelle-ohne-wand',
    'Das Schema zeigt eine tierische Zelle. Beschrifte die vier nummerierten Bestandteile. Zwei Bezeichnungen passen nicht zu dieser Zelle.',
    ANIMAL_CELL_ASSET,
    ['zellplasma', 'zellkern', 'zellmembran', 'mitochondrium'],
    ['Zellwand', 'Chloroplast'],
    'Die Tierzelle besitzt Zellplasma, Zellkern, Zellmembran und Mitochondrien. Zellwand und Chloroplasten fehlen ihr.',
    'Tierische Zellen sind von keiner starren Hülle umgeben. Viele Strukturen in ihrem Inneren sind durch Membranen gegliedert.',
    'Ziehe die Bezeichnungen in die Felder. Zwei Bezeichnungen passen nicht.',
  ),
  zl.mc(
    'organ-def',
    'Wann spricht man in der Biologie von einem Organ?',
    'Wenn mehrere Gewebe zu einer Funktionseinheit zusammenwirken, zum Beispiel in der Niere.',
    [
      'Wenn gleichartige Zellen dieselbe Aufgabe haben, zum Beispiel im Muskelgewebe.',
      'Wenn ein Zellorganell eine Hülle aus zwei Membranen besitzt.',
      'Wenn alle Organsysteme eines Lebewesens zusammenarbeiten.',
    ],
    'Ein Organ besteht aus verschiedenen Geweben mit unterschiedlichen Aufgaben, die zusammen eine übergeordnete Leistung erbringen.',
    'Die Gliederung in Organisationsebenen führt von der Zelle über das Gewebe zum Organ. Auf jeder Ebene entstehen Eigenschaften, die niedrigere Ebenen nicht haben.',
  ),
  zl.mc(
    'sekret-zelle',
    'Eine Zelle der Bauchspeicheldrüse scheidet große Mengen Verdauungsenzyme aus. Welche Ausstattung ist bei ihr besonders zu erwarten?',
    'Raues ER und ausgeprägter Golgi-Apparat',
    ['Sehr viele Chloroplasten in der Zelle', 'Eine dicke Zellwand aus Cellulose', 'Eine große zentrale Zellsaftvakuole'],
    'Enzyme sind Proteine. Sie entstehen an Ribosomen des rauen ER, werden im Golgi-Apparat verpackt und über Vesikel abgegeben.',
    'Der Bau einer Zelle spiegelt ihre Leistung wider. Zellen, die viel eines bestimmten Stoffes bilden, besitzen vermehrt die dafür nötigen Strukturen.',
  ),
)

// ═══ Zellorganellen und Kompartimente (bi-gk11-lb1-organellen__neu) ══════════

const og = bank('organellen', 'Wikipedia: Zellorganell', 'https://de.wikipedia.org/wiki/Zellorganell')

const ORGANELLEN = gen(
  og.match(
    'organell-funktion',
    'Welche Hauptaufgabe hat das Organell? Ordne zu. Eine Aufgabe passt zu keinem.',
    ['Mitochondrium', 'Golgi-Apparat', 'Lysosom', 'Zellkern'],
    [
      'Bildung von ATP aus dem Abbau energiereicher Stoffe',
      'Modifizieren, Sortieren und Verpacken von Proteinen in Vesikel',
      'Abbau von Makromolekülen mit Hydrolasen',
      'Speicherung der DNA und Ort der Transkription',
    ],
    'Aufbau von Glucose mithilfe von Lichtenergie',
    'Die Organellen übernehmen verschiedene Teilaufgaben des Zellstoffwechsels. Durch die Arbeitsteilung laufen Prozesse gleichzeitig, aber getrennt ab.',
    'Eukaryotische Zellen sind in membranumgrenzte Reaktionsräume gegliedert. Jedes Organell besitzt eine eigene Enzymausstattung.',
  ),
  og.classify(
    'membranhuelle',
    'Wie viele Membranen umgeben das Organell oder die Struktur? Ordne zu.',
    ['Zwei Membranen (Doppelmembran)', 'Eine Membran', 'Keine Membran'],
    [
      ['Mitochondrium', 0],
      ['Chloroplast', 0],
      ['Zellkern', 0],
      ['Lysosom', 1],
      ['Zellsaftvakuole', 1],
      ['Ribosom', 2],
      ['Mikrotubulus', 2],
    ],
    'Mitochondrium, Chloroplast und Zellkern sind von zwei Membranen umgeben. Lysosom und Vakuole haben nur eine. Ribosomen und Mikrotubuli bestehen ohne Membranhülle.',
    'Nicht jedes Zellorganell ist von einer Membran umhüllt. Ob eine Hülle vorhanden ist, hängt mit der Entstehung und der Aufgabe zusammen.',
  ),
  og.mc(
    'kompartimentierung',
    'Welchen Vorteil hat die Kompartimentierung einer Eucyte?',
    'Gegensätzliche Reaktionen laufen gleichzeitig in getrennten Räumen ab.',
    [
      'Die Zelle benötigt dadurch keine Enzyme mehr.',
      'Die Oberfläche der Zelle wird kleiner, sodass weniger Stoffe verloren gehen.',
      'Alle Reaktionen laufen nacheinander im selben Raum ab.',
    ],
    'Durch die Membranen entstehen Räume mit unterschiedlicher Enzymausstattung, unterschiedlichem pH-Wert und eigenen Stoffkonzentrationen.',
    'Die Aufteilung in Reaktionsräume wird in der Biologie als Kompartimentierung bezeichnet. Sie erhöht die Effizienz und schützt empfindliche Bereiche der Zelle.',
  ),
  og.sort(
    'sekretionsweg',
    'Ein Protein wird von einer Drüsenzelle ausgeschieden. Ordne den Weg des Proteins in der Zelle.',
    [
      'Synthese am Ribosom des rauen ER',
      'Transportvesikel schnürt sich vom ER ab',
      'Modifikation im Golgi-Apparat',
      'Sekretvesikel wandert zur Zellmembran',
      'Ausschleusung durch Exocytose',
    ],
    'Das Protein entsteht am rauen ER, wird in Vesikeln zum Golgi-Apparat transportiert und dort verändert. Ein Sekretvesikel verschmilzt schließlich mit der Zellmembran.',
    'Proteine für den Export werden nicht frei im Zellplasma transportiert. Kleine membranumhüllte Bläschen übernehmen den Transport zwischen den Stationen.',
  ),
  og.cause(
    'ausfall-folge',
    'Ein Organell fällt aus. Welche Folge hat das für die Zelle? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Ein Atmungsgift hemmt die Mitochondrien', 'ATP-Bildung bricht ein, Energiemangel'],
      ['Lysosomale Enzyme sind defekt', 'Nicht abgebaute Stoffe häufen sich in der Zelle an'],
      ['Chloroplasten fehlen in einer Blattzelle', 'Keine Fotosynthese in dieser Zelle möglich'],
      ['Ribosomen sind funktionslos', 'Keine Proteinsynthese möglich'],
    ],
    ['Die Zelle verliert ihre Zellwand'],
    'Jedes Organell erfüllt eine unverzichtbare Aufgabe. Fällt es aus, fehlt die entsprechende Leistung im Stoffwechsel.',
    'Die Organellen sind aufeinander angewiesen. Eine Störung an einer Stelle kann den ganzen Stoffwechsel der Zelle beeinträchtigen.',
  ),
  og.img(
    'doppelmembran-bild',
    'Das Schema zeigt eine Pflanzenzelle. Drei markierte Strukturen sind von einer Doppelmembran umgeben. Beschrifte sie.',
    PLANT_CELL_ASSET,
    ['zellkern', 'mitochondrium', 'chloroplast'],
    ['Vakuole', 'Zellwand'],
    'Zellkern, Mitochondrium und Chloroplast besitzen zwei Membranen. Die Vakuole hat nur eine, die Zellwand ist keine Membran.',
    'Doppelmembran-Organellen enthalten teils eigene DNA und Ribosomen. Auch die Kernhülle besteht aus zwei Membranen, die von Kernporen durchbrochen sind.',
    'Ziehe die Bezeichnungen in die Felder. Zwei Bezeichnungen passen nicht.',
  ),
  og.img(
    'bakterium-ohne-organellen',
    'Eine Bakterienzelle besitzt keine membranumgrenzten Organellen. Beschrifte die fünf markierten Bestandteile. Zwei Bezeichnungen passen nicht.',
    BACTERIUM_ASSET,
    ['wand', 'kapsel', 'nucleoid', 'plasmid', 'geissel'],
    ['Zellkern', 'Mitochondrium'],
    'Das Erbgut liegt als Nucleoid frei im Zellplasma, zusätzlich gibt es kleine ringförmige Plasmide. Zellwand und Kapsel schützen, die Geißel dient der Fortbewegung.',
    'Bakterien gehören zu den Procyten und besitzen keine membranumgrenzten Organellen. Manche Arten können sich aktiv fortbewegen und tragen Zusatz-DNA in Ringform.',
    'Ziehe die Bezeichnungen in die Felder. Zwei Bezeichnungen passen nicht.',
  ),
  og.mc(
    'steroid-zelle',
    'Zellen der Nebennierenrinde bilden große Mengen Steroidhormone. Welche Struktur ist dort besonders reichlich vorhanden?',
    'Glattes endoplasmatisches Reticulum',
    ['Raues endoplasmatisches Reticulum', 'Besonders viele Lysosomen', 'Zahlreiche Chloroplasten'],
    'Steroidhormone sind Lipide, also keine Proteine. Ihre Synthese läuft an Membranen ab, die keine Ribosomen tragen.',
    'Das endoplasmatische Reticulum ist ein Membransystem, das mit der Kernhülle zusammenhängt. Es gibt Bereiche mit und ohne Ribosomen an der Außenseite.',
  ),
  og.calc(
    'mito-vergroesserung',
    'Ein Mitochondrium ist in dieser Aufgabe 2 µm lang und erscheint im Elektronenmikroskop-Bild 6 cm lang. Wie stark ist das Bild vergrößert? Gib den Faktor an.',
    30000,
    '-fach',
    '6 cm = 60 000 µm; 60 000 µm : 2 µm = 30 000',
    'Man vergleicht Bildgröße und tatsächliche Größe in derselben Einheit: 60 000 µm geteilt durch 2 µm.',
    'Mitochondrien sind etwa so groß wie Bakterien, also einige Mikrometer lang. Im Lichtmikroskop erscheinen sie nur als kleine Stäbchen.',
  ),
  og.text(
    'stroma',
    'Wie heißt die flüssige Grundsubstanz im Inneren des Chloroplasten, die die Thylakoide umgibt?',
    ['Stroma', 'das Stroma'],
    'Stroma',
    'Im Stroma liegen die Enzyme für den Aufbau von Zucker, die Thylakoide tragen die Pigmente.',
    'Der Chloroplast ist durch Membranen in mehrere Teilräume gegliedert. Der Raum innerhalb der inneren Hüllmembran enthält neben DNA und Ribosomen die Thylakoide.',
  ),
  og.match(
    'mito-bau',
    'Welche Eigenschaft gehört zu welchem Bereich des Mitochondriums? Ordne zu. Eine Eigenschaft passt zu keinem.',
    ['Äußere Membran', 'Innere Membran', 'Cristae', 'Matrix'],
    [
      'Glatte Hülle, für kleine Moleküle durchlässig',
      'Trägt die Enzyme der Atmungskette und ATP-Synthase',
      'Einfaltungen, die die innere Membran stark vergrößern',
      'Innenraum mit Enzymen des Citratzyklus und mit mitochondrialer DNA',
    ],
    'Stapel scheibenförmiger Membransäckchen (Grana)',
    'Die Funktion des Mitochondriums ist an seinen Bau gebunden. Mehr Membranfläche bedeutet Platz für mehr Enzymkomplexe.',
    'Das Mitochondrium besitzt eine Hülle aus zwei Membranen und gliedert sich dadurch in zwei Räume. Es enthält eigene DNA und kann sich selbst teilen.',
  ),
  og.multi(
    'membran-aussagen',
    'Welche Aussagen über die Membranen von Zellorganellen sind richtig? Wähle alle zutreffenden aus.',
    [
      'Die Kernhülle besteht aus zwei Membranen mit Kernporen.',
      'Die innere Mitochondrienmembran ist durch Cristae vergrößert.',
      'Das ER steht mit der äußeren Kernmembran in Verbindung.',
    ],
    ['Ribosomen sind von einer Doppelmembran umgeben.', 'Lysosomen besitzen eine Doppelmembran.'],
    'Die Kernhülle ist durch Poren unterbrochen, durch die Stoffe zwischen Kern und Zellplasma wandern. Das ER-Lumen setzt sich in den Raum zwischen den Kernmembranen fort.',
    'Membranen trennen Zellräume und bieten Fläche für Enzyme. Verschiedene Organellen sind über Membrankontakte und Vesikel miteinander verbunden.',
  ),
  og.classify(
    'ort-prozess',
    'Wo in der Eucyte läuft der Vorgang ab? Ordne zu.',
    ['Zellkern', 'Ribosom (Zellplasma, raues ER)', 'Mitochondrium'],
    [
      ['Bildung von mRNA an der DNA', 0],
      ['Reifung der prä-mRNA durch Spleißen', 0],
      ['Verknüpfung von Aminosäuren zu Proteinen', 1],
      ['Paarung von Codon und Anticodon', 1],
      ['Atmungskette an der inneren Membran', 2],
      ['Citratzyklus in der Matrix', 2],
    ],
    'DNA und Transkription gehören zum Zellkern. Die Translation findet an Ribosomen statt. Atmungskette und Citratzyklus laufen im Mitochondrium ab.',
    'Die Arbeitsteilung der Zelle zeigt sich darin, dass jeder Teilprozess an einem bestimmten Ort abläuft. So bleiben Reaktionen getrennt und lassen sich unabhängig regulieren.',
  ),
  og.text(
    'lysosom',
    'Wie heißt das Organell, das Verdauungsenzyme enthält und zum Beispiel aufgenommene Partikel oder alte Zellbestandteile abbaut?',
    ['Lysosom', 'Lysosomen', 'das Lysosom'],
    'Lysosom',
    'Die Verdauungsenzyme arbeiten im sauren Milieu des Organells und schaden der Zelle nicht, solange sie von der Membran eingeschlossen sind.',
    'Das gesuchte Organell wird vom Golgi-Apparat gebildet und ist von einer einfachen Membran umgeben. Besonders viele davon haben Fresszellen des Immunsystems.',
  ),
  og.mc(
    'mito-anteil',
    'Herzmuskelzellen bestehen in dieser Aufgabe zu etwa einem Drittel ihres Zellvolumens aus Mitochondrien, Hautzellen enthalten deutlich weniger. Welche Schlussfolgerung ist zulässig?',
    'Herzmuskelzellen haben einen höheren ATP-Bedarf als Hautzellen.',
    [
      'Hautzellen besitzen keine Mitochondrien.',
      'Mitochondrien entstehen ausschließlich in Muskelzellen.',
      'Herzmuskelzellen teilen sich häufiger als Hautzellen.',
    ],
    'Der Mitochondrienanteil ist ein Hinweis auf den Energiebedarf einer Zelle. Aus ihm folgt aber nichts über die Teilungshäufigkeit.',
    'Mitochondrien sind die Hauptorte der ATP-Bildung in der Zelle. Zellen mit hoher Dauerleistung, etwa Muskel- und Nervenzellen, enthalten viele davon.',
  ),
)

// ═══ Gewebe und Organbildung (bi-gk11-lb1-gewebe) ════════════════════════════

const gw = bank('gewebe', 'Wikipedia: Gewebe (Biologie)', 'https://de.wikipedia.org/wiki/Gewebe_(Biologie)')

const GEWEBE = gen(
  gw.img(
    'blatt-gewebe',
    'Das Schema zeigt den Querschnitt durch ein Laubblatt. Beschrifte die fünf Gewebe. Eine Bezeichnung passt nicht zum Blatt.',
    LEAF_CROSS_SECTION_ASSET,
    ['obere-epidermis', 'palisadengewebe', 'schwammgewebe', 'leitbuendel', 'untere-epidermis'],
    ['Kambium'],
    'Oben liegen Epidermis und Palisadengewebe, darunter das Schwammgewebe mit großen Zellzwischenräumen und die Leitbündel. Die Unterseite schließt eine zweite Epidermis ab.',
    'Der Blattaufbau ist an die Fotosynthese angepasst. Die Anordnung der Gewebe sorgt für Lichtausnutzung, Gasaustausch und Stofftransport.',
    'Ziehe die Bezeichnungen in die Felder. Eine Bezeichnung passt nicht.',
  ),
  gw.img(
    'blatt-gaswechsel',
    'Durch das Blatt findet ein Gasaustausch statt, und gleichzeitig muss es vor Austrocknung geschützt sein. Beschrifte die wasserabweisende Schicht außen, die Öffnung für den Gasaustausch und die Zellschicht der Blattunterseite, in der diese Öffnungen meist liegen. Eine Bezeichnung passt nicht.',
    LEAF_CROSS_SECTION_ASSET,
    ['kutikula', 'spaltoeffnung', 'untere-epidermis'],
    ['Wurzelhaar'],
    'Die Kutikula schützt vor Wasserverlust, die Spaltöffnung ermöglicht den Gasaustausch. Sie liegt meist in der unteren Epidermis, die das Blatt nach unten abschließt.',
    'Die Spaltöffnungen liegen meist an der Blattunterseite. Ihre Öffnungsweite wird vom Wasserhaushalt der Pflanze gesteuert.',
    'Ziehe die Bezeichnungen in die Felder. Eine Bezeichnung passt nicht.',
  ),
  gw.match(
    'pflanzengewebe-aufgabe',
    'Welche Hauptaufgabe hat das Pflanzengewebe? Ordne zu. Eine Aufgabe passt zu keinem.',
    ['Bildungsgewebe', 'Festigungsgewebe', 'Leitgewebe', 'Abschlussgewebe'],
    [
      'Zellteilung und Wachstum',
      'Stabilität des Pflanzenkörpers',
      'Transport von Wasser und Assimilaten',
      'Schutz vor Austrocknung und Verletzung',
    ],
    'Bildung von Pollenkörnern und Samenanlagen',
    'Die Gewebe der Pflanze lassen sich nach ihrer Hauptaufgabe ordnen. Aus teilungsfähigen Zellen gehen alle anderen Gewebe hervor.',
    'Der Pflanzenkörper besteht aus Geweben mit verschiedenen Leistungen. Sie arbeiten in Organen wie Wurzel, Sprossachse und Laubblatt zusammen.',
  ),
  gw.classify(
    'tiergewebe',
    'Zu welcher Gewebeart gehört das Beispiel aus dem menschlichen Körper? Ordne zu.',
    ['Epithelgewebe', 'Binde- und Stützgewebe', 'Muskelgewebe', 'Nervengewebe'],
    [
      ['Oberhaut', 0],
      ['Auskleidung des Dünndarms', 0],
      ['Knorpel', 1],
      ['Fettgewebe', 1],
      ['Herzmuskel', 2],
      ['Großhirnrinde', 3],
    ],
    'Die Oberhaut und die Darmauskleidung sind Deckgewebe. Knorpel und Fettgewebe gehören zu den Binde- und Stützgeweben. Herzmuskel und Großhirnrinde sind Muskel- bzw. Nervengewebe.',
    'Beim Menschen unterscheidet man vier Grundgewebearten. Jede ist durch Zellform, Zwischenzellsubstanz und Aufgabe gekennzeichnet.',
  ),
  gw.classify(
    'bildung-dauer',
    'Ist das Pflanzengewebe teilungsfähig oder ausdifferenziert? Ordne zu.',
    ['Bildungsgewebe (Meristem)', 'Dauergewebe'],
    [
      ['Gewebe an der Wurzelspitze mit Zellteilungen', 0],
      ['Kambium im Spross', 0],
      ['Palisadengewebe', 1],
      ['Epidermis des Blattes', 1],
      ['Xylemgefäße', 1],
      ['Festigende Faserzellen', 1],
    ],
    'Meristeme bestehen aus teilungsfähigen Zellen. Palisadengewebe, Epidermis, Gefäße und Fasern sind ausdifferenziert und teilen sich in der Regel nicht mehr.',
    'Pflanzen wachsen an bestimmten Wachstumszonen ein Leben lang. Die dort gebildeten Zellen differenzieren sich später zu Dauergewebe.',
  ),
  gw.sort(
    'co2-weg',
    'Kohlenstoffdioxid gelangt zum Ort der Fotosynthese. Ordne den Weg vom Außenraum zum Chloroplasten.',
    [
      'Spaltöffnung',
      'Atemhöhle unter der Spaltöffnung',
      'Interzellularen des Schwammgewebes',
      'Zellwand und Zellmembran einer Mesophyllzelle',
      'Chloroplast',
    ],
    'Das Gas strömt durch die Spaltöffnung und verteilt sich in den luftgefüllten Zellzwischenräumen. Dann löst es sich in der Zellwand und diffundiert in die Zelle zum Chloroplasten.',
    'Das Schwammgewebe besitzt große, luftgefüllte Zellzwischenräume. Sie bilden ein Kanalsystem, das den Gasaustausch zu allen Zellen ermöglicht.',
  ),
  gw.cause(
    'blatt-bau-funktion',
    'Welche Funktion ergibt sich aus dem Bau? Ordne zu. Eine Funktion bleibt übrig.',
    [
      ['Dicht gepackte, lang gestreckte Zellen mit vielen Chloroplasten', 'Hohe Lichtausbeute für die Fotosynthese'],
      ['Große Zellzwischenräume im Schwammgewebe', 'Schnelle Verteilung von Gasen im Blatt'],
      ['Wachsschicht auf der Epidermis', 'Schutz vor Wasserverlust'],
      ['Ungleich verdickte Wände der Schließzellen', 'Öffnen und Schließen der Spaltöffnung'],
    ],
    ['Wärmeerzeugung für das Blatt'],
    'Bei den Blattgeweben sieht man gut, dass Bau und Leistung zusammenpassen. Jede Besonderheit lässt sich einer Aufgabe zuordnen.',
    'Das Laubblatt ist ein Organ, das mehrere Gewebe vereint. Die Anpassungen dienen der Fotosynthese und gleichzeitig dem Schutz vor Austrocknung.',
    { left: 'Bau', right: 'Funktion' },
  ),
  gw.mc(
    'blatt-organ',
    'Warum zählt man das Laubblatt zu den Organen und nicht nur zu den Geweben?',
    'Mehrere Gewebe wirken zu einer Gesamtleistung zusammen.',
    [
      'Es besteht aus nur einem einzigen Zelltyp.',
      'Es enthält insgesamt mehr Zellen als jedes Gewebe.',
      'Es kann sich im Unterschied zu Geweben bewegen.',
    ],
    'Epidermis, Mesophyll und Leitbündel haben unterschiedliche Aufgaben und ergeben zusammen die Funktion des Blattes.',
    'Ein Gewebe besteht aus gleichartig gebauten Zellen mit gemeinsamer Aufgabe. Organe entstehen, wenn solche Gewebe sich zu größeren Einheiten verbinden.',
  ),
  gw.calc(
    'spaltoeffnungsdichte',
    'Auf einer Fläche von 0,5 mm² der Blattunterseite zählt man in dieser Aufgabe 120 Spaltöffnungen. Wie viele Spaltöffnungen liegen im Mittel auf 1 mm²?',
    240,
    'je mm²',
    '120 : 0,5 = 240 je mm²',
    'Die Zahl wird auf die Einheitsfläche bezogen: 120 geteilt durch 0,5 mm² ergibt 240 je mm².',
    'Die Dichte der Spaltöffnungen ist von Art und Standort abhängig. Sie wird meist an Abdrücken der Blattunterseite unter dem Mikroskop ausgezählt.',
  ),
  gw.calc(
    'palisaden-dicke',
    'Im Mikroskopbild eines Blattquerschnitts misst das Palisadengewebe 2,4 cm. Die Vergrößerung beträgt 200-fach (gegeben). Wie dick ist das Palisadengewebe in Wirklichkeit? Gib die Dicke in Mikrometern an.',
    120,
    'µm',
    '2,4 cm = 24 000 µm; 24 000 µm : 200 = 120 µm',
    'Bildgröße geteilt durch die Vergrößerung ergibt die tatsächliche Größe. Dazu rechnet man 2,4 cm zuerst in Mikrometer um.',
    'Das Palisadengewebe ist meist eine bis drei Zellschichten dick. Seine Dicke hängt von der Beleuchtung am Standort ab.',
  ),
  gw.text(
    'kambium',
    'Wie heißt das teilungsfähige Gewebe zwischen Holz und Bast, das das Dickenwachstum der Sprossachse von Bäumen ermöglicht?',
    ['Kambium', 'das Kambium', 'Cambium'],
    'Kambium',
    'Nach innen gibt es Holzzellen ab, nach außen Bastzellen. Dadurch wachsen Stämme in die Dicke, und die Jahrringe entstehen.',
    'Das Wachstum der Pflanze erfolgt in Zonen, die aus teilungsfähigen Zellen bestehen. Dieses ringförmige Gewebe liegt zwischen den beiden Leitgeweben des Leitbündels.',
  ),
  gw.multi(
    'leitgewebe',
    'Welche Aussagen über Xylem und Phloem sind richtig? Wähle alle zutreffenden aus.',
    [
      'Das Xylem leitet Wasser und Mineralstoffe von der Wurzel in den Spross.',
      'Im Phloem werden vor allem Zucker wie Saccharose transportiert.',
      'Reife Xylemgefäße bestehen aus toten, verholzten Zellen.',
    ],
    [
      'Im Xylem strömen die Assimilate zur Wurzel.',
      'Die Siebröhren des Phloems sind verholzt und tot.',
    ],
    'Das Xylem besteht aus toten Röhren, durch die das Wasser nach oben gesogen wird. Das Phloem enthält lebende Siebröhrenzellen, die mit Geleitzellen zusammenarbeiten.',
    'Leitbündel verbinden alle Organe der Pflanze. Sie enthalten zwei Leitgewebe mit verschiedenen Aufgaben und Transportrichtungen.',
  ),
  gw.match(
    'blatt-gewebe-aufgabe',
    'Welche Aufgabe hat das Gewebe im Laubblatt? Ordne zu. Eine Aufgabe passt zu keinem.',
    ['Palisadengewebe', 'Schwammgewebe', 'Epidermis', 'Leitbündel'],
    [
      'Hauptort der Fotosynthese durch dicht gepackte Chloroplasten',
      'Gasaustausch durch große Zellzwischenräume',
      'Schutz und Verdunstungsschutz durch Kutikula',
      'Zufuhr von Wasser und Abtransport von Zucker',
    ],
    'Speicherung von Stärke als Reservestoff über den Winter',
    'Im Blatt arbeiten mehrere Gewebe arbeitsteilig. Die Fotosynthese ist auf mehrere Gewebe verteilt.',
    'Die Gewebe des Blattes sind schichtartig übereinander angeordnet. Von oben nach unten ändern sich Zellform und Chloroplastengehalt.',
  ),
  gw.curve(
    'spaltoeffnung-tag',
    'Die Weite der Spaltöffnungen wird von Licht, Wasserversorgung und CO₂-Gehalt gesteuert. Zwei Schließzellen bilden jeweils einen Spalt.',
    {
      question:
        'Eine gut mit Wasser versorgte Pflanze steht im Freien an einem sonnigen Sommertag (in dieser Aufgabe etwa 5 Uhr Sonnenaufgang, 21 Uhr Sonnenuntergang). Zeichne den Verlauf der Spaltöffnungsweite über 24 Stunden.',
      xAxis: { min: 0, max: 24, step: 3, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Spaltöffnungsweite in µm' },
      sample: pts([0, 0.5], [4, 0.5], [6, 3], [9, 7.5], [12, 9], [15, 8], [18, 5], [21, 1], [24, 0.5]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 12, tol: 4 },
        { type: 'startsAt', y: 0.5, tol: 1.5 },
        { type: 'endsAt', y: 0.5, tol: 1.5 },
      ],
      solution: 'Nachts nahezu geschlossen, am Vormittag zunehmende Öffnung, Höchstwert um die Mittagszeit, am Abend wieder geschlossen.',
      explanation: 'Mit dem Licht nehmen die Schließzellen Kalium und Wasser auf, der Turgor steigt und die Spalten öffnen sich. Im Dunkeln läuft der Vorgang umgekehrt ab.',
    },
  ),
  gw.mc(
    'sonne-schatten',
    'Ein Sonnenblatt der Buche hat in dieser Aufgabe zwei bis drei Schichten Palisadengewebe, ein Schattenblatt nur eine. Wie lässt sich der Unterschied deuten?',
    'Das Sonnenblatt hat mehr Palisadenschichten, das Schattenblatt ist dünner und breiter.',
    [
      'Das Schattenblatt bildet kein Palisadengewebe, weil es kein Licht braucht.',
      'Das Sonnenblatt besitzt mehr Spaltöffnungen und weniger Chloroplasten.',
      'Beide Blätter unterscheiden sich nur in der Farbe und im Alter.',
    ],
    'Dickere Blätter mit mehr Palisadenschichten sind an starke Strahlung angepasst. Schattenblätter sind dünner und fangen schwaches Licht mit großer Fläche ein.',
    'Blätter derselben Pflanze können sich je nach Lichtangebot am Standort im Bau unterscheiden. Die Anpassung erfolgt während der Entwicklung des Blattes.',
  ),
  gw.text(
    'kutikula',
    'Wie heißt die wachsartige Schicht auf der Außenseite der Epidermis, die die Verdunstung vermindert?',
    ['Kutikula', 'Cuticula', 'die Kutikula'],
    'Kutikula',
    'Die Schicht wird von den Epidermiszellen nach außen abgeschieden. Sie begrenzt die Wasserabgabe an die Luft außerhalb der Spaltöffnungen.',
    'Landpflanzen müssen sich vor dem Austrocknen schützen. Die Außenseite der Blattepidermis trägt deshalb eine wasserabweisende Schicht.',
  ),
)

// ═══ Diffusion, Osmose und Plasmolyse (bi-gk11-lb1-osmose) ═══════════════════

const os = bank('osmose', 'Wikipedia: Osmose', 'https://de.wikipedia.org/wiki/Osmose')

const OSMOSE = gen(
  os.classify(
    'diffusion-osmose',
    'Beschreibt die Aussage eine Diffusion oder eine Osmose? Ordne zu.',
    ['Diffusion', 'Osmose'],
    [
      ['Ein Tropfen Tinte verteilt sich allmählich im Wasser.', 0],
      ['Parfümduft breitet sich in einem Raum aus.', 0],
      ['Teilchen bewegen sich ohne Membran vom Ort hoher zum Ort niedriger Konzentration.', 0],
      ['Rosinen quellen in Wasser auf.', 1],
      ['Zellen schrumpfen in einer konzentrierten Salzlösung.', 1],
      ['Wasser tritt durch eine Membran, die gelöste Teilchen zurückhält.', 1],
    ],
    'Diffusion ist die zufällige Teilchenbewegung entlang eines Konzentrationsgefälles. Osmose ist die Diffusion von Wasser durch eine selektiv durchlässige Membran.',
    'Beide Vorgänge beruhen auf der ungeordneten Bewegung von Teilchen und benötigen keine Energie aus ATP. Bei der Osmose kommt eine Membran ins Spiel, die nicht alles durchlässt.',
  ),
  os.classify(
    'tonizitaet',
    'Eine Zelle liegt in einer Außenlösung. Zu welcher Art von Außenlösung gehört die Aussage? Ordne zu.',
    ['Hypotonische Außenlösung', 'Isotonische Außenlösung', 'Hypertonische Außenlösung'],
    [
      ['Enthält weniger gelöste Teilchen als der Zellsaft', 0],
      ['Rote Blutzellen schwellen an und platzen', 0],
      ['Enthält gleich viele gelöste Teilchen wie der Zellsaft', 1],
      ['Die Zellen behalten ihr Volumen', 1],
      ['Enthält mehr gelöste Teilchen als der Zellsaft', 2],
      ['Pflanzenzellen werden plasmolysiert', 2],
    ],
    'Wasser bewegt sich in Richtung der höheren Teilchenkonzentration. In hypotoner Lösung strömt es in die Zelle, in hypertoner Lösung heraus. In isotoner Lösung gleichen sich beide Richtungen aus.',
    'Hypo, iso und hyper beschreiben den Vergleich der Teilchenkonzentration außen mit der im Zellinneren. Die Begriffe bezeichnen immer die Außenlösung.',
  ),
  os.sort(
    'plasmolyse-ablauf',
    'Eine Pflanzenzelle wird in eine konzentrierte Zuckerlösung gelegt. Ordne die Vorgänge in ihrer zeitlichen Abfolge.',
    [
      'Die Zelle ist prall gefüllt (Turgor) und liegt in der Zuckerlösung',
      'Wasser wandert osmotisch aus der Vakuole in die Außenlösung',
      'Die Vakuole schrumpft, der Turgor sinkt',
      'Der Protoplast beginnt sich von der Zellwand abzulösen (Grenzplasmolyse)',
      'Der Protoplast rundet sich ab (Vollplasmolyse)',
    ],
    'Zuerst verlässt Wasser die Vakuole. Dadurch sinkt der Innendruck, und der Protoplast zieht sich von der Zellwand zurück, bis er abgerundet im Zellraum liegt.',
    'Der Protoplast ist der lebende Zellinhalt innerhalb der Zellwand. Pflanzenzellen lassen sich im Mikroskop gut beobachten, weil ihre Wand durchsichtig ist.',
  ),
  os.curve(
    'masse-konzentration',
    'Beim Kartoffelversuch legt man gleich große Gewebestücke in Zuckerlösungen verschiedener Konzentration und wägt sie vor und nach dem Versuch. Aus der Massenänderung schließt man auf die Richtung des Wasserstroms.',
    {
      question:
        'Gleich große Kartoffelstücke liegen zwei Stunden in Zuckerlösungen verschiedener Konzentration. Das Kartoffelgewebe ist in dieser Aufgabe bei 0,25 mol/L isoton. Zeichne die prozentuale Massenänderung der Stücke in Abhängigkeit von der Zuckerkonzentration.',
      xAxis: { min: 0, max: 0.6, step: 0.1, label: 'Zuckerkonzentration in mol/L' },
      yAxis: { min: -15, max: 15, step: 5, label: 'Massenänderung in %' },
      sample: pts([0, 12], [0.1, 7], [0.2, 2], [0.25, 0], [0.3, -2], [0.4, -6], [0.5, -9.5], [0.6, -12]),
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 0.6 },
        { type: 'passesThrough', x: 0.25, y: 0, tolX: 0.06, tolY: 2.5 },
      ],
      solution: 'Fallende Kurve: positive Massenänderung bei niedriger Konzentration, Nulldurchgang bei etwa 0,25 mol/L, danach Massenabnahme.',
      explanation: 'Unterhalb der isotonischen Konzentration nimmt das Gewebe Wasser auf und wird schwerer, oberhalb gibt es Wasser ab. Beim Nulldurchgang ist die Lösung isoton.',
    },
  ),
  os.curve(
    'masse-zeit-wasser',
    'Pflanzliches Gewebe nimmt in reinem Wasser so lange Wasser auf, bis der Gegendruck der Zellwand die Aufnahme beendet. Dann ist ein Gleichgewicht erreicht.',
    {
      question:
        'Ein Kartoffelwürfel mit einer Masse von 10,0 g liegt in dieser Aufgabe in destilliertem Wasser. Nach 2 Stunden hat er etwa 11,2 g erreicht. Zeichne die Masse des Würfels in Abhängigkeit von der Zeit.',
      xAxis: { min: 0, max: 120, step: 20, label: 'Zeit t in min' },
      yAxis: { min: 9.5, max: 11.5, step: 0.5, label: 'Masse in g' },
      sample: pts([0, 10], [10, 10.5], [20, 10.8], [40, 11.05], [60, 11.15], [90, 11.2], [120, 11.2]),
      features: [
        { type: 'startsAt', y: 10, tol: 0.25 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 60, minChange: 0.5 },
        { type: 'approaches', y: 11.2, tol: 0.25, from: 80 },
      ],
      solution: 'Zunächst schneller, dann langsamerer Anstieg von 10,0 g auf etwa 11,2 g mit abflachender Kurve.',
      explanation: 'Zu Beginn ist das Wasserpotenzialgefälle groß, die Masse steigt schnell. Mit zunehmendem Turgor wird es kleiner, bis ein Gleichgewicht erreicht ist.',
    },
  ),
  os.calc(
    'saccharose-masse',
    'Für einen Versuch braucht man 500 mL einer Saccharoselösung mit 0,2 mol/L. Die molare Masse von Saccharose beträgt 342 g/mol (gegeben). Wie viel Gramm Saccharose sind abzuwiegen?',
    34.2,
    'g',
    'n = 0,2 mol/L · 0,5 L = 0,1 mol; m = 0,1 mol · 342 g/mol = 34,2 g',
    'Zuerst berechnet man die Stoffmenge aus Konzentration und Volumen, dann multipliziert man mit der molaren Masse.',
    'Die Konzentration einer Lösung wird in Stoffmenge je Volumen angegeben. Lösungen gleicher Konzentration enthalten gleich viele Teilchen je Liter.',
  ),
  os.calc(
    'verduennung',
    'Aus einer Stammlösung mit 1,0 mol/L werden 20 mL entnommen und mit Wasser auf 100 mL aufgefüllt. Welche Konzentration hat die neue Lösung in mol/L?',
    0.2,
    'mol/L',
    '20 mL : 100 mL = 1 : 5, also 1,0 mol/L : 5 = 0,2 mol/L',
    'Die Stoffmenge bleibt gleich, das Volumen wird auf das Fünffache erhöht. Daher sinkt die Konzentration auf ein Fünftel.',
    'Verdünnungsreihen werden in der Biologie häufig verwendet, um Konzentrationen systematisch zu variieren. Dabei ändert man nur die unabhängige Variable.',
  ),
  os.calc(
    'masse-prozent',
    'Ein Kartoffelstück wiegt zu Beginn 8,0 g und nach zwei Stunden in einer Salzlösung nur noch 7,2 g. Um wie viel Prozent hat die Masse abgenommen?',
    10,
    '%',
    '8,0 g − 7,2 g = 0,8 g; 0,8 g : 8,0 g = 10 %',
    'Die Differenz wird auf die Anfangsmasse bezogen: 0,8 g geteilt durch 8,0 g ergibt 0,1, also 10 %.',
    'Bei Osmoseversuchen wertet man die relative Massenänderung aus. So sind unterschiedlich schwere Proben vergleichbar.',
  ),
  os.mc(
    'unabhaengige-variable',
    'Schüler legen gleich große Kartoffelstücke in Zuckerlösungen mit 0, 0,1, 0,2 und 0,3 mol/L und wiegen sie nach 2 Stunden. Welche Größe ist die unabhängige Variable?',
    'Die Zuckerkonzentration der Lösung',
    ['Die Masse der Kartoffelstücke nach 2 Stunden', 'Die Raumtemperatur', 'Die Dauer des Versuchs'],
    'Die unabhängige Variable wird vom Experimentator gezielt verändert. Gemessen wird die abhängige Variable, hier die Masse.',
    'Bei Experimenten verändert man nur eine Größe gezielt und hält alle anderen konstant. Nur so lässt sich ein Ergebnis eindeutig auf die Ursache zurückführen.',
  ),
  os.multi(
    'versuchsbedingungen',
    'Welche Bedingungen müssen im Kartoffelversuch in allen Ansätzen gleich gehalten werden? Wähle alle zutreffenden aus.',
    ['Form und Größe der Kartoffelstücke', 'Dauer in der Lösung', 'Temperatur', 'Volumen der Lösung'],
    ['Zuckerkonzentration der Lösung', 'Masse der Stücke nach dem Versuch'],
    'Nur die Zuckerkonzentration wird variiert. Die Masse nach dem Versuch ist das Messergebnis und kann nicht vorgegeben werden.',
    'Ein kontrollierter Versuch ändert genau eine Größe. Alle weiteren Einflüsse werden konstant gehalten, damit sie das Ergebnis nicht verfälschen.',
  ),
  os.cause(
    'osmose-alltag',
    'Welche Beobachtung ergibt sich aus welchem Vorgang? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Streusalz auf einem Gehweg dringt in den Boden', 'Pflanzen am Wegrand vertrocknen durch Wasserentzug'],
      ['Reife Kirschen liegen nach Dauerregen', 'Wasser dringt in die Früchte ein, sie platzen auf'],
      ['Gurken werden in Salzlake eingelegt', 'Mikroorganismen verlieren Wasser und vermehren sich kaum'],
      ['Welker Salat liegt in Wasser', 'Die Zellen füllen ihre Vakuolen und die Blätter werden wieder fest'],
    ],
    ['Der Zucker verschwindet aus der Lösung'],
    'Immer entscheidet die Richtung des Wasserstroms, ob eine Zelle Wasser aufnimmt oder abgibt. Er folgt dem Konzentrationsgefälle der gelösten Teilchen.',
    'Osmotische Vorgänge sind im Alltag häufig zu beobachten. Immer entscheidet die Konzentration der gelösten Stoffe auf beiden Seiten einer Membran über die Richtung des Wasserstroms.',
    { left: 'Situation', right: 'Folge' },
  ),
  os.mc(
    'wasserpotenzial-richtung',
    'Zwei benachbarte Pflanzenzellen haben in dieser Aufgabe die Wasserpotenziale −0,6 MPa (Zelle A) und −0,9 MPa (Zelle B). In welche Richtung erfolgt der Netto-Wasserstrom?',
    'Von Zelle A nach Zelle B',
    ['Von Zelle B nach Zelle A', 'Es gibt keinen Netto-Wasserstrom.', 'Das lässt sich ohne die Zellwanddicke nicht sagen.'],
    'Wasser bewegt sich zum niedrigeren, also negativeren Wasserpotenzial. Zelle B hat den niedrigeren Wert.',
    'Das Wasserpotenzial beschreibt die Tendenz des Wassers, einen Ort zu verlassen. Im Gleichgewicht ist es überall gleich, und es gibt keinen Netto-Wasserstrom.',
  ),
  os.text(
    'turgor',
    'Wie nennt man den Innendruck einer Pflanzenzelle, der den Protoplasten gegen die Zellwand presst?',
    ['Turgor', 'Turgordruck', 'der Turgor'],
    'Turgor (Turgordruck)',
    'Der Turgor hält krautige Pflanzenteile aufrecht. Fehlt Wasser, lässt er nach, und die Pflanze welkt.',
    'Er hält krautige Pflanzenteile aufrecht und lässt bei Wassermangel nach. Dann welken die Pflanzen.',
  ),
  os.text(
    'semipermeabel',
    'Wie nennt man Membranen, die Wasser durchlassen, gelöste Teilchen aber zurückhalten?',
    ['semipermeabel', 'selektiv permeabel', 'halbdurchlässig', 'teildurchlässig', 'semipermeable Membran'],
    'semipermeabel (selektiv permeabel)',
    'Osmose ist an eine solche Membran gebunden. Biomembranen sind in dieser Hinsicht selektiv, weil Transportproteine und der Lipidanteil festlegen, was hindurchtritt.',
    'Ohne eine Membran mit dieser Eigenschaft gibt es keine Osmose. Entscheidend ist, dass Wasser und gelöste Teilchen die Membran unterschiedlich leicht passieren.',
  ),
  os.match(
    'osmose-begriffe',
    'Ordne die Begriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Plasmolyse', 'Deplasmolyse', 'Hämolyse', 'Turgeszenz'],
    [
      'Ablösen des Protoplasten von der Zellwand',
      'Rückgängigmachen der Plasmolyse durch Wasseraufnahme',
      'Platzen roter Blutzellen in hypotonischer Lösung',
      'Praller Zustand einer Pflanzenzelle durch Innendruck',
    ],
    'Aktive Aufnahme von Ionen unter ATP-Verbrauch',
    'Alle vier Begriffe beschreiben Folgen des osmotischen Wassertransports. Die Richtung der Wasserbewegung bestimmt, ob eine Zelle schrumpft oder anschwillt.',
    'Osmotische Vorgänge wirken sich bei Pflanzen- und Tierzellen unterschiedlich aus. Der Grund liegt darin, ob eine Zellwand vorhanden ist.',
  ),
  os.mc(
    'tier-pflanze',
    'Rote Blutzellen platzen in destilliertem Wasser, Pflanzenzellen dagegen meist nicht. Welche Erklärung trifft zu?',
    'Die Zellwand der Pflanzenzelle baut einen Gegendruck auf und begrenzt die Wasseraufnahme.',
    [
      'Pflanzenzellen besitzen keine selektiv durchlässige Membran.',
      'In Pflanzenzellen ist die Konzentration gelöster Stoffe geringer als im Wasser.',
      'Blutzellen können Wasser nicht durch ihre Membran aufnehmen.',
    ],
    'Die Tierzelle ist nur von einer Membran begrenzt, die dem Druck nicht standhält. Die Pflanzenzelle hat eine zusätzliche stabile Hülle.',
    'Zellen unterscheiden sich im Aufbau ihrer äußeren Begrenzung. Das hat Folgen dafür, wie viel Wasser sie bei niedriger Außenkonzentration aufnehmen können.',
  ),
  os.mic(
    'plasmolyse-scharf',
    'Das Zwiebelhäutchen besteht aus nur einer Zellschicht und eignet sich daher gut für das Durchlichtmikroskop. Vor jeder Beobachtung wird das Bild zuerst scharf gestellt.',
    {
      question: 'Ein Abzugspräparat der Zwiebelepidermis liegt unter dem 10er-Objektiv. Stelle das Bild mit Grob- und Feintrieb scharf, bevor du die Lösung zugibst.',
      mode: 'focus',
      specimen: 'zwiebel',
      objective: 10,
      focusAt: 47,
      solution: 'Grobtrieb 45, Feintrieb +2',
      explanation: 'Zuerst nähert man sich mit dem Grobtrieb, dann stellt man mit dem Feintrieb nach. Bei starker Vergrößerung ist der scharfe Bereich schmal.',
    },
  ),
)

// ═══ Passiver und aktiver Membrantransport (bi-gk11-lb1-transport) ═══════════

const tr = bank('transport', 'Wikipedia: Biomembran', 'https://de.wikipedia.org/wiki/Biomembran')

const TRANSPORT = gen(
  tr.classify(
    'passiv-aktiv',
    'Passiver oder aktiver Transport? Ordne das Beispiel zu.',
    ['Passiver Transport', 'Aktiver Transport'],
    [
      ['Sauerstoff diffundiert aus den Lungenbläschen ins Blut', 0],
      ['Glucose gelangt über Carrier in rote Blutzellen (erleichterte Diffusion)', 0],
      ['Wasser durchtritt Aquaporine', 0],
      ['Die Natrium-Kalium-Pumpe transportiert Natrium-Ionen aus der Zelle', 1],
      ['Wurzelzellen nehmen Mineralionen gegen das Konzentrationsgefälle auf', 1],
      ['Eine Protonenpumpe transportiert H⁺-Ionen unter ATP-Verbrauch', 1],
    ],
    'Passiver Transport folgt dem Konzentrationsgefälle und benötigt keine Stoffwechselenergie. Aktiver Transport arbeitet gegen das Gefälle und verbraucht ATP.',
    'Das Kriterium zur Einteilung ist der Energiebedarf der Zelle. Auch ein Transportprotein kann passiv arbeiten, wenn der Stoff dem Gefälle folgt.',
  ),
  tr.classify(
    'transportweg',
    'Auf welchem Weg gelangt der Stoff durch die Membran? Ordne zu.',
    ['Direkt durch die Lipid-Doppelschicht', 'Durch Kanalproteine', 'Mit Trägerproteinen (Carrier, Pumpen)'],
    [
      ['Sauerstoff', 0],
      ['Kohlenstoffdioxid', 0],
      ['Kalium-Ionen im Ruhezustand', 1],
      ['Wasser im Schnellverkehr', 1],
      ['Glucose in Erythrocyten', 2],
      ['Natrium-Ionen gegen ihr Konzentrationsgefälle', 2],
    ],
    'Kleine, unpolare Moleküle durchdringen die Lipid-Doppelschicht. Geladene Teilchen brauchen Kanäle oder Carrier, und Transport gegen ein Gefälle erfordert Pumpen.',
    'Die Membran besteht aus Phospholipiden mit hydrophobem Inneren. Unpolare Stoffe können dieses Innere leichter durchqueren als polare oder geladene Stoffe.',
  ),
  tr.match(
    'membran-bestandteile',
    'Welche Aufgabe hat der Bestandteil der Biomembran? Ordne zu. Eine Aufgabe passt zu keinem.',
    ['Phospholipid-Doppelschicht', 'Integrales Membranprotein', 'Glykoprotein', 'Cholesterin'],
    [
      'Grundgerüst mit hydrophobem Inneren, wirkt als Barriere',
      'Durchspannt die Membran und bildet Kanäle oder Carrier',
      'Trägt Zuckerketten an der Außenseite und dient der Zellerkennung',
      'Beeinflusst die Beweglichkeit der Lipide in der Membran',
    ],
    'Starre Hülle aus Cellulose, die die Zelle formstabil macht',
    'Das Flüssig-Mosaik-Modell beschreibt die Membran als bewegliche Lipidschicht, in die Proteine eingelagert sind. Die Bestandteile können sich seitlich verschieben.',
    'Die Membran ist asymmetrisch: Innen- und Außenseite tragen unterschiedliche Bestandteile. Das ist wichtig für die Erkennung und für Signalprozesse.',
  ),
  tr.sort(
    'carrier-zyklus',
    'Ein Carrier befördert Glucose in die Zelle. Ordne die Schritte.',
    [
      'Glucose bindet an die Bindestelle des Carriers an der Außenseite',
      'Der Carrier ändert seine räumliche Form',
      'Die Glucose wird auf der Innenseite freigesetzt',
      'Der Carrier kehrt in seine Ausgangsform zurück',
    ],
    'Der Carrier bindet den Stoff spezifisch, ändert dabei seine Form und gibt ihn auf der anderen Seite ab. Danach steht er für den nächsten Transport bereit.',
    'Transportproteine sind stoffspezifisch und lassen sich durch ähnliche Moleküle blockieren. Sie sind in die Membran eingelagert.',
  ),
  tr.sort(
    'nak-pumpe',
    'Die Natrium-Kalium-Pumpe arbeitet in Zyklen. Ordne die Schritte eines Zyklus.',
    [
      'Drei Natrium-Ionen binden an der Innenseite der Pumpe',
      'ATP wird gespalten und die Pumpe phosphoryliert',
      'Die Pumpe ändert ihre Form, die Natrium-Ionen werden nach außen abgegeben',
      'Zwei Kalium-Ionen binden an der Außenseite',
      'Die Phosphatgruppe wird abgespalten, die Kalium-Ionen gelangen ins Zellinnere',
    ],
    'Pro Zyklus werden drei Natrium-Ionen nach außen und zwei Kalium-Ionen nach innen befördert. Dabei wird ein ATP gespalten.',
    'Die Pumpe erhält die Konzentrationsunterschiede von Natrium und Kalium über der Membran aufrecht. Das Ruhepotenzial der Nervenzelle beruht darauf.',
  ),
  tr.calc(
    'nak-atp',
    'Pro Zyklus befördert die Natrium-Kalium-Pumpe 3 Natrium-Ionen aus der Zelle und verbraucht dabei 1 ATP (gegeben). Wie viele ATP-Moleküle sind nötig, um 60 Natrium-Ionen hinauszupumpen?',
    20,
    'ATP',
    '60 : 3 = 20 Zyklen, also 20 ATP',
    'Man teilt die Zahl der Ionen durch die Ionenzahl pro Zyklus. Jeder Zyklus kostet ein ATP.',
    'Aktiver Transport erfordert Energie in Form von ATP. Ein großer Teil des Energieumsatzes von Nervenzellen wird für diese Pumpen verwendet.',
  ),
  tr.calc(
    'diffusionszeit',
    'Die Diffusionszeit wächst mit dem Quadrat der Strecke. Ein Stoff braucht in dieser Aufgabe für 10 µm eine Zeit von 0,05 s. Wie lange braucht er für 100 µm? Gib die Zeit in Sekunden an.',
    5,
    's',
    '100 µm ist das Zehnfache; Zeit mal 10², also 0,05 s · 100 = 5 s',
    'Die Strecke wird zehnmal so lang, die Zeit wächst daher auf das 100-Fache.',
    'Diffusion ist nur über sehr kurze Strecken schnell. Große Organismen benötigen deshalb Kreislaufsysteme für den Stofftransport.',
  ),
  tr.curve(
    'carrier-saettigung',
    'Transportproteine arbeiten spezifisch und lassen sich in ihrer Zahl nicht beliebig steigern. Die Aufnahmerate wird in Versuchen für verschiedene Außenkonzentrationen gemessen.',
    {
      question:
        'Glucose wird über Carrier in eine Zelle aufgenommen. Die Zelle besitzt in dieser Aufgabe eine begrenzte Zahl von Carriern. Zeichne die Aufnahmerate in Abhängigkeit von der Glucosekonzentration außen.',
      xAxis: { min: 0, max: 16, step: 2, label: 'Glucose außen in mmol/L' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Aufnahmerate in %' },
      sample: pts([0, 0], [1, 30], [2, 50], [4, 67], [8, 80], [12, 86], [16, 89]),
      features: [
        { type: 'passesThrough', x: 0, y: 0, tolY: 8 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 6 },
        { type: 'flat', from: 11, to: 16, tol: 8 },
      ],
      solution: 'Zunächst steiler Anstieg, dann abflachende Kurve, die sich einem Höchstwert annähert.',
      explanation: 'Bei hoher Konzentration sind alle Carrier besetzt, die Rate steigt nicht weiter. Man spricht von Sättigung.',
    },
  ),
  tr.curve(
    'diffusion-linear',
    'Bei freier Diffusion durch die Lipid-Doppelschicht wirkt allein das Konzentrationsgefälle. Es gibt keine Bindestellen, die besetzt werden könnten.',
    {
      question:
        'Sauerstoff diffundiert durch eine Membran. Zeichne die Aufnahmerate in Abhängigkeit vom Konzentrationsunterschied zwischen außen und innen.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Konz.-Unterschied (Einh.)' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Aufnahmerate in %' },
      sample: pts([0, 0], [2, 20], [4, 40], [6, 60], [8, 80], [10, 100]),
      features: [
        { type: 'passesThrough', x: 0, y: 0, tolY: 8 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 10, minChange: 60 },
        { type: 'passesThrough', x: 5, y: 50, tolX: 1, tolY: 12 },
      ],
      solution: 'Eine ansteigende Gerade durch den Ursprung.',
      explanation: 'Die Rate ist dem Konzentrationsunterschied proportional und sättigt nicht, weil keine begrenzte Zahl von Bindestellen beteiligt ist.',
    },
  ),
  tr.mc(
    'atmungsgift-hypothese',
    'Eine Wurzelzelle nimmt Nitrat-Ionen auf, bis die Konzentration innen höher ist als außen. Nach Zugabe eines Atmungsgiftes, das die ATP-Bildung hemmt, stoppt die Aufnahme. Was folgt daraus?',
    'Die Aufnahme ist aktiv, benötigt ATP und läuft gegen das Gefälle.',
    [
      'Die Aufnahme ist reine Diffusion durch die Lipid-Doppelschicht.',
      'Das Atmungsgift zerstört die Zellwand der Wurzelzelle.',
      'Nitrat wird nur bei Dunkelheit in die Zelle aufgenommen.',
    ],
    'Passiver Transport läuft entlang des Gefälles auch ohne ATP weiter. Dass die Aufnahme bei Energiemangel endet, zeigt den Energiebedarf.',
    'Hemmstoffversuche helfen herauszufinden, ob ein Transport aktiv ist. Man vergleicht die Aufnahme mit und ohne Stoffwechselhemmung.',
  ),
  tr.multi(
    'fluessig-mosaik',
    'Welche Aussagen zum Flüssig-Mosaik-Modell der Biomembran sind richtig? Wähle alle zutreffenden aus.',
    [
      'Lipide und viele Proteine können sich seitlich in der Membran bewegen.',
      'Die hydrophilen Köpfe der Phospholipide zeigen zum wässrigen Milieu.',
      'Innen- und Außenseite der Membran sind unterschiedlich aufgebaut.',
    ],
    [
      'Die Fettsäureketten der Phospholipide zeigen nach außen zum Wasser.',
      'Alle Membranproteine sind unbeweglich an einem Ort verankert.',
    ],
    'Die Membran verhält sich wie eine zähe Flüssigkeit, in der Proteine wie Eisberge schwimmen. Die wasserabweisenden Ketten liegen im Inneren der Doppelschicht.',
    'Das Modell wurde 1972 von Singer und Nicolson vorgeschlagen. Es erklärt Beweglichkeit und Selektivität der Biomembran.',
  ),
  tr.text(
    'endocytose',
    'Wie heißt die Aufnahme großer Partikel in die Zelle durch Einstülpen und Abschnüren der Zellmembran zu einem Vesikel?',
    ['Endocytose', 'Endozytose', 'die Endocytose', 'Phagocytose', 'Phagozytose'],
    'Endocytose',
    'Dabei wird ein Stück Membran in das Zellinnere verlagert. Bei festen Partikeln spricht man von Phagocytose, bei Flüssigkeitströpfchen von Pinocytose.',
    'Große Teilchen können weder durch Kanäle noch durch Carrier in die Zelle gelangen. Für sie nutzt die Zelle die Beweglichkeit ihrer Membran.',
  ),
  tr.classify(
    'endo-exo',
    'Handelt es sich um Endocytose oder um Exocytose? Ordne zu.',
    ['Endocytose', 'Exocytose'],
    [
      ['Eine Fresszelle nimmt ein Bakterium auf', 0],
      ['Aufnahme von LDL-Partikeln über Rezeptoren', 0],
      ['Aufnahme von Flüssigkeitströpfchen durch Pinocytose', 0],
      ['Eine Nervenzelle gibt Überträgerstoffe in den synaptischen Spalt ab', 1],
      ['Eine Drüsenzelle scheidet Verdauungsenzyme aus', 1],
      ['Vesikel verschmelzen mit der Zellmembran und vergrößern sie', 1],
    ],
    'Bei der Endocytose wandert Material in die Zelle, bei der Exocytose aus der Zelle heraus. Beide Vorgänge brauchen ATP und laufen über Vesikel.',
    'Vesikeltransport verändert die Fläche der Zellmembran. Aufnahme und Abgabe halten sich in einer Zelle in etwa die Waage.',
  ),
  tr.mc(
    'ionen-barriere',
    'Warum können geladene Ionen die Lipid-Doppelschicht ohne Proteine kaum durchdringen?',
    'Das Innere der Doppelschicht ist hydrophob, Ionen sind hydrophil.',
    [
      'Die Lipidschicht ist für alle Teilchen undurchlässig, auch für Sauerstoff.',
      'Ionen sind größer als alle Proteine in der Membran.',
      'Die Membran ist nur an der Außenseite für Ionen durchlässig.',
    ],
    'Ionen sind von einer Hülle aus Wassermolekülen umgeben. Diese Hülle lässt sich nicht ohne Weiteres durch den fettartigen Membranbereich bewegen.',
    'Die Selektivität der Membran beruht auf dem Zusammenspiel von Lipiden und Proteinen. Nur Proteine ermöglichen den kontrollierten Durchtritt geladener Stoffe.',
  ),
  tr.match(
    'transport-beispiele',
    'Ordne jeder Transportart ein passendes Beispiel zu. Ein Beispiel passt zu keiner Transportart.',
    ['Einfache Diffusion', 'Erleichterte Diffusion', 'Primär aktiver Transport', 'Exocytose'],
    [
      'Sauerstoff tritt aus den Lungenbläschen ins Blut',
      'Glucoseaufnahme in rote Blutzellen über ein Transportprotein',
      'Natrium-Kalium-ATPase',
      'Insulinabgabe aus Zellen der Bauchspeicheldrüse',
    ],
    'Aufquellen von Samen in feuchtem Boden',
    'Man unterscheidet Transportvorgänge danach, ob Energie nötig ist und ob Proteine beteiligt sind. Vesikeltransport gehört zu den Verfahren für große Moleküle.',
    'Die Zelle nutzt mehrere Transportwege nebeneinander. Welcher Weg für einen Stoff gilt, hängt von Größe, Ladung und Konzentrationsgefälle ab.',
  ),
  tr.text(
    'carrier',
    'Wie nennt man Membranproteine, die einen Stoff spezifisch binden, dabei ihre räumliche Form ändern und ihn auf der anderen Seite freisetzen?',
    ['Carrier', 'Trägerprotein', 'Trägerproteine', 'Transporter', 'Carrierprotein'],
    'Carrier (Trägerproteine)',
    'Anders als ein Kanal bildet ein solches Protein keinen durchgehenden Tunnel. Es kann gesättigt werden, wenn alle Bindestellen besetzt sind.',
    'Transportproteine ermöglichen den Durchtritt von Stoffen, die die Lipidschicht allein nicht queren können. Manche bilden dafür einen Tunnel, andere arbeiten wie ein Fährmann.',
  ),
  tr.cause(
    'diffusion-anpassung',
    'Welche Anpassung begünstigt den Stoffaustausch? Ordne dem Bau die Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Mikrovilli der Darmzellen', 'Große Fläche für die Aufnahme von Nährstoffen'],
      ['Lungenbläschen mit sehr dünner Wand', 'Kurze Diffusionsstrecke für Gase'],
      ['Ständiger Abtransport durch das Blut', 'Das Konzentrationsgefälle bleibt erhalten'],
    ],
    ['Die Membran wird für alle Stoffe undurchlässig'],
    'Die Diffusionsrate ist größer bei hohem Konzentrationsgefälle, großer Austauschfläche und kurzer Strecke. Zahlreiche Organe sind darauf optimiert.',
    'Die Geschwindigkeit der Diffusion hängt von mehreren Faktoren ab. Lebewesen haben Anpassungen entwickelt, die diese Faktoren zu ihrem Vorteil verändern.',
    { left: 'Bau', right: 'Wirkung' },
  ),
)

// ═══ Wassertransport der Pflanze (bi-gk11-lb1-wassertransport) ═══════════════

const wt = bank('wassertransport', 'Wikipedia: Transpiration (Pflanzen)', 'https://de.wikipedia.org/wiki/Transpiration_(Pflanzen)')

const WASSERTRANSPORT = gen(
  wt.sort(
    'wasserweg',
    'Wasser gelangt aus dem Boden in die Atmosphäre. Ordne den Weg durch die Pflanze.',
    [
      'Bodenwasser',
      'Wurzelhaarzelle',
      'Wurzelrinde',
      'Xylemgefäße von Wurzel und Sprossachse',
      'Leitbündel im Laubblatt',
      'Mesophyllzellen und Zellzwischenräume',
      'Spaltöffnung',
    ],
    'Wasser wird von den Wurzelhaaren aufgenommen und strömt über die Wurzelrinde in die Gefäße. Von dort steigt es in Sprossachse und Blatt und verdunstet über die Spaltöffnungen.',
    'Der Wasserstrom durch die Pflanze ist ein durchgehender Weg vom Boden bis in die Luft. Er besteht aus Aufnahme, Leitung und Abgabe.',
  ),
  wt.cause(
    'antriebskraefte',
    'Welche Erscheinung beruht auf welcher Ursache? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Wasser verdunstet an den Blättern', 'Sog im Xylem, der Wasser nachzieht'],
      ['Wassermoleküle haften aneinander', 'Die Wassersäule im Gefäß reißt nicht ab'],
      ['Wassermoleküle haften an der Gefäßwand', 'Wasser steigt in sehr engen Röhren von selbst an'],
      ['Wurzeldruck bei geringer Transpiration', 'Wassertropfen an Blatträndern bei feuchter Luft'],
    ],
    ['Das Phloem pumpt Wasser nach oben'],
    'Der Wasseraufstieg in hohen Bäumen beruht vor allem auf dem Sog der Transpiration. Die Kohäsion überträgt ihn auf die gesamte Wassersäule.',
    'Mehrere Kräfte wirken beim Wassertransport zusammen. Sie beruhen auf den Eigenschaften des Wassers als Dipol-Molekül.',
    { left: 'Ursache', right: 'Wirkung' },
  ),
  wt.classify(
    'wasserbewegung',
    'Welcher Vorgang erklärt die Wasserbewegung? Ordne zu.',
    ['Osmose', 'Kapillarität (Adhäsion)', 'Transpirationssog'],
    [
      ['Aufnahme von Wasser in Wurzelhaarzellen', 0],
      ['Wasserübertritt von Rindenzelle zu Rindenzelle', 0],
      ['Aufstieg des Wassers in sehr feinen Röhren', 1],
      ['Benetzung der Gefäßwand durch Wasser', 1],
      ['Verdunstung aus den Mesophyllzellen des Blattes', 2],
      ['Zug auf die Wassersäule im Xylem', 2],
    ],
    'In der Wurzel strömt Wasser osmotisch in die Zellen. In den engen Gefäßen trägt die Adhäsion zum Aufstieg bei. In der Krone zieht die Verdunstung das Wasser nach.',
    'Welche Kraft den Wassertransport dominiert, hängt vom Abschnitt des Weges ab. Mehrere Prozesse greifen auf dem Weg vom Boden bis zur Blattspitze ineinander.',
  ),
  wt.calc(
    'potometer-rate',
    'In einem Potometer wandert die Luftblase in 10 Minuten 25 mm weit. Der Querschnitt der Kapillare beträgt 1,2 mm² (gegeben). Wie viel Wasser nimmt der Zweig je Minute auf? Gib das Volumen in mm³ an.',
    3,
    'mm³ je min',
    '25 mm · 1,2 mm² = 30 mm³ in 10 min; 30 mm³ : 10 min = 3 mm³ je min',
    'Das Volumen ergibt sich aus Weg mal Querschnitt. Die Aufnahme je Minute erhält man, indem man durch die Zeit teilt.',
    'Ein Potometer misst die Wasseraufnahme eines abgeschnittenen Sprosses. Sie wird näherungsweise der Transpiration gleichgesetzt.',
  ),
  wt.calc(
    'maisfeld',
    'Eine Maispflanze gibt an einem Sommertag in dieser Aufgabe etwa 3 L Wasser ab. Auf 1 m² Feld wachsen 8 Pflanzen. Wie viel Wasser gibt der Bestand auf 1 m² an diesem Tag ab? Gib die Menge in Litern an.',
    24,
    'L je m²',
    '3 L · 8 = 24 L je m²',
    'Man multipliziert die Wassermenge einer Pflanze mit der Zahl der Pflanzen je Quadratmeter.',
    'Pflanzen verdunsten große Wassermengen, weil sie ihre Spaltöffnungen für die Aufnahme von CO₂ öffnen müssen. Der Wasserverlust ist die Kehrseite des Gasaustausches.',
  ),
  wt.curve(
    'transpiration-tag',
    'Die Transpiration hängt von Licht, Temperatur und Luftfeuchtigkeit ab. Sie verändert sich im Verlauf des Tages.',
    {
      question:
        'Eine Pflanze steht an einem sonnigen, trockenen Sommertag im Freien. Zeichne den Verlauf der Transpirationsrate über 24 Stunden.',
      xAxis: { min: 0, max: 24, step: 3, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Transpirationsrate in %' },
      sample: pts([0, 5], [4, 4], [7, 25], [10, 65], [13, 95], [15, 90], [18, 50], [21, 12], [24, 5]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 13, tol: 4 },
        { type: 'startsAt', y: 5, tol: 12 },
        { type: 'endsAt', y: 5, tol: 12 },
      ],
      solution: 'Nachts geringe Werte, Anstieg am Vormittag, Höchstwert am frühen Nachmittag, danach Abfall.',
      explanation: 'Mit Sonnenlicht öffnen sich die Spaltöffnungen und die Luft erwärmt sich, die Transpiration nimmt zu. Nachts sind die Spalten weitgehend geschlossen.',
    },
  ),
  wt.curve(
    'potometer-wind',
    'Im Potometer lässt sich die Wirkung äußerer Faktoren auf die Wasseraufnahme eines Zweiges messen. Um jedes Blatt liegt eine dünne Schicht Luft, die mit Wasserdampf angereichert ist.',
    {
      question:
        'Ein Zweig im Potometer nimmt in dieser Aufgabe anfangs 2 mm³ Wasser je Minute auf. Von Minute 10 bis Minute 20 bläst ein Ventilator auf das Blatt, danach wird er abgeschaltet. Zeichne die Wasseraufnahme in Abhängigkeit von der Zeit.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Zeit t in min' },
      yAxis: { min: 0, max: 6, step: 1, label: 'Aufnahme in mm³ je min' },
      sample: pts([0, 2], [8, 2], [10, 2.3], [12, 4.5], [15, 5], [19, 5], [20, 4.6], [23, 2.6], [26, 2], [30, 2]),
      features: [
        { type: 'startsAt', y: 2, tol: 0.7 },
        { type: 'endsAt', y: 2, tol: 0.9 },
        { type: 'maximum', x: 15, tol: 6 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Zunächst konstant bei etwa 2 mm³ je min, Anstieg ab Minute 10, nach Minute 20 Rückgang auf den Ausgangswert.',
      explanation: 'Die Luftbewegung entfernt den wasserdampfreichen Luftmantel am Blatt, das Gefälle steigt, und die Transpiration nimmt zu. Ohne Ventilator stellt sich der alte Wert wieder ein.',
    },
  ),
  wt.mc(
    'kohaesion~mc',
    'Warum reißt die Wassersäule in den Xylemgefäßen auch bei starkem Sog nicht ab?',
    'Wasserstoffbrücken halten die Wassermoleküle zusammen.',
    [
      'Das Phloem drückt ständig neues Wasser von oben nach.',
      'Die Gefäßwände sind für Wasser völlig undurchlässig.',
      'Nachts sind alle Spaltöffnungen der Blätter geschlossen.',
    ],
    'Wasser ist ein Dipol-Molekül. Zwischen benachbarten Molekülen bestehen Anziehungskräfte, die auch einen Zug von mehreren Atmosphären aushalten.',
    'Der Zusammenhalt gleichartiger Teilchen wird als Kohäsion bezeichnet. Im Xylem ermöglicht sie, dass sich der Sog bis in die Wurzel fortpflanzt.',
  ),
  wt.mc(
    'guttation',
    'Morgens findet man an den Blatträndern einer Pflanze Wassertropfen, obwohl die Luft sehr feucht ist. Wodurch lässt sich das erklären?',
    'Wurzeldruck presst Wasser aus Hydathoden, die Transpiration ist gering.',
    [
      'Der Tau kondensiert immer nur an den Blatträndern.',
      'Die Spaltöffnungen sind weit geöffnet und die Verdunstung ist hoch.',
      'Das Phloem gibt am Blattrand Zuckerlösung nach außen ab.',
    ],
    'Bei hoher Luftfeuchte ist die Verdunstung schwach, der Sog gering. Die Wurzeln pressen dennoch Wasser in die Gefäße, das flüssig austritt.',
    'Die Abgabe flüssigen Wassers durch spezielle Öffnungen heißt Guttation. Sie tritt vor allem in feuchten Nächten und frühmorgens auf.',
  ),
  wt.multi(
    'transpirationsfaktoren',
    'Welche Bedingungen erhöhen die Transpirationsrate eines Blattes? Wähle alle zutreffenden aus.',
    ['Höhere Temperatur', 'Wind', 'Geringere Luftfeuchtigkeit', 'Weit geöffnete Spaltöffnungen'],
    ['Hohe Luftfeuchtigkeit', 'Windstille', 'Geschlossene Spaltöffnungen'],
    'Die Verdunstung nimmt zu, wenn das Gefälle des Wasserdampfs zwischen Blattinnerem und Luft größer wird. Wind trägt den Wasserdampf fort.',
    'Die Transpiration wird von äußeren Faktoren und von der Öffnungsweite der Spaltöffnungen bestimmt. Die Pflanze regelt sie über ihre Schließzellen.',
  ),
  wt.match(
    'kohaesion~match',
    'Ordne die Fachbegriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Transpiration', 'Adhäsion', 'Kohäsion', 'Guttation'],
    [
      'Abgabe von Wasserdampf durch Pflanzen',
      'Anhaften der Wassermoleküle an der Gefäßwand',
      'Zusammenhalt der Wassermoleküle untereinander',
      'Abgabe flüssigen Wassers an Blatträndern',
    ],
    'Aufnahme fester Partikel durch Einstülpen der Zellmembran',
    'Beim Wassertransport wirken die Eigenschaften des Wassers zusammen. Kräfte zwischen gleichen und zwischen verschiedenen Teilchen spielen eine Rolle.',
    'Die Fachbegriffe beschreiben Eigenschaften des Wassers und Vorgänge der Pflanze. Sie ergeben zusammen das Bild vom Transpirationssog.',
  ),
  wt.text(
    'xylem',
    'Wie heißt das Leitgewebe aus toten, verholzten Röhren, durch das Wasser und Mineralsalze von der Wurzel in den Spross strömen?',
    ['Xylem', 'das Xylem', 'Holzteil', 'Gefäße'],
    'Xylem (Holzteil)',
    'Die Röhren sind nach dem Absterben der Zellen hohl. Die verholzten Wände halten dem Unterdruck stand.',
    'Das Leitgewebe liegt in den Leitbündeln der Sprossachse meist innen. Es gehört neben dem Phloem zu den beiden Transportgeweben der Pflanze.',
  ),
  wt.text(
    'potometer',
    'Wie heißt das Messgerät, mit dem man die Wasseraufnahme eines abgeschnittenen Sprosses bestimmt?',
    ['Potometer', 'das Potometer'],
    'Potometer',
    'An einer waagerechten Kapillare verfolgt man eine Luftblase, die mit dem aufgenommenen Wasser wandert.',
    'Mit dem Gerät lassen sich äußere Faktoren wie Licht, Wind oder Luftfeuchte vergleichen. Die Messung beruht darauf, dass die Pflanze Wasser nachsaugt.',
  ),
  wt.cause(
    'versuch-folge',
    'Welche Beobachtung erwartet man bei dem Versuch? Ordne zu. Eine Beobachtung bleibt übrig.',
    [
      ['Blattunterseiten werden mit Vaseline bestrichen', 'Die Transpiration sinkt stark, weil die Spaltöffnungen verschlossen sind'],
      ['Ein beblätterter Zweig wird in eine Plastiktüte gesteckt', 'Innen beschlägt die Tüte durch Wasserdampf'],
      ['Ein Zweig steht in angefärbtem Wasser', 'Die Xylemgefäße färben sich und der Wasserweg wird sichtbar'],
    ],
    ['Die Blätter färben sich sofort bunt durch Chlorophyllabbau'],
    'Die Versuche zeigen die Transpiration und den Weg des Wassers. Sie beruhen auf einfachen Beobachtungen im Schulpraktikum.',
    'Schulversuche zum Wassertransport verwenden Zweige mit Blättern. Man stellt sie in Wasser oder umhüllt sie, um Wasserabgabe und Weg sichtbar zu machen.',
    { left: 'Versuch', right: 'Beobachtung' },
  ),
  wt.sort(
    'sog-kette',
    'Der Transpirationssog beruht auf einer Ursachenkette. Ordne sie.',
    [
      'Wasser verdunstet aus den Mesophyllzellen',
      'Das Wasserpotenzial dieser Zellen sinkt, sie entziehen den Gefäßen Wasser',
      'Der Zug überträgt sich wegen der Kohäsion durch die Wassersäule im Xylem',
      'Wasser wird in den Wurzeln nachgezogen',
      'Wurzelhaarzellen nehmen osmotisch Wasser aus dem Boden auf',
    ],
    'Die Verdunstung am oberen Ende erzeugt einen Zug, der sich bis zur Wurzel fortsetzt. Dort strömt Wasser aus dem Boden nach.',
    'Der Wasserstrom durch die Pflanze benötigt keine Stoffwechselenergie der Pflanze. Er wird durch physikalische Kräfte angetrieben.',
  ),
  wt.mc(
    'ringelversuch',
    'Bei einem Baum wird ein breiter Ring Rinde samt Bast entfernt, das Holz bleibt unversehrt. Die Krone bleibt zunächst grün, nach Monaten sterben die Wurzeln. Was erklärt das?',
    'Das Xylem im Holz leitet Wasser weiter, das Phloem ist unterbrochen.',
    [
      'Das Xylem liegt in der Rinde und ist dort unterbrochen.',
      'Die Wurzeln können ohne Licht kein Wasser aus dem Boden aufnehmen.',
      'Die Krone vertrocknet, weil der Sog im Holz fehlt.',
    ],
    'Der Wassertransport im Holz funktioniert noch, die Krone bleibt versorgt. Die Wurzeln hängen aber vom Zuckernachschub aus den Blättern ab.',
    'Beim Ringelversuch wird ein Teil des Stammes gezielt verletzt. Man beobachtet dann, welche Teile der Pflanze weiter versorgt werden und welche nicht.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════

export const BIOLOGIE_GK11_NEU_ERG_A_GENERATORS: Record<string, Topic['generate']> = {
  'bi-gk11-lb1-zellen__neu': ZELLEN,
  'bi-gk11-lb1-organellen__neu': ORGANELLEN,
  'bi-gk11-lb1-gewebe': GEWEBE,
  'bi-gk11-lb1-osmose': OSMOSE,
  'bi-gk11-lb1-transport': TRANSPORT,
  'bi-gk11-lb1-wassertransport': WASSERTRANSPORT,
}
