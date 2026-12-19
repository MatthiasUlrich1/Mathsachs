/**
 * Biologie K10 (Gymnasium Sachsen) — Ergänzung A: Lernbereich 1 Genetik, handgeschriebene neue Aufgaben.
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (genetik, mendel, dna).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 * Diese Datei: Überblick, Mendel, DNA/Chromosomen, Mutation/Meiose, Humangenetik, Replikation.
 * Zweite Datei (`biologieK10NeuErgA2.ts`): Proteinsynthese, DNA-Entdeckung, Blutgruppen, Geschlecht, Erbkrankheiten, Züchtung.
 *
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe (contentIds).
 * Bilder: `anatomyAssetsK10.ts` (Wikimedia Commons, Quellen in `public/anatomy/ATTRIBUTION.md`).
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
import { DNA_REPLICATION_ASSET, MITOSIS_PHASES_ASSET } from './anatomyAssetsK10'
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, textTask, valueTask } from './taskHelpers'
import { curveDrawTask, cdSamplesFromFunction, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import { punnettTask, type PunnettTaskInput } from './punnettTaskHelpers'
import { pedigreeTask, type PedigreeTaskInput } from './pedigreeTaskHelpers'
import { sequenceTask, type SequenceTaskInput } from './sequenceTaskHelpers'
import type { Task, Topic } from './types'

export type Gen = (rng: Rng) => Task

function withIds(t: Task, o: { dedupeKey: string; contentIds: string[] }): Task {
  return { ...t, dedupeKey: o.dedupeKey, contentIds: o.contentIds }
}

/** Werkzeugkasten je Thema: `code` = kurzer Themenname für die Identitäten, `pre` = Dateipräfix. */
export function bank(code: string, quelle: string, url: string, pre = 'ergA') {
  const id = (k: string) => `bio:k10:${pre}:${code}:${k}`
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
    /** items: [Text, Index des Fachs]. */
    classify:
      (k: string, q: string, slotLabels: string[], items: Array<[string, number]>, e: string, w: string, distractors: string[] = []): Gen =>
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
    /** labels in der RICHTIGEN Reihenfolge; die App mischt. */
    sort:
      (k: string, q: string, labels: string[], e: string, w: string): Gen =>
      (rng) =>
        sortChronologyTask(rng, { question: q, labels, solution: labels.join(' → '), explanation: e, fachwissen: fw(w), ...ids(k) }),
    cloze:
      (k: string, q: string, template: string, accepted: string[][], e: string, w: string): Gen =>
      () =>
        clozeBlanksTask({ question: q, template, accepted, solution: accepted.map((a) => a[0]).join(', '), explanation: e, fachwissen: fw(w), ...ids(k) }),
    curve:
      (k: string, w: string, input: Omit<CurveDrawTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...curveDrawTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    text:
      (k: string, q: string, accepted: string[], solution: string, e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution, explanation: e, fachwissen: fw(w), ...ids(k) }),
    /** Verhältnis als Text ("3 : 1"); `accepted` enthält alle Schreibweisen. */
    ratio:
      (k: string, q: string, accepted: string[], e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution: accepted[0]!, explanation: e, fachwissen: fw(w), ...ids(k) }),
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
    punnett:
      (k: string, w: string, input: Omit<PunnettTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...punnettTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    pedigree:
      (k: string, w: string, input: Omit<PedigreeTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...pedigreeTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    seq:
      (k: string, w: string, input: Omit<SequenceTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...sequenceTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    img:
      (k: string, q: string, asset: AnatomyAsset, slotIds: string[], distractors: string[], e: string, w: string): Gen =>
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
          solution: slots.map((s) => s.label).join(', '),
          explanation: e,
          fachwissen: fw(w),
          instruction: 'Ziehe die Bezeichnungen in die Felder.',
          rng,
          ...ids(k),
        })
      },
  }
}

export const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

// ═══ Genetik – Überblick ═════════════════════════════════════════════════════

const ge = bank('gen', 'Wikipedia: Genetik', 'https://de.wikipedia.org/wiki/Genetik')

const bohnen = (x: number) => 60 * Math.exp(-((x - 15) ** 2) / (2 * 2 ** 2))

const GENETIK = gen(
  ge.match(
    'begriffe',
    'Ordne die Fachbegriffe der Genetik ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Gen', 'Allel', 'Genotyp', 'Phänotyp'],
    [
      'DNA-Abschnitt mit der Information für ein Merkmal',
      'Zustandsform eines Gens, z. B. für gelbe oder grüne Samen',
      'Gesamtheit der Allele eines Lebewesens',
      'Gesamtheit der äußerlich erkennbaren Merkmale',
    ],
    'Verdoppeltes Chromosom aus zwei Chromatiden',
    'Das Gen ist die Einheit der Erbinformation, die Allele sind seine Varianten. Genotyp und Phänotyp unterscheidet man, weil gleiche Allele nicht immer gleich aussehen.',
    'In einer Körperzelle liegen die Gene meist doppelt vor, je eines stammt von der Mutter und eines vom Vater. Wie sich ein Merkmal zeigt, hängt vom Zusammenspiel der Allele mit der Umwelt ab.',
  ),
  ge.classify(
    'erblich-umwelt',
    'Ist das Merkmal erblich angelegt oder durch die Umwelt verändert (Modifikation)? Ordne zu.',
    ['Erbliche Anlage (Genotyp)', 'Umweltbedingte Modifikation'],
    [
      ['Blutgruppe im AB0-System', 0],
      ['Anlage für Albinismus (Pigmentmangel)', 0],
      ['Rhesusfaktor', 0],
      ['Sonnenbräune im Sommer', 1],
      ['Muskelzuwachs durch Krafttraining', 1],
      ['Blütenfarbe einer Hortensie je nach Boden-pH-Wert', 1],
    ],
    'Blutgruppe, Albinismus-Anlage und Rhesusfaktor liegen in den Genen fest. Bräune, Muskelmasse und Hortensienfarbe ändern sich mit Licht, Training oder Boden.',
    'Der Genotyp legt fest, welche Merkmale ausgebildet werden können. Wie stark sie ausgeprägt sind, hängt oft von Ernährung, Licht, Temperatur und Training ab.',
  ),
  ge.mc(
    'zwillinge',
    'Eineiige Zwillinge wachsen in verschiedenen Familien auf. Als Erwachsene unterscheiden sie sich deutlich in der Körpermasse. Was erklärt das am besten?',
    'Gleicher Genotyp, aber unterschiedliche Umwelt beeinflusst den Phänotyp',
    [
      'Durch Mutationen in allen Körperzellen unterscheidet sich ihr Genotyp',
      'Eineiige Zwillinge besitzen nie dieselben Gene im Zellkern',
      'Die Körpermasse wird ausschließlich von der Mutter vererbt',
    ],
    'Eineiige Zwillinge gehen aus einer Zygote hervor und haben deshalb dieselben Gene. Unterschiede entstehen durch die Umwelt, also durch Modifikation.',
    'Eineiige Zwillinge entstehen aus einer befruchteten Eizelle, die sich früh teilt. Sie dienen in der Forschung als Vergleichspaar, um den Einfluss von Erbanlagen und Umwelt auf ein Merkmal abzuschätzen.',
  ),
  ge.sort(
    'groessen',
    'Ordne diese Strukturen nach ihrer Größe, die größte zuerst.',
    ['Zelle', 'Zellkern', 'Chromosom', 'Gen (DNA-Abschnitt)', 'Einzelnes Nukleotid'],
    'Die Zelle enthält den Zellkern, im Kern liegen Chromosomen. Ein Chromosom trägt viele Gene, und jedes Gen besteht aus sehr vielen Nukleotiden.',
    'Die Größe biologischer Strukturen reicht von der ganzen Zelle bis zu einzelnen Molekülbausteinen. Chromosomen sind unter dem Lichtmikroskop nur während der Zellteilung als Stäbchen sichtbar.',
  ),
  ge.curve(
    'modkurve',
    'Messwerte eines Merkmals streuen auch bei gleichem Genotyp. Die grafische Darstellung der Häufigkeiten nennt man Modifikationskurve.',
    {
      question:
        'Von 300 Samen einer reinen Bohnenlinie (alle mit gleichem Genotyp) wird die Länge gemessen. Zeichne die Häufigkeitsverteilung der Samenlängen. Der häufigste Wert liegt bei 15 mm (etwa 60 Samen), sehr kurze und sehr lange Samen sind selten.',
      xAxis: { min: 8, max: 22, step: 2, label: 'Länge der Samen in mm' },
      yAxis: { min: 0, max: 70, step: 10, label: 'Anzahl der Samen' },
      target: { type: 'samples', points: cdSamplesFromFunction(bohnen, 8, 22, 57) },
      tolerance: { abs: 10 },
      keyXs: [15],
      features: [
        { type: 'maximum', x: 15, tol: 1.5, value: 60, valueTol: 12 },
        { type: 'startsAt', y: 0, tol: 8 },
        { type: 'endsAt', y: 0, tol: 8 },
      ],
      solution: 'Eine glockenförmige Kurve mit dem Gipfel bei 15 mm (etwa 60 Samen); zu den Rändern fällt sie auf nahezu null ab.',
      explanation:
        'Die Samen einer reinen Linie haben denselben Genotyp, unterscheiden sich aber durch Umwelteinflüsse. Die meisten liegen nahe am Mittelwert, extreme Längen sind selten.',
    },
  ),
  ge.calc(
    'prozent',
    'In einer Messreihe liegen von 200 Bohnensamen einer reinen Linie 140 im mittleren Längenbereich. Wie viel Prozent der Samen sind das?',
    70,
    '%',
    '140 : 200 = 0,7 = 70 %',
    'Der Anteil ist die Zahl der Fälle geteilt durch die Gesamtzahl. 140 von 200 sind 0,7, also 70 Prozent.',
    'Bei Messreihen gibt man die Häufigkeit gern als Anteil in Prozent an. Der Anteil ist die Anzahl der Fälle geteilt durch die Gesamtzahl.',
  ),
  ge.multi(
    'modifikation',
    'Welche Aussagen über Modifikationen sind richtig? Wähle alle.',
    [
      'Sie betreffen den Phänotyp, nicht die Gene',
      'Sie werden nicht an die Nachkommen vererbt',
      'Sie bewegen sich innerhalb der Reaktionsnorm des Genotyps',
    ],
    ['Sie verändern die Basenfolge der DNA', 'Sie werden an alle Nachkommen weitergegeben', 'Sie treten nur bei Pflanzen auf'],
    'Eine Modifikation ändert nur die Ausprägung eines Merkmals, nicht die DNA. Deshalb erben die Nachkommen sie nicht.',
    'Umweltfaktoren wie Licht, Temperatur oder Nahrung wirken auf die Ausbildung von Merkmalen. Der Erbgang selbst bleibt dabei unverändert.',
  ),
  ge.cause(
    'umweltwirkung',
    'Welche Wirkung hat der Umweltfaktor auf das Merkmal? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Hortensie wächst auf saurem Boden', 'Blüten färben sich blau'],
      ['Himalaya-Kaninchen: Rückenfell gerupft, Stelle gekühlt', 'Nachwachsendes Fell ist dunkel'],
      ['Genetisch gleiche Löwenzahnpflanzen im Hochgebirge', 'Pflanzen bleiben deutlich kleiner als im Tal'],
    ],
    ['Die Basenfolge der DNA ändert sich dauerhaft'],
    'In allen drei Fällen bleibt der Genotyp gleich, nur die Umwelt verändert das Erscheinungsbild.',
    'Viele Merkmale hängen von Enzymen ab, deren Aktivität von Temperatur, pH-Wert oder Licht beeinflusst wird. Ein Genotyp kann deshalb je nach Umwelt verschiedene Phänotypen hervorbringen.',
  ),
  ge.text(
    'spielraum',
    'Wie nennt man den Spielraum, innerhalb dessen ein Genotyp je nach Umwelt verschiedene Merkmalsausprägungen zeigen kann?',
    ['Reaktionsnorm', 'die Reaktionsnorm'],
    'Reaktionsnorm',
    'Die Reaktionsnorm gibt an, wie weit sich ein Merkmal bei gleichem Genotyp verändern kann. Sie ist je Merkmal unterschiedlich groß.',
    'Der Spielraum, den ein Genotyp den Merkmalen lässt, ist für jedes Merkmal unterschiedlich weit. Die Blutgruppe ist umweltunabhängig festgelegt, die Körpergröße dagegen lässt Schwankungen zu.',
  ),
  ge.text(
    'mutation-begriff',
    'Wie nennt man eine zufällige, dauerhafte Veränderung des Erbguts?',
    ['Mutation', 'Mutationen', 'die Mutation'],
    'Mutation',
    'Eine Mutation verändert das Erbgut selbst und kann deshalb weitervererbt werden, wenn sie Keimzellen betrifft.',
    'Solche Veränderungen entstehen spontan bei der Verdopplung der DNA oder durch Einflüsse wie energiereiche Strahlung. Sie können den Phänotyp verändern, müssen es aber nicht.',
  ),
  ge.classify(
    'keimbahn',
    'Wird die Veränderung an Nachkommen vererbt? Ordne zu.',
    ['Wird vererbt', 'Wird nicht vererbt'],
    [
      ['Mutation in einer Spermienzelle, die eine Eizelle befruchtet', 0],
      ['Mutation in der befruchteten Eizelle (Zygote)', 0],
      ['Mutation in einer Hautzelle durch UV-Strahlung', 1],
      ['Mutation in einer Leberzelle', 1],
      ['Muskelaufbau durch Training', 1],
    ],
    'Nur Veränderungen in Keimzellen oder in der Zygote gelangen in die nächste Generation. Körperzellen sind davon ausgeschlossen.',
    'Keimzellen sind der einzige Weg, auf dem Erbinformation von einer Generation zur nächsten gelangt. Körperzellen teilen sich nur innerhalb des einen Lebewesens.',
  ),
  ge.multi(
    'phaenotyp-beispiele',
    'Welche Angaben beschreiben den Phänotyp eines Menschen? Wähle alle.',
    ['Blaue Augen', 'Blutgruppe B', 'Körpergröße 1,70 m'],
    ['Genotyp Aa', 'Basenfolge eines Gens', 'Zwei Allele für Albinismus'],
    'Beobachtbare oder messbare Merkmale gehören zum Phänotyp. Genotypangaben beschreiben dagegen die Allelausstattung.',
    'Als Phänotyp zählt alles, was an einem Lebewesen beobachtet oder gemessen werden kann, auch mit Laborverfahren. Merkmale können ganz oder teilweise von der Umwelt beeinflusst sein.',
  ),
  ge.mc(
    'mutation-oder-modifikation',
    'In einem Beet roter Pflanzen einer reinerbigen Sorte blüht eine Pflanze weiß. Ihre Samen liefern auch bei gleichem Boden und Licht nur weiß blühende Pflanzen. Wie ist das zu deuten?',
    'Mutation: Das Erbgut hat sich verändert',
    ['Modifikation: Der Boden hat die Farbe verändert', 'Modifikation, die an die Nachkommen weitergegeben wird', 'Eine Umweltwirkung, die nach einer Generation verschwindet'],
    'Weil die Nachkommen unter gleichen Bedingungen ebenfalls weiß blühen, muss sich das Erbgut geändert haben. Eine Modifikation würde nicht vererbt.',
    'Ob eine Veränderung erblich ist, erkennt man an den Nachkommen unter gleichen Umweltbedingungen. Ändert sich nur der Phänotyp, verschwindet die Veränderung wieder.',
  ),
  ge.classify(
    'genotyp-phaenotyp',
    'Gehört die Angabe zum Genotyp oder zum Phänotyp? Ordne zu.',
    ['Genotyp', 'Phänotyp'],
    [
      ['Gg', 0],
      ['gg', 0],
      ['GG', 0],
      ['Grüne Samen', 1],
      ['Körpergröße 1,80 m', 1],
      ['Blutgruppe 0', 1],
    ],
    'Buchstabenpaare beschreiben die Allele und damit den Genotyp. Grüne Samen, Körpergröße und Blutgruppe sind erkennbare Merkmale.',
    'Zwei Allele eines Gens werden mit Buchstaben notiert, dominante mit Großbuchstaben. Was man am Lebewesen sieht oder misst, ist eine andere Betrachtungsebene.',
  ),
  ge.text(
    'klon',
    'Wie nennt man Lebewesen mit identischem Erbgut, die durch ungeschlechtliche Vermehrung aus einem einzigen Individuum hervorgehen?',
    ['Klon', 'Klone', 'ein Klon'],
    'Klon',
    'Bei ungeschlechtlicher Vermehrung entstehen Nachkommen aus Körperzellen nur eines Elters. Ohne Mutation haben sie dasselbe Erbgut.',
    'Bei ungeschlechtlicher Vermehrung entsteht Nachwuchs aus Körperzellen eines einzigen Elters. Gartenpflanzen werden häufig so vermehrt, um Sorteneigenschaften sicher zu erhalten.',
  ),
  ge.classify(
    'reaktionsbreite',
    'Wird das Merkmal kaum oder stark von der Umwelt beeinflusst? Ordne zu.',
    ['Kaum von der Umwelt beeinflusst', 'Stark von der Umwelt beeinflusst'],
    [
      ['Blutgruppe', 0],
      ['Augenfarbe', 0],
      ['Rhesusfaktor', 0],
      ['Körpermasse', 1],
      ['Muskelumfang', 1],
      ['Hautbräune', 1],
    ],
    'Blutgruppe, Augenfarbe und Rhesusfaktor sind fest angelegt. Körpermasse, Muskelumfang und Bräune lassen sich durch Lebensweise und Sonne ändern.',
    'Die Reaktionsnorm ist von Merkmal zu Merkmal verschieden weit. Manche Merkmale sind nahezu umweltunabhängig, andere ändern sich im Laufe des Lebens.',
  ),
)

// ═══ Mendel-Regeln ═══════════════════════════════════════════════════════════

const me = bank('men', 'Wikipedia: Mendelsche Regeln', 'https://de.wikipedia.org/wiki/Mendelsche_Regeln')

const MENDEL = gen(
  me.punnett(
    'gg-schema~schema',
    'Beim Kreuzungsschema stehen die Keimzellen an den Achsen, die Genotypen der Nachkommen im Innenfeld. Dominante Allele werden mit Großbuchstaben geschrieben.',
    {
      question: 'Zwei heterozygote Erbsenpflanzen werden gekreuzt. Gelbe Samen (G) sind dominant über grüne (g). Erstelle das Kreuzungsschema.',
      parent1: 'Gg',
      parent2: 'Gg',
      parentLabels: ['Pflanze 1', 'Pflanze 2'],
      solution: 'Keimzellen G und g; Nachkommen GG, Gg, Gg, gg',
      explanation: 'Jede Pflanze bildet G- und g-Keimzellen. Die vier Kombinationen sind GG, Gg, Gg und gg, also im Verhältnis 1 : 2 : 1.',
    },
  ),
  me.ratio(
    'gg-schema~ratio',
    'Zwei heterozygote Erbsenpflanzen (Gg) werden gekreuzt, Gelb (G) ist dominant über Grün (g). In welchem Zahlenverhältnis treten gelbe und grüne Samen in der F2 auf? Gib gelb : grün an.',
    ['3 : 1', '3 zu 1', '3:1'],
    'GG und Gg ergeben gelbe Samen (3 von 4), nur gg grüne (1 von 4). Das Phänotypverhältnis ist 3 : 1.',
    'Das Zahlenverhältnis der Phänotypen ergibt sich aus den Genotypen im Kreuzungsschema. Mehrere Genotypen können denselben Phänotyp haben.',
  ),
  me.punnett(
    'dihybrid-gameten~gameten',
    'Bei der Keimzellbildung werden die Allelpaare unabhängig voneinander auf die Keimzellen verteilt. Jede Keimzelle enthält von jedem Gen nur ein Allel.',
    {
      question: 'Zwei Erbsenpflanzen sind heterozygot für Samenfarbe (Gg) und Samenform (Rr). Welche Keimzelltypen bilden sie?',
      parent1: 'GgRr',
      parent2: 'GgRr',
      mode: 'gametes',
      parentLabels: ['Pflanze 1', 'Pflanze 2'],
      solution: 'GR, Gr, gR, gr (je Pflanze)',
      explanation: 'Jede Keimzelle erhält ein Allel je Gen. Daraus ergeben sich vier verschiedene Typen: GR, Gr, gR und gr.',
    },
  ),
  me.punnett(
    'dihybrid-grid~dihybrid',
    'Bei zwei Merkmalen entstehen 4 x 4 = 16 Kombinationen. Sie sind gleich wahrscheinlich, wenn die Gene auf verschiedenen Chromosomen liegen.',
    {
      question: 'Ergänze das Kreuzungsschema zweier Erbsenpflanzen mit den Genotypen GgRr. Einige Felder sind vorgegeben.',
      parent1: 'GgRr',
      parent2: 'GgRr',
      mode: 'grid',
      givenCells: [0, 1, 4, 5, 10, 15, 2, 8],
      solution: 'Alle 16 Felder: GGRR, GGRr, GgRR, GgRr usw.',
      explanation: 'Jede Spalten-Keimzelle wird mit jeder Zeilen-Keimzelle kombiniert. Die 16 Felder zeigen alle möglichen Genotypen der F2.',
    },
  ),
  me.ratio(
    'dihybrid-grid~verhaeltnis',
    'Zwei Pflanzen GgRr werden gekreuzt (Gelb G und Rund R sind dominant). Gib das Verhältnis gelb-rund : gelb-kantig : grün-rund : grün-kantig an.',
    ['9 : 3 : 3 : 1', '9:3:3:1'],
    'Von 16 Feldern zeigen 9 beide dominanten Merkmale, je 3 eines der rezessiven und 1 beide rezessiven.',
    'Bei zwei unabhängigen Merkmalen überlagern sich zwei Aufspaltungen. Man erhält vier Phänotypen in einem festen Zahlenverhältnis.',
  ),
  me.punnett(
    'gg-uniform~uniform',
    'Reinerbige Individuen bilden nur eine Sorte Keimzellen. Die Nachkommen solcher Eltern sind in der ersten Generation (F1) untereinander gleich.',
    {
      question: 'Eine reinerbige gelbe Erbsenpflanze (GG) wird mit einer reinerbigen grünen (gg) gekreuzt. Erstelle das Kreuzungsschema der F1.',
      parent1: 'GG',
      parent2: 'gg',
      parentLabels: ['Pflanze 1', 'Pflanze 2'],
      solution: 'Keimzellen G und g; alle Nachkommen Gg',
      explanation: 'GG bildet nur G-Keimzellen, gg nur g-Keimzellen. Alle Nachkommen haben den Genotyp Gg.',
    },
  ),
  me.punnett(
    'testkreuzung~test',
    'Bei einer Testkreuzung (Rückkreuzung) wird ein Individuum mit dominantem Phänotyp mit einem rezessiv reinerbigen Partner gekreuzt. Aus den Nachkommen lässt sich der unbekannte Genotyp erschließen.',
    {
      question:
        'Eine gelbe Erbsenpflanze soll auf Reinerbigkeit geprüft werden. Sie wird mit einer grünen Pflanze (gg) gekreuzt. Erstelle das Kreuzungsschema unter der Annahme, die gelbe Pflanze sei heterozygot.',
      parent1: 'Gg',
      parent2: 'gg',
      parentLabels: ['Gelb (Gg)', 'Grün (gg)'],
      solution: 'Gg, Gg, gg, gg',
      explanation: 'Die heterozygote Pflanze bildet G und g, die grüne nur g. Es entstehen je zur Hälfte Gg (gelb) und gg (grün).',
    },
  ),
  me.mc(
    'testkreuzung~schluss',
    'Eine gelbe Erbsenpflanze wird mit einer grünen (gg) gekreuzt. Die zahlreichen Nachkommen sind alle gelb. Was folgt daraus?',
    'Die gelbe Pflanze ist sehr wahrscheinlich reinerbig',
    ['Die gelbe Pflanze ist sehr wahrscheinlich heterozygot', 'Das Allel für Gelb ist rezessiv gegenüber Grün', 'Die grüne Pflanze ist ebenfalls heterozygot'],
    'Wäre die gelbe Pflanze Gg, träten etwa zur Hälfte grüne Nachkommen auf. Bleiben sie aus, trägt sie kein g-Allel.',
    'Mit der Testkreuzung prüft man, ob ein dominantes Individuum reinerbig oder mischerbig ist. Entscheidend ist, ob rezessive Nachkommen auftreten.',
  ),
  me.punnett(
    'wunderblume~schema',
    'Bei einem intermediären Erbgang bildet ein heterozygotes Individuum ein Merkmal aus, das zwischen den Eltern liegt. Beide Allele werden mit Großbuchstaben notiert, weil keines dominiert.',
    {
      question: 'Bei der Wunderblume bilden rote (R) und weiße (W) Allele im Mischerbigen rosa Blüten. Zwei rosa Pflanzen werden gekreuzt. Erstelle das Kreuzungsschema.',
      parent1: 'RW',
      parent2: 'RW',
      parentLabels: ['Rosa 1', 'Rosa 2'],
      solution: 'Keimzellen R und W; Nachkommen RR, RW, RW, WW',
      explanation: 'RR blüht rot, RW rosa und WW weiß. Genotyp- und Phänotypverhältnis stimmen überein: 1 : 2 : 1.',
    },
  ),
  me.ratio(
    'wunderblume~ratio',
    'Zwei rosa Wunderblumen (RW) werden gekreuzt. Gib das Verhältnis rot : rosa : weiß der Nachkommen an.',
    ['1 : 2 : 1', '1:2:1'],
    'Die Nachkommen sind RR (rot), RW (rosa) und WW (weiß) im Verhältnis 1 : 2 : 1.',
    'Beim intermediären Erbgang lassen sich alle Genotypen am Phänotyp ablesen. Deshalb gibt es hier keine 3 : 1-Aufspaltung.',
  ),
  me.match(
    'regeln',
    'Ordne die Mendelschen Regeln ihrer Aussage zu. Eine Aussage passt zu keiner Regel.',
    ['Uniformitätsregel', 'Spaltungsregel', 'Unabhängigkeitsregel'],
    [
      'Kreuzt man zwei reinerbige Eltern, die sich in einem Merkmal unterscheiden, sind alle F1-Nachkommen gleich',
      'In der F2 treten die Merkmale der Eltern in einem festen Zahlenverhältnis wieder auf',
      'Gene für verschiedene Merkmale werden unabhängig voneinander neu kombiniert',
    ],
    'Ein Allel wird nur über die Mutter vererbt',
    'Die drei Regeln beschreiben Kreuzungen über mehrere Generationen. Man bezeichnet sie nach der Gesetzmäßigkeit, die sie beschreiben.',
    'Mendel entdeckte die Regeln durch Kreuzungsversuche mit Erbsen. Die Regeln gelten für Merkmale, die über Gene auf verschiedenen Chromosomen vererbt werden.',
  ),
  me.classify(
    'genotyp-zu-phaenotyp',
    'Gelbe Samen (G) sind dominant über grüne (g). Welchen Phänotyp hat der Genotyp? Ordne zu.',
    ['Gelbe Samen', 'Grüne Samen'],
    [
      ['GG', 0],
      ['Gg', 0],
      ['Reinerbig gelb', 0],
      ['gg', 1],
      ['Reinerbig grün', 1],
      ['Mischerbig', 0],
    ],
    'Ein dominantes Allel setzt sich im Phänotyp durch. Grün erscheint nur, wenn beide Allele rezessiv sind.',
    'Dominant-rezessiv bedeutet, dass ein Allel das andere im Phänotyp überdeckt. Reinerbige haben zwei gleiche, mischerbige zwei verschiedene Allele.',
  ),
  me.calc(
    'erwartung-gruen',
    'Aus der Kreuzung Gg x Gg gehen in dieser Aufgabe 480 Erbsen hervor (Gelb dominant). Wie viele grüne Erbsen sind zu erwarten?',
    120,
    'Stück',
    '1/4 von 480 = 120',
    'Nur der Genotyp gg ergibt grüne Samen, das ist ein Viertel der Nachkommen. Ein Viertel von 480 sind 120.',
    'Aus dem Kreuzungsschema lässt sich der Anteil jedes Phänotyps als Wahrscheinlichkeit ablesen. Bei vielen Nachkommen nähern sich die Anteile diesen Werten.',
  ),
  me.calc(
    'erwartung-dihybrid',
    'Zwei Pflanzen GgRr werden gekreuzt (Gelb und Rund dominant). In dieser Aufgabe entstehen 1600 Nachkommen. Wie viele sind gelb und kantig (G_rr) zu erwarten?',
    300,
    'Stück',
    '3/16 von 1600 = 300',
    'Im 4 x 4-Schema sind 3 von 16 Feldern gelb und kantig. 3/16 von 1600 sind 300.',
    'Bei der Dihybridkreuzung liegen 16 gleich wahrscheinliche Kombinationen vor. Man zählt die Felder der gesuchten Merkmalskombination.',
  ),
  me.multi(
    'wuerdigung',
    'Welche Aussagen über Gregor Mendel sind richtig? Wähle alle.',
    [
      'Er führte Kreuzungsversuche mit Gartenerbsen durch',
      'Er wertete die Nachkommen zahlenmäßig aus',
      'Seine Arbeiten wurden erst um 1900 wiederentdeckt',
    ],
    ['Er kannte bereits die DNA und die Chromosomen', 'Er erforschte vor allem Taufliegen', 'Er veröffentlichte 1953 das Doppelhelix-Modell'],
    'Mendel arbeitete im Kloster in Brünn und zählte seine Kreuzungsergebnisse. Seine Regeln wurden erst nach seinem Tod anerkannt.',
    'Mendel lebte im 19. Jahrhundert und war Mönch im Augustinerkloster in Brünn. Er stellte seine Ergebnisse in den 1860er-Jahren vor, ohne dass sie zunächst beachtet wurden.',
  ),
  me.sort(
    'versuchsablauf',
    'Bringe Mendels Vorgehen bei einem Kreuzungsversuch in die richtige Reihenfolge.',
    [
      'Reinerbige Elternpflanzen mit unterschiedlichem Merkmal auswählen',
      'Die Elternpflanzen von Hand bestäuben (kreuzen)',
      'Die Nachkommen der F1 beobachten',
      'Die F1-Pflanzen untereinander kreuzen',
      'Die F2-Nachkommen auszählen und das Zahlenverhältnis bestimmen',
    ],
    'Zuerst brauchte Mendel reine Linien, dann kreuzte er sie. Erst die zweite Generation zeigte das Zahlenverhältnis der Merkmale.',
    'Ein Kreuzungsversuch läuft über mehrere Generationen. Die Elterngeneration wird mit P, ihre Nachkommen mit F1 und F2 bezeichnet.',
  ),
  me.cause(
    'kreuzung-ergebnis',
    'Welches Ergebnis ist bei der Kreuzung zu erwarten? Ordne zu. Ein Ergebnis bleibt übrig.',
    [
      ['AA x aa', 'Alle Nachkommen Aa'],
      ['Aa x Aa', 'Phänotypen im Verhältnis 3 : 1'],
      ['Aa x aa', 'Phänotypen im Verhältnis 1 : 1'],
      ['AA x Aa', 'Alle zeigen den dominanten Phänotyp'],
    ],
    ['Phänotypen im Verhältnis 9 : 3 : 3 : 1'],
    'Aus dem Kreuzungsschema lassen sich die Anteile der Genotypen und Phänotypen ablesen. Das 9 : 3 : 3 : 1-Verhältnis gehört zu zwei Merkmalen.',
    'Bei dominant-rezessivem Erbgang bestimmen die Genotypen der Eltern, welche Nachkommen möglich sind. Der Phänotyp verrät nicht immer den Genotyp.',
  ),
  me.text(
    'f1',
    'Wie lautet das Kurzzeichen für die erste Tochtergeneration einer Kreuzung?',
    ['F1', 'F 1', 'F₁'],
    'F1',
    'Das F steht für das lateinische Wort Filia (Tochter). Die Ziffer zählt die Generationen nach den Eltern.',
    'Die Elterngeneration wird mit P bezeichnet. Die Nachkommengenerationen werden fortlaufend nummeriert.',
  ),
  me.mc(
    'unabhaengig-bedingung',
    'Unter welcher Voraussetzung gilt die Unabhängigkeitsregel?',
    'Die Gene liegen auf verschiedenen Chromosomen',
    ['Die Gene liegen dicht nebeneinander auf demselben Chromosom', 'Beide Gene werden intermediär vererbt', 'Die Eltern sind nur für ein Merkmal mischerbig'],
    'Gene auf verschiedenen Chromosomen werden bei der Meiose unabhängig verteilt. Dicht benachbarte Gene bleiben meist zusammen.',
    'Die Verteilung der Chromosomen auf die Keimzellen erfolgt zufällig. Dadurch entstehen neue Kombinationen von Merkmalen.',
  ),
)

// ═══ DNA, Gene, Chromosomen ══════════════════════════════════════════════════

const dn = bank('dna', 'Wikipedia: Desoxyribonukleinsäure', 'https://de.wikipedia.org/wiki/Desoxyribonukleins%C3%A4ure')

const DNA = gen(
  dn.img(
    'mitose-bild-ipa',
    'Beschrifte drei Stadien der Mitose. Die Nummern zeigen die Reihenfolge.',
    MITOSIS_PHASES_ASSET,
    ['interphase', 'prometaphase', 'anaphase'],
    ['Replikation', 'Befruchtung'],
    'Vor der Teilung liegt die DNA aufgelockert im Zellkern. Bei der Prometaphase löst sich die Kernhülle auf, bei der Anaphase werden die Schwesterchromatiden getrennt.',
    'Bei der Mitose wird das Erbgut einer Zelle gleichmäßig auf zwei Tochterzellen verteilt. Die Stadien werden nach dem Verhalten der Chromosomen und der Kernhülle unterschieden.',
  ),
  dn.img(
    'mitose-bild-imt',
    'Beschrifte drei Stadien der Mitose. Die Nummern zeigen die Reihenfolge.',
    MITOSIS_PHASES_ASSET,
    ['interphase', 'metaphase', 'telophase'],
    ['Befruchtung', 'Reduktionsteilung'],
    'Die Zelle beginnt als Zelle mit einem Kern, deren Chromosomen noch nicht sichtbar sind. In der Mitte der Teilung liegen die Chromosomen in einer Ebene, am Ende entstehen zwei Kerne.',
    'Die Kernteilung verläuft in vier Phasen, auf die die Teilung des Zellplasmas folgt. Dabei verändert sich die Gestalt der Chromosomen.',
  ),
  dn.img(
    'mitose-bild-drei',
    'Beschrifte drei Stadien der Mitose. Die nummerierten Zellen zeigen den zeitlichen Ablauf von links nach rechts.',
    MITOSIS_PHASES_ASSET,
    ['prophase', 'metaphase', 'telophase'],
    ['Replikation', 'Befruchtung'],
    'In der Prophase sind Chromosomen sichtbar, in der Metaphase liegen sie in einer Ebene, in der Telophase entstehen zwei Zellkerne.',
    'Während der Mitose verändert sich die Lage der Chromosomen in der Zelle erkennbar. An ihr lässt sich das Stadium bestimmen.',
  ),
  dn.seq(
    'gegenstrang',
    'Die Basen A und T sowie G und C passen zueinander und halten die Stränge zusammen. Diese Regel macht es möglich, aus einem Strang den anderen abzuleiten.',
    {
      question: 'Ergänze den Gegenstrang zu diesem DNA-Einzelstrang.',
      sequence: 'ATGCGTACCTAG',
      solution: 'TACGCATGGATC',
      explanation: 'Adenin paart mit Thymin, Guanin mit Cytosin. Der Gegenstrang lautet TACGCATGGATC.',
    },
  ),
  dn.seq(
    'gegenstrang-5-3',
    'Die beiden Stränge der DNA verlaufen entgegengesetzt. Ein Strang wird von 5′ nach 3′ gelesen, der andere von 3′ nach 5′.',
    {
      question: "Schreibe den komplementären Gegenstrang des Strangs 5'-ATGCCGTTA-3' in seiner eigenen Leserichtung (5' nach 3').",
      sequence: 'ATGCCGTTA',
      orientation: 'reversed',
      solution: "5'-TAACGGCAT-3'",
      explanation: "Der Gegenstrang ist komplementär und läuft antiparallel. Von 5' nach 3' gelesen lautet er TAACGGCAT.",
    },
  ),
  dn.calc(
    'chromatiden',
    'Eine menschliche Körperzelle hat in der G1-Phase 46 Chromosomen. Wie viele Chromatiden enthält sie nach der DNA-Verdopplung kurz vor der Mitose?',
    92,
    'Chromatiden',
    '46 · 2 = 92',
    'Nach der Replikation besteht jedes der 46 Chromosomen aus zwei Chromatiden. Das sind 92 Chromatiden.',
    'Vor der Zellteilung wird die DNA verdoppelt. Danach besteht jedes Chromosom aus zwei identischen Teilen, die am Zentromer zusammenhängen.',
  ),
  dn.calc(
    'chargaff-prozent',
    'Ein DNA-Doppelstrang enthält 30 % Adenin. Wie viel Prozent Cytosin enthält er?',
    20,
    '%',
    'A = T = 30 %, G + C = 40 %, C = 20 %',
    'Adenin und Thymin sind gleich häufig, zusammen 60 %. Die restlichen 40 % verteilen sich gleich auf Guanin und Cytosin: 20 % Cytosin.',
    'In der Doppelhelix paaren sich stets bestimmte Basen. Deshalb sind die Anteile gepaarter Basen gleich groß.',
  ),
  dn.calc(
    'basenzahl',
    'Ein DNA-Abschnitt besteht in dieser Aufgabe aus 100 Basenpaaren. Er enthält insgesamt 28 Adenin-Basen. Wie viele Cytosin-Basen enthält er?',
    72,
    'Basen',
    '200 Basen; A = T = 28 (56); G + C = 144; C = 72',
    '100 Paare sind 200 Basen. 28 Adenin und 28 Thymin ergeben 56. Die übrigen 144 teilen sich Guanin und Cytosin zu gleichen Teilen, also 72 Cytosin.',
    'Jede Base eines Paares hat ihr festes Gegenüber. Aus einer Basenzahl lassen sich deshalb weitere ableiten.',
  ),
  dn.classify(
    'dna-rna',
    'Kommt der Baustein oder das Merkmal in der DNA, in der RNA oder in beiden vor? Ordne zu.',
    ['Nur DNA', 'Nur RNA', 'DNA und RNA'],
    [
      ['Thymin', 0],
      ['Desoxyribose', 0],
      ['Uracil', 1],
      ['Ribose', 1],
      ['Adenin', 2],
      ['Phosphatreste', 2],
    ],
    'Thymin und Desoxyribose sind typisch für die DNA, Uracil und Ribose für die RNA. Adenin und Phosphatreste kommen in beiden vor.',
    'DNA und RNA sind Nukleinsäuren aus Nukleotiden, die sich im Zucker und in einer Base unterscheiden. Nur eine der Basen wird ersetzt.',
  ),
  dn.match(
    'chromosom-begriffe',
    'Ordne die Begriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Chromatid', 'Zentromer', 'Homologe Chromosomen', 'Chromosomensatz'],
    [
      'Eine der beiden identischen Hälften eines verdoppelten Chromosoms',
      'Einschnürung, an der die Chromatiden zusammenhängen',
      'Chromosomenpaar aus je einem mütterlichen und einem väterlichen Chromosom',
      'Alle Chromosomen einer Zelle',
    ],
    'Ringförmiges DNA-Molekül im Zellplasma von Bakterien',
    'Ein Chromosom ist in der Zellteilung ein kompaktes Gebilde aus DNA und Proteinen. Körperzellen enthalten von jedem Chromosom zwei Exemplare.',
    'Chromosomen lassen sich im Lichtmikroskop erst während der Kernteilung gut erkennen. In einer Körperzelle des Menschen sind sie paarweise vorhanden.',
  ),
  dn.mc(
    'autosomen',
    'Wie viele Autosomen enthält eine Körperzelle eines Menschen?',
    '44',
    ['46', '23', '22'],
    'Von den 46 Chromosomen sind zwei Geschlechtschromosomen (Gonosomen). Die übrigen 44 sind Autosomen.',
    'Der Mensch besitzt 23 Chromosomenpaare. Ein Paar bestimmt das Geschlecht, die anderen nicht.',
  ),
  dn.multi(
    'nukleotid',
    'Aus welchen Bestandteilen besteht ein DNA-Nukleotid? Wähle alle.',
    ['Phosphatrest', 'Zucker Desoxyribose', 'Organische Base'],
    ['Aminosäure', 'Fettsäure', 'Glycerin'],
    'Ein Nukleotid besteht aus Phosphat, Zucker und einer der vier Basen. Aminosäuren, Fettsäuren und Glycerin gehören zu anderen Stoffklassen.',
    'DNA ist ein Kettenmolekül, dessen Glieder Nukleotide heißen. Der Zucker-Phosphat-Teil bildet das Rückgrat, die Basen tragen die Information.',
  ),
  dn.match(
    'chromosomenzahlen',
    'Ordne jedem Lebewesen die Anzahl der Chromosomen in einer Körperzelle zu. Eine Zahl bleibt übrig.',
    ['Mensch', 'Taufliege', 'Gartenerbse', 'Hausmaus'],
    ['46', '8', '14', '40'],
    '78',
    'Die Chromosomenzahl ist für jede Art typisch. Sie sagt nichts über die Entwicklungshöhe oder Komplexität aus.',
    'Jede Art hat eine bestimmte Chromosomenzahl, die in allen Körperzellen gleich ist. Die Zahlen sind unabhängig von der Körpergröße.',
  ),
  dn.mc(
    'haploid',
    'Wie viele Chromosomen enthält eine menschliche Eizelle?',
    '23',
    ['46', '44', '92'],
    'Keimzellen haben nur den halben Chromosomensatz, beim Menschen 23 Chromosomen.',
    'Bei der Befruchtung verschmelzen zwei Keimzellen. Das Ergebnis muss wieder die für die Art typische Chromosomenzahl haben.',
  ),
  dn.sort(
    'mitose-reihenfolge',
    'Bringe die Stadien der Kernteilung (Mitose) in die richtige Reihenfolge.',
    ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
    'In der Prophase werden die Chromosomen sichtbar und in der Metaphase ordnen sie sich in der Mitte an. In der Anaphase werden sie getrennt, in der Telophase bilden sich zwei Kerne.',
    'Die Mitose gliedert sich in Abschnitte, die nacheinander ablaufen. Vor der Mitose wird in der Interphase die DNA verdoppelt.',
  ),
  dn.text(
    'doppelhelix',
    'Welche räumliche Form hat das DNA-Molekül? Nenne den Fachbegriff.',
    ['Doppelhelix', 'die Doppelhelix', 'Helix'],
    'Doppelhelix',
    'Zwei Stränge winden sich schraubig umeinander. Die Basen liegen innen und halten die Stränge zusammen.',
    'Das Modell der räumlichen Struktur wurde 1953 vorgestellt. Es erklärt, wie die Erbinformation kopiert werden kann.',
  ),
)

// ═══ Mutation, Mitose, Meiose ════════════════════════════════════════════════

const mu = bank('mut', 'Wikipedia: Mutation', 'https://de.wikipedia.org/wiki/Mutation')

const MUTATION_MEIOSE = gen(
  mu.seq(
    'stumm',
    'Der genetische Code ist redundant: Mehrere Codons können für dieselbe Aminosäure stehen. Deshalb hat nicht jede Veränderung einer Base Folgen für das Protein.',
    {
      question: 'Vergleiche die ursprüngliche mRNA mit der veränderten. Bestimme Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGGCUGAAUUC',
      mutation: { kind: 'substitution', position: 5, to: 'C' },
      ask: ['type', 'effect'],
      solution: 'Substitution an Base 6, stumm (GCU und GCC codieren beide Ala)',
      explanation: 'Die dritte Base des Codons wurde ausgetauscht, die Aminosäure bleibt gleich. Man nennt das eine stumme Mutation.',
    },
  ),
  mu.seq(
    'missense',
    'Ersetzt eine Punktmutation ein Codon durch ein Codon für eine andere Aminosäure, verändert sich ein Baustein des Proteins. Ob das Protein dann noch funktioniert, hängt vom Ort der Veränderung ab.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Tippe die veränderte Base an und bestimme die Folge für das Protein.',
      mode: 'mutate',
      sequence: 'AUGUACGGAAAG',
      mutation: { kind: 'substitution', position: 7, to: 'A' },
      ask: ['position', 'effect'],
      solution: 'Substitution an Base 8, Missense (Gly wird zu Glu)',
      explanation: 'Aus GGA wird GAA. Dadurch wird Glycin durch Glutaminsäure ersetzt, das Protein ist an einer Stelle verändert.',
    },
  ),
  mu.seq(
    'nonsense',
    'Der Vergleich der Codons vor und nach der Mutation zeigt, ob sich die Bedeutung des betroffenen Tripletts geändert hat. Verändert sich ein Codon so, dass es nicht mehr eine Aminosäure bestimmt, hat das schwere Folgen für das Protein.',
    {
      question: 'Vergleiche Original und mutierte mRNA. Bestimme die veränderte Base, die Art der Mutation und die Folge für das Protein.',
      mode: 'mutate',
      sequence: 'AUGCAGUGGAAA',
      mutation: { kind: 'substitution', position: 7, to: 'A' },
      solution: 'Substitution an Base 8, Nonsense (UGG wird zum Stoppcodon UAG)',
      explanation: 'Aus dem Codon UGG für Tryptophan wird UAG. Das ist ein Stoppcodon, das Protein wird zu kurz.',
    },
  ),
  mu.seq(
    'deletion-raster',
    'Fällt eine einzelne Base weg oder kommt eine hinzu, verschieben sich alle folgenden Basentripletts. Der Ablesevorgang wird dann ab der Stelle unlesbar anders.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Tippe die Stelle an und bestimme Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGGCUGAAUUCAAG',
      mutation: { kind: 'deletion', position: 4, count: 1 },
      solution: 'Deletion von 1 Base (Base 5), Leserasterverschiebung',
      explanation: 'Mit dem fehlenden C verschieben sich alle folgenden Tripletts um eine Base. Ab dieser Stelle entstehen andere Aminosäuren.',
    },
  ),
  mu.seq(
    'insertion-raster',
    'Fällt eine einzelne Base weg oder kommt eine hinzu, verschieben sich alle folgenden Basentripletts. Das Protein verändert sich dadurch meist ab der Stelle vollständig.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Bestimme die Art der Mutation und die Folge.',
      mode: 'mutate',
      sequence: 'AUGGCUGAAUUC',
      mutation: { kind: 'insertion', position: 6, bases: 'A' },
      ask: ['type', 'effect'],
      solution: 'Insertion von 1 Base, Leserasterverschiebung',
      explanation: 'Das eingefügte A verschiebt das Leseraster. Alle Codons danach werden anders gelesen.',
    },
  ),
  mu.seq(
    'deletion-triplett',
    'Die Ribosomen lesen die mRNA in Dreierschritten. Entscheidend ist, ob die Zahl der fehlenden Basen durch drei teilbar ist.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Bestimme Stelle, Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGGCUGAAUUCAAG',
      mutation: { kind: 'deletion', position: 3, count: 3 },
      solution: 'Deletion von 3 Basen (Base 4 bis 6), Raster bleibt erhalten; Ala fehlt im Protein',
      explanation: 'Das ganze Codon GCU fehlt. Die übrigen Codons werden wie zuvor gelesen, nur eine Aminosäure geht verloren.',
    },
  ),
  mu.classify(
    'mutationstypen',
    'Welche Mutationsart liegt vor? Ordne zu.',
    ['Genmutation', 'Chromosomenmutation', 'Genommutation'],
    [
      ['Austausch einer Base in einem Gen', 0],
      ['Einschub einer Base in ein Gen', 0],
      ['Verlust eines Stücks eines Chromosoms', 1],
      ['Verdopplung eines Chromosomenabschnitts', 1],
      ['Ein Chromosom liegt dreifach statt zweifach vor', 2],
      ['Ein ganzes Chromosom fehlt', 2],
    ],
    'Genmutationen betreffen einzelne Basen, Chromosomenmutationen Abschnitte von Chromosomen und Genommutationen die Zahl der Chromosomen.',
    'Mutationen werden nach der Größe der betroffenen Einheit eingeteilt. Sie reichen von einer einzelnen Base bis zu ganzen Chromosomensätzen.',
  ),
  mu.classify(
    'mutagene',
    'Wirkt das Mutagen physikalisch oder chemisch? Ordne zu.',
    ['Physikalisches Mutagen', 'Chemisches Mutagen'],
    [
      ['UV-Strahlung', 0],
      ['Röntgenstrahlung', 0],
      ['Radioaktive Strahlung', 0],
      ['Benzpyren im Tabakrauch', 1],
      ['Aflatoxin des Schimmelpilzes', 1],
      ['Colchicin (Gift der Herbstzeitlosen)', 1],
    ],
    'Strahlung wirkt physikalisch, Stoffe wie Benzpyren, Aflatoxin und Colchicin wirken chemisch auf die Erbsubstanz.',
    'Mutagene erhöhen die Mutationsrate. Manche schädigen die DNA direkt, andere stören die Verteilung der Chromosomen.',
  ),
  mu.mc(
    'spontan',
    'Wie entstehen die meisten spontanen Mutationen?',
    'Durch zufällige Kopierfehler bei der DNA-Verdopplung',
    ['Durch den Willen des Organismus, sich anzupassen', 'Nur durch Röntgenstrahlen und UV-Licht', 'Durch Veränderung der Zellwand und Zellmembran'],
    'Auch ohne äußere Einflüsse treten bei der Replikation selten Fehler auf. Nicht alle werden von Reparaturenzymen behoben.',
    'Mutationen sind zufällig und nicht gerichtet. Sie entstehen nicht, weil sie dem Organismus nützen würden.',
  ),
  mu.cause(
    'folgen',
    'Welche Folge hat die Mutation? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Mutation in einer Körperzelle der Haut', 'Nur der Zellklon ist betroffen, keine Vererbung'],
      ['Mutation in einer Keimzelle', 'Kann an Nachkommen weitergegeben werden'],
      ['Stumme Mutation', 'Protein und Phänotyp bleiben unverändert'],
    ],
    ['Der Organismus stirbt immer sofort'],
    'Ob eine Mutation weitergegeben wird, hängt von der betroffenen Zelle ab. Ob sie auffällt, hängt vom Protein ab.',
    'Mutationen haben sehr unterschiedliche Folgen. Sie können schädlich, ohne Wirkung oder in seltenen Fällen vorteilhaft sein.',
  ),
  mu.classify(
    'mitose-meiose',
    'Gehört die Aussage zur Mitose oder zur Meiose? Ordne zu.',
    ['Mitose', 'Meiose'],
    [
      ['Es entstehen zwei Tochterzellen', 0],
      ['Die Tochterzellen sind genetisch identisch', 0],
      ['Dient dem Wachstum und der Erneuerung von Körperzellen', 0],
      ['Es entstehen vier Zellen mit halbem Chromosomensatz', 1],
      ['Es kommt zum Crossing-over', 1],
      ['Dient der Bildung von Keimzellen', 1],
    ],
    'Die Mitose erhält den Chromosomensatz, die Meiose halbiert ihn und mischt die Erbanlagen neu.',
    'Beide Teilungsformen laufen im Zellkern ab, erfüllen aber verschiedene Aufgaben. Eine von beiden ist an die Fortpflanzung gebunden.',
  ),
  mu.sort(
    'meiose-ablauf',
    'Bringe die Vorgänge der Meiose in die richtige Reihenfolge.',
    [
      'Homologe Chromosomen paaren sich, Crossing-over',
      'Homologe Chromosomen werden voneinander getrennt',
      'Zwei Zellen mit je einem Chromosom jedes Paares entstehen',
      'Die Chromatiden werden getrennt',
      'Vier Zellen mit halbem Chromosomensatz liegen vor',
    ],
    'In der ersten Reifeteilung trennen sich die homologen Chromosomen, in der zweiten die Chromatiden. Am Ende stehen vier haploide Zellen.',
    'Die Meiose besteht aus zwei Teilungen, aber nur einer Verdopplung der DNA. Deshalb sinkt die Chromosomenzahl.',
  ),
  mu.calc(
    'kombinationen',
    'Eine Art hat in dieser Aufgabe 4 Chromosomenpaare (2n = 8). Wie viele verschiedene Keimzellen entstehen allein durch zufällige Verteilung der Chromosomen (ohne Crossing-over)?',
    16,
    'Keimzelltypen',
    '2^4 = 16',
    'Jedes der 4 Chromosomenpaare kann sich auf zwei Arten verteilen. Das ergibt 2 · 2 · 2 · 2 = 16 Kombinationen.',
    'Bei der Meiose werden mütterliche und väterliche Chromosomen zufällig auf die Keimzellen verteilt. Mit jedem weiteren Paar verdoppelt sich die Zahl der Möglichkeiten.',
  ),
  mu.calc(
    'spermien',
    'Aus einer Spermienmutterzelle entstehen durch Meiose Spermien. In einem Hoden werden in dieser Aufgabe 25 solcher Zellen geteilt. Wie viele Spermien entstehen?',
    100,
    'Spermien',
    '25 · 4 = 100',
    'Aus einer Zelle gehen durch zwei Teilungen vier Spermien hervor. 25 Zellen ergeben 100.',
    'Die Meiose verläuft in zwei aufeinanderfolgenden Teilungen. Bei der Bildung von Eizellen entstehen dagegen Polkörperchen.',
  ),
  mu.multi(
    'aussagen',
    'Welche Aussagen über Mutationen sind richtig? Wähle alle.',
    ['Mutationen treten zufällig auf', 'Mutationen sind Ausgangsmaterial der Evolution', 'Eine Mutation kann zum Ausfall eines Enzyms führen'],
    ['Mutationen sind immer schädlich', 'Organismen können Mutationen gezielt auslösen, wenn sie sie brauchen', 'Jede Mutation verändert den Phänotyp'],
    'Mutationen sind ungerichtet und haben sehr unterschiedliche Folgen. Manche sind schädlich, viele ohne Wirkung, wenige nützlich.',
    'Mutationen sind die Quelle neuer Allele. Ob sie sich ausbreiten, hängt von ihrer Wirkung und von der Umwelt ab.',
  ),
  mu.calc(
    'keimzelltypen3',
    'Ein Individuum ist für drei Merkmale mischerbig (AaBbCc), die Gene liegen auf verschiedenen Chromosomen. Wie viele verschiedene Keimzelltypen kann es bilden?',
    8,
    'Typen',
    '2 · 2 · 2 = 8',
    'Für jedes Gen gibt es zwei Möglichkeiten. Bei drei unabhängigen Genen ergeben sich 2 · 2 · 2 = 8 Keimzelltypen.',
    'Die Zahl der Keimzelltypen wächst mit jedem heterozygoten Gen auf das Doppelte. Das erklärt die große genetische Vielfalt.',
  ),
  mu.cloze(
    'meiose-halbierung',
    'Ergänze den Satz zur Meiose.',
    'Bei der Meiose wird der Chromosomensatz von ___ auf ___ halbiert.',
    [['diploid', '2n'], ['haploid', 'n']],
    'Körperzellen sind diploid, Keimzellen haploid. Bei der Befruchtung entsteht wieder ein diploider Satz.',
    'Der Chromosomensatz einer Körperzelle liegt doppelt vor, der einer Keimzelle einfach. Diese Halbierung ist Voraussetzung für die geschlechtliche Fortpflanzung.',
  ),
)

// ═══ Humangenetik und Ethik ══════════════════════════════════════════════════

const hu = bank('hum', 'Wikipedia: Humangenetik', 'https://de.wikipedia.org/wiki/Humangenetik')

const HUMANGENETIK = gen(
  hu.pedigree(
    'stammbaum-ar',
    'Aus einem Stammbaum liest man den Erbgang ab, indem man prüft, in welchen Familien und bei welchem Geschlecht das Merkmal auftritt. Besonders aufschlussreich sind Eltern, die das Merkmal nicht zeigen, und Töchter von Vätern ohne das Merkmal.',
    {
      question: 'Die Abbildung zeigt eine Familie mit Albinismus. Bestimme den Erbgang, markiere die entscheidenden Personen und gib die Genotypen an.',
      persons: [
        { id: 'I-1', sex: 'm', affected: false },
        { id: 'I-2', sex: 'f', affected: false },
        { id: 'II-1', sex: 'f', affected: true, father: 'I-1', mother: 'I-2' },
        { id: 'II-2', sex: 'm', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'II-3', sex: 'f', affected: false },
        { id: 'III-1', sex: 'm', affected: false, father: 'II-2', mother: 'II-3' },
        { id: 'III-2', sex: 'f', affected: true, father: 'II-2', mother: 'II-3' },
      ],
      inheritance: 'ar',
      ask: ['mode', 'genotypes'],
      askPersons: ['I-1', 'III-1'],
      reason: true,
      trait: 'Albinismus',
      solution: 'autosomal-rezessiv; I-1: Aa; III-1: AA oder Aa',
      explanation:
        'Die gesunden Eltern I-1 und I-2 haben eine betroffene Tochter: Das Merkmal ist rezessiv und liegt nicht auf dem X-Chromosom. I-1 muss ein a-Allel tragen. III-1 ist gesund, kann aber AA oder Aa sein.',
    },
  ),
  hu.pedigree(
    'stammbaum-ad',
    'Entscheidend ist, ob das Merkmal Generationen überspringt oder in jeder Generation vorkommt. Auch die Frage, bei wem die Eltern das Merkmal zeigen, grenzt die Möglichkeiten ein.',
    {
      question: 'Die Abbildung zeigt eine Familie mit Sechsfingrigkeit (Polydaktylie). I-2 ist reinerbig gesund. Bestimme den Erbgang, markiere die entscheidenden Personen und gib die Genotypen an.',
      persons: [
        { id: 'I-1', sex: 'm', affected: true },
        { id: 'I-2', sex: 'f', affected: false, homozygous: true },
        { id: 'II-1', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'II-2', sex: 'm', affected: true, father: 'I-1', mother: 'I-2' },
        { id: 'II-3', sex: 'f', affected: false, homozygous: true },
        { id: 'III-1', sex: 'm', affected: true, father: 'II-2', mother: 'II-3' },
        { id: 'III-2', sex: 'f', affected: false, father: 'II-2', mother: 'II-3' },
      ],
      inheritance: 'ad',
      ask: ['mode', 'genotypes'],
      askPersons: ['II-1', 'II-2'],
      reason: true,
      trait: 'Polydaktylie',
      solution: 'autosomal-dominant; II-1: aa; II-2: Aa',
      explanation:
        'Ein betroffener Sohn eines betroffenen Vaters, obwohl die Mutter reinerbig gesund ist: X-gebunden und rezessiv scheiden aus, es bleibt autosomal-dominant. II-2 hat ein A- und ein a-Allel, die gesunde II-1 zwei a-Allele.',
    },
  ),
  hu.pedigree(
    'stammbaum-xr',
    'Bei X-chromosomal-rezessiver Vererbung sind Männer häufiger betroffen, weil sie nur ein X-Chromosom haben. Frauen mit einem verdeckten Allel sind Überträgerinnen.',
    {
      question: 'Rot-Grün-Schwäche wird X-chromosomal-rezessiv vererbt. In der Familie ist der Vater I-1 reinerbig gesund. Welche Genotypen sind für I-2 und III-2 möglich?',
      persons: [
        { id: 'I-1', sex: 'm', affected: false, homozygous: true },
        { id: 'I-2', sex: 'f', affected: false },
        { id: 'II-1', sex: 'm', affected: true, father: 'I-1', mother: 'I-2' },
        { id: 'II-2', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'II-3', sex: 'm', affected: false, homozygous: true },
        { id: 'III-1', sex: 'm', affected: true, father: 'II-3', mother: 'II-2' },
        { id: 'III-2', sex: 'f', affected: false, father: 'II-3', mother: 'II-2' },
      ],
      inheritance: 'xr',
      ask: ['genotypes'],
      askPersons: ['I-2', 'III-2'],
      trait: 'Rot-Grün-Schwäche',
      solution: 'I-2: XAXa; III-2: XAXA oder XAXa',
      explanation:
        'Der betroffene Sohn II-1 hat sein Xa von der Mutter I-2, sie ist Überträgerin. III-2 erhält von ihrem gesunden Vater XA und von der Überträgerin II-2 entweder XA oder Xa.',
    },
  ),
  hu.calc(
    'risiko-viertel',
    'Ein gesundes Paar bekommt ein Kind mit Albinismus (autosomal-rezessiv). Wie groß ist die Wahrscheinlichkeit, dass das nächste Kind ebenfalls Albinismus hat?',
    25,
    '%',
    '1/4 = 25 %',
    'Beide Eltern sind Aa. Von vier gleich wahrscheinlichen Kombinationen ergibt nur aa ein betroffenes Kind, das sind 25 %.',
    'Jede Befruchtung ist ein neuer Zufallsprozess. Das Ergebnis früherer Kinder ändert die Wahrscheinlichkeit nicht.',
  ),
  hu.calc(
    'risiko-zwei',
    'Zwei gesunde Eltern sind beide Überträger eines autosomal-rezessiven Merkmals. Wie groß ist die Wahrscheinlichkeit in Prozent, dass ihre beiden nächsten Kinder beide betroffen sind?',
    6.25,
    '%',
    '1/4 · 1/4 = 1/16 = 6,25 %',
    'Für jedes Kind gilt ein Viertel. Für zwei unabhängige Ereignisse multipliziert man: 1/16, also 6,25 Prozent.',
    'Wahrscheinlichkeiten unabhängiger Ereignisse werden multipliziert. Sie sind unabhängig, weil jede Befruchtung neu abläuft.',
  ),
  hu.mc(
    'genomprojekt',
    'Was war das Ziel des Humangenomprojekts?',
    'Die Basenabfolge des menschlichen Erbguts zu bestimmen',
    ['Alle Erbkrankheiten des Menschen zu heilen', 'Menschen mit bestimmten Merkmalen zu züchten', 'Die Chromosomenzahl des Menschen zu ermitteln'],
    'Das Humangenomprojekt entschlüsselte die Basenfolge der menschlichen DNA. Das Ergebnis ist eine Grundlage für die Medizin, heilt aber nicht selbst.',
    'Das internationale Projekt begann 1990. Im Jahr 2003 galt die Sequenz als weitgehend vollständig.',
  ),
  hu.multi(
    'beratung',
    'Welche Aussagen über genetische Beratung sind richtig? Wähle alle.',
    ['Sie ist freiwillig', 'Die Entscheidung treffen die Ratsuchenden selbst', 'Die Berater unterliegen der Schweigepflicht'],
    ['Sie ist vor jeder Eheschließung verpflichtend', 'Die Berater entscheiden über die Familienplanung', 'Die Ergebnisse gehen automatisch an den Arbeitgeber'],
    'Beratung informiert über Risiken und Möglichkeiten und lässt die Entscheidung bei den Betroffenen. Persönliche Daten sind besonders geschützt.',
    'Genetische Daten gelten als sehr sensibel. In Deutschland regelt ein eigenes Gesetz, wer sie erheben und nutzen darf.',
  ),
  hu.classify(
    'gentest',
    'Ist das eine Chance oder ein Risiko genetischer Tests? Ordne zu.',
    ['Chance', 'Risiko oder Problem'],
    [
      ['Früherkennung einer erblichen Krebsneigung', 0],
      ['Gezielte Vorsorge bei erhöhtem Risiko', 0],
      ['Entscheidungshilfe bei der Familienplanung', 0],
      ['Diskriminierung durch Versicherungen oder Arbeitgeber', 1],
      ['Belastendes Wissen über eine nicht heilbare Krankheit', 1],
      ['Mitbetroffenheit von Verwandten, die das Ergebnis nicht wissen wollen', 1],
    ],
    'Genetische Tests können Vorsorge ermöglichen, bergen aber Gefahren für Selbstbestimmung und Privatsphäre.',
    'Ethische Bewertungen wägen Nutzen und Schaden ab. Dabei zählen auch die Rechte von Verwandten und das Recht auf Nichtwissen.',
  ),
  hu.match(
    'begriffe',
    'Ordne die Begriffe der Humangenetik ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Karyogramm', 'Stammbaum', 'Zwillingsforschung', 'Genomsequenzierung'],
    [
      'Geordnetes Bild der Chromosomen einer Zelle',
      'Darstellung der Verwandtschaft mit Merkmalsträgern',
      'Vergleich eineiiger und zweieiiger Zwillinge zur Bewertung des Erbeinflusses',
      'Bestimmung der Basenfolge eines Genoms',
    ],
    'Messung des Blutdrucks über 24 Stunden',
    'Die Humangenetik nutzt verschiedene Methoden. Manche betrachten das Erbgut direkt, andere erschließen es aus Familien.',
    'Weil Kreuzungsversuche beim Menschen nicht möglich sind, nutzt man Familien- und Zwillingsdaten. Moderne Verfahren lesen das Erbgut direkt.',
  ),
  hu.mc(
    'zwillinge-schluss',
    'Bei eineiigen Zwillingen stimmen beide in einem Merkmal zu 90 % überein, bei zweieiigen nur zu 20 %. Was lässt sich schließen?',
    'Erbanlagen haben großen Einfluss auf das Merkmal',
    ['Die Umwelt hat überhaupt gar keinen Einfluss', 'Das Merkmal wird nur vom Vater her vererbt', 'Das Merkmal ist eine reine Modifikation'],
    'Eineiige Zwillinge sind erbgleich, zweieiige im Mittel nur so ähnlich wie Geschwister. Die große Übereinstimmung der eineiigen spricht für genetische Einflüsse.',
    'Zwillingsstudien trennen Erbe und Umwelt, weil beide Zwillingsarten meist ähnlich aufwachsen. Ein Rest an Abweichung zeigt, dass auch die Umwelt wirkt.',
  ),
  hu.text(
    'ueberträger',
    'Wie nennt man eine gesunde Person, die ein rezessives Krankheitsallel in sich trägt?',
    ['Überträger', 'Überträgerin', 'Konduktorin', 'Anlagenträger'],
    'Überträger (Überträgerin)',
    'Überträger sind mischerbig und erkranken nicht, weil das dominante Allel das rezessive überdeckt. Sie können das Allel aber an Kinder weitergeben.',
    'Bei rezessiven Erbleiden bleiben viele Träger unbemerkt. Erst wenn zwei Träger Kinder bekommen, kann das Merkmal auftreten.',
  ),
  hu.sort(
    'meilensteine',
    'Bringe diese Ereignisse der Genetik in die zeitliche Reihenfolge, das älteste zuerst.',
    ['Mendel stellt seine Vererbungsregeln vor', 'Die Regeln werden wiederentdeckt', 'Das Doppelhelix-Modell der DNA wird veröffentlicht', 'Das Humangenomprojekt wird abgeschlossen'],
    'Mendel arbeitete im 19. Jahrhundert, die Doppelhelix folgte 1953. Die vollständige Sequenz des menschlichen Genoms lag erst im 21. Jahrhundert vor.',
    'Die Genetik entwickelte sich über mehr als ein Jahrhundert vom Kreuzungsversuch zur Sequenzierung. Jeder Schritt baute auf den vorherigen auf.',
  ),
  hu.calc(
    'genom-groesse',
    'Das menschliche Genom umfasst in dieser Aufgabe 3 Milliarden Basenpaare je Chromosomensatz. Wie viele Basenpaare enthält eine diploide Körperzelle insgesamt, in Milliarden?',
    6,
    'Milliarden',
    '2 · 3 Mrd. = 6 Mrd.',
    'Eine diploide Zelle enthält zwei Chromosomensätze. Das sind 2 · 3 = 6 Milliarden Basenpaare.',
    'Das Genom ist die Gesamtheit der Erbinformation eines Chromosomensatzes. Körperzellen besitzen zwei Sätze, Keimzellen einen.',
  ),
  hu.multi(
    'variabilitaet',
    'Wodurch entsteht die genetische Vielfalt innerhalb der Menschen? Wähle alle zutreffenden Ursachen.',
    ['Zufällige Verteilung der Chromosomen bei der Meiose', 'Crossing-over', 'Zufällige Kombination der Keimzellen bei der Befruchtung'],
    ['Gezielte Anpassung des Erbguts an die Umwelt', 'Mehr Training und gesunde Ernährung', 'Vererbung erworbener Eigenschaften'],
    'Meiose und Befruchtung mischen die Erbanlagen immer neu. Mutationen liefern zusätzlich neue Allele.',
    'Außer eineiigen Zwillingen gleicht kein Mensch genetisch einem anderen. Vielfalt entsteht bei jeder Keimzellbildung und Befruchtung neu.',
  ),
  hu.text(
    'genomprojekt-ziel',
    'Beim Humangenomprojekt wurde die vollständige Basenfolge der menschlichen Erbinformation bestimmt. Wie nennt man die Gesamtheit der Erbinformation eines Lebewesens?',
    ['Genom', 'das Genom'],
    'Genom',
    'Das internationale Forschungsprojekt lief von 1990 bis etwa 2003 und lieferte eine Referenzsequenz. Sie dient als Grundlage für viele medizinische Fragen.',
    'Zum Projekt arbeiteten Forschungsgruppen vieler Länder zusammen. Die Ergebnisse wurden öffentlich zugänglich gemacht.',
  ),
  hu.multi(
    'genomprojekt-folgen',
    'Welche Folgen und Fragen ergaben sich aus dem Humangenomprojekt? Wähle alle zutreffenden Aussagen.',
    ['Gene für viele Krankheiten lassen sich leichter finden', 'Genetische Daten sind sensibel und brauchen Datenschutz', 'Der Mensch hat überraschend wenige Gene, etwa 20 000 bis 25 000'],
    ['Aus dem Genom lässt sich fast jedes Merkmal sicher vorhersagen', 'Alle Menschen haben ein völlig verschiedenes Genom', 'Das Projekt hat die Zahl der Chromosomen verändert'],
    'Viele Merkmale hängen von mehreren Genen und der Umwelt ab. Die Daten werfen auch ethische Fragen auf, zum Beispiel zur Weitergabe an Versicherungen.',
    'Die Sequenz ist die Grundlage der Genomforschung. Zwischen zwei Menschen unterscheidet sich die Basenfolge nur in etwa einem Promille.',
  ),
  hu.calc(
    'genom-anteil',
    'Von den 3 Milliarden Basenpaaren eines menschlichen Chromosomensatzes unterscheiden sich zwei Menschen in dieser Aufgabe in 0,1 %. Wie viele Basenpaare sind das, in Millionen?',
    3,
    'Millionen',
    '0,1 % von 3 000 Mio. = 3 Mio.',
    'Ein Promille von 3 000 Millionen sind 3 Millionen Basenpaare. Der große Rest ist bei allen Menschen gleich.',
    'Trotz sichtbarer Unterschiede zwischen Menschen ist das Erbgut fast gleich. Die Abweichungen liegen in einzelnen Basen und kurzen Abschnitten.',
  ),
)

// ═══ Identische Replikation ══════════════════════════════════════════════════

const re = bank('rep', 'Wikipedia: DNA-Replikation', 'https://de.wikipedia.org/wiki/DNA-Replikation')

const REPLIKATION = gen(
  re.img(
    'gabel-bild',
    'Beschrifte vier markierte Stellen der Replikationsgabel.',
    DNA_REPLICATION_ASSET,
    ['polymerase', 'okazaki', 'helikase', 'topoisomerase'],
    ['RNA-Polymerase', 'Ribosom'],
    'An der Replikationsgabel arbeiten mehrere Enzyme zusammen. Jedes erfüllt eine eigene Aufgabe beim Öffnen und Kopieren der DNA.',
    'Zur Verdopplung der DNA wird die Doppelhelix geöffnet. Beide Stränge dienen als Vorlage für einen neuen Strang.',
  ),
  re.img(
    'gabel-bild-kurz',
    'Beschrifte drei Enzyme an der Replikationsgabel.',
    DNA_REPLICATION_ASSET,
    ['polymerase', 'helikase', 'topoisomerase'],
    ['RNA-Polymerase', 'Ribosom', 'Okazaki-Fragment'],
    'Eines der Enzyme öffnet die Doppelhelix, ein anderes verknüpft Nukleotide. Ein drittes verhindert Verdrillungen.',
    'Das Kopieren der DNA ist ein Gemeinschaftswerk vieler Enzyme. Jedes besitzt einen eigenen Namen nach seiner Wirkung.',
  ),
  re.seq(
    'neuer-strang',
    'Bei der Replikation dient jeder Elternstrang als Vorlage. Die DNA-Polymerase baut Nukleotide an, die zur jeweiligen Base der Vorlage passen.',
    {
      question: 'Die Helikase hat die Doppelhelix geöffnet. Ergänze den neuen Strang, der an diesem Vorlagestrang entsteht.',
      sequence: 'GGATCCTAGTCA',
      solution: 'CCTAGGATCAGT',
      explanation: 'Gegenüber jedem G entsteht ein C, gegenüber jedem A ein T. So entsteht der komplementäre Strang CCTAGGATCAGT.',
    },
  ),
  re.sort(
    'ablauf',
    'Bringe die Schritte der DNA-Replikation in die richtige Reihenfolge.',
    [
      'Die Helikase öffnet die Doppelhelix und die Replikationsgabel entsteht',
      'Beide Einzelstränge dienen als Vorlage',
      'Die DNA-Polymerase ergänzt komplementäre Nukleotide',
      'Zwei identische Doppelstränge liegen vor',
    ],
    'Erst muss die Doppelhelix geöffnet werden, dann kann kopiert werden. Am Ende stehen zwei gleiche DNA-Moleküle, jedes aus einem alten und einem neuen Strang.',
    'Die Replikation findet in der S-Phase der Interphase statt. Sie ist Voraussetzung dafür, dass nach der Zellteilung beide Tochterzellen alle Erbinformation besitzen.',
  ),
  re.calc(
    'runden',
    'Eine Bakterienzelle verdoppelt ihre DNA bei jeder Teilung. Wie viele DNA-Doppelhelices stammen nach 4 Replikationsrunden aus der ursprünglichen einen Doppelhelix?',
    16,
    'Doppelhelices',
    '2^4 = 16',
    'Bei jeder Runde verdoppelt sich die Zahl. Nach vier Runden sind es 2 · 2 · 2 · 2 = 16.',
    'Jede Replikationsrunde verdoppelt die Zahl der DNA-Moleküle. Das Wachstum ist exponentiell.',
  ),
  re.calc(
    'alte-straenge',
    'In einem Experiment wurde DNA mit schwerem Stickstoff markiert. Nach 4 Replikationsrunden in leichtem Medium enthalten wie viele der 16 Doppelhelices noch einen markierten alten Strang?',
    2,
    'Doppelhelices',
    '2 (die zwei ursprünglichen Stränge bleiben erhalten)',
    'Die beiden Ursprungsstränge werden nie abgebaut. Jeder bildet mit einem neuen Strang eine Doppelhelix, alle anderen Moleküle sind komplett neu.',
    'Bei der Replikation dient jeder Elternstrang als Vorlage und bildet mit einem neuen Strang ein Tochtermolekül. Dieses Prinzip wurde durch Isotopenversuche belegt.',
  ),
  re.cause(
    'meselson',
    'Welche Schlussfolgerung ergibt sich aus dem Versuchsergebnis (Meselson und Stahl, 1958)? Ordne zu. Eine Schlussfolgerung bleibt übrig.',
    [
      ['Nach einer Teilung hat alle DNA mittlere Dichte', 'Die DNA wird nicht komplett neu gebildet und ist keine Mischung kleiner Teile'],
      ['Nach zwei Teilungen liegen mittelschwere und leichte DNA im Verhältnis 1 : 1 vor', 'Die Replikation verläuft semikonservativ'],
      ['Schwere DNA bleibt nach vielen Teilungen in zwei von vielen Molekülen erhalten', 'Der alte Strang bleibt als Ganzes erhalten'],
    ],
    ['Die DNA wird bei jeder Teilung vollständig abgebaut'],
    'Aus dem Dichteverhalten der DNA schlossen Meselson und Stahl auf das Prinzip der Replikation. Dabei kamen die Isotope 15N und 14N zum Einsatz.',
    'Mit schwerem Stickstoff markierte Bakterien wurden in leichtem Medium weitergezüchtet. Die DNA ließ sich dann nach ihrer Dichte trennen.',
  ),
  re.match(
    'enzyme',
    'Ordne die Enzyme ihrer Aufgabe zu. Eine Aufgabe passt zu keinem Enzym.',
    ['Helikase', 'DNA-Polymerase', 'DNA-Ligase'],
    ['Öffnet die Doppelhelix', 'Baut komplementäre Nukleotide an', 'Verknüpft DNA-Stücke miteinander'],
    'Baut Aminosäuren zu Proteinen zusammen',
    'Die Namen der Enzyme verraten ihre Wirkung. Die Endung -ase kennzeichnet Enzyme.',
    'Enzyme beschleunigen Stoffwechselreaktionen und arbeiten sehr spezifisch. Jedes Enzym setzt an einem bestimmten Substrat an.',
  ),
  re.classify(
    'replikation-transkription',
    'Gehört die Aussage zur Replikation oder zur Transkription? Ordne zu.',
    ['Replikation', 'Transkription'],
    [
      ['Beide Stränge dienen als Vorlage', 0],
      ['Es entsteht eine Kopie der gesamten DNA', 0],
      ['Es entsteht ein Doppelstrang aus alt und neu', 0],
      ['Es entsteht mRNA', 1],
      ['Nur ein Strang eines Gens wird abgelesen', 1],
      ['Es wird Uracil statt Thymin eingebaut', 1],
    ],
    'Die Replikation kopiert die gesamte DNA vor der Zellteilung. Die Transkription liest nur einzelne Gene ab und bildet RNA.',
    'Beide Vorgänge nutzen die Basenpaarung. Sie unterscheiden sich im Produkt und im Zeitpunkt.',
  ),
  re.multi(
    'semikonservativ',
    'Welche Aussagen zur semikonservativen Replikation sind richtig? Wähle alle.',
    [
      'Jede Tochter-Doppelhelix enthält einen alten und einen neuen Strang',
      'Die Basenpaarung sichert, dass die Kopie identisch ist',
      'Sie läuft in der S-Phase vor der Zellteilung ab',
    ],
    ['Beide Stränge der Tochtermoleküle sind komplett neu', 'Sie findet in der Metaphase der Mitose statt', 'Die Stränge werden aus Aminosäuren aufgebaut'],
    'Das Wort semikonservativ beschreibt, dass die Hälfte jedes Moleküls erhalten bleibt. Die genaue Passung der Basen macht die Kopie fehlerarm.',
    'Die DNA wird in der Interphase kopiert, damit jede Tochterzelle die vollständige Erbinformation erhält. Die Kopie entsteht an den beiden Vorlagesträngen.',
  ),
  re.text(
    'gabel',
    'Wie heißt die Y-förmige Stelle, an der die Doppelhelix geöffnet und kopiert wird?',
    ['Replikationsgabel', 'die Replikationsgabel'],
    'Replikationsgabel',
    'An dieser Stelle trennen sich die Einzelstränge. Sie wandert beim Kopieren entlang der DNA.',
    'Die Öffnung der Doppelhelix bildet zwei Arme, an denen gleichzeitig neue Stränge entstehen. Die Form gab der Stelle ihren Namen.',
  ),
  re.calc(
    'basen-neuer-strang',
    'Ein DNA-Einzelstrang enthält in dieser Aufgabe 20 Adenin-, 15 Thymin-, 10 Guanin- und 5 Cytosin-Basen. Wie viele Adenin-Basen enthält der neu gebildete Gegenstrang?',
    15,
    'Basen',
    'Gegenüber jedem T entsteht ein A: 15',
    'Adenin im neuen Strang entsteht gegenüber Thymin der Vorlage. Der Vorlagestrang hat 15 Thymin, also bekommt der Gegenstrang 15 Adenin.',
    'Der Gegenstrang ist komplementär zur Vorlage. Seine Basenzahlen ergeben sich aus denen der Vorlage mit vertauschten Partnern.',
  ),
  re.mc(
    'phase',
    'In welcher Phase des Zellzyklus wird die DNA repliziert?',
    'In der S-Phase der Interphase',
    ['In der Metaphase der Mitose', 'In der Anaphase der Mitose', 'In der Telophase der Mitose'],
    'Die DNA wird verdoppelt, bevor die Zelle sich teilt. Das geschieht in der Interphase, nicht während der Kernteilung.',
    'Der Zellzyklus besteht aus Interphase und Mitose. In der Interphase wächst die Zelle und bereitet die Teilung vor.',
  ),
  re.classify(
    'leitstrang',
    'Gilt die Aussage für den Leitstrang oder für den Folgestrang? Ordne zu.',
    ['Leitstrang', 'Folgestrang'],
    [
      ['Wird fortlaufend (kontinuierlich) synthetisiert', 0],
      ['Wird in Richtung der Replikationsgabel gebildet', 0],
      ['Braucht nur einen Primer', 0],
      ['Entsteht in Teilstücken (Okazaki-Fragmente)', 1],
      ['Wird von der Gabel weg synthetisiert', 1],
      ['Die Fragmente werden durch die Ligase verbunden', 1],
    ],
    'Die DNA-Polymerase kann nur in einer Richtung bauen. Deshalb wird ein Strang durchgehend, der andere stückweise gebildet.',
    'An der Replikationsgabel werden beide Stränge gleichzeitig kopiert. Wegen der festen Syntheserichtung verläuft das aber unterschiedlich.',
  ),
  re.mc(
    'identisch',
    'Wodurch ist die Kopie bei der Replikation identisch mit dem Original?',
    'Durch die komplementäre Basenpaarung A-T und G-C',
    ['Durch die schützende Zellwand um den Kern', 'Durch die Menge an Zucker in der Zelle', 'Durch zufälligen Einbau beliebiger Basen'],
    'Die Polymerase baut nur Nukleotide ein, die zur Base der Vorlage passen. Dadurch entsteht eine exakte Kopie.',
    'Die Reihenfolge der Basen enthält die Erbinformation. Sie bleibt nur erhalten, wenn jede Base ihren festen Partner bekommt.',
  ),
  re.multi(
    'fehler',
    'Was gilt für Fehler bei der Replikation? Wähle alle zutreffenden Aussagen.',
    ['Sie sind selten', 'Reparaturenzyme korrigieren viele Fehler', 'Bleibt ein Fehler bestehen, ist das eine Mutation'],
    ['Sie sind sehr häufig und werden nie korrigiert', 'Sie sind notwendig, damit die Zelle lebt', 'Sie betreffen nur die RNA'],
    'Die DNA-Polymerase arbeitet sehr genau, und Reparaturmechanismen prüfen den neuen Strang. Fehler, die bestehen bleiben, verändern die Basenfolge.',
    'Die Fehlerquote bei der Replikation ist äußerst gering. Aus den wenigen verbleibenden Fehlern entstehen spontane Mutationen.',
  ),
)

export const BIOLOGIE_K10_NEU_ERG_A_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k10-lb1-genetik__neu': GENETIK,
  'bi-k10-lb1-mendel__neu': MENDEL,
  'bi-k10-lb1-dna__neu': DNA,
  'bi-k10-lb1-mutation-meiose': MUTATION_MEIOSE,
  'bi-k10-lb1-humangenetik': HUMANGENETIK,
  'bi-k10-lb1-replikation': REPLIKATION,
}
