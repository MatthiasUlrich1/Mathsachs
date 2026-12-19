/**
 * Biologie K5 (Gymnasium Sachsen) — Ergänzung A: neue, handgeschriebene Aufgaben für
 * Lernbereich 1 (Merkmale des Lebens), 2 (Fische), 3 (Lurche), 4 (Kriechtiere).
 * Schlüssel `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Bilder: nur vorhandene Assets aus `anatomyAssets.ts` (Forelle, Fisch-Organe).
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
import { FISH_ORGANS_ASSET, FISH_TROUT_ASSET, type AnatomyAsset } from './anatomyAssets'
import { causeEffectTask, imageLabelSlotsTask, mixedVariants } from './taskHelpers'
import {
  cdSamplesFromFunction,
  curveDrawTask,
  stopwatchTask,
  textTask,
  type CurveDrawTaskInput,
} from './taskHelpers'
import type { StopwatchTaskInput } from './measureTaskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

/** Werkzeugkasten je Thema: `code` = kurzer Themenname für die Identitäten. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k5:ergA:${code}:${k}`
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
          instruction: 'Ziehe die Bezeichnungen in die Felder. Die Linien zeigen auf die Körperregion.',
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


// ═══ LB1 · Merkmale des Lebens – Überblick ═══════════════════════════════════

const m = bank('merk', 'Wikipedia: Lebewesen', 'https://de.wikipedia.org/wiki/Lebewesen')

const MERKMALE = gen(
  m.match(
    'bsp-zuordnen',
    'Welches Merkmal des Lebens zeigt jedes Beispiel? Ein Beispiel gehört zu keinem Merkmal.',
    ['Reizbarkeit', 'Stoffwechsel', 'Fortpflanzung', 'Wachstum'],
    [
      'Eine Katze zuckt beim lauten Knall zusammen',
      'Ein Baum nimmt Wasser auf und baut daraus Körpersubstanz auf',
      'Aus einem Samen entstehen neue Pflanzen',
      'Ein Keimling ist nach einer Woche deutlich größer',
    ],
    'Ein Stein rollt einen Hang hinab',
    'Reizbarkeit, Stoffwechsel, Fortpflanzung und Wachstum sind Kennzeichen des Lebens. Das Rollen eines Steins ist nur eine Bewegung durch äußere Kraft und kein Lebensmerkmal.',
    'Lebewesen unterscheiden sich von unbelebten Dingen durch mehrere Merkmale, die zusammen auftreten. Ein einzelnes Merkmal, zum Beispiel Bewegung, reicht dafür nicht aus.',
  ),
  m.classify(
    'lebend-oder-nicht',
    'Lebewesen oder kein Lebewesen? Ordne jedem Beispiel die richtige Kategorie zu.',
    ['Lebewesen', 'Kein Lebewesen'],
    [
      ['Eiche am Waldrand', 0],
      ['Brennende Kerzenflamme', 1],
      ['Moospolster auf einem Stein', 0],
      ['Zügig ziehende Regenwolke', 1],
    ],
    'Eine Flamme verbraucht Brennstoff und kann sich ausbreiten, wächst und vermehrt sich aber nicht wie ein Lebewesen. Eiche und Moos zeigen alle Lebensmerkmale.',
    'Feuer und Wolken verändern sich und bewegen sich, ohne dass sie leben. Erst das Zusammenspiel mehrerer Merkmale wie Stoffwechsel, Wachstum und Fortpflanzung macht ein Lebewesen aus.',
  ),
  m.mc(
    'auto',
    'Ein Auto bewegt sich und verbraucht Benzin. Warum ist es trotzdem kein Lebewesen?',
    'Es wächst nicht selbst und vermehrt sich nicht',
    [
      'Es kann sich nicht von der Stelle bewegen',
      'Es benötigt zum Betrieb keine Energie',
      'Es besteht aus zu großen und schweren Einzelteilen',
    ],
    'Bewegung und Energieverbrauch allein machen nichts lebendig. Lebewesen wachsen aus eigener Kraft und bringen Nachkommen hervor.',
    'Ein Auto wird von Menschen gebaut und gesteuert. Lebewesen entstehen dagegen aus anderen Lebewesen und wachsen mit ihrem Stoffwechsel selbst.',
  ),
  m.cause(
    'reiz-reaktion',
    'Ordne jedem Reiz die passende Reaktion zu. Eine Reaktion bleibt übrig.',
    [
      ['Helles Licht trifft das Auge', 'Die Pupille verengt sich'],
      ['Ein Mimosenblatt wird berührt', 'Die Fiederblättchen klappen zusammen'],
      ['Ein Hund hört die Futterdose', 'Er läuft in die Küche'],
    ],
    ['Der Stein wird von selbst größer'],
    'Reize aus der Umwelt lösen bei Lebewesen Reaktionen aus. Diese Fähigkeit heißt Reizbarkeit.',
    'Lebewesen nehmen Reize wie Licht, Berührung oder Geräusche mit Sinneszellen oder Sinnesorganen auf. Darauf folgt eine Antwort des Körpers, die dem Lebewesen nützt.',
  ),
  m.cloze(
    'stoffwechsel-luecke',
    'Ergänze den Fachbegriff.',
    'Alle Lebewesen nehmen Stoffe aus der Umwelt auf, bauen sie im Körper um und geben Stoffe wieder ab. Diesen Vorgang nennt man ___.',
    [['Stoffwechsel']],
    'Der Stoffwechsel liefert Baustoffe und Energie für alle Lebensvorgänge.',
    'Stoffaufnahme, Stoffumbau und Stoffabgabe bilden zusammen einen ständigen Kreislauf im Körper. Ohne ihn könnte kein Lebewesen wachsen oder sich bewegen.',
  ),
  m.multi(
    'wachstum-multi',
    'Welche Beobachtungen zeigen Wachstum bei Lebewesen?',
    ['Ein Keimling wird 5 cm höher', 'Ein Welpe wird schwerer und größer'],
    ['Ein Luftballon wird mit Luft aufgepumpt', 'Eine Pfütze wird nach dem Regen größer'],
    'Wachstum entsteht durch den Aufbau von Körpersubstanz im Stoffwechsel. Ballon und Pfütze werden nur von außen gefüllt.',
    'Beim Wachstum nehmen Lebewesen Stoffe auf und bauen daraus neue Körperteile auf. Die Größenzunahme kommt also aus dem Inneren des Organismus.',
  ),
  m.sort(
    'bohne-keimen',
    'Ordne die Entwicklung einer Bohne beim Keimen (frühester Schritt zuerst).',
    [
      'Der Samen quillt im feuchten Boden auf',
      'Die Keimwurzel durchbricht die Samenschale',
      'Der Spross wächst nach oben ans Licht',
      'Die ersten Laubblätter entfalten sich',
    ],
    'Ein Samen nimmt zuerst Wasser auf. Danach wächst zuerst die Wurzel, dann der Spross und zuletzt entfalten sich die Blätter.',
    'Im Samen ruht der Keimling mit einem Vorrat an Nährstoffen. Bei Feuchtigkeit und Wärme beginnt er zu wachsen und sich zu entwickeln.',
  ),
  m.curve('curve-bohne', 'Die Wachstumsgeschwindigkeit einer Pflanze hängt von Licht, Wärme und Wasser ab. In Diagrammen trägt man die Zeit auf der waagerechten und die Höhe auf der senkrechten Achse auf.', {
    question:
      'Eine Bohnenpflanze wird 14 Tage lang jeden Tag gemessen. Sie startet bei 0 cm und erreicht am Ende etwa 20 cm. Zeichne ein Diagramm der Wachstumshöhe über die Zeit.',
    xAxis: { min: 0, max: 14, step: 2, label: 'Zeit t in Tagen' },
    yAxis: { min: 0, max: 24, step: 4, label: 'Höhe h in cm' },
    sample: cdSamplesFromFunction((t) => (20 * t) / 14, 0, 14, 15),
    features: [
      { type: 'startsAt', y: 0, tol: 2 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 14, minChange: 10 },
      { type: 'endsAt', y: 20, tol: 4 },
    ],
    solution: 'Eine ansteigende Kurve von 0 cm auf etwa 20 cm.',
    explanation: 'Die Pflanze wächst, solange sie Wasser, Licht und Nährstoffe hat. Ihre Höhe nimmt dabei nicht ab.',
  }),
  m.mc(
    'fortpflanzung-sinn',
    'Wozu dient die Fortpflanzung für eine Tier- oder Pflanzenart?',
    'Sie erhält die Art über viele Generationen',
    [
      'Sie ersetzt die Nahrungsaufnahme des Einzeltieres',
      'Sie sorgt dafür, dass ein Einzeltier ewig lebt',
      'Sie ermöglicht die Fortbewegung der Eltern',
    ],
    'Einzelne Lebewesen sterben irgendwann. Durch Nachkommen bleibt die Art erhalten.',
    'Die Fortpflanzung gibt Erbanlagen an Nachkommen weiter. Einzelne Lebewesen leben nur begrenzt lange.',
  ),
  m.mc(
    'sonnenblume',
    'Eine Sonnenblume dreht ihre Blüte im Lauf des Tages zur Sonne. Welches Merkmal des Lebens zeigt das am deutlichsten?',
    'Reizbarkeit',
    ['Fortpflanzung', 'Stoffwechsel', 'Entwicklung der Nachkommen'],
    'Das Licht ist der Reiz, die Drehung der Blüte die Reaktion. Das ist ein Beispiel für Reizbarkeit bei einer Pflanze.',
    'Auch Pflanzen reagieren auf Reize, wenn auch meist langsamer als Tiere. Sie nehmen zum Beispiel Licht und Schwerkraft wahr und verändern ihr Wachstum danach.',
  ),
  m.multi(
    'alle-lebewesen',
    'Welche Merkmale haben alle Lebewesen, auch Pflanzen?',
    ['Stoffwechsel mit Energiegewinn', 'Fortpflanzung der Art', 'Reizbarkeit gegenüber der Umwelt'],
    ['Aktive Ortsbewegung', 'Atmung nur mit Lungen', 'Konstante Körpertemperatur'],
    'Pflanzen wechseln ihren Ort nicht aktiv, haben keine Lungen und sind nicht warmblütig. Stoffwechsel, Fortpflanzung und Reizbarkeit zeigen dagegen alle Lebewesen.',
    'Die Lebensmerkmale gelten für Pflanzen, Tiere und Pilze gleichermaßen. Viele Tiermerkmale wie Lungen oder feste Körpertemperatur sind dagegen nicht allgemein.',
  ),
  m.cloze(
    'reizbarkeit-luecke',
    'Ergänze das Wort.',
    'Ein Lebewesen, das auf Licht, Berührung oder Wärme antwortet, zeigt ___.',
    [['Reizbarkeit']],
    'Die Fähigkeit, auf Reize zu reagieren, heißt Reizbarkeit.',
    'Reize sind Veränderungen der Umwelt, die ein Lebewesen wahrnimmt. Die Reaktion darauf hilft ihm zu überleben, zum Beispiel bei Gefahr oder Nahrungssuche.',
  ),
  m.classify(
    'merkmal-zuordnen',
    'Ordne jedem Beispiel das passende Merkmal des Lebens zu.',
    ['Stoffwechsel', 'Reizbarkeit', 'Fortpflanzung'],
    [
      ['Eine Kuh verdaut Gras im Pansen', 0],
      ['Eine Katze faucht, als ein fremder Hund näher kommt', 1],
      ['Ein Storchenpaar brütet Eier aus', 2],
    ],
    'Verdauung gehört zum Stoffwechsel, das Fauchen ist eine Reaktion auf einen Reiz und das Brüten dient der Nachkommenschaft.',
    'Jedes Lebensmerkmal erfüllt eine eigene Aufgabe. Zusammen halten sie das Lebewesen am Leben und sichern den Fortbestand der Art.',
  ),
  m.classify(
    'bewegungsart',
    'Ortsbewegung oder Bewegung von Pflanzenteilen? Ordne die Beispiele zu.',
    ['Ortsbewegung des ganzen Körpers', 'Bewegung von Pflanzenteilen'],
    [
      ['Eine Möwe fliegt über das Meer', 0],
      ['Eine Krokusblüte öffnet sich in der Sonne', 1],
      ['Ein Karpfen schwimmt durch den Teich', 0],
      ['Ein Mimosenblatt klappt nach Berührung zusammen', 1],
    ],
    'Tiere können oft ihren Ort wechseln. Pflanzen bleiben an ihrem Standort und bewegen nur einzelne Teile wie Blüten oder Blätter.',
    'Bewegung ist ein Merkmal des Lebens, sie sieht aber je nach Lebewesen verschieden aus. Pflanzen bewegen Blätter, Blüten oder Ranken, ohne den Standort zu verlassen.',
  ),
  m.match(
    'reiz-sinnesorgan',
    'Welches Sinnesorgan nimmt welchen Reiz auf? Ein Reiz bleibt übrig.',
    ['Auge', 'Ohr', 'Nase', 'Haut'],
    ['Licht', 'Schall', 'Duftstoffe', 'Berührung und Druck'],
    'Wärme der Sonne',
    'Sinnesorgane nehmen jeweils bestimmte Reize auf. Das Auge reagiert auf Licht, das Ohr auf Schall, die Nase auf Duftstoffe und die Haut auf Berührung.',
    'Sinnesorgane wandeln Reize aus der Umwelt in Signale um. Jedes Organ ist auf bestimmte Reizarten spezialisiert.',
  ),
  m.match(
    'nachkommen',
    'Welche Nachkommen oder Fortpflanzungsprodukte gehören zu welchem Lebewesen? Ein Eintrag passt zu keinem.',
    ['Kirschbaum', 'Henne', 'Katze', 'Forelle'],
    [
      'Kirschen mit Kern als Samen',
      'Eier, aus denen Küken schlüpfen',
      'Lebend geborene Junge, die gesäugt werden',
      'Eier, die im Wasser abgelegt werden',
    ],
    'Knospen, die zu Laubblättern auswachsen',
    'Pflanzen und Tiere pflanzen sich auf verschiedene Weise fort. Bäume bilden Samen in Früchten, Vögel legen Eier, Säugetiere gebären Junge und Fische legen Eier im Wasser ab.',
    'Die Fortpflanzung sieht bei Lebewesen sehr unterschiedlich aus. Gemeinsam ist, dass dabei neue Lebewesen derselben Art entstehen.',
  ),
)

// ═══ LB1 · Kennzeichen der Lebewesen ═════════════════════════════════════════

const k = bank('kenn', 'Wikipedia: Lebewesen', 'https://de.wikipedia.org/wiki/Lebewesen')

const KENNZEICHEN = gen(
  k.match(
    'stoffwechsel-teile',
    'Ordne jedem Teilvorgang des Stoffwechsels das passende Beispiel zu. Ein Beispiel passt zu keinem.',
    ['Nahrungsaufnahme', 'Atmung', 'Ausscheidung', 'Wachstum'],
    [
      'Ein Reh frisst frische Knospen',
      'Ein Igel nimmt Sauerstoff auf und gibt Kohlenstoffdioxid ab',
      'Ein Hund gibt Urin ab',
      'Ein Kind wird größer und schwerer',
    ],
    'Ein Magnet zieht Eisennägel an',
    'Zum Stoffwechsel gehören Aufnahme, Umbau und Abgabe von Stoffen. Alle diese Teilvorgänge laufen ständig im Körper ab.',
    'Der Stoffwechsel umfasst alles, was ein Lebewesen mit Stoffen macht. Aufnahme, Atmung, Ausscheidung und Wachstum sind Teile davon.',
  ),
  k.classify(
    'belebt-unbelebt',
    'Belebte oder unbelebte Natur? Ordne zu.',
    ['Belebte Natur', 'Unbelebte Natur'],
    [
      ['Regenwurm im Gartenboden', 0],
      ['Quarzkristall', 1],
      ['Hefezellen im Teig', 0],
      ['Wasser eines Bachs', 1],
    ],
    'Regenwurm und Hefe zeigen Lebensmerkmale. Kristall und Bachwasser sind unbelebt, auch wenn sie sich verändern oder bewegen können.',
    'Zur belebten Natur zählen alle Lebewesen, auch winzige wie Hefepilze. Gesteine, Mineralien und Wasser gehören zur unbelebten Natur.',
  ),
  k.cause(
    'mangel-folge',
    'Was passiert, wenn eine Lebensbedingung fehlt? Ordne jeder Ursache die Folge zu. Eine Folge bleibt übrig.',
    [
      ['Eine Zimmerpflanze wird tagelang nicht gegossen', 'Die Blätter welken'],
      ['Ein Tier findet wochenlang kaum Nahrung', 'Es verliert an Körpermasse'],
      ['Ein Keimling steht im Dunkeln', 'Er bildet blasse, schwache Triebe'],
    ],
    ['Er wächst besonders kräftig und dunkelgrün'],
    'Lebewesen sind auf Wasser, Nahrung und Licht angewiesen. Fehlt etwas davon, leidet der Stoffwechsel und der Körper kann sich nicht normal entwickeln.',
    'Pflanzen brauchen Licht, Wasser und Nährstoffe, Tiere brauchen Nahrung und Wasser. Ohne diese Bedingungen funktioniert der Stoffwechsel nicht mehr richtig.',
  ),
  k.mc(
    'atmung-warum',
    'Warum atmen Lebewesen?',
    'Sie brauchen Sauerstoff, um aus Nährstoffen Energie zu gewinnen',
    [
      'Sie wollen damit Reize aus der Umwelt wahrnehmen',
      'Sie benötigen die Luft nur zur Fortbewegung',
      'Sie bauen damit ihre Fortpflanzungsorgane auf',
    ],
    'Bei der Atmung wird Sauerstoff aufgenommen und Kohlenstoffdioxid abgegeben. Der Sauerstoff hilft dabei, Energie aus den Nährstoffen freizusetzen.',
    'Bei der Atmung wird ein Gas aufgenommen und ein anderes abgegeben. Die Zusammensetzung der Atemluft ändert sich dadurch.',
  ),
  k.multi(
    'stoffwechsel-aussagen',
    'Welche Aussagen zum Stoffwechsel stimmen?',
    [
      'Dabei werden Stoffe aufgenommen und im Körper umgebaut',
      'Nicht verwertbare Stoffe werden wieder abgegeben',
    ],
    [
      'Er kommt nur bei Tieren vor',
      'Er endet, sobald ein Lebewesen ausgewachsen ist',
    ],
    'Auch Pflanzen und Pilze haben einen Stoffwechsel, und er läuft das ganze Leben lang. Nicht Verwertbares wird ausgeschieden.',
    'Der Stoffwechsel ist ein Dauerbetrieb, der bei allen Lebewesen stattfindet. Er stoppt erst mit dem Tod des Organismus.',
  ),
  k.mc(
    'entwicklung',
    'Was versteht man in der Biologie unter der Entwicklung eines Lebewesens?',
    'Die Veränderung von Gestalt und Fähigkeiten im Lauf des Lebens',
    [
      'Die Weitergabe von Nahrung an die Nachkommen',
      'Die Abgabe von Stoffen an die Umgebung',
      'Die Reaktion auf einen einzelnen Reiz aus der Umwelt',
    ],
    'Entwicklung bedeutet mehr als reine Größenzunahme. Auch Körperbau und Fähigkeiten ändern sich, etwa wenn ein Küken Federn bekommt und fliegen lernt.',
    'Wachstum und Entwicklung gehören zusammen. Bei vielen Tieren verändert sich der Körper deutlich vom Jungtier zum erwachsenen Tier.',
  ),
  k.sort(
    'lebenslauf-baum',
    'Ordne den Lebenslauf eines Laubbaums (frühester Abschnitt zuerst).',
    [
      'Samen liegt im Boden',
      'Keimling mit ersten Blättern',
      'Junger Baum wächst in die Höhe',
      'Ausgewachsener Baum trägt Früchte',
    ],
    'Aus dem Samen entsteht ein Keimling, dann ein Jungbaum. Erst der ausgewachsene Baum bildet selbst Blüten und Früchte.',
    'Pflanzen durchlaufen wie Tiere Entwicklungsabschnitte. Ein Baum kann erst fruchten, wenn er eine bestimmte Größe und ein bestimmtes Alter erreicht hat.',
  ),
  k.cloze(
    'zelle',
    'Ergänze den Fachbegriff.',
    'Alle Lebewesen bestehen aus kleinsten Bausteinen, die man ___ nennt.',
    [['Zellen', 'Zelle']],
    'Zellen sind die kleinsten lebenden Einheiten. Manche Lebewesen bestehen nur aus einer Zelle, andere aus Milliarden.',
    'Lebewesen bestehen aus kleinsten Bausteinen, die man nur unter dem Mikroskop erkennt. Organe und Gewebe sind aus vielen gleichartigen Bausteinen zusammengesetzt.',
  ),
  k.classify(
    'aufnahme-abgabe',
    'Stoffaufnahme oder Stoffabgabe? Ordne zu.',
    ['Stoffaufnahme', 'Stoffabgabe'],
    [
      ['Eine Maus frisst Körner', 0],
      ['Ein Hirsch atmet Kohlenstoffdioxid aus', 1],
      ['Eine Pflanze nimmt Wasser mit den Wurzeln auf', 0],
      ['Ein Hund setzt Kot ab', 1],
    ],
    'Zum Stoffwechsel gehören beide Richtungen: Stoffe gelangen in den Körper hinein und werden wieder an die Umwelt abgegeben.',
    'Stoffaufnahme und Stoffabgabe halten den Stoffwechsel im Gleichgewicht. Nicht verwertbare oder giftige Stoffe müssen aus dem Körper entfernt werden.',
  ),
  k.cause(
    'reizbarkeit-nutzen',
    'Wozu nützt die Reizbarkeit? Ordne jeder Beobachtung den Nutzen zu. Ein Nutzen bleibt übrig.',
    [
      ['Ein Reh hört ein Knacken im Wald', 'Es flieht rechtzeitig vor einem Feind'],
      ['Eine Pflanze am Fenster spürt das Licht', 'Sie wächst zum Licht hin'],
      ['Ein Fisch nimmt eine Wasserströmung wahr', 'Er bemerkt Beute oder Feinde früh'],
    ],
    ['Er benötigt keine Nahrung mehr'],
    'Wer Reize wahrnimmt, kann sich auf seine Umwelt einstellen. Das erhöht die Überlebenschance.',
    'Sinnesorgane und Reaktionsfähigkeit schützen Lebewesen vor Gefahren und helfen bei der Nahrungssuche. Auch Pflanzen reagieren so auf Reize.',
  ),
  k.cloze(
    'atmung-luecke',
    'Ergänze das fehlende Gas.',
    'Bei der Atmung nehmen Lebewesen Sauerstoff auf und geben ___ ab.',
    [['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2']],
    'Das beim Stoffwechsel entstehende Gas wird mit der Atemluft ausgeatmet.',
    'Atmung und Gasaustausch gehören zum Stoffwechsel aller Lebewesen. Die Atemluft enthält beim Ausatmen mehr von diesem Gas als beim Einatmen.',
  ),
  k.mc(
    'gruppe-lebewesen',
    'Welche Gruppe nennt ausschließlich Lebewesen?',
    'Rotbuche, Regenwurm, Fliegenpilz',
    [
      'Rotbuche, Sandstein, Regenwurm',
      'Bachwasser, Fliegenpilz, Moos',
      'Granit, Hefe, Kiefer',
    ],
    'Baum, Wurm und Pilz sind Lebewesen. In den anderen Gruppen steckt jeweils ein Gestein oder Wasser.',
    'Zu den Lebewesen zählen Pflanzen, Tiere und Pilze. Gesteine und Wasser gehören zur unbelebten Natur.',
  ),
  k.multi(
    'ist-lebewesen',
    'Ein Fund im Garten könnte ein Lebewesen sein. Welche Beobachtungen sprechen dafür?',
    [
      'Er wird über mehrere Wochen größer',
      'Er reagiert auf Berührung',
      'Er nimmt Nahrung auf',
    ],
    [
      'Er hat eine runde Form',
      'Er ist grün gefärbt',
      'Er liegt im Schatten',
    ],
    'Wachstum, Reizbarkeit und Stoffaufnahme sind Lebensmerkmale. Form, Farbe und Fundort sagen nichts darüber aus.',
    'Um herauszufinden, ob etwas lebt, prüft man Lebensmerkmale. Äußere Eigenschaften wie Form oder Farbe sind kein sicheres Kennzeichen.',
  ),
  k.classify(
    'pflanze-tier',
    'Pflanze oder Tier? Ordne die Aussagen zur Ernährung zu.',
    ['Pflanze', 'Tier'],
    [
      ['Stellt mithilfe von Licht eigene Nährstoffe her', 0],
      ['Frisst andere Lebewesen oder deren Teile', 1],
      ['Nimmt Wasser und Mineralstoffe über Wurzeln auf', 0],
      ['Zerkleinert die Nahrung mit Mund und Zähnen', 1],
    ],
    'Grüne Pflanzen erzeugen ihre Nährstoffe selbst. Tiere müssen ihre Nahrung aufnehmen und verdauen.',
    'Pflanzen und Tiere gewinnen ihre Baustoffe auf verschiedene Weise. Das zeigt, dass der Stoffwechsel je nach Lebewesen anders organisiert ist.',
  ),
  k.match(
    'ernaehrungstypen',
    'Ordne jeder Ernährungsweise ein typisches Tier zu. Ein Eintrag passt zu keiner Ernährungsweise.',
    ['Pflanzenfresser', 'Fleischfresser', 'Allesfresser'],
    ['Feldhase', 'Habicht', 'Wildschwein'],
    'Eiche',
    'Pflanzenfresser ernähren sich von Pflanzenteilen, Fleischfresser von anderen Tieren und Allesfresser von beidem. Eine Eiche ist kein Tier, sondern eine Pflanze.',
    'Die Ernährungsweise gehört zum Stoffwechsel der Tiere. Gebiss, Magen und Darm sind an die jeweilige Nahrung angepasst.',
  ),
)

// ═══ LB1 · Arbeitsweisen der Biologen ════════════════════════════════════════

const a = bank('arbeit', 'Wikipedia: Experiment', 'https://de.wikipedia.org/wiki/Experiment')

const ARBEITSWEISEN = gen(
  a.match(
    'geraete',
    'Welches Gerät hilft bei welcher Aufgabe? Eine Aufgabe passt zu keinem Gerät.',
    ['Lupe', 'Mikroskop', 'Thermometer', 'Waage'],
    [
      'Kleine Körperteile eines Insekts vergrößert betrachten',
      'Zellen einer Zwiebelhaut sichtbar machen',
      'Die Wassertemperatur im Aquarium messen',
      'Die Körpermasse eines Hamsters bestimmen',
    ],
    'Den Gesang einer Amsel notieren',
    'Eine Lupe vergrößert nur wenige Male und zeigt feine Körperteile. Ein Mikroskop vergrößert viel stärker und macht auch Zellen sichtbar.',
    'Biologen wählen ihre Hilfsmittel nach der Frage aus. Messgeräte liefern Zahlenwerte, Lupe und Mikroskop zeigen feine Bauteile.',
  ),
  a.sort(
    'experiment-ablauf',
    'Ordne die Schritte eines Experiments (frühester Schritt zuerst).',
    [
      'Fragestellung formulieren',
      'Vermutung (Hypothese) aufstellen',
      'Versuch planen und durchführen',
      'Beobachtungen und Messwerte protokollieren',
      'Ergebnis auswerten und mit der Vermutung vergleichen',
    ],
    'Man beginnt mit einer Frage und einer Vermutung. Erst danach wird der Versuch geplant, durchgeführt und ausgewertet.',
    'Ein Experiment prüft eine Vermutung unter kontrollierten Bedingungen. Die Auswertung zeigt, ob die Vermutung bestätigt wird oder nicht.',
  ),
  a.classify(
    'beobachtung-deutung',
    'Beobachtung oder Deutung? Ordne die Sätze aus einem Protokoll richtig zu.',
    ['Beobachtung', 'Deutung'],
    [
      ['Die Kresse links ist 4 cm hoch', 0],
      ['Die Kresse links hat mehr Durst', 1],
      ['Die Schnecke zieht ihre Fühler nach der Berührung ein', 0],
      ['Die Schnecke hat Angst vor der Hand', 1],
    ],
    'Messbares und Sichtbares gehört in die Beobachtung. Gefühle oder Absichten kann man nicht sehen und sind Deutungen.',
    'In Protokollen trennt man das, was man wahrnimmt, von dem, was man vermutet. So können andere die Ergebnisse überprüfen.',
  ),
  a.cause(
    'versuchsfehler',
    'Welche Folge hat welcher Fehler im Versuch? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Der Versuch wird nur ein einziges Mal durchgeführt', 'Zufällige Fehler fallen nicht auf'],
      ['Zwei Bedingungen werden gleichzeitig verändert', 'Man weiß nicht, welche Bedingung die Wirkung hat'],
      ['Ein Vergleichsansatz fehlt', 'Man kann das Ergebnis nicht mit dem Normalfall vergleichen'],
    ],
    ['Die Messgeräte zeigen immer den richtigen Wert'],
    'Für aussagekräftige Ergebnisse verändert man nur eine Bedingung, wiederholt den Versuch und führt einen Vergleichsansatz mit.',
    'Gute Versuche sind so geplant, dass sich Ursache und Wirkung eindeutig zuordnen lassen. Wiederholungen sichern die Ergebnisse ab.',
  ),
  a.mc(
    'zeichnen-stift',
    'Wie zeichnet man ein biologisches Objekt richtig?',
    'Mit spitzem Bleistift und ohne Schattierung',
    [
      'Mit dickem Filzstift und kräftigen Schatten',
      'Mit Kugelschreiber in dicken Strichen',
      'Mit Buntstift und ausgemaltem Hintergrund',
    ],
    'Biologische Zeichnungen sollen genau und übersichtlich sein. Deshalb verwendet man einen Bleistift und klare Linien ohne Schatten.',
    'Eine biologische Zeichnung gibt das Wesentliche wieder und ist sachlich, nicht künstlerisch. Fehler lassen sich bei hellen, dünnen Strichen leichter korrigieren.',
  ),
  a.multi(
    'zeichnen-regeln',
    'Welche Angaben gehören zu einer biologischen Zeichnung?',
    [
      'Überschrift mit dem Namen des Objekts',
      'Beschriftungslinien mit Lineal, die sich nicht kreuzen',
      'Angabe der Vergrößerung oder Größe',
    ],
    ['Schattierung für eine räumliche Wirkung', 'Ein bunt ausgemalter Hintergrund'],
    'Eine Zeichnung braucht Titel, Beschriftung und Größenangabe. Zierende Elemente lenken nur vom Objekt ab.',
    'Beschriftungslinien führen von außen zum Teil und enden dort mit einem Punkt. Sie dürfen sich nicht überschneiden, damit nichts verwechselt wird.',
  ),
  a.cloze(
    'beobachten-luecke',
    'Ergänze den Fachbegriff.',
    'Das genaue Wahrnehmen eines Lebewesens, ohne es zu verändern, nennt man ___.',
    [['Beobachten', 'Beobachtung']],
    'Beim Beobachten greift man nicht in das Geschehen ein.',
    'Diese Arbeitsweise ist die einfachste der Biologie. Man nutzt dazu die Sinne und manchmal Hilfsmittel wie Lupe oder Fernglas.',
  ),
  a.text(
    'mittelwert-kresse',
    'Vier Kressepflanzen sind nach 6 Tagen 8 cm, 9 cm, 7 cm und 8 cm hoch. Berechne den Mittelwert der Höhe in cm.',
    ['8', '8 cm'],
    '8 cm',
    'Man addiert alle Werte und teilt durch ihre Anzahl: (8 + 9 + 7 + 8) : 4 = 32 : 4 = 8.',
    'Aus mehreren Messwerten bildet man häufig den Mittelwert. Er gleicht zufällige Unterschiede zwischen einzelnen Pflanzen aus.',
  ),
  a.stopRead(
    'stoppuhr-wurm',
    'Zeitmessungen gehören zu den Messungen im Biologieunterricht. Man liest die Zeit an der Stoppuhr genau ab und notiert sie mit Einheit im Protokoll.',
    {
      question:
        'Beim Versuch zur Fortbewegung kriecht ein Regenwurm über feuchtes Filterpapier bis zur Zielmarke. Die Stoppuhr zeigt am Ziel die benötigte Zeit. Lies sie ab.',
      value: 42.6,
      solution: 'Der Regenwurm brauchte 42,6 s.',
      explanation: 'Die Stoppuhr zeigt am Zielpunkt 42,6 s an. Diese Zeit trägt man mit Einheit ins Protokoll ein.',
    },
  ),
  a.match(
    'methode-frage',
    'Welche Arbeitsweise passt zu welcher Frage? Eine Frage passt zu keiner Arbeitsweise.',
    ['Beobachten', 'Vergleichen', 'Messen', 'Experimentieren'],
    [
      'Wie verhält sich die Schnecke auf einer nassen Glasplatte?',
      'Worin unterscheiden sich Laubblätter von Buche und Eiche?',
      'Wie lang ist das Blatt in Millimetern?',
      'Keimen Samen auch ohne Licht?',
    ],
    'Welche Farbe hat dein Lieblingstier?',
    'Jede Arbeitsweise beantwortet eine bestimmte Art von Frage. Ein Experiment prüft gezielt, was passiert, wenn man eine Bedingung verändert.',
    'Beobachten, Vergleichen, Messen und Experimentieren ergänzen sich. Oft setzt man mehrere Arbeitsweisen nacheinander ein.',
  ),
  a.mc(
    'wiederholung',
    'Warum führt man einen Versuch mehrmals durch?',
    'Zufällige Fehler fallen auf, Ergebnisse werden verlässlicher',
    [
      'Damit das Protokoll am Ende länger wird',
      'Damit die Vermutung auf jeden Fall bestätigt wird',
      'Damit man bei der Auswertung weniger messen muss',
    ],
    'Mehrere Durchgänge zeigen, ob ein Ergebnis zufällig war. So kann man mit dem Mittelwert arbeiten.',
    'Ein einzelner Wert kann durch Messfehler oder Zufall abweichen. Wiederholte Messungen machen Aussagen belastbarer.',
  ),
  a.classify(
    'lupe-mikroskop',
    'Lupe oder Mikroskop? Wähle das passende Hilfsmittel für jede Untersuchung.',
    ['Lupe', 'Mikroskop'],
    [
      ['Flügeladern einer Libelle betrachten', 0],
      ['Zellen der Zwiebelhaut sichtbar machen', 1],
      ['Härchen auf einem Brennnesselblatt betrachten', 0],
      ['Einzeller im Wassertropfen untersuchen', 1],
    ],
    'Was mit der Lupe noch erkennbar ist, ist größer als Zellen. Zellen und Einzeller sind nur mit dem Mikroskop zu sehen.',
    'Die Lupe vergrößert nur wenige Male. Ein Mikroskop kann um ein Vielfaches stärker vergrößern und zeigt deshalb Zellen.',
  ),
  a.cause(
    'keimversuch',
    'Was zeigt dieser Versuchsansatz? Ordne jedem Ansatz das Ergebnis zu. Ein Ergebnis bleibt übrig.',
    [
      ['Bohnensamen auf feuchter Watte, bei Wärme', 'Die Samen keimen'],
      ['Bohnensamen auf trockener Watte, bei Wärme', 'Die Samen keimen nicht'],
      ['Bohnensamen auf feuchter Watte im Kühlschrank', 'Die Keimung verläuft sehr langsam'],
    ],
    ['Die Samen bilden sofort Blüten'],
    'Samen brauchen Wasser und passende Wärme zum Keimen. Der Vergleich der Ansätze zeigt, welche Bedingung entscheidend ist.',
    'Bei einem Keimversuch verändert man jeweils nur eine Bedingung. So erkennt man, welche Bedingung die Keimung beeinflusst.',
  ),
  a.multi(
    'protokoll-inhalt',
    'Was gehört in ein Versuchsprotokoll?',
    [
      'Fragestellung',
      'Material und Durchführung',
      'Beobachtungen und Messwerte',
      'Ergebnis',
    ],
    ['Das Lieblingstier der Gruppe', 'Persönliche Gefühle zum Wetter'],
    'Ein Protokoll hält Frage, Durchführung, Beobachtung und Ergebnis fest. Persönliche Nebensachen gehören nicht hinein.',
    'Ein gutes Protokoll ist so genau, dass andere den Versuch wiederholen können. Es enthält deshalb nur Sachliches.',
  ),
  a.mc(
    'bestimmung',
    'Wozu dient ein Bestimmungsschlüssel?',
    'Er hilft, Lebewesen anhand von Merkmalen zuzuordnen',
    [
      'Er misst die Körpertemperatur eines Tieres',
      'Er zeigt, wie man Versuche protokolliert',
      'Er vergrößert sehr kleine Objekte stark',
    ],
    'Man entscheidet Schritt für Schritt zwischen zwei Merkmalen und kommt so zum Namen der Art.',
    'Bestimmungsschlüssel fragen nach gut erkennbaren Merkmalen wie Blattform oder Körperbau. Wer sie nacheinander beantwortet, findet die Art.',
  ),
  a.sort(
    'mikroskopieren',
    'Ordne die Schritte beim Mikroskopieren (frühester Schritt zuerst).',
    [
      'Das Präparat auf den Objekttisch legen',
      'Mit der kleinsten Vergrößerung scharf stellen',
      'Eine höhere Vergrößerung einstellen und nachstellen',
      'Das Gesehene zeichnen',
    ],
    'Zuerst legt man das Präparat auf. Man beginnt immer mit der kleinsten Vergrößerung, damit man das Objekt findet.',
    'Beim Mikroskopieren stellt man das Bild stets bei kleiner Vergrößerung ein. Erst danach wechselt man auf stärkere Objektive.',
  ),
  a.cloze(
    'hypothese',
    'Ergänze den Fachbegriff.',
    'Eine begründete Vermutung, die man mit einem Versuch prüfen will, heißt ___.',
    [['Hypothese', 'Vermutung']],
    'Eine Hypothese ist eine prüfbare Vermutung. Der Versuch zeigt, ob sie zutrifft.',
    'Naturwissenschaftler überlegen vor dem Versuch, was wohl passieren wird. Diese Erwartung wird durch Experimente bestätigt oder widerlegt.',
  ),
)

// ═══ LB2 · Fische – Überblick ════════════════════════════════════════════════

const fi = bank('fisch', 'Wikipedia: Fische', 'https://de.wikipedia.org/wiki/Fische')

const FISCHE_UEBERBLICK = gen(
  fi.classify(
    'fisch-oder-nicht',
    'Fisch oder kein Fisch? Ordne die Wassertiere ein.',
    ['Fisch', 'Kein Fisch'],
    [
      ['Karpfen', 0],
      ['Delfin', 1],
      ['Hai', 0],
      ['Qualle', 1],
    ],
    'Karpfen und Hai atmen mit Kiemen und haben Flossen. Der Delfin ist ein Säugetier, die Qualle gehört zu den Hohltieren.',
    'Nicht alles, was im Wasser lebt, ist ein Fisch. Fische sind Wirbeltiere mit Kiemen, Flossen und wechselwarmem Körper.',
  ),
  fi.img(
    'img-forelle-grund',
    'Beschrifte die Regenbogenforelle: Wie heißen die markierten Körperteile?',
    FISH_TROUT_ASSET,
    ['auge', 'kiamendeckel', 'rueckenflosse', 'schwanzflosse'],
    ['Schuppenreihe'],
    'Der Kiemendeckel schützt die Kiemen, die Rückenflosse stabilisiert die Lage im Wasser und die Schwanzflosse sorgt für den Antrieb. Das Auge liegt seitlich am Kopf.',
    'Der Körper eines Fisches gliedert sich in Kopf, Rumpf und Schwanz. Die Flossen sitzen an bestimmten Stellen und haben unterschiedliche Aufgaben.',
  ),
  fi.cause(
    'angepasstheit',
    'Wie hilft jedes Merkmal dem Fisch im Wasser? Ordne zu. Ein Vorteil bleibt übrig.',
    [
      ['Spindelförmiger Körper', 'Das Wasser setzt dem Fisch wenig Widerstand entgegen'],
      ['Kiemen', 'Der Fisch nimmt Sauerstoff aus dem Wasser auf'],
      ['Flossen', 'Der Fisch kann steuern, bremsen und das Gleichgewicht halten'],
    ],
    ['Der Fisch kann an Land mit Lungen atmen'],
    'Fische sind an das Leben im Wasser angepasst. Ihr Körperbau passt zu den Anforderungen des Lebensraums.',
    'Ein Merkmal, das dem Lebewesen in seinem Lebensraum nützt, nennt man Angepasstheit. Bei Fischen betreffen sie Körperform, Atmung und Fortbewegung.',
  ),
  fi.multi(
    'merkmale-fische',
    'Welche Merkmale haben Fische?',
    ['Atmung mit Kiemen', 'Flossen zur Fortbewegung', 'Wechselwarme Körpertemperatur'],
    ['Atmung mit Lungen', 'Fell als Wärmeschutz', 'Konstant warme Körpertemperatur'],
    'Fische atmen mit Kiemen und sind wechselwarm. Lungen, Fell und konstante Körpertemperatur treten bei Säugetieren auf.',
    'Zu den Fischen gehören Tiere mit Kiemen, Flossen und einer Körpertemperatur, die vom Wasser abhängt. Sie legen meist Eier im Wasser ab.',
  ),
  fi.cloze(
    'wechselwarm',
    'Ergänze den Fachbegriff.',
    'Die Körpertemperatur von Fischen richtet sich nach der Wassertemperatur. Man nennt sie deshalb ___.',
    [['wechselwarm', 'Wechselwarm']],
    'Wechselwarme Tiere können ihre Körpertemperatur nicht selbst regeln und passen sie der Umgebung an.',
    'Bei Kälte sind Fische träge und fressen wenig. Bei Wärme werden sie aktiver, weil ihr Stoffwechsel schneller abläuft.',
  ),
  fi.sort(
    'atemweg-kiemen',
    'Ordne den Weg des Atemwassers durch einen Fisch (frühester Schritt zuerst).',
    [
      'Der Fisch nimmt Wasser durch das Maul auf',
      'Das Wasser strömt an den Kiemen vorbei',
      'Sauerstoff geht aus dem Wasser ins Blut über',
      'Das Wasser fließt unter dem Kiemendeckel hinaus',
    ],
    'Das Wasser fließt in einer Richtung durch Maul, Kiemenraum und Kiemendeckel nach außen. An den Kiemen wechselt der Sauerstoff ins Blut.',
    'Fische pumpen ständig Wasser über ihre Kiemen. Die Kiemenblättchen haben viele feine Falten, damit viel Sauerstoff übertreten kann.',
  ),
  fi.mc(
    'delfin',
    'Ein Delfin sieht aus wie ein Fisch. Warum zählt er trotzdem nicht zu den Fischen?',
    'Er atmet mit Lungen und säugt Junge',
    [
      'Er besitzt keine Flossen am Körper',
      'Er lebt nicht dauerhaft im Wasser',
      'Er legt Eier in das Wasser ab',
    ],
    'Ein Delfin atmet Luft und gebiert lebende Junge, die er mit Milch ernährt. Das sind Merkmale von Säugetieren.',
    'Ähnliche Körperformen können unabhängig entstehen, wenn Tiere gleiche Lebensräume nutzen. Die inneren Merkmale entscheiden über die Zugehörigkeit zu einer Tiergruppe.',
  ),
  fi.match(
    'wirbeltierklassen',
    'Ordne jeder Wirbeltiergruppe ihr Kennzeichen zu. Ein Kennzeichen passt zu keiner dieser Gruppen.',
    ['Fische', 'Lurche', 'Kriechtiere', 'Vögel'],
    [
      'Kiemen und Flossen, Leben im Wasser',
      'Feuchte, nackte Haut und Entwicklung über Larven',
      'Trockene Hornschuppen und Eier mit Schale',
      'Federn und Flügel',
    ],
    'Fell und Milchdrüsen',
    'Jede Wirbeltiergruppe hat typische Merkmale. Fell und Milchdrüsen kennzeichnen die Säugetiere.',
    'Die fünf Wirbeltiergruppen unterscheiden sich in Körperbedeckung, Atmung und Fortpflanzung. Nur Fische sind auf Kiemen und Wasserleben festgelegt.',
  ),
  fi.cause(
    'fisch-an-land',
    'Was passiert in diesen Situationen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Ein Fisch liegt auf dem Trockenen', 'Die Kiemenblättchen verkleben, er kann kaum atmen'],
      ['Das Wasser eines Teichs ist sehr warm', 'Im Wasser ist weniger Sauerstoff gelöst'],
      ['Das Wasser wird im Winter sehr kalt', 'Der Fisch bewegt sich langsamer'],
    ],
    ['Der Fisch bekommt ein Fell'],
    'Fische sind auf Wasser angewiesen und von der Wassertemperatur abhängig. Sauerstoff löst sich in kaltem Wasser besser als in warmem.',
    'An Land fallen die feinen Kiemenblättchen zusammen und verkleben, sodass kaum noch Gasaustausch möglich ist. Kaltes Wasser enthält mehr gelösten Sauerstoff als warmes.',
  ),
  fi.multi(
    'widerstand',
    'Welche Eigenschaften verringern den Wasserwiderstand eines Fisches?',
    ['Spindelförmiger Körper', 'Glatte Haut mit Schleim', 'Dicht anliegende Schuppen'],
    ['Weit abstehende Stacheln', 'Kantiger, eckiger Körper'],
    'Ein glatter, spindelförmiger Körper gleitet leicht durchs Wasser. Abstehende Teile würden das Wasser bremsen.',
    'Der Schleim auf der Haut verringert die Reibung. Dicht anliegende Schuppen bilden eine glatte Oberfläche.',
  ),
  fi.classify(
    'fisch-saeuger',
    'Fisch oder Säugetier? Ordne die Aussagen zu.',
    ['Fisch', 'Säugetier'],
    [
      ['Atmet mit Kiemen im Wasser', 0],
      ['Säugt die Jungen mit Milch', 1],
      ['Hat eine mit Schuppen bedeckte Haut', 0],
      ['Atmet Luft mit Lungen', 1],
    ],
    'Kiemen und Schuppen kennzeichnen Fische. Milchdrüsen und Lungen kennzeichnen Säugetiere.',
    'Fische und wasserlebende Säugetiere wie Wale sehen ähnlich aus, unterscheiden sich aber im Körperbau. Entscheidend sind Atmung und Fortpflanzung.',
  ),
  fi.cloze(
    'wirbelsaeule',
    'Ergänze den Fachbegriff.',
    'Fische gehören zu den Wirbeltieren, weil ihr Körper von einer ___ gestützt wird.',
    [['Wirbelsäule']],
    'Die Wirbelsäule besteht aus einzelnen Wirbeln und stützt den Körper. Bei Fischen ist sie seitlich biegsam.',
    'Alle Wirbeltiere haben ein Innenskelett. Beim Schwimmen bewegt sich der Fischkörper wellenförmig zur Seite.',
  ),
  fi.img(
    'img-organe-grund',
    'Beschrifte das Schema eines Knochenfisches: Welche inneren Organe sind markiert?',
    FISH_ORGANS_ASSET,
    ['kiemen', 'herz', 'schwimmblase', 'darm'],
    ['Niere'],
    'Die Kiemen nehmen Sauerstoff auf, das Herz pumpt das Blut und die Schwimmblase hilft beim Schweben. Der Darm verdaut die Nahrung.',
    'Auch im Inneren des Fisches liegen die Organe nach einem festen Bauplan. Die Schwimmblase füllt sich mit Gas und regelt die Schwebetiefe.',
  ),
  fi.mc(
    'stromlinie-warum',
    'Warum haben schnelle Wassertiere meist eine Stromlinienform?',
    'Wasser bremst Bewegungen viel stärker als Luft',
    [
      'Wasser ist viel leichter als Luft und bremst kaum',
      'Eine runde Form erleichtert den Tieren die Atmung',
      'Eine schlanke Form erleichtert den Tieren das Fressen',
    ],
    'Wasser ist viel dichter als Luft und bremst stark. Eine Stromlinienform lässt die Strömung glatt am Körper entlanggleiten.',
    'Je weniger Wasser ein Körper verdrängen muss, desto weniger Energie braucht das Schwimmen. Deshalb haben Fische, Delfine und Pinguine ähnliche Körperformen.',
  ),
  fi.classify(
    'knorpel-knochen',
    'Knorpelfisch oder Knochenfisch? Ordne die Tiere zu.',
    ['Knorpelfisch', 'Knochenfisch'],
    [
      ['Hai', 0],
      ['Forelle', 1],
      ['Rochen', 0],
      ['Hering', 1],
    ],
    'Haie und Rochen haben ein Skelett aus Knorpel. Forelle und Hering besitzen ein Skelett aus Knochen.',
    'Die Fische werden nach ihrem Skelett in Knorpelfische und Knochenfische eingeteilt. Die meisten heute lebenden Fischarten sind Knochenfische.',
  ),
)

// ═══ LB2 · Fische – Aufbau und Bestandteile ══════════════════════════════════

const fa = bank('fischaufbau', 'Wikipedia: Fischflosse', 'https://de.wikipedia.org/wiki/Fischflosse')

const FISCHE_AUFBAU = gen(
  fa.img(
    'img-flossen',
    'Beschrifte die Flossen der Regenbogenforelle.',
    FISH_TROUT_ASSET,
    ['rueckenflosse', 'brustflosse', 'bauchflosse', 'afterflosse'],
    ['Fettflosse'],
    'Die Rückenflosse liegt oben, Brust- und Bauchflossen paarweise unten, die Afterflosse hinter dem After. Die Forelle hat zusätzlich eine kleine Fettflosse.',
    'Fische haben unpaare und paarige Flossen. Unpaare sind Rücken-, After- und Schwanzflosse, paarig sind Brust- und Bauchflossen.',
  ),
  fa.match(
    'flossen-aufgabe',
    'Welche Flosse hat welche Hauptaufgabe? Eine Aufgabe passt zu keiner Flosse.',
    ['Schwanzflosse', 'Rückenflosse', 'Brustflosse'],
    [
      'Vortrieb beim Schwimmen',
      'Wirkt wie ein Kiel und verhindert Kippen',
      'Steuern und Bremsen',
    ],
    'Aufnahme von Sauerstoff',
    'Die Schwanzflosse wirkt wie ein Paddel. Rücken- und Bauchflosse wirken wie Kiele, die Brustflossen dienen als Steuer und Bremse.',
    'Jede Flosse hat im Körperbau eine eigene Aufgabe. Zusammen ermöglichen sie präzises Schwimmen in alle Richtungen.',
  ),
  fa.classify(
    'paarig-unpaarig',
    'Paarige oder unpaare Flosse? Ordne zu.',
    ['Paarige Flossen', 'Unpaare Flossen'],
    [
      ['Brustflossen', 0],
      ['Rückenflosse', 1],
      ['Bauchflossen', 0],
      ['Schwanzflosse', 1],
    ],
    'Brust- und Bauchflossen gibt es links und rechts. Rücken- und Schwanzflosse liegen jeweils einmal in der Körpermitte.',
    'Die paarigen Flossen entsprechen den Gliedmaßen der Landwirbeltiere. Die unpaaren Flossen sitzen auf der Mittellinie des Körpers.',
  ),
  fa.sort(
    'koerperabschnitte',
    'Ordne die Körperabschnitte eines Fisches von vorn nach hinten.',
    ['Kopf mit Maul und Augen', 'Rumpf mit Rücken- und Brustflossen', 'Schwanzstiel', 'Schwanzflosse'],
    'Der Fischkörper ist von vorn nach hinten in Kopf, Rumpf und Schwanz gegliedert. Die Schwanzflosse bildet das hintere Ende.',
    'Bei Fischen gehen Kopf und Rumpf ohne Hals ineinander über. Dadurch bleibt der Körper steif und gleitet gut durch das Wasser.',
  ),
  fa.mc(
    'kiemendeckel',
    'Welche Aufgabe hat der Kiemendeckel eines Knochenfisches?',
    'Er schützt die Kiemen und lenkt den Wasserstrom',
    [
      'Er nimmt Beute beim Jagen auf',
      'Er dient als Antrieb beim schnellen Schwimmen',
      'Er speichert Sauerstoff für lange Tauchgänge',
    ],
    'Der Kiemendeckel ist eine bewegliche Knochenplatte. Er deckt die Kiemen ab und öffnet und schließt sich beim Atmen.',
    'Die Kiemen sind zarte, gut durchblutete Organe. Sie liegen seitlich am Kopf und werden vom Atemwasser umspült.',
  ),
  fa.cause(
    'flosse-folge',
    'Was geschieht, wenn eine Flosse ausfällt? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Der Fisch verliert die Schwanzflosse', 'Er kommt kaum noch voran'],
      ['Der Fisch hat keine Rückenflosse mehr', 'Er kippt leicht zur Seite'],
      ['Eine Brustflosse ist verletzt', 'Er kann schlecht bremsen und steuern'],
    ],
    ['Er kann plötzlich an Land atmen'],
    'Die Flossen haben feste Aufgaben. Fällt eine aus, leidet genau diese Fähigkeit.',
    'Ohne Schwanzflosse fehlt der Hauptantrieb. Ohne Rücken- und Bauchflossen kippt der Körper leichter um die Längsachse.',
  ),
  fa.multi(
    'organe-fisch',
    'Welche Organe liegen im Inneren eines Fisches?',
    ['Herz', 'Leber', 'Schwimmblase', 'Darm'],
    ['Lunge', 'Muskelmagen'],
    'Fische haben Herz, Leber, Darm und Schwimmblase. Eine Lunge besitzen sie nicht, sie atmen mit Kiemen.',
    'Fische atmen mit Kiemen und besitzen keine Lunge. Die Organe der Verdauung und des Kreislaufs liegen in der Leibeshöhle.',
  ),
  fa.img(
    'img-organe',
    'Beschrifte die inneren Organe des Fisches.',
    FISH_ORGANS_ASSET,
    ['leber', 'magen', 'schwimmblase', 'herz'],
    ['Harnblase'],
    'Die Leber ist eine große Verdauungsdrüse. Der Magen beginnt die Verdauung und die Schwimmblase liegt oben im Rumpf. Das Herz sitzt weit vorn hinter den Kiemen.',
    'Das Herz des Fisches besteht aus einer Kammer und einer Vorkammer. Das Blut fließt vom Herz zu den Kiemen und von dort in den Körper.',
  ),
  fa.cloze(
    'schwimmblase',
    'Ergänze den Fachbegriff.',
    'Ein gasgefülltes Organ, mit dem viele Knochenfische im Wasser schweben, heißt ___.',
    [['Schwimmblase']],
    'Die Schwimmblase wird mit Gas gefüllt oder entleert. Dadurch kann der Fisch in jeder Tiefe schweben.',
    'Mit diesem Organ gleicht der Fisch sein Gewicht im Wasser aus. Haie besitzen es nicht und müssen deshalb ständig schwimmen.',
  ),
  fa.classify(
    'flosse-aufgabe-klasse',
    'Antrieb oder Steuerung? Ordne die Flossen ihrer Hauptaufgabe zu.',
    ['Hauptsächlich Antrieb', 'Hauptsächlich Steuern und Stabilisieren'],
    [
      ['Schwanzflosse', 0],
      ['Brustflossen', 1],
      ['Rückenflosse', 1],
      ['Bauchflossen', 1],
    ],
    'Die kräftige Schwanzflosse treibt den Fisch an. Die übrigen Flossen steuern, bremsen und stabilisieren.',
    'Die meisten Fische schwimmen durch seitliche Schlängelbewegungen von Rumpf und Schwanz. Die übrigen Flossen sorgen für Stabilität und Richtung.',
  ),
  fa.mc(
    'fettflosse',
    'Welche Flosse besitzen Forellen, viele andere Fische aber nicht?',
    'Eine Fettflosse hinter der Rückenflosse',
    ['Eine zweite Schwanzflosse am Ende', 'Eine zusätzliche Flosse am Kopf', 'Eine zusätzliche Flosse an der Kehle'],
    'Lachsartige Fische wie die Forelle tragen hinter der Rückenflosse eine kleine, fleischige Fettflosse ohne Flossenstrahlen.',
    'Diese Flosse enthält keine Stützstrahlen. Sie unterscheidet Forellen und Lachse von vielen anderen Knochenfischen.',
  ),
  fa.match(
    'organ-aufgabe',
    'Welches Organ erfüllt welche Aufgabe? Eine Aufgabe passt zu keinem Organ.',
    ['Kiemen', 'Herz', 'Leber', 'Schwimmblase'],
    [
      'Aufnahme von Sauerstoff aus dem Wasser',
      'Pumpt das Blut durch den Körper',
      'Verarbeitet und speichert Nährstoffe',
      'Regelt die Schwebetiefe im Wasser',
    ],
    'Zerkleinert Nahrung mit Zähnen',
    'Die Organe eines Fisches haben jeweils eigene Aufgaben. Kiemen, Herz, Leber und Schwimmblase arbeiten zusammen.',
    'Das Blut nimmt an den Kiemen Sauerstoff auf und versorgt damit die Organe. Die Leber speichert und verarbeitet Nährstoffe aus der Verdauung.',
  ),
  fa.cause(
    'bau-folge',
    'Wie wirkt sich der Körperbau aus? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Schuppen liegen dachziegelartig übereinander', 'Der Körper ist geschützt und trotzdem beweglich'],
      ['Die Haut ist mit Schleim überzogen', 'Der Fisch gleitet mit wenig Reibung durchs Wasser'],
      ['Die Schwimmblase wird mit Gas gefüllt', 'Der Fisch steigt im Wasser auf'],
    ],
    ['Der Fisch kann nun an Land laufen'],
    'Schuppen, Schleim und Schwimmblase erfüllen jeweils eine eigene Funktion. Sie sind Angepasstheiten an das Leben im Wasser.',
    'Dachziegelartig angeordnete Schuppen schützen die Haut und lassen den Körper beweglich bleiben. Gas in der Schwimmblase macht den Fisch leichter.',
  ),
  fa.multi(
    'flossen-paarig',
    'Welche Flossen kommen bei einem Fisch paarweise vor?',
    ['Brustflossen', 'Bauchflossen'],
    ['Rückenflosse', 'Schwanzflosse', 'Afterflosse'],
    'Brust- und Bauchflossen sitzen links und rechts am Körper. Rücken-, After- und Schwanzflosse sitzen in der Körpermitte.',
    'Paarige Flossen stabilisieren und steuern. Unpaare Flossen dienen vor allem dem Vortrieb und der Stabilisierung der Körperlage.',
  ),
  fa.cloze(
    'kieme-aufnahme',
    'Ergänze das fehlende Wort.',
    'Fische nehmen den im Wasser gelösten Sauerstoff mit ihren ___ auf.',
    [['Kiemen']],
    'In den Kiemen geht der gelöste Sauerstoff ins Blut über. Dort wird auch Kohlenstoffdioxid abgegeben.',
    'Die Atemorgane der Fische bestehen aus sehr dünnen, stark durchbluteten Blättchen. So tritt der Sauerstoff leicht aus dem Wasser ins Blut über.',
  ),
)

// ═══ LB2 · Fische – Merkmale und Angepasstheit ═══════════════════════════════

const fm = bank('fischmerk', 'Wikipedia: Seitenlinienorgan', 'https://de.wikipedia.org/wiki/Seitenlinienorgan')

const FISCHE_MERKMALE = gen(
  fm.match(
    'merkmal-funktion',
    'Welche Aufgabe hat welches Körpermerkmal? Eine Aufgabe passt zu keinem Merkmal.',
    ['Seitenlinie', 'Schuppen', 'Schleimschicht', 'Kiemen'],
    [
      'Nimmt Strömung und Druckwellen im Wasser wahr',
      'Schützen die Haut wie ein Panzer aus Plättchen',
      'Verringert die Reibung und schützt vor Krankheitserregern',
      'Nehmen Sauerstoff aus dem Wasser auf',
    ],
    'Speichert Nährstoffe für den Winter',
    'Die Seitenlinie ist ein Sinnesorgan, Schuppen und Schleim schützen die Haut. Die Kiemen sind Atmungsorgane.',
    'Jedes Merkmal hat bei Fischen eine eigene Aufgabe. Zusammen machen sie das Leben im Wasser möglich.',
  ),
  fm.img(
    'img-sinne-schutz',
    'Beschrifte die Körperteile der Forelle, mit denen sie Reize wahrnimmt oder ihre Kiemen schützt.',
    FISH_TROUT_ASSET,
    ['seitenlinie', 'auge', 'kiamendeckel'],
    ['Kiemenlamelle'],
    'Das Auge nimmt Licht wahr, die Seitenlinie spürt Wasserbewegungen und der Kiemendeckel schützt die Kiemen. Die Seitenlinie verläuft an der Körperseite entlang.',
    'Fische orientieren sich nicht nur mit den Augen. Die Seitenlinie ergänzt das Sehen, vor allem in trübem oder dunklem Wasser.',
  ),
  fm.sort(
    'seitenlinie-weg',
    'Ordne den Ablauf, wie ein Fisch mit der Seitenlinie Beute wahrnimmt (frühester Schritt zuerst).',
    [
      'Ein Beutetier bewegt sich im Wasser',
      'Es entstehen kleine Druckwellen',
      'Sinneszellen der Seitenlinie nehmen die Druckwellen wahr',
      'Der Fisch wendet sich der Beute zu',
    ],
    'Zuerst entstehen die Wasserbewegungen. Danach nehmen die Sinneszellen sie wahr und erst dann reagiert der Fisch.',
    'Die Seitenlinie liegt in Kanälen unter der Haut. Winzige Sinneshärchen reagieren auf Druck und Strömung.',
  ),
  fm.cause(
    'tarnung~cause',
    'Wie hilft die Färbung dem Fisch? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Der Rücken ist dunkel gefärbt', 'Von oben ist er kaum vom dunklen Gewässergrund zu unterscheiden'],
      ['Der Bauch ist hell und silbrig', 'Von unten ist er kaum vom hellen Himmel zu unterscheiden'],
      ['Der Fisch lebt in trübem Wasser, die Sicht ist schlecht', 'Die Seitenlinie hilft bei der Orientierung'],
    ],
    ['Er kann sich dadurch an Land tarnen'],
    'Dunkler Rücken und heller Bauch sind eine häufige Tarnung bei Fischen. In trübem Wasser sorgt die Seitenlinie für Orientierung.',
    'Raubtiere und Beutetiere sehen Fische meist von oben oder von unten. Die verschiedene Färbung von Rücken und Bauch macht sie in beiden Fällen schwer erkennbar.',
  ),
  fm.classify(
    'tarnung~klass',
    'Rücken oder Bauch? Ordne die Aussagen über die Färbung vieler Fische zu.',
    ['Rückenseite', 'Bauchseite'],
    [
      ['Dunkel gefärbt', 0],
      ['Hell und silbrig', 1],
      ['Kaum vom Gewässerboden zu unterscheiden, wenn man von oben schaut', 0],
      ['Kaum vom hellen Himmel zu unterscheiden, wenn man von unten schaut', 1],
    ],
    'Viele Fische sind oben dunkel und unten hell. Diese Gegenschattierung macht sie schwerer erkennbar.',
    'Bei Fischen wie dem Hering ist die Färbung besonders deutlich. Die Tarnung schützt vor Raubfischen und Vögeln.',
  ),
  fm.mc(
    'orientierung-truebe',
    'Womit nehmen Fische in trübem Wasser Hindernisse und Strömung wahr?',
    'Mit der Seitenlinie, die Strömung spürt',
    [
      'Mit feinen Tasthaaren am Schwanz',
      'Mit Riechzellen im Kiemendeckel',
      'Mit den Tastzähnen im Maul',
    ],
    'Die Seitenlinie zieht sich an beiden Körperseiten entlang. Sie ist ein Sinnesorgan für Wasserbewegungen.',
    'Auch blinde Höhlenfische finden sich im Wasser gut zurecht. Das Sehen ist für Fische nicht der einzige wichtige Sinn.',
  ),
  fm.multi(
    'schuppen-aussagen',
    'Welche Aussagen über Fischschuppen stimmen?',
    [
      'Sie liegen wie Dachziegel übereinander',
      'Sie wachsen mit dem Fisch mit',
      'Sie schützen die Haut',
    ],
    ['Sie werden regelmäßig gewechselt wie Vogelfedern', 'Sie dienen der Atmung'],
    'Fischschuppen wachsen mit dem Tier, sie werden nicht gewechselt. Sie schützen die Haut und die Atmung übernehmen die Kiemen.',
    'Die Schuppen stecken in der Lederhaut und werden von einer dünnen Oberhaut mit Schleim bedeckt. Sie überlappen sich und schützen so vor Verletzungen.',
  ),
  fm.classify(
    'sinne-fisch',
    'Welches Sinnesorgan nimmt den Reiz wahr? Ordne zu.',
    ['Auge', 'Seitenlinie', 'Nasengruben'],
    [
      ['Den Schatten eines Reihers über dem Wasser erkennen', 0],
      ['Die Wasserwirbel eines schwimmenden Raubfisches spüren', 1],
      ['Eine Duftspur von Futter im Wasser wittern', 2],
    ],
    'Jeder Reiz wird von einem passenden Sinnesorgan aufgenommen. Das Auge nimmt Licht wahr, die Seitenlinie Wasserbewegungen und die Nasengruben gelöste Duftstoffe.',
    'Fische riechen mit Nasengruben am Kopf. Die Seitenlinie und die Augen ergänzen das Riechen.',
  ),
  fm.cloze(
    'seitenlinie-luecke',
    'Ergänze den Fachbegriff.',
    'Das Sinnesorgan, mit dem Fische Strömung und Wasserbewegungen spüren, heißt ___.',
    [['Seitenlinie', 'Seitenlinienorgan']],
    'Die Seitenlinie verläuft auf beiden Körperseiten vom Kopf bis zum Schwanz.',
    'Sie besteht aus Sinneszellen mit feinen Härchen. Diese reagieren auf Druckänderungen im Wasser.',
  ),
  fm.match(
    'koerperform-lebensweise',
    'Welche Körperform passt zu welcher Lebensweise? Eine Lebensweise passt zu keiner Form.',
    ['Spindelförmig (Forelle)', 'Seitlich abgeflacht (Brasse)', 'Plattfisch (Scholle)', 'Schlangenförmig (Aal)'],
    [
      'Schneller Schwimmer im strömenden Wasser',
      'Wendig in ruhigen, bewachsenen Gewässern',
      'Liegt getarnt am Meeresboden',
      'Schlängelt sich durch enge Spalten und Schlamm',
    ],
    'Schwebt dauerhaft an der Wasseroberfläche',
    'Die Körperform eines Fisches passt zu seinem Lebensraum. Schnelle Schwimmer sind spindelförmig, Bodenfische sind oft flach.',
    'Aus der Körperform kann man auf die Lebensweise schließen. Das ist ein typisches Beispiel für Angepasstheit.',
  ),
  fm.mc(
    'alter-schuppen',
    'Woran kann man bei vielen Fischen das Alter ablesen?',
    'An Zuwachsringen auf den Schuppen',
    [
      'An der Länge der Flossen',
      'An der Zahl der Zähne im Maul',
      'An der Farbe der Augen',
    ],
    'Im Sommer wachsen die Schuppen schnell, im Winter langsam. So entstehen Ringe, ähnlich wie bei den Jahresringen eines Baumes.',
    'Fischkundler untersuchen Schuppen unter dem Mikroskop. Aus dem Wachstumsmuster schließen sie auf das Alter des Fisches.',
  ),
  fm.cause(
    'schutzschicht',
    'Was folgt aus der Verletzung der Schutzschichten? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Ein Fisch wird mit trockenen Händen angefasst', 'Die Schleimschicht wird beschädigt'],
      ['Durch eine Verletzung fehlen mehrere Schuppen', 'Krankheitserreger dringen leichter ein'],
      ['Die Kiemen sind stark verschmutzt', 'Der Fisch nimmt weniger Sauerstoff auf'],
    ],
    ['Der Fisch kann nun schneller schwimmen'],
    'Schleim und Schuppen schützen vor Krankheitserregern. Verschmutzte Kiemen können weniger Sauerstoff aufnehmen.',
    'Deshalb feuchtet man seine Hände an, bevor man einen Fisch anfasst. Die Schleimschicht ist eine wichtige Schutzhülle.',
  ),
  fm.multi(
    'atmung-angepasst',
    'Welche Angepasstheiten helfen Fischen beim Atmen im Wasser?',
    ['Große, stark durchblutete Kiemen', 'Ständiger Wasserstrom über die Kiemen'],
    ['Dicke, trockene Hornhaut am Körper', 'Zwei Atemlöcher auf dem Rücken'],
    'Viele dünne Kiemenblättchen und frisches Atemwasser ermöglichen die Sauerstoffaufnahme. Hornhaut und Atemlöcher spielen bei Fischen keine Rolle.',
    'Die Kiemenblättchen vergrößern die Oberfläche für den Gasaustausch. Sie sind sehr dünn, damit der Sauerstoff schnell ins Blut gelangt.',
  ),
  fm.curve(
    'atemfrequenz-temp',
    'Die Körpertemperatur der Fische hängt von der Wassertemperatur ab. Daher steigt auch ihre Atemfrequenz bei wärmerem Wasser an. Dies kann man an den Kiemendeckelschlägen zählen.',
    {
      question:
        'Bei einem Karpfen zählt man die Kiemendeckelschläge je Minute. Bei 4 °C sind es etwa 20, bei 24 °C etwa 100 Schläge. Zeichne ein Diagramm der Atemfrequenz in Abhängigkeit von der Wassertemperatur.',
      xAxis: { min: 4, max: 24, step: 4, label: 'Wassertemperatur in °C' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Schläge je Minute' },
      sample: cdSamplesFromFunction((t) => 20 + 4 * (t - 4), 4, 24, 21),
      features: [
        { type: 'startsAt', y: 20, tol: 15 },
        { type: 'monotonic', dir: 'increasing', from: 4, to: 24, minChange: 40 },
        { type: 'endsAt', y: 100, tol: 20 },
      ],
      solution: 'Eine ansteigende Kurve von etwa 20 auf etwa 100 Schläge je Minute.',
      explanation:
        'Fische sind wechselwarm. Bei höherer Temperatur läuft der Stoffwechsel schneller ab, deshalb atmen sie schneller.',
    },
  ),
  fm.text(
    'rechnen-atemzuege',
    'Eine Forelle bewegt bei 12 °C ihren Kiemendeckel etwa 60-mal pro Minute. Wie viele Schläge sind es in 5 Minuten?',
    ['300'],
    '300 Schläge',
    'In 5 Minuten sind es 5 mal 60 Schläge, also 300.',
    'Die Kiemendeckelbewegung pumpt Wasser über die Kiemen. Ihre Anzahl zeigt, wie stark der Stoffwechsel des Fisches gerade arbeitet.',
  ),
)

// ═══ LB2 · Fische – Lebensraum und Vielfalt ══════════════════════════════════

const fl = bank('fischlebensraum', 'Wikipedia: Fische', 'https://de.wikipedia.org/wiki/Fische')

const FISCHE_LEBENSRAUM = gen(
  fl.classify(
    'raub-friedfisch',
    'Raubfisch oder Friedfisch? Ordne die Arten zu.',
    ['Raubfisch', 'Friedfisch'],
    [
      ['Hecht', 0],
      ['Karpfen', 1],
      ['Zander', 0],
      ['Brasse', 1],
    ],
    'Hecht und Zander jagen andere Fische. Karpfen und Brasse fressen vor allem Pflanzenteile, Plankton und Kleintiere am Grund.',
    'Raubfische ernähren sich von anderen Tieren, vor allem Fischen. Friedfische fressen überwiegend Pflanzen, Plankton und kleine Bodentiere.',
  ),
  fl.classify(
    'suess-salz',
    'Süßwasser oder Salzwasser? Ordne die Fische ihrem Lebensraum zu.',
    ['Süßwasser', 'Salzwasser'],
    [
      ['Bachforelle', 0],
      ['Hering', 1],
      ['Karpfen', 0],
      ['Thunfisch', 1],
    ],
    'Forelle und Karpfen leben in Seen und Flüssen. Hering und Thunfisch leben im Meer.',
    'Süßwasser enthält kaum Salz, Meerwasser etwa 3,5 Prozent. Die meisten Fischarten sind auf einen der beiden Lebensräume angepasst.',
  ),
  fl.match(
    'fischart-merkmal',
    'Welche Art passt zu welcher Beschreibung? Eine Beschreibung passt zu keiner Art.',
    ['Hecht', 'Karpfen', 'Bachforelle', 'Hering'],
    [
      'Lauert zwischen Wasserpflanzen auf Beute',
      'Sucht am Gewässergrund nach Pflanzenteilen und Kleintieren',
      'Lebt in kühlen, schnell fließenden Bächen',
      'Bildet große Schwärme im Meer',
    ],
    'Lebt dauerhaft an Land',
    'Die Lebensweise einer Fischart hängt eng mit ihrem Körperbau zusammen. Hechte sind Lauerjäger, Karpfen suchen am Grund, Forellen leben im Bach.',
    'Fische besetzen verschiedene Nischen in Gewässern. Dadurch teilen sie sich Nahrung und Raum auf.',
  ),
  fl.cause(
    'bau-ernaehrung',
    'Wie passt der Körperbau zur Ernährung? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Ein Raubfisch jagt andere Fische', 'Spitze Zähne halten die Beute fest'],
      ['Ein Friedfisch sucht den Gewässergrund ab', 'Sein Maul ist nach unten gerichtet'],
      ['Ein Schwarmfisch lebt im offenen Wasser', 'Viele Augen entdecken Feinde früher'],
    ],
    ['Sie benötigen keine Nahrung'],
    'Gebiss und Mundstellung passen zur Nahrung. Im Schwarm erkennen viele Tiere Gefahren schneller.',
    'Der Körperbau eines Fisches spiegelt seine Ernährungsweise. Auch Schwarmverhalten ist eine Angepasstheit.',
  ),
  fl.sort(
    'fluss-regionen',
    'Ordne die Fische in der Reihenfolge, in der sie von der Quelle bis zur Mündung eines Flusses typisch sind.',
    [
      'Forelle im kalten Quellbach',
      'Äsche im schnell fließenden Oberlauf',
      'Barbe im Mittellauf',
      'Brasse im ruhigen Unterlauf',
    ],
    'Zur Mündung hin wird das Wasser wärmer, langsamer und sauerstoffärmer. Die Fischarten wechseln entsprechend.',
    'Entlang eines Flusses ändern sich Temperatur, Strömung und Sauerstoffgehalt. Jede Fischregion wird nach ihrer typischen Art benannt.',
  ),
  fl.mc(
    'forelle-sauerstoff',
    'Warum leben Forellen in kühlen, schnell fließenden Bächen?',
    'Das Wasser dort enthält viel gelösten Sauerstoff',
    [
      'Das Wasser dort ist besonders salzreich',
      'Das Wasser dort ist besonders warm',
      'Das Wasser dort ist besonders trüb',
    ],
    'Kaltes, bewegtes Wasser nimmt viel Sauerstoff aus der Luft auf. Forellen haben einen hohen Sauerstoffbedarf.',
    'Die Bachforelle ist ein typischer Bewohner sauberer, kühler Bäche. Bei Wärme oder Verschmutzung verschwindet sie schnell aus dem Gewässer.',
  ),
  fl.multi(
    'salzwasserfische',
    'Welche Fische leben im Meer?',
    ['Hering', 'Thunfisch', 'Scholle'],
    ['Hecht', 'Bachforelle'],
    'Hering, Thunfisch und Scholle sind Meeresfische. Hecht und Bachforelle leben im Süßwasser.',
    'Meeresfische müssen mit dem Salzgehalt des Wassers zurechtkommen. Süßwasserfische sind auf wenig Salz im Wasser angepasst.',
  ),
  fl.classify(
    'fliess-still',
    'Fließgewässer oder Stillgewässer? Ordne zu.',
    ['Fließgewässer', 'Stillgewässer'],
    [
      ['Bach', 0],
      ['Teich', 1],
      ['Fluss', 0],
      ['See', 1],
    ],
    'In Fließgewässern strömt das Wasser in eine Richtung. Teiche und Seen haben kaum Strömung.',
    'Fließgewässer sind sauerstoffreicher als Stillgewässer. Das beeinflusst, welche Fische dort leben.',
  ),
  fl.cloze(
    'raubfisch-luecke',
    'Ergänze den Fachbegriff.',
    'Fische, die sich überwiegend von anderen Tieren ernähren, nennt man ___.',
    [['Raubfische', 'Raubfisch']],
    'Raubfische jagen Fische, Krebse oder Insektenlarven.',
    'Diese Fische haben meist ein großes Maul mit spitzen Zähnen. Sie stehen in der Nahrungskette am Ende.',
  ),
  fl.sort(
    'nahrungskette-teich',
    'Ordne die Nahrungskette im Teich (Anfang der Kette zuerst).',
    [
      'Pflanzliches Plankton (Algen)',
      'Wasserflöhe',
      'Rotauge (Friedfisch)',
      'Hecht (Raubfisch)',
    ],
    'Jedes Glied wird vom nächsten gefressen. Am Anfang stehen Algen, am Ende der Raubfisch.',
    'Algen nutzen Licht und stellen Nährstoffe her. Wasserflöhe fressen sie, Friedfische fressen Wasserflöhe und Raubfische fressen Friedfische.',
  ),
  fl.mc(
    'friedfisch-nahrung',
    'Wovon ernähren sich viele Friedfische?',
    'Von Pflanzenteilen, Plankton und Bodentieren',
    [
      'Ausschließlich von anderen Fischen',
      'Nur von Insekten außerhalb des Wassers',
      'Nur von toten Tieren im Wasser',
    ],
    'Friedfische sind keine reinen Pflanzenfresser. Sie fressen auch kleine Tiere am Boden oder im freien Wasser.',
    'Das Maul und die Zähne der Friedfische sind für diese Nahrung gebaut. Sie haben keine spitzen Fangzähne wie die Raubfische.',
  ),
  fl.classify(
    'seezonen',
    'Welche Zone eines Sees passt? Ordne die Beschreibungen zu.',
    ['Uferzone', 'Freiwasser', 'Bodenzone'],
    [
      ['Schilf und Wasserpflanzen, Laichplatz für Hechte', 0],
      ['Planktonwolken, Schwarmfische ziehen umher', 1],
      ['Muscheln und Würmer im Schlamm', 2],
    ],
    'Ein See besteht aus Zonen mit unterschiedlichen Lebensbedingungen. Jede Zone hat ihre typischen Tiere.',
    'In der Uferzone wachsen Pflanzen, die Schutz und Laichplätze bieten. Am Grund leben Tiere, die Reste verwerten.',
  ),
  fl.match(
    'gewaesser-fisch',
    'Welcher Fisch passt zu welchem Gewässer? Ein Tier passt zu keinem Gewässer.',
    ['Forellenbach', 'Karpfenteich', 'Meer', 'Fluss-Unterlauf'],
    ['Bachforelle', 'Karpfen', 'Hering', 'Brasse'],
    'Alpensalamander',
    'Jedes Gewässer hat typische Fischarten. Der Alpensalamander ist ein Lurch und kein Fisch.',
    'Temperatur, Strömung und Sauerstoff entscheiden, welche Fische in einem Gewässer leben. Daher sind Arten nicht beliebig austauschbar.',
  ),
  fl.multi(
    'raubfisch-anpassung',
    'Welche Merkmale passen zu einem Raubfisch wie dem Hecht?',
    ['Schlanker, sehr schneller Körper', 'Spitze Zähne im Maul zum Packen'],
    ['Flache Mahlzähne für Pflanzenkost', 'Ein nach unten gerichtetes Maul'],
    'Ein Raubfisch muss Beute rasch fangen und festhalten können. Mahlzähne und Saugmaul passen zu Friedfischen.',
    'Der Hecht hat Zähne auf Gaumen und Kiefern. Mit einem kurzen Spurt packt er Beute aus dem Hinterhalt.',
  ),
)

// ═══ LB2 · Fische – Fortpflanzung und Schutz ═════════════════════════════════

const fs_ = bank('fischschutz', 'Wikipedia: Fischereiökologie', 'https://de.wikipedia.org/wiki/Fische')

const FISCHE_SCHUTZ = gen(
  fs_.sort(
    'entwicklung-forelle',
    'Ordne die Entwicklung einer Forelle (frühester Abschnitt zuerst).',
    [
      'Eier im Kiesbett des Baches',
      'Larve mit Dottersack',
      'Jungfisch frisst selbstständig',
      'Erwachsene, geschlechtsreife Forelle',
    ],
    'Aus den Eiern schlüpfen Larven, die zunächst vom Dottersack leben. Danach fressen sie selbst und wachsen zum geschlechtsreifen Fisch heran.',
    'Fische entwickeln sich über mehrere Abschnitte. Die Larven tragen zunächst einen Dottersack als Vorrat.',
  ),
  fs_.match(
    'fortpflanzung-begriffe',
    'Ordne die Begriffe zur Fortpflanzung der Fische zu. Eine Erklärung passt zu keinem Begriff.',
    ['Rogen', 'Milch', 'Laichen', 'Befruchtung'],
    [
      'Reife Eier im Körper des Weibchens',
      'Samenflüssigkeit des Männchens',
      'Eier ins Wasser abgeben',
      'Eizelle und Spermium verschmelzen',
    ],
    'Aufnahme von Sauerstoff über Kiemen',
    'Weibchen bilden Rogen, Männchen Milch. Beim Laichen werden beide ins Wasser abgegeben, dort findet die Befruchtung statt.',
    'Bei den meisten Fischen läuft die Fortpflanzung im Wasser ab. Rogner und Milchner geben Eizellen und Spermien zeitgleich ins Wasser ab.',
  ),
  fs_.cause(
    'eingriffe',
    'Was bewirken menschliche Eingriffe? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Ein Wehr blockiert den Fluss ohne Fischtreppe', 'Wanderfische erreichen ihre Laichplätze nicht'],
      ['Zu viel Dünger gelangt ins Gewässer', 'Algen vermehren sich stark, später fehlt Sauerstoff'],
      ['Ein Bach wird begradigt und mit Beton ausgekleidet', 'Fische finden keine Laichplätze mehr'],
    ],
    ['Der Fischbestand steigt zwangsläufig'],
    'Eingriffe in Gewässer verändern den Lebensraum der Fische. Viele Arten brauchen Wanderwege, saubere Luft im Wasser und Kiesbetten zum Laichen.',
    'Wenn Algen absterben, verbrauchen Bakterien beim Abbau Sauerstoff. Fische ersticken dann in solchen Gewässern.',
  ),
  fs_.classify(
    'hilft-schadet',
    'Hilft das den Fischen oder schadet es ihnen? Ordne zu.',
    ['Hilft den Fischen', 'Schadet den Fischen'],
    [
      ['Eine Fischtreppe am Wehr bauen', 0],
      ['Ungeklärtes Abwasser einleiten', 1],
      ['Schilf am Ufer erhalten', 0],
      ['Den Bestand dauerhaft überfischen', 1],
    ],
    'Fischtreppen und Uferpflanzen sichern Wege und Verstecke. Abwasser und Überfischung gefährden die Bestände.',
    'Fischschutz heißt, Lebensraum und Bestand zu erhalten. Dazu gehören saubere Gewässer, Wanderwege und eine maßvolle Nutzung.',
  ),
  fs_.mc(
    'fischtreppe',
    'Wozu dient eine Fischtreppe?',
    'Wandernde Fische überwinden damit Wehre und Stufen',
    [
      'Sie lockt Fische zum Angeln an die Ufer',
      'Sie reinigt das Wasser von Abwässern',
      'Sie belüftet das Gewässer mit Sauerstoff',
    ],
    'Eine Fischtreppe besteht aus Becken, die wie Stufen hintereinander liegen. Fische springen oder schwimmen von Stufe zu Stufe.',
    'Ohne Fischtreppe wären Wanderfische wie der Lachs von ihren Laichplätzen abgeschnitten. Dadurch würde die Art schwinden.',
  ),
  fs_.curve(
    'sauerstoff-temperatur',
    'Sauerstoff löst sich in kaltem Wasser besser als in warmem. Deshalb bekommen Fische an heißen Sommertagen Probleme.',
    {
      question:
        'Der Sauerstoffgehalt im Wasser hängt von der Temperatur ab. Bei 0 °C sind etwa 14 mg Sauerstoff je Liter gelöst, bei 30 °C etwa 7 mg. Zeichne den Verlauf des Sauerstoffgehalts bei steigender Temperatur.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Wassertemperatur in °C' },
      yAxis: { min: 0, max: 16, step: 2, label: 'Sauerstoff in mg je Liter' },
      sample: cdSamplesFromFunction((t) => 14 - (7 * t) / 30, 0, 30, 31),
      features: [
        { type: 'startsAt', y: 14, tol: 3 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 30, minChange: 3 },
        { type: 'endsAt', y: 7, tol: 3 },
      ],
      solution: 'Eine fallende Kurve von etwa 14 auf etwa 7 mg je Liter.',
      explanation: 'Je wärmer das Wasser wird, desto weniger Sauerstoff kann gelöst bleiben. Fische erleben im Sommer deshalb Sauerstoffmangel.',
    },
  ),
  fs_.multi(
    'massnahmen',
    'Welche Maßnahmen schützen Fischbestände?',
    ['Schonzeiten während der Laichzeit', 'Vorgeschriebene Mindestmaße für gefangene Fische', 'Kläranlagen für Abwasser'],
    ['Fremde Fischarten ohne Prüfung aussetzen', 'Ufer vollständig betonieren'],
    'Schonzeiten, Mindestmaße und saubere Gewässer helfen den Beständen. Fremdarten und Betonufer schaden den heimischen Fischen.',
    'Mit Schonzeiten sichert man, dass Fische ungestört laichen können. Mindestmaße sorgen dafür, dass junge Fische noch zur Fortpflanzung kommen.',
  ),
  fs_.cloze(
    'laich-luecke',
    'Ergänze den Fachbegriff.',
    'Die ins Wasser abgegebenen Eier der Fische nennt man zusammen ___.',
    [['Laich']],
    'Der Laich wird von Weibchen abgelegt und von den Männchen befruchtet.',
    'Je nach Art kleben die Eier an Pflanzen, liegen im Kies oder treiben im Wasser. Sie sind ohne feste Schale und sehr empfindlich.',
  ),
  fs_.mc(
    'schonzeit',
    'Warum gibt es für viele Fischarten eine Schonzeit?',
    'Die Fische sollen zur Laichzeit ungestört bleiben',
    [
      'Weil Fische im Winter nicht gut schmecken',
      'Weil Angler dann nicht genug Köder haben',
      'Weil das Wasser dann zu kalt zum Angeln ist',
    ],
    'In der Laichzeit sind die Fische besonders empfindlich. Wer sie dann fängt, schwächt den Nachwuchs der Art.',
    'Schonzeiten schützen die Fortpflanzung. Sie sind in Fischereiordnungen vorgeschrieben und gelten je nach Art zu unterschiedlichen Zeiten.',
  ),
  fs_.classify(
    'rogner-milchner',
    'Rogner oder Milchner? Ordne die Aussagen dem Geschlecht zu.',
    ['Weibchen (Rogner)', 'Männchen (Milchner)'],
    [
      ['Bildet Rogen mit Eizellen', 0],
      ['Bildet Milch mit Samenzellen', 1],
      ['Legt die Eier ab', 0],
      ['Gibt Samenflüssigkeit über den Laich ab', 1],
    ],
    'Rogner sind Weibchen und bilden Eizellen, Milchner sind Männchen und bilden Samenzellen. Beide laichen zur gleichen Zeit.',
    'Rogen und Milch werden bei der Laichzeit abgegeben. Die Befruchtung findet im Wasser statt.',
  ),
  fs_.cause(
    'stichling',
    'Wie sorgt das Stichlingsmännchen für seine Brut? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Das Männchen baut ein Nest aus Pflanzenteilen', 'Die Eier liegen geschützt'],
      ['Das Männchen fächelt Wasser an die Eier', 'Die Eier erhalten Sauerstoff'],
      ['Das Männchen vertreibt Eindringlinge', 'Die Brut ist vor Feinden sicher'],
    ],
    ['Die Jungen trinken Milch'],
    'Beim Dreistachligen Stichling betreibt das Männchen Brutpflege. Nestbau, Fächeln und Verteidigung sichern das Überleben der Eier.',
    'Brutpflege erhöht die Überlebenschance der Nachkommen. Deshalb legen brutpflegende Arten oft weniger Eier.',
  ),
  fs_.match(
    'fortpflanzungsweise',
    'Wie pflanzen sich die Fische fort? Ordne zu. Eine Beschreibung passt zu keiner Art.',
    ['Stichling', 'Lachs', 'Bachforelle'],
    [
      'Das Männchen baut ein Nest und bewacht die Eier',
      'Wandert zum Laichen flussaufwärts',
      'Legt Eier in Gruben im kiesigen Bach',
    ],
    'Das Männchen trägt die Eier in einer Bruttasche',
    'Fische haben verschiedene Fortpflanzungsstrategien. Manche bewachen die Brut, andere wandern weite Strecken zum Laichplatz.',
    'Lachse leben im Meer und kehren zum Laichen in den Fluss zurück. Forellen graben mit dem Schwanz Gruben in den Kies.',
  ),
  fs_.sort(
    'lachs-lebenslauf',
    'Ordne den Lebenslauf eines Lachses (frühester Abschnitt zuerst).',
    [
      'Eier im Kiesbett eines Flusses',
      'Junglachse wandern flussabwärts ins Meer',
      'Die Lachse wachsen im Meer heran',
      'Erwachsene Lachse wandern flussaufwärts zum Laichen',
    ],
    'Der Lachs beginnt sein Leben im Fluss, wächst im Meer und kehrt zum Laichen in den Fluss zurück.',
    'Wanderfische wie der Lachs brauchen freie Wege zwischen Meer und Fluss. Wehre ohne Fischtreppe unterbrechen diesen Kreislauf.',
  ),
  fs_.text(
    'rechnen-ueberleben',
    'Ein Karpfenweibchen legt etwa 200 000 Eier. Von 1000 Eiern erreicht im Mittel nur 1 Fisch das Erwachsenenalter. Wie viele Fische werden aus diesen Eiern im Mittel erwachsen?',
    ['200'],
    '200 Fische',
    'Man teilt 200 000 durch 1000 und erhält 200 erwachsene Fische.',
    'Viele Eier und Larven werden von anderen Tieren gefressen oder sterben an Krankheiten. Deshalb legen Fische ohne Brutpflege sehr viele Eier.',
  ),
  fs_.mc(
    'viele-eier',
    'Warum legen Fische ohne Brutpflege sehr viele Eier?',
    'Viele Eier und Larven werden gefressen',
    [
      'Die Eier sind besonders groß und nährstoffreich',
      'Die Eltern pflegen den Nachwuchs lange',
      'Die Eier reifen im Körper der Mutter',
    ],
    'Ohne Schutz überleben nur wenige Nachkommen. Eine große Eizahl gleicht das aus.',
    'Fische mit Brutpflege legen weniger, dafür besser geschützte Eier. Die Strategien unterscheiden sich je nach Art und Lebensraum.',
  ),
)

// ═══ LB3 · Lurche – Überblick ════════════════════════════════════════════════

const lu = bank('lurch', 'Wikipedia: Lurche', 'https://de.wikipedia.org/wiki/Lurche')

const LURCHE_UEBERBLICK = gen(
  lu.classify(
    'frosch-schwanz',
    'Froschlurch oder Schwanzlurch? Ordne die heimischen Arten zu.',
    ['Froschlurch', 'Schwanzlurch'],
    [
      ['Grasfrosch', 0],
      ['Teichmolch', 1],
      ['Erdkröte', 0],
      ['Feuersalamander', 1],
    ],
    'Frösche und Kröten gehören zu den Froschlurchen und besitzen als erwachsene Tiere keinen Schwanz. Molche und Salamander behalten ihren Schwanz.',
    'Die Lurche werden in Froschlurche und Schwanzlurche gegliedert. Alle sind wechselwarm und haben eine nackte Haut.',
  ),
  lu.match(
    'merkmale-lurche',
    'Ordne die Lurchmerkmale zu. Ein Merkmal passt zu keinem Begriff.',
    ['Haut', 'Atmung', 'Körpertemperatur', 'Fortpflanzung'],
    [
      'Nackt, feucht und reich an Drüsen',
      'Über Lungen und Haut, bei Larven mit Kiemen',
      'Wechselwarm',
      'Laich ohne feste Schale im Wasser',
    ],
    'Trockene Hornschuppen am ganzen Körper',
    'Lurche haben eine feuchte, nackte Haut und legen schalenlosen Laich. Hornschuppen kennzeichnen dagegen Kriechtiere.',
    'Lurche sind die ersten Wirbeltiere, die zum Teil an Land leben. Mit Wasser bleiben sie aber über Haut und Fortpflanzung eng verbunden.',
  ),
  lu.mc(
    'amphibien-name',
    'Was bedeutet der Name Amphibien sinngemäß?',
    'Doppellebige: Tiere im Wasser und an Land',
    [
      'Tiere, die nur im Wasser leben',
      'Tiere mit einem festen Hornpanzer',
      'Tiere, die ausschließlich im Winter aktiv sind',
    ],
    'Der Name stammt aus dem Griechischen und verweist auf das Doppelleben. Die Larven leben im Wasser, die erwachsenen Tiere vorwiegend an Land.',
    'Viele Lurche wechseln im Lauf ihres Lebens vom Wasser an Land. Dazu verändert sich ihr Körper bei der Metamorphose.',
  ),
  lu.sort(
    'jahreslauf-grasfrosch',
    'Ordne den Jahreslauf eines Grasfroschs (Winterruhe zuerst).',
    [
      'Winterstarre in einem frostfreien Versteck',
      'Wanderung zum Laichgewässer im zeitigen Frühjahr',
      'Laichen im Teich',
      'Aufenthalt im feuchten Landlebensraum im Sommer',
    ],
    'Im Winter ruht der Frosch. Im Frühjahr geht es zum Laichgewässer, danach lebt er wieder an Land.',
    'Der Jahreslauf der Lurche ist eng an Temperatur und Feuchtigkeit gebunden. Im Frühjahr suchen sie ihre Laichgewässer auf.',
  ),
  lu.cause(
    'haut-folge',
    'Welche Folge hat welche Eigenschaft der Haut? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die Haut ist dünn und feucht', 'Sauerstoff kann durch die Haut ins Blut gelangen'],
      ['Die Haut trocknet in der Sonne aus', 'Der Gasaustausch bricht zusammen'],
      ['Es wird im Winter sehr kalt', 'Das Tier fällt in Winterstarre'],
    ],
    ['Die Haut bildet ein dichtes Fell'],
    'Lurche brauchen feuchte Haut für die Atmung. Als wechselwarme Tiere werden sie bei Kälte starr.',
    'Bei Kälte läuft der Stoffwechsel wechselwarmer Tiere sehr langsam ab. Sie überstehen den Winter in Winterstarre.',
  ),
  lu.multi(
    'welche-lurche',
    'Welche Tiere gehören zu den Lurchen?',
    ['Grasfrosch', 'Teichmolch', 'Feuersalamander'],
    ['Blindschleiche', 'Ringelnatter'],
    'Frösche, Molche und Salamander sind Lurche. Blindschleiche und Ringelnatter gehören zu den Kriechtieren.',
    'Auch ohne Beine kann ein Tier ein Kriechtier sein, zum Beispiel die Blindschleiche. Die Haut verrät die Gruppe: Lurche haben nackte, Kriechtiere schuppige Haut.',
  ),
  lu.cloze(
    'metamorphose-luecke',
    'Ergänze den Fachbegriff.',
    'Die Umwandlung der Kaulquappe zum Frosch nennt man ___.',
    [['Metamorphose']],
    'Bei der Metamorphose verändern sich Körperbau, Atmung und Ernährung grundlegend.',
    'Larven und erwachsene Tiere unterscheiden sich stark. Die Verwandlung erfolgt in mehreren Wochen.',
  ),
  lu.classify(
    'larve-erwachsen',
    'Kaulquappe oder erwachsener Frosch? Ordne die Merkmale zu.',
    ['Kaulquappe', 'Erwachsener Frosch'],
    [
      ['Atmet mit Kiemen', 0],
      ['Hat vier Beine und keinen Schwanz', 1],
      ['Schwimmt mit einem Ruderschwanz', 0],
      ['Atmet mit Lungen und Haut', 1],
    ],
    'Die Kaulquappe ist an das Wasser angepasst. Der erwachsene Frosch lebt überwiegend an Land.',
    'Der Körper der Kaulquappe passt zum Leben im Wasser. Erst durch die Metamorphose wird das Tier für das Landleben tauglich.',
  ),
  lu.mc(
    'feuchter-lebensraum',
    'Warum sind erwachsene Lurche an feuchte Lebensräume gebunden?',
    'Ihre dünne Haut würde sonst austrocknen',
    [
      'Ihre Eier haben harte Schalen, die Feuchtigkeit brauchen',
      'Sie atmen ausschließlich mit Kiemen',
      'Sie ernähren sich nur von Wasserpflanzen',
    ],
    'Die Haut der Lurche ist dünn und nicht gegen Wasserverlust geschützt. Sie muss feucht bleiben, damit der Gasaustausch klappt.',
    'Trockenes Wetter ist für Lurche gefährlich. Sie halten sich daher meist an feuchten Orten oder in Gewässernähe auf.',
  ),
  lu.match(
    'art-kennzeichen',
    'Welche heimische Art passt zu welchem Kennzeichen? Ein Kennzeichen passt zu keiner Art.',
    ['Feuersalamander', 'Erdkröte', 'Laubfrosch', 'Teichmolch'],
    [
      'Schwarz mit gelben Flecken, Warnfärbung',
      'Warzige Haut, läuft eher als dass sie springt',
      'Haftscheiben an den Fingern zum Klettern',
      'Schwanz mit Hautsaum, Männchen mit Rückenkamm zur Paarungszeit',
    ],
    'Gepanzerter Rücken mit Knochenplatten',
    'Die vier Arten sind typische heimische Lurche. Der Laubfrosch klettert dank Haftscheiben, der Feuersalamander warnt mit seiner Färbung.',
    'Viele Lurche besitzen auffällige Merkmale, an denen man sie erkennt. Die Färbung des Feuersalamanders warnt Feinde vor seinen Hautdrüsen.',
  ),
  lu.cloze(
    'hautatmung-luecke',
    'Ergänze das fehlende Wort.',
    'Erwachsene Lurche atmen mit Lungen und zusätzlich über die ___.',
    [['Haut']],
    'Die feuchte Haut der Lurche ist durchlässig für Gase.',
    'Ein Teil des Sauerstoffs gelangt direkt durch die Körperoberfläche ins Blut. Im Winter atmen manche Arten sogar nur so.',
  ),
  lu.multi(
    'alle-lurche',
    'Welche Aussagen gelten für alle Lurche?',
    ['Sie sind wechselwarm', 'Ihre Haut hat keine Schuppen und keine Federn', 'Sie entwickeln sich meist über eine Larve'],
    ['Ihre Eier haben meist eine feste Kalkschale', 'Sie haben eine konstante Körpertemperatur'],
    'Lurche sind wechselwarm, haben eine nackte Haut und legen schalenlosen Laich. Kalkschalen findet man bei Vogeleiern.',
    'Das Larvenstadium ist typisch für die meisten Lurche. Es ermöglicht die Entwicklung im Wasser.',
  ),
  lu.classify(
    'lebensraum-jahr',
    'Gewässer oder Land? Ordne die Lebensabschnitte eines Frosches zu.',
    ['Im Gewässer', 'An Land'],
    [
      ['Laichplatz im Frühjahr', 0],
      ['Winterquartier unter Laub', 1],
      ['Entwicklung der Kaulquappen', 0],
      ['Jagd auf Schnecken in der feuchten Wiese', 1],
    ],
    'Laich und Larven brauchen Wasser. Die erwachsenen Tiere verbringen den Sommer und Winter meist an Land.',
    'Laich und Larven brauchen Wasser, erwachsene Tiere leben meist an Land. Deshalb nutzen Lurche im Jahr mehrere Lebensräume.',
  ),
  lu.cause(
    'schutz-haut',
    'Wozu dienen die Hautdrüsen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Drüsen sondern Schleim ab', 'Die Haut bleibt feucht und geschmeidig'],
      ['Drüsen enthalten Giftstoffe', 'Fressfeinde meiden die Tiere'],
      ['Die gelb-schwarze Färbung des Feuersalamanders', 'Feinde werden gewarnt'],
    ],
    ['Die Haut bildet Hornschuppen'],
    'Hautdrüsen halten die Haut feucht oder schützen mit Gift. Warnfarben zeigen Fressfeinden: Hier ist ein giftiges Tier.',
    'Auffällige Farben und Hautgifte sind bei Lurchen ein wirksamer Schutz. Die Warnung nennt man Warnfärbung.',
  ),
)

// ═══ LB3 · Lurche – Merkmale und Haut ════════════════════════════════════════

const lh = bank('lurchhaut', 'Wikipedia: Amphibien', 'https://de.wikipedia.org/wiki/Amphibien')

const LURCHE_HAUT = gen(
  lh.cause(
    'haut-folgen',
    'Welche Wirkung hat jede Eigenschaft? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Die Haut ist dünn und feucht', 'Sauerstoff kann durch die Haut ins Blut'],
      ['Schleimdrüsen sondern ständig Schleim ab', 'Die Haut bleibt feucht'],
      ['Die Sonne scheint lange auf trockenen Boden', 'Das Tier verliert Wasser und trocknet aus'],
    ],
    ['Die Haut wird zu einem Panzer aus Hornplatten'],
    'Die Haut der Lurche ist Atemorgan und muss feucht sein. In der Sonne verliert sie rasch Wasser.',
    'Die Haut wird vom Schleim feucht gehalten. Austrocknen bedeutet für Lurche Atemnot.',
  ),
  lh.classify(
    'frosch-eidechse',
    'Lurch oder Kriechtier? Ordne die Merkmale der Haut zu.',
    ['Lurch (Frosch)', 'Kriechtier (Eidechse)'],
    [
      ['Feuchte, nackte Haut', 0],
      ['Trockene Hornschuppen', 1],
      ['Atmet auch durch die Haut', 0],
      ['Haut ist kaum durchlässig für Wasser und Gase', 1],
    ],
    'Die Haut eines Frosches ist feucht und durchlässig. Die Eidechse ist durch Hornschuppen vor Austrocknung geschützt.',
    'Der Besitz von Hornschuppen ist ein Anpassungsmerkmal an das Landleben. Lurche haben sie nicht und bleiben deshalb an Feuchtigkeit gebunden.',
  ),
  lh.mc(
    'nicht-anfassen',
    'Warum sollte man Lurche nur mit feuchten Händen oder gar nicht anfassen?',
    'Ihre empfindliche Haut trocknet aus und verletzt',
    [
      'Weil sie sonst ihre Kiemen am Körper verlieren',
      'Weil sie sonst für immer aufhören zu laichen',
      'Weil sie nur von Fischen berührt werden dürfen',
    ],
    'Die schleimige, dünne Haut ist wichtig für die Atmung. Schweiß und Handcremes können sie zusätzlich schädigen.',
    'Viele Lurche stehen unter Naturschutz. Wer sie berührt, sollte die Hände vorher anfeuchten.',
  ),
  lh.multi(
    'haut-aufgaben',
    'Welche Aufgaben erfüllt die Haut der Lurche?',
    ['Gasaustausch und Atmung', 'Aufnahme von Wasser', 'Schutz durch Hautdrüsen'],
    ['Wärmeschutz durch ein Fell', 'Befestigung von Federn'],
    'Lurche atmen und trinken teilweise über die Haut. Drüsen schützen vor Austrocknung und Feinden. Fell und Federn haben sie nicht.',
    'Viele Lurche trinken nicht mit dem Maul, sondern nehmen Wasser über die Haut auf. Deshalb müssen sie in feuchter Umgebung bleiben.',
  ),
  lh.sort(
    'hautatmung-weg',
    'Ordne den Weg des Sauerstoffs bei der Hautatmung (frühester Schritt zuerst).',
    [
      'Sauerstoff löst sich im Schleimfilm auf der Haut',
      'Er gelangt durch die dünne Haut',
      'Er tritt in Blutgefäße unter der Haut über',
      'Das Blut bringt ihn zu den Organen',
    ],
    'Der Sauerstoff löst sich zuerst im feuchten Film auf der Haut. Dann geht er durch die Haut ins Blut und weiter zu den Organen.',
    'Die Haut vieler Lurche ist stark durchblutet. Das erleichtert die Aufnahme des Sauerstoffs.',
  ),
  lh.match(
    'atemorgane',
    'Welches Atemorgan passt zu welchem Fall? Ein Fall passt zu keinem Atemorgan.',
    ['Kiemen', 'Lungen', 'Haut'],
    [
      'Atemorgan der jungen Kaulquappe',
      'Atemorgan des erwachsenen Frosches an Land',
      'Zusätzlicher Gasaustausch, auch bei der Winterruhe im Wasser',
    ],
    'Luftsäcke, die in die Knochen hineinreichen',
    'Lurche nutzen je nach Alter und Situation verschiedene Atemorgane. Luftsäcke sind für Vögel typisch.',
    'Kaulquappen atmen wie Fische mit Kiemen. Nach der Metamorphose übernehmen Lungen und Haut den Gasaustausch.',
  ),
  lh.cloze(
    'drueseh',
    'Ergänze das fehlende Wort.',
    'Die Haut der Lurche enthält viele ___, die Schleim oder Gift absondern.',
    [['Drüsen', 'Hautdrüsen']],
    'Hautdrüsen halten die Haut feucht und schützen vor Feinden. Manche Arten erzeugen kräftige Gifte.',
    'Die Giftstoffe der Haut schmecken schlecht oder wirken auf Fressfeinde reizend. Die Warnfärbung bestimmter Arten hängt damit zusammen.',
  ),
  lh.cause(
    'wetter-verhalten',
    'Wie verhalten sich Lurche bei verschiedenem Wetter? Ordne zu. Eine Reaktion bleibt übrig.',
    [
      ['Warmer, trockener Tag', 'Die Tiere ruhen in feuchten Verstecken'],
      ['Regennacht', 'Die Tiere gehen auf Nahrungssuche'],
      ['Frost im Winter', 'Die Tiere fallen in Winterstarre'],
    ],
    ['Die Tiere tanzen in der Sonne'],
    'Lurche sind bei feuchtem Wetter aktiv und verstecken sich bei Trockenheit. Im Winter ruhen sie, weil sie wechselwarm sind.',
    'Viele Lurche sind nachts oder bei Regen unterwegs. Dann ist die Gefahr des Austrocknens am geringsten.',
  ),
  lh.classify(
    'haut-risiko',
    'Vorteil oder Risiko? Ordne die Eigenschaften der Lurchhaut zu.',
    ['Vorteil', 'Risiko'],
    [
      ['Gasaustausch auch ohne Lunge', 0],
      ['Austrocknung in der Sonne', 1],
      ['Aufnahme von Wasser über die Haut', 0],
      ['Aufnahme von Schadstoffen aus dem Gewässer', 1],
    ],
    'Die durchlässige Haut ermöglicht Atmung und Wasseraufnahme. Sie lässt aber auch Schadstoffe leicht durch.',
    'Dieselbe Eigenschaft hat Vor- und Nachteile. Deshalb sind Lurche empfindlich gegen Verschmutzung.',
  ),
  lh.mc(
    'zeigertiere',
    'Warum gelten Lurche als Zeigertiere für die Umweltqualität?',
    'Ihre dünne Haut nimmt Schadstoffe leicht auf',
    [
      'Sie sind sehr groß und leicht zu zählen',
      'Sie brauchen für ihr Leben keine Luft zum Atmen',
      'Sie leben ausschließlich in Städten und Gärten',
    ],
    'Weil die Haut durchlässig ist, reagieren Lurche früh auf Gifte in Wasser und Boden. Ein Rückgang der Bestände kann auf Umweltbelastung hinweisen.',
    'Zeigertiere geben Hinweise auf den Zustand eines Lebensraums. Lurche sind wegen ihrer Haut besonders empfindlich.',
  ),
  lh.match(
    'froschkoerper',
    'Welcher Körperteil des Frosches hat welche Aufgabe? Eine Aufgabe passt zu keinem Körperteil.',
    ['Trommelfell', 'Hinterbeine mit Schwimmhäuten', 'Klebzunge'],
    [
      'Nimmt Schall auf, sichtbar hinter dem Auge',
      'Kräftige Sprünge und Schwimmen',
      'Wird blitzschnell nach Beute geschleudert',
    ],
    'Flügel zum Gleiten',
    'Frösche haben Trommelfelle an der Kopfseite, kräftige Sprungbeine und eine Klebzunge. Flügel besitzen sie nicht.',
    'Der Körperbau eines Frosches passt zu Sprung, Schwimmen und Beutefang. Die Schwimmhäute vergrößern die Fläche beim Schwimmen.',
  ),
  lh.cloze(
    'hautatmung-begriff',
    'Ergänze den Fachbegriff.',
    'Den Gasaustausch durch die Haut nennt man ___.',
    [['Hautatmung']],
    'Bei der Hautatmung geht Sauerstoff durch die feuchte Haut ins Blut.',
    'Voraussetzung ist eine dünne, feuchte und gut durchblutete Haut. Bei Lurchen ist das so, bei Kriechtieren nicht.',
  ),
  lh.multi(
    'haut-aussagen',
    'Welche Aussagen zur Haut der Lurche stimmen?',
    ['Sie ist nackt und trägt keine Schuppen', 'Sie ist von einem Schleimfilm überzogen'],
    ['Sie ist durch Hornplatten gepanzert', 'Sie ist völlig undurchlässig für Gase'],
    'Die Lurchhaut ist nackt, schleimig und durchlässig. Hornplatten und Undurchlässigkeit gehören zu anderen Tiergruppen.',
    'Die Haut der Lurche erfüllt gleich mehrere Aufgaben. Die Atmung ist eine davon.',
  ),
  lh.curve(
    'austrocknung',
    'Die Haut eines Frosches gibt in trockener Luft Wasser ab. Das Körpergewicht sinkt dadurch.',
    {
      question:
        'Ein Frosch mit 30 g Körpermasse sitzt in trockener Luft auf einem warmen Stein. Nach 60 Minuten hat er etwa 22 g. Zeichne den Verlauf der Körpermasse.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Zeit t in min' },
      yAxis: { min: 18, max: 32, step: 2, label: 'Körpermasse in g' },
      sample: cdSamplesFromFunction((t) => 30 - (8 * t) / 60, 0, 60, 31),
      features: [
        { type: 'startsAt', y: 30, tol: 2 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 60, minChange: 4 },
        { type: 'endsAt', y: 22, tol: 3 },
      ],
      solution: 'Eine fallende Kurve von 30 g auf etwa 22 g.',
      explanation: 'Die durchlässige Haut verliert in trockener Luft ständig Wasser. Die Masse des Frosches nimmt deshalb ab.',
    },
  ),
)

// ═══ LB3 · Lurche – Metamorphose ═════════════════════════════════════════════

const lm = bank('lurchmeta', 'Wikipedia: Metamorphose (Zoologie)', 'https://de.wikipedia.org/wiki/Metamorphose_(Zoologie)')

const LURCHE_META = gen(
  lm.sort(
    'entwicklung-frosch',
    'Ordne die Entwicklung eines Grasfroschs (frühester Abschnitt zuerst).',
    [
      'Laichballen im Teich',
      'Schlüpfende Larve mit Kiemen und Ruderschwanz',
      'Kaulquappe mit Hinterbeinen',
      'Kaulquappe mit vier Beinen und Schwanzrest',
      'Junger Frosch geht an Land',
    ],
    'Aus dem Laich schlüpfen Larven. Zuerst wachsen die Hinterbeine, dann die Vorderbeine, zuletzt wird der Schwanz abgebaut.',
    'Die Metamorphose der Froschlurche dauert je nach Art und Wassertemperatur einige Wochen bis Monate. Am Ende steht ein landtaugliches Tier.',
  ),
  lm.match(
    'stadien',
    'Ordne jedem Stadium sein Kennzeichen zu. Ein Kennzeichen passt zu keinem Stadium.',
    ['Laich', 'Junge Kaulquappe', 'Ältere Kaulquappe', 'Jungfrosch'],
    [
      'Gallertkugeln mit dunklem Keim',
      'Ruderschwanz und Kiemen, noch keine Beine',
      'Hinterbeine wachsen, Lungen entstehen',
      'Schwanz wird abgebaut, Landgang',
    ],
    'Fester Hornpanzer',
    'Jedes Stadium hat eigene Merkmale. Der Landgang beendet die Metamorphose.',
    'Die Kaulquappe lebt zuerst von ihrem Dottervorrat, später frisst sie selbst. Die Beine wachsen nacheinander.',
  ),
  lm.cause(
    'umbau',
    'Wozu führt jede Veränderung? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Die Kiemen werden zurückgebildet', 'Der Frosch atmet Luft mit Lungen und Haut'],
      ['Die Beine wachsen', 'Der Frosch kann an Land springen'],
      ['Der Darm wird kürzer', 'Aus Pflanzenkost wird Fleischkost'],
    ],
    ['Das Tier bekommt Schuppen'],
    'Mit der Metamorphose ändern sich Atmung, Fortbewegung und Ernährung. Der Körper wird vom Wasserleben auf das Landleben umgebaut.',
    'Kaulquappen fressen vor allem Algen, erwachsene Frösche jagen Insekten und Schnecken. Dazu ändert sich der Bau von Mund und Darm.',
  ),
  lm.classify(
    'kaulquappe-frosch',
    'Kaulquappe oder Frosch? Ordne die Eigenschaften zu.',
    ['Kaulquappe', 'Frosch'],
    [
      ['Frisst Algen und Pflanzenreste', 0],
      ['Fängt Insekten mit der Klebzunge', 1],
      ['Hat einen Ruderschwanz', 0],
      ['Atmet mit Lungen', 1],
    ],
    'Kaulquappen leben im Wasser und ernähren sich pflanzlich. Frösche jagen Tiere und atmen Luft.',
    'Mit der Entwicklung ändert sich auch die Ernährung. Aus Pflanzenfressern werden Fleischfresser.',
  ),
  lm.mc(
    'meta-bedeutung',
    'Was kennzeichnet eine Metamorphose?',
    'Larve und erwachsenes Tier sehen völlig verschieden aus',
    [
      'Das Tier wächst nur und behält seine Körpergestalt',
      'Das Tier wird innerhalb eines Tages erwachsen',
      'Das Tier wechselt nur seine Haut und bleibt gleich',
    ],
    'Bei der Metamorphose ändert sich nicht nur die Größe. Der Körperbau, die Atmung und oft auch die Lebensweise ändern sich.',
    'Das Wort Metamorphose bedeutet Verwandlung. Es kommt zum Beispiel bei Amphibien und vielen Insekten vor.',
  ),
  lm.multi(
    'was-aendert-sich',
    'Was verändert sich bei der Metamorphose des Frosches?',
    ['Kiemen werden durch Lungen ersetzt', 'Die Beine bilden sich', 'Der Ruderschwanz wird abgebaut'],
    ['Die Körpertemperatur wird konstant', 'Der Körper bekommt Schuppen'],
    'Atmung, Fortbewegung und Körperform ändern sich. Die Körpertemperatur bleibt aber wechselwarm, und Schuppen bekommt der Frosch nicht.',
    'Die Beine ersetzen den Ruderschwanz als Antrieb. Der Schwanz wird zurückgebildet und liefert dabei Baustoffe.',
  ),
  lm.cloze(
    'kaulquappe-luecke',
    'Ergänze den Fachbegriff.',
    'Die Larve eines Frosches heißt ___.',
    [['Kaulquappe']],
    'Kaulquappen leben im Wasser und atmen mit Kiemen.',
    'Sie schlüpfen aus dem Laich. Zuerst haben sie nur einen Schwanz, später wachsen Beine.',
  ),
  lm.text(
    'rechnen-jungfroesche',
    'In einem Laichballen liegen 2000 Eier. Nur 5 von 100 Larven werden zum Jungfrosch. Wie viele Jungfrösche entstehen?',
    ['100'],
    '100 Jungfrösche',
    'Man berechnet 5 von 100 aus 2000: 2000 : 100 = 20, mal 5 ergibt 100.',
    'Viele Larven fallen Fischen, Libellenlarven oder Vögeln zum Opfer. Von sehr vielen Eiern erreichen nur wenige das Erwachsenenalter.',
  ),
  lm.curve(
    'schwanzlaenge',
    'Beim Frosch wächst der Ruderschwanz der Kaulquappe zuerst und wird zum Ende der Metamorphose zurückgebildet. Die Baustoffe des Schwanzes nutzt der Körper für andere Teile.',
    {
      question:
        'Bei einer Kaulquappe wird die Schwanzlänge über 12 Wochen gemessen. Nach 2 Wochen sind es etwa 10 mm, nach 8 Wochen etwa 35 mm und nach 12 Wochen ist der Schwanz zurückgebildet. Zeichne den Verlauf der Schwanzlänge.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit t in Wochen' },
      yAxis: { min: 0, max: 40, step: 10, label: 'Schwanzlänge in mm' },
      sample: cdSamplesFromFunction((t) => (t <= 8 ? 5 + (30 * t) / 8 : 35 - (35 * (t - 8)) / 4), 0, 12, 25),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 8, tol: 2 },
        { type: 'endsAt', y: 0, tol: 8 },
      ],
      solution: 'Die Kurve steigt bis zur Woche 8 auf etwa 35 mm und fällt dann auf etwa 0 mm.',
      explanation: 'Der Schwanz dient zunächst als Antrieb im Wasser. Am Ende der Metamorphose wird er abgebaut, weil der Frosch Beine hat.',
    },
  ),
  lm.sort(
    'entwicklung-molch',
    'Ordne die Entwicklung eines Teichmolchs (frühester Abschnitt zuerst).',
    [
      'Ei an einem Wasserpflanzenblatt',
      'Larve mit Außenkiemen',
      'Larve mit Vorderbeinen, später Hinterbeinen',
      'Jungmolch geht an Land',
    ],
    'Molchlarven haben von Beginn an Außenkiemen. Bei ihnen wachsen zuerst die Vorderbeine, später die Hinterbeine.',
    'Auch Molche durchlaufen eine Metamorphose. Anders als Froschlarven behalten sie von Anfang an einen langen Körper mit Schwanz.',
  ),
  lm.mc(
    'wasser-noetig',
    'Warum entwickeln sich Kaulquappen nur im Wasser?',
    'Sie atmen mit Kiemen und brauchen Wasser',
    [
      'Sie haben schon Lungen, aber noch keine Augen',
      'Sie haben eine Hornschuppenhaut',
      'Sie fressen ausschließlich Fische',
    ],
    'Kiemen können nur Sauerstoff aus dem Wasser aufnehmen. Ohne Wasser würden die Larven ersticken.',
    'Die Atemorgane der Kaulquappe sind zuerst außen sichtbar und werden später von einer Hautfalte überdeckt. Erst nach der Metamorphose atmet das Tier Luft.',
  ),
  lm.cause(
    'temperatur-entwicklung',
    'Wie wirken Umweltbedingungen auf die Entwicklung? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Das Frühjahr ist kühl', 'Die Entwicklung dauert länger'],
      ['Das Wasser ist warm und sonnig', 'Die Larven entwickeln sich schneller'],
      ['Der Tümpel trocknet vorzeitig aus', 'Die Larven sterben'],
    ],
    ['Die Larven werden sofort zu Fröschen'],
    'Die Entwicklung wechselwarmer Tiere hängt von der Wassertemperatur ab. Trocknet das Gewässer aus, haben die Larven keinen Lebensraum mehr.',
    'In warmem Wasser läuft der Stoffwechsel der Larven schneller ab. Kleine Gewässer sind jedoch besonders gefährdet auszutrocknen.',
  ),
  lm.multi(
    'kaulquappen-merkmale',
    'Welche Merkmale passen zu Kaulquappen?',
    ['Sie haben einen Ruderschwanz', 'Sie atmen mit Kiemen', 'Sie fressen Algen und Pflanzenreste'],
    ['Sie haben von Anfang an vier Beine', 'Sie atmen von Beginn an mit Lungen'],
    'Kaulquappen sind Wasserlarven mit Kiemen und Schwanz. Beine und Lungen entstehen erst im Lauf der Metamorphose.',
    'Der Bau der Larve erinnert an Fische. Erst später wird der Körper dem eines landlebenden Tieres ähnlicher.',
  ),
  lm.classify(
    'frosch-molch-larve',
    'Froschlarve oder Molchlarve? Ordne die Merkmale zu.',
    ['Froschlarve', 'Molchlarve'],
    [
      ['Rundlicher Körper, Hinterbeine wachsen zuerst', 0],
      ['Gestreckter Körper, Vorderbeine wachsen zuerst', 1],
      ['Kleiner, rundlicher Kopf-Rumpf-Teil mit Ruderschwanz', 0],
      ['Büschelförmige Außenkiemen am Kopf, schon früh sichtbar', 1],
    ],
    'Froschlarven sind rundlich und bekommen zuerst Hinterbeine. Molchlarven sind gestreckt und bekommen zuerst Vorderbeine.',
    'Larven von Froschlurchen und Schwanzlurchen lassen sich an Körperform und Beinreihenfolge unterscheiden. Beide durchlaufen eine Metamorphose.',
  ),
  lm.cloze(
    'kiemen-larve',
    'Ergänze das fehlende Wort.',
    'Amphibienlarven atmen im Wasser mit ___.',
    [['Kiemen']],
    'Kiemen nehmen den im Wasser gelösten Sauerstoff auf.',
    'Erst nach der Metamorphose übernehmen Lungen und Haut die Atmung. Dann kann das Tier an Land leben.',
  ),
)

// ═══ LB3 · Lurche – Fortpflanzung ════════════════════════════════════════════

const lf = bank('lurchfort', 'Wikipedia: Grasfrosch', 'https://de.wikipedia.org/wiki/Grasfrosch')

const LURCHE_FORT = gen(
  lf.sort(
    'ablauf-fortpflanzung',
    'Ordne den Ablauf der Fortpflanzung beim Grasfrosch (frühester Schritt zuerst).',
    [
      'Die Frösche wandern im Frühjahr zum Teich',
      'Das Männchen klammert sich am Weibchen fest',
      'Das Weibchen legt Laich, das Männchen gibt Samenzellen darüber ab',
      'Aus dem Laich schlüpfen Kaulquappen',
    ],
    'Erst treffen sich die Tiere am Teich. Dann findet die Paarung statt und die Larven schlüpfen später aus dem Laich.',
    'Die Fortpflanzung der Frösche ist an das Frühjahr und ein Gewässer gebunden. Die Rufe der Männchen locken die Weibchen an.',
  ),
  lf.match(
    'begriffe-fortpflanzung',
    'Ordne die Begriffe zu. Eine Erklärung passt zu keinem Begriff.',
    ['Laichgewässer', 'Umklammerung', 'Äußere Befruchtung', 'Laichballen'],
    [
      'Teich oder Tümpel, in dem abgelaicht wird',
      'Das Männchen hält das Weibchen beim Ablegen der Eier fest',
      'Eizellen und Samenzellen treffen sich im Wasser',
      'Ansammlung von Eiern in einer Gallerthülle',
    ],
    'Die Eier werden im Körper des Weibchens befruchtet',
    'Bei Fröschen findet die Befruchtung außerhalb des Körpers statt. Der Laich besteht aus vielen Eiern in einer Gallerthülle.',
    'Die Gallerte quillt im Wasser auf und schützt die Eier. Sie dient auch als Haftmasse an Pflanzen.',
  ),
  lf.classify(
    'befruchtungsart',
    'Äußere oder innere Befruchtung? Ordne die Tiere zu.',
    ['Äußere Befruchtung', 'Innere Befruchtung'],
    [
      ['Grasfrosch', 0],
      ['Zauneidechse', 1],
      ['Karpfen', 0],
      ['Feuersalamander', 1],
    ],
    'Frosch und Karpfen laichen im Wasser, die Befruchtung geschieht außerhalb des Körpers. Bei Eidechse und Feuersalamander verschmelzen die Zellen im Körper des Weibchens.',
    'Die Befruchtungsart hängt mit dem Lebensraum zusammen. An Land schützt die innere Befruchtung die Zellen vor Austrocknung.',
  ),
  lf.cause(
    'laichgewaesser-risiko',
    'Welche Folgen hat die Lage des Laichgewässers? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Der Teich trocknet im Frühjahr aus', 'Der Laich vertrocknet'],
      ['Im Teich leben viele Fische', 'Laich und Kaulquappen werden gefressen'],
      ['Der Teich ist flach und sonnig', 'Das Wasser erwärmt sich, die Larven entwickeln sich schneller'],
    ],
    ['Die Eier bekommen eine feste Kalkschale'],
    'Ein gutes Laichgewässer ist flach, sonnig und fischfrei. So sinkt die Gefahr durch Austrocknung und Fressfeinde.',
    'Kleine Tümpel erwärmen sich schnell und sind wichtig für Amphibien. Weil sie leicht austrocknen, ist die Entwicklung dort aber riskant.',
  ),
  lf.mc(
    'laich-vs-huehnerei',
    'Wodurch unterscheidet sich Froschlaich von einem Hühnerei?',
    'Er hat eine weiche Gallerthülle',
    [
      'Er wird im Körper des Weibchens ausgebrütet',
      'Er hat eine harte Schale aus Kalk',
      'Er wird immer an Land abgelegt',
    ],
    'Die Gallerte schützt das Ei im Wasser und quillt dort auf. Eine harte Schale würde den Gasaustausch behindern.',
    'Eier ohne harte Hülle trocknen an Land schnell aus. Deshalb müssen Lurche ihren Laich ins Wasser legen.',
  ),
  lf.multi(
    'laich-aussagen',
    'Welche Aussagen zum Froschlaich stimmen?',
    ['Er wird im Wasser abgelegt', 'Er ist von Gallerte umgeben', 'Er hat keine Kalkschale'],
    ['Er wird im Körper des Weibchens ausgebrütet', 'Er trocknet an Land nie aus'],
    'Der Laich der Lurche liegt im Wasser, hat eine Gallerthülle und trocknet an Land aus. Ausbrüten im Körper gibt es bei Frosch und Kröte nicht.',
    'Die Eier der Lurche sind im Vergleich zu Vogeleiern klein und weich. Sie müssen im Wasser liegen.',
  ),
  lf.cloze(
    'aussere-bef',
    'Ergänze das fehlende Wort.',
    'Beim Grasfrosch treffen Eizellen und Samenzellen im Wasser zusammen. Man nennt das ___ Befruchtung.',
    [['äußere', 'Äußere', 'aeussere']],
    'Bei der äußeren Befruchtung verschmelzen die Zellen außerhalb des Körpers.',
    'Das Männchen gibt seine Samenzellen direkt über den Laich ab. Das geschieht im Wasser kurz nach dem Ablegen.',
  ),
  lf.classify(
    'laichform~klass',
    'Laichballen oder Laichschnüre? Ordne die Arten zu.',
    ['Laichballen', 'Laichschnüre'],
    [
      ['Grasfrosch', 0],
      ['Erdkröte', 1],
      ['Wasserfrosch', 0],
      ['Wechselkröte', 1],
    ],
    'Frösche legen ihren Laich meist in Klumpen oder Ballen ab, Kröten in langen Schnüren. Daran kann man die Arten im Teich erkennen.',
    'Die Form des Laichs ist artspezifisch. Wer im Frühjahr einen Teich besucht, kann daran Arten unterscheiden.',
  ),
  lf.text(
    'rechnen-schluepfen',
    'In einem Laichballen liegen 1500 Eier. Von je 5 Eiern entwickeln sich 3 zu Kaulquappen. Wie viele Kaulquappen schlüpfen?',
    ['900'],
    '900 Kaulquappen',
    'Man teilt 1500 durch 5 und erhält 300. Das mal 3 ergibt 900.',
    'Nicht jedes Ei wird befruchtet oder entwickelt sich weiter. Viele Eier werden außerdem gefressen oder gehen zugrunde.',
  ),
  lf.curve(
    'ruf-jahr',
    'Männliche Frösche rufen am Teich, um Weibchen anzulocken. Die Zahl der rufenden Männchen hängt von der Jahreszeit ab.',
    {
      question:
        'An einem Teich zählt man über das Jahr die rufenden Grasfrosch-Männchen. Im April sind es etwa 40, im Hochsommer und im Winter fast keine. Zeichne den Verlauf der Anzahl über die Monate.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Monat (1 = Januar)' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Rufende Männchen' },
      sample: cdSamplesFromFunction((t) => 40 * Math.exp(-((t - 4) ** 2) / 2), 0, 12, 25),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 4, tol: 1.5 },
        { type: 'endsAt', y: 0, tol: 8 },
      ],
      solution: 'Eine Kurve mit einem einzigen Höhepunkt im April bei etwa 40 Tieren.',
      explanation: 'Grasfrösche laichen im zeitigen Frühjahr. Außerhalb der Laichzeit rufen die Männchen kaum.',
    },
  ),
  lf.mc(
    'wanderzeit',
    'Wann wandern Grasfrösche zum Laichgewässer?',
    'Im zeitigen Frühjahr in milden Nächten',
    [
      'Im Hochsommer bei sehr großer Hitze',
      'Im späten Herbst vor dem ersten Frost',
      'Mitten im Winter bei Frost und Eis',
    ],
    'Die Tiere erwachen aus der Winterstarre, sobald es milder wird. Bei Regen und feuchtem Wetter trocknet die Haut nicht aus.',
    'Der Zeitpunkt der Wanderung hängt von der Temperatur ab. Das kann je nach Region schon im Februar oder erst im März beginnen.',
  ),
  lf.cause(
    'paarung-ablauf',
    'Wozu dienen diese Verhaltensweisen? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Männchen rufen am Teich', 'Weibchen finden die Männchen'],
      ['Das Männchen klammert sich fest', 'Eier und Samenzellen werden gleichzeitig abgegeben'],
      ['Viele Tiere laichen in großer Zahl', 'Trotz Verlusten überleben einige Nachkommen'],
    ],
    ['Die Jungen werden mit Milch ernährt'],
    'Die Rufe locken Weibchen an, die Umklammerung sichert die Befruchtung. Eine große Eizahl gleicht Verluste aus.',
    'Frösche betreiben keine Brutpflege. Die Larven müssen von Beginn an allein überleben.',
  ),
  lf.multi(
    'viele-eier-gruende',
    'Welche Gründe erklären die große Eizahl bei Fröschen?',
    ['Viele Eier und Larven werden gefressen', 'Die Eltern betreiben keine Brutpflege'],
    ['Jede Kaulquappe überlebt bis zum Frosch', 'Die Eier sind durch eine harte Schale geschützt'],
    'Ohne Schutz und Pflege gehen viele Eier und Larven zugrunde. Eine hohe Zahl gleicht die Verluste aus.',
    'Tiere mit Brutpflege legen weniger Eier. Lurche setzen dagegen auf viele Nachkommen und geringe Überlebenschancen.',
  ),
  lf.match(
    'laichform~match',
    'Wie sieht der Laich aus? Ordne jeder Art ihre Laichform zu. Eine Beschreibung passt zu keiner Art.',
    ['Grasfrosch', 'Erdkröte', 'Feuersalamander', 'Teichmolch'],
    [
      'Ballen im Teich',
      'Schnüre um Wasserpflanzen',
      'Setzt fertige Larven in einem Bach ab',
      'Heftet einzelne Eier an Wasserpflanzen',
    ],
    'Legt Eier mit fester Schale an Land',
    'Lurche haben sehr unterschiedliche Fortpflanzungsweisen. Der Feuersalamander setzt Larven ab, der Teichmolch klebt Eier an Blätter.',
    'Nicht alle Lurche legen Laich als Klumpen ab. Der Feuersalamander gebärt Larven in Bächen.',
  ),
  lf.cloze(
    'umklammerung-luecke',
    'Ergänze den Fachbegriff.',
    'Hält das Frosch-Männchen das Weibchen bei der Paarung fest, spricht man von der ___.',
    [['Umklammerung', 'Amplexus']],
    'Bei der Umklammerung sitzt das Männchen auf dem Rücken des Weibchens.',
    'Dieses Verhalten kann Tage dauern. Es sorgt dafür, dass die Samenzellen genau zum Laich gelangen.',
  ),
)

// ═══ LB3 · Lurche – Lebensraum und Schutz ════════════════════════════════════

const ls = bank('lurchschutz', 'NABU: Amphibienschutz', 'https://www.nabu.de/tiere-und-pflanzen/amphibien-und-reptilien/')

const LURCHE_SCHUTZ = gen(
  ls.cause(
    'gefaehrdung',
    'Wie wirken sich die Eingriffe aus? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Eine Straße liegt zwischen Winterquartier und Teich', 'Viele Tiere werden überfahren'],
      ['Teiche werden zugeschüttet', 'Laichplätze gehen verloren'],
      ['Pflanzenschutzmittel gelangen ins Gewässer', 'Die Haut der Tiere nimmt Gifte auf'],
    ],
    ['Es gibt mehr Verstecke für die Tiere'],
    'Verkehr, Verlust von Gewässern und Gifte gefährden Lurche. Ihre durchlässige Haut ist besonders empfindlich.',
    'Lurche wandern im Frühjahr oft hunderte Meter zum Laichgewässer. Straßen auf dem Weg sind für sie lebensgefährlich.',
  ),
  ls.match(
    'schutzmassnahmen',
    'Welche Maßnahme bewirkt was? Ordne zu. Eine Wirkung passt zu keiner Maßnahme.',
    ['Krötenzaun', 'Krötentunnel', 'Gartenteich mit flachem Ufer', 'Straßensperrung zur Wanderzeit'],
    [
      'Hält die Tiere auf und sammelt sie in Eimern',
      'Führt die Tiere unter der Straße hindurch',
      'Schafft einen neuen Laichplatz',
      'Verhindert, dass Tiere überfahren werden',
    ],
    'Füttert die Tiere mit Fischfutter',
    'Schutzmaßnahmen sichern die Wanderwege und schaffen Lebensraum. Zäune, Tunnel und Sperrungen verhindern Verluste.',
    'Helferinnen und Helfer tragen die gesammelten Tiere sicher über die Straße. Das geschieht jedes Frühjahr an vielen Stellen.',
  ),
  ls.classify(
    'hilft-schadet-lurche',
    'Hilft das den Lurchen oder schadet es ihnen? Ordne zu.',
    ['Hilft den Lurchen', 'Schadet den Lurchen'],
    [
      ['Laubhaufen im Garten liegen lassen', 0],
      ['Goldfische im Gartenteich aussetzen', 1],
      ['Flache Uferzonen am Teich anlegen', 0],
      ['Pflanzenschutzmittel am Teichrand spritzen', 1],
    ],
    'Laubhaufen bieten Verstecke, flache Ufer erleichtern das Hinein- und Herauskommen. Goldfische fressen Laich und Pflanzenschutzmittel vergiften die Tiere.',
    'Ein naturnaher Garten kann Lurchen Lebensraum bieten. Dazu gehören Teiche ohne Fische, Verstecke und ein Verzicht auf Gifte.',
  ),
  ls.sort(
    'wanderung-jahr',
    'Ordne die Wanderung einer Erdkröte im Jahr (frühester Abschnitt zuerst).',
    [
      'Winterstarre im frostfreien Erdloch',
      'Aufbruch zum Laichgewässer bei milder Witterung',
      'Überqueren der Straße zum Teich',
      'Laichen im Teich',
      'Rückwanderung in den Sommerlebensraum',
    ],
    'Die Wanderung beginnt nach der Winterstarre. Nach dem Laichen geht es zurück an Land.',
    'Erdkröten kehren meist zu dem Gewässer zurück, in dem sie selbst geschlüpft sind. Die Wege sind oft traditionell.',
  ),
  ls.mc(
    'nachts-wandern',
    'Warum wandern Erdkröten im Frühjahr meist nachts?',
    'Nachts ist es feucht, die Haut trocknet nicht aus',
    [
      'Weil sie nur im Dunkeln richtig atmen können',
      'Weil sie das Sonnenlicht mit Kiemen aufnehmen',
      'Weil Autos nachts nicht auf den Straßen fahren',
    ],
    'Die Haut der Kröte muss feucht bleiben. In kühlen, feuchten Nächten ist die Austrocknungsgefahr gering.',
    'Besonders bei Regen und Temperaturen über etwa 5 Grad sind die Tiere unterwegs. An solchen Abenden sollte man vorsichtig fahren.',
  ),
  ls.multi(
    'schutz-hinweise',
    'Welche Maßnahmen helfen beim Schutz der Amphibien?',
    ['Wanderstrecken im Frühjahr sichern', 'Laichgewässer erhalten', 'Landlebensräume wie Laubhaufen schützen'],
    ['Laich aus dem Teich in den Garten tragen', 'Fische im Laichgewässer aussetzen'],
    'Gewässer, Wanderwege und Landlebensräume müssen erhalten werden. Laich zu entnehmen oder Fische einzusetzen, schadet den Beständen.',
    'Alle heimischen Lurche stehen unter Naturschutz. Man darf sie nicht fangen, töten oder ihren Laich entnehmen.',
  ),
  ls.cloze(
    'zaun-luecke',
    'Ergänze das fehlende Wort.',
    'An vielen Straßen werden im Frühjahr ___ aufgestellt, damit die wandernden Kröten nicht überfahren werden.',
    [['Krötenzäune', 'Krötenzaun', 'Amphibienzäune', 'Zäune']],
    'Krötenzäune leiten die Tiere zu Eimern oder Tunneln.',
    'Freiwillige kontrollieren die Eimer jeden Morgen und Abend. Sie tragen die Tiere sicher auf die andere Straßenseite.',
  ),
  ls.text(
    'rechnen-zaun',
    'Am Krötenzaun werden an vier Abenden 120, 85, 95 und 100 Kröten gezählt. Wie viele sind es insgesamt?',
    ['400'],
    '400 Kröten',
    'Man addiert: 120 + 85 + 95 + 100 = 400.',
    'Solche Zählungen zeigen, wie groß der Bestand ist. Über die Jahre erkennt man damit Rückgänge.',
  ),
  ls.match(
    'art-lebensraum',
    'Welche Art lebt wo? Ordne zu. Ein Lebensraum passt zu keiner Art.',
    ['Gelbbauchunke', 'Laubfrosch', 'Feuersalamander', 'Kammmolch'],
    [
      'Kleine, sonnige Pfützen und Wagenspuren',
      'Büsche und Hecken in Teichnähe',
      'Laubwald mit kühlen, klaren Bächen',
      'Größere, pflanzenreiche Teiche',
    ],
    'Trockene Sandwüste',
    'Heimische Lurche besiedeln ganz unterschiedliche Lebensräume. Wo ihr Lebensraum fehlt, verschwinden die Arten.',
    'Jede Art braucht passende Gewässer und Verstecke. Der Schutz einzelner Arten bedeutet deshalb auch den Schutz ihrer Lebensräume.',
  ),
  ls.multi(
    'gefahren-lurche',
    'Welche Faktoren bedrohen Lurche?',
    ['Straßenverkehr auf den Wanderwegen', 'Verlust von Laichgewässern', 'Schadstoffe im Wasser'],
    ['Naturnahe Gartenteiche', 'Laubhaufen im Garten'],
    'Straßen, zerstörte Gewässer und Schadstoffe bedrohen Lurche. Naturnahe Teiche und Laubhaufen helfen ihnen dagegen.',
    'Weil Lurche Wasser und Land brauchen, sind sie doppelt gefährdet. Der Verlust eines der beiden Lebensräume genügt, um eine Art zu bedrohen.',
  ),
  ls.mc(
    'kroete-helfen',
    'Wie hilft man einer Kröte auf der Straße richtig?',
    'Mit feuchten Händen in Wanderrichtung hinübertragen',
    [
      'Mit trockenen Händen fest anpacken und mitnehmen',
      'Mit Handschuhen zum Ausgangsort zurücktragen',
      'Im Eimer mit nach Hause nehmen und aufziehen',
    ],
    'Die Haut ist empfindlich und die Tiere haben ein festes Ziel. Deshalb setzt man sie auf der Seite ab, zu der sie unterwegs sind.',
    'Wildlebende Tiere darf man nicht mitnehmen. Ihre Haut ist empfindlich und die Tiere haben ein festes Ziel.',
  ),
  ls.classify(
    'teillebensraum',
    'Zu welchem Teillebensraum passt die Beschreibung? Ordne zu.',
    ['Laichgewässer', 'Winterquartier', 'Sommerlebensraum'],
    [
      ['Teich mit flachen, sonnigen Ufern', 0],
      ['Frostfreies Erdloch unter Laub', 1],
      ['Feuchte Wiese und Gebüsch mit vielen Insekten', 2],
    ],
    'Lurche nutzen im Jahr mehrere Lebensräume. Jedes Teilgebiet hat eine eigene Aufgabe: Fortpflanzung, Überwinterung und Nahrungssuche.',
    'Zwischen den Teillebensräumen müssen Wege frei bleiben. Fehlen sie, kann eine Population nicht überleben.',
  ),
  ls.cause(
    'gartenteich',
    'Wie wirkt sich die Gestaltung eines Gartenteichs aus? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Hecken und Feuchtwiesen verbinden die Flächen', 'Tiere erreichen den Teich sicher'],
      ['Die Kanten des Teichs sind steil und glatt', 'Tiere kommen nicht mehr heraus'],
      ['Der Teich hat flache Ufer', 'Tiere kommen leicht hinein und heraus'],
    ],
    ['Der Teich bekommt eine Kalkschale'],
    'Ein guter Gartenteich hat flache Ufer und ist mit Verstecken verbunden. Glatte, steile Wände werden zur Falle.',
    'Viele Tiere ertrinken oder verhungern in steilwandigen Becken. Ein kleines Brett als Ausstiegshilfe kann helfen.',
  ),
  ls.cloze(
    'wanderung-luecke',
    'Ergänze das fehlende Wort.',
    'Im Frühjahr ziehen Kröten und Frösche von ihrem Winterquartier zum Teich. Diese Reise nennt man ___.',
    [['Wanderung', 'Amphibienwanderung', 'Krötenwanderung', 'Laichwanderung']],
    'Bei der Laichwanderung legen die Tiere oft mehrere hundert Meter zurück.',
    'Die Tiere brechen bei milden, feuchten Nächten auf. Dann ist die Austrocknungsgefahr für die Haut gering.',
  ),
)

// ═══ LB4 · Kriechtiere – Überblick ═══════════════════════════════════════════

const kr = bank('kriech', 'Wikipedia: Reptilien', 'https://de.wikipedia.org/wiki/Reptilien')

const KRIECH_UEBERBLICK = gen(
  kr.classify(
    'lurch-kriechtier',
    'Lurch oder Kriechtier? Ordne die heimischen Tiere zu.',
    ['Lurch', 'Kriechtier'],
    [
      ['Grasfrosch', 0],
      ['Zauneidechse', 1],
      ['Feuersalamander', 0],
      ['Blindschleiche', 1],
    ],
    'Grasfrosch und Feuersalamander haben nackte, feuchte Haut. Zauneidechse und Blindschleiche tragen Hornschuppen und gehören zu den Kriechtieren.',
    'Kriechtiere werden auch Reptilien genannt. Zu ihnen gehören Echsen, Schlangen, Schildkröten und Krokodile.',
  ),
  kr.match(
    'merkmale-bedeutung',
    'Was bedeutet jedes Merkmal für das Landleben? Ordne zu. Eine Bedeutung passt zu keinem Merkmal.',
    ['Hornschuppen', 'Lungenatmung', 'Wechselwarm', 'Schalenei'],
    [
      'Schutz vor Austrocknung',
      'Gasaustausch über Lungen, auch an Land',
      'Körpertemperatur hängt von der Umgebung ab',
      'Eier können an Land abgelegt werden',
    ],
    'Atmung über Kiemen',
    'Hornschuppen, Lungen und Schaleneier machen Kriechtiere unabhängig vom Wasser. Kiemen besitzen sie nicht.',
    'Mit diesen Merkmalen besiedelten Kriechtiere trockene Lebensräume. Lurche sind dagegen auf Feuchtigkeit angewiesen.',
  ),
  kr.mc(
    'ohne-wasser',
    'Warum können Kriechtiere fern vom Wasser leben und sich fortpflanzen?',
    'Hornschuppen und Eierschalen schützen vor Austrocknung',
    [
      'Sie atmen mit Kiemen, die Luft aufnehmen',
      'Sie haben eine nackte, dauerhaft feuchte Haut',
      'Ihre Larven entwickeln sich im flachen Wasser',
    ],
    'Die Haut mit Hornschuppen verliert kaum Wasser. Schaleneier schützen den Embryo auch an trockenen Orten.',
    'Dieses Merkmalspaket war der Schritt zur vollständigen Unabhängigkeit vom Wasser. Es erlaubte den Wirbeltieren, trockene Regionen zu besiedeln.',
  ),
  kr.cause(
    'temperatur-verhalten',
    'Wie reagiert das Tier? Ordne die Situation der Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Eine Eidechse liegt morgens in der Sonne', 'Ihr Körper erwärmt sich, sie wird aktiv'],
      ['Eine kühle Nacht', 'Das Tier wird träge und ruht im Versteck'],
      ['Die alte Hornschicht wird zu eng', 'Das Tier häutet sich'],
    ],
    ['Das Tier hält seine Körpertemperatur durch Schwitzen konstant'],
    'Kriechtiere sind wechselwarm und regeln ihre Wärme durch ihr Verhalten. Die Hornschicht wächst nicht mit und wird gehäutet.',
    'Wechselwarme Tiere sonnen sich zum Aufwärmen und verstecken sich bei Kälte. Die Häutung erneuert die Hornschicht.',
  ),
  kr.multi(
    'welche-kriechtiere',
    'Welche Tiere gehören zu den Kriechtieren?',
    ['Zauneidechse', 'Ringelnatter', 'Blindschleiche'],
    ['Teichmolch', 'Erdkröte'],
    'Zauneidechse, Ringelnatter und Blindschleiche tragen Hornschuppen. Teichmolch und Erdkröte sind Lurche.',
    'Man erkennt Kriechtiere an ihrer trockenen, geschuppten Haut. Lurche haben dagegen eine feuchte, nackte Haut.',
  ),
  kr.sort(
    'tag-eidechse',
    'Ordne den Tag einer Zauneidechse (frühester Abschnitt zuerst).',
    [
      'Nachts starr im Versteck',
      'Morgens im Sonnenbad aufwärmen',
      'Bei Wärme Insekten jagen',
      'Abends zurück ins Versteck',
    ],
    'Die Eidechse wird erst durch die Sonne aktiv und zieht sich abends zurück. Nachts ist sie in einem Versteck kalt und starr.',
    'Der Tagesablauf wechselwarmer Tiere hängt von der Wärme ab. Ohne Sonne bleiben sie träge.',
  ),
  kr.cloze(
    'reptilien-luecke',
    'Ergänze das Wort.',
    'Kriechtiere werden mit einem anderen Namen auch ___ genannt.',
    [['Reptilien']],
    'Das Wort Reptilien kommt aus dem Lateinischen und bedeutet kriechen.',
    'Zu dieser Tiergruppe zählen Echsen, Schlangen, Schildkröten und Krokodile. Der Name beschreibt die Fortbewegung der Tiere.',
  ),
  kr.classify(
    'lurch-kriech-eier',
    'Lurche oder Kriechtiere? Ordne die Merkmale zu.',
    ['Lurche', 'Kriechtiere'],
    [
      ['Eier mit Gallerthülle im Wasser', 0],
      ['Eier mit Schale an Land', 1],
      ['Haut nackt und feucht', 0],
      ['Haut mit Hornschuppen', 1],
    ],
    'Lurche sind an das Wasser gebunden, Kriechtiere nicht. Das zeigt sich an Haut und Eiern.',
    'Der Vergleich beider Gruppen zeigt die Anpassung der Reptilien an das Landleben. Hornschuppen und Schaleneier sind dafür entscheidend.',
  ),
  kr.match(
    'gruppen-beispiele',
    'Welche Gruppe der Kriechtiere passt zu welchem Beispiel? Ein Tier passt zu keiner Gruppe.',
    ['Echsen', 'Schlangen', 'Schildkröten'],
    ['Zauneidechse', 'Ringelnatter', 'Europäische Sumpfschildkröte'],
    'Teichmolch',
    'Zu den heimischen Kriechtieren gehören Echsen, Schlangen und eine Schildkrötenart. Der Teichmolch ist ein Lurch.',
    'Die drei Gruppen unterscheiden sich im Körperbau. Schildkröten tragen einen Panzer, Schlangen sind beinlos, Echsen haben meist vier Beine.',
  ),
  kr.curve(
    'koerpertemp',
    'Kriechtiere sind wechselwarm: Ihre Körpertemperatur folgt der Umgebungstemperatur. Wärme nehmen sie vor allem aus der Umgebung auf.',
    {
      question:
        'Eine Zauneidechse sitzt bei verschiedenen Lufttemperaturen im Schatten. Bei 5 °C hat sie etwa 6 °C Körpertemperatur, bei 30 °C etwa 30 °C. Zeichne die Körpertemperatur in Abhängigkeit von der Lufttemperatur.',
      xAxis: { min: 0, max: 35, step: 5, label: 'Lufttemperatur in °C' },
      yAxis: { min: 0, max: 35, step: 5, label: 'Körpertemperatur in °C' },
      sample: cdSamplesFromFunction((t) => t, 0, 35, 36),
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 35, minChange: 20 },
        { type: 'passesThrough', x: 30, y: 30, tolX: 4, tolY: 5 },
      ],
      solution: 'Eine ansteigende, etwa gerade Kurve: Körper- und Lufttemperatur sind fast gleich.',
      explanation: 'Wechselwarme Tiere erzeugen kaum eigene Wärme. Ihre Körpertemperatur passt sich daher der Umgebung an.',
    },
  ),
  kr.mc(
    'sonnenbad',
    'Warum liegt eine Eidechse morgens auf einem warmen Stein?',
    'Sie nimmt Wärme auf, um aktiv zu werden',
    [
      'Sie legt dort ihre Eier ab',
      'Sie hält so ihre Körpertemperatur immer gleich',
      'Sie atmet dort besser durch die Haut',
    ],
    'Eidechsen können sich nicht selbst aufwärmen. Das Sonnenbad bringt ihren Körper auf Betriebstemperatur.',
    'Nach dem Aufwärmen jagen sie Insekten und sind schnell. In der Kälte sind sie dagegen langsam und leichte Beute.',
  ),
  kr.multi(
    'alle-kriechtiere',
    'Welche Merkmale haben alle Kriechtiere?',
    ['Hornschuppen auf der Haut', 'Atmung mit Lungen', 'Wechselwarme Körpertemperatur'],
    ['Kiemenatmung in der Jugend', 'Konstante Körpertemperatur'],
    'Hornschuppen, Lungenatmung und Wechselwärme sind typisch für Kriechtiere. Kiemen und konstante Temperatur nicht.',
    'Diese Merkmale unterscheiden sie von Lurchen und Säugetieren. Sie bilden die Grundlage für ihr Leben an Land.',
  ),
  kr.cloze(
    'hornschuppen-luecke',
    'Ergänze das fehlende Wort.',
    'Die Haut der Kriechtiere ist mit ___ bedeckt, die vor Austrocknung schützen.',
    [['Hornschuppen', 'Schuppen']],
    'Die Hornschicht verhindert starken Wasserverlust.',
    'Horn ist ein fester Stoff, der auch Nägel und Krallen bildet. Als Bedeckung der Haut schützt er wie ein Panzer.',
  ),
  kr.classify(
    'aktiv-oder-starr',
    'Aktiv oder träge? Was geschieht bei diesen Bedingungen mit einer Eidechse?',
    ['Aktiv', 'Träge oder starr'],
    [
      ['Sonniger Stein an einem warmen Julitag', 0],
      ['Kalter Herbstmorgen mit 3 Grad', 1],
      ['Warmer Sandboden in der Mittagssonne', 0],
      ['Frostiger Winterabend im Freien', 1],
    ],
    'Bei Wärme ist die Eidechse beweglich, bei Kälte starr. Das zeigt ihre Abhängigkeit von der Umgebungstemperatur.',
    'Wechselwarme Tiere sind erst ab einer gewissen Körpertemperatur voll aktiv. Im Winter fallen sie in Winterstarre.',
  ),
)

// ═══ LB4 · Kriechtiere – Merkmale und Landleben ══════════════════════════════

const km = bank('kriechmerk', 'Wikipedia: Reptilien', 'https://de.wikipedia.org/wiki/Reptilien')

const KRIECH_MERKMALE = gen(
  km.cause(
    'landanpassung',
    'Welcher Vorteil gehört zu welchem Merkmal? Ordne zu. Ein Vorteil bleibt übrig.',
    [
      ['Hornschuppen auf der Haut', 'Der Wasserverlust bleibt gering'],
      ['Eier mit Schale', 'Die Eier können an Land abgelegt werden'],
      ['Atmung über Lungen', 'Der Gasaustausch gelingt auch bei trockener Haut'],
    ],
    ['Die Larven können im Wasser leben'],
    'Hornschuppen, Schaleneier und Lungen sind Angepasstheiten an das Landleben. Eine Wasserlarve besitzen Kriechtiere nicht.',
    'Weil die Haut der Reptilien fast undurchlässig ist, müssen sie mit Lungen atmen. Dadurch bleiben sie unabhängig von feuchten Lebensräumen.',
  ),
  km.match(
    'verhalten-begriffe',
    'Ordne die Begriffe zu. Eine Erklärung passt zu keinem Begriff.',
    ['Häutung', 'Winterstarre', 'Sonnenbad', 'Schwanzabwurf'],
    [
      'Die alte Hornschicht wird abgestreift',
      'Ruhezustand bei Kälte',
      'Aufwärmen der Körpertemperatur',
      'Der Schwanz bricht bei Gefahr ab und wächst nach',
    ],
    'Wechsel von Kiemen- zu Lungenatmung',
    'Reptilien zeigen typische Verhaltensweisen. Die Häutung erneuert die Haut, das Sonnenbad hebt die Körpertemperatur.',
    'Der Schwanzabwurf bei Eidechsen und Blindschleichen lenkt Fressfeinde ab. Der Schwanz wächst später teilweise nach.',
  ),
  km.sort(
    'haeutung-schlange',
    'Ordne die Häutung einer Schlange (frühester Schritt zuerst).',
    [
      'Die Haut wird stumpf und die Augen trüb',
      'Die alte Haut reißt am Kopf auf',
      'Die Schlange streift die alte Haut ab',
      'Eine neue, glänzende Haut kommt zum Vorschein',
    ],
    'Vor der Häutung wird die Haut trüb. Dann reißt sie am Kopf ein und wird in einem Stück abgestreift.',
    'Die abgestreifte Haut nennt man Natternhemd. Die Häutung wiederholt sich mehrmals im Jahr, solange das Tier wächst.',
  ),
  km.classify(
    'wechsel-gleichwarm',
    'Wechselwarm oder gleichwarm? Ordne die Tiere zu.',
    ['Wechselwarm', 'Gleichwarm'],
    [
      ['Zauneidechse', 0],
      ['Amsel', 1],
      ['Ringelnatter', 0],
      ['Eichhörnchen', 1],
    ],
    'Eidechse und Natter sind Kriechtiere und wechselwarm. Amsel und Eichhörnchen halten ihre Körpertemperatur selbst konstant.',
    'Gleichwarme Tiere brauchen viel Energie, können aber auch bei Kälte aktiv sein. Wechselwarme Tiere sparen Energie und sind bei Kälte starr.',
  ),
  km.mc(
    'poikilotherm',
    'Was bedeutet der Begriff poikilotherm?',
    'Die Körpertemperatur ändert sich mit der Umgebung',
    [
      'Die Körpertemperatur bleibt immer gleich',
      'Das Tier atmet nur über die Haut und Kiemen',
      'Das Tier legt grundsätzlich keine Eier ab',
    ],
    'Poikilotherme Tiere heißen auch wechselwarm. Ihre Körpertemperatur richtet sich nach der Umgebung.',
    'Der Gegenbegriff ist gleichwarm (homoiotherm). Er gilt für Vögel und Säugetiere.',
  ),
  km.multi(
    'temperaturregulation',
    'Wie regeln Eidechsen ihre Körpertemperatur durch Verhalten?',
    ['Sonnenbad am Morgen', 'Rückzug in Verstecke bei Hitze', 'Aufwärmen auf warmen Steinen'],
    ['Schwitzen auf der Haut', 'Aufstellen eines Fells'],
    'Eidechsen steuern ihre Wärme durch ihren Aufenthaltsort. Schwitzen und Fell besitzen sie nicht.',
    'Ohne Sonne bleibt eine Eidechse kalt, bei Hitze droht Überhitzung. Sie wechselt deshalb zwischen Sonne und Schatten.',
  ),
  km.cloze(
    'wechselwarm-luecke',
    'Ergänze den Fachbegriff.',
    'Weil Kriechtiere ihre Körpertemperatur nicht selbst konstant halten, nennt man sie ___.',
    [['wechselwarm', 'poikilotherm', 'Wechselwarm']],
    'Wechselwarme Tiere heißen auch poikilotherm.',
    'Die Körpertemperatur folgt der Umgebungstemperatur. Die Tiere regeln sie mit Verhalten wie dem Sonnenbad.',
  ),
  km.cause(
    'wetter-reptil',
    'Wie verhält sich ein Kriechtier? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Eine kalte Nacht', 'Die Eidechse bleibt starr im Versteck'],
      ['Ein Sonnenbad am Morgen', 'Der Körper erwärmt sich, das Tier wird aktiv'],
      ['Starke Mittagshitze', 'Das Tier sucht einen schattigen Platz'],
    ],
    ['Das Tier schwitzt und kühlt sich so ab'],
    'Kriechtiere regeln ihre Körpertemperatur durch ihr Verhalten. Schwitzen kommt bei ihnen nicht vor.',
    'Die richtige Wahl des Platzes ist für Reptilien lebenswichtig. Sie wechseln ständig zwischen Sonne und Schatten.',
  ),
  km.classify(
    'anpassung-bereich',
    'Zu welchem Bereich der Anpassung ans Landleben gehört das Merkmal? Ordne zu.',
    ['Schutz vor Austrocknung', 'Atmung', 'Fortpflanzung'],
    [
      ['Hornschuppen', 0],
      ['Lunge mit vielen Falten', 1],
      ['Ei mit Schale', 2],
    ],
    'Hornschuppen verringern den Wasserverlust, Lungen sichern die Atmung an Land und Schaleneier die Fortpflanzung.',
    'Ein Lebewesen muss für das Landleben mehrere Probleme gleichzeitig lösen: Austrocknung, Atmung und Fortpflanzung. Jedes Merkmal löst eines davon.',
  ),
  km.mc(
    'haeutung-warum',
    'Warum häuten sich Schlangen?',
    'Die Hornschicht wächst nicht mit und wird abgestreift',
    [
      'Weil sie ihre Farbe zur Tarnung wechseln',
      'Weil sie sonst keine Beute mehr fangen könnten',
      'Weil sie damit ihre Körpertemperatur senken',
    ],
    'Die Hornhaut ist tot und wächst nicht mit. Deshalb wird sie von Zeit zu Zeit abgestreift und durch eine neue ersetzt.',
    'Junge Schlangen häuten sich öfter als alte, weil sie schneller wachsen. Auch Echsen häuten sich, oft in Fetzen.',
  ),
  km.text(
    'rechnen-erwaermung',
    'Eine Eidechse hat morgens eine Körpertemperatur von 14 °C. Nach einem Sonnenbad sind es 28 °C. Um wie viel Grad Celsius ist sie wärmer geworden?',
    ['14'],
    '14 °C',
    'Man rechnet 28 minus 14 und erhält 14 °C.',
    'Durch das Sonnenbad steigt die Körpertemperatur erheblich. Erst dann ist die Eidechse schnell genug für die Jagd.',
  ),
  km.curve(
    'tagesverlauf-temp',
    'Die Körpertemperatur einer Eidechse folgt der Wärme des Tages. Sie steigt in der Sonne und sinkt abends wieder ab.',
    {
      question:
        'Eine Zauneidechse hat um 6 Uhr etwa 10 °C Körpertemperatur. Mittags erreicht sie etwa 32 °C und um 20 Uhr wieder etwa 10 °C. Zeichne den Verlauf der Körpertemperatur über den Tag.',
      xAxis: { min: 6, max: 20, step: 2, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 40, step: 10, label: 'Körpertemperatur in °C' },
      sample: cdSamplesFromFunction((t) => 10 + 22 * Math.sin((Math.PI * (t - 6)) / 14), 6, 20, 29),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 13, tol: 3 },
        { type: 'startsAt', y: 10, tol: 5 },
        { type: 'endsAt', y: 10, tol: 6 },
      ],
      solution: 'Die Kurve steigt bis zum Mittag auf etwa 32 °C und fällt dann wieder auf etwa 10 °C.',
      explanation: 'Bei Sonnenschein steigt die Körpertemperatur. Am Abend kühlt sich das wechselwarme Tier wieder ab.',
    },
  ),
  km.multi(
    'haut-kriech',
    'Welche Aussagen zur Haut der Kriechtiere stimmen?',
    ['Sie ist mit Hornschuppen bedeckt', 'Sie schützt vor starkem Wasserverlust', 'Sie wird regelmäßig gehäutet'],
    ['Sie ist dünn, nackt und feucht', 'Sie ist das wichtigste Atemorgan'],
    'Die Haut der Kriechtiere ist trocken und geschuppt, sie schützt und wird gehäutet. Die Atmung übernehmen die Lungen.',
    'Im Gegensatz zu Lurchen atmen Kriechtiere nicht über die Haut. Dafür sind sie weniger vom Wasser abhängig.',
  ),
  km.cloze(
    'haeutung-luecke',
    'Ergänze den Fachbegriff.',
    'Das Abstreifen der alten Hornhaut nennt man ___.',
    [['Häutung']],
    'Bei der Häutung wird die alte Hornschicht ersetzt.',
    'Schlangen sind in dieser Zeit empfindlich und verstecken sich oft. Die Haut ist trüb und die Augen sehen schlecht.',
  ),
)

// ═══ LB4 · Kriechtiere – heimische Arten ═════════════════════════════════════

const ka = bank('kriecharten', 'Wikipedia: Zauneidechse', 'https://de.wikipedia.org/wiki/Zauneidechse')

const KRIECH_ARTEN = gen(
  ka.match(
    'art-kennzeichen',
    'Ordne jeder Art ihr Kennzeichen zu. Ein Kennzeichen passt zu keiner Art.',
    ['Zauneidechse', 'Ringelnatter', 'Blindschleiche', 'Kreuzotter'],
    [
      'Vier Beine, Männchen im Frühjahr mit grünen Flanken',
      'Gelbe Halbmondflecken am Hinterkopf, schwimmt gut',
      'Beinlose Echse, kann den Schwanz abwerfen',
      'Zickzackband auf dem Rücken, giftig',
    ],
    'Trägt einen Knochenpanzer auf dem Rücken',
    'Die Arten lassen sich an Merkmalen unterscheiden. Die Ringelnatter hat einen auffälligen Halbmondfleck, die Kreuzotter ein dunkles Zickzackband.',
    'Zauneidechse, Ringelnatter, Blindschleiche und Kreuzotter leben auch in Sachsen. Alle vier stehen unter Naturschutz.',
  ),
  ka.classify(
    'echse-schlange-schildkroete',
    'Echse, Schlange oder Schildkröte? Ordne die heimischen Arten zu.',
    ['Echse', 'Schlange', 'Schildkröte'],
    [
      ['Zauneidechse', 0],
      ['Ringelnatter', 1],
      ['Blindschleiche', 0],
      ['Kreuzotter', 1],
      ['Europäische Sumpfschildkröte', 2],
    ],
    'Die Blindschleiche hat keine Beine, ist aber eine Echse. Natter und Otter sind Schlangen.',
    'Beinlosigkeit allein macht noch keine Schlange. Bei der Blindschleiche zeigen bewegliche Augenlider und der abwerfbare Schwanz die Verwandtschaft zu den Echsen.',
  ),
  ka.mc(
    'blindschleiche-echse',
    'Woran erkennt man, dass die Blindschleiche eine Echse und keine Schlange ist?',
    'Sie hat bewegliche Lider und wirft den Schwanz ab',
    [
      'Sie hat Kiemen an beiden Seiten des Halses',
      'Sie hat eine nackte, feuchte Haut ohne Schuppen',
      'Sie legt Eier mit harter Kalkschale im Wasser',
    ],
    'Schlangen haben keine beweglichen Lider, sondern eine durchsichtige Schuppe über dem Auge. Die Blindschleiche kann blinzeln und ihren Schwanz abbrechen.',
    'Der Name Blindschleiche täuscht, denn das Tier sieht gut. Die Verkümmerung der Beine hat sich bei Echsen mehrfach entwickelt.',
  ),
  ka.cause(
    'schutzverhalten',
    'Wie schützen sich diese Arten? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Eine Eidechse wird am Schwanz gepackt', 'Der Schwanz bricht ab, das Tier entkommt'],
      ['Eine Ringelnatter fühlt sich bedroht', 'Sie stellt sich tot oder sondert einen Geruch ab'],
      ['Eine Kreuzotter bemerkt Gefahr', 'Sie flieht meist oder warnt durch Zischen'],
    ],
    ['Sie bauen sich ein Nest aus Zweigen'],
    'Heimische Kriechtiere vermeiden Kämpfe. Sie fliehen, tarnen sich oder lenken den Feind ab.',
    'Der abgeworfene Schwanz zuckt weiter und lenkt den Angreifer ab. Er wächst bei Eidechsen später nach, meist aber kürzer.',
  ),
  ka.multi(
    'ringelnatter',
    'Welche Aussagen zur Ringelnatter stimmen?',
    ['Sie ist ungiftig', 'Sie schwimmt gut', 'Sie frisst vor allem Frösche und Fische'],
    ['Sie lebt ausschließlich in Wüsten', 'Sie bringt nur lebende Junge zur Welt'],
    'Die Ringelnatter ist harmlos, lebt gern in Gewässernähe und jagt dort Frösche und Fische. Sie legt Eier.',
    'Ihre Beute sind überwiegend Wassertiere. Deshalb findet man sie oft an Teichen und Bächen.',
  ),
  ka.sort(
    'nahrungskette-wiese',
    'Ordne die Nahrungskette an einer sonnigen Böschung (Anfang der Kette zuerst).',
    ['Gräser und Kräuter', 'Heuschrecke', 'Zauneidechse', 'Schlingnatter'],
    'Die Heuschrecke frisst Pflanzen, die Eidechse frisst die Heuschrecke und die Schlingnatter frisst die Eidechse.',
    'Kriechtiere stehen in Nahrungsketten in der Mitte oder am Ende. Sie regulieren Bestände von Insekten und kleinen Wirbeltieren.',
  ),
  ka.cloze(
    'kreuzotter',
    'Ergänze das Wort.',
    'Die ___ ist eine heimische Giftschlange mit einem Zickzackband auf dem Rücken.',
    [['Kreuzotter']],
    'Die Kreuzotter ist eine heimische Giftschlange. Sie beißt aber nur bei Bedrohung.',
    'Sie bevorzugt Moore und Heiden. Ihr Biss ist selten, aber man sollte ihr nicht zu nahe kommen.',
  ),
  ka.text(
    'rechnen-koerperlaenge',
    'Eine Zauneidechse ist insgesamt 20 cm lang, davon sind 12 cm der Schwanz. Wie lang ist der Körper ohne den Schwanz in cm?',
    ['8', '8 cm'],
    '8 cm',
    'Man rechnet 20 minus 12 und erhält 8 cm.',
    'Bei Eidechsen ist der Schwanz oft länger als Kopf und Rumpf zusammen. Er dient auch als Fettspeicher.',
  ),
  ka.mc(
    'schildkroete',
    'Welche Schildkrötenart lebt in Deutschland wild?',
    'Die Europäische Sumpfschildkröte',
    [
      'Die Griechische Landschildkröte',
      'Die Suppenschildkröte',
      'Die Riesenschildkröte',
    ],
    'Die Europäische Sumpfschildkröte lebt an stehenden Gewässern und ist die einzige heimische Art. Sie ist sehr selten.',
    'Andere Schildkrötenarten stammen aus anderen Weltregionen. Sie gelangen nur durch Menschen in die Natur.',
  ),
  ka.classify(
    'giftig-ungiftig',
    'Giftig oder ungiftig? Ordne die heimischen Tiere zu.',
    ['Ungiftig', 'Giftig'],
    [
      ['Ringelnatter', 0],
      ['Kreuzotter', 1],
      ['Schlingnatter', 0],
      ['Blindschleiche (Echse)', 0],
    ],
    'Von den genannten Tieren ist nur die Kreuzotter giftig. Ringel- und Schlingnatter sind harmlos, die Blindschleiche ist eine Echse.',
    'Auch ungiftige Schlangen sind geschützt. Die Schlingnatter wird oft mit der Kreuzotter verwechselt.',
  ),
  ka.cause(
    'lebensraum-art',
    'Wo lebt welche Art? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Die Zauneidechse braucht sandigen Boden', 'Sie legt die Eier in sonnige Sandstellen'],
      ['Die Ringelnatter jagt Frösche', 'Sie lebt in Gewässernähe'],
      ['Die Blindschleiche frisst Nacktschnecken', 'Sie lebt an feuchten, schattigen Plätzen'],
    ],
    ['Sie leben alle in Wüsten'],
    'Jede Art hat Ansprüche an ihren Lebensraum, die mit Nahrung und Fortpflanzung zusammenhängen.',
    'Weil Arten unterschiedliche Lebensräume brauchen, schützt man am besten viele verschiedene Landschaftsstrukturen. Das gilt für Eidechsen ebenso wie für Schlangen.',
  ),
  ka.multi(
    'schlangen-heimisch',
    'Welche Tiere sind heimische Schlangen?',
    ['Ringelnatter', 'Schlingnatter', 'Kreuzotter'],
    ['Blindschleiche', 'Zauneidechse'],
    'Ringelnatter, Schlingnatter und Kreuzotter sind Schlangen. Blindschleiche und Zauneidechse sind Echsen.',
    'Schlangen haben einen langen Körper ohne Gliedmaßen und eine durchsichtige Schuppe über dem Auge. Echsen besitzen dagegen bewegliche Augenlider.',
  ),
  ka.cloze(
    'blindschleiche',
    'Ergänze den Namen.',
    'Die ___ sieht aus wie eine Schlange, ist aber eine beinlose Echse.',
    [['Blindschleiche']],
    'Die Blindschleiche kann den Schwanz abwerfen und hat bewegliche Augenlider.',
    'Sie lebt in Gärten, Wäldern und Wiesen und frisst Nacktschnecken und Regenwürmer. Sie bringt lebende Junge zur Welt.',
  ),
  ka.match(
    'schlange-koerper',
    'Welcher Körperteil der Schlange erfüllt welche Aufgabe? Eine Aufgabe passt zu keinem Körperteil.',
    ['Gespaltene Zunge', 'Dehnbare Kiefer', 'Bauchschilde'],
    [
      'Nimmt Duftstoffe auf und führt sie zu einem Sinnesorgan im Gaumen',
      'Ermöglichen das Verschlingen großer Beute',
      'Helfen beim Kriechen auf dem Boden',
    ],
    'Flügel zum Gleiten',
    'Schlangen haben besondere Körpermerkmale für Jagd und Fortbewegung. Flügel besitzen sie nicht.',
    'Mit der Zunge „riechen“ Schlangen ihre Umgebung. Die dehnbaren Kiefer erlauben es, Beute im Ganzen zu verschlingen.',
  ),
)

// ═══ LB4 · Kriechtiere – Fortpflanzung ═══════════════════════════════════════

const kf = bank('kriechfort', 'Wikipedia: Zauneidechse', 'https://de.wikipedia.org/wiki/Zauneidechse')

const KRIECH_FORT = gen(
  kf.sort(
    'ablauf-eidechse',
    'Ordne die Fortpflanzung der Zauneidechse (frühester Schritt zuerst).',
    [
      'Paarung, die Samenzellen gelangen ins Weibchen',
      'Das Weibchen gräbt eine Grube in sonnigen Sand',
      'Eiablage, das Gelege wird zugedeckt',
      'Die Sonnenwärme brütet die Eier aus',
      'Die Jungtiere schlüpfen',
    ],
    'Zuerst findet die Paarung statt, dann legt das Weibchen die Eier ab. Die Wärme des Bodens lässt die Jungen schlüpfen.',
    'Zauneidechsen legen ihre Eier in Löcher im Boden. Eine Brutpflege gibt es nicht, die Sonne übernimmt das Brüten.',
  ),
  kf.classify(
    'lurch-kriech-fort',
    'Lurche oder Kriechtiere? Ordne die Merkmale der Fortpflanzung zu.',
    ['Lurche', 'Kriechtiere'],
    [
      ['Äußere Befruchtung im Wasser', 0],
      ['Innere Befruchtung im Körper des Weibchens', 1],
      ['Eier in Gallerthülle ohne Schale', 0],
      ['Eier mit lederartiger oder kalkiger Schale', 1],
    ],
    'Lurche pflanzen sich im Wasser fort, Kriechtiere unabhängig davon. Innere Befruchtung und Schalenei sind dafür die Voraussetzung.',
    'Ein Schalenei ist von Hüllen umgeben und enthält Nahrung für den Embryo. So kann es auch an Land abgelegt werden.',
  ),
  kf.match(
    'ei-bestandteile',
    'Welcher Teil des Eies hat welche Aufgabe? Eine Aufgabe passt zu keinem Teil.',
    ['Dotter', 'Eiklar', 'Eischale', 'Keimscheibe'],
    [
      'Nährstoffvorrat für den Embryo',
      'Wasserreiche Schutz- und Nährschicht',
      'Schützt vor Austrocknung und Verletzung',
      'Hier beginnt die Entwicklung des Embryos',
    ],
    'Atmet als Kieme für den Embryo',
    'Ein Reptilienei enthält alles, was der Embryo zum Heranwachsen braucht. Die Schale schützt ihn von außen.',
    'Der Dotter ist die Hauptnahrungsquelle der Embryonen. Er ist bei Reptilien- und Vogeleiern besonders groß.',
  ),
  kf.cause(
    'ei-bauteile-wirkung',
    'Welche Aufgabe hat welches Merkmal? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Die Eischale', 'Schutz vor Austrocknung'],
      ['Der Dotter', 'Ernährung des Embryos'],
      ['Die innere Befruchtung', 'Samen- und Eizelle sind im Körper geschützt'],
    ],
    ['Die Jungen werden mit Milch gesäugt'],
    'Schale, Dotter und innere Befruchtung sichern die Entwicklung an Land. Milch gibt es nur bei Säugetieren.',
    'Bei innerer Befruchtung treffen sich die Zellen im Körper des Weibchens. Danach wird die Schale um das Ei gebildet.',
  ),
  kf.mc(
    'schalenei-land',
    'Warum können Kriechtiere ihre Eier an Land ablegen?',
    'Die Eier haben eine Schale, die vor Austrocknung schützt',
    [
      'Die Eier liegen in einer Gallerthülle im Wasser',
      'Die Eier entwickeln sich nur bei Frost',
      'Die Eier werden im Körper des Männchens ausgetragen',
    ],
    'Die Schale lässt Atemgase durch, verhindert aber zu starken Wasserverlust. So bleibt der Embryo geschützt.',
    'Die Entwicklung dieser Eier ist von offenen Gewässern unabhängig. Das war ein wichtiger Schritt in der Evolution der Wirbeltiere.',
  ),
  kf.multi(
    'ei-aussagen',
    'Welche Aussagen zu Reptilieneiern stimmen?',
    [
      'Sie haben eine lederartige oder kalkige Schale',
      'Sie enthalten einen Dotter als Nährstoffvorrat',
      'Sie werden meist an warmen, geschützten Stellen vergraben',
    ],
    ['Sie liegen in einer Gallerthülle im Wasser', 'Die Jungen schlüpfen meist mit Milchzähnen'],
    'Reptilieneier haben Schale und Dotter und werden an warmen Orten abgelegt. Gallerthüllen kennzeichnen Lurche.',
    'Die Ei-Schale kann je nach Art weich wie Leder oder hart wie Kalk sein. Sie schützt den Embryo auf dem Land.',
  ),
  kf.cloze(
    'dotter-luecke',
    'Ergänze den Fachbegriff.',
    'Der Nährstoffvorrat im Ei, von dem sich der Embryo ernährt, heißt ___.',
    [['Dotter', 'Eidotter']],
    'Der Dotter liefert dem Embryo alle Nährstoffe bis zum Schlüpfen.',
    'Je größer dieser Vorrat, desto weiter kann sich der Embryo im Ei entwickeln. Die Jungen schlüpfen dann fertig ausgebildet.',
  ),
  kf.cloze(
    'innere-luecke',
    'Ergänze das fehlende Wort.',
    'Bei Kriechtieren verschmelzen Eizelle und Samenzelle im Körper des Weibchens. Man nennt das ___ Befruchtung.',
    [['innere', 'Innere']],
    'Die Befruchtung im Körperinneren schützt die Zellen vor Austrocknung.',
    'Diese Art der Befruchtung ist die Voraussetzung für das Schalenei. Nach der Befruchtung wird die Schale um das Ei gebildet.',
  ),
  kf.text(
    'rechnen-gelege',
    'Eine Ringelnatter legt 18 Eier. Aus 15 Eiern schlüpfen Jungtiere. Wie viele Eier entwickeln sich nicht?',
    ['3'],
    '3 Eier',
    'Man rechnet 18 minus 15 und erhält 3 Eier.',
    'Nicht alle Eier eines Geleges entwickeln sich. Pilze, Austrocknung oder Fressfeinde können das Gelege schädigen.',
  ),
  kf.curve(
    'brutdauer',
    'Die Entwicklung der Eier hängt von der Bodentemperatur ab. In wärmerem Boden entwickeln sich die Embryonen schneller.',
    {
      question:
        'Eidechseneier brauchen bei 20 °C Bodentemperatur etwa 70 Tage bis zum Schlupf, bei 30 °C etwa 40 Tage. Zeichne die Entwicklungsdauer in Abhängigkeit von der Bodentemperatur.',
      xAxis: { min: 20, max: 30, step: 2, label: 'Bodentemperatur in °C' },
      yAxis: { min: 30, max: 80, step: 10, label: 'Entwicklungsdauer in Tagen' },
      sample: cdSamplesFromFunction((t) => 70 - 3 * (t - 20), 20, 30, 21),
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 20, to: 30, minChange: 15 },
        { type: 'startsAt', y: 70, tol: 8 },
        { type: 'endsAt', y: 40, tol: 8 },
      ],
      solution: 'Eine fallende Kurve von etwa 70 auf etwa 40 Tage.',
      explanation: 'Die Entwicklung im Ei läuft bei Wärme schneller ab. Deshalb legen Reptilien ihre Eier an sonnige Stellen.',
    },
  ),
  kf.mc(
    'sand-sonne',
    'Warum vergräbt eine Zauneidechse ihre Eier in sonnigem Sand?',
    'Die Sonnenwärme brütet die Eier ohne die Mutter aus',
    [
      'Die Eier brauchen vollständige Dunkelheit zum Atmen',
      'Das Weibchen bewacht sie dort bis zum Schlüpfen',
      'Der Sand liefert dem Embryo alle nötigen Nährstoffe',
    ],
    'Die Wärme des Bodens ersetzt das Brüten. Der Embryo bezieht seine Nahrung aus dem Dotter.',
    'Zauneidechsen kümmern sich nicht um ihr Gelege. Der sonnige Standort ist daher entscheidend für den Bruterfolg.',
  ),
  kf.classify(
    'ei-gebaert',
    'Legt das Tier Eier oder bringt es lebende Junge zur Welt? Ordne zu.',
    ['Legt Eier', 'Bringt lebende Junge zur Welt'],
    [
      ['Zauneidechse', 0],
      ['Kreuzotter', 1],
      ['Ringelnatter', 0],
      ['Blindschleiche', 1],
    ],
    'Bei Kreuzotter und Blindschleiche entwickeln sich die Eier im Körper der Mutter, die Jungen schlüpfen schon bei der Geburt. Zauneidechse und Ringelnatter legen Eier.',
    'In kühlen Gebieten ist es von Vorteil, die Eier im Körper zu tragen. Das Muttertier kann sich so in die Sonne legen und die Eier wärmen.',
  ),
  kf.multi(
    'eierleger',
    'Welche Tiere legen Eier mit Schale?',
    ['Zauneidechse', 'Ringelnatter', 'Europäische Sumpfschildkröte'],
    ['Kreuzotter', 'Blindschleiche'],
    'Zauneidechse, Ringelnatter und Sumpfschildkröte legen Eier. Kreuzotter und Blindschleiche bringen die Jungen lebend zur Welt.',
    'Die Fortpflanzungsweise hängt auch vom Klima ab. In kühlen Regionen sind lebend gebärende Arten häufiger.',
  ),
  kf.cause(
    'gelege-bedingungen',
    'Wovon hängt der Bruterfolg ab? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Der Boden bleibt zu kühl', 'Die Eier entwickeln sich nicht'],
      ['Die Ringelnatter nutzt einen Komposthaufen', 'Die Gärwärme lässt die Eier reifen'],
      ['Der Nistplatz wird umgegraben', 'Das Gelege geht verloren'],
    ],
    ['Die Eier schlüpfen sofort'],
    'Zu wenig Wärme und Störung gefährden das Gelege. Komposthaufen sind für Ringelnattern ein beliebter Brutplatz.',
    'Die Gärwärme im Kompost ersetzt die Sonne. Deshalb sollten Gärtner Komposthaufen im Sommer nicht umsetzen.',
  ),
  kf.match(
    'eiablageplatz',
    'Wo legen die Arten ihre Eier ab? Ordne zu. Ein Ort passt zu keiner Art.',
    ['Zauneidechse', 'Ringelnatter', 'Europäische Sumpfschildkröte'],
    [
      'Grube in sonnigem Sandboden',
      'Komposthaufen oder Laubhaufen',
      'Selbstgegrabene Erdgrube am sonnigen Ufer',
    ],
    'Im Wasser an Pflanzen geklebt',
    'Die Weibchen suchen warme, geschützte Stellen für ihre Eier. Im Wasser würden die Schaleneier nicht überleben.',
    'Der Eiablageplatz bestimmt den Bruterfolg. Fehlen geeignete Plätze, verschwinden die Arten.',
  ),
)

// ═══ LB4 · Kriechtiere – Schutz und Artenschutz ══════════════════════════════

const kz = bank('kriechschutz', 'NABU: Reptilienschutz', 'https://www.nabu.de/tiere-und-pflanzen/amphibien-und-reptilien/')

const KRIECH_SCHUTZ = gen(
  kz.classify(
    'hilft-schadet-reptil',
    'Hilft das den Kriechtieren oder schadet es ihnen? Ordne zu.',
    ['Hilft den Kriechtieren', 'Schadet den Kriechtieren'],
    [
      ['Steinhaufen und Totholz anlegen', 0],
      ['Trockenmauern abreißen und glatte Zäune bauen', 1],
      ['Sonnige Brachflächen erhalten', 0],
      ['Straßen quer durch Lebensräume bauen', 1],
    ],
    'Steine, Totholz und offene Flächen bieten Sonnplätze und Verstecke. Straßen und glatte Zäune zerschneiden den Lebensraum.',
    'Kriechtiere brauchen eine Landschaft mit vielen Strukturen. Dazu gehören sonnige Plätze, Verstecke und ungestörte Bereiche.',
  ),
  kz.cause(
    'gefaehrdung-reptil',
    'Wie wirken sich die Eingriffe aus? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Brachflächen werden bebaut', 'Sonnplätze und Eiablageplätze gehen verloren'],
      ['Hecken und Säume werden ausgeräumt', 'Deckung und Verstecke fehlen'],
      ['Hauskatzen und Straßenverkehr', 'Tiere kommen zu Tode'],
    ],
    ['Der Bestand wächst durch den Lebensraumverlust'],
    'Bebauung und Ausräumen der Landschaft nehmen Kriechtieren ihre Lebensräume. Verkehr und Haustiere sind zusätzliche Gefahren.',
    'Kriechtiere sind an ihren Standort gebunden und wandern kaum. Der Verlust ihres Lebensraums trifft sie daher besonders hart.',
  ),
  kz.match(
    'struktur-nutzen',
    'Welche Struktur nützt Kriechtieren wie? Ordne zu. Ein Nutzen passt zu keiner Struktur.',
    ['Steinhaufen', 'Sandfläche', 'Hecke', 'Teich'],
    [
      'Sonnplatz und Versteck',
      'Eiablageplatz',
      'Deckung und Nahrung',
      'Lebensraum von Fröschen als Beute der Ringelnatter',
    ],
    'Brutplatz für Vögel in Höhlen',
    'Eine vielfältige Landschaft bietet Kriechtieren alles, was sie brauchen. Jede Struktur erfüllt eine eigene Aufgabe.',
    'Ein naturnaher Garten kann mit wenig Aufwand zum Lebensraum werden. Steinhaufen, Sandflächen und Hecken sind die wichtigsten Bausteine.',
  ),
  kz.mc(
    'nicht-fangen',
    'Warum dürfen heimische Reptilien nicht gefangen oder getötet werden?',
    'Alle heimischen Arten stehen unter Schutz',
    [
      'Weil sie alle für Menschen giftig sind',
      'Weil sie dann nicht mehr überleben können',
      'Weil sie für den Menschen zu klein sind',
    ],
    'Der gesetzliche Artenschutz verbietet das Fangen, Verletzen und Töten wild lebender Reptilien. Auch die Zerstörung ihrer Lebensstätten ist verboten.',
    'Viele Arten sind in ihrem Bestand bedroht. Der Gesetzgeber regelt deshalb den Umgang mit wild lebenden Tieren.',
  ),
  kz.multi(
    'erlaubt-verboten',
    'Was ist beim Umgang mit wild lebenden Reptilien erlaubt?',
    ['Aus der Ferne beobachten', 'Ohne Störung fotografieren'],
    ['Fangen und mitnehmen', 'Eier aus dem Gelege entnehmen', 'Töten, weil es eine Schlange ist'],
    'Beobachten und fotografieren ohne zu stören ist erlaubt. Fangen, Entnehmen und Töten sind verboten.',
    'Der Artenschutz soll die Tiere in ihrem natürlichen Lebensraum erhalten. Wer sie beobachtet, sollte Abstand halten.',
  ),
  kz.sort(
    'steinhaufen-anlegen',
    'Ordne die Schritte beim Anlegen eines Steinhaufens für Eidechsen (frühester Schritt zuerst).',
    [
      'Sonnigen Standort wählen',
      'Eine frostfreie Grube ausheben',
      'Steine in die Grube und darüber schichten',
      'Sand und Totholz in die Zwischenräume geben',
    ],
    'Man sucht zuerst einen sonnigen Platz. Die Grube sorgt für ein frostfreies Winterquartier, die Steine bilden Verstecke und Sonnplätze.',
    'Ein Steinhaufen bietet Wärme, Deckung und Winterquartier zugleich. Das ist für Eidechsen und Blindschleichen wertvoll.',
  ),
  kz.cloze(
    'rote-liste',
    'Ergänze den Fachbegriff.',
    'Das Verzeichnis gefährdeter Tier- und Pflanzenarten heißt die Rote ___.',
    [['Liste']],
    'Die Rote Liste zeigt, wie stark Arten gefährdet sind. Sie wird regelmäßig überarbeitet.',
    'Viele heimische Kriechtiere stehen in diesem Verzeichnis. Es zeigt, wo Schutzmaßnahmen am dringendsten sind.',
  ),
  kz.text(
    'rechnen-dichte',
    'Auf einer Probefläche von 4 Hektar werden 36 Zauneidechsen gezählt. Wie viele sind es im Mittel je Hektar?',
    ['9'],
    '9 Eidechsen je Hektar',
    'Man teilt 36 durch 4 und erhält 9 Tiere je Hektar.',
    'Aus der Zahl der Tiere je Fläche kann man die Dichte einer Art berechnen. Sie zeigt, wie gut ein Lebensraum geeignet ist.',
  ),
  kz.mc(
    'kreuzotter-fund',
    'Wie verhält man sich richtig, wenn man eine Kreuzotter entdeckt?',
    'Abstand halten und in Ruhe weiterziehen lassen',
    [
      'Mit einem langen Stock von der Stelle wegschieben',
      'Fangen und in den eigenen Garten umsiedeln',
      'Das Tier sofort töten, damit es nicht beißt',
    ],
    'Kreuzottern beißen nur, wenn sie bedroht werden. Wer Abstand hält, ist sicher, und das Tier bleibt ungestört.',
    'Die Kreuzotter ist selten und streng geschützt. Der Mensch hat von ihr wenig zu befürchten, wenn er sie in Ruhe lässt.',
  ),
  kz.classify(
    'art-lebensraum-reptil',
    'Zauneidechse oder Ringelnatter? Ordne die Lebensräume zu.',
    ['Zauneidechse', 'Ringelnatter'],
    [
      ['Sonnige Böschung mit Sandstellen', 0],
      ['Teichufer mit vielen Fröschen', 1],
      ['Trockener Steinhaufen', 0],
      ['Feuchte Wiese nahe am Gewässer', 1],
    ],
    'Die Zauneidechse bevorzugt trockene, sonnige Standorte. Die Ringelnatter braucht Wasser und Feuchtgebiete.',
    'Jede Art braucht ihr eigenes Lebensraumangebot. Eine vielfältige Landschaft kann beide Arten tragen.',
  ),
  kz.cause(
    'garten-gestaltung',
    'Wie wirkt sich das Handeln im Garten aus? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Der Rasen wird ständig sehr kurz gemäht', 'Eidechsen verlieren die Deckung'],
      ['Laub- und Steinhaufen bleiben liegen', 'Tiere finden Winterquartiere'],
      ['Wege werden komplett asphaltiert', 'Sonnplätze und Lebensraum gehen verloren'],
    ],
    ['Das Insektenangebot steigt automatisch'],
    'Ein gepflegter, versiegelter Garten ist für Reptilien unattraktiv. Strukturreiche Ecken bieten Deckung und Verstecke.',
    'Schon kleine Veränderungen im Garten helfen den Tieren. Ein Haufen Steine oder Totholz kann zum Lebensraum werden.',
  ),
  kz.multi(
    'gefahren-reptil',
    'Welche Faktoren gefährden heimische Kriechtiere?',
    ['Straßenverkehr', 'Verlust von Sonnplätzen', 'Zerstörung von Gelegen'],
    ['Strukturreiche Gärten', 'Steinhaufen und Totholz'],
    'Verkehr, Bebauung und gestörte Gelege setzen den Beständen zu. Strukturreiche Gärten sind dagegen hilfreich.',
    'Der Schutz der Lebensräume ist der wichtigste Beitrag zum Artenschutz. Dazu gehört auch, Gelege nicht zu stören.',
  ),
  kz.match(
    'schutzbegriffe',
    'Ordne die Begriffe zum Naturschutz zu. Eine Erklärung passt zu keinem Begriff.',
    ['Artenschutz', 'Lebensraumschutz', 'Rote Liste', 'Schutzgebiet'],
    [
      'Schutz einzelner Arten vor Verfolgung',
      'Erhalt der Orte, an denen Arten leben',
      'Verzeichnis gefährdeter Arten',
      'Fläche mit besonderen Schutzregeln',
    ],
    'Verbot jeder Beobachtung der Natur',
    'Artenschutz und Lebensraumschutz ergänzen sich. Ein Schutzgebiet sichert Lebensräume dauerhaft.',
    'Die Roten Listen helfen, den Schutz zu planen. Ohne Lebensräume lässt sich keine Art auf Dauer schützen.',
  ),
  kz.cloze(
    'winterquartier',
    'Ergänze das fehlende Wort.',
    'Zum Überwintern brauchen Eidechsen ein frostfreies ___ im Boden, zum Beispiel unter einem Steinhaufen.',
    [['Versteck', 'Winterquartier', 'Erdloch', 'Loch']],
    'Unter der Frostgrenze bleibt es auch im Winter über dem Gefrierpunkt.',
    'Wechselwarme Tiere überstehen Frost nur in geschützten Verstecken. Tiefe Hohlräume unter Steinen oder Totholz erfüllen diese Aufgabe.',
  ),
  kz.sort(
    'jahreslauf-eidechse',
    'Ordne den Jahreslauf einer Zauneidechse (Winterruhe zuerst).',
    [
      'Winterstarre im frostfreien Versteck',
      'Erwachen im Frühjahr und Paarung',
      'Eiablage in sonnigem Sand im Frühsommer',
      'Jungtiere schlüpfen im Spätsommer',
    ],
    'Der Jahreslauf folgt den Jahreszeiten. Nach der Winterstarre folgen Paarung und Eiablage, die Jungen schlüpfen im Spätsommer.',
    'Für jeden Abschnitt braucht die Eidechse einen passenden Platz. Dazu gehören ein Winterquartier, Sonnplätze und sandiger Boden für die Eier.',
  ),
)

// ═══ Export ══════════════════════════════════════════════════════════════════

export const BIOLOGIE_K5_NEU_ERG_A_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k5-lb1-merkmale__neu': MERKMALE,
  'bi-k5-lb1-kennzeichen__neu': KENNZEICHEN,
  'bi-k5-lb1-arbeitsweisen__neu': ARBEITSWEISEN,
  'bi-k5-lb2-fische__neu': FISCHE_UEBERBLICK,
  'bi-k5-lb2-fische-aufbau__neu': FISCHE_AUFBAU,
  'bi-k5-lb2-fische-merkmale__neu': FISCHE_MERKMALE,
  'bi-k5-lb2-fische-lebensraum__neu': FISCHE_LEBENSRAUM,
  'bi-k5-lb2-fische-schutz__neu': FISCHE_SCHUTZ,
  'bi-k5-lb3-lurche__neu': LURCHE_UEBERBLICK,
  'bi-k5-lb3-lurche-merkmale__neu': LURCHE_HAUT,
  'bi-k5-lb3-lurche-meta__neu': LURCHE_META,
  'bi-k5-lb3-lurche-fortpflanzung__neu': LURCHE_FORT,
  'bi-k5-lb3-lurche-schutz__neu': LURCHE_SCHUTZ,
  'bi-k5-lb4-kriechtiere__neu': KRIECH_UEBERBLICK,
  'bi-k5-lb4-kriechtiere-merkmale__neu': KRIECH_MERKMALE,
  'bi-k5-lb4-kriechtiere-arten__neu': KRIECH_ARTEN,
  'bi-k5-lb4-kriechtiere-fortpflanzung__neu': KRIECH_FORT,
  'bi-k5-lb4-kriechtiere-schutz__neu': KRIECH_SCHUTZ,
}
