/**
 * Biologie K9 (Gymnasium Sachsen) — Ergänzung A: neue, handgeschriebene Aufgaben für
 * Lernbereich 1 (Anatomie und Physiologie der Samenpflanzen).
 *
 * Schlüssel `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (bestehende, gesperrte Themen).
 * Schlüssel `<leereThemaId>`  = bisher leeres Thema, hier komplett neu aufgebaut (bleibt neu / released:false).
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 *
 * Bilder (nur bereits vorhandene Dateien in public/anatomy, Drop-Felder nur UI-Overlay):
 *  - Laubblatt-Querschnitt (Kwiecień/Nova, Public Domain) aus anatomyAssetsK6.ts, andere Ausschnitte als K6
 *  - Blütenschema (LadyofHats, Public Domain) aus anatomyAssetsK6.ts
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
  sortChronologyTask,
  shuffle,
} from './biologieHelpers'
import type { AnatomyAsset } from './anatomyAssets'
import { FLOWER_DIAGRAM_ASSET, LEAF_CROSS_SECTION_ASSET } from './anatomyAssetsK6'
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, stopwatchTask, textTask, valueTask } from './taskHelpers'
import { cdSamplesFromFunction, curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import { idKeyTask, type IdKeyTaskInput } from './idKeyTaskHelpers'
import { microscopeTask, type MicroscopeTaskInput } from './microscopeTaskHelpers'
import type { StopwatchTaskInput } from './measureTaskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

// ═══ Bild-Assets ═════════════════════════════════════════════════════════════

const cellSlot = (id: string, label: string, x: number, y: number, targetX: number, targetY: number) => ({
  id,
  x,
  y,
  targetX,
  targetY,
  label,
  functionDe: label,
  wissen: label,
  concept: `bio:k9:ergA:bild:${id}`,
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

/** `code` = kurzer Themenname für die Identitäten. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k9:ergA:${code}:${k}`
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
    /** Mikroskop-Widget (Teile, Vergrößerung, Scharfstellen). */
    mic:
      (k: string, w: string, input: Omit<MicroscopeTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...microscopeTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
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

// ═══ LB1 · Samenpflanzen – Physiologie Überblick ═════════════════════════════

const ue = bank('ueb', 'Wikipedia: Samenpflanzen', 'https://de.wikipedia.org/wiki/Samenpflanzen')

/** Netto-CO2-Aufnahme eines Laubblatts über 24 h (Sonnenaufgang 6 Uhr, Sonnenuntergang 20 Uhr). */
const gaswechselTag = (t: number) => (t < 6 || t > 20 ? -10 : -10 + 60 * Math.sin((Math.PI * (t - 6)) / 14))

const UEBERBLICK = gen(
  ue.cause(
    'stoffwege',
    'Eine Pflanze nimmt verschiedene Stoffe über unterschiedliche Strukturen auf oder verteilt sie. Ordne jeder Struktur ihre Leistung zu. Eine Leistung passt zu keiner Struktur.',
    [
      ['Wurzelhaare im Boden', 'Wasser und gelöste Mineralsalze werden aufgenommen'],
      ['Spaltöffnungen in der Blattunterseite', 'Kohlenstoffdioxid gelangt aus der Luft ins Blatt'],
      ['Leitbündel in Spross und Blattadern', 'Wasser und Zucker werden zu allen Pflanzenteilen verteilt'],
    ],
    ['Pollen werden durch Wind zum Fruchtknoten getragen'],
    'Aufnahme, Transport und Verwertung der Stoffe sind auf verschiedene Organe verteilt. Erst ihr Zusammenspiel macht die Pflanze lebensfähig.',
    'Samenpflanzen gliedern sich in Wurzel, Sprossachse und Blätter. Jedes dieser Organe ist auf bestimmte Teilaufgaben im Stoffwechsel spezialisiert.',
  ),
  ue.classify(
    'organe-aufgaben',
    'Wurzel, Sprossachse oder Laubblatt? Ordne jede Aufgabe dem Organ zu, das sie hauptsächlich erfüllt.',
    ['Wurzel', 'Sprossachse', 'Laubblatt'],
    [
      ['Verankerung im Boden', 0],
      ['Stütze und Leitung zwischen den Organen', 1],
      ['Bildung von Traubenzucker im Licht', 2],
      ['Aufnahme von Wasser aus der Bodenlösung', 0],
      ['Tragen von Blättern und Blüten in Richtung Licht', 1],
      ['Abgabe von Wasserdampf über Spaltöffnungen', 2],
    ],
    'Die Wurzel verbindet die Pflanze mit dem Boden, der Spross trägt und verbindet, das Blatt ist die Stätte von Stoffaufbau und Gasaustausch.',
    'Die drei Grundorgane der Samenpflanze arbeiten arbeitsteilig. Veränderungen an einem Organ, etwa Speicherwurzeln, sind Abwandlungen dieser Grundaufgaben.',
  ),
  ue.curve(
    'gaswechsel-tag',
    'Ob ein Blatt netto Kohlenstoffdioxid aufnimmt oder abgibt, hängt von der Tageszeit ab. Fotosynthese läuft nur im Licht, die Zellatmung rund um die Uhr.',
    {
      question:
        'Ein Laubblatt wird an einem wolkenlosen Sommertag 24 Stunden lang untersucht (Sonnenaufgang gegen 6 Uhr, Sonnenuntergang gegen 20 Uhr). Zeichne die Netto-Aufnahme von Kohlenstoffdioxid. Positive Werte bedeuten Aufnahme, negative Abgabe. Nachts beträgt der Wert −10, zur Mittagszeit etwa +50.',
      xAxis: { min: 0, max: 24, step: 2, label: 'Uhrzeit in h' },
      yAxis: { min: -20, max: 60, step: 10, label: 'Netto-CO2-Aufnahme (rel.)' },
      target: { type: 'samples', points: cdSamplesFromFunction(gaswechselTag, 0, 24, 49) },
      tolerance: { abs: 9 },
      keyXs: [6, 13, 20],
      features: [
        { type: 'startsAt', y: -10, tol: 9 },
        { type: 'maximum', x: 13, tol: 3, value: 50, valueTol: 12 },
        { type: 'monotonic', dir: 'increasing', from: 6, to: 12, minChange: 30 },
        { type: 'monotonic', dir: 'decreasing', from: 14, to: 20, minChange: 30 },
      ],
      solution:
        'Nachts liegt die Kurve bei −10, steigt morgens ab 6 Uhr über null bis etwa +50 am frühen Nachmittag und fällt bis 20 Uhr wieder auf −10.',
      explanation:
        'Nachts atmet das Blatt und gibt Kohlenstoffdioxid ab. Am Tag überwiegt im Licht die Fotosynthese, sodass netto Kohlenstoffdioxid aufgenommen wird. Am Nachmittag erreicht die Aufnahme ihr Maximum.',
    },
  ),
  ue.match(
    'nachweise',
    'Stoffe lassen sich mit einfachen Mitteln nachweisen. Ordne jedem Stoff den passenden Nachweis zu. Ein Nachweis passt zu keinem Stoff.',
    ['Stärke', 'Sauerstoff', 'Kohlenstoffdioxid'],
    [
      'Iod-Kaliumiodid-Lösung färbt blauviolett',
      'Ein glimmender Holzspan flammt auf',
      'Kalkwasser trübt sich milchig weiß',
    ],
    'Fett hinterlässt einen durchscheinenden Fleck auf Filterpapier',
    'Jeder Stoff reagiert auf ein eigenes Nachweismittel. Die Reaktion ist dabei so deutlich, dass man sie mit bloßem Auge erkennt.',
    'Nachweisreaktionen gehören zu den Grundlagen biologischer Experimente. Sie machen unsichtbare Stoffe oder Gase sichtbar und erlauben so Rückschlüsse auf Stoffwechselvorgänge.',
  ),
  ue.sort(
    'staerke-ablauf',
    'Du willst nachweisen, dass ein Laubblatt Stärke enthält. Bringe die Arbeitsschritte in die richtige Reihenfolge.',
    [
      'Das Blatt kurz in heißes Wasser tauchen, um die Zellen abzutöten',
      'Das Blatt im Wasserbad in heißem Ethanol entfärben',
      'Das entfärbte Blatt mit Wasser abspülen',
      'Das Blatt mit Iod-Kaliumiodid-Lösung betropfen',
    ],
    'Erst die Zellen abtöten, dann den Farbstoff herauslösen, spülen und zuletzt färben. Ethanol erhitzt man nie über offener Flamme, sondern im heißen Wasserbad.',
    'Die grüne Blattfarbe würde die Blaufärbung verdecken. Deshalb wird das Chlorophyll vor dem Nachweis aus dem Blatt gelöst.',
  ),
  ue.mc(
    'kontrolle',
    'Ein Schüler will prüfen, ob Licht für die Stärkebildung nötig ist. Er verdunkelt ein Blatt einer Pflanze mit Alufolie, ein zweites Blatt bleibt unbedeckt. Welche Rolle hat das unbedeckte Blatt im Versuch?',
    'Es ist der Kontrollansatz mit sonst gleichen Bedingungen',
    [
      'Es dient dazu, die Alufolie auf Dichtheit zu testen',
      'Es ist die abhängige Variable des Versuchs',
      'Es zeigt, wie viel Wasser das Blatt aufnimmt',
    ],
    'Nur im Vergleich mit einem Ansatz, der sich in genau einer Bedingung unterscheidet, lässt sich der Einfluss dieser Bedingung bewerten.',
    'Bei einem Experiment verändert man genau eine Bedingung. Einen Vergleichsansatz braucht man, damit zufällige Einflüsse nicht als Wirkung der Versuchsbedingung gedeutet werden.',
  ),
  ue.classify(
    'variablen',
    'Eine Wasserpest wird in verschiedenen Abständen zu einer Lampe aufgestellt. Ihr zählt die Gasblasen, die pro Minute aufsteigen. Ordne jede Größe ein.',
    ['Wird verändert', 'Wird gemessen', 'Wird konstant gehalten'],
    [
      ['Abstand zwischen Lampe und Pflanze', 0],
      ['Anzahl der Gasblasen pro Minute', 1],
      ['Wassertemperatur im Glas', 2],
      ['Länge des verwendeten Sprosses', 2],
    ],
    'Die veränderte Größe ist der Faktor, dessen Wirkung geprüft wird. Gemessen wird die Reaktion der Pflanze. Alles andere muss gleich bleiben, sonst weiß man nicht, was die Wirkung ausgelöst hat.',
    'Bei einem Experiment prüft man die Wirkung eines einzelnen Faktors. Fachsprachlich nennt man die Größen unabhängige und abhängige Variable sowie Störgröße.',
  ),
  ue.calc(
    'blattflaeche',
    'Eine große Buche trägt in dieser Aufgabe etwa 600 000 Blätter mit einer Fläche von jeweils 30 cm². Wie groß ist die gesamte Blattfläche in m²? (1 m² = 10 000 cm²)',
    1800,
    'integer',
    'm²',
    '1800 m²',
    '600 000 · 30 cm² = 18 000 000 cm². Geteilt durch 10 000 ergibt das 1800 m².',
    'Große Bäume besitzen eine gewaltige Blattoberfläche. Sie ermöglicht viel Lichtaufnahme und Gasaustausch, bedeutet aber auch hohe Wasserverluste.',
  ),
  ue.multi(
    'merkmale',
    'Was trifft auf Samenpflanzen zu? Wähle alle richtigen Aussagen.',
    [
      'Sie sind in Wurzel, Sprossachse und Blätter gegliedert',
      'Die Fortpflanzung erfolgt über Samen, die einen Embryo und Nährgewebe enthalten',
      'Ihre grünen Zellen enthalten Zellwand und Chloroplasten',
    ],
    [
      'Sie vermehren sich ausschließlich durch Sporen',
      'Sie ernähren sich heterotroph von organischen Stoffen aus dem Boden',
    ],
    'Samenpflanzen sind landlebende, meist grüne Organismen. Die Samen schützen den Embryo und versorgen ihn mit Reservestoffen.',
    'Zu den Samenpflanzen zählen Nacktsamer und Bedecktsamer. Sie unterscheiden sich in der Lage der Samenanlagen, nicht im Grundaufbau des Pflanzenkörpers.',
  ),
  ue.classify(
    'nackt-bedeckt',
    'Samenanlagen liegen entweder frei auf Samenschuppen oder sind im Fruchtknoten eingeschlossen. Ordne jede Pflanze zu.',
    ['Nacktsamer', 'Bedecktsamer'],
    [
      ['Kiefer', 0],
      ['Apfelbaum', 1],
      ['Fichte', 0],
      ['Raps', 1],
      ['Weizen', 1],
    ],
    'Nadelbäume bilden Zapfen mit freiliegenden Samenanlagen. Die Samenanlagen von Apfelbaum, Raps und Weizen liegen im Fruchtknoten der Blüte.',
    'Nadelbäume, Ginkgo und Palmfarne bilden zusammen mit den Blütenpflanzen die Samenpflanzen. Die beiden Gruppen unterscheiden sich im Schutz ihrer Samenanlagen.',
  ),
  ue.cloze(
    'gaswechsel-luecke',
    'Ergänze den Satz zum Gaswechsel der Pflanze.',
    'Bei der Fotosynthese nehmen Pflanzen ___ auf und geben ___ ab.',
    [['Kohlenstoffdioxid', 'CO2'], ['Sauerstoff', 'O2']],
    'Die Pflanze baut aus dem aufgenommenen Gas Zucker auf. Das andere Gas ist ein Nebenprodukt, das aus der Wasserspaltung stammt.',
    'Pflanzen tauschen Gase vor allem über die Spaltöffnungen der Blätter mit der Luft aus. Der Gaswechsel hängt von Licht und Tageszeit ab.',
  ),
  ue.sort(
    'entwicklung',
    'So entwickelt sich eine Bohne vom Samen zur Pflanze. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Der Same quillt durch Wasseraufnahme',
      'Die Keimwurzel durchbricht die Samenschale',
      'Der Keimspross wächst nach oben ans Licht',
      'Die ersten Laubblätter beginnen mit der Fotosynthese',
      'Die Pflanze bildet Blüten',
    ],
    'Zuerst nimmt der trockene Same Wasser auf. Danach wächst die Wurzel in den Boden, bevor der Spross die Oberfläche erreicht und Blätter bildet.',
    'Ein Same enthält Vorräte für den Start ins Leben. Wie schnell die einzelnen Entwicklungsschritte ablaufen, hängt von Wärme, Wasser und Licht ab.',
  ),
  ue.calc(
    'helmont-rechnen',
    'Der Arzt Jan Baptist van Helmont pflanzte im 17. Jahrhundert einen Weidenzweig von 2 kg in 90 kg getrocknete Erde. Nach fünf Jahren Gießen mit Regenwasser wog der Baum 76 kg, die Erde hatte nur etwa 0,1 kg verloren (Werte in dieser Aufgabe vereinfacht). Um wie viel kg hat die Masse des Baums zugenommen?',
    74,
    'integer',
    'kg',
    '74 kg',
    '76 kg − 2 kg = 74 kg. Die Erde hat dazu fast nichts beigetragen.',
    'Van Helmont wog Baum und Erde vor und nach dem Versuch. Mit dieser Methode kann man herausfinden, woher die Masse einer Pflanze stammt.',
  ),
  ue.mc(
    'helmont-schluss',
    'Im Weidenversuch von van Helmont wuchs der Baum stark, die Erde verlor kaum an Masse. Wie lässt sich dieses Ergebnis heute erklären?',
    'Die Masse stammt aus Wasser und Kohlenstoffdioxid',
    [
      'Die Masse stammt überwiegend aus der Erde',
      'Der Baum bildet seine Masse aus dem Nichts',
      'Die Masse stammt aus dem Sauerstoff der Luft',
    ],
    'Aus Kohlenstoffdioxid und Wasser baut die Pflanze Traubenzucker und daraus alle weiteren organischen Stoffe auf. Aus dem Boden stammen nur die Mineralsalze, die mengenmäßig kaum ins Gewicht fallen.',
    'Van Helmont erkannte, dass die Erde nicht der Hauptlieferant der Pflanzenmasse ist. Das Gas in der Luft kannte man damals noch nicht als Rohstoff.',
  ),
  ue.multi(
    'zellbestandteile-pflanze',
    'Welche Zellbestandteile kommen in typischen Pflanzenzellen, aber nicht in tierischen Zellen vor? Wähle alle richtigen Antworten.',
    ['Zellwand', 'Chloroplasten', 'Große Zellsaftvakuole'],
    ['Mitochondrien', 'Zellkern'],
    'Die Zellwand gibt der Zelle Form und Halt. In den grünen Zellbestandteilen läuft die Fotosynthese ab, und der große Zellsaftraum hält die Zelle prall.',
    'Pflanzenzellen und Tierzellen haben viele Gemeinsamkeiten, etwa Zellkern, Zellmembran und Mitochondrien. Die zusätzlichen Strukturen der Pflanzenzelle hängen mit ihrer Ernährungsweise und ihrem festen Körperbau zusammen.',
  ),
  ue.classify(
    'prozess-licht',
    'Manche Stoffwechselvorgänge laufen nur im Licht ab, andere ununterbrochen in jeder lebenden Zelle. Ordne zu.',
    ['Nur im Licht', 'Tag und Nacht'],
    [
      ['Aufbau von Traubenzucker aus Kohlenstoffdioxid und Wasser', 0],
      ['Abbau von Traubenzucker mit Energiegewinn', 1],
      ['Abgabe von Sauerstoff nach außen (Netto-Ergebnis)', 0],
      ['Aufnahme von Sauerstoff für die Zellatmung', 1],
    ],
    'Der Aufbau organischer Stoffe benötigt Lichtenergie. Der Abbau zur Energiegewinnung dagegen findet auch im Dunkeln statt, weil die Zellen ständig Energie benötigen.',
    'Pflanzen bauen Stoffe auf und bauen sie wieder ab. Beide Vorgänge laufen in der Pflanze gleichzeitig ab, nur ihr Verhältnis ändert sich mit dem Licht.',
  ),
)

// ═══ LB1 · Fotosynthese und Blattbau ═════════════════════════════════════════

const fo = bank('fot', 'Wikipedia: Fotosynthese', 'https://de.wikipedia.org/wiki/Fotosynthese')

/** Netto-Fotosyntheserate in Abhängigkeit von der Lichtstärke (Sättigungskurve, Atmung im Dunkeln = −5). */
const lichtRate = (i: number) => -5 + (50 * i) / (i + 25)

/** Fotosyntheserate in Abhängigkeit von der Temperatur (Optimum 30 °C, Erliegen bei 45 °C). */
const tempRate = (t: number) => {
  if (t <= 30) {
    const u = t / 30
    return 40 * u * u * (3 - 2 * u)
  }
  if (t <= 45) return 40 * (1 - ((t - 30) / 15) ** 2)
  return 0
}

const FOTOSYNTHESE = gen(
  fo.classify(
    'gleichung-seiten',
    'Die Wortgleichung der Fotosynthese hat eine linke und eine rechte Seite. Ordne jeden Stoff der Seite zu, auf der er steht.',
    ['Ausgangsstoffe (links)', 'Endprodukte (rechts)'],
    [
      ['Kohlenstoffdioxid', 0],
      ['Wasser', 0],
      ['Traubenzucker', 1],
      ['Sauerstoff', 1],
    ],
    'Aus Kohlenstoffdioxid und Wasser entstehen mithilfe von Licht Traubenzucker und Sauerstoff. Die Lichtenergie wird dabei in chemischer Energie des Zuckers gespeichert.',
    'Die Wortgleichung beschreibt, welche Stoffe die Pflanze verbraucht und welche sie bildet. Das Licht ist kein Ausgangsstoff, sondern die Energiequelle der Reaktion.',
  ),
  fo.cloze(
    'summenformel',
    'Ergänze die Summengleichung der Fotosynthese.',
    '6 CO2 + 6 ___ → C6H12O6 + 6 ___',
    [['H2O', 'Wasser'], ['O2', 'Sauerstoff']],
    'Sechs Moleküle Kohlenstoffdioxid und sechs Moleküle Wasser liefern ein Molekül Traubenzucker. Dazu entstehen sechs Moleküle eines Gases, das die Pflanze abgibt.',
    'Chemiker schreiben die Gleichung mit Formeln, damit man die Atome zählen kann. Links und rechts muss von jeder Atomsorte gleich viel stehen.',
  ),
  fo.calc(
    'molbilanz',
    'In der Summengleichung der Fotosynthese entstehen aus 6 Molekülen Kohlenstoffdioxid 1 Molekül Traubenzucker und 6 Moleküle Sauerstoff. Wie viele Sauerstoffmoleküle werden gebildet, wenn eine Pflanze 3 Traubenzuckermoleküle aufbaut?',
    18,
    'integer',
    'Moleküle',
    '18 Moleküle',
    'Für jedes Traubenzuckermolekül entstehen 6 Sauerstoffmoleküle. Bei 3 Traubenzuckermolekülen sind das 3 · 6 = 18.',
    'Die Zahlen vor den Formeln in der Gleichung geben das Zahlenverhältnis der Teilchen an. Mit diesem Verhältnis kann man ausrechnen, wie viel von einem Stoff entsteht, wenn die Menge eines anderen bekannt ist.',
  ),
  fo.mc(
    'o2-herkunft',
    'Bei der Fotosynthese wird Sauerstoff freigesetzt. Aus welchem Ausgangsstoff stammt er?',
    'Aus dem Wasser, das im Licht gespalten wird',
    [
      'Aus dem Kohlenstoffdioxid, das in Kohlenstoff und Sauerstoff zerlegt wird',
      'Aus dem Traubenzucker, der dabei abgebaut wird',
      'Aus dem Boden, den die Wurzeln aufnehmen',
    ],
    'Wasser wird in der lichtabhängigen Reaktion gespalten. Der Sauerstoff entweicht, die übrigen Bestandteile werden für den Zuckeraufbau genutzt.',
    'Die Fotosynthese besteht aus mehreren Teilreaktionen, die an den Thylakoidmembranen und im Stroma ablaufen. Mit markierten Atomen haben Forscher untersucht, aus welchem Ausgangsstoff die Atome eines Endprodukts stammen.',
  ),
  fo.classify(
    'reaktionen',
    'Die Fotosynthese besteht aus einer lichtabhängigen und einer lichtunabhängigen Reaktion. Ordne jede Aussage der passenden Reaktion zu.',
    ['Lichtabhängige Reaktion', 'Lichtunabhängige Reaktion'],
    [
      ['Wasser wird gespalten, Sauerstoff wird frei', 0],
      ['Kohlenstoffdioxid wird zu Traubenzucker aufgebaut', 1],
      ['Lichtenergie wird in ATP als chemische Energie festgehalten', 0],
      ['Läuft im Stroma des Chloroplasten ab', 1],
    ],
    'Im ersten Abschnitt fangen die Thylakoide Licht ein und stellen Energieträger her. Im zweiten Abschnitt nutzt die Zelle diese Energieträger, um aus Kohlenstoffdioxid Zucker aufzubauen.',
    'Beide Teilreaktionen sind eng gekoppelt. Fällt das Licht aus, kommt nach kurzer Zeit auch der Zuckeraufbau zum Erliegen, weil die Energieträger verbraucht sind.',
  ),
  fo.curve(
    'licht-kurve',
    'Mit zunehmender Lichtstärke steigt die Fotosyntheserate zunächst, bis ein weiterer Faktor sie begrenzt. Im Dunkeln läuft nur die Zellatmung.',
    {
      question:
        'Eine Wasserpflanze wird bei steigender Lichtstärke untersucht. Temperatur und Kohlenstoffdioxid sind ausreichend und konstant. Zeichne die Netto-Fotosyntheserate (positiv: Sauerstoff-Abgabe nach außen, negativ: Sauerstoff-Aufnahme). Bei Lichtstärke 0 beträgt sie −5, bei Lichtstärke 50 etwa +28 und bei 100 etwa +35.',
      xAxis: { min: 0, max: 100, step: 10, label: 'Lichtstärke (rel. Einheiten)' },
      yAxis: { min: -10, max: 40, step: 10, label: 'Netto-Fotosynthese (rel.)' },
      target: { type: 'samples', points: cdSamplesFromFunction(lichtRate, 0, 100, 51) },
      tolerance: { abs: 6 },
      features: [
        { type: 'startsAt', y: -5, tol: 6 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 100, minChange: 30 },
        { type: 'endsAt', y: 35, tol: 7 },
      ],
      solution:
        'Die Kurve beginnt bei −5, steigt zuerst steil über die Nulllinie und flacht dann ab, sodass sie bei hoher Lichtstärke nahezu waagerecht bei etwa +35 verläuft.',
      explanation:
        'Bei schwachem Licht ist die Lichtstärke der begrenzende Faktor, deshalb steigt die Rate steil. Bei starkem Licht begrenzt ein anderer Faktor die Rate, die Kurve nähert sich einem Höchstwert.',
    },
  ),
  fo.curve(
    'temperatur-kurve',
    'Die Fotosynthese ist von Enzymen abhängig und reagiert deshalb empfindlich auf Temperaturänderungen. Jede Pflanzenart hat einen eigenen günstigen Temperaturbereich.',
    {
      question:
        'Eine Pflanze wird bei hoher Lichtstärke und reichlich Kohlenstoffdioxid bei verschiedenen Temperaturen untersucht. Zeichne die Fotosyntheserate. Messwerte in dieser Aufgabe: bei 5 °C etwa 3, bei 30 °C etwa 40 und bei 45 °C etwa 0.',
      xAxis: { min: 0, max: 50, step: 5, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Fotosyntheserate (rel.)' },
      target: { type: 'samples', points: cdSamplesFromFunction(tempRate, 0, 50, 51) },
      tolerance: { abs: 8 },
      keyXs: [30, 45],
      features: [
        { type: 'maximum', x: 30, tol: 4, value: 40, valueTol: 8 },
        { type: 'monotonic', dir: 'increasing', from: 5, to: 28, minChange: 20 },
        { type: 'monotonic', dir: 'decreasing', from: 32, to: 45, minChange: 20 },
      ],
      solution:
        'Die Kurve steigt bis zu einem Maximum bei etwa 30 °C, fällt danach steil ab und erreicht bei etwa 45 °C den Wert null.',
      explanation:
        'Bei niedriger Temperatur arbeiten die Enzyme langsam. Im Optimum ist die Rate am höchsten. Bei hoher Temperatur werden die Enzyme geschädigt, die Fotosynthese bricht zusammen.',
    },
  ),
  fo.calc(
    'blasen',
    'Bei der Wasserpest steigen in 3 Minuten 54 Gasblasen aus der Schnittstelle auf. Wie viele Gasblasen sind es im Mittel pro Minute?',
    18,
    'integer',
    'Blasen pro Minute',
    '18 Blasen pro Minute',
    '54 Blasen in 3 Minuten ergeben 54 : 3 = 18 Blasen pro Minute.',
    'Die Blasenzählung ist ein einfaches Messverfahren für die Fotosyntheserate von Wasserpflanzen. Weil Blasen unterschiedlich groß sind, ist sie nur ein Näherungswert.',
  ),
  fo.calc(
    'blasen-prozent',
    'Bei einem Lampenabstand von 10 cm zählt man 30 Blasen pro Minute, bei 40 cm sind es nur noch 6. Um wie viel Prozent ist die Blasenzahl bei 40 cm kleiner?',
    80,
    'integer',
    '%',
    '80 %',
    'Die Abnahme beträgt 30 − 6 = 24 Blasen. 24 von 30 sind 80 Prozent.',
    'Prozentwerte machen Messreihen besser vergleichbar. Man bezieht die Änderung stets auf den Ausgangswert.',
  ),
  fo.multi(
    'konstanthalten',
    'Du untersuchst, wie der Abstand einer Lampe die Fotosyntheserate der Wasserpest beeinflusst. Was muss bei allen Ansätzen gleich sein? Wähle alle richtigen Antworten.',
    [
      'Länge des Sprosses und Zahl der Blätter',
      'Die Wassertemperatur durch ein Wasserbad',
      'Die Zeit, in der die Blasen gezählt werden',
    ],
    ['Der Abstand zwischen Lampe und Pflanze', 'Die gezählte Zahl der Blasen pro Messung'],
    'Wenn alle anderen Bedingungen gleich sind, kann ein Unterschied in der Blasenzahl nur auf den veränderten Lampenabstand zurückgehen.',
    'Zum Planen von Experimenten gehört, mögliche Störgrößen zu erkennen und zu kontrollieren. Je mehr Bedingungen gleich bleiben, desto aussagekräftiger ist das Ergebnis.',
  ),
  fo.cause(
    'faktoren',
    'Welcher Faktor begrenzt die Fotosynthese in der jeweiligen Situation? Ordne zu. Ein Faktor passt zu keiner Situation.',
    [
      ['Ein Farn wächst in einer dunklen Ecke des Waldes', 'Zu wenig Licht'],
      ['Ein Feldsalat steht an einem sonnigen Tag bei Frost', 'Zu niedrige Temperatur'],
      ['In einem dicht geschlossenen sonnigen Gewächshaus verarmt die Luft', 'Zu wenig Kohlenstoffdioxid'],
    ],
    ['Zu wenig Sauerstoff'],
    'Der Faktor, der am stärksten im Minimum ist, begrenzt die Rate. Erhöht man einen anderen Faktor, ändert sich zunächst nichts.',
    'Die Fotosynthese hängt gleichzeitig von mehreren Außenbedingungen ab. Gärtner nutzen das, indem sie im Gewächshaus Licht, Wärme und Kohlenstoffdioxid gezielt erhöhen.',
  ),
  fo.mc(
    'blatt-gruen',
    'Warum erscheinen Laubblätter grün?',
    'Chlorophyll nimmt rotes und blaues Licht auf, nicht grünes',
    [
      'Das Chlorophyll gibt selbst grünes Licht ab',
      'Die Blätter enthalten grün gefärbtes Wasser',
      'Die Zellwände sind aus grünem Farbstoff aufgebaut',
    ],
    'Pflanzen nutzen für die Fotosynthese bestimmte Wellenlängen des Lichts. Das Licht, das die Blattfarbstoffe kaum aufnehmen, gelangt zu unseren Augen.',
    'Farbstoffe sehen so aus, wie das Licht, das sie nicht festhalten. Der Blattfarbstoff sitzt in den Membranen der Thylakoide in den Chloroplasten.',
  ),
  fo.sort(
    'ablauf',
    'Ordne die Vorgänge der Fotosynthese in einem Chloroplasten nach ihrem Ablauf.',
    [
      'Chlorophyll nimmt Lichtenergie auf',
      'Wasser wird gespalten, Sauerstoff entweicht',
      'Die Energie wird in ATP gespeichert',
      'Kohlenstoffdioxid wird mit dieser Energie zu Traubenzucker aufgebaut',
      'Aus Traubenzucker entsteht Stärke als Speicher',
    ],
    'Erst fangen die Pigmente Licht ein, dann werden Wasser gespalten und Energie festgehalten. Im Anschluss baut die Zelle den Zucker auf und speichert ihn als Stärke.',
    'Teilschritte laufen im Chloroplasten an verschiedenen Orten ab. Das Ergebnis eines Schrittes ist jeweils die Voraussetzung für den folgenden.',
  ),
  fo.cause(
    'panaschiert',
    'Ein Blatt mit weißen und grünen Bereichen (panaschiertes Blatt) wurde einen Tag belichtet und anschließend auf Stärke untersucht. Ordne jede Stelle ihrem Ergebnis zu. Ein Ergebnis passt zu keiner Stelle.',
    [
      ['Grüner Blattbereich', 'Blauviolette Färbung, Stärke ist vorhanden'],
      ['Weißer Blattbereich ohne Chlorophyll', 'Keine Färbung, weil kein Chlorophyll vorhanden ist'],
      ['Grüner Bereich, der mit Alufolie abgedeckt war', 'Keine Färbung, weil kein Licht zur Verfügung stand'],
    ],
    ['Rote Färbung, Traubenzucker ist vorhanden'],
    'Stärke entsteht nur dort, wo Chlorophyll und Licht gleichzeitig vorhanden sind. Fehlt eine dieser beiden Voraussetzungen, bleibt der Nachweis negativ.',
    'Solche Versuche zeigen, dass mehrere Bedingungen für die Fotosynthese nötig sind. Für jede Bedingung braucht man einen eigenen Vergleichsansatz.',
  ),
  fo.multi(
    'bedeutung',
    'Warum ist die Fotosynthese für das Leben auf der Erde wichtig? Wähle alle richtigen Aussagen.',
    [
      'Sie liefert Sauerstoff für die Zellatmung vieler Lebewesen',
      'Sie baut energiereiche Stoffe auf, von denen Nahrungsketten leben',
      'Sie entzieht der Luft Kohlenstoffdioxid',
    ],
    ['Sie liefert den Pflanzen alle nötigen Mineralsalze', 'Sie erzeugt Wärme, mit der sich Pflanzen im Winter schützen'],
    'Grüne Pflanzen, Algen und manche Bakterien bilden die Grundlage der Nahrungsnetze. Ohne diese Erzeuger gäbe es keine Verbraucher.',
    'Grüne Pflanzen, Algen und manche Bakterien sind die Erzeuger der Nahrungsnetze. Ein Teil der gebildeten Stoffe wird von ihnen selbst wieder abgebaut.',
  ),
  fo.mc(
    'kompensation',
    'Bei einer bestimmten Lichtstärke, dem Lichtkompensationspunkt, zeigt eine Pflanze keinen Gasaustausch mit der Umgebung. Was bedeutet das?',
    'Fotosynthese und Zellatmung gleichen ihren Gaswechsel aus',
    [
      'Die Pflanze ist abgestorben und tauscht keine Gase aus',
      'Die Fotosynthese läuft nicht mehr, nur die Atmung',
      'Die Spaltöffnungen sind verschlossen und die Zellen atmen nicht',
    ],
    'Das Gas, das die Fotosynthese freisetzt, wird sofort von der Zellatmung verbraucht. Das Gleiche gilt für das andere Gas, das umgekehrt umgesetzt wird.',
    'Unterhalb des Kompensationspunkts verliert die Pflanze mehr Stoff, als sie aufbaut. Schattenpflanzen erreichen ihn bei geringerer Lichtstärke als Sonnenpflanzen.',
  ),
  fo.stopRead(
    'zeitmessung',
    'Für die Blasenzählung braucht man eine genaue Zeitmessung. Die Zeitspanne bestimmt, wie viele Blasen man zählt.',
    {
      question: 'Beim Blasenzählen an der Wasserpest läuft die Stoppuhr mit. Lies die Zeit ab, die bis zum Ende der Zählung vergangen ist.',
      value: 75.4,
      solution: '1 min 15,4 s',
      explanation: 'Die Stoppuhr zeigt 1 min 15,4 s an: eine volle Minute und 15,4 Sekunden.',
    },
  ),
)

// ═══ LB1 · Spaltöffnungen und Blattgewebe ════════════════════════════════════

const bl = bank('bla', 'Wikipedia: Spaltöffnung', 'https://de.wikipedia.org/wiki/Spalt%C3%B6ffnung')

/** Öffnungsweite der Spaltöffnungen an einem heißen, trockenen Sommertag (zwei Maxima, Mittagsdepression). */
const spaltWeite = (t: number) => 8 * Math.exp(-(((t - 10) / 2.5) ** 2)) + 7 * Math.exp(-(((t - 17) / 2.2) ** 2))

const BLATT = gen(
  bl.img(
    'bild~gas',
    'Beschrifte am Blattquerschnitt die Strukturen, die für den Gasaustausch des Blattes wichtig sind.',
    LEAF_CROSS_SECTION_ASSET,
    ['spaltoeffnung', 'schliesszellen', 'schwammgewebe', 'untere-epidermis'],
    ['Jahrring', 'Rindengewebe'],
    'Die Spaltöffnung ist die Eintrittspforte für die Gase und wird von zwei Schließzellen reguliert. Dahinter liegt das lockere Schwammgewebe mit vielen Hohlräumen. Die Spaltöffnungen sitzen in der unteren Epidermis.',
    'Gase müssen von außen bis zu den Zellen im Blattinneren gelangen. Dazu braucht das Blatt Eintrittsstellen, die sich regeln lassen, und Hohlräume im Gewebe.',
  ),
  bl.img(
    'bild~assim',
    'Beschrifte am Blattquerschnitt die Strukturen im oberen Bereich des Blattes.',
    LEAF_CROSS_SECTION_ASSET,
    ['kutikula', 'obere-epidermis', 'palisadengewebe', 'leitbuendel'],
    ['Wurzelhaar', 'Jahrring'],
    'Oben liegt außen eine dünne Wachsschicht über einer lückenlosen Zellschicht. Darunter schließen sich langgestreckte Zellen mit vielen Chloroplasten an. In der Blattmitte verläuft das Leitbündel als Blattader.',
    'Der Bau des Blattes ist auf Lichtaufnahme und Schutz zugleich ausgelegt. Die lichtzugewandte Seite besitzt deshalb Gewebe, die Licht durchlassen und Zellen mit vielen Chloroplasten.',
  ),
  bl.img(
    'bild~versorgung',
    'Beschrifte am Blattquerschnitt vier weitere Strukturen, die mit Schutz, Versorgung und Gasen zu tun haben.',
    LEAF_CROSS_SECTION_ASSET,
    ['obere-epidermis', 'schwammgewebe', 'leitbuendel', 'spaltoeffnung'],
    ['Jahrring', 'Rindengewebe'],
    'Die oberste Zellschicht schützt das Blatt, ein Leitbündel liefert Wasser und führt Zucker ab. Das Schwammgewebe ist das lockere Gewebe unter dem Palisadengewebe, die Spaltöffnung die Öffnung nach außen.',
    'Im Blatt verlaufen Wasser, Zucker und Gase auf verschiedenen Wegen. Die Zellschichten sind so angeordnet, dass jede Zelle kurze Wege zu den Versorgungsbahnen hat.',
  ),
  bl.mic(
    'mikro-einstellen',
    'Spaltöffnungen sind in einem Epidermis-Abziehpräparat bereits bei mittlerer Vergrößerung zu erkennen. Man wählt Okular und Objektiv am Mikroskop passend.',
    {
      question: 'Stelle eine 100-fache Gesamtvergrößerung für die erste Betrachtung des Abziehpräparats ein.',
      mode: 'magnify',
      target: 100,
      solution: 'Okular 10x mit Objektiv 10x',
      explanation: 'Die Gesamtvergrößerung ist das Produkt aus Okular- und Objektivvergrößerung: 10 · 10 = 100.',
    },
  ),
  bl.mic(
    'mikro-berechnen',
    'Um Schließzellen genau zu zeichnen, wechselt man zur starken Vergrößerung. Die Gesamtvergrößerung ergibt sich aus den Gravuren von Okular und Objektiv.',
    {
      question: 'Wie stark vergrößert dieses Mikroskop insgesamt, wenn die Schließzellen genau betrachtet werden?',
      mode: 'magnify',
      ask: 'compute',
      eyepiece: 10,
      objective: 40,
      solution: '400-fach',
      explanation: '10 · 40 = 400.',
    },
  ),
  bl.mic(
    'mikro-scharf',
    'Beim Mikroskopieren von Zellen aus der Zwiebelschuppe stellt man zuerst bei kleiner Vergrößerung scharf. Der scharfe Bereich ist dort noch recht breit.',
    {
      question: 'Stelle das Zwiebelhaut-Präparat bei 10-facher Objektivvergrößerung scharf.',
      mode: 'focus',
      specimen: 'zwiebel',
      objective: 10,
      focusAt: 70,
      solution: 'Grobtrieb 70 (ggf. mit dem Feintrieb nachstellen)',
      explanation: 'Bei mittlerer Vergrößerung trifft man den scharfen Bereich mit dem Grobtrieb, den Rest holt man mit dem Feintrieb heraus.',
    },
  ),
  bl.cause(
    'schliesszellen-wirkung',
    'Wie reagieren die Schließzellen? Ordne jeder Situation die Folge zu. Eine Folge passt zu keiner Situation.',
    [
      ['Die Schließzellen nehmen Wasser auf und werden prall', 'Der Spalt öffnet sich'],
      ['Die Schließzellen geben Wasser ab und erschlaffen', 'Der Spalt schließt sich'],
      ['Der Boden ist stark ausgetrocknet', 'Die Spalten schließen sich, die Verdunstung sinkt'],
    ],
    ['Die Kutikula wird dicker'],
    'Der Innendruck der Schließzellen steuert die Spaltweite. Bei Wassermangel schützt sich die Pflanze vor dem Austrocknen, nimmt dann aber auch weniger Kohlenstoffdioxid auf.',
    'Spaltöffnungen sind ein Kompromiss: Sie müssen Gase durchlassen, dürfen aber nicht zu viel Wasser verlieren. Die Pflanze steuert dies über den Wassergehalt der Schließzellen.',
  ),
  bl.mc(
    'schliesszellen-bau',
    'Wenn die Schließzellen prall werden, krümmen sie sich auseinander und öffnen den Spalt. Wodurch kommt diese Krümmung zustande?',
    'Die Zellwand ist zum Spalt hin besonders dick',
    [
      'Die Schließzellen enthalten Muskelfasern',
      'Die Zellmembranen ziehen sich aktiv zusammen',
      'Die Schließzellen wachsen schlagartig in die Länge',
    ],
    'Die dünnere Außenwand lässt sich beim Prallwerden stärker dehnen als die verdickte Innenwand. Dadurch biegt sich jede Schließzelle nach außen.',
    'Die Weite des Spalts reagiert auf Licht, Wassergehalt und Kohlenstoffdioxid. Die Zellen, die ihn steuern, verändern dazu ihre Form.',
  ),
  bl.classify(
    'offen-geschlossen',
    'Spaltöffnungen sind nicht immer gleich weit offen. Ordne jede Situation zu, ob die Spalten überwiegend offen oder überwiegend geschlossen sind.',
    ['Überwiegend offen', 'Überwiegend geschlossen'],
    [
      ['Sonniger Vormittag, der Boden ist feucht', 0],
      ['Heiße Mittagszeit nach wochenlanger Trockenheit', 1],
      ['Mitten in der Nacht', 1],
      ['Bewölkter Morgen, der Boden ist feucht und die Luft mild', 0],
    ],
    'Licht und ausreichend Wasser lassen die Schließzellen aufquellen. Dunkelheit und Wassermangel führen dazu, dass sie erschlaffen und der Spalt sich verengt.',
    'Die Weite des Spalts wird laufend angepasst. So optimiert die Pflanze den Gewinn an Kohlenstoffdioxid gegen den Verlust an Wasser.',
  ),
  bl.curve(
    'spalt-tag',
    'Spaltöffnungen reagieren auf Hitze, Trockenheit und Licht. Pflanzen sparen damit Wasser, ohne ganz auf Gasaustausch zu verzichten.',
    {
      question:
        'An einem heißen, trockenen Sommertag misst man die Öffnungsweite der Spaltöffnungen eines Blattes. Zeichne den Tagesverlauf. Messwerte in dieser Aufgabe: nachts 0 µm, um 10 Uhr etwa 8 µm, um 14 Uhr etwa 2 µm, um 17 Uhr etwa 7 µm.',
      xAxis: { min: 0, max: 24, step: 2, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Öffnungsweite in µm' },
      target: { type: 'samples', points: cdSamplesFromFunction(spaltWeite, 0, 24, 49) },
      tolerance: { abs: 2.2 },
      keyXs: [10, 14, 17],
      features: [
        { type: 'startsAt', y: 0, tol: 1.5 },
        { type: 'extremaCount', kind: 'max', count: 2 },
      ],
      solution:
        'Die Kurve liegt nachts bei 0, erreicht vormittags ein erstes Maximum bei etwa 8 µm, sinkt über Mittag auf etwa 2 µm und steigt am späten Nachmittag zu einem zweiten Maximum bei etwa 7 µm an.',
      explanation:
        'Die Pflanze schließt bei Hitze und Trockenheit die Spalten teilweise, damit sie weniger Wasser verliert. Dadurch zeigt der Tagesverlauf zwei Gipfel mit einer Senke dazwischen.',
    },
  ),
  bl.calc(
    'spalt-dichte',
    'Im Mikroskop hat das Sehfeld bei der gewählten Vergrößerung eine Fläche von 0,5 mm². In dieser Fläche zählt man 120 Spaltöffnungen. Wie viele Spaltöffnungen sind das auf 1 mm² Blattunterseite?',
    240,
    'integer',
    'Spaltöffnungen pro mm²',
    '240 pro mm²',
    '120 Spaltöffnungen auf 0,5 mm² entsprechen 240 auf 1 mm², denn 1 mm² ist das Doppelte von 0,5 mm².',
    'Die Dichte der Spaltöffnungen gibt man pro Quadratmillimeter an. Sie unterscheidet sich je nach Pflanzenart und Blattseite stark.',
  ),
  bl.mc(
    'seerose',
    'Bei der Seerose liegen die Schwimmblätter auf der Wasseroberfläche. Die Spaltöffnungen befinden sich fast nur auf der Blattoberseite. Warum ist das sinnvoll?',
    'Die Unterseite liegt auf dem Wasser, die Oberseite an der Luft',
    [
      'Die Oberseite benötigt mehr Wasser als die Unterseite',
      'Auf der Unterseite gibt es keine Epidermis',
      'Bei Wasserpflanzen sind die Spaltöffnungen immer geschlossen',
    ],
    'Der Gasaustausch mit der Luft kann nur dort stattfinden, wo das Blatt an Luft grenzt. Auf der Wasserseite würden Spaltöffnungen nichts nützen.',
    'Bei den meisten Laubbäumen sitzen die Spaltöffnungen überwiegend auf der Blattunterseite, weil sie dort besser vor Sonne und Wind geschützt sind. Schwimmblätter zeigen, dass die Lage der Spalten zum Lebensraum passt.',
  ),
  bl.sort(
    'abziehpraeparat',
    'So stellst du ein Abziehpräparat der Blattunterseite her, um die Spaltöffnungen zu untersuchen. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Eine kleine Fläche der Blattunterseite dünn mit farblosem Klarlack bestreichen',
      'Den Lack vollständig trocknen lassen',
      'Einen Klebefilm auf den trockenen Lack drücken und abziehen',
      'Den Film in einen Wassertropfen auf den Objektträger legen und mit einem Deckglas abdecken',
      'Das Präparat mit kleiner Vergrößerung beginnend mikroskopieren',
    ],
    'Der trockene Lack bildet einen Abdruck der Epidermis mit den Spalten. Er wird mit Klebefilm abgenommen und als Präparat verwendet.',
    'Bei einem Abdruckpräparat betrachtet man nicht das Blatt selbst, sondern ein Negativ seiner Oberfläche. So lässt sich die Zahl der Spaltöffnungen auch ohne Schneiden des Blattes bestimmen.',
  ),
  bl.multi(
    'zeichnen',
    'Du zeichnest ein mikroskopisches Präparat. Welche Regeln gehören dazu? Wähle alle richtigen Antworten.',
    [
      'Mit hartem Bleistift saubere, einfache Linien zeichnen',
      'Zeichnen, was wirklich im Präparat zu sehen ist',
      'Die Zeichnung beschriften und die Vergrößerung angeben',
    ],
    ['Flächen farbig ausmalen und schattieren', 'Auch Teile ergänzen, die man aus dem Lehrbuch kennt'],
    'Eine biologische Zeichnung soll die Beobachtung genau festhalten. Linien müssen klar sein, Beschriftungslinien dürfen sich nicht kreuzen.',
    'Mikroskopisches Zeichnen schult das genaue Beobachten. Die Zeichnung gibt nur wieder, was man selbst sieht, und ersetzt keine Abbildung aus dem Buch.',
  ),
  bl.match(
    'gewebe-bau',
    'Blattgewebe sind unterschiedlich gebaut. Ordne jedem Gewebe das passende Merkmal zu. Ein Merkmal passt zu keinem Gewebe.',
    ['Palisadengewebe', 'Schwammgewebe', 'Epidermis', 'Leitbündel'],
    [
      'Langgestreckte Zellen, dicht gepackt, viele Chloroplasten',
      'Lockeres Gewebe mit großen Zwischenräumen zwischen den Zellen',
      'Lückenlose Schicht aus flachen, farblosen Zellen',
      'Röhrenartige Bahnen für Wasser und Zucker',
    ],
    'Rundliche Zellen mit sehr dicken Wänden und Holzstoff',
    'Jedes Gewebe passt in seinem Bau zu seiner Aufgabe. Lage und Form der Zellen im Blatt sind das Ergebnis dieser Anpassung.',
    'Das Blattgewebe zwischen den beiden Epidermen heißt Mesophyll. Es ist in zwei unterschiedlich gebaute Schichten gegliedert.',
  ),
  bl.cause(
    'bau-wirkung',
    'Der Blattbau hat Auswirkungen auf die Leistung des Blattes. Ordne jedem Merkmal seinen Nutzen zu. Ein Nutzen passt zu keinem Merkmal.',
    [
      ['Wachsartige Kutikula auf der Epidermis', 'Verdunstungsschutz für das Blatt'],
      ['Große Hohlräume im Schwammgewebe', 'Gase verteilen sich rasch bis zu allen Zellen'],
      ['Viele Chloroplasten im Palisadengewebe nahe der Oberseite', 'Das einfallende Licht wird gut genutzt'],
    ],
    ['Das Blatt kann Nährsalze aus der Luft aufnehmen'],
    'Dünne Blätter bieten eine große Oberfläche für Licht und Gase. Schutzschichten sorgen zugleich dafür, dass nicht zu viel Wasser verloren geht.',
    'Fast jede Eigenschaft eines Blattes lässt sich als Kompromiss zwischen Aufnahme und Schutz deuten. Das Blatt ist deshalb flach, durchlässig für Gase und dennoch nach außen abgedichtet.',
  ),
  bl.mc(
    'schliesszelle-chloroplast',
    'Die meisten Zellen der Blattepidermis enthalten keine Chloroplasten. Welche Zellen der Epidermis bilden eine Ausnahme?',
    'Die Schließzellen der Spaltöffnungen',
    ['Alle Zellen der unteren Epidermis', 'Die Zellen der Kutikula', 'Die Zellen der Leitbündel'],
    'Die grünen Zellen steuern die Weite der Spalten und können selbst Traubenzucker herstellen. Die übrigen Epidermiszellen sind farblos und durchsichtig.',
    'Die Durchsichtigkeit der Epidermis ist für die Fotosynthese wichtig. Das Licht muss ungehindert zu den darunterliegenden Zellen gelangen.',
  ),
)

// ═══ LB1 · Wassertransport und Transpiration ═════════════════════════════════

const wa = bank('was', 'Wikipedia: Transpiration', 'https://de.wikipedia.org/wiki/Transpiration')

/** Transpiration an einem warmen, sonnigen Sommertag (g pro Stunde). */
const transpTag = (t: number) => (t < 6 || t > 20 ? 2 : 2 + 78 * Math.sin((Math.PI * (t - 6)) / 14))

/** Masse von Kartoffelstreifen in konzentrierter Salzlösung (g). */
const kartoffelMasse = (t: number) => 8.6 + 1.4 * Math.exp(-t / 20)

const WASSER = gen(
  wa.cause(
    'sog',
    'Wie kommt das Wasser bis in die Baumkrone? Ordne jeder Ursache ihre Folge zu. Eine Folge passt zu keiner Ursache.',
    [
      ['Aus den Blättern verdunstet Wasser', 'Es entsteht ein Sog, der Wasser in den Gefäßen nach oben zieht'],
      ['Wassermoleküle haften stark aneinander und an den Gefäßwänden', 'Die Wasserfäden reißen in den dünnen Röhren nicht ab'],
      ['Der Zellsaft der Wurzelhaare ist konzentrierter als das Bodenwasser', 'Wasser strömt durch Osmose in die Wurzelhaarzelle'],
    ],
    ['Ein Herz pumpt das Wasser durch die Pflanze'],
    'Die Pflanze nutzt die Verdunstung als Antrieb. Die Energie dafür liefert letztlich die Sonne, die das Wasser aus den Blättern verdunsten lässt.',
    'Pflanzen besitzen kein Herz. Der Wassertransport beruht auf physikalischen Kräften, die ohne eigenen Energieaufwand der Pflanze wirken.',
  ),
  wa.sort(
    'wasserweg',
    'Folge dem Weg des Wassers von der Bodenlösung bis in die Luft. Bringe die Stationen in die richtige Reihenfolge.',
    [
      'Wasser aus der Bodenlösung dringt in die Wurzelhaare ein',
      'Wasser durchquert die Wurzelrinde bis zum Zentralzylinder',
      'Wasser steigt in den Gefäßen der Sprossachse nach oben',
      'Wasser verteilt sich über die Blattadern im Blatt',
      'Wasserdampf entweicht durch die Spaltöffnungen',
    ],
    'Das Wasser wird zuerst aufgenommen, dann nach oben geleitet und schließlich als Dampf abgegeben. Dieser Strom wird Transpirationsstrom genannt.',
    'Der Weg des Wassers durch die Pflanze ist eine Einbahnstraße von der Wurzel zum Blatt. Er führt durch lebende Zellen in der Wurzel und durch tote, hohle Röhren im Spross.',
  ),
  wa.classify(
    'xylem-phloem',
    'Leitbündel enthalten zwei Leitungsbahnen. Ordne jede Aussage der passenden Bahn zu.',
    ['Xylem (Gefäße)', 'Phloem (Siebröhren)'],
    [
      ['Transportiert Wasser und gelöste Mineralsalze', 0],
      ['Transportiert den im Blatt gebildeten Zucker', 1],
      ['Besteht aus toten, verholzten Röhren', 0],
      ['Besteht aus lebenden Zellen mit durchlöcherten Querwänden', 1],
      ['Liegt im Leitbündel eines Laubbaums innen', 0],
      ['Liegt im Leitbündel eines Laubbaums weiter außen', 1],
    ],
    'Im Holzteil des Leitbündels steigt Wasser nach oben. Im Bastteil wird der Zucker zu den Verbrauchs- und Speicherorten gebracht.',
    'Die beiden Leitungsbahnen unterscheiden sich in Bau und Aufgabe. Man findet sie nebeneinander in jedem Leitbündel der Samenpflanze.',
  ),
  wa.curve(
    'transp-tag',
    'Die Wasserabgabe eines Baumes ändert sich im Tagesverlauf mit Licht, Temperatur und Luftfeuchtigkeit. Gemessen wird sie zum Beispiel mit einer Waage, auf der ein beblätterter Zweig steht.',
    {
      question:
        'Ein Laubbaum wird an einem warmen, sonnigen Sommertag untersucht (Sonnenaufgang gegen 6 Uhr, Sonnenuntergang gegen 20 Uhr). Zeichne die Wasserabgabe in g pro Stunde. Nachts liegt sie bei etwa 2, am frühen Nachmittag bei etwa 80.',
      xAxis: { min: 0, max: 24, step: 2, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Wasserabgabe in g pro Stunde' },
      target: { type: 'samples', points: cdSamplesFromFunction(transpTag, 0, 24, 49) },
      tolerance: { abs: 12 },
      keyXs: [6, 13, 20],
      features: [
        { type: 'startsAt', y: 2, tol: 12 },
        { type: 'maximum', x: 13, tol: 3, value: 80, valueTol: 15 },
        { type: 'monotonic', dir: 'increasing', from: 6, to: 12, minChange: 40 },
        { type: 'monotonic', dir: 'decreasing', from: 14, to: 20, minChange: 40 },
      ],
      solution: 'Nachts bleibt die Kurve sehr niedrig, steigt ab dem Morgen bis zu einem Maximum am frühen Nachmittag und fällt zum Abend wieder ab.',
      explanation:
        'Bei Tageslicht sind die Spaltöffnungen geöffnet und Wärme sowie Sonne fördern die Verdunstung. Nach Sonnenuntergang schließen sich die Spalten, die Wasserabgabe sinkt stark.',
    },
  ),
  wa.calc(
    'potometer',
    'Ein Potometer zeigt die Wasseraufnahme eines beblätterten Zweiges. In einer Kapillare mit einem Querschnitt von 1,5 mm² wandert eine Luftblase in 6 Minuten um 30 mm. Wie viel Wasser nimmt der Zweig pro Minute auf? (Volumen = Querschnitt mal Weg)',
    7.5,
    'decimal',
    'mm³ pro Minute',
    '7,5 mm³ pro Minute',
    'Das Volumen ist 1,5 mm² · 30 mm = 45 mm³. Es wurde in 6 Minuten aufgenommen, also 45 : 6 = 7,5 mm³ pro Minute.',
    'Ein Potometer misst nicht die Verdunstung selbst, sondern die Wasseraufnahme. Beide Werte sind nahezu gleich, weil der Zweig kaum Wasser einlagert.',
  ),
  wa.calc(
    'kartoffel~prozent',
    'Ein Kartoffelstreifen wiegt zu Beginn 8,0 g. Nach einer Stunde in konzentrierter Salzlösung wiegt er 6,8 g. Um wie viel Prozent hat seine Masse abgenommen?',
    15,
    'integer',
    '%',
    '15 %',
    'Die Abnahme beträgt 8,0 g − 6,8 g = 1,2 g. Das sind 1,2 : 8,0 = 0,15, also 15 Prozent.',
    'Prozentangaben machen Versuche mit unterschiedlich großen Stücken vergleichbar. Man bezieht die Abnahme auf die Ausgangsmasse.',
  ),
  wa.curve(
    'kartoffel~kurve',
    'Legt man Kartoffelstreifen in eine konzentrierte Salzlösung, ändert sich ihre Masse. Die Änderung ist am Anfang groß und wird mit der Zeit kleiner.',
    {
      question:
        'Ein Kartoffelstreifen von 10,0 g liegt in konzentrierter Salzlösung. Zeichne den Verlauf seiner Masse über 120 Minuten. Messwerte in dieser Aufgabe: nach 20 min etwa 9,1 g, nach 120 min etwa 8,6 g.',
      xAxis: { min: 0, max: 120, step: 20, label: 'Zeit in min' },
      yAxis: { min: 8, max: 10.5, step: 0.5, label: 'Masse in g' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => (t === 0 ? 10 : kartoffelMasse(t)), 0, 120, 49) },
      tolerance: { abs: 0.35 },
      features: [
        { type: 'startsAt', y: 10, tol: 0.35 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 60, minChange: 0.8 },
        { type: 'endsAt', y: 8.6, tol: 0.4 },
      ],
      solution: 'Die Kurve beginnt bei 10 g, fällt zuerst steil und verläuft später fast waagerecht bei etwa 8,6 g.',
      explanation:
        'Das Wasser strömt aus den Zellen in die konzentrierte Lösung, bis Ausgleich erreicht ist. Je kleiner der Unterschied, desto langsamer wird der Vorgang.',
    },
  ),
  wa.classify(
    'kartoffel~klass',
    'Pflanzliches Gewebe nimmt Wasser auf oder gibt es ab, je nach Umgebung. Wie ändert sich die Masse? Ordne jedes Beispiel zu.',
    ['Masse nimmt zu', 'Masse nimmt ab'],
    [
      ['Kartoffelstreifen in destilliertem Wasser', 0],
      ['Kartoffelstreifen in konzentrierter Salzlösung', 1],
      ['Welke Möhrenstücke in Leitungswasser', 0],
      ['Gurkenscheiben, dick mit Salz bestreut', 1],
    ],
    'Wasser wandert durch Osmose dorthin, wo die gelöste Stoffmenge höher ist. Im reinen Wasser strömt es ins Gewebe, in der Salzlösung heraus.',
    'Zellmembranen lassen Wasser leichter durch als gelöste Stoffe. Deshalb gleicht sich der Unterschied in der Konzentration vor allem durch Wasserbewegung aus.',
  ),
  wa.mc(
    'plasmolyse',
    'Zellen einer Zwiebelhaut werden unter dem Mikroskop mit konzentrierter Kochsalzlösung beträufelt. Was beobachtest du nach einigen Minuten?',
    'Das Zellplasma löst sich von der Zellwand ab',
    [
      'Die Zellwand löst sich in der Lösung auf',
      'Die Zellen platzen und laufen aus',
      'Die Zellen werden größer und füllen sich stärker',
    ],
    'Wasser verlässt den Zellsaftraum, das Plasma schrumpft. Die feste Zellwand behält dabei ihre Form. Legt man die Zellen wieder in Wasser, quillt das Plasma auf.',
    'Die Zellmembran lässt Wasser leichter passieren als gelöste Salze. So wirkt die Zelle in Salzlösung wie ein kleines Osmometer.',
  ),
  wa.mc(
    'kapillar',
    'Ein dünnes Glasröhrchen wird in Wasser gestellt. Wie hängt die Steighöhe des Wassers vom Durchmesser des Röhrchens ab?',
    'Je enger das Röhrchen, desto höher steigt das Wasser',
    [
      'Je enger das Röhrchen, desto niedriger steigt das Wasser',
      'Die Steighöhe ist unabhängig vom Durchmesser',
      'Wasser steigt nur in weiten Röhren',
    ],
    'In engen Röhren wirken die Anziehungskräfte zwischen Wasser und Wand im Verhältnis zur Wassermenge besonders stark. Diese Erscheinung heißt Kapillarität.',
    'Kapillarität trägt zum Wasseraufstieg in der Pflanze bei, reicht allein aber nur für einige Zentimeter. Für hohe Bäume ist der Sog durch die Verdunstung nötig.',
  ),
  wa.match(
    'versuche',
    'Mit Versuchen lassen sich die Wege und Leistungen des Wassers in der Pflanze zeigen. Ordne jedem Versuch seine Aussage zu. Eine Aussage passt zu keinem Versuch.',
    ['Zweig in Tintenlösung stellen', 'Rindenring am Ast entfernen (Ringelversuch)', 'Folienbeutel über beblättertem Zweig', 'Potometer mit Zweig'],
    [
      'Die Leitbahnen im Holz färben sich, hier steigt Wasser auf',
      'Oberhalb des Schnitts staut sich Zucker, die Rinde leitet Zucker nach unten',
      'Innen beschlägt die Folie, die Blätter geben Wasserdampf ab',
      'Eine Luftblase wandert in der Kapillare und zeigt die Wasseraufnahme',
    ],
    'Die Blätter bilden im Dunkeln Stärke',
    'Jeder Versuch macht eine Eigenschaft sichtbar. Die Auswertung beruht auf Beobachtungen, die man mit Kontrollen absichert.',
    'Mit einfachen Mitteln lassen sich Transportwege und Stoffströme in Pflanzen zeigen. Wichtig ist, dass man nur eine Bedingung verändert und mehrere Pflanzen untersucht.',
  ),
  wa.multi(
    'transp-faktoren',
    'Was erhöht die Wasserabgabe (Transpiration) eines Laubblattes? Wähle alle richtigen Antworten.',
    ['Hohe Lufttemperatur', 'Wind, der den Wasserdampf wegträgt', 'Sehr trockene Luft'],
    ['Hohe Luftfeuchtigkeit', 'Dunkelheit mit geschlossenen Spaltöffnungen'],
    'Verdunstung wird gefördert, wenn Wärme zugeführt wird und der Dampf abtransportiert wird. Sie sinkt, wenn die Luft fast gesättigt ist oder die Spalten geschlossen sind.',
    'Die Transpiration ist kein Zufall, sondern von Umweltbedingungen und den Schließzellen abhängig. Pflanzen können sie nur durch die Weite der Spalten steuern.',
  ),
  wa.mc(
    'ringeln',
    'Bei einem Baum wird rund um den Stamm ein Rindenring entfernt (geringelt). Das Holz bleibt unversehrt. Warum stirbt der Baum nach einiger Zeit ab?',
    'Der Zucker aus den Blättern erreicht die Wurzeln nicht mehr',
    [
      'Das Wasser kann nicht mehr bis zu den Blättern aufsteigen',
      'Die Wurzeln können keine Mineralsalze mehr aufnehmen',
      'Die Blätter können kein Kohlenstoffdioxid mehr aufnehmen',
    ],
    'Die Rinde enthält die Leitungsbahnen für den Zuckertransport nach unten. Unterhalb des Ringes fehlt damit der Nachschub an Nährstoffen, die für die Wurzeln lebensnotwendig sind.',
    'Der Wassertransport in den Gefäßen des Holzes bleibt zunächst erhalten, deshalb welken die Blätter nicht sofort. Das Absterben erfolgt erst, wenn die Reserven der Wurzel aufgebraucht sind.',
  ),
  wa.cause(
    'welke',
    'Warum welken Pflanzen, und wie erholen sie sich? Ordne jeder Situation ihre Folge zu. Eine Folge passt zu keiner Situation.',
    [
      ['Ein Strauß Schnittblumen steht ohne Wasser', 'Die Blätter verdunsten Wasser, es fließt nichts nach, die Stängel erschlaffen'],
      ['Die Wurzeln einer Topfpflanze werden beim Umtopfen stark verletzt', 'Es wird weniger Wasser aufgenommen, die Pflanze welkt'],
      ['Eine welkende Pflanze wird reichlich gegossen', 'Die Zellen füllen sich wieder, die Pflanze richtet sich auf'],
    ],
    ['Die Blätter bilden mehr Chlorophyll'],
    'Das Aufrechthalten krautiger Pflanzenteile hängt vom Wasserdruck in den Zellen ab. Sinkt dieser Druck, verlieren Blätter und Stängel ihre Festigkeit.',
    'Welken ist ein Zeichen für ein Ungleichgewicht zwischen Wasseraufnahme und Wasserabgabe. Es ist oft umkehrbar, wenn der Wassermangel rechtzeitig beendet wird.',
  ),
  wa.text(
    'turgor',
    'Wie nennt man den Druck, mit dem der Zellinhalt einer wassergefüllten Pflanzenzelle gegen die Zellwand drückt und krautige Pflanzenteile aufrecht hält?',
    ['Turgor', 'Turgordruck'],
    'Turgor',
    'Dieser Druck entsteht, wenn die Zelle Wasser aufnimmt und die Wand dehnt. Die elastische Zellwand hält dagegen.',
    'Ohne diesen Druck fallen Blätter und Stängel in sich zusammen. Er spielt auch beim Öffnen und Schließen der Spaltöffnungen eine Rolle.',
  ),
  wa.mc(
    'guttation',
    'An einem kühlen, feuchten Morgen hängen an den Blattspitzen einer Erdbeerpflanze Wassertropfen, obwohl es nicht geregnet hat. Wie entstehen sie?',
    'Die Wurzeln pressen Wasser nach oben, das als Tropfen austritt',
    [
      'Die Pflanze schwitzt wie ein Mensch durch Schweißdrüsen',
      'Wasser tropft aus dem Boden durch die Blattstiele',
      'Die Blätter nehmen Wasserdampf auf und verflüssigen ihn',
    ],
    'Wenn die Luft schon fast mit Wasserdampf gesättigt ist, kann die Pflanze ihr Wasser nicht verdunsten. Der Druck aus der Wurzel presst es dann in flüssiger Form aus bestimmten Öffnungen heraus.',
    'Die Erscheinung unterscheidet sich vom Tau, der aus der Luft auf kalten Oberflächen kondensiert. Sie zeigt, dass es in der Pflanze auch einen Druck von unten gibt.',
  ),
)

// ═══ LB1 · Wurzel, Spross und Leitgewebe (leeres Thema, neu gebaut) ═══════════

const wu = bank('wus', 'Wikipedia: Wurzel (Pflanze)', 'https://de.wikipedia.org/wiki/Wurzel_(Pflanze)')

const WURZEL_SPROSS = gen(
  wu.sort(
    'zonen',
    'Die Spitze einer Wurzel ist in Zonen gegliedert. Ordne sie von der äußersten Wurzelspitze aus nach oben.',
    [
      'Wurzelhaube (schützt die Wurzelspitze)',
      'Teilungszone (Zellen vermehren sich)',
      'Streckungszone (Zellen werden länger)',
      'Wurzelhaarzone (Aufnahme von Wasser und Salzen)',
    ],
    'An der Spitze entstehen neue Zellen. Sie wachsen weiter oben in die Länge und übernehmen erst im oberen Abschnitt die Wasseraufnahme.',
    'Die Wurzel wächst nur an der Spitze in die Länge. Weiter oben bleibt sie in ihrer Länge fast unverändert.',
  ),
  wu.classify(
    'wurzelsystem',
    'Zweikeimblättrige und einkeimblättrige Pflanzen unterscheiden sich im Bau. Ordne jedes Merkmal der passenden Gruppe zu.',
    ['Zweikeimblättrige Pflanzen', 'Einkeimblättrige Pflanzen'],
    [
      ['Pfahlwurzel mit seitlich abzweigenden Seitenwurzeln', 0],
      ['Büschelwurzel aus vielen gleichartigen Wurzeln am Spross', 1],
      ['Keimling trägt zwei Keimblätter', 0],
      ['Blätter mit parallel verlaufenden Blattadern', 1],
    ],
    'Die Zahl der Keimblätter hängt mit weiteren Merkmalen zusammen, etwa mit dem Wurzelsystem und dem Verlauf der Blattadern.',
    'Die Unterscheidung in Ein- und Zweikeimblättrige ist ein wichtiges Ordnungsprinzip bei den Bedecktsamern. Zu den Einkeimblättrigen zählen zum Beispiel die Gräser und Getreide.',
  ),
  wu.cause(
    'wurzelhaar',
    'Wurzelhaare sind für die Wasseraufnahme gut geeignet. Ordne jedem Merkmal seine Wirkung zu. Eine Wirkung passt zu keinem Merkmal.',
    [
      ['Wurzelhaare sind lange, feine Ausstülpungen der Oberhautzellen', 'Die Oberfläche für die Aufnahme wird sehr groß'],
      ['Der Zellsaft der Wurzelhaarzelle ist konzentrierter als das Bodenwasser', 'Wasser strömt durch Osmose in die Zelle'],
      ['Die dünne Zellwand der Wurzelhaare ist wenig verholzt', 'Wasser und Mineralsalze gelangen leicht hinein'],
    ],
    ['Die Wurzelhaare leiten Zucker zu den Blättern'],
    'Die Wurzelhaarzone ist die Aufnahmezone der Wurzel. Die Haare haben nur eine kurze Lebensdauer und werden fortwährend neu gebildet.',
    'Eine Pflanze kann die Oberfläche ihres Wurzelsystems durch feine Haare vervielfachen. Dadurch kommt sie mit sehr vielen Bodenteilchen in Kontakt.',
  ),
  wu.mc(
    'wurzelhaarzelle',
    'Was ist ein Wurzelhaar?',
    'Eine lange Ausstülpung einer einzelnen Zelle der Wurzeloberhaut',
    [
      'Ein kleiner Seitenzweig der Wurzel aus vielen Zellen',
      'Ein Leitbündel an der Wurzelspitze',
      'Ein Gewebe aus toten Zellen zum Schutz der Wurzelspitze',
    ],
    'Jedes Haar ist Teil einer lebenden Zelle der Außenschicht. Es ist also mikroskopisch klein, bei Keimlingen aber mit der Lupe als feiner Flaum sichtbar.',
    'Auf Keimlingen aus feuchtem Filterpapier kann man Wurzelhaare gut beobachten. Sie erscheinen als weißer, wolliger Saum an der Wurzel.',
  ),
  wu.match(
    'wurzelquerschnitt',
    'Der Querschnitt durch eine junge Wurzel zeigt drei Bereiche. Ordne jedem Bereich seine Aufgabe zu. Eine Aufgabe passt zu keinem Bereich.',
    ['Wurzeloberhaut (Rhizodermis)', 'Wurzelrinde', 'Zentralzylinder'],
    [
      'Äußere Zellschicht mit Wurzelhaaren, nimmt Wasser auf',
      'Grundgewebe, das Stoffe speichert und das Wasser nach innen weiterleitet',
      'Innerer Bereich mit den Leitbündeln',
    ],
    'Dünne Wachsschicht gegen Verdunstung',
    'Von außen nach innen wird das Wasser durch Oberhaut und Rinde zum Zentralzylinder geleitet. Dort gelangt es in die Gefäße.',
    'Der Bau des Wurzelquerschnitts ist eine Anpassung an die Aufnahme und Leitung von Wasser. Beim Zeichnen von Querschnitten stellt man die drei Bereiche deutlich dar.',
  ),
  wu.match(
    'umbildungen',
    'Viele Nutzpflanzen speichern Reservestoffe in umgewandelten Organen. Ordne jedem Gemüse sein Speicherorgan zu. Eine Beschreibung passt zu keinem Gemüse.',
    ['Möhre', 'Kartoffel', 'Zwiebel', 'Kohlrabi'],
    [
      'Verdickte Hauptwurzel (Rübe)',
      'Verdickter unterirdischer Spross (Sprossknolle)',
      'Verdickte Blattbasen an einem stark verkürzten Spross',
      'Verdickte Sprossachse über dem Boden',
    ],
    'Verdickte Blüte',
    'Die Reservestoffe dienen dem Austrieb im nächsten Jahr. Für den Menschen sind sie wertvolle Nahrung.',
    'Ein Speicherorgan ist ein Organ, das in seinem Grundbau aus Wurzel, Spross oder Blatt hervorgegangen ist. Man erkennt es oft an Knospen oder Blattresten.',
  ),
  wu.classify(
    'sprossquerschnitt',
    'Der Querschnitt durch die Sprossachse unterscheidet sich bei den beiden Pflanzengruppen. Ordne jedes Merkmal zu.',
    ['Zweikeimblättrige Pflanzen', 'Einkeimblättrige Pflanzen'],
    [
      ['Leitbündel sind ringförmig angeordnet', 0],
      ['Leitbündel liegen über den ganzen Querschnitt verteilt', 1],
      ['Zwischen Holzteil und Siebteil liegt ein teilungsfähiges Gewebe, die Sprossachse kann dicker werden', 0],
      ['Es gibt kein Dickenwachstum, der Halm bleibt gleich dick', 1],
    ],
    'Bei Mais und Getreide sind die Leitbündel zerstreut und geschlossen. Bei Bohne und Sonnenblume sind sie in einem Ring angeordnet und enthalten ein Bildungsgewebe.',
    'Der Bau der Leitgewebe bestimmt, ob eine Pflanze verholzen und über Jahre dicker werden kann. Daher sehen Gräser und Bäume im Querschnitt unterschiedlich aus.',
  ),
  wu.mc(
    'kambium',
    'Zwischen Holzteil und Siebteil eines offenen Leitbündels liegt das Kambium. Welche Aufgabe hat es?',
    'Es bildet durch Zellteilung neue Leitungsbahnen',
    [
      'Es speichert Stärke für die Wintermonate',
      'Es leitet Wasser und Mineralsalze nach oben',
      'Es schützt die Pflanze vor Wasserverlust',
    ],
    'Das Kambium besteht aus teilungsfähigen Zellen. Es gibt nach innen Zellen für Holz und nach außen Zellen für Rinde und Bast ab.',
    'Jahrringe entstehen, weil das Kambium im Frühjahr anders aussehende Holzzellen bildet als im Spätsommer. So kann man das Alter eines Baumes am Stamm abzählen.',
  ),
  wu.calc(
    'wurzelhaare-zahl',
    'In der Wurzelhaarzone eines Keimlings sitzen in dieser Aufgabe 200 Wurzelhaare auf 1 mm² Wurzeloberfläche. Wie viele Wurzelhaare sind es auf einem Wurzelabschnitt von 15 mm²?',
    3000,
    'integer',
    'Wurzelhaare',
    '3000 Wurzelhaare',
    '15 · 200 = 3000. Auf einem kleinen Abschnitt sitzen also viele tausend Haare.',
    'Die große Zahl von Wurzelhaaren vergrößert die Aufnahmefläche enorm. Ohne sie könnte die Wurzel nur einen kleinen Bruchteil des Wassers aufnehmen.',
  ),
  wu.multi(
    'wurzel-aufgaben',
    'Welche Aufgaben erfüllen Wurzeln? Wähle alle richtigen Antworten.',
    [
      'Verankerung der Pflanze im Boden',
      'Aufnahme von Wasser und Mineralsalzen',
      'Speicherung von Reservestoffen, zum Beispiel in Rüben',
    ],
    ['Bildung von Traubenzucker durch Fotosynthese', 'Bildung von Pollen für die Bestäubung'],
    'Wurzeln liegen meist im Dunkeln und enthalten daher keine Chloroplasten. Ihre Leistungen liegen in Halt, Aufnahme und Speicherung.',
    'Die Gestalt der Wurzel hängt vom Standort ab. Pflanzen auf lockeren Böden bilden andere Wurzelsysteme als Pflanzen auf Felsen.',
  ),
  wu.cause(
    'sprossachse',
    'Die Sprossachse erfüllt mehrere Aufgaben. Ordne jedem Gewebe der Sprossachse seine Leistung zu. Eine Leistung passt zu keinem Gewebe.',
    [
      ['Festigungsgewebe', 'Der Halm bleibt aufrecht und knickt bei Wind nicht ab'],
      ['Leitbündel', 'Wasser steigt zu den Blättern, Zucker fließt zu den Wurzeln'],
      ['Mark und Rinde als Grundgewebe', 'Reservestoffe wie Stärke werden gespeichert'],
    ],
    ['Die Sprossachse nimmt Wasser aus der Luft auf'],
    'Die Sprossachse verbindet Wurzel und Blätter. Ihre Gewebe sind auf Festigkeit, Leitung und Speicherung spezialisiert.',
    'Bei krautigen Pflanzen sorgt zusätzlich der Wasserdruck in den Zellen für Festigkeit. Bei Gehölzen übernehmen verholzte Zellen diese Aufgabe dauerhaft.',
  ),
  wu.text(
    'zentralzylinder',
    'Wie heißt der innere Bereich der Wurzel, in dem die Leitbündel liegen?',
    ['Zentralzylinder', 'Zentralzylinder der Wurzel'],
    'Zentralzylinder',
    'Er liegt von der Rinde umschlossen im Zentrum der Wurzel. Die Gefäße sammeln das aufgenommene Wasser und leiten es weiter nach oben.',
    'Die Wurzel hat im Querschnitt einen anderen Aufbau als die Sprossachse. In der Wurzel liegen die Leitgewebe im Zentrum.',
  ),
  wu.sort(
    'mikro-ablauf',
    'Ein Wurzelquerschnitt soll mikroskopiert werden. Bringe die Arbeitsschritte in eine sinnvolle Reihenfolge.',
    [
      'Das Präparat auf den Objekttisch legen',
      'Das Objektiv mit der kleinsten Vergrößerung einschwenken',
      'Mit dem Grobtrieb scharf stellen',
      'Auf ein stärker vergrößerndes Objektiv wechseln',
      'Mit dem Feintrieb nachstellen',
    ],
    'Man beginnt immer mit der kleinsten Vergrößerung, weil dort der Bildausschnitt groß ist und das Objekt leicht zu finden ist. Bei stärkerer Vergrößerung stellt man nur noch fein nach.',
    'Beim Mikroskopieren schützt man das Objektiv und das Präparat durch ein Vorgehen in kleinen Schritten. Zum Wechseln des Objektivs schwenkt man den Revolver.',
  ),
  wu.mic(
    'mikro-berechnen',
    'Für den Wurzelquerschnitt wird bei der ersten Betrachtung das schwächste Objektiv gewählt. Die Gesamtvergrößerung ergibt sich aus Okular und Objektiv.',
    {
      question: 'Wie stark vergrößert dieses Mikroskop insgesamt mit dem schwächsten Objektiv?',
      mode: 'magnify',
      ask: 'compute',
      eyepiece: 10,
      objective: 4,
      solution: '40-fach',
      explanation: 'Die Gesamtvergrößerung ist das Produkt der beiden Vergrößerungen: 10 · 4 = 40.',
    },
  ),
  wu.mc(
    'einkeimblaettrig',
    'Welche Pflanze gehört zu den Einkeimblättrigen?',
    'Mais',
    ['Bohne', 'Raps', 'Rotbuche'],
    'Mais bildet einen Keimling mit nur einem Keimblatt und hat parallelnervige Blätter. Die anderen genannten Pflanzen haben zwei Keimblätter.',
    'Gräser, Getreide und viele Zwiebelpflanzen bilden die Einkeimblättrigen. Ihre Blüten haben meist dreizählige Blütenteile.',
  ),
  wu.mc(
    'gravitropismus',
    'Legt man einen gekeimten Samen waagerecht, krümmt sich die Keimwurzel nach unten und der Spross nach oben. Wodurch wird die Wuchsrichtung bestimmt?',
    'Durch die Schwerkraft',
    ['Durch das Licht der Lampe im Raum', 'Durch die Zahl der Wurzelhaare', 'Durch den Sauerstoffgehalt der Luft'],
    'Pflanzenorgane messen die Richtung der Schwerkraft und wachsen entsprechend. Dieses Verhalten ist ein Beispiel für die Reizbarkeit von Pflanzen.',
    'Auch Pflanzen nehmen Reize wahr und reagieren darauf, aber meist durch Wachstum und nicht durch Bewegung. Solche Wuchsreaktionen auf Reize aus der Umwelt bezeichnet man als Tropismen.',
  ),
)

// ═══ LB1 · Organisationsstufen des Lebendigen (leeres Thema, neu gebaut) ══════

const og = bank('org', 'Wikipedia: Organisationsebene', 'https://de.wikipedia.org/wiki/Organisationsebene')

const ORGANISATION = gen(
  og.sort(
    'ebenen',
    'Im Körper eines Lebewesens bauen die Organisationsebenen aufeinander auf. Ordne sie vom Kleinsten zum Größten.',
    ['Zelle', 'Gewebe', 'Organ', 'Organsystem', 'Organismus'],
    'Zellen bilden Gewebe, Gewebe bilden Organe, mehrere Organe bilden ein Organsystem, und alle Organsysteme zusammen ergeben den Organismus.',
    'Mit jeder höheren Ebene entstehen neue Eigenschaften, die auf der Ebene darunter noch nicht vorhanden sind. Das Ganze ist mehr als die Summe seiner Teile.',
  ),
  og.classify(
    'beispiele',
    'Auf welcher Organisationsebene liegt jedes Beispiel einer Blütenpflanze? Ordne zu.',
    ['Zelle', 'Gewebe', 'Organ', 'Organismus'],
    [
      ['Eine Schließzelle', 0],
      ['Das Palisadengewebe eines Blattes', 1],
      ['Ein Laubblatt', 2],
      ['Eine blühende Löwenzahnpflanze', 3],
    ],
    'Die Schließzelle ist die kleinste Einheit des Lebens in dieser Liste. Das Palisadengewebe besteht aus vielen gleichartigen Zellen, das Blatt aus mehreren Geweben.',
    'Bei der Zuordnung fragt man, aus welchen Bausteinen ein Beispiel besteht. Je höher die Stufe, desto mehr kleinere Einheiten enthält sie.',
  ),
  og.match(
    'gewebearten',
    'Pflanzliche Gewebe haben unterschiedliche Aufgaben. Ordne jedem Gewebe seine Aufgabe zu. Eine Aufgabe passt zu keinem Gewebe.',
    ['Abschlussgewebe', 'Festigungsgewebe', 'Leitgewebe', 'Bildungsgewebe (Meristem)'],
    [
      'Schützt die Oberfläche vor Austrocknung und Verletzung',
      'Gibt Stabilität durch dicke, oft verholzte Zellwände',
      'Leitet Wasser, Mineralsalze und Zucker',
      'Teilungsfähige Zellen, aus denen neue Gewebe entstehen',
    ],
    'Lagert Reservestoffe wie Fett und Eiweiß für den Winter ein',
    'Nach ihrer Aufgabe teilt man pflanzliche Gewebe in Gruppen ein. Gewebe derselben Gruppe sehen ähnlich aus, auch wenn sie in verschiedenen Organen liegen.',
    'Gewebe sind Verbände gleichartig gebauter Zellen, die gemeinsam eine Aufgabe erfüllen. Die Zellen in einem Gewebe sind oft durch Plasmabrücken verbunden.',
  ),
  og.classify(
    'gewebe-zuordnung',
    'Zu welcher Gewebeart gehört jedes Beispiel? Ordne zu.',
    ['Abschlussgewebe', 'Grundgewebe', 'Leitgewebe', 'Festigungsgewebe', 'Bildungsgewebe'],
    [
      ['Epidermis eines Laubblattes', 0],
      ['Palisadengewebe im Blatt', 1],
      ['Gefäße im Holzteil des Leitbündels', 2],
      ['Faserzellen mit dicken Wänden im Stängel', 3],
      ['Teilungszone der Wurzelspitze', 4],
      ['Speicherzellen einer Kartoffelknolle', 1],
    ],
    'Die Epidermis schließt nach außen ab, die Faserzellen geben Halt. Im Grundgewebe liegen Fotosynthese- und Speicherzellen, die Teilungszone bildet laufend neue Zellen.',
    'Die Einteilung der Gewebe richtet sich nach der Funktion. Dasselbe Gewebe kann in Wurzel, Spross und Blatt vorkommen.',
  ),
  og.mc(
    'zusammenwirken',
    'Ein Laubblatt leistet Fotosynthese, Gasaustausch und Wasserabgabe, ohne dass eine einzelne Zelle alles allein tun müsste. Wodurch ist das möglich?',
    'Durch Zusammenwirken verschiedener Gewebe mit je einer Teilaufgabe',
    [
      'Das Blatt besteht aus einer einzigen sehr großen Zelle',
      'Jede Zelle des Blattes kann alle Aufgaben gleich gut',
      'Die Blattfläche ist so groß, dass Arbeitsteilung nicht nötig ist',
    ],
    'In einem Organ erledigen verschiedene Gewebe unterschiedliche Teilaufgaben. Erst ihr Zusammenspiel ergibt die Gesamtleistung.',
    'Arbeitsteilung steigert die Leistungsfähigkeit eines Vielzellers. Dafür sind die einzelnen Bausteine auf Hilfe der anderen angewiesen.',
  ),
  og.cause(
    'struktur-funktion',
    'Bau und Aufgabe passen bei pflanzlichen Zellen zusammen. Ordne jeder Besonderheit ihre Bedeutung zu. Eine Bedeutung passt zu keiner Besonderheit.',
    [
      ['Palisadenzellen sind lang gestreckt und enthalten viele Chloroplasten', 'Das einfallende Licht wird gut genutzt'],
      ['Siebröhren besitzen durchlöcherte Querwände', 'Zuckerlösung kann von Zelle zu Zelle strömen'],
      ['Gefäße sind lange, hohle Röhren aus toten, verholzten Zellen', 'Wasser strömt mit wenig Widerstand und die Röhren halten dem Sog stand'],
    ],
    ['Die Zellen können Sauerstoff speichern'],
    'Die Form einer Zelle verrät oft ihre Aufgabe. Mikroskopische Beobachtung hilft, diesen Zusammenhang zu verstehen.',
    'Das Prinzip „Struktur passt zur Funktion“ gilt auf allen Organisationsebenen. Man erkennt es an Zellen ebenso wie an ganzen Organen.',
  ),
  og.classify(
    'organ-system',
    'Organ oder Organsystem? Ordne jedes Beispiel der richtigen Ebene zu.',
    ['Organ', 'Organsystem'],
    [
      ['Herz', 0],
      ['Blutkreislaufsystem', 1],
      ['Laubblatt', 0],
      ['Sprosssystem aus Sprossachse, Blättern und Blüten', 1],
      ['Wurzel', 0],
      ['Verdauungssystem', 1],
    ],
    'Ein Organ ist ein Körperteil mit einer klar umrissenen Aufgabe. Ein Organsystem fasst mehrere Organe zusammen, die gemeinsam eine größere Aufgabe lösen.',
    'Auch Pflanzen besitzen Organsysteme, aber weniger als Tiere. Die Unterscheidung macht deutlich, dass Organisation in Stufen aufgebaut ist.',
  ),
  og.mc(
    'organsystem-pflanze',
    'Welche Organsysteme besitzt eine Samenpflanze?',
    'Das Sprosssystem und das Wurzelsystem',
    [
      'Das Verdauungssystem und das Kreislaufsystem',
      'Das Nervensystem und das Hormonsystem',
      'Das Blütensystem und das Fruchtsystem',
    ],
    'Der Spross trägt Blätter und Blüten und nimmt Licht und Luft auf. Die Wurzel verankert und versorgt mit Wasser und Mineralsalzen.',
    'Die beiden Systeme sind durch die Leitbündel miteinander verbunden. Dadurch bleibt die Pflanze trotz Arbeitsteilung ein einheitlicher Organismus.',
  ),
  og.multi(
    'ebenen-hoeher',
    'Welche Stufen liegen über der Ebene des einzelnen Organismus? Wähle alle richtigen Antworten.',
    ['Population', 'Lebensgemeinschaft', 'Biosphäre'],
    ['Gewebe', 'Organsystem'],
    'Oberhalb des Individuums geht es um Gruppen von Lebewesen und ihre Umwelt. Gewebe und Organsysteme liegen dagegen innerhalb des Körpers.',
    'Die Ökologie betrachtet höhere Organisationsstufen. Die Stufen beschreiben, wie Lebewesen miteinander und mit ihrer Umwelt verbunden sind.',
  ),
  og.sort(
    'ebenen-oeko',
    'Im Ökosystem Wald lassen sich Stufen oberhalb des Einzelwesens unterscheiden. Ordne sie von klein nach groß.',
    ['Einzelne Rotbuche', 'Alle Rotbuchen im Wald', 'Alle Pflanzen, Tiere und Pilze des Waldes', 'Der Wald mit Boden und Klima', 'Gesamte belebte Erde'],
    'Man beginnt mit einem Einzelwesen und fasst es schrittweise mit anderen Lebewesen und schließlich mit der unbelebten Umwelt zusammen.',
    'Jede höhere Stufe schließt die Stufen darunter ein. Mit jeder Stufe kommen weitere Beziehungen zwischen den Lebewesen und ihrer Umwelt hinzu.',
  ),
  og.classify(
    'population-stufen',
    'Welche ökologische Stufe beschreibt jedes Beispiel? Ordne zu.',
    ['Organismus', 'Population', 'Lebensgemeinschaft', 'Ökosystem'],
    [
      ['Eine einzelne Rotbuche', 0],
      ['Alle Rotbuchen eines Waldes', 1],
      ['Alle Pflanzen, Tiere und Pilze dieses Waldes', 2],
      ['Der Wald mit Boden, Klima und allen Lebewesen', 3],
    ],
    'Eine Population besteht aus Individuen einer Art. Eine Lebensgemeinschaft umfasst alle Arten, ein Ökosystem zusätzlich die unbelebte Umwelt.',
    'Die ökologischen Stufen helfen bei der Beschreibung von Wechselwirkungen. Auf jeder Stufe gelten andere Fragen und andere Messgrößen.',
  ),
  og.calc(
    'zellzahl',
    'Eine Epidermiszelle eines Blattes ist etwa 0,05 mm lang. Wie viele solcher Zellen passen in einer Reihe auf 5 mm?',
    100,
    'integer',
    'Zellen',
    '100 Zellen',
    '5 mm : 0,05 mm = 100. Auf 5 mm passen also etwa hundert Zellen hintereinander.',
    'Pflanzliche Zellen messen meist zwischen 0,01 und 0,1 Millimeter. Man braucht ein Mikroskop, um sie einzeln zu erkennen.',
  ),
  og.text(
    'meristem',
    'Wie nennt man das teilungsfähige Bildungsgewebe der Pflanze, aus dem zum Beispiel in der Wurzelspitze neue Zellen hervorgehen?',
    ['Meristem', 'Bildungsgewebe', 'Teilungsgewebe'],
    'Meristem',
    'Die Zellen dieses Gewebes teilen sich immer wieder und bleiben dabei unspezialisiert. Aus ihren Tochterzellen entwickeln sich später die anderen Gewebe.',
    'Ein Teil der Pflanze wächst zeitlebens. Daher gibt es an den Spitzen von Spross und Wurzel dauerhaft solche teilungsfähigen Zellen.',
  ),
  og.cause(
    'ausfall',
    'Was geschieht, wenn ein Gewebe ausfällt? Ordne jeder Störung ihre Folge zu. Eine Folge passt zu keiner Störung.',
    [
      ['Die Leitbündel in einem Ast werden zerstört', 'Die Blätter darüber werden nicht mehr mit Wasser versorgt und welken'],
      ['Die Epidermis eines Blattes wird verletzt', 'Mehr Wasser verdunstet und Keime können eindringen'],
      ['Das Palisadengewebe wird durch einen Pilz befallen', 'Die Fotosynthese des Blattes sinkt'],
    ],
    ['Die Wurzeln beginnen zu blühen'],
    'Die Gewebe eines Organs sind aufeinander angewiesen. Fällt eines aus, leidet die Leistung des ganzen Organs.',
    'Pflanzen können Schäden teilweise ausgleichen, indem sie Gewebe neu bilden. Vollständigen Ersatz für Leitgewebe gibt es jedoch nicht.',
  ),
  og.mc(
    'einzeller',
    'Ein Pantoffeltierchen besteht nur aus einer einzigen Zelle. Was gilt für seine Organisationsstufen?',
    'Zelle und Organismus sind eins, Organe fehlen',
    [
      'Es besitzt Gewebe, aber keine einzelne Zelle',
      'Es besteht aus Organen, die jeweils eine Zelle sind',
      'Es ist ein Organ eines größeren Lebewesens',
    ],
    'Alle Lebensvorgänge laufen in dieser einen Zelle ab. Für Aufgaben wie Nahrungsaufnahme und Fortbewegung besitzt sie eigene Zellorganellen.',
    'Bei Vielzellern arbeiten viele Zellen zusammen und teilen sich die Aufgaben. Bei Einzellern muss eine einzige Zelle alle Lebensvorgänge selbst leisten.',
  ),
  og.sort(
    'groessen',
    'Ordne diese Strukturen nach ihrer Größe, beginne mit der kleinsten. Die Angaben sind gerundet.',
    [
      'Chloroplast (etwa 5 µm)',
      'Pflanzenzelle (etwa 50 µm)',
      'Dicke eines Laubblattes (etwa 0,2 mm)',
      'Blattspreite einer Buche (etwa 10 cm)',
      'Buche (etwa 20 m)',
    ],
    'Ein Mikrometer ist ein tausendstel Millimeter. Je höher die Organisationsstufe, desto größer ist in der Regel die Struktur.',
    'Biologische Strukturen reichen über viele Größenordnungen. Für kleine Strukturen braucht man ein Mikroskop, für große reicht das bloße Auge.',
  ),
)

// ═══ LB1 · Bestimmen, Herbarisieren, Pflanzenfamilien (leeres Thema, neu gebaut) ═

const be = bank('bes', 'Wikipedia: Bestimmungsschlüssel', 'https://de.wikipedia.org/wiki/Bestimmungsschl%C3%BCssel')

/** Familienschlüssel (Blütenmerkmale), geteilt von den drei Schlüsselaufgaben. */
const FAMILIEN_COUPLETS: IdKeyTaskInput['couplets'] = [
  {
    id: '1',
    feature: 'Blütenstand',
    a: { text: 'Viele kleine Blüten stehen dicht in einem Körbchen auf einem gemeinsamen Blütenboden', value: 'Körbchen', taxon: 'korb' },
    b: { text: 'Blüten stehen einzeln oder in anderen Blütenständen', value: 'anders', goto: '2' },
  },
  {
    id: '2',
    feature: 'Kronblätter',
    a: { text: 'Vier Kronblätter stehen über Kreuz', value: 'kreuzförmig', taxon: 'kreuz' },
    b: { text: 'Kronblätter nicht kreuzförmig angeordnet', value: 'nicht kreuzförmig', goto: '3' },
  },
  {
    id: '3',
    feature: 'Blütenstiele',
    a: { text: 'Die Blütenstiele entspringen alle an einem Punkt und bilden einen Schirm', value: 'Dolde', taxon: 'dolde' },
    b: { text: 'Die Blütenstiele bilden keinen Schirm', value: 'keine Dolde', goto: '4' },
  },
  {
    id: '4',
    feature: 'Blütenform',
    a: { text: 'Zweiseitig symmetrische Blüte mit Ober- und Unterlippe, Stängel vierkantig', value: 'zweilippig', taxon: 'lippe' },
    b: { text: 'Blüte mit aufrechter Fahne, zwei Flügeln und einem Schiffchen', value: 'schmetterlingsförmig', taxon: 'schmetterling' },
  },
]

const FAMILIEN_TAXA: IdKeyTaskInput['taxa'] = [
  {
    id: 'korb',
    label: 'Korbblütengewächs',
    description: 'Ein Wiesenblümchen mit einem auffälligen Kopf, der aus vielen kleinen Blüten auf einem gemeinsamen Boden besteht, umgeben von Hüllblättern.',
    traits: { Blütenstand: 'Körbchen' },
  },
  {
    id: 'kreuz',
    label: 'Kreuzblütengewächs',
    description: 'Ein gelb blühendes Ackerkraut, dessen Blüten vier Kronblätter haben, die wie ein Kreuz stehen, und dessen Frucht eine schmale Schote ist.',
    traits: { Blütenstand: 'anders', Kronblätter: 'kreuzförmig' },
  },
  {
    id: 'dolde',
    label: 'Doldenblütengewächs',
    description: 'Eine hohe Wiesenpflanze, deren winzige weiße Blüten auf Stielen sitzen, die alle an einem Punkt entspringen und wie ein Schirm stehen.',
    traits: { Blütenstand: 'anders', Kronblätter: 'nicht kreuzförmig', Blütenstiele: 'Dolde' },
  },
  {
    id: 'lippe',
    label: 'Lippenblütengewächs',
    description: 'Eine Pflanze am Wegrand mit vierkantigem Stängel, gegenständigen Blättern und weißen Blüten, die eine Ober- und eine Unterlippe zeigen.',
    traits: { Blütenstand: 'anders', Kronblätter: 'nicht kreuzförmig', Blütenstiele: 'keine Dolde', Blütenform: 'zweilippig' },
  },
  {
    id: 'schmetterling',
    label: 'Schmetterlingsblütengewächs',
    description: 'Eine Kletterpflanze mit Ranken im Gemüsegarten, deren zarte Blüte eine aufrechte Fahne, zwei seitliche Flügel und ein Schiffchen besitzt.',
    traits: { Blütenstand: 'anders', Kronblätter: 'nicht kreuzförmig', Blütenstiele: 'keine Dolde', Blütenform: 'schmetterlingsförmig' },
  },
]

const BESTIMMUNG = gen(
  be.key(
    'schluessel~lippe',
    'Ein dichotomer Schlüssel unterscheidet nach auffälligen Merkmalen. Mit ihm lassen sich Blütenpflanzen häufigen Familien zuordnen.',
    {
      question: 'Bestimme das Fundstück mit dem Schlüssel zu den Pflanzenfamilien.',
      mode: 'walk',
      specimen: 'lippe',
      couplets: FAMILIEN_COUPLETS,
      taxa: FAMILIEN_TAXA,
      solution: 'Weg 1b → 2b → 3b → 4a: Lippenblütengewächs',
      explanation: 'Kein Körbchen (1b), nicht kreuzförmig (2b), keine Dolde (3b), zweilippige Blüte (4a).',
    },
  ),
  be.key(
    'schluessel~dolde',
    'Für die Bestimmung genügt es, bei jeder Schlüsselnummer die Aussage zu wählen, die zur Pflanze passt. Man braucht dazu Merkmale, die man gut sehen kann.',
    {
      question: 'Bestimme die Pflanze mit dem Schlüssel zu den Pflanzenfamilien.',
      mode: 'walk',
      specimen: 'dolde',
      couplets: FAMILIEN_COUPLETS,
      taxa: FAMILIEN_TAXA,
      solution: 'Weg 1b → 2b → 3a: Doldenblütengewächs',
      explanation: 'Kein Körbchen (1b), nicht kreuzförmig (2b), Blütenstiele bilden einen Schirm (3a).',
    },
  ),
  be.key(
    'schluessel~zuordnen',
    'Ein Schlüssel endet bei den Familien. Mehrere Pflanzen lassen sich mit demselben Schlüssel gleichzeitig bestimmen.',
    {
      question: 'Bestimme jede beschriebene Pflanze mit dem Schlüssel und lege sie auf das passende Ende.',
      mode: 'build',
      couplets: FAMILIEN_COUPLETS,
      taxa: FAMILIEN_TAXA,
      solution: '1a Korbblütengewächs, 2a Kreuzblütengewächs, 3a Doldenblütengewächs, 4a Lippenblütengewächs, 4b Schmetterlingsblütengewächs',
      explanation: 'Jede Beschreibung führt über ihre Merkmale zu genau einem Ende des Schlüssels.',
    },
  ),
  be.sort(
    'herbar',
    'Du legst ein Herbarium an. Bringe die Arbeitsschritte in die richtige Reihenfolge.',
    [
      'Eine häufige, nicht geschützte Pflanze auswählen und den Fundort notieren',
      'Die Pflanze zwischen Zeitungspapier legen und pressen',
      'Die Pflanze vollständig trocknen lassen',
      'Die getrocknete Pflanze auf einen Herbarbogen kleben',
      'Ein Etikett mit Name, Fundort und Datum anbringen',
    ],
    'Frisches Material muss erst gepresst und getrocknet werden, damit es nicht fault. Danach wird es dauerhaft befestigt und beschriftet.',
    'Ein Herbarium ist eine Sammlung getrockneter Pflanzen. Es dient dem Vergleichen und Bestimmen. Geschützte Arten dürfen nicht gesammelt werden.',
  ),
  be.multi(
    'etikett',
    'Welche Angaben gehören auf das Etikett eines Herbarbelegs? Wähle alle richtigen Antworten.',
    ['Deutscher und wissenschaftlicher Pflanzenname', 'Fundort und Standort', 'Funddatum'],
    ['Wassergehalt der Pflanze in Prozent', 'Preis der Pflanze'],
    'Ohne Fundort und Datum hat ein Beleg kaum wissenschaftlichen Wert. Aus den Angaben lässt sich später erkennen, wo und wann die Art vorkam.',
    'Herbarbelege sind Dokumente für die Verbreitung von Pflanzenarten. Alte Sammlungen zeigen, wie sich die Pflanzenwelt verändert hat.',
  ),
  be.classify(
    'geschlecht',
    'Blüten können zwittrig oder eingeschlechtig sein. Ordne jede Pflanze dem richtigen Geschlechtsverhältnis zu.',
    ['Zwittrig', 'Einhäusig', 'Zweihäusig'],
    [
      ['Kirsche', 0],
      ['Tulpe', 0],
      ['Hasel', 1],
      ['Mais', 1],
      ['Weide', 2],
      ['Pappel', 2],
    ],
    'Zwitterblüten besitzen Staub- und Fruchtblätter zugleich. Bei einhäusigen Pflanzen stehen männliche und weibliche Blüten auf demselben Individuum, bei zweihäusigen auf getrennten.',
    'Das Geschlechtsverhältnis der Blüten beeinflusst, wie eine Art sich fortpflanzt. Es ist deshalb ein Bestimmungsmerkmal in Pflanzenfamilien.',
  ),
  be.mc(
    'zweihaeusig',
    'Eine einzelne männliche Weide steht weit entfernt von anderen Weiden. Warum bildet sie keine Samen?',
    'Sie trägt nur männliche Blüten, Samenanlagen fehlen ihr',
    [
      'Weiden haben grundsätzlich überhaupt keine Blüten',
      'Weiden bilden Samen nur im kalten Winter',
      'Männliche Pflanzen bilden Früchte, aber keine Samen',
    ],
    'Bei zweihäusigen Arten gibt es eigene männliche und weibliche Individuen. Samen entstehen nur auf den weiblichen Pflanzen.',
    'Zweihäusigkeit fördert die Fremdbestäubung. Zwischen den Geschlechtern muss Pollen durch Wind oder Insekten übertragen werden.',
  ),
  be.match(
    'familien-merkmale',
    'Pflanzenfamilien erkennt man an typischen Blütenmerkmalen. Ordne jeder Familie ihr Merkmal zu. Ein Merkmal passt zu keiner Familie.',
    ['Kreuzblütengewächse', 'Lippenblütengewächse', 'Schmetterlingsblütengewächse', 'Korbblütengewächse'],
    [
      'Vier Kronblätter über Kreuz, sechs Staubblätter',
      'Vierkantiger Stängel, zweilippige Blüte',
      'Fahne, Flügel und Schiffchen, Wurzelknöllchen mit Bakterien',
      'Viele Röhren- oder Zungenblüten auf gemeinsamem Blütenboden',
    ],
    'Blütenstand als Dolde mit vielen Strahlen',
    'Jede Familie hat eine typische Blütenform, die sich auch im Blütendiagramm und in der Blütenformel zeigt. Für die Bestimmung nutzt man vor allem die auffälligsten Merkmale.',
    'Eine Pflanzenfamilie fasst verwandte Gattungen zusammen. Ihre gemeinsamen Merkmale lassen sich oft schon im Gelände erkennen.',
  ),
  be.match(
    'beispiele-familien',
    'Nutz- und Zierpflanzen lassen sich Familien zuordnen. Ordne jeder Pflanze ihre Familie zu. Eine Familie passt zu keiner Pflanze.',
    ['Raps', 'Erbse', 'Pfefferminze', 'Sonnenblume'],
    ['Kreuzblütengewächs', 'Schmetterlingsblütengewächs', 'Lippenblütengewächs', 'Korbblütengewächs'],
    'Süßgras',
    'Die Familienzugehörigkeit erkennt man am Bau der Blüte. Raps trägt Kreuzblüten, die Erbse Schmetterlingsblüten, die Pfefferminze Lippenblüten und die Sonnenblume Körbchen.',
    'Wer die Pflanzenfamilien kennt, kann auch unbekannte Pflanzen einordnen. Viele Kulturpflanzen entstammen nur wenigen Familien.',
  ),
  be.mc(
    'dichotom',
    'Der Begriff „dichotomer Bestimmungsschlüssel“ bezeichnet einen Schlüssel, der nach einem bestimmten Prinzip aufgebaut ist. Welches Prinzip ist gemeint?',
    'An jeder Stelle gibt es genau zwei Möglichkeiten zur Auswahl',
    [
      'Der Schlüssel enthält nur Aussagen zur Farbe',
      'Er besteht aus genau zwei Schlüsselnummern',
      'Man bestimmt immer zwei Pflanzen gleichzeitig',
    ],
    'Man entscheidet an jeder Schlüsselnummer zwischen zwei Aussagen und gelangt Schritt für Schritt zur Art. So wird die Auswahl immer kleiner.',
    'Der Schlüssel führt von allgemeinen zu speziellen Merkmalen. Er funktioniert nur zuverlässig, wenn man die Merkmale am Objekt wirklich prüft.',
  ),
  be.sort(
    'vorgehen',
    'So bestimmst du eine Pflanze mit einem Bestimmungsschlüssel. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Die Pflanze genau betrachten und Merkmale notieren',
      'Mit der ersten Schlüsselnummer beginnen',
      'Die passende der beiden Aussagen wählen und der Verweisnummer folgen',
      'Den Weg bis zum Artnamen weitergehen',
      'Das Ergebnis mit Beschreibung oder Abbildung vergleichen',
    ],
    'Ohne genaue Beobachtung führt der Schlüssel in die Irre. Am Ende prüft man das Ergebnis, weil ein Schlüssel nur für Arten gilt, die in ihm enthalten sind.',
    'Das Bestimmen ist eine naturwissenschaftliche Arbeitsweise. Wer sie beherrscht, kann Lebewesen sicher benennen und ordnen.',
  ),
  be.classify(
    'merkmal-art',
    'Nicht jedes Merkmal eignet sich zur Bestimmung. Ordne jedes Merkmal zu.',
    ['Gut geeignet, da beständig', 'Schlecht geeignet, da veränderlich'],
    [
      ['Zahl der Kronblätter einer Blüte', 0],
      ['Wuchshöhe der Pflanze an ihrem Standort', 1],
      ['Blattstellung am Stängel', 0],
      ['Zahl der Blüten an dieser einen Pflanze', 1],
    ],
    'Bauplanmerkmale wie Blütenzahlen und Blattstellung sind bei einer Art meist gleich. Größe und Zahl der Blüten hängen dagegen von Licht, Boden und Alter ab.',
    'Gute Bestimmungsmerkmale sind solche, die sich bei allen Pflanzen einer Art wiederfinden. Veränderliche Merkmale können in die Irre führen.',
  ),
  be.text(
    'gegenstaendig',
    'Wie nennt man die Blattstellung, bei der an jedem Knoten der Sprossachse zwei Blätter einander gegenüberstehen?',
    ['gegenständig', 'gegenstaendig', 'Gegenständig'],
    'gegenständig',
    'Die beiden Blätter eines Knotens sitzen auf entgegengesetzten Seiten des Stängels. Bei anderen Pflanzen sitzt an jedem Knoten nur ein Blatt.',
    'Die Blattstellung ist ein wichtiges Bestimmungsmerkmal. Sie bleibt innerhalb einer Art gleich.',
  ),
  be.mc(
    'name',
    'Aus welchen beiden Bestandteilen besteht der wissenschaftliche Name einer Pflanzenart?',
    'Aus dem Gattungsnamen und dem Artnamen',
    [
      'Aus dem Familiennamen und dem Fundort',
      'Aus dem Namen der Entdeckerin und dem Fundjahr',
      'Aus dem deutschen Namen und der Blütenfarbe',
    ],
    'Der erste Teil nennt die Gattung, der zweite Teil kennzeichnet innerhalb der Gattung die Art. Der Name wird kursiv geschrieben.',
    'Wissenschaftliche Namen sind weltweit einheitlich. Sie erleichtern die Verständigung, weil deutsche Namen von Region zu Region verschieden sein können.',
  ),
  be.match(
    'bluetenstaende',
    'Blüten können in verschiedenen Blütenständen angeordnet sein. Ordne jedem Blütenstand seine Beschreibung zu. Eine Beschreibung passt zu keinem Blütenstand.',
    ['Dolde', 'Traube', 'Ähre', 'Körbchen'],
    [
      'Alle Blütenstiele entspringen an einem Punkt und erreichen etwa dieselbe Höhe',
      'Gestielte Blüten sitzen nacheinander an einer verlängerten Hauptachse',
      'Ungestielte Blüten sitzen unmittelbar an der verlängerten Hauptachse',
      'Viele kleine Blüten auf einem scheibenförmigen Boden, von Hüllblättern umgeben',
    ],
    'Eine einzelne Blüte sitzt am Ende des Stängels',
    'Blütenstände unterscheiden sich in der Anordnung und Stielung der Einzelblüten. Dadurch ändert sich, wie Bestäuber die Blüten erreichen.',
    'Auch Blütenstände dienen der Bestimmung von Pflanzenfamilien. Viele Familien haben einen typischen Blütenstand.',
  ),
  be.cause(
    'frucht-familie',
    'Die Fruchtform ist oft typisch für eine Familie. Ordne jeder Familie ihre Frucht zu. Eine Frucht passt zu keiner Familie.',
    [
      ['Kreuzblütengewächse', 'Schote oder Schötchen'],
      ['Schmetterlingsblütengewächse', 'Hülse'],
      ['Lippenblütengewächse', 'Vier einsamige Teilfrüchte'],
    ],
    ['Saftige Beere'],
    'Aus dem Bau des Fruchtknotens ergibt sich die Form der Frucht. Verwandte Pflanzen besitzen deshalb ähnliche Früchte.',
    'Auch Früchte sind ein Merkmal für die Bestimmung. Sie ergänzen die Blütenmerkmale, wenn die Pflanze nicht blüht.',
  ),
)

// ═══ LB1 · Blüte, Bestäubung und Samenverbreitung (leeres Thema, neu gebaut) ═══

const bu = bank('blu', 'Wikipedia: Blüte', 'https://de.wikipedia.org/wiki/Bl%C3%BCte')

/** Masse von 10 g trockenen Erbsen beim Quellen in Wasser. */
const quellung = (t: number) => 10 + 12 * (1 - Math.exp(-t / 6))

const BLUETE = gen(
  bu.img(
    'bild~fortpflanzung',
    'Beschrifte am Blütenschema die Teile, die an der Fortpflanzung beteiligt sind.',
    FLOWER_DIAGRAM_ASSET,
    ['narbe', 'staubbeutel', 'staubfaden', 'fruchtknoten'],
    ['Blattspreite', 'Keimblatt'],
    'Auf der Narbe bleibt der Pollen haften. Der Staubbeutel bildet den Pollen, der Staubfaden trägt ihn, und im Fruchtknoten liegen die Samenanlagen.',
    'Die männlichen und weiblichen Fortpflanzungsorgane stehen in der Blütenmitte. Sie sind von auffälligen Blättern umgeben, die Bestäuber anlocken.',
    'Ziehe die Bezeichnungen auf die Linien im Bild.',
  ),
  bu.img(
    'bild~huelle',
    'Beschrifte am Blütenschema die Teile, die die Blüte schützen, tragen und für Besucher attraktiv machen.',
    FLOWER_DIAGRAM_ASSET,
    ['kelchblatt', 'kronblatt', 'nektarium', 'bluetenstiel'],
    ['Sprossachse', 'Blattspreite'],
    'Kelchblätter umhüllen die Knospe, Kronblätter sind bunt und locken an. Das Nektarium liefert Nektar als Belohnung, der Blütenstiel trägt die ganze Blüte.',
    'Blütenhülle und Nektar dienen der Anlockung von Insekten. Bei windbestäubten Pflanzen sind sie oft nur schwach ausgebildet.',
    'Ziehe die Bezeichnungen auf die Linien im Bild.',
  ),
  bu.sort(
    'befruchtung',
    'Von der Bestäubung bis zum Embryo im Samen: Bringe die Vorgänge in die richtige Reihenfolge.',
    [
      'Pollenkörner gelangen auf die Narbe',
      'Das Pollenkorn bildet einen Pollenschlauch, der durch den Griffel wächst',
      'Der Pollenschlauch erreicht die Samenanlage im Fruchtknoten',
      'Eine männliche Keimzelle verschmilzt mit der Eizelle',
      'Aus der befruchteten Eizelle entwickelt sich der Embryo im Samen',
    ],
    'Erst ein Pollenkorn auf der Narbe löst das Wachstum des Schlauchs aus. Die Verschmelzung der Keimzellen ist die eigentliche Befruchtung.',
    'Bestäubung und Befruchtung sind zwei verschiedene Vorgänge. Zwischen ihnen vergeht je nach Art von wenigen Stunden bis zu mehreren Monaten.',
  ),
  bu.classify(
    'bestaeubung-typ',
    'Insektenblüten und Windblüten unterscheiden sich im Bau. Ordne jedes Merkmal der passenden Bestäubungsart zu.',
    ['Insektenbestäubung', 'Windbestäubung'],
    [
      ['Große, farbige Kronblätter und Duft', 0],
      ['Lange, federartige Narben', 1],
      ['Sehr viel leichter, trockener Pollen', 1],
      ['Nektar am Blütengrund', 0],
      ['Unscheinbare, grünliche Blüte', 1],
      ['Klebriger Pollen, der an Haaren haftet', 0],
    ],
    'Wer Insekten anlockt, braucht Farbe, Duft und Belohnung. Wer den Wind nutzt, verzichtet darauf und bildet dafür sehr viel Pollen.',
    'Blüten sind Anpassungen an ihre Bestäuber. Die Blütenform lässt oft erkennen, wer die Blüte besucht.',
  ),
  bu.cause(
    'anpassung',
    'Blüten locken Bestäuber gezielt an. Ordne jedem Merkmal seinen Zweck zu. Ein Zweck passt zu keinem Merkmal.',
    [
      ['Auffällig gefärbte Kronblätter', 'Insekten erkennen die Blüte schon von Weitem'],
      ['Saftmale auf dem Kronblatt', 'Der Besucher findet den Weg zum Nektar'],
      ['Nektar im Blütengrund', 'Besucher werden belohnt und kommen wieder'],
    ],
    ['Die Blüte erzeugt Sauerstoff für Bienen'],
    'Je besser Bestäuber und Blüte zueinander passen, desto zuverlässiger wird der Pollen auf Blüten derselben Art übertragen.',
    'Zwischen Blüten und Bestäubern besteht ein Geben und Nehmen. Die Pflanze bietet Nahrung, die Tiere übertragen Pollen.',
  ),
  bu.mc(
    'fremdbestaeubung',
    'Welchen Vorteil hat die Fremdbestäubung gegenüber der Selbstbestäubung?',
    'Das Erbgut wird gemischt, die Nachkommen sind vielfältiger',
    [
      'Die Pflanze braucht dazu überhaupt keine Bestäuber',
      'Die Nachkommen sind genetisch identisch mit der Mutterpflanze',
      'Es werden weniger Samen gebildet, daher ist die Pflanze weniger gefährdet',
    ],
    'Bei der Fremdbestäubung stammen Pollen und Eizelle von verschiedenen Pflanzen. Dadurch entstehen neue Kombinationen von Merkmalen.',
    'Viele Pflanzen verhindern die Selbstbestäubung durch verschiedene Mechanismen. Unter schwierigen Bedingungen kann Selbstbestäubung dennoch sicherer sein.',
  ),
  bu.cause(
    'selbst-verhindern',
    'Pflanzen haben Wege, Selbstbestäubung zu vermeiden. Ordne jedem Mechanismus seine Wirkung zu. Eine Wirkung passt zu keinem Mechanismus.',
    [
      ['Die Staubbeutel reifen früher als die Narbe der gleichen Blüte', 'Eigener Pollen trifft auf eine noch unreife Narbe'],
      ['Männliche und weibliche Blüten sitzen auf verschiedenen Pflanzen', 'Pollen muss immer von einer anderen Pflanze kommen'],
      ['Die Pflanze erkennt eigenen Pollen und stoppt sein Wachstum', 'Keine Befruchtung mit dem Pollen der eigenen Blüte'],
    ],
    ['Die Blüte öffnet sich nur nachts'],
    'Zeitliche, räumliche und chemische Schranken sorgen dafür, dass Pollen vorzugsweise von anderen Pflanzen stammt. Die Vielfalt des Erbguts bleibt dadurch erhalten.',
    'Jede dieser Strategien erhöht die Chance auf Fremdbestäubung. Pflanzen nutzen mehrere davon nebeneinander.',
  ),
  bu.classify(
    'verbreitung',
    'Samen und Früchte werden auf unterschiedliche Weise verbreitet. Ordne jedes Beispiel dem Verbreitungsweg zu.',
    ['Wind', 'Tiere', 'Selbstausbreitung'],
    [
      ['Ahorn mit zwei Flügeln', 0],
      ['Klette mit Haken', 1],
      ['Springkraut mit aufspringender Kapsel', 2],
      ['Löwenzahn mit Flugschirm', 0],
      ['Süße, fleischige Kirsche', 1],
      ['Erbse in aufplatzender Hülse', 2],
    ],
    'Flügel und Schirme verlängern den Flug im Wind. Haken heften sich ins Fell, Fruchtfleisch lockt Tiere an, und Spannungen im Gewebe schleudern Samen fort.',
    'Die Verbreitung vermindert die Konkurrenz zwischen Mutterpflanze und Nachkommen. Sie hilft auch, neue Lebensräume zu erschließen.',
  ),
  bu.match(
    'fruchtformen',
    'Früchte haben unterschiedliche Bauformen. Ordne jedem Beispiel die passende Fruchtform zu. Eine Fruchtform passt zu keinem Beispiel.',
    ['Kirsche', 'Erbse', 'Raps', 'Tomate'],
    ['Steinfrucht', 'Hülse', 'Schote', 'Beere'],
    'Nuss',
    'Bei der Steinfrucht ist die innere Fruchtwand verholzt, bei der Beere ganz saftig. Hülse und Schote öffnen sich, enthalten die Samen aber in unterschiedlicher Anordnung.',
    'Die Fruchtform hängt vom Bau des Fruchtknotens ab. Sie ist ein wichtiges Merkmal bei der Bestimmung.',
  ),
  bu.mc(
    'erdbeere',
    'Die gelben Pünktchen auf einer Erdbeere sind botanisch gesehen die eigentlichen Früchte. Was ist dann der rote, saftige Teil?',
    'Der verdickte Blütenboden mit den Nüsschen',
    [
      'Die verdickte Fruchtwand einer Beere',
      'Ein vergrößertes Staubblatt der Blüte',
      'Eine vergrößerte Samenanlage der Blüte',
    ],
    'Bei der Erdbeere trägt der saftig gewordene Blütenboden zahlreiche Nüsschen. Deshalb nennt man sie eine Sammelnussfrucht und keine Beere.',
    'Nicht alles, was im Alltag als Frucht bezeichnet wird, ist botanisch eine Frucht. Beim Apfel etwa bildet auch die Achse einen Teil des essbaren Fruchtfleisches.',
  ),
  bu.calc(
    'samenzahl',
    'Eine Mohnpflanze trägt in dieser Aufgabe 12 Kapseln. Jede Kapsel enthält etwa 2000 Samen. Wie viele Samen bildet die Pflanze insgesamt?',
    24000,
    'integer',
    'Samen',
    '24 000 Samen',
    '12 · 2000 = 24 000. Die Zahl ist hoch, weil nur wenige Samen zu neuen Pflanzen werden.',
    'Viele Pflanzenarten bilden sehr viele Samen. Die Verluste durch Fressfeinde und ungeeignete Standorte werden so ausgeglichen.',
  ),
  bu.calc(
    'flugweite',
    'Eine Flugfrucht sinkt 3 Sekunden lang zu Boden, während der Wind sie mit 2 m/s seitlich trägt (vereinfachte Annahme). Wie weit wird sie vom Baum weggetragen?',
    6,
    'integer',
    'm',
    '6 m',
    'Weg = Geschwindigkeit · Zeit = 2 m/s · 3 s = 6 m.',
    'Flügel und Schirme verlängern die Zeit in der Luft. Je länger eine Frucht fliegt, desto weiter trägt sie der Wind.',
  ),
  bu.multi(
    'bestaeuber',
    'Welche Tiere können Blüten bestäuben? Wähle alle richtigen Antworten.',
    ['Bienen', 'Schmetterlinge', 'Kolibris'],
    ['Regenwürmer', 'Wasserflöhe'],
    'Bestäuber besuchen Blüten, um Nektar oder Pollen zu fressen, und übertragen dabei zufällig Pollenkörner. Die genannten Verlierer leben im Boden oder im Wasser.',
    'Viele Nutzpflanzen sind auf Bestäuber angewiesen. Ein Rückgang der Insekten kann deshalb auch die Ernten verringern.',
  ),
  bu.multi(
    'keimbedingungen',
    'Welche Bedingungen braucht ein Samen zum Keimen? Wähle alle richtigen Antworten.',
    ['Wasser zum Quellen', 'Sauerstoff für die Zellatmung', 'Eine geeignete Temperatur'],
    ['Düngerlösung mit Mineralsalzen', 'Dauerhaftes Sonnenlicht'],
    'Im Samen sind Reservestoffe vorhanden, daher braucht der Keimling zunächst keine Nährsalze. Er benötigt Bedingungen, die den Stoffwechsel in Gang setzen.',
    'Viele Samen keimen erst nach einer Ruhephase. Dieser Schutz verhindert, dass sie bei zufälliger Wärme im Winter austreiben.',
  ),
  bu.curve(
    'quellung',
    'Trockene Samen nehmen Wasser auf und quellen. Dabei wird das Gewebe feucht und der Stoffwechsel startet.',
    {
      question:
        'Man legt 10 g trockene Erbsen in Wasser und wiegt sie über 24 Stunden. Zeichne den Verlauf der Masse. Messwerte in dieser Aufgabe: nach 6 h etwa 17,6 g, nach 24 h etwa 22 g.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Zeit in h' },
      yAxis: { min: 8, max: 24, step: 4, label: 'Masse in g' },
      target: { type: 'samples', points: cdSamplesFromFunction(quellung, 0, 24, 49) },
      tolerance: { abs: 2 },
      features: [
        { type: 'startsAt', y: 10, tol: 2 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 24, minChange: 8 },
        { type: 'endsAt', y: 22, tol: 2.5 },
      ],
      solution: 'Die Kurve beginnt bei 10 g, steigt anfangs steil und flacht dann ab, sodass sie nach 24 h bei etwa 22 g liegt.',
      explanation: 'Anfangs nehmen die trockenen Zellen viel Wasser auf. Später sind sie fast gesättigt, die Aufnahme verlangsamt sich.',
    },
  ),
  bu.mc(
    'ameisen',
    'Die Samen von Veilchen tragen ein fetthaltiges Anhängsel. Warum nützt es der Pflanze, dass Ameisen die Samen forttragen?',
    'Die Ameisen verbreiten die Samen und fressen das Anhängsel',
    [
      'Die Ameisen bestäuben die Blüten beim Besuch',
      'Die Ameisen lassen die Samen im Ameisenbau keimen',
      'Die Ameisen schützen die Samen vor Wasser und Regen',
    ],
    'Das Anhängsel ist eine Belohnung für die Tiere. Die Samen selbst bleiben unversehrt und können an neuer Stelle auskeimen.',
    'Auch Tiere ohne Fell oder Flügel spielen im Leben der Pflanzen eine Rolle. Solche Partnerschaften bringen beiden Seiten einen Nutzen.',
  ),
)

// ═══ LB1 · Chloroplasten und Mitochondrien (leeres Thema, neu gebaut) ══════════

const ol = bank('orl', 'Wikipedia: Zellorganell', 'https://de.wikipedia.org/wiki/Zellorganell')

const ORGANELLEN = gen(
  ol.img(
    'bild~energie',
    'Beschrifte an der Pflanzenzelle die Strukturen, in denen Energie umgewandelt wird oder die den Zellsaft enthalten.',
    PLANT_CELL_ASSET,
    ['chloroplast', 'mitochondrium', 'vakuole', 'zellkern'],
    ['Ribosom', 'Golgi-Apparat'],
    'Der Chloroplast ist der Ort der Fotosynthese, das Mitochondrium der Ort der Zellatmung. Die Vakuole enthält den Zellsaft, der Zellkern die Erbinformation.',
    'In der Pflanzenzelle laufen Aufbau und Abbau von Stoffen in getrennten Räumen ab. Diese Aufteilung heißt Kompartimentierung.',
  ),
  ol.img(
    'bild~huellen',
    'Beschrifte an der Pflanzenzelle die Schichten und Räume, die die Zelle begrenzen oder füllen.',
    PLANT_CELL_ASSET,
    ['zellwand', 'zellmembran', 'zellplasma', 'vakuole'],
    ['Zellkern', 'Zentriol'],
    'Die Zellwand ist die äußerste feste Schicht, direkt darunter liegt die Zellmembran. Das Zellplasma füllt den Raum zwischen den Organellen.',
    'Die Hüllen der Zelle schützen sie und regeln den Stoffaustausch. Pflanzenzellen sind durch ihre feste Wand deutlich formstabiler als Tierzellen.',
  ),
  ol.match(
    'bau-chloroplast',
    'Der Chloroplast ist fein gegliedert. Ordne jedem Bauteil seine Eigenschaft zu. Eine Eigenschaft passt zu keinem Bauteil.',
    ['Granum', 'Stroma', 'Hülle', 'Eigene Erbsubstanz'],
    [
      'Stapel flacher Membranscheiben mit Chlorophyll',
      'Flüssige Grundmasse, in der Traubenzucker aufgebaut wird',
      'Zwei Membranen umschließen das gesamte Organell',
      'Ringförmige Erbsubstanz im Inneren',
    ],
    'Stark gefaltete innere Membran, die Platz für die ATP-Bildung schafft',
    'Die Gliederung des Chloroplasten schafft getrennte Reaktionsräume. Lichtabhängige und lichtunabhängige Reaktion finden an verschiedenen Orten statt.',
    'Chloroplasten gehören zu den Plastiden. Die Plastiden können ihre Gestalt und Farbe verändern.',
  ),
  ol.classify(
    'chloro-mito',
    'Chloroplast oder Mitochondrium? Ordne jede Aussage dem passenden Organell zu.',
    ['Chloroplast', 'Mitochondrium'],
    [
      ['Enthält Chlorophyll', 0],
      ['Baut Traubenzucker unter Sauerstoffverbrauch ab', 1],
      ['Kommt auch in Tierzellen vor', 1],
      ['Nur in Zellen grüner Pflanzenteile', 0],
      ['Innere Membran in Falten gelegt', 1],
      ['Enthält Stapel flacher Membranscheiben', 0],
    ],
    'Beide Organellen wandeln Energie um und sind von zwei Membranen umgeben. Im einen wird Lichtenergie festgelegt, im anderen wird Energie aus Nährstoffen freigesetzt.',
    'Die beiden Organellen sind gewissermaßen Gegenspieler im Stoffwechsel. Das Produkt des einen ist Ausgangsstoff des anderen.',
  ),
  ol.mc(
    'tierzelle',
    'Welches Organell besitzt eine Muskelzelle des Menschen nicht?',
    'Chloroplast',
    ['Mitochondrium', 'Zellkern', 'Ribosom'],
    'Tiere nehmen organische Stoffe als Nahrung auf und betreiben keine Fotosynthese. Die übrigen genannten Strukturen sind in fast allen Zellen vorhanden.',
    'Die Ausstattung einer Zelle zeigt, welche Aufgaben sie erledigt. Zellen mit viel Energiebedarf enthalten besonders viele Mitochondrien.',
  ),
  ol.cause(
    'funktion-zelle',
    'Die Ausstattung von Zellen passt zu ihrer Aufgabe. Ordne jeder Zelle die Erklärung zu. Eine Erklärung passt zu keiner Zelle.',
    [
      ['Muskelzellen enthalten sehr viele Mitochondrien', 'Sie brauchen viel Energie in Form von ATP'],
      ['Wurzelzellen im Boden enthalten keine Chloroplasten', 'Im Dunkeln wäre Fotosynthese nicht möglich'],
      ['Palisadenzellen enthalten viele Chloroplasten', 'Sie leisten den Hauptteil der Fotosynthese des Blattes'],
    ],
    ['Sie benötigen keinen Stoffwechsel'],
    'Zellen sind auf ihre Aufgabe spezialisiert. Die Zahl und Art der Organellen richtet sich nach dem Bedarf.',
    'Vergleicht man Zellen verschiedener Gewebe, erkennt man ihre Aufgaben an der Zellausstattung. Auch die Zahl bestimmter Organellen passt zum Bedarf der Zelle.',
  ),
  ol.mc(
    'kartoffel-gruen',
    'Eine Kartoffelknolle färbt sich grün, wenn sie lange im Licht liegt. Was geschieht in den Zellen?',
    'Farblose Plastiden bilden Chlorophyll aus',
    [
      'Die Mitochondrien nehmen Farbstoff aus der Luft auf',
      'Die Zellwände färben sich durch Sonnenlicht',
      'Die Zellkerne bilden das Chlorophyll im Licht',
    ],
    'Plastiden sind wandelbar. In Dunkelheit speichern sie Stärke, im Licht können sie sich zu grünen Organellen entwickeln.',
    'Grüne Kartoffeln enthalten außerdem einen giftigen Stoff und sollten nicht gegessen werden. Man lagert Kartoffeln deshalb dunkel.',
  ),
  ol.calc(
    'anzahl',
    'Ein Chloroplast ist etwa 5 µm lang. Wie viele Chloroplasten würden hintereinander in eine Zelle von 100 µm Länge passen?',
    20,
    'integer',
    'Chloroplasten',
    '20 Chloroplasten',
    '100 µm : 5 µm = 20. In einer echten Zelle liegen die Chloroplasten aber auch nebeneinander.',
    'Eine Mesophyllzelle enthält oft dutzende Chloroplasten. Dadurch ist die Zelle sehr leistungsfähig in der Fotosynthese.',
  ),
  ol.calc(
    'massstab',
    'In einer Zeichnung ist ein Chloroplast 25 mm lang. In Wirklichkeit ist er 5 µm lang (1 mm = 1000 µm). Wievielfach ist er vergrößert gezeichnet?',
    5000,
    'integer',
    '-fach',
    '5000-fach',
    '25 mm sind 25 000 µm. 25 000 : 5 = 5000.',
    'Den Abbildungsmaßstab berechnet man als Quotient aus Bildgröße und wirklicher Größe. Beide Längen müssen dieselbe Einheit haben.',
  ),
  ol.mic(
    'mikro-elodea',
    'Die Blättchen der Wasserpest sind nur zwei Zelllagen dick. Man kann in ihren Zellen die grünen Chloroplasten gut sehen.',
    {
      question: 'Stelle das Wasserpest-Blättchen bei 40-facher Objektivvergrößerung scharf.',
      mode: 'focus',
      specimen: 'elodea',
      objective: 40,
      focusAt: 63,
      solution: 'Grobtrieb 65, Feintrieb −2',
      explanation: 'Bei starker Vergrößerung ist der scharfe Bereich schmal. Man nähert sich zuerst grob und stellt dann mit dem Feintrieb nach.',
    },
  ),
  ol.mc(
    'mito-sichtbar',
    'Chloroplasten sieht man im Schulmikroskop gut, Mitochondrien dagegen kaum. Was ist der Grund?',
    'Mitochondrien sind sehr klein, farblos und kaum auflösbar',
    [
      'Mitochondrien sind nur in Tierzellen vorhanden',
      'Mitochondrien lösen sich beim Präparieren auf',
      'Mitochondrien sind größer als die ganze Zelle',
    ],
    'Chloroplasten sind größer und durch das Chlorophyll gefärbt. Für sehr kleine Strukturen braucht man ein Elektronenmikroskop.',
    'Mehr Vergrößerung macht nicht automatisch mehr Einzelheiten sichtbar. Das Lichtmikroskop hat eine natürliche Grenze durch die Wellenlänge des Lichts.',
  ),
  ol.text(
    'begriff-organell',
    'Wie nennt man abgegrenzte Bereiche in der Zelle mit eigener Aufgabe, zum Beispiel Chloroplasten und Mitochondrien?',
    ['Organelle', 'Organell', 'Zellorganell', 'Zellorganelle'],
    'Organell',
    'Der Name erinnert an die Organe des Körpers. Die Zelle verfügt über viele solcher Teile, die gemeinsam das Leben der Zelle ermöglichen.',
    'Arbeitsteilung gibt es schon innerhalb einer Zelle. Dies ist eine Voraussetzung für den hohen Stoffumsatz in Pflanzenzellen.',
  ),
  ol.sort(
    'energiefluss',
    'Folge der Energie durch die Zellen einer grünen Pflanze. Bringe die Stationen in die richtige Reihenfolge.',
    [
      'Lichtenergie wird im Chloroplasten aufgenommen',
      'Sie wird in chemischer Energie des Traubenzuckers gespeichert',
      'Im Mitochondrium wird der Traubenzucker abgebaut',
      'Die Energie wird in ATP bereitgestellt',
      'Die Zelle nutzt ATP für Wachstum und Stofftransport',
    ],
    'Die Energie wird zuerst aus der Sonne gewonnen, im Zucker gespeichert und später im Mitochondrium nutzbar gemacht.',
    'Energie kann nicht erzeugt, sondern nur umgewandelt werden. In der Zelle wandert sie von einer Form in die nächste.',
  ),
  ol.classify(
    'produkte',
    'Welche Stoffe entstehen in welchem Organell? Ordne jeden Stoff zu.',
    ['Chloroplast', 'Mitochondrium'],
    [
      ['Traubenzucker', 0],
      ['Sauerstoff aus der Wasserspaltung', 0],
      ['ATP aus der Zellatmung', 1],
      ['Kohlenstoffdioxid aus dem Abbau von Traubenzucker', 1],
    ],
    'Das eine Organell baut aus Kohlenstoffdioxid und Wasser Zucker auf, das andere zerlegt den Zucker wieder. Die Stoffe wandern zwischen den beiden Organellen.',
    'Zwischen den beiden Organellen findet ein ständiger Austausch von Stoffen statt. Man spricht von einem Stoffkreislauf auf Zellebene.',
  ),
  ol.multi(
    'doppelmembran',
    'Welche Zellbestandteile sind von zwei Membranen umgeben? Wähle alle richtigen Antworten.',
    ['Chloroplast', 'Mitochondrium', 'Zellkern'],
    ['Vakuole', 'Ribosom'],
    'Diese Organellen haben eine äußere und eine innere Membran. Bei der Vakuole ist es nur eine, und Ribosomen besitzen gar keine Membran.',
    'Die Doppelmembran schafft einen abgeschirmten Reaktionsraum. Chloroplasten und Mitochondrien enthalten außerdem eigene Erbsubstanz.',
  ),
  ol.mc(
    'cristae',
    'Die innere Membran des Mitochondriums ist stark gefaltet. Welchen Vorteil hat das?',
    'Die große Oberfläche ermöglicht viel ATP-Bildung',
    [
      'Sie macht das Mitochondrium durchsichtig',
      'Sie speichert Chlorophyll für die Fotosynthese',
      'Sie verhindert die Aufnahme von Sauerstoff',
    ],
    'Auf der gefalteten Membran sitzen die Enzyme der Atmungskette. Je mehr Fläche, desto mehr Enzyme finden Platz.',
    'Falten und Zotten sind ein häufiges Prinzip in der Biologie. Man findet es auch im Darm und in der Lunge.',
  ),
)

// ═══ LB1 · Zellatmung als Dissimilation (leeres Thema, neu gebaut) ═════════════

const za = bank('zat', 'Wikipedia: Zellatmung', 'https://de.wikipedia.org/wiki/Zellatmung')

/** Temperatur in der Thermosflasche mit keimenden Erbsen (°C), Zeit in Tagen. */
const erbsenTemp = (t: number) => 20 + 7 * (1 - Math.exp(-t / 1.2))

/** CO2 im geschlossenen Gefäß: 0 bis 2 h dunkel (Anstieg), danach hell (Abfall zum Ausgleich). */
const co2Gefaess = (t: number) => (t <= 2 ? 400 + 50 * t : 150 + 350 * Math.exp(-(t - 2) / 1.5))

const ZELLATMUNG = gen(
  za.classify(
    'gleichung-seiten',
    'Die Wortgleichung der Zellatmung hat zwei Seiten. Ordne jeden Stoff der Seite zu, auf der er steht.',
    ['Ausgangsstoffe', 'Endprodukte'],
    [
      ['Traubenzucker', 0],
      ['Sauerstoff', 0],
      ['Kohlenstoffdioxid', 1],
      ['Wasser', 1],
    ],
    'Die Zelle zerlegt den energiereichen Traubenzucker mithilfe von Sauerstoff. Dabei entstehen energiearme Stoffe, und Energie wird frei.',
    'Die Zellatmung läuft weitgehend umgekehrt zur Fotosynthese ab. Ausgangsstoffe und Endprodukte tauschen die Plätze.',
  ),
  za.cloze(
    'summengleichung',
    'Ergänze die Summengleichung der Zellatmung.',
    'C6H12O6 + 6 ___ → 6 ___ + 6 H2O + Energie',
    [['O2', 'Sauerstoff'], ['CO2', 'Kohlenstoffdioxid']],
    'Ein Molekül Traubenzucker wird mit sechs Molekülen eines Gases abgebaut. Dabei bilden sich sechs Moleküle eines anderen Gases und sechs Moleküle Wasser.',
    'Die Gleichung fasst viele einzelne Reaktionsschritte zusammen. Die frei werdende Energie wird teils als ATP gespeichert, teils als Wärme abgegeben.',
  ),
  za.classify(
    'foto-atmung',
    'Fotosynthese oder Zellatmung? Ordne jede Aussage dem passenden Vorgang zu.',
    ['Fotosynthese', 'Zellatmung'],
    [
      ['Nimmt Lichtenergie auf und speichert sie in Zucker', 0],
      ['Setzt chemische Energie frei', 1],
      ['Läuft in Chloroplasten ab', 0],
      ['Läuft in Mitochondrien ab', 1],
      ['Verbraucht Sauerstoff', 1],
      ['Läuft nur in grünen Zellen im Licht', 0],
    ],
    'Ein Vorgang baut Stoffe auf und speichert Energie, der andere baut Stoffe ab und setzt Energie frei. Nur einer der beiden findet in allen lebenden Zellen statt.',
    'Beide Vorgänge sind für den Stoffwechsel der Pflanze wichtig. Sie ergänzen sich zu einem Kreislauf von Stoffen.',
  ),
  za.curve(
    'erbsen-temp',
    'Keimende Samen atmen stark. Ein Teil der frei werdenden Energie wird als Wärme abgegeben. In einer isolierenden Thermosflasche lässt sich das messen.',
    {
      question:
        'In einer Thermosflasche liegen feuchte, keimende Erbsen. Ein Thermometer misst die Temperatur über vier Tage. Zeichne den Verlauf. Messwerte in dieser Aufgabe: am Anfang 20 °C, nach 1 Tag etwa 24 °C, nach 2 Tagen etwa 26 °C, nach 4 Tagen etwa 27 °C.',
      xAxis: { min: 0, max: 4, step: 1, label: 'Zeit in Tagen' },
      yAxis: { min: 18, max: 30, step: 2, label: 'Temperatur in °C' },
      target: { type: 'samples', points: cdSamplesFromFunction(erbsenTemp, 0, 4, 41) },
      tolerance: { abs: 1.5 },
      features: [
        { type: 'startsAt', y: 20, tol: 1.5 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 4, minChange: 4 },
        { type: 'endsAt', y: 27, tol: 1.5 },
      ],
      solution: 'Die Kurve beginnt bei 20 °C, steigt zunächst steil an und flacht dann ab, sodass sie bei etwa 27 °C endet.',
      explanation: 'Die Erbsen atmen und setzen dabei Wärme frei. Der Anstieg flacht ab, weil Wärmeverluste und Wärmeabgabe sich einander annähern.',
    },
  ),
  za.curve(
    'co2-gefaess',
    'In einem geschlossenen Gefäß verändert eine Pflanze den Kohlenstoffdioxidgehalt der Luft. Im Dunkeln atmet sie nur, im Licht arbeitet auch die Fotosynthese.',
    {
      question:
        'Eine Pflanze steht in einem geschlossenen Gefäß. In den ersten 2 Stunden ist es dunkel, danach wird sie 4 Stunden belichtet. Zeichne den Gehalt an Kohlenstoffdioxid. Messwerte in dieser Aufgabe: Start 400 ppm, nach 2 h etwa 500 ppm, nach 6 h etwa 175 ppm.',
      xAxis: { min: 0, max: 6, step: 1, label: 'Zeit in h' },
      yAxis: { min: 100, max: 600, step: 100, label: 'CO2-Gehalt in ppm' },
      target: { type: 'samples', points: cdSamplesFromFunction(co2Gefaess, 0, 6, 61) },
      tolerance: { abs: 60 },
      keyXs: [2],
      features: [
        { type: 'startsAt', y: 400, tol: 60 },
        { type: 'maximum', x: 2, tol: 0.7, value: 500, valueTol: 70 },
        { type: 'monotonic', dir: 'decreasing', from: 2.5, to: 6, minChange: 150 },
      ],
      solution: 'Im Dunkeln steigt die Kurve von 400 auf etwa 500 ppm. Nach Beginn der Belichtung fällt sie und nähert sich einem niedrigen Wert um 175 ppm.',
      explanation: 'Im Dunkeln wird nur geatmet, Kohlenstoffdioxid reichert sich an. Im Licht wird mehr verbraucht als gebildet, der Gehalt sinkt.',
    },
  ),
  za.calc(
    'erbsen-delta',
    'In der Thermosflasche steigt die Temperatur der keimenden Erbsen von 20,0 °C auf 26,5 °C. Um wie viel Grad Celsius hat sie zugenommen?',
    6.5,
    'decimal',
    '°C',
    '6,5 °C',
    '26,5 °C − 20,0 °C = 6,5 °C.',
    'Die Temperaturzunahme zeigt, dass bei der Atmung Wärme frei wird. Als Kontrollansatz verwendet man abgetötete Erbsen, bei denen kein solcher Anstieg auftritt.',
  ),
  za.calc(
    'atemluft',
    'Die Einatemluft enthält etwa 0,04 % Kohlenstoffdioxid, die Ausatemluft etwa 4 %. Das Wievielfache der Einatemluft ist der Kohlenstoffdioxidgehalt der Ausatemluft?',
    100,
    'integer',
    '-fach',
    '100-fach',
    '4 % : 0,04 % = 100. Die Ausatemluft enthält etwa hundertmal so viel Kohlenstoffdioxid.',
    'Die Werte sind Näherungen und schwanken je nach Belastung. Das Kohlenstoffdioxid stammt aus der Zellatmung des Körpers.',
  ),
  za.mc(
    'kalkwasser',
    'Du bläst mit einem Strohhalm Atemluft in klares Kalkwasser. Es wird milchig trüb. Was zeigt das?',
    'Die ausgeatmete Luft enthält Kohlenstoffdioxid',
    [
      'Die ausgeatmete Luft enthält Stärke und Zucker',
      'Die Atemluft enthält keinen Sauerstoff mehr',
      'Das Kalkwasser nimmt Wärme aus der Atemluft auf',
    ],
    'Kalkwasser reagiert mit diesem Gas zu einem weißen, kaum löslichen Stoff. So lässt sich das Gas auch bei Pflanzenversuchen nachweisen.',
    'Die Reaktion macht ein unsichtbares Gas sichtbar. Zum Vergleich kann man Umgebungsluft mit einer Pumpe durch eine zweite Probe leiten.',
  ),
  za.cause(
    'versuche',
    'Keimende Erbsen werden in verschiedenen Versuchen untersucht. Ordne jedem Versuch sein Ergebnis zu. Ein Ergebnis passt zu keinem Versuch.',
    [
      ['Keimende Erbsen in einer Thermosflasche', 'Die Temperatur steigt, es wird Wärme frei'],
      ['Keimende Erbsen im geschlossenen Glas mit einem Schälchen Kalkwasser', 'Das Kalkwasser trübt sich, Kohlenstoffdioxid entsteht'],
      ['Brennende Kerze in ein Glas mit keimenden Erbsen gestellt (nach einem Tag)', 'Die Kerze erlischt, Sauerstoff wurde verbraucht'],
    ],
    ['Die Erbsen bilden im Dunkeln Sauerstoff'],
    'Jeder Versuch macht einen Teil der Zellatmung sichtbar: Wärme, Kohlenstoffdioxid oder Sauerstoffverbrauch. Zusammen ergeben sie ein vollständiges Bild.',
    'Die Beobachtungen werden durch Kontrollversuche mit abgetöteten Samen abgesichert. So lässt sich ausschließen, dass andere Ursachen die Wirkung haben.',
  ),
  za.mc(
    'kontrolle',
    'Beim Erbsenversuch verwendet man als Kontrollansatz Erbsen, die zuvor abgekocht wurden. Was soll dieser Ansatz zeigen?',
    'Dass die Wirkung von lebenden Samen ausgeht',
    [
      'Dass gekochte Erbsen deutlich schneller atmen',
      'Dass beim Kochen Wärme im Gefäß entsteht',
      'Dass abgekochte Erbsen kein Wasser aufnehmen',
    ],
    'Wenn auch im Kontrollansatz Wärme entstünde, könnte sie nicht von der Atmung stammen. Der Vergleich macht die Aussage sicher.',
    'Ein Kontrollansatz entspricht dem Hauptansatz bis auf eine einzige Bedingung. Diese Methode ist ein Kern naturwissenschaftlichen Arbeitens.',
  ),
  za.multi(
    'atmung-aussagen',
    'Was trifft auf die Zellatmung von Pflanzen zu? Wähle alle richtigen Aussagen.',
    [
      'Sie läuft Tag und Nacht ab',
      'Sie findet in den Mitochondrien statt',
      'Die gewonnene Energie wird in ATP bereitgestellt',
    ],
    ['Sie findet nur nachts im Dunkeln statt', 'Sie bildet Sauerstoff und Traubenzucker'],
    'Zellatmung ist ein Vorgang jeder lebenden Zelle. Die Pflanze braucht auch im Dunkeln Energie, etwa für Wachstum und Stofftransport.',
    'Tagsüber wird die Atmung oft von der Fotosynthese überdeckt, weil dann mehr Sauerstoff gebildet als verbraucht wird. Messungen im Dunkeln zeigen deshalb den Gasaustausch der Atmung allein.',
  ),
  za.match(
    'begriffe',
    'In der Zellatmung begegnen dir mehrere Fachbegriffe. Ordne jedem Begriff die passende Erklärung zu. Eine Erklärung passt zu keinem Begriff.',
    ['ATP', 'Dissimilation', 'Mitochondrium', 'Traubenzucker'],
    [
      'Energieträger, der die Energie für Zellvorgänge bereitstellt',
      'Abbau energiereicher Stoffe unter Freisetzung von Energie',
      'Zellorganell, in dem die Atmung abläuft',
      'Energiereicher Stoff, der bei der Zellatmung abgebaut wird',
    ],
    'Aufbau körpereigener Stoffe mit Energieaufnahme',
    'Fachbegriffe helfen, Stoffwechselvorgänge genau zu beschreiben. Sie bezeichnen Stoffe, Orte und Vorgänge.',
    'Die Zelle trennt Energiegewinnung und Energienutzung. ATP wird ständig verbraucht und neu gebildet.',
  ),
  za.sort(
    'stufen',
    'Ordne den Weg des Traubenzuckers in einer Pflanzenzelle bei der Zellatmung.',
    [
      'Traubenzucker und Sauerstoff gelangen in die Zelle',
      'Der Traubenzucker wird in den Mitochondrien abgebaut',
      'Die frei werdende Energie wird in ATP festgelegt',
      'Kohlenstoffdioxid und Wasser werden abgegeben',
    ],
    'Zuerst müssen die Ausgangsstoffe zur Verfügung stehen. Dann folgen Abbau, Energiegewinnung und Abgabe der Endprodukte.',
    'Der Abbau läuft in vielen kleinen Schritten ab. Das verhindert, dass die Energie auf einmal als Wärme verloren geht.',
  ),
  za.text(
    'dissimilation',
    'Wie nennt man den Abbau energiereicher Stoffe zur Energiegewinnung im Stoffwechsel allgemein?',
    ['Dissimilation', 'Abbau', 'Dissimilationsstoffwechsel'],
    'Dissimilation',
    'Die Zelle zerlegt dabei größere Moleküle in kleinere. Die Atmung ist das wichtigste Beispiel dafür.',
    'Das Gegenstück ist der Aufbau körpereigener Stoffe. Zusammen bilden beide den Stoffwechsel der Zelle.',
  ),
  za.mc(
    'kompost',
    'Ein Komposthaufen erwärmt sich im Inneren deutlich. Wie lässt sich das erklären?',
    'Bakterien und Pilze atmen und setzen dabei Wärme frei',
    [
      'Die Sonne erhitzt den Haufen von innen heraus',
      'Die Pflanzenreste betreiben im Haufen Fotosynthese',
      'Wasserdampf bildet beim Abkühlen viel Wärme',
    ],
    'Beim Abbau der Pflanzenreste wird chemische Energie frei, die nicht vollständig als ATP festgehalten wird. Ein Teil entweicht als Wärme.',
    'Komposthaufen sind ein Lebensraum für sehr viele Kleinlebewesen. Im Inneren herrschen deshalb ganz andere Bedingungen als an der Oberfläche.',
  ),
  za.calc(
    'o2-verbrauch',
    'Ein Keimling verbraucht in dieser Aufgabe pro Stunde 0,6 mL Sauerstoff. Wie viel mL Sauerstoff sind es in 8 Stunden?',
    4.8,
    'decimal',
    'mL',
    '4,8 mL',
    '8 · 0,6 mL = 4,8 mL.',
    'Der Sauerstoffverbrauch zeigt die Stärke der Zellatmung. Keimende Samen atmen besonders stark, weil sie viel Energie für das Wachstum brauchen.',
  ),
  za.mc(
    'schrittweise',
    'Traubenzucker verbrennt außerhalb der Zelle mit Flamme. In der Zelle wird er ohne Flamme abgebaut. Was ist der entscheidende Unterschied?',
    'In der Zelle läuft der Abbau in vielen Enzymschritten ab',
    [
      'In der Zelle wird weniger Sauerstoff benötigt',
      'In der Zelle entsteht ein ganz anderer Stoff als Kohlenstoffdioxid',
      'In der Zelle erfolgt der Abbau ohne Energieumsatz',
    ],
    'Enzyme senken die Hürden jeder Teilreaktion. So wird die Energie nach und nach frei und kann zu einem großen Teil im ATP festgehalten werden.',
    'Die Bruttogleichung von Verbrennung und Zellatmung ist ähnlich. Der Ablauf unterscheidet sich aber stark.',
  ),
)

// ═══ LB1 · Stoffwechsel: Assimilation und Dissimilation (leeres Thema, neu gebaut) ═

const st = bank('sto', 'Wikipedia: Stoffwechsel', 'https://de.wikipedia.org/wiki/Stoffwechsel')

/** Trockenmasse einer Bohnenpflanze über 10 Wochen (g), S-förmig. */
const bohneMasse = (t: number) => 40 / (1 + Math.exp(-(t - 5) / 1.3))

/** Trockenmasse eines im Dunkeln gekeimten Keimlings (mg). */
const dunkelMasse = (t: number) => 70 + 30 * Math.exp(-t / 3)

const STOFFWECHSEL = gen(
  st.classify(
    'assim-dissim',
    'Aufbau oder Abbau im Stoffwechsel? Ordne jede Aussage der Assimilation oder der Dissimilation zu.',
    ['Assimilation', 'Dissimilation'],
    [
      ['Aufbau körpereigener Stoffe aus Nährstoffen', 0],
      ['Abbau energiereicher Stoffe', 1],
      ['Benötigt Energie', 0],
      ['Setzt Energie frei', 1],
      ['Fotosynthese', 0],
      ['Zellatmung', 1],
    ],
    'Die beiden Vorgänge sind einander entgegengesetzt. Der eine verbraucht Energie, um Substanz aufzubauen, der andere gewinnt Energie aus dem Abbau.',
    'Der gesamte Stoffwechsel einer Zelle besteht aus beiden Richtungen. Lebewesen bauen ständig Stoffe auf und ab.',
  ),
  st.classify(
    'ernaehrung',
    'Autotroph oder heterotroph? Ordne jedes Lebewesen seiner Ernährungsweise zu.',
    ['Autotroph', 'Heterotroph'],
    [
      ['Eiche', 0],
      ['Fliegenpilz', 1],
      ['Grünalge im Teich', 0],
      ['Wolf', 1],
      ['Weizen', 0],
      ['Regenwurm', 1],
    ],
    'Bei autotrophen Lebewesen entstehen die organischen Stoffe aus anorganischen. Bei heterotrophen Lebewesen kommen sie aus der Nahrung.',
    'Die Ernährungsweise entscheidet, welche Rolle ein Lebewesen in der Nahrungskette spielt. Entscheidend ist, woher die Baustoffe und die Energie stammen.',
  ),
  st.text(
    'autotroph',
    'Wie nennt man Lebewesen, die ihre organischen Stoffe aus anorganischen Stoffen selbst aufbauen können, zum Beispiel grüne Pflanzen?',
    ['autotroph', 'Autotroph', 'autotrophe Lebewesen', 'Autotrophe'],
    'autotroph',
    'Die benötigte Energie stammt bei grünen Pflanzen aus dem Licht. Sie sind daher nicht auf andere Lebewesen als Nahrung angewiesen.',
    'Der Begriff bezieht sich auf die Herkunft der Baustoffe. Das Gegenstück dazu sind Lebewesen, die organische Stoffe aufnehmen müssen.',
  ),
  st.sort(
    'co2-weg',
    'Folge dem Weg des Kohlenstoffs vom Gas in der Luft bis zum Zucker in der Pflanze. Bringe die Stationen in die richtige Reihenfolge.',
    [
      'Kohlenstoffdioxid tritt durch die Spaltöffnungen in das Blatt ein',
      'Es verteilt sich in den Hohlräumen zwischen den Zellen des Schwammgewebes',
      'In den Chloroplasten wird es zu Traubenzucker aufgebaut',
      'Der Zucker wird über die Siebröhren abtransportiert',
    ],
    'Aufnahme, Verteilung, Umwandlung und Abtransport folgen aufeinander. Jeder Schritt ist Voraussetzung für den nächsten.',
    'Der Stoffwechsel besteht aus Aufnahme, Transport, Umwandlung und Abgabe von Stoffen. Das gilt für jedes Lebewesen.',
  ),
  st.cause(
    'mineralmangel',
    'Pflanzen brauchen Mineralsalze. Ordne jedem Mangel seine Folge zu. Eine Folge passt zu keinem Mangel.',
    [
      ['Magnesiummangel', 'Die Blätter hellen auf, weil Chlorophyll fehlt'],
      ['Stickstoffmangel', 'Die Pflanze bleibt klein und wird gelblich, weil weniger Eiweiß gebildet wird'],
      ['Kaliummangel', 'Die Blattränder werden braun und der Wasserhaushalt ist gestört'],
    ],
    ['Die Blätter bilden zusätzlich Sauerstoff'],
    'Mineralstoffe sind Bestandteile wichtiger Moleküle oder steuern Vorgänge in der Zelle. Fehlt einer, zeigt sich das oft an Blattfarbe und Wuchs.',
    'Mit Nährlösungen, bei denen je ein Stoff fehlt, kann man die Aufgabe jedes Elements zeigen. Gärtner nutzen diese Erfahrung beim Düngen.',
  ),
  st.mc(
    'eisen',
    'Bohnenkeimlinge werden in einer Nährlösung gezogen, der nur Eisen fehlt. Sie werden gelb und bleiben klein, in der vollständigen Lösung dagegen nicht. Was folgt aus diesem Versuch?',
    'Eisen wird für Wachstum und Blattgrün gebraucht',
    [
      'Eisen schadet allen Pflanzen im Wachstum',
      'Pflanzen brauchen überhaupt keine Mineralstoffe',
      'Eisen ist nur in Tierzellen wichtig und nötig',
    ],
    'Der Vergleich mit der vollständigen Nährlösung zeigt, dass das Fehlen dieses Stoffes die Ursache ist. Andere Ursachen sind durch gleiche Bedingungen ausgeschlossen.',
    'Mineralsalze nimmt die Pflanze als gelöste Ionen mit dem Wasser auf. Sie sind nur in kleinen Mengen nötig, aber lebenswichtig.',
  ),
  st.classify(
    'bau-betrieb',
    'Im Stoffwechsel unterscheidet man den Aufbau von Körpersubstanz vom Gewinn nutzbarer Energie. Ordne jeden Vorgang zu.',
    ['Baustoffwechsel (Aufbau)', 'Energiestoffwechsel (Energiegewinn)'],
    [
      ['Bildung von Zellulose für die Zellwand', 0],
      ['Zellatmung in den Mitochondrien', 1],
      ['Aufbau von Eiweißen aus Aminosäuren', 0],
      ['Bildung von ATP', 1],
    ],
    'Beim Aufbau entstehen neue Zellbestandteile, beim Energiegewinn wird nutzbare Energie bereitgestellt. Beide Bereiche greifen ineinander.',
    'Wachstum erfordert gleichzeitig Baustoffe und Energie. Pflanzen decken beides aus dem Zucker der Fotosynthese.',
  ),
  st.match(
    'folgeprodukte',
    'Aus dem Traubenzucker bildet die Pflanze weitere Stoffe. Ordne jedem Stoff seine Bedeutung zu. Eine Bedeutung passt zu keinem Stoff.',
    ['Zellulose', 'Stärke', 'Eiweiß', 'Pflanzenöl'],
    [
      'Baustoff der Zellwand',
      'Speicherstoff in Kartoffelknollen und Getreidekörnern',
      'Baustoff aus Aminosäuren, braucht Stickstoff',
      'Speicherstoff in Raps- und Sonnenblumenkernen',
    ],
    'Roter Blutfarbstoff in den Pflanzenzellen',
    'Der Traubenzucker ist Ausgangsstoff für viele andere Verbindungen. Einige davon dienen dem Bau, andere der Speicherung.',
    'Nur Pflanzen können aus anorganischen Stoffen alle ihre organischen Verbindungen aufbauen. Tiere sind auf pflanzliche Stoffe angewiesen.',
  ),
  st.calc(
    'trockenmasse',
    'Eine frische Pflanze wiegt 120 g. Nach vollständigem Trocknen wiegt sie noch 30 g. Wie viel Prozent der Frischmasse macht das Wasser aus?',
    75,
    'integer',
    '%',
    '75 %',
    'Der Wasseranteil beträgt 120 g − 30 g = 90 g. Das sind 90 : 120 = 0,75, also 75 Prozent.',
    'Pflanzen bestehen zu einem hohen Anteil aus Wasser. Die Trockenmasse enthält die organischen Stoffe und die Mineralsalze.',
  ),
  st.curve(
    'wachstum',
    'Die Trockenmasse einer Pflanze verändert sich im Lauf ihres Lebens nicht gleichmäßig. Sie hängt davon ab, wie viel Blattfläche für die Fotosynthese zur Verfügung steht.',
    {
      question:
        'Eine Bohnenpflanze wird 10 Wochen lang beobachtet. Zeichne den Verlauf ihrer Trockenmasse. Messwerte in dieser Aufgabe: nach 1 Woche etwa 1 g, nach 5 Wochen etwa 20 g, nach 10 Wochen etwa 39 g.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Zeit in Wochen' },
      yAxis: { min: 0, max: 40, step: 10, label: 'Trockenmasse in g' },
      target: { type: 'samples', points: cdSamplesFromFunction(bohneMasse, 0, 10, 41) },
      tolerance: { abs: 6 },
      keyXs: [5],
      features: [
        { type: 'startsAt', y: 0.5, tol: 5 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 10, minChange: 25 },
        { type: 'endsAt', y: 39, tol: 6 },
      ],
      solution: 'Eine S-förmige Kurve: zuerst flach, dann in der Mitte am steilsten, schließlich wieder flach bei etwa 39 g.',
      explanation: 'Zu Beginn ist wenig Blattfläche für die Fotosynthese vorhanden. Später wächst die Pflanze rasch, gegen Ende bremst die Reife das Wachstum.',
    },
  ),
  st.mc(
    'dunkelkeimling~mc',
    'Keimlinge, die im Dunkeln wachsen, verlieren in den ersten Tagen Trockenmasse, obwohl sie größer werden. Wie ist das zu erklären?',
    'Sie veratmen Reservestoffe und bauen keine neuen auf',
    [
      'Sie bilden im Dunkeln zu viel Chlorophyll',
      'Sie nehmen Wasser auf und verlieren dadurch Masse',
      'Sie betreiben im Dunkeln eine besonders starke Fotosynthese',
    ],
    'Die Reservestoffe dienen als Brennstoff und Baumaterial. Weil ohne Licht keine Fotosynthese möglich ist, wird keine neue Substanz aufgebaut.',
    'Im Samen stecken Vorräte für den ersten Austrieb. Erst wenn grüne Blätter gebildet sind, ist der Keimling nicht mehr auf diese Vorräte angewiesen.',
  ),
  st.curve(
    'dunkelkeimling~kurve',
    'Im Dunkeln wachsende Keimlinge leben von den Vorräten des Samens. Sie atmen, können aber ohne Licht nichts aufbauen.',
    {
      question:
        'Ein Keimling wächst 10 Tage lang im Dunkeln. Zeichne den Verlauf seiner Trockenmasse in mg. Messwerte in dieser Aufgabe: Start 100 mg, nach 3 Tagen etwa 81 mg, nach 10 Tagen etwa 71 mg.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Zeit in Tagen' },
      yAxis: { min: 60, max: 110, step: 10, label: 'Trockenmasse in mg' },
      target: { type: 'samples', points: cdSamplesFromFunction(dunkelMasse, 0, 10, 41) },
      tolerance: { abs: 6 },
      features: [
        { type: 'startsAt', y: 100, tol: 6 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 10, minChange: 15 },
        { type: 'endsAt', y: 71, tol: 7 },
      ],
      solution: 'Die Kurve beginnt bei 100 mg, fällt anfangs steil und nähert sich später etwa 70 mg.',
      explanation: 'Zu Beginn werden viele Reservestoffe veratmet. Später sind weniger Vorräte übrig, der Verlust verlangsamt sich.',
    },
  ),
  st.multi(
    'heterotroph',
    'Welche Lebewesen ernähren sich heterotroph? Wähle alle richtigen Antworten.',
    ['Fliegenpilz', 'Regenwurm', 'Mensch'],
    ['Eiche', 'Moos'],
    'Diese Lebewesen nehmen energiereiche organische Stoffe auf, die andere Lebewesen gebildet haben. Pilze verwerten Stoffe aus Boden und totem Material.',
    'Heterotrophe Lebewesen sind auf organische Stoffe angewiesen, die andere gebildet haben. Sie stehen in Nahrungsketten stets hinter den Erzeugern.',
  ),
  st.mc(
    'mistel',
    'Die Mistel wächst auf Bäumen. Sie ist grün und betreibt Fotosynthese, entzieht dem Baum aber Wasser und Mineralsalze. Wie ordnet man sie ein?',
    'Als Halbschmarotzer, da sie teils vom Wirt lebt',
    [
      'Als reinen Fäulnisbewohner ohne Chlorophyll',
      'Als Pflanze, die nur Licht und Luft braucht',
      'Als Tier, das sich vom Baumsaft ernährt und wächst',
    ],
    'Sie nutzt die Leitungsbahnen des Wirtes, stellt aber den Zucker selbst her. Dadurch ist sie nur zum Teil auf den Wirt angewiesen.',
    'Echte Schmarotzer verlieren oft ihr Chlorophyll und beziehen auch organische Stoffe vom Wirt. Zwischen Autotrophie und Heterotrophie gibt es Übergänge.',
  ),
  st.cause(
    'energie-wandel',
    'Im Stoffwechsel wird Energie umgewandelt. Ordne jedem Vorgang die Energieumwandlung zu. Eine Umwandlung passt zu keinem Vorgang.',
    [
      ['Fotosynthese', 'Lichtenergie wird in chemische Energie umgewandelt'],
      ['Zellatmung', 'Chemische Energie wird in ATP und Wärme umgewandelt'],
      ['Wachstum und Transportvorgänge', 'ATP liefert die nötige Energie für Aufbau und Transport'],
    ],
    ['Wärme wird in Lichtenergie umgewandelt'],
    'Energie geht nicht verloren, sie wechselt die Form. Ein Teil gelangt jedes Mal als Wärme in die Umgebung.',
    'Der Energiefluss durch Lebewesen beginnt bei der Sonne. Pflanzen machen die Energie für andere Lebewesen nutzbar.',
  ),
)

// ═══ Export ══════════════════════════════════════════════════════════════════

export const BIOLOGIE_K9_NEU_ERG_A_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k9-lb1-pflanzen__neu': UEBERBLICK,
  'bi-k9-lb1-fotosynthese__neu': FOTOSYNTHESE,
  'bi-k9-lb1-blatt__neu': BLATT,
  'bi-k9-lb1-wasser__neu': WASSER,
  'bi-k9-lb1-wurzel-spross': WURZEL_SPROSS,
  'bi-k9-lb1-organisation': ORGANISATION,
  'bi-k9-lb1-bestimmung': BESTIMMUNG,
  'bi-k9-lb1-bluete': BLUETE,
  'bi-k9-lb1-organellen': ORGANELLEN,
  'bi-k9-lb1-zellatmung': ZELLATMUNG,
  'bi-k9-lb1-stoffwechsel': STOFFWECHSEL,
}
