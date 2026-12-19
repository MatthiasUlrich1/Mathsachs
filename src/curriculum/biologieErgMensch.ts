/**
 * Biologie-Ergänzungspool, Gruppe Mensch (Katalog: docs/lehrplan-mapping/biologie-ergaenzung-katalog.md).
 * Einträge: { id: 'bio-erg-<slug>', title, level, generate }; dedupeKey je Aufgabe 'bio:erg:<slug>:<fakt>'.
 * Freigegeben am 19.12.2026 (BIOLOGIE_ERG_RELEASED_IDS).
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Bilder: vorhandene Wikimedia-Commons-Dateien in public/anatomy (Verdauungssystem, Atemwege, Nervenzelle),
 * Quellen in public/anatomy/ATTRIBUTION.md.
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
import type { AnatomyAsset, AnatomySlotDef } from './anatomyAssets'
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, textTask, valueTask } from './taskHelpers'
import { cdSamplesFromFunction, curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import type { BiologieErgTopic } from './biologieErgaenzung'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

/** Werkzeugkasten je Thema: `code` = Themen-Slug für die Identitäten (`bio:erg:<slug>:<fakt>`). */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:erg:${code}:${k}`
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

const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

// ═══ Bildsätze (vorhandene Dateien in public/anatomy, Lizenzen in ATTRIBUTION.md) ═════════

const sl = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): AnatomySlotDef => ({
  id,
  label,
  x,
  y,
  targetX,
  targetY,
  functionDe: '',
  wissen: '',
  concept: `bio:erg:mensch:bild:${id}`,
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
    sl('bauchspeicheldruese', 'Bauchspeicheldrüse', 76, 69, 72.5, 62.9),
    sl('duenndarm', 'Dünndarm', 91, 85, 57, 84),
    sl('dickdarm', 'Dickdarm', 9, 84, 23.5, 80),
  ],
}

const ATEM_ASSET: AnatomyAsset = {
  id: 'erg-atemweg',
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
    sl('alveolen', 'Lungenbläschen', 78, 18, 84, 18),
  ],
}

/** Nervenzelle (Neuron) mit Myelinscheide, ohne Beschriftung; Felder mit Leitlinien. */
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
    sl('dendriten', 'Dendriten', 10, 8, 12, 26),
    sl('soma', 'Zellkörper', 30, 90, 26, 57),
    sl('kern', 'Zellkern', 10, 90, 22.7, 64),
    sl('myelin', 'Myelinscheide (Hüllzellen)', 50, 90, 45.5, 67),
    sl('axon', 'Axon', 60, 8, 74, 40),
    sl('endknoepfchen', 'Endknöpfchen', 88, 8, 85.3, 23.4),
  ],
}

// ═══ 1 · Einblick in den Gegenstand der Biologie: Nutzen für Gesundheit und Umweltschutz (hs) ═══

const a = bank('einblick-biologie-nutzen', 'Wikipedia: Biologie', 'https://de.wikipedia.org/wiki/Biologie')

const EINBLICK = gen(
  a.match(
    'teilgebiete',
    'Welches Teilgebiet der Biologie untersucht was? Ordne zu. Eine Erklärung passt zu keinem Teilgebiet.',
    ['Zoologie', 'Botanik', 'Humanbiologie', 'Ökologie'],
    [
      'Tiere und ihr Verhalten',
      'Pflanzen und ihr Bau',
      'Körper und Gesundheit des Menschen',
      'Beziehungen zwischen Lebewesen und ihrer Umwelt',
    ],
    'Gesteine und ihre Entstehung',
    'Zoologie befasst sich mit Tieren, Botanik mit Pflanzen, Humanbiologie mit dem Menschen und Ökologie mit den Beziehungen zur Umwelt. Gesteine untersucht die Geologie.',
    'Die Biologie ist in viele Teilgebiete gegliedert, weil es so viele Lebewesen und Lebensvorgänge gibt. Jedes Teilgebiet betrachtet einen eigenen Ausschnitt der belebten Natur.',
  ),
  a.classify(
    'nutzen-beispiele',
    'Gehört das Beispiel zum Nutzen der Biologie für die Gesundheit oder für den Umweltschutz? Ordne zu.',
    ['Gesundheit', 'Umweltschutz'],
    [
      ['Impfung gegen Masern', 0],
      ['Reinigung von Abwasser in einer Kläranlage', 1],
      ['Händewaschen vor dem Essen', 0],
      ['Schutz seltener Orchideenwiesen', 1],
      ['Zähneputzen nach den Mahlzeiten', 0],
      ['Nistkästen für Fledermäuse', 1],
    ],
    'Impfen, Händewaschen und Zähneputzen schützen den Körper vor Krankheiten. Kläranlagen, Wiesenschutz und Nisthilfen erhalten Lebensräume und Arten.',
    'Biologisches Wissen hilft dabei, Krankheiten vorzubeugen und Lebensräume zu erhalten. Beides hängt zusammen, denn saubere Umwelt und gesunder Körper beeinflussen sich gegenseitig.',
  ),
  a.multi(
    'arbeitsweisen',
    'Welche Vorgehensweisen gehören zu den Arbeitsweisen der Biologie?',
    [
      'Ein Tier über längere Zeit beobachten',
      'Zwei Pflanzenarten miteinander vergleichen',
      'Einen Versuch mit Kontrolle durchführen',
    ],
    [
      'Ein Ergebnis ohne Messung festlegen',
      'Die Meinung einer Person übernehmen',
      'Eine Vermutung als bewiesen ansehen',
    ],
    'Beobachten, Vergleichen und Experimentieren liefern überprüfbare Ergebnisse. Eine Vermutung gilt erst dann als gestützt, wenn Beobachtungen oder Versuche sie bestätigen.',
    'Naturwissenschaften arbeiten mit Methoden, die andere nachprüfen können. Dadurch unterscheiden sich gesicherte Erkenntnisse von bloßen Meinungen.',
  ),
  a.cause(
    'ursache-wirkung',
    'Welche Folge gehört zu welcher Ursache? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Immer mehr Menschen lassen sich impfen', 'Weniger Menschen erkranken an der Krankheit'],
      ['Ein Teich wird mit Düngerabwasser belastet', 'Algen wachsen stark und Fische bekommen Sauerstoffmangel'],
      ['Eine Streuobstwiese wird erhalten', 'Viele Insekten und Vögel finden Nahrung und Nistplätze'],
    ],
    ['Alle Pflanzen sterben sofort ab'],
    'Biologisches Wissen erklärt solche Zusammenhänge. Wer sie kennt, kann Krankheiten und Umweltschäden vorbeugen.',
    'Im Körper wie in der Natur hängen viele Vorgänge voneinander ab. Eine Veränderung an einer Stelle kann an anderer Stelle Folgen haben.',
  ),
  a.sort(
    'forschungsschritte',
    'Ordne die Schritte beim Untersuchen einer Frage (frühester Schritt zuerst).',
    [
      'Eine Frage zur Beobachtung stellen',
      'Eine Vermutung aufschreiben',
      'Den Versuch durchführen und beobachten',
      'Das Ergebnis auswerten und die Vermutung prüfen',
    ],
    'Am Anfang steht eine Frage, dann folgt die Vermutung. Erst nach dem Versuch kann man auswerten, ob die Vermutung stimmt.',
    'Ein Versuch ohne Frage und Vermutung wäre ziellos. Nach der Auswertung entstehen oft neue Fragen, und der Ablauf beginnt von vorn.',
  ),
  a.mc(
    'botanik-szenario',
    'Eine Forscherin untersucht den Aufbau von Blüten und Laubblättern. Welches Teilgebiet der Biologie ist das?',
    'Botanik',
    ['Zoologie', 'Humanbiologie', 'Geologie'],
    'Pflanzen und ihre Teile untersucht die Botanik.',
    'Teilgebiete tragen oft griechische Namen. Die Endung „-logie“ bedeutet „Lehre von etwas“.',
  ),
  a.cloze(
    'biologie-begriff',
    'Ergänze das fehlende Wort.',
    'Die Wissenschaft, die Lebewesen und Lebensvorgänge untersucht, heißt ___.',
    [['Biologie']],
    'Biologie bedeutet „Lehre vom Leben“.',
    'Das Wort stammt aus dem Griechischen: bios heißt Leben, logos heißt Lehre. Die Wissenschaft untersucht Pflanzen, Tiere, Pilze, Bakterien und den Menschen.',
  ),
  a.mc(
    'impfung-nutzen',
    'Warum zeigt die Impfung den Nutzen der Biologie für die Gesundheit?',
    'Der Körper bildet Abwehrstoffe, bevor er erkrankt',
    [
      'Der Körper wird dadurch dauerhaft vor jedem Erreger sicher',
      'Der Körper nimmt dadurch Nährstoffe schneller auf',
      'Der Körper entwickelt dadurch stärkere Muskeln',
    ],
    'Eine Impfung bereitet das Abwehrsystem auf einen Erreger vor. Sie schützt vor bestimmten Krankheiten, nicht vor allen.',
    'Das Wissen über das Abwehrsystem ermöglichte die Entwicklung von Impfstoffen. Viele früher häufige Krankheiten sind dadurch selten geworden.',
  ),
  a.text(
    'zoologie-begriff',
    'Wie heißt das Teilgebiet der Biologie, das Tiere untersucht?',
    ['Zoologie', 'Tierkunde'],
    'Zoologie',
    'Die Zoologie untersucht Körperbau, Verhalten und Lebensweise der Tiere.',
    'Wer in diesem Bereich arbeitet, beobachtet Tiere in der Natur oder im Labor. Dazu gehören Säugetiere, Vögel, Insekten und viele weitere Tiergruppen.',
  ),
  a.classify(
    'arbeitsweisen-zuordnen',
    'Welche Arbeitsweise passt zu der Tätigkeit? Ordne zu.',
    ['Beobachten', 'Vergleichen', 'Experimentieren'],
    [
      ['Eine Meise am Futterhaus zehn Minuten lang beobachten und aufschreiben', 0],
      ['Laubblätter von Buche und Eiche nebeneinanderlegen und Unterschiede notieren', 1],
      ['Bohnensamen im Hellen und im Dunkeln keimen lassen', 2],
      ['Eine Schnecke beim Kriechen betrachten und zeichnen', 0],
      ['Die Zähne von Hund und Kaninchen gegenüberstellen', 1],
      ['Zwei Pflanzen mit unterschiedlich viel Wasser gießen', 2],
    ],
    'Beim Beobachten wird nur betrachtet. Beim Vergleichen sucht man Gemeinsamkeiten und Unterschiede, beim Experimentieren verändert man gezielt eine Bedingung.',
    'In der Biologie ergänzen sich verschiedene Arbeitsweisen. Eine Untersuchung kann mit einer ersten Frage beginnen und später durch weitere Methoden erweitert werden.',
  ),
  a.match(
    'beispiel-nutzen',
    'Was bewirkt die Maßnahme? Ordne zu. Eine Wirkung passt zu keiner Maßnahme.',
    ['Impfung', 'Hygiene', 'Artenschutz', 'Kläranlage'],
    [
      'Der Körper bildet im Voraus Abwehrstoffe',
      'Keime werden von Händen und Gegenständen entfernt',
      'Seltene Tiere und Pflanzen bleiben erhalten',
      'Abwasser wird von Schmutz befreit',
    ],
    'Gesteine werden zu Schotter verarbeitet',
    'Jede Maßnahme beruht auf biologischem Wissen über Krankheitserreger, Abwehr oder Lebensräume. Dadurch lassen sich Gesundheit und Umwelt gezielt schützen.',
    'Gesundheitsvorsorge und Umweltschutz nutzen Erkenntnisse aus der Biologie. Maßnahmen wirken am besten, wenn die Ursachen eines Problems verstanden sind.',
  ),
  a.mc(
    'kontrolle',
    'Warum gehört zu einem Versuch ein Kontrollansatz?',
    'Man hat einen unveränderten Ansatz zum Vergleich',
    [
      'Man kann den Versuch dadurch schneller beenden',
      'Man kann dadurch auf eine Auswertung verzichten',
      'Man kann dadurch die Messgeräte weglassen',
    ],
    'Ohne Vergleichsansatz bleibt unklar, ob wirklich die veränderte Bedingung die Wirkung hatte.',
    'Bei einem aussagekräftigen Versuch ändert man nur eine Bedingung, alles andere bleibt gleich. Nur so lässt sich eine Wirkung eindeutig einer Ursache zuordnen.',
  ),
  a.multi(
    'biologische-fragen',
    'Welche Fragen kann die Biologie beantworten?',
    [
      'Wie atmet ein Fisch unter Wasser?',
      'Warum verlieren Laubbäume im Herbst ihre Blätter?',
      'Wie verbreiten sich Krankheitserreger?',
    ],
    [
      'Wie alt ist ein bestimmtes Gestein?',
      'Wie schnell fährt ein Zug?',
      'Wie entstehen die Mondphasen?',
    ],
    'Die Biologie erklärt Bau und Vorgänge bei Lebewesen. Gesteinsalter, Geschwindigkeiten und Mondphasen gehören zur Geologie, Physik und Astronomie.',
    'Jede Naturwissenschaft hat ihren eigenen Gegenstand. Die Biologie beschäftigt sich mit allem, was lebt, und mit den Vorgängen in und zwischen Lebewesen.',
  ),
  a.text(
    'humanbiologie-begriff',
    'Wie heißt das Teilgebiet der Biologie, das den Körper des Menschen untersucht?',
    ['Humanbiologie'],
    'Humanbiologie',
    'Die Humanbiologie untersucht Bau und Funktionen des menschlichen Körpers.',
    'Ihr Wissen nutzen Ärztinnen, Ärzte und Pflegekräfte. Sie hilft, Gesundheit zu erhalten und Krankheiten zu verstehen.',
  ),
  a.cause(
    'umweltschutz-folgen',
    'Welche Folge hat das Verhalten? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Müll bleibt im Wald liegen', 'Tiere können sich verletzen oder Schadstoffe aufnehmen'],
      ['Ein Bach wird renaturiert', 'Wasserlebewesen finden wieder mehr Verstecke und Nahrung'],
      ['Hecken am Feldrand werden entfernt', 'Vögeln und Insekten fehlen Nistplätze'],
    ],
    ['Der Bach fließt von nun an bergauf'],
    'Wer biologische Zusammenhänge kennt, kann Folgen von Eingriffen abschätzen. So lassen sich Schäden an der Umwelt vermeiden.',
    'Lebensräume bieten vieles, was Tiere zum Überleben brauchen. Verschwinden diese Strukturen, verlieren auch die Tiere ihren Platz.',
  ),
  a.text(
    'vergleichen-begriff',
    'Wie heißt die Arbeitsweise, bei der man Lebewesen nebeneinander betrachtet, um Gemeinsamkeiten und Unterschiede zu finden?',
    ['Vergleichen', 'Vergleich'],
    'Vergleichen',
    'Durch das Vergleichen erkennt man, was verschiedene Lebewesen verbindet und was sie unterscheidet.',
    'Mit dieser Arbeitsweise ordnet man Lebewesen in Gruppen. Ähnliche Merkmale deuten oft auf ähnliche Lebensweise oder Verwandtschaft hin.',
  ),
)

// ═══ 2 · Enzyme: Begriff, Wirkungsweise; Experiment Stärke – Zucker (hs) ═══

const b = bank('enzyme-os', 'Wikipedia: Enzyme', 'https://de.wikipedia.org/wiki/Enzyme')

const ENZYME_OS = gen(
  b.mc(
    'biokatalysator',
    'Was bedeutet es, dass Enzyme Biokatalysatoren sind?',
    'Sie beschleunigen Reaktionen in Lebewesen und werden dabei nicht verbraucht',
    [
      'Sie bremsen Reaktionen in Lebewesen und werden dabei aufgebraucht',
      'Sie liefern dem Körper Energie und werden dabei verbrannt',
      'Sie speichern Nährstoffe und werden dabei zu Fett umgebaut',
    ],
    'Ein Katalysator beschleunigt eine Reaktion und liegt danach unverändert vor. Deshalb genügen schon kleine Enzymmengen.',
    'Enzyme bestehen aus Eiweißen und werden in Zellen gebildet. Fast jeder Stoffwechselschritt im Körper wird von einem eigenen Enzym begleitet.',
  ),
  b.classify(
    'enzym-substrat',
    'Welchen Nährstoff baut das Enzym ab? Ordne zu.',
    ['Stärke', 'Eiweiß', 'Fett'],
    [
      ['Amylase aus dem Speichel', 0],
      ['Pepsin aus dem Magen', 1],
      ['Lipase aus der Bauchspeicheldrüse', 2],
    ],
    'Jedes Verdauungsenzym spaltet nur einen bestimmten Nährstoff. Man sagt, Enzyme sind substratspezifisch.',
    'Die Namen vieler Enzyme verraten ihre Aufgabe. Sie enden meist auf „-ase“ und beginnen mit dem Stoff, den sie umsetzen, oder mit einem verwandten Wort.',
  ),
  b.sort(
    'versuch-staerke',
    'Ordne den Versuch zur Wirkung von Speichel auf Stärke (frühester Schritt zuerst).',
    [
      'Stärkelösung in zwei Reagenzgläser füllen',
      'In ein Glas Speichel, in das andere Wasser geben',
      'Beide Gläser im Wasserbad bei 37 °C warm halten',
      'Iod-Lösung zugeben und die Färbung vergleichen',
    ],
    'Zuerst werden beide Ansätze gleich vorbereitet, dann wirkt das Enzym bei Körpertemperatur. Am Ende zeigt die Iod-Probe, ob noch Stärke da ist.',
    'Das Glas mit Wasser ist der Kontrollansatz. Er zeigt, dass die Veränderung nicht von der Wärme oder vom Wasser kommt.',
  ),
  b.multi(
    'versuch-deutung',
    'In Glas 1 mit Speichel bleibt die Iod-Lösung gelbbraun, in Glas 2 mit Wasser färbt sie sich blauschwarz. Welche Deutungen sind richtig?',
    [
      'In Glas 1 ist die Stärke abgebaut worden',
      'Glas 2 ist der Kontrollansatz ohne Speichel',
      'Der Speichel enthält einen Stoff, der Stärke spaltet',
    ],
    [
      'In Glas 2 ist zusätzlich Stärke entstanden',
      'Wasser baut Stärke ebenfalls schnell ab',
      'Iod färbt nur Zucker blauschwarz',
    ],
    'Blauschwarze Färbung zeigt Stärke an. In Glas 1 fehlt sie, also hat ein Stoff im Speichel die Stärke abgebaut.',
    'Ein Vergleichsansatz zeigt, ob eine Veränderung auf den untersuchten Stoff zurückgeht. Iod-Lösung ist von Natur aus gelbbraun und färbt sich nur in Gegenwart bestimmter Stoffe dunkel.',
  ),
  b.curve(
    'temperatur-aktivitaet',
    'Die Aktivität eines Enzyms hängt stark von der Temperatur ab. Bei sehr hohen Temperaturen verändert sich der Aufbau des Eiweißes, und das Enzym verliert seine Wirkung.',
    {
      question:
        'Ein menschliches Verdauungsenzym wird bei verschiedenen Temperaturen getestet. Es arbeitet bei 37 °C am besten und ist ab 60 °C nicht mehr aktiv. Zeichne die Enzymaktivität in Abhängigkeit von der Temperatur.',
      xAxis: { min: 0, max: 70, step: 10, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Enzymaktivität in %' },
      sample: cdSamplesFromFunction(
        (t) => (t <= 37 ? (100 * t) / 37 : t <= 60 ? (100 * (60 - t)) / 23 : 0),
        0,
        70,
        36,
      ),
      features: [
        { type: 'maximum', x: 37, tol: 7 },
        { type: 'endsAt', y: 0, tol: 12 },
        { type: 'startsAt', y: 0, tol: 25 },
      ],
      solution: 'Die Aktivität steigt bis etwa 37 °C an und fällt danach bis 60 °C auf null ab.',
      explanation: 'Bei niedriger Temperatur arbeitet das Enzym langsam, bei etwa 37 °C am schnellsten. Bei hohen Temperaturen wird es zerstört.',
    },
  ),
  b.img(
    'verdauungsorte',
    'In diesen Organen arbeiten Verdauungsenzyme. Ziehe die Namen in die Felder am Bild.',
    DIGEST_ASSET,
    ['mundhoehle', 'magen', 'bauchspeicheldruese', 'duenndarm'],
    ['Niere'],
    'Im Mund beginnt der Stärkeabbau, im Magen der Eiweißabbau. Die Bauchspeicheldrüse liefert Enzyme für den Dünndarm, in dem die Verdauung abgeschlossen wird.',
    'Verdauungsenzyme werden in Drüsen gebildet und mit den Verdauungssäften an ihren Wirkort abgegeben. Jedes Organ schafft dabei die Bedingungen, die seine Enzyme brauchen.',
  ),
  b.text(
    'amylase-name',
    'Wie heißt das Enzym im Speichel, das Stärke abbaut?',
    ['Amylase', 'Speichelamylase'],
    'Amylase',
    'Die Amylase spaltet Stärke in kleinere Zuckerbausteine. Deshalb schmeckt ein Stück Brot nach längerem Kauen süßlich.',
    'Stärke besteht aus sehr vielen aneinandergereihten Zuckerbausteinen. Das Enzym trennt diese Kette in kurze Stücke.',
  ),
  b.cloze(
    'schluessel-schloss',
    'Ergänze das Fachwort.',
    'Ein Enzym passt zu seinem Stoff wie ein Schlüssel zum Schloss. Der Stoff, den ein Enzym umsetzt, heißt ___.',
    [['Substrat']],
    'Das Substrat lagert sich an das aktive Zentrum des Enzyms an.',
    'Ein Enzym besitzt einen Bereich, in den nur ein Stoff mit passender Form hineinpasst. Dadurch wirkt jedes Enzym nur auf wenige, ganz bestimmte Stoffe.',
  ),
  b.cause(
    'faktor-aktivitaet',
    'Wie wirkt sich die Veränderung auf das Enzym aus? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Die Temperatur steigt von 5 °C auf 37 °C', 'Das Enzym arbeitet schneller'],
      ['Das Enzym wird auf 90 °C erhitzt', 'Es verliert seine Form und arbeitet nicht mehr'],
      ['Das Enzym trifft auf einen Stoff mit falscher Form', 'Der Stoff wird nicht gespalten'],
    ],
    ['Das Enzym wird bei jeder Reaktion verbraucht'],
    'Enzyme sind wie Werkzeuge: Sie arbeiten nur unter passenden Bedingungen und nur an passenden Stoffen. Starke Hitze zerstört sie dauerhaft.',
    'Weil Enzyme aus Eiweißen bestehen, reagieren sie empfindlich auf ihre Umgebung. Auch Säure oder Lauge können ihre Form verändern.',
  ),
  b.calc(
    'koerpertemperatur',
    'Bei welcher Temperatur in °C arbeiten die meisten Enzyme im menschlichen Körper am besten? Gib eine ganze Zahl an.',
    37,
    '°C',
    '37 °C',
    'Die normale Körpertemperatur des Menschen beträgt etwa 37 °C. Darauf sind die Enzyme eingestellt.',
    'Jede Tierart und jede Pflanzenart hat Enzyme, die an die eigene Temperatur angepasst sind. Beim Menschen ist das die Körpertemperatur.',
  ),
  b.classify(
    'iod-beobachtung',
    'Was zeigt die Beobachtung nach Zugabe von Iod-Lösung? Ordne zu.',
    ['Stärke ist vorhanden', 'Stärke ist abgebaut'],
    [
      ['Die Lösung färbt sich blauschwarz', 0],
      ['Die Lösung bleibt gelbbraun', 1],
      ['Eine dunkle Färbung zieht sich durch das ganze Glas', 0],
      ['Die Lösung sieht aus wie die Iod-Lösung im Fläschchen', 1],
    ],
    'Iod-Lösung färbt Stärke blauschwarz. Bleibt die Lösung gelbbraun, ist keine Stärke mehr nachweisbar.',
    'Iod-Lösung ist von Natur aus gelbbraun. Man kann sie auch auf Lebensmitteln wie Kartoffeln oder Brot einsetzen.',
  ),
  b.mc(
    'amylase-magen',
    'Warum wirkt die Amylase aus dem Mund im sauren Magen kaum noch?',
    'Die saure Umgebung verändert die Form des Enzyms',
    [
      'Im Magen ist die Temperatur viel zu niedrig',
      'Im Magen gibt es keinerlei Nahrung mehr',
      'Das Enzym wird dort vollständig verbraucht',
    ],
    'Jedes Enzym hat ein bestimmtes Milieu, in dem es am besten arbeitet. Im Magen herrscht ein anderes als im Mund.',
    'Der Magensaft enthält Salzsäure. Das Enzym Pepsin ist dagegen an diese Säure angepasst und arbeitet dort am besten.',
  ),
  b.match(
    'abbauprodukte',
    'In welche Bausteine werden die Nährstoffe bei der Verdauung zerlegt? Ordne zu. Ein Baustein passt zu keinem Nährstoff.',
    ['Stärke', 'Eiweiß', 'Fett'],
    ['Traubenzucker', 'Aminosäuren', 'Fettsäuren und Glycerin'],
    'Wasser und Salze',
    'Die großen Nährstoffmoleküle müssen in kleine Bausteine zerlegt werden, damit sie durch die Darmwand ins Blut gelangen können. Stärke wird dabei zu Traubenzucker, Eiweiß zu Aminosäuren und Fett zu Fettsäuren und Glycerin.',
    'Die großen Moleküle der Nahrung sind zu groß, um durch die Darmwand ins Blut zu gelangen. Deshalb zerlegen Enzyme sie in mehreren Schritten in kleine Bausteine.',
  ),
  b.multi(
    'enzym-aussagen',
    'Welche Aussagen über Enzyme sind richtig?',
    [
      'Sie beschleunigen Stoffwechselreaktionen',
      'Jedes Enzym ist auf bestimmte Stoffe spezialisiert',
      'Bei großer Hitze verlieren sie ihre Form',
    ],
    [
      'Sie werden bei jeder Reaktion aufgebraucht',
      'Sie arbeiten bei jeder Temperatur gleich schnell',
      'Sie bestehen aus Fetten und Mineralstoffen',
    ],
    'Enzyme sind wiederverwendbar, spezifisch und empfindlich gegenüber Hitze. Sie bestehen aus Eiweißen.',
    'Auch Waschmittel enthalten Enzyme, die Flecken zersetzen. Deshalb wäscht man mit solchen Mitteln nicht bei kochendem Wasser.',
  ),
  b.sort(
    'schluessel-schloss-ablauf',
    'Ordne den Ablauf einer Enzymreaktion (frühester Schritt zuerst).',
    [
      'Der Stoff lagert sich am Enzym an',
      'Enzym und Stoff bilden einen Komplex',
      'Der Stoff wird gespalten',
      'Die Spaltstücke lösen sich, das Enzym ist wieder frei',
    ],
    'Das Enzym bindet den Stoff, spaltet ihn und gibt die Spaltstücke wieder frei. Danach kann es den nächsten Stoff umsetzen.',
    'Weil das Enzym unverändert bleibt, kann es diesen Ablauf sehr oft hintereinander durchführen. Das erklärt, warum kleine Mengen genügen.',
  ),
  b.mc(
    'fieber-enzyme',
    'Warum kann sehr hohes Fieber lebensgefährlich werden?',
    'Körpereigene Enzyme verlieren bei Hitze ihre Wirkung',
    [
      'Das Blut wird bei hohem Fieber viel zu dünn und fließt zu schnell',
      'Der Magen beginnt bei hohem Fieber, sich selbst zu verdauen',
      'Die Knochen dehnen sich bei hohem Fieber so stark aus, dass sie brechen',
    ],
    'Enzyme arbeiten nur in einem engen Temperaturbereich. Weit über 40 °C wird ihre Arbeit gestört.',
    'Mäßiges Fieber ist dagegen hilfreich, denn es unterstützt die Abwehr von Krankheitserregern. Gefährlich wird es erst, wenn die Temperatur zu hoch steigt.',
  ),
)

// ═══ 3 · Nachweis von Kohlenstoffdioxid und Wasser bei der Atmung (hs) ═══

const c = bank('atmungsnachweis', 'Wikipedia: Atmung', 'https://de.wikipedia.org/wiki/Atmung')

const ATMUNGSNACHWEIS = gen(
  c.sort(
    'versuchsablauf',
    'Ordne den Versuch zum Nachweis von Kohlenstoffdioxid in der Atemluft (frühester Schritt zuerst).',
    [
      'Zwei Gläser mit klarem Kalkwasser vorbereiten',
      'In Glas 1 mit einem Röhrchen ausatmen',
      'In Glas 2 Frischluft mit einer Pumpe einleiten',
      'Beide Gläser vergleichen und das Ergebnis notieren',
    ],
    'Glas 2 ist der Kontrollversuch und zeigt, wie Kalkwasser auf Frischluft reagiert. Erst der Vergleich beider Gläser erlaubt eine Aussage.',
    'Kalkwasser ist eine klare Lösung von Calciumhydroxid. Man verwendet sie, weil sie auf ein ganz bestimmtes Gas reagiert.',
  ),
  c.cause(
    'nachweis-ursache',
    'Was beobachtet man bei dem Versuch? Ordne zu. Eine Beobachtung bleibt übrig.',
    [
      ['Atemluft wird in Kalkwasser geleitet', 'Das Kalkwasser wird trüb'],
      ['Atemluft trifft auf einen kühlen Spiegel', 'Der Spiegel beschlägt'],
      ['Frischluft wird in Kalkwasser geleitet', 'Das Kalkwasser bleibt klar'],
    ],
    ['Das Kalkwasser färbt sich blau'],
    'Atemluft enthält mehr Kohlenstoffdioxid und Wasserdampf als Frischluft. Frischluft enthält nur sehr wenig Kohlenstoffdioxid.',
    'Im Kontrollversuch zeigt die Frischluft, dass nicht schon die Versuchsanordnung für eine Trübung sorgt. Erst der Unterschied zwischen beiden Ansätzen zeigt die Wirkung.',
  ),
  c.classify(
    'beobachtung-nachweis',
    'Welcher Stoff in der Atemluft wird durch die Beobachtung nachgewiesen? Ordne zu.',
    ['Kohlenstoffdioxid', 'Wasserdampf'],
    [
      ['Kalkwasser wird milchig trüb', 0],
      ['Ein kalter Spiegel beschlägt', 1],
      ['Im Reagenzglas bildet sich ein weißer Niederschlag', 0],
      ['An der Glaswand setzen sich Wassertropfen ab', 1],
    ],
    'Kohlenstoffdioxid reagiert mit Kalkwasser zu einem weißen Niederschlag. Wasserdampf kondensiert an kühlen Flächen zu Tröpfchen.',
    'Die beiden Nachweise sind unabhängig voneinander. Jeder zeigt nur einen bestimmten Stoff an.',
  ),
  c.multi(
    'versuchsfehler',
    'Welche Fehler könnten das Ergebnis des Atemluft-Versuchs verfälschen?',
    [
      'Das Kalkwasser war schon vorher trüb',
      'Es wurde kein Kontrollversuch durchgeführt',
      'Das Glas war schon vor dem Versuch feucht',
    ],
    [
      'Der Versuch wurde mit Glasgeräten aufgebaut',
      'Die Beobachtung wurde sofort aufgeschrieben',
      'Der Raum war ausreichend hell beleuchtet',
    ],
    'Ein verunreinigtes Kalkwasser, ein fehlender Vergleichsansatz und ein feuchtes Glas machen die Aussage unsicher. Glasgeräte, Notizen und Licht sind dagegen unproblematisch.',
    'Gute Versuche schließen Fehlerquellen möglichst aus. Dazu gehören saubere Geräte, ein Kontrollansatz und eine genaue Beobachtung.',
  ),
  c.img(
    'atemweg',
    'Der Weg der Atemluft: Ziehe die Namen in die Felder am Bild.',
    ATEM_ASSET,
    ['nase', 'luftroehre', 'bronchien', 'alveolen'],
    ['Zwerchfell'],
    'Die Luft strömt durch Nase, Luftröhre und Bronchien bis in die Lungenbläschen. Dort findet der Gasaustausch mit dem Blut statt.',
    'Die Atemwege leiten die Luft und reinigen sie. Erst in den winzigen Bläschen der Lunge gelangt Sauerstoff ins Blut und Kohlenstoffdioxid aus dem Blut heraus.',
  ),
  c.calc(
    'atemvolumen-minute',
    'Eine Person atmet in Ruhe bei jedem Atemzug 0,5 L Luft ein (Wert in dieser Aufgabe gegeben) und macht 16 Atemzüge pro Minute. Wie viel Liter Luft atmet sie in einer Minute ein?',
    8,
    'L',
    '0,5 L · 16 = 8 L',
    'Das Atemvolumen pro Minute ergibt sich aus Atemzugvolumen mal Atemfrequenz: 0,5 L · 16 = 8 L.',
    'Das Atemzugvolumen eines Erwachsenen in Ruhe liegt bei einem halben Liter. Bei körperlicher Anstrengung steigen Atemfrequenz und Atemzugvolumen deutlich an.',
  ),
  c.calc(
    'atemvolumen-zeit',
    'Eine Läuferin atmet während des Laufs in jeder Minute 30 L Luft ein (Wert in dieser Aufgabe gegeben). Wie viel Liter Luft sind das in 5 Minuten?',
    150,
    'L',
    '30 L · 5 = 150 L',
    'In 5 Minuten atmet die Läuferin fünfmal so viel ein wie in einer Minute: 30 L · 5 = 150 L.',
    'Der Körper braucht bei Anstrengung mehr Sauerstoff. Deshalb atmet man schneller und tiefer.',
  ),
  c.mc(
    'kontrollversuch',
    'Warum leitet man im Versuch auch Frischluft in Kalkwasser?',
    'Man prüft, ob wirklich die Atemluft die Trübung verursacht',
    [
      'Man will das Kalkwasser dadurch verdünnen und haltbarer machen',
      'Man will die Atemluft dadurch auf Zimmertemperatur abkühlen',
      'Man will das Röhrchen dadurch vor dem Ausatmen reinigen',
    ],
    'Der Frischluft-Ansatz ist die Vergleichsprobe. Bleibt das Kalkwasser dort klar, liegt die Trübung an der Atemluft.',
    'Ein Kontrollversuch zeigt, was ohne die geprüfte Bedingung passiert. Ohne ihn ließe sich das Ergebnis nicht sicher deuten.',
  ),
  c.mc(
    'gasanteil',
    'Welches Gas ist in der Ausatemluft deutlich stärker enthalten als in der Frischluft?',
    'Kohlenstoffdioxid',
    ['Sauerstoff', 'Stickstoff', 'Wasserstoff'],
    'Frischluft enthält nur etwa 0,04 % Kohlenstoffdioxid, Atemluft etwa 4 %. Sauerstoff nimmt dagegen ab.',
    'Bei der Zellatmung entsteht ein Abfallgas. Das Blut transportiert es zur Lunge, und man atmet es aus.',
  ),
  c.text(
    'kalkwasser',
    'Wie heißt die klare Flüssigkeit, die sich in Gegenwart von Kohlenstoffdioxid trübt?',
    ['Kalkwasser'],
    'Kalkwasser',
    'Kalkwasser trübt sich, weil sich mit Kohlenstoffdioxid unlösliches Kalk bildet.',
    'Der Versuch eignet sich, um Kohlenstoffdioxid in Gasgemischen nachzuweisen. Er funktioniert auch bei Abgasen und bei der Luft über gärendem Traubensaft.',
  ),
  c.cloze(
    'abgabe-luecke',
    'Ergänze das fehlende Wort.',
    'Beim Ausatmen gibt der Körper Wasserdampf und ___ ab.',
    [['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2']],
    'Kohlenstoffdioxid entsteht bei der Zellatmung und wird über die Lunge ausgeatmet.',
    'Die ausgeatmete Luft ist außerdem wärmer und feuchter als die Umgebungsluft. An kalten Tagen sieht man deshalb „Atemwolken“.',
  ),
  c.calc(
    'sauerstoffabnahme',
    'In der Einatemluft sind etwa 21 % Sauerstoff, in der Ausatemluft etwa 17 % (Werte in dieser Aufgabe gegeben). Um wie viele Prozentpunkte nimmt der Sauerstoffanteil ab?',
    4,
    'Prozentpunkte',
    '21 % − 17 % = 4 Prozentpunkte',
    'Der Körper entnimmt der Atemluft etwa vier Prozentpunkte des Sauerstoffs. Das ist die Differenz 21 − 17.',
    'Ein großer Teil des eingeatmeten Sauerstoffs wird gar nicht aufgenommen, sondern wieder ausgeatmet. Deshalb ist Mund-zu-Mund-Beatmung möglich.',
  ),
  c.match(
    'atemwege-aufgabe',
    'Welche Aufgabe hat der Abschnitt der Atemwege? Ordne zu. Eine Aufgabe passt zu keinem Abschnitt.',
    ['Nase', 'Luftröhre', 'Bronchien', 'Lungenbläschen'],
    [
      'Die Luft wird erwärmt, befeuchtet und gereinigt',
      'Sie leitet die Luft zu den beiden Lungenflügeln',
      'Verzweigte Röhren in den Lungenflügeln',
      'Hier tritt Sauerstoff ins Blut über',
    ],
    'Sie pumpt das Blut durch den Körper',
    'Die Luft wird in der Nase vorbereitet und strömt durch die Luftröhre in die Bronchien. In den Lungenbläschen findet der Gasaustausch statt.',
    'Die Atemwege bilden einen verzweigten Baum, der in Millionen winzigen Bläschen endet. Dadurch ist die Austauschfläche sehr groß.',
  ),
  c.cause(
    'gasaustausch',
    'Was geschieht beim Gasaustausch in der Lunge? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die Lungenbläschen enthalten viel Sauerstoff', 'Sauerstoff gelangt ins Blut'],
      ['Das Blut enthält viel Kohlenstoffdioxid', 'Kohlenstoffdioxid wird in die Lungenbläschen abgegeben'],
      ['Körperzellen nutzen den Sauerstoff', 'Dabei entstehen Kohlenstoffdioxid und Wasser'],
    ],
    ['Die Lunge pumpt das Blut durch den Körper'],
    'Gase wandern immer dorthin, wo ihre Konzentration kleiner ist. So kommt Sauerstoff ins Blut und Kohlenstoffdioxid in die Atemluft.',
    'Das Blut verbindet die Lunge mit allen Körperzellen. Es transportiert Gase in beide Richtungen.',
  ),
  c.multi(
    'atemluft-eigenschaften',
    'Welche Aussagen über ausgeatmete Luft stimmen?',
    [
      'Sie ist wärmer als die Umgebungsluft',
      'Sie enthält mehr Wasserdampf als Frischluft',
      'Sie enthält weniger Sauerstoff als Frischluft',
    ],
    [
      'Sie enthält mehr Sauerstoff als Frischluft',
      'Sie enthält keinen Stickstoff mehr',
      'Sie enthält weniger Kohlenstoffdioxid als Frischluft',
    ],
    'Atemluft ist warm, feucht, sauerstoffärmer und kohlenstoffdioxidreicher als Frischluft. Stickstoff wird nicht umgesetzt und bleibt unverändert enthalten.',
    'Der größte Teil der Luft besteht aus Stickstoff. Er wird vom Körper nicht verbraucht und deshalb wieder ausgeatmet.',
  ),
  c.classify(
    'ein-aus-atemluft',
    'Gehört die Angabe zur Einatemluft oder zur Ausatemluft? Ordne zu.',
    ['Einatemluft', 'Ausatemluft'],
    [
      ['Etwa 0,04 % Kohlenstoffdioxid', 0],
      ['Etwa 4 % Kohlenstoffdioxid', 1],
      ['Etwa 21 % Sauerstoff', 0],
      ['Etwa 17 % Sauerstoff', 1],
    ],
    'Die Werte sind gerundet. Beim Atmen wird ein Teil des Sauerstoffs aufgenommen und Kohlenstoffdioxid abgegeben.',
    'Die Zusammensetzung der Luft ändert sich in der Lunge. Der Stickstoffanteil von etwa 78 % bleibt dagegen nahezu gleich.',
  ),
)

// ═══ 4 · Blutgruppen, Blutübertragung, Blutspende (hs) ═══

const d = bank('blutgruppen-blutspende', 'Wikipedia: AB0-System', 'https://de.wikipedia.org/wiki/AB0-System')

const BLUTGRUPPEN = gen(
  d.classify(
    'spender-empfaenger-a',
    'Eine Patientin hat Blutgruppe A und bekommt rote Blutkörperchen übertragen. Welche Spenderblutgruppen sind verträglich? Ordne zu.',
    ['Verträglich', 'Nicht verträglich'],
    [
      ['Blutgruppe A', 0],
      ['Blutgruppe 0', 0],
      ['Blutgruppe B', 1],
      ['Blutgruppe AB', 1],
    ],
    'Die Patientin hat Antikörper gegen B. Blut mit dem Merkmal B würde verklumpen, Blut ohne Merkmal B oder mit Merkmal A nicht.',
    'Entscheidend sind die Merkmale auf den roten Blutkörperchen des Spenders und die Antikörper im Plasma des Empfängers. Beide müssen zusammenpassen.',
  ),
  d.match(
    'antigen-antikoerper',
    'Welche Merkmale tragen die roten Blutkörperchen, welche Antikörper hat das Blutplasma? Ordne zu. Eine Angabe passt zu keiner Blutgruppe.',
    ['Blutgruppe A', 'Blutgruppe B', 'Blutgruppe AB', 'Blutgruppe 0'],
    [
      'Merkmal A, Antikörper Anti-B',
      'Merkmal B, Antikörper Anti-A',
      'Merkmale A und B, keine Antikörper',
      'Kein Merkmal, Antikörper Anti-A und Anti-B',
    ],
    'Merkmal A, Antikörper Anti-A',
    'Ein Mensch bildet nur Antikörper gegen Merkmale, die er selbst nicht trägt. Deshalb passt die Kombination Merkmal A mit Anti-A zu keiner Blutgruppe.',
    'Die Merkmale auf den roten Blutkörperchen heißen Antigene. Die Antikörper befinden sich im Blutplasma und binden an fremde Antigene.',
  ),
  d.cause(
    'transfusion-folge',
    'Was geschieht bei der Übertragung? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Eine Person mit Blutgruppe A erhält Blut der Gruppe B', 'Die Anti-B-Antikörper verklumpen die fremden roten Blutkörperchen'],
      ['Eine Person mit Blutgruppe 0 erhält Blut der Gruppe 0', 'Es kommt zu keiner Verklumpung'],
      ['Eine Person mit Blutgruppe AB erhält rote Blutkörperchen der Gruppe 0', 'Es kommt zu keiner Verklumpung, da kein Merkmal vorhanden ist'],
    ],
    ['Das fremde Blut verwandelt sich sofort in Plasma'],
    'Die Verklumpung heißt Agglutination. Sie kann Blutgefäße verstopfen und lebensbedrohlich sein.',
    'Deshalb prüft man vor jeder Übertragung genau, ob Spender und Empfänger zusammenpassen. Zusätzlich wird eine Verträglichkeitsprobe durchgeführt.',
  ),
  d.sort(
    'ablauf-blutspende',
    'Ordne den Ablauf einer Blutspende (frühester Schritt zuerst).',
    [
      'Anmelden und einen Gesundheitsfragebogen ausfüllen',
      'Ärztliches Gespräch mit Messung von Puls, Blutdruck und Blutfarbstoff',
      'Entnahme von etwa 500 mL Blut',
      'Ruhepause mit Getränk und Imbiss',
    ],
    'Zuerst wird geprüft, ob die Person spenden darf. Nach der Entnahme ruht sich die Person aus und trinkt, damit der Kreislauf stabil bleibt.',
    'Die Entnahme selbst dauert nur wenige Minuten. Der ganze Besuch bei der Blutspende nimmt ungefähr eine Stunde in Anspruch.',
  ),
  d.calc(
    'verteilung-a',
    'In einer Stichprobe von 200 Personen haben in dieser Aufgabe 86 die Blutgruppe A. Wie viel Prozent der Personen sind das?',
    43,
    '%',
    '86 : 200 · 100 = 43 %',
    '86 von 200 sind 43 von 100, also 43 %.',
    'Die Blutgruppen sind nicht gleich häufig. In Deutschland sind A und 0 deutlich häufiger als B und AB.',
  ),
  d.calc(
    'verteilung-ab',
    'Von 500 Spenderinnen und Spendern haben in dieser Aufgabe 20 die Blutgruppe AB. Wie viel Prozent sind das?',
    4,
    '%',
    '20 : 500 · 100 = 4 %',
    '20 von 500 sind 4 von 100, also 4 %.',
    'Die Blutgruppe AB ist die seltenste der vier Blutgruppen. Deshalb werden Spender mit seltenen Merkmalen besonders gebraucht.',
  ),
  d.calc(
    'spendemenge',
    'Ein Erwachsener hat in dieser Aufgabe 5 L Blut. Bei einer Blutspende werden 0,5 L entnommen. Wie viel Prozent des Blutes sind das?',
    10,
    '%',
    '0,5 L : 5 L · 100 = 10 %',
    '0,5 L sind der zehnte Teil von 5 L, also 10 %.',
    'Der Körper gleicht diesen Verlust schnell aus. Die Flüssigkeit ist nach kurzer Zeit ersetzt, die roten Blutkörperchen werden in einigen Wochen nachgebildet.',
  ),
  d.multi(
    'voraussetzungen',
    'Welche Bedingungen müssen Personen für eine Vollblutspende erfüllen?',
    [
      'Sie sind gesund und fühlen sich fit',
      'Sie sind mindestens 18 Jahre alt',
      'Sie wiegen mindestens 50 Kilogramm',
    ],
    [
      'Sie haben die Blutgruppe 0',
      'Sie sind seit dem Vortag nüchtern',
      'Sie haben in der Vorwoche schon gespendet',
    ],
    'Spendende müssen gesund, volljährig und ausreichend schwer sein. Die Blutgruppe spielt für die Zulassung keine Rolle, und zwischen zwei Spenden müssen Wochen liegen.',
    'Vor jeder Spende prüft ein Arzt oder eine Ärztin, ob die Person spenden darf. So werden Spender und Empfänger geschützt.',
  ),
  d.mc(
    'universalspender',
    'Welche Blutgruppe können rote Blutkörperchen haben, damit sie im Notfall fast allen Menschen übertragen werden dürfen?',
    '0',
    ['A', 'B', 'AB'],
    'Rote Blutkörperchen der Gruppe 0 tragen weder Merkmal A noch Merkmal B. Deshalb können sie nicht verklumpen.',
    'Vor einer Übertragung wird trotzdem möglichst die genaue Blutgruppe bestimmt. Nur im Notfall greift man auf die Gruppe zurück, die fast allen passt.',
  ),
  d.mc(
    'agglutination-grund',
    'Warum verklumpt das Blut bei einer falschen Übertragung?',
    'Antikörper des Empfängers binden an die Merkmale fremder roter Blutkörperchen',
    [
      'Die roten Blutkörperchen des Spenders vermehren sich im Empfänger zu schnell',
      'Das Blutplasma des Spenders gerinnt durch den Sauerstoffmangel im Empfänger',
      'Die Blutplättchen des Empfängers lösen sich in fremdem Blut vollständig auf',
    ],
    'Die Antikörper verbinden mehrere rote Blutkörperchen miteinander, und es entstehen Klumpen. Das ist eine Abwehrreaktion des Körpers.',
    'Das Abwehrsystem unterscheidet zwischen körpereigenen und fremden Strukturen. Bei Krankheitserregern ist das nützlich, bei einer falschen Bluttransfusion gefährlich.',
  ),
  d.text(
    'antigene',
    'Wie heißen die Merkmale auf der Oberfläche der roten Blutkörperchen, die die Blutgruppe bestimmen?',
    ['Antigene', 'Antigen'],
    'Antigene',
    'Antigene werden vom Abwehrsystem als eigen oder fremd erkannt.',
    'Beim AB0-System sind es Zuckerverbindungen auf der Zelloberfläche. Jeder Mensch trägt sie seit der Geburt.',
  ),
  d.classify(
    'bestimmung-auswerten',
    'Bei der Blutgruppenbestimmung werden Testseren mit Anti-A und Anti-B verwendet. Welche Blutgruppe passt zum Ergebnis? Ordne zu.',
    ['A', 'B', 'AB', '0'],
    [
      ['Verklumpung nur mit Anti-A', 0],
      ['Verklumpung nur mit Anti-B', 1],
      ['Verklumpung mit beiden Testseren', 2],
      ['Keine Verklumpung', 3],
    ],
    'Nur wenn das passende Merkmal auf den roten Blutkörperchen sitzt, verklumpt das Testserum. Ohne Merkmal bleibt die Probe unverändert.',
    'Im Testserum befinden sich gezielt hergestellte Antikörper. Sie machen sichtbar, welche Merkmale auf den roten Blutkörperchen liegen.',
  ),
  d.mc(
    'rhesus',
    'Eine Person hat die Blutgruppe A positiv. Was bedeutet das Wort positiv?',
    'Auf den roten Blutkörperchen liegt zusätzlich der Rhesusfaktor',
    [
      'Im Blutplasma befinden sich zusätzlich Antikörper gegen A',
      'Das Blut gerinnt bei Verletzungen besonders schnell',
      'Das Blut enthält mehr rote Blutkörperchen als üblich',
    ],
    'Der Rhesusfaktor ist ein weiteres Merkmal auf den roten Blutkörperchen. Rhesus-positive Menschen tragen es, rhesus-negative nicht.',
    'Die Bezeichnung positiv oder negativ steht für ein zweites Blutgruppensystem. Die meisten Menschen in Deutschland tragen das positive Merkmal.',
  ),
  d.cloze(
    'ab-luecke',
    'Ergänze das fehlende Wort.',
    'Menschen mit der Blutgruppe AB haben im Blutplasma keine ___ gegen die Merkmale A und B.',
    [['Antikörper']],
    'Wer beide Merkmale trägt, bildet keine Antikörper gegen sie.',
    'Das Abwehrsystem richtet sich nicht gegen körpereigene Merkmale. Menschen mit AB können deshalb alle roten Blutkörperchen der AB0-Gruppen vertragen.',
  ),
  d.classify(
    'spender-empfaenger-0',
    'Ein Patient hat Blutgruppe 0 und bekommt rote Blutkörperchen übertragen. Welche Spenderblutgruppen sind verträglich? Ordne zu.',
    ['Verträglich', 'Nicht verträglich'],
    [
      ['Blutgruppe 0', 0],
      ['Blutgruppe A', 1],
      ['Blutgruppe B', 1],
      ['Blutgruppe AB', 1],
    ],
    'Der Patient hat Antikörper gegen A und gegen B. Rote Blutkörperchen mit einem dieser Merkmale würden verklumpen.',
    'Entscheidend sind die Antikörper im Plasma des Empfängers. Sie richten sich gegen Merkmale, die der Empfänger selbst nicht trägt.',
  ),
  d.sort(
    'bestimmung-ablauf',
    'Ordne die Schritte der Blutgruppenbestimmung auf einer Testkarte (frühester Schritt zuerst).',
    [
      'Je einen Tropfen Blut auf zwei Felder geben',
      'Auf ein Feld Anti-A-Serum, auf das andere Anti-B-Serum geben',
      'Die Tropfen mit einem Stäbchen vermischen und kurz warten',
      'Verklumpung ablesen und die Blutgruppe bestimmen',
    ],
    'Erst nach dem Zusammenbringen von Blut und Testserum kann man eine Verklumpung beobachten. Aus beiden Feldern ergibt sich dann die Blutgruppe.',
    'Das Verfahren dauert nur wenige Minuten und kommt ohne Labor aus. Im Krankenhaus wird es vor einer Übertragung zusätzlich im Labor bestätigt.',
  ),
)

// ═══ 5 · Schutzmaßnahmen vor Luftschadstoffen (hs) ═══

const e5 = bank('luftschadstoffe-schutz', 'Wikipedia: Luftverschmutzung', 'https://de.wikipedia.org/wiki/Luftverschmutzung')

const LUFTSCHADSTOFFE = gen(
  e5.cause(
    'schadstoff-wirkung',
    'Welche Wirkung hat der Schadstoff auf die Atemwege? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Feinstaub', 'Winzige Teilchen gelangen tief in die Atemwege'],
      ['Ozon', 'Das Reizgas reizt die Schleimhäute und löst Husten aus'],
      ['Tabakrauch', 'Die Flimmerhärchen in den Atemwegen werden geschädigt'],
      ['Stickstoffdioxid', 'Die Atemwege werden gereizt, Asthma kann sich verschlimmern'],
    ],
    ['Die Atemluft enthält dadurch mehr Sauerstoff'],
    'Die Schadstoffe wirken auf unterschiedliche Weise, haben aber eines gemeinsam: Sie gelangen mit der Atemluft in den Körper.',
    'Besonders empfindlich reagieren Kinder, ältere Menschen und Menschen mit Atemwegserkrankungen. Sie leiden bei hohen Belastungen zuerst.',
  ),
  e5.calc(
    'grenzwert-ueber',
    'Der Tagesgrenzwert für Feinstaub (PM10) beträgt in dieser Aufgabe 50 µg/m³. Eine Messstation zeigt 68 µg/m³. Um wie viel µg/m³ liegt der Messwert über dem Grenzwert?',
    18,
    'µg/m³',
    '68 − 50 = 18 µg/m³',
    'Der Messwert liegt 18 µg/m³ über dem Grenzwert.',
    'Feinstaub wird in Mikrogramm pro Kubikmeter Luft angegeben. Ein Mikrogramm ist ein millionstel Gramm.',
  ),
  e5.calc(
    'ueberschreitungstage',
    'Der Tagesgrenzwert darf in dieser Aufgabe an höchstens 35 Tagen im Jahr überschritten werden. Eine Station zählt bis Ende Oktober 29 Überschreitungstage. Wie viele Überschreitungstage sind bis zum Jahresende noch erlaubt?',
    6,
    'Tage',
    '35 − 29 = 6 Tage',
    'Es sind noch 6 Überschreitungstage erlaubt, bevor die zulässige Zahl überschritten wird.',
    'Eine zeitweise Überschreitung wird toleriert. Entscheidend ist, wie oft sie im Jahr vorkommt.',
  ),
  e5.curve(
    'tagesverlauf',
    'Feinstaub entsteht zum großen Teil durch Verkehr, Heizen und Industrie. Die Werte ändern sich im Lauf des Tages, weil Verkehr und Wetter schwanken.',
    {
      question:
        'An einer vielbefahrenen Straße wird der Feinstaubgehalt einen Tag lang gemessen. Morgens gegen 8 Uhr und abends gegen 17 Uhr herrscht Berufsverkehr, nachts ist wenig los. Zeichne den Tagesverlauf der Feinstaubwerte.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 80, step: 20, label: 'Feinstaub in µg/m³' },
      sample: cdSamplesFromFunction(
        (t) => 25 + 35 * Math.exp(-((t - 8) ** 2) / 4) + 30 * Math.exp(-((t - 17) ** 2) / 5),
        0,
        24,
        49,
      ),
      features: [
        { type: 'extremaCount', kind: 'max', count: 2 },
        { type: 'maximum', x: 8, tol: 12 },
      ],
      solution: 'Zwei Spitzen am Morgen und am späten Nachmittag, nachts niedrigere Werte.',
      explanation: 'Zu den Verkehrsspitzen steigt die Belastung an. In der Nacht sinkt sie, weil weniger Fahrzeuge unterwegs sind.',
    },
  ),
  e5.multi(
    'schutz',
    'Welche Maßnahmen verringern die Belastung durch Luftschadstoffe?',
    [
      'Mit dem Fahrrad statt mit dem Auto fahren',
      'Fahrzeuge mit Partikelfilter verwenden',
      'Bei hoher Ozonbelastung Sport im Freien meiden',
    ],
    [
      'Den Motor an der Ampel laufen lassen',
      'Bei Smog besonders viel draußen trainieren',
      'Mit dem Auto jede Kurzstrecke fahren',
    ],
    'Weniger Abgase, Filter und angepasstes Verhalten schützen die Atemwege. Leerlauf, Kurzstreckenfahrten und Training bei Smog erhöhen dagegen Belastung und Aufnahme.',
    'Schadstoffe lassen sich an der Quelle vermeiden, zurückhalten oder durch Verhalten umgehen. Die wirksamste Maßnahme ist, die Entstehung zu verringern.',
  ),
  e5.classify(
    'schutzart',
    'Welche Art von Schutz ist die Maßnahme? Ordne zu.',
    ['Weniger Schadstoffe entstehen', 'Schadstoffe werden zurückgehalten', 'Persönlicher Schutz'],
    [
      ['Mehr Busse und Bahnen nutzen', 0],
      ['Rußpartikelfilter im Dieselfahrzeug', 1],
      ['FFP2-Maske bei sehr staubiger Luft tragen', 2],
      ['Tempolimit auf einer stark belasteten Straße', 0],
      ['Filteranlage im Schornstein einer Fabrik', 1],
      ['Bei Smogalarm anstrengende Tätigkeiten im Freien verschieben', 2],
    ],
    'Man kann Schadstoffe vermeiden, abfangen oder sich persönlich schützen. Am besten wirkt es, wenn sie gar nicht erst entstehen.',
    'Gesetze schreiben für Fahrzeuge und Anlagen Filter und Grenzwerte vor. Dazu kommt das Verhalten jedes Einzelnen im Alltag.',
  ),
  e5.img(
    'atemweg',
    'Schadstoffe gelangen auf diesem Weg in den Körper. Ziehe die Namen in die Felder am Bild.',
    ATEM_ASSET,
    ['nase', 'luftroehre', 'bronchien', 'alveolen'],
    ['Kehldeckel'],
    'Die Atemluft strömt von der Nase über die Luftröhre und die Bronchien in die Lungenbläschen. Sehr feine Teilchen können bis in die Lungenbläschen gelangen.',
    'Die oberen Atemwege halten gröbere Teilchen zurück, weil sie mit Schleim und Flimmerhärchen ausgekleidet sind. Sehr kleine Teilchen werden dadurch aber kaum aufgehalten.',
  ),
  e5.mc(
    'ozon-wetter',
    'Wann steigt die Ozonbelastung in Bodennähe besonders stark an?',
    'An heißen, sonnigen Sommertagen',
    [
      'An kalten, bewölkten Wintertagen',
      'In windigen, kühlen Herbstnächten',
      'Bei langem, ruhigem Dauerregen',
    ],
    'Ozon entsteht in Bodennähe aus Abgasen unter dem Einfluss von Sonnenlicht. Deshalb ist es ein typisches Problem des Sommers.',
    'Man spricht von Sommersmog. Die Konzentration ist meist am Nachmittag am höchsten.',
  ),
  e5.mc(
    'tabak-flimmer',
    'Welchen Teil der Atemwege schädigt Tabakrauch besonders?',
    'Die Flimmerhärchen in der Luftröhre',
    [
      'Die Knorpelringe der Luftröhre',
      'Die Muskeln des Zwerchfells',
      'Die Schleimhaut der Speiseröhre',
    ],
    'Die Flimmerhärchen befördern Schmutz und Schleim nach außen. Werden sie geschädigt, bleiben Schadstoffe länger in der Lunge.',
    'Schmutz und Schleim werden normalerweise aus den Atemwegen hinausbefördert. Raucher haben häufiger Husten und Atemwegsinfekte, auch Passivrauchen belastet die Atemwege.',
  ),
  e5.text(
    'feinstaub-begriff',
    'Wie nennt man winzige feste Teilchen in der Luft, die tief in die Lunge gelangen können?',
    ['Feinstaub'],
    'Feinstaub',
    'Feinstaub besteht aus Teilchen, die kleiner als zehn tausendstel Millimeter sein können. Sie entstehen etwa beim Verbrennen oder durch Reifenabrieb.',
    'Je kleiner die Teilchen sind, desto tiefer dringen sie in die Atemwege ein. Besonders kleine Teilchen können sogar ins Blut gelangen.',
  ),
  e5.cloze(
    'sommersmog',
    'Ergänze das fehlende Wort.',
    'An sonnigen Sommertagen bildet sich aus Abgasen in Bodennähe das Reizgas ___.',
    [['Ozon']],
    'Ozon in Bodennähe reizt Augen und Atemwege.',
    'In großer Höhe schützt eine Gasschicht vor UV-Strahlung. In Bodennähe ist dasselbe Gas dagegen schädlich.',
  ),
  e5.match(
    'schadstoff-quelle',
    'Woher stammt der Schadstoff überwiegend? Ordne zu. Eine Quelle passt zu keinem Schadstoff.',
    ['Stickoxide', 'Feinstaub', 'Ozon', 'Tabakrauch'],
    [
      'Abgase von Verbrennungsmotoren',
      'Reifenabrieb, Ruß und aufgewirbelter Staub',
      'Entsteht aus Abgasen bei starker Sonne',
      'Rauch beim Rauchen von Zigaretten',
    ],
    'Wasserdampf aus dem Wasserkocher',
    'Stickoxide entstehen bei Verbrennung in Motoren, Feinstaub unter anderem durch Verkehr und Verbrennung. Ozon bildet sich erst in der Luft, Tabakrauch beim Rauchen.',
    'Luftschadstoffe haben natürliche und vom Menschen verursachte Quellen. Verkehr, Heizen und Industrie gehören zu den wichtigsten menschlichen Quellen.',
  ),
  e5.calc(
    'messtage-prozent',
    'An einer Messstelle wurde der Grenzwert an 12 von 48 Messtagen überschritten (Werte in dieser Aufgabe gegeben). Wie viel Prozent der Messtage sind das?',
    25,
    '%',
    '12 : 48 · 100 = 25 %',
    '12 von 48 Tagen sind ein Viertel, also 25 %.',
    'Aus der Häufigkeit von Überschreitungen kann man die Luftqualität eines Ortes beurteilen. Über längere Zeiträume zeigt sich, ob Maßnahmen wirken.',
  ),
  e5.mc(
    'maske',
    'Welche der Masken hält Feinstaub am besten zurück?',
    'Eine FFP2-Maske',
    ['Ein dünner Schal', 'Eine Stoffmaske', 'Eine Schwimmbrille'],
    'FFP2-Masken besitzen einen Filter, der auch feine Teilchen zurückhält. Wichtig ist, dass sie dicht am Gesicht anliegen.',
    'Gegen Gase wie Ozon helfen solche Masken nur wenig. Besser ist es, belastete Orte zu meiden.',
  ),
  e5.classify(
    'grenzwert-bewertung',
    'Der Tagesgrenzwert für Feinstaub beträgt in dieser Aufgabe 50 µg/m³. Wurde er eingehalten? Ordne die Messwerte zu.',
    ['Grenzwert eingehalten', 'Grenzwert überschritten'],
    [
      ['38 µg/m³', 0],
      ['52 µg/m³', 1],
      ['49 µg/m³', 0],
      ['71 µg/m³', 1],
    ],
    'Ein Wert ist eingehalten, wenn er den Grenzwert nicht übersteigt. 49 µg/m³ liegt knapp darunter, 52 µg/m³ knapp darüber.',
    'Für Schadstoffe gibt es Grenzwerte, die vor Gesundheitsschäden schützen sollen. Die Messwerte werden von Messstationen laufend erfasst.',
  ),
  e5.cause(
    'verhalten-folge',
    'Welche Folge hat das Verhalten? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['In einer Stadt fahren mehr Menschen mit dem Rad', 'Es entstehen weniger Abgase und weniger Feinstaub'],
      ['Ein Dieselfahrzeug erhält einen Rußpartikelfilter', 'Weniger Rußteilchen gelangen in die Luft'],
      ['Ein Kind trainiert bei Smogalarm im Freien', 'Die Reizung der Atemwege nimmt zu'],
    ],
    ['Die Luft enthält anschließend viel mehr Sauerstoff'],
    'Sowohl die Entstehung als auch die Aufnahme von Schadstoffen hängen vom Verhalten ab. Vorbeugen lässt sich also im Großen und im Kleinen.',
    'Bei starker körperlicher Anstrengung atmet man mehr Luft ein. Dadurch gelangen auch mehr Schadstoffe in die Lunge.',
  ),
)

// ═══ 6 · Vorbeugung vor Infektionskrankheiten, Körperabwehr (hs) ═══

const f = bank('infektionsvorbeugung-koerperabwehr', 'Wikipedia: Infektionskrankheit', 'https://de.wikipedia.org/wiki/Infektionskrankheit')

const INFEKTIONSVORBEUGUNG = gen(
  f.classify(
    'vorbeugungsart',
    'Zu welcher Art der Vorbeugung gehört die Maßnahme? Ordne zu.',
    ['Hygiene', 'Impfung', 'Gesunde Lebensweise'],
    [
      ['Hände mit Seife waschen', 0],
      ['In die Armbeuge husten', 0],
      ['Masernimpfung', 1],
      ['Auffrischung gegen Wundstarrkrampf', 1],
      ['Ausreichend schlafen', 2],
      ['Täglich Obst und Gemüse essen', 2],
    ],
    'Hygiene verhindert die Übertragung der Erreger, Impfungen bereiten das Abwehrsystem vor, eine gesunde Lebensweise stärkt den Körper allgemein.',
    'Diese drei Bereiche ergänzen sich. Keiner von ihnen allein schützt vor allen Infektionen.',
  ),
  f.cause(
    'weg-folge',
    'Welche Folge hat das Verhalten? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Eine erkrankte Person niest ohne Schutz', 'Erreger gelangen in Tröpfchen in die Luft'],
      ['Jemand isst mit ungewaschenen Händen', 'Erreger gelangen über die Hände in den Mund'],
      ['In einer Gruppe sind viele Personen nicht geimpft', 'Die Krankheit kann sich leichter ausbreiten'],
    ],
    ['Alle Erreger sterben von allein ab'],
    'Erreger brauchen einen Weg von einem Menschen zum nächsten. Wer diese Wege unterbricht, schützt sich und andere.',
    'Jede Infektion beginnt damit, dass Erreger in den Körper eintreten. Haut und Schleimhäute bilden dafür die wichtigsten Eintrittspforten.',
  ),
  f.multi(
    'wirksam',
    'Welche Maßnahmen helfen, Infektionen vorzubeugen?',
    [
      'Hände mit Seife waschen',
      'Ausreichend schlafen',
      'Empfohlene Impfungen wahrnehmen',
    ],
    [
      'Vorbeugend Antibiotika einnehmen',
      'Sich nie im Freien aufhalten',
      'Trinkflaschen mit Freunden teilen',
    ],
    'Hygiene, Schlaf und Impfungen sind bewährt. Vorsorgliche Antibiotika und das Teilen von Trinkflaschen helfen nicht beziehungsweise erhöhen das Risiko.',
    'Antibiotika sollen nur bei bakteriellen Infektionen und nach ärztlicher Verordnung eingenommen werden. Ein unnötiger Einsatz fördert Resistenzen.',
  ),
  f.sort(
    'infektionskette',
    'Ordne den Ablauf einer Ansteckung (frühester Schritt zuerst).',
    [
      'Eine erkrankte Person hustet',
      'Erreger gelangen in Tröpfchen in die Luft',
      'Eine gesunde Person atmet die Tröpfchen ein',
      'Die Erreger vermehren sich, und die Person erkrankt',
    ],
    'Eine Ansteckung folgt einer Kette: Ausscheidung, Übertragung, Aufnahme und Vermehrung der Erreger. An jeder Stelle kann man sie unterbrechen.',
    'Das Einhalten von Abstand und das Tragen von Masken unterbricht die Kette beim Übertragungsweg. Händewaschen schützt vor der Aufnahme über die Hände.',
  ),
  f.calc(
    'impfquote',
    'An einer Schule mit 400 Schülerinnen und Schülern sind in dieser Aufgabe 340 gegen Masern geimpft. Wie viel Prozent sind das?',
    85,
    '%',
    '340 : 400 · 100 = 85 %',
    '340 von 400 sind 85 von 100, also 85 %.',
    'Die Impfquote gibt an, wie groß der geimpfte Teil einer Gruppe ist. Je höher sie ist, desto besser sind auch Ungeimpfte geschützt.',
  ),
  f.calc(
    'impfluecke',
    'Für einen guten Schutz der Gruppe sollten in dieser Aufgabe 95 % der 400 Schülerinnen und Schüler gegen Masern geimpft sein. Wie viele Personen sind das?',
    380,
    'Personen',
    '400 · 0,95 = 380 Personen',
    '95 % von 400 sind 380 Personen.',
    'Wenn die meisten Menschen immun sind, finden Erreger kaum noch Wirte. Dieser Effekt heißt Gemeinschaftsschutz.',
  ),
  f.match(
    'krankheit-erreger',
    'Welche Krankheit hat welche Ursache? Ordne zu. Eine Angabe passt zu keiner Krankheit.',
    ['Erkältung', 'Grippe', 'Masern', 'Salmonellen-Infektion'],
    [
      'Viren in den oberen Atemwegen',
      'Influenzaviren mit oft hohem Fieber',
      'Masernviren mit rotem Hautausschlag',
      'Bakterien in verdorbenen Lebensmitteln',
    ],
    'Pilzsporen auf altem Brot',
    'Erkältung, Grippe und Masern werden von Viren ausgelöst, eine Salmonellen-Infektion von Bakterien. Schimmelpilze lösen andere Beschwerden aus.',
    'Infektionen haben ganz unterschiedliche Auslöser. Sie werden auf verschiedenen Wegen übertragen.',
  ),
  f.mc(
    'antibiotika-erkaeltung',
    'Warum helfen Antibiotika nicht gegen eine Erkältung?',
    'Sie wirken gegen Bakterien, aber nicht gegen Viren',
    [
      'Sie wirken nur gegen Pilze und gegen Würmer',
      'Sie sind für Erwachsene grundsätzlich zu schwach',
      'Sie werden im Magen vollständig zerstört',
    ],
    'Eine Erkältung wird meist von Viren ausgelöst. Antibiotika töten Bakterien ab und sind gegen Viren wirkungslos.',
    'Ein falscher Einsatz kann Bakterien unempfindlich machen. Deshalb sollen Antibiotika nur auf ärztliche Anweisung eingenommen werden.',
  ),
  f.mc(
    'abhaertung',
    'Was bedeutet Abhärtung?',
    'Der Körper wird durch regelmäßige Reize wie Kälte widerstandsfähiger',
    [
      'Die Haut wird durch Cremes dauerhaft verdickt und geschützt',
      'Der Körper wird durch Medikamente vollkommen keimfrei gehalten',
      'Man vermeidet jeden Kontakt mit Kälte und Zugluft',
    ],
    'Wechselduschen, Spaziergänge bei jedem Wetter oder Saunagänge sind Beispiele. Der Körper lernt, besser auf Temperaturreize zu reagieren.',
    'Abhärtung schützt nicht vor allen Infektionen. Sie wirkt am besten zusammen mit Schlaf, Bewegung und Hygiene.',
  ),
  f.text(
    'troepfcheninfektion',
    'Wie nennt man die Übertragung von Erregern durch winzige Tröpfchen beim Husten und Niesen?',
    ['Tröpfcheninfektion', 'Tröpfchen-Infektion'],
    'Tröpfcheninfektion',
    'Die Tröpfchen können einige Meter weit fliegen und von anderen Personen eingeatmet werden.',
    'Auch durch Sprechen oder Singen gelangen Tröpfchen in die Luft. Abstand und Lüften verringern das Risiko.',
  ),
  f.cloze(
    'impfung-antikoerper',
    'Ergänze das fehlende Wort.',
    'Bei einer Impfung bildet der Körper ___, die den Erreger später schneller bekämpfen.',
    [['Antikörper', 'Abwehrstoffe']],
    'Der Impfstoff enthält abgeschwächte oder unschädliche Teile von Erregern. Der Körper übt so die Abwehr, ohne zu erkranken.',
    'Nach einer Impfung merkt sich das Abwehrsystem den Erreger. Beim echten Kontakt kann es viel schneller reagieren.',
  ),
  f.classify(
    'uebertragungsweg',
    'Welcher Übertragungsweg liegt vor? Ordne zu.',
    ['Tröpfcheninfektion', 'Schmierinfektion'],
    [
      ['Anniesen aus kurzer Entfernung', 0],
      ['Eine Türklinke anfassen und danach die Augen reiben', 1],
      ['Husten ohne Hand vor dem Mund', 0],
      ['Gemeinsam benutzte Spielzeuge in den Mund nehmen', 1],
    ],
    'Bei der Tröpfcheninfektion reisen Erreger durch die Luft, bei der Schmierinfektion über Gegenstände und Hände.',
    'Hygiene schützt vor beiden Wegen auf unterschiedliche Weise. Händewaschen verringert vor allem die Weitergabe über Hände und Gegenstände.',
  ),
  f.multi(
    'erkaeltung-entscheidung',
    'Eine Freundin hat Erkältungssymptome. Welche Entscheidungen sind sinnvoll?',
    [
      'Abstand halten und die Hände gründlich waschen',
      'Benutzte Taschentücher sofort wegwerfen',
      'Bei Fieber zu Hause bleiben',
    ],
    [
      'Das Handtuch gemeinsam benutzen',
      'Trotz Fieber zum Sport gehen',
      'Antibiotika der Freundin einnehmen',
    ],
    'Wer krank ist, sollte andere möglichst nicht anstecken. Gegenstände zu teilen und Medikamente anderer zu nehmen ist dagegen riskant.',
    'Nicht jede Erkältung muss ärztlich behandelt werden. Bei hohem Fieber, Atemnot oder langer Dauer sollte aber ein Arzt aufgesucht werden.',
  ),
  f.sort(
    'haende-waschen',
    'Ordne die Schritte beim gründlichen Händewaschen (frühester Schritt zuerst).',
    [
      'Hände unter fließendem Wasser nass machen',
      'Seife auftragen und 20 bis 30 Sekunden einreiben',
      'Seife unter fließendem Wasser abspülen',
      'Hände mit einem sauberen Tuch abtrocknen',
    ],
    'Die Seife löst Schmutz und Keime von der Haut. Beim Einreiben müssen auch Fingerzwischenräume und Daumen berücksichtigt werden.',
    'Seife enthält Stoffe, die Fett und Schmutz binden. Mit dem Wasser werden dabei auch viele Krankheitserreger weggespült.',
  ),
  f.text(
    'impfpass',
    'Wie heißt das Dokument, in dem alle durchgeführten Impfungen eingetragen werden?',
    ['Impfpass', 'Impfausweis'],
    'Impfpass',
    'Das Dokument hilft bei der Planung von Auffrischungen. Auch bei Reisen oder bei Verletzungen wird es oft gebraucht.',
    'Ärztinnen und Ärzte tragen darin Datum, Impfstoff und Chargennummer ein. Wer sein Heft verloren hat, kann es von der Arztpraxis ersetzen lassen.',
  ),
  f.cause(
    'abwehr-staerken',
    'Wie wirkt sich die Lebensweise auf die Körperabwehr aus? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Man schläft über Wochen zu wenig', 'Die Abwehr kann geschwächt sein, und Infekte treten häufiger auf'],
      ['Man isst viel Obst und Gemüse', 'Der Körper erhält Vitamine, die für die Abwehr gebraucht werden'],
      ['Man bewegt sich regelmäßig an der frischen Luft', 'Die Schleimhäute sind besser durchblutet'],
    ],
    ['Erreger können sich nicht mehr vermehren'],
    'Eine gesunde Lebensweise stärkt die Körperabwehr, ersetzt aber keine Impfung. Auch Menschen mit gesundem Lebensstil können sich anstecken.',
    'Das Abwehrsystem arbeitet am besten, wenn der Körper ausgeruht und gut versorgt ist. Dauerhafter Stress kann es dagegen schwächen.',
  ),
)

// ═══ 7 · Hautpflege: Lebensweise und Hautbeschaffenheit (hs) ═══

const g = bank('hautpflege', 'Wikipedia: Haut', 'https://de.wikipedia.org/wiki/Haut')

const HAUTPFLEGE = gen(
  g.match(
    'hautschichten',
    'Welche Aufgabe hat der Teil der Haut? Ordne zu. Eine Aufgabe passt zu keinem Teil.',
    ['Oberhaut', 'Lederhaut', 'Unterhaut', 'Schweißdrüse'],
    [
      'Äußere Schutzschicht mit verhornten Zellen',
      'Enthält Nerven und Blutgefäße',
      'Fettgewebe als Wärmeschutz und Polster',
      'Gibt Schweiß zur Kühlung ab',
    ],
    'Bildet die roten Blutkörperchen',
    'Die Haut besteht aus Oberhaut, Lederhaut und Unterhaut. In der Lederhaut liegen auch die Schweiß- und Talgdrüsen.',
    'Die Haut ist das größte Organ des Menschen. Sie bedeckt bei Erwachsenen eine Fläche von etwa zwei Quadratmetern.',
  ),
  g.classify(
    'funktionen',
    'Welche Aufgabe der Haut zeigt das Beispiel? Ordne zu.',
    ['Schutz', 'Temperaturregelung', 'Sinnesorgan'],
    [
      ['Die Haut hält Keime von den inneren Organen fern', 0],
      ['Schwitzen kühlt den Körper', 1],
      ['Eine leichte Berührung am Arm wird gespürt', 2],
      ['Die Hornschicht verhindert das Austrocknen', 0],
      ['Blutgefäße der Haut weiten sich bei Hitze', 1],
      ['Ein heißer Herd löst Schmerz aus', 2],
    ],
    'Die Haut schützt, reguliert die Wärme und nimmt Reize auf. Diese Aufgaben erfüllt sie gleichzeitig.',
    'Die Haut erfüllt mehrere Aufgaben gleichzeitig. Ihre Schichten arbeiten dabei eng zusammen.',
  ),
  g.cause(
    'verhalten-folge',
    'Welche Folge kann das Verhalten für die Haut haben? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Man liegt ungeschützt in der Mittagssonne', 'Die Haut bekommt einen Sonnenbrand'],
      ['Man trinkt zu wenig', 'Die Haut kann trocken und rau wirken'],
      ['Man drückt Pickel mit den Fingern aus', 'Es können Entzündungen und Narben entstehen'],
    ],
    ['Die Haut wird dauerhaft wasserdicht'],
    'Eine gesunde Lebensweise zeigt sich auch an der Haut. Zu viel UV-Strahlung, Flüssigkeitsmangel und Eingriffe an Pickeln schaden ihr.',
    'Die Haut erneuert sich laufend. Ihre Beschaffenheit hängt daher auch von Ernährung, Schlaf und Pflege ab.',
  ),
  g.calc(
    'lsf-30',
    'Die Eigenschutzzeit der Haut beträgt in dieser Aufgabe 10 Minuten. Man trägt Sonnencreme mit Lichtschutzfaktor 30 auf. Wie viele Minuten dauert der Schutz theoretisch?',
    300,
    'min',
    '10 min · 30 = 300 min',
    'Die Schutzzeit ergibt sich aus Eigenschutzzeit mal Lichtschutzfaktor: 10 min · 30 = 300 min.',
    'Der Wert ist eine theoretische Obergrenze. Man sollte ihn nicht ausschöpfen, und nach dem Baden muss man erneut eincremen.',
  ),
  g.calc(
    'lsf-20',
    'Die Eigenschutzzeit einer Person beträgt in dieser Aufgabe 8 Minuten. Mit Lichtschutzfaktor 20 gelten theoretisch wie viele Minuten Schutz?',
    160,
    'min',
    '8 min · 20 = 160 min',
    'Die Schutzzeit beträgt 8 min · 20 = 160 min.',
    'Die Eigenschutzzeit hängt vom Hauttyp ab. Helle Haut hat eine kürzere Eigenschutzzeit als dunkle Haut.',
  ),
  g.multi(
    'sonnenschutz',
    'Welche Maßnahmen schützen vor Sonnenbrand?',
    [
      'Mittags im Schatten aufhalten',
      'Sonnencreme rechtzeitig vor dem Sonnenbad auftragen',
      'Kopfbedeckung und Kleidung tragen',
    ],
    [
      'Einmal morgens eincremen für den ganzen Tag',
      'Im Solarium vorbräunen',
      'Nach dem Baden nicht nachcremen',
    ],
    'UV-Strahlung ist mittags am stärksten. Schatten, Kleidung und Creme verringern die Belastung, ein Solarium schützt dagegen nicht.',
    'UV-Strahlung schädigt die Zellen der Haut. Wiederholter Sonnenbrand erhöht langfristig das Risiko für Hautkrebs.',
  ),
  g.mc(
    'akne',
    'Warum tritt Akne häufig in der Pubertät auf?',
    'Hormone steigern die Talgbildung, und Poren verstopfen leichter',
    [
      'Die Haut bildet in dieser Zeit keinen Schweiß mehr',
      'Die Hornschicht verschwindet in dieser Zeit vollständig',
      'Die Haut reagiert in dieser Zeit allergisch auf Wasser',
    ],
    'Talgdrüsen arbeiten in der Pubertät stärker. Verstopfte Poren können sich entzünden und Pickel bilden.',
    'Akne ist keine Folge mangelnder Sauberkeit. Sanfte Reinigung hilft, bei starker Akne berät eine Hautärztin oder ein Hautarzt.',
  ),
  g.classify(
    'hauttypen',
    'Zu welchem Hauttyp passt die Beschreibung? Ordne zu.',
    ['Trockene Haut', 'Fettige Haut'],
    [
      ['Die Haut spannt und schuppt leicht', 0],
      ['Die Haut glänzt und neigt zu Pickeln', 1],
      ['Die Talgdrüsen arbeiten sehr stark', 1],
      ['Es wird nur wenig Talg gebildet', 0],
    ],
    'Der Talg bildet einen Schutzfilm auf der Haut. Zu wenig Talg macht die Haut trocken, zu viel macht sie fettig.',
    'Der Talg bildet einen Schutzfilm auf der Haut. Die Pflege richtet sich danach, wie viel Talg gebildet wird.',
  ),
  g.text(
    'oberhaut',
    'Wie heißt die äußerste Schicht der Haut?',
    ['Oberhaut', 'Epidermis'],
    'Oberhaut',
    'Sie besteht aus mehreren Zelllagen. Ihre äußersten Zellen sind abgestorben und werden laufend abgeschilfert.',
    'Die Haut erneuert diese Schicht etwa im Rhythmus von vier Wochen. Darin liegen auch Zellen, die den Farbstoff Melanin bilden.',
  ),
  g.mc(
    'schwitzen',
    'Wozu dient das Schwitzen?',
    'Verdunstender Schweiß kühlt die Haut',
    [
      'Der Schweiß füllt das Fettgewebe der Unterhaut auf',
      'Der Schweiß schützt die Haut vor UV-Strahlung',
      'Der Schweiß bildet die Hornschicht neu',
    ],
    'Zum Verdunsten braucht Wasser Wärme. Diese Wärme entzieht es der Haut, und der Körper kühlt ab.',
    'Bei Hitze oder Anstrengung gibt der Körper bis zu mehreren Litern Schweiß ab. Deshalb muss man dabei ausreichend trinken.',
  ),
  g.cloze(
    'uv-luecke',
    'Ergänze die Abkürzung.',
    'Zu viel ___-Strahlung der Sonne schädigt die Haut und kann einen Sonnenbrand auslösen.',
    [['UV']],
    'UV-Strahlung ist für das menschliche Auge nicht sichtbar.',
    'Die Strahlung enthält mehr Energie als sichtbares Licht. Sie kann die Erbinformation in Hautzellen verändern.',
  ),
  g.multi(
    'gewohnheiten',
    'Welche Gewohnheiten tun der Haut gut?',
    [
      'Ausreichend Wasser trinken',
      'Täglich Obst und Gemüse essen',
      'Auf das Rauchen verzichten',
    ],
    [
      'Mehrmals täglich sehr heiß duschen',
      'Regelmäßig die Sonnenbank nutzen',
      'Dauerhaft zu wenig schlafen',
    ],
    'Eine ausgewogene Lebensweise unterstützt die Haut. Heißes Duschen, Sonnenbank und Schlafmangel belasten sie.',
    'Die Haut wird über das Blut mit Nährstoffen und Sauerstoff versorgt. Eine schlechte Durchblutung lässt sie fahler wirken und schneller altern.',
  ),
  g.classify(
    'sonnentag',
    'Zu welchem Zeitpunkt am Badesee passt die Hautschutz-Maßnahme am besten? Ordne zu.',
    ['Vor dem Sonnenbad', 'Während des Sonnenbads', 'Nach dem Sonnenbad'],
    [
      ['Etwa eine halbe Stunde vorher eincremen', 0],
      ['Kopfbedeckung und Sonnenbrille bereitlegen', 0],
      ['Mittags in den Schatten gehen', 1],
      ['Nach dem Baden erneut eincremen', 1],
      ['Feuchtigkeitscreme auftragen', 2],
      ['Gerötete Hautstellen kühlen', 2],
    ],
    'Die Creme braucht etwas Zeit, bis sie gleichmäßig schützt. Während des Aufenthalts zählt der Schutz vor der stärksten Strahlung, danach braucht die Haut Pflege.',
    'UV-Strahlung und Wärme entziehen der Haut Feuchtigkeit. Schutz und Pflege ergänzen sich daher über den ganzen Tag.',
  ),
  g.match(
    'hautprobleme',
    'Wodurch entsteht das Hautproblem? Ordne zu. Eine Ursache passt zu keinem Problem.',
    ['Sonnenbrand', 'Akne', 'Schwiele', 'Blase'],
    [
      'Zu viel UV-Strahlung',
      'Verstopfte und entzündete Talgdrüsen',
      'Verdickte Hornschicht durch dauernde Reibung',
      'Flüssigkeit sammelt sich unter der Haut nach starker Reibung',
    ],
    'Zu viel Vitamin C in der Nahrung',
    'Reibung und Druck verdicken die Hornschicht oder führen zu Blasen. UV-Strahlung und Talgüberschuss lösen Sonnenbrand und Akne aus.',
    'Die Haut reagiert auf Belastungen mit Schutzreaktionen. Manche davon sind harmlos, andere sollte man ärztlich abklären lassen.',
  ),
  g.mc(
    'lichtschutzfaktor',
    'Welche Aussage über den Lichtschutzfaktor stimmt?',
    'Je höher der Faktor, desto länger die theoretische Schutzzeit',
    [
      'Ein hoher Faktor erlaubt dauerhaftes Sonnenbaden ohne Pause',
      'Der Faktor gibt an, wie dick die Creme aufgetragen wird',
      'Der Faktor verhindert jede Bräunung der Haut vollständig',
    ],
    'Der Lichtschutzfaktor bezieht sich auf die Eigenschutzzeit. Auch mit hohem Faktor sollte man Sonne in der Mittagszeit meiden.',
    'Der Faktor gilt nur bei ausreichend dicker Schicht und regelmäßigem Nachcremen. Er ersetzt weder Kleidung noch Schatten.',
  ),
  g.cause(
    'temperaturregelung',
    'Wie reagiert die Haut auf Wärme und Kälte? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die Blutgefäße der Haut ziehen sich bei Kälte zusammen', 'Der Körper gibt weniger Wärme ab'],
      ['Die Blutgefäße der Haut weiten sich bei Hitze', 'Mehr Wärme wird über die Haut abgegeben'],
      ['Der Körper schwitzt bei Hitze', 'Verdunstender Schweiß kühlt die Haut'],
    ],
    ['Die Haut bildet bei Hitze eine dicke Fettschicht'],
    'Die Haut regelt die Körpertemperatur durch Gefäße und Schweißdrüsen. So bleibt die Körpertemperatur nahezu gleich.',
    'Die Unterhaut dient zusätzlich als Wärmeisolierung. Bei Kälte schützt sie vor Auskühlung.',
  ),
)

// ═══ 8 · Menschliches Verhalten und Ausbreitung von Krankheiten (rs) ═══

const h = bank('krankheiten-ausbreitung-tourismus', 'Wikipedia: Pandemie', 'https://de.wikipedia.org/wiki/Pandemie')

const KRANKHEITEN_AUSBREITUNG = gen(
  h.curve(
    'epidemiekurve',
    'Bei einer Epidemie steigt die Zahl der Neuerkrankungen zunächst, erreicht einen Höhepunkt und sinkt wieder, weil immer mehr Menschen immun sind oder Maßnahmen wirken. Wie schnell die Zahl steigt, hängt davon ab, wie viele Menschen eine erkrankte Person im Mittel ansteckt.',
    {
      question:
        'Eine neue Infektionskrankheit breitet sich in einer Stadt ohne besondere Maßnahmen aus. Zeichne die Zahl der Neuerkrankungen pro Tag über 60 Tage. Der Höhepunkt liegt um den 25. Tag.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Neuerkrankungen pro Tag' },
      sample: cdSamplesFromFunction((t) => 100 * Math.exp(-((t - 25) ** 2) / 120), 0, 60, 61),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 25, tol: 8 },
        { type: 'endsAt', y: 0, tol: 25 },
      ],
      solution: 'Anstieg bis etwa Tag 25, danach Abfall.',
      explanation: 'Zuerst vermehren sich die Infektionen rasch. Später finden die Erreger weniger Ansteckbare, und die Kurve fällt.',
    },
  ),
  h.curve(
    'kurve-flach',
    'Maßnahmen wie Abstand, Hygiene und Isolation verringern die Zahl der Ansteckungen. Dadurch wird der Höhepunkt der Kurve niedriger und oft später erreicht.',
    {
      question:
        'Die graue Linie zeigt den Verlauf ohne Maßnahmen. Zeichne den Verlauf, wenn früh wirksame Maßnahmen ergriffen werden: Der Höhepunkt liegt bei etwa 40 Neuerkrankungen pro Tag und um den 35. Tag.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Neuerkrankungen pro Tag' },
      background: {
        curves: [
          {
            points: cdSamplesFromFunction((t) => 100 * Math.exp(-((t - 25) ** 2) / 120), 0, 60, 31),
            label: 'ohne Maßnahmen',
            dashed: true,
          },
        ],
      },
      sample: cdSamplesFromFunction((t) => 40 * Math.exp(-((t - 35) ** 2) / 300), 0, 60, 61),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 35, tol: 10, value: 40, valueTol: 15 },
      ],
      solution: 'Eine flachere Kurve mit niedrigerem Gipfel bei etwa 40 und späterem Höhepunkt.',
      explanation: 'Die Maßnahmen verteilen die Erkrankungen auf einen längeren Zeitraum. Das Gesundheitssystem wird dadurch weniger überlastet.',
    },
  ),
  h.cause(
    'verhalten-ausbreitung',
    'Welche Folge hat das Verhalten für die Ausbreitung? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Viele Menschen reisen schnell von Land zu Land', 'Erreger werden rasch in neue Gebiete getragen'],
      ['Menschen mit Krankheitszeichen bleiben zu Hause', 'Es kommt zu weniger Ansteckungen'],
      ['Erkrankte werden von Gesunden abgesondert', 'Die Übertragungskette wird unterbrochen'],
    ],
    ['Der Erreger verschwindet nach einem Tag'],
    'Verhalten entscheidet mit darüber, wie schnell sich ein Erreger ausbreitet. Mobilität fördert die Verbreitung, Absonderung bremst sie.',
    'Früher breiteten sich Krankheiten langsam entlang von Handelswegen aus. Heute können Erreger durch Flugreisen innerhalb eines Tages auf andere Kontinente gelangen.',
  ),
  h.classify(
    'massnahmenart',
    'Zu welcher Art von Maßnahme gehört das Beispiel? Ordne zu.',
    ['Vorbeugen', 'Ausbreitung bremsen', 'Beobachten und melden'],
    [
      ['Impfprogramme für Kinder', 0],
      ['Hygieneregeln in Schulen', 0],
      ['Quarantäne für Kontaktpersonen', 1],
      ['Absage großer Veranstaltungen', 1],
      ['Meldung von Erkrankungen an das Gesundheitsamt', 2],
      ['Auswertung von Laborbefunden', 2],
    ],
    'Vorbeugen schützt vor der Erkrankung, bremsen verlangsamt die Weitergabe, und Meldungen liefern die Daten für Entscheidungen.',
    'Gesundheitsbehörden brauchen Daten, um Ausbrüche früh zu erkennen. Deshalb gibt es für bestimmte Krankheiten eine Meldepflicht.',
  ),
  h.multi(
    'massnahmen',
    'Welche Maßnahmen bremsen die Ausbreitung einer Infektionskrankheit?',
    [
      'Erkrankte absondern',
      'Kontaktpersonen informieren und testen',
      'Impfangebote machen',
    ],
    [
      'Krankheitsfälle geheim halten',
      'Keine Daten über Erkrankungen erfassen',
      'Erkrankte in überfüllte Räume schicken',
    ],
    'Wer Fälle erkennt, Kontakte nachverfolgt und Impfungen anbietet, kann die Ausbreitung verlangsamen. Geheimhaltung und fehlende Daten verschlimmern sie.',
    'Wirksame Maßnahmen setzen an verschiedenen Stellen der Übertragungskette an. Je früher sie greifen, desto stärker ist ihre Wirkung.',
  ),
  h.calc(
    'r-wert-3',
    'Die Reproduktionszahl einer Krankheit beträgt in dieser Aufgabe R = 3: Jede infizierte Person steckt im Mittel 3 weitere an. Wie viele Neuinfektionen sind bei 10 Infizierten in der nächsten Generation zu erwarten?',
    30,
    'Personen',
    '10 · 3 = 30 Personen',
    '10 Infizierte stecken im Mittel jeweils 3 Personen an: 10 · 3 = 30.',
    'Ist die Reproduktionszahl größer als 1, wächst die Zahl der Infizierten. Ist sie kleiner als 1, nimmt sie ab.',
  ),
  h.calc(
    'r-wert-05',
    'Durch Maßnahmen sinkt die Reproduktionszahl in dieser Aufgabe auf R = 0,5. Wie viele Neuinfektionen sind bei 200 Infizierten in der nächsten Generation zu erwarten?',
    100,
    'Personen',
    '200 · 0,5 = 100 Personen',
    '200 Infizierte stecken im Mittel jeweils 0,5 Personen an: 200 · 0,5 = 100.',
    'Bei einer Reproduktionszahl unter 1 wird jede Generation kleiner. Die Krankheit klingt allmählich ab.',
  ),
  h.calc(
    'infiziertenanteil',
    'In einer Stadt mit 40 000 Einwohnerinnen und Einwohnern sind in dieser Aufgabe 1 200 Personen infiziert. Wie viel Prozent der Einwohner sind das?',
    3,
    '%',
    '1 200 : 40 000 · 100 = 3 %',
    '1 200 von 40 000 sind 3 von 100, also 3 %.',
    'Behörden geben die Zahl der Erkrankten oft als Anteil an der Bevölkerung an. So lassen sich Städte unterschiedlicher Größe vergleichen.',
  ),
  h.sort(
    'ausbreitungsfolge',
    'Ordne die Ausbreitung einer Krankheit nach einer Reise (frühester Schritt zuerst).',
    [
      'Eine Person infiziert sich im Ausland',
      'Sie reist zurück und steckt Kontaktpersonen an',
      'Die Krankheit breitet sich in der Region aus',
      'Das Gesundheitsamt erhält Meldungen und ordnet Maßnahmen an',
    ],
    'Der Erreger gelangt durch Reisende an einen neuen Ort und wird dort weitergegeben. Danach greifen die Behörden ein.',
    'Mit Reisen und Handel gelangen Erreger über große Entfernungen. Das war schon bei der Pest im Mittelalter so.',
  ),
  h.match(
    'begriffe',
    'Was bedeutet der Begriff? Ordne zu. Eine Erklärung passt zu keinem Begriff.',
    ['Epidemie', 'Pandemie', 'Quarantäne', 'Meldepflicht'],
    [
      'Gehäufte Erkrankungen in einem begrenzten Gebiet',
      'Ausbreitung über viele Länder und Kontinente',
      'Absonderung von möglicherweise Angesteckten',
      'Pflicht, bestimmte Krankheiten den Behörden mitzuteilen',
    ],
    'Dauerhafter Schutz vor der Krankheit nach einer Impfung',
    'Eine Pandemie ist größer als eine Epidemie. Quarantäne und Meldepflicht sind Maßnahmen, um Ausbrüche einzudämmen.',
    'Die Begriffe unterscheiden sich in der räumlichen Ausdehnung. Auch im Alltag begegnen uns diese Wörter oft in den Nachrichten.',
  ),
  h.mc(
    'who-aufgabe',
    'Welche Aufgabe hat die Weltgesundheitsorganisation WHO?',
    'Sie koordiniert den weltweiten Kampf gegen Krankheiten und gibt Empfehlungen',
    [
      'Sie baut weltweit Krankenhäuser und stellt dort das Personal ein',
      'Sie entscheidet allein über die Grenzschließungen aller Staaten',
      'Sie verkauft Impfstoffe und Medikamente an einzelne Privatpersonen',
    ],
    'Die WHO sammelt Daten, warnt vor Ausbrüchen und berät die Staaten. Entscheidungen über Maßnahmen treffen die Länder selbst.',
    'Die WHO ist eine Organisation der Vereinten Nationen mit Sitz in Genf. Sie wurde 1948 gegründet.',
  ),
  h.mc(
    'pest-handelswege',
    'Welche Rolle spielten Handelswege bei der Pest im 14. Jahrhundert?',
    'Auf Schiffen und Karawanen gelangten Erreger und Überträger in neue Städte',
    [
      'Wegen der Handelswege breitete sich die Pest nur auf Inseln aus',
      'Wegen der Handelswege mieden viele Menschen die großen Städte',
      'Durch den Handel wurde ein wirksamer Impfstoff verbreitet',
    ],
    'Die Pest wird durch Bakterien ausgelöst, die von Flöhen auf Menschen übertragen werden. Der Handel brachte Flöhe, Ratten und Menschen in neue Gebiete.',
    'Man nennt die Pest im Mittelalter auch Schwarzen Tod. Damals gab es weder Antibiotika noch Impfstoffe.',
  ),
  h.text(
    'pandemie-begriff',
    'Wie nennt man die weltweite Ausbreitung einer Infektionskrankheit?',
    ['Pandemie'],
    'Pandemie',
    'Das Wort setzt sich aus „pan“ für „ganz“ und „demos“ für „Volk“ zusammen.',
    'Bekannte Beispiele sind die Spanische Grippe nach 1918 und die Corona-Krise seit 2020. Beide verbreiteten sich durch Reisende schnell um die Welt.',
  ),
  h.cloze(
    'quarantaene-luecke',
    'Ergänze das fehlende Wort.',
    'Das Absondern von Personen, die sich möglicherweise angesteckt haben, aber noch nicht erkrankt sind, nennt man ___.',
    [['Quarantäne']],
    'Das Wort kommt vom italienischen „quaranta giorni“ für vierzig Tage.',
    'Die Absonderung verhindert, dass Angesteckte die Krankheit unbemerkt weitergeben. Die Dauer richtet sich nach der Inkubationszeit.',
  ),
  h.multi(
    'faktoren-tourismus',
    'Welche Faktoren fördern die schnelle Verbreitung einer Infektionskrankheit?',
    [
      'Schneller Flugverkehr zwischen den Kontinenten',
      'Massentourismus in dicht besuchten Orten',
      'Dicht besiedelte Städte mit vielen Kontakten',
    ],
    [
      'Strenge Gesundheitskontrollen bei der Einreise',
      'Hohe Impfquote in der Bevölkerung',
      'Gute Hygiene in allen Einrichtungen',
    ],
    'Mobilität und Gedränge erleichtern die Weitergabe von Erregern. Kontrollen, Impfungen und Hygiene erschweren sie.',
    'Je mehr Kontakte Menschen haben, desto mehr Gelegenheiten gibt es für Ansteckungen. Das gilt besonders in Zeiten großer Reisewellen.',
  ),
  h.classify(
    'foerdern-bremsen',
    'Fördert oder bremst das Verhalten die Ausbreitung einer Infektionskrankheit? Ordne zu.',
    ['Fördert die Ausbreitung', 'Bremst die Ausbreitung'],
    [
      ['Mit Krankheitszeichen zur Arbeit gehen', 0],
      ['Beim Husten Abstand halten und die Armbeuge nutzen', 1],
      ['Nach dem Toilettengang die Hände nicht waschen', 0],
      ['Reisewarnungen beachten', 1],
      ['Empfohlene Impfungen wahrnehmen', 1],
      ['Erkrankte ohne Schutz besuchen', 0],
    ],
    'Jeder Einzelne kann durch sein Verhalten zur Ausbreitung beitragen oder sie bremsen. Entscheidend sind die Wege, auf denen Erreger weitergegeben werden.',
    'Schon kleine Gewohnheiten wie Händewaschen und das Fernbleiben bei Krankheit senken die Zahl der Ansteckungen. Das schützt besonders gefährdete Personen.',
  ),
)

// ═══ 9 · Einblick in Berufsbilder mit Grundlagenschwerpunkt Biologie (rs) ═══

const i = bank('berufsbilder-biologie', 'Wikipedia: Beruf', 'https://de.wikipedia.org/wiki/Beruf')

const BERUFSBILDER = gen(
  i.match(
    'beruf-taetigkeit',
    'Welche Tätigkeit gehört zu welchem Beruf? Ordne zu. Eine Tätigkeit passt zu keinem Beruf.',
    ['Pflegefachfrau', 'Tierpfleger', 'Landwirtin', 'Förster'],
    [
      'Betreut und versorgt kranke Menschen',
      'Füttert und betreut Tiere im Zoo oder Tierheim',
      'Baut Pflanzen an und hält Nutztiere',
      'Pflegt und schützt den Wald',
    ],
    'Berechnet die Tragfähigkeit von Brücken',
    'Alle vier Berufe nutzen Wissen über Lebewesen. Der Bau von Brücken gehört dagegen zum Bauwesen.',
    'Biologisches Wissen wird in vielen Berufen gebraucht. Dazu zählen Berufe mit Menschen, Tieren, Pflanzen und der Natur.',
  ),
  i.classify(
    'berufsfeld',
    'Zu welchem Berufsfeld gehört der Beruf? Ordne zu.',
    ['Medizin und Pflege', 'Landwirtschaft und Tierhaltung', 'Labor und Umweltschutz'],
    [
      ['Pflegefachkraft', 0],
      ['Ärztin', 0],
      ['Landwirt', 1],
      ['Tierwirtin', 1],
      ['Biologisch-technische Assistentin', 2],
      ['Umweltschutztechnischer Assistent', 2],
    ],
    'Berufsfelder fassen Berufe mit ähnlichen Aufgaben zusammen. Das erleichtert die Suche nach einem passenden Beruf.',
    'Hinter jedem Berufsfeld stehen unterschiedliche Ausbildungswege. Manche Berufe lernt man im Betrieb, andere an einer Fachschule oder Hochschule.',
  ),
  i.multi(
    'anforderung-pflege',
    'Welche Anforderungen gelten in Pflegeberufen?',
    [
      'Einfühlungsvermögen im Umgang mit Kranken',
      'Bereitschaft zu Schichtdienst',
      'Sorgfalt bei der Hygiene',
    ],
    [
      'Verzicht auf Teamarbeit',
      'Arbeit nur am Schreibtisch',
      'Ablehnung von Hygieneregeln',
    ],
    'In der Pflege arbeitet man eng mit Menschen und im Team. Rund um die Uhr werden Kranke betreut, daher gibt es Schichtdienst.',
    'Körperliche Belastbarkeit und Verantwortungsbewusstsein kommen hinzu. Pflegekräfte werden dringend gebraucht.',
  ),
  i.mc(
    'beruf-passt',
    'Mia mag Tiere, Maschinen und das Arbeiten im Freien. Welcher Beruf passt am besten zu ihr?',
    'Landwirtin',
    ['Bürokauffrau', 'Friseurin', 'Buchhalterin'],
    'Landwirtinnen halten Tiere, bestellen Felder und bedienen Maschinen. Die Arbeit findet größtenteils im Freien statt.',
    'Bei der Berufswahl helfen Interessen und Stärken. Praktika zeigen, ob die Vorstellung zur Wirklichkeit passt.',
  ),
  i.cause(
    'interesse-feld',
    'Welches Berufsfeld passt zum Interesse? Ordne zu. Ein Feld bleibt übrig.',
    [
      ['Ich möchte kranken Menschen helfen', 'Pflege oder Medizin'],
      ['Ich arbeite gern genau mit Mikroskop und Proben', 'Labor'],
      ['Ich möchte Wälder und Gewässer schützen', 'Umweltschutz'],
      ['Ich mag den Umgang mit Nutztieren', 'Landwirtschaft und Tierhaltung'],
    ],
    ['Bank und Versicherung'],
    'Interessen sind ein guter Ausgangspunkt für die Berufswahl. Sie lassen sich meist mit einem oder mehreren Berufsfeldern verbinden.',
    'Ein Berufsfeld bietet oft viele verschiedene Berufe mit unterschiedlichen Ausbildungen. Das erweitert die Auswahl.',
  ),
  i.match(
    'wissen-beruf',
    'Welcher Beruf nutzt das biologische Wissen? Ordne zu. Ein Beruf passt zu keinem Wissen.',
    ['Hygiene und Krankheitserreger', 'Pflanzenwachstum und Boden', 'Zellen und Nachweisverfahren', 'Ökosysteme und Artenkenntnis'],
    ['Pflegefachkraft', 'Landwirtin', 'Laborassistent', 'Naturschutzfachkraft'],
    'Bauzeichner',
    'Biologische Kenntnisse bilden die Grundlage vieler Berufe. Je nach Beruf stehen andere Bereiche im Vordergrund.',
    'Wer sich für einen biologischen Beruf interessiert, sollte auch gut in Mathematik und Chemie sein. Diese Fächer ergänzen die Biologie.',
  ),
  i.multi(
    'informationsquellen',
    'Welche Quellen helfen bei der Berufswahl?',
    [
      'Berufsinformationszentrum der Agentur für Arbeit',
      'Praktikum in einem Betrieb',
      'Tag der offenen Tür bei einer Ausbildungsstätte',
    ],
    [
      'Gerüchte aus sozialen Netzwerken',
      'Werbung eines einzelnen Unternehmens allein',
      'Zufällige Vermutungen aus dem Freundeskreis',
    ],
    'Zuverlässige Informationen erhält man bei Beratungsstellen, im Betrieb und vor Ort. Gerüchte und einseitige Werbung reichen für eine Entscheidung nicht aus.',
    'Mehrere unabhängige Quellen geben ein vollständigeres Bild. So lassen sich Vorteile und Anforderungen eines Berufs besser abwägen.',
  ),
  i.cause(
    'weg-berufswahl',
    'Was bringt der Schritt bei der Berufswahl? Ordne zu. Ein Nutzen bleibt übrig.',
    [
      ['Eigene Interessen und Stärken sammeln', 'Man erkennt, welche Berufsfelder passen könnten'],
      ['Berufe und ihre Anforderungen recherchieren', 'Man erfährt, was im Berufsalltag verlangt wird'],
      ['Ein Praktikum absolvieren', 'Man prüft die eigene Vorstellung an der Wirklichkeit'],
    ],
    ['Man erhält dadurch automatisch einen Ausbildungsplatz'],
    'Jeder Schritt liefert andere Informationen für die Entscheidung. Zusammen ergeben sie ein verlässlicheres Bild als ein einzelner Eindruck.',
    'Die Berufswahl ist ein Prozess und keine einmalige Entscheidung. Es ist normal, Alternativen auszuprobieren.',
  ),
  i.mc(
    'praktikum-sinn',
    'Wozu dient ein Schülerpraktikum?',
    'Man lernt den Arbeitsalltag eines Berufs kennen',
    [
      'Man bekommt dadurch automatisch einen Ausbildungsplatz',
      'Man ersetzt damit den Schulbesuch dauerhaft',
      'Man erhält dadurch einen anerkannten Berufsabschluss',
    ],
    'Im Praktikum erlebt man, wie die Arbeit tatsächlich abläuft. So prüft man, ob ein Beruf zu den eigenen Vorstellungen passt.',
    'Ein Praktikum kann auch den Kontakt zu einem späteren Ausbildungsbetrieb herstellen. Ein Anspruch auf einen Ausbildungsplatz entsteht daraus aber nicht.',
  ),
  i.text(
    'biz',
    'Wie heißt die Einrichtung der Agentur für Arbeit, in der man sich zu Berufen informieren kann? Nenne die Abkürzung.',
    ['BIZ', 'Berufsinformationszentrum'],
    'BIZ',
    'Dort gibt es Informationsmaterial und Beratung. Die Nutzung ist für Jugendliche kostenlos.',
    'Auch Schulen arbeiten bei der Berufsorientierung mit der Agentur für Arbeit zusammen. Berufsberaterinnen und Berufsberater kommen teils in den Unterricht.',
  ),
  i.cloze(
    'labor-luecke',
    'Ergänze das fehlende Wort.',
    'Wer im ___ arbeitet, untersucht Proben unter dem Mikroskop und führt Nachweise durch.',
    [['Labor']],
    'Dazu braucht man Sorgfalt und genaue Dokumentation.',
    'Solche Berufe findet man in Kliniken, Forschungsinstituten oder in der Lebensmittelindustrie. Dort werden zum Beispiel Blutproben oder Lebensmittel untersucht.',
  ),
  i.classify(
    'anforderung-zuordnen',
    'Zu welchem Beruf passt die Anforderung besser? Ordne zu.',
    ['Pflege', 'Landwirtschaft'],
    [
      ['Körperkraft beim Heben und Lagern von Patienten', 0],
      ['Frühes Aufstehen für die Versorgung der Tiere', 1],
      ['Einfühlungsvermögen im Gespräch mit Kranken', 0],
      ['Umgang mit Maschinen auf dem Feld', 1],
    ],
    'Jeder Beruf stellt eigene Anforderungen. Sie zu kennen hilft, die eigene Eignung einzuschätzen.',
    'Einige Anforderungen, etwa Zuverlässigkeit und Teamfähigkeit, gelten in beiden Berufsfeldern. Andere unterscheiden sich stark.',
  ),
  i.text(
    'foerster',
    'Wie heißt der Beruf, der Wälder bewirtschaftet, pflegt und schützt?',
    ['Förster', 'Försterin', 'Förster/in', 'Forstwirt'],
    'Förster',
    'Dieser Beruf verbindet Naturschutz mit der Nutzung des Waldes. Dazu gehören Pflanzung, Pflege und Jagd.',
    'Wer diesen Beruf ausübt, arbeitet vor allem im Freien und bei jedem Wetter. Gefragt sind Kenntnisse über Bäume, Wild und Waldböden.',
  ),
  i.sort(
    'probe-labor',
    'Ordne den Weg einer Probe im Labor (frühester Schritt zuerst).',
    [
      'Die Probe wird entnommen und beschriftet',
      'Die Probe wird untersucht, zum Beispiel unter dem Mikroskop',
      'Das Ergebnis wird genau dokumentiert',
      'Das Ergebnis wird ausgewertet und weitergegeben',
    ],
    'Eine genaue Beschriftung verhindert Verwechslungen. Erst nach der Untersuchung und Dokumentation kann man auswerten.',
    'Im Labor ist Genauigkeit besonders wichtig. Schon kleine Fehler können Ergebnisse verfälschen.',
  ),
  i.multi(
    'taetigkeiten-umweltschutz',
    'Welche Tätigkeiten gehören zum Umweltschutz?',
    [
      'Gewässerproben nehmen und untersuchen',
      'Artenvorkommen zählen und dokumentieren',
      'Schutzgebiete pflegen',
    ],
    [
      'Medikamente an Patienten verabreichen',
      'Zahnfüllungen legen',
      'Operationen durchführen',
    ],
    'Umweltschutz beschäftigt sich mit Lebensräumen und Arten. Medikamente, Zahnbehandlungen und Operationen gehören zur Medizin.',
    'Die Daten aus solchen Untersuchungen dienen als Grundlage für Schutzmaßnahmen. Sie zeigen, wie sich ein Lebensraum entwickelt.',
  ),
  i.match(
    'arbeitsort',
    'Welche Aufgabe wird am Arbeitsort erledigt? Ordne zu. Eine Aufgabe passt zu keinem Ort.',
    ['Krankenhaus', 'Labor', 'Bauernhof', 'Naturschutzgebiet'],
    [
      'Patientinnen und Patienten versorgen',
      'Proben untersuchen',
      'Tiere halten und Felder bestellen',
      'Lebensräume beobachten und schützen',
    ],
    'Autos reparieren',
    'Jeder Ort steht für ein Berufsfeld mit eigenen Aufgaben. In allen vier wird mit biologischem Wissen gearbeitet.',
    'Viele Berufe arbeiten eng zusammen. Dazu braucht man Teamfähigkeit und Wissen über die Arbeit der anderen.',
  ),
)

// ═══ 10 · Nährstoffnachweise: Stärke, Glucose, Protein in Lebensmitteln (gym) ═══

const j = bank('naehrstoffnachweise-lebensmittel', 'Wikipedia: Nährstoff', 'https://de.wikipedia.org/wiki/N%C3%A4hrstoff')

const NAEHRSTOFFNACHWEISE = gen(
  j.classify(
    'reaktion-naehrstoff',
    'Welchen Nährstoff weist die Reaktion nach? Ordne zu.',
    ['Stärke', 'Glucose', 'Protein'],
    [
      ['Iod-Kaliumiodid-Lösung färbt sich blauschwarz', 0],
      ['Der Glucose-Teststreifen verfärbt sich', 1],
      ['Biuret-Reagenz färbt sich violett', 2],
    ],
    'Jeder Nachweis beruht auf einer eigenen chemischen Reaktion, die für den Stoff typisch ist. Man darf die Reagenzien daher nicht vertauschen.',
    'Nachweisreaktionen machen unsichtbare Stoffe durch eine Farbveränderung sichtbar. Sie werden zum Beispiel in der Lebensmittelkontrolle eingesetzt.',
  ),
  j.classify(
    'iod-test-lebensmittel',
    'Wie fällt der Iod-Test bei den Lebensmitteln aus? Ordne zu.',
    ['Iod-Test positiv', 'Iod-Test negativ'],
    [
      ['Kartoffelscheibe', 0],
      ['Mineralwasser', 1],
      ['Gekochte Nudeln', 0],
      ['Olivenöl', 1],
      ['Weißbrot', 0],
      ['Klarer Apfelsaft', 1],
    ],
    'Kartoffeln, Nudeln und Brot sind reich an Stärke. Wasser, Öl und klarer Saft enthalten keine nachweisbare Stärke.',
    'Stärke ist der wichtigste Speicherstoff der meisten Pflanzen. Deshalb kommt sie vor allem in Getreide, Kartoffeln und Hülsenfrüchten vor.',
  ),
  j.sort(
    'protokoll',
    'Ordne die Schritte beim Protokollieren eines Nachweises (frühester Schritt zuerst).',
    [
      'Fragestellung und Vermutung notieren',
      'Proben sowie Positiv- und Negativkontrolle vorbereiten',
      'Reagenz zugeben und die Farbe beobachten',
      'Beobachtungen und Auswertung festhalten',
    ],
    'Ein Protokoll folgt dem Ablauf des Versuchs. Die Auswertung ist erst möglich, wenn alle Beobachtungen vorliegen.',
    'Ein gutes Protokoll ist so genau, dass andere den Versuch wiederholen können. Dazu gehören Material, Durchführung, Beobachtung und Deutung.',
  ),
  j.cause(
    'reagenz-farbe',
    'Welche Beobachtung ergibt sich? Ordne zu. Eine Beobachtung bleibt übrig.',
    [
      ['Iod-Kaliumiodid-Lösung wird zu Stärkelösung gegeben', 'Blauschwarze Färbung'],
      ['Natronlauge und Kupfersulfat werden zu Eiklarlösung gegeben', 'Violette Färbung'],
      ['Iod-Kaliumiodid-Lösung wird zu Wasser gegeben', 'Gelbbraune Färbung bleibt'],
    ],
    ['Grüner Niederschlag mit Gasblasen'],
    'Die Farbe zeigt, ob der gesuchte Stoff vorhanden ist. Die Wasserprobe bleibt in der Farbe des Reagenzes.',
    'Das Wasser dient als Negativkontrolle und die Stärkelösung als Positivkontrolle. Beide zusammen machen das Ergebnis der Probe verlässlich.',
  ),
  j.multi(
    'fehlerquellen',
    'Welche Fehler können das Ergebnis eines Nachweises verfälschen?',
    [
      'Verunreinigte Reagenzgläser',
      'Zu wenig Probenmaterial',
      'Fehlende Kontrollansätze',
    ],
    [
      'Ein Datum im Protokoll',
      'Beschriftete Reagenzgläser',
      'Das Tragen einer Schutzbrille',
    ],
    'Rückstände im Glas, zu wenig Probe oder fehlende Kontrollen führen zu falschen Schlüssen. Datum, Beschriftung und Schutzbrille gehören dagegen zur guten Arbeitsweise.',
    'Bei Nachweisen zählt saubere Arbeit. Man spült die Gläser vor dem Versuch und verwendet für jede Probe ein eigenes Gefäß.',
  ),
  j.match(
    'nachweismittel',
    'Welches Mittel weist welchen Nährstoff nach? Ordne zu. Ein Mittel passt zu keinem Nährstoff.',
    ['Stärke', 'Glucose', 'Protein', 'Fett'],
    [
      'Iod-Kaliumiodid-Lösung',
      'Glucose-Teststreifen',
      'Biuret-Reagenz',
      'Fettfleckprobe auf Papier',
    ],
    'Kalkwasser',
    'Für jeden Nährstoff gibt es ein eigenes Nachweisverfahren. Kalkwasser dient dem Nachweis von Kohlenstoffdioxid.',
    'Nicht jeder Nachweis beruht auf einer Farbreaktion. Manche Stoffe verraten sich durch eine Veränderung des Untergrunds.',
  ),
  j.calc(
    'portion-kohlenhydrate',
    'Haferflocken enthalten in dieser Aufgabe 62 g Kohlenhydrate pro 100 g. Wie viel Gramm Kohlenhydrate sind in einer Portion von 250 g enthalten?',
    155,
    'g',
    '62 g · 2,5 = 155 g',
    '250 g sind das 2,5-Fache von 100 g. Daher: 62 g · 2,5 = 155 g.',
    'Nährwerttabellen geben die Anteile meist auf 100 g an. Damit kann man die Menge für jede Portion umrechnen.',
  ),
  j.calc(
    'eiweissanteil',
    'In 200 g Quark sind in dieser Aufgabe 28 g Eiweiß enthalten. Wie viel Prozent der Masse sind Eiweiß?',
    14,
    '%',
    '28 g : 200 g · 100 = 14 %',
    '28 von 200 sind 14 von 100, also 14 %.',
    'Lebensmittel bestehen aus Wasser, Nährstoffen, Mineralstoffen und Vitaminen. Der Anteil jedes Stoffes lässt sich in Prozent angeben.',
  ),
  j.mc(
    'positivkontrolle',
    'Wozu dient bei einem Nachweis die Positivkontrolle?',
    'Sie zeigt, dass das Reagenz bei vorhandenem Stoff die erwartete Färbung liefert',
    [
      'Sie beweist, dass die untersuchte Probe sicher keinen Nährstoff enthält',
      'Sie ersetzt die Auswertung der eigentlichen Probe vollständig',
      'Sie verkürzt die Dauer des Versuchs auf wenige Sekunden',
    ],
    'In der Positivkontrolle ist der gesuchte Stoff sicher vorhanden. Bleibt dort die Farbe aus, ist das Reagenz oder der Versuch fehlerhaft.',
    'Zusammen mit der Negativkontrolle macht die Positivkontrolle ein Ergebnis überprüfbar. Ohne beide ist eine Deutung unsicher.',
  ),
  j.text(
    'biuret-name',
    'Wie heißt das Reagenz aus Natronlauge und Kupfersulfat, mit dem Proteine violett nachgewiesen werden?',
    ['Biuret-Reagenz', 'Biuret', 'Biuretreagenz', 'Biuret-Lösung'],
    'Biuret-Reagenz',
    'Die Färbung entsteht durch die Bindung von Kupferionen an die Peptidbindungen der Eiweiße. Sie ist umso stärker, je mehr Eiweiß vorhanden ist.',
    'Das Verfahren ist nach einem Stoff benannt, der ebenfalls diese Reaktion zeigt. Es funktioniert bei Eiweißen und größeren Bruchstücken.',
  ),
  j.cloze(
    'iod-luecke',
    'Ergänze das fehlende Wort.',
    'Stärke weist man mit ___-Kaliumiodid-Lösung nach; sie färbt sich dann blauschwarz.',
    [['Iod', 'Jod']],
    'Das Iod lagert sich in die schraubenförmigen Stärkemoleküle ein.',
    'Dadurch ändert sich die Lichtabsorption, und es entsteht die dunkle Farbe. Ohne Stärke bleibt die Lösung gelbbraun.',
  ),
  j.mc(
    'ergebnis-deuten',
    'Eine Probe färbt Iod-Lösung blauschwarz, der Glucose-Teststreifen bleibt unverändert. Was enthält die Probe?',
    'Stärke, aber keine Glucose',
    [
      'Glucose, aber keine Stärke',
      'Weder Stärke noch Glucose',
      'Stärke und Glucose zugleich',
    ],
    'Der Iod-Test ist positiv, der Teststreifen negativ. Also liegt Stärke vor, aber keine nachweisbare Glucose.',
    'Man wertet jeden Nachweis einzeln aus. Eine Probe kann mehrere Nährstoffe gleichzeitig enthalten.',
  ),
  j.classify(
    'biuret-test-lebensmittel',
    'Wie fällt der Biuret-Test bei den Proben aus? Ordne zu.',
    ['Biuret-Test positiv', 'Biuret-Test negativ'],
    [
      ['Eiklarlösung', 0],
      ['Zuckerlösung', 1],
      ['Magerquark in Wasser', 0],
      ['Speiseöl', 1],
    ],
    'Eiklar und Quark enthalten viel Eiweiß. Zuckerlösung und Öl enthalten keine Eiweiße.',
    'Eiweiße sind aus Aminosäuren aufgebaute Moleküle. Sie kommen in tierischen Lebensmitteln wie Ei, Milch und Fleisch reichlich vor.',
  ),
  j.multi(
    'sicherheit',
    'Welche Sicherheitsregeln gelten beim Biuret-Test mit Natronlauge?',
    [
      'Eine Schutzbrille tragen',
      'Haut und Augen vor der Lauge schützen',
      'Spritzer sofort mit viel Wasser abspülen',
    ],
    [
      'Das Reagenz kurz probieren',
      'Die Lauge in einem Trinkglas aufbewahren',
      'Gefäße ohne Beschriftung stehen lassen',
    ],
    'Natronlauge ist ätzend und darf nicht auf Haut oder in die Augen gelangen. Gefährliche Stoffe werden nie probiert oder in Trinkgefäßen aufbewahrt.',
    'Sicherheitsregeln schützen vor Unfällen. Dazu gehören auch das Beschriften aller Gefäße und das Aufräumen nach dem Versuch.',
  ),
  j.sort(
    'teststreifen-ablauf',
    'Ordne die Anwendung eines Glucose-Teststreifens (frühester Schritt zuerst).',
    [
      'Den Teststreifen kurz in die Probe tauchen',
      'Überschüssige Flüssigkeit abschütteln',
      'Die Wartezeit laut Packungsbeilage abwarten',
      'Die Farbe mit der Farbskala vergleichen',
    ],
    'Die Farbe entwickelt sich erst nach einiger Zeit. Zu frühes Ablesen führt zu falschen Ergebnissen.',
    'Teststreifen enthalten ein Enzym und einen Farbstoff. Bei Glucose ändert der Farbstoff seine Farbe.',
  ),
  j.cause(
    'lebensmittel-nachweis',
    'Welches Ergebnis ist zu erwarten? Ordne zu. Ein Ergebnis bleibt übrig.',
    [
      ['Iod-Test mit Weißbrot', 'Blauschwarze Färbung'],
      ['Biuret-Test mit Eiklarlösung', 'Violette Färbung'],
      ['Glucose-Teststreifen mit Traubensaft', 'Der Streifen verfärbt sich'],
    ],
    ['Biuret-Test mit Kartoffelstärke: violette Färbung'],
    'Weißbrot ist stärkereich, Eiklar eiweißreich und Traubensaft zuckerhaltig. Die Nachweise zeigen genau diese Stoffe an.',
    'Mit den drei Nachweisen kann man Lebensmittel nach ihrem Hauptnährstoff einordnen. Viele enthalten allerdings mehrere Nährstoffe.',
  ),
)

// ═══ 11 · Nervensysteme im Vergleich (gym) ═══

const k = bank('nervensysteme-vergleich', 'Wikipedia: Nervensystem', 'https://de.wikipedia.org/wiki/Nervensystem')

const NERVENSYSTEME = gen(
  k.classify(
    'tiergruppe-nervensystem',
    'Welches Nervensystem besitzt das Tier? Ordne zu.',
    ['Netzförmiges Nervensystem', 'Strickleiternervensystem', 'Zentralnervensystem'],
    [
      ['Süßwasserpolyp', 0],
      ['Qualle', 0],
      ['Regenwurm', 1],
      ['Honigbiene', 1],
      ['Katze', 2],
      ['Forelle', 2],
    ],
    'Nesseltiere haben ein Nervennetz, Ringelwürmer und Insekten ein Strickleiternervensystem, Wirbeltiere ein Zentralnervensystem mit Gehirn und Rückenmark.',
    'Die drei Bauformen sind an den Körperbau der Tiergruppen angepasst. Sie unterscheiden sich vor allem darin, wie stark die Nervenzellen gebündelt sind.',
  ),
  k.img(
    'neuron-bau',
    'Beschrifte die Nervenzelle. Ziehe die Namen in die Felder am Bild.',
    NEURON_ASSET,
    ['dendriten', 'soma', 'axon', 'endknoepfchen'],
    ['Zellmembran'],
    'Dendriten nehmen Signale auf, der Zellkörper verarbeitet sie, das Axon leitet sie weiter, und die Endknöpfchen geben sie an die nächste Zelle ab.',
    'Eine Nervenzelle ist auf die schnelle Weiterleitung von Signalen spezialisiert. Ihre langen Fortsätze können bei Wirbeltieren sehr lang sein.',
  ),
  k.match(
    'nervensystem-merkmal',
    'Welches Merkmal gehört zum Nervensystem? Ordne zu. Ein Merkmal passt zu keinem Nervensystem.',
    ['Netzförmiges Nervensystem', 'Strickleiternervensystem', 'Zentralnervensystem', 'Oberschlundganglion'],
    [
      'Nervenzellen bilden ein Netz im ganzen Körper, ohne Gehirn',
      'Nervenknoten in jedem Segment, durch Querstränge verbunden',
      'Gehirn im Schädel und Rückenmark in der Wirbelsäule',
      'Verschmolzene Nervenknoten im Kopf, das Gehirn von Ringelwürmern und Insekten',
    ],
    'Nervenzellen fehlen im ganzen Körper vollständig',
    'Die Bauformen unterscheiden sich in Lage und Bündelung der Nervenzellen. Je stärker die Bündelung, desto komplexer sind die Leistungen.',
    'Bei den Tiergruppen entwickelte sich die Zahl der Nervenzellen und die Bündelung schrittweise. Beides hängt mit der Lebensweise zusammen.',
  ),
  k.sort(
    'komplexitaetsreihe',
    'Ordne die Tiere nach der Komplexität ihres Nervensystems (einfachstes zuerst).',
    [
      'Süßwasserpolyp mit netzförmigem Nervensystem',
      'Regenwurm mit Strickleiternervensystem',
      'Forelle mit Zentralnervensystem und einfachem Gehirn',
      'Mensch mit Zentralnervensystem und stark gefaltetem Großhirn',
    ],
    'Die Komplexität nimmt von verstreuten Nervenzellen über gebündelte Knoten bis zu einem großen Gehirn zu.',
    'Mit der Komplexität wachsen die Möglichkeiten, Reize zu verarbeiten und Verhalten zu steuern. Das Gehirn des Menschen enthält etwa 86 Milliarden Nervenzellen.',
  ),
  k.cause(
    'lebensweise',
    'Welcher Zusammenhang besteht zwischen Lebensweise und Nervensystem? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Der Süßwasserpolyp sitzt meist festgeheftet und reagiert auf Berührung', 'Ein Nervennetz genügt für Reaktionen in alle Richtungen'],
      ['Der Regenwurm bewegt sich Segment für Segment durch den Boden', 'Nervenknoten in jedem Segment steuern die Bewegung'],
      ['Die Katze jagt mit schnellen, koordinierten Bewegungen', 'Ein großes Gehirn verarbeitet viele Sinnesreize gleichzeitig'],
    ],
    ['Das Tier hat wegen seiner Größe kein Nervensystem'],
    'Das Nervensystem entspricht den Anforderungen der Lebensweise. Aktive Tiere mit vielen Sinnesorganen brauchen mehr Verarbeitungsleistung.',
    'Festsitzende oder langsame Tiere kommen mit einfachen Nervensystemen aus. Jäger und schnelle Flüchter besitzen größere Gehirne.',
  ),
  k.multi(
    'strickleiter-aussagen',
    'Welche Aussagen zum Strickleiternervensystem stimmen?',
    [
      'Es liegt auf der Bauchseite des Tieres',
      'Je Körpersegment gibt es ein Paar Nervenknoten',
      'Im Kopf liegen verschmolzene Nervenknoten als Gehirn',
    ],
    [
      'Es liegt auf der Rückenseite wie das Rückenmark',
      'Es besteht nur aus einem einzigen Nervenknoten',
      'Es kommt bei Säugetieren und Vögeln vor',
    ],
    'Die Nervenknoten sind durch Querverbindungen und Längsstränge wie bei einer Leiter verbunden. Regenwürmer und Insekten besitzen diese Bauform.',
    'Bei Wirbeltieren liegt das Zentralnervensystem dagegen auf der Rückenseite. Auch diese Lage unterscheidet beide Bauformen.',
  ),
  k.mc(
    'ohne-gehirn',
    'Welches dieser Tiere besitzt kein Gehirn?',
    'Süßwasserpolyp',
    ['Regenwurm', 'Honigbiene', 'Forelle'],
    'Beim Süßwasserpolypen liegen die Nervenzellen netzförmig verteilt in der Körperwand. Eine zentrale Steuerstelle fehlt.',
    'Dennoch reagiert das Tier auf Berührung und Beute. Die Signale breiten sich dafür in der Körperwand aus.',
  ),
  k.text(
    'bauchmark',
    'Wie heißt der Strang aus Nervenknoten auf der Bauchseite von Regenwurm und Insekten?',
    ['Bauchmark'],
    'Bauchmark',
    'Er verläuft vom Kopf bis zum Hinterende des Körpers. Seine Knoten steuern Muskeln und Organe der einzelnen Körperabschnitte.',
    'Im Kopf ist der Strang durch einen Schlundring mit dem Gehirn verbunden. Dadurch ist die Steuerung des gesamten Körpers möglich.',
  ),
  k.cloze(
    'zns-luecke',
    'Ergänze das fehlende Wort.',
    'Gehirn und Rückenmark der Wirbeltiere bilden zusammen das ___.',
    [['Zentralnervensystem', 'ZNS']],
    'Von dort ziehen Nerven zu allen Körperteilen.',
    'Gehirn und Rückenmark sind durch Schädel und Wirbelsäule geschützt. Die Nerven außerhalb davon heißen peripheres Nervensystem.',
  ),
  k.classify(
    'lage-nervenstrang',
    'Liegt der Hauptnervenstrang auf der Bauch- oder auf der Rückenseite? Ordne zu.',
    ['Bauchseite', 'Rückenseite'],
    [
      ['Bauchmark des Regenwurms', 0],
      ['Rückenmark der Katze', 1],
      ['Nervenstrang einer Honigbiene', 0],
      ['Rückenmark des Menschen', 1],
    ],
    'Wirbellose mit Strickleiternervensystem tragen den Strang bauchseitig. Bei Wirbeltieren verläuft er über dem Darm in der Wirbelsäule.',
    'Die unterschiedliche Lage weist auf einen unabhängigen Ursprung beider Bauformen hin. Sie gilt als wichtiges Unterscheidungsmerkmal in der Systematik.',
  ),
  k.match(
    'neuron-teile',
    'Welche Aufgabe hat der Teil der Nervenzelle? Ordne zu. Eine Aufgabe passt zu keinem Teil.',
    ['Dendriten', 'Zellkörper', 'Axon', 'Endknöpfchen'],
    [
      'Nehmen Signale anderer Zellen auf',
      'Enthält den Zellkern und steuert den Stoffwechsel',
      'Leitet Signale zur nächsten Zelle',
      'Geben Signale an die nächste Zelle weiter',
    ],
    'Speichert Fett als Vorrat',
    'Signale laufen in einer Richtung durch die Zelle. Sie werden an der Synapse zwischen den Zellen chemisch übertragen.',
    'Ein Nerv besteht aus gebündelten Fortsätzen vieler Nervenzellen. Nervenzellen selbst können sich bei Erwachsenen kaum noch teilen.',
  ),
  k.multi(
    'vergleich-aussagen',
    'Welche Aussagen zum Vergleich der Nervensysteme stimmen?',
    [
      'Das Zentralnervensystem ist stärker gebündelt',
      'Wirbeltiere verarbeiten viele Informationen gleichzeitig im Gehirn',
      'Ein netzförmiges Nervensystem hat kein zentrales Steuerorgan',
    ],
    [
      'Nesseltiere besitzen ein Rückenmark',
      'Das Strickleiternervensystem ist komplexer als das Zentralnervensystem',
      'Regenwürmer besitzen ein großes Großhirn',
    ],
    'Die Bündelung der Nervenzellen nimmt vom Nervennetz zum Zentralnervensystem zu. Nesseltiere haben weder Rückenmark noch Großhirn.',
    'Je mehr Nervenzellen gebündelt sind, desto besser lassen sich Reize verknüpfen. Das ermöglicht Lernen und Verhalten.',
  ),
  k.mc(
    'lebensweise-gehirn',
    'Welcher Zusammenhang zwischen Lebensweise und Nervensystem stimmt?',
    'Aktive Tiere mit vielen Sinnesorganen haben meist ein komplexeres Gehirn',
    [
      'Festsitzende Tiere brauchen besonders viele Nervenzellen im Kopf',
      'Die Größe des Nervensystems hängt nur vom Alter des Tieres ab',
      'Tiere mit hartem Panzer besitzen grundsätzlich kein Nervensystem',
    ],
    'Wer viele Reize aufnimmt und schnell reagieren muss, braucht mehr Verarbeitungsleistung. Das zeigt sich in Größe und Bau des Gehirns.',
    'Die Anpassung des Nervensystems an die Lebensweise ist ein Ergebnis der Evolution. Tiere mit wenig Verhalten sparen den teuren Aufbau komplexer Nervensysteme.',
  ),
  k.text(
    'ganglion',
    'Wie nennt man einen Nervenknoten, in dem viele Nervenzellkörper liegen?',
    ['Ganglion', 'Ganglien', 'Nervenganglion'],
    'Ganglion',
    'Beim Strickleiternervensystem liegen solche Knoten paarweise in jedem Körpersegment. Die vorderen sind zum Gehirn des Tieres verschmolzen.',
    'Auch Wirbeltiere besitzen solche Knoten, etwa nahe dem Rückenmark. Sie verarbeiten Signale aus dem Körper.',
  ),
  k.sort(
    'reizleitung',
    'Ordne den Weg eines Reizes bis zur Reaktion (frühester Schritt zuerst).',
    [
      'Eine Sinneszelle nimmt den Reiz auf',
      'Nervenzellen leiten das Signal zum Nervensystem',
      'Das Gehirn oder der Nervenknoten verarbeitet das Signal',
      'Nervenzellen leiten den Befehl zum Muskel, und der Muskel reagiert',
    ],
    'Der Reiz wird aufgenommen, weitergeleitet und verarbeitet. Erst danach kommt die Antwort.',
    'Dieses Grundprinzip gilt für fast alle Tiere. Es unterscheidet sich nur darin, wie komplex die Verarbeitung ist.',
  ),
  k.img(
    'neuron-bau-b',
    'Eine weitere Beschriftung der Nervenzelle: Ziehe die Namen in die Felder am Bild.',
    NEURON_ASSET,
    ['dendriten', 'kern', 'myelin', 'endknoepfchen'],
    ['Zellwand'],
    'Der Zellkern liegt im Zellkörper. Bei vielen Nervenzellen schützt eine Hülle aus Hüllzellen das Axon und beschleunigt die Signalleitung.',
    'Die Hülle um das Axon wirkt wie eine Isolierung bei einem Kabel. Dadurch können Signale schneller laufen.',
  ),
)

// ═══ 12 · Darstellungen biologischer Themen in den Medien beurteilen (hs) ═══

const l = bank('medien-beurteilen', 'Wikipedia: Medienkompetenz', 'https://de.wikipedia.org/wiki/Medienkompetenz')

const MEDIEN_BEURTEILEN = gen(
  l.classify(
    'fakt-meinung-werbung',
    'Ist die Aussage ein Fakt, eine Meinung oder eine Werbeaussage? Ordne zu.',
    ['Fakt', 'Meinung', 'Werbeaussage'],
    [
      ['Die Haut ist das größte Organ des Menschen', 0],
      ['Katzen sind die besseren Haustiere', 1],
      ['Mit unserem Vitamin-Drink bist du nie mehr krank', 2],
      ['Das Herz eines Menschen schlägt in Ruhe etwa 60- bis 80-mal pro Minute', 0],
      ['Hunde sind viel netter als Katzen', 1],
      ['Unser Pulver macht dich in drei Tagen topfit', 2],
    ],
    'Ein Fakt lässt sich überprüfen, eine Meinung ist eine persönliche Einschätzung. Werbung will etwas verkaufen und übertreibt häufig.',
    'In Medien sind Fakten, Meinungen und Werbung oft vermischt. Wer sie unterscheiden kann, urteilt besser.',
  ),
  l.multi(
    'quelle-pruefen',
    'Woran erkennt man eine verlässliche Quelle?',
    [
      'Autor oder Institution ist genannt',
      'Das Datum der Veröffentlichung ist erkennbar',
      'Belege und Quellen sind angegeben',
    ],
    [
      'Der Text enthält viele Ausrufezeichen',
      'Der Beitrag wurde sehr oft geteilt',
      'Die Überschrift ist besonders groß',
    ],
    'Wer eine Information verfasst hat, wann sie erschien und worauf sie sich stützt, lässt sich prüfen. Ausrufezeichen, Teilen und große Schrift sagen nichts über die Richtigkeit.',
    'Auch die Absicht des Autors ist wichtig. Ein Hersteller will etwas verkaufen, eine Forschungseinrichtung will informieren.',
  ),
  l.cause(
    'korrelation',
    'Was steckt hinter der Beobachtung? Ordne zu. Eine Erklärung bleibt übrig.',
    [
      ['Im Sommer wird mehr Eis gegessen, und mehr Menschen gehen baden', 'Beides hängt mit warmem Wetter zusammen'],
      ['Kinder mit größeren Schuhen können besser lesen', 'Beides hängt vom Alter der Kinder ab'],
      ['In Orten mit mehr Störchen kommen mehr Kinder zur Welt', 'Beides ist in ländlichen Gegenden häufiger'],
    ],
    ['Eis essen führt dazu, dass Menschen besser schwimmen'],
    'Wenn zwei Dinge gemeinsam auftreten, muss das eine das andere nicht verursachen. Oft steckt eine dritte Größe dahinter.',
    'Beobachtungen allein zeigen nur, was gleichzeitig geschieht. Für Aussagen über Ursache und Wirkung braucht man Versuche oder genauere Untersuchungen.',
  ),
  l.calc(
    'achse-unterschied',
    'Ein Diagramm vergleicht zwei Produkte: Produkt A erreicht 98 %, Produkt B erreicht 100 %. Um wie viele Prozentpunkte unterscheiden sie sich?',
    2,
    'Prozentpunkte',
    '100 − 98 = 2 Prozentpunkte',
    'Der Unterschied beträgt nur 2 Prozentpunkte.',
    'In Berichten kann ein kleiner Unterschied durch die Darstellung groß wirken. Deshalb sollte man immer die Zahlen betrachten.',
  ),
  l.calc(
    'achse-optik',
    'Die senkrechte Achse eines Diagramms beginnt bei 96 %. Produkt A erreicht 98 %, Produkt B erreicht 100 %. Wie viel Mal so hoch wie der Balken von A wirkt der Balken von B?',
    2,
    'Mal',
    '(100 − 96) : (98 − 96) = 4 : 2 = 2',
    'Ab der Achse bei 96 % ist der Balken von B 4 Einheiten hoch, der von A nur 2. Er wirkt doppelt so hoch.',
    'Eine Achse, die nicht bei null beginnt, übertreibt Unterschiede. Das ist ein häufiger Trick in Diagrammen.',
  ),
  l.mc(
    'verallgemeinerung',
    'Ein Bericht schreibt: „Zwei Jugendliche in einer Klasse schlafen schlecht, also schlafen alle Jugendlichen schlecht.“ Welcher Fehler steckt darin?',
    'Verallgemeinerung aus zu wenigen Fällen',
    [
      'Verwechslung von Ursache und Wirkung',
      'Eine falsche Einheit im Diagramm',
      'Eine fehlende Überschrift im Text',
    ],
    'Von zwei Beispielen lässt sich nicht auf alle Jugendlichen schließen. Dafür braucht man eine große und zufällig gewählte Gruppe.',
    'Eine Stichprobe ist ein kleiner Ausschnitt aus einer größeren Gruppe. Je nach Auswahl kann sie die Gruppe gut oder schlecht abbilden.',
  ),
  l.match(
    'fehlertypen',
    'Welcher Fehler passt zum Beispiel? Ordne zu. Ein Beispiel passt zu keinem Fehler.',
    ['Verallgemeinerung', 'Ursache und Wirkung vertauscht', 'Diagrammtrick', 'Fehlende Belege'],
    [
      'Ein Hund beißt, also sind alle Hunde gefährlich',
      'Wer Kaffee trinkt, ist öfter müde, also macht Kaffee müde',
      'Die Achse beginnt erst bei 90, kleine Unterschiede wirken riesig',
      'Eine Behauptung wird ohne Studie oder Quelle aufgestellt',
    ],
    'Ein Versuch mit Kontrollgruppe und Auswertung',
    'Solche Fehler kommen in Berichten häufig vor. Wer sie kennt, kann Behauptungen kritisch prüfen.',
    'Solche Fehler kommen in Berichten häufig vor. Wer sie kennt, kann Behauptungen kritisch prüfen und Beispiele einordnen.',
  ),
  l.multi(
    'mythen',
    'Welche Aussagen aus Medien sind mit biologischem Wissen als falsch zu erkennen?',
    [
      'Menschen nutzen nur zehn Prozent ihres Gehirns',
      'Antibiotika helfen gegen Grippeviren',
      'Haare wachsen schneller, wenn man sie schneidet',
    ],
    [
      'Blut transportiert nicht nur Sauerstoff, sondern auch Nährstoffe',
      'Pflanzen nehmen Kohlenstoffdioxid auf',
      'Im Magen wirkt Salzsäure bei der Verdauung',
    ],
    'Das Gehirn ist praktisch ganz im Einsatz, Antibiotika wirken nur gegen Bakterien, und das Haarwachstum hängt von den Haarwurzeln ab. Die anderen drei Aussagen stimmen.',
    'Viele verbreitete Behauptungen halten einer Prüfung nicht stand. Mit Fachwissen lassen sie sich schnell entlarven.',
  ),
  l.classify(
    'seriositaet',
    'Wirkt die Quelle seriös oder unseriös? Ordne zu.',
    ['Seriös', 'Unseriös'],
    [
      ['Beitrag eines Forschungsinstituts mit Literaturangaben', 0],
      ['Anonymer Blog ohne Quellenangaben', 1],
      ['Artikel mit Datum, Autorin und Belegen', 0],
      ['Anzeige, die ein Wundermittel verspricht', 1],
    ],
    'Seriöse Quellen nennen Verfasser, Datum und Belege. Unseriöse Quellen verschweigen sie oder wollen vor allem verkaufen.',
    'Keine Quelle ist automatisch richtig oder falsch. Man prüft mehrere Quellen und vergleicht ihre Aussagen.',
  ),
  l.text(
    'fakt-begriff',
    'Wie nennt man eine Aussage, die sich durch Messungen oder Beobachtungen überprüfen lässt?',
    ['Fakt', 'Tatsache'],
    'Fakt',
    'Eine solche Aussage kann man belegen oder widerlegen. Eine Meinung dagegen beruht auf persönlicher Einschätzung.',
    'Aus Fakten lassen sich Schlüsse ziehen, die andere nachvollziehen können. Das unterscheidet wissenschaftliches Arbeiten von bloßem Glauben.',
  ),
  l.sort(
    'pruefablauf',
    'Ordne die Schritte beim Prüfen einer Behauptung in einem Beitrag (frühester Schritt zuerst).',
    [
      'Die Behauptung im Beitrag finden',
      'Autor, Datum und Quelle prüfen',
      'Die Belege mit Fachwissen und weiteren Quellen vergleichen',
      'Eine eigene begründete Einschätzung treffen',
    ],
    'Zuerst muss klar sein, was behauptet wird. Danach werden Quelle und Belege geprüft, bevor man sich ein Urteil bildet.',
    'Diese Schritte lassen sich auf jede Meldung anwenden, zum Beispiel auf Videos oder Beiträge in sozialen Netzwerken. Mit etwas Übung gelingt die Prüfung auch bei kurzen Meldungen schnell.',
  ),
  l.mc(
    'wundermittel',
    'Eine Anzeige verspricht: „Dieses Pulver heilt alle Krankheiten.“ Was ist daran kritisch zu sehen?',
    'Die Aussage ist übertrieben und nicht belegt',
    [
      'Die Anzeige enthält zu viele Fachwörter',
      'Das Pulver muss wirksam sein, weil es teuer ist',
      'Die Anzeige ist zu kurz geschrieben worden',
    ],
    'Kein einzelnes Mittel hilft gegen alle Krankheiten. Ohne Studien und Belege ist ein solches Versprechen nicht glaubwürdig.',
    'Werbung soll Produkte verkaufen. Seriöse Hersteller nennen Wirkung und Grenzen ihres Produkts.',
  ),
  l.cloze(
    'quelle-luecke',
    'Ergänze das fehlende Wort.',
    'Bei der Prüfung einer Quelle achtet man auf Autor, Datum und ___.',
    [['Belege', 'Quellenangaben', 'Quellen']],
    'Ohne Belege bleibt eine Aussage eine bloße Behauptung.',
    'Ohne Nachweis bleibt eine Aussage eine bloße Behauptung. Studien, Messwerte oder Verweise auf Fachtexte ermöglichen anderen die Nachprüfung.',
  ),
  l.calc(
    'umfrage-prozent',
    'Bei einer Umfrage unter 20 Personen essen 15 täglich Obst. Wie viel Prozent der Befragten sind das?',
    75,
    '%',
    '15 : 20 · 100 = 75 %',
    '15 von 20 sind 75 von 100, also 75 %.',
    'Eine Umfrage mit nur 20 Personen sagt wenig über alle Menschen aus. Für allgemeine Aussagen braucht man viel größere Gruppen.',
  ),
  l.classify(
    'diagramm-pruefen',
    'Ist die Darstellung im Diagramm irreführend oder in Ordnung? Ordne zu.',
    ['Irreführend', 'In Ordnung'],
    [
      ['Die senkrechte Achse beginnt nicht bei null', 0],
      ['Beide Achsen sind mit Größe und Einheit beschriftet', 1],
      ['Nur ein günstiger Ausschnitt der Messreihe wird gezeigt', 0],
      ['Die Skalenstriche haben gleiche Abstände', 1],
    ],
    'Ein Diagramm soll die Daten fair zeigen. Abgeschnittene Achsen oder ausgewählte Ausschnitte verfälschen den Eindruck.',
    'Ein Diagramm soll die Daten fair zeigen. Man sollte außerdem prüfen, woher die Daten stammen.',
  ),
  l.cause(
    'schlagzeile-pruefen',
    'Welche Frage sollte man stellen? Ordne zu. Eine Frage bleibt übrig.',
    [
      ['Schlagzeile: Neues Wundermittel stoppt das Altern', 'Wie groß war die Untersuchung, und wer hat sie bezahlt?'],
      ['Ein Beitrag nennt kein Datum', 'Ist die Information noch aktuell?'],
      ['Eine Behauptung steht ohne Quelle da', 'Wo ist der Beleg dafür?'],
    ],
    ['Wie viele Likes hat der Beitrag?'],
    'Kritische Fragen helfen, die Glaubwürdigkeit einzuschätzen. Beliebtheit allein sagt nichts über die Richtigkeit aus.',
    'Wer Fragen zu Quelle, Alter und Belegen stellt, lässt sich weniger leicht täuschen. Diese Gewohnheit lässt sich gut trainieren.',
  ),
)

// ═══ Export ══════════════════════════════════════════════════════════════════

export const BIOLOGIE_ERG_MENSCH_TOPICS: readonly BiologieErgTopic[] = [
  { id: 'bio-erg-einblick-biologie-nutzen', title: 'Einblick in den Gegenstand der Biologie: Nutzen für Gesundheit und Umweltschutz', level: 'hs', generate: EINBLICK },
  { id: 'bio-erg-enzyme-os', title: 'Enzyme: Begriff, Wirkungsweise; Experiment Stärke und Traubenzucker', level: 'hs', generate: ENZYME_OS },
  { id: 'bio-erg-atmungsnachweis', title: 'Nachweis von Kohlenstoffdioxid und Wasser bei der Atmung', level: 'hs', generate: ATMUNGSNACHWEIS },
  { id: 'bio-erg-blutgruppen-blutspende', title: 'Blutgruppen, Blutübertragung, Blutspende', level: 'hs', generate: BLUTGRUPPEN },
  { id: 'bio-erg-luftschadstoffe-schutz', title: 'Schutzmaßnahmen vor Luftschadstoffen', level: 'hs', generate: LUFTSCHADSTOFFE },
  { id: 'bio-erg-infektionsvorbeugung-koerperabwehr', title: 'Vorbeugung vor Infektionskrankheiten und Stärkung der Körperabwehr', level: 'hs', generate: INFEKTIONSVORBEUGUNG },
  { id: 'bio-erg-hautpflege', title: 'Möglichkeiten der Hautpflege: Lebensweise und Hautbeschaffenheit', level: 'hs', generate: HAUTPFLEGE },
  { id: 'bio-erg-krankheiten-ausbreitung-tourismus', title: 'Menschliches Verhalten und Ausbreitung von Krankheiten', level: 'rs', generate: KRANKHEITEN_AUSBREITUNG },
  { id: 'bio-erg-berufsbilder-biologie', title: 'Einblick in Berufsbilder mit Schwerpunkt Biologie', level: 'rs', generate: BERUFSBILDER },
  { id: 'bio-erg-naehrstoffnachweise-lebensmittel', title: 'Nährstoffnachweise: Stärke, Glucose, Protein in Lebensmitteln', level: 'gym', generate: NAEHRSTOFFNACHWEISE },
  { id: 'bio-erg-nervensysteme-vergleich', title: 'Nervensysteme im Vergleich', level: 'gym', generate: NERVENSYSTEME },
  { id: 'bio-erg-medien-beurteilen', title: 'Darstellungen biologischer Themen in den Medien beurteilen', level: 'hs', generate: MEDIEN_BEURTEILEN },
]
