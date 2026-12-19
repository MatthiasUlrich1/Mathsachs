/**
 * Biologie K10 (Gymnasium Sachsen) — Ergänzung B: neue, handgeschriebene Aufgaben für
 * Lernbereich 2 (Entstehung der Artenvielfalt). Lernbereich 3 und Wahlbereiche: `biologieK10NeuErgB2.ts`.
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * Evolution wird ohne Zielvorstellung formuliert (keine „um zu“-Erklärungen für Anpassung).
 * Bilder: Schnabel-Collage aus `public/anatomy` (Wikimedia Commons, Quellen in `ATTRIBUTION.md`).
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
import { LEAF_CROSS_SECTION_ASSET } from './anatomyAssetsK6'
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, textTask, valueTask } from './taskHelpers'
import { curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import type { Task, Topic } from './types'

export type Gen = (rng: Rng) => Task

/** Werkzeugkasten je Thema: `code` = kurzer Themenname für die Identitäten. */
export function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k10:ergB:${code}:${k}`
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

export const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

/** Stützpunkte einer Referenzkurve. */
export const pts = (...p: Array<[number, number]>): Array<[number, number]> => p

const W = 'https://de.wikipedia.org/wiki/'

// ═══ lb2 Artenvielfalt und Evolution – Überblick ══════════════════════════════

const av = bank('artv', 'Wikipedia: Art (Biologie)', `${W}Art_(Biologie)`)

const ARTENVIELFALT = gen(
  av.mc(
    'linne-idee',
    'Welche Vorstellung lag Carl von Linnés Ordnungssystem für Lebewesen zugrunde?',
    'Arten sind gleichbleibend; Lebewesen werden nach gemeinsamen Merkmalen in ein System eingeordnet.',
    [
      'Arten entstehen durch Vererbung erworbener Eigenschaften und werden dadurch ineinander umgewandelt.',
      'Ähnliche Arten stammen von gemeinsamen Vorfahren ab, was sich im System widerspiegelt.',
      'Lebewesen werden nach ihrem Lebensraum statt nach ihren Merkmalen eingeteilt.',
    ],
    'Linné ordnete im 18. Jahrhundert nach Merkmalen. Er ging von gleichbleibenden Arten aus. Erst später wurde das System durch Abstammungsverhältnisse gedeutet.',
    'Linné veröffentlichte sein Hauptwerk Systema Naturae erstmals 1735. Seine Einteilung erleichterte es, Lebewesen eindeutig zu benennen und zu vergleichen.',
  ),
  av.sort(
    'rangstufen',
    'Ordne die Rangstufen der biologischen Systematik von der kleinsten zur größten Einheit.',
    ['Art', 'Gattung', 'Familie', 'Ordnung', 'Klasse', 'Stamm', 'Reich'],
    'Mehrere ähnliche Arten bilden eine Gattung, mehrere Gattungen eine Familie. Darauf bauen Ordnung, Klasse, Stamm und Reich auf.',
    'Das System ist hierarchisch gebaut, jede Rangstufe fasst mehrere Einheiten der darunterliegenden zusammen. So gehört die Wildkatze zugleich zu den Katzen, den Raubtieren und den Säugetieren.',
  ),
  av.text(
    'binaer',
    'Wie heißt das von Linné eingeführte Verfahren, jeder Art einen Namen aus Gattungsname und Artbeiname zu geben? Gib den Fachbegriff ein.',
    ['binäre Nomenklatur', 'Binäre Nomenklatur', 'binominale Nomenklatur', 'binomiale Nomenklatur'],
    'Binäre Nomenklatur (z. B. Parus major, Kohlmeise)',
    'Der Gattungsname steht zuerst und wird großgeschrieben, der Artbeiname folgt kleingeschrieben. Der Name gilt weltweit und ist von der Landessprache unabhängig.',
    'Vor Linné wurden Arten oft mit langen lateinischen Beschreibungen benannt. Die zweiteilige Namengebung ersetzte diese durch einen kurzen, eindeutigen Namen.',
  ),
  av.mc(
    'maultier',
    'Pferd und Esel können gemeinsam Nachkommen (Maultier, Maulesel) haben und gelten trotzdem als verschiedene Arten. Warum?',
    'Die Nachkommen sind in der Regel nicht fortpflanzungsfähig.',
    [
      'Pferd und Esel leben in verschiedenen Ländern.',
      'Die Nachkommen sehen weder wie Pferd noch wie Esel aus.',
      'Pferd und Esel paaren sich in der Natur nie.',
    ],
    'Zur Art gehören Individuen, die untereinander fruchtbare Nachkommen zeugen. Bei Pferd und Esel ist dieses Kriterium nicht erfüllt.',
    'Der biologische Artbegriff stellt die Fortpflanzung in den Mittelpunkt. Er lässt sich nur bei Lebewesen anwenden, die sich geschlechtlich fortpflanzen.',
  ),
  av.mc(
    'fitness-def',
    'Was versteht man in der Evolutionsbiologie unter der Fitness eines Individuums?',
    'Die Zahl der Nachkommen, die selbst überleben und sich fortpflanzen, im Vergleich zu anderen.',
    [
      'Die körperliche Ausdauer und Muskelkraft, mit der ein Individuum Konkurrenten besiegt.',
      'Die Lebensdauer eines Individuums im Vergleich zu anderen Mitgliedern der Population.',
      'Die Fähigkeit, sich ohne Hilfe an stark veränderte Umweltbedingungen anzupassen.',
    ],
    'Fitness misst den Beitrag zur nächsten Generation. Ein kleines, unscheinbares Tier mit vielen überlebenden Jungen hat eine höhere Fitness als ein starkes Tier ohne Nachkommen.',
    'Das Wort kommt aus dem Englischen und bedeutet etwa „passend“. In der Biologie ist damit keine sportliche Leistung gemeint.',
  ),
  av.calc(
    'fitness~rechnen',
    'In einer Population hinterlässt Hase A in dieser Aufgabe 8 fortpflanzungsfähige Nachkommen, Hase B nur 2. Wie groß ist die relative Fitness von Hase B, wenn die von Hase A als 1 gesetzt wird?',
    0.25,
    '',
    '2 : 8 = 0,25',
    'Man teilt die Nachkommenzahl von B durch die von A. Hase B trägt nur ein Viertel so viel zur nächsten Generation bei.',
    'Relative Fitness stellt Individuen oder Genotypen im Vergleich dar. Der erfolgreichste Genotyp erhält den Wert 1.',
  ),
  av.classify(
    'population-art',
    'Welche Einheit wird beschrieben? Ordne zu.',
    ['Population', 'Art (als Ganzes)', 'Weder noch'],
    [
      ['Alle Kohlmeisen im Leipziger Auwald', 0],
      ['Alle Kohlmeisen weltweit', 1],
      ['Alle Waldmeister-Pflanzen eines bestimmten Buchenwaldes', 0],
      ['Alle Singvögel eines Gartens', 2],
      ['Alle Rotbuchen Europas und Asiens', 1],
    ],
    'Eine Population lebt in einem begrenzten Gebiet und pflanzt sich untereinander fort. Die Art umfasst alle Populationen. Singvögel eines Gartens gehören zu mehreren Arten.',
    'Zwischen den Populationen einer Art findet oft nur wenig Genaustausch statt. Erst wenn dieser dauerhaft unterbrochen ist, können sich Populationen auseinanderentwickeln.',
  ),
  av.cause(
    'variabilitaet-ursache',
    'Wodurch entsteht Variabilität? Ordne jeder Ursache ihre Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Mutation in einer Keimzelle', 'Neues Allel, das an Nachkommen weitergegeben werden kann'],
      ['Neukombination der Chromosomen bei der Meiose', 'Nachkommen mit anderer Merkmalskombination als die Eltern'],
      ['Eine Pflanze wächst im Schatten und bleibt klein', 'Nicht erbliche Veränderung, das Erbgut bleibt gleich'],
    ],
    ['Das Erbgut passt sich der Umwelt an und wird vererbt'],
    'Mutation und Rekombination verändern das Erbgut und sind erblich. Umweltbedingte Unterschiede (Modifikationen) betreffen nur den Phänotyp.',
    'Erblich bedingte Unterschiede liefern das Material, aus dem die Selektion auswählt. Modifikationen bleiben ohne Wirkung auf die nächste Generation.',
  ),
  av.curve(
    'glockenkurve',
    'Messungen an vielen Individuen derselben Art streuen um einen Mittelwert. Die Variationsbreite der Merkmale ist ein Maß für die Variabilität einer Population.',
    {
      question:
        'An 200 Käfern einer Population wird in dieser Aufgabe die Körperlänge gemessen. Der Mittelwert liegt bei 12 mm, die kürzesten Tiere sind 8 mm, die längsten 16 mm lang. Zeichne die Häufigkeitsverteilung (Anzahl der Käfer je Längenklasse).',
      xAxis: { min: 8, max: 16, step: 1, label: 'Körperlänge in mm' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Anzahl der Käfer' },
      sample: pts([8, 1], [9, 5], [10, 16], [11, 36], [12, 46], [13, 36], [14, 16], [15, 5], [16, 1]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 12, tol: 1.5 },
        { type: 'monotonic', dir: 'increasing', from: 8, to: 11 },
        { type: 'monotonic', dir: 'decreasing', from: 13, to: 16 },
      ],
      solution: 'Glockenförmige Kurve mit dem Höchstwert bei etwa 12 mm, zu beiden Seiten gleichmäßig abfallend.',
      explanation: 'Die meisten Tiere liegen nahe am Mittelwert, extrem kurze und extrem lange sind selten. Solche Verteilungen entstehen, wenn viele Gene und Umweltfaktoren zusammenwirken.',
    },
  ),
  av.classify(
    'erblich-modifikation',
    'Beruht der Unterschied auf dem Erbgut oder auf der Umwelt? Ordne zu.',
    ['Erblich bedingt', 'Umweltbedingt (Modifikation)'],
    [
      ['Blutgruppe eines Menschen', 0],
      ['Braune Haut nach einem Urlaub am Meer', 1],
      ['Kräftige Oberschenkelmuskeln nach Training', 1],
      ['Fellfarbe eines Labradors', 0],
      ['Blütenfarbe einer Wildform des Gartenstiefmütterchens', 0],
      ['Kleinerer Wuchs von Löwenzahn auf einem Trampelpfad', 1],
    ],
    'Blutgruppe, Fellfarbe und angeborene Blütenfarbe liegen im Erbgut. Bräunung, Muskeltraining und Wuchsform durch Tritt sind Reaktionen auf die Umwelt und werden nicht vererbt.',
    'Der Genotyp legt fest, in welchem Bereich ein Merkmal ausgeprägt werden kann. Die Umwelt entscheidet, wo innerhalb dieses Bereichs der Phänotyp liegt (Reaktionsnorm).',
  ),
  av.cloze(
    'genpool',
    'Ergänze den Text zur genetischen Ausstattung einer Population.',
    'Die Gesamtheit der Allele einer Population heißt ___. Sie verändert sich über die Generationen, wenn sich die ___ der Allele ändert.',
    [['Genpool', 'Gen-Pool', 'Genvorrat'], ['Häufigkeit', 'Allelhäufigkeit']],
    'Evolution lässt sich als Veränderung der genetischen Ausstattung einer Population beschreiben. Dabei ändert sich der Anteil, mit dem die einzelnen Allele vorkommen.',
    'Jedes diploide Individuum trägt für ein Gen zwei Allele. Der gemeinsame Vorrat entsteht, wenn man diese über alle Individuen der Population zusammenzählt.',
  ),
  av.match(
    'begriffe',
    'Ordne die Fachbegriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Art', 'Population', 'Variabilität', 'Systematik'],
    [
      'Individuen, die sich untereinander fortpflanzen und fruchtbare Nachkommen haben',
      'Fortpflanzungsgemeinschaft einer Art in einem bestimmten Gebiet',
      'Unterschiede im Erbgut und Aussehen zwischen den Individuen',
      'Einordnung der Lebewesen in ein hierarchisches Ordnungssystem',
    ],
    'Gesamtheit der Lebewesen und der unbelebten Umwelt eines Lebensraums',
    'Art und Population sind unterschiedlich große Einheiten. Variabilität beschreibt die Unterschiede innerhalb dieser Einheiten, Systematik die Ordnung der Arten.',
    'Fachbegriffe der Evolutionsbiologie beziehen sich stets auf Gruppen von Lebewesen und nicht auf das einzelne Individuum. Ein Individuum evolviert nicht, es lebt und pflanzt sich fort.',
  ),
  av.text(
    'population-text',
    'Wie nennt man alle Individuen einer Art, die gleichzeitig in einem Gebiet leben und sich untereinander fortpflanzen? Gib den Begriff ein.',
    ['Population', 'die Population', 'Fortpflanzungsgemeinschaft'],
    'Population',
    'Ihre Individuen paaren sich untereinander und teilen einen gemeinsamen Genpool. Zu anderen Gruppen der Art besteht oft nur wenig Austausch.',
    'Das Wort leitet sich von lateinisch „populus“ für Volk ab. In der Ökologie beschreibt es die Dichte einer Art im Lebensraum, in der Evolutionsbiologie ihre genetische Einheit.',
  ),
  av.multi(
    'artkriterien',
    'Welche Aussagen gehören zum biologischen Artbegriff? Wähle alle zutreffenden aus.',
    [
      'Individuen einer Art können sich untereinander fortpflanzen.',
      'Die Nachkommen sind fruchtbar.',
      'Zwischen verschiedenen Arten besteht in der Natur in der Regel kein dauerhafter Genaustausch.',
    ],
    [
      'Alle Individuen einer Art sehen genau gleich aus.',
      'Eine Art ist immer auf einen einzigen Kontinent beschränkt.',
      'Arten sind seit ihrer Entstehung unverändert.',
    ],
    'Arten umfassen veränderliche Individuen. Sie sind durch Fortpflanzungsschranken getrennt, nicht durch ihr Aussehen oder ihr Verbreitungsgebiet.',
    'Viele Arten weisen große Unterschiede innerhalb der Population auf, zum Beispiel zwischen Männchen und Weibchen. Entscheidend ist die Fortpflanzungsgemeinschaft.',
  ),
  av.calc(
    'genpool~allele',
    'Eine Population besteht in dieser Aufgabe aus 50 diploiden Individuen. Wie viele Allele eines bestimmten Gens enthält der Genpool dieser Population insgesamt?',
    100,
    'Allele',
    '50 · 2 = 100',
    'Jedes diploide Individuum besitzt für das Gen zwei Allele, eines von der Mutter und eines vom Vater. Also gibt es 100 Allele.',
    'Für die Berechnung von Allelhäufigkeiten zählt man Allele, nicht Individuen. Heterozygote Tiere tragen zwei verschiedene Allele bei.',
  ),
  av.mc(
    'ursache-vielfalt',
    'Wie erklärt die heutige Biologie die Entstehung der großen Artenvielfalt?',
    'Aus gemeinsamen Vorfahren entstanden über viele Generationen durch Variation, Selektion und Isolation immer neue Arten.',
    [
      'Jede Art wurde einmal geschaffen und blieb seither unverändert.',
      'Die Lebewesen haben sich gezielt so verändert, dass sie in jede Umwelt passen.',
      'Neue Arten entstehen, indem einzelne Tiere ihre Merkmale durch Gebrauch verändern und an alle Nachkommen weitergeben.',
    ],
    'Die Vielfalt der Lebewesen ist das Ergebnis eines langen, ungerichteten Prozesses. Veränderungen des Erbguts liefern Varianten, die Umwelt wirkt auswählend.',
    'Man kennt rund zwei Millionen beschriebene Arten, die tatsächliche Zahl liegt vermutlich deutlich höher. Alle Lebewesen sind nach dem Stand der Forschung miteinander verwandt.',
  ),
)

// ═══ lb2 Selektion und Anpassung ══════════════════════════════════════════════

const se = bank('sel', 'Wikipedia: Selektion (Evolution)', `${W}Selektion_(Evolution)`)

const SELEKTION = gen(
  se.classify(
    'evolutionsfaktoren',
    'Welcher Evolutionsfaktor wirkt in dem Beispiel? Ordne zu.',
    ['Mutation', 'Rekombination', 'Selektion', 'Isolation'],
    [
      ['Eine Base wird beim Kopieren der DNA in einer Keimzelle ausgetauscht', 0],
      ['Mütterliche und väterliche Chromosomen werden in der Meiose neu gemischt', 1],
      ['Fressfeinde entdecken auffällige Falter häufiger als getarnte', 2],
      ['Ein neu entstandener Fluss trennt zwei Teile einer Käferpopulation', 3],
    ],
    'Mutation und Rekombination liefern neue Varianten. Selektion verändert deren Häufigkeit, Isolation unterbricht den Genaustausch zwischen Teilpopulationen.',
    'Evolutionsfaktoren wirken stets zusammen. Einige erhöhen die Variabilität, andere lenken die Entwicklung der Population in unterschiedliche Richtungen.',
  ),
  se.cause(
    'faktor-folge',
    'Welche Folge hat der Evolutionsfaktor für den Genpool der Population? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Mutation', 'Ein neues Allel taucht im Genpool auf'],
      ['Selektion', 'Der Anteil von Allelen mit Vorteil nimmt zu'],
      ['Isolation', 'Zwischen den Teilpopulationen findet kein Genaustausch mehr statt'],
    ],
    ['Jedes Individuum verändert sein Erbgut gezielt nach seinen Bedürfnissen'],
    'Mutation erzeugt Neues, Selektion verschiebt Häufigkeiten, Isolation trennt Genpools. Gezielte Veränderung des Erbguts nach Bedarf gibt es nicht.',
    'Die Evolutionsfaktoren verändern Populationen, nicht einzelne Individuen. Ein Lebewesen behält sein Erbgut zeitlebens, nur die Zusammensetzung der Population ändert sich von Generation zu Generation.',
  ),
  se.mc(
    'resistenz-entstehung',
    'Eine Bakterienpopulation wird mit einem Antibiotikum behandelt, einzelne Zellen überleben. Wie sind die Resistenzallele entstanden?',
    'Sie entstanden zufällig durch Mutation, schon bevor das Antibiotikum wirkte; das Antibiotikum begünstigt nur ihre Träger.',
    [
      'Das Antibiotikum löst genau die passende Mutation aus.',
      'Die Bakterien haben sich auf das Antibiotikum eingestellt und diese Eigenschaft an Tochterzellen weitergegeben.',
      'Alle Bakterien waren von Anfang an gleich, erst die Behandlung hat sie unterschiedlich gemacht.',
    ],
    'Mutationen treten ungerichtet auf, unabhängig davon, ob sie nützlich sind. Erst die Umwelt entscheidet, ob ein Allel Vorteile bringt.',
    'Der Zusammenhang wurde in den 1940er- und 1950er-Jahren in Versuchen mit Bakterienkulturen untersucht. Dabei wurden Zellen aus verschiedenen Kulturen auf Nährböden verglichen.',
  ),
  se.curve(
    'allelfrequenz',
    'Unter Selektion verändern sich die Häufigkeiten der Allele in einer Population von Generation zu Generation. Die Häufigkeit eines Allels kann dabei nur Werte zwischen 0 und 1 annehmen.',
    {
      question:
        'In einer Bakterienpopulation trägt in dieser Aufgabe anfangs nur 1 von 50 Zellen (Anteil 0,02) ein Resistenzallel. Die Population wird dauerhaft mit einem Antibiotikum behandelt, das fast nur Zellen ohne das Allel abtötet. Zeichne den Anteil des Resistenzallels über 60 Generationen.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Generationen' },
      yAxis: { min: 0, max: 1, step: 0.2, label: 'Anteil des Resistenzallels' },
      sample: pts([0, 0.02], [10, 0.13], [20, 0.53], [30, 0.88], [40, 0.98], [50, 0.995], [60, 1]),
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 40 },
        { type: 'startsAt', y: 0.02, tol: 0.1 },
        { type: 'approaches', y: 1, tol: 0.1, from: 45 },
      ],
      solution: 'S-förmige Kurve: zuerst langsamer Anstieg, dann steiler Anstieg, am Ende Annäherung an 1.',
      explanation: 'Ist das Allel selten, ändert sich der Anteil nur wenig in absoluten Zahlen. Bei mittlerer Häufigkeit ist der Anstieg am steilsten, und sobald fast alle Zellen resistent sind, flacht die Kurve ab.',
    },
  ),
  se.curve(
    'birkenspanner-kurve',
    'Der Birkenspanner kommt in einer hellen und einer dunklen Form vor. Die Farbe wird durch ein Gen bestimmt, die dunkle Form geht auf ein Allel zurück, das durch Mutation entstanden ist. Vögel, die Falter am Tag von der Rinde absuchen, jagen nach Sicht.',
    {
      question:
        'In einem englischen Industriegebiet beträgt der Anteil dunkler Birkenspanner um 1840 etwa 1 %. Ab etwa 1850 verrußen Rinden stark, ab etwa 1960 sinkt die Luftverschmutzung durch Gesetze zur Luftreinhaltung wieder. Zeichne den Anteil der dunklen Form von 1840 bis 2000 (Werte in dieser Aufgabe vereinfacht).',
      xAxis: { min: 1840, max: 2000, step: 20, label: 'Jahr' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Anteil dunkler Falter in %' },
      sample: pts([1840, 1], [1850, 2], [1860, 10], [1870, 35], [1880, 70], [1890, 88], [1900, 95], [1950, 95], [1960, 92], [1970, 70], [1980, 35], [1990, 12], [2000, 5]),
      features: [
        { type: 'startsAt', y: 1, tol: 10 },
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 1930, tol: 45 },
        { type: 'monotonic', dir: 'increasing', from: 1850, to: 1900 },
        { type: 'monotonic', dir: 'decreasing', from: 1965, to: 2000 },
      ],
      solution: 'Anstieg ab 1850 auf über 90 %, Hochplateau bis etwa 1960, danach deutlicher Abfall bis 2000.',
      explanation: 'Mit der Verrußung waren dunkle Falter besser getarnt, ihr Anteil stieg. Wurde die Luft wieder sauberer, kehrten helle Flechten zurück und die helle Form hatte wieder Vorteile.',
    },
  ),
  se.sort(
    'kettlewell',
    'Ordne die Arbeitsschritte eines Freilandversuchs, mit dem die Wirkung von Fressfeinden auf Birkenspanner untersucht wird.',
    [
      'Helle und dunkle Falter mit einer Farbmarkierung auf der Unterseite versehen',
      'Beide Formen gleichzeitig in einem verrußten Wald freilassen',
      'Nach einigen Tagen Falter mit Lichtfallen wieder einfangen',
      'Wiedergefangene helle und dunkle Falter zählen und vergleichen',
      'Aus den unterschiedlichen Anteilen auf die Wirkung der Fressfeinde schließen',
    ],
    'Erst muss man die Tiere unterscheiden können, dann freilassen, später einsammeln und auswerten. Erst am Ende wird aus den Zahlen eine Schlussfolgerung abgeleitet.',
    'Bernard Kettlewell führte solche Versuche in den 1950er-Jahren durch. Spätere Studien bestätigten den Zusammenhang zwischen Rindenfarbe, Tarnung und Häufigkeit der Formen.',
  ),
  se.calc(
    'rueckfang',
    'In einem verrußten Wald werden in dieser Aufgabe je 200 helle und 200 dunkle Birkenspanner freigelassen. Zurückgefangen werden 30 helle und 60 dunkle Falter. Welcher Anteil der freigelassenen dunklen Falter wurde zurückgefangen (in Prozent)?',
    30,
    '%',
    '60 : 200 = 0,30 = 30 %',
    'Man teilt die Zahl der zurückgefangenen dunklen Tiere durch die Zahl der freigelassenen dunklen Tiere. Bei den hellen Faltern waren es nur 15 %.',
    'Der Rückfangerfolg dient als Maß für das Überleben in einer Umwelt. Unterschiede zwischen den Formen sprechen dafür, dass Fressfeinde unterschiedlich viele Tiere herausfangen.',
  ),
  se.mc(
    'selektion-angriff',
    'Worauf wirkt die natürliche Selektion unmittelbar?',
    'Auf den Phänotyp einzelner Individuen und damit auf die Häufigkeit ihrer Allele.',
    [
      'Auf einzelne Gene, die dadurch gezielt und nützlich mutieren.',
      'Auf die gesamte Art, die sich dadurch Schritt für Schritt verbessert.',
      'Auf das Erbgut eines Individuums, das sich während seines Lebens anpasst.',
    ],
    'Die Umwelt „sieht“ die Merkmale eines Lebewesens, nicht dessen Allele. Wer mit seinen Merkmalen mehr Nachkommen hinterlässt, gibt seine Allele häufiger weiter.',
    'Die Umwelt prüft Merkmale, nicht Allele. Welche Allele dahinter liegen, bleibt für die Auslese zunächst unsichtbar.',
  ),
  se.multi(
    'selektionsfaktoren',
    'Welche Umweltfaktoren können als Selektionsfaktoren wirken? Wähle alle zutreffenden aus.',
    [
      'Fressfeinde im Lebensraum',
      'Nahrungsmangel im Winter',
      'Kältewinter mit Dauerfrost',
      'Konkurrenz um Nistplätze',
      'Parasiten und Krankheitserreger',
    ],
    [
      'Mutationen der Keimzellen',
      'Neukombination in der Meiose',
    ],
    'Selektionsfaktoren sind Umweltbedingungen, die den Fortpflanzungserfolg beeinflussen. Mutation und Rekombination sind dagegen Quellen der Variabilität.',
    'Selektionsfaktoren können unbelebt (abiotisch) oder belebt (biotisch) sein. Welcher Faktor wirkt, hängt vom Lebensraum und der Zeit ab.',
  ),
  se.classify(
    'fehlvorstellungen',
    'Entspricht die Aussage dem heutigen Stand der Evolutionsbiologie oder ist sie eine Fehlvorstellung? Ordne zu.',
    ['Entspricht dem Stand der Forschung', 'Fehlvorstellung'],
    [
      ['Selektion wählt aus bereits vorhandenen Varianten aus', 0],
      ['Eine Population entwickelt Resistenz, weil sie diese braucht', 1],
      ['Mutationen treten zufällig auf, ob sie nützen oder schaden', 0],
      ['Selektion verläuft mit dem Ziel, die Art zu verbessern', 1],
      ['Antrainierte Muskeln werden an die Nachkommen vererbt', 1],
      ['Ein einzelnes Individuum bleibt genetisch zeitlebens gleich', 0],
    ],
    'Selektion wirkt auf vorhandene, zufällig entstandene Varianten ohne Ziel. Erworbene Eigenschaften und Bedürfnisse beeinflussen das Erbgut nicht.',
    'Evolution hat keine Richtung und kein Ziel. Sie ergibt sich aus Variation, unterschiedlichem Fortpflanzungserfolg und Vererbung.',
  ),
  se.text(
    'industriemelanismus',
    'Wie heißt der Fachbegriff für die Zunahme dunkler Formen bei Tieren wie dem Birkenspanner in stark verschmutzten Industriegebieten? Gib ihn ein.',
    ['Industriemelanismus', 'industrieller Melanismus'],
    'Industriemelanismus',
    'Man kennt das Phänomen von zahlreichen Schmetterlingsarten in Europa und Nordamerika. Oft hängt die dunkle Färbung an einem einzigen Gen.',
    'Die dunkle Form des Birkenspanners wurde erstmals um 1848 bei Manchester beschrieben. Ein einzelnes Gen mit einem dominanten Allel bestimmt die Färbung.',
  ),
  se.cause(
    'selektionsfaktor-beispiel',
    'Welcher Selektionsfaktor wirkt in dem Beispiel? Ordne zu. Ein Faktor bleibt übrig.',
    [
      ['Kornkäfer mit Resistenzallel überleben nach einer Begasung des Lagers', 'Gift (Insektizid)'],
      ['Pfauenhähne mit besonders großem Rad werden von Hennen häufiger gewählt', 'Partnerwahl'],
      ['Schneehasen mit weißem Winterfell werden seltener von Füchsen entdeckt', 'Fressfeinde'],
    ],
    ['Nahrungskonkurrenz zwischen Pflanzen'],
    'Selektionsfaktoren sind alle Einflüsse, die den Fortpflanzungserfolg verändern. Auch die Wahl der Partner kann Ausleseprozesse bewirken.',
    'Merkmale, die das Überleben verringern, können sich trotzdem durchsetzen, wenn sie an anderer Stelle Vorteile bringen. Entscheidend ist die Gesamtbilanz aus Überleben und Fortpflanzung.',
  ),
  se.match(
    'begriffe',
    'Ordne die Begriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Selektionsfaktor', 'Selektionsvorteil', 'Gendrift', 'Gründereffekt'],
    [
      'Umweltbedingung, die den Fortpflanzungserfolg beeinflusst',
      'Merkmal, das in einer Umwelt zu mehr überlebenden Nachkommen führt',
      'Zufällige Änderung von Allelhäufigkeiten, besonders in kleinen Populationen',
      'Neue Population geht aus wenigen Individuen mit nur einem Teil der Allele hervor',
    ],
    'Vererbung erworbener Eigenschaften',
    'Selektion bevorzugt Allele mit Vorteil, Gendrift verändert Häufigkeiten ohne Bezug zum Vorteil. Beim Gründereffekt trägt eine kleine Gründergruppe nur einen Ausschnitt des ursprünglichen Genpools.',
    'In sehr kleinen Populationen kann der Zufall Allele verschwinden lassen oder fest etablieren, auch wenn sie weder nützen noch schaden. Bei großen Populationen gleicht sich der Zufall eher aus.',
  ),
  se.sort(
    'insektizid-ablauf',
    'Wie breitet sich eine Insektizidresistenz in einer Schädlingspopulation aus? Ordne die Schritte.',
    [
      'In der Population tragen einzelne Tiere durch Mutation ein Resistenzallel',
      'Ein Insektizid wird auf dem Feld versprüht',
      'Nicht resistente Tiere sterben, resistente überleben und pflanzen sich fort',
      'Der Anteil des Resistenzallels in der nächsten Generation steigt',
      'Nach mehreren Generationen ist der Großteil der Population resistent',
    ],
    'Die Variante ist schon vor dem Einsatz des Mittels vorhanden. Erst dann wirkt der Selektionsfaktor, und der Allelanteil wächst mit jeder Generation.',
    'Mit jedem Einsatz desselben Wirkstoffs wird die Selektion verstärkt. Deshalb wechselt man in der Landwirtschaft die Wirkstoffe oder nutzt zusätzlich andere Verfahren der Schädlingsbekämpfung.',
  ),
  se.calc(
    'allelanteil',
    'Im Genpool einer Population befinden sich in dieser Aufgabe 1 000 Allele eines Gens, davon 80 Resistenzallele. Wie viel Prozent der Allele sind Resistenzallele?',
    8,
    '%',
    '80 : 1 000 = 0,08 = 8 %',
    'Der Anteil ergibt sich aus der Zahl der Resistenzallele geteilt durch die Gesamtzahl der Allele. 80 von 1 000 sind 8 Prozent.',
    'Allelhäufigkeiten geben an, welchen Anteil ein Allel am Genpool hat. Sie sind die Messgröße, an der man Evolution in Populationen erkennt.',
  ),
)

// ═══ lb2 Artbildung und Isolation (neu gebaut) ════════════════════════════════

const ab = bank('artb', 'Wikipedia: Artbildung', `${W}Artbildung`)

const ARTBILDUNG = gen(
  ab.sort(
    'ablauf-trennung',
    'Ordne die Schritte einer Artbildung nach räumlicher Trennung einer Population.',
    [
      'Eine Barriere (z. B. Gebirge oder Meeresarm) teilt die Population in zwei Teilpopulationen',
      'Zwischen den Teilpopulationen findet kein Genaustausch mehr statt',
      'In beiden Teilen entstehen unterschiedliche Mutationen, und unterschiedliche Selektionsfaktoren wirken',
      'Die Genpools unterscheiden sich über viele Generationen immer stärker',
      'Bei erneutem Kontakt entstehen keine fruchtbaren Nachkommen mehr: Es gibt zwei Arten',
    ],
    'Ohne Genaustausch entwickeln sich die Genpools unabhängig voneinander. Erst wenn die Unterschiede so groß sind, dass keine fruchtbaren Nachkommen mehr entstehen, spricht man von getrennten Arten.',
    'Dieser Weg der Artbildung ist bei Tieren häufig. Er dauert je nach Art, Generationsfolge und Umwelt von einigen Tausend bis zu Millionen Jahren.',
  ),
  ab.classify(
    'isolation-arten',
    'Um welche Form der Isolation handelt es sich? Ordne zu.',
    ['Räumliche (geografische) Isolation', 'Fortpflanzungsbiologische Isolation'],
    [
      ['Ein Gebirgszug trennt zwei Populationen einer Käferart', 0],
      ['Ein Fluss verändert seinen Lauf und trennt zwei Waldstücke', 0],
      ['Durch steigenden Meeresspiegel entsteht eine Insel', 0],
      ['Zwei Froscharten rufen zu verschiedenen Zeiten im Jahr', 1],
      ['Die Weibchen reagieren nur auf den Balzgesang der eigenen Art', 1],
      ['Die Geschlechtsorgane zweier Insektenarten passen nicht zueinander', 1],
    ],
    'Räumliche Isolation trennt die Lebensräume. Bei der fortpflanzungsbiologischen Isolation leben die Tiere im selben Gebiet, paaren sich aber nicht oder bekommen keine fruchtbaren Nachkommen.',
    'Beide Formen unterbrechen den Genaustausch. Meist beginnt die Trennung mit einer räumlichen Barriere, danach verstärken sich die Unterschiede im Erbgut und im Verhalten.',
  ),
  ab.mc(
    'galapagos',
    'Auf den Galápagos-Inseln leben mehrere Finkenarten, die von einer Ahnenart vom südamerikanischen Festland abstammen. Wie lässt sich das erklären?',
    'Getrennte Inselpopulationen entwickelten sich bei unterschiedlichem Nahrungsangebot durch Selektion auseinander.',
    [
      'Jede Insel erhielt bei ihrer Entstehung von Anfang an eine eigene, fertige Finkenart.',
      'Die Finken veränderten ihre Schnäbel bewusst, um neue Nahrung zu erschließen, und vererbten das.',
      'Auf den Inseln wirkte keine Selektion, daher blieben die Finken alle gleich und wurden nur zahlreicher.',
    ],
    'Die Inseln liegen weit auseinander, ein Genaustausch ist selten. Auf jeder Insel wirkten andere Nahrungsquellen und Konkurrenten als Selektionsfaktoren.',
    'Die Galápagos-Inseln sind vulkanischen Ursprungs und nie mit dem Festland verbunden gewesen. Darwin besuchte sie 1835 auf der Reise der Beagle.',
  ),
  ab.mc(
    'artgrenze',
    'Wann gelten zwei Teilpopulationen, die lange getrennt lebten, als eigene Arten?',
    'Wenn sie sich bei Kontakt nicht mehr fortpflanzen oder nur unfruchtbare Nachkommen haben.',
    [
      'Wenn sie dauerhaft in verschiedenen Ländern oder auf verschiedenen Kontinenten leben.',
      'Wenn sie sich äußerlich schon in einem einzigen Merkmal deutlich unterscheiden.',
      'Wenn die Mitglieder der beiden Gruppen verschieden groß oder verschieden alt werden.',
    ],
    'Entscheidend sind Fortpflanzungsschranken, nicht Aussehen oder Verbreitung. Auch äußerlich sehr ähnliche Arten können getrennt sein.',
    'Der Übergang ist fließend, weil sich die Fortpflanzungsfähigkeit nur allmählich verringert. Daher gibt es Grenzfälle wie Ringarten und Hybridzonen.',
  ),
  ab.match(
    'artbildungsbegriffe',
    'Ordne die Begriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Adaptive Radiation', 'Allopatrische Artbildung', 'Sympatrische Artbildung', 'Hybride'],
    [
      'Aus einer Stammart entstehen in kurzer Zeit viele Arten mit verschiedenen Lebensweisen',
      'Neue Arten nach räumlicher Trennung der Populationen',
      'Neue Art entsteht im selben Gebiet ohne räumliche Trennung',
      'Nachkommen aus der Paarung zweier verschiedener Arten',
    ],
    'Art, die nur auf Inseln vorkommt',
    'Die Vorsilben stammen aus dem Griechischen und bedeuten „anderswo“ und „am gleichen Ort“. Hybride sind oft unfruchtbar oder weniger lebensfähig.',
    'Ein solcher Vorgang beginnt häufig, wenn ein neuer Lebensraum mit vielen freien Nischen besiedelt wird. Beispiele sind Inseln und junge Seen.',
  ),
  ab.cause(
    'isolation-wirkung',
    'Welche Wirkung hat die Isolation? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Zwei Wiesenpflanzen blühen zu verschiedenen Zeiten', 'Der Pollen gelangt nicht von einer Art zur anderen'],
      ['Ein Meeresarm trennt zwei Landteile', 'Landtiere beider Seiten treffen sich nicht mehr zur Paarung'],
      ['Männchen zweier Grillenarten singen verschieden', 'Weibchen wählen nur Männchen der eigenen Art'],
    ],
    ['Beide Arten verschmelzen zu einer'],
    'Jede Isolationsform verhindert, dass die Genpools gemischt werden. Dadurch können sich Unterschiede aufbauen und erhalten.',
    'Fortpflanzungsbarrieren sind oft mehrfach vorhanden und verstärken sich gegenseitig. Sie müssen nicht vollständig sein, um die Entstehung neuer Arten zu fördern.',
  ),
  ab.multi(
    'radiation-beispiele',
    'Welche Beispiele gelten als adaptive Radiation? Wähle alle zutreffenden aus.',
    [
      'Die Darwinfinken der Galápagos-Inseln',
      'Die Buntbarsche der ostafrikanischen Seen',
      'Die Beuteltiere Australiens',
    ],
    [
      'Die Entstehung von Hunderassen durch Züchtung',
      'Die Zunahme dunkler Birkenspanner in Industriegebieten',
      'Die Ausbreitung der Hausmaus über alle Kontinente',
    ],
    'Bei einer adaptiven Radiation entstehen aus einer Stammart viele Arten mit unterschiedlichen Lebensweisen. Zucht und Selektion innerhalb einer Art führen dagegen nicht zu neuen Arten.',
    'Auch auf Hawaii entstanden aus einer eingewanderten Finkenart viele Arten von Kleidervögeln mit sehr verschiedenen Schnäbeln. Solche Vielfalt ist typisch, wenn Lebensräume neu besiedelt werden.',
  ),
  ab.curve(
    'genetischer-abstand',
    'Zwei getrennte Populationen sammeln unabhängig voneinander Mutationen an. Ein Teil davon geht durch Zufall verloren, ein anderer bleibt erhalten und verändert den Genpool.',
    {
      question:
        'Eine Population wird durch einen Fluss geteilt, der keinen Genaustausch mehr zulässt. Zeichne, wie sich die Zahl der Unterschiede im Erbgut zwischen den beiden Teilpopulationen in den ersten 10 000 Generationen verändert (Zahl der unterschiedlichen DNA-Positionen je 10 000 Positionen).',
      xAxis: { min: 0, max: 10, step: 2, label: 'Zeit in 1 000 Generationen' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Unterschiede je 10 000 Basen' },
      sample: pts([0, 0], [2, 10], [4, 20], [6, 30], [8, 40], [10, 50]),
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 10 },
        { type: 'startsAt', y: 0, tol: 5 },
      ],
      solution: 'Kurve, die bei 0 beginnt und gleichmäßig ansteigt.',
      explanation: 'Zu Beginn sind beide Teilpopulationen genetisch gleich. Mit jeder Generation kommen neue Unterschiede dazu, die wegen der Trennung nicht mehr ausgeglichen werden.',
    },
  ),
  ab.calc(
    'buntbarsche',
    'Der Viktoriasee ist in dieser Aufgabe etwa 15 000 Jahre alt. In ihm leben rund 500 Buntbarscharten, die von wenigen Stammarten abstammen. Wie viele Jahre kommen rechnerisch im Mittel auf eine neue Art?',
    30,
    'Jahre',
    '15 000 : 500 = 30',
    'Man teilt das Alter des Sees durch die Artenzahl. Wegen der vielen freien Nischen verlief die Artbildung hier außergewöhnlich schnell.',
    'Der Viktoriasee wurde bei neuen Untersuchungen als sehr jung eingestuft, nachdem er zwischendurch trocken lag. Altersangaben werden in der Forschung noch diskutiert.',
  ),
  ab.text(
    'hybride',
    'Wie nennt man die Nachkommen aus der Paarung zweier verschiedener Arten, zum Beispiel ein Maultier? Gib den Fachbegriff ein.',
    ['Hybride', 'Hybrid', 'Bastard', 'Artbastard'],
    'Hybride (Bastarde)',
    'Solche Nachkommen vereinen Erbgut aus zwei Genpools. Sie sind häufig unfruchtbar oder lebensschwach.',
    'Bei Pflanzen sind solche Nachkommen oft fruchtbar und können Ausgangspunkt neuer Arten sein. Bei Tieren ist das viel seltener.',
  ),
  ab.mc(
    'polyploid',
    'Wie kann bei Pflanzen eine neue Art im selben Gebiet entstehen, ohne dass eine räumliche Barriere nötig ist?',
    'Durch Vervielfachung des Chromosomensatzes; mit der Ausgangsart sind keine fruchtbaren Nachkommen mehr möglich.',
    [
      'Durch langes Hungern der Pflanzen in mehreren aufeinanderfolgenden trockenen Sommern, das ihr Erbgut verändert.',
      'Durch Düngung des Bodens, die das Erbgut der Pflanzen nach und nach verändert.',
      'Durch den Wechsel der Blütenfarbe innerhalb eines Jahres, der die Bestäuber verändert.',
    ],
    'Bei Pflanzen führt eine Genommutation manchmal sofort zu einer Fortpflanzungsschranke. Solche Pflanzen können sich nur untereinander oder selbst bestäuben.',
    'Viele Kulturpflanzen wie Weizen und Kartoffel haben mehrfache Chromosomensätze. Bei Tieren kommt Polyploidie nur selten vor.',
  ),
  ab.cloze(
    'isolation-satz',
    'Ergänze den Text zur Isolation.',
    'Trennt eine Barriere die Lebensräume zweier Teilpopulationen, spricht man von ___ Isolation. Sind ihre Genpools so verschieden, dass keine fruchtbaren Nachkommen entstehen, liegt eine ___ Isolation vor.',
    [['räumlicher', 'geografischer', 'geographischer', 'räumliche', 'geografische', 'geographische'], ['genetische', 'genetischer', 'fortpflanzungsbiologische', 'fortpflanzungsbiologischer', 'reproduktive']],
    'Die räumliche Trennung ist meist der erste Schritt. Die genetische Isolation entsteht später als Folge der unterschiedlichen Entwicklung.',
    'Eine vollständige Trennung der Genpools bildet den Abschluss der Artbildung. Bis dahin kann gelegentlich noch Genaustausch stattfinden.',
  ),
  ab.classify(
    'barrieren-zeitpunkt',
    'Wirkt die Fortpflanzungsbarriere vor oder nach der Befruchtung? Ordne zu.',
    ['Vor der Befruchtung', 'Nach der Befruchtung'],
    [
      ['Verschiedene Balzgesänge', 0],
      ['Verschiedene Paarungszeiten', 0],
      ['Spermien dringen nicht in die Eizelle der anderen Art ein', 0],
      ['Hybride sind unfruchtbar', 1],
      ['Hybrid-Embryonen sterben früh', 1],
      ['Hybride sind wenig lebensfähig', 1],
    ],
    'Manche Barrieren verhindern schon die Paarung oder Befruchtung. Andere wirken erst bei den Nachkommen, die dann schwach oder unfruchtbar sind.',
    'Barrieren vor der Befruchtung sparen den Eltern Fortpflanzungsaufwand. Sie werden deshalb durch Selektion oft verstärkt, wenn Mischlinge Nachteile haben.',
  ),
  ab.classify(
    'allo-sympatrisch',
    'Handelt es sich um eine Artbildung mit oder ohne räumliche Trennung? Ordne zu.',
    ['Mit räumlicher Trennung', 'Ohne räumliche Trennung'],
    [
      ['Ein neu entstandenes Gebirge teilt eine Käferpopulation', 0],
      ['Finken besiedeln verschiedene Inseln und entwickeln sich getrennt', 0],
      ['Pflanze mit verdoppeltem Chromosomensatz im selben Wiesenbereich', 1],
      ['Fliegen spalten sich in Rassen auf, die verschiedene Wirtspflanzen im selben Gebiet nutzen', 1],
    ],
    'Räumliche Trennung ist der häufigste Weg zur Artbildung. Ohne Trennung braucht es Mechanismen wie Chromosomenvervielfachung oder Spezialisierung auf verschiedene Ressourcen.',
    'Auch ohne räumliche Barriere können Fortpflanzungsschranken entstehen. Ein bekanntes Beispiel sind Fliegen, die sich auf Weißdorn und später auf Äpfel spezialisierten.',
  ),
  ab.text(
    'genfluss',
    'Wie nennt man den Austausch von Allelen zwischen Populationen durch Paarung von Tieren oder Pollenübertragung? Gib den Fachbegriff ein.',
    ['Genfluss', 'Genaustausch', 'Gentransfer'],
    'Genfluss',
    'Er hält die Genpools benachbarter Populationen ähnlich. Wird er unterbrochen, können sie sich eigenständig entwickeln.',
    'Der Austausch kann durch wandernde Individuen oder durch den Transport von Pollen und Samen entstehen. Barrieren wie Gebirge oder Meere schränken ihn ein.',
  ),
  ab.mc(
    'ringart',
    'Rund um den Nordpol leben Möwenpopulationen, bei denen sich jeweils Nachbarn kreuzen. Am Ende des Rings paaren sich zwei Formen, die im selben Gebiet leben, nicht mehr. Was zeigt diese Ringart?',
    'Artbildung ist ein allmählicher Vorgang mit Zwischenstufen.',
    [
      'Arten entstehen plötzlich und ohne Zwischenstufen.',
      'Alle Möwen gehören zu einer einzigen, unveränderlichen Art.',
      'Räumliche Trennung spielt für die Artbildung keine Rolle.',
    ],
    'In Ringarten sieht man alle Stufen der Artentstehung gleichzeitig. Zwischen den Gliedern des Rings ist der Genfluss über Nachbarn möglich, an den Enden aber nicht.',
    'Die Deutung der Möwen als Ringart ist in der Forschung umstritten. Die Salamander der Gattung Ensatina in Kalifornien gelten als klareres Beispiel.',
  ),
)

// ═══ lb2 Belege für die Evolution (neu gebaut) ════════════════════════════════

const be = bank('beleg', 'Wikipedia: Belege der Evolution', `${W}Evolution`)

const EVOLUTIONSBELEGE = gen(
  be.classify(
    'homolog-analog',
    'Beruhen die Ähnlichkeiten auf Homologie oder auf Analogie? Ordne zu.',
    ['Homologie', 'Analogie'],
    [
      ['Arm des Menschen und Flügel der Fledermaus', 0],
      ['Brustflosse des Wals und Vorderbein des Pferdes', 0],
      ['Vogelflügel und Libellenflügel', 1],
      ['Grabbein des Maulwurfs und Grabbein der Maulwurfsgrille', 1],
      ['Linsenauge des Tintenfischs und Linsenauge des Menschen', 1],
      ['Blattdornen der Berberitze und gewöhnliche Laubblätter derselben Art', 0],
    ],
    'Homologe Organe haben denselben Grundbauplan durch gemeinsame Abstammung, auch wenn sie unterschiedlich genutzt werden. Analoge Organe erfüllen ähnliche Aufgaben, sind aber unabhängig entstanden.',
    'Ähnliche Umweltanforderungen führen bei nicht näher verwandten Arten zu ähnlichen Körperformen. Man nennt das Konvergenz.',
  ),
  be.mc(
    'homologiekriterien',
    'Woran erkennt man, dass zwei Organe homolog sind?',
    'An gleicher Lage, gleichem Grundbauplan und gleicher Entwicklung, auch bei verschiedener Funktion.',
    [
      'An gleicher Funktion, auch wenn die Organe an ganz verschiedenen Stellen im Körper liegen.',
      'An ähnlicher Größe und Farbe, auch wenn die Bauteile verschieden aufgebaut sind.',
      'An der gleichen Anzahl von Zellen, aus denen die beiden Organe bestehen.',
    ],
    'Die Homologiekriterien sind Lage, spezielle Qualität und Kontinuität. Die Funktion darf stark abweichen, wie bei Flügel und Flosse.',
    'Der Begriff geht auf den Anatomen Richard Owen zurück. Erst Darwin deutete Homologie als Folge gemeinsamer Abstammung.',
  ),
  be.multi(
    'vordergliedmasse',
    'Welche Knochen gehören zum Grundbauplan der Wirbeltier-Vordergliedmaße? Wähle alle zutreffenden aus.',
    ['Oberarmknochen', 'Elle', 'Speiche', 'Handwurzelknochen', 'Fingerknochen'],
    ['Oberschenkelknochen', 'Schienbein', 'Wirbelkörper'],
    'Der Grundbauplan besteht aus einem Knochen im Oberarm, zwei Unterarmknochen, Handwurzel, Mittelhand und Fingern. Oberschenkel und Schienbein gehören zur Hintergliedmaße.',
    'Bei Fledermaus, Wal, Maulwurf und Mensch sind diese Knochen verschieden lang, aber in gleicher Anordnung vorhanden. Beim Pferd sind sie auf wenige Strahlen reduziert.',
  ),
  be.classify(
    'archaeopteryx',
    'Archaeopteryx zeigt Merkmale zweier Tiergruppen. Ordne die Merkmale zu.',
    ['Merkmal der Kriechtiere', 'Merkmal der Vögel'],
    [
      ['Bezahnte Kiefer', 0],
      ['Lange Schwanzwirbelsäule', 0],
      ['Krallen an den Fingern', 0],
      ['Federn mit Schwungfedern', 1],
      ['Flügel', 1],
      ['Gabelbein', 1],
    ],
    'Zähne, lange Schwanzwirbelsäule und Fingerkrallen kennt man von Kriechtieren. Federn, Flügel und Gabelbein sind Vogelmerkmale.',
    'Die ersten Funde stammen aus dem Solnhofener Plattenkalk in Bayern und sind etwa 150 Millionen Jahre alt. Heute kennt man viele gefiederte Dinosaurier, die ebenfalls Merkmale beider Gruppen vereinen.',
  ),
  be.mc(
    'quastenflosser',
    'Der Quastenflosser Latimeria wurde 1938 lebend entdeckt. Was macht ihn für die Evolutionsforschung wichtig?',
    'Er gehört zu den Fleischflossern, die mit den Vorfahren der Landwirbeltiere verwandt sind.',
    [
      'Er ist der direkte Vorfahre aller heutigen Landwirbeltiere, die aus ihm hervorgingen.',
      'Er zeigt, dass Fische ihre Flossen bei einem Landgang in Beine umwandelten.',
      'Er beweist, dass es keine ausgestorbenen Tiergruppen gibt, weil alle noch leben.',
    ],
    'Er ist ein Verwandter der Landwirbeltiere und ähnelt in Merkmalen Fossilien aus dem Erdaltertum. Er ist aber kein direkter Vorfahre, sondern entwickelte sich selbst weiter.',
    'Man nennt solche Arten lebende Fossilien. Sie zeigen ursprüngliche Merkmale, haben aber ebenfalls Millionen Jahre Evolution hinter sich.',
  ),
  be.cause(
    'zwischenformen',
    'Welche Aussage lässt sich aus dem Fossil ableiten? Ordne zu. Eine Aussage bleibt übrig.',
    [
      ['Archaeopteryx mit Federn und Reptilienmerkmalen', 'Vögel stammen von Kriechtieren ab'],
      ['Tiktaalik mit Flossen und Hals im Devon', 'Übergang zwischen Fischen und Landwirbeltieren'],
      ['Fossilreihe des Pferdes vom Hyracotherium bis zum heutigen Pferd', 'Zunahme der Körpergröße bei Rückgang der Zehenzahl'],
    ],
    ['Erworbene Eigenschaften werden vererbt'],
    'Fossilien mit Merkmalen zweier Gruppen zeigen verwandtschaftliche Beziehungen. Reihen aus mehreren Schichten zeigen Veränderungen über Millionen Jahre.',
    'Zwischenformen sind Fossilien, die Merkmale einer älteren und einer jüngeren Gruppe vereinen. Ein bekannter Fund dieser Art gelang 2004 auf der Insel Ellesmere in Kanada.',
  ),
  be.sort(
    'fossilbildung',
    'Ordne die Schritte der Entstehung eines Fossils.',
    [
      'Ein Tier stirbt und sinkt auf den Gewässergrund',
      'Sediment bedeckt den Körper rasch und schließt ihn von Sauerstoff ab',
      'Weichteile zersetzen sich, Skelettteile bleiben erhalten',
      'Mineralien dringen in die Hartteile ein und versteinern sie',
      'Gesteinsschichten werden angehoben und abgetragen, das Fossil wird freigelegt',
    ],
    'Fossilien entstehen nur unter besonderen Bedingungen, deshalb ist der Fossilbericht lückenhaft. Schnelle Einbettung und Luftabschluss verhindern Fäulnis und Fraß.',
    'Neben Versteinerungen gibt es Abdrücke, Steinkerne, Bernsteineinschlüsse und im Eis konservierte Tiere. Manche Spuren, wie Fußabdrücke, zeigen Verhalten.',
  ),
  be.calc(
    'c14-25',
    'Die Halbwertszeit von Kohlenstoff-14 beträgt in dieser Aufgabe 5 730 Jahre. Eine Holzprobe enthält nur noch 25 % des ursprünglichen C-14. Wie alt ist sie (in Jahren)?',
    11460,
    'Jahre',
    '25 % = 2 Halbwertszeiten: 2 · 5 730 = 11 460',
    '100 % → 50 % → 25 %. Das sind zwei Halbwertszeiten, also 2 · 5 730 Jahre.',
    'Lebewesen nehmen C-14 ständig auf, nach dem Tod nicht mehr. Der Rest nimmt dann mit gleichbleibender Halbwertszeit ab.',
  ),
  be.calc(
    'c14-125',
    'Die Halbwertszeit von Kohlenstoff-14 beträgt in dieser Aufgabe 5 730 Jahre. Ein Knochen enthält nur noch 12,5 % des ursprünglichen C-14. Wie alt ist er (in Jahren)?',
    17190,
    'Jahre',
    '12,5 % = 3 Halbwertszeiten: 3 · 5 730 = 17 190',
    'Es gilt 100 % → 50 % → 25 % → 12,5 %, also drei Halbwertszeiten.',
    'Die Radiokarbonmethode eignet sich für organische Reste bis etwa 50 000 Jahre. Für ältere Funde nutzt man andere Elemente mit längerer Halbwertszeit.',
  ),
  be.curve(
    'zerfallskurve',
    'Radioaktive Atome zerfallen nach statistischen Gesetzen. Die Zeit, in der sich die Menge halbiert, ist für jedes Isotop konstant.',
    {
      question:
        'Eine Probe enthält nach dem Tod eines Lebewesens zu Beginn 100 % des Kohlenstoff-Isotops C-14. Die Halbwertszeit beträgt 5 730 Jahre. Zeichne den Anteil des noch vorhandenen C-14 für die ersten 24 000 Jahre (Zeitachse in Tausend Jahren).',
      xAxis: { min: 0, max: 24, step: 4, label: 'Zeit in 1 000 Jahren' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Anteil an C-14 in %' },
      sample: pts([0, 100], [5.73, 50], [11.46, 25], [17.19, 12.5], [22.92, 6.3]),
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 24 },
        { type: 'startsAt', y: 100, tol: 8 },
        { type: 'passesThrough', x: 5.73, y: 50, tolX: 1.5, tolY: 10 },
        { type: 'passesThrough', x: 11.46, y: 25, tolX: 2, tolY: 10 },
      ],
      solution: 'Fallende Kurve von 100 % über 50 % (5 730 Jahre) und 25 % (11 460 Jahre), die sich langsam der Nulllinie nähert.',
      explanation: 'Nach jeder Halbwertszeit halbiert sich der Rest. Deshalb fällt die Kurve zuerst steil und flacht dann ab.',
    },
  ),
  be.match(
    'datierung',
    'Ordne jedem Verfahren seine Anwendung zu. Eine Anwendung passt zu keinem Verfahren.',
    ['Schichtenfolge', 'Leitfossilien', 'Radiokarbonmethode', 'Kalium-Argon-Methode'],
    [
      'Tiefer liegende Schichten sind in ungestörter Lagerung älter',
      'Gleiche Fossilien kennzeichnen gleichaltrige Schichten an verschiedenen Orten',
      'Datierung organischer Reste bis etwa 50 000 Jahre',
      'Datierung vulkanischer Gesteine über Millionen Jahre',
    ],
    'Zählen der Jahresringe bei Knochen',
    'Relative Verfahren bringen Funde in eine Reihenfolge, absolute Verfahren liefern Zahlenwerte. Radiometrische Methoden nutzen Zerfallsreihen mit passender Halbwertszeit.',
    'Funde zwischen zwei datierbaren Vulkanascheschichten lassen sich in ein Zeitfenster einordnen. So werden Fossilien in Ostafrika oft datiert.',
  ),
  be.classify(
    'beleg-gruppen',
    'Welcher Gruppe von Belegen gehört das Beispiel an? Ordne zu.',
    ['Fossilfunde', 'Vergleichende Anatomie', 'Embryologie', 'Molekularbiologie'],
    [
      ['Abdruck eines Trilobiten im Gestein', 0],
      ['Beckenreste bei Walen', 1],
      ['Schlundtaschen bei Embryonen von Fisch und Mensch', 2],
      ['Ähnliche Basenfolge eines Gens bei Mensch und Schimpanse', 3],
    ],
    'Jede Gruppe liefert unabhängige Hinweise auf gemeinsame Abstammung. Dass alle in dieselbe Richtung weisen, macht die Theorie besonders belastbar.',
    'Fossilien zeigen die Abfolge in der Zeit, Anatomie und Embryologie gemeinsame Baupläne. Molekulare Daten erlauben quantitative Vergleiche.',
  ),
  be.text(
    'rudiment',
    'Wie nennt man Organe, die bei einer Art zurückgebildet sind und ihre ursprüngliche Aufgabe verloren haben, bei Verwandten aber voll ausgebildet sind (z. B. Beckenreste beim Wal)? Gib den Fachbegriff ein.',
    ['Rudiment', 'Rudimente', 'rudimentäres Organ', 'rudimentäre Organe'],
    'Rudiment (rudimentäres Organ)',
    'Solche Strukturen sind Reste früherer Organe. Sie sind für die Abstammung aussagekräftig, weil sie bei Vorfahren noch funktionierten.',
    'Beim Menschen gelten Steißbein und Wurmfortsatz als Beispiele. Auch beim Kiwi sind die Flügel stark verkleinert.',
  ),
  be.calc(
    'sequenzvergleich',
    'Ein Genabschnitt hat beim Menschen die Basenfolge ATGGCTAACGTC, beim Gorilla ATGGCCAATGTC. An wie vielen Stellen unterscheiden sich die beiden Abschnitte?',
    2,
    'Stellen',
    'Unterschiede an Position 6 (T/C) und Position 9 (C/T)',
    'Man vergleicht Base für Base: Nur an der sechsten und neunten Stelle stehen verschiedene Basen.',
    'Je weniger Unterschiede in vergleichbaren DNA-Abschnitten, desto näher sind zwei Arten verwandt. Aus der Zahl der Unterschiede kann man Stammbäume berechnen.',
  ),
  be.sort(
    'pferdereihe',
    'Ordne die Vorfahren und Verwandten des heutigen Pferdes nach ihrem Auftreten in der Erdgeschichte, die ältesten zuerst.',
    [
      'Hyracotherium (etwa fuchsgroß, vorn vier Zehen)',
      'Mesohippus (drei Zehen)',
      'Merychippus (eine kräftige Zehe, Nebenzehen verkümmert)',
      'Equus (heutiges Pferd, eine Zehe)',
    ],
    'Die Fossilien liegen in übereinanderliegenden Gesteinsschichten. In der Reihe nehmen Körpergröße und Zahnoberfläche zu, die Zehenzahl sinkt.',
    'Die Reihe verläuft nicht geradlinig, es gab viele Seitenlinien. Sie zeigt aber, wie sich Merkmale über viele Millionen Jahre verändern.',
  ),
  be.mc(
    'embryo',
    'Warum ähneln sich die Embryonen von Fisch, Molch, Huhn und Mensch in frühen Stadien stärker als später?',
    'Sie gehen auf gemeinsame Vorfahren zurück, deren Entwicklungsprogramm in allen Gruppen noch vorhanden ist.',
    [
      'Jedes Tier durchläuft im Embryo vollständig die Gestalt aller seiner Vorfahren.',
      'Alle Embryonen werden von der Mutter im Körper ernährt und sehen deshalb gleich aus.',
      'Die frühen Stadien sind zu klein und zu unfertig, als dass man Unterschiede erkennen könnte.',
    ],
    'Gene, die den Körperbauplan steuern, sind bei Wirbeltieren sehr ähnlich. Unterschiede entstehen später im Verlauf der Entwicklung.',
    'Die frühere Behauptung, ein Embryo wiederhole stammesgeschichtliche Stufen vollständig, gilt als überholt. Erhalten bleiben vor allem frühe Entwicklungsschritte.',
  ),
)

// ═══ lb2 Historische Evolutionstheorien (neu gebaut) ══════════════════════════

const th = bank('theo', 'Wikipedia: Evolutionstheorie', `${W}Evolutionstheorie`)

const EVOLUTIONSTHEORIE = gen(
  th.match(
    'forscher-idee',
    'Ordne jedem Naturforscher seine zentrale Idee zu. Eine Idee passt zu keiner Person.',
    ['Carl von Linné', 'Jean-Baptiste de Lamarck', 'Charles Darwin', 'Thomas Malthus'],
    [
      'Ordnungssystem der Lebewesen mit zweiteiligen Artnamen',
      'Gebrauch und Nichtgebrauch verändern Organe, die Änderung wird vererbt',
      'Natürliche Selektion bei Variabilität und Überproduktion',
      'Bevölkerungen wachsen schneller als ihre Nahrungsgrundlage',
    ],
    'Entdeckung der Vererbungsregeln an Erbsen',
    'Darwin knüpfte an Gedanken von Malthus über das Bevölkerungswachstum an. Lamarck entwarf als einer der Ersten eine Theorie zur Veränderung der Arten.',
    'Die Ideen bauen zeitlich aufeinander auf und widersprechen sich teils. Erst mit der späteren Vererbungslehre erhielt eine von ihnen eine gesicherte Grundlage.',
  ),
  th.classify(
    'lamarck-darwin',
    'Welche Erklärung der Halslänge von Giraffen entspricht Lamarck, welche Darwin? Ordne zu.',
    ['Lamarck', 'Darwin'],
    [
      ['Durch Strecken nach hohen Blättern verlängert sich der Hals, und die Verlängerung wird vererbt', 0],
      ['Unter den Vorfahren gab es erblich bedingte Unterschiede in der Halslänge', 1],
      ['Tiere mit längerem Hals hatten bei Nahrungsknappheit mehr überlebende Nachkommen', 1],
      ['Das Streben, höher zu reichen, bewirkte das Wachstum des Halses', 0],
      ['Es werden mehr Nachkommen geboren, als Nahrung für alle vorhanden ist', 1],
      ['Organe, die oft gebraucht werden, werden stärker und diese Stärkung wird vererbt', 0],
    ],
    'Lamarck erklärte Veränderung durch Gebrauch und Vererbung erworbener Eigenschaften. Darwin ging von vorhandener erblicher Variation aus, die durch Selektion ausgelesen wird.',
    'Nach heutigem Wissen verändern erworbene Eigenschaften das Erbgut der Keimzellen nicht. Die Vorstellung einer Entwicklung nach Bedarf ist deshalb widerlegt.',
  ),
  th.mc(
    'giraffe',
    'Welche Aussage zur Entstehung langer Giraffenhälse stimmt mit dem heutigen Wissen überein?',
    'Es gab erbliche Unterschiede in der Halslänge; langhalsige Tiere hinterließen im Mittel mehr Nachkommen.',
    [
      'Giraffen reckten ihre Hälse nach oben, dadurch wurden sie länger und das wurde an die Jungen vererbt.',
      'Die Giraffen brauchten längere Hälse, um an hohe Blätter zu gelangen, und bekamen sie deshalb.',
      'Der Hals wurde von Generation zu Generation gezielt verlängert, bis er für das Futter perfekt passte.',
    ],
    'Variation entsteht durch Mutation und Rekombination, nicht aus Bedarf. Die Umwelt wirkt anschließend auswählend.',
    'Welche Selektionsfaktoren den langen Hals begünstigten, wird bis heute diskutiert. Neben Nahrung kommen Kämpfe um Partner und Sichtweite in Betracht.',
  ),
  th.sort(
    'darwin-argumentation',
    'Darwin geht von erblicher Variabilität in einer Population aus. Ordne die weiteren Schritte seiner Argumentation.',
    [
      'Es werden mehr Nachkommen geboren, als Ressourcen für alle vorhanden sind',
      'Die Individuen konkurrieren um knappe Ressourcen',
      'Individuen mit vorteilhaften erblichen Merkmalen überleben und pflanzen sich häufiger fort',
      'Der Anteil der vorteilhaften Allele in der Population steigt',
      'Über viele Generationen verändert sich die Population',
    ],
    'Aus Überproduktion folgt Konkurrenz, daraus unterschiedlicher Fortpflanzungserfolg. Erst die Vererbung dieser Merkmale führt zur Veränderung der Population.',
    'Darwin nannte diesen Auswahlvorgang „natürliche Zuchtwahl“ in Anlehnung an die Auswahl durch Züchter. Von Genen wusste er noch nichts.',
  ),
  th.calc(
    'ueberproduktion',
    'Ein Kabeljauweibchen legt in dieser Aufgabe etwa 2 000 000 Eier. Im Mittel erreichen 2 Nachkommen die Geschlechtsreife. Auf wie viele Eier kommt ein erwachsener Nachkomme?',
    1000000,
    'Eier',
    '2 000 000 : 2 = 1 000 000',
    'Man teilt die Zahl der Eier durch die Zahl der überlebenden Nachkommen. Das zeigt, wie wenige von sehr vielen Nachkommen überleben.',
    'Darwin schloss aus solchen Zahlen auf einen Kampf ums Dasein. Mehr Nachkommen als Platz und Nahrung erlauben, setzen eine Auslese in Gang.',
  ),
  th.curve(
    'wachstum-ohne-grenzen',
    'In der Natur wird das Wachstum von Populationen durch Nahrungsmangel, Fressfeinde und Krankheiten begrenzt. Ohne solche Bremsen hängt die Vermehrung allein von der Zahl der Nachkommen je Generation ab.',
    {
      question:
        'Eine Population beginnt in dieser Aufgabe mit 2 Tieren. Jede Generation verdoppelt sich die Zahl, weil alle Nachkommen überleben. Zeichne die Anzahl der Tiere für die Generationen 0 bis 5.',
      xAxis: { min: 0, max: 5, step: 1, label: 'Generation' },
      yAxis: { min: 0, max: 70, step: 10, label: 'Anzahl der Tiere' },
      target: { type: 'samples', points: Array.from({ length: 51 }, (_, i) => [i / 10, 2 * 2 ** (i / 10)] as [number, number]) },
      features: [{ type: 'passesThrough', x: 0, y: 2, tolY: 6 }],
      solution: 'Kurve, die bei 2 beginnt und immer steiler ansteigt: 2, 4, 8, 16, 32, 64.',
      explanation: 'Verdoppelt sich die Zahl jeder Generation, wächst sie immer schneller. In der Natur bremsen Nahrungsmangel, Fressfeinde und Krankheiten dieses Wachstum.',
    },
  ),
  th.mc(
    'beagle',
    'Welche Beobachtung auf der Reise der Beagle regte Darwin zum Nachdenken über die Veränderlichkeit der Arten an?',
    'Verwandte Arten, etwa Finken und Riesenschildkröten, unterschieden sich von Insel zu Insel.',
    [
      'Alle Inseln waren von genau denselben Arten besiedelt wie das südamerikanische Festland.',
      'Die Tiere der Inseln glichen vollständig den Tieren, die Darwin aus Europa kannte.',
      'Die Tiere der Inseln waren von den Seeleuten gezüchtet und eingeführt worden.',
    ],
    'Die Unterschiede waren nur dann zu verstehen, wenn Arten sich verändern können. Darwin wertete die Funde erst Jahre nach der Reise (1831 bis 1836) aus.',
    'Wichtig für seine Gedanken waren auch Fossilfunde in Südamerika und die Auseinandersetzung mit der Geologie von Charles Lyell. Er veröffentlichte seine Theorie erst 1859.',
  ),
  th.text(
    'darwin-jahr',
    'In welchem Jahr erschien Charles Darwins Hauptwerk „Über die Entstehung der Arten“? Gib die Jahreszahl ein.',
    ['1859'],
    '1859',
    'Das Buch erschien im November 1859 und war schnell vergriffen.',
    'Der Naturforscher Alfred Russel Wallace war unabhängig von Darwin zu einem ähnlichen Ergebnis gekommen. Beide stellten ihre Gedanken 1858 gemeinsam vor.',
  ),
  th.cause(
    'darwin-schritte',
    'Welche Bedeutung hat der Gedankenschritt für Darwins Theorie? Ordne zu. Eine Bedeutung bleibt übrig.',
    [
      ['Käfer unterscheiden sich erblich in der Färbung', 'Material, aus dem die Selektion auswählt'],
      ['Es schlüpfen viel mehr Käfer, als überleben können', 'Konkurrenz um Ressourcen und Auslese'],
      ['Gut getarnte Käfer werden seltener gefressen', 'Unterschiedlicher Fortpflanzungserfolg'],
    ],
    ['Käfer verändern ihre Färbung gezielt nach Bedarf'],
    'Variation, Überproduktion und unterschiedlicher Fortpflanzungserfolg bilden zusammen den Mechanismus der Selektion. Eine gezielte Anpassung nach Bedarf gehört nicht dazu.',
    'Die Theorie benötigt keine Planung und kein Ziel. Dass Lebewesen gut angepasst erscheinen, ist das Ergebnis vieler aufeinanderfolgender Auswahlschritte.',
  ),
  th.mc(
    'zuechtung-argument',
    'Warum zog Darwin die Züchtung von Tauben und Haustieren als Argument heran?',
    'Züchter wählen Tiere mit gewünschten Merkmalen aus und verändern so Formen; ähnlich wirkt Auslese in der Natur.',
    [
      'Er wollte zeigen, dass Haustiere von Natur aus anders gebaut sind als Wildtiere.',
      'Er hielt Züchter für die Entdecker der Vererbungsregeln, die später Mendel beschrieb.',
      'Er wollte belegen, dass erworbene Eigenschaften an die Nachkommen vererbt werden.',
    ],
    'Variabilität und Vererbung sind bei Haustieren gut sichtbar. Die künstliche Auslese des Menschen diente Darwin als Modell für die natürliche Auslese.',
    'Darwin züchtete selbst Tauben und stand mit Züchtern im Briefwechsel. Die Vielfalt der Taubenrassen entstand aus der Felsentaube.',
  ),
  th.multi(
    'lamarck-aussagen',
    'Welche Aussagen zu Lamarck sind richtig? Wähle alle zutreffenden aus.',
    [
      'Er nahm an, dass häufig gebrauchte Organe stärker werden und seltener gebrauchte verkümmern.',
      'Er nahm an, dass erworbene Eigenschaften vererbt werden.',
      'Er veröffentlichte seine Theorie 1809 in der „Philosophie zoologique“.',
    ],
    [
      'Er erklärte Anpassungen durch natürliche Selektion.',
      'Er stellte die zweiteilige Namengebung der Arten auf.',
      'Seine Annahme von der Vererbung erworbener Eigenschaften gilt als belegt.',
    ],
    'Lamarcks Theorie war ein früher Versuch, Wandel der Arten zu erklären. Der angenommene Vererbungsweg lässt sich aber nicht nachweisen.',
    'Er prägte als einer der Ersten den Begriff Biologie. Von August Weismann stammen die Versuche an Mäusen, deren Schwänze durch viele Generationen gekürzt wurden und die Nachkommen blieben trotzdem langschwänzig.',
  ),
  th.sort(
    'werke-zeit',
    'Ordne die Werke nach ihrem Erscheinen, das früheste zuerst.',
    [
      'Linné: Systema Naturae',
      'Lamarck: Philosophie zoologique',
      'Darwin: Über die Entstehung der Arten',
      'Mendel: Versuche über Pflanzenhybride',
    ],
    'Linnés System erschien 1735, Lamarcks Werk 1809, Darwins Buch 1859 und Mendels Arbeit 1866. Mendels Regeln blieben lange unbeachtet.',
    'Die Verbindung von Selektionstheorie und Genetik führte im 20. Jahrhundert zur Synthetischen Evolutionstheorie. Sie erklärt Evolution mit Mutation, Rekombination, Selektion und Isolation.',
  ),
  th.match(
    'darwin-begriffe',
    'Ordne die Begriffe aus Darwins Theorie ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Variabilität', 'Überproduktion', 'Kampf ums Dasein', 'Natürliche Selektion'],
    [
      'Erbliche Unterschiede zwischen Individuen',
      'Mehr Nachkommen, als überleben können',
      'Konkurrenz um begrenzte Ressourcen',
      'Unterschiedlicher Fortpflanzungserfolg aufgrund erblicher Merkmale',
    ],
    'Gezielte Veränderung des Erbguts nach Bedarf',
    'Der Begriff „Kampf ums Dasein“ meint nicht nur Kämpfe, sondern auch die Konkurrenz um Nahrung, Raum und Partner. Auch Zusammenarbeit kann den Erfolg erhöhen.',
    'Die Begriffe beschreiben zusammen eine logische Kette. Für Darwin war der Wandel der Arten das Ergebnis dieser Kette über lange Zeit.',
  ),
  th.classify(
    'beispiele-erklaert',
    'Wie würde Lamarck, wie die heutige Selektionstheorie die Beobachtung erklären? Ordne zu.',
    ['Erklärung nach Lamarck', 'Erklärung nach der Selektionstheorie'],
    [
      ['Die Augen der Höhlenfische verkümmerten durch Nichtgebrauch, und das wurde vererbt', 0],
      ['Zufällig entstandene Allele für verkleinerte Augen schadeten in der Dunkelheit nicht und breiteten sich aus', 1],
      ['Die Vorfahren der Kakteen dehnten ihre Sprosse bei Wassermangel, und die Dehnung wurde vererbt', 0],
      ['Pflanzen mit dickeren Wasser speichernden Sprossen überstanden Trockenzeiten häufiger und hatten mehr Nachkommen', 1],
    ],
    'Nach Lamarck verändert der Organismus sich selbst und gibt es weiter. In der Selektionstheorie entscheiden vorhandene erbliche Unterschiede über den Fortpflanzungserfolg.',
    'Die Rückbildung der Augen bei Höhlentieren wird heute meist durch Mutationen und Selektion auf Energieersparnis erklärt. Ein Gebrauchseffekt auf das Erbgut ist nicht nachgewiesen.',
  ),
  th.text(
    'selektion-begriff',
    'Wie nennt man die von der Umwelt ausgehende Auslese von Individuen mit bestimmten erblichen Merkmalen? Gib den Fachbegriff ein.',
    ['natürliche Selektion', 'Selektion', 'natürliche Auslese', 'Auslese', 'natürliche Zuchtwahl'],
    'Natürliche Selektion (natürliche Auslese)',
    'Der Begriff wurde von Darwin in Anlehnung an die Auswahl durch Züchter geprägt. Die Umwelt übernimmt dabei die Rolle des Züchters.',
    'Im Gegensatz zur Zucht verfolgt die Natur kein Ziel. Welche Merkmale von Vorteil sind, hängt von den jeweiligen Umweltbedingungen ab.',
  ),
  th.calc(
    'malthus',
    'Nach Malthus verdoppelt sich in dieser Aufgabe eine Bevölkerung alle 25 Jahre, beginnend bei 1 Million Menschen. Wie viele Menschen (in Millionen) sind es nach 100 Jahren?',
    16,
    'Millionen',
    '100 : 25 = 4 Verdopplungen: 1 · 2 · 2 · 2 · 2 = 16',
    'In 100 Jahren gibt es vier Verdopplungen. Das Ergebnis ist 2⁴ = 16 mal so viel wie am Anfang.',
    'Darwin las Malthus 1838 und erkannte, dass dieser Gedanke auch für Tiere und Pflanzen gilt. Die Nahrungsmenge wächst nach Malthus nur langsam.',
  ),
)

// ═══ lb2 Progression und Oberflächenvergrößerung (neu gebaut) ═════════════════

const pr = bank('prog', 'Wikipedia: Progression (Biologie)', `${W}Progression_(Biologie)`)
const PROGRESSION = gen(
  pr.calc(
    'ov-wuerfel',
    'Ein Würfel hat die Kantenlänge 2 cm. Seine Oberfläche beträgt 24 cm², sein Volumen 8 cm³. Wie groß ist das Verhältnis von Oberfläche zu Volumen (in cm²/cm³)?',
    3,
    'cm²/cm³',
    '24 : 8 = 3',
    'Man teilt die Oberfläche durch das Volumen. Bei einem Würfel mit der Kantenlänge a gilt O/V = 6/a.',
    'Wird ein Körper größer, wächst sein Volumen stärker als seine Oberfläche. Lebewesen brauchen daher bei Größenzunahme besondere Strukturen für den Stoffaustausch.',
  ),
  pr.calc(
    'alveolen-flaeche',
    'Jedes Lungenbläschen hat in dieser Aufgabe vereinfacht eine innere Oberfläche von 0,1 mm². Die Lunge enthält 400 Millionen Lungenbläschen. Wie groß ist die gesamte Austauschfläche in m²? (1 m² = 1 000 000 mm²)',
    40,
    'm²',
    '0,1 mm² · 400 000 000 = 40 000 000 mm² = 40 m²',
    'Man multipliziert die Fläche eines Bläschens mit ihrer Anzahl und rechnet danach in m² um. So erreicht die Lunge eine große Fläche auf kleinem Raum.',
    'Die Austauschfläche der menschlichen Lunge wird meist mit etwa 70 m² angegeben. Sie ist damit viel größer als die Körperoberfläche.',
  ),
  pr.classify(
    'lunge-vergleich',
    'Bei welcher Wirbeltiergruppe trifft das Merkmal des Atmungsorgans zu? Ordne zu.',
    ['Lurche', 'Kriechtiere', 'Säugetiere'],
    [
      ['Sackförmige Lunge mit glatter Wand, dazu Hautatmung', 0],
      ['Hautatmung spielt eine große Rolle', 0],
      ['Lunge mit vielen Wandfalten und Kammern, Haut verhornt', 1],
      ['Lunge mit gekammertem Inneren, kaum Hautatmung', 1],
      ['Millionen von Lungenbläschen', 2],
      ['Verzweigte Bronchien mit Lungenbläschen an den Enden', 2],
    ],
    'Je mehr Falten und Bläschen die Lunge hat, desto größer ist die Austauschfläche. Mit verhornter Haut fällt die Hautatmung weg.',
    'Die Vergrößerung der inneren Oberfläche gehört zu den Entwicklungslinien der Wirbeltiere. Sie ermöglicht den höheren Stoffwechsel gleichwarmer Tiere.',
  ),
  pr.sort(
    'herz-trennung',
    'Ordne die Herzen von Wirbeltieren nach zunehmender Trennung von sauerstoffreichem und sauerstoffarmem Blut.',
    [
      'Fisch: ein Vorhof, eine Kammer',
      'Lurch: zwei Vorhöfe, eine Kammer',
      'Kriechtier: zwei Vorhöfe, Kammer mit unvollständiger Scheidewand',
      'Säugetier: zwei Vorhöfe, zwei vollständig getrennte Kammern',
    ],
    'Mit der Trennung der Blutströme wird das Gewebe mit sauerstoffreicherem Blut versorgt. Das ist Voraussetzung für einen hohen Energieumsatz.',
    'Wird das Blut besser getrennt, kann der Körper mit mehr Sauerstoff versorgt werden. Die Entwicklung des Kreislaufs verlief in den Wirbeltierklassen nicht ganz geradlinig.',
  ),
  pr.match(
    'gewebe-pflanze',
    'Ordne jedem Gewebe der Samenpflanze seine Aufgabe zu. Eine Aufgabe passt zu keinem Gewebe.',
    ['Abschlussgewebe', 'Leitgewebe', 'Festigungsgewebe', 'Assimilationsgewebe'],
    [
      'Schutz vor Austrocknung und Verletzung',
      'Transport von Wasser und Nährstoffen',
      'Stabilität des Pflanzenkörpers',
      'Aufbau organischer Stoffe mit Licht',
    ],
    'Bildung von Keimzellen',
    'Differenzierte Gewebe machen große Landpflanzen mit Wurzeln, Spross und Blättern möglich. Moose besitzen diese Gewebe kaum.',
    'Die Arbeitsteilung zwischen den Geweben gilt als wichtiges Kennzeichen der Progression bei Pflanzen. Sie ermöglicht große Pflanzen mit Wurzel, Spross und Blättern.',
  ),
  pr.classify(
    'pflanzengruppen',
    'Welche Pflanzengruppe zeigt das Merkmal? Ordne zu.',
    ['Moose', 'Farne', 'Samenpflanzen'],
    [
      ['Rhizoide statt echter Wurzeln', 0],
      ['Bleiben klein, ohne echte Leitbündel', 0],
      ['Wedel mit Sporenhäufchen', 1],
      ['Leitbündel, Befruchtung aber nur im Wasserfilm', 1],
      ['Pollenschlauch bringt Spermazellen zur Eizelle', 2],
      ['Samen mit Nährgewebe und Schutzhülle', 2],
    ],
    'Moose sind an feuchte Standorte gebunden. Farne besitzen Leitbündel, brauchen aber Wasser für die Befruchtung. Samenpflanzen sind von freiem Wasser unabhängig.',
    'Wo es dauerhaft trocken ist, kann die Fortpflanzung nicht von freiem Wasser abhängen. Deshalb unterscheiden sich die Gruppen stark in den Lebensräumen, die sie besiedeln können.',
  ),
  pr.sort(
    'wirbeltiere-auftreten',
    'Ordne die Wirbeltiergruppen nach ihrem ersten Auftreten in der Erdgeschichte, die früheste zuerst.',
    ['Fische', 'Lurche', 'Kriechtiere', 'Säugetiere'],
    'Die ersten Fische treten im Erdaltertum auf, Lurche im Devon, Kriechtiere im Karbon und Säugetiere in der Trias.',
    'Die älteren Gruppen bestehen neben den jüngeren weiter. Fische sind bis heute die artenreichste Wirbeltiergruppe.',
  ),
  pr.cause(
    'wasserunabhaengigkeit',
    'Welche Neuerung ermöglicht die Unabhängigkeit vom Wasser? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Beschalte Eier mit Embryonalhüllen bei Kriechtieren', 'Der Embryo entwickelt sich an Land ohne freies Wasser'],
      ['Verhornte, trockene Haut', 'Geringerer Wasserverlust'],
      ['Pollenschlauch bei Samenpflanzen', 'Befruchtung ohne freies Wasser'],
    ],
    ['Hautatmung wird stärker'],
    'Die Besiedlung des Landes erforderte Schutz vor Austrocknung und Fortpflanzung außerhalb des Wassers. Dafür traten jeweils neue Strukturen auf.',
    'Lurche müssen für die Fortpflanzung zum Wasser zurückkehren. Das schränkt die Lebensräume dieser Gruppe ein.',
  ),
  pr.multi(
    'progression-merkmale',
    'Welche Merkmale zeigen eine Progression von den Lurchen zu den Säugetieren? Wähle alle zutreffenden aus.',
    [
      'Größere innere Lungenoberfläche',
      'Zunehmende Trennung der Blutkreisläufe',
      'Unabhängigkeit vom Wasser bei der Fortpflanzung',
    ],
    [
      'Zunehmende Bedeutung der Hautatmung',
      'Engere Bindung der Eier an das Wasser',
      'Zunehmende Zahl der Kiemenbögen',
    ],
    'Auf dem Weg zum Landleben nahm die Leistungsfähigkeit der Atmungs- und Kreislauforgane zu. Hautatmung und Wasserbindung gingen zurück.',
    'Auch das Gehirn und die Fähigkeit zur Brutpflege nehmen bei Vögeln und Säugetieren zu. Dennoch sind die Entwicklungen nicht zielgerichtet.',
  ),
  pr.mc(
    'progression-begriff',
    'Was versteht man in der Evolutionsbiologie unter Progression?',
    'Die Zunahme von Gliederung und Leistungsfähigkeit von Strukturen innerhalb einer Linie, ohne Ziel.',
    [
      'Die gezielte Verbesserung einer Art im Hinblick auf künftige, erwartete Umweltbedingungen.',
      'Die Rückbildung von Organen, die in der Umwelt der Art nicht mehr gebraucht werden.',
      'Die Entstehung neuer Arten durch gezielte Zucht über viele Generationen hinweg.',
    ],
    'Progression beschreibt eine Zunahme an Komplexität in einer Entwicklungsreihe. Sie ist keine Wertung: Einfach gebaute Organismen sind ebenfalls sehr erfolgreich.',
    'Das Gegenstück ist die Regression, bei der Strukturen vereinfacht oder zurückgebildet werden. Beide Vorgänge entstehen durch Mutation und Selektion.',
  ),
  pr.text(
    'lungenblaeschen',
    'Wie heißen die winzigen Bläschen am Ende der Bronchien, in denen der Gasaustausch stattfindet? Gib den Fachbegriff ein.',
    ['Lungenbläschen', 'Alveolen', 'Alveole', 'Lungenbläschen (Alveolen)'],
    'Lungenbläschen (Alveolen)',
    'Ihre Wände sind sehr dünn und von feinen Blutgefäßen umgeben. Dadurch gelangen Sauerstoff und Kohlenstoffdioxid schnell durch die Wand.',
    'Beim Menschen gibt es einige hundert Millionen solcher Strukturen. Sie vergrößern die Austauschfläche stark.',
  ),
  pr.curve(
    'ov-verhaeltnis',
    'Bei gleicher Form wächst das Volumen eines Körpers mit der dritten Potenz der Kantenlänge, die Oberfläche nur mit der zweiten. Das Verhältnis von Oberfläche zu Volumen verändert sich dadurch.',
    {
      question:
        'Zeichne für Würfel mit Kantenlängen von 1 cm bis 6 cm das Verhältnis O/V (Oberfläche durch Volumen) in Abhängigkeit von der Kantenlänge a. Es gilt O/V = 6/a.',
      xAxis: { min: 1, max: 6, step: 1, label: 'Kantenlänge a in cm' },
      yAxis: { min: 0, max: 6, step: 1, label: 'O/V in cm²/cm³' },
      target: { type: 'samples', points: Array.from({ length: 51 }, (_, i) => { const a = 1 + i / 10; return [a, 6 / a] as [number, number] }) },
      features: [{ type: 'monotonic', dir: 'decreasing', from: 1, to: 6 }],
      solution: 'Fallende Kurve von 6 bei a = 1 über 3 bei a = 2 bis 1 bei a = 6.',
      explanation: 'Die Kurve fällt zuerst steil und flacht dann ab. Große Körper haben im Verhältnis zum Volumen eine kleine Oberfläche.',
    },
  ),
  pr.cause(
    'oberflaeche-bsp',
    'Welche Wirkung hat die Oberflächenvergrößerung? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Lungenbläschen', 'Mehr Fläche für den Gasaustausch'],
      ['Darmzotten', 'Mehr Fläche für die Aufnahme von Nährstoffen'],
      ['Wurzelhaare', 'Mehr Fläche für die Wasseraufnahme'],
    ],
    ['Geringere Verdunstung durch kleinere Fläche'],
    'Oberflächenvergrößerung ist ein Grundprinzip bei Stoffaustausch zwischen Körper und Umwelt. Dünne Wände und viele Falten sorgen für kurze Wege.',
    'Bei Fischen vergrößern Kiemenblättchen die Fläche zur Sauerstoffaufnahme. Bei Pflanzen bilden Wurzelhaare Ausstülpungen einzelner Zellen.',
  ),
  pr.classify(
    'koerpertemperatur',
    'Sind die Tiere wechselwarm oder gleichwarm? Ordne zu.',
    ['Wechselwarm', 'Gleichwarm'],
    [
      ['Forelle', 0],
      ['Grasfrosch', 0],
      ['Blindschleiche', 0],
      ['Amsel', 1],
      ['Delfin', 1],
      ['Igel (im Sommer)', 1],
    ],
    'Wechselwarme Tiere nehmen die Temperatur ihrer Umgebung an. Gleichwarme halten ihre Körpertemperatur durch hohen Stoffwechsel weitgehend konstant.',
    'Gleichwarmheit ermöglicht Aktivität auch bei Kälte, kostet aber viel Energie. Der Stoffwechsel ist dabei deutlich höher als bei Tieren, deren Körpertemperatur von der Umgebung abhängt.',
  ),
  pr.img(
    'blatt-gewebe',
    'Beschrifte die vier Gewebeschichten im Querschnitt durch ein Laubblatt.',
    LEAF_CROSS_SECTION_ASSET,
    ['kutikula', 'obere-epidermis', 'palisadengewebe', 'schwammgewebe'],
    ['Wurzelhaar', 'Jahrring'],
    'Außen schützt eine dünne Wachsschicht vor Wasserverlust, darunter liegt eine Zellschicht ohne Chloroplasten. Die Fotosynthese läuft vor allem in den länglichen, chloroplastenreichen Zellen ab, im Inneren sorgen große Hohlräume zwischen den Zellen für den Gasaustausch.',
    'Verschiedene Gewebe mit eigenen Aufgaben sind Merkmal höherer Pflanzen. Moose haben diese Gewebe nicht, Farne und Samenpflanzen schon.',
  ),
)

// ═══ lb2 Spezialisierung und Angepasstheit (neu gebaut) ═══════════════════════

const sp = bank('spez', 'Wikipedia: Koevolution', `${W}Koevolution`)

/** Collage aus K5 (`vogel-schnabel-typen.jpg`): 1 Mäusebussard, 2 Stieglitz, 3 Graureiher, 4 Buntspecht. */
const SCHNABEL_NAHRUNG: AnatomyAsset = {
  id: 'vogel-schnabel-nahrung',
  imageSrc: '/anatomy/vogel-schnabel-typen.jpg',
  imageAlt: 'Vier nummerierte Vogelfotos mit unterschiedlichen Schnabelformen',
  attribution:
    'Collage (unveränderte Fotos): 1 Marek Szczepanek, Common Buzzard, CC BY-SA 3.0 — ' +
    'https://commons.wikimedia.org/wiki/File:Buteo_buteo_2_(Marek_Szczepanek).jpg · ' +
    '2 birdsaspoetry.com, European Goldfinch, CC BY 2.0 — ' +
    'https://commons.wikimedia.org/wiki/File:European_Goldfinch_Glowing_(50257614467).jpg · ' +
    '3 Andy Morffew, Grey Heron Portrait, CC BY 2.0 — ' +
    'https://commons.wikimedia.org/wiki/File:Grey_Heron_Portrait_(15760878075).jpg · ' +
    '4 Andy Morffew, Great Spotted Woodpecker Portrait, CC BY 2.0 — ' +
    'https://commons.wikimedia.org/wiki/File:Great_Spotted_Woodpecker_Portrait_(7142225643).jpg. Datei unverändert, Drop-Felder nur UI-Overlay.',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Vogelschnabel',
  fachwissenUrl: `${W}Vogelschnabel`,
  distractors: [],
  slots: [
    { id: 'n1', x: 13, y: 88, targetX: 13, targetY: 42, label: 'Fleisch reißen', functionDe: '', wissen: '', concept: '' },
    { id: 'n2', x: 38, y: 88, targetX: 38, targetY: 42, label: 'Samen knacken', functionDe: '', wissen: '', concept: '' },
    { id: 'n3', x: 62, y: 88, targetX: 62, targetY: 42, label: 'Fische und Frösche greifen', functionDe: '', wissen: '', concept: '' },
    { id: 'n4', x: 87, y: 88, targetX: 87, targetY: 42, label: 'Larven aus dem Holz holen', functionDe: '', wissen: '', concept: '' },
  ],
}

const SPEZIALISIERUNG = gen(
  sp.img(
    'schnabel-nahrung',
    'Welche Hauptnahrung nutzen die vier abgebildeten Vögel mit ihrem Schnabel? Ordne den Fotos zu.',
    SCHNABEL_NAHRUNG,
    ['n1', 'n2', 'n3', 'n4'],
    ['Nektar saugen', 'Plankton filtern'],
    'Der gebogene Haken des ersten Vogels reißt Fleisch, der kurze Kegel des zweiten knackt Samen. Der lange Spieß des dritten greift Wassertiere, der kräftige Meißel des vierten legt Insektenlarven im Holz frei.',
    'Schnabelformen sind eng an die Nahrung gebunden. Ähnliche Körper können durch verschiedene Schnäbel unterschiedliche Nahrungsquellen erschließen.',
  ),
  sp.classify(
    'bestaeuber-blueten',
    'Zu welcher Blütenform passt die Beschreibung? Ordne zu.',
    ['Bienenblume', 'Schmetterlingsblume', 'Windblüte', 'Nachtfalterblume'],
    [
      ['Blau oder gelb mit Landeplatz und Saftmal, süßer Duft', 0],
      ['Rot oder rosa mit enger, tiefer Röhre, tagsüber geöffnet', 1],
      ['Grün und unscheinbar, hängende Kätzchen mit viel leichtem Pollen', 2],
      ['Weiß, abends stark duftend, nachts geöffnet', 3],
    ],
    'Blütenmerkmale passen zu den Sinnen und dem Körperbau der Bestäuber. Windblüten brauchen dagegen weder Farbe noch Duft.',
    'Pflanzen und Bestäuber haben sich über lange Zeit gegenseitig beeinflusst. Die Blütenform ist daher oft ein Hinweis auf den wichtigsten Bestäuber.',
  ),
  sp.mc(
    'darwin-orchidee',
    'Darwin schloss 1862 aus einem etwa 30 cm langen Nektarsporn der Orchidee Angraecum sesquipedale auf einen Schmetterling mit sehr langem Rüssel, der sie bestäubt. Wie deutet man das heute?',
    'Blüte und Bestäuber beeinflussten sich über viele Generationen; der Falter wurde später entdeckt.',
    [
      'Die Orchidee verlängerte ihren Sporn gezielt, um den Falter über große Entfernung anzulocken.',
      'Der Falter verlängerte seinen Rüssel durch häufigen Gebrauch und vererbte diese Verlängerung an seine Jungen.',
      'Spornlänge und Rüssellänge hängen nicht zusammen, der Sporn ist bei allen Orchideen so lang.',
    ],
    'Die Vorhersage bestätigte sich 1903 durch den Fund des Schwärmers Xanthopan morganii praedicta. Wechselseitige Auslese verändert Merkmale beider Partner.',
    'Mutationen erzeugen Varianten in Spornlänge und Rüssellänge. Welche sich durchsetzen, hängt vom Fortpflanzungserfolg beider Partner ab.',
  ),
  sp.text(
    'koevolution',
    'Wie nennt man die wechselseitige evolutive Beeinflussung zweier Arten, etwa einer Blütenpflanze und ihres Bestäubers? Gib den Fachbegriff ein.',
    ['Koevolution', 'Co-Evolution', 'Coevolution'],
    'Koevolution',
    'Die Veränderung eines Partners wirkt als Selektionsfaktor auf den anderen. Sie kann Beziehungen zwischen Pflanze und Tier, Räuber und Beute oder Parasit und Wirt betreffen.',
    'Der Begriff wurde 1964 von Paul Ehrlich und Peter Raven bei der Untersuchung von Schmetterlingen und ihren Futterpflanzen geprägt. Er betont, dass die Auslese in beide Richtungen wirkt.',
  ),
  sp.classify(
    'spezialist-generalist',
    'Ist die Art ein Nahrungsspezialist oder ein Nahrungsgeneralist? Ordne zu.',
    ['Spezialist', 'Generalist'],
    [
      ['Koala', 0],
      ['Ameisenbär', 0],
      ['Fichtenkreuzschnabel', 0],
      ['Wanderratte', 1],
      ['Rotfuchs', 1],
      ['Amsel', 1],
    ],
    'Spezialisten nutzen wenige Nahrungsquellen besonders gut. Generalisten sind flexibel, nutzen die einzelnen Quellen aber weniger effizient.',
    'Beide Strategien haben Vor- und Nachteile. Spezialisten sind in stabilen Lebensräumen erfolgreich, Generalisten kommen mit Veränderungen besser zurecht.',
  ),
  sp.mc(
    'spezialisierungs-risiko',
    'Welche Gefahr entsteht bei starker Spezialisierung auf eine einzige Nahrungsquelle oder einen einzigen Partner?',
    'Fällt der Partner oder die Nahrungsquelle aus, kann die Art kaum ausweichen und ist gefährdet.',
    [
      'Die Art wird dadurch immer weniger anpassungsfähig an andere Arten und stirbt sofort.',
      'Die Individuen müssen wegen der Spezialisierung deutlich mehr Nachkommen zeugen.',
      'Spezialisierte Arten bekommen dadurch automatisch größere Körper und mehr Nahrungsbedarf.',
    ],
    'Eine enge Bindung bringt Effizienz, aber auch Abhängigkeit. Umweltveränderungen treffen Spezialisten besonders hart.',
    'Beispiele sind Insekten, die nur an einer Pflanzenart leben. Verschwindet diese Pflanze aus einem Gebiet, verliert das Insekt seine Lebensgrundlage.',
  ),
  sp.match(
    'tier-anpassung',
    'Ordne jedem Tier das Merkmal zu, das ihm in seinem Lebensraum Vorteile bringt. Ein Merkmal passt zu keinem Tier.',
    ['Eisbär', 'Fennek (Wüstenfuchs)', 'Dromedar', 'Maulwurf'],
    [
      'Dichtes Fell und dicke Fettschicht gegen Wärmeverlust',
      'Große, stark durchblutete Ohren geben Wärme ab',
      'Fetthöcker als Energiespeicher, sparsamer Wasserhaushalt',
      'Kräftige Grabschaufeln an den Vordergliedmaßen',
    ],
    'Gleitflug mit Hautfalten zwischen Vorder- und Hinterbeinen',
    'Die Merkmale sind das Ergebnis langer Selektion in dem jeweiligen Lebensraum. Sie entstanden nicht aus einem Bedarf der einzelnen Tiere.',
    'Angepasstheit ist immer auf die Umwelt bezogen. Dasselbe Merkmal kann in einer anderen Umwelt nachteilig sein.',
  ),
  sp.classify(
    'klima-anpassung',
    'In welchem Klima bringt das Merkmal Vorteile? Ordne zu.',
    ['Kaltes Klima', 'Heiß-trockenes Klima'],
    [
      ['Kurze Ohren und Beine, kompakter Körper', 0],
      ['Dicke Fettschicht unter der Haut', 0],
      ['Dichtes Haarkleid mit Luftpolster', 0],
      ['Große, stark durchblutete Ohren', 1],
      ['Sandfarbenes Fell, Aktivität in der Nacht', 1],
      ['Wasserspeicherung in verdickten Sprossen', 1],
    ],
    'Ein kompakter Körper verliert wenig Wärme, große Hautflächen geben Wärme ab. Tiere und Pflanzen unterscheiden sich in ihrer Ausstattung je nach Klima.',
    'Die Regel von Bergmann besagt, dass nah verwandte Tiere in kälteren Gebieten meist größer sind. Die Regel von Allen beschreibt kürzere Körperanhänge in der Kälte.',
  ),
  sp.calc(
    'bergmann',
    'Zwei würfelförmige Körper haben Kantenlängen von 10 cm und 20 cm. Wie viel mal so groß ist das Verhältnis von Oberfläche zu Volumen beim kleineren Würfel wie beim größeren? (Es gilt O/V = 6/a.)',
    2,
    'mal',
    'O/V klein = 0,6; O/V groß = 0,3; 0,6 : 0,3 = 2',
    'Der kleine Würfel hat das doppelte Verhältnis. Er gibt im Verhältnis zu seinem Volumen mehr Wärme ab.',
    'Die Wärmeabgabe eines Körpers hängt von seiner Oberfläche ab, die Wärmeproduktion von seinem Volumen. Das Verhältnis beider Größen bestimmt daher den Wärmehaushalt eines Tieres.',
  ),
  sp.multi(
    'koevolution-beziehungen',
    'Zwischen welchen Partnern kann Koevolution auftreten? Wähle alle zutreffenden aus.',
    [
      'Blütenpflanze und ihr Bestäuber',
      'Räuber und seine Beute',
      'Parasit und sein Wirt',
      'Kuckuck und Wirtsvogel',
    ],
    [
      'Pflanze und Eiszeitklima',
      'Arten ohne gemeinsamen Lebensraum',
      'Vogel- und Insektenflügel',
    ],
    'Koevolution setzt enge Wechselwirkungen zwischen Arten voraus. Das Klima ist ein Selektionsfaktor, wird aber nicht seinerseits von der Pflanze verändert.',
    'Koevolution gilt als nachgewiesen, wenn beide Partner Veränderungen zeigen, die aufeinander abgestimmt sind. Bloße Ähnlichkeit zweier Merkmale reicht dafür nicht aus.',
  ),
  sp.cause(
    'schnabel-form',
    'Welche Nahrung nutzt der Vogel mit dem Schnabel? Ordne zu. Eine Nahrung bleibt übrig.',
    [
      ['Langer, dünner, gebogener Schnabel des Brachvogels', 'Würmer und Krebstiere aus dem weichen Boden'],
      ['Löffelförmiger Schnabel des Löfflers', 'Kleine Wassertiere, die durch Seihen gefangen werden'],
      ['Kurzer, kräftiger Kegelschnabel des Kernbeißers', 'Harte Kerne, etwa von Kirschen'],
    ],
    ['Blütennektar aus langen Röhren'],
    'Die Schnabelform schränkt ein, welche Nahrung ein Vogel gut nutzen kann. Verschiedene Formen erlauben es, dass mehrere Arten im selben Lebensraum leben.',
    'Neben Form und Größe spielen auch Muskelkraft und Zungenbau eine Rolle. Hohlräume im Schnabel verringern das Gewicht.',
  ),
  sp.sort(
    'koevolution-ablauf',
    'Wie können sich Blüte und Bestäuber über viele Generationen aneinander angleichen? Ordne die Schritte.',
    [
      'In Pflanzen- und Bestäuberpopulation gibt es erbliche Unterschiede in Röhren- bzw. Rüssellänge',
      'Bestäuber mit passendem Rüssel erreichen mehr Nektar und pflanzen sich häufiger fort',
      'Pflanzen, deren Blüten den Pollen verlässlich übertragen lassen, setzen mehr Samen an',
      'Die Anteile der passenden Allele steigen in beiden Populationen',
      'Röhrenlänge und Rüssellänge passen nach vielen Generationen gut zusammen',
    ],
    'Beide Partner üben Selektionsdruck aufeinander aus. Die Anpassung ist deshalb ein gemeinsamer, schrittweiser Vorgang.',
    'Ein einzelnes Tier oder eine einzelne Blüte verändert sich nicht. Nur die Zusammensetzung der Populationen wandelt sich.',
  ),
  sp.mc(
    'mimikry',
    'Schwebfliegen sind harmlos, ähneln aber Wespen. Wie lässt sich das erklären?',
    'Schwebfliegen, die Wespen stärker ähnelten, wurden seltener gefressen; ihre Allele wurden häufiger.',
    [
      'Die Schwebfliegen färbten sich gezielt gelb-schwarz, um ihre Fressfeinde bewusst zu täuschen.',
      'Schwebfliegen sind in Wirklichkeit eng mit den Wespen verwandt und stechen auch.',
      'Die Streifen entstehen, weil die Fliegen Wespengift aufnehmen und einlagern.',
    ],
    'Nachahmung wehrhafter Tiere kann ein Selektionsvorteil sein, wenn Feinde auf Warnsignale reagieren. Man nennt das Mimikry.',
    'Das Vorbild muss häufig genug sein, damit Feinde schlechte Erfahrungen machen. Ist die Nachahmerin viel häufiger als das Vorbild, wirkt die Täuschung schlechter.',
  ),
  sp.text(
    'nische',
    'Wie nennt man die Gesamtheit der Ansprüche einer Art an ihre Umwelt und ihre Rolle im Lebensraum (z. B. Nahrung, Brutplatz, Aktivitätszeit)? Gib den Fachbegriff ein.',
    ['ökologische Nische', 'Nische', 'Ökologische Nische'],
    'Ökologische Nische',
    'Sie beschreibt, womit eine Art lebt und wie sie ihre Ressourcen nutzt. Zwei Arten mit gleicher Nische konkurrieren stark.',
    'Das Konzept wurde von Joseph Grinnell und Charles Elton im frühen 20. Jahrhundert entwickelt. Es hilft zu verstehen, warum viele Arten nebeneinander leben können.',
  ),
  sp.text(
    'einnischung',
    'Wie nennt man es, wenn nah verwandte Arten im selben Lebensraum unterschiedliche Ressourcen nutzen und sich so weniger Konkurrenz machen? Gib den Fachbegriff ein.',
    ['Einnischung', 'ökologische Einnischung', 'Konkurrenzvermeidung', 'Nischendifferenzierung'],
    'Einnischung (Konkurrenzvermeidung)',
    'Durch unterschiedliche Nahrung, Brutplätze oder Aktivitätszeiten sinkt der Wettbewerb. Das erlaubt mehr Arten nebeneinander.',
    'Verschiedene Spechtarten oder Meisenarten nutzen verschiedene Baumhöhen oder Futtersorten. Auch die Schnabelform spielt dabei eine Rolle.',
  ),
  sp.curve(
    'raeuber-beute',
    'Räuber und Beute beeinflussen sich gegenseitig: Viele Beutetiere lassen die Räuber zunehmen, viele Räuber dezimieren die Beute. Dadurch entstehen Schwankungen in beiden Populationen.',
    {
      question:
        'In einem Gebiet schwankt der Hasenbestand in dieser Aufgabe regelmäßig im Wechselspiel mit den Luchsen: Die höchsten Bestände treten alle 10 Jahre auf, erstmals im Jahr 5, die niedrigsten dazwischen. Zeichne den Hasenbestand für 40 Jahre.',
      xAxis: { min: 0, max: 40, step: 5, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Hasen je 100 ha' },
      sample: pts([0, 32], [2.5, 60], [5, 100], [7.5, 60], [10, 20], [12.5, 60], [15, 100], [17.5, 60], [20, 20], [22.5, 60], [25, 100], [27.5, 60], [30, 20], [32.5, 60], [35, 100], [37.5, 60], [40, 20]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 4 },
        { type: 'passesThrough', x: 5, y: 100, tolX: 3, tolY: 22 },
        { type: 'passesThrough', x: 25, y: 100, tolX: 3, tolY: 22 },
      ],
      solution: 'Wellenförmige Kurve mit vier Höhepunkten bei 5, 15, 25 und 35 Jahren (etwa 100 Hasen) und Tiefpunkten dazwischen (etwa 20).',
      explanation: 'Nimmt die Beute zu, finden Räuber mehr Nahrung und vermehren sich. Danach sinkt die Beute, bis die Räuber wieder abnehmen und der Bestand der Beute erneut steigen kann.',
    },
  ),
)

// ═══ lb2 Verhalten: Prägung, Lernen, Reproduktionserfolg (neu gebaut) ═════════

const ve = bank('verh', 'Wikipedia: Verhaltensbiologie', `${W}Verhaltensbiologie`)

const VERHALTEN = gen(
  ve.classify(
    'proximat-ultimat',
    'Fragt die Aussage nach dem Mechanismus (proximate Ursache) oder nach dem Vorteil für den Fortpflanzungserfolg (ultimate Ursache)? Ordne zu.',
    ['Proximate Ursache', 'Ultimate Ursache'],
    [
      ['Hormone lösen im Frühjahr den Gesang der Männchen aus', 0],
      ['Männchen mit Revier und Gesang haben mehr überlebende Nachkommen', 1],
      ['Ein Schlüsselreiz löst das Sperren der Küken am Nestrand aus', 0],
      ['Küken, die sperren, werden häufiger gefüttert und überleben eher', 1],
      ['Die sensible Phase der Prägung beginnt kurz nach dem Schlüpfen', 0],
      ['Junge Gänse, die der Mutter folgen, werden besser geschützt und überleben häufiger', 1],
    ],
    'Die proximate Frage lautet „Wie läuft das Verhalten ab?“, die ultimate Frage „Warum hat sich das Verhalten in der Evolution durchgesetzt?“. Beide Antworten ergänzen sich.',
    'Der Verhaltensforscher Nikolaas Tinbergen beschrieb vier Fragen an Verhalten: Ursache, Entwicklung, Funktion und Stammesgeschichte. Ultimate Erklärungen beziehen sich nie auf bewusste Absichten.',
  ),
  ve.mc(
    'praegung-def',
    'Was versteht man unter Prägung?',
    'Einen Lernvorgang in einer sensiblen Phase, dessen Ergebnis kaum umkehrbar ist.',
    [
      'Eine angeborene Verhaltenskette, die ohne jede Erfahrung abläuft.',
      'Lernen durch Belohnung und Bestrafung über viele Wiederholungen.',
      'Lernen durch Beobachten und Kopieren erwachsener Tiere.',
    ],
    'Prägung geschieht nur in einem begrenzten Zeitfenster der Jugend. Danach ist die Bindung an das Objekt sehr stabil.',
    'Konrad Lorenz beschrieb die Prägung in den 1930er-Jahren bei Graugänsen. Er erhielt dafür 1973 gemeinsam mit Karl von Frisch und Nikolaas Tinbergen den Nobelpreis.',
  ),
  ve.curve(
    'praegungserfolg',
    'Bei Entenküken ist die Bereitschaft, sich auf ein bewegtes Objekt zu prägen, nur für kurze Zeit nach dem Schlüpfen groß. Sie hängt vom Alter der Tiere ab.',
    {
      question:
        'Entenküken werden in dieser Aufgabe zu verschiedenen Zeiten nach dem Schlüpfen einer Attrappe ausgesetzt. Zwischen 13 und 16 Stunden nach dem Schlüpfen ist der Anteil der geprägten Küken am höchsten, nach 36 Stunden gelingt die Prägung praktisch nicht mehr. Zeichne den Anteil der geprägten Küken für die ersten 48 Stunden.',
      xAxis: { min: 0, max: 48, step: 6, label: 'Alter nach Schlüpfen in h' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Geprägte Küken in %' },
      sample: pts([0, 5], [5, 30], [10, 75], [15, 100], [20, 70], [25, 35], [30, 12], [36, 3], [48, 0]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 15, tol: 5 },
        { type: 'endsAt', y: 0, tol: 12 },
      ],
      solution: 'Glockenförmige Kurve mit Höhepunkt bei etwa 15 Stunden, die danach auf nahezu 0 fällt.',
      explanation: 'Zu Beginn sind die Küken noch kaum prägbar, dann folgt die sensible Phase mit dem Höchstwert und danach geht die Prägbarkeit zurück. Die Werte sind in dieser Aufgabe vereinfacht.',
    },
  ),
  ve.classify(
    'lernformen',
    'Welche Form des Lernens liegt vor? Ordne zu.',
    ['Prägung', 'Nachahmung', 'Einsicht', 'Konditionierung'],
    [
      ['Graugansküken folgen dem ersten bewegten Objekt, das sie nach dem Schlüpfen sehen', 0],
      ['Kohlmeisen öffnen Milchflaschen, nachdem sie es bei anderen gesehen haben', 1],
      ['Ein Schimpanse stapelt Kisten, um an eine hoch hängende Banane zu gelangen', 2],
      ['Ein Hund setzt sich auf Kommando, weil er dafür Futter erhält', 3],
      ['Junge Schimpansen lernen das Angeln nach Termiten durch Zuschauen', 1],
    ],
    'Bei der Prägung gibt es eine sensible Phase, beim Nachahmen dient ein Vorbild. Einsicht löst ein neues Problem ohne Probieren, bei der Konditionierung verknüpft das Tier Verhalten mit Folgen.',
    'Tiere verfügen oft über mehrere Lernformen gleichzeitig. Welche zum Einsatz kommt, hängt von Art, Alter und Aufgabe ab.',
  ),
  ve.mc(
    'einsicht',
    'Warum gilt das Kistenstapeln eines Schimpansen als Beispiel für Einsichtsverhalten?',
    'Er löst ein neues Problem ohne Probieren, indem er frühere Erfahrungen sinnvoll verbindet.',
    [
      'Er zeigt eine angeborene Verhaltenskette, die starr abläuft und nicht verändert werden kann.',
      'Er wiederholt zufällige Handlungen so lange, bis eine davon zufällig belohnt wird.',
      'Er ahmt genau das Verhalten nach, das er bei seiner Mutter beobachtet hat.',
    ],
    'Beim Einsichtsverhalten wird die Lösung im Kopf vorbereitet. Wolfgang Köhler beobachtete dieses Verhalten in den 1910er-Jahren bei Schimpansen auf Teneriffa.',
    'Einsichtiges Verhalten wird vor allem bei Menschenaffen, Rabenvögeln und einigen anderen Tieren beschrieben. Es wird immer wieder diskutiert und experimentell überprüft.',
  ),
  ve.text(
    'tradition',
    'Wie nennt man die Weitergabe erlernten Verhaltens in einer Tiergruppe über Generationen, z. B. das Waschen von Süßkartoffeln bei Japanmakaken? Gib den Begriff ein.',
    ['Tradition', 'Traditionsbildung', 'kulturelle Tradition', 'die Tradition'],
    'Tradition',
    'Neues Verhalten wird durch Beobachten und Nachahmen von Tier zu Tier weitergegeben. Es hängt nicht von Veränderungen im Erbgut ab.',
    'Die Kartoffelwäsche begann in den 1950er-Jahren bei einem jungen Weibchen der Insel Koshima. Sie verbreitete sich in der Gruppe und wurde an Jungtiere weitergegeben.',
  ),
  ve.cause(
    'verhalten-vorteil',
    'Welchen Vorteil für den Fortpflanzungserfolg kann das Verhalten haben? Ordne zu. Ein Vorteil bleibt übrig.',
    [
      ['Elterntiere füttern ihre Jungen intensiv', 'Mehr Junge erreichen die Geschlechtsreife'],
      ['Männchen verteidigen ein Revier', 'Zugang zu Nahrung, Nistplatz und Weibchen'],
      ['Junge lernen von Eltern, welche Pflanzen giftig sind', 'Geringere Gefahr von Vergiftungen'],
    ],
    ['Die Art erhält sich dadurch bewusst selbst'],
    'Verhaltensweisen, die den Fortpflanzungserfolg erhöhen, setzen sich in Populationen durch, sofern sie erblich beeinflusst sind. Tiere handeln dabei nicht mit dem Ziel, ihre Art zu erhalten.',
    'Der Erhalt der Art ist kein Ziel von Verhalten. Selektion wirkt über den Erfolg einzelner Individuen und ihrer Verwandten.',
  ),
  ve.classify(
    'angeboren-erlernt',
    'Beruht das Verhalten überwiegend auf angeborenen Anlagen oder auf Erfahrung? Ordne zu.',
    ['Überwiegend angeboren', 'Überwiegend erlernt'],
    [
      ['Saugreflex eines Neugeborenen', 0],
      ['Netzbau einer Kreuzspinne ohne Vorbild', 0],
      ['Vergraben von Nüssen durch ein einzeln aufgezogenes Eichhörnchen', 0],
      ['Apportieren nach einem Training beim Hund', 1],
      ['Feinstruktur des Liedes beim Buchfink', 1],
      ['Fahrradfahren', 1],
    ],
    'Angeborene Verhaltensweisen laufen ohne Erfahrung ab, erlerntes Verhalten entsteht durch Übung oder Beobachtung. Oft wirken beide zusammen.',
    'Auch das Lernvermögen selbst ist erblich bedingt. Isolationsversuche, bei denen Tiere ohne Vorbilder aufwachsen, helfen, beides zu trennen.',
  ),
  ve.mc(
    'lernfaehigkeit',
    'Welchen Vorteil bietet Lernfähigkeit gegenüber rein angeborenem Verhalten?',
    'Das Verhalten kann an wechselnde Umwelt angepasst werden, auch neue Nahrungsquellen werden nutzbar.',
    [
      'Lernfähige Tiere brauchen keine Selektion mehr, weil sie sich selbst anpassen.',
      'Erlerntes Verhalten wird automatisch über das Erbgut an alle Nachkommen weitergegeben.',
      'Lernfähige Tiere sind in jedem Fall größer und stärker als nicht lernfähige.',
    ],
    'Wer lernen kann, ist weniger von festen Reiz-Reaktions-Mustern abhängig. Das macht unabhängiger von der jeweiligen Umwelt.',
    'Lernen ist mit Kosten verbunden, etwa einem größeren Gehirn und einer langen Jugendphase. Es lohnt sich vor allem in veränderlichen Umwelten.',
  ),
  ve.sort(
    'lorenz-versuch',
    'Ordne die Schritte eines Prägungsversuchs mit Graugänsen.',
    [
      'Gänseeier werden in einem Brutkasten erbrütet',
      'Die Küken schlüpfen ohne Kontakt zur Mutter',
      'Als erstes bewegtes Objekt sieht ein Mensch die Küken',
      'Die Küken folgen dem Menschen auf Schritt und Tritt',
      'Die Bindung bleibt über längere Zeit erhalten',
    ],
    'Der erste Reiz in der sensiblen Phase entscheidet über das Prägungsobjekt. Das Ergebnis lässt sich später kaum ändern.',
    'Solche Versuche zeigten, dass die Mutter-Kind-Bindung nicht angeboren auf die eigene Mutter festgelegt ist. Angeboren ist die Bereitschaft, sich in einer Phase zu binden.',
  ),
  ve.match(
    'verhaltensbegriffe',
    'Ordne die Fachbegriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Schlüsselreiz', 'Attrappe', 'Sensible Phase', 'Reproduktionserfolg'],
    [
      'Einfacher Reiz, der eine angeborene Reaktion auslöst',
      'Nachbildung, die einen Schlüsselreiz enthält',
      'Zeitfenster, in dem ein Lernvorgang besonders leicht abläuft',
      'Zahl der Nachkommen, die selbst wieder Nachkommen haben',
    ],
    'Verhalten, das aus Einsicht entsteht',
    'Schlüsselreize sind oft einfache Merkmale, etwa der rote Fleck am Schnabel der Silbermöwe. Mit Attrappen lässt sich testen, welche Merkmale entscheidend sind.',
    'Verhaltensforscher variieren gezielt einzelne Merkmale eines Reizes und prüfen, wann die Reaktion ausbleibt. So trennen sie wirksame von unwichtigen Anteilen.',
  ),
  ve.text(
    'sensible-phase',
    'Wie nennt man den begrenzten Zeitabschnitt in der Jugend, in dem eine Prägung möglich ist? Gib den Fachbegriff ein.',
    ['sensible Phase', 'Sensible Phase', 'sensible Periode', 'Prägungsphase'],
    'Sensible Phase',
    'In diesem Zeitfenster ist das Gehirn besonders aufnahmebereit für bestimmte Reize. Außerhalb davon gelingt der Lernvorgang kaum.',
    'Bei Graugänsen dauert dieser Abschnitt nur wenige Stunden bis Tage nach dem Schlüpfen. Beim Buchfinken liegt die Phase für den Gesang in den ersten Lebensmonaten.',
  ),
  ve.calc(
    'reproduktionserfolg-rechnen',
    'Weibchen A zieht in dieser Aufgabe in ihrem Leben 12 Küken groß, von denen 9 selbst brüten. Weibchen B zieht 8 Küken groß, von denen 4 selbst brüten. Wie viele Nachkommen mehr hat A, die selbst Nachkommen haben?',
    5,
    'Nachkommen',
    '9 − 4 = 5',
    'Man vergleicht nur die Nachkommen, die sich selbst fortpflanzen. Das ist der Reproduktionserfolg, nicht die Zahl der geschlüpften Küken.',
    'Gezählt wird, was in der nächsten Generation ankommt. Viele Nachkommen allein bedeuten noch keinen hohen Erfolg, wenn sie früh sterben.',
  ),
  ve.multi(
    'verhalten-aussagen',
    'Welche Aussagen zum Verhalten von Tieren stimmen? Wähle alle zutreffenden aus.',
    [
      'Viele Verhaltensweisen haben eine erbliche Grundlage.',
      'Auch die Fähigkeit zu lernen beruht auf erblichen Anlagen.',
      'Verhalten unterliegt ebenso der Selektion wie der Körperbau.',
    ],
    [
      'Tiere verhalten sich so, um bewusst ihre Art zu erhalten.',
      'Erlerntes Verhalten wird über die Keimzellen an Nachkommen vererbt.',
      'Alle Tierarten lernen gleich gut.',
    ],
    'Verhalten ist ein Merkmal wie jedes andere, das variiert und ausgelesen wird. Was ein Tier im Leben lernt, bleibt auf das Individuum und seine Umgebung beschränkt.',
    'Gelerntes kann von Tier zu Tier weitergegeben werden. Das geschieht jedoch über Beobachtung und nicht über das Erbgut.',
  ),
  ve.curve(
    'lernkurve',
    'Beim Lernen eines Wegs im Labyrinth machen Ratten bei den ersten Durchgängen viele Fehler. Mit jeder Wiederholung verändert sich die Fehlerzahl.',
    {
      question:
        'Eine Ratte durchläuft in dieser Aufgabe ein Labyrinth zehnmal. Beim ersten Durchgang macht sie etwa 16 Fehler, beim zehnten nur noch etwa 1. Zeichne die Zahl der Fehler in Abhängigkeit vom Durchgang.',
      xAxis: { min: 1, max: 10, step: 1, label: 'Durchgang' },
      yAxis: { min: 0, max: 20, step: 4, label: 'Fehler je Durchgang' },
      sample: pts([1, 16], [2, 11], [3, 8], [4, 6], [5, 4.5], [6, 3.5], [7, 2.5], [8, 2], [9, 1.5], [10, 1]),
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 1, to: 10 },
        { type: 'startsAt', y: 16, tol: 4 },
        { type: 'endsAt', y: 1, tol: 3 },
      ],
      solution: 'Fallende Kurve von etwa 16 auf etwa 1 Fehler, anfangs steil, später flacher.',
      explanation: 'Zu Beginn werden die meisten Fehler schnell abgebaut. Danach ist die Verbesserung pro Durchgang kleiner.',
    },
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════

export const BIOLOGIE_K10_NEU_ERG_B_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k10-lb2-artenvielfalt__neu': ARTENVIELFALT,
  'bi-k10-lb2-selektion__neu': SELEKTION,
  'bi-k10-lb2-artbildung': ARTBILDUNG,
  'bi-k10-lb2-evolutionsbelege': EVOLUTIONSBELEGE,
  'bi-k10-lb2-evolutionstheorie': EVOLUTIONSTHEORIE,
  'bi-k10-lb2-progression': PROGRESSION,
  'bi-k10-lb2-spezialisierung': SPEZIALISIERUNG,
  'bi-k10-lb2-verhalten': VERHALTEN,
}
