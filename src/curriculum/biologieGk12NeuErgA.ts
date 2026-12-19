/**
 * Biologie Jahrgangsstufe 12 Grundkurs (Gymnasium Sachsen), Lernbereich 1, Ergänzung A:
 * neue, handgeschriebene Aufgaben zu Grundlagen, Anwendungen und Perspektiven der Genetik
 * (Überblick, DNA und Mutation, Anwendung/Transformation, Humangenetik, Gentherapie, Mendel, molekulare Methoden, Bioethik).
 * Der Lernbereich 2 (Zellkommunikation) steht in `biologieGk12NeuErgA2.ts` (nutzt den Werkzeugkasten `bank` aus dieser Datei).
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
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
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, textTask, valueTask } from './taskHelpers'
import { curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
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
  const id = (k: string) => `bio:gk12:${pre}:${code}:${k}`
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
    /** labels in der RICHTIGEN Reihenfolge; die App mischt. */
    sort:
      (k: string, q: string, labels: string[], e: string, w: string): Gen =>
      (rng) =>
        sortChronologyTask(rng, { question: q, labels, solution: labels.join(' → '), explanation: e, fachwissen: fw(w), ...ids(k) }),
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

// ═══ Genetik – Grundlagen und Perspektiven (bi-gk12-lb1-genetik__neu) ════════

const ge = bank('gen', 'Wikipedia: Gentechnik', 'https://de.wikipedia.org/wiki/Gentechnik')

const GENETIK = gen(
  ge.sort(
    'pcr-zyklus',
    'Ordne die Schritte eines PCR-Zyklus in der Reihenfolge, in der sie ablaufen.',
    [
      'Die DNA-Doppelstränge werden durch Erhitzen in Einzelstränge getrennt',
      'Nach dem Abkühlen lagern sich die Primer an die Einzelstränge an',
      'Die hitzestabile Polymerase ergänzt bei etwa 72 °C die Gegenstränge',
    ],
    'Erst müssen Einzelstränge vorliegen, dann können sich die kurzen Startstücke anlagern, und erst danach kann die Polymerase verlängern. Dieser Dreierschritt wird 25- bis 35-mal wiederholt.',
    'Die PCR vervielfältigt einen ausgewählten DNA-Abschnitt in einem Reaktionsgefäß. Ein Gerät, der Thermocycler, wechselt dafür automatisch zwischen mehreren Temperaturen.',
  ),
  ge.calc(
    'pcr-kopien',
    'Eine einzelne doppelsträngige DNA-Matrize wird in einer idealisierten PCR vervielfältigt: In jedem Zyklus verdoppelt sich die Zahl der Moleküle. Wie viele Kopien liegen nach 8 Zyklen vor?',
    256,
    'Kopien',
    '2⁸ = 256',
    'Nach jedem Zyklus ist die Zahl doppelt so groß wie vorher: 1, 2, 4, 8, 16, 32, 64, 128, 256. Jeder Zyklus entspricht also einem weiteren Faktor 2.',
    'Die Menge des Zielabschnitts wächst bei der PCR nicht gleichmäßig, sondern schneller und schneller, weil neu gebildete Kopien im nächsten Zyklus selbst als Vorlage dienen. In der Praxis lässt die Verdopplung gegen Ende nach, weil Bausteine verbraucht werden.',
  ),
  ge.cause(
    'gel-wandern',
    'Wie entsteht das Bandenmuster bei der Gelelektrophorese? Ordne jeder Beobachtung die Ursache zu. Eine Wirkung passt nicht.',
    [
      ['Die DNA-Fragmente wandern im elektrischen Feld zum Pluspol', 'Die Phosphatgruppen machen die DNA negativ geladen'],
      ['Kurze Fragmente legen im Gel eine größere Strecke zurück', 'Sie kommen leichter durch die Maschen des Agarosegels'],
      ['Gleich lange Fragmente bilden eine gemeinsame Bande', 'Sie wandern bei gleicher Spannung gleich schnell'],
    ],
    ['Die Fragmente sind verschieden stark radioaktiv'],
    'Die Phosphatgruppen im Rückgrat der DNA tragen negative Ladung. Das Gel wirkt wie ein Sieb, das große Moleküle stärker bremst als kleine.',
    'Bei der Gelelektrophorese werden Moleküle in einem Gel durch ein elektrisches Feld bewegt. Die Strecke, die ein Fragment zurücklegt, hängt von seiner Größe ab.',
    { left: 'Beobachtung', right: 'Ursache' },
  ),
  ge.calc(
    'plasmid-fragmente',
    'Ein ringförmiges Plasmid wird mit einem Restriktionsenzym geschnitten, das genau drei Erkennungsstellen im Plasmid hat. Wie viele Fragmente entstehen bei vollständigem Schnitt?',
    3,
    'Fragmente',
    'Ein Ring mit 3 Schnitten zerfällt in 3 Stücke',
    'Bei einem Ring gibt es keine Enden. Jeder Schnitt öffnet ihn an einer Stelle, erst der zweite Schnitt trennt Stücke ab.',
    'Restriktionsenzyme schneiden DNA an bestimmten Basenfolgen, den Erkennungsstellen. Ob die DNA ringförmig oder linear vorliegt, bestimmt, wie viele Stücke ein Schnitt ergibt.',
  ),
  ge.match(
    'werkzeuge',
    'Welches Werkzeug der Gentechnik erfüllt welche Aufgabe? Ordne zu. Eine Aufgabe passt zu keinem Werkzeug.',
    ['Restriktionsenzym', 'DNA-Ligase', 'Taq-Polymerase', 'Plasmid'],
    [
      'Schneidet DNA an einer bestimmten Basenfolge',
      'Verbindet DNA-Stücke zu einem durchgehenden Strang',
      'Baut bei hoher Temperatur neue DNA-Stränge auf',
      'Ringförmiges DNA-Molekül, das ein Fremdgen in Bakterien tragen kann',
    ],
    'Übersetzt die mRNA am Ribosom in eine Aminosäurekette',
    'Die Gentechnik nutzt Moleküle, die in Zellen natürlicherweise DNA schneiden, verknüpfen oder vermehren. Man hat sie aus Organismen isoliert und für Labormethoden einsetzbar gemacht.',
    'Wer ein Gen übertragen will, muss DNA zerlegen, passende Stücke zusammenfügen und das Ergebnis in eine Zelle bringen. Für jeden Schritt gibt es spezialisierte Werkzeuge aus Bakterien und Viren.',
  ),
  ge.classify(
    'keimbahn',
    'Gehört die Aussage zur somatischen Gentherapie oder zur Keimbahntherapie? Ordne zu.',
    ['Somatische Gentherapie', 'Keimbahntherapie'],
    [
      ['Zielzellen sind etwa Blutstammzellen oder Leberzellen eines Patienten', 0],
      ['Zielzellen sind Eizellen, Spermien oder frühe Embryonen', 1],
      ['Die Veränderung wird an Kinder weitergegeben', 1],
      ['Die Veränderung endet mit dem Tod der behandelten Person', 0],
      ['Das Embryonenschutzgesetz verbietet diese Eingriffe in Deutschland', 1],
      ['Sie wird in klinischen Studien gegen einzelne Erbkrankheiten erprobt', 0],
    ],
    'Werden Körperzellen behandelt, bleibt die Wirkung auf den Patienten beschränkt. Eingriffe in Keimzellen oder Embryonen würden auch die Nachkommen betreffen.',
    'Man unterscheidet die Gentherapie danach, welche Zellen verändert werden. Daran hängen sowohl die Reichweite der Wirkung als auch die rechtliche Bewertung.',
  ),
  ge.mc(
    'hybridisierung',
    'Eine markierte einzelsträngige DNA-Sonde wird auf eine Probe gegeben und bindet nur an einen bestimmten Abschnitt. Wie ist das zu erklären?',
    'Die Basenfolge der Sonde ist komplementär zur Zielsequenz, daher bilden sich Wasserstoffbrücken',
    [
      'Die Sonde trägt dieselbe Basenfolge wie die Zielsequenz und verdrängt diese aus dem Strang',
      'Die Sonde schneidet die Zielsequenz an den Erkennungsstellen und lagert sich dort an',
      'Die Sonde wird durch ihre Markierung von der Zielsequenz elektrisch angezogen',
    ],
    'Nur komplementäre Basen können paaren: A mit T und G mit C. Eine Sonde findet daher gezielt ihr passendes Gegenstück.',
    'Die Hybridisierung ist ein Verfahren zum Nachweis bestimmter Nukleinsäure-Abschnitte. Die Markierung der Sonde macht die gebundene Stelle anschließend sichtbar.',
  ),
  ge.pedigree(
    'stammbaum-ad',
    'Der Stammbaum zeigt, in welchen Familienmitgliedern ein Merkmal auftritt. Aus dem Auftreten bei Männern und Frauen sowie aus Eltern-Kind-Beziehungen lassen sich Erbgänge ausschließen.',
    {
      question: 'Der Stammbaum zeigt eine Familie mit Chorea Huntington. I-1 ist reinerbig gesund. Bestimme den Erbgang und markiere die entscheidenden Personen.',
      persons: [
        { id: 'I-1', sex: 'm', affected: false, homozygous: true },
        { id: 'I-2', sex: 'f', affected: true },
        { id: 'II-1', sex: 'f', affected: true, father: 'I-1', mother: 'I-2' },
        { id: 'II-2', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'II-3', sex: 'm', affected: true, father: 'I-1', mother: 'I-2' },
        { id: 'II-4', sex: 'f', affected: false, homozygous: true },
        { id: 'III-1', sex: 'f', affected: false, father: 'II-3', mother: 'II-4' },
        { id: 'III-2', sex: 'm', affected: true, father: 'II-3', mother: 'II-4' },
      ],
      inheritance: 'ad',
      ask: ['mode'],
      reason: true,
      trait: 'Chorea Huntington',
      solution: 'autosomal-dominant',
      explanation:
        'Der betroffene Vater II-3 hat eine gesunde Tochter III-1: X-gebunden dominant ist damit ausgeschlossen. Die betroffene Tochter II-1 hat einen reinerbig gesunden Vater, ein rezessives Merkmal wäre deshalb nicht möglich. Es bleibt autosomal-dominant.',
    },
  ),
  ge.punnett(
    'haemophilie',
    'Bei X-chromosomal-rezessiven Merkmalen sind Männer häufiger betroffen, weil sie nur ein X-Chromosom besitzen. Frauen mit nur einem Allel für das Merkmal sind meist gesunde Überträgerinnen.',
    {
      question: 'Eine Überträgerin der Bluterkrankheit (Hämophilie A) bekommt Kinder mit einem gesunden Mann. Erstelle das Kreuzungsschema.',
      parent1: 'XHXh',
      parent2: 'XHY',
      xLinked: true,
      solution: 'XHXH, XHXh, XHY, XhY',
      explanation: 'Die Mutter bildet XH- und Xh-Eizellen, der Vater XH- und Y-Spermien. Die Hälfte der Söhne erbt Xh und ist bluterkrank, die Töchter sind gesund, die Hälfte davon Überträgerinnen.',
    },
  ),
  ge.seq(
    'gegenstrang',
    'Beim Kopieren eines DNA-Strangs richtet sich jede neue Base nach der gegenüberliegenden Base. Dabei gelten feste Paarungsregeln, und die beiden Stränge laufen in entgegengesetzte Richtungen.',
    {
      question: 'Schreibe den Gegenstrang zu diesem DNA-Abschnitt in seiner eigenen Richtung (5′ nach 3′).',
      mode: 'complement',
      sequence: 'GAATTCCTAGGA',
      orientation: 'reversed',
      solution: 'TCCTAGGAATTC',
      explanation: 'Der Gegenstrang ist komplementär und antiparallel. Man liest den Ausgangsstrang von hinten, paart jede Base und schreibt das Ergebnis von 5′ nach 3′.',
    },
  ),
  ge.seq(
    'translation',
    'Bei der Translation wird jedem Basentriplett der mRNA eine Aminosäure zugeordnet. Die Zuordnung steht in der Codesonne oder der Codetabelle, sie ist für fast alle Lebewesen gleich.',
    {
      question: 'Übersetze diesen mRNA-Abschnitt in die Aminosäuresequenz.',
      mode: 'translate',
      sequence: 'AUGUGGUUUGGAAAAGAUUAG',
      solution: 'Met–Trp–Phe–Gly–Lys–Asp–Stop',
      explanation: 'AUG = Met (Start), UGG = Trp, UUU = Phe, GGA = Gly, AAA = Lys, GAU = Asp, UAG = Stoppcodon.',
    },
  ),
  ge.multi(
    'methoden-aussagen',
    'Welche Aussagen zu gentechnischen Methoden treffen zu? Wähle alle zutreffenden aus.',
    [
      'Restriktionsenzyme stammen ursprünglich aus Bakterien.',
      'Bei der Gelelektrophorese trennt man DNA-Fragmente nach ihrer Länge.',
      'Mit Primern legt man bei der PCR den vervielfältigten Abschnitt fest.',
    ],
    [
      'Die PCR benötigt als Ausgangsmaterial immer lebende Zellen.',
      'Die DNA-Ligase schneidet DNA an bestimmten Stellen.',
      'Plasmide kommen ausschließlich in Zellen von Säugetieren vor.',
    ],
    'Bakterien nutzen Restriktionsenzyme zur Abwehr fremder Erbsubstanz. Primer begrenzen den Abschnitt, den die Polymerase kopiert, und die Gelelektrophorese macht Längenunterschiede sichtbar.',
    'Die gentechnischen Verfahren bauen aufeinander auf: Man zerlegt DNA, trennt Stücke, vermehrt Abschnitte und weist sie nach. Viele der Werkzeuge stammen aus der Natur.',
  ),
  ge.match(
    'pcr-temperaturen',
    'Welcher Schritt der PCR läuft bei welcher Temperatur ab? Die Temperaturen sind Richtwerte. Ordne zu. Eine Aussage passt zu keinem Temperaturbereich.',
    ['Etwa 95 °C', 'Etwa 55 °C', 'Etwa 72 °C'],
    [
      'Die Wasserstoffbrücken zwischen den Strängen werden gelöst',
      'Die Primer lagern sich an ihre komplementären Stellen an',
      'Die Polymerase arbeitet bei ihrem Temperaturoptimum',
    ],
    'Die Primer werden vom Enzym Ligase verknüpft',
    'Temperaturen steuern die Schritte der PCR. Die Bindung zwischen komplementären Basen hält bei niedrigen Temperaturen, bei hohen löst sie sich.',
    'Die Reaktion kommt ohne zusätzliche Enzyme für jeden Schritt aus, weil allein die Temperatur umgeschaltet wird. Das ist möglich, weil das verwendete Enzym nicht denaturiert.',
  ),
  ge.text(
    'ligase',
    'Welches Enzym verbindet bei der Herstellung eines rekombinanten Plasmids das geschnittene Plasmid mit dem Fremdgen zu einem durchgehenden Ring?',
    ['DNA-Ligase', 'Ligase'],
    'DNA-Ligase',
    'Das Enzym knüpft die Bindungen zwischen den Zucker-Phosphat-Resten der Fragmente. Dadurch entsteht ein geschlossener Ring.',
    'Beim Zusammenbau rekombinanter DNA müssen Lücken im Rückgrat der DNA geschlossen werden. Ein dafür zuständiges Enzym kommt natürlich bei der DNA-Replikation und -Reparatur vor.',
  ),
  ge.cloze(
    'gentechnik-def',
    'Ergänze den Satz zur Gentechnik.',
    'Ein Organismus, in den ein Gen einer anderen Art eingebaut wurde, heißt ___ (Abkürzung GVO: gentechnisch veränderter Organismus).',
    [['transgen', 'transgener Organismus', 'transgener']],
    'Das übertragene Gen nennt man Transgen. Der empfangende Organismus trägt es danach in seinem Erbgut.',
    'Bei einem solchen Organismus stammt ein Teil des Erbguts aus einer fremden Art. Das ist ein Unterschied zur klassischen Züchtung, bei der nur Kreuzung innerhalb einer Art möglich ist.',
  ),
  ge.mc(
    'sanger-prinzip',
    'Bei der Kettenabbruch-Synthese nach Sanger werden dem Ansatz geringe Mengen modifizierter Nukleotide zugesetzt. Warum bricht der Strang an diesen Stellen ab?',
    'Den modifizierten Nukleotiden fehlt die OH-Gruppe, an die das nächste Nukleotid binden müsste',
    [
      'Die modifizierten Nukleotide lösen die Polymerase vom Matrizenstrang ab',
      'Die modifizierten Nukleotide werden von Restriktionsenzymen erkannt und geschnitten',
      'Die modifizierten Nukleotide paaren mit keiner der vier Basen der Matrize',
    ],
    'Ohne die Bindungsstelle für das nächste Nukleotid kann die Polymerase den Strang nicht verlängern. Es entstehen Fragmente aller Längen, die jeweils mit einem markierten Baustein enden.',
    'Aus der Reihenfolge der Fragmentlängen und der Markierung der Endbausteine lässt sich die Basenfolge ablesen. Das Verfahren wurde in den 1970er-Jahren entwickelt und später automatisiert.',
  ),
)

// ═══ DNA, Gene und Proteinbiosynthese (bi-gk12-lb1-dna) ═════════════════════

const dn = bank('dna', 'Wikipedia: Mutation', 'https://de.wikipedia.org/wiki/Mutation')

const DNA = gen(
  dn.seq(
    'transkription',
    'Bei der Transkription wird der codogene Strang als Matrize genutzt. Die entstehende mRNA ist komplementär zu ihm, enthält aber Uracil statt Thymin.',
    {
      question: 'Schreibe die mRNA, die von diesem codogenen Strang (3′ nach 5′) abgelesen wird.',
      mode: 'transcribe',
      sequence: 'TACCACGGACTTATT',
      solution: 'AUGGUGCCUGAAUAA',
      explanation: 'T wird zu A, A zu U, C zu G und G zu C. So entsteht AUG GUG CCU GAA UAA.',
    },
  ),
  dn.seq(
    'sichelzell-mutation',
    'Eine Punktmutation kann ein einziges Codon verändern. Ob dadurch eine andere Aminosäure eingebaut wird, zeigt der Vergleich mit der Codetabelle.',
    {
      question: 'Der Ausschnitt gehört zum Gen für eine Hämoglobin-Kette (in dieser Aufgabe vereinfacht). Vergleiche die normale mit der mutierten mRNA und bestimme Stelle, Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGGUGCACCUGACUCCUGAGGAG',
      mutation: { kind: 'substitution', position: 19, to: 'U' },
      solution: 'Substitution an Base 20, Missense (Glu wird zu Val)',
      explanation: 'Aus GAG wird GUG. Dadurch steht an dieser Stelle Valin statt Glutaminsäure. Eine solche Veränderung führt zur Sichelzellanämie.',
    },
  ),
  dn.seq(
    'deletion-raster',
    'Fällt eine Base aus einem Gen weg, werden alle dahinter liegenden Tripletts neu zusammengesetzt. Das Protein ist dann meist ab der Stelle völlig verändert und oft verkürzt.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Bestimme Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGCUUGAAAGUUGGCAU',
      mutation: { kind: 'deletion', position: 5, count: 1 },
      ask: ['type', 'effect'],
      solution: 'Deletion von 1 Base, Leserasterverschiebung',
      explanation: 'Mit dem fehlenden U verschieben sich alle folgenden Codons um eine Base. Ab dieser Stelle werden andere Aminosäuren eingebaut.',
    },
  ),
  dn.seq(
    'nonsense',
    'Ob eine Punktmutation das Protein verändert, hängt vom neuen Triplett ab. Die Codetabelle zeigt, welche Bedeutung ein Triplett hat.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Tippe die veränderte Base an und bestimme die Folge für das Protein.',
      mode: 'mutate',
      sequence: 'AUGCUUUGGGAAAAG',
      mutation: { kind: 'substitution', position: 8, to: 'A' },
      ask: ['position', 'effect'],
      solution: 'Substitution an Base 9, Nonsense (UGG wird zum Stoppcodon UGA)',
      explanation: 'Aus UGG für Tryptophan wird UGA. Das ist ein Stoppcodon, das Ribosom bricht ab und das Protein bleibt verkürzt.',
    },
  ),
  dn.seq(
    'insertion-triplett',
    'Entscheidend ist, wie viele Basen eingeschoben werden. Die Ribosomen lesen die mRNA in festen Dreierschritten.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Bestimme Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGGGCUUCAAGCUG',
      mutation: { kind: 'insertion', position: 6, bases: 'GAU' },
      ask: ['type', 'effect'],
      solution: 'Insertion von 3 Basen, Raster bleibt erhalten',
      explanation: 'Ein zusätzliches Triplett verschiebt das Raster nicht. Es wird eine Aminosäure mehr eingebaut.',
    },
  ),
  dn.match(
    'mutationsfolgen',
    'Welche Folge hat die jeweilige Genmutation für das Protein? Ordne zu. Eine Folge passt zu keiner Mutationsart.',
    ['Stumme Mutation', 'Missense-Mutation', 'Nonsense-Mutation', 'Rasterschubmutation'],
    [
      'Das Codon codiert weiterhin dieselbe Aminosäure',
      'Eine Aminosäure wird gegen eine andere ausgetauscht',
      'Ein Stoppcodon entsteht, das Protein bleibt verkürzt',
      'Ab der Mutation werden alle Tripletts anders gelesen',
    ],
    'Das Gen wird verdoppelt und doppelt abgelesen',
    'Mutationen verändern die Basenfolge, doch die Wirkung auf das Protein ist sehr unterschiedlich. Sie hängt von der Art der Veränderung und vom betroffenen Codon ab.',
    'Weil der genetische Code mehrere Tripletts für dieselbe Aminosäure kennt, bleiben manche Veränderungen folgenlos. Andere verändern das Protein stark oder machen es unbrauchbar.',
  ),
  dn.cause(
    'genwirkkette',
    'Bei der Phenylketonurie (PKU) entsteht aus einer Genmutation ein Krankheitsbild. Ordne jeder Ebene die Folge zu. Eine Folge passt nicht.',
    [
      ['Ebene des Gens: Mutation im Gen für ein Enzym', 'Das Enzym wird nicht oder nur fehlerhaft gebildet'],
      ['Ebene des Stoffwechsels: Enzym fehlt', 'Phenylalanin wird nicht in Tyrosin umgewandelt und reichert sich an'],
      ['Ebene des Körpers: Phenylalanin im Blut zu hoch', 'Ohne Diät kommt es zu Schäden des Nervensystems'],
    ],
    ['Der Zellkern der betroffenen Zellen fehlt'],
    'Die Wirkung eines Gens reicht vom Protein bis zum Merkmal. Fällt ein Enzym aus, staut sich dessen Ausgangsstoff, und Zwischenprodukte fehlen.',
    'Gene wirken über Proteine, häufig über Enzyme in Stoffwechselketten. So erklärt sich, wie eine kleine Veränderung der DNA ein Krankheitsbild auslösen kann.',
    { left: 'Ebene', right: 'Folge' },
  ),
  dn.classify(
    'mutagene',
    'Ist das Mutagen physikalisch oder chemisch? Ordne zu.',
    ['Physikalisches Mutagen', 'Chemisches Mutagen'],
    [
      ['UV-Strahlung der Sonne', 0],
      ['Röntgenstrahlung', 0],
      ['Radioaktive Strahlung', 0],
      ['Benzpyren aus Tabakrauch', 1],
      ['Salpetrige Säure', 1],
      ['Nitrosamine aus gepökeltem Fleisch', 1],
    ],
    'Strahlung kann DNA direkt verändern, etwa indem sie Basen verknüpft oder Stränge bricht. Chemische Stoffe reagieren mit den Basen und verändern dadurch deren Paarung.',
    'Mutagene sind Faktoren, die die Mutationsrate über das natürliche Maß erhöhen. Man ordnet sie nach der Art ihrer Wirkung in Gruppen ein.',
  ),
  dn.calc(
    'dublett',
    'Der genetische Code ordnet Basenfolgen den 20 Aminosäuren zu. Wie viele verschiedene Basenfolgen könnte ein Code aus Zweiergruppen (Dubletts) der vier Basen A, U, G und C höchstens bilden?',
    16,
    'Dubletts',
    '4 · 4 = 16',
    'Für jede der zwei Stellen gibt es vier Möglichkeiten, also 4 · 4 Kombinationen. Das sind weniger, als Aminosäuren codiert werden müssen.',
    'Die Länge der Codewörter muss so gewählt sein, dass es mindestens so viele Codewörter wie Aminosäuren gibt. Daraus ergibt sich, wie viele Basen ein Codon mindestens haben muss.',
  ),
  dn.multi(
    'code-eigenschaften',
    'Welche Eigenschaften des genetischen Codes treffen zu? Wähle alle zutreffenden aus.',
    [
      'Mehrere Codons können dieselbe Aminosäure bestimmen.',
      'Ein Codon bestimmt nie mehr als eine Aminosäure.',
      'Der Code gilt mit wenigen Ausnahmen in allen Lebewesen.',
    ],
    [
      'Jede Aminosäure hat genau ein eigenes Codon.',
      'Zwischen den Codons liegen Lücken aus nicht codierenden Basen.',
      'Der Code unterscheidet sich zwischen Bakterien und Menschen grundlegend.',
    ],
    'Die Zahl der möglichen Tripletts übersteigt die Zahl der Aminosäuren. Der Code wird ohne Pausen in Dreierschritten abgelesen und ist fast überall gleich.',
    'Die Eigenschaften des Codes erklären, warum Gene zwischen Arten übertragen werden können und warum manche Punktmutationen folgenlos bleiben. Abgelesen wird er in Dreierschritten ohne Pausen.',
  ),
  dn.sort(
    'genexpression',
    'Ordne die Schritte von der DNA bis zum Merkmal in der Reihenfolge, in der sie ablaufen.',
    [
      'RNA-Polymerase bindet an den Promotor des Gens',
      'Die mRNA wird gebildet und verlässt den Zellkern',
      'Ribosomen lesen die mRNA in Dreierschritten ab',
      'Die Aminosäurekette faltet sich zum funktionsfähigen Protein',
      'Das Protein bewirkt ein Merkmal, etwa als Enzym',
    ],
    'Die Information fließt von der DNA über die mRNA zum Protein. Erst das gefaltete Protein kann seine Aufgabe erfüllen.',
    'Die Genexpression umfasst Transkription, gegebenenfalls Prozessierung und Translation. Reguliert wird sie vor allem am Anfang, bei der Bindung der Polymerase.',
  ),
  dn.text(
    'mutagen',
    'Wie nennt man Faktoren wie energiereiche Strahlung oder bestimmte Chemikalien, die die Mutationsrate erhöhen?',
    ['Mutagene', 'Mutagen'],
    'Mutagene',
    'Solche Faktoren führen zu Veränderungen im Erbgut. Auch ohne sie entstehen spontan Mutationen, etwa durch Fehler beim Kopieren der DNA.',
    'Die Mutationsrate ist bei den meisten Lebewesen sehr klein, kann aber durch äußere Einflüsse steigen. Zellen besitzen Reparatursysteme, die viele Schäden beheben.',
  ),
  dn.mc(
    'raster-folgen',
    'Warum hat der Verlust einer einzelnen Base in der Mitte eines Gens meist schwerere Folgen als der Austausch einer einzelnen Base?',
    'Alle Codons hinter der Stelle werden neu zusammengesetzt, sodass viele Aminosäuren verändert sind',
    [
      'Der Basenverlust verändert die Reihenfolge der Introns im Gen und verhindert das Spleißen',
      'Der Austausch einer Base wird von Reparaturenzymen immer sofort korrigiert',
      'Beim Basenverlust bricht die Transkription an dieser Stelle in jedem Fall ab',
    ],
    'Ein Basenaustausch betrifft nur ein Codon. Verändert sich dagegen die Zahl der Basen, verschiebt sich das Leseraster, und die Information hinter der Stelle wird anders gelesen.',
    'Die Ribosomen beginnen am Startcodon und lesen in festen Dreierschritten. Kleine Veränderungen wirken deshalb sehr unterschiedlich, je nachdem ob das Raster erhalten bleibt.',
  ),
  dn.cloze(
    'aufbau-dna',
    'Ergänze den Satz zum Bau der DNA.',
    'Die beiden Stränge der DNA werden durch ___ zwischen den komplementären Basen zusammengehalten.',
    [['Wasserstoffbrücken', 'Wasserstoffbrückenbindungen', 'Wasserstoffbrückenbindung']],
    'Zwischen A und T bilden sich zwei, zwischen G und C drei dieser schwachen Bindungen. Sie lassen sich beim Erhitzen lösen.',
    'Die Nukleotide eines Strangs sind durch kräftige Bindungen im Zucker-Phosphat-Rückgrat verknüpft. Die beiden Stränge dagegen halten nur durch schwächere Bindungen zusammen, wodurch sie sich zum Kopieren trennen lassen.',
  ),
  dn.mc(
    'code-transfer',
    'Ein Forscher überträgt das Gen für ein menschliches Protein in ein Bakterium, und das Bakterium bildet das Protein mit der richtigen Aminosäurefolge. Was folgt daraus?',
    'Bakterien und Menschen nutzen im Wesentlichen denselben genetischen Code',
    [
      'Die Gene von Bakterien und Menschen sind gleich lang und haben dieselbe Basenfolge',
      'Bakterien besitzen bereits alle Gene des Menschen in ihrem Erbgut',
      'Das menschliche Protein entsteht im Bakterium durch Selbstorganisation ohne Translation',
    ],
    'Damit die Ribosomen des Bakteriums das Gen richtig lesen, müssen sie dieselben Tripletts denselben Aminosäuren zuordnen wie die Zellen des Menschen. Das ist die Grundlage der gentechnischen Herstellung vieler Medikamente.',
    'Der genetische Code gilt nahezu überall im Reich der Lebewesen. Dadurch kann ein Gen aus einer Art in einer anderen abgelesen werden.',
  ),
)

// ═══ Anwendungen und ethische Perspektiven (bi-gk12-lb1-anwendung) ═══════════

const an = bank('anw', 'Wikipedia: Gentechnik', 'https://de.wikipedia.org/wiki/Gentechnik')

const ANWENDUNG = gen(
  an.sort(
    'insulin-herstellung',
    'Ordne die Schritte bei der gentechnischen Herstellung von Humaninsulin mit Bakterien in der Reihenfolge, in der sie ablaufen.',
    [
      'Das Insulin-Gen wird aus menschlicher DNA oder aus mRNA-Kopien gewonnen',
      'Gen und Plasmid werden mit demselben Restriktionsenzym geschnitten',
      'Die DNA-Ligase verbindet das Gen mit dem Plasmid',
      'Das Plasmid wird in Bakterienzellen eingeschleust',
      'Nur Bakterien mit Resistenzgen werden auf Antibiotikum-Nährboden vermehrt',
      'Das gebildete Insulin wird aus der Kultur gewonnen und gereinigt',
    ],
    'Ein Gen muss zuerst vorliegen und passend zugeschnitten sein, bevor es eingebaut werden kann. Erst danach kann man prüfen, welche Zellen es aufgenommen haben.',
    'Rekombinantes Humaninsulin wird seit den 1980er-Jahren in großen Mengen mit gentechnisch veränderten Mikroorganismen hergestellt. Die Schritte folgen einer festen Logik: Gen bereitstellen, einbauen, übertragen, auswählen, ernten.',
  ),
  an.cause(
    'plasmid-bauteile',
    'Ein Plasmid-Vektor trägt mehrere Bauteile. Ordne jedem Bauteil seine Funktion zu. Eine Funktion passt nicht.',
    [
      ['Replikationsursprung (ori)', 'Das Plasmid wird in der Bakterienzelle verdoppelt'],
      ['Antibiotika-Resistenzgen', 'Nur Bakterien mit Plasmid überleben auf dem Selektionsmedium'],
      ['Polylinker mit mehreren Schnittstellen', 'Das Fremdgen kann an einer gewünschten Stelle eingebaut werden'],
    ],
    ['Das Plasmid wird in den Zellkern der Bakterien transportiert'],
    'Ein Vektor muss vermehrt werden können, eine Auswahl erlauben und Platz für das Fremdgen bieten. Jeder dieser Anforderungen entspricht ein eigener Abschnitt auf dem Plasmid.',
    'Plasmide sind kleine, ringförmige DNA-Moleküle, die in Bakterien zusätzlich zum Chromosom vorliegen. Für die Gentechnik werden sie so verändert, dass sie als Genfähren dienen können.',
    { left: 'Bauteil', right: 'Funktion' },
  ),
  an.match(
    'transformation',
    'Mit welchem Verfahren gelangt fremde DNA in Zellen? Ordne die Verfahren ihrer Beschreibung zu. Eine Beschreibung passt zu keinem Verfahren.',
    ['Agrobacterium tumefaciens', 'Genkanone', 'Elektroporation', 'Mikroinjektion'],
    [
      'Ein Bodenbakterium überträgt einen Abschnitt seines Plasmids in Pflanzenzellen',
      'Mit DNA beschichtete Metallpartikel werden in das Gewebe geschossen',
      'Kurze Stromimpulse machen die Zellmembran vorübergehend durchlässig',
      'Eine feine Kapillare spritzt die DNA direkt in die einzelne Zelle',
    ],
    'Zwei Zellen verschmelzen zu einer Hybridzelle mit gemeinsamem Zellkern',
    'Für unterschiedliche Zielzellen gibt es angepasste Verfahren, um die Membran oder die Zellwand zu überwinden. Die Wahl hängt vom Organismus und vom Zelltyp ab.',
    'Die Aufnahme fremder DNA bezeichnet man als Transformation oder Transfektion. Sie gelingt nur bei einem Teil der Zellen, daher ist anschließend eine Selektion nötig.',
  ),
  an.classify(
    'bereiche',
    'Zu welchem Anwendungsbereich der Gentechnik gehört das Beispiel? Ordne zu.',
    ['Grüne Gentechnik (Pflanzen)', 'Rote Gentechnik (Medizin)', 'Weiße Gentechnik (Industrie)'],
    [
      ['Mais, der ein Protein gegen Maiszünsler-Larven bildet', 0],
      ['Reis mit zusätzlichem Provitamin A', 0],
      ['Gerinnungsfaktor VIII für Bluterkranke', 1],
      ['Humaninsulin aus Bakterien', 1],
      ['Protease für Waschmittel aus veränderten Mikroorganismen', 2],
      ['Vitamin B₂ aus Pilzen oder Bakterien in Bioreaktoren', 2],
    ],
    'Pflanzen für Landwirtschaft und Ernährung zählen zur grünen, Wirkstoffe und Therapeutika zur roten Gentechnik. Enzyme und Chemikalien für industrielle Prozesse gehören zur weißen Gentechnik.',
    'Die Farbbezeichnungen ordnen Anwendungen nach dem Einsatzgebiet. Die Methoden dahinter sind in allen Bereichen ähnlich.',
  ),
  an.mc(
    'selektion',
    'Nach einer Transformation werden Bakterien auf einem Nährboden mit Ampicillin ausgestrichen. Es wachsen nur wenige Kolonien. Wie ist das zu erklären?',
    'Nur Bakterien, die das Plasmid mit dem Resistenzgen aufgenommen haben, überleben das Antibiotikum',
    [
      'Das Antibiotikum fördert die Aufnahme des Plasmids in alle Bakterien auf dem Nährboden',
      'Das Antibiotikum verändert die Bakterien so, dass sie das Fremdgen herstellen können',
      'Nur Bakterien mit mutiertem Chromosom bilden unter Antibiotikum Kolonien',
    ],
    'Auf dem Nährboden sterben normale Bakterien ab oder wachsen nicht. Das Plasmid trägt die Information, die das Überleben ermöglicht.',
    'Die Aufnahme von Plasmiden gelingt nur bei einem kleinen Teil der Bakterien. Mit einem Selektionsmarker trennt man die erfolgreich transformierten Zellen von den übrigen.',
  ),
  an.calc(
    'effizienz',
    'In einem Transformationsversuch werden 0,5 µg Plasmid-DNA eingesetzt. Auf der Antibiotikaplatte wachsen 1500 Kolonien. Berechne die Transformationseffizienz in Kolonien je µg DNA.',
    3000,
    'Kolonien je µg',
    '1500 : 0,5 = 3000',
    'Man teilt die Zahl der Kolonien durch die eingesetzte DNA-Menge. Jede Kolonie geht auf eine einzelne transformierte Zelle zurück.',
    'Die Transformationseffizienz gibt an, wie gut ein Verfahren funktioniert. Sie wird auf die Menge der eingesetzten DNA bezogen, damit Versuche vergleichbar sind.',
  ),
  an.multi(
    'bt-mais',
    'Welche Aussagen zu Bt-Mais treffen zu? Wähle alle zutreffenden aus.',
    [
      'Er bildet ein Protein, das aus dem Bodenbakterium Bacillus thuringiensis stammt.',
      'Das Protein wirkt gegen Larven bestimmter Schmetterlinge wie den Maiszünsler.',
      'Das übertragene Gen ist ein Beispiel für ein Transgen.',
    ],
    [
      'Das Gen stammt aus einer Wildform des Mais.',
      'Das Protein tötet alle Insekten auf dem Feld gleichermaßen.',
      'Die Pflanze wird erst durch Bestäubung mit Bakterien gentechnisch verändert.',
    ],
    'Das Toxin wird im Darm bestimmter Insektenlarven aktiv und wirkt dort sehr spezifisch. Die Pflanze erhält das zugehörige Gen durch Gentransfer in das Erbgut.',
    'Bt ist eine Abkürzung, die auf die Herkunft des Gens hinweist. Durch die Übertragung muss die Pflanze den Wirkstoff selbst herstellen und braucht nicht mit Spritzmitteln behandelt zu werden.',
  ),
  an.text(
    'golden-rice',
    'Reis bildet normalerweise im Korn kein Provitamin A. Welchen Farbstoff stellt der sogenannte Goldene Reis durch übertragene Gene zusätzlich her?',
    ['Beta-Carotin', 'β-Carotin', 'Betacarotin', 'Carotin', 'Provitamin A'],
    'Beta-Carotin',
    'Der Körper wandelt diesen Farbstoff zu Vitamin A um. Reiskörner sind deshalb gelblich gefärbt.',
    'Goldener Reis wurde entwickelt, um Vitamin-A-Mangel in Regionen zu verringern, in denen Reis das Hauptnahrungsmittel ist. Ob und wie er eingesetzt wird, wird kontrovers diskutiert.',
  ),
  an.seq(
    'ecori-gegenstrang',
    'Restriktionsenzyme erkennen kurze, meist spiegelbildlich aufgebaute Basenfolgen. Der Gegenstrang wird, wie jeder Strang, von 5′ nach 3′ gelesen.',
    {
      question: 'Dieser DNA-Abschnitt enthält die Erkennungsstelle GAATTC des Enzyms EcoRI (in dieser Aufgabe gegeben). Schreibe den Gegenstrang in seiner eigenen Richtung (5′ nach 3′).',
      mode: 'complement',
      sequence: 'ATGAATTCGCCA',
      orientation: 'reversed',
      solution: 'TGGCGAATTCAT',
      explanation: 'Der Gegenstrang enthält ebenfalls die Erkennungsstelle GAATTC. Solche Sequenzen lesen sich auf beiden Strängen gleich, wenn man jeweils von 5′ nach 3′ liest.',
    },
  ),
  an.mc(
    'sticky-ends',
    'Plasmid und Fremdgen werden mit demselben Restriktionsenzym geschnitten. Warum?',
    'Es entstehen an beiden Molekülen zueinander passende Enden, die sich paaren können',
    [
      'Nur so lässt sich das Plasmid anschließend im Gel sichtbar machen',
      'Das Enzym verhindert, dass die beiden DNA-Stücke wieder auseinanderfallen',
      'Das Enzym markiert das Fremdgen für die spätere Selektion mit Antibiotika',
    ],
    'Die Schnitte erzeugen kurze einzelsträngige Überhänge. Diese Überhänge passen nur zusammen, wenn sie dieselbe Basenfolge haben.',
    'Beim Zusammenbau rekombinanter DNA müssen die Enden zweier Moleküle zueinander passen. Die Basenpaarung hält sie so lange zusammen, bis die Ligase sie dauerhaft verbindet.',
  ),
  an.cloze(
    'ti-plasmid',
    'Ergänze den Satz zur Gentechnik bei Pflanzen.',
    'Das Bodenbakterium Agrobacterium tumefaciens überträgt einen Abschnitt seines Ti-Plasmids, die ___, in das Erbgut von Pflanzenzellen.',
    [['T-DNA', 'TDNA', 'Transfer-DNA']],
    'Der übertragene Abschnitt wird in ein Chromosom der Pflanzenzelle eingebaut. In der Natur löst er bei der Pflanze Tumorwachstum aus.',
    'In der Gentechnik nutzt man das Bakterium als natürliches Transportsystem. Man ersetzt dazu die krankheitsauslösenden Gene im Plasmid durch das gewünschte Fremdgen.',
  ),
  an.text(
    'gfp',
    'Welches Protein aus einer Qualle bildet bei Beleuchtung mit blauem Licht ein grünes Leuchten und dient in der Gentechnik als sichtbarer Marker für erfolgreiche Genübertragung?',
    ['GFP', 'grün fluoreszierendes Protein', 'Green Fluorescent Protein', 'grünes fluoreszierendes Protein'],
    'GFP (grün fluoreszierendes Protein)',
    'Das Gen wird an ein Zielgen gekoppelt. Zellen, die das Konstrukt tragen, lassen sich unter dem Mikroskop erkennen.',
    'Mit leuchtenden Markern kann man verfolgen, wo und wann ein Gen abgelesen wird. Die Entdeckung und Nutzung des Proteins wurde 2008 mit dem Nobelpreis für Chemie ausgezeichnet.',
  ),
  an.curve(
    'bakterienkultur',
    'Bakterien teilen sich unter günstigen Bedingungen in regelmäßigen Abständen. In einem geschlossenen Ansatz verändert sich die Umgebung mit der Zeit durch Nährstoffverbrauch und Abfallprodukte.',
    {
      question: 'Eine Nährlösung wird mit wenigen transformierten Bakterien beimpft. Zeichne den Verlauf der Zellzahl über die Zeit bis zum Ende der Kultur (Nährstoffe begrenzt, keine Zugabe von außen).',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit in Stunden' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Zellzahl in % des Maximums' },
      sample: pts([0, 2], [1, 3], [2, 6], [3, 14], [4, 32], [5, 58], [6, 80], [7, 91], [8, 96], [10, 98], [12, 98]),
      tolerance: { abs: 14 },
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 12 },
        { type: 'approaches', y: 98, from: 9, tol: 10 },
      ],
      solution: 'Zuerst flacher Anstieg, dann steiler (exponentielles Wachstum), am Ende flacht die Kurve auf einen Höchstwert ab.',
      explanation: 'Zu Beginn teilen sich die Zellen schneller und schneller. Wenn Nährstoffe knapp werden, bleibt die Zellzahl etwa gleich.',
    },
  ),
  an.classify(
    'gv-pflanzen',
    'Ist das Argument zu gentechnisch veränderten Pflanzen eine Chance oder ein Risiko beziehungsweise Bedenken? Ordne zu.',
    ['Chance', 'Risiko oder Bedenken'],
    [
      ['Weniger Einsatz von Insektiziden bei Bt-Pflanzen', 0],
      ['Pflanzen können mit zusätzlichen Nährstoffen angereichert werden', 0],
      ['Das Transgen könnte durch Pollen auf Wildverwandte übergehen', 1],
      ['Saatgutkonzerne könnten Landwirte in Abhängigkeit bringen', 1],
      ['Höhere Erträge auf schlechten Böden sind denkbar', 0],
      ['Langzeitfolgen für Ökosysteme sind schwer vorherzusagen', 1],
    ],
    'Bei der Bewertung wägt man mögliche Vorteile gegen mögliche Nachteile ab. Beides kann ökologisch, wirtschaftlich und gesundheitlich begründet sein.',
    'Die Nutzung gentechnisch veränderter Pflanzen wird nicht nur naturwissenschaftlich, sondern auch wirtschaftlich und politisch bewertet. Für eine eigene Position braucht man Argumente und Kriterien.',
  ),
  an.seq(
    'insulin-translation',
    'Das Ribosom liest die mRNA vom Startcodon aus in Dreierschritten. Die Aminosäuren ergeben sich aus der Codesonne oder der Codetabelle.',
    {
      question: 'Übersetze den Anfang einer mRNA des Insulin-Gens (vereinfacht, in dieser Aufgabe gegeben) in die Aminosäuresequenz.',
      mode: 'translate',
      sequence: 'AUGGCCCUGUGGAUGCGCCUC',
      solution: 'Met–Ala–Leu–Trp–Met–Arg–Leu',
      explanation: 'AUG = Met, GCC = Ala, CUG = Leu, UGG = Trp, AUG = Met, CGC = Arg, CUC = Leu.',
    },
  ),
  an.multi(
    'insulin-vorteile',
    'Humaninsulin wird heute meist mit gentechnisch veränderten Mikroorganismen hergestellt. Welche Vorteile gegenüber der Gewinnung aus Schweinen sind zutreffend? Wähle alle zutreffenden aus.',
    [
      'Das Produkt stimmt in der Aminosäuresequenz mit dem menschlichen Insulin überein.',
      'Die Menge ist nicht von der Zahl der Schlachttiere abhängig.',
      'Die Kulturen lassen sich in geschlossenen Anlagen kontrollieren.',
    ],
    [
      'Die Bakterien benötigen für die Herstellung kein Gen für Insulin.',
      'Das Insulin wird durch die Bakterien automatisch zu einer wirksameren Form umgebaut.',
      'Es entstehen keine Kosten für Nährstoffe und Anlagen.',
    ],
    'Der Wirkstoff entsteht in Fermentern, die mit definierten Nährlösungen betrieben werden. Die Aminosäuresequenz ergibt sich aus dem eingebauten Gen.',
    'Früher wurde Insulin aus der Bauchspeicheldrüse geschlachteter Tiere gewonnen. Tierisches Insulin kann bei manchen Patienten zu Unverträglichkeiten führen.',
  ),
)

// ═══ Humangenetik und molekularbiologische Methoden (bi-gk12-lb1-humangenetik) ═

const hu = bank('hum', 'Wikipedia: Humangenetik', 'https://de.wikipedia.org/wiki/Humangenetik')

const HUMANGENETIK = gen(
  hu.pedigree(
    'mukoviszidose',
    'Für den Erbgang zählt, bei wem das Merkmal auftritt und welche Eltern es an ihre Kinder weitergeben. Die Genotypen der gesunden Familienmitglieder sind nur dann eindeutig, wenn die Stammbaumdaten sie festlegen.',
    {
      question: 'Die Abbildung zeigt eine Familie mit Mukoviszidose. Bestimme den Erbgang, markiere die entscheidenden Personen und gib die Genotypen an.',
      persons: [
        { id: 'I-1', sex: 'm', affected: false },
        { id: 'I-2', sex: 'f', affected: false },
        { id: 'II-1', sex: 'm', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'II-2', sex: 'f', affected: true, father: 'I-1', mother: 'I-2' },
        { id: 'II-3', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'II-4', sex: 'm', affected: false, homozygous: true },
        { id: 'III-1', sex: 'm', affected: false, father: 'II-4', mother: 'II-3' },
      ],
      inheritance: 'ar',
      ask: ['mode', 'genotypes'],
      askPersons: ['I-2', 'III-1'],
      reason: true,
      trait: 'Mukoviszidose',
      solution: 'autosomal-rezessiv; I-2: Aa; III-1: AA oder Aa',
      explanation:
        'Gesunde Eltern haben eine betroffene Tochter: Das Merkmal ist rezessiv und nicht X-gebunden. I-2 muss ein a-Allel tragen. III-1 erhält von seinem reinerbigen Vater ein A, von der Mutter A oder a.',
    },
  ),
  hu.pedigree(
    'sehschwaeche-xr',
    'Bei der Auswertung achtet man darauf, ob Söhne und Töchter unterschiedlich häufig betroffen sind. Außerdem zählt, von welchem Elternteil ein Sohn sein X-Chromosom erhält.',
    {
      question: 'Die Abbildung zeigt eine Familie mit Rot-Grün-Sehschwäche. I-1 und II-3 sind reinerbig gesund (kein Allel für das Merkmal). Bestimme den Erbgang und gib die möglichen Genotypen für II-2 und III-2 an.',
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
      ask: ['mode', 'genotypes'],
      askPersons: ['II-2', 'III-2'],
      trait: 'Rot-Grün-Sehschwäche',
      solution: 'X-chromosomal-rezessiv; II-2: XAXa; III-2: XAXA oder XAXa',
      explanation:
        'Der gesunde, reinerbige Vater I-1 hat einen betroffenen Sohn: Das Merkmal liegt auf dem X-Chromosom und ist rezessiv, die Mutter ist Überträgerin. II-2 erbt von ihrem Vater XA. Da ihr Sohn III-1 betroffen ist, trägt sie zusätzlich Xa.',
    },
  ),
  hu.pedigree(
    'marfan-ad',
    'Für den Erbgang zählt, ob das Merkmal in jeder Generation vorkommt und wie es sich auf Söhne und Töchter verteilt. Aus den Genotypen der Eltern lassen sich die möglichen Genotypen der Kinder ableiten.',
    {
      question: 'Die Abbildung zeigt eine Familie mit Marfan-Syndrom. I-2 und II-3 sind reinerbig gesund. Bestimme den Erbgang, markiere die entscheidenden Personen und gib die Genotypen von II-2 und III-1 an.',
      persons: [
        { id: 'I-1', sex: 'f', affected: true },
        { id: 'I-2', sex: 'm', affected: false, homozygous: true },
        { id: 'II-1', sex: 'f', affected: true, father: 'I-2', mother: 'I-1' },
        { id: 'II-2', sex: 'm', affected: true, father: 'I-2', mother: 'I-1' },
        { id: 'II-3', sex: 'f', affected: false, homozygous: true },
        { id: 'III-1', sex: 'f', affected: false, father: 'II-2', mother: 'II-3' },
      ],
      inheritance: 'ad',
      ask: ['mode', 'genotypes'],
      askPersons: ['II-2', 'III-1'],
      reason: true,
      trait: 'Marfan-Syndrom',
      solution: 'autosomal-dominant; II-2: Aa; III-1: aa',
      explanation:
        'Die betroffene Tochter II-1 hat einen reinerbig gesunden Vater: rezessiv und X-rezessiv sind ausgeschlossen. Der betroffene Vater II-2 hat eine gesunde Tochter: X-gebunden dominant ist ausgeschlossen. II-2 erbt von seinem Vater nur a, trägt also Aa.',
    },
  ),
  hu.text(
    'ar-geschwister',
    'Ein Paar ist gesund, hat aber ein Kind mit Mukoviszidose (autosomal-rezessiv). Wie groß ist die Wahrscheinlichkeit, dass ein weiteres gesundes Kind dieses Paares Überträger ist? Gib einen Bruch an.',
    ['2/3', '2:3', '2 : 3', 'zwei Drittel', '66,7 %', '67 %', '66,7%', '0,67', '66,7'],
    '2/3',
    'Beide Eltern sind Aa. Von den vier gleich wahrscheinlichen Kombinationen scheidet eine bei einem gesunden Kind aus; zwei der verbleibenden drei tragen ein verdecktes Allel.',
    'Bei bedingter Wahrscheinlichkeit zählt man nur die Möglichkeiten, die zur Beobachtung passen. Hier ist bekannt, dass das Kind nicht krank ist.',
  ),
  hu.classify(
    'gel-herkunft',
    'Bei einem Vaterschaftstest wurden zwei STR-Loci untersucht. Mutter: Locus 1 mit 180 und 240 bp, Locus 2 mit 95 und 120 bp. Kind: Locus 1 mit 180 und 310 bp, Locus 2 mit 95 und 150 bp. Von wem stammt die jeweilige Bande des Kindes? Ordne zu.',
    ['Von der Mutter geerbt', 'Vom Vater geerbt'],
    [
      ['Bande mit 180 bp (Locus 1)', 0],
      ['Bande mit 310 bp (Locus 1)', 1],
      ['Bande mit 95 bp (Locus 2)', 0],
      ['Bande mit 150 bp (Locus 2)', 1],
    ],
    'Jedes Kind erbt je Locus ein Allel von jedem Elternteil. Was die Mutter nicht hat, kann nur vom Vater kommen.',
    'Die Länge einer STR-Bande hängt von der Zahl der Wiederholungseinheiten ab. Sie wird als Allel vererbt, ein Teil stammt von der Mutter, der andere vom Vater.',
  ),
  hu.text(
    'gel-vater',
    'Das Kind hat Locus 1: 180 und 310 bp, Locus 2: 95 und 150 bp. Die Mutter hat Locus 1: 180 und 240 bp, Locus 2: 95 und 120 bp. Drei Männer wurden untersucht. Mann A: Locus 1 310 und 330 bp, Locus 2 150 und 170 bp. Mann B: Locus 1 240 und 330 bp, Locus 2 150 und 150 bp. Mann C: Locus 1 310 und 310 bp, Locus 2 95 und 120 bp. Wer kommt als Vater infrage? Antworte mit dem Buchstaben.',
    ['A', 'Mann A'],
    'Mann A',
    'Der Vater muss auf beiden Loci die Allele tragen, die das Kind nicht von der Mutter hat. Auf beiden Loci muss also je ein bestimmtes Allel vorhanden sein.',
    'Der Ausschluss eines Mannes ist eindeutig, sobald ihm ein Allel fehlt, das das Kind von seinem Vater haben muss. Die Übereinstimmung auf allen Loci macht eine Vaterschaft sehr wahrscheinlich.',
  ),
  hu.mc(
    'str-sinn',
    'Beim genetischen Fingerabdruck untersucht man bevorzugt STR-Bereiche in nicht codierender DNA. Was macht sie dafür besonders geeignet?',
    'Die Zahl der Wiederholungen unterscheidet sich zwischen Menschen stark, ohne dass ein Gen betroffen ist',
    [
      'Sie liegen nur im Y-Chromosom und sind deshalb bei beiden Geschlechtern vergleichbar',
      'Sie sind bei allen Menschen identisch und dienen als Größenstandard im Gel',
      'Sie werden bei der Translation besonders häufig in Proteine übersetzt',
    ],
    'Veränderungen in diesen Abschnitten wirken sich kaum auf den Phänotyp aus und bleiben deshalb in der Bevölkerung erhalten. Dadurch ist die Variabilität zwischen Personen hoch.',
    'Ein genetischer Fingerabdruck kombiniert mehrere solcher Loci. Die Wahrscheinlichkeit, dass zwei nicht verwandte Personen auf allen übereinstimmen, wird dadurch verschwindend klein.',
  ),
  hu.calc(
    'str-laenge',
    'Ein STR-Allel besteht aus einer 4 bp langen Wiederholungseinheit, die 12-mal vorkommt. Vor und hinter dem Abschnitt liegen zusammen 80 bp, die ebenfalls vervielfältigt werden (Werte in dieser Aufgabe gegeben). Wie lang ist das PCR-Produkt?',
    128,
    'bp',
    '12 · 4 bp + 80 bp = 128 bp',
    'Die Wiederholungen ergeben 12 · 4 = 48 bp. Dazu kommen die 80 bp der Randbereiche.',
    'Die Längen der PCR-Produkte unterscheiden sich, weil die Zahl der Wiederholungseinheiten variiert. Mit der Gelelektrophorese werden diese Längen sichtbar gemacht.',
  ),
  hu.classify(
    'praenatal',
    'Ist das Verfahren der pränatalen Diagnostik invasiv oder nicht invasiv? Ordne zu.',
    ['Invasiv (Eingriff in Fruchtblase oder Mutterkuchen)', 'Nicht invasiv'],
    [
      ['Fruchtwasserpunktion (Amniozentese)', 0],
      ['Chorionzottenbiopsie', 0],
      ['Ultraschalluntersuchung', 1],
      ['Bluttest der Mutter auf freie fetale DNA', 1],
      ['Nabelschnurpunktion', 0],
      ['Messung der Nackentransparenz', 1],
    ],
    'Bei invasiven Verfahren wird Gewebe oder Flüssigkeit aus dem Mutterleib entnommen, das Eingriffsrisiko besteht für das Kind. Nicht invasive Verfahren belasten Mutter und Kind nicht direkt.',
    'Pränatale Diagnostik soll Hinweise auf Entwicklungsstörungen oder Erbkrankheiten liefern. Sichere Aussagen liefern meist nur Verfahren, bei denen Zellen des Kindes untersucht werden.',
  ),
  hu.match(
    'erbgang-krankheit',
    'Welchem Erbgang folgt die Krankheit? Ordne zu. Ein Erbgang passt zu keiner Krankheit.',
    ['Mukoviszidose', 'Chorea Huntington', 'Rot-Grün-Sehschwäche', 'Vitamin-D-resistente Rachitis'],
    ['Autosomal-rezessiv', 'Autosomal-dominant', 'X-chromosomal-rezessiv', 'X-chromosomal-dominant'],
    'Mitochondriale Vererbung',
    'Gene auf den Autosomen werden unabhängig vom Geschlecht vererbt, Gene auf dem X-Chromosom führen zu geschlechtsabhängigen Mustern. Ob ein Allel dominant oder rezessiv wirkt, bestimmt, ob ein Allel für die Ausprägung genügt.',
    'Aus dem Erbgang ergeben sich die Risiken für Kinder und Geschwister. Deshalb ist die Kenntnis des Erbgangs Grundlage der genetischen Beratung.',
  ),
  hu.calc(
    'trisomie-chromosomen',
    'Ein Mensch mit Trisomie 21 hat in seinen Körperzellen ein Chromosom 21 zusätzlich zum normalen diploiden Satz. Wie viele Chromosomen enthält eine seiner Körperzellen?',
    47,
    'Chromosomen',
    '46 + 1 = 47',
    'Der normale Chromosomensatz des Menschen besteht aus 46 Chromosomen. Bei dieser Veränderung liegt eines davon dreimal vor.',
    'Trisomien entstehen, wenn bei der Bildung der Keimzellen Chromosomen nicht richtig verteilt werden. Im Karyogramm erkennt man die Abweichung an der Zahl der Chromosomen.',
  ),
  hu.multi(
    'beratung',
    'Welche Aussagen zur genetischen Beratung und Diagnostik treffen zu? Wähle alle zutreffenden aus.',
    [
      'Die Ergebnisse genetischer Untersuchungen sind besonders schützenswerte Daten.',
      'Jeder Mensch hat das Recht, bestimmte genetische Informationen über sich nicht erfahren zu müssen.',
      'Vor einer genetischen Untersuchung muss ausführlich aufgeklärt werden.',
    ],
    [
      'Arbeitgeber dürfen die Ergebnisse jederzeit anfordern.',
      'Aus einem Test lässt sich der Verlauf einer Krankheit immer genau vorhersagen.',
      'Eine genetische Beratung darf nur bei bereits erkrankten Personen erfolgen.',
    ],
    'Das Gendiagnostikgesetz regelt, wer wann genetisch untersuchen darf. Es soll die Selbstbestimmung schützen und vor Benachteiligung bewahren.',
    'Genetische Informationen betreffen nicht nur die untersuchte Person, sondern auch Verwandte. Deshalb sind Aufklärung, Einwilligung und Datenschutz besonders wichtig.',
  ),
  hu.cause(
    'sichelzell',
    'Das Sichelzell-Allel kommt in Malariagebieten häufig vor. Welche Folge hat der jeweilige Genotyp? Ordne zu. Eine Folge passt nicht.',
    [
      ['Homozygot für das Sichelzell-Allel (HbS/HbS)', 'Sichelzellanämie mit starken gesundheitlichen Problemen'],
      ['Heterozygot (HbA/HbS)', 'Meist symptomarm, in Malariagebieten Vorteil'],
      ['Homozygot für das normale Allel (HbA/HbA)', 'Normale Erythrocyten, aber höheres Malariarisiko'],
    ],
    ['Zusätzliches Chromosom 11 in jeder Körperzelle'],
    'Plasmodien, die Erreger der Malaria, befallen Erythrocyten. In heterozygoten Trägern verlaufen Infektionen oft milder.',
    'Ein Allel kann in einer Umwelt Nachteile und in einer anderen Vorteile bringen. Wenn der Heterozygote besser angepasst ist als beide Homozygoten, bleibt ein sonst nachteiliges Allel in der Bevölkerung erhalten.',
    { left: 'Genotyp', right: 'Folge' },
  ),
  hu.cloze(
    'str-begriff',
    'Ergänze den Satz zum genetischen Fingerabdruck.',
    'Als STR (short tandem repeats) bezeichnet man kurze Basenfolgen, die sich in der DNA mehrfach ___.',
    [['wiederholen', 'wiederholt', 'wiederholend']],
    'Die Zahl dieser Einheiten unterscheidet sich zwischen Menschen. Jeder Mensch besitzt dadurch ein individuelles Muster.',
    'STR-Bereiche kommen an vielen Stellen im Genom vor und liegen meist außerhalb von Genen. Ihre Länge wird mit der PCR vervielfältigt und anschließend aufgetrennt.',
  ),
  hu.punnett(
    'huntington-kreuzung',
    'Bei einem dominanten Erbgang erkrankt, wer mindestens ein dominantes Allel trägt. Dominante Erbkrankheiten treten häufig erst im Erwachsenenalter auf, wenn bereits Kinder geboren wurden.',
    {
      question: 'Ein Mann mit Chorea Huntington (heterozygot, Hh) und eine gesunde Frau (hh) bekommen Kinder. Erstelle das Kreuzungsschema.',
      parent1: 'Hh',
      parent2: 'hh',
      parentLabels: ['Vater (Hh)', 'Mutter (hh)'],
      solution: 'Hh, Hh, hh, hh',
      explanation: 'Der Vater bildet H- und h-Keimzellen, die Mutter nur h-Keimzellen. Die Hälfte der Kinder ist Hh und damit betroffen.',
    },
  ),
  hu.sort(
    'fingerabdruck-ablauf',
    'Ordne die Arbeitsschritte bei der Erstellung eines genetischen Fingerabdrucks in der Reihenfolge, in der sie ablaufen.',
    [
      'DNA wird aus einer Gewebe- oder Speichelprobe gewonnen',
      'Die STR-Abschnitte werden mit der PCR vervielfältigt',
      'Die Fragmente werden elektrophoretisch nach Länge getrennt',
      'Das Bandenmuster wird mit dem einer Vergleichsprobe verglichen',
    ],
    'Man braucht zuerst Erbsubstanz, dann genug Material zum Nachweis, danach eine Auftrennung und zuletzt den Vergleich. Fehler in einem Schritt wirken sich auf alle folgenden aus.',
    'Der genetische Fingerabdruck wird bei Vaterschaftsgutachten und in der Kriminaltechnik genutzt. Er wurde Mitte der 1980er-Jahre von Alec Jeffreys entwickelt.',
  ),
  hu.mc(
    'zwillinge',
    'Warum lassen sich eineiige Zwillinge mit dem genetischen Fingerabdruck in der Regel nicht unterscheiden?',
    'Sie entstehen aus derselben befruchteten Eizelle und besitzen praktisch dieselbe DNA',
    [
      'Sie haben zwar verschiedene Gene, aber dieselben nicht codierenden Bereiche',
      'Bei Zwillingen werden die STR-Bereiche bei der Entwicklung aneinander angeglichen',
      'Die Untersuchung funktioniert grundsätzlich nur bei nicht verwandten Personen',
    ],
    'Bei eineiigen Zwillingen teilt sich eine Zygote früh in zwei Zellgruppen, die sich getrennt weiterentwickeln. Nur sehr seltene spätere Veränderungen können Unterschiede erzeugen.',
    'Zweieiige Zwillinge entstehen dagegen aus zwei verschiedenen Eizellen. Sie unterscheiden sich genetisch wie normale Geschwister.',
  ),
)

// ═══ Gentherapie, Stammzellen und PID (bi-gk12-lb1-gentherapie) ═════════════

const gt = bank('gth', 'Wikipedia: Gentherapie', 'https://de.wikipedia.org/wiki/Gentherapie')

const GENTHERAPIE = gen(
  gt.sort(
    'ex-vivo',
    'Ordne die Schritte einer somatischen Gentherapie an Blutstammzellen (ex vivo) in der Reihenfolge, in der sie ablaufen.',
    [
      'Blutstammzellen werden dem Patienten entnommen',
      'Ein Vektor überträgt das intakte Gen in die Zellen im Labor',
      'Der Erfolg der Genübertragung wird geprüft und die Zellen werden vermehrt',
      'Die veränderten Zellen werden dem Patienten zurückgegeben',
    ],
    'Die Veränderung der Zellen findet außerhalb des Körpers statt, wo sie kontrolliert werden kann. Erst danach gelangen sie zurück in den Patienten.',
    'Bei Erkrankungen des blutbildenden Systems sind Stammzellen aus dem Knochenmark oder Blut gut zugänglich. Sie lassen sich im Labor behandeln und teilen sich nach der Rückgabe weiter.',
  ),
  gt.classify(
    'ex-in-vivo',
    'Gehört die Aussage zu einer Gentherapie ex vivo oder in vivo? Ordne zu.',
    ['Ex vivo', 'In vivo'],
    [
      ['Die Zellen werden entnommen, außerhalb des Körpers verändert und zurückgegeben', 0],
      ['Ein Virusvektor wird direkt in die Netzhaut des Auges gespritzt', 1],
      ['Der Erfolg der Genübertragung lässt sich vor der Rückgabe prüfen', 0],
      ['Der Vektor wird in Blut oder Gewebe eingebracht und muss die Zielzellen selbst finden', 1],
      ['Die genetische Veränderung erfolgt in einer Zellkultur', 0],
      ['Das Gen wird in Zellen eingebracht, die im Körper verbleiben', 1],
    ],
    'Ex vivo bedeutet außerhalb des lebenden Körpers, in vivo im lebenden Körper. Welche Möglichkeit sich anbietet, hängt davon ab, ob sich die Zielzellen entnehmen lassen.',
    'Bei Verfahren mit entnommenen Zellen kann man vor der Rückgabe kontrollieren, welche Zellen das Gen aufgenommen haben. Bei Eingriffen im Körper muss der Vektor die Zielzellen gezielt erreichen.',
  ),
  gt.mc(
    'retrovirus-risiko',
    'Bei frühen Gentherapien mit Retroviren als Vektoren trat bei einigen Patienten später Leukämie auf. Wie lässt sich das erklären?',
    'Das Gen wurde zufällig neben ein Gen eingebaut, das die Zellteilung steuert, und dieses wurde fehlreguliert',
    [
      'Die Viren vermehrten sich unkontrolliert im Blut und lösten eine neue Infektion aus',
      'Das übertragene Gen wurde in der Zelle immer in sein dominantes Gegenstück verwandelt',
      'Das Immunsystem bildete Antikörper, die das Erbgut der Blutzellen verändert haben',
    ],
    'Retroviren bauen ihr Erbgut an zufälligen Stellen in ein Chromosom ein. Landet es in der Nähe eines Gens für Wachstum und Teilung, kann dieses dauerhaft aktiviert werden.',
    'Der zufällige Einbau eines Vektors ins Genom ist ein bekanntes Risiko, das als Insertionsmutagenese bezeichnet wird. Neuere Vektoren werden so verändert, dass dieses Risiko kleiner ist.',
  ),
  gt.match(
    'stammzellen-potenz',
    'Welche Eigenschaft passt zu welcher Stammzellart? Ordne zu. Eine Eigenschaft passt zu keiner Zellart.',
    ['Frühe Furchungszellen der Zygote', 'Embryonale Stammzellen', 'Blutbildende Stammzellen des Knochenmarks', 'iPS-Zellen'],
    [
      'Können einen vollständigen Organismus bilden',
      'Stammen aus der inneren Zellmasse des frühen Embryos und können fast alle Zelltypen bilden',
      'Bilden vor allem die verschiedenen Blutzelltypen',
      'Entstehen durch Reprogrammierung aus Körperzellen',
    ],
    'Sie teilen sich nie und bilden nur Keimzellen',
    'Stammzellen werden nach ihrem Entwicklungspotenzial unterschieden. Je früher in der Entwicklung, desto mehr Zelltypen können sie bilden.',
    'Mit dem Alter einer Zelle in der Entwicklung nimmt ihr Potenzial ab. Reprogrammierung kann dieses Potenzial künstlich wieder erweitern.',
  ),
  gt.classify(
    'rechtslage',
    'Ist das Vorgehen nach deutschem Recht grundsätzlich erlaubt oder verboten? Ordne zu.',
    ['Grundsätzlich erlaubt', 'Verboten'],
    [
      ['Klonen eines Menschen', 1],
      ['Veränderung des Erbguts von Keimzellen mit dem Ziel der Vererbung', 1],
      ['Somatische Gentherapie nach arzneimittelrechtlicher Zulassung', 0],
      ['Forschung mit adulten Stammzellen', 0],
      ['Gewinnung embryonaler Stammzellen aus in Deutschland erzeugten Embryonen', 1],
      ['PID bei hohem Risiko einer schweren Erbkrankheit nach Beratung und Votum einer Ethikkommission', 0],
    ],
    'Das Embryonenschutzgesetz schützt menschliche Embryonen und Keimzellen. Behandlungen an Körperzellen eines geborenen Menschen unterliegen dagegen dem Arzneimittelrecht.',
    'Die rechtlichen Regeln unterscheiden zwischen dem Schutz von Embryonen und der Behandlung von Patienten. Die PID wurde 2011 mit einer Gesetzesänderung unter Auflagen zugelassen.',
  ),
  gt.text(
    'ips',
    'Wie nennt man Stammzellen, die aus ausdifferenzierten Körperzellen durch Reprogrammierung mit bestimmten Transkriptionsfaktoren gewonnen werden (Kurzform mit drei Buchstaben)?',
    ['iPS', 'iPS-Zellen', 'iPSC', 'induzierte pluripotente Stammzellen'],
    'iPS-Zellen',
    'Das Verfahren wurde 2006 entwickelt und mit dem Nobelpreis ausgezeichnet. Die Zellen verhalten sich ähnlich wie embryonale Stammzellen.',
    'Mit dem Verfahren lassen sich patienteneigene Stammzellen herstellen, ohne Embryonen zu verwenden. Die Zellen werden zur Forschung, Wirkstoffprüfung und Zelltherapie untersucht.',
  ),
  gt.mc(
    'pid',
    'Wodurch unterscheidet sich die Präimplantationsdiagnostik (PID) von der Pränataldiagnostik?',
    'Die PID untersucht Zellen eines im Reagenzglas erzeugten Embryos, bevor dieser in die Gebärmutter übertragen wird',
    [
      'Die PID untersucht Fruchtwasser einer bereits eingetretenen Schwangerschaft auf Chromosomenfehler',
      'Die PID ist ein Bluttest bei der Mutter, der ab der zehnten Woche möglich ist',
      'Die PID untersucht Zellen des Mutterkuchens nach der Einnistung des Embryos',
    ],
    'Die Untersuchung findet vor der Einpflanzung in die Gebärmutter statt. Sie ist nur nach künstlicher Befruchtung im Labor möglich.',
    'Die PID erlaubt es, einen Embryo vor der Schwangerschaft auf eine bestimmte Erbkrankheit zu testen. Dafür wird meist eine einzelne Zelle aus dem frühen Embryo entnommen.',
  ),
  gt.cause(
    'ada-scid',
    'Beim Immundefekt ADA-SCID (autosomaler Gendefekt eines Enzyms) kann eine Gentherapie helfen. Ordne jeder Ausgangslage die Folge zu. Eine Folge passt nicht.',
    [
      ['Das Gen für das Enzym ADA ist defekt', 'Giftige Stoffwechselprodukte schädigen Lymphocyten'],
      ['Ein intaktes ADA-Gen gelangt in Blutstammzellen', 'Die Zellen bilden das Enzym und der Immundefekt wird gemildert'],
      ['Die behandelten Stammzellen teilen sich im Knochenmark', 'Die Tochterzellen tragen das übertragene Gen ebenfalls'],
    ],
    ['Das übertragene Gen wird an die Kinder des Patienten vererbt'],
    'Ohne das Enzym reichern sich Stoffe an, die vor allem Zellen der Immunabwehr schädigen. Stammzellen teilen sich und geben dabei ihr Erbgut an die Tochterzellen weiter.',
    'Erste klinische Versuche zur Gentherapie wurden an Patienten mit diesem Immundefekt durchgeführt. Die Behandlung wirkt in Körperzellen und wird nicht an Nachkommen vererbt.',
    { left: 'Ausgangslage', right: 'Folge' },
  ),
  gt.calc(
    'transduktionsrate',
    'Bei einer Gentherapie werden 10 Millionen Blutstammzellen mit einem Vektor behandelt. Anschließend tragen 4 Millionen Zellen das neue Gen (Werte in dieser Aufgabe gegeben). Wie hoch ist der Anteil der erfolgreich veränderten Zellen in Prozent?',
    40,
    '%',
    '4 : 10 = 0,4 = 40 %',
    'Der Anteil ist die Zahl der veränderten Zellen geteilt durch alle behandelten Zellen. 4 Millionen von 10 Millionen entsprechen vier Zehnteln.',
    'Der Anteil erfolgreich veränderter Zellen ist ein Maß für die Wirksamkeit eines Vektors. Er entscheidet mit darüber, ob die Therapie ausreichend wirkt.',
  ),
  gt.multi(
    'gentherapie-aussagen',
    'Welche Aussagen zur somatischen Gentherapie treffen zu? Wähle alle zutreffenden aus.',
    [
      'Das übertragene Gen wird nicht an die Kinder des Patienten weitergegeben.',
      'Als Vektoren werden häufig veränderte Viren genutzt.',
      'Die Therapie setzt voraus, dass der Gendefekt durch ein intaktes Gen ausgeglichen werden kann.',
    ],
    [
      'Das defekte Gen wird bei den Verfahren der ersten Generation aus dem Chromosom entfernt.',
      'Alle Erbkrankheiten lassen sich auf diese Weise vollständig heilen.',
      'Die Veränderung betrifft immer alle Zellen des Körpers.',
    ],
    'Die meisten Verfahren ergänzen eine funktionsfähige Kopie des Gens, ohne das defekte Gen zu ersetzen. Wegen der Behandlung von Körperzellen betrifft die Veränderung nur bestimmte Gewebe.',
    'Die Gentherapie ist eine Behandlung auf der Ebene der Gene und keine Veränderung der gesamten Erbanlage. Sie eignet sich vor allem bei Krankheiten, die durch den Ausfall eines einzelnen Gens entstehen.',
  ),
  gt.classify(
    'pid-argumente',
    'Spricht das Argument eher für oder eher gegen die Zulassung der PID? Ordne zu.',
    ['Spricht dafür', 'Spricht dagegen'],
    [
      ['Eltern könnte ein schwer krankes Kind erspart bleiben', 0],
      ['Eine Auswahl nach Merkmalen könnte Menschen mit Behinderung abwerten', 1],
      ['Die Entscheidung über die Familienplanung liegt bei den betroffenen Eltern', 0],
      ['Die Grenze zwischen schwerer Krankheit und Wunsch lässt sich schwer ziehen', 1],
      ['Ein späterer Schwangerschaftsabbruch könnte vermieden werden', 0],
      ['Embryonen besitzen von Beginn an Würde, die eine Auswahl ausschließt', 1],
    ],
    'Bei der Bewertung stehen mehrere Werte gegeneinander, etwa das Leid betroffener Familien und der Schutz des frühen Lebens. Die Argumente lassen sich nach ihrer Richtung ordnen.',
    'Für die Beurteilung der PID gibt es sachliche und ethische Gesichtspunkte. In der Debatte gewichten Menschen die Werte unterschiedlich.',
  ),
  gt.cloze(
    'soma-keim',
    'Ergänze den Satz zur Gentherapie.',
    'Bei der somatischen Gentherapie werden nur ___ verändert, deshalb wird die Veränderung nicht an die Nachkommen vererbt.',
    [['Körperzellen', 'somatische Zellen', 'Körperzelle']],
    'Keimzellen werden nicht behandelt. Daher bleibt die Wirkung auf die behandelte Person beschränkt.',
    'Somatisch bedeutet körperlich. Die Gentherapie kann nur dann an die nächste Generation weitergegeben werden, wenn Keimzellen oder frühe Embryonen verändert werden.',
  ),
  gt.mc(
    'stammzell-ziel',
    'Warum werden bei Erkrankungen des Blutes häufig Blutstammzellen und nicht reife Blutzellen gentherapeutisch behandelt?',
    'Stammzellen teilen sich weiter und geben das übertragene Gen an alle Tochterzellen weiter',
    [
      'Reife Blutzellen sind nicht in der Lage, ein fremdes Gen aufzunehmen',
      'Blutstammzellen besitzen im Gegensatz zu allen anderen Zellen Plasmide',
      'Reife Blutzellen lassen sich nicht aus dem Körper entnehmen',
    ],
    'Reife Blutzellen leben nur begrenzte Zeit und teilen sich meist nicht mehr. Wird ein Gen nur in solche Zellen eingebracht, geht die Wirkung mit ihnen verloren.',
    'Für eine dauerhafte Wirkung muss das Gen in Zellen gelangen, die sich selbst erneuern. Stammzellen im Knochenmark bilden das ganze Leben lang neue Blutzellen.',
  ),
  gt.sort(
    'differenzierung',
    'Ordne diese Zellen nach ihrem Entwicklungspotenzial, die Zelle mit dem größten Potenzial zuerst.',
    [
      'Befruchtete Eizelle (Zygote)',
      'Zelle der inneren Zellmasse der Blastocyste',
      'Blutbildende Stammzelle im Knochenmark',
      'Reifer Erythrocyt',
    ],
    'Mit jeder Differenzierung wird das Spektrum möglicher Zelltypen kleiner. Am Ende steht eine Zelle, die sich nicht mehr verändert.',
    'Die Zygote kann einen ganzen Organismus bilden, spätere Zellen werden zunehmend festgelegt. Ein reifer Erythrocyt hat sogar den Zellkern verloren.',
  ),
  gt.pedigree(
    'xscid',
    'Entscheidend ist, ob das Merkmal bei Söhnen und Töchtern gleich häufig auftritt. Auch die Frage, von welchem Elternteil ein Sohn sein X-Chromosom erhält, grenzt die Möglichkeiten ein.',
    {
      question: 'Die Abbildung zeigt eine Familie mit einem schweren Immundefekt (X-SCID). I-1 ist reinerbig gesund. Bestimme den Erbgang und markiere die entscheidenden Personen.',
      persons: [
        { id: 'I-1', sex: 'm', affected: false, homozygous: true },
        { id: 'I-2', sex: 'f', affected: false },
        { id: 'II-1', sex: 'm', affected: true, father: 'I-1', mother: 'I-2' },
        { id: 'II-2', sex: 'm', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'II-3', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
      ],
      inheritance: 'xr',
      ask: ['mode'],
      reason: true,
      trait: 'X-SCID',
      solution: 'X-chromosomal-rezessiv',
      explanation: 'Gesunde Eltern haben einen betroffenen Sohn, der Vater ist reinerbig gesund. Ein autosomal-rezessives Merkmal wäre dann nicht möglich, die Mutter muss Überträgerin eines X-chromosomalen Allels sein.',
    },
  ),
  gt.text(
    'vektor',
    'Wie nennt man ein Transportmittel, etwa ein verändertes Virus, das ein Gen in eine Zielzelle einbringt?',
    ['Vektor', 'Genfähre', 'Gen-Vektor', 'Genvektor'],
    'Vektor (Genfähre)',
    'Der Überträger muss die Zielzellen erreichen und das Gen zuverlässig abgeben. Dafür werden die krankmachenden Anteile von Viren entfernt.',
    'Für die Gentherapie sind Viren attraktiv, weil sie sich in der Evolution auf das Einschleusen von Erbgut spezialisiert haben. Man ersetzt ihr eigenes Erbgut durch das therapeutische Gen.',
  ),
)

// ═══ Mendel-Regeln und Erbgänge (bi-gk12-lb1-mendel) ═════════════════════════

const me = bank('men', 'Wikipedia: Mendelsche Regeln', 'https://de.wikipedia.org/wiki/Mendelsche_Regeln')

const MENDEL = gen(
  me.punnett(
    'dihybrid-grid',
    'Bei zwei Merkmalen, deren Gene auf verschiedenen Chromosomen liegen, werden die Allele unabhängig voneinander auf die Keimzellen verteilt. Ein Doppelmischerbiger bildet vier gleich häufige Keimzelltypen.',
    {
      question: 'Zwei Erbsenpflanzen mit dem Genotyp AaBb (A = gelb, B = rund) werden gekreuzt. Ergänze die Genotypen der Nachkommen im Kreuzungsschema.',
      parent1: 'AaBb',
      parent2: 'AaBb',
      mode: 'grid',
      givenCells: [0, 5, 10, 15, 3, 12],
      solution: '9 : 3 : 3 : 1 (gelb-rund : gelb-kantig : grün-rund : grün-kantig)',
      explanation: 'Vier Keimzelltypen je Elter ergeben 16 gleich wahrscheinliche Kombinationen. Daraus folgen neun verschiedene Genotypen und vier Phänotypen.',
    },
  ),
  me.punnett(
    'dihybrid-gameten',
    'Beim Bilden der Keimzellen werden die Chromosomenpaare getrennt. Die Allele verschiedener Gene verteilen sich unabhängig, wenn die Gene auf verschiedenen Chromosomen liegen.',
    {
      question: 'Eine Erbsenpflanze hat den Genotyp AaBb. Bestimme die möglichen Keimzellen und trage sie in das Kreuzungsschema ein.',
      parent1: 'AaBb',
      parent2: 'AaBb',
      mode: 'gametes',
      solution: 'AB, Ab, aB, ab',
      explanation: 'Jede Keimzelle erhält aus jedem Chromosomenpaar eines der beiden Chromosomen. Bei zwei unabhängigen Genen entstehen vier gleich häufige Kombinationen.',
    },
  ),
  me.punnett(
    'blutgruppen',
    'Das AB0-System hat mehrere Allele. A und B wirken nebeneinander (kodominant), 0 wird von beiden überdeckt.',
    {
      question: 'Ein Elternteil hat die Blutgruppe A (Genotyp A0), das andere die Blutgruppe B (Genotyp B0). Erstelle das Kreuzungsschema.',
      parent1: 'Ao',
      parent2: 'Bo',
      parentLabels: ['Blutgruppe A', 'Blutgruppe B'],
      solution: 'AB, Ao, Bo, oo',
      explanation: 'Das Kind kann alle vier Blutgruppen haben: AB, A, B oder 0. Jede Möglichkeit ist gleich wahrscheinlich.',
    },
  ),
  me.punnett(
    'x-gebunden',
    'Bei X-chromosomalen Genen ist das Geschlecht des Kindes entscheidend. Töchter erhalten von beiden Eltern ein X-Chromosom, Söhne vom Vater das Y-Chromosom.',
    {
      question: 'Eine reinerbig gesunde Frau (XAXA) und ein Mann mit einem X-chromosomal-rezessiven Merkmal (XaY) bekommen Kinder. Ergänze die Genotypen der Kinder im Kreuzungsschema.',
      parent1: 'XAXA',
      parent2: 'XaY',
      xLinked: true,
      mode: 'grid',
      solution: 'XAXa, XAY, XAXa, XAY',
      explanation: 'Alle Töchter erben vom Vater das Allel Xa und sind gesunde Überträgerinnen. Alle Söhne erhalten von der Mutter ein XA und sind gesund.',
    },
  ),
  me.ratio(
    'dihybrid-verhaeltnis',
    'Erbsenpflanzen mit dem Genotyp AaBb (A = gelb, B = rund, beide dominant) werden gekreuzt. Gib das erwartete Verhältnis der Phänotypen gelb-rund : gelb-kantig : grün-rund : grün-kantig an.',
    ['9 : 3 : 3 : 1', '9:3:3:1'],
    'Die Phänotypen mit zwei dominanten Merkmalen sind am häufigsten, der Phänotyp mit zwei rezessiven am seltensten. Das Verhältnis ergibt sich aus den 16 Kästchen des Kreuzungsschemas.',
    'Das Verhältnis der Phänotypen bei einer Dihybridkreuzung folgt aus den Kombinationen der Keimzellen. Wichtig ist die Unterscheidung zwischen Genotyp- und Phänotypverhältnis.',
  ),
  me.ratio(
    'dihybrid-test',
    'Eine gelb-runde Erbsenpflanze mit dem Genotyp AaBb wird mit einer grün-kantigen Pflanze (aabb) gekreuzt. Gib das erwartete Verhältnis gelb-rund : gelb-kantig : grün-rund : grün-kantig an.',
    ['1 : 1 : 1 : 1', '1:1:1:1'],
    'Die Pflanze aabb bildet nur eine Sorte Keimzellen, nämlich ab. Das Spektrum der Nachkommen spiegelt daher die vier Keimzelltypen der anderen Pflanze wider.',
    'Eine Rückkreuzung mit dem doppelt rezessiven Partner zeigt direkt, welche Keimzellen das andere Elternteil bildet. Sie wird deshalb zur Prüfung unbekannter Genotypen eingesetzt.',
  ),
  me.calc(
    'f2-erwartung',
    'Aus der Kreuzung von AaBb × AaBb gehen 1600 Pflanzen hervor (Zahl in dieser Aufgabe gegeben). Wie viele davon erwartet man mit dem Phänotyp grün-kantig (aabb)?',
    100,
    'Pflanzen',
    '1600 : 16 = 100',
    'Der Phänotyp mit zwei rezessiven Merkmalen entspricht einem von 16 Feldern des Kreuzungsschemas. Deshalb teilt man die Gesamtzahl durch 16.',
    'Mit dem Kreuzungsschema lassen sich Erwartungswerte für Nachkommenzahlen berechnen. Echte Zahlen weichen wegen des Zufalls meist etwas ab.',
  ),
  me.calc(
    'zwei-kinder',
    'Beide Eltern sind Überträger einer autosomal-rezessiven Krankheit (Aa). Wie groß ist die Wahrscheinlichkeit in Prozent, dass zwei nacheinander geborene Kinder beide erkranken?',
    6.25,
    '%',
    '1/4 · 1/4 = 1/16 = 6,25 %',
    'Für jedes Kind beträgt das Risiko ein Viertel. Die Geburten sind voneinander unabhängig, die Wahrscheinlichkeiten werden multipliziert.',
    'Bei unabhängigen Ereignissen multipliziert man die Einzelwahrscheinlichkeiten. Der Zufall hat kein Gedächtnis: Ein krankes erstes Kind verändert das Risiko des zweiten nicht.',
  ),
  me.match(
    'regeln',
    'Welche Mendelsche Regel wird beschrieben? Ordne zu. Eine Beschreibung passt zu keiner Regel.',
    ['Uniformitätsregel', 'Spaltungsregel', 'Unabhängigkeitsregel'],
    [
      'Die Nachkommen der ersten Tochtergeneration sind untereinander gleich, wenn die Eltern reinerbig sind',
      'In der zweiten Tochtergeneration treten die Merkmale der Eltern wieder auf',
      'Die Allele verschiedener Gene werden unabhängig voneinander kombiniert',
    ],
    'Die Gene verschiedener Merkmale werden immer gemeinsam vererbt',
    'Mendel formulierte seine Regeln anhand von Kreuzungsversuchen an Erbsen. Heute weiß man, dass sie für Gene auf verschiedenen Chromosomen gelten.',
    'Die drei Regeln beschreiben, wie Allele von Generation zu Generation weitergegeben werden. Sie gelten nur für nicht gekoppelte Gene.',
  ),
  me.classify(
    'erbgangsart',
    'Zu welcher Art der Allelwirkung gehört das Beispiel? Ordne zu.',
    ['Dominant-rezessiv', 'Intermediär', 'Kodominant'],
    [
      ['Rosa Blüten bei der Kreuzung roter und weißer Wunderblumen', 1],
      ['Blutgruppe AB mit beiden Merkmalen auf den Erythrocyten', 2],
      ['Gelbe Erbsen bei Aa', 0],
      ['Rosa Blüten beim Löwenmäulchen aus einer roten und einer weißen Pflanze', 1],
      ['Beide Hämoglobine A und S werden bei HbA/HbS gebildet', 2],
      ['Runde Samen bei Bb', 0],
    ],
    'Dominante Allele überdecken rezessive vollständig. Bei intermediärer Wirkung entsteht eine Mischform, bei Kodominanz sind beide Allelprodukte gleichzeitig vorhanden.',
    'Die Beschreibung eines Erbgangs hängt davon ab, wie die Allele eines Gens im Phänotyp zusammenwirken. Der Genotyp bleibt dabei dieselbe Kombination zweier Allele.',
  ),
  me.mc(
    'testkreuzung-schluss',
    'Eine gelbe Erbsenpflanze (G dominant) wird mit einer grünen (gg) gekreuzt. Von den Nachkommen sind etwa die Hälfte gelb und die Hälfte grün. Welcher Genotyp hat die gelbe Elternpflanze?',
    'Gg, denn sie bildet zu gleichen Teilen G- und g-Keimzellen',
    [
      'GG, denn sie bildet nur G-Keimzellen und alle Nachkommen sind gelb',
      'gg, denn sie ist reinerbig und alle Nachkommen sind grün',
      'Gg, denn sie bildet nur die rezessiven Keimzellen für die grünen Nachkommen',
    ],
    'Die grüne Pflanze steuert nur g bei. Grüne Nachkommen entstehen, wenn auch die andere Elternpflanze ein g weitergibt.',
    'Aus den Nachkommen einer Kreuzung mit einem rezessiven Partner kann man auf die Keimzellen des anderen Elternteils schließen. Dazu vergleicht man das Zahlenverhältnis der Phänotypen.',
  ),
  me.sort(
    'versuchsablauf',
    'Ordne die Schritte von Mendels Kreuzungsversuch mit Erbsen in der Reihenfolge, in der sie ablaufen.',
    [
      'Reinerbige Elternpflanzen (P), die sich in einem Merkmal unterscheiden, werden gekreuzt',
      'Die Nachkommen der F1-Generation werden beobachtet und sind einheitlich',
      'Die F1-Pflanzen werden untereinander gekreuzt',
      'In der F2-Generation werden die Merkmale ausgezählt und das Verhältnis wird bestimmt',
    ],
    'Man benötigt zuerst reinerbige Ausgangslinien, bevor die erste Tochtergeneration entsteht. Erst aus dieser lässt sich die zweite Tochtergeneration gewinnen.',
    'Mendel arbeitete mit Pflanzenlinien, die über viele Generationen immer dieselben Merkmale zeigten. Er zählte große Mengen an Nachkommen und wertete sie mathematisch aus.',
  ),
  me.text(
    'mischerbig',
    'Wie nennt man einen Organismus, der für ein Gen zwei verschiedene Allele trägt, zum Beispiel Aa?',
    ['heterozygot', 'mischerbig', 'Heterozygote', 'Heterozygot'],
    'heterozygot (mischerbig)',
    'Das Gegenstück dazu ist ein Organismus mit zwei gleichen Allelen. Heterozygote bilden zwei verschiedene Sorten von Keimzellen.',
    'Bei einem Gen mit zwei Allelen gibt es drei mögliche Kombinationen: zwei mit gleichen Allelen und eine mit verschiedenen. Der gesuchte Begriff beschreibt den Genotyp, nicht das Aussehen.',
  ),
  me.multi(
    'regeln-gelten',
    'Wann lassen sich die Mendelschen Regeln anwenden? Wähle alle zutreffenden Bedingungen aus.',
    [
      'Die untersuchten Gene liegen auf verschiedenen Chromosomen.',
      'Die Elternpflanzen sind in den betrachteten Merkmalen reinerbig.',
      'Die Zahl der untersuchten Nachkommen ist groß genug.',
    ],
    [
      'Die untersuchten Gene liegen dicht beieinander auf demselben Chromosom.',
      'Das Merkmal wird nur von Umweltfaktoren bestimmt.',
      'Die Eltern gehören zu verschiedenen Arten.',
    ],
    'Liegen Gene nah beieinander, werden sie meist gemeinsam vererbt. Kleine Nachkommenzahlen weichen durch Zufall stärker von den erwarteten Verhältnissen ab.',
    'Die Verhältnisse wie 3 : 1 sind Wahrscheinlichkeitsaussagen. Sie stimmen umso besser, je mehr Nachkommen ausgezählt werden.',
  ),
  me.cloze(
    'geno-phaeno',
    'Ergänze den Satz zu den Begriffen der Genetik.',
    'Das Erscheinungsbild eines Organismus nennt man ___, die Kombination seiner Allele ___.',
    [['Phänotyp', 'Phaenotyp'], ['Genotyp']],
    'Der Phänotyp ergibt sich aus dem Genotyp und der Umwelt. Gleiche Phänotypen können aus verschiedenen Genotypen entstehen.',
    'Die beiden Begriffe trennen, was man sieht, von dem, was in den Genen festgelegt ist. Das Kreuzungsschema liefert Aussagen über beide Ebenen.',
  ),
)

// ═══ Molekularbiologie der Vererbung (bi-gk12-lb1-molekular) ═════════════════

const mo = bank('mol', 'Wikipedia: Polymerase-Kettenreaktion', 'https://de.wikipedia.org/wiki/Polymerase-Kettenreaktion')

const MOLEKULAR = gen(
  mo.curve(
    'pcr-kurve',
    'Bei einer idealisierten PCR verdoppelt sich in jedem Zyklus die Zahl der Kopien des Zielabschnitts. Trägt man die Kopienzahl gegen die Zyklenzahl auf, ergibt sich eine typische Kurvenform.',
    {
      question: 'Eine PCR beginnt mit einer einzelnen Matrize. Zeichne die Zahl der Kopien in Abhängigkeit von der Zahl der Zyklen (ideale Verdopplung).',
      xAxis: { min: 0, max: 6, step: 1, label: 'Zahl der Zyklen' },
      yAxis: { min: 0, max: 70, step: 10, label: 'Zahl der Kopien' },
      target: { type: 'samples', points: Array.from({ length: 13 }, (_, i) => [i / 2, Math.round(2 ** (i / 2) * 1000) / 1000] as [number, number]) },
      tolerance: { abs: 6 },
      keyXs: [4, 5, 6],
      features: [{ type: 'passesThrough', x: 0, y: 1, tolY: 4 }],
      solution: 'Eine Kurve, die immer steiler ansteigt: 1, 2, 4, 8, 16, 32, 64 Kopien nach 0 bis 6 Zyklen.',
      explanation: 'Die Zahl der Kopien verdoppelt sich je Zyklus. Daher wächst sie exponentiell, die Kurve steigt immer steiler.',
    },
  ),
  mo.text(
    'sanger-ablesen',
    'Bei einer Sequenzierung nach Sanger enden die neu gebildeten Fragmente, nach Länge von kurz nach lang geordnet, auf die Basen A, T, G, G, C, A (in dieser Aufgabe gegeben). Wie lautet die Basenfolge des Matrizenstrangs, von 3′ nach 5′ gelesen?',
    ['TACCGT', 'T A C C G T', '3′-TACCGT-5′', "3'-TACCGT-5'"],
    'TACCGT',
    'Das kürzeste Fragment zeigt die erste neu eingebaute Base. Die neue Sequenz von 5′ nach 3′ lautet ATGGCA. Die Matrize ist dazu komplementär.',
    'Bei der Auswertung liest man die Fragmente der Länge nach. Der Matrizenstrang ist komplementär zum neu gebildeten Strang.',
  ),
  mo.calc(
    'fragmentlaenge',
    'Ein lineares DNA-Molekül ist 4800 bp lang. Ein Restriktionsenzym schneidet bei 1000 bp und bei 3300 bp, gemessen vom linken Ende (Werte in dieser Aufgabe gegeben). Wie lang ist das mittlere der drei Fragmente?',
    2300,
    'bp',
    '3300 − 1000 = 2300 bp (die äußeren Fragmente: 1000 bp und 1500 bp)',
    'Ein linearer Strang mit zwei Schnitten zerfällt in drei Stücke. Das mittlere Stück liegt zwischen beiden Schnittstellen.',
    'Aus den Schnittstellen lassen sich die Fragmentlängen berechnen. Mit der Gelelektrophorese kann man sie mit Größenstandards vergleichen und so Schnittstellen auf einem DNA-Stück kartieren.',
  ),
  mo.match(
    'methoden-ergebnis',
    'Welche Methode liefert welches Ergebnis? Ordne zu. Ein Ergebnis passt zu keiner Methode.',
    ['PCR', 'Gelelektrophorese', 'Sanger-Sequenzierung', 'DNA-Hybridisierung mit Sonde'],
    [
      'Millionenfache Kopien eines ausgewählten Abschnitts',
      'Auftrennung von Fragmenten nach ihrer Länge',
      'Reihenfolge der Basen eines Abschnitts',
      'Nachweis einer bestimmten Basenfolge in einer Probe',
    ],
    'Herstellung eines Proteins aus einer mRNA',
    'Die Methoden der Molekulargenetik ergänzen sich. Man kombiniert sie je nach Frage zu einem Arbeitsablauf.',
    'Zum Nachweis eines Gens vervielfältigt man oft zuerst den Abschnitt. Danach trennt man die Produkte auf und prüft sie mit einer Sonde oder durch Sequenzierung.',
  ),
  mo.cause(
    'crispr-bauteile',
    'Mit dem CRISPR/Cas9-System lässt sich DNA an einer gewählten Stelle verändern. Ordne jedem Bauteil oder Schritt seine Wirkung zu. Eine Wirkung passt nicht.',
    [
      ['Guide-RNA mit etwa 20 Nukleotiden', 'Findet die Zielsequenz durch Basenpaarung'],
      ['Cas9-Enzym', 'Schneidet beide Stränge der DNA an der Zielstelle'],
      ['Fehlerhafte Reparatur des Schnitts durch die Zelle', 'Das Gen wird häufig ausgeschaltet'],
      ['Zugabe einer passenden Reparaturvorlage', 'Eine gewünschte Sequenz kann an der Schnittstelle eingebaut werden'],
    ],
    ['Cas9 bildet das Zielprotein selbst'],
    'Die Guide-RNA bestimmt, wo geschnitten wird, das Enzym führt den Schnitt aus. Wie der Schnitt repariert wird, entscheidet über das Ergebnis.',
    'Das System wurde aus einem Abwehrmechanismus von Bakterien entwickelt. Für die Entdeckung wurde 2020 der Nobelpreis für Chemie vergeben.',
    { left: 'Bauteil oder Schritt', right: 'Wirkung' },
  ),
  mo.mc(
    'crispr-herkunft',
    'Woher stammt das CRISPR/Cas9-System ursprünglich?',
    'Aus der Abwehr von Bakterien gegen eindringende Viren (Bakteriophagen)',
    [
      'Aus dem Immunsystem des Menschen als Teil der spezifischen Abwehr',
      'Aus Pflanzen, die damit Schädlingsfraß verhindern',
      'Aus Viren, die damit das Erbgut ihrer Wirtszellen verändern',
    ],
    'Bakterien speichern Abschnitte fremder Viren-DNA und erkennen damit wiederkehrende Angreifer. Ein Enzym zerschneidet dann das fremde Erbgut.',
    'Viele Werkzeuge der Gentechnik gehen auf natürliche Mechanismen einzelliger Lebewesen zurück. Man hat sie isoliert und für die Forschung angepasst.',
  ),
  mo.sort(
    'crispr-ablauf',
    'Ordne die Schritte eines CRISPR/Cas9-Eingriffs in einer Zelle in der Reihenfolge, in der sie ablaufen.',
    [
      'Eine Guide-RNA wird passend zur Zielsequenz entworfen',
      'Guide-RNA und Cas9 werden in die Zelle gebracht',
      'Die Guide-RNA lagert sich an die Zielsequenz an und Cas9 schneidet beide Stränge',
      'Die Zelle repariert den Bruch und die Sequenz ist verändert',
    ],
    'Ohne passende Guide-RNA findet das Enzym die Zielstelle nicht. Erst nach dem Schnitt setzen die Reparaturmechanismen der Zelle ein.',
    'Die Veränderung entsteht nicht durch das Enzym allein, sondern durch die zelleigene Reparatur. Deshalb sind die Ergebnisse nicht immer vorhersagbar.',
  ),
  mo.multi(
    'hybridisierung-aussagen',
    'Welche Aussagen zur DNA-Hybridisierung treffen zu? Wähle alle zutreffenden aus.',
    [
      'Die Sonde ist einzelsträngig und trägt eine Markierung.',
      'Die Probe-DNA muss vor der Anlagerung der Sonde in Einzelstränge getrennt sein.',
      'Je ähnlicher die Basenfolge der Sonde der Zielsequenz ist, desto stabiler ist die Bindung.',
    ],
    [
      'Die Sonde muss die gleiche Basenfolge wie die Zielsequenz haben.',
      'Die Sonde schneidet die Probe-DNA in Fragmente.',
      'Die Markierung verändert die Basenfolge der Sonde.',
    ],
    'Basenpaarung funktioniert nur zwischen komplementären Abschnitten. Eine Bindung macht sich durch die Markierung bemerkbar.',
    'Bei der Hybridisierung entstehen Doppelstränge aus zwei verschiedenen Molekülen. Das Verfahren wird beim Southern Blot und beim DNA-Chip genutzt.',
  ),
  mo.mc(
    'taq',
    'Warum verwendet man bei der PCR die Polymerase aus dem Bakterium Thermus aquaticus?',
    'Sie bleibt bei 95 °C funktionsfähig und muss nicht nach jedem Zyklus erneuert werden',
    [
      'Sie arbeitet bei niedrigen Temperaturen und trennt die DNA-Stränge ohne Hitze',
      'Sie baut ausschließlich RNA-Primer ein und ersetzt deshalb die Ligase',
      'Sie schneidet die DNA an der gewünschten Stelle und erspart die Primer',
    ],
    'Die meisten Enzyme denaturieren bei hohen Temperaturen. Das Bakterium lebt in heißen Quellen, seine Enzyme sind darauf eingestellt.',
    'Die Entdeckung eines hitzestabilen Enzyms machte die Automatisierung der PCR möglich. Ohne ein solches Enzym müsste man nach jedem Erhitzen neu Enzym zugeben.',
  ),
  mo.seq(
    'primer',
    'Ein Primer muss an die Zielsequenz binden. Dafür müssen seine Basen zu denen der Matrize passen, Base für Base.',
    {
      question: 'Entwirf einen Primer, der Base für Base an diesen Matrizenabschnitt bindet. Ergänze den komplementären Strang.',
      mode: 'complement',
      sequence: 'ATGCCGTAGCTA',
      solution: 'TACGGCATCGAT',
      explanation: 'Jeder Base der Matrize wird die komplementäre Base gegenübergestellt: A mit T und G mit C.',
    },
  ),
  mo.calc(
    'zyklenzahl',
    'Wie viele Zyklen sind in einer idealen PCR mindestens nötig, damit aus einer Matrize mehr als 1000 Kopien entstehen?',
    10,
    'Zyklen',
    '2⁹ = 512 (zu wenig), 2¹⁰ = 1024 (reicht)',
    'Man probiert nacheinander die Zweierpotenzen: Nach 9 Zyklen liegen 512 Kopien vor, das genügt nicht. Ein weiterer Zyklus verdoppelt die Zahl.',
    'In der Praxis genügt eine Menge, die sich nachweisen lässt. Typisch sind 25 bis 35 Zyklen.',
  ),
  mo.text(
    'southern',
    'Wie heißt das Verfahren, bei dem man DNA-Fragmente nach der Gelelektrophorese auf eine Membran überträgt und mit einer markierten Sonde nachweist?',
    ['Southern-Blot', 'Southern Blot', 'Southern-Blotting', 'Southern Blotting'],
    'Southern-Blot',
    'Das Verfahren ist nach seinem Entwickler benannt. Zuerst wird das Gel auf eine Trägermembran übertragen, dann gibt man die Sonde zu.',
    'Mit dem Blot-Verfahren findet man bestimmte Fragmente in einem Gemisch vieler Fragmente. Sein RNA- und Protein-Gegenstück trägt scherzhaft andere Himmelsrichtungen im Namen.',
  ),
  mo.cause(
    'pcr-kontrolle',
    'Bei einer PCR werden Kontrollen mitgeführt. Ordne jedem Befund die wahrscheinlichste Ursache zu. Eine Ursache passt nicht.',
    [
      ['Die Negativkontrolle ohne Matrize zeigt eine Bande', 'Reagenzien oder Geräte sind mit DNA verunreinigt'],
      ['Die Probe zeigt keine Bande, die Positivkontrolle schon', 'Die Probe enthält kaum Zielmatrize oder störende Stoffe'],
      ['Es treten zusätzliche unerwartete Banden auf', 'Primer binden auch an andere Stellen der DNA'],
    ],
    ['Die Taq-Polymerase wurde zu stark vermehrt'],
    'Negativkontrollen decken Verunreinigungen auf, Positivkontrollen zeigen, ob die Reaktion grundsätzlich funktioniert. Bei zusätzlichen Banden bindet ein Primer an mehr als eine Stelle.',
    'Weil die PCR schon winzige DNA-Mengen vervielfältigt, ist Sauberkeit besonders wichtig. Kontrollen machen Fehlerquellen sichtbar und bestimmen die Aussagekraft des Ergebnisses.',
    { left: 'Befund', right: 'Ursache' },
  ),
  mo.classify(
    'enzym-herkunft',
    'Stammt das Werkzeug ursprünglich aus Bakterien oder aus anderen Organismen? Ordne zu.',
    ['Aus Bakterien', 'Aus anderen Organismen'],
    [
      ['EcoRI (Restriktionsenzym)', 0],
      ['Taq-Polymerase', 0],
      ['Cas9', 0],
      ['GFP (grün fluoreszierendes Protein)', 1],
      ['Reverse Transkriptase (aus Retroviren)', 1],
      ['Insulin-Gen des Menschen', 1],
    ],
    'Viele der Werkzeuge wurden in Bakterien entdeckt, wo sie Abwehr, Vermehrung oder Anpassung dienen. Andere stammen aus Viren oder Tieren.',
    'Die Gentechnik nutzt Moleküle aus verschiedenen Quellen. Ihre Eigenschaften sind durch ihre Aufgabe in den Ursprungsorganismen bestimmt.',
  ),
  mo.text(
    'reverse-transkriptase',
    'Wie heißt das Enzym, das eine RNA in einen komplementären DNA-Strang umschreibt, zum Beispiel bei der Herstellung von cDNA?',
    ['Reverse Transkriptase', 'reverse Transkriptase', 'Revertase'],
    'Reverse Transkriptase',
    'Das Enzym kommt in bestimmten Viren vor, zum Beispiel in Retroviren. In der Gentechnik nutzt man es, um aus mRNA stabile DNA herzustellen.',
    'Aus der mRNA lässt sich eine DNA-Kopie ohne Introns gewinnen. Mit einer solchen Kopie können auch Bakterien, die keine Introns entfernen, ein menschliches Protein bilden.',
  ),
  mo.seq(
    'cas9-knockout',
    'Die Reparatur eines Strangbruchs durch die Zelle ist nicht fehlerfrei. Dabei können einzelne Basen fehlen oder hinzukommen, und das Gen ist dann häufig funktionslos.',
    {
      question: 'Vergleiche die Sequenz vor und nach der fehlerhaften Reparatur des Cas9-Schnitts. Bestimme Art und Folge der Veränderung.',
      mode: 'mutate',
      sequence: 'AUGGCUAAGCUGUUC',
      mutation: { kind: 'deletion', position: 7, count: 1 },
      ask: ['type', 'effect'],
      solution: 'Deletion von 1 Base, Leserasterverschiebung',
      explanation: 'Mit dem fehlenden A verschiebt sich das Raster. Alle folgenden Codons werden anders gelesen, das Protein ist meist funktionslos.',
    },
  ),
)

// ═══ Bioethik der Gentechnik (bi-gk12-lb1-ethik) ═════════════════════════════

const et = bank('eth', 'Wikipedia: Bioethik', 'https://de.wikipedia.org/wiki/Bioethik')

const ETHIK = gen(
  et.classify(
    'prinzipien',
    'Auf welchen ethischen Grundsatz stützt sich die Aussage? Ordne zu.',
    ['Selbstbestimmung (Autonomie)', 'Nichtschaden', 'Gerechtigkeit'],
    [
      ['Die Patientin entscheidet nach Aufklärung selbst, ob sie einen Gentest machen lässt', 0],
      ['Das Risiko eines Eingriffs darf den möglichen Nutzen nicht übersteigen', 1],
      ['Neue Therapien sollten nicht nur für Wohlhabende zugänglich sein', 2],
      ['Niemand darf zu einer Untersuchung gedrängt werden', 0],
      ['Schwere Nebenwirkungen müssen so weit wie möglich vermieden werden', 1],
      ['Die Kosten einer Behandlung sollen fair auf die Gemeinschaft verteilt werden', 2],
    ],
    'Ethische Urteile stützen sich auf Grundsätze, die in der Medizinethik breit anerkannt sind. Sie können in einem Fall miteinander in Konflikt geraten.',
    'Die Medizinethik kennt mehrere anerkannte Grundprinzipien, die man als Maßstäbe heranzieht. Mit ihnen lassen sich Positionen begründen und vergleichen.',
  ),
  et.sort(
    'urteilsbildung',
    'Ordne die Schritte einer ethischen Urteilsbildung in einer sinnvollen Reihenfolge.',
    [
      'Den Sachverhalt klären und die beteiligten Personen benennen',
      'Die Werte und Interessen herausarbeiten, die in Konflikt stehen',
      'Handlungsmöglichkeiten und ihre Folgen sammeln',
      'Die Möglichkeiten abwägen und eine begründete Entscheidung treffen',
      'Die Entscheidung überprüfen und mögliche Gegenargumente bedenken',
    ],
    'Ohne gesicherte Tatsachen lassen sich Werte nicht sinnvoll gegeneinander abwägen. Erst nach der Abwägung kann eine Entscheidung begründet werden.',
    'Ein ethisches Urteil trennt Sachfragen von Wertfragen und begründet die Entscheidung nachvollziehbar. Gute Urteile sind offen für Gegenargumente.',
  ),
  et.classify(
    'sach-wert',
    'Ist die Aussage eine Sachaussage oder ein Werturteil? Ordne zu.',
    ['Sachaussage', 'Werturteil'],
    [
      ['Eine Veränderung der Keimbahn wird an die Nachkommen weitergegeben', 0],
      ['Man sollte nicht in die Keimbahn des Menschen eingreifen', 1],
      ['Mit CRISPR lassen sich Gene gezielt ausschalten', 0],
      ['Menschliche Embryonen verdienen vollen Schutz', 1],
      ['PID wird in Deutschland nur unter Auflagen durchgeführt', 0],
      ['Eltern sollten frei über genetische Tests ihrer Kinder entscheiden dürfen', 1],
    ],
    'Sachaussagen lassen sich anhand von Tatsachen prüfen und sind wahr oder falsch. Werturteile drücken aus, was man für richtig oder falsch hält.',
    'In ethischen Debatten werden beide Arten von Aussagen häufig vermischt. Wer sauber argumentiert, trennt sie und begründet Werturteile mit Prinzipien.',
  ),
  et.mc(
    'dammbruch',
    'Gegner der Keimbahntherapie warnen: Wenn man Krankheiten korrigiert, wird man bald auch Merkmale wie Intelligenz verändern wollen. Wie nennt man diese Argumentationsfigur?',
    'Dammbruchargument: Ein erster erlaubter Schritt könnte zu immer weniger vertretbaren Folgen führen',
    [
      'Vorsorgeargument: Eine Handlung wird erst erlaubt, wenn jedes Risiko ausgeschlossen ist',
      'Autonomieargument: Jede Person hat das Recht, über das eigene Erbgut zu entscheiden',
      'Nützlichkeitsargument: Eine Handlung ist erlaubt, wenn sie den meisten Menschen nützt',
    ],
    'Solche Argumente setzen eine Kette von Schritten voraus. Man muss prüfen, ob diese Kette zwingend ist oder durch Regeln unterbrochen werden kann.',
    'Argumente dieser Art sind in der Bioethik verbreitet. Sie sind nur überzeugend, wenn gezeigt wird, dass die befürchtete Entwicklung tatsächlich wahrscheinlich ist.',
  ),
  et.match(
    'gesetze',
    'Welches Gesetz regelt welchen Bereich? Ordne zu. Ein Bereich passt zu keinem Gesetz.',
    ['Embryonenschutzgesetz', 'Gendiagnostikgesetz', 'Gentechnikgesetz', 'Stammzellgesetz'],
    [
      'Verbietet unter anderem das Klonen von Menschen und Eingriffe in die Keimbahn',
      'Regelt genetische Untersuchungen, Aufklärung und das Recht auf Nichtwissen',
      'Regelt Sicherheit, Zulassung und Freisetzung gentechnisch veränderter Organismen',
      'Regelt den Import und die Forschung mit embryonalen Stammzellen',
    ],
    'Regelt die Zulassung von Impfstoffen und ihre Überwachung',
    'Viele ethische Fragen der Genetik sind rechtlich geregelt. Die Gesetze setzen Grenzen und schützen Betroffene.',
    'Gesetze sind das Ergebnis gesellschaftlicher Abwägung zwischen Forschungsfreiheit, Schutz des Lebens und Patientenrechten. Sie können sich ändern, wenn sich Wissen und Haltungen ändern.',
  ),
  et.multi(
    'gute-argumente',
    'Woran erkennt man ein gut begründetes Argument? Wähle alle zutreffenden Merkmale aus.',
    [
      'Es enthält eine klare Behauptung und eine Begründung dafür.',
      'Es stützt sich auf überprüfbare Tatsachen oder nachvollziehbare Prinzipien.',
      'Es berücksichtigt mögliche Gegenargumente.',
    ],
    [
      'Es wird besonders laut und häufig wiederholt.',
      'Es beruft sich nur darauf, dass viele Menschen es glauben.',
      'Es greift die Person an, die eine andere Meinung vertritt.',
    ],
    'Eine Begründung erklärt, warum eine Behauptung gelten soll. Angriffe auf Personen oder bloße Wiederholung ersetzen sie nicht.',
    'In Diskussionen über Gentechnik ist es hilfreich, Behauptung, Begründung und Beleg zu unterscheiden. So lässt sich nachvollziehen, an welcher Stelle Meinungen auseinandergehen.',
  ),
  et.cause(
    'befuerchtungen',
    'Welche Befürchtung wird häufig mit der jeweiligen Entwicklung der Gendiagnostik verbunden? Ordne zu. Eine Befürchtung passt nicht.',
    [
      ['Genetische Daten werden an Dritte weitergegeben', 'Benachteiligung bei Versicherung oder Beruf'],
      ['Embryonen werden nach Merkmalen ausgewählt', 'Die Entstehung sogenannter Designerbabys'],
      ['Tests auf spät auftretende, unheilbare Krankheiten', 'Belastung durch Wissen ohne Handlungsmöglichkeit'],
    ],
    ['Gentests verlängern automatisch das Leben jeder getesteten Person'],
    'Die Befürchtungen beziehen sich auf mögliche Folgen für Einzelne und die Gesellschaft. Ob sie eintreten, hängt unter anderem von gesetzlichen Regeln ab.',
    'Genetische Informationen sind sehr persönlich und betreffen auch Verwandte. Deshalb stellt sich die Frage, wer sie erfahren, nutzen und weitergeben darf.',
    { left: 'Entwicklung', right: 'Befürchtung' },
  ),
  et.classify(
    'keimbahn',
    'Spricht das Argument eher für oder eher gegen Eingriffe in die menschliche Keimbahn? Ordne zu.',
    ['Spricht dafür', 'Spricht dagegen'],
    [
      ['Schwere Erbkrankheiten könnten für ganze Familienlinien beseitigt werden', 0],
      ['Die Betroffenen, die späteren Generationen, können nicht zustimmen', 1],
      ['Langzeitrisiken für Nachkommen lassen sich nicht ausreichend abschätzen', 1],
      ['Die Vermeidung von Leid ist ein hoher ethischer Wert', 0],
      ['Eingriffe zur Heilung könnten die Tür für Optimierung öffnen', 1],
      ['Eltern wünschen sich gesunde Kinder und könnten so unterstützt werden', 0],
    ],
    'Die Positionen betonen jeweils unterschiedliche Werte. Wichtig ist, dass die Argumente jeweils tatsächlich zur Position passen.',
    'Die Debatte um die Keimbahn wird seit Jahrzehnten geführt, und neue Methoden wie CRISPR haben ihr neuen Anlass gegeben. Viele Länder und Fachgesellschaften sprechen sich derzeit gegen klinische Anwendungen aus.',
  ),
  et.mc(
    'potenzial',
    'Das Potenzialitätsargument wird in der Debatte um den Schutz früher Embryonen verwendet. Was besagt es?',
    'Ein Embryo besitzt das Potenzial, sich zu einem Menschen zu entwickeln, und verdient deshalb Schutz',
    [
      'Ein Embryo darf verwendet werden, solange er noch keine eigenen Empfindungen besitzt',
      'Ein Embryo wird erst mit der Geburt zum Träger von Rechten und Schutzansprüchen',
      'Ein Embryo ist als Zellverband ohne eigene Entwicklung einem Organ gleichzusetzen',
    ],
    'Das Argument knüpft an die Entwicklungsmöglichkeit an, nicht an den gegenwärtigen Zustand. Gegner bezweifeln, dass aus einem Potenzial schon ein Anspruch folgt.',
    'Für den moralischen Status früher Embryonen gibt es verschiedene Begründungen, etwa über die Zugehörigkeit zur Art oder die Kontinuität der Entwicklung. Sie führen zu unterschiedlichen Folgerungen.',
  ),
  et.text(
    'designerbaby',
    'Wie nennt man umgangssprachlich Kinder, deren Erbgut vor der Geburt gezielt verändert oder ausgewählt wurde, um gewünschte Eigenschaften zu erhalten?',
    ['Designerbaby', 'Designerbabys', 'Designer-Baby', 'Designerbabies'],
    'Designerbabys',
    'Der Begriff wird in der Diskussion benutzt, um vor einer Auswahl von Merkmalen zu warnen. Wissenschaftlich ist er nicht genau definiert.',
    'Die Unterscheidung zwischen Heilung einer Krankheit und Steigerung gewünschter Eigenschaften ist ein zentraler Streitpunkt. Dazu werden häufig die Begriffe Therapie und Enhancement verwendet.',
  ),
  et.cloze(
    'nichtwissen',
    'Ergänze den Satz zum Gendiagnostikgesetz.',
    'Das Gesetz schützt das Recht jedes Menschen, genetische Informationen über sich selbst nicht zu erfahren, das ___.',
    [['Recht auf Nichtwissen', 'Nichtwissen']],
    'Wer sich testen lässt, muss vorher aufgeklärt werden und kann auf die Mitteilung von Ergebnissen verzichten. Das gilt besonders bei unheilbaren Krankheiten.',
    'Informationen über das eigene Erbgut können das Leben stark verändern. Es gehört zur Selbstbestimmung, selbst zu entscheiden, was man wissen möchte.',
  ),
  et.classify(
    'therapie-enhancement',
    'Handelt es sich um eine Therapie oder um eine Verbesserung (Enhancement) bei gesunden Personen? Ordne zu.',
    ['Therapie', 'Enhancement'],
    [
      ['Behandlung einer Mukoviszidose durch Gentherapie', 0],
      ['Steigerung der Muskelmasse bei einer gesunden Sportlerin', 1],
      ['Heilung des Immundefekts SCID', 0],
      ['Größenzuwachs bei einem gesunden Kind, dessen Eltern es sich wünschen', 1],
      ['Verbesserung des Gedächtnisses bei einer gesunden Person', 1],
      ['Ausgleich eines Gerinnungsfaktor-Mangels bei Hämophilie', 0],
    ],
    'Therapie dient der Behandlung von Krankheiten, Enhancement der Steigerung von Eigenschaften über das gesunde Maß. Die Grenze ist nicht immer scharf.',
    'In der Bioethik ist die Unterscheidung wichtig, weil viele Menschen Therapien befürworten, Verbesserungen aber ablehnen. Strittig ist, was als Krankheit gilt.',
  ),
  et.mc(
    'vorsorge',
    'Das Vorsorgeprinzip wird bei der Bewertung neuer Techniken häufig angeführt. Was bedeutet es?',
    'Bei möglichen schweren Schäden soll man auch ohne vollständigen Beweis vorsichtig handeln',
    [
      'Neue Techniken dürfen erst eingesetzt werden, wenn jede Gefahr widerlegt ist',
      'Neue Techniken dürfen so lange eingesetzt werden, bis ein Schaden bewiesen ist',
      'Neue Techniken werden nur von staatlichen Stellen entwickelt und angewendet',
    ],
    'Das Prinzip verlangt eine Abwägung zwischen möglichem Schaden und möglichem Nutzen. Es verbietet nicht jede Neuerung, fordert aber Vorsicht bei Unsicherheit.',
    'Beim Umgang mit der Gentechnik begegnet das Prinzip in der Zulassung gentechnisch veränderter Organismen. Kritiker meinen, es könne Innovationen unnötig bremsen.',
  ),
  et.match(
    'begriffe',
    'Welcher Begriff der Bioethik passt zu welcher Beschreibung? Ordne zu. Eine Beschreibung passt zu keinem Begriff.',
    ['Autonomie', 'Fürsorge', 'Enhancement', 'Keimbahn'],
    [
      'Das Recht, über sich selbst nach eigener Einsicht zu entscheiden',
      'Die Pflicht, das Wohl von Patienten zu fördern und Leid zu mindern',
      'Verbesserung von Eigenschaften über das gesunde Maß hinaus',
      'Zellen, über die Erbinformation an Nachkommen weitergegeben wird',
    ],
    'Die Verteilung knapper Mittel auf alle Mitglieder einer Gesellschaft',
    'Fachbegriffe helfen, ethische Konflikte genau zu beschreiben. Wer sie sicher unterscheidet, kann Argumente präziser einordnen.',
    'In Debatten über Gentechnik werden Begriffe oft unterschiedlich verwendet. Eine klare Definition verhindert Missverständnisse.',
  ),
  et.classify(
    'ebenen',
    'Betrifft die Frage vor allem die Entscheidung einer einzelnen Person oder die der Gesellschaft? Ordne zu.',
    ['Entscheidung der einzelnen Person', 'Entscheidung der Gesellschaft'],
    [
      ['Lasse ich einen Test auf eine erbliche Krankheit machen?', 0],
      ['Welche Gentests dürfen in Deutschland angeboten werden?', 1],
      ['Teile ich meinen Verwandten ein Testergebnis mit?', 0],
      ['Wer trägt die Kosten für teure Gentherapien?', 1],
      ['Wie viel Information über mein Erbgut möchte ich wissen?', 0],
      ['Darf ein Arbeitgeber genetische Tests verlangen?', 1],
    ],
    'Manche Fragen betreffen nur die eigene Lebensführung, andere verlangen allgemeine Regeln. Bei Letzteren stimmt man in Parlamenten und Ethikräten ab.',
    'In der Bioethik unterscheidet man die Ebene des Einzelfalls von der der Regeln für alle. Beide Ebenen hängen zusammen, denn Regeln begrenzen, was Einzelne frei entscheiden können.',
  ),
  et.cause(
    'regelungen',
    'Welche Wirkung soll die gesetzliche Regelung haben? Ordne zu. Eine Wirkung passt nicht.',
    [
      ['Vorgeschriebene Aufklärung vor einem Gentest', 'Schutz der informierten Selbstbestimmung'],
      ['Verbot, Testergebnisse für Arbeitgeber zu verlangen', 'Schutz vor Benachteiligung im Beruf'],
      ['Prüfung von PID-Anträgen durch eine Ethikkommission', 'Unabhängige Kontrolle jedes Einzelfalls'],
    ],
    ['Gentechnische Forschung wird vollständig verboten'],
    'Regeln legen fest, unter welchen Bedingungen etwas erlaubt ist. Sie dienen dem Ausgleich zwischen Freiheit und Schutz.',
    'Das Gendiagnostikgesetz gilt seit 2010 und betrifft genetische Untersuchungen beim Menschen. Es soll Betroffene vor Missbrauch ihrer Daten schützen.',
    { left: 'Regelung', right: 'Wirkung' },
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════

export const BIOLOGIE_GK12_NEU_ERG_A_GENERATORS: Record<string, Topic['generate']> = {
  'bi-gk12-lb1-genetik__neu': GENETIK,
  'bi-gk12-lb1-dna': DNA,
  'bi-gk12-lb1-anwendung': ANWENDUNG,
  'bi-gk12-lb1-humangenetik': HUMANGENETIK,
  'bi-gk12-lb1-gentherapie': GENTHERAPIE,
  'bi-gk12-lb1-mendel': MENDEL,
  'bi-gk12-lb1-molekular': MOLEKULAR,
  'bi-gk12-lb1-ethik': ETHIK,
}
