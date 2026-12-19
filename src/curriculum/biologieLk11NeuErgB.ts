/**
 * Biologie Jahrgangsstufe 11 Leistungskurs (Gymnasium Sachsen), Lernbereich 2 „Assimilation und Dissimilation –
 * Redoxprozesse zellulärer Strukturen“ — Ergänzung B: neue, handgeschriebene Aufgaben.
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Diese Datei: Stoffwechsel, Fotosynthese, C3/C4, Zellatmung, Chemosynthese, Gärung.
 * Weitere Themen in `biologieLk11NeuErgB2.ts` und `biologieLk11NeuErgB3.ts`, die `bank`, `gen`, `samples` von hier nutzen.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * ATP-Ausbeute der Zellatmung: etwa 30 bis 32 (aktuell), Schulbuchwert 36 bis 38; jeweils so gekennzeichnet.
 * Keine Bilder: Es werden keine Bildaufgaben verwendet (keine geprüften frei lizenzierten Chloroplasten-/Mitochondrienbilder vorhanden).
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
  const id = (k: string) => `bio:lk11:${ns}:${code}:${k}`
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

export const G = (x: number, mu: number, s: number): number => Math.exp(-(((x - mu) / s) ** 2))

// ═══ lb2 Stoffwechsel – Überblick (Kopie mit neuen Aufgaben) ═════════════════════

const sw = bank('ergB', 'stoffw', 'Wikipedia: Stoffwechsel', 'https://de.wikipedia.org/wiki/Stoffwechsel')

const STOFFWECHSEL = gen(
  sw.classify(
    'energie-rolle',
    'Welche Rolle spielt der Stoff im Stoffwechsel der Zelle? Ordne zu.',
    ['Kurzfristiger Energieüberträger', 'Wasserstoff- und Elektronenüberträger', 'Speicherstoff', 'Baustoff'],
    [
      ['ATP', 0],
      ['Kreatinphosphat im Muskel', 0],
      ['NADPH + H⁺', 1],
      ['FADH₂', 1],
      ['Stärke im Chloroplasten', 2],
      ['Glykogen in der Leber', 2],
      ['Cellulose der Zellwand', 3],
      ['Phospholipide der Membran', 3],
    ],
    'ATP und Kreatinphosphat geben Energie schnell weiter. NADPH und FADH₂ transportieren Elektronen samt Wasserstoff. Stärke und Glykogen halten Glucose vorrätig, Cellulose und Phospholipide bilden Strukturen.',
    'Zellen unterscheiden zwischen Stoffen, die Energie weitergeben, Elektronen transportieren, Vorräte darstellen oder Strukturen bilden. Die Trennung ist wichtig, weil sie verschiedene Zeitskalen bedienen: Sekunden, Minuten oder Wochen.',
  ),
  sw.mc(
    'rq~mc',
    'Der Respiratorische Quotient (RQ) ist das Verhältnis von freigesetztem CO₂ zu aufgenommenem O₂. Bei welchem Substrat liegt er bei etwa 1,0?',
    'Bei der vollständigen Veratmung von Kohlenhydraten wie Glucose.',
    [
      'Bei der vollständigen Veratmung von Neutralfetten wie Palmitin.',
      'Bei der Veratmung von Proteinen nach Abspaltung der Aminogruppe.',
      'Bei jeder Gärung, die ohne Sauerstoff abläuft.',
    ],
    'Bei Glucose entstehen genauso viele CO₂- wie O₂-Moleküle verbraucht werden. Bei Fetten ist der Sauerstoffbedarf je gebildetes CO₂ deutlich größer, bei Gärungen wird kein O₂ aufgenommen.',
    'Am Atmungsquotienten kann man ablesen, welcher Nährstoff gerade überwiegend abgebaut wird. Man misst ihn mit dem Respirometer, indem man O₂-Verbrauch und CO₂-Bildung getrennt erfasst.',
  ),
  sw.calc(
    'rq~calc',
    'Ein Organismus nimmt in 10 Minuten 25 mL O₂ auf und gibt in derselben Zeit 20 mL CO₂ ab. Berechne den Respiratorischen Quotienten RQ = V(CO₂) : V(O₂).',
    0.8,
    '',
    '20 mL : 25 mL = 0,8',
    'Der Quotient ergibt sich aus dem Volumenverhältnis der beiden Gase: 20 : 25 = 0,8.',
    'Ein Wert unter 1 zeigt, dass im Substrat mehr Sauerstoff zur Oxidation nötig ist als im Kohlenhydrat. Mischkost führt beim Menschen typischerweise zu Werten zwischen den Extremen der Nährstoffgruppen.',
  ),
  sw.cause(
    'bedarf',
    'Wie stellt sich der Stoffwechsel um? Ordne jeder Situation die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Ein Sprinter verbraucht in kurzer Zeit sehr viel ATP', 'ADP steigt an und beschleunigt Glykolyse und Atmung'],
      ['Die Nahrung enthält dauerhaft mehr Kohlenhydrate als nötig', 'Aus Acetyl-CoA werden Fettsäuren aufgebaut und als Fett gespeichert'],
      ['Nach tagelangem Fasten sinken die Glucosevorräte', 'Fettsäuren werden abgebaut und liefern Acetyl-CoA für den Citratzyklus'],
    ],
    ['Der Citratzyklus liefert dauerhaft kein CO₂ mehr'],
    'Ein hoher ATP-Verbrauch erhöht die ADP-Konzentration und regt dadurch die ATP-Bildung an. Ein Überangebot an Kohlenhydraten wird zu Fett umgebaut, beim Fasten wird Fett als Brennstoff genutzt.',
    'Der Stoffwechsel richtet sich nach Angebot und Bedarf. Acetyl-CoA ist dabei die gemeinsame Drehscheibe von Kohlenhydrat-, Fett- und Proteinstoffwechsel.',
  ),
  sw.sort(
    'weg-staerke',
    'Ordne den Weg des Kohlenstoffs vom CO₂ der Luft bis zur Stärke im Chloroplasten.',
    [
      'CO₂ wird an Ribulose-1,5-bisphosphat gebunden',
      'Das entstehende 3-Phosphoglycerat wird mit ATP und NADPH reduziert',
      'Glycerinaldehyd-3-phosphat verlässt den Zyklus als Triosephosphat',
      'Aus Triosephosphaten entstehen Hexosephosphate',
      'Glucosebausteine werden zu Stärke verknüpft',
    ],
    'Zuerst wird CO₂ fixiert, dann reduziert; ein Teil der Triosephosphate wird abgezweigt und über Hexosephosphate zu Stärke aufgebaut.',
    'Der Calvin-Zyklus ist die Quelle der organischen Stoffe der Pflanze. Alle späteren Syntheseprodukte entstehen aus den abgezweigten Triosephosphaten.',
  ),
  sw.sort(
    'weg-fett',
    'Ordne den Weg eines Neutralfettmoleküls aus dem Fettgewebe bis zur ATP-Bildung in einer Muskelzelle.',
    [
      'Das Fett wird in Glycerin und Fettsäuren gespalten',
      'Fettsäuren gelangen in die Mitochondrienmatrix',
      'In der β-Oxidation werden Acetyl-CoA-Einheiten abgespalten',
      'Acetyl-CoA wird im Citratzyklus oxidiert',
      'Die Atmungskette bildet mit dem NADH ATP',
    ],
    'Fett wird zuerst hydrolysiert, die Fettsäuren werden in der Matrix in C₂-Stücke zerlegt und im Citratzyklus weiter oxidiert. Die Atmungskette liefert den Hauptteil des ATP.',
    'Fettsäuren sind sehr energiereich, weil ihre Kohlenstoffatome stark reduziert vorliegen. Der Abbau läuft nur mit Sauerstoff, weil die Reduktionsäquivalente in der Atmungskette entsorgt werden müssen.',
  ),
  sw.calc(
    'fettsaeure',
    'Eine unverzweigte gesättigte Fettsäure mit 16 Kohlenstoffatomen (Palmitinsäure) wird in der β-Oxidation vollständig in Acetyl-CoA zerlegt. Wie viele Moleküle Acetyl-CoA entstehen?',
    8,
    'Acetyl-CoA',
    '16 C-Atome : 2 C-Atome je Acetyl-CoA = 8',
    'Jedes Acetyl-CoA enthält in seinem Acetylrest zwei Kohlenstoffatome, die Kette von 16 C-Atomen liefert daher acht Stücke.',
    'Fettsäuren in Lebewesen haben meist eine gerade Zahl an Kohlenstoffatomen, weil sie in C₂-Einheiten aufgebaut werden. Der Abbau ist die Umkehrung dieses Prinzips mit anderen Enzymen.',
  ),
  sw.calc(
    'o2-glucose',
    'Eine Zellkultur verbraucht bei der vollständigen Veratmung von Glucose in einer Stunde 12 mmol O₂. Wie viel mmol Glucose wurden dabei abgebaut? (Bruttogleichung: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O)',
    2,
    'mmol',
    '12 mmol : 6 = 2 mmol',
    'Laut Gleichung gehören zu einem Glucosemolekül sechs O₂-Moleküle, das Stoffmengenverhältnis ist also 1 : 6.',
    'Mit der Bruttogleichung lassen sich Stoffmengen ineinander umrechnen, auch wenn dahinter Dutzende Einzelschritte stehen. Wichtig ist, dass die Gleichung nur Anfang und Ende des Weges zeigt.',
  ),
  sw.match(
    'zwischenprodukte',
    'Ordne die Stoffe ihrer Rolle im Stoffwechsel zu. Eine Rolle passt zu keinem Stoff.',
    ['Pyruvat', 'Acetyl-CoA', 'NADPH + H⁺', 'Oxalacetat'],
    [
      'C₃-Endprodukt der Glykolyse',
      'Aktivierte C₂-Einheit, die in den Citratzyklus eingeschleust wird',
      'Reduktionsmittel für die Assimilation im Chloroplasten',
      'C₄-Verbindung, die im Citratzyklus immer wieder neu entsteht',
    ],
    'Enzym, das CO₂ im Calvin-Zyklus an Ribulose-1,5-bisphosphat bindet',
    'Pyruvat steht am Ende der Glykolyse, Acetyl-CoA am Eingang des Citratzyklus. NADPH liefert die Elektronen für den Aufbau, Oxalacetat ist der Akzeptor, der den Citratzyklus schließt.',
    'Wenige Schlüsselstoffe verbinden viele Stoffwechselwege. Wer sie kennt, findet sich in den Wegekarten der Zelle zurecht.',
  ),
  sw.multi(
    'amphibol~multi',
    'Der Citratzyklus gilt als Knotenpunkt des Stoffwechsels. Welche Aussagen treffen zu? Wähle alle zutreffenden aus.',
    [
      'Er wird aus dem Abbau von Kohlenhydraten, Fetten und Aminosäuren gespeist.',
      'Zwischenprodukte dienen als Ausgangsstoffe für Biosynthesen, zum Beispiel von Aminosäuren.',
      'Er liefert Reduktionsäquivalente, die in der Atmungskette ATP-Bildung antreiben.',
    ],
    [
      'Er läuft ausschließlich im Cytoplasma ab und ist nicht an Mitochondrien gebunden.',
      'Er bildet das meiste ATP der Zelle direkt durch Substratkettenphosphorylierung im Zyklus.',
      'Er benötigt keinen Sauerstoff, auch nicht indirekt über die Regeneration der Überträger.',
    ],
    'Der Citratzyklus verbindet Abbau und Aufbau. Er läuft in der Matrix der Mitochondrien, bildet nur wenig ATP direkt und stockt ohne Sauerstoff, weil die Überträger NAD⁺ und FAD fehlen.',
    'Weil viele Wege in den Zyklus münden und aus ihm Bausteine abgezweigt werden, ist er für Abbau und Synthese gleichzeitig wichtig. Für diese Doppelrolle gibt es einen eigenen Fachbegriff.',
  ),
  sw.text(
    'amphibol~text',
    'Wie nennt man Stoffwechselwege wie den Citratzyklus, die sowohl dem Abbau als auch dem Aufbau von Stoffen dienen? Gib das Adjektiv ein (Wortanfang „amphi…“).',
    ['amphibol', 'amphibolisch', 'Amphibolismus', 'amphibolischer Weg'],
    'amphibol (amphibolisch)',
    'Wege mit Abbau- und Aufbaufunktion heißen amphibolisch: Sie liefern Energie und zugleich Bausteine für Synthesen.',
    'Der Begriff stammt aus dem Griechischen und bedeutet etwa „nach beiden Seiten wirkend“. Er beschreibt Knotenpunkte, an denen mehrere Stoffklassen ineinander umgewandelt werden.',
  ),
  sw.mc(
    'tracer',
    'Zur Aufklärung eines Stoffwechselweges füttert man Zellen kurz mit einem radioaktiv markierten Substrat und untersucht nach verschiedenen Zeiten, welche Stoffe markiert sind. Was lässt sich daraus ablesen?',
    'Die Reihenfolge der Zwischenprodukte, denn früh markierte Stoffe liegen am Anfang des Weges.',
    [
      'Die Größe der Enzyme, denn besonders schwere Enzyme werden als erste markiert.',
      'Die Temperatur der Zelle, denn die Markierung verändert die Wärmeabgabe der Zelle spürbar.',
      'Die Zahl der Mitochondrien, denn nur diese nehmen die Markierung der Substrate auf.',
    ],
    'Wird der Stoffwechsel nach kurzer Zeit gestoppt, tragen nur die ersten Produkte die Markierung. Mit zunehmender Zeit wandert sie entlang der Reaktionsfolge weiter.',
    'Solche Markierungsversuche mit Isotopen wie ¹⁴C waren in der Biochemie entscheidend, um Stoffwechselwege Schritt für Schritt zu entschlüsseln. Die Methode ist auf viele Fragestellungen übertragbar.',
  ),
  sw.cloze(
    'nad-uebertrag',
    'Ergänze die fehlenden Begriffe.',
    'Beim Abbau von Glucose werden Wasserstoffatome auf das Coenzym ___ übertragen. Das reduzierte Coenzym gibt seine Elektronen später an die ___ ab.',
    [['NAD⁺', 'NAD+', 'NAD'], ['Atmungskette']],
    'NAD⁺ nimmt bei der Oxidation von Substraten Elektronen auf und wird zu NADH. In der Atmungskette wird es wieder oxidiert.',
    'Coenzyme pendeln zwischen Abbauwegen und Atmungskette. Dadurch bleibt die Menge an Überträgern in der Zelle konstant, obwohl der Umsatz hoch ist.',
  ),
  sw.cause(
    'pflanze-export',
    'Wie ist der Stoffwechsel der Pflanzenzelle verknüpft? Ordne jedem Vorgang die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Triosephosphat gelangt aus dem Chloroplasten ins Cytoplasma', 'Saccharose wird für den Transport in andere Pflanzenteile aufgebaut'],
      ['Stärke im Chloroplasten wird nachts abgebaut', 'Zucker gelangen ins Cytoplasma und versorgen die Zelle ohne Fotosynthese'],
      ['Ölreiche Samen keimen im Boden', 'Reservefette werden zu Zuckern umgebaut, die den Keimling versorgen'],
    ],
    ['Die Zellatmung wird eingestellt, weil kein Licht zur Verfügung steht'],
    'Die Fotosyntheseprodukte werden tagsüber zum Teil zwischengespeichert und nachts wieder abgebaut. Keimende Ölsamen wandeln ihr Fett um, weil der Keimling noch keine Fotosynthese betreiben kann.',
    'Pflanzenzellen verknüpfen mehrere Kompartimente: Der Chloroplast liefert Triosephosphate, das Cytoplasma baut Transportzucker auf, die Mitochondrien setzen Energie frei. Die Verteilung folgt dem Bedarf der Pflanze.',
  ),
  sw.mc(
    'o2-mangel',
    'Warum kann der Citratzyklus bei dauerhaftem Sauerstoffmangel nicht weiterlaufen, obwohl in ihm selbst kein O₂ verbraucht wird?',
    'NADH und FADH₂ können nicht mehr zu NAD⁺ und FAD oxidiert werden, sodass die Coenzyme für die Dehydrierungen fehlen.',
    [
      'Das Enzym Citrat-Synthase benötigt O₂ als Cofaktor und wird ohne Sauerstoff abgebaut.',
      'Ohne Sauerstoff wird Acetyl-CoA vollständig zu Ethanol umgewandelt und steht nicht mehr bereit.',
      'Das Wasser der Matrix wird ohne Sauerstoff zu Wasserstoffperoxid umgesetzt und blockiert den Zyklus.',
    ],
    'Der Zyklus liefert reduzierte Coenzyme. Sind alle Moleküle des Überträgers reduziert, kann keine weitere Dehydrierung stattfinden und der Kreislauf kommt zum Stillstand.',
    'Sauerstoff wirkt am Ende der Atmungskette als Elektronenakzeptor. Fällt er aus, staut sich die Reaktionskette rückwärts bis in die Matrix zurück.',
  ),
)

// ═══ lb2 Fotosynthese – Licht- und Calvin-Reaktionen (Überblick, Experimente) ═════

const fo = bank('ergB', 'foto', 'Wikipedia: Fotosynthese', 'https://de.wikipedia.org/wiki/Fotosynthese')

const pga3 = (t: number): number => (t <= 5 ? 10 : 10 + 12 * (1 - Math.exp(-(t - 5) / 1.2)))

const FOTOSYNTHESE = gen(
  fo.classify(
    'pigmente',
    'Welche Aufgabe hat das Pigment im Lichtsammelsystem? Ordne zu.',
    ['Reaktionszentrum (Ladungstrennung)', 'Antennenpigment (Lichtsammlung)'],
    [
      ['P680 im Fotosystem II', 0],
      ['P700 im Fotosystem I', 0],
      ['Chlorophyll b im Lichtsammelkomplex', 1],
      ['β-Carotin', 1],
      ['Xanthophylle', 1],
    ],
    'Im Reaktionszentrum wird nach der Anregung ein Elektron abgegeben. Die übrigen Pigmente sammeln Licht ein und geben die Anregungsenergie über Resonanz weiter.',
    'Ein Fotosystem besteht aus vielen Pigmentmolekülen, aber nur einem einzigen Paar, das die Ladungstrennung ausführt. Die anderen vergrößern die Fläche, mit der Licht eingefangen wird.',
  ),
  fo.calc(
    'photonenenergie',
    'Die Energie eines Mols Photonen lässt sich mit E = 119 600 kJ · nm/mol : λ berechnen (gerundeter Wert, in dieser Aufgabe gegeben). Wie viel kJ je mol Photonen enthält blaues Licht der Wellenlänge 400 nm?',
    299,
    'kJ/mol',
    '119 600 : 400 = 299',
    'Die Energie ist umgekehrt proportional zur Wellenlänge. Kurzwelliges Licht enthält daher mehr Energie je Photon als langwelliges Licht.',
    'Die Energie eines absorbierten Photons ist größer als die Energie, die die Zelle als chemische Energie nutzen kann. Der Überschuss geht als Wärme verloren, weil angeregte Chlorophyllmoleküle schnell in den niedrigsten angeregten Zustand zurückfallen.',
  ),
  fo.calc(
    'quantenbedarf',
    'Für die Reduktion von einem CO₂-Molekül im Calvin-Zyklus werden 2 NADPH benötigt. Jedes NADPH nimmt 2 Elektronen auf, und jedes Elektron muss im Z-Schema durch zwei Fotosysteme angehoben werden. Pro Fotosystem wird ein Photon absorbiert. Wie viele Photonen sind mindestens nötig, um ein CO₂-Molekül zu fixieren (zusätzlicher ATP-Bedarf bleibt unberücksichtigt)?',
    8,
    'Photonen',
    '2 NADPH · 2 e⁻ · 2 Photonen = 8',
    'Zuerst werden die Elektronen gezählt (4), dann wird jedes Elektron von zwei Photonen angehoben. In der Praxis liegt der Wert höher, weil Verluste auftreten.',
    'Der Quantenbedarf ist eine Grenzgröße, die den Wirkungsgrad der Lichtreaktion begrenzt. Messungen an Pflanzen liefern etwas höhere Werte als der theoretische Mindestbedarf.',
  ),
  fo.curve(
    'dunkel-3pga',
    'Wenn ein Zwischenprodukt in einem Zyklus gebildet und verbraucht wird, ergibt sich seine Menge aus beiden Vorgängen. Ändert sich eine Seite plötzlich, stellt sich nach einer Übergangszeit ein neuer Wert ein.',
    {
      question:
        'Eine belichtete Chlorella-Suspension wird mit CO₂ versorgt, der Gehalt an 3-Phosphoglycerat beträgt 10 Einheiten. Nach 5 Minuten wird das Licht ausgeschaltet, das CO₂-Angebot bleibt gleich. Zeichne den Gehalt an 3-Phosphoglycerat über 10 Minuten.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Zeit in Minuten' },
      yAxis: { min: 0, max: 25, step: 5, label: '3-PGA (relative Einheiten)' },
      target: { type: 'samples', points: samples(pga3, 0, 10, 40) },
      tolerance: { abs: 2.5 },
      xTolerance: 0.04,
      keyXs: [5],
      features: [{ type: 'startsAt', y: 10, tol: 2 }],
      solution: 'Bis Minute 5 konstant bei etwa 10, danach Anstieg auf einen Wert um 20 bis 22.',
      explanation:
        'Ohne Licht fehlen ATP und NADPH für die Reduktion von 3-Phosphoglycerat. CO₂ wird aber noch an Ribulose-1,5-bisphosphat gebunden, solange dieses vorhanden ist; das 3-Phosphoglycerat häuft sich deshalb an.',
    },
  ),
  fo.mc(
    'calvin-logik',
    'Calvin und Benson entzogen belichteten Chlorella-Zellen plötzlich das CO₂. Der Gehalt an Ribulose-1,5-bisphosphat stieg, der an 3-Phosphoglycerat sank. Was folgt daraus?',
    'Ribulose-1,5-bisphosphat ist der CO₂-Akzeptor, 3-Phosphoglycerat das erste Produkt der CO₂-Bindung.',
    [
      'Ribulose-1,5-bisphosphat entsteht aus CO₂, 3-Phosphoglycerat ist ein Endprodukt der Zelle.',
      'Beide Stoffe sind unabhängig von CO₂, sie hängen nur von der Lichtintensität ab.',
      'Ribulose-1,5-bisphosphat wird bei CO₂-Mangel verbraucht, 3-Phosphoglycerat gespeichert.',
    ],
    'Fehlt CO₂, wird der Akzeptor nicht mehr verbraucht und sein Gehalt steigt. Das Produkt der Bindung wird weiter reduziert, aber nicht mehr nachgebildet.',
    'Mit der Umkehrung von Versuchsbedingungen lassen sich in Reaktionsketten Vorläufer und Produkte unterscheiden. Calvin und Benson nutzten diese Logik ergänzend zur Markierung mit ¹⁴C.',
  ),
  fo.cause(
    'faktoren',
    'Welcher Faktor begrenzt die Fotosynthese in der Situation? Ordne jeder Situation die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Die Lichtstärke ist weit unterhalb der Sättigung, CO₂ ist reichlich vorhanden', 'Mehr CO₂ steigert die Rate kaum, mehr Licht schon'],
      ['Das Licht ist stark, die Temperatur liegt bei 5 °C', 'Die enzymatischen Schritte des Calvin-Zyklus begrenzen die Rate'],
      ['An einem heißen Tag schließt die Pflanze ihre Stomata', 'Die CO₂-Zufuhr zu den Chloroplasten sinkt und bremst die Fotosynthese'],
    ],
    ['Die Chlorophyllmoleküle werden bei hoher Lichtstärke sofort in Carotinoide umgewandelt'],
    'Der Faktor im Minimum bestimmt die Rate (Blackman). Bei Schwachlicht fehlt Energie für die Lichtreaktion, bei Kälte bremsen die Enzyme, bei geschlossenen Stomata fehlt Substrat.',
    'Mehrere Umweltfaktoren wirken gleichzeitig, aber nicht gleich stark. Die Steigerung eines Faktors hilft nur, solange er der begrenzende ist.',
  ),
  fo.multi(
    'spektren',
    'Absorptionsspektrum eines Chlorophyll-Extrakts und Wirkungsspektrum der Fotosynthese eines Blattes werden verglichen. Welche Aussagen treffen zu? Wähle alle zutreffenden aus.',
    [
      'Das Wirkungsspektrum misst die Fotosyntheserate bei verschiedenen Wellenlängen.',
      'Die Kurven sind ähnlich, weil Chlorophyll das wichtigste Pigment ist.',
      'Abweichungen entstehen unter anderem, weil Carotinoide Lichtenergie an Chlorophyll weitergeben.',
    ],
    [
      'Beide Kurven sind immer deckungsgleich, weil jedes absorbierte Photon gleich wirksam ist.',
      'Das Wirkungsspektrum wird durch Papierchromatografie der Pigmente erstellt.',
      'Grünes Licht wird vollständig absorbiert und führt deshalb zur höchsten Fotosyntheserate.',
    ],
    'Das Absorptionsspektrum betrifft die Lichtaufnahme eines Stoffes, das Wirkungsspektrum die Reaktion eines Organismus. Beide hängen zusammen, sind aber nicht identisch.',
    'Pigmente, die kein Chlorophyll sind, erweitern den nutzbaren Spektralbereich. Ihre Anregungsenergie wird auf Chlorophyll übertragen.',
  ),
  fo.mc(
    'emerson',
    'Emerson stellte fest, dass die Fotosyntheserate bei Licht über 680 nm stark abfällt, obwohl Chlorophyll noch absorbiert. Wurde zusätzlich kurzwelliges Rotlicht gegeben, war die Rate größer als die Summe der beiden Einzelwirkungen. Was erklärt das?',
    'Zwei Fotosysteme mit unterschiedlichen Absorptionsmaxima arbeiten hintereinander und müssen beide angeregt werden.',
    [
      'Das langwellige Licht schädigt die Enzyme, das kurzwellige Licht repariert sie wieder.',
      'Ein einziges Fotosystem wird durch zwei Wellenlängen doppelt so oft angeregt wie durch eine.',
      'Das langwellige Licht erwärmt die Blätter, wodurch die Stomata dauerhaft geöffnet bleiben.',
    ],
    'Der Abfall der Rate im langwelligen Rot („Rotabfall“) zeigt, dass ein Teil des Systems dort nicht mehr angeregt wird. Die Verstärkung bei zwei Wellenlängen zeigt das Zusammenspiel zweier Teilsysteme.',
    'Diese Beobachtung führte zur Vorstellung von zwei hintereinandergeschalteten Lichtreaktionen. Sie wurde später im Z-Schema der Fotosynthese dargestellt.',
  ),
  fo.sort(
    'calvin-versuch',
    'Ordne die Arbeitsschritte des Calvin-Benson-Versuchs zur Aufklärung der CO₂-Fixierung.',
    [
      'Chlorella-Algen werden in einer flachen Glasapparatur belichtet und mit ¹⁴CO₂ versorgt',
      'Nach kurzer Zeit werden die Zellen in heißem Alkohol abgetötet, der den Stoffwechsel stoppt',
      'Das Gemisch wird zweidimensional papierchromatografisch aufgetrennt',
      'Das Chromatogramm wird auf einen Röntgenfilm gelegt (Autoradiografie)',
      'Markierte Flecken werden identifiziert und nach der Dauer der Markierung geordnet',
    ],
    'Erst wird markiert und gestoppt, dann getrennt und sichtbar gemacht, zuletzt ausgewertet. So lässt sich die Reihenfolge der Zwischenprodukte erkennen.',
    'Der Versuch verbindet Radioisotopenmarkierung, Chromatografie und Autoradiografie. Mit kürzeren Belichtungszeiten wurden immer weniger Stoffe markiert, bis nur noch das erste Produkt übrig blieb.',
  ),
  fo.match(
    'forscher',
    'Ordne die Versuche der jeweiligen Erkenntnis zu. Eine Erkenntnis passt zu keinem Versuch.',
    ['Hill-Reaktion', 'Versuch mit ¹⁸O-markiertem Wasser', 'Calvin-Benson-Versuch', 'Emerson-Effekt'],
    [
      'Isolierte Chloroplasten setzen im Licht mit künstlichem Elektronenakzeptor ohne CO₂ Sauerstoff frei',
      'Der freigesetzte Sauerstoff stammt aus dem Wasser',
      'Aufklärung der Reaktionsfolge bei der CO₂-Bindung',
      'Zusammenwirken zweier Lichtreaktionen verstärkt die Fotosynthese',
    ],
    'Nachweis der Stärkebildung im Blatt mit Iod-Kaliumiodid-Lösung',
    'Die Hill-Reaktion trennt Lichtreaktion und CO₂-Fixierung. Der ¹⁸O-Versuch zeigt die Herkunft des Sauerstoffs, die Calvin-Benson-Versuche liefern die Reaktionsfolge, Emerson die Existenz zweier Lichtreaktionen.',
    'Jeder dieser Versuche beantwortete eine einzelne Teilfrage. Erst zusammen ergeben sie das heutige Bild der Fotosynthese.',
  ),
  fo.classify(
    'ort',
    'Wo im Chloroplasten läuft der Vorgang oder die Struktur ab beziehungsweise sitzt sie? Ordne zu.',
    ['Thylakoidmembran', 'Thylakoidlumen', 'Stroma'],
    [
      ['Fotosystem II', 0],
      ['ATP-Synthase', 0],
      ['Wasserspaltung (Fotolyse)', 1],
      ['Plastocyanin', 1],
      ['Bindung von CO₂ durch RubisCO', 2],
      ['Bildung von Stärkekörnern', 2],
    ],
    'Die Lichtreaktion nutzt Membranproteine, die Elektronentransport und ATP-Bildung koppeln. Wasserspaltung und Plastocyanin gehören zur Innenseite, der Calvin-Zyklus zum Grundraum außerhalb der Thylakoide.',
    'Die Thylakoidmembran trennt zwei Reaktionsräume. Diese Trennung ist die Voraussetzung dafür, dass ein Protonengradient aufgebaut werden kann.',
  ),
  fo.calc(
    'blasenzahl',
    'Eine Wasserpest bildet im Licht Gasblasen. In 5 Minuten werden 30 Blasen gezählt, jede Blase hat in dieser Aufgabe ein Volumen von 0,02 mL. Wie viel mL Gas entstehen je Stunde?',
    7.2,
    'mL/h',
    '30 · 0,02 mL = 0,6 mL in 5 min; 0,6 mL · 12 = 7,2 mL',
    'Zuerst wird das Gesamtvolumen berechnet, dann auf eine Stunde hochgerechnet (12 · 5 Minuten).',
    'Die Blasenzählmethode liefert nur eine Näherung der Fotosyntheserate. Gelöstes Gas und verschiedene Blasengrößen verfälschen das Ergebnis, daher misst man genauer mit einem Gasauffang.',
  ),
  fo.calc(
    'co2-flaechenrate',
    'Ein Blatt mit einer Fläche von 50 cm² nimmt in 2 Stunden insgesamt 12 mg CO₂ auf. Wie groß ist die Aufnahmerate in mg CO₂ je dm² und Stunde? (1 dm² = 100 cm²)',
    12,
    'mg/(dm²·h)',
    '50 cm² = 0,5 dm²; 12 mg : (0,5 dm² · 2 h) = 12',
    'Flächen und Zeiten müssen in die geforderte Einheit umgerechnet werden. Dann wird die Gesamtmenge durch das Produkt aus Fläche und Zeit geteilt.',
    'Die flächenbezogene Rate erlaubt es, Blätter verschiedener Größe und verschiedener Pflanzenarten zu vergleichen. In der Ökophysiologie wird sie als Maß der Assimilationsleistung verwendet.',
  ),
  fo.cloze(
    'chlorophyll-bau',
    'Ergänze die fehlenden Begriffe zum Aufbau des Chlorophylls.',
    'Chlorophyll besitzt einen Porphyrinring mit dem Zentralatom ___. Ein langer lipophiler ___-Rest verankert das Molekül in der Thylakoidmembran.',
    [['Magnesium', 'Mg', 'Mg²⁺', 'Mg2+'], ['Phytol', 'Phytolrest']],
    'Der Porphyrinring ist für die Lichtabsorption zuständig, der lange Kohlenwasserstoffrest sorgt für die Einlagerung in die Membran.',
    'Der Aufbau ähnelt dem Häm im Blut, das Zentralatom unterscheidet sich aber. Fehlt der Pflanze dieses Element, bleichen die Blätter aus.',
  ),
  fo.text(
    'kompensationspunkt',
    'Wie heißt die Lichtstärke, bei der die CO₂-Aufnahme durch Fotosynthese genau so groß ist wie die CO₂-Abgabe durch Atmung? Gib den Fachbegriff ein.',
    ['Lichtkompensationspunkt', 'Kompensationspunkt', 'Lichtkompensation'],
    'Lichtkompensationspunkt',
    'Am Lichtkompensationspunkt ist die Netto-CO₂-Aufnahme null: Aufbau und Abbau gleichen sich aus.',
    'Der Wert liegt bei Schattenpflanzen niedriger als bei Sonnenpflanzen. Unterhalb dieser Lichtstärke kann eine Pflanze auf Dauer nicht wachsen.',
  ),
  fo.mc(
    'schatten',
    'Schattenpflanzen erreichen schon bei geringer Lichtstärke eine positive Netto-Fotosynthese. Was trägt dazu hauptsächlich bei?',
    'Ihre Dunkelatmung ist niedrig, sodass wenig Licht für eine ausgeglichene Bilanz reicht.',
    [
      'Ihre Spaltöffnungen sind im Schatten besonders weit offen und leiten mehr Wasser.',
      'Ihre Chloroplasten nutzen Wärmestrahlung statt Licht als Energiequelle.',
      'Ihre Blätter enthalten keine Atmungsenzyme und verbrauchen daher kein Substrat.',
    ],
    'Der Lichtkompensationspunkt hängt von der Dunkelatmung ab. Je weniger CO₂ durch Atmung frei wird, desto weniger muss durch Fotosynthese ausgeglichen werden.',
    'Schattenblätter sind meist dünner und haben große, lichtsammelnde Strukturen. Bei starker Sonne sind sie gegenüber Sonnenblättern aber im Nachteil, weil ihre Sättigung früh erreicht ist.',
  ),
)

// ═══ lb2 C3-, C4- und CAM-Pflanzen (Grundprinzip) ═════════════════════════════════

const cc = bank('ergB', 'c3c4', 'Wikipedia: C4-Pflanzen', 'https://de.wikipedia.org/wiki/C4-Pflanzen')

const c3Uptake = (c: number): number => (28 * (c - 50)) / (c + 250)
const c4Uptake = (c: number): number => (30 * (c - 3)) / (c + 60)

const C3C4 = gen(
  cc.classify(
    'typ',
    'Welchen Weg der CO₂-Fixierung nutzt die Kulturpflanze überwiegend? Ordne zu.',
    ['C3-Pflanze', 'C4-Pflanze', 'CAM-Pflanze'],
    [
      ['Weizen', 0],
      ['Kartoffel', 0],
      ['Mais', 1],
      ['Zuckerrohr', 1],
      ['Ananas', 2],
      ['Feigenkaktus (Opuntia)', 2],
    ],
    'Weizen und Kartoffel binden CO₂ direkt im Calvin-Zyklus. Mais und Zuckerrohr haben eine räumliche Arbeitsteilung zweier Zelltypen, Ananas und Kakteen eine zeitliche Trennung zwischen Nacht und Tag.',
    'Die meisten Pflanzen sind C3-Pflanzen, C4- und CAM-Wege sind Zusätze, die sich unabhängig voneinander mehrfach entwickelt haben. Sie treten besonders in warmen oder trockenen Lebensräumen auf.',
  ),
  cc.match(
    'enzyme',
    'Ordne jedem Enzym seine Aufgabe zu. Eine Aufgabe passt zu keinem Enzym.',
    ['RubisCO', 'PEP-Carboxylase', 'Pyruvat-Phosphat-Dikinase', 'NADP-Malat-Enzym'],
    [
      'Bindet CO₂ an Ribulose-1,5-bisphosphat',
      'Bindet Hydrogencarbonat an Phosphoenolpyruvat',
      'Bildet unter ATP-Verbrauch aus Pyruvat wieder Phosphoenolpyruvat',
      'Setzt in der Bündelscheidenzelle CO₂ aus Malat frei',
    ],
    'Spaltet Wasser im Fotosystem II',
    'RubisCO ist das Enzym des Calvin-Zyklus, die PEP-Carboxylase fängt in der Mesophyllzelle CO₂ ein. Die Dikinase erneuert den Akzeptor, das Malat-Enzym stellt CO₂ in der Bündelscheide bereit.',
    'Der C4-Weg ist ein Zusatz-Zyklus zum Calvin-Zyklus. Er funktioniert wie eine Pumpe, die CO₂ in einen Raum bringt, in dem RubisCO arbeitet.',
  ),
  cc.sort(
    'c4-weg',
    'Ordne den Weg des CO₂ bei einer C4-Pflanze vom Eintritt bis zum Calvin-Zyklus.',
    [
      'Hydrogencarbonat wird in der Mesophyllzelle von der PEP-Carboxylase an Phosphoenolpyruvat gebunden',
      'Das entstehende Oxalacetat wird zu Malat reduziert',
      'Malat gelangt durch Plasmodesmen in die Bündelscheidenzelle',
      'Malat wird decarboxyliert, das frei werdende CO₂ wird im Calvin-Zyklus fixiert',
      'Pyruvat kehrt in die Mesophyllzelle zurück und wird zu Phosphoenolpyruvat regeneriert',
    ],
    'Die erste Bindung des CO₂ erfolgt an einem C₃-Akzeptor, das Produkt wird transportiert und gibt das CO₂ in einem zweiten Zelltyp frei. Der Akzeptor wird anschließend erneuert.',
    'Der Zyklus schafft in der Bündelscheide eine CO₂-Konzentration, die ein Vielfaches der Außenluft betragen kann. Dadurch arbeitet RubisCO fast ohne Verluste durch Photorespiration.',
  ),
  cc.calc(
    'atp-bedarf',
    'Im Calvin-Zyklus werden je fixiertem CO₂ 3 ATP verbraucht. Der C4-Weg benötigt zusätzlich 2 ATP je CO₂ für die Regeneration von Phosphoenolpyruvat. Wie viele ATP braucht eine C4-Pflanze für die Bildung eines Glucosemoleküls aus 6 CO₂?',
    30,
    'ATP',
    '(3 + 2) ATP · 6 = 30',
    'Je CO₂ ergeben sich 5 ATP, bei 6 CO₂ also 30.',
    'Die zusätzliche Energie ist der Preis für den CO₂-Anreicherungsmechanismus. Er lohnt sich nur, wenn dadurch Verluste durch Photorespiration entfallen.',
  ),
  cc.calc(
    'atp-zusatz',
    'Im Calvin-Zyklus werden je fixiertem CO₂ 3 ATP verbraucht, bei C4-Pflanzen kommen 2 ATP hinzu. Wie viel ATP mehr braucht eine C4-Pflanze im Vergleich zu einer C3-Pflanze für den Aufbau von zwei Glucosemolekülen (12 CO₂)?',
    24,
    'ATP',
    '12 CO₂ · 2 ATP = 24',
    'Der Unterschied je CO₂ beträgt 2 ATP, bei 12 CO₂ also 24.',
    'Der Mehraufwand entspricht der Regeneration des Phosphoenolpyruvats im Mesophyll. Er wird durch Lichtreaktion bereitgestellt und ist unabhängig vom Calvin-Zyklus.',
  ),
  cc.mc(
    'kompensation',
    'Der CO₂-Kompensationspunkt von C4-Pflanzen liegt weit unter dem von C3-Pflanzen. Wie erklärt man das?',
    'Die PEP-Carboxylase bindet auch wenig CO₂, und in der Bündelscheide bleibt die Photorespiration gering.',
    [
      'C4-Pflanzen atmen im Licht nicht, weil ihre Mitochondrien dort keine Atmungskette besitzen.',
      'C4-Pflanzen binden CO₂ im Dunkeln, daher ist die Aufnahme am Tag grundsätzlich unnötig.',
      'C4-Pflanzen bilden ihr CO₂ selbst aus Wasser und sind nicht auf die Außenluft angewiesen.',
    ],
    'Der Kompensationspunkt entsteht dort, wo Fotosynthese und Atmung inklusive Photorespiration sich ausgleichen. Wird die Photorespiration unterdrückt und das CO₂ besonders effizient gebunden, sinkt er.',
    'Bei C3-Pflanzen liegt der Wert bei einigen zehn ppm CO₂, bei C4-Pflanzen nahe null. Das erlaubt C4-Pflanzen, die Stomata bei Trockenheit weiter zu schließen.',
  ),
  cc.curve(
    'co2-c3~c3',
    'Die Netto-CO₂-Aufnahme eines Blattes ergibt sich aus Fotosynthese minus Atmung (einschließlich Photorespiration). Bei sehr geringer CO₂-Konzentration überwiegt der Verlust, bei hoher Konzentration erreicht die Aufnahme eine Sättigung.',
    {
      question:
        'Zeichne die Netto-CO₂-Aufnahme eines Weizenblattes (C3-Pflanze) bei starkem Licht in Abhängigkeit von der CO₂-Konzentration der Luft. In dieser Aufgabe liegt der CO₂-Kompensationspunkt bei 50 ppm.',
      xAxis: { min: 0, max: 1000, step: 100, label: 'CO₂-Konzentration in ppm' },
      yAxis: { min: -6, max: 24, step: 6, label: 'CO₂-Aufnahme in µmol/(m²·s)' },
      target: { type: 'samples', points: samples(c3Uptake, 0, 1000, 40) },
      tolerance: { abs: 3 },
      xTolerance: 0.04,
      keyXs: [50],
      features: [{ type: 'passesThrough', x: 50, y: 0, tolX: 40, tolY: 3 }],
      solution: 'Kurve beginnt unter null, schneidet die Achse bei 50 ppm und steigt abflachend auf etwa 20 an.',
      explanation: 'Am Kompensationspunkt ist die Netto-Aufnahme null. Danach nimmt die Rate zu, bis andere Faktoren sie begrenzen.',
    },
  ),
  cc.curve(
    'co2-c4~c4',
    'Die Netto-CO₂-Aufnahme eines Blattes ergibt sich aus Fotosynthese minus Atmung. Bei C4-Pflanzen ist der Ausgangspunkt der Kurve ein anderer als bei C3-Pflanzen.',
    {
      question:
        'Zeichne die Netto-CO₂-Aufnahme eines Maisblattes (C4-Pflanze) bei starkem Licht in Abhängigkeit von der CO₂-Konzentration der Luft. In dieser Aufgabe liegt der Kompensationspunkt bei etwa 3 ppm, bei 100 ppm ist die Aufnahme schon deutlich über 15 µmol/(m²·s).',
      xAxis: { min: 0, max: 1000, step: 100, label: 'CO₂-Konzentration in ppm' },
      yAxis: { min: -6, max: 30, step: 6, label: 'CO₂-Aufnahme in µmol/(m²·s)' },
      target: { type: 'samples', points: samples(c4Uptake, 0, 1000, 40) },
      tolerance: { abs: 3 },
      xTolerance: 0.04,
      keyXs: [100],
      features: [{ type: 'passesThrough', x: 3, y: 0, tolX: 30, tolY: 3 }],
      solution: 'Kurve beginnt knapp unter null, steigt sehr steil an und sättigt bei etwa 27 bis 30.',
      explanation: 'Die PEP-Carboxylase bindet auch bei geringen CO₂-Konzentrationen. Die Rate ist deshalb schon bei niedrigen Werten nahe der Sättigung.',
    },
  ),
  cc.cause(
    'bedingung',
    'Wie wirkt sich die Bedingung auf die Fotosynthese aus? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Hitze und Trockenheit: Eine C3-Pflanze verengt ihre Stomata', 'Der O₂-Anteil im Blatt steigt relativ zum CO₂, die Photorespiration nimmt zu'],
      ['Eine C4-Pflanze verengt bei Trockenheit ihre Stomata', 'Die hohe CO₂-Affinität der PEP-Carboxylase hält die Fotosynthese noch aufrecht'],
      ['Ein Kaktus hält tagsüber die Stomata geschlossen', 'Das CO₂ stammt aus dem nachts gebildeten Malat'],
    ],
    ['Die PEP-Carboxylase bindet bevorzugt O₂ und verbraucht dadurch ATP'],
    'Enge Stomata lassen wenig CO₂ ein und halten den entstehenden O₂ im Blatt. Die PEP-Carboxylase kann trotz niedriger Konzentration binden, CAM-Pflanzen speichern CO₂ als Säure.',
    'Alle drei Wege sind Antworten auf dasselbe Problem: CO₂ aufnehmen, ohne zu viel Wasser zu verlieren. Sie lösen es auf verschiedene Weise.',
  ),
  cc.multi(
    'c4-merkmale',
    'Welche Aussagen zu C4-Pflanzen treffen zu? Wähle alle zutreffenden aus.',
    [
      'Die CO₂-Anreicherung und der Calvin-Zyklus laufen in verschiedenen Zelltypen ab.',
      'Der Calvin-Zyklus läuft in den Bündelscheidenzellen.',
      'Je fixiertem CO₂ ist der ATP-Bedarf höher als bei C3-Pflanzen.',
    ],
    [
      'Die Mesophyllzellen enthalten keine Chloroplasten.',
      'Das CO₂ wird in den Mesophyllzellen zuerst an Ribulose-1,5-bisphosphat gebunden.',
      'Die Stomata bleiben nachts offen und sind tagsüber geschlossen.',
    ],
    'C4-Pflanzen besitzen zwei Chloroplastentypen in zwei Zellarten. Ihre Stomata sind tagsüber geöffnet, aber enger als bei C3-Pflanzen nötig.',
    'Die Blattanatomie ist ein wesentliches Merkmal dieses Typs. Man erkennt die Arbeitsteilung bereits im Querschnitt an der Anordnung der Zellen.',
  ),
  cc.text(
    'kranz',
    'Wie nennt man die typische Blattanatomie der C4-Pflanzen, bei der Bündelscheidenzellen ringförmig um die Leitbündel liegen? Gib den Fachbegriff ein.',
    ['Kranzanatomie', 'Kranz-Anatomie', 'Kranztyp'],
    'Kranzanatomie',
    'Die Bündelscheidenzellen bilden einen Kranz um das Leitbündel, umgeben von Mesophyllzellen. Der Name leitet sich von dieser Form ab.',
    'Die Anordnung verkürzt die Wege zwischen den beiden Zelltypen. Sie ist eine wichtige Voraussetzung für den schnellen Stofftransport.',
  ),
  cc.mc(
    'name',
    'Woher hat die C4-Pflanze ihren Namen?',
    'Das erste nachweisbare Produkt der CO₂-Bindung ist eine Verbindung mit vier C-Atomen.',
    [
      'Die Pflanzen besitzen in ihren Blattzellen vier verschiedene Fotosysteme nebeneinander.',
      'Der Calvin-Zyklus dieser Pflanzen läuft in vier räumlich getrennten Phasen ab.',
      'Pro Glucose binden diese Pflanzen viermal mehr CO₂ als C3-Pflanzen es tun.',
    ],
    'Der Name bezieht sich auf das erste Produkt, das nach der CO₂-Bindung gefunden wird. Bei C3-Pflanzen ist dies ein Molekül mit drei Kohlenstoffatomen.',
    'Die Bezeichnung geht auf Markierungsversuche mit ¹⁴CO₂ zurück. Sie sagt nur etwas über das Primärprodukt, nicht über die Zahl der Zyklen.',
  ),
  cc.cloze(
    'cam-grund',
    'Ergänze die fehlenden Begriffe.',
    'CAM-Pflanzen öffnen ihre Stomata ___ und speichern das CO₂ als ___ in der Vakuole.',
    [['nachts', 'in der Nacht'], ['Malat', 'Äpfelsäure', 'Apfelsäure']],
    'Die nächtliche Aufnahme spart Wasser, weil es dann kühler ist. Am Tag wird die gespeicherte Säure zur Freisetzung von CO₂ genutzt.',
    'Der Name CAM steht für „Crassulacean Acid Metabolism“. Er geht auf die Dickblattgewächse zurück, bei denen der Stoffwechsel zuerst beschrieben wurde.',
  ),
  cc.calc(
    'wasser',
    'Für die Bildung von 1 g Trockenmasse benötigt eine C3-Pflanze in dieser Aufgabe 600 g Wasser, eine C4-Pflanze 300 g Wasser (gerundet). Wie viele Liter Wasser spart ein Maisbestand, der 400 g Trockenmasse bildet, gegenüber einer C3-Pflanze?',
    120,
    'L',
    '(600 g − 300 g) · 400 = 120 000 g = 120 L',
    'Die Differenz je Gramm Trockenmasse wird mit der gebildeten Trockenmasse multipliziert. 1 L Wasser hat die Masse 1 000 g.',
    'Der Wasserbedarf je Gramm Trockenmasse (Transpirationskoeffizient) ist ein Maß für die Wassernutzungseffizienz. CAM-Pflanzen erreichen die niedrigsten Werte.',
  ),
  cc.mc(
    'aufwand',
    'C4-Pflanzen brauchen je CO₂ mehr ATP als C3-Pflanzen. Warum sind sie in heißen, sonnigen Gebieten trotzdem im Vorteil?',
    'Die Verluste durch Photorespiration entfallen weitgehend, und die Stomata können enger gestellt werden.',
    [
      'Sie benötigen keinerlei Licht, weil die PEP-Carboxylase ohne Licht arbeitet.',
      'Ihre Lichtreaktion bildet bei Hitze mehr ATP, weil die Thylakoidmembran durchlässiger wird.',
      'Sie nehmen zusätzlich organische Stoffe aus dem Boden auf und sparen dadurch Fotosynthese.',
    ],
    'Bei Wärme und Lichtüberschuss ist ATP leicht verfügbar. Der begrenzende Faktor ist dagegen die CO₂-Versorgung, die durch die CO₂-Pumpe verbessert wird.',
    'Der Vorteil hängt von den Umweltbedingungen ab. Ist Energie knapp, wie bei Kälte oder Schwachlicht, lohnt sich der Mehraufwand nicht.',
  ),
  cc.classify(
    'zellort',
    'In welcher Zelle der C4-Pflanze läuft der Vorgang ab? Ordne zu.',
    ['Mesophyllzelle', 'Bündelscheidenzelle'],
    [
      ['Bindung von Hydrogencarbonat durch PEP-Carboxylase', 0],
      ['Bildung von Oxalacetat', 0],
      ['Regeneration von Phosphoenolpyruvat', 0],
      ['Decarboxylierung von Malat', 1],
      ['CO₂-Fixierung durch RubisCO', 1],
      ['Bildung von Stärke', 1],
    ],
    'Die Mesophyllzellen liegen außen und sind mit der Luft in Kontakt. Die Bündelscheidenzellen liegen innen und beherbergen den Calvin-Zyklus.',
    'Die Zellen sind durch zahlreiche Plasmodesmen verbunden, über die die Zwischenprodukte wandern. Sie sind der Grund für die schnelle Arbeitsteilung.',
  ),
  cc.mc(
    'klima',
    'In kühlen, feuchten Klimazonen sind C4-Pflanzen den C3-Pflanzen meist nicht überlegen. Welche Erklärung trifft zu?',
    'Bei niedriger Temperatur ist die Photorespiration gering, der ATP-Mehraufwand der C4-Pflanzen lohnt sich nicht.',
    [
      'Bei Kälte arbeitet die PEP-Carboxylase nicht, weil die gelöste Kohlensäure in den Zellen gefriert.',
      'In feuchten Gebieten fehlt CO₂ in der Luft, sodass keine Pflanze mehr Fotosynthese betreibt.',
      'Bei Kälte spalten C4-Pflanzen mehr Wasser und werden dadurch durch die Verdunstung zu stark gekühlt.',
    ],
    'Die Photorespiration nimmt mit steigender Temperatur zu. Ohne diesen Verlust bietet die CO₂-Pumpe keinen Vorteil mehr.',
    'Die Verbreitung von C4-Pflanzen folgt dem Temperaturgradienten. Sie sind in den Tropen und Subtropen häufig, in kühlen Zonen dagegen selten.',
  ),
)

// ═══ lb2 Zellatmung vertieft (Glykolyse, Citratzyklus, Bilanz) ═══════════════════

const at = bank('ergB', 'atmung', 'Wikipedia: Zellatmung', 'https://de.wikipedia.org/wiki/Zellatmung')

const ATMUNG = gen(
  at.sort(
    'glykolyse-schritte',
    'Ordne fünf wichtige Schritte der Glykolyse.',
    [
      'Glucose wird unter ATP-Verbrauch zu Glucose-6-phosphat phosphoryliert',
      'Fructose-6-phosphat wird unter ATP-Verbrauch zu Fructose-1,6-bisphosphat phosphoryliert',
      'Fructose-1,6-bisphosphat wird in zwei Triosephosphate gespalten',
      'Glycerinaldehyd-3-phosphat wird oxidiert, dabei entsteht NADH',
      'Phosphoenolpyruvat gibt sein Phosphat an ADP ab, Pyruvat entsteht',
    ],
    'Die Investitionsphase hebt die Zwischenprodukte auf ein reaktives Niveau. Danach folgen Spaltung, Oxidation und die Rückgewinnung von ATP.',
    'Die Glykolyse besteht aus zehn Enzymreaktionen im Cytoplasma. Sie ist der älteste Weg des Zuckerabbaus und läuft in nahezu allen Lebewesen ähnlich ab.',
  ),
  at.calc(
    'glykolyse-atp',
    'In der Glykolyse werden je Glucosemolekül 2 ATP investiert und 4 ATP durch Substratkettenphosphorylierung gebildet. Wie viel ATP gewinnt eine Zelle netto aus 3 Glucosemolekülen in der Glykolyse?',
    6,
    'ATP',
    '(4 − 2) ATP · 3 = 6',
    'Je Glucose bleibt ein Nettogewinn nach Abzug der Investition. Dieser wird mit der Zahl der Moleküle multipliziert.',
    'Die Nettobilanz der Glykolyse ist bescheiden. Der größere Gewinn ergibt sich erst aus der weiteren Oxidation des Pyruvats und der Reduktionsäquivalente.',
  ),
  at.calc(
    'nadh-gesamt',
    'Je Glucose entstehen in der Glykolyse 2 NADH, in der oxidativen Decarboxylierung insgesamt 2 NADH und im Citratzyklus insgesamt 6 NADH. Wie viele NADH entstehen insgesamt beim vollständigen Abbau einer Glucose?',
    10,
    'NADH',
    '2 + 2 + 6 = 10',
    'Die Beiträge der drei Abschnitte werden addiert. Hinzu kommen 2 FADH₂ aus dem Citratzyklus, die hier nicht mitgezählt werden.',
    'Die Reduktionsäquivalente tragen den Hauptteil der Energie der Glucose. Sie werden in der Atmungskette zur ATP-Bildung genutzt.',
  ),
  at.calc(
    'atp-schulbuch',
    'Bilanz einer Glucose mit den Schulbuchwerten (in dieser Aufgabe gegeben): 4 ATP durch Substratkettenphosphorylierung (netto 2 aus Glykolyse, 2 aus dem Citratzyklus), 10 NADH zu je 3 ATP und 2 FADH₂ zu je 2 ATP. Wie viel ATP ergibt sich insgesamt? (Neuere Quellen nennen etwa 30 bis 32 ATP, Schulbuchwerte liegen bei 36 bis 38.)',
    38,
    'ATP',
    '4 + 10 · 3 + 2 · 2 = 38',
    'Substratkettenphosphorylierung, NADH-Beitrag und FADH₂-Beitrag werden addiert. Mit den neueren Werten (2,5 und 1,5 ATP je Überträger) ergeben sich 32 ATP.',
    'Die Zahl der ATP je Überträger hängt vom Verhältnis der gepumpten Protonen zu den Protonen ab, die die ATP-Synthase je ATP benötigt. Zudem kostet der Transport mancher Stoffe Energie, sodass die Angabe nur ein Näherungswert ist.',
  ),
  at.cloze(
    'pdh',
    'Ergänze die fehlenden Begriffe.',
    'Bei der oxidativen Decarboxylierung von Pyruvat in der Mitochondrienmatrix entstehen Acetyl-CoA, ___ und ___.',
    [['CO₂', 'CO2', 'Kohlenstoffdioxid', 'Kohlendioxid'], ['NADH', 'NADH + H⁺', 'NADH+H+']],
    'Pyruvat verliert eine Carboxylgruppe als CO₂, der Rest wird oxidiert und auf Coenzym A übertragen. Das Coenzym NAD⁺ nimmt die Elektronen auf.',
    'Dieser Schritt verbindet die Glykolyse mit dem Citratzyklus. Er ist unter normalen Bedingungen nicht umkehrbar, sodass Tiere aus Fett keine Glucose herstellen können.',
  ),
  at.classify(
    'ort',
    'Wo in der Zelle läuft der Abschnitt der Zellatmung ab? Ordne zu.',
    ['Cytoplasma', 'Mitochondrienmatrix', 'Innere Mitochondrienmembran'],
    [
      ['Glykolyse', 0],
      ['Oxidative Decarboxylierung von Pyruvat', 1],
      ['Citratzyklus', 1],
      ['Elektronentransportkette', 2],
      ['ATP-Synthase', 2],
    ],
    'Die Glykolyse läuft im löslichen Cytoplasma ab. Pyruvat gelangt dann in die Matrix, wo Decarboxylierung und Zyklus stattfinden. Die Membranproteine liegen in der Faltung der inneren Membran.',
    'Die Zellatmung ist auf drei Räume verteilt. Die Aufteilung erlaubt es, in der Matrix und im Raum zwischen den Membranen verschiedene Konzentrationen aufzubauen.',
  ),
  at.match(
    'citrat-stoffe',
    'Ordne die Zwischenprodukte ihrer Beschreibung zu. Eine Beschreibung passt zu keinem Stoff.',
    ['Citrat', 'Oxalacetat', 'α-Ketoglutarat', 'Succinat'],
    [
      'C₆-Verbindung aus Acetyl-CoA und Oxalacetat',
      'C₄-Akzeptor, der den Zyklus schließt',
      'C₅-Verbindung nach der ersten Decarboxylierung',
      'C₄-Verbindung, die FAD-abhängig zu Fumarat dehydriert wird',
    ],
    'C₃-Endprodukt der Glykolyse',
    'Das Citrat entsteht aus einer C₂- und einer C₄-Einheit. Jede Decarboxylierung verkürzt die Kette um ein C-Atom, bis wieder die C₄-Verbindung vorliegt.',
    'Die Zahl der Kohlenstoffatome ist ein verlässlicher Anhaltspunkt, um den Zyklus zu verstehen. Pro Umlauf werden zwei Kohlenstoffatome als CO₂ abgegeben.',
  ),
  at.sort(
    'citratzyklus',
    'Ordne die Schritte des Citratzyklus ab dem Eintritt von Acetyl-CoA.',
    [
      'Acetyl-CoA und Oxalacetat bilden Citrat',
      'Isocitrat wird zu α-Ketoglutarat decarboxyliert',
      'α-Ketoglutarat wird zu Succinyl-CoA decarboxyliert',
      'Succinat wird zu Fumarat dehydriert, FADH₂ entsteht',
      'Malat wird zu Oxalacetat dehydriert',
    ],
    'Auf die Einschleusung der C₂-Einheit folgen zwei Decarboxylierungen. Danach wird die C₄-Verbindung schrittweise oxidiert und zum Ausgangsstoff zurückgebildet.',
    'Der Zyklus ist ein Kreislauf, bei dem der Akzeptor am Ende wieder entsteht. Deshalb genügen kleine Mengen Oxalacetat für den kontinuierlichen Abbau.',
  ),
  at.calc(
    'co2-bilanz',
    'Wie viele CO₂-Moleküle entstehen beim Abbau einer Glucose ab dem Pyruvat (2 Pyruvat durch oxidative Decarboxylierung zu Acetyl-CoA und anschließender Abbau im Citratzyklus; je Acetyl-CoA werden im Zyklus 2 CO₂ frei)?',
    6,
    'CO₂',
    '2 · 1 + 2 · 2 = 6',
    'Zwei Pyruvat geben je ein CO₂ bei der Decarboxylierung ab, zwei Acetyl-CoA je zwei CO₂ im Zyklus.',
    'Alle sechs Kohlenstoffatome der Glucose verlassen die Zelle als CO₂. Die Glykolyse selbst setzt kein CO₂ frei.',
  ),
  at.cause(
    'stoerung',
    'Welche Folge hat die Veränderung für die Zelle? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Mangel an Vitamin B₁ (Thiamin), dem Cofaktor der Pyruvat-Dehydrogenase', 'Pyruvat wird schlechter in Acetyl-CoA umgewandelt und staut sich zurück'],
      ['Die Zelle hat hohe Konzentrationen an ATP und NADH', 'Der Citratzyklus wird gebremst und Acetyl-CoA wird für die Fettsäuresynthese genutzt'],
      ['Ein Muskel arbeitet kurzzeitig ohne ausreichend Sauerstoff', 'Pyruvat wird zu Lactat reduziert, damit NAD⁺ für die Glykolyse nachgeliefert wird'],
    ],
    ['Die Glykolyse läuft bei Energiemangel in den Mitochondrien statt im Cytoplasma'],
    'Cofaktoren sind für Enzyme unverzichtbar, und eine hohe Energieladung bremst Abbauwege. Ohne Sauerstoff stockt die Atmungskette, und die Zelle behilft sich mit einer Gärung.',
    'Die Aktivität der Wege folgt den Bedürfnissen der Zelle. Eingriffe in einen Teil wirken sich auf Vorläufer und Folgeprodukte aus.',
  ),
  at.multi(
    'aussagen',
    'Welche Aussagen zur Zellatmung sind richtig? Wähle alle zutreffenden aus.',
    [
      'Die Glykolyse benötigt keinen Sauerstoff.',
      'Im Citratzyklus wird kein O₂ verbraucht, aber CO₂ freigesetzt.',
      'Der größte Teil des ATP entsteht durch oxidative Phosphorylierung.',
    ],
    [
      'Die Glykolyse findet in der Mitochondrienmatrix statt.',
      'Das CO₂ der Zellatmung entsteht aus dem Sauerstoff der Atmung.',
      'Im Citratzyklus entsteht der Hauptteil des ATP durch Substratkettenphosphorylierung.',
    ],
    'Der Sauerstoff wird am Ende der Atmungskette verbraucht und ist dort in Wasser eingebaut. Das CO₂ stammt aus dem Kohlenstoffgerüst der Glucose.',
    'Die Zellatmung ist ein Verbund aus Abschnitten, deren Funktionen sich auf drei Räume und zwei Phosphorylierungsarten verteilen. Wichtig ist, sie sauber zu trennen.',
  ),
  at.text(
    'sub-phosph',
    'Wie nennt man die ATP-Bildung, bei der eine Phosphatgruppe direkt von einem energiereichen Zwischenprodukt auf ADP übertragen wird? Gib den Fachbegriff ein.',
    ['Substratkettenphosphorylierung', 'Substratphosphorylierung', 'Substratstufenphosphorylierung'],
    'Substratkettenphosphorylierung',
    'Das Phosphat stammt aus dem Substrat selbst, etwa aus Phosphoenolpyruvat. Ein Protonengradient ist für diesen Vorgang nicht nötig.',
    'Diese Art der ATP-Bildung spielt in Glykolyse, Citratzyklus und Gärung eine Rolle. Sie liefert deutlich weniger ATP als die Bildung über die ATP-Synthase.',
  ),
  at.mc(
    'investition',
    'Die Glykolyse verbraucht zunächst 2 ATP, obwohl sie ATP gewinnen soll. Was ist der Sinn dieser Vorleistung?',
    'Die phosphorylierten Zwischenprodukte sind reaktionsfähiger und können die Zelle nicht verlassen.',
    [
      'Die Phosphatgruppen bilden später den Hauptteil der Wasserbildung in der Atmungskette.',
      'Die Phosphatgruppen schützen die Glucose vor Oxidation durch den Sauerstoff.',
      'Die Vorleistung entlädt das ATP, weil eine hohe ATP-Konzentration die Glykolyse blockiert.',
    ],
    'Die Phosphorylierung macht den Zucker geladen und reaktionsbereit. Später werden die Phosphatgruppen für die ATP-Bildung wieder gewonnen.',
    'Das Prinzip „Investieren, um mehr zu gewinnen“ ist in der Biochemie weit verbreitet. Auch Gärungen nutzen den Weg der Glykolyse mit seiner Investitionsphase.',
  ),
  at.classify(
    'einspeisung',
    'An welcher Stelle gelangen die Nährstoffbausteine in den Abbau? Ordne zu.',
    ['Glykolyse', 'Acetyl-CoA', 'Zwischenprodukt des Citratzyklus'],
    [
      ['Glucose', 0],
      ['Fructose', 0],
      ['Fettsäuren nach der β-Oxidation', 1],
      ['Die Aminosäure Leucin', 1],
      ['Glutamat (nach Desaminierung)', 2],
      ['Aspartat (nach Desaminierung)', 2],
    ],
    'Zucker werden im Cytoplasma in den Abbau eingespeist, Fette und manche Aminosäuren liefern aktivierte C₂-Einheiten. Andere Aminosäuren gelangen als Zwischenprodukte des Zyklus hinein.',
    'Alle Nährstoffgruppen münden in dieselben Abbauwege. Dadurch genügt der Zelle eine einzige Hauptstraße für die Energiegewinnung.',
  ),
  at.mc(
    'coenzym-a',
    'Welche Aufgabe hat das Coenzym A im Stoffwechsel?',
    'Es überträgt Acylreste, zum Beispiel Acetylreste, und aktiviert sie für Folgereaktionen.',
    [
      'Es überträgt Elektronen in der Atmungskette von Komplex I auf Komplex III.',
      'Es bindet CO₂ im Calvin-Zyklus an einen Akzeptor mit fünf Kohlenstoffatomen.',
      'Es überträgt Phosphatgruppen von ATP auf Glucose in der Glykolyse.',
    ],
    'Der Acetylrest ist über eine energiereiche Bindung an Coenzym A gekoppelt. Dadurch kann er leicht auf andere Moleküle übertragen werden.',
    'Coenzym A ist in Abbau- und Aufbauwegen gleichermaßen beteiligt. Es verbindet zum Beispiel den Abbau der Fettsäuren mit dem Citratzyklus.',
  ),
)

// ═══ lb2 Chemosynthese ═══════════════════════════════════════════════════════════

const ch = bank('ergB', 'chemo', 'Wikipedia: Chemosynthese', 'https://de.wikipedia.org/wiki/Chemosynthese')

const CHEMOSYNTHESE = gen(
  ch.classify(
    'bakterien',
    'Welchen anorganischen Stoff oxidieren die Bakterien zur Energiegewinnung? Ordne zu.',
    ['Ammonium (NH₄⁺)', 'Nitrit (NO₂⁻)', 'Schwefelwasserstoff (H₂S)', 'Eisen(II)-Ionen (Fe²⁺)'],
    [
      ['Nitrosomonas', 0],
      ['Nitrosococcus', 0],
      ['Nitrobacter', 1],
      ['Nitrospira', 1],
      ['Beggiatoa', 2],
      ['Thiobacillus', 2],
      ['Gallionella', 3],
      ['Acidithiobacillus ferrooxidans', 3],
    ],
    'Die Namen verraten oft den Stoff: Nitrosomonas und Nitrobacter gehören zu den Nitrifikanten, Beggiatoa und Thiobacillus zu den Schwefelbakterien, Gallionella gehört zu den Eisenbakterien.',
    'Chemoautotrophe Bakterien sind auf einzelne Substrate spezialisiert. Ihre Verteilung in der Natur richtet sich deshalb nach dem Angebot dieser Stoffe.',
  ),
  ch.match(
    'gleichungen',
    'Ordne jedem Bakterium die passende Reaktionsgleichung zu. Eine Gleichung passt zu keinem Bakterium.',
    ['Nitrosomonas', 'Nitrobacter', 'Schwefelbakterien (erste Stufe)', 'Knallgasbakterien'],
    [
      'NH₄⁺ + 1,5 O₂ → NO₂⁻ + 2 H⁺ + H₂O',
      'NO₂⁻ + 0,5 O₂ → NO₃⁻',
      'H₂S + 0,5 O₂ → S + H₂O',
      '2 H₂ + O₂ → 2 H₂O',
    ],
    '6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O',
    'Bei der Nitrifikation werden stickstoffhaltige Ionen oxidiert, bei Schwefelbakterien Sulfid, bei Knallgasbakterien Wasserstoff. Sauerstoff dient als Elektronenakzeptor.',
    'In allen Fällen wird ein reduzierter anorganischer Stoff oxidiert. Die dabei freigesetzte Energie treibt die ATP-Bildung an.',
  ),
  ch.calc(
    'o2-nitrit',
    'Nitrobacter oxidiert Nitrit nach der Gleichung NO₂⁻ + 0,5 O₂ → NO₃⁻. Wie viel mmol O₂ werden benötigt, um 8 mmol Nitrit umzusetzen?',
    4,
    'mmol',
    '8 mmol · 0,5 = 4 mmol',
    'Laut Gleichung wird je Nitrit-Ion ein halbes Sauerstoffmolekül verbraucht.',
    'Die Stöchiometrie lässt sich aus der Gleichung direkt ablesen. Sie zeigt zugleich, dass die Nitrifikation an Sauerstoff gebunden ist.',
  ),
  ch.calc(
    'energie-nitrifikation',
    'Bei der Oxidation von 1 mol Ammonium zu Nitrit werden in dieser Aufgabe 275 kJ frei, bei der Oxidation von 1 mol Nitrit zu Nitrat 75 kJ. Wie viel Energie wird frei, wenn 2 mol Ammonium vollständig zu Nitrat oxidiert werden?',
    700,
    'kJ',
    '2 · (275 + 75) kJ = 700 kJ',
    'Die Energien beider Teilschritte werden für ein Mol addiert und mit der Stoffmenge multipliziert.',
    'Die Nitrifikation setzt je Mol nur wenig Energie frei. Die Bakterien müssen daher große Stoffmengen umsetzen, um zu wachsen.',
  ),
  ch.calc(
    'elektronen-ammonium',
    'Stickstoff hat in Ammonium (NH₄⁺) die Oxidationszahl −3 und in Nitrat (NO₃⁻) die Oxidationszahl +5. Wie viele Elektronen werden bei der vollständigen Oxidation eines Ammonium-Ions zu Nitrat abgegeben?',
    8,
    'Elektronen',
    '+5 − (−3) = 8',
    'Die Änderung der Oxidationszahl entspricht der Zahl der abgegebenen Elektronen.',
    'Die Elektronen werden über eine Transportkette auf Sauerstoff übertragen. Dabei baut sich ein Protonengradient auf, der die ATP-Synthese antreibt.',
  ),
  ch.sort(
    'stickstoffweg',
    'Ordne den Weg des Stickstoffs von abgestorbenem Eiweiß bis zum Pflanzenprotein.',
    [
      'Zersetzer bauen Proteine ab und setzen Ammonium frei',
      'Nitrosomonas oxidiert Ammonium zu Nitrit',
      'Nitrobacter oxidiert Nitrit zu Nitrat',
      'Pflanzenwurzeln nehmen Nitrat auf',
      'In der Pflanze wird Nitrat zu Aminosäuren verarbeitet',
    ],
    'Die Nitrifikation läuft in zwei Stufen und liefert Nitrat, das von Pflanzen bevorzugt aufgenommen wird. Dann baut die Pflanze den Stickstoff in Aminosäuren ein.',
    'Die Nitrifikation ist ein wichtiger Teil des Stickstoffkreislaufs. Ohne die Bakterien würde Ammonium im Boden bleiben, das vergleichsweise schlecht pflanzenverfügbar ist.',
  ),
  ch.cause(
    'lebensraum',
    'Wie wirkt sich der Lebensraum auf die chemoautotrophen Bakterien aus? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Stark durchlüfteter Gartenboden mit Ammoniumdünger', 'Nitrifikanten oxidieren Ammonium rasch zu Nitrat'],
      ['Staunasser Boden ohne Sauerstoff', 'Die Nitrifikation kommt zum Erliegen, weil das Oxidationsmittel fehlt'],
      ['Tiefsee-Schlot mit Sulfid im Wasser', 'Schwefelbakterien gewinnen aus der Sulfid-Oxidation Energie und bilden organische Stoffe'],
    ],
    ['Die Bakterien nutzen Sonnenlicht, das durch den Schlot nach unten dringt'],
    'Nitrifikanten sind aerob und brauchen Sauerstoff. Ihre Verbreitung hängt vom Vorkommen von Ammonium, Sauerstoff und vom Wassergehalt des Bodens ab.',
    'Die Bakterien leben im Boden zwischen den Wurzeln und den Bodenteilchen. Bodenverdichtung und Staunässe schädigen daher nicht nur die Wurzeln, sondern auch die bakterielle Stickstoffversorgung der Pflanzen.',
  ),
  ch.multi(
    'merkmale',
    'Welche Merkmale haben chemoautotrophe Bakterien? Wähle alle zutreffenden aus.',
    [
      'Sie gewinnen Energie aus der Oxidation anorganischer Stoffe.',
      'Sie bauen organische Stoffe aus CO₂ auf.',
      'Viele fixieren CO₂ über den Calvin-Zyklus.',
    ],
    [
      'Sie nutzen Licht als Energiequelle.',
      'Sie beziehen ihren Kohlenstoff aus organischen Verbindungen der Umgebung.',
      'Sie setzen bei der Assimilation Sauerstoff aus Wasser frei.',
    ],
    'Chemoautotrophe sind Organismen, die weder Licht noch organische Stoffe benötigen. Ihre Assimilation ähnelt der von Pflanzen, die Energiequelle ist jedoch eine andere.',
    'Der Calvin-Zyklus ist ein weit verbreiteter Weg, aber nicht der einzige. Einige Bakterien nutzen alternative Wege zur CO₂-Fixierung.',
  ),
  ch.mc(
    'umkehr',
    'Nitrifikanten gewinnen NADH nicht einfach durch Oxidation ihres Substrates, sondern benötigen einen „umgekehrten Elektronentransport“. Was ist der Grund?',
    'NO₂⁻/NO₃⁻ hat ein positiveres Potenzial als NAD⁺/NADH, daher müssen Elektronen unter ATP-Einsatz „bergauf“ befördert werden.',
    [
      'Das Substrat liefert zu viele Elektronen, die vor der Weitergabe an Sauerstoff abgebremst werden müssen.',
      'Die Bakterien besitzen keine Atmungskette und nutzen deshalb den Weg der Fotosynthese rückwärts.',
      'Das NADH wird nur für die Gärung benötigt und kann daher nicht aus dem Substrat entstehen.',
    ],
    'Elektronen fließen von selbst nur zu Redoxpaaren mit höherem Potenzial. Wenn der Spender ein höheres Potenzial als der gewünschte Empfänger hat, muss Energie investiert werden.',
    'Der energetische Aufwand ist ein Grund für das langsame Wachstum der Nitrifikanten. Er erklärt auch, warum große Substratmengen nötig sind.',
  ),
  ch.classify(
    'vergleich',
    'Gilt die Aussage für die Fotosynthese, die Chemosynthese oder für beide? Ordne zu.',
    ['Fotosynthese', 'Chemosynthese', 'Beide'],
    [
      ['Energiequelle ist Licht', 0],
      ['Sauerstoff entsteht durch Wasserspaltung', 0],
      ['Energie stammt aus der Oxidation von Ammonium', 1],
      ['Kommt in lichtlosen Lebensräumen vor', 1],
      ['Kohlenstoffquelle ist CO₂', 2],
      ['ATP-Bildung durch Chemiosmose an einer Membran', 2],
    ],
    'Beide Wege sind autotroph und nutzen ein Membranpotenzial zur ATP-Bildung. Sie unterscheiden sich in der Energiequelle und im Sauerstoff als Nebenprodukt.',
    'Bei Fotosynthese und Chemosynthese wird CO₂ in organische Stoffe umgewandelt. Die Chemosynthese ist daher im Grundprinzip der Fotosynthese verwandt.',
  ),
  ch.text(
    'nitrifikation',
    'Wie nennt man die Oxidation von Ammonium über Nitrit zu Nitrat durch Bakterien? Gib den Fachbegriff ein.',
    ['Nitrifikation', 'Nitrifizierung', 'Nitrifikation im Boden'],
    'Nitrifikation',
    'Der Begriff leitet sich vom Endprodukt Nitrat ab. Der Vorgang wird von zwei verschiedenen Bakteriengruppen nacheinander ausgeführt.',
    'Das Gegenstück, die Umwandlung von Nitrat zu Stickstoffgas, heißt Denitrifikation. Beide Prozesse sind Teil des Stickstoffkreislaufs.',
  ),
  ch.mc(
    'riftia',
    'Röhrenwürmer an Schloten der Tiefsee besitzen keinen Darm. Wie ernähren sie sich?',
    'Von chemoautotrophen Bakterien in einem Spezialorgan, die Sulfid oxidieren und Nährstoffe liefern.',
    [
      'Von abgestorbenen Algen, die aus höheren Wasserschichten herabsinken und über die Kiemen aufgenommen werden.',
      'Von Fotosynthese in ihren roten Tentakeln, die auch bei sehr wenig Licht noch funktioniert.',
      'Von Sulfid, das sie selbst durch ihre Zellatmung zu organischen Stoffen verarbeiten.',
    ],
    'Die Tiere liefern Sauerstoff und Sulfid an ihre Symbionten. Im Gegenzug erhalten sie Kohlenhydrate und andere Stoffe aus der Chemosynthese.',
    'Solche Symbiosen ermöglichen ein Leben ohne Sonnenlicht. Die Chemosynthese ist damit die Basis ganzer Ökosysteme in der Tiefsee.',
  ),
  ch.cloze(
    'schwefel',
    'Ergänze die fehlenden Begriffe.',
    'Schwefelbakterien oxidieren ___ zunächst zu elementarem Schwefel und weiter zu ___. Die frei werdende Energie dient der ATP-Bildung.',
    [['Schwefelwasserstoff', 'Sulfid', 'H₂S', 'H2S'], ['Sulfat', 'Schwefelsäure', 'SO₄²⁻']],
    'Sulfid ist ein stark reduzierter Stoff, der viel Energie liefert. Mit jedem Oxidationsschritt wird die Oxidationszahl von Schwefel erhöht.',
    'Elementarer Schwefel wird in manchen Bakterien in der Zelle eingelagert und bei Mangel weiter oxidiert. Dieses Zwischenlager ist unter dem Mikroskop zu erkennen.',
  ),
  ch.calc(
    'wasserstoff',
    'Knallgasbakterien nutzen die Reaktion 2 H₂ + O₂ → 2 H₂O. Wie viel mmol H₂ werden umgesetzt, wenn 10 mmol O₂ verbraucht werden?',
    20,
    'mmol',
    '10 mmol · 2 = 20 mmol',
    'Das Stoffmengenverhältnis von H₂ zu O₂ beträgt 2 : 1.',
    'Die Knallgasreaktion setzt sehr viel Energie frei. Die Bakterien koppeln sie in kleine Schritte, damit die Energie in ATP gespeichert werden kann.',
  ),
  ch.mc(
    'boden-ph',
    'Welche Auswirkung hat eine intensive Nitrifikation auf den Boden?',
    'Der pH-Wert sinkt, weil bei der Oxidation von Ammonium H⁺-Ionen entstehen.',
    [
      'Der pH-Wert steigt, weil dabei Hydroxid-Ionen freigesetzt werden.',
      'Der Boden wird sauerstoffärmer, weil Nitrat Sauerstoff chemisch bindet.',
      'Der Boden erwärmt sich dauerhaft stark, weil die Reaktion viel Wärme abgibt.',
    ],
    'Die erste Stufe der Nitrifikation setzt Protonen frei. Bei starker Düngung mit Ammoniumsalzen kann sich dieser Effekt bemerkbar machen.',
    'Landwirte kalken Böden unter anderem, um solche Versauerungen auszugleichen. Auch die Verfügbarkeit von Nährstoffen hängt vom pH-Wert ab.',
  ),
)

// ═══ lb2 Gärung (Ablauf und Formen) ══════════════════════════════════════════════

const gä = bank('ergB', 'gaer', 'Wikipedia: Gärung', 'https://de.wikipedia.org/wiki/G%C3%A4rung')

const gasVolumen = (t: number): number => 50 / (1 + Math.exp(-(t - 30) / 9))

const GAERUNG = gen(
  gä.sort(
    'ethanol-weg',
    'Ordne die Schritte der alkoholischen Gärung bei der Hefe.',
    [
      'Glucose wird in der Glykolyse zu Pyruvat abgebaut, dabei entsteht NADH',
      'Pyruvat wird zu Acetaldehyd decarboxyliert, CO₂ wird frei',
      'Acetaldehyd wird mit NADH zu Ethanol reduziert',
      'NAD⁺ steht für die Glykolyse wieder zur Verfügung',
    ],
    'Auf die Glykolyse folgt eine kurze Reaktionskette, die das gebildete NADH wieder oxidiert. So bleibt die Glykolyse in Gang.',
    'Die Gärung ist im Kern eine Glykolyse mit nachgeschalteter Regeneration von NAD⁺. ATP wird nur in der Glykolyse gewonnen.',
  ),
  gä.classify(
    'gaerungstyp',
    'Welche Form der Gärung liegt vor? Ordne zu.',
    ['Alkoholische Gärung', 'Milchsäuregärung', 'Buttersäuregärung'],
    [
      ['Weinherstellung mit Hefen', 0],
      ['Aufgehen eines Brotteigs', 0],
      ['Herstellung von Joghurt', 1],
      ['Herstellung von Sauerkraut', 1],
      ['Muskelzellen bei maximalem Sprint', 1],
      ['Clostridien in schlecht vergorener Silage', 2],
    ],
    'Hefen vergären Zucker zu Ethanol und CO₂, Milchsäurebakterien zu Lactat. Clostridien sind Bakterien, die als Endprodukt Buttersäure bilden und dabei Wasserstoff und CO₂ abgeben.',
    'Die Namen der Gärungen richten sich nach dem Hauptprodukt. Diese Produkte sind für Lebensmitteltechnologie und Haltbarmachung bedeutsam.',
  ),
  gä.match(
    'enzyme',
    'Ordne jedem Stoff seine Aufgabe in den Gärungen zu. Eine Aufgabe passt zu keinem Stoff.',
    ['Pyruvat-Decarboxylase', 'Alkohol-Dehydrogenase', 'Lactat-Dehydrogenase', 'NAD⁺'],
    [
      'Spaltet CO₂ vom Pyruvat ab',
      'Reduziert Acetaldehyd mit NADH zu Ethanol',
      'Reduziert Pyruvat mit NADH zu Lactat',
      'Wird durch die Gärungsreaktion aus NADH zurückgewonnen',
    ],
    'Bindet CO₂ im Calvin-Zyklus an Ribulose-1,5-bisphosphat',
    'Pyruvat-Decarboxylase und Alkohol-Dehydrogenase arbeiten bei der alkoholischen Gärung hintereinander. Die Lactat-Dehydrogenase vermeidet in der Milchsäuregärung den Schritt der Decarboxylierung.',
    'Die Gärungen unterscheiden sich in den Enzymen und den Produkten, haben aber dasselbe Ziel. Alle regenerieren NAD⁺ aus NADH.',
  ),
  gä.mc(
    'zweck',
    'Wozu dient die Reduktion von Pyruvat zu Lactat oder Ethanol bei einer Gärung?',
    'Sie regeneriert NAD⁺, damit die Glykolyse weiterlaufen und ATP liefern kann.',
    [
      'Sie liefert zusätzliches ATP durch Substratkettenphosphorylierung in diesem Schritt.',
      'Sie entfernt Spuren von Sauerstoff, die die Glykolyse hemmen würden.',
      'Sie bildet Acetyl-CoA, das für den Citratzyklus bereitgestellt wird.',
    ],
    'Die Menge an NAD⁺ in einer Zelle ist begrenzt. Ohne eine Möglichkeit, NADH zu oxidieren, käme die Glykolyse nach kurzer Zeit zum Erliegen.',
    'Die Gärung ist ein Notweg, der die Glykolyse am Laufen hält, wenn die Atmungskette ausfällt. Das Produkt ist dabei nur ein Nebeneffekt.',
  ),
  gä.calc(
    'co2-menge',
    'Hefe vergärt in einem Gärröhrchen 5 mmol Glucose nach der Gleichung C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. Wie viel mmol CO₂ entstehen?',
    10,
    'mmol',
    '5 mmol · 2 = 10 mmol',
    'Aus einem Glucosemolekül entstehen zwei CO₂-Moleküle, die Menge wird entsprechend verdoppelt.',
    'Die Gärröhrchen-Methode nutzt die Gasbildung, um die Gärung zu messen. Das gebildete CO₂ verdrängt Flüssigkeit und lässt sich als Volumen ablesen.',
  ),
  gä.calc(
    'lactat-masse',
    'Bei der Milchsäuregärung entstehen aus 1 mol Glucose (180 g/mol) 2 mol Milchsäure (je 90 g/mol). Wie viel Gramm Milchsäure entstehen aus 36 g Glucose?',
    36,
    'g',
    '36 g : 180 g/mol = 0,2 mol Glucose; 0,4 mol · 90 g/mol = 36 g',
    'Zuerst wird die Stoffmenge der Glucose berechnet, dann die Stoffmenge der Milchsäure. Diese wird mit der molaren Masse in Gramm umgerechnet.',
    'Die Summenformel von Milchsäure entspricht einer halben Glucose. Daher ist die Massenbilanz bei der Milchsäuregärung ausgeglichen: Es geht keine Masse in Gasform verloren.',
  ),
  gä.cause(
    'bedingung',
    'Wie verhält sich die Hefe unter den Bedingungen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Hefe in luftdicht verschlossener Zuckerlösung', 'Es kommt zur Gärung mit Bildung von Ethanol und CO₂'],
      ['Der Hefe wird reichlich Sauerstoff zugeführt', 'Die Gärung wird gehemmt und die Atmung übernimmt den Abbau (Pasteur-Effekt)'],
      ['Der Ethanolgehalt der Lösung steigt auf etwa 12 bis 15 Volumenprozent', 'Die Hefezellen werden geschädigt und stellen die Gärung ein'],
    ],
    ['Die Hefe stellt auf Fotosynthese um und bildet Glucose aus CO₂'],
    'Hefen sind fakultativ anaerob. Bei Sauerstoff wird veratmet, ohne Sauerstoff vergoren, und das gebildete Ethanol wirkt in höherer Konzentration als Zellgift.',
    'Weine und Biere erreichen ihren Alkoholgehalt nicht durch beliebig lange Gärung. Die Grenze setzt die Toleranz der Hefe.',
  ),
  gä.multi(
    'formen',
    'Welche Aussagen zu alkoholischer Gärung und homofermentativer Milchsäuregärung treffen zu? Wähle alle zutreffenden aus.',
    [
      'In beiden Fällen entstehen netto 2 ATP je Glucose.',
      'In beiden Fällen wird NAD⁺ aus NADH zurückgewonnen.',
      'Nur bei der alkoholischen Gärung wird CO₂ frei.',
    ],
    [
      'Beide Gärungen benötigen Sauerstoff als Elektronenakzeptor.',
      'Bei beiden Gärungen entsteht dieselbe Menge CO₂ je Glucose.',
      'Beide laufen vollständig in der Mitochondrienmatrix ab.',
    ],
    'Bei der Milchsäuregärung wird Pyruvat direkt reduziert. Die Zahl der gewonnenen ATP ist durch die gemeinsame Glykolyse in beiden Wegen gleich.',
    'Gärungen laufen im Cytoplasma ab und benötigen keine Mitochondrien. Deshalb können sie auch in Bakterien und in Zellen ohne Mitochondrien stattfinden.',
  ),
  gä.text(
    'cori',
    'Wie heißt der Stoffkreislauf, in dem Lactat aus arbeitenden Muskeln zur Leber gelangt und dort zu Glucose aufgebaut wird? Gib den Namen ein.',
    ['Cori-Zyklus', 'Cori Zyklus', 'Cori-Kreislauf', 'Coris Zyklus'],
    'Cori-Zyklus',
    'Die Leber nimmt das Lactat aus dem Blut auf und baut es unter ATP-Verbrauch zu Glucose um. Diese gelangt wieder zu den Muskeln.',
    'Der Kreislauf entlastet den Muskel von der Milchsäure und stellt Glucose bereit. Er kostet die Leber aber Energie und ist nur auf Dauer möglich, wenn der Körper sich erholt.',
  ),
  gä.mc(
    'sauerkraut',
    'Warum ist Sauerkraut lange haltbar?',
    'Die gebildete Milchsäure senkt den pH-Wert und hemmt das Wachstum von Fäulnisbakterien.',
    [
      'Das gebildete Ethanol tötet alle Mikroorganismen im Kraut ab.',
      'Die Gärung bildet Sauerstoff, der Schimmelpilze am Wachstum hindert.',
      'Der Zucker wird vollständig zu CO₂ veratmet, daher fehlt Nahrung für Bakterien.',
    ],
    'Milchsäurebakterien ertragen saure Bedingungen besser als viele andere Mikroorganismen. Sie verdrängen so ihre Konkurrenten.',
    'Das Prinzip der Konservierung durch Gärung ist sehr alt. Es wird bei vielen Lebensmitteln genutzt, etwa bei Joghurt, Silage und eingelegtem Gemüse.',
  ),
  gä.curve(
    'gasvolumen',
    'Hefe wird in einer Zuckerlösung bei 30 °C angesetzt. Die Hefe muss sich zunächst an die Lösung anpassen, danach steigt ihre Gärleistung, und zum Schluss begrenzt der Zuckervorrat die Gasbildung.',
    {
      question:
        'Zeichne das insgesamt gebildete Volumen an CO₂ (Auffang im Gärröhrchen) über 90 Minuten. In dieser Aufgabe reicht der Zucker für insgesamt etwa 50 mL CO₂, die Bildung läuft nach etwa 30 Minuten am schnellsten.',
      xAxis: { min: 0, max: 90, step: 10, label: 'Zeit in Minuten' },
      yAxis: { min: 0, max: 50, step: 10, label: 'CO₂-Volumen in mL' },
      target: { type: 'samples', points: samples(gasVolumen, 0, 90, 45) },
      tolerance: { abs: 5 },
      xTolerance: 0.05,
      keyXs: [30],
      features: [{ type: 'startsAt', y: 0, tol: 4 }],
      solution: 'S-förmige Kurve: langsamer Beginn, steilster Anstieg bei etwa 30 Minuten, danach Abflachen bei etwa 50 mL.',
      explanation: 'Am Anfang sind wenige aktive Zellen vorhanden, in der Mitte läuft die Gärung auf Hochtouren, am Ende fehlt Substrat.',
    },
  ),
  gä.cloze(
    'nad-regeneration',
    'Ergänze die fehlenden Begriffe.',
    'Damit die ___ ohne Sauerstoff weiterlaufen kann, wird Pyruvat oder ein Folgeprodukt reduziert und dabei ___ zurückgewonnen.',
    [['Glykolyse'], ['NAD⁺', 'NAD+', 'NAD']],
    'Bei der Reduktion wird NADH oxidiert. So bleibt der Vorrat an NAD⁺ erhalten, den die Glykolyse als Oxidationsmittel benötigt.',
    'Dieses Prinzip heißt auch Redoxgleichgewicht der Gärung. Es wird nur so viel reduziert, wie vorher oxidiert wurde.',
  ),
  gä.classify(
    'sauerstoff-bedarf',
    'Wie verhält sich der Organismus gegenüber Sauerstoff? Ordne zu.',
    ['Obligat aerob', 'Fakultativ anaerob', 'Obligat anaerob'],
    [
      ['Mensch (Körper als Ganzes)', 0],
      ['Bäckerhefe', 1],
      ['Escherichia coli', 1],
      ['Clostridium tetani (Tetanus-Erreger)', 2],
      ['Methanbildende Archaeen (Methanogene)', 2],
    ],
    'Hefe und E. coli wechseln je nach Angebot zwischen Atmung und Gärung. Strikt anaerobe Mikroorganismen werden durch Sauerstoff geschädigt, aerobe sind auf ihn angewiesen.',
    'Die Fähigkeit zur Gärung ist die Grundlage für das Überleben in sauerstoffarmen Lebensräumen wie Boden, Darm oder Sumpf. Strikt anaerobe Organismen besitzen oft keine Schutzmechanismen gegen Sauerstoff.',
  ),
  gä.mc(
    'pasteur',
    'Hefe verbraucht bei Zugabe von Sauerstoff deutlich weniger Zucker, um denselben ATP-Bedarf zu decken. Warum?',
    'Die Zellatmung liefert je Glucose ein Vielfaches an ATP, daher genügt ein geringerer Zuckerumsatz.',
    [
      'Sauerstoff wird in Zucker umgewandelt, den die Hefe als Zusatznahrung nutzt.',
      'Sauerstoff aktiviert die Fotosynthese in den Hefezellen und spart Zucker.',
      'Mit Sauerstoff lagert die Hefe Glucose als Stärke ein und baut keinen Zucker mehr ab.',
    ],
    'Mit Sauerstoff steht die Atmungskette zur Verfügung, die den größten Teil der Energie aus dem Substrat nutzbar macht. Die Gärung verwertet nur einen kleinen Teil.',
    'Dieses Phänomen heißt Pasteur-Effekt und wird durch Regulation von Enzymen der Glykolyse erklärt. Es ist ein Beispiel für Regulation nach Energiebedarf.',
  ),
  gä.calc(
    'wirkungsgrad',
    'Bei der alkoholischen Gärung von 1 mol Glucose werden in dieser Aufgabe etwa 240 kJ frei. Davon werden 2 mol ATP zu je 30 kJ gebildet. Wie viel Prozent der freigesetzten Energie werden in ATP gespeichert?',
    25,
    '%',
    '(2 · 30 kJ) : 240 kJ = 0,25 = 25 %',
    'Die gespeicherte Energie ergibt sich aus der Zahl der ATP und dem Energiegehalt je ATP. Sie wird auf die frei gewordene Energie bezogen.',
    'Der Rest der Energie wird als Wärme frei. Bei der Zellatmung liegt der Anteil in ATP gespeicherter Energie bezogen auf die Glucoseenergie in einer ähnlichen Größenordnung, aber mit viel größerer absoluter Energiemenge.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════════

export const BIOLOGIE_LK11_NEU_ERG_B_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk11-lb2-stoffwechsel__neu': STOFFWECHSEL,
  'bi-lk11-lb2-fotosynthese': FOTOSYNTHESE,
  'bi-lk11-lb2-c3c4': C3C4,
  'bi-lk11-lb2-atmung': ATMUNG,
  'bi-lk11-lb2-chemosynthese': CHEMOSYNTHESE,
  'bi-lk11-lb2-gaerung': GAERUNG,
}
