/**
 * K5 Biologie, Ergänzung B: neue, handgeschriebene Aufgaben für Lernbereich 5 (Vögel),
 * 6 (Säugetiere), 7 (Systematisierung) und die Wahlbereiche. Jede Aufgabe ist einzeln formuliert.
 * Jedes Thema erscheint als `<id>__neu` (Prüfkopie) und bleibt bis zur Freigabe gesperrt.
 * Gemeinsame Baukästen (Zuordnen, Klassifizieren, Ursache–Wirkung, Bildbeschriftung) stehen
 * hier und werden von `biologieK5NeuErgC.ts` mitgenutzt.
 */
import type { Rng } from '../lib/rng'
import {
  BIRD_ORGANS_ASSET,
  FEATHER_PARTS_ASSET,
  HORSE_SKULL_TEETH_ASSET,
  LION_TEETH_ASSET,
  PIG_SKULL_TEETH_ASSET,
  SKELETON_AXIAL_ASSET,
  SKELETON_UPPER_ASSET,
  type AnatomyAsset,
} from './anatomyAssets'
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
import { causeEffectTask, imageLabelSlotsTask, mixedVariants } from './taskHelpers'
import { cdSamplesFromFunction, curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import type { Fachwissen, Task, Topic } from './types'

// ─── Baukästen (gemeinsam mit ErgC) ─────────────────────────────────────────

export type Gen = (rng: Rng) => Task

const KEY = (k: string) => `bio:k5:${k}`

/** Setzt Identität (dedupeKey + contentIds); `group` bindet Aufgaben zum selben Fakt zusammen. */
export const tag = (t: Task, k: string, group?: string): Task => ({
  ...t,
  dedupeKey: KEY(k),
  contentIds: group ? [KEY(k), KEY(group)] : [KEY(k)],
})

export const fw = (text: string, quelle: string, url: string): Fachwissen => bioFw(text, quelle, url)

export const mc =
  (k: string, q: string, correct: string, wrong: string[], ex: string, f: Fachwissen, g?: string): Gen =>
  (rng) =>
    tag(mcTask(rng, { question: q, correct, wrong, explanation: ex, fachwissen: f }), k, g)

export const ms =
  (k: string, q: string, correct: string[], wrong: string[], ex: string, f: Fachwissen, g?: string): Gen =>
  (rng) =>
    tag(multiPickTask(rng, { question: q, correct, wrong, explanation: ex, fachwissen: f }), k, g)

export const pm =
  (k: string, q: string, pairs: Array<[string, string]>, distractor: string, ex: string, f: Fachwissen, g?: string): Gen =>
  (rng) =>
    tag(
      matchTermsTask(rng, {
        question: q,
        terms: pairs.map((p) => p[0]),
        meanings: pairs.map((p) => p[1]),
        distractor,
        solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
        explanation: ex,
        fachwissen: f,
      }),
      k,
      g,
    )

export const cl =
  (
    k: string,
    q: string,
    slots: string[],
    items: Array<[string, number]>,
    ex: string,
    f: Fachwissen,
    distractors: string[] = [],
    g?: string,
  ): Gen =>
  (rng) =>
    tag(
      classifySlotsTask(rng, {
        question: q,
        slotLabels: slots,
        itemLabels: items.map((i) => i[0]),
        correctSlots: items.map((i) => i[1]),
        distractors,
        solution: items.map(([l, s]) => `${l} → ${slots[s]}`).join('; '),
        explanation: ex,
        fachwissen: f,
      }),
      k,
      g,
    )

export const ce =
  (
    k: string,
    q: string,
    pairs: Array<[string, string]>,
    distractors: string[],
    ex: string,
    f: Fachwissen,
    g?: string,
  ): Gen =>
  (rng) => {
    const left = pairs.map((p, i) => ({ id: `c${i}`, label: p[0] }))
    const core = pairs.map((p, i) => ({ id: `e${i}`, label: p[1] }))
    const extra = distractors.map((label, i) => ({ id: `xd${i}`, label }))
    const right = shuffle(rng, [...core, ...extra])
    const correctLinks: Record<string, string> = {}
    pairs.forEach((_, i) => {
      correctLinks[`c${i}`] = `e${i}`
    })
    return tag(
      causeEffectTask({
        question: q,
        left,
        right,
        correctLinks,
        solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
        explanation: ex,
        fachwissen: f,
      }),
      k,
      g,
    )
  }

export const so =
  (k: string, q: string, labels: string[], ex: string, f: Fachwissen, g?: string): Gen =>
  (rng) =>
    tag(
      sortChronologyTask(rng, {
        question: q,
        labels,
        solution: labels.join(' → '),
        explanation: ex,
        fachwissen: f,
      }),
      k,
      g,
    )

export const gp =
  (k: string, q: string, template: string, accepted: string[][], ex: string, f: Fachwissen, g?: string): Gen =>
  () =>
    tag(
      clozeBlanksTask({
        question: q,
        template,
        accepted,
        solution: accepted.map((a) => a[0]).join(', '),
        explanation: ex,
        fachwissen: f,
      }),
      k,
      g,
    )

/** Bildbeschriftung nach einem vorhandenen Asset (Commons-Bild, Drop-Felder nur als Overlay). */
export const lab =
  (k: string, q: string, asset: AnatomyAsset, f: Fachwissen, count?: number, g?: string): Gen =>
  (rng) => {
    const fixed = !asset.drawLeaders
    const subset = fixed
      ? [...asset.slots]
      : shuffle(rng, [...asset.slots]).slice(0, Math.min(asset.slots.length, count ?? 5))
    const distractors = shuffle(rng, [...asset.distractors]).slice(0, Math.min(asset.distractors.length, fixed ? 3 : 2))
    const n = subset.length
    return tag(
      imageLabelSlotsTask({
        question: fixed ? `${q} Ordne jedem nummerierten Feld (1–${n}) genau einen Begriff zu.` : q,
        imageSrc: asset.imageSrc,
        imageAlt: asset.imageAlt,
        attribution: asset.attribution,
        drawLeaders: asset.drawLeaders,
        items: [...subset.map((s) => ({ label: s.label })), ...distractors.map((label) => ({ label }))],
        slots: subset.map(({ id, x, y, targetX, targetY }) => ({ id, x, y, targetX, targetY })),
        correctSlots: subset.map((_, i) => i),
        solution: subset.map((s, i) => `${i + 1}: ${s.label}`).join('; '),
        explanation: subset.map((s) => `${s.label}: ${s.wissen}`).join(' '),
        instruction: fixed
          ? `Feld 1 gehört zur Markierung „1“ auf dem Bild, Feld 2 zu „2“ und so weiter. ${distractors.length} Bezeichnung${distractors.length === 1 ? '' : 'en'} bleiben übrig.`
          : 'Ziehe die Bezeichnungen in die Felder. Die Linien zeigen auf die Körperregion.',
        fachwissen: f,
        rng,
      }),
      k,
      g,
    )
  }

export const pool = (...gens: Gen[]): Topic['generate'] => mixedVariants(...gens)

const W = 'https://de.wikipedia.org/wiki/'

// ─── LB5 Vögel – Überblick ──────────────────────────────────────────────────

const V0 = {
  a: fw(
    'Vögel gehören zu den Wirbeltieren und haben Lebensräume in der Luft, am Boden und im Wasser erobert. Ihr Körper ist ungewöhnlich leicht gebaut und durch eine typische Körperbedeckung geschützt.',
    'Wikipedia: Vögel',
    `${W}V%C3%B6gel`,
  ),
  b: fw(
    'Der Kopf der Vögel ist besonders leicht gebaut. Statt Kiefern mit schweren Zahnreihen tragen sie ein Organ aus Horn, das viele Aufgaben erfüllt.',
    'Wikipedia: Vögel',
    `${W}V%C3%B6gel`,
  ),
  c: fw(
    'Vögel unterscheiden sich stark in Größe, Lebensraum und Fortbewegung. Manche Arten sind Spezialisten für ganz bestimmte Lebensweisen.',
    'Wikipedia: Flugunfähige Vögel',
    `${W}Flugunf%C3%A4higer_Vogel`,
  ),
}

export const biNeuVoegel: Topic['generate'] = pool(
  pm(
    'voegel:ueb:bauteil',
    'Welche Aufgabe hat welches Bauteil des Vogelkörpers?',
    [
      ['Schwungfedern', 'Vortrieb und Auftrieb beim Flügelschlag'],
      ['Daunen', 'wärmende Luftschicht dicht am Körper'],
      ['Hornschnabel', 'Nahrung greifen und zerkleinern, ohne Zähne'],
      ['Krallen', 'Halt auf Ästen und Festhalten von Beute'],
    ],
    'Kiemen: Atmung im Wasser',
    'Jedes Bauteil erfüllt eine feste Aufgabe, die zur Lebensweise des Vogels passt.',
    V0.a,
  ),
  cl(
    'voegel:ueb:vogelsaeuger',
    'Gehört das Merkmal zu den Vögeln oder zu den Säugetieren?',
    ['Vogel', 'Säugetier'],
    [
      ['Legt Eier mit Kalkschale', 0],
      ['Körper mit Federn bedeckt', 0],
      ['Kiefer ohne Zähne, mit Hornschnabel', 0],
      ['Junge trinken Milch der Mutter', 1],
      ['Körper mit Haaren bedeckt', 1],
      ['Gebärt meist lebende Junge', 1],
    ],
    'Federn, Kalkschaleneier und der zahnlose Hornschnabel kennzeichnen Vögel. Haare und Milchnahrung der Jungen kennzeichnen Säugetiere.',
    V0.b,
  ),
  cl(
    'voegel:ueb:flugfaehig',
    'Welche dieser Vögel können fliegen, welche nicht?',
    ['Kann fliegen', 'Flugunfähig'],
    [
      ['Mauersegler', 0],
      ['Mäusebussard', 0],
      ['Rauchschwalbe', 0],
      ['Strauß', 1],
      ['Pinguin', 1],
      ['Emu', 1],
    ],
    'Strauß und Emu sind Laufvögel, Pinguine schwimmen mit ihren Flügeln. Alle drei haben die Flugfähigkeit verloren.',
    V0.c,
  ),
  ce(
    'voegel:ueb:anpassung',
    'Wähle zu jedem Merkmal die passende Wirkung.',
    [
      ['Dichtes Federkleid', 'Die hohe Körpertemperatur bleibt erhalten'],
      ['Feste Kalkschale um das Ei', 'Der Embryo ist vor Stößen geschützt'],
      ['Schnabel statt Zähnen', 'Der Kopf bleibt leicht'],
    ],
    ['Der Vogel kann unter Wasser Sauerstoff aufnehmen'],
    'Federn isolieren, die Kalkschale schützt den Embryo, und der Schnabel spart Gewicht am Kopf.',
    V0.a,
  ),
  mc(
    'voegel:ueb:gleichwarm',
    'Ein Vogel hat bei Frost und bei Hitze fast dieselbe Körpertemperatur. Wie nennt man das?',
    'Gleichwarm',
    ['Wechselwarm', 'Winterstarr', 'Kaltblütig im Winter'],
    'Gleichwarme Tiere halten ihre Körpertemperatur weitgehend konstant, Vögel liegen bei etwa 40 °C.',
    V0.a,
  ),
  ms(
    'voegel:ueb:welchevoegel',
    'Welche dieser Tiere gehören zu den Vögeln?',
    ['Pinguin', 'Strauß', 'Mauersegler'],
    ['Fledermaus', 'Flughund', 'Libelle'],
    'Fledermaus und Flughund sind fliegende Säugetiere, die Libelle ist ein Insekt. Vögel erkennt man an den Federn.',
    V0.a,
  ),
  gp(
    'voegel:ueb:cloze-schnabel',
    'Ergänze den Satz zum Bau des Vogelkopfes.',
    'Vögel besitzen keine Zähne, sondern einen hornigen ___ .',
    [['Schnabel', 'Hornschnabel']],
    'Der Schnabel ist ein Teil des Kiefers mit Hornscheide und ersetzt die Zähne.',
    V0.b,
  ),
  pm(
    'voegel:ueb:besonder',
    'Ordne jedem Vogel seine Besonderheit zu.',
    [
      ['Strauß', 'größter lebender Vogel, kann nicht fliegen'],
      ['Pinguin', 'Flügel dienen als Flossen zum Schwimmen'],
      ['Kolibri', 'kann beim Nektartrinken in der Luft stehen'],
      ['Mauersegler', 'verbringt außerhalb der Brutzeit fast das ganze Leben in der Luft'],
    ],
    'Gebiss mit Eckzähnen und Backenzähnen',
    'Die Besonderheiten zeigen, wie vielfältig die Anpassungen der Vögel an ihre Lebensräume sind.',
    V0.c,
  ),
  cl(
    'voegel:ueb:fliegertiere',
    'Alle diese Tiere können fliegen. Welche sind Vögel?',
    ['Vogel', 'Kein Vogel'],
    [
      ['Schwalbe', 0],
      ['Kolibri', 0],
      ['Eule', 0],
      ['Fledermaus', 1],
      ['Schmetterling', 1],
      ['Libelle', 1],
    ],
    'Nur Tiere mit Federn sind Vögel. Die Fledermaus ist ein Säugetier, Schmetterling und Libelle sind Insekten.',
    V0.a,
  ),
  mc(
    'voegel:ueb:gemeinsam',
    'Welches Merkmal haben alle Vögel gemeinsam?',
    'Ein dichtes Federkleid',
    ['Fähigkeit zum Fliegen', 'Nestbau in Bäumen', 'Zug nach Süden im Herbst'],
    'Nicht alle Vögel fliegen, bauen Nester auf Bäumen oder ziehen. Das Federkleid fehlt aber keinem Vogel.',
    V0.c,
  ),
  ms(
    'voegel:ueb:aussagen',
    'Welche Aussagen über Vögel stimmen?',
    ['Sie halten ihre Körpertemperatur konstant.', 'Ihre Eier haben eine Kalkschale.', 'Ihre Vorderbeine sind zu Flügeln umgebildet.'],
    ['Sie atmen mit Kiemen und Lungen zugleich.', 'Sie säugen ihre Jungen mit Milch.'],
    'Vögel atmen mit Lungen und füttern ihre Jungen mit Nahrung. Gleichwarm, Kalkschalen-Eier und Flügel treffen zu.',
    V0.b,
  ),
  cl(
    'voegel:ueb:lebensraum',
    'Wo leben diese Vögel hauptsächlich?',
    ['Am und im Wasser', 'An Land in Wald und Feld'],
    [
      ['Stockente', 0],
      ['Haubentaucher', 0],
      ['Kormoran', 0],
      ['Buntspecht', 1],
      ['Feldlerche', 1],
      ['Rotkehlchen', 1],
    ],
    'Wasservögel suchen ihre Nahrung am und im Wasser. Specht, Lerche und Rotkehlchen finden sie an Land.',
    V0.c,
  ),
  pm(
    'voegel:ueb:gruppen',
    'Ordne jeder Vogelgruppe ein typisches Beispiel zu.',
    [
      ['Greifvogel', 'Mäusebussard'],
      ['Singvogel', 'Amsel'],
      ['Wasservogel', 'Stockente'],
      ['Laufvogel', 'Strauß'],
    ],
    'Hecht',
    'Greifvögel jagen mit Hakenschnabel, Singvögel haben ein ausgeprägtes Gesangsvermögen, Laufvögel sind flugunfähig.',
    V0.c,
  ),
  so(
    'voegel:ueb:groesse',
    'Ordne diese Vögel nach ihrer typischen Körperlänge, vom kleinsten zum größten.',
    ['Zaunkönig', 'Amsel', 'Stockente', 'Weißstorch'],
    'Der Zaunkönig misst etwa 10 cm, die Amsel etwa 25 cm, die Stockente etwa 55 cm und der Weißstorch etwa einen Meter.',
    V0.c,
  ),
)

// ─── LB5 Angepasstheit der Vögel (Körperbau und Atmung) ─────────────────────

const VA = {
  a: fw(
    'Der Körperbau der Vögel ist durch das Leben in der Luft geprägt. Gewicht, Form und Antrieb müssen genau zusammenpassen.',
    'Wikipedia: Vögel',
    `${W}V%C3%B6gel`,
  ),
  b: fw(
    'Die Nahrung der Vögel wird auf einem langen Weg durch mehrere Abschnitte verarbeitet. Weil Zähne fehlen, müssen andere Teile des Körpers das Zerkleinern übernehmen.',
    'Wikipedia: Verdauungssystem der Vögel',
    `${W}Verdauungssystem_der_V%C3%B6gel`,
  ),
  c: fw(
    'Das Atmungssystem der Vögel ist besonders leistungsfähig, denn Fliegen verbraucht viel Sauerstoff. Es besteht aus mehr Bauteilen als bei anderen Wirbeltieren.',
    'Wikipedia: Atmungssystem der Vögel',
    `${W}Atmungssystem_der_V%C3%B6gel`,
  ),
}

export const biNeuVoegelAufbau: Topic['generate'] = pool(
  lab(
    'voegel:aufbau:bild',
    'Das Bild zeigt den Körper eines Vogels mit inneren Organen.',
    BIRD_ORGANS_ASSET,
    VA.a,
  ),
  so(
    'voegel:aufbau:weg',
    'Ein Huhn pickt Körner auf. Bringe die Stationen der Nahrung in die richtige Reihenfolge.',
    ['Schnabel', 'Kropf', 'Drüsenmagen', 'Muskelmagen', 'Darm', 'Kloake'],
    'Körner werden im Kropf gesammelt, im Drüsenmagen angefeuchtet und im Muskelmagen zerrieben, danach verdaut der Darm den Brei.',
    VA.b,
  ),
  pm(
    'voegel:aufbau:flugvorteil',
    'Welcher Bauplan-Vorteil gehört zu welchem Merkmal?',
    [
      ['Hohle Knochen', 'geringes Körpergewicht'],
      ['Brustbeinkamm', 'fester Ansatz für kräftige Flugmuskeln'],
      ['Spindelförmiger Rumpf', 'wenig Luftwiderstand'],
      ['Luftsäcke', 'zusätzlicher Luftvorrat für die Atmung'],
    ],
    'Schwimmhäute zwischen den Zehen',
    'Hohle Knochen, Brustbeinkamm, Stromlinienform und Luftsäcke sind aufeinander abgestimmte Anpassungen an den Flug.',
    VA.a,
  ),
  pm(
    'voegel:aufbau:verdauung',
    'Welche Aufgabe hat jeder Abschnitt der Verdauung?',
    [
      ['Kropf', 'Zwischenspeicher für die Nahrung'],
      ['Drüsenmagen', 'gibt Verdauungssäfte ab'],
      ['Muskelmagen', 'zerreibt Körner mit kleinen Steinchen'],
      ['Kloake', 'gemeinsame Ausgangsöffnung'],
    ],
    'Zahnreihe: zerkleinert die Nahrung im Schnabel',
    'Weil Vögel keine Zähne haben, übernimmt der Muskelmagen das Zerkleinern.',
    VA.b,
  ),
  cl(
    'voegel:aufbau:organsystem',
    'Gehört das Organ zur Atmung oder zur Verdauung?',
    ['Atmung', 'Verdauung'],
    [
      ['Luftsäcke', 0],
      ['Lunge', 0],
      ['Luftröhre', 0],
      ['Kropf', 1],
      ['Muskelmagen', 1],
      ['Darm', 1],
    ],
    'Luftsäcke, Lunge und Luftröhre bilden den Atemweg, Kropf, Muskelmagen und Darm den Verdauungsweg.',
    VA.c,
  ),
  cl(
    'voegel:aufbau:leichtbau',
    'Spart das Merkmal Gewicht oder liefert es Kraft zum Fliegen?',
    ['Spart Gewicht', 'Liefert Kraft zum Fliegen'],
    [
      ['Hohle Knochen', 0],
      ['Schnabel ohne Zähne', 0],
      ['Keine Harnblase', 0],
      ['Großer Brustbeinkamm', 1],
      ['Kräftige Brustmuskeln', 1],
    ],
    'Ein leichter Körper und starke Flugmuskeln ergänzen sich: Das Gewicht sinkt, die Kraft steigt.',
    VA.a,
  ),
  ce(
    'voegel:aufbau:ursache',
    'Wähle zu jeder Besonderheit die passende Wirkung.',
    [
      ['Muskelmagen mit Steinchen', 'Harte Körner werden zerrieben'],
      ['Großer Brustbeinkamm', 'Starke Flugmuskeln haben festen Halt'],
      ['Kropf als Vorratsraum', 'Viel Nahrung wird schnell aufgenommen und später verdaut'],
    ],
    ['Zähne im Schnabel erleichtern das Kauen'],
    'Jede Besonderheit im Körperbau hat eine unmittelbare Folge für Nahrungsaufnahme oder Flug.',
    VA.b,
  ),
  mc(
    'voegel:aufbau:kamm',
    'Welche Aufgabe hat der Brustbeinkamm?',
    'Er bietet den Flugmuskeln viel Ansatzfläche.',
    ['Er speichert Luft für lange Tauchgänge.', 'Er schützt den Magen vor starker Kälte.', 'Er zerreibt die Nahrung im Magen.'],
    'Am Kamm des Brustbeins setzen die großen Brustmuskeln an, die die Flügel bewegen.',
    VA.a,
  ),
  ms(
    'voegel:aufbau:leicht',
    'Welche Merkmale machen den Vogelkörper leicht?',
    ['Hohle, luftgefüllte Knochen', 'Schnabel statt Zähnen', 'Keine Harnblase'],
    ['Dicke Fettschicht', 'Schwere Panzerplatten', 'Zähne im Kiefer'],
    'Hohle Knochen, Hornschnabel und das Fehlen der Harnblase sparen Gewicht.',
    VA.a,
  ),
  gp(
    'voegel:aufbau:cloze-luftsack',
    'Ergänze den Satz zur Atmung.',
    'Neben der Lunge besitzen Vögel dünnwandige ___ , die Luft zwischenspeichern.',
    [['Luftsäcke', 'Luftsack']],
    'Die Luftsäcke durchziehen den Körper und machen die Atmung besonders wirksam.',
    VA.c,
  ),
  gp(
    'voegel:aufbau:cloze-magen',
    'Ergänze den Satz zur Verdauung.',
    'Im ___ werden Körner mit kleinen Steinchen zerrieben.',
    [['Muskelmagen']],
    'Der Muskelmagen hat eine kräftige Wand und arbeitet wie eine Mühle.',
    VA.b,
  ),
  mc(
    'voegel:aufbau:spindel',
    'Warum hat ein Vogel einen spindelförmigen Rumpf?',
    'Die Form bietet der Luft wenig Widerstand.',
    ['Er kann damit am Boden schneller laufen.', 'Er speichert darin mehr Nahrung für den Flug.', 'Er hält dadurch die Eier besser fest.'],
    'Stromlinienform verringert den Luftwiderstand und spart beim Fliegen Kraft.',
    VA.a,
  ),
  mc(
    'voegel:aufbau:kropf',
    'Wozu dient der Kropf bei einem Körner fressenden Vogel?',
    'Er speichert Nahrung vorübergehend.',
    ['Er zerreibt Körner mit Steinchen.', 'Er bildet Eier mit Kalkschale.', 'Er pumpt Blut durch den Körper.'],
    'Der Kropf ist eine Erweiterung der Speiseröhre. Dort wird Nahrung gesammelt und eingeweicht.',
    VA.b,
  ),
)

// ─── LB5 Flug und Federkleid ────────────────────────────────────────────────

const VF = {
  a: fw(
    'Das Federkleid besteht aus mehreren Typen von Federn. Jeder Typ sitzt an einer bestimmten Stelle des Körpers.',
    'Wikipedia: Feder',
    `${W}Feder_(Vogel)`,
  ),
  b: fw(
    'Vögel verbringen täglich viel Zeit mit der Pflege ihres Federkleids. Dabei nutzen sie Schnabel und Füße.',
    'Wikipedia: Gefiederpflege',
    `${W}Gefiederpflege`,
  ),
  c: fw(
    'Der Vogelflug lässt sich in verschiedene Arten einteilen. Welche ein Vogel nutzt, hängt von Flügelform, Körpergröße und Lebensraum ab.',
    'Wikipedia: Vogelflug',
    `${W}Vogelflug`,
  ),
}

export const biNeuVoegelFlug: Topic['generate'] = pool(
  lab('voegel:flug:feder', 'Das Bild zeigt eine Konturfeder.', FEATHER_PARTS_ASSET, VF.a),
  pm(
    'voegel:flug:federart',
    'Welche Federart erfüllt welche Aufgabe?',
    [
      ['Schwungfedern', 'Vortrieb und Auftrieb im Flügel'],
      ['Steuerfedern', 'Lenken und Bremsen am Schwanz'],
      ['Daunen', 'wärmende Isolierschicht'],
      ['Deckfedern', 'glatte Körperoberfläche'],
    ],
    'Schuppen: Schutz vor Austrocknung bei Kriechtieren',
    'Das Gefieder ist aus verschiedenen Federarten aufgebaut, die an unterschiedlichen Stellen sitzen.',
    VF.a,
  ),
  cl(
    'voegel:flug:flugart',
    'Fliegt der Vogel dabei mit oder ohne Flügelschlag?',
    ['Mit Flügelschlag', 'Ohne Flügelschlag'],
    [
      ['Ruderflug der Krähe', 0],
      ['Schwirrflug des Kolibris', 0],
      ['Rüttelflug des Turmfalken', 0],
      ['Segelflug des Bussards', 1],
      ['Gleitflug nach dem Absprung', 1],
    ],
    'Beim Segeln und Gleiten trägt die Luftströmung den Vogel, beim Ruder-, Rüttel- und Schwirrflug schlagen die Flügel.',
    VF.c,
  ),
  pm(
    'voegel:flug:beispiel',
    'Ordne jeder Flugart einen passenden Vogel zu.',
    [
      ['Rüttelflug', 'Turmfalke über dem Feld'],
      ['Schwirrflug', 'Kolibri vor der Blüte'],
      ['Segelflug', 'Mäusebussard in der Aufwindluft'],
      ['Ruderflug', 'Krähe auf dem Weg zum Schlafplatz'],
    ],
    'Pinguin beim Tauchen',
    'Rütteln, Schwirren, Segeln und Rudern sind verschiedene Flugarten.',
    VF.c,
  ),
  ce(
    'voegel:flug:putzen',
    'Welche Folge hat welches Verhalten oder Bauteil?',
    [
      ['Fett aus der Drüse am Schwanzansatz', 'Das Gefieder wird wasserabweisend'],
      ['Kleine Häkchen an den Federstrahlen', 'Die Fahne bleibt geschlossen'],
      ['Mauser', 'Abgenutzte Federn werden ersetzt'],
    ],
    ['Federn speichern Fett für den Winter'],
    'Das Putzen und die Feinstruktur der Feder halten das Gefieder funktionsfähig.',
    VF.b,
  ),
  mc(
    'voegel:flug:putzenwozu',
    'Wozu putzt ein Vogel sein Gefieder?',
    'Die Federn werden geglättet und eingefettet.',
    ['Er gewinnt dadurch zusätzliche Nahrung.', 'Er tauscht dabei seine Knochen aus.', 'Er kühlt damit die Eier im Nest.'],
    'Das Putzen ordnet die Federfahnen und pflegt sie mit Fett.',
    VF.b,
  ),
  mc(
    'voegel:flug:waermer',
    'Welche Federn halten den Vogelkörper besonders warm?',
    'Daunenfedern',
    ['Schwungfedern', 'Steuerfedern', 'Federkiele'],
    'Daunen sind locker gebaut und halten viel Luft fest. Das isoliert gegen Kälte.',
    VF.a,
  ),
  ms(
    'voegel:flug:eigenschaften',
    'Welche Eigenschaften der Vogelfeder helfen beim Fliegen?',
    ['Sie ist sehr leicht.', 'Die Fahne ist geschlossen und trotzdem elastisch.', 'Sie lässt sich verbiegen, ohne zu brechen.'],
    ['Sie ist hart wie ein Knochen.', 'Sie ist von Blutgefäßen durchzogen.'],
    'Federn bestehen aus Horn und sind tote Bildungen. Sie sind leicht und elastisch.',
    VF.a,
  ),
  gp(
    'voegel:flug:cloze-haekchen',
    'Ergänze den Satz zum Federbau.',
    'Die Äste der Federfahne werden durch kleine ___ an den Strahlen zusammengehalten.',
    [['Häkchen', 'Haken']],
    'Die Häkchen verzahnen benachbarte Strahlen. So entsteht eine glatte Tragfläche.',
    VF.a,
  ),
  cl(
    'voegel:flug:teilart',
    'Ist das ein Teil einer einzelnen Feder oder eine Federart?',
    ['Teil der Einzelfeder', 'Federart'],
    [
      ['Federschaft', 0],
      ['Federäste', 0],
      ['Federfahne', 0],
      ['Daunenfeder', 1],
      ['Schwungfeder', 1],
      ['Steuerfeder', 1],
    ],
    'Schaft, Äste und Fahne bauen eine Feder auf. Daunen-, Schwung- und Steuerfeder sind verschiedene Federarten.',
    VF.a,
  ),
  ce(
    'voegel:flug:fluegelform',
    'Wähle zu jeder Flügelform die passende Wirkung.',
    [
      ['Breite Flügel mit gespreizten Spitzen', 'Der Vogel kreist ohne Anstrengung in Aufwindluft'],
      ['Kurze, runde Flügel', 'Der Vogel startet schnell aus dem Stand'],
      ['Schmale, spitze Flügel', 'Der Vogel fliegt schnell und ausdauernd'],
    ],
    ['Der Vogel kann unter Wasser schwimmen'],
    'Die Flügelform ist ein Kompromiss aus Wendigkeit, Geschwindigkeit und Kraftersparnis.',
    VF.c,
  ),
  mc(
    'voegel:flug:mauser',
    'Was passiert bei der Mauser?',
    'Alte Federn fallen aus und neue wachsen nach.',
    ['Die Knochen werden hohl.', 'Die Flügel wachsen zu Flossen um.', 'Der Schnabel verliert seine Hornscheide.'],
    'Federn sind tot und nutzen sich ab. Mehrmals im Leben werden sie durch neue ersetzt.',
    VF.b,
  ),
  pm(
    'voegel:flug:federteile',
    'Welche Bedeutung hat jedes Federteil?',
    [
      ['Federkiel', 'hohles Ende, das in der Haut sitzt'],
      ['Federschaft', 'feste Mittelachse der Feder'],
      ['Federäste', 'Verzweigungen, die Strahlen tragen'],
      ['Federfahne', 'flächige Tragfläche der Feder'],
    ],
    'Federbalg: Speicher für Nahrung',
    'Kiel, Schaft, Äste und Fahne fügen sich zu einer leichten, tragfähigen Feder zusammen.',
    VF.a,
  ),
  cl(
    'voegel:flug:flugwaerme',
    'Dient die Federart dem Flug oder dem Wärmeschutz?',
    ['Flug', 'Wärmeschutz'],
    [
      ['Handschwingen', 0],
      ['Armschwingen', 0],
      ['Schwanzfedern zum Steuern', 0],
      ['Daunen', 1],
      ['Dichte Federschicht am Bauch', 1],
    ],
    'Schwingen und Schwanzfedern bestimmen den Flug, die weichen Daunen schützen vor Auskühlung.',
    VF.a,
  ),
)

// ─── LB5 Fortpflanzung und Brutpflege ───────────────────────────────────────

const VP = {
  a: fw(
    'Ein Vogelei ist eine vollständige kleine Lebenswelt für einen heranwachsenden Embryo. Es enthält alles, was bis zum Schlupf zum Wachsen gebraucht wird.',
    'Wikipedia: Vogelei',
    `${W}Vogelei`,
  ),
  b: fw(
    'Küken schlüpfen je nach Art in sehr unterschiedlichem Entwicklungsstand. Davon hängt ab, wie lange die Eltern sie versorgen müssen.',
    'Wikipedia: Nestflüchter',
    `${W}Nestfl%C3%BCchter`,
  ),
  c: fw(
    'Vogeleltern investieren viel Zeit und Energie in ihren Nachwuchs. Wie und wo sie das tun, unterscheidet sich von Art zu Art.',
    'Wikipedia: Brutpflege',
    `${W}Brutpflege`,
  ),
}

export const biNeuVoegelFortpflanzung: Topic['generate'] = pool(
  so(
    'voegel:fp:schluepfen',
    'Bringe die Schritte vom gelegten Ei bis zum Küken in die richtige Reihenfolge.',
    ['Die Henne legt das Ei', 'Die Henne bebrütet das Gelege', 'Der Embryo wächst auf dem Dotter', 'Das Küken pickt die Schale mit dem Eizahn auf', 'Das Küken schlüpft'],
    'Nach der Eiablage wärmt die Henne das Gelege. Der Embryo wächst heran und öffnet nach etwa drei Wochen die Schale von innen.',
    VP.a,
  ),
  pm(
    'voegel:fp:eiteile',
    'Welche Aufgabe hat jeder Teil des Hühnereis?',
    [
      ['Dotter', 'Nährstoffvorrat für den Embryo'],
      ['Eiklar', 'Wasserspeicher und Stoßpolster'],
      ['Kalkschale', 'fester Schutz mit winzigen Poren für Luft'],
      ['Luftkammer', 'Luftvorrat für das Küken kurz vor dem Schlupf'],
    ],
    'Milchdrüse: Nahrung für die Jungen',
    'Das Ei versorgt und schützt den Embryo, bis das Küken schlüpft.',
    VP.a,
  ),
  cl(
    'voegel:fp:art',
    'Ist die Vogelart ein Nesthocker oder ein Nestflüchter?',
    ['Nesthocker', 'Nestflüchter'],
    [
      ['Amsel', 0],
      ['Kohlmeise', 0],
      ['Turmfalke', 0],
      ['Stockente', 1],
      ['Haushuhn', 1],
      ['Graugans', 1],
    ],
    'Singvögel und Greifvögel schlüpfen unfertig, Enten, Gänse und Hühner sind beim Schlupf weit entwickelt.',
    VP.b,
  ),
  cl(
    'voegel:fp:schlupfmerkmal',
    'Zu welcher Gruppe gehört das Merkmal der Küken?',
    ['Nesthocker', 'Nestflüchter'],
    [
      ['Augen beim Schlupf geschlossen', 0],
      ['Nackt oder fast ohne Federn', 0],
      ['Werden lange von den Eltern gefüttert', 0],
      ['Dunenkleid und offene Augen', 1],
      ['Laufen kurz nach dem Schlupf', 1],
      ['Suchen bald selbst Nahrung', 1],
    ],
    'Nesthocker sind auf Wärme und Futter der Eltern angewiesen. Nestflüchter können früh selbstständig laufen und picken.',
    VP.b,
  ),
  ce(
    'voegel:fp:ursache',
    'Wähle zu jeder Ursache die passende Folge.',
    [
      ['Nesthocker schlüpfen unfertig', 'Die Eltern füttern sie lange im Nest'],
      ['Nestflüchter schlüpfen weit entwickelt', 'Sie folgen der Mutter schon kurz nach dem Schlupf'],
      ['Die Henne wendet die Eier regelmäßig', 'Der Embryo klebt nicht an der Schale fest'],
    ],
    ['Die Jungen trinken Milch der Mutter'],
    'Der Entwicklungsstand beim Schlupf bestimmt das Verhalten von Eltern und Jungen.',
    VP.b,
  ),
  mc(
    'voegel:fp:nestwozu',
    'Wozu bauen viele Vögel ein Nest?',
    'Es schützt Eier und Junge und hält sie warm.',
    ['Es dient als Nahrungsvorrat für den Winter.', 'Es ersetzt das Federkleid der Jungen.', 'Es markiert den Zugweg.'],
    'Im Nest liegen die Eier geschützt, und die Jungen finden Wärme und Deckung.',
    VP.c,
  ),
  pm(
    'voegel:fp:nestform',
    'Welcher Vogel baut welche Art von Nest?',
    [
      ['Amsel', 'Napfnest in Gebüsch oder Baum'],
      ['Buntspecht', 'Höhle im Baumstamm'],
      ['Mehlschwalbe', 'Lehmnest unter dem Dachvorsprung'],
      ['Feldlerche', 'Mulde am Boden'],
    ],
    'Fledermaus: Quartier auf dem Dachboden',
    'Nester sind je nach Art Napf, Höhle, Lehmbau oder Bodenmulde.',
    VP.c,
  ),
  ms(
    'voegel:fp:aufgaben',
    'Welche Aufgaben übernehmen Altvögel bei der Brutpflege?',
    ['Eier wärmen', 'Junge füttern', 'Junge vor Feinden schützen'],
    ['Den Jungen Milch geben', 'Eier unter Wasser ablegen'],
    'Vögel bebrüten, füttern und bewachen. Milch geben nur Säugetiere.',
    VP.c,
  ),
  gp(
    'voegel:fp:cloze-fluechter',
    'Ergänze den Satz über Küken von Hühnern.',
    'Küken, die schon kurz nach dem Schlupf laufen und picken, nennt man ___ .',
    [['Nestflüchter']],
    'Hühner, Enten und Gänse sind Nestflüchter und verlassen das Nest bald.',
    VP.b,
    'voegel:fp:grp-flucht',
  ),
  gp(
    'voegel:fp:cloze-hocker',
    'Ergänze den Satz über Singvögel.',
    'Junge Singvögel schlüpfen nackt und blind und werden im Nest gefüttert. Man nennt sie ___ .',
    [['Nesthocker']],
    'Nesthocker bleiben im Nest und sind auf die Fütterung durch die Eltern angewiesen.',
    VP.b,
    'voegel:fp:grp-flucht',
  ),
  mc(
    'voegel:fp:brutdauer',
    'Wie lange dauert es etwa, bis ein bebrütetes Hühnerei schlüpft?',
    'etwa 21 Tage',
    ['etwa 3 Tage', 'etwa 60 Tage', 'etwa 100 Tage'],
    'Ein Hühnerküken entwickelt sich in etwa drei Wochen im bebrüteten Ei.',
    VP.a,
  ),
  pm(
    'voegel:fp:besonder',
    'Welche Besonderheit der Brutpflege gehört zu welchem Vogel?',
    [
      ['Kuckuck', 'legt Eier in fremde Nester'],
      ['Kaiserpinguin', 'Männchen bebrütet das Ei auf den Füßen'],
      ['Haubentaucher', 'baut ein Schwimmnest auf dem Wasser'],
      ['Weißstorch', 'baut einen großen Horst oft auf Dächern'],
    ],
    'Buntspecht: Lehmnest unter dem Dach',
    'Die Brutpflege ist bei verschiedenen Vogelarten ganz unterschiedlich organisiert.',
    VP.c,
  ),
  mc(
    'voegel:fp:eizahn',
    'Wozu hat ein schlüpfendes Küken einen Eizahn?',
    'Er hilft, die Eischale von innen aufzubrechen.',
    ['Er dient später zum Zerkauen der Nahrung.', 'Er hält das Küken im Nest fest.', 'Er zeigt den Eltern das Alter an.'],
    'Der Eizahn sitzt auf dem Schnabel und fällt wenige Tage nach dem Schlupf ab.',
    VP.a,
  ),
  cl(
    'voegel:fp:eifunktion',
    'Versorgt der Eiteil den Embryo, oder schützt und stabilisiert er?',
    ['Versorgt den Embryo', 'Schützt und stabilisiert'],
    [
      ['Dotter', 0],
      ['Eiklar', 0],
      ['Kalkschale', 1],
      ['Schalenhaut', 1],
      ['Hagelschnur', 1],
    ],
    'Dotter und Eiklar liefern Nährstoffe und Wasser. Schale, Schalenhaut und Hagelschnur schützen und halten den Dotter in der Mitte.',
    VP.a,
  ),
)

// ─── LB5 Schnabelformen und Nahrung ─────────────────────────────────────────

const SCHNABEL_ASSET: AnatomyAsset = {
  id: 'vogel-schnabel-typen',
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
    'https://commons.wikimedia.org/wiki/File:Great_Spotted_Woodpecker_Portrait_(7142225643).jpg',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Vogelschnabel',
  fachwissenUrl: `${W}Vogelschnabel`,
  distractors: ['Siebschnabel', 'Röhrenschnabel', 'Kreuzschnabel', 'Säbelschnabel'],
  slots: [
    { id: 'haken', x: 13, y: 88, targetX: 13, targetY: 42, label: 'Hakenschnabel', functionDe: 'Beute festhalten und zerreißen', wissen: 'Der gebogene Hakenschnabel reißt Fleisch in Stücke.', concept: 'bio:k5:vogel:s:haken' },
    { id: 'kegel', x: 38, y: 88, targetX: 38, targetY: 42, label: 'Kegelschnabel', functionDe: 'Samen knacken', wissen: 'Der kurze, kräftige Kegelschnabel knackt harte Samen.', concept: 'bio:k5:vogel:s:kegel' },
    { id: 'pfriem', x: 62, y: 88, targetX: 62, targetY: 42, label: 'Pfriemschnabel', functionDe: 'Kleintiere aufpicken', wissen: 'Der spitze, schlanke Schnabel greift kleine Beute genau.', concept: 'bio:k5:vogel:s:pfriem' },
    { id: 'meissel', x: 87, y: 88, targetX: 87, targetY: 42, label: 'Meißelschnabel', functionDe: 'Holz aufmeißeln', wissen: 'Der gerade, harte Meißelschnabel schlägt Löcher ins Holz.', concept: 'bio:k5:vogel:s:meissel' },
  ],
}

const VS = {
  a: fw(
    'Der Schnabel ist das wichtigste Werkzeug der Vögel bei der Nahrungssuche. Seine Form ist je nach Art sehr verschieden.',
    'Wikipedia: Vogelschnabel',
    `${W}Vogelschnabel`,
  ),
  b: fw(
    'Was ein Vogel frisst, sieht man ihm von außen nicht sofort an. Beobachtung und Vergleich helfen bei der Einordnung.',
    'Wikipedia: Vogelschnabel',
    `${W}Vogelschnabel`,
  ),
}

export const biNeuVoegelSchnabel: Topic['generate'] = pool(
  lab('voegel:schn:bild', 'Beschrifte die Schnäbel der vier abgebildeten Vögel.', SCHNABEL_ASSET, VS.a, 4),
  pm(
    'voegel:schn:werkzeug',
    'Was leistet der Schnabel bei der Nahrungssuche?',
    [
      ['Kegelschnabel', 'Samen schälen und knacken'],
      ['Pfriemschnabel', 'Insekten aus Ritzen ziehen'],
      ['Meißelschnabel', 'Löcher in Holz schlagen'],
      ['Hakenschnabel', 'Fleisch in Stücke reißen'],
    ],
    'Zähne: Fleisch kauen',
    'Jede Schnabelform ist für eine bestimmte Art des Nahrungserwerbs gebaut.',
    VS.a,
  ),
  cl(
    'voegel:schn:vogelform',
    'Welche Schnabelform gehört zu welchem Vogel?',
    ['Kegelschnabel', 'Hakenschnabel', 'Pfriemschnabel', 'Meißelschnabel'],
    [
      ['Kernbeißer', 0],
      ['Sperber', 1],
      ['Zaunkönig', 2],
      ['Schwarzspecht', 3],
      ['Turmfalke', 1],
    ],
    'Kernbeißer knacken Kerne, Sperber und Falken reißen Beute, der Zaunkönig pickt Insekten, der Specht meißelt Holz.',
    VS.b,
  ),
  pm(
    'voegel:schn:besonders',
    'Wie holt sich der Vogel mit seinem besonderen Schnabel die Nahrung?',
    [
      ['Löffler (Löffelschnabel)', 'schwenkt den Schnabel durchs Wasser und fängt Kleintiere'],
      ['Stockente (Seihschnabel)', 'filtert Nahrung mit Hornlamellen aus dem Wasser'],
      ['Fichtenkreuzschnabel', 'spreizt Zapfenschuppen und holt Samen heraus'],
      ['Eisvogel (Spießschnabel)', 'greift Fische im Sturzflug'],
    ],
    'Schwalbe: sucht Beute nur am Boden',
    'Besondere Schnabelformen sind Anpassungen an ganz bestimmte Nahrung.',
    VS.b,
  ),
  ce(
    'voegel:schn:form',
    'Wähle zu jeder Schnabelbesonderheit die passende Wirkung.',
    [
      ['Langer, dünner Schnabel (Schnepfe)', 'Würmer im weichen Boden werden ertastet'],
      ['Breiter Seihschnabel mit Lamellen (Ente)', 'Kleintiere werden aus dem Wasser gesiebt'],
      ['Kehlsack am Schnabel (Pelikan)', 'Fische werden mit dem Schnabel aus dem Wasser geschöpft'],
    ],
    ['Blüten werden wie bei Insekten bestäubt'],
    'Diese Schnabelformen sind eng an den Lebensraum und die Nahrung angepasst.',
    VS.b,
  ),
  mc(
    'voegel:schn:kernbeisser',
    'Warum kann ein Kernbeißer Kirschkerne knacken?',
    'Sein kräftiger Schnabel übt hohen Druck aus.',
    ['Er hat scharfe Zähne im Schnabel.', 'Er besitzt einen langen Spießschnabel.', 'Er hat einen dehnbaren Kehlsack am Hals.'],
    'Kegelschnäbel sind kurz und dick und besitzen kräftige Kiefermuskeln.',
    VS.a,
  ),
  mc(
    'voegel:schn:pfriem',
    'Welche Nahrung passt zu einem Pfriemschnabel?',
    'Insekten und Spinnen',
    ['Harte Nüsse und Kerne', 'Große Säugetiere', 'Plankton im Meer'],
    'Spitze, schlanke Schnäbel eignen sich zum genauen Aufpicken kleiner Beutetiere.',
    VS.a,
  ),
  ms(
    'voegel:schn:aussagen',
    'Welche Aussagen über den Vogelschnabel stimmen?',
    ['Die Schnabelform passt zur Nahrung.', 'Der Schnabel ist von Horn überzogen.', 'Vögel mit ähnlichen Schnäbeln ernähren sich oft ähnlich.'],
    ['Jeder Vogel kann mit jedem Schnabel jede Nahrung nutzen.', 'Der Schnabel enthält bei den meisten Vögeln Zähne.'],
    'Schnabelform und Nahrung gehören eng zusammen; Zähne fehlen allen Vögeln.',
    VS.b,
  ),
  gp(
    'voegel:schn:cloze-specht',
    'Ergänze den Satz zum Specht.',
    'Der Specht schlägt mit seinem ___ Löcher in Baumstämme.',
    [['Meißelschnabel', 'Schnabel', 'Meißel']],
    'Der gerade, harte Schnabel des Spechts hält den Schlägen stand.',
    VS.a,
  ),
  gp(
    'voegel:schn:cloze-haken',
    'Ergänze den Satz zu den Greifvögeln.',
    'Greifvögel zerreißen ihre Beute mit dem ___ .',
    [['Hakenschnabel', 'Haken', 'Hakenförmigen Schnabel']],
    'Der gebogene Schnabel der Greifvögel hält und zerteilt die Beute.',
    VS.a,
  ),
  cl(
    'voegel:schn:nahrung',
    'Welche Hauptnahrung gehört zu welchem Vogel?',
    ['Samen', 'Insekten', 'Fleisch oder Fisch'],
    [
      ['Kernbeißer', 0],
      ['Buchfink', 0],
      ['Rotkehlchen', 1],
      ['Zaunkönig', 1],
      ['Mäusebussard', 2],
      ['Eisvogel', 2],
    ],
    'Die Hauptnahrung lässt sich an Schnabelform und Lebensweise ablesen.',
    VS.b,
  ),
  mc(
    'voegel:schn:kreuz',
    'Wie kommt der Fichtenkreuzschnabel an die Samen im Zapfen?',
    'Er spreizt mit gekreuzten Spitzen die Schuppen auf.',
    ['Er bohrt mit dem Schnabel Löcher in die Rinde.', 'Er filtert die Samen aus dem Wasser der Bäche.', 'Er schlägt die Zapfen auf einen harten Boden.'],
    'Die gekreuzten Spitzen wirken wie ein Hebel zwischen den Schuppen.',
    VS.b,
  ),
  ce(
    'voegel:schn:umgekehrt',
    'Welche Nahrung führt zu welcher Schnabelform?',
    [
      ['Hartschalige Samen', 'kurzer, kräftiger Kegelschnabel'],
      ['Fische im Wasser greifen', 'langer, spitzer Schnabel'],
      ['Insektenlarven unter Rinde', 'Meißelschnabel'],
    ],
    ['Nektar aus Orchideen führt zu einem Hakenschnabel'],
    'Die Nahrung wirkt als Anpassungsdruck auf die Form des Schnabels.',
    VS.a,
  ),
  cl(
    'voegel:schn:passt',
    'Passt die Schnabelform zur genannten Nahrung?',
    ['Passt', 'Passt nicht'],
    [
      ['Kegelschnabel: Samen knacken', 0],
      ['Hakenschnabel: Beute zerreißen', 0],
      ['Seihschnabel: Kleintiere filtern', 0],
      ['Meißelschnabel: Nektar saugen', 1],
      ['Pfriemschnabel: Nüsse knacken', 1],
    ],
    'Meißelschnäbel arbeiten Holz auf, und Pfriemschnäbel sind für harte Nüsse zu schwach.',
    VS.a,
  ),
)

// ─── LB5 Revier, Balz und Gesang ────────────────────────────────────────────

const VV = {
  a: fw(
    'Im Frühling beginnt für viele Vogelarten die Brutzeit. Die Männchen zeigen jetzt oft ein ganz anderes Verhalten als im Winter.',
    'Wikipedia: Revierverhalten',
    `${W}Revierverhalten`,
  ),
  b: fw(
    'Vor der Paarung muss sich ein Paar finden. Dabei spielen auffällige Signale eine große Rolle.',
    'Wikipedia: Balz',
    `${W}Balz`,
  ),
  c: fw(
    'Vögel verständigen sich über Laute. Jeder Laut hat eine eigene Bedeutung, die der Empfänger versteht.',
    'Wikipedia: Vogelstimme',
    `${W}Vogelstimme`,
  ),
}

export const biNeuVoegelVerhalten: Topic['generate'] = pool(
  pm(
    'voegel:verh:funktion',
    'Welche Funktion hat welche Lautäußerung oder Verhaltensweise?',
    [
      ['Reviergesang', 'Rivalen fernhalten und Weibchen anlocken'],
      ['Balzflug', 'dem Weibchen die Stärke des Männchens zeigen'],
      ['Warnruf', 'Artgenossen vor einem Feind alarmieren'],
      ['Bettelruf', 'Futter von den Eltern einfordern'],
    ],
    'Mauser: Federn wechseln',
    'Rufe und Gesang erfüllen genau abgegrenzte Aufgaben.',
    VV.c,
  ),
  cl(
    'voegel:verh:revierbalz',
    'Gehört das Verhalten zum Revierverhalten oder zur Balz?',
    ['Revierverhalten', 'Balzverhalten'],
    [
      ['Grenzen mit Gesang markieren', 0],
      ['Eindringling verjagen', 0],
      ['Nistplatz verteidigen', 0],
      ['Rad schlagen', 1],
      ['Schmuckfedern vorzeigen', 1],
      ['Dem Weibchen Futter überreichen', 1],
    ],
    'Revierverhalten sichert den Besitz, Balz wirbt um einen Partner.',
    VV.b,
  ),
  cl(
    'voegel:verh:rufe',
    'Welche Art von Lautäußerung ist das?',
    ['Warnruf', 'Bettelruf', 'Reviergesang'],
    [
      ['Scharfe Rufe beim Anflug eines Falken', 0],
      ['Aufgeregte Alarmrufe der Amsel bei einer Katze', 0],
      ['Lautes Piepen eines Jungvogels im Nest', 1],
      ['Gesperrter Schnabel und Rufe vor den Eltern', 1],
      ['Lange Strophen von der Baumspitze', 2],
    ],
    'Die Lautäußerungen unterscheiden sich in Klang, Anlass und Empfänger.',
    VV.c,
  ),
  ce(
    'voegel:verh:wirkung',
    'Wähle zu jedem Verhalten die passende Wirkung beim Empfänger.',
    [
      ['Warnruf der Amsel', 'Andere Vögel suchen Deckung'],
      ['Bettelruf des Jungen', 'Ein Altvogel bringt Futter'],
      ['Drohhaltung im Revier', 'Der Rivale zieht sich zurück'],
    ],
    ['Der Rivale beginnt zu mausern'],
    'Signale lösen beim Empfänger Reaktionen aus, die der Art nützen.',
    VV.c,
  ),
  mc(
    'voegel:verh:revierwozu',
    'Wozu dient einem Vogelpaar ein Revier?',
    'Es sichert Nahrung und Nistplatz.',
    ['Es schützt vor der Mauser im Herbst.', 'Es verhindert den Vogelzug im Herbst.', 'Es ersetzt das Nest vollständig.'],
    'Wer ein Revier besitzt, findet genug Futter für die Jungen und hat Platz zum Nisten.',
    VV.a,
  ),
  mc(
    'voegel:verh:maennchen',
    'Warum singen im Frühling vor allem Männchen?',
    'Sie markieren das Revier und locken Weibchen.',
    ['Sie üben damit das Fliegen im Frühling.', 'Sie rufen die Küken zum Futterplatz.', 'Sie wärmen damit die Eier im Nest.'],
    'Der Gesang erfüllt zwei Aufgaben: Rivalen fernhalten und Weibchen anlocken.',
    VV.a,
  ),
  ms(
    'voegel:verh:balz',
    'Welche Verhaltensweisen gehören zur Balz?',
    ['Tanz oder Balzflug', 'Zeigen auffälliger Federn', 'Werbegesang'],
    ['Füttern der Jungen im Nest', 'Mauser im Spätsommer', 'Abwehr von Nestfeinden'],
    'Balz dient dem Werben. Füttern, Mauser und Abwehr gehören zu anderen Lebensbereichen.',
    VV.b,
  ),
  gp(
    'voegel:verh:cloze-revier',
    'Ergänze den Satz zum Gesang.',
    'Mit ihrem Gesang grenzen Männchen ihr ___ gegen Rivalen ab.',
    [['Revier']],
    'Der Gesang macht anderen Männchen hörbar, dass das Gebiet besetzt ist.',
    VV.a,
  ),
  gp(
    'voegel:verh:cloze-balz',
    'Ergänze den Satz zum Werbeverhalten.',
    'Das auffällige Werbeverhalten eines Männchens um ein Weibchen nennt man ___ .',
    [['Balz']],
    'Zur Balz gehören je nach Art Tänze, Gesänge und das Zeigen von Schmuck.',
    VV.b,
  ),
  so(
    'voegel:verh:brutzyklus',
    'Bringe die Abschnitte des Brutjahres eines Singvogels in die richtige Reihenfolge.',
    ['Revier besetzen', 'Balz und Paarung', 'Nestbau', 'Brüten', 'Junge füttern'],
    'Erst wenn das Revier besetzt ist, folgen Partnerwerbung, Nestbau, Brut und Aufzucht.',
    VV.a,
  ),
  pm(
    'voegel:verh:vogelbalz',
    'Welcher Vogel zeigt welches Verhalten?',
    [
      ['Pfau', 'schlägt ein Rad aus Schmuckfedern'],
      ['Haubentaucher', 'führt einen Balztanz auf dem Wasser auf'],
      ['Kranich', 'tanzt mit Hüpfern und Verbeugungen'],
      ['Rotkehlchen', 'verteidigt sein Revier singend auch im Herbst'],
    ],
    'Stockente: baut ein Lehmnest',
    'Balz und Revierverteidigung sehen bei jeder Art anders aus.',
    VV.b,
  ),
  mc(
    'voegel:verh:drohen',
    'Ein Vogel plustert sich vor einem eindringenden Rivalen auf und breitet die Flügel. Welches Verhalten ist das?',
    'Drohverhalten',
    ['Balzflug', 'Brutpflege', 'Zugverhalten'],
    'Drohen soll den Rivalen vertreiben, ohne dass es zum Kampf kommt.',
    VV.a,
  ),
  cl(
    'voegel:verh:beobdeut',
    'Ist das eine Beobachtung oder eine Deutung?',
    ['Beobachtung', 'Deutung'],
    [
      ['Die Amsel sitzt auf dem Dachfirst und singt.', 0],
      ['Zwei Männchen fliegen aufeinander zu.', 0],
      ['Sie grenzt damit ihr Revier ab.', 1],
      ['Die beiden kämpfen um das Revier.', 1],
    ],
    'Eine Beobachtung beschreibt, was man sieht oder hört. Eine Deutung erklärt, warum es geschieht.',
    VV.a,
  ),
)

// ─── LB5 Schutz und Artenschutz ─────────────────────────────────────────────

const VZ = {
  a: fw(
    'Viele heimische Vogelarten sind seltener geworden. Die Ursachen liegen meist in der veränderten Landschaft und im Alltag der Menschen.',
    'NABU: Vogelschutz',
    'https://www.nabu.de/tiere-und-pflanzen/voegel/vogelschutz/',
  ),
  b: fw(
    'Im Garten und am Haus lässt sich mit wenig Aufwand viel für Vögel tun. Wichtig ist, vorher zu wissen, was die jeweilige Art braucht.',
    'NABU: Vögel im Garten',
    'https://www.nabu.de/tiere-und-pflanzen/voegel/helfen/',
  ),
  c: fw(
    'Der Schutz bedrohter Tier- und Pflanzenarten ist eine Aufgabe von Gesellschaft und Politik. Dafür gibt es Gesetze, Listen und besondere Gebiete.',
    'Wikipedia: Artenschutz',
    `${W}Artenschutz`,
  ),
}

export const biNeuVoegelSchutz: Topic['generate'] = pool(
  cl(
    'voegel:schutz:gefahrhilfe',
    'Ist die Sache eine Gefahr oder eine Hilfe für Vögel?',
    ['Gefahr', 'Hilfe'],
    [
      ['Glasfassade ohne Markierung', 0],
      ['Freilaufende Katzen am Brutplatz', 0],
      ['Insektengift auf Feldern', 0],
      ['Nistkasten aufhängen', 1],
      ['Hecke aus heimischen Sträuchern', 1],
      ['Flache Vogeltränke aufstellen', 1],
    ],
    'Gefahren nehmen Vögeln Leben und Nahrung, Hilfen geben ihnen Brutplatz, Deckung und Wasser.',
    VZ.a,
  ),
  pm(
    'voegel:schutz:massnahme',
    'Welche Maßnahme hilft auf welche Weise?',
    [
      ['Nistkasten', 'zusätzlicher Brutplatz'],
      ['Heimische Hecke', 'Deckung und Nahrung durch Beeren und Insekten'],
      ['Muster auf Glasscheiben', 'weniger Anflugunfälle'],
      ['Vogeltränke', 'Wasser zum Trinken und Baden'],
    ],
    'Kurz gemähter Rasen: mehr Insekten für Vögel',
    'Gute Vogelhilfe bedeutet immer: Brutplatz, Nahrung oder Sicherheit verbessern.',
    VZ.b,
  ),
  ce(
    'voegel:schutz:folge',
    'Wähle zu jeder Ursache die passende Folge.',
    [
      ['Hecken und Feuchtwiesen verschwinden', 'Brut- und Nahrungsplätze gehen verloren'],
      ['Durch Gifteinsatz gibt es weniger Insekten', 'Jungvögel finden weniger Nahrung'],
      ['Ein Gebiet wird zum Schutzgebiet', 'Brutvögel bleiben dort ungestört'],
    ],
    ['Mehr Futterhäuschen lassen Vögel das Fliegen verlernen'],
    'Lebensraum und Nahrung bestimmen den Bestand einer Vogelart.',
    VZ.a,
  ),
  mc(
    'voegel:schutz:hecke',
    'Warum sollte man Hecken im Frühjahr und Sommer nicht stark zurückschneiden?',
    'Dort brüten Vögel, ihre Nester würden zerstört.',
    ['Die Hecke wächst dann nicht mehr nach.', 'Die Vögel verlernen sonst ihren Gesang.', 'Die Hecke braucht Frost zum Wachsen.'],
    'In Hecken sitzen oft Nester von Amsel, Heckenbraunelle oder Grasmücke.',
    VZ.b,
  ),
  mc(
    'voegel:schutz:einflug',
    'Ein Nistkasten für Blaumeisen hat ein kleineres Einflugloch als einer für Kohlmeisen. Warum?',
    'Das kleine Loch hält größere Vögel und Fressfeinde fern.',
    ['Blaumeisen können nicht durch größere Löcher fliegen.', 'Das Loch hält die Wärme im Kasten.', 'Das Loch macht den Kasten lauter.'],
    'Je nach Vogelart sind passende Lochgrößen wichtig, damit nur die gewünschte Art einzieht.',
    VZ.b,
  ),
  ms(
    'voegel:schutz:helfen',
    'Welche Maßnahmen helfen heimischen Vögeln?',
    ['Nisthilfen anbieten', 'Naturnahe Gärten mit heimischen Sträuchern', 'Gebäudebrüter wie Schwalben nicht vertreiben'],
    ['Möglichst viele Insektengifte einsetzen', 'Hecken im Mai radikal kürzen'],
    'Schutz bedeutet Lebensraum und Nahrung erhalten, nicht beides vernichten.',
    VZ.b,
  ),
  gp(
    'voegel:schutz:cloze-artenschutz',
    'Ergänze den Satz.',
    'Wenn man bedrohte Arten durch den Schutz ihrer Lebensräume erhält, spricht man von ___ .',
    [['Artenschutz']],
    'Artenschutz setzt vor allem beim Lebensraum an, denn ohne ihn lassen sich Bestände nicht halten.',
    VZ.c,
  ),
  pm(
    'voegel:schutz:gegen',
    'Welche Gegenmaßnahme passt zu welcher Gefahr?',
    [
      ['Durchsichtige Glasscheibe', 'Muster aufkleben'],
      ['Katze am Brutplatz', 'Brutplatz katzensicher anbringen'],
      ['Störung von Bodenbrütern', 'Betretungsverbot im Schutzgebiet'],
      ['Futtermangel im Winter', 'Futterstelle mit Körnern'],
    ],
    'Insektizid: Feld stärker spritzen',
    'Für jede Gefahr gibt es eine passende Schutzmaßnahme.',
    VZ.b,
  ),
  cl(
    'voegel:schutz:futter',
    'Ist das Winterfutter geeignet oder ungeeignet?',
    ['Geeignet', 'Ungeeignet'],
    [
      ['Sonnenblumenkerne', 0],
      ['Haferflocken', 0],
      ['Meisenknödel ohne Netz', 0],
      ['Altes Brot', 1],
      ['Gesalzene Essensreste', 1],
      ['Meisenknödel im Plastiknetz', 1],
    ],
    'Salz und Brot schaden den Vögeln, und Plastiknetze können sich um die Füße wickeln.',
    VZ.b,
  ),
  mc(
    'voegel:schutz:rotelliste',
    'Was zeigt eine Rote Liste?',
    'Welche Arten gefährdet sind und wie stark.',
    ['Welche Arten besonders häufig sind.', 'Welche Vögel Zugvögel sind.', 'Welche Arten man füttern darf.'],
    'Rote Listen werden von Fachleuten erstellt und helfen, Schutzmaßnahmen zu planen.',
    VZ.c,
  ),
  so(
    'voegel:schutz:nistkasten',
    'Bringe das Jahr eines Nistkastens in die richtige Reihenfolge.',
    ['Im Spätwinter aufhängen', 'Im Frühjahr brüten die Vögel', 'Die Jungvögel fliegen aus', 'Im Herbst den Kasten reinigen'],
    'Der Kasten hängt schon im Winter, damit ihn die Vögel zu Beginn der Brutzeit finden. Nach dem Ausfliegen wird er gesäubert.',
    VZ.b,
  ),
  cl(
    'voegel:schutz:natuermensch',
    'Ist die Gefahr natürlich oder vom Menschen verursacht?',
    ['Natürliche Gefahr', 'Vom Menschen verursacht'],
    [
      ['Fressfeind Marder', 0],
      ['Sehr kalter Winter', 0],
      ['Dauerregen in der Brutzeit', 0],
      ['Glasscheibe an Gebäuden', 1],
      ['Straßenverkehr', 1],
      ['Verlust von Hecken', 1],
    ],
    'Natürliche Gefahren gehören zum Leben der Art. Vom Menschen verursachte Gefahren lassen sich oft vermeiden.',
    VZ.a,
  ),
  gp(
    'voegel:schutz:cloze-gebiet',
    'Ergänze den Satz.',
    'Ein Gebiet, in dem Tiere und Pflanzen besonders geschützt sind, heißt ___ .',
    [['Schutzgebiet', 'Naturschutzgebiet']],
    'In Naturschutzgebieten sind Eingriffe wie Bebauung oder starke Störungen eingeschränkt.',
    VZ.c,
  ),
  pm(
    'voegel:schutz:gebaeude',
    'Welcher Gebäudebrüter nutzt welchen Brutplatz?',
    [
      ['Mauersegler', 'Spalten unter Dachziegeln'],
      ['Mehlschwalbe', 'Lehmnest unter dem Dachvorsprung'],
      ['Turmfalke', 'Nischen an Kirchtürmen'],
      ['Hausrotschwanz', 'Nischen an Mauern und Balken'],
    ],
    'Haubentaucher: Schwimmnest im Schilf',
    'Wer Gebäude saniert, sollte Brutplätze erhalten oder Ersatz schaffen.',
    VZ.b,
  ),
)

/** Kurvenzeichnen (Biologie): setzt Identität und Fachwissen. */
export const cv =
  (k: string, input: Omit<CurveDrawTaskInput, 'dedupeKey'>, f: Fachwissen, g?: string): Gen =>
  () =>
    tag({ ...curveDrawTask(input), fachwissen: f }, k, g)

export { cdSamplesFromFunction }

// ─── LB6 Säugetiere – Überblick ─────────────────────────────────────────────

const SU = {
  a: fw(
    'Säugetiere sind die Wirbeltiergruppe, zu der auch der Mensch gehört. Typisch sind ein vielseitiges Gebiss und eine besondere Art der Jungenaufzucht.',
    'Wikipedia: Säugetiere',
    `${W}S%C3%A4ugetiere`,
  ),
  b: fw(
    'Säugetiere besiedeln fast alle Lebensräume der Erde. Ihr Körperbau verrät, wo sie leben.',
    'Wikipedia: Säugetiere',
    `${W}S%C3%A4ugetiere`,
  ),
  c: fw(
    'Zoologen ordnen die Säugetiere in Gruppen. Dabei schauen sie vor allem auf Zähne, Füße und Lebensweise.',
    'Wikipedia: Systematik der Säugetiere',
    `${W}Systematik_der_S%C3%A4ugetiere`,
  ),
}

export const biNeuSaeugetiere: Topic['generate'] = pool(
  pm(
    'saeuger:ueb:merkmal',
    'Welche Bedeutung hat jedes Säugetiermerkmal?',
    [
      ['Fell', 'Wärmeschutz für den gleichwarmen Körper'],
      ['Milchdrüsen', 'Ernährung der Jungen in der ersten Zeit'],
      ['Zwerchfell', 'Atemmuskel, der die Lunge belüftet'],
      ['Gebiss mit verschiedenen Zahnarten', 'Nahrung wird auf unterschiedliche Weise zerkleinert'],
    ],
    'Kiemen: Atmung im Wasser',
    'Haare, Milchdrüsen, Zwerchfell und ein vielseitiges Gebiss kennzeichnen die Säugetiere.',
    SU.a,
  ),
  cl(
    'saeuger:ueb:saeugerjanein',
    'Welche dieser Tiere sind Säugetiere?',
    ['Säugetier', 'Kein Säugetier'],
    [
      ['Hausmaus', 0],
      ['Blauwal', 0],
      ['Fledermaus', 0],
      ['Hai', 1],
      ['Krokodil', 1],
      ['Pinguin', 1],
    ],
    'Wale und Fledermäuse säugen ihre Jungen und sind daher Säugetiere. Hai, Krokodil und Pinguin gehören zu anderen Wirbeltierklassen.',
    SU.a,
  ),
  cl(
    'saeuger:ueb:lebensraum',
    'In welchem Lebensraum leben diese Säugetiere hauptsächlich?',
    ['Land', 'Wasser', 'Luft'],
    [
      ['Rotfuchs', 0],
      ['Feldhase', 0],
      ['Delfin', 1],
      ['Seehund', 1],
      ['Fledermaus', 2],
      ['Flughund', 2],
    ],
    'Säugetiere nutzen auch Wasser und Luft als Lebensraum, behalten dabei aber ihre Säugetiermerkmale.',
    SU.b,
  ),
  cl(
    'saeuger:ueb:gruppe',
    'Zu welcher Säugetiergruppe gehört das Tier?',
    ['Raubtier', 'Nagetier', 'Paarhufer'],
    [
      ['Wolf', 0],
      ['Dachs', 0],
      ['Biber', 1],
      ['Eichhörnchen', 1],
      ['Reh', 2],
      ['Wildschwein', 2],
    ],
    'Wolf und Dachs gehören zu den Raubtieren, Biber und Eichhörnchen zu den Nagetieren, Reh und Wildschwein zu den Paarhufern.',
    SU.c,
  ),
  ce(
    'saeuger:ueb:folge',
    'Wähle zu jedem Merkmal die passende Folge.',
    [
      ['Fell mit eingeschlossener Luftschicht', 'Der Körper bleibt auch bei Kälte warm'],
      ['Säugen der Jungen', 'Die Jungen wachsen mit Muttermilch auf'],
      ['Zwerchfell senkt sich', 'Die Lunge füllt sich mit Luft'],
    ],
    ['Der Körper nimmt die Temperatur der Umgebung an'],
    'Fell, Milch und Zwerchfell erfüllen klare Aufgaben für Wärme, Ernährung und Atmung.',
    SU.a,
  ),
  mc(
    'saeuger:ueb:nurmilch',
    'Welches Merkmal haben nur Säugetiere?',
    'Milchdrüsen',
    ['Lungenatmung', 'Gleichwarmer Körper', 'Wirbelsäule'],
    'Lungenatmung, Gleichwärme und Wirbelsäule gibt es auch bei Vögeln. Milchdrüsen kommen nur bei Säugetieren vor.',
    SU.a,
  ),
  mc(
    'saeuger:ueb:delfin',
    'Warum gehört der Delfin zu den Säugetieren und nicht zu den Fischen?',
    'Er atmet Luft und säugt Junge.',
    ['Er hat eine kräftige Schwanzflosse.', 'Er lebt dauerhaft im Meerwasser.', 'Er hat eine schnittige Stromlinienform.'],
    'Lebensraum und Körperform sind Anpassungen. Entscheidend für die Einordnung sind Lungenatmung und das Säugen.',
    SU.b,
  ),
  ms(
    'saeuger:ueb:welche',
    'Welche Tiere sind Säugetiere?',
    ['Delfin', 'Igel', 'Eichhörnchen'],
    ['Zauneidechse', 'Kormoran', 'Karpfen'],
    'Delfin, Igel und Eichhörnchen säugen ihre Jungen. Eidechse, Kormoran und Karpfen sind Kriechtier, Vogel und Fisch.',
    SU.a,
  ),
  gp(
    'saeuger:ueb:cloze-milch',
    'Ergänze den Satz zur Aufzucht der Jungen.',
    'Säugetiere ernähren ihre Jungen in den ersten Wochen mit ___ .',
    [['Milch', 'Muttermilch']],
    'Die Milch wird in den Milchdrüsen der Mutter gebildet und enthält alle wichtigen Nährstoffe.',
    SU.a,
  ),
  pm(
    'saeuger:ueb:besonder',
    'Welche Besonderheit passt zu welchem Säugetier?',
    [
      ['Igel', 'Stacheln aus umgebauten Haaren'],
      ['Fledermaus', 'fliegt mit Flughäuten zwischen den Fingern'],
      ['Blauwal', 'lebt im Meer und atmet an der Oberfläche'],
      ['Schnabeltier', 'legt Eier, säugt aber seine Jungen'],
    ],
    'Strauß: flugunfähig mit Federn',
    'Auch ungewöhnliche Säugetiere erkennt man an Milchdrüsen und Haaren.',
    SU.b,
  ),
  cl(
    'saeuger:ueb:ernaehrung',
    'Wovon ernährt sich das Säugetier hauptsächlich?',
    ['Pflanzenfresser', 'Fleischfresser', 'Allesfresser'],
    [
      ['Reh', 0],
      ['Feldhase', 0],
      ['Wolf', 1],
      ['Wildkatze', 1],
      ['Wildschwein', 2],
      ['Braunbär', 2],
    ],
    'Die Hauptnahrung hängt vom Gebiss und der Lebensweise ab.',
    SU.c,
  ),
  gp(
    'saeuger:ueb:cloze-gleichwarm',
    'Ergänze den Satz zur Körpertemperatur.',
    'Säugetiere halten ihre Körpertemperatur konstant, sie sind ___ .',
    [['gleichwarm', 'Gleichwarm']],
    'Gleichwarme Tiere sind von der Außentemperatur weitgehend unabhängig, brauchen dafür aber viel Energie.',
    SU.a,
  ),
  ms(
    'saeuger:ueb:aussagen',
    'Welche Aussagen über Säugetiere stimmen?',
    ['Sie atmen mit Lungen.', 'Ihre Jungen werden mit Milch ernährt.', 'Sie sind gleichwarm.'],
    ['Alle Säugetiere legen Eier.', 'Alle Säugetiere leben an Land.'],
    'Bei den meisten Säugetieren wachsen die Jungen im Mutterleib heran, und Wale und Fledermäuse leben nicht an Land.',
    SU.a,
  ),
  so(
    'saeuger:ueb:entwicklung',
    'Bringe die Lebensabschnitte eines Säugetiers in die richtige Reihenfolge.',
    ['Geburt', 'Ernährung mit Muttermilch', 'Umstellung auf feste Nahrung', 'Geschlechtsreife'],
    'Junge Säugetiere trinken zuerst Milch, werden dann entwöhnt und fressen wie die Erwachsenen, bevor sie fortpflanzungsfähig sind.',
    SU.a,
  ),
)

// ─── LB6 Merkmale und Gebiss ────────────────────────────────────────────────

const SM = {
  a: fw(
    'Im Mund der Säugetiere sitzen Zähne mit unterschiedlicher Form. Jede Form eignet sich für eine bestimmte Arbeit beim Fressen.',
    'Wikipedia: Gebiss',
    `${W}Gebiss`,
  ),
  b: fw(
    'Aus dem Gebiss eines Tieres lässt sich oft ablesen, wovon es sich ernährt. Forscher untersuchen deshalb Schädel von lebenden und ausgestorbenen Tieren.',
    'Wikipedia: Gebiss',
    `${W}Gebiss`,
  ),
  c: fw(
    'Der Mensch bekommt zweimal im Leben Zähne. Gesunde Zähne müssen regelmäßig gepflegt werden.',
    'Wikipedia: Zahn',
    `${W}Zahn`,
  ),
}

export const biNeuSaeugerMerkmale: Topic['generate'] = pool(
  lab('saeuger:geb:loewe', 'Beschrifte die Zähne am Schädel eines Raubtiers.', LION_TEETH_ASSET, SM.b, 3),
  lab('saeuger:geb:pferd', 'Beschrifte die Zähne am Schädel eines Pflanzenfressers.', HORSE_SKULL_TEETH_ASSET, SM.b, 3),
  lab('saeuger:geb:schwein', 'Beschrifte die Zähne am Schädel eines Allesfressers.', PIG_SKULL_TEETH_ASSET, SM.b, 3),
  pm(
    'saeuger:geb:zahnart',
    'Welche Aufgabe hat welche Zahnart?',
    [
      ['Schneidezähne', 'Nahrung abbeißen und abschneiden'],
      ['Eckzähne', 'Beute festhalten und töten'],
      ['Reißzähne', 'Fleisch scherenartig zerteilen'],
      ['Backenzähne', 'Nahrung zerreiben und mahlen'],
    ],
    'Stoßzähne: Wurzeln ausgraben',
    'Jede Zahnart ist auf eine Tätigkeit beim Fressen spezialisiert.',
    SM.a,
  ),
  cl(
    'saeuger:geb:typ',
    'Zu welchem Ernährungstyp passt das Gebissmerkmal?',
    ['Fleischfresser', 'Pflanzenfresser', 'Allesfresser'],
    [
      ['Große, spitze Eckzähne', 0],
      ['Scherend wirkende Reißzähne', 0],
      ['Breite Backenzähne mit Schmelzfalten', 1],
      ['Schneidezähne zum Abbeißen von Gras', 1],
      ['Spitze und flache Backenzähne gemischt', 2],
      ['Gebiss für Fleisch und Pflanzen geeignet', 2],
    ],
    'Spitze, scherende Zähne zerteilen Fleisch, breite Mahlzähne zermahlen Pflanzen, gemischte Zähne passen zu beidem.',
    SM.b,
  ),
  cl(
    'saeuger:geb:tier',
    'Welches Gebiss hat das Tier?',
    ['Raubtiergebiss', 'Pflanzenfressergebiss', 'Allesfressergebiss'],
    [
      ['Löwe', 0],
      ['Wolf', 0],
      ['Pferd', 1],
      ['Reh', 1],
      ['Wildschwein', 2],
      ['Braunbär', 2],
    ],
    'Löwe und Wolf jagen, Pferd und Reh fressen Pflanzen, Wildschwein und Braunbär nutzen beides.',
    SM.b,
  ),
  ce(
    'saeuger:geb:folge',
    'Wähle zu jedem Zahnmerkmal die passende Folge.',
    [
      ['Reißzähne', 'Fleisch wird scherenartig zerteilt'],
      ['Breite Backenzähne mit Schmelzfalten', 'Pflanzenfasern werden zermahlen'],
      ['Nagezähne wachsen ständig nach', 'Die Abnutzung beim Nagen wird ausgeglichen'],
    ],
    ['Kleine Zähne lassen die Beute unzerkleinert im Magen ankommen'],
    'Form und Wachstum der Zähne gleichen die Belastung durch die Nahrung aus.',
    SM.a,
  ),
  mc(
    'saeuger:geb:menschzaehne',
    'Wie viele Zähne hat ein vollständiges Erwachsenengebiss des Menschen?',
    '32',
    ['20', '28', '36'],
    'Das bleibende Gebiss besteht aus 32 Zähnen, die Weisheitszähne eingeschlossen.',
    SM.c,
  ),
  mc(
    'saeuger:geb:biber',
    'Warum wachsen die Nagezähne eines Bibers ständig nach?',
    'Sie nutzen sich beim Nagen ständig ab.',
    ['Der Biber kaut damit rohes Fleisch.', 'Er braucht sie zum Graben von Höhlen.', 'Sie dienen als Hilfe beim Schwimmen.'],
    'Die Zähne der Nagetiere wachsen lebenslang. Beim Nagen schleifen sie sich zugleich scharf.',
    SM.a,
  ),
  ms(
    'saeuger:geb:raubtier',
    'Welche Zahnarten gehören zum Gebiss eines Raubtiers?',
    ['Eckzähne', 'Reißzähne', 'Schneidezähne'],
    ['Stoßzähne', 'Breite Mahlzähne'],
    'Raubtiere besitzen Schneide-, Eck- und Reißzähne. Mahlzähne mit Schmelzfalten gehören zu Pflanzenfressern.',
    SM.b,
  ),
  gp(
    'saeuger:geb:cloze-reiss',
    'Ergänze den Satz zum Raubtiergebiss.',
    'Der Löwe zerschneidet Fleisch mit seinen scharfen ___ .',
    [['Reißzähnen', 'Reißzähne']],
    'Die Reißzähne gleiten wie die Klingen einer Schere aneinander vorbei.',
    SM.a,
  ),
  pm(
    'saeuger:geb:tierzahn',
    'Welche Zahnbesonderheit gehört zu welchem Tier?',
    [
      ['Biber', 'Nagezähne mit hartem Schmelz an der Vorderseite'],
      ['Elefant', 'Stoßzähne sind verlängerte Schneidezähne'],
      ['Pferd', 'Backenzähne mit Schmelzfalten zum Mahlen'],
      ['Wildschwein', 'Eckzähne stehen als Hauer hervor'],
    ],
    'Regenwurm: Zähne im Magen',
    'Zähne sind bei vielen Säugetieren an eine besondere Aufgabe angepasst.',
    SM.a,
  ),
  cl(
    'saeuger:geb:funktion',
    'Welche Aufgabe erfüllt die Zahnart beim Fressen?',
    ['Abbeißen', 'Festhalten und Töten', 'Zermahlen'],
    [
      ['Schneidezähne', 0],
      ['Eckzähne', 1],
      ['Vorbackenzähne', 2],
      ['Backenzähne', 2],
    ],
    'Die Aufgabenteilung im Gebiss macht das Fressen effektiv.',
    SM.a,
  ),
  so(
    'saeuger:geb:zahnwechsel',
    'Bringe den Zahnwechsel des Menschen in die richtige Reihenfolge.',
    ['Milchzähne brechen durch', 'Milchzähne fallen aus', 'Bleibende Zähne wachsen nach', 'Weisheitszähne brechen oft durch'],
    'Zuerst entsteht das Milchgebiss mit 20 Zähnen. Es wird durch das bleibende Gebiss ersetzt, die Weisheitszähne kommen zuletzt.',
    SM.c,
  ),
  mc(
    'saeuger:geb:luecke',
    'Was liegt im Gebiss des Pferdes zwischen den Schneidezähnen und den Backenzähnen?',
    'Eine Zahnlücke',
    ['Reißzähne', 'Hauer', 'Nagezähne'],
    'Die Zahnlücke ist ein Merkmal vieler Pflanzenfresser. Reißzähne besitzen nur Raubtiere.',
    SM.b,
  ),
)

// ─── LB6 Körpergliederung und Skelett ───────────────────────────────────────

const SS = {
  a: fw(
    'Das Skelett besteht aus vielen Knochen, die miteinander verbunden sind. Es bestimmt die Gestalt des Körpers und ist bei jedem Tier an seine Bewegungsweise angepasst.',
    'Wikipedia: Skelett',
    `${W}Skelett`,
  ),
  b: fw(
    'Die Wirbelsäule besteht aus vielen einzelnen Wirbeln. Man teilt sie nach ihrer Lage im Körper in Abschnitte ein.',
    'Wikipedia: Wirbelsäule',
    `${W}Wirbels%C3%A4ule`,
  ),
  c: fw(
    'Tiere setzen ihre Füße beim Gehen unterschiedlich auf. Das hängt mit Gewicht, Geschwindigkeit und Lebensraum zusammen.',
    'Wikipedia: Gangart (Tiere)',
    `${W}Zehengänger`,
  ),
}

export const biNeuSaeugerSkelett: Topic['generate'] = pool(
  lab('saeuger:skel:rumpf', 'Beschrifte die Knochen im Skelett des Rumpfes und der Gliedmaßen.', SKELETON_AXIAL_ASSET, SS.a, 6),
  lab('saeuger:skel:oben', 'Beschrifte die Knochen im Skelett von Kopf und Oberkörper.', SKELETON_UPPER_ASSET, SS.a, 5),
  pm(
    'saeuger:skel:aufgabe',
    'Welche Aufgabe hat welcher Teil des Skeletts?',
    [
      ['Schädel', 'schützt das Gehirn'],
      ['Brustkorb', 'schützt Herz und Lunge'],
      ['Wirbelsäule', 'stützt den Körper und schützt das Rückenmark'],
      ['Becken', 'trägt den Rumpf auf den Hintergliedmaßen'],
    ],
    'Schwanzflosse: Antrieb im Wasser',
    'Die Skelettteile erfüllen Schutz- und Stützfunktionen.',
    SS.a,
  ),
  cl(
    'saeuger:skel:achse',
    'Gehört der Knochen zum Rumpfskelett oder zum Gliedmaßenskelett?',
    ['Rumpfskelett', 'Gliedmaßenskelett'],
    [
      ['Wirbelsäule', 0],
      ['Rippen', 0],
      ['Brustbein', 0],
      ['Oberarmknochen', 1],
      ['Oberschenkelknochen', 1],
      ['Schienbein', 1],
    ],
    'Wirbelsäule, Rippen und Brustbein bilden den Rumpf. Oberarm, Oberschenkel und Schienbein gehören zu den Gliedmaßen.',
    SS.a,
  ),
  cl(
    'saeuger:skel:gang',
    'Wie setzt das Tier beim Gehen seine Füße auf?',
    ['Sohlengänger', 'Zehengänger', 'Zehenspitzengänger'],
    [
      ['Braunbär', 0],
      ['Dachs', 0],
      ['Hund', 1],
      ['Katze', 1],
      ['Pferd', 2],
      ['Reh', 2],
    ],
    'Bären und Dachse treten mit der ganzen Sohle auf, Hund und Katze auf den Zehen, Huftiere auf den Zehenspitzen.',
    SS.c,
  ),
  ce(
    'saeuger:skel:bau',
    'Wähle zu jedem Bau des Skeletts die passende Wirkung.',
    [
      ['Brustkorb aus Rippen und Brustbein', 'Herz und Lunge sind geschützt'],
      ['Gelenke zwischen den Knochen', 'Die Gliedmaßen sind beweglich'],
      ['Knochen als Hebel für Muskeln', 'Bewegung wird möglich'],
    ],
    ['Das Skelett bildet die Haut'],
    'Die Bauweise des Skeletts verbindet Schutz und Beweglichkeit.',
    SS.a,
  ),
  pm(
    'saeuger:skel:gelenk',
    'Welche Verbindung erlaubt welche Bewegung?',
    [
      ['Kugelgelenk (Hüfte)', 'Bewegung in viele Richtungen'],
      ['Scharniergelenk (Knie)', 'Beugen und Strecken'],
      ['Schädelnaht', 'feste, unbewegliche Verbindung'],
    ],
    'Gelenkkopf: wächst im Alter nach',
    'Gelenke und Nähte bestimmen, wie beweglich Knochen miteinander verbunden sind.',
    SS.a,
  ),
  mc(
    'saeuger:skel:halswirbel',
    'Wie viele Halswirbel haben fast alle Säugetiere, auch die Giraffe?',
    'sieben',
    ['drei', 'zwölf', 'zwanzig'],
    'Die Giraffe hat sehr lange, aber auch nur sieben Halswirbel, genau wie Maus und Mensch.',
    SS.b,
  ),
  mc(
    'saeuger:skel:mark',
    'Welche Aufgabe hat das Knochenmark in vielen Knochen?',
    'Es bildet Blutzellen.',
    ['Es verdaut die Nahrung.', 'Es bildet Haare.', 'Es speichert Luft.'],
    'Im roten Knochenmark entstehen die roten und weißen Blutzellen.',
    SS.a,
  ),
  ms(
    'saeuger:skel:aufgaben',
    'Welche Aufgaben hat das Skelett?',
    ['Stützen des Körpers', 'Schutz innerer Organe', 'Ansatz für Muskeln'],
    ['Verdauen der Nahrung', 'Bildung der Haare'],
    'Stütze, Schutz und Muskelansatz sind die zentralen Aufgaben, Verdauung und Haarbildung gehören nicht dazu.',
    SS.a,
  ),
  gp(
    'saeuger:skel:cloze-schaedel',
    'Ergänze den Satz.',
    'Der ___ schützt das Gehirn.',
    [['Schädel']],
    'Der Schädel besteht aus Knochen, die über Nähte fest verbunden sind.',
    SS.a,
  ),
  so(
    'saeuger:skel:wirbel',
    'Ordne die Abschnitte der Wirbelsäule von oben nach unten.',
    ['Halswirbel', 'Brustwirbel', 'Lendenwirbel', 'Kreuzbein', 'Schwanzwirbel'],
    'Von unterhalb des Schädels bis zum Ende der Wirbelsäule folgen diese Abschnitte aufeinander.',
    SS.b,
  ),
  cl(
    'saeuger:skel:abschnitt',
    'Zu welchem Körperabschnitt gehört der Teil?',
    ['Kopf', 'Hals', 'Rumpf', 'Gliedmaßen'],
    [
      ['Maul', 0],
      ['Ohr', 0],
      ['Halswirbelsäule', 1],
      ['Brustkorb', 2],
      ['Bauchhöhle', 2],
      ['Vorderbein', 3],
      ['Hinterfuß', 3],
    ],
    'Der Körper der Säugetiere gliedert sich in Kopf, Hals, Rumpf und Gliedmaßen.',
    SS.a,
  ),
  pm(
    'saeuger:skel:anpassung',
    'Welche Skelettanpassung gehört zu welchem Tier?',
    [
      ['Giraffe', 'sehr lange Halswirbel'],
      ['Fledermaus', 'stark verlängerte Fingerknochen als Flügelgerüst'],
      ['Maulwurf', 'kräftige Grabhände an den Vorderbeinen'],
      ['Delfin', 'Vordergliedmaßen zu Flossen umgebildet'],
    ],
    'Strauß: Hohlknochen als Fluganpassung',
    'Das Grundmuster des Säugetierskeletts ist abgewandelt worden, je nachdem, wie das Tier lebt.',
    SS.a,
  ),
)

// ─── LB6 Angepasstheit und Lebensräume ──────────────────────────────────────

const SA = {
  a: fw(
    'Jede Art ist im Lauf vieler Generationen entstanden. Wer überleben und sich fortpflanzen will, braucht Eigenschaften, die in der jeweiligen Umgebung nützlich sind.',
    'Wikipedia: Angepasstheit',
    `${W}Angepasstheit`,
  ),
  b: fw(
    'Kälte, Hitze, Wasser oder Boden stellen ganz verschiedene Anforderungen an Tiere. Körperform und Verhalten helfen, damit zurechtzukommen.',
    'Wikipedia: Anpassung (Biologie)',
    `${W}Anpassung_(Biologie)`,
  ),
}

export const biNeuSaeugerAngepasst: Topic['generate'] = pool(
  pm(
    'saeuger:ang:tier',
    'Welche Anpassung gehört zu welchem Säugetier?',
    [
      ['Eisbär', 'dichtes Fell und dicke Fettschicht'],
      ['Dromedar', 'Fettspeicher im Höcker und breite Füße'],
      ['Maulwurf', 'Grabschaufeln und winzige Augen'],
      ['Delfin', 'Stromlinienform und Flossen'],
    ],
    'Eichhörnchen: Flughäute zwischen den Fingern',
    'Jede Anpassung hilft dem Tier in einem bestimmten Lebensraum.',
    SA.b,
  ),
  cl(
    'saeuger:ang:raum',
    'In welchem Lebensraum lebt das Tier hauptsächlich?',
    ['Im Wasser', 'Unter der Erde', 'Auf Bäumen', 'Offene Landschaft'],
    [
      ['Robbe', 0],
      ['Delfin', 0],
      ['Maulwurf', 1],
      ['Eichhörnchen', 2],
      ['Baummarder', 2],
      ['Feldhase', 3],
      ['Pferd', 3],
    ],
    'Robben und Delfine leben im Wasser, der Maulwurf im Boden, Eichhörnchen und Baummarder klettern, Hase und Pferd laufen im Offenland.',
    SA.b,
  ),
  cl(
    'saeuger:ang:klima',
    'Ist das eine Anpassung an Kälte oder an Hitze und Trockenheit?',
    ['Kälte', 'Hitze und Trockenheit'],
    [
      ['Dichter Pelz', 0],
      ['Dicke Fettschicht unter der Haut', 0],
      ['Kleine Ohren', 0],
      ['Fettspeicher im Höcker', 1],
      ['Große Ohren zur Wärmeabgabe', 1],
      ['Breite Füße für lockeren Sand', 1],
    ],
    'Kleine Körperanhänge und Fett schützen vor Wärmeverlust. Große Ohren, Fettvorrat und breite Füße helfen in Wüsten.',
    SA.b,
  ),
  ce(
    'saeuger:ang:vorteil',
    'Wähle zu jeder Anpassung den passenden Vorteil.',
    [
      ['Weißes Winterfell des Schneehasen', 'Tarnung im Schnee'],
      ['Stromlinienform des Delfins', 'Wenig Widerstand im Wasser'],
      ['Grabschaufeln des Maulwurfs', 'Gänge im Boden lassen sich graben'],
    ],
    ['Feldhasen können dadurch fliegen'],
    'Anpassungen bringen den Tieren handfeste Vorteile beim Überleben.',
    SA.a,
  ),
  mc(
    'saeuger:ang:fett',
    'Warum haben Eisbären eine dicke Fettschicht unter der Haut?',
    'Sie schützt als Wärmeisolierung vor Kälte.',
    ['Sie macht den Bären schwerer als sein Beutetier.', 'Sie tarnt den Bären im Schnee.', 'Sie liefert Wasser in der Wüste.'],
    'Fett leitet Wärme schlecht und hält den Körper warm, auch im eiskalten Wasser.',
    SA.b,
  ),
  mc(
    'saeuger:ang:ohren',
    'Warum hat der Wüstenfuchs besonders große Ohren?',
    'Über die große Fläche gibt er Wärme ab.',
    ['Sie speichern Wasser für Trockenzeiten.', 'Sie dienen ihm zum Graben im Sand.', 'Sie tarnen ihn im Sand und Gebüsch.'],
    'Das Blut in den großen Ohren gibt Wärme an die Luft ab und kühlt den Körper.',
    SA.b,
  ),
  ms(
    'saeuger:ang:wasser',
    'Welche Merkmale sind Anpassungen an das Leben im Wasser?',
    ['Stromlinienform', 'Flossenartige Gliedmaßen', 'Dicke Fettschicht als Isolierung'],
    ['Grabschaufeln an den Vorderbeinen', 'Große Fledermausohren'],
    'Diese Merkmale verringern den Wasserwiderstand und halten den Körper warm.',
    SA.b,
  ),
  gp(
    'saeuger:ang:cloze-tarnung',
    'Ergänze den Satz.',
    'Das weiße Winterfell des Schneehasen dient der ___ im Schnee.',
    [['Tarnung']],
    'Wer im Schnee kaum zu sehen ist, wird von Feinden schlechter entdeckt.',
    SA.a,
  ),
  pm(
    'saeuger:ang:bewegung',
    'Wie bewegt sich das Tier fort?',
    [
      ['Känguru', 'hüpft auf kräftigen Hinterbeinen'],
      ['Eichhörnchen', 'klettert mit scharfen Krallen'],
      ['Fledermaus', 'fliegt mit Flughäuten'],
      ['Gepard', 'rennt auf kurzer Strecke sehr schnell'],
    ],
    'Karpfen: schwimmt mit Flossen',
    'Die Fortbewegung ist mit Bau der Gliedmaßen und Lebensraum verknüpft.',
    SA.b,
  ),
  ce(
    'saeuger:ang:sinn',
    'Wähle zu jedem Körpermerkmal die passende Wirkung.',
    [
      ['Augen seitlich am Kopf (Feldhase)', 'Rundumblick, Feinde werden früh erkannt'],
      ['Augen vorn im Gesicht (Fuchs)', 'räumliches Sehen beim Jagen'],
      ['Große, bewegliche Ohren (Feldhase)', 'Gefahren werden früh gehört'],
    ],
    ['Kleine Augen machen das Tier unsichtbar'],
    'Sinnesorgane sind je nach Lebensweise unterschiedlich gebaut.',
    SA.a,
  ),
  cl(
    'saeuger:ang:aktiv',
    'Ist das Tier eher tagaktiv oder nachtaktiv?',
    ['Tagaktiv', 'Nachtaktiv'],
    [
      ['Eichhörnchen', 0],
      ['Murmeltier', 0],
      ['Igel', 1],
      ['Fledermaus', 1],
      ['Dachs', 1],
    ],
    'Nachtaktive Tiere verbergen sich tagsüber und gehen in der Dunkelheit auf Nahrungssuche.',
    SA.b,
  ),
  mc(
    'saeuger:ang:begriff',
    'Was bedeutet Angepasstheit?',
    'Bau und Lebensweise passen zum Lebensraum.',
    ['Das Tier ändert in kurzer Zeit seine Farbe.', 'Das Tier lernt Verhalten von Menschen.', 'Das Tier zieht in jeden Lebensraum.'],
    'Angepasstheit ist eine Eigenschaft der Art, die sich über viele Generationen herausgebildet hat.',
    SA.a,
  ),
  cl(
    'saeuger:ang:beutejaeger',
    'Passt das Merkmal eher zu einem Beutetier oder zu einem Jäger?',
    ['Beutetier', 'Jäger'],
    [
      ['Augen seitlich am Kopf', 0],
      ['Lange Beine zur Flucht', 0],
      ['Große, bewegliche Ohren', 0],
      ['Augen vorn im Gesicht', 1],
      ['Krallen und Reißzähne', 1],
      ['Lautloses Anschleichen', 1],
    ],
    'Beutetiere müssen früh warnen und fliehen, Jäger müssen Entfernungen abschätzen und Beute packen.',
    SA.b,
  ),
  gp(
    'saeuger:ang:cloze-angepasst',
    'Ergänze den Satz.',
    'Tiere, deren Körperbau gut zu ihrer Umgebung passt, sind an ihren Lebensraum ___ .',
    [['angepasst', 'Angepasst']],
    'Der Begriff beschreibt die enge Beziehung zwischen Tier und Umwelt.',
    SA.a,
  ),
)

// ─── LB6 Lunge und Gasaustausch ─────────────────────────────────────────────

const ATEM_ASSET: AnatomyAsset = {
  id: 'saeuger-atemweg',
  imageSrc: '/anatomy/saeuger-atemweg-schema.jpg',
  imageAlt: 'Atemwege mit Nummern 1 bis 4 (Nase bis Lungenbläschen)',
  attribution:
    'LadyofHats / Jmarchn: Respiratory system complete (no labels), Wikimedia Commons, ' +
    'CC BY-SA 3.0 — https://commons.wikimedia.org/wiki/File:Respiratory_system_complete_no_labels.svg ' +
    '(Nummern 1–4 als App-Overlay, keine inhaltliche Bildbearbeitung)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Atmungssystem',
  fachwissenUrl: `${W}Atmungssystem`,
  distractors: ['Speiseröhre', 'Zwerchfell', 'Kehldeckel'],
  slots: [
    { id: 'nase', x: 8, y: 10, targetX: 18, targetY: 10, label: 'Nase', functionDe: 'Luft einatmen und vorwärmen', wissen: 'Die Nase wärmt, befeuchtet und reinigt die Atemluft.', concept: 'bio:k5:saeuger:atem:nase' },
    { id: 'luftroehre', x: 8, y: 38, targetX: 48, targetY: 38, label: 'Luftröhre', functionDe: 'Luftweg zur Lunge', wissen: 'Die Luftröhre wird durch Knorpelspangen offen gehalten.', concept: 'bio:k5:saeuger:atem:luftroehre' },
    { id: 'bronchien', x: 8, y: 54, targetX: 36, targetY: 54, label: 'Bronchien', functionDe: 'verzweigte Äste in die Lunge', wissen: 'Die Bronchien teilen sich in immer feinere Äste.', concept: 'bio:k5:saeuger:atem:bronchien' },
    { id: 'alveolen', x: 92, y: 18, targetX: 84, targetY: 18, label: 'Lungenbläschen', functionDe: 'Ort des Gasaustauschs', wissen: 'In den Lungenbläschen wechseln Gase zwischen Luft und Blut.', concept: 'bio:k5:saeuger:atem:alveolen' },
  ],
}

const SL = {
  a: fw(
    'Atemluft nimmt im Körper einen festen Weg. Sauerstoff wird für die Energiegewinnung in allen Körperzellen gebraucht.',
    'Wikipedia: Lunge',
    `${W}Lunge`,
  ),
  b: fw(
    'Beim Atmen verändert sich das Volumen des Brustraums. Dadurch wird Luft in den Körper hinein- oder wieder hinausgedrückt.',
    'Wikipedia: Atmung',
    `${W}Atmung`,
  ),
  c: fw(
    'Die Lunge ist innen stark gegliedert. Ihr Aufbau sorgt dafür, dass viel Luft mit wenig Raum in Kontakt kommt.',
    'Wikipedia: Lungenbläschen',
    `${W}Lungenbl%C3%A4schen`,
  ),
}

export const biNeuSaeugerLunge: Topic['generate'] = pool(
  lab('saeuger:lunge:bild', 'Beschrifte die Abschnitte des Atemwegs eines Säugetiers.', ATEM_ASSET, SL.a, 4),
  so(
    'saeuger:lunge:weg',
    'Ein Säugetier atmet ein. Bringe die Stationen der Atemluft in die richtige Reihenfolge.',
    ['Nase', 'Luftröhre', 'Bronchien', 'Lungenbläschen'],
    'Die Luft wird in der Nase vorgewärmt und strömt dann über Luftröhre und Bronchien bis in die Lungenbläschen.',
    SL.a,
  ),
  pm(
    'saeuger:lunge:aufgabe',
    'Welche Aufgabe hat welcher Abschnitt der Atemwege?',
    [
      ['Nase', 'Luft erwärmen, anfeuchten und reinigen'],
      ['Luftröhre', 'Luftweg, durch Knorpelspangen offen gehalten'],
      ['Bronchien', 'verzweigen sich in die Lungenflügel'],
      ['Lungenbläschen', 'Gasaustausch mit dem Blut'],
    ],
    'Magen: Verdauung der Nahrung',
    'Jeder Abschnitt hat seine eigene Aufgabe auf dem Weg der Atemluft.',
    SL.a,
  ),
  cl(
    'saeuger:lunge:atmung',
    'Passiert das beim Einatmen oder beim Ausatmen?',
    ['Einatmen', 'Ausatmen'],
    [
      ['Zwerchfell flacht ab', 0],
      ['Brustkorb hebt sich', 0],
      ['Lungenvolumen nimmt zu', 0],
      ['Zwerchfell wölbt sich nach oben', 1],
      ['Brustkorb senkt sich', 1],
      ['Lunge wird kleiner', 1],
    ],
    'Beim Einatmen wird der Brustraum größer, beim Ausatmen wieder kleiner.',
    SL.b,
  ),
  cl(
    'saeuger:lunge:luft',
    'Passt die Aussage zur Einatemluft oder zur Ausatemluft?',
    ['Einatemluft', 'Ausatemluft'],
    [
      ['Mehr Sauerstoff', 0],
      ['Weniger Kohlenstoffdioxid', 0],
      ['Mehr Kohlenstoffdioxid', 1],
      ['Weniger Sauerstoff', 1],
      ['Warm und feucht', 1],
    ],
    'Auf dem Weg durch den Körper gibt die Luft Sauerstoff ab und nimmt Kohlenstoffdioxid, Wärme und Wasserdampf auf.',
    SL.a,
  ),
  ce(
    'saeuger:lunge:bau',
    'Wähle zu jedem Bau der Lunge die passende Wirkung.',
    [
      ['Millionen winziger Lungenbläschen', 'Die Austauschfläche ist sehr groß'],
      ['Sehr dünne Wände der Bläschen', 'Gase gelangen schnell hindurch'],
      ['Dichtes Netz feiner Blutgefäße', 'Sauerstoff wird rasch abtransportiert'],
    ],
    ['Dicke Schleimschicht in den Bläschen speichert Sauerstoff'],
    'Große Fläche, dünne Wände und viel Blut sind die Voraussetzungen für einen schnellen Gasaustausch.',
    SL.c,
  ),
  pm(
    'saeuger:lunge:gas',
    'Wohin wandern die Gase bei der Atmung?',
    [
      ['Sauerstoff', 'wandert aus den Lungenbläschen ins Blut'],
      ['Kohlenstoffdioxid', 'wird aus dem Blut an die Atemluft abgegeben'],
      ['Wasserdampf', 'verlässt den Körper in der Ausatemluft'],
    ],
    'Stickstoff: wird im Körper vollständig verbraucht',
    'Sauerstoff wird aufgenommen, Kohlenstoffdioxid und Wasserdampf werden abgegeben.',
    SL.a,
  ),
  mc(
    'saeuger:lunge:zwerchfell',
    'Welche Aufgabe hat das Zwerchfell beim Atmen?',
    'Es weitet beim Einatmen den Brustraum.',
    ['Es speichert Sauerstoff für den Körper.', 'Es filtert Staub aus der Luft.', 'Es bildet neue Blutzellen im Körper.'],
    'Das Zwerchfell ist ein Muskel zwischen Brust- und Bauchraum. Wenn es sich senkt, strömt Luft in die Lunge.',
    SL.b,
  ),
  mc(
    'saeuger:lunge:schleim',
    'Wozu dient der Schleim in Nase und Luftröhre?',
    'Er fängt Staub und Keime ein.',
    ['Er speichert Sauerstoff für später.', 'Er macht die Atemluft kälter.', 'Er verdaut Nahrungsteilchen.'],
    'Kleine Flimmerhärchen transportieren den Schleim samt Schmutz in Richtung Rachen.',
    SL.a,
  ),
  ms(
    'saeuger:lunge:aussagen',
    'Welche Aussagen über die Lunge stimmen?',
    [
      'Der Gasaustausch geschieht in den Lungenbläschen.',
      'Die Lunge besitzt keine eigenen Muskeln.',
      'Sauerstoff gelangt aus den Lungenbläschen ins Blut.',
    ],
    ['Die Luft gelangt direkt in den Magen.', 'Lungenbläschen zerlegen die Nahrung.'],
    'Die Lunge wird durch Zwerchfell und Rippenmuskeln belüftet, sie selbst enthält keine Muskeln.',
    SL.c,
  ),
  gp(
    'saeuger:lunge:cloze-co2',
    'Ergänze den Satz zur Ausatemluft.',
    'Die Ausatemluft enthält mehr ___ als die Einatemluft.',
    [['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2']],
    'Kohlenstoffdioxid entsteht in den Körperzellen und wird über das Blut zur Lunge gebracht.',
    SL.a,
  ),
  cv(
    'saeuger:lunge:volumen',
    {
      question:
        'Ein ruhender Mensch atmet etwa alle 4 Sekunden einmal ein und aus. Sein Lungenvolumen schwankt dabei zwischen 2,5 Litern (nach dem Ausatmen) und 3,0 Litern (nach dem Einatmen). Zeichne den Verlauf des Lungenvolumens über 12 Sekunden, beginnend nach einem Ausatmen.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit t in s' },
      yAxis: { min: 2, max: 3.2, step: 0.2, label: 'Lungenvolumen in Litern' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => 2.75 - 0.25 * Math.cos((Math.PI * t) / 2), 0, 12, 49) },
      keyXs: [2, 6, 10],
      tolerance: { rel: 0.1 },
      solution: 'Gleichmäßige Wellenlinie mit Höhepunkten bei 2 s, 6 s und 10 s (3,0 Liter) und Tiefpunkten bei 0, 4, 8 und 12 s (2,5 Liter).',
      explanation:
        'Mit jedem Atemzug steigt das Lungenvolumen beim Einatmen an und sinkt beim Ausatmen wieder ab. Bei 4 Sekunden pro Atemzug ergeben sich in 12 Sekunden drei Wellen.',
    },
    SL.b,
  ),
  so(
    'saeuger:lunge:austausch',
    'Bringe die Schritte der Sauerstoffversorgung in die richtige Reihenfolge.',
    [
      'Luft strömt in die Lungenbläschen',
      'Sauerstoff geht ins Blut über',
      'Das Blut transportiert den Sauerstoff zu den Körperzellen',
      'Die Zellen geben Kohlenstoffdioxid ans Blut ab',
      'Kohlenstoffdioxid wird ausgeatmet',
    ],
    'Die Atmung verbindet Lunge, Blutkreislauf und Körperzellen zu einem geschlossenen Ablauf.',
    SL.a,
  ),
  mc(
    'saeuger:lunge:nichtatemweg',
    'Welches Organ gehört nicht zu den Atemwegen?',
    'Speiseröhre',
    ['Luftröhre', 'Bronchien', 'Nase'],
    'Die Speiseröhre gehört zum Verdauungssystem. Sie liegt hinter der Luftröhre und befördert Nahrung.',
    SL.a,
  ),
)

export const BIOLOGIE_K5_NEU_ERG_B_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k5-lb5-voegel__neu': biNeuVoegel,
  'bi-k5-lb5-voegel-aufbau__neu': biNeuVoegelAufbau,
  'bi-k5-lb5-voegel-flug__neu': biNeuVoegelFlug,
  'bi-k5-lb5-voegel-fortpflanzung__neu': biNeuVoegelFortpflanzung,
  'bi-k5-lb5-voegel-schnabel__neu': biNeuVoegelSchnabel,
  'bi-k5-lb5-voegel-verhalten__neu': biNeuVoegelVerhalten,
  'bi-k5-lb5-voegel-schutz__neu': biNeuVoegelSchutz,
  'bi-k5-lb6-saeugetiere__neu': biNeuSaeugetiere,
  'bi-k5-lb6-saeuger-merkmale__neu': biNeuSaeugerMerkmale,
  'bi-k5-lb6-saeuger-skelett__neu': biNeuSaeugerSkelett,
  'bi-k5-lb6-saeuger-angepasst__neu': biNeuSaeugerAngepasst,
  'bi-k5-lb6-saeuger-lunge__neu': biNeuSaeugerLunge,
}
