/**
 * Biologie K8 (Gymnasium Sachsen) — Ergänzung B: neue, handgeschriebene Aufgaben für
 * Lernbereich 2 (Sexualität des Menschen) und die Wahlbereiche (Stress, Sinne, Erste Hilfe).
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene/gesperrte Parents bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Bilder: nur die vorhandenen Commons-Tafeln `female-reproductive-frontal.png` (Jmarchn, CC BY-SA 3.0) und
 * `male-reproductive-frontal.png` (T. Kebert, CC BY-SA 4.0), unbeschriftet; Quellen in `public/anatomy/ATTRIBUTION.md`.
 * Inhalte zur Sexualität: sachlich, wertneutral, altersgerecht, keine expliziten Darstellungen.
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
import { curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

/** Werkzeugkasten je Thema: `code` = kurzer Themenname für die Identitäten. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k8:ergB:${code}:${k}`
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
    /**
     * Bildbeschriftung. `slotIds` wählt Felder des Assets; `labels` (optional) ersetzt deren Beschriftung
     * (z. B. Vorgänge statt Organnamen an derselben Stelle).
     */
    img:
      (
        k: string,
        q: string,
        asset: AnatomyAsset,
        slotIds: string[],
        distractors: string[],
        e: string,
        w: string,
        labels?: string[],
      ): Gen =>
      (rng) => {
        const slots = slotIds.map((sid) => asset.slots.find((s) => s.id === sid)!)
        const names = labels ?? slots.map((s) => s.label)
        return imageLabelSlotsTask({
          question: q,
          imageSrc: asset.imageSrc,
          imageAlt: asset.imageAlt,
          attribution: asset.attribution,
          drawLeaders: asset.drawLeaders,
          items: [...names.map((label) => ({ label })), ...distractors.map((label) => ({ label }))],
          slots: slots.map(({ id: sid, x, y, targetX, targetY }) => ({ id: sid, x, y, targetX, targetY })),
          correctSlots: slots.map((_, i) => i),
          solution: names.map((n, i) => `${i + 1}: ${n}`).join('; '),
          explanation: e,
          fachwissen: fw(w),
          instruction: 'Ziehe die Bezeichnungen in die Felder. Die Linien zeigen auf die Stellen im Bild.',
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

// ═══ Bildsätze (vorhandene Commons-Tafeln, Koordinaten in Prozent des Bildes) ══════════════════

const sl = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): AnatomySlotDef => ({
  id,
  label,
  x,
  y,
  targetX,
  targetY,
  functionDe: '',
  wissen: '',
  concept: `bio:k8:ergB:bild:${id}`,
})

const FEMALE_ASSET: AnatomyAsset = {
  id: 'female-reproductive-frontal',
  imageSrc: '/anatomy/female-reproductive-frontal.png',
  imageAlt: 'Weibliche Geschlechtsorgane im frontalen Querschnitt (unbeschriftet)',
  attribution:
    'Jmarchn: „Scheme female reproductive non-labels-2“ (frontaler Querschnitt, unbeschriftet). Wikimedia Commons, CC BY-SA 3.0 — ' +
    'https://creativecommons.org/licenses/by-sa/3.0/ · https://commons.wikimedia.org/wiki/File:Scheme_female_reproductive_non-labels-2.svg ' +
    '(ShareAlike: Bearbeitungen unter gleicher/kompatibler Lizenz; Datei unverändert, Drop-Felder nur UI-Overlay)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Weibliche Geschlechtsorgane',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Weibliche_Geschlechtsorgane',
  distractors: ['Hoden', 'Samenleiter'],
  slots: [
    sl('eitrichter', 'Eileitertrichter', 8, 14, 30.9, 38.6),
    sl('eierstock', 'Eierstock', 8, 56, 35.4, 40.1),
    sl('eileiter', 'Eileiter', 40, 8, 39.2, 34.4),
    sl('gebaermutter', 'Gebärmutter', 62, 8, 46.3, 46.7),
    sl('scheide', 'Scheide', 66, 92, 47.9, 73.7),
  ],
}

const MALE_ASSET: AnatomyAsset = {
  id: 'male-reproductive-frontal',
  imageSrc: '/anatomy/male-reproductive-frontal.png',
  imageAlt: 'Männliche Geschlechtsorgane von vorn (unbeschriftet)',
  attribution:
    'T. Kebert: „Male reproductive frontal without labels“. Wikimedia Commons, CC BY-SA 4.0 — ' +
    'https://creativecommons.org/licenses/by-sa/4.0/ · https://commons.wikimedia.org/wiki/File:Male_reproductive_frontal_without_labels.svg ' +
    '(ShareAlike: Bearbeitungen unter gleicher/kompatibler Lizenz; Datei unverändert, Drop-Felder nur UI-Overlay)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Männliche Geschlechtsorgane',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/M%C3%A4nnliche_Geschlechtsorgane',
  distractors: ['Eierstock', 'Eileiter'],
  slots: [
    sl('harnblase', 'Harnblase', 90, 10, 50, 25.2),
    sl('blaeschendruese', 'Bläschendrüse', 8, 26, 35.6, 36.6),
    sl('prostata', 'Vorsteherdrüse', 92, 40, 44.4, 44.1),
    sl('samenleiter', 'Samenleiter', 8, 47, 34.7, 58.8),
    sl('schwellkoerper', 'Schwellkörper', 92, 54, 45.6, 60.5),
    sl('harnroehre', 'Harnröhre', 92, 68, 50, 65.5),
    sl('nebenhoden', 'Nebenhoden', 8, 66, 35.6, 70.2),
    sl('hoden', 'Hoden', 8, 84, 36.7, 78.2),
    sl('eichel', 'Eichel', 92, 90, 44.4, 86.5),
  ],
}

// ═══ Sexualität des Menschen – Überblick (Neu) ════════════════════════════════════════════════
const sx = bank('ueberblick', 'Wikipedia: Sexualität des Menschen', 'https://de.wikipedia.org/wiki/Sexualit%C3%A4t_des_Menschen')

const SEXUALITAET = gen(
  sx.img(
    'bild-weiblich',
    'Beschrifte die weiblichen Geschlechtsorgane. Zwei Begriffe gehören nicht zu dieser Abbildung.',
    FEMALE_ASSET,
    ['eierstock', 'eileiter', 'gebaermutter', 'scheide'],
    ['Hoden', 'Samenleiter'],
    'Die inneren weiblichen Geschlechtsorgane liegen geschützt im Becken. Von den Eierstöcken führt je ein Eileiter zur Gebärmutter, die nach unten in die Scheide übergeht.',
    'Die weiblichen Geschlechtsorgane liegen größtenteils im kleinen Becken. Dort sind sie von Knochen und Muskeln umgeben und gut geschützt.',
  ),
  sx.img(
    'bild-maennlich',
    'Beschrifte die männlichen Geschlechtsorgane. Zwei Begriffe gehören nicht zu dieser Abbildung.',
    MALE_ASSET,
    ['hoden', 'samenleiter', 'prostata', 'harnroehre', 'schwellkoerper'],
    ['Eierstock', 'Eileiter'],
    'Die Hoden hängen im Hodensack. Von dort führt der Samenleiter nach oben, an der Vorsteherdrüse vorbei, und mündet in die Harnröhre, die durch den Schwellkörper des Penis verläuft.',
    'Beim Mann liegen wichtige Geschlechtsorgane außerhalb der Bauchhöhle. Ein Organ dient hier zwei verschiedenen Aufgaben.',
  ),
  sx.classify(
    'merkmale',
    'Ordne die Merkmale zu: Welche gehören zu den primären, welche zu den sekundären Geschlechtsmerkmalen?',
    ['Primäres Geschlechtsmerkmal', 'Sekundäres Geschlechtsmerkmal'],
    [
      ['Eierstöcke', 0],
      ['Hoden', 0],
      ['Stimmbruch', 1],
      ['Bartwuchs', 1],
      ['Brustentwicklung', 1],
      ['Gebärmutter', 0],
    ],
    'Primäre Geschlechtsmerkmale sind von Geburt an vorhanden: die Geschlechtsorgane selbst. Sekundäre Merkmale bilden sich erst in der Pubertät aus.',
    'Man unterscheidet Merkmale, die schon bei der Geburt festliegen, von solchen, die erst unter dem Einfluss von Hormonen entstehen. Die zweite Gruppe lässt Jugendliche äußerlich erwachsener aussehen.',
  ),
  sx.match(
    'keimzellen',
    'Ordne zu: Was passt zu welcher Zelle? Eine Beschreibung bleibt übrig.',
    ['Eizelle', 'Spermium', 'Zygote'],
    [
      'Größte Zelle des Körpers, kann sich nicht selbst fortbewegen',
      'Winzige Zelle mit langem Schwanzfaden, aktiv beweglich',
      'Erste Zelle eines neuen Menschen mit dem Erbgut beider Eltern',
    ],
    'Zelle der Haut, die sich nur durch Teilung vermehrt',
    'Beide Keimzellen tragen jeweils nur den halben Chromosomensatz. Erst nach ihrer Vereinigung entsteht wieder ein vollständiger Satz.',
    'Die beiden Zellen unterscheiden sich stark in Aufbau und Verhalten. Ihre Form passt zu ihrer Aufgabe: die eine sucht, die andere wird erwartet.',
  ),
  sx.mc(
    'testosteron',
    'Welches Sexualhormon wird vor allem in den Hoden gebildet und bewirkt in der Pubertät unter anderem Bartwuchs und Stimmbruch?',
    'Testosteron',
    ['Östrogen', 'Insulin', 'Adrenalin'],
    'Testosteron ist das wichtigste männliche Sexualhormon. Es steuert die Ausbildung der sekundären Geschlechtsmerkmale beim Jungen.',
    'Hormone sind Botenstoffe, die mit dem Blut zu ihren Zielorganen gelangen. Schon winzige Mengen genügen, um den Körper stark zu verändern.',
  ),
  sx.cause(
    'hormonwirkung',
    'Welche Wirkung hat das Hormon in der Pubertät? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Testosteron aus den Hoden', 'Tiefere Stimme und Bartwuchs'],
      ['Östrogene aus den Eierstöcken', 'Brustentwicklung und Aufbau der Gebärmutterschleimhaut'],
      ['Wachstumshormon der Hirnanhangsdrüse', 'Gesteigertes Längenwachstum der Knochen'],
    ],
    ['Senkung des Blutzuckerspiegels'],
    'Jedes Hormon wirkt nur auf bestimmte Zielzellen. Die Sexualhormone bewirken unterschiedliche Veränderungen bei Jungen und Mädchen.',
    'Die Pubertät wird vom Gehirn angestoßen, das die Bildung der Sexualhormone in Gang setzt. Mädchen kommen im Durchschnitt etwas früher in die Pubertät als Jungen.',
  ),
  sx.multi(
    'partnerschaft',
    'Was gehört zu einer respektvollen Partnerschaft? Wähle alle zutreffenden Aussagen.',
    [
      'Beide stimmen freiwillig zu, was sie tun',
      'Jeder darf Nein sagen, und das wird akzeptiert',
      'Man spricht offen über Wünsche und Grenzen',
    ],
    ['Wer älter oder erfahrener ist, entscheidet für beide', 'Schweigen gilt automatisch als Zustimmung zu allem'],
    'Zu einer guten Beziehung gehören Vertrauen, Achtung und die Freiheit, eigene Grenzen zu setzen. Druck oder Drohungen haben darin keinen Platz.',
    'Gefühle und Grenzen sind bei jedem Menschen verschieden. Wer darüber spricht, vermeidet Missverständnisse und Verletzungen.',
  ),
  sx.calc(
    'chromosomen',
    'In dieser Aufgabe gilt: Eine Eizelle enthält 23 Chromosomen, ein Spermium ebenfalls 23. Wie viele Chromosomen hat die befruchtete Eizelle?',
    46,
    '',
    '23 + 23 = 46',
    'Bei der Befruchtung verschmelzen die beiden Zellkerne. Dadurch addieren sich die Chromosomen der Keimzellen zu einem vollständigen Satz.',
    'Körperzellen des Menschen enthalten einen doppelten Chromosomensatz, Keimzellen nur einen einfachen. So bleibt die Zahl von Generation zu Generation gleich.',
  ),
  sx.calc(
    'groessenvergleich',
    'In dieser Aufgabe gilt: Die Eizelle hat einen Durchmesser von 100 Mikrometern, der Kopf eines Spermiums von 5 Mikrometern. Wie oft passt der Spermienkopf in den Durchmesser der Eizelle?',
    20,
    'mal',
    '100 µm : 5 µm = 20',
    'Der Spermienkopf ist sehr viel kleiner als die Eizelle. Man teilt den größeren Durchmesser durch den kleineren.',
    'Die Eizelle ist mit bloßem Auge gerade noch als winziger Punkt erkennbar. Spermien kann man nur mit dem Mikroskop sehen.',
  ),
  sx.text(
    'zygote',
    'Wie heißt die Zelle, die entsteht, wenn sich Eizelle und Spermium vereinigt haben?',
    ['Zygote', 'befruchtete Eizelle'],
    'Zygote',
    'Aus der Zygote entwickelt sich durch viele Zellteilungen ein neuer Mensch.',
    'Nach der Vereinigung der Keimzellen beginnt sofort die erste Teilung. Alle späteren Körperzellen stammen von dieser einen Zelle ab.',
  ),
  sx.cloze(
    'pubertaet-luecke',
    'Ergänze den Satz über die körperliche Entwicklung.',
    'In der ___ steigt die Menge der Sexualhormone stark an, dadurch bilden sich die ___ Geschlechtsmerkmale aus.',
    [['Pubertät'], ['sekundären', 'sekundaeren']],
    'Dieser Entwicklungsabschnitt führt zum Erwachsenenkörper. Die Hormone lösen dabei die sichtbaren Veränderungen aus.',
    'Bei Mädchen beginnt dieser Abschnitt im Mittel mit etwa 10 bis 11 Jahren, bei Jungen mit etwa 11 bis 12 Jahren. Der Zeitpunkt ist von Mensch zu Mensch sehr unterschiedlich.',
  ),
  sx.mc(
    'umfang',
    'Was gehört nach heutigem Verständnis zur Sexualität des Menschen?',
    'Körper, Gefühle und Beziehungen',
    ['Allein die Bildung von Keimzellen', 'Nur die Entstehung von Kindern', 'Ausschließlich die Wirkung der Hormone'],
    'Sexualität hat eine körperliche, eine seelische und eine soziale Seite. Sie ist deshalb mehr als nur Fortpflanzung.',
    'Menschen erleben Sexualität in verschiedenen Lebensphasen unterschiedlich. Aufklärung hilft, Körper, Gefühle und Verantwortung besser einzuordnen.',
  ),
  sx.mc(
    'intimsphaere',
    'Was versteht man unter der Intimsphäre eines Menschen?',
    'Den persönlichen Bereich, den andere nur mit Erlaubnis betreten',
    [
      'Die Räume einer Schule, in denen man sich nur umzieht',
      'Die Gesamtheit aller Geschlechtsorgane des Körpers',
      'Alle Menschen, die man gut kennt und mag',
    ],
    'Zur Intimsphäre gehören der Körper, Gefühle und private Informationen. Jeder Mensch darf selbst entscheiden, wen er daran teilhaben lässt.',
    'Dieser Schutzbereich ist auch rechtlich verankert. Er gilt für Erwachsene ebenso wie für Kinder und Jugendliche.',
  ),
  sx.classify(
    'organe-zuordnung',
    'Ordne die Organe dem weiblichen oder dem männlichen Körper zu.',
    ['Weibliche Geschlechtsorgane', 'Männliche Geschlechtsorgane'],
    [
      ['Eileiter', 0],
      ['Samenleiter', 1],
      ['Gebärmutter', 0],
      ['Vorsteherdrüse', 1],
      ['Scheide', 0],
      ['Nebenhoden', 1],
    ],
    'Eileiter, Gebärmutter und Scheide gehören zur Frau. Samenleiter, Vorsteherdrüse und Nebenhoden gehören zum Mann.',
    'Die Geschlechtsorgane dienen der Bildung und dem Transport der Keimzellen. Ihre Namen verraten oft schon etwas über ihre Aufgabe.',
  ),
  sx.match(
    'organfunktion',
    'Ordne die Organe ihrer Aufgabe zu. Eine Aufgabe bleibt übrig.',
    ['Gebärmutter', 'Eileiter', 'Vorsteherdrüse', 'Nebenhoden'],
    [
      'Hier wächst ein Kind während der Schwangerschaft heran',
      'Transportweg von der Eierstock-Gegend zur Gebärmutter',
      'Bildet eine Flüssigkeit, die den Spermien beigemischt wird',
      'Hier reifen Spermien nach und werden zwischengespeichert',
    ],
    'Bildet das Hormon Insulin',
    'Jedes Geschlechtsorgan erfüllt eine feste Aufgabe bei Bildung, Transport oder Entwicklung. Einige Organe bilden Flüssigkeiten, andere Hormone.',
    'Die inneren Geschlechtsorgane arbeiten wie eine Kette zusammen. Fällt ein Glied aus, kann die Fruchtbarkeit eingeschränkt sein.',
  ),
  sx.mc(
    'quelle',
    'Woran erkennst du eine verlässliche Informationsquelle zu Fragen der Sexualität im Internet?',
    'Verfasser sind genannt, Aussagen sind mit Quellen belegt',
    [
      'Die Seite hat besonders viele Likes und Klicks',
      'Die Seite verspricht Geheimtipps, die „kein Arzt verrät“',
      'Die Seite ist besonders bunt und modern gestaltet',
    ],
    'Seriöse Angebote nennen Autoren oder Herausgeber und belegen ihre Aussagen. Gute Anlaufstellen sind zum Beispiel Beratungsstellen, Ärzte und staatliche Aufklärungsportale.',
    'Im Internet kann jeder Inhalte veröffentlichen, auch falsche. Es lohnt sich, wichtige Informationen auf mindestens einer zweiten Seite gegenzuprüfen.',
  ),
  sx.cause(
    'prozess-organ',
    'Wo findet der Vorgang statt? Ordne zu. Ein Ort bleibt übrig.',
    [
      ['Spermien werden gebildet', 'In den Hoden'],
      ['Eizellen reifen heran', 'In den Eierstöcken'],
      ['Ein Kind wächst heran', 'In der Gebärmutter'],
    ],
    ['In der Harnblase'],
    'Keimzellen werden in den Keimdrüsen gebildet. Die Entwicklung eines Kindes findet im weiblichen Körper statt.',
    'Männer und Frauen unterscheiden sich in den Organen, die an der Fortpflanzung beteiligt sind. Beide tragen aber zu gleichen Teilen Erbgut zum Kind bei.',
  ),
)

// ═══ Keimdrüsen und Fortpflanzung (leeres Thema, neu gebaut) ═══════════════════════════════════
const gk = bank('keimdruesen', 'Wikipedia: Keimzelle', 'https://de.wikipedia.org/wiki/Keimzelle')

const GESCHLECHTSORGANE = gen(
  gk.img(
    'bild-mann-weg',
    'Beschrifte die Organe, die an der Bildung und dem Transport der Spermien beteiligt sind. Zwei Begriffe werden nicht gebraucht.',
    MALE_ASSET,
    ['hoden', 'nebenhoden', 'samenleiter', 'blaeschendruese', 'harnroehre'],
    ['Gebärmutter', 'Eierstock'],
    'Die Spermien entstehen im Hoden und werden danach über mehrere Stationen zur Mündung geleitet. Unterwegs mischen Drüsen eine Flüssigkeit bei.',
    'Spermien werden ununterbrochen neu gebildet. Das unterscheidet sie von den Eizellen, die schon vor der Geburt angelegt sind.',
  ),
  gk.img(
    'bild-frau-weg',
    'Beschrifte die Organe, die die Eizelle auf ihrem Weg durchläuft. Zwei Begriffe werden nicht gebraucht.',
    FEMALE_ASSET,
    ['eitrichter', 'eierstock', 'eileiter', 'gebaermutter', 'scheide'],
    ['Nebenhoden', 'Vorsteherdrüse'],
    'Die Eizelle wird vom Fransentrichter aufgefangen und im Eileiter weitertransportiert. Die Gebärmutter ist der Ort, an dem ein Embryo heranwachsen kann.',
    'Die Eizelle selbst kann sich nicht bewegen. Feine Flimmerhärchen und Muskelbewegungen des Transportweges bringen sie voran.',
  ),
  gk.sort(
    'weg-spermien',
    'Ordne die Stationen eines Spermiums von der Bildung bis zum Verlassen des Körpers.',
    ['Hoden', 'Nebenhoden', 'Samenleiter', 'Harnröhre'],
    'Im Hoden entstehen die Spermien. Sie reifen im Nebenhoden, werden durch den Samenleiter weitergeleitet und verlassen den Körper durch die Harnröhre.',
    'Auf dem Weg nehmen die Spermien die Flüssigkeiten mehrerer Drüsen auf. Erst dadurch entsteht die Samenflüssigkeit, in der sie schwimmen.',
  ),
  gk.sort(
    'weg-eizelle',
    'Ordne die Stationen der Eizelle vom Eisprung bis zu dem Ort, an dem sich ein Embryo einnisten kann.',
    ['Eierstock', 'Eileitertrichter', 'Eileiter', 'Gebärmutter'],
    'Die Eizelle verlässt den Eierstock, wird vom Trichter aufgefangen, wandert durch den Eileiter und erreicht schließlich die Gebärmutter.',
    'Die Strecke beträgt nur wenige Zentimeter. Die Eizelle braucht dafür mehrere Tage.',
  ),
  gk.match(
    'bildung',
    'Ordne zu: Was wird in welchem Organ gebildet? Eine Angabe bleibt übrig.',
    ['Hoden', 'Eierstock', 'Bläschendrüse'],
    [
      'Spermien und das männliche Sexualhormon',
      'Eizellen und weibliche Sexualhormone',
      'Ein Teil der Flüssigkeit, in der die Spermien schwimmen',
    ],
    'Gallenflüssigkeit zur Fettverdauung',
    'Hoden und Eierstöcke bilden zugleich Keimzellen und Hormone. Die Drüsen am Samenweg liefern dagegen nur Flüssigkeiten.',
    'Organe, die Keimzellen bilden, sind etwas Besonderes: Sie haben eine doppelte Aufgabe. Andere Organe der Fortpflanzung sind reine Hilfsorgane.',
  ),
  gk.text(
    'keimdruesen',
    'Wie nennt man zusammenfassend die Organe, in denen Keimzellen gebildet werden (Hoden und Eierstöcke)?',
    ['Keimdrüsen', 'Keimdruesen', 'Gonaden', 'Geschlechtsdrüsen'],
    'Keimdrüsen',
    'Diese Organe bilden zugleich Keimzellen und Hormone. Der Name gibt einen Hinweis auf beides.',
    'Beim Menschen sind diese Organe paarig angelegt. Ihre Hormone beeinflussen weit mehr als nur die Fortpflanzung.',
  ),
  gk.text(
    'ejakulation',
    'Wie nennt man die Abgabe von Samenflüssigkeit aus dem Penis (Samenerguss) als Fachbegriff?',
    ['Ejakulation', 'Ejakulat'],
    'Ejakulation',
    'Bei der Ejakulation ziehen sich Muskeln der Samenwege zusammen und befördern die Samenflüssigkeit nach außen.',
    'Die Harnröhre kann nicht gleichzeitig Harn und Samenflüssigkeit führen. Ein Schließmuskel sorgt dafür, dass immer nur eines von beiden austritt.',
  ),
  gk.mc(
    'besamung',
    'Was unterscheidet die Besamung von der Befruchtung?',
    'Besamung: Spermien gelangen in den weiblichen Körper. Befruchtung: Eizelle und Spermium verschmelzen.',
    [
      'Besamung: Eine Eizelle verlässt den Eierstock. Befruchtung: Die Eizelle erreicht die Gebärmutter.',
      'Besamung: Ein Embryo nistet sich in der Gebärmutter ein. Befruchtung: Das Kind wird geboren.',
      'Beide Begriffe bedeuten dasselbe und sind austauschbar.',
    ],
    'Erst nach der Besamung können Spermien zur Eizelle schwimmen. Die Befruchtung ist dann der nächste, eigene Schritt.',
    'Von der Besamung bis zur Befruchtung vergehen oft Stunden. Spermien müssen dabei einen weiten Weg zurücklegen und überleben nur eine begrenzte Zeit.',
  ),
  gk.mc(
    'hodensack',
    'Warum liegen die Hoden im Hodensack außerhalb der Bauchhöhle?',
    'Spermien entwickeln sich bei etwas niedrigerer Temperatur',
    [
      'Dort können die Hoden mehr Sauerstoff aufnehmen',
      'In der Bauchhöhle wäre kein Platz für die Hoden',
      'Nur außerhalb können Hormone ins Blut gelangen',
    ],
    'Die Spermienbildung ist temperaturempfindlich. Im Hodensack ist es einige Grad kühler als im Körperinneren.',
    'Eine dünne Muskelschicht kann den Hodensack zusammenziehen oder entspannen. Dadurch ändert sich der Abstand der Hoden zum Körper.',
  ),
  gk.mc(
    'zwillinge-zweieiig',
    'Wie entstehen zweieiige Zwillinge?',
    'Zwei Eizellen werden von zwei verschiedenen Spermien befruchtet',
    [
      'Eine befruchtete Eizelle teilt sich früh in zwei getrennte Keime',
      'Eine Eizelle wird von zwei Spermien gleichzeitig befruchtet',
      'Zwei Spermien teilen sich nach der Befruchtung',
    ],
    'Zweieiige Zwillinge sind genetisch so verschieden wie normale Geschwister. Sie können deshalb auch ein unterschiedliches Geschlecht haben.',
    'Bei Zwillingen gibt es zwei verschiedene Entstehungswege. Sie unterscheiden sich darin, wie viele Zygoten am Anfang stehen.',
  ),
  gk.classify(
    'zwillinge-vergleich',
    'Ordne die Aussagen den eineiigen oder zweieiigen Zwillingen zu.',
    ['Eineiige Zwillinge', 'Zweieiige Zwillinge'],
    [
      ['Haben stets dasselbe Geschlecht', 0],
      ['Können Junge und Mädchen sein', 1],
      ['Haben praktisch identisches Erbgut', 0],
      ['Unterscheiden sich im Erbgut wie gewöhnliche Geschwister', 1],
    ],
    'Eineiige Zwillinge gehen aus einer einzigen Zygote hervor. Zweieiige entstehen aus zwei getrennten Befruchtungen.',
    'Die Häufigkeit von Zwillingsgeburten liegt bei etwa einer von 80 Geburten. Mehrlingsgeburten sind nach Hormonbehandlungen häufiger.',
  ),
  gk.cause(
    'bau-funktion',
    'Wie passt der Bau der Keimzellen zu ihrer Aufgabe? Ordne zu. Eine Funktion bleibt übrig.',
    [
      ['Schwanzfaden des Spermiums', 'Aktive Fortbewegung zur Eizelle'],
      ['Zellkern im Spermienkopf', 'Weitergabe des väterlichen Erbguts'],
      ['Nährstoffvorrat im Zellplasma der Eizelle', 'Versorgung des frühen Embryos'],
    ],
    ['Aufnahme von Sauerstoff über Kiemen'],
    'Beide Keimzellen sind an ihre Aufgabe angepasst: Das Spermium ist klein und beweglich, die Eizelle groß und gut ausgestattet. Jede Struktur der Zelle hat damit einen erkennbaren Nutzen.',
    'Spermien sind mit nur etwa 0,05 Millimetern Länge die kleinsten Zellen des Menschen. Die Eizelle ist mit rund 0,1 Millimetern die größte.',
  ),
  gk.classify(
    'organtypen',
    'Welche Aufgabe hat das Organ? Ordne zu.',
    ['Bildet Keimzellen', 'Leitet Keimzellen weiter', 'Liefert Flüssigkeit'],
    [
      ['Hoden', 0],
      ['Eierstock', 0],
      ['Samenleiter', 1],
      ['Eileiter', 1],
      ['Vorsteherdrüse', 2],
      ['Bläschendrüse', 2],
    ],
    'Keimdrüsen bilden die Keimzellen. Samenleiter und Eileiter leiten sie weiter, Drüsen am Samenweg liefern Flüssigkeit.',
    'Die Fortpflanzungsorgane lassen sich nach ihren Aufgaben in drei Gruppen einteilen. Die Namen vieler Organe nehmen bereits ihre Lage oder ihre Form auf.',
  ),
  gk.cloze(
    'befruchtung-luecke',
    'Vervollständige den Satz zur Befruchtung.',
    'Bei der Befruchtung verschmilzt der Kern eines ___ mit dem Kern der ___.',
    [['Spermiums', 'Spermium', 'Samenzelle'], ['Eizelle']],
    'Nur ein einziges Spermium darf in die Eizelle eindringen. Danach verändert sich die Hülle der Eizelle so, dass kein weiteres hineinkommt.',
    'Schon Stunden nach der Vereinigung der Zellkerne beginnt die erste Zellteilung. Aus einer Zelle entstehen zwei, dann vier, dann acht.',
  ),
  gk.calc(
    'eisprung-leben',
    'In dieser Aufgabe gilt: Eine Frau hat vom 13. bis zum 49. Lebensjahr jeden Monat einen Eisprung, also 12 pro Jahr. Wie viele Eisprünge sind das insgesamt?',
    432,
    '',
    '36 Jahre · 12 = 432',
    'Man bestimmt zuerst die Zahl der Jahre, dann multipliziert man mit 12. So ergibt sich die Gesamtzahl der Eisprünge.',
    'Im Eierstock sind bei der Geburt bereits mehrere hunderttausend Eizellanlagen vorhanden. Nur ein sehr kleiner Teil davon reift im Leben tatsächlich bis zum Eisprung.',
  ),
  gk.calc(
    'spermienzahl',
    'In dieser Aufgabe gilt: Ein Samenerguss enthält 240 Millionen Spermien. Nur 1 von 1 Million davon erreicht überhaupt die Nähe der Eizelle. Wie viele Spermien sind das?',
    240,
    '',
    '240 Mio. : 1 Mio. = 240',
    'Man teilt die Gesamtzahl der Spermien durch eine Million. Das ergibt die Zahl der Spermien, die in der Nähe der Eizelle ankommen.',
    'Der weibliche Körper stellt den Spermien viele Hindernisse in den Weg. Deshalb sind so große Zahlen nötig, damit überhaupt eines die Eizelle erreicht.',
  ),
  gk.multi(
    'samenfluessigkeit',
    'Welche Aussagen zur Samenflüssigkeit stimmen? Wähle alle richtigen.',
    [
      'Sie enthält Spermien und Flüssigkeit aus Drüsen',
      'Sie wird beim Samenerguss abgegeben',
      'Sie versorgt die Spermien mit Energie',
    ],
    ['Sie wird in der Gebärmutter gebildet', 'Sie enthält die Eizellen'],
    'Die Flüssigkeit der Drüsen am Samenweg macht die Spermien beweglich und versorgt sie mit Nährstoffen. Die Spermien selbst machen nur einen kleinen Teil des Volumens aus.',
    'Die Menge der Samenflüssigkeit beträgt bei einem Samenerguss nur einige Milliliter. Sie ist trotzdem sehr dicht mit Spermien gefüllt.',
  ),
)

// ═══ Entwicklung und Verantwortung (Neu) ══════════════════════════════════════════════════════
const en = bank('entwicklung', 'Wikipedia: Pubertät', 'https://de.wikipedia.org/wiki/Pubert%C3%A4t')

const ENTWICKLUNG = gen(
  en.sort(
    'lebensabschnitte',
    'Ordne die Lebensabschnitte des Menschen vom jüngsten zum ältesten.',
    ['Säugling', 'Kleinkind', 'Schulkind', 'Jugendlicher', 'Erwachsener'],
    'Nach der Geburt durchläuft jeder Mensch typische Entwicklungsabschnitte. Die Grenzen zwischen ihnen sind fließend.',
    'Die Individualentwicklung umfasst alle Veränderungen von der Befruchtung bis ins hohe Alter. Körperliche, geistige und soziale Entwicklung laufen dabei nebeneinander ab.',
  ),
  en.sort(
    'vorgeburtlich',
    'Ordne die Stadien der Entwicklung vor der Geburt (frühestes zuerst).',
    ['Zygote', 'Embryo', 'Fetus', 'Neugeborenes'],
    'Aus der befruchteten Eizelle entsteht zuerst ein Zellhaufen, dann ein Keim mit Organanlagen. Danach wachsen diese bis zur Geburt heran.',
    'Die Entwicklung im Mutterleib gliedert sich in verschiedene Abschnitte. Sie unterscheiden sich vor allem darin, ob die Organe erst angelegt oder schon ausgebildet werden.',
  ),
  en.curve(
    'wachstum-jungen',
    'Die Wachstumsgeschwindigkeit gibt an, wie viele Zentimeter ein Kind in einem Jahr wächst. Sie ist keine Konstante, sondern ändert sich mit dem Alter. Die Pubertät macht sich darin deutlich bemerkbar.',
    {
      question:
        'Zeichne die Wachstumsgeschwindigkeit (Zunahme der Körpergröße pro Jahr) eines Jungen für die Jahre von 4 bis 18. In dieser Aufgabe wächst der Junge mit 4 Jahren etwa 6 cm pro Jahr.',
      xAxis: { min: 4, max: 18, step: 2, label: 'Alter in Jahren' },
      yAxis: { min: 0, max: 12, step: 2, label: 'Wachstum in cm pro Jahr' },
      sample: [
        [4, 6.5], [6, 5.7], [8, 5.0], [10, 4.8], [11, 5.4], [12, 6.5], [13, 8.5],
        [14, 9.5], [15, 7.5], [16, 4.0], [17, 1.5], [18, 0.4],
      ],
      features: [
        { type: 'startsAt', y: 6.5, tol: 2 },
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 14, tol: 1.6 },
        { type: 'monotonic', dir: 'decreasing', from: 15, to: 18, minChange: 3 },
        { type: 'endsAt', y: 0.4, tol: 1.6 },
      ],
      solution: 'Das Wachstum verlangsamt sich zunächst, hat dann einen deutlichen Gipfel um das 14. Lebensjahr und geht danach gegen null.',
      explanation: 'Im Kindesalter nimmt das Wachstum langsam ab. Mit der Pubertät folgt ein kräftiger Wachstumsschub, danach endet das Längenwachstum.',
    },
  ),
  en.curve(
    'wachstum-maedchen',
    'Mädchen und Jungen wachsen nicht im selben Alter am schnellsten. Das liegt an der unterschiedlichen Zeit, in der bei ihnen die Hormonbildung ansteigt.',
    {
      question:
        'Zeichne die Wachstumsgeschwindigkeit (Zunahme der Körpergröße pro Jahr) eines Mädchens für die Jahre von 4 bis 18. In dieser Aufgabe wächst das Mädchen mit 4 Jahren etwa 6 cm pro Jahr.',
      xAxis: { min: 4, max: 18, step: 2, label: 'Alter in Jahren' },
      yAxis: { min: 0, max: 12, step: 2, label: 'Wachstum in cm pro Jahr' },
      sample: [
        [4, 6.3], [6, 5.6], [8, 5.0], [9, 5.1], [10, 6.0], [11, 7.4], [12, 8.0],
        [13, 6.0], [14, 3.5], [15, 1.8], [16, 0.8], [17, 0.3], [18, 0.1],
      ],
      features: [
        { type: 'startsAt', y: 6.3, tol: 2 },
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 12, tol: 1.6 },
        { type: 'monotonic', dir: 'decreasing', from: 12.5, to: 18, minChange: 4 },
        { type: 'endsAt', y: 0.1, tol: 1.6 },
      ],
      solution: 'Nach einem Rückgang im Kindesalter steigt die Kurve zu einem Gipfel um das 12. Lebensjahr an und fällt dann auf nahezu null.',
      explanation: 'Bei Mädchen setzt der Wachstumsschub im Mittel etwas früher ein als bei Jungen. Mit etwa 16 bis 17 Jahren ist das Längenwachstum meist abgeschlossen.',
    },
  ),
  en.text(
    'pubertaet',
    'Wie heißt der Entwicklungsabschnitt zwischen Kindheit und Erwachsensein, in dem der Körper die Geschlechtsreife erlangt?',
    ['Pubertät', 'Pubertaet'],
    'Pubertät',
    'In diesem Abschnitt verändern sich Körper, Gefühle und Verhalten. Am Ende steht die Fähigkeit zur Fortpflanzung.',
    'Der Beginn dieses Abschnitts liegt bei jedem Menschen etwas anders. Auch Ernährung und Gesundheitszustand können den Zeitpunkt beeinflussen.',
  ),
  en.text(
    'einnistung',
    'Wie nennt man den Vorgang, bei dem sich der Keim in der Gebärmutterschleimhaut festsetzt?',
    ['Einnistung', 'Nidation'],
    'Einnistung',
    'Etwa eine Woche nach der Befruchtung nistet sich der Keim in die Schleimhaut der Gebärmutter ein. Erst damit beginnt die eigentliche Schwangerschaft.',
    'Auf dem Weg durch den Eileiter teilt sich die befruchtete Eizelle mehrfach. Als kleiner Zellhaufen erreicht sie schließlich die Gebärmutter.',
  ),
  en.mc(
    'embryo',
    'Wie nennt man das ungeborene Kind in der Zeit, in der sich seine Organe anlegen (in dieser Aufgabe: etwa bis zur 8. Woche nach der Befruchtung)?',
    'Embryo',
    ['Fetus', 'Zygote', 'Säugling'],
    'In der Embryonalzeit werden alle wichtigen Organe angelegt. Danach spricht man vom Fetus, dessen Organe nur noch ausreifen.',
    'Gerade die frühe Zeit ist besonders empfindlich gegenüber schädlichen Einflüssen. Dazu zählen Alkohol, Nikotin und bestimmte Medikamente.',
  ),
  en.mc(
    'versorgung',
    'Wodurch wird das ungeborene Kind mit Sauerstoff und Nährstoffen versorgt?',
    'Durch die Plazenta über die Nabelschnur',
    [
      'Durch die Fruchtblase, in die es Nährstoffe aufnimmt',
      'Durch den Mund der Mutter beim Essen',
      'Durch Atmung über die Scheide',
    ],
    'Die Plazenta ist der Ort, an dem mütterliches und kindliches Blut Stoffe austauschen. Die Nabelschnur verbindet sie mit dem Kind.',
    'Das Kind atmet im Mutterleib noch nicht mit der Lunge. Seine Lunge entfaltet sich erst bei der Geburt.',
  ),
  en.mc(
    'anlage-umwelt',
    'Wovon hängt die Entwicklung eines Menschen ab?',
    'Von Erbanlagen und Umwelt gemeinsam',
    ['Allein von den Erbanlagen der Eltern', 'Allein von der Erziehung durch die Eltern', 'Allein vom Zufall und vom Glück'],
    'Die Erbanlagen legen einen Rahmen fest. Wie er genutzt wird, hängt von Ernährung, Bewegung, Zuwendung und Bildung ab.',
    'Eineiige Zwillinge haben dieselben Erbanlagen und werden trotzdem verschieden, wenn sie unterschiedlich aufwachsen. Das zeigt, wie stark die Umwelt wirkt.',
  ),
  en.mc(
    'verantwortung',
    'Mit der Geschlechtsreife können Jugendliche grundsätzlich Kinder zeugen oder bekommen. Was folgt daraus?',
    'Sie tragen Verantwortung für sich und mögliche Folgen',
    [
      'Sie dürfen ab jetzt alle Entscheidungen allein treffen',
      'Die Verantwortung liegt immer bei den Eltern',
      'Verantwortung gibt es erst im Erwachsenenalter',
    ],
    'Körperliche Reife und persönliche Reife fallen nicht zusammen. Deshalb sind Aufklärung, Gespräche und Beratungsangebote wichtig.',
    'Dazu gehört auch, sich über Verhütung und Schutz vor Krankheiten zu informieren. Jugendliche dürfen sich dazu vertraulich beraten lassen.',
  ),
  en.multi(
    'pubertaet-veraenderungen',
    'Welche Veränderungen sind in der Pubertät typisch? Wähle alle richtigen Antworten.',
    [
      'Ein deutlicher Wachstumsschub',
      'Zunahme der Schweißbildung',
      'Behaarung im Intimbereich und unter den Achseln',
    ],
    ['Der erste Zahnwechsel beginnt', 'Die Eizellen entstehen neu'],
    'Die Hormone der Pubertät verändern fast den ganzen Körper. Die Haut wird fettiger und der Körpergeruch intensiver.',
    'Der Beginn der Pubertät wird im Gehirn gesteuert. Er ist von vielen Faktoren abhängig und individuell verschieden.',
  ),
  en.calc(
    'tage',
    'Eine Schwangerschaft dauert, von der Befruchtung an gerechnet, etwa 38 Wochen. Wie viele Tage sind das?',
    266,
    'Tage',
    '38 · 7 = 266',
    'Eine Woche hat sieben Tage. Man multipliziert die Wochenzahl mit sieben.',
    'Der errechnete Geburtstermin ist nur ein Richtwert. Nur etwa jedes zwanzigste Kind kommt genau an diesem Tag zur Welt.',
  ),
  en.calc(
    'zellteilung',
    'In dieser Aufgabe verdoppelt sich die Zahl der Zellen bei jeder Teilung. Eine Zygote beginnt mit einer Zelle. Wie viele Zellen sind es nach fünf Teilungen?',
    32,
    'Zellen',
    '2⁵ = 32',
    'Nach jeder Teilung gibt es doppelt so viele Zellen: 2, 4, 8, 16, 32.',
    'In den ersten Tagen teilt sich der Keim, ohne zu wachsen. Die Zellen werden dabei mit jeder Teilung kleiner.',
  ),
  en.match(
    'stadien',
    'Ordne die Stadien ihrer Beschreibung zu. Eine Beschreibung bleibt übrig.',
    ['Zygote', 'Embryo', 'Fetus'],
    [
      'Einzelne Zelle nach der Vereinigung der Keimzellen',
      'Organe werden angelegt, das Herz beginnt zu schlagen',
      'Die angelegten Organe wachsen und reifen weiter aus',
    ],
    'Kind im ersten Lebensjahr nach der Geburt',
    'Die vorgeburtliche Entwicklung dauert rund neun Monate. In dieser Zeit wird aus einer Zelle ein Mensch aus Billionen Zellen.',
    'Schon in den ersten Wochen sind die Organanlagen vorhanden, aber noch winzig. Ihre Größe ändert sich im weiteren Verlauf enorm.',
  ),
  en.cause(
    'pubertaet-wirkung',
    'Was bewirkt die jeweilige Veränderung in der Pubertät? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Die Talgdrüsen der Haut werden aktiver', 'Unreine Haut und Pickel können auftreten'],
      ['Die Schweißdrüsen werden aktiver', 'Der Körpergeruch wird stärker, Körperpflege wird wichtiger'],
      ['Die Sexualhormone steigen an', 'Die sekundären Geschlechtsmerkmale bilden sich aus'],
    ],
    ['Die Muskeln werden immer schwächer'],
    'Hormone steuern in der Pubertät viele Organe, nicht nur die Geschlechtsorgane. Dazu gehören auch Haut, Drüsen und das Knochenwachstum.',
    'Pickel sind in der Pubertät sehr häufig und kein Zeichen mangelnder Hygiene. Sanfte Reinigung hilft, ein Ausdrücken kann Narben hinterlassen.',
  ),
  en.classify(
    'vor-nach-geburt',
    'Ordne zu: Was gehört zur Zeit vor und was zur Zeit nach der Geburt?',
    ['Vor der Geburt', 'Nach der Geburt'],
    [
      ['Nabelschnur', 0],
      ['Fruchtwasser', 0],
      ['Atmung mit der Lunge', 1],
      ['Muttermilch', 1],
      ['Zahnwechsel', 1],
      ['Plazenta', 0],
    ],
    'Vor der Geburt ist das Kind vollständig von der Mutter abhängig. Nach der Geburt atmet und trinkt es selbstständig.',
    'Die Geburt ist der tiefste Einschnitt in der Individualentwicklung. Viele Körperfunktionen müssen innerhalb von Minuten umgestellt werden.',
  ),
  en.cloze(
    'geschlechtsreife-luecke',
    'Vervollständige den Satz zur Pubertät.',
    'In der Pubertät reift der Körper zur ___ heran; danach können Menschen grundsätzlich Kinder zeugen oder bekommen.',
    [['Geschlechtsreife']],
    'Mit diesem Zustand sind die Keimzellen voll funktionsfähig. Er bedeutet nicht, dass man schon bereit für Elternschaft ist.',
    'Bei Mädchen ist ein sicheres Zeichen dafür die erste Regelblutung, bei Jungen der erste Samenerguss. Beides geschieht von Person zu Person zu sehr unterschiedlichen Zeiten.',
  ),
)

// ═══ Verhütung, Schutz und Konsens (leeres Thema, neu gebaut) ═══════════════════════════════════
const vh = bank('verhuetung', 'Wikipedia: Empfängnisverhütung', 'https://de.wikipedia.org/wiki/Empf%C3%A4ngnisverh%C3%BCtung')

const VERANTWORTUNG = gen(
  vh.classify(
    'methoden',
    'Ordne die Verhütungsmittel nach ihrer Wirkungsweise.',
    ['Hormonell', 'Mechanisch', 'Chemisch', 'Natürlich'],
    [
      ['Antibabypille', 0],
      ['Kondom', 1],
      ['Zäpfchen mit spermienabtötendem Wirkstoff', 2],
      ['Messen der Aufwachtemperatur', 3],
      ['Hormonpflaster', 0],
      ['Scheidendiaphragma', 1],
    ],
    'Hormonelle Mittel greifen in den Zyklus ein. Mechanische Mittel bilden eine Barriere, chemische töten Spermien ab, natürliche Methoden beobachten den Körper.',
    'Kein Verfahren ist völlig sicher. Wie gut es schützt, hängt von der Methode und von der richtigen Anwendung ab.',
  ),
  vh.match(
    'wirkung',
    'Ordne die Methode ihrer Wirkung zu. Eine Wirkung bleibt übrig.',
    ['Antibabypille', 'Kondom', 'Kupferspirale', 'Temperaturmethode'],
    [
      'Verhindert über Hormone, dass eine Eizelle heranreift und freigesetzt wird',
      'Verhindert, dass Spermien in den weiblichen Körper gelangen',
      'Liegt in der Gebärmutter und hemmt Spermien und Einnistung',
      'Bestimmt die fruchtbaren Tage anhand von Messwerten des Körpers',
    ],
    'Bildet ein Hormon, das den Eisprung auslöst',
    'Verhütungsmittel setzen an verschiedenen Stellen an: vor dem Eisprung, auf dem Weg der Spermien oder bei der Einnistung. Je nach Methode ist der Eingriff in den Körper unterschiedlich groß.',
    'Die Wahl der Verhütung ist eine persönliche Entscheidung, die man am besten mit ärztlichem Rat trifft. Beratungsstellen helfen dabei kostenlos.',
  ),
  vh.mc(
    'sti-schutz',
    'Welches Verhütungsmittel schützt zusätzlich zuverlässig vor vielen sexuell übertragbaren Infektionen?',
    'Das Kondom als Barriere',
    ['Die Antibabypille', 'Die Kupferspirale', 'Die Temperaturmethode'],
    'Nur Barrieremittel verhindern den Kontakt mit Körperflüssigkeiten. Hormone und Spiralen schützen nur vor einer Schwangerschaft.',
    'Eine Schwangerschaft und eine Ansteckung sind zwei getrennte Risiken. Wer beides vermeiden will, braucht einen Schutz, der beides abdeckt.',
  ),
  vh.mc(
    'apps',
    'Warum sollten Zyklus-Apps nicht allein zur Verhütung benutzt werden?',
    'Sie schätzen fruchtbare Tage aus Durchschnittswerten',
    [
      'Sie geben Hormone ab, die zu Nebenwirkungen führen',
      'Sie funktionieren nur bei Menschen ab 30 Jahren',
      'Sie sind in Deutschland für Jugendliche nicht erlaubt',
    ],
    'Der Eisprung kann sich durch Stress, Krankheit oder Reisen verschieben. Eine App rechnet aber meist mit eingetragenen Durchschnittswerten.',
    'Spermien können im weiblichen Körper mehrere Tage überleben. Deshalb ist der fruchtbare Zeitraum länger als nur der Tag des Eisprungs.',
  ),
  vh.mc(
    'notfall',
    'Wofür ist die „Pille danach“ gedacht?',
    'Als Notfallmaßnahme nach einer Verhütungspanne',
    [
      'Als tägliche Standardverhütung für Jugendliche',
      'Zum Schutz vor einer HIV-Infektion danach',
      'Zum Beenden einer bestehenden Schwangerschaft',
    ],
    'Die Notfallverhütung verzögert oder verhindert den Eisprung. Sie wirkt am besten, wenn sie möglichst schnell eingenommen wird.',
    'Das Präparat ist in Deutschland ohne Rezept in Apotheken erhältlich. Die Beratung dort ist vertraulich.',
  ),
  vh.calc(
    'pearl',
    'Der Pearl-Index gibt die Zahl der Schwangerschaften pro 100 Frauen in einem Jahr an. In dieser Aufgabe werden von 400 Frauen, die eine Methode ein Jahr lang anwenden, 8 schwanger. Wie hoch ist der Pearl-Index?',
    2,
    '',
    '8 von 400 entsprechen 2 von 100',
    'Man rechnet die Zahl der Schwangerschaften auf 100 Frauen um. Je kleiner der Wert, desto sicherer ist die Methode.',
    'Ein Pearl-Index wird aus Studien bestimmt und hängt von der Anwendung ab. Im Alltag liegen die Werte oft höher als unter perfekten Bedingungen.',
  ),
  vh.sort(
    'abbruch-ablauf',
    'Nach der Beratungsregelung in Deutschland läuft ein Schwangerschaftsabbruch in bestimmten Schritten ab. Ordne sie in der Reihenfolge.',
    [
      'Die Schwangerschaft wird festgestellt',
      'Beratung in einer anerkannten Beratungsstelle',
      'Mindestens drei Tage Bedenkzeit',
      'Eingriff durch eine Ärztin oder einen Arzt',
    ],
    'Die Beratung dient der Information und der Entscheidungshilfe. Danach muss die Frau mindestens drei Tage abwarten, bevor der Eingriff vorgenommen werden darf.',
    'Der Gesetzgeber hat das Verfahren im Strafgesetzbuch geregelt. Unter diesen Bedingungen bleibt der Abbruch in den ersten zwölf Wochen nach der Empfängnis straffrei.',
  ),
  vh.classify(
    'sachaussage-wertung',
    'Unterscheide Sachaussagen, die sich überprüfen lassen, von Wertungen, die eine Meinung ausdrücken.',
    ['Sachaussage', 'Wertung'],
    [
      ['Nach einer Beratung bleibt ein Abbruch in den ersten zwölf Wochen straffrei', 0],
      ['Das ungeborene Leben muss immer Vorrang haben', 1],
      ['Eine Frau soll allein über ihren Körper entscheiden dürfen', 1],
      ['In Deutschland gibt es anerkannte Stellen, die Schwangere kostenlos beraten', 0],
    ],
    'Eine Sachaussage lässt sich anhand von Gesetzen oder Daten prüfen. Eine Wertung beruht auf Überzeugungen und ist keine Frage von richtig oder falsch im naturwissenschaftlichen Sinn.',
    'Gerade bei ethischen Themen vermischen sich Tatsachen und Meinungen schnell. Wer beides trennt, kann sachlicher diskutieren und andere Positionen besser verstehen.',
  ),
  vh.classify(
    'argumente',
    'In der gesellschaftlichen Diskussion zum Schwangerschaftsabbruch gibt es verschiedene Standpunkte. Ordne die Argumente dem Standpunkt zu, den sie betonen. Die Aufgabe bewertet keinen der Standpunkte.',
    ['Betont den Schutz des ungeborenen Lebens', 'Betont die Selbstbestimmung der Schwangeren'],
    [
      ['Auch das ungeborene Kind hat ein eigenes Lebensrecht', 0],
      ['Die Frau soll über ihren Körper und ihren Lebensweg entscheiden', 1],
      ['Der Staat soll das Leben von Anfang an schützen', 0],
      ['Eine Notlage der Frau soll nicht zu einer Strafe führen', 1],
    ],
    'Beide Sichtweisen werden in der Gesellschaft vertreten und im Gesetz gegeneinander abgewogen. Das deutsche Recht versucht, beide Anliegen zu berücksichtigen.',
    'Ethische Fragen haben oft keine allein richtige Antwort aus der Biologie. Die Naturwissenschaft liefert die Fakten, die Bewertung entsteht in der Diskussion.',
  ),
  vh.multi(
    'beratung',
    'Was bieten anerkannte Schwangerschaftsberatungsstellen an? Wähle alle zutreffenden Antworten.',
    [
      'Vertrauliche Gespräche zu Verhütung und Schwangerschaft',
      'Informationen zu finanziellen Hilfen und Rechten',
      'Gespräche bei Problemen in der Schwangerschaft',
    ],
    ['Die Weitergabe der Gesprächsinhalte an die Schule', 'Den Verkauf von Verhütungsmitteln als Hauptaufgabe'],
    'Die Beratung unterliegt der Schweigepflicht und ist kostenlos. Auch Jugendliche können sich dort ohne ihre Eltern informieren.',
    'Beratungsstellen werden unter anderem von Wohlfahrtsverbänden, Kommunen und Pro Familia getragen. Sie sind unabhängig von medizinischen Praxen.',
  ),
  vh.multi(
    'unsicher',
    'Welche Verhütungsmethoden gelten als unsicher? Wähle alle zutreffenden Antworten.',
    [
      'Die reine Kalendermethode nach Durchschnittswerten',
      'Eine Zyklus-App als einziges Mittel',
      'Eine Spülung nach dem Verkehr',
    ],
    ['Die Pille bei regelmäßiger, richtiger Einnahme', 'Ein richtig angewendetes Kondom'],
    'Unsichere Methoden berücksichtigen nicht, dass Zyklus und Eisprung schwanken. Viele verbreitete Hausmittel haben keinerlei Verhütungswirkung.',
    'Mythen über Verhütung halten sich hartnäckig. Verlässliche Auskunft geben Ärzte und Beratungsstellen.',
  ),
  vh.cause(
    'versagen',
    'Wie kann eine Anwendungspanne wirken? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die tägliche Pille wird vergessen', 'Der Schutz kann nachlassen'],
      ['Ein Kondom wird nach Ablauf des Haltbarkeitsdatums benutzt', 'Das Material kann reißen'],
      ['Nach der Pilleneinnahme kommt es zu starkem Erbrechen', 'Der Wirkstoff wird nicht richtig aufgenommen'],
    ],
    ['Die Wirkung wird dadurch verstärkt'],
    'Verhütungsmittel wirken nur zuverlässig, wenn man sie richtig anwendet. Der Beipackzettel erklärt, was bei einer Panne zu tun ist.',
    'Bei einer Verhütungspanne kann man sich ärztlich beraten lassen. Je früher das geschieht, desto mehr Möglichkeiten gibt es.',
  ),
  vh.text(
    'mechanisch',
    'Welche Art der Verhütung nennt man Methoden, die den Kontakt von Spermien und Eizelle durch eine Barriere verhindern (z. B. Kondom und Diaphragma)?',
    ['mechanisch', 'mechanische Verhütung', 'mechanische Methoden'],
    'mechanisch',
    'Mechanische Methoden bilden eine Barriere zwischen Spermien und Eizelle. Das Kondom ist die bekannteste von ihnen.',
    'Man ordnet Verhütungsmethoden nach ihrer Wirkungsweise in Gruppen. Neben Barrieremitteln gibt es Methoden mit Wirkstoffen und solche ohne Hilfsmittel.',
  ),
  vh.text(
    'konfliktberatung',
    'Wie nennt man die gesetzlich vorgeschriebene Beratung, die vor einem Schwangerschaftsabbruch stattfinden muss?',
    ['Schwangerschaftskonfliktberatung', 'Konfliktberatung', 'Schwangerenkonfliktberatung'],
    'Schwangerschaftskonfliktberatung',
    'Die Beratung findet in einer staatlich anerkannten Beratungsstelle statt. Dort erhält die Frau eine Bescheinigung über das Gespräch.',
    'Das Gespräch soll die Frau über ihre Möglichkeiten und über Hilfen informieren. Die Entscheidung bleibt bei der Schwangeren.',
  ),
  vh.match(
    'begriffe',
    'Ordne die Fachbegriffe ihrer Bedeutung zu. Eine Bedeutung bleibt übrig.',
    ['Pearl-Index', 'Notfallverhütung', 'Sterilisation', 'Barrieremethode'],
    [
      'Kennzahl für die Sicherheit einer Verhütungsmethode',
      'Maßnahme nach einer Verhütungspanne',
      'Dauerhafte operative Unfruchtbarmachung',
      'Verhindert den Kontakt der Keimzellen durch ein Hindernis',
    ],
    'Verfahren zur Bestimmung der Blutgruppe',
    'Zur Verhütung gehören einige Fachbegriffe, die in Beratung und Beipackzetteln häufig vorkommen. Wer sie kennt, kann Informationen besser einordnen.',
    'Manche dieser Maßnahmen lassen sich in der Regel nur schwer rückgängig machen. Deshalb werden sie meist erst im Erwachsenenalter durchgeführt.',
  ),
  vh.cloze(
    'pille-luecke',
    'Ergänze den Satz zur Wirkung der Antibabypille.',
    'Die Antibabypille enthält ___ und verhindert, dass ein ___ stattfindet.',
    [['Hormone', 'Sexualhormone', 'Hormonen'], ['Eisprung']],
    'Der Wirkstoff sorgt dafür, dass im Eierstock keine Eizelle freigesetzt wird. Ohne Eizelle kann keine Befruchtung stattfinden.',
    'Die Pille muss nach einem festen Schema eingenommen werden. Nur dann bleibt der Hormonspiegel gleichmäßig genug, um zuverlässig zu wirken.',
  ),
)

// ═══ Menstruationszyklus und Hormone (leeres Thema, neu gebaut) ═════════════════════════════════
const zy = bank('zyklus', 'Wikipedia: Menstruationszyklus', 'https://de.wikipedia.org/wiki/Menstruationszyklus')

const ZYKLUS = gen(
  zy.curve(
    'basaltemperatur',
    'Die Aufwachtemperatur wird vor dem Aufstehen gemessen. Sie ändert sich im Verlauf des Zyklus nur um wenige Zehntel Grad, dafür aber auf eine typische Weise.',
    {
      question:
        'Zeichne die Kurve der Basaltemperatur (Aufwachtemperatur) einer Frau über einen Zyklus von 28 Tagen. In dieser Aufgabe findet der Eisprung an Tag 14 statt. Vor dem Eisprung liegt die Temperatur bei etwa 36,4 °C, danach um etwa 0,4 °C höher.',
      xAxis: { min: 0, max: 28, step: 4, label: 'Zyklustag' },
      yAxis: { min: 36, max: 37.2, step: 0.2, label: 'Temperatur in °C' },
      sample: [
        [1, 36.4], [4, 36.4], [8, 36.4], [12, 36.4], [14, 36.35], [15, 36.55],
        [16, 36.8], [20, 36.8], [24, 36.8], [28, 36.8],
      ],
      features: [
        { type: 'passesThrough', x: 7, y: 36.4, tolY: 0.17 },
        { type: 'passesThrough', x: 22, y: 36.8, tolY: 0.17 },
        { type: 'flat', from: 2, to: 12, tol: 0.17 },
        { type: 'flat', from: 17, to: 28, tol: 0.17 },
      ],
      solution: 'Etwa 36,4 °C in der ersten Zyklushälfte, nach dem Eisprung ein Sprung auf etwa 36,8 °C bis zum Ende des Zyklus.',
      explanation: 'Nach dem Eisprung bildet der Gelbkörper das Hormon Progesteron. Es erhöht die Körpertemperatur leicht und dauerhaft bis zur nächsten Blutung.',
    },
  ),
  zy.curve(
    'progesteron',
    'Dieses Hormon wird nicht im Eibläschen vor dem Eisprung gebildet, sondern erst danach in einer anderen Struktur des Eierstocks. Seine Wirkung hält über mehrere Tage an.',
    {
      question:
        'Zeichne den Verlauf des Hormons Progesteron im Blut über einen Zyklus von 28 Tagen (relative Einheiten). In dieser Aufgabe findet der Eisprung an Tag 14 statt und es kommt nicht zu einer Schwangerschaft.',
      xAxis: { min: 0, max: 28, step: 4, label: 'Zyklustag' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Progesteron (relativ)' },
      sample: [
        [0, 1], [4, 1], [8, 1], [12, 1], [14, 1.5], [16, 4], [18, 7], [21, 9],
        [23, 8], [25, 5], [27, 2], [28, 1],
      ],
      features: [
        { type: 'passesThrough', x: 6, y: 1, tolY: 1.8 },
        { type: 'maximum', x: 21, tol: 3 },
        { type: 'monotonic', dir: 'increasing', from: 14, to: 20, minChange: 4 },
        { type: 'monotonic', dir: 'decreasing', from: 23, to: 28, minChange: 4 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Niedrig in der ersten Hälfte, nach dem Eisprung Anstieg auf ein Maximum um den 21. Tag, danach Abfall.',
      explanation: 'Der Gelbkörper bildet nach dem Eisprung viel Progesteron. Ohne Schwangerschaft bildet er sich zurück und der Hormonspiegel sinkt vor der nächsten Blutung wieder.',
    },
  ),
  zy.curve(
    'lh',
    'Dieses Hormon der Hirnanhangsdrüse ändert seine Konzentration um den Eisprung herum sehr rasch. Es gehört zu den Auslösern des Eisprungs.',
    {
      question:
        'Zeichne den Verlauf des Hormons LH im Blut über einen Zyklus von 28 Tagen (relative Einheiten). In dieser Aufgabe findet der Eisprung an Tag 14 statt.',
      xAxis: { min: 0, max: 28, step: 4, label: 'Zyklustag' },
      yAxis: { min: 0, max: 10, step: 2, label: 'LH (relativ)' },
      sample: [
        [0, 1.5], [4, 1.5], [8, 2], [11, 3], [12, 5], [13, 9], [14, 4], [15, 2],
        [18, 1.5], [24, 1.5], [28, 1.5],
      ],
      features: [
        { type: 'passesThrough', x: 5, y: 1.5, tolY: 1.8 },
        { type: 'maximum', x: 13, tol: 2 },
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'passesThrough', x: 24, y: 1.5, tolY: 1.8 },
      ],
      solution: 'Niedriger Wert, steiler Gipfel kurz vor Tag 14, danach wieder niedrig.',
      explanation: 'Der LH-Anstieg löst den Eisprung aus. Danach fällt die Konzentration rasch wieder auf den niedrigen Ausgangswert.',
    },
  ),
  zy.curve(
    'oestrogen',
    'Die Eierstöcke bilden im Zyklus mehrere Hormone. Diese werden von wachsenden Eibläschen und später vom Gelbkörper gebildet.',
    {
      question:
        'Zeichne den Verlauf der Östrogene im Blut über einen Zyklus von 28 Tagen (relative Einheiten). In dieser Aufgabe findet der Eisprung an Tag 14 statt und es kommt nicht zu einer Schwangerschaft.',
      xAxis: { min: 0, max: 28, step: 4, label: 'Zyklustag' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Östrogene (relativ)' },
      sample: [
        [0, 1.5], [4, 2], [8, 4], [11, 7], [13, 9], [14, 5], [16, 3.5], [19, 5],
        [21, 5.5], [24, 4], [26, 2], [28, 1.5],
      ],
      features: [
        { type: 'maximum', x: 13, tol: 2 },
        { type: 'extremaCount', kind: 'max', count: 2 },
        { type: 'monotonic', dir: 'increasing', from: 4, to: 12, minChange: 3 },
        { type: 'passesThrough', x: 27, y: 1.8, tolY: 1.8 },
      ],
      solution: 'Anstieg zu einem hohen Gipfel um Tag 13, danach Abfall, ein zweiter kleinerer Gipfel um Tag 21, dann niedrig.',
      explanation: 'Vor dem Eisprung wachsen Follikel und bilden viel Östrogen. In der zweiten Zyklushälfte bildet auch der Gelbkörper etwas davon.',
    },
  ),
  zy.sort(
    'phasen',
    'Ordne die Phasen eines Menstruationszyklus in der Reihenfolge, beginnend mit dem ersten Tag der Blutung.',
    [
      'Regelblutung',
      'Reifung eines Eibläschens und Aufbau der Gebärmutterschleimhaut',
      'Eisprung',
      'Gelbkörperphase mit weiterem Ausbau der Schleimhaut',
    ],
    'Der Zyklus beginnt mit der Blutung. Danach reift ein Eibläschen heran, es kommt zum Eisprung, und der Körper bereitet sich auf eine mögliche Schwangerschaft vor.',
    'Der Zyklus wird vom ersten Tag der Blutung an gezählt. Er läuft bei jeder Frau etwas anders ab und verändert sich im Laufe des Lebens.',
  ),
  zy.match(
    'hormone',
    'Ordne jedem Hormon seine Wirkung zu. Eine Wirkung bleibt übrig.',
    ['FSH', 'LH', 'Östrogen', 'Progesteron'],
    [
      'Fördert die Reifung der Eibläschen im Eierstock',
      'Löst den Eisprung aus',
      'Lässt die Gebärmutterschleimhaut wachsen',
      'Hält die Schleimhaut für eine mögliche Einnistung bereit',
    ],
    'Senkt den Blutzuckerspiegel',
    'Der Zyklus wird von Hormonen der Hirnanhangsdrüse und der Eierstöcke gemeinsam gesteuert. Sie beeinflussen sich gegenseitig in einem Regelkreis.',
    'Die Hirnanhangsdrüse hängt unter dem Zwischenhirn und gibt Steuerhormone ins Blut ab. Die Eierstöcke antworten ihrerseits mit eigenen Hormonen.',
  ),
  zy.cause(
    'folgen',
    'Welche Folge hat die Veränderung im Zyklus? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Der LH-Spiegel steigt kurzzeitig stark an', 'Das reife Eibläschen platzt, der Eisprung erfolgt'],
      ['Die Eizelle wird nicht befruchtet', 'Der Gelbkörper bildet sich zurück'],
      ['Der Progesteronspiegel sinkt stark ab', 'Die Gebärmutterschleimhaut wird abgestoßen'],
    ],
    ['Es entstehen neue Eizellen im Eierstock'],
    'Die Vorgänge im Zyklus folgen aufeinander: Ein Hormonsignal löst jeweils den nächsten Schritt aus. Ohne Befruchtung endet der Zyklus mit der Blutung.',
    'Der Zyklus ist ein Kreislauf, in dem das Ende einer Phase der Auslöser der nächsten ist. Eine Schwangerschaft unterbricht diesen Kreislauf.',
  ),
  zy.img(
    'bild-vorgaenge',
    'Im Bild sind drei Stellen markiert. Ordne den Stellen die Vorgänge zu, die dort im Zyklus stattfinden können. Ein Vorgang gehört nicht dazu.',
    FEMALE_ASSET,
    ['eierstock', 'eileiter', 'gebaermutter'],
    ['Geburt'],
    'Die drei Stellen liegen entlang des Weges der Eizelle. Jeder dieser Orte hat im Zyklus eine eigene Aufgabe.',
    'Die einzelnen Schritte vom Eisprung bis zur Einnistung finden an verschiedenen Orten statt. Zwischen ihnen vergehen mehrere Tage.',
    ['Eisprung', 'Befruchtung', 'Einnistung'],
  ),
  zy.calc(
    'eisprung-tag',
    'In dieser Aufgabe gilt: Zwischen dem Eisprung und der nächsten Blutung liegen immer 14 Tage. Eine Frau hat einen Zyklus von 30 Tagen. An welchem Zyklustag findet der Eisprung statt (Tag 1 = erster Tag der Blutung)?',
    16,
    '',
    '30 − 14 = 16',
    'Man zählt von der nächsten Blutung 14 Tage zurück. Der Eisprung liegt deshalb bei einem längeren Zyklus später.',
    'Die Zeit nach dem Eisprung ist bei den meisten Frauen ziemlich konstant. Unterschiede in der Zykluslänge entstehen fast nur in der ersten Hälfte.',
  ),
  zy.calc(
    'fruchtbar',
    'In dieser Aufgabe gilt: Eine Eizelle ist nach dem Eisprung etwa 1 Tag befruchtungsfähig, Spermien überleben im weiblichen Körper bis zu 5 Tage. Wie viele Tage lang kann in einem Zyklus eine Befruchtung möglich sein?',
    6,
    'Tage',
    '5 + 1 = 6',
    'Spermien, die schon vor dem Eisprung ankommen, können auf die Eizelle warten. Man addiert diese Zeit zu der Lebensdauer der Eizelle.',
    'Der Zeitraum der Fruchtbarkeit ist daher viel länger als der Eisprung selbst. Das erschwert die Berechnung der fruchtbaren Tage.',
  ),
  zy.text(
    'eisprung',
    'Wie nennt man den Vorgang, bei dem die reife Eizelle den Eierstock verlässt?',
    ['Eisprung', 'Ovulation'],
    'Eisprung',
    'Die Eizelle wird vom Fransentrichter des Eileiters aufgefangen. Dort bleibt sie etwa einen Tag lang befruchtungsfähig.',
    'In den meisten Zyklen reift nur eine einzige Eizelle bis zu diesem Schritt heran. Sie liegt in einem Bläschen, das während der Reifung wächst.',
  ),
  zy.text(
    'menstruation',
    'Wie nennt man die monatliche Blutung, bei der die Gebärmutterschleimhaut abgestoßen wird?',
    ['Menstruation', 'Regelblutung', 'Periode', 'Monatsblutung', 'Regel'],
    'Menstruation',
    'Die Blutung dauert meist drei bis sieben Tage. Mit ihrem ersten Tag beginnt ein neuer Zyklus.',
    'Die erste Blutung eines Mädchens zeigt, dass der Zyklus begonnen hat. Sie tritt im Mittel mit etwa 12 bis 13 Jahren auf.',
  ),
  zy.mc(
    'hypophyse',
    'In welchem Organ werden die Hormone FSH und LH gebildet, die den Zyklus steuern?',
    'In der Hirnanhangsdrüse',
    ['In den beiden Eierstöcken', 'In der Schilddrüse am Hals', 'In der Gebärmutter selbst'],
    'FSH und LH sind Steuerhormone des Gehirns. Sie wirken auf die Eierstöcke, die darauf mit eigenen Hormonen antworten.',
    'Das gesuchte Organ ist nur etwa so groß wie eine Kirsche. Es wird vom Zwischenhirn gesteuert und regelt viele andere Hormondrüsen mit.',
  ),
  zy.mc(
    'gelbkoerper',
    'Was entsteht nach dem Eisprung aus dem leeren Eibläschen und bildet Hormone?',
    'Der Gelbkörper',
    ['Die Plazenta', 'Die Zygote', 'Der Eileiter'],
    'Der Gelbkörper bleibt im Eierstock zurück und produziert in der zweiten Zyklushälfte Hormone. Ohne Schwangerschaft verkümmert er nach etwa zwei Wochen.',
    'Ihr Name geht auf die gelbliche Farbe zurück, die diese Struktur im Eierstock zeigt. Sie arbeitet nur zeitweise.',
  ),
  zy.mc(
    'zykluslaenge',
    'Wie lang ist ein Menstruationszyklus bei den meisten Frauen?',
    'Meist zwischen 25 und 35 Tagen',
    ['Immer genau 28 Tage lang', 'Meist nur 5 bis 7 Tage lang', 'Meist 50 bis 60 Tage lang'],
    'Die Zykluslänge schwankt von Frau zu Frau und auch bei derselben Frau von Monat zu Monat. Besonders in den ersten Jahren nach der ersten Blutung ist der Zyklus oft unregelmäßig.',
    'Stress, Krankheit, Gewichtsschwankungen und Reisen können den Zyklus verschieben. Kleine Abweichungen sind daher ganz normal.',
  ),
  zy.classify(
    'vor-nach-eisprung',
    'Ordne zu: Was geschieht vor und was nach dem Eisprung?',
    ['Vor dem Eisprung', 'Nach dem Eisprung'],
    [
      ['Ein Eibläschen reift heran', 0],
      ['Die Östrogene steigen stark an', 0],
      ['Der Gelbkörper bildet Progesteron', 1],
      ['Die Aufwachtemperatur ist erhöht', 1],
      ['Der LH-Gipfel tritt auf', 0],
      ['Der Progesteronspiegel erreicht sein Maximum', 1],
    ],
    'Vor dem Eisprung dominieren Reifung des Eibläschens und Östrogene. Danach bestimmt der Gelbkörper mit seinem Hormon das Geschehen.',
    'Der Eisprung teilt den Zyklus in zwei unterschiedliche Hälften. Die erste Hälfte ist in ihrer Länge variabler als die zweite.',
  ),
  zy.cloze(
    'gelbkoerper-luecke',
    'Ergänze den Satz zur zweiten Zyklushälfte.',
    'Der Gelbkörper bildet das Hormon ___, das die ___ der Gebärmutter für eine mögliche Einnistung bereithält.',
    [['Progesteron'], ['Schleimhaut', 'Gebärmutterschleimhaut']],
    'Wird die Eizelle nicht befruchtet, geht der Gelbkörper zugrunde. Der Hormonspiegel fällt und die Schleimhaut wird abgestoßen.',
    'Kommt es zu einer Schwangerschaft, bleibt dagegen der Hormonspiegel hoch. Die Regelblutung bleibt dann aus.',
  ),
)

// ═══ Sexuelle Vielfalt, Konsens und Schutz (leeres Thema, neu gebaut) ═════════════════════════════
const vi = bank('vielfalt', 'Bundeszentrale für gesundheitliche Aufklärung: Sexualaufklärung', 'https://www.sexualaufklaerung.de')

const VIELFALT = gen(
  vi.classify(
    'orientierung-identitaet',
    'Unterscheide: Welche Begriffe beschreiben die sexuelle Orientierung, welche die Geschlechtsidentität?',
    ['Sexuelle Orientierung', 'Geschlechtsidentität'],
    [
      ['Heterosexuell', 0],
      ['Homosexuell', 0],
      ['Bisexuell', 0],
      ['Transgender', 1],
      ['Cisgender', 1],
      ['Nichtbinär', 1],
    ],
    'Die sexuelle Orientierung beschreibt, zu wem sich ein Mensch hingezogen fühlt. Die Geschlechtsidentität beschreibt, als welches Geschlecht sich ein Mensch erlebt.',
    'Beide Begriffe werden im Alltag oft verwechselt, bezeichnen aber verschiedene Dinge. Man kann sie nicht auseinander ableiten.',
  ),
  vi.match(
    'begriffe',
    'Ordne jeden Begriff seiner Bedeutung zu. Eine Bedeutung bleibt übrig.',
    ['Heterosexualität', 'Homosexualität', 'Bisexualität', 'Transgender'],
    [
      'Anziehung zu Menschen des anderen Geschlechts',
      'Anziehung zu Menschen des gleichen Geschlechts',
      'Anziehung zu Menschen mehrerer Geschlechter',
      'Das erlebte Geschlecht weicht vom bei der Geburt eingetragenen ab',
    ],
    'Fehlen aller körperlichen Geschlechtsmerkmale',
    'Menschen unterscheiden sich in ihren Gefühlen und Beziehungen. Diese Vielfalt gehört zur Normalität einer Gesellschaft.',
    'Begriffe sind Hilfsmittel, um Unterschiede zu beschreiben. Sie sollen niemanden in eine Schublade stecken.',
  ),
  vi.mc(
    'intergeschlechtlich',
    'Was bedeutet es, wenn ein Mensch intergeschlechtlich (intersexuell) ist?',
    'Körperliche Merkmale sind nicht eindeutig männlich oder weiblich',
    [
      'Er hat sein Geschlecht selbst gewählt und geändert',
      'Er hat überhaupt keine Geschlechtshormone im Körper',
      'Er fühlt sich zu beiden Geschlechtern hingezogen',
    ],
    'Intergeschlechtlichkeit bezeichnet angeborene Variationen der körperlichen Merkmale, etwa bei Chromosomen, Hormonen oder Geschlechtsorganen. Es handelt sich dabei um eine natürliche Variation und nicht um eine Entscheidung.',
    'Die Vielfalt der körperlichen Merkmale ist größer, als es die Einteilung in zwei Gruppen vermuten lässt. Für intergeschlechtliche Menschen gibt es in Deutschland eigene Beratungsangebote.',
  ),
  vi.classify(
    'mythos-fakt',
    'Prüfe die Aussagen: Welche sind nach heutigem Wissensstand richtig, welche nicht?',
    ['Stimmt', 'Stimmt nicht'],
    [
      ['Homosexualität ist keine Krankheit', 0],
      ['Sexuelle Orientierung lässt sich durch eine Therapie ändern', 1],
      ['Transgender zu sein ist eine Modeerscheinung', 1],
      ['Intergeschlechtliche Menschen gibt es zu allen Zeiten', 0],
    ],
    'Medizinische Fachgesellschaften stufen weder Homosexualität noch Transgeschlechtlichkeit als Krankheit ein. Versuche, die Orientierung zu ändern, gelten als unwirksam und schädlich.',
    'Vorurteile halten sich oft über viele Jahre, obwohl sie wissenschaftlich widerlegt sind. Wer Aussagen überprüft, schützt sich und andere vor Fehlinformationen.',
  ),
  vi.multi(
    'konsens',
    'Woran erkennt man, dass eine echte Zustimmung (Konsens) vorliegt? Wähle alle zutreffenden Antworten.',
    [
      'Sie wird freiwillig und ohne Druck gegeben',
      'Sie wird ausdrücklich ausgesprochen oder deutlich gezeigt',
      'Sie kann jederzeit zurückgenommen werden',
    ],
    ['Wer schweigt, stimmt automatisch zu', 'Eine einmal gegebene Zustimmung gilt für immer'],
    'Zustimmung muss für die jeweilige Situation gegeben sein und darf nicht erzwungen werden. Ein Nein oder Zögern ist immer zu respektieren.',
    'Konsens bedeutet, dass alle Beteiligten wirklich einverstanden sind. Er schützt vor Grenzverletzungen und beruht auf gegenseitigem Respekt.',
  ),
  vi.cause(
    'online',
    'Wie reagierst du richtig auf diese Situation im Internet? Ordne zu. Eine Reaktion passt nicht.',
    [
      ['Eine unbekannte Person bittet im Chat um private Fotos von dir', 'Nicht darauf eingehen, blockieren und einer Vertrauensperson erzählen'],
      ['Jemand droht, ein privates Bild von dir zu verbreiten', 'Nicht erpressen lassen, Beweise sichern und Hilfe holen'],
      ['Ein Erwachsener schreibt, euer Kontakt müsse unbedingt geheim bleiben', 'Misstrauisch sein und mit einer Vertrauensperson sprechen'],
    ],
    ['Ihm oder ihr das Passwort geben, damit sie Ruhe geben'],
    'Im Internet weiß man nie sicher, wer hinter einem Profil steckt. Wer Druck ausübt oder Geheimhaltung verlangt, handelt unseriös.',
    'Bilder, die einmal verschickt wurden, lassen sich kaum zurückholen. Deshalb sollte man gut überlegen, was man von sich preisgibt.',
  ),
  vi.classify(
    'geheimnisse',
    'Ordne zu: Welche Geheimnisse sind in Ordnung, welche solltest du einer Vertrauensperson erzählen?',
    ['Schönes Geheimnis, das man für sich behalten darf', 'Geheimnis, das man weitererzählen sollte'],
    [
      ['Die Vorbereitung einer Überraschungsparty', 0],
      ['Ein Geschenk für die beste Freundin', 0],
      ['Jemand verlangt, dass du unangenehme Berührungen verschweigst', 1],
      ['Eine Person droht dir, wenn du etwas verrätst', 1],
    ],
    'Gute Geheimnisse machen Freude und werden irgendwann aufgelöst. Schlechte Geheimnisse bereiten Angst oder Unbehagen.',
    'Kinder und Jugendliche haben ein Recht darauf, geschützt zu werden. Wer sich Hilfe holt, handelt richtig und verrät niemanden.',
  ),
  vi.mc(
    'schutzalter',
    'Was gilt in Deutschland für sexuelle Handlungen von Erwachsenen mit Kindern unter 14 Jahren?',
    'Sie sind strafbar, auch wenn das Kind scheinbar zustimmt',
    [
      'Sie sind erlaubt, wenn die Eltern zustimmen',
      'Sie sind nur strafbar, wenn das Kind Nein sagt',
      'Sie sind erlaubt, wenn sich beide gut kennen',
    ],
    'Das Gesetz schützt Kinder, weil sie die Folgen noch nicht überblicken können. Die Verantwortung liegt immer bei der erwachsenen Person.',
    'Die Altersgrenze von 14 Jahren dient dem Schutz der Entwicklung von Kindern. Für ältere Jugendliche gelten weitere Schutzvorschriften.',
  ),
  vi.text(
    'kinder-jugendtelefon',
    'Unter welcher kostenlosen Nummer ist das Kinder- und Jugendtelefon „Nummer gegen Kummer“ erreichbar (nur Ziffern)?',
    ['116111', '116 111'],
    '116 111',
    'Das Telefon ist für Kinder und Jugendliche anonym und kostenlos. Geschulte Berater hören zu und helfen bei Sorgen jeder Art.',
    'Solche Hilfsangebote gibt es auch als Chat im Internet. Man muss dort weder Namen noch Probleme im Voraus erklären.',
  ),
  vi.mc(
    'medien',
    'Wie solltest du Darstellungen von Sexualität in Filmen, Videos und sozialen Medien einordnen?',
    'Viele Darstellungen sind übertrieben oder gestellt',
    [
      'Sie zeigen genau, wie Beziehungen im Alltag verlaufen',
      'Sie sind immer sachlich und aufklärend für Jugendliche',
      'Sie werden vor der Veröffentlichung auf Richtigkeit geprüft',
    ],
    'Medien wollen Aufmerksamkeit erzeugen und überzeichnen deshalb oft. Als Vorbild für das eigene Verhalten sind sie ungeeignet.',
    'Besonders in sozialen Netzwerken werden Bilder bearbeitet und Rollen inszeniert. Wer das weiß, vergleicht sich weniger mit unrealistischen Idealen.',
  ),
  vi.multi(
    'warnzeichen',
    'Woran erkennst du, dass du einer Information in sozialen Medien misstrauen solltest? Wähle alle Warnzeichen.',
    [
      'Es wird keine Quelle genannt',
      'Der Beitrag setzt auf Empörung oder Panikmache',
      'Fachstellen widersprechen der Aussage',
    ],
    ['Der Beitrag nennt Studien mit genauer Fundstelle', 'Eine Beratungsstelle verlinkt den Beitrag'],
    'Verlässliche Informationen lassen sich überprüfen. Beiträge, die vor allem starke Gefühle auslösen wollen, sollte man besonders kritisch ansehen.',
    'Meinungen entstehen heute oft durch Bilder und Kurzvideos. Wer mehrere unabhängige Quellen vergleicht, bildet sich ein besseres Urteil.',
  ),
  vi.classify(
    'respekt',
    'Ordne zu: Was ist respektvoll, was verletzt Grenzen?',
    ['Respektvoll', 'Grenzverletzend'],
    [
      ['Vor einer Umarmung fragen, ob sie erwünscht ist', 0],
      ['Ein Nein sofort akzeptieren', 0],
      ['Jemanden immer wieder bedrängen, bis er nachgibt', 1],
      ['Ein privates Foto ohne Erlaubnis weiterschicken', 1],
      ['Jemanden wegen seiner Orientierung beleidigen', 1],
      ['Verschiedene Lebensweisen akzeptieren', 0],
    ],
    'Respekt zeigt sich darin, die Entscheidungen anderer zu achten. Grenzverletzungen beginnen oft schon mit scheinbar kleinen Handlungen.',
    'Jeder Mensch hat eigene Grenzen, die sich von denen anderer unterscheiden. Diese Grenzen dürfen niemandem erklärt oder gerechtfertigt werden.',
  ),
  vi.cloze(
    'identitaet-luecke',
    'Ergänze den Satz zur Geschlechtsidentität.',
    'Wenn sich ein Mensch nicht mit dem bei der Geburt eingetragenen Geschlecht identifiziert, spricht man von ___.',
    [['Transgender', 'Transidentität', 'trans', 'Transsexualität']],
    'Die Geschlechtsidentität ist das innere Wissen, welchem Geschlecht man angehört. Sie unterscheidet sich von körperlichen Merkmalen und von der sexuellen Orientierung.',
    'Viele Menschen erkennen früh, andere erst später, wer sie sind. Respekt gegenüber dem selbstgewählten Namen und den Pronomen ist ein Zeichen von Achtung.',
  ),
  vi.text(
    'divers',
    'Seit 2018 gibt es in Deutschland neben „männlich“ und „weiblich“ eine weitere Möglichkeit für den Geschlechtseintrag im Geburtenregister. Wie lautet sie?',
    ['divers'],
    'divers',
    'Der Gesetzgeber reagierte damit auf ein Urteil des Bundesverfassungsgerichts. Es hatte entschieden, dass die Einteilung in nur zwei Gruppen nicht ausreicht.',
    'Der Eintrag steht Menschen offen, deren Geschlechtsmerkmale sich nicht eindeutig zuordnen lassen. Das Gesetz erkennt damit die Vielfalt der Geschlechter an.',
  ),
  vi.cause(
    'wirkung-respekt',
    'Welche Wirkung hat das Verhalten? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Beleidigende Kommentare über Mitschüler', 'Betroffene können sich zurückziehen und seelisch leiden'],
      ['Sachliche Aufklärung im Unterricht', 'Vorurteile werden abgebaut, Verständnis wächst'],
      ['Sich einer Vertrauensperson anvertrauen', 'Hilfe und Unterstützung können organisiert werden'],
    ],
    ['Das Problem löst sich dadurch ganz von allein'],
    'Worte und Verhalten wirken auf andere Menschen. Offene Gespräche und Hilfsangebote können Belastungen verringern.',
    'Mobbing ist in der Schule und im Netz ein ernstes Problem. Wer es bemerkt, sollte nicht wegsehen, sondern eine Lehrkraft oder Vertrauensperson ansprechen.',
  ),
  vi.text(
    'identitaet',
    'Wie nennt man das innere Wissen eines Menschen, welchem Geschlecht er oder sie sich zugehörig fühlt?',
    ['Geschlechtsidentität', 'Geschlechtliche Identität', 'Geschlechtsidentitaet'],
    'Geschlechtsidentität',
    'Dieses Wissen entwickelt sich im Laufe der Kindheit und Jugend. Es muss nicht mit körperlichen Merkmalen übereinstimmen.',
    'Zur Persönlichkeit gehören neben den Gefühlen auch das Selbstbild und die Rolle in der Gesellschaft. Alles zusammen macht die Persönlichkeit aus.',
  ),
)

// ═══ Schwangerschaft, Geburt und Verantwortung (leeres Thema, neu gebaut) ═══════════════════════
const sg = bank('schwangerschaft', 'Wikipedia: Schwangerschaft', 'https://de.wikipedia.org/wiki/Schwangerschaft')

const SCHWANGERSCHAFT = gen(
  sg.classify(
    'austausch',
    'Zwischen Mutter und Kind werden über die Plazenta Stoffe ausgetauscht. In welche Richtung wandern diese Stoffe?',
    ['Von der Mutter zum Kind', 'Vom Kind zur Mutter'],
    [
      ['Sauerstoff', 0],
      ['Nährstoffe', 0],
      ['Kohlenstoffdioxid', 1],
      ['Harnstoff als Abfallstoff', 1],
      ['Abwehrstoffe (Antikörper)', 0],
      ['Alkohol', 0],
    ],
    'Die Plazenta versorgt das Kind und entsorgt seine Abfallstoffe. Auch schädliche Stoffe wie Alkohol können sie leider ungehindert passieren.',
    'Das Blut von Mutter und Kind vermischt sich nicht. Der Austausch findet über sehr dünne Gefäßwände in der Plazenta statt.',
  ),
  sg.sort(
    'geburt-phasen',
    'Ordne die Phasen der Geburt in der richtigen Reihenfolge.',
    [
      'Eröffnungsphase: Wehen öffnen den Muttermund',
      'Austreibungsphase: Das Kind wird geboren',
      'Nachgeburtsphase: Der Mutterkuchen wird ausgestoßen',
    ],
    'Zuerst öffnet sich durch die Wehen der Muttermund. Danach wird das Kind geboren, und schließlich löst sich auch die Plazenta.',
    'Die Dauer einer Geburt ist sehr unterschiedlich und hängt vom Einzelfall ab. Bei einer ersten Geburt dauert sie oft länger als bei weiteren.',
  ),
  sg.sort(
    'verlauf',
    'Ordne die Stationen der Schwangerschaft in zeitlicher Reihenfolge.',
    [
      'Befruchtung der Eizelle im Eileiter',
      'Einnistung in der Gebärmutterschleimhaut',
      'Anlage der Organe',
      'Wachstum und Ausreifung',
      'Geburt',
    ],
    'Die Schwangerschaft beginnt mit der Befruchtung und endet mit der Geburt. Dazwischen liegen mehrere Entwicklungsabschnitte.',
    'Die Entwicklung verläuft in einer festen Reihenfolge, die vom Erbgut gesteuert wird. Störungen in frühen Abschnitten haben besonders große Folgen.',
  ),
  sg.mc(
    'nabelschnur',
    'Welche Aufgabe hat die Nabelschnur?',
    'Sie verbindet das Kind mit der Plazenta',
    [
      'Sie polstert das Kind gegen Stöße',
      'Sie bildet Hormone für die Geburt',
      'Sie versorgt das Kind mit Muttermilch',
    ],
    'In der Nabelschnur verlaufen Blutgefäße des Kindes. Über sie gelangen Sauerstoff und Nährstoffe zum Kind und Abfallstoffe von ihm weg.',
    'Nach der Geburt wird die Nabelschnur durchtrennt. Dies ist schmerzfrei, weil sie keine Nerven enthält.',
  ),
  sg.match(
    'schutzorgane',
    'Ordne die Strukturen ihrer Aufgabe zu. Eine Aufgabe bleibt übrig.',
    ['Fruchtwasser', 'Plazenta', 'Nabelschnur', 'Fruchtblase'],
    [
      'Polstert das Kind und hält die Umgebung gleichmäßig warm',
      'Ort des Stoffaustauschs zwischen Mutter und Kind',
      'Verbindung zwischen Kind und dem Austauschorgan',
      'Dünne Hülle, die das Kind und die Flüssigkeit umgibt',
    ],
    'Bildet die Milch für die Ernährung nach der Geburt',
    'Das Kind wächst in einer geschützten Umgebung heran. Mehrere Strukturen sorgen dafür, dass es versorgt und vor Stößen geschützt ist.',
    'Das Kind schwimmt im Mutterleib in einer Flüssigkeit und kann sich dort frei bewegen. Mütter spüren diese Bewegungen etwa ab dem fünften Monat.',
  ),
  sg.cause(
    'risiken',
    'Welche Folge kann das Verhalten in der Schwangerschaft für das Kind haben? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Alkohol in der Schwangerschaft', 'Schäden an Gehirn und Organen des Kindes möglich'],
      ['Rauchen in der Schwangerschaft', 'Das Kind wächst schlechter und ist bei der Geburt oft zu leicht'],
      ['Zu wenig Folsäure in der Nahrung', 'Fehlbildungen von Rückenmark und Gehirn werden wahrscheinlicher'],
    ],
    ['Das Kind kann dadurch mehr Sauerstoff aufnehmen'],
    'Viele Stoffe aus dem Blut der Mutter erreichen das Kind. Deshalb ist das Verhalten der Mutter besonders wichtig.',
    'Ärztinnen und Ärzte empfehlen, Alkohol und Zigaretten in der Schwangerschaft völlig zu meiden. Auch viele Medikamente dürfen nur nach Rücksprache eingenommen werden.',
  ),
  sg.multi(
    'vorsorge',
    'Was gehört zur Vorsorge in der Schwangerschaft? Wähle alle zutreffenden Antworten.',
    [
      'Regelmäßige Untersuchungen bei Frauenärztin oder Hebamme',
      'Ultraschalluntersuchungen zur Kontrolle der Entwicklung',
      'Kontrolle von Blutdruck und Gewicht',
    ],
    ['Verzicht auf jede Bewegung', 'Einnahme beliebiger Medikamente nach eigener Wahl'],
    'Die Vorsorge dient dazu, Probleme früh zu erkennen und zu behandeln. Sie ist in Deutschland für Schwangere kostenlos.',
    'Im Mutterpass werden alle Untersuchungsergebnisse eingetragen. Er begleitet die Schwangere bis zur Geburt.',
  ),
  sg.calc(
    'wochen-restzeit',
    'In dieser Aufgabe gilt: Eine Schwangerschaft dauert, von der letzten Regelblutung an gerechnet, 40 Wochen. Bei einer Frau sind 14 Wochen vergangen. Wie viele Wochen fehlen noch bis zum errechneten Termin?',
    26,
    'Wochen',
    '40 − 14 = 26',
    'Man zieht die bereits vergangenen Wochen von der Gesamtdauer ab. Der Rest ist die verbleibende Zeit bis zum errechneten Termin.',
    'Die Zählung beginnt am ersten Tag der letzten Regelblutung, nicht bei der Befruchtung. Der Unterschied beträgt etwa zwei Wochen.',
  ),
  sg.calc(
    'gewichtszunahme',
    'In dieser Aufgabe wiegt ein Kind 2,1 kg und nimmt in den letzten 7 Wochen vor der Geburt 1,4 kg zu. Wie viel nimmt es im Mittel pro Woche zu (in kg)?',
    0.2,
    'kg',
    '1,4 kg : 7 = 0,2 kg',
    'Man teilt die Gesamtzunahme durch die Zahl der Wochen. So erhält man den durchschnittlichen Wert pro Woche.',
    'In den letzten Wochen vor der Geburt legt das Kind besonders schnell Gewicht zu. Es baut dabei Fettreserven auf.',
  ),
  sg.text(
    'plazenta',
    'Wie heißt das Organ, das sich nur in der Schwangerschaft bildet und über das Mutter und Kind Stoffe austauschen?',
    ['Plazenta', 'Mutterkuchen'],
    'Plazenta',
    'Es wächst an der Wand der Gebärmutter und wird nach der Geburt ausgestoßen. Es wiegt bei der Geburt etwa einen halben Kilogramm.',
    'Dieses Organ erfüllt gleichzeitig mehrere Aufgaben: Es versorgt, entsorgt und bildet Hormone. Es wird oft als Mittler zwischen zwei Blutkreisläufen beschrieben.',
  ),
  sg.text(
    'wehen',
    'Wie nennt man die rhythmischen Zusammenziehungen der Gebärmuttermuskulatur bei der Geburt?',
    ['Wehen', 'Geburtswehen'],
    'Wehen',
    'Die Muskelbewegungen öffnen den Muttermund und drücken das Kind in Richtung Geburtsweg. Zu Beginn kommen sie in großen Abständen und werden später häufiger.',
    'Die Gebärmutter besteht großenteils aus Muskulatur. Sie kann sich während der Schwangerschaft stark dehnen und bei der Geburt kräftig zusammenziehen.',
  ),
  sg.mc(
    'kaiserschnitt',
    'Was versteht man unter einem Kaiserschnitt?',
    'Eine Geburt durch einen Schnitt in der Bauchdecke',
    [
      'Das Durchtrennen der Nabelschnur nach der Geburt',
      'Eine Geburt, die vor der 20. Woche stattfindet',
      'Ein Eingriff, um die Plazenta zu untersuchen',
    ],
    'Ein Kaiserschnitt wird bei Komplikationen oder aus medizinischen Gründen durchgeführt. Mutter und Kind werden dabei ärztlich überwacht.',
    'Etwa jedes dritte Kind in Deutschland kommt auf diesem Weg zur Welt. Die Entscheidung dafür trifft das Ärzteteam gemeinsam mit den Eltern.',
  ),
  sg.mc(
    'muttermilch',
    'Welchen Vorteil hat Muttermilch für ein Neugeborenes?',
    'Sie enthält passende Nährstoffe und Abwehrstoffe',
    [
      'Sie enthält keine Abwehrstoffe und ist deshalb leicht verdaulich',
      'Sie ersetzt später jede feste Nahrung',
      'Sie ist ein Hormon, das die Geburt auslöst',
    ],
    'Die Zusammensetzung der Milch passt sich dem Alter des Kindes an. Stillen fördert zudem die Bindung zwischen Mutter und Kind.',
    'Wenn Stillen nicht möglich ist, gibt es speziell hergestellte Säuglingsnahrung. Auch damit kann sich ein Kind gesund entwickeln.',
  ),
  sg.classify(
    'foerderlich',
    'Ordne zu: Was fördert eine gesunde Schwangerschaft, was kann dem Kind schaden?',
    ['Förderlich', 'Schädlich'],
    [
      ['Folsäurereiche Ernährung', 0],
      ['Alkohol trinken', 1],
      ['Rauchen', 1],
      ['Regelmäßige Vorsorgeuntersuchungen', 0],
      ['Rohes Fleisch essen', 1],
      ['Ausreichend Schlaf und leichte Bewegung', 0],
    ],
    'Schwangere können durch ihr Verhalten viel für die Gesundheit des Kindes tun. Rohes Fleisch kann Erreger enthalten, die für das Ungeborene gefährlich sind.',
    'Schon vor der Schwangerschaft ist ein guter Gesundheitszustand von Vorteil. Auch der Impfschutz sollte rechtzeitig überprüft werden.',
  ),
  sg.cause(
    'geburt-folgen',
    'Welche Folge hat das jeweilige Ereignis bei und nach der Geburt? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die Wehen setzen ein', 'Der Muttermund öffnet sich, das Kind wird nach unten gedrückt'],
      ['Die Nabelschnur wird durchtrennt', 'Das Kind ist nicht mehr über die Plazenta versorgt'],
      ['Das Kind macht den ersten Atemzug', 'Die Lungen füllen sich mit Luft'],
    ],
    ['Das Fruchtwasser wird neu gebildet'],
    'Bei der Geburt müssen sich viele Körperfunktionen innerhalb kurzer Zeit umstellen. Die Versorgung des Kindes wechselt vollständig.',
    'Vor der Geburt sind die Atemwege mit Flüssigkeit gefüllt. Sie wird nach der Geburt rasch abtransportiert und ersetzt.',
  ),
  sg.curve(
    'fetus-gewicht',
    'Ein Kind wiegt zu Beginn der Fetalzeit nur wenige Gramm. Sein Gewicht nimmt gegen Ende der Schwangerschaft sehr stark zu.',
    {
      question:
        'Zeichne die Gewichtszunahme eines Kindes im Mutterleib von der 8. bis zur 40. Schwangerschaftswoche. In dieser Aufgabe wiegt das Kind bei der Geburt in der 40. Woche etwa 3400 g, in der 20. Woche etwa 300 g.',
      xAxis: { min: 8, max: 40, step: 4, label: 'Schwangerschaftswoche' },
      yAxis: { min: 0, max: 4000, step: 500, label: 'Gewicht in g' },
      sample: [
        [8, 1], [12, 15], [16, 100], [20, 300], [24, 600], [28, 1100],
        [32, 1800], [36, 2700], [40, 3400],
      ],
      features: [
        { type: 'startsAt', y: 0, tol: 350 },
        { type: 'monotonic', dir: 'increasing', from: 8, to: 40, minChange: 2800 },
        { type: 'passesThrough', x: 20, y: 300, tolY: 450 },
        { type: 'endsAt', y: 3400, tol: 450 },
      ],
      solution: 'Eine immer steiler ansteigende Kurve von nahezu 0 g auf etwa 3400 g in der 40. Woche.',
      explanation: 'Zuerst wächst das Kind langsam, später immer schneller. Die größte Zunahme liegt in den letzten Wochen vor der Geburt.',
    },
  ),
)

// ═══ Sexuell übertragbare Krankheiten (leeres Thema, neu gebaut) ═════════════════════════════════
const st = bank('sti', 'Wikipedia: Sexuell übertragbare Erkrankung', 'https://de.wikipedia.org/wiki/Sexuell_%C3%BCbertragbare_Erkrankung')

const STI = gen(
  st.classify(
    'erreger',
    'Welche Art von Erreger löst die Krankheit aus? Ordne zu.',
    ['Viren', 'Bakterien', 'Pilze'],
    [
      ['HIV (Immunschwäche)', 0],
      ['Hepatitis B', 0],
      ['Gonorrhö (Tripper)', 1],
      ['Syphilis', 1],
      ['Chlamydien-Infektion', 1],
      ['Scheidenpilz durch Candida', 2],
    ],
    'Viren, Bakterien und Pilze lösen verschiedene Infektionen aus. Die Art des Erregers entscheidet über die Behandlung.',
    'Erreger sind winzige Lebewesen oder Viren, die den Körper befallen. Sie unterscheiden sich in Aufbau und Vermehrung grundlegend voneinander.',
  ),
  st.match(
    'krankheiten',
    'Ordne die Krankheit ihrer Beschreibung zu. Eine Beschreibung bleibt übrig.',
    ['AIDS', 'Hepatitis B', 'Gonorrhö', 'Syphilis'],
    [
      'Spätstadium einer Infektion, bei dem das Immunsystem stark geschwächt ist',
      'Entzündung der Leber durch Viren, gegen die es eine Impfung gibt',
      'Bakterielle Infektion, die unter anderem Ausfluss und Schmerzen beim Wasserlassen verursachen kann',
      'Bakterielle Infektion mit mehreren Stadien, die mit Antibiotika heilbar ist',
    ],
    'Durch Zecken übertragene Hirnhautentzündung',
    'Sexuell übertragbare Infektionen sind sehr unterschiedlich. Viele lassen sich gut behandeln, wenn sie früh erkannt werden.',
    'Auch ältere Krankheiten treten in Deutschland weiterhin auf. Frühe Behandlung verhindert schwere Folgen.',
  ),
  st.multi(
    'hiv-uebertragung',
    'Auf welchen Wegen kann HIV übertragen werden? Wähle alle richtigen Antworten.',
    [
      'Bei ungeschütztem Geschlechtsverkehr',
      'Über gemeinsam benutzte Spritzen',
      'Von der Mutter auf das Kind während der Geburt',
    ],
    ['Beim freundlichen Händeschütteln', 'Durch Anhusten im Klassenraum', 'Über eine gemeinsam benutzte Toilette'],
    'HIV wird nur über bestimmte Körperflüssigkeiten übertragen, nämlich Blut, Samenflüssigkeit, Scheidenflüssigkeit und Muttermilch. Im Alltag besteht keine Ansteckungsgefahr.',
    'Das Virus überlebt außerhalb des Körpers nicht lange. Deshalb sind gewöhnliche Berührungen und gemeinsam genutzte Gegenstände ungefährlich.',
  ),
  st.classify(
    'alltag-risiko',
    'Ordne zu: Besteht bei HIV im Alltag ein Ansteckungsrisiko oder nicht?',
    ['Kein Ansteckungsrisiko', 'Mögliches Ansteckungsrisiko'],
    [
      ['Umarmen und Händeschütteln', 0],
      ['Gemeinsam Geschirr benutzen', 0],
      ['Von einer Mücke gestochen werden', 0],
      ['Ungeschützter Geschlechtsverkehr mit einer infizierten Person', 1],
      ['Gemeinsam benutzte Spritzen', 1],
      ['Zusammen schwimmen gehen', 0],
    ],
    'Das Virus gelangt nur durch direkten Kontakt mit bestimmten Körperflüssigkeiten in den Körper. Gewöhnlicher Kontakt im Alltag ist ungefährlich.',
    'Wer Betroffene aus Angst meidet, handelt aus Unwissen. Gute Aufklärung beseitigt Vorurteile und hilft den Betroffenen.',
  ),
  st.mc(
    'hiv-aids',
    'Was ist der Unterschied zwischen HIV und AIDS?',
    'HIV ist das Virus, AIDS das Spätstadium der Infektion',
    [
      'HIV ist eine Bakterienart, AIDS eine Pilzinfektion',
      'HIV und AIDS sind zwei verschiedene Virenarten',
      'AIDS ist die Schutzimpfung gegen das HIV-Virus',
    ],
    'Wer HIV-positiv ist, hat nicht automatisch AIDS. Mit wirksamer Behandlung kommt es heute oft nie zum Vollbild der Erkrankung.',
    'Die Abkürzungen stammen aus dem Englischen und beschreiben eine erworbene Immunschwäche. Das Wort „erworben“ weist darauf hin, dass sie nicht angeboren ist.',
  ),
  st.mc(
    'hepatitis-impfung',
    'Welcher Schutz steht gegen Hepatitis B zur Verfügung?',
    'Eine Schutzimpfung, schon für Säuglinge empfohlen',
    [
      'Eine Kur mit Antibiotika über mehrere Wochen',
      'Eine tägliche Vitamintablette zum Frühstück',
      'Nur das Händewaschen vor dem Essen',
    ],
    'Die Impfung gibt es seit Jahrzehnten und ist gut verträglich. Sie schützt auch vor einer später möglichen Leberschädigung.',
    'Der Erreger wird über Blut und andere Körperflüssigkeiten übertragen. Er ist deutlich ansteckender als HIV.',
  ),
  st.cause(
    'schutz',
    'Wie wirkt die Maßnahme? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Verwendung eines Kondoms', 'Verringert das Risiko der Übertragung vieler Erreger'],
      ['Impfung gegen Hepatitis B', 'Das Immunsystem erkennt den Erreger frühzeitig und wehrt ihn ab'],
      ['Rechtzeitiger Test bei Verdacht', 'Eine Infektion wird früh erkannt und kann behandelt werden'],
    ],
    ['Verhindert jede Erkältung'],
    'Schutz vor Ansteckung, Impfung und Früherkennung ergänzen sich. Wer mehrere Maßnahmen nutzt, ist am besten geschützt.',
    'Viele Infektionen verlaufen anfangs ohne Beschwerden. Deshalb ist ein Test bei einem Verdacht auch ohne Symptome sinnvoll.',
  ),
  st.calc(
    'testauswertung',
    'In dieser Aufgabe werden 1250 Personen getestet, bei 50 fällt der Test positiv aus. Wie viel Prozent der Getesteten sind das?',
    4,
    '%',
    '50 : 1250 = 0,04 = 4 %',
    'Man teilt die Zahl der positiven Tests durch die Gesamtzahl und rechnet in Prozent um. Der Anteil beträgt hier 4 Prozent.',
    'Bei Reihenuntersuchungen zählt nicht nur die absolute Zahl, sondern auch der Anteil. Er erlaubt es, verschiedene Gruppen miteinander zu vergleichen.',
  ),
  st.curve(
    'helferzellen',
    'Bei einer HIV-Infektion werden bestimmte Zellen des Abwehrsystems angegriffen. Ihre Zahl im Blut gibt Auskunft darüber, wie weit die Krankheit fortgeschritten ist.',
    {
      question:
        'Zeichne vereinfacht den Verlauf der Zahl der T-Helferzellen im Blut bei einer unbehandelten HIV-Infektion über 10 Jahre. In dieser Aufgabe beginnt die Kurve bei etwa 1000 Zellen pro Mikroliter und endet bei etwa 200.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Jahre nach Ansteckung' },
      yAxis: { min: 0, max: 1200, step: 200, label: 'T-Helferzellen pro µl Blut' },
      sample: [[0, 1000], [1, 780], [2, 800], [4, 700], [6, 550], [8, 350], [10, 200]],
      features: [
        { type: 'startsAt', y: 1000, tol: 180 },
        { type: 'monotonic', dir: 'decreasing', from: 2, to: 10, minChange: 400 },
        { type: 'endsAt', y: 200, tol: 220 },
      ],
      solution: 'Die Zahl der Helferzellen sinkt über die Jahre von etwa 1000 auf etwa 200 pro Mikroliter.',
      explanation: 'HIV zerstört die Helferzellen und schwächt dadurch die Abwehr. Sinkt ihre Zahl unter einen Grenzwert, sprechen Ärzte vom Vollbild AIDS.',
    },
  ),
  st.text(
    'abkuerzung',
    'Wofür steht die Abkürzung STI?',
    [
      'sexuell übertragbare Infektion',
      'sexuell übertragbare Infektionen',
      'sexuell übertragbare Krankheit',
      'sexuell übertragbare Krankheiten',
      'sexuell übertragbare Erkrankung',
    ],
    'Sexuell übertragbare Infektion',
    'Der Begriff umfasst Infektionen, die beim Geschlechtsverkehr weitergegeben werden können. Man verwendet ihn heute statt älterer Wörter wie Geschlechtskrankheit.',
    'Die Abkürzung stammt aus dem Englischen. Im Deutschen findet man zusätzlich die Abkürzung STD für Erkrankungen.',
  ),
  st.text(
    'helferzellen-name',
    'Welche Zellen des Immunsystems befällt HIV hauptsächlich?',
    ['T-Helferzellen', 'Helferzellen', 'T-Zellen', 'T-Lymphozyten', 'CD4-Zellen'],
    'T-Helferzellen',
    'Diese Zellen koordinieren die Abwehr, indem sie anderen Abwehrzellen Signale geben. Werden sie zerstört, bricht die Abwehr zusammen.',
    'Die Abwehrzellen gehören zu den weißen Blutzellen. Sie entstehen im Knochenmark und reifen in einem Organ hinter dem Brustbein heran.',
  ),
  st.cloze(
    'pilze-luecke',
    'Ergänze den Satz zur Behandlung von Pilzinfektionen.',
    'Pilzinfektionen im Intimbereich werden mit Medikamenten behandelt, die gegen Pilze wirken, sogenannten ___.',
    [['Antimykotika', 'Antimykotikum', 'Pilzmittel']],
    'Gegen Bakterien helfen Antibiotika, gegen Pilze braucht man andere Wirkstoffe. Deshalb ist eine ärztliche Diagnose wichtig, bevor man Medikamente anwendet.',
    'Pilze vermehren sich besonders gut in feuchter, warmer Umgebung. Eine Infektion ist oft harmlos, kann aber sehr unangenehm sein.',
  ),
  st.sort(
    'hiv-verlauf',
    'Ordne die Stadien einer unbehandelten HIV-Infektion in zeitlicher Reihenfolge.',
    [
      'Ansteckung mit dem Virus',
      'Mehrere Jahre ohne deutliche Krankheitszeichen',
      'Das Immunsystem wird zunehmend geschwächt',
      'Schwere Infektionen im Vollbild der Erkrankung',
    ],
    'Nach der Ansteckung vermehrt sich das Virus lange unbemerkt. Erst wenn die Abwehr stark geschwächt ist, treten schwere Infektionen auf.',
    'Wegen der langen Zeit ohne Beschwerden wissen Betroffene oft nichts von ihrer Infektion. Dadurch können sie das Virus unbemerkt weitergeben.',
  ),
  st.multi(
    'anlaufstellen',
    'Wohin kann man sich bei einem Verdacht auf eine sexuell übertragbare Infektion wenden? Wähle alle sinnvollen Antworten.',
    [
      'Zur Hausarztpraxis oder zur Frauenarztpraxis',
      'Zum örtlichen Gesundheitsamt',
      'Zu einer Beratungsstelle wie der Aidshilfe',
    ],
    ['Abwarten, bis es von allein wieder weggeht', 'Einfach Medikamente von Bekannten nehmen'],
    'Nur nach einer Untersuchung weiß man, welche Infektion vorliegt und wie sie behandelt wird. Beratungsstellen und Gesundheitsämter arbeiten vertraulich und oft anonym.',
    'Unbehandelte Infektionen können Folgeschäden verursachen und andere anstecken. Es ist daher wichtig, nicht zu zögern.',
  ),
  st.match(
    'vorbeugung',
    'Ordne die Schutzmöglichkeit ihrem Nutzen zu. Ein Nutzen bleibt übrig.',
    ['Hepatitis-B-Impfung', 'HPV-Impfung', 'Kondom', 'Behandlung mit Antibiotika'],
    [
      'Schützt vor einer Leberentzündung durch Viren',
      'Schützt vor Viren, die unter anderem Gebärmutterhalskrebs auslösen können',
      'Verringert das Risiko vieler Ansteckungen',
      'Heilt bakterielle Infektionen wie die Syphilis',
    ],
    'Beseitigt Viren dauerhaft aus dem Körper',
    'Impfungen wirken vorbeugend, Medikamente behandeln eine bestehende Infektion. Beides ersetzt sich nicht gegenseitig.',
    'Die ständige Impfkommission empfiehlt die Impfung gegen HPV bereits im Alter von 9 bis 14 Jahren. In diesem Alter ist sie besonders wirksam.',
  ),
  st.mc(
    'behandlung-leben',
    'Was gilt heute für Menschen mit HIV, die wirksam behandelt werden?',
    'Sie können in der Regel ein weitgehend normales Leben führen',
    [
      'Sie müssen von anderen getrennt leben',
      'Sie dürfen keine Schule oder Arbeit besuchen',
      'Die Infektion ist nach wenigen Wochen vollständig geheilt',
    ],
    'Moderne Medikamente halten die Vermehrung des Virus stark in Schach. Betroffene sind dann nicht mehr dauerhaft krank.',
    'Menschen mit HIV haben ein Recht auf Teilhabe und Schutz vor Diskriminierung. Ausgrenzung ist unbegründet, da im Alltag keine Ansteckungsgefahr besteht.',
  ),
)

// ═══ Stress und Stressbewältigung (Neu) ═════════════════════════════════════════════════════
const sr = bank('stress', 'Wikipedia: Stress (Biologie)', 'https://de.wikipedia.org/wiki/Stress_(Biologie)')

const STRESS = gen(
  sr.classify(
    'stressoren',
    'Ordne die Belastungen den äußeren oder den inneren Stressoren zu.',
    ['Äußerer Stressor', 'Innerer Stressor'],
    [
      ['Lärm im Klassenzimmer', 0],
      ['Eine bevorstehende Klassenarbeit', 0],
      ['Streit mit Freunden', 0],
      ['Der eigene Anspruch, immer perfekt sein zu müssen', 1],
      ['Angst zu versagen', 1],
      ['Ständige Selbstzweifel', 1],
    ],
    'Äußere Stressoren kommen aus der Umwelt, innere entstehen in den eigenen Gedanken und Erwartungen. Beide können eine Stressreaktion auslösen.',
    'Ob etwas als Belastung erlebt wird, hängt auch von der persönlichen Bewertung ab. Dieselbe Situation wirkt auf zwei Menschen deshalb verschieden.',
  ),
  sr.cause(
    'reaktion',
    'Welche Wirkung hat die Veränderung bei einer Stressreaktion? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Adrenalin wird ausgeschüttet', 'Herzschlag und Atmung werden schneller'],
      ['Die Muskeln werden stärker durchblutet', 'Der Körper ist bereit zu Kampf oder Flucht'],
      ['Die Verdauung wird gebremst', 'Energie steht für die Muskeln bereit'],
    ],
    ['Die Körpertemperatur sinkt stark ab'],
    'Die Stressreaktion bereitet den Körper schnell auf Höchstleistung vor. Sie stammt aus einer Zeit, in der Menschen häufig kämpfen oder fliehen mussten.',
    'Die Reaktion läuft unbewusst und innerhalb von Sekunden ab. Sie wird vom vegetativen Nervensystem und von Hormonen gesteuert.',
  ),
  sr.sort(
    'ablauf',
    'Ordne den Ablauf einer Stressreaktion in der richtigen Reihenfolge.',
    [
      'Eine Belastung wird wahrgenommen',
      'Das Gehirn schlägt Alarm',
      'Stresshormone werden ausgeschüttet',
      'Herzschlag und Atmung beschleunigen sich',
      'Nach der Belastung klingt die Reaktion ab',
    ],
    'Zuerst wird der Reiz wahrgenommen, dann folgt die Alarmreaktion im Gehirn. Hormone und Nerven setzen den Körper in Bereitschaft, bis die Belastung vorbei ist.',
    'Die Stressreaktion ist ein Zusammenspiel von Nervensystem und Hormonsystem. Beide wirken zusammen, aber unterschiedlich schnell.',
  ),
  sr.curve(
    'puls',
    'Der Puls zeigt, wie stark der Körper belastet ist. Bei Aufregung reagiert er schnell, nach der Anspannung beruhigt er sich wieder.',
    {
      question:
        'Ein Schüler hat einen Ruhepuls von etwa 70 Schlägen pro Minute. In Minute 2 wird er unerwartet zu einem Vortrag aufgerufen und bleibt einige Minuten aufgeregt, danach beruhigt er sich wieder. Zeichne den Pulsverlauf für 10 Minuten.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Zeit in min' },
      yAxis: { min: 60, max: 140, step: 20, label: 'Puls in Schlägen pro min' },
      sample: [[0, 70], [1.5, 70], [2.5, 115], [3.5, 125], [5, 105], [7, 82], [10, 70]],
      features: [
        { type: 'startsAt', y: 70, tol: 9 },
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 3.5, tol: 2 },
        { type: 'endsAt', y: 72, tol: 14 },
      ],
      solution: 'Zunächst etwa 70, nach Minute 2 steiler Anstieg auf einen Höchstwert, danach langsamer Abfall auf etwa 70.',
      explanation: 'Der Alarm lässt den Puls rasch steigen. Wenn die Belastung endet, sinkt er langsam auf den Ruhewert zurück.',
    },
  ),
  sr.calc(
    'puls-berechnen',
    'Bei einer Aufregung zählt ein Schüler in 15 Sekunden 22 Pulsschläge. Wie hoch ist sein Puls pro Minute?',
    88,
    'Schläge pro Minute',
    '22 · 4 = 88',
    'Eine Minute hat vier Mal 15 Sekunden. Man multipliziert die gezählten Schläge mit vier.',
    'Der Puls lässt sich an Handgelenk oder Hals ertasten. Im Ruhezustand liegt er bei Jugendlichen meist zwischen 60 und 80 Schlägen pro Minute.',
  ),
  sr.calc(
    'schlafdefizit',
    'In dieser Aufgabe gilt: Ein Jugendlicher braucht etwa 9 Stunden Schlaf pro Nacht, schläft an 5 Schultagen aber nur 6,5 Stunden. Wie viele Stunden Schlaf fehlen ihm in diesen 5 Nächten insgesamt?',
    12.5,
    'Stunden',
    '(9 − 6,5) · 5 = 12,5',
    'Zuerst bestimmt man das Defizit pro Nacht und multipliziert es dann mit der Zahl der Nächte. So erhält man das gesamte Defizit.',
    'Während des Schlafs erholen sich Körper und Gehirn. Dauerhafter Schlafmangel macht reizbar und verschlechtert die Konzentration.',
  ),
  sr.classify(
    'eustress',
    'Ordne die Situationen dem positiven oder dem negativen Stress zu.',
    ['Positiver Stress (Eustress)', 'Negativer Stress (Disstress)'],
    [
      ['Aufregung vor einem Auftritt, die die Leistung beflügelt', 0],
      ['Vorfreude vor einem sportlichen Wettkampf', 0],
      ['Dauerhafte Überforderung ohne Erholungszeiten', 1],
      ['Ständiger Streit zu Hause', 1],
      ['Konzentrierte Anspannung vor einer gut vorbereiteten Prüfung', 0],
      ['Anhaltender Lärm in der Umgebung', 1],
    ],
    'Stress ist nicht grundsätzlich schädlich. Kurze Anspannung kann Leistung fördern, erst dauerhafte Belastung ohne Pause macht krank.',
    'Entscheidend ist, ob nach der Anspannung eine Erholung folgt. Ohne Pausen verbraucht der Körper auf Dauer zu viel Kraft.',
  ),
  sr.match(
    'hormone',
    'Ordne jedem Begriff seine Rolle bei der Stressreaktion zu. Eine Rolle bleibt übrig.',
    ['Nebenniere', 'Adrenalin', 'Cortisol', 'Zwischenhirn'],
    [
      'Hormondrüse, die Stresshormone bildet',
      'Hormon, das Herzschlag und Atmung rasch ansteigen lässt',
      'Hormon, das bei länger anhaltendem Stress Energie bereitstellt',
      'Teil des Gehirns, der die Stressreaktion in Gang setzt',
    ],
    'Drüse, die das Hormon Insulin bildet',
    'Die Stresshormone wirken über das Blut auf viele Organe gleichzeitig. Sie bleiben nur kurze Zeit wirksam, wenn die Belastung endet.',
    'Die Nebennieren sitzen wie Kappen auf den Nieren. Sie bilden Hormone, die den Körper in Alarmbereitschaft versetzen.',
  ),
  sr.multi(
    'anzeichen',
    'Welche Anzeichen können auf zu viel Stress hinweisen? Wähle alle zutreffenden Antworten.',
    [
      'Schlafprobleme in der Nacht',
      'Kopf- oder Bauchschmerzen ohne Ursache',
      'Konzentrationsschwierigkeiten im Unterricht',
      'Häufige Gereiztheit',
    ],
    ['Besonders gutes Gedächtnis bei Dauerstress', 'Auffallend ruhiger Puls trotz Anspannung'],
    'Dauerhafter Stress macht sich körperlich und seelisch bemerkbar. Die Beschwerden verschwinden meist, wenn die Belastung abnimmt.',
    'Bei anhaltenden Beschwerden sollte man ärztlichen Rat suchen. Auch Schulpsychologen und Beratungslehrer können ansprechbar sein.',
  ),
  sr.mc(
    'bewaeltigung',
    'Welches Verhalten hilft bei Schulstress langfristig am besten?',
    'Aufgaben planen und Pausen einhalten',
    [
      'Alles bis zur allerletzten Minute aufschieben',
      'Nachts durcharbeiten statt zu schlafen',
      'Sich ganz von allen Freunden zurückziehen',
    ],
    'Planung verhindert Zeitdruck, Pausen und Schlaf sorgen für Erholung. So bleibt die Belastung auf Dauer tragbar.',
    'Bewährte Strategien sind Zeitpläne, Bewegung und Gespräche mit anderen. Jeder sollte herausfinden, was ihm persönlich guttut.',
  ),
  sr.classify(
    'strategien',
    'Ordne zu: Was hilft beim Stressabbau, was verstärkt den Stress eher?',
    ['Hilft beim Stressabbau', 'Verstärkt den Stress'],
    [
      ['Ein Spaziergang an der frischen Luft', 0],
      ['Eine Atemübung', 0],
      ['Aufgaben aufschieben und dann nachts lernen', 1],
      ['Mit einer Vertrauensperson sprechen', 0],
      ['Energydrinks gegen Müdigkeit', 1],
      ['Bis spät in die Nacht am Handy sein', 1],
    ],
    'Bewegung, bewusstes Atmen und Gespräche beruhigen. Schlafmangel und aufputschende Getränke belasten den Körper zusätzlich.',
    'Auch Hobbys, Musik und Zeit in der Natur können helfen, abzuschalten. Wichtig ist, sich regelmäßig bewusste Erholungsphasen zu nehmen.',
  ),
  sr.text(
    'stressor',
    'Wie nennt man einen Reiz, der eine Stressreaktion auslöst?',
    ['Stressor', 'Stressoren'],
    'Stressor',
    'Als Auslöser kommen körperliche Belastungen, soziale Konflikte oder Leistungsanforderungen infrage. Entscheidend ist, wie die betroffene Person sie bewertet.',
    'Der Begriff wurde von einem Mediziner geprägt, der als Erster die Stressreaktion systematisch beschrieben hat. Er stammt ursprünglich aus der Werkstoffkunde, wo er eine Belastung bezeichnet.',
  ),
  sr.text(
    'adrenalin',
    'Wie heißt das Hormon, das bei einem Schreck von der Nebenniere ausgeschüttet wird und Herz und Atmung beschleunigt?',
    ['Adrenalin'],
    'Adrenalin',
    'Es wirkt innerhalb von Sekunden und bereitet den Körper auf eine schnelle Reaktion vor. Nach wenigen Minuten wird es wieder abgebaut.',
    'Dasselbe Wort wird im Alltag auch für das Gefühl bei Nervenkitzel benutzt. Der Körper reagiert auf Aufregung und Gefahr sehr ähnlich.',
  ),
  sr.cloze(
    'reaktion-luecke',
    'Ergänze den Satz zur Stressreaktion.',
    'Bei Stress schlägt das Herz ___ und die Muskeln werden stärker mit ___ versorgt.',
    [['schneller'], ['Blut', 'Sauerstoff']],
    'Mit der Stressreaktion macht der Körper mehr Energie für die Muskeln verfügbar. Dafür arbeiten andere Organe wie der Verdauungstrakt zeitweise weniger.',
    'Die Reaktion hilft bei körperlicher Gefahr, ist aber bei Prüfungen und Hausaufgaben kaum nützlich. Dann bleibt die aufgebaute Energie ungenutzt.',
  ),
  sr.mc(
    'definition',
    'Was versteht man biologisch unter Stress?',
    'Eine Reaktion des Körpers auf Belastungen',
    [
      'Eine bleibende Erkrankung des Nervensystems',
      'Eine angeborene Schwäche des Herzens',
      'Eine ständige Störung des Gedächtnisses',
    ],
    'Stress ist zunächst eine natürliche Anpassung des Körpers. Zur Krankheit wird er erst, wenn er sehr lange anhält und keine Erholung folgt.',
    'Die Stressreaktion ist bei Menschen und vielen Tieren ähnlich. Sie hat sich im Verlauf der Evolution als Überlebensvorteil entwickelt.',
  ),
  sr.cause(
    'langzeit',
    'Welche Wirkung hat das Verhalten auf den Körper? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Dauerhafter Stress ohne Erholung', 'Erschöpfung und Schlafstörungen werden wahrscheinlicher'],
      ['Regelmäßige Entspannung', 'Der Körper kann sich erholen und der Puls beruhigt sich'],
      ['Ausreichend Schlaf', 'Konzentration und Merkfähigkeit am nächsten Tag sind besser'],
    ],
    ['Die Stresshormone steigen dauerhaft immer weiter an'],
    'Der Körper braucht auf Anspannung eine Phase der Erholung. Fehlt sie, entsteht ein Ungleichgewicht.',
    'Wiederholte Belastung ohne Pause wird in den Medien oft als Burnout bezeichnet. Dahinter steckt das Fehlen von Erholungszeiten.',
  ),
)

// ═══ Erleben mit allen Sinnen (Neu) ═════════════════════════════════════════════════════════
const sn = bank('sinne', 'Wikipedia: Sinnesorgan', 'https://de.wikipedia.org/wiki/Sinnesorgan')

const SINNE = gen(
  sn.classify(
    'reizarten',
    'Ordne die Reize der passenden Reizart zu.',
    ['Chemischer Reiz', 'Optischer Reiz', 'Akustischer Reiz', 'Mechanischer Reiz'],
    [
      ['Duftstoff einer Blume', 0],
      ['Lichtblitz', 1],
      ['Pfeifton', 2],
      ['Druck eines Fingers auf der Haut', 3],
      ['Zitronensaft auf der Zunge', 0],
      ['Dämmerlicht', 1],
    ],
    'Sinneszellen sind auf eine bestimmte Reizart spezialisiert. Chemische, optische, akustische und mechanische Reize werden von unterschiedlichen Zellen erfasst.',
    'Ein Reiz ist eine Veränderung in der Umwelt, die ein Lebewesen wahrnehmen kann. Nicht jeder Reiz wird von jedem Sinnesorgan erfasst.',
  ),
  sn.match(
    'sinnesorgane',
    'Ordne jedem Sinn den Ort der Sinneszellen zu. Ein Ort bleibt übrig.',
    ['Riechen', 'Schmecken', 'Hören', 'Tasten'],
    [
      'Riechschleimhaut im oberen Teil der Nase',
      'Geschmacksknospen auf der Zunge',
      'Haarsinneszellen im Innenohr',
      'Tastkörperchen in der Haut',
    ],
    'Netzhaut im Auge',
    'Sinneszellen sitzen an ganz bestimmten Stellen im Körper. Jede Gruppe spricht nur auf ihre passende Reizart an.',
    'Beim Menschen gibt es mehrere Sinnesorgane, die zusammenarbeiten. Das Gehirn fügt ihre Meldungen zu einem Gesamteindruck zusammen.',
  ),
  sn.cause(
    'versuche',
    'Welche Beobachtung ergibt sich bei dem Versuch? Ordne zu. Eine Beobachtung passt nicht.',
    [
      ['Beim Essen die Nase zuhalten', 'Der Geschmack wird deutlich schwächer wahrgenommen'],
      ['Eine Hand in kaltes, die andere in warmes Wasser, dann beide in lauwarmes', 'Lauwarmes Wasser fühlt sich an den Händen verschieden an'],
      ['Mit einem zugehaltenen Ohr hören', 'Die Richtung eines Geräuschs lässt sich schwer bestimmen'],
    ],
    ['Die Zunge erkennt plötzlich Farben'],
    'Die Sinne arbeiten zusammen und beeinflussen sich gegenseitig. Das Temperaturempfinden hängt davon ab, woran sich die Haut zuvor angepasst hatte.',
    'Solche Versuche zeigen, dass unsere Wahrnehmung nicht einfach ein Abbild der Umwelt ist. Sie wird vom Gehirn mitgestaltet.',
  ),
  sn.calc(
    'gewitter',
    'In dieser Aufgabe gilt: Zwischen einem Blitz und dem Donner vergehen 3 Sekunden. Der Schall legt in einer Sekunde etwa 340 m zurück. Wie weit ist das Gewitter entfernt?',
    1020,
    'm',
    '3 s · 340 m/s = 1020 m',
    'Man multipliziert die Zeit mit der Schallgeschwindigkeit. Das Licht des Blitzes kommt praktisch ohne Verzögerung an.',
    'Auge und Ohr nehmen denselben Vorgang zu unterschiedlichen Zeiten wahr. Das liegt daran, dass sich Licht und Schall verschieden schnell ausbreiten.',
  ),
  sn.calc(
    'reaktionszeit',
    'Bei einem Versuch zur Reaktionszeit werden fünf Werte gemessen: 0,21 s; 0,19 s; 0,23 s; 0,17 s und 0,20 s. Wie groß ist der Mittelwert in Sekunden?',
    0.2,
    's',
    '(0,21 + 0,19 + 0,23 + 0,17 + 0,20) : 5 = 1,00 : 5 = 0,2',
    'Man addiert alle Messwerte und teilt die Summe durch ihre Anzahl. Der Mittelwert gleicht zufällige Schwankungen aus.',
    'Zwischen Reiz und Reaktion vergeht eine kleine, aber messbare Zeit. Sie wird für die Weiterleitung und Verarbeitung im Nervensystem benötigt.',
  ),
  sn.mc(
    'zungenkarte',
    'Welche Aussage zu den Geschmackszonen der Zunge ist richtig?',
    'Jede Geschmacksrichtung schmeckt man an vielen Stellen',
    [
      'Süß schmeckt man nur an der vorderen Zungenspitze',
      'Bitter schmeckt man nur an den seitlichen Zungenrändern',
      'Salzig schmeckt man nur am hinteren Zungengrund',
    ],
    'Die oft gezeigte „Zungenkarte“ ist ein Irrtum. Zwar gibt es kleine Empfindlichkeitsunterschiede, aber keine scharf getrennten Zonen.',
    'Geschmacksknospen sitzen verteilt auf der Zunge und im Rachenraum. Jede enthält Zellen für mehrere Geschmacksrichtungen.',
  ),
  sn.multi(
    'geschmack',
    'Welche Eindrücke gehören zu den Grundgeschmacksrichtungen? Wähle alle zutreffenden Antworten.',
    ['Süß', 'Bitter', 'Umami'],
    ['Scharf', 'Kühl'],
    'Scharf und kühl werden nicht über Geschmackszellen, sondern über Schmerz- und Temperatursinn wahrgenommen. Der Geschmack ist nur ein Teil des Gesamteindrucks beim Essen.',
    'Zu den Grundgeschmacksrichtungen zählen außerdem sauer und salzig. Umami steht für einen herzhaften Geschmack, etwa bei Fleischbrühe.',
  ),
  sn.mc(
    'blinder-fleck',
    'Warum bemerken wir den blinden Fleck im Auge normalerweise nicht?',
    'Das Gehirn ergänzt das Bild und das andere Auge hilft',
    [
      'Dort sind besonders viele Lichtsinneszellen',
      'Das Auge ist an dieser Stelle durchsichtig',
      'Der Fleck ist nur bei Dunkelheit vorhanden',
    ],
    'Die beiden Augen sehen sich überlappende Bilder. Außerdem füllt das Gehirn Lücken aus der Umgebung auf.',
    'Man kann den Effekt mit einem einfachen Versuch auf Papier sichtbar machen. Dazu bewegt man ein Zeichen langsam durch das Blickfeld, während man ein Auge schließt.',
  ),
  sn.text(
    'blinder-fleck-name',
    'Wie nennt man die Stelle der Netzhaut, an der der Sehnerv das Auge verlässt und keine Lichtsinneszellen liegen?',
    ['blinder Fleck', 'Blinder Fleck'],
    'blinder Fleck',
    'An dieser Stelle laufen die Nervenfasern aller Sinneszellen zusammen. Weil dort keine Lichtsinneszellen sitzen, entsteht eine Lücke im Gesichtsfeld.',
    'Die Lücke ist erstaunlich groß, wird aber im Alltag nicht bemerkt. Das Gehirn gleicht sie dauernd aus.',
  ),
  sn.text(
    'zapfen',
    'Wie heißen die Lichtsinneszellen der Netzhaut, die das Sehen von Farben ermöglichen?',
    ['Zapfen'],
    'Zapfen',
    'Sie arbeiten nur bei ausreichend hellem Licht. In der Dämmerung sehen wir deshalb kaum noch Farben.',
    'Der Mensch besitzt drei Arten dieser Zellen, die auf unterschiedliche Wellenlängen reagieren. Aus ihren Signalen setzt das Gehirn den Farbeindruck zusammen.',
  ),
  sn.text(
    'staebchen',
    'Wie heißen die Lichtsinneszellen der Netzhaut, die schon bei sehr wenig Licht arbeiten, aber keine Farben unterscheiden?',
    ['Stäbchen', 'Staebchen'],
    'Stäbchen',
    'Sie sind sehr lichtempfindlich und liegen vor allem am Rand der Netzhaut. Deshalb sehen wir bei Nacht seitlich oft besser als geradeaus.',
    'Im menschlichen Auge gibt es etwa zwanzigmal mehr Sinneszellen dieser Art als farbempfindliche Zellen. Sie sind für das Sehen in der Dämmerung zuständig.',
  ),
  sn.sort(
    'reizverarbeitung',
    'Ordne die Schritte von einem Reiz bis zur Wahrnehmung in der richtigen Reihenfolge.',
    [
      'Der Reiz trifft auf eine Sinneszelle',
      'Die Sinneszelle erzeugt elektrische Signale',
      'Nerven leiten die Signale zum Gehirn',
      'Das Gehirn verarbeitet sie, und es entsteht eine Wahrnehmung',
    ],
    'Sinneszellen übersetzen Reize in elektrische Signale. Erst im Gehirn entsteht daraus ein bewusster Eindruck.',
    'Dieser Weg läuft bei jedem Sinn nach demselben Grundprinzip ab. Er dauert nur Bruchteile einer Sekunde.',
  ),
  sn.classify(
    'adaptation-taeuschung',
    'Ordne zu: Welche Beispiele zeigen Anpassung (Adaptation) der Sinne, welche eine optische Täuschung?',
    ['Anpassung der Sinne', 'Optische Täuschung'],
    [
      ['Nach einigen Minuten bemerkt man einen Duft kaum noch', 0],
      ['Zwei gleich lange Linien wirken verschieden lang', 1],
      ['Ein Würfelbild springt scheinbar um', 1],
      ['Man spürt die Kleidung auf der Haut nach kurzer Zeit nicht mehr', 0],
      ['Nach einiger Zeit im Dunkeln sieht man besser', 0],
      ['Ein Bild scheint sich zu bewegen, obwohl es stillsteht', 1],
    ],
    'Bei der Anpassung ändert sich die Empfindlichkeit der Sinneszellen. Bei Täuschungen interpretiert das Gehirn die Reize anders, als sie tatsächlich sind.',
    'Beide Phänomene zeigen, dass Wahrnehmung kein einfaches Abbild der Welt ist. Sie hängt von Erfahrungen und Erwartungen ab.',
  ),
  sn.cloze(
    'reizaufnahme-luecke',
    'Ergänze den Satz zur Reizverarbeitung.',
    'Reize werden von ___ aufgenommen und als elektrische Signale zum ___ geleitet.',
    [['Sinneszellen', 'Rezeptoren', 'Sinnesorganen'], ['Gehirn']],
    'Jede Sinneszelle ist auf bestimmte Reize spezialisiert. Das Gehirn wertet die Meldungen aus und löst gegebenenfalls eine Reaktion aus.',
    'Die elektrischen Signale laufen über Nervenzellen und sind sehr schnell. Sie sind der gemeinsame Code aller Sinne.',
  ),
  sn.mc(
    'richtungshoeren',
    'Warum können wir mit zwei Ohren die Richtung eines Geräuschs bestimmen?',
    'Der Schall erreicht beide Ohren zeitlich leicht versetzt',
    [
      'Jedes Ohr hört nur eine bestimmte Tonhöhe des Schalls',
      'Das linke Ohr hört nur die tiefen Töne des Schalls',
      'Die Ohrmuscheln erzeugen den Schall selbst im Ohr',
    ],
    'Das Gehirn vergleicht die Signale beider Ohren. Schon winzige Unterschiede genügen, um eine Richtung zu erkennen.',
    'Beim Richtungshören helfen auch die Form der Ohrmuscheln und das Drehen des Kopfes. Es ist ein Zusammenspiel mehrerer Hinweise.',
  ),
)

// ═══ Erste Hilfe (Neu) ═══════════════════════════════════════════════════════════════════════
const eh = bank('erstehilfe', 'Wikipedia: Erste Hilfe', 'https://de.wikipedia.org/wiki/Erste_Hilfe')

const ERSTE_HILFE = gen(
  eh.sort(
    'rettungskette',
    'Ordne die Schritte bei einem Unfall in sinnvoller Reihenfolge.',
    [
      'Unfallstelle absichern und sich selbst schützen',
      'Notruf absetzen',
      'Erste-Hilfe-Maßnahmen durchführen',
      'Verletzte betreuen, bis der Rettungsdienst eintrifft',
    ],
    'Zuerst muss die Unfallstelle gesichert werden, damit nicht noch mehr Menschen zu Schaden kommen. Danach wird Hilfe gerufen, bevor man selbst versorgt und betreut.',
    'Helfende müssen auf ihre eigene Sicherheit achten. Wer selbst verletzt wird, kann niemandem mehr helfen.',
  ),
  eh.match(
    'massnahmen',
    'Ordne jeder Verletzung die passende Erste-Hilfe-Maßnahme zu. Eine Maßnahme bleibt übrig.',
    ['Verbrennung', 'Verstauchung', 'Starke Blutung', 'Verätzung am Auge'],
    [
      'Mit lauwarmem Wasser kühlen',
      'Ruhigstellen, kühlen und hochlagern',
      'Druckverband anlegen',
      'Unter fließendem Wasser ausgiebig spülen',
    ],
    'Salbe oder Mehl auf die Stelle geben',
    'Jede Verletzung braucht eine eigene, auf sie abgestimmte Hilfe. Falsche Hausmittel können die Verletzung verschlimmern.',
    'Je schneller richtig geholfen wird, desto geringer sind meist die Folgen. Bei schweren Verletzungen sollte immer der Notruf gewählt werden.',
  ),
  eh.mc(
    'notruf',
    'Welche europaweit gültige Nummer erreicht Rettungsdienst und Feuerwehr im Notfall?',
    '112',
    ['110', '115', '116117'],
    'Der Notruf ist kostenlos und rund um die Uhr erreichbar. Er funktioniert auch ohne Guthaben und oft ohne SIM-Karte.',
    'Die Polizei erreicht man in Deutschland unter einer anderen Nummer. Für Rettungsdienst und Feuerwehr gilt dagegen eine einheitliche europäische Nummer.',
  ),
  eh.classify(
    'verbrennung',
    'Prüfe die Maßnahmen bei einer Verbrennung: Welche sind richtig, welche falsch?',
    ['Richtig', 'Falsch'],
    [
      ['Mit lauwarmem Wasser kühlen', 0],
      ['Brandblasen aufstechen', 1],
      ['Mehl oder Öl auf die Wunde geben', 1],
      ['Die Wunde keimfrei und locker abdecken', 0],
      ['Eiswürfel direkt auf die Haut legen', 1],
      ['Festklebende Kleidung nicht abreißen', 0],
    ],
    'Zu kaltes Eis schädigt die Haut zusätzlich, Hausmittel können Keime in die Wunde bringen. Die Blasen schützen die darunterliegende Haut und sollen geschlossen bleiben.',
    'Das Kühlen soll die Hitze aus dem Gewebe ableiten. Es wird mehrere Minuten lang fortgesetzt, bei großen Verbrennungen jedoch nur zusammen mit dem Notruf.',
  ),
  eh.cause(
    'zweck',
    'Wozu dient die Maßnahme? Ordne zu. Ein Zweck bleibt übrig.',
    [
      ['Druckverband', 'Eine starke Blutung wird gestoppt'],
      ['Stabile Seitenlage', 'Die Atemwege bleiben frei'],
      ['Ruhigstellen bei Knochenbruch', 'Schmerzen und weitere Schäden werden vermieden'],
    ],
    ['Das Fieber sinkt'],
    'Jede Erste-Hilfe-Maßnahme hat ein klares Ziel. Es geht darum, das Leben zu schützen und Folgeschäden zu verringern.',
    'Erste Hilfe ersetzt keine ärztliche Behandlung. Sie überbrückt die Zeit bis zum Eintreffen von Fachleuten.',
  ),
  eh.calc(
    'herzdruck',
    'In dieser Aufgabe gilt: Bei einer Herzdruckmassage drückt man 110-mal pro Minute auf den Brustkorb. Wie oft drückt man in 30 Sekunden?',
    55,
    'mal',
    '110 : 2 = 55',
    'Dreißig Sekunden sind eine halbe Minute. Man halbiert daher die Zahl der Druckvorgänge pro Minute.',
    'Empfohlen werden etwa 100 bis 120 Kompressionen pro Minute. Ein gleichmäßiger Rhythmus ist wichtiger als ein bestimmter Wert.',
  ),
  eh.calc(
    'zyklen',
    'In dieser Aufgabe gilt: Bei der Wiederbelebung wechseln sich 30 Herzdruckmassagen und 2 Beatmungen ab. Wie viele Herzdruckmassagen werden in 5 solchen Durchgängen ausgeführt?',
    150,
    'mal',
    '5 · 30 = 150',
    'Man multipliziert die Zahl der Durchgänge mit der Zahl der Druckvorgänge pro Durchgang. Die Beatmungen zählen nicht mit.',
    'Heute wird Laien oft empfohlen, auch ohne Beatmung kräftig auf die Mitte des Brustkorbs zu drücken. Wichtig ist, überhaupt zu helfen.',
  ),
  eh.text(
    'pech',
    'Beim Merksatz „PECH“ für Verstauchungen steht das P für eine erste Maßnahme. Wie heißt sie?',
    ['Pause'],
    'Pause',
    'Der verletzte Körperteil soll nicht weiter belastet werden. Das verhindert, dass der Schaden größer wird.',
    'Die weiteren Buchstaben stehen für Maßnahmen, die Schwellung und Schmerzen verringern. Der Merksatz hilft, im Ernstfall nichts zu vergessen.',
  ),
  eh.text(
    'seitenlage',
    'Wie nennt man die Lagerung einer bewusstlosen Person, die noch atmet?',
    ['stabile Seitenlage', 'Stabile Seitenlage'],
    'stabile Seitenlage',
    'In dieser Haltung kann Erbrochenes ablaufen und die Zunge verlegt die Atemwege nicht. Die Person muss dabei laufend beobachtet werden.',
    'Wer bewusstlos ist, kann sich nicht selbst helfen. Der Notruf wird auch in diesem Fall sofort abgesetzt.',
  ),
  eh.mc(
    'apps',
    'Was ist bei Erste-Hilfe-Apps wichtig?',
    'Sie ersetzen den Notruf nicht, die Quelle muss verlässlich sein',
    [
      'Sie sind genauer als jede Ausbildung und ersetzen den Kurs',
      'Sie müssen nie aktualisiert oder erneuert werden',
      'Mit ihnen muss man im Notfall keinen Rettungsdienst rufen',
    ],
    'Eine App kann Anleitungen anzeigen, aber sie ersetzt keinen Erste-Hilfe-Kurs. Im Notfall zählt zuerst der Notruf.',
    'Verlässliche Anwendungen stammen von Hilfsorganisationen. Gute Apps funktionieren auch ohne Internetverbindung.',
  ),
  eh.multi(
    'kleine-wunde',
    'Wie versorgt man eine kleine Schürfwunde richtig? Wähle alle zutreffenden Antworten.',
    [
      'Vorher die Hände waschen oder Handschuhe tragen',
      'Die Wunde mit sauberem Wasser spülen',
      'Die Wunde mit einem Pflaster abdecken',
    ],
    ['Puder oder Salbe in die Wunde streuen', 'Eingedrungene Fremdkörper tief herausziehen'],
    'Saubere Hände und ein keimfreier Verband verringern das Infektionsrisiko. Wundpuder und Hausmittel haben in der Wunde nichts verloren.',
    'Bei tiefen oder stark verschmutzten Wunden sollte ein Arzt entscheiden. Auch der Impfschutz gegen Wundstarrkrampf ist wichtig.',
  ),
  eh.classify(
    'notruf-angaben',
    'Welche Angaben gehören in einen Notruf, welche nicht?',
    ['Gehört in den Notruf', 'Gehört nicht in den Notruf'],
    [
      ['Wo ist es passiert?', 0],
      ['Was ist passiert?', 0],
      ['Wie viele Personen sind verletzt?', 0],
      ['Wer ist schuld an dem Unfall?', 1],
      ['Die Versicherungsnummer der Verletzten', 1],
      ['Auf Rückfragen warten', 0],
    ],
    'Die Leitstelle braucht Ort, Art des Notfalls und Zahl der Betroffenen, um passende Hilfe zu schicken. Das Gespräch beendet die Leitstelle, nicht der Anrufer.',
    'Auch wenn man aufgeregt ist, hilft eine kurze, klare Beschreibung. Die Mitarbeitenden der Leitstelle fragen gezielt nach.',
  ),
  eh.mc(
    'knochenbruch',
    'Was tust du bei Verdacht auf einen Knochenbruch?',
    'Den Körperteil ruhigstellen und den Notruf wählen',
    [
      'Den Knochen vorsichtig wieder einrenken',
      'Das Bein sofort belasten, um zu testen, ob es hält',
      'Heiße Umschläge auf die Stelle auflegen',
    ],
    'Jede Bewegung kann die Verletzung verschlimmern und Gefäße oder Nerven schädigen. Ruhigstellen und Hilfe holen sind deshalb die wichtigsten Schritte.',
    'Bei einem offenen Bruch wird die Wunde keimfrei abgedeckt. Fremde Gegenstände darin lässt man dort, wo sie sind.',
  ),
  eh.cloze(
    'verbrennung-luecke',
    'Ergänze den Satz zur Behandlung von Verbrennungen.',
    'Kleine Verbrennungen werden sofort mit ___ Wasser gekühlt.',
    [['lauwarmem', 'kühlem', 'fließendem', 'lauwarmen']],
    'Das Wasser soll nicht eiskalt sein, damit die Haut nicht zusätzlich geschädigt wird. Gekühlt wird mehrere Minuten lang.',
    'Verbrennungen sind sehr schmerzhaft, weil in der Haut viele Schmerzsinneszellen liegen. Kühlen lindert den Schmerz und verhindert, dass die Hitze tiefer eindringt.',
  ),
  eh.match(
    'verbandkasten',
    'Ordne jeden Gegenstand aus dem Verbandkasten seinem Zweck zu. Ein Zweck bleibt übrig.',
    ['Dreieckstuch', 'Wundschnellverband', 'Einmalhandschuhe', 'Rettungsdecke'],
    [
      'Ruhigstellen oder Stützen von Armen',
      'Abdecken kleiner Wunden',
      'Schutz vor Ansteckung für die helfende Person',
      'Schutz vor Auskühlung',
    ],
    'Messen des Blutzuckers',
    'Ein Verbandkasten enthält Material für die häufigsten Verletzungen. Viele Gegenstände sind für mehrere Zwecke einsetzbar.',
    'Das Material hat ein Haltbarkeitsdatum und sollte regelmäßig überprüft werden. Fehlendes wird rechtzeitig ersetzt.',
  ),
  eh.mc(
    'bewusstlos',
    'Eine Person liegt bewusstlos am Boden und atmet nicht normal. Was ist jetzt am wichtigsten?',
    'Notruf wählen und mit Herzdruckmassage beginnen',
    [
      'Ihr schnell etwas zu trinken einflößen',
      'Sie aufsetzen und fest im Sitzen halten',
      'Abwarten, ob sie von selbst wieder aufwacht',
    ],
    'Ohne Atmung wird das Gehirn nicht mehr mit Sauerstoff versorgt. Jede Minute ohne Hilfe verringert die Überlebenschance.',
    'Auch Laien können das Leben retten, indem sie schnell eingreifen. Ein Fehler beim Helfen ist weniger schlimm als gar nicht zu helfen.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════════════════════
export const BIOLOGIE_K8_NEU_ERG_B_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k8-lb2-sexualitaet__neu': SEXUALITAET,
  'bi-k8-lb2-geschlechtsorgane': GESCHLECHTSORGANE,
  'bi-k8-lb2-entwicklung__neu': ENTWICKLUNG,
  'bi-k8-lb2-verantwortung': VERANTWORTUNG,
  'bi-k8-lb2-zyklus': ZYKLUS,
  'bi-k8-lb2-vielfalt': VIELFALT,
  'bi-k8-lb2-schwangerschaft': SCHWANGERSCHAFT,
  'bi-k8-lb2-sti': STI,
  'bi-k8-lbw-stress__neu': STRESS,
  'bi-k8-lbw-sinne__neu': SINNE,
  'bi-k8-lbw-erste-hilfe__neu': ERSTE_HILFE,
}
