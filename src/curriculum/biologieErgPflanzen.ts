/**
 * Biologie-Ergänzungspool, Gruppe Pflanzen (Katalog: docs/lehrplan-mapping/biologie-ergaenzung-katalog.md).
 * Einträge: { id: 'bio-erg-<slug>', title, level, generate }; dedupeKey je Aufgabe 'bio:erg:<slug>:<fakt>'.
 * Freigegeben am 19.12.2026 (BIOLOGIE_ERG_RELEASED_IDS).
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe (contentIds),
 * damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 *
 * Bilder: nur bereits vorhandene Dateien in public/anatomy (Drop-Felder nur UI-Overlay):
 *  - Blütenschema (LadyofHats, Public Domain) und Laubblatt-Querschnitt (Kwiecień/Nova, Public Domain) aus anatomyAssetsK6.ts
 *  - Pflanzenzelle (domdomegg, CC BY 4.0), Nummern 1 bis 7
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
import type { AnatomyAsset } from './anatomyAssets'
import { FLOWER_DIAGRAM_ASSET, LEAF_CROSS_SECTION_ASSET } from './anatomyAssetsK6'
import type { BiologieErgTopic } from './biologieErgaenzung'
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, textTask, valueTask } from './taskHelpers'
import { cdSamplesFromFunction, curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import { idKeyTask, type IdKeyTaskInput } from './idKeyTaskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

// ═══ Bild-Assets ═════════════════════════════════════════════════════════════

const cellSlot = (id: string, label: string, x: number, y: number, targetX: number, targetY: number) => ({
  id,
  x,
  y,
  targetX,
  targetY,
  functionDe: label,
  wissen: label,
  concept: `bio:erg:pflanzen:bild:${id}`,
  label,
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
    cellSlot('zellplasma', 'Zellplasma', 11, 31.9, 32.4, 31.9),
    cellSlot('zellkern', 'Zellkern', 11, 38.9, 39.6, 38.9),
    cellSlot('zellmembran', 'Zellmembran', 11, 45.9, 26.3, 45.9),
    cellSlot('zellwand', 'Zellwand', 11, 52.9, 24.7, 52.9),
    cellSlot('mitochondrium', 'Mitochondrium', 11, 63.3, 46.0, 63.3),
    cellSlot('vakuole', 'Vakuole', 11, 70.3, 59.9, 70.3),
    cellSlot('chloroplast', 'Chloroplast', 11, 77.3, 32.6, 77.3),
  ],
}

// ═══ Werkzeugkasten je Thema ═════════════════════════════════════════════════

/** `code` = Themen-Slug (nach `bio-erg-`) für die Identitäten `bio:erg:<slug>:<fakt>`. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:erg:${code}:${k}`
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
    /** Bestimmungsschlüssel-Widget (walk / build). */
    key:
      (k: string, w: string, input: Omit<IdKeyTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...idKeyTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    /** Kurze Eingabe (Wort): `accepted` = akzeptierte Antworten. */
    text:
      (k: string, q: string, accepted: string[], solution: string, e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution, explanation: e, fachwissen: fw(w), ...ids(k) }),
    /** Rechenaufgabe: Zahl (Komma oder Punkt), `solution` = Text mit Einheit. */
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
    /** Bildbeschriftung: `slotIds` aus dem Asset (Reihenfolge = Reihenfolge der Felder). */
    img:
      (
        k: string,
        q: string,
        asset: AnatomyAsset,
        slotIds: string[],
        distractors: string[],
        e: string,
        w: string,
        instruction = 'Ziehe die Bezeichnungen auf die Nummern im Bild.',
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

function withIds(t: Task, o: { dedupeKey: string; contentIds: string[] }): Task {
  return { ...t, dedupeKey: o.dedupeKey, contentIds: o.contentIds }
}

const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

const BLUETE_LINIEN = 'Ziehe die Bezeichnungen in die Felder. Die Linien zeigen auf die gesuchten Teile.'

// ═══ 1 · Samen- und Fruchtbildung; Nachweis von Stärke und Fett ══════════════

const sf = bank('samen-frucht-nachweis-staerke-fett', 'Wikipedia: Frucht', 'https://de.wikipedia.org/wiki/Frucht')

const SAMEN_FRUCHT = gen(
  sf.sort(
    'bluete-zu-frucht',
    'Ordne den Weg von der Blüte zur Frucht (frühester Schritt zuerst).',
    [
      'Ein Insekt überträgt Pollen auf die Narbe',
      'Der Pollenschlauch wächst durch den Griffel nach unten',
      'In der Samenanlage verschmelzen Eizelle und Spermienzelle',
      'Aus dem Fruchtknoten wird die Frucht, aus den Samenanlagen werden Samen',
    ],
    'Erst muss Pollen auf die Narbe gelangen. Dann wächst der Pollenschlauch zur Samenanlage und die Befruchtung kann stattfinden. Danach entwickeln sich Samen und Frucht.',
    'Ohne Bestäubung und Befruchtung entstehen bei den meisten Pflanzen keine Samen. Der Pollenschlauch ist ein dünner Schlauch, der die Spermienzelle bis zur Eizelle führt.',
  ),
  sf.classify(
    'nachweis-ergebnis',
    'Was zeigt die Beobachtung? Ordne jedes Versuchsergebnis zu.',
    ['Stärke nachgewiesen', 'Fett nachgewiesen', 'Keiner der beiden Stoffe'],
    [
      ['Die Probe färbt sich nach dem Betropfen mit Iodlösung blauschwarz', 0],
      ['Auf dem Papier bleibt ein durchscheinender Fleck, der nicht verschwindet', 1],
      ['Die Iodlösung bleibt gelbbraun und das Papier bleibt nach dem Trocknen undurchsichtig', 2],
      ['Eine zerdrückte Kartoffelscheibe wird mit Iodlösung betropft und sofort dunkel', 0],
    ],
    'Blauschwarz mit Iodlösung zeigt Stärke, ein bleibender durchscheinender Fleck zeigt Fett. Fehlen beide Zeichen, wurde keiner der beiden Stoffe nachgewiesen.',
    'Nachweisreaktionen machen Stoffe sichtbar, die man mit bloßem Auge nicht erkennt. Man liest sie immer im Vergleich mit einer Kontrolle ohne den gesuchten Stoff.',
  ),
  sf.img(
    'bild-bluete-bestaeubung',
    'Beschrifte vier Teile der Blüte. Die Linien zeigen auf die gesuchten Teile.',
    FLOWER_DIAGRAM_ASSET,
    ['narbe', 'kronblatt', 'fruchtknoten', 'bluetenstiel'],
    ['Blattspreite', 'Keimblatt'],
    'Auf der Narbe bleibt der Pollen haften, die Kronblätter locken Insekten an. Im Fruchtknoten liegen die Samenanlagen und der Blütenstiel trägt die Blüte.',
    'Eine Blüte ist ein Kurzspross, dessen Blätter zu Organen für die Fortpflanzung umgewandelt sind. Bunte Farben und Duft dienen dazu, Bestäuber anzulocken.',
    BLUETE_LINIEN,
  ),
  sf.multi(
    'versuch-deutung',
    'Eine Kartoffelscheibe färbt sich nach dem Betropfen mit Iodlösung blauschwarz, ein Rapskorn bleibt gelbbraun. Welche Aussagen sind richtig?',
    ['Die Kartoffel enthält Stärke', 'Im Rapskorn wurde keine Stärke nachgewiesen'],
    ['Iodlösung weist Fett nach', 'Das Rapskorn enthält gar keine Nährstoffe', 'Die Kartoffel enthält besonders viel Fett'],
    'Die blauschwarze Färbung ist das Zeichen für Stärke. Das gelbbraune Rapskorn zeigt nur, dass dort keine Stärke vorliegt. Andere Stoffe wie Fett lassen sich so nicht prüfen.',
    'Jede Nachweisreaktion gilt nur für einen bestimmten Stoff. Wer mehrere Stoffe prüfen will, braucht mehrere Proben.',
  ),
  sf.cause(
    'versuch-reaktion',
    'Ordne jeder Probe die erwartete Beobachtung zu. Eine Beobachtung passt zu keiner Probe.',
    [
      ['Eine Kartoffelscheibe enthält viel Stärke', 'Iodlösung färbt sie blauschwarz'],
      ['Ein zerdrücktes Rapskorn enthält viel Fett', 'Auf Papier bleibt ein durchscheinender Fleck'],
      ['Ein Tropfen Wasser auf Papier (Kontrolle)', 'Der Fleck trocknet nach kurzer Zeit wieder'],
    ],
    ['Die Iodlösung färbt sich rot'],
    'Stärke wird durch Iodlösung blauschwarz gefärbt, Fett macht Papier dauerhaft durchscheinend. Wasser verdunstet dagegen wieder und dient als Vergleich.',
    'Fett löst sich nicht in Wasser, deshalb bleibt sein Fleck bestehen. Mit der Wasserprobe zeigt man, dass nicht jeder nasse Fleck ein Fettfleck ist.',
  ),
  sf.match(
    'frucht-verbreitung',
    'Wie wird die Frucht oder der Samen verbreitet? Ordne zu. Eine Erklärung passt zu keiner Pflanze.',
    ['Löwenzahn', 'Klette', 'Kirsche', 'Springkraut'],
    [
      'Schirmchen tragen die Früchte mit dem Wind davon',
      'Haken bleiben im Fell vorbeikommender Tiere hängen',
      'Vögel fressen das Fruchtfleisch und scheiden den Kern später aus',
      'Die reife Frucht schleudert ihre Samen weg',
    ],
    'Eine Frucht schwimmt auf dem Meer weiter',
    'Löwenzahn wird vom Wind verbreitet, die Klette ist ein Tierstreuer. Die Kirsche wird von Vögeln verbreitet und das Springkraut schleudert seine Samen selbst.',
    'Pflanzen können nicht wandern und sind deshalb auf Wind, Wasser, Tiere oder eigene Mechanismen angewiesen. Dadurch besiedeln die Nachkommen neue Standorte.',
  ),
  sf.classify(
    'fruchtform',
    'Saftige oder trockene Frucht? Ordne zu.',
    ['Saftige Frucht', 'Trockene Frucht'],
    [
      ['Kirsche', 0],
      ['Haselnuss', 1],
      ['Tomate', 0],
      ['Erbsenschote', 1],
      ['Weintraube', 0],
      ['Eichel', 1],
    ],
    'Kirsche, Tomate und Weintraube haben ein saftiges Fruchtfleisch. Haselnuss, Erbsenschote und Eichel sind trockene Früchte.',
    'Früchte sind Fortpflanzungsorgane, die sehr unterschiedlich gebaut sein können. Saftige Früchte werden oft von Tieren gefressen, trockene öffnen sich oder werden vom Wind oder von Tieren getragen.',
  ),
  sf.mc(
    'samenanlage-ort',
    'In welchem Blütenteil liegen die Samenanlagen mit den Eizellen?',
    'Im Fruchtknoten',
    ['In den Staubbeuteln', 'In den Kronblättern', 'Im Blütenstiel'],
    'Im Fruchtknoten sind die Samenanlagen geschützt untergebracht. In den Staubbeuteln liegt dagegen der Pollen.',
    'Weibliche Fortpflanzungszellen bleiben bei Blütenpflanzen in der Blüte eingeschlossen. Die männlichen Zellen müssen erst durch die Bestäubung zu ihnen gelangen.',
  ),
  sf.cloze(
    'bestaeubung-luecke',
    'Ergänze die Fachbegriffe.',
    'Wenn Pollen auf die Narbe gelangt, nennt man das ___. Wenn danach Eizelle und Spermienzelle verschmelzen, ist das die ___.',
    [['Bestäubung', 'Bestäuben'], ['Befruchtung']],
    'Bestäubung und Befruchtung sind zwei verschiedene Schritte. Erst die Befruchtung führt zur Samenbildung.',
    'Pollen kann durch Wind, Insekten oder andere Tiere zur Narbe gelangen. Die Verschmelzung der Keimzellen findet dagegen in der Samenanlage im Inneren der Blüte statt.',
  ),
  sf.sort(
    'protokoll',
    'Ordne die Schritte eines Versuchsprotokolls zum Stärkenachweis.',
    [
      'Vermutung aufschreiben: „Der Samen enthält Stärke“',
      'Durchführung: Iodlösung auf den aufgeschnittenen Samen tropfen',
      'Beobachtung: Die Schnittfläche färbt sich blauschwarz',
      'Ergebnis: Im Samen ist Stärke nachgewiesen',
    ],
    'Man beginnt mit der Vermutung, führt dann den Versuch durch und hält die Beobachtung fest. Erst am Schluss steht das Ergebnis.',
    'Ein Protokoll trennt das, was man sieht, von dem, was man daraus schließt. So kann jeder den Versuch nachvollziehen und überprüfen.',
  ),
  sf.text(
    'iod-farbe',
    'Welche Farbe zeigt eine Probe, wenn die Iodprobe auf Stärke positiv ist? Schreibe das Farbwort.',
    ['blauschwarz', 'blau-schwarz', 'schwarzblau', 'blau schwarz', 'dunkelblau', 'blauviolett'],
    'Blauschwarz',
    'Stärke bildet mit Iod einen Komplex, der blauschwarz aussieht. Ohne Stärke bleibt die Lösung gelbbraun.',
    'Die Iod-Kaliumiodid-Lösung ist von Natur aus gelbbraun. Erst durch die Einlagerung in die Stärkemoleküle ändert sich die Farbe.',
  ),
  sf.calc(
    'fettmenge',
    'In dieser Aufgabe bestehen Rapssamen zu 40 % aus Fett. Wie viel Gramm Fett stecken in 250 g Rapssamen?',
    100,
    'integer',
    'g',
    '100 g',
    '40 % von 250 g sind 0,40 · 250 g = 100 g.',
    'Rapssamen sind besonders fettreich und werden deshalb zu Öl gepresst. Der genaue Fettanteil hängt von der Sorte ab.',
  ),
  sf.mc(
    'frucht-aufgabe',
    'Wozu dient die Frucht der Pflanze?',
    'Sie schützt die Samen und verbreitet sie',
    ['Sie bildet den Pollen für die Bestäubung', 'Sie nimmt Wasser aus dem Boden auf', 'Sie lockt Insekten zur Bestäubung an'],
    'Die Frucht umgibt die Samen und hilft, dass sie an neue Orte gelangen. Pollen entsteht dagegen in den Staubbeuteln.',
    'Aus einer Blüte entsteht nach der Befruchtung die Frucht. Sie ist ein wichtiger Schritt für die Ausbreitung der Pflanzenart.',
  ),
  sf.match(
    'samen-bau',
    'Welche Aufgabe hat der Teil eines Bohnensamens? Ordne zu. Eine Aufgabe passt zu keinem Teil.',
    ['Samenschale', 'Keimling', 'Keimblätter', 'Keimwurzel'],
    [
      'Schützt den Samen vor Austrocknung und Verletzung',
      'Wächst bei der Keimung zur neuen Pflanze heran',
      'Speichern Nährstoffe für den Start der Keimung',
      'Wird zur ersten Wurzel der jungen Pflanze',
    ],
    'Bildet den Pollen für die Befruchtung',
    'Die Samenschale schützt, die Keimblätter speichern Nährstoffe. Die Keimwurzel wird zur ersten Wurzel und der Keimling wächst zur Pflanze heran.',
    'Ein Samen ist eine Verpackung für eine junge Pflanze mit Vorrat. Dadurch kann er lange ruhen und erst keimen, wenn die Bedingungen günstig sind.',
  ),
  sf.text(
    'fettfleck-material',
    'Auf welches Material wird ein Samen bei der Fettfleckprobe gedrückt oder gerieben? Nenne das Material.',
    ['papier', 'filterpapier', 'schreibpapier', 'butterbrotpapier', 'pergamentpapier'],
    'Papier',
    'Das Fett zieht in das Papier ein und macht es durchscheinend. Papier ist deshalb das Material der Fettfleckprobe.',
    'Die Fettfleckprobe ist ein einfacher Nachweis, den man ohne besondere Chemikalien durchführen kann. Sie wird oft bei Nüssen, Raps oder Sonnenblumenkernen angewendet.',
  ),
  sf.img(
    'bild-bluete-staubblaetter',
    'Beschrifte vier weitere Teile der Blüte. Die Linien zeigen auf die gesuchten Teile.',
    FLOWER_DIAGRAM_ASSET,
    ['staubbeutel', 'staubfaden', 'kelchblatt', 'nektarium'],
    ['Narbe', 'Wurzelhaar'],
    'Im Staubbeutel entsteht der Pollen, der Staubfaden hält ihn. Das Kelchblatt schützt die Knospe und im Nektarium wird Nektar gebildet.',
    'Insekten werden vom Nektar angelockt und streifen dabei Pollen ab. So übertragen sie ihn von Blüte zu Blüte.',
    BLUETE_LINIEN,
  ),
  sf.multi(
    'frucht-aussagen',
    'Welche Aussagen über Früchte sind richtig?',
    ['Aus dem Fruchtknoten entwickelt sich die Frucht', 'Eine Frucht enthält Samen'],
    ['Aus den Kronblättern entwickelt sich die Frucht', 'Jede Frucht ist essbar und süß', 'Samen entstehen aus dem Staubfaden'],
    'Die Frucht entwickelt sich aus dem Fruchtknoten und umschließt die Samen. Viele Früchte, zum Beispiel Eicheln, sind nicht süß und für uns nicht essbar.',
    'Die Fruchtform hängt von der Art ab und passt zur Verbreitung. Süße Früchte locken Tiere an, harte Früchte schützen den Samen.',
  ),
)

// ═══ 2 · Nutzung und Bedeutung der Samenpflanzen ═════════════════════════════

const nu = bank('nutzung-samenpflanzen', 'Wikipedia: Nutzpflanze', 'https://de.wikipedia.org/wiki/Nutzpflanze')

const NUTZUNG = gen(
  nu.match(
    'pflanze-nutzung',
    'Wofür wird die Pflanze genutzt? Ordne zu. Eine Verwendung passt zu keiner Pflanze.',
    ['Weizen', 'Kartoffel', 'Raps', 'Flachs'],
    [
      'Mehl für Brot und Nudeln',
      'Stärkereiche Knollen als Beilage',
      'Öl für die Küche und für Kraftstoff',
      'Fasern für Leinenstoffe',
    ],
    'Milchsaft für Naturkautschuk',
    'Weizen liefert Mehl, die Kartoffel Knollen und der Raps Öl. Aus den Fasern des Flachses wird Leinen gewebt.',
    'Nutzpflanzen liefern Nahrung, Rohstoffe und Heilmittel. Viele Verwendungen sind sehr alt und wurden im Lauf der Zeit verbessert.',
  ),
  nu.classify(
    'nutzgruppen',
    'Nahrung, Rohstoff oder Heilpflanze? Ordne die Pflanzen ihrer wichtigsten Nutzung zu.',
    ['Nahrung', 'Rohstoff', 'Heilpflanze'],
    [
      ['Weizen', 0],
      ['Flachs', 1],
      ['Kamille', 2],
      ['Apfel', 0],
      ['Fichte (Bauholz)', 1],
      ['Spitzwegerich', 2],
    ],
    'Weizen und Apfel dienen der Ernährung. Flachs und die Fichte liefern Rohstoffe, Kamille und Spitzwegerich werden als Heilpflanzen verwendet.',
    'Viele Pflanzen werden auf mehrere Arten genutzt, zum Beispiel als Nahrung und als Heilmittel. Man ordnet sie hier nach ihrer wichtigsten Verwendung.',
  ),
  nu.text(
    'sauerstoff-gas',
    'Welches Gas geben grüne Pflanzen bei der Fotosynthese an die Luft ab, das Menschen und Tiere zum Atmen brauchen?',
    ['sauerstoff', 'o2'],
    'Sauerstoff',
    'Bei der Fotosynthese entsteht neben Traubenzucker auch Sauerstoff. Ein Teil davon gelangt über die Spaltöffnungen in die Luft.',
    'Pflanzen sind für fast alle Lebewesen wichtig, weil sie dieses Gas bereitstellen. Auch Pflanzen selbst atmen, vor allem nachts und in den Wurzeln.',
  ),
  nu.multi(
    'raps-kontra',
    'Auf großen Flächen wird Raps für Speiseöl und Biodiesel angebaut. Welche Aussagen sind Argumente gegen einen sehr starken Anbau?',
    ['Anbauflächen fehlen dann für Nahrungsmittel', 'Dünger und Spritzmittel können Gewässer belasten'],
    ['Raps liefert Öl und kann Erdöl teilweise ersetzen', 'Blühender Raps bietet Bienen Nahrung', 'Die Pflanzen nehmen beim Wachsen Kohlenstoffdioxid auf'],
    'Gegen den starken Anbau spricht, dass Fläche für anderes fehlt und Gewässer belastet werden können. Die übrigen Aussagen nennen Vorteile.',
    'Bei der Beurteilung wägt man Nutzen und Risiken ab. Ein Argument gilt als Pro oder Kontra, je nachdem, ob es für oder gegen die Nutzung spricht.',
  ),
  nu.cause(
    'nutzung-folge',
    'Welche Folge hat die Nutzung? Ordne zu. Eine Folge passt zu keiner Nutzung.',
    [
      ['Ein Wald wird vollständig abgeholzt', 'Lebensraum vieler Tiere geht verloren'],
      ['Auf dem Acker wechseln sich die Pflanzenarten ab', 'Der Boden laugt weniger aus'],
      ['Am Feldrand werden Blühstreifen angelegt', 'Bestäuber finden Nahrung und Unterschlupf'],
    ],
    ['Der Ertrag verdoppelt sich ohne jede Pflege'],
    'Wird ein Wald gerodet, verlieren die Tiere ihr Zuhause. Wechselnde Pflanzen schonen den Boden und Blühstreifen helfen Insekten.',
    'Nutzung kann Lebensräume zerstören oder schonen. Mit überlegtem Anbau lassen sich Erträge und Naturschutz verbinden.',
  ),
  nu.calc(
    'ertrag-kartoffel',
    'Auf 4 Hektar werden 180 Tonnen Kartoffeln geerntet. Wie viele Tonnen sind das je Hektar?',
    45,
    'integer',
    't/ha',
    '45 t je Hektar',
    '180 t : 4 ha = 45 t je Hektar.',
    'Der Ertrag wird meist in Tonnen oder Dezitonnen je Hektar angegeben. So kann man Felder unterschiedlicher Größe vergleichen.',
  ),
  nu.calc(
    'anbauflaeche',
    'Ein Betrieb bewirtschaftet 30 Hektar. Davon sind 40 % mit Getreide bepflanzt. Wie viele Hektar Getreide sind das?',
    12,
    'integer',
    'ha',
    '12 Hektar',
    '40 % von 30 ha sind 0,40 · 30 ha = 12 ha.',
    'Landwirte teilen ihre Fläche auf mehrere Kulturen auf. So verteilen sie das Risiko und schonen den Boden.',
  ),
  nu.sort(
    'korn-zu-brot',
    'Ordne den Weg vom Weizenkorn zum Brot.',
    ['Das Getreide wird geerntet', 'Die Körner werden zu Mehl gemahlen', 'Mehl, Wasser und Hefe werden zu Teig geknetet', 'Der Teig wird gebacken'],
    'Erst wird geerntet, dann gemahlen. Aus dem Mehl wird der Teig und dieser wird zum Brot gebacken.',
    'Getreide ist in vielen Ländern das wichtigste Grundnahrungsmittel. Aus den stärkehaltigen Körnern lassen sich viele Lebensmittel herstellen.',
  ),
  nu.cloze(
    'heilpflanze-luecke',
    'Ergänze den Fachbegriff.',
    'Pflanzen, aus denen Tees und Arzneimittel gewonnen werden, nennt man ___.',
    [['Heilpflanzen', 'Heilpflanze', 'Arzneipflanzen', 'Arzneipflanze']],
    'Heilpflanzen enthalten Wirkstoffe, die gegen Beschwerden helfen können.',
    'Schon vor Jahrhunderten kannten Menschen Pflanzen mit heilender Wirkung. Ihre Wirkstoffe werden heute oft untersucht und in Arzneimitteln eingesetzt.',
  ),
  nu.multi(
    'nachhaltig-nutzen',
    'Welche Maßnahmen machen die Nutzung von Pflanzen nachhaltiger?',
    ['Nicht mehr Holz fällen, als nachwächst', 'Auf dem Acker die Kulturen wechseln'],
    ['Immer mehr Wald in Ackerland umwandeln', 'Möglichst viel Dünger auf die Felder bringen', 'Jede Pflanze auf riesigen Flächen anbauen'],
    'Nachhaltig heißt, dass die Natur sich erholen kann. Das gelingt, wenn man nur so viel nutzt, wie nachwächst, und den Boden schont.',
    'Nachhaltige Nutzung soll auch den nächsten Generationen noch Nahrung und Rohstoffe sichern. Dafür dürfen Lebensräume nicht dauerhaft verbraucht werden.',
  ),
  nu.text(
    'kartoffel-herkunft',
    'Welche Knollenpflanze aus Südamerika wurde in Europa zu einem Grundnahrungsmittel?',
    ['kartoffel', 'die kartoffel', 'erdapfel'],
    'Die Kartoffel',
    'Die Kartoffel kam im 16. Jahrhundert nach Europa. Zunächst wurde sie vor allem als Zierpflanze angebaut.',
    'Ihre Knollen speichern viel Stärke und lassen sich gut lagern. In Notzeiten sicherte sie vielen Menschen das Überleben.',
  ),
  nu.cause(
    'bedeutung-pflanzen',
    'Welche Bedeutung hat das für Mensch und Natur? Ordne zu. Eine Folge passt zu keiner Aussage.',
    [
      ['Grüne Pflanzen betreiben Fotosynthese', 'Sie liefern Sauerstoff und den Baustoff Traubenzucker'],
      ['Wiesen und Wälder bieten Nahrung und Verstecke', 'Viele Tiere finden hier ihren Lebensraum'],
      ['Wurzeln halten den Boden fest', 'Bei Regen wird weniger Erde weggespült'],
    ],
    ['Pflanzen geben nachts mehr Sauerstoff ab als am Tag'],
    'Pflanzen sind Grundlage der Nahrungsketten und schützen auch den Boden. Ihre Wurzeln festigen die Erde und verhindern Abtragung.',
    'Pflanzen erfüllen viele Aufgaben zugleich: Sie ernähren Lebewesen, schaffen Lebensräume und schützen den Boden. Deshalb ist ihr Verlust für die Natur besonders folgenreich.',
  ),
  nu.mc(
    'eiweiss-liefernd',
    'Welche Nutzpflanze liefert besonders eiweißreiche Samen?',
    'Die Erbse',
    ['Der Reis', 'Die Zuckerrübe', 'Die Kartoffel'],
    'Erbsen gehören zu den Hülsenfrüchtlern, deren Samen viel Eiweiß enthalten. Reis und Kartoffel liefern vor allem Stärke.',
    'Hülsenfrüchte sind eine wichtige pflanzliche Eiweißquelle. Auf ihren Wurzeln leben Knöllchenbakterien, die Stickstoff aus der Luft nutzbar machen.',
  ),
  nu.match(
    'heilpflanzen',
    'Welche Anwendung gehört zu welcher Heilpflanze? Ordne zu. Eine Anwendung passt zu keiner Pflanze.',
    ['Kamille', 'Salbei', 'Baldrian', 'Arnika'],
    [
      'Tee bei Magen- und Darmbeschwerden',
      'Tee zum Gurgeln bei Halsschmerzen',
      'Wurzelauszug, der beruhigend wirkt',
      'Salbe bei Prellungen und blauen Flecken',
    ],
    'Gemüse mit viel Stärke',
    'Kamille wirkt entzündungshemmend im Magen-Darm-Bereich, Salbei wird bei Halsschmerzen genutzt. Baldrian beruhigt und Arnika wird für Salben genommen.',
    'Auch Heilpflanzen sollte man nur nach Anleitung verwenden, weil ihre Wirkstoffe in zu hoher Menge schaden können. Einige Arten sind geschützt und dürfen nicht gesammelt werden.',
  ),
  nu.mc(
    'nachwachsender-rohstoff',
    'Was ist ein nachwachsender Rohstoff?',
    'Ein Rohstoff, der von Pflanzen neu gebildet wird',
    ['Ein Rohstoff, der tief im Boden lagert', 'Ein Rohstoff, der nur einmal vorkommt', 'Ein Rohstoff, der aus Gestein gewonnen wird'],
    'Holz oder Flachs wachsen immer wieder nach und können deshalb mehrfach geerntet werden. Erdöl und Kohle sind dagegen irgendwann aufgebraucht.',
    'Nachwachsende Rohstoffe stammen von Pflanzen oder Tieren. Ihre Nutzung ist nur dauerhaft möglich, wenn nicht mehr entnommen wird, als nachwächst.',
  ),
)

// ═══ 3 · Zerlegen einer Blüte, Lupe, Zeichnen ════════════════════════════════

const bz = bank('bluete-zerlegen-lupe-zeichnen', 'Wikipedia: Blüte', 'https://de.wikipedia.org/wiki/Blüte')

const BLUETE_ZERLEGEN = gen(
  bz.img(
    'bild-teile-schema',
    'Du hast eine Blüte zerlegt. Beschrifte vier Teile auf dem Schema.',
    FLOWER_DIAGRAM_ASSET,
    ['narbe', 'kronblatt', 'fruchtknoten', 'bluetenstiel'],
    ['Keimblatt', 'Blattspreite'],
    'Die Narbe fängt den Pollen auf, die Kronblätter sind oft bunt. Im Fruchtknoten liegen die Samenanlagen und der Blütenstiel trägt die Blüte.',
    'Beim Zerlegen kann man die Teile der Blüte einzeln betrachten. Das Schema hilft, jedes Teil seinem Platz in der Blüte zuzuordnen.',
    BLUETE_LINIEN,
  ),
  bz.img(
    'bild-teile-innen',
    'Beschrifte weitere vier Teile der Blüte auf dem Schema.',
    FLOWER_DIAGRAM_ASSET,
    ['staubbeutel', 'staubfaden', 'kelchblatt', 'nektarium'],
    ['Narbe', 'Samenschale'],
    'Der Staubbeutel sitzt auf dem Staubfaden. Das Kelchblatt umgibt die Blüte von außen und im Nektarium wird Nektar gebildet.',
    'Staubfaden und Staubbeutel bilden zusammen das Staubblatt. Es ist der männliche Teil der Blüte.',
    BLUETE_LINIEN,
  ),
  bz.sort(
    'zerlegen-reihenfolge',
    'In welcher Reihenfolge findest du die Teile, wenn du eine Blüte von außen nach innen zerlegst?',
    ['Kelchblätter abzupfen', 'Kronblätter abzupfen', 'Staubblätter abtrennen', 'Das Fruchtblatt mit dem Fruchtknoten bleibt übrig'],
    'Man arbeitet von außen nach innen. Zuerst liegen die Kelchblätter, dann die Kronblätter und die Staubblätter. In der Mitte sitzt das Fruchtblatt.',
    'Die Blütenteile stehen in Kreisen umeinander. Die äußeren Kreise schützen und locken an, die inneren dienen der Fortpflanzung.',
  ),
  bz.multi(
    'zeichenregeln',
    'Welche Regeln gelten für eine saubere Naturzeichnung?',
    ['Mit Bleistift zeichnen', 'Beschriftungslinien gerade ziehen und nicht kreuzen', 'Titel und Größenangabe notieren'],
    ['Mit Filzstift zeichnen, damit es kräftig aussieht', 'Beschriftungslinien kreuz und quer über das Bild ziehen'],
    'Mit Bleistift lässt sich Falsches ausradieren. Gerade, sich nicht kreuzende Linien machen die Zeichnung übersichtlich, Titel und Größe machen sie verständlich.',
    'Eine Naturzeichnung soll nüchtern zeigen, was man wirklich sieht. Sie ist keine Kunstzeichnung, sondern ein Arbeitsmittel, das andere lesen können.',
  ),
  bz.calc(
    'vergroesserung',
    'Eine Narbe ist in Wirklichkeit 2 mm breit. In deiner Zeichnung ist sie 10 mm breit. Um das Wievielfache hast du sie vergrößert?',
    5,
    'integer',
    '-fach',
    '5-fach',
    '10 mm : 2 mm = 5. Die Zeichnung ist 5-fach vergrößert.',
    'Den Vergrößerungsfaktor berechnet man als Größe in der Zeichnung geteilt durch die wirkliche Größe. Man schreibt ihn neben die Zeichnung, damit andere die echte Größe erkennen.',
  ),
  bz.calc(
    'zeichnung-laenge',
    'Ein Staubbeutel ist 3 mm lang. Du zeichnest ihn 4-fach vergrößert. Wie lang ist er in deiner Zeichnung?',
    12,
    'integer',
    'mm',
    '12 mm',
    '3 mm · 4 = 12 mm.',
    'Bei einer vergrößerten Zeichnung wird jede Länge mit demselben Faktor multipliziert. Dadurch bleiben die Größenverhältnisse erhalten.',
  ),
  bz.match(
    'teil-aufgabe',
    'Welche Aufgabe hat der Blütenteil? Ordne zu. Eine Aufgabe passt zu keinem Teil.',
    ['Kelchblatt', 'Kronblatt', 'Staubbeutel', 'Fruchtknoten'],
    [
      'Schützt die Blüte als Knospe',
      'Lockt Insekten durch Farbe an',
      'Bildet und enthält den Pollen',
      'Enthält die Samenanlagen',
    ],
    'Nimmt Wasser aus dem Boden auf',
    'Das Kelchblatt schützt die Knospe, das Kronblatt lockt an. Der Staubbeutel enthält Pollen und der Fruchtknoten die Samenanlagen.',
    'Jeder Teil der Blüte hat eine eigene Aufgabe. Zusammen sorgen sie für Schutz, Anlockung, Bestäubung und Samenbildung.',
  ),
  bz.classify(
    'blueten-rollen',
    'Männlich, weiblich oder Schutz und Anlockung? Ordne die Blütenteile zu.',
    ['Männlicher Teil', 'Weiblicher Teil', 'Schutz und Anlockung'],
    [
      ['Staubbeutel', 0],
      ['Staubfaden', 0],
      ['Narbe', 1],
      ['Fruchtknoten', 1],
      ['Kronblatt', 2],
      ['Kelchblatt', 2],
    ],
    'Staubfaden und Staubbeutel gehören zum männlichen Staubblatt. Narbe und Fruchtknoten gehören zum weiblichen Fruchtblatt, Kelch und Krone schützen und locken an.',
    'In einer Zwitterblüte sind männliche und weibliche Teile vereint. Andere Arten haben getrennte männliche und weibliche Blüten.',
  ),
  bz.mc(
    'lupe-benutzung',
    'Wie benutzt du eine Lupe richtig, um ein Objekt scharf zu sehen?',
    'Lupe dicht vor das Auge halten und das Objekt heranführen, bis es scharf ist',
    [
      'Das Objekt dicht vors Auge halten und die Lupe davor hin und her schieben',
      'Die Lupe weit weg vom Auge halten und das Objekt auf das Glas drücken',
      'Die Lupe auf den Tisch legen und aus großer Entfernung schauen',
    ],
    'Man hält die Lupe nah am Auge und bewegt das Objekt, bis das Bild scharf ist. Wer die Lupe weit weg hält, sieht kein scharfes Bild.',
    'Eine Lupe ist eine Sammellinse und vergrößert nur, wenn das Objekt im richtigen Abstand zur Linse liegt. Dieser Abstand wird durch Heranführen oder Wegbewegen des Objekts gefunden.',
  ),
  bz.text(
    'staubblatt-oben',
    'Wie heißt der obere Teil des Staubblatts, in dem der Pollen entsteht?',
    ['staubbeutel', 'der staubbeutel', 'anthere'],
    'Staubbeutel',
    'Der Staubbeutel sitzt am Ende des Staubfadens. Wenn er reif ist, öffnet er sich und gibt den Pollen frei.',
    'Zusammen mit dem Faden darunter bildet er das Staubblatt. Die Zahl der Staubblätter ist bei den Pflanzenfamilien oft ein Erkennungsmerkmal.',
  ),
  bz.cause(
    'zeichenregel-grund',
    'Welchen Nutzen hat die Regel? Ordne zu. Ein Nutzen passt zu keiner Regel.',
    [
      ['Du beschriftest mit Linien neben dem Bild', 'Die Zeichnung bleibt übersichtlich'],
      ['Du schreibst die Vergrößerung dazu', 'Andere können die wirkliche Größe berechnen'],
      ['Du zeichnest mit Bleistift', 'Fehler lassen sich verbessern'],
    ],
    ['Das Objekt wächst beim Zeichnen weiter'],
    'Jede Regel hat einen Grund: Linien halten das Bild frei, die Größenangabe macht die Zeichnung vergleichbar. Bleistift erlaubt Korrekturen.',
    'Naturzeichnungen sind Messdokumente. Deshalb folgen sie festen Regeln, damit sie jeder lesen und nachvollziehen kann.',
  ),
  bz.sort(
    'zeichnen-schritte',
    'Ordne die Schritte beim Anfertigen einer Naturzeichnung.',
    [
      'Das Objekt genau betrachten',
      'Den Umriss mit Bleistift vorzeichnen',
      'Einzelheiten ergänzen',
      'Beschriftungslinien ziehen und die Teile benennen',
      'Titel und Vergrößerung dazuschreiben',
    ],
    'Man schaut erst genau hin, zeichnet dann den Umriss und die Einzelheiten. Zum Schluss folgen Beschriftung, Titel und Größenangabe.',
    'Wer erst genau beobachtet, zeichnet sorgfältiger. Eine gute Zeichnung entsteht Schritt für Schritt vom Groben zum Feinen.',
  ),
  bz.cloze(
    'kelch-krone',
    'Ergänze die Fachbegriffe.',
    'Die äußeren, oft grünen Blätter der Blüte heißen ___, die inneren, meist bunten heißen ___.',
    [['Kelchblätter', 'Kelchblatt', 'Kelch'], ['Kronblätter', 'Kronblatt', 'Krone']],
    'Außen liegen die Kelchblätter, innen die Kronblätter.',
    'Kelch und Krone bilden zusammen die Blütenhülle. Bei manchen Pflanzen, zum Beispiel der Tulpe, sehen beide Kreise gleich aus.',
  ),
  bz.mc(
    'pinzette-aufgabe',
    'Wozu verwendest du beim Zerlegen einer Blüte eine Pinzette?',
    'Um kleine Teile vorsichtig abzulösen',
    ['Um die Blüte stärker einzufärben', 'Um den Pollen abzuwiegen und zu zählen', 'Um das Bild der Blüte zu vergrößern'],
    'Mit der Pinzette lassen sich zarte Teile greifen, ohne sie zu zerdrücken.',
    'Zum Präparieren braucht man ruhige Hände und passende Werkzeuge. Pinzette, Nadel und Lupe gehören zur Grundausstattung.',
  ),
  bz.calc(
    'blattzahl',
    'Eine Kirschblüte hat 5 Kelchblätter und 5 Kronblätter. Wie viele Blätter sind das in den beiden äußeren Kreisen zusammen?',
    10,
    'integer',
    'Blätter',
    '10 Blätter',
    '5 + 5 = 10.',
    'Die Zahl der Blütenteile ist bei vielen Pflanzenfamilien festgelegt. Bei Rosengewächsen findet man häufig fünf Kelch- und fünf Kronblätter.',
  ),
  bz.text(
    'fruchtknoten-wort',
    'Wie heißt der untere, oft verdickte Teil des Fruchtblatts, in dem später die Samen heranreifen?',
    ['fruchtknoten', 'der fruchtknoten'],
    'Fruchtknoten',
    'Im Fruchtknoten sind die Samenanlagen eingeschlossen. Nach der Befruchtung wächst er zur Frucht heran.',
    'Das Fruchtblatt besteht aus diesem Teil, dem Griffel und der Narbe. Beim Zerlegen einer Blüte bleibt es als Letztes übrig.',
  ),
)

// ═══ 4 · Pflanzenfamilien als Kultur- und Wildpflanzen ═══════════════════════

const kw = bank('kultur-wildpflanzen-familien', 'Wikipedia: Pflanzenfamilie', 'https://de.wikipedia.org/wiki/Familie_(Biologie)')

/** Bestimmungsschlüssel für vier Familien (Blüte → Blütenform → Kronblätter). */
const FAMILIEN_KEY: Pick<IdKeyTaskInput, 'couplets' | 'taxa'> = {
  couplets: [
    {
      id: '1',
      feature: 'Blüte',
      a: { text: 'Blüten unscheinbar, ohne bunte Kronblätter, in Ährchen', value: 'unscheinbar', taxon: 'graeser' },
      b: { text: 'Blüten mit auffälligen, bunten Kronblättern', value: 'auffällig', goto: '2' },
    },
    {
      id: '2',
      feature: 'Blütenform',
      a: { text: 'Blüte schmetterlingsförmig mit Fahne, Flügeln und Schiffchen', value: 'schmetterlingsförmig', taxon: 'schmetterling' },
      b: { text: 'Blüte regelmäßig, die Kronblätter sind gleich geformt', value: 'regelmäßig', goto: '3' },
    },
    {
      id: '3',
      feature: 'Kronblätter',
      a: { text: 'Vier Kronblätter stehen über Kreuz', value: 'vier', taxon: 'kreuz' },
      b: { text: 'Fünf Kronblätter und viele Staubblätter', value: 'fünf', taxon: 'rosen' },
    },
  ],
  taxa: [
    {
      id: 'kreuz',
      label: 'Kreuzblütler',
      description: 'Ein Feld voller leuchtend gelber Blüten. Jede Blüte hat vier Kronblätter, die wie ein Kreuz angeordnet sind. Später wachsen schmale, lange Früchte.',
      traits: { Blüte: 'auffällig', Blütenform: 'regelmäßig', Kronblätter: 'vier' },
    },
    {
      id: 'rosen',
      label: 'Rosengewächse',
      description: 'Ein Strauch am Wegrand mit rosa Blüten. Jede Blüte hat fünf Kronblätter und in der Mitte einen dichten Kranz aus Staubblättern. Später reifen rote Früchte.',
      traits: { Blüte: 'auffällig', Blütenform: 'regelmäßig', Kronblätter: 'fünf' },
    },
    {
      id: 'schmetterling',
      label: 'Schmetterlingsblütler',
      description: 'Eine Kletterpflanze mit Ranken. Ihre Blüten haben eine aufrechte Fahne, seitliche Flügel und ein Schiffchen. Später wachsen Schoten mit runden Samen.',
      traits: { Blüte: 'auffällig', Blütenform: 'schmetterlingsförmig' },
    },
    {
      id: 'graeser',
      label: 'Süßgräser',
      description: 'Eine Pflanze mit hohlem Halm und langen, schmalen Blättern. Die kleinen Blüten sitzen in Ährchen und haben keine bunten Kronblätter.',
      traits: { Blüte: 'unscheinbar' },
    },
  ],
}

const KULTUR_WILD = gen(
  kw.classify(
    'art-familie',
    'Zu welcher Pflanzenfamilie gehört die Art? Ordne zu.',
    ['Kreuzblütler', 'Rosengewächse', 'Schmetterlingsblütler', 'Süßgräser'],
    [
      ['Winterraps', 0],
      ['Apfelbaum', 1],
      ['Gartenerbse', 2],
      ['Weizen', 3],
      ['Hirtentäschelkraut', 0],
      ['Rotklee', 2],
    ],
    'Raps und Hirtentäschel haben vier Kronblätter über Kreuz. Der Apfelbaum ist ein Rosengewächs, Erbse und Rotklee tragen Schmetterlingsblüten und der Weizen ist ein Süßgras.',
    'Pflanzenfamilien fassen Arten mit ähnlichem Blütenbau zusammen. Bei Kulturpflanzen findet man oft Verwandte unter den Wildpflanzen.',
  ),
  kw.match(
    'familie-merkmal',
    'Welches Merkmal gehört zu welcher Familie? Ordne zu. Ein Merkmal passt zu keiner dieser Familien.',
    ['Kreuzblütler', 'Rosengewächse', 'Schmetterlingsblütler', 'Süßgräser'],
    [
      'Vier Kronblätter stehen über Kreuz',
      'Fünf Kronblätter und viele Staubblätter',
      'Schmetterlingsblüte und Frucht als Hülse',
      'Hohler Halm und unscheinbare Blüten in Ährchen',
    ],
    'Blütenstand aus Zungen- und Röhrenblüten',
    'Typisch sind die kreuzförmige Krone der Kreuzblütler, die fünfzählige Blüte der Rosengewächse und die Schmetterlingsblüte. Süßgräser haben Halme mit Ährchen.',
    'Das Merkmal mit Zungen- und Röhrenblüten gehört zu den Korbblütlern, etwa der Sonnenblume. Solche Unterschiede nutzt man beim Bestimmen.',
  ),
  kw.classify(
    'kultur-wild',
    'Kulturpflanze oder Wildpflanze? Ordne zu.',
    ['Kulturpflanze', 'Wildpflanze'],
    [
      ['Saat-Weizen', 0],
      ['Acker-Senf', 1],
      ['Gartenerdbeere', 0],
      ['Wald-Erdbeere', 1],
      ['Winterraps', 0],
      ['Wiesen-Fuchsschwanz', 1],
    ],
    'Weizen, Gartenerdbeere und Raps werden angebaut. Acker-Senf, Wald-Erdbeere und Wiesen-Fuchsschwanz wachsen ohne gezielte Aussaat an natürlichen Standorten.',
    'Kulturpflanzen wurden vom Menschen ausgewählt und weitergezüchtet. Wildpflanzen wachsen ohne Zutun des Menschen und sichern die Vielfalt der Natur.',
  ),
  kw.match(
    'kultur-wildform',
    'Welche Wildform steht am Anfang der Kulturpflanze? Ordne zu. Eine Wildform passt zu keiner Kulturpflanze.',
    ['Süßkirsche', 'Möhre', 'Zuckerrübe'],
    ['Vogelkirsche', 'Wilde Möhre', 'Wilde Rübe am Meeresstrand'],
    'Wiesen-Schaumkraut',
    'Aus der Vogelkirsche wurde die Süßkirsche gezüchtet. Auch Möhre und Zuckerrübe gehen auf wilde Verwandte zurück.',
    'Wildformen tragen Erbanlagen, die für die Züchtung wertvoll sind, zum Beispiel für Krankheitsresistenz. Deshalb ist es wichtig, sie zu schützen.',
  ),
  kw.key(
    'schluessel-raps',
    'Ein Bestimmungsschlüssel führt mit Ja-Nein-Entscheidungen zu einer Art oder Familie. Dabei prüft man immer nur ein Merkmal auf einmal.',
    {
      question: 'Bestimme mit dem Schlüssel, zu welcher Familie das Fundstück gehört.',
      mode: 'walk',
      couplets: FAMILIEN_KEY.couplets,
      taxa: FAMILIEN_KEY.taxa,
      specimen: 'kreuz',
      solution: 'Weg 1b → 2b → 3a: Kreuzblütler',
      explanation:
        'Die Blüten sind auffällig (1b) und regelmäßig gebaut (2b). Mit vier Kronblättern über Kreuz (3a) endet der Schlüssel bei den Kreuzblütlern.',
    },
  ),
  kw.key(
    'schluessel-erbse',
    'Bei dieser Familie wächst nach der Blüte eine Hülse mit mehreren Samen. Viele Arten leben mit Knöllchenbakterien zusammen, die Stickstoff aus der Luft binden.',
    {
      question: 'Ein weiteres Fundstück wird mit demselben Schlüssel bestimmt. Welche Familie ergibt sich?',
      mode: 'walk',
      couplets: FAMILIEN_KEY.couplets,
      taxa: FAMILIEN_KEY.taxa,
      specimen: 'schmetterling',
      solution: 'Weg 1b → 2a: Schmetterlingsblütler',
      explanation: 'Die Blüten sind auffällig (1b) und schmetterlingsförmig (2a). Damit endet der Schlüssel bei den Schmetterlingsblütlern.',
    },
  ),
  kw.img(
    'bild-bluete',
    'Rosengewächse haben einen Grundbau wie im Schema. Beschrifte die vier Teile.',
    FLOWER_DIAGRAM_ASSET,
    ['narbe', 'kronblatt', 'fruchtknoten', 'bluetenstiel'],
    ['Blattspreite', 'Keimblatt'],
    'Auf der Narbe landet der Pollen, die Kronblätter fallen auf. Der Fruchtknoten enthält die Samenanlagen und der Blütenstiel trägt die Blüte.',
    'Die Familien unterscheiden sich in der Zahl und Gestalt der Blütenteile, nicht im Grundbau. Das Schema zeigt eine typische Blüte.',
    BLUETE_LINIEN,
  ),
  kw.multi(
    'kreuzbluetler-merkmale',
    'Welche Merkmale passen zu den Kreuzblütlern?',
    ['Vier Kronblätter stehen über Kreuz', 'Die Frucht ist eine Schote oder ein Schötchen'],
    ['Die Blüte ist schmetterlingsförmig', 'Die Frucht ist eine Hülse', 'Der Halm ist hohl und knotig'],
    'Kreuzblütler erkennt man an der Blüte mit vier Kronblättern. Ihre Früchte sind Schoten oder Schötchen. Hülse und Schmetterlingsblüte gehören zu einer anderen Familie.',
    'Zu den Kreuzblütlern zählen Raps, Kohl und Senf. Viele von ihnen enthalten Senföle, die scharf schmecken.',
  ),
  kw.mc(
    'huelse',
    'Welche Frucht bilden Erbse und Bohne?',
    'Eine Hülse',
    ['Eine Schote', 'Eine Beere', 'Eine Nuss'],
    'Erbse und Bohne sind Schmetterlingsblütler, deren Frucht eine Hülse ist. Die Schote ist ein Merkmal der Kreuzblütler.',
    'Hülsen öffnen sich oft an zwei Nähten und geben die Samen frei. Man nennt solche Pflanzen auch Hülsenfrüchtler.',
  ),
  kw.cause(
    'wildpflanzen-schutz',
    'Was bewirkt die Maßnahme für Wildpflanzen? Ordne zu. Eine Folge passt zu keiner Maßnahme.',
    [
      ['Wiesen werden sehr früh und sehr oft gemäht', 'Viele Wildblumen kommen nicht zum Blühen und Samenbilden'],
      ['Äcker werden bis zum Rand gepflügt und gespritzt', 'Ackerwildkräuter wie die Kornblume verschwinden'],
      ['Am Feldrand wird ein Blühstreifen angelegt', 'Wildpflanzen und Insekten finden Platz'],
    ],
    ['Alle Wildpflanzen wachsen dann schneller'],
    'Wer zu oft mäht, nimmt den Pflanzen die Chance auf Samen. Ein Blühstreifen schafft dagegen Lebensraum für Pflanzen und Insekten.',
    'Viele Ackerwildkräuter sind selten geworden, weil ihre Lebensräume verschwinden. Deshalb stehen manche unter Naturschutz.',
  ),
  kw.cloze(
    'gras-luecke',
    'Ergänze den Satz.',
    'Gräser haben einen hohlen ___ und unscheinbare Blüten, die vom ___ bestäubt werden.',
    [['Halm'], ['Wind']],
    'Der hohle Halm ist durch Knoten verstärkt. Gräser brauchen keine bunten Blüten, weil sie nicht von Insekten bestäubt werden.',
    'Süßgräser bilden ihre Blüten in Ährchen. Zu ihnen zählen alle Getreidearten und viele Wiesengräser.',
  ),
  kw.text(
    'fabaceae-name',
    'Zu welcher Pflanzenfamilie gehören Erbse, Bohne und Klee?',
    ['schmetterlingsblütler', 'hülsenfrüchtler', 'schmetterlingsblütengewächse', 'fabaceae'],
    'Schmetterlingsblütler',
    'Diese Pflanzen haben eine besondere Blütenform mit Fahne, Flügeln und Schiffchen. Ihre Früchte sind Hülsen.',
    'Die Familie ist für die Landwirtschaft wichtig, weil sie den Boden mit Stickstoff anreichert. Außerdem liefert sie eiweißreiche Nahrung und Futter.',
  ),
  kw.mc(
    'getreide',
    'Welche Pflanzen gehören zu den Süßgräsern?',
    'Weizen und Roggen',
    ['Raps und Senf', 'Apfel und Birne', 'Erbse und Linse'],
    'Weizen und Roggen sind Getreide und damit Süßgräser. Die anderen Paare gehören zu den Kreuzblütlern, den Rosengewächsen und den Schmetterlingsblütlern.',
    'Getreide liefert uns Mehl für Brot und Nudeln. Seine Körner sind die Früchte des Grases.',
  ),
  kw.match(
    'rosen-nutzung',
    'Welche Frucht oder Nutzung gehört zu welchem Rosengewächs? Ordne zu. Eine Aussage passt zu keinem Rosengewächs.',
    ['Apfel', 'Walderdbeere', 'Wildrose', 'Schlehe'],
    [
      'Frucht mit Kerngehäuse und Kernen',
      'Rote Sammelfrucht mit Nüsschen außen',
      'Rote Hagebutten für Tee und Marmelade',
      'Blauschwarze Steinfrüchte, aus denen Likör gemacht wird',
    ],
    'Gelbe Schoten mit Senföl',
    'Der Apfel hat ein Kerngehäuse, die Erdbeere trägt ihre Nüsschen außen. Hagebutten wachsen an der Wildrose und Schlehen sind Steinfrüchte.',
    'Rosengewächse liefern viel Obst. Die Früchte unterscheiden sich im Bau, die Blüte ähnelt sich dagegen stark.',
  ),
  kw.calc(
    'weizen-ertrag',
    'Auf 5 Hektar werden 40 Tonnen Weizen geerntet. Wie viele Tonnen sind das je Hektar?',
    8,
    'integer',
    't/ha',
    '8 t je Hektar',
    '40 t : 5 ha = 8 t je Hektar.',
    'Weizen ist in Deutschland eine der wichtigsten Kulturpflanzen. Der Ertrag hängt von Sorte, Boden und Wetter ab.',
  ),
  kw.multi(
    'wildpflanzen-regeln',
    'Welche Verhaltensregeln helfen beim Schutz von Wildpflanzen?',
    ['Geschützte Arten nicht pflücken oder ausgraben', 'Auf den Wegen bleiben und Blumen stehen lassen'],
    ['Seltene Blumen als Strauß mitnehmen', 'Wildpflanzen im Garten einpflanzen', 'Blüten abpflücken, damit sie nachwachsen'],
    'Geschützte Pflanzen dürfen nicht entnommen werden. Wer auf den Wegen bleibt und Blumen stehen lässt, schont die Bestände.',
    'Viele Wildpflanzen brauchen ihre Blüten, um Samen zu bilden. Werden sie gepflückt, fehlen die Nachkommen.',
  ),
)

// ═══ 5 · Samen- und Sporenpflanzen im Vergleich ══════════════════════════════

const ss = bank('samen-sporenpflanzen-vergleich', 'Wikipedia: Sporenpflanzen', 'https://de.wikipedia.org/wiki/Sporenpflanzen')

const SAMEN_SPOREN = gen(
  ss.classify(
    'merkmal-zuordnen',
    'Samenpflanze oder Sporenpflanze? Ordne das Merkmal zu.',
    ['Samenpflanzen', 'Sporenpflanzen'],
    [
      ['Bildet Samen mit Keimling und Nährstoffvorrat', 0],
      ['Vermehrt sich durch einzellige Sporen', 1],
      ['Ein Pollenschlauch bringt die Spermienzelle zur Eizelle', 0],
      ['Die Spermienzellen schwimmen im Wasserfilm zur Eizelle', 1],
      ['Bildet Blüten oder Zapfen', 0],
    ],
    'Samenpflanzen bilden Blüten oder Zapfen und Samen. Moose und Farne brauchen für die Befruchtung Wasser, weil die Spermienzellen zur Eizelle schwimmen.',
    'Samenpflanzen sind bei der Befruchtung nicht auf Wasser angewiesen. Das half ihnen, auch trockene Lebensräume zu erobern.',
  ),
  ss.match(
    'beispiel-merkmal',
    'Welches Erkennungszeichen gehört zu welcher Pflanzengruppe? Ordne zu. Ein Zeichen passt zu keiner Gruppe.',
    ['Moos', 'Farn', 'Schachtelhalm', 'Nadelbaum'],
    [
      'Kleine Pflänzchen mit einer Sporenkapsel auf einem dünnen Stiel',
      'Gefiederte Wedel mit Sporenhäufchen auf der Unterseite',
      'Aufrechte Triebe mit quirlständigen, dünnen Ästchen',
      'Zapfen mit Samen zwischen den Schuppen',
    ],
    'Blüte mit Fruchtknoten und Nektar',
    'Moose bilden Kapseln auf Stielen, Farne tragen Sporenhäufchen und Schachtelhalme haben quirlige Triebe. Nadelbäume bilden Zapfen mit Samen.',
    'Die Gruppen lassen sich an ihrem Aussehen und ihren Fortpflanzungsorganen unterscheiden. Auch Schachtelhalme bilden Sporen, aber an besonderen Ähren.',
  ),
  ss.sort(
    'farn-entwicklung',
    'Ordne die Entwicklung eines Farns.',
    [
      'Sporen fallen auf feuchten Boden',
      'Aus einer Spore wächst ein kleiner, herzförmiger Vorkeim',
      'Spermienzellen schwimmen im Wasserfilm zur Eizelle',
      'Aus der befruchteten Eizelle wächst eine junge Farnpflanze',
    ],
    'Aus der Spore entsteht zuerst der Vorkeim. Auf ihm findet die Befruchtung statt, danach wächst der neue Farn.',
    'Farne wechseln zwischen zwei Generationen. Die kleine Vorkeimgeneration lebt nur kurz auf dem Boden und trägt die Geschlechtszellen.',
  ),
  ss.multi(
    'samen-spore-aussagen',
    'Welche Aussagen über Samen und Sporen sind richtig?',
    ['Ein Samen enthält einen Keimling mit Nährstoffvorrat', 'Eine Spore besteht aus einer einzigen Zelle'],
    ['Sporen enthalten einen Keimling mit Keimblättern', 'Samen bestehen aus einer einzigen Zelle', 'Sporen entstehen in Blüten'],
    'Im Samen liegt ein fertiger Keimling mit Vorrat. Eine Spore ist dagegen nur eine einzelne Zelle und enthält keinen Vorrat in dieser Menge.',
    'Deshalb brauchen Sporen feuchte Orte, um zu wachsen. Samen können dank ihres Vorrats auch an trockeneren Stellen keimen.',
  ),
  ss.cause(
    'wasser-befruchtung',
    'Was folgt daraus? Ordne zu. Eine Folge passt zu keiner Aussage.',
    [
      ['Ein Moos wächst an einer trockenen Mauer, es regnet lange nicht', 'Die Befruchtung kann nicht stattfinden'],
      ['Bei Kiefern trägt der Wind den Pollen zur Samenanlage', 'Wasser ist für die Befruchtung nicht nötig'],
      ['Torfmoose speichern viel Wasser', 'Moore bleiben dauerhaft nass'],
    ],
    ['Alle Moose bilden Samen'],
    'Moose brauchen Wasser, damit die Spermienzellen zur Eizelle schwimmen können. Kiefern übertragen den Pollen mit dem Wind und sind unabhängig von Wasser.',
    'Die Wasserabhängigkeit erklärt, warum Moose und Farne oft an feuchten Orten wachsen. Samenpflanzen haben dieses Problem überwunden.',
  ),
  ss.mc(
    'torf',
    'Welche Pflanzen bilden den Torf in Mooren?',
    'Torfmoose',
    ['Wurmfarne', 'Schachtelhalme', 'Nadelbäume'],
    'Torfmoose wachsen oben weiter, während ihre unteren Teile absterben. Dort bleiben sie unter Wasser und ohne Sauerstoff erhalten und werden zu Torf.',
    'Torf entsteht sehr langsam, nur etwa einen Millimeter pro Jahr. Deshalb lässt sich abgebauter Torf in überschaubarer Zeit nicht ersetzen.',
  ),
  ss.match(
    'bedeutung',
    'Welche Bedeutung gehört zu welchem Vorkommen? Ordne zu. Eine Aussage passt zu keinem Vorkommen.',
    ['Torf', 'Steinkohle', 'Nadelholz', 'Ackerschachtelhalm'],
    [
      'Entsteht aus abgestorbenen Moosen im Moor',
      'Entstand vor über 300 Millionen Jahren aus Sumpfwäldern',
      'Wird zum Bauen und für Möbel genutzt',
      'Wird als Tee traditionell als Heilmittel verwendet',
    ],
    'Wird zu Salatöl gepresst',
    'Torf entsteht in Mooren, Steinkohle stammt aus Pflanzen der Urzeit. Nadelholz ist ein Baustoff und Schachtelhalmkraut wird als Heilpflanze genutzt.',
    'Sporen- und Samenpflanzen haben beide große Bedeutung für den Menschen. Sie liefern Brennstoffe, Baumaterial und Heilmittel.',
  ),
  ss.classify(
    'nacktsamer',
    'Nacktsamer oder Bedecktsamer? Ordne die Pflanzen zu.',
    ['Nacktsamer', 'Bedecktsamer'],
    [
      ['Kiefer', 0],
      ['Tulpe', 1],
      ['Fichte', 0],
      ['Rotbuche', 1],
      ['Lärche', 0],
      ['Raps', 1],
    ],
    'Kiefer, Fichte und Lärche tragen ihre Samen frei auf den Zapfenschuppen. Tulpe, Rotbuche und Raps sind Bedecktsamer, ihre Samen liegen im Fruchtknoten.',
    'Bei Nacktsamern liegen die Samenanlagen offen auf den Zapfenschuppen. Bei Bedecktsamern sind sie im Fruchtknoten eingeschlossen.',
  ),
  ss.text(
    'spore-wort',
    'Wie heißen die winzigen, meist einzelligen Verbreitungseinheiten von Moosen und Farnen?',
    ['sporen', 'spore', 'die sporen'],
    'Sporen',
    'Sie werden in großer Zahl gebildet und vom Wind verbreitet. Aus einer einzelnen von ihnen kann bei guten Bedingungen eine neue Pflanze entstehen.',
    'Weil sie so klein und leicht sind, können sie weit fliegen. Dabei kommen nur wenige an einen Ort, an dem sie keimen können.',
  ),
  ss.cloze(
    'vermehrung-luecke',
    'Ergänze die Fachbegriffe.',
    'Samenpflanzen vermehren sich durch ___, Moose und Farne durch ___.',
    [['Samen'], ['Sporen', 'Spore']],
    'Samen und Sporen sind die Verbreitungseinheiten der beiden Pflanzengruppen.',
    'Der Samen enthält bereits eine junge Pflanze, die Spore ist dagegen nur eine Zelle. Das macht Samenpflanzen robuster.',
  ),
  ss.mc(
    'sporen-verbreitung',
    'Wie werden die Sporen eines Farns verbreitet?',
    'Der Wind verweht die winzigen Sporen',
    ['Bienen bestäuben die Farnblüten', 'Die Sporen reifen in Früchten zum Essen', 'Pollenschläuche leiten die Sporen weiter'],
    'Farne haben keine Blüten und keine Früchte. Ihre Sporen sind so leicht, dass der Wind sie weit trägt.',
    'Die Sporenkapseln öffnen sich bei trockenem Wetter und schleudern die Sporen aus. Die Sporen landen dann zufällig auf dem Boden.',
  ),
  ss.calc(
    'sporenkapseln',
    'Ein Farnwedel trägt 200 Sporenhäufchen, in jedem sitzen 30 Sporenkapseln (Werte in dieser Aufgabe gegeben). Wie viele Sporenkapseln sind das insgesamt?',
    6000,
    'integer',
    'Kapseln',
    '6000 Sporenkapseln',
    '200 · 30 = 6000.',
    'Farne bilden sehr viele Sporen, weil nur wenige einen geeigneten feuchten Ort finden. Die Menge gleicht die geringe Erfolgsquote aus.',
  ),
  ss.classify(
    'organe-vergleich',
    'Wurzeln und Leitbündel oder nur wurzelähnliche Haftfäden? Ordne zu.',
    ['Echte Wurzeln und Leitbündel', 'Nur Haftfäden, keine Leitbündel'],
    [
      ['Farn', 0],
      ['Moos', 1],
      ['Kiefer', 0],
      ['Birke', 0],
    ],
    'Farne und Samenpflanzen haben echte Wurzeln und Leitbündel. Moose haben nur dünne Haftfäden, mit denen sie sich festhalten.',
    'Moose nehmen Wasser mit der ganzen Oberfläche auf. Deshalb bleiben sie klein und brauchen eine feuchte Umgebung.',
  ),
  ss.multi(
    'lebensraum-sporen',
    'Wo findest du Moose und Farne besonders gut?',
    ['Im schattigen, feuchten Wald', 'An feuchten Bachufern'],
    ['In der heißen Wüste', 'Auf ausgetrockneten Sandflächen in der Sonne'],
    'Moose und Farne wachsen dort, wo es dauernd feucht ist. In Wüsten und auf trockenem Sand fehlt das Wasser für die Befruchtung.',
    'Auch auf Bäumen, Mauern und Steinen wachsen Moose, wenn es regelmäßig feucht ist. Bei Trockenheit fallen sie in eine Ruhephase.',
  ),
  ss.sort(
    'steinkohle-entstehung',
    'Ordne die Entstehung der Steinkohle.',
    [
      'In Sumpfwäldern wachsen Farne und Schachtelhalme',
      'Abgestorbene Pflanzen sinken ins Wasser und werden von Sediment bedeckt',
      'Druck und Wärme wirken über Millionen Jahre ein',
      'Aus den Pflanzenresten ist Steinkohle geworden',
    ],
    'Erst wachsen die Pflanzen, dann werden die Reste überdeckt und schließlich verändern Druck und Wärme sie zu Kohle.',
    'Steinkohle besteht aus den Resten urzeitlicher Pflanzen. Sie ist deshalb ein fossiler Brennstoff, der sich nicht erneuert.',
  ),
)

// ═══ 6 · Betrachten und Untersuchen von Nutzpflanzen ═════════════════════════

const nuu = bank('nutzpflanzen-untersuchen', 'Wikipedia: Nutzpflanze', 'https://de.wikipedia.org/wiki/Nutzpflanze')

const NUTZ_UNTERSUCHEN = gen(
  nuu.classify(
    'nutzteil',
    'Welches Pflanzenorgan wird gegessen? Ordne zu.',
    ['Wurzel', 'Spross', 'Blatt', 'Samen'],
    [
      ['Möhre', 0],
      ['Kartoffelknolle', 1],
      ['Spinat', 2],
      ['Weizenkorn', 3],
      ['Kohlrabi', 1],
    ],
    'Die Möhre ist eine verdickte Wurzel. Kartoffelknolle und Kohlrabi sind verdickte Sprossteile, Spinat besteht aus Blättern und das Weizenkorn ist ein Samen.',
    'Die Kartoffelknolle ist keine Wurzel, sondern ein verdickter Spross. Man erkennt das an den Augen, aus denen neue Triebe wachsen.',
  ),
  nuu.img(
    'bild-blatt',
    'Du untersuchst einen Blattquerschnitt. Beschrifte fünf Teile im Schema.',
    LEAF_CROSS_SECTION_ASSET,
    ['obere-epidermis', 'palisadengewebe', 'schwammgewebe', 'leitbuendel', 'schliesszellen'],
    ['Wurzelhaar', 'Jahrring'],
    'Oben liegt die obere Epidermis, darunter das Palisadengewebe. Im lockeren Schwammgewebe verlaufen die Leitbündel und auf der Unterseite sitzen Schließzellen.',
    'Ein Blatt ist aus mehreren Gewebeschichten aufgebaut, jede hat eine eigene Aufgabe. Man erkennt sie im Querschnitt unter dem Mikroskop.',
  ),
  nuu.match(
    'untersuchung-ergebnis',
    'Welches Ergebnis passt zu welcher Untersuchung? Ordne zu. Ein Ergebnis passt zu keiner Untersuchung.',
    ['Kartoffelscheibe mit Iodlösung', 'Rapskorn auf Papier zerdrücken', 'Möhre quer durchschneiden, Lupe', 'Weizenkorn längs durchschneiden, Lupe'],
    [
      'Die Scheibe färbt sich blauschwarz, es gibt Stärke',
      'Auf dem Papier bleibt ein durchscheinender Fleck, es gibt Fett',
      'Innen ist ein Kern von einer äußeren Schicht umgeben',
      'Am unteren Ende des Korns ist der Keimling zu erkennen',
    ],
    'Die Probe schäumt auf',
    'Iodlösung zeigt Stärke, der Fettfleck zeigt Fett. Mit der Lupe erkennt man bei der Möhre die Schichten und beim Weizenkorn den Keimling.',
    'Einfache Untersuchungen mit wenigen Hilfsmitteln liefern viele Hinweise. Man sollte sie immer mit einer Kontrolle vergleichen.',
  ),
  nuu.sort(
    'untersuchungsablauf',
    'Ordne den Ablauf einer Untersuchung auf Stärke.',
    [
      'Vermutung formulieren: „Die Kartoffel enthält Stärke“',
      'Kartoffelscheibe und Iodlösung bereitlegen',
      'Einen Tropfen Iodlösung auf die Schnittfläche geben',
      'Die Färbung beobachten und aufschreiben',
      'Aus der Beobachtung ein Ergebnis ableiten',
    ],
    'Zuerst steht die Vermutung, dann folgen Vorbereitung und Durchführung. Am Ende werden Beobachtung und Ergebnis festgehalten.',
    'Dieser Ablauf gilt für fast jede einfache Untersuchung. Man erkennt daran, dass Beobachten und Deuten zwei getrennte Schritte sind.',
  ),
  nuu.multi(
    'beobachtung-deutung',
    'Welche Sätze beschreiben eine Beobachtung und keine Deutung?',
    ['Die Schnittfläche färbt sich nach dem Tropfen blauschwarz', 'Das Weizenkorn ist 6 mm lang'],
    ['Die Kartoffel enthält Stärke', 'Die Pflanze speichert Reservestoffe für den Winter', 'Die Probe stammt von einem Samen'],
    'Beobachtungen beschreiben nur, was man sieht oder misst. Aussagen über Inhaltsstoffe oder Zwecke sind bereits Deutungen.',
    'Wer Beobachtung und Deutung trennt, kann Fehler leichter finden. Das Ergebnis eines Versuchs muss immer aus den Beobachtungen folgen.',
  ),
  nuu.mc(
    'speicher-kartoffel',
    'Welches Organ der Kartoffelpflanze speichert Stärke für das nächste Jahr?',
    'Die Sprossknolle',
    ['Die Pfahlwurzel', 'Das Laubblatt', 'Die Blüte'],
    'Die Knolle ist ein verdickter Spross und dient als Vorratsspeicher. Aus ihren Augen wachsen im Frühjahr neue Triebe.',
    'Pflanzen speichern Reservestoffe in besonderen Organen. Davon können sie im nächsten Jahr zehren und schnell wachsen.',
  ),
  nuu.text(
    'speicherorgan-wort',
    'Wie nennt man ein Pflanzenorgan, in dem Reservestoffe gelagert werden?',
    ['speicherorgan', 'das speicherorgan', 'vorratsorgan'],
    'Speicherorgan',
    'Solche Organe können Wurzeln, Knollen, Zwiebeln oder Samen sein. Sie sichern der Pflanze den Start nach dem Winter.',
    'Auch der Mensch nutzt diese Organe als Nahrung. Karotte, Kartoffel und Getreidekorn sind bekannte Beispiele.',
  ),
  nuu.cause(
    'speicher-folge',
    'Welche Folge hat das Speichern? Ordne zu. Eine Folge passt zu keiner Aussage.',
    [
      ['Die Möhre speichert Nährstoffe in der Wurzel', 'Im zweiten Jahr kann sie blühen und Samen bilden'],
      ['Eine Kartoffelknolle liegt im Frühjahr feucht und warm im Boden', 'Aus den Augen wachsen neue Triebe'],
      ['Ein Weizenkorn enthält Stärke im Nährgewebe', 'Der Keimling hat bei der Keimung Nahrung'],
    ],
    ['Die Kartoffel bildet ihre Samen in der Knolle'],
    'Gespeicherte Stoffe ermöglichen den Neustart im nächsten Jahr. Die Möhre nutzt ihren Vorrat für die Blüte, die Knolle treibt aus und das Korn ernährt den Keimling.',
    'Möhren sind zweijährig: Im ersten Jahr füllen sie ihre Wurzel, im zweiten blühen sie. Deshalb erntet man sie meist vor der Blüte.',
  ),
  nuu.calc(
    'lupe-vergroesserung',
    'Du betrachtest ein 6 mm langes Weizenkorn mit einer 8-fach vergrößernden Lupe. Wie lang erscheint es dir?',
    48,
    'integer',
    'mm',
    '48 mm',
    '6 mm · 8 = 48 mm.',
    'Die Lupe vergrößert das Bild des Objekts. Seine wirkliche Größe ändert sie nicht.',
  ),
  nuu.cloze(
    'iod-luecke',
    'Ergänze den Satz.',
    'Zum Nachweis von ___ gibt man Iod-Kaliumiodid-Lösung auf die Probe. Sie färbt sich bei einem positiven Ergebnis ___.',
    [['Stärke'], ['blauschwarz', 'blau-schwarz', 'schwarzblau', 'blau schwarz']],
    'Iod-Kaliumiodid-Lösung ist der Nachweis für Stärke. Positiv ist die Probe, wenn sie sich blauschwarz färbt.',
    'Die Lösung selbst ist gelbbraun. Erst durch den gesuchten Stoff ändert sich ihre Farbe.',
  ),
  nuu.mc(
    'raps-fett',
    'Warum wird Raps für Speiseöl angebaut?',
    'Seine Samen enthalten viel Fett',
    ['Seine Wurzeln speichern Öl', 'Seine Blätter enthalten viel Öl', 'Seine Blüten enthalten viel Stärke'],
    'Das Öl wird aus den Rapssamen gepresst. Blätter, Wurzeln und Blüten spielen dafür keine Rolle.',
    'Die Samen sind klein und schwarz und sitzen in Schoten. Raps ist die wichtigste heimische Ölpflanze.',
  ),
  nuu.classify(
    'iodprobe-ergebnis',
    'Stärkehaltig oder kaum stärkehaltig? Ordne die Proben nach dem Ergebnis der Iodprobe zu.',
    ['Stärkehaltig', 'Kaum stärkehaltig'],
    [
      ['Kartoffel', 0],
      ['Rapssamen', 1],
      ['Reiskorn', 0],
      ['Möhre', 1],
    ],
    'Kartoffeln und Reiskörner sind reich an Stärke und färben sich blauschwarz. Rapssamen und Möhre speichern andere Stoffe und bleiben fast gelbbraun.',
    'Stärke ist ein Speicherstoff, den viele Pflanzen in Knollen und Samen anlegen. Raps speichert dagegen Fett und die Möhre vor allem Zucker.',
  ),
  nuu.multi(
    'sicherheit',
    'Welche Regeln gelten beim Arbeiten mit Skalpell und Iodlösung?',
    ['Auf einer Unterlage und vom Körper weg schneiden', 'Iodlösung nicht auf Haut oder Kleidung bringen'],
    ['Iodlösung probieren, weil sie ein Lebensmittel ist', 'Das Skalpell mit der Spitze voran weiterreichen'],
    'Mit Skalpell und Chemikalien arbeitet man vorsichtig. Man schneidet von sich weg und vermeidet Hautkontakt.',
    'Iodlösung färbt stark und darf nicht verschluckt werden. Nach der Arbeit werden Hände und Arbeitsplatz gereinigt.',
  ),
  nuu.match(
    'pflanze-merkmal',
    'Welche Besonderheit gehört zu welcher Nutzpflanze? Ordne zu. Eine Besonderheit passt zu keiner Pflanze.',
    ['Kartoffel', 'Raps', 'Möhre', 'Weizen'],
    [
      'Stärkereiche Sprossknolle mit Augen',
      'Ölreiche Samen in Schoten',
      'Orange Speicherwurzel mit Carotin',
      'Stärkereiche Körner in Ähren',
    ],
    'Eiweißreiche Blätter in Köpfen',
    'Die Kartoffel bildet Knollen, der Raps Samen in Schoten. Die Möhre färbt ihre Wurzel orange und der Weizen trägt Körner in Ähren.',
    'Jede Nutzpflanze hat ihr eigenes Speicherorgan. Dessen Bau erklärt, wofür wir sie nutzen.',
  ),
  nuu.text(
    'kontrolle',
    'Wie nennt man den Vergleichsversuch, bei dem man zum Beispiel nur Wasser statt Iodlösung auf die Probe gibt?',
    ['kontrolle', 'kontrollversuch', 'kontrollansatz', 'die kontrolle', 'der kontrollversuch'],
    'Kontrollversuch',
    'Er zeigt, was ohne die untersuchte Bedingung passiert. Dadurch erkennt man, dass die Färbung wirklich vom gesuchten Stoff stammt.',
    'Ohne Vergleich könnte man Zufall oder Fehler mit einem Ergebnis verwechseln. Jede gute Untersuchung enthält deshalb einen Vergleich.',
  ),
)

// ═══ 7 · Autotrophe und heterotrophe Ernährung, Zellteilung, Wachstum (OS) ═══

const ez = bank('ernaehrung-zellteilung-wachstum-os', 'Wikipedia: Autotrophie', 'https://de.wikipedia.org/wiki/Autotrophie')

const ERNAEHRUNG_ZELLTEILUNG = gen(
  ez.classify(
    'autotroph-heterotroph',
    'Autotroph oder heterotroph? Ordne die Lebewesen zu.',
    ['Autotroph', 'Heterotroph'],
    [
      ['Buche', 0],
      ['Steinpilz', 1],
      ['Kaninchen', 1],
      ['Weizen', 0],
      ['Grünalge', 0],
      ['Löwe', 1],
    ],
    'Buche, Weizen und Grünalge stellen mit Licht ihre Nährstoffe selbst her. Pilz, Kaninchen und Löwe müssen Nahrung aufnehmen, die von anderen Lebewesen stammt.',
    'Autotrophe Lebewesen sind die Grundlage jeder Nahrungskette. Heterotrophe sind direkt oder indirekt von ihnen abhängig.',
  ),
  ez.match(
    'ernaehrung-begriffe',
    'Was bedeutet der Begriff? Ordne zu. Eine Erklärung passt zu keinem Begriff.',
    ['Autotroph', 'Heterotroph', 'Fotosynthese', 'Zellteilung'],
    [
      'Baut aus einfachen Stoffen selbst Nährstoffe auf',
      'Ernährt sich von organischen Stoffen anderer Lebewesen',
      'Bildung von Traubenzucker mit Licht',
      'Aus einer Zelle entstehen zwei Tochterzellen',
    ],
    'Aufnahme von Wasser durch Wurzelhaare',
    'Autotrophe Lebewesen stellen ihre Nährstoffe selbst her, heterotrophe nehmen sie auf. Die Fotosynthese ist die Bildung von Traubenzucker, die Zellteilung bringt zwei Tochterzellen hervor.',
    'Die Ernährungsweise entscheidet, ob ein Lebewesen Erzeuger oder Verbraucher in einer Nahrungskette ist. Zellteilung und Fotosynthese sind Voraussetzungen für das Wachstum der Pflanzen.',
  ),
  ez.sort(
    'zellteilung-grob',
    'Ordne die Grobfolge einer Zellteilung.',
    [
      'Die Zelle verdoppelt ihre Erbinformation',
      'Die Erbinformation wird auf zwei Zellkerne verteilt',
      'Die Zelle bildet eine Trennwand oder schnürt sich ein',
      'Zwei Tochterzellen sind entstanden',
    ],
    'Erst wird die Erbinformation verdoppelt, dann verteilt. Zum Schluss trennt sich die Zelle in zwei Hälften.',
    'Jede Tochterzelle bekommt dieselbe Erbinformation wie die Mutterzelle. Die Zellteilung ist die Grundlage für Wachstum.',
  ),
  ez.calc(
    'teilungen',
    'Aus einer Zelle werden nach 1 Teilung 2 Zellen, nach 2 Teilungen 4 Zellen. Wie viele Zellen sind es nach 5 Teilungen, wenn sich jede Zelle immer teilt?',
    32,
    'integer',
    'Zellen',
    '32 Zellen',
    'Bei jeder Teilung verdoppelt sich die Zahl: 2, 4, 8, 16, 32.',
    'Das Wachstum durch Zellteilung verläuft zunächst sehr schnell, weil sich jede Zelle teilt. In Pflanzen teilen sich allerdings nur bestimmte Zellen.',
  ),
  ez.calc(
    'zellzahl-gewebe',
    'Eine Wurzelspitze besteht in einem Modell aus 500 teilungsfähigen Zellen. Jede teilt sich einmal. Wie viele Zellen sind es danach?',
    1000,
    'integer',
    'Zellen',
    '1000 Zellen',
    'Jede Zelle wird zu zwei Zellen: 500 · 2 = 1000.',
    'Zellteilung vermehrt die Zahl der Zellen. Danach strecken sich die Zellen und der Pflanzenteil wird länger.',
  ),
  ez.curve(
    'wachstum-kresse',
    'Die Länge eines Keimlings nimmt zu, weil sich Zellen teilen und strecken. Werden Zeit und Länge in einem Diagramm dargestellt, kann man das Wachstum gut erkennen.',
    {
      question:
        'Ein Kressekeimling ist am Tag 0 noch ein Samen ohne Spross (0 mm) und wächst in 8 Tagen auf 60 mm. Zeichne die Länge des Sprosses über die Zeit.',
      xAxis: { min: 0, max: 8, step: 1, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 70, step: 10, label: 'Länge in mm' },
      sample: cdSamplesFromFunction((t) => (60 * t) / 8, 0, 8, 9),
      features: [
        { type: 'startsAt', y: 0, tol: 5 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 8, minChange: 30 },
        { type: 'endsAt', y: 60, tol: 8 },
      ],
      solution: 'Eine ansteigende Kurve von 0 mm auf etwa 60 mm.',
      explanation: 'Der Keimling wächst jeden Tag ein Stück, seine Länge nimmt deshalb stetig zu.',
    },
  ),
  ez.cause(
    'zellteilung-folge',
    'Welche Folge hat die Zellteilung? Ordne zu. Eine Folge passt zu keiner Ursache.',
    [
      ['Zellen in der Sprossspitze teilen sich', 'Der Spross wird länger'],
      ['Die Wurzelspitze bildet ständig neue Zellen', 'Die Wurzel dringt tiefer in den Boden ein'],
      ['Ein Baum bildet im Frühling neue Zellen im Kambium', 'Der Stamm wird dicker'],
    ],
    ['Die Zellen werden kleiner und die Pflanze schrumpft'],
    'Wo sich Zellen teilen, wächst die Pflanze. An den Spitzen wird sie länger, im Kambium des Stamms dicker.',
    'Pflanzen wachsen oft ein Leben lang, weil sie Wachstumszonen besitzen. Tiere haben meist nur in der Jugend starkes Wachstum.',
  ),
  ez.mc(
    'wachstumszone',
    'Wo liegen bei einer Samenpflanze Zonen mit teilungsfähigen Zellen?',
    'In Spross- und Wurzelspitze',
    ['Nur in den Kronblättern', 'In der Mitte der Samenschale', 'In allen abgestorbenen Holzzellen'],
    'An den Spitzen von Spross und Wurzel liegen die Wachstumszonen. Dort teilen sich Zellen besonders oft. Abgestorbene Zellen teilen sich nicht mehr.',
    'Diese Zonen heißen auch Bildungsgewebe. Aus ihren Zellen entstehen alle anderen Gewebe der Pflanze.',
  ),
  ez.multi(
    'heterotroph-beispiele',
    'Welche Lebewesen ernähren sich heterotroph?',
    ['Der Fliegenpilz', 'Das Reh'],
    ['Die Linde', 'Die Sonnenblume', 'Die Grünalge'],
    'Pilze und Tiere können keine Fotosynthese betreiben und brauchen Nahrung. Linde, Sonnenblume und Grünalge stellen ihre Nährstoffe selbst her.',
    'Die grünen Pflanzen sind Erzeuger, die heterotrophen Lebewesen Verbraucher. Pilze zählen nicht zu den Pflanzen, auch wenn sie am Boden wachsen.',
  ),
  ez.cloze(
    'autotroph-luecke',
    'Ergänze den Satz.',
    'Grüne Pflanzen sind ___, weil sie mit Licht aus Wasser und Kohlenstoffdioxid selbst Traubenzucker herstellen.',
    [['autotroph', 'Autotroph']],
    'Autotrophe Lebewesen stellen ihre organischen Stoffe selbst her.',
    'Das gelingt nur mit dem grünen Blattfarbstoff und mit Licht. Der Traubenzucker dient als Baustoff und Energielieferant.',
  ),
  ez.text(
    'pilze-ernaehrung',
    'Ernähren sich Pilze autotroph oder heterotroph? Schreibe das passende Wort.',
    ['heterotroph', 'heterotrophe', 'heterotroph.'],
    'Heterotroph',
    'Pilze haben kein Blattgrün und können kein Licht nutzen. Sie leben von toten oder lebenden organischen Stoffen.',
    'Viele Pilze zersetzen Laub und Holz. Dabei geben sie Nährstoffe an den Boden zurück.',
  ),
  ez.mc(
    'wachstum-wodurch',
    'Wodurch wächst eine Pflanze?',
    'Die Zellen teilen sich und werden größer',
    ['Die Zellen werden kleiner und weniger', 'Die Zellwände lösen sich nach und nach auf', 'Luft füllt die Zellen von innen auf'],
    'Wachstum entsteht aus einer Vermehrung der Zellen und ihrer Streckung. Zellen, die kleiner werden, würden keinen Zuwachs bringen.',
    'Beide Vorgänge gehören zusammen. Erst werden neue Zellen gebildet und danach wachsen sie auf ihre endgültige Größe heran.',
  ),
  ez.match(
    'fotosynthese-bausteine',
    'Welche Rolle spielt der Stoff bei der Fotosynthese? Ordne zu. Eine Rolle passt zu keinem Stoff.',
    ['Licht', 'Kohlenstoffdioxid', 'Wasser', 'Traubenzucker'],
    [
      'Liefert die Energie',
      'Wird aus der Luft über Spaltöffnungen aufgenommen',
      'Wird von den Wurzeln aus dem Boden aufgenommen',
      'Entsteht und wird als Stärke gespeichert',
    ],
    'Gelber Blütenfarbstoff',
    'Das Licht liefert Energie, Kohlenstoffdioxid und Wasser sind die Ausgangsstoffe. Traubenzucker ist das Produkt.',
    'Die Fotosynthese läuft in den Chloroplasten der Blätter ab. Der gebildete Zucker wird zum Wachsen genutzt oder als Stärke gespeichert.',
  ),
  ez.text(
    'zellkern-wort',
    'Welcher Bestandteil der Zelle enthält die Erbinformation, die vor der Teilung verdoppelt wird?',
    ['zellkern', 'der zellkern', 'kern'],
    'Zellkern',
    'Die Erbinformation steuert alle Vorgänge in der Zelle. Bei der Teilung bekommt jede Tochterzelle einen vollständigen Satz.',
    'Bei Tieren und Pflanzen liegt die Erbinformation in einer Hülle eingeschlossen. Bakterien besitzen eine solche Hülle nicht.',
  ),
  ez.curve(
    'verdopplung',
    'Wenn sich bei einem Wachstum alle Zellen jeden Tag teilen, verdoppelt sich ihre Zahl täglich. In einem Diagramm nimmt die Kurve dann immer steiler zu.',
    {
      question: 'Am Tag 0 gibt es 1 Zelle, die Zahl verdoppelt sich täglich. Zeichne die Zahl der Zellen für die Tage 0 bis 4.',
      xAxis: { min: 0, max: 4, step: 1, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 16, step: 2, label: 'Zahl der Zellen' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => 2 ** t, 0, 4, 17) },
      tolerance: { abs: 2 },
      keyXs: [1, 2, 3, 4],
      features: [
        { type: 'startsAt', y: 1, tol: 1.5 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 4, minChange: 8 },
        { type: 'endsAt', y: 16, tol: 2.5 },
      ],
      solution: 'Die Werte 1, 2, 4, 8, 16 an den Tagen 0 bis 4, die Kurve steigt immer steiler.',
      explanation: 'Bei jeder Verdopplung kommt mehr dazu als zuvor: erst 1, dann 2, 4, 8 und 16 Zellen.',
    },
  ),
)

// ═══ 8 · Ungeschlechtliche und geschlechtliche Fortpflanzung (Gym 5/6) ═══════

const ug = bank('ungeschlechtliche-fortpflanzung-samenpflanzen', 'Wikipedia: Vegetative Vermehrung', 'https://de.wikipedia.org/wiki/Vegetative_Vermehrung')

const UNGESCHLECHTLICH = gen(
  ug.match(
    'pflanze-organ',
    'Welches Organ dient der Pflanze zur ungeschlechtlichen Vermehrung? Ordne zu. Ein Organ passt zu keiner Pflanze.',
    ['Erdbeere', 'Kartoffel', 'Tulpe', 'Brombeere'],
    [
      'Ausläufer, an denen Tochterpflanzen wurzeln',
      'Sprossknollen mit Augen',
      'Tochterzwiebeln neben der Mutterzwiebel',
      'Triebspitzen, die im Boden Wurzeln bilden',
    ],
    'Samen in einer Hülse',
    'Die Erdbeere bildet Ausläufer, die Kartoffel Sprossknollen. Die Tulpe vermehrt sich über Tochterzwiebeln und die Brombeere über wurzelnde Triebspitzen.',
    'Bei der vegetativen Vermehrung wächst aus einem Teil der Mutterpflanze eine neue Pflanze. Dafür braucht es weder Blüte noch Befruchtung.',
  ),
  ug.classify(
    'geschlechtlich-ungeschlechtlich',
    'Geschlechtliche oder ungeschlechtliche Fortpflanzung? Ordne zu.',
    ['Geschlechtlich', 'Ungeschlechtlich'],
    [
      ['Aus einem Samen entsteht eine neue Pflanze', 0],
      ['Aus einem Ausläufer wächst eine Tochterpflanze', 1],
      ['Die Nachkommen haben dieselben Erbanlagen wie die Mutterpflanze', 1],
      ['Die Nachkommen unterscheiden sich in ihren Erbanlagen', 0],
      ['Pollen und Eizelle verschmelzen', 0],
      ['Ein Steckling bildet Wurzeln', 1],
    ],
    'Bei der geschlechtlichen Fortpflanzung verschmelzen Keimzellen und die Erbanlagen werden neu gemischt. Bei der ungeschlechtlichen entstehen genetisch gleiche Nachkommen aus Körperteilen.',
    'Die Fachsprache unterscheidet beide Wege genau. Gleiche Erbanlagen bezeichnet man als Klon.',
  ),
  ug.img(
    'bild-geschlechtlich',
    'Die geschlechtliche Fortpflanzung beginnt in der Blüte. Beschrifte vier Teile.',
    FLOWER_DIAGRAM_ASSET,
    ['narbe', 'kronblatt', 'fruchtknoten', 'bluetenstiel'],
    ['Sprossknolle', 'Ausläufer'],
    'Der Pollen landet auf der Narbe und die Kronblätter locken Bestäuber an. Im Fruchtknoten liegen die Samenanlagen, der Blütenstiel trägt die Blüte.',
    'Aus den Samenanlagen im Fruchtknoten werden nach der Befruchtung Samen. Aus ihnen können neue Pflanzen mit gemischten Erbanlagen entstehen.',
    BLUETE_LINIEN,
  ),
  ug.sort(
    'weg-samen',
    'Ordne den Entwicklungsweg bei der geschlechtlichen Fortpflanzung einer Blütenpflanze.',
    [
      'Bestäubung der Narbe',
      'Pollenschlauch wächst zur Samenanlage',
      'Befruchtung der Eizelle',
      'Samen reift in der Frucht heran',
      'Der Samen keimt zu einer neuen Pflanze',
    ],
    'Erst kommt der Pollen auf die Narbe. Der Pollenschlauch führt die Spermienzelle zur Eizelle und nach der Befruchtung reift der Samen, der später keimen kann.',
    'Dieser Weg ist langsamer als die vegetative Vermehrung, bringt aber genetisch unterschiedliche Nachkommen hervor. Das erhöht die Chance, dass einige unter neuen Bedingungen gut zurechtkommen.',
  ),
  ug.cause(
    'gartenbau',
    'Welche Folge hat das Vorgehen im Gartenbau? Ordne zu. Eine Folge passt zu keinem Vorgehen.',
    [
      ['Ein Gärtner vermehrt eine Sorte durch Stecklinge', 'Alle Nachkommen haben dieselben Sorteneigenschaften'],
      ['Aus den Samen einer Apfelsorte werden Bäume gezogen', 'Die Früchte der Nachkommen unterscheiden sich'],
      ['Erdbeeren bilden viele Ausläufer', 'Ein dichter Bestand entsteht ohne Bestäuber'],
    ],
    ['Alle Nachkommen gleichen sich nach der Befruchtung vollkommen'],
    'Bei Stecklingen und Ausläufern bleiben die Erbanlagen gleich. Bei Samen werden sie dagegen neu kombiniert.',
    'Im Obstbau werden deshalb Sorten durch Veredelung und Stecklinge erhalten. Aus Samen würden andere Eigenschaften entstehen.',
  ),
  ug.mc(
    'steckling',
    'Welche Aussage über einen Steckling ist richtig?',
    'Ein Sprossstück bildet Wurzeln und wächst zur neuen Pflanze',
    [
      'Er entsteht aus einem befruchteten Samen der Mutterpflanze',
      'Er bildet sich nach der Bestäubung im Fruchtknoten',
      'Er wächst aus einer Spore im Sporenbehälter heran',
    ],
    'Ein abgeschnittenes Sprossstück kann Wurzeln bilden und zu einer eigenständigen Pflanze werden. Samen oder Sporen sind dafür nicht nötig.',
    'Stecklinge werden bei vielen Zimmer- und Gartenpflanzen verwendet. Sie sind genetisch gleich mit der Pflanze, von der sie stammen.',
  ),
  ug.multi(
    'vorteile-vegetativ',
    'Welche Vorteile hat die ungeschlechtliche Vermehrung für den Gärtner?',
    ['Die Sorteneigenschaften bleiben erhalten', 'Es ist keine Bestäubung nötig'],
    ['Die Nachkommen sind genetisch sehr verschieden', 'Die Pflanzen werden nie krank', 'Es entstehen besonders viele Samen'],
    'Gleiche Erbanlagen sichern gleiche Eigenschaften. Man braucht keine Bestäuber. Krankheiten können aber alle Nachkommen gleichermaßen treffen.',
    'Der Nachteil ist, dass sich die Pflanzen kaum verändern. Krankheiten und Schädlinge befallen dann leicht alle Pflanzen einer Sorte.',
  ),
  ug.text(
    'auslaeufer-wort',
    'Wie heißen die oberirdisch kriechenden Triebe der Erdbeere, an denen Tochterpflanzen entstehen?',
    ['ausläufer', 'der ausläufer', 'ausläufer-triebe'],
    'Ausläufer',
    'An den Knoten dieser Triebe bilden sich Wurzeln und Blätter. Wird die Verbindung zur Mutterpflanze gekappt, wachsen sie selbstständig weiter.',
    'Auch andere Pflanzen, zum Beispiel Gräser, verbreiten sich auf diese Weise. So entstehen dichte Bestände.',
  ),
  ug.cloze(
    'fachsprache-luecke',
    'Ergänze die Fachbegriffe.',
    'Bei der ___ Fortpflanzung verschmelzen Keimzellen, bei der ___ Fortpflanzung entstehen die Nachkommen aus Körperteilen der Mutterpflanze.',
    [['geschlechtlichen', 'geschlechtlich'], ['ungeschlechtlichen', 'ungeschlechtlich', 'vegetativen', 'vegetativ']],
    'Keimzellen verschmelzen nur bei der geschlechtlichen Fortpflanzung. Bei der anderen Form wachsen die Nachkommen aus Körperteilen.',
    'Die Vermehrung aus Körperteilen nennt man bei Pflanzen auch vegetativ. Beide Wege kommen bei vielen Arten nebeneinander vor.',
  ),
  ug.classify(
    'organ-herkunft',
    'Aus welchem Pflanzenorgan hat sich das Vermehrungsorgan entwickelt? Ordne zu.',
    ['Aus der Sprossachse', 'Aus der Wurzel'],
    [
      ['Kartoffelknolle', 0],
      ['Ausläufer der Erdbeere', 0],
      ['Wurzelsprosse der Himbeere', 1],
      ['Tulpenzwiebel', 0],
      ['Knolle der Dahlie', 1],
    ],
    'Kartoffelknolle, Ausläufer und Zwiebel gehen auf die Sprossachse zurück. Himbeere und Dahlie bilden ihre Vermehrungsorgane an der Wurzel.',
    'Die Herkunft der Organe erkennt man an ihrem inneren Bau und an den Augen oder Blattansätzen. Bei Sprossteilen sind diese vorhanden.',
  ),
  ug.calc(
    'ausl-zahl',
    'Eine Erdbeerpflanze bildet 6 Ausläufer. An jedem entstehen 2 Tochterpflanzen. Wie viele Tochterpflanzen sind das insgesamt?',
    12,
    'integer',
    'Pflanzen',
    '12 Tochterpflanzen',
    '6 · 2 = 12.',
    'Durch Ausläufer kann sich eine Pflanze in kurzer Zeit stark vermehren. Das macht Erdbeeren für den Anbau sehr ergiebig.',
  ),
  ug.calc(
    'steckling-zahl',
    'Aus einem 90 cm langen Trieb schneidet ein Gärtner Stecklinge von je 15 cm Länge. Wie viele Stecklinge erhält er?',
    6,
    'integer',
    'Stecklinge',
    '6 Stecklinge',
    '90 cm : 15 cm = 6.',
    'Aus einer einzigen Mutterpflanze lassen sich viele gleiche Pflanzen gewinnen. Im Gartenbau ist das billiger und schneller als Aussaat.',
  ),
  ug.mc(
    'knolle-austrieb',
    'Wie entsteht aus einer Kartoffelknolle eine neue Pflanze?',
    'Die Augen der Knolle treiben zu neuen Sprossen aus',
    ['Aus der Knolle fallen Samen in den Boden', 'Die Knolle bildet Pollen für die Befruchtung', 'Die Knolle wird bestäubt und bildet Früchte'],
    'Aus den Augen wachsen im Frühjahr neue Triebe. Samen oder Pollen sind dafür nicht nötig.',
    'Die Knolle liefert den jungen Trieben die Nährstoffe für den Start. Gleichzeitig bilden die Triebe Wurzeln und Blätter.',
  ),
  ug.sort(
    'steckling-ablauf',
    'Ordne die Schritte beim Ziehen von Stecklingen.',
    [
      'Triebstück unter einem Blattknoten abschneiden',
      'Die unteren Blätter entfernen',
      'Den Steckling in feuchte Erde oder Wasser stellen',
      'Nach einigen Wochen haben sich Wurzeln gebildet',
    ],
    'Erst wird der Trieb geschnitten und vorbereitet. Danach wird er in feuchtes Material gestellt und bildet mit der Zeit Wurzeln.',
    'Die Wurzeln bilden sich meist an den Knoten des Triebstücks. Deshalb schneidet man direkt unter einem Knoten.',
  ),
  ug.text(
    'klon-wort',
    'Wie nennt man Nachkommen, die dieselben Erbanlagen haben wie die Mutterpflanze?',
    ['klone', 'klon', 'die klone', 'ein klon'],
    'Klone',
    'Solche Nachkommen entstehen bei der ungeschlechtlichen Vermehrung. Es werden dabei keine Erbanlagen gemischt.',
    'In der Natur kommen Klone zum Beispiel bei Pflanzen mit Ausläufern vor. Auch Gärtner stellen sie gezielt her.',
  ),
)

// ═══ 9 · Kulturpflanzen, Speicherstoffe, nachwachsende Rohstoffe (Gym 5/6) ═══

const kp = bank('kulturpflanzen-speicherstoffe', 'Wikipedia: Nutzpflanze', 'https://de.wikipedia.org/wiki/Nutzpflanze')

const KULTUR_SPEICHER = gen(
  kp.match(
    'pflanze-speicherstoff',
    'Welcher Speicherstoff ist für die Pflanze typisch? Ordne zu. Eine Angabe passt zu keiner Pflanze.',
    ['Kartoffel', 'Raps', 'Zuckerrübe', 'Erbse'],
    [
      'Stärke in der Knolle',
      'Fett in den Samen',
      'Zucker in der Speicherwurzel',
      'Eiweiß in den Samen',
    ],
    'Zellulose in verholzten Stämmen',
    'Die Kartoffel speichert Stärke, der Raps Fett und die Zuckerrübe Zucker. Erbsensamen sind besonders eiweißreich.',
    'Pflanzen legen Reservestoffe an, die den Nachwuchs oder den Neustart im Frühjahr sichern. Für den Menschen sind sie wertvolle Nahrung.',
  ),
  kp.classify(
    'nahrung-oder-rohstoff',
    'Nahrungsmittel oder nachwachsender Rohstoff für Industrie und Energie? Ordne zu.',
    ['Nahrungsmittel', 'Nachwachsender Rohstoff'],
    [
      ['Rapsöl zum Braten', 0],
      ['Biodiesel aus Rapsöl', 1],
      ['Leinfasern für Textilien', 1],
      ['Mehl aus Weizen', 0],
      ['Bioethanol aus Zuckerrüben', 1],
      ['Kartoffelpüree', 0],
    ],
    'Rapsöl, Mehl und Kartoffelpüree sind Lebensmittel. Biodiesel, Leinfasern und Bioethanol sind Rohstoffe für Kraftstoffe und Textilien.',
    'Dieselbe Pflanze kann je nach Verwendung Nahrung oder Rohstoff liefern. Das führt zu Konkurrenz um die Anbauflächen.',
  ),
  kp.calc(
    'ertragsvergleich',
    'Feld A liefert 30 t Zuckerrüben auf 4 ha, Feld B 54 t auf 6 ha. Um wie viele Tonnen je Hektar liegt der Ertrag von Feld B über dem von Feld A?',
    1.5,
    'decimal',
    't/ha',
    '1,5 t je Hektar',
    'Feld A: 30 : 4 = 7,5 t/ha. Feld B: 54 : 6 = 9 t/ha. Der Unterschied beträgt 9 − 7,5 = 1,5 t/ha.',
    'Erträge werden je Hektar angegeben, damit Felder verschiedener Größe vergleichbar sind. Die Unterschiede kommen von Boden, Sorte und Pflege.',
  ),
  kp.calc(
    'zuckerertrag',
    'Zuckerrüben enthalten in dieser Aufgabe 18 % Zucker. Wie viel Kilogramm Zucker enthalten 5000 kg Rüben?',
    900,
    'integer',
    'kg',
    '900 kg',
    '18 % von 5000 kg sind 0,18 · 5000 kg = 900 kg.',
    'Der Zuckergehalt der Rüben schwankt je nach Sorte und Jahr. In der Fabrik wird der Zucker aus den zerkleinerten Rüben herausgelöst.',
  ),
  kp.multi(
    'schutzmassnahmen',
    'Welche Maßnahmen gehören zu einem umweltschonenden Pflanzenschutz?',
    ['Die Kulturen auf dem Feld wechseln', 'Nützlinge wie Marienkäfer fördern'],
    ['Jede Woche vorbeugend breit wirkende Gifte spritzen', 'Dieselbe Pflanze jedes Jahr auf demselben Feld anbauen', 'Hecken und Randstreifen entfernen'],
    'Fruchtwechsel unterbricht die Entwicklung von Schädlingen. Nützlinge fressen Schädlinge und sparen Spritzmittel.',
    'Umweltschonender Schutz kombiniert mehrere Maßnahmen. Der Einsatz von Spritzmitteln wird so auf das Nötigste begrenzt.',
  ),
  kp.cause(
    'ertragssicherung',
    'Welche Folge hat die Bedingung auf dem Feld? Ordne zu. Eine Folge passt zu keiner Bedingung.',
    [
      ['Dem Boden fehlen Nährsalze', 'Die Pflanzen zeigen Mangelsymptome und der Ertrag sinkt'],
      ['Jahr für Jahr wird dieselbe Pflanze angebaut', 'Schädlinge und Krankheiten nehmen zu'],
      ['Zu viel Dünger gelangt in den Bach', 'Algen wachsen stark, das Gewässer wird belastet'],
    ],
    ['Das Wasser im Bach wird dadurch klarer'],
    'Mangel und Überschuss an Nährstoffen sind beide ungünstig. Dauernder Anbau derselben Pflanze fördert die Ausbreitung ihrer Schädlinge.',
    'Ertragssicherung bedeutet, Verluste durch Mangel, Schädlinge und Krankheiten zu verringern. Gleichzeitig soll die Umwelt geschont werden.',
  ),
  kp.sort(
    'raps-weg',
    'Ordne den Weg von der Rapsblüte zum Speiseöl.',
    [
      'Der Raps blüht gelb und wird von Insekten bestäubt',
      'Aus den Fruchtknoten reifen Schoten mit Samen',
      'Die Samen werden geerntet und gepresst',
      'Das Öl wird gereinigt und abgefüllt',
    ],
    'Erst blüht der Raps und wird bestäubt. Dann reifen die Schoten, die Samen werden geerntet und gepresst. Zuletzt wird das Öl gereinigt.',
    'Aus 100 kg Rapssaat gewinnt man etwa 40 Liter Öl. Der Presskuchen bleibt als eiweißreiches Futter übrig.',
  ),
  kp.text(
    'staerke-name',
    'Welchen Speicherstoff, ein Kohlenhydrat aus vielen Zuckerbausteinen, speichern Kartoffelknollen und Getreidekörner?',
    ['stärke', 'die stärke'],
    'Stärke',
    'Dieses Kohlenhydrat entsteht aus dem Traubenzucker der Fotosynthese. Es wird mit Iodlösung nachgewiesen.',
    'Pflanzen können diesen Stoff leicht wieder abbauen, wenn sie Energie brauchen. Für den Menschen ist er ein wichtiger Energielieferant.',
  ),
  kp.mc(
    'biodiesel',
    'Aus welchem Speicherstoff wird Biodiesel hergestellt?',
    'Aus dem Öl der Rapssamen',
    ['Aus der Stärke der Kartoffelknollen', 'Aus dem Zucker der Zuckerrüben', 'Aus dem Eiweiß der Erbsen'],
    'Biodiesel entsteht aus Pflanzenöl. Aus Zucker oder Stärke lässt sich dagegen Bioethanol herstellen.',
    'Biodiesel ersetzt einen Teil des Dieselkraftstoffs. Für den Anbau der Ölpflanzen braucht man jedoch viel Fläche.',
  ),
  kp.cloze(
    'speicher-luecke',
    'Ergänze den Satz.',
    'Kartoffel und Weizen speichern vor allem ___, Raps speichert in seinen Samen vor allem ___.',
    [['Stärke'], ['Fett', 'Öl']],
    'Stärke ist der Speicherstoff von Kartoffel und Weizen, Fett der Speicherstoff des Rapssamens.',
    'Je nach Pflanze unterscheidet sich der gespeicherte Stoff. Er richtet sich nach dem Bedarf der Keimlinge.',
  ),
  kp.classify(
    'speicherorgan-typ',
    'In welchem Organ speichert die Nutzpflanze ihren Vorrat? Ordne zu.',
    ['Sprossknolle', 'Speicherwurzel', 'Samen'],
    [
      ['Kartoffel', 0],
      ['Zuckerrübe', 1],
      ['Möhre', 1],
      ['Weizen', 2],
      ['Raps', 2],
    ],
    'Die Kartoffel speichert in der Sprossknolle, Zuckerrübe und Möhre in der Wurzel. Weizen und Raps legen ihre Vorräte in den Samen an.',
    'Der Ort des Vorrats bestimmt, welcher Teil geerntet wird. Landwirte wählen deshalb Sorten mit besonders gut gefüllten Speicherorganen.',
  ),
  kp.multi(
    'nachwachsend',
    'Welche Produkte stammen aus nachwachsenden Rohstoffen?',
    ['Leinen aus Flachsfasern', 'Bioethanol aus Zuckerrüben'],
    ['Benzin aus Erdöl', 'Kunststofftüten aus Erdöl', 'Steinkohle aus dem Bergwerk'],
    'Flachs und Zuckerrüben wachsen jedes Jahr nach. Erdöl und Steinkohle haben sich in Millionen Jahren gebildet und sind nicht ersetzbar.',
    'Nachwachsende Rohstoffe entlasten die Vorräte an fossilen Stoffen. Sie benötigen jedoch Anbauflächen.',
  ),
  kp.calc(
    'ertragszuwachs',
    'Der Weizenertrag steigt von 60 dt/ha auf 72 dt/ha. Um wie viel Prozent ist er gestiegen?',
    20,
    'integer',
    '%',
    '20 %',
    'Zuwachs: 72 − 60 = 12 dt/ha. 12 : 60 = 0,20, also 20 %.',
    'Der Ertrag hängt von Sorte, Düngung und Witterung ab. Prozentangaben helfen beim Vergleich von Jahren.',
  ),
  kp.sort(
    'kartoffel-jahr',
    'Ordne das Kartoffeljahr.',
    [
      'Saatkartoffeln werden in den Boden gelegt',
      'Aus den Augen wachsen Triebe und Blätter',
      'Die Blätter bilden Stärke, die in die Knollen wandert',
      'Die Knollen werden geerntet',
    ],
    'Erst werden Knollen gelegt, dann wachsen Triebe. Über den Sommer füllt sich die Knolle und im Herbst wird geerntet.',
    'Die Knollen sind Vorratsspeicher und zugleich Vermehrungsorgane. Aus ihnen wächst im nächsten Jahr die neue Pflanze.',
  ),
  kp.curve(
    'duengung-ertrag',
    'Ein Pflanzenbestand reagiert auf Dünger zunächst stark, später nur noch schwach. Ein weiteres Düngen bringt dann kaum noch Mehrertrag.',
    {
      question:
        'Ohne Stickstoffdünger liefert ein Feld 40 dt/ha. Mit steigender Stickstoffgabe von 0 bis 240 kg/ha nimmt der Ertrag zu und nähert sich 84 dt/ha. Zeichne den Ertrag über die Düngermenge.',
      xAxis: { min: 0, max: 240, step: 40, label: 'Stickstoffgabe in kg/ha' },
      yAxis: { min: 30, max: 90, step: 10, label: 'Ertrag in dt/ha' },
      sample: cdSamplesFromFunction((x) => 40 + 44 * (1 - Math.exp(-x / 60)), 0, 240, 25),
      features: [
        { type: 'startsAt', y: 40, tol: 5 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 240, minChange: 25 },
        { type: 'endsAt', y: 84, tol: 6 },
      ],
      solution: 'Eine ansteigende Kurve von 40 auf etwa 84 dt/ha, die zum Ende hin flacher wird.',
      explanation: 'Am Anfang bringt jede Düngergabe viel, später ist der Boden gesättigt und der Zuwachs wird klein.',
    },
  ),
)

// ═══ 10 · Keimung, Wachstum, Nachweise, Sezieren (Gym 5/6) ═══════════════════

const ke = bank('keimung-speicherstoffe-experimente', 'Wikipedia: Keimung', 'https://de.wikipedia.org/wiki/Keimung')

const KEIMUNG = gen(
  ke.sort(
    'protokoll-schema',
    'Ordne die Teile eines Versuchsprotokolls.',
    [
      'Aufgabenstellung',
      'Vorüberlegung',
      'Materialien',
      'Durchführung',
      'Beobachtung',
      'Auswertung',
      'Fehlerbetrachtung',
    ],
    'Ein Protokoll beginnt mit der Frage und der Vorüberlegung. Dann folgen Material und Durchführung, die Beobachtung, die Auswertung und zum Schluss die Fehlerbetrachtung.',
    'Mit dem Schema kann jeder den Versuch nachmachen. Beobachtung und Auswertung stehen getrennt, damit man Messung und Deutung nicht verwechselt.',
  ),
  ke.classify(
    'variablen',
    'Ein Versuch prüft: „Braucht ein Samen Wasser zum Keimen?“ Welche Rolle hat die Größe im Versuch?',
    ['Wird verändert', 'Bleibt gleich'],
    [
      ['Wassermenge', 0],
      ['Temperatur von 20 °C', 1],
      ['Samensorte', 1],
      ['Helligkeit im Dunkelschrank', 1],
    ],
    'Nur die untersuchte Bedingung, hier das Wasser, wird verändert. Alle anderen Bedingungen müssen gleich bleiben, damit das Ergebnis eindeutig ist.',
    'Die verändernde Größe heißt unabhängige Variable, das Messergebnis abhängige Variable. Alle gleich bleibenden Größen nennt man konstante Bedingungen.',
  ),
  ke.calc(
    'keimrate-1',
    'Von 40 Erbsen keimen 34. Wie hoch ist die Keimrate in Prozent?',
    85,
    'integer',
    '%',
    '85 %',
    '34 : 40 = 0,85, also 85 %.',
    'Die Keimrate sagt, wie viel Prozent der Samen auskeimen. Sie dient als Qualitätsmaß für Saatgut.',
  ),
  ke.calc(
    'keimrate-2',
    'In einem Versuch mit 50 Kressesamen beträgt die Keimrate 92 %. Wie viele Samen sind gekeimt?',
    46,
    'integer',
    'Samen',
    '46 Samen',
    '92 % von 50 sind 0,92 · 50 = 46.',
    'Kressesamen keimen schnell und eignen sich gut für Schulversuche. Meist reichen wenige Tage für ein klares Ergebnis.',
  ),
  ke.curve(
    'keimlingslaenge',
    'Beim Keimen beginnt das Wachstum erst, wenn der Samen genug Wasser aufgenommen hat. Danach nimmt die Länge des Keimlings stetig zu.',
    {
      question:
        'Ein Bohnensamen wird am Tag 0 gequollen angesetzt. Bis Tag 2 ist keine Veränderung sichtbar, danach wächst der Keimling bis Tag 10 auf 14 cm. Zeichne die Länge des Keimlings über die Zeit.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 16, step: 2, label: 'Länge in cm' },
      sample: cdSamplesFromFunction((t) => (t < 2 ? 0 : (14 * (t - 2)) / 8), 0, 10, 21),
      features: [
        { type: 'startsAt', y: 0, tol: 1 },
        { type: 'flat', from: 0, to: 1.5, tol: 1 },
        { type: 'monotonic', dir: 'increasing', from: 2, to: 10, minChange: 8 },
        { type: 'endsAt', y: 14, tol: 2.5 },
      ],
      solution: 'Zuerst bleibt die Länge bei 0 cm, ab Tag 2 steigt die Kurve auf etwa 14 cm.',
      explanation: 'Zuerst quillt der Samen und der Keimling wächst noch nicht sichtbar. Dann streckt er sich schnell.',
    },
  ),
  ke.multi(
    'fehlerquellen',
    'Ein Keimversuch liefert uneinheitliche Ergebnisse. Welche Fehlerquellen sind möglich?',
    ['Die Samenmenge war in den Ansätzen verschieden', 'Ein Ansatz stand wärmer als der andere'],
    ['Der Keimling wurde mit einem Lineal gemessen', 'Das Protokoll hatte eine Überschrift'],
    'Unterschiedliche Menge oder Temperatur verfälschen den Vergleich. Lineal und Überschrift sind keine Fehler.',
    'Ein sauber geplanter Versuch ändert nur eine Bedingung. Alle anderen müssen in allen Ansätzen gleich sein.',
  ),
  ke.cause(
    'bedingung-folge',
    'Welche Folge hat die Bedingung für die Keimung? Ordne zu. Eine Folge passt zu keiner Bedingung.',
    [
      ['Samen liegen in trockener Erde', 'Sie quellen nicht auf und keimen nicht'],
      ['Samen liegen ohne Luft unter Wasser', 'Sauerstoffmangel hemmt die Keimung'],
      ['Samen liegen im Kühlschrank bei 4 °C', 'Die Keimung verläuft sehr langsam'],
    ],
    ['Licht ist für jeden Samen zwingend nötig'],
    'Ohne Wasser, ohne Sauerstoff oder bei sehr niedriger Temperatur läuft der Stoffwechsel des Samens nicht an.',
    'Keimung ist ein Zusammenspiel von Wasser, Sauerstoff und Wärme. Ob Licht nötig ist, hängt von der Pflanzenart ab.',
  ),
  ke.mc(
    'licht',
    'Bohnensamen keimen im Dunkelschrank genauso gut wie auf der Fensterbank. Was folgt daraus?',
    'Die Keimung der Bohne ist unabhängig vom Licht',
    ['Licht hemmt die Keimung aller Samen', 'Bohnen brauchen Licht zum Keimen', 'Alle Samen keimen im Dunkeln besser'],
    'Der Versuch zeigt für die Bohne, dass Licht keine Voraussetzung ist. Für andere Arten, die Lichtkeimer, gilt das nicht.',
    'Viele Samen keimen im Boden ohne Licht. Lichtkeimer wie manche Salatsorten brauchen dagegen Licht.',
  ),
  ke.match(
    'nachweis-werkzeug',
    'Welche Aufgabe hat das Hilfsmittel? Ordne zu. Eine Aufgabe passt zu keinem Hilfsmittel.',
    ['Iod-Kaliumiodid-Lösung', 'Fettfleckprobe auf Papier', 'Skalpell und Lupe', 'Pinzette'],
    [
      'Blauschwarze Färbung zeigt Stärke',
      'Ein durchscheinender Fleck zeigt Fett',
      'Samen längs aufschneiden und den Keimling betrachten',
      'Kleine Teile festhalten und abtrennen',
    ],
    'Zeigt den Eiweißanteil durch Schäumen',
    'Mit Iodlösung weist man Stärke nach und mit der Fettfleckprobe Fett. Skalpell und Lupe dienen zum Sezieren, die Pinzette hält kleine Teile.',
    'Zur Untersuchung von Samen braucht man Nachweise und Werkzeuge. So erkennt man, welche Stoffe und Organe vorhanden sind.',
  ),
  ke.sort(
    'sezieren-bohne',
    'Ordne das Sezieren eines Bohnensamens.',
    [
      'Den Samen über Nacht in Wasser quellen lassen',
      'Die Samenschale vorsichtig abziehen',
      'Die beiden Keimblätter auseinanderklappen',
      'Den Keimling mit der Lupe betrachten',
    ],
    'Gequollene Samen lassen sich leichter öffnen. Man entfernt die Schale und klappt die Keimblätter auf, dann kann man den Keimling untersuchen.',
    'Im aufgeklappten Samen sieht man Keimwurzel, Sprossachse und kleine Blattanlagen. Die großen Keimblätter sind der Nährstoffspeicher.',
  ),
  ke.cloze(
    'keimbedingung-luecke',
    'Ergänze die Keimbedingungen.',
    'Zur Keimung braucht ein Samen Wasser, ___ und eine geeignete ___.',
    [['Sauerstoff', 'Luft'], ['Temperatur', 'Wärme']],
    'Samen brauchen neben Wasser auch Sauerstoff für die Atmung und eine passende Temperatur.',
    'Diese Bedingungen setzen den Stoffwechsel im ruhenden Samen in Gang. Fehlt eine, bleibt der Samen im Ruhezustand.',
  ),
  ke.text(
    'kontrollansatz',
    'Wie heißt der Ansatz, der sich vom Versuchsansatz nur in der untersuchten Bedingung unterscheidet und zum Vergleich dient?',
    ['kontrollansatz', 'kontrolle', 'kontrollversuch', 'der kontrollansatz'],
    'Kontrollansatz',
    'Mit ihm erkennt man, was unter den normalen Bedingungen passiert. Nur so lässt sich die Wirkung der untersuchten Bedingung beurteilen.',
    'Zu jedem Versuch gehört ein solcher Vergleich. Wer ihn weglässt, kann Zufälle nicht von Wirkungen unterscheiden.',
  ),
  ke.multi(
    'vorueberlegung',
    'Welche Angaben gehören in die Vorüberlegung?',
    ['Eine begründete Hypothese', 'Die Bedingung, die verändert wird'],
    ['Die Messwerte des Versuchs', 'Das Ergebnis der Auswertung', 'Die Fehlerbetrachtung'],
    'In der Vorüberlegung plant man den Versuch und stellt eine Hypothese auf. Messwerte, Ergebnisse und Fehler folgen erst später.',
    'Die Hypothese ist eine überprüfbare Vermutung, die aus dem Vorwissen begründet wird. Der Versuch soll sie bestätigen oder widerlegen.',
  ),
  ke.classify(
    'protokoll-teil',
    'Beobachtung oder Auswertung? Ordne die Sätze dem Protokollteil zu.',
    ['Beobachtung', 'Auswertung'],
    [
      ['Nach 3 Tagen sind 8 von 10 Samen gekeimt', 0],
      ['Samen brauchen Wasser, weil ohne Wasser keiner keimte', 1],
      ['Die Keimwurzel ist 4 mm lang', 0],
      ['Die Hypothese wurde bestätigt', 1],
    ],
    'Die Beobachtung hält fest, was man sieht und misst. Die Auswertung zieht daraus Schlüsse und prüft die Hypothese.',
    'Diese Trennung macht Versuche überprüfbar. Zwei Menschen können dieselbe Beobachtung unterschiedlich deuten.',
  ),
  ke.mc(
    'quellung',
    'Was geschieht zu Beginn der Keimung als Erstes?',
    'Der Samen nimmt Wasser auf und quillt',
    ['Die Keimwurzel durchbricht die Erde', 'Der Samen bildet die ersten Laubblätter', 'Der Samen bildet Pollen'],
    'Erst muss der Samen Wasser aufnehmen. Dadurch wird er weich und der Stoffwechsel startet.',
    'Die Quellung sprengt manchmal die Samenschale. Danach kann die Keimwurzel austreten.',
  ),
  ke.calc(
    'mittelwert',
    'In drei Parallelansätzen messen die Keimlinge 12 mm, 15 mm und 18 mm. Wie groß ist der Mittelwert?',
    15,
    'integer',
    'mm',
    '15 mm',
    '(12 + 15 + 18) : 3 = 45 : 3 = 15 mm.',
    'Parallelansätze gleichen Zufallsschwankungen aus. Der Mittelwert ist verlässlicher als ein einzelner Messwert.',
  ),
)

// ═══ 11 · Diffusion und Osmose (Gym 7/8) ═════════════════════════════════════

const os = bank('diffusion-osmose-sek1', 'Wikipedia: Osmose', 'https://de.wikipedia.org/wiki/Osmose')

const OSMOSE = gen(
  os.sort(
    'kartoffel-versuch',
    'Ordne den Ablauf des Osmose-Modellversuchs mit Kartoffelstücken.',
    [
      'Gleich große Kartoffelstücke abwiegen',
      'Ein Stück in Wasser, ein Stück in Salzlösung legen',
      'Nach einigen Stunden die Stücke abtupfen',
      'Die Stücke erneut wiegen und die Massen vergleichen',
    ],
    'Zuerst wird das Ausgangsgewicht bestimmt. Nach der Wartezeit tupft man ab und wiegt erneut, damit man die Veränderung vergleichen kann.',
    'Beim Abtupfen entfernt man anhaftende Flüssigkeit, damit sie das Messergebnis nicht verfälscht. Die Massenänderung zeigt, ob Wasser aufgenommen oder abgegeben wurde.',
  ),
  os.cause(
    'konzentration-wasser',
    'In welche Richtung wandert das Wasser? Ordne zu. Eine Folge passt zu keiner Situation.',
    [
      ['Die Lösung außen ist konzentrierter als der Zellsaft', 'Wasser strömt aus der Zelle heraus'],
      ['Eine Zelle liegt in reinem Wasser', 'Wasser strömt ein und der Turgor steigt'],
      ['Eine Rosine liegt in Wasser', 'Sie quillt auf'],
    ],
    ['Salz strömt in die Zelle, Wasser bleibt unverändert'],
    'Wasser wandert durch die Membran zur konzentrierteren Lösung. In reinem Wasser nehmen Zellen Wasser auf und quellen.',
    'Die Membran lässt Wasser durch, größere gelöste Teilchen aber nicht. Dadurch richtet sich die Wasserbewegung nach dem Konzentrationsunterschied.',
  ),
  os.curve(
    'massenaenderung',
    'Kartoffelstücke verlieren in Salzlösung Wasser. Zu Beginn geht es schnell, später immer langsamer, bis der Ausgleich erreicht ist.',
    {
      question:
        'Ein Kartoffelstück liegt in konzentrierter Salzlösung. Seine Masse ändert sich in 180 Minuten um insgesamt −12 % gegenüber dem Start. Zeichne die Masseänderung in Prozent über die Zeit.',
      xAxis: { min: 0, max: 180, step: 30, label: 'Zeit t in min' },
      yAxis: { min: -15, max: 5, step: 5, label: 'Masseänderung in %' },
      sample: cdSamplesFromFunction((t) => -12 * (1 - Math.exp(-t / 50)), 0, 180, 37),
      features: [
        { type: 'startsAt', y: 0, tol: 2 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 180, minChange: 6 },
        { type: 'endsAt', y: -12, tol: 3 },
      ],
      solution: 'Eine fallende Kurve von 0 % auf etwa −12 %, die zum Ende hin flacher wird.',
      explanation: 'Das Stück gibt Wasser ab und wird leichter. Wenn sich die Konzentrationen angleichen, endet der Wasserverlust.',
    },
  ),
  os.img(
    'bild-pflanzenzelle',
    'Beschrifte vier Teile der Pflanzenzelle, die bei der Osmose eine Rolle spielen.',
    PLANT_CELL_ASSET,
    ['zellplasma', 'zellmembran', 'zellwand', 'vakuole'],
    ['Zellkern', 'Chloroplast'],
    'Das Zellplasma füllt die Zelle aus, die Zellmembran begrenzt es. Außen liegt die feste Zellwand und im Inneren die wasserreiche Vakuole.',
    'Bei der Plasmolyse zieht sich das Plasma mit der Membran von der Zellwand zurück. Die Zellwand behält ihre Form.',
  ),
  os.multi(
    'osmose-deutung',
    'Gemüsestücke in Salzwasser werden weich. Welche Aussagen erklären das?',
    ['Wasser verlässt die Zellen durch die Membran', 'Der Turgor in den Zellen sinkt'],
    ['Salz löst die Zellwände auf', 'Die Zellen fressen das Salz', 'Die Zellen bilden mehr Zellsaft'],
    'Das Salzwasser ist konzentrierter als der Zellsaft, deshalb tritt Wasser aus. Dadurch sinkt der Druck in den Zellen und das Gewebe erschlafft.',
    'Der Turgor hält krautige Pflanzenteile fest. Fehlt er, welken die Pflanzen.',
  ),
  os.calc(
    'prozent-abnahme',
    'Ein Kartoffelstück wiegt zu Beginn 20,0 g und nach der Salzlösung 17,0 g. Um wie viel Prozent hat seine Masse abgenommen?',
    15,
    'integer',
    '%',
    '15 %',
    'Abnahme: 20,0 − 17,0 = 3,0 g. 3,0 : 20,0 = 0,15, also 15 %.',
    'Mit der prozentualen Änderung kann man Ergebnisse von Stücken verschiedener Ausgangsmasse vergleichen. Dabei bezieht man die Änderung immer auf die Masse zu Beginn.',
  ),
  os.calc(
    'prozent-zunahme',
    'Ein Kartoffelstück von 25 g nimmt in destilliertem Wasser um 8 % zu. Welche Masse hat es danach?',
    27,
    'integer',
    'g',
    '27 g',
    '8 % von 25 g sind 2 g. Neue Masse: 25 g + 2 g = 27 g.',
    'Die Zunahme zeigt, dass das Gewebe Wasser aufgenommen hat. Der Turgor steigt dabei an.',
  ),
  os.match(
    'begriffe',
    'Was bedeutet der Begriff? Ordne zu. Eine Erklärung passt zu keinem Begriff.',
    ['Diffusion', 'Osmose', 'Plasmolyse', 'Turgor'],
    [
      'Teilchen verteilen sich von selbst gleichmäßig im Raum',
      'Wasser wandert durch eine halbdurchlässige Membran',
      'Das Plasma löst sich von der Zellwand ab',
      'Innendruck der Zelle gegen die Zellwand',
    ],
    'Umwandlung von Kohlenstoffdioxid in Zucker',
    'Diffusion verteilt Teilchen, Osmose bewegt Wasser durch eine Membran. Bei der Plasmolyse löst sich das Plasma ab, der Turgor ist der Zellinnendruck.',
    'Alle vier Begriffe beschreiben Vorgänge, die auf der Bewegung von Teilchen beruhen. Sie erklären Wasseraufnahme und Welken.',
  ),
  os.classify(
    'diffusion-osmose',
    'Diffusion oder Osmose? Ordne die Beispiele zu.',
    ['Diffusion', 'Osmose'],
    [
      ['Ein Duftstoff verteilt sich im Zimmer', 0],
      ['Ein Tintentropfen färbt ruhiges Wasser', 0],
      ['Eine Rosine quillt in Wasser', 1],
      ['Wasser tritt in ein Wurzelhaar ein', 1],
    ],
    'Duft und Tinte verteilen sich ohne Membran. Bei Rosine und Wurzelhaar geht Wasser durch eine halbdurchlässige Membran.',
    'Osmose ist ein Sonderfall der Diffusion, bei dem eine Membran nur das Lösungsmittel durchlässt. Beides läuft ohne Energieaufwand ab.',
  ),
  os.mc(
    'halbdurchlaessig',
    'Was bedeutet „halbdurchlässig“ bei einer Membran?',
    'Wasser passiert, größere gelöste Teilchen nicht',
    ['Alle Stoffe passieren in beide Richtungen', 'Nur Licht kann die Membran passieren', 'Stoffe passieren nur von außen nach innen'],
    'Eine halbdurchlässige Membran lässt nur bestimmte Teilchen durch, zum Beispiel Wasser. Größere gelöste Teilchen bleiben zurück.',
    'Diese Eigenschaft ist die Voraussetzung für die Osmose. Biologische Membranen sind in der Regel halbdurchlässig.',
  ),
  os.cloze(
    'osmose-luecke',
    'Ergänze den Fachbegriff.',
    'Die Wasserbewegung durch eine halbdurchlässige Membran heißt ___.',
    [['Osmose']],
    'Osmose beschreibt die gerichtete Bewegung von Wasser durch eine Membran.',
    'Sie läuft in Richtung der konzentrierteren Lösung. So nehmen Wurzelhaare Wasser aus dem Boden auf.',
  ),
  os.text(
    'turgor-wort',
    'Wie heißt der Druck, mit dem der Zellinhalt von innen gegen die Zellwand drückt?',
    ['turgor', 'der turgor', 'zellturgor', 'turgordruck'],
    'Turgor',
    'Er entsteht, wenn die Zelle Wasser aufnimmt. Dieser Druck macht krautige Pflanzenteile prall und fest.',
    'Fehlt er, welken die Pflanzen. Nach dem Gießen richten sie sich wieder auf.',
  ),
  os.mc(
    'salat-erholt',
    'Warum richtet sich ein welker Salat in Wasser wieder auf?',
    'Wasser strömt in die Zellen, der Turgor steigt',
    ['Die Zellwände werden dicker und fester', 'Die Blätter nehmen Licht und Luft auf', 'Die Zellen teilen sich schnell und stark'],
    'In Wasser nehmen die Zellen durch Osmose Wasser auf. Dadurch steigt der Druck in den Zellen und das Blatt wird wieder fest.',
    'Das Gewebe dehnt sich dabei, ohne dass neue Zellen entstehen. Die feste Zellwand verhindert das Platzen.',
  ),
  os.sort(
    'plasmolyse-ablauf',
    'Ordne die Beobachtung einer Plasmolyse an Zwiebelzellen.',
    [
      'Zwiebelhaut in Wasser mikroskopieren: Die Zellen sind prall',
      'Konzentrierte Salzlösung auf das Präparat geben',
      'Wasser verlässt die Vakuole, das Plasma schrumpft',
      'Das Plasma löst sich von der Zellwand ab',
    ],
    'Man beobachtet zuerst die Zellen in Wasser. Nach der Salzlösung verlässt Wasser die Zelle und das Plasma zieht sich zurück.',
    'Legt man das Präparat wieder in Wasser, kann die Plasmolyse rückgängig werden. Das zeigt, dass die Zellen leben.',
  ),
  os.mc(
    'wasser-richtung',
    'Der Zellsaft entspricht einer 0,9-prozentigen Salzlösung, außen liegt eine 3-prozentige Lösung. Wohin wandert das Wasser?',
    'Aus der Zelle heraus in die Außenlösung',
    ['Von der Außenlösung in die Zelle hinein', 'Es bleibt vollständig in der Zelle', 'Es verdunstet aus der Zelle in die Luft'],
    'Außen ist die Lösung konzentrierter. Das Wasser wandert zur konzentrierteren Lösung und verlässt die Zelle.',
    'Dieser Fall führt zur Plasmolyse. Der Konzentrationsunterschied gelöster Teilchen bestimmt die Richtung der Wasserbewegung.',
  ),
)

// ═══ 12 · Bedeutung der Pflanzen, landwirtschaftliche Produktion (Gym 7/8) ═══

const pb = bank('pflanzen-bedeutung-landwirtschaft', 'Wikipedia: Landwirtschaft', 'https://de.wikipedia.org/wiki/Landwirtschaft')

const PFLANZEN_BEDEUTUNG = gen(
  pb.classify(
    'bedeutung-kategorien',
    'Welche Bedeutung der Pflanzen zeigt das Beispiel? Ordne zu.',
    ['Nahrungsgrundlage', 'Sauerstoffproduzent', 'Lebensraum', 'Rohstoffquelle'],
    [
      ['Getreidekörner werden zu Brot', 0],
      ['Fotosynthese setzt ein Gas frei, das wir einatmen', 1],
      ['Hecken bieten Vögeln Nistplätze', 2],
      ['Holz wird zu Möbeln verarbeitet', 3],
      ['Wiesen sind Heimat vieler Insekten', 2],
    ],
    'Getreide ernährt, die Fotosynthese liefert Sauerstoff. Hecken und Wiesen sind Lebensräume und Holz ist ein Rohstoff.',
    'Pflanzen erfüllen mehrere Aufgaben gleichzeitig. Sie sind die Grundlage fast aller Lebensgemeinschaften.',
  ),
  pb.cause(
    'ueberduengung',
    'Welche Folge hat die Maßnahme? Ordne zu. Eine Folge passt zu keiner Maßnahme.',
    [
      ['Zu viel Stickstoffdünger wird vom Regen ausgewaschen', 'Nitrat gelangt ins Grundwasser'],
      ['Dünger fließt in einen See', 'Algen wachsen stark und später entsteht Sauerstoffmangel'],
      ['Trockengebiete werden stark bewässert', 'Der Boden versalzt'],
    ],
    ['Die Wassertiere vermehren sich dadurch dauerhaft'],
    'Zu viel Dünger belastet Grundwasser und Gewässer. Bei starker Bewässerung bleiben Salze im Boden zurück.',
    'Auch Maßnahmen zur Ertragssteigerung können Nebenwirkungen haben. Deshalb muss man Nutzen und Folgen abwägen.',
  ),
  pb.multi(
    'ertragsmassnahmen',
    'Welche Maßnahmen können die landwirtschaftliche Produktion steigern?',
    ['Düngung mit Nährsalzen', 'Züchtung ertragreicher Sorten', 'Bewässerung in Trockenzeiten'],
    ['Verzicht auf Saatgut', 'Alle Felder brach liegen lassen'],
    'Nährsalze, bessere Sorten und Wasser fördern das Wachstum. Ohne Saatgut oder auf brachliegenden Feldern entsteht kein Ertrag.',
    'Die Produktion stieg seit 1950 stark an. Dazu trugen Züchtung, Düngung und Pflanzenschutz bei.',
  ),
  pb.calc(
    'ertrag-hektar',
    'Auf 12 ha werden 96 t Weizen geerntet. Wie viele Tonnen sind das je Hektar?',
    8,
    'integer',
    't/ha',
    '8 t je Hektar',
    '96 t : 12 ha = 8 t je Hektar.',
    'Der Ertrag je Fläche ist die wichtigste Kennzahl im Pflanzenbau. Er hängt von Boden, Klima und Pflege ab.',
  ),
  pb.calc(
    'flaeche-anteil',
    'Ein Betrieb hat 250 ha Fläche. Auf 35 % wächst Raps. Wie viele Hektar sind das?',
    87.5,
    'decimal',
    'ha',
    '87,5 Hektar',
    '35 % von 250 ha sind 0,35 · 250 ha = 87,5 ha.',
    'Betriebe verteilen ihre Fläche auf mehrere Kulturen. Das senkt das Risiko bei Missernten.',
  ),
  pb.curve(
    'ertragsentwicklung',
    'Der Weizenertrag ist in Deutschland über Jahrzehnte gestiegen. In einem Diagramm sieht man diese Entwicklung über die Zeit.',
    {
      question:
        'In dieser Aufgabe liegt der Weizenertrag im Jahr 1960 bei 40 dt/ha und im Jahr 2020 bei 80 dt/ha. Zeichne eine gleichmäßig ansteigende Entwicklung über diese Jahre.',
      xAxis: { min: 1960, max: 2020, step: 10, label: 'Jahr' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Ertrag in dt/ha' },
      sample: cdSamplesFromFunction((x) => 40 + (40 * (x - 1960)) / 60, 1960, 2020, 13),
      features: [
        { type: 'startsAt', y: 40, tol: 8 },
        { type: 'monotonic', dir: 'increasing', from: 1960, to: 2020, minChange: 25 },
        { type: 'endsAt', y: 80, tol: 8 },
      ],
      solution: 'Eine ansteigende Linie von 40 dt/ha im Jahr 1960 auf 80 dt/ha im Jahr 2020.',
      explanation: 'Durch Züchtung, Düngung und Pflanzenschutz verdoppelte sich der Ertrag in dieser Aufgabe.',
    },
  ),
  pb.match(
    'massnahme-folge',
    'Welche Nebenwirkung gehört zur Maßnahme? Ordne zu. Eine Nebenwirkung passt zu keiner Maßnahme.',
    ['Mineraldünger', 'Pflanzenschutzmittel', 'Züchtung', 'Bewässerung'],
    [
      'Mehr Nährsalze, aber die Gefahr der Überdüngung',
      'Weniger Schädlinge, aber auch Nützlinge können betroffen sein',
      'Höhere Erträge, aber die Sortenvielfalt nimmt ab',
      'Mehr Ertrag bei Trockenheit, aber hoher Wasserverbrauch',
    ],
    'Verbesserte Bodenvielfalt ohne jeden Nachteil',
    'Jede Maßnahme bringt Vorteile, aber auch mögliche Nachteile. Deshalb wägt man ab, wie viel davon sinnvoll ist.',
    'Moderne Landwirtschaft versucht, Nebenwirkungen zu begrenzen. Dazu dienen zum Beispiel Düngepläne und gezielter Pflanzenschutz.',
  ),
  pb.sort(
    'eutrophierung',
    'Ordne die Kette der Überdüngung eines Teichs.',
    [
      'Ein Acker wird stark gedüngt',
      'Regen schwemmt Nitrat in den Teich',
      'Algen vermehren sich massenhaft',
      'Der Abbau abgestorbener Algen verbraucht Sauerstoff',
    ],
    'Der Dünger gelangt über Regen in den Teich. Dort fördert er das Algenwachstum, beim Abbau der Algen wird Sauerstoff verbraucht.',
    'Sauerstoffmangel kann zum Fischsterben führen. Diese Folge nennt man Eutrophierung.',
  ),
  pb.mc(
    'luft-bedeutung',
    'Warum sind Wälder und Felder für die Atmosphäre bedeutsam?',
    'Sie binden Kohlenstoffdioxid und geben Sauerstoff ab',
    ['Sie wandeln Sauerstoff in Kohlenstoffdioxid um', 'Sie erzeugen Wasserstoff aus Luft', 'Sie filtern nur Stickstoff aus der Luft'],
    'Grüne Pflanzen nehmen bei der Fotosynthese Kohlenstoffdioxid auf und geben Sauerstoff ab. Dadurch wirken sie auf die Zusammensetzung der Luft.',
    'Wälder speichern große Mengen Kohlenstoff in Holz und Boden. Ihre Zerstörung kann deshalb das Klima beeinflussen.',
  ),
  pb.multi(
    'folgen-intensiv',
    'Welche Folgen kann intensive Landwirtschaft haben?',
    ['Lebensräume von Wildtieren gehen verloren', 'Gewässer werden durch Nährstoffe belastet'],
    ['Die Artenvielfalt auf dem Acker nimmt zu', 'Der Wasserverbrauch sinkt'],
    'Große Felder und Spritzmittel nehmen Wildtieren den Platz, Nährstoffe können Gewässer belasten. Mehr Arten oder weniger Wasserverbrauch sind nicht typisch.',
    'Landwirtschaft prägt weite Teile der Landschaft. Naturnahe Randstreifen können die Folgen mildern.',
  ),
  pb.text(
    'monokultur',
    'Wie nennt man den Anbau nur einer Nutzpflanzenart über viele Jahre auf derselben Fläche?',
    ['monokultur', 'die monokultur', 'monokulturen'],
    'Monokultur',
    'Auf solchen Flächen vermehren sich Schädlinge und Krankheiten leicht. Der Boden wird einseitig beansprucht.',
    'Mit Fruchtfolge wechselt man die Pflanzen von Jahr zu Jahr. Das beugt solchen Problemen vor.',
  ),
  pb.cloze(
    'eutroph-luecke',
    'Ergänze den Satz.',
    'Zu viele Nährstoffe in einem Gewässer führen zur ___. Algen wachsen dann stark, und beim Abbau fehlt ___.',
    [['Eutrophierung', 'Überdüngung'], ['Sauerstoff']],
    'Ein Überangebot an Nährstoffen löst eine Kette von Folgen aus. Am Ende leidet das Leben im Wasser.',
    'In sauberen Gewässern sind Nährstoffe knapp. Deshalb wirken schon kleine Zusätze stark.',
  ),
  pb.classify(
    'massnahmen-wirkung',
    'Ertragssteigernd oder naturschonend? Ordne die Maßnahme der Hauptwirkung zu.',
    ['Ertragssteigernd', 'Naturschonend'],
    [
      ['Mineraldünger ausbringen', 0],
      ['Blühstreifen am Feldrand anlegen', 1],
      ['Eine ertragsstarke Sorte anbauen', 0],
      ['Hecken pflanzen', 1],
      ['Fruchtfolge einhalten', 1],
    ],
    'Dünger und ertragsstarke Sorten erhöhen den Ertrag. Blühstreifen, Hecken und Fruchtfolge schonen Natur und Boden.',
    'Viele Maßnahmen haben mehrere Wirkungen zugleich. Man ordnet sie hier nach dem wichtigsten Effekt.',
  ),
  pb.calc(
    'ertrag-prozent',
    'Der Ertrag steigt von 40 dt/ha auf 80 dt/ha. Um wie viel Prozent ist er gestiegen?',
    100,
    'integer',
    '%',
    '100 %',
    'Der Zuwachs beträgt 80 − 40 = 40 dt/ha. 40 : 40 = 1, also 100 %.',
    'Eine Verdopplung entspricht einer Zunahme um 100 Prozent. Das zeigt, wie stark Züchtung und Pflege wirken können.',
  ),
  pb.sort(
    'winterweizen',
    'Ordne das Anbaujahr von Winterweizen.',
    [
      'Aussaat im Herbst',
      'Keimung und Überwinterung als junge Pflanze',
      'Wachstum und Ährenbildung im Frühjahr',
      'Ernte im Hochsommer',
    ],
    'Winterweizen wird im Herbst gesät und überwintert als Jungpflanze. Im Frühjahr wächst er weiter und wird im Hochsommer geerntet.',
    'Die Überwinterung gibt der Pflanze einen Wachstumsvorsprung im Frühjahr. Sommerweizen wird dagegen erst im Frühjahr gesät.',
  ),
)

// ═══ 13 · Pflanzenwachstum: Licht, Wasser, Nährsalz (Gym 9) ══════════════════

const pw = bank('pflanzenwachstum-licht-wasser-naehrsalz', 'Wikipedia: Pflanzenernährung', 'https://de.wikipedia.org/wiki/Pflanzenernährung')

/** Wachstumskurve (S-Form) einer Pflanze über 21 Tage, Höhe in cm. */
const sKurve = (t: number) => 20 / (1 + Math.exp(-(t - 10) / 2.5))

const WACHSTUM = gen(
  pw.classify(
    'variablen',
    'Ein Versuch prüft den Einfluss von Licht auf das Wachstum von Kresse. Welche Rolle hat die Größe?',
    ['Unabhängige Variable', 'Abhängige Variable', 'Konstante Bedingung'],
    [
      ['Lichtmenge je Ansatz', 0],
      ['Sprosshöhe nach 14 Tagen', 1],
      ['Wassermenge beim Gießen', 2],
      ['Art des Substrats', 2],
    ],
    'Die Lichtmenge wird gezielt verändert, die Sprosshöhe wird gemessen. Wassermenge und Substrat bleiben in allen Ansätzen gleich.',
    'Nur wenn eine einzige Größe verändert wird, lässt sich ein Unterschied im Ergebnis dieser Größe zuordnen. Alle anderen Größen müssen konstant bleiben.',
  ),
  pw.cause(
    'mangel-symptom',
    'Welches Symptom zeigt sich bei dem Mangel? Ordne zu. Ein Symptom passt zu keinem Mangel.',
    [
      ['Stickstoffmangel', 'Das ganze Blatt wird hellgrün bis gelb und der Wuchs bleibt schwach'],
      ['Kaliummangel', 'Blattränder werden braun und vertrocknen'],
      ['Lichtmangel', 'Lange, dünne und blasse Triebe'],
    ],
    ['Rote Blüten entstehen in großer Zahl'],
    'Stickstoff wird für Blattgrün und Eiweiße gebraucht. Kalium reguliert den Wasserhaushalt und bei Lichtmangel streckt sich die Pflanze zum Licht.',
    'Mangelsymptome erkennt man an Farbe und Wuchs. Sie helfen Gärtnern zu erkennen, was der Pflanze fehlt.',
  ),
  pw.curve(
    'wachstumskurve',
    'Die Höhe einer Pflanze nimmt zunächst langsam, dann schnell und zuletzt wieder langsam zu. Am Ende hat sie ihre Endhöhe erreicht und wächst kaum noch.',
    {
      question:
        'Eine Kressepflanze wächst bei guter Versorgung in 20 Tagen auf etwa 20 cm. Zeichne ihre Höhe über die Zeit.',
      xAxis: { min: 0, max: 20, step: 2, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 24, step: 4, label: 'Höhe in cm' },
      sample: cdSamplesFromFunction(sKurve, 0, 20, 21),
      features: [
        { type: 'startsAt', y: 1, tol: 3 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 20, minChange: 12 },
        { type: 'endsAt', y: 19, tol: 4 },
      ],
      solution: 'Eine S-förmige Kurve von nahe 0 auf etwa 19 bis 20 cm: erst langsam, in der Mitte steil, am Ende flach.',
      explanation: 'Am Anfang sind wenige Zellen teilungsfähig, in der Mitte wächst die Pflanze schnell. Am Ende ist die Endhöhe erreicht.',
    },
  ),
  pw.calc(
    'mittelwert-hoehe',
    'Vier Pflanzen eines Ansatzes sind 12 cm, 14 cm, 15 cm und 11 cm hoch. Wie groß ist die mittlere Höhe?',
    13,
    'integer',
    'cm',
    '13 cm',
    '(12 + 14 + 15 + 11) : 4 = 52 : 4 = 13 cm.',
    'Der Mittelwert gleicht Zufallsunterschiede zwischen einzelnen Pflanzen aus. Je mehr Pflanzen, desto verlässlicher ist er.',
  ),
  pw.calc(
    'prozent-unterschied',
    'Pflanzen im Kontrollansatz sind 20 cm hoch, Pflanzen mit Nährsalzmangel 15 cm. Um wie viel Prozent sind sie niedriger?',
    25,
    'integer',
    '%',
    '25 %',
    'Der Unterschied beträgt 5 cm. 5 : 20 = 0,25, also 25 %.',
    'Mit Prozentangaben kann man Versuche vergleichen, auch wenn die Ausgangswerte verschieden sind. Der Bezugswert ist dabei der Kontrollansatz.',
  ),
  pw.multi(
    'versuchsfehler',
    'Welche Fehler machen den Vergleich in einem Wachstumsversuch unzuverlässig?',
    ['Pro Ansatz wurde eine einzige Pflanze verwendet', 'Neben der Lichtmenge wurde auch die Temperatur verändert'],
    ['Alle Ansätze wurden am selben Tag gestartet', 'Alle Pflanzen bekamen gleich viel Wasser', 'Es wurde ein Kontrollansatz angelegt'],
    'Mit nur einer Pflanze könnte der Zufall das Ergebnis bestimmen. Wird mehr als eine Bedingung verändert, weiß man nicht, welche gewirkt hat.',
    'Zuverlässige Versuche haben mehrere Wiederholungen und ändern genau eine Bedingung. Der Kontrollansatz liefert den Vergleich.',
  ),
  pw.sort(
    'versuchsablauf',
    'Ordne den Ablauf eines Wachstumsversuchs.',
    [
      'Frage und Hypothese formulieren',
      'Ansätze mit einer veränderten Bedingung vorbereiten',
      'Pflanzen gleichmäßig pflegen und regelmäßig messen',
      'Messwerte in Tabelle und Diagramm darstellen',
      'Ergebnis deuten und die Hypothese prüfen',
    ],
    'Man beginnt mit der Hypothese, plant die Ansätze und misst dann regelmäßig. Danach werden die Werte dargestellt und gedeutet.',
    'Die Reihenfolge verhindert, dass man die Hypothese nachträglich an die Ergebnisse anpasst. Das macht die Untersuchung glaubwürdig.',
  ),
  pw.match(
    'naehrsalz-aufgabe',
    'Welche Aufgabe hat der Nährstoff in der Pflanze? Ordne zu. Eine Aufgabe passt zu keinem Nährstoff.',
    ['Stickstoff (Nitrat)', 'Phosphat', 'Kalium', 'Magnesium'],
    [
      'Baustoff für Eiweiße und Blattgrün',
      'Baustein von Erbsubstanz und Energieträgern',
      'Regelt den Wasserhaushalt und die Spaltöffnungen',
      'Zentraler Bestandteil des Blattgrüns',
    ],
    'Gas, das bei der Fotosynthese entsteht',
    'Stickstoff steckt in Eiweißen, Phosphat in Erbsubstanz und Energieträgern. Kalium steuert den Wasserhaushalt und Magnesium sitzt im Zentrum des Blattgrüns.',
    'Dünger enthält diese Nährsalze, damit der Boden sie nachliefert. Fehlt einer, können die Pflanzen nicht normal wachsen.',
  ),
  pw.mc(
    'kontrolle-aufgabe',
    'Wozu dient der Kontrollansatz in einem Wachstumsversuch?',
    'Er zeigt als Vergleich die Normalentwicklung',
    ['Er verhindert den Befall durch Schädlinge', 'Er ersetzt die regelmäßigen Messungen', 'Er macht alle Pflanzen gleich groß'],
    'Ohne Vergleichsansatz weiß man nicht, ob die Veränderung der Bedingung tatsächlich gewirkt hat.',
    'Der Kontrollansatz wird möglichst genauso behandelt wie die anderen, nur ohne die untersuchte Veränderung. Dadurch macht man die Wirkung sichtbar.',
  ),
  pw.mc(
    'etiolement',
    'Eine Bohne wächst im Dunkelschrank sehr hoch, bleibt aber blass und dünn. Welche Erklärung stimmt?',
    'Die Pflanze streckt sich auf der Suche nach Licht',
    ['Die Pflanze hat zu viel Licht abbekommen', 'Die Pflanze hat zu viel Blattgrün gebildet', 'Dunkelheit fördert die Fotosynthese'],
    'Fehlt das Licht, streckt sich der Spross besonders stark, damit er ans Licht gelangt. Ohne Licht wird kein Blattgrün gebildet.',
    'Diese Reaktion nennt man Vergeilung. Sie ist ein Beispiel dafür, wie Pflanzen ihr Wachstum an die Umwelt anpassen.',
  ),
  pw.text(
    'hypothese-wort',
    'Wie nennt man eine überprüfbare Vermutung, die man vor einem Versuch aufstellt?',
    ['hypothese', 'die hypothese'],
    'Hypothese',
    'Sie wird aus Vorwissen oder Beobachtungen begründet. Der Versuch zeigt dann, ob sie zutrifft.',
    'Eine gute Vermutung ist so formuliert, dass sie sich widerlegen lässt. Nur dann kann der Versuch sie prüfen.',
  ),
  pw.cloze(
    'variablen-luecke',
    'Ergänze die Fachbegriffe.',
    'Die Bedingung, die man im Versuch gezielt verändert, heißt ___ Variable. Das gemessene Ergebnis heißt ___ Variable.',
    [['unabhängige'], ['abhängige']],
    'Die veränderte Größe ist unabhängig, die gemessene hängt davon ab.',
    'In Diagrammen trägt man die verändernde Größe meist auf der waagerechten Achse auf. Die gemessene Größe steht auf der senkrechten Achse.',
  ),
  pw.match(
    'messgroesse',
    'Wie wird die Größe gemessen? Ordne zu. Eine Methode passt zu keiner Größe.',
    ['Höhe', 'Frischmasse', 'Trockenmasse', 'Blattfläche'],
    [
      'Mit dem Lineal messen',
      'Die frische Pflanze wiegen',
      'Nach dem Trocknen im Ofen wiegen',
      'Den Blattumriss auf Millimeterpapier auszählen',
    ],
    'Die Farbe der Wurzel nach der Iodprobe prüfen',
    'Die Höhe misst man mit dem Lineal. Frisch- und Trockenmasse bestimmt man durch Wiegen, die Blattfläche durch Auszählen von Kästchen.',
    'Die Trockenmasse gibt an, wie viel Substanz die Pflanze wirklich aufgebaut hat. Die Frischmasse schwankt mit dem Wassergehalt.',
  ),
  pw.classify(
    'faktor-beispiel',
    'Welcher Wachstumsfaktor ist betroffen? Ordne die Beobachtung zu.',
    ['Licht', 'Wasser', 'Nährsalze'],
    [
      ['Die Pflanze steht am Nordfenster', 0],
      ['Die Erde trocknet aus', 1],
      ['Die Erde enthält kaum Nitrat', 2],
      ['Die Pflanze steht im Schatten eines Baumes', 0],
      ['Torfsubstrat ohne Dünger', 2],
    ],
    'Nordfenster und Baumschatten betreffen das Licht, trockene Erde das Wasser. Kaum Nitrat und ungedüngtes Torfsubstrat betreffen die Nährsalze.',
    'Licht, Wasser und Nährsalze müssen alle im ausreichenden Maß vorhanden sein. Fehlt einer, begrenzt er das Wachstum.',
  ),
  pw.calc(
    'zuwachs-pro-tag',
    'Eine Pflanze ist nach 7 Tagen 3 cm hoch und nach 14 Tagen 10 cm. Um wie viele Zentimeter wächst sie im Mittel pro Tag in dieser Zeit?',
    1,
    'integer',
    'cm/Tag',
    '1 cm pro Tag',
    'Zuwachs: 10 − 3 = 7 cm in 7 Tagen. 7 : 7 = 1 cm pro Tag.',
    'Die Wachstumsgeschwindigkeit ändert sich im Lauf der Entwicklung. Der Mittelwert über einen Zeitraum gibt eine grobe Orientierung.',
  ),
)

// ═══ Einträge ════════════════════════════════════════════════════════════════

export const BIOLOGIE_ERG_PFLANZEN_TOPICS: readonly BiologieErgTopic[] = [
  { id: 'bio-erg-samen-frucht-nachweis-staerke-fett', title: 'Samen- und Fruchtbildung; experimenteller Nachweis von Stärke und Fett', level: 'hs', generate: SAMEN_FRUCHT },
  { id: 'bio-erg-nutzung-samenpflanzen', title: 'Nutzung und Bedeutung verschiedener Vertreter der Samenpflanzen beurteilen', level: 'hs', generate: NUTZUNG },
  { id: 'bio-erg-bluete-zerlegen-lupe-zeichnen', title: 'Zerlegen einer Blüte, Betrachten mit der Lupe, zeichnerisches Darstellen', level: 'hs', generate: BLUETE_ZERLEGEN },
  { id: 'bio-erg-kultur-wildpflanzen-familien', title: 'Bedeutung der Pflanzenfamilien als Kultur- und Wildpflanzen', level: 'hs', generate: KULTUR_WILD },
  { id: 'bio-erg-samen-sporenpflanzen-vergleich', title: 'Samen- und Sporenpflanzen im Vergleich (Bau, Fortpflanzung, Bedeutung)', level: 'hs', generate: SAMEN_SPOREN },
  { id: 'bio-erg-nutzpflanzen-untersuchen', title: 'Betrachten und Untersuchen von Nutzpflanzen (Wahlbereich)', level: 'hs', generate: NUTZ_UNTERSUCHEN },
  { id: 'bio-erg-ernaehrung-zellteilung-wachstum-os', title: 'Autotrophe und heterotrophe Ernährung, Zellteilung und Wachstum (OS Kl. 6)', level: 'hs', generate: ERNAEHRUNG_ZELLTEILUNG },
  { id: 'bio-erg-ungeschlechtliche-fortpflanzung-samenpflanzen', title: 'Ungeschlechtliche und geschlechtliche Fortpflanzung der Samenpflanzen (Gymnasium Jg. 5/6)', level: 'gym', generate: UNGESCHLECHTLICH },
  { id: 'bio-erg-kulturpflanzen-speicherstoffe', title: 'Kulturpflanzen, Speicherstoffe und nachwachsende Rohstoffe (Gymnasium Jg. 5/6)', level: 'gym', generate: KULTUR_SPEICHER },
  { id: 'bio-erg-keimung-speicherstoffe-experimente', title: 'Experimente: Keimung, Wachstum, Nachweis von Stärke und Fett, Sezieren von Pflanzenorganen (Gymnasium Jg. 5/6)', level: 'gym', generate: KEIMUNG },
  { id: 'bio-erg-diffusion-osmose-sek1', title: 'Diffusion und Osmose als physikalische Grundlagen des Wasserhaushaltes (Gymnasium Jg. 7/8)', level: 'gym', generate: OSMOSE },
  { id: 'bio-erg-pflanzen-bedeutung-landwirtschaft', title: 'Bedeutung von Pflanzen für Natur und Mensch, landwirtschaftliche Produktion (Gymnasium Jg. 7/8)', level: 'gym', generate: PFLANZEN_BEDEUTUNG },
  { id: 'bio-erg-pflanzenwachstum-licht-wasser-naehrsalz', title: 'Experimente zum Einfluss von Licht, Wasser und Nährsalz auf das Pflanzenwachstum (Gymnasium Jg. 9)', level: 'gym', generate: WACHSTUM },
]
