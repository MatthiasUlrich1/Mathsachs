/**
 * Biologie-Ergänzungspool, Gruppe ZelleGenetik (Katalog: docs/lehrplan-mapping/biologie-ergaenzung-katalog.md).
 * Einträge: { id: 'bio-erg-<slug>', title, level, generate }; dedupeKey je Aufgabe 'bio:erg:<slug>:<fakt>'.
 * Freigegeben am 19.12.2026 (BIOLOGIE_ERG_RELEASED_IDS).
 *
 * Aufbau: je Thema eine Liste einzeln formulierter Aufgaben. `key` = Aufgaben-Identität (dedupeKey);
 * Teil vor `~` = Fakt-Gruppe (contentIds). Bilder: nur vorhandene Assets in `public/anatomy`
 * (Wikimedia Commons, unverändert; Lizenzen in `public/anatomy/ATTRIBUTION.md`).
 */
import type { Rng } from '../lib/rng'
import type { BiologieErgTopic } from './biologieErgaenzung'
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

/**
 * Blattquerschnitt fuer die Aufgabe mit Spaltoeffnung und Schliesszellen: beide Felder liegen im Shared-Asset auf gleicher
 * Hoehe dicht nebeneinander und ueberlappen auf Handys. Hier nur lokal auseinandergezogen (das Shared-Asset bleibt
 * unveraendert, damit die freigegebenen K6/K9-Themen identisch bleiben).
 */
const LEAF_STOMA_ASSET = {
  ...LEAF_CROSS_SECTION_ASSET,
  slots: LEAF_CROSS_SECTION_ASSET.slots.map((sl) =>
    sl.id === 'spaltoeffnung' ? { ...sl, x: 32 } : sl.id === 'schliesszellen' ? { ...sl, x: 63 } : sl,
  ),
}
import { MITOSIS_PHASES_ASSET } from './anatomyAssetsK10'
import { foodWebTask, type FoodWebTaskInput } from './foodWebTaskHelpers'
import {
  causeEffectTask,
  cdSamplesFromFunction,
  curveDrawTask,
  imageLabelSlotsTask,
  microscopeTask,
  mixedVariants,
  pedigreeTask,
  punnettTask,
  sequenceTask,
  textTask,
  valueTask,
  type CurveDrawTaskInput,
  type MicroscopeTaskInput,
  type PedigreeTaskInput,
  type PunnettTaskInput,
  type SequenceTaskInput,
} from './taskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

function withIds(t: Task, o: { dedupeKey: string; contentIds: string[] }): Task {
  return { ...t, dedupeKey: o.dedupeKey, contentIds: o.contentIds }
}

interface ValueSpec {
  q: string
  value: number
  kind?: 'integer' | 'decimal'
  unit?: string
  solution: string
  e: string
}

/** Werkzeugkasten je Thema: `slug` = Themen-Kürzel für die Identitäten. */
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
      (k: string, q: string, pairs: Array<[string, string]>, distractorEffects: string[], e: string, w: string): Gen =>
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
    text:
      (k: string, q: string, accepted: string[], solution: string, e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution, explanation: e, fachwissen: fw(w), ...ids(k) }),
    /** Zahlenaufgabe; `make` darf per rng Zahlen variieren (gleiche Identität). */
    value:
      (k: string, w: string, make: (rng: Rng) => ValueSpec): Gen =>
      (rng) => {
        const s = make(rng)
        return {
          ...valueTask({
            question: s.q,
            answerKind: s.kind ?? 'integer',
            value: s.value,
            unit: s.unit,
            solution: s.solution,
            explanation: s.e,
            fachwissen: fw(w),
            dedupeKey: id(k),
          }),
          contentIds: [fact(k)],
        }
      },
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
          instruction: asset.drawLeaders
            ? 'Ziehe die Bezeichnungen in die Felder. Die Linien zeigen auf die Stelle im Bild.'
            : 'Ziehe die Bezeichnungen in die Felder auf den Nummern im Bild.',
          rng,
          ...ids(k),
        })
      },
    micro:
      (k: string, w: string, input: Omit<MicroscopeTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...microscopeTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    punnett:
      (k: string, w: string, input: Omit<PunnettTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...punnettTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    seq:
      (k: string, w: string, input: Omit<SequenceTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...sequenceTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    ped:
      (k: string, w: string, input: Omit<PedigreeTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...pedigreeTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    web:
      (k: string, w: string, input: Omit<FoodWebTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...foodWebTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
  }
}

const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

// ═══ Bilder (vorhandene Dateien in public/anatomy, unverändert; Felder nur UI-Overlay) ═══

const slotDef = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): AnatomySlotDef => ({
  id,
  label,
  x,
  y,
  targetX,
  targetY,
  functionDe: label,
  wissen: label,
  concept: `bio:erg:zg:bild:${id}`,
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

/** Lichtmikroskop ohne Beschriftung (Tomia, CC BY 2.5). */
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
    slotDef('okular', 'Okular', 83, 6, 66, 6.5),
    slotDef('tubus', 'Tubus', 88, 20, 66, 30),
    slotDef('revolver', 'Objektivrevolver', 76, 34, 70, 45.5),
    slotDef('objektiv', 'Objektiv', 31, 58, 64.5, 54),
    slotDef('objekttisch', 'Objekttisch', 88, 72, 80, 60.5),
    slotDef('spiegel', 'Spiegel', 86, 97, 64, 82),
    slotDef('stativ', 'Stativ', 31, 44, 16, 52),
    slotDef('grobtrieb', 'Grobtrieb', 6, 70, 34, 71.5),
    slotDef('fuss', 'Fuß', 14, 97, 20, 90),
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
    slotDef('plasma', 'Zellplasma', 16, 30.5, 45.3, 30.3),
    slotDef('membran', 'Zellmembran', 16, 36.9, 36.2, 36.6),
    slotDef('wand', 'Zellwand', 16, 43.3, 34.4, 43.3),
    slotDef('kapsel', 'Kapsel', 16, 49.6, 30.9, 49.4),
    slotDef('erbsubstanz', 'Erbsubstanz', 16, 62.4, 63.8, 62.2),
    slotDef('plasmid', 'Plasmid', 16, 68.8, 50.3, 68.8),
    slotDef('geissel', 'Geißel', 16, 87.9, 60.9, 87.9),
  ],
}

/** Nervenzelle ohne Beschriftung (Dhp1080 / Actam, CC BY-SA 3.0). */
const NEURON_ASSET: AnatomyAsset = {
  id: 'neuron-ohne-beschriftung',
  imageSrc: '/anatomy/neuron-ohne-beschriftung.svg',
  imageAlt: 'Nervenzelle mit Dendriten, Zellkörper, Zellkern, Axon mit Hüllzellen und Endverzweigungen, ohne Beschriftung',
  attribution:
    'Dhp1080, SVG-Bearbeitung Actam: „Derived Neuron schema with no labels“. Wikimedia Commons, CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0/ · https://commons.wikimedia.org/wiki/File:Derived_Neuron_schema_with_no_labels.svg (ShareAlike: Bearbeitungen unter gleicher/kompatibler Lizenz; Datei unverändert, Drop-Felder und Leitlinien nur UI-Overlay)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Nervenzelle',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Nervenzelle',
  distractors: [],
  slots: [
    slotDef('dendriten', 'Dendriten', 10, 8, 12, 26),
    slotDef('soma', 'Zellkörper', 30, 90, 26, 57),
    slotDef('kern', 'Zellkern', 10, 90, 22.7, 64),
    slotDef('myelin', 'Myelinscheide (Hüllzellen)', 50, 90, 45.5, 67),
    slotDef('axon', 'Axon', 60, 8, 74, 40),
    slotDef('endknoepfchen', 'Endknöpfchen', 88, 8, 85.3, 23.4),
  ],
}

// ═══ 1 · Mikroskopieren: Dauer- und Frischpräparate, Zeichnungen (OS Kl. 6) ═════════════

const mk = bank('mikroskopieren-dauer-frischpraeparate', 'Wikipedia: Lichtmikroskop', 'https://de.wikipedia.org/wiki/Lichtmikroskop')

const MIKROSKOPIEREN = gen(
  mk.micro('teile-oben', 'Das Licht läuft im Mikroskop von unten durch das Präparat nach oben zum Auge. Jedes Teil auf diesem Weg hat eine eigene Aufgabe.', {
    question: 'Beschrifte die nummerierten Teile des Lichtmikroskops.',
    parts: ['okular', 'tubus', 'revolver', 'objektiv', 'tisch', 'licht', 'grobtrieb'],
    extraNames: ['Deckglas'],
    solution: 'Okular, Tubus, Objektivrevolver, Objektiv, Objekttisch, Lichtquelle, Grobtrieb',
    explanation: 'Die Linsen sitzen oben (Okular) und unten am Revolver (Objektive). Das Präparat liegt auf dem Objekttisch.',
  }),
  mk.micro('teile-bedienung', 'Mit Stellrädern verändert man den Abstand zwischen Linse und Präparat. Eine feste Säule trägt alle Teile des Mikroskops.', {
    question: 'Beschrifte die Teile, mit denen man das Mikroskop bedient und trägt.',
    parts: ['okular', 'objektiv', 'blende', 'feintrieb', 'stativ', 'grobtrieb'],
    extraNames: ['Objektträger'],
    solution: 'Okular, Objektiv, Blende, Feintrieb, Stativ, Grobtrieb',
    explanation: 'Grob- und Feintrieb bewegen Tubus oder Tisch. Die Blende regelt, wie viel Licht das Präparat trifft.',
  }),
  mk.micro('vergroesserung-berechnen', 'Das Licht durchläuft nacheinander zwei Linsensysteme, das Objektiv und das Okular. Die Gesamtvergrößerung ergibt sich aus den Vergrößerungen beider.', {
    question: 'Ein Mikroskop hat ein Okular und ein Objektiv, die jeweils vergrößern. Wie stark vergrößert es insgesamt?',
    mode: 'magnify',
    ask: 'compute',
    eyepiece: 10,
    objective: 40,
    solution: '400-fach',
    explanation: 'Gesamtvergrößerung = Vergrößerung des Okulars mal Vergrößerung des Objektivs = 10 · 40 = 400.',
  }),
  mk.micro('vergroesserung-einstellen', 'Die Gesamtvergrößerung ist das Produkt aus den Vergrößerungen von Okular und Objektiv. Beide Zahlen stehen auf den Linsen.', {
    question: 'Stelle am Mikroskop eine Gesamtvergrößerung von 100-fach ein.',
    mode: 'magnify',
    target: 100,
    solution: 'Okular 10-fach mit Objektiv 10-fach',
    explanation: 'Gesamtvergrößerung = Okular · Objektiv, also 10 · 10 = 100.',
  }),
  mk.micro('scharfstellen-zwiebel', 'Man nähert das Objektiv dem Präparat zunächst von der Seite und stellt dann mit den Triebrädern scharf. Bei starker Vergrößerung ist der scharfe Bereich sehr schmal.', {
    question: 'Stelle das Präparat aus Zwiebelhaut mit dem 40-fach-Objektiv scharf.',
    mode: 'focus',
    specimen: 'zwiebel',
    objective: 40,
    focusAt: 52,
    solution: 'Grobtrieb 50, Feintrieb +2',
    explanation: 'Mit dem Grobtrieb kommt man in die Nähe, das scharfe Bild trifft man bei 40-facher Vergrößerung nur mit dem Feintrieb.',
  }),
  mk.sort(
    'arbeitsschritte',
    'Du mikroskopierst ein fertiges Präparat. Das Objektiv mit der kleinsten Vergrößerung ist schon eingestellt. Bringe die Arbeitsschritte in die richtige Reihenfolge.',
    [
      'Das Präparat auf den Objekttisch legen',
      'Von der Seite schauen und das Objektiv mit dem Grobtrieb dicht an das Präparat heranfahren',
      'Durch das Okular schauen und den Abstand mit dem Grobtrieb vergrößern, bis das Bild scharf ist',
      'Mit dem Feintrieb das Bild genau scharf stellen',
    ],
    'Wer von der Seite schaut, verhindert, dass das Objektiv das Präparat berührt. Erst danach stellt man durch das Okular scharf.',
    'Ein Präparat und das Objektiv können beschädigt werden, wenn sie aneinanderstoßen. Das gilt besonders bei starker Vergrößerung.',
  ),
  mk.sort(
    'zwiebelhaut-praeparieren',
    'Du stellst ein Frischpräparat aus Zwiebelhaut her. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Einen Tropfen Wasser auf den Objektträger geben',
      'Mit der Pinzette ein dünnes Häutchen von der Innenseite einer Zwiebelschuppe abziehen und in den Tropfen legen',
      'Ein Deckglas schräg ansetzen und langsam absenken',
      'Überschüssige Flüssigkeit am Rand mit Filterpapier aufsaugen',
    ],
    'Das Häutchen liegt im Wasser, damit es nicht austrocknet. Das schräge Absenken des Deckglases verhindert Luftblasen.',
    'Ein Frischpräparat wird kurz vor dem Mikroskopieren hergestellt und enthält oft lebende oder frische Zellen. Das Objekt muss so dünn sein, dass Licht hindurchtreten kann.',
  ),
  mk.classify(
    'praeparat-arten',
    'Dauerpräparat oder Frischpräparat? Ordne jede Aussage der passenden Art zu.',
    ['Dauerpräparat', 'Frischpräparat'],
    [
      ['Wird fertig gekauft und ist lange haltbar', 0],
      ['Wird kurz vor dem Mikroskopieren selbst hergestellt', 1],
      ['Das Gewebe ist behandelt und fest eingeschlossen', 0],
      ['Ein Blättchen der Wasserpest liegt im Wassertropfen', 1],
      ['Trocknet nach kurzer Zeit aus', 1],
      ['Kann mehrere Jahre aufbewahrt werden', 0],
    ],
    'Dauerpräparate werden von Fachleuten haltbar gemacht und eingeschlossen. Frischpräparate stellt man selbst her und untersucht sie sofort.',
    'Im Unterricht verwendet man beide Arten, zum Beispiel für Pflanzenstängel oder Insektenbeine. Sie unterscheiden sich in der Herstellung und in der Haltbarkeit.',
  ),
  mk.multi(
    'zeichenregeln',
    'Du zeichnest ein mikroskopisches Bild. Welche Regeln gelten für eine saubere Zeichnung? Wähle alle zutreffenden Aussagen.',
    [
      'Die Zeichnung bekommt eine Überschrift mit dem Namen des Objekts',
      'Die Vergrößerung wird neben der Zeichnung angegeben',
      'Beschriftungslinien verlaufen waagerecht und kreuzen sich nicht',
    ],
    [
      'Die Zellen werden bunt ausgemalt, damit sie echt wirken',
      'Schatten werden mit Buntstiften schraffiert',
      'Die Beschriftung wird quer über die Zeichnung geschrieben',
    ],
    'Eine Zeichnung zeigt klare Umrisse mit dünnem Bleistift. Titel, Vergrößerung und Beschriftung machen sie auswertbar.',
    'Mikroskopische Zeichnungen sind keine Kunstwerke, sondern Dokumente einer Beobachtung. Deshalb zeichnet man nur, was man sieht, und verzichtet auf Farbe und Schraffur.',
  ),
  mk.match(
    'teile-funktion',
    'Welches Teil des Mikroskops hat welche Aufgabe? Ein Eintrag bleibt übrig.',
    ['Okular', 'Objektiv', 'Objekttisch', 'Feintrieb'],
    [
      'Linse, durch die man in das Mikroskop schaut',
      'Linse, die dicht über dem Präparat sitzt',
      'Hier liegt das Präparat',
      'Stellt das Bild genau scharf',
    ],
    'Misst die Länge des Präparats',
    'Okular und Objektiv vergrößern das Bild gemeinsam. Der Feintrieb verschiebt den Abstand nur ein wenig.',
    'Jedes Teil des Mikroskops hat eine eigene Aufgabe. Linsen vergrößern, der Tisch trägt das Präparat, die Triebe verstellen den Abstand und die Lichtquelle beleuchtet.',
  ),
  mk.value('objektiv-rueckwaerts', 'Das Objektiv wird mit der Vergrößerung beschriftet, zum Beispiel 10x. Beim Okular ist es genauso, und beide Zahlen werden multipliziert.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [10, 200, 20],
      [10, 400, 40],
      [15, 300, 20],
    ]
    const [e, g, o] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Ein Mikroskop mit einem ${e}-fach vergrößernden Okular vergrößert insgesamt ${g}-fach. Wie stark vergrößert das eingesetzte Objektiv?`,
      value: o,
      unit: '-fach',
      solution: `${o}-fach`,
      e: `Das Objektiv hat die Vergrößerung ${g} : ${e} = ${o}.`,
    }
  }),
  mk.value('zeichnung-vergroesserung', 'Die Vergrößerung einer Zeichnung vergleicht die Länge in der Zeichnung mit der wirklichen Länge. Dafür müssen beide in derselben Einheit stehen.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [50, 25, 500],
      [40, 16, 400],
      [25, 10, 400],
      [100, 30, 300],
    ]
    const [um, mm, v] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Eine Zelle ist in Wirklichkeit ${um} µm lang (1 mm = 1000 µm). In deiner Zeichnung misst sie ${mm} mm. Um das Wievielfache hast du vergrößert gezeichnet?`,
      value: v,
      unit: '-fach',
      solution: `${v}-fach`,
      e: `${mm} mm = ${mm * 1000} µm. Dann gilt ${mm * 1000} : ${um} = ${v}.`,
    }
  }),
  mk.img(
    'bild-mikroskop-oben',
    'Das Bild zeigt ein Lichtmikroskop. Beschrifte fünf Teile.',
    MICROSCOPE_ASSET,
    ['okular', 'tubus', 'objektiv', 'objekttisch', 'spiegel'],
    ['Deckglas'],
    'Das Okular ist die obere Linse, das Objektiv die untere. Der Spiegel wirft Licht von unten auf das Präparat.',
    'Das Lichtmikroskop vergrößert in zwei Stufen. Die untere Linse erzeugt ein vergrößertes Zwischenbild, die obere Linse am Auge vergrößert dieses Bild noch einmal.',
  ),
  mk.img(
    'bild-mikroskop-unten',
    'Beschrifte die Teile des Mikroskops, die den Abstand zum Präparat einstellen oder das Gerät tragen.',
    MICROSCOPE_ASSET,
    ['revolver', 'objektiv', 'grobtrieb', 'fuss'],
    ['Okularlinse'],
    'Der Revolver trägt mehrere Objektive, der Grobtrieb verändert den Abstand schnell. Der Fuß gibt dem Gerät festen Stand.',
    'Mit einem drehbaren Teil wechselt man die Vergrößerung, ohne das Präparat zu bewegen. Ein schwerer Sockel macht das Mikroskop standsicher.',
  ),
  mk.img(
    'bild-zwiebelzelle',
    'Die Zeichnung zeigt eine Pflanzenzelle. Beschrifte vier Bestandteile, die man in Zellen der Zwiebelhaut im Lichtmikroskop erkennen kann.',
    PLANT_CELL_ASSET,
    ['zellplasma', 'zellkern', 'zellwand', 'vakuole'],
    ['Stärkekorn'],
    'Zellwand, Kern und große Vakuole sind in Zwiebelzellen gut zu sehen. Das Plasma liegt als dünner Saum an der Wand.',
    'Zwiebelhautzellen liegen in einer einzigen Schicht nebeneinander und sind farblos. Chloroplasten fehlen, weil die Zwiebel unter der Erde wächst.',
  ),
  mk.cause(
    'fehlerbilder',
    'Welche Ursache passt zu welcher Beobachtung am fertigen Präparat? Eine Ursache bleibt übrig.',
    [
      ['Im Bild liegen runde, dunkel umrandete Kreise', 'Unter dem Deckglas sind Luftblasen'],
      ['Mehrere Zellschichten überlagern sich, Umrisse verschwimmen', 'Das Objekt war zu dick'],
      ['Das Bild bleibt trotz Drehen am Trieb dunkel', 'Es fällt zu wenig Licht auf das Präparat'],
    ],
    ['Das Okular ist zu stark vergrößernd'],
    'Luftblasen entstehen, wenn das Deckglas flach aufgelegt wird. Ein zu dickes Objekt lässt kaum Licht durch.',
    'Nur dünne Objekte lassen sich im Durchlicht gut beobachten. Auch die Beleuchtung muss zum Präparat passen.',
  ),
  mk.cloze(
    'kleinste-vergroesserung',
    'Ergänze das fehlende Wort.',
    'Beim Mikroskopieren beginnt man immer mit der ___ Vergrößerung und wechselt dann erst zu stärkeren Objektiven.',
    [['kleinsten', 'geringsten', 'niedrigsten']],
    'Bei kleiner Vergrößerung findet man leichter die passende Stelle im Präparat.',
    'Mit dem schwächsten Objektiv ist das Gesichtsfeld groß und der Abstand zum Präparat größer. So findet man die gesuchte Stelle zuerst und kann dann gezielt stärker vergrößern.',
  ),
  mk.mc(
    'duenn',
    'Warum müssen Präparate für das Lichtmikroskop sehr dünn sein?',
    'Das Licht muss das Objekt durchdringen können',
    ['Dünne Objekte vergrößern das Bild stärker', 'Dünne Objekte trocknen langsamer aus', 'Das Objektiv würde sonst zu warm werden'],
    'Im Durchlichtmikroskop wird das Objekt von unten durchleuchtet. Dicke Objekte lassen kein Licht durch.',
    'Ein Lichtmikroskop erzeugt sein Bild mit Licht, das durch das Präparat hindurchgeht. Deshalb schneidet oder zupft man das Material so dünn, dass nur eine Zellschicht übrig bleibt.',
  ),
  mk.mc(
    'frischpraeparat-beispiel',
    'Welches Beispiel ist ein Frischpräparat?',
    'Ein Blättchen der Wasserpest in einem Wassertropfen auf dem Objektträger',
    [
      'Ein gekaufter Schnitt durch einen Pflanzenstängel in einer Pappkarte',
      'Ein fertig eingebettetes Insektenbein im Präparatekasten',
      'Ein Querschnitt durch die Haut, den der Hersteller gefärbt hat',
    ],
    'Frisches Material wird kurz vor dem Beobachten hergestellt. Fertig gekaufte, haltbare Schnitte sind Dauerpräparate.',
    'Frische Objekte müssen sehr dünn sein und lassen sich manchmal unzerschnitten mikroskopieren. In lebenden Zellen sieht man dann sogar die Plasmaströmung.',
  ),
  mk.text(
    'objekttraeger',
    'Auf welches rechteckige Glasplättchen legt man ein Präparat, bevor man es mit dem Deckglas abdeckt?',
    ['Objektträger'],
    'Objektträger',
    'Das Präparat liegt auf dem Objektträger und wird vom Deckglas bedeckt.',
    'Das Plättchen ist meist 76 mm lang und 26 mm breit. Das viel kleinere Deckglas schützt das Objekt und das Objektiv.',
  ),
)

// ═══ 2 · Einzeller: Lebensfunktionen und einfache Experimente ═════════════════════════

const ez = bank('einzeller-lebensfunktionen', 'Wikipedia: Pantoffeltierchen', 'https://de.wikipedia.org/wiki/Pantoffeltierchen')

const EINZELLER = gen(
  ez.classify(
    'tierisch-pflanzlich',
    'Pantoffeltierchen oder Chlorella? Ordne jede Eigenschaft dem passenden Einzeller zu.',
    ['Pantoffeltierchen', 'Chlorella'],
    [
      ['Nimmt Nahrung über einen Zellmund auf', 0],
      ['Bildet mit Chloroplasten Zucker aus Licht', 1],
      ['Schwimmt mit vielen feinen Wimpern', 0],
      ['Lebt ohne eigene Fortbewegung im Wasser', 1],
      ['Ernährt sich von Bakterien', 0],
      ['Ist grün gefärbt', 1],
    ],
    'Das Pantoffeltierchen verhält sich wie ein Tier und frisst. Chlorella ist eine einzellige Grünalge und stellt ihre Nährstoffe selbst her.',
    'Einzeller werden nach ihrer Lebensweise als tierisch oder pflanzlich eingeordnet. Tierische Einzeller fressen andere Lebewesen, pflanzliche betreiben Fotosynthese.',
  ),
  ez.img(
    'bild-tierzelle',
    'Ein Pantoffeltierchen ist eine einzelne Zelle, die ähnlich aufgebaut ist wie die abgebildete Tierzelle. Beschrifte vier Bestandteile.',
    ANIMAL_CELL_ASSET,
    ['zellplasma', 'zellkern', 'zellmembran', 'mitochondrium'],
    ['Zellwand'],
    'Auch eine einzige Zelle hat einen Zellkern mit der Erbinformation. In den Mitochondrien wird Energie freigesetzt.',
    'Ein Einzeller muss mit einer einzigen Zelle alle Lebensvorgänge ausführen. Deshalb besitzt er zusätzliche Strukturen wie Wimpern oder Vakuolen.',
  ),
  ez.cause(
    'reiz-reaktion',
    'Wie reagiert ein Pantoffeltierchen auf den Reiz? Ordne zu. Eine Reaktion bleibt übrig.',
    [
      ['Es stößt an ein Hindernis', 'Es schwimmt ein Stück zurück und ändert die Richtung'],
      ['Salzkörnchen lösen sich im Wassertropfen', 'Es schwimmt vom Salz weg'],
      ['Bakterien treiben in der Nähe', 'Wimpern strudeln sie zum Zellmund'],
    ],
    ['Es bildet sofort neue Augen aus'],
    'Einzeller reagieren auf Reize aus ihrer Umgebung. Sie meiden schädliche Stoffe und suchen Nahrung.',
    'Reizbarkeit gehört zu den Kennzeichen des Lebens und gilt auch für Einzeller. Das Pantoffeltierchen besitzt keine Sinnesorgane, reagiert aber mit seinem ganzen Zellkörper.',
  ),
  ez.match(
    'lebensfunktion-organell',
    'Welche Struktur des Pantoffeltierchens gehört zu welcher Lebensfunktion? Eine Struktur bleibt übrig.',
    ['Fortbewegung', 'Nahrungsaufnahme', 'Verdauung', 'Wasserhaushalt'],
    ['Wimpern', 'Zellmund', 'Nahrungsvakuole', 'Pulsierende Vakuole'],
    'Chloroplast',
    'Mit den Wimpern rudert die Zelle, der Zellmund nimmt Bakterien auf. Überschüssiges Wasser wird durch die pulsierende Vakuole nach außen gepumpt.',
    'Ein Einzeller hat für seine Lebensfunktionen kleine Zellorgane. Eines davon pumpt Wasser aus der Zelle, das ständig durch die Zellmembran eindringt.',
  ),
  ez.sort(
    'nahrungsweg',
    'Bringe die Stationen der Nahrung im Pantoffeltierchen in die richtige Reihenfolge.',
    [
      'Wimpern strudeln Bakterien zum Zellmund',
      'Die Nahrung gelangt in eine Nahrungsvakuole',
      'Die Vakuole wandert durch die Zelle und die Nahrung wird verdaut',
      'Unverdauliche Reste werden am Zellafter abgegeben',
    ],
    'Die Nahrung wandert in einem Bläschen durch die Zelle. Am Ende bleiben unverdauliche Reste übrig.',
    'Die Verdauung läuft bei Einzellern in kleinen Bläschen innerhalb der Zelle ab. Verdauungsstoffe lösen die Nahrung auf, und die Zelle nimmt die Nährstoffe auf.',
  ),
  ez.sort(
    'zweiteilung',
    'So vermehrt sich ein Pantoffeltierchen. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Das Pantoffeltierchen wächst heran',
      'Der Zellkern teilt sich',
      'Die Zelle schnürt sich in der Mitte ein',
      'Zwei selbstständige Tochterzellen schwimmen auseinander',
    ],
    'Aus einer Zelle werden zwei. Die Tochterzellen sind zunächst kleiner und wachsen dann heran.',
    'Die Zweiteilung ist eine ungeschlechtliche Vermehrung. Alle Nachkommen besitzen die gleiche Erbinformation wie die Mutterzelle.',
  ),
  ez.curve('populationswachstum', 'In einer Nährlösung hängt das Wachstum von der Nahrung ab. Je weniger davon da ist, desto stärker wird die Vermehrung gebremst.', {
    question:
      'In einem Gefäß mit Nährlösung leben zu Beginn 10 Pantoffeltierchen. In dieser Aufgabe gilt: Nach 5 Tagen sind es etwa 200 und nach 10 Tagen etwa 400. Zeichne den Verlauf der Anzahl.',
    xAxis: { min: 0, max: 10, step: 1, label: 'Zeit t in Tagen' },
    yAxis: { min: 0, max: 500, step: 100, label: 'Anzahl der Tiere' },
    sample: cdSamplesFromFunction((t) => 400 / (1 + 39 * Math.exp(-0.8 * t)), 0, 10, 41),
    features: [
      { type: 'startsAt', y: 10, tol: 50 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 9 },
      { type: 'approaches', y: 400, tol: 60, from: 8 },
    ],
    solution: 'Zuerst langsamer, dann steiler Anstieg, am Ende flacht die Kurve bei etwa 400 ab.',
    explanation: 'Zu Beginn teilen sich wenige Tiere. Mit der Zeit steigt die Zahl, bis Nahrung und Platz das Wachstum begrenzen.',
  }),
  ez.micro('vergroesserung-bestimmen', 'Bei Einzellern wählt man oft starke Vergrößerungen. Die Zellen sind nur etwa 0,1 bis 0,3 Millimeter groß.', {
    question: 'Du betrachtest ein Pantoffeltierchen mit einem Okular und einem Objektiv, die jeweils vergrößern. Wie stark vergrößert das Mikroskop insgesamt?',
    mode: 'magnify',
    ask: 'compute',
    eyepiece: 10,
    objective: 40,
    solution: '400-fach',
    explanation: 'Gesamtvergrößerung = Okular mal Objektiv = 10 · 40 = 400.',
  }),
  ez.cause(
    'hefe-experiment',
    'Hefezellen sind Einzeller. Ein Schüler füllt Hefe in Reagenzgläser mit unterschiedlichen Bedingungen und stülpt einen Luftballon über jedes Glas. Welche Beobachtung passt zu welchem Ansatz? Eine Beobachtung bleibt übrig.',
    [
      ['Hefe in warmer Zuckerlösung (etwa 35 °C)', 'Gasblasen steigen auf und der Ballon bläht sich'],
      ['Hefe in Wasser ohne Zucker', 'Es bildet sich kein Gas'],
      ['Hefe in einer gekochten und wieder abgekühlten Zuckerlösung', 'Es bildet sich kein Gas, weil die Zellen abgetötet wurden'],
    ],
    ['Die Lösung färbt sich sofort blau'],
    'Hefe braucht Zucker als Nahrung und eine mäßige Wärme. Beim Abbau des Zuckers entsteht Gas.',
    'Lebende Hefezellen bauen Zucker ab und setzen dabei Kohlenstoffdioxid frei. Hitze über etwa 60 °C schädigt die Zellen, sodass keine Gasbildung mehr stattfindet.',
  ),
  ez.mc(
    'kontrollansatz',
    'Beim Hefe-Versuch setzt man einen zusätzlichen Ansatz mit Hefe in Wasser ohne Zucker an. Wozu dient dieser Ansatz?',
    'Er zeigt als Vergleich, dass der Zucker für die Gasbildung nötig ist',
    [
      'Er liefert den Hefezellen zusätzliche Nährstoffe aus der Luft',
      'Er zeigt, dass Hefe bei Kälte schneller wächst',
      'Er ersetzt den Ballon als Gasmessgerät im Versuch',
    ],
    'Ein Kontrollansatz verändert genau eine Bedingung. Weil nur der Zucker fehlt, ist er die Ursache für den Unterschied.',
    'Aussagekräftige Experimente ändern immer nur eine Bedingung. Alles andere, etwa Temperatur und Menge der Hefe, bleibt gleich.',
  ),
  ez.multi(
    'pantoffeltier-aussagen',
    'Welche Aussagen über das Pantoffeltierchen sind richtig? Wähle alle zutreffenden Aussagen.',
    [
      'Es besteht aus einer einzigen Zelle',
      'Es bewegt sich mit Wimpern fort',
      'Es vermehrt sich durch Zweiteilung',
    ],
    [
      'Es stellt mit Chlorophyll Zucker her',
      'Es besitzt eine feste Zellwand',
      'Es lebt ausschließlich im Meer',
    ],
    'Das Pantoffeltierchen lebt in Süßwasser, frisst Bakterien und bewegt sich mit Wimpern. Chlorophyll und Zellwand gehören zu pflanzlichen Zellen.',
    'Pantoffeltierchen findet man in Tümpeln und Teichen mit faulenden Pflanzenresten. Dort gibt es viele Bakterien als Nahrung.',
  ),
  ez.text(
    'einzeller-name',
    'Wie nennt man Lebewesen, deren Körper nur aus einer einzigen Zelle besteht?',
    ['Einzeller', 'Einzellige', 'Einzellige Lebewesen'],
    'Einzeller',
    'Einzeller führen alle Lebensfunktionen mit nur einer Zelle aus.',
    'Dazu gehören Bakterien, Hefen, Amöben und viele Algen. Viele sind nur unter dem Mikroskop zu sehen.',
  ),
  ez.mc(
    'chlorella-ernaehrung',
    'Wie kommt die Grünalge Chlorella zu ihren Nährstoffen?',
    'Sie stellt mit Licht in Chloroplasten Zucker her',
    [
      'Sie fängt Bakterien mit ihren Wimpern ein',
      'Sie nimmt Beute mit einem Zellmund auf',
      'Sie lebt von den Abfällen anderer Einzeller im Wasser',
    ],
    'Chlorella enthält Chloroplasten mit Blattgrün. Damit betreibt sie wie die Pflanzen Fotosynthese.',
    'Chlorella gehört zu den pflanzlichen Einzellern. Sie braucht Licht, Wasser und Kohlenstoffdioxid und gibt Sauerstoff ab.',
  ),
  ez.cloze(
    'chlorella-luecke',
    'Ergänze die fehlenden Wörter.',
    'Chlorella ist ein ___ Einzeller und enthält grüne ___.',
    [['pflanzlicher', 'pflanzlich'], ['Chloroplasten', 'Chloroplast']],
    'Die grünen Chloroplasten enthalten das Blattgrün.',
    'Diese Einzeller betreiben Fotosynthese. Dazu brauchen sie den grünen Farbstoff Chlorophyll.',
  ),
  ez.value('zweiteilung-rechnen', 'Bei der Zweiteilung entstehen aus einer Zelle zwei Tochterzellen. Teilen sich alle Zellen im gleichen Rhythmus, verdoppelt sich die Zahl in jedem Schritt.', (rng) => {
    const days = 4 + Math.floor(rng() * 4)
    return {
      q: `Ein Pantoffeltierchen teilt sich in dieser Aufgabe jeden Tag einmal, und alle Nachkommen teilen sich ebenfalls täglich. Wie viele Tiere sind es nach ${days} Tagen, wenn kein Tier stirbt?`,
      value: 2 ** days,
      solution: `${2 ** days} Tiere`,
      e: `Jeden Tag verdoppelt sich die Zahl: 2^${days} = ${2 ** days}.`,
    }
  }),
  ez.mc(
    'lebensraum',
    'Wo findet man Pantoffeltierchen am ehesten?',
    'In Tümpeln mit faulenden Pflanzenresten',
    ['Auf der Haut von Fischen im offenen Meer', 'In trockenem Waldboden unter Nadelbäumen', 'Im Pansen von Rindern und Schafen'],
    'Pantoffeltierchen brauchen Wasser und Bakterien als Nahrung. In faulenden Pflanzenresten gibt es viele Bakterien.',
    'Für Versuche setzt man einen Heuaufguss an: Heu in Wasser, das einige Tage steht. Darin vermehren sich Bakterien und mit ihnen Wimpertierchen.',
  ),
)

// ═══ 3 · Gewebe mikroskopieren und zeichnen (Sekundarschule Kl. 7) ═══════════════════════

const gw = bank('gewebe-mikroskopieren', 'Wikipedia: Gewebe (Biologie)', 'https://de.wikipedia.org/wiki/Gewebe_(Biologie)')

const GEWEBE = gen(
  gw.sort(
    'ebenen',
    'Ordne die Organisationsebenen eines Vielzellers vom Kleinsten zum Größten.',
    ['Zelle', 'Gewebe', 'Organ', 'Organsystem', 'Organismus'],
    'Gleichartige Zellen bilden ein Gewebe, mehrere Gewebe ein Organ. Mehrere Organe bilden ein Organsystem und alle zusammen den Organismus.',
    'Jede Ebene hat Eigenschaften, die die Ebene darunter nicht hat. Ein Organ kann zum Beispiel pumpen oder verdauen, eine einzelne Zelle nicht.',
  ),
  gw.classify(
    'tier-pflanze',
    'Tierisches oder pflanzliches Gewebe? Ordne zu.',
    ['Tierisches Gewebe', 'Pflanzliches Gewebe'],
    [
      ['Epithelgewebe', 0],
      ['Leitgewebe', 1],
      ['Muskelgewebe', 0],
      ['Abschlussgewebe', 1],
      ['Nervengewebe', 0],
      ['Palisadengewebe', 1],
      ['Bindegewebe', 0],
    ],
    'Epithel-, Muskel-, Nerven- und Bindegewebe kommen im Tierkörper vor. Abschluss-, Leit- und Grundgewebe wie das Palisadengewebe findet man in Pflanzen.',
    'Tiere und Pflanzen haben unterschiedliche Gewebearten, weil ihre Körper verschiedene Aufgaben lösen müssen. Pflanzen brauchen zum Beispiel Gewebe zum Wassertransport und zur Fotosynthese.',
  ),
  gw.match(
    'tier-funktion',
    'Welches tierische Gewebe hat welche Aufgabe? Eine Aufgabe bleibt übrig.',
    ['Epithelgewebe', 'Muskelgewebe', 'Nervengewebe', 'Bindegewebe'],
    [
      'Bedeckt Oberflächen und kleidet Hohlräume aus',
      'Kann sich zusammenziehen und so Bewegung bewirken',
      'Leitet Erregungen weiter',
      'Verbindet, füllt und stützt andere Gewebe',
    ],
    'Leitet Wasser von den Wurzeln in die Blätter',
    'Die Gewebe unterscheiden sich in Form und Aufgabe ihrer Zellen. Muskelzellen ziehen sich zusammen, Nervenzellen leiten Signale.',
    'Die Haut besteht aus mehreren Geweben. Außen schließt eine Zellschicht den Körper ab, darunter verlaufen Nerven und Blutgefäße.',
  ),
  gw.match(
    'pflanze-funktion',
    'Welches pflanzliche Gewebe hat welche Aufgabe? Eine Aufgabe bleibt übrig.',
    ['Abschlussgewebe', 'Grundgewebe', 'Leitgewebe'],
    [
      'Schützt vor Austrocknung und Verletzung',
      'Bildet Zucker oder speichert Nährstoffe',
      'Transportiert Wasser und Zucker',
    ],
    'Zieht sich zusammen und bewegt das Blatt',
    'Die Epidermis eines Blattes ist ein Abschlussgewebe. Im Grundgewebe läuft die Fotosynthese ab, im Leitgewebe fließen die Stoffe.',
    'Pflanzen sind in Wurzel, Sprossachse und Blätter gegliedert. In jedem dieser Organe kommen alle drei Gewebearten vor.',
  ),
  gw.img(
    'bild-blatt',
    'Das Bild zeigt einen Querschnitt durch ein Laubblatt. Beschrifte die Gewebeschichten.',
    LEAF_CROSS_SECTION_ASSET,
    ['obere-epidermis', 'palisadengewebe', 'schwammgewebe', 'untere-epidermis'],
    ['Rindengewebe'],
    'Die Epidermis begrenzt das Blatt oben und unten. Dazwischen liegt das Grundgewebe aus Palisaden- und Schwammgewebe.',
    'Das Laubblatt ist ein Organ, das aus mehreren Geweben besteht. In einer der Schichten liegen besonders viele Chloroplasten.',
  ),
  gw.img(
    'bild-blatt-oeffnung',
    'Beschrifte am Blattquerschnitt die Teile, die den Gasaustausch regeln und die Stoffe transportieren.',
    LEAF_STOMA_ASSET,
    ['leitbuendel', 'spaltoeffnung', 'schliesszellen'],
    ['Wurzelhaar'],
    'Das Leitbündel erscheint im Blatt als Blattader. Die Schließzellen umgeben die Spaltöffnung und verändern deren Weite.',
    'An der Blattunterseite liegen kleine Poren. Sie lassen Gase und Wasserdampf passieren.',
  ),
  gw.img(
    'bild-neuron',
    'Nervengewebe besteht aus Nervenzellen. Beschrifte vier Teile der abgebildeten Nervenzelle.',
    NEURON_ASSET,
    ['dendriten', 'soma', 'axon', 'endknoepfchen'],
    ['Zellwand'],
    'Dendriten nehmen Signale auf, das Axon leitet sie zu den Endknöpfchen. Der Zellkörper enthält den Zellkern.',
    'Nervenzellen sind besonders lang und verzweigt. Sie können Erregungen über weite Strecken im Körper weiterleiten.',
  ),
  gw.micro('zellen-mundschleimhaut', 'Die Mundschleimhaut ist von einem Epithel bedeckt, dessen Zellen sich leicht abstreifen lassen. Bei hoher Vergrößerung ist der scharfe Bereich schmal.', {
    question: 'Stelle das Präparat mit Zellen der Mundschleimhaut scharf.',
    mode: 'focus',
    specimen: 'wangenzellen',
    objective: 10,
    focusAt: 35,
    solution: 'Grobtrieb 35, Feintrieb 0',
    explanation: 'Mit dem Grobtrieb kommt man in den scharfen Bereich. Bei 10-fachem Objektiv ist er noch recht breit.',
  }),
  gw.micro('uebersicht-vergroesserung', 'Um ein ganzes Gewebestück zu überblicken, wählt man eine kleine Vergrößerung. Für Zelleinzelheiten braucht man eine stärkere.', {
    question: 'Du möchtest einen Blattquerschnitt zuerst im Überblick und dann Zelleinzelheiten betrachten. Stelle für die Einzelheiten eine Gesamtvergrößerung von 400-fach ein.',
    mode: 'magnify',
    target: 400,
    solution: 'Okular 10-fach mit Objektiv 40-fach',
    explanation: 'Die Gesamtvergrößerung ist Okular mal Objektiv: 10 · 40 = 400.',
  }),
  gw.multi(
    'gewebe-aussagen',
    'Welche Aussagen über Gewebe sind richtig? Wähle alle zutreffenden Aussagen.',
    [
      'Ein Gewebe besteht aus gleichartigen Zellen mit gleicher Aufgabe',
      'Mehrere Gewebe bilden zusammen ein Organ',
      'Das Epithel einer Haut ist ein tierisches Gewebe',
    ],
    [
      'Ein Gewebe besteht aus Zellen unterschiedlicher Lebewesen',
      'Ein Gewebe entsteht durch das Verschmelzen von Organen',
      'Tierische Gewebe enthalten immer Chloroplasten',
    ],
    'Zellen derselben Art liegen im Gewebe zusammen und erfüllen gemeinsam eine Aufgabe. Organe sind aus mehreren Geweben zusammengesetzt.',
    'Ein Organ wie der Magen besteht aus mehreren Geweben. Erst ihr Zusammenspiel macht das Organ funktionsfähig.',
  ),
  gw.classify(
    'gewebe-organ',
    'Zu welchem Organ gehört das Gewebe? Ordne zu.',
    ['Laubblatt', 'Magen'],
    [
      ['Palisadengewebe', 0],
      ['Schwammgewebe', 0],
      ['Muskelgewebe der Magenwand', 1],
      ['Obere Epidermis', 0],
      ['Drüsenepithel der Magenschleimhaut', 1],
    ],
    'Palisaden- und Schwammgewebe liegen im Blatt. Muskel und Drüsenepithel bilden die Wand des Magens.',
    'Organe sind aus mehreren Geweben aufgebaut. Das Blatt enthält zum Beispiel Abschluss-, Grund- und Leitgewebe.',
  ),
  gw.cause(
    'bau-aufgabe',
    'Welche Aufgabe folgt aus dem Bau des Pflanzengewebes? Eine Aufgabe bleibt übrig.',
    [
      ['Die Epidermis ist von einer Wachsschicht bedeckt', 'Das Blatt verliert wenig Wasser'],
      ['Die Zellen des Palisadengewebes enthalten viele Chloroplasten', 'Hier wird besonders viel Zucker gebildet'],
      ['Leitbündel durchziehen das Blatt', 'Wasser und Zucker werden transportiert'],
    ],
    ['Das Blatt nimmt Wasser über Wurzelhaare auf'],
    'Der Bau eines Gewebes passt zu seiner Aufgabe. Chloroplasten ermöglichen die Fotosynthese, die Wachsschicht verringert die Verdunstung.',
    'Bau und Funktion hängen in der Biologie eng zusammen. Die Zellform und der Inhalt der Zellen verraten, welche Aufgabe ein Gewebe erfüllt.',
  ),
  gw.text(
    'organ-name',
    'Mehrere Gewebe, die gemeinsam eine bestimmte Aufgabe erfüllen, bilden ein ...?',
    ['Organ'],
    'Organ',
    'Das Herz, der Magen und das Laubblatt sind Beispiele für Organe.',
    'Solche Einheiten sind aus verschiedenen Geweben aufgebaut. Mehrere davon bilden zusammen ein Organsystem.',
  ),
  gw.mc(
    'zeichnung-gewebe',
    'Du sollst ein Gewebe mikroskopisch zeichnen. Wie gehst du vor?',
    'Ich zeichne wenige Zellen genau und beschrifte sie',
    [
      'Ich male alle Zellen des Bildes aus dem Gedächtnis farbig nach',
      'Ich zeichne nur das Mikroskop und die Lichtquelle',
      'Ich schreibe zu jeder Zelle eine ausführliche Geschichte',
    ],
    'Eine Gewebezeichnung zeigt einen kleinen, typischen Ausschnitt genau. Das reicht aus, um den Bau der Zellen zu erkennen.',
    'Beim Zeichnen von Geweben kommt es auf Zellform, Zellgrenzen und Lage der Bestandteile an. Alle Zellen zu zeichnen ist weder nötig noch sinnvoll.',
  ),
  gw.mc(
    'mundschleimhaut-gewebe',
    'Die Zellen der Mundschleimhaut sind flach und liegen dicht nebeneinander. Zu welcher Gewebeart gehören sie?',
    'Epithelgewebe',
    ['Muskelgewebe', 'Nervengewebe', 'Leitgewebe'],
    'Epithelien bedecken die inneren und äußeren Oberflächen des Körpers. Sie bestehen aus Zellen, die dicht aneinanderliegen.',
    'Das Epithel der Mundschleimhaut schützt vor Verletzungen. Seine Zellen werden ständig erneuert und lassen sich leicht abstreifen.',
  ),
  gw.cloze(
    'gewebe-definition',
    'Ergänze die fehlenden Wörter.',
    'Gleichartige Zellen mit gleicher Aufgabe bilden ein ___. Mehrere davon bilden zusammen ein ___.',
    [['Gewebe'], ['Organ']],
    'Die Reihenfolge der Ebenen lautet Zelle, Gewebe, Organ.',
    'Gleichartige Zellen sind spezialisiert und arbeiten zusammen. Das gilt für Pflanzen und Tiere.',
  ),
)

// ═══ 4 · Zellteilung: Bedeutung für Wachstum, Erneuerung und Vermehrung ══════════════════

const zt = bank('zellteilung-bedeutung', 'Wikipedia: Mitose', 'https://de.wikipedia.org/wiki/Mitose')

const ZELLTEILUNG = gen(
  zt.img(
    'bild-phasen-anfang-ende',
    'Die Bilder zeigen Stadien einer Zellteilung. Ordne drei Stadien den Namen zu.',
    MITOSIS_PHASES_ASSET,
    ['interphase', 'metaphase', 'telophase'],
    ['Befruchtung'],
    'In der Interphase wird die Erbinformation verdoppelt. In der Metaphase liegen die Chromosomen in der Zellmitte, in der Telophase bilden sich zwei neue Zellkerne.',
    'Die Kernteilung verläuft in Phasen. Am Ende entstehen zwei Zellkerne mit gleicher Erbinformation, und das Zellplasma teilt sich.',
  ),
  zt.img(
    'bild-phasen-vor-nach',
    'Bestimme zwei Stadien der Zellteilung im Bild.',
    MITOSIS_PHASES_ASSET,
    ['prophase', 'anaphase'],
    ['Reduktionsteilung'],
    'In der Prophase werden die Chromosomen sichtbar, in der Metaphase ordnen sie sich in der Mitte an. In der Anaphase wandern die Tochterchromosomen zu den Zellpolen.',
    'Nach den gezeigten Stadien folgt noch ein letztes, in dem sich zwei neue Zellkerne bilden. Erst dann teilt sich das Zellplasma.',
  ),
  zt.sort(
    'phasenfolge',
    'Bringe die Phasen der Kernteilung in die richtige Reihenfolge.',
    ['Interphase', 'Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
    'Nach der Verdopplung der Chromosomen werden sie sichtbar, ordnen sich an, werden getrennt und in zwei neue Kerne eingeschlossen.',
    'Zwischen zwei Teilungen wächst die Zelle und verdoppelt ihre Erbinformation. Erst danach beginnt die Kernteilung.',
  ),
  zt.sort(
    'grobschritte',
    'Beschreibe den Ablauf einer Zellteilung in groben Schritten. Bringe sie in die richtige Reihenfolge.',
    [
      'Die Chromosomen werden verdoppelt',
      'Die Chromosomen werden gleichmäßig auf zwei Seiten der Zelle verteilt',
      'Um jede Gruppe bildet sich ein neuer Zellkern',
      'Das Zellplasma teilt sich in zwei Tochterzellen',
    ],
    'Erst muss die Erbinformation verdoppelt werden, dann wird sie verteilt. Danach teilt sich die Zelle.',
    'So bekommt jede Tochterzelle dieselbe Erbinformation wie die Mutterzelle. Zellkern und Zellplasma teilen sich nacheinander.',
  ),
  zt.classify(
    'bedeutung',
    'Wozu dient die Zellteilung in dem Beispiel? Ordne zu.',
    ['Wachstum', 'Erneuerung', 'Vermehrung'],
    [
      ['Ein Keimling wird größer', 0],
      ['Eine Schürfwunde schließt sich', 1],
      ['Aus einem Pantoffeltierchen werden zwei', 2],
      ['Abgestorbene Hautzellen werden ersetzt', 1],
      ['Ein Kind wird größer', 0],
      ['Bakterien vermehren sich in einer Nährlösung', 2],
    ],
    'Durch Teilung wächst ein Vielzeller, ersetzt Zellen und heilt Wunden. Bei Einzellern ist die Teilung gleichzeitig Fortpflanzung.',
    'Im menschlichen Körper werden täglich viele Zellen ersetzt, zum Beispiel in der Haut und im Darm. Die Zellen für Ersatz entstehen durch Teilung.',
  ),
  zt.value('zellzahl-teilungen', 'Bei jeder Teilung wird aus jeder Zelle eine Doppelte. Aus 1 werden 2, aus 2 werden 4, aus 4 werden 8 und so weiter.', (rng) => {
    const n = 3 + Math.floor(rng() * 4)
    return {
      q: `Aus einer Zelle entstehen durch aufeinanderfolgende Teilungen Tochterzellen. Alle Zellen teilen sich jeweils gleichzeitig. Wie viele Zellen sind es nach ${n} Teilungen?`,
      value: 2 ** n,
      solution: `${2 ** n} Zellen`,
      e: `Die Zahl verdoppelt sich ${n}-mal: 2^${n} = ${2 ** n}.`,
    }
  }),
  zt.value('zellzahl-start', 'Mit jeder Teilung verdoppelt sich die Zellzahl. Das gilt auch, wenn man mit mehr als einer Zelle beginnt.', (rng) => {
    const sets: Array<[number, number]> = [
      [4, 3],
      [3, 4],
      [5, 3],
      [10, 2],
    ]
    const [s, n] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Eine Gewebekultur beginnt mit ${s} Zellen. Alle Zellen teilen sich ${n}-mal. Wie viele Zellen sind es danach?`,
      value: s * 2 ** n,
      solution: `${s * 2 ** n} Zellen`,
      e: `${s} · 2^${n} = ${s} · ${2 ** n} = ${s * 2 ** n}.`,
    }
  }),
  zt.cause(
    'situation-teilung',
    'Welche Rolle spielt die Zellteilung in der Situation? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die Spitze einer Wurzel wächst', 'Zellen in der Spitze teilen sich'],
      ['Eine Wunde heilt', 'Neue Zellen entstehen und füllen die Lücke'],
      ['Eine Amöbe wird zu zwei Amöben', 'Es findet ungeschlechtliche Fortpflanzung durch Teilung statt'],
    ],
    ['Die Zellen verlieren ihren Zellkern'],
    'Zellteilung liefert neue Zellen für Wachstum und Heilung. Bei Einzellern entstehen dadurch neue Lebewesen.',
    'Gerade in Wachstumszonen wie Wurzel- oder Sprossspitzen teilen sich die Zellen besonders häufig. Danach strecken sich die neuen Zellen und wachsen heran.',
  ),
  zt.match(
    'begriffe',
    'Ordne die Begriffe ihrer Erklärung zu. Eine Erklärung bleibt übrig.',
    ['Chromosom', 'Zellkern', 'Tochterzelle', 'Keimzelle'],
    [
      'Träger der Erbinformation',
      'Enthält die Chromosomen',
      'Zelle, die durch Teilung entstanden ist',
      'Eizelle oder Spermium',
    ],
    'Hüllschicht um Pflanzenzellen aus Zellulose',
    'Chromosomen liegen im Zellkern. Keimzellen sind für die geschlechtliche Fortpflanzung bestimmt.',
    'Bei der Zellteilung entstehen aus einer Mutterzelle zwei Tochterzellen. Keimzellen bilden sich dagegen durch eine besondere Teilung.',
  ),
  zt.multi(
    'aussagen',
    'Welche Aussagen über die normale Zellteilung des Körpers sind richtig? Wähle alle zutreffenden Aussagen.',
    [
      'Die Tochterzellen erhalten dieselbe Erbinformation wie die Mutterzelle',
      'Vor der Teilung werden die Chromosomen verdoppelt',
      'Bei Einzellern bedeutet Zellteilung Vermehrung',
    ],
    [
      'Bei jeder Teilung wird die Zahl der Chromosomen halbiert',
      'Nach der Teilung sind die Tochterzellen größer als die Mutterzelle',
      'Nur Pflanzenzellen können sich teilen',
    ],
    'Bei der normalen Teilung bleibt die Chromosomenzahl gleich. Tochterzellen sind erst klein und wachsen dann.',
    'Eine Halbierung der Chromosomenzahl kommt nur bei der Bildung von Keimzellen vor. Dort entstehen Zellen mit einem einfachen Chromosomensatz.',
  ),
  zt.mc(
    'keimzellen',
    'Wie entstehen Eizellen und Spermien?',
    'Durch eine besondere Teilung, bei der die Zahl der Chromosomen halbiert wird',
    [
      'Durch eine normale Teilung mit gleichbleibender Chromosomenzahl',
      'Durch das Verschmelzen von zwei Körperzellen miteinander',
      'Durch Wachstum aus Fettzellen und Bindegewebe',
    ],
    'Keimzellen erhalten nur den halben Chromosomensatz. Bei der Befruchtung wird er wieder aufgefüllt.',
    'Würden Keimzellen die volle Chromosomenzahl haben, verdoppelte sich die Zahl in jeder Generation. Die besondere Teilung verhindert das.',
  ),
  zt.mc(
    'eizelle-chromosomen',
    'Menschliche Körperzellen haben 46 Chromosomen. Wie viele Chromosomen enthält eine Eizelle?',
    '23',
    ['46', '92', '12'],
    'Die Eizelle hat den halben Chromosomensatz. Bei der Befruchtung kommen 23 Chromosomen des Spermiums dazu.',
    'Bei der Befruchtung verschmelzen Eizelle und Spermium zur Zygote. Diese hat wieder die volle Chromosomenzahl, so bleibt die Zahl von Generation zu Generation gleich.',
  ),
  zt.mc(
    'haeufige-teilung',
    'Welche Zellen teilen sich im Körper eines Erwachsenen besonders häufig?',
    'Hautzellen und Darmschleimhautzellen',
    ['Nervenzellen im Gehirn und Rückenmark', 'Zellen des Herzmuskels in der Herzwand', 'Reife rote Blutkörperchen im Blut'],
    'Haut und Darmschleimhaut werden ständig abgenutzt und durch neue Zellen ersetzt.',
    'Nervenzellen und Herzmuskelzellen teilen sich im Erwachsenenalter kaum. Reife rote Blutkörperchen haben keinen Zellkern und können sich nicht teilen.',
  ),
  zt.cloze(
    'kern-zuerst',
    'Ergänze das fehlende Wort.',
    'Bei der Zellteilung teilt sich zuerst der ___, danach das Zellplasma.',
    [['Zellkern', 'Kern']],
    'Die Chromosomen liegen im Zellkern und werden zuerst verteilt.',
    'Erst wenn zwei Kerne vorhanden sind, schnürt sich die Zelle durch. So gelangt in jede Tochterzelle ein Kern mit allen Chromosomen.',
  ),
  zt.text(
    'mitose-name',
    'Wie heißt die Kernteilung, bei der zwei Tochterkerne mit gleicher Erbinformation entstehen?',
    ['Mitose'],
    'Mitose',
    'Die Mitose ist die Grundlage von Wachstum und Erneuerung im Körper.',
    'Dabei bleibt die Chromosomenzahl erhalten. Danach teilt sich das Zellplasma.',
  ),
  zt.curve('verdopplung', 'Jede Teilung verdoppelt die Zellzahl. Mit der Zahl der Teilungen wächst die Zellzahl immer schneller.', {
    question: 'Eine Zelle teilt sich, und alle Tochterzellen teilen sich ebenfalls weiter. Zeichne die Zellzahl in Abhängigkeit von der Zahl der Teilungen (jede Teilung verdoppelt die Zahl).',
    xAxis: { min: 0, max: 5, step: 1, label: 'Zahl der Teilungen' },
    yAxis: { min: 0, max: 35, step: 5, label: 'Anzahl der Zellen' },
    target: { type: 'samples', points: cdSamplesFromFunction((x) => 2 ** x, 0, 5, 41) },
    features: [{ type: 'passesThrough', x: 0, y: 1, tolY: 4 }],
    tolerance: { abs: 3 },
    solution: 'Die Kurve beginnt bei 1 und steigt immer steiler: 2, 4, 8, 16, 32.',
    explanation: 'Weil sich jede Zelle teilt, wächst die Zellzahl zuerst langsam und dann sehr schnell.',
  }),
  zt.classify(
    'normal-keim',
    'Normale Zellteilung oder Teilung zur Bildung von Keimzellen? Ordne die Aussagen zu.',
    ['Normale Zellteilung', 'Teilung zur Bildung von Keimzellen'],
    [
      ['Es entstehen zwei erbgleiche Zellen', 0],
      ['Es entstehen Eizellen oder Spermien', 1],
      ['Sie dient dem Wachstum', 0],
      ['Die Chromosomenzahl wird halbiert', 1],
      ['Sie dient dem Ersatz von Zellen', 0],
      ['Sie bereitet die geschlechtliche Fortpflanzung vor', 1],
    ],
    'Die normale Teilung erhält die Chromosomenzahl und liefert erbgleiche Zellen. Die Keimzellbildung halbiert sie.',
    'Beide Teilungen laufen in den Zellen des Körpers ab, aber an verschiedenen Orten. Keimzellen entstehen nur in den Keimdrüsen, also Eierstöcken und Hoden.',
  ),
)

// ═══ 5 · Frischpräparate anfertigen, mikroskopieren, zeichnen (OS RS Kl. 10) ═════════════

const fp = bank('frischpraeparat-anfertigen-zeichnen', 'Wikipedia: Lichtmikroskop', 'https://de.wikipedia.org/wiki/Lichtmikroskop')

const FRISCHPRAEPARAT = gen(
  fp.sort(
    'mundschleimhaut',
    'Du stellst ein Frischpräparat aus Zellen der Mundschleimhaut her und färbst es an. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Einen Tropfen Wasser auf den Objektträger geben',
      'Mit einem sauberen Spatel Zellen von der Innenseite der Wange abstreifen und im Tropfen verteilen',
      'Ein Deckglas schräg ansetzen und langsam auflegen',
      'Methylenblau-Lösung an einem Rand des Deckglases zugeben und am anderen Rand mit Filterpapier durchsaugen',
    ],
    'Die Zellen müssen im Wasser liegen und vom Deckglas bedeckt sein, bevor man färbt. Die Farblösung wird unter dem Deckglas hindurchgezogen.',
    'Mundschleimhautzellen sind farblos und flach. Durch Anfärben treten Zellkern und Zellumriss deutlicher hervor.',
  ),
  fp.sort(
    'zeichenablauf',
    'Du zeichnest ein mikroskopisches Bild. Bringe die Arbeitsschritte in eine sinnvolle Reihenfolge.',
    [
      'Mit kleiner Vergrößerung eine geeignete Stelle im Präparat suchen',
      'Zur stärkeren Vergrößerung wechseln und scharf stellen',
      'Die Umrisse mit dünnem Bleistift zeichnen',
      'Die Teile mit Linien beschriften',
      'Überschrift und Vergrößerung notieren',
    ],
    'Zuerst sucht man eine typische Stelle, dann zeichnet man. Erst zum Schluss werden Beschriftung und Angaben ergänzt.',
    'Eine Zeichnung soll Beobachtungen festhalten, nicht den Eindruck beschönigen. Deshalb arbeitet man sorgfältig und in einer festen Reihenfolge.',
  ),
  fp.micro('teile-regelung', 'Ein Teil regelt die Lichtmenge, ein anderes stellt das Bild genau scharf. Ein stabiler Träger verbindet alle Teile des Mikroskops.', {
    question: 'Beschrifte die nummerierten Teile des Lichtmikroskops.',
    parts: ['okular', 'objektiv', 'blende', 'feintrieb', 'stativ', 'licht', 'revolver'],
    extraNames: ['Deckglas'],
    solution: 'Okular, Objektiv, Blende, Feintrieb, Stativ, Lichtquelle, Objektivrevolver',
    explanation: 'Die Blende regelt den Lichteinfall, der Feintrieb ist das zweite, kleinere Stellrad.',
  }),
  fp.micro('gesamtvergroesserung-600', 'Okulare gibt es mit verschiedenen Vergrößerungen. Die Angabe steht auf der Fassung.', {
    question: 'Ein Okular vergrößert und ein Objektiv vergrößert. Wie stark vergrößert dieses Mikroskop insgesamt?',
    mode: 'magnify',
    ask: 'compute',
    eyepieces: [10, 15],
    eyepiece: 15,
    objective: 40,
    solution: '600-fach',
    explanation: 'Gesamtvergrößerung = Okular mal Objektiv = 15 · 40 = 600.',
  }),
  fp.micro('okular-objektiv-waehlen', 'Mit mehreren Okularen und Objektiven kann man verschiedene Gesamtvergrößerungen einstellen. Manche Gesamtvergrößerung ist nur mit einer einzigen Kombination zu erreichen.', {
    question: 'Stelle eine Gesamtvergrößerung von 150-fach ein.',
    mode: 'magnify',
    eyepieces: [10, 15],
    objectives: [4, 10, 40],
    target: 150,
    solution: 'Okular 15-fach mit Objektiv 10-fach',
    explanation: 'Nur 15 · 10 ergibt 150. Alle anderen Kombinationen ergeben 40, 60, 100 oder 400.',
  }),
  fp.micro('scharfstellen-wasserpest', 'Bei starker Vergrößerung ist der scharfe Bereich sehr schmal. Wer zu schnell dreht, kann das Präparat leicht überfahren.', {
    question: 'Stelle das Blättchen der Wasserpest mit dem 40-fach-Objektiv scharf.',
    mode: 'focus',
    specimen: 'elodea',
    objective: 40,
    focusAt: 67,
    solution: 'Grobtrieb 65, Feintrieb +2',
    explanation: 'Mit dem Grobtrieb nähert man sich, die genaue Schärfe stellt man mit dem Feintrieb ein.',
  }),
  fp.value('echte-groesse', 'Um die wirkliche Größe zu bestimmen, teilt man die Länge im Bild durch die Vergrößerung. 1 mm entspricht 1000 µm.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [4, 400, 10],
      [6, 400, 15],
      [8, 400, 20],
      [12, 400, 30],
      [5, 100, 50],
      [9, 300, 30],
    ]
    const [mm, v, um] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Ein Zellkern ist in einer ${v}-fach vergrößerten Zeichnung ${mm} mm lang. Wie lang ist er in Wirklichkeit (in µm; 1 mm = 1000 µm)?`,
      value: um,
      unit: 'µm',
      solution: `${um} µm`,
      e: `${mm} mm = ${mm * 1000} µm. Dann gilt ${mm * 1000} µm : ${v} = ${um} µm.`,
    }
  }),
  fp.value('zeichnung-massstab', 'Die Vergrößerung einer Zeichnung ergibt sich, indem man die Länge in der Zeichnung durch die wirkliche Länge teilt. Beide Längen müssen in derselben Einheit stehen.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [20, 10, 500],
      [40, 16, 400],
      [25, 10, 400],
      [100, 30, 300],
    ]
    const [um, mm, v] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Eine Mundschleimhautzelle ist in Wirklichkeit ${um} µm groß. In deiner Zeichnung ist sie ${mm} mm groß. Wie groß ist die Vergrößerung deiner Zeichnung (1 mm = 1000 µm)?`,
      value: v,
      unit: '-fach',
      solution: `${v}-fach`,
      e: `${mm} mm = ${mm * 1000} µm, also ${mm * 1000} : ${um} = ${v}.`,
    }
  }),
  fp.value('gesichtsfeld', 'Je stärker man vergrößert, desto kleiner ist der Ausschnitt, den man sieht. Der Durchmesser des Gesichtsfeldes nimmt im gleichen Maß ab, wie die Vergrößerung zunimmt.', () => ({
    q: 'Bei 100-facher Vergrößerung hat das Gesichtsfeld in dieser Aufgabe einen Durchmesser von 1,6 mm. Wie groß ist der Durchmesser bei 400-facher Vergrößerung (in mm)?',
    value: 0.4,
    kind: 'decimal',
    unit: 'mm',
    solution: '0,4 mm',
    e: 'Die Vergrößerung ist 4-mal so groß, also ist das Gesichtsfeld 4-mal kleiner: 1,6 mm : 4 = 0,4 mm.',
  })),
  fp.multi(
    'luftblasen',
    'Wie kann man Luftblasen im Frischpräparat vermeiden? Wähle alle zutreffenden Maßnahmen.',
    [
      'Das Deckglas schräg ansetzen und langsam absenken',
      'Genug Flüssigkeit auf den Objektträger geben',
    ],
    [
      'Das Deckglas fest auf das Präparat drücken',
      'Das Präparat vor dem Auflegen antrocknen lassen',
      'Mit dem Grobtrieb auf das Deckglas aufsetzen',
    ],
    'Wird das Deckglas langsam abgesenkt, kann die Luft seitlich entweichen. Zu wenig Flüssigkeit lässt Lufträume stehen.',
    'Luftblasen erscheinen im Mikroskop als dunkel umrandete Kreise und stören die Beobachtung. Sie lassen sich schon bei der Herstellung des Präparats vermeiden.',
  ),
  fp.multi(
    'zeichnung-angaben',
    'Welche Angaben gehören zu einer vollständigen mikroskopischen Zeichnung? Wähle alle zutreffenden Angaben.',
    [
      'Überschrift mit dem Namen des Objekts',
      'Angabe der Vergrößerung',
      'Beschriftung der wichtigen Teile',
    ],
    [
      'Der Name des Mikroskopherstellers',
      'Eine farbige Schattierung der Zellen',
      'Der Kaufpreis des Mikroskops',
    ],
    'Überschrift, Vergrößerung und Beschriftung machen aus einer Skizze ein Dokument. Farbe oder Gerätedaten sind nicht erforderlich.',
    'Eine Zeichnung soll für andere nachvollziehbar sein. Auch nach Wochen muss man erkennen können, was gezeichnet wurde und wie stark es vergrößert war.',
  ),
  fp.cause(
    'fehlersuche',
    'Welche Ursache passt zu welcher Beobachtung am fertigen Präparat? Eine Ursache bleibt übrig.',
    [
      ['Runde Kreise mit dunklem Rand im Bild', 'Luftblasen unter dem Deckglas'],
      ['Zellen überlagern sich und das Bild ist unübersichtlich', 'Das Präparat ist zu dick'],
      ['Zellkerne sind kaum zu erkennen', 'Das Präparat wurde nicht angefärbt'],
    ],
    ['Das Okular wurde mit dem Objektiv vertauscht'],
    'Luftblasen entstehen beim Auflegen des Deckglases, ein dickes Präparat lässt zu wenig Licht durch. Ungefärbte Zellen haben nur geringen Kontrast.',
    'Bei der Fehlersuche vergleicht man die Beobachtung mit typischen Fehlern der Präparation. Fast alle Fehler entstehen vor dem Mikroskopieren.',
  ),
  fp.img(
    'bild-mikroskop-teile',
    'Beschrifte vier Teile des abgebildeten Mikroskops.',
    MICROSCOPE_ASSET,
    ['revolver', 'objektiv', 'grobtrieb', 'spiegel'],
    ['Deckglas'],
    'Der Objektivrevolver trägt die Objektive. Der Spiegel lenkt Licht auf das Präparat, der Grobtrieb verstellt den Abstand.',
    'Moderne Mikroskope haben meist eine eingebaute Lampe. Das Prinzip bleibt gleich: Das Licht muss das Präparat von unten durchdringen.',
  ),
  fp.match(
    'hilfsmittel',
    'Welches Hilfsmittel hat welche Aufgabe? Eine Aufgabe bleibt übrig.',
    ['Iodlösung', 'Methylenblau', 'Filterpapier', 'Deckglas'],
    [
      'Färbt Stärke blauschwarz',
      'Färbt Zellkerne blau',
      'Saugt überschüssige Flüssigkeit auf',
      'Bedeckt das Präparat und hält es flach',
    ],
    'Erhöht die Gesamtvergrößerung des Mikroskops',
    'Iodlösung färbt Stärke blauschwarz, Methylenblau macht Zellkerne sichtbar. Filterpapier saugt Flüssigkeit am Rand des Deckglases auf.',
    'Färbemittel erhöhen den Kontrast, ohne die Vergrößerung zu ändern. Jedes Hilfsmittel erfüllt bei der Herstellung des Präparats eine eigene Aufgabe.',
  ),
  fp.cloze(
    'durchsaugen',
    'Ergänze das fehlende Wort.',
    'Zum Anfärben tropft man die Farblösung an den Rand des Deckglases und saugt sie am gegenüberliegenden Rand mit ___ durch.',
    [['Filterpapier']],
    'So gelangt die Farbe unter das Deckglas, ohne dass man es abheben muss.',
    'Das Durchsaugen funktioniert durch die Saugkraft des Papiers und Flüssigkeitsspannung. Man spart so das Abnehmen des Deckglases und vermeidet neue Luftblasen.',
  ),
  fp.mc(
    'faerben-warum',
    'Warum färbt man Zellen im Frischpräparat oft an?',
    'Zellbestandteile wie der Zellkern werden besser sichtbar',
    [
      'Die Zellen werden dadurch stärker vergrößert',
      'Die Zellen bleiben dadurch am Leben und teilen sich weiter',
      'Das Präparat trocknet dadurch nicht mehr aus',
    ],
    'Viele Zellen sind farblos und kontrastarm. Farbstoffe lagern sich an bestimmten Strukturen an und machen sie sichtbar.',
    'Farbstoffe verändern die Vergrößerung nicht, sondern nur den Kontrast. Meist sterben die Zellen beim Anfärben ab.',
  ),
  fp.mc(
    'feintrieb-40x',
    'Warum stellt man bei starker Vergrößerung nur mit dem Feintrieb nach?',
    'Das Objektiv könnte sonst auf das Deckglas stoßen und es zerbrechen',
    [
      'Der Grobtrieb verändert die Vergrößerung des Objektivs',
      'Der Feintrieb liefert zusätzliches Licht für das Präparat',
      'Der Grobtrieb kann nur bei kleiner Vergrößerung bedient werden',
    ],
    'Starke Objektive stehen sehr dicht über dem Präparat. Schon eine kleine Fehlbewegung mit dem Grobtrieb kann Deckglas und Objektiv beschädigen.',
    'Beim Mikroskopieren stellt man zuerst bei schwacher Vergrößerung scharf. Beim Wechsel zu stärkeren Objektiven genügt dann meist ein Nachstellen am Feintrieb.',
  ),
)

// ═══ 6 · Zelldifferenzierung bei Vielzellern; vom Einzeller zum Vielzeller (Gym Jg. 7/8) ═══

const zd = bank('zelldifferenzierung-vielzeller', 'Wikipedia: Zelldifferenzierung', 'https://de.wikipedia.org/wiki/Zelldifferenzierung')

const ZELLDIFFERENZIERUNG = gen(
  zd.sort(
    'evolution',
    'Bringe die Entwicklungsstufen auf dem Weg vom Einzeller zum Vielzeller in eine sinnvolle Reihenfolge.',
    [
      'Einzelner Einzeller (zum Beispiel Chlamydomonas)',
      'Lockere Kolonie gleichartiger Zellen (zum Beispiel Gonium)',
      'Kugelkolonie mit Arbeitsteilung zwischen den Zellen (Volvox)',
      'Vielzeller mit Geweben und Organen',
    ],
    'Aus einzelnen Zellen entstanden Kolonien, dann Kolonien mit Arbeitsteilung und schließlich Vielzeller mit Geweben und Organen.',
    'Manche heutigen Algen zeigen, wie der Übergang zum Vielzeller ausgesehen haben könnte. Sie sind aber keine Vorfahren der Tiere oder Pflanzen, sondern Beispiele für denkbare Zwischenstufen.',
  ),
  zd.match(
    'zelltyp-funktion',
    'Welcher Zelltyp erfüllt welche Aufgabe? Eine Aufgabe bleibt übrig.',
    ['Muskelzelle', 'Nervenzelle', 'Rotes Blutkörperchen', 'Sinneszelle'],
    [
      'Zieht sich zusammen und bewirkt Bewegung',
      'Leitet Erregungen über lange Fortsätze weiter',
      'Transportiert Sauerstoff im Blut',
      'Nimmt Reize aus der Umwelt auf',
    ],
    'Bildet mit Chloroplasten Zucker aus Licht',
    'Jeder Zelltyp ist an seine Aufgabe angepasst. Die Zellen eines Gewebes sind einander ähnlich.',
    'Durch die Spezialisierung erfüllt jede Zelle ihre Aufgabe besonders gut. Sie kann dafür andere Aufgaben nicht mehr selbst übernehmen.',
  ),
  zd.classify(
    'einzeller-vielzeller',
    'Einzeller oder Vielzeller? Ordne die Lebewesen zu.',
    ['Einzeller', 'Vielzeller'],
    [
      ['Pantoffeltierchen', 0],
      ['Mensch', 1],
      ['Bäckerhefe', 0],
      ['Eiche', 1],
      ['Amöbe', 0],
      ['Regenwurm', 1],
    ],
    'Pantoffeltierchen, Hefe und Amöbe bestehen aus einer Zelle. Mensch, Eiche und Regenwurm sind Vielzeller mit vielen Zellen.',
    'Vielzeller entwickeln sich aus einer einzigen befruchteten Eizelle. Durch Teilung und Differenzierung entstehen Milliarden Zellen mit verschiedenen Aufgaben.',
  ),
  zd.cause(
    'spezialisierung',
    'Wie passt der Bau der Zelle zur Aufgabe? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Muskelzellen bilden viele zusammenziehbare Fasern', 'Sie können sich stark verkürzen'],
      ['Nervenzellen bilden lange Fortsätze', 'Erregungen werden über weite Strecken weitergegeben'],
      ['Rote Blutkörperchen enthalten viel Blutfarbstoff und verlieren ihren Zellkern', 'Sie können viel Sauerstoff transportieren'],
    ],
    ['Sie bilden in der Zelle Chloroplasten'],
    'Der Bau jeder Zelle passt zur Aufgabe. Muskelzellen verkürzen sich, Nervenzellen leiten, rote Blutkörperchen transportieren Sauerstoff.',
    'Bei der Differenzierung bilden die Zellen besondere Strukturen aus. Dafür werden bestimmte Gene aktiv, andere bleiben abgeschaltet.',
  ),
  zd.mc(
    'gleiche-dna',
    'Eine Muskelzelle und eine Nervenzelle desselben Menschen sehen sehr verschieden aus. Was gilt für ihre Erbinformation?',
    'Beide besitzen dieselbe Erbinformation, nutzen aber verschiedene Teile davon',
    [
      'Die Muskelzelle enthält nur die Erbinformation für den Muskelbau',
      'Die Nervenzelle hat bei ihrer Entwicklung Teile der Erbinformation abgegeben',
      'Beide Zellen enthalten völlig verschiedene Erbinformation',
    ],
    'Alle Körperzellen mit Zellkern gehen durch Teilung auf eine befruchtete Eizelle zurück. Sie haben deshalb dieselben Gene.',
    'Welche Gene in einer Zelle abgelesen werden, hängt vom Zelltyp ab. Nur die benötigten Gene sind aktiv, die anderen sind abgeschaltet.',
  ),
  zd.multi(
    'arbeitsteilung',
    'Welche Folgen hat die Arbeitsteilung der Zellen in einem Vielzeller? Wähle alle zutreffenden Aussagen.',
    [
      'Gleichartige Zellen bilden Gewebe',
      'Mehrere Gewebe bilden Organe',
      'Der Körper kann größer und vielgestaltiger werden',
    ],
    [
      'Jede Zelle erfüllt weiterhin alle Aufgaben allein',
      'Die Zellen verlieren ihre Erbinformation',
      'Einzelne Körperzellen können außerhalb des Körpers dauerhaft selbstständig leben',
    ],
    'Spezialisierte Zellen können nur gemeinsam überleben. Dafür leisten sie ihre Aufgabe besonders gut.',
    'Wenn Zellen Aufgaben aufteilen, kann jede ihre Aufgabe besonders gut erfüllen. Das ist die Grundlage komplexer Körper.',
  ),
  zd.img(
    'bild-nervenzelle',
    'Eine Nervenzelle ist stark spezialisiert. Beschrifte vier Teile der Zelle.',
    NEURON_ASSET,
    ['dendriten', 'soma', 'axon', 'endknoepfchen'],
    ['Chloroplast'],
    'Über die Dendriten kommen Signale in die Zelle, das Axon leitet sie weiter. An den Endknöpfchen wird das Signal an die nächste Zelle abgegeben.',
    'Das Axon kann beim Menschen über einen Meter lang sein. Diese Form macht eine schnelle Weiterleitung möglich.',
  ),
  zd.img(
    'bild-tierzelle',
    'Eine Muskelzelle enthält besonders viele Mitochondrien. Beschrifte drei Bestandteile der abgebildeten Tierzelle.',
    ANIMAL_CELL_ASSET,
    ['zellkern', 'zellmembran', 'mitochondrium'],
    ['Zellwand'],
    'Der Zellkern enthält die Erbinformation, die Zellmembran umgibt die Zelle. In den Mitochondrien wird Energie bereitgestellt.',
    'Muskelzellen haben einen hohen Energiebedarf. Deshalb besitzen sie viele Mitochondrien.',
  ),
  zd.text(
    'differenzierung-name',
    'Wie nennt man den Vorgang, bei dem sich Zellen mit gleicher Erbinformation zu verschiedenen Zelltypen entwickeln?',
    ['Differenzierung', 'Zelldifferenzierung'],
    'Differenzierung',
    'Durch Differenzierung entstehen aus gleichartigen Zellen Muskel-, Nerven- und Blutzellen.',
    'Sie beginnt schon im Embryo. Dort entwickeln sich aus wenigen gleichartigen Zellen über 200 verschiedene Zelltypen.',
  ),
  zd.cloze(
    'gewebe-organ',
    'Ergänze die fehlenden Wörter.',
    'Gleichartig spezialisierte Zellen bilden ein ___. Mehrere solcher Verbände bilden ein ___.',
    [['Gewebe'], ['Organ']],
    'Zellen, Gewebe und Organe sind aufeinander aufgebaute Ebenen.',
    'Das Herz besteht aus Muskelzellen, Nerven und Stützgewebe. Ohne Zusammenarbeit wäre es nicht funktionsfähig.',
  ),
  zd.mc(
    'volvox-bindeglied',
    'Warum gilt Volvox als Beispiel für einen Übergang vom Einzeller zum Vielzeller?',
    'Einige seiner Zellen dienen der Fortbewegung, andere der Fortpflanzung',
    [
      'Er besteht aus einer einzigen Zelle mit mehreren Zellkernen',
      'Er besitzt bereits echte Organe wie Herz und Magen',
      'Er bildet wie Tiere ein Skelett aus Knochen',
    ],
    'In der Kugelkolonie arbeiten Zellen zusammen und teilen sich die Aufgaben. Das ist der Beginn einer Arbeitsteilung.',
    'Volvox bildet eine Hohlkugel aus mehreren Tausend Zellen und lebt in Süßgewässern. Er gehört zu den Grünalgen.',
  ),
  zd.cause(
    'volvox-zellen',
    'Welche Aufgabe haben die Zellen einer Volvox-Kolonie? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Geißeln auf den Körperzellen', 'Die Kolonie schwimmt zum Licht'],
      ['Große Keimzellen im Inneren der Kugel', 'Es entstehen neue Tochterkolonien'],
      ['Viele Zellen bilden eine Hohlkugel', 'Die Kolonie ist größer als ein einzelner Einzeller'],
    ],
    ['Die Zellen sind unabhängig und bilden Gewebe aus Muskeln'],
    'Körperzellen bewegen die Kolonie, Keimzellen sorgen für Nachkommen. Eine Arbeitsteilung ist so schon erkennbar.',
    'Volvox ist eine Grünalge, die in Süßgewässern lebt. Sie steht für die Entstehung von Vielzelligkeit durch Zusammenschluss von Zellen.',
  ),
  zd.sort(
    'zygote-bis-organ',
    'Bringe die Stufen der Entwicklung eines Vielzellers in die richtige Reihenfolge.',
    [
      'Befruchtete Eizelle',
      'Zellteilungen: Es entsteht ein Zellhaufen aus gleichartigen Zellen',
      'Differenzierung: Es entstehen verschiedene Zelltypen',
      'Zellen gleicher Art bilden Gewebe',
      'Mehrere Gewebe bilden ein Organ',
    ],
    'Aus einer befruchteten Eizelle entstehen durch Teilung viele Zellen. Sie differenzieren sich dann zu Geweben und Organen.',
    'Die erste Zelle eines Vielzellers trägt bereits die komplette Erbinformation. Aus ihr gehen alle Zelltypen des Körpers hervor.',
  ),
  zd.mc(
    'einzeller-ohne-gewebe',
    'Warum besitzen Einzeller keine Gewebe?',
    'Jede Zelle muss alle Lebensfunktionen selbst erfüllen',
    [
      'Einzeller sind zu groß für Gewebe',
      'Einzeller haben keine Erbinformation für Gewebe',
      'Gewebe entstehen nur durch Wachstum in der Erde',
    ],
    'Gewebe setzen mehrere Zellen voraus, die sich Aufgaben teilen. Ein Einzeller hat nur eine Zelle.',
    'Ein Einzeller nimmt Nahrung auf, verdaut, bewegt sich, reagiert auf Reize und vermehrt sich mit nur einer Zelle. Dafür besitzt er besondere Zellorganellen.',
  ),
  zd.classify(
    'zelltyp-system',
    'Zu welchem Organsystem gehört der Zelltyp? Ordne zu.',
    ['Muskulatur', 'Nervensystem', 'Blut'],
    [
      ['Skelettmuskelzelle', 0],
      ['Nervenzelle des Gehirns', 1],
      ['Rotes Blutkörperchen', 2],
      ['Herzmuskelzelle', 0],
      ['Weiße Blutzelle', 2],
      ['Sinneszelle der Netzhaut', 1],
    ],
    'Muskelzellen bilden die Muskulatur, Nerven- und Sinneszellen das Nervensystem, rote und weiße Blutzellen gehören zum Blut.',
    'Jedes Organsystem besteht aus verschiedenen Zelltypen. Sie arbeiten bei einer gemeinsamen Aufgabe zusammen.',
  ),
  zd.text(
    'volvox-name',
    'Wie heißt die kugelförmige Zellkolonie, deren Zellen sich Aufgaben teilen und die als Beispiel für den Weg zum Vielzeller dient?',
    ['Volvox', 'Kugelalge'],
    'Volvox',
    'Volvox wird auch Kugelalge genannt.',
    'Die Kolonie bewegt sich mithilfe vieler Geißeln durch das Wasser. Sie besteht aus Zellen mit verschiedenen Aufgaben.',
  ),
)

// ═══ 7 · Hefezelle: Bau, Vermehrung, Ernährungsweisen; Vergleich mit Bakterien ═══════════

const hf = bank('hefe-bau-vermehrung', 'Wikipedia: Backhefe', 'https://de.wikipedia.org/wiki/Backhefe')

const HEFE = gen(
  hf.img(
    'bild-bakterium-erb',
    'Die Abbildung zeigt eine Bakterienzelle. Beschrifte vier Bestandteile.',
    BACTERIUM_ASSET,
    ['erbsubstanz', 'plasmid', 'kapsel', 'geissel'],
    ['Zellkern'],
    'Die Erbsubstanz liegt frei im Zellplasma. Das Plasmid ist ein kleiner DNA-Ring, die Geißel dient der Fortbewegung.',
    'Bakterien haben keinen Zellkern mit Hülle. Ihr Erbgut liegt frei im Zellplasma.',
  ),
  hf.img(
    'bild-bakterium-huelle',
    'Beschrifte die Hüllen und das Innere der Bakterienzelle.',
    BACTERIUM_ASSET,
    ['plasma', 'membran', 'wand', 'erbsubstanz'],
    ['Mitochondrium'],
    'Von außen nach innen folgen Zellwand und Zellmembran. Innen liegt das Zellplasma mit der Erbsubstanz.',
    'Bakterien haben, anders als Hefen, keine Mitochondrien. Die Energiegewinnung findet an der dünnen Haut statt, die das Zellplasma umgibt.',
  ),
  hf.img(
    'bild-eukaryot',
    'Hefezellen haben, wie die abgebildete tierische Zelle, einen Zellkern und Mitochondrien. Beschrifte drei Bestandteile.',
    ANIMAL_CELL_ASSET,
    ['zellkern', 'mitochondrium', 'zellmembran'],
    ['Plasmid'],
    'Der Zellkern ist von einer Hülle umgeben und enthält die Chromosomen. Mitochondrien liefern Energie.',
    'Zellen mit echtem Zellkern nennt man eukaryotisch. Dazu gehören Tiere, Pflanzen, Pilze und viele Einzeller.',
  ),
  hf.classify(
    'hefe-bakterium',
    'Hefezelle oder Bakterium? Ordne jedes Merkmal zu.',
    ['Hefezelle', 'Bakterium'],
    [
      ['Zellkern mit Kernhülle', 0],
      ['Erbsubstanz liegt frei im Zellplasma', 1],
      ['Besitzt Mitochondrien', 0],
      ['Besitzt oft ringförmige Plasmide', 1],
      ['Gehört zu den Pilzen', 0],
      ['Teilt sich durch Zweiteilung', 1],
      ['Vermehrt sich durch Sprossung', 0],
      ['Zellwand enthält Murein', 1],
    ],
    'Hefezellen sind eukaryotisch und haben einen Zellkern. Bakterienzellen sind prokaryotisch, ihre Erbsubstanz liegt frei im Plasma.',
    'Bakterien sind meist viel kleiner als Hefezellen. Die Hefezelle misst etwa 5 bis 10 Mikrometer, Bakterien oft nur 1 bis 5 Mikrometer.',
  ),
  hf.sort(
    'sprossung',
    'Bringe die Schritte der Vermehrung einer Hefezelle durch Sprossung in die richtige Reihenfolge.',
    [
      'Die Zelle bildet eine kleine Ausstülpung (Knospe)',
      'Der Zellkern teilt sich, ein Tochterkern wandert in die Knospe',
      'Die Knospe wächst zur Tochterzelle heran',
      'Die Tochterzelle schnürt sich ab',
    ],
    'Die Tochterzelle entsteht zuerst als kleine Knospe und wächst dann. Zum Schluss löst sie sich von der Mutterzelle.',
    'Die Sprossung ist eine ungeschlechtliche Vermehrung. Auf der Mutterzelle bleibt nach dem Ablösen eine Narbe zurück.',
  ),
  hf.cause(
    'zucker-umsatz',
    'Was geschieht in der Hefe unter den Bedingungen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Hefe in Zuckerlösung ohne Sauerstoff', 'Es entstehen Ethanol und Kohlenstoffdioxid'],
      ['Hefe in einem Teig aus Mehl, Wasser und Zucker', 'Das entstehende Gas lässt den Teig aufgehen'],
      ['Hefe mit viel Sauerstoff (Zellatmung)', 'Kohlenstoffdioxid und Wasser entstehen, viel Energie wird frei'],
    ],
    ['Es entstehen Milchsäure und Sauerstoff'],
    'Ohne Sauerstoff vergärt Hefe Zucker zu Ethanol und Kohlenstoffdioxid. Mit Sauerstoff wird der Zucker vollständig abgebaut.',
    'Die Hefe gewinnt Energie aus Zucker, auch ohne Sauerstoff. Mit Sauerstoff ist die Ausbeute viel höher.',
  ),
  hf.match(
    'begriffe',
    'Ordne die Begriffe ihrer Erklärung zu. Eine Erklärung bleibt übrig.',
    ['Gärung', 'Zellatmung', 'Sprossung', 'Eukaryot'],
    [
      'Abbau von Zucker ohne Sauerstoff',
      'Abbau von Zucker mit Sauerstoff',
      'Vermehrung durch Abschnürung einer Tochterzelle',
      'Zelle mit echtem Zellkern',
    ],
    'Aufbau von Zucker mit Hilfe von Licht',
    'Gärung und Zellatmung sind zwei Wege der Energiegewinnung. Die Sprossung ist der Vermehrungsweg der Hefe.',
    'Hefe kann Zucker auf zwei Wegen nutzen. Bei einem bleibt noch viel Energie in den Endprodukten gespeichert, zum Beispiel im Ethanol.',
  ),
  hf.curve('teigvolumen', 'In einem Teig vergärt Hefe den Zucker, dabei bildet sich Gas. Der Teig vergrößert sein Volumen.', {
    question:
      'Ein Hefeteig steht warm. Zu Beginn hat er ein Volumen von 100 mL, nach 60 Minuten von 250 mL. Zeichne den Verlauf des Teigvolumens (das Volumen nimmt gleichmäßig zu).',
    xAxis: { min: 0, max: 60, step: 10, label: 'Zeit t in min' },
    yAxis: { min: 0, max: 300, step: 50, label: 'Teigvolumen in mL' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 100 + 2.5 * t, 0, 60, 13) },
    features: [
      { type: 'startsAt', y: 100, tol: 30 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 60 },
      { type: 'endsAt', y: 250, tol: 35 },
    ],
    solution: 'Gerade ansteigende Kurve von 100 mL bei 0 min bis 250 mL bei 60 min.',
    explanation: 'Das Volumen steigt um 2,5 mL pro Minute, weil die Hefe laufend Gas bildet.',
  }),
  hf.value('zellzahl-sprossung', 'Hefezellen sprossen, wenn Nahrung und Wärme ausreichen. Aus jeder Zelle wird innerhalb einer bestimmten Zeit eine weitere.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [60, 300, 5],
      [90, 360, 4],
      [120, 480, 4],
    ]
    const [t, total, n] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Eine Hefezelle verdoppelt sich in dieser Aufgabe alle ${t} Minuten. Wie viele Zellen sind aus einer Zelle nach ${total / 60} Stunden entstanden?`,
      value: 2 ** n,
      solution: `${2 ** n} Zellen`,
      e: `${total} min : ${t} min = ${n} Verdopplungen. Es entstehen 2^${n} = ${2 ** n} Zellen.`,
    }
  }),
  hf.mc(
    'teig-aufgeht',
    'Warum geht ein Hefeteig auf?',
    'Die Hefe vergärt Zucker, und das entstehende Kohlenstoffdioxid lockert den Teig',
    [
      'Die Hefe nimmt Wasser aus der Luft auf und quillt wie ein Schwamm',
      'Die Hefe bildet beim Wachsen Sauerstoff, der den Teig aufbläht',
      'Die Hefe erzeugt Wärme, die den Teig ausdehnt',
    ],
    'Die Gasblasen bleiben im zähen Teig eingeschlossen und blähen ihn auf. Beim Backen verdampft das Ethanol.',
    'Im Teig stehen Zucker und Wasser für die Hefe bereit. Wärme beschleunigt die Gärung.',
  ),
  hf.multi(
    'gemeinsamkeiten',
    'Welche Gemeinsamkeiten haben Hefezellen und Bakterien? Wähle alle zutreffenden Aussagen.',
    ['Beide bestehen aus einer Zelle', 'Beide besitzen eine Zellwand', 'Beide besitzen eine Zellmembran'],
    ['Beide besitzen einen Zellkern', 'Beide besitzen Mitochondrien', 'Beide gehören zu den Pilzen'],
    'Hefe und Bakterien sind Einzeller mit Zellwand und Zellmembran. Sie unterscheiden sich im Zellaufbau und in der Verwandtschaft.',
    'Obwohl beide Einzeller sind, gehören sie zu verschiedenen Gruppen. Die Hefe zählt zu den Pilzen, Bakterien bilden eine eigene Gruppe.',
  ),
  hf.mc(
    'hefe-gruppe',
    'Zu welcher Gruppe von Lebewesen gehört die Bäckerhefe?',
    'Zu den Pilzen',
    ['Zu den Bakterien', 'Zu den Algen', 'Zu den Moosen'],
    'Hefezellen haben einen Zellkern und eine Zellwand, ernähren sich aber nicht durch Fotosynthese. Sie gehören zu den Pilzen.',
    'Die meisten Vertreter dieser Gruppe bestehen aus Fäden. Hefen leben dagegen als einzelne Zellen.',
  ),
  hf.text(
    'gas-name',
    'Bei der alkoholischen Gärung entsteht neben Ethanol ein Gas, das den Teig lockert. Wie heißt es?',
    ['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2'],
    'Kohlenstoffdioxid',
    'Das Gas Kohlenstoffdioxid entweicht aus der Gärlösung und bildet Blasen.',
    'Dieses Gas ist auch in Sprudelwasser gelöst. Man kann es mit Kalkwasser nachweisen, das sich dabei trübt.',
  ),
  hf.cloze(
    'sprossung-luecke',
    'Ergänze das fehlende Wort.',
    'Hefezellen vermehren sich durch ___: Aus der Mutterzelle wächst eine Knospe, die sich als Tochterzelle ablöst.',
    [['Sprossung']],
    'Dabei wächst die Knospe zur Tochterzelle heran.',
    'Diese ungeschlechtliche Fortpflanzung bildet Tochterzellen als Auswüchse der Mutterzelle. Die Tochterzelle erhält denselben Zellkerninhalt.',
  ),
  hf.mc(
    'energieausbeute',
    'Bei welchem Vorgang gewinnt die Hefezelle aus der gleichen Zuckermenge mehr Energie?',
    'Bei der Zellatmung mit Sauerstoff',
    [
      'Bei der Gärung ohne Sauerstoff',
      'Bei beiden Vorgängen gleich viel',
      'Bei der Sprossung der Tochterzelle',
    ],
    'Bei der Zellatmung wird der Zucker vollständig zu Kohlenstoffdioxid und Wasser abgebaut. Bei der Gärung bleibt Energie im Ethanol gespeichert.',
    'Hefe kann sowohl mit als auch ohne Sauerstoff Energie gewinnen. Beide Wege liefern unterschiedlich viel Energie.',
  ),
  hf.cause(
    'temperatur',
    'Wie wirkt sich die Temperatur auf Hefe aus? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Hefe bei 5 °C', 'Nur sehr wenig Gas entsteht'],
      ['Hefe bei 35 °C', 'Viel Gas entsteht'],
      ['Hefe bei 70 °C', 'Die Zellen sterben und es entsteht kein Gas'],
    ],
    ['Die Hefe bildet doppelt so viel Alkohol wie bei 35 °C'],
    'Hefe arbeitet bei Zimmerwärme bis etwa 40 °C am besten. Kälte verlangsamt, Hitze zerstört die Zellen.',
    'Die Stoffwechselvorgänge der Hefe werden von Enzymen gesteuert. Enzyme arbeiten nur in einem bestimmten Temperaturbereich.',
  ),
)

// ═══ 8 · Bakterien in der Natur: Zersetzung und Humusbildung ═════════════════════════════

const bz = bank('bakterien-zersetzung-humus', 'Wikipedia: Destruenten', 'https://de.wikipedia.org/wiki/Destruenten')

const BAKTERIEN_HUMUS = gen(
  bz.sort(
    'abbaukette',
    'Bringe die Stationen vom Laubfall bis zur Nährsalzaufnahme der Pflanzen in die richtige Reihenfolge.',
    [
      'Laub fällt auf den Boden',
      'Bodentiere zerkleinern das Laub',
      'Bakterien und Pilze zersetzen die Reste',
      'Humus und Mineralstoffe entstehen',
      'Pflanzen nehmen die Mineralstoffe mit den Wurzeln auf',
    ],
    'Erst zerkleinern Bodentiere das Laub, dann bauen Bakterien und Pilze es ab. Die frei werdenden Mineralstoffe nutzen die Pflanzen.',
    'Der Abbau von totem Material schließt den Stoffkreislauf im Wald. So stehen den Pflanzen immer wieder neue Nährstoffe zur Verfügung.',
  ),
  bz.curve('masseabnahme', 'Bakterien und Pilze bauen Laub ab, dabei verliert die Probe an Masse. Je weniger Material übrig ist, desto langsamer geht der Abbau voran.', {
    question:
      'Eine Laubprobe wiegt zu Beginn 100 g und liegt feucht bei 20 °C in Erde. In dieser Aufgabe wiegt sie nach 12 Wochen noch etwa 40 g. Zeichne den Verlauf der Masse über 24 Wochen.',
    xAxis: { min: 0, max: 24, step: 4, label: 'Zeit t in Wochen' },
    yAxis: { min: 0, max: 100, step: 20, label: 'Masse der Probe in g' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 100 * Math.exp(-t / 13), 0, 24, 49) },
    features: [
      { type: 'startsAt', y: 100, tol: 12 },
      { type: 'monotonic', dir: 'decreasing', from: 0, to: 24 },
      { type: 'passesThrough', x: 12, y: 40, tolX: 3, tolY: 10 },
    ],
    solution: 'Fallende Kurve von 100 g über etwa 40 g nach 12 Wochen auf etwa 16 g nach 24 Wochen, immer flacher werdend.',
    explanation: 'Zu Beginn wird viel Material abgebaut, später bleibt weniger Nahrung für die Zersetzer übrig.',
  }),
  bz.cause(
    'bedingungen',
    'Wie schnell läuft der Abbau unter den Bedingungen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Warm und feucht', 'Der Abbau geht schnell'],
      ['Kalt, nahe dem Gefrierpunkt', 'Der Abbau geht sehr langsam'],
      ['Völlig ausgetrocknet', 'Die Zersetzer sind kaum aktiv'],
    ],
    ['Der Abbau läuft bei allen Bedingungen gleich schnell'],
    'Zersetzer brauchen Wärme und Feuchtigkeit. Bei Kälte und Trockenheit sind sie kaum aktiv.',
    'Deshalb liegt Laub im feuchtwarmen Regenwald nur kurz am Boden. In kalten oder trockenen Gebieten sammelt sich dagegen viel unzersetztes Material an.',
  ),
  bz.value('abbau-prozent', 'Der Anteil einer Größe wird als Prozentsatz angegeben. Man teilt den Teil durch das Ganze und multipliziert mit 100.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [80, 60, 25],
      [50, 30, 40],
      [200, 140, 30],
      [40, 34, 15],
      [150, 90, 40],
    ]
    const [a, b, p] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Eine Laubprobe wiegt zu Beginn ${a} g und nach acht Wochen nur noch ${b} g. Wie viel Prozent der Masse wurden abgebaut?`,
      value: p,
      unit: '%',
      solution: `${p} %`,
      e: `${a} g − ${b} g = ${a - b} g wurden abgebaut. ${a - b} : ${a} = ${p} %.`,
    }
  }),
  bz.value('restmasse', 'Die Restmasse ist die Masse, die nach dem Abbau übrig bleibt. Sie ergibt sich aus der Anfangsmasse und dem abgebauten Anteil.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [200, 60, 80],
      [150, 40, 90],
      [60, 50, 30],
      [80, 25, 60],
    ]
    const [m, p, r] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Ein Apfelstück wiegt ${m} g. Nach einiger Zeit sind ${p} % davon durch Zersetzer abgebaut. Wie viel Gramm sind übrig?`,
      value: r,
      unit: 'g',
      solution: `${r} g`,
      e: `${p} % von ${m} g sind ${m * p / 100} g. Übrig bleiben ${m} g − ${m * p / 100} g = ${r} g.`,
    }
  }),
  bz.multi(
    'versuchsfehler',
    'Eine Gruppe vergleicht den Abbau von Laub bei 5 °C und bei 25 °C. Welche Fehler im Versuchsaufbau machen den Vergleich unbrauchbar? Wähle alle zutreffenden Fehler.',
    [
      'Die 25-°C-Probe wird befeuchtet, die 5-°C-Probe nicht',
      'Die Proben stammen von verschiedenen Baumarten',
    ],
    [
      'Beide Proben haben dieselbe Anfangsmasse',
      'Beide Proben werden gleich lange beobachtet',
      'Beide Proben liegen in gleich großen Gefäßen',
    ],
    'Beim Vergleich darf sich nur die Temperatur unterscheiden. Feuchtigkeit und Laubart müssen in beiden Ansätzen gleich sein.',
    'Gute Versuche verändern immer nur eine Bedingung. Alle anderen Größen werden konstant gehalten, damit man die Wirkung eindeutig der Ursache zuordnen kann.',
  ),
  bz.mc(
    'mineralisierung',
    'Was versteht man unter Mineralisierung?',
    'Zersetzer wandeln organische Stoffe in Mineralstoffe um',
    [
      'Pflanzen speichern Mineralstoffe in ihren Wurzeln',
      'Der Boden nimmt Mineralstoffe aus dem Gestein auf',
      'Knochen von Wirbeltieren werden durch Calcium hart',
    ],
    'Bei der Mineralisierung werden organische Stoffe vollständig abgebaut. Es entstehen Wasser, Kohlenstoffdioxid und Mineralstoffe.',
    'Die frei werdenden Mineralstoffe, zum Beispiel Nitrat und Phosphat, werden im Wasser gelöst. Pflanzen nehmen sie mit den Wurzeln auf.',
  ),
  bz.classify(
    'rollen',
    'Welche Rolle hat das Lebewesen im Wald? Ordne zu.',
    ['Erzeuger', 'Verbraucher', 'Zersetzer'],
    [
      ['Rotbuche', 0],
      ['Reh', 1],
      ['Schimmelpilze im Laub', 2],
      ['Moos', 0],
      ['Fuchs', 1],
      ['Bakterien im Humus', 2],
    ],
    'Pflanzen sind Erzeuger, Tiere Verbraucher. Pilze und Bakterien zersetzen tote Reste.',
    'Jedes Lebewesen im Wald erfüllt eine Aufgabe im Stoffkreislauf. Man unterscheidet, wer Nährstoffe aufbaut, wer sie frisst und wer Totes abbaut.',
  ),
  bz.match(
    'begriffe',
    'Ordne die Begriffe ihrer Erklärung zu. Eine Erklärung bleibt übrig.',
    ['Humus', 'Mineralstoffe', 'Laubstreu', 'Zersetzer'],
    [
      'Dunkle, nährstoffreiche Schicht aus zersetzten Resten',
      'Anorganische Stoffe, die Pflanzen mit dem Wasser aufnehmen',
      'Abgefallene Blätter auf dem Waldboden',
      'Lebewesen, die tote organische Reste abbauen',
    ],
    'Lebewesen, die Zucker mit Hilfe von Licht herstellen',
    'Zersetzer bauen Laubstreu zu Humus ab. Aus dem Humus werden langsam Mineralstoffe frei.',
    'Humus macht den Boden locker und speichert Wasser. Er ist ein wichtiger Nährstoffspeicher für Pflanzen.',
  ),
  bz.text(
    'zersetzer-name',
    'Wie nennt man Lebewesen, die tote organische Stoffe abbauen, wie Bakterien und Pilze, auch mit einem Fachbegriff?',
    ['Destruenten', 'Zersetzer', 'Reduzenten'],
    'Destruenten (Zersetzer)',
    'Destruenten wandeln tote organische Stoffe in anorganische Stoffe um.',
    'Zu ihnen zählen vor allem Bakterien und Pilze. Sie sind für den Stoffkreislauf unverzichtbar.',
  ),
  bz.cloze(
    'mineralstoffe-luecke',
    'Ergänze das fehlende Wort.',
    'Beim Abbau toter Reste durch Bakterien und Pilze werden ___ frei, die Pflanzen mit dem Wasser aus dem Boden aufnehmen.',
    [['Mineralstoffe', 'Nährsalze', 'Mineralsalze']],
    'Aus diesen Stoffen bauen Pflanzen neue Körpersubstanz auf.',
    'Pflanzen können organische Reste nicht selbst nutzen. Erst die Zersetzer machen daraus anorganische Nährstoffe.',
  ),
  bz.mc(
    'plastik-langsam',
    'Warum liegt eine Plastikfolie jahrzehntelang im Boden, Obstschalen sind dagegen in Wochen verschwunden?',
    'Kunststoffe sind für die Enzyme der Bodenorganismen sehr schwer angreifbar',
    [
      'Kunststoffe enthalten so viel Wasser, dass Zersetzer nicht arbeiten können',
      'Obstschalen sind viel schwerer als Kunststoff',
      'Bakterien leben nur dort, wo Plastik liegt',
    ],
    'Zersetzer bauen Stoffe mit Enzymen ab, die auf natürliche Stoffe abgestimmt sind. Kunststoffe sind für sie kaum verwertbar.',
    'Naturstoffe wie Zucker, Stärke und Zellulose können Zersetzer verwerten. Kunststoffe sind künstliche Stoffe, die es in der Natur nicht gibt.',
  ),
  bz.multi(
    'abbauprodukte',
    'Welche Stoffe entstehen beim vollständigen Abbau toter Pflanzenreste durch Zersetzer mit Sauerstoff? Wähle alle zutreffenden Stoffe.',
    ['Kohlenstoffdioxid', 'Wasser', 'Mineralstoffe'],
    ['Sauerstoff', 'Traubenzucker', 'Chlorophyll'],
    'Beim Abbau wird Sauerstoff verbraucht. Es entstehen Kohlenstoffdioxid, Wasser und Mineralstoffe.',
    'Der vollständige Abbau ist ähnlich wie die Zellatmung. Kohlenstoffdioxid und Wasser gelangen in die Luft, die Mineralstoffe in den Boden.',
  ),
  bz.classify(
    'variablen',
    'Ein Abbauversuch wird bei zwei Temperaturen durchgeführt. Ordne jede Größe zu.',
    ['Wird verändert', 'Wird gemessen', 'Bleibt gleich'],
    [
      ['Temperatur (5 °C oder 25 °C)', 0],
      ['Masse der Probe nach vier Wochen', 1],
      ['Art des Laubs', 2],
      ['Feuchtigkeit der Erde', 2],
      ['Menge der Erde im Gefäß', 2],
    ],
    'Man verändert nur die Temperatur. Gemessen wird die Masse, alles andere bleibt gleich.',
    'In Experimenten unterscheidet man die veränderte Größe, die gemessene Größe und die konstant gehaltenen Größen. Nur so ist der Einfluss einer Bedingung erkennbar.',
  ),
  bz.web(
    'rollen-wald',
    'Ein Nahrungsnetz zeigt, wer wen frisst. Jedes Lebewesen hat darin eine feste Rolle im Stoffkreislauf des Waldes.',
    {
      question: 'Im Wald wird tote Substanz laufend abgebaut. Ordne jedem Lebewesen seine Rolle im Nahrungsnetz zu.',
      nodes: [
        { id: 'buche', label: 'Rotbuche', level: 0 },
        { id: 'reh', label: 'Reh', level: 1 },
        { id: 'fuchs', label: 'Fuchs', level: 2 },
        { id: 'pilz', label: 'Hallimasch', level: 3 },
        { id: 'bakt', label: 'Bodenbakterien', level: 3 },
      ],
      roles: { buche: 'producer', reh: 'consumer1', fuchs: 'consumer2', pilz: 'decomposer', bakt: 'decomposer' },
      solution: 'Rotbuche: Produzent; Reh: Konsument 1. Ordnung; Fuchs: Konsument 2. Ordnung; Hallimasch und Bodenbakterien: Destruenten.',
      explanation: 'Die Buche stellt organische Stoffe her, das Reh frisst sie, der Fuchs frisst das Reh. Pilze und Bakterien zersetzen tote Reste.',
    },
  ),
)

// ═══ 9 · Konservierung von Lebensmitteln ══════════════════════════════════════════════════

const ko = bank('konservierung-lebensmittel', 'Wikipedia: Konservierung', 'https://de.wikipedia.org/wiki/Konservierung')

const KONSERVIERUNG = gen(
  ko.match(
    'wirkprinzip',
    'Welches Verfahren wirkt nach welchem Prinzip? Ein Prinzip bleibt übrig.',
    ['Trocknen', 'Kühlen', 'Einkochen', 'Säuern'],
    [
      'Entzieht dem Lebensmittel das Wasser',
      'Verlangsamt die Vermehrung der Keime',
      'Tötet Mikroorganismen durch Hitze ab',
      'Ein niedriger pH-Wert hemmt die Mikroorganismen',
    ],
    'Fügt dem Lebensmittel Wasser hinzu',
    'Jedes Verfahren greift in eine Bedingung der Vermehrung ein. Mikroorganismen brauchen Wasser, Wärme, Nährstoffe und teils Sauerstoff.',
    'Jedes Konservierungsverfahren greift an einer Lebensbedingung der Mikroorganismen an. Nicht jedes tötet die Keime ab.',
  ),
  ko.classify(
    'entzogene-bedingung',
    'Welche Lebensbedingung der Mikroorganismen wird beim Verfahren entzogen? Ordne zu.',
    ['Wasser', 'Wärme', 'Sauerstoff'],
    [
      ['Trocknen', 0],
      ['Einzuckern von Früchten', 0],
      ['Kühlen im Kühlschrank', 1],
      ['Tiefgefrieren', 1],
      ['Vakuumverpacken', 2],
      ['Einsalzen', 0],
    ],
    'Trocknen, Zuckern und Salzen entziehen Wasser. Kühlen und Gefrieren nehmen Wärme, Vakuumverpacken nimmt den Sauerstoff.',
    'Mikroorganismen brauchen mehrere Lebensbedingungen. Fehlt eine davon, können sie sich nicht vermehren.',
  ),
  ko.cause(
    'fehler-folge',
    'Welche Folge hat der Fehler bei der Lagerung? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Ein offener Joghurt steht einen Tag bei 30 °C', 'Keime vermehren sich rasch'],
      ['Ein Glas Marmelade enthält sehr viel Zucker', 'Der Zucker entzieht den Keimen Wasser'],
      ['Ein Einmachglas wird nicht luftdicht verschlossen', 'Neue Keime gelangen hinein und der Inhalt verdirbt'],
    ],
    ['Die Lebensmittel werden sofort keimfrei'],
    'Warme, feuchte und nährstoffreiche Bedingungen fördern Mikroorganismen. Zucker und Dichtheit schützen vor dem Verderb.',
    'Mikroorganismen brauchen Wärme, Nährstoffe, Wasser und Zugang zum Lebensmittel. Wo diese Bedingungen stimmen, vermehren sie sich rasch.',
  ),
  ko.curve('keimzahl-raumtemperatur', 'Bakterien teilen sich unter günstigen Bedingungen regelmäßig. Die Zahl der Keime verdoppelt sich dabei immer wieder.', {
    question:
      'In einer Milchprobe befinden sich zu Beginn 1000 Keime je Milliliter. Bei Raumtemperatur verdoppelt sich die Zahl in dieser Aufgabe alle 2 Stunden. Zeichne die Keimzahl über 12 Stunden.',
    xAxis: { min: 0, max: 12, step: 2, label: 'Zeit t in Stunden' },
    yAxis: { min: 0, max: 70000, step: 10000, label: 'Keime je mL' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 1000 * 2 ** (t / 2), 0, 12, 49) },
    features: [
      { type: 'startsAt', y: 1000, tol: 8000 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 12 },
    ],
    tolerance: { rel: 0.08 },
    solution: 'Die Kurve steigt immer steiler: 1000, 2000, 4000, 8000, 16 000, 32 000, 64 000 Keime.',
    explanation: 'Nach je 2 Stunden verdoppelt sich die Zahl der Keime. Nach 12 Stunden sind es 6 Verdopplungen: 1000 · 64 = 64 000.',
  }),
  ko.curve('keimzahl-kuehlschrank', 'Bei niedriger Temperatur laufen die Lebensvorgänge der Bakterien langsamer ab. Deshalb teilen sich die Zellen seltener.', {
    question:
      'Dieselbe Milchprobe mit 1000 Keimen je Milliliter steht im Kühlschrank. Dort verdoppelt sich die Keimzahl in dieser Aufgabe erst nach 12 Stunden. Zeichne die Keimzahl über 24 Stunden.',
    xAxis: { min: 0, max: 24, step: 4, label: 'Zeit t in Stunden' },
    yAxis: { min: 0, max: 5000, step: 1000, label: 'Keime je mL' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 1000 * 2 ** (t / 12), 0, 24, 49) },
    features: [
      { type: 'startsAt', y: 1000, tol: 400 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 24 },
      { type: 'endsAt', y: 4000, tol: 600 },
    ],
    tolerance: { rel: 0.07 },
    solution: 'Langsam steigende Kurve von 1000 auf 2000 nach 12 Stunden und auf 4000 nach 24 Stunden.',
    explanation: 'Weil die Verdopplungszeit lang ist, bleibt die Keimzahl lange niedrig. Kühlung verlängert die Haltbarkeit.',
  }),
  ko.value('keime-verdopplung', 'Bakterien teilen sich unter günstigen Bedingungen in regelmäßigen Abständen. Pro Teilung verdoppelt sich die Keimzahl.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [100, 2, 6400],
      [50, 1, 400],
      [10, 3, 5120],
      [200, 1, 1600],
    ]
    const [s, h, r] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Auf einem Lebensmittel sitzen ${s} Bakterien. Bei Zimmerwärme teilen sie sich in dieser Aufgabe alle 20 Minuten. Wie viele Bakterien sind es nach ${h} Stunde${h > 1 ? 'n' : ''}, wenn alle überleben?`,
      value: r,
      solution: `${r} Bakterien`,
      e: `${h} Stunde${h > 1 ? 'n' : ''} = ${h * 3} Teilungen. ${s} · 2^${h * 3} = ${s} · ${2 ** (h * 3)} = ${r}.`,
    }
  }),
  ko.value('haltbarkeit-vergleich', 'Die Haltbarkeit eines Lebensmittels hängt von Temperatur und Verpackung ab. Zum Vergleich teilt man die Haltbarkeiten durcheinander.', (rng) => {
    const sets: Array<[string, number, number]> = [
      ['Ein Joghurt', 2, 20],
      ['Eine Wurst', 3, 15],
      ['Frisches Hackfleisch', 1, 4],
    ]
    const [n, a, b] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `${n} hält sich in dieser Aufgabe ungekühlt ${a} Tag${a > 1 ? 'e' : ''} und gekühlt ${b} Tage. Um das Wievielfache verlängert die Kühlung die Haltbarkeit?`,
      value: b / a,
      kind: 'decimal',
      unit: '-fach',
      solution: `${b / a}-fach`,
      e: `${b} Tage : ${a} Tag${a > 1 ? 'e' : ''} = ${b / a}.`,
    }
  }),
  ko.multi(
    'bedingungen-vermehrung',
    'Welche Bedingungen fördern die Vermehrung von Bakterien und Schimmelpilzen auf Lebensmitteln? Wähle alle zutreffenden Bedingungen.',
    ['Vorhandenes Wasser im Lebensmittel', 'Zimmer- bis Körpertemperatur', 'Vorhandene Nährstoffe'],
    ['Sehr hoher Salzgehalt im Lebensmittel', 'Trockene und kalte Lagerung', 'Stark saurer Zustand durch Essig'],
    'Mikroorganismen brauchen Wasser, Wärme und Nährstoffe. Salz, Kälte und Säure hemmen ihre Vermehrung.',
    'Auf diese Bedingungen zielen die Konservierungsverfahren. Je mehr davon fehlen, desto länger ist das Lebensmittel haltbar.',
  ),
  ko.multi(
    'verfahren-beurteilen',
    'Welche Aussagen zur Beurteilung von Konservierungsverfahren sind richtig? Wähle alle zutreffenden Aussagen.',
    [
      'Erhitzen kann hitzeempfindliche Vitamine zerstören',
      'Trocknen verlängert die Haltbarkeit, verändert aber Aussehen und Konsistenz',
      'Tiefgefrieren erhält Nährwert und Geschmack gut, verbraucht aber Energie',
    ],
    [
      'Alle Verfahren verändern den Nährwert gleich stark',
      'Konservierte Lebensmittel sind immer nährstoffreicher als frische',
      'Beim Kühlen werden alle Keime abgetötet',
    ],
    'Jedes Verfahren hat Vor- und Nachteile bei Haltbarkeit, Nährwert, Geschmack und Aufwand. Kühlen hemmt Keime nur.',
    'Beim Beurteilen von Verfahren wägt man mehrere Kriterien ab. Es gibt kein Verfahren, das alle Vorteile vereint.',
  ),
  ko.mc(
    'salz-wirkung',
    'Warum konserviert starkes Einsalzen Lebensmittel?',
    'Das Salz entzieht den Mikroorganismen Wasser',
    [
      'Das Salz tötet Keime durch Hitze ab',
      'Das Salz liefert den Keimen zusätzliche Nährstoffe',
      'Das Salz macht das Lebensmittel stark sauer',
    ],
    'Bei hoher Salzkonzentration strömt Wasser aus den Zellen der Mikroorganismen nach außen. Sie können sich nicht mehr vermehren.',
    'Diesen Vorgang nennt man Osmose. Auch Zucker wirkt so, deshalb halten sich Marmelade und Pökelfleisch lange.',
  ),
  ko.mc(
    'trockenobst',
    'Warum bleibt Trockenobst ungekühlt viele Wochen haltbar?',
    'Dem Obst fehlt das Wasser für die Vermehrung von Keimen',
    [
      'Das Obst ist durch das Trocknen steril geworden',
      'Trockenobst enthält keine Nährstoffe mehr',
      'Beim Trocknen entsteht ein Gift gegen Schimmelpilze',
    ],
    'Wasser ist für Mikroorganismen lebensnotwendig. Ohne verfügbares Wasser vermehren sie sich nicht, bleiben aber häufig am Leben.',
    'Trockenobst enthält weiterhin Zucker und andere Nährstoffe. Es verdirbt aber nicht, solange es trocken gelagert wird.',
  ),
  ko.text(
    'pasteurisieren',
    'Das Verfahren ist nach einem französischen Forscher benannt: Dabei wird zum Beispiel Milch kurz auf unter 100 °C erhitzt, um Krankheitserreger abzutöten. Wie heißt es?',
    ['Pasteurisieren', 'Pasteurisierung'],
    'Pasteurisieren',
    'Pasteurisierte Milch wird nur kurz erhitzt, damit Geschmack und Nährwert weitgehend erhalten bleiben.',
    'Dabei wird die Milch zum Beispiel auf etwa 72 °C erhitzt und kurz auf dieser Temperatur gehalten. Danach kühlt man sie rasch ab.',
  ),
  ko.cloze(
    'wasser-entzug',
    'Ergänze das fehlende Wort.',
    'Beim Einsalzen und Zuckern wird den Mikroorganismen ___ entzogen.',
    [['Wasser']],
    'Ohne Wasser können sich Mikroorganismen nicht vermehren.',
    'Salz und Zucker wirken über Osmose auf die Mikroorganismen. Den Keimen fehlt dadurch eine wichtige Lebensbedingung.',
  ),
  ko.sort(
    'einwecken',
    'Du weckst Obst ein. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Das Obst in saubere Gläser füllen',
      'Die Gläser mit Deckel und Gummiring verschließen',
      'Die Gläser im Wasserbad erhitzen',
      'Die Gläser abkühlen lassen, der Deckel zieht sich durch den Unterdruck fest',
    ],
    'Beim Erhitzen sterben die Keime, beim Abkühlen entsteht ein Unterdruck. Der festsitzende Deckel zeigt, dass das Glas dicht ist.',
    'Das Einkochen kombiniert zwei Prinzipien. Hitze tötet die Keime ab, und der dichte Verschluss verhindert eine neue Verkeimung.',
  ),
  ko.classify(
    'abtoeten-hemmen',
    'Tötet das Verfahren Keime ab oder hemmt es nur ihre Vermehrung? Ordne zu.',
    ['Tötet Keime ab', 'Hemmt die Vermehrung'],
    [
      ['Einkochen', 0],
      ['Kühlen', 1],
      ['Pasteurisieren', 0],
      ['Tiefgefrieren', 1],
      ['Sterilisieren', 0],
      ['Trocknen', 1],
    ],
    'Hitzeverfahren töten Keime. Kälte und Wasserentzug hemmen sie, aber die Keime können später wieder wachsen.',
    'Nach dem Auftauen oder Befeuchten können überlebende Keime sich wieder vermehren. Gekühlte oder getrocknete Lebensmittel sind deshalb nicht keimfrei.',
  ),
  ko.match(
    'lebensmittel-verfahren',
    'Mit welchem Verfahren wird das Lebensmittel haltbar gemacht? Ein Verfahren bleibt übrig.',
    ['Rosinen', 'Essiggurken', 'Marmelade', 'Tiefkühlerbsen'],
    ['Trocknen', 'Säuern', 'Zuckern', 'Gefrieren'],
    'Pasteurisieren',
    'Rosinen sind getrocknete Trauben, Essiggurken sind gesäuert, Marmelade enthält viel Zucker, Tiefkühlkost ist gefroren.',
    'Viele traditionelle Verfahren beruhen auf demselben Prinzip. Sie machen es Mikroorganismen unmöglich, sich zu vermehren.',
  ),
)

// ═══ 10 · Antibiotika und Resistenzbildung (Gymnasium Jg. 7/8) ═════════════════════════

const ab = bank('antibiotika-resistenz', 'Wikipedia: Antibiotikum', 'https://de.wikipedia.org/wiki/Antibiotikum')

const ANTIBIOTIKA = gen(
  ab.sort(
    'resistenz-entsteht',
    'Bringe die Schritte der Entstehung einer Antibiotikaresistenz in die richtige Reihenfolge.',
    [
      'In einer Bakterienpopulation gibt es wenige zufällig unempfindliche Bakterien',
      'Ein Antibiotikum tötet die empfindlichen Bakterien ab',
      'Die unempfindlichen Bakterien überleben',
      'Sie vermehren sich ohne Konkurrenz weiter',
      'Die Population besteht nun überwiegend aus resistenten Bakterien',
    ],
    'Das Antibiotikum wirkt wie ein Auslesefaktor. Es beseitigt die empfindlichen Bakterien und lässt die resistenten übrig.',
    'Resistente Bakterien entstehen durch zufällige Mutationen, die schon vor dem Einsatz des Antibiotikums vorhanden sein können. Das Antibiotikum verschafft ihnen erst den Vorteil.',
  ),
  ab.cause(
    'falsche-einnahme',
    'Welche Folge kann das Verhalten haben? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Man setzt das Antibiotikum ab, sobald es besser geht', 'Überlebende Bakterien vermehren sich wieder'],
      ['Man nimmt bei einer Virusgrippe ein Antibiotikum', 'Es hilft nicht, und Resistenzen können gefördert werden'],
      ['Tieren wird Antibiotikum dauerhaft im Futter gegeben', 'Resistente Keime werden im Stall begünstigt'],
    ],
    ['Das Immunsystem wird dadurch sofort dauerhaft gestärkt'],
    'Zu frühes Absetzen lässt widerstandsfähige Bakterien überleben. Unnötiger Einsatz fördert die Auslese resistenter Keime.',
    'Je häufiger Bakterien einem Antibiotikum ausgesetzt sind, desto größer ist der Vorteil für resistente Stämme. Deshalb setzt man Antibiotika nur gezielt ein.',
  ),
  ab.curve('kurve-empfindlich', 'Antibiotika hemmen Bakterien oder töten sie ab. Dazu müssen sie die Zellen erreichen.', {
    question:
      'Eine Bakterienkultur wächst und verdoppelt ihre Zahl alle 2 Stunden. Nach 4 Stunden wird ein Antibiotikum zugegeben, gegen das die Bakterien empfindlich sind. Zeichne die Bakterienzahl über 12 Stunden (Start: 1 Tausend je mL).',
    xAxis: { min: 0, max: 12, step: 2, label: 'Zeit t in Stunden' },
    yAxis: { min: 0, max: 8, step: 1, label: 'Bakterien in Tausend je mL' },
    sample: cdSamplesFromFunction((t) => (t <= 4 ? 2 ** (t / 2) : 4 * Math.exp(-0.9 * (t - 4))), 0, 12, 49),
    features: [
      { type: 'startsAt', y: 1, tol: 0.8 },
      { type: 'maximum', x: 4, tol: 1.5 },
      { type: 'endsAt', y: 0, tol: 1 },
    ],
    solution: 'Anstieg auf 4 Tausend nach 4 Stunden, danach starker Rückgang gegen null.',
    explanation: 'Vor der Zugabe verdoppelt sich die Zahl, danach sterben die empfindlichen Bakterien ab.',
  }),
  ab.curve('kurve-resistent', 'Ob ein Antibiotikum wirkt, hängt vom Erreger ab. Ein Wirkstoff hemmt nur Bakterien, die für ihn empfindlich sind.', {
    question:
      'Eine Bakterienkultur verdoppelt ihre Zahl alle 2 Stunden. Nach 4 Stunden wird ein Antibiotikum zugegeben, gegen das diese Bakterien resistent sind. Zeichne die Bakterienzahl über 12 Stunden (Start: 1 Tausend je mL).',
    xAxis: { min: 0, max: 12, step: 2, label: 'Zeit t in Stunden' },
    yAxis: { min: 0, max: 70, step: 10, label: 'Bakterien in Tausend je mL' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 2 ** (t / 2), 0, 12, 49) },
    features: [
      { type: 'monotonic', dir: 'increasing', from: 0, to: 12 },
      { type: 'passesThrough', x: 4, y: 4, tolX: 1, tolY: 6 },
    ],
    tolerance: { rel: 0.08 },
    solution: 'Die Kurve steigt weiter immer steiler an und erreicht nach 12 Stunden etwa 64 Tausend.',
    explanation: 'Das Antibiotikum beeinflusst resistente Bakterien nicht, ihre Zahl verdoppelt sich weiter alle 2 Stunden.',
  }),
  ab.classify(
    'wirkt-oder-nicht',
    'Wirkt ein Antibiotikum gegen die Erkrankung? Ordne zu.',
    ['Antibiotikum wirkt', 'Antibiotikum wirkt nicht'],
    [
      ['Lungenentzündung durch Pneumokokken (Bakterien)', 0],
      ['Grippe (Viren)', 1],
      ['Bakterielle Mittelohrentzündung', 0],
      ['Erkältung durch Rhinoviren', 1],
      ['Scharlach (Bakterien)', 0],
      ['Windpocken (Viren)', 1],
    ],
    'Antibiotika richten sich gegen Bakterien. Viren besitzen keinen eigenen Stoffwechsel und werden von Antibiotika nicht getroffen.',
    'Viren vermehren sich nur in Wirtszellen. Dafür gibt es eigene Medikamente und Impfungen, aber keine Antibiotika.',
  ),
  ab.multi(
    'massnahmen',
    'Welche Maßnahmen helfen, Antibiotikaresistenzen zu verringern? Wähle alle zutreffenden Maßnahmen.',
    [
      'Antibiotika auf ärztliche Verordnung einnehmen',
      'Die verordnete Menge wie verschrieben einnehmen',
      'Gründliches Händewaschen und Hygiene in Krankenhäusern',
    ],
    [
      'Reste für spätere Erkrankungen aufbewahren',
      'Bei Grippe vorsorglich ein Antibiotikum nehmen',
      'Die Dosis selbst halbieren, um Nebenwirkungen zu vermeiden',
    ],
    'Gezielter und richtiger Einsatz begrenzt die Auslese resistenter Bakterien. Hygiene verhindert Ansteckungen.',
    'Weniger Infektionen bedeuten weniger Antibiotikaverbrauch. Gute Hygiene und Impfungen sind deshalb wichtige Schutzmaßnahmen.',
  ),
  ab.mc(
    'grippe-warum',
    'Warum helfen Antibiotika nicht gegen eine Grippe?',
    'Grippe wird von Viren verursacht, nicht von Bakterien',
    [
      'Grippeerreger sind zu klein für Medikamente',
      'Antibiotika wirken nur im Darm',
      'Grippeerreger bilden im Körper eine Kapsel aus Eiweiß',
    ],
    'Antibiotika stören Strukturen und Stoffwechselvorgänge von Bakterien. Viren besitzen weder diese Strukturen noch einen eigenen Stoffwechsel.',
    'Viele Antibiotika greifen am Aufbau der bakteriellen Zellwand an. Dennoch werden sie bei Erkältungskrankheiten oft zu Unrecht verlangt.',
  ),
  ab.mc(
    'tierhaltung',
    'Warum ist der regelmäßige Einsatz von Antibiotika in der Tierhaltung problematisch?',
    'Resistente Bakterien werden ausgelesen und können auf den Menschen übergehen',
    [
      'Die Tiere verlieren dadurch ihre Abwehrstoffe vollständig',
      'Antibiotika verändern das Erbgut der Nutztiere dauerhaft',
      'Das Fleisch enthält dadurch mehr Krankheitserreger als zuvor',
    ],
    'Wo Antibiotika häufig eingesetzt werden, haben resistente Bakterien einen Vorteil. Über Fleisch, Kontakt oder Gülle können sie zum Menschen gelangen.',
    'Resistenzen kennen keine Grenzen zwischen Tier und Mensch. Deshalb will man Antibiotika in der Tierhaltung nur bei Krankheit einsetzen.',
  ),
  ab.mc(
    'multiresistent',
    'Ein Erreger wird als multiresistent bezeichnet. Was bedeutet das?',
    'Der Erreger ist gegen mehrere Antibiotika unempfindlich',
    [
      'Der Erreger vermehrt sich in mehreren Körperteilen gleichzeitig',
      'Der Erreger wird von mehreren Medikamenten gleichzeitig abgetötet',
      'Der Erreger besteht aus mehreren Zellen',
    ],
    'Multiresistente Keime wie MRSA lassen sich mit vielen Antibiotika nicht mehr behandeln. Ärzte haben dann nur wenige Mittel zur Verfügung.',
    'MRSA ist ein Beispiel für einen solchen Keim, der besonders in Krankenhäusern gefürchtet ist. Hygiene ist dort entscheidend.',
  ),
  ab.value('resistente-zahl', 'Auch in einer Kultur, die nie ein Antibiotikum gesehen hat, kann es einzelne Bakterien mit Resistenz geben. Sie entstehen durch zufällige Mutationen.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [10000000, 100000, 100],
      [1000000000, 100000, 10000],
      [100000000, 1000000, 100],
    ]
    const [n, d, r] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `In einer Bakterienkultur mit ${n.toLocaleString('de-DE')} Bakterien ist in dieser Aufgabe jedes ${d.toLocaleString('de-DE')}. Bakterium resistent. Wie viele resistente Bakterien enthält die Kultur?`,
      value: r,
      solution: `${r.toLocaleString('de-DE')} Bakterien`,
      e: `${n.toLocaleString('de-DE')} : ${d.toLocaleString('de-DE')} = ${r.toLocaleString('de-DE')}.`,
    }
  }),
  ab.value('ueberlebende', 'Auch wenn ein Antibiotikum wirkt, überlebt oft ein kleiner Anteil der Bakterien. Aus dem Prozentsatz der abgetöteten ergibt sich der Anteil, der übrig bleibt.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [100000, 99, 1000],
      [40000, 95, 2000],
      [20000, 90, 2000],
      [500000, 99, 5000],
    ]
    const [n, p, r] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Ein Antibiotikum tötet ${p} % von ${n.toLocaleString('de-DE')} Bakterien ab. Wie viele Bakterien überleben?`,
      value: r,
      solution: `${r.toLocaleString('de-DE')} Bakterien`,
      e: `${100 - p} % von ${n.toLocaleString('de-DE')} sind ${r.toLocaleString('de-DE')}.`,
    }
  }),
  ab.cloze(
    'resistent-luecke',
    'Ergänze das fehlende Wort.',
    'Ein Bakterium, das von einem Antibiotikum nicht mehr abgetötet wird, nennt man ___.',
    [['resistent', 'unempfindlich']],
    'Resistente Bakterien überleben die Behandlung und vermehren sich weiter.',
    'Das ist keine Gewöhnung. Es beruht auf Erbänderungen, die das Bakterium schützen und an die Nachkommen weitergegeben werden.',
  ),
  ab.text(
    'fleming',
    'Welcher schottische Forscher entdeckte 1928 das Penicillin, das erste Antibiotikum?',
    ['Fleming', 'Alexander Fleming'],
    'Alexander Fleming',
    'Fleming bemerkte, dass ein Schimmelpilz auf einer Bakterienkultur Bakterien in seiner Umgebung abtötete.',
    'Der Schimmelpilz der Gattung Penicillium bildet das Penicillin, das Bakterien hemmt. Später wurde es zum ersten Medikament gegen bakterielle Infektionen.',
  ),
  ab.match(
    'begriffe',
    'Ordne die Begriffe ihrer Erklärung zu. Eine Erklärung bleibt übrig.',
    ['Resistenz', 'Selektion', 'Mutation', 'Antibiogramm'],
    [
      'Unempfindlichkeit gegenüber einem Wirkstoff',
      'Auslese: Besser angepasste Lebewesen überleben und pflanzen sich fort',
      'Zufällige Veränderung der Erbinformation',
      'Test, welche Antibiotika gegen einen Erreger wirken',
    ],
    'Impfung mit abgeschwächten Erregern',
    'Eine Mutation kann ein Bakterium unempfindlich machen. Die Selektion durch das Antibiotikum lässt solche Bakterien überleben.',
    'Ärztinnen und Ärzte wählen das passende Mittel gezielt aus. Dazu prüft man im Labor, welche Wirkstoffe gegen den Erreger noch wirken.',
  ),
  ab.classify(
    'foerdert-verringert',
    'Fördert oder verringert das Verhalten die Entstehung von Resistenzen? Ordne zu.',
    ['Fördert Resistenzen', 'Verringert Resistenzen'],
    [
      ['Antibiotika bei Virusinfekten einnehmen', 0],
      ['Gezielte Verordnung nach einem Erregertest', 1],
      ['Die Behandlung vorzeitig abbrechen', 0],
      ['Händehygiene im Krankenhaus', 1],
      ['Dauerhafte Gabe über das Futter zur Vorbeugung', 0],
      ['Impfung gegen bakterielle Infektionskrankheiten', 1],
    ],
    'Unnötiger oder falscher Einsatz verschafft resistenten Bakterien einen Vorteil. Hygiene und Impfen verringern den Bedarf an Antibiotika.',
    'Wer Infektionen vermeidet, braucht weniger Antibiotika. Zugleich bleibt die Wirksamkeit der Mittel länger erhalten.',
  ),
)

// ═══ 11 · Wachstumskurven von Bakterien- und Hefekulturen ═══════════════════════════════

const wk = bank('wachstumskurven-mikroorganismen', 'Wikipedia: Bakterienwachstum', 'https://de.wikipedia.org/wiki/Bakterienwachstum')

const WACHSTUM = gen(
  wk.curve('wachstumskurve-phasen', 'Eine Bakterienkultur in einem geschlossenen Gefäß durchläuft vier Wachstumsphasen. Am Anfang passen sich die Zellen an, später begrenzen Nährstoffmangel und Giftstoffe das Wachstum.', {
    question:
      'Eine Bakterienkultur wird in einem geschlossenen Gefäß mit Nährlösung angelegt. Zeichne den Verlauf der Zellzahl über 24 Stunden mit allen vier Wachstumsphasen. In dieser Aufgabe steigt die Zellzahl in der exponentiellen Phase von etwa 10 auf 80 und sinkt in der Absterbephase wieder auf etwa 20.',
    xAxis: { min: 0, max: 24, step: 4, label: 'Zeit t in Stunden' },
    yAxis: { min: 0, max: 100, step: 20, label: 'Zellzahl (Einheiten)' },
    sample: [
      [0, 10],
      [2, 10],
      [4, 12],
      [6, 22],
      [8, 45],
      [10, 75],
      [12, 80],
      [16, 80],
      [18, 70],
      [21, 42],
      [24, 20],
    ],
    features: [
      { type: 'startsAt', y: 10, tol: 12 },
      { type: 'maximum', x: 14, tol: 4 },
      { type: 'endsAt', y: 20, tol: 22 },
    ],
    solution: 'Flacher Anfang, steiler Anstieg, Plateau um 80, danach Abfall auf etwa 20.',
    explanation: 'Anlaufphase, exponentielle Phase, stationäre Phase und Absterbephase folgen aufeinander.',
  }),
  wk.classify(
    'phasen-merkmale',
    'Zu welcher Wachstumsphase gehört das Merkmal? Ordne zu.',
    ['Anlaufphase', 'Exponentielle Phase', 'Stationäre Phase', 'Absterbephase'],
    [
      ['Die Zellen passen sich an, es teilen sich kaum Zellen', 0],
      ['Die Zellzahl verdoppelt sich in gleichen Zeitabständen', 1],
      ['Es entstehen so viele neue Zellen, wie alte absterben', 2],
      ['Nährstoffe sind aufgebraucht, Giftstoffe häufen sich an, die Zellzahl sinkt', 3],
      ['Die Wachstumsgeschwindigkeit ist am größten', 1],
      ['Die Zellzahl bleibt ungefähr gleich', 2],
    ],
    'In der Anlaufphase stellt sich der Stoffwechsel um. In der exponentiellen Phase wachsen die Zellen am schnellsten, in der stationären bleibt die Zahl konstant.',
    'Die vier Phasen findet man bei Bakterien in einem geschlossenen System. In der freien Natur oder in einem Bioreaktor mit laufender Zufuhr von Nährlösung können die Verläufe anders aussehen.',
  ),
  wk.sort(
    'phasenfolge',
    'Bringe die Wachstumsphasen einer Bakterienkultur in die richtige Reihenfolge.',
    ['Anlaufphase', 'Exponentielle Phase', 'Stationäre Phase', 'Absterbephase'],
    'Nach der Anpassung folgt das schnelle Wachstum. Danach wird die Nahrung knapp und die Kultur stirbt langsam ab.',
    'Die Kurve in einem Diagramm mit Zellzahl und Zeit hat eine charakteristische Form. Sie lässt sich in vier Abschnitte gliedern.',
  ),
  wk.value('verdopplungszeit', 'Die Verdopplungszeit ist die Zeit, in der sich die Zellzahl einmal verdoppelt. Aus dem Faktor, um den die Zahl wächst, ergibt sich die Zahl der Verdopplungen.', (rng) => {
    const sets: Array<[number, number, number, number]> = [
      [1000, 8000, 6, 2],
      [500, 4000, 9, 3],
      [200, 3200, 8, 2],
      [100, 1600, 12, 3],
    ]
    const [a, b, h, v] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `In der exponentiellen Phase wächst eine Kultur von ${a} auf ${b} Zellen in ${h} Stunden. Wie viele Stunden beträgt die Verdopplungszeit?`,
      value: v,
      unit: 'h',
      solution: `${v} Stunden`,
      e: `${b} : ${a} = ${b / a}, das sind ${Math.log2(b / a)} Verdopplungen. ${h} h : ${Math.log2(b / a)} = ${v} h.`,
    }
  }),
  wk.value('zellzahl-nach-n', 'In der exponentiellen Phase verdoppelt sich die Zellzahl in gleichen Zeitabständen. Aus der Dauer und der Verdopplungszeit ergibt sich die Zahl der Verdopplungen.', (rng) => {
    const sets: Array<[number, number, number, number]> = [
      [50, 30, 120, 800],
      [10, 20, 100, 320],
      [100, 60, 240, 1600],
      [20, 30, 90, 160],
    ]
    const [s, t, d, r] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Eine Kultur startet in der exponentiellen Phase mit ${s} Zellen. Die Verdopplungszeit beträgt ${t} Minuten. Wie viele Zellen sind es nach ${d} Minuten?`,
      value: r,
      solution: `${r} Zellen`,
      e: `${d} min : ${t} min = ${d / t} Verdopplungen. ${s} · 2^${d / t} = ${r}.`,
    }
  }),
  wk.value('zuwachs-prozent', 'Eine prozentuale Zunahme gibt an, wie viel Prozent der Ausgangszahl dazugekommen sind. Man teilt die Zunahme durch die Ausgangszahl.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [2000, 2600, 30],
      [800, 1000, 25],
      [500, 650, 30],
      [400, 500, 25],
    ]
    const [a, b, p] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Die Zellzahl einer Hefekultur steigt innerhalb einer Stunde von ${a} auf ${b} je Milliliter. Um wie viel Prozent hat sie zugenommen?`,
      value: p,
      unit: '%',
      solution: `${p} %`,
      e: `Die Zunahme beträgt ${b - a}. ${b - a} : ${a} = ${p} %.`,
    }
  }),
  wk.multi(
    'diagramm-aussagen',
    'Eine Hefekultur wurde in Abständen untersucht.\n\nZeit in h: 0 | 2 | 4 | 6 | 8 | 10 | 12\nZellzahl in Mio. je mL: 1 | 1 | 2 | 4 | 8 | 16 | 16\n\nWelche Aussagen sind richtig? Wähle alle zutreffenden Aussagen.',
    [
      'Zwischen 4 h und 10 h verdoppelt sich die Zellzahl alle 2 Stunden',
      'In den ersten 2 Stunden ändert sich die Zellzahl nicht',
      'Zwischen 10 h und 12 h ändert sich die Zellzahl nicht',
    ],
    [
      'Die Zellzahl verdoppelt sich im gesamten Zeitraum alle 2 Stunden',
      'Nach 12 h sind es doppelt so viele Zellen wie nach 10 h',
      'Die Zellzahl sinkt zwischen 10 h und 12 h',
    ],
    'Die Werte zeigen erst eine Anlaufphase mit gleicher Zellzahl, dann Verdopplungen und am Ende ein Plateau.',
    'Beim Auswerten von Tabellen oder Diagrammen vergleicht man immer die Werte einzelner Zeitabschnitte. Dann erkennt man die Phasen des Wachstums.',
  ),
  wk.cause(
    'einfluss',
    'Wie wirkt sich die Bedingung auf das Wachstum aus? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Optimale Temperatur von 37 °C bei Darmbakterien', 'Die Verdopplungszeit ist kurz'],
      ['Temperatur nahe 5 °C', 'Die Zellen wachsen sehr langsam'],
      ['Die Nährstoffe sind aufgebraucht', 'Die Zellzahl bleibt konstant, die stationäre Phase beginnt'],
      ['Giftige Stoffwechselprodukte häufen sich an', 'Zellen sterben ab'],
    ],
    ['Die Verdopplungszeit verkürzt sich von selbst'],
    'Jede Art hat ein Temperaturoptimum, bei dem sie am schnellsten wächst. Nährstoffmangel und Giftstoffe beenden das Wachstum.',
    'Wachstumsbedingungen wie Temperatur, Nährstoffe und Sauerstoff bestimmen die Kurve. Verändert man sie, verändert sich die Form der Kurve.',
  ),
  wk.mc(
    'plateau-ursache',
    'Warum flacht die Wachstumskurve in einem geschlossenen Gefäß nach einiger Zeit ab?',
    'Nährstoffe werden knapp und Stoffwechselprodukte reichern sich an',
    [
      'Die Zellen verlieren ihre Fähigkeit zur Teilung durch Alterung',
      'Die Temperatur im Gefäß sinkt von selbst auf null',
      'Die Zellen haben alle Erbinformation verbraucht',
    ],
    'In einem geschlossenen Gefäß werden Nährstoffe nicht ersetzt. Zugleich sammeln sich Stoffe an, die das Wachstum hemmen.',
    'Das Wachstum wird durch die Umwelt begrenzt. Man nennt das Kapazitätsgrenze: Mehr Individuen kann das Gefäß nicht ernähren.',
  ),
  wk.mc(
    'vergleich-verdopplung',
    'Bakterien verdoppeln sich in dieser Aufgabe alle 20 Minuten, Hefezellen alle 120 Minuten. Beide Kulturen starten mit 1000 Zellen. Welche Aussage nach 2 Stunden ist richtig?',
    'Die Bakterienkultur hat mehr Zellen als die Hefekultur',
    [
      'Beide Kulturen haben gleich viele Zellen',
      'Die Hefekultur hat mehr Zellen als die Bakterienkultur',
      'Die Hefekultur hat sich schon viermal verdoppelt',
    ],
    'Nach 2 Stunden haben die Bakterien sich 6-mal verdoppelt, die Hefe nur einmal. Es sind 64 000 gegenüber 2000 Zellen.',
    'Bakterien vermehren sich unter günstigen Bedingungen meist schneller als Hefen. Das erklärt, warum Lebensmittel rasch verderben können.',
  ),
  wk.text(
    'verdopplungszeit-name',
    'Wie nennt man die Zeit, in der sich die Zellzahl einer Kultur einmal verdoppelt?',
    ['Verdopplungszeit', 'Generationszeit'],
    'Verdopplungszeit (Generationszeit)',
    'Die Verdopplungszeit hängt von der Art, der Temperatur und dem Nährstoffangebot ab.',
    'Bei günstigen Bedingungen liegt sie bei Darmbakterien in der Größenordnung von 20 Minuten. Bei ungünstigen Bedingungen ist sie viel länger.',
  ),
  wk.cloze(
    'exponentiell-luecke',
    'Ergänze das fehlende Wort.',
    'In der ___ Phase vermehren sich die Zellen am schnellsten, und die Zellzahl nimmt in gleichen Zeitabständen um denselben Faktor zu.',
    [['exponentiellen', 'logarithmischen']],
    'In dieser Phase steigt die Kurve besonders steil an.',
    'Hier nimmt die Zahl der Zellen immer schneller zu. Je mehr Zellen da sind, desto mehr Zellen kommen in der nächsten Zeiteinheit dazu.',
  ),
  wk.curve('temperatur-optimum', 'Jede Bakterienart wächst nur in einem bestimmten Temperaturbereich. Es gibt eine Temperatur, bei der sie am schnellsten wächst.', {
    question:
      'Für ein Darmbakterium gilt in dieser Aufgabe: Unter 8 °C und über 48 °C wächst es nicht, bei 37 °C wächst es am schnellsten. Zeichne die Wachstumsgeschwindigkeit in Abhängigkeit von der Temperatur.',
    xAxis: { min: 0, max: 60, step: 10, label: 'Temperatur in °C' },
    yAxis: { min: 0, max: 100, step: 20, label: 'Wachstum in % des Maximums' },
    sample: [
      [0, 0],
      [8, 0],
      [20, 40],
      [30, 80],
      [37, 100],
      [42, 70],
      [48, 0],
      [60, 0],
    ],
    features: [
      { type: 'maximum', x: 37, tol: 5 },
      { type: 'startsAt', y: 0, tol: 15 },
      { type: 'endsAt', y: 0, tol: 15 },
    ],
    solution: 'Eine Kurve mit einem Maximum bei etwa 37 °C und Wachstum null unter 8 °C und über 48 °C.',
    explanation: 'Bei steigender Temperatur wächst die Kultur zunächst schneller, über dem Optimum fällt das Wachstum wegen Hitzeschäden schnell ab.',
  }),
  wk.classify(
    'foerdert-hemmt',
    'Fördert oder hemmt die Bedingung das Wachstum einer Bakterienkultur? Ordne zu.',
    ['Fördert das Wachstum', 'Hemmt das Wachstum'],
    [
      ['Temperatur im optimalen Bereich', 0],
      ['Reichlich Nährstoffe', 0],
      ['Angesammelte Giftstoffe', 1],
      ['Starke Abkühlung', 1],
      ['Zusatz eines Antibiotikums', 1],
      ['Ausreichend Sauerstoff bei Luft liebenden Bakterien', 0],
    ],
    'Optimale Temperatur, Nährstoffe und Sauerstoff fördern das Wachstum. Kälte, Giftstoffe und Antibiotika hemmen es.',
    'Nicht alle Bakterien brauchen Sauerstoff. Es gibt auch Arten, die ohne Sauerstoff wachsen oder ihn sogar meiden.',
  ),
  wk.sort(
    'versuchsablauf',
    'Du untersuchst das Wachstum einer Hefekultur. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Nährlösung mit wenigen Hefezellen ansetzen',
      'In gleichen Zeitabständen Proben entnehmen',
      'Die Zellen in den Proben zählen',
      'Die Werte in ein Diagramm eintragen',
      'Die Kurve deuten und Phasen erkennen',
    ],
    'Regelmäßige Proben zeigen den zeitlichen Verlauf. Erst die Auswertung im Diagramm macht Phasen sichtbar.',
    'Zum Zählen von Zellen verwendet man eine Zählkammer unter dem Mikroskop. Die Zahl je Volumen rechnet man auf die gesamte Kultur um.',
  ),
)

// ═══ 12 · Krebs: Zellteilung als Grundlage, Umwelt, Prädisposition (Gym Jg. 10) ══════════

const kr = bank('krebs-zellteilungsstoerung', 'Wikipedia: Krebs (Medizin)', 'https://de.wikipedia.org/wiki/Krebs_(Medizin)')

const KREBS = gen(
  kr.sort(
    'tumorentstehung',
    'Bringe die Stationen der Entstehung eines bösartigen Tumors in die richtige Reihenfolge.',
    [
      'Ein Gen für die Steuerung der Zellteilung wird durch eine Mutation verändert',
      'Die Zelle teilt sich unkontrolliert weiter',
      'Es entsteht eine Zellwucherung (Tumor)',
      'Einzelne Zellen dringen in Nachbargewebe ein und gelangen über Blut oder Lymphe in andere Organe',
      'In anderen Organen bilden sich Tochtergeschwülste (Metastasen)',
    ],
    'Die Mutation hebt die Kontrolle der Zellteilung auf. Aus einer Zelle wird ein Tumor, der bei bösartigen Formen Metastasen bildet.',
    'Normalerweise teilen sich Zellen nur, wenn der Körper neue Zellen braucht. Krebszellen ignorieren diese Signale und wachsen weiter.',
  ),
  kr.cause(
    'risikofaktor-krebs',
    'Welche Krebsart wird durch den Faktor begünstigt? Ordne zu. Eine Krebsart bleibt übrig.',
    [
      ['Starke UV-Strahlung der Sonne', 'Hautkrebs'],
      ['Rauchen', 'Lungenkrebs'],
      ['Dauerhafte Infektion mit bestimmten HP-Viren', 'Gebärmutterhalskrebs'],
    ],
    ['Brüche des Schienbeins'],
    'UV-Licht schädigt das Erbgut der Hautzellen. Teer im Tabakrauch verändert Lungenzellen, bestimmte HP-Viren lösen Veränderungen am Gebärmutterhals aus.',
    'Stoffe und Strahlen, die das Erbgut verändern, nennt man Mutagene. Je häufiger und länger eine Zelle ihnen ausgesetzt ist, desto größer ist das Risiko.',
  ),
  kr.classify(
    'risiko-schutz',
    'Erhöht der Faktor das Krebsrisiko oder schützt er davor? Ordne zu.',
    ['Erhöht das Risiko', 'Schützt'],
    [
      ['Rauchen', 0],
      ['Sonnenschutz mit hohem Lichtschutzfaktor', 1],
      ['Wiederholte Sonnenbrände', 0],
      ['Viel Gemüse, Obst und Vollkornprodukte', 1],
      ['Regelmäßige Bewegung', 1],
      ['Hoher Alkoholkonsum', 0],
      ['HPV-Impfung', 1],
      ['Starkes Übergewicht', 0],
    ],
    'Rauchen, Sonnenbrände, Alkohol und Übergewicht erhöhen das Krebsrisiko. Sonnenschutz, gesunde Ernährung, Bewegung und HPV-Impfung senken es.',
    'Ein Teil der Krebsfälle hängt mit Lebensweise und Umwelt zusammen. Diese Faktoren kann man selbst beeinflussen.',
  ),
  kr.value('risikovergleich', 'Risiken vergleicht man über das Verhältnis der Erkrankungshäufigkeiten. Man teilt den Anteil der Erkrankten in einer Gruppe durch den Anteil in der anderen Gruppe.', (rng) => {
    const sets: Array<[number, number, number, number]> = [
      [1000, 30, 3, 10],
      [500, 20, 2, 10],
      [1000, 50, 10, 5],
      [800, 48, 12, 4],
    ]
    const [n, r, nr, f] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Von ${n} Raucherinnen und Rauchern erkranken in einer Studie ${r} an Lungenkrebs, von ${n} Nichtrauchenden ${nr}. Um das Wievielfache ist das Risiko der Rauchenden höher?`,
      value: f,
      unit: '-fach',
      solution: `${f}-fach`,
      e: `${r} : ${nr} = ${f}. Das Risiko der Rauchenden ist ${f}-mal so hoch.`,
    }
  }),
  kr.value('befund-prozent', 'Ein Anteil in Prozent gibt an, wie viele von hundert es sind. Man teilt den Teil durch das Ganze und multipliziert mit 100.', (rng) => {
    const sets: Array<[number, number, number]> = [
      [250, 10, 4],
      [400, 20, 5],
      [500, 15, 3],
      [200, 14, 7],
    ]
    const [n, a, p] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Bei einer Vorsorgeuntersuchung nehmen ${n} Personen teil, bei ${a} gibt es einen auffälligen Befund. Wie viel Prozent der Untersuchten sind das?`,
      value: p,
      unit: '%',
      solution: `${p} %`,
      e: `${a} : ${n} = ${p} %.`,
    }
  }),
  kr.curve('inzidenz-alter', 'Das Risiko, an Krebs zu erkranken, hängt vom Alter ab. In höherem Alter erkranken pro Jahr mehr Menschen.', {
    question:
      'Zeichne die Zahl der jährlichen Krebsneuerkrankungen pro 100 000 Personen in Abhängigkeit vom Alter. In dieser Aufgabe gilt: mit 40 Jahren etwa 250, mit 60 Jahren etwa 850, mit 80 Jahren etwa 2050.',
    xAxis: { min: 0, max: 90, step: 10, label: 'Alter in Jahren' },
    yAxis: { min: 0, max: 3000, step: 500, label: 'Fälle je 100 000 Personen' },
    target: { type: 'samples', points: cdSamplesFromFunction((x) => 0.004 * x ** 3, 0, 90, 46) },
    features: [
      { type: 'monotonic', dir: 'increasing', from: 10, to: 90 },
      { type: 'passesThrough', x: 60, y: 850, tolX: 4, tolY: 300 },
    ],
    tolerance: { abs: 250 },
    solution: 'Die Kurve bleibt bis etwa 30 Jahre sehr niedrig und steigt danach immer steiler an.',
    explanation: 'Im Lauf des Lebens sammeln sich Mutationen in den Zellen an. Deshalb steigt das Risiko mit dem Alter.',
  }),
  kr.multi(
    'boesartig',
    'Welche Eigenschaften hat ein bösartiger Tumor? Wähle alle zutreffenden Eigenschaften.',
    [
      'Er wächst in umliegendes Gewebe ein',
      'Er kann Tochtergeschwülste in anderen Organen bilden',
      'Seine Zellen teilen sich unkontrolliert',
    ],
    [
      'Er bleibt scharf abgegrenzt und verdrängt das Gewebe nur',
      'Er kann niemals Metastasen bilden',
      'Er entsteht ausschließlich durch Viren',
    ],
    'Bösartige Tumoren zerstören das umliegende Gewebe und streuen. Gutartige Tumoren bleiben abgegrenzt und bilden keine Metastasen.',
    'Auch ein gutartiger Tumor kann gefährlich werden, wenn er wichtige Organe verdrängt. Er wird meist operativ entfernt.',
  ),
  kr.match(
    'begriffe',
    'Ordne die Begriffe ihrer Erklärung zu. Eine Erklärung bleibt übrig.',
    ['Tumor', 'Metastase', 'Mutagen', 'Prädisposition'],
    [
      'Gewebewucherung durch übermäßige Zellteilung',
      'Tochtergeschwulst in einem anderen Organ',
      'Faktor, der das Erbgut verändern kann',
      'Erbliche Veranlagung mit erhöhtem Erkrankungsrisiko',
    ],
    'Heilung ohne medizinische Behandlung',
    'Ein Tumor ist eine Wucherung, die bösartig oder gutartig sein kann. Metastasen sind Absiedlungen eines bösartigen Tumors.',
    'Eine solche Veranlagung bedeutet nicht, dass jemand sicher erkrankt. Sie erhöht aber das Risiko.',
  ),
  kr.mc(
    'brca',
    'Eine Frau trägt eine Mutation im BRCA1-Gen und hat deshalb ein erhöhtes Brustkrebsrisiko. Was bedeutet das?',
    'Ihr Risiko ist erhöht, aber eine Erkrankung ist nicht sicher',
    [
      'Sie erkrankt mit Sicherheit an Krebs',
      'Ihre Kinder besitzen mit Sicherheit dieselbe Mutation',
      'Ihr Risiko ist dadurch geringer als bei anderen Frauen',
    ],
    'Eine erbliche Prädisposition erhöht die Wahrscheinlichkeit zu erkranken. Ob es dazu kommt, hängt auch von weiteren Faktoren ab.',
    'Ein Kind erbt die Mutation mit einer Wahrscheinlichkeit von 50 Prozent. Betroffene können durch Früherkennung ihr Risiko besser im Blick behalten.',
  ),
  kr.mc(
    'frueherkennung',
    'Warum verbessert Früherkennung die Heilungschancen bei Krebs?',
    'Ein kleiner Tumor ohne Metastasen lässt sich leichter vollständig behandeln',
    [
      'Frühe Tumoren verschwinden von selbst, wenn man sie untersucht',
      'Früh erkannte Tumoren sind immer gutartig',
      'Durch die Untersuchung wird die Mutation rückgängig gemacht',
    ],
    'Je früher ein Tumor entdeckt wird, desto geringer ist die Gefahr, dass sich Tochtergeschwülste gebildet haben. Dann sind Operation oder Bestrahlung wirksamer.',
    'Vorsorgeuntersuchungen wie das Hautkrebs-Screening oder die Darmspiegelung suchen gezielt nach Frühformen. Sie werden von den Krankenkassen für bestimmte Altersgruppen angeboten.',
  ),
  kr.mc(
    'alter-haeufig',
    'Warum treten viele Krebsarten im höheren Alter häufiger auf?',
    'Im Laufe des Lebens sammeln sich Mutationen in den Zellen an',
    [
      'Ältere Zellen teilen sich schneller als junge Zellen',
      'Im Alter entstehen neue Gene, die Krebs auslösen',
      'Das Erbgut wird mit den Jahren größer',
    ],
    'Krebs entsteht meist erst, wenn mehrere Veränderungen in einer Zelle zusammenkommen. Dazu braucht es Zeit.',
    'Krebs entsteht meist nicht durch eine einzige Veränderung, sondern erst durch mehrere Veränderungen in derselben Zelle. Dafür braucht es Zeit.',
  ),
  kr.value('tumorzellen-verdopplung', 'Wenn sich alle Zellen eines Tumors regelmäßig teilen, verdoppelt sich ihre Zahl in jedem Teilungsschritt. Aus der Zeit und der Verdopplungszeit ergibt sich die Zahl der Schritte.', (rng) => {
    const t = [[2, 8], [2, 10], [3, 9], [3, 12], [4, 12]][Math.floor(rng() * 5)]!
    const n = t[1]! / t[0]!
    return {
      q: `Ein Tumor besteht zu Beginn aus einer einzigen Zelle. In dieser Aufgabe verdoppelt sich seine Zellzahl alle ${t[0]} Tage. Wie viele Zellen hat der Tumor nach ${t[1]} Tagen?`,
      value: 2 ** n,
      solution: `${2 ** n} Zellen`,
      e: `${t[1]} : ${t[0]} = ${n} Verdopplungen, also 2^${n} = ${2 ** n} Zellen.`,
    }
  }),
  kr.value('heilungsanteil', 'Ein Anteil in Prozent gibt an, wie viele von hundert es sind. Man teilt die Zahl der erfolgreich behandelten Fälle durch die Zahl aller Fälle.', (rng) => {
    const t = [[200, 150], [250, 200], [400, 300], [500, 350]][Math.floor(rng() * 4)]!
    const p = (t[1]! / t[0]!) * 100
    return {
      q: `Eine Krebsart wird früh erkannt. Von ${t[0]} behandelten Personen gelten in einer Studie ${t[1]} nach fünf Jahren als geheilt. Wie viel Prozent sind das?`,
      value: p,
      unit: '%',
      solution: `${p} %`,
      e: `${t[1]} : ${t[0]} = ${p / 100}, das sind ${p} %.`,
    }
  }),
  kr.sort(
    'frueherkennung-ablauf',
    'Eine Frau bemerkt einen Knoten in der Brust. Bringe die Schritte bis zur Behandlung in eine sinnvolle Reihenfolge.',
    [
      'Der Knoten wird ertastet und untersucht',
      'Eine Gewebeprobe wird entnommen',
      'Die Probe wird unter dem Mikroskop untersucht',
      'Die Ärztin stellt fest, ob die Zellen bösartig sind',
      'Die Behandlung wird geplant',
    ],
    'Erst die Gewebeprobe gibt Sicherheit über die Art des Tumors. Danach richtet sich die Behandlung.',
    'Ein Knoten ist nicht automatisch Krebs, viele sind gutartig. Deshalb ist eine genaue Untersuchung wichtig.',
  ),
  kr.text(
    'metastasen',
    'Wie nennt man Tochtergeschwülste, die sich in anderen Organen bilden, wenn Zellen eines Tumors dorthin gelangen?',
    ['Metastasen', 'Metastase'],
    'Metastasen',
    'Metastasen entstehen, wenn Tumorzellen über Blut oder Lymphe wandern.',
    'Sie machen eine Krebserkrankung gefährlicher, weil sie mehrere Organe betreffen. Deshalb ist eine frühe Behandlung wichtig.',
  ),
  kr.cloze(
    'unkontrolliert',
    'Ergänze das fehlende Wort.',
    'Bei Krebs teilen sich Zellen ___ und bilden einen Tumor.',
    [['unkontrolliert', 'ungehemmt']],
    'Normale Zellen teilen sich nur, wenn der Körper neue Zellen braucht.',
    'Die Kontrolle der Zellteilung ist in bestimmten Genen festgelegt. Sind sie verändert, gerät die Kontrolle außer Kraft.',
  ),
  kr.classify(
    'gut-boes',
    'Gutartiger oder bösartiger Tumor? Ordne die Eigenschaft zu.',
    ['Gutartiger Tumor', 'Bösartiger Tumor'],
    [
      ['Wächst langsam und verdrängt das Nachbargewebe', 0],
      ['Dringt in das Nachbargewebe ein', 1],
      ['Bildet Metastasen', 1],
      ['Ist von einer Bindegewebskapsel umgeben', 0],
      ['Bildet keine Tochtergeschwülste', 0],
    ],
    'Gutartige Tumoren bleiben abgegrenzt. Bösartige wachsen in das Gewebe ein und streuen.',
    'Die Unterscheidung wird nach einer Gewebeprobe unter dem Mikroskop getroffen. Von ihr hängt die Behandlung ab.',
  ),
)

// ═══ 13 · Mutationen und Modifikationen (OS HS/RS Kl. 9, Sek RS Kl. 10) ═══════════════════

const mm = bank('mutation-modifikation-os', 'Wikipedia: Modifikation (Biologie)', 'https://de.wikipedia.org/wiki/Modifikation_(Biologie)')

const MUTATION_MODIFIKATION = gen(
  mm.classify(
    'beispiele',
    'Mutation oder Modifikation? Ordne jedes Beispiel zu.',
    ['Mutation', 'Modifikation'],
    [
      ['Löwenzahn aus dem Gebirge bleibt klein und gedrungen', 1],
      ['Eine Maus mit abweichender Fellfarbe entsteht, die Farbe wird an die Jungen vererbt', 0],
      ['Starke Sonne bräunt die Haut', 1],
      ['Durch Muskeltraining werden die Oberarme dicker', 1],
      ['Nach Bestrahlung entsteht eine Pflanze mit neuen Blüten, die über Samen weitergegeben werden', 0],
    ],
    'Eine Mutation verändert das Erbgut und kann vererbt werden. Eine Modifikation wird durch die Umwelt ausgelöst und ist nicht erblich.',
    'Mutationen sind zufällige Veränderungen der Erbinformation. Modifikationen zeigen, wie der Körper auf Umweltbedingungen reagiert, ohne das Erbgut zu ändern.',
  ),
  mm.classify(
    'erblich',
    'Ist die Veränderung erblich oder nicht erblich? Ordne zu.',
    ['Erblich', 'Nicht erblich'],
    [
      ['Mutation in einer Keimzelle', 0],
      ['Sonnenbräune der Haut', 1],
      ['Kräftige Muskeln durch Training', 1],
      ['Veränderte Chromosomenzahl in einer Eizelle', 0],
      ['Dunkle Ohren beim Himalaya-Kaninchen durch Kälte', 1],
    ],
    'Erblich sind nur Veränderungen des Erbguts in Keimzellen. Reaktionen auf die Umwelt betreffen nur den einzelnen Körper.',
    'Das Training eines Menschen wird nicht an seine Kinder weitergegeben. Veränderungen in Körperzellen vererben sich nur, wenn Keimzellen betroffen sind.',
  ),
  mm.cause(
    'faktor-veraenderung',
    'Welche Veränderung bewirkt der Umweltfaktor? Ordne zu. Eine Veränderung bleibt übrig.',
    [
      ['Kälte an Ohren und Pfoten des Himalaya-Kaninchens', 'Dort wächst dunkles Fell nach'],
      ['Wärme an einer Stelle im Fell des Himalaya-Kaninchens', 'Dort wächst weißes Fell nach'],
      ['Löwenzahn wächst im Hochgebirge', 'Er bleibt klein und gedrungen'],
    ],
    ['Das Erbgut der Pflanze wird dauerhaft verändert'],
    'Beim Himalaya-Kaninchen wird der dunkle Farbstoff nur bei niedrigen Temperaturen gebildet. Die Wuchsform des Löwenzahns hängt von den Bedingungen am Standort ab.',
    'Solche Veränderungen sind Modifikationen. Die Gene sind unverändert, nur ihre Auswirkung ist von der Umwelt abhängig.',
  ),
  mm.curve('loewenzahn-hoehe', 'Genetisch gleiche Löwenzahnpflanzen werden in verschiedenen Höhenlagen gezogen. Je höher der Standort, desto kleiner werden sie.', {
    question:
      'Stecklinge einer Löwenzahnpflanze wurden in unterschiedlichen Höhenlagen gezogen. In dieser Aufgabe gilt: bei 500 m Höhe etwa 30 cm, bei 2000 m Höhe etwa 11 cm Wuchshöhe. Zeichne die Wuchshöhe in Abhängigkeit von der Höhenlage.',
    xAxis: { min: 0, max: 2500, step: 500, label: 'Höhenlage in m' },
    yAxis: { min: 0, max: 40, step: 10, label: 'Wuchshöhe in cm' },
    target: { type: 'samples', points: cdSamplesFromFunction((x) => 36 - 0.0125 * x, 0, 2500, 26) },
    features: [
      { type: 'monotonic', dir: 'decreasing', from: 0, to: 2500 },
      { type: 'passesThrough', x: 500, y: 30, tolX: 250, tolY: 5 },
    ],
    tolerance: { abs: 4 },
    solution: 'Eine fallende Kurve von etwa 36 cm bei 0 m auf etwa 5 cm bei 2500 m.',
    explanation: 'Mit zunehmender Höhe werden die genetisch gleichen Pflanzen kleiner. Die Umwelt bestimmt die Ausprägung innerhalb der Reaktionsnorm.',
  }),
  mm.value('mittelwert', 'Messwerte schwanken von Pflanze zu Pflanze. Der Mittelwert einer Messreihe ist die Summe aller Messwerte geteilt durch ihre Anzahl.', (rng) => {
    const sets: number[][] = [
      [8, 10, 9, 11, 12, 10],
      [14, 16, 15, 17, 18, 16],
      [20, 24, 22, 26],
      [30, 28, 32, 34, 31],
    ]
    const s = sets[Math.floor(rng() * sets.length)]!
    const avg = s.reduce((a, b) => a + b, 0) / s.length
    return {
      q: `Stecklinge einer Löwenzahnpflanze erreichen im Gebirge folgende Wuchshöhen (in cm): ${s.join('; ')}. Wie groß ist der Mittelwert?`,
      value: avg,
      kind: 'decimal',
      unit: 'cm',
      solution: `${String(avg).replace('.', ',')} cm`,
      e: `Summe ${s.reduce((a, b) => a + b, 0)} cm, geteilt durch ${s.length} Messwerte: ${String(avg).replace('.', ',')} cm.`,
    }
  }),
  mm.value('spannweite', 'Die Spannweite einer Messreihe ist der Unterschied zwischen dem größten und dem kleinsten Wert. Sie zeigt, wie groß die Schwankung ist.', (rng) => {
    const sets: Array<[number, number]> = [
      [8, 15],
      [12, 19],
      [20, 27],
    ]
    const [lo, hi] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Bei genetisch gleichen Bohnenpflanzen wurden unter verschiedenen Bedingungen Wuchshöhen gemessen. Die kleinste Pflanze war ${lo} cm hoch, die größte ${hi} cm. Wie groß ist die Spannweite?`,
      value: hi - lo,
      unit: 'cm',
      solution: `${hi - lo} cm`,
      e: `${hi} cm − ${lo} cm = ${hi - lo} cm.`,
    }
  }),
  mm.match(
    'begriffe',
    'Ordne die Begriffe ihrer Erklärung zu. Eine Erklärung bleibt übrig.',
    ['Mutation', 'Modifikation', 'Mutagen', 'Reaktionsnorm'],
    [
      'Veränderung des Erbguts',
      'Umweltbedingte Veränderung ohne Änderung des Erbguts',
      'Faktor, der Mutationen auslösen kann',
      'Spielraum, in dem sich ein Merkmal je nach Umwelt ausprägen kann',
    ],
    'Verschmelzung von Eizelle und Spermium',
    'Die Reaktionsnorm ist genetisch festgelegt. Innerhalb dieses Rahmens bestimmt die Umwelt, wie ein Merkmal ausgeprägt wird.',
    'Dieser Spielraum ist erblich festgelegt. Die Umwelt entscheidet, welche Ausprägung innerhalb davon auftritt.',
  ),
  mm.multi(
    'mutagene',
    'Welche Faktoren können Mutationen auslösen? Wähle alle zutreffenden Faktoren.',
    ['UV-Strahlung', 'Röntgenstrahlung', 'Bestimmte Chemikalien im Tabakrauch'],
    ['Sichtbares Licht einer Lampe', 'Regenwasser im Boden', 'Lärm von Baumaschinen'],
    'UV- und Röntgenstrahlen sowie manche Chemikalien können das Erbgut verändern. Man nennt solche Faktoren Mutagene.',
    'Mutagene schädigen die Erbsubstanz. Deshalb schützt man sich vor starker UV-Strahlung und meidet unnötige Röntgenaufnahmen.',
  ),
  mm.mc(
    'stecklinge',
    'Zwei genetisch gleiche Pflanzen (Stecklinge) wachsen im Tal und im Gebirge unterschiedlich hoch. Was zeigt das?',
    'Die Umwelt beeinflusst die Ausprägung des Merkmals (Modifikation)',
    [
      'Eine Mutation hat das Erbgut einer der Pflanzen verändert',
      'Die Pflanzen besitzen unterschiedliche Gene für die Wuchshöhe',
      'Die Wuchshöhe wird nur vom Erbgut bestimmt',
    ],
    'Weil die Gene gleich sind, muss der Unterschied durch die Umwelt entstehen. Das nennt man Modifikation.',
    'Solche Versuche mit Stecklingen zeigen, wie viel Einfluss die Umwelt hat. Die Pflanzen sind Klone und besitzen identisches Erbgut.',
  ),
  mm.mc(
    'keimzellen-vererbung',
    'Wann kann eine Mutation an die Nachkommen weitergegeben werden?',
    'Wenn sie in einer Keimzelle auftritt',
    [
      'Wenn sie in einer Hautzelle auftritt',
      'Wenn sie nur durch Training entsteht',
      'Wenn sie nur durch die Umwelt verursacht wird',
    ],
    'Nur Keimzellen, also Eizellen und Spermien, geben Erbinformation an Kinder weiter.',
    'Mutationen in Körperzellen betreffen nur den eigenen Körper. Sie können aber zu Erkrankungen wie Krebs beitragen.',
  ),
  mm.sort(
    'himalaya-versuch',
    'Beim Himalaya-Kaninchen kann man den Einfluss der Temperatur zeigen. Bringe die Schritte des Versuchs in die richtige Reihenfolge.',
    [
      'Ein Stück Rückenfell wird rasiert',
      'Die Stelle wird dauerhaft mit einem Kühlbeutel gekühlt',
      'Nachwachsendes Fell ist dunkel',
      'Nach Ende der Kühlung wächst wieder weißes Fell nach',
    ],
    'Das Fell wird dunkel, solange die Stelle kalt gehalten wird. Bei normaler Körperwärme bleibt es wieder weiß.',
    'Das Enzym für den dunklen Farbstoff arbeitet nur bei niedrigen Temperaturen. An Ohren, Pfoten, Schwanz und Schnauze ist der Körper kühler, deshalb sind sie dunkel.',
  ),
  mm.text(
    'modifikation-name',
    'Wie nennt man nicht erbliche Veränderungen des Aussehens, die durch Umwelteinflüsse entstehen?',
    ['Modifikation', 'Modifikationen'],
    'Modifikation',
    'Modifikationen betreffen nur den einzelnen Organismus.',
    'Typische Beispiele sind Sonnenbräune und die Wuchshöhe von Pflanzen am Standort. Das Erbgut bleibt dabei unverändert.',
  ),
  mm.cloze(
    'mutation-luecke',
    'Ergänze das fehlende Wort.',
    'Eine Veränderung des Erbguts nennt man ___. Sie kann an Nachkommen vererbt werden, wenn sie in Keimzellen auftritt.',
    [['Mutation']],
    'Mutationen sind zufällig und entstehen auch ohne äußeren Einfluss.',
    'Solche Veränderungen sind zufällig und entstehen auch ohne äußeren Einfluss. Strahlung erhöht ihre Häufigkeit.',
  ),
  mm.mc(
    'vielfalt',
    'Warum sind Mutationen wichtig für die Vielfalt der Lebewesen?',
    'Sie schaffen neue Erbanlagen und damit neue Merkmale',
    [
      'Sie verhindern, dass sich Arten verändern',
      'Sie löschen alle Unterschiede zwischen den Lebewesen',
      'Sie verwandeln erworbene Eigenschaften in Erbanlagen',
    ],
    'Neue Erbanlagen sind das Rohmaterial für die Veränderung von Arten. Ob sie sich durchsetzen, entscheidet die Umwelt.',
    'Lebewesen müssen sich an veränderte Umweltbedingungen anpassen können. Dazu braucht eine Population Unterschiede zwischen den Einzelnen.',
  ),
  mm.classify(
    'aussagen',
    'Gehört die Aussage zur Mutation oder zur Modifikation? Ordne zu.',
    ['Mutation', 'Modifikation'],
    [
      ['Die Ursache liegt im Erbgut', 0],
      ['Die Ursache sind Umweltbedingungen', 1],
      ['Sie wird an die Nachkommen vererbt', 0],
      ['Sie verschwindet, wenn sich die Umwelt ändert', 1],
      ['Sie tritt zufällig und ungerichtet auf', 0],
      ['Sie bewegt sich innerhalb der Reaktionsnorm', 1],
    ],
    'Mutationen verändern das Erbgut zufällig. Modifikationen sind eine Antwort auf die Umwelt und gehen mit ihr wieder zurück.',
    'Oft sehen beide Veränderungen von außen gleich aus. Ob eine Mutation oder eine Modifikation vorliegt, zeigt erst die Vererbung.',
  ),
)

// ═══ 14 · Software bei genetischen Themen (OS Kl. 9, Wahlbereich) ═══════════════════════

const s9 = bank('software-genetik-k9', 'Wikipedia: Mendelsche Regeln', 'https://de.wikipedia.org/wiki/Mendelsche_Regeln')

const SOFTWARE_K9 = gen(
  s9.punnett('schema-gg-gg', 'Bei der Kreuzung zweier heterozygoter Pflanzen bilden beide zwei Sorten von Keimzellen. Jede Eizelle kann sich mit jeder Pollenzelle verbinden.', {
    question:
      'Eine Kreuzungssimulation soll zwei Erbsenpflanzen mit gelben Samen kreuzen (Gg). G steht für gelb, g für grün. Erstelle das Kreuzungsschema, das die Software berechnen würde.',
    parent1: 'Gg',
    parent2: 'Gg',
    solution: 'GG, Gg, Gg, gg',
    explanation: 'Beide Eltern bilden G- und g-Keimzellen. Die vier Kombinationen sind GG, Gg, gG und gg.',
  }),
  s9.punnett('schema-gg-gleich', 'Ein Elternteil, das für ein Merkmal reinerbig ist, bildet nur eine Sorte von Keimzellen. Der andere Elternteil kann zwei Sorten bilden.', {
    question:
      'Die Software kreuzt eine gelbe Erbsenpflanze mit dem Genotyp Gg mit einer grünen Pflanze (gg). Ergänze die Genotypen der Nachkommen im Schema.',
    parent1: 'Gg',
    parent2: 'gg',
    mode: 'grid',
    solution: 'Gg, Gg, gg, gg',
    explanation: 'Die gelbe Pflanze bildet G und g, die grüne nur g. So entstehen Gg und gg im Verhältnis 1 : 1.',
  }),
  s9.punnett('keimzellen-gg', 'Reinerbige Pflanzen (GG oder gg) bilden nur eine Sorte Keimzellen. Mischerbige (Gg) bilden zwei Sorten.', {
    question: 'Eine Software soll die Keimzellen zweier Eltern berechnen: Ein Elternteil ist Gg, der andere gg. Trage die Keimzellen beider Eltern ein.',
    parent1: 'Gg',
    parent2: 'gg',
    mode: 'gametes',
    solution: 'Elter 1: G und g; Elter 2: g und g',
    explanation: 'Der mischerbige Elternteil bildet G- und g-Keimzellen, der reinerbige nur g-Keimzellen.',
  }),
  s9.value('erwartung-zahl', 'Die Mendelschen Regeln liefern erwartete Verhältnisse. Aus dem Verhältnis und der Zahl der Nachkommen lässt sich eine erwartete Zahl berechnen.', (rng) => {
    const variants = [
      { n: 8, text: 'gelbe', cross: 'Gg × Gg', frac: 3 / 4 },
      { n: 12, text: 'gelbe', cross: 'Gg × Gg', frac: 3 / 4 },
      { n: 16, text: 'gelbe', cross: 'Gg × Gg', frac: 3 / 4 },
      { n: 20, text: 'grüne', cross: 'Gg × gg', frac: 1 / 2 },
      { n: 40, text: 'grüne', cross: 'Gg × gg', frac: 1 / 2 },
    ]
    const v = variants[Math.floor(rng() * variants.length)]!
    const r = v.n * v.frac
    return {
      q: `Eine Simulation erzeugt ${v.n} Nachkommen aus der Kreuzung ${v.cross} (G gelb dominant, g grün rezessiv). Wie viele ${v.text} Nachkommen sind nach der Erwartung zu erwarten?`,
      value: r,
      solution: `${r}`,
      e: `Erwartet werden ${v.frac === 0.75 ? '3/4' : '1/2'} der Nachkommen: ${v.n} · ${v.frac === 0.75 ? '3/4' : '1/2'} = ${r}.`,
    }
  }),
  s9.value('gruen-prozent', 'Die Wahrscheinlichkeit für einen Genotyp lässt sich aus dem Kreuzungsschema ablesen. Jedes Feld hat dieselbe Wahrscheinlichkeit.', (rng) => {
    const variants = [
      { cross: 'Gg × Gg', what: 'grüne', p: 25 },
      { cross: 'Gg × gg', what: 'grüne', p: 50 },
      { cross: 'Gg × Gg', what: 'gelbe', p: 75 },
      { cross: 'GG × Gg', what: 'grüne', p: 0 },
    ]
    const v = variants[Math.floor(rng() * variants.length)]!
    return {
      q: `Wie groß ist die Wahrscheinlichkeit in Prozent, dass bei der Kreuzung ${v.cross} ein Nachkomme mit ${v.what}m Samen entsteht (G gelb, dominant; g grün, rezessiv)?`.replace('grünem', 'grünen').replace('gelbem', 'gelben'),
      value: v.p,
      unit: '%',
      solution: `${v.p} %`,
      e: `Aus dem Kreuzungsschema liest man den Anteil der entsprechenden Felder ab: ${v.p} %.`,
    }
  }),
  s9.multi(
    'abweichung',
    'Eine Simulation erzeugt 40 Nachkommen aus der Kreuzung Gg × Gg. Es sind 33 gelbe und 7 grüne. Erwartet waren 30 gelbe und 10 grüne. Welche Aussagen sind richtig?',
    [
      'Bei wenigen Nachkommen sind Abweichungen vom erwarteten Verhältnis normal',
      'Bei sehr vielen Nachkommen nähert sich das Ergebnis dem erwarteten Verhältnis',
    ],
    [
      'Die Simulation ist fehlerhaft, weil nicht genau 30 gelbe herauskamen',
      'Die Regel gilt für kleine Gruppen nicht',
      'Das Ergebnis beweist, dass Gelb zu mehr als drei Vierteln vererbt wird',
    ],
    'Jede Befruchtung ist ein Zufall. Das erwartete Verhältnis zeigt sich erst bei einer sehr großen Zahl von Nachkommen sicher.',
    'Wie beim Münzwurf kommen auch bei Kreuzungen kleine Abweichungen vor. Das Gesetz der großen Zahlen sorgt dafür, dass die Abweichung bei vielen Würfen kleiner wird.',
  ),
  s9.sort(
    'bedienschritte',
    'Du bedienst eine Kreuzungssimulation. Bringe die Schritte in eine sinnvolle Reihenfolge.',
    [
      'Merkmal und Allele festlegen (zum Beispiel Samenfarbe)',
      'Die Genotypen der beiden Eltern eingeben',
      'Die Zahl der Nachkommen wählen',
      'Die Kreuzung starten',
      'Das Ergebnis mit dem Kreuzungsschema vergleichen',
    ],
    'Zuerst legt man fest, was gekreuzt wird, dann startet man die Simulation. Am Ende vergleicht man die Ausgabe mit der Erwartung.',
    'Eine Simulation arbeitet mit Eingaben und liefert Ausgaben. Wer die Eingaben kennt, kann die Ausgabe prüfen und Fehler erkennen.',
  ),
  s9.cause(
    'eingabe-ergebnis',
    'Welches Ergebnis zeigt die Simulation bei dieser Eingabe? Ordne zu. Ein Ergebnis bleibt übrig.',
    [
      ['Eltern GG × GG', 'Alle Nachkommen haben den Genotyp GG'],
      ['Eltern GG × gg', 'Alle Nachkommen sind Gg und gelb'],
      ['Eltern Gg × gg', 'Etwa die Hälfte gelb, die Hälfte grün'],
    ],
    ['Alle Nachkommen sind grün'],
    'Reinerbige Eltern liefern einheitliche Nachkommen. Ein mischerbiger Elternteil mit einem reinerbig rezessiven ergibt ein Verhältnis von 1 : 1.',
    'Das gelbe Allel ist dominant. Deshalb sehen auch mischerbige Pflanzen (Gg) gelb aus.',
  ),
  s9.mc(
    'grenzen',
    'Welche Grenze hat eine Kreuzungssimulation?',
    'Sie berücksichtigt keine Umwelteinflüsse auf die Merkmale',
    [
      'Sie kann nur Kreuzungen berechnen, die bereits stattgefunden haben',
      'Sie kann nur Kreuzungen mit Erbsen berechnen',
      'Sie liefert immer genau das erwartete Verhältnis',
    ],
    'Eine Simulation arbeitet mit einem vereinfachten Modell. Weitere Einflüsse wie Umwelt, Zufall oder Mutationen sind darin nicht enthalten.',
    'Gerade bei Merkmalen, die von vielen Genen und der Umwelt abhängen, sagt ein einfaches Modell wenig voraus. Es ist ein Hilfsmittel, kein Ersatz für Beobachtung.',
  ),
  s9.multi(
    'karyogramm',
    'Eine Software zeigt das Karyogramm eines gesunden Menschen. Welche Aussagen treffen zu? Wähle alle zutreffenden Aussagen.',
    ['22 Chromosomenpaare sind Autosomen', 'Ein Paar sind die Geschlechtschromosomen', 'Insgesamt gibt es 46 Chromosomen'],
    ['Es gibt 23 Paare Autosomen', 'Es gibt nur 23 Chromosomen in jeder Körperzelle', 'Es gibt drei Geschlechtschromosomen'],
    'Jeder Mensch hat 22 Paare Autosomen und 1 Paar Geschlechtschromosomen. Das ergibt 46 Chromosomen.',
    'Ein Karyogramm ordnet die Chromosomen eines Zellkerns nach Größe. Bei Frauen sieht man zwei X-Chromosomen, bei Männern ein X und ein Y.',
  ),
  s9.classify(
    'karyogramm-geschlecht',
    'Passt die Beobachtung im Karyogramm zu einer Frau oder zu einem Mann? Ordne zu.',
    ['Frau', 'Mann'],
    [
      ['Zwei gleich große Geschlechtschromosomen (XX)', 0],
      ['Ein X-Chromosom und ein deutlich kleineres Y-Chromosom', 1],
      ['Kein Y-Chromosom vorhanden', 0],
      ['Ein Y-Chromosom vorhanden', 1],
    ],
    'Frauen haben zwei X-Chromosomen, Männer ein X und ein Y. Das Y-Chromosom ist deutlich kleiner.',
    'Das Geschlecht wird bei der Befruchtung festgelegt. Eine Eizelle enthält immer ein X-Chromosom, ein Spermium entweder ein X- oder ein Y-Chromosom.',
  ),
  s9.match(
    'begriffe',
    'Ordne die Begriffe ihrer Erklärung zu. Eine Erklärung bleibt übrig.',
    ['Allel', 'Genotyp', 'Phänotyp', 'Heterozygot'],
    [
      'Zustandsform eines Gens',
      'Gesamtheit der Allele eines Lebewesens',
      'Sichtbare Ausprägung der Merkmale',
      'Zwei verschiedene Allele für ein Merkmal',
    ],
    'Verschmelzung von Ei- und Samenzelle',
    'Der Genotyp bestimmt zusammen mit der Umwelt den Phänotyp. Mischerbige Lebewesen tragen zwei verschiedene Allele.',
    'Wer Kreuzungen vorhersagen will, muss die Begriffe der Genetik genau unterscheiden. Sie beschreiben Erbanlagen und ihre Wirkung auf verschiedenen Ebenen.',
  ),
  s9.text(
    'schema-name',
    'Wie nennt man die Tabelle, in der man alle Kombinationsmöglichkeiten der Keimzellen zweier Eltern einträgt?',
    ['Kreuzungsschema', 'Punnett-Quadrat', 'Punnettquadrat', 'Kombinationsquadrat'],
    'Kreuzungsschema (Punnett-Quadrat)',
    'Das Kreuzungsschema zeigt die möglichen Genotypen der Nachkommen.',
    'Es ist nach einem englischen Genetiker benannt. Auch Computerprogramme zur Kreuzung nutzen dieses Prinzip.',
  ),
  s9.cloze(
    'keimzellen-luecke',
    'Ergänze das fehlende Wort.',
    'Ein Elternteil mit dem Genotyp Gg bildet zwei Sorten von ___: G und g.',
    [['Keimzellen', 'Gameten']],
    'Jede Keimzelle erhält nur eines der beiden Allele.',
    'Dabei werden die beiden Allele eines Gens getrennt. Das nennt man Spaltung.',
  ),
  s9.mc(
    'dominant-phaenotyp',
    'Bei Erbsen ist Gelb (G) dominant über Grün (g). Welche Samenfarbe hat eine Pflanze mit dem Genotyp Gg?',
    'Gelb',
    ['Grün', 'Gelbgrün gemischt', 'Es gibt keine Samen'],
    'Das dominante Allel setzt sich im Phänotyp durch. Das rezessive Allel bleibt verdeckt.',
    'Mischerbige Pflanzen sind äußerlich nicht von reinerbig dominanten zu unterscheiden. Erst die Nachkommen zeigen das rezessive Allel wieder.',
  ),
)

// ═══ 15 · Software bei genetischen Themen (OS RS Kl. 10, Wahlbereich) ═══════════════════

const s10 = bank('software-genetik-k10', 'Wikipedia: Gentechnik', 'https://de.wikipedia.org/wiki/Gentechnik')

const SOFTWARE_K10 = gen(
  s10.ped('stammbaum-ar', 'Bei der Analyse von Stammbäumen prüft man, ob Merkmalsträger Eltern ohne das Merkmal haben und ob beide Geschlechter betroffen sind. Daraus lassen sich Erbgänge ausschließen.', {
    question: 'Ein Stammbaumprogramm zeigt eine Familie, in der Mukoviszidose auftritt. Bestimme den Erbgang.',
    persons: [
      { id: 'I-1', sex: 'm', affected: false },
      { id: 'I-2', sex: 'f', affected: false },
      { id: 'II-1', sex: 'f', affected: true, father: 'I-1', mother: 'I-2' },
      { id: 'II-2', sex: 'm', affected: false, father: 'I-1', mother: 'I-2' },
    ],
    inheritance: 'ar',
    ask: ['mode'],
    trait: 'Mukoviszidose',
    solution: 'autosomal-rezessiv',
    explanation: 'Gesunde Eltern haben eine kranke Tochter. Das Merkmal ist rezessiv. Es kann nicht X-gebunden sein, da der gesunde Vater das Merkmal an die Tochter weitergeben müsste.',
  }),
  s10.ped('stammbaum-xr', 'Bei X-chromosomal-rezessiven Merkmalen erkranken meist Männer, weil sie nur ein X-Chromosom besitzen. Frauen sind Überträgerinnen, wenn sie ein gesundes und ein verändertes X tragen.', {
    question: 'Rot-Grün-Schwäche wird X-chromosomal-rezessiv vererbt. Welche Genotypen sind für II-2 möglich?',
    persons: [
      { id: 'I-1', sex: 'm', affected: false, homozygous: true },
      { id: 'I-2', sex: 'f', affected: false },
      { id: 'II-1', sex: 'm', affected: true, father: 'I-1', mother: 'I-2' },
      { id: 'II-2', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
    ],
    inheritance: 'xr',
    ask: ['genotypes'],
    askPersons: ['II-2'],
    trait: 'Rot-Grün-Schwäche',
    solution: 'II-2: XAXA oder XAXa',
    explanation: 'Der Bruder II-1 ist XaY, also trägt die Mutter Xa. Die Tochter II-2 erhält vom Vater ein gesundes XA und von der Mutter XA oder Xa.',
  }),
  s10.ped('stammbaum-ad', 'Bei der Analyse von Stammbäumen prüft man, in welchen Generationen das Merkmal auftritt. Ein Vater gibt an seine Söhne sein Y-Chromosom weiter, nicht sein X-Chromosom.', {
    question: 'Ein Stammbaumprogramm zeigt eine Familie mit Polydaktylie (zusätzliche Finger). Bestimme den Erbgang.',
    persons: [
      { id: 'I-1', sex: 'm', affected: true },
      { id: 'I-2', sex: 'f', affected: false, homozygous: true },
      { id: 'II-1', sex: 'm', affected: true, father: 'I-1', mother: 'I-2' },
      { id: 'II-2', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
    ],
    inheritance: 'ad',
    ask: ['mode'],
    trait: 'Polydaktylie',
    solution: 'autosomal-dominant',
    explanation: 'Der betroffene Sohn hat das Merkmal vom Vater, das Y-Chromosom des Vaters kann es nicht tragen. Die gesunde, reinerbige Mutter schließt rezessive Erbgänge aus.',
  }),
  s10.seq('gegenstrang', 'In der DNA paart Adenin immer mit Thymin und Guanin mit Cytosin. Der zweite Strang ist deshalb die genaue Ergänzung des ersten.', {
    question: 'Ein Programm zeigt dir den Abschnitt eines DNA-Strangs. Ergänze den passenden Gegenstrang.',
    sequence: 'ATGGCTTAC',
    solution: 'TACCGAATG',
    explanation: 'A paart mit T, G mit C. Aus ATGGCTTAC wird TACCGAATG.',
  }),
  s10.seq('transkription', 'Bei der Transkription wird eine mRNA nach dem Bauplan des Gens hergestellt. In der RNA steht statt Thymin die Base Uracil.', {
    question: 'Ein Programm zeigt den codogenen Strang eines Gens. Bilde die mRNA.',
    mode: 'transcribe',
    sequence: 'TACCGATTC',
    solution: 'AUGGCUAAG',
    explanation: 'T wird zu A, A zu U, C zu G und G zu C. Aus TACCGATTC wird AUGGCUAAG.',
  }),
  s10.seq('translation', 'Bei der Translation wird die mRNA in Dreiergruppen gelesen. Jedes Codon steht für eine Aminosäure oder für das Ende der Kette.', {
    question: 'Übersetze die mRNA mit Hilfe der Codesonne in die Aminosäuresequenz.',
    mode: 'translate',
    sequence: 'AUGUUUAAAGGCUGA',
    solution: 'Met–Phe–Lys–Gly–Stop',
    explanation: 'AUG = Met (Start), UUU = Phe, AAA = Lys, GGC = Gly, UGA = Stoppcodon.',
  }),
  s10.seq('mutation', 'Eine Punktmutation verändert eine einzelne Base. Dadurch kann sich ein Codon und damit eine Aminosäure verändern.', {
    question: 'Eine Software vergleicht eine mRNA vor und nach einer Mutation. Bestimme die Veränderung.',
    mode: 'mutate',
    sequence: 'AUGAAACCCUUU',
    mutation: { kind: 'substitution', position: 3, to: 'G' },
    solution: 'Substitution an Base 4, Missense (Lys wird Glu)',
    explanation: 'Aus AAA wird GAA: Statt Lysin wird Glutaminsäure eingebaut.',
  }),
  s10.punnett('schema-aa', 'Zwei gesunde Anlageträger einer rezessiven Erkrankung bilden beide A- und a-Keimzellen. Ein Kind erkrankt nur, wenn es von beiden Eltern das a-Allel erhält.', {
    question: 'Zwei gesunde Eltern sind beide Überträger einer rezessiven Erbkrankheit (Aa). Erstelle das Kreuzungsschema.',
    parent1: 'Aa',
    parent2: 'Aa',
    solution: 'AA, Aa, Aa, aa',
    explanation: 'Die vier Kombinationen sind AA, Aa, aA und aa. Nur aa ist erkrankt.',
  }),
  s10.value('wahrscheinlichkeit-ar', 'Aus dem Kreuzungsschema liest man die Wahrscheinlichkeit für einen Genotyp ab. Jede Befruchtung ist unabhängig von den vorherigen.', () => ({
    q: 'Beide Eltern sind gesunde Überträger einer autosomal-rezessiven Erkrankung (Aa). Wie groß ist die Wahrscheinlichkeit in Prozent, dass ein Kind erkrankt?',
    value: 25,
    unit: '%',
    solution: '25 %',
    e: 'Von vier gleich wahrscheinlichen Kombinationen (AA, Aa, aA, aa) ist nur aa erkrankt: 1 : 4 = 25 %.',
  })),
  s10.value('wahrscheinlichkeit-xr', 'Bei X-chromosomal-rezessiven Erkrankungen erhält ein Sohn sein X-Chromosom immer von der Mutter. Seinen Genotyp bestimmt also die Mutter.', () => ({
    q: 'Eine gesunde Frau ist Überträgerin einer X-chromosomal-rezessiven Erkrankung (XAXa), ihr Mann ist gesund. Wie groß ist die Wahrscheinlichkeit in Prozent, dass ein Sohn erkrankt?',
    value: 50,
    unit: '%',
    solution: '50 %',
    e: 'Der Sohn erhält vom Vater das Y-Chromosom und von der Mutter mit gleicher Wahrscheinlichkeit XA oder Xa. Mit Xa ist er erkrankt: 50 %.',
  })),
  s10.multi(
    'datenschutz',
    'Welche Aussagen zu genetischen Daten sind richtig? Wähle alle zutreffenden Aussagen.',
    [
      'Genetische Daten gehören zu den besonders schützenswerten persönlichen Daten',
      'Niemand darf zu einem Gentest gezwungen werden',
      'Ein Testergebnis kann auch Verwandte betreffen',
    ],
    [
      'Arbeitgeber dürfen vor der Einstellung einen Gentest verlangen',
      'Genetische Daten dürfen frei weitergegeben werden, weil sie anonym sind',
      'Ein Gentest sagt jede Erkrankung sicher voraus',
    ],
    'Genetische Informationen sind sehr persönlich und können Verwandte betreffen. In Deutschland regelt das Gendiagnostikgesetz, wer Tests durchführen und Ergebnisse nutzen darf.',
    'Es gibt auch ein Recht auf Nichtwissen. Jeder darf selbst entscheiden, ob er etwas über seine Veranlagung erfahren möchte.',
  ),
  s10.multi(
    'gentechnik-werkzeuge',
    'Eine Simulation zeigt das Schneiden und Zusammenfügen von DNA. Welche Aussagen sind richtig? Wähle alle zutreffenden Aussagen.',
    [
      'Restriktionsenzyme schneiden DNA an bestimmten Basenfolgen',
      'Ligasen verknüpfen DNA-Stücke miteinander',
    ],
    [
      'Ligasen schneiden DNA an beliebigen Stellen',
      'Restriktionsenzyme fügen DNA-Stücke zusammen',
      'Die Basen der DNA werden mit einem Mikroskop umsortiert',
    ],
    'Restriktionsenzyme sind molekulare Scheren, Ligasen der molekulare Klebstoff. Zusammen erlauben sie, Gene in ein Plasmid einzubauen.',
    'Bakterien nutzen Restriktionsenzyme, um fremde DNA zu zerschneiden. In der Gentechnik verwendet man sie zum gezielten Schneiden.',
  ),
  s10.sort(
    'gentechnik-ablauf',
    'Bringe die Schritte eines gentechnischen Verfahrens (zum Beispiel für die Herstellung von Insulin in Bakterien) in die richtige Reihenfolge.',
    [
      'Das Gen mit Restriktionsenzymen aus der Spender-DNA schneiden',
      'Ein Plasmid mit demselben Restriktionsenzym öffnen',
      'Gen und Plasmid mit Ligase verbinden',
      'Das neue Plasmid in ein Bakterium einschleusen',
      'Die Bakterien vermehren und das Genprodukt gewinnen',
    ],
    'Gen und Plasmid müssen mit demselben Enzym geschnitten werden, damit die Enden zusammenpassen. Danach vermehren sich die Bakterien samt Gen.',
    'Das Plasmid dient als Genfähre. Die Bakterien produzieren dann das Protein, für das das Gen die Information trägt.',
  ),
  s10.match(
    'werkzeuge',
    'Ordne jedes Werkzeug seiner Aufgabe zu. Eine Aufgabe bleibt übrig.',
    ['Restriktionsenzym', 'Ligase', 'Plasmid', 'Mikroskop'],
    [
      'Schneidet DNA an einer bestimmten Basenfolge',
      'Verknüpft DNA-Stücke',
      'Ringförmige DNA, die als Genfähre dient',
      'Macht kleine Strukturen sichtbar',
    ],
    'Baut Proteine aus Aminosäuren auf',
    'Ein Plasmid ist ein kleiner DNA-Ring in Bakterien. Es lässt sich leicht öffnen und mit fremden Genen bestücken.',
    'Einzelne Moleküle kann man im Lichtmikroskop nicht erkennen. Die Arbeit an der DNA wird deshalb mit Enzymen und Software unterstützt.',
  ),
  s10.mc(
    'wahrscheinlichkeit-deuten',
    'Ein Programm gibt für ein Kind eine Erkrankungswahrscheinlichkeit von 25 % an. Was bedeutet das?',
    'Jedes Kind hat unabhängig von den Geschwistern eine Chance von 25 %',
    [
      'Von vier Kindern erkrankt genau eines',
      'Nach drei gesunden Kindern erkrankt das vierte mit Sicherheit',
      'Das Kind ist zu einem Viertel krank und zu drei Vierteln gesund',
    ],
    'Wahrscheinlichkeiten gelten für jede Befruchtung neu. Sie machen keine Aussage über eine bestimmte Reihenfolge von Kindern.',
    'Auch bei 25 % kann ein Paar mehrere erkrankte Kinder haben oder keines. Ein Programm berechnet nur, was im Mittel zu erwarten ist.',
  ),
  s10.text(
    'plasmid',
    'Wie nennt man die kleinen, ringförmigen DNA-Moleküle in Bakterien, die in der Gentechnik oft als Genfähre genutzt werden?',
    ['Plasmide', 'Plasmid'],
    'Plasmide',
    'Plasmide tragen oft zusätzliche Gene, zum Beispiel für eine Antibiotikaresistenz.',
    'Sie tragen oft zusätzliche Gene, zum Beispiel für eine Antibiotikaresistenz. Bakterien können sie untereinander austauschen.',
  ),
  s10.cloze(
    'uracil',
    'Ergänze das fehlende Wort.',
    'In der mRNA steht anstelle der Base Thymin die Base ___.',
    [['Uracil']],
    'Uracil paart in der RNA mit Adenin.',
    'Die RNA unterscheidet sich in einer Base und im Zucker von der DNA. Sie enthält Ribose, die DNA Desoxyribose.',
  ),
)

// ═══ 16 · Variabilität: Modifikation und interchromosomale Rekombination (Gym Jg. 10) ═══

const mr = bank('modifikation-rekombination-gym', 'Wikipedia: Rekombination (Genetik)', 'https://de.wikipedia.org/wiki/Rekombination_(Genetik)')

const MODIFIKATION_REKOMBINATION = gen(
  mr.value('kombinationen-n', 'Bei der Keimzellbildung ordnen sich die mütterlichen und väterlichen Chromosomen jedes Paares zufällig an. Bei n Chromosomenpaaren gibt es 2^n mögliche Kombinationen.', (rng) => {
    const ns = [3, 4, 5, 6, 10]
    const n = ns[Math.floor(rng() * ns.length)]!
    return {
      q: `Eine Zelle besitzt ${n} Chromosomenpaare. Wie viele verschiedene Kombinationen mütterlicher und väterlicher Chromosomen sind in den Keimzellen möglich?`,
      value: 2 ** n,
      solution: `${2 ** n}`,
      e: `Jedes Paar kann auf zwei Arten verteilt werden: 2^${n} = ${2 ** n}.`,
    }
  }),
  mr.value('kombinationen-organismus', 'Die Chromosomenzahl einer Körperzelle ist doppelt so groß wie die Zahl der Chromosomenpaare. Aus der Zahl der Paare lässt sich die Kombinationszahl berechnen.', (rng) => {
    const sets: Array<[string, number, number]> = [
      ['der Taufliege (Drosophila)', 8, 16],
      ['der Erbse', 14, 128],
      ['des Mais', 20, 1024],
    ]
    const [org, n, r] = sets[Math.floor(rng() * sets.length)]!
    return {
      q: `Die Körperzellen ${org} haben ${n} Chromosomen. Wie viele verschiedene Kombinationen mütterlicher und väterlicher Chromosomen sind in den Keimzellen möglich?`,
      value: r,
      solution: `${r}`,
      e: `${n} Chromosomen sind ${n / 2} Paare. 2^${n / 2} = ${r}.`,
    }
  }),
  mr.value('nur-mutterseite', 'Jede der möglichen Kombinationen mütterlicher und väterlicher Chromosomen ist gleich wahrscheinlich. Für eine bestimmte Kombination gilt deshalb 1 durch die Zahl der Kombinationen.', (rng) => {
    const ns: Array<[number, number]> = [
      [2, 25],
      [3, 12.5],
      [4, 6.25],
    ]
    const [n, p] = ns[Math.floor(rng() * ns.length)]!
    return {
      q: `Eine Zelle hat ${n} Chromosomenpaare, je ein Chromosom stammt von der Mutter und eines vom Vater. Wie wahrscheinlich ist es in Prozent, dass eine Keimzelle ausschließlich Chromosomen enthält, die ursprünglich von der Mutter stammen?`,
      value: p,
      kind: 'decimal',
      unit: '%',
      solution: `${String(p).replace('.', ',')} %`,
      e: `Es gibt 2^${n} = ${2 ** n} gleich wahrscheinliche Kombinationen. 1 : ${2 ** n} = ${String(p).replace('.', ',')} %.`,
    }
  }),
  mr.value('mittelwert-reihe', 'Bei genetisch einheitlichen Pflanzen schwanken die Messwerte durch Umwelteinflüsse um einen Mittelwert. Er ergibt sich als Summe aller Werte geteilt durch ihre Anzahl.', (rng) => {
    const sets: number[][] = [
      [12, 14, 15, 15, 16, 17, 15, 16],
      [20, 22, 24, 23, 21, 22, 24, 20],
      [30, 33, 36, 33, 32, 34, 31, 35],
    ]
    const s = sets[Math.floor(rng() * sets.length)]!
    const avg = s.reduce((a, b) => a + b, 0) / s.length
    return {
      q: `Die Länge von Bohnensamen (in mm) einer genetisch einheitlichen Linie wurde gemessen: ${s.join('; ')}. Wie groß ist der Mittelwert?`,
      value: avg,
      kind: 'decimal',
      unit: 'mm',
      solution: `${String(avg).replace('.', ',')} mm`,
      e: `Die Summe ist ${s.reduce((a, b) => a + b, 0)} mm, geteilt durch ${s.length} Werte: ${String(avg).replace('.', ',')} mm.`,
    }
  }),
  mr.punnett('gameten-dihybrid', 'Bei zwei Genen auf verschiedenen Chromosomen werden die Allele unabhängig voneinander verteilt. Ein doppelt mischerbiger Elternteil bildet daher vier gleich häufige Keimzelltypen.', {
    question: 'Ein Elternteil hat die Genotypen AaBb (die Gene liegen auf verschiedenen Chromosomen), der andere aabb. Gib die Keimzellen beider Eltern an.',
    parent1: 'AaBb',
    parent2: 'aabb',
    mode: 'gametes',
    solution: 'Elter 1: AB, Ab, aB, ab; Elter 2: ab, ab, ab, ab',
    explanation: 'AaBb bildet vier Keimzelltypen: AB, Ab, aB und ab. aabb bildet nur ab-Keimzellen.',
  }),
  mr.punnett('schema-dihybrid', 'Bei der Kreuzung zweier doppelt mischerbiger Eltern ergeben sich 16 gleich wahrscheinliche Kombinationen. Jedes Feld entsteht aus einer Keimzelle des einen und einer des anderen Elters.', {
    question: 'Zwei Pflanzen (AaBb) werden gekreuzt, die Gene liegen auf verschiedenen Chromosomen. Ergänze die fehlenden Genotypen im Kreuzungsschema.',
    parent1: 'AaBb',
    parent2: 'AaBb',
    mode: 'grid',
    givenCells: [0, 1, 2, 3, 4, 5, 6, 7, 10, 11, 15],
    solution: '16 Kombinationen, davon 9 : 3 : 3 : 1 im Phänotyp',
    explanation: 'Jeder Elter bildet vier Keimzelltypen. Die 16 Felder zeigen alle Kombinationen.',
  }),
  mr.multi(
    'quellen',
    'Welche Vorgänge führen zu neuen Kombinationen der elterlichen Erbanlagen? Wähle alle zutreffenden Vorgänge.',
    [
      'Zufällige Verteilung der Chromosomenpaare bei der Keimzellbildung',
      'Zufällige Verschmelzung von Eizelle und Spermium',
    ],
    [
      'Anpassung der Merkmale an die Umwelt ohne Änderung der Gene',
      'Veränderung einzelner Basen durch Strahlung',
      'Größeres Wachstum durch regelmäßiges Training',
    ],
    'Rekombination ordnet vorhandene Erbanlagen neu an. Sie verändert die Gene selbst nicht. Mutationen und Modifikationen sind etwas anderes.',
    'Beide Vorgänge sind vom Zufall bestimmt. Deshalb ist jedes Kind eine einmalige Kombination der Erbanlagen seiner Eltern.',
  ),
  mr.classify(
    'drei-begriffe',
    'Rekombination, Modifikation oder Mutation? Ordne jedes Beispiel zu.',
    ['Rekombination', 'Modifikation', 'Mutation'],
    [
      ['Geschwister erhalten unterschiedliche Kombinationen der elterlichen Chromosomen', 0],
      ['Eine Pflanze wächst im Schatten schmaler', 1],
      ['Ein Basenaustausch verändert ein Gen', 2],
      ['Nach Bestrahlung hat ein Samen ein verändertes Gen', 2],
      ['Unterschiedliche Anordnung der Chromosomenpaare in der Zellmitte bei der Keimzellbildung', 0],
      ['Sonnenbräune der Haut', 1],
    ],
    'Rekombination mischt vorhandene Gene neu, Mutation verändert ein Gen, Modifikation ist eine Reaktion auf die Umwelt.',
    'Nur Rekombination und Mutation betreffen das Erbgut und sind erblich. Modifikationen entstehen im einzelnen Lebewesen durch die Umwelt.',
  ),
  mr.curve('reaktionsnorm-licht', 'Genetisch gleiche Bohnenpflanzen werden bei verschiedenen Lichtmengen gezogen. Die Wuchshöhe schwankt dabei innerhalb eines genetisch festgelegten Bereichs.', {
    question:
      'Genetisch gleiche Pflanzen wachsen bei unterschiedlicher Lichtmenge. In dieser Aufgabe gilt: ohne Licht (0 %) 10 cm, bei 50 % Licht etwa 49 cm, bei 100 % Licht etwa 54 cm. Zeichne die Wuchshöhe in Abhängigkeit von der Lichtmenge.',
    xAxis: { min: 0, max: 100, step: 20, label: 'Lichtmenge in %' },
    yAxis: { min: 0, max: 60, step: 10, label: 'Wuchshöhe in cm' },
    target: { type: 'samples', points: cdSamplesFromFunction((x) => 10 + 45 * (1 - Math.exp(-x / 25)), 0, 100, 41) },
    features: [
      { type: 'startsAt', y: 10, tol: 6 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 60 },
      { type: 'endsAt', y: 54, tol: 6 },
    ],
    tolerance: { abs: 5 },
    solution: 'Die Kurve steigt zuerst steil an und flacht dann bei etwa 54 cm ab.',
    explanation: 'Mehr Licht lässt die Pflanzen höher wachsen, aber nur bis zum genetisch festgelegten Maximum. Das ist die Reaktionsnorm.',
  }),
  mr.mc(
    'glockenkurve',
    'Bei einer genetisch einheitlichen Bohnenlinie zeigt die Verteilung der Samenlängen eine glockenförmige Kurve. Was bedeutet das?',
    'Umweltbedingungen führen zu Schwankungen um einen Mittelwert',
    [
      'Jede Pflanze besitzt andere Gene für die Samenlänge',
      'Jede Pflanze hat ihre Länge durch eine Mutation erhalten',
      'Die Samenlänge wird bei der Befruchtung genau festgelegt',
    ],
    'Genetisch gleiche Pflanzen zeigen trotzdem unterschiedliche Messwerte. Die meisten Werte liegen in der Mitte, extreme sind selten.',
    'Solche Verteilungen zeigen die Reaktionsnorm eines Genotyps. Je gleichmäßiger die Umweltbedingungen sind, desto schmaler ist die Kurve.',
  ),
  mr.mc(
    'zwillinge',
    'Von eineiigen Zwillingen ist einer drei Zentimeter größer als der andere. Was ist die wahrscheinlichste Ursache?',
    'Modifikation durch unterschiedliche Umweltbedingungen',
    [
      'Rekombination bei der Bildung der Keimzellen',
      'Ein deutlicher Unterschied im Erbgut beider Zwillinge',
      'Ein zufälliger Fehler bei der Befruchtung',
    ],
    'Eineiige Zwillinge entstehen aus einer befruchteten Eizelle und haben dieselben Gene. Unterschiede entstehen durch Umwelteinflüsse.',
    'Eineiige Zwillinge sind deshalb für die Forschung wertvoll. Man kann an ihnen den Einfluss von Erbgut und Umwelt trennen.',
  ),
  mr.mc(
    'geschwister',
    'Warum unterscheiden sich Geschwister (außer eineiigen Zwillingen) genetisch voneinander?',
    'Chromosomen werden bei der Keimzellbildung und Befruchtung zufällig kombiniert',
    [
      'Bei jeder Befruchtung entstehen neue Gene aus dem Nichts',
      'Die Eltern geben ihre Gene nur an das älteste Kind weiter',
      'Die Gene der Eltern verändern sich bei jeder Schwangerschaft durch Ernährung',
    ],
    'Weil beide Eltern 2^23 mögliche Keimzellen bilden können, sind sehr viele verschiedene Kinder möglich. Eineiige Zwillinge sind die Ausnahme.',
    'Dazu kommt, dass beim Zusammenlegen der Chromosomen noch Stückaustausch stattfindet. Das erhöht die Zahl der Möglichkeiten weiter.',
  ),
  mr.cause(
    'ereignis-folge',
    'Welche Folge hat das Ereignis? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Zufällige Anordnung der Chromosomenpaare bei der Keimzellbildung', 'Keimzellen mit verschiedenen Chromosomenkombinationen'],
      ['Zufällige Befruchtung', 'Neue Kombination elterlicher Erbanlagen im Kind'],
      ['Gleiche Gene, aber kühles Klima', 'Kleinwüchsige Pflanzen durch Modifikation'],
    ],
    ['Alle Kinder sind erbgleich mit den Eltern'],
    'Rekombination und Befruchtung führen zu neuen Kombinationen. Klimabedingte Unterschiede bei gleichem Erbgut sind Modifikationen.',
    'Die Vielfalt der Nachkommen beruht auf Rekombination. Die Ausprägung der Merkmale hängt zusätzlich von der Umwelt ab.',
  ),
  mr.sort(
    'keimzellbildung',
    'Bringe die Schritte der zufälligen Verteilung der Chromosomen bei der Bildung der Keimzellen in die richtige Reihenfolge.',
    [
      'Mütterliche und väterliche Chromosomen bilden Paare',
      'Die Paare ordnen sich zufällig in der Zellmitte an',
      'Von jedem Paar wandert ein Chromosom zu jedem Zellpol',
      'Es entstehen Zellen mit halbem Chromosomensatz',
    ],
    'Welches Chromosom eines Paares zu welchem Pol wandert, ist zufällig. Dadurch entstehen verschiedene Kombinationen.',
    'Dieser Vorgang findet in der ersten Teilung der Keimzellbildung statt. Er ist die Ursache für interchromosomale Rekombination.',
  ),
  mr.match(
    'begriffe',
    'Ordne die Begriffe ihrer Erklärung zu. Eine Erklärung bleibt übrig.',
    ['Reaktionsnorm', 'Modifikation', 'Rekombination', 'Mutation'],
    [
      'Genetisch festgelegter Spielraum der Merkmalsausprägung',
      'Umweltbedingte, nicht erbliche Veränderung des Merkmals',
      'Neukombination vorhandener Erbanlagen',
      'Veränderung der Erbinformation selbst',
    ],
    'Verdopplung der DNA vor der Zellteilung',
    'Rekombination und Mutation betreffen das Erbgut, Modifikationen nicht. Die Reaktionsnorm legt den Rahmen für Modifikationen fest.',
    'Alle vier Begriffe erklären Unterschiede zwischen Lebewesen. Sie unterscheiden sich in der Ursache und in der Erblichkeit.',
  ),
  mr.text(
    'reaktionsnorm-name',
    'Wie nennt man den genetisch festgelegten Bereich, in dem sich ein Merkmal unter verschiedenen Umweltbedingungen ausprägen kann?',
    ['Reaktionsnorm'],
    'Reaktionsnorm',
    'Die Reaktionsnorm ist für jedes Merkmal und jeden Genotyp verschieden.',
    'Innerhalb dieses Bereichs treten Modifikationen auf. Außerhalb davon ist keine Ausprägung möglich.',
  ),
)

export const BIOLOGIE_ERG_ZELLEGENETIK_TOPICS: readonly BiologieErgTopic[] = [
  {
    id: 'bio-erg-mikroskopieren-dauer-frischpraeparate',
    title: 'Präparieren und Mikroskopieren von Dauer- und Frischpräparaten, mikroskopische Zeichnungen (OS Kl. 6)',
    level: 'hs',
    generate: MIKROSKOPIEREN,
  },
  {
    id: 'bio-erg-einzeller-lebensfunktionen',
    title: 'Einzeller: tierische und pflanzliche Vertreter, Lebensfunktionen und einfache Experimente',
    level: 'hs',
    generate: EINZELLER,
  },
  {
    id: 'bio-erg-gewebe-mikroskopieren',
    title: 'Gewebe mikroskopieren und zeichnen (Sekundarschule Kl. 7)',
    level: 'hs',
    generate: GEWEBE,
  },
  {
    id: 'bio-erg-zellteilung-bedeutung',
    title: 'Zellteilung für Wachstum, Fortpflanzung und Vermehrung (qualitativ, Jg. 7/8)',
    level: 'hs',
    generate: ZELLTEILUNG,
  },
  {
    id: 'bio-erg-frischpraeparat-anfertigen-zeichnen',
    title: 'Arbeitstechnik: Anfertigen von Frischpräparaten, Mikroskopieren und Zeichnen (OS RS Kl. 10)',
    level: 'rs',
    generate: FRISCHPRAEPARAT,
  },
  {
    id: 'bio-erg-zelldifferenzierung-vielzeller',
    title: 'Zelldifferenzierung bei Vielzellern; vom Einzeller zum Vielzeller (Gymnasium Jg. 7/8)',
    level: 'gym',
    generate: ZELLDIFFERENZIERUNG,
  },
  {
    id: 'bio-erg-hefe-bau-vermehrung',
    title: 'Hefezelle: Bau, Vermehrung (Sprossung), Ernährungsweisen; Vergleich mit Bakterien',
    level: 'gym',
    generate: HEFE,
  },
  {
    id: 'bio-erg-bakterien-zersetzung-humus',
    title: 'Bedeutung der Bakterien in der Natur: Zersetzung und Humusbildung',
    level: 'gym',
    generate: BAKTERIEN_HUMUS,
  },
  {
    id: 'bio-erg-konservierung-lebensmittel',
    title: 'Verfahren zur Konservierung von Lebensmitteln erklären',
    level: 'gym',
    generate: KONSERVIERUNG,
  },
  {
    id: 'bio-erg-antibiotika-resistenz',
    title: 'Antibiotika als Bekämpfungsmaßnahme, Einsatz in der Tierproduktion, Resistenzbildung (Gymnasium Jg. 7/8)',
    level: 'gym',
    generate: ANTIBIOTIKA,
  },
  {
    id: 'bio-erg-wachstumskurven-mikroorganismen',
    title: 'Wachstum von Bakterien- und Hefekulturen grafisch darstellen und auswerten',
    level: 'gym',
    generate: WACHSTUM,
  },
  {
    id: 'bio-erg-krebs-zellteilungsstoerung',
    title: 'Krebs: Zellteilung als Grundlage, Umwelt, Prädisposition (Gymnasium Jg. 10)',
    level: 'gym',
    generate: KREBS,
  },
  {
    id: 'bio-erg-mutation-modifikation-os',
    title: 'Mutationen und Modifikationen: Mutagene, Umweltfaktoren, Vielfalt als Folge',
    level: 'hs',
    generate: MUTATION_MODIFIKATION,
  },
  {
    id: 'bio-erg-software-genetik-k9',
    title: 'Anwenden von Software bei genetischen Themen (OS Kl. 9, Wahlbereich)',
    level: 'hs',
    generate: SOFTWARE_K9,
  },
  {
    id: 'bio-erg-software-genetik-k10',
    title: 'Anwenden von Software bei genetischen Themen (OS RS Kl. 10, Wahlbereich)',
    level: 'rs',
    generate: SOFTWARE_K10,
  },
  {
    id: 'bio-erg-modifikation-rekombination-gym',
    title: 'Variabilität: Modifikation und interchromosomale Rekombination (Gymnasium Jg. 10)',
    level: 'gym',
    generate: MODIFIKATION_REKOMBINATION,
  },
]
