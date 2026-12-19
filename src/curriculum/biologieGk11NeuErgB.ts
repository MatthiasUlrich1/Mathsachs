/**
 * Biologie Jahrgangsstufe 11 Grundkurs (Gymnasium Sachsen), Lernbereich 2 „Assimilation und Dissimilation –
 * Redoxprozesse zellulärer Strukturen“ — Ergänzung B: neue, handgeschriebene Aufgaben.
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * ATP-Ausbeute der Zellatmung: etwa 30 bis 32 (aktuell), Schulbuchwert 36 bis 38; jeweils so gekennzeichnet.
 * Keine Bilder: Es werden keine Bildaufgaben verwendet.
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
import { causeEffectTask, mixedVariants, textTask, valueTask } from './taskHelpers'
import { curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import { foodWebTask, type FoodWebTaskInput } from './foodWebTaskHelpers'
import type { Task, Topic } from './types'

export type Gen = (rng: Rng) => Task

export function withIds(t: Task, o: { dedupeKey: string; contentIds: string[] }): Task {
  return { ...t, dedupeKey: o.dedupeKey, contentIds: o.contentIds }
}

/** Werkzeugkasten je Thema: `ns` = Datei-Namensraum, `code` = kurzer Themenname für die Identitäten. */
export function bank(ns: string, code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:gk11:${ns}:${code}:${k}`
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
    /** Nahrungskette / Nahrungsnetz zeichnen oder Rollen zuordnen. */
    food:
      (k: string, w: string, input: Omit<FoodWebTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...foodWebTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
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
  }
}

export const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

/** Stützpunkte einer Referenzkurve. */
export const samples = (f: (x: number) => number, x0: number, x1: number, n: number): Array<[number, number]> =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n
    return [x, Math.round(f(x) * 100) / 100] as [number, number]
  })

const G = (x: number, mu: number, s: number): number => Math.exp(-(((x - mu) / s) ** 2))

// ═══ lb2 Stoffwechsel – Überblick ════════════════════════════════════════════

const sw = bank('ergB', 'stoffw', 'Wikipedia: Stoffwechsel', 'https://de.wikipedia.org/wiki/Stoffwechsel')

const o2HellDunkel = (t: number): number => {
  const a = 8 + 1.0 * Math.min(t, 4)
  const b = a - 0.4 * Math.max(0, Math.min(t, 8) - 4)
  return b + 1.0 * Math.max(0, t - 8)
}

const STOFFWECHSEL = gen(
  sw.classify(
    'assi-dissi',
    'Gehört der Vorgang zur Assimilation (Aufbau körpereigener Stoffe) oder zur Dissimilation (Abbau von Stoffen)? Ordne zu.',
    ['Assimilation', 'Dissimilation'],
    [
      ['Fotosynthese im Laubblatt', 0],
      ['Bildung von Proteinen aus Aminosäuren', 0],
      ['Aufbau von Cellulose für die Zellwand', 0],
      ['Zellatmung in den Mitochondrien', 1],
      ['Alkoholische Gärung der Hefe', 1],
      ['Abbau von Fettsäuren zur Energiegewinnung', 1],
    ],
    'Fotosynthese, Proteinsynthese und Cellulosebildung stellen aus kleinen Bausteinen größere Stoffe her. Atmung, Gärung und Fettsäureabbau zerlegen energiereiche Stoffe und setzen dabei Energie frei.',
    'Der Stoffwechsel einer Zelle besteht aus aufbauenden und abbauenden Reaktionsfolgen, die ineinandergreifen. Beide Richtungen laufen in jeder lebenden Zelle gleichzeitig ab.',
  ),
  sw.match(
    'ernaehrungsbegriffe',
    'Ordne die Fachbegriffe der Ernährungsweise ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Autotroph', 'Heterotroph', 'Phototroph', 'Chemotroph'],
    [
      'Baut organische Stoffe aus anorganischen Stoffen auf',
      'Ernährt sich von organischen Stoffen anderer Lebewesen',
      'Nutzt Licht als Energiequelle',
      'Nutzt die Energie chemischer Reaktionen als Energiequelle',
    ],
    'Wächst nur bei Temperaturen über 80 °C',
    'Autotrophe bauen ihre organische Substanz selbst auf, heterotrophe nehmen sie auf. Phototrophe nutzen Licht, chemotrophe die Energie chemischer Reaktionen.',
    'Die Ernährungsweise eines Lebewesens hängt von zwei Fragen ab: woher es seinen Kohlenstoff bezieht und woher seine Energie stammt. Aus beiden Antworten ergeben sich die Fachbegriffe.',
  ),
  sw.classify(
    'ernaehrungstypen',
    'Welchen Stoffwechseltyp hat der Organismus? Ordne zu.',
    ['Photoautotroph', 'Chemoautotroph', 'Heterotroph'],
    [
      ['Rotbuche', 0],
      ['Cyanobakterien („Blaualgen“)', 0],
      ['Nitrosomonas (oxidiert Ammonium)', 1],
      ['Schwefelbakterien an einem Tiefsee-Schlot', 1],
      ['Rothirsch', 2],
      ['Hallimasch (Pilz)', 2],
    ],
    'Buche und Cyanobakterien nutzen Licht und bauen CO₂ zu organischen Stoffen auf. Nitrosomonas und Schwefelbakterien gewinnen Energie aus der Oxidation anorganischer Stoffe. Hirsch und Pilz sind auf organische Nahrung angewiesen.',
    'Autotrophe Lebewesen stellen ihre organischen Stoffe selbst her, heterotrophe nehmen sie auf. Die Energiequelle kann Licht oder die Oxidation anorganischer Verbindungen sein.',
  ),
  sw.cause(
    'regulation',
    'Wie reagiert der Stoffwechsel der Zelle? Ordne jeder Veränderung die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Eine Muskelzelle verbraucht bei Anstrengung viel ATP', 'Mehr ADP steht bereit und die Atmung läuft schneller'],
      ['Eine Pflanzenzelle ist längere Zeit im Dunkeln', 'Die Lichtreaktion fällt aus, es läuft nur Dissimilation'],
      ['Ein Endprodukt häuft sich in der Zelle an', 'Es hemmt ein Enzym am Anfang der eigenen Bildung'],
    ],
    ['Die Zelle stellt alle Stoffwechselwege gleichzeitig ein'],
    'Stoffwechselwege werden über Angebot und Verbrauch geregelt. Ein hoher ATP-Verbrauch beschleunigt die Atmung, ohne Licht kann keine Lichtreaktion stattfinden, und angehäufte Endprodukte bremsen ihre eigene Herstellung (Endprodukthemmung).',
    'Zellen passen ihren Stoffwechsel ständig an Bedarf und Umweltbedingungen an. Wichtige Regelstellen sind Enzyme, die am Anfang von Reaktionsketten stehen.',
  ),
  sw.mc(
    'atp-erneuerung',
    'Eine Zelle enthält zu jedem Zeitpunkt nur wenig ATP. Warum reicht das aus?',
    'ATP wird laufend aus ADP und Phosphat neu gebildet, sobald es verbraucht ist.',
    [
      'ATP wird in Fettgewebe gespeichert und bei Bedarf entnommen.',
      'Die Zelle nutzt nur Energie aus Glucose, ATP spielt nur eine kleine Rolle.',
      'ATP wird bei der Energieübertragung nicht verbraucht, sondern bleibt unverändert.',
    ],
    'ATP wird bei Arbeit der Zelle zu ADP und Phosphat gespalten und in Atmung oder Fotosynthese sofort wieder aufgebaut. Der Vorrat wird also in Sekunden umgesetzt.',
    'ATP dient als kurzfristiger Energieüberträger und nicht als Speicher. Die Zelle koppelt energieliefernde Vorgänge mit energiebedürftigen, indem sie ATP ständig erneuert.',
  ),
  sw.calc(
    'atp-energie',
    'Bei der Spaltung von ATP zu ADP und Phosphat werden in dieser Aufgabe 30 kJ je mol frei. Wie viel Energie liefert die Spaltung von 4 mol ATP?',
    120,
    'kJ',
    '4 · 30 kJ = 120 kJ',
    'Die frei werdende Energie ist proportional zur Stoffmenge: 4 mol · 30 kJ je mol = 120 kJ.',
    'Der Zahlenwert wird je nach Bedingungen in der Zelle unterschiedlich angegeben; er liegt bei etwa 30 kJ je mol. Mit dieser Energie werden Muskelarbeit, Transportvorgänge und Synthesen betrieben.',
  ),
  sw.calc(
    'o2-glucose',
    'Bruttogleichung der Fotosynthese: 6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O. Wie viele O₂-Moleküle werden frei, wenn eine Pflanze 5 Glucosemoleküle bildet?',
    30,
    'O₂-Moleküle',
    '5 · 6 = 30',
    'Zu jedem Glucosemolekül gehören laut Gleichung 6 O₂-Moleküle. Bei 5 Glucosemolekülen sind es daher 30.',
    'Der Sauerstoff der Fotosynthese stammt aus dem Wasser. Auf diese Weise hat die Fotosynthese die Atmosphäre der Erde im Lauf der Erdgeschichte verändert.',
  ),
  sw.calc(
    'netto-glucose',
    'Eine Pflanze bildet am Tag in dieser Aufgabe brutto 60 g Glucose. Innerhalb von 24 Stunden baut sie durch Zellatmung 18 g Glucose ab. Wie viel Glucose bleibt netto für Wachstum und Speicherung?',
    42,
    'g',
    '60 g − 18 g = 42 g',
    'Die Nettoproduktion ergibt sich aus Assimilation minus Dissimilation: 60 g − 18 g = 42 g.',
    'Pflanzen atmen Tag und Nacht, assimilieren aber nur bei Licht. Wachstum ist nur möglich, wenn im Mittel mehr aufgebaut als veratmet wird.',
  ),
  sw.text(
    'assi-begriff',
    'Wie heißt der Fachbegriff für den Aufbau körpereigener organischer Stoffe aus energieärmeren Stoffen? Gib ein Wort ein.',
    ['Assimilation', 'Anabolismus', 'Aufbaustoffwechsel'],
    'Assimilation',
    'Assimilation bedeutet „Angleichen“: Körperfremde, energiearme Stoffe werden in körpereigene, energiereiche Stoffe umgebaut.',
    'Dieser Teil des Stoffwechsels verbraucht Energie und liefert Baumaterial für Wachstum und Speicher. Beispiele sind die Bildung von Stärke und die Synthese von Proteinen.',
  ),
  sw.multi(
    'atp-verbraucher',
    'Welche Vorgänge brauchen in der Zelle ATP als Energiequelle? Wähle alle zutreffenden aus.',
    ['Aktiver Transport von Ionen durch eine Membran', 'Proteinbiosynthese am Ribosom', 'Kontraktion der Skelettmuskulatur', 'Reduktion von 3-Phosphoglycerat im Calvin-Zyklus'],
    ['Diffusion von Sauerstoff durch die Zellmembran', 'Osmose von Wasser in eine Wurzelzelle', 'Absorption von Licht durch Chlorophyll'],
    'Aktiver Transport, Proteinsynthese, Muskelkontraktion und die Reduktion im Calvin-Zyklus werden mit der Energie aus der ATP-Spaltung betrieben. Diffusion und Osmose laufen von selbst, und die Lichtabsorption nutzt Strahlung.',
    'ATP liefert Energie für Vorgänge, die nicht von selbst ablaufen. Dazu gehören Synthesen, Bewegungen und Transporte gegen ein Konzentrationsgefälle.',
  ),
  sw.curve(
    'o2-hell-dunkel',
    'Wasserpflanzen bilden im Licht Sauerstoff und verbrauchen ihn bei der Atmung ständig. Der Gehalt im Wasser spiegelt daher die Bilanz beider Vorgänge.',
    {
      question:
        'Eine Wasserpest befindet sich in einem verschlossenen Gefäß. Der Sauerstoffgehalt beträgt zu Beginn 8 mg/L. Von 0 bis 4 Stunden wird belichtet (+1,0 mg/L je Stunde), von 4 bis 8 Stunden ist es dunkel (−0,4 mg/L je Stunde), danach wird wieder belichtet. Zeichne den Sauerstoffgehalt über 12 Stunden.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit in Stunden' },
      yAxis: { min: 6, max: 16, step: 2, label: 'Sauerstoffgehalt in mg/L' },
      target: { type: 'samples', points: samples(o2HellDunkel, 0, 12, 24) },
      tolerance: { abs: 0.8 },
      xTolerance: 0.04,
      keyXs: [4, 8],
      features: [{ type: 'startsAt', y: 8, tol: 0.8 }],
      solution: 'Anstieg von 8 auf 12 mg/L, dann Abfall auf etwa 10,4 mg/L, danach wieder Anstieg auf etwa 14,4 mg/L.',
      explanation: 'Im Licht überwiegt die Fotosynthese und der Gehalt steigt. Im Dunkeln läuft nur die Atmung und zehrt langsam am Sauerstoff.',
    },
  ),
  sw.mc(
    'schlot-lebewesen',
    'An Tiefsee-Schloten wachsen dichte Tiergemeinschaften, obwohl dort kein Sonnenlicht ankommt. Wovon leben sie letztlich?',
    'Von Bakterien, die Energie aus der Oxidation von Schwefelverbindungen gewinnen und damit organische Stoffe aufbauen.',
    [
      'Von Algen, die an der Meeresoberfläche Fotosynthese betreiben und als Nahrung nach unten sinken.',
      'Von Pflanzen, die am Meeresboden das schwache Licht aus dem heißen Wasser zur Fotosynthese nutzen.',
      'Von Plankton, das dort ausschließlich durch Gärung Energie gewinnt und organische Stoffe herstellt.',
    ],
    'Schwefelbakterien sind chemoautotroph und stehen am Anfang der Nahrungskette dieser Lebensräume. Röhrenwürmer und Muscheln nutzen sie oft als symbiotische Partner.',
    'Nicht alle Lebensgemeinschaften hängen vom Sonnenlicht ab. An solchen Stellen tritt heißes, mineralreiches Wasser aus dem Meeresboden aus. Manche Mikroorganismen können in der Tiefsee Energie aus anorganischen Stoffen ziehen.',
  ),
  sw.match(
    'molekuele-rollen',
    'Welche Aufgabe hat der Stoff im Stoffwechsel? Ordne zu. Eine Aufgabe bleibt übrig.',
    ['ATP', 'NADH + H⁺', 'Glucose', 'Sauerstoff (O₂)'],
    [
      'Überträgt Energie auf energiebedürftige Vorgänge',
      'Überträgt Elektronen und Wasserstoff auf andere Moleküle',
      'Speichert Energie und dient als Baustoff und Brennstoff',
      'Nimmt am Ende der Atmungskette Elektronen auf',
    ],
    'Spaltet Proteine in Aminosäuren',
    'ATP überträgt Energie, NADH + H⁺ überträgt Elektronen und Wasserstoff, Glucose ist Speicher und Baustoff, Sauerstoff nimmt am Ende der Atmungskette Elektronen auf.',
    'Im Stoffwechsel übernehmen verschiedene Moleküle feste Aufgaben. Manche speichern, andere übertragen Energie, wieder andere transportieren Elektronen.',
  ),
  sw.mc(
    'gasaustausch',
    'Wie hängen Fotosynthese und Zellatmung stofflich miteinander zusammen?',
    'Die Produkte des einen Vorgangs sind die Ausgangsstoffe des anderen.',
    [
      'Beide Vorgänge benötigen dieselben Ausgangsstoffe und liefern dieselben Produkte.',
      'Beide Vorgänge laufen ausschließlich im Chloroplasten ab.',
      'Die Atmung läuft nur nachts, die Fotosynthese nur tagsüber.',
    ],
    'Die Fotosynthese baut Glucose und Sauerstoff auf. Diese Stoffe werden in der Zellatmung zu Kohlenstoffdioxid und Wasser abgebaut, die wiederum die Fotosynthese braucht.',
    'In Pflanzenzellen laufen beide Vorgänge nebeneinander, aber in verschiedenen Zellorganellen. Zwischen Organismen schließt sich der Kreislauf über die Atmosphäre.',
  ),
  sw.sort(
    'nahrung-zu-atp',
    'Ordne die Schritte, in denen ein Stärkebrötchen im Körper zu nutzbarer Zellenergie wird.',
    [
      'Die Stärke wird im Verdauungstrakt zu Glucose gespalten.',
      'Glucose gelangt über das Blut in die Körperzelle.',
      'Im Cytoplasma wird Glucose zu Pyruvat abgebaut.',
      'In den Mitochondrien wird Pyruvat vollständig zu CO₂ und Wasser veratmet.',
      'ATP steht für Arbeit der Zelle bereit.',
    ],
    'Die Nährstoffe werden zuerst extrazellulär gespalten und aufgenommen. Erst danach beginnt der zelluläre Abbau, der in den Mitochondrien endet.',
    'Zwischen der Aufnahme der Nahrung und der Nutzung der Energie liegen mehrere Stationen. Jede davon läuft in einem eigenen Raum der Zelle oder des Körpers ab.',
  ),
  sw.cloze(
    'tag-nacht',
    'Ergänze die fehlenden Begriffe.',
    'Eine grüne Pflanze führt Fotosynthese nur bei ___ durch. Die Zellatmung läuft dagegen auch bei ___ ab.',
    [['Licht', 'Belichtung', 'Helligkeit'], ['Dunkelheit', 'Nacht', 'Dunkel']],
    'Die Fotosynthese ist von Licht abhängig, die Zellatmung ist es nicht.',
    'Lebende Zellen benötigen ständig Energie. Pflanzen müssen daher mit Vorräten haushalten, die sie zeitweise anlegen und später wieder nutzen.',
  ),
)

// ═══ lb2 Fotosynthese ═════════════════════════════════════════════════════════

const fo = bank('ergB', 'foto', 'Wikipedia: Fotosynthese', 'https://de.wikipedia.org/wiki/Photosynthese')

const lichtSaettigung = (i: number): number => 14 * (1 - Math.exp(-i / 12))
const fotoTemperatur = (t: number): number => 10 * Math.exp(-(((t - 30) / (t < 30 ? 12 : 6)) ** 2))
const wirkungsSpektrum = (l: number): number =>
  100 * (0.9 * G(l, 450, 25) + 1.0 * G(l, 675, 20) + 0.35 * G(l, 490, 20)) + 8
const netto = (i: number): number => 12 * (1 - Math.exp(-i / 15)) - 3

const FOTOSYNTHESE = gen(
  fo.classify(
    'licht-calvin',
    'Läuft der Teilvorgang in der Lichtreaktion oder im Calvin-Zyklus ab? Ordne zu.',
    ['Lichtreaktion', 'Calvin-Zyklus'],
    [
      ['Fotolyse von Wasser', 0],
      ['Bildung von NADPH + H⁺ am Fotosystem I', 0],
      ['ATP-Bildung durch die ATP-Synthase der Thylakoidmembran', 0],
      ['Bindung von CO₂ an Ribulose-1,5-bisphosphat', 1],
      ['Reduktion von 3-Phosphoglycerat mit ATP und NADPH', 1],
      ['Regeneration des CO₂-Akzeptors', 1],
    ],
    'Wasserspaltung, NADPH-Bildung und die chemiosmotische ATP-Bildung gehören zur Lichtreaktion. CO₂-Bindung, Reduktion und Regeneration bilden den Calvin-Zyklus, der die beiden Produkte der Lichtreaktion verbraucht.',
    'Die Fotosynthese gliedert sich in zwei gekoppelte Abschnitte mit unterschiedlichen Aufgaben. Der eine wandelt Strahlungsenergie um, der andere baut mit dieser Energie organische Stoffe auf.',
  ),
  fo.sort(
    'elektronenweg',
    'Ordne den Weg der Elektronen in der Lichtreaktion von der Quelle bis zum Endakzeptor.',
    [
      'Wasser (wird gespalten)',
      'Fotosystem II',
      'Elektronentransportkette in der Thylakoidmembran',
      'Fotosystem I',
      'NADP⁺ (wird zu NADPH + H⁺ reduziert)',
    ],
    'Aus Wasser stammen die Elektronen, die vom Fotosystem II durch Licht angehoben werden. Sie gelangen über die Transportkette zum Fotosystem I und werden schließlich auf NADP⁺ übertragen.',
    'Der Weg der Elektronen verläuft in der Thylakoidmembran Schritt für Schritt energetisch bergab und wieder bergauf. Das Muster wird oft als Z-Schema dargestellt.',
  ),
  fo.sort(
    'calvin-phasen',
    'Ordne die drei Phasen des Calvin-Zyklus.',
    [
      'CO₂ wird an einen Akzeptor mit fünf Kohlenstoffatomen gebunden.',
      'Die entstehenden Moleküle werden mit ATP und NADPH zu Triosephosphat reduziert.',
      'Aus einem Teil des Triosephosphats wird der CO₂-Akzeptor regeneriert.',
    ],
    'Zuerst wird CO₂ fixiert (Carboxylierung), dann reduziert und schließlich der Akzeptor neu gebildet (Regeneration). Nur ein kleiner Teil des Triosephosphats verlässt den Zyklus als Zucker.',
    'Der Calvin-Zyklus läuft in einem Kreis, weil der CO₂-Akzeptor am Ende wieder entsteht. Jede Runde nimmt ein Molekül Kohlenstoffdioxid auf.',
  ),
  fo.match(
    'chloroplast-bau',
    'Ordne die Teile des Chloroplasten ihrer Aufgabe zu. Eine Aufgabe passt zu keinem Teil.',
    ['Thylakoidmembran', 'Stroma', 'Granum', 'Hüllmembranen'],
    [
      'Enthält Fotosysteme, Transportkette und ATP-Synthase',
      'Raum, in dem die Enzyme des Calvin-Zyklus liegen',
      'Stapel aus flachen Membransäckchen, vergrößert die Membranfläche',
      'Trennen den Chloroplasten vom Cytoplasma der Zelle',
    ],
    'Ort der Atmungskette',
    'In der Thylakoidmembran liegen die Fotosysteme, im Stroma der Calvin-Zyklus. Granastapel vergrößern die Fläche, die Hüllmembranen grenzen den Chloroplasten ab.',
    'Ein Chloroplast hat eine äußere und eine innere Hüllmembran und innen ein verzweigtes Membransystem. Die Aufgaben sind auf die verschiedenen Räume verteilt.',
  ),
  fo.cause(
    'calvin-stoerung',
    'Wie verändert sich die Fotosynthese? Ordne jeder Störung die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Einem belichteten Blatt wird plötzlich CO₂ entzogen', 'Der CO₂-Akzeptor häuft sich an, das erste Reduktionsprodukt nimmt ab'],
      ['Ein Hemmstoff blockiert die ATP-Synthase der Thylakoide', 'Es fehlt ATP, der Calvin-Zyklus kommt zum Erliegen'],
      ['Das Blatt wird plötzlich verdunkelt', 'ATP und NADPH werden aufgebraucht, der Calvin-Zyklus stoppt nach kurzer Zeit'],
    ],
    ['Die Fotolyse läuft verstärkt weiter und setzt mehr Sauerstoff frei'],
    'Im Calvin-Zyklus greifen Verbrauch und Nachschub ineinander. Fehlt ein Edukt, staut sich das Substrat davor, und das Produkt danach nimmt ab. Ohne die Produkte der Lichtreaktion bleibt der Zyklus nur kurze Zeit aktiv.',
    'Mit radioaktiv markiertem CO₂ konnte Calvin die Zwischenprodukte des Zyklus nachweisen. Dazu störte er die Bedingungen gezielt und verfolgte, welche Stoffe sich anreichern.',
  ),
  fo.curve(
    'licht-rate',
    'Die Fotosyntheserate lässt sich zum Beispiel über die Sauerstoffabgabe von Wasserpest messen. Man variiert die Lichtstärke und hält andere Bedingungen gleich.',
    {
      question:
        'Zeichne die Fotosyntheserate (Bruttorate) in Abhängigkeit von der Lichtstärke bei ausreichend CO₂ und konstanter Temperatur. In dieser Aufgabe steigt die Rate bis etwa 40 klx an und erreicht dann den Maximalwert von 14 Einheiten.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Lichtstärke in klx' },
      yAxis: { min: 0, max: 16, step: 4, label: 'Fotosyntheserate (Einheiten)' },
      target: { type: 'samples', points: samples(lichtSaettigung, 0, 60, 60) },
      tolerance: { rel: 0.1 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: 0, tol: 1.5 },
        { type: 'approaches', y: 14, tol: 1.6, from: 42 },
      ],
      solution: 'Anfangs steile Zunahme, dann abflachend; ab etwa 40 klx waagerecht bei etwa 14 Einheiten (Lichtsättigung).',
      explanation: 'Bei wenig Licht begrenzt die Lichtreaktion die Rate. Bei hoher Lichtstärke wird ein anderer Faktor knapp, zum Beispiel CO₂ oder die Zahl der Enzyme, und die Rate steigt nicht weiter.',
    },
  ),
  fo.curve(
    'temperatur-rate',
    'Die Reaktionen des Calvin-Zyklus werden von Enzymen katalysiert. Deshalb reagiert die Fotosynthese empfindlich auf die Temperatur.',
    {
      question:
        'Zeichne die Fotosyntheserate einer Pflanze der gemäßigten Zone bei starkem Licht und ausreichend CO₂ in Abhängigkeit von der Temperatur. In dieser Aufgabe liegt das Optimum bei etwa 30 °C.',
      xAxis: { min: 0, max: 50, step: 10, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 12, step: 2, label: 'Fotosyntheserate (Einheiten)' },
      target: { type: 'samples', points: samples(fotoTemperatur, 0, 50, 50) },
      tolerance: { rel: 0.1 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 30, tol: 6 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Langsamer Anstieg bis zum Maximum bei etwa 30 °C, danach steiler Abfall gegen null bei etwa 45 °C.',
      explanation: 'Bis zum Optimum beschleunigt Wärme die enzymatischen Schritte. Darüber werden die Enzyme geschädigt, und die Rate sinkt rasch.',
    },
  ),
  fo.curve(
    'wirkungsspektrum',
    'Mit Licht verschiedener Wellenlängen kann man messen, wie gut eine Pflanze es für die Fotosynthese nutzt. Aufgetragen wird die Fotosyntheserate gegen die Wellenlänge, ein Wirkungsspektrum.',
    {
      question:
        'Zeichne das Wirkungsspektrum der Fotosynthese eines Laubblatts für Licht gleicher Intensität von 400 bis 700 nm. In dieser Aufgabe gibt es zwei deutliche Maxima und dazwischen einen Bereich geringer Wirkung.',
      xAxis: { min: 400, max: 700, step: 50, label: 'Wellenlänge in nm' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Relative Fotosyntheserate' },
      target: { type: 'samples', points: samples(wirkungsSpektrum, 400, 700, 60) },
      tolerance: { rel: 0.12 },
      xTolerance: 0.05,
      features: [
        { type: 'extremaCount', kind: 'max', count: 2 },
        { type: 'maximum', x: 675, tol: 25 },
      ],
      solution: 'Hohe Werte im blauen Bereich um 450 nm und im roten Bereich um 675 nm, dazwischen deutlich niedriger.',
      explanation: 'Blattfarbstoffe absorbieren vor allem blaues und rotes Licht. Grünes Licht wird stärker reflektiert oder durchgelassen und deshalb schlechter genutzt, das Blatt erscheint grün.',
    },
  ),
  fo.curve(
    'kompensationspunkt',
    'Ein Blatt nimmt bei Fotosynthese CO₂ auf und gibt bei der Atmung CO₂ ab. Gemessen wird die Netto-Aufnahme von CO₂ bei verschiedenen Lichtstärken.',
    {
      question:
        'In dieser Aufgabe setzt ein Blatt im Dunkeln 3 Einheiten CO₂ frei (Atmung). Zeichne die Netto-CO₂-Aufnahme in Abhängigkeit von der Lichtstärke. Die Bruttorate der Fotosynthese steigt bis auf etwa 12 Einheiten.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Lichtstärke in klx' },
      yAxis: { min: -4, max: 10, step: 2, label: 'Netto-CO₂-Aufnahme (Einh.)' },
      target: { type: 'samples', points: samples(netto, 0, 60, 60) },
      tolerance: { abs: 1.2 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: -3, tol: 1.2 },
        { type: 'passesThrough', x: 4.3, y: 0, tolX: 4, tolY: 1.2 },
      ],
      solution: 'Beginn bei −3, Nulldurchgang bei etwa 4 klx (Lichtkompensationspunkt), danach Anstieg auf einen Höchstwert von etwa 9.',
      explanation: 'Im Dunkeln überwiegt die Atmung, die Netto-Aufnahme ist negativ. Am Kompensationspunkt gleichen sich Fotosynthese und Atmung aus, darüber nimmt das Blatt netto CO₂ auf.',
    },
  ),
  fo.calc(
    'co2-masse',
    'Eine Pflanze bildet 90 g Glucose (molare Masse 180 g/mol). Für 1 mol Glucose werden 6 mol CO₂ gebunden (molare Masse 44 g/mol). Wie viel Gramm CO₂ hat die Pflanze dafür aufgenommen?',
    132,
    'g CO₂',
    '90 g : 180 g/mol = 0,5 mol; 0,5 mol · 6 · 44 g/mol = 132 g',
    '90 g Glucose sind 0,5 mol. Dafür braucht die Pflanze 3 mol CO₂, das sind 3 · 44 g = 132 g.',
    'Stoffmengen lassen sich über die Reaktionsgleichung verknüpfen. Die Masse des Kohlenstoffs der Pflanze stammt aus dem Kohlenstoffdioxid der Luft.',
  ),
  fo.calc(
    'calvin-bedarf',
    'Für die Bindung und Reduktion eines CO₂-Moleküls braucht der Calvin-Zyklus in dieser Aufgabe 3 ATP und 2 NADPH. Wie viele NADPH-Moleküle sind nötig, um 12 CO₂-Moleküle zu fixieren?',
    24,
    'NADPH',
    '12 · 2 = 24',
    'Je CO₂ werden 2 NADPH verbraucht. Bei 12 CO₂ sind das 24 NADPH und 36 ATP.',
    'Die Lichtreaktion muss ATP und NADPH im richtigen Verhältnis nachliefern. Für die Bildung eines Glucosemoleküls sind sechs Umläufe des Zyklus nötig.',
  ),
  fo.mc(
    'sauerstoff-herkunft',
    'Wasser wird mit dem schweren Sauerstoffisotop ¹⁸O markiert und Kohlenstoffdioxid enthält nur normalen Sauerstoff. Wo findet man bei der Fotosynthese später das ¹⁸O?',
    'Im freigesetzten Sauerstoffgas.',
    ['Im gebildeten Zucker.', 'Im aufgenommenen Kohlenstoffdioxid der Luft.', 'Es wird gleichmäßig auf Zucker und Sauerstoffgas verteilt.'],
    'Der Sauerstoff der Fotosynthese stammt aus dem Wasser, das bei der Fotolyse gespalten wird. Der Sauerstoff im Zucker kommt dagegen aus dem CO₂.',
    'Isotopenmarkierungen zeigen, woher Atome in den Produkten stammen. Mit solchen Versuchen wurde die Herkunft des Sauerstoffs der Fotosynthese geklärt.',
  ),
  fo.multi(
    'absorption-bereiche',
    'Welche Wellenlängenbereiche absorbiert Chlorophyll besonders stark? Wähle alle zutreffenden aus.',
    ['Blaues Licht um 430 bis 450 nm', 'Rotes Licht um 660 bis 680 nm'],
    ['Grünes Licht um 550 nm', 'Gelbes Licht um 580 nm', 'Infrarotstrahlung über 1 000 nm'],
    'Chlorophyll a hat Absorptionsmaxima im blauen und im roten Bereich. Grünes und gelbes Licht werden dagegen kaum aufgenommen.',
    'Das Absorptionsspektrum eines Farbstoffs wird mit einem Spektralfotometer gemessen. Die Lage der Maxima bestimmt, welche Lichtfarben die Pflanze nutzen kann.',
  ),
  fo.sort(
    'chromatografie',
    'Ordne die Blattfarbstoffe bei der Papierchromatografie nach ihrer Laufstrecke, vom weitesten zum kürzesten Weg.',
    ['Carotin', 'Xanthophyll', 'Chlorophyll a', 'Chlorophyll b'],
    'Das unpolare Carotin wird vom Laufmittel am weitesten mitgenommen und liegt oben. Chlorophyll b ist polarer, bleibt am Papier haften und liegt unten.',
    'Bei der Chromatografie trennen sich Stoffe nach ihrer Löslichkeit im Laufmittel und ihrer Haftung am Papier. Aus den Banden lassen sich die einzelnen Farbstoffe eines Blattextrakts erkennen.',
  ),
  fo.mc(
    'engelmann',
    'Engelmann beleuchtete eine Grünalge mit Licht verschiedener Farben und setzte sauerstoffbedürftige Bakterien zu. Wo sammelten sich die Bakterien?',
    'Vor allem dort, wo rotes und blaues Licht auf die Alge fiel.',
    [
      'Gleichmäßig verteilt, unabhängig von der Lichtfarbe.',
      'Vor allem im grünen Lichtbereich, weil die Alge grün ist.',
      'Nur an den Stellen ohne Licht.',
    ],
    'Die Bakterien reichern sich an Stellen mit hoher Sauerstoffabgabe an. Dort läuft die Fotosynthese am stärksten, also in den Spektralbereichen, die der Farbstoff absorbiert.',
    'Der Versuch von Engelmann gilt als frühes Verfahren, ein Wirkungsspektrum zu bestimmen. Er nutzte Bakterien als lebende Sauerstoffsensoren.',
  ),
  fo.text(
    'rubisco',
    'Wie heißt das Enzym, das im Calvin-Zyklus CO₂ an den Akzeptor Ribulose-1,5-bisphosphat bindet? Gib den Kurznamen ein.',
    ['Rubisco', 'RuBisCO', 'RubisCO', 'Ribulose-1,5-bisphosphat-Carboxylase'],
    'Rubisco',
    'Das Enzym heißt Ribulose-1,5-bisphosphat-Carboxylase/Oxygenase, kurz Rubisco.',
    'Dieses Enzym ist das häufigste Protein der Erde und arbeitet verhältnismäßig langsam. Es kann auch Sauerstoff statt CO₂ binden, was die Ausbeute senkt.',
  ),
  fo.cloze(
    'brutto-gleichung',
    'Ergänze die Bruttogleichung der Fotosynthese.',
    '6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 ___ + 6 ___',
    [['O₂', 'O2', 'Sauerstoff'], ['H₂O', 'H2O', 'Wasser']],
    'Neben Glucose entstehen 6 Moleküle Sauerstoff. Das Wasser wird in der Gleichung auf beiden Seiten mitgeführt: 12 werden verbraucht, 6 neu gebildet.',
    'Die Bruttogleichung fasst viele Einzelschritte zusammen. Die Wasserspaltung der Lichtreaktion und die Wasserbildung im Calvin-Zyklus gleichen sich teilweise aus.',
  ),
)

// ═══ lb2 Zellatmung ═══════════════════════════════════════════════════════════

const at = bank('ergB', 'atmung', 'Wikipedia: Zellatmung', 'https://de.wikipedia.org/wiki/Zellatmung')

const atmTemperatur = (t: number): number => 12 * Math.exp(-(((t - 38) / (t < 38 ? 18 : 5)) ** 2))
const atmO2Konz = (c: number): number => 10 * (1 - Math.exp(-c / 1.5))

const ATMUNG = gen(
  at.classify(
    'ort-schritt',
    'Wo in der Zelle läuft der Teilschritt ab? Ordne zu.',
    ['Cytoplasma', 'Mitochondrienmatrix', 'Innere Mitochondrienmembran'],
    [
      ['Abbau von Glucose zu Pyruvat', 0],
      ['Substratkettenphosphorylierung der Glykolyse', 0],
      ['Oxidative Decarboxylierung von Pyruvat', 1],
      ['Citratzyklus', 1],
      ['Elektronentransport durch Proteinkomplexe', 2],
      ['ATP-Bildung durch die ATP-Synthase', 2],
    ],
    'Die Glykolyse findet im Cytoplasma statt. Decarboxylierung und Citratzyklus laufen in der Matrix ab. Transportkette und ATP-Synthase sitzen in der inneren Membran.',
    'Die Zellatmung ist auf mehrere Räume der Zelle verteilt. Die Enzyme der einzelnen Abschnitte liegen jeweils dort, wo ihre Edukte vorkommen.',
  ),
  at.sort(
    'stationen',
    'Ordne die Stationen des vollständigen Glucoseabbaus in der Zelle.',
    ['Glykolyse', 'Oxidative Decarboxylierung', 'Citratzyklus', 'Atmungskette'],
    'Die Glykolyse liefert Pyruvat, das zu Acetyl-CoA decarboxyliert wird. Im Citratzyklus entstehen Reduktionsäquivalente, die in der Atmungskette ihre Elektronen abgeben.',
    'Der Abbau der Glucose verläuft in mehreren Stufen und nicht in einem Schritt. So wird die Energie in kleinen Portionen frei und lässt sich als ATP speichern.',
  ),
  at.sort(
    'protonengradient',
    'Ordne die Vorgänge an der inneren Mitochondrienmembran, die zur ATP-Bildung führen.',
    [
      'NADH + H⁺ gibt Elektronen an einen Proteinkomplex ab.',
      'Die Elektronen wandern durch die Transportkette zum Sauerstoff.',
      'Protonen werden in den Intermembranraum gepumpt.',
      'Protonen strömen durch die ATP-Synthase in die Matrix zurück.',
      'ADP und Phosphat werden zu ATP verbunden.',
    ],
    'Die Energie der Elektronen wird genutzt, um einen Protonengradienten aufzubauen. Der Rückfluss der Protonen durch die ATP-Synthase treibt die Bildung von ATP an (chemiosmotische Kopplung).',
    'Die Energie der Elektronen wird nicht sofort in ATP umgesetzt, sondern zunächst zwischengespeichert. Dieses Prinzip heißt chemiosmotische Kopplung.',
  ),
  at.match(
    'schritte-produkte',
    'Ordne jedem Abschnitt der Zellatmung sein Ergebnis zu. Ein Ergebnis passt zu keinem Abschnitt.',
    ['Glykolyse', 'Oxidative Decarboxylierung', 'Citratzyklus', 'Atmungskette'],
    [
      'Aus Glucose entstehen zwei Pyruvat',
      'Aus Pyruvat entsteht Acetyl-CoA, dabei wird CO₂ frei',
      'Acetylreste werden zu CO₂ abgebaut, NADH und FADH₂ entstehen',
      'Elektronen werden auf Sauerstoff übertragen, es entsteht Wasser',
    ],
    'CO₂ wird zu Glucose aufgebaut',
    'Die Glykolyse liefert Pyruvat, die Decarboxylierung Acetyl-CoA und CO₂, der Citratzyklus weitere Reduktionsäquivalente, die Atmungskette Wasser.',
    'Jeder Abschnitt hat ein charakteristisches Ergebnis. Zusammen übertragen sie die Energie der Glucose auf ATP.',
  ),
  at.mc(
    'co2-ort',
    'An welchen Stellen der Zellatmung wird CO₂ freigesetzt?',
    'Bei der oxidativen Decarboxylierung und im Citratzyklus in der Mitochondrienmatrix.',
    [
      'Bei der Glykolyse im Cytoplasma, wenn Glucose in zwei Pyruvat gespalten wird.',
      'In der Atmungskette, wenn Sauerstoff am Ende der Kette zu Wasser reduziert wird.',
      'Im Intermembranraum der Mitochondrien, wenn Protonen dort angestaut werden.',
    ],
    'Bei der Decarboxylierung von Pyruvat und in zwei Schritten des Citratzyklus wird je ein Kohlenstoffatom als CO₂ abgespalten. Die Atmungskette bildet dagegen Wasser.',
    'Alle sechs Kohlenstoffatome der Glucose verlassen die Zelle letztlich als Kohlenstoffdioxid. Sie werden in mehreren Schritten nacheinander abgespalten.',
  ),
  at.multi(
    'glykolyse-produkte',
    'Welche Stoffe entstehen bei der Glykolyse einer Glucose als Netto-Ergebnis? Wähle alle zutreffenden aus.',
    ['Zwei Moleküle Pyruvat', 'Zwei Moleküle ATP', 'Zwei Moleküle NADH + H⁺'],
    ['Sechs Moleküle CO₂', 'Zwei Moleküle FADH₂', 'Sechs Moleküle Wasser'],
    'Die Glykolyse zerlegt Glucose in zwei Moleküle mit drei Kohlenstoffatomen. Dabei werden vier ATP gebildet und zwei verbraucht, außerdem wird NAD⁺ zu NADH reduziert. CO₂ entsteht in diesem Abschnitt nicht.',
    'Die Glykolyse läuft ohne Sauerstoff ab und ist der Ausgangspunkt sowohl der Atmung als auch der Gärung. Sie findet im Cytoplasma statt.',
  ),
  at.calc(
    'atp-bilanz',
    'ATP-Bilanz einer Glucose in dieser Aufgabe: Glykolyse 2 ATP netto und 2 NADH; oxidative Decarboxylierung 2 NADH; Citratzyklus 2 ATP, 6 NADH und 2 FADH₂. Je NADH entstehen in der Atmungskette 2,5 ATP, je FADH₂ 1,5 ATP. Wie viele ATP entstehen insgesamt je Glucose?',
    32,
    'ATP',
    '2 + 2 + (2 + 2 + 6) · 2,5 + 2 · 1,5 = 4 + 25 + 3 = 32',
    'Direkt gebildet werden 4 ATP. Die 10 NADH liefern 25 ATP, die 2 FADH₂ liefern 3 ATP. Zusammen sind es 32 ATP.',
    'Die ATP-Ausbeute wird je nach Quelle verschieden angegeben: neuere Messungen ergeben etwa 30 bis 32 ATP je Glucose, ältere Schulbuchwerte nennen 36 bis 38. Die Unterschiede entstehen durch Annahmen über die Ausbeute je NADH und über Transportkosten.',
  ),
  at.calc(
    'co2-bilanz',
    'Wie viele CO₂-Moleküle entstehen, wenn eine Zelle 5 Glucosemoleküle vollständig zu CO₂ und Wasser veratmet?',
    30,
    'CO₂-Moleküle',
    '5 · 6 = 30',
    'Jedes Glucosemolekül enthält 6 Kohlenstoffatome, die alle zu CO₂ oxidiert werden. 5 · 6 = 30.',
    'Die Bruttogleichung der Zellatmung ist die Umkehrung der Fotosynthese-Gleichung. Pro Glucose werden 6 Sauerstoffmoleküle verbraucht und 6 CO₂-Moleküle gebildet.',
  ),
  at.calc(
    'citratzyklus-nadh',
    'Je Glucose entstehen zwei Acetyl-CoA und der Citratzyklus läuft zweimal ab. In dieser Aufgabe werden je Umlauf 3 NADH gebildet. Wie viele NADH entstehen im Citratzyklus beim Abbau von 3 Glucosemolekülen?',
    18,
    'NADH',
    '3 · 2 · 3 = 18',
    'Für 3 Glucose laufen 6 Umläufe ab. Bei 3 NADH je Umlauf entstehen 18 NADH.',
    'Der Citratzyklus liefert vor allem Reduktionsäquivalente. Das gebildete NADH gibt seine Elektronen anschließend an die Atmungskette ab.',
  ),
  at.curve(
    'temperatur',
    'Auch die Zellatmung wird durch Enzyme katalysiert. Man misst sie zum Beispiel über die CO₂-Abgabe keimender Samen bei verschiedenen Temperaturen.',
    {
      question:
        'Zeichne die Atmungsrate keimender Samen in Abhängigkeit von der Temperatur. In dieser Aufgabe liegt das Maximum bei etwa 38 °C.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 14, step: 2, label: 'Atmungsrate in Einheiten' },
      target: { type: 'samples', points: samples(atmTemperatur, 0, 60, 60) },
      tolerance: { rel: 0.1 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 38, tol: 7 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Zunahme bis etwa 38 °C, danach rascher Abfall gegen null bei etwa 50 °C.',
      explanation: 'Wärme beschleunigt die enzymatischen Reaktionen. Oberhalb des Optimums werden die Enzyme geschädigt, und die Atmung sinkt stark.',
    },
  ),
  at.curve(
    'respirometer',
    'Im Respirometer wird das von der Atmung abgegebene CO₂ chemisch gebunden. Der Sauerstoffverbrauch lässt sich dann an der Volumenabnahme der Luft ablesen.',
    {
      question:
        'Keimende Erbsen verbrauchen in dieser Aufgabe gleichmäßig 0,4 mL Sauerstoff je Minute. Zeichne das Gesamtvolumen des bis dahin verbrauchten Sauerstoffs über 10 Minuten.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Zeit in Minuten' },
      yAxis: { min: 0, max: 5, step: 1, label: 'Verbrauchtes O₂ in mL' },
      target: { type: 'samples', points: samples((t) => 0.4 * t, 0, 10, 20) },
      tolerance: { abs: 0.35 },
      xTolerance: 0.04,
      features: [
        { type: 'startsAt', y: 0, tol: 0.4 },
        { type: 'passesThrough', x: 5, y: 2, tolX: 0.5, tolY: 0.4 },
      ],
      solution: 'Gerade durch den Ursprung; nach 5 Minuten sind es 2 mL, nach 10 Minuten 4 mL.',
      explanation: 'Bei gleichmäßigem Verbrauch wächst das verbrauchte Volumen proportional zur Zeit. Das Diagramm ist deshalb eine Ursprungsgerade.',
    },
  ),
  at.curve(
    'o2-konzentration',
    'Das Enzym am Ende der Atmungskette bindet Sauerstoff mit sehr hoher Affinität. Die Atmungsrate hängt deshalb nur bei sehr niedrigem Sauerstoffangebot stark davon ab.',
    {
      question:
        'Zeichne die Atmungsrate einer Zellkultur in Abhängigkeit vom Sauerstoffgehalt der Luft. In dieser Aufgabe erreicht die Rate schon bei etwa 5 % O₂ fast ihren Höchstwert von 10 Einheiten.',
      xAxis: { min: 0, max: 20, step: 5, label: 'Sauerstoffgehalt in %' },
      yAxis: { min: 0, max: 12, step: 2, label: 'Atmungsrate in Einheiten' },
      target: { type: 'samples', points: samples(atmO2Konz, 0, 20, 40) },
      tolerance: { rel: 0.1 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: 0, tol: 1.2 },
        { type: 'approaches', y: 10, tol: 1.2, from: 8 },
      ],
      solution: 'Steiler Anstieg bei kleinen Werten, ab etwa 5 bis 8 % fast waagerecht bei etwa 10 Einheiten.',
      explanation: 'Sauerstoff ist nur bei sehr geringen Gehalten der begrenzende Faktor. Darüber begrenzt die Zahl der Enzyme und Atmungsketten die Rate.',
    },
  ),
  at.text(
    'cristae',
    'Wie nennt man die Einfaltungen der inneren Mitochondrienmembran? Gib den Fachbegriff ein.',
    ['Cristae', 'Crista', 'Cristae mitochondriales'],
    'Cristae',
    'Die Falten werden Cristae genannt (Einzahl: Crista). Sie vergrößern die Fläche, auf der Atmungsketten und ATP-Synthasen sitzen.',
    'Zellen mit hohem Energiebedarf haben Mitochondrien mit besonders vielen solcher Falten. Der Innenraum des Mitochondriums ist dadurch in mehrere Bereiche gegliedert.',
  ),
  at.cloze(
    'atmungsgleichung',
    'Ergänze die Bruttogleichung der Zellatmung.',
    'C₆H₁₂O₆ + 6 ___ → 6 ___ + 6 H₂O + Energie (ATP und Wärme)',
    [['O₂', 'O2', 'Sauerstoff'], ['CO₂', 'CO2', 'Kohlenstoffdioxid', 'Kohlendioxid']],
    'Glucose wird mit 6 Sauerstoffmolekülen zu 6 CO₂ und 6 H₂O oxidiert.',
    'Die Gleichung fasst alle Schritte der Atmung zusammen. Ein Teil der frei werdenden Energie wird als ATP gespeichert, der Rest geht als Wärme ab.',
  ),
  at.cause(
    'hemmstoffe',
    'Welche Folge hat die Störung für die Zelle? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Cyanid blockiert das letzte Enzym der Atmungskette', 'Der Elektronentransport stoppt, es entsteht kaum noch ATP durch Atmung'],
      ['Ein Entkoppler macht die innere Membran durchlässig für Protonen', 'Der Protonengradient bricht zusammen, die Energie geht als Wärme verloren'],
      ['Einer Zelle fehlt Sauerstoff', 'NADH wird nicht mehr zu NAD⁺ oxidiert, der Citratzyklus verlangsamt sich'],
    ],
    ['Die Glykolyse läuft jetzt ohne Glucose weiter'],
    'Die Atmungskette ist eng an Sauerstoff und an einen intakten Protonengradienten gekoppelt. Wird sie blockiert oder entkoppelt, kommt die ATP-Bildung zum Erliegen oder die Energie wird als Wärme frei.',
    'Manche Gifte greifen gezielt in die Atmungskette ein. Bei Kälte nutzen Neugeborene und Winterschläfer eine natürliche Entkopplung im braunen Fettgewebe zur Wärmebildung.',
  ),
  at.mc(
    'herzmuskel',
    'Herzmuskelzellen enthalten sehr viele Mitochondrien. Was erklärt das?',
    'Sie brauchen dauernd viel ATP, das überwiegend durch Zellatmung gebildet wird.',
    [
      'Sie müssen im Herzen besonders viel Fotosynthese betreiben, um Energie zu gewinnen.',
      'Sie speichern in den Mitochondrien große Mengen Stärke als Reservestoff.',
      'Sie vermehren sich ständig durch Zellteilung und brauchen viele Mitochondrien.',
    ],
    'Das Herz arbeitet ohne Pause und verbraucht fortlaufend ATP. Die Mitochondrien decken diesen Bedarf mit der Zellatmung.',
    'Die Zahl der Mitochondrien einer Zelle passt sich ihrem Energiebedarf an. Das Muster zeigt sich bei Muskel-, Nerven- und Spermienzellen.',
  ),
  at.mc(
    'o2-rolle',
    'Welche Aufgabe hat Sauerstoff in der Atmungskette?',
    'Er nimmt am Ende der Kette Elektronen auf und wird dabei zu Wasser reduziert.',
    [
      'Er wird am Ende der Kette zu CO₂ oxidiert und anschließend ausgeatmet.',
      'Er spaltet zu Beginn der Zellatmung Glucose in zwei Moleküle Pyruvat.',
      'Er liefert die Phosphatgruppe, die bei der ATP-Bildung an ADP gehängt wird.',
    ],
    'Ohne einen Endakzeptor staut sich die Transportkette zurück, weil keine Elektronen mehr abfließen können. Sauerstoff hält die Kette in Gang.',
    'Die Zelle gewinnt ihre Energie nicht aus dem Sauerstoff selbst. Fehlt Sauerstoff, muss sie auf andere Wege wie die Gärung ausweichen.',
  ),
)

// ═══ lb2 Redoxprozesse ════════════════════════════════════════════════════════

const rd = bank('ergB', 'redox', 'Wikipedia: Redoxreaktion', 'https://de.wikipedia.org/wiki/Redoxreaktion')

const dcpip = (t: number): number => 0.8 * Math.exp(-0.25 * t)

const REDOX = gen(
  rd.classify(
    'ox-red',
    'Ist der Vorgang eine Oxidation oder eine Reduktion des unterstrichenen Teilchens? Ordne zu.',
    ['Oxidation', 'Reduktion'],
    [
      ['Fe²⁺ → Fe³⁺ in einem Cytochrom', 0],
      ['H₂O → O₂ in der Fotolyse', 0],
      ['NADH + H⁺ → NAD⁺', 0],
      ['NAD⁺ → NADH + H⁺', 1],
      ['O₂ → H₂O am Ende der Atmungskette', 1],
      ['NADP⁺ → NADPH + H⁺ im Fotosystem I', 1],
    ],
    'Eisen, Wasser und NADH geben Elektronen ab und werden dabei oxidiert. NAD⁺, Sauerstoff und NADP⁺ nehmen Elektronen auf und werden reduziert.',
    'Bei jedem Redoxvorgang wechseln Elektronen von einem Teilchen zum anderen. Die Richtung des Wechsels entscheidet, ob ein Teilchen oxidiert oder reduziert wird.',
  ),
  rd.match(
    'begriffe',
    'Ordne die Fachbegriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Oxidation', 'Reduktion', 'Oxidationsmittel', 'Reduktionsmittel'],
    [
      'Abgabe von Elektronen',
      'Aufnahme von Elektronen',
      'Stoff, der Elektronen aufnimmt und dabei selbst reduziert wird',
      'Stoff, der Elektronen abgibt und dabei selbst oxidiert wird',
    ],
    'Übertragung einer Phosphatgruppe auf ein anderes Molekül',
    'Oxidation ist Elektronenabgabe, Reduktion Elektronenaufnahme. Das Oxidationsmittel nimmt Elektronen auf, das Reduktionsmittel gibt sie ab.',
    'Redoxreaktionen werden mit festen Begriffen beschrieben. Man benennt sowohl den Vorgang am Teilchen als auch die Rolle des Stoffes bei der Reaktion.',
  ),
  rd.mc(
    'nad-reduziert',
    'Bei der Reaktion NAD⁺ + 2 H → NADH + H⁺ wird NAD⁺ …',
    'reduziert, weil es Elektronen aufnimmt.',
    ['oxidiert, weil es Elektronen aufnimmt.', 'oxidiert, weil es Elektronen abgibt.', 'weder oxidiert noch reduziert.'],
    'NAD⁺ nimmt Elektronen (mit Wasserstoff) auf und wird zu NADH. Gleichzeitig wird der Stoff, der den Wasserstoff abgibt, oxidiert.',
    'NAD⁺ trägt eine positive Ladung, NADH ist ungeladen. Das Coenzym pendelt zwischen beiden Formen und dient als Überträger für Wasserstoff.',
  ),
  rd.mc(
    'gekoppelt',
    'Warum laufen Oxidation und Reduktion in der Zelle immer gleichzeitig ab?',
    'Elektronen können nur abgegeben werden, wenn ein anderer Stoff sie aufnimmt.',
    [
      'Beide Vorgänge brauchen dasselbe Enzym.',
      'Bei der Oxidation entsteht immer Sauerstoff, den die Reduktion verbraucht.',
      'Die Zelle kann nur eine Reaktion zur selben Zeit ausführen.',
    ],
    'Freie Elektronen liegen in der Zelle nicht vor. Wer sie abgibt, braucht einen Partner, der sie aufnimmt, und beide Teilvorgänge bilden zusammen die Redoxreaktion.',
    'Man unterscheidet die beiden Teilvorgänge nur zur Beschreibung. In der Zelle läuft immer ein ganzes Redoxpaar ab.',
  ),
  rd.sort(
    'elektronentraeger',
    'Ordne die Überträger der Atmungskette in der Reihenfolge, in der die Elektronen sie durchlaufen.',
    ['NADH + H⁺', 'Ubichinon (Coenzym Q)', 'Cytochrom c', 'Sauerstoff'],
    'NADH gibt die Elektronen am Beginn ab. Sie passieren Ubichinon und Cytochrom c und gelangen zum Sauerstoff als Endakzeptor.',
    'Die Überträger sind nach ihrer Neigung angeordnet, Elektronen aufzunehmen. Mit jedem Schritt wird ein Teil der Energie frei.',
  ),
  rd.calc(
    'elektronen-bilanz',
    'In die Atmungskette gelangen in dieser Aufgabe 8 NADH + H⁺ und 3 FADH₂. Jedes dieser Moleküle gibt 2 Elektronen ab. Wie viele Elektronen werden insgesamt übertragen?',
    22,
    'Elektronen',
    '(8 + 3) · 2 = 22',
    'Insgesamt gibt es 11 Überträgermoleküle. Mit je 2 Elektronen ergibt das 22 Elektronen.',
    'Je Überträgermolekül werden zwei Elektronen übertragen, zusammen mit zwei Protonen. Die Elektronen münden schließlich im Sauerstoff.',
  ),
  rd.calc(
    'glucose-elektronen',
    'In Glucose haben die Kohlenstoffatome im Mittel die Oxidationszahl 0, in CO₂ die Oxidationszahl +4. Wie viele Elektronen gibt ein Glucosemolekül ab, wenn es vollständig zu 6 CO₂ oxidiert wird?',
    24,
    'Elektronen',
    '6 · 4 = 24',
    'Jedes der 6 Kohlenstoffatome ändert seine Oxidationszahl um 4. Zusammen sind das 24 abgegebene Elektronen.',
    'Die Oxidationszahl hilft, Elektronenübergänge in organischen Verbindungen zu verfolgen. Bei der Zellatmung wird Glucose vollständig oxidiert.',
  ),
  rd.calc(
    'calvin-elektronen',
    'Im Calvin-Zyklus werden in dieser Aufgabe je fixiertem CO₂ zwei NADPH + H⁺ oxidiert. Jedes NADPH + H⁺ gibt 2 Elektronen ab. Wie viele Elektronen werden bei der Fixierung von 3 CO₂ übertragen?',
    12,
    'Elektronen',
    '3 · 2 · 2 = 12',
    'Für 3 CO₂ werden 6 NADPH + H⁺ verbraucht. Jedes gibt 2 Elektronen ab, das sind zusammen 12.',
    'Der Calvin-Zyklus ist eine Reduktion von Kohlenstoff. Die Elektronen dafür liefert das NADPH aus der Lichtreaktion.',
  ),
  rd.cause(
    'redox-folgen',
    'Welche Folge hat der Vorgang für das Redoxsystem? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Das Fotosystem II gibt angeregte Elektronen ab', 'Wasser wird oxidiert und füllt die Elektronenlücke'],
      ['Die Atmungskette findet keinen Sauerstoff mehr', 'Elektronen können nicht mehr abfließen, die Überträger bleiben reduziert'],
      ['Eine Zelle verbraucht ihr gesamtes NAD⁺', 'Die Glykolyse kann nicht weiterlaufen, da NAD⁺ als Oxidationsmittel fehlt'],
    ],
    ['Die Zelle bildet dadurch zusätzlich Elektronen aus dem Nichts'],
    'Redoxsysteme bleiben nur im Gleichgewicht, wenn abgegebene Elektronen ihren Abnehmer finden und Abnehmer wieder regeneriert werden. Fehlt ein Teil der Kette, staut sich der Rest zurück.',
    'Elektronen sind nicht frei verfügbar, sondern werden von Überträger zu Überträger weitergereicht. Diese Kette muss an beiden Enden geschlossen bleiben.',
  ),
  rd.text(
    'nad',
    'Wie lautet die Abkürzung des Coenzyms, das bei der Atmung Elektronen und Wasserstoff überträgt und in oxidierter Form eine positive Ladung trägt? Gib die Abkürzung ein.',
    ['NAD', 'NAD⁺', 'NAD+', 'Nicotinamidadenindinukleotid'],
    'NAD⁺',
    'Das Coenzym heißt Nicotinamid-adenin-dinukleotid, abgekürzt NAD⁺; reduziert liegt es als NADH + H⁺ vor.',
    'Der Überträger wird aus einem Vitamin des B-Komplexes aufgebaut. Er pendelt in der Zelle zwischen einer oxidierten und einer reduzierten Form.',
  ),
  rd.multi(
    'redox-richtig',
    'Welche Aussagen zu Redoxreaktionen sind richtig? Wähle alle zutreffenden aus.',
    [
      'Bei einer Oxidation werden Elektronen abgegeben.',
      'NADH + H⁺ ist ein Reduktionsmittel.',
      'Das Oxidationsmittel wird bei der Reaktion selbst reduziert.',
    ],
    [
      'Bei einer Reduktion werden Elektronen abgegeben.',
      'NAD⁺ ist das Reduktionsmittel der Atmung.',
      'Oxidation und Reduktion laufen unabhängig voneinander ab.',
    ],
    'Wer Elektronen abgibt, wird oxidiert und wirkt als Reduktionsmittel. Wer sie aufnimmt, wird reduziert und wirkt als Oxidationsmittel.',
    'Die Begriffe wirken verwirrend, weil sie sich auf den Stoff bezogen umkehren. Hilfreich ist, den Elektronenfluss und nicht das Wort zu betrachten.',
  ),
  rd.cloze(
    'oxidiert-reduziert',
    'Ergänze die fehlenden Begriffe.',
    'Bei der Zellatmung wird Glucose ___ und Sauerstoff wird ___.',
    [['oxidiert'], ['reduziert']],
    'Glucose gibt Elektronen ab (Oxidation), Sauerstoff nimmt sie am Ende der Atmungskette auf (Reduktion).',
    'Die Zellatmung ist insgesamt eine Redoxreaktion, in der Energie frei wird. Diese Energie wird schrittweise genutzt.',
  ),
  rd.curve(
    'dcpip',
    'Der blaue Farbstoff DCPIP wird bei Aufnahme von Elektronen farblos. Man mischt ihn mit einer Chloroplastensuspension und belichtet. Die Extinktion bei der Farbe des Farbstoffs zeigt, wie viel DCPIP noch vorhanden ist.',
    {
      question:
        'Zeichne die Extinktion der belichteten Suspension über 12 Minuten. In dieser Aufgabe beträgt sie zu Beginn 0,8 und sinkt innerhalb von 12 Minuten auf unter 0,1.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Belichtungszeit in Minuten' },
      yAxis: { min: 0, max: 1, step: 0.2, label: 'Extinktion (rel. Einheit)' },
      target: { type: 'samples', points: samples(dcpip, 0, 12, 24) },
      tolerance: { abs: 0.1 },
      xTolerance: 0.05,
      features: [
        { type: 'startsAt', y: 0.8, tol: 0.1 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 12, minChange: 0.4 },
      ],
      solution: 'Abnehmende Kurve von 0,8 auf etwa 0,04; zunächst steil, später flacher.',
      explanation: 'Der Farbstoff nimmt die Elektronen der Lichtreaktion auf und wird reduziert. Je weniger oxidierter Farbstoff übrig ist, desto geringer wird die Extinktion.',
    },
  ),
  rd.classify(
    'mittel',
    'Wirkt der Stoff in der Zelle meist als Oxidationsmittel oder als Reduktionsmittel? Ordne zu.',
    ['Oxidationsmittel', 'Reduktionsmittel'],
    [
      ['O₂ am Ende der Atmungskette', 0],
      ['NAD⁺ in der Glykolyse', 0],
      ['NADP⁺ am Fotosystem I', 0],
      ['NADH + H⁺ in der Atmungskette', 1],
      ['FADH₂ aus dem Citratzyklus', 1],
      ['Wasser in der Fotolyse', 1],
    ],
    'O₂, NAD⁺ und NADP⁺ nehmen Elektronen auf und oxidieren damit andere Stoffe. NADH, FADH₂ und Wasser geben Elektronen ab.',
    'Ob ein Stoff als Oxidationsmittel oder Reduktionsmittel wirkt, hängt vom Reaktionspartner ab. In der Zelle sind die Rollen der meisten Überträger aber festgelegt.',
  ),
  rd.mc(
    'redoxgefaelle',
    'Warum wandern die Elektronen in der Atmungskette von einem Überträger zum nächsten?',
    'Jeder folgende Überträger nimmt Elektronen bereitwilliger auf, sein Redoxpotential ist positiver.',
    [
      'Die Elektronen werden an jeder Stelle durch Licht angeregt und springen dann weiter.',
      'Die Überträger stoßen die Elektronen durch elektrische Abstoßung zum nächsten weiter.',
      'Die Elektronen werden von ATP angetrieben, das dabei an jeder Stufe gespalten wird.',
    ],
    'Die Überträger sind nach steigendem Redoxpotential angeordnet. Der Elektronenfluss verläuft deshalb von selbst und gibt in kleinen Stufen Energie ab.',
    'Die Überträger der Atmungskette sind in einer festen Reihenfolge in der Membran angeordnet. In jedem Schritt wird ein Teil der Energie frei, die zum Aufbau des Protonengradienten dient.',
  ),
  rd.match(
    'redoxpaare',
    'Ordne jedem Redoxpaar seine Aufgabe in der Zelle zu. Eine Aufgabe bleibt übrig.',
    ['NAD⁺ / NADH', 'NADP⁺ / NADPH', 'Fe³⁺ / Fe²⁺ in Cytochromen', 'O₂ / H₂O'],
    [
      'Elektronenüberträger des Abbaus (Atmung)',
      'Elektronenüberträger des Aufbaus (Fotosynthese)',
      'Eisenhaltiges Zentrum, das Elektronen weiterreicht',
      'Endakzeptor der Atmungskette',
    ],
    'Überträger von Phosphatgruppen',
    'NAD⁺/NADH dient dem Abbau, NADP⁺/NADPH dem Aufbau. Eisen in den Cytochromen reicht Elektronen weiter, Sauerstoff nimmt sie am Ende der Kette auf.',
    'Jedes Redoxpaar besteht aus einer oxidierten und einer reduzierten Form. Die Paare unterscheiden sich in Aufgabe und Ort in der Zelle.',
  ),
)

// ═══ lb2 Energiebilanz ════════════════════════════════════════════════════════

const eb = bank('ergB', 'energie', 'Wikipedia: Adenosintriphosphat', 'https://de.wikipedia.org/wiki/Adenosintriphosphat')

const bruttoRate = (i: number): number => 12 * (1 - Math.exp(-i / 15))
const tagesgang = (h: number): number => 7 * Math.sin((Math.PI * (Math.min(18, Math.max(6, h)) - 6)) / 12) - 2

const ENERGIEBILANZ = gen(
  eb.calc(
    'atmung-vs-gaerung',
    'Bei der Zellatmung entstehen in dieser Aufgabe 32 ATP je Glucose, bei einer Gärung nur 2 ATP je Glucose. Wievielmal mehr ATP liefert die Atmung?',
    16,
    'mal',
    '32 : 2 = 16',
    '32 ATP geteilt durch 2 ATP ergeben das 16-Fache.',
    'Bei der Gärung wird Glucose nur teilweise abgebaut. Die Zellatmung nutzt dagegen auch die Energie, die in den Zwischenprodukten steckt. Für die Atmung gelten als Ausbeute etwa 30 bis 32 ATP, ältere Schulbücher nennen 36 bis 38.',
  ),
  eb.calc(
    'wirkungsgrad',
    'Bei vollständiger Oxidation von 1 mol Glucose werden in dieser Aufgabe 2 870 kJ frei. Die Zelle bildet 32 mol ATP, jedes speichert 30 kJ je mol. Wie viel Prozent der Energie werden als ATP gespeichert (auf ganze Prozent gerundet)?',
    33,
    '%',
    '32 · 30 kJ = 960 kJ; 960 : 2 870 ≈ 0,33 = 33 %',
    'Die 32 mol ATP speichern 960 kJ. Das ist etwa ein Drittel der frei werdenden Energie, der Rest wird als Wärme abgegeben.',
    'Kein Energieumwandler arbeitet verlustfrei. Die Wärme, die bei der Zellatmung frei wird, hält bei Säugetieren und Vögeln die Körpertemperatur aufrecht.',
  ),
  eb.calc(
    'brutto-netto',
    'Ein Blatt nimmt bei Licht netto 15 Einheiten CO₂ je Stunde auf. In der Dunkelatmung gibt es 4 Einheiten je Stunde ab, die bei Licht in derselben Höhe weiterlaufen. Wie hoch ist die Bruttorate der Fotosynthese?',
    19,
    'Einheiten je Stunde',
    '15 + 4 = 19',
    'Die gemessene Netto-Aufnahme ist die Bruttoaufnahme abzüglich der CO₂-Abgabe durch Atmung. Die Bruttorate ist daher 15 + 4 = 19.',
    'Messungen am Blatt erfassen immer die Bilanz beider Vorgänge. Um die Fotosynthese allein zu bestimmen, muss die Atmung getrennt gemessen werden.',
  ),
  eb.calc(
    'atp-glucose-aufbau',
    'Für den Aufbau eines Glucosemoleküls braucht der Calvin-Zyklus in dieser Aufgabe 18 ATP. Wie viele ATP sind für den Aufbau von 3 Glucosemolekülen nötig?',
    54,
    'ATP',
    '3 · 18 = 54',
    'Je Glucose werden 18 ATP verbraucht. Bei 3 Glucosemolekülen sind das 54.',
    'Dieser Aufwand wird von der Lichtreaktion gedeckt. Ein Teil des Zuckers wird später in der Atmung wieder abgebaut, um ATP für andere Zwecke zu gewinnen.',
  ),
  eb.mc(
    'gaerung-wenig',
    'Warum liefert die Gärung viel weniger ATP als die Zellatmung?',
    'Die Glucose wird nur teilweise abgebaut, ein großer Teil der Energie bleibt im Endprodukt gespeichert.',
    [
      'Bei der Gärung wird kein NAD⁺ benötigt, daher bleibt kaum Energie übrig.',
      'Bei der Gärung läuft die Glykolyse nicht ab, und es entsteht deshalb wenig ATP.',
      'Die Gärung findet in den Mitochondrien statt, wo es zu wenig Platz gibt.',
    ],
    'Alkohol und Milchsäure sind noch energiereiche Moleküle. Eine Atmungskette mit Sauerstoff fehlt, daher entsteht ATP nur in der Glykolyse.',
    'Die Gärung ist ein Notweg, der Energie ohne Sauerstoff bereitstellt. Er reicht für kurze Zeit oder für Organismen mit geringem Energiebedarf.',
  ),
  eb.mc(
    'ausbeute-unterschied',
    'Warum nennen neuere Quellen für die Zellatmung etwa 30 bis 32 ATP, ältere Schulbücher dagegen 36 bis 38 ATP je Glucose?',
    'Je NADH entstehen nur etwa 2,5 ATP, und der Transport von Stoffen durch die Mitochondrienmembran kostet Energie.',
    [
      'Die Zellatmung ist inzwischen durch Mutationen in den Mitochondrien weniger effektiv geworden.',
      'Neuere Messungen zählen die ATP aus der Glykolyse nicht mehr mit, weil sie im Cytoplasma entstehen.',
      'Der Citratzyklus wurde als Teil der Fotosynthese neu zugeordnet, daher fehlt seine Ausbeute.',
    ],
    'Die älteren Werte gingen von ganzzahligen Ausbeuten aus. Genauere Messungen der Protonenzahl ergeben kleinere, nicht ganzzahlige Werte.',
    'Die Zahlen sind keine festen Konstanten, sondern Schätzwerte mit Annahmen. Auch Gewebeart und Transportwege beeinflussen die tatsächliche Ausbeute.',
  ),
  eb.classify(
    'energie-bilanz-ort',
    'Setzt der Vorgang Energie frei (exergonisch) oder verbraucht er Energie (endergonisch)? Ordne zu.',
    ['Energie wird frei', 'Energie wird verbraucht'],
    [
      ['Zellatmung', 0],
      ['Alkoholische Gärung', 0],
      ['ATP-Spaltung zu ADP und Phosphat', 0],
      ['Fotosynthese', 1],
      ['Aufbau von Proteinen aus Aminosäuren', 1],
      ['Aktiver Transport gegen ein Konzentrationsgefälle', 1],
    ],
    'Abbauvorgänge und die ATP-Spaltung setzen Energie frei. Aufbau und aktiver Transport brauchen Energie, die sie über ATP oder Licht beziehen.',
    'Zellen koppeln energieliefernde mit energiebedürftigen Reaktionen. Auf diese Weise läuft auch Unwahrscheinliches wie der Aufbau von Ordnung ab.',
  ),
  eb.match(
    'begriffe',
    'Ordne die Begriffe der Stoffbilanz einer Pflanze ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Bruttoproduktion', 'Nettoproduktion', 'Kompensationspunkt', 'Dunkelatmung'],
    [
      'Gesamte Menge an organischen Stoffen, die durch Fotosynthese gebildet wird',
      'Bruttoproduktion abzüglich der Menge, die durch Atmung abgebaut wird',
      'Lichtstärke, bei der Fotosynthese und Atmung sich ausgleichen',
      'Atmung der Pflanze in Abwesenheit von Licht',
    ],
    'Menge an Wasser, die ein Blatt über die Spaltöffnungen abgibt',
    'Die Bruttoproduktion ist die gesamte Fotosyntheseleistung, die Nettoproduktion der Überschuss nach Abzug der Atmung. Am Kompensationspunkt sind beide Vorgänge gleich stark.',
    'Die Stoffbilanz einer Pflanze ergibt sich aus Aufbau und Abbau. Wachstum ist nur möglich, wenn dauerhaft mehr aufgebaut als abgebaut wird.',
  ),
  eb.sort(
    'energiekette',
    'Ordne die Schritte der Energieumwandlung vom Sonnenlicht bis zur Zellarbeit.',
    [
      'Chlorophyll absorbiert Lichtenergie.',
      'Die Energie steckt in ATP und NADPH.',
      'Im Calvin-Zyklus wird die Energie in Glucose festgelegt.',
      'Bei der Zellatmung wird die Glucose abgebaut, ATP entsteht.',
      'Die ATP-Spaltung treibt Arbeit der Zelle an.',
    ],
    'Lichtenergie wird zunächst in chemische Energie von ATP und NADPH umgewandelt, dann in Glucose gespeichert. Die Atmung macht sie als ATP wieder nutzbar.',
    'Die Energie des Lebens stammt zum größten Teil aus der Sonne. Sie durchläuft mehrere Speicherformen, bis sie als Arbeit oder Wärme abgegeben wird.',
  ),
  eb.curve(
    'netto-aus-brutto',
    'Die gestrichelte Linie zeigt die Bruttorate der Fotosynthese eines Blattes bei steigender Lichtstärke. Die Atmung des Blattes läuft in dieser Aufgabe unabhängig vom Licht mit konstant 3 Einheiten.',
    {
      question:
        'Zeichne die Netto-CO₂-Aufnahme des Blattes in Abhängigkeit von der Lichtstärke (Bruttorate minus Atmung).',
      xAxis: { min: 0, max: 60, step: 10, label: 'Lichtstärke in klx' },
      yAxis: { min: -4, max: 14, step: 2, label: 'Rate in Einheiten' },
      target: { type: 'samples', points: samples((i) => bruttoRate(i) - 3, 0, 60, 60) },
      tolerance: { abs: 1.2 },
      xTolerance: 0.05,
      features: [{ type: 'startsAt', y: -3, tol: 1.2 }],
      background: { curves: [{ points: samples(bruttoRate, 0, 60, 30), label: 'Brutto', dashed: true }] },
      solution: 'Die Kurve verläuft parallel unter der Bruttokurve, um 3 Einheiten nach unten verschoben; sie beginnt bei −3 und steigt auf etwa 9.',
      explanation: 'Die Atmung zieht über den gesamten Bereich denselben Betrag ab. Bei schwachem Licht ist die Bilanz negativ, erst jenseits des Kompensationspunkts positiv.',
    },
  ),
  eb.curve(
    'tagesgang',
    'Blätter nehmen am Tag netto CO₂ auf und geben nachts durch Atmung CO₂ ab. Die Bilanz folgt dem Tagesverlauf des Sonnenlichts.',
    {
      question:
        'Zeichne den Tagesgang der Netto-CO₂-Aufnahme eines Laubblattes an einem Sommertag von 0 bis 24 Uhr. In dieser Aufgabe geht die Sonne um 6 Uhr auf und um 18 Uhr unter; nachts beträgt die Rate −2 Einheiten, mittags erreicht sie etwa 5 Einheiten.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Uhrzeit in h' },
      yAxis: { min: -4, max: 8, step: 2, label: 'Netto-CO₂-Aufnahme (Einh.)' },
      target: { type: 'samples', points: samples(tagesgang, 0, 24, 48) },
      tolerance: { abs: 1.2 },
      xTolerance: 0.04,
      features: [
        { type: 'maximum', x: 12, tol: 3 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Nachts flach bei −2, ab 6 Uhr Anstieg mit Nulldurchgang gegen 7 Uhr, Höchstwert um 12 Uhr, Abfall bis 18 Uhr auf −2.',
      explanation: 'Nachts atmet die Pflanze nur. Am Tag überwiegt die Fotosynthese, am Morgen und am Abend gleichen sich beide Vorgänge aus.',
    },
  ),
  eb.cause(
    'bilanz-folgen',
    'Welche Folge hat die Bedingung für die Energiebilanz? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Eine Pflanze steht dauerhaft im tiefen Schatten', 'Die Fotosynthese reicht nicht aus, die Pflanze zehrt von Reserven'],
      ['Eine Muskelzelle arbeitet ohne Sauerstoff', 'Es entsteht nur wenig ATP, die Leistung bricht schnell ein'],
      ['Eine Zelle kann durch einen Entkoppler keine ATP-Synthese mehr betreiben', 'Die Energie der Atmung wird weitgehend als Wärme frei'],
    ],
    ['Die Fotosynthese läuft nachts besonders schnell'],
    'Die Energiebilanz einer Zelle ist ausgeglichen, wenn Bildung und Verbrauch von ATP gleich groß sind. Fehlt Licht, Sauerstoff oder die Kopplung, gerät diese Bilanz aus dem Gleichgewicht.',
    'Wie viel Energie ein Lebewesen verwerten kann, hängt von den Umweltbedingungen ab. Dauerhafte Defizite führen zum Abbau von Reserven oder zum Absterben.',
  ),
  eb.multi(
    'bilanz-richtig',
    'Welche Aussagen zur Energiebilanz sind richtig? Wähle alle zutreffenden aus.',
    [
      'Ein Teil der Energie der Glucose wird bei der Atmung als Wärme frei.',
      'Die Fotosynthese speichert Energie in chemischen Verbindungen.',
      'ATP überträgt Energie von Abbauvorgängen auf Aufbauvorgänge.',
    ],
    [
      'Bei der Zellatmung wird die gesamte Energie der Glucose in ATP gespeichert.',
      'Die Fotosynthese setzt mehr Energie frei, als sie bindet.',
      'ATP ist ein Langzeitspeicher für Energie im Fettgewebe.',
    ],
    'Energieumwandlungen verlaufen immer mit Verlusten in Form von Wärme. Gespeichert wird die Energie zunächst in Glucose, kurzfristig überträgt ATP sie weiter.',
    'Zwischen Licht, Zucker und ATP liegen mehrere Umwandlungsstufen. Für jede gelten die Hauptsätze der Thermodynamik.',
  ),
  eb.calc(
    'glucose-energie',
    'In 1 mol Glucose (180 g) stecken in dieser Aufgabe 2 870 kJ chemische Energie. Wie viel Energie steckt in 36 g Glucose?',
    574,
    'kJ',
    '36 g : 180 g/mol = 0,2 mol; 0,2 · 2 870 kJ = 574 kJ',
    '36 g sind ein Fünftel von 180 g, also 0,2 mol. Ein Fünftel von 2 870 kJ sind 574 kJ.',
    'Der Energiegehalt von Nährstoffen wird in Kilojoule angegeben. Glucose ist der wichtigste Brennstoff der Zellatmung und liefert je Gramm etwa 16 kJ.',
  ),
  eb.classify(
    'assi-dissi-energie',
    'Läuft der Vorgang in Pflanzenzellen nur bei Licht oder auch im Dunkeln ab? Ordne zu.',
    ['Nur im Licht', 'Auch im Dunkeln'],
    [
      ['Fotolyse des Wassers', 0],
      ['Bildung von NADPH am Fotosystem I', 0],
      ['Zellatmung in den Mitochondrien', 1],
      ['Glykolyse im Cytoplasma', 1],
      ['Aufbau von Proteinen mit gespeichertem ATP', 1],
      ['Lichtabhängige ATP-Bildung der Thylakoide', 0],
    ],
    'Wasserspaltung, NADPH-Bildung und die ATP-Bildung der Thylakoide benötigen die Lichtenergie. Atmung, Glykolyse und Proteinsynthese laufen unabhängig davon.',
    'Pflanzen sind auch Atmer: Die Dissimilation läuft in Zellen ohne Unterbrechung. Nur die Lichtreaktionen sind an die Belichtung gebunden.',
  ),
)

// ═══ lb2 Kompartimente ════════════════════════════════════════════════════════

const kp = bank('ergB', 'kompart', 'Wikipedia: Kompartimentierung (Biologie)', 'https://de.wikipedia.org/wiki/Kompartimentierung')

const lumenPh = (t: number): number => {
  if (t <= 2) return 7.8
  const v8 = 7.8 - 2.8 * (1 - Math.exp(-6 / 1.2))
  if (t <= 8) return 7.8 - 2.8 * (1 - Math.exp(-(t - 2) / 1.2))
  return v8 + (7.8 - v8) * (1 - Math.exp(-(t - 8) / 1.5))
}

const KOMPARTIMENTE = gen(
  kp.classify(
    'prozess-ort',
    'In welchem Zellkompartiment läuft der Vorgang ab? Ordne zu.',
    ['Cytoplasma', 'Mitochondrium', 'Chloroplast'],
    [
      ['Glykolyse', 0],
      ['Alkoholische Gärung der Hefe', 0],
      ['Citratzyklus', 1],
      ['Elektronentransport zum Sauerstoff', 1],
      ['Calvin-Zyklus', 2],
      ['Fotolyse des Wassers', 2],
    ],
    'Glykolyse und Gärung finden frei im Cytoplasma statt. Citratzyklus und Atmungskette gehören zum Mitochondrium. Fotolyse und Calvin-Zyklus laufen im Chloroplasten ab.',
    'Eukaryotenzellen verteilen ihren Stoffwechsel auf mehrere Räume. In jedem Raum liegen die passenden Enzyme und herrschen passende Bedingungen.',
  ),
  kp.match(
    'strukturen',
    'Ordne die Struktur ihrer Aufgabe zu. Eine Aufgabe passt zu keiner Struktur.',
    ['Mitochondrienmatrix', 'Innere Mitochondrienmembran', 'Thylakoidlumen', 'Stroma'],
    [
      'Raum des Citratzyklus',
      'Trägt Atmungsketten und ATP-Synthasen',
      'Raum, in dem sich im Licht Protonen anreichern',
      'Raum des Calvin-Zyklus',
    ],
    'Ort der Proteinsynthese am rauen ER',
    'Die Matrix enthält den Citratzyklus, die innere Membran trägt die Atmungsketten, das Lumen sammelt Protonen, das Stroma enthält den Calvin-Zyklus.',
    'Mitochondrien und Chloroplasten gliedern sich innen weiter in Räume. Membranen trennen diese Räume und tragen die Proteine der Energieumwandlung.',
  ),
  kp.mc(
    'vorteil',
    'Welchen Vorteil bringt die Kompartimentierung der Zelle für den Stoffwechsel?',
    'Verschiedene Reaktionen können gleichzeitig unter unterschiedlichen Bedingungen ablaufen, ohne sich zu stören.',
    [
      'Die Zelle braucht dadurch insgesamt weniger Enzyme für ihren Stoffwechsel.',
      'Alle Stoffe können ungehindert und ohne Transportproteine zwischen sämtlichen Räumen der Zelle diffundieren.',
      'Die Zelle kann auf Membranen vollständig verzichten und spart dadurch viel Baumaterial.',
    ],
    'Getrennte Räume erlauben eigene pH-Werte und Konzentrationen. Außerdem liegen zusammengehörige Enzyme dicht beieinander.',
    'Die Aufteilung in Reaktionsräume macht Eukaryotenzellen leistungsfähiger als Bakterienzellen. Dafür sind Transportvorgänge an den Membranen nötig.',
  ),
  kp.mc(
    'cristae-flaeche',
    'Warum ist die innere Mitochondrienmembran stark gefaltet?',
    'Die Falten vergrößern die Fläche für Atmungsketten und ATP-Synthasen.',
    [
      'Die Falten speichern Glucose für die Glykolyse.',
      'Die Falten schützen die Erbsubstanz vor Strahlung.',
      'Die Falten bilden Poren für den Gasaustausch mit der Umwelt.',
    ],
    'Je mehr Membranfläche zur Verfügung steht, desto mehr Proteinkomplexe lassen sich einbauen. Das steigert die ATP-Bildung pro Mitochondrium.',
    'Die Proteinkomplexe der Atmung sind in die Membran eingebaut, jeder braucht eine bestimmte Fläche. Zellen mit hohem Energiebedarf haben besonders viele Mitochondrien.',
  ),
  kp.cause(
    'gradient',
    'Welche Folge hat die Veränderung an der Membran? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Protonen werden ins Thylakoidlumen gepumpt', 'Das Lumen wird saurer, es entsteht ein Gefälle für die ATP-Synthase'],
      ['Die innere Mitochondrienmembran wird für Protonen durchlässig', 'Das Gefälle bricht zusammen, es entsteht kaum noch ATP'],
      ['Enzyme des Calvin-Zyklus liegen gelöst im Stroma', 'Die Zwischenprodukte werden zwischen den Enzymen schnell weitergereicht'],
    ],
    ['Die Fotolyse läuft jetzt im Stroma statt im Lumen ab'],
    'Membranen halten Konzentrationsunterschiede aufrecht, die für die Energieumwandlung genutzt werden. Wird die Membran durchlässig, geht das Gefälle verloren.',
    'Die Trennung durch Membranen ist die Voraussetzung dafür, dass Gradienten entstehen. Sie sind in Chloroplasten und Mitochondrien die Grundlage der ATP-Bildung.',
  ),
  kp.sort(
    'co2-weg',
    'Ordne den Weg eines CO₂-Moleküls aus der Luft bis zum Calvin-Zyklus.',
    [
      'Luft außerhalb des Blattes',
      'Spaltöffnung',
      'Interzellularraum des Schwammgewebes',
      'Cytoplasma der Mesophyllzelle',
      'Hüllmembranen des Chloroplasten',
      'Stroma (Calvin-Zyklus)',
    ],
    'Das Gas gelangt durch die Spaltöffnung in die Interzellularen und löst sich in der Zelle. Dann durchquert es die beiden Hüllmembranen und erreicht den Calvin-Zyklus.',
    'Auf dem Weg zum Ort der Fixierung muss das CO₂ mehrere Grenzen überwinden. Die Spaltöffnungen regeln dabei den Gasaustausch des ganzen Blattes.',
  ),
  kp.multi(
    'endosymbiose',
    'Welche Merkmale von Mitochondrien und Chloroplasten stützen die Endosymbiontentheorie? Wähle alle zutreffenden aus.',
    [
      'Sie besitzen eine eigene ringförmige DNA.',
      'Sie haben Ribosomen vom bakteriellen Typ.',
      'Sie vermehren sich durch Teilung innerhalb der Zelle.',
    ],
    [
      'Sie besitzen einen eigenen Zellkern.',
      'Sie haben keine Membran.',
      'Sie sind von einer Zellwand aus Cellulose umgeben.',
    ],
    'Die Merkmale erinnern an freilebende Bakterien. Danach sind beide Organellen aus aufgenommenen Prokaryoten entstanden, die in der Wirtszelle zu Organellen wurden.',
    'Mitochondrien und Chloroplasten sind nicht vollständig selbstständig. Viele ihrer Proteine werden im Zellkern codiert und von außen importiert.',
  ),
  kp.text(
    'stroma',
    'Wie heißt der Grundraum im Inneren des Chloroplasten, der die Enzyme des Calvin-Zyklus enthält? Gib den Fachbegriff ein.',
    ['Stroma'],
    'Stroma',
    'Das Stroma ist die Matrix des Chloroplasten. Es umgibt die Thylakoide.',
    'In diesem Raum sind neben Enzymen auch Ribosomen und DNA des Chloroplasten zu finden. Dort entstehen Stärkekörner als vorübergehendes Speicherprodukt.',
  ),
  kp.text(
    'granum',
    'Wie nennt man einen Stapel flacher Thylakoide im Chloroplasten? Gib den Fachbegriff ein (Einzahl).',
    ['Granum', 'Grana'],
    'Granum',
    'Ein Stapel heißt Granum, mehrere Stapel Grana.',
    'Die Stapel sind durch einzelne Thylakoide verbunden. Durch den Aufbau ist die Membranfläche für die Lichtreaktion sehr groß.',
  ),
  kp.calc(
    'ph-faktor',
    'Im belichteten Thylakoidlumen herrscht in dieser Aufgabe pH 5, im Stroma pH 8. Um welchen Faktor ist die H⁺-Konzentration im Lumen höher? (Der pH-Wert ist der negative dekadische Logarithmus der H⁺-Konzentration.)',
    1000,
    'fach',
    '8 − 5 = 3; 10³ = 1 000',
    'Ein Unterschied von 3 pH-Einheiten entspricht dem Faktor 10³. Das Lumen enthält also 1 000-mal mehr H⁺-Ionen je Liter.',
    'Jede pH-Einheit bedeutet einen Faktor 10 in der Protonenkonzentration. Schon kleine pH-Unterschiede stellen daher ein starkes Gefälle dar.',
  ),
  kp.curve(
    'lumen-ph',
    'Bei Belichtung pumpt die Transportkette der Thylakoidmembran Protonen ins Lumen. Im Dunkeln gleichen sich die pH-Werte durch die ATP-Synthase und Leckströme allmählich wieder aus.',
    {
      question:
        'Zeichne den pH-Wert im Lumen einer Chloroplastensuspension über 12 Minuten. In dieser Aufgabe beträgt er zu Beginn 7,8, von Minute 2 bis 8 wird belichtet (pH sinkt auf etwa 5), danach ist es dunkel.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit in Minuten' },
      yAxis: { min: 4, max: 9, step: 1, label: 'pH-Wert im Lumen' },
      target: { type: 'samples', points: samples(lumenPh, 0, 12, 48) },
      tolerance: { abs: 0.6 },
      xTolerance: 0.04,
      keyXs: [2, 8],
      features: [
        { type: 'startsAt', y: 7.8, tol: 0.5 },
        { type: 'minimum', x: 8, tol: 1.5 },
      ],
      solution: 'Waagerecht bei 7,8, ab Minute 2 Abfall bis auf etwa 5 (Minute 8), danach Anstieg zurück in Richtung 7,8.',
      explanation: 'Im Licht reichern sich Protonen im Lumen an, der pH sinkt. Ohne Licht fließen die Protonen zurück und der Gradient baut sich ab.',
    },
  ),
  kp.sort(
    'protonenweg-chloroplast',
    'Ordne die Vorgänge in einem belichteten Chloroplasten, die zur ATP-Bildung führen.',
    [
      'Licht regt das Fotosystem II an.',
      'Die Elektronentransportkette pumpt Protonen in das Thylakoidlumen.',
      'Im Lumen steigt die Protonenkonzentration, das Lumen wird sauer.',
      'Protonen strömen durch die ATP-Synthase ins Stroma zurück.',
      'ADP und Phosphat werden im Stroma zu ATP verbunden.',
    ],
    'Die Lichtenergie wird zunächst in einen Protonengradienten umgewandelt. Dessen Abbau treibt die ATP-Synthase an, und das ATP entsteht dort, wo es der Calvin-Zyklus braucht.',
    'In Chloroplasten sind Lumen und Stroma durch die Thylakoidmembran getrennt. Die Richtung des Protonenflusses ist dadurch festgelegt.',
  ),
  kp.classify(
    'chloroplast-mito',
    'Gehört die Struktur zum Mitochondrium oder zum Chloroplasten? Ordne zu.',
    ['Mitochondrium', 'Chloroplast'],
    [
      ['Cristae', 0],
      ['Matrix mit Citratzyklus-Enzymen', 0],
      ['ATP-Synthase in den Cristae', 0],
      ['Thylakoide', 1],
      ['Grana', 1],
      ['Stroma mit Calvin-Zyklus-Enzymen', 1],
    ],
    'Cristae, Matrix und die ATP-Synthasen in den Cristae gehören zum Mitochondrium. Thylakoide, Grana und Stroma gehören zum Chloroplasten.',
    'Beide Organellen sind von zwei Membranen umgeben und haben ein verzweigtes Innenleben. Die Bezeichnungen der Räume unterscheiden sich entsprechend.',
  ),
  kp.mc(
    'peroxisom',
    'In Peroxisomen wird das giftige Zwischenprodukt H₂O₂ abgebaut. Warum ist es sinnvoll, dies in einem eigenen Raum zu erledigen?',
    'Das giftige Zwischenprodukt bleibt von empfindlichen Zellbestandteilen getrennt.',
    [
      'Das H₂O₂ wird dort zu Glucose aufgebaut, die die Zelle als Brennstoff nutzt.',
      'Die Zelle braucht H₂O₂ nur außerhalb des Zellkerns, deshalb ist ein Raum nötig.',
      'Peroxisomen bilden in ihrem Innenraum den größten Teil des ATP der Zelle.',
    ],
    'Ein eigener Raum begrenzt die Wirkung aggressiver Stoffe. Das abbauende Enzym Katalase liegt dort in hoher Konzentration vor.',
    'Auch Lysosomen und Vakuolen schirmen schädliche oder aggressive Reaktionen von der übrigen Zelle ab. Das ist ein weiterer Vorteil der Kompartimentierung.',
  ),
  kp.cloze(
    'atmungskette-calvin',
    'Ergänze die fehlenden Begriffe.',
    'Die Enzyme der Atmungskette sitzen in der ___ Membran des Mitochondriums. Die Enzyme des Calvin-Zyklus liegen im ___ des Chloroplasten.',
    [['inneren', 'innere'], ['Stroma']],
    'Die Atmungskette ist an die innere Mitochondrienmembran gebunden, der Calvin-Zyklus läuft im löslichen Raum des Chloroplasten.',
    'Membrangebundene und gelöste Enzyme sind jeweils für ihren Zweck angeordnet. Wo Gradienten genutzt werden, sind die Proteine in der Membran verankert.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════

export const BIOLOGIE_GK11_NEU_ERG_B_GENERATORS: Record<string, Topic['generate']> = {
  'bi-gk11-lb2-stoffwechsel__neu': STOFFWECHSEL,
  'bi-gk11-lb2-fotosynthese': FOTOSYNTHESE,
  'bi-gk11-lb2-atmung': ATMUNG,
  'bi-gk11-lb2-redox': REDOX,
  'bi-gk11-lb2-energiebilanz': ENERGIEBILANZ,
  'bi-gk11-lb2-kompartimente': KOMPARTIMENTE,
}
