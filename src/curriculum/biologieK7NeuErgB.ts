/**
 * Biologie K7 (Gymnasium Sachsen) — Ergänzung B: neue, handgeschriebene Aufgaben für
 * Lernbereich 3 (Ernährung, Verdauung und Ausscheidung), Lernbereich 4 (Stütz- und Bewegungssystem)
 * und die Wahlbereiche.
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Bilder: Skelett-Assets aus `anatomyAssets.ts`; Verdauungssystem und Harnsystem (Wikimedia Commons,
 * unbeschriftet, Quellen in `public/anatomy/ATTRIBUTION.md`); Atemweg-Tafel (K5-Asset, Nummern 1–4).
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
import { SKELETON_AXIAL_ASSET, SKELETON_UPPER_ASSET, type AnatomyAsset, type AnatomySlotDef } from './anatomyAssets'
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, textTask, stopwatchTask, valueTask } from './taskHelpers'
import { cdSamplesFromFunction, curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import type { StopwatchTaskInput } from './measureTaskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

/** Werkzeugkasten je Thema: `code` = kurzer Themenname für die Identitäten. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k7:ergB:${code}:${k}`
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
    /** Stoppuhr (ablesen): Zeit `value` in Sekunden. */
    stopRead:
      (k: string, w: string, input: Omit<StopwatchTaskInput, 'mode' | 'dedupeKey'>): Gen =>
      () => ({
        ...stopwatchTask({ ...input, mode: 'read', dedupeKey: id(k) }),
        fachwissen: fw(w),
        contentIds: [fact(k)],
      }),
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

const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

// ═══ Bildsätze ═══════════════════════════════════════════════════════════════

const sl = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): AnatomySlotDef => ({
  id,
  label,
  x,
  y,
  targetX,
  targetY,
  functionDe: '',
  wissen: '',
  concept: `bio:k7:ergB:bild:${id}`,
})

const DIGEST_ASSET: AnatomyAsset = {
  id: 'digestive-system-unlabeled',
  imageSrc: '/anatomy/digestive-system-unlabeled.svg',
  imageAlt: 'Verdauungssystem des Menschen von vorn (unbeschriftet)',
  attribution:
    'Mariana Ruiz (LadyofHats), Jmarchn: „Digestive system without labels“. Wikimedia Commons, Public Domain — ' +
    'https://commons.wikimedia.org/wiki/File:Digestive_system_without_labels.svg (Datei unverändert, Drop-Felder und Linien nur UI-Overlay)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Verdauungssystem',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Verdauungssystem',
  distractors: ['Niere', 'Lunge'],
  slots: [
    sl('mundhoehle', 'Mundhöhle', 90, 14, 43, 18),
    sl('speiseroehre', 'Speiseröhre', 90, 36, 51, 40),
    sl('leber', 'Leber', 9, 54, 31, 62),
    sl('magen', 'Magen', 91, 55, 75, 59.5),
    sl('bauchspeicheldruese', 'Bauchspeicheldrüse', 91, 69, 72.5, 62.9),
    sl('duenndarm', 'Dünndarm', 91, 85, 57, 84),
    sl('dickdarm', 'Dickdarm', 9, 84, 23.5, 80),
  ],
}

const URIN_ASSET: AnatomyAsset = {
  id: 'urinary-system-unlabeled',
  imageSrc: '/anatomy/urinary-system-unlabeled.jpg',
  imageAlt: 'Harnsystem des Menschen mit Nieren, Harnleitern und Harnblase (unbeschriftet)',
  attribution:
    'Andrewmeyerson: „Urinary System Large Unlabeled“. Wikimedia Commons, CC BY-SA 3.0 — ' +
    'https://creativecommons.org/licenses/by-sa/3.0/ · https://commons.wikimedia.org/wiki/File:Urinary_System_Large_Unlabeled.jpg ' +
    '(ShareAlike: Bearbeitungen unter gleicher/kompatibler Lizenz; Datei unverändert, Drop-Felder nur UI-Overlay)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Harnsystem',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Harnsystem',
  distractors: ['Milz', 'Dickdarm'],
  slots: [
    sl('niere', 'Niere', 92, 14, 76, 28.5),
    sl('harnleiter', 'Harnleiter', 8, 50, 37, 51.5),
    sl('harnblase', 'Harnblase', 8, 88, 44, 89.5),
    sl('harnroehre', 'Harnröhre', 92, 95, 49.2, 97),
    sl('hohlvene', 'Untere Hohlvene', 8, 33, 46.6, 44.5),
    sl('aorta', 'Bauchaorta', 92, 48, 53.6, 44.5),
  ],
}

const ATEM_ASSET: AnatomyAsset = {
  id: 'k7-atemweg',
  imageSrc: '/anatomy/saeuger-atemweg-schema.jpg',
  imageAlt: 'Atemwege mit Nummern 1 bis 4 (Nase bis Lungenbläschen)',
  attribution:
    'LadyofHats / Jmarchn: Respiratory system complete (no labels), Wikimedia Commons, ' +
    'CC BY-SA 3.0 — https://commons.wikimedia.org/wiki/File:Respiratory_system_complete_no_labels.svg ' +
    '(Nummern 1–4 als App-Overlay, keine inhaltliche Bildbearbeitung)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Atmungssystem',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Atmungssystem',
  distractors: ['Speiseröhre', 'Zwerchfell', 'Kehldeckel'],
  slots: [
    sl('nase', 'Nase', 8, 10, 18, 10),
    sl('luftroehre', 'Luftröhre', 8, 38, 48, 38),
    sl('bronchien', 'Bronchien', 8, 54, 36, 54),
    sl('alveolen', 'Lungenbläschen', 92, 18, 84, 18),
  ],
}

// ═══ lb3 Ernährung und Verdauung – Überblick ═════════════════════════════════

const e = bank('ern', 'Wikipedia: Ernährung', 'https://de.wikipedia.org/wiki/Ern%C3%A4hrung')

const ERNAEHRUNG = gen(
  e.classify(
    'hauptnaehrstoff',
    'Welcher Nährstoff steckt in diesen Lebensmitteln hauptsächlich? Ordne zu.',
    ['Kohlenhydrate', 'Fette', 'Eiweiße'],
    [
      ['Nudeln', 0],
      ['Olivenöl', 1],
      ['Magerquark', 2],
      ['Reis', 0],
      ['Butter', 1],
      ['Hähnchenbrust', 2],
    ],
    'Nudeln und Reis liefern vor allem Stärke, Öl und Butter bestehen überwiegend aus Fett, Quark und Hähnchenbrust enthalten viel Eiweiß.',
    'Fast jedes Lebensmittel enthält mehrere Nährstoffe in unterschiedlichen Anteilen. Man ordnet es nach dem Stoff ein, der am stärksten überwiegt.',
  ),
  e.match(
    'aufgabe-naehrstoffe',
    'Welche Hauptaufgabe hat der Nährstoff im Körper? Eine Aufgabe passt zu keinem der Nährstoffe.',
    ['Kohlenhydrate', 'Fette', 'Eiweiße'],
    [
      'Schnell verfügbarer Energielieferant',
      'Energiespeicher und Schutzpolster',
      'Baustoff für Muskeln und Zellen',
    ],
    'Regelt die Körpertemperatur durch Schwitzen',
    'Kohlenhydrate liefern rasch Energie, Fette dienen als Vorrat und Polster, Eiweiße bauen Körperzellen auf.',
    'Nährstoffe haben Aufgaben als Energielieferant, Baustoff oder Speicher. Manche Stoffe können mehrere dieser Aufgaben erfüllen.',
  ),
  e.calc(
    'energie-fruehstueck',
    'Ein Frühstück enthält in dieser Aufgabe 40 g Kohlenhydrate, 10 g Eiweiß und 10 g Fett. Rechne mit 17 kJ je g Kohlenhydrate, 17 kJ je g Eiweiß und 39 kJ je g Fett. Wie viel Energie liefert das Frühstück?',
    1240,
    'kJ',
    '40 · 17 + 10 · 17 + 10 · 39 = 1 240 kJ',
    'Kohlenhydrate: 680 kJ, Eiweiß: 170 kJ, Fett: 390 kJ. Die Summe ergibt 1 240 kJ.',
    'Der Energiegehalt eines Lebensmittels wird aus den Mengen seiner Nährstoffe berechnet. Die Angabe erfolgt in Kilojoule.',
  ),
  e.cause(
    'nachweis',
    'Welches Ergebnis zeigt der jeweilige Nachweis? Ordne zu. Ein Ergebnis bleibt übrig.',
    [
      ['Iod-Kaliumiodid-Lösung auf Kartoffelscheibe', 'Blauschwarze Färbung'],
      ['Speiseöl auf Filterpapier', 'Durchscheinender Fleck, der nicht trocknet'],
      ['Biuret-Reagenz in Eiweißlösung', 'Violette Färbung'],
    ],
    ['Aufschäumen mit vielen Gasblasen'],
    'Jeder Nährstoff lässt sich durch eine eigene Reaktion nachweisen. Die Färbung beziehungsweise der Fleck zeigt den Stoff an.',
    'Nachweisreaktionen sind einfache Versuche mit Farbumschlägen oder Flecken. Sie zeigen, welche Stoffe ein Lebensmittel enthält.',
  ),
  e.text(
    'staerke-gruppe',
    'Pflanzen speichern Stärke in Knollen und Samen. Zu welcher Nährstoffgruppe gehört Stärke?',
    ['Kohlenhydrate', 'Kohlenhydrat'],
    'Kohlenhydrate',
    'Stärke ist ein Kohlenhydrat, das aus vielen Zuckerbausteinen aufgebaut ist.',
    'Beim Verdauen wird Stärke in kleine Zuckerbausteine zerlegt. Erst diese Bausteine kann der Körper aufnehmen.',
  ),
  e.mc(
    'energiedichte',
    'Welcher Nährstoff liefert bei gleicher Masse die meiste Energie?',
    'Fett',
    ['Eiweiß', 'Kohlenhydrate', 'Alle drei liefern gleich viel'],
    'Ein Gramm Fett enthält etwa 39 kJ, ein Gramm Eiweiß oder Kohlenhydrate dagegen nur etwa 17 kJ.',
    'Der Energiegehalt eines Nährstoffs wird in Kilojoule angegeben. Er unterscheidet sich je nach Stoffgruppe deutlich.',
  ),
  e.multi(
    'ohne-energie',
    'Welche Stoffe in der Nahrung liefern dem Körper selbst keine Energie, sind aber wichtig?',
    ['Vitamine', 'Mineralstoffe', 'Ballaststoffe'],
    ['Stärke', 'Pflanzenöl', 'Traubenzucker'],
    'Vitamine, Mineralstoffe und Ballaststoffe sind Wirk- und Ergänzungsstoffe. Stärke, Öl und Traubenzucker sind Energielieferanten.',
    'Der Körper braucht diese Stoffe in kleinen Mengen für Steuerung und Aufbau. Sie werden nicht zur Energiegewinnung abgebaut.',
  ),
  e.sort(
    'stationen',
    'Ordne die Stationen der Nahrung im Körper von der Aufnahme bis zur Verwendung.',
    [
      'Aufnahme und Zerkleinern der Nahrung',
      'Chemische Zerlegung der Nährstoffe',
      'Aufnahme der Bausteine in das Blut',
      'Transport zu den Körperzellen',
    ],
    'Erst wird die Nahrung zerkleinert, dann in kleine Bausteine zerlegt. Das Blut bringt diese Bausteine zu den Zellen.',
    'Große Nährstoffmoleküle können die Darmwand nicht passieren. Darum müssen sie zuvor in kleine Bausteine zerlegt werden.',
  ),
  e.classify(
    'funktion-stoffe',
    'Wozu dient der Stoff im Körper? Ordne zu.',
    ['Baustoff', 'Betriebsstoff', 'Reservestoff'],
    [
      ['Eiweiße im Muskel', 0],
      ['Traubenzucker im Blut beim Laufen', 1],
      ['Fettgewebe als Vorrat unter der Haut', 2],
      ['Calcium in den Knochen', 0],
      ['Zucker, der in den Zellen verbrannt wird', 1],
    ],
    'Baustoffe bilden Körpersubstanz, Betriebsstoffe liefern die Energie für Vorgänge, Reservestoffe werden für schlechte Zeiten gespeichert.',
    'Dieselben Stoffe können je nach Lage verschiedene Rollen spielen. Man unterscheidet, ob sie Körpersubstanz aufbauen, Energie liefern oder gespeichert werden.',
  ),
  e.calc(
    'wasser-banane',
    'Eine Banane besteht in dieser Aufgabe zu 75 % aus Wasser. Wie viel Wasser enthalten 200 g Banane?',
    150,
    'g',
    '200 g · 0,75 = 150 g',
    '75 % von 200 g sind 150 g. Frisches Obst besteht zu einem großen Teil aus Wasser.',
    'Wasser ist in fast allen Lebensmitteln enthalten, auch in solchen, die man nicht als flüssig empfindet. Der Körper selbst besteht zu mehr als der Hälfte aus Wasser.',
  ),
  e.match(
    'begriffe-wirkstoffe',
    'Ordne jedem Begriff die passende Beschreibung zu. Eine Beschreibung passt zu keinem Begriff.',
    ['Ballaststoffe', 'Mineralstoffe', 'Vitamine'],
    [
      'Unverdauliche Pflanzenfasern, die die Darmtätigkeit anregen',
      'Anorganische Stoffe wie Eisen oder Calcium',
      'Lebenswichtige Stoffe, die in sehr kleinen Mengen gebraucht werden',
    ],
    'Stoffe, die ausschließlich der Energiespeicherung im Fettgewebe dienen',
    'Ballaststoffe sind Fasern, Mineralstoffe sind Salze und Elemente, Vitamine sind kleine organische Wirkstoffe.',
    'Diese drei Stoffgruppen gehören nicht zu den Hauptnährstoffen. Dennoch führen Mangelerscheinungen schnell zu Krankheiten.',
  ),
  e.cause(
    'mangel-folge',
    'Welche Folge kann ein Mangel haben? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Mangel an Vitamin C', 'Zahnfleischbluten und schlechte Wundheilung'],
      ['Mangel an Eisen', 'Blutarmut mit Müdigkeit'],
      ['Mangel an Jod', 'Vergrößerung der Schilddrüse (Kropf)'],
      ['Mangel an Calcium', 'Weiche, brüchige Knochen'],
    ],
    ['Sofortiger Muskelzuwachs'],
    'Fehlt ein Wirk- oder Ergänzungsstoff dauerhaft, treten typische Mangelerscheinungen auf. Eine abwechslungsreiche Kost beugt vor.',
    'Der Körper kann viele dieser Stoffe nicht selbst herstellen. Er muss sie regelmäßig mit der Nahrung aufnehmen.',
  ),
  e.mc(
    'iod-test',
    'Ein Lebensmittel färbt sich nach Zugabe von Iod-Kaliumiodid-Lösung blauschwarz. Was enthält es vor allem?',
    'Stärke',
    ['Fett', 'Eiweiß', 'Traubenzucker'],
    'Die blauschwarze Färbung ist der Stärkenachweis. Fett und Eiweiß zeigen diese Reaktion nicht.',
    'Für jeden Nährstoff gibt es einen eigenen Nachweis. Dafür verwendet man eine gelbbraune Lösung, die bei Kontakt mit dem gesuchten Stoff ihre Farbe verändert.',
  ),
  e.cloze(
    'wirkstoffe-luecke',
    'Ergänze den fehlenden Begriff.',
    'Vitamine werden in sehr kleinen Mengen benötigt und gehören zu den ___ .',
    [['Wirkstoffen', 'Wirkstoffe', 'Ergänzungsstoffen']],
    'Vitamine zählen zu den Wirkstoffen, die Abläufe im Körper regeln.',
    'Vitamine liefern selbst keine Energie, steuern aber viele Vorgänge im Stoffwechsel. Die meisten kann der Körper nicht selbst bilden.',
  ),
  e.classify(
    'ernaehrungskreis',
    'Wie oft sollten diese Lebensmittel nach einer ausgewogenen Ernährung auf den Tisch? Ordne zu.',
    ['Reichlich', 'Mäßig', 'Sparsam'],
    [
      ['Gemüse und Salat', 0],
      ['Vollkornbrot', 0],
      ['Käse und Joghurt', 1],
      ['Fleisch und Wurst', 1],
      ['Süßigkeiten', 2],
      ['Süße Limonade', 2],
    ],
    'Pflanzliche Lebensmittel stehen im Vordergrund, tierische Produkte kommen in Maßen dazu, Zucker und Süßes sollen die Ausnahme bleiben.',
    'Ernährungskreis und Ernährungspyramide zeigen, in welchem Verhältnis man Lebensmittelgruppen essen soll. Sie sind Empfehlungen für eine gesunde Ernährung.',
  ),
)

// ═══ lb3 Nährstoffe und ausgewogene Ernährung ════════════════════════════════

const n = bank('nae', 'Wikipedia: Nährstoff', 'https://de.wikipedia.org/wiki/N%C3%A4hrstoff')

const NAEHRSTOFFE = gen(
  n.curve(
    'blutzucker',
    'Nach dem Essen gelangt Traubenzucker aus dem Darm ins Blut. Danach nehmen Körperzellen ihn auf, und der Wert pendelt sich wieder ein.',
    {
      question:
        'Ein Jugendlicher isst um 0 Uhr ein Frühstück mit viel Brot und Marmelade. In dieser Aufgabe liegt sein Blutzuckerwert vorher bei etwa 90 mg pro 100 ml und erreicht höchstens etwa 140 mg pro 100 ml. Zeichne den Verlauf über vier Stunden.',
      xAxis: { min: 0, max: 4, step: 0.5, label: 'Zeit nach der Mahlzeit in h' },
      yAxis: { min: 60, max: 160, step: 20, label: 'Blutzucker in mg/100 ml' },
      sample: [[0, 90], [0.5, 125], [0.8, 140], [1.5, 125], [2, 105], [3, 92], [4, 90]],
      features: [
        { type: 'startsAt', y: 90, tol: 12 },
        { type: 'maximum', x: 0.8, tol: 0.6 },
        { type: 'endsAt', y: 90, tol: 15 },
      ],
      solution: 'Der Wert steigt nach der Mahlzeit auf etwa 140, erreicht nach rund einer Stunde das Maximum und sinkt wieder auf etwa 90.',
      explanation: 'Zuerst gelangt viel Traubenzucker ins Blut. Hormone sorgen dann dafür, dass die Zellen ihn aufnehmen und der Wert absinkt.',
    },
  ),
  n.calc(
    'muesli-energie',
    'Auf einer Verpackung steht für 100 g Müsli: 60 g Kohlenhydrate, 10 g Eiweiß, 7 g Fett. Rechne mit 17 kJ je g Kohlenhydrate, 17 kJ je g Eiweiß und 39 kJ je g Fett. Wie viel Energie enthalten 100 g?',
    1463,
    'kJ',
    '60 · 17 + 10 · 17 + 7 · 39 = 1 463 kJ',
    'Kohlenhydrate liefern 1 020 kJ, Eiweiß 170 kJ und Fett 273 kJ. Zusammen sind das 1 463 kJ.',
    'Nährwerttabellen geben den Energiegehalt pro 100 g an. So lassen sich Lebensmittel unterschiedlicher Packungsgröße vergleichen.',
  ),
  n.calc(
    'tagesbedarf-anteil',
    'Ein Jugendlicher braucht in dieser Aufgabe am Tag etwa 9 500 kJ. Das Frühstück soll 25 % davon decken. Wie viel Energie soll das Frühstück liefern?',
    2375,
    'kJ',
    '9 500 kJ · 0,25 = 2 375 kJ',
    'Ein Viertel von 9 500 kJ sind 2 375 kJ.',
    'Der Energiebedarf hängt von Alter, Körpergröße und Aktivität ab. Man verteilt ihn sinnvoll auf mehrere Mahlzeiten über den Tag.',
  ),
  n.calc(
    'energiebilanz',
    'Ein Schüler nimmt an einem Tag 11 000 kJ auf und verbraucht 9 500 kJ. Um wie viel kJ übersteigt die Aufnahme den Verbrauch?',
    1500,
    'kJ',
    '11 000 kJ − 9 500 kJ = 1 500 kJ',
    'Die Differenz beträgt 1 500 kJ. Diese Energie speichert der Körper, wenn das dauerhaft so bleibt.',
    'Die Energiebilanz vergleicht Aufnahme und Verbrauch. Ist sie dauerhaft ausgeglichen, bleibt die Körpermasse etwa gleich.',
  ),
  n.cause(
    'wirkstoff-aufgabe',
    'Wozu braucht der Körper den Stoff? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Vitamin C', 'Stärkung der Abwehr und Wundheilung'],
      ['Calcium', 'Aufbau von Knochen und Zähnen'],
      ['Eisen', 'Sauerstofftransport im Blut'],
      ['Ballaststoffe', 'Anregung der Darmtätigkeit und Sättigung'],
    ],
    ['Bildung von Körperfett als Wärmeschutz'],
    'Jeder dieser Stoffe erfüllt eine eigene Aufgabe. Fehlt er, leidet die jeweilige Körperfunktion.',
    'Vitamine und Mineralstoffe werden in kleinen Mengen gebraucht. Ballaststoffe wirken im Darm, ohne selbst aufgenommen zu werden.',
  ),
  n.classify(
    'lebensmittel-wirkstoff',
    'In welchem Lebensmittel steckt viel von diesem Stoff? Ordne zu.',
    ['Vitamin C', 'Calcium', 'Ballaststoffe', 'Eisen'],
    [
      ['Orange', 0],
      ['Hartkäse', 1],
      ['Haferflocken', 2],
      ['Rinderleber', 3],
    ],
    'Zitrusfrüchte enthalten viel Vitamin C, Milchprodukte viel Calcium, Vollkorn viele Ballaststoffe und Leber viel Eisen.',
    'Mit abwechslungsreichen Lebensmitteln deckt man den Bedarf an Wirkstoffen am besten. Nahrungsergänzungsmittel sind meist nicht nötig.',
  ),
  n.mc(
    'wasser-aufgabe',
    'Welche Aufgabe hat Wasser im Körper?',
    'Lösungs- und Transportmittel für Stoffe',
    ['Lieferant von Energie für die Zellen', 'Baustoff für Eiweiße und Fette', 'Speicher für Körperfett und Vitamine'],
    'Im Wasser sind viele Stoffe gelöst, und das Blut transportiert sie. Energie liefert Wasser nicht.',
    'Ein Mensch braucht täglich etwa zwei bis drei Liter Wasser, davon einen Teil über feste Nahrung. Wasserverlust entsteht durch Harn, Schweiß und Atemluft.',
  ),
  n.multi(
    'gesunde-kost',
    'Welche Merkmale gehören zu einer gesunden, ausgewogenen Ernährung?',
    ['Abwechslungsreiche Lebensmittel', 'Viel Gemüse und Obst', 'Ausreichend Wasser trinken'],
    ['Möglichst ganz auf Fett verzichten', 'Mahlzeiten häufig auslassen'],
    'Gesund ist eine abwechslungsreiche Kost mit viel Pflanzlichem und genug Flüssigkeit. Fett wird in Maßen gebraucht, Mahlzeiten auszulassen hilft nicht.',
    'Keine einzelne Speise deckt alle Bedürfnisse des Körpers. Erst die Mischung ergibt die nötige Vielfalt an Nährstoffen.',
  ),
  n.text(
    'einheit-energie',
    'In welcher Einheit geben Nährwerttabellen heute den Energiegehalt von Lebensmitteln an? Schreibe das Kurzzeichen oder den Namen.',
    ['kJ', 'Kilojoule', 'kcal', 'Kilokalorie'],
    'kJ (Kilojoule); zusätzlich oft kcal',
    'Der Energiegehalt steht in Kilojoule, oft zusätzlich in Kilokalorien. 1 kcal entspricht etwa 4,2 kJ.',
    'Auf Verpackungen findet man meist beide Angaben nebeneinander. Die Werte beziehen sich in der Regel auf 100 g oder 100 ml.',
  ),
  n.sort(
    'energie-aufsteigend',
    'Ordne diese Lebensmittel nach ihrem Energiegehalt je 100 g, vom geringsten zum höchsten Wert (Angaben in dieser Aufgabe gegeben).',
    ['Gurke (etwa 60 kJ)', 'Apfel (etwa 230 kJ)', 'Vollkornbrot (etwa 1 000 kJ)', 'Butter (etwa 3 100 kJ)'],
    'Je mehr Wasser ein Lebensmittel enthält, desto weniger Energie hat es meist. Fettreiche Lebensmittel sind sehr energiereich.',
    'Beim Vergleich von Nährwerttabellen achtet man auf die Bezugsgröße. Gleiche Mengen sind nötig, damit der Vergleich gelingt.',
  ),
  n.cause(
    'bilanz-wirkung',
    'Was folgt aus dem Verhältnis von Aufnahme und Verbrauch von Energie? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Dauerhaft mehr Energie aufgenommen als verbraucht', 'Der Körper legt Fettreserven an'],
      ['Dauerhaft weniger Energie aufgenommen als verbraucht', 'Die Körpermasse nimmt ab'],
      ['Aufnahme und Verbrauch gleich groß', 'Die Körpermasse bleibt etwa gleich'],
    ],
    ['Überschüssige Energie wird als Schweiß ausgeschieden'],
    'Die Energiebilanz entscheidet, ob der Körper Masse aufbaut, abbaut oder hält. Überschüsse werden vor allem als Fett gespeichert.',
    'Der Körper verbraucht auch in Ruhe Energie, zum Beispiel für Herzschlag und Körperwärme. Bewegung erhöht den Verbrauch zusätzlich.',
  ),
  n.cloze(
    'grundumsatz',
    'Ergänze den fehlenden Begriff.',
    'Die Energie, die der Körper in völliger Ruhe für Herzschlag, Atmung und Wärme braucht, heißt ___ .',
    [['Grundumsatz']],
    'Dieser Energiebedarf in Ruhe wird Grundumsatz genannt.',
    'Dieser Energiebedarf hängt unter anderem von Körpergröße, Alter und Geschlecht ab. Der Gesamtbedarf liegt höher, weil Bewegung dazukommt.',
  ),
  n.classify(
    'verbrauch-hoch',
    'Ist der Energieverbrauch dabei eher hoch oder eher gering? Ordne zu.',
    ['Hoher Energieverbrauch', 'Geringer Energieverbrauch'],
    [
      ['Fußball spielen', 0],
      ['Treppen steigen', 0],
      ['Lesen auf dem Sofa', 1],
      ['Schlafen', 1],
      ['Schwimmen', 0],
    ],
    'Bewegungsintensive Tätigkeiten erhöhen den Verbrauch deutlich, ruhige Tätigkeiten kaum.',
    'Muskelarbeit braucht viel Energie und setzt Wärme frei. Deshalb wird dir beim Sport warm.',
  ),
  n.calc(
    'trinken-rest',
    'Ein Jugendlicher braucht in dieser Aufgabe 2,5 l Wasser am Tag. Seine Nahrung liefert 0,8 l. Wie viel muss er trinken?',
    1.7,
    'l',
    '2,5 l − 0,8 l = 1,7 l',
    'Die Nahrung deckt einen Teil des Wasserbedarfs. Den Rest von 1,7 l nimmt man als Getränk auf.',
    'Wer mehr schwitzt, braucht zusätzliches Wasser. Wasser und ungesüßter Tee sind die besten Durstlöscher.',
  ),
)

// ═══ lb3 Ernährungsformen und Essstörungen (leeres Thema, eigene ID) ═══════════

const f = bank('form', 'Wikipedia: Ernährungsweise', 'https://de.wikipedia.org/wiki/Ern%C3%A4hrungsweise')

const ERNAEHRUNGSFORMEN = gen(
  f.match(
    'formen',
    'Welche Ernährungsform ist gemeint? Eine Beschreibung passt zu keiner der Formen.',
    ['Vegetarisch', 'Vegan', 'Mischkost'],
    [
      'Kein Fleisch und kein Fisch, aber Milchprodukte und Eier',
      'Keinerlei Produkte von Tieren',
      'Pflanzliche und tierische Lebensmittel',
    ],
    'Ausschließlich Fleisch und Wurst',
    'Vegetarier essen kein Fleisch, Veganer meiden alle tierischen Produkte, Mischköstler essen beides.',
    'Menschen wählen ihre Ernährungsform aus Gesundheits-, Umwelt-, Tierschutz- oder religiösen Gründen. Jede Form verlangt Wissen über die nötigen Nährstoffe.',
  ),
  f.classify(
    'aussagen',
    'Beschreibt die Aussage etwas (deskriptiv) oder fordert sie etwas (normativ)? Ordne zu.',
    ['Deskriptiv (beschreibt)', 'Normativ (fordert)'],
    [
      ['Viele Menschen in Deutschland essen täglich Brot.', 0],
      ['Man soll täglich fünf Portionen Obst und Gemüse essen.', 1],
      ['Ein Gramm Fett enthält etwa 39 kJ.', 0],
      ['Kinder sollten keine Süßgetränke trinken.', 1],
      ['Mehr als die Hälfte der Befragten frühstückt zu Hause.', 0],
      ['Süße Limonade gehört in der Schule verboten.', 1],
    ],
    'Deskriptive Aussagen stellen fest, wie etwas ist. Normative Aussagen sagen, wie etwas sein soll.',
    'Wissenschaft beschreibt Tatsachen. Aus Tatsachen allein folgt noch keine Forderung, dazu kommen Werte und Ziele.',
  ),
  f.classify(
    'essstoerungen',
    'Welche Essstörung passt zu der Beschreibung? Ordne zu.',
    ['Magersucht', 'Bulimie', 'Essanfälle (Binge-Eating)'],
    [
      ['Starkes Untergewicht und trotzdem Angst vor Gewichtszunahme', 0],
      ['Heißhungeranfälle, danach Erbrechen oder Abführmittel', 1],
      ['Regelmäßige Essanfälle ohne gegensteuernde Maßnahmen', 2],
      ['Strenges Hungern und ständiges Kalorienzählen', 0],
    ],
    'Die drei Formen unterscheiden sich im Essverhalten, haben aber ähnliche seelische Ursachen. Alle brauchen fachliche Hilfe.',
    'Essstörungen sind ernsthafte Erkrankungen und keine Frage von Willensschwäche. Sie können Körper und Seele schwer schädigen.',
  ),
  f.mc(
    'hilfe-freundin',
    'Eine Freundin isst kaum noch etwas und spricht ständig über ihr Gewicht. Was ist ein sinnvoller erster Schritt?',
    'Sie ruhig ansprechen und Hilfe bei einer Beratungsstelle anregen',
    [
      'Ihr Essen heimlich kontrollieren und vor anderen kommentieren',
      'Abwarten, es erledigt sich bestimmt von selbst',
      'Ihr eine strenge Diät zum Abnehmen vorschlagen',
    ],
    'Wichtig sind Zuwendung ohne Druck und der Weg zu professioneller Hilfe. Vorwürfe und Kontrolle verschlimmern die Lage oft.',
    'Essstörungen entwickeln sich meist über längere Zeit. Betroffene bemerken ihr Problem oft selbst nicht oder verheimlichen es.',
  ),
  f.multi(
    'essstoerung-wahr',
    'Welche Aussagen über Essstörungen stimmen?',
    ['Sie sind ernsthafte Erkrankungen, die eine Behandlung brauchen', 'Sie können Mädchen und Jungen betreffen'],
    ['Sie lassen sich durch Willenskraft allein beenden', 'Sie sind nur eine vorübergehende Modeerscheinung'],
    'Essstörungen treten bei allen Geschlechtern auf und sind behandlungsbedürftig. Mit bloßer Willenskraft lassen sie sich nicht beenden.',
    'Fachleute behandeln sie mit Gesprächen und Ernährungsberatung. Auch Angehörige können unterstützt werden.',
  ),
  f.cause(
    'risiko-ernaehrung',
    'Welches Risiko ist mit dieser Ernährungsweise verbunden? Ordne zu. Ein Risiko bleibt übrig.',
    [
      ['Rein vegane Ernährung', 'Vitamin B12 muss meist zusätzlich aufgenommen werden'],
      ['Sehr salzreiche Kost', 'Erhöhtes Risiko für Bluthochdruck'],
      ['Ständige Crash-Diäten', 'Mangelerscheinungen und Muskelabbau'],
      ['Sehr wenige Ballaststoffe', 'Träge Verdauung'],
    ],
    ['Knochen werden dicker und härter'],
    'Jede Ernährungsweise hat Stärken und mögliche Schwachstellen. Wer sie kennt, kann gezielt ausgleichen.',
    'Besonders bei einseitigen Diäten drohen Mängel. Eine Beratung durch Fachleute hilft bei der Planung.',
  ),
  f.text(
    'vegan',
    'Wie nennt man eine Ernährungsweise, die auf alle Lebensmittel tierischer Herkunft verzichtet, auch auf Milch, Eier und Honig?',
    ['vegan', 'Vegan'],
    'vegan',
    'Eine Ernährung ohne jegliche tierische Produkte heißt vegan.',
    'Wer sich so ernährt, ersetzt tierische Eiweißquellen zum Beispiel durch Hülsenfrüchte. Manche Wirkstoffe müssen dabei bewusst ergänzt werden.',
  ),
  f.sort(
    'recherche',
    'Ordne die Schritte einer Internetrecherche zu einer Ernährungsfrage (erster Schritt zuerst).',
    [
      'Die Frage genau formulieren',
      'Mehrere Quellen suchen',
      'Quellen auf Autor, Aktualität und Absicht prüfen',
      'Aussagen der Quellen vergleichen',
      'Ergebnis mit Quellenangabe festhalten',
    ],
    'Erst klärt man die Frage, dann sucht und prüft man Quellen, vergleicht und hält das Ergebnis mit Quellenangabe fest.',
    'Im Internet steht viel Falsches neben Richtigem. Quellenkritik schützt vor Werbung und Fehlinformation.',
  ),
  f.classify(
    'quellen',
    'Wie verlässlich ist die Quelle für Ernährungsfragen? Ordne zu.',
    ['Meist verlässlich', 'Mit Vorsicht lesen'],
    [
      ['Informationsseite der Bundeszentrale für Ernährung', 0],
      ['Video mit Rabattcode für ein Wunderpulver', 1],
      ['Artikel in einer wissenschaftlichen Fachzeitschrift', 0],
      ['Anonymer Beitrag in einem Forum', 1],
      ['Ratgeber einer gesetzlichen Krankenkasse', 0],
    ],
    'Seriöse Quellen nennen Autoren und Belege und verfolgen keine Verkaufsabsicht. Werbung und anonyme Beiträge verlangen Vorsicht.',
    'Frage immer: Wer sagt das, woher weiß er es, und was will er erreichen? So erkennst du Werbung hinter scheinbaren Fakten.',
  ),
  f.calc(
    'umfrage-prozent',
    'In einer Klasse mit 25 Schülerinnen und Schülern ernähren sich 5 vegetarisch. Wie viel Prozent sind das?',
    20,
    '%',
    '5 von 25 = 0,20 = 20 %',
     'Ein Fünftel der Klasse sind 20 %. Prozentangaben machen Umfrageergebnisse vergleichbar.',
    'Bei Umfragen zählt man zuerst die Antworten und gibt dann Anteile an. Kleine Gruppen liefern nur ungenaue Aussagen über alle Menschen.',
  ),
  f.mc(
    'diaet-werbung',
    'Eine Werbung verspricht: „7 Tage Kur, 10 kg weniger!“. Welche Einschätzung ist richtig?',
    'Der schnelle Verlust ist meist Wasser und hält selten an',
    [
      'Das ist gesund, weil Fett so schnell verbrennt',
      'Das klappt bei fast jedem Menschen zuverlässig',
      'Entscheidend ist nur, dass die Kur teuer ist',
    ],
    'Wasser und Muskelmasse gehen schnell verloren, Fett jedoch nur langsam. Danach nimmt man oft rasch wieder zu.',
    'Seriöse Gewichtsabnahme gelingt langsam durch eine veränderte Ernährung und mehr Bewegung. Extreme Versprechen sind ein Warnzeichen.',
  ),
  f.cloze(
    'vegetarisch-luecke',
    'Ergänze das fehlende Wort.',
    'Wer sich vegetarisch ernährt, isst kein ___ und keinen Fisch, aber oft Eier und Milchprodukte.',
    [['Fleisch']],
    'Vegetarier verzichten auf Fleisch und Fisch.',
    'Viele Vegetarier nehmen ihr Eiweiß aus Milchprodukten, Eiern und Hülsenfrüchten auf. Dadurch lassen sich Mängel meist vermeiden.',
  ),
  f.match(
    'motive',
    'Welches Motiv für eine Ernährungsform passt zu dem Beispiel? Ein Beispiel passt zu keinem Motiv.',
    ['Tierschutz', 'Religion', 'Klima und Umwelt'],
    [
      'Ein Mädchen möchte nicht, dass Tiere für Nahrung gehalten werden',
      'Eine Familie isst nach religiösen Regeln kein Schweinefleisch',
      'Ein Schüler will weniger Treibhausgase durch seine Ernährung verursachen',
    ],
    'Ein Los entscheidet jeden Tag, was gegessen wird',
    'Ernährung kann aus ganz verschiedenen Gründen gewählt werden. Gründe sind Ethik, Glaube, Umwelt oder Gesundheit.',
    'Die Entscheidung für oder gegen bestimmte Lebensmittel ist eine persönliche. Respekt gegenüber anderen Ernährungsweisen gehört dazu.',
  ),
  f.text(
    'mischkost',
    'Wie nennt man die Ernährung, die pflanzliche und tierische Lebensmittel enthält? Ergänze: ___kost.',
    ['Mischkost', 'Misch'],
    'Mischkost',
    'Die übliche Ernährung mit pflanzlichen und tierischen Lebensmitteln heißt Mischkost.',
    'Bei einer ausgewogenen Auswahl lässt sich der Bedarf an allen Nährstoffen gut decken. Menschen können sich auf viele verschiedene Arten gesund ernähren.',
  ),
  f.text(
    'heterotroph',
    'Pflanzen bauen ihre Nährstoffe selbst auf. Wie nennt man Lebewesen wie den Menschen, die organische Nahrung aufnehmen müssen?',
    ['heterotroph', 'Heterotroph', 'heterotrophe'],
    'heterotroph',
    'Lebewesen, die organische Stoffe von anderen beziehen, sind heterotroph.',
    'Der Mensch ist auf Nahrung aus Pflanzen und Tieren angewiesen. Die Energie darin stammt letztlich aus dem Sonnenlicht.',
  ),
)

// ═══ lb3 Verdauungsorgane und Resorption ═════════════════════════════════════

const o = bank('org', 'Wikipedia: Verdauung', 'https://de.wikipedia.org/wiki/Verdauung')

const ORGANE = gen(
  o.img(
    'bild-organe-a',
    'Beschrifte die Verdauungsorgane im Bild.',
    DIGEST_ASSET,
    ['leber', 'magen', 'duenndarm', 'dickdarm'],
    ['Niere', 'Lunge'],
    'Die Leber liegt links im Bild oben im Bauchraum, der Magen rechts daneben. Darunter folgen Dünndarm in der Mitte und Dickdarm am Rand.',
    'Das Verdauungssystem ist ein langer Schlauch mit angeschlossenen Drüsen. Sein Weg beginnt in der Mundhöhle und endet am After.',
  ),
  o.img(
    'bild-organe-b',
    'Beschrifte den Beginn des Verdauungssystems und die Drüse hinter dem Magen.',
    DIGEST_ASSET,
    ['mundhoehle', 'speiseroehre', 'magen', 'bauchspeicheldruese'],
    ['Lunge', 'Milz'],
    'Nach der Mundhöhle folgt die Speiseröhre, die zum Magen führt. Die Bauchspeicheldrüse liegt unterhalb des Magens.',
    'Die Drüsen des Verdauungssystems geben ihre Säfte in den Verdauungskanal ab. Dazu zählen Speicheldrüsen, Leber und Bauchspeicheldrüse.',
  ),
  o.sort(
    'weg-nahrung',
    'Ordne die Abschnitte des Verdauungskanals in der Reihenfolge, in der die Nahrung sie durchläuft.',
    ['Mundhöhle', 'Speiseröhre', 'Magen', 'Dünndarm', 'Dickdarm', 'After'],
    'Die Nahrung wandert durch einen durchgehenden Schlauch. Dabei wird sie zerkleinert, zerlegt, aufgenommen und der Rest ausgeschieden.',
    'Die Muskeln der Speiseröhre und des Darms schieben die Nahrung durch wellenförmige Bewegungen weiter. Das funktioniert auch im Handstand.',
  ),
  o.match(
    'beitrag-organ',
    'Welchen Beitrag leistet das Organ zur Verdauung? Ein Beitrag passt zu keinem der Organe.',
    ['Leber', 'Bauchspeicheldrüse', 'Magen', 'Dünndarm'],
    [
      'Bildet die Galle für die Fettverdauung',
      'Liefert Enzyme für alle Nährstoffgruppen',
      'Bildet Salzsäure und beginnt die Eiweißverdauung',
      'Nimmt die Nährstoffbausteine in das Blut auf',
    ],
    'Bildet den Harn',
    'Jedes Organ hat im Verdauungssystem eine eigene Aufgabe. Zusammen sorgen sie dafür, dass die Nährstoffe verwertbar werden.',
    'Der Körper kann Nährstoffe nur nutzen, wenn sie in kleine Bausteine zerlegt sind. Das gelingt durch Zerkleinern und durch Verdauungsenzyme.',
  ),
  o.curve(
    'enzym-temperatur',
    'Enzyme sind Eiweiße. Ihre Aktivität hängt von der Temperatur ab, und bei zu großer Hitze verlieren sie ihre Form.',
    {
      question:
        'Ein Verdauungsenzym des Menschen wird bei verschiedenen Temperaturen untersucht. In dieser Aufgabe arbeitet es bei 37 °C am besten und ist oberhalb von 60 °C völlig unwirksam. Zeichne den Verlauf der Aktivität.',
      xAxis: { min: 0, max: 80, step: 10, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Enzymaktivität in %' },
      sample: [
        [0, 5],
        [10, 20],
        [20, 55],
        [30, 85],
        [37, 100],
        [45, 70],
        [50, 35],
        [55, 10],
        [60, 0],
        [80, 0],
      ],
      features: [
        { type: 'maximum', x: 37, tol: 7 },
        { type: 'endsAt', y: 0, tol: 12 },
        { type: 'monotonic', dir: 'increasing', from: 5, to: 30, minChange: 30 },
        { type: 'monotonic', dir: 'decreasing', from: 40, to: 60, minChange: 40 },
      ],
      solution: 'Die Aktivität steigt bis 37 °C an, erreicht dort ihr Maximum und fällt danach steil bis auf null ab 60 °C.',
      explanation: 'Bei Wärme laufen Reaktionen schneller. Bei hohen Temperaturen verändert sich die Form des Enzyms, es wird unwirksam und erholt sich nicht mehr.',
    },
  ),
  o.cause(
    'enzym-spaltung',
    'In welche Bausteine zerlegen Verdauungsenzyme die Nährstoffe? Ordne zu. Ein Baustein bleibt übrig.',
    [
      ['Stärke wird zerlegt in', 'Zuckerbausteine (Traubenzucker)'],
      ['Eiweiße werden zerlegt in', 'Aminosäuren'],
      ['Fette werden zerlegt in', 'Fettsäuren und Glycerin'],
    ],
    ['Mineralstoffe und Vitamine'],
    'Verdauungsenzyme zerlegen große Nährstoffmoleküle in kleine Bausteine. Nur diese Bausteine können vom Darm ins Blut übertreten.',
    'Für jede Nährstoffgruppe gibt es eigene Enzyme. Sie passen jeweils nur zu ihrem Ausgangsstoff, wie ein Schlüssel zu seinem Schloss.',
  ),
  o.mc(
    'resorption-ort',
    'In welchem Abschnitt des Verdauungskanals gelangen die meisten Nährstoffbausteine in das Blut?',
    'Im Dünndarm',
    ['Im Magen', 'In der Speiseröhre', 'Im Enddarm'],
    'Der Dünndarm ist lang und besitzt eine riesige Oberfläche. Hier werden fast alle Bausteine aufgenommen.',
    'Die Aufnahme der Nährstoffe aus dem Darm in das Blut nennt man Resorption. Das Blut verteilt die Bausteine danach im ganzen Körper.',
  ),
  o.text(
    'zotten',
    'Die Innenwand des Dünndarms ist von winzigen fingerförmigen Ausstülpungen bedeckt, die seine Oberfläche stark vergrößern. Wie heißen sie?',
    ['Darmzotten', 'Zotten', 'Dünndarmzotten'],
    'Darmzotten',
    'Darmzotten vergrößern die Oberfläche der Darmwand und beschleunigen die Aufnahme der Nährstoffe.',
    'In jeder dieser Ausstülpungen liegen feine Blutgefäße. Dorthin gelangen die Nährstoffbausteine aus dem Darm.',
  ),
  o.classify(
    'ort-vorgang',
    'In welchem Abschnitt läuft der Vorgang hauptsächlich ab? Ordne zu.',
    ['Mundhöhle', 'Magen', 'Dünndarm', 'Dickdarm'],
    [
      ['Stärke wird durch Speichel angedaut', 0],
      ['Salzsäure tötet viele Keime ab', 1],
      ['Nährstoffbausteine gehen in das Blut über', 2],
      ['Dem Nahrungsbrei wird Wasser entzogen', 3],
      ['Zähne zerkleinern die Nahrung', 0],
    ],
    'Jeder Abschnitt trägt etwas Besonderes bei. Im Mund beginnt die Verdauung, im Magen herrscht Säure, im Dünndarm findet die Aufnahme statt, im Dickdarm die Wasserrückgewinnung.',
    'Die Verdauung verläuft arbeitsteilig. Kein Abschnitt leistet alles allein.',
  ),
  o.multi(
    'druesen',
    'Welche Drüsen geben Säfte in den Verdauungskanal ab?',
    ['Speicheldrüsen', 'Leber', 'Bauchspeicheldrüse'],
    ['Schilddrüse', 'Schweißdrüsen'],
    'Speicheldrüsen, Leber und Bauchspeicheldrüse liefern Verdauungssäfte. Schilddrüse und Schweißdrüsen haben andere Aufgaben.',
    'Die Verdauungsdrüsen geben ihre Stoffe in Mundhöhle und Zwölffingerdarm ab. Die Säfte enthalten Enzyme oder helfen bei der Fettverdauung.',
  ),
  o.cause(
    'schutz-magen',
    'Wozu dient dieser Vorgang oder Stoff bei der Verdauung? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Gründliches Kauen', 'Vergrößert die Oberfläche für die Enzyme'],
      ['Salzsäure im Magen', 'Tötet viele Krankheitserreger ab'],
      ['Galle', 'Zerlegt Fett in feine Tröpfchen'],
      ['Schleim im Magen', 'Schützt die Magenwand vor der Säure'],
    ],
    ['Nimmt Sauerstoff aus der Atemluft auf'],
    'Kauen, Säure, Galle und Schleim erfüllen jeweils eine eigene Aufgabe. Der Magen schützt sich selbst mit einer Schleimschicht.',
    'Die Verdauung beginnt mechanisch im Mund und wird chemisch durch Enzyme und Säfte fortgesetzt. Beide Teile gehören zusammen.',
  ),
  o.calc(
    'verweildauer',
    'Eine Mahlzeit braucht in dieser Aufgabe insgesamt 24 Stunden vom Mund bis zum After. Davon entfallen 3 Stunden auf den Magen und 5 Stunden auf den Dünndarm. Wie lange ist die Nahrung im Dickdarm, wenn die Zeiten in Mundhöhle und Speiseröhre vernachlässigt werden?',
    16,
    'h',
    '24 h − 3 h − 5 h = 16 h',
    'Nach Abzug von Magen und Dünndarm bleiben 16 Stunden für den Dickdarm.',
    'Die Passagezeit hängt von der Zusammensetzung der Mahlzeit ab. Ballaststoffreiche Kost wandert meist schneller hindurch.',
  ),
  o.cloze(
    'enzyme-luecke',
    'Ergänze den fehlenden Begriff.',
    'Stoffe, die chemische Vorgänge beschleunigen und dabei nicht verbraucht werden, heißen ___ .',
    [['Enzyme', 'Biokatalysatoren']],
    'Solche Stoffe sind Enzyme.',
    'Ohne solche Stoffe würde die Verdauung viel zu langsam ablaufen. Jedes dieser Eiweiße arbeitet nur an einem bestimmten Stoff.',
  ),
  o.mc(
    'staerke-versuch',
    'Stärkelösung mit Iodlösung wird blauschwarz. Nach Zugabe von Speichel bei 37 °C bleibt die Färbung nach zehn Minuten aus. Was schließt man daraus?',
    'Ein Enzym im Speichel hat die Stärke abgebaut',
    [
      'Der Speichel enthält Iod, das die Färbung löscht',
      'Die Stärke ist bei 37 °C einfach verdunstet',
      'Der Speichel bildet neue Stärke aus Zucker',
    ],
    'Ohne Stärke gibt es keine blauschwarze Färbung mehr. Das Enzym im Speichel hat sie also zerlegt.',
    'Bei Versuchen mit Verdauungssäften hält man die Temperatur konstant. Eine Kontrollprobe ohne Zusatz zeigt, was von allein geschieht.',
  ),
)

// ═══ lb3 Atmungssystem – Überblick (leeres Thema, eigene ID) ═══════════════════

const a = bank('atm', 'Wikipedia: Atmungssystem', 'https://de.wikipedia.org/wiki/Atmungssystem')

const ATMUNG = gen(
  a.img(
    'bild-atemweg-a',
    'Beschrifte die Abschnitte der Atemwege (Nummern 1 bis 4 im Bild).',
    ATEM_ASSET,
    ['nase', 'luftroehre', 'bronchien', 'alveolen'],
    ['Speiseröhre', 'Zwerchfell'],
    'Die Atemluft strömt durch die Nase, die Luftröhre und die Bronchien bis in die Lungenbläschen.',
    'Das Atmungssystem besteht aus den Atemwegen und der Lunge. Die Atemwege leiten die Luft, in der Lunge findet der Gasaustausch statt.',
  ),
  a.img(
    'bild-atemweg-b',
    'Beschrifte, wohin die Luft nach dem Kehlkopf gelangt.',
    ATEM_ASSET,
    ['luftroehre', 'bronchien', 'alveolen'],
    ['Kehldeckel', 'Speiseröhre', 'Zwerchfell'],
    'Auf die Luftröhre folgen die beiden Bronchien. Sie verzweigen sich immer weiter und enden in den Lungenbläschen.',
    'Die Verzweigung der Atemwege erinnert an einen umgedrehten Baum. Je feiner die Äste, desto näher kommt die Luft den Blutgefäßen.',
  ),
  a.sort(
    'weg-atemluft',
    'Ordne den Weg der eingeatmeten Luft von außen bis in die Lunge.',
    ['Nasenhöhle', 'Rachen', 'Kehlkopf', 'Luftröhre', 'Bronchien', 'Lungenbläschen'],
    'Die Luft strömt durch einen Röhrenweg, der sich in der Lunge verzweigt. Am Ende erreicht sie die Lungenbläschen.',
    'Der Rachen wird von Luft und Nahrung gemeinsam genutzt. Darum ist am Kehlkopf eine Schutzvorrichtung nötig.',
  ),
  a.match(
    'bauteil-aufgabe',
    'Welche Aufgabe hat der Teil der Atemwege? Eine Aufgabe passt zu keinem der Teile.',
    ['Nasenschleimhaut', 'Kehldeckel', 'Knorpelspangen', 'Flimmerhärchen'],
    [
      'Wärmt, befeuchtet und reinigt die Atemluft',
      'Verschließt beim Schlucken den Eingang zur Luftröhre',
      'Halten die Luftröhre offen',
      'Befördern Schleim mit Staub nach oben',
    ],
    'Tauscht Gase mit dem Blut aus',
    'Jeder Teil der Atemwege passt zu einer Aufgabe. Der Gasaustausch selbst geschieht erst in den Lungenbläschen.',
    'Die Atemwege bereiten die Luft vor und schützen die Lunge. Die Luft wird dabei gereinigt und auf Körpertemperatur gebracht.',
  ),
  a.classify(
    'atemluft-vergleich',
    'Gehört die Angabe zur Einatemluft oder zur Ausatemluft? Ordne zu (Werte in dieser Aufgabe gegeben).',
    ['Einatemluft', 'Ausatemluft'],
    [
      ['Etwa 21 % Sauerstoff', 0],
      ['Etwa 16 % Sauerstoff', 1],
      ['Etwa 0,04 % Kohlenstoffdioxid', 0],
      ['Etwa 4 % Kohlenstoffdioxid', 1],
      ['Mit Wasserdampf gesättigt', 1],
    ],
    'Beim Atmen nimmt der Körper Sauerstoff auf und gibt Kohlenstoffdioxid und Wasserdampf ab. Darum unterscheiden sich die beiden Luftarten.',
    'Die Zusammensetzung ist kein Zufall, sondern Ergebnis des Stoffwechsels. Stickstoff macht in beiden Fällen etwa vier Fünftel aus.',
  ),
  a.mc(
    'nasenatmung',
    'Warum ist Atmen durch die Nase günstiger als durch den Mund?',
    'Die Luft wird gereinigt, angefeuchtet und erwärmt',
    [
      'Durch die Nase gelangt mehr Sauerstoff in das Blut',
      'Die Nase verbraucht beim Atmen keine Energie',
      'Mit dem Mund kann man nicht einatmen',
    ],
    'In der Nase bleiben Staub und Keime am Schleim hängen. Die Schleimhaut wärmt und befeuchtet die Luft.',
    'Die Nasenschleimhaut ist stark durchblutet und feucht. Darum ist die Luft beim Erreichen der Lunge deutlich besser vorbereitet.',
  ),
  a.cause(
    'schutz-atemwege',
    'Welche Wirkung hat der Vorgang? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Beim Schlucken verschließt der Kehldeckel die Luftröhre', 'Nahrung gelangt in die Speiseröhre'],
      ['Flimmerhärchen schlagen Richtung Rachen', 'Schleim mit Schmutz wird hinausbefördert'],
      ['Ein Fremdkörper reizt die Luftröhre', 'Hustenreflex stößt ihn aus'],
    ],
    ['Der Gasaustausch verläuft schneller'],
    'Mehrere Schutzmechanismen halten die Atemwege frei. Sie bewahren die Lunge vor Fremdkörpern und Keimen.',
    'Auch Niesen und Husten sind Schutzreflexe. Sie werden durch Reize ausgelöst und laufen ohne Nachdenken ab.',
  ),
  a.text(
    'bronchien-name',
    'Die Luftröhre teilt sich unten in zwei Röhren, die zu den beiden Lungenflügeln führen. Wie heißen diese Röhren?',
    ['Bronchien', 'Hauptbronchien', 'Bronchie'],
    'Bronchien',
    'Die Luftröhre verzweigt sich in zwei Hauptäste, die in die Lungenflügel führen.',
    'In der Lunge teilen sie sich in immer feinere Äste. Am Ende sitzen die Lungenbläschen wie Träubchen.',
  ),
  a.calc(
    'sauerstoff-aufnahme',
    'Ein Atemzug umfasst in dieser Aufgabe 500 ml Luft. Die Einatemluft enthält 21 % Sauerstoff, die Ausatemluft 16 %. Wie viel Sauerstoff nimmt der Körper aus einem Atemzug auf?',
    25,
    'ml',
    '500 ml · (21 % − 16 %) = 500 ml · 0,05 = 25 ml',
    'Die Differenz von 5 Prozentpunkten entspricht 25 ml Sauerstoff je Atemzug.',
    'Nur ein Teil des Sauerstoffs der Luft wird aufgenommen. Der Rest wird wieder ausgeatmet.',
  ),
  a.multi(
    'atemwege-teile',
    'Welche Organe gehören zu den Atemwegen?',
    ['Nasenhöhle', 'Kehlkopf', 'Luftröhre'],
    ['Speiseröhre', 'Magen', 'Herz'],
    'Nasenhöhle, Kehlkopf und Luftröhre leiten die Atemluft. Speiseröhre und Magen gehören zur Verdauung, das Herz zum Kreislauf.',
    'Atem- und Speiseweg kreuzen sich im Rachen. Danach trennen sich beide Wege wieder.',
  ),
  a.classify(
    'gas-aufgabe',
    'Welches Gas ist gemeint? Ordne zu.',
    ['Sauerstoff', 'Kohlenstoffdioxid'],
    [
      ['Wird in den Zellen zur Energiefreisetzung gebraucht', 0],
      ['Entsteht in den Zellen als Abfallstoff', 1],
      ['Wird mit dem Blut zu den Zellen gebracht', 0],
      ['Wird zur Lunge zurücktransportiert und ausgeatmet', 1],
    ],
    'Beide Gase gehören zum Gasaustausch des Körpers mit der Umgebung. Sie sind farblos und geruchlos.',
    'Der Mensch kann ohne Nahrung Wochen und ohne Wasser Tage überleben. Ohne Luft sind es nur wenige Minuten.',
  ),
  a.cloze(
    'kehlkopf-luecke',
    'Ergänze den fehlenden Begriff.',
    'Im Kehlkopf liegen die ___ , die beim Sprechen schwingen.',
    [['Stimmbänder', 'Stimmlippen']],
    'Die Stimme entsteht durch schwingende Stimmbänder im Kehlkopf.',
    'Der Kehlkopf liegt am Eingang der Luftröhre. Der Ton, der dort entsteht, wird in Rachen und Mundhöhle zu Sprache geformt.',
  ),
  a.text(
    'kehldeckel-name',
    'Beim Schlucken verschließt ein knorpeliges Klappchen den Eingang zur Luftröhre. Wie heißt es?',
    ['Kehldeckel', 'Kehlkopfdeckel'],
    'Kehldeckel',
    'Der Kehldeckel verhindert, dass Speisen in die Luftröhre geraten.',
    'Gelangt doch etwas in die Luftröhre, löst der Körper den Hustenreflex aus. So wird der Fremdkörper wieder herausgeschleudert.',
  ),
  a.classify(
    'richtig-falsch',
    'Richtig oder falsch? Ordne die Aussagen zu.',
    ['Richtig', 'Falsch'],
    [
      ['Die Luftröhre wird durch Knorpelspangen offen gehalten.', 0],
      ['Die Speiseröhre gehört zu den Atemwegen.', 1],
      ['Ausatemluft enthält mehr Kohlenstoffdioxid als Einatemluft.', 0],
      ['Ausatemluft enthält keinen Sauerstoff mehr.', 1],
    ],
    'Auch in der Ausatemluft steckt noch Sauerstoff, denn nur ein Teil wird aufgenommen. Die Speiseröhre führt Nahrung, keine Luft.',
    'Bei Aussagen über Bau und Funktion der Atemwege sollte man genau lesen. Kleine Wörter wie „keinen“ oder „mehr“ entscheiden oft über richtig oder falsch.',
  ),
)

// ═══ lb3 Bau und Funktion der Lunge ══════════════════════════════════════════

const l = bank('lun', 'Wikipedia: Lunge', 'https://de.wikipedia.org/wiki/Lunge')

const LUNGE = gen(
  l.cloze(
    'lungenfluegel-luecke',
    'Ergänze den fehlenden Begriff.',
    'Die Lunge des Menschen besteht aus einem rechten und einem linken ___ .',
    [['Lungenflügel']],
    'Die beiden Teile der Lunge heißen Lungenflügel.',
    'Im Brustraum liegen neben der Lunge auch Herz, große Gefäße und die Speiseröhre. Die Lunge füllt den übrigen Raum aus.',
  ),
  l.cause(
    'erkrankungen',
    'Was geschieht bei der Erkrankung? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Asthma', 'Die Bronchien verengen sich anfallsweise, es kommt zu Atemnot'],
      ['Lungenentzündung', 'Lungenbläschen entzünden sich, der Gasaustausch ist gestört'],
      ['Chronische Bronchitis bei Rauchern', 'Gereizte Bronchien verursachen dauerhaften Husten'],
    ],
    ['Das Zwerchfell wächst in die Lunge hinein'],
    'Erkrankungen betreffen unterschiedliche Teile der Atemwege. Gemeinsam ist ihnen, dass die Atmung erschwert wird.',
    'Viele Lungenkrankheiten lassen sich durch gesunde Lebensweise und Verzicht auf Rauchen vermeiden. Ärzte untersuchen die Lunge mit Hörrohr und Röntgenbild.',
  ),
  l.calc(
    'vitalkapazitaet',
    'Die größte Luftmenge, die man nach tiefem Einatmen ausatmen kann, beträgt bei einer Person in dieser Aufgabe 4,5 l. Bei ruhigem Atmen bewegt sie 0,5 l pro Atemzug. Wie viele ruhige Atemzüge entsprechen dieser Luftmenge?',
    9,
    'Atemzüge',
    '4,5 l : 0,5 l = 9',
    'Die ausgeatmete Höchstmenge entspricht neun ruhigen Atemzügen.',
    'Diese Größe heißt Vitalkapazität. Sie ist bei Sportlern oft größer als bei Untrainierten.',
  ),
  l.img(
    'bild-lunge',
    'Beschrifte die verzweigten Atemwege in der Lunge.',
    ATEM_ASSET,
    ['bronchien', 'alveolen'],
    ['Kehldeckel', 'Zwerchfell'],
    'Die Bronchien verzweigen sich in der Lunge, ihre Enden tragen Lungenbläschen. Dort geschieht der Austausch der Atemgase.',
    'Die Lunge sieht innen aus wie ein Schwamm aus unzähligen Bläschen. Bei einem Erwachsenen sind es einige hundert Millionen.',
  ),
  l.cause(
    'bau-funktion',
    'Wozu dient dieser Bau der Lunge? Ordne zu. Eine Funktion bleibt übrig.',
    [
      ['Sehr viele kleine Lungenbläschen', 'Große Austauschfläche für Gase'],
      ['Sehr dünne Wand der Lungenbläschen', 'Kurzer Weg für den Gasaustausch'],
      ['Dichtes Netz von Blutgefäßen um die Bläschen', 'Viel Blut kann Gase aufnehmen und abgeben'],
      ['Feuchter Gleitfilm zwischen den Häuten', 'Lunge gleitet reibungsarm an der Brustwand'],
    ],
    ['Speicherung von Nährstoffen'],
    'Fläche, Wanddicke und Durchblutung machen die Lunge zu einem hervorragenden Gasaustauscher. Der Gleitfilm hält sie beweglich.',
    'Der Bau jedes Organs passt zu seiner Aufgabe. Man spricht von der Einheit von Struktur und Funktion.',
  ),
  l.calc(
    'oberflaeche',
    'Die Lungenbläschen haben in dieser Aufgabe zusammen eine Oberfläche von etwa 80 m², die gesamte Haut eine von etwa 2 m². Wie oft passt die Hautfläche in die Fläche der Lungenbläschen?',
    40,
    'mal',
    '80 m² : 2 m² = 40',
    'Die Fläche der Lungenbläschen ist etwa 40-mal so groß wie die der Haut.',
    'Eine große Oberfläche erleichtert den Stoffaustausch. Damit sie in den engen Brustraum passt, ist die Lunge stark verzweigt.',
  ),
  l.classify(
    'brust-bauch',
    'Gehört die Beschreibung zur Brustatmung oder zur Bauchatmung? Ordne zu.',
    ['Brustatmung', 'Bauchatmung'],
    [
      ['Die Rippen heben sich sichtbar', 0],
      ['Die Bauchdecke wölbt sich beim Einatmen vor', 1],
      ['Der Brustkorb weitet sich nach vorn und zur Seite', 0],
      ['Das Zwerchfell flacht stark ab', 1],
    ],
    'Bei der Brustatmung bewegen vor allem die Rippenmuskeln den Brustkorb. Bei der Bauchatmung dominiert das Zwerchfell.',
    'Meist arbeiten beide Mechanismen zusammen. Welcher überwiegt, hängt von Körperhaltung und Belastung ab.',
  ),
  l.match(
    'bauteile-umgebung',
    'Welche Aufgabe hat der Teil? Eine Aufgabe passt zu keinem der Teile.',
    ['Rippen', 'Zwerchfell', 'Lungenfell', 'Rippenfell'],
    [
      'Schützen die Lunge als Brustkorb',
      'Muskelplatte zwischen Brust- und Bauchraum',
      'Überzieht die Lungenoberfläche',
      'Kleidet die Innenseite der Brustwand aus',
    ],
    'Bildet die Galle',
    'Der Brustraum ist ein abgeschlossener Raum. Die Lunge füllt ihn aus und ist von zwei glatten Häuten umgeben.',
    'Zwischen den beiden Häuten befindet sich ein Flüssigkeitsfilm. Er ermöglicht, dass die Lunge den Atembewegungen folgt.',
  ),
  l.sort(
    'verzweigung',
    'Ordne die Verzweigungen der Atemwege von der größten zur kleinsten.',
    ['Luftröhre', 'Hauptbronchus', 'Feine Bronchien', 'Lungenbläschen'],
    'Die Röhren werden immer enger und zahlreicher. Am Ende der feinsten Äste sitzen die Lungenbläschen.',
    'Durch die Verzweigung passt eine sehr große Fläche in den engen Brustraum. Die Luft verteilt sich dabei gleichmäßig.',
  ),
  l.multi(
    'schutz-lunge',
    'Was schützt Lunge und Atemwege?',
    ['Der knöcherne Brustkorb', 'Schleim in den Atemwegen', 'Flimmerhärchen der Atemwege'],
    ['Magensäure aus dem Magen', 'Gallenflüssigkeit aus der Leber'],
    'Brustkorb, Schleim und Flimmerhärchen schützen die Atemwege mechanisch. Magensäure und Galle gehören zur Verdauung.',
    'Die Lunge steht ständig in Kontakt mit der Außenluft und ist empfindlich. Sie ist deshalb auf mehrere Schutzeinrichtungen angewiesen.',
  ),
  l.text(
    'zwerchfell-name',
    'Wie heißt die kuppelförmige Muskelplatte, die den Brustraum vom Bauchraum trennt und bei der Atmung wichtig ist?',
    ['Zwerchfell'],
    'Zwerchfell',
    'Das Zwerchfell ist der wichtigste Atemmuskel des Menschen.',
    'Dieser Muskel wölbt sich im entspannten Zustand nach oben in den Brustraum. Beim Einatmen zieht er sich zusammen und flacht ab.',
  ),
  l.mc(
    'ballonmodell',
    'Bei einem Lungenmodell aus Flasche, Luftballon und Gummihaut wird die Gummihaut nach unten gezogen. Was passiert, und wofür steht die Gummihaut?',
    'Der Ballon füllt sich mit Luft; die Gummihaut steht für das Zwerchfell',
    [
      'Der Ballon wird kleiner; die Gummihaut steht für die Luftröhre',
      'Der Ballon füllt sich; die Gummihaut steht für den Kehldeckel',
      'Es passiert nichts; die Gummihaut steht für die Rippen',
    ],
    'Zieht man an der Gummihaut, vergrößert sich der Raum in der Flasche. Der Druck sinkt, und Luft strömt in den Ballon.',
    'Modelle vereinfachen die Wirklichkeit und zeigen nur einzelne Zusammenhänge. Jedes Teil des Modells steht für ein Organ oder einen Körperteil.',
  ),
  l.calc(
    'luft-stunde',
    'In dieser Aufgabe atmet ein Mensch in Ruhe bei jedem Atemzug 0,5 l Luft ein und macht 15 Atemzüge pro Minute. Wie viel Luft strömt in einer Stunde durch seine Lunge?',
    450,
    'l',
    '0,5 l · 15 · 60 = 450 l',
    'In einer Minute sind es 7,5 l, in 60 Minuten also 450 l.',
    'Die Luftmenge hängt von Atemzugvolumen und Atemfrequenz ab. Bei Belastung steigen beide Werte.',
  ),
  l.curve(
    'atemzuege',
    'Beim Einatmen steigt das Volumen der Lunge, beim Ausatmen sinkt es. Ein Gerät zeichnet den Verlauf auf.',
    {
      question:
        'Ein Gerät misst in dieser Aufgabe das Lungenvolumen einer ruhig atmenden Person. Es schwankt zwischen etwa 2,5 l und 3,0 l, ein Atemzug dauert 4 s. Zeichne den Verlauf für drei Atemzüge.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit in s' },
      yAxis: { min: 2, max: 3.5, step: 0.5, label: 'Lungenvolumen in l' },
      sample: cdSamplesFromFunction((t) => 2.75 - 0.25 * Math.cos((2 * Math.PI * t) / 4), 0, 12, 49),
      features: [{ type: 'extremaCount', kind: 'max', count: 3, prominence: 0.1 }],
      solution: 'Eine gleichmäßige Wellenlinie mit drei Gipfeln, die zwischen 2,5 l und 3,0 l hin- und herläuft.',
      explanation: 'Beim Einatmen steigt das Volumen, beim Ausatmen fällt es wieder. In Ruhe bleibt der Wechsel regelmäßig.',
    },
  ),
  l.text(
    'herz-links',
    'Der linke Lungenflügel ist kleiner als der rechte, weil dort ein anderes Organ Platz braucht. Welches?',
    ['Herz', 'Das Herz'],
    'Herz',
    'Das Herz liegt etwas nach links versetzt und nimmt dort Platz im Brustraum ein.',
    'Der rechte Lungenflügel hat drei Lappen, der linke nur zwei. Die Lunge ist also nicht spiegelbildlich gebaut.',
  ),
  l.mc(
    'passiv',
    'Die Lunge besitzt keine eigenen Muskeln. Wie kommt Luft trotzdem hinein?',
    'Muskeln vergrößern den Brustraum, und die Luft strömt nach',
    [
      'Die Lungenbläschen saugen die Luft mit eigenen Muskeln an',
      'Das Herz pumpt die Luft in die Lunge',
      'Die Luft wird mit dem Speichel hineingedrückt',
    ],
    'Rippenmuskeln und Zwerchfell weiten den Brustraum. Dadurch sinkt der Druck, und die Außenluft strömt in die Lunge.',
    'Ein Organ ohne eigene Muskeln kann sich nicht selbst bewegen. Es ist auf Kräfte von außen angewiesen.',
  ),
)

// ═══ lb3 Lungenbläschen und Gasaustausch ═════════════════════════════════════

const g = bank('gas', 'Wikipedia: Gasaustausch', 'https://de.wikipedia.org/wiki/Gasaustausch')

const GASAUSTAUSCH = gen(
  g.cause(
    'diffusion-richtung',
    'Wohin gelangt das Gas, und warum? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Viel Sauerstoff in den Lungenbläschen, wenig im Blut', 'Sauerstoff geht vom Bläschen ins Blut über'],
      ['Viel Kohlenstoffdioxid im Blut, wenig in den Bläschen', 'Kohlenstoffdioxid geht vom Blut in die Bläschen'],
      ['Sehr dünne Wand zwischen Luft und Blut', 'Die Gase brauchen nur einen kurzen Weg'],
    ],
    ['Beide Gase bleiben in den Lungenbläschen'],
    'Gase wandern von Orten hoher zu Orten niedriger Konzentration. Die dünne Wand erleichtert diesen Weg.',
    'Dieser Vorgang braucht keine Energie des Körpers. Er läuft von selbst ab, solange ein Konzentrationsunterschied besteht.',
  ),
  g.sort(
    'weg-sauerstoff',
    'Ordne den Weg des Sauerstoffs von der Atemluft bis zu den Körperzellen.',
    [
      'Lungenbläschen',
      'Durch die dünne Wand in die Blutkapillare',
      'Bindung an rote Blutzellen',
      'Transport mit dem Blut',
      'Abgabe an die Körperzellen',
    ],
    'Beim Gasaustausch müssen die Gase mehrere Schichten überwinden. Je dünner diese sind, desto schneller geht es.',
    'Die Blutkapillaren sind so eng, dass die roten Blutzellen einzeln hindurchfließen. So haben sie engen Kontakt zur Wand.',
  ),
  g.calc(
    'o2-minute',
    'Ein Mensch atmet in dieser Aufgabe 8 l Luft pro Minute ein. Aus der Luft werden dabei 4 % des Volumens als Sauerstoff in das Blut aufgenommen. Wie viel Sauerstoff sind das pro Minute?',
    320,
    'ml',
    '8 000 ml · 0,04 = 320 ml',
    '4 % von 8 000 ml sind 320 ml Sauerstoff pro Minute.',
    'Der Sauerstoffbedarf steigt bei Belastung stark an. Dann muss die Lunge pro Minute viel mehr Luft bewegen.',
  ),
  g.match(
    'stoffe-weg',
    'Wohin wandert der Stoff beim Gasaustausch in der Lunge? Eine Angabe passt zu keinem der Stoffe.',
    ['Sauerstoff', 'Kohlenstoffdioxid', 'Wasserdampf'],
    [
      'Von den Lungenbläschen in das Blut',
      'Vom Blut in die Lungenbläschen',
      'Wird in der Ausatemluft abgegeben',
    ],
    'Wird in der Lunge zu Kohlenhydraten umgebaut',
    'Sauerstoff wird aufgenommen, Kohlenstoffdioxid und Wasserdampf werden abgegeben. Umgebaut wird in der Lunge nichts.',
    'Die Lunge ist ein reines Austauschorgan. Der Umbau der Stoffe geschieht in den Zellen des Körpers.',
  ),
  g.cause(
    'rauchen-folge',
    'Welche Folge hat der Rauchbestandteil oder die Rauchwirkung? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Teer lagert sich in der Lunge ab', 'Erhöhtes Risiko für Lungenkrebs'],
      ['Kohlenstoffmonoxid gelangt in das Blut', 'Rote Blutzellen transportieren weniger Sauerstoff'],
      ['Rauch lähmt die Flimmerhärchen', 'Schleim bleibt liegen, Raucherhusten'],
      ['Nikotin gelangt in das Blut', 'Abhängigkeit und verengte Blutgefäße'],
    ],
    ['Lungenbläschen werden größer und leistungsfähiger'],
    'Tabakrauch schädigt Lunge, Blut und Gefäße. Die Schäden summieren sich über viele Jahre.',
    'Rauch enthält mehrere tausend Stoffe, viele davon sind giftig. Schon wenige Zigaretten verschlechtern die Reinigung der Atemwege.',
  ),
  g.text(
    'diffusion-name',
    'Gase gelangen von selbst von Orten hoher zu Orten niedriger Konzentration. Wie nennt man diesen Vorgang?',
    ['Diffusion'],
    'Diffusion',
    'Dieser Vorgang findet ohne Energieaufwand statt und gleicht Unterschiede aus.',
    'Man kann ihn gut beobachten, wenn sich ein Duft im Zimmer ausbreitet. In der Lunge sorgt er für den Austausch der Gase.',
  ),
  g.mc(
    'bau-vorteil',
    'Warum sind für den Gasaustausch viele winzige Bläschen besser als ein großer Hohlraum?',
    'Sie bieten zusammen eine viel größere Austauschfläche',
    [
      'Sie speichern die Luft länger als ein großer Raum',
      'Sie erzeugen Wärme für das Blut',
      'Sie verhindern, dass Sauerstoff in das Blut gelangt',
    ],
    'Viele kleine Bläschen haben zusammen eine weit größere Oberfläche als ein einzelner großer Raum gleichen Volumens.',
    'Je größer die Fläche, desto mehr Gase können gleichzeitig wechseln. Dasselbe Prinzip gilt für den Darm und die Fischkiemen.',
  ),
  g.multi(
    'gasaustausch-wahr',
    'Welche Aussagen zum Gasaustausch in der Lunge stimmen?',
    [
      'Sauerstoff geht aus der Luft in das Blut über',
      'Kohlenstoffdioxid geht aus dem Blut in die Atemluft über',
      'Die Wand der Lungenbläschen ist eine sehr dünne Zellschicht',
    ],
    ['Blut und Luft vermischen sich direkt', 'Der Sauerstoff wird in den Lungenbläschen verbraucht'],
    'Zwischen Luft und Blut liegt eine sehr dünne Wand, durch die die Gase wechseln. Verbraucht wird Sauerstoff erst in den Körperzellen.',
    'Blut und Luft sind in der Lunge getrennt und stehen nur über die Wand in Kontakt. Das schützt das Blut vor Keimen.',
  ),
  g.classify(
    'blut-gehalt',
    'Ist das Blut hier sauerstoffreich oder sauerstoffarm? Ordne zu.',
    ['Sauerstoffreich', 'Sauerstoffarm'],
    [
      ['Blut in der Lungenvene', 0],
      ['Blut in der Lungenarterie', 1],
      ['Blut in der Aorta', 0],
      ['Blut in der Hohlvene', 1],
    ],
    'Blutgefäße werden nach der Richtung benannt, in der das Blut fließt. Arterien führen vom Herzen weg, Venen zum Herzen hin.',
    'Blutgefäße werden nach der Richtung benannt, in der das Blut fließt. Arterien führen vom Herzen weg, Venen zum Herzen hin.',
  ),
  g.calc(
    'co-besetzung',
    'Durch Kohlenstoffmonoxid aus Zigarettenrauch sind bei einem Raucher in dieser Aufgabe 8 % der roten Blutzellen nicht mehr für Sauerstoff nutzbar. Wie viel Prozent sind noch frei?',
    92,
    '%',
    '100 % − 8 % = 92 %',
    'Es bleiben 92 % der Blutzellen für den Sauerstofftransport. Die Leistung sinkt also messbar.',
    'Kohlenstoffmonoxid bindet fester an den roten Blutfarbstoff als Sauerstoff. Diese Bindung lässt sich nur langsam wieder lösen.',
  ),
  g.cloze(
    'co-luecke',
    'Ergänze den fehlenden Begriff.',
    'Kohlenstoffmonoxid aus dem Rauch blockiert im Blut die roten ___ und verringert den Sauerstofftransport.',
    [['Blutzellen', 'Blutkörperchen', 'Blutkörperchen']],
    'Kohlenstoffmonoxid blockiert die roten Blutzellen.',
    'Dieses Gas ist farb- und geruchlos und entsteht bei unvollständiger Verbrennung. Es ist ein gefährliches Atemgift.',
  ),
  g.text(
    'haemoglobin',
    'Der Farbstoff in roten Blutzellen bindet Sauerstoff und gibt ihm das rote Aussehen. Wie heißt er?',
    ['Hämoglobin', 'Haemoglobin', 'Hemoglobin'],
    'Hämoglobin',
    'Dieser Farbstoff enthält Eisen und färbt das Blut rot.',
    'Der Stoff ist der Grund dafür, dass Blut viel mehr Sauerstoff transportieren kann als reines Wasser. Bei Eisenmangel wird zu wenig davon gebildet.',
  ),
  g.match(
    'oberflaeche-vergroesserung',
    'Wie vergrößert das Organ seine Austauschfläche? Eine Angabe passt zu keinem der Organe.',
    ['Lunge', 'Dünndarm', 'Fischkieme'],
    ['Lungenbläschen', 'Darmzotten', 'Kiemenblättchen'],
    'Flimmerhärchen',
    'Alle drei Organe tauschen Stoffe aus und vergrößern dazu ihre Oberfläche. Sie tun es mit unterschiedlichen Strukturen.',
    'Viele Austauschorgane sind durch Falten, Zotten oder Blättchen vergrößert. So passt eine große Fläche auf kleinem Raum.',
  ),
  g.text(
    'kalkwasser',
    'Eine Person bläst durch einen Strohhalm in klares Kalkwasser, das davon trüb wird. Welches Gas der Ausatemluft ist damit nachgewiesen?',
    ['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2'],
    'Kohlenstoffdioxid',
    'Kalkwasser reagiert mit diesem Gas zu einem weißen Niederschlag.',
    'Der Versuch beweist, dass in der Ausatemluft mehr davon steckt als in der Außenluft. Der Test eignet sich auch für Verbrennungsgase.',
  ),
)

// ═══ lb3 Atemmechanik und Belastung (leeres Thema, eigene ID) ═══════════════════

const m = bank('mech', 'Wikipedia: Atmung', 'https://de.wikipedia.org/wiki/Atmung')

const ATEMMECHANIK = gen(
  m.classify(
    'ein-aus',
    'Gehört der Vorgang zum Einatmen oder zum Ausatmen? Ordne zu.',
    ['Einatmen', 'Ausatmen'],
    [
      ['Das Zwerchfell zieht sich zusammen und flacht ab', 0],
      ['Die Rippen heben sich', 0],
      ['Der Brustraum wird kleiner', 1],
      ['Luft strömt aus der Lunge', 1],
      ['Der Druck im Brustraum sinkt', 0],
    ],
    'Einatmen und Ausatmen wechseln sich in Ruhe etwa 12- bis 18-mal pro Minute ab. Beide Vorgänge steuert das Atemzentrum im Gehirn.',
    'Zwerchfell und Rippenmuskeln arbeiten dabei als Gegenspieler zu elastischen Kräften der Lunge. Ruhiges Ausatmen verläuft meist passiv.',
  ),
  m.stopRead(
    'stoppuhr-atemzuege',
    'Die Atemfrequenz misst man, indem man die Atemzüge in einer bestimmten Zeit zählt. Dazu braucht man eine Uhr.',
    {
      question: 'Beim Zählen von zehn Atemzügen stoppt eine Schülerin die Zeit. Lies die Stoppuhr ab.',
      value: 38.4,
      solution: 'Zehn Atemzüge dauerten 38,4 s.',
      explanation: 'Die Zeiger zeigen 38,4 s. Aus der Zeit für zehn Atemzüge lässt sich die Atemfrequenz berechnen.',
    },
  ),
  m.calc(
    'frequenz-aus-zaehlung',
    'Eine Schülerin zählt in 30 Sekunden 12 Atemzüge. Wie hoch ist ihre Atemfrequenz pro Minute?',
    24,
    'Atemzüge pro Minute',
    '12 · 2 = 24 Atemzüge pro Minute',
    'Eine Minute hat doppelt so viele Sekunden wie 30 s, also verdoppelt sich die Zahl der Atemzüge.',
    'In Ruhe atmet ein Jugendlicher etwa 12- bis 18-mal pro Minute. Bei Belastung steigt die Zahl deutlich an.',
  ),
  m.curve(
    'frequenz-belastung',
    'Bei Anstrengung brauchen die Muskeln mehr Sauerstoff, und der Körper atmet schneller. Nach der Belastung normalisiert sich die Atmung wieder.',
    {
      question:
        'Eine Schülerin joggt von Minute 3 bis Minute 8. In dieser Aufgabe atmet sie in Ruhe 14-mal pro Minute und erreicht beim Laufen etwa 40 Atemzüge pro Minute. Zeichne den Verlauf der Atemfrequenz über 14 Minuten.',
      xAxis: { min: 0, max: 14, step: 2, label: 'Zeit in min' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Atemzüge pro Minute' },
      sample: [
        [0, 14],
        [3, 14],
        [4, 26],
        [5, 34],
        [6, 38],
        [8, 40],
        [9, 32],
        [11, 20],
        [14, 15],
      ],
      features: [
        { type: 'startsAt', y: 14, tol: 6 },
        { type: 'maximum', x: 8, tol: 2 },
        { type: 'monotonic', dir: 'increasing', from: 3, to: 6, minChange: 12 },
        { type: 'monotonic', dir: 'decreasing', from: 9, to: 14, minChange: 12 },
      ],
      solution: 'Ruhewert um 14, Anstieg ab Minute 3 auf etwa 40, danach langsames Absinken auf den Ruhewert.',
      explanation: 'Mit Beginn der Belastung steigt die Frequenz rasch an. Nach dem Ende dauert es einige Minuten, bis sie wieder im Ruhebereich liegt.',
    },
  ),
  m.calc(
    'minutenvolumen-faktor',
    'In dieser Aufgabe beträgt das Atemzugvolumen in Ruhe 0,5 l bei 16 Atemzügen pro Minute und beim Sport 2 l bei 40 Atemzügen pro Minute. Wievielmal mehr Luft wird beim Sport pro Minute bewegt?',
    10,
    'mal',
    'Ruhe: 0,5 l · 16 = 8 l; Sport: 2 l · 40 = 80 l; 80 : 8 = 10',
    'Das Atemminutenvolumen beträgt in Ruhe 8 l und beim Sport 80 l. Das ist das Zehnfache.',
    'Der Körper kann seine Luftmenge bei Belastung stark steigern. Dazu atmet man schneller und tiefer.',
  ),
  m.cause(
    'mechanik',
    'Wie wirkt der Vorgang beim Atmen? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Das Zwerchfell zieht sich zusammen', 'Der Brustraum wird nach unten größer'],
      ['Die Rippenmuskeln heben die Rippen', 'Der Brustkorb weitet sich nach vorn und außen'],
      ['Der Brustraum wird größer', 'Der Druck in der Lunge sinkt, Luft strömt ein'],
      ['Das Zwerchfell erschlafft', 'Der Brustraum wird kleiner, Luft strömt aus'],
    ],
    ['Die Lunge zieht sich mit eigenen Muskeln zusammen'],
    'Ein größerer Brustraum bedeutet weniger Druck und Luftzustrom. Ein kleinerer Brustraum drückt die Luft wieder hinaus.',
    'Die Atmung ist ein Zusammenspiel von Muskeln, Brustraum und Lunge. Die Muskeln arbeiten dabei nach Befehlen des Atemzentrums.',
  ),
  m.text(
    'bauchatmung-name',
    'Wie nennt man die Form der Atmung, bei der vor allem das Zwerchfell arbeitet und sich die Bauchdecke wölbt?',
    ['Bauchatmung', 'Zwerchfellatmung'],
    'Bauchatmung',
    'Bei dieser Form senkt sich das Zwerchfell tief, und die Bauchdecke wölbt sich.',
    'Diese Form der Atmung ist in Ruhe und im Liegen häufig. Sänger und Sportler üben sie gezielt.',
  ),
  m.sort(
    'ablauf-einatmung',
    'Ordne den Ablauf beim Einatmen.',
    [
      'Zwerchfell und Rippenmuskeln ziehen sich zusammen',
      'Der Brustraum wird größer',
      'Der Druck in der Lunge sinkt',
      'Luft strömt in die Lunge',
    ],
    'Die Muskelarbeit vergrößert den Brustraum. Dadurch sinkt der Druck, und Luft strömt nach.',
    'Luft strömt immer von Orten mit höherem Druck zu Orten mit niedrigerem Druck. Das gilt für jeden Luftzug.',
  ),
  m.sort(
    'versuch-ablauf',
    'Ordne die Schritte eines Versuchs zur Atemfrequenz bei Belastung.',
    [
      'Atemzüge in Ruhe eine Minute lang zählen',
      'Zwanzig Kniebeugen ausführen',
      'Direkt danach die Atemzüge eine Minute lang zählen',
      'Nach zwei Minuten Pause erneut zählen',
      'Messwerte in einer Tabelle vergleichen',
    ],
    'Erst wird der Ruhewert festgehalten, dann die Belastung ausgeführt und mehrfach gemessen. Eine Tabelle macht die Ergebnisse vergleichbar.',
    'Bei Versuchen mit dem eigenen Körper müssen die Bedingungen gleich bleiben. So lassen sich Werte vor und nach der Belastung vergleichen.',
  ),
  m.mc(
    'warum-schneller',
    'Warum atmet man bei körperlicher Anstrengung schneller und tiefer?',
    'Die Muskeln brauchen mehr Sauerstoff',
    [
      'Die Lunge ist beim Sport deutlich kleiner',
      'Die Luft ist beim Sport viel dünner als sonst',
      'Der Körper muss nur Wärme an die Luft abgeben',
    ],
    'Aktive Muskeln verbrauchen viel Sauerstoff und setzen viel Kohlenstoffdioxid frei. Die Atmung passt sich dem Bedarf an.',
    'Das Atemzentrum im Gehirn passt die Atmung laufend dem Bedarf an. Es erhält dazu Meldungen aus dem Blut.',
  ),
  m.multi(
    'steigerung',
    'Wodurch erhöht der Körper bei Belastung das pro Minute bewegte Luftvolumen?',
    ['Mehr Atemzüge pro Minute', 'Tiefere Atemzüge'],
    ['Eine größere Lunge', 'Ein Aussetzen des Zwerchfells'],
    'Der Körper erhöht Frequenz und Tiefe der Atemzüge. Die Lunge selbst wird dabei nicht größer.',
    'Das Atemminutenvolumen ist das Produkt aus Atemfrequenz und Atemzugvolumen. Beide Werte steigen bei Belastung.',
  ),
  m.match(
    'begriffe-atmung',
    'Ordne jedem Begriff die passende Beschreibung zu. Eine Beschreibung passt zu keinem Begriff.',
    ['Atemfrequenz', 'Atemzugvolumen', 'Atemminutenvolumen'],
    [
      'Zahl der Atemzüge pro Minute',
      'Luftmenge, die bei einem Atemzug bewegt wird',
      'Luftmenge, die insgesamt in einer Minute bewegt wird',
    ],
    'Anzahl der Lungenbläschen eines Menschen',
    'Das Atemminutenvolumen ergibt sich aus den beiden anderen Größen. Es ist das Produkt aus Frequenz und Zugvolumen.',
    'Mit solchen Messgrößen beschreibt man die Atmung genau. Ärzte nutzen sie, um die Lungenfunktion zu beurteilen.',
  ),
  m.calc(
    'brustumfang',
    'Bei einem Versuch misst man den Brustumfang: eingeatmet 92 cm, ausgeatmet 88 cm. Um wie viel cm ändert sich der Umfang beim Atmen?',
    4,
    'cm',
    '92 cm − 88 cm = 4 cm',
    'Der Brustumfang wird beim Einatmen um 4 cm größer.',
    'Die Messung zeigt, dass sich der Brustkorb beim Einatmen weitet. Man misst mit einem Maßband auf Höhe der Brustwarzen.',
  ),
  m.classify(
    'ruhe-belastung',
    'Gehört der Wert zur Ruhe oder zur starken Belastung? Ordne zu (Werte in dieser Aufgabe gegeben).',
    ['In Ruhe', 'Bei starker Belastung'],
    [
      ['Atemfrequenz etwa 15 pro Minute', 0],
      ['Atemfrequenz etwa 40 pro Minute', 1],
      ['Atemzugvolumen etwa 0,5 l', 0],
      ['Atemzugvolumen etwa 2,5 l', 1],
      ['Puls etwa 70 pro Minute', 0],
      ['Puls etwa 170 pro Minute', 1],
    ],
    'Bei Belastung steigen Atemfrequenz, Atemtiefe und Puls an. In Ruhe liegen alle drei niedrig.',
    'Gut trainierte Menschen erreichen bei Belastung höhere Werte. Ihr Herz und ihre Lunge arbeiten sparsamer.',
  ),
)

// ═══ lb3 Haut und Niere als Ausscheidungsorgane (leeres Thema, eigene ID) ═════

const h = bank('hn', 'Wikipedia: Niere', 'https://de.wikipedia.org/wiki/Niere')

const HAUT_NIERE = gen(
  h.img(
    'bild-harnsystem-a',
    'Beschrifte die Organe des Harnsystems im Bild.',
    URIN_ASSET,
    ['niere', 'harnleiter', 'harnblase', 'harnroehre'],
    ['Milz', 'Dickdarm'],
    'Die Nieren filtern das Blut. Der Harn fließt durch die Harnleiter in die Harnblase und verlässt den Körper durch die Harnröhre.',
    'Die harnableitenden Organe sind schlauchförmig oder sackartig. Sie leiten und speichern den Harn, der in den Nieren entsteht.',
  ),
  h.img(
    'bild-harnsystem-b',
    'Beschrifte ein Organ und die beiden großen Blutgefäße des Bauchraums.',
    URIN_ASSET,
    ['niere', 'hohlvene', 'aorta'],
    ['Harnleiter', 'Milz'],
    'Das rote Gefäß ist die Hauptschlagader, das blaue die große Vene. Beide verlaufen nahe den Nieren.',
    'Durch die Nieren fließt pro Minute sehr viel Blut. Deshalb liegen sie nahe an den großen Gefäßen des Körpers.',
  ),
  h.sort(
    'weg-harn',
    'Ordne den Weg des Harns von der Entstehung bis zum Verlassen des Körpers.',
    ['Niere', 'Harnleiter', 'Harnblase', 'Harnröhre'],
    'Der Harn entsteht in der Niere, wird durch den Harnleiter in die Blase geleitet und dort gesammelt. Über die Harnröhre verlässt er den Körper.',
    'Die Harnblase ist ein dehnbarer Hohlmuskel. Ab einer bestimmten Füllung meldet sie dem Gehirn den Harndrang.',
  ),
  h.cause(
    'organ-aufgabe',
    'Welche Aufgabe hat das Organ oder die Struktur? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Nieren', 'Filtern das Blut und bilden den Harn'],
      ['Harnblase', 'Sammelt den Harn zwischen den Entleerungen'],
      ['Schweißdrüsen der Haut', 'Geben Schweiß ab und kühlen den Körper'],
      ['Hautfarbstoff Melanin', 'Schützt vor schädlicher UV-Strahlung'],
    ],
    ['Bildet Verdauungsenzyme'],
    'Die Ausscheidungsorgane halten die Zusammensetzung des Körpers stabil. Sie entfernen Abfallstoffe und regeln den Wasserhaushalt.',
    'Neben Niere und Haut scheidet auch die Lunge Stoffe aus. Sie gibt Kohlenstoffdioxid und Wasserdampf ab.',
  ),
  h.match(
    'hautschichten',
    'Welche Schicht hat welche Aufgabe? Eine Aufgabe passt zu keiner Schicht.',
    ['Oberhaut', 'Lederhaut', 'Unterhaut'],
    [
      'Schützt mit einer Hornschicht und bildet laufend neue Zellen',
      'Enthält Blutgefäße, Nerven und Schweißdrüsen',
      'Speichert Fett und isoliert gegen Kälte',
    ],
    'Transportiert Harn zur Blase',
    'Die Haut besteht aus drei Schichten, die verschiedene Aufgaben haben. Von außen nach innen sind es Oberhaut, Lederhaut und Unterhaut.',
    'Die Haut ist das größte Organ des Menschen. Sie schützt, fühlt und reguliert die Körpertemperatur.',
  ),
  h.cause(
    'dialyse',
    'Welche Rolle spielt das Verfahren oder der Umstand bei Nierenversagen? Ordne zu. Eine Rolle bleibt übrig.',
    [
      ['Die Nieren fallen aus', 'Giftige Stoffwechselprodukte sammeln sich im Blut'],
      ['Dialysegerät (Blutwäsche)', 'Filtert Abfallstoffe und überschüssiges Wasser aus dem Blut'],
      ['Spenderniere', 'Kann die Nierenfunktion dauerhaft ersetzen'],
      ['Dauerhaft hoher Blutdruck', 'Kann die feinen Filter der Nieren schädigen'],
    ],
    ['Die Haut übernimmt alle Aufgaben der Niere'],
    'Fällt die Niere aus, muss das Blut künstlich gereinigt oder die Niere ersetzt werden. Vorbeugen kann man durch gesunde Lebensweise.',
    'Bei der Dialyse fließt das Blut durch einen Filter außerhalb des Körpers. Sie dauert mehrere Stunden und wird meist dreimal pro Woche wiederholt.',
  ),
  h.classify(
    'organspende-argumente',
    'Ordne die Argumente zu: Unterstützen sie die Organspende, oder drücken sie ein Bedenken aus?',
    ['Spricht für Organspende', 'Bedenken'],
    [
      ['Eine gespendete Niere kann einem Kranken jahrelang die Dialyse ersparen.', 0],
      ['Manche Menschen fürchten, dass der Tod zu früh festgestellt wird.', 1],
      ['Auf der Warteliste sterben Menschen, weil Organe fehlen.', 0],
      ['Viele haben Angst vor Missbrauch und Organhandel.', 1],
      ['Ein Spenderorgan kann das Leben mehrerer Menschen retten.', 0],
    ],
    'Die Organspende wirft Fragen von Hilfe und Vertrauen auf. Jede Position verdient eine sachliche Begründung.',
    'In Deutschland entscheidet jeder Mensch freiwillig und kann sich im Organspendeausweis festlegen. Über die Regeln wird politisch weiter diskutiert.',
  ),
  h.mc(
    'lebendspende',
    'Warum kann ein gesunder Mensch eine seiner beiden Nieren spenden?',
    'Eine gesunde Niere kann die Aufgaben beider übernehmen',
    [
      'Die zweite Niere wächst nach der Spende vollständig nach',
      'Die Nieren sind für den Körper nicht wichtig',
      'Die Leber übernimmt dann die gesamte Harnbildung',
    ],
    'Eine Niere reicht in der Regel aus, weil eine gesunde Niere deutlich mehr leisten kann als nötig. Trotzdem ist die Spende eine ernste Entscheidung.',
    'Jeder Mensch hat normalerweise zwei Nieren. Eine Lebendspende ist nur unter strengen medizinischen und ethischen Regeln möglich.',
  ),
  h.calc(
    'dialyse-stunden',
    'Eine Patientin geht in dieser Aufgabe dreimal pro Woche zur Dialyse, jedes Mal vier Stunden lang. Wie viele Stunden sind das in 52 Wochen?',
    624,
    'h',
    '3 · 4 h · 52 = 624 h',
    'Pro Woche sind es 12 Stunden. Auf 52 Wochen hochgerechnet ergeben sich 624 Stunden.',
    'Die Behandlung bedeutet für Betroffene einen hohen Zeitaufwand. Mit einer Spenderniere entfällt er meist.',
  ),
  h.calc(
    'harn-wasser',
    'In dieser Aufgabe werden in den Nieren am Tag 150 l Flüssigkeit aus dem Blut abgefiltert. Davon werden 148,5 l wieder in das Blut aufgenommen. Wie viel Harn bleibt übrig?',
    1.5,
    'l',
    '150 l − 148,5 l = 1,5 l',
    'Nur ein kleiner Rest von 1,5 l verlässt als Harn den Körper. Der Körper gewinnt fast alles Wasser zurück.',
    'Die Nieren filtern viel und nehmen das Nützliche wieder auf. Übrig bleiben Abfallstoffe und überschüssiges Wasser.',
  ),
  h.curve(
    'schweiss',
    'Der Körper kühlt sich durch Schwitzen. Je wärmer die Umgebung, desto mehr Schweiß gibt die Haut ab.',
    {
      question:
        'In dieser Aufgabe gibt eine ruhende Person bei 20 °C kaum Schweiß ab. Ab etwa 25 °C schwitzt sie zunehmend, bei 40 °C etwa 400 ml pro Stunde. Zeichne die Schweißabgabe in Abhängigkeit von der Umgebungstemperatur.',
      xAxis: { min: 10, max: 40, step: 5, label: 'Umgebungstemperatur in °C' },
      yAxis: { min: 0, max: 500, step: 100, label: 'Schweißabgabe in ml/h' },
      sample: [
        [10, 10],
        [20, 20],
        [25, 50],
        [30, 150],
        [35, 280],
        [40, 400],
      ],
      features: [
        { type: 'monotonic', dir: 'increasing', from: 25, to: 40, minChange: 200 },
        { type: 'endsAt', y: 400, tol: 90 },
        { type: 'passesThrough', x: 15, y: 15, tolY: 70 },
      ],
      solution: 'Bei Kühle bleibt die Abgabe niedrig, ab etwa 25 °C steigt sie immer steiler auf etwa 400 ml pro Stunde bei 40 °C.',
      explanation: 'Bei Wärme verdunstet mehr Schweiß auf der Haut und entzieht dem Körper Wärme. So bleibt die Körpertemperatur gleich.',
    },
  ),
  h.multi(
    'haut-aufgaben',
    'Welche Aufgaben hat die Haut?',
    ['Schutz vor Keimen und UV-Strahlung', 'Regelung der Körpertemperatur', 'Wahrnehmung von Berührung und Wärme'],
    ['Verdauung der Nahrung im Darm', 'Bildung roter Blutzellen im Körper'],
    'Die Haut schützt, reguliert die Temperatur und enthält Sinneszellen. Verdauung und Blutbildung gehören zu anderen Organen.',
    'Die Haut ist das größte Organ des Menschen. Sie bedeckt den ganzen Körper und besteht aus mehreren Schichten.',
  ),
  h.text(
    'melanin',
    'Wie heißt der braune Farbstoff der Haut, der vor UV-Strahlung schützt und bei Sonne stärker gebildet wird?',
    ['Melanin'],
    'Melanin',
    'Dieser Farbstoff nimmt UV-Strahlung auf und schützt so das Erbgut der Hautzellen.',
    'Die Bräunung ist eine Schutzreaktion der Haut. Sie schützt nur begrenzt, Sonnenbrand bedeutet dennoch Zellschäden.',
  ),
  h.cloze(
    'harn-blut',
    'Ergänze den fehlenden Begriff.',
    'Der Harn wird in den Nieren aus dem ___ gebildet.',
    [['Blut']],
    'Die Nieren filtern das Blut und bilden daraus den Harn.',
    'Pro Tag fließt eine sehr große Flüssigkeitsmenge durch beide Nieren. Dabei werden Abfallstoffe und überschüssiges Wasser abgetrennt.',
  ),
  h.classify(
    'ausscheidung-weg',
    'Über welches Organ verlässt der Stoff hauptsächlich den Körper? Ordne zu.',
    ['Lunge', 'Haut', 'Niere'],
    [
      ['Kohlenstoffdioxid', 0],
      ['Harnstoff', 2],
      ['Schweiß zur Kühlung', 1],
      ['Überschüssige Salze und Wasser (Harn)', 2],
    ],
    'Gasförmige Abfälle verlassen den Körper über die Lunge, Harnstoff mit dem Harn, Wärme mit dem Schweiß.',
    'Ausscheidungen sind Stoffe, die der Körper nicht mehr braucht. Sie entstehen beim Stoffwechsel und müssen entfernt werden.',
  ),
)

// ═══ lb3 Gesunderhaltung von Atmung und Ausscheidung (leeres Thema, eigene ID) ═══

const s = bank('ges', 'Wikipedia: Gesundheitsförderung', 'https://de.wikipedia.org/wiki/Gesundheitsf%C3%B6rderung')

const ORGANE_SCHUTZ = gen(
  s.cause(
    'schutz-nutzen',
    'Welchen Nutzen hat die Maßnahme? Ordne zu. Ein Nutzen bleibt übrig.',
    [
      ['Mittags im Schatten bleiben und eincremen', 'Weniger UV-Schäden an der Haut'],
      ['Täglich genug Wasser trinken', 'Nieren und Harnwege werden gespült'],
      ['Nicht rauchen', 'Flimmerhärchen und Lungenbläschen bleiben gesund'],
      ['Regelmäßig Ausdauersport treiben', 'Die Lunge arbeitet leistungsfähiger'],
    ],
    ['Das Blut wird dünner und fließt dadurch schneller'],
    'Wer vorbeugt, erhält Atmung und Ausscheidung. Vieles ist mit einfachen Mitteln möglich.',
    'Vorbeugung heißt Prävention. Sie kostet meist weniger als das spätere Behandeln von Krankheiten.',
  ),
  s.classify(
    'verhalten-wirkung',
    'Fördert oder schadet das Verhalten Lunge, Haut oder Nieren? Ordne zu.',
    ['Schützt die Gesundheit', 'Schadet der Gesundheit'],
    [
      ['Rauchen', 1],
      ['Sonnenbrand in Kauf nehmen', 1],
      ['Regelmäßig genug trinken', 0],
      ['Ausdauersport', 0],
      ['Besuch im Solarium', 1],
      ['Dauerhaft Schmerzmittel ohne ärztlichen Rat', 1],
    ],
    'Rauchen, Sonnenbrand, Solarium und dauerhaft eingenommene Schmerzmittel schädigen Organe. Trinken und Bewegung tun ihnen gut.',
    'Nieren, Lunge und Haut sind Dauerarbeiter. Schäden entstehen oft schleichend und werden erst spät bemerkt.',
  ),
  s.multi(
    'hautkrebs-schutz',
    'Welche Maßnahmen schützen vor Hautkrebs?',
    ['In der Mittagszeit die Sonne meiden', 'Sonnenschutz mit hohem Lichtschutzfaktor', 'Kleidung und Kopfbedeckung tragen'],
    ['Sich vor dem Sonnenbad mit Öl einreiben', 'Im Solarium vor dem Urlaub vorbräunen'],
    'Schatten, Kleidung und Sonnencreme verringern die UV-Belastung. Öl und Solarium erhöhen sie.',
    'UV-Strahlung schädigt das Erbgut der Hautzellen. Solche Schäden sammeln sich über Jahre und können Hautkrebs auslösen.',
  ),
  s.calc(
    'raucherkosten',
    'Eine Packung mit 20 Zigaretten kostet in dieser Aufgabe 8,00 €. Eine Person raucht täglich eine Packung. Wie viel Geld gibt sie in einem Jahr mit 365 Tagen dafür aus?',
    2920,
    '€',
    '365 · 8,00 € = 2 920 €',
    'Für ein Jahr ergeben sich 2 920 €. Dazu kommen die gesundheitlichen Kosten.',
    'Rauchen belastet nicht nur die Gesundheit, sondern auch den Geldbeutel. Wer aufhört, spart sofort und verbessert seine Lungenfunktion.',
  ),
  s.calc(
    'lichtschutz',
    'Ein Kind bekommt in dieser Aufgabe ohne Schutz nach 10 Minuten Sonnenbrand. Die Schutzzeit mit Sonnencreme berechnet man als Eigenschutzzeit mal Lichtschutzfaktor. Wie lang ist die Schutzzeit mit Lichtschutzfaktor 20?',
    200,
    'min',
    '10 min · 20 = 200 min',
    'Mit Faktor 20 verlängert sich die Zeit auf 200 Minuten. Nachcremen verlängert sie nicht.',
    'Der Lichtschutzfaktor gibt an, wie lange man sich mit dem Mittel länger in der Sonne aufhalten kann. Gute Mittel schützen nur bei dicker Schicht.',
  ),
  s.mc(
    'passivrauchen',
    'Welche Aussage zum Passivrauchen ist richtig?',
    'Auch Menschen neben Rauchern nehmen Schadstoffe auf',
    [
      'Passivrauchen ist für alle völlig ungefährlich',
      'Nur Kinder atmen den Rauch in der Nähe mit',
      'Der Rauch wird in Innenräumen vollständig herausgefiltert',
    ],
    'Wer Rauch einatmet, nimmt Schadstoffe auf, auch ohne selbst zu rauchen. Kinder sind besonders gefährdet.',
    'In Autos, Schulen und Gaststätten gelten deshalb Rauchverbote. Sie sollen vor allem die Gesundheit der Nichtraucher schützen.',
  ),
  s.curve(
    'uv-tag',
    'Die UV-Strahlung der Sonne hängt vom Stand der Sonne ab. Sie wirkt je nach Tageszeit unterschiedlich stark auf die Haut.',
    {
      question:
        'An einem klaren Sommertag steht die Sonne um 13 Uhr am höchsten. In dieser Aufgabe liegt der UV-Index morgens und abends bei etwa 1 und mittags bei etwa 8. Zeichne den Verlauf des UV-Index zwischen 6 und 20 Uhr.',
      xAxis: { min: 6, max: 20, step: 2, label: 'Uhrzeit' },
      yAxis: { min: 0, max: 10, step: 2, label: 'UV-Index' },
      sample: cdSamplesFromFunction((t) => 1 + 7 * Math.exp(-((t - 13) * (t - 13)) / 12), 6, 20, 29),
      features: [
        { type: 'maximum', x: 13, tol: 1.5 },
        { type: 'monotonic', dir: 'increasing', from: 7, to: 12, minChange: 3 },
        { type: 'monotonic', dir: 'decreasing', from: 14, to: 19, minChange: 3 },
      ],
      solution: 'Der Wert steigt vormittags an, erreicht mittags etwa 8 und fällt am Nachmittag wieder ab.',
      explanation: 'Steht die Sonne hoch, ist der Weg durch die Lufthülle kurz und die Strahlung stark. Darum sollte man mittags besonders auf Sonnenschutz achten.',
    },
  ),
  s.sort(
    'raucher-folgen',
    'Ordne die Folgen des Rauchens über die Jahre.',
    [
      'Rauch reizt die Atemwege und lähmt die Flimmerhärchen',
      'Schleim und Schmutz bleiben in den Atemwegen',
      'Häufiger Husten und Atemwegsinfekte',
      'Dauerhaft geschädigte Lunge mit Atemnot',
    ],
    'Die Schäden entwickeln sich Schritt für Schritt. Zuerst fällt die Reinigung aus, später wird das Lungengewebe zerstört.',
    'Bei Rauchern kommen Atemwegserkrankungen häufiger vor als bei Nichtrauchern. Wer aufhört, entlastet seine Lunge schon nach wenigen Wochen.',
  ),
  s.text(
    'organspendeausweis',
    'In welchem Dokument kann man seine Entscheidung zur Organspende festhalten? Schreibe das Wort.',
    ['Organspendeausweis', 'Organspende-Ausweis'],
    'Organspendeausweis',
    'Damit wissen Angehörige und Ärzte, wie man sich entschieden hat.',
    'Man kann dort Zustimmung, Ablehnung oder die Entscheidung einer anderen Person eintragen. Die Entscheidung bleibt freiwillig und kann jederzeit geändert werden.',
  ),
  s.text(
    'solarium-alter',
    'Ab welchem Alter dürfen Menschen in Deutschland ein Solarium benutzen? Schreibe die Zahl.',
    ['18', '18 Jahren', '18 Jahre'],
    '18 Jahre',
    'Für Minderjährige ist das Solarium aus Gesundheitsgründen verboten.',
    'Die UV-Strahlung ist für die Haut Jugendlicher besonders schädlich. Je früher Sonnenbrände auftreten, desto höher ist das Hautkrebsrisiko später.',
  ),
  s.match(
    'schadstoffe',
    'Welche Wirkung hat der Stoff oder die Strahlung? Eine Wirkung passt zu keinem der Beispiele.',
    ['Teer im Tabakrauch', 'Nikotin', 'Kohlenstoffmonoxid', 'UV-B-Strahlung'],
    [
      'Lagert sich in der Lunge ab und kann Krebs auslösen',
      'Macht abhängig und verengt Blutgefäße',
      'Blockiert den Sauerstofftransport im Blut',
      'Verursacht Sonnenbrand und kann Hautkrebs fördern',
    ],
    'Stärkt die Abwehrkräfte',
    'Jeder Stoff schadet auf andere Weise. Gemeinsam erklären sie, warum Rauchen und starke Sonneneinstrahlung gefährlich sind.',
    'Schädigungen entstehen oft erst nach vielen Jahren. Darum ist Vorbeugung in der Jugend besonders wichtig.',
  ),
  s.cause(
    'trinken',
    'Welche Folge hat das Trinkverhalten? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Dauerhaft zu wenig getrunken', 'Dunkler, konzentrierter Harn und Kopfschmerzen'],
      ['Heißes Wetter oder Sport', 'Mehr Wasserverlust durch Schwitzen'],
      ['Reichlich Wasser getrunken', 'Mehr, hellerer Harn'],
    ],
    ['Die Nieren stellen ihre Arbeit ein'],
    'Der Körper hält seinen Wasserhaushalt in einem engen Bereich. Mehr Verlust muss durch Trinken ausgeglichen werden.',
    'Der Durst ist ein spätes Warnsignal. Man sollte deshalb über den Tag verteilt regelmäßig trinken.',
  ),
  s.cloze(
    'flimmerhaerchen-luecke',
    'Ergänze den fehlenden Begriff.',
    'Rauchen schädigt die ___ der Atemwege, die Schleim samt Schmutz nach oben befördern.',
    [['Flimmerhärchen', 'Flimmerhaare', 'Flimmerhärchen']],
    'Die Flimmerhärchen reinigen die Atemwege und werden durch Rauch geschädigt.',
    'Die gesuchten Strukturen schlagen gleichmäßig in Richtung Rachen. Fällt diese Reinigung aus, müssen Raucher stärker husten.',
  ),
  s.calc(
    'trinkmenge',
    'Eine Jugendliche braucht in dieser Aufgabe 2,5 l Wasser am Tag. Ihre Nahrung liefert 0,8 l, und sie trinkt bisher 1,2 l. Wie viel Liter fehlen noch?',
    0.5,
    'l',
    '2,5 l − 0,8 l − 1,2 l = 0,5 l',
    'Zusammen mit der Nahrung kommen 2,0 l zusammen, also fehlen noch 0,5 l.',
    'An heißen Tagen und beim Sport ist der Bedarf höher. Dann sollte man bewusst mehr trinken.',
  ),
  s.mc(
    'muttermal',
    'Ein Muttermal verändert Größe, Form oder Farbe und blutet gelegentlich. Was ist das Richtige?',
    'Von einer Hautarztpraxis untersuchen lassen',
    [
      'Abwarten, bis es von selbst wieder verschwindet',
      'Mit regelmäßigen Sonnenbädern behandeln',
      'Selbst mit einer Schere ausschneiden',
    ],
    'Veränderungen an Hautmalen können auf Hautkrebs hinweisen. Früh erkannt, lässt sich Hautkrebs meist gut behandeln.',
    'Hautärzte untersuchen Leberflecken mit einem Hautmikroskop. Eine Früherkennungsuntersuchung wird von den Krankenkassen angeboten.',
  ),
)

// ═══ lb4 Knochen, Muskeln und Gelenke ═══════════════════════════════════════

const k = bank('ske', 'Wikipedia: Menschliches Skelett', 'https://de.wikipedia.org/wiki/Menschliches_Skelett')

const SKELETT = gen(
  k.img(
    'bild-skelett-a',
    'Beschrifte die Knochen des Oberkörpers.',
    SKELETON_UPPER_ASSET,
    ['schaedel', 'rippen', 'wirbelsaeule', 'oberarmknochen'],
    ['Becken', 'Oberschenkelknochen'],
    'Der Schädel liegt oben, die Rippen umschließen den Brustraum. Die Wirbelsäule verläuft in der Mitte, der Oberarmknochen im Arm.',
    'Das Skelett des Menschen besteht aus über 200 Knochen. Sie werden in Schädel, Rumpf und Gliedmaßen eingeteilt.',
  ),
  k.img(
    'bild-skelett-b',
    'Beschrifte die Knochen an der Vorderseite des Brustraums.',
    SKELETON_UPPER_ASSET,
    ['schluesselbein', 'brustbein', 'rippen'],
    ['Becken', 'Kniescheibe'],
    'Das Schlüsselbein verbindet Schulter und Brustbein. Das Brustbein schließt den Brustkorb vorne ab, die Rippen bilden die Seiten.',
    'Der Brustkorb schützt Herz und Lunge und hebt und senkt sich beim Atmen. Er ist dabei elastisch und trotzdem stabil.',
  ),
  k.img(
    'bild-skelett-c',
    'Beschrifte Knochen des Rumpfs und der Beine.',
    SKELETON_AXIAL_ASSET,
    ['brustkorb', 'becken', 'oberschenkel'],
    ['Schulterblatt', 'Schädel'],
    'Das Becken sitzt am unteren Ende des Rumpfs. Daran schließt der kräftige Oberschenkelknochen an.',
    'Das Becken trägt den Oberkörper und verbindet ihn mit den Beinen. Der Oberschenkelknochen ist der längste und stärkste Knochen des Körpers.',
  ),
  k.classify(
    'skelettbereiche',
    'Zu welchem Teil des Skeletts gehört der Knochen? Ordne zu.',
    ['Schädel', 'Rumpf', 'Gliedmaßen'],
    [
      ['Stirnbein', 0],
      ['Rippen', 1],
      ['Wirbel', 1],
      ['Oberschenkelknochen', 2],
      ['Unterkiefer', 0],
      ['Handwurzelknochen', 2],
    ],
    'Stirnbein und Unterkiefer gehören zum Schädel, Rippen und Wirbel zum Rumpf. Oberschenkel und Handwurzel zählen zu den Gliedmaßen.',
    'Das Skelett lässt sich in drei große Bereiche gliedern. Die Einteilung folgt der Lage der Knochen im Körper.',
  ),
  k.cause(
    'knochenversuch',
    'Was zeigt der Versuch mit Knochen? Ordne zu. Ein Ergebnis bleibt übrig.',
    [
      ['Knochen mehrere Tage in Essigsäure gelegt (entkalkt)', 'Wird biegsam wie Gummi'],
      ['Knochen stark erhitzt (ausgeglüht)', 'Wird spröde und zerfällt leicht'],
      ['Frischer, unbehandelter Knochen', 'Ist hart und zugleich etwas elastisch'],
    ],
    ['Wird noch härter und glasartig'],
    'Beim Entkalken verschwinden die harten Mineralstoffe, beim Ausglühen verbrennen die organischen Anteile. Erst beide zusammen machen den Knochen fest und elastisch.',
    'Knochen enthalten harte anorganische Stoffe und zähe organische Fasern. Diese Mischung ähnelt einem Verbundwerkstoff.',
  ),
  k.mc(
    'knochen-haerte',
    'Welche Stoffe verleihen dem Knochen seine Härte?',
    'Mineralstoffe wie Calciumsalze',
    ['Fett und Wasser aus dem Knochenmark', 'Rote Blutzellen aus dem Mark', 'Muskelfasern und Sehnen'],
    'Calciumsalze machen den Knochen druckfest. Die organischen Fasern geben ihm Zugfestigkeit.',
    'Knochen sind hart und trotzdem leicht. Ihr Material muss starken Druck und Zug aushalten.',
  ),
  k.match(
    'knochenformen',
    'Welcher Knochen gehört zu welcher Form? Ein Beispiel passt zu keiner Form.',
    ['Röhrenknochen', 'Platte Knochen', 'Kurze Knochen'],
    ['Oberschenkelknochen', 'Schulterblatt', 'Handwurzelknochen'],
    'Muskelfaser',
    'Röhrenknochen sind lang und innen hohl, platte Knochen schützen Organe, kurze Knochen sind klein und würfelförmig.',
    'Die Form eines Knochens passt zu seiner Aufgabe. Lange Knochen wirken als Hebel, platte als Schutzschild.',
  ),
  k.calc(
    'knochenzahl',
    'Ein Neugeborenes hat in dieser Aufgabe etwa 300 Knochenanlagen, ein Erwachsener etwa 206 Knochen. Wie viele Anlagen sind im Laufe des Wachstums miteinander verwachsen?',
    94,
    '',
    '300 − 206 = 94',
    'Die Differenz beträgt 94. Viele kleine Knochen verwachsen zu größeren, etwa im Kreuzbein oder am Schädel.',
    'Das Skelett eines Kindes besteht anfangs aus Knorpel, der später verknöchert. Daher verändert sich die Zahl der Knochen.',
  ),
  k.classify(
    'skelett-aufgaben',
    'Welche Aufgabe des Skeletts zeigt das Beispiel? Ordne zu.',
    ['Stütze', 'Schutz', 'Blutbildung', 'Bewegung'],
    [
      ['Die Wirbelsäule trägt den Körper', 0],
      ['Der Schädel umgibt das Gehirn', 1],
      ['Im roten Knochenmark entstehen Blutzellen', 2],
      ['Muskeln setzen an Knochen an und bewegen sie', 3],
    ],
    'Das Skelett trägt den Körper, schützt Organe, bildet Blut und ist der passive Teil des Bewegungssystems.',
    'Ohne Skelett wären wir formlos und könnten uns nicht gezielt bewegen. Der Knochen ist ein lebendes Organ.',
  ),
  k.sort(
    'roehrenknochen',
    'Ordne den Aufbau eines Röhrenknochens von außen nach innen.',
    ['Knochenhaut', 'Feste Knochenrinde', 'Markhöhle mit Knochenmark'],
    'Außen liegt die Knochenhaut, darunter die feste Rinde. Im Inneren befindet sich die Markhöhle mit dem Mark.',
    'Ein Röhrenknochen ist innen anders gebaut als außen. Der Aufbau macht ihn leicht und zugleich stabil.',
  ),
  k.text(
    'knochenhaut',
    'Wie heißt die dünne Außenschicht des Knochens, die Nerven und Blutgefäße enthält und beim Heilen von Brüchen hilft?',
    ['Knochenhaut'],
    'Knochenhaut',
    'Sie umhüllt den Knochen und versorgt ihn mit Blut. Verletzungen dieser Schicht tun sehr weh.',
    'Ein Schlag gegen das Schienbein trifft diese Schicht unmittelbar und tut deshalb besonders weh. Von ihr aus kann ein Knochen auch dicker werden.',
  ),
  k.multi(
    'knochen-wahr',
    'Was stimmt für Knochen?',
    ['Sie sind lebendes Gewebe mit Blutgefäßen', 'Im Knochenmark werden Blutzellen gebildet', 'Nach einem Bruch wachsen sie wieder zusammen'],
    ['Sie sind tote Stützen ohne Stoffwechsel', 'Sie bleiben ein Leben lang gleich'],
    'Knochen werden ständig auf- und abgebaut. Sie reagieren auf Belastung und heilen nach Brüchen.',
    'Der Umbau geht lebenslang weiter. Bewegung und Calcium machen Knochen widerstandsfähig.',
  ),
  k.mc(
    'calcium-jugend',
    'Warum ist ausreichend Calcium in der Jugend besonders wichtig?',
    'Der Körper baut jetzt viel Knochenmasse auf',
    [
      'Calcium macht die Haut dicker und fester',
      'Calcium wird in dieser Zeit zu Fett umgebaut',
      'Calcium steuert das Wachstum der Haare',
    ],
    'Wer in der Jugend viel Knochenmasse aufbaut, hat später stabilere Knochen. Milchprodukte und grünes Gemüse liefern Calcium.',
    'Mit etwa 30 Jahren erreichen die Knochen ihre größte Masse. Danach nimmt sie langsam ab.',
  ),
  k.cloze(
    'wirbelsaeule-luecke',
    'Ergänze den fehlenden Begriff.',
    'Die doppelt S-förmig gebogene Wirbelsäule wirkt beim Gehen und Springen wie eine ___ .',
    [['Feder']],
    'Die Biegungen der Wirbelsäule federn Stöße ab.',
    'Zusammen mit den Bandscheiben dämpft die Wirbelsäule Erschütterungen. So werden Gehirn und Organe geschont.',
  ),
  k.calc(
    'wirbelzahl',
    'Die frei beweglichen Wirbel der Wirbelsäule gliedern sich in 7 Halswirbel, 12 Brustwirbel und 5 Lendenwirbel. Wie viele sind es insgesamt?',
    24,
    '',
    '7 + 12 + 5 = 24',
    'Insgesamt sind es 24 frei bewegliche Wirbel. Darunter folgen Kreuzbein und Steißbein.',
    'Die Zahl der Halswirbel ist bei fast allen Säugetieren gleich, auch bei der Giraffe. Nur ihre Wirbel sind länger.',
  ),
  k.cause(
    'belastung-knochen',
    'Welche Wirkung hat das Verhalten auf die Knochen? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Regelmäßige Bewegung und Belastung', 'Knochen werden fester'],
      ['Lange Bettruhe oder Gips', 'Knochenmasse nimmt ab'],
      ['Dauerhafter Calciummangel', 'Knochen werden weich und brüchig'],
    ],
    ['Knochen wachsen unbegrenzt weiter'],
    'Knochen passen sich an die Belastung an. Fehlt der Reiz oder der Baustoff, geben sie Masse ab.',
    'Knochen sind lebendes Gewebe und werden laufend umgebaut. Der Umbau hängt von der Belastung und von der Versorgung mit Baustoffen ab.',
  ),
)

// ═══ lb4 Muskeln und Sehnen (leeres Thema, eigene ID) ═══════════════════════════

const mu = bank('mus', 'Wikipedia: Skelettmuskulatur', 'https://de.wikipedia.org/wiki/Skelettmuskulatur')

const MUSKELN = gen(
  mu.classify(
    'beuger-strecker',
    'Beugt oder streckt der Muskel das Gelenk? Ordne zu.',
    ['Beuger', 'Strecker'],
    [
      ['Zweiköpfiger Oberarmmuskel (Bizeps)', 0],
      ['Dreiköpfiger Oberarmmuskel (Trizeps)', 1],
      ['Muskel an der Vorderseite des Oberschenkels', 1],
      ['Muskeln an der Rückseite des Oberschenkels', 0],
    ],
    'Der Bizeps beugt den Ellbogen, der Trizeps streckt ihn. Am Knie beugt die Rückseite, die Vorderseite streckt.',
    'Beuger und Strecker liegen an gegenüberliegenden Seiten eines Gelenks. Sie arbeiten als Gegenspieler.',
  ),
  mu.cause(
    'gegenspieler',
    'Was geschieht bei der Arbeit der Gegenspieler? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Der Beuger zieht sich zusammen', 'Der Arm wird gebeugt, der Strecker wird gedehnt'],
      ['Der Strecker zieht sich zusammen', 'Der Arm streckt sich, der Beuger erschlafft'],
      ['Beide Muskeln spannen gleichzeitig an', 'Das Gelenk wird in einer Stellung festgehalten'],
    ],
    ['Der Muskel schiebt den Knochen aktiv zurück'],
    'Muskeln können nur ziehen. Für Bewegungen in zwei Richtungen braucht man deshalb zwei Muskeln.',
    'Das Zusammenspiel der Gegenspieler macht feine und kräftige Bewegungen möglich. Jeder Muskel setzt über Sehnen an den Knochen an.',
  ),
  mu.sort(
    'armbeugen',
    'Ordne den Ablauf beim Beugen des Arms.',
    [
      'Ein Nervenimpuls erreicht den Beuger',
      'Der Beuger zieht sich zusammen',
      'Die Sehnen übertragen den Zug auf den Unterarmknochen',
      'Der Unterarm wird gebeugt',
    ],
    'Ein Nervenreiz löst die Zusammenziehung aus. Die Sehnen leiten die Kraft an den Knochen weiter.',
    'Ohne Nervenimpuls bleibt ein Muskel schlaff. Der Befehl kommt aus dem Gehirn und läuft über Nerven zum Muskel.',
  ),
  mu.mc(
    'zwei-muskeln',
    'Warum braucht ein Gelenk zum Hin- und Herbewegen mindestens zwei Muskeln?',
    'Ein Muskel zieht sich zusammen, streckt sich aber nicht aktiv',
    [
      'Ein einzelner Muskel ist zu schwach für ein Gelenk',
      'Ein Muskel kann sich aktiv verlängern und verkürzen',
      'Zwei Muskeln arbeiten schneller als ein einzelner Nerv',
    ],
    'Ein Muskel verkürzt sich aktiv, verlängert sich aber nicht von allein. Der Gegenspieler dehnt ihn wieder.',
    'Diese Eigenschaft gilt für alle Skelettmuskeln. Darum liegen sie fast immer in Paaren um die Gelenke.',
  ),
  mu.text(
    'sehne',
    'Wie heißt das kräftige, kaum dehnbare Band aus Bindegewebe, mit dem ein Muskel am Knochen befestigt ist?',
    ['Sehne', 'Sehnen'],
    'Sehne',
    'Es überträgt die Zugkraft des Muskels auf den Knochen. Besonders bekannt ist die an der Ferse.',
    'Solche Verbindungen sind sehr reißfest. Bei Überlastung können sie dennoch reißen oder sich entzünden.',
  ),
  mu.match(
    'bau-muskel',
    'Welcher Teil des Bewegungssystems passt zur Beschreibung? Eine Beschreibung passt zu keinem Teil.',
    ['Muskelfaser', 'Sehne', 'Gelenkband', 'Muskelbauch'],
    [
      'Einzelne, sehr lange Muskelzelle',
      'Verbindet Muskel mit Knochen',
      'Verbindet Knochen mit Knochen',
      'Verdickter, sich zusammenziehender Teil des Muskels',
    ],
    'Gelenkfläche aus Knorpel',
    'Ein Muskel besteht aus vielen Fasern, die zu Bündeln zusammengefasst sind. An den Enden gehen sie in Sehnen über.',
    'Die Muskelfasern sind von Bindegewebe umhüllt. Es gibt dem Muskel Form und leitet die Kraft weiter.',
  ),
  mu.stopRead(
    'stoppuhr-halten',
    'Wenn ein Muskel dauerhaft Kraft aufbringen muss, ermüdet er. Wie schnell das geschieht, kann man mit einer Stoppuhr messen.',
    {
      question: 'Ein Schüler hält ein Buch mit ausgestrecktem Arm, bis der Arm zu zittern beginnt. Die Stoppuhr zeigt die Zeit. Lies sie ab.',
      value: 47.2,
      solution: 'Der Arm hielt 47,2 s.',
      explanation: 'Die Zeiger zeigen 47,2 s. Bei Ermüdung sinkt die Kraft, und der Muskel beginnt zu zittern.',
    },
  ),
  mu.curve(
    'ermuedung',
    'Bei wiederholter Anstrengung ermüdet ein Muskel. Seine Kraft nimmt dann ab, bis er sich erholt.',
    {
      question:
        'Eine Schülerin drückt eine Minute lang immer wieder mit größter Anstrengung einen Federgriff zusammen. In dieser Aufgabe beginnt sie mit 100 % ihrer Kraft und hat am Ende nur noch etwa 40 %. Zeichne den Kraftverlauf.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Zeit in s' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Kraft in % des Anfangswerts' },
      sample: cdSamplesFromFunction((t) => 40 + 60 * Math.exp(-t / 25), 0, 60, 13),
      features: [
        { type: 'startsAt', y: 100, tol: 12 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 60, minChange: 40 },
        { type: 'endsAt', y: 40, tol: 15 },
      ],
      solution: 'Die Kraft beginnt bei 100 %, sinkt anfangs schnell und später langsamer auf etwa 40 %.',
      explanation: 'Der Muskel verbraucht seinen Energievorrat und bildet Abfallstoffe. Seine Leistung geht deshalb zurück.',
    },
  ),
  mu.calc(
    'muskelmasse',
    'Bei einem Erwachsenen machen die Skelettmuskeln in dieser Aufgabe etwa 40 % der Körpermasse aus. Wie viele Kilogramm sind das bei 70 kg Körpermasse?',
    28,
    'kg',
    '70 kg · 0,40 = 28 kg',
    '40 % von 70 kg sind 28 kg. Die Muskeln sind damit das größte Organsystem.',
    'Viele Skelettmuskeln werden willkürlich gesteuert. Zusammen verbrauchen sie sehr viel Energie.',
  ),
  mu.calc(
    'training-wdh',
    'Ein Schüler macht in dieser Aufgabe drei Sätze Armbeugen mit je zwölf Wiederholungen und trainiert dreimal pro Woche. Wie viele Armbeugen sind das in vier Wochen?',
    432,
    '',
    '3 · 12 · 3 · 4 = 432',
    'Pro Training sind es 36 Wiederholungen, pro Woche 108 und in vier Wochen 432.',
    'Regelmäßiges Training lässt die Muskelfasern dicker werden. Pausen zwischen den Einheiten sind für den Aufbau wichtig.',
  ),
  mu.classify(
    'muskelarten',
    'Zu welcher Muskelart gehört das Beispiel? Ordne zu.',
    ['Skelettmuskel', 'Herzmuskel', 'Glatte Muskulatur'],
    [
      ['Oberarmbizeps', 0],
      ['Muskeln der Darmwand', 2],
      ['Muskel, der das Blut durch den Körper pumpt', 1],
      ['Zwerchfell', 0],
      ['Muskulatur der Magenwand', 2],
    ],
    'Skelettmuskeln bewegen Knochen, der Herzmuskel pumpt Blut, glatte Muskulatur bewegt Organe wie Magen und Darm.',
    'Nur Skelettmuskeln lassen sich meist bewusst steuern. Herz und Darm arbeiten ohne unser Zutun.',
  ),
  mu.multi(
    'training-wahr',
    'Was stimmt für das Training von Muskeln?',
    ['Regelmäßige Belastung lässt die Muskelfasern dicker werden', 'Kräftige Muskeln entlasten die Gelenke'],
    ['Muskeln wachsen am besten ganz ohne Belastung', 'Ungenutzte Muskeln werden zu Knochen'],
    'Belastete Muskeln passen sich an und werden kräftiger. Fehlt die Belastung, bilden sie sich zurück.',
    'Der Körper baut Muskulatur nur auf, wenn sie gebraucht wird. Gut trainierte Muskeln stabilisieren die Gelenke.',
  ),
  mu.cause(
    'muskelarbeit',
    'Welche Begleiterscheinung hat die Muskelarbeit? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Intensive Muskelarbeit', 'Atmung und Puls steigen, mehr Sauerstoff wird gebraucht'],
      ['Muskeln arbeiten', 'Wärme wird frei, der Körper erwärmt sich'],
      ['Zittern bei Kälte', 'Die Muskeln erzeugen zusätzliche Wärme'],
      ['Dauerbelastung ohne Pause', 'Der Muskel ermüdet und die Leistung sinkt'],
    ],
    ['Die Knochen werden dadurch kürzer'],
    'Muskeln wandeln gespeicherte Energie in Bewegung und Wärme um. Dabei verbrauchen sie Sauerstoff und Traubenzucker.',
    'Nur ein Teil der Energie wird zu Bewegung, der Rest wird Wärme. Deshalb wird einem bei Anstrengung warm.',
  ),
  mu.cloze(
    'gegenspieler-luecke',
    'Ergänze den fehlenden Begriff.',
    'Beuger und Strecker arbeiten als ___ , denn sie bewegen ein Gelenk in entgegengesetzte Richtungen.',
    [['Gegenspieler', 'Antagonisten']],
    'Muskeln mit entgegengesetzter Wirkung nennt man Gegenspieler.',
    'Dieses Prinzip heißt Antagonismus. Es kommt in nahezu allen Gelenken des Körpers vor.',
  ),
)

// ═══ lb4 Gelenkarten und Bewegung (leeres Thema, eigene ID) ════════════════════════

const ge = bank('gel', 'Wikipedia: Gelenk', 'https://de.wikipedia.org/wiki/Gelenk_(Anatomie)')

const GELENKE = gen(
  ge.curve(
    'kniewinkel',
    'Der Winkel im Kniegelenk wird zwischen Oberschenkel und Unterschenkel gemessen. Gestreckt sind es 180°, beim Beugen wird der Winkel kleiner.',
    {
      question:
        'Eine Person macht eine Kniebeuge. In dieser Aufgabe steht sie aufrecht (Kniewinkel 180°), erreicht nach 3 s die tiefste Stellung bei etwa 70° und steht nach 6 s wieder aufrecht. Zeichne den Kniewinkel.',
      xAxis: { min: 0, max: 6, step: 1, label: 'Zeit in s' },
      yAxis: { min: 40, max: 200, step: 40, label: 'Kniewinkel in Grad' },
      sample: cdSamplesFromFunction((t) => 125 + 55 * Math.cos((Math.PI * t) / 3), 0, 6, 25),
      features: [
        { type: 'startsAt', y: 180, tol: 20 },
        { type: 'minimum', x: 3, tol: 0.9 },
        { type: 'endsAt', y: 180, tol: 25 },
      ],
      solution: 'Der Winkel sinkt von 180° auf etwa 70° nach 3 s und steigt danach wieder auf 180°.',
      explanation: 'Beim Beugen verkleinert sich der Winkel, beim Aufrichten wird er wieder größer. Das Kniegelenk arbeitet wie ein Scharnier.',
    },
  ),
  ge.text(
    'arthrose',
    'Wenn sich der Gelenkknorpel im Laufe der Zeit stark abnutzt, entsteht eine schmerzhafte Gelenkerkrankung. Wie heißt sie?',
    ['Arthrose'],
    'Arthrose',
    'Sie tritt meist im höheren Alter auf, kann aber durch Verletzungen oder dauernde Fehlbelastung früher entstehen.',
    'Betroffene haben Schmerzen und Steifheit im Gelenk. Gezielte Bewegung und gesundes Körpergewicht lindern die Beschwerden.',
  ),
  ge.match(
    'gelenkart-beispiel',
    'Welche Gelenkart passt zum Beispiel? Ein Beispiel passt zu keiner der Gelenkarten.',
    ['Kugelgelenk', 'Scharniergelenk', 'Drehgelenk', 'Sattelgelenk'],
    [
      'Schultergelenk',
      'Ellbogengelenk',
      'Gelenk zwischen erstem und zweitem Halswirbel',
      'Daumengrundgelenk',
    ],
    'Schädelnaht',
    'Kugelgelenke sind sehr beweglich, Scharniergelenke beugen und strecken. Drehgelenke ermöglichen das Drehen, Sattelgelenke zwei Bewegungsrichtungen.',
    'Die Form der Gelenkflächen bestimmt die Bewegungsmöglichkeiten. Je mehr Richtungen, desto beweglicher, aber auch desto weniger stabil.',
  ),
  ge.classify(
    'bewegungsrichtungen',
    'In wie vielen Richtungen lässt sich das Gelenk bewegen? Ordne zu.',
    ['Nur beugen und strecken', 'Nach vielen Seiten und mit Drehung'],
    [
      ['Hüftgelenk', 1],
      ['Fingermittelgelenk', 0],
      ['Kniegelenk', 0],
      ['Schultergelenk', 1],
    ],
    'Finger und Knie wirken wie ein Scharnier. Hüfte und Schulter erlauben Bewegungen in alle Richtungen.',
    'Je beweglicher ein Gelenk ist, desto mehr muss es von Muskeln und Bändern gesichert werden. Die Form der Gelenkflächen bestimmt die Beweglichkeit.',
  ),
  ge.match(
    'bau-gelenk',
    'Welche Aufgabe hat der Teil des Gelenks? Eine Aufgabe passt zu keinem Teil.',
    ['Gelenkkopf', 'Gelenkpfanne', 'Gelenkknorpel', 'Gelenkschmiere'],
    [
      'Gewölbtes Ende eines Knochens',
      'Passende Vertiefung am Gegenknochen',
      'Glatte, elastische Gleitschicht auf den Knochenenden',
      'Flüssigkeit im Gelenkspalt, die die Reibung verringert',
    ],
    'Verbindet den Muskel mit dem Knochen',
    'Kopf und Pfanne passen wie Stecker und Buchse zusammen. Knorpel und Gelenkschmiere sorgen für reibungsarme Bewegung.',
    'Eine Gelenkkapsel umschließt den Gelenkspalt und hält die Flüssigkeit. Bänder verstärken sie von außen.',
  ),
  ge.cause(
    'gelenkschaeden',
    'Welche Verletzung oder Erkrankung hat die Ursache? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Gelenkkopf springt aus der Pfanne', 'Ausrenkung (Auskugeln)'],
      ['Bänder werden überdehnt', 'Verstauchung'],
      ['Gelenkknorpel nutzt sich stark ab', 'Schmerzen bei Bewegung (Arthrose)'],
      ['Ein Knochen wird durch Gewalt durchtrennt', 'Knochenbruch'],
    ],
    ['Muskelkater durch Milchsäure im Gelenk'],
    'Gelenke können auf unterschiedliche Weise geschädigt werden. Die Behandlung richtet sich nach der Art der Verletzung.',
    'Gelenke sind durch Kapsel, Bänder und Muskeln gesichert. Bei zu starker Gewalt oder ständiger Überlastung kann diese Sicherung versagen.',
  ),
  ge.mc(
    'meniskus-aufgabe',
    'Im Kniegelenk liegen zwei knorpelige Scheiben zwischen Oberschenkel und Schienbein. Welche Aufgabe haben sie?',
    'Sie verteilen den Druck und dämpfen Stöße',
    [
      'Sie verbinden den Muskel mit dem Knochen',
      'Sie bilden die Gelenkschmiere',
      'Sie schützen die Kniescheibe vor UV-Licht',
    ],
    'Diese Scheiben passen die Gelenkflächen aneinander an und fangen Belastungen ab. Beim Sport können sie einreißen.',
    'Besonders Drehbewegungen unter Belastung schädigen diese Strukturen. Bei Fußballern und Skifahrern kommt das häufig vor.',
  ),
  ge.text(
    'drehgelenk',
    'Welche Gelenkart ermöglicht das Drehen des Kopfes, etwa beim Kopfschütteln für „Nein“, zwischen den beiden obersten Halswirbeln?',
    ['Drehgelenk', 'Zapfengelenk'],
    'Drehgelenk',
    'Ein Knochenfortsatz dreht sich wie ein Zapfen im Ring des benachbarten Wirbels.',
    'Das erste Halswirbelgelenk trägt den Schädel. Das zweite besitzt einen Zapfen, um den sich der Kopf dreht.',
  ),
  ge.cloze(
    'band-sehne',
    'Ergänze den fehlenden Begriff.',
    'Bänder halten die Knochen eines Gelenks zusammen. Sehnen verbinden dagegen die Muskeln mit den ___ .',
    [['Knochen']],
    'Sehnen verbinden Muskeln mit Knochen.',
    'Beide bestehen aus zähem Bindegewebe, haben aber verschiedene Aufgaben. Man verwechselt sie im Alltag leicht.',
  ),
  ge.calc(
    'bewegungsumfang',
    'Der Ellbogen ist gestreckt bei 180° und kann bis zu einem Beugewinkel von 45° gebeugt werden. Um wie viel Grad lässt sich der Winkel verändern?',
    135,
    '°',
    '180° − 45° = 135°',
    'Der Bewegungsumfang beträgt 135°. Mehr lässt das Scharniergelenk nicht zu.',
    'Ärzte messen den Bewegungsumfang von Gelenken in Winkelgraden. So vergleichen sie gesunde und eingeschränkte Gelenke.',
  ),
  ge.multi(
    'gelenk-wahr',
    'Welche Aussagen zu Gelenken stimmen?',
    [
      'Kugelgelenke erlauben Bewegungen in viele Richtungen',
      'Gelenkschmiere verringert die Reibung',
      'Gelenkknorpel wirkt als Stoßdämpfer',
    ],
    ['Gelenke sind fest verwachsen', 'Die Gelenkpfanne besteht aus Muskelgewebe'],
    'Gelenke sind beweglich und mit Knorpel und Gelenkflüssigkeit ausgestattet. Die Pfanne ist ein Knochenteil.',
    'Gelenke sind echte Hohlräume zwischen zwei Knochen. Eine Kapsel umschließt den Raum und hält die Flüssigkeit.',
  ),
  ge.classify(
    'knochenverbindungen',
    'Wie sind die Knochen verbunden? Ordne zu.',
    ['Beweglich (Gelenk)', 'Fest (Naht oder Verwachsung)', 'Leicht beweglich (Knorpelscheiben)'],
    [
      ['Ellbogen', 0],
      ['Schädelnähte', 1],
      ['Wirbel mit Bandscheiben dazwischen', 2],
      ['Hüftgelenk', 0],
      ['Kreuzbein, aus Wirbeln verwachsen', 1],
    ],
    'Gelenke sind beweglich, Nähte und Verwachsungen sind starr, Bandscheiben erlauben geringe Bewegungen. Jede Verbindung passt zu ihrer Aufgabe.',
    'Stabilität und Beweglichkeit widersprechen sich oft. Die Art der Verbindung richtet sich nach der Aufgabe.',
  ),
  ge.sort(
    'gelenkschnitt',
    'Ordne die Schichten durch ein Gelenk von einem Knochen zum anderen.',
    [
      'Knochen mit dem Gelenkkopf',
      'Gelenkknorpel',
      'Gelenkspalt mit Gelenkschmiere',
      'Gelenkknorpel der Pfanne',
      'Knochen mit der Gelenkpfanne',
    ],
    'Zwischen den Knochen liegen zwei Knorpelschichten und der Gelenkspalt mit Flüssigkeit. So gleiten die Knochen reibungsarm.',
    'Die Gelenkschmiere ernährt den Knorpel, der selbst keine Blutgefäße hat. Bewegung hält ihn gesund.',
  ),
  ge.text(
    'meniskus-name',
    'Zwischen Oberschenkelknochen und Schienbein liegen zwei halbmondförmige Knorpelscheiben. Wie heißt eine solche Scheibe im Singular?',
    ['Meniskus'],
    'Meniskus',
    'Sie ist ein Puffer im Kniegelenk, der Stöße auffängt.',
    'Ein Einriss entsteht oft bei schnellen Drehbewegungen des Knies. Er kann starke Schmerzen verursachen.',
  ),
  ge.mc(
    'aufwaermen',
    'Warum sollte man sich vor dem Sport aufwärmen?',
    'Muskeln werden besser durchblutet und beweglicher',
    [
      'Die Knochen werden dadurch kurzzeitig kürzer',
      'Der Körper bildet sofort neue Gelenke',
      'Die Gelenkpfanne wird dadurch deutlich größer',
    ],
    'Beim Aufwärmen steigen Durchblutung und Gelenkbeweglichkeit. Das verringert die Verletzungsgefahr.',
    'Kalte Muskeln und Bänder reißen leichter. Leichtes Laufen und Dehnen bereiten den Körper vor.',
  ),
)

// ═══ lb4 Haltung und Haltungsschäden (leeres Thema, eigene ID) ═══════════════════

const ha = bank('hal', 'Wikipedia: Körperhaltung', 'https://de.wikipedia.org/wiki/K%C3%B6rperhaltung')

const HALTUNG = gen(
  ha.classify(
    'haltung-verhalten',
    'Ist das Verhalten günstig oder ungünstig für den Rücken? Ordne zu.',
    ['Günstig für den Rücken', 'Ungünstig für den Rücken'],
    [
      ['Schulranzen auf beiden Schultern tragen', 0],
      ['Stundenlang gebeugt auf das Handy schauen', 1],
      ['Schwere Dinge mit geradem Rücken aus den Knien heben', 0],
      ['Tasche immer nur auf einer Schulter tragen', 1],
      ['Zwischen Sitzen und Stehen wechseln', 0],
      ['Dauerhaft mit rundem Rücken sitzen', 1],
    ],
    'Gleichmäßige Belastung und Abwechslung entlasten den Rücken. Einseitige Haltung über lange Zeit belastet ihn.',
    'Der Rücken ist für Bewegung gemacht, nicht für Dauerhaltung. Wer viel sitzt, sollte regelmäßig aufstehen.',
  ),
  ha.cause(
    'haltungsschaeden',
    'Welcher Haltungsschaden kann daraus entstehen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Dauerhaftes Sitzen mit rundem Rücken', 'Rundrücken'],
      ['Ständig einseitige Belastung', 'Seitliche Verbiegung der Wirbelsäule'],
      ['Schwache Bauch- und Rückenmuskulatur', 'Verstärkte Krümmung im unteren Rücken (Hohlkreuz)'],
      ['Dauerhaft zu schwere Lasten', 'Überlastung der Bandscheiben'],
    ],
    ['Die Knochen werden leichter und brechen nie'],
    'Haltungsschäden entstehen durch einseitige oder zu starke Belastung und mangelnde Muskelkraft. Oft beginnt es schon in der Kindheit.',
    'Die Wirbelsäule verändert sich unter Dauerbelastung. Kräftige Muskeln halten sie in der richtigen Form.',
  ),
  ha.match(
    'fachbegriffe-haltung',
    'Welcher Fachbegriff passt zur Beschreibung? Eine Beschreibung passt zu keinem Begriff.',
    ['Skoliose', 'Hohlkreuz', 'Rundrücken', 'Bandscheibe'],
    [
      'Seitliche Verbiegung der Wirbelsäule',
      'Verstärkte Krümmung der Lendenwirbelsäule nach vorn',
      'Verstärkte Rundung der Brustwirbelsäule nach hinten',
      'Elastische Pufferscheibe zwischen zwei Wirbeln',
    ],
    'Verkürzte Sehne am Fuß',
    'Diese Fachbegriffe stammen aus der Orthopädie. Sie beschreiben Form und Bau der Wirbelsäule.',
    'Eine gesunde Wirbelsäule ist von der Seite doppelt S-förmig gekrümmt. Von hinten sieht sie gerade aus.',
  ),
  ha.calc(
    'ranzen-gewicht',
    'Ein Schulranzen sollte in dieser Aufgabe höchstens 10 % der Körpermasse wiegen. Eine Schülerin hat 40 kg Körpermasse, ihr Ranzen wiegt 6,2 kg. Um wie viel kg ist er zu schwer?',
    2.2,
    'kg',
    '10 % von 40 kg = 4 kg; 6,2 kg − 4 kg = 2,2 kg',
    'Erlaubt wären 4 kg, der Ranzen wiegt 6,2 kg und ist damit 2,2 kg zu schwer.',
    'Zu schwere Ranzen belasten Rücken und Haltung. Nur Nötiges einpacken und beide Gurte verwenden.',
  ),
  ha.calc(
    'pausen',
    'In dieser Aufgabe soll man bei längerem Sitzen alle 45 Minuten eine Bewegungspause machen. Wie viele Pausen sind in einem Schultag mit 360 Minuten Unterricht nötig?',
    8,
    '',
    '360 : 45 = 8',
    'Alle 45 Minuten ergibt acht Pausen in 360 Minuten. Auch kurzes Aufstehen und Strecken hilft.',
    'Dauersitzen ist für den Körper ungünstig, auch bei guter Haltung. Abwechslung belebt die Muskeln und entlastet die Bandscheiben.',
  ),
  ha.mc(
    'heben',
    'Wie hebt man einen schweren Gegenstand rückenschonend vom Boden?',
    'Aus den Knien heben und die Last nah am Körper halten',
    [
      'Mit gestreckten Beinen und rundem Rücken vorbeugen',
      'Die Last ruckartig mit dem Oberkörper hochreißen',
      'Den Gegenstand weit vom Körper entfernt anheben',
    ],
    'Die kräftigen Beinmuskeln leisten die Hebearbeit, der gerade Rücken bleibt entlastet. Je näher die Last am Körper ist, desto kleiner ist der Hebel.',
    'Falsches Heben kann die Bandscheiben schädigen. Bei sehr schweren Lasten hilft man sich zu zweit.',
  ),
  ha.multi(
    'ruecken-staerken',
    'Was stärkt den Rücken?',
    ['Schwimmen', 'Kräftigung von Bauch- und Rückenmuskeln', 'Wechsel zwischen Sitzen und Stehen'],
    ['Dauerhaftes Liegen auf dem Sofa', 'Immer dieselbe Schultertasche'],
    'Bewegung und kräftige Rumpfmuskeln entlasten die Wirbelsäule. Einseitigkeit und Bewegungsmangel schaden ihr.',
    'Der Rücken profitiert von allseitiger Bewegung. Einseitigkeit und Bewegungsmangel schaden ihm.',
  ),
  ha.sort(
    'arbeitsplatz',
    'Ordne die Schritte beim rückengerechten Einrichten eines Arbeitsplatzes.',
    [
      'Stuhlhöhe so einstellen, dass die Füße flach auf dem Boden stehen',
      'Tischhöhe so wählen, dass die Unterarme waagerecht aufliegen',
      'Bildschirm in Augenhöhe stellen',
      'Regelmäßige Bewegungspausen einplanen',
    ],
    'Zuerst wird der Sitz angepasst, dann der Tisch und der Bildschirm. Zum Schluss gehören Pausen dazu.',
    'Ein gut eingerichteter Arbeitsplatz verringert Verspannungen. Er ersetzt aber nicht die Bewegung zwischendurch.',
  ),
  ha.classify(
    'umgang-behinderung',
    'Ist das Verhalten gegenüber einem Menschen mit Behinderung angemessen oder unangemessen? Ordne zu.',
    ['Angemessen', 'Unangemessen'],
    [
      ['Auf Augenhöhe mit ihm sprechen', 0],
      ['Seinen Rollstuhl ungefragt anfassen und schieben', 1],
      ['Fragen, ob und wie man helfen kann', 0],
      ['Über ihn sprechen, als sei er nicht da', 1],
      ['Wege und Aufzüge frei halten', 0],
    ],
    'Respekt zeigt sich im Umgang auf Augenhöhe und im Fragen vor dem Helfen. Bevormundung verletzt.',
    'Menschen mit Behinderung wollen so selbstständig wie möglich leben. Unterstützung hilft nur, wenn sie gewünscht ist.',
  ),
  ha.mc(
    'klassenfahrt',
    'Eine Mitschülerin sitzt im Rollstuhl. Die Klasse plant eine Fahrt zu einem Ziel mit vielen Treppen. Was ist ein faires Vorgehen?',
    'Gemeinsam ein Ziel suchen, das für alle zugänglich ist',
    [
      'Die Mitschülerin bleibt zu Hause',
      'Die Mitschülerin soll sich selbst um den Weg kümmern',
      'Man plant ohne sie und erzählt hinterher',
    ],
    'Alle sollen teilnehmen können. Dafür wählt man Ziele und Wege, die ohne Hindernisse nutzbar sind.',
    'Inklusion bedeutet, dass alle gleichberechtigt dabei sind. Die Gruppe passt sich an, nicht nur der Einzelne.',
  ),
  ha.cause(
    'barriere',
    'Welche Lösung baut das Hindernis ab? Ordne zu. Eine Lösung bleibt übrig.',
    [
      ['Treppe für Rollstuhlfahrer', 'Rampe oder Aufzug'],
      ['Gehörlose Person im Unterricht', 'Gebärdensprache und gut sichtbare Mundbewegungen'],
      ['Blinde Person an der Haltestelle', 'Tastbare Bodenmarkierungen'],
      ['Zu schmale Tür', 'Breitere Tür'],
    ],
    ['Zusätzliche Stufen einbauen'],
    'Barrieren lassen sich meist durch bauliche oder organisatorische Lösungen beseitigen. Das nützt oft auch anderen, etwa Eltern mit Kinderwagen.',
    'Barrierefreiheit ist eine Aufgabe der ganzen Gesellschaft. Viele Verbesserungen sind gesetzlich vorgeschrieben.',
  ),
  ha.stopRead(
    'stoppuhr-planke',
    'Die Rumpfmuskulatur hält die Wirbelsäule aufrecht. Wie lange man eine Haltung durchhält, misst man mit einer Stoppuhr.',
    {
      question: 'Ein Schüler hält den Unterarmstütz („Plank“), bis die Haltung nicht mehr gelingt. Lies die Stoppuhr ab.',
      value: 74.6,
      solution: 'Er hielt den Unterarmstütz 74,6 s.',
      explanation: 'Die Zeiger zeigen 74,6 s. Eine kräftige Rumpfmuskulatur entlastet die Wirbelsäule.',
    },
  ),
  ha.text(
    'bandscheibe',
    'Zwischen den Wirbeln liegen elastische Scheiben aus Faserknorpel, die Stöße abfedern. Wie heißen sie?',
    ['Bandscheiben', 'Bandscheibe', 'Zwischenwirbelscheiben'],
    'Bandscheiben',
    'Sie wirken wie Stoßdämpfer zwischen den Wirbelkörpern. Bei Überlastung können sie sich vorwölben.',
    'Diese Scheiben verlieren mit zunehmendem Alter Wasser und werden flacher. Bewegung hält sie besser mit Nährstoffen versorgt.',
  ),
  ha.calc(
    'bewegungsempfehlung',
    'Es wird empfohlen, dass sich Kinder und Jugendliche täglich mindestens 60 Minuten bewegen. Ein Schüler bewegt sich in dieser Aufgabe an jedem Tag der Woche nur 35 Minuten. Wie viele Minuten fehlen ihm in einer Woche?',
    175,
    'min',
    '7 · (60 − 35) = 175 min',
    'Pro Tag fehlen 25 Minuten, in einer Woche also 175 Minuten.',
    'Bewegung stärkt Muskeln, Knochen und Herz-Kreislauf-System. Wege zu Fuß oder mit dem Rad zählen dazu.',
  ),
)

// ═══ lbw Ernährung und Persönlichkeit ═══════════════════════════════════════════

const ep = bank('pers', 'Wikipedia: Essverhalten', 'https://de.wikipedia.org/wiki/Essverhalten')

const ERN_PERSOENLICHKEIT = gen(
  ep.classify(
    'gewohnheiten',
    'Ist die Gewohnheit eher günstig oder ungünstig für eine vollwertige Ernährung? Ordne zu.',
    ['Eher günstig', 'Eher ungünstig'],
    [
      ['Vollkornbrot mit Gemüse zum Frühstück', 0],
      ['Täglich Fast Food zum Mittagessen', 1],
      ['Wasser als Hauptgetränk', 0],
      ['Regelmäßig die Mahlzeiten auslassen', 1],
      ['Obst als Zwischenmahlzeit', 0],
      ['Zum Fernsehen eine große Tüte Chips', 1],
    ],
    'Vollkorn, Gemüse, Obst und Wasser sind günstig. Fast Food, ausgelassene Mahlzeiten und Chips nebenbei sind es weniger.',
    'Vollwertig ist eine Ernährung, die abwechslungsreich ist und wenig verarbeitete Lebensmittel enthält. Einzelne Ausnahmen schaden nicht.',
  ),
  ep.cause(
    'diaet-risiko',
    'Welches Risiko ist mit dem Verhalten verbunden? Ordne zu. Ein Risiko bleibt übrig.',
    [
      ['Sehr einseitige Diät (zum Beispiel nur Suppe)', 'Mangelerscheinungen und Heißhunger'],
      ['Schnelles Abnehmen durch Hungern', 'Danach rasche Gewichtszunahme (Jojo-Effekt)'],
      ['Dauerhaft Mahlzeiten durch Shakes ersetzen', 'Ein Verlust an Genuss und Vielfalt'],
    ],
    ['Zuverlässig dauerhaft schlank'],
    'Radikale Diäten sind meist schwer durchzuhalten und können schaden. Dauerhaft helfen nur verträgliche Veränderungen im Alltag.',
    'Eine langsame Umstellung der Gewohnheiten wirkt besser als kurze Kuren. Der Körper stellt sich auf Hungern mit einem sparsameren Stoffwechsel ein.',
  ),
  ep.match(
    'begriffe-essen',
    'Welche Beschreibung passt zum Begriff? Eine Beschreibung passt zu keinem Begriff.',
    ['Jojo-Effekt', 'Grundumsatz', 'Vollwertige Kost', 'Emotionales Essen'],
    [
      'Schnelle Gewichtszunahme nach einer Diät',
      'Energiebedarf des Körpers in Ruhe',
      'Abwechslungsreich, mit viel Vollkorn und Gemüse',
      'Essen als Reaktion auf Gefühle statt auf Hunger',
    ],
    'Die Menge Wasser, die man pro Tag ausscheidet',
    'Alle vier Begriffe gehören in die Diskussion um gesundes Essverhalten. Wer sie kennt, kann Angebote besser einordnen.',
    'Essen erfüllt neben der Ernährung auch soziale und seelische Zwecke. Es wird erst zum Problem, wenn es Gefühle ausgleichen soll.',
  ),
  ep.mc(
    'diaet-tee',
    'Ein Influencer wirbt für einen Tee: „5 kg weniger in einer Woche“. Wie beurteilt man das?',
    'Der schnelle Verlust besteht meist aus Wasser',
    [
      'Der Tee verbrennt Körperfett meist zuverlässig',
      'Wer das glaubt, hat bestimmt immer recht',
      'Werbung wird vor Veröffentlichung wissenschaftlich geprüft',
    ],
    'Eine so rasche Abnahme betrifft meist Wasser, nicht Fett. Werbeaussagen müssen nicht wissenschaftlich belegt sein.',
    'Wer für Produkte wirbt, verdient oft daran. Seriöse Informationen nennen Belege und neutrale Quellen.',
  ),
  ep.multi(
    'vollwertig',
    'Welche Merkmale zeichnen eine vollwertige Ernährung aus?',
    ['Überwiegend pflanzliche Lebensmittel', 'Wenig stark verarbeitete Produkte', 'Wasser als Hauptgetränk'],
    ['Möglichst nur Nahrungsergänzungsmittel', 'Vollständiger Verzicht auf Fett'],
    'Vollwertig heißt: abwechslungsreich, wenig verarbeitet, mit viel Pflanzlichem. Fett wird in Maßen gebraucht, Pillen ersetzen kein Essen.',
    'Eine vollwertige Kost liefert alle Nährstoffe in ausreichender Menge. Sie lässt zugleich Raum für Genuss.',
  ),
  ep.calc(
    'abnehmen-tage',
    'In dieser Aufgabe entspricht 1 kg Körperfett etwa 30 000 kJ. Jemand nimmt täglich 1 500 kJ weniger auf, als er verbraucht. Wie viele Tage dauert es, bis 1 kg Fett abgebaut ist?',
    20,
    'Tage',
    '30 000 kJ : 1 500 kJ = 20',
    'Durch das tägliche Defizit von 1 500 kJ dauert es 20 Tage bis zu einem Kilogramm.',
    'Gesundes Abnehmen verläuft langsam. Rasche Erfolge sind meist Wasserverlust.',
  ),
  ep.text(
    'jojo',
    'Wie nennt man das schnelle Wiederzunehmen nach einer Hungerkur, wegen dem viele Diäten scheitern? Schreibe den Begriff.',
    ['Jojo-Effekt', 'Jo-Jo-Effekt', 'Jojoeffekt', 'Yo-yo-Effekt'],
    'Jojo-Effekt',
    'Der Körper schaltet bei Hunger auf Sparbetrieb und legt danach rasch wieder Reserven an.',
    'Der Name stammt von dem Spielzeug, das rauf und runter wandert. Das Gewicht schwankt entsprechend hin und her.',
  ),
  ep.sort(
    'ernaehrungstagebuch',
    'Ordne die Schritte beim Führen eines Ernährungstagebuchs und dem Verändern der Gewohnheiten.',
    [
      'Zwei Wochen lang alles Gegessene notieren',
      'Das Tagebuch auswerten und Muster erkennen',
      'Ein kleines, erreichbares Ziel festlegen',
      'Das Ziel im Alltag umsetzen',
      'Nach einigen Wochen das Ergebnis prüfen',
    ],
    'Erst beobachtet man sich, dann wertet man aus, setzt ein Ziel und prüft später den Erfolg.',
    'Ein Tagebuch macht unbewusste Gewohnheiten sichtbar. Kleine Schritte lassen sich besser durchhalten als große Pläne.',
  ),
  ep.classify(
    'hunger-appetit',
    'Ist das Hunger oder Appetit? Ordne zu.',
    ['Hunger', 'Appetit'],
    [
      ['Magenknurren und nachlassende Konzentration', 0],
      ['Lust auf Kuchen direkt nach dem Mittagessen', 1],
      ['Der Duft von frischer Pizza', 1],
      ['Schwächegefühl nach langem Fasten', 0],
    ],
    'Hunger ist ein körperliches Signal für Nahrungsbedarf. Appetit ist Lust auf bestimmte Speisen und wird durch Reize ausgelöst.',
    'Wer beides unterscheiden kann, isst bewusster. Appetit kann auch bei vollem Magen auftreten.',
  ),
  ep.cloze(
    'ueberschuss-luecke',
    'Ergänze den fehlenden Begriff.',
    'Nimmt der Körper dauerhaft mehr Energie auf, als er verbraucht, speichert er den Überschuss als ___ .',
    [['Körperfett', 'Fett', 'Fettgewebe']],
    'Der Überschuss wird als Körperfett gespeichert.',
    'Fettgewebe ist der größte Energiespeicher des Körpers. Es dient auch als Polster und Wärmeschutz.',
  ),
  ep.curve(
    'hunger-verlauf',
    'Nach dem Essen sinkt das Hungergefühl. Mit der Zeit wird es wieder stärker, wenn die Nährstoffe verbraucht sind.',
    {
      question:
        'In dieser Aufgabe isst eine Schülerin um 0 Uhr ein Mittagessen. Zeichne, wie stark ihr Hungergefühl auf einer Skala von 0 (gar nicht) bis 10 (sehr stark) in den folgenden fünf Stunden sein könnte.',
      xAxis: { min: 0, max: 5, step: 1, label: 'Zeit nach dem Essen in h' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Hungergefühl (0 bis 10)' },
      sample: [
        [0, 4],
        [0.5, 1],
        [1, 1],
        [2, 2.5],
        [3, 5],
        [4, 7],
        [5, 8.5],
      ],
      features: [
        { type: 'minimum', x: 0.75, tol: 0.9 },
        { type: 'monotonic', dir: 'increasing', from: 1.5, to: 5, minChange: 4 },
      ],
      solution: 'Das Hungergefühl fällt direkt nach dem Essen auf ein Minimum und steigt dann langsam wieder an.',
      explanation: 'Nach dem Essen ist der Hunger gestillt. Mit sinkender Menge an Nährstoffen im Blut meldet sich der Körper wieder.',
    },
  ),
  ep.calc(
    'zucker-dose',
    'Limonade enthält in dieser Aufgabe 11 g Zucker pro 100 ml. Wie viel Gramm Zucker stecken in einer Dose mit 330 ml?',
    36.3,
    'g',
    '3,3 · 11 g = 36,3 g',
    'In 330 ml stecken 3,3 · 11 g = 36,3 g Zucker. Das entspricht etwa zwölf Stück Würfelzucker.',
    'Süße Getränke liefern viel Energie, ohne zu sättigen. Wasser und ungesüßter Tee sind die bessere Wahl.',
  ),
  ep.multi(
    'warnzeichen',
    'Welche Verhaltensweisen können Warnzeichen einer Essstörung sein?',
    [
      'Ständiges Kalorienzählen, große Angst vor Zunahme',
      'Heimliches Essen, Erbrechen nach Mahlzeiten',
      'Rückzug bei gemeinsamen Mahlzeiten',
    ],
    ['Vorliebe für Gemüse beim Mittagessen', 'Ein Stück Kuchen am Geburtstag genießen'],
    'Starke Fixierung auf Gewicht und Essen sowie heimliches Verhalten können auf eine Essstörung hindeuten. Normale Vorlieben und Genuss sind es nicht.',
    'Wer solche Zeichen bemerkt, sollte Hilfe suchen. Anlaufstellen sind Hausärzte und Beratungsstellen.',
  ),
  ep.cause(
    'medien',
    'Welche Folge kann der Einfluss haben? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Stark bearbeitete Fotos in sozialen Medien', 'Unrealistische Körperbilder und Unzufriedenheit'],
      ['Gruppendruck in der Clique', 'Man isst oder hungert, um dazuzugehören'],
      ['Werbung für Diätprodukte', 'Das Gefühl, immer abnehmen zu müssen'],
    ],
    ['Der Körper braucht plötzlich weniger Nährstoffe'],
    'Medien und Umfeld prägen das Essverhalten und das Körperbild. Ein kritischer Blick schützt davor.',
    'Viele Bilder sind bearbeitet und zeigen keine Wirklichkeit. Wer das weiß, vergleicht sich weniger mit ihnen.',
  ),
)

// ═══ lbw Fitness und Gesundheit ═══════════════════════════════════════════════

const fi = bank('fit', 'Wikipedia: Fitness', 'https://de.wikipedia.org/wiki/Fitness')

const FITNESS = gen(
  fi.calc(
    'puls-zaehlen',
    'Ein Schüler zählt am Handgelenk in 15 Sekunden 18 Pulsschläge. Wie hoch ist sein Puls pro Minute?',
    72,
    'pro Minute',
    '18 · 4 = 72 pro Minute',
    'Eine Minute hat viermal 15 Sekunden. Also werden 18 Schläge mit 4 multipliziert.',
    'Beim Messen am Handgelenk legt man zwei Finger auf die Speichenseite. Den Daumen nimmt man nicht, weil er einen eigenen Puls hat.',
  ),
  fi.cloze(
    'ruhepuls-luecke',
    'Ergänze den fehlenden Begriff.',
    'Das Herz eines gut trainierten Menschen schlägt in Ruhe ___ als das eines Untrainierten.',
    [['seltener', 'langsamer']],
    'Durch Ausdauertraining arbeitet das Herz sparsamer, und der Ruhepuls sinkt.',
    'Das Herz ist ein Hohlmuskel und lässt sich wie jeder Muskel trainieren. Training verändert seine Leistung und Größe.',
  ),
  fi.cause(
    'training-wirkung',
    'Welche Wirkung hat das Training? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Regelmäßiges Ausdauertraining', 'Herz arbeitet sparsamer, der Ruhepuls sinkt'],
      ['Krafttraining', 'Muskelfasern werden dicker'],
      ['Regelmäßiges Dehnen', 'Beweglichkeit der Gelenke verbessert sich'],
    ],
    ['Der Körper braucht dauerhaft weniger Sauerstoff'],
    'Jede Trainingsform verbessert eine andere Fähigkeit. Zusammen ergeben sie die Fitness des Körpers.',
    'Fitness umfasst Ausdauer, Kraft, Beweglichkeit und Schnelligkeit. Ein ausgewogenes Training berücksichtigt alle Bereiche.',
  ),
  fi.classify(
    'fitnessbereiche',
    'Welche Fähigkeit trainiert die Übung hauptsächlich? Ordne zu.',
    ['Ausdauer', 'Kraft', 'Beweglichkeit'],
    [
      ['Dreißig Minuten ruhig joggen', 0],
      ['Liegestütze', 1],
      ['Dehnübung im Sitzen', 2],
      ['Lange Strecke Rad fahren', 0],
      ['Klimmzüge', 1],
      ['Rumpfbeuge mit gestreckten Beinen', 2],
    ],
    'Joggen und Radfahren trainieren Herz und Kreislauf, Liegestütze und Klimmzüge die Muskeln, Dehnen die Beweglichkeit.',
    'Ein gutes Training verbindet die drei Bereiche. Dabei achtet man auf angepasste Belastung.',
  ),
  fi.curve(
    'puls-belastung',
    'Bei Anstrengung schlägt das Herz schneller, in der Erholung wieder langsamer. Man misst die Herzschläge pro Minute als Puls.',
    {
      question:
        'Ein Schüler sitzt in Ruhe (Puls etwa 70), läuft von Minute 3 bis Minute 8 zügig (Puls steigt auf etwa 150) und ruht danach wieder. Zeichne seinen Puls über 15 Minuten.',
      xAxis: { min: 0, max: 15, step: 3, label: 'Zeit in min' },
      yAxis: { min: 40, max: 180, step: 20, label: 'Puls pro Minute' },
      sample: [
        [0, 70],
        [3, 70],
        [5, 125],
        [8, 150],
        [10, 110],
        [13, 80],
        [15, 72],
      ],
      features: [
        { type: 'startsAt', y: 70, tol: 12 },
        { type: 'maximum', x: 8, tol: 2 },
        { type: 'monotonic', dir: 'increasing', from: 3, to: 8, minChange: 50 },
        { type: 'monotonic', dir: 'decreasing', from: 9, to: 15, minChange: 40 },
      ],
      solution: 'Der Puls bleibt in Ruhe bei etwa 70, steigt beim Laufen auf etwa 150 und sinkt danach allmählich wieder.',
      explanation: 'Das Herz muss bei Belastung mehr Blut und damit mehr Sauerstoff zu den Muskeln pumpen. Nach der Belastung sinkt der Puls wieder.',
    },
  ),
  fi.calc(
    'trainingspuls',
    'Als Faustformel (in dieser Aufgabe gegeben) gilt: Maximalpuls = 220 minus Lebensalter. Ein Schüler ist 15 Jahre alt und möchte mit 60 % seines Maximalpulses trainieren. Wie hoch ist dieser Puls?',
    123,
    'pro Minute',
    'Maximalpuls: 220 − 15 = 205; 60 % davon: 205 · 0,6 = 123',
    'Der Maximalpuls liegt bei 205. Sechzig Prozent davon sind 123 Herzschläge pro Minute.',
    'Die Faustformel liefert nur einen groben Richtwert. Ärzte bestimmen die Belastungsgrenzen genauer.',
  ),
  fi.stopRead(
    'stoppuhr-kniebeugen',
    'Mit einer Stoppuhr kann man messen, wie schnell eine Übung ausgeführt wird, zum Beispiel um den Trainingsfortschritt zu prüfen. Die Zeit wird in Sekunden angegeben.',
    {
      question: 'Eine Schülerin macht dreißig Kniebeugen und stoppt die Zeit. Lies die Stoppuhr ab.',
      value: 43.6,
      solution: 'Für die dreißig Kniebeugen brauchte sie 43,6 s.',
      explanation: 'Die Zeiger zeigen 43,6 s. Wiederholt man den Test nach einigen Wochen, sieht man den Fortschritt.',
    },
  ),
  fi.match(
    'genussmittel',
    'Welche Wirkung passt zum Genussmittel oder Reiz? Eine Wirkung passt zu keinem Beispiel.',
    ['Alkohol', 'Nikotin', 'Koffein', 'Sehr laute Musik über Kopfhörer'],
    [
      'Verschlechtert Reaktion, Koordination und Wahrnehmung',
      'Verengt die Blutgefäße und macht abhängig',
      'Macht wach und erhöht den Puls',
      'Kann die Sinneszellen im Innenohr dauerhaft schädigen',
    ],
    'Verbessert dauerhaft das Gehör',
    'Genussmittel wirken auf Nerven, Kreislauf und Sinnesorgane. Schädigungen können sich dauerhaft auswirken.',
    'Gerade in der Jugend reagiert der Körper empfindlich. Je später man mit Genussmitteln beginnt, desto geringer ist das Risiko.',
  ),
  fi.cause(
    'stress-kreislauf',
    'Wie wirkt sich der Stress auf den Kreislauf aus? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Akuter Stress, zum Beispiel vor einer Klausur', 'Puls und Blutdruck steigen'],
      ['Dauerstress über Monate', 'Erhöhtes Risiko für Bluthochdruck'],
      ['Langsame Atemübung', 'Puls und Anspannung nehmen ab'],
      ['Ausdauersport', 'Stresshormone werden abgebaut'],
    ],
    ['Das Herz bleibt stehen'],
    'Stress bereitet den Körper auf Flucht oder Kampf vor. Dauerhaft belastet er das Herz-Kreislauf-System.',
    'Entspannung und Bewegung gleichen die Wirkung aus. Ausreichend Schlaf unterstützt die Erholung.',
  ),
  fi.multi(
    'abhaertung',
    'Was kann das Immunsystem stärken (Abhärtung)?',
    ['Regelmäßig bei jedem Wetter draußen sein', 'Wechselduschen mit warmem und kaltem Wasser', 'Ausreichend Schlaf in jeder Nacht'],
    ['Dauerhaft im überheizten Raum bleiben', 'Tagelang ohne Kleidung im Kalten frieren'],
    'Moderate Reize wie frische Luft und Wechselduschen trainieren die Abwehr. Extreme Kälte schadet.',
    'Abhärtung bedeutet, den Körper behutsam an wechselnde Reize zu gewöhnen. Wichtig sind Regelmäßigkeit und Maß.',
  ),
  fi.mc(
    'sport-abwehr',
    'Welche Aussage zu Sport und Abwehrkräften ist richtig?',
    'Mäßiges, regelmäßiges Training kann die Abwehr stärken',
    [
      'Je mehr Sport, desto besser die Abwehr, ohne Grenze',
      'Sport hat keinerlei Einfluss auf die Abwehr',
      'Nur Kraftsport stärkt die Abwehr wirklich',
    ],
    'Der Körper braucht auf Belastung Erholung. Dauerhafte Überlastung kann ihn anfälliger für Infekte machen.',
    'Auch Schlaf und Ernährung beeinflussen die Abwehr. Sport ist nur ein Baustein davon.',
  ),
  fi.text(
    'puls-name',
    'Wie nennt man die Zahl der Herzschläge pro Minute, die man am Handgelenk fühlen kann?',
    ['Puls', 'Herzfrequenz', 'Pulsfrequenz'],
    'Puls',
    'Man fühlt sie an Stellen, an denen eine Schlagader dicht unter der Haut liegt.',
    'Man kann sie an Handgelenk oder Hals fühlen. In Ruhe liegt sie bei Jugendlichen meist zwischen 60 und 90.',
  ),
  fi.sort(
    'trainingseinheit',
    'Ordne den Ablauf einer sinnvollen Trainingseinheit.',
    ['Aufwärmen', 'Hauptteil mit Belastung', 'Ausklingen und Dehnen', 'Trinken und Erholen'],
    'Zuerst wird der Körper vorbereitet, dann belastet. Danach folgen Dehnen und Erholung.',
    'Ein Aufwärmen verringert die Verletzungsgefahr. Nach dem Sport hilft Trinken beim Ausgleich des Wasserverlusts.',
  ),
  fi.classify(
    'abwehr-einfluss',
    'Stärkt oder schwächt das Verhalten die Abwehrkräfte? Ordne zu.',
    ['Stärkt', 'Schwächt'],
    [
      ['Ausreichend Schlaf', 0],
      ['Dauerstress', 1],
      ['Bewegung an frischer Luft', 0],
      ['Rauchen', 1],
      ['Abwechslungsreiche Kost', 0],
      ['Dauerhaft zu wenig Schlaf', 1],
    ],
    'Gesundheitsförderndes Verhalten stärkt die Abwehr, ungünstige Gewohnheiten schwächen sie.',
    'Die Abwehr ist von vielen Faktoren abhängig. Einen einzelnen Wunderstoff dafür gibt es nicht.',
  ),
  fi.calc(
    'laufen-energie',
    'Joggen verbraucht in dieser Aufgabe etwa 2 400 kJ pro Stunde. Wie viel Energie verbraucht man bei 45 Minuten?',
    1800,
    'kJ',
    '2 400 kJ · 0,75 = 1 800 kJ',
    '45 Minuten sind drei Viertel einer Stunde. Drei Viertel von 2 400 kJ sind 1 800 kJ.',
    'Der Energieverbrauch hängt von Tempo und Körpermasse ab. Die genannten Werte sind Durchschnittswerte.',
  ),
)

// ═══ lbw Mikroben und ihre Bedeutung ═════════════════════════════════════════

const mi = bank('mik', 'Wikipedia: Mikroorganismus', 'https://de.wikipedia.org/wiki/Mikroorganismus')

const MIKROBEN = gen(
  mi.classify(
    'mikroben-gruppen',
    'Zu welcher Gruppe von Kleinstlebewesen gehört der Organismus? Ordne zu.',
    ['Bakterien', 'Pflanzliche Einzeller', 'Tierische Einzeller'],
    [
      ['Milchsäurebakterien', 0],
      ['Pantoffeltierchen', 2],
      ['Chlorella (Grünalge)', 1],
      ['Amöbe', 2],
      ['Kieselalge', 1],
      ['Salmonellen', 0],
    ],
    'Bakterien haben keinen Zellkern. Algen nutzen Chloroplasten zur Fotosynthese, tierische Einzeller nehmen Nahrung auf.',
    'Alle diese Lebewesen bestehen aus nur einer Zelle. Sie sind meist nur mit dem Mikroskop zu erkennen.',
  ),
  mi.sort(
    'heuaufguss',
    'Ordne die Schritte vom Ansetzen eines Heuaufgusses bis zum Mikroskopieren.',
    [
      'Heu mit Teichwasser in ein Glas geben',
      'Das Glas mehrere Tage offen stehen lassen',
      'Einen Tropfen von der Oberfläche entnehmen',
      'Tropfen auf den Objektträger legen und ein Deckglas auflegen',
      'Mit kleiner Vergrößerung beginnend mikroskopieren',
    ],
    'Erst wird der Aufguss angesetzt und gelagert, dann entnimmt man eine Probe und untersucht sie. Man beginnt mit kleiner Vergrößerung.',
    'Im Heuaufguss vermehren sich nach einigen Tagen viele Einzeller. Sie ernähren sich von Bakterien, die das Heu zersetzen.',
  ),
  mi.calc(
    'vergroesserung',
    'Ein Mikroskop hat ein Okular mit 10-facher und ein Objektiv mit 40-facher Vergrößerung. Wie stark ist die Gesamtvergrößerung?',
    400,
    '-fach',
    '10 · 40 = 400',
    'Die Gesamtvergrößerung ist das Produkt aus Okular- und Objektivvergrößerung, hier 400-fach.',
    'Die Gesamtvergrößerung steht meist auf Okular und Objektiv. Bakterien sieht man erst bei etwa 400- bis 1000-facher Vergrößerung.',
  ),
  mi.calc(
    'teilungen',
    'Ein Bakterium teilt sich in dieser Aufgabe alle 20 Minuten. Wie viele Bakterien gibt es nach zwei Stunden, wenn man mit einem Bakterium beginnt?',
    64,
    '',
    '2 h = 120 min = 6 Teilungen; 2⁶ = 64',
    'In zwei Stunden finden sechs Teilungen statt. Die Zahl verdoppelt sich jedes Mal und beträgt am Ende 64.',
    'Unter guten Bedingungen wachsen Bakterienzahlen sehr schnell. Darum verderben warme Speisen rasch.',
  ),
  mi.curve(
    'bakterienwachstum',
    'Bei jeder Teilung verdoppelt sich die Zahl der Bakterien. Das Wachstum beschleunigt sich dadurch immer mehr.',
    {
      question:
        'In dieser Aufgabe beginnt eine Kultur mit einem Bakterium und teilt sich unter guten Bedingungen alle 20 Minuten. Zeichne die Zahl der Bakterien für zwei Stunden.',
      xAxis: { min: 0, max: 120, step: 20, label: 'Zeit in min' },
      yAxis: { min: 0, max: 70, step: 10, label: 'Zahl der Bakterien' },
      sample: cdSamplesFromFunction((t) => Math.pow(2, t / 20), 0, 120, 25),
      features: [
        { type: 'startsAt', y: 1, tol: 8 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 120, minChange: 40 },
        { type: 'endsAt', y: 64, tol: 14 },
      ],
      solution: 'Der Graph steigt immer steiler an und erreicht nach 120 Minuten 64 Bakterien.',
      explanation: 'Die Zahl verdoppelt sich alle 20 Minuten. Daher wächst die Kurve zunehmend schneller.',
    },
  ),
  mi.match(
    'einzeller-merkmale',
    'Welche Besonderheit gehört zum Einzeller? Eine Besonderheit passt zu keinem Einzeller.',
    ['Pantoffeltierchen', 'Amöbe', 'Augentierchen'],
    [
      'Bewegt sich mit Wimpern fort',
      'Bildet Scheinfüßchen',
      'Hat eine Geißel und einen lichtempfindlichen Fleck',
    ],
    'Besitzt Flossen und Kiemen',
    'Einzeller haben verschiedene Fortbewegungsorganellen. Sie sind an ihr Leben im Wasser angepasst.',
    'Jede Zelle erledigt alle Lebensvorgänge selbst. Dazu gehören Ernährung, Fortbewegung und Fortpflanzung.',
  ),
  mi.cause(
    'bakterien-bedeutung',
    'Welche Bedeutung haben diese Bakterien? Ordne zu. Eine Bedeutung bleibt übrig.',
    [
      ['Milchsäurebakterien', 'Herstellung von Joghurt, Käse und Sauerkraut'],
      ['Zersetzende Bodenbakterien', 'Abbau toter Pflanzenreste zu Humus'],
      ['Salmonellen', 'Verursachen Durchfallerkrankungen'],
      ['Darmbakterien', 'Unterstützen die Verdauung und die Abwehr'],
    ],
    ['Betreiben Fotosynthese im Blatt'],
    'Bakterien können nützlich oder schädlich sein. Die meisten Arten sind für Menschen harmlos oder sogar hilfreich.',
    'Ohne Bakterien würde die Natur im Müll ersticken. Sie halten die Stoffkreisläufe in Gang.',
  ),
  mi.mc(
    'bakterium-merkmal',
    'Was unterscheidet ein Bakterium von der Zelle eines Pantoffeltierchens?',
    'Das Bakterium besitzt keinen echten Zellkern',
    [
      'Das Bakterium hat mehrere Zellkerne',
      'Das Bakterium besitzt grüne Chloroplasten',
      'Das Bakterium besteht aus vielen Zellen',
    ],
    'Bakterien sind sehr einfach gebaute Zellen ohne Zellkern. Ihre Erbsubstanz liegt im Zellplasma.',
    'Man teilt Zellen nach ihrem Aufbau in zwei große Typen ein. Der Unterschied betrifft den Ort der Erbsubstanz.',
  ),
  mi.text(
    'einzeller-name',
    'Wie nennt man Lebewesen, die nur aus einer einzigen Zelle bestehen?',
    ['Einzeller'],
    'Einzeller',
    'Solche Lebewesen führen alle Lebensvorgänge in einer einzigen Zelle durch.',
    'Dazu gehören Bakterien, Algen und viele Tierchen. Der Mensch besteht dagegen aus Billionen Zellen.',
  ),
  mi.multi(
    'mikroskopieren',
    'Welche Regeln gelten beim Mikroskopieren?',
    [
      'Immer mit der kleinsten Vergrößerung beginnen',
      'Das Objektiv nicht beim Blick durch das Okular auf das Präparat zufahren',
      'Das Deckglas verhindert das Austrocknen des Präparats',
    ],
    ['Bei starker Vergrößerung mit dem Grobtrieb scharf stellen', 'Das Objekt immer mit den Fingern auf den Tisch legen'],
    'Mit kleiner Vergrößerung findet man das Objekt leichter, und das Objektiv wird nicht an das Präparat gestoßen. Bei starker Vergrößerung stellt man nur mit dem Feintrieb scharf.',
    'Ein Mikroskop ist ein empfindliches Gerät. Sorgfältiges Arbeiten schützt Präparat und Objektiv.',
  ),
  mi.cloze(
    'teilung-luecke',
    'Ergänze den fehlenden Begriff.',
    'Bakterien vermehren sich ungeschlechtlich durch ___ .',
    [['Zweiteilung', 'Teilung']],
    'Das Bakterium teilt sich in zwei gleiche Tochterzellen.',
    'Unter guten Bedingungen geschieht das alle 20 Minuten. So entstehen innerhalb weniger Stunden riesige Mengen.',
  ),
  mi.cause(
    'hygiene-wirkung',
    'Welche Wirkung hat die Maßnahme gegen Mikroben? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Gründliches Händewaschen mit Seife', 'Krankheitserreger werden abgespült'],
      ['Fleisch vollständig durcherhitzen', 'Viele Bakterien werden abgetötet'],
      ['Lebensmittel kühlen', 'Vermehrung der Bakterien wird gebremst'],
    ],
    ['Bakterien werden zu Algen umgewandelt'],
    'Hygiene schützt vor Infektionen. Hitze tötet viele Erreger, Kälte bremst ihr Wachstum.',
    'Im Kühlschrank vermehren sich Bakterien langsamer, aber nicht gar nicht. Deshalb haben Lebensmittel trotzdem ein Haltbarkeitsdatum.',
  ),
  mi.mc(
    'antibiotikum',
    'Warum hilft ein Antibiotikum nicht bei einer Grippe?',
    'Grippe wird von Viren verursacht, nicht von Bakterien',
    [
      'Antibiotika wirken nur gegen Pilze und Würmer',
      'Grippe wird von Würmern im Darm verursacht',
      'Antibiotika sind bei Grippe zu schwach dosiert',
    ],
    'Antibiotika greifen Bakterien an. Viren haben einen anderen Aufbau und werden davon nicht getroffen.',
    'Unnötige Antibiotika fördern Resistenzen. Darum werden sie nur bei bakteriellen Infektionen eingesetzt.',
  ),
  mi.text(
    'fleming',
    'Ein schottischer Forscher entdeckte 1928 am Schimmelpilz Penicillium einen Stoff, der Bakterien abtötet. Wie lautet sein Nachname?',
    ['Fleming', 'Alexander Fleming'],
    'Fleming',
    'Aus seiner Entdeckung wurde das erste Antibiotikum entwickelt. Dafür erhielt er später den Nobelpreis.',
    'Auf einer Bakterienkultur wuchs zufällig ein Schimmelpilz, rundherum starben die Bakterien. Aus diesem Hinweis entstand eine der wichtigsten Arzneien.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════

export const BIOLOGIE_K7_NEU_ERG_B_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k7-lb3-ernaehrung__neu': ERNAEHRUNG,
  'bi-k7-lb3-naehrstoffe__neu': NAEHRSTOFFE,
  'bi-k7-lb3-ernaehrungsformen': ERNAEHRUNGSFORMEN,
  'bi-k7-lb3-organe__neu': ORGANE,
  'bi-k7-lb3-atmung': ATMUNG,
  'bi-k7-lb3-lunge': LUNGE,
  'bi-k7-lb3-gasaustausch': GASAUSTAUSCH,
  'bi-k7-lb3-atemmechanik': ATEMMECHANIK,
  'bi-k7-lb3-haut-niere': HAUT_NIERE,
  'bi-k7-lb3-organe-schutz': ORGANE_SCHUTZ,
  'bi-k7-lb4-skelett__neu': SKELETT,
  'bi-k7-lb4-muskeln': MUSKELN,
  'bi-k7-lb4-gelenke': GELENKE,
  'bi-k7-lb4-haltung': HALTUNG,
  'bi-k7-lbw-ernaehrung-persoenlichkeit__neu': ERN_PERSOENLICHKEIT,
  'bi-k7-lbw-fitness__neu': FITNESS,
  'bi-k7-lbw-mikroben__neu': MIKROBEN,
}
