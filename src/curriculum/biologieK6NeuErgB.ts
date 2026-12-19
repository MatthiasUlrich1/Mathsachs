/**
 * Biologie K6 (Gymnasium Sachsen) — Ergänzung B: neue, handgeschriebene Aufgaben für
 * Lernbereich 2 (Wirbellose Tiere in ihren Lebensräumen).
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Bilder: Assets aus `anatomyAssets.ts` (Wasserfloh/Hüpferling) und `anatomyAssetsK6.ts` (Ameise, Spinne; Commons).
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
import { POND_PLANKTON_ASSET, type AnatomyAsset } from './anatomyAssets'
import { ANT_WORKER_ASSET, SPIDER_INTERNAL_ASSET } from './anatomyAssetsK6'
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, textTask, stopwatchTask } from './taskHelpers'
import { cdSamplesFromFunction, curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import type { StopwatchTaskInput } from './measureTaskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

/** Werkzeugkasten je Thema: `code` = kurzer Themenname für die Identitäten. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k6:ergB:${code}:${k}`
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
    /** Stoppuhr (ablesen): Zeit `value` in Sekunden. */
    stopRead:
      (k: string, w: string, input: Omit<StopwatchTaskInput, 'mode' | 'dedupeKey'>): Gen =>
      () => ({
        ...stopwatchTask({ ...input, mode: 'read', dedupeKey: id(k) }),
        fachwissen: fw(w),
        contentIds: [fact(k)],
      }),
    /** Kurze Eingabe (Zahl/Wort): `accepted` = akzeptierte Antworten. */
    text:
      (k: string, q: string, accepted: string[], solution: string, e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution, explanation: e, fachwissen: fw(w), ...ids(k) }),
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

// ═══ Wirbellose – Überblick ═════════════════════════════════════════════════

const w = bank('ueb', 'Wikipedia: Wirbellose', 'https://de.wikipedia.org/wiki/Wirbellose')

const UEBERBLICK = gen(
  w.match(
    'tier-gruppe',
    'Zu welcher Gruppe der Wirbellosen gehört jedes Tier? Eine Gruppe passt zu keinem der Tiere.',
    ['Weinbergschnecke', 'Regenwurm', 'Seeanemone', 'Kreuzspinne'],
    ['Weichtiere', 'Ringelwürmer', 'Hohltiere', 'Spinnentiere'],
    'Krebstiere',
    'Schnecken sind Weichtiere, der Regenwurm ist ein Ringelwurm, die Seeanemone ein Hohltier und die Kreuzspinne ein Spinnentier.',
    'Die Wirbellosen sind keine einheitliche Verwandtschaftsgruppe, sondern viele Tierstämme mit ganz verschiedenem Körperbau. Sie haben nur eines gemeinsam: Sie besitzen keine Wirbelsäule.',
  ),
  w.classify(
    'wirbellos-wirbeltier',
    'Wirbellose oder Wirbeltiere? Ordne jedes Tier zu.',
    ['Wirbellose', 'Wirbeltiere'],
    [
      ['Marienkäfer', 0],
      ['Hecht', 1],
      ['Teichmuschel', 0],
      ['Grasfrosch', 1],
      ['Ohrenqualle', 0],
    ],
    'Marienkäfer, Teichmuschel und Ohrenqualle besitzen keine Wirbelsäule. Hecht und Grasfrosch haben ein Innenskelett mit Wirbelsäule.',
    'Zu den Wirbeltieren zählen Fische, Lurche, Kriechtiere, Vögel und Säugetiere. Alle anderen Tiergruppen fasst man als Wirbellose zusammen.',
  ),
  w.multi(
    'wirbellose-multi',
    'Welche dieser Tiere gehören zu den Wirbellosen?',
    ['Gartenschnecke', 'Honigbiene', 'Flusskrebs'],
    ['Erdkröte', 'Blindschleiche', 'Stockente'],
    'Schnecke, Biene und Krebs haben keine Wirbelsäule. Kröte, Blindschleiche und Ente sind Wirbeltiere.',
    'Wirbellose stellen den größten Teil aller bekannten Tierarten. Viele von ihnen sind klein und fallen kaum auf, spielen aber im Boden und im Wasser eine wichtige Rolle.',
  ),
  w.match(
    'merkmal-gruppe',
    'Welches Merkmal gehört zu welcher Tiergruppe? Ein Merkmal passt zu keiner der Gruppen.',
    ['Weichtiere', 'Ringelwürmer', 'Hohltiere', 'Krebstiere'],
    [
      'Weicher Körper, oft mit Kalkschale oder Gehäuse',
      'Langgestreckter Körper aus vielen ähnlichen Ringen',
      'Fangarme mit Nesselzellen um eine Mundöffnung',
      'Chitinpanzer und zwei Paar Fühler',
    ],
    'Eine Wirbelsäule aus einzelnen Knochen',
    'Jede Gruppe der Wirbellosen hat ein typisches Merkmal, an dem man sie erkennt. Fehlt eine Wirbelsäule, ist das Tier immer wirbellos.',
    'Beim Bestimmen achtet man zuerst auf auffällige Merkmale wie Schale, Gliederung, Fangarme oder Panzer. Damit lässt sich die Tiergruppe meist schnell eingrenzen.',
  ),
  w.cause(
    'bau-funktion',
    'Welche Funktion erfüllt der jeweilige Körperbau? Ordne zu. Eine Funktion bleibt übrig.',
    [
      ['Gehäuse der Weinbergschnecke', 'Schutz des weichen Körpers vor Austrocknung und Feinden'],
      ['Nesselkapseln der Quallen', 'Lähmen von Beutetieren'],
      ['Borsten des Regenwurms', 'Halt im Boden beim Kriechen'],
      ['Chitinpanzer des Flusskrebses', 'Stütze und Schutz des Körpers'],
    ],
    ['Aufnahme von Sauerstoff durch Lungen'],
    'Der Körperbau der Wirbellosen passt zu ihrer Lebensweise. Schalen und Panzer schützen, Borsten geben Halt, Nesselkapseln dienen dem Beutefang.',
    'Viele Wirbellose besitzen keine Knochen, aber andere stützende oder schützende Strukturen. Dazu gehören Schalen, Chitinpanzer und ein Hautmuskelschlauch.',
  ),
  w.cause(
    'ernaehrung',
    'Wie ernähren sich diese Wirbellosen? Ordne die Ernährungsweise zu. Eine Ernährungsweise bleibt übrig.',
    [
      ['Weinbergschnecke', 'Raspelt Pflanzenteile mit der Zunge ab'],
      ['Teichmuschel', 'Filtert Schwebteilchen aus dem Wasser'],
      ['Regenwurm', 'Frisst Erde und verrottete Pflanzenteile'],
      ['Kreuzspinne', 'Fängt Insekten im Netz und saugt sie aus'],
    ],
    ['Saugt Blut aus Fischen'],
    'Schnecke, Muschel, Regenwurm und Spinne nutzen jeweils eine eigene Nahrungsquelle. So konkurrieren sie kaum miteinander.',
    'Die Ernährung der Wirbellosen ist sehr unterschiedlich. Man findet Pflanzenfresser, Filtrierer, Erdfresser und Räuber.',
  ),
  w.sort(
    'bestimmen',
    'Ordne die Schritte beim Bestimmen eines unbekannten Tieres mit einem Bestimmungsschlüssel (erster Schritt zuerst).',
    [
      'Das Tier genau betrachten und Merkmale notieren',
      'Die erste Frage des Schlüssels beantworten',
      'Dem Hinweis zur nächsten passenden Frage folgen',
      'Den Namen am Ende des Weges mit einer Abbildung vergleichen',
    ],
    'Man bestimmt ein Tier Schritt für Schritt. Zuerst beobachtet man, dann geht man den Schlüssel Frage für Frage durch und prüft das Ergebnis.',
    'Ein Bestimmungsschlüssel führt mit Entweder-oder-Fragen zum Namen eines Lebewesens. Digitale Bestimmungshilfen arbeiten nach demselben Prinzip.',
  ),
  w.classify(
    'lebensraum',
    'Wo lebt das Tier überwiegend? Ordne zu.',
    ['Boden', 'Gewässer', 'Pflanzen'],
    [
      ['Regenwurm', 0],
      ['Wasserfloh', 1],
      ['Blattlaus', 2],
      ['Teichmuschel', 1],
      ['Tausendfüßer', 0],
      ['Marienkäfer', 2],
    ],
    'Regenwurm und Tausendfüßer leben im Boden, Wasserfloh und Teichmuschel im Wasser. Blattlaus und Marienkäfer findet man vor allem auf Pflanzen.',
    'Wirbellose besiedeln fast alle Lebensräume. Dabei sind sie an ihren Standort angepasst, zum Beispiel durch Kiemen im Wasser oder eine feuchte Haut im Boden.',
  ),
  w.mc(
    'wirbelsaeule',
    'Eine Schülerin sagt: „Wirbellose haben keine Knochen, also sind sie ohne Halt.“ Welche Aussage ist richtig?',
    'Viele haben stützende Panzer, Schalen oder Hautmuskelschlauch',
    [
      'Wirbellose können sich deshalb gar nicht bewegen',
      'Wirbellose haben immer ein Innenskelett aus Knorpel',
      'Nur Tiere im Wasser gehören zu den Wirbellosen',
    ],
    'Auch ohne Wirbelsäule gibt es Stütze und Schutz. Ein Panzer, eine Kalkschale oder der Flüssigkeitsdruck im Körper erfüllen diese Aufgaben.',
    'Das Wort wirbellos sagt nur, dass die Wirbelsäule fehlt. Wie die Tiere ihren Körper stützen, unterscheidet sich von Gruppe zu Gruppe.',
  ),
  w.text(
    'gliederfuesser',
    'Insekten, Spinnentiere und Krebstiere haben gegliederte Beine und einen Panzer aus Chitin. Wie heißt die Tiergruppe, zu der sie alle gehören?',
    ['Gliederfüßer', 'Gliederfüsser', 'Gliedertiere'],
    'Gliederfüßer',
    'Insekten, Spinnentiere und Krebstiere sind Gliederfüßer. Sie haben gegliederte Beine, einen Chitinpanzer und häuten sich zum Wachsen.',
    'Das ist die artenreichste Tiergruppe der Erde. Ihr Panzer wächst nicht mit, deshalb müssen sich diese Tiere während des Wachstums häuten.',
  ),
  w.cloze(
    'mehrheit',
    'Ergänze den fehlenden Begriff.',
    'Die meisten bekannten Tierarten besitzen keine Wirbelsäule. Man nennt sie ___ Tiere.',
    [['wirbellose']],
    'Tiere ohne Wirbelsäule heißen wirbellose Tiere.',
    'Nur ein kleiner Teil aller Tierarten besitzt eine Wirbelsäule, zum Beispiel Fische, Vögel und Säugetiere. Die große Mehrheit aller bekannten Arten sind dagegen Insekten, Schnecken, Würmer und viele weitere Gruppen.',
  ),
  w.classify(
    'weichtiere-klassen',
    'Zu welcher Gruppe der Weichtiere gehört das Tier? Ordne zu.',
    ['Schnecken', 'Muscheln', 'Kopffüßer'],
    [
      ['Weinbergschnecke', 0],
      ['Teichmuschel', 1],
      ['Tintenfisch', 2],
      ['Wegschnecke', 0],
      ['Miesmuschel', 1],
    ],
    'Schnecken kriechen auf einem Fuß, Muscheln besitzen zwei Schalenklappen, Tintenfische haben Fangarme am Kopf.',
    'Weichtiere haben einen weichen, ungegliederten Körper. Er wird oft von einer Kalkschale geschützt, die bei Schnecken ein Gehäuse und bei Muscheln zwei Klappen bildet.',
  ),
  w.mc(
    'tracheen-kiemen',
    'Ein Tier lebt im Wasser, atmet mit Kiemen und trägt einen Panzer mit zwei Paar Fühlern. Zu welcher Gruppe gehört es am ehesten?',
    'Krebstiere',
    ['Spinnentiere', 'Hohltiere', 'Ringelwürmer'],
    'Kiemen, Chitinpanzer und zwei Fühlerpaare sind typisch für Krebstiere. Spinnentiere haben keine Fühler.',
    'Beim Bestimmen vergleicht man mehrere Merkmale gleichzeitig. Panzer, Wasserleben und die Zahl der Fühler grenzen die Tiergruppen gegeneinander ab.',
  ),
  w.multi(
    'boden-tiere',
    'Welche Wirbellosen leben meist im Boden oder in der Laubstreu?',
    ['Regenwurm', 'Tausendfüßer', 'Kellerassel'],
    ['Seeanemone', 'Teichmuschel', 'Wasserfloh'],
    'Regenwurm, Tausendfüßer und Kellerassel bevorzugen feuchte Erde oder Laub. Seeanemone, Teichmuschel und Wasserfloh leben im Wasser.',
    'Im Boden leben viele Wirbellose, die abgestorbene Pflanzenteile zerkleinern. Sie halten den Stoffkreislauf in Gang und machen den Boden fruchtbar.',
  ),
  w.classify(
    'stuetze',
    'Welche Hartteile oder Stützen besitzt das Tier? Ordne zu.',
    ['Chitinpanzer', 'Kalkschale oder Gehäuse', 'Keine Hartteile'],
    [
      ['Maikäfer', 0],
      ['Weinbergschnecke', 1],
      ['Regenwurm', 2],
      ['Teichmuschel', 1],
      ['Flusskrebs', 0],
      ['Ohrenqualle', 2],
    ],
    'Käfer und Krebse tragen einen Chitinpanzer, Schnecken und Muscheln bilden Kalk. Regenwurm und Qualle haben weiche Körper ohne Hartteile.',
    'Wirbellose schützen und stützen ihren Körper auf sehr verschiedene Weise. Wer keinen Panzer hat, wird durch Muskeln und Körperflüssigkeit in Form gehalten.',
  ),
  w.match(
    'schutz-verhalten',
    'Wie schützt sich das Tier vor Feinden? Ein Schutz passt zu keinem Tier.',
    ['Weinbergschnecke', 'Tintenfisch', 'Rollassel', 'Ohrenqualle'],
    [
      'Zieht sich in das Gehäuse zurück',
      'Stößt eine dunkle Wolke aus und flieht',
      'Rollt sich zu einer Kugel zusammen',
      'Wehrt sich mit Nesselzellen auf den Fangarmen',
    ],
    'Fliegt mit schnellem Flügelschlag davon',
    'Wirbellose haben viele Schutzstrategien entwickelt. Sie reichen von Panzern über Fluchtverhalten bis zu Giftwaffen.',
    'Weil Wirbellose oft klein und weich sind, haben sie viele Feinde. Schutz bieten Verstecke, Panzer, Gift oder die Flucht.',
  ),
)

// ═══ Insekten – Bau und Metamorphose ═════════════════════════════════════════

const i = bank('ins', 'Wikipedia: Insekten', 'https://de.wikipedia.org/wiki/Insekten')

const INSEKTEN = gen(
  i.sort(
    'vollst',
    'Ordne die Entwicklung eines Schmetterlings (vollständige Metamorphose) in der richtigen Reihenfolge.',
    ['Ei', 'Raupe (Larve)', 'Puppe', 'Fertiger Schmetterling'],
    'Bei der vollständigen Metamorphose folgen Ei, Larve, Puppe und erwachsenes Insekt aufeinander. Die Raupe sieht dem Schmetterling nicht ähnlich.',
    'In der Puppe wird der Körper der Larve völlig umgebaut. Danach schlüpft das flugfähige Vollinsekt, Imago genannt.',
  ),
  i.sort(
    'unvollst',
    'Ordne die Entwicklung einer Feldheuschrecke (unvollständige Metamorphose).',
    ['Ei im Boden', 'Larve ohne Flügel', 'Mehrere Häutungen mit Flügelanlagen', 'Fertige Heuschrecke mit Flügeln'],
    'Eine Heuschrecke durchläuft kein Puppenstadium. Die Larve ähnelt schon dem erwachsenen Tier und wächst über mehrere Häutungen heran.',
    'Bei der unvollständigen Metamorphose fehlt die Puppe. Die Larven sind kleine, flügellose Ausgaben des Vollinsekts, die erst durch die Häutungen Flügel erhalten.',
  ),
  i.classify(
    'metamorphose-art',
    'Vollständige oder unvollständige Metamorphose? Ordne jedes Insekt zu.',
    ['Vollständige Metamorphose', 'Unvollständige Metamorphose'],
    [
      ['Marienkäfer', 0],
      ['Feldgrille', 1],
      ['Honigbiene', 0],
      ['Libelle', 1],
      ['Stubenfliege', 0],
    ],
    'Käfer, Bienen und Fliegen haben ein Puppenstadium. Grillen und Libellen entwickeln sich ohne Puppe.',
    'Ob eine Puppe vorkommt, hängt von der Insektengruppe ab. Bei Käfern, Schmetterlingen, Hautflüglern und Zweiflüglern gibt es sie, bei Heuschrecken und Libellen nicht.',
  ),
  i.match(
    'larve-insekt',
    'Welche Larve gehört zu welchem Vollinsekt? Eine Larve passt zu keinem der Tiere.',
    ['Kohlweißling', 'Maikäfer', 'Stubenfliege', 'Honigbiene'],
    ['Raupe', 'Engerling', 'Made', 'Madenförmige Larve in der Wabenzelle'],
    'Larve einer Libelle im Wasser',
    'Raupe, Engerling und Made sind Larven von Schmetterling, Käfer und Fliege. Die Bienenlarve wächst in einer Wabenzelle heran.',
    'Larven sehen anders aus als die erwachsenen Insekten und haben oft eine andere Lebensweise. Sie fressen viel und wachsen, während das Vollinsekt vor allem der Fortpflanzung dient.',
  ),
  i.match(
    'koerperabschnitt',
    'Welche Teile gehören zu welchem Körperabschnitt eines Insekts? Ein Teil gehört zu keinem Abschnitt.',
    ['Kopf', 'Brust', 'Hinterleib'],
    [
      'Fühler und Facettenaugen',
      'Beine und Flügel',
      'Atemöffnungen und Geschlechtsorgane',
    ],
    'Zwei Paar Kieferfühler',
    'Der Kopf trägt Sinnesorgane und Mundwerkzeuge, die Brust die Fortbewegungsorgane, der Hinterleib viele innere Organe. Kieferfühler besitzen Spinnentiere.',
    'Der Körper aller Insekten gliedert sich in drei Abschnitte. Das ist ein sicheres Erkennungsmerkmal, auch wenn Größe und Farbe stark wechseln.',
  ),
  i.multi(
    'merkmale-multi',
    'Welche Merkmale haben alle erwachsenen Insekten gemeinsam?',
    ['Drei Körperabschnitte', 'Sechs Beine', 'Ein Paar Fühler'],
    ['Acht Beine', 'Zwei Körperabschnitte', 'Atmung mit Kiemen'],
    'Insekten haben drei Körperabschnitte, sechs Beine und ein Fühlerpaar. Acht Beine und zwei Körperabschnitte sind Merkmale der Spinnentiere.',
    'Die Merkmale der Insekten sind unabhängig von Größe und Lebensraum. Ob ein Tier Flügel hat, ist dagegen nicht bei allen Insekten gleich.',
  ),
  i.cause(
    'haeutung',
    'Wie hängt der Körperbau mit dem Verhalten und Wachstum zusammen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Der Chitinpanzer wächst nicht mit', 'Die Larve häutet sich mehrfach'],
      ['In der Puppe ruht das Tier äußerlich', 'Der Körper wird zum Vollinsekt umgebaut'],
      ['Flügel sitzen an der Brust', 'Die Brust enthält kräftige Flugmuskeln'],
    ],
    ['Die Larve atmet mit Kiemen im Boden'],
    'Der Panzer macht Häutungen nötig. In der Puppe wird der Körper umgebaut, und für den Flug sind die Muskeln der Brust zuständig.',
    'Insekten wachsen nur über Häutungen, weil der feste Chitinpanzer nicht dehnbar ist. Die Brust ist der kräftigste Körperabschnitt, denn dort sitzen Beine und Flügel.',
  ),
  i.classify(
    'larve-oder-imago',
    'Larve oder fertiges Insekt? Ordne die Stadien zu.',
    ['Larve', 'Fertiges Insekt (Imago)'],
    [
      ['Raupe', 0],
      ['Kohlweißling', 1],
      ['Made', 0],
      ['Maikäfer', 1],
      ['Engerling', 0],
      ['Stubenfliege', 1],
    ],
    'Raupe, Made und Engerling sind Larven. Kohlweißling, Maikäfer und Stubenfliege sind fertig entwickelte Insekten.',
    'Das fertige Insekt kann sich fortpflanzen, die Larve noch nicht. Larven sind oft Fresser, die Nahrung für die Umwandlung speichern.',
  ),
  i.text(
    'puppe',
    'Bei der vollständigen Metamorphose liegt zwischen Larve und fertigem Insekt ein Ruhestadium. Wie heißt es?',
    ['Puppe', 'Puppenstadium'],
    'Puppe',
    'Zwischen Larve und fertigem Insekt liegt bei der vollständigen Metamorphose die Puppe.',
    'In diesem Ruhestadium nimmt das Tier keine Nahrung auf. Der Körper wird umgebaut, und am Ende schlüpft das flugfähige Insekt.',
  ),
  i.classify(
    'lebensraum-ins',
    'Wo entwickelt sich die Larve des Insekts? Ordne zu.',
    ['Larve im Wasser', 'Larve an Land'],
    [
      ['Libelle', 0],
      ['Eintagsfliege', 0],
      ['Maikäfer', 1],
      ['Kohlweißling', 1],
    ],
    'Libellen und Eintagsfliegen verbringen ihre Larvenzeit im Wasser. Maikäfer-Engerlinge leben im Boden, Raupen auf Pflanzen.',
    'Manche Insekten wechseln im Laufe des Lebens ihren Lebensraum. Die Larven vieler Libellen leben im Wasser, die fertigen Tiere fliegen dann über Land.',
  ),
  i.mc(
    'sechs-beine',
    'Ein Tier hat sechs Beine, drei Körperabschnitte und ein Paar Fühler. Welche Tiergruppe ist am wahrscheinlichsten?',
    'Insekt',
    ['Spinnentier', 'Krebstier', 'Ringelwurm'],
    'Sechs Beine, drei Körperabschnitte und ein Fühlerpaar sind die Merkmale der Insekten.',
    'Die Beine der Insekten sitzen immer an der Brust. Spinnentiere haben mehr Beine, und Krebstiere tragen mehr Beinpaare und zwei Fühlerpaare.',
  ),
  i.cloze(
    'chitin',
    'Ergänze die Lücken.',
    'Der Körper der Insekten wird von einem festen Panzer aus ___ umgeben. Weil er nicht mitwächst, muss sich das Tier ___.',
    [['Chitin'], ['häuten', 'häutet']],
    'Der Chitinpanzer schützt, wächst aber nicht mit. Deshalb häuten sich Insekten bei jedem Wachstumsschritt.',
    'Dieser Stoff ist leicht, aber stabil. Er bildet das Außenskelett und schützt vor Verletzung und Austrocknung.',
  ),
  i.match(
    'insekt-besonderheit',
    'Welche Besonderheit passt zu welchem Insekt? Eine Besonderheit passt zu keinem Insekt.',
    ['Libelle', 'Wasserläufer', 'Gelbrandkäfer', 'Marienkäfer'],
    [
      'Larve lebt im Wasser, fertiges Tier jagt im Flug',
      'Läuft auf der Wasseroberfläche',
      'Schwimmt und taucht mit Luftvorrat unter den Flügeln',
      'Frisst Blattläuse',
    ],
    'Besitzt acht Beine und ein Spinnennetz',
    'Insekten haben sich an Land, in der Luft und im Wasser spezialisiert. Acht Beine und ein Spinnennetz passen zu Spinnentieren.',
    'Insekten haben viele Lebensräume erobert. Ihre Flügel erlauben Flug, andere Arten leben auf oder unter dem Wasser.',
  ),
  i.text(
    'beine-rechnung',
    'In einem Glas sitzen 4 Ameisen und 3 Kreuzspinnen. Wie viele Beine haben alle Tiere zusammen?',
    ['48'],
    '48 Beine (4 · 6 + 3 · 8)',
    'Jede Ameise hat 6 Beine, jede Spinne 8. Das ergibt 24 + 24 = 48 Beine.',
    'Insekten haben sechs, Spinnentiere acht Beine. An der Beinzahl erkennt man schnell, zu welcher Gruppe ein Tier gehört.',
  ),
  i.sort(
    'fliege',
    'Ordne die Entwicklung einer Stubenfliege in der richtigen Reihenfolge.',
    ['Ei', 'Made (Larve)', 'Tönnchenpuppe', 'Fertige Fliege'],
    'Die Fliege durchläuft eine vollständige Metamorphose. Aus dem Ei schlüpft eine Made, die sich verpuppt.',
    'Fliegenmaden besitzen keine Beine und leben in feuchtem, faulendem Material. Nach der Puppenruhe schlüpft die flugfähige Fliege.',
  ),
  i.img(
    'bild-ameise-koerper',
    'Beschrifte die Körperabschnitte und den Stachel dieser Ameisenarbeiterin.',
    ANT_WORKER_ASSET,
    ['kopf', 'brust', 'hinterleib', 'stachel'],
    ['Flügel', 'Saugrüssel', 'Fühler'],
    'Der Körper der Ameise gliedert sich in Kopf, Brust und Hinterleib. Am Hinterleibsende sitzt bei dieser Art der Stachel.',
    'Der Körper eines Insekts besteht aus drei Abschnitten, die durch deutliche Einschnitte getrennt sind. Die abgebildete Arbeiterin ist ein flügelloses Weibchen.',
  ),
)

// ═══ Spinnentiere ════════════════════════════════════════════════════════════

const s = bank('spi', 'Wikipedia: Spinnentiere', 'https://de.wikipedia.org/wiki/Spinnentiere')

const SPINNEN = gen(
  s.classify(
    'insekt-oder-spinne',
    'Insekt oder Spinnentier? Ordne jedes Tier zu.',
    ['Insekt', 'Spinnentier'],
    [
      ['Ameise', 0],
      ['Zecke', 1],
      ['Weberknecht', 1],
      ['Honigbiene', 0],
      ['Kreuzspinne', 1],
    ],
    'Zecke, Weberknecht und Kreuzspinne haben acht Beine und gehören zu den Spinnentieren. Ameise und Honigbiene sind Insekten mit sechs Beinen.',
    'Zu den Spinnentieren zählen nicht nur Webspinnen, sondern auch Weberknechte, Milben und Zecken. Allen gemeinsam sind acht Beine und die Gliederung in zwei Körperabschnitte.',
  ),
  s.match(
    'merkmale-paar',
    'Ordne jedem Merkmal die passende Tiergruppe zu. Ein Merkmal bleibt übrig.',
    ['Spinnentiere', 'Insekten', 'Krebstiere'],
    ['Acht Beine, zwei Körperabschnitte', 'Sechs Beine, drei Körperabschnitte', 'Zwei Paar Fühler und Kiemen'],
    'Zwei Kalkschalen mit Schloss',
    'Spinnentiere haben acht Beine und zwei Körperabschnitte, Insekten sechs Beine und drei Abschnitte. Zwei Fühlerpaare und Kiemen sind Merkmale der Krebstiere.',
    'Spinnentiere besitzen keine Fühler und keine Flügel. Anstelle der Fühler dienen Taster als Sinnesorgane.',
  ),
  s.multi(
    'spinnentier-multi',
    'Welche Tiere gehören zu den Spinnentieren?',
    ['Zecke', 'Weberknecht', 'Hausstaubmilbe'],
    ['Silberfischchen', 'Ohrwurm', 'Kellerassel'],
    'Zecke, Weberknecht und Milbe haben acht Beine. Silberfischchen und Ohrwurm sind Insekten, die Kellerassel ist ein Krebstier.',
    'Die Spinnentiere sind eine große Gruppe der Gliederfüßer. Neben den Webspinnen gehören viele sehr kleine, blutsaugende oder staubfressende Verwandte dazu.',
  ),
  s.cause(
    'werkzeuge',
    'Welche Aufgabe haben die Körperteile der Kreuzspinne? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Spinnwarzen am Hinterleib', 'Abgabe der Spinnfäden'],
      ['Kieferfühler mit Giftdrüse', 'Lähmen und Töten der Beute'],
      ['Taster am Kopfbruststück', 'Tasten und Sinneswahrnehmung'],
    ],
    ['Atmung unter Wasser'],
    'Die Fäden entstehen in Spinndrüsen und treten an den Spinnwarzen aus. Mit den Kieferfühlern beißt die Spinne zu, die Taster tasten die Umgebung ab.',
    'Spinnen betäuben ihre Beute mit Gift. Die Spinnfäden sind sehr fest und werden für Netze, Kokons und Sicherungsfäden verwendet.',
  ),
  s.sort(
    'beutefang',
    'Ordne den Beutefang der Kreuzspinne im Radnetz in der richtigen Reihenfolge.',
    [
      'Eine Fliege fliegt gegen das Netz und bleibt kleben',
      'Das Netz schwingt, die Spinne spürt die Erschütterung',
      'Die Spinne läuft zur Beute und beißt zu',
      'Die Spinne umspinnt die gelähmte Beute',
    ],
    'Die Spinne nimmt Schwingungen des Netzes wahr und läuft gezielt zur Beute. Dort lähmt sie das Opfer mit einem Biss und wickelt es ein.',
    'Spinnen spüren die Schwingungen im Netz mit feinen Sinnesorganen an den Beinen. Dadurch erkennen sie, ob sich Beute oder ein Windstoß im Netz bewegt.',
  ),
  s.sort(
    'radnetz-bau',
    'Ordne die Schritte beim Bau eines Radnetzes (erster Schritt zuerst).',
    ['Rahmenfäden spannen', 'Speichenfäden von der Mitte nach außen ziehen', 'Hilfsspirale ziehen', 'Klebrige Fangspirale spinnen'],
    'Zuerst entsteht das tragende Gerüst aus Rahmen und Speichen. Danach folgen die Hilfsspirale und zuletzt die klebrige Fangspirale.',
    'Eine Radnetzspinne baut ihr Netz in kurzer Zeit nach einem festen Bauplan. Nur die Fangspirale ist klebrig, damit die Spinne selbst nicht hängen bleibt.',
  ),
  s.mc(
    'verdauung',
    'Wie nimmt eine Kreuzspinne ihre Nahrung auf?',
    'Sie spritzt Verdauungssaft in die Beute und saugt sie aus',
    [
      'Sie zerkaut die Beute mit kräftigen Kauwerkzeugen',
      'Sie verschluckt die Beute im Ganzen und unzerkaut',
      'Sie raspelt kleine Stücke mit einer Reibzunge ab',
    ],
    'Spinnen verdauen ihre Beute teilweise außerhalb des Körpers. Dazu geben sie Verdauungssaft ab und saugen den Brei auf.',
    'Spinnen können feste Nahrung nicht kauen. Ihre Mundöffnung ist eng, deshalb nehmen sie nur flüssige Nahrung auf.',
  ),
  s.mc(
    'kein-insekt',
    'Warum ist die Kreuzspinne kein Insekt?',
    'Sie hat acht Beine und zwei Körperabschnitte',
    [
      'Sie hat überhaupt keinen Chitinpanzer',
      'Sie lebt immer im Süßwasser der Teiche',
      'Sie besitzt eine Wirbelsäule im Hinterleib',
    ],
    'Insekten haben sechs Beine und drei Körperabschnitte. Die Spinne hat acht Beine, Kopfbruststück und Hinterleib.',
    'Spinnentiere haben statt eines Kopfes ein verwachsenes Kopfbruststück. Fühler und Flügel fehlen ihnen.',
  ),
  s.cloze(
    'koerper-luecke',
    'Ergänze die Lücken.',
    'Der Körper einer Spinne besteht aus dem ___ und dem Hinterleib. Spinnen haben ___ Beine.',
    [['Kopfbruststück', 'Vorderkörper'], ['acht', '8']],
    'Kopf und Brust sind bei Spinnen verwachsen. An diesem Abschnitt sitzen die acht Beine.',
    'Der Hinterleib enthält Verdauungs-, Geschlechts- und Spinndrüsen. Vorn am Körper sitzen Augen, Kieferfühler, Taster und die Laufbeine.',
  ),
  s.match(
    'spinnentiere-besonderheit',
    'Welche Besonderheit passt zu welchem Spinnentier? Eine Besonderheit passt zu keinem Tier.',
    ['Zecke', 'Weberknecht', 'Kreuzspinne', 'Hausstaubmilbe'],
    [
      'Saugt Blut und kann Krankheitserreger übertragen',
      'Sehr lange Beine, kein Netz und keine Giftdrüsen',
      'Baut ein Radnetz zum Beutefang',
      'Winzig, lebt in Matratzen und kann Allergien auslösen',
    ],
    'Besitzt Flügel und saugt Nektar',
    'Zecke, Weberknecht, Kreuzspinne und Hausstaubmilbe sind verschiedene Spinnentiere mit eigener Lebensweise. Flügel besitzen sie alle nicht.',
    'Die Spinnentiere haben sehr unterschiedliche Lebensweisen. Es gibt Räuber, Blutsauger und winzige Milben, die sich von Hautschuppen ernähren.',
  ),
  s.classify(
    'jagdweise',
    'Fängt das Tier seine Beute mit einem Netz oder jagt es ohne Netz? Ordne zu.',
    ['Netzfänger', 'Jäger ohne Netz'],
    [
      ['Kreuzspinne', 0],
      ['Wolfsspinne', 1],
      ['Springspinne', 1],
      ['Trichterspinne', 0],
    ],
    'Kreuzspinne und Trichterspinne bauen Fangnetze. Wolfsspinne und Springspinne laufen oder springen ihrer Beute hinterher.',
    'Nicht alle Spinnen bauen Netze. Jäger wie die Wolfsspinne spüren Beute mit guten Augen und Tastsinn auf.',
  ),
  s.text(
    'eikokon',
    'Viele Spinnenweibchen legen ihre Eier in eine schützende Hülle aus Spinnfäden. Wie heißt sie?',
    ['Kokon', 'Eikokon'],
    'Kokon',
    'Der Kokon aus Spinnseide schützt die Eier vor Feuchtigkeit, Feinden und Kälte. Manche Weibchen bewachen ihn oder tragen ihn mit sich.',
    'Spinnen nutzen ihre Fäden nicht nur für Netze. Auch Hüllen für Eier, Wohnröhren und Sicherungsleinen bestehen aus Spinnseide.',
  ),
  s.text(
    'beinzahl',
    'Auf einer Wiese sitzen 5 Weberknechte. Wie viele Beine haben sie zusammen?',
    ['40'],
    '40 Beine (5 · 8)',
    'Jeder Weberknecht hat acht Beine, also 5 · 8 = 40 Beine.',
    'Die acht Beine sind ein sicheres Erkennungsmerkmal der Spinnentiere. Weberknechte besitzen besonders lange, dünne Beine.',
  ),
  s.multi(
    'spinnen-merkmale',
    'Welche Aussagen über Webspinnen sind richtig?',
    ['Sie haben acht Beine', 'Sie besitzen Spinndrüsen im Hinterleib', 'Sie töten Beute mit Gift'],
    ['Sie haben zwei Paar Flügel', 'Sie tragen zwei Fühlerpaare', 'Sie atmen mit Kiemen im Wasser'],
    'Webspinnen haben acht Beine, Spinndrüsen und Giftdrüsen. Flügel und Fühler besitzen sie nicht.',
    'Die meisten Webspinnen in Mitteleuropa sind für Menschen ungefährlich. Ihr Gift wirkt auf kleine Beutetiere, ihre Kieferfühler sind meist zu schwach für die Haut.',
  ),
  s.img(
    'bild-spinne-organe',
    'Beschrifte fünf innere Organe der Spinne im Längsschnitt.',
    SPIDER_INTERNAL_ASSET,
    ['giftdruese', 'saugmagen', 'herz', 'seidendruese', 'eierstock'],
    ['Tracheenröhre', 'Flügelmuskel', 'Nierenbecken'],
    'Die Giftdrüse im Vorderkörper dient dem Beutefang. Der Saugmagen nimmt den vorverdauten Brei auf, das Herz liegt oben im Hinterleib. Die Spinndrüsen bilden die Seide, der Eierstock die Eier.',
    'Spinnen sind Raubtiere, die ihre Beute meist mit einem Biss überwältigen. Die Nahrung wird außerhalb des Körpers vorverdaut und dann flüssig aufgenommen.',
  ),
  s.img(
    'bild-spinne-atmung',
    'Beschrifte vier Körperteile der Spinne im Längsschnitt.',
    SPIDER_INTERNAL_ASSET,
    ['auge', 'buchlunge', 'spinnwarze', 'anus'],
    ['Facettenauge', 'Kieme', 'Flügelmuskel'],
    'Spinnen besitzen einfache Augen, aber keine Facettenaugen. Sie atmen mit Fächerlungen, am Hinterleibsende liegen Spinnwarzen und After.',
    'Spinnentiere sind Landtiere und haben keine Kiemen. Der Körper besteht aus Vorderkörper und Hinterleib, im Hinterleib liegen die meisten inneren Organe.',
  ),
)

// ═══ Krebstiere ══════════════════════════════════════════════════════════════

const k = bank('kre', 'Wikipedia: Krebstiere', 'https://de.wikipedia.org/wiki/Krebstiere')

const KREBSTIERE = gen(
  k.classify(
    'vergleich-drei',
    'Krebstier, Insekt oder Spinnentier? Ordne jede Aussage der passenden Tiergruppe zu.',
    ['Krebstier', 'Insekt', 'Spinnentier'],
    [
      ['Zwei Paar Fühler und Atmung über Kiemen', 0],
      ['Sechs Beine und drei Körperabschnitte', 1],
      ['Acht Beine, keine Fühler', 2],
      ['Meist im Wasser lebend mit Panzer', 0],
    ],
    'Zwei Paar Fühler und Kiemen kennzeichnen Krebstiere, sechs Beine Insekten und acht Beine ohne Fühler Spinnentiere.',
    'Krebstiere, Insekten und Spinnentiere sind alle Gliederfüßer. Sie unterscheiden sich in Beinzahl, Fühlern, Körpergliederung und Atmungsorganen.',
  ),
  k.classify(
    'flusskrebs-koerper',
    'Zu welchem Körperabschnitt des Flusskrebses gehört das Körperteil? Ordne zu.',
    ['Kopfbruststück', 'Hinterleib'],
    [
      ['Scheren', 0],
      ['Schwanzfächer', 1],
      ['Fühler', 0],
      ['Schwimmbeinchen', 1],
      ['Schreitbeine', 0],
    ],
    'Scheren, Fühler und Schreitbeine sitzen am Kopfbruststück. Schwanzfächer und Schwimmbeinchen gehören zum Hinterleib.',
    'Der Flusskrebs hat ein Kopfbruststück mit Fühlern, Augen, Mundwerkzeugen und Beinen. Der gegliederte Hinterleib trägt Schwimmbeinchen und den Schwanzfächer.',
  ),
  k.img(
    'bild-kleinkrebse',
    'Beschrifte die beiden Kleinkrebse aus dem Gewässerplankton.',
    POND_PLANKTON_ASSET,
    ['wasserfloh', 'huepferling'],
    ['Flusskrebs', 'Regenwurm'],
    'Wasserfloh und Hüpferling sind winzige Krebstiere im Plankton. Der Wasserfloh filtert Algen aus dem Wasser.',
    'Kleinkrebse leben im Freiwasser von Teichen und Seen und sind wichtige Nahrung für Jungfische. Man sieht sie am besten mit einer Lupe oder dem Mikroskop.',
  ),
  k.cause(
    'bau-funktion-kre',
    'Welche Aufgabe haben diese Körperteile eines Krebstiers? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Kiemen', 'Aufnahme von Sauerstoff im Wasser'],
      ['Scheren', 'Greifen von Nahrung und Verteidigung'],
      ['Chitinpanzer', 'Schutz und Stütze des Körpers'],
      ['Fühler', 'Tasten und Wahrnehmen von Duftstoffen'],
    ],
    ['Spinnen von Fangnetzen'],
    'Kiemen dienen der Atmung unter Wasser, Scheren dem Greifen. Der Panzer schützt und die Fühler nehmen Reize auf.',
    'Der Körperbau der Krebstiere passt zum Leben im Wasser. Kiemen sind dünnhäutige Anhänge, durch die Sauerstoff ins Blut gelangt.',
  ),
  k.sort(
    'haeutung-krebs',
    'Ordne den Ablauf der Häutung eines Flusskrebses (erster Schritt zuerst).',
    [
      'Der alte Panzer wird für den wachsenden Körper zu eng',
      'Der Panzer platzt am Rücken auf',
      'Der Krebs schlüpft weich aus der alten Hülle',
      'Der neue Panzer härtet aus',
    ],
    'Der Chitinpanzer wächst nicht mit. Der Krebs streift ihn ab und bildet einen neuen, der erst nach einiger Zeit hart wird.',
    'Direkt nach der Häutung ist der Krebs weich und verletzlich. Er versteckt sich in dieser Zeit, bis der neue Panzer erhärtet ist.',
  ),
  k.multi(
    'krebse-multi',
    'Welche Tiere gehören zu den Krebstieren?',
    ['Wasserfloh', 'Kellerassel', 'Flohkrebs'],
    ['Wasserläufer', 'Blutegel', 'Teichmuschel'],
    'Wasserfloh, Kellerassel und Flohkrebs sind Krebstiere. Der Wasserläufer ist ein Insekt, der Blutegel ein Ringelwurm und die Teichmuschel ein Weichtier.',
    'Zu den Krebstieren zählen sehr große und sehr kleine Arten, im Meer, im Süßwasser und sogar an Land. Einige Arten haben sogar das Land erobert.',
  ),
  k.match(
    'krebs-lebensraum',
    'Wo lebt welcher Krebs? Ein Lebensraum passt zu keinem der Tiere.',
    ['Flusskrebs', 'Wasserfloh', 'Kellerassel', 'Strandkrabbe'],
    ['Saubere Bäche und Flüsse', 'Freies Wasser in Teichen und Seen', 'Feuchte Orte im Keller und Garten', 'Küste und Meer'],
    'Trockene Wüste ohne Wasserstellen',
    'Krebstiere besiedeln Süßwasser, Meer und feuchte Orte an Land. Trockene Wüsten sind für sie ungeeignet, weil ihre Atmung Feuchtigkeit braucht.',
    'Der Flusskrebs braucht sauberes, sauerstoffreiches Wasser. Er gilt deshalb als Hinweis auf eine gute Gewässerqualität.',
  ),
  k.mc(
    'assel',
    'Die Kellerassel lebt an Land, trotzdem findet man sie fast nur an feuchten Orten. Warum?',
    'Ihre Atemorgane brauchen Feuchtigkeit, sie trocknet leicht aus',
    [
      'Sie ernährt sich nur von Wasser und Morgentau',
      'Sie ist ein Wirbeltier und braucht Kühle und Schatten',
      'Sie hat keinen Panzer und ist am ganzen Körper weich',
    ],
    'Asseln sind Krebstiere, die an Land leben, aber ihre Atemorgane müssen feucht bleiben. Deshalb meiden sie Trockenheit und Sonne.',
    'Die Vorfahren der Asseln lebten im Wasser. Die Kellerassel ist an das Landleben nur teilweise angepasst und bleibt deshalb auf feuchte Verstecke angewiesen.',
  ),
  k.sort(
    'nahrungskette-teich',
    'Ordne die Nahrungskette eines Teichs. Beginne mit dem Lebewesen, das die Energie als Erstes aufnimmt.',
    ['Algen', 'Wasserfloh', 'Stichling', 'Hecht'],
    'Algen betreiben Fotosynthese. Der Wasserfloh frisst sie, der Stichling frisst den Wasserfloh, und der Hecht frisst den Stichling.',
    'In einer Nahrungskette wird Energie vom Gefressenen zum Fresser weitergegeben. Wasserflöhe verbinden die Erzeuger im Wasser mit den Fischen und sind dadurch wichtig im Teich.',
  ),
  k.text(
    'chitin-kre',
    'Wie heißt der feste Stoff, aus dem der Panzer der Krebstiere hauptsächlich besteht?',
    ['Chitin'],
    'Chitin',
    'Der Panzer der Krebstiere besteht aus Chitin, bei vielen Krebsen zusätzlich verstärkt durch Kalk.',
    'Dieser Baustoff ist stabil, aber leicht. Er bildet bei allen Gliederfüßern das Außenskelett.',
  ),
  k.cloze(
    'atmung-kre',
    'Ergänze die Lücke.',
    'Flusskrebse leben im Wasser und atmen mit ___.',
    [['Kiemen']],
    'Krebstiere im Wasser nehmen den gelösten Sauerstoff mit Kiemen auf.',
    'Diese Atmungsorgane sind stark durchblutet und bieten dem Wasser eine große Oberfläche. Dadurch gelangt viel Sauerstoff ins Blut.',
  ),
  k.classify(
    'lebensraum-kre',
    'Lebt das Krebstier im Süßwasser, im Meer oder an Land? Ordne zu.',
    ['Süßwasser', 'Meer', 'Land'],
    [
      ['Flusskrebs', 0],
      ['Hummer', 1],
      ['Kellerassel', 2],
      ['Wasserfloh', 0],
      ['Nordseegarnele', 1],
    ],
    'Flusskrebs und Wasserfloh leben im Süßwasser, Hummer und Nordseegarnele im Meer, die Kellerassel an Land.',
    'Krebstiere haben alle Lebensräume vom Meer bis zum feuchten Waldboden besiedelt. Dabei haben sich einige Arten an das Landleben angepasst.',
  ),
  k.mc(
    'wasserfloh-nahrung',
    'Wie ernährt sich ein Wasserfloh?',
    'Er filtert Algen aus dem Wasser',
    [
      'Er jagt Fische mit seinen Scheren',
      'Er saugt das Blut von Wassertieren',
      'Er frisst Laub am Ufer des Teichs',
    ],
    'Wasserflöhe erzeugen mit ihren Beinen einen Wasserstrom und filtern daraus Algen. Dadurch halten sie das Wasser klar.',
    'Wasserflöhe sind ein wichtiges Glied im Teich. Sie nutzen winzige Schwebeteilchen als Nahrung und dienen selbst Fischen als Futter.',
  ),
  k.text(
    'beine-flusskrebs',
    'Ein Flusskrebs hat fünf Paar Laufbeine, das erste Paar trägt die Scheren. Wie viele Laufbeine sind das insgesamt?',
    ['10', 'zehn'],
    '10 Laufbeine (5 · 2)',
    'Fünf Paare ergeben 5 · 2 = 10 Laufbeine, zwei davon sind zu Scheren umgebildet.',
    'Zu den Krebsen gehören die Zehnfußkrebse, die ihren Namen von dieser Beinzahl haben. Die vorderen Beine sind zum Greifen umgebildet.',
  ),
  k.classify(
    'ernaehrung-kre',
    'Wie ernährt sich das Krebstier? Ordne zu.',
    ['Filtert Schwebeteilchen', 'Frisst Pflanzenreste', 'Jagt Kleintiere'],
    [
      ['Wasserfloh', 0],
      ['Kellerassel', 1],
      ['Hüpferling', 2],
      ['Strandfloh', 1],
    ],
    'Wasserflöhe filtern Algen, Asseln und Strandflöhe zerkleinern abgestorbene Pflanzenreste, Hüpferlinge fangen winzige Tiere.',
    'Krebstiere nutzen sehr verschiedene Nahrungsquellen. Dadurch sind sie in vielen Lebensräumen wichtige Glieder der Nahrungsketten.',
  ),
)

// ═══ Ringelwürmer ════════════════════════════════════════════════════════════

const r = bank('rin', 'Wikipedia: Ringelwürmer', 'https://de.wikipedia.org/wiki/Ringelwürmer')

const RINGELWUERMER = gen(
  r.sort(
    'verdauungsweg',
    'Ordne den Weg der Nahrung im Körper des Regenwurms (Beginn zuerst).',
    ['Mundöffnung', 'Schlund', 'Kropf', 'Muskelmagen', 'Darm', 'After'],
    'Der Regenwurm nimmt Erde und Pflanzenreste an der Mundöffnung auf. Im Muskelmagen werden sie zerkleinert, im Darm verdaut und am After als Kot abgegeben.',
    'Der Regenwurm hat ein durchgehendes Verdauungsrohr von der Mundöffnung bis zum After. Die Erde im Muskelmagen wirkt dabei wie ein Mahlstein, weil er keine Zähne hat.',
  ),
  r.cause(
    'bau-funktion-rin',
    'Welche Aufgabe haben die Merkmale des Regenwurms? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Borsten an jedem Ring', 'Halt beim Kriechen im Gang'],
      ['Schleimschicht auf der Haut', 'Feuchte Haut für den Gasaustausch und Gleiten'],
      ['Ring- und Längsmuskeln im Hautmuskelschlauch', 'Fortbewegung durch Strecken und Zusammenziehen'],
    ],
    ['Atmung mit Kiemen'],
    'Borsten verhindern das Zurückrutschen, der Schleim hält die Haut feucht, und der Hautmuskelschlauch bewegt den Körper. Kiemen hat der Regenwurm nicht.',
    'Regenwürmer atmen über ihre dünne, feuchte Haut. Deshalb brauchen sie feuchten Boden und trocknen in der Sonne schnell aus.',
  ),
  r.classify(
    'lebensraum-rin',
    'Wo lebt der Ringelwurm überwiegend? Ordne zu.',
    ['Boden', 'Süßwasser', 'Meer'],
    [
      ['Regenwurm', 0],
      ['Blutegel', 1],
      ['Wattwurm', 2],
      ['Kompostwurm', 0],
    ],
    'Regenwurm und Kompostwurm leben in Erde, der Blutegel in Teichen und Seen, der Wattwurm im Wattenmeer.',
    'Ringelwürmer besiedeln viele Lebensräume. Gemeinsam ist ihnen der in viele Ringe gegliederte, weiche Körper.',
  ),
  r.mc(
    'regen-oberflaeche',
    'Nach starkem Regen kriechen viele Regenwürmer an die Bodenoberfläche. Welche Erklärung passt am besten?',
    'In den nassen Gängen fehlt Sauerstoff für die Hautatmung',
    [
      'Sie suchen im Regen nach dem Sonnenlicht',
      'Sie fressen die Regentropfen als Nahrung',
      'Sie bauen auf der Oberfläche neue Gänge für ihre Eier',
    ],
    'Der Regenwurm atmet über die Haut und braucht Sauerstoff. Sind die Gänge mit Wasser gefüllt, fehlt er dort, und die Tiere weichen nach oben aus.',
    'Regenwürmer benötigen feuchte Haut, vertragen aber keinen langen Aufenthalt in tiefem Wasser. Die Luft in den Bodenporen ist für sie lebenswichtig.',
  ),
  r.multi(
    'boden-nutzen',
    'Wie nützen Regenwürmer dem Boden?',
    [
      'Ihre Gänge lockern den Boden und belüften ihn',
      'Sie ziehen Laub in den Boden und vermischen es mit Erde',
      'Ihr Kot enthält Nährstoffe für Pflanzen',
    ],
    ['Sie entziehen dem Boden alle wichtigen Nährstoffe', 'Sie verdichten den Boden mit ihrem Gewicht', 'Sie vergiften die Pflanzenwurzeln mit Schleim'],
    'Regenwürmer lockern, durchmischen und düngen den Boden. Dadurch wird er fruchtbarer.',
    'Besonders im Wiesen- und Waldboden verarbeiten Regenwürmer große Mengen an abgestorbenem Pflanzenmaterial. So entsteht nährstoffreicher Humus.',
  ),
  r.sort(
    'fortpflanzung-rin',
    'Ordne die Fortpflanzung des Regenwurms in der richtigen Reihenfolge.',
    [
      'Zwei Würmer legen sich aneinander und tauschen Samenzellen aus',
      'Der Gürtel bildet einen Schleimring',
      'Der Ring gleitet ab und nimmt Eizellen und Samenzellen auf',
      'Aus dem Kokon schlüpfen kleine Würmer',
    ],
    'Der Regenwurm ist ein Zwitter, aber er befruchtet sich nicht selbst. Zuerst tauschen zwei Tiere Samenzellen aus, danach entsteht der Kokon, aus dem die Jungen schlüpfen.',
    'Der Gürtel liegt im vorderen Drittel des Körpers und ist verdickt. Der Kokon schützt die Eier im Boden.',
  ),
  r.stopRead(
    'stoppuhr',
    'Beim Kurzprotokoll zu einem Versuch gehört die gemessene Zeit mit Einheit. Man liest sie an der Stoppuhr ab und rundet nicht ohne Grund.',
    {
      question:
        'Ein Regenwurm kriecht auf feuchtem Filterpapier von der Startmarke bis zur Zielmarke. Die Stoppuhr zeigt die benötigte Zeit. Lies sie ab.',
      value: 53.2,
      solution: 'Der Regenwurm brauchte 53,2 s.',
      explanation: 'Die Zeigerstellung zeigt 53,2 s. Diese Zeit trägt man mit Einheit ins Protokoll ein.',
    },
  ),
  r.text(
    'geschwindigkeit',
    'Ein Regenwurm kriecht in einem Versuch 30 cm weit und braucht dafür 60 s. Wie viele Zentimeter legt er in dieser Aufgabe pro Minute zurück?',
    ['30'],
    '30 cm pro Minute',
    '60 s sind 1 Minute. In dieser Minute legt der Wurm 30 cm zurück.',
    'Regenwürmer bewegen sich langsam. Ihre Kriechgeschwindigkeit hängt unter anderem von Temperatur und Untergrund ab.',
  ),
  r.cause(
    'reiz-reaktion-rin',
    'Wie reagiert ein Regenwurm? Ordne dem Reiz die Reaktion zu. Eine Reaktion bleibt übrig.',
    [
      ['Helles Licht fällt auf das Vorderende', 'Der Wurm kriecht ins Dunkle'],
      ['Der Boden trocknet stark aus', 'Der Wurm gräbt sich tiefer in feuchte Schichten'],
      ['Erschütterungen im Boden (zum Beispiel Maulwurf)', 'Der Wurm flieht aus dem Gang'],
    ],
    ['Der Wurm baut ein Spinnennetz'],
    'Regenwürmer meiden Licht, Trockenheit und Erschütterungen. Das schützt sie vor Austrocknung und Feinden.',
    'Regenwürmer haben keine Augen, aber lichtempfindliche Zellen in der Haut. Dadurch spüren sie Hell und Dunkel.',
  ),
  r.classify(
    'ringel-rund',
    'Ringelwurm oder Rundwurm? Ordne jede Aussage zu.',
    ['Ringelwurm', 'Rundwurm'],
    [
      ['Körper aus vielen Ringen gegliedert', 0],
      ['Körper fadenförmig und ungegliedert', 1],
      ['Der Spulwurm', 1],
      ['Der Blutegel', 0],
    ],
    'Regenwurm und Blutegel sind gegliedert. Spulwurm und andere Fadenwürmer haben einen ungegliederten, runden Körper.',
    'Ringelwürmer haben einen Körper aus gleichartigen Abschnitten, den Segmenten. Rundwürmer sind dagegen ungegliedert und im Querschnitt kreisrund.',
  ),
  r.mc(
    'zwitter',
    'Der Regenwurm ist ein Zwitter. Was bedeutet das?',
    'Jedes Tier hat weibliche und männliche Organe',
    [
      'Er teilt sich in zwei Hälften zur Fortpflanzung',
      'Er hat zwei Mundöffnungen an den Körperenden',
      'Er besteht aus zwei verschiedenen Körperteilen',
    ],
    'Zwitter besitzen beide Geschlechtsorgane. Bei der Paarung tauschen die Tiere gegenseitig Samenzellen aus.',
    'Auch Schnecken sind Zwitter. Bei Würmern erhöht der Austausch von Samenzellen die Vielfalt der Nachkommen.',
  ),
  r.match(
    'regenwurm-teile',
    'Welcher Teil des Regenwurms hat welche Aufgabe? Eine Aufgabe passt zu keinem Teil.',
    ['Gürtel', 'Borsten', 'Muskelmagen', 'Haut'],
    ['Bildung des Kokons', 'Halt im Boden', 'Zerkleinern der Nahrung', 'Gasaustausch'],
    'Aufspüren der Beute mit Giftzähnen',
    'Der Gürtel bildet den Kokon, die Borsten geben Halt, der Muskelmagen zerreibt die Nahrung, und durch die Haut nimmt der Wurm Sauerstoff auf.',
    'Der Körper des Regenwurms ist einfach gebaut, aber auf das Leben im Boden abgestimmt. Jeder Abschnitt hat eine feste Aufgabe.',
  ),
  r.cloze(
    'atmung-rin',
    'Ergänze die Lücke.',
    'Der Regenwurm hat keine Lungen. Er atmet über seine feuchte ___.',
    [['Haut']],
    'Der Gasaustausch findet über die gesamte Hautoberfläche statt, die dazu feucht sein muss.',
    'Weil die Atmung über die Haut läuft, braucht der Regenwurm Feuchtigkeit. Er gehört zu den Feuchtlufttieren.',
  ),
  r.match(
    'blutegel',
    'Welches Merkmal gehört zu welchem Körperteil oder welcher Eigenschaft des Blutegels? Ein Merkmal passt nicht.',
    ['Saugnäpfe', 'Hirudin', 'Segmente', 'Lebensraum'],
    [
      'Festhalten an der Haut des Wirtes',
      'Wirkstoff, der die Blutgerinnung hemmt',
      'Der Körper ist in Ringe gegliedert',
      'Süßwasser wie Teiche und Seen',
    ],
    'Lebt in der Wüste ohne Wasser',
    'Der Blutegel haftet mit Saugnäpfen und gibt beim Saugen Hirudin ab, damit das Blut nicht gerinnt. Er lebt im Süßwasser.',
    'Blutegel sind verwandt mit dem Regenwurm, aber sie saugen Blut. In der Medizin nutzt man sie unter ärztlicher Aufsicht.',
  ),
)

// ═══ Rundwürmer ══════════════════════════════════════════════════════════════

const u = bank('run', 'Wikipedia: Fadenwürmer', 'https://de.wikipedia.org/wiki/Fadenwürmer')

const RUNDWUERMER = gen(
  u.match(
    'wurm-ort',
    'Wo lebt oder wirkt der Rundwurm? Ein Eintrag passt zu keinem Wurm.',
    ['Spulwurm', 'Trichine', 'Madenwurm', 'Bodennematode'],
    [
      'Dünndarm des Menschen',
      'Muskulatur von Schwein oder Mensch',
      'Dickdarm von Kindern, Juckreiz am After',
      'Frei im Erdboden, zersetzt Pflanzenreste',
    ],
    'Blut des Regenwurms',
    'Viele Rundwürmer sind Parasiten, andere leben frei im Boden. Jede Art besiedelt einen bestimmten Ort.',
    'Rundwürmer, auch Fadenwürmer genannt, sind sehr artenreich. Einige sind Krankheitserreger, viele sind aber harmlose Bodenbewohner.',
  ),
  u.classify(
    'frei-parasit',
    'Lebt der Rundwurm frei oder als Parasit? Ordne zu.',
    ['Freilebend', 'Parasit'],
    [
      ['Bodennematode', 0],
      ['Spulwurm', 1],
      ['Trichine', 1],
      ['Essigälchen im Gärsaft', 0],
    ],
    'Bodennematoden und Essigälchen ernähren sich von Pilzen und Bakterien. Spulwurm und Trichine leben auf Kosten eines Wirtes.',
    'Parasiten leben in oder auf einem Wirt und schädigen ihn. Freilebende Fadenwürmer sind für den Menschen meist ungefährlich.',
  ),
  u.sort(
    'spulwurm-weg',
    'Ordne den Entwicklungsweg des Spulwurms im Menschen (Beginn zuerst).',
    [
      'Eier gelangen mit Kot in die Umwelt',
      'Eier werden mit ungewaschenem Gemüse verschluckt',
      'Larven schlüpfen im Darm und wandern über das Blut in die Lunge',
      'Larven werden hochgehustet und erneut verschluckt',
      'Die Würmer reifen im Dünndarm und legen Eier',
    ],
    'Die Larven wandern durch den Körper, bevor sie im Dünndarm zu erwachsenen Würmern heranreifen. Dort legen die Weibchen wieder Eier.',
    'Der Spulwurm lebt im Dünndarm und kann mehrere Zentimeter lang werden. Eier werden vor allem dort aufgenommen, wo Kot ins Erdreich oder auf Pflanzen gelangt.',
  ),
  u.sort(
    'trichine-weg',
    'Ordne den Weg der Trichine (Beginn zuerst).',
    [
      'Ein Mensch isst rohes Fleisch mit Trichinen-Larven',
      'Die Kapseln lösen sich im Darm auf, die Larven reifen zu Würmern',
      'Die Weibchen bringen neue Larven hervor',
      'Die Larven wandern über das Blut in die Muskulatur und kapseln sich ein',
    ],
    'Trichinen gelangen über rohes oder nicht durchgegartes Fleisch in den Darm. Ihre Larven wandern in die Muskeln und kapseln sich dort ein.',
    'Die Trichinenschau bei Schlachttieren soll Befall erkennen. Sie schützt Menschen vor einer Trichinose, die starke Muskelschmerzen verursacht.',
  ),
  u.cause(
    'prophylaxe',
    'Welche Maßnahme schützt vor welchem Wurm? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Fleisch gut durchgaren', 'Trichinen-Larven sterben ab'],
      ['Gemüse und Obst gründlich waschen', 'Spulwurm-Eier werden entfernt'],
      ['Nach dem Toilettengang Hände waschen', 'Madenwurm-Eier werden nicht weiterverbreitet'],
    ],
    ['Würmer fressen nur noch Unkraut'],
    'Hygiene und gut gegartes Fleisch unterbrechen den Weg der Parasiten. Wer Hände und Gemüse wäscht, schützt sich vor Eiern.',
    'Viele Wurmerkrankungen lassen sich durch einfache Hygienemaßnahmen vermeiden. Vorsorge ist hier wirksamer als Behandlung.',
  ),
  u.classify(
    'schutz-wirksam',
    'Hilft die Maßnahme gegen Wurminfektionen? Ordne zu.',
    ['Wirksam', 'Unwirksam'],
    [
      ['Regelmäßig Hände waschen', 0],
      ['Fleisch nur kurz anbraten, innen roh', 1],
      ['Gemüse aus dem Garten gründlich waschen', 0],
      ['Kleidung nur einmal im Jahr wechseln', 1],
    ],
    'Wasser und Seife entfernen Eier, und Waschen von Gemüse hilft ebenfalls. Rohes Fleisch im Innern und seltene Kleiderwäsche schützen nicht.',
    'Wurmeier sind sehr klein und mit bloßem Auge kaum zu erkennen. Deshalb ist konsequente Hygiene wichtig.',
  ),
  u.mc(
    'koerper-rund',
    'Wie sieht der Körper eines Rundwurms im Querschnitt aus und wie ist er gebaut?',
    'Rund, ohne Ringe, mit Mund und After',
    [
      'Flach und gegliedert wie ein Band',
      'Kugelförmig mit Schale',
      'Sternförmig mit Fangarmen',
    ],
    'Rundwürmer sind fadenförmig und im Querschnitt rund. Sie haben ein Verdauungsrohr mit Mund und After.',
    'Rundwürmer haben keinen gegliederten Körper. Ihre feste Körperhülle gibt ihnen Halt, und sie bewegen sich durch Schlängeln.',
  ),
  u.multi(
    'rundwurm-multi',
    'Welche Aussagen über Rundwürmer sind richtig?',
    ['Ihr fadenförmiger Körper ist ungegliedert', 'Manche Arten leben als Parasiten', 'Viele Arten leben frei im Boden'],
    ['Sie haben eine Kalkschale wie Muscheln', 'Sie besitzen immer Saugnäpfe zum Anheften', 'Sie leben nur im Salzwasser der Meere'],
    'Rundwürmer sind ungegliedert und kommen als Parasiten und als Freilebende vor. Schalen und Saugnäpfe gehören nicht zu ihrem Bau.',
    'Die Fadenwürmer zählen zu den häufigsten Tieren im Boden. Man schätzt, dass in einer Handvoll Erde viele Tausend leben können.',
  ),
  u.cause(
    'maden-kreislauf',
    'Warum infizieren sich Kinder immer wieder mit Madenwürmern? Ordne Ursache und Folge zu. Eine Folge bleibt übrig.',
    [
      ['Das Weibchen legt nachts Eier am After ab', 'Es juckt, und das Kind kratzt sich'],
      ['Eier bleiben unter den Fingernägeln', 'Sie gelangen beim Essen oder Nägelkauen in den Mund'],
      ['Eier werden verschluckt', 'Im Darm schlüpfen neue Würmer'],
    ],
    ['Der Wurm saugt Blut aus der Lunge'],
    'Juckreiz führt zum Kratzen, dabei werden die Eier an die Finger übertragen. Von dort gelangen sie wieder in den Mund.',
    'Dieser Kreislauf erklärt die Selbstansteckung. Kurze, saubere Fingernägel und häufiges Händewaschen unterbrechen ihn.',
  ),
  u.cloze(
    'trichine-luecke',
    'Ergänze die Lücke.',
    'Die Larven der Trichine kapseln sich in der ___ ihres Wirtes ein.',
    [['Muskulatur', 'Muskeln']],
    'Die eingekapselten Larven liegen in den Muskeln und werden mit rohem Fleisch aufgenommen.',
    'Trichinen kommen bei Schweinen und Wildschweinen vor. Deshalb wird Fleisch dieser Tiere amtlich auf Befall untersucht.',
  ),
  u.text(
    'eier-rechnung',
    'In dieser Aufgabe legt ein Spulwurm-Weibchen etwa 200 000 Eier pro Tag. Wie viele Eier sind das in 5 Tagen?',
    ['1000000', '1 000 000', '1.000.000'],
    '1 000 000 Eier',
    '200 000 · 5 = 1 000 000. Spulwürmer erzeugen sehr viele Eier.',
    'Parasiten haben oft viele Nachkommen. Nur wenige Eier erreichen einen neuen Wirt, deshalb sichert die große Zahl den Fortbestand.',
  ),
  u.mc(
    'nematoden-boden',
    'Welche Rolle spielen frei lebende Fadenwürmer im Boden?',
    'Sie helfen beim Abbau toter Pflanzenteile',
    [
      'Sie bauen im Boden Gänge für Regenwürmer',
      'Sie bestäuben die Wurzeln der Pflanzen',
      'Sie schützen Pflanzen mit einer Kalkschale',
    ],
    'Viele Bodennematoden fressen Bakterien, Pilze und Pflanzenreste. So halten sie den Stoffkreislauf in Gang.',
    'Der Boden ist voller Leben, auch wenn man es kaum sieht. Fadenwürmer sind ein wichtiger Teil dieser Lebensgemeinschaft.',
  ),
  u.match(
    'wurm-gruppe-rund',
    'Ordne jedem Tier die passende Wurmgruppe zu. Eine Gruppe passt zu keinem der Tiere.',
    ['Spulwurm', 'Regenwurm', 'Bandwurm'],
    ['Rundwürmer', 'Ringelwürmer', 'Plattwürmer'],
    'Kriechtiere',
    'Spulwürmer sind Rundwürmer, Regenwürmer Ringelwürmer und Bandwürmer gehören zu den Plattwürmern.',
    'Würmer sind keine einheitliche Gruppe. Man unterscheidet sie nach Körperform und Körperbau.',
  ),
  u.cause(
    'anpassung-spul',
    'Wie hilft der Bau dem Spulwurm als Parasit? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Feste Körperhülle', 'Schutz vor den Verdauungssäften des Wirtes'],
      ['Sehr viele Eier', 'Einige gelangen zu einem neuen Wirt'],
      ['Widerstandsfähige Eischale', 'Eier überstehen lange Zeit im Boden'],
    ],
    ['Kiemen zum Atmen im Wirt'],
    'Hülle, Eizahl und Eischale erhöhen die Überlebenschance des Parasiten. Das ist typisch für Innenparasiten.',
    'Innenparasiten sind einem feindlichen Milieu ausgesetzt. Wer es überlebt und viele Nachkommen erzeugt, sichert den Fortbestand der Art.',
  ),
  u.classify(
    'welcher-wurm',
    'Welcher Rundwurm ist gemeint? Ordne zu.',
    ['Spulwurm', 'Trichine', 'Madenwurm'],
    [
      ['Eier gelangen mit ungewaschenem Gemüse in den Mund', 0],
      ['Larven kapseln sich im Muskelfleisch ein', 1],
      ['Juckreiz am After, vor allem nachts', 2],
      ['Wird bei der Fleischbeschau gesucht', 1],
    ],
    'Spulwurm-Eier stecken oft an Gemüse, Trichinen-Larven im Fleisch und der Madenwurm löst Juckreiz am After aus.',
    'Alle drei sind Rundwürmer, aber sie nutzen verschiedene Infektionswege. Deshalb helfen unterschiedliche Vorbeugemaßnahmen.',
  ),
)

// ═══ Hohltiere ═══════════════════════════════════════════════════════════════

const n = bank('hoh', 'Wikipedia: Nesseltiere', 'https://de.wikipedia.org/wiki/Nesseltiere')

const HOHLTIERE = gen(
  n.sort(
    'beutefang-hoh',
    'Ordne den Beutefang des Süßwasserpolypen (Beginn zuerst).',
    [
      'Ein Wasserfloh berührt einen Fangarm',
      'Die Nesselkapseln schießen ihre Fäden aus',
      'Das Gift lähmt das Beutetier',
      'Die Fangarme führen die Beute zur Mundöffnung',
    ],
    'Berührung löst die Nesselkapseln aus, das Gift lähmt die Beute, und die Fangarme befördern sie zum Mund.',
    'Nesselkapseln sitzen in besonderen Zellen, den Nesselzellen. Jede Kapsel kann nur einmal benutzt werden und wird danach neu gebildet.',
  ),
  n.match(
    'polyp-bau',
    'Welche Aufgabe hat welcher Teil des Süßwasserpolypen? Eine Aufgabe passt zu keinem Teil.',
    ['Fangarme', 'Mundöffnung', 'Gastralraum', 'Fußscheibe'],
    ['Fangen der Beute mit Nesselzellen', 'Aufnahme der Nahrung', 'Verdauung der Beute', 'Festhalten am Untergrund'],
    'Aufnahme von Sauerstoff in Lungen',
    'Fangarme fangen, die Mundöffnung nimmt auf, der Gastralraum verdaut, und die Fußscheibe hält den Polypen fest.',
    'Hohltiere haben nur eine Körperhöhle, den Gastralraum. Mund und After sind dieselbe Öffnung.',
  ),
  n.classify(
    'polyp-qualle',
    'Polyp oder Qualle (Meduse)? Ordne jede Wuchsform zu.',
    ['Polyp (festsitzend)', 'Qualle (freischwimmend)'],
    [
      ['Seeanemone', 0],
      ['Ohrenqualle', 1],
      ['Süßwasserpolyp', 0],
      ['Kompassqualle', 1],
      ['Steinkoralle', 0],
    ],
    'Seeanemone, Süßwasserpolyp und Steinkoralle sitzen meist fest. Ohren- und Kompassqualle treiben frei im Wasser.',
    'Hohltiere kommen in zwei Wuchsformen vor: als festsitzender Polyp und als freischwebende Qualle. Beide haben Fangarme mit Nesselzellen.',
  ),
  n.cause(
    'nessel-wirkung',
    'Was bewirken die Nesselzellen in dieser Situation? Ordne Ursache und Folge zu. Eine Folge bleibt übrig.',
    [
      ['Ein Beutetier berührt den Fangarm', 'Die Nesselkapsel schleudert den Faden aus'],
      ['Der Faden dringt in die Beute ein', 'Das Gift lähmt das Tier'],
      ['Die Kapsel wurde abgeschossen', 'Die Zelle bildet eine neue Kapsel'],
    ],
    ['Das Beutetier wird sofort verdaut'],
    'Die Berührung löst das Ausschleudern aus. Das Gift lähmt die Beute, damit sie nicht entkommt.',
    'Nesselzellen sind Waffe und Fanghilfe zugleich. Manche Quallen setzen sie auch zur Verteidigung ein.',
  ),
  n.mc(
    'koerper-schichten',
    'Wie ist die Körperwand der Hohltiere aufgebaut?',
    'Sie besteht aus zwei Zellschichten',
    [
      'Sie besteht aus einer harten Kalkschale',
      'Sie besteht aus vielen Knochenplatten',
      'Sie besteht aus nur einer einzigen Zelle',
    ],
    'Hohltiere haben eine äußere und eine innere Zellschicht. Dazwischen liegt eine gallertige Schicht.',
    'Der einfache Aufbau gilt als ursprünglich. Hohltiere haben keine Organe wie Herz oder Lunge.',
  ),
  n.multi(
    'hohltier-multi',
    'Welche Merkmale haben Hohltiere?',
    ['Fangarme mit Nesselzellen', 'Eine Körperhöhle mit einer Öffnung', 'Zwei Zellschichten in der Körperwand'],
    ['Sechs gegliederte Beine am Körper', 'Ein inneres Skelett aus Wirbeln', 'Kiemenspalten am Hals und Rumpf'],
    'Typisch sind Nesselzellen, eine Öffnung zum Gastralraum und zwei Zellschichten. Beine und Wirbel fehlen.',
    'Hohltiere leben fast alle im Wasser. Sie ernähren sich von Plankton und kleinen Beutetieren.',
  ),
  n.cloze(
    'knospung',
    'Ergänze die Lücke.',
    'Süßwasserpolypen können sich ungeschlechtlich durch ___ vermehren, dabei wächst am Körper ein kleiner Polyp heran.',
    [['Knospung', 'Knospen']],
    'Bei der Knospung bildet sich ein Auswuchs, der zum Tochterpolyp wird und sich schließlich ablöst.',
    'Daneben gibt es auch geschlechtliche Fortpflanzung mit Ei- und Samenzellen. Die ungeschlechtliche Vermehrung ist besonders bei guter Ernährung häufig.',
  ),
  n.classify(
    'lebensraum-hoh',
    'Lebt das Hohltier im Süßwasser oder im Meer? Ordne zu.',
    ['Süßwasser', 'Meer'],
    [
      ['Süßwasserpolyp', 0],
      ['Ohrenqualle', 1],
      ['Seeanemone', 1],
      ['Edelkoralle', 1],
    ],
    'Der Süßwasserpolyp ist eine Ausnahme. Die meisten Hohltiere, darunter Quallen, Seeanemonen und Korallen, leben im Meer.',
    'Die Mehrzahl der Hohltiere ist im Meer zu Hause. Nur wenige Arten besiedeln Süßwasser, etwa der Süßwasserpolyp in sauberen Teichen.',
  ),
  n.mc(
    'korallenriff',
    'Wie entsteht ein Korallenriff?',
    'Polypen scheiden Kalk ab und bauen ein Gerüst',
    [
      'Quallen werfen ihre Schalen am Meeresgrund ab',
      'Seeanemonen verwandeln sich in Steine',
      'Fische bauen es aus Sand und Muscheln',
    ],
    'Korallenpolypen bilden Kalkskelette. Über Jahrhunderte wächst daraus ein Riff, in dem viele andere Tiere leben.',
    'Korallenriffe zählen zu den artenreichsten Lebensräumen im Meer. Sie wachsen nur langsam und reagieren empfindlich auf Wärme und Verschmutzung.',
  ),
  n.text(
    'nesselzelle',
    'Wie heißen die Zellen, mit denen Hohltiere ihre Beute lähmen?',
    ['Nesselzellen', 'Nesselzelle', 'Nesselkapseln'],
    'Nesselzellen',
    'Hohltiere tragen auf den Fangarmen Nesselzellen mit Nesselkapseln und Gift.',
    'Der Name Nesseltiere leitet sich von diesen Zellen ab. Sie wirken ähnlich wie die Brennhaare der Brennnessel.',
  ),
  n.multi(
    'polyp-nahrung',
    'Welche Tiere fängt ein Süßwasserpolyp bevorzugt?',
    ['Wasserflöhe', 'Hüpferlinge'],
    ['Forellen', 'Frösche', 'Libellen'],
    'Süßwasserpolypen sind winzig und jagen kleine Krebstiere wie Wasserflöhe oder Hüpferlinge.',
    'Der Süßwasserpolyp wird nur wenige Millimeter lang. Er wartet bewegungslos, bis ein Kleintier die Fangarme berührt.',
  ),
  n.match(
    'hohltier-merkmal',
    'Ordne jedem Hohltier das passende Merkmal zu. Ein Merkmal passt zu keinem Tier.',
    ['Ohrenqualle', 'Seeanemone', 'Edelkoralle', 'Süßwasserpolyp'],
    [
      'Freischwimmend, mit vier hufeisenförmigen Geschlechtsorganen',
      'Festsitzend, mit bunten Fangarmen, in Meeresküsten',
      'Bildet ein Kalkgerüst und wächst in Kolonien',
      'Wenige Millimeter groß, lebt in Teichen',
    ],
    'Hat zwei Paar Fühler und Kiemen',
    'Hohltiere sehen sehr unterschiedlich aus, haben aber gemeinsame Merkmale wie Nesselzellen und zwei Zellschichten.',
    'Zu den Hohltieren gehören Quallen, Seeanemonen, Korallen und Süßwasserpolypen. Manche leben als Einzeltier, andere in Kolonien.',
  ),
  n.cause(
    'qualle-bewegung',
    'Wie bewegen sich die Hohltiere? Ordne zu. Eine Bewegungsart bleibt übrig.',
    [
      ['Ohrenqualle', 'Treibt mit der Strömung und pulsiert mit dem Schirm'],
      ['Seeanemone', 'Sitzt meist fest und streckt nur die Fangarme'],
      ['Süßwasserpolyp', 'Kann sich spannerraupenartig langsam fortbewegen'],
    ],
    ['Fliegt mit Flügeln'],
    'Quallen bewegen sich durch Zusammenziehen des Schirms. Polypen sitzen meist fest oder bewegen sich nur langsam.',
    'Quallen sind aktive Schwimmer, werden aber auch stark von Strömungen getragen. Ihr Körper besteht großenteils aus Wasser.',
  ),
  n.text(
    'knospen-rechnung',
    'In dieser Aufgabe bildet ein Süßwasserpolyp alle 4 Tage eine neue Knospe. Wie viele Knospen entstehen in 20 Tagen?',
    ['5', 'fünf'],
    '5 Knospen (20 : 4)',
    '20 : 4 = 5, also entstehen fünf Knospen.',
    'Die Zahl der Knospen hängt vom Nahrungsangebot und von der Temperatur ab. Bei guter Ernährung bilden sich mehr Tochterpolypen.',
  ),
  n.classify(
    'polyp-oder-qualle-aussage',
    'Trifft die Aussage auf den Polypen, die Qualle oder auf beide zu? Ordne zu.',
    ['Polyp', 'Qualle', 'Beide'],
    [
      ['Hat Nesselzellen an den Fangarmen', 2],
      ['Sitzt meist am Untergrund fest', 0],
      ['Schwebt mit einem Schirm im Wasser', 1],
      ['Mundöffnung dient auch als After', 2],
    ],
    'Nesselzellen und die einzige Körperöffnung haben beide Wuchsformen. Festsitzen und Schweben unterscheiden sie.',
    'Polyp und Qualle sind zwei Wuchsformen derselben Grundbauart. Die Qualle ist gewissermaßen ein auf den Kopf gestellter, frei schwimmender Polyp.',
  ),
)

// ═══ Insektenordnungen und Mundwerkzeuge (leeres Thema, eigene ID) ═════════════

const o = bank('ord', 'Wikipedia: Insekten', 'https://de.wikipedia.org/wiki/Insekten')

const ORDNUNGEN = gen(
  o.match(
    'ordnung-beispiel',
    'Ordne jedem Insekt seine Ordnung zu. Eine Ordnung passt zu keinem Insekt.',
    ['Honigbiene', 'Marienkäfer', 'Kohlweißling', 'Stubenfliege'],
    ['Hautflügler', 'Käfer', 'Schmetterlinge', 'Zweiflügler'],
    'Libellen',
    'Die Biene ist ein Hautflügler, der Marienkäfer ein Käfer, der Kohlweißling ein Schmetterling und die Stubenfliege ein Zweiflügler.',
    'Insekten werden nach Flügeln und Mundwerkzeugen in Ordnungen eingeteilt. Die Namen der Ordnungen beschreiben meist ein auffälliges Merkmal.',
  ),
  o.match(
    'ordnung-fluegel',
    'Welche Flügel gehören zu welcher Insektenordnung? Eine Flügelform passt zu keiner Ordnung.',
    ['Käfer', 'Schmetterlinge', 'Hautflügler', 'Zweiflügler'],
    [
      'Vorderflügel sind harte Deckflügel',
      'Flügel sind mit Schuppen bedeckt',
      'Zwei Paar durchsichtige, häutige Flügel',
      'Nur ein Paar Flügel, das zweite Paar zu Schwingkölbchen umgebildet',
    ],
    'Flügel aus Federn',
    'Käfer schützen ihre Hinterflügel mit Deckflügeln. Schmetterlinge besitzen Schuppen, Hautflügler häutige Flügel, Zweiflügler nur ein Flügelpaar.',
    'Das Flügelmerkmal ist oft der schnellste Weg zur Ordnung. Federn kommen bei Insekten nie vor.',
  ),
  o.match(
    'mundwerkzeug-tier',
    'Welches Mundwerkzeug gehört zu welchem Tier? Ein Mundwerkzeug passt zu keinem Tier.',
    ['Feldheuschrecke', 'Tagpfauenauge', 'Stechmücke', 'Stubenfliege'],
    ['Beißend-kauend', 'Saugend mit eingerolltem Rüssel', 'Stechend-saugend', 'Leckend-saugend'],
    'Raspelnd mit Zunge',
    'Die Heuschrecke zerkleinert Pflanzen mit Kauwerkzeugen, der Schmetterling saugt Nektar, die Mücke sticht, die Fliege leckt Flüssigkeit auf.',
    'Insekten haben Mundwerkzeuge, die zur Nahrung passen. Alle entstanden aus denselben Grundbauteilen, die sich unterschiedlich abgewandelt haben.',
  ),
  o.cause(
    'nahrung-mund',
    'Welches Mundwerkzeug passt zur Nahrung? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Feste Pflanzenteile wie Blätter', 'Kräftige Kauwerkzeuge zum Zerbeißen'],
      ['Nektar aus tiefen Blüten', 'Langer, eingerollter Saugrüssel'],
      ['Blut unter der Haut', 'Stechborsten zum Durchdringen der Haut'],
      ['Pflanzensaft in Blättern', 'Stechrüssel zum Anbohren der Leitbahnen'],
    ],
    ['Raspelzunge mit Zähnen'],
    'Die Mundwerkzeuge der Insekten sind Anpassungen an die Nahrung. Nur so können sie Nektar, Blut oder feste Pflanzenteile nutzen.',
    'Auch Blattläuse stechen Pflanzen an und saugen Saft. Dabei geben sie überschüssigen Zucker als Honigtau ab.',
  ),
  o.classify(
    'ordnung-sortieren',
    'Zu welcher Ordnung gehört das Insekt? Ordne zu.',
    ['Käfer', 'Schmetterlinge', 'Hautflügler', 'Zweiflügler'],
    [
      ['Maikäfer', 0],
      ['Zitronenfalter', 1],
      ['Ameise', 2],
      ['Stechmücke', 3],
      ['Hornisse', 2],
      ['Marienkäfer', 0],
    ],
    'Maikäfer und Marienkäfer sind Käfer, der Zitronenfalter ein Schmetterling, Ameise und Hornisse Hautflügler, die Mücke ein Zweiflügler.',
    'Viele Insekten kann man an wenigen Merkmalen einer Ordnung zuordnen. Dafür helfen Flügel, Mundwerkzeuge und Körperform.',
  ),
  o.classify(
    'mundwerkzeug-typ',
    'Beißend-kauend oder saugend-stechend? Ordne die Ernährungsweise dem Mundwerkzeug zu.',
    ['Kauend (Beißwerkzeuge)', 'Saugend oder stechend'],
    [
      ['Kartoffelkäfer frisst Blätter', 0],
      ['Stechmücke saugt Blut', 1],
      ['Schmetterling trinkt Nektar', 1],
      ['Heuschrecke zerbeißt Gras', 0],
    ],
    'Wer feste Nahrung zerkleinert, braucht Kauwerkzeuge. Flüssige Nahrung wird gesaugt oder durch Stechen erschlossen.',
    'Kauende Mundwerkzeuge bestehen aus kräftigen Oberkiefern. Saugende und stechende Werkzeuge sind lang und dünn.',
  ),
  o.mc(
    'schwingkoelbchen',
    'Eine Fliege hat nur ein Paar Flügel. Was ersetzt das zweite Flügelpaar?',
    'Kleine Schwingkölbchen zur Steuerung',
    [
      'Zwei zusätzliche lange Fühler',
      'Zwei zusätzliche Beine am Hinterleib',
      'Ein harter Deckflügel wie bei Käfern',
    ],
    'Bei den Zweiflüglern ist das hintere Flügelpaar zu Schwingkölbchen umgebildet. Sie helfen, das Gleichgewicht beim Flug zu halten.',
    'Zweiflügler sind sehr wendige Flieger. Zu ihnen gehören Fliegen und Mücken.',
  ),
  o.multi(
    'hautfluegler-multi',
    'Welche Tiere gehören zu den Hautflüglern?',
    ['Ameise', 'Hummel', 'Hornisse'],
    ['Maikäfer', 'Stechmücke', 'Tagpfauenauge'],
    'Ameise, Hummel und Hornisse haben häutige Flügel und gehören zu den Hautflüglern. Maikäfer, Mücke und Schmetterling gehören anderen Ordnungen an.',
    'Viele Hautflügler leben in Staaten, zum Beispiel Bienen und Wespen. Sie haben eine auffällige schmale Taille zwischen Brust und Hinterleib.',
  ),
  o.multi(
    'kaefer-merkmale',
    'Welche Merkmale sind typisch für Käfer?',
    ['Harte Deckflügel', 'Beißend-kauende Mundwerkzeuge', 'Vollständige Metamorphose'],
    ['Flügel mit Schuppen', 'Stechender Saugrüssel', 'Zwei Fühlerpaare'],
    'Käfer haben Deckflügel, kauende Mundwerkzeuge und eine vollständige Metamorphose. Schuppenflügel besitzen Schmetterlinge.',
    'Die Käfer sind die artenreichste Insektenordnung. Ihre vorderen Flügel schützen die empfindlichen Hinterflügel und den Hinterleib.',
  ),
  o.text(
    'saugruessel',
    'Wie nennt man das lange, eingerollte Mundwerkzeug, mit dem ein Schmetterling Nektar aufnimmt?',
    ['Saugrüssel', 'Rüssel', 'Rollrüssel'],
    'Saugrüssel',
    'Der Schmetterling saugt Nektar mit dem Saugrüssel. In Ruhe ist er spiralig eingerollt.',
    'Der Rüssel kann Nektar auch aus tiefen Blüten erreichen. So sind Schmetterlinge wichtige Bestäuber.',
  ),
  o.cloze(
    'schmetterling-luecke',
    'Ergänze die Lücke.',
    'Die Flügel der Schmetterlinge sind mit winzigen ___ bedeckt. Sie geben ihnen Farbe und Muster.',
    [['Schuppen']],
    'Wie Dachziegel überlappen die Schuppen auf den Flügeln. Daher heißen Schmetterlinge auch Schuppenflügler.',
    'Die Farbe der Flügel entsteht durch Farbstoffe in den winzigen Plättchen oder durch deren Feinstruktur. Die Muster dienen der Tarnung oder der Warnung.',
  ),
  o.classify(
    'ernaehrung-ord',
    'Wie ernährt sich das Insekt? Ordne zu.',
    ['Pflanzenfresser', 'Räuber', 'Nektar- oder Blutsauger'],
    [
      ['Kartoffelkäfer', 0],
      ['Marienkäfer (frisst Blattläuse)', 1],
      ['Honigbiene (sammelt Nektar)', 2],
      ['Gottesanbeterin', 1],
      ['Stechmücke (Weibchen)', 2],
    ],
    'Kartoffelkäfer fressen Pflanzen, Marienkäfer und Gottesanbeterinnen jagen Tiere, Bienen und Mücken saugen Flüssigkeit.',
    'Die Ernährungsweise der Insekten ist vielfältig. Sie reicht von Pflanzenfressern über Räuber bis zu Blutsaugern.',
  ),
  o.mc(
    'bestimmung-frage',
    'Ein Insekt hat zwei durchsichtige Flügel, einen runden Kopf mit großen Augen und saugt Flüssigkeiten auf. Welche Ordnung ist am wahrscheinlichsten?',
    'Zweiflügler',
    ['Käfer', 'Schmetterlinge', 'Hautflügler'],
    'Nur ein Paar häutige Flügel und leckend-saugende Mundwerkzeuge deuten auf Zweiflügler.',
    'Mit einem Bestimmungsschlüssel prüft man erst die Flügel, dann die Mundwerkzeuge. So kommt man Schritt für Schritt zur Ordnung.',
  ),
  o.text(
    'fluegel-zahl',
    'Eine Stubenfliege hat ein Paar Flügel. Wie viele Flügel hat sie insgesamt?',
    ['2', 'zwei'],
    '2',
    'Ein Paar sind zwei Flügel. Das zweite Paar ist zu Schwingkölbchen umgebildet.',
    'Das Merkmal gibt den Zweiflüglern ihren Namen. Zu ihnen zählen Stubenfliege, Schmeißfliege und Stechmücke.',
  ),
)

// ═══ Honigbiene und Tierstaat (leeres Thema, eigene ID) ═══════════════════════

const h = bank('bie', 'Wikipedia: Westliche Honigbiene', 'https://de.wikipedia.org/wiki/Westliche_Honigbiene')

const HONIGBIENE = gen(
  h.classify(
    'kasten-aufgaben',
    'Wer erledigt diese Aufgabe im Bienenstaat? Ordne zu.',
    ['Königin', 'Arbeiterin', 'Drohn'],
    [
      ['Legt im Sommer täglich viele Eier', 0],
      ['Sammelt Nektar und Pollen', 1],
      ['Begattet die junge Königin auf dem Hochzeitsflug', 2],
      ['Putzt die Zellen und füttert Larven', 1],
      ['Entsteht aus einem unbefruchteten Ei', 2],
    ],
    'Die Königin legt Eier, die Arbeiterinnen versorgen das Volk, und die Drohnen begatten junge Königinnen.',
    'Im Bienenstaat gibt es drei Gruppen mit festen Aufgaben. Nur die Königin legt Eier, die weiblichen Arbeiterinnen erledigen fast alle anderen Arbeiten.',
  ),
  h.match(
    'kaste-merkmal',
    'Ordne jedem Mitglied des Bienenstaates die richtige Beschreibung zu. Eine Beschreibung passt zu keinem Mitglied.',
    ['Königin', 'Arbeiterin', 'Drohn'],
    [
      'Größtes Tier, einzige Eierlegerin im Volk',
      'Weiblich, viele Tausend im Volk, übernimmt alle Arbeiten',
      'Männlich, ohne Wachsdrüsen und ohne Stachel',
    ],
    'Weiblich, legt nie Eier und lebt allein',
    'Die Königin ist größer als die anderen Bienen. Drohnen sind männlich und haben keinen Stachel, Arbeiterinnen sind weiblich und leisten die Arbeit im Volk.',
    'Ein Bienenvolk ist ein Tierstaat. Alle Tiere arbeiten zusammen, und keine Biene könnte allein auf Dauer überleben.',
  ),
  h.sort(
    'arbeiterin-laufbahn',
    'Ordne die Aufgaben einer Arbeiterin im Lauf ihres Lebens (meist in dieser Reihenfolge, früheste zuerst).',
    [
      'Zellen reinigen',
      'Larven füttern (Ammenbiene)',
      'Wachs ausscheiden und Waben bauen',
      'Wache am Flugloch halten',
      'Nektar und Pollen sammeln (Sammelbiene)',
    ],
    'Junge Arbeiterinnen bleiben im Stock, ältere fliegen aus. Die Aufgaben wechseln mit dem Alter der Biene.',
    'Diese Arbeitsteilung nach dem Alter ermöglicht es dem Volk, flexibel auf Bedarf zu reagieren. Mit zunehmendem Alter verlässt die Biene den Stock immer häufiger.',
  ),
  h.sort(
    'entwicklung-biene',
    'Ordne die Entwicklung einer Honigbiene in der richtigen Reihenfolge.',
    ['Ei in der Wabenzelle', 'Larve wird gefüttert', 'Zelle wird verdeckelt, die Puppe entwickelt sich', 'Fertige Biene schlüpft'],
    'Die Biene entwickelt sich in vier Stadien. In der verdeckelten Zelle wird aus der Larve über die Puppe das fertige Insekt.',
    'Die Honigbiene hat eine vollständige Metamorphose. Bis zum Schlüpfen dauert es je nach Kaste etwa zwei bis drei Wochen.',
  ),
  h.cause(
    'tanz-richtung',
    'Was bedeutet der Schwänzeltanz der Biene? Ordne den Tanz der Information zu. Eine Information bleibt übrig.',
    [
      ['Schwänzellauf zeigt senkrecht nach oben', 'Die Futterquelle liegt in Richtung Sonne'],
      ['Schwänzellauf zeigt senkrecht nach unten', 'Die Futterquelle liegt entgegengesetzt zur Sonne'],
      ['Kurze Schwänzelläufe, schnelle Wiederholung', 'Die Futterquelle ist nah am Stock'],
    ],
    ['Es gibt im Umkreis nur Wasser'],
    'Der Winkel zur Senkrechten entspricht dem Winkel zwischen Sonne und Futterquelle. Die Dauer des Schwänzellaufs verrät die Entfernung.',
    'Karl von Frisch hat den Bienentanz untersucht. Die Tänzerin gibt Richtung und Entfernung der Futterquelle an, damit andere Sammlerinnen sie finden.',
  ),
  h.mc(
    'rundtanz',
    'Eine Sammelbiene führt einen Rundtanz auf der Wabe vor. Was teilt sie den anderen Bienen damit mit?',
    'Eine Futterquelle liegt nahe beim Stock',
    [
      'Der Stock wird bald von allen verlassen',
      'Es nähert sich ein Feind dem Stock',
      'Die Königin ist aus dem Stock verschwunden',
    ],
    'Beim Rundtanz fehlt die Richtungsangabe, deshalb gilt er für nahe Futterquellen. Weiter entfernte Quellen meldet die Biene mit dem Schwänzeltanz.',
    'Beim Tanz nehmen andere Bienen auch den Duft der Blüten wahr. Dadurch wissen sie, nach welcher Pflanze sie suchen sollen.',
  ),
  h.multi(
    'tierstaat-merkmale',
    'Welche Merkmale kennzeichnen einen Tierstaat wie den der Honigbiene?',
    ['Arbeitsteilung', 'Verständigung durch Tänze und Duftstoffe', 'Gemeinsame Brutpflege'],
    ['Jedes Tier versorgt nur sich selbst', 'Alle Tiere legen Eier', 'Es gibt keine Verständigung'],
    'In einem Tierstaat arbeiten viele Tiere zusammen. Aufgaben sind verteilt, und es gibt Verständigung und gemeinsame Aufzucht der Nachkommen.',
    'Auch Ameisen und Wespen bilden Staaten. Ein Staat ist ein sehr enger sozialer Verband, in dem die Tiere auf einander angewiesen sind.',
  ),
  h.sort(
    'honig-entsteht',
    'Ordne, wie aus Nektar Honig entsteht (Beginn zuerst).',
    [
      'Sammelbiene saugt Nektar aus der Blüte',
      'Sie trägt ihn in der Honigblase zum Stock',
      'Stockbienen geben Enzyme zu und verdunsten Wasser',
      'Der Honig wird in Wabenzellen gelagert und mit Wachs verdeckelt',
    ],
    'Enzyme verändern den Nektar, die Stockbienen entziehen ihm Wasser. Der fertige Honig wird für schlechte Zeiten gelagert.',
    'Honig dient den Bienen als Winterfutter. Ein Teil davon ernten Imker, wenn genug im Stock bleibt.',
  ),
  h.curve(
    'volk-jahr',
    'Die Zahl der Bienen im Volk ändert sich im Jahreslauf. Im Winter überleben nur wenige Tiere im Stock, im Sommer sind es sehr viele. Auf der Zeitachse steht 1 für Januar und 12 für Dezember.',
    {
      question:
        'In dieser Aufgabe hat ein Bienenvolk im Januar etwa 10 000 Bienen und im Hochsommer etwa 50 000. Zeichne, wie sich die Zahl der Bienen im Lauf des Jahres entwickeln könnte.',
      xAxis: { min: 1, max: 12, step: 1, label: 'Monat (1 = Januar)' },
      yAxis: { min: 0, max: 60000, step: 10000, label: 'Zahl der Bienen' },
      sample: cdSamplesFromFunction((t) => 10000 + 40000 * Math.exp(-((t - 7) * (t - 7)) / 6), 1, 12, 12),
      features: [
        { type: 'maximum', x: 7, tol: 2 },
        { type: 'monotonic', dir: 'increasing', from: 1, to: 5, minChange: 15000 },
        { type: 'monotonic', dir: 'decreasing', from: 9, to: 12, minChange: 15000 },
      ],
      solution: 'Wenig Bienen im Winter, stärkster Anstieg im Frühjahr, Maximum im Sommer, danach wieder Abnahme.',
      explanation: 'Im Frühjahr legt die Königin viele Eier, und das Volk wächst. Im Herbst nimmt die Zahl ab, im Winter bleibt nur ein kleines Volk.',
    },
  ),
  h.stopRead(
    'stoppuhr-tanz',
    'Beim Schwänzeltanz wird die Entfernung zur Futterquelle in der Dauer der Tanzläufe ausgedrückt. Mit einer Stoppuhr kann man sie messen.',
    {
      question:
        'Eine Sammelbiene tanzt auf der Wabe, und eine Beobachterin stoppt die Zeit für zehn Tanzläufe. Lies die Stoppuhr ab.',
      value: 17.4,
      solution: 'Zehn Tanzläufe dauerten 17,4 s.',
      explanation: 'Die Zeiger zeigen 17,4 s. Aus der Dauer vieler Tanzläufe lässt sich ein Mittelwert bilden.',
    },
  ),
  h.text(
    'arbeiterinnen-rechnung',
    'In dieser Aufgabe leben im Sommer 50 000 Bienen im Volk: 1 Königin und 500 Drohnen. Wie viele Arbeiterinnen sind es?',
    ['49499'],
    '49 499 Arbeiterinnen',
    '50 000 − 1 − 500 = 49 499. Fast alle Tiere im Volk sind Arbeiterinnen.',
    'Die Zahl der Drohnen im Volk schwankt im Jahr. Die Arbeiterinnen bilden immer den größten Teil des Staates.',
  ),
  h.cloze(
    'koenigin-luecke',
    'Ergänze die Lücke.',
    'In einem Bienenvolk legt nur die ___ Eier. Die Arbeiterinnen versorgen das Volk.',
    [['Königin']],
    'Die Bienenkönigin ist die einzige Eierlegerin im Volk.',
    'Dieses Tier lebt mehrere Jahre, Arbeiterinnen im Sommer nur wenige Wochen. Im Sommer legt es täglich etwa 1 500 bis 2 000 Eier und wird von den Arbeiterinnen gefüttert und gepflegt.',
  ),
  h.match(
    'bienenprodukte',
    'Welches Produkt entsteht wie? Ein Eintrag passt zu keinem Produkt.',
    ['Honig', 'Wachs', 'Pollen', 'Propolis'],
    [
      'Aus Nektar im Stock umgewandelt',
      'Aus Drüsen am Hinterleib der Arbeiterinnen',
      'Eiweißreiche Nahrung der Larven',
      'Harzkitt zum Abdichten des Stockes',
    ],
    'Aus Blättern der Linde gepresst',
    'Honig ist umgewandelter Nektar, Wachs wird ausgeschieden, Pollen liefert Eiweiß, und Propolis dichtet Spalten.',
    'Die Bienen nutzen alle diese Stoffe im Stock. Auch für Menschen sind einige davon wertvoll.',
  ),
  h.mc(
    'wintertraube',
    'Im Winter bilden Honigbienen im Stock eine dichte Traube. Welchen Vorteil hat das?',
    'Die Tiere halten sich gegenseitig warm',
    [
      'Sie können so besser fliegen',
      'Sie fressen sich gegenseitig',
      'Sie sammeln im Winter Nektar',
    ],
    'In der Traube wärmen sich die Bienen mit Muskelzittern. Die Königin sitzt in der Mitte, und die Außenbienen wechseln mit den inneren.',
    'Honig liefert die Energie für diese Wärme. Fehlt Vorrat, kann das Volk im Winter nicht überleben.',
  ),
  h.classify(
    'staat-oder-einzel',
    'Staatenbildend oder einzeln lebend? Ordne das Insekt zu.',
    ['Bildet einen Staat', 'Lebt einzeln'],
    [
      ['Honigbiene', 0],
      ['Rote Waldameise', 0],
      ['Mauerbiene', 1],
      ['Marienkäfer', 1],
      ['Hornisse', 0],
    ],
    'Honigbiene, Waldameise und Hornisse leben in Staaten. Mauerbiene und Marienkäfer sind Einzelgänger.',
    'Staatenbildende Insekten sind nur eine Minderheit. Die meisten Wildbienen leben einzeln und bauen ihr eigenes kleines Nest.',
  ),
)

// ═══ Parasitische Wirbellose (leeres Thema, eigene ID) ═════════════════════════

const p = bank('par', 'Wikipedia: Parasitismus', 'https://de.wikipedia.org/wiki/Parasitismus_(Biologie)')

const PARASITEN = gen(
  p.classify(
    'ekto-endo',
    'Lebt der Parasit auf oder im Körper seines Wirtes? Ordne zu.',
    ['Auf der Körperoberfläche', 'Im Körperinneren'],
    [
      ['Kopflaus', 0],
      ['Zecke', 0],
      ['Rinderbandwurm', 1],
      ['Spulwurm', 1],
      ['Menschenfloh', 0],
    ],
    'Laus, Zecke und Floh sitzen auf der Haut. Bandwurm und Spulwurm leben im Darm.',
    'Parasiten außen am Körper nennt man Außenparasiten. Innenparasiten leben im Darm, im Blut oder in Organen ihres Wirtes.',
  ),
  p.match(
    'parasit-folge',
    'Welche Folge kann ein Befall haben? Ordne zu. Eine Folge passt zu keinem Parasiten.',
    ['Zecke', 'Kopflaus', 'Bandwurm', 'Spulwurm'],
    [
      'Kann Krankheitserreger wie Borreliose übertragen',
      'Juckreiz und Eier (Nissen) im Haar',
      'Entzieht dem Darm Nährstoffe',
      'Kann Bauchschmerzen und Darmbeschwerden verursachen',
    ],
    'Färbt die Haut dauerhaft blau',
    'Zecken können Krankheitserreger übertragen, Läuse verursachen Juckreiz, Bandwürmer und Spulwürmer belasten den Darm.',
    'Parasiten nutzen ihren Wirt aus und schaden ihm dabei. Der Schaden reicht von lästig bis zu ernsten Krankheiten.',
  ),
  p.sort(
    'bandwurm-weg',
    'Ordne den Entwicklungsweg des Rinderbandwurms (Beginn zuerst).',
    [
      'Eier gelangen mit dem Kot des Menschen in die Umwelt',
      'Ein Rind frisst Eier mit dem Gras',
      'Im Rind entstehen Finnen in der Muskulatur',
      'Ein Mensch isst rohes oder nicht durchgegartes Rindfleisch',
      'Im Darm des Menschen wächst aus der Finne der Bandwurm',
    ],
    'Der Bandwurm braucht zwei Wirte. Im Zwischenwirt Rind entstehen Finnen, im Endwirt Mensch der erwachsene Wurm.',
    'Finnen sind Larven, die sich in der Muskulatur des Zwischenwirtes einkapseln. Gut durchgegartes Fleisch tötet sie ab.',
  ),
  p.sort(
    'zecke-ablauf',
    'Ordne den Ablauf eines Zeckenstichs (Beginn zuerst).',
    [
      'Die Zecke sitzt auf einem Grashalm oder Strauch',
      'Sie lässt sich von einem vorbeigehenden Wirt abstreifen',
      'Sie sucht eine geeignete Hautstelle und sticht',
      'Sie saugt mehrere Tage Blut und lässt sich dann fallen',
    ],
    'Zecken warten auf Gräsern auf einen Wirt. Das Blutsaugen dauert mehrere Tage, bis sich das Tier vollgesogen hat.',
    'Zecken springen nicht und fallen auch nicht von Bäumen. Sie lassen sich abstreifen und suchen dann eine dünne Hautstelle.',
  ),
  p.cause(
    'prophylaxe-par',
    'Welche Maßnahme schützt vor welchem Parasiten? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Nach dem Spaziergang den Körper nach Zecken absuchen', 'Zecken werden früh entdeckt und entfernt'],
      ['Rindfleisch vollständig durchgaren', 'Finnen werden abgetötet'],
      ['Kämme und Mützen nicht verleihen', 'Kopfläuse werden nicht weitergegeben'],
    ],
    ['Parasiten werden zu Nützlingen'],
    'Absuchen, Durchgaren und Hygiene unterbrechen jeweils den Weg des Parasiten. So wird eine Infektion verhindert.',
    'Prophylaxe heißt Vorbeugung. Sie ist bei Parasiten meist einfacher als eine spätere Behandlung.',
  ),
  p.mc(
    'zecke-entfernen',
    'Wie entfernt man eine Zecke aus der Haut am besten?',
    'Mit Pinzette oder Zeckenkarte hautnah gerade herausziehen',
    [
      'Mit Öl oder Klebstoff betropfen und lange abwarten',
      'Mit den Fingern am Körper fest zerquetschen',
      'Mit einem Streichholz von oben abbrennen',
    ],
    'Man soll die Zecke nicht quetschen oder reizen, weil sie sonst Erreger in die Wunde abgeben kann. Die Stelle wird danach desinfiziert und beobachtet.',
    'Je früher die Zecke entfernt wird, desto geringer ist das Risiko einer Ansteckung. Bei Rötung oder Fieber sollte man zum Arzt gehen.',
  ),
  p.multi(
    'bandwurm-multi',
    'Welche Aussagen über den Bandwurm sind richtig?',
    ['Er lebt im Darm seines Wirtes', 'Er besitzt Haftorgane am Kopf', 'Er nimmt Nährstoffe über seine Körperoberfläche auf'],
    ['Er hat ein eigenes Verdauungsrohr mit Mund und After', 'Er lebt frei im Boden', 'Er besitzt Flügel'],
    'Der Bandwurm hält sich mit Haken oder Saugnäpfen im Darm fest und nimmt gelöste Nährstoffe über seine Haut auf. Verdauungsorgane fehlen.',
    'Bandwürmer gehören zu den Plattwürmern und bestehen aus vielen Gliedern. Die hinteren Glieder enthalten Eier.',
  ),
  p.classify(
    'zecke-laus',
    'Zecke oder Kopflaus? Ordne jede Aussage zu.',
    ['Zecke', 'Kopflaus'],
    [
      ['Hat acht Beine', 0],
      ['Hat sechs Beine und keine Flügel', 1],
      ['Wartet auf Gräsern auf einen Wirt', 0],
      ['Klammert sich an Haare und lebt auf dem Kopf', 1],
    ],
    'Die Zecke ist ein Spinnentier mit acht Beinen. Die Kopflaus ist ein flügelloses Insekt mit sechs Beinen.',
    'Beide Tiere saugen Blut, gehören aber zu verschiedenen Gruppen der Gliederfüßer. Läuse bleiben dauernd auf dem Wirt, Zecken verlassen ihn nach dem Saugen.',
  ),
  p.cloze(
    'parasit-luecke',
    'Ergänze die Lücke.',
    'Ein Lebewesen, das auf Kosten eines anderen Lebewesens lebt und es dabei schädigt, nennt man ___.',
    [['Parasit', 'Schmarotzer']],
    'Der Parasit nutzt einen Wirt als Nahrungsquelle und Lebensraum. Der Wirt hat Nachteile davon.',
    'Solche Lebewesen töten ihren Wirt in der Regel nicht sofort. Sie sind darauf angewiesen, dass er lange genug lebt.',
  ),
  p.text(
    'wirt',
    'Wie nennt man das Lebewesen, in oder auf dem ein Parasit lebt?',
    ['Wirt'],
    'Wirt',
    'Das Lebewesen, das den Parasiten beherbergt und ernährt, heißt Wirt.',
    'Manche Parasiten wechseln im Lauf ihrer Entwicklung den Wirt. Dann unterscheidet man Zwischenwirt und Endwirt.',
  ),
  p.mc(
    'laeuse-mythos',
    'Eine Mitschülerin hat Kopfläuse. Welche Aussage ist richtig?',
    'Kopfläuse werden durch engen Haarkontakt übertragen',
    [
      'Kopfläuse zeigen immer mangelnde Hygiene',
      'Kopfläuse können weit springen und fliegen',
      'Kopfläuse leben nur im Sommer und im Freien',
    ],
    'Läuse können weder springen noch fliegen. Sie krabbeln von Haar zu Haar, und das hat mit Sauberkeit nichts zu tun.',
    'Bei Befall wird der ganze Kontaktkreis informiert und behandelt. So wird die Ausbreitung in Schulen und Familien gestoppt.',
  ),
  p.cause(
    'bandwurm-anpassung',
    'Wie ist der Bandwurm an das Leben im Darm angepasst? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Haken und Saugnäpfe am Kopf', 'Festhalten im Darm trotz der Bewegung'],
      ['Dünne, flache Gestalt mit großer Oberfläche', 'Aufnahme gelöster Nährstoffe über die Haut'],
      ['Viele Glieder mit Eiern', 'Große Zahl an Nachkommen'],
    ],
    ['Kiemen zum Atmen unter Wasser'],
    'Haftorgane, große Oberfläche und viele Eier sind typische Anpassungen von Parasiten. Sie erhöhen die Chance auf einen neuen Wirt.',
    'Der Bandwurm braucht keinen eigenen Darm, weil er im Darm des Wirtes bereits verdaute Nahrung vorfindet. Das spart ihm Organe und Energie.',
  ),
  p.classify(
    'zecken-schutz',
    'Ist die Maßnahme ein sinnvoller Schutz vor Zeckenstichen? Ordne zu.',
    ['Sinnvoll', 'Nicht sinnvoll'],
    [
      ['Lange Hosen und geschlossene Schuhe im hohen Gras tragen', 0],
      ['Nach dem Aufenthalt im Freien die Haut absuchen', 0],
      ['Auf Waldwege ganz verzichten und nie ins Gras gehen', 1],
      ['Zecken mit Öl betropfen', 1],
    ],
    'Schutzkleidung und Absuchen verringern das Risiko. Totales Meiden der Natur und Öl auf Zecken sind weder nötig noch hilfreich.',
    'Zecken sind vor allem im Gras und Gebüsch zu finden. Mit einfachen Maßnahmen kann man die Gefahr deutlich senken.',
  ),
  p.text(
    'finnen',
    'Wie nennt man die Larven des Rinderbandwurms, die sich in der Muskulatur des Rindes einkapseln?',
    ['Finnen', 'Finne'],
    'Finnen',
    'Die Larven kapseln sich im Rindfleisch ein und gelangen mit rohem Fleisch in den Menschen.',
    'In einer Finne ist der Kopf des späteren Bandwurms bereits angelegt. Im Darm des Menschen stülpt er sich aus und heftet sich an.',
  ),
  p.classify(
    'wirte-bandwurm',
    'Zwischenwirt oder Endwirt beim Bandwurm? Ordne zu.',
    ['Zwischenwirt', 'Endwirt'],
    [
      ['Rind beim Rinderbandwurm', 0],
      ['Mensch beim Rinderbandwurm', 1],
      ['Schwein beim Schweinebandwurm', 0],
      ['Mensch beim Schweinebandwurm', 1],
    ],
    'Im Zwischenwirt leben die Larven, im Endwirt der erwachsene Wurm. Der Mensch ist bei diesen Bandwürmern der Endwirt.',
    'Viele Parasiten brauchen zwei Wirte für ihre Entwicklung. Wer die Wirte kennt, kann den Kreislauf gezielt unterbrechen.',
  ),
)

// ═══ Insekten – Tracheenatmung und Landleben (leeres Thema, eigene ID) ═════════

const a = bank('atm', 'Wikipedia: Tracheen', 'https://de.wikipedia.org/wiki/Trachee_(Gliederf%C3%BC%C3%9Fer)')

const ATMUNG = gen(
  a.sort(
    'luftweg',
    'Ordne den Weg der Atemluft im Körper eines Insekts (Beginn zuerst).',
    ['Stigma an der Körperseite', 'Haupttrachee', 'Verzweigte Tracheen', 'Tracheolen an den Zellen'],
    'Luft strömt durch das Stigma in die Haupttrachee und verteilt sich über immer feinere Röhrchen bis zu den Zellen.',
    'Die Tracheen sind verzweigte Röhren, die mit Luft gefüllt sind. Sie versorgen die Körperzellen direkt mit Sauerstoff.',
  ),
  a.text(
    'organ',
    'Insekten besitzen weder Lungen noch Kiemen. Wie heißt ihr verzweigtes, luftgefülltes Atmungsorgan?',
    ['Tracheen', 'Trachee', 'Tracheensystem'],
    'Tracheen',
    'Insekten atmen mit einem verzweigten Röhrensystem, den Tracheen. Sie öffnen sich durch Atemlöcher nach außen.',
    'Lungen und Kiemen kommen bei Insekten nicht vor. Dieses Röhrensystem ist eine eigene Lösung für das Leben an Land.',
  ),
  a.match(
    'atmung-vergleich',
    'Welches Atmungsorgan gehört zu welchem Tier? Ein Atmungsorgan passt zu keinem Tier.',
    ['Honigbiene', 'Forelle', 'Eidechse', 'Regenwurm'],
    ['Tracheen', 'Kiemen', 'Lungen', 'Feuchte Haut'],
    'Fächerförmige Federn',
    'Die Biene atmet mit Tracheen, die Forelle mit Kiemen, die Eidechse mit Lungen und der Regenwurm über die Haut.',
    'Die Atmungsorgane unterscheiden sich je nach Körperbau und Lebensraum. Alle haben das Ziel, Sauerstoff aufzunehmen und Kohlenstoffdioxid abzugeben.',
  ),
  a.classify(
    'organ-sortieren',
    'Welches Atmungsorgan hat das Tier? Ordne zu.',
    ['Tracheen', 'Kiemen', 'Lungen', 'Haut'],
    [
      ['Libelle', 0],
      ['Flusskrebs', 1],
      ['Maus', 2],
      ['Regenwurm', 3],
      ['Stubenfliege', 0],
      ['Karpfen', 1],
    ],
    'Libelle und Fliege atmen mit Tracheen, Krebs und Karpfen mit Kiemen, die Maus mit Lungen und der Regenwurm über die Haut.',
    'Die Atmungsorgane sind an den Lebensraum angepasst. Tiere an Land haben Lungen oder Tracheen, Tiere im Wasser meist Kiemen.',
  ),
  a.cause(
    'landleben-schutz',
    'Wie hilft der Körperbau den Insekten an Land? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Wachsschicht auf dem Chitinpanzer', 'Wenig Wasserverlust durch Verdunstung'],
      ['Stigmen lassen sich verschließen', 'Weniger Verdunstung bei Trockenheit'],
      ['Tracheen reichen bis zu den Zellen', 'Sauerstoff gelangt ohne Umweg zu den Körperzellen'],
    ],
    ['Atmung über feuchte Kiemen im Wasser'],
    'Panzer, verschließbare Atemlöcher und Tracheen sind Angepasstheiten an trockene Luft. Sie begrenzen den Wasserverlust.',
    'Insekten gehören zu den Trockenlufttieren. Anders als der Regenwurm trocknen sie auch in trockener Umgebung nicht so schnell aus.',
  ),
  a.mc(
    'blut-sauerstoff',
    'Welche Rolle spielt das Blut der Insekten beim Sauerstofftransport?',
    'Es transportiert kaum Sauerstoff, Tracheen leiten ihn direkt',
    [
      'Es transportiert wie beim Menschen den gesamten Sauerstoff',
      'Es enthält feine Kiemenblättchen zum Atmen',
      'Es nimmt den Sauerstoff über die Haut auf',
    ],
    'Weil die Tracheen bis in die Gewebe reichen, braucht das Blut der Insekten fast keine Atemgase zu befördern.',
    'Das Insektenblut verteilt vor allem Nährstoffe und Abwehrstoffe. Beim Menschen ist es dagegen der wichtigste Sauerstoffträger.',
  ),
  a.multi(
    'trockenlufttier',
    'Welche Merkmale schützen Insekten vor dem Austrocknen?',
    ['Wachsschicht auf dem Panzer', 'Verschließbare Atemöffnungen', 'Dicker Chitinpanzer'],
    ['Feuchte, schleimige Haut', 'Große, dünne Kiemen außen', 'Zwei große Lungen'],
    'Panzer, Wachsschicht und verschließbare Stigmen halten Wasser im Körper. Feuchte Haut und freie Kiemen wären an Land ein Nachteil.',
    'Durch diese Merkmale können Insekten auch in Wüsten, Wäldern und Wiesen leben. Sie haben praktisch alle Lebensräume an Land erobert.',
  ),
  a.cloze(
    'tracheen-luecke',
    'Ergänze die Lücken.',
    'Insekten atmen mit ___. Die Luft gelangt durch seitliche Atemöffnungen, die ___, in den Körper.',
    [['Tracheen'], ['Stigmen']],
    'Das Röhrensystem der Tracheen öffnet sich nach außen durch die Stigmen. Sie sind seitlich an Brust und Hinterleib angeordnet.',
    'Die Atemöffnungen können mit kleinen Klappen verschlossen werden. Das hilft, Wasser zu sparen.',
  ),
  a.match(
    'wasserinsekt-atem',
    'Wie atmet das Wasserinsekt? Ordne zu. Eine Anpassung passt zu keinem Tier.',
    ['Libellenlarve', 'Gelbrandkäfer', 'Stechmückenlarve'],
    [
      'Tracheenkiemen am Hinterleib nehmen Sauerstoff aus dem Wasser',
      'Atmet Luftvorrat unter den Flügeln, taucht dafür immer wieder auf',
      'Hängt mit Atemrohr an der Wasseroberfläche',
    ],
    'Atmet mit Lungen wie eine Robbe',
    'Libellenlarven atmen mit Tracheenkiemen, Gelbrandkäfer mit einem Luftvorrat, Stechmückenlarven mit einem Atemrohr.',
    'Wasserinsekten haben das Tracheensystem auf besondere Weise abgewandelt. Manche holen die Luft von der Oberfläche, andere nehmen im Wasser gelösten Sauerstoff auf.',
  ),
  a.multi(
    'tracheen-multi',
    'Welche Tiere atmen mit Tracheen?',
    ['Honigbiene', 'Marienkäfer', 'Stubenfliege'],
    ['Regenwurm', 'Forelle', 'Teichmuschel'],
    'Biene, Marienkäfer und Fliege sind Insekten und atmen mit Tracheen. Regenwurm, Forelle und Muschel atmen anders.',
    'Tracheen findet man bei Insekten, Tausendfüßern und manchen Spinnentieren. Sie sind ein Kennzeichen vieler Landtiere unter den Gliederfüßern.',
  ),
  a.curve(
    'sauerstoff-flug',
    'Bei starker Muskelarbeit brauchen die Zellen mehr Sauerstoff. Das gilt auch für Insekten im Flug. Die Zeit läuft von links nach rechts, die Zahl gibt den Sauerstoffverbrauch an.',
    {
      question:
        'Eine Biene sitzt 3 Minuten ruhig, fliegt dann 4 Minuten und ruht danach wieder. Zeichne, wie sich der Sauerstoffverbrauch ihres Körpers verändert. In dieser Aufgabe ist der Verbrauch in Ruhe etwa 10 Einheiten und im Flug etwa 80 Einheiten.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Zeit t in min' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Sauerstoffverbrauch (E)' },
      sample: [
        [0, 10],
        [3, 10],
        [3.3, 80],
        [7, 80],
        [7.3, 10],
        [10, 10],
      ],
      features: [
        { type: 'startsAt', y: 10, tol: 15 },
        { type: 'maximum', x: 5, tol: 2.5 },
        { type: 'endsAt', y: 10, tol: 15 },
      ],
      solution: 'Niedrig in Ruhe, hoch während des Fluges (Minute 3 bis 7), danach wieder niedrig.',
      explanation: 'Der Flug erfordert viel Energie. Dafür braucht der Körper mehr Sauerstoff, den die Tracheen schnell heranführen.',
    },
  ),
  a.classify(
    'kiemen-trachee',
    'Welche Aussage passt zu Tracheen und welche zu Kiemen? Ordne zu.',
    ['Tracheen', 'Kiemen'],
    [
      ['Luftgefülltes Röhrensystem im Körperinneren', 0],
      ['Dünnhäutige Anhänge, vom Wasser umspült', 1],
      ['Atemöffnungen lassen sich verschließen', 0],
      ['Nimmt im Wasser gelösten Sauerstoff auf', 1],
    ],
    'Tracheen sind Röhren im Körper, Kiemen sind durchblutete Anhänge im Wasser.',
    'Beide Organe tauschen Gase aus, aber auf verschiedene Weise. Kiemen funktionieren nur im Wasser, Tracheen nur mit Luft.',
  ),
  a.mc(
    'regenwurm-vergleich',
    'Warum kann ein Insekt auch bei trockener Luft leben, ein Regenwurm aber nicht?',
    'Das Insekt hat Tracheen, der Regenwurm atmet über feuchte Haut',
    [
      'Das Insekt trinkt ständig Wasser, der Regenwurm nicht',
      'Der Regenwurm hat zu viele Beine, die austrocknen',
      'Das Insekt hat Kiemen, der Regenwurm atmet mit Lungen',
    ],
    'Die Haut des Regenwurms muss feucht bleiben, damit Gase hindurchtreten können. Ein Insekt ist dagegen durch Panzer und innen liegende Tracheen geschützt.',
    'Der Regenwurm ist ein Feuchtlufttier, das Insekt ein Trockenlufttier. Der Unterschied erklärt, warum Regenwürmer im Boden und Insekten auch auf trockenen Flächen leben.',
  ),
  a.text(
    'stigmen-ort',
    'Die Atemöffnungen liegen bei Insekten seitlich an Brust und Hinterleib. Wie heißen sie?',
    ['Stigmen', 'Stigma', 'Atemlöcher'],
    'Stigmen',
    'Die Stigmen liegen paarweise an den Körperseiten. Von dort führen kurze Röhren zu den Tracheen.',
    'Die Verteilung der Atemöffnungen über den Körper versorgt alle Bereiche gut mit Luft. Ein Insekt hat daher keine zentrale Nase wie ein Wirbeltier.',
  ),
)


// ═══ Export ══════════════════════════════════════════════════════════════════

export const BIOLOGIE_K6_NEU_ERG_B_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k6-lb2-wirbellose__neu': UEBERBLICK,
  'bi-k6-lb2-insekten__neu': INSEKTEN,
  'bi-k6-lb2-spinnen__neu': SPINNEN,
  'bi-k6-lb2-krebstiere__neu': KREBSTIERE,
  'bi-k6-lb2-ringelwuermer__neu': RINGELWUERMER,
  'bi-k6-lb2-rundwuermer__neu': RUNDWUERMER,
  'bi-k6-lb2-nesseltiere__neu': HOHLTIERE,
  'bi-k6-lb2-ordnungen': ORDNUNGEN,
  'bi-k6-lb2-honigbiene': HONIGBIENE,
  'bi-k6-lb2-parasiten': PARASITEN,
  'bi-k6-lb2-insekten-atmung': ATMUNG,
}
