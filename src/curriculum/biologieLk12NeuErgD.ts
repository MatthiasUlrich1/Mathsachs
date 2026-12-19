/**
 * Biologie Jahrgangsstufe 12 Leistungskurs (Gymnasium Sachsen), Lernbereich 5 – Ergänzung D:
 * Systematisierung und Vernetztheit (Basiskonzepte, Systematik, Organisationsebenen, Stoff- und Energiefluss,
 * Stoffwechselvergleich, Systembiologie).
 * `bi-lk12-lb5-systematik__neu` = Prüfkopie mit NEUEN Aufgaben (bestehendes, gesperrtes Thema);
 * die übrigen fünf Themen waren leer und sind unter ihrer eigenen ID komplett neu gebaut.
 * Abgrenzung: systematik = Basiskonzepte, Domänen, Rangstufen, Kladistik; ebenen = Bau und Größenordnungen
 * (Molekül bis Organell, Zelle bis Ökosystem); vernetzung = Stoff- und Energiefluss, Kreisläufe, Dynamik;
 * stoffwechsel-vergleich = Foto-/Chemosynthese, Atmung, Gärung, Trophie; organisationsebenen = ebenenübergreifende
 * Wirkungen, Emergenz, Methoden je Ebene; systembiologie = Regelkreise, Rückkopplung, Modelle.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Bild: Herz (Heart_numlabels.svg).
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
import { foodWebTask, type FoodWebTaskInput } from './foodWebTaskHelpers'
import { sequenceTask, type SequenceTaskInput } from './sequenceTaskHelpers'
import { idKeyTask, type IdKeyTaskInput } from './idKeyTaskHelpers'
import { LK_PLANT_CELL_ASSET } from './biologieLk11NeuErgA'
import type { Task, Topic } from './types'

export type Gen = (rng: Rng) => Task

function withIds(t: Task, o: { dedupeKey: string; contentIds: string[] }): Task {
  return { ...t, dedupeKey: o.dedupeKey, contentIds: o.contentIds }
}

/** Werkzeugkasten je Thema: `ns` = Datei-Namensraum, `code` = kurzer Themenname für die Identitäten. */
export function bank(ns: string, code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:lk12:${ns}:${code}:${k}`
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
    classify:
      (k: string, q: string, slotLabels: string[], items: Array<[string, number]>, e: string, w: string): Gen =>
      (rng) =>
        withIds(
          classifySlotsTask(rng, {
            question: q,
            slotLabels,
            itemLabels: items.map((i) => i[0]),
            correctSlots: items.map((i) => i[1]),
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
    food:
      (k: string, w: string, input: Omit<FoodWebTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...foodWebTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    seq:
      (k: string, w: string, input: Omit<SequenceTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...sequenceTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    key:
      (k: string, w: string, input: Omit<IdKeyTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...idKeyTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    text:
      (k: string, q: string, accepted: string[], solution: string, e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution, explanation: e, fachwissen: fw(w), ...ids(k) }),
    calc:
      (k: string, q: string, value: number, unit: string, solution: string, e: string, w: string, eps?: number): Gen =>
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
            ...(eps ? { eps } : {}),
          }),
          contentIds: [fact(k)],
        }) as Task,
    img:
      (k: string, q: string, asset: AnatomyAsset, slotIds: string[], distractors: string[], e: string, w: string, instruction = 'Ziehe die Bezeichnungen auf die Nummern im Bild.'): Gen =>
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

export const samples = (f: (x: number) => number, x0: number, x1: number, n: number): Array<[number, number]> =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n
    return [x, Math.round(f(x) * 100) / 100] as [number, number]
  })

export { LK_PLANT_CELL_ASSET }

// ═══ Herz (Heart_numlabels.svg, Wapcaplet, CC BY-SA 3.0): Felder auf den Nummern ═══════

const hslot = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): AnatomyAsset['slots'][number] => ({
  id,
  x,
  y,
  targetX,
  targetY,
  label,
  functionDe: label,
  wissen: label,
  concept: `bio:lk12:ergD:bild:${id}`,
})

const HEART_ASSET: AnatomyAsset = {
  id: 'heart-numlabels',
  imageSrc: '/anatomy/heart-numlabels.svg',
  imageAlt: 'Menschliches Herz von vorn im Längsschnitt, Bauteile mit den Nummern 1 bis 13 markiert',
  attribution:
    'Wapcaplet: „Heart numlabels“. Wikimedia Commons, CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0/ · https://commons.wikimedia.org/wiki/File:Heart_numlabels.svg (ShareAlike: Bearbeitungen unter gleicher/kompatibler Lizenz; Datei unverändert, Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Herz',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Herz',
  distractors: [],
  slots: [
    hslot('rv', 'Rechter Vorhof', 9, 33.9, 34.1, 51.7),
    hslot('lv', 'Linker Vorhof', 92, 30.5, 61.4, 46.7),
    hslot('aorta', 'Aorta', 86, 14.2, 53.7, 24.2),
    hslot('seglinks', 'Segelklappe links', 92, 58.4, 71.7, 55.5),
    hslot('taschenao', 'Aortenklappe', 92, 64.3, 63.8, 60.5),
    hslot('kl', 'Linke Herzkammer', 92, 79.4, 75.5, 76),
    hslot('kr', 'Rechte Herzkammer', 11.5, 79.4, 54.9, 80.6),
    hslot('segrechts', 'Segelklappe rechts', 11.5, 66.6, 37.9, 74.4),
    hslot('taschenla', 'Pulmonalklappe', 11.5, 56.3, 47.2, 63.7),
  ],
}

// ═══ lb5 Systematisierung und Vernetztheit (Kopie mit neuen Aufgaben) ═══════════════

const sy = bank('ergD', 'sys', 'Wikipedia: Systematik (Biologie)', 'https://de.wikipedia.org/wiki/Biologische_Systematik')

const SYSTEMATIK = gen(
  sy.classify(
    'konzept~klass',
    'Welches Basiskonzept steht bei dem Beispiel im Vordergrund? Ordne jedem Beispiel das passende Konzept zu.',
    ['Struktur–Funktion', 'Steuerung und Regelung', 'Information und Kommunikation', 'Variabilität und Angepasstheit'],
    [
      ['Die Dünndarmzotten vergrößern die resorbierende Oberfläche', 0],
      ['Die gefalteten Cristae tragen viele ATP-Synthase-Komplexe', 0],
      ['Insulin und Glucagon halten den Blutzuckerspiegel nahe einem Sollwert', 1],
      ['Muskelzittern und verengte Hautgefäße stabilisieren die Körpertemperatur', 1],
      ['Ein Transmitter überträgt die Erregung über den synaptischen Spalt', 2],
      ['Ein Sexualpheromon lockt Männchen des Seidenspinners an', 2],
      ['Der Eisbär hat ein dichtes Fell und kleine Ohren', 3],
      ['In einer Bakterienpopulation setzen sich unter Antibiotika resistente Zellen durch', 3],
    ],
    'Dasselbe Lebewesen lässt sich unter mehreren Konzepten betrachten. Entscheidend ist, welche Frage an das Beispiel gestellt wird.',
    'Basiskonzepte sind übergeordnete Denkmuster, mit denen sich Einzelwissen aus allen Teilgebieten der Biologie ordnen lässt. Sie machen Verbindungen sichtbar, die in einzelnen Lernbereichen verborgen bleiben.',
  ),
  sy.match(
    'konzept~def',
    'Ordne jedem Basiskonzept die passende Kernaussage zu. Eine Aussage passt zu keinem Konzept.',
    ['Kompartimentierung', 'Struktur–Funktion', 'Steuerung und Regelung', 'Reproduktion'],
    [
      'Reaktionsräume werden durch Membranen voneinander getrennt',
      'Der Bau eines Teils passt zu der Aufgabe, die es erfüllt',
      'Eine Größe wird trotz Störungen nahe einem Sollwert gehalten',
      'Erbinformation wird verdoppelt und an Nachkommen weitergegeben',
    ],
    'Lebewesen entwickeln sich ohne Bezug zur Umwelt auf ein festes Ziel hin',
    'Die Kernaussagen lassen sich auf viele Beispiele anwenden. Der Ausdruck „Ziel“ in der letzten Aussage wäre ein Fehlschluss, da Evolution nicht zielgerichtet verläuft.',
    'Jedes Basiskonzept bündelt Beispiele von der Molekülebene bis zum Ökosystem. So entsteht ein Netz aus Wissen, das sich in Prüfungsaufgaben flexibel anwenden lässt.',
  ),
  sy.sort(
    'rang~sort',
    'Ordne die Rangstufen der biologischen Systematik vom umfassendsten zum engsten Taxon.',
    ['Domäne', 'Reich', 'Stamm', 'Klasse', 'Ordnung', 'Familie', 'Gattung', 'Art'],
    'Jede Rangstufe fasst mehrere Einheiten der nächstniedrigeren Stufe zusammen. Die Art ist die kleinste Einheit des Systems.',
    'Die Rangstufen der Systematik gehen im Kern auf Carl von Linné zurück und wurden später mehrfach erweitert. Jede Stufe bündelt Gruppen, die durch gemeinsame Merkmale und gemeinsame Abstammung verbunden sind.',
  ),
  sy.classify(
    'dom~klass',
    'Zu welcher Domäne gehört der Organismus? Ordne zu.',
    ['Bacteria', 'Archaea', 'Eukarya'],
    [
      ['Escherichia coli (Darmbakterium)', 0],
      ['Nostoc (Cyanobakterium)', 0],
      ['Methanosarcina (Methanbildner im Faulschlamm)', 1],
      ['Halobacterium (lebt in gesättigten Salzseen)', 1],
      ['Amoeba proteus (Wechseltierchen)', 2],
      ['Fliegenpilz', 2],
    ],
    'Prokaryotische Zellen finden sich in zwei Domänen, eukaryotische nur in einer. Archaea lassen sich nicht allein an ihrem Lebensraum erkennen, sondern an molekularen Merkmalen.',
    'Das Dreidomänensystem stützt sich vor allem auf Sequenzvergleiche der ribosomalen RNA. Es wurde 1990 von Carl Woese und Mitarbeitern vorgeschlagen.',
  ),
  sy.mc(
    'archaea-merkmal',
    'Archaea sehen unter dem Mikroskop wie Bakterien aus und bilden trotzdem eine eigene Domäne. Welches Merkmal unterstützt diese Einordnung?',
    'Ihre Membranlipide haben Etherbindungen und verzweigte Isoprenketten statt Fettsäureestern.',
    [
      'Sie besitzen als einzige Prokaryoten einen Zellkern, der von einer Kernhülle umgeben ist.',
      'Ihre Zellwand besteht wie bei Bakterien aus Murein, nur die Ribosomen unterscheiden sich.',
      'Sie bilden nur mehrzellige Gewebe, während alle Bakterien als Einzeller leben.',
    ],
    'Der Aufbau der Membranlipide ist ein biochemischer Unterschied, der auf getrennte Entwicklungslinien hinweist. Zellkern und Gewebe gehören nicht zu den Merkmalen der Archaea.',
    'Archaea sind Prokaryoten ohne Zellkern, gleichen Eukaryoten aber in mehreren molekularen Abläufen, etwa bei der Transkription. Viele Arten leben in extremen Lebensräumen, andere in Böden und im Darm.',
  ),
  sy.classify(
    'klad~merkmale',
    'Betrachtet wird die Gruppe der Säugetiere innerhalb der Wirbeltiere. Ist das Merkmal für diese Gruppe ursprünglich oder abgeleitet? Ordne zu.',
    ['Ursprüngliches Merkmal', 'Abgeleitetes Merkmal'],
    [
      ['Wirbelsäule', 0],
      ['Fünfstrahlige Gliedmaßen', 0],
      ['Knöchernes Innenskelett', 0],
      ['Haarkleid', 1],
      ['Milchdrüsen', 1],
      ['Drei Gehörknöchelchen im Mittelohr', 1],
    ],
    'Ursprüngliche Merkmale hatten schon die gemeinsamen Vorfahren einer größeren Gruppe. Abgeleitete Merkmale sind bei der betrachteten Gruppe neu entstanden.',
    'In der Kladistik gilt ein Merkmal nur relativ zu einer betrachteten Gruppe als ursprünglich oder abgeleitet. Gruppen werden durch gemeinsame abgeleitete Merkmale begründet, nicht durch gemeinsame ursprüngliche.',
  ),
  sy.classify(
    'mono',
    'Ist die Gruppierung monophyletisch, paraphyletisch oder polyphyletisch? Ordne zu.',
    ['Monophyletisch', 'Paraphyletisch', 'Polyphyletisch'],
    [
      ['Vögel', 0],
      ['Säugetiere', 0],
      ['Reptilien im traditionellen Sinn (ohne Vögel)', 1],
      ['Fische (alle Wirbeltiere ohne Landwirbeltiere)', 1],
      ['Flugfähige Tiere (Insekten, Vögel, Fledermäuse)', 2],
      ['Stromlinienförmige Schwimmer (Haie, Delfine, Pinguine)', 2],
    ],
    'Bei den paraphyletischen Gruppen fehlen Nachfahren der gemeinsamen Stammart. Bei polyphyletischen Gruppen entstand das verbindende Merkmal mehrfach unabhängig.',
    'Eine monophyletische Gruppe umfasst eine Stammart und alle ihre Nachfahren. Gruppierungen, die diese Bedingung verletzen, gelten als künstlich und werden in der modernen Systematik möglichst vermieden.',
  ),
  sy.classify(
    'homana',
    'Sind die Strukturen homolog (gleicher Ursprung) oder analog (gleiche Funktion, getrennter Ursprung)? Ordne zu.',
    ['Homolog', 'Analog'],
    [
      ['Arm des Menschen und Flosse des Wals', 0],
      ['Handknochen des Menschen und Flügelskelett der Fledermaus', 0],
      ['Dornen von Kaktus und Berberitze (beide umgewandelte Blätter)', 0],
      ['Grabbeine von Maulwurf und Maulwurfsgrille', 1],
      ['Linsenauge des Menschen und Linsenauge des Tintenfischs', 1],
      ['Körperflosse eines Delfins und eines Hais', 1],
    ],
    'Homologien weisen auf gemeinsame Abstammung hin, Analogien auf ähnliche Selektionsdrücke. Für Stammbäume sind nur homologe Merkmale verwertbar.',
    'Homologe Strukturen erkennt man an gleicher Lage im Bauplan, an Übergangsformen und an der Embryonalentwicklung. Konvergente Entwicklung führt dagegen zu ähnlichen Formen bei nicht näher verwandten Gruppen.',
  ),
  sy.mc(
    'schwester',
    'Ein Stammbaum ist in Klammerschreibweise gegeben: ((((Mensch, Schimpanse), Gorilla), Orang-Utan), Gibbon). Welche Art ist die Schwestergruppe des Menschen?',
    'Schimpanse',
    ['Gorilla', 'Orang-Utan', 'Gibbon'],
    'Mensch und Schimpanse stehen in der innersten Klammer. Sie haben eine Stammart, die kein anderes Taxon im Baum besitzt.',
    'Schwestergruppen sind zwei Taxa, die auf eine gemeinsame Stammart zurückgehen, die nur sie beide haben. In der Klammerschreibweise stehen sie innerhalb derselben Klammer.',
  ),
  sy.mc(
    'viren',
    'Warum wird ein Virus im klassischen Dreidomänensystem keiner Domäne zugeordnet?',
    'Es besitzt keine Zelle und keinen eigenen Stoffwechsel, sondern vermehrt sich nur in Wirtszellen.',
    [
      'Es ist zu klein, um unter dem Lichtmikroskop überhaupt erkannt zu werden.',
      'Es besitzt keine Nucleinsäure und besteht nur aus Eiweißen und Lipiden.',
      'Es ist ausschließlich mit den Archaea verwandt und mit keiner anderen Gruppe.',
    ],
    'Die Domänen umfassen zelluläre Lebewesen. Ob Viren zu den Lebewesen zählen, wird in der Biologie nach wie vor diskutiert.',
    'Viren bestehen aus Nucleinsäure und einer Eiweißhülle, manche tragen zusätzlich eine Lipidhülle. Sie sind meist deutlich kleiner als Bakterien.',
  ),
  sy.text(
    'binaer',
    'Jede Art trägt einen zweiteiligen wissenschaftlichen Namen aus Gattungsname und Artepitheton, etwa Quercus robur. Wie heißt dieses Benennungsprinzip nach Linné? Gib den Fachbegriff ein.',
    ['binäre Nomenklatur', 'binomiale Nomenklatur', 'Binomen', 'binäre Nomenklatur nach Linné', 'zweiteilige Namengebung'],
    'binäre Nomenklatur',
    'Jede Art wird eindeutig durch zwei Namensteile bezeichnet. So verstehen Fachleute weltweit, welche Art gemeint ist.',
    'Linné führte im 18. Jahrhundert die einheitliche Benennung ein, damit weltweit dieselbe Art eindeutig bezeichnet wird. Der Gattungsname wird großgeschrieben, das Artepitheton kleingeschrieben; beide werden kursiv gesetzt.',
  ),
  sy.calc(
    'insektenanteil',
    'Von insgesamt 2 000 000 beschriebenen Tierarten sind in dieser Aufgabe 900 000 Insektenarten. Wie viel Prozent der beschriebenen Arten sind Insekten?',
    45,
    '%',
    '900 000 : 2 000 000 · 100 = 45 %',
    'Der Anteil ist der Quotient aus Teil und Ganzem, mit 100 multipliziert.',
    'Die Zahl der beschriebenen Arten ändert sich laufend, weil jedes Jahr neue Arten entdeckt werden. Die tatsächliche Artenzahl ist weit höher als die der beschriebenen Arten.',
  ),
  sy.cloze(
    'dom~cloze',
    'Ergänze die Lücken zum Dreidomänensystem.',
    'Das Dreidomänensystem gliedert die Lebewesen in Bacteria, Archaea und ___. Archaea sind mit den Eukaryoten näher verwandt als mit den ___.',
    [['Eukarya', 'Eukaryoten', 'Eucarya'], ['Bacteria', 'Bakterien', 'Eubakterien']],
    'Nach Sequenzvergleichen der rRNA stehen Archaea den Eukaryoten näher als den Bakterien.',
    'Die Einteilung beruht auf Verwandtschaft und nicht auf dem äußeren Erscheinungsbild. Der Baum des Lebens entsteht aus Vergleichen von Nucleinsäuresequenzen.',
  ),
  sy.match(
    'rang~match',
    'Ordne jeder Rangstufe den passenden Namen des Menschen zu. Ein Name passt zu keiner Stufe.',
    ['Art', 'Gattung', 'Ordnung', 'Klasse'],
    ['Homo sapiens', 'Homo', 'Primaten', 'Säugetiere'],
    'Insekten',
    'Der Mensch gehört zur Art Homo sapiens, zur Gattung Homo, zur Ordnung der Primaten und zur Klasse der Säugetiere. Insekten bilden eine eigene Klasse.',
    'Ein Lebewesen gehört in jeder Rangstufe zu genau einem Taxon. Die Namen werden von der Art zur Klasse hin immer allgemeiner.',
  ),
  sy.cause(
    'kompart-cause',
    'Welche Folge hat der Bau für die Funktion? Ordne jedem Bauprinzip die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Die innere Mitochondrienmembran ist zu Cristae gefaltet', 'Mehr ATP-Synthase-Komplexe finden Platz, die ATP-Bildung steigt'],
      ['Das Thylakoidlumen ist vom Stroma getrennt', 'Ein Protonengradient kann aufgebaut und für die ATP-Bildung genutzt werden'],
      ['Lysosomen schließen Hydrolasen in Vesikeln ein', 'Das Cytoplasma wird vor dem Abbau durch die Enzyme geschützt'],
    ],
    ['Die Zelle kann den Zellkern ohne Folgen entfernen'],
    'Membranen schaffen getrennte Reaktionsräume mit eigenen Bedingungen. Ihre Faltung vergrößert die Fläche für membrangebundene Enzymkomplexe.',
    'Kompartimentierung und Oberflächenvergrößerung gehören zu den häufigsten Struktur-Funktions-Beziehungen in Zellen. Sie machen gegenläufige Prozesse in derselben Zelle gleichzeitig möglich.',
  ),
  sy.multi(
    'klad~multi',
    'Welche Aussagen zu einem Kladogramm sind richtig? Wähle alle zutreffenden aus.',
    [
      'Die Verzweigungspunkte stehen für gemeinsame Stammarten.',
      'Gruppen werden durch gemeinsame abgeleitete Merkmale begründet.',
    ],
    [
      'Die Länge der Äste gibt immer die Zahl der vergangenen Jahre an.',
      'Die Art am rechten Rand ist die am höchsten entwickelte.',
      'Die Außengruppe gilt als Vorfahr der übrigen Gruppen.',
    ],
    'Ein Kladogramm zeigt Verzweigungsfolgen und keine Rangordnung. Die Außengruppe dient als Vergleichsgruppe und ist kein Vorfahr.',
    'Kladogramme werden aus Merkmalsvergleichen gebildet und zeigen die Abfolge von Aufspaltungen. Die Anordnung von links nach rechts oder oben nach unten ist beliebig drehbar.',
  ),
)

// ═══ lb5 Organisationsebenen des Lebendigen (leeres Thema, neu gebaut) ═════════════

const eb = bank('ergD', 'ebenen', 'Wikipedia: Organisationsebene (Biologie)', 'https://de.wikipedia.org/wiki/Organisationsebene')

const EBENEN = gen(
  eb.sort(
    'molekuel-zelle',
    'Ordne diese Strukturen vom kleinsten zum größten Baustein.',
    ['Aminosäure', 'Polypeptidkette', 'Funktionsfähiges Enzym', 'Biomembran', 'Zellorganell', 'Zelle'],
    'Aus Aminosäuren entstehen Ketten, aus gefalteten Ketten Proteine, aus Lipiden und Proteinen Membranen und aus Membranen Organellen.',
    'Auf jeder Organisationsebene treten Eigenschaften auf, die auf der niedrigeren Ebene noch nicht vorhanden sind. Die Reihenfolge folgt dem Prinzip des schrittweisen Aufbaus.',
  ),
  eb.sort(
    'ebstufen~sort',
    'Ordne die Organisationsebenen vom kleinsten zum größten System.',
    ['Zelle', 'Gewebe', 'Organ', 'Organismus', 'Population', 'Ökosystem'],
    'Jede Ebene besteht aus Einheiten der nächstkleineren Ebene und bildet ein eigenes System.',
    'Die Gliederung in Ebenen hilft, Fragestellungen und Untersuchungsmethoden zuzuordnen. Welche Ebene betrachtet wird, hängt vom Maßstab der Beobachtung ab.',
  ),
  eb.sort(
    'proteinstruktur',
    'Ordne die Strukturebenen eines Proteins vom einfachsten zum komplexesten Aufbau.',
    [
      'Primärstruktur: Folge der Aminosäuren',
      'Sekundärstruktur: Helix und Faltblatt',
      'Tertiärstruktur: räumliche Faltung einer Kette',
      'Quartärstruktur: Zusammenlagerung mehrerer Ketten',
    ],
    'Jede Strukturebene baut auf der vorigen auf. Nicht jedes Protein besitzt eine Quartärstruktur.',
    'Die Raumstruktur eines Proteins bestimmt seine Funktion, etwa die Form des aktiven Zentrums eines Enzyms. Schon der Austausch einer einzelnen Aminosäure kann die Faltung verändern.',
  ),
  eb.classify(
    'ebene-zuordnen',
    'Auf welcher Ebene spielt sich der Vorgang ab? Ordne zu.',
    ['Molekulare Ebene', 'Zelluläre Ebene', 'Ebene des Organismus', 'Ebene von Population und Ökosystem'],
    [
      ['Hämoglobin bindet Sauerstoff', 0],
      ['Amylase spaltet Stärke', 0],
      ['Ein Makrophage nimmt Bakterien auf', 1],
      ['Eine Zelle durchläuft die Mitose', 1],
      ['Schwitzen stabilisiert die Körpertemperatur', 2],
      ['Ein Stichlingsmännchen zeigt Balzverhalten', 2],
      ['Die Zahl der Feldmäuse schwankt im Jahresverlauf', 3],
      ['Energie fließt von Produzenten zu Konsumenten', 3],
    ],
    'Ein Vorgang gehört zu der kleinsten Ebene, auf der er sich vollständig beschreiben lässt. Manche Vorgänge wirken über mehrere Ebenen.',
    'Biologische Systeme sind hierarchisch gegliedert: Auf jeder Ebene treten Eigenschaften auf, die auf der darunterliegenden Ebene nicht vorhanden sind. Welche Ebene betrachtet wird, hängt von der Fragestellung ab.',
  ),
  eb.img(
    'pflanzenzelle',
    'Welche Kompartimente der Pflanzenzelle sind im Schema markiert? Ordne die Bezeichnungen den Nummern zu.',
    LK_PLANT_CELL_ASSET,
    ['zellkern', 'vakuole', 'chloroplast', 'mitochondrium'],
    ['Zentriol'],
    'Der Zellkern, die Vakuole, der Chloroplast und das Mitochondrium sind abgegrenzte Reaktionsräume. Zentriolen fehlen den Zellen höherer Pflanzen.',
    'Kompartimente trennen Stoffwechselwege räumlich voneinander und erlauben unterschiedliche Bedingungen. Die Organellen unterscheiden sich in Bau und Funktion.',
  ),
  eb.classify(
    'membranen',
    'Von wie vielen Membranen ist das Kompartiment umgeben? Ordne zu.',
    ['Doppelmembran', 'Einfachmembran', 'Keine Membran'],
    [
      ['Mitochondrium', 0],
      ['Zellkern', 0],
      ['Chloroplast', 0],
      ['Lysosom', 1],
      ['Vakuole', 1],
      ['Endoplasmatisches Retikulum', 1],
      ['Ribosom', 2],
      ['Mikrotubulus', 2],
    ],
    'Bei der Endosymbiontenhypothese spielt die Zahl der Hüllmembranen eine Rolle. Ribosomen und Mikrotubuli bestehen aus Proteinen und Nucleinsäuren und besitzen keine Membran.',
    'Kompartimente werden nach Zahl und Art ihrer Hüllmembranen eingeteilt. Die Kernhülle ist eine Doppelmembran mit Kernporen.',
  ),
  eb.match(
    'gewebe',
    'Ordne dem Gewebe seine Hauptaufgabe zu. Eine Aufgabe passt zu keinem der Gewebe.',
    ['Epithelgewebe', 'Muskelgewebe', 'Nervengewebe', 'Bindegewebe'],
    [
      'Bedeckt Oberflächen und kleidet Hohlräume aus',
      'Kann sich durch Zusammenziehen verkürzen',
      'Leitet Erregungen und verarbeitet Informationen',
      'Stützt, füllt und verbindet andere Gewebe',
    ],
    'Bildet in Pflanzen teilungsfähige Zellen für das Wachstum',
    'Die tierischen Grundgewebe unterscheiden sich in Zellbau und Funktion. Die letzte Aufgabe kennzeichnet Bildungsgewebe der Pflanzen.',
    'Gewebe bestehen aus Zellen gleicher Bauart und Funktion. Mehrere Gewebe bilden gemeinsam ein Organ.',
  ),
  eb.cause(
    'protein-folge',
    'Wie wirkt sich die Veränderung auf höherer Ebene aus? Ordne jeder Ursache die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Im aktiven Zentrum eines Enzyms wird eine Aminosäure ausgetauscht', 'Das Substrat passt schlechter, die Reaktionsgeschwindigkeit sinkt'],
      ['Ein Carrier-Protein ändert nach der Bindung seine Raumstruktur', 'Das gebundene Teilchen wird auf der anderen Membranseite abgegeben'],
      ['Phospholipide lagern sich im Wasser zu einer Doppelschicht zusammen', 'Es entsteht eine Barriere, die Ionen und polare Stoffe kaum passieren'],
    ],
    ['Die DNA im Zellkern verändert sich in allen Zellen gleichzeitig'],
    'Bau und Funktion hängen auf Molekülebene eng zusammen. Eine kleine Änderung der Struktur kann die Leistung der Zelle deutlich beeinflussen.',
    'Proteine und Lipide bilden die molekulare Grundlage der Biomembran. Ihre räumliche Struktur entscheidet, welche Stoffe passieren und welche Reaktionen ablaufen.',
  ),
  eb.calc(
    'vergroesserung',
    'Ein Mitochondrium ist in Wirklichkeit 2 µm lang. Auf einer elektronenmikroskopischen Aufnahme misst es 40 mm. Wie groß ist die Vergrößerung?',
    20000,
    '-fach',
    '40 mm = 40 000 µm; 40 000 µm : 2 µm = 20 000',
    'Beide Längen werden in dieselbe Einheit umgerechnet, dann wird Bildgröße durch Objektgröße geteilt.',
    'Die Vergrößerung ist das Verhältnis von Bildgröße zu Objektgröße. Organellen liegen im Bereich einiger Mikrometer, Proteine im Bereich von Nanometern.',
  ),
  eb.calc(
    'oberflaeche-volumen',
    'Zelle A ist ein Würfel mit 10 µm Kantenlänge, Zelle B ein Würfel mit 40 µm (Modell). Wievielmal größer ist das Verhältnis Oberfläche zu Volumen bei Zelle A als bei Zelle B?',
    4,
    '-mal',
    'A: 6 : 10 = 0,6; B: 6 : 40 = 0,15; 0,6 : 0,15 = 4',
    'Beim Würfel mit der Kantenlänge a beträgt das Verhältnis Oberfläche zu Volumen 6 : a.',
    'Mit zunehmender Größe wächst das Volumen stärker als die Oberfläche. Große Zellen und Organe brauchen deshalb Einfaltungen oder Transportsysteme.',
  ),
  eb.calc(
    'zellkette',
    'Eine Leberzelle ist in dieser Aufgabe 25 µm breit. Wie viele solcher Zellen passen nebeneinander auf eine Strecke von 1 mm?',
    40,
    'Zellen',
    '1 mm = 1000 µm; 1000 : 25 = 40',
    'Zuerst werden Millimeter in Mikrometer umgerechnet, dann wird durch die Zellbreite geteilt.',
    'Gewebe bestehen aus sehr vielen Zellen, die dicht zusammenliegen. Die Größe tierischer Zellen liegt meist im Bereich von 10 bis 30 µm.',
  ),
  eb.text(
    'tonoplast',
    'Wie heißt die Membran, die die Zellsaftvakuole einer Pflanzenzelle umgibt? Gib einen Begriff ein.',
    ['Tonoplast', 'Vakuolenmembran'],
    'Tonoplast',
    'Die Vakuolenmembran regelt den Stoffaustausch zwischen Zellsaft und Cytoplasma.',
    'Die Vakuole speichert Wasser, Ionen und Stoffwechselprodukte und erzeugt den Turgor. Sie ist durch eine einfache Membran vom Cytoplasma getrennt.',
  ),
  eb.multi(
    'ebstufen~aussagen',
    'Welche Aussagen zu Organisationsebenen sind richtig? Wähle alle zutreffenden aus.',
    [
      'Jede höhere Ebene besteht aus Elementen der niedrigeren Ebene.',
      'Ein Gewebe besteht aus Zellen gleicher Bauart und Funktion.',
      'Eine Population umfasst die Individuen einer Art in einem Gebiet.',
    ],
    [
      'Ein Organ besteht immer aus nur einer einzigen Gewebeart.',
      'Ein Ökosystem umfasst nur die Lebewesen, aber nicht deren Lebensraum.',
      'Zellorganellen sind kleiner als einzelne Proteinmoleküle.',
    ],
    'Organe enthalten mehrere Gewebe. Ein Ökosystem besteht aus Biozönose und Biotop, und Organellen sind deutlich größer als Proteine.',
    'Die Ebenen bauen aufeinander auf und lassen sich über Größenordnungen unterscheiden. Eine Population bildet dabei die Brücke zwischen Individuum und Ökosystem.',
  ),
  eb.cloze(
    'ebstufen~cloze',
    'Ergänze die Lücken zur Gliederung des Vielzellers.',
    'Zellen gleicher Bauart und Funktion bilden ein ___. Wirken mehrere Organe zusammen, spricht man von einem ___.',
    [['Gewebe'], ['Organsystem', 'Organsysteme']],
    'Gewebe gehören zu einem Organ, mehrere Organe zu einem Organsystem, etwa dem Verdauungssystem.',
    'Vielzellige Lebewesen sind in Ebenen gegliedert, die jeweils eigene Aufgaben erfüllen. Zwischen den Ebenen herrscht Arbeitsteilung.',
  ),
  eb.classify(
    'pflanzengewebe',
    'Zu welchem Pflanzengewebe gehört die Struktur? Ordne zu.',
    ['Bildungsgewebe', 'Grundgewebe', 'Leitgewebe', 'Abschlussgewebe'],
    [
      ['Kambium', 0],
      ['Teilungszone der Wurzelspitze', 0],
      ['Palisadengewebe des Blattes', 1],
      ['Speichergewebe der Kartoffelknolle', 1],
      ['Siebröhren', 2],
      ['Wasserleitende Gefäße', 2],
      ['Epidermis mit Kutikula', 3],
      ['Korkgewebe', 3],
    ],
    'Die Einteilung folgt der Aufgabe der Zellen. Bildungsgewebe teilen sich, Grundgewebe füllen den Pflanzenkörper aus, Leitgewebe transportieren, Abschlussgewebe schützen.',
    'Pflanzliche Gewebe lassen sich nach ihrer Funktion in vier Gruppen gliedern. Ihr Zusammenwirken ermöglicht Wachstum, Stoffaufbau, Transport und Schutz.',
  ),
  eb.mc(
    'kompartimentierung',
    'Welchen Vorteil hat die Kompartimentierung der eukaryotischen Zelle?',
    'Gegenläufige Reaktionen mit unterschiedlichen Bedingungen können zugleich getrennt voneinander ablaufen.',
    [
      'Alle Enzyme liegen frei im Cytoplasma und treffen dadurch jedes Substrat schneller.',
      'Die Zelle benötigt für ihre Stoffwechselwege insgesamt weniger Energie in Form von ATP.',
      'Stoffe werden nur in der Zellmembran umgesetzt, sodass ein Zellkern entbehrlich ist.',
    ],
    'In getrennten Räumen lassen sich pH-Wert und Enzymausstattung gezielt einstellen. Ohne Kompartimente würden sich manche Reaktionen gegenseitig stören.',
    'Kompartimentierung ist ein Basiskonzept der Biologie und erklärt die hohe Leistungsfähigkeit eukaryotischer Zellen. Bei Prokaryoten laufen viele Prozesse an der Zellmembran oder im Cytoplasma ab.',
  ),
)

// ═══ lb5 Stoff- und Energiefluss vernetzen (leeres Thema, neu gebaut) ════════════════

const vn = bank('ergD', 'vernetzung', 'Wikipedia: Stoffkreislauf', 'https://de.wikipedia.org/wiki/Stoffkreislauf')

const keeling = (m: number): number =>
  m >= 5 && m <= 10 ? 420 + 3 * Math.cos((Math.PI * (m - 5)) / 5) : 420 - 3 * Math.cos((Math.PI * ((m < 5 ? m + 12 : m) - 10)) / 7)
const beute = (t: number): number => 50 + 35 * Math.sin((2 * Math.PI * t) / 10)
const raeuber = (t: number): number => 40 + 25 * Math.sin((2 * Math.PI * (t - 2.5)) / 10)

const VERNETZUNG = gen(
  vn.food('kette-meer', 'Nahrungsketten im Meer beginnen mit mikroskopisch kleinen Algen, die im durchlichteten Wasser Fotosynthese betreiben. Der Pfeil zeigt in Richtung des Energieflusses.', {
    question: 'Zeichne die Nahrungskette im Nordmeer: Kieselalgen werden von Ruderfußkrebsen gefressen, diese vom Hering, der Hering vom Seehund.',
    variant: 'chain',
    nodes: [
      { id: 'alge', label: 'Kieselalgen' },
      { id: 'krebs', label: 'Ruderfußkrebse' },
      { id: 'hering', label: 'Hering' },
      { id: 'seehund', label: 'Seehund' },
    ],
    solution: 'Kieselalgen → Ruderfußkrebse → Hering → Seehund',
    explanation: 'Der Pfeil zeigt vom Gefressenen zum Fresser, also in Richtung des Energieflusses.',
  }),
  vn.food('netz-wald', 'In einem Nahrungsnetz gibt es mehrere Wege, auf denen Energie von den Produzenten zu den Endkonsumenten gelangt. Viele Arten ernähren sich von mehreren Nahrungsquellen.', {
    question: 'Zeichne das Nahrungsnetz eines Eichenmischwaldes. Raupen fressen Eichenblätter, Feldmäuse Gras und Eicheln, Kohlmeisen Raupen. Mauswiesel jagen Feldmäuse, der Sperber Kohlmeisen und der Uhu Mauswiesel.',
    nodes: [
      { id: 'eiche', label: 'Eiche', level: 0, col: 0.5 },
      { id: 'gras', label: 'Gras', level: 0, col: 3 },
      { id: 'raupe', label: 'Raupe', level: 1, col: 0.5 },
      { id: 'maus', label: 'Feldmaus', level: 1, col: 3 },
      { id: 'meise', label: 'Kohlmeise', level: 2, col: 0.5 },
      { id: 'wiesel', label: 'Mauswiesel', level: 2, col: 3 },
      { id: 'sperber', label: 'Sperber', level: 3, col: 0.5 },
      { id: 'uhu', label: 'Uhu', level: 3, col: 3 },
    ],
    edges: [['eiche', 'raupe'], ['eiche', 'maus'], ['gras', 'maus'], ['raupe', 'meise'], ['maus', 'wiesel'], ['meise', 'sperber'], ['wiesel', 'uhu']],
    solution: 'Eiche → Raupe; Eiche → Feldmaus; Gras → Feldmaus; Raupe → Kohlmeise; Feldmaus → Mauswiesel; Kohlmeise → Sperber; Mauswiesel → Uhu',
    explanation: 'Die Pfeile zeigen vom Gefressenen zum Fresser. Die Feldmaus ist an zwei Ketten beteiligt und verbindet Eichel und Gras mit dem Mauswiesel.',
  }),
  vn.food('rollen~teich', 'Die Rolle eines Lebewesens im Ökosystem richtet sich nach seiner Ernährungsweise und nicht nach seiner Größe. Auch Zersetzer gehören als eigene Gruppe zu jedem Nahrungsnetz.', {
    question: 'Ordne jedem Lebewesen im Teich seine Rolle zu. Wasserflöhe filtrieren Algen, Stichlinge fressen Wasserflöhe, Hechte fressen Stichlinge.',
    nodes: [
      { id: 'alge', label: 'Grünalgen', level: 0 },
      { id: 'floh', label: 'Wasserfloh', level: 1 },
      { id: 'stich', label: 'Stichling', level: 2 },
      { id: 'hecht', label: 'Hecht', level: 3 },
      { id: 'bakt', label: 'Fäulnisbakterien', level: 3 },
    ],
    roles: { alge: 'producer', floh: 'consumer1', stich: 'consumer2', hecht: 'consumer3', bakt: 'decomposer' },
    solution: 'Grünalgen: Produzent; Wasserfloh: Konsument 1. Ordnung; Stichling: Konsument 2. Ordnung; Hecht: Konsument 3. Ordnung; Fäulnisbakterien: Destruent.',
    explanation: 'Produzenten bauen organische Stoffe auf, Konsumenten fressen, Destruenten zersetzen tote Biomasse. Die Ordnung zählt die Stufen vom Produzenten aus.',
  }),
  vn.classify(
    'energie~fluss',
    'Wird der Stoff oder die Energie im Ökosystem im Kreislauf geführt oder durchfließt sie das System und geht als Wärme verloren? Ordne zu.',
    ['Wird im Kreislauf geführt', 'Durchfließt das System'],
    [
      ['Kohlenstoffatome der Glucose', 0],
      ['Stickstoff in Aminosäuren', 0],
      ['Phosphor in ATP und Nucleinsäuren', 0],
      ['Energie des Sonnenlichts', 1],
      ['Chemische Energie der Biomasse', 1],
      ['Wärme aus der Zellatmung', 1],
    ],
    'Stoffe können mehrfach verwertet werden, weil Destruenten sie wieder in anorganische Form überführen. Energie wird bei jeder Umwandlung teilweise in Wärme verwandelt, die nicht zurück in die Nahrungskette gelangt.',
    'Ökosysteme sind für Stoffe weitgehend geschlossene, für Energie offene Systeme. Dieser Unterschied folgt aus dem Energieerhaltungssatz und dem zweiten Hauptsatz der Thermodynamik.',
  ),
  vn.classify(
    'senke-quelle',
    'Wirkt der Vorgang als Kohlenstoffsenke (nimmt CO₂ auf) oder als Kohlenstoffquelle (gibt CO₂ ab)? Ordne zu.',
    ['Kohlenstoffsenke', 'Kohlenstoffquelle'],
    [
      ['Wachsender Wald', 0],
      ['Ozean löst CO₂ aus der Luft', 0],
      ['Wachsendes Hochmoor', 0],
      ['Verbrennung von Kohle', 1],
      ['Waldbrand', 1],
      ['Zersetzung von Totholz durch Pilze', 1],
    ],
    'Senken legen Kohlenstoff in Biomasse oder Gewässern fest. Quellen setzen ihn wieder als CO₂ frei.',
    'Der Kohlenstoffkreislauf verbindet Atmosphäre, Biosphäre, Ozeane und Gesteine. Das Gleichgewicht zwischen Aufnahme und Abgabe bestimmt den CO₂-Gehalt der Luft.',
  ),
  vn.calc(
    'energie~zehn-a',
    'In dieser Aufgabe werden von einer Trophiestufe nur 10 % der Energie in Biomasse der nächsten Stufe überführt. Die Produzenten speichern 20 000 kJ. Wie viel kJ stehen auf der dritten Konsumentenstufe zur Verfügung?',
    20,
    'kJ',
    '20 000 · 0,1 · 0,1 · 0,1 = 20',
    'Der Faktor 0,1 wird auf jedem Übergang angewendet, hier dreimal.',
    'Die Energieübertragung zwischen Stufen ist klein, weil ein Teil der Nahrung nicht aufgenommen, ein Teil ausgeschieden und der Großteil veratmet wird. Die Zahl 10 % ist ein grober Näherungswert.',
  ),
  vn.calc(
    'energie~zehn-b',
    'Die Produzenten speichern 20 000 kJ. In dieser Aufgabe geben die Primärkonsumenten 10 % der Energie weiter. Wie viel kJ gehen auf diesem ersten Übergang für die Nahrungskette verloren?',
    18000,
    'kJ',
    '20 000 − 2 000 = 18 000',
    'Zuerst wird die weitergegebene Energie berechnet, dann die Differenz zum Ausgangswert gebildet.',
    'Der Energieverlust entsteht vor allem durch Atmung, Wärmeabgabe, nicht gefressene Pflanzenteile und Ausscheidungen. Die Pyramide der Energie wird deshalb nach oben immer schmaler.',
  ),
  vn.calc(
    'anreicherung',
    'Ein nicht abbaubarer Giftstoff reichert sich in dieser Aufgabe mit jeder Stufe der Nahrungskette um das Zehnfache an. Algen enthalten 0,02 mg je kg. Wie hoch ist die Konzentration in einem Raubfisch der vierten Stufe (Algen, Zooplankton, Kleinfisch, Raubfisch)?',
    20,
    'mg je kg',
    '0,02 · 10 · 10 · 10 = 20',
    'Zwischen Algen und Raubfisch liegen drei Übergänge, bei denen jeweils verzehnfacht wird.',
    'Stoffe, die fettlöslich und schwer abbaubar sind, verbleiben im Körper der Beute und gelangen so in den Fresser. Am Ende der Kette treten deshalb die höchsten Konzentrationen auf.',
  ),
  vn.curve(
    'co2-jahresgang',
    'Die CO₂-Konzentration der Luft wird auf der Nordhalbkugel seit Jahrzehnten gemessen. Pflanzen und Zersetzer beeinflussen sie im Jahresverlauf unterschiedlich stark.',
    {
      question:
        'Zeichne den Jahresgang der CO₂-Konzentration an einer Messstation der Nordhalbkugel. In dieser Aufgabe liegt das Maximum im Mai (Monat 5), das Minimum im Oktober (Monat 10).',
      xAxis: { min: 1, max: 12, step: 1, label: 'Monat (1 = Januar)' },
      yAxis: { min: 416, max: 424, step: 2, label: 'CO₂ in ppm' },
      sample: samples(keeling, 1, 12, 44),
      features: [
        { type: 'maximum', x: 5, tol: 1.5 },
        { type: 'minimum', x: 10, tol: 1.5 },
      ],
      solution: 'Hochpunkt im Mai, Tiefpunkt im Oktober, danach wieder Anstieg.',
      explanation: 'Im Sommerhalbjahr überwiegt die Fotosynthese der Landpflanzen, im Winterhalbjahr die Atmung und Zersetzung.',
    },
  ),
  vn.curve(
    'raeuber-beute',
    'Räuber und Beute beeinflussen sich gegenseitig. Dadurch schwanken beide Bestände regelmäßig, aber zeitlich versetzt.',
    {
      question:
        'Die Zahl der Beutetiere (graue Kurve) schwankt wie angegeben. Zeichne die Zahl der Räuber, die sich ausschließlich von dieser Beute ernähren. In dieser Aufgabe folgt der Räuberbestand dem Beutebestand um etwa ein Viertel der Periodendauer.',
      xAxis: { min: 0, max: 20, step: 2, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Zahl der Tiere (relativ)' },
      target: { type: 'samples', points: samples(raeuber, 0, 20, 60) },
      tolerance: { abs: 14 },
      xTolerance: 0.06,
      background: { curves: [{ points: samples(beute, 0, 20, 60), label: 'Beute' }] },
      features: [{ type: 'extremaCount', kind: 'max', count: 2 }],
      solution: 'Wellenkurve mit Maxima bei etwa 5 und 15 Jahren, jeweils nach den Maxima der Beute.',
      explanation: 'Viele Beutetiere fördern die Vermehrung der Räuber, deren Zunahme dann den Beutebestand wieder senkt.',
    },
  ),
  vn.cause(
    'eingriff',
    'Welche Folge hat der Eingriff in den Stoffkreislauf? Ordne jeder Ursache die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Verbrennung fossiler Brennstoffe', 'Lange gespeicherter Kohlenstoff gelangt als CO₂ zusätzlich in die Atmosphäre'],
      ['Rodung großer Waldflächen', 'Weniger CO₂ wird durch Fotosynthese gebunden, gespeicherter Kohlenstoff wird freigesetzt'],
      ['Überdüngung von Feldern mit Nitrat und Phosphat', 'Gewässer werden mit Nährstoffen angereichert, Algen vermehren sich stark'],
    ],
    ['Der Sauerstoffgehalt der Atmosphäre halbiert sich innerhalb weniger Tage'],
    'Stoffkreisläufe werden gestört, wenn Stoffe schneller freigesetzt als gebunden werden. Die Folgen betreffen meist mehrere Ökosysteme.',
    'Menschliche Eingriffe verändern die Stoffflüsse zwischen Atmosphäre, Boden, Wasser und Lebewesen. Besonders betroffen sind der Kohlenstoff-, der Stickstoff- und der Phosphorkreislauf.',
  ),
  vn.sort(
    'c-weg',
    'Ordne den Weg eines Kohlenstoffatoms vom CO₂ der Luft bis zur Rückkehr in die Luft.',
    [
      'Ein CO₂-Molekül gelangt durch eine Spaltöffnung in das Blatt',
      'Es wird bei der Fotosynthese in Glucose eingebaut',
      'Die Pflanze wird von einer Raupe gefressen',
      'Die Raupe baut die Glucose in der Zellatmung ab',
      'Das Kohlenstoffatom verlässt die Raupe wieder als CO₂',
    ],
    'Der Kohlenstoff wird durch Fotosynthese in organische Stoffe eingebaut und durch Atmung wieder in anorganische Form überführt.',
    'Atome bleiben beim Durchlaufen der Nahrungskette erhalten, ihre Verbindungen werden aber umgebaut. Auf diese Weise sind Lebewesen über ihren Stoffwechsel an die Atmosphäre gekoppelt.',
  ),
  vn.match(
    'n-bakterien',
    'Ordne den Bakterien ihre Rolle im Stickstoffkreislauf zu. Eine Rolle passt zu keiner Gruppe.',
    ['Knöllchenbakterien (Rhizobien)', 'Nitrosomonas', 'Nitrobacter', 'Denitrifizierende Bakterien'],
    [
      'Binden Luftstickstoff in Wurzelknöllchen und liefern Ammonium',
      'Oxidieren Ammonium zu Nitrit',
      'Oxidieren Nitrit zu Nitrat',
      'Setzen Nitrat unter Sauerstoffmangel zu N₂ um',
    ],
    'Zersetzen Cellulose im Pansen von Rindern',
    'Jede Gruppe führt einen Schritt des Stickstoffkreislaufs aus. Das Zersetzen von Cellulose im Pansen ist Aufgabe anderer Mikroorganismen.',
    'Pflanzen nehmen Stickstoff überwiegend als Nitrat oder Ammonium auf. Mikroorganismen führen die einzelnen Umwandlungen zwischen den Stickstoffformen aus.',
  ),
  vn.text(
    'rollen~destruent',
    'Wie heißen Lebewesen, die tote organische Substanz abbauen und dabei anorganische Stoffe freisetzen? Gib einen Begriff ein.',
    ['Destruenten', 'Destruent', 'Zersetzer', 'Reduzenten', 'Mineralisierer'],
    'Destruenten',
    'Pilze und Bakterien bauen Laub, Kadaver und Ausscheidungen ab. Die freigesetzten Mineralstoffe stehen den Pflanzen wieder zur Verfügung.',
    'Sie schließen den Stoffkreislauf zwischen Produzenten und Konsumenten. Ohne sie würden Nährstoffe in toter Biomasse festgelegt bleiben.',
  ),
  vn.multi(
    'energie~aussagen',
    'Welche Aussagen zu Stoff- und Energiefluss im Ökosystem sind richtig? Wähle alle zutreffenden aus.',
    [
      'Ein Ökosystem ist für Energie offen und für Stoffe weitgehend geschlossen.',
      'Auf jeder Stufe der Nahrungskette wird ein großer Teil der Energie als Wärme abgegeben.',
    ],
    [
      'Energie kreist wie Kohlenstoff zwischen Produzenten und Destruenten immer wieder von Neuem.',
      'Die Biomasse der Konsumenten ist stets größer als die der Produzenten.',
      'Pilze und Bakterien gewinnen ihre Energie überwiegend aus dem Sonnenlicht.',
    ],
    'Energie wird nicht wiederverwendet, sondern fließt durch das System. Destruenten nutzen die chemische Energie toter Biomasse.',
    'Die Sonne ist die Energiequelle fast aller Ökosysteme. Die Zersetzer machen Stoffe aus toter Biomasse wieder verfügbar.',
  ),
  vn.cloze(
    'energie~cloze',
    'Ergänze die Lücken zum Energiefluss.',
    'Die Energie des Sonnenlichts wird von ___ in chemische Energie umgewandelt. Beim Fressen wird nur ein kleiner Teil weitergegeben; der Rest geht als ___ verloren.',
    [['Produzenten', 'Pflanzen', 'Autotrophen', 'Algen'], ['Wärme']],
    'Produzenten legen Lichtenergie in organischen Stoffen fest. Bei jeder Umwandlung entsteht Wärme.',
    'Der Energiefluss verläuft in einer Richtung von der Sonne über die Trophiestufen. Bei jeder Umwandlung geht nutzbare Energie verloren.',
  ),
  vn.mc(
    'biomasse',
    'Eine Biomassepyramide eines Ozeans zeigt zeitweise mehr Zooplankton als Phytoplankton. Wie lässt sich das erklären?',
    'Das Phytoplankton vermehrt sich schnell und wird laufend gefressen, der Bestand bleibt klein.',
    [
      'Zooplankton betreibt selbst Fotosynthese und ist deshalb nicht auf Phytoplankton angewiesen.',
      'Phytoplankton bildet keine Biomasse, sondern nur Sauerstoff und Wärme.',
      'Die Energiepyramide kann niemals schmaler werden, daher ist die Messung sicher fehlerhaft.',
    ],
    'Der Bestand zu einem Zeitpunkt sagt wenig über die Produktion aus. Eine schnelle Neubildung kann einen kleinen Bestand dennoch ausreichend versorgen.',
    'Biomassepyramiden zeigen den Bestand zu einem Zeitpunkt, Energiepyramiden den Fluss über eine Zeitspanne. Beide können sich im Ozean deutlich unterscheiden.',
  ),
)


// ═══ lb5 Foto-/Chemosynthese, Atmung und Gärung vernetzen (leeres Thema, neu gebaut) ═══

const sv = bank('ergD', 'stoffvgl', 'Wikipedia: Stoffwechsel', 'https://de.wikipedia.org/wiki/Stoffwechsel')

const nettoCo2 = (h: number): number => -1.5 + 9 * Math.exp(-(((h - 13) / 4.2) ** 2))

const STOFFWECHSEL_VGL = gen(
  sv.classify(
    'matrix',
    'Zu welchem Stoffwechselweg gehört die Aussage? Ordne zu.',
    ['Fotosynthese', 'Zellatmung', 'Alkoholische Gärung', 'Chemosynthese'],
    [
      ['Wasser wird gespalten, Sauerstoff wird frei', 0],
      ['Lichtenergie wird in chemische Energie überführt', 0],
      ['Elektronen wandern über eine Transportkette zu Sauerstoff', 1],
      ['Der Abbau findet überwiegend in der Matrix und an der inneren Mitochondrienmembran statt', 1],
      ['NAD⁺ wird durch Reduktion von Acetaldehyd regeneriert', 2],
      ['Ethanol und CO₂ entstehen aus Pyruvat', 2],
      ['Schwefelwasserstoff wird oxidiert, die Energie dient der CO₂-Fixierung', 3],
      ['Nitrifizierende Bakterien gewinnen Energie aus Ammonium', 3],
    ],
    'Die Wege lassen sich nach Energiequelle, Elektronenspender und Elektronenakzeptor unterscheiden. Alle vier Wege sind Redoxprozesse mit Elektronenübertragung.',
    'Stoffwechselwege lassen sich nach der Quelle der Energie und der Art der Elektronenübertragung vergleichen. Ein solcher Vergleich ordnet die Einzelkenntnisse in ein Gesamtbild.',
  ),
  sv.classify(
    'trophie',
    'Wie gewinnt der Organismus Energie und Kohlenstoff? Ordne zu.',
    ['Photoautotroph', 'Chemoautotroph', 'Chemoheterotroph'],
    [
      ['Buche', 0],
      ['Cyanobakterium', 0],
      ['Schwefeloxidierendes Bakterium an einer Tiefsee-Quelle', 1],
      ['Nitrosomonas', 1],
      ['Mensch', 2],
      ['Bäckerhefe', 2],
    ],
    'Der erste Wortteil gibt die Energiequelle an, der zweite die Kohlenstoffquelle. Chemotrophe nutzen chemische Energie, Heterotrophe organische Stoffe als Kohlenstoffquelle.',
    'Autotrophe bauen aus anorganischen Stoffen organische auf, heterotrophe sind auf organische Nahrung angewiesen. Die Energiequelle kann Licht oder die Oxidation chemischer Verbindungen sein.',
  ),
  sv.classify(
    'chemiosmose~klass',
    'Gilt die Aussage für das Mitochondrium, den Chloroplasten oder für beide? Ordne zu.',
    ['Mitochondrium', 'Chloroplast', 'Beide'],
    [
      ['Protonen werden in den Intermembranraum gepumpt', 0],
      ['Die Elektronen stammen aus dem Abbau von NADH', 0],
      ['Protonen werden in das Thylakoidlumen gepumpt', 1],
      ['Die Elektronen stammen aus der Spaltung von Wasser', 1],
      ['Eine ATP-Synthase nutzt den Protonengradienten', 2],
      ['Enthält eine eigene ringförmige DNA', 2],
    ],
    'Das Grundprinzip ist in beiden Organellen gleich, nur Quelle der Elektronen und Lage des Gradienten unterscheiden sich. Die Ähnlichkeit ist ein Hinweis auf gemeinsame Herkunft.',
    'Die ATP-Bildung durch einen Protonengradienten wurde von Peter Mitchell als chemiosmotische Theorie formuliert. Sie gilt für Zellatmung, Fotosynthese und auch viele Bakterien.',
  ),
  sv.classify(
    'sauerstoff-typ',
    'Wie verhält sich der Organismus zu Sauerstoff? Ordne zu.',
    ['Obligat aerob', 'Obligat anaerob', 'Fakultativ anaerob'],
    [
      ['Pseudomonas aeruginosa', 0],
      ['Micrococcus luteus', 0],
      ['Clostridium botulinum', 1],
      ['Methanosarcina', 1],
      ['Escherichia coli', 2],
      ['Bäckerhefe', 2],
    ],
    'Obligat aerobe Organismen sind auf Sauerstoff angewiesen, obligat anaerobe werden durch ihn geschädigt, fakultativ anaerobe stellen ihren Stoffwechsel um.',
    'Der Zugang zu Sauerstoff entscheidet, welche Stoffwechselwege ein Organismus nutzen kann. Fakultativ anaerobe Organismen wechseln zwischen Atmung und Gärung.',
  ),
  sv.calc(
    'masse-co2',
    'Bei der Zellatmung entstehen aus 1 mol Glucose 6 mol CO₂. In dieser Aufgabe gilt: Glucose 180 g/mol, CO₂ 44 g/mol. Wie viel g CO₂ entstehen beim vollständigen Abbau von 9 g Glucose?',
    13.2,
    'g',
    '9 g : 180 g/mol = 0,05 mol; 0,05 mol · 6 = 0,3 mol; 0,3 mol · 44 g/mol = 13,2 g',
    'Die Stoffmenge der Glucose wird mit dem Verhältnis 1 : 6 auf CO₂ umgerechnet, danach in Masse.',
    'Die Reaktionsgleichung liefert das Stoffmengenverhältnis aller Reaktionspartner. Mit der molaren Masse lassen sich daraus Massen berechnen.',
    0.05,
  ),
  sv.calc(
    'rq',
    'Eine Zellkultur nimmt in einer Stunde 12 mmol O₂ auf und gibt 8,4 mmol CO₂ ab. Wie groß ist der Respiratorische Quotient (RQ = CO₂ : O₂)?',
    0.7,
    '',
    '8,4 : 12 = 0,7',
    'Der Quotient wird aus abgegebenem CO₂ und aufgenommenem O₂ gebildet.',
    'Der Respiratorische Quotient zeigt, welcher Nährstoff veratmet wird. Kohlenhydrate liefern etwa 1,0, Fette etwa 0,7 und Proteine etwa 0,8.',
    0.01,
  ),
  sv.calc(
    'o2-glucose',
    'Bei der Fotosynthese entstehen aus 6 CO₂ und 6 H₂O ein Molekül Glucose und 6 Moleküle O₂. Wie viel mol O₂ entstehen, wenn 0,25 mol Glucose gebildet werden?',
    1.5,
    'mol',
    '0,25 mol · 6 = 1,5 mol',
    'Das Stoffmengenverhältnis Glucose zu Sauerstoff beträgt 1 : 6.',
    'Aus der Reaktionsgleichung lassen sich Stoffmengen aller Beteiligten ableiten. Die Summengleichung fasst viele Teilschritte zusammen.',
    0.01,
  ),
  sv.cause(
    'hemmstoffe',
    'Was geschieht, wenn der Hemmstoff eingesetzt wird? Ordne jeder Ursache die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Cyanid hemmt die Cytochrom-c-Oxidase der Atmungskette', 'Die Atmung bricht zusammen, die Zelle gewinnt ATP nur noch durch Glykolyse und Gärung'],
      ['DCMU blockiert den Elektronentransport am Photosystem II', 'Die Lichtreaktion bricht ab, NADPH und ATP fehlen dem Calvin-Zyklus'],
      ['Ein Entkoppler macht die innere Mitochondrienmembran für Protonen durchlässig', 'Der Protonengradient bricht zusammen, die ATP-Bildung sinkt und Wärme wird frei'],
    ],
    ['Die Glykolyse läuft ausschließlich im Zellkern weiter'],
    'Hemmstoffe greifen an einzelnen Schritten ein und zeigen so, wie die Wege zusammenhängen. Sie werden in Experimenten genutzt, um Teilreaktionen zu untersuchen.',
    'Gifte und Hemmstoffe sind in der Forschung wertvolle Werkzeuge. Der Ort der Hemmung lässt sich über die Folgen für Stoffe und Gradienten erschließen.',
  ),
  sv.match(
    'ort~match',
    'Ordne jedem Ort in der Zelle den Prozess zu, der dort abläuft. Ein Prozess passt zu keinem Ort.',
    ['Thylakoidmembran', 'Stroma des Chloroplasten', 'Innere Mitochondrienmembran', 'Mitochondrienmatrix'],
    ['Lichtreaktion', 'Calvin-Zyklus', 'Atmungskette', 'Citratzyklus'],
    'Glykolyse',
    'Die Glykolyse läuft im Cytoplasma ab und gehört deshalb zu keinem der vier Orte.',
    'Die Aufteilung der Reaktionen auf verschiedene Orte der Zelle ist ein Beispiel für Kompartimentierung. Dadurch laufen Teilschritte unter jeweils günstigen Bedingungen ab.',
  ),
  sv.sort(
    'ort~sort',
    'Ordne die Teilprozesse des vollständigen Glucoseabbaus in der Reihenfolge ihres Ablaufs.',
    [
      'Glykolyse im Cytoplasma',
      'Oxidative Decarboxylierung des Pyruvats',
      'Citratzyklus in der Matrix',
      'Atmungskette an der inneren Mitochondrienmembran',
    ],
    'Auf die Glykolyse folgt der Transport des Pyruvats in das Mitochondrium, dann der Abbau der Acetylgruppe und zuletzt die Atmungskette mit der ATP-Synthase.',
    'Die Teilprozesse sind über Stoffe und Elektronenüberträger eng verbunden. Ihr Zusammenspiel erklärt die hohe Energieausbeute bei Sauerstoffzufuhr.',
  ),
  sv.curve(
    'netto-co2',
    'Ein Laubblatt atmet ständig, betreibt aber nur bei Licht Fotosynthese. Die Netto-CO₂-Aufnahme ist die Differenz aus beiden Vorgängen.',
    {
      question:
        'Zeichne die Netto-CO₂-Aufnahme eines Blattes an einem klaren Sommertag über 24 Stunden. Positive Werte bedeuten Aufnahme, negative Abgabe. In dieser Aufgabe erreicht die Kurve mittags ihr Maximum.',
      xAxis: { min: 0, max: 24, step: 3, label: 'Uhrzeit in h' },
      yAxis: { min: -2, max: 8, step: 2, label: 'Netto-CO₂-Aufnahme' },
      sample: samples(nettoCo2, 0, 24, 48),
      features: [
        { type: 'maximum', x: 13, tol: 3 },
        { type: 'startsAt', y: -1.5, tol: 1.2 },
        { type: 'endsAt', y: -1.5, tol: 1.2 },
      ],
      solution: 'Nachts negative Werte, tagsüber ein Hochpunkt, abends wieder negative Werte.',
      explanation: 'Nachts atmet das Blatt nur und gibt CO₂ ab. Bei Licht übersteigt die Fotosynthese die Atmung und die Bilanz wird positiv.',
    },
  ),
  sv.mc(
    'kompensation',
    'Was gilt am Lichtkompensationspunkt eines Blattes?',
    'Die CO₂-Aufnahme durch Fotosynthese ist so groß wie die CO₂-Abgabe durch Atmung.',
    [
      'Die Atmung steht still, sodass nur noch Fotosynthese stattfindet und CO₂ gebunden wird.',
      'Die Fotosynthese erreicht ihr Maximum und kann durch mehr Licht nicht mehr gesteigert werden.',
      'Das Blatt nimmt kein Wasser mehr auf, sodass es zu einem Stillstand der Spaltöffnungen kommt.',
    ],
    'Unterhalb des Punktes verbraucht die Pflanze mehr Stoffe, als sie aufbaut. Oberhalb entsteht ein Überschuss für Wachstum und Speicherung.',
    'Der Kompensationspunkt hängt von der Lichtintensität und der Pflanzenart ab. Schattenpflanzen erreichen ihn bereits bei geringeren Lichtstärken als Sonnenpflanzen.',
  ),
  sv.mc(
    'roehrenwurm',
    'Röhrenwürmer an Hydrothermalquellen der Tiefsee besitzen keinen Darm. Wie decken sie ihren Energiebedarf?',
    'Symbiotische Bakterien in ihrem Gewebe oxidieren Schwefelwasserstoff und stellen organische Stoffe bereit.',
    [
      'Sie nutzen das schwache Licht der heißen Quellen für Fotosynthese in ihrer Haut.',
      'Sie filtrieren Plankton aus dem Wasser und verdauen es in ihrer Leibeshöhle.',
      'Sie gewinnen Energie durch Gärung von Zucker, den die Meeresströmung heranbringt.',
    ],
    'Die Tiere leben in einer Lebensgemeinschaft mit Bakterien. Diese verwenden chemische Energie statt Licht für den Aufbau organischer Stoffe.',
    'An Hydrothermalquellen beruht die Nahrungskette auf Chemosynthese. Sonnenlicht erreicht diese Tiefen nicht.',
  ),
  sv.text(
    'chemiosmose~text',
    'Wie heißt das Prinzip, bei dem ein Protonengradient über einer Membran zur Bildung von ATP genutzt wird? Gib den Fachbegriff ein.',
    ['Chemiosmose', 'chemiosmotische ATP-Bildung', 'chemiosmotische Phosphorylierung', 'chemiosmotische Kopplung'],
    'Chemiosmose',
    'Die ATP-Synthase nutzt den Rückfluss der Protonen entlang ihres Gradienten. Dabei wird ADP zu ATP phosphoryliert.',
    'Das Prinzip ist in Mitochondrien, Chloroplasten und vielen Bakterien verwirklicht. Es gehört zu den grundlegenden Mechanismen der Energieumwandlung in Zellen.',
  ),
  sv.multi(
    'vergleich-aussagen',
    'Welche Aussagen vergleichen Fotosynthese und Zellatmung richtig? Wähle alle zutreffenden aus.',
    [
      'Beide Prozesse nutzen eine Elektronentransportkette und eine ATP-Synthase.',
      'Beide Prozesse sind Redoxreaktionen, bei denen Elektronen weitergegeben werden.',
    ],
    [
      'Die Atmung läuft nur nachts, die Fotosynthese nur tagsüber ab.',
      'Bei beiden Prozessen entsteht Sauerstoff als Nebenprodukt.',
      'Bei beiden Prozessen wird Lichtenergie in chemische Energie überführt.',
    ],
    'Pflanzen atmen auch bei Licht. Sauerstoff entsteht nur bei der Fotosynthese und wird bei der Atmung verbraucht.',
    'Atmung und Fotosynthese sind gegenläufige Prozesse mit ähnlichen Bausteinen. Sie sind über Stoffe und Energie zu einem Kreislauf der Biosphäre gekoppelt.',
  ),
  sv.cloze(
    'energie-cloze',
    'Ergänze die Lücken zur Energieumwandlung.',
    'Bei der Fotosynthese wird Lichtenergie in ___ Energie umgewandelt. Bei der Zellatmung wird diese Energie in ___ als universelle Energiewährung bereitgestellt.',
    [['chemische', 'chemischer'], ['ATP']],
    'Die Lichtenergie wird zunächst in energiereichen Verbindungen gespeichert und später in ATP umgesetzt.',
    'Energieumwandlungen in Lebewesen sind nie vollständig. Ein Teil wird stets als Wärme abgegeben.',
  ),
)

// ═══ lb5 Organisationsebenen vernetzen (leeres Thema, neu gebaut) ═══════════════════

const oe = bank('ergD', 'vernetzt', 'Wikipedia: Emergenz', 'https://de.wikipedia.org/wiki/Emergenz')

const ORGANISATIONSEBENEN = gen(
  oe.cause(
    'ebenen-kette',
    'Wie wirkt sich die Veränderung auf einer höheren Ebene aus? Ordne jeder Ursache die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Eine Punktmutation verändert das β-Globin (Sichelzellanämie)', 'Hämoglobin verklumpt, Erythrocyten verformen sich und der Sauerstofftransport des Organismus ist gestört'],
      ['Insulin bildende β-Zellen gehen zugrunde', 'Der Blutzuckerspiegel des Organismus bleibt dauerhaft erhöht'],
      ['Ein Resistenzgen liegt auf einem Plasmid einer Bakterienzelle', 'Unter Antibiotika setzen sich resistente Zellen in der Population durch'],
    ],
    ['Alle Zellen des Körpers verlieren ihre Zellmembran'],
    'Veränderungen auf molekularer oder zellulärer Ebene wirken sich auf die Ebene des Organismus oder der Population aus. Dabei sind immer mehrere Ebenen beteiligt.',
    'Krankheiten und Anpassungen lassen sich über mehrere Ebenen hinweg erklären. Die Verknüpfung der Ebenen macht Ursache und Wirkung nachvollziehbar.',
  ),
  oe.classify(
    'richtung',
    'Wirkt der Vorgang von unten nach oben (kleine Ebene verändert große) oder von oben nach unten (Umwelt oder System verändert kleine Ebene)? Ordne zu.',
    ['Von unten nach oben', 'Von oben nach unten'],
    [
      ['Ein defekter Chloridkanal führt zu zähem Schleim in der Lunge', 0],
      ['Eine Mutation in einem Enzymgen verändert den Stoffwechsel des Organismus', 0],
      ['Eine Verletzung des Gewebes löst die Teilung benachbarter Zellen aus', 1],
      ['Dauerstress verändert über Hormone die Genaktivität in Zellen', 1],
      ['Ein Kälteeinbruch aktiviert Kälteschutzgene in Pflanzenzellen', 1],
      ['Defekte Insulinrezeptoren stören den Zuckerstoffwechsel des Organismus', 0],
    ],
    'Wirkungen laufen in beide Richtungen: Moleküle bestimmen den Organismus, und der Organismus und seine Umwelt bestimmen die Aktivität der Moleküle.',
    'Ebenen sind nicht abgeschlossen, sondern miteinander gekoppelt. Gene, Zellen, Organismen und Umwelt beeinflussen sich wechselseitig.',
  ),
  oe.text(
    'emergenz~text',
    'Ein Herz pumpt Blut, eine einzelne Herzmuskelzelle kann das nicht. Wie nennt man solche neuen Eigenschaften eines Systems, die in den einzelnen Teilen noch nicht vorhanden sind? Gib einen Begriff ein.',
    ['Emergenz', 'emergente Eigenschaften', 'emergente Eigenschaft', 'Systemeigenschaften'],
    'Emergenz',
    'Die Eigenschaft entsteht erst durch das Zusammenwirken der Teile und ihre Anordnung.',
    'Solche Eigenschaften erklären, warum sich Lebewesen nicht allein aus ihren Bausteinen verstehen lassen. Sie treten auf jeder Organisationsebene auf.',
  ),
  oe.mc(
    'emergenz~mc',
    'Welches Beispiel beschreibt eine emergente Eigenschaft?',
    'Das Pumpen des Herzens entsteht erst aus dem Zusammenspiel vieler Herzmuskelzellen.',
    [
      'Ein Enzym beschleunigt eine Reaktion schneller als ohne Katalysator.',
      'Eine Zelle teilt sich durch Mitose in zwei gleichartige Tochterzellen.',
      'Die Masse eines Gewebes ist die Summe der Massen aller seiner Zellen.',
    ],
    'Emergent ist eine Eigenschaft, die man aus der Summe der Einzelteile nicht ableiten kann. Eine Massensumme oder eine einfache Teilung sind dagegen Summeneffekte.',
    'Emergente Eigenschaften zeigen, dass das Ganze mehr als die Summe seiner Teile sein kann. Sie sind ein Grund, warum Systeme auf jeder Ebene eigens untersucht werden.',
  ),
  oe.classify(
    'emergenz~summe',
    'Ist die Eigenschaft die Summe der Eigenschaften der Teile oder eine emergente Eigenschaft des Systems? Ordne zu.',
    ['Summe der Teile', 'Emergente Eigenschaft'],
    [
      ['Gesamtmasse einer Leber aus den Massen ihrer Zellen', 0],
      ['Gesamtzahl der Mitochondrien in einem Muskel', 0],
      ['Gesamtzahl der Blätter eines Baumes', 0],
      ['Rhythmisches Pumpen des Herzens aus Erregungsbildung und Muskelzellen', 1],
      ['Gedächtnisbildung durch ein Netz aus Nervenzellen', 1],
      ['Schwarmverhalten eines Fischschwarms ohne Anführer', 1],
    ],
    'Summeneffekte lassen sich aus den Teilen berechnen. Bei emergenten Eigenschaften zählt die Wechselwirkung der Teile.',
    'Der Unterschied zwischen Summe und Emergenz hilft bei der Frage, ob ein Phänomen nur auf einer Ebene erklärbar ist. Emergenz entsteht durch Organisation und Wechselwirkung.',
  ),
  oe.sort(
    'gen-merkmal',
    'Ordne die Stationen vom Gen bis zum sichtbaren Merkmal einer Blüte.',
    [
      'Gen für ein Enzym der Farbstoffbildung (DNA)',
      'mRNA nach der Transkription',
      'Enzym nach der Translation',
      'Farbstoff in den Zellen der Blütenblätter',
      'Blütenfarbe des Organismus',
    ],
    'Die Information fließt von der DNA über RNA zum Protein und wirkt über dessen Aktivität auf den Stoffwechsel der Zelle.',
    'Zwischen Genotyp und Phänotyp liegen mehrere Ebenen. Auch Umweltfaktoren können unterwegs die Ausprägung beeinflussen.',
  ),
  oe.classify(
    'methoden',
    'Auf welcher Ebene setzt die Untersuchungsmethode an? Ordne zu.',
    ['Molekül und Organell', 'Zelle und Gewebe', 'Organ und Organismus', 'Population und Ökosystem'],
    [
      ['Gelelektrophorese von Proteinen', 0],
      ['Ultrazentrifugation zur Trennung von Organellen', 0],
      ['Mikroskopie angefärbter Dünnschnitte', 1],
      ['Zählen von Zellen in einer Zählkammer', 1],
      ['EEG-Ableitung am Kopf', 2],
      ['Ultraschalluntersuchung des Herzens', 2],
      ['Fang-Wiederfang-Methode', 3],
      ['Messen der Biomasse einer Waldfläche', 3],
    ],
    'Jede Methode erfasst Größen auf einer bestimmten Ebene. Für eine vollständige Erklärung werden oft Methoden mehrerer Ebenen kombiniert.',
    'Die Wahl der Untersuchungsmethode hängt vom Maßstab der Fragestellung ab. Erkenntnisse verschiedener Ebenen ergänzen sich zu einem Gesamtbild.',
  ),
  oe.calc(
    'fang~calc',
    'Im ersten Fang werden 50 Tiere markiert und freigelassen. Im zweiten Fang sind von 40 gefangenen Tieren 8 markiert. Wie groß ist die Population nach der Lincoln-Petersen-Methode?',
    250,
    'Tiere',
    '50 · 40 : 8 = 250',
    'Der Anteil markierter Tiere im zweiten Fang entspricht dem Anteil markierter Tiere in der Population.',
    'Die Methode schätzt die Größe einer Population, ohne alle Tiere zu zählen. Sie setzt voraus, dass sich markierte und unmarkierte Tiere durchmischen.',
  ),
  oe.calc(
    'dichte',
    'Auf einer Wiese von 25 m² werden 150 Schnecken gezählt. Wie groß ist die Populationsdichte in Tieren je m²?',
    6,
    'Tiere je m²',
    '150 : 25 = 6',
    'Die Dichte ist die Zahl der Individuen geteilt durch die Fläche.',
    'Die Populationsdichte ist ein wichtiges Merkmal einer Population. Sie hängt von Nahrung, Raum, Feinden und Krankheiten ab.',
  ),
  oe.multi(
    'fang~annahmen',
    'Welche Voraussetzungen gelten für die Fang-Wiederfang-Methode? Wähle alle zutreffenden aus.',
    [
      'Markierte Tiere mischen sich gleichmäßig unter die unmarkierten.',
      'Die Markierung schadet den Tieren nicht und geht nicht verloren.',
    ],
    [
      'Zwischen beiden Fängen werden viele neue Tiere geboren.',
      'Markierte Tiere werden häufiger gefangen als unmarkierte.',
      'Es wandern zwischen den Fängen viele Tiere ein und aus.',
    ],
    'Die Methode liefert nur dann gute Schätzwerte, wenn die Population zwischen den Fängen gleich bleibt und alle Tiere gleich fangbar sind.',
    'Populationsgrößen werden bei beweglichen Tieren meist geschätzt. Die Genauigkeit hängt von den Voraussetzungen und der Zahl der Fänge ab.',
  ),
  oe.img(
    'herz-klappen',
    'Das Herz ist ein Organ aus Muskel-, Binde- und Nervengewebe. Ordne die Herzklappen den markierten Nummern zu.',
    HEART_ASSET,
    ['seglinks', 'taschenao', 'segrechts', 'taschenla'],
    ['Venenklappe'],
    'Segelklappen liegen zwischen Vorhof und Kammer, Taschenklappen (Aorten- und Pulmonalklappe) zwischen Kammer und Arterie. Sie bestimmen die Richtung des Blutstroms.',
    'Die Klappen sind ein Beispiel für Struktur und Funktion auf Organebene. Sie sorgen dafür, dass das Blut nur in eine Richtung strömt.',
  ),
  oe.cloze(
    'popoeko~cloze',
    'Ergänze die Lücken zu den Ebenen des Vielzellers.',
    'Alle Individuen einer Art in einem Gebiet bilden eine ___. Die Lebewesen und ihr unbelebter Lebensraum bilden gemeinsam ein ___.',
    [['Population'], ['Ökosystem', 'Oekosystem']],
    'Auf die Ebene des Organismus folgen Population und Ökosystem.',
    'Ökologische Ebenen sind eine Fortsetzung der Organisationsebenen des Organismus. Jede höhere Ebene besitzt eigene Gesetzmäßigkeiten.',
  ),
  oe.match(
    'wald~match',
    'Ordne jeder Ebene das passende Beispiel aus dem Laubblatt zu. Ein Beispiel passt zu keiner Ebene.',
    ['Molekül', 'Organell', 'Gewebe', 'Organ'],
    ['Chlorophyll', 'Chloroplast', 'Palisadengewebe', 'Laubblatt'],
    'Buchenwald als Lebensraum',
    'Chlorophyll ist ein Molekül, der Chloroplast ein Organell, das Palisadengewebe ein Gewebe und das Blatt ein Organ. Der Buchenwald ist ein Ökosystem.',
    'Das Laubblatt zeigt viele Ebenen auf engem Raum. Jede Ebene erfüllt Teilaufgaben der Fotosynthese.',
  ),
  oe.sort(
    'wald~sort',
    'Ordne die Beispiele vom kleinsten zum größten System.',
    [
      'Chlorophyllmolekül',
      'Chloroplast',
      'Palisadenzelle',
      'Palisadengewebe',
      'Laubblatt',
      'Rotbuche als Organismus',
      'Buchenbestand als Population',
    ],
    'Jedes Beispiel ist Teil des folgenden. So wird der Wald vom Molekül bis zur Population nachvollziehbar.',
    'Die Verschachtelung der Ebenen erlaubt es, einen Prozess auf verschiedenen Größenordnungen zu betrachten. Ein Prozess wie die Fotosynthese betrifft viele Ebenen.',
  ),
  oe.match(
    'regelung-ebenen',
    'Regelung kommt auf allen Ebenen vor. Ordne jeder Ebene das passende Beispiel zu. Ein Beispiel passt zu keiner Ebene.',
    ['Molekulare Ebene', 'Zelluläre Ebene', 'Ebene des Organismus', 'Ebene der Population'],
    [
      'Endprodukthemmung eines Enzyms',
      'Kontrollpunkte des Zellzyklus',
      'Regelung der Körpertemperatur',
      'Begrenzung der Dichte durch Nahrungsmangel',
    ],
    'Zufällige Schwankung ohne Rückwirkung auf die Ursache',
    'Alle Beispiele sind Rückkopplungen. Eine zufällige Schwankung ohne Rückwirkung ist keine Regelung.',
    'Das Prinzip der Rückkopplung verbindet die Ebenen. Es stabilisiert Systeme von Enzymen bis zu Populationen.',
  ),
  oe.text(
    'popoeko~bio',
    'Wie nennt man die Gesamtheit der Lebewesen eines Ökosystems, die miteinander in Beziehung stehen? Gib einen Begriff ein.',
    ['Biozönose', 'Biozoenose', 'Lebensgemeinschaft'],
    'Biozönose',
    'Sie umfasst Produzenten, Konsumenten und Destruenten. Zusammen mit dem Lebensraum bildet sie das Ökosystem.',
    'Ein Ökosystem besteht aus einem belebten und einem unbelebten Teil. Der unbelebte Teil wird als Biotop bezeichnet.',
  ),
)

// ═══ lb5 Systembiologie und Modelle (leeres Thema, neu gebaut) ═══════════════════════

const sb = bank('ergD', 'systembio', 'Wikipedia: Regelkreis', 'https://de.wikipedia.org/wiki/Regelkreis')

const blutzucker = (t: number): number => 90 + 55 * (t / 40) * Math.exp(1 - t / 40)
const thermostat = (t: number): number => 20 + 4 * Math.exp(-t / 12) * Math.cos((2 * Math.PI * t) / 10)
const logistisch = (t: number): number => 100 / (1 + Math.exp(-0.8 * (t - 6)))

const SYSTEMBIOLOGIE = gen(
  sb.classify(
    'rk~klass',
    'Liegt eine negative oder eine positive Rückkopplung vor? Ordne zu.',
    ['Negative Rückkopplung', 'Positive Rückkopplung'],
    [
      ['Insulin senkt den Blutzucker und dämpft damit den Reiz zur Insulinausschüttung', 0],
      ['Schwitzen kühlt den Körper und verringert den Wärmereiz', 0],
      ['Das Endprodukt hemmt das erste Enzym seines Syntheseweges', 0],
      ['Der Natriumeinstrom öffnet weitere Natriumkanäle im Axon', 1],
      ['Oxytocin verstärkt Wehen, diese fördern weitere Oxytocinfreisetzung', 1],
      ['Aktivierte Gerinnungsfaktoren aktivieren weitere Faktoren', 1],
    ],
    'Bei negativer Rückkopplung wird die Abweichung ausgeglichen, bei positiver verstärkt sie sich selbst. Positive Rückkopplung führt meist zu einem raschen, begrenzten Vorgang.',
    'Rückkopplungen sind die Grundbausteine von Regelkreisen und Netzwerken. Sie halten Systeme stabil oder lösen gezielte Umschaltungen aus.',
  ),
  sb.match(
    'glieder',
    'Ordne jedem Glied des Regelkreises seine Aufgabe zu. Eine Aufgabe passt zu keinem Glied.',
    ['Sollwert', 'Fühler (Sensor)', 'Regler', 'Stellglied (Effektor)'],
    [
      'Gewünschter Wert der Regelgröße',
      'Misst den Istwert der Regelgröße',
      'Vergleicht Istwert und Sollwert und gibt ein Signal',
      'Führt die Gegenmaßnahme aus',
    ],
    'Äußere Einwirkung, die den Istwert verändert',
    'Die letzte Aufgabe beschreibt die Störgröße und nicht ein Glied des Regelkreises.',
    'Ein Regelkreis hält eine Größe trotz Störungen nahe einem Sollwert. In Lebewesen sind Rezeptoren, Zentren und Organe als Glieder beteiligt.',
  ),
  sb.sort(
    'temperatur-ablauf',
    'Ordne den Ablauf der Regelung der Körpertemperatur bei Kälte.',
    [
      'Die Außentemperatur sinkt (Störgröße)',
      'Die Körpertemperatur fällt unter den Sollwert',
      'Kälterezeptoren melden dies an den Hypothalamus',
      'Der Hypothalamus löst Gegenmaßnahmen aus',
      'Muskelzittern und verengte Hautgefäße erhöhen die Wärmebilanz',
      'Die Körpertemperatur steigt wieder zum Sollwert',
    ],
    'Eine Störung verändert die Regelgröße, der Fühler meldet, das Zentrum vergleicht und das Stellglied wirkt zurück. Das Ergebnis wirkt auf den Fühler zurück.',
    'Die Temperaturregelung ist ein klassisches Beispiel für einen Regelkreis. Der Sollwert des Menschen liegt bei etwa 37 °C.',
  ),
  sb.curve(
    'blutzucker',
    'Der Blutzuckerspiegel wird durch Insulin und Glucagon geregelt. Nach einer Mahlzeit steigt er an und sinkt durch die Regelung wieder.',
    {
      question:
        'Eine gesunde Person isst eine kohlenhydratreiche Mahlzeit. Zeichne den Verlauf des Blutzuckers über drei Stunden. Der Nüchternwert beträgt in dieser Aufgabe 90 mg je dl.',
      xAxis: { min: 0, max: 180, step: 30, label: 'Zeit in min' },
      yAxis: { min: 60, max: 160, step: 20, label: 'Blutzucker in mg/dl' },
      sample: samples(blutzucker, 0, 180, 60),
      features: [
        { type: 'maximum', x: 40, tol: 25 },
        { type: 'startsAt', y: 90, tol: 10 },
        { type: 'endsAt', y: 95, tol: 15 },
      ],
      solution: 'Anstieg auf einen Hochpunkt nach etwa 30 bis 60 Minuten, danach Rückkehr in die Nähe des Nüchternwerts.',
      explanation: 'Insulin fördert die Aufnahme und Speicherung von Glucose. Dadurch fällt der Blutzucker zurück zum Sollwert.',
    },
  ),
  sb.curve(
    'thermostat',
    'Ein Thermostat regelt die Raumtemperatur. Wird ein Raum durch Lüften abgekühlt, schwingt die Temperatur nach dem Einschalten der Heizung um den Sollwert und beruhigt sich.',
    {
      question:
        'Zeichne die Raumtemperatur nach dem Schließen des Fensters. Der Sollwert beträgt in dieser Aufgabe 20 °C, die Temperatur startet bei 24 °C und schwingt gedämpft um den Sollwert.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Zeit in min' },
      yAxis: { min: 14, max: 26, step: 2, label: 'Temperatur in °C' },
      sample: samples(thermostat, 0, 30, 90),
      features: [
        { type: 'startsAt', y: 24, tol: 1.5 },
        { type: 'approaches', y: 20, tol: 1.5, from: 22 },
        { type: 'minimum', x: 5, tol: 3 },
      ],
      solution: 'Abnahme unter den Sollwert, danach gedämpfte Schwingung, die sich 20 °C annähert.',
      explanation: 'Der Regler reagiert verzögert und überschießt dabei zunächst. Die Ausschläge werden mit der Zeit kleiner.',
    },
  ),
  sb.curve(
    'logistisch',
    'In einer Nährlösung vermehren sich Zellen zunächst fast ungehemmt, später begrenzt der Nährstoffmangel das Wachstum. Ein Modell beschreibt diesen Verlauf.',
    {
      question:
        'Zeichne die Zellzahl einer Hefekultur im geschlossenen Ansatz über 14 Stunden. In dieser Aufgabe beträgt die Kapazität 100 (relativ) und der Wendepunkt liegt bei etwa 6 Stunden.',
      xAxis: { min: 0, max: 14, step: 2, label: 'Zeit in h' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Zellzahl (relativ)' },
      sample: samples(logistisch, 0, 14, 56),
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 14 },
        { type: 'startsAt', y: 1, tol: 8 },
        { type: 'approaches', y: 98, tol: 8, from: 11 },
      ],
      solution: 'S-förmige Kurve mit langsamem Start, steilstem Anstieg bei etwa 6 Stunden und Sättigung bei 100.',
      explanation: 'Das Wachstum ist anfangs proportional zur Zellzahl und wird durch die begrenzte Kapazität abgebremst.',
    },
  ),
  sb.calc(
    'abweichung',
    'Der Sollwert des Blutzuckers beträgt in dieser Aufgabe 90 mg je dl. Nach einer Mahlzeit wird 144 mg je dl gemessen. Um wie viel Prozent liegt der Istwert über dem Sollwert?',
    60,
    '%',
    '(144 − 90) : 90 · 100 = 60 %',
    'Die Differenz wird auf den Sollwert bezogen und mit 100 multipliziert.',
    'Regelabweichungen werden absolut oder relativ angegeben. Der relative Wert erleichtert den Vergleich verschiedener Größen.',
  ),
  sb.calc(
    'modellwachstum',
    'Ein Modell nimmt an, dass sich eine Bakterienkultur alle 30 Minuten verdoppelt. Start sind 500 Zellen. Wie viele Zellen sagt das Modell nach 3 Stunden voraus?',
    32000,
    'Zellen',
    '3 h = 6 Verdopplungen; 500 · 2⁶ = 500 · 64 = 32 000',
    'Zuerst wird die Zahl der Verdopplungen bestimmt, dann der Startwert mit dem Faktor 2 hoch dieser Zahl multipliziert.',
    'Modelle liefern Vorhersagen, die an Messwerten geprüft werden. Das Verdopplungsmodell gilt nur, solange Nährstoffe nicht begrenzend wirken.',
  ),
  sb.mc(
    'modellrolle',
    'Welche Aussage über Modelle in der Biologie trifft zu?',
    'Ein Modell vereinfacht ein System so, dass sich Vorhersagen prüfen lassen, und wird bei Widerspruch zu Messdaten verbessert.',
    [
      'Ein Modell ist erst dann brauchbar, wenn es jedes Detail des Originals vollständig wiedergibt.',
      'Ein Modell, das einmal veröffentlicht wurde, gilt als endgültig bewiesen und bleibt unverändert.',
      'Ein Modell dient nur der Veranschaulichung und ermöglicht niemals Vorhersagen über das System.',
    ],
    'Modelle bilden einzelne Aspekte eines Systems ab. Ihre Aussagen gelten nur im Rahmen der Annahmen, die in das Modell eingehen.',
    'Modelle sind ein zentrales Werkzeug der Erkenntnisgewinnung. Sie werden durch Experimente überprüft und weiterentwickelt.',
  ),
  sb.mc(
    'systemansatz',
    'Welchen Vorteil bietet der systembiologische Ansatz gegenüber der Untersuchung einzelner Moleküle?',
    'Er erfasst das Zusammenwirken vieler Komponenten und sagt Eigenschaften des Gesamtsystems voraus.',
    [
      'Er macht Experimente überflüssig, weil Computer alle Ergebnisse sicher vorhersagen können.',
      'Er beschränkt sich auf ein einzelnes Gen, um dessen Wirkung möglichst genau zu bestimmen.',
      'Er ersetzt die Beobachtung lebender Zellen durch das Auswendiglernen bekannter Wege.',
    ],
    'Netzwerke aus Genen, Proteinen und Stoffwechselprodukten zeigen Eigenschaften, die erst im Zusammenspiel sichtbar werden. Dafür werden große Datenmengen und Modelle benötigt.',
    'Die Systembiologie verbindet Experimente mit mathematischen Modellen. Sie untersucht Netzwerke statt einzelner Bausteine.',
  ),
  sb.classify(
    'modellart',
    'Welche Art von Modell liegt vor? Ordne zu.',
    ['Gegenständliches Modell (Struktur)', 'Funktionsmodell (Experiment)', 'Mathematisches oder Computermodell'],
    [
      ['Kunststoffmodell der DNA-Doppelhelix', 0],
      ['Skelettmodell des Menschen', 0],
      ['Lungenmodell mit Glasglocke und Gummihäutchen', 1],
      ['Osmoseversuch mit Schweineblase und Zuckerlösung', 1],
      ['Differenzialgleichung der Räuber-Beute-Dynamik', 2],
      ['Computersimulation einer Epidemie', 2],
    ],
    'Gegenständliche Modelle zeigen Bau, Funktionsmodelle lassen Abläufe nachstellen und mathematische Modelle berechnen Verläufe.',
    'Modelle werden nach ihrem Zweck unterschieden. Jede Art hat Stärken und Grenzen und vereinfacht das Original.',
  ),
  sb.classify(
    'groessen',
    'Beim Blutzuckerregelkreis werden die Größen unterschieden. Ordne jedes Beispiel der passenden Größe zu.',
    ['Regelgröße', 'Stellgröße', 'Störgröße'],
    [
      ['Konzentration von Glucose im Blut', 0],
      ['Menge des ausgeschütteten Insulins', 1],
      ['Menge des ausgeschütteten Glucagons', 1],
      ['Zuckerreiche Mahlzeit', 2],
      ['Körperliche Arbeit mit hohem Glucoseverbrauch', 2],
    ],
    'Die Regelgröße ist die zu haltende Größe, die Stellgröße wirkt darauf ein, die Störgröße verändert sie von außen.',
    'Die Unterscheidung der Größen hilft, Regelkreise zu analysieren. Die gleiche Größe kann in einem anderen Regelkreis eine andere Rolle spielen.',
  ),
  sb.match(
    'hormone',
    'Ordne jedem Hormon seine Wirkung in der Regelung zu. Eine Wirkung passt zu keinem Hormon.',
    ['Insulin', 'Glucagon', 'Thyroxin', 'ADH'],
    [
      'Senkt den Blutzucker durch Aufnahme und Speicherung von Glucose',
      'Erhöht den Blutzucker durch Abbau von Glykogen in der Leber',
      'Steigert den Grundumsatz der Körperzellen',
      'Fördert die Rückresorption von Wasser in der Niere',
    ],
    'Senkt den Calciumspiegel im Blut',
    'Die letzte Wirkung gehört zu Calcitonin und passt zu keinem der vier Hormone.',
    'Hormone sind Stellglieder und Signalgeber in Regelkreisen. Antagonisten wie Insulin und Glucagon halten den Wert in einem schmalen Bereich.',
  ),
  sb.cause(
    'stoerung',
    'Was geschieht bei der Störung im Regelkreis? Ordne jeder Ursache die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Der Fühler fällt aus', 'Abweichungen werden nicht erkannt, der Istwert driftet'],
      ['Das Stellglied arbeitet zu schwach', 'Der Istwert wird nur langsam und unvollständig zurückgeführt'],
      ['Der Sollwert wird erhöht (Fieber)', 'Der Körper hält die Temperatur auf einem höheren Niveau'],
    ],
    ['Der Sollwert verschwindet und der Regelkreis arbeitet schneller'],
    'Jedes Glied des Regelkreises ist für die Stabilität wichtig. Veränderungen des Sollwerts verschieben das gehaltene Niveau.',
    'Fehler im Regelkreis erklären viele Krankheitsbilder. Fieber ist keine Fehlfunktion, sondern ein verstellter Sollwert.',
  ),
  sb.text(
    'homoeostase',
    'Wie nennt man die Aufrechterhaltung eines relativ konstanten inneren Milieus trotz wechselnder Außenbedingungen? Gib einen Begriff ein.',
    ['Homöostase', 'Homoeostase', 'Homöostasis', 'Fließgleichgewicht'],
    'Homöostase',
    'Dazu gehören die Regelung von Temperatur, Wasserhaushalt und Blutzucker. Sie beruht auf negativen Rückkopplungen.',
    'Ein konstantes inneres Milieu ist eine Voraussetzung für funktionierende Enzyme und Zellen. Es wird durch Regelkreise aufrechterhalten.',
  ),
  sb.cloze(
    'rk~cloze',
    'Ergänze die Lücken zur Rückkopplung.',
    'Bei einer ___ Rückkopplung verstärkt das Ergebnis den auslösenden Vorgang; bei einer ___ Rückkopplung schwächt es ihn ab.',
    [['positiven', 'positive'], ['negativen', 'negative']],
    'Negative Rückkopplung stabilisiert, positive Rückkopplung verstärkt einen Vorgang.',
    'Rückkopplungen sind in Zellen, Organismen und Ökosystemen verbreitet. Sie bestimmen, ob ein System stabil bleibt oder sich rasch verändert.',
  ),
)


export const BIOLOGIE_LK12_NEU_ERG_D_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk12-lb5-systematik__neu': SYSTEMATIK,
  'bi-lk12-lb5-ebenen': EBENEN,
  'bi-lk12-lb5-vernetzung': VERNETZUNG,
  'bi-lk12-lb5-stoffwechsel-vergleich': STOFFWECHSEL_VGL,
  'bi-lk12-lb5-organisationsebenen': ORGANISATIONSEBENEN,
  'bi-lk12-lb5-systembiologie': SYSTEMBIOLOGIE,
}


