/**
 * Biologie K6 (Gymnasium Sachsen) — Ergänzung A: neue, handgeschriebene Aufgaben für
 * Lernbereich 1 (Samenpflanzen) und Lernbereich 3 (Systematisierung).
 *
 * Schlüssel `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (bestehende, gesperrte Themen).
 * Schlüssel `<leereThemaId>` = bisher leeres Thema, hier komplett neu aufgebaut (bleibt neu / released:false).
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Bilder: Commons-Tafeln aus `anatomyAssetsK6.ts` (Laubblatt-Querschnitt, Blüte).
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
import { causeEffectTask, imageLabelSlotsTask, mixedVariants } from './taskHelpers'
import type { AnatomyAsset } from './anatomyAssets'
import { FLOWER_DIAGRAM_ASSET, LEAF_CROSS_SECTION_ASSET } from './anatomyAssetsK6'
import { cdSamplesFromFunction, curveDrawTask, textTask, type CurveDrawTaskInput } from './taskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

/** Werkzeugkasten je Thema: `code` = kurzer Themenname für die Identitäten. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k6:ergA:${code}:${k}`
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
    /** Kurze Eingabe (Zahl/Wort): `accepted` = akzeptierte Antworten. */
    text:
      (k: string, q: string, accepted: string[], solution: string, e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution, explanation: e, fachwissen: fw(w), ...ids(k) }),
    /** Bildbeschriftung: Felder aus `asset.slots` (ids), Ablenker als Zusatzbausteine. */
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

// ═══ LB1 · Samenpflanzen – Überblick ═════════════════════════════════════════

const sp = bank('samen', 'Wikipedia: Samenpflanzen', 'https://de.wikipedia.org/wiki/Samenpflanzen')

const SAMENPFLANZEN = gen(
  sp.classify(
    'lebensform',
    'Kraut, Strauch oder Baum? Ordne jede Pflanze ihrer Lebensform zu.',
    ['Kraut', 'Strauch', 'Baum'],
    [
      ['Löwenzahn', 0],
      ['Schwarzer Holunder', 1],
      ['Rotbuche', 2],
      ['Brennnessel', 0],
      ['Haselstrauch', 1],
      ['Stieleiche', 2],
    ],
    'Kräuter haben weiche, nicht verholzte Sprossachsen. Sträucher verzweigen sich schon am Boden in mehrere Holztriebe, Bäume besitzen einen Hauptstamm mit Krone.',
    'Die Lebensform beschreibt den Wuchs einer Pflanze und sagt nichts über ihre Verwandtschaft. Verholzte Sprossachsen sind für Sträucher und Bäume typisch.',
  ),
  sp.classify(
    'nackt-bedeckt',
    'Nacktsamer oder Bedecktsamer? Ordne die Pflanzen zu.',
    ['Nacktsamer', 'Bedecktsamer'],
    [
      ['Waldkiefer', 0],
      ['Apfelbaum', 1],
      ['Tulpe', 1],
      ['Fichte', 0],
      ['Winterraps', 1],
      ['Lärche', 0],
    ],
    'Nadelbäume wie Fichte, Kiefer und Lärche tragen ihre Samenanlagen offen auf Zapfenschuppen. Bei Apfelbaum, Tulpe und Raps sind sie im Fruchtknoten eingeschlossen.',
    'Bei Samenpflanzen unterscheidet man, ob die Samenanlagen frei liegen oder im Fruchtknoten eingeschlossen sind. Dieses Merkmal ist für die Einteilung wichtiger als der Wuchs.',
  ),
  sp.mc(
    'merkmal-samen',
    'Welches Merkmal haben alle Samenpflanzen gemeinsam?',
    'Sie vermehren sich durch Samen, in denen ein Keimling steckt',
    [
      'Sie bilden alle farbige Blüten mit Kronblättern',
      'Sie haben alle verholzte Sprossachsen',
      'Sie vermehren sich ausschließlich durch Sporen',
    ],
    'Samenpflanzen entwickeln nach der Befruchtung Samen mit Keimling und Nährstoffvorrat. Nicht jede Samenpflanze blüht auffällig oder bildet Holz, und Sporen sind das Kennzeichen der Moose und Farne.',
    'Ein Same enthält den Keimling, Nährgewebe und eine schützende Samenschale. Damit kann die Pflanze ungünstige Zeiten wie Kälte oder Trockenheit überdauern.',
  ),
  sp.match(
    'samenbau-bohne',
    'Bau einer Gartenbohne: Ordne jeden Samenteil seiner Aufgabe zu. Eine Aufgabe passt zu keinem Teil.',
    ['Samenschale', 'Keimblätter', 'Keimwurzel', 'Keimspross'],
    [
      'Schützt den Keimling vor Austrocknung und Verletzung',
      'Speichern Nährstoffe für die ersten Wachstumstage',
      'Wächst zuerst und wird zur Hauptwurzel',
      'Entwickelt sich zur Sprossachse mit den ersten Laubblättern',
    ],
    'Bildet den Farbstoff für die Fotosynthese in der Blüte',
    'Die Samenschale umhüllt den Keimling, die dicken Keimblätter versorgen ihn zunächst. Aus Keimwurzel und Keimspross wächst die junge Pflanze.',
    'Im ruhenden Samen ist der Keimling schon als kleine Pflanze angelegt. Bei Wasseraufnahme quillt der Samen und der Keimling beginnt zu wachsen.',
  ),
  sp.match(
    'verbreitung',
    'Wie werden diese Früchte oder Samen verbreitet? Ordne zu. Eine Verbreitungsart bleibt übrig.',
    ['Ahornfrucht mit Flügeln', 'Klette mit Haken', 'Löwenzahn mit Schirmchen', 'Haselnuss'],
    [
      'Der Wind trägt sie wie ein Propeller fort',
      'Sie bleibt im Fell von Tieren hängen',
      'Der Wind trägt die Samen weit über das Feld',
      'Eichhörnchen vergraben sie als Wintervorrat',
    ],
    'Strömungen im Wasser tragen sie bis zum Ufer',
    'Pflanzen sind ortsgebunden und nutzen Wind, Tiere oder Wasser, damit ihre Samen neue Standorte erreichen. Dadurch konkurrieren Jungpflanzen weniger mit der Mutterpflanze.',
    'Pflanzen sind ortsgebunden und nutzen Wind, Tiere oder Wasser, damit ihre Samen neue Standorte erreichen. Dadurch konkurrieren Jungpflanzen weniger mit der Mutterpflanze.',
  ),
  sp.sort(
    'entwicklung',
    'Ordne die Entwicklung einer Samenpflanze von der Keimung bis zur neuen Frucht (frühester Schritt zuerst).',
    [
      'Der Samen keimt und die Keimwurzel wächst in den Boden',
      'Die Jungpflanze bildet Sprossachse und Laubblätter',
      'Die Pflanze bildet Blüten aus',
      'Insekten oder Wind übertragen Pollen auf die Narbe',
      'Aus dem Fruchtknoten entwickelt sich die Frucht mit Samen',
    ],
    'Eine Samenpflanze durchläuft Keimung, Wachstum und Blüte. Erst nach Bestäubung und Befruchtung reifen Frucht und Samen.',
    'Die Entwicklung schließt einen Kreislauf: Aus Samen entstehen Pflanzen, die wieder Samen bilden. Wetter und Jahreszeit bestimmen, wann die einzelnen Abschnitte ablaufen.',
  ),
  sp.cause(
    'keimung-bedingung',
    'Ordne jeder Versuchsbedingung die passende Beobachtung zu. Eine Beobachtung bleibt übrig.',
    [
      ['Bohnensamen liegen trocken in einer Schale', 'Nach einer Woche ist kein Samen gekeimt'],
      ['Bohnensamen liegen auf feuchter Watte bei Zimmerwärme', 'Nach wenigen Tagen erscheinen Keimwurzeln'],
      ['Bohnensamen liegen im Kühlschrank auf feuchter Watte', 'Die Keimung verläuft sehr langsam'],
    ],
    ['Alle Samen keimen nach einem Tag zu großen Pflanzen'],
    'Samen brauchen Wasser zum Aufquellen und eine ausreichende Temperatur. Ohne Wasser bleibt der Stoffwechsel des Keimlings abgeschaltet.',
    'Beim Quellen nehmen die Samen Wasser auf und werden weich. Dann setzen Stoffwechselvorgänge ein, die von der Wärme abhängen.',
  ),
  sp.multi(
    'samenpflanzen-liste',
    'Welche der genannten Pflanzen sind Samenpflanzen?',
    ['Weizen', 'Waldkiefer', 'Kirschbaum'],
    ['Adlerfarn', 'Frauenhaarmoos', 'Fliegenpilz'],
    'Weizen, Kiefer und Kirsche bilden Samen. Farn und Moos vermehren sich über Sporen, der Pilz gehört nicht zu den Pflanzen.',
    'Samenpflanzen bilden Samen, in denen ein Keimling steckt. Pflanzen ohne Samen vermehren sich dagegen durch Sporen, und Pilze gehören gar nicht zu den Pflanzen.',
  ),
  sp.mc(
    'zapfenschuppe',
    'Wo liegen die Samenanlagen der Nacktsamer?',
    'Offen auf den Schuppen der Zapfen',
    [
      'Geschützt im Fruchtknoten der Blüte',
      'Unter der Rinde im Stamm',
      'In den Wurzelknöllchen im Boden',
    ],
    'Bei Fichte und Kiefer liegen die Samenanlagen frei auf den Zapfenschuppen. Ein Fruchtknoten fehlt ihnen.',
    'Nadelbäume bilden männliche und weibliche Zapfen. Der Wind überträgt den Pollen auf die Samenanlagen.',
  ),
  sp.cloze(
    'fruchtknoten',
    'Ergänze den Fachbegriff.',
    'Bei den Bedecktsamern liegen die Samenanlagen geschützt im ___ der Blüte.',
    [['Fruchtknoten']],
    'Nach der Befruchtung wird der Fruchtknoten zur Frucht und schließt die Samen ein.',
    'Dieser untere, verdickte Teil des Fruchtblatts umschließt die Samenanlagen und schützt sie. Nach der Befruchtung entwickelt er sich weiter und hilft bei der Verbreitung der Samen.',
  ),
  sp.text(
    'keimblaetter-mais',
    'Wie viele Keimblätter besitzt ein Maiskeimling?',
    ['1', 'eins', 'ein', 'ein Keimblatt', 'einen'],
    '1',
    'Einkeimblättrige haben, wie der Name sagt, nur ein Keimblatt. Zweikeimblättrige wie die Gartenbohne besitzen zwei.',
    'Die Zahl der Keimblätter ist ein Merkmal zur Einteilung der Bedecktsamer. Gräser und Getreide gehören zu der Gruppe, deren Blätter meist parallele Blattadern haben.',
  ),
  sp.classify(
    'keimblaetter-gruppen',
    'Ein- oder zweikeimblättrig? Ordne die Pflanzen zu.',
    ['Einkeimblättrig', 'Zweikeimblättrig'],
    [
      ['Tulpe', 0],
      ['Gartenbohne', 1],
      ['Weizen', 0],
      ['Sonnenblume', 1],
    ],
    'Tulpe und Weizen haben nur ein Keimblatt, Bohne und Sonnenblume zwei. Die Keimblattzahl lässt sich am Keimling beobachten.',
    'Zwei große Gruppen der Bedecktsamer sind die Einkeimblättrigen und die Zweikeimblättrigen. Auch Blattadern und Blütenbau unterscheiden die beiden Gruppen.',
  ),
  sp.mc(
    'tomate-frucht',
    'Warum ist eine Tomate aus Sicht der Biologie eine Frucht?',
    'Sie entsteht aus dem Fruchtknoten und enthält Samen',
    [
      'Sie wächst oberirdisch und schmeckt meist süß',
      'Sie wird im Gemüsegarten angebaut und gegessen',
      'Sie hat eine auffällig rote Farbe wie Kirschen',
    ],
    'Eine Frucht ist der entwickelte Fruchtknoten mit Samen. Der Gemüseanbau ist ein Begriff der Küche.',
    'Ob etwas im Alltag als Obst oder Gemüse gilt, hängt von der Verwendung ab. Die Biologie ordnet Pflanzenteile dagegen nach Bau und Entwicklung ein.',
  ),
  sp.cause(
    'landleben-vorteil',
    'Welche Eigenschaft der Samenpflanzen bringt welchen Vorteil für das Leben an Land? Ordne zu. Ein Vorteil bleibt übrig.',
    [
      ['Samenschale um den Keimling', 'Der Samen überdauert Kälte und Trockenheit'],
      ['Pollenschlauch führt Spermienzellen zur Eizelle', 'Die Befruchtung klappt auch ohne freies Wasser'],
      ['Nährgewebe im Samen', 'Der Keimling hat Vorrat für die ersten Tage'],
    ],
    ['Die Pflanze kann ihren Standort aktiv wechseln'],
    'Samen und Pollenschlauch machen Samenpflanzen unabhängig vom Wasser bei der Fortpflanzung. Der Nährstoffvorrat erleichtert den Start der Jungpflanze.',
    'Farne und Moose brauchen für die Befruchtung Wasser, in dem sich ihre Spermienzellen bewegen. Samenpflanzen besiedelten dadurch auch trockene Standorte.',
  ),
  sp.text(
    'nacktsamer-wort',
    'Wie nennt man Pflanzen, deren Samenanlagen offen auf Zapfenschuppen liegen?',
    ['Nacktsamer', 'Nacktsamige', 'nacktsamige Pflanzen'],
    'Nacktsamer',
    'Der Name beschreibt die ungeschützten Samenanlagen. Fichte, Kiefer und Tanne gehören dazu.',
    'Zu dieser Gruppe zählen oft Bäume mit Nadeln und Zapfen. Auch Ginkgo und Eibe gehören dazu, obwohl sie keine echten Zapfen tragen.',
  ),
)

// ═══ LB1 · Spross, Blatt und Wurzel ══════════════════════════════════════════

const og = bank('organe', 'Wikipedia: Pflanzenorgan', 'https://de.wikipedia.org/wiki/Organ_(Biologie)')

const ORGANE = gen(
  og.match(
    'organ-aufgabe',
    'Ordne jedem Pflanzenorgan seine Hauptaufgabe zu. Eine Aufgabe passt zu keinem Organ.',
    ['Wurzel', 'Sprossachse', 'Laubblatt', 'Blüte'],
    [
      'Verankert die Pflanze und nimmt Wasser mit Nährsalzen auf',
      'Stützt die Pflanze und leitet Stoffe zwischen Wurzel und Blättern',
      'Stellt mit Lichtenergie Zucker her',
      'Dient der geschlechtlichen Fortpflanzung',
    ],
    'Fängt Beutetiere mit Klebstoff',
    'Jedes Organ erfüllt eine eigene Aufgabe, doch alle arbeiten zusammen. Ohne Wurzel fehlt Wasser, ohne Blatt fehlt Zucker.',
    'Ein Organ ist ein Körperteil mit einer bestimmten Aufgabe. Bei einer Samenpflanze arbeiten mehrere Organe zusammen, damit sie wachsen und sich fortpflanzen kann.',
  ),
  og.classify(
    'teile-organ',
    'Zu welchem Organ gehört jeder Pflanzenteil? Ordne zu.',
    ['Wurzel', 'Sprossachse', 'Laubblatt'],
    [
      ['Wurzelhaar', 0],
      ['Seitenwurzel', 0],
      ['Stängel', 1],
      ['Ast', 1],
      ['Blattspreite', 2],
      ['Spaltöffnung', 2],
    ],
    'Wurzelhaare und Seitenwurzeln sitzen unter der Erde. Stängel und Äste gehören zur Sprossachse, Blattspreite und Spaltöffnungen zum Laubblatt.',
    'Spaltöffnungen liegen meist an der Blattunterseite. Die Sprossachse trägt Blätter und Blüten und verzweigt sich in Äste.',
  ),
  og.classify(
    'speicherorgane',
    'Welches Pflanzenorgan dient hier als Speicher? Ordne das Gemüse zu.',
    ['Wurzel', 'Sprossachse', 'Laubblatt'],
    [
      ['Möhre', 0],
      ['Kartoffelknolle', 1],
      ['Küchenzwiebel', 2],
      ['Kohlrabi', 1],
      ['Zuckerrübe', 0],
    ],
    'Möhre und Zuckerrübe speichern in der Wurzel, Kartoffel und Kohlrabi in verdickten Sprossachsen. Die Zwiebelschalen der Küchenzwiebel sind verdickte Blätter.',
    'Speicherorgane nehmen Stärke oder Zucker als Vorrat für das nächste Jahr auf. Der Mensch nutzt sie als Nahrung.',
  ),
  og.cause(
    'bau-leistung',
    'Wie hilft dieser Bau der Pflanze? Ordne jedem Merkmal die passende Leistung zu. Eine Leistung bleibt übrig.',
    [
      ['Viele feine Wurzelhaare', 'Große Oberfläche für die Wasseraufnahme'],
      ['Leitbündel in der Sprossachse', 'Wasser steigt nach oben, Zucker nach unten'],
      ['Spaltöffnungen in der Blattunterseite', 'Gasaustausch und Wasserabgabe'],
    ],
    ['Fangen von Insekten als Nahrung'],
    'Die Gestalt der Pflanzenteile ist an ihre Aufgabe angepasst. Eine größere Oberfläche der Wurzelhaare erhöht die Wasseraufnahme.',
    'Leitbündel bestehen aus Röhrensystemen für Wasser und für Zucker. Das Blatt tauscht außerdem Gase mit der Luft aus und gibt dabei Wasserdampf ab.',
  ),
  og.mc(
    'wassertransport',
    'Wie gelangt Wasser aus dem Boden bis in die Blätter einer Pflanze?',
    'Es steigt in den Leitbündeln der Sprossachse nach oben',
    [
      'Es wird von den Blättern über die Spaltöffnungen aus der Erde aufgenommen',
      'Es fließt in der Rinde nach unten zu den Blättern',
      'Es wird in der Blüte gesammelt und dort verteilt',
    ],
    'Die Wurzelhaare nehmen Wasser auf, das durch Röhren der Leitbündel in Spross und Blätter steigt. Die Verdunstung am Blatt erzeugt einen Sog.',
    'Leitbündel verlaufen durch Wurzel, Sprossachse und Blätter. Im Blatt erkennt man sie als Blattadern.',
  ),
  og.mc(
    'gras-wurzel',
    'Gras hat viele feine, dicht verzweigte Wurzeln. Welchen Vorteil bringt das an einem Hang?',
    'Der Boden wird festgehalten und wegspülen wird erschwert',
    [
      'Das Gras kann Nährsalze aus der Luft aufnehmen',
      'Das Gras braucht kein Wasser aus dem Boden',
      'Die Wurzeln leiten Licht in die Tiefe',
    ],
    'Dichte Faserwurzeln durchziehen den Oberboden wie ein Netz. Dadurch bleibt die Erde bei Regen besser an ihrem Platz.',
    'Die Wurzelform passt zum Standort: Pfahlwurzeln dringen tief ein, Faserwurzeln durchziehen die obere Bodenschicht. Gräser mit Faserwurzeln werden oft zur Hangbefestigung gesät.',
  ),
  og.sort(
    'wasserweg',
    'Ordne den Weg des Wassers durch die Pflanze (Boden zuerst).',
    [
      'Wasser im Boden',
      'Aufnahme durch die Wurzelhaare',
      'Transport in den Leitbündeln der Sprossachse',
      'Verteilung in den Blattadern',
      'Abgabe als Wasserdampf durch die Spaltöffnungen',
    ],
    'Das Wasser wird von den Wurzelhaaren aufgenommen und steigt durch die Leitbündel bis in die Blätter. Dort verdunstet es über die Spaltöffnungen.',
    'Die Verdunstung am Blatt wirkt wie ein Sog, der das Wasser nachzieht. Dieser Wasserstrom bringt auch Nährsalze in alle Pflanzenteile.',
  ),
  og.cause(
    'versuche-schluss',
    'Ordne jedem Versuch die Schlussfolgerung zu. Eine Schlussfolgerung bleibt übrig.',
    [
      ['Ein Stängel steht in blau gefärbtem Wasser, später ist er innen blau gestreift', 'Das Wasser steigt in den Leitbündeln'],
      ['Eine Topfpflanze steckt in einem Plastikbeutel, innen beschlägt der Beutel', 'Die Blätter geben Wasserdampf ab'],
      ['Ein Steckling bildet im Wasserglas neue Wurzeln', 'Die Sprossachse kann neue Wurzeln bilden'],
    ],
    ['Die Blätter nehmen Wasser über die Unterseite auf'],
    'Mit einfachen Versuchen lässt sich der Weg des Wassers sichtbar machen. Der Farbstoff markiert die Leitbündel, der Beschlag zeigt die Verdunstung.',
    'Viele Pflanzen lassen sich über Stecklinge vermehren. Dabei bilden sich an der Schnittstelle neue Wurzeln.',
  ),
  og.multi(
    'wurzel-aufgaben',
    'Welche Aufgaben erfüllt die Wurzel einer Samenpflanze?',
    ['Verankerung im Boden', 'Aufnahme von Wasser', 'Aufnahme von Nährsalzen'],
    ['Bildung von Pollen', 'Herstellung von Zucker mit Licht', 'Aufnahme von Kohlenstoffdioxid aus der Luft'],
    'Die Wurzel hält die Pflanze fest und nimmt Wasser mit Nährsalzen auf. Pollen entstehen in der Blüte und Zucker im Laubblatt.',
    'Manche Wurzeln speichern zusätzlich Nährstoffe, zum Beispiel bei der Möhre. Wurzeln besitzen keine Chloroplasten, weil im Boden kein Licht ankommt.',
  ),
  og.cloze(
    'naehrsalze',
    'Ergänze das fehlende Wort.',
    'Über die Wurzelhaare nehmen Pflanzen Wasser und darin gelöste ___ aus dem Boden auf.',
    [['Nährsalze', 'Mineralstoffe', 'Mineralsalze', 'Salze']],
    'Pflanzen brauchen Nährsalze wie Nitrat- und Phosphatverbindungen für ihr Wachstum.',
    'Gelöste Mineralstoffe im Bodenwasser werden zum Aufbau von Eiweißen und anderen Körperstoffen benötigt. Pflanzen können sie nicht selbst herstellen.',
  ),
  og.text(
    'spross-begriff',
    'Wie heißt der Teil der Pflanze, der Stängel, Blätter und Blüten zusammenfasst, im Unterschied zur Wurzel?',
    ['Spross', 'Sprosssystem', 'Sprossachse mit Blättern'],
    'Spross',
    'Zum Spross gehören die Sprossachse, die Laubblätter und die Blüten. Er wächst meist oberirdisch.',
    'Dieser Pflanzenteil wächst meist oberirdisch und trägt Blätter und Blüten. Es gibt aber auch unterirdische Beispiele, etwa die Kartoffelknolle.',
  ),
  og.classify(
    'wurzelformen',
    'Pfahl- oder Faserwurzel? Ordne die Pflanzen zu.',
    ['Pfahlwurzel', 'Faserwurzel'],
    [
      ['Löwenzahn', 0],
      ['Möhre', 0],
      ['Weizen', 1],
      ['Rasengras', 1],
    ],
    'Löwenzahn und Möhre besitzen eine kräftige, tief reichende Hauptwurzel. Weizen und Rasengras bilden ein dichtes Geflecht gleichartiger feiner Wurzeln.',
    'Die Wurzelform zeigt sich schon bei Keimlingen: Zweikeimblättrige haben oft eine Hauptwurzel. Einkeimblättrige bilden meist ein Büschel von Wurzeln.',
  ),
  og.multi(
    'spross-teile',
    'Welche Teile gehören zum Spross einer Samenpflanze?',
    ['Sprossachse', 'Laubblätter', 'Blüten'],
    ['Wurzelhaare', 'Hauptwurzel', 'Seitenwurzeln'],
    'Der Spross umfasst alles Oberirdische: Sprossachse, Blätter und Blüten. Wurzeln gehören zu einem eigenen Grundorgan.',
    'Dieser oberirdische Teil der Pflanze wächst meist dem Licht entgegen und ist über Leitbündel mit der Wurzel verbunden. Die Wurzel selbst gehört nicht dazu.',
  ),
  og.match(
    'essbare-teile',
    'Welches Pflanzenorgan essen wir? Ordne dem Gemüse das Organ zu. Ein Organ bleibt übrig.',
    ['Spinat', 'Möhre', 'Spargel', 'Brokkoli'],
    ['Laubblatt', 'Wurzel', 'Sprossachse (junger Trieb)', 'Blütenstand mit Knospen'],
    'Frucht',
    'Spinat besteht aus Laubblättern, Möhren sind Speicherwurzeln und beim Spargel isst man junge Triebe. Brokkoli sind Blütenknospen, die noch geschlossen sind.',
    'Pflanzenorgane liefern uns unterschiedliche Nahrung. Mit dem Wissen über den Bau lässt sich erklären, warum Gemüse so verschieden schmeckt.',
  ),
  og.mc(
    'seerose',
    'Eine Seerose hat nur kleine Wurzeln im Schlamm. Wozu dienen sie vor allem?',
    'Zur Verankerung am Gewässergrund',
    [
      'Zur Aufnahme großer Wassermengen',
      'Zur Fotosynthese im Schlamm',
      'Zur Bestäubung der Blüten',
    ],
    'Eine Wasserpflanze ist vom Wasser umgeben und nimmt es teilweise über die Oberfläche auf. Die Wurzeln halten sie am Platz und nehmen Nährsalze auf.',
    'Pflanzen passen den Bau ihrer Organe an den Lebensraum an. Bei Wasserpflanzen sind Wurzeln und Leitbündel oft schwächer ausgebildet.',
  ),
  og.img(
    'bild-blatt-schichten',
    'Beschrifte den Querschnitt durch ein Laubblatt.',
    LEAF_CROSS_SECTION_ASSET,
    ['kutikula', 'palisadengewebe', 'schwammgewebe', 'untere-epidermis', 'spaltoeffnung'],
    ['Wurzelhaar', 'Jahrring'],
    'Oben liegt die Kutikula, darunter das chloroplastenreiche Palisadengewebe und das lockere Schwammgewebe. Die untere Epidermis enthält die Spaltöffnungen.',
    'Laubblätter sind meist flach und dünn, damit Licht und Gase alle Zellen erreichen. Im Querschnitt erkennt man mehrere Gewebeschichten mit verschiedenen Aufgaben.',
  ),
)

// ═══ LB1 · Fotosynthese beim Laubblatt (bisher leer) ═════════════════════════

const fo = bank('foto', 'Wikipedia: Fotosynthese', 'https://de.wikipedia.org/wiki/Fotosynthese')

const FOTOSYNTHESE = gen(
  fo.classify(
    'stoffe-sortieren',
    'Ausgangsstoff oder Produkt der Fotosynthese? Ordne die Stoffe zu.',
    ['Ausgangsstoff', 'Produkt'],
    [
      ['Kohlenstoffdioxid', 0],
      ['Traubenzucker', 1],
      ['Wasser', 0],
      ['Sauerstoff', 1],
    ],
    'Die Pflanze nimmt Kohlenstoffdioxid und Wasser auf und stellt daraus Traubenzucker und Sauerstoff her. Die Energie dafür liefert das Licht.',
    'Bei der Fotosynthese wird Lichtenergie in chemische Energie umgewandelt, die im Zucker gespeichert ist. Der Sauerstoff entsteht dabei als Nebenprodukt.',
  ),
  fo.sort(
    'staerkenachweis',
    'Ordne die Schritte beim Nachweis von Stärke in einem Laubblatt (erster Schritt zuerst).',
    [
      'Das Blatt kurz in heißes Wasser tauchen, um die Zellen abzutöten',
      'Das Blatt im heißen Wasserbad in Ethanol entfärben',
      'Das entfärbte Blatt in Wasser abspülen',
      'Iod-Kaliumiodid-Lösung auf das Blatt tropfen',
      'Die Färbung des Blattes beobachten',
    ],
    'Chlorophyll würde die Farbreaktion verdecken, deshalb wird das Blatt zuerst entfärbt. Erst danach zeigt die Iodlösung die Stärke an.',
    'Der Stärkenachweis zeigt, dass im Blatt Zucker zu Stärke umgebaut wurde. Ethanol ist brennbar und wird deshalb nur im heißen Wasserbad ohne offene Flamme erwärmt.',
  ),
  fo.match(
    'begriffe',
    'Ordne jeden Begriff seiner Erklärung zu. Eine Erklärung passt zu keinem Begriff.',
    ['Chlorophyll', 'Chloroplast', 'Spaltöffnung', 'Stärke'],
    [
      'Grüner Farbstoff, der Licht auffängt',
      'Zellorgan, in dem die Fotosynthese abläuft',
      'Kleine Pore für den Gasaustausch des Blattes',
      'Speicherstoff, der aus Traubenzucker aufgebaut wird',
    ],
    'Stabile Hülle um die Pflanzenzelle aus Zellulose',
    'Das Chlorophyll sitzt in den Chloroplasten der Blattzellen. Stärke dient als Vorrat und ist als Speicher in vielen Pflanzenteilen zu finden.',
    'Die Fotosynthese braucht Licht, einen Farbstoff und Gase aus der Luft. Stärke kann die Pflanze später wieder zu Zucker abbauen.',
  ),
  fo.cause(
    'elodea-versuch',
    'Ordne jeder Versuchsbedingung bei der Wasserpest die passende Beobachtung zu. Eine Beobachtung bleibt übrig.',
    [
      ['Wasserpest im Dunkeln', 'Es steigen keine Gasblasen auf'],
      ['Wasserpest im hellen Licht', 'Es steigen viele Gasblasen auf'],
      ['Wasserpest in abgekochtem Wasser ohne gelöstes Kohlenstoffdioxid', 'Es bilden sich kaum Gasblasen'],
    ],
    ['Die Wasserpest färbt sich sofort braun'],
    'Die aufsteigenden Bläschen enthalten Sauerstoff aus der Fotosynthese. Ohne Licht oder ohne Kohlenstoffdioxid läuft sie nicht oder nur schwach ab.',
    'Die Wasserpest ist eine Wasserpflanze, bei der man die Sauerstoffbläschen sehr gut sehen kann. Die Zahl der Bläschen pro Minute dient als Maß für die Fotosyntheseleistung.',
  ),
  fo.curve(
    'curve-licht',
    'Die Wasserpest bildet bei Fotosynthese Sauerstoffbläschen. Die Fotosyntheseleistung hängt von mehreren Faktoren gleichzeitig ab, zum Beispiel von Licht und Kohlenstoffdioxid.',
    {
      question:
        'Eine Wasserpest wird mit steigender Lichtstärke beleuchtet. Zeichne ein Diagramm: Wie viele Bläschen pro Minute werden bei der jeweiligen Lichtstärke gebildet? Ohne Licht sind es 0 Bläschen, bei voller Lichtstärke etwa 17 Bläschen pro Minute.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Lichtstärke in %' },
      yAxis: { min: 0, max: 20, step: 5, label: 'Bläschen pro Minute' },
      sample: cdSamplesFromFunction((x) => 18 * (1 - Math.exp(-x / 30)), 0, 100, 21),
      features: [
        { type: 'startsAt', y: 0, tol: 2 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 60, minChange: 8 },
        { type: 'endsAt', y: 17, tol: 4 },
      ],
      solution: 'Die Kurve steigt zuerst steil an und flacht bei hoher Lichtstärke ab.',
      explanation:
        'Mit mehr Licht läuft die Fotosynthese schneller und es entstehen mehr Bläschen. Bei sehr hoher Lichtstärke begrenzen andere Faktoren wie Kohlenstoffdioxid die Leistung, die Kurve flacht ab.',
    },
  ),
  fo.mc(
    'glimmspan',
    'Die Bläschen der Wasserpest werden in einem Reagenzglas aufgefangen. Ein glimmender Holzspan flammt darin hell auf. Welches Gas ist enthalten?',
    'Sauerstoff',
    ['Kohlenstoffdioxid', 'Stickstoff', 'Wasserstoff'],
    'Sauerstoff unterhält die Verbrennung, deshalb flammt ein glimmender Span auf. Kohlenstoffdioxid würde ihn eher ersticken.',
    'Die Glimmspanprobe ist ein einfacher Nachweis für ein Gas, das die Verbrennung unterhält. Kohlenstoffdioxid dagegen erstickt Flammen.',
  ),
  fo.multi(
    'bedingungen',
    'Was braucht eine Pflanze für die Fotosynthese?',
    ['Licht als Energiequelle', 'Wasser aus dem Boden', 'Kohlenstoffdioxid aus der Luft', 'Chlorophyll in den Blättern'],
    ['Traubenzucker als Ausgangsstoff', 'Sauerstoff aus der Luft', 'Tierische Fresszellen'],
    'Für die Fotosynthese benötigt das Blatt Licht, Wasser, Kohlenstoffdioxid und Chlorophyll. Traubenzucker und Sauerstoff entstehen erst dabei.',
    'Fehlt eine der Bedingungen, kann die Pflanze keinen Zucker aufbauen. Daher stellen viele Pflanzen im Winter oder bei Trockenheit das Wachstum ein.',
  ),
  fo.cloze(
    'wortgleichung',
    'Vervollständige die Wortgleichung der Fotosynthese.',
    'Kohlenstoffdioxid + ___ → ___ + Sauerstoff',
    [['Wasser'], ['Traubenzucker', 'Glucose', 'Glukose', 'Zucker']],
    'Aus Kohlenstoffdioxid und Wasser entstehen mit Lichtenergie Traubenzucker und Sauerstoff.',
    'Die Gleichung beschreibt, welche Stoffe umgewandelt werden. Das Licht steht als Energiequelle über dem Pfeil.',
  ),
  fo.cloze(
    'chloroplasten',
    'Ergänze die beiden Fachbegriffe.',
    'Der grüne Blattfarbstoff heißt ___ und befindet sich in den ___ der Blattzellen.',
    [['Chlorophyll'], ['Chloroplasten', 'Chloroplast']],
    'Das Chlorophyll fängt das Licht ein und liegt in den Chloroplasten.',
    'Diese linsenförmigen Zellorgane kommen in großer Zahl in Blattzellen vor. Jedes Blatt enthält deshalb sehr viele davon.',
  ),
  fo.classify(
    'stoffaufnahme',
    'Wie gelangen die Stoffe in die Pflanze oder aus ihr heraus? Ordne zu.',
    ['Aufnahme über die Wurzel', 'Aufnahme über die Spaltöffnungen', 'Abgabe über die Spaltöffnungen'],
    [
      ['Wasser', 0],
      ['Kohlenstoffdioxid', 1],
      ['Sauerstoff', 2],
    ],
    'Wasser holt die Pflanze mit den Wurzelhaaren aus dem Boden. Kohlenstoffdioxid wird aus der Luft aufgenommen, der entstehende Sauerstoff wird abgegeben.',
    'Der Gasaustausch zwischen Blatt und Luft läuft über winzige Poren, die sich schließen können. So vermeidet die Pflanze bei Trockenheit Wasserverlust.',
    ['Stärke'],
  ),
  fo.mc(
    'iod-farbe',
    'Ein grünes Laubblatt wird nach dem Entfärben mit Iod-Kaliumiodid-Lösung betropft. Es färbt sich blauviolett. Was zeigt das an?',
    'Im Blatt ist Stärke gebildet worden',
    [
      'Im Blatt befindet sich Traubenzucker',
      'Das Blatt enthält noch Chlorophyll',
      'Das Blatt hat Sauerstoff abgegeben',
    ],
    'Iod färbt Stärke blauviolett bis schwarz. Traubenzucker und Chlorophyll reagieren darauf nicht mit dieser Färbung.',
    'Iod-Kaliumiodid-Lösung dient als Nachweismittel für einen Speicherstoff, der aus dem Zucker der Fotosynthese aufgebaut wird. Man prüft damit, ob ein Blatt Fotosynthese betrieben hat.',
  ),
  fo.mc(
    'panaschiert',
    'Bei einem Blatt mit weißen und grünen Stellen färben sich nach dem Iodtest nur die grünen Bereiche blauviolett. Wie erklärt man das?',
    'Nur dort gibt es Chlorophyll für die Fotosynthese',
    [
      'Weiße Bereiche haben mehr Sauerstoff aufgenommen',
      'Nur die weißen Bereiche erhalten kein Wasser',
      'Die grünen Bereiche speichern kein Licht',
    ],
    'Ohne Chlorophyll kann die Pflanze Licht nicht für die Fotosynthese nutzen. In den weißen Zellen entsteht daher auch keine Stärke.',
    'Panaschierte Blätter sind ein Hilfsmittel für Versuche, weil man in einem Blatt farblose und grüne Zellen vergleichen kann. Die Zellen unterscheiden sich im Gehalt an Blattfarbstoff.',
  ),
  fo.text(
    'autotroph',
    'Wie nennt man Lebewesen, die aus Kohlenstoffdioxid und Wasser mit Licht ihre eigenen Nährstoffe herstellen?',
    ['autotroph', 'Autotrophe', 'autotrophe Lebewesen'],
    'autotroph',
    'Autotrophe Lebewesen ernähren sich selbst und müssen keine anderen Lebewesen fressen. Grüne Pflanzen sind dafür das wichtigste Beispiel.',
    'Tiere und Pilze sind heterotroph, sie sind auf organische Stoffe angewiesen, die andere Lebewesen gebildet haben. Pflanzen bilden daher die Grundlage der meisten Nahrungsketten.',
  ),
  fo.multi(
    'bedeutung',
    'Warum ist die Fotosynthese für Tiere und Menschen wichtig?',
    ['Sie liefert den Sauerstoff zum Atmen', 'Sie bildet Nährstoffe in Pflanzen als Tiernahrung'],
    ['Sie verbraucht den Sauerstoff der Luft', 'Sie erzeugt Wärme für den Winterschlaf'],
    'Die Fotosynthese liefert Sauerstoff und organische Nährstoffe. Der Sauerstoffgehalt der Luft wird durch sie nicht verbraucht, sondern aufrechterhalten.',
    'Fast alle Nahrungsketten beginnen bei Pflanzen oder anderen Fotosynthese betreibenden Organismen. Die Menge des gebildeten Sauerstoffs hat die Entwicklung des Lebens an Land ermöglicht.',
  ),
  fo.text(
    'blasen-rechnen',
    'Eine Wasserpest bildet bei gleichbleibendem Licht in 5 Minuten 12 Bläschen. Wie viele Bläschen sind es bei gleichen Bedingungen in 20 Minuten?',
    ['48'],
    '48',
    '20 Minuten sind viermal so lang wie 5 Minuten, also sind es viermal so viele Bläschen: 12 · 4 = 48.',
    'Die Zahl der Bläschen ist ein Maß für die Fotosyntheseleistung. Bei gleichbleibenden Bedingungen ist die Rate der Gasbildung ungefähr gleich.',
  ),
  fo.cause(
    'blattbau',
    'Wie unterstützt der Bau des Laubblattes die Fotosynthese? Ordne dem Blattgewebe die passende Aufgabe zu. Eine Aufgabe bleibt übrig.',
    [
      ['Palisadengewebe mit vielen Chloroplasten', 'Fängt viel Licht ein und betreibt die meiste Fotosynthese'],
      ['Schwammgewebe mit Hohlräumen', 'Lässt Gase im Blatt zirkulieren'],
      ['Obere Epidermis mit Kutikula', 'Schützt vor Austrocknung und Verletzung'],
    ],
    ['Speichert Stärke für den Winter'],
    'Im Blattquerschnitt liegt das Palisadengewebe oben und das Schwammgewebe darunter. Die Kutikula ist eine wachsartige Schicht gegen Wasserverlust.',
    'Das Blatt ist flach und dünn, damit viel Licht in alle Zellen gelangt. Die Blattadern versorgen es mit Wasser und führen den Zucker ab.',
  ),
  fo.img(
    'bild-blatt-gasaustausch',
    'Beschrifte die Teile des Laubblatts, die für Fotosynthese und Gasaustausch wichtig sind.',
    LEAF_CROSS_SECTION_ASSET,
    ['obere-epidermis', 'schwammgewebe', 'untere-epidermis', 'schliesszellen', 'leitbuendel'],
    ['Wurzelhaar', 'Jahrring'],
    'Epidermis und Schließzellen begrenzen das Blatt, im Schwammgewebe zirkulieren die Gase. Das Leitbündel bringt Wasser heran und führt Zucker ab.',
    'Für die Fotosynthese braucht das Blatt Licht, Wasser und Kohlenstoffdioxid. Gase gelangen durch winzige Öffnungen ins Blatt, und Leitungsbahnen versorgen die Zellen.',
  ),
)

// ═══ LB1 · Blütenpflanzen – Blüte und Bestäubung ═════════════════════════════

const bl = bank('bluete', 'Wikipedia: Blüte', 'https://de.wikipedia.org/wiki/Blüte')

const BLUETE = gen(
  bl.match(
    'blueten-aufgaben',
    'Ordne jedem Blütenteil seine Aufgabe zu. Eine Aufgabe passt zu keinem Blütenteil.',
    ['Kelchblätter', 'Kronblätter', 'Staubblätter', 'Fruchtblätter'],
    [
      'Schützen die Blütenknospe',
      'Locken Insekten durch Farbe und Duft an',
      'Bilden den Pollen',
      'Enthalten die Samenanlagen und tragen die Narbe',
    ],
    'Nehmen Wasser aus dem Boden auf',
    'Kelchblätter umhüllen die Knospe, Kronblätter sind meist bunt. Staubblätter sind die männlichen und Fruchtblätter die weiblichen Teile der Blüte.',
    'Eine vollständige Blüte besteht aus vier Blattkreisen. Sie sind von außen nach innen angeordnet.',
  ),
  bl.classify(
    'maennlich-weiblich',
    'Männlich oder weiblich? Ordne die Blütenteile zu.',
    ['Staubblatt (männlich)', 'Fruchtblatt (weiblich)'],
    [
      ['Staubbeutel', 0],
      ['Staubfaden', 0],
      ['Narbe', 1],
      ['Griffel', 1],
      ['Fruchtknoten', 1],
    ],
    'Staubbeutel und Staubfaden bilden zusammen das Staubblatt. Narbe, Griffel und Fruchtknoten gehören zum Fruchtblatt.',
    'Die Geschlechtszellen der Blüte entstehen in verschiedenen Teilen. Der Pollen mit den männlichen Zellen bildet sich an anderer Stelle als die Eizellen.',
  ),
  bl.sort(
    'bestaeubung-frucht',
    'Ordne den Weg von der Bestäubung bis zur Frucht (erster Schritt zuerst).',
    [
      'Pollenkörner gelangen auf die Narbe',
      'Ein Pollenschlauch wächst durch den Griffel',
      'Die Spermienzelle verschmilzt im Fruchtknoten mit der Eizelle',
      'Aus der Samenanlage entwickelt sich der Samen',
      'Aus dem Fruchtknoten wird die Frucht',
    ],
    'Erst kommt der Pollen auf die Narbe, dann folgt die Befruchtung. Danach reifen Samen und Frucht.',
    'Die Eizelle liegt geschützt in einer Samenanlage. Aus der befruchteten Eizelle entwickelt sich der Keimling im Samen.',
  ),
  bl.classify(
    'wind-insekt',
    'Wird die Pflanze vom Wind oder von Insekten bestäubt? Ordne zu.',
    ['Windbestäubung', 'Insektenbestäubung'],
    [
      ['Haselstrauch', 0],
      ['Roggen', 0],
      ['Kirschbaum', 1],
      ['Rotklee', 1],
      ['Birke', 0],
      ['Raps', 1],
    ],
    'Hasel, Roggen und Birke haben unscheinbare Blüten und viel leichten Pollen. Kirsche, Rotklee und Raps locken Insekten mit Farbe und Nektar an.',
    'Windblütige Pflanzen blühen oft vor dem Laubaustrieb, damit der Pollen frei fliegen kann. Insektenblütige Pflanzen sind auf bestäubende Tiere angewiesen.',
  ),
  bl.cause(
    'anpassung',
    'Wie nützt dieses Merkmal der Blüte bei der Bestäubung? Ordne die passende Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Große, federartige Narben', 'Fangen Pollen aus der Luft ein'],
      ['Duft und Nektar', 'Locken Bestäuber an'],
      ['Sehr große Pollenmengen', 'Ein kleiner Teil erreicht trotz Verlusten eine Narbe'],
    ],
    ['Verhindern, dass Tiere die Blüte besuchen'],
    'Windblütler streuen viel Pollen ohne gezielte Übertragung, dafür müssen die Narben große Oberflächen haben. Insektenblüten werben dagegen mit Duft und Nektar.',
    'Die Blüte ist in Farbe, Form und Duft an ihre Bestäuber angepasst. Windblütige Pflanzen haben meist keine bunten Kronblätter.',
  ),
  bl.mc(
    'bestaeubung-befruchtung',
    'Was unterscheidet Bestäubung und Befruchtung?',
    'Bestäubung bringt Pollen auf die Narbe, Befruchtung verschmilzt die Keimzellen',
    [
      'Bestäubung findet im Fruchtknoten statt, Befruchtung auf der Narbe',
      'Beide Begriffe beschreiben denselben Vorgang an der Narbe',
      'Bestäubung ist die Reifung der Frucht, Befruchtung die Bildung der Blüte',
    ],
    'Bei der Bestäubung gelangt Pollen auf die Narbe, danach wächst der Pollenschlauch. Erst bei der Befruchtung verschmelzen die Geschlechtszellen.',
    'Zwischen beiden Vorgängen kann ein Zeitraum von Stunden bis zu mehreren Monaten liegen. Ohne Befruchtung bildet sich bei den meisten Pflanzen keine Frucht.',
  ),
  bl.multi(
    'insektenblumen',
    'Welche Merkmale passen zu insektenbestäubten Blüten?',
    ['Auffällige, bunte Kronblätter', 'Süßer Duft zum Anlocken', 'Nektar als Belohnung'],
    ['Winzige Blüten ohne Hülle', 'Leichter, staubartiger Pollen', 'Lange hängende Kätzchen'],
    'Insektenblüten werben mit Farbe, Duft und Nektar. Kätzchen und leichter Pollen sind typisch für Windbestäuber.',
    'Insekten besuchen Blüten, weil sie dort Nahrung finden. Dabei bleibt Pollen an ihrem Körper haften und wird zur nächsten Blüte getragen.',
  ),
  bl.cloze(
    'pollenschlauch',
    'Ergänze den Fachbegriff.',
    'Nach der Bestäubung wächst aus dem Pollenkorn ein ___ durch den Griffel bis zu den Samenanlagen.',
    [['Pollenschlauch']],
    'Der Pollenschlauch führt die Spermienzellen zur Eizelle in der Samenanlage.',
    'Dieser Schlauch wächst durch das Gewebe des Griffels abwärts. So kommt die Spermienzelle zur Eizelle, ohne dass freies Wasser nötig ist.',
  ),
  bl.match(
    'fruchtformen',
    'Welche Fruchtform hat die Pflanze? Ordne zu. Eine Fruchtform bleibt übrig.',
    ['Kirsche', 'Erbse', 'Tomate', 'Haselnuss'],
    ['Steinfrucht', 'Hülse', 'Beere', 'Nuss'],
    'Kapsel',
    'Bei der Kirsche steckt der Samen in einem harten Kern, bei der Erbse in einer Hülse. Die Tomate ist eine Beere, die Haselnuss eine Nuss mit harter Schale.',
    'Fruchtformen unterscheiden sich in der Beschaffenheit der Fruchtwand. Sie sind an die Verbreitung der Samen angepasst.',
  ),
  bl.sort(
    'blueten-aufbau',
    'Ordne die Blütenteile einer vollständigen Blüte von außen nach innen (äußerster Teil zuerst).',
    ['Kelchblätter', 'Kronblätter', 'Staubblätter', 'Fruchtblätter'],
    'Die Blütenteile stehen in Kreisen. Außen sitzt der Kelch, ganz innen stehen die Fruchtblätter.',
    'Die Anordnung der Blütenblätter in Kreisen ist ein wichtiges Merkmal zur Bestimmung. Sie wird im Blütendiagramm von oben dargestellt.',
  ),
  bl.text(
    'blueten-zaehlen',
    'Eine Kirschblüte hat in dieser Aufgabe 5 Kelchblätter, 5 Kronblätter und 30 Staubblätter. Wie viele Kelch- und Kronblätter zusammen besitzt sie?',
    ['10', 'zehn'],
    '10',
    'Die Hüllblätter bestehen aus Kelch und Krone: 5 + 5 = 10. Die Staubblätter zählen nicht dazu.',
    'Kelch- und Kronblätter bilden die Blütenhülle. Staub- und Fruchtblätter sind die Fortpflanzungsorgane.',
  ),
  bl.mc(
    'biene-nutzen',
    'Eine Biene besucht eine Apfelblüte. Welchen Vorteil haben Biene und Pflanze davon?',
    'Die Biene erhält Nektar und Pollen, die Pflanze wird bestäubt',
    [
      'Die Biene erhält Wasser, die Pflanze wird gedüngt',
      'Die Biene wird bestäubt, die Pflanze erhält Nektar',
      'Beide erhalten Sauerstoff aus der Fotosynthese',
    ],
    'Die Biene sammelt Nahrung und überträgt dabei Pollen von Blüte zu Blüte. Das nützt der Pflanze bei der Fortpflanzung.',
    'Solch ein Nutzen für beide Seiten heißt Symbiose oder Zusammenleben zum gegenseitigen Vorteil. Ohne Bestäuber tragen viele Obstbäume kaum Früchte.',
  ),
  bl.cause(
    'nach-befruchtung',
    'Was wird aus den Teilen der Blüte nach der Befruchtung? Ordne zu. Ein Ergebnis bleibt übrig.',
    [
      ['Samenanlage', 'Wird zum Samen'],
      ['Fruchtknoten', 'Wird zur Frucht'],
      ['Kronblätter und Staubblätter', 'Welken und fallen ab'],
    ],
    ['Wird zum Wurzelhaar'],
    'Nach der Befruchtung entwickelt sich der Fruchtknoten zur Frucht, die Samenanlagen zu Samen. Die Teile, die für die Anlockung und den Pollen sorgten, werden nicht mehr gebraucht.',
    'Die Frucht schützt die Samen und hilft bei der Verbreitung. Das Welken der Blütenblätter zeigt oft, dass die Bestäubung erfolgreich war.',
  ),
  bl.classify(
    'zwitter-eingeschlechtig',
    'Zwitterblüte oder eingeschlechtige Blüten? Ordne die Pflanzen zu.',
    ['Zwitterblüte', 'Eingeschlechtige Blüten'],
    [
      ['Kirschbaum', 0],
      ['Tulpe', 0],
      ['Haselstrauch', 1],
      ['Gartenkürbis', 1],
    ],
    'Bei Kirsche und Tulpe enthält jede Blüte Staub- und Fruchtblätter. Hasel und Kürbis bilden getrennte männliche und weibliche Blüten.',
    'Blüten können Staub- und Fruchtblätter gemeinsam oder getrennt tragen. Bei manchen Pflanzen sitzen die männlichen und die weiblichen Blüten an derselben Pflanze.',
  ),
  bl.mc(
    'saftmal',
    'Viele Blüten haben dunkle Linien oder Flecken in der Mitte der Krone (Saftmale). Wozu dienen sie?',
    'Sie weisen Insekten den Weg zum Nektar',
    [
      'Sie schützen die Blüte vor Frost',
      'Sie speichern Wasser für trockene Tage',
      'Sie nehmen Kohlenstoffdioxid auf',
    ],
    'Die Zeichnung führt Insekten wie Wegweiser zum Nektar im Blütengrund. Dabei streifen sie Staubbeutel und Narbe.',
    'Manche Saftmale sind nur im ultravioletten Licht sichtbar, das Insekten wahrnehmen können. Menschen sehen diese Muster ohne technische Hilfe nicht.',
  ),
  bl.text(
    'bestaeubung-wort',
    'Wie heißt die Übertragung von Pollen auf die Narbe?',
    ['Bestäubung', 'Bestäuben'],
    'Bestäubung',
    'Die Bestäubung geschieht durch Wind, Insekten oder andere Tiere. Erst danach kann die Befruchtung stattfinden.',
    'Der Pollen wird durch Wind, Insekten oder andere Tiere übertragen. Danach kann die Befruchtung stattfinden.',
  ),
  bl.img(
    'bild-bluete-teile',
    'Beschrifte vier Teile der Blüte. Die Linien zeigen auf die gesuchten Teile.',
    FLOWER_DIAGRAM_ASSET,
    ['narbe', 'kronblatt', 'fruchtknoten', 'bluetenstiel'],
    ['Staubfaden', 'Samenschale'],
    'Die Narbe fängt den Pollen auf, die Kronblätter locken Insekten an. Im Fruchtknoten liegen die Samenanlagen, der Blütenstiel trägt die Blüte.',
    'Blüten bestehen aus mehreren Kreisen umgewandelter Blätter. Insekten werden durch Farbe und Duft angelockt und übertragen dabei den Pollen.',
  ),
  bl.img(
    'bild-bluete-staub',
    'Beschrifte vier weitere Teile der Blüte. Die Linien zeigen auf die gesuchten Teile.',
    FLOWER_DIAGRAM_ASSET,
    ['staubbeutel', 'staubfaden', 'kelchblatt', 'nektarium'],
    ['Narbe', 'Wurzelhaar'],
    'Der Staubbeutel sitzt auf dem Staubfaden und bildet den Pollen. Das Kelchblatt schützt die Knospe, im Nektarium entsteht der Nektar.',
    'Blüten besitzen männliche und weibliche Teile, die der Fortpflanzung dienen. Die Teile unterscheiden sich in Form, Farbe und Aufgabe.',
  ),
)

// ═══ LB1 · Kreuz-, Lippen- und Schmetterlingsblüten (bisher leer) ════════════

const fa = bank('familien', 'Wikipedia: Blütenpflanzen-Familien', 'https://de.wikipedia.org/wiki/Kreuzblütengewächse')

const FAMILIEN = gen(
  fa.classify(
    'art-familie',
    'Zu welcher Pflanzenfamilie gehört die Art? Ordne zu.',
    ['Kreuzblütler', 'Lippenblütler', 'Schmetterlingsblütler'],
    [
      ['Winterraps', 0],
      ['Hirtentäschelkraut', 0],
      ['Weiße Taubnessel', 1],
      ['Echter Salbei', 1],
      ['Gartenerbse', 2],
      ['Rotklee', 2],
    ],
    'Raps und Hirtentäschel haben vier kreuzförmig stehende Kronblätter. Taubnessel und Salbei besitzen Lippenblüten, Erbse und Klee Schmetterlingsblüten.',
    'Pflanzenfamilien fassen Arten mit ähnlichem Blütenbau zusammen. Der Bau der Blüte ist zuverlässiger als die Farbe.',
  ),
  fa.match(
    'merkmale',
    'Ordne jeder Familie ihr typisches Merkmal zu. Ein Merkmal passt zu keiner dieser Familien.',
    ['Kreuzblütler', 'Lippenblütler', 'Schmetterlingsblütler'],
    [
      'Vier Kronblätter stehen kreuzförmig',
      'Blüte mit Ober- und Unterlippe und vierkantigem Stängel',
      'Blüte mit Fahne, zwei Flügeln und Schiffchen',
    ],
    'Viele kleine Blüten in einem schirmförmigen Blütenstand',
    'Der Name der Familie beschreibt jeweils die Blütenform. Das Merkmal, das übrig bleibt, gehört zu den Doldenblütlern.',
    'Die Blütenform lässt sich gut mit der Lupe untersuchen. Zählen und Beschreiben der Blütenteile hilft beim Bestimmen.',
  ),
  fa.cause(
    'nutzung',
    'Wofür nutzen Menschen diese Pflanzen? Ordne jeder Pflanze die Nutzung zu. Eine Nutzung bleibt übrig.',
    [
      ['Winterraps', 'Speiseöl aus den Samen'],
      ['Pfefferminze', 'Tee und Gewürz aus den Blättern'],
      ['Gartenerbse', 'Eiweißreiche Samen als Gemüse'],
    ],
    ['Faserstoffe für Kleidung'],
    'Raps liefert Öl, Pfefferminze ätherische Öle für Tee und Gewürze, Erbsen eiweißreiche Nahrung. Die jeweilige Nutzung hängt mit den Inhaltsstoffen zusammen.',
    'Die Familien haben bedeutende Nutzpflanzen hervorgebracht. Ihre Bedeutung für Ernährung und Wirtschaft ist groß.',
  ),
  fa.cause(
    'anpassung',
    'Welche Besonderheit der Familie hat welche Wirkung? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Knöllchenbakterien an Schmetterlingsblütlern', 'Bodendüngung mit Stickstoff'],
      ['Duftdrüsen der Lippenblütler', 'Ätherische Öle, die duften und vor Fraß schützen'],
      ['Schote der Kreuzblütler', 'Springt bei Reife auf und entlässt die Samen'],
    ],
    ['Verschließt die Spaltöffnungen bei Trockenheit'],
    'Knöllchenbakterien machen Luftstickstoff für die Pflanze nutzbar, ätherische Öle schützen vor Fressfeinden. Die Schote öffnet sich beim Trocknen.',
    'Die Besonderheiten der Familien sind in der Landwirtschaft und im Garten nützlich. Sie beeinflussen, wie die Pflanzen angebaut und verwendet werden.',
  ),
  fa.classify(
    'frucht-typ',
    'Schote oder Hülse? Ordne die Pflanzen ihrer Fruchtform zu.',
    ['Schote', 'Hülse'],
    [
      ['Winterraps', 0],
      ['Hirtentäschelkraut', 0],
      ['Gartenerbse', 1],
      ['Lupine', 1],
    ],
    'Kreuzblütler bilden Schoten oder Schötchen. Schmetterlingsblütler bilden Hülsen.',
    'Bei der Schote verbindet eine Scheidewand die beiden Fruchtblatthälften. Eine Hülse springt entlang von zwei Nähten auf.',
  ),
  fa.mc(
    'taubnessel',
    'Woran erkennst du eine Weiße Taubnessel auch ohne Blüte als Lippenblütler?',
    'Vierkantiger Stängel, kreuzgegenständige Blätter',
    [
      'Runder Stängel, wechselständig stehende Blätter',
      'Gefiederte Blätter mit Ranken am Stängel',
      'Stängel mit dornigen Blättern und Stacheln',
    ],
    'Vierkantige Stängel und paarweise gegenüberstehende Blätter sind Merkmale der Lippenblütler. Die Blüte allein reicht daher nicht immer zur Bestimmung.',
    'Die Taubnessel gleicht äußerlich der Brennnessel, besitzt aber keine Brennhaare. Daher stammt ihr Name.',
  ),
  fa.multi(
    'schmetterlingsblueten',
    'Welche Pflanzen sind Schmetterlingsblütler?',
    ['Gartenerbse', 'Rotklee', 'Ackerbohne', 'Lupine'],
    ['Winterraps', 'Echter Salbei', 'Gänseblümchen'],
    'Erbse, Klee, Ackerbohne und Lupine tragen Schmetterlingsblüten und bilden Hülsen. Raps ist ein Kreuzblütler, Salbei ein Lippenblütler, Gänseblümchen ein Korbblütler.',
    'Schmetterlingsblütler sind für ihre eiweißreichen Samen bekannt. Viele von ihnen werden angebaut, um den Boden zu verbessern.',
  ),
  fa.mc(
    'staubblaetter-kreuz',
    'Wie viele Staubblätter hat die Blüte eines Kreuzblütlers typischerweise?',
    'Sechs, davon vier lange und zwei kurze',
    ['Acht, davon vier lange und vier kurze', 'Zehn, davon fünf lange und fünf kurze', 'Vier, davon zwei lange und zwei kurze'],
    'Die Kreuzblüte zeigt vier Kronblätter und sechs Staubblätter mit unterschiedlicher Länge. Dieses Muster ist bei Raps und Senf zu sehen.',
    'Die Staubblätter der Kreuzblütler stehen in zwei Kreisen. Dieses Muster ist ein sicheres Erkennungsmerkmal der Familie, etwa bei Raps und Senf.',
  ),
  fa.text(
    'kronblaetter-kreuz',
    'Wie viele Kronblätter hat die Blüte eines Kreuzblütlers?',
    ['4', 'vier'],
    '4',
    'Die vier Kronblätter bilden ein Kreuz. Davon stammt der Name der Familie.',
    'Der Blütenbau der Kreuzblütler ist sehr einheitlich. Dadurch ist die Familie gut zu erkennen, auch wenn Blütenfarbe und Wuchsform stark wechseln.',
  ),
  fa.cloze(
    'schote',
    'Ergänze den Fachbegriff.',
    'Kreuzblütler bilden als Frucht eine ___ oder ein kürzeres Schötchen.',
    [['Schote']],
    'Die Schote ist eine längliche Frucht, die sich an zwei Seiten öffnet.',
    'Diese längliche Frucht öffnet sich bei Reife an zwei Seiten. Die Samen sitzen an einer Scheidewand in der Mitte.',
  ),
  fa.cloze(
    'knoellchen',
    'Ergänze das fehlende Wort.',
    'An den Wurzeln der Schmetterlingsblütler leben ___, die Stickstoff aus der Luft nutzbar machen.',
    [['Knöllchenbakterien', 'Bakterien', 'Knöllchen-Bakterien']],
    'Die Bakterien siedeln in kleinen Wurzelknöllchen und versorgen die Pflanze mit Stickstoffverbindungen.',
    'Die Wurzeln dieser Pflanzenfamilie bilden kleine Verdickungen, in denen Kleinstlebewesen siedeln. Beide Partner profitieren davon.',
  ),
  fa.classify(
    'bedeutung',
    'Ökologische oder ökonomische Bedeutung? Ordne die Aussagen zu.',
    ['Ökologische Bedeutung', 'Ökonomische Bedeutung'],
    [
      ['Rotklee reichert den Boden mit Stickstoff an', 0],
      ['Rapsöl wird als Speiseöl verkauft', 1],
      ['Rapsfelder bieten Bienen im Frühjahr Nahrung', 0],
      ['Erbsen werden als Nahrungsmittel geerntet und gehandelt', 1],
    ],
    'Ökologisch heißt, die Pflanze nützt der Natur und anderen Lebewesen. Ökonomisch steht für den wirtschaftlichen Nutzen für den Menschen.',
    'Viele Nutzpflanzen sind in beiden Hinsichten bedeutsam. Rotklee ist als Futterpflanze wirtschaftlich wichtig und verbessert zugleich den Boden.',
  ),
  fa.sort(
    'raps-jahr',
    'Ordne die Entwicklung eines Rapsfeldes im Jahreslauf (Aussaat zuerst).',
    [
      'Aussaat im Spätsommer',
      'Blüte im Frühjahr mit gelben Blüten',
      'Bestäubung durch Bienen',
      'Die Schoten reifen und trocknen',
      'Ernte der Samen im Sommer',
    ],
    'Winterraps wird im Spätsommer ausgesät und überwintert als Pflanzenrosette. Nach der Blüte im Frühjahr reifen im Sommer die Schoten.',
    'Die Rapsblüte fällt oft mit einem reichen Nahrungsangebot für Bienen zusammen. Das Öl wird aus den ausgereiften Samen gewonnen.',
  ),
  fa.mc(
    'gruenduengung',
    'Landwirte säen auf Brachflächen oft Lupine oder Klee, bevor sie das Feld umpflügen. Welcher Grund steckt dahinter?',
    'Sie düngen den Boden mit Stickstoffverbindungen',
    [
      'Die Pflanzen binden Wasser für den Sommer',
      'Die Blüten halten Schädlinge vom Feld ab',
      'Ihre Samen werden an die Tiere verfüttert',
    ],
    'Die Pflanzen werden eingearbeitet, und die in ihnen gebundenen Stickstoffverbindungen stehen der nächsten Kultur zur Verfügung. So spart man Dünger.',
    'Diese Art der Bodenverbesserung nennt man Gründüngung. Sie nutzt eine Zusammenarbeit von Pflanzenwurzeln mit Kleinstlebewesen.',
  ),
  fa.text(
    'lippe-name',
    'Welche Pflanzenfamilie hat Blüten mit Ober- und Unterlippe?',
    ['Lippenblütler', 'Lippenblütengewächse', 'Lamiaceae'],
    'Lippenblütler',
    'Die zweilippige Blüte ist namensgebend. Salbei, Thymian und Taubnessel gehören dazu.',
    'Die untere Blütenhälfte dient Insekten oft als Landeplatz. Die obere schützt die Staubblätter.',
  ),
  fa.multi(
    'lippenbluetler-merkmale',
    'Welche Merkmale sind typisch für Lippenblütler?',
    ['Vierkantiger Stängel', 'Gegenständige Blätter', 'Ober- und Unterlippe der Blüte'],
    ['Hülse als Frucht', 'Vier Kronblätter in Kreuzform', 'Wurzelknöllchen mit Bakterien'],
    'Lippenblütler erkennt man an Stängel, Blattstellung und Blütenform. Hülsen und Wurzelknöllchen gehören zu den Schmetterlingsblütlern, die Kreuzform zu den Kreuzblütlern.',
    'Viele Lippenblütler duften wegen ihrer ätherischen Öle. Deshalb werden sie als Gewürz- und Teepflanzen genutzt.',
  ),
)

// ═══ LB1 · Bestimmen, Blütendiagramm und Herbarium (bisher leer) ═════════════

const be = bank('bestimmung', 'Wikipedia: Bestimmungsschlüssel', 'https://de.wikipedia.org/wiki/Bestimmungsschlüssel')

/** Schlüssel A (Laubbaumblätter) – steht in den Aufgaben, damit sie auch gedruckt lösbar sind. */
const KEY_A =
  'Bestimmungsschlüssel für Laubblätter: ' +
  '1a Blattrand gelappt – weiter bei 2. 1b Blattrand nicht gelappt – weiter bei 3. ' +
  '2a Lappen abgerundet – Stieleiche. 2b Lappen spitz – Spitzahorn. ' +
  '3a Blattrand glatt – Rotbuche. 3b Blattrand gesägt – weiter bei 4. ' +
  '4a Blattgrund herzförmig – Winterlinde. 4b Blattgrund keilförmig, Blatt rautenförmig – Hängebirke.'

/** Schlüssel B (Wiesen- und Ackerblumen). */
const KEY_B =
  'Bestimmungsschlüssel für Blütenpflanzen: ' +
  '1a Blüten gelb – weiter bei 2. 1b Blüten nicht gelb – weiter bei 3. ' +
  '2a Blütenstand ein Körbchen mit vielen Zungenblüten – Löwenzahn. 2b Vier kreuzförmige Kronblätter – Winterraps. ' +
  '3a Weißes Körbchen mit gelber Mitte – Gänseblümchen. 3b Roter Blütenkopf aus vielen Schmetterlingsblüten – Rotklee.'

const BESTIMMUNG = gen(
  be.sort(
    'weg-linde',
    `${KEY_A} Ein Blatt ist nicht gelappt, am Rand gesägt und am Grund herzförmig. Ordne die Schritte des Bestimmungsweges (erster Schritt zuerst).`,
    [
      '1b: Blattrand nicht gelappt – weiter bei 3',
      '3b: Blattrand gesägt – weiter bei 4',
      '4a: Blattgrund herzförmig – Winterlinde',
    ],
    'Man arbeitet den Schlüssel von Nummer 1 aus ab. Jede Entscheidung führt zur nächsten Nummer, bis ein Artname erscheint.',
    'Ein Bestimmungsschlüssel stellt immer zwei Möglichkeiten zur Wahl. Die Schlüsselnummern verweisen auf die nächste Entscheidung.',
  ),
  be.text(
    'weg-ahorn',
    `${KEY_A} Ein Blatt hat einen gelappten Rand, die Lappen laufen spitz zu. Welche Art ist es?`,
    ['Spitzahorn', 'Ahorn'],
    'Spitzahorn',
    'Das Blatt ist gelappt (1a) und die Lappen sind spitz (2b). Das führt zum Spitzahorn.',
    'Beim Bestimmen vergleicht man immer nur die im Schlüssel genannten Merkmale. Der Blattrand ist eines der wichtigsten Merkmale bei Laubbäumen.',
  ),
  be.text(
    'weg-buche',
    `${KEY_A} Ein Blatt ist nicht gelappt und hat einen glatten Blattrand (Weg 1b, 3a). Wie heißt die Art?`,
    ['Rotbuche', 'Buche'],
    'Rotbuche',
    'Auf 1b folgt 3, dort steht bei glattem Rand Rotbuche. Man muss nur den Weg im Schlüssel nachverfolgen.',
    'Dieser Laubbaum gehört zu den häufigsten in sächsischen Wäldern. Sein Blattrand ist glatt oder nur leicht gewellt.',
  ),
  be.sort(
    'weg-rotklee',
    `${KEY_B} Du hast eine Pflanze mit rotem Blütenkopf aus vielen Schmetterlingsblüten. Ordne die Schritte des Bestimmungsweges (erster Schritt zuerst).`,
    [
      '1b: Blüten nicht gelb – weiter bei 3',
      '3b: Roter Blütenkopf aus vielen Schmetterlingsblüten – Rotklee',
    ],
    'Der Schlüssel beginnt mit der Blütenfarbe und führt dann weiter. Bei einer roten Blüte geht es zu Nummer 3.',
    'Die Blütenfarbe ist ein auffälliges Merkmal, reicht aber allein nicht für sichere Bestimmung. Deshalb folgen meist weitere Entscheidungen.',
  ),
  be.mc(
    'weg-raps',
    `${KEY_B} Die Pflanze hat gelbe Blüten mit vier kreuzförmigen Kronblättern. Welche Art ergibt der Schlüssel?`,
    'Winterraps',
    ['Löwenzahn', 'Gänseblümchen', 'Rotklee'],
    'Gelbe Blüten führen zu 2, vier kreuzförmige Kronblätter dann zu Winterraps. Der Löwenzahn hätte ein Körbchen mit vielen Zungenblüten.',
    'Die Stellung der Kronblätter ist ein Familienmerkmal. Sie gehört zu den auffälligsten Blütenmerkmalen.',
  ),
  be.sort(
    'herbarium-schritte',
    'Ordne die Schritte beim Anlegen eines Herbarblattes (erster Schritt zuerst).',
    [
      'Pflanze vorsichtig sammeln und Fundort notieren',
      'Pflanze zwischen Zeitungspapier legen und beschweren',
      'Die Pflanze vollständig trocknen lassen',
      'Auf einen Papierbogen befestigen',
      'Name, Fundort und Datum aufschreiben',
    ],
    'Die Pflanze wird erst gepresst und getrocknet, bevor sie aufgeklebt wird. Am Ende gehört die Beschriftung auf das Blatt.',
    'Beim Trocknen wird den Pflanzenteilen das Wasser entzogen, sodass sie nicht schimmeln. So bleiben Pflanzenmerkmale über viele Jahre erhalten.',
  ),
  be.multi(
    'herbarblatt-angaben',
    'Welche Angaben gehören auf ein Herbarblatt?',
    ['Name der Pflanze', 'Fundort der Pflanze', 'Funddatum der Pflanze'],
    ['Kaufpreis der Pflanze', 'Lieblingsfarbe des Sammlers', 'Wetter des Vortages'],
    'Ohne Name, Fundort und Datum ist ein Herbarbeleg wissenschaftlich kaum zu gebrauchen. Preis und Lieblingsfarbe haben mit der Pflanze nichts zu tun.',
    'Die Angaben ermöglichen es, den Fund später zu überprüfen und mit anderen zu vergleichen. Häufig wird auch der Name des Sammlers notiert.',
  ),
  be.mc(
    'geschuetzt',
    'Für ein Herbarium sollst du Pflanzen sammeln. Warum darfst du geschützte Arten nicht pflücken?',
    'Sie sind selten und sollen erhalten bleiben',
    [
      'Sie lassen sich nicht pressen und trocknen',
      'Sie sind alle für Menschen giftig',
      'Sie haben im Frühjahr keine Blüten',
    ],
    'Geschützte Arten stehen unter Naturschutz, weil ihr Bestand gefährdet ist. Pflücken oder Ausgraben ist verboten.',
    'Es genügt meist, ein einzelnes Exemplar häufiger Arten zu sammeln. Seltene Pflanzen werden nur fotografiert.',
  ),
  be.mc(
    'bluetendiagramm',
    'Was zeigt ein Blütendiagramm?',
    'Die Anordnung und Zahl der Blütenteile als Grundriss von oben',
    [
      'Die Entwicklung der Blüte in den Jahreszeiten',
      'Die Anzahl der Besucher einer Blüte pro Tag',
      'Die Größe der Blüte in einem Koordinatensystem',
    ],
    'Das Blütendiagramm ist eine Zeichnung der Blüte von oben. Es zeigt Kelch, Krone, Staubblätter und Fruchtblätter in ihrer Lage.',
    'Mit dem Blütendiagramm lassen sich Blüten verschiedener Familien vergleichen. Es ist ein Hilfsmittel beim Bestimmen.',
  ),
  be.text(
    'diagramm-zaehlen',
    'Eine Rapsblüte hat in dieser Aufgabe 6 Staubblätter und 2 Fruchtblätter. Wie viele Staub- und Fruchtblätter hat sie zusammen?',
    ['8', 'acht'],
    '8',
    'Die Fortpflanzungsorgane zählen zusammen: 6 + 2 = 8. Diese Zahlen trägt man ins Blütendiagramm ein.',
    'Im Blütendiagramm bekommt jeder Blattkreis eigene Symbole. So kann man die Zahl der Teile pro Kreis ablesen.',
  ),
  be.classify(
    'merkmalsarten',
    'Zu welchem Pflanzenteil gehört das Bestimmungsmerkmal? Ordne zu.',
    ['Blatt', 'Blüte', 'Stängel'],
    [
      ['Blattrand gesägt', 0],
      ['Netzartige Blattadern', 0],
      ['Zahl der Kronblätter', 1],
      ['Blütenfarbe', 1],
      ['Stängelquerschnitt vierkantig', 2],
      ['Behaarung des Stängels', 2],
    ],
    'Beim Bestimmen betrachtet man gezielt die Teile Blatt, Blüte und Stängel. Aus allen Merkmalen zusammen ergibt sich die Art.',
    'Je mehr Merkmale man prüft, desto sicherer ist das Ergebnis. Ein Bestimmungsschlüssel nutzt meist nur die eindeutigsten Merkmale.',
  ),
  be.cloze(
    'dichotom',
    'Ergänze die Zahl.',
    'In einem dichotomen Bestimmungsschlüssel stehen bei jedem Schritt ___ Möglichkeiten zur Wahl.',
    [['zwei', '2']],
    'Bei jedem Schritt entscheidet man sich für eine von zwei Aussagen.',
    'Der Name stammt aus dem Griechischen und beschreibt eine Verzweigung wie bei einer Gabel. Dadurch ist die Bestimmung Schritt für Schritt nachvollziehbar.',
  ),
  be.cloze(
    'herbarium-wort',
    'Ergänze den Fachbegriff.',
    'Eine Sammlung getrockneter, aufgeklebter und beschrifteter Pflanzen nennt man ___.',
    [['Herbarium']],
    'Ein Herbarium dient zum Aufbewahren und Vergleichen von Pflanzenbelegen.',
    'Solche Sammlungen werden von Schulen und Forschungsinstituten angelegt. Manche sind über 100 Jahre alt.',
  ),
  be.multi(
    'sorgfalt',
    'Was solltest du beim Bestimmen einer Pflanze beachten?',
    ['Mehrere Merkmale nacheinander prüfen', 'Mit der Lupe feine Teile ansehen', 'Das Ergebnis mit einer Abbildung vergleichen'],
    ['Nur nach der Blütenfarbe entscheiden', 'Die Pflanze ausreißen, um die Wurzel zu sehen', 'Den Schlüssel von hinten lesen'],
    'Sicheres Bestimmen braucht mehrere Merkmale und einen Abgleich mit Abbildungen. Allein die Blütenfarbe führt leicht zu Fehlern.',
    'Pflanzen sollten möglichst am Standort untersucht werden. Dadurch bleibt die Natur geschützt und die Merkmale werden nicht beschädigt.',
  ),
  be.match(
    'fachbegriffe',
    'Ordne jeden Begriff seiner Erklärung zu. Eine Erklärung passt zu keinem Begriff.',
    ['Bestimmungsschlüssel', 'Herbarium', 'Blütendiagramm', 'Fundort'],
    [
      'Anleitung mit Entscheidungen, die zum Artnamen führt',
      'Sammlung gepresster und getrockneter Pflanzen',
      'Zeichnung der Blütenteile im Grundriss',
      'Stelle, an der eine Pflanze gesammelt wurde',
    ],
    'Pflanzenteil, der Wasser aufnimmt',
    'Jeder Begriff gehört zu einem Arbeitsschritt beim Bestimmen und Sammeln. Der Fundort wird auf dem Herbarblatt vermerkt.',
    'Wer Pflanzen bestimmt, verwendet Fachbegriffe genau. So können andere die Ergebnisse nachvollziehen.',
  ),
  be.cause(
    'werkzeug',
    'Welches Hilfsmittel hilft bei welcher Aufgabe? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Lupe', 'Feine Blütenteile erkennen'],
      ['Pinzette', 'Blütenteile ohne Beschädigung zerlegen'],
      ['Zeitungspapier mit Gewicht', 'Pflanzen pressen und trocknen'],
    ],
    ['Pflanze im Boden verankern'],
    'Lupe und Pinzette erleichtern das genaue Untersuchen, Papier und Gewicht trocknen die Pflanze. Jedes Hilfsmittel erfüllt eine feste Aufgabe.',
    'Die Ausrüstung für das Bestimmen ist einfach und robust. Sie lässt sich gut für den Unterrichtsgang mitnehmen.',
  ),
)

// ═══ LB1 · Bäume und Holzpflanzen ════════════════════════════════════════════

const ba = bank('baeume', 'Wikipedia: Baum', 'https://de.wikipedia.org/wiki/Baum')

const BAEUME = gen(
  ba.classify(
    'laub-nadel',
    'Laub- oder Nadelbaum? Ordne die Bäume zu.',
    ['Laubbaum', 'Nadelbaum'],
    [
      ['Rotbuche', 0],
      ['Fichte', 1],
      ['Spitzahorn', 0],
      ['Waldkiefer', 1],
      ['Winterlinde', 0],
      ['Weißtanne', 1],
    ],
    'Rotbuche, Ahorn und Linde tragen flache Laubblätter. Fichte, Kiefer und Tanne haben Nadeln und bilden Zapfen.',
    'Die meisten Nadelbäume sind immergrün. Laubbäume der gemäßigten Zone werfen ihre Blätter im Herbst ab.',
  ),
  ba.match(
    'stamm-schichten',
    'Ordne jeder Schicht des Baumstammes ihre Aufgabe zu. Eine Aufgabe passt zu keiner Schicht.',
    ['Borke', 'Bast', 'Kambium', 'Holz'],
    [
      'Schützt vor Verletzung, Frost und Austrocknung',
      'Leitet Zucker von den Blättern nach unten',
      'Teilungsgewebe, das neues Holz und neuen Bast bildet',
      'Leitet Wasser nach oben und gibt dem Stamm Festigkeit',
    ],
    'Speichert Pollen für die Bestäubung',
    'Die Rinde besteht aus Borke und Bast, das Kambium liegt zwischen Bast und Holz. Das Holz macht den größten Teil des Stammes aus.',
    'Der Stamm trägt die Krone und verbindet Wurzel und Blätter. Er wächst jedes Jahr in die Dicke.',
  ),
  ba.sort(
    'stamm-aufbau',
    'Ordne die Schichten eines Baumstammes im Querschnitt von außen nach innen (äußerste Schicht zuerst).',
    ['Borke', 'Bast', 'Kambium', 'Holz', 'Mark'],
    'Von außen nach innen folgen Borke, Bast, Kambium, Holz und Mark. Das Kambium ist ein dünner, wachsender Ring.',
    'Das Mark in der Mitte ist bei älteren Bäumen oft kaum noch zu erkennen. Der Großteil des Stammquerschnitts besteht aus Holz.',
  ),
  ba.text(
    'ringe-zaehlen',
    'Ein Baum wurde in Bodennähe gefällt. Am Stumpf zählt man 38 Jahresringe. Wie viele Jahre ist der Baum ungefähr gewachsen?',
    ['38', 'etwa 38', 'ungefähr 38'],
    '38',
    'Der Baum bildet in jedem Jahr einen Jahresring. Die Zahl der Ringe entspricht deshalb ungefähr dem Alter.',
    'Direkt über dem Boden gezählte Ringe geben das Alter am genauesten an. In größerer Höhe fehlen die ersten Jahre.',
  ),
  ba.text(
    'ringe-trocken',
    'Ein Baum hat 40 Jahresringe. Die 12 jüngsten Ringe sind auffallend schmal, weil es viele trockene Jahre gab. In wie vielen Jahren wuchs der Baum unter besseren Bedingungen?',
    ['28'],
    '28',
    '40 − 12 = 28. In den 28 älteren Jahren war das Wachstum besser, die 12 schmalen Ringe zeigen Trockenjahre.',
    'Die Breite der Jahresringe hängt von Wasser, Wärme und Nährstoffen ab. Aus ihnen lässt sich ein Stück Wettergeschichte ablesen.',
  ),
  ba.mc(
    'ring-entstehung',
    'Wie kommt ein Jahresring im Holz zustande?',
    'Im Frühjahr wächst weites, helles Holz, im Spätsommer enges, dunkles Holz',
    [
      'Jedes Jahr entsteht eine Schicht Borke, die sich nach innen schiebt',
      'Der Bast bildet nach innen jährlich einen Ring',
      'Die Wurzel gibt jedes Jahr einen Ring an den Stamm ab',
    ],
    'Das Kambium bildet im Jahr nacheinander helles, weitlumiges Frühholz und dunkleres Spätholz. Beide zusammen sind ein Ring.',
    'Im Winter ruht das Wachstum, daher gibt es scharfe Grenzen zwischen den Jahren. In den Tropen mit gleichmäßigem Klima fehlen oft deutliche Ringe.',
  ),
  ba.cause(
    'ring-umwelt',
    'Was verraten die Jahresringe über die Umwelt? Ordne jeder Beobachtung die Deutung zu. Eine Deutung bleibt übrig.',
    [
      ['Ein breiter Jahresring', 'Das Jahr war warm und feucht'],
      ['Ein sehr schmaler Jahresring', 'Es herrschte Trockenheit oder Kälte'],
      ['Die Grenze zwischen zwei Jahresringen', 'Im Winter ruhte das Wachstum'],
    ],
    ['Der Baum wurde von Insekten bestäubt'],
    'Gutes Wetter fördert das Dickenwachstum, ungünstiges Wetter hemmt es. Die Grenze entsteht durch die Winterruhe.',
    'Forschende nutzen Jahresringe, um das Klima vergangener Zeiten zu untersuchen. Diese Methode heißt Dendrochronologie.',
  ),
  ba.cause(
    'anpassung',
    'Wie hilft diese Besonderheit dem Baum? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Nadeln mit Wachsschicht', 'Der Wasserverlust im Winter bleibt gering'],
      ['Laubfall im Herbst', 'Weniger Verdunstung bei gefrorenem Boden'],
      ['Tiefe Pfahlwurzel der Eiche', 'Guter Halt bei Sturm'],
    ],
    ['Der Baum benötigt keine Sonne mehr'],
    'Nadeln, Laubfall und Wurzelform sind Anpassungen an Standort und Jahreszeit. Sie helfen den Bäumen, Frost, Trockenheit und Wind zu überstehen.',
    'Im Winter kann die Wurzel aus gefrorenem Boden kein Wasser aufnehmen. Wer weniger Blattfläche hat, verliert weniger Wasser.',
  ),
  ba.mc(
    'fichte-nadeln',
    'Wann wirft eine Fichte ihre Nadeln ab?',
    'Nadeln bleiben mehrere Jahre und werden nach und nach ersetzt',
    [
      'Alle Nadeln fallen im Herbst auf einmal vom Baum ab',
      'Alle Nadeln fallen im Frühjahr gleichzeitig vom Baum ab',
      'Die Nadeln fallen nie ab und wachsen immer weiter',
    ],
    'Eine Fichte ist immergrün, weil ihre Nadeln etwa fünf bis sieben Jahre alt werden. Jedes Jahr kommen neue Nadeln hinzu.',
    'Nur wenige Nadelbäume wie die Lärche werfen ihre Nadeln im Herbst ab. Die meisten erscheinen deshalb das ganze Jahr über grün.',
  ),
  ba.match(
    'fruechte-baeume',
    'Welche Frucht gehört zu welchem Baum? Ordne zu. Ein Baum passt zu keiner Frucht.',
    ['Eichel', 'Bucheckern', 'Hängender Zapfen', 'Propellerfrucht'],
    ['Stieleiche', 'Rotbuche', 'Fichte', 'Spitzahorn'],
    'Weide',
    'Eichel, Bucheckern, Zapfen und Flügelfrucht sind typische Früchte. Sie dienen vielen Tieren als Nahrung und werden zur Verbreitung genutzt.',
    'Anhand der Früchte lassen sich Bäume auch im Herbst und Winter erkennen. Häufig bleiben sie am Boden liegen.',
  ),
  ba.cloze(
    'kambium',
    'Ergänze den Fachbegriff.',
    'Zwischen Bast und Holz liegt das ___, das ständig neue Zellen bildet.',
    [['Kambium']],
    'Das Kambium ist ein Teilungsgewebe und bewirkt das Dickenwachstum des Stammes.',
    'Dieses Gewebe bildet nach außen Bast und nach innen Holz. Ohne es würde ein Baum nicht in die Dicke wachsen.',
  ),
  ba.multi(
    'stamm-aussagen',
    'Welche Aussagen zum Baumstamm sind richtig?',
    ['Im Holz steigt Wasser nach oben', 'Im Bast fließt Zucker nach unten', 'Das Kambium bildet neues Holz'],
    ['Das Mark bildet die Jahresringe', 'Die Borke leitet das Wasser zu den Blättern'],
    'Wasser und Zucker werden in getrennten Leitungsbahnen transportiert. Jahresringe entstehen durch das Kambium, nicht durch das Mark.',
    'Wird ein Ring Rinde rund um den Stamm entfernt, verliert der Baum die Zuckerleitung nach unten. Der Baum stirbt dann nach einiger Zeit ab.',
  ),
  ba.match(
    'nadelbaeume',
    'Welche Besonderheit passt zu welchem Nadelbaum? Ordne zu. Eine Beschreibung passt zu keinem Baum.',
    ['Waldkiefer', 'Fichte', 'Weißtanne', 'Europäische Lärche'],
    [
      'Zwei Nadeln sitzen paarweise zusammen',
      'Einzelne spitze Nadeln, Zapfen hängen nach unten',
      'Flache Nadeln, Zapfen stehen aufrecht',
      'Nadeln in Büscheln, im Herbst abgeworfen',
    ],
    'Breite Blätter mit gesägtem Rand',
    'Bei Kiefer sitzen die Nadeln zu zweit am Zweig, bei der Lärche in Büscheln. Fichtenzapfen hängen herab, Tannenzapfen stehen aufrecht auf den Zweigen.',
    'Die Merkmale von Nadeln und Zapfen helfen beim Erkennen der Nadelbaumarten im Wald. Auch die Stellung der Zapfen am Zweig ist ein gutes Unterscheidungsmerkmal.',
  ),
  ba.classify(
    'baum-strauch',
    'Baum oder Strauch? Ordne die Holzpflanzen zu.',
    ['Baum', 'Strauch'],
    [
      ['Spitzahorn', 0],
      ['Schwarzer Holunder', 1],
      ['Waldkiefer', 0],
      ['Haselstrauch', 1],
    ],
    'Bäume haben einen einzelnen Hauptstamm mit Krone. Sträucher verzweigen sich schon in Bodennähe in mehrere Triebe.',
    'Beide gehören zu den Holzpflanzen, weil ihre Sprossachsen verholzen. Der Unterschied liegt im Wuchs und nicht im Bau des Holzes.',
  ),
  ba.mc(
    'laubfall',
    'Warum werfen viele Laubbäume im Herbst ihre Blätter ab?',
    'Im Winter wäre der Wasserverlust über die Blätter zu groß',
    [
      'Die Blätter sind nach dem Sommer vollständig verbraucht',
      'Der Baum kann im Winter nur Sauerstoff aufnehmen',
      'Bäume sparen Platz für die Knospen im Stamm',
    ],
    'Im Winter kann die Wurzel aus dem Boden kaum Wasser aufnehmen. Ohne Blätter verdunstet der Baum viel weniger und übersteht die kalte Zeit.',
    'Vor dem Laubfall werden wertvolle Stoffe aus dem Blatt in den Stamm zurückgeholt. Dabei verschwindet das Grün und andere Farbstoffe werden sichtbar.',
  ),
  ba.sort(
    'baum-jahreslauf',
    'Ordne den Jahreslauf einer Rotbuche (Frühling zuerst).',
    [
      'Austrieb der Blätter im Frühling',
      'Voll belaubte Krone im Sommer',
      'Herbstfärbung der Blätter',
      'Laubfall im Spätherbst',
      'Winterruhe mit Knospen',
    ],
    'Der Jahreslauf folgt den Jahreszeiten. Nach der Winterruhe treibt die Rotbuche im Frühling neu aus.',
    'Die Knospen für das nächste Jahr werden bereits im Sommer angelegt. Sie sind im Winter durch Knospenschuppen geschützt.',
  ),
  ba.text(
    'borke-wort',
    'Wie heißt die äußere, schützende Schicht des Baumstammes?',
    ['Borke', 'Rinde'],
    'Borke',
    'Die Borke schützt vor Verletzung, Frost und Austrocknung. Bei vielen Arten ist sie rissig und dick.',
    'Jede Baumart hat eine typische äußere Schicht, die man zum Erkennen nutzen kann. Bei der Rotbuche bleibt sie lange glatt, bei der Eiche reißt sie früh tief ein.',
  ),
)

// ═══ LB3 · Wirbellose und Wirbeltiere vergleichen ════════════════════════════

const sy = bank('system', 'Wikipedia: Systematik (Biologie)', 'https://de.wikipedia.org/wiki/Systematik_(Biologie)')

const SYSTEMATIK = gen(
  sy.classify(
    'wirbellos-wirbeltier',
    'Wirbellos oder Wirbeltier? Ordne die Tiere zu.',
    ['Wirbellose', 'Wirbeltiere'],
    [
      ['Regenwurm', 0],
      ['Karpfen', 1],
      ['Weinbergschnecke', 0],
      ['Zauneidechse', 1],
      ['Honigbiene', 0],
      ['Kreuzotter', 1],
    ],
    'Karpfen, Eidechse und Kreuzotter haben eine Wirbelsäule. Regenwurm, Weinbergschnecke und Honigbiene besitzen keine.',
    'Mehr als 95 von 100 Tierarten sind wirbellos. Die Gruppe der Wirbellosen umfasst deshalb viele verschiedene Baupläne.',
  ),
  sy.classify(
    'wirbellose-gruppen',
    'Zu welcher Gruppe der Wirbellosen gehört das Tier? Ordne zu.',
    ['Insekten', 'Spinnentiere', 'Krebstiere', 'Weichtiere', 'Hohltiere'],
    [
      ['Maikäfer', 0],
      ['Kreuzspinne', 1],
      ['Flusskrebs', 2],
      ['Weinbergschnecke', 3],
      ['Qualle', 4],
    ],
    'Der Maikäfer hat sechs Beine, die Kreuzspinne acht. Krebs, Schnecke und Qualle unterscheiden sich im Bau von beiden.',
    'Zur Einteilung nutzt man den Körperbau. Gliederfüßer wie Insekten, Spinnentiere und Krebstiere haben gegliederte Beine.',
  ),
  sy.match(
    'gruppen-merkmale',
    'Ordne jeder Tiergruppe ihr typisches Merkmal zu. Ein Merkmal passt zu keiner dieser Gruppen.',
    ['Gliederfüßer', 'Weichtiere', 'Ringelwürmer', 'Wirbeltiere'],
    [
      'Gegliederte Beine und Panzer aus Chitin',
      'Weicher Körper mit Fuß und oft einer Kalkschale',
      'Körper aus vielen gleichartigen Ringen',
      'Innenskelett mit Wirbelsäule',
    ],
    'Nesselzellen zum Beutefang',
    'Die Merkmale sind wichtige Kennzeichen der Gruppen. Nesselzellen finden sich bei Hohltieren, die hier nicht gefragt sind.',
    'Mit wenigen Merkmalen lässt sich ein Tier oft einer Gruppe zuordnen. Dafür muss man das Tier genau betrachten.',
  ),
  sy.sort(
    'rangstufen',
    'Ordne die Rangstufen der Systematik vom umfassendsten zum engsten Rang (größte Gruppe zuerst).',
    ['Reich', 'Stamm', 'Klasse', 'Ordnung', 'Familie', 'Gattung', 'Art'],
    'Jede Rangstufe fasst mehrere Einheiten der nächsten Stufe zusammen. Die Art ist die kleinste Einheit.',
    'Die Systematik bringt Lebewesen in ein hierarchisches System. Zu einem Reich gehören viele Stämme, zu einem Stamm viele Klassen und so weiter.',
  ),
  sy.match(
    'honigbiene-system',
    'So wird die Honigbiene eingeordnet. Ordne jeder Rangstufe den passenden Namen zu. Ein Name passt zu keiner Stufe.',
    ['Reich', 'Stamm', 'Klasse', 'Ordnung'],
    ['Tiere', 'Gliederfüßer', 'Insekten', 'Hautflügler'],
    'Wirbeltiere',
    'Die Honigbiene gehört zu den Tieren, zu den Gliederfüßern, den Insekten und der Ordnung der Hautflügler. Wirbeltiere sind ein eigener Stamm.',
    'Die Einordnung wird immer enger, bis die Art erreicht ist. Der Artname der Honigbiene besteht aus Gattungs- und Artbezeichnung.',
  ),
  sy.mc(
    'wirbelsaeule',
    'Welches Merkmal haben alle Wirbeltiere gemeinsam?',
    'Eine Wirbelsäule im Innenskelett',
    [
      'Ein Außenskelett aus Chitin',
      'Sechs Beine und zwei Flügelpaare',
      'Eine harte Schale aus Kalk außen',
    ],
    'Alle Wirbeltiere besitzen eine Wirbelsäule. Chitinpanzer, Schalen und sechs Beine kommen bei Wirbellosen vor.',
    'Fische, Lurche, Kriechtiere, Vögel und Säugetiere gehören zu den Wirbeltieren. Sie haben auch einen Schädel, der das Gehirn schützt.',
  ),
  sy.mc(
    'artenzahl',
    'Welche Gruppe stellt unter allen bekannten Tierarten den größten Anteil?',
    'Insekten',
    ['Fische', 'Säugetiere', 'Vögel'],
    'Insekten machen mehr als die Hälfte aller bekannten Tierarten aus. Wirbeltiere sind dagegen nur wenige Prozent.',
    'Von der gesuchten Gruppe sind bisher etwa eine Million Arten beschrieben. Forschende rechnen mit vielen weiteren unbekannten Arten.',
  ),
  sy.multi(
    'wirbellose-liste',
    'Welche Tiere sind Wirbellose?',
    ['Weinbergschnecke', 'Flusskrebs', 'Gartenkreuzspinne'],
    ['Erdkröte', 'Haubentaucher', 'Feldhase'],
    'Schnecke, Krebs und Spinne haben keine Wirbelsäule. Erdkröte, Haubentaucher und Hase besitzen sie.',
    'Auch Tiere mit Skelett können wirbellos sein, wenn dieses außen liegt. Das Skelett von Wirbeltieren liegt dagegen im Körperinneren.',
  ),
  sy.cause(
    'merkmal-gruppe',
    'Zu welcher Gruppe führt diese Merkmalskombination? Ordne zu. Eine Gruppe bleibt übrig.',
    [
      ['Sechs Beine, Flügel, Chitinpanzer', 'Insekt'],
      ['Acht Beine, Chitinpanzer, keine Fühler', 'Spinnentier'],
      ['Weicher Körper, Fuß, Kalkgehäuse', 'Weichtier'],
      ['Weicher Körper aus vielen Ringen, kein Skelett', 'Ringelwurm'],
    ],
    ['Wirbeltier'],
    'Man erkennt die Gruppen an der Zahl der Beine und an der Beschaffenheit von Körper und Skelett. Wirbeltiere haben eine Wirbelsäule.',
    'Zum Bestimmen vergleicht man Merkmale. Das gelingt auch an Fotos oder Zeichnungen.',
  ),
  sy.classify(
    'koerpertemperatur',
    'Wechselwarm oder gleichwarm? Ordne die Wirbeltiere zu.',
    ['Wechselwarm', 'Gleichwarm'],
    [
      ['Forelle', 0],
      ['Grasfrosch', 0],
      ['Amsel', 1],
      ['Fuchs', 1],
      ['Zauneidechse', 0],
      ['Igel', 1],
    ],
    'Fische, Lurche und Kriechtiere passen ihre Körpertemperatur an die Umgebung an. Vögel und Säugetiere halten sie nahezu konstant.',
    'Gleichwarme Tiere benötigen viel Nahrung, bleiben aber bei Kälte aktiv. Wechselwarme Tiere werden bei kühler Witterung träge.',
  ),
  sy.text(
    'beine-rechnen',
    'Eine Kreuzspinne hat 4 Beinpaare, ein Maikäfer hat 3 Beinpaare. Wie viele Beine haben beide Tiere zusammen?',
    ['14', 'vierzehn'],
    '14',
    'Die Spinne hat 8 Beine, der Käfer 6 Beine: 8 + 6 = 14. Die Beinzahl ist ein Merkmal zur Unterscheidung der Gruppen.',
    'Die Zahl der Beine unterscheidet verschiedene Gliederfüßer-Gruppen. Auch die Gliederung des Körpers ist ein Unterscheidungsmerkmal.',
  ),
  sy.cloze(
    'wirbellose-luecke',
    'Ergänze das fehlende Wort.',
    'Tiere ohne Wirbelsäule nennt man ___.',
    [['Wirbellose', 'wirbellos']],
    'Zu den Wirbellosen zählen die große Mehrheit aller Tierarten.',
    'Diese Gruppe ist keine einheitliche Verwandtschaftsgruppe. Sie fasst viele Tierstämme zusammen, die nur das Fehlen einer Wirbelsäule verbindet.',
  ),
  sy.multi(
    'wirbeltier-merkmale',
    'Welche Merkmale haben alle Wirbeltiere?',
    ['Wirbelsäule', 'Innenskelett', 'Schädel um das Gehirn'],
    ['Lungen', 'Gleichbleibende Körpertemperatur', 'Federn oder Haare'],
    'Lungen, Federn oder Haare und eine gleichbleibende Körpertemperatur treten nur bei einzelnen Klassen auf. Wirbelsäule, Innenskelett und Schädel zeigen alle Wirbeltiere.',
    'Die einzelnen Klassen der Wirbeltiere unterscheiden sich vor allem in Atmung, Haut und Fortpflanzung. Was alle verbindet, liegt im Bau des Körpers.',
  ),
  sy.sort(
    'wirbeltier-erdgeschichte',
    'Ordne die Wirbeltierklassen nach ihrem erstmaligen Auftreten in der Erdgeschichte (zuerst die älteste Klasse).',
    ['Fische', 'Lurche', 'Kriechtiere', 'Säugetiere'],
    'Die ersten Wirbeltiere lebten im Wasser, später eroberten Lurche und Kriechtiere das Land. Säugetiere erschienen noch später.',
    'Die zeitliche Folge deutet auf eine Entwicklung von Wasser- zu Landbewohnern hin. Fossilien belegen diese Reihenfolge.',
  ),
  sy.mc(
    'wal',
    'Ein Blauwal lebt im Meer. Warum zählt er nicht zu den Fischen, sondern zu den Säugetieren?',
    'Er atmet Luft und säugt seine Jungen',
    [
      'Er hat keine Wirbelsäule im Körper',
      'Er legt seine Eier am Strand ab',
      'Er besitzt Kiemenbögen und Schuppen',
    ],
    'Wale atmen Luft und füttern ihre lebend geborenen Jungen mit Milch. Das sind Merkmale der Säugetiere.',
    'Der Lebensraum allein entscheidet nicht über die Einordnung. Auch äußerliche Ähnlichkeiten wie die Körperform können täuschen.',
  ),
  sy.text(
    'rang-ueber-art',
    'Welche Rangstufe der Systematik steht direkt über der Art?',
    ['Gattung'],
    'Gattung',
    'Mehrere nahe verwandte Arten bilden eine Gattung. Mehrere Gattungen bilden eine Familie.',
    'Der wissenschaftliche Name einer Art besteht aus zwei Teilen. Beim Haushund lautet er zum Beispiel Canis familiaris.',
  ),
)

// ═══ LB3 · Außen- und Innenskelett vergleichen (bisher leer) ═════════════════

const sk = bank('skelett', 'Wikipedia: Skelett', 'https://de.wikipedia.org/wiki/Skelett')

const SKELETT = gen(
  sk.classify(
    'aussen-innen-tiere',
    'Außen- oder Innenskelett? Ordne die Tiere zu.',
    ['Außenskelett', 'Innenskelett'],
    [
      ['Hirschkäfer', 0],
      ['Hecht', 1],
      ['Edelkrebs', 0],
      ['Zauneidechse', 1],
      ['Hausspinne', 0],
      ['Feldhase', 1],
    ],
    'Käfer, Krebs und Spinne tragen einen Panzer aus Chitin. Hecht, Eidechse und Hase haben ein Skelett aus Knochen im Körperinneren.',
    'Das Außenskelett umgibt den Körper wie eine Rüstung. Ein Innenskelett wird von den Weichteilen umgeben.',
  ),
  sk.match(
    'skelettarten',
    'Welche Skelettart haben diese Tiere? Ordne zu. Eine Skelettart passt zu keinem Tier.',
    ['Maikäfer', 'Weinbergschnecke', 'Amsel', 'Regenwurm'],
    ['Chitinpanzer außen', 'Kalkschale', 'Knochenskelett innen', 'Hydroskelett aus Körperflüssigkeit und Muskeln'],
    'Skelett aus Zellulose',
    'Der Käfer trägt einen Panzer aus Chitin, die Schnecke ein Kalkhaus. Die Amsel hat Knochen, der Regenwurm stützt sich auf Flüssigkeit im Körper.',
    'Tiere stützen und bewegen ihren Körper auf verschiedene Weise. Dafür nutzen sie feste Skelette oder mit Flüssigkeit gefüllte Körperräume.',
  ),
  sk.cause(
    'bau-folge',
    'Welche Folge hat dieses Skelett für das Tier? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Starrer Chitinpanzer', 'Zum Wachsen muss sich das Tier häuten'],
      ['Knochen im Körperinneren', 'Das Skelett wächst mit dem Körper mit'],
      ['Kalkschale der Schnecke', 'Schutz für den weichen Körper'],
    ],
    ['Das Tier kann nicht atmen'],
    'Ein starrer Panzer wächst nicht mit und muss abgeworfen werden. Knochen werden vom Körper umgebaut und passen sich an.',
    'Während der Häutung ist ein Tier verletzlich, bis der neue Panzer erhärtet ist. Wirbeltiere müssen sich nicht häuten, weil ihr Skelett lebendes Gewebe ist.',
  ),
  sk.sort(
    'haeutung',
    'Ordne den Ablauf der Häutung eines Insekts (erster Schritt zuerst).',
    [
      'Der alte Panzer platzt am Rücken auf',
      'Das Tier zieht sich aus der alten Haut heraus',
      'Die neue Körperhülle ist noch weich und das Tier dehnt sich',
      'Der neue Panzer härtet aus',
    ],
    'Das Tier schlüpft aus dem zu engen Panzer und ist kurz weich. Danach erhärtet die neue Hülle.',
    'Bei den meisten Insekten finden Häutungen nur im Larvenstadium statt. Das ausgewachsene Insekt wächst nach der letzten Häutung nicht mehr.',
  ),
  sk.sort(
    'kriechen',
    'Ordne die Schritte der Fortbewegung eines Regenwurms (Beginn: Vorderende ist kurz und dick).',
    [
      'Das Vorderende wird durch Muskeln lang und dünn gestreckt',
      'Borsten am Vorderende verankern sich im Boden',
      'Das Hinterende wird nachgezogen und verkürzt sich',
      'Der Körper ist wieder kurz und dick, der nächste Schritt beginnt',
    ],
    'Der Regenwurm streckt sich und verankert sich, dann zieht er den Körper nach. So bewegt er sich Stück für Stück fort.',
    'Ring- und Längsmuskeln arbeiten gegen die Körperflüssigkeit. Diese Stützung durch Flüssigkeit nennt man Hydroskelett.',
  ),
  sk.mc(
    'chitin-wachstum',
    'Warum wachsen Käfer nur nach einer Häutung?',
    'Ihr Chitinpanzer ist starr und wächst nicht',
    [
      'Ihr Körper besteht nur aus Wasser',
      'Sie haben keine Muskeln im Körper',
      'Ihr Skelett besteht aus weichem Knorpel',
    ],
    'Der harte Panzer lässt sich nicht dehnen. Zum Wachsen muss er abgeworfen und durch einen größeren ersetzt werden.',
    'Der Chitinpanzer ist leicht und fest, setzt aber dem Wachstum Grenzen. Deshalb gibt es keine sehr großen Insekten.',
  ),
  sk.multi(
    'innenskelett-vorteile',
    'Welche Vorteile hat ein Innenskelett?',
    ['Es wächst mit dem Körper mit', 'Schädel und Rippen schützen Gehirn und Organe', 'Es kann große, schwere Körper tragen'],
    ['Es muss zum Wachsen abgestreift werden', 'Es besteht immer aus Chitin', 'Es liegt als Panzer außen um den Körper'],
    'Ein Innenskelett wird vom Körper umgebaut und kann so mitwachsen. Schädel und Brustkorb schützen empfindliche Organe.',
    'Auch große Landtiere wie Elefanten werden von ihrem Knochengerüst getragen. Muskeln setzen über Sehnen an den Knochen an.',
  ),
  sk.cloze(
    'chitin-luecke',
    'Ergänze das fehlende Wort.',
    'Der Panzer der Insekten und Krebse besteht aus ___.',
    [['Chitin']],
    'Chitin ist ein fester, aber leichter Baustoff.',
    'Dieser Stoff besteht aus Zuckerbausteinen und ist fest, aber leicht. Bei Krebsen wird der Panzer zusätzlich mit Kalk gehärtet.',
  ),
  sk.classify(
    'aussage-skelett',
    'Außen- oder Innenskelett? Ordne die Aussagen zu.',
    ['Außenskelett', 'Innenskelett'],
    [
      ['Muss beim Wachsen abgeworfen werden', 0],
      ['Besteht aus Knochen und Knorpel', 1],
      ['Umgibt den Körper wie eine Rüstung', 0],
      ['Wächst mit dem Körper mit', 1],
    ],
    'Außenskelette sind starr und müssen ersetzt werden. Innenskelette sind lebendiges Gewebe und wachsen mit.',
    'Wirbeltiere besitzen ein Innenskelett aus Knochen, bei manchen Fischen aus Knorpel. Gliederfüßer tragen ein Außenskelett aus Chitin.',
  ),
  sk.mc(
    'schneckenhaus',
    'Wie wächst das Schneckenhaus einer Weinbergschnecke?',
    'Am Mündungsrand wird neue Kalkschale angebaut',
    [
      'Die Schnecke wirft das alte Haus ab und bildet ein neues',
      'Das Haus bleibt immer gleich groß',
      'Es wächst von innen durch Quellen mit Wasser',
    ],
    'Die Schnecke baut ihr Haus am Rand der Mündung weiter. Das alte Haus wird dabei nicht abgeworfen.',
    'Das Schneckenhaus ist mit dem Körper verwachsen und wird vom Tier selbst gebildet. Deshalb gibt es bei Schnecken keine Häutung wie bei Insekten.',
  ),
  sk.text(
    'haeutung-wort',
    'Wie nennt man den Vorgang, bei dem Insektenlarven und Krebse ihren starren Panzer abwerfen?',
    ['Häutung', 'Häuten'],
    'Häutung',
    'Bei der Häutung wird der alte Panzer abgestreift und ein größerer neuer Panzer gebildet. Danach wächst das Tier ein Stück.',
    'Zwischen diesen Vorgängen wächst ein Tier nicht. Das Wachstum verläuft daher stufenförmig.',
  ),
  sk.classify(
    'drei-skelette',
    'Außenskelett, Innenskelett oder Hydroskelett? Ordne die Tiere zu.',
    ['Außenskelett', 'Innenskelett', 'Hydroskelett'],
    [
      ['Hummer', 0],
      ['Hecht', 1],
      ['Regenwurm', 2],
      ['Rotkehlchen', 1],
      ['Hundertfüßer', 0],
      ['Blutegel', 2],
    ],
    'Hummer und Hundertfüßer haben einen Chitinpanzer. Regenwurm und Blutegel haben kein hartes Skelett, sondern ein Hydroskelett.',
    'Beim Hydroskelett stützt die unter Druck stehende Körperflüssigkeit den weichen Körper. Die Muskeln der Haut arbeiten gegen diese Flüssigkeit.',
  ),
  sk.cause(
    'wirbeltier-skelett',
    'Welche Aufgabe hat dieser Skelettteil beim Menschen? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Schädel', 'Schützt das Gehirn'],
      ['Rippen und Brustbein', 'Schützen Herz und Lunge'],
      ['Wirbelsäule', 'Stützt den Körper und umgibt das Rückenmark'],
    ],
    ['Produziert Hormone für das Wachstum'],
    'Das Innenskelett stützt und schützt wichtige Organe. Die Wirbelsäule trägt den Körper und umschließt das Rückenmark.',
    'Zum Schutz sind die wichtigsten Organe von Knochen umgeben. Bei Tieren mit Außenskelett übernimmt diese Aufgabe der Panzer.',
  ),
  sk.mc(
    'muskelansatz',
    'Wo setzen die Muskeln bei einem Käfer an?',
    'An der Innenseite des Chitinpanzers',
    [
      'An Knochen im Inneren des Körpers',
      'Nur an der Außenseite des Panzers',
      'An einer Wirbelsäule',
    ],
    'Die Muskeln liegen innen und ziehen an Panzerteilen. Gelenke aus dünnerem Chitin machen die Bewegung möglich.',
    'Bei Gliederfüßern sind die Beine gegliedert, die Gelenke sind häutige Stellen im Panzer. Dadurch wirken die Beine wie Hebel.',
  ),
  sk.match(
    'materialien',
    'Aus welchem Material besteht das Skelett? Ordne zu. Ein Material passt zu keinem Skelett.',
    ['Insektenpanzer', 'Schneckenhaus', 'Skelett der Vögel', 'Skelett der Haie'],
    ['Chitin', 'Kalk', 'Knochen', 'Knorpel'],
    'Zellulose',
    'Haie besitzen kein Knochenskelett, sondern ein Skelett aus Knorpel. Zellulose ist der Baustoff pflanzlicher Zellwände.',
    'Das Material bestimmt, wie hart und wie schwer ein Skelett ist. Knochen sind fest, Knorpel biegsamer.',
  ),
  sk.text(
    'spinne-beine',
    'Eine Spinne hat ein Außenskelett. Wie viele Beinpaare besitzt sie?',
    ['4', 'vier'],
    '4',
    'Spinnentiere haben acht Beine, also vier Paare. Insekten haben dagegen sechs Beine.',
    'Die Zahl der Beine unterscheidet Spinnentiere von Insekten. Beide Gruppen tragen einen Chitinpanzer.',
  ),
)

// ═══ LB3 · Atmungsorgane vergleichen (bisher leer) ═══════════════════════════

const at = bank('atmung', 'Wikipedia: Atmung', 'https://de.wikipedia.org/wiki/Atmung')

const ATMUNG = gen(
  at.match(
    'tier-organ',
    'Mit welchem Organ atmet das Tier? Ordne zu. Ein Organ passt zu keinem Tier.',
    ['Regenwurm', 'Forelle', 'Honigbiene', 'Katze'],
    ['Feuchte Haut', 'Kiemen', 'Tracheen', 'Lungen'],
    'Schwimmblase',
    'Der Regenwurm atmet über die Haut, die Forelle mit Kiemen, die Biene mit Tracheen und die Katze mit Lungen. Die Schwimmblase ist kein Atmungsorgan, sondern ein Gasbehälter der Fische.',
    'Das Atmungsorgan passt zum Lebensraum und zur Körpergröße. Es sorgt dafür, dass Sauerstoff aufgenommen und Kohlenstoffdioxid abgegeben wird.',
  ),
  at.classify(
    'tier-organ-klassen',
    'Welches Atmungsorgan hat das Tier? Ordne zu.',
    ['Haut', 'Kiemen', 'Tracheen', 'Lunge'],
    [
      ['Regenwurm', 0],
      ['Karpfen', 1],
      ['Maikäfer', 2],
      ['Zauneidechse', 3],
      ['Flusskrebs', 1],
      ['Rotkehlchen', 3],
    ],
    'Karpfen und Flusskrebs atmen mit Kiemen im Wasser. Eidechse und Rotkehlchen haben Lungen, der Maikäfer ein Röhrensystem im Körper.',
    'Nicht jedes Wasser- oder Landtier hat das gleiche Atmungsorgan. Entscheidend ist der Körperbau der Tiergruppe.',
  ),
  at.sort(
    'insekt-luftweg',
    'Ordne den Weg der Atemluft bei einem Insekt (Außenluft zuerst).',
    [
      'Außenluft',
      'Atemöffnung (Stigma) in der Körperwand',
      'Dicke Haupttracheen',
      'Fein verzweigte Tracheenäste',
      'Körperzellen und Organe',
    ],
    'Die Luft strömt durch die Stigmen in die Tracheen und wird bis an die Zellen herangeführt. Dort wird der Sauerstoff aufgenommen.',
    'Tracheen sind innen versteifte Röhren. Das Insektenblut transportiert kaum Sauerstoff.',
  ),
  at.sort(
    'saeuger-luftweg',
    'Ordne den Weg der Atemluft beim Säugetier (Nase zuerst).',
    [
      'Nasenhöhle',
      'Luftröhre',
      'Bronchien',
      'Lungenbläschen',
      'Blutgefäße um die Lungenbläschen',
    ],
    'Die Luft strömt über Nase, Luftröhre und Bronchien in die Lungenbläschen. Dort geht der Sauerstoff ins Blut über.',
    'Die Lungenbläschen vergrößern die Oberfläche für den Gasaustausch stark. Die dünne Wand der Bläschen erleichtert den Übertritt der Gase.',
  ),
  at.cause(
    'bau-vorteil',
    'Welchen Vorteil bietet dieser Bau? Ordne zu. Ein Vorteil bleibt übrig.',
    [
      ['Viele Kiemenblättchen', 'Große Oberfläche für den Gasaustausch im Wasser'],
      ['Feuchte, dünne Haut', 'Gase lösen sich und können hindurchtreten'],
      ['Lungenbläschen', 'Große innere Oberfläche auf kleinem Raum'],
      ['Stigmen mit Verschlussklappen', 'Der Wasserverlust bleibt gering'],
    ],
    ['Schutz vor Fressfeinden'],
    'Atmungsorgane haben eine große, dünne und feuchte Oberfläche, an der Gase austauschen. Dazu passt der jeweilige Bau.',
    'Je größer die Oberfläche, desto mehr Sauerstoff kann aufgenommen werden. Deshalb sind Atmungsorgane meist stark gefaltet oder verzweigt.',
  ),
  at.mc(
    'fisch-land',
    'Ein Fisch am Ufer schnappt nach Luft, bekommt aber kaum Sauerstoff. Warum?',
    'Die Kiemenblättchen kleben zusammen und trocknen',
    [
      'Die Luft enthält keinen Sauerstoff zum Atmen',
      'Fische besitzen gar keine Atmungsorgane',
      'Die Kiemen sind für Kohlenstoffdioxid gebaut',
    ],
    'Im Wasser stehen die Blättchen auseinander, an Land fallen sie zusammen. Dadurch sinkt die Oberfläche stark, und sie trocknen aus.',
    'Gase müssen sich in einer feuchten Schicht lösen, um aufgenommen zu werden. Daher funktionieren Kiemen nur bei Nässe zuverlässig.',
  ),
  at.mc(
    'tracheen-funktion',
    'Warum brauchen Insekten kein Blut, das Sauerstoff transportiert?',
    'Die Tracheen leiten die Luft bis an die Körperzellen',
    [
      'Insekten benötigen keinen Sauerstoff',
      'Die Haut nimmt den Sauerstoff auf und verteilt ihn',
      'Insekten haben Kiemen an den Beinen',
    ],
    'Das Röhrensystem führt die Luft direkt zu den Organen. Das Blut verteilt vor allem Nährstoffe.',
    'Da dieses System nur kurze Strecken überbrückt, bleiben Insekten klein. Sehr große Insekten könnten auf diese Weise nicht genug Sauerstoff aufnehmen.',
  ),
  at.multi(
    'tracheen-tiere',
    'Welche Tiere atmen mit Tracheen?',
    ['Maikäfer', 'Honigbiene', 'Stubenfliege'],
    ['Regenwurm', 'Karpfen', 'Zauneidechse'],
    'Insekten besitzen ein Tracheensystem. Regenwurm, Karpfen und Eidechse atmen mit Haut, Kiemen oder Lungen.',
    'Dieses Röhrensystem kennzeichnet die meisten Gliederfüßer mit Landleben. Auch manche Spinnentiere haben solche Röhren.',
  ),
  at.cloze(
    'stigmen',
    'Ergänze den Fachbegriff.',
    'Die Atemöffnungen an den Seiten des Insektenkörpers heißen ___.',
    [['Stigmen', 'Stigma']],
    'Durch die Stigmen strömt Luft in die Tracheen.',
    'Diese Öffnungen können verschlossen werden, so bleibt die Feuchtigkeit im Körper. Das ist ein Vorteil beim Leben an trockenen Orten.',
  ),
  at.cloze(
    'regenwurm-haut',
    'Ergänze das fehlende Wort.',
    'Ein Regenwurm atmet über seine feuchte ___.',
    [['Haut']],
    'Gase gelangen nur durch eine feuchte Haut in den Körper. Schleim hält die Haut feucht.',
    'Der Regenwurm hat keine besonderen Atmungsorgane. Dafür ist seine Körperoberfläche dünn und gut durchblutet.',
  ),
  at.text(
    'alveolen',
    'Wie heißen die winzigen Bläschen in der Lunge, an denen der Gasaustausch stattfindet?',
    ['Lungenbläschen', 'Alveolen', 'Lungenbläschen (Alveolen)'],
    'Lungenbläschen',
    'Die Lungenbläschen sind von feinen Blutgefäßen umsponnen. Dort tritt Sauerstoff ins Blut über.',
    'Die Gesamtoberfläche dieser winzigen Bläschen ist sehr groß. Dadurch wird viel Sauerstoff pro Atemzug aufgenommen.',
  ),
  at.classify(
    'wasser-land',
    'Für die Atmung im Wasser oder an Land? Ordne die Atmungsorgane zu.',
    ['Atmung im Wasser', 'Atmung an Land'],
    [
      ['Kiemen', 0],
      ['Tracheen', 1],
      ['Lunge', 1],
      ['Fächerlunge der Spinne', 1],
    ],
    'Kiemen sind für den im Wasser gelösten Sauerstoff gebaut. Tracheen, Lungen und Fächerlungen nutzen den Sauerstoff aus der Luft.',
    'Lungen und Tracheen liegen im Körperinneren geschützt. So bleibt die Atemfläche feucht, ohne auszutrocknen.',
  ),
  at.mc(
    'kaulquappe',
    'Welche Atmungsorgane hat eine Kaulquappe, welche der erwachsene Frosch?',
    'Kaulquappe: Kiemen, Frosch: Lungen und Haut',
    [
      'Kaulquappe: Lungen, Frosch: Kiemen',
      'Kaulquappe und Frosch: nur Tracheen',
      'Kaulquappe und Frosch: nur Kiemen',
    ],
    'Die Larve lebt im Wasser und atmet mit Kiemen. Beim Wechsel zum Landleben bilden sich Lungen aus, und die Haut hilft weiter mit.',
    'Der Wechsel der Atmungsorgane ist Teil der Metamorphose der Lurche. Er zeigt, wie eng Bau und Lebensraum verbunden sind.',
  ),
  at.multi(
    'kiemen-aussagen',
    'Welche Aussagen über Kiemen sind richtig?',
    ['Sie nehmen im Wasser gelösten Sauerstoff auf', 'Sie sind stark durchblutet', 'Sie kommen bei Fischen und Krebsen vor'],
    ['Sie funktionieren nur an Land', 'Sie leiten Luft in Röhren zu den Zellen'],
    'Kiemen sind für die Atmung im Wasser gebaut und haben viele durchblutete Blättchen. Das Röhrensystem der Insekten sind dagegen Tracheen.',
    'Auch Muscheln und manche Larven atmen mit Kiemen. Die Kiemenform ist an den jeweiligen Lebensraum angepasst.',
  ),
  at.cause(
    'beobachtung-deutung',
    'Was kann man aus der Beobachtung schließen? Ordne die Deutung zu. Eine Deutung bleibt übrig.',
    [
      ['Karpfen schnappen an heißen Sommertagen an der Wasseroberfläche', 'Warmes Wasser enthält weniger gelösten Sauerstoff'],
      ['Ein Regenwurm vertrocknet auf heißem Asphalt', 'Die Haut ist nicht mehr feucht, die Atmung fällt aus'],
      ['Ein Käfer erstickt, wenn Öl seine Atemöffnungen verklebt', 'Die Luft erreicht die Tracheen nicht mehr'],
    ],
    ['Fische brauchen im Sommer mehr Nahrung'],
    'Die Beobachtungen hängen mit dem Bau der Atmungsorgane zusammen. Gasaustausch ist nur bei Feuchte und freien Zugängen möglich.',
    'Die Sauerstoffmenge im Wasser hängt von der Temperatur ab. Bei Wärme lösen sich weniger Gase im Wasser.',
  ),
  at.curve(
    'curve-o2',
    'Die Löslichkeit von Gasen in Wasser hängt von der Temperatur ab. Das betrifft auch die Atmung von Fischen.',
    {
      question:
        'Zeichne ein Diagramm, wie sich der gelöste Sauerstoffgehalt in Wasser bei steigender Temperatur verändert. Bei 0 °C sind es etwa 14,6 mg Sauerstoff je Liter, bei 30 °C etwa 7,5 mg je Liter.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 16, step: 4, label: 'Sauerstoff in mg je Liter' },
      sample: cdSamplesFromFunction((t) => 14.6 * Math.exp(-0.0236 * t), 0, 30, 16),
      features: [
        { type: 'startsAt', y: 14.6, tol: 2.5 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 30, minChange: 4 },
        { type: 'endsAt', y: 7.5, tol: 2.5 },
      ],
      solution: 'Eine fallende Kurve von etwa 14,6 auf etwa 7,5 mg je Liter.',
      explanation:
        'In warmem Wasser löst sich weniger Sauerstoff. Zusätzlich verbrauchen Lebewesen bei Wärme mehr Sauerstoff, deshalb wird es für Fische eng.',
    },
  ),
)

// ═══ LB3 · Fortpflanzungsformen vergleichen (bisher leer) ════════════════════

const fp = bank('fortpfl', 'Wikipedia: Fortpflanzung', 'https://de.wikipedia.org/wiki/Fortpflanzung')

const FORTPFLANZUNG = gen(
  fp.classify(
    'aussagen',
    'Ungeschlechtliche oder geschlechtliche Fortpflanzung? Ordne die Aussagen zu.',
    ['Ungeschlechtlich', 'Geschlechtlich'],
    [
      ['Aus einer Knospe am Körper des Süßwasserpolypen wächst ein Jungtier', 0],
      ['Eizelle und Spermienzelle verschmelzen', 1],
      ['Die Nachkommen haben die gleichen Erbanlagen wie das Elterntier', 0],
      ['Die Nachkommen unterscheiden sich in ihren Erbanlagen', 1],
    ],
    'Bei der ungeschlechtlichen Fortpflanzung entstehen Nachkommen aus Körperteilen eines einzigen Tieres. Bei der geschlechtlichen verschmelzen Geschlechtszellen zweier Eltern.',
    'Die beiden Formen unterscheiden sich darin, ob Geschlechtszellen beteiligt sind und ob die Erbanlagen neu gemischt werden. Das hat Folgen für die Ähnlichkeit der Nachkommen.',
  ),
  fp.classify(
    'beispiele',
    'Welche Form der Fortpflanzung zeigt das Beispiel? Ordne zu.',
    ['Ungeschlechtlich', 'Geschlechtlich'],
    [
      ['Erdbeerpflanze bildet Ausläufer mit Tochterpflanzen', 0],
      ['Süßwasserpolyp bildet Knospen', 0],
      ['Maikäfer paaren sich', 1],
      ['Kartoffelknolle treibt aus', 0],
      ['Regenwürmer begatten sich gegenseitig', 1],
      ['Forellen laichen ab, die Eier werden mit Spermien befruchtet', 1],
    ],
    'Ausläufer, Knospen und austreibende Knollen erzeugen Nachkommen ohne Geschlechtszellen. Paarung und Befruchtung gehören zur geschlechtlichen Fortpflanzung.',
    'Bei Pflanzen gibt es viele Möglichkeiten der ungeschlechtlichen Vermehrung. Auch einfache Tiere wie Hohltiere vermehren sich so.',
  ),
  fp.match(
    'begriffe',
    'Ordne jeden Begriff seiner Erklärung zu. Eine Erklärung passt zu keinem Begriff.',
    ['Zwitter', 'Knospung', 'Metamorphose', 'Befruchtung'],
    [
      'Tier mit männlichen und weiblichen Geschlechtsorganen im selben Körper',
      'Tochtertier wächst als Auswuchs am Elterntier',
      'Umwandlung vom Jugendstadium zum erwachsenen Tier mit Gestaltwechsel',
      'Verschmelzung von Eizelle und Spermienzelle',
    ],
    'Abwerfen des starren Außenskeletts',
    'Zwitter besitzen beide Geschlechtsorgane, bei der Knospung wächst ein Tochtertier am Elterntier. Das Abwerfen des Panzers heißt Häutung.',
    'Die Fachbegriffe beschreiben Abläufe, die bei vielen Wirbellosen vorkommen. Man sollte sie genau unterscheiden.',
  ),
  fp.classify(
    'zwitter-getrennt',
    'Zwitter oder getrenntgeschlechtlich? Ordne die Tiere zu.',
    ['Zwitter', 'Getrenntgeschlechtlich'],
    [
      ['Regenwurm', 0],
      ['Weinbergschnecke', 0],
      ['Maikäfer', 1],
      ['Honigbiene', 1],
      ['Flusskrebs', 1],
      ['Rinderbandwurm', 0],
    ],
    'Regenwurm, Weinbergschnecke und Bandwurm tragen beide Geschlechtsorgane. Käfer, Biene und Krebs sind entweder männlich oder weiblich.',
    'Auch Tiere mit beiden Geschlechtsorganen paaren sich meist mit einem Partner. Dabei tauschen beide Tiere Spermien aus.',
  ),
  fp.cause(
    'beobachtung-form',
    'Welche Fortpflanzungsform zeigt die Beobachtung? Ordne zu. Eine Form bleibt übrig.',
    [
      ['Am Körper eines Süßwasserpolypen wächst ein kleiner Polyp heran', 'Ungeschlechtliche Fortpflanzung durch Knospung'],
      ['Zwei Regenwürmer liegen Kopf an Schwanz und tauschen Spermien aus', 'Gegenseitige Begattung von Zwittern'],
      ['Ein Forellenweibchen legt Eier, ein Männchen gibt Spermien darüber', 'Geschlechtliche Fortpflanzung mit äußerer Befruchtung'],
    ],
    ['Fortpflanzung durch Sporen'],
    'Knospung ist ungeschlechtlich, Begattung und Besamung sind geschlechtlich. Die Fortpflanzung hängt vom Tier ab.',
    'Wie sich Tiere fortpflanzen, hängt von ihrem Körperbau und Lebensraum ab. Dabei kommt es auch darauf an, wo die Geschlechtszellen zusammentreffen.',
  ),
  fp.sort(
    'regenwurm-kokon',
    'Ordne die Fortpflanzung des Regenwurms (erster Schritt zuerst).',
    [
      'Zwei Regenwürmer tauschen Spermien aus',
      'Der Gürtel bildet einen Schleimring (Kokon)',
      'Eier und Spermien gelangen in den Kokon, der abgestreift wird',
      'Im Kokon entwickeln sich Jungwürmer, die schlüpfen',
    ],
    'Nach dem Spermienaustausch bildet das Tier einen Kokon, in dem sich die Eier entwickeln. Zum Schluss schlüpfen kleine Würmer.',
    'Der Kokon schützt die Eier vor Austrocknung. Aus einem Kokon schlüpfen meist nur ein bis wenige Jungwürmer.',
  ),
  fp.sort(
    'knospung-schritte',
    'Ordne die Knospung beim Süßwasserpolypen (erster Schritt zuerst).',
    [
      'Am Körper wächst eine kleine Ausstülpung',
      'Die Knospe bildet Mundöffnung und Tentakel',
      'Der Jungpolyp löst sich vom Elterntier',
      'Der Jungpolyp lebt selbständig',
    ],
    'Die Knospe wächst und erhält alle Organe. Danach löst sie sich vom Elterntier ab.',
    'Süßwasserpolypen vermehren sich ungeschlechtlich besonders bei gutem Nahrungsangebot. Unter ungünstigen Bedingungen pflanzen sie sich geschlechtlich fort.',
  ),
  fp.sort(
    'maikaefer-entwicklung',
    'Ordne die Entwicklung des Maikäfers (erstes Stadium zuerst).',
    ['Ei im Boden', 'Larve (Engerling)', 'Puppe', 'Fertiger Käfer'],
    'Der Maikäfer durchläuft eine vollständige Verwandlung. Aus dem Ei schlüpft eine Larve, die sich verpuppt.',
    'Die Larven des Maikäfers leben mehrere Jahre im Boden. Der Käfer lebt nur wenige Wochen.',
  ),
  fp.mc(
    'nachteil-ungeschl',
    'Welcher Nachteil gehört zur ungeschlechtlichen Fortpflanzung?',
    'Erbgleiche Nachkommen sind gleich krankheitsanfällig',
    [
      'Es werden immer zwei Partner benötigt',
      'Es entstehen nur wenige Nachkommen pro Jahr',
      'Die Nachkommen sind immer sehr unterschiedlich',
    ],
    'Ohne Durchmischung der Erbanlagen fehlt die Vielfalt. Ändert sich die Umwelt, kann es allen Nachkommen schlecht gehen.',
    'Wie viel Vielfalt unter den Nachkommen entsteht, hängt von der Fortpflanzungsform ab. Ändert sich die Umwelt, entscheidet diese Vielfalt über das Überleben.',
  ),
  fp.mc(
    'vorteil-ungeschl',
    'Welchen Vorteil bietet ungeschlechtliche Fortpflanzung?',
    'Es entstehen schnell Nachkommen ohne Partnersuche',
    [
      'Die Nachkommen sind genetisch sehr verschieden',
      'Die Eltern müssen sich nicht ernähren',
      'Es entstehen keine Veränderungen im Erbgut',
    ],
    'Ein einzelnes Tier genügt zur Vermehrung. Bei guten Bedingungen wächst die Zahl der Tiere rasch.',
    'Viele Pflanzen und einfache Tiere nutzen diese Form der Vermehrung. Sie breiten sich dadurch auch flächig aus.',
  ),
  fp.multi(
    'geschlechtlich-aussagen',
    'Welche Aussagen gelten für die geschlechtliche Fortpflanzung?',
    ['Eizelle und Spermienzelle verschmelzen', 'Die Nachkommen erhalten Erbanlagen beider Eltern', 'Es entsteht Vielfalt unter den Nachkommen'],
    ['Die Nachkommen sind Kopien des Elterntiers', 'Sie ist nur bei Wirbeltieren möglich'],
    'Bei der geschlechtlichen Fortpflanzung mischen sich die Erbanlagen von Mutter und Vater. Auch Wirbellose pflanzen sich so fort.',
    'Beim Menschen und bei den meisten Tieren erfolgt die Fortpflanzung geschlechtlich. Sie ist die häufigste Form bei Tieren.',
  ),
  fp.cloze(
    'befruchtung-wort',
    'Ergänze den Fachbegriff.',
    'Verschmelzen Eizelle und Spermienzelle miteinander, nennt man das ___.',
    [['Befruchtung']],
    'Aus der befruchteten Eizelle entwickelt sich ein neues Lebewesen.',
    'Dieser Vorgang kann außerhalb des Körpers oder im Körper stattfinden. Beides kommt bei Tieren vor.',
  ),
  fp.cloze(
    'zwitter-wort',
    'Ergänze das fehlende Wort.',
    'Tiere mit männlichen und weiblichen Geschlechtsorganen im selben Körper nennt man ___.',
    [['Zwitter', 'Hermaphroditen', 'Hermaphrodit', 'Zwittertiere']],
    'Der Regenwurm ist ein Beispiel für einen Zwitter.',
    'Diese Tiere können sich meist nicht selbst befruchten. Sie brauchen in der Regel einen Partner.',
  ),
  fp.text(
    'bakterien-teilung',
    'Ein Bakterium teilt sich in dieser Aufgabe alle 20 Minuten in zwei. Wie viele Bakterien sind es nach einer Stunde, wenn man mit einem Bakterium beginnt?',
    ['8', 'acht'],
    '8',
    'Eine Stunde sind drei Teilungsschritte: 1, 2, 4, 8. Es entstehen acht Bakterien.',
    'Bakterien vermehren sich ungeschlechtlich durch Teilung. Bei guten Bedingungen wächst ihre Zahl sehr schnell.',
  ),
  fp.mc(
    'eierzahl',
    'Fische legen oft tausende Eier, Vögel nur wenige. Wie erklärt man das?',
    'Fischeier sind ungeschützt, Vögel betreiben Brutpflege',
    [
      'Vögel haben kleinere Eier und keine Eierstöcke',
      'Fische benötigen mehr Eier zum Atmen im Wasser',
      'Fischeier sind größer und werden besser bewacht',
    ],
    'Ein großer Teil der Fischeier wird gefressen oder nicht befruchtet. Vogeleltern bebrüten ihre Eier und füttern die Jungen.',
    'Wenig Nachkommen mit viel Fürsorge und viele Nachkommen mit hohen Verlusten sind zwei Wege zum gleichen Ziel. Beides sichert den Fortbestand der Art.',
  ),
  fp.text(
    'aeussere-befruchtung',
    'Wie nennt man eine Befruchtung außerhalb des Körpers, zum Beispiel bei Fischen und Fröschen im Wasser?',
    ['äußere Befruchtung', 'Außenbefruchtung', 'äußere'],
    'äußere Befruchtung',
    'Eizellen und Spermienzellen werden ins Wasser abgegeben und verschmelzen dort. Dabei gehen viele Geschlechtszellen verloren.',
    'Bei der inneren Befruchtung findet das Verschmelzen im Körper des Weibchens statt. Sie ist bei Landtieren üblich.',
  ),
)

// ═══ Export ══════════════════════════════════════════════════════════════════

export const BIOLOGIE_K6_NEU_ERG_A_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k6-lb1-samenpflanzen__neu': SAMENPFLANZEN,
  'bi-k6-lb1-organe__neu': ORGANE,
  'bi-k6-lb1-fotosynthese': FOTOSYNTHESE,
  'bi-k6-lb1-bluete__neu': BLUETE,
  'bi-k6-lb1-familien': FAMILIEN,
  'bi-k6-lb1-bestimmung': BESTIMMUNG,
  'bi-k6-lb1-baeume__neu': BAEUME,
  'bi-k6-lb3-systematik__neu': SYSTEMATIK,
  'bi-k6-lb3-skelett-vergleich': SKELETT,
  'bi-k6-lb3-atmung-vergleich': ATMUNG,
  'bi-k6-lb3-fortpflanzung-formen': FORTPFLANZUNG,
}

