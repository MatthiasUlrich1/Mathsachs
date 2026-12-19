/**
 * Biologie K9 (Gymnasium Sachsen) — Ergänzung B: neue, handgeschriebene Aufgaben für
 * Lernbereich 2 (Zusammenhänge im Ökosystem) und die Wahlbereiche.
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * Bilder: Plankton-Collage aus `anatomyAssets.ts` (Wikimedia Commons, Quellen in `public/anatomy/ATTRIBUTION.md`).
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
import { causeEffectTask, imageLabelSlotsTask, mixedVariants, textTask, valueTask } from './taskHelpers'
import { curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import { foodWebTask, type FoodWebTaskInput } from './foodWebTaskHelpers'
import type { Task, Topic } from './types'

type Gen = (rng: Rng) => Task

/** Werkzeugkasten je Thema: `code` = kurzer Themenname für die Identitäten. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k9:ergB:${code}:${k}`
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

/** Stützpunkte einer Referenzkurve. */
const pts = (...p: Array<[number, number]>): Array<[number, number]> => p

// ═══ lb2 Ökosystem – Überblick ═══════════════════════════════════════════════

const oe = bank('oeko', 'Wikipedia: Ökosystem', 'https://de.wikipedia.org/wiki/%C3%96kosystem')

const OEKOSYSTEM = gen(
  oe.classify(
    'abio-bio',
    'Gehört der Faktor zur unbelebten oder zur belebten Umwelt eines Waldrandes? Ordne zu.',
    ['Abiotischer Faktor', 'Biotischer Faktor'],
    [
      ['Lichtstärke', 0],
      ['Bodenfeuchte', 0],
      ['Windgeschwindigkeit', 0],
      ['Fuchsbandwurm im Darm eines Fuchses', 1],
      ['Konkurrenz um Nistplätze', 1],
      ['Wurzelpilze an Buchenwurzeln', 1],
    ],
    'Licht, Bodenfeuchte und Wind sind unbelebte Umweltfaktoren. Parasiten, Konkurrenten und Symbiosepartner sind Lebewesen und damit biotische Faktoren.',
    'Umweltfaktoren wirken auf jedes Lebewesen. Man unterscheidet Einflüsse aus der unbelebten Natur von denen, die andere Lebewesen ausüben.',
  ),
  oe.match(
    'begriffe-oeko',
    'Ordne die Fachbegriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Biotop', 'Biozönose', 'Ökosystem', 'Population'],
    [
      'Lebensraum mit seinen unbelebten Bedingungen',
      'Gesamtheit aller Lebewesen in einem Lebensraum',
      'Wirkungsgefüge aus Lebensraum und Lebensgemeinschaft',
      'Alle Individuen einer Art in einem Gebiet',
    ],
    'Gesamtheit aller Gewässer der Erde',
    'Das Biotop liefert die Bedingungen, die Biozönose besteht aus allen dort lebenden Arten. Zusammen mit ihren Wechselwirkungen bilden sie das Ökosystem.',
    'Die Ökologie beschreibt Lebewesen und ihre Umwelt mit eigenen Begriffen. Sie lassen sich nach der Größe der betrachteten Einheit ordnen.',
  ),
  oe.sort(
    'ebenen',
    'Ordne die ökologischen Ebenen vom kleinsten zum größten Bereich.',
    ['Einzelnes Lebewesen', 'Population', 'Lebensgemeinschaft', 'Ökosystem', 'Biosphäre'],
    'Ein Individuum gehört zu einer Population. Mehrere Populationen bilden eine Lebensgemeinschaft, diese zusammen mit ihrem Lebensraum ein Ökosystem, und alle Ökosysteme zusammen die Biosphäre.',
    'Ökologische Ebenen bauen aufeinander auf, ähnlich wie Zelle, Gewebe und Organ im Körper. Jede höhere Ebene hat Eigenschaften, die auf der niedrigeren fehlen.',
  ),
  oe.classify(
    'rollen-lebewesen',
    'Welche Aufgabe erfüllt das Lebewesen im Ökosystem Laubwald? Ordne zu.',
    ['Produzent', 'Konsument', 'Destruent'],
    [
      ['Rotbuche', 0],
      ['Waldmeister', 0],
      ['Reh', 1],
      ['Waldkauz', 1],
      ['Regenwurm', 2],
      ['Hallimasch (Pilz)', 2],
    ],
    'Rotbuche und Waldmeister bauen mit Licht organische Stoffe auf. Reh und Waldkauz fressen andere Lebewesen. Regenwurm und Hallimasch zersetzen tote Reste.',
    'Im Ökosystem teilt man Lebewesen nach ihrer Aufgabe im Stoffumsatz ein. Die Einteilung richtet sich danach, woher das Lebewesen seine Nährstoffe bezieht.',
  ),
  oe.text(
    'oberbegriff-erde',
    'Wie heißt der Raum, in dem überhaupt Leben auf der Erde vorkommt? Gib ein Wort ein.',
    ['Biosphäre', 'die Biosphäre'],
    'Biosphäre',
    'Alle Ökosysteme der Erde zusammen bilden die Biosphäre.',
    'Der Begriff stammt aus dem Griechischen und setzt sich aus den Wörtern für Leben und Kugel zusammen. Er wurde von dem Geologen Eduard Suess geprägt.',
  ),
  oe.cause(
    'eingriff-folge',
    'Was kann sich in einem Wald verändern, wenn ein Faktor wegfällt? Ordne die Folge zu. Eine Folge bleibt übrig.',
    [
      ['Alle Fichten sterben nach Borkenkäferbefall ab', 'Mehr Licht am Waldboden, Gräser und Sträucher breiten sich aus'],
      ['Ein trockener Sommer senkt den Grundwasserspiegel', 'Flachwurzler wie die Fichte leiden unter Wassermangel'],
      ['Ein Wolfsrudel wandert in ein Gebiet ein', 'Rehe und Hirsche halten sich vorsichtiger auf Freiflächen auf'],
    ],
    ['Die Sonne scheint dauerhaft schwächer'],
    'Wird ein Faktor verändert, wirkt das auf andere Faktoren und Lebewesen. Im Wirkungsgefüge hängt vieles zusammen.',
    'Ein Ökosystem ist ein Wirkungsgefüge, in dem sich Änderungen nach und nach auswirken. Oft sind die Folgen erst nach Jahren sichtbar.',
  ),
  oe.multi(
    'oekosysteme',
    'Welche Beispiele sind Ökosysteme? Wähle alle zutreffenden aus.',
    ['Ein Buchenwald', 'Ein Gartenteich', 'Eine Streuobstwiese', 'Ein Hochmoor'],
    ['Eine einzelne Eiche', 'Ein Fischschwarm', 'Der Magen eines Rehs'],
    'Ökosysteme enthalten Lebensraum und Lebensgemeinschaft samt Beziehungen. Eine einzelne Eiche oder ein Schwarm ist nur ein Teil davon.',
    'Ökosysteme können sehr verschieden groß sein, vom Teich bis zum Ozean. Entscheidend ist, dass Lebewesen und Umwelt als Einheit wirken.',
  ),
  oe.curve(
    'tagestemperatur',
    'Die Temperatur gehört zu den abiotischen Faktoren und beeinflusst viele Tiere und Pflanzen. Die Sonne ist die wichtigste Wärmequelle der Erdoberfläche.',
    {
      question:
        'An einem klaren Sommertag liegt die Lufttemperatur auf einer Wiese in dieser Aufgabe nachts bei etwa 10 °C und erreicht am Nachmittag etwa 26 °C. Zeichne den Temperaturverlauf über 24 Stunden.',
      xAxis: { min: 0, max: 24, step: 3, label: 'Uhrzeit in h' },
      yAxis: { min: 6, max: 30, step: 4, label: 'Lufttemperatur in °C' },
      sample: pts([0, 12], [3, 10.5], [5, 10], [8, 14], [12, 22], [15, 26], [18, 22], [21, 16], [24, 12]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 15, tol: 3.5 },
        { type: 'minimum', x: 5, tol: 4 },
      ],
      solution: 'Tief am frühen Morgen bei etwa 10 °C, Höhepunkt am Nachmittag bei etwa 26 °C, danach fällt die Kurve wieder.',
      explanation: 'Die Luft erwärmt sich über den Tag und erreicht ihren höchsten Wert am Nachmittag. In der Nacht strahlt der Boden Wärme ab, vor Sonnenaufgang ist es am kühlsten.',
    },
  ),
  oe.calc(
    'dichte-loewenzahn',
    'Auf einer Probefläche von 4 m² zählen Schüler in dieser Aufgabe 60 Löwenzahnpflanzen. Wie viele Pflanzen wachsen im Mittel auf 1 m²?',
    15,
    'Pflanzen je m²',
    '60 : 4 = 15 Pflanzen je m²',
    'Die Anzahl wird durch die Fläche geteilt: 60 : 4 = 15.',
    'Die Dichte einer Population gibt die Zahl der Individuen je Flächeneinheit an. Zur Hochrechnung zählt man auf kleinen Probeflächen mehrfach.',
  ),
  oe.mc(
    'offenes-system',
    'Warum ist ein Ökosystem auf die Sonne als Energiequelle angewiesen?',
    'Energie geht als Wärme verloren und muss ständig neu zugeführt werden.',
    [
      'Die Sonne liefert die Stoffe, aus denen alle Lebewesen bestehen.',
      'Ohne Sonne würden alle Stoffe aus dem Ökosystem verschwinden.',
      'Die Sonne wird von den Pflanzen als Nahrung gefressen.',
    ],
    'Stoffe kreisen im Ökosystem, Energie dagegen fließt hindurch und verlässt es als Wärme. Deshalb muss Licht stetig nachgeliefert werden.',
    'Stoffkreisläufe und Energiefluss unterscheiden sich grundlegend. Während Stoffe in Ökosystemen immer wieder verwendet werden, gilt das für Energie nicht.',
  ),
  oe.multi(
    'biotop-merkmale',
    'Welche Angaben beschreiben das Biotop eines Teiches? Wähle alle zutreffenden aus.',
    ['Wassertiefe von zwei Metern', 'Sauerstoffgehalt im Wasser', 'Schlammiger Untergrund'],
    ['Teichfrösche im Wasser', 'Anzahl der Wasserflöhe im Teich', 'Rohrkolben und Schilf am Ufer'],
    'Wassertiefe, Sauerstoff und Untergrund sind Bedingungen des Lebensraums. Frösche, Wasserflöhe und Rohrkolben gehören als Lebewesen zur Lebensgemeinschaft.',
    'Zum Biotop zählen alle unbelebten Bedingungen eines Lebensraums. Die dort lebenden Pflanzen und Tiere gehören dagegen zur Biozönose.',
  ),
  oe.classify(
    'beziehung-art',
    'Welche Beziehung zwischen Lebewesen liegt vor? Ordne zu.',
    ['Räuber–Beute', 'Konkurrenz', 'Symbiose'],
    [
      ['Habicht und Ringeltaube', 0],
      ['Zwei Meisenpaare suchen dieselbe Bruthöhle', 1],
      ['Flechte aus Pilz und Alge', 2],
      ['Wolf und Reh', 0],
      ['Zwei Buchen kämpfen um Licht', 1],
      ['Knöllchenbakterien an Erbsenwurzeln', 2],
    ],
    'Räuber fressen Beute, Konkurrenten beanspruchen dieselben knappen Ressourcen, und bei Symbiosen ziehen beide Partner Nutzen.',
    'Biotische Faktoren wirken über Beziehungen zwischen Arten. Sie bestimmen mit, wo und in welcher Zahl eine Art vorkommt.',
  ),
  oe.mc(
    'destruenten-rolle',
    'Welche Aufgabe haben Destruenten im Ökosystem?',
    'Sie bauen Totes zu Mineralstoffen ab, die Pflanzen aufnehmen.',
    [
      'Sie stellen mit Licht Traubenzucker für andere her.',
      'Sie jagen Pflanzenfresser und halten deren Zahl niedrig.',
      'Sie speichern Sonnenenergie dauerhaft im Boden.',
    ],
    'Ohne Zersetzer blieben Nährstoffe in toten Resten gebunden. So schließen sie den Stoffkreislauf.',
    'Streu, Kadaver und Kot werden von Bodenlebewesen schrittweise abgebaut. Ohne diese Lebewesen würde sich totes Material anhäufen.',
  ),
  oe.cloze(
    'biotop-biozoenose',
    'Ergänze die fehlenden Fachbegriffe.',
    'Ein Ökosystem besteht aus dem ___ als unbelebtem Lebensraum und der ___ als Gesamtheit aller dort lebenden Arten.',
    [['Biotop'], ['Biozönose', 'Lebensgemeinschaft']],
    'Das Biotop ist der Lebensraum, die Biozönose seine Lebensgemeinschaft.',
    'Beide Teile wirken ständig aufeinander. Pflanzen verändern zum Beispiel den Boden, in dem sie wachsen.',
  ),
  oe.food(
    'rollen-gartenteich',
    'Im Ökosystem eines Teiches übernehmen Lebewesen unterschiedliche Aufgaben. Manche bauen organische Stoffe auf, andere nehmen sie auf oder bauen sie ab.',
    {
      question: 'Welche Rolle hat jedes Lebewesen im Ökosystem Gartenteich? Ordne zu.',
      nodes: [
        { id: 'molch', label: 'Teichmolch', level: 2 },
        { id: 'bakt', label: 'Schlammbakterien', level: 0 },
        { id: 'pest', label: 'Wasserpest', level: 3 },
        { id: 'kaul', label: 'Kaulquappe', level: 1 },
        { id: 'schn', label: 'Schlammschnecke', level: 0 },
      ],
      roles: { pest: 'producer', kaul: 'consumer1', schn: 'consumer1', molch: 'consumer2', bakt: 'decomposer' },
      solution: 'Wasserpest: Produzent; Kaulquappe und Schlammschnecke: Konsument 1. Ordnung; Teichmolch: Konsument 2. Ordnung; Bakterien: Destruent.',
      explanation: 'Die Pflanze bildet organische Stoffe, Kaulquappe und Schnecke weiden Pflanzen ab, der Molch frisst kleine Tiere. Bakterien bauen Totes ab.',
    },
  ),
)

// ═══ lb2 Wald und Gewässer als Ökosysteme ════════════════════════════════════

const wa = bank('wald', 'Wikipedia: Wald', 'https://de.wikipedia.org/wiki/Wald')

const WALD_GEWAESSER = gen(
  wa.classify(
    'waldschichten',
    'In welcher Schicht des Waldes wächst die Pflanze? Ordne zu.',
    ['Baumschicht', 'Strauchschicht', 'Krautschicht', 'Moosschicht'],
    [
      ['Stieleiche', 0],
      ['Schwarzer Holunder', 1],
      ['Buschwindröschen', 2],
      ['Widertonmoos', 3],
    ],
    'Die Eiche bildet die obere Schicht, der Holunder die Sträucher darunter. Das Buschwindröschen gehört zu den Kräutern, das Moos bedeckt den Boden.',
    'Ein naturnaher Wald ist in Stockwerke gegliedert. Jede Schicht hat andere Lichtbedingungen und bietet anderen Arten Lebensraum.',
  ),
  wa.sort(
    'schichten-oben-unten',
    'Ordne die Schichten eines Laubwaldes von oben nach unten.',
    ['Baumschicht', 'Strauchschicht', 'Krautschicht', 'Moosschicht', 'Streu- und Humusschicht'],
    'Das Stockwerk reicht von den Baumkronen bis zum Boden. Je weiter unten, desto weniger Licht kommt an.',
    'Die Gliederung des Waldes ergibt sich aus den Wuchshöhen der Pflanzen. Auch der Boden besitzt eigene Schichten mit Lebewesen.',
  ),
  wa.mc(
    'fruehblueher',
    'Warum blühen Buschwindröschen und Scharbockskraut im zeitigen Frühjahr, bevor die Buchen Laub tragen?',
    'Zu dieser Zeit erreicht viel Licht den Waldboden.',
    [
      'Im Frühjahr ist der Boden besonders trocken.',
      'Die Buchen geben im Frühjahr Nährstoffe an die Krautschicht ab.',
      'Die Pflanzen brauchen im Frühjahr weniger Wasser als im Sommer.',
    ],
    'Sobald die Bäume austreiben, nimmt das Licht am Boden stark ab. Die Pflanzen müssen vorher Nährstoffe in ihren unterirdischen Speichern bilden.',
    'Viele Frühblüher überdauern den Rest des Jahres mit unterirdischen Speicherorganen. Sie bilden schon im Vorjahr die Reserven, aus denen sie im Frühjahr austreiben.',
  ),
  wa.calc(
    'licht-boden',
    'Im Freiland messen Schüler in dieser Aufgabe 80 000 Lux. Am Boden eines dichten Buchenwaldes erreichen im Sommer nur 2 % dieses Lichts den Boden. Wie viel Lux sind das?',
    1600,
    'Lux',
    '80 000 · 0,02 = 1 600 Lux',
    '2 % entsprechen 0,02. Daraus ergibt sich 80 000 · 0,02 = 1 600.',
    'Das Blätterdach fängt den größten Teil des Lichts ab. Deshalb wachsen am Boden nur Arten, die mit wenig Licht auskommen.',
  ),
  wa.classify(
    'seezonen-leben',
    'In welcher Zone eines Sees lebt der Organismus vorwiegend? Ordne zu.',
    ['Uferzone', 'Freiwasserzone', 'Tiefenzone'],
    [
      ['Schilf', 0],
      ['Teichrose', 0],
      ['Phytoplankton', 1],
      ['Wasserfloh', 1],
      ['Rote Zuckmückenlarve', 2],
      ['Schlammröhrenwurm', 2],
    ],
    'Schilf und Teichrose wurzeln im flachen Uferbereich. Plankton lebt schwebend im offenen Wasser, die Larven und Würmer wühlen im Schlamm am Grund.',
    'Ein See gliedert sich in Zonen mit unterschiedlichem Licht, Sauerstoffgehalt und Untergrund. Jede Zone bietet bestimmten Arten passende Bedingungen.',
  ),
  wa.curve(
    'seetiefe-temperatur',
    'Wasser leitet Wärme schlecht und wird vom Wind nur oberflächlich bewegt. Die Sonne erwärmt vor allem die oberste Schicht.',
    {
      question:
        'Ein See ist im Hochsommer an der Oberfläche in dieser Aufgabe etwa 21 °C warm, in 20 m Tiefe etwa 4 °C. Zeichne die Wassertemperatur in Abhängigkeit von der Tiefe.',
      xAxis: { min: 0, max: 20, step: 2, label: 'Wassertiefe in m' },
      yAxis: { min: 0, max: 24, step: 4, label: 'Wassertemperatur in °C' },
      sample: pts([0, 21], [3, 20.5], [5, 18], [7, 12], [9, 8], [12, 5.5], [20, 4]),
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 20 },
        { type: 'startsAt', y: 21, tol: 3 },
        { type: 'endsAt', y: 4, tol: 2.5 },
      ],
      solution: 'Oben etwa 21 °C, im mittleren Bereich fällt die Temperatur steil ab, unten bleibt sie bei etwa 4 °C.',
      explanation: 'Zwischen warmer Oberfläche und kaltem Tiefenwasser liegt eine Schicht mit rasch abnehmender Temperatur. Wasser mischt sich dabei kaum.',
    },
  ),
  wa.curve(
    'sauerstoff-temperatur',
    'Für Fische ist der Sauerstoffgehalt des Wassers lebenswichtig. Besonders in heißen Sommern wird er manchmal zum Problem.',
    {
      question:
        'Zeichne, wie sich die Menge des im Wasser gelösten Sauerstoffs mit der Wassertemperatur ändert. In dieser Aufgabe gilt: bei 0 °C etwa 14 mg je Liter, bei 30 °C etwa 7,5 mg je Liter.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Wassertemperatur in °C' },
      yAxis: { min: 0, max: 16, step: 2, label: 'Gelöster Sauerstoff in mg/L' },
      sample: pts([0, 14.5], [5, 12.7], [10, 11.3], [15, 10.1], [20, 9.1], [25, 8.3], [30, 7.6]),
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 30 },
        { type: 'startsAt', y: 14, tol: 2.5 },
        { type: 'endsAt', y: 7.5, tol: 2.5 },
      ],
      solution: 'Die Kurve fällt von etwa 14 mg/L bei 0 °C auf etwa 7,5 mg/L bei 30 °C.',
      explanation: 'Mit steigender Wassertemperatur löst sich weniger Sauerstoff, deshalb kann das Wasser im Sommer sauerstoffärmer sein.',
    },
  ),
  wa.mc(
    'bergbach-sauerstoff',
    'Warum enthält ein kalter, schnell fließender Bergbach meist viel Sauerstoff?',
    'Kaltes Wasser löst mehr Sauerstoff, und die Verwirbelung mischt Luft ein.',
    [
      'Im Bergbach leben besonders viele Wasserpflanzen.',
      'Das Wasser enthält dort Sauerstoff aus dem Gestein.',
      'Fließendes Wasser wird von Bakterien mit Sauerstoff angereichert.',
    ],
    'Bei Wirbeln und Stromschnellen gelangt Luft ins Wasser. Kalte Gewässer können zudem mehr Gas halten als warme.',
    'Im Oberlauf von Flüssen leben Arten, die auf sauerstoffreiches Wasser angewiesen sind. Dazu zählen zum Beispiel die Larven von Steinfliegen.',
  ),
  wa.multi(
    'bodenlebewesen',
    'Welche Lebewesen bauen im Waldboden totes Pflanzenmaterial ab? Wähle alle zutreffenden aus.',
    ['Regenwurm', 'Springschwanz', 'Pilzfäden', 'Bakterien'],
    ['Eichhörnchen', 'Buntspecht', 'Rotfuchs'],
    'Regenwürmer und Springschwänze zerkleinern Laub, Pilze und Bakterien zersetzen es weiter. Eichhörnchen, Specht und Fuchs fressen Samen oder Tiere.',
    'Die Streuschicht ist Lebensraum für viele kleine Tiere und Mikroorganismen. Sie arbeiten in Stufen: erst zerkleinern, dann chemisch abbauen.',
  ),
  wa.text(
    'streu',
    'Wie heißt die Schicht aus abgefallenen Blättern, Nadeln und Zweigen auf dem Waldboden? Gib das Wort ein.',
    ['Streu', 'Laubstreu', 'Streuschicht'],
    'Streu',
    'Diese Schicht wird als Streu bezeichnet. Aus ihr entsteht durch Abbau schließlich Humus.',
    'Jedes Jahr fallen große Mengen an organischem Material auf den Waldboden. Es wird dort von Bodenlebewesen verwertet.',
  ),
  wa.cause(
    'seezone-faktor',
    'Welcher Umweltfaktor prägt die Zone? Ordne zu. Ein Faktor bleibt übrig.',
    [
      ['Uferzone', 'Viel Licht, flaches Wasser, Wurzelpflanzen'],
      ['Freiwasserzone', 'Schwebende Algen und Kleinkrebse, Licht nimmt mit der Tiefe ab'],
      ['Tiefenzone', 'Kein Licht, Abbau von abgesunkenem Material, wenig Sauerstoff'],
    ],
    ['Starke Strömung, die alles in Richtung Mündung trägt'],
    'In der Tiefe fehlt das Licht für Fotosynthese. Der Abbau abgesunkenen Materials kann dort den Sauerstoff verbrauchen.',
    'Mit der Wassertiefe ändern sich Licht, Temperatur und Sauerstoff. Daran sind die Lebewesen der jeweiligen Zonen angepasst.',
  ),
  wa.match(
    'anpassung-gewaesser',
    'Ordne jedem Gewässerbewohner seine Anpassung zu. Eine Anpassung bleibt übrig.',
    ['Seerose', 'Wasserfloh', 'Stockente', 'Libellenlarve'],
    [
      'Luftkanäle im Blattstiel leiten Sauerstoff zu den Wurzeln im Schlamm',
      'Fein behaarte Beine filtern kleine Algen aus dem Wasser',
      'Schwimmhäute und eingefettetes Gefieder',
      'Ausklappbare Fangmaske zum Ergreifen von Beute',
    ],
    'Dicke Daunenschicht gegen Kälte in der Luft',
    'Jede Anpassung ist durch den Lebensraum Wasser begründet: Sauerstoffversorgung im Schlamm, Ernährung durch Filtern, Fortbewegung und Jagd.',
    'Lebewesen eines Ökosystems haben Merkmale, die zu ihrem Lebensraum passen. Anpassungen betreffen Körperbau, Ernährung und Fortbewegung.',
  ),
  wa.cloze(
    'humus',
    'Ergänze die fehlenden Wörter.',
    'Totes Pflanzenmaterial wird von Bodenlebewesen und Pilzen abgebaut. Dabei entsteht ___, der den Boden fruchtbar macht, und es werden ___ Stoffe frei, die Bäume wieder aufnehmen.',
    [['Humus'], ['anorganische', 'mineralische']],
    'Beim Abbau bleibt Humus übrig, und Mineralstoffe werden frei, die Wurzeln aufnehmen können.',
    'Fruchtbare Waldböden entstehen durch das Zusammenspiel vieler Bodenlebewesen. Die Nährstoffe werden dadurch immer wieder neu verfügbar.',
  ),
  wa.mc(
    'seezone-licht',
    'Warum wachsen Wasserpflanzen mit Wurzeln nur in der Uferzone eines Sees?',
    'Nur dort reicht das Licht bis zum Grund.',
    [
      'Nur dort gibt es Sauerstoff im Wasser.',
      'Nur dort ist das Wasser salzfrei.',
      'Nur dort leben Fische, die die Pflanzen düngen.',
    ],
    'Lichtmangel in der Tiefe verhindert das Wachstum grüner Pflanzen. Deshalb endet der Pflanzenbewuchs dort, wo kaum noch Licht ankommt.',
    'Wasserpflanzen betreiben Fotosynthese und brauchen dafür bestimmte Bedingungen. Trübung durch Schwebstoffe beeinflusst sie stark.',
  ),
  wa.mc(
    'wald-wasserspeicher',
    'Welche Bedeutung hat ein Laubmischwald für den Wasserhaushalt einer Landschaft?',
    'Der Boden hält Regenwasser zurück und gibt es langsam ab.',
    [
      'Er leitet Regenwasser sofort in die Flüsse ab.',
      'Er verhindert, dass Wasser in den Boden eindringt.',
      'Er erhöht den Salzgehalt des Grundwassers.',
    ],
    'Humusreicher Waldboden wirkt wie ein Schwamm. Starkregen wird abgepuffert, und die Hochwassergefahr sinkt.',
    'Wälder erfüllen mehrere Aufgaben für Mensch und Natur, zum Beispiel für die Luft und als Holzlieferant. Der Waldboden ist dabei besonders wichtig.',
  ),
)

// ═══ lb2 Stoffkreisläufe und Energiefluss ════════════════════════════════════

const sk = bank('stoff', 'Wikipedia: Kohlenstoffkreislauf', 'https://de.wikipedia.org/wiki/Kohlenstoffkreislauf')

const STOFFKREIS = gen(
  sk.sort(
    'weg-kohlenstoff',
    'Kohlenstoff wandert durch ein Ökosystem. Ordne den Weg eines Kohlenstoffatoms aus der Luft bis zurück in die Luft.',
    [
      'Kohlenstoffdioxid in der Luft',
      'Zucker in der Pflanze',
      'Körpersubstanz des Rehs',
      'Tote Reste im Boden',
      'Kohlenstoffdioxid in der Luft (erneut)',
    ],
    'Die Pflanze bindet Kohlenstoff bei der Fotosynthese. Das Reh nimmt ihn mit der Nahrung auf, nach dem Tod zersetzen Destruenten die Reste, und bei der Zellatmung gelangt Kohlenstoffdioxid zurück in die Luft.',
    'Kohlenstoff wechselt ständig zwischen Luft, Lebewesen und Boden. In jedem Abschnitt liegt er in einer anderen Verbindung vor.',
  ),
  sk.classify(
    'co2-bindung',
    'Wird bei dem Vorgang Kohlenstoffdioxid gebunden oder freigesetzt? Ordne zu.',
    ['CO₂ wird gebunden', 'CO₂ wird freigesetzt'],
    [
      ['Wachstum eines jungen Buchenwaldes', 0],
      ['Algenwachstum im Frühjahr', 0],
      ['Zellatmung eines Rehs', 1],
      ['Verbrennung von Heizöl', 1],
      ['Zersetzung von Laub durch Pilze', 1],
      ['Fotosynthese der Wasserpest', 0],
    ],
    'Grüne Pflanzen und Algen nehmen bei der Fotosynthese Kohlenstoffdioxid auf. Atmung, Zersetzung und Verbrennung setzen es wieder frei.',
    'Im Kohlenstoffkreislauf stehen Prozesse der Aufnahme solchen der Abgabe gegenüber. Beide laufen gleichzeitig in jedem Ökosystem ab.',
  ),
  sk.calc(
    'wald-bindung',
    'Ein Waldstück bindet in dieser Aufgabe 10 Tonnen Kohlenstoffdioxid je Hektar und Jahr. Wie viele Tonnen bindet ein Wald von 25 Hektar in einem Jahr?',
    250,
    't',
    '10 t · 25 = 250 t',
    'Die Bindung je Hektar wird mit der Fläche malgenommen: 10 · 25 = 250.',
    'Wälder nehmen über das Wachstum von Holz und Blättern Kohlenstoff auf. Wie viel das ist, hängt von Baumart, Alter und Standort ab.',
  ),
  sk.mc(
    'zehn-prozent-kette',
    'Warum bestehen Nahrungsketten in der Regel nur aus drei bis fünf Gliedern?',
    'Bei jeder Stufe geht ein großer Teil der Energie ungenutzt oder als Wärme verloren.',
    [
      'Die Lebewesen höherer Stufen sind immer kleiner als die der unteren.',
      'Die Pflanzen können nur eine begrenzte Zahl an Tieren ernähren, weil sie nicht wachsen.',
      'Raubtiere fressen sich gegenseitig auf.',
    ],
    'Nur ein kleiner Teil der aufgenommenen Energie wird in Körpersubstanz eingebaut. Der Rest dient dem Betrieb der Zellen und geht als Wärme verloren.',
    'Die längsten Nahrungsketten an Land haben selten mehr als fünf Glieder. Im Meer sind die Ketten etwas länger.',
  ),
  sk.calc(
    'energiepyramide-k2',
    'Gras speichert in dieser Aufgabe 20 000 kJ je Quadratmeter und Jahr. Auf jeder Stufe werden nur etwa 10 % an die nächste weitergegeben. Wie viel kJ erreichen die Konsumenten 2. Ordnung (Gras → Hase → Fuchs)?',
    200,
    'kJ',
    '20 000 → 2 000 (Hase) → 200 (Fuchs)',
    'Erst 10 % von 20 000 = 2 000 kJ beim Hasen, dann 10 % davon = 200 kJ beim Fuchs.',
    'Die Zehn-Prozent-Regel ist eine grobe Faustregel. In Wirklichkeit liegen die Werte je nach Tiergruppe zwischen etwa 5 % und 20 %.',
  ),
  sk.calc(
    'rueckrechnung-energie',
    'Ein Greifvogel (Konsument 3. Ordnung) nimmt in dieser Aufgabe eine Energiemenge von 100 kJ aus seiner Nahrung in Körpersubstanz auf. Wie viel kJ mussten die Produzenten am Anfang der Kette gebildet haben, wenn je Stufe nur 10 % weitergegeben werden?',
    100000,
    'kJ',
    '100 · 10 · 10 · 10 = 100 000 kJ',
    'Für jede der drei Stufen muss die zehnfache Menge der nächsten vorhanden sein: 100 · 10³ = 100 000.',
    'Die Energie nimmt von Stufe zu Stufe um etwa eine Zehnerpotenz ab. Daher bilden Pflanzen in einer Pyramide die breiteste Schicht.',
  ),
  sk.cause(
    'energieverlust',
    'Auf welchem Weg geht Energie in der Nahrungskette verloren? Ordne zu. Ein Weg bleibt übrig.',
    [
      ['Zellatmung der Tiere', 'Betriebsenergie wird zum Teil als Wärme abgegeben'],
      ['Unverdauliche Anteile wie Haare oder Knochen', 'Sie werden nicht gefressen oder nicht verdaut'],
      ['Ausscheidungen', 'Energie bleibt in Kot gebunden und geht den Destruenten zu'],
    ],
    ['Die Pflanze verbraucht beim Wachsen Sonnenenergie nicht'],
    'Von der aufgenommenen Nahrung wird nur ein Teil Körpersubstanz. Der Rest dient der Bewegung, dem Betrieb der Organe und der Wärmebildung.',
    'Verluste treten auf jeder Stufe der Nahrungskette auf. Ein Teil der Energie wird in der Wärme abgeführt und kann nicht wieder genutzt werden.',
  ),
  sk.classify(
    'stoff-energie',
    'Gilt die Aussage für den Stoffkreislauf oder für den Energiefluss? Ordne zu.',
    ['Stoffkreislauf', 'Energiefluss'],
    [
      ['Kohlenstoffatome werden immer wieder genutzt', 0],
      ['Wärme verlässt das Ökosystem', 1],
      ['Destruenten stellen Mineralstoffe für Pflanzen bereit', 0],
      ['Sonnenlicht muss ständig neu eintreffen', 1],
      ['Aus Abfällen entstehen wieder Baustoffe der Pflanzen', 0],
      ['Nutzbare Menge sinkt von Stufe zu Stufe', 1],
    ],
    'Stoffe bleiben im Ökosystem erhalten und werden wiederverwendet. Energie wird dagegen in Form von Wärme abgegeben und nicht erneut genutzt.',
    'Beide Begriffe gehören zu den Grundlagen der Ökosystemlehre. Sie beschreiben, was in Lebensgemeinschaften mit Materie und was mit Energie geschieht.',
  ),
  sk.curve(
    'tagesgang-co2',
    'Blätter nehmen Kohlenstoffdioxid durch Spaltöffnungen auf. Die Menge hängt von Licht und Tageszeit ab.',
    {
      question:
        'Ein Blatt nimmt in dieser Aufgabe um 12 Uhr etwa 8 Einheiten CO₂ je Stunde mehr auf, als es abgibt. In der Nacht gibt es etwa 1 Einheit ab (negativer Wert). Zeichne den Verlauf der Netto-Aufnahme über 24 Stunden.',
      xAxis: { min: 0, max: 24, step: 3, label: 'Uhrzeit in h' },
      yAxis: { min: -2, max: 10, step: 2, label: 'Netto-CO₂-Aufnahme je h' },
      sample: pts([0, -1], [4, -1], [6, 0], [8, 4], [12, 8], [16, 5], [19, 0], [21, -1], [24, -1]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 12, tol: 3 },
        { type: 'startsAt', y: -1, tol: 1.5 },
        { type: 'endsAt', y: -1, tol: 1.5 },
      ],
      solution: 'Nachts etwa −1, nach Sonnenaufgang steigt die Kurve auf etwa 8 am Mittag und fällt abends wieder auf etwa −1.',
      explanation: 'Mit zunehmendem Licht steigt die Fotosynthese und übertrifft die Atmung. Nachts bleibt nur die Atmung, daher ist die Bilanz negativ.',
    },
  ),
  sk.multi(
    'kohlenstoffspeicher',
    'Welche Speicher enthalten viel gebundenen Kohlenstoff? Wähle alle zutreffenden aus.',
    ['Holz in Wäldern', 'Erdöl und Kohle', 'Kalkschalen von Meerestieren', 'Humus im Boden'],
    ['Sauerstoff in der Luft', 'Windkraftanlagen', 'Sonnenlicht'],
    'In Holz, Humus, fossilen Brennstoffen und Kalk ist Kohlenstoff über kurze oder sehr lange Zeit festgelegt. Sauerstoff, Wind und Licht enthalten keinen Kohlenstoff.',
    'Kohlenstoff liegt in verschiedenen Speichern vor, die ihn unterschiedlich lange festhalten. Fossile Brennstoffe entstanden über Millionen von Jahren aus Lebewesen.',
  ),
  sk.match(
    'speicher-beschreibung',
    'Ordne jedem Kohlenstoffspeicher die passende Beschreibung zu. Eine Beschreibung bleibt übrig.',
    ['Atmosphäre', 'Biomasse', 'Fossile Lagerstätten', 'Ozean'],
    [
      'Kohlenstoff liegt als Gas vor und verteilt sich weltweit',
      'Kohlenstoff steckt in Körpern von Lebewesen, etwa in Holz',
      'Kohlenstoff stammt von Lebewesen früherer Erdzeitalter',
      'Kohlenstoff ist im Wasser gelöst oder in Kalkschalen festgelegt',
    ],
    'Kohlenstoff ist nur in Nahrungsmitteln enthalten',
    'Die Atmosphäre ist ein kleiner, aber sehr wichtiger Speicher. Der größte Teil des Kohlenstoffs liegt in Gesteinen und im Meer.',
    'Zwischen den Speichern findet ein ständiger Austausch statt. Die Geschwindigkeit des Austauschs unterscheidet sich stark.',
  ),
  sk.calc(
    'pkw-co2',
    'Ein Pkw stößt in dieser Aufgabe 120 g Kohlenstoffdioxid je gefahrenen Kilometer aus. Wie viel Kilogramm CO₂ entstehen auf einer Fahrt von 50 km?',
    6,
    'kg',
    '120 g · 50 = 6 000 g = 6 kg',
    '120 g mal 50 sind 6 000 g, das entspricht 6 kg.',
    'Beim Verbrennen von Benzin oder Diesel wird Kohlenstoff aus fossilen Speichern als Kohlenstoffdioxid freigesetzt. Er stammt aus Lagerstätten, die sonst nicht am Kreislauf beteiligt wären.',
  ),
  sk.cloze(
    'gleichung',
    'Ergänze die fehlenden Begriffe.',
    'Bei der ___ bauen Pflanzen mit Lichtenergie aus Kohlenstoffdioxid und Wasser Traubenzucker auf. Bei der ___ geben Lebewesen Energie frei und setzen wieder Kohlenstoffdioxid frei.',
    [['Fotosynthese', 'Photosynthese'], ['Zellatmung', 'Atmung', 'Dissimilation']],
    'Fotosynthese und Zellatmung sind entgegengesetzte Stoffwechselvorgänge, die den Kohlenstoffkreislauf antreiben.',
    'Der eine Vorgang baut energiereiche Stoffe auf und speichert Lichtenergie. Der andere baut sie ab und stellt Energie für die Zellen bereit.',
  ),
  sk.mc(
    'wald-holz-heizen',
    'Ein Haushalt verheizt Holz aus nachhaltiger Forstwirtschaft. Wie lässt sich die CO₂-Bilanz richtig beschreiben?',
    'Es wird so viel CO₂ frei, wie die Bäume zuvor aufnahmen.',
    [
      'Es entsteht gar kein Kohlenstoffdioxid.',
      'Es wird zusätzlich Kohlenstoff aus fossilen Speichern freigesetzt.',
      'Holz verbrennt ohne Kohlenstoffverbindungen.',
    ],
    'Der Kohlenstoff im Holz stammt aus der Luft und wird wieder dorthin abgegeben. Neue Bäume können ihn erneut binden.',
    'Nachwachsende Rohstoffe sind in den Kreislauf eingebunden. Bei fossilen Brennstoffen wird dagegen Kohlenstoff freigesetzt, der Millionen Jahre festgelegt war.',
  ),
  sk.text(
    'kreislauf-zersetzer',
    'Wie heißen die Lebewesen, die tote Pflanzen und Tiere abbauen und dabei Kohlenstoffdioxid freisetzen? Gib den Fachbegriff im Plural ein.',
    ['Destruenten', 'Zersetzer', 'Reduzenten'],
    'Destruenten',
    'Pilze, Bakterien und viele Bodentiere werden Destruenten oder Zersetzer genannt.',
    'Ihre Arbeit ist die Voraussetzung dafür, dass Nährstoffe wieder von Pflanzen aufgenommen werden können. Ohne sie würde sich totes Material anhäufen.',
  ),
)

// ═══ lb2 Stickstoffkreislauf (Klasse 9, vereinfacht) ═════════════════════════

const st = bank('stick', 'Wikipedia: Stickstoffkreislauf', 'https://de.wikipedia.org/wiki/Stickstoffkreislauf')

const STICKSTOFF = gen(
  st.calc(
    'luft-anteil',
    'Stickstoff ist der häufigste Bestandteil der Luft. Wie viel Prozent der Luft bestehen etwa aus Stickstoff? Gib die gerundete ganze Zahl an.',
    78,
    '%',
    'etwa 78 %',
    'Die Luft besteht zu etwa 78 % aus Stickstoff, zu etwa 21 % aus Sauerstoff und zu einem kleinen Rest aus anderen Gasen.',
    'Das Gas ist farb- und geruchlos. Es ist sehr reaktionsträge, daher können die meisten Lebewesen es nicht direkt verwerten.',
  ),
  st.mc(
    'pflanze-aufnahme',
    'In welcher Form nehmen Pflanzen Stickstoff hauptsächlich über die Wurzeln auf?',
    'Als gelöste Salze wie Nitrat und Ammonium',
    [
      'Als Stickstoffgas aus der Luft',
      'Als Traubenzucker aus dem Boden',
      'Als Eiweiße aus abgestorbenen Wurzeln',
    ],
    'Die Wurzeln nehmen mit dem Wasser gelöste Stickstoffverbindungen auf. Aus ihnen bauen die Pflanzen Eiweiße.',
    'Die meisten Pflanzen sind auf Stickstoffverbindungen im Boden angewiesen. Das Gas aus der Luft können sie nicht verwenden.',
  ),
  st.classify(
    'knoellchen-pflanzen',
    'Lebt die Pflanze in Symbiose mit Knöllchenbakterien oder nicht? Ordne zu.',
    ['Mit Knöllchenbakterien', 'Ohne Knöllchenbakterien'],
    [
      ['Erbse', 0],
      ['Rotklee', 0],
      ['Lupine', 0],
      ['Weizen', 1],
      ['Kartoffel', 1],
      ['Mais', 1],
    ],
    'Erbse, Klee und Lupine gehören zu den Schmetterlingsblütlern und bilden Wurzelknöllchen. Getreide, Kartoffel und Mais nutzen Stickstoff aus dem Boden.',
    'Knöllchenbakterien leben in kleinen Verdickungen an den Wurzeln bestimmter Pflanzen. Die Pflanze versorgt sie mit Zucker.',
  ),
  st.sort(
    'weg-stickstoff',
    'Ordne den vereinfachten Weg des Stickstoffs von der Luft bis zurück in den Boden.',
    [
      'Stickstoffgas in der Luft',
      'Stickstoffverbindung im Boden',
      'Eiweiße in der Pflanze',
      'Eiweiße im Pflanzenfresser',
      'Tote Reste, durch Destruenten abgebaut',
    ],
    'Knöllchenbakterien und Bodenbakterien überführen das Gas in Verbindungen. Die Pflanze baut Eiweiße auf, der Pflanzenfresser nimmt sie auf, und die Destruenten bauen am Ende alles wieder zu Mineralstoffen ab.',
    'Stickstoff ist ein wichtiger Baustoff von Eiweißen. Er wird in Ökosystemen wiederverwendet.',
  ),
  st.cause(
    'bakterien-rolle',
    'Welche Rolle spielen diese Lebewesen im Stickstoffkreislauf? Ordne zu. Eine Rolle bleibt übrig.',
    [
      ['Knöllchenbakterien', 'Machen Stickstoff aus der Luft für die Pflanze verfügbar'],
      ['Pflanzen', 'Bauen aus Nitrat Eiweiße auf'],
      ['Destruenten', 'Bauen Eiweiße toter Lebewesen wieder zu Mineralstoffen ab'],
    ],
    ['Bilden Sauerstoff aus Stickstoff'],
    'Die Bakterien erhalten von der Pflanze Zucker, die Pflanze von den Bakterien nutzbare Stickstoffverbindungen. Pflanzen bilden aus Nitrat Aminosäuren und Eiweiße.',
    'Mehrere Gruppen von Lebewesen teilen sich die Arbeit im Kreislauf. Fehlt eine Gruppe, stockt der Kreislauf.',
  ),
  st.multi(
    'stickstoff-bedarf',
    'Wofür benötigen Pflanzen Stickstoff? Wähle alle zutreffenden aus.',
    ['Aufbau von Eiweißen', 'Bildung von Chlorophyll', 'Bausteine des Erbguts'],
    ['Bildung von Traubenzucker allein', 'Bildung von Wasser', 'Aufbau von Zellulose'],
    'Eiweiße, Blattgrün und Nukleinsäuren enthalten Stickstoff. Traubenzucker und Zellulose bestehen nur aus Kohlenstoff, Wasserstoff und Sauerstoff.',
    'Stickstoffmangel zeigt sich bei Pflanzen oft an gelblichen Blättern und schwachem Wachstum. Deshalb gehört dieser Nährstoff zu den wichtigsten Düngerbestandteilen.',
  ),
  st.calc(
    'dunger-prozent',
    'Ein Mineraldünger enthält in dieser Aufgabe 12 % Stickstoff. Wie viel Kilogramm Stickstoff stecken in einem Sack mit 50 kg Dünger?',
    6,
    'kg',
    '50 kg · 0,12 = 6 kg',
    '12 % von 50 kg sind 0,12 · 50 = 6 kg.',
    'Auf Düngersäcken steht der Anteil der Pflanzennährstoffe. Daran erkennt man, wie viel davon wirklich als Stickstoff zugeführt wird.',
  ),
  st.calc(
    'dunger-feld',
    'Ein Landwirt düngt in dieser Aufgabe 2 Hektar Weizen mit 80 kg Stickstoff je Hektar. Wie viel kg Stickstoff bringt er insgesamt aus?',
    160,
    'kg',
    '80 kg · 2 = 160 kg',
    'Die Menge je Hektar wird mit der Fläche malgenommen: 80 · 2 = 160.',
    'Die Düngermenge richtet sich nach Bedarf der Pflanzen und der Menge im Boden. Zu große Mengen belasten die Umwelt.',
  ),
  st.curve(
    'ertrag-duengung',
    'Pflanzen brauchen Stickstoff zum Wachstum, aber auch Licht, Wasser und andere Nährstoffe. Landwirte ermitteln die günstige Düngermenge durch Versuche.',
    {
      question:
        'In einem Versuch liegt der Weizenertrag in dieser Aufgabe ohne Stickstoffdüngung bei etwa 35 dt je Hektar und erreicht höchstens etwa 80 dt je Hektar. Zeichne den Ertrag in Abhängigkeit von der Stickstoffgabe.',
      xAxis: { min: 0, max: 200, step: 40, label: 'Stickstoffgabe in kg/ha' },
      yAxis: { min: 20, max: 100, step: 20, label: 'Ertrag in dt/ha' },
      sample: pts([0, 35], [40, 56], [80, 70], [120, 77], [160, 80], [200, 80]),
      features: [
        { type: 'startsAt', y: 35, tol: 8 },
        { type: 'approaches', y: 80, tol: 8, from: 140 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 120 },
      ],
      solution: 'Die Kurve steigt anfangs steil von etwa 35 und flacht dann bei etwa 80 ab.',
      explanation: 'Zusätzlicher Dünger nützt immer weniger, bis ein Höchstwert erreicht ist. Mehr Dünger wird dann unnötig und belastet die Umwelt.',
    },
  ),
  st.cause(
    'ueberduengung',
    'Welche Folge kann zu viel Dünger auf dem Feld haben? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Nitrat wird mit Regen in tiefere Bodenschichten gespült', 'Das Grundwasser kann belastet werden'],
      ['Dünger gelangt vom Acker in einen Bach', 'Algen wachsen stark, das Gewässer kippt um'],
      ['Gülle wird auf gefrorenem Boden ausgebracht', 'Stoffe fließen oberirdisch ab'],
    ],
    ['Der Boden erhält weniger Wasser'],
    'Nicht aufgenommenes Nitrat ist gut wasserlöslich und wird leicht ausgewaschen. Überschüsse gelangen so in die Umwelt.',
    'Eine zu hohe Düngung schadet auch den Gewässern. Deshalb gibt es gesetzliche Regeln, wann und wie viel gedüngt werden darf.',
  ),
  st.mc(
    'gruenduengung',
    'Ein Landwirt sät nach der Getreideernte Lupinen und pflügt sie später unter. Welchen Zweck hat das?',
    'Der Boden wird mit Stickstoff angereichert.',
    [
      'Die Lupinen entziehen dem Boden alle Mineralstoffe.',
      'Die Lupinen vertreiben die Regenwürmer aus dem Boden.',
      'Die Lupinen binden das Wasser im Boden dauerhaft.',
    ],
    'Die Pflanzen bilden mithilfe ihrer Wurzelbakterien Stickstoffverbindungen. Nach dem Unterpflügen werden sie von Destruenten abgebaut und stehen der nächsten Kultur zur Verfügung.',
    'Gründüngung ist eine Methode des ökologischen Landbaus. Sie ersetzt teilweise den Einsatz von Mineraldünger.',
  ),
  st.match(
    'stoffe',
    'Ordne jeden Begriff der passenden Erklärung zu. Eine Erklärung bleibt übrig.',
    ['Stickstoffgas', 'Nitrat', 'Eiweiß', 'Gülle'],
    [
      'Hauptbestandteil der Luft, für Pflanzen nicht direkt nutzbar',
      'Gelöstes Salz, das Wurzeln aufnehmen',
      'Lebenswichtiger Baustoff, enthält Stickstoff',
      'Tierische Ausscheidungen, die als Dünger dienen',
    ],
    'Gas, das Pflanzen aus der Luft aufnehmen und verbrennen',
    'Die vier Begriffe stehen für verschiedene Stufen des Kreislaufs. Sie beschreiben, in welcher Form Stickstoff vorliegt.',
    'Von der Form des Stickstoffs hängt ab, ob ein Lebewesen ihn nutzen kann. Lebewesen brauchen gebundenen Stickstoff.',
  ),
  st.classify(
    'zufuhr-entzug',
    'Erhöht der Vorgang die Stickstoffmenge im Boden oder verringert er sie? Ordne zu.',
    ['Mehr Stickstoff im Boden', 'Weniger Stickstoff im Boden'],
    [
      ['Anbau von Klee', 0],
      ['Düngung mit Kompost', 0],
      ['Zersetzung toter Tiere', 0],
      ['Ernte und Abtransport von Weizen', 1],
      ['Auswaschung durch starken Regen', 1],
      ['Dauerhafter Maisanbau ohne Dünger', 1],
    ],
    'Klee, Kompost und Zersetzer liefern Stickstoff nach. Ernte, Auswaschung und einseitige Nutzung entziehen ihn dem Boden.',
    'Im Boden stehen Zufuhr und Entzug von Stickstoff im Gleichgewicht, solange der Mensch nicht stark eingreift. Landwirte gleichen Entzug durch die Ernte gezielt aus.',
  ),
  st.cloze(
    'symbiose-luecke',
    'Ergänze die fehlenden Wörter.',
    'Knöllchenbakterien leben an den Wurzeln von Erbsen und Klee in einer ___ . Sie liefern der Pflanze Stickstoffverbindungen und erhalten von ihr ___ .',
    [['Symbiose', 'Lebensgemeinschaft'], ['Zucker', 'Traubenzucker', 'Nährstoffe']],
    'Beide Partner haben Vorteile: Die Bakterien bekommen Zucker, die Pflanze nutzbaren Stickstoff.',
    'In der Ökologie gibt es viele Beziehungen zwischen Arten. Man unterscheidet sie danach, wer Nutzen und wer Schaden davon hat.',
  ),
  st.text(
    'bakterien-name',
    'Wie heißen die Bakterien, die an den Wurzeln von Erbsen und Klee kleine Verdickungen bilden? Gib den Begriff ein.',
    ['Knöllchenbakterien', 'Knöllchenbakterium', 'Rhizobien'],
    'Knöllchenbakterien',
    'Die Verdickungen an den Wurzeln werden nach ihrer Form benannt, die Bakterien darin heißen Knöllchenbakterien.',
    'Die Wurzelknöllchen sind kleine Gebilde, in denen die Bakterien geschützt leben. Die Pflanze versorgt sie dort mit Nährstoffen.',
  ),
)

// ═══ lb2 Nahrungsketten und -netze ═══════════════════════════════════════════

const nk = bank('nahr', 'Wikipedia: Nahrungskette', 'https://de.wikipedia.org/wiki/Nahrungskette')

const NAHRUNGSKETTE = gen(
  nk.food(
    'kette-wiese',
    'Eine Nahrungskette zeigt, wie Stoffe und Energie von Lebewesen zu Lebewesen weitergegeben werden. Der Pfeil zeigt zum Fresser.',
    {
      question: 'Zeichne die Nahrungskette einer Wiese mit diesen vier Lebewesen.',
      variant: 'chain',
      nodes: [
        { id: 'gras', label: 'Wiesenschwingel' },
        { id: 'grille', label: 'Feldgrille' },
        { id: 'eidechse', label: 'Zauneidechse' },
        { id: 'bussard', label: 'Mäusebussard' },
      ],
      solution: 'Wiesenschwingel → Feldgrille → Zauneidechse → Mäusebussard',
      explanation: 'Die Grille frisst Gras, die Eidechse jagt Grillen und der Bussard erbeutet gelegentlich Eidechsen. Pfeile zeigen vom Gefressenen zum Fresser.',
    },
  ),
  nk.food(
    'kette-see',
    'Im See beginnt die Nahrungskette meist mit winzigen Algen, die im Wasser schweben und Fotosynthese betreiben. Von ihnen hängen Kleinkrebse, Fische und Fischfresser ab.',
    {
      question: 'Zeichne die Nahrungskette im Freiwasser eines Sees.',
      variant: 'chain',
      nodes: [
        { id: 'phyto', label: 'Grünalgen' },
        { id: 'floh', label: 'Wasserfloh' },
        { id: 'ukelei', label: 'Ukelei' },
        { id: 'hecht', label: 'Hecht' },
      ],
      solution: 'Grünalgen → Wasserfloh → Ukelei → Hecht',
      explanation: 'Der Wasserfloh filtert Algen, der Ukelei frisst kleine Krebse und der Hecht jagt Fische.',
    },
  ),
  nk.food(
    'netz-see',
    'Die meisten Tiere haben mehr als eine Nahrungsquelle. Mehrere verzweigte Nahrungsketten bilden ein Nahrungsnetz.',
    {
      question: 'Zeichne das Nahrungsnetz eines Teiches: Wer wird von wem gefressen?',
      nodes: [
        { id: 'alge', label: 'Fadenalgen', level: 0, col: 0.6 },
        { id: 'pest', label: 'Wasserpest', level: 0, col: 3.4 },
        { id: 'floh', label: 'Wasserfloh', level: 1, col: 0.6 },
        { id: 'schn', label: 'Schnecke', level: 1, col: 3.4 },
        { id: 'rotauge', label: 'Rotauge', level: 2, col: 2 },
        { id: 'hecht', label: 'Hecht', level: 3, col: 0.8 },
        { id: 'reiher', label: 'Graureiher', level: 3, col: 3.2 },
      ],
      edges: [
        ['alge', 'floh'],
        ['pest', 'schn'],
        ['floh', 'rotauge'],
        ['schn', 'rotauge'],
        ['rotauge', 'hecht'],
        ['rotauge', 'reiher'],
      ],
      optionalEdges: [['alge', 'schn']],
      givenEdges: [['floh', 'rotauge']],
      solution:
        'Fadenalgen → Wasserfloh; Wasserpest → Schnecke; Wasserfloh → Rotauge; Schnecke → Rotauge; Rotauge → Hecht; Rotauge → Graureiher',
      explanation: 'Das Rotauge ernährt sich von Wasserflöhen und Schnecken und wird selbst von Hecht und Reiher gefressen.',
    },
  ),
  nk.food(
    'netz-wiese',
    'In einem Nahrungsnetz kann ein Lebewesen mehrere Nahrungsquellen haben und von mehreren Fressfeinden bedroht sein. Dadurch ist das Netz gegen den Ausfall einzelner Arten etwas unempfindlicher als eine einzelne Kette.',
    {
      question: 'Zeichne das Nahrungsnetz einer Wiese.',
      nodes: [
        { id: 'gras', label: 'Gräser', level: 0, col: 0.6 },
        { id: 'klee', label: 'Rotklee', level: 0, col: 3.4 },
        { id: 'hase', label: 'Feldhase', level: 1, col: 3.4 },
        { id: 'maus', label: 'Feldmaus', level: 1, col: 0.6 },
        { id: 'fuchs', label: 'Rotfuchs', level: 2, col: 3.4 },
        { id: 'bussard', label: 'Mäusebussard', level: 2, col: 0.6 },
      ],
      edges: [
        ['gras', 'hase'],
        ['klee', 'hase'],
        ['gras', 'maus'],
        ['hase', 'fuchs'],
        ['maus', 'fuchs'],
        ['maus', 'bussard'],
      ],
      givenEdges: [['maus', 'bussard']],
      solution: 'Gräser → Feldhase; Rotklee → Feldhase; Gräser → Feldmaus; Feldhase → Rotfuchs; Feldmaus → Rotfuchs; Feldmaus → Mäusebussard',
      explanation: 'Hase und Maus fressen Pflanzen. Der Fuchs jagt beide, der Bussard hauptsächlich Mäuse.',
    },
  ),
  nk.food(
    'rollen-see',
    'Produzenten bauen aus anorganischen Stoffen organische Stoffe auf. Konsumenten nehmen organische Stoffe auf, Destruenten bauen sie wieder zu anorganischen Stoffen ab.',
    {
      question: 'Welche Rolle hat jedes Lebewesen im Nahrungsnetz eines Sees? Ordne zu.',
      nodes: [
        { id: 'hecht', label: 'Hecht', level: 0 },
        { id: 'bakt', label: 'Schlammbakterien', level: 2 },
        { id: 'phyto', label: 'Grünalgen', level: 3 },
        { id: 'muschel', label: 'Teichmuschel', level: 1 },
        { id: 'rotauge', label: 'Rotauge', level: 3 },
        { id: 'floh', label: 'Wasserfloh', level: 0 },
      ],
      roles: {
        phyto: 'producer',
        muschel: 'consumer1',
        floh: 'consumer1',
        rotauge: 'consumer2',
        hecht: 'consumer3',
        bakt: 'decomposer',
      },
      solution:
        'Grünalgen: Produzent; Teichmuschel und Wasserfloh: Konsument 1. Ordnung; Rotauge: Konsument 2. Ordnung; Hecht: Konsument 3. Ordnung; Schlammbakterien: Destruent.',
      explanation: 'Filtrierer fressen Algen, das Rotauge frisst sie, der Hecht frisst das Rotauge. Bakterien bauen tote Reste ab.',
    },
  ),
  nk.food(
    'rollen-wald',
    'Konsumenten werden nach der Zahl der Stufen eingeteilt, die zwischen ihnen und den Pflanzen liegen. Destruenten bauen Totes ab.',
    {
      question: 'Welche Rolle hat jedes Lebewesen eines Waldes im Nahrungsnetz? Ordne zu.',
      nodes: [
        { id: 'uhu', label: 'Uhu', level: 1 },
        { id: 'regen', label: 'Regenwurm', level: 0 },
        { id: 'schn', label: 'Weinbergschnecke', level: 2 },
        { id: 'igel', label: 'Igel', level: 3 },
        { id: 'meister', label: 'Waldmeister', level: 1 },
        { id: 'pilz', label: 'Hallimasch', level: 3 },
      ],
      roles: {
        meister: 'producer',
        schn: 'consumer1',
        igel: 'consumer2',
        uhu: 'consumer3',
        regen: 'decomposer',
        pilz: 'decomposer',
      },
      solution:
        'Waldmeister: Produzent; Weinbergschnecke: Konsument 1. Ordnung; Igel: Konsument 2. Ordnung; Uhu: Konsument 3. Ordnung; Regenwurm und Hallimasch: Destruent.',
      explanation: 'Die Schnecke frisst Pflanzen, der Igel frisst Schnecken, der Uhu erbeutet auch Igel. Regenwurm und Pilz setzen Totes um.',
    },
  ),
  nk.calc(
    'pyramide-weidegang',
    'Auf einer Weide nehmen die Pflanzen in dieser Aufgabe 40 000 kJ je Quadratmeter und Jahr in Biomasse auf. Pro Stufe werden nur 10 % weitergegeben. Wie viel kJ stehen den Rindern (Konsumenten 1. Ordnung) zur Verfügung?',
    4000,
    'kJ',
    '40 000 · 0,1 = 4 000 kJ',
    '10 % von 40 000 sind 4 000.',
    'Pflanzen sind die Grundlage jeder Pyramide. Rinder als Pflanzenfresser stehen direkt über ihnen und können nur einen Teil der Pflanzenenergie nutzen.',
  ),
  nk.calc(
    'biomasse-fisch',
    'Ein Hecht soll um 1 kg an Körpermasse zunehmen. In dieser Aufgabe werden dafür auf jeder Stufe etwa 10 kg der Nahrung benötigt (Algen → Wasserfloh → Rotauge → Hecht). Wie viel kg Algen werden insgesamt benötigt?',
    1000,
    'kg',
    '1 kg · 10 · 10 · 10 = 1 000 kg',
    'Auf jeder der drei Stufen verzehnfacht sich die benötigte Masse.',
    'Biomasse ist die Masse aller Lebewesen einer Stufe. Sie nimmt in Nahrungsketten von unten nach oben stark ab.',
  ),
  nk.mc(
    'pyramide-form',
    'Warum hat eine Energiepyramide die Form einer Pyramide?',
    'Jede Stufe erhält nur einen Teil der Energie der darunterliegenden Stufe.',
    [
      'Die Tiere höherer Stufen sind immer zahlreicher.',
      'Nur Pflanzen nehmen Energie auf.',
      'Raubtiere benötigen weniger Energie als Pflanzenfresser, haben aber mehr Nachkommen.',
    ],
    'Die Breite der Stufen steht für die Energiemenge. Nach oben wird sie schmaler, weil unterwegs viel verloren geht.',
    'Pyramiden lassen sich für Energie, Biomasse oder Individuenzahl zeichnen. Meist werden sie nach oben schmaler.',
  ),
  nk.classify(
    'ernaehrungstypen',
    'Wie ernährt sich das Tier hauptsächlich? Ordne zu.',
    ['Pflanzenfresser', 'Fleischfresser', 'Allesfresser', 'Zersetzer'],
    [
      ['Rothirsch', 0],
      ['Hermelin', 1],
      ['Wildschwein', 2],
      ['Kompostwurm', 3],
    ],
    'Der Hirsch frisst Pflanzenteile, das Hermelin jagt Kleintiere. Wildschweine nehmen Pflanzen und Tiere auf, Kompostwürmer verwerten Abgestorbenes.',
    'Die Ernährungsweise bestimmt die Stellung eines Tieres in der Nahrungskette. Allesfresser können mehrere Stufen besetzen.',
  ),
  nk.cause(
    'stoerung-netz',
    'Was kann sich ändern, wenn ein Glied eines Nahrungsnetzes ausfällt? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die Hechte eines Teiches werden stark befischt', 'Die Rotaugen nehmen zahlenmäßig zu'],
      ['Es gibt mehr Rotaugen', 'Die Wasserflöhe werden stärker dezimiert'],
      ['Die Wasserflöhe werden seltener', 'Die Algen können sich stärker vermehren'],
    ],
    ['Der Teich trocknet sofort aus'],
    'Der Ausfall eines Fressfeindes entlastet seine Beute. Deren Nahrung wird dadurch stärker genutzt, und die Wirkung setzt sich durch das Netz fort.',
    'Nahrungsnetze sind eng verbunden. Eingriffe an einer Stelle wirken sich oft weit entfernt aus.',
  ),
  nk.sort(
    'kette-sortieren',
    'Ordne die Lebewesen so, wie Stoffe und Energie in der Nahrungskette weitergegeben werden.',
    ['Wasserpest', 'Posthornschnecke', 'Rotfeder', 'Zander'],
    'Die Schnecke frisst Wasserpflanzen, die Rotfeder frisst die Schnecke, der Zander erbeutet kleinere Fische.',
    'Die Reihenfolge einer Nahrungskette entspricht dem Weg der Energie. Am Anfang steht ein Produzent.',
  ),
  nk.text(
    'produzenten',
    'Wie heißen die Lebewesen am Beginn jeder Nahrungskette, die mit Licht organische Stoffe aufbauen? Gib den Begriff im Plural ein.',
    ['Produzenten', 'Erzeuger'],
    'Produzenten',
    'Grüne Pflanzen und Algen bilden mit Licht aus anorganischen Stoffen organische Stoffe.',
    'Ohne diese Lebewesen gäbe es keine Grundlage für Konsumenten. Ihre Leistung ist der Eintrittspunkt der Sonnenenergie in das Ökosystem.',
  ),
  nk.multi(
    'destruenten-beispiele',
    'Welche Lebewesen gehören zu den Destruenten? Wähle alle zutreffenden aus.',
    ['Bakterien im Boden', 'Hallimasch', 'Kompostwürmer'],
    ['Marienkäfer', 'Honigbiene', 'Mäusebussard'],
    'Bakterien, viele Pilze und Bodentiere bauen tote organische Substanz ab. Marienkäfer, Bienen und Bussarde fressen lebende Pflanzen oder Tiere.',
    'Destruenten gehören zu den Lebewesen, die kaum auffallen. Sie sind für den Stoffkreislauf unverzichtbar.',
  ),
  nk.match(
    'begriffe-ketten',
    'Ordne die Begriffe der passenden Erklärung zu. Eine Erklärung bleibt übrig.',
    ['Nahrungskette', 'Nahrungsnetz', 'Trophiestufe', 'Produzent'],
    [
      'Lineare Folge von Lebewesen, die sich voneinander ernähren',
      'Geflecht aus mehreren verbundenen Nahrungsketten',
      'Ebene in der Nahrungskette nach der Entfernung zu den Pflanzen',
      'Lebewesen, das organische Stoffe selbst aufbaut',
    ],
    'Gruppe von Tieren, die sich nur von Pilzen ernährt',
    'Die Begriffe beschreiben denselben Sachverhalt auf verschiedenen Ebenen: vom Einzelweg bis zum Netz.',
    'Eine solche Ebene fasst alle Lebewesen zusammen, die gleich viele Schritte von den Pflanzen entfernt sind. Die Begriffe der Ökologie ermöglichen es, Beziehungen im Ökosystem genau zu beschreiben.',
  ),
  nk.food(
    'kette-acker',
    'Auch auf Feldern gibt es Nahrungsketten. Hier nutzen Tiere die angebaute Pflanze als Nahrung.',
    {
      question: 'Zeichne die Nahrungskette eines Getreidefeldes.',
      variant: 'chain',
      nodes: [
        { id: 'weizen', label: 'Weizen' },
        { id: 'maus', label: 'Feldmaus' },
        { id: 'falke', label: 'Turmfalke' },
      ],
      solution: 'Weizen → Feldmaus → Turmfalke',
      explanation: 'Die Maus frisst Körner, der Falke jagt Mäuse. Der Pfeil zeigt jeweils zum Fresser.',
    },
  ),
)

// ═══ lb2 Populationen und Tragfähigkeit ══════════════════════════════════════

const po = bank('pop', 'Wikipedia: Population (Biologie)', 'https://de.wikipedia.org/wiki/Population_(Biologie)')

const logistic = (t: number) => 1000 / (1 + 49 * Math.exp(-0.5 * t))
const beute = (t: number) => 50 + 30 * Math.sin((2 * Math.PI * (t - 0.5)) / 10)
const raeuber = (t: number) => 20 + 10 * Math.sin((2 * Math.PI * (t - 3)) / 10)
const samples = (f: (x: number) => number, x0: number, x1: number, n: number): Array<[number, number]> =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n
    return [x, Math.round(f(x) * 100) / 100] as [number, number]
  })

const POPULATION = gen(
  po.curve(
    'logistisch',
    'Hefezellen vermehren sich durch Sprossung und eignen sich gut für Versuche. Nahrung und Raum im Gefäß sind begrenzt.',
    {
      question:
        'Eine Hefekultur in einem Gefäß wird mit wenigen Zellen gestartet. In dieser Aufgabe beträgt die Tragfähigkeit etwa 1 000 Zellen. Zeichne den Verlauf der Zellzahl über 20 Tage.',
      xAxis: { min: 0, max: 20, step: 2, label: 'Zeit in Tagen' },
      yAxis: { min: 0, max: 1200, step: 200, label: 'Zellzahl' },
      target: { type: 'samples', points: samples(logistic, 0, 20, 40) },
      tolerance: { rel: 0.1 },
      xTolerance: 0.05,
      features: [{ type: 'approaches', y: 1000, tol: 120, from: 15 }],
      solution: 'S-förmige Kurve: flacher Beginn, steiler Anstieg um den 9. Tag, danach Annäherung an etwa 1 000.',
      explanation: 'Nahrung und Platz begrenzen die Vermehrung. Nahe der Tragfähigkeit wird das Wachstum immer langsamer.',
    },
  ),
  po.curve(
    'exponentiell',
    'Hefezellen vermehren sich unter günstigen Bedingungen sehr schnell. In Versuchen zählt man sie unter dem Mikroskop.',
    {
      question:
        'In dieser Aufgabe starten 10 Hefezellen und die Zahl verdoppelt sich jeden Tag. Zeichne die Zellzahl für die ersten sechs Tage.',
      xAxis: { min: 0, max: 6, step: 1, label: 'Zeit in Tagen' },
      yAxis: { min: 0, max: 700, step: 100, label: 'Zellzahl' },
      target: { type: 'samples', points: samples((t) => 10 * 2 ** t, 0, 6, 24) },
      tolerance: { rel: 0.08 },
      features: [{ type: 'startsAt', y: 10, tol: 60 }],
      solution: 'Kurve beginnt bei 10, bei 3 Tagen sind es 80, bei 6 Tagen 640 Zellen; sie wird immer steiler.',
      explanation: 'Bei gleichbleibender Verdopplung wächst die Kurve immer schneller an. Das ist exponentielles Wachstum.',
    },
  ),
  po.curve(
    'beute-verlauf',
    'In Nordamerika wurden über Jahrzehnte die Felle von Luchsen und Schneeschuhhasen gesammelt. Aus diesen Zahlen entstanden berühmte Kurven der Populationsökologie.',
    {
      question:
        'Zeichne den Verlauf der Hasenpopulation (Beute) über 20 Jahre. Die Linie zeigt die Luchspopulation (Räuber) im selben Gebiet. In dieser Aufgabe schwankt die Hasenzahl zwischen etwa 20 und 80 je 100 km².',
      xAxis: { min: 0, max: 20, step: 2, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Tiere je 100 km²' },
      target: { type: 'samples', points: samples(beute, 0, 20, 40) },
      tolerance: { rel: 0.14 },
      xTolerance: 0.07,
      features: [{ type: 'extremaCount', kind: 'max', count: 2 }],
      background: { curves: [{ points: samples(raeuber, 0, 20, 40), label: 'Luchs', dashed: true }] },
      solution: 'Zwei Wellen mit Höhepunkten bei etwa 3 und 13 Jahren; die Hasenmaxima liegen vor denen der Luchse.',
      explanation: 'Viele Hasen ernähren viele Luchse. Deren Zahl steigt zeitverzögert an und senkt dann die Beutezahl, bis den Räubern die Nahrung fehlt.',
    },
  ),
  po.curve(
    'raeuber-verlauf',
    'Räuber und Beute beeinflussen sich gegenseitig. Die Zahlen beider Arten wurden in Langzeitreihen untersucht.',
    {
      question:
        'Die Linie zeigt die Hasenpopulation (Beute). Zeichne den Verlauf der Luchspopulation (Räuber) über 20 Jahre. In dieser Aufgabe liegt die Luchszahl zwischen etwa 10 und 30 je 100 km².',
      xAxis: { min: 0, max: 20, step: 2, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Tiere je 100 km²' },
      target: { type: 'samples', points: samples(raeuber, 0, 20, 40) },
      tolerance: { rel: 0.14 },
      xTolerance: 0.07,
      features: [{ type: 'extremaCount', kind: 'max', count: 2 }],
      background: { curves: [{ points: samples(beute, 0, 20, 40), label: 'Hase', dashed: true }] },
      solution: 'Zwei Wellen mit Höhepunkten bei etwa 5 bis 6 und 15 bis 16 Jahren, etwas später als die der Hasen.',
      explanation: 'Die Räuber vermehren sich erst, wenn viel Beute da ist. Danach geht die Beute zurück, und mit Verzögerung sinkt auch die Räuberzahl.',
    },
  ),
  po.calc(
    'fang-wiederfang',
    'Zur Schätzung einer Schneckenpopulation werden 50 Tiere gefangen, markiert und wieder freigelassen. Beim zweiten Fang sind 40 Schnecken im Netz, davon 10 markiert. Wie groß ist die Population etwa? (Gesamtzahl = markierte Tiere · Fang 2 : markierte Tiere in Fang 2)',
    200,
    'Tiere',
    '50 · 40 : 10 = 200',
    'Ein Viertel der gefangenen Tiere ist markiert. Daher sind die 50 markierten Schnecken etwa ein Viertel der Population: 4 · 50 = 200.',
    'Mit der Fang-Wiederfang-Methode schätzt man die Größe von Populationen, die sich nicht vollständig zählen lassen. Voraussetzung ist, dass sich die markierten Tiere gleichmäßig durchmischen.',
  ),
  po.calc(
    'dichte-rehe',
    'In einem Revier von 400 Hektar leben in dieser Aufgabe 60 Rehe. Wie viele Rehe sind das je 100 Hektar?',
    15,
    'Rehe je 100 ha',
    '60 : 4 = 15',
    '400 ha sind vier Mal 100 ha. 60 Rehe geteilt durch 4 ergeben 15.',
    'Die Populationsdichte beschreibt die Zahl der Tiere je Flächeneinheit. Sie ist wichtig, um Wildbestände und Waldverjüngung zu beurteilen.',
  ),
  po.calc(
    'wachstum-prozent',
    'Eine Population von 2 000 Tieren wächst in dieser Aufgabe jedes Jahr um 5 %. Wie viele Tiere sind es nach zwei Jahren (auf ganze Tiere gerundet)?',
    2205,
    'Tiere',
    '2 000 · 1,05 · 1,05 = 2 205',
    'Nach dem ersten Jahr sind es 2 100, nach dem zweiten Jahr 2 205 Tiere.',
    'Wachstumsraten wirken wie bei Zinsen auf den jeweils neuen Wert. Reale Populationen wachsen nur so lange, bis Umweltfaktoren bremsen.',
  ),
  po.mc(
    'tragfaehigkeit',
    'Was versteht man unter der Tragfähigkeit eines Lebensraums?',
    'Die größte dauerhaft versorgbare Individuenzahl einer Art.',
    [
      'Die Gesamtmasse aller Pflanzen im Lebensraum.',
      'Die Zahl aller Arten, die im Lebensraum vorkommen.',
      'Die Größe der Fläche des Lebensraums in Hektar.',
    ],
    'Die Tragfähigkeit hängt von Nahrung, Platz und weiteren Faktoren ab. Wird sie überschritten, geht die Population meist zurück.',
    'Lebensräume können nur eine begrenzte Zahl von Tieren ernähren. Die Grenze verschiebt sich zum Beispiel bei Klimawandel oder Eingriffen des Menschen.',
  ),
  po.classify(
    'dichte-faktoren',
    'Hängt die Wirkung von der Dichte der Population ab oder nicht? Ordne zu.',
    ['Dichteabhängig', 'Dichteunabhängig'],
    [
      ['Nahrungsmangel bei Überbevölkerung', 0],
      ['Ausbreitung einer Seuche in dichten Beständen', 0],
      ['Konkurrenz um Nistplätze', 0],
      ['Spätfrost im Mai', 1],
      ['Waldbrand', 1],
      ['Hochwasser', 1],
    ],
    'Mangel, Seuchen und Konkurrenz nehmen mit der Dichte zu. Frost, Feuer und Hochwasser treffen Populationen unabhängig davon, wie viele Tiere vorhanden sind.',
    'Dichteabhängige Faktoren regeln die Größe einer Population nach oben, ähnlich einem Thermostat. Dichteunabhängige Ereignisse wirken zufällig.',
  ),
  po.cause(
    'populationsfolgen',
    'Welche Folge hat die Veränderung für die Population? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Ein milder Winter ohne Frost', 'Mehr Tiere überleben, die Population wächst im Frühjahr stärker'],
      ['Eine Seuche befällt die Rehe', 'Die Zahl der Rehe sinkt stark'],
      ['Ein neuer Wald schafft mehr Nahrung', 'Die Tragfähigkeit steigt'],
    ],
    ['Alle Tiere wandern sofort ab'],
    'Umweltbedingungen bestimmen Sterbe- und Geburtenrate. Daraus ergibt sich die Entwicklung der Populationsgröße.',
    'Eine Population wächst, wenn mehr Tiere geboren werden als sterben oder zuwandern. Sie schrumpft im umgekehrten Fall.',
  ),
  po.multi(
    'begrenzende-faktoren',
    'Welche Faktoren können das Wachstum einer Population begrenzen? Wähle alle zutreffenden aus.',
    ['Nahrungsmangel', 'Fressfeinde', 'Krankheiten', 'Zu wenige Brutplätze'],
    ['Die Fellfarbe der Tiere', 'Die Farbe der Blüten im Gebiet', 'Der Name der Art'],
    'Nahrung, Fressfeinde, Krankheiten und Platz wirken direkt auf Überleben und Fortpflanzung. Farben und Namen haben auf die Populationsgröße keinen Einfluss.',
    'Man unterscheidet Faktoren der unbelebten Umwelt und solche, die von anderen Lebewesen ausgehen. Meist wirken mehrere zugleich.',
  ),
  po.match(
    'nische-begriffe',
    'Ordne die Begriffe ihrer Bedeutung zu. Eine Bedeutung bleibt übrig.',
    ['Population', 'Populationsdichte', 'Tragfähigkeit', 'Ökologische Nische'],
    [
      'Alle Individuen einer Art in einem Gebiet',
      'Individuenzahl je Flächeneinheit',
      'Größte dauerhaft versorgbare Individuenzahl',
      'Gesamtheit der Ansprüche und Rolle einer Art im Ökosystem',
    ],
    'Alle Lebewesen der Erde',
    'Eine Nische umfasst unter anderem Nahrung, Brutplatz und Aktivitätszeit. Zwei Arten mit gleicher Nische konkurrieren stark.',
    'Die Begriffe beschreiben Populationen und ihre Ansprüche. Sie helfen zu erklären, warum bestimmte Arten nebeneinander leben können.',
  ),
  po.sort(
    'wachstumsphasen',
    'Ordne die Phasen des Wachstums einer Population in einem begrenzten Lebensraum.',
    ['Anlaufphase', 'Phase raschen Wachstums', 'Phase verlangsamten Wachstums', 'Ausgleichsphase nahe der Tragfähigkeit'],
    'Zuerst vermehren sich nur wenige Tiere, dann beschleunigt sich das Wachstum. Danach bremsen Umweltfaktoren, und die Zahl pendelt sich ein.',
    'Solche Verläufe lassen sich mit Kulturen von Hefe oder Bakterien messen. Sie sind ein Grundmuster der Populationsökologie.',
  ),
  po.mc(
    'nischen-konkurrenz',
    'Kohlmeise, Blaumeise und Tannenmeise leben im selben Wald. Wie lässt sich ihr Nebeneinander erklären?',
    'Sie nutzen verschiedene Nahrung und Bereiche der Bäume.',
    [
      'Sie brüten nie im selben Wald zur gleichen Zeit.',
      'Sie fressen alle ausschließlich Samen derselben Pflanze.',
      'Sie vermeiden einander, indem sie Tag und Nacht tauschen.',
    ],
    'Wo sich Ansprüche unterscheiden, entsteht weniger Konkurrenz. Man spricht von Einnischung.',
    'Ähnliche Arten bleiben nebeneinander bestehen, wenn sie sich zumindest in einem wichtigen Merkmal unterscheiden. Bei Meisen betrifft das die Größe, die Nahrung und die Höhe in den Bäumen.',
  ),
  po.text(
    'tragfaehigkeit-begriff',
    'Wie heißt die größte Individuenzahl einer Art, die ein Lebensraum auf Dauer versorgen kann? Gib den Begriff ein.',
    ['Tragfähigkeit', 'Umweltkapazität', 'Kapazität'],
    'Tragfähigkeit',
    'Dieser Wert wird durch Nahrung, Platz und weitere Bedingungen bestimmt. Er kann sich im Laufe der Zeit ändern.',
    'Ein zu großer Bestand führt meist zu Mangelerscheinungen. Die Zahl der Tiere nimmt dann wieder ab.',
  ),
  po.cloze(
    'raeuber-beute-regel',
    'Ergänze die fehlenden Wörter.',
    'In einer Räuber-Beute-Beziehung schwanken beide Populationen. Die Maxima der ___ liegen zeitlich vor denen der ___ .',
    [['Beute', 'Beutetiere'], ['Räuber', 'Fressfeinde', 'Raubtiere']],
    'Zuerst wächst die Beute, dann folgt mit Verzögerung der Räuber.',
    'Die Schwankungen halten sich gegenseitig in Grenzen. Solche Regeln wurden zuerst in mathematischen Modellen beschrieben.',
  ),
)

// ═══ lb2 See – Zonierung und Plankton ════════════════════════════════════════

const se = bank('see', 'Wikipedia: See (Gewässer)', 'https://de.wikipedia.org/wiki/See')

const oberflaeche = (m: number) => 12.5 - 9.5 * Math.cos(((m - 1.5) * Math.PI) / 6.5)
const tiefenSauerstoff = [
  [1, 10],
  [3, 10.5],
  [4, 9],
  [6, 6.5],
  [8, 3.5],
  [9, 2],
  [10, 3],
  [11, 8],
  [12, 10],
] as Array<[number, number]>

const GEWAESSER = gen(
  se.img(
    'bild-plankton',
    'Die Collage zeigt zwei Kleinkrebse aus dem Zooplankton eines Gewässers. Beschrifte beide.',
    POND_PLANKTON_ASSET,
    ['wasserfloh', 'huepferling'],
    ['Hai', 'Regenwurm'],
    'Der Wasserfloh ist durchscheinend und hat einen zweiteiligen Schalenpanzer, der Hüpferling hat zwei lange Antennen und Eiersäckchen.',
    'Beide Krebse schweben im Wasser und gehören zu den wichtigsten Nahrungstieren junger Fische. Sie lassen sich mit einem feinen Netz fangen.',
  ),
  se.classify(
    'plankton-gruppen',
    'Gehört das Lebewesen zum Phytoplankton oder zum Zooplankton? Ordne zu.',
    ['Phytoplankton', 'Zooplankton'],
    [
      ['Grünalgen', 0],
      ['Kieselalgen', 0],
      ['Blaualgen (Cyanobakterien)', 0],
      ['Wasserfloh', 1],
      ['Hüpferling', 1],
      ['Rädertierchen', 1],
    ],
    'Algen und Cyanobakterien betreiben Fotosynthese. Kleinkrebse und Rädertierchen ernähren sich von anderen Lebewesen.',
    'Plankton umfasst alle Lebewesen, die im Wasser treiben. Man unterscheidet pflanzliches und tierisches Plankton nach der Ernährung.',
  ),
  se.sort(
    'jahreslauf',
    'Ordne den Jahreslauf eines tiefen Sees in Mitteleuropa, beginnend im Frühling.',
    ['Frühjahrsvollzirkulation', 'Sommerstagnation', 'Herbstvollzirkulation', 'Winterstagnation'],
    'Im Frühling und Herbst wird der See durchmischt, im Sommer und Winter bleibt er geschichtet.',
    'Wasser ist bei etwa 4 °C am dichtesten. Wenn das Wasser an der Oberfläche diese Temperatur erreicht, kann der Wind den ganzen See durchmischen.',
  ),
  se.curve(
    'oberflaeche-jahr',
    'Das Wasser an der Oberfläche folgt dem Jahresgang der Lufttemperatur, reagiert aber langsamer. Dadurch ist der wärmste Monat im See oft später als in der Luft.',
    {
      question:
        'Ein See in Sachsen hat in dieser Aufgabe im Februar an der Oberfläche etwa 3 °C und im August etwa 22 °C. Zeichne den Jahresgang der Oberflächentemperatur (Monate 1 bis 12).',
      xAxis: { min: 1, max: 12, step: 1, label: 'Monat (1 = Januar)' },
      yAxis: { min: 0, max: 25, step: 5, label: 'Temperatur in °C' },
      sample: samples(oberflaeche, 1, 12, 22),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 8, tol: 2 },
        { type: 'minimum', x: 2, tol: 2.5 },
      ],
      solution: 'Tiefstwert im Winter bei etwa 3 °C, Höchstwert im Hochsommer bei etwa 22 °C, danach wieder Abfall.',
      explanation: 'Im Sommer erwärmt die Sonne das Oberflächenwasser, im Herbst kühlt es sich wieder ab.',
    },
  ),
  se.curve(
    'tiefe-sauerstoff',
    'Bakterien und Pilze bauen abgestorbenes Material ab und brauchen dafür Sauerstoff. Seen unterscheiden sich stark in ihrem Nährstoffgehalt.',
    {
      question:
        'Ein nährstoffreicher See wird im Frühjahr durchmischt. In dieser Aufgabe hat das Tiefenwasser im Frühjahr etwa 10 mg Sauerstoff je Liter, im Spätsommer nur etwa 2 mg. Zeichne den Verlauf über das Jahr.',
      xAxis: { min: 1, max: 12, step: 1, label: 'Monat (1 = Januar)' },
      yAxis: { min: 0, max: 12, step: 2, label: 'Tiefen-Sauerstoff in mg/L' },
      sample: tiefenSauerstoff,
      features: [
        { type: 'extremaCount', kind: 'min', count: 1 },
        { type: 'minimum', x: 9, tol: 2 },
        { type: 'startsAt', y: 10, tol: 2 },
        { type: 'endsAt', y: 10, tol: 2.5 },
      ],
      solution: 'Hohe Werte im Frühjahr, Abnahme im Sommer bis etwa 2 mg/L im September, danach Anstieg nach der Herbstdurchmischung.',
      explanation: 'Im Sommer wird Sauerstoff im Tiefenwasser durch Abbau verbraucht. Die Herbstdurchmischung bringt frischen Sauerstoff nach unten.',
    },
  ),
  se.cause(
    'sommer-schichtung',
    'Wie hängen die Beobachtungen im Sommer zusammen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die Sonne erwärmt nur die oberen Wasserschichten', 'Warmes, leichteres Wasser bleibt oben, kaltes liegt darunter'],
      ['Abgestorbene Algen sinken in die Tiefe', 'Bakterien verbrauchen dort beim Abbau Sauerstoff'],
      ['Warme und kalte Schicht vermischen sich kaum', 'Das Tiefenwasser erhält keinen frischen Sauerstoff'],
    ],
    ['Der Wasserspiegel steigt um mehrere Meter'],
    'Die Dichteunterschiede wirken wie eine Trennwand zwischen den Schichten. Nährstoffe und Gase werden dann kaum ausgetauscht.',
    'Die Schichtung eines Sees im Sommer nennt man Stagnation. Das Tiefenwasser ist in dieser Zeit vom Gasaustausch mit der Luft abgeschnitten.',
  ),
  se.classify(
    'naehr-zehr',
    'Welcher Vorgang überwiegt in welcher Schicht? Ordne zu.',
    ['Nährschicht (lichtdurchflutet)', 'Zehrschicht (lichtlos)'],
    [
      ['Fotosynthese der Algen', 0],
      ['Sauerstoff wird freigesetzt', 0],
      ['Wasserpflanzen wachsen', 0],
      ['Abbau von abgesunkenem Material', 1],
      ['Sauerstoff wird verbraucht', 1],
      ['Zersetzer bilden Mineralstoffe', 1],
    ],
    'Wo Licht ankommt, bauen Algen und Pflanzen organische Stoffe auf. Darunter überwiegt der Abbau, bei dem Sauerstoff verbraucht wird.',
    'Die Grenze liegt dort, wo Fotosynthese und Atmung sich ausgleichen. Sie verschiebt sich mit der Klarheit des Wassers.',
  ),
  se.mc(
    'eis-schwimmt',
    'Warum friert ein tiefer See im Winter meist nur an der Oberfläche zu und friert nicht bis zum Grund durch?',
    'Wasser ist bei 4 °C am dichtesten, Eis schwimmt oben.',
    [
      'Das Wasser am Grund wird durch Pflanzen erwärmt.',
      'Eis ist schwerer als flüssiges Wasser und sinkt nach unten.',
      'Das Wasser fließt im Winter schneller als im Sommer.',
    ],
    'Kälteres Wasser unter 4 °C ist leichter und steigt auf. Die Eisdecke isoliert zusätzlich das darunterliegende Wasser.',
    'Diese Besonderheit des Wassers ist für das Leben in Seen wichtig. Fische und andere Lebewesen können so unter dem Eis überwintern.',
  ),
  se.mc(
    'algenbluete-fruehjahr',
    'Im April nehmen die Algen in einem See stark zu. Welche Bedingungen begünstigen diese Frühjahrsblüte?',
    'Mehr Licht und Nährstoffe aus der Durchmischung',
    [
      'Weniger Licht und sehr viele Fressfeinde',
      'Eine dicke, geschlossene Eisdecke',
      'Fehlendes Kohlenstoffdioxid im Wasser',
    ],
    'Durch die Durchmischung steigen Nährstoffe aus der Tiefe nach oben. Zusammen mit zunehmendem Licht lösen sie ein schnelles Algenwachstum aus.',
    'Die Menge an Plankton schwankt im Jahreslauf deutlich. Danach folgt die Vermehrung des Zooplanktons, das die Algen frisst.',
  ),
  se.match(
    'uferzonen',
    'Ordne die Pflanzengruppe der Zone des Ufers zu. Eine Zone bleibt übrig.',
    ['Schilf', 'Gelbe Teichrose', 'Wasserpest', 'Grünalgen im offenen Wasser'],
    [
      'Röhrichtzone am flachen Rand',
      'Schwimmblattzone mit Blättern an der Oberfläche',
      'Tauchblattzone unter Wasser',
      'Freiwasser, schwebend',
    ],
    'Trockene Uferwiese außerhalb des Wassers',
    'Mit zunehmender Wassertiefe folgen mehrere Pflanzengürtel aufeinander. Jede Gruppe ist an eine bestimmte Wassertiefe und Lichtmenge angepasst.',
    'Die Pflanzenzonen am Ufer entstehen durch Unterschiede in der Wassertiefe. Sie sind für viele Tiere Nahrung, Versteck und Brutplatz.',
  ),
  se.calc(
    'licht-halbiert',
    'In einem Gewässer halbiert sich in dieser Aufgabe die Lichtmenge mit jedem Meter Wassertiefe. Wie viel Prozent des Oberflächenlichts erreichen 3 m Tiefe?',
    12.5,
    '%',
    '100 % → 50 % → 25 % → 12,5 %',
    'Nach 1 m sind es 50 %, nach 2 m 25 % und nach 3 m 12,5 %.',
    'Licht wird im Wasser durch Wasser selbst und durch Schwebstoffe geschwächt. Trübes Wasser lässt weniger Licht in die Tiefe.',
  ),
  se.calc(
    'plankton-hochrechnung',
    'In 10 ml einer Wasserprobe zählen Schüler in dieser Aufgabe 24 Wasserflöhe. Wie viele Wasserflöhe sind das ungefähr in einem Liter (1 000 ml) Wasser?',
    2400,
    'Wasserflöhe',
    '24 · 100 = 2 400',
    '1 000 ml sind das Hundertfache von 10 ml. Die gezählte Zahl wird mit 100 malgenommen.',
    'Proben liefern Schätzwerte für die Dichte des Planktons. Mehrere Proben an verschiedenen Orten machen die Aussage zuverlässiger.',
  ),
  se.text(
    'plankton-wort',
    'Wie nennt man die frei im Wasser schwebenden Kleinstlebewesen eines Gewässers? Gib den Begriff ein.',
    ['Plankton', 'das Plankton'],
    'Plankton',
    'Die Gesamtheit der im Wasser treibenden Algen und Kleintiere heißt Plankton.',
    'Der Begriff stammt aus dem Griechischen und bedeutet etwa „das Umhergetriebene“. Die meisten Planktonorganismen sind sehr klein.',
  ),
  se.multi(
    'merkmale-tiefenzone',
    'Welche Aussagen über die Tiefenzone eines Sees treffen zu? Wähle alle zutreffenden aus.',
    ['Es herrscht kein Licht für Fotosynthese.', 'Abgesunkenes totes Material wird abgebaut.', 'Hier leben Zersetzer und Schlammbewohner.'],
    ['Hier wachsen Schilf und Seerosen.', 'Hier ist das Wasser im Sommer am wärmsten.'],
    'In der Tiefe findet keine Fotosynthese mehr statt. Dafür sammeln sich organische Reste an, die von Bakterien und Würmern verwertet werden.',
    'Die tiefste Zone ist von den lichtdurchfluteten Schichten abhängig, die ihr organisches Material liefern. Dort leben vor allem Tiere, die wenig Sauerstoff brauchen.',
  ),
  se.cloze(
    'vollzirkulation',
    'Ergänze den fehlenden Begriff.',
    'Im Frühjahr und Herbst kann der Wind das Wasser eines tiefen Sees vollständig mischen, wenn es überall etwa gleich warm ist. Diese Durchmischung heißt ___ .',
    [['Vollzirkulation', 'Zirkulation', 'Durchmischung']],
    'Bei gleicher Temperatur gibt es keine Dichteunterschiede, und der Wind kann das Wasser vollständig durchmischen.',
    'Die Durchmischung bringt Sauerstoff in die Tiefe und Nährstoffe an die Oberfläche. Sie ist wichtig für das Leben im See.',
  ),
)

// ═══ lb2 Sukzession und Verlandung ═══════════════════════════════════════════

const su = bank('suk', 'Wikipedia: Sukzession (Ökologie)', 'https://de.wikipedia.org/wiki/Sukzession_(%C3%96kologie)')

const biomasse = (t: number) => 300 * (1 - Math.exp(-t / 45))

const SUKZESSION = gen(
  su.sort(
    'verlandung-stufen',
    'Ordne die Stufen der Verlandung eines kleinen Teiches von der Wasserseite zum Land.',
    ['Freies Wasser mit Tauchpflanzen', 'Schwimmblattzone', 'Röhricht', 'Großseggenried', 'Bruchwald'],
    'Abgestorbene Pflanzen und Schlamm erhöhen den Boden. Dadurch wandern die Pflanzengürtel von außen nach innen, und am Ende steht ein Wald.',
    'Die Verlandung ist ein Beispiel für eine Sukzession. Sie läuft in stehenden Gewässern über viele Jahrzehnte ab.',
  ),
  su.sort(
    'brache-stufen',
    'Ordne die Stufen einer Sukzession auf einer aufgegebenen Wiese im Mittelgebirge.',
    ['Gräser und Kräuter', 'Sträucher wie Brombeere und Weide', 'Pionierwald aus Birken', 'Schattenverträgliche Bäume wachsen nach', 'Buchenmischwald'],
    'Erst siedeln sich Pflanzen an, die mit Licht auskommen. Später verdrängen Bäume mit hohem Wuchs die kleinen Pflanzen.',
    'Ohne Mahd oder Beweidung entwickelt sich in Mitteleuropa fast jede Fläche zu einem Wald. Die Zusammensetzung ändert sich dabei Schritt für Schritt.',
  ),
  su.classify(
    'pionier-klimax',
    'Gehört die Art zu den Pionieren oder zum Endstadium (Schlusswald)? Ordne zu.',
    ['Pionierart', 'Art des Schlusswaldes'],
    [
      ['Hänge-Birke', 0],
      ['Zitterpappel', 0],
      ['Moose und Flechten auf nacktem Fels', 0],
      ['Rotbuche', 1],
      ['Weißtanne', 1],
      ['Hainbuche', 1],
    ],
    'Pioniere brauchen viel Licht und wachsen schnell. Buche, Tanne und Hainbuche halten Schatten aus und setzen sich später durch.',
    'Mit der Zeit ändern sich die Lebensbedingungen am Standort. Arten, die zuerst da waren, verschwinden oft wieder.',
  ),
  su.mc(
    'pionier-eigenschaften',
    'Welche Eigenschaften haben Pionierpflanzen auf einer Kahlfläche?',
    'Sie sind anspruchslos, verbreiten viele Samen und vertragen Licht.',
    [
      'Sie benötigen tiefen Humusboden und viel Schatten.',
      'Sie wachsen sehr langsam und leben jahrhundertelang.',
      'Sie brauchen Mykorrhiza mit den Wurzeln von Altbäumen.',
    ],
    'Auf nacktem Boden fehlen Humus und Schutz. Wer hier zuerst wächst, muss Mangel ertragen und sich rasch ausbreiten.',
    'Die ersten Besiedler verändern den Boden und das Kleinklima. Sie bereiten dadurch den Weg für anspruchsvollere Arten.',
  ),
  su.classify(
    'primaer-sekundaer',
    'Handelt es sich um eine Primär- oder um eine Sekundärsukzession? Ordne zu.',
    ['Primärsukzession (ohne Boden)', 'Sekundärsukzession (Boden vorhanden)'],
    [
      ['Frisch erkaltete Lavafläche', 0],
      ['Geröllfläche nach Rückgang eines Gletschers', 0],
      ['Aufgegebener Acker', 1],
      ['Fläche nach einem Waldbrand', 1],
      ['Windwurffläche im Fichtenwald', 1],
      ['Neu entstandene Sanddüne', 0],
    ],
    'Wo noch kein Boden vorhanden ist, beginnt die Besiedlung bei null. Auf Flächen mit Boden und Samenvorrat verläuft sie schneller.',
    'Der Unterschied liegt im Ausgangszustand. Bei der Primärsukzession muss zuerst Boden entstehen.',
  ),
  su.cause(
    'verlandung-ursache',
    'Wie hängen die Vorgänge bei der Verlandung zusammen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Pflanzen und Tiere sterben ab und sinken ab', 'Schlamm lagert sich am Grund ab'],
      ['Der Gewässergrund wird höher', 'Das Wasser wird flacher, Uferpflanzen rücken vor'],
      ['Pflanzen siedeln sich im ehemaligen Wasser an', 'Der Boden wird fester, Landpflanzen können wachsen'],
    ],
    ['Das Wasser wird salzig'],
    'Aus dem organischen Material entsteht Faulschlamm. Er füllt das Gewässer allmählich auf.',
    'Verlandung ist ein natürlicher Vorgang, der durch Nährstoffeintrag beschleunigt wird. Auf lange Sicht verschwindet jedes kleine stehende Gewässer, wenn es nicht erhalten wird.',
  ),
  su.curve(
    'artenzahl-verlauf',
    'Mit fortschreitender Sukzession ändern sich Licht, Boden und Konkurrenz. Davon hängt ab, welche Arten auf der Fläche vorkommen.',
    {
      question:
        'Eine Brachfläche wird 150 Jahre lang beobachtet. In dieser Aufgabe steigt die Artenzahl zunächst stark an, erreicht nach etwa 60 Jahren ihren Höchstwert und sinkt im Schlusswald wieder leicht. Zeichne den Verlauf.',
      xAxis: { min: 0, max: 150, step: 25, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 80, step: 20, label: 'Artenzahl auf der Fläche' },
      sample: pts([0, 5], [20, 38], [40, 62], [60, 70], [90, 62], [120, 52], [150, 46]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 60, tol: 25 },
        { type: 'startsAt', y: 5, tol: 12 },
      ],
      solution: 'Anstieg von wenigen Arten auf etwa 70 nach 60 Jahren, danach leichter Rückgang.',
      explanation: 'Zunächst kommen immer neue Arten hinzu. Im geschlossenen Wald verdrängt der Schatten die Lichtpflanzen.',
    },
  ),
  su.curve(
    'biomasse-verlauf',
    'Pflanzen speichern Biomasse. In einer Sukzession verändert sich dieser Vorrat im Lauf der Jahrzehnte.',
    {
      question:
        'Auf einer Kahlfläche wächst in dieser Aufgabe die Biomasse im Laufe der Jahre auf höchstens etwa 300 Tonnen je Hektar. Zeichne den Verlauf über 150 Jahre.',
      xAxis: { min: 0, max: 150, step: 25, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 350, step: 50, label: 'Biomasse in t/ha' },
      target: { type: 'samples', points: samples(biomasse, 0, 150, 30) },
      tolerance: { rel: 0.1 },
      features: [{ type: 'startsAt', y: 0, tol: 35 }, { type: 'approaches', y: 290, tol: 40, from: 110 }],
      solution: 'Die Kurve beginnt bei 0, steigt anfangs steil und flacht dann bei etwa 290 bis 300 t/ha ab.',
      explanation: 'Auf kahlem Boden wächst zunächst viel Neues nach. Später stellt sich ein Gleichgewicht zwischen Zuwachs und Abbau ein.',
    },
  ),
  su.calc(
    'schlamm-jahre',
    'In einem kleinen Teich lagert sich in dieser Aufgabe jedes Jahr eine Schlammschicht von 2 mm ab. Nach wie vielen Jahren ist der Teichgrund um 0,5 m angestiegen?',
    250,
    'Jahre',
    '500 mm : 2 mm = 250',
    '0,5 m sind 500 mm. Geteilt durch 2 mm je Jahr ergibt das 250 Jahre.',
    'Wie schnell ein Gewässer verlandet, hängt von Zufluss, Nährstoffen und Pflanzenwachstum ab. Hier sind die Zahlen vereinfacht angenommen.',
  ),
  su.sort(
    'phaenologie-reihenfolge',
    'Im phänologischen Kalender markieren Zeigerpflanzen die Jahreszeiten. Ordne die Ereignisse in der Reihenfolge, in der sie im Jahr eintreten (etwa).',
    ['Blüte der Hasel', 'Blüte der Forsythie', 'Blüte des Apfelbaums', 'Blüte des Schwarzen Holunders', 'Blüte der Sommerlinde', 'Reife Früchte des Schwarzen Holunders'],
    'Vom Vorfrühling bis zum Frühherbst folgen die Ereignisse aufeinander. Die Hasel beginnt früh im Jahr, der Holunder reift im Spätsommer.',
    'Phänologische Jahreszeiten richten sich nach dem Entwicklungsstand der Pflanzen. Sie weichen von den Kalenderjahreszeiten ab.',
  ),
  su.match(
    'phaenologie-zuordnung',
    'Welches Ereignis markiert in der Regel den Beginn der phänologischen Jahreszeit? Eine Jahreszeit bleibt übrig.',
    ['Blüte der Hasel', 'Blüte der Forsythie', 'Blüte des Apfelbaums', 'Blüte der Sommerlinde'],
    ['Vorfrühling', 'Erstfrühling', 'Vollfrühling', 'Hochsommer'],
    'Spätherbst',
    'Jedes Ereignis ist für eine Jahreszeit typisch. Die Hasel blüht sehr früh, die Linde erst im Sommer.',
    'Wann die Ereignisse auftreten, hängt vom Wetter ab. In warmen Jahren beginnen sie früher als in kalten.',
  ),
  su.text(
    'phaenologie-begriff',
    'Wie heißt die Wissenschaft, die jahreszeitlich wiederkehrende Entwicklungserscheinungen wie Blüte und Laubfall beobachtet? Gib den Begriff ein.',
    ['Phänologie', 'die Phänologie'],
    'Phänologie',
    'Diese Beobachtung ist über viele Jahre möglich und liefert Langzeitreihen, zum Beispiel für den Klimawandel.',
    'Der Deutsche Wetterdienst betreibt dafür ein Netz von Beobachtern. Auch Schüler können mit Beobachtungen zu den Daten beitragen.',
  ),
  su.multi(
    'klimax-merkmale',
    'Welche Merkmale sind typisch für einen Schlusswald am Ende der Sukzession? Wähle alle zutreffenden aus.',
    ['Weitgehend stabile Artenzusammensetzung', 'Große Biomasse', 'Weitgehend geschlossener Stoffkreislauf'],
    ['Viele Pionierarten mit kurzer Lebensdauer', 'Nackter Boden ohne Humus', 'Rascher Wechsel der Arten von Jahr zu Jahr'],
    'Im Endstadium gleichen sich Zuwachs und Abbau aus. Der Wald verändert sich nur langsam.',
    'Der Schlusswald ist ein sich selbst erhaltendes Gleichgewicht. Störungen wie Sturm oder Feuer können eine neue Sukzession in Gang setzen.',
  ),
  su.mc(
    'verbuschung',
    'Eine Bergwiese wird nicht mehr gemäht und beweidet. Was geschieht im Lauf der Jahre?',
    'Gehölze wachsen auf und es entsteht schließlich Wald.',
    [
      'Die Wiese bleibt unverändert bestehen und blüht.',
      'Der Boden versandet und es wachsen Kakteen.',
      'Die Wiese wird nach und nach zu einem See.',
    ],
    'Mahd und Weidetiere halten Gehölze klein. Fällt dieser Einfluss weg, setzt sich die natürliche Sukzession fort.',
    'Viele Wiesen in Mitteleuropa wurden durch den Menschen geschaffen. Ihre Artenvielfalt hängt von regelmäßiger Pflege ab.',
  ),
  su.cloze(
    'sukzession-def',
    'Ergänze die fehlenden Wörter.',
    'Die zeitliche Abfolge von Lebensgemeinschaften an einem Standort heißt ___ . Die ersten Arten, die eine kahle Fläche besiedeln, nennt man ___ .',
    [['Sukzession'], ['Pioniere', 'Pionierarten', 'Pionierpflanzen']],
    'Die Veränderung verläuft in aufeinanderfolgenden Stadien. Am Anfang stehen anspruchslose Besiedler.',
    'Solche Entwicklungen laufen in der Natur ständig ab, zum Beispiel nach Stürmen oder in Tagebaufolgelandschaften. Sie lassen sich über viele Jahre beobachten.',
  ),
)

// ═══ lb2 Abiotische und biotische Faktoren ═══════════════════════════════════

const fa = bank('fakt', 'Wikipedia: Ökologische Toleranz', 'https://de.wikipedia.org/wiki/%C3%96kologische_Potenz')

const toleranzForelle = (t: number) => Math.max(0, 100 * Math.exp(-(((t - 12) / 6.5) ** 2)) - 3)

const FAKTOREN = gen(
  fa.curve(
    'toleranz-forelle',
    'Jede Art kommt nur innerhalb bestimmter Grenzen eines Umweltfaktors zurecht. Forellen gehören zu den Fischen, die kaltes, sauerstoffreiches Wasser bevorzugen.',
    {
      question:
        'Eine Bachforelle gedeiht in dieser Aufgabe bei etwa 12 °C am besten und erträgt Wassertemperaturen etwa zwischen 0 °C und 25 °C. Zeichne eine Toleranzkurve: die Lebensaktivität in Abhängigkeit von der Wassertemperatur.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Wassertemperatur in °C' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Lebensaktivität in %' },
      sample: samples(toleranzForelle, 0, 30, 30),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 12, tol: 4 },
        { type: 'endsAt', y: 0, tol: 14 },
      ],
      solution: 'Glockenförmige Kurve mit einem Höhepunkt bei etwa 12 °C, an den Rändern fällt sie gegen null ab.',
      explanation: 'Im Optimum ist die Lebensaktivität am höchsten. Zu den Rändern hin nimmt sie ab, und außerhalb des Toleranzbereichs kann die Art nicht dauerhaft leben.',
    },
  ),
  fa.curve(
    'toleranz-feuchte',
    'Auch die Bodenfeuchte wirkt als Umweltfaktor. Wurzeln brauchen Wasser, aber ebenso Luft im Boden.',
    {
      question:
        'Eine Wiesenpflanze wächst in dieser Aufgabe bei einer Bodenfeuchte von etwa 50 % am besten. Bei sehr trockenem (10 %) und bei sehr nassem Boden (90 %) kommt sie kaum zurecht. Zeichne die Toleranzkurve für das Wachstum.',
      xAxis: { min: 0, max: 100, step: 10, label: 'Bodenfeuchte in %' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Wachstum in %' },
      sample: pts([0, 0], [10, 5], [25, 45], [40, 85], [50, 100], [60, 85], [75, 45], [90, 5], [100, 0]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 50, tol: 10 },
        { type: 'startsAt', y: 0, tol: 20 },
        { type: 'endsAt', y: 0, tol: 20 },
      ],
      solution: 'Glockenkurve mit dem Höhepunkt bei etwa 50 % Bodenfeuchte, an beiden Seiten fällt sie auf nahe null.',
      explanation: 'Zu wenig und zu viel Wasser schaden. Im mittleren Bereich ist das Wachstum am besten.',
    },
  ),
  fa.match(
    'toleranz-begriffe',
    'Ordne die Begriffe der Toleranzkurve ihrer Bedeutung zu. Eine Bedeutung bleibt übrig.',
    ['Optimum', 'Pessimum', 'Toleranzbereich', 'Minimum und Maximum'],
    [
      'Bereich mit bester Entwicklung und Vermehrung',
      'Randbereich, in dem Lebewesen gerade noch überleben, sich aber kaum vermehren',
      'Gesamter Bereich, in dem Leben möglich ist',
      'Grenzwerte, außerhalb deren das Lebewesen stirbt',
    ],
    'Wert, an dem zwei Arten sich begegnen',
    'Die Kurve zeigt, wie der Wert eines Faktors die Lebensfähigkeit beeinflusst. Jede Art hat eigene Grenzen und ein eigenes Optimum.',
    'Zur Beschreibung des Verhaltens gegenüber einem Umweltfaktor werden mehrere Fachbegriffe verwendet. Sie gelten für Pflanzen und Tiere gleichermaßen.',
  ),
  fa.sort(
    'toleranz-reihenfolge',
    'Ordne die Bereiche einer Toleranzkurve von niedrigen zu hohen Werten des Umweltfaktors.',
    ['Untere Grenze (Minimum)', 'Unteres Pessimum', 'Optimum', 'Oberes Pessimum', 'Obere Grenze (Maximum)'],
    'In der Mitte liegt das Optimum, daneben die Randbereiche. An den äußeren Rändern liegen die Grenzen, an denen Leben nicht mehr möglich ist.',
    'Die Kurve verläuft meist glockenförmig, aber nicht immer symmetrisch. Je nach Art kann das Optimum näher am unteren oder am oberen Rand liegen.',
  ),
  fa.classify(
    'euryoek-stenoek',
    'Verträgt das Tier große Temperaturschwankungen (eurytherm) oder nur einen engen Bereich (stenotherm)? Ordne zu.',
    ['Eurytherm', 'Stenotherm'],
    [
      ['Rotfuchs', 0],
      ['Karpfen', 0],
      ['Haussperling', 0],
      ['Bachforelle', 1],
      ['Gletscherfloh', 1],
      ['Alpenstrudelwurm', 1],
    ],
    'Fuchs, Karpfen und Spatz kommen in sehr verschiedenen Temperaturbereichen vor. Forelle, Gletscherfloh und Strudelwurm leben nur in sehr kaltem Wasser oder Schnee.',
    'Arten mit breitem Toleranzbereich sind weit verbreitet. Arten mit engem Bereich sind oft gute Zeiger für bestimmte Bedingungen.',
  ),
  fa.match(
    'zeigerorganismen',
    'Was verrät das Vorkommen des Zeigerorganismus über den Standort? Eine Aussage bleibt übrig.',
    ['Große Brennnessel', 'Strauchflechte', 'Steinfliegenlarve', 'Rote Zuckmückenlarve'],
    [
      'Stickstoffreicher Boden',
      'Saubere Luft',
      'Sauberes, sauerstoffreiches Bachwasser',
      'Stark verschmutztes, sauerstoffarmes Wasser',
    ],
    'Sehr trockener Sandboden',
    'Zeigerorganismen haben enge Ansprüche an einen Umweltfaktor. Wo sie vorkommen oder fehlen, lässt sich daher auf die Bedingungen schließen.',
    'Die Methode der Bioindikation nutzt Lebewesen als Messgeräte. Sie ergänzt chemische Messungen, weil sie Belastungen über längere Zeit anzeigen.',
  ),
  fa.classify(
    'wasseranspruch',
    'Welche Ansprüche an Wasser stellt die Pflanze? Ordne zu.',
    ['Wasserpflanze', 'Pflanze mittlerer Standorte', 'Trockenheitsliebende Pflanze'],
    [
      ['Seerose', 0],
      ['Wasserpest', 0],
      ['Rotbuche', 1],
      ['Wiesenfuchsschwanz', 1],
      ['Mauerpfeffer', 2],
      ['Kaktus', 2],
    ],
    'Seerose und Wasserpest leben im Wasser. Rotbuche und Wiesengräser brauchen mäßig feuchten Boden. Mauerpfeffer und Kakteen speichern Wasser in verdickten Teilen.',
    'Pflanzen sind in ihrem Bau an die Wasserversorgung des Standorts angepasst. Trockenpflanzen haben oft kleine Blätter und dicke Kutikula.',
  ),
  fa.classify(
    'licht-schatten',
    'Ist die Pflanze eine Lichtpflanze oder eine Schattenpflanze? Ordne zu.',
    ['Lichtpflanze', 'Schattenpflanze'],
    [
      ['Löwenzahn', 0],
      ['Sonnenröschen', 0],
      ['Hänge-Birke', 0],
      ['Sauerklee', 1],
      ['Waldmeister', 1],
      ['Wurmfarn', 1],
    ],
    'Lichtpflanzen brauchen viel Licht und haben oft kleine, dicke Blätter. Schattenpflanzen haben meist dünne, große Blätter und kommen mit wenig Licht aus.',
    'Die Lichtmenge entscheidet darüber, wo eine Pflanze wachsen kann. Sonnen- und Schattenblätter unterscheiden sich im Bau.',
  ),
  fa.match(
    'winter-anpassung',
    'Wie überstehen Tiere den Winter? Ordne jeder Strategie das passende Merkmal zu. Ein Merkmal bleibt übrig.',
    ['Winterschlaf (Igel)', 'Winterruhe (Eichhörnchen)', 'Kältestarre (Frosch)', 'Vogelzug (Mauersegler)'],
    [
      'Körpertemperatur und Herzschlag sinken stark, Fettreserven werden verbraucht',
      'Körpertemperatur bleibt fast normal, zwischendurch wird Nahrung gefressen',
      'Körpertemperatur richtet sich nach der Umgebung, kaum Bewegung',
      'Wegflug in wärmere Gebiete mit mehr Nahrung',
    ],
    'Aufbau eines dicken Winterfells ohne Ruhephase',
    'Im Winter sind Nahrung und Wärme knapp. Tiere reagieren darauf mit unterschiedlichen Strategien.',
    'Im Winter sind Nahrung und Wärme knapp. Warmblüter und Wechselwarme verhalten sich deshalb sehr verschieden.',
  ),
  fa.classify(
    'beziehungen-vier',
    'Welche Beziehung zwischen den Lebewesen besteht? Ordne zu.',
    ['Parasitismus', 'Räuber–Beute', 'Konkurrenz', 'Symbiose'],
    [
      ['Zecke und Reh', 0],
      ['Luchs und Feldhase', 1],
      ['Zwei Eichenkeimlinge unter dem gleichen Altbaum', 2],
      ['Putzerfisch und Zackenbarsch', 3],
    ],
    'Der Parasit schädigt seinen Wirt, der Räuber tötet seine Beute. Konkurrenten teilen knappe Mittel, und Symbionten helfen sich gegenseitig.',
    'Biotische Faktoren wirken über Beziehungen zwischen Lebewesen. Man unterscheidet sie danach, wer Nutzen oder Schaden hat.',
  ),
  fa.cause(
    'anpassung-faktor',
    'Welche Anpassung passt zu welchem Umweltfaktor? Ordne zu. Eine Anpassung bleibt übrig.',
    [
      ['Kälte', 'Dichtes Fell und dicke Fettschicht beim Eisbär'],
      ['Wassermangel', 'Wasserspeicherndes Gewebe bei Kakteen'],
      ['Wenig Licht', 'Große, dünne Blätter bei Schattenpflanzen'],
    ],
    ['Dicke Eisschicht auf dem Blatt'],
    'Je ungünstiger ein Faktor, desto stärker wird die Anpassung ausgeprägt. Anpassungen sind durch Auslese über viele Generationen entstanden.',
    'Anpassungen betreffen Körperbau, Verhalten und Stoffwechsel. Sie sichern Überleben und Fortpflanzung unter bestimmten Bedingungen.',
  ),
  fa.mc(
    'konkurrenz-ausschluss',
    'Zwei Arten haben in einem Gebiet genau dieselben Ansprüche und teilen sich eine knappe Ressource. Was ist auf Dauer zu erwarten?',
    'Eine Art verdrängt die andere, oder sie besetzen Nischen.',
    [
      'Beide Arten bleiben mit gleich großen Populationen bestehen.',
      'Beide Arten sterben nach kurzer Zeit sofort aus.',
      'Die beiden Arten kreuzen sich und bilden eine neue Art.',
    ],
    'Gleiche Ansprüche an dieselben begrenzten Mittel führen zu starker Konkurrenz. Auf Dauer entscheiden kleine Vorteile.',
    'Dieses Prinzip erklärt, warum ähnliche Arten sich oft im Nahrungsangebot oder Lebensraum unterscheiden. Es wurde an Versuchen mit Einzellern beschrieben.',
  ),
  fa.mc(
    'flechten-staedte',
    'Strauchflechten wachsen in Großstädten mit viel Verkehr und Industrie kaum. Welche Folgerung ist sinnvoll?',
    'Flechten reagieren empfindlich auf Luftschadstoffe.',
    [
      'Flechten brauchen besonders salzhaltige Luft.',
      'Flechten sind in Städten wegen zu viel Sonne nicht lebensfähig.',
      'Flechten werden in der Stadt von Vögeln gefressen.',
    ],
    'Flechten nehmen Stoffe über ihre gesamte Oberfläche aus der Luft auf. Schadstoffe können sich dadurch in ihnen anreichern.',
    'Das Vorkommen verschiedener Flechtenarten wird zur Bewertung der Luftreinheit genutzt. Wo besonders empfindliche Arten fehlen, ist die Luft meist belastet.',
  ),
  fa.calc(
    'toleranzbreite',
    'Eine Fischart verträgt in dieser Aufgabe Wassertemperaturen von 4 °C bis 24 °C. Wie groß ist die Breite ihres Toleranzbereichs?',
    20,
    '°C',
    '24 °C − 4 °C = 20 K',
    'Die Differenz zwischen oberer und unterer Grenze beträgt 20 Grad.',
    'Die Breite des Toleranzbereichs zeigt, wie flexibel eine Art gegenüber einem Faktor ist. Je breiter, desto weiter kann sie sich verbreiten.',
  ),
  fa.text(
    'xerophyt',
    'Wie nennt man Pflanzen wie Mauerpfeffer oder Kakteen, die an trockene Standorte angepasst sind? Gib den Fachbegriff ein.',
    ['Xerophyten', 'Xerophyt', 'Trockenpflanzen'],
    'Xerophyten',
    'Solche Pflanzen speichern Wasser oder verdunsten sehr wenig, zum Beispiel durch eine dicke Wachsschicht oder durch eingesenkte Spaltöffnungen.',
    'Der Fachbegriff stammt aus dem Griechischen und bedeutet etwa „Trockenpflanze“. Er ergänzt die Einteilung der Pflanzen nach ihren Wasseransprüchen.',
  ),
)

// ═══ lb2 Treibhauseffekt und Klimawandel ═════════════════════════════════════

const kl = bank('klima', 'Wikipedia: Treibhauseffekt', 'https://de.wikipedia.org/wiki/Treibhauseffekt')

const co2Verlauf = (jahr: number) => 317 + 0.8667 * (jahr - 1960) + 0.01222 * (jahr - 1960) ** 2

const KLIMA = gen(
  kl.curve(
    'co2-reihe',
    'Seit 1958 wird der CO₂-Gehalt der Luft am Mauna Loa auf Hawaii gemessen. Die Reihe zeigt den Einfluss des Menschen auf die Atmosphäre.',
    {
      question:
        'Der Kohlenstoffdioxid-Gehalt der Luft lag in dieser Aufgabe 1960 bei etwa 317 ppm, 1990 bei etwa 354 ppm und 2020 bei etwa 413 ppm. Zeichne den Verlauf von 1960 bis 2020.',
      xAxis: { min: 1960, max: 2020, step: 10, label: 'Jahr' },
      yAxis: { min: 300, max: 440, step: 20, label: 'CO₂ in ppm' },
      target: { type: 'samples', points: Array.from({ length: 31 }, (_, i) => [1960 + 2 * i, Math.round(co2Verlauf(1960 + 2 * i) * 10) / 10] as [number, number]) },
      tolerance: { rel: 0.08 },
      features: [{ type: 'monotonic', dir: 'increasing', from: 1960, to: 2020 }],
      solution: 'Die Kurve steigt von etwa 317 auf etwa 413 ppm und wird dabei steiler.',
      explanation: 'Der Anstieg wird zunehmend schneller, weil immer mehr fossile Brennstoffe verbrannt werden.',
    },
  ),
  kl.curve(
    'co2-jahresgang',
    'Die Messreihe vom Mauna Loa zeigt neben dem langfristigen Anstieg eine regelmäßige Schwankung im Jahr. Die Nordhalbkugel hat mehr Landfläche und Vegetation als die Südhalbkugel.',
    {
      question:
        'Der CO₂-Gehalt der Luft schwankt in dieser Aufgabe im Verlauf eines Jahres um etwa 8 ppm. Er ist im Mai am höchsten (etwa 417 ppm) und im Herbst am niedrigsten (etwa 409 ppm). Zeichne den Jahresgang.',
      xAxis: { min: 1, max: 12, step: 1, label: 'Monat (1 = Januar)' },
      yAxis: { min: 405, max: 420, step: 5, label: 'CO₂ in ppm' },
      sample: pts([1, 414], [3, 416], [5, 417], [7, 414], [9, 410], [10, 409], [11, 411], [12, 413]),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 5, tol: 2 },
        { type: 'minimum', x: 9.5, tol: 2 },
      ],
      solution: 'Höchster Wert im Mai bei etwa 417 ppm, tiefster Wert im Herbst bei etwa 409 ppm.',
      explanation: 'Im Sommerhalbjahr entziehen Pflanzen der Luft CO₂ durch Fotosynthese. Im Winter wird mehr frei, als aufgenommen wird.',
    },
  ),
  kl.curve(
    'temperatur-reihe',
    'Die mittlere Temperatur der Erdoberfläche wird seit über 100 Jahren aufgezeichnet. Betrachtet wird die Abweichung vom Mittel eines Vergleichszeitraums.',
    {
      question:
        'In dieser Aufgabe liegt die Abweichung der globalen Mitteltemperatur 1900 bei etwa −0,3 °C, 1950 bei etwa 0 °C und 2020 bei etwa +1,0 °C. Zeichne den langfristigen Verlauf von 1900 bis 2020.',
      xAxis: { min: 1900, max: 2020, step: 20, label: 'Jahr' },
      yAxis: { min: -0.5, max: 1.5, step: 0.5, label: 'Abweichung in °C' },
      sample: pts([1900, -0.3], [1925, -0.2], [1950, 0], [1975, 0.05], [2000, 0.4], [2020, 1.0]),
      features: [
        { type: 'startsAt', y: -0.3, tol: 0.3 },
        { type: 'endsAt', y: 1.0, tol: 0.35 },
        { type: 'monotonic', dir: 'increasing', from: 1975, to: 2020 },
      ],
      solution: 'Die Kurve verläuft zunächst fast waagerecht und steigt dann ab 1975 deutlich bis etwa +1,0 °C.',
      explanation: 'Die Erwärmung beschleunigt sich, seit die Menge der Treibhausgase stark zunimmt.',
    },
  ),
  kl.calc(
    'co2-zunahme',
    'Vor der Industrialisierung lag der CO₂-Gehalt der Luft in dieser Aufgabe bei etwa 280 ppm, heute bei etwa 420 ppm. Um wie viel Prozent ist er gestiegen?',
    50,
    '%',
    '(420 − 280) : 280 = 0,5 = 50 %',
    'Die Zunahme beträgt 140 ppm. Bezogen auf 280 ppm sind das 50 %.',
    'Prozentuale Änderungen beziehen sich immer auf den Ausgangswert. Absolut ist der CO₂-Anteil der Luft weiterhin klein.',
  ),
  kl.calc(
    'ppm-prozent',
    'Ein CO₂-Gehalt von 420 ppm bedeutet 420 Teile je eine Million Teile Luft. Wie viel Prozent der Luft sind das?',
    0.042,
    '%',
    '420 : 1 000 000 = 0,000 42 = 0,042 %',
    '420 von einer Million entsprechen 0,042 Hundertteilen.',
    'Spurengase sind in der Luft nur in kleinen Anteilen enthalten. Trotzdem beeinflussen sie die Wärmebilanz der Erde stark.',
  ),
  kl.classify(
    'quellen',
    'Stammt die Treibhausgas-Freisetzung aus einer natürlichen Quelle oder wird sie vom Menschen verursacht? Ordne zu.',
    ['Natürliche Quelle', 'Vom Menschen verursacht'],
    [
      ['Vulkanausbruch', 0],
      ['Verdunstung von Wasser', 0],
      ['Zersetzung in Mooren', 0],
      ['Kohlekraftwerk', 1],
      ['Rodung von Regenwald durch Brandrodung', 1],
      ['Reisanbau auf gefluteten Feldern und Rinderhaltung', 1],
    ],
    'Vulkane, Verdunstung und Moore setzen auch ohne Menschen Treibhausgase frei. Kohlekraftwerke, Brandrodung, Reisanbau und Rinderhaltung kommen dagegen durch menschliche Nutzung hinzu.',
    'Der natürliche Treibhauseffekt besteht seit Jahrmillionen. Der zusätzliche, vom Menschen verstärkte Anteil verändert das Klima.',
  ),
  kl.match(
    'treibhausgase',
    'Ordne jedem Treibhausgas eine wichtige Quelle zu. Eine Quelle bleibt übrig.',
    ['Kohlenstoffdioxid', 'Methan', 'Lachgas'],
    [
      'Verbrennung von Kohle, Erdöl und Erdgas',
      'Verdauung von Wiederkäuern und Reisfelder',
      'Stickstoffdüngung in der Landwirtschaft',
    ],
    'Fotosynthese der Algen im Meer',
    'Methan und Lachgas wirken pro Molekül deutlich stärker als Kohlenstoffdioxid, kommen aber in viel kleineren Mengen vor.',
    'Mehrere Gase tragen zum Treibhauseffekt bei. Sie unterscheiden sich in Herkunft und Wirkung.',
  ),
  kl.mc(
    'treibhaus-mechanismus',
    'Wie wirken Treibhausgase in der Atmosphäre?',
    'Sie lassen Sonnenlicht durch, halten aber Wärmestrahlung zurück.',
    [
      'Sie reflektieren das gesamte Sonnenlicht zurück ins All.',
      'Sie erzeugen selbst Wärme durch ständige Verbrennung.',
      'Sie verhindern, dass es nachts kalt wird, indem sie Sonnenlicht speichern.',
    ],
    'Die Erde strahlt Wärme ab. Treibhausgase absorbieren einen Teil davon und geben ihn wieder in alle Richtungen ab, auch zur Erde zurück.',
    'Das Prinzip ähnelt dem Glas eines Gewächshauses, das Licht hereinlässt und Wärme zurückhält. Allerdings ist der Vorgang in der Atmosphäre physikalisch anders.',
  ),
  kl.mc(
    'natuerlich-wichtig',
    'Warum ist der natürliche Treibhauseffekt für das Leben auf der Erde wichtig?',
    'Ohne ihn läge die mittlere Temperatur weit unter 0 °C.',
    [
      'Er verhindert, dass die Sonne auf die Erde scheint.',
      'Er erzeugt den gesamten Sauerstoff der Luft.',
      'Er hält alle Lebewesen von der Erdoberfläche fern.',
    ],
    'Ohne Treibhausgase wäre die Erde im Mittel etwa 33 Grad kälter. Wasser läge dann überwiegend gefroren vor.',
    'Der natürliche Effekt macht die Erde bewohnbar. Das Problem ist die zusätzliche Verstärkung durch den Menschen.',
  ),
  kl.sort(
    'wirkungskette',
    'Ordne die Wirkungskette des anthropogenen Klimawandels.',
    [
      'Verbrennung fossiler Brennstoffe',
      'Mehr CO₂ in der Atmosphäre',
      'Verstärkter Treibhauseffekt',
      'Anstieg der mittleren Temperatur',
      'Schmelzen von Gletschern und Eisschilden',
    ],
    'Aus zusätzlichen Emissionen wird ein verstärkter Treibhauseffekt. Die Erwärmung führt zu Folgen wie schmelzendem Eis.',
    'Klimawandel hat mehrere Ursachen und viele Folgen. Die genannte Kette beschreibt den wichtigsten Zusammenhang.',
  ),
  kl.cause(
    'klimafolgen',
    'Welche Folge des Klimawandels passt zur Ursache? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Wärmere Winter in Mitteleuropa', 'Borkenkäfer vermehren sich stärker, Wälder werden geschädigt'],
      ['Gletscher und Eisschilde schmelzen', 'Der Meeresspiegel steigt'],
      ['Mehr Hitze- und Trockenperioden', 'Ernteausfälle und Wassermangel nehmen zu'],
    ],
    ['Die Nächte werden überall länger'],
    'Wärme verändert Lebensbedingungen: Insekten überleben milde Winter, und Eis geht verloren. Trockenheit schwächt Pflanzen.',
    'Die Folgen sind regional verschieden. In Mitteleuropa zählen Dürren und Starkregen zu den spürbarsten Auswirkungen.',
  ),
  kl.multi(
    'klimaschutz',
    'Welche Maßnahmen können zum Klimaschutz beitragen? Wähle alle zutreffenden aus.',
    ['Ausbau von Sonnen- und Windenergie', 'Wärmedämmung von Gebäuden', 'Kurze Wege mit Fahrrad oder Bahn', 'Aufforstung geeigneter Flächen'],
    ['Mehr Kohlekraftwerke betreiben', 'Heizungen ganzjährig auf höchster Stufe', 'Moore trockenlegen'],
    'Erneuerbare Energien, weniger Heizenergie und Bewegung ohne Auto verringern Emissionen. Neue Wälder binden Kohlenstoff. Kohlekraftwerke und trockengelegte Moore setzen Kohlenstoffdioxid frei.',
    'Klimaschutz wirkt auf mehreren Ebenen, von persönlichen Entscheidungen bis zu Gesetzen. Auch Anpassung an die Folgen gehört dazu.',
  ),
  kl.multi(
    'folgen-sachsen',
    'Welche Entwicklungen sind in Sachsen in den letzten Jahrzehnten beobachtet worden und passen zum Klimawandel? Wähle alle zutreffenden aus.',
    ['Frühere Blüte von Obstbäumen', 'Häufigere Trockenjahre', 'Mehr Borkenkäferschäden an Fichten'],
    ['Dauerhaft schneereichere Winter im Flachland', 'Spätere Blüte aller Pflanzen', 'Abnahme der Sommertage'],
    'Langzeitbeobachtungen zeigen frühere Vegetationsperioden und vermehrte Dürren. Fichtenwälder werden durch Trockenheit und Käfer stark geschädigt.',
    'Regionale Daten aus Wetter- und Phänologie-Beobachtungen liefern Belege für den Klimawandel. Einzelne Jahre können davon abweichen, wichtig ist der langfristige Trend.',
  ),
  kl.mc(
    'phaenologie-apfel',
    'Die Apfelblüte beginnt in Deutschland im Mittel seit Jahrzehnten früher. Was lässt sich daraus schließen?',
    'Die Vegetationsperiode verschiebt sich mit der Erwärmung.',
    [
      'Äpfel brauchen heute deutlich weniger Licht.',
      'Die Bienen blühen schon früher als die Äpfel.',
      'Der Boden ist im Frühjahr deutlich nährstoffreicher.',
    ],
    'Pflanzen reagieren auf Wärme. Je früher im Jahr es warm wird, desto früher beginnen Knospenaufbruch und Blüte.',
    'Phänologische Langzeitreihen sind ein Hinweis auf die Erwärmung. Sie stammen oft von ehrenamtlichen Beobachtern.',
  ),
  kl.calc(
    'meeresspiegel',
    'Der Meeresspiegel steigt in dieser Aufgabe im Mittel um 3 mm pro Jahr. Wie viele Zentimeter sind das in 30 Jahren?',
    9,
    'cm',
    '3 mm · 30 = 90 mm = 9 cm',
    '90 Millimeter entsprechen 9 Zentimetern.',
    'Auch kleine jährliche Änderungen summieren sich im Lauf der Zeit. Der Anstieg betrifft vor allem tief liegende Küstenregionen.',
  ),
  kl.text(
    'treibhausgas-hauptgas',
    'Welches Gas ist das wichtigste vom Menschen zusätzlich freigesetzte Treibhausgas? Gib den Namen oder die Formel ein.',
    ['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2', 'CO₂'],
    'Kohlenstoffdioxid (CO₂)',
    'Dieses Gas entsteht, wenn kohlenstoffhaltige Stoffe verbrannt werden.',
    'Es wird in großen Mengen von Kraftwerken, Verkehr und Industrie freigesetzt. Auch Abholzung trägt dazu bei.',
  ),
  kl.mc(
    'nachhaltigkeit',
    'Was bedeutet nachhaltiges Handeln?',
    'Ressourcen so nutzen, dass sie künftigen Generationen bleiben.',
    [
      'So viel wie möglich verbrauchen, solange es noch etwas gibt.',
      'Alles Neue sofort durch Altes ersetzen.',
      'Nur Dinge benutzen, die weniger als einen Euro kosten.',
    ],
    'Nachhaltigkeit verbindet Umwelt, Wirtschaft und Soziales. Ein klassisches Beispiel ist der Wald, in dem nicht mehr Holz geerntet wird, als nachwächst.',
    'Der Begriff stammt ursprünglich aus der Forstwirtschaft. Heute wird er auf viele Bereiche angewendet.',
  ),
  kl.cloze(
    'treibhaus-luecke',
    'Ergänze die fehlenden Begriffe.',
    'Durch die Verbrennung von Kohle, Erdöl und Erdgas steigt der Gehalt an ___ in der Luft. Dadurch wird der ___ verstärkt und es wird wärmer.',
    [['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2'], ['Treibhauseffekt']],
    'Mehr Treibhausgase halten mehr Wärme zurück und erwärmen die Erde zusätzlich.',
    'Der zusätzliche Anteil kommt zum natürlichen Effekt hinzu. Er ist Gegenstand internationaler Klimaverhandlungen.',
  ),
)

// ═══ lb2 Menschlicher Einfluss auf Gewässer ══════════════════════════════════

const gm = bank('gmensch', 'Wikipedia: Eutrophierung', 'https://de.wikipedia.org/wiki/Eutrophierung')

const tagSauerstoff = [
  [0, 3],
  [3, 2],
  [5, 1.5],
  [8, 4.5],
  [11, 9],
  [14, 12],
  [17, 10],
  [20, 6],
  [24, 3],
] as Array<[number, number]>
const flussSauerstoff = [
  [0, 10],
  [10, 10],
  [14, 6.5],
  [18, 4],
  [24, 5.5],
  [30, 7.5],
  [40, 9],
] as Array<[number, number]>

const GEWAESSER_MENSCH = gen(
  gm.sort(
    'eutrophierung-kette',
    'Ordne die Folgen eines starken Nährstoffeintrags in einen See.',
    [
      'Düngerreste gelangen in den See',
      'Algen vermehren sich massenhaft',
      'Das Wasser wird trüb, Licht erreicht die Tiefe nicht mehr',
      'Abgestorbene Algen sinken und werden abgebaut',
      'Sauerstoff in der Tiefe wird aufgebraucht, Fische sterben',
    ],
    'Mit den Nährstoffen wachsen zunächst die Algen. Beim Abbau der abgestorbenen Algen verbrauchen Bakterien viel Sauerstoff.',
    'Der Vorgang wird Eutrophierung genannt. Die Gewässer können dadurch ihr natürliches Gleichgewicht verlieren.',
  ),
  gm.curve(
    'tagesgang-o2',
    'Algen und Wasserpflanzen betreiben Fotosynthese und atmen auch. Der Sauerstoffgehalt eines Gewässers hängt von beiden Vorgängen ab.',
    {
      question:
        'In einem nährstoffreichen Teich schwankt der Sauerstoffgehalt in dieser Aufgabe an einem Sommertag zwischen etwa 1,5 mg je Liter am frühen Morgen und etwa 12 mg je Liter am Nachmittag. Zeichne den Verlauf über 24 Stunden.',
      xAxis: { min: 0, max: 24, step: 3, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 14, step: 2, label: 'Sauerstoff in mg/L' },
      sample: tagSauerstoff,
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 14, tol: 3.5 },
        { type: 'minimum', x: 5, tol: 4 },
      ],
      solution: 'Tiefster Wert gegen Morgen bei etwa 1,5 mg/L, Höhepunkt am Nachmittag bei etwa 12 mg/L, danach Absinken.',
      explanation: 'Am Nachmittag ist die Fotosynthese am stärksten. In der Nacht fehlt sie, und der Sauerstoff sinkt, bei vielen Algen besonders stark.',
    },
  ),
  gm.curve(
    'fluss-selbstreinigung',
    'Gelangen Abwässer mit viel organischem Material in einen Fluss, verbrauchen Bakterien beim Abbau Sauerstoff. Auch Verwirbelungen und Pflanzen beeinflussen den Gehalt.',
    {
      question:
        'Ein Fluss hat in dieser Aufgabe oberhalb der Einleitung (Kilometer 10) etwa 10 mg Sauerstoff je Liter. Danach sinkt der Gehalt auf etwa 4 mg je Liter und steigt auf den folgenden Kilometern wieder auf etwa 9 mg je Liter. Zeichne den Verlauf entlang der Fließstrecke.',
      xAxis: { min: 0, max: 40, step: 5, label: 'Fließstrecke in km' },
      yAxis: { min: 0, max: 12, step: 2, label: 'Sauerstoff in mg/L' },
      sample: flussSauerstoff,
      features: [
        { type: 'extremaCount', kind: 'min', count: 1 },
        { type: 'minimum', x: 18, tol: 7 },
        { type: 'startsAt', y: 10, tol: 1.8 },
        { type: 'endsAt', y: 9, tol: 2 },
      ],
      solution: 'Gleichbleibend hoch bis Kilometer 10, dann ein Tal bei etwa 4 mg/L, danach wieder Anstieg auf etwa 9 mg/L.',
      explanation: 'Der Abbau der Abwasserstoffe zehrt Sauerstoff. Mit zunehmender Entfernung ist das Material abgebaut, und das Wasser nimmt wieder Sauerstoff auf.',
    },
  ),
  gm.classify(
    'wassergueteorganismen',
    'Zeigt das Tier eher sauberes Wasser oder starke Belastung an? Ordne zu.',
    ['Sauberes, sauerstoffreiches Wasser', 'Stark belastetes Wasser'],
    [
      ['Steinfliegenlarve', 0],
      ['Eintagsfliegenlarve', 0],
      ['Bachflohkrebs', 0],
      ['Rote Zuckmückenlarve', 1],
      ['Schlammröhrenwurm', 1],
      ['Rattenschwanzlarve', 1],
    ],
    'Steinfliegen- und Eintagsfliegenlarven brauchen viel Sauerstoff. Zuckmückenlarven und Schlammröhrenwürmer kommen mit sehr wenig Sauerstoff aus.',
    'Anhand der Kleintiere im Gewässer lässt sich die Gewässergüte bestimmen. Man nennt sie Zeigerorganismen.',
  ),
  gm.sort(
    'klaeranlage',
    'Ordne die Stationen einer Kläranlage in der Reihenfolge, in der das Abwasser sie durchläuft.',
    [
      'Rechen und Sandfang',
      'Vorklärbecken',
      'Belebungsbecken mit Bakterien',
      'Nachklärbecken',
      'Ablauf in den Fluss',
    ],
    'Zuerst werden grobe Stoffe abgetrennt, dann bauen Bakterien gelöste Stoffe ab. Zum Schluss setzen sich die Schlammflocken ab, und das gereinigte Wasser fließt ab.',
    'Eine Kläranlage ahmt die Selbstreinigung eines Gewässers nach, nur wesentlich schneller. Die Stufen werden mechanisch, biologisch und chemisch genannt.',
  ),
  gm.match(
    'reinigungsstufen',
    'Ordne jeder Reinigungsstufe ihre Aufgabe zu. Eine Aufgabe bleibt übrig.',
    ['Mechanische Stufe', 'Biologische Stufe', 'Chemische Stufe'],
    [
      'Grobe Stoffe wie Papier und Sand werden abgetrennt',
      'Bakterien bauen gelöste organische Stoffe ab',
      'Fällmittel binden Phosphat aus dem Abwasser',
    ],
    'Das Abwasser wird verdampft und als Wolke abgegeben',
    'In der biologischen Stufe wird Sauerstoff in das Becken eingeblasen, damit Bakterien optimal arbeiten können.',
    'Die verschiedenen Stufen entfernen unterschiedliche Stoffe. Erst alle zusammen ergeben sauberes Wasser.',
  ),
  gm.cause(
    'quellen-folgen',
    'Welche Folge kann der Eintrag für das Gewässer haben? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Dünger von Äckern wird in den Bach gespült', 'Algen und Wasserpflanzen wachsen übermäßig'],
      ['Ein Kraftwerk leitet erwärmtes Kühlwasser ein', 'Das Wasser enthält weniger Sauerstoff'],
      ['Altöl gelangt in einen Teich', 'Ein Ölfilm behindert den Gasaustausch'],
    ],
    ['Das Wasser wird besonders sauber'],
    'Jeder Eintrag verändert einen Umweltfaktor des Gewässers. Pflanzenwachstum, Sauerstoff und Licht hängen eng zusammen.',
    'Gewässer reagieren empfindlich auf Stoffe und Wärme, die der Mensch einträgt. Kleine Mengen können sich über Jahre ansammeln.',
  ),
  gm.multi(
    'gewaesserschutz',
    'Welche Maßnahmen schützen Gewässer? Wähle alle zutreffenden aus.',
    ['Bepflanzte Pufferstreifen am Ufer', 'Kläranlagen mit biologischer Reinigung', 'Phosphatfreie Waschmittel', 'Renaturierung begradigter Bäche'],
    ['Entsorgung von Altmedikamenten im Abfluss', 'Düngen bei starkem Regen', 'Begradigung und Betonierung der Ufer'],
    'Pufferstreifen halten Dünger zurück, Kläranlagen und phosphatfreie Waschmittel verringern die Nährstofflast. Renaturierung schafft naturnahe Lebensräume.',
    'Gewässerschutz setzt an vielen Stellen an: bei Landwirtschaft, Haushalten und Industrie. Die Wasserrahmenrichtlinie der EU setzt dafür Ziele.',
  ),
  gm.multi(
    'abfluss',
    'Was gehört nicht in den Abfluss? Wähle alle zutreffenden aus.',
    ['Reste von Medikamenten', 'Farbreste und Lösungsmittel', 'Altes Speisefett und Öl'],
    ['Kaltes Leitungswasser', 'Normale Mengen Spülwasser'],
    'Medikamente, Lacke und Fette lassen sich in Kläranlagen nur schlecht oder gar nicht entfernen. Sie gehören in den Restmüll, in Sammelstellen oder in die Schadstoffsammlung.',
    'Viele Stoffe gelangen über den Abfluss in die Kläranlage und von dort teilweise in Flüsse. Fett verstopft zudem Rohre.',
  ),
  gm.calc(
    'phosphor-einwohner',
    'Jeder Einwohner scheidet in dieser Aufgabe täglich etwa 3 g Phosphor aus. Wie viel Kilogramm Phosphor gelangen pro Tag mit dem Abwasser einer Stadt mit 20 000 Einwohnern in die Kläranlage?',
    60,
    'kg',
    '3 g · 20 000 = 60 000 g = 60 kg',
    'Je Person 3 g, zusammen 60 000 g. Das sind 60 kg.',
    'Phosphor ist ein Pflanzennährstoff. In Gewässern kann er das Wachstum von Algen stark fördern.',
  ),
  gm.calc(
    'wasserverbrauch',
    'Eine Familie mit 4 Personen verbraucht in dieser Aufgabe je Person 120 Liter Wasser am Tag. Wie viele Liter sind das in einer Woche?',
    3360,
    'Liter',
    '120 · 4 · 7 = 3 360 Liter',
    '120 Liter mal 4 Personen sind 480 Liter am Tag, in sieben Tagen 3 360 Liter.',
    'Haushalte benötigen Wasser zum Duschen, für die Toilette und zum Kochen. Wassersparen entlastet auch die Kläranlagen.',
  ),
  gm.mc(
    'ph-bereich',
    'In welchem Bereich liegt der pH-Wert der meisten gesunden Gewässer?',
    'Zwischen 6,5 und 8,5, also nahezu neutral',
    [
      'Zwischen 0 und 2, also stark sauer',
      'Zwischen 12 und 14, also stark basisch',
      'Immer genau bei 7,0, also völlig neutral',
    ],
    'Der pH-Wert beschreibt, wie sauer oder basisch Wasser ist. Viele Wasserlebewesen reagieren empfindlich auf Abweichungen.',
    'Zusammen mit Leitfähigkeit und Sauerstoffgehalt gehört der pH-Wert zu den einfachen Messgrößen der Gewässeruntersuchung. Zur Messung genügen Teststreifen oder Messgeräte.',
  ),
  gm.mc(
    'umkippen',
    'Was bedeutet es, wenn ein See „umkippt“?',
    'Der Sauerstoff ist aufgebraucht und die Fische sterben.',
    [
      'Der See kippt auf eine Seite und läuft aus.',
      'Das Wasser färbt sich blau und wird glasklar.',
      'Die Wassertemperatur sinkt plötzlich auf 4 °C ab.',
    ],
    'Nach starker Algenvermehrung und deren Abbau fehlt es an Sauerstoff. Dann überwiegen Prozesse, die ohne Sauerstoff ablaufen.',
    'Das Umkippen ist meist die Folge von Nährstoffüberschuss und warmem, windstillem Wetter. Es kann sich innerhalb weniger Tage zeigen.',
  ),
  gm.mc(
    'schutzgebiet-sachsen',
    'Welches Schutzgebiet in Sachsen ist besonders für seine Teiche und Heide bekannt?',
    'Biosphärenreservat Oberlausitzer Heide- und Teichlandschaft',
    [
      'Nationalpark Wattenmeer an der Nordseeküste',
      'Nationalpark Harz mit dem Brocken im Mittelgebirge',
      'Biosphärenreservat Südost-Rügen an der Ostsee',
    ],
    'Die Oberlausitzer Teichlandschaft wird seit Jahrhunderten zur Fischzucht genutzt. Sie ist Rastplatz für viele Zugvögel und Heimat seltener Arten.',
    'In Sachsen gibt es mehrere Großschutzgebiete. Dazu zählen auch der Nationalpark Sächsische Schweiz und das Biosphärenreservat Oberlausitz.',
  ),
  gm.text(
    'eutrophierung-begriff',
    'Wie heißt die übermäßige Anreicherung eines Gewässers mit Nährstoffen? Gib den Fachbegriff ein.',
    ['Eutrophierung', 'die Eutrophierung'],
    'Eutrophierung',
    'Der Begriff stammt aus dem Griechischen und bedeutet etwa „gut genährt“. Er beschreibt eine Entwicklung, die natürlich vorkommt, aber vom Menschen stark beschleunigt wird.',
    'Hauptverursacher sind Landwirtschaft und Abwasser. Besonders wirksam wirken Phosphate und Nitrate.',
  ),
  gm.cloze(
    'selbstreinigung',
    'Ergänze die fehlenden Wörter.',
    'Bei der Selbstreinigung eines Gewässers bauen ___ organische Stoffe ab. Dafür verbrauchen sie ___ .',
    [['Bakterien', 'Mikroorganismen', 'Destruenten'], ['Sauerstoff']],
    'Der Abbau braucht Sauerstoff. Deshalb sinkt der Gehalt im Wasser nach einer Abwassereinleitung zunächst ab.',
    'Gewässer können nur begrenzt belastet werden. Wird zu viel eingeleitet, bricht die Selbstreinigung zusammen.',
  ),
)

// ═══ Wahlbereich Mikrokosmos Wiese ═══════════════════════════════════════════

const wi = bank('wiese', 'Wikipedia: Wiese', 'https://de.wikipedia.org/wiki/Wiese')

const artenMahd = (m: number) => 25 + 25 * Math.exp(-(((m - 2) / 1.5) ** 2)) - 3 * Math.max(0, m - 3)

const WIESE = gen(
  wi.classify(
    'wiesentiere-aufgaben',
    'Welche Aufgabe hat das Tier im Ökosystem Wiese? Ordne zu.',
    ['Bestäuber', 'Pflanzenfresser', 'Räuber', 'Zersetzer'],
    [
      ['Honigbiene', 0],
      ['Feldgrille', 1],
      ['Marienkäfer', 2],
      ['Regenwurm', 3],
    ],
    'Die Biene sammelt Nektar und überträgt Pollen, die Grille frisst Gräser und Kräuter. Der Marienkäfer jagt Blattläuse, der Regenwurm verwertet abgestorbene Pflanzenreste.',
    'Auf einer Wiese leben Tiere mit sehr verschiedenen Aufgaben. Gemeinsam halten sie das Ökosystem im Gleichgewicht.',
  ),
  wi.classify(
    'wiesenpflanzen-gruppen',
    'Zu welcher Pflanzengruppe gehört die Wiesenpflanze? Ordne zu.',
    ['Süßgräser', 'Schmetterlingsblütler', 'Korbblütler'],
    [
      ['Knaulgras', 0],
      ['Wiesenschwingel', 0],
      ['Rotklee', 1],
      ['Hornklee', 1],
      ['Wiesen-Margerite', 2],
      ['Löwenzahn', 2],
    ],
    'Gräser haben unscheinbare Blüten, Kleearten tragen Blüten nach Schmetterlingsform, und Korbblütler besitzen viele kleine Blüten in einem Körbchen.',
    'Pflanzenfamilien lassen sich oft schon an der Blütenform erkennen. Das erleichtert das Bestimmen im Gelände.',
  ),
  wi.food(
    'netz-blumenwiese',
    'Nahrungsbeziehungen auf einer Blumenwiese bilden ein Netz. Das Netz zeigt, wer wen frisst.',
    {
      question: 'Zeichne das Nahrungsnetz einer Blumenwiese.',
      nodes: [
        { id: 'gras', label: 'Gräser', level: 0, col: 0.6 },
        { id: 'mar', label: 'Margerite', level: 0, col: 3.4 },
        { id: 'heu', label: 'Heuschrecke', level: 1, col: 0.6 },
        { id: 'raupe', label: 'Raupe', level: 1, col: 3.4 },
        { id: 'spinne', label: 'Wespenspinne', level: 2, col: 0.6 },
        { id: 'star', label: 'Star', level: 2, col: 3.4 },
      ],
      edges: [
        ['gras', 'heu'],
        ['mar', 'raupe'],
        ['heu', 'spinne'],
        ['heu', 'star'],
        ['raupe', 'star'],
      ],
      givenEdges: [['mar', 'raupe']],
      solution: 'Gräser → Heuschrecke; Margerite → Raupe; Heuschrecke → Wespenspinne; Heuschrecke → Star; Raupe → Star',
      explanation: 'Heuschrecke und Raupe fressen Pflanzen. Die Spinne fängt Heuschrecken, der Star frisst Heuschrecken und Raupen.',
    },
  ),
  wi.match(
    'bestaeubung',
    'Wie werden diese Wiesenpflanzen bestäubt? Ordne zu. Eine Möglichkeit bleibt übrig.',
    ['Wiesenfuchsschwanz (Gras)', 'Rotklee', 'Wiesen-Margerite'],
    [
      'Wind überträgt den Pollen',
      'Hummeln mit langem Rüssel erreichen den Nektar',
      'Fliegen und Käfer finden den Nektar offen zugänglich',
    ],
    'Wasser trägt den Pollen',
    'Blüten sind an ihre Bestäuber angepasst. Offene Scheibenblüten sind leicht zugänglich, enge Kronröhren nur für Insekten mit langem Rüssel.',
    'Für die Fortpflanzung vieler Pflanzen sind Insekten wichtig. Gräser sind dagegen durch ihre kleinen Blüten auf den Wind angewiesen.',
  ),
  wi.cause(
    'mahd-folgen',
    'Wie wirkt sich die Nutzung auf die Wiese aus? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Mahd ein- bis zweimal im Jahr', 'Viele Blütenpflanzen und Insekten finden Platz'],
      ['Sehr häufiges Mähen und starke Düngung', 'Wenige schnellwüchsige Gräser verdrängen die Blumen'],
      ['Mahd bleibt über Jahre aus', 'Büsche wachsen auf, die Wiese verbuscht'],
    ],
    ['Es wachsen sofort Tropenpflanzen'],
    'Mahd verhindert, dass Gehölze aufkommen. Zu viel Dünger fördert wenige konkurrenzstarke Arten.',
    'Wiesen sind Kulturlandschaft, die vom Menschen gepflegt wird. Wie sie genutzt wird, bestimmt die Pflanzen- und Tierwelt.',
  ),
  wi.curve(
    'artenzahl-mahd',
    'Die Artenzahl einer Wiese hängt davon ab, wie oft sie genutzt wird. Auch Düngung und Standort spielen eine Rolle.',
    {
      question:
        'Eine Wiese wird in dieser Aufgabe unterschiedlich oft pro Jahr gemäht. Am artenreichsten ist sie bei etwa zwei Schnitten (rund 50 Arten). Ohne Mahd sind es etwa 25 Arten, bei sechs Schnitten nur noch etwa 20. Zeichne die Artenzahl in Abhängigkeit von der Zahl der Mahden.',
      xAxis: { min: 0, max: 6, step: 1, label: 'Mahden pro Jahr' },
      yAxis: { min: 0, max: 60, step: 10, label: 'Artenzahl je Probefläche' },
      sample: samples(artenMahd, 0, 6, 24),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 2, tol: 1 },
        { type: 'endsAt', y: 20, tol: 12 },
      ],
      solution: 'Kurve mit einem Höhepunkt bei etwa zwei Mahden und niedrigeren Werten an beiden Rändern.',
      explanation: 'Weder völlige Ruhe noch ständiges Mähen sind günstig. Mittlere Nutzung bietet vielen Arten Raum.',
    },
  ),
  wi.calc(
    'quadratmethode',
    'Auf vier Probeflächen von je 1 m² zählen Schüler in dieser Aufgabe 7, 9, 11 und 13 Margeriten. Wie viele Margeriten wachsen auf einer Wiese von 500 m² hochgerechnet?',
    5000,
    'Margeriten',
    '(7 + 9 + 11 + 13) : 4 = 10 je m²; 10 · 500 = 5 000',
    'Der Mittelwert beträgt 10 Pflanzen je m². Auf 500 m² sind das 5 000.',
    'Bei Pflanzen zählt man auf Probeflächen und rechnet auf die gesamte Fläche hoch. Je mehr Probeflächen, desto genauer ist das Ergebnis.',
  ),
  wi.multi(
    'artenreiche-wiese',
    'Woran erkennt man eine artenreiche Blumenwiese? Wähle alle zutreffenden aus.',
    ['Viele verschiedene Kräuter blühen nacheinander', 'Wenig oder kein Dünger', 'Ein- bis zweimal Mahd im Jahr'],
    ['Dichter, einheitlicher Rasen', 'Wöchentliches Mulchen', 'Starke Düngung mit Gülle'],
    'Magere Böden und selten gemähte Flächen bieten vielen Arten Platz. Fette, häufig gemähte Flächen werden von wenigen Gräsern bestimmt.',
    'Artenreiche Wiesen sind Lebensraum für zahlreiche Insekten und Vögel. Sie gehören zu den gefährdeten Lebensräumen Mitteleuropas.',
  ),
  wi.mc(
    'mikroklima-boden',
    'An einem sonnigen Sommertag ist die Luft direkt über dem Wiesenboden zwischen den Halmen tagsüber meist anders als einen Meter höher. Welche Aussage trifft zu?',
    'Zwischen den Halmen ist es windgeschützter und oft feuchter.',
    [
      'Zwischen den Halmen weht stärkerer Wind als in der Höhe.',
      'Die Temperatur ist überall in der Wiese gleich hoch.',
      'Zwischen den Halmen ist es stets kälter als in einem Meter Höhe.',
    ],
    'Pflanzen bremsen den Wind und beeinflussen Temperatur und Luftfeuchte. Der Bereich über dem Boden ist ein Lebensraum mit eigenem Kleinklima.',
    'Kleinklima beschreibt die Bedingungen in einem kleinen Raum. Kleine Tiere nutzen es zur Wärme- und Feuchteregelung.',
  ),
  wi.cloze(
    'wiese-mensch',
    'Ergänze die fehlenden Wörter.',
    'Die meisten Wiesen in Mitteleuropa sind vom Menschen geschaffen. Ohne ___ würden sie sich im Lauf der Zeit zu ___ entwickeln.',
    [['Mahd', 'Beweidung', 'Nutzung', 'Pflege'], ['Wald', 'Wäldern', 'Gehölzen']],
    'Mahd und Beweidung halten den Wald zurück, der unter natürlichen Bedingungen in Mitteleuropa die Landschaft prägen würde.',
    'Wiesen sind Kulturlandschaft. Die Nutzung durch den Menschen bestimmt, wie lange sie in ihrer Form bestehen.',
  ),
  wi.text(
    'heu',
    'Wie nennt man das getrocknete Gras, das als Winterfutter für Rinder und Pferde verwendet wird? Gib das Wort ein.',
    ['Heu', 'das Heu'],
    'Heu',
    'Das Gras wird gemäht, einige Tage auf der Wiese getrocknet und dann eingefahren.',
    'Trocknen verhindert, dass es schimmelt. So lassen sich Vorräte für den Winter anlegen.',
  ),
  wi.mc(
    'bluehstreifen',
    'Warum werden am Rand von Äckern Blühstreifen mit verschiedenen Wildblumen angelegt?',
    'Sie bieten Insekten Nahrung und Unterschlupf.',
    [
      'Sie dienen als Futter für Hochleistungskühe.',
      'Sie verhindern, dass Wasser in den Boden sickert.',
      'Sie erhöhen den Stickstoffgehalt der Luft.',
    ],
    'Blühstreifen versorgen Bestäuber über längere Zeit mit Nektar und Pollen. Nützlinge wie Marienkäfer überwintern dort.',
    'Die Landwirtschaft kann mit solchen Maßnahmen die Biodiversität unterstützen. Sie reduzieren zudem den Einsatz von Spritzmitteln.',
  ),
  wi.multi(
    'wiesenschichten-tiere',
    'Welche Tiere leben überwiegend im Boden einer Wiese? Wähle alle zutreffenden aus.',
    ['Regenwurm', 'Maulwurf', 'Engerling, die Käferlarve'],
    ['Honigbiene', 'Schwalbenschwanz', 'Mäusebussard'],
    'Regenwürmer, Maulwürfe und Engerlinge graben im Boden. Bienen, Schmetterlinge und Greifvögel halten sich über dem Boden auf.',
    'Der Boden einer Wiese ist ein eigener Lebensraum mit vielen Bewohnern. Sie lockern ihn auf und mischen organisches Material ein.',
  ),
  wi.mc(
    'streuobst',
    'Warum gelten Streuobstwiesen als besonders wertvolle Lebensräume?',
    'Wiese und Altbäume bieten Nahrung und Nistplätze.',
    [
      'Sie bestehen nur aus einer einzigen Obstsorte.',
      'Sie sind meist mit Folie abgedeckt und eingezäunt.',
      'Sie werden regelmäßig mit Pflanzenschutzmitteln besprüht.',
    ],
    'Höhlen in alten Obstbäumen dienen etwa Steinkäuzen und Fledermäusen. Darunter wächst eine blütenreiche Wiese.',
    'Streuobstwiesen sind in Mitteleuropa selten geworden. Viele alte Sorten bleiben dort erhalten.',
  ),
  wi.text(
    'bestaeuber-begriff',
    'Wie nennt man Tiere wie Bienen und Hummeln, die beim Blütenbesuch Pollen von Blüte zu Blüte tragen? Gib den Begriff im Plural ein.',
    ['Bestäuber', 'Bestäuberinsekten'],
    'Bestäuber',
    'Diese Tiere übertragen Pollen und ermöglichen so die Befruchtung der Pflanzen.',
    'Viele Wiesenblumen sind auf solche Besucher angewiesen. Als Gegenleistung finden die Tiere Nektar und Pollen.',
  ),
  wi.calc(
    'blueten-besuche',
    'Eine Honigbiene besucht in dieser Aufgabe auf einem Sammelflug 400 Blüten. Wie viele Blüten besucht sie an einem Tag mit 5 solchen Flügen?',
    2000,
    'Blüten',
    '400 · 5 = 2 000',
    'Fünf Flüge mit je 400 Blüten ergeben 2 000 Blüten.',
    'Bienen sammeln Nektar und Pollen für das Volk. Dabei bestäuben sie viele Pflanzen, ohne es zu beabsichtigen.',
  ),
)

// ═══ Wahlbereich Mannigfaltigkeit der Pilze ══════════════════════════════════

const pi = bank('pilze', 'Wikipedia: Pilze', 'https://de.wikipedia.org/wiki/Pilze')

const PILZE = gen(
  pi.match(
    'pilzteile',
    'Ordne den Bestandteilen eines Pilzes die richtige Bedeutung zu. Eine Bedeutung bleibt übrig.',
    ['Hyphe', 'Myzel', 'Fruchtkörper', 'Spore'],
    [
      'Einzelner Pilzfaden',
      'Unterirdisches Geflecht aus vielen Pilzfäden',
      'Sichtbarer Teil, der Sporen bildet',
      'Einzelne Zelle zur Verbreitung und Fortpflanzung',
    ],
    'Wurzel mit Wurzelhaaren',
    'Der größte Teil des Pilzes liegt im Boden oder im Holz. Der Hut mit Stiel ist nur das Organ zur Sporenverbreitung.',
    'Pilze bestehen meist aus feinen Fäden. Sie sind weder Pflanzen noch Tiere, sondern bilden ein eigenes Reich.',
  ),
  pi.sort(
    'pilz-entwicklung',
    'Ordne die Entwicklung eines Hutpilzes in der richtigen Reihenfolge.',
    ['Spore keimt aus', 'Pilzfäden bilden ein Geflecht', 'Fruchtkörper wächst heran', 'Sporen werden freigesetzt'],
    'Aus einer Spore wächst zunächst ein Fadengeflecht. Unter geeigneten Bedingungen wächst daraus ein Fruchtkörper, der neue Sporen bildet.',
    'Der Lebenszyklus der Pilze verläuft über ein Fadengeflecht im Verborgenen. Der Fruchtkörper erscheint nur zeitweise.',
  ),
  pi.classify(
    'ernaehrung-pilze',
    'Wie ernährt sich der Pilz? Ordne zu.',
    ['Zersetzer toter Stoffe', 'Partner an Baumwurzeln (Mykorrhiza)', 'Schmarotzer an lebenden Pflanzen'],
    [
      ['Wiesenchampignon', 0],
      ['Austernseitling auf Totholz', 0],
      ['Steinpilz', 1],
      ['Fliegenpilz', 1],
      ['Echter Mehltau', 2],
      ['Mutterkorn an Roggen', 2],
    ],
    'Champignon und Seitling bauen totes organisches Material ab. Steinpilz und Fliegenpilz leben mit Bäumen zusammen. Mehltau und Mutterkorn schädigen lebende Pflanzen.',
    'Pilze besitzen kein Chlorophyll und sind auf organische Nahrung angewiesen. Daraus ergeben sich verschiedene Lebensweisen.',
  ),
  pi.multi(
    'pilzmerkmale',
    'Welche Merkmale treffen auf Pilze zu? Wähle alle zutreffenden aus.',
    ['Keine Fotosynthese', 'Zellwand enthält Chitin', 'Aufnahme organischer Nährstoffe aus der Umgebung'],
    ['Zellwand aus Zellulose wie bei Pflanzen', 'Besitz von Chloroplasten', 'Fortbewegung mit Muskeln'],
    'Pilze nehmen Nährstoffe über ihre Fäden auf und sind nicht zur Fotosynthese fähig. Chitin kommt auch im Panzer der Insekten vor.',
    'Pilze nehmen im System der Lebewesen eine Sonderstellung ein. Sie sind näher mit Tieren als mit Pflanzen verwandt.',
  ),
  pi.mc(
    'mykorrhiza',
    'Was versteht man unter Mykorrhiza?',
    'Eine Lebensgemeinschaft zwischen Pilz und Baumwurzel.',
    [
      'Eine Erkrankung der Baumwurzel durch Pilzbefall.',
      'Ein besonders großer Fruchtkörper am Waldboden.',
      'Eine Pilzart, die nur auf Totholz wächst.',
    ],
    'Der Pilz vergrößert die Aufnahmefläche der Wurzeln für Wasser und Mineralstoffe. Der Baum liefert ihm im Gegenzug Zucker aus der Fotosynthese.',
    'Viele Waldbäume sind auf Mykorrhiza angewiesen. Daher wachsen bestimmte Pilze nur in der Nähe bestimmter Baumarten.',
  ),
  pi.classify(
    'huttypen',
    'Hat der Pilz unter dem Hut Lamellen oder Röhren? Ordne zu.',
    ['Lamellenpilz', 'Röhrenpilz'],
    [
      ['Wiesenchampignon', 0],
      ['Fliegenpilz', 0],
      ['Parasol', 0],
      ['Steinpilz', 1],
      ['Maronenröhrling', 1],
      ['Rotkappe', 1],
    ],
    'Unter dem Hut tragen die einen Pilze blättrige Lamellen, die anderen ein Röhrengeflecht mit kleinen Öffnungen.',
    'Der Bau des Hutes hilft bei der Bestimmung. Allein genügt er aber nicht, um essbare von giftigen Pilzen zu unterscheiden.',
  ),
  pi.classify(
    'giftig-essbar',
    'Ist der Pilz essbar oder giftig? Ordne zu.',
    ['Essbar', 'Giftig'],
    [
      ['Steinpilz', 0],
      ['Pfifferling', 0],
      ['Maronenröhrling', 0],
      ['Grüner Knollenblätterpilz', 1],
      ['Pantherpilz', 1],
      ['Fliegenpilz', 1],
    ],
    'Der Grüne Knollenblätterpilz ist der Pilz mit den meisten tödlichen Vergiftungen in Mitteleuropa. Auch Panther- und Fliegenpilz können schwere Beschwerden auslösen.',
    'Pilze zum Verzehr dürfen nur gesammelt werden, wenn man sie sicher kennt. Im Zweifel hilft eine Pilzberatungsstelle weiter.',
  ),
  pi.cause(
    'pilz-rolle',
    'Welche Aufgabe erfüllt der Pilz im Ökosystem oder für den Menschen? Ordne zu. Eine Aufgabe bleibt übrig.',
    [
      ['Hallimasch und Seitlinge auf Totholz', 'Sie zersetzen Holz und setzen Nährstoffe frei'],
      ['Mykorrhizapilze an Wurzeln', 'Sie verbessern die Wasser- und Mineralstoffaufnahme der Bäume'],
      ['Bäckerhefe im Teig', 'Sie bildet bei der Gärung Gas, das den Teig lockert'],
    ],
    ['Sie erzeugen Sauerstoff durch Fotosynthese'],
    'Pilze sind wichtige Zersetzer und Partner von Pflanzen. Der Mensch nutzt sie in Küche und Medizin.',
    'Ohne Pilze würde ein großer Teil des Totholzes im Wald nicht abgebaut. Bäume wüchsen schlechter.',
  ),
  pi.calc(
    'wassergehalt',
    'Frische Pilze bestehen in dieser Aufgabe zu etwa 90 % aus Wasser. Wie viel Gramm Trockenmasse bleiben etwa, wenn 500 g Frischpilze vollständig getrocknet werden?',
    50,
    'g',
    '500 g · 0,10 = 50 g',
    '10 % von 500 g sind 50 g.',
    'Trockenpilze sind länger haltbar, weil ihnen das Wasser entzogen wurde. Für ein Gericht rechnet man mit etwa einem Zehntel der Frischmenge.',
  ),
  pi.calc(
    'myzel-wachstum',
    'Ein Pilzgeflecht wächst in dieser Aufgabe 2 cm pro Tag. Wie viele Zentimeter ist es nach drei Wochen weitergewachsen?',
    42,
    'cm',
    '2 cm · 21 = 42 cm',
    'Drei Wochen sind 21 Tage. 21 · 2 cm = 42 cm.',
    'Myzelien können enorme Flächen im Boden durchziehen. Wie schnell sie wachsen, hängt von Feuchte und Temperatur ab.',
  ),
  pi.mc(
    'flechte',
    'Flechten bestehen aus einem Pilz und einer Alge. Welche Aussage über die Partner ist richtig?',
    'Die Alge liefert Zucker, der Pilz Schutz und Wasser.',
    [
      'Der Pilz liefert Zucker, die Alge liefert Mineralstoffe aus dem Boden.',
      'Die Alge frisst den Pilz nach und nach auf.',
      'Beide Partner betreiben Fotosynthese mit Chlorophyll.',
    ],
    'Flechten sind eine Symbiose, in der beide Partner voneinander profitieren. Sie können extreme Standorte wie Felsen besiedeln.',
    'Flechten wachsen langsam und sind empfindlich gegenüber Luftschadstoffen. Deshalb dienen sie als Zeiger für die Luftqualität.',
  ),
  pi.mc(
    'schimmelbrot',
    'Auf einer Brotscheibe wächst an einer Stelle Schimmel. Wie verhält man sich richtig?',
    'Das ganze Brot entsorgen, da Pilzfäden tief eindringen.',
    [
      'Nur die schimmelige Stelle abschneiden und den Rest essen.',
      'Das Brot gründlich unter Wasser abwaschen.',
      'Das Brot toasten, dann sterben die Giftstoffe ab.',
    ],
    'Die Pilzfäden sind im Brot weiter verbreitet als der sichtbare Belag. Manche Schimmelpilze bilden Mykotoxine, die sich durch Erhitzen nicht zerstören lassen.',
    'Schimmelpilze wachsen auf feuchten, nährstoffreichen Stoffen. Lebensmittel sollten trocken und kühl gelagert werden.',
  ),
  pi.mc(
    'penicillin',
    'Wofür wird der Schimmelpilz Penicillium genutzt?',
    'Aus ihm werden Antibiotika gegen Bakterien gewonnen.',
    [
      'Er wird zur Herstellung von Sauerstoff genutzt.',
      'Er dient als Dünger für Getreide und Gemüse.',
      'Er verlängert die Haltbarkeit von Brot.',
    ],
    'Alexander Fleming beobachtete 1928, dass ein Schimmelpilz Bakterien am Wachsen hindert. Daraus entwickelte man später das Penicillin.',
    'Viele Arzneien stammen ursprünglich aus der Natur. Wirkstoffe aus Pilzen helfen bei bestimmten Infektionskrankheiten, aber nicht bei allen.',
  ),
  pi.text(
    'myzel-begriff',
    'Wie nennt man das unterirdische Geflecht aus Pilzfäden? Gib den Begriff ein.',
    ['Myzel', 'das Myzel', 'Mycel'],
    'Myzel',
    'Der Fruchtkörper, den man im Wald sieht, ist nur ein kleiner Teil des gesamten Pilzes.',
    'Dieses Geflecht durchzieht Boden oder Holz und nimmt Nährstoffe auf. Der Hut mit Stiel ist nur ein kleiner Teil des gesamten Organismus.',
  ),
  pi.cloze(
    'pilz-reich',
    'Ergänze die fehlenden Wörter.',
    'Pilze besitzen kein ___ und können daher keine Fotosynthese betreiben. Ihre Zellwände enthalten ___ .',
    [['Chlorophyll', 'Blattgrün'], ['Chitin']],
    'Ohne Blattgrün müssen sich Pilze von organischen Stoffen ernähren. Chitin gibt den Zellwänden Festigkeit.',
    'Diese beiden Merkmale unterscheiden Pilze von Pflanzen. Sie gehören zu den Gründen, warum sie ein eigenes Reich bilden.',
  ),
)

// ═══ Wahlbereich Von der Gerste zum Bier ═════════════════════════════════════

const bi = bank('bier', 'Wikipedia: Bierbrauen', 'https://de.wikipedia.org/wiki/Bierbrauen')

const zuckerGaerung = (t: number) => 3 + 9 * Math.exp(-0.55 * t)

const BIER = gen(
  bi.sort(
    'brauprozess',
    'Ordne die Schritte vom Gerstenkorn zum Bier.',
    [
      'Gerste keimen lassen (Mälzen)',
      'Darren des Malzes',
      'Maischen und Läutern',
      'Kochen der Würze mit Hopfen',
      'Gärung durch Hefe',
      'Reifung und Abfüllen',
    ],
    'Beim Keimen entstehen Enzyme, durch Darren wird die Keimung gestoppt. Im Sudhaus entsteht die Würze, die Hefe später vergärt.',
    'Bier entsteht in mehreren aufeinanderfolgenden Schritten. Vor der Gärung muss Stärke zu Zucker abgebaut werden.',
  ),
  bi.mc(
    'mälzen-zweck',
    'Warum lässt man Gerstenkörner vor dem Brauen keimen?',
    'Dabei bilden sich Enzyme, die Stärke zu Zucker abbauen.',
    [
      'Dabei entsteht schon der Alkohol im Korn.',
      'Dabei werden die Körner dicker und schwerer.',
      'Dabei wird die Gerste geschmacklich bitter.',
    ],
    'Gerste enthält viel Stärke, die Hefe nicht direkt vergären kann. Erst nach dem Abbau zu Zucker kann sie ihn verwerten.',
    'Der Keimvorgang wird gestoppt, bevor der Keim die Stärkevorräte verbraucht. Das getrocknete Produkt heißt Malz.',
  ),
  bi.match(
    'braubegriffe',
    'Ordne die Begriffe ihrer Bedeutung zu. Eine Bedeutung bleibt übrig.',
    ['Malz', 'Würze', 'Hopfen', 'Bierhefe'],
    [
      'Gekeimte und getrocknete Gerste',
      'Zuckerhaltige Flüssigkeit vor der Gärung',
      'Verleiht Bitterstoffe und Haltbarkeit',
      'Einzellige Pilze, die Zucker vergären',
    ],
    'Rückstände aus der Verbrennung von Holz',
    'Aus Malz und Wasser entsteht beim Maischen die Würze. Hopfen wird beim Kochen zugesetzt.',
    'Beim Brauen sind alle Zutaten wichtig. Die Hefe ist der einzige Bestandteil, der lebendig ist.',
  ),
  bi.cloze(
    'gaerung-gleichung',
    'Ergänze die fehlenden Begriffe.',
    'Bei der alkoholischen Gärung bauen Hefezellen Traubenzucker ohne Sauerstoff zu ___ und ___ ab.',
    [['Alkohol', 'Ethanol'], ['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2']],
    'Der Alkohol bleibt im Getränk, das Gas lässt das Bier perlen und schäumen.',
    'Gärung ist eine Form der Energiegewinnung ohne Sauerstoff. Sie liefert deutlich weniger Energie als die Zellatmung.',
  ),
  bi.curve(
    'zucker-verlauf',
    'Hefezellen nutzen den Zucker der Würze als Nahrung. Wie schnell das geht, hängt von Temperatur und Hefemenge ab.',
    {
      question:
        'Die Würze enthält in dieser Aufgabe zu Beginn etwa 12 % gelöste Stoffe. Nach zehn Tagen Gärung bleiben etwa 3 %. Zeichne den Verlauf des Gehalts über die Tage.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Zeit in Tagen' },
      yAxis: { min: 0, max: 14, step: 2, label: 'Gelöste Stoffe in %' },
      target: { type: 'samples', points: samples(zuckerGaerung, 0, 10, 20) },
      tolerance: { rel: 0.09 },
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 10 },
        { type: 'startsAt', y: 12, tol: 1.5 },
        { type: 'endsAt', y: 3, tol: 1.8 },
      ],
      solution: 'Die Kurve fällt anfangs steil von 12 % ab und nähert sich einem Restwert von etwa 3 %.',
      explanation: 'Zu Beginn ist viel Zucker vorhanden und wird schnell umgesetzt. Später bleibt wenig übrig, und die Gärung verlangsamt sich.',
    },
  ),
  bi.calc(
    'alkohol-volumen',
    'Ein Bier mit 5 Volumenprozent Alkohol wird in einer 0,5-Liter-Flasche abgefüllt. Wie viele Milliliter reiner Alkohol enthält die Flasche?',
    25,
    'ml',
    '500 ml · 0,05 = 25 ml',
    '5 % von 500 ml sind 25 ml.',
    'Volumenprozent geben an, welcher Teil des Getränks aus reinem Alkohol besteht. Auch bei kleinen Mengen kann Alkohol für Kinder und Jugendliche gefährlich sein.',
  ),
  bi.calc(
    'co2-moleküle',
    'Aus einem Molekül Traubenzucker entstehen bei der alkoholischen Gärung zwei Moleküle Kohlenstoffdioxid. Wie viele Moleküle Kohlenstoffdioxid entstehen aus 50 Molekülen Traubenzucker?',
    100,
    'Moleküle',
    '50 · 2 = 100',
    'Jedes Zuckermolekül liefert zwei CO₂-Moleküle, also 100 aus 50.',
    'Die Summengleichung der Gärung zeigt, in welchem Verhältnis Stoffe umgesetzt werden. Daraus lässt sich die Gasmenge berechnen.',
  ),
  bi.multi(
    'reinheitsgebot',
    'Aus welchen Zutaten wird Bier nach dem deutschen Reinheitsgebot gebraut? Wähle alle zutreffenden aus.',
    ['Wasser', 'Gerstenmalz', 'Hopfen', 'Hefe'],
    ['Zucker', 'Künstliche Aromastoffe', 'Farbstoffe'],
    'Das Reinheitsgebot stammt aus dem Jahr 1516 und regelt die erlaubten Zutaten. Hefe wurde später als Zutat ausdrücklich ergänzt.',
    'Das Reinheitsgebot stammt aus dem Jahr 1516 und regelt, welche Zutaten für Bier zulässig sind. Regionale Traditionen haben dennoch viele Sorten entstehen lassen.',
  ),
  bi.classify(
    'gaerung-atmung',
    'Gilt die Aussage für die alkoholische Gärung oder für die Zellatmung? Ordne zu.',
    ['Alkoholische Gärung', 'Zellatmung'],
    [
      ['Läuft ohne Sauerstoff ab', 0],
      ['Es entsteht Alkohol', 0],
      ['Der Traubenzucker wird nur teilweise abgebaut', 0],
      ['Es entstehen Kohlenstoffdioxid und Wasser', 1],
      ['Es wird viel Energie frei', 1],
      ['Benötigt Sauerstoff', 1],
    ],
    'Bei der Gärung bleibt ein großer Teil der Energie im Alkohol gebunden. Bei der Zellatmung wird der Zucker bis zu Wasser und Kohlenstoffdioxid abgebaut.',
    'Hefe kann sowohl mit als auch ohne Sauerstoff Energie gewinnen. Welcher Weg genutzt wird, hängt von der Umgebung ab.',
  ),
  bi.mc(
    'hefe-sprossung',
    'Wie vermehren sich Hefezellen unter günstigen Bedingungen hauptsächlich?',
    'Durch Sprossung: Eine Tochterzelle wächst an der Mutter.',
    [
      'Durch Sporen, die der Wind weit verbreitet.',
      'Durch Befruchtung von Ei- und Samenzelle der Hefe.',
      'Durch Teilung in vier gleiche Zellen auf einmal.',
    ],
    'Hefen sind einzellige Pilze. Bei guten Bedingungen entstehen in kurzer Zeit viele Zellen.',
    'Die starke Vermehrung der Hefe erklärt, warum eine kleine Menge zum Vergären großer Mengen Würze genügt. Hefen sind einzellige Pilze.',
  ),
  bi.mc(
    'jugendschutz',
    'Was gilt nach dem Jugendschutzgesetz in Deutschland für den Verkauf alkoholischer Getränke?',
    'Branntwein erst ab 18 Jahren, Bier und Wein ab 16 Jahren.',
    [
      'Bier und Wein gibt es für alle ab 12 Jahren.',
      'Alle alkoholischen Getränke sind ab 14 Jahren erlaubt.',
      'Alkohol darf nur ab 21 Jahren verkauft werden.',
    ],
    'Das Jugendschutzgesetz legt Altersgrenzen fest. Bei Kindern und Jugendlichen reagiert der Körper besonders empfindlich auf Alkohol.',
    'Der Körper von Jugendlichen baut Alkohol langsamer ab. Das Gehirn befindet sich noch in der Entwicklung und kann dadurch geschädigt werden.',
  ),
  bi.cause(
    'alkohol-wirkung',
    'Welche Wirkung hat Alkohol auf den Körper? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Alkohol gelangt ins Gehirn', 'Reaktionszeit und Urteilsvermögen verschlechtern sich'],
      ['Die Leber baut Alkohol ab', 'Dauerhaft hoher Konsum schädigt das Lebergewebe'],
      ['Regelmäßiger hoher Konsum', 'Der Körper gewöhnt sich daran, es kann zur Abhängigkeit kommen'],
    ],
    ['Der Blutzuckerspiegel sinkt dauerhaft auf null'],
    'Alkohol gelangt rasch ins Blut und mit ihm in alle Organe. Die Leber ist das wichtigste Organ für den Abbau.',
    'Alkohol ist ein Zellgift und kann abhängig machen. Wer Alkohol getrunken hat, sollte nicht am Straßenverkehr teilnehmen.',
  ),
  bi.multi(
    'alkohol-risiken',
    'Welche Risiken sind mit Alkoholmissbrauch verbunden? Wähle alle zutreffenden aus.',
    ['Schäden an der Leber', 'Gefahr der Abhängigkeit', 'Erhöhte Unfallgefahr', 'Gedächtnislücken und Aussetzer'],
    ['Bessere Reaktionsfähigkeit', 'Schnellere Heilung von Wunden', 'Stärkung des Immunsystems'],
    'Alkohol wirkt auf Nervensystem und Organe. Er beeinträchtigt Wahrnehmung, Konzentration und Gedächtnis.',
    'Alkohol ist die am weitesten verbreitete Droge in Deutschland. Beratungsstellen helfen Betroffenen und Angehörigen.',
  ),
  bi.text(
    'gas-bier',
    'Wie heißt das Gas, das bei der Gärung entsteht und das Bier schäumen lässt? Gib den Namen oder die Formel ein.',
    ['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2', 'CO₂'],
    'Kohlenstoffdioxid (CO₂)',
    'Das gleiche Gas entsteht auch bei der Zellatmung und beim Verbrennen von Holz.',
    'Es ist farb- und geruchlos und etwas schwerer als Luft. In Getränken sorgt es für Prickeln.',
  ),
  bi.mc(
    'brotteig',
    'Warum geht ein Hefeteig beim Backen auf?',
    'Die Hefe bildet bei der Gärung Gas, das den Teig auflockert.',
    [
      'Die Hefe verdampft und nimmt viel Platz ein.',
      'Die Hefe zersetzt die Stärke zu Wasser.',
      'Die Hefe bildet Sauerstoff, der den Teig aufbläst.',
    ],
    'Der Zucker im Teig dient der Hefe als Nahrung. Die Gasbläschen bleiben im Teig gefangen und werden beim Backen fest.',
    'Hefe wird auch in der Küche genutzt. Wärme beschleunigt die Gärung, zu hohe Temperaturen töten die Zellen ab.',
  ),
  bi.calc(
    'malz-menge',
    'Für 20 Liter Bier werden in dieser Aufgabe 4 kg Malz benötigt. Wie viel Kilogramm Malz braucht man bei gleichem Rezept für 100 Liter?',
    20,
    'kg',
    '4 kg · 5 = 20 kg',
    '100 Liter sind das Fünffache von 20 Litern. Also braucht man auch das Fünffache an Malz.',
    'Brauereien rechnen Rezepte auf die gewünschte Menge um. Die Verhältnisse der Zutaten bleiben dabei gleich.',
  ),
  bi.text(
    'hefe-gruppe',
    'Zu welcher Gruppe von Lebewesen gehört die Bierhefe? Gib den Begriff ein.',
    ['Pilze', 'Pilz', 'Einzellige Pilze', 'Sprosspilze'],
    'Pilze (einzellige Pilze)',
    'Hefen haben keine Chloroplasten und ernähren sich von Zucker. Ihre Zellwand enthält Chitin.',
    'Sie sind weder Pflanzen noch Tiere. Man kann sie unter dem Mikroskop als kleine ovale Zellen erkennen.',
  ),
  bi.cause(
    'zutat-wirkung',
    'Welche Wirkung hat die Zutat im Bier? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Gerstenmalz', 'Liefert den Zucker, den die Hefe vergärt'],
      ['Hopfen', 'Verleiht Bitterstoffe und macht das Bier haltbarer'],
      ['Hefe', 'Wandelt Zucker in Alkohol und Gas um'],
    ],
    ['Färbt das Bier durch Chlorophyll grün'],
    'Jede Zutat hat eine bestimmte Aufgabe im Brauprozess. Fehlt eine, entsteht kein Bier.',
    'Der Geschmack eines Bieres ergibt sich aus dem Zusammenspiel seiner Zutaten und der Gärführung. Auch das Wasser einer Region prägt ihn mit.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════

export const BIOLOGIE_K9_NEU_ERG_B_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k9-lb2-oekosystem__neu': OEKOSYSTEM,
  'bi-k9-lb2-wald-gewaesser__neu': WALD_GEWAESSER,
  'bi-k9-lb2-stoffkreis__neu': STOFFKREIS,
  'bi-k9-lb2-stickstoff__neu': STICKSTOFF,
  'bi-k9-lb2-nahrungskette': NAHRUNGSKETTE,
  'bi-k9-lb2-population': POPULATION,
  'bi-k9-lb2-gewaesser': GEWAESSER,
  'bi-k9-lb2-sukzession': SUKZESSION,
  'bi-k9-lb2-faktoren': FAKTOREN,
  'bi-k9-lb2-klima': KLIMA,
  'bi-k9-lb2-gewaesser-mensch': GEWAESSER_MENSCH,
  'bi-k9-lbw-wiese__neu': WIESE,
  'bi-k9-lbw-pilze__neu': PILZE,
  'bi-k9-lbw-bier__neu': BIER,
}
