/**
 * Biologie K8 (Gymnasium Sachsen) — Ergänzung A: neue, handgeschriebene Aufgaben für
 * Lernbereich 1 (Sinnesorgane, Nerven- und Hormonsystem des Menschen).
 *
 * Schlüssel `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (bestehende, gesperrte Themen).
 * Schlüssel `<leereThemaId>`  = bisher leeres Thema, hier komplett neu aufgebaut (bleibt neu / released:false).
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 *
 * Bilder (Wikimedia Commons, unverändert in public/anatomy, Drop-Felder nur UI-Overlay):
 *  - Ohr innen (nummeriert): Ear internal anatomy numbered.svg (Patrick J. Lynch, Nummern Uwe Gille, CC BY-SA 2.5)
 *  - Ohr (ohne Beschriftung): Anatomy of the Human Ear blank.svg (Chittka & Brockmann, M•Komorniczak, CC BY 2.5)
 *  - Neuron (ohne Beschriftung): Derived Neuron schema with no labels.svg (Dhp1080, Actam, CC BY-SA 3.0)
 * Keines der Bilder trägt Namen an den gefragten Stellen.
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

// ═══ Bild-Assets (Slots über den vorhandenen Nummern bzw. mit Leitlinien) ════

type Slot = AnatomyAsset['slots'][number]
const slot = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): Slot => ({
  id,
  x,
  y,
  targetX,
  targetY,
  label,
  functionDe: '',
  wissen: '',
  concept: `bio:k8:ergA:img:${id}`,
})

/** Ohr, Innen- und Mittelohr mit Nerven (Nummern 1–10 im Bild). Felder liegen über den Nummern. */
const EAR_NUM_ASSET: AnatomyAsset = {
  id: 'ohr-innen-nummeriert',
  imageSrc: '/anatomy/ohr-innen-nummeriert.svg',
  imageAlt: 'Mittel- und Innenohr mit Hör- und Gleichgewichtsnerv, Bauteile mit den Nummern 1 bis 10 markiert',
  attribution:
    'Patrick J. Lynch, Nummern: Uwe Gille: „Ear internal anatomy numbered“. Wikimedia Commons, CC BY-SA 2.5 — https://creativecommons.org/licenses/by-sa/2.5/ · https://commons.wikimedia.org/wiki/File:Ear_internal_anatomy_numbered.svg (ShareAlike: Bearbeitungen unter gleicher/kompatibler Lizenz; Datei unverändert, Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Ohr',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Ohr',
  distractors: [],
  slots: [
    slot('hoernerv', 'Hörnerv', 9, 46, 9, 46),
    slot('schnecke', 'Schnecke', 27.5, 32.5, 27.5, 32.5),
    slot('bogengang', 'Bogengänge', 65.6, 13, 65.6, 13),
    slot('hammer', 'Hammer', 79.5, 62, 79.5, 62),
    slot('trommelfell', 'Trommelfell', 93.7, 60, 93.7, 60),
    slot('ohrtrompete', 'Ohrtrompete', 36.6, 68.8, 36.6, 68.8),
  ],
}

/** Ohr im Längsschnitt ohne Nummern; Felder am Bildrand, Leitlinien zu den Strukturen. */
const EAR_BLANK_ASSET: AnatomyAsset = {
  id: 'ohr-blank',
  imageSrc: '/anatomy/ohr-blank.svg',
  imageAlt: 'Menschliches Ohr im Längsschnitt (Außen-, Mittel- und Innenohr) ohne Beschriftung',
  attribution:
    'Chittka L, Brockmann A; Bearbeitung M•Komorniczak: „Anatomy of the Human Ear blank“. Wikimedia Commons, CC BY 2.5 — https://creativecommons.org/licenses/by/2.5/ · https://commons.wikimedia.org/wiki/File:Anatomy_of_the_Human_Ear_blank.svg (Datei unverändert, Drop-Felder und Leitlinien nur UI-Overlay)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Ohr',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Ohr',
  distractors: [],
  slots: [
    slot('ohrmuschel', 'Ohrmuschel', 8, 93, 9, 55),
    slot('gehoergang', 'Gehörgang', 30, 93, 33, 55),
    slot('trommelfell', 'Trommelfell', 52, 93, 57, 62),
    slot('ohrtrompete', 'Ohrtrompete', 76, 93, 77.3, 75.7),
    slot('knoechelchen', 'Gehörknöchelchen', 32, 8, 56, 47),
    slot('bogengaenge', 'Bogengänge', 62, 6, 72, 30),
    slot('hoernerv', 'Hörnerv', 93, 28, 86, 52),
    slot('schnecke', 'Schnecke', 93, 76, 77, 58),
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
    slot('dendriten', 'Dendriten', 10, 8, 12, 26),
    slot('soma', 'Zellkörper', 30, 90, 26, 57),
    slot('kern', 'Zellkern', 10, 90, 22.7, 64),
    slot('myelin', 'Myelinscheide (Hüllzellen)', 50, 90, 45.5, 67),
    slot('axon', 'Axon', 60, 8, 74, 40),
    slot('endknoepfchen', 'Endknöpfchen', 88, 8, 85.3, 23.4),
  ],
}

// ═══ Werkzeugkasten je Thema ═════════════════════════════════════════════════

/** `code` = kurzer Themenname für die Identitäten. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k8:ergA:${code}:${k}`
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
    /** Bildbeschriftung: `slotIds` aus dem Asset (Reihenfolge = Reihenfolge der Felder). */
    img:
      (
        k: string,
        q: string,
        asset: AnatomyAsset,
        slotIds: string[],
        distractors: string[],
        e: string,
        w: string,
        instruction = 'Ziehe die Bezeichnungen auf die Nummern im Bild.',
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
          instruction,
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


// ═══ LB1 · Sinne und Nervensystem – Überblick ════════════════════════════════

const sn = bank('sinne', 'Wikipedia: Sinnesorgan', 'https://de.wikipedia.org/wiki/Sinnesorgan')

const SINNE = gen(
  sn.match(
    'reiz-organ',
    'Jedes Sinnesorgan nimmt bestimmte Reize auf. Ordne jedem Reiz das Sinnesorgan zu, das ihn aufnimmt. Ein Organ passt zu keinem Reiz.',
    ['Lichtstrahlen', 'Schallwellen', 'Duftstoffe in der Atemluft', 'Druck auf die Fingerspitze'],
    ['Auge', 'Ohr', 'Nase', 'Haut'],
    'Zunge',
    'Licht erregt Sinneszellen im Auge, Schall die im Ohr, Duftstoffe die in der Nase und Druck die Tastkörperchen der Haut. Die Zunge nimmt gelöste Geschmacksstoffe auf.',
    'Reize sind Veränderungen in der Umwelt oder im Körper, auf die Lebewesen reagieren können. Die Sinnesorgane sind jeweils auf bestimmte Reizarten spezialisiert.',
  ),
  sn.sort(
    'infokette',
    'Eine Information aus der Umwelt wird im Körper weitergegeben und beantwortet. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Ein Reiz trifft eine Sinneszelle',
      'Die Sinneszelle erzeugt eine Erregung',
      'Sensorische Nerven leiten die Erregung zum Gehirn',
      'Das Gehirn verarbeitet die Information',
      'Motorische Nerven lösen eine Reaktion des Muskels aus',
    ],
    'Ohne Reizaufnahme gibt es keine Erregung. Erst nach der Verarbeitung im Gehirn kann eine gezielte Reaktion erfolgen.',
    'Die Weitergabe von Informationen im Körper lässt sich mit dem Sender-Empfänger-Modell beschreiben. Dabei wird jeweils ein Signal aufgenommen, übertragen und verarbeitet.',
  ),
  sn.classify(
    'sender-empfaenger',
    'Ein Wecker klingelt und du wachst auf. Ordne jedem Teil des Vorgangs seine Rolle im Sender-Empfänger-Modell zu.',
    ['Reizquelle (Sender)', 'Reiz', 'Rezeptor (Empfänger)', 'Verarbeitung'],
    [
      ['Der klingelnde Wecker', 0],
      ['Schallwellen in der Luft', 1],
      ['Haarsinneszellen im Innenohr', 2],
      ['Hörzentrum im Gehirn', 3],
    ],
    'Der Wecker sendet den Schall aus. Die Sinneszellen im Ohr empfangen ihn und das Gehirn wertet die weitergeleiteten Signale aus.',
    'Das Modell trennt Quelle, Signal, Aufnahme und Auswertung. So lässt sich jedes Sinnessystem in dieselben Bausteine zerlegen.',
  ),
  sn.classify(
    'chemisch-physikalisch',
    'Reize unterscheiden sich in ihrer Art. Ordne jeden Reiz der passenden Gruppe zu.',
    ['Chemischer Reiz', 'Physikalischer Reiz'],
    [
      ['Duftstoff einer Blume', 0],
      ['Zucker auf der Zunge', 0],
      ['Schallwelle', 1],
      ['Wärmestrahlung der Sonne', 1],
      ['Lichtstrahl', 1],
    ],
    'Beim Riechen und Schmecken reagieren Sinneszellen auf bestimmte Stoffe. Schall, Wärme und Licht sind dagegen Energieformen.',
    'Man unterscheidet Sinne, die auf Stoffe reagieren, und Sinne, die auf Energieformen wie Licht, Schall oder mechanische Kräfte ansprechen. Riechen und Schmecken gehören zur ersten Gruppe.',
  ),
  sn.mc(
    'ohr-licht',
    'Warum kann man mit den Ohren kein Licht wahrnehmen?',
    'Die Sinneszellen im Ohr reagieren nur auf Schall',
    [
      'Licht gelangt wegen der Ohrmuschel nie ins Ohr',
      'Das Ohr hat keine Nervenverbindung zum Gehirn',
      'Licht ist zu schnell und zu hell für das Ohr',
    ],
    'Jede Art von Sinneszellen ist auf eine bestimmte Reizart abgestimmt. Ein anderer Reiz erregt sie nicht oder nur sehr schwach.',
    'Diese Spezialisierung nennt man adäquaten Reiz. Dadurch liefern die Sinnesorgane ein geordnetes Bild der Umwelt.',
  ),
  sn.text(
    'rezeptor',
    'Wie nennt man die spezialisierten Zellen, die Reize aufnehmen und in Erregung umwandeln?',
    ['Rezeptoren', 'Rezeptor', 'Sinneszellen', 'Sinneszelle', 'Sinnesrezeptoren'],
    'Rezeptoren (Sinneszellen)',
    'Sie liegen in den Sinnesorganen oder in der Haut. Sie setzen die Energie eines Reizes in elektrische Signale um.',
    'Ohne diese Umwandlung könnten Nerven den Reiz nicht weiterleiten. Das Gehirn arbeitet nur mit Erregungen, nicht mit Licht oder Schall.',
  ),
  sn.multi(
    'wahrnehmung',
    'Wie entsteht aus einem Reiz eine Wahrnehmung? Wähle alle richtigen Aussagen.',
    [
      'Erst im Gehirn entsteht aus den Erregungen ein Sinneseindruck',
      'Jede Sinneszelle reagiert auf eine bestimmte Reizart',
      'Nerven leiten die Erregung von den Sinneszellen zum Gehirn',
    ],
    [
      'Das Auge sieht auch dann, wenn der Sehnerv durchtrennt ist',
      'Alle Sinneszellen reagieren auf jeden Reiz gleich gut',
    ],
    'Die Sinnesorgane liefern nur Rohsignale. Ihre Deutung leistet das Gehirn.',
    'Zwischen Reiz und Wahrnehmung liegen mehrere Stationen. Fällt eine davon aus, kann der Sinneseindruck fehlen oder verändert sein.',
  ),
  sn.mc(
    'taeuschung',
    'Zwei Linien mit unterschiedlichen Pfeilspitzen an den Enden erscheinen ungleich lang, obwohl beide gleich lang sind. Was zeigt dieses Beispiel?',
    'Das Gehirn deutet die Signale und lässt sich täuschen',
    [
      'Die Augen messen Längen grundsätzlich falsch',
      'Die Linien sind in Wirklichkeit verschieden lang',
      'Sinnesorgane liefern nie brauchbare Informationen',
    ],
    'Die Linien erzeugen auf der Netzhaut gleich lange Bilder. Erst die Deutung im Gehirn führt zum falschen Eindruck.',
    'Sinnestäuschungen zeigen, dass Wahrnehmung kein Foto der Wirklichkeit ist. Das Gehirn nutzt Erfahrungen, um Eindrücke zu ordnen.',
  ),
  sn.text(
    'umami',
    'Neben süß, sauer, salzig und bitter unterscheidet man eine fünfte Geschmacksrichtung, die an Fleischbrühe oder reifen Käse erinnert. Wie heißt sie?',
    ['umami', 'Umami', 'herzhaft'],
    'umami',
    'Sie wird von eigenen Geschmackssinneszellen wahrgenommen. Auslöser sind unter anderem Eiweißbausteine wie Glutaminsäure.',
    'Die Geschmackssinneszellen liegen in Geschmacksknospen vor allem auf der Zunge. Jede Geschmacksrichtung hat Aufgaben: Sie warnt zum Beispiel vor Verdorbenem oder Giftigem.',
  ),
  sn.match(
    'ort-sinneszelle',
    'Wo liegen die Sinneszellen der einzelnen Sinne? Ordne zu. Eine Angabe passt zu keinem Sinn.',
    ['Sehen', 'Hören', 'Riechen', 'Schmecken'],
    [
      'In der Netzhaut im Augenhintergrund',
      'Als Haarsinneszellen in der Schnecke des Innenohrs',
      'In der Riechschleimhaut im oberen Nasenraum',
      'In Geschmacksknospen auf der Zunge',
    ],
    'In Muskelspindeln der Beine',
    'Jeder Sinn hat seinen festen Ort für die Reizaufnahme. Muskelspindeln melden dagegen die Dehnung von Muskeln.',
    'Sinneszellen sitzen dort, wo der Reiz auf den Körper trifft. Dort wandeln sie ihn in Erregung um, bevor Nerven die Information weiterleiten.',
  ),
  sn.cause(
    'adaptation',
    'Sinneszellen reagieren auf Veränderungen und gewöhnen sich an gleichbleibende Reize. Ordne jede Situation ihrem Ergebnis zu. Ein Ergebnis bleibt übrig.',
    [
      ['Du bist längere Zeit in einem Raum mit Parfümduft', 'Den Duft bemerkst du nach einigen Minuten kaum noch'],
      ['Du trägst einen Pullover', 'Nach kurzer Zeit spürst du die Kleidung nicht mehr'],
      ['Du kommst aus dem Hellen in einen dunklen Keller', 'Erst nach einiger Zeit erkennst du Umrisse'],
    ],
    ['Die Sinneszellen sterben ab und wachsen nie wieder nach'],
    'Gleichbleibende Reize werden schwächer gemeldet, neue Reize dagegen stark. Das schützt das Gehirn vor überflüssigen Daten.',
    'Diese Gewöhnung heißt Adaptation. Sie sorgt dafür, dass wichtige Veränderungen auffallen.',
  ),
  sn.cause(
    'ausfall',
    'Wenn ein Abschnitt der Informationskette ausfällt, hat das Folgen. Ordne jede Störung ihrer Auswirkung zu. Eine Auswirkung bleibt übrig.',
    [
      ['Der Sehnerv ist durchtrennt', 'Das Auge nimmt Licht auf, aber das Gehirn bekommt kein Bild'],
      ['Die Riechschleimhaut ist bei Schnupfen verschleimt', 'Duftstoffe erreichen die Riechzellen kaum'],
      ['Das Sehzentrum im Gehirn ist verletzt', 'Die Augen sind gesund, trotzdem kommt kein Sehen zustande'],
    ],
    ['Der Schall wird vom Auge aufgenommen'],
    'Jede Station der Kette ist nötig, vom Rezeptor über die Nerven bis zum Gehirn. Ist eine unterbrochen, geht die Information verloren.',
    'Man unterscheidet Störungen an den Sinnesorganen, an den Nervenbahnen und im Gehirn. Ärzte prüfen deshalb jede Station einzeln.',
  ),
  sn.mc(
    'schnupfen',
    'Bei Schnupfen schmeckt das Essen oft fade. Wie lässt sich das erklären?',
    'Bei Schnupfen erreichen Duftstoffe die Riechzellen schlecht',
    [
      'Bei Schnupfen sind die Geschmacksknospen auf der Zunge abgestorben',
      'Das Gehirn schaltet bei Krankheit den Geschmack grundsätzlich ab',
      'Nasenschleim verändert den Zucker und das Salz im Essen',
    ],
    'Der Geschmack besteht zu großen Teilen aus dem Duft der Speise, der von hinten in die Nase aufsteigt. Fällt der Geruch aus, bleiben nur die fünf Geschmacksrichtungen.',
    'Schmecken und Riechen arbeiten zusammen. Das Gehirn verbindet beide Eindrücke zu einem Gesamteindruck.',
  ),
  sn.text(
    'reizschwelle',
    'Wie nennt man die kleinste Reizstärke, die gerade noch eine Erregung in der Sinneszelle auslöst?',
    ['Reizschwelle', 'Schwelle', 'Schwellenreiz'],
    'Reizschwelle',
    'Ein schwächerer Reiz bleibt ohne Wirkung. Sie ist von Sinn zu Sinn und von Mensch zu Mensch verschieden.',
    'Ein Beispiel: Ein sehr leises Ticken hört man nur, wenn es laut genug ist. Mit zunehmendem Alter steigt die Schwelle für hohe Töne häufig an.',
  ),
  sn.classify(
    'proximat-ultimat',
    'Biologische Fragen kann man auf zwei Ebenen stellen: Wie funktioniert etwas im Körper (proximat), und wozu hat es sich in der Evolution bewährt (ultimat)? Ordne jede Frage zu.',
    ['Wie funktioniert es? (proximat)', 'Wozu ist es entstanden? (ultimat)'],
    [
      ['Welche Sinneszellen reagieren auf Süßes?', 0],
      ['Warum bevorzugen Menschen von Natur aus Süßes, obwohl das heute oft schadet?', 1],
      ['Wie gelangt der Schall vom Trommelfell zur Schnecke?', 0],
      ['Welchen Überlebensvorteil hatte es, Schmerz zu spüren?', 1],
    ],
    'Die erste Gruppe fragt nach Mechanismen im Körper. Die zweite fragt nach dem Vorteil für Vorfahren, die dadurch besser überlebten.',
    'Beide Sichtweisen ergänzen sich. Erst zusammen erklären sie, warum ein Organ so gebaut ist und wie es arbeitet.',
  ),
  sn.cloze(
    'rezeptor~luecke',
    'Ergänze den Fachbegriff.',
    'Die Aufnahme eines Reizes erfolgt durch ___; Nerven leiten die Erregung dann zum Gehirn.',
    [['Rezeptoren', 'Sinneszellen', 'Rezeptor', 'Sinneszelle']],
    'Sinneszellen sind auf bestimmte Reize spezialisiert.',
    'Die Sinnesorgane enthalten Zellen, die Reize in Erregung umsetzen. Den Rest der Strecke übernehmen Nerven.',
  ),
)

// ═══ LB1 · Nervenzelle und Reflex ════════════════════════════════════════════

const nr = bank('nerv', 'Wikipedia: Nervenzelle', 'https://de.wikipedia.org/wiki/Nervenzelle')

/** Fallzeit beim Lineal-Fallversuch: t = sqrt(2 s / g) mit g = 10 m/s². */
const fallzeit = (s: number) => Math.sqrt((2 * s) / 10)

const NERV = gen(
  nr.img(
    'img-neuron-a',
    'Beschrifte die Nervenzelle: Wie heißen die Teile an den markierten Stellen?',
    NEURON_ASSET,
    ['dendriten', 'soma', 'myelin', 'endknoepfchen'],
    ['Zellwand', 'Chloroplast'],
    'Die verzweigten Fortsätze am Zellkörper nehmen Erregung auf. Das lange Axon trägt Hüllzellen, am Ende liegen kleine Verdickungen.',
    'Nervenzellen haben mehrere kurze Fortsätze und einen langen Fortsatz. Dadurch können sie Erregung über weite Strecken im Körper leiten.',
  ),
  nr.img(
    'img-neuron-b',
    'Beschrifte weitere Teile derselben Nervenzelle. Wie heißen die markierten Stellen?',
    NEURON_ASSET,
    ['kern', 'axon', 'endknoepfchen', 'dendriten'],
    ['Synaptischer Spalt', 'Kleinhirn'],
    'Im Zellkörper liegt der Zellkern. Der lange Fortsatz leitet die Erregung weg vom Zellkörper zum nächsten Ziel.',
    'Die Aufgabenteilung innerhalb der Zelle ist klar: Eingang, Steuerzentrale, Leitung und Ausgang. Auf diese Weise arbeitet jede Nervenzelle wie ein kleines Bauteil in einem großen Netz.',
  ),
  nr.match(
    'bauteile',
    'Welche Aufgabe haben die Teile einer Nervenzelle? Ordne zu. Eine Aufgabe passt zu keinem Teil.',
    ['Dendriten', 'Zellkörper', 'Axon', 'Endknöpfchen'],
    [
      'Nehmen Erregung von anderen Zellen auf',
      'Enthält den Zellkern und steuert den Stoffwechsel der Zelle',
      'Leitet die Erregung über lange Strecken weg vom Zellkörper',
      'Gibt Überträgerstoffe an die nächste Zelle ab',
    ],
    'Bildet Hormone für den Blutkreislauf',
    'Dendriten sind Empfangsstellen, das Axon ist das Leitungskabel und die Endknöpfchen bilden den Ausgang. Hormone entstehen in Drüsenzellen.',
    'Die Gestalt der Nervenzelle folgt ihrer Aufgabe. Viele verzweigte Fortsätze erlauben viele Verbindungen zu anderen Zellen.',
  ),
  nr.sort(
    'reflexbogen',
    'Du ziehst die Hand blitzschnell von einer heißen Herdplatte zurück. Bringe die Stationen des Reflexbogens in die richtige Reihenfolge.',
    [
      'Wärmerezeptoren in der Haut nehmen den Reiz auf',
      'Eine sensorische Nervenzelle leitet die Erregung zum Rückenmark',
      'Im Rückenmark wird die Erregung auf eine motorische Nervenzelle umgeschaltet',
      'Die motorische Nervenzelle leitet die Erregung zum Armmuskel',
      'Der Muskel zieht sich zusammen und die Hand wird weggezogen',
    ],
    'Der Weg läuft vom Reiz über das Rückenmark zur Reaktion. Das Gehirn wird erst danach informiert.',
    'Weil die Umschaltung ohne Umweg über das Gehirn erfolgt, ist der Weg sehr kurz. So bleibt kostbare Zeit, um sich vor Schäden zu schützen.',
  ),
  nr.classify(
    'unbedingt-bedingt',
    'Reflexe sind angeboren oder erlernt. Ordne jedes Beispiel dem passenden Reflex zu.',
    ['Unbedingter Reflex', 'Bedingter Reflex'],
    [
      ['Der Lidschluss bei einem Luftzug', 0],
      ['Das Zucken des Unterschenkels beim Schlag auf die Kniesehne', 0],
      ['Der Hund sabbert, sobald er die Futterdose klappern hört', 1],
      ['Ein Kind zuckt zusammen, sobald es den Zahnarztbohrer hört', 1],
    ],
    'Angeborene Reflexe laufen ohne Lernen ab. Bei erlernten Reflexen wurde ein neutrales Signal mit einem echten Reiz verknüpft.',
    'Der Forscher Iwan Pawlow zeigte, dass Hunde den Speichelfluss auch bei einem Glockenton auslösen, wenn dieser vorher oft mit Futter zusammen auftrat. Solche Verknüpfungen entstehen durch Erfahrung und können auch wieder verlernt werden.',
  ),
  nr.cause(
    'reflexe',
    'Reflexe schützen den Körper. Ordne jeden Reiz der Reaktion zu. Eine Reaktion bleibt übrig.',
    [
      ['Ein Staubkorn gerät ins Auge', 'Das Lid schließt sich und Tränen fließen'],
      ['Die Fingerspitze berührt etwas sehr Heißes', 'Die Hand wird zurückgezogen'],
      ['Staub reizt die Nasenschleimhaut', 'Es kommt zum Niesen'],
    ],
    ['Der Herzschlag wird bewusst verlangsamt'],
    'Reflexe laufen schnell, unbewusst und immer gleich ab. Sie schützen Augen, Atemwege und Haut vor Schäden.',
    'Solche Schutzreaktionen müssen nicht erst gelernt werden. Das Neugeborene beherrscht schon viele von ihnen.',
  ),
  nr.text(
    'lineal-20',
    'Beim Lineal-Fallversuch lässt eine Person ein Lineal los, und ihr Partner fängt es mit Daumen und Zeigefinger. Das Lineal fällt dabei 20 cm tief. Für die Fallzeit gilt s = 5 m/s² · t². Wie lang ist die Reaktionszeit in Sekunden?',
    ['0,2', '0.2', '0,2 s', '0,2 Sekunden'],
    `${fallzeit(0.2).toFixed(1).replace('.', ',')} s`,
    'Man setzt s = 0,2 m ein: 0,2 = 5 · t². Das ergibt t² = 0,04 und damit t = 0,2 s.',
    'Mit dem Versuch kann man die Reaktionszeit ohne Uhr messen: Je weiter das Lineal fällt, desto länger hat die Reaktion gedauert. Das Signal läuft dabei von den Augen über das Gehirn zu den Handmuskeln.',
  ),
  nr.text(
    'lineal-45',
    'Eine müde Versuchsperson fängt ein fallendes Lineal erst nach 45 cm. Für die Fallzeit gilt s = 5 m/s² · t². Wie lang war ihre Reaktionszeit in Sekunden?',
    ['0,3', '0.3', '0,3 s', '0,3 Sekunden'],
    '0,3 s',
    'Man setzt s = 0,45 m ein: 0,45 = 5 · t². Das ergibt t² = 0,09 und damit t = 0,3 s.',
    'Müdigkeit verlängert die Reaktionszeit, weil die Verarbeitung im Gehirn langsamer abläuft. Das ist einer der Gründe, warum Müdigkeit im Straßenverkehr gefährlich ist.',
  ),
  nr.stopRead(
    'kette',
    'Eine Klasse prüft, wie schnell sich ein Signal über viele Nervenwege ausbreitet. Zwölf Schülerinnen und Schüler stehen im Kreis und drücken nacheinander die Hand ihres Nachbarn, sobald sie selbst gedrückt wurden.',
    {
      question: 'Die Stoppuhr zeigt die Zeit, die das Signal für den ganzen Kreis gebraucht hat. Lies sie ab.',
      value: 2.4,
      resolution: 0.2,
      solution: 'Die Zeit beträgt 2,4 s.',
      explanation: 'Der Sekundenzeiger steht bei 2,4 s. Pro Person ergibt das 2,4 s : 12 = 0,2 s.',
    },
  ),
  nr.mc(
    'synapse',
    'Wie wird die Erregung an einer Synapse von einer Nervenzelle auf die nächste übertragen?',
    'Überträgerstoffe gelangen durch den synaptischen Spalt',
    [
      'Die beiden Zellen berühren sich und leiten Strom wie ein Kabel',
      'Der Zellkern der ersten Zelle wandert in die zweite Zelle',
      'Die Erregung springt als elektrischer Funke durch die Luft',
    ],
    'An der Empfängerzelle binden die Überträgerstoffe an Rezeptoren und lösen dort eine neue Erregung aus. Dann werden sie abgebaut oder aufgenommen.',
    'Zwischen zwei Nervenzellen liegt ein winziger Spalt, den die elektrische Erregung nicht überspringen kann. Chemische Botenstoffe übernehmen diese Aufgabe.',
  ),
  nr.match(
    'nervensysteme',
    'Das Nervensystem hat mehrere Teile mit unterschiedlichen Aufgaben. Ordne zu. Eine Erklärung passt zu keinem Begriff.',
    ['Zentrales Nervensystem', 'Peripheres Nervensystem', 'Sensorische Nerven', 'Motorische Nerven'],
    [
      'Gehirn und Rückenmark',
      'Alle Nerven außerhalb von Gehirn und Rückenmark',
      'Leiten Erregung von den Sinneszellen zum Zentrum',
      'Leiten Befehle vom Zentrum zu Muskeln',
    ],
    'Bilden Hormone und geben sie ins Blut ab',
    'Das Zentrum verarbeitet Informationen, die Nerven außerhalb verbinden es mit dem übrigen Körper. Hormone werden nicht von Nerven geleitet.',
    'Die Arbeitsteilung ähnelt einem Verkehrsnetz mit einer Zentrale und vielen Straßen. Die einen Straßen führen hinein, die anderen hinaus.',
  ),
  nr.text(
    'synapse-wort',
    'Wie heißt die Kontaktstelle, an der zwei Nervenzellen miteinander verschaltet sind?',
    ['Synapse', 'Synapsen'],
    'Synapse',
    'Ein Endknöpfchen der einen Zelle liegt dort dicht an der nächsten Zelle. Dazwischen befindet sich ein feiner Spalt.',
    'Eine einzelne Nervenzelle kann mehrere tausend solcher Kontakte haben. Dadurch entsteht ein riesiges Netzwerk im Gehirn.',
  ),
  nr.multi(
    'reflex-merkmale',
    'Welche Merkmale haben unbedingte Reflexe? Wähle alle richtigen Aussagen.',
    [
      'Sie laufen ohne bewusste Steuerung ab',
      'Sie sind angeboren',
      'Sie laufen sehr schnell ab',
    ],
    [
      'Sie müssen durch Üben erst erlernt werden',
      'Sie erfordern bewusstes Nachdenken',
    ],
    'Unbedingte Reflexe laufen schnell, unwillkürlich und stets auf die gleiche Weise ab.',
    'Weil das Gehirn nicht erst überlegen muss, spart der Körper wertvolle Zeit. Wichtig ist das besonders bei Gefahren für Haut, Augen oder Atemwege.',
  ),
  nr.text(
    'schaltstelle',
    'In welchem Teil des Nervensystems wird beim Kniesehnenreflex die Erregung umgeschaltet?',
    ['Rückenmark', 'im Rückenmark', 'Im Rückenmark'],
    'Rückenmark',
    'Das Gehirn muss für den Ablauf nicht gefragt werden. Es erfährt erst danach, was geschehen ist.',
    'Beim Kniesehnenreflex ist der Reflexbogen besonders kurz. Ärzte nutzen ihn, um die Funktion von Nerven zu prüfen.',
  ),
  nr.cause(
    'ausfall-nerv',
    'Wenn Nerven geschädigt sind, fallen bestimmte Funktionen aus. Ordne jede Schädigung der Folge zu. Eine Folge bleibt übrig.',
    [
      ['Die sensorische Nervenzelle im Finger ist durchtrennt', 'Berührungen am Finger werden nicht mehr gespürt'],
      ['Die motorische Nervenzelle zum Oberarmmuskel ist durchtrennt', 'Der Muskel lässt sich nicht mehr anspannen'],
      ['Das Rückenmark ist auf Höhe des Brustkorbs durchtrennt', 'Die Beine lassen sich weder bewegen noch spüren'],
    ],
    ['Das Gehirn bildet sofort neue Nervenbahnen im Rückenmark'],
    'Sensorische Nerven melden, motorische Nerven befehlen. Im Rückenmark laufen beide Bahnen zusammen.',
    'Nerven im Körper können sich nach Verletzungen nur sehr langsam und oft unvollständig erholen. Im Rückenmark ist die Heilung noch viel begrenzter.',
  ),
  nr.classify(
    'neuronen-typen',
    'Beim Reflexbogen arbeiten drei Arten von Nervenzellen zusammen. Ordne jede Beschreibung der passenden Nervenzelle zu.',
    ['Sensorische Nervenzelle', 'Schaltneuron', 'Motorische Nervenzelle'],
    [
      ['Leitet die Meldung eines Schmerzreizes vom Fuß zum Rückenmark', 0],
      ['Verbindet im Rückenmark die beiden anderen Nervenzellen miteinander', 1],
      ['Löst die Zuckung eines Muskels aus', 2],
      ['Meldet dem Zentrum, dass die Fingerkuppe etwas Kaltes berührt', 0],
    ],
    'Die eine Zelle bringt Informationen hinein, die andere bringt Befehle hinaus. Dazwischen steht oft ein Schaltneuron.',
    'Die drei Zelltypen unterscheiden sich in ihrer Aufgabe, nicht im Grundbauplan. Alle haben Dendriten, Zellkörper und Axon.',
  ),
  nr.cloze(
    'bauteile~luecke',
    'Ergänze den fehlenden Begriff.',
    'Jede Nervenzelle besteht aus Dendriten, einem Zellkörper und einem langen Fortsatz, dem ___.',
    [['Axon', 'Neurit']],
    'Dieser Fortsatz leitet Erregungen weg vom Zellkörper.',
    'Dieser Fortsatz kann bei einem Menschen über einen Meter lang sein. Die längsten reichen vom Rückenmark bis in die Zehen.',
  ),
)


// ═══ LB1 · Auge und Ohr ══════════════════════════════════════════════════════

const ao = bank('augeohr', 'Wikipedia: Ohr', 'https://de.wikipedia.org/wiki/Ohr')

const AUGE_OHR = gen(
  ao.img(
    'img-ohr-blank-a',
    'Beschrifte das Ohr: Wie heißen die Bauteile, auf die die Linien zeigen?',
    EAR_BLANK_ASSET,
    ['ohrmuschel', 'gehoergang', 'trommelfell', 'schnecke'],
    ['Netzhaut', 'Regenbogenhaut'],
    'Die Ohrmuschel fängt Schall auf und der Gehörgang leitet ihn nach innen. Am Ende des Gangs liegt eine dünne Haut, die in Schwingung gerät. Im Innenohr wandelt ein spiralig gewundenes Organ die Schwingungen um.',
    'Das Ohr gliedert sich in Außen-, Mittel- und Innenohr. Der Weg des Schalls führt durch alle drei Abschnitte.',
  ),
  ao.img(
    'img-ohr-blank-b',
    'Beschrifte weitere Teile desselben Ohres. Wie heißen die Bauteile, auf die die Linien zeigen?',
    EAR_BLANK_ASSET,
    ['knoechelchen', 'bogengaenge', 'ohrtrompete', 'hoernerv'],
    ['Glaskörper', 'Sehnerv'],
    'Drei winzige Knochen im Mittelohr übertragen die Schwingung weiter. Die Gänge im Innenohr gehören zum Gleichgewichtsorgan. Ein Nerv führt die Hörsignale zum Gehirn, ein schmaler Kanal verbindet das Mittelohr mit dem Rachen.',
    'Zum Innenohr gehören sowohl das Hörorgan als auch das Gleichgewichtsorgan. Beide melden ihre Signale über Nerven an das Gehirn.',
  ),
  ao.img(
    'img-ohr-num-a',
    'Beschrifte das Innen- und Mittelohr: Wie heißen die Bauteile an den markierten Nummern?',
    EAR_NUM_ASSET,
    ['schnecke', 'bogengang', 'trommelfell', 'ohrtrompete'],
    ['Hornhaut', 'Linse'],
    'Die gewundene Struktur ist das Hörorgan. Das runde Häutchen zwischen Gehörgang und Mittelohr schwingt mit dem Schall. Der Kanal zum Rachen gleicht den Druck aus.',
    'Die Abbildung zeigt nur einen Ausschnitt des Ohres mit den zugehörigen Nerven. Die Bauteile sind farbig unterlegt, damit man sie voneinander unterscheiden kann.',
  ),
  ao.img(
    'img-ohr-num-b',
    'Beschrifte noch einmal das Mittel- und Innenohr. Wie heißen die Bauteile an den markierten Nummern?',
    EAR_NUM_ASSET,
    ['hammer', 'schnecke', 'ohrtrompete', 'hoernerv'],
    ['Pupille', 'Netzhaut'],
    'Der erste der drei Gehörknöchelchen liegt direkt am Trommelfell. Der Nerv, der von der Schnecke abgeht, ist der Hörnerv.',
    'Die Übertragung im Mittelohr geschieht mechanisch über eine Kette kleiner Knochen. Erst im Innenohr wird sie in Erregung umgewandelt.',
  ),
  ao.match(
    'ohr-aufgabe',
    'Welche Aufgabe hat der jeweilige Teil des Ohres? Ordne zu. Eine Aufgabe passt zu keinem Teil.',
    ['Ohrmuschel', 'Trommelfell', 'Gehörknöchelchen', 'Schnecke'],
    [
      'Fängt Schallwellen auf und lenkt sie in den Gehörgang',
      'Gerät durch den Schall in Schwingung',
      'Übertragen die Schwingung und verstärken sie',
      'Wandelt Schwingungen in Erregungen um',
    ],
    'Gleicht den Luftdruck zwischen Mittelohr und Rachen aus',
    'Das letzte Teil der Kette enthält die Sinneszellen. Der Druckausgleich ist die Aufgabe eines anderen Bauteils.',
    'Beim Hören arbeiten mechanische und sinnesphysiologische Schritte nacheinander. Zuerst wird die Schwingung übertragen, dann in Nervensignale übersetzt.',
  ),
  ao.match(
    'auge-aufgabe',
    'Welche Aufgabe hat der jeweilige Teil des Auges? Ordne zu. Eine Aufgabe passt zu keinem Teil.',
    ['Hornhaut', 'Regenbogenhaut', 'Linse', 'Netzhaut'],
    [
      'Durchsichtiger Schutz an der Vorderseite des Auges',
      'Regelt durch die Größe der Pupille, wie viel Licht ins Auge fällt',
      'Bündelt das Licht, sodass ein scharfes Bild entsteht',
      'Enthält die Lichtsinneszellen',
    ],
    'Leitet Hörsignale zum Gehirn',
    'Der Eingang für Licht ist geschützt, geregelt und scharf gestellt. Erst auf der Rückseite liegen die Sinneszellen.',
    'Das Auge arbeitet wie eine Kamera mit Fenster, Blende, Objektiv und Filmschicht. Anders als bei der Kamera verarbeitet aber das Gehirn die Bilder.',
  ),
  ao.sort(
    'sehweg',
    'Du betrachtest einen Baum. Bringe die Stationen des Lichts und der Information in die richtige Reihenfolge.',
    [
      'Das Licht trifft auf die Hornhaut',
      'Das Licht fällt durch die Pupille',
      'Die Linse bündelt die Strahlen',
      'Auf der Netzhaut entsteht ein Bild, die Lichtsinneszellen werden erregt',
      'Der Sehnerv leitet die Erregung zum Gehirn',
    ],
    'Das Licht passiert zuerst die durchsichtigen Teile am Auge. Erst auf der Netzhaut wird es in Erregung umgewandelt.',
    'Das Bild auf der Netzhaut steht auf dem Kopf und ist seitenverkehrt. Das Gehirn dreht es bei der Verarbeitung wieder um.',
  ),
  ao.sort(
    'hoerweg',
    'Eine Hupe ertönt. Bringe die Stationen des Schalls im Ohr in die richtige Reihenfolge.',
    [
      'Die Ohrmuschel fängt die Schallwellen auf',
      'Das Trommelfell schwingt im Takt der Schallwellen',
      'Die Gehörknöchelchen übertragen die Schwingung',
      'Die Haarsinneszellen in der Schnecke werden erregt',
      'Der Hörnerv leitet die Erregung zum Gehirn',
    ],
    'Der Schall wird zuerst gesammelt, dann mechanisch übertragen und erst in der Schnecke in Erregung umgewandelt.',
    'Im Mittelohr wird die Schwingung verstärkt, bevor sie ins flüssigkeitsgefüllte Innenohr gelangt. Dadurch geht wenig Energie verloren.',
  ),
  ao.classify(
    'bereiche',
    'Das Ohr besteht aus drei Abschnitten. Ordne jeden Teil seinem Abschnitt zu.',
    ['Außenohr', 'Mittelohr', 'Innenohr'],
    [
      ['Ohrmuschel', 0],
      ['Gehörgang', 0],
      ['Hammer', 1],
      ['Steigbügel', 1],
      ['Hörschnecke', 2],
      ['Bogengänge', 2],
    ],
    'Das Außenohr leitet den Schall nach innen, das Mittelohr überträgt ihn mechanisch und das Innenohr wandelt ihn um.',
    'Die Abschnitte sind nach ihrer Lage von außen nach innen benannt. Nur in einem von ihnen sitzen Sinneszellen, und zwar sowohl für das Hören als auch für das Gleichgewicht.',
  ),
  ao.classify(
    'auge-oder-ohr',
    'Gehört der Teil zum Auge oder zum Ohr? Ordne zu.',
    ['Auge', 'Ohr'],
    [
      ['Netzhaut', 0],
      ['Glaskörper', 0],
      ['Gelber Fleck', 0],
      ['Ohrtrompete', 1],
      ['Amboss', 1],
      ['Hörnerv', 1],
    ],
    'Netzhaut, Glaskörper und Gelber Fleck liegen im Augapfel. Amboss, Ohrtrompete und Hörnerv gehören zum Hörsinn.',
    'Beide Sinnesorgane haben einen Zugang für den Reiz, eine Übertragungsstrecke und eine Schicht mit Sinneszellen. Daran erkennt man ihren ähnlichen Aufbau.',
  ),
  ao.text(
    'mittelohr',
    'In welchem Abschnitt des Ohres liegen die drei Gehörknöchelchen: im Außenohr, im Mittelohr oder im Innenohr?',
    ['Mittelohr', 'im Mittelohr', 'Im Mittelohr'],
    'Mittelohr',
    'Dieser Abschnitt liegt zwischen dem Trommelfell und dem Innenohr. Ein schmaler Kanal verbindet ihn mit dem Rachenraum.',
    'Die Knöchelchen heißen Hammer, Amboss und Steigbügel. Sie gehören zu den kleinsten Knochen des Körpers.',
  ),
  ao.text(
    'pupille',
    'Wie heißt die schwarz erscheinende Öffnung in der Mitte der Regenbogenhaut, durch die das Licht ins Auge fällt?',
    ['Pupille', 'die Pupille', 'Sehloch'],
    'Pupille',
    'Ihre Größe wird von Muskeln in der Regenbogenhaut verändert. Dahinter liegt die Linse.',
    'Sie erscheint schwarz, weil das einfallende Licht im Augeninneren fast vollständig aufgenommen wird. Nur wenig Licht tritt wieder nach außen.',
  ),
  ao.text(
    'blinder-fleck',
    'An einer Stelle der Netzhaut verlässt der Sehnerv das Auge, dort gibt es keine Lichtsinneszellen. Wie heißt diese Stelle?',
    ['blinder Fleck', 'Blinder Fleck', 'der blinde Fleck'],
    'Blinder Fleck',
    'Dort kann kein Bild entstehen. Das Gehirn ergänzt die fehlende Stelle, sodass man sie im Alltag nicht bemerkt.',
    'Mit einem einfachen Versuch lässt sich die Stelle finden: Man fixiert ein Kreuz, während ein Punkt seitlich bewegt wird. Bei einem bestimmten Abstand verschwindet der Punkt.',
  ),
  ao.mc(
    'druckausgleich',
    'Beim Start eines Flugzeugs knackt es in den Ohren. Welcher Vorgang gleicht dabei den Luftdruck aus?',
    'Luft strömt durch die Ohrtrompete zwischen Rachen und Mittelohr',
    [
      'Das Trommelfell reißt kurz ein und verheilt sofort wieder',
      'Die Schnecke pumpt Flüssigkeit in den Gehörgang',
      'Die Ohrmuschel verengt sich und schließt den Gehörgang',
    ],
    'Das Trommelfell kann nur frei schwingen, wenn auf beiden Seiten gleicher Druck herrscht. Der Kanal öffnet sich beim Schlucken oder Gähnen.',
    'Bei Erkältungen schwillt die Schleimhaut an und blockiert diesen Kanal. Dann fühlt sich das Ohr dumpf an.',
  ),
  ao.cause(
    'auge-schutz',
    'Das Auge ist durch mehrere Einrichtungen geschützt. Ordne jede Situation der Schutzreaktion zu. Eine Reaktion bleibt übrig.',
    [
      ['Ein Staubkorn gelangt ins Auge', 'Tränenflüssigkeit spült es heraus'],
      ['Ein greller Lichtblitz trifft das Auge', 'Die Pupille verengt sich'],
      ['Ein Ball fliegt auf das Gesicht zu', 'Der Lidschlussreflex schützt das Auge'],
    ],
    ['Die Linse wird flacher'],
    'Tränenflüssigkeit, Lidschluss und Pupillenreaktion schützen das empfindliche Auge. Die Linse ändert ihre Form nur beim Scharfstellen.',
    'Auch Wimpern und Augenbrauen fangen Schmutz und Schweiß ab. Das Auge ist zusätzlich von der Augenhöhle umgeben, die es vor Stößen schützt.',
  ),
  ao.cause(
    'hoerschaden',
    'Das Gehör kann durch äußere Einflüsse geschädigt werden. Ordne jede Ursache ihrer Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Dauerhaft sehr laute Musik über Kopfhörer', 'Haarsinneszellen in der Schnecke werden geschädigt, das Gehör verschlechtert sich'],
      ['Ein verstopfter Kanal zum Rachen bei Erkältung', 'Der Druckausgleich ist gestört und das Ohr fühlt sich dumpf an'],
      ['Ein Riss im Trommelfell', 'Der Schall wird schlechter auf die Gehörknöchelchen übertragen'],
    ],
    ['Die Netzhaut löst sich vom Augenhintergrund'],
    'Zerstörte Haarsinneszellen wachsen nicht nach. Deshalb sind Lärmschäden dauerhaft.',
    'Gehörschutz und mäßige Lautstärke bewahren die Sinneszellen. Schäden am Mittelohr lassen sich dagegen oft medizinisch behandeln.',
  ),
)

// ═══ LB1 · Haut als Sinnesorgan ═══════════════════════════════════════════════

const hu = bank('haut', 'Wikipedia: Haut', 'https://de.wikipedia.org/wiki/Haut')

/** Empfindungsstärke bei Dauerreiz: schnelles Abklingen (Adaptation). */
const adaptHaut = (t: number): number => 96 * Math.exp(-t / 10) + 4

const HAUT = gen(
  hu.match(
    'schichten',
    'Die Haut besteht aus drei Schichten. Ordne jeder Schicht ihr Merkmal zu. Ein Merkmal passt zu keiner Schicht.',
    ['Oberhaut', 'Lederhaut', 'Unterhaut'],
    [
      'Äußere Schicht aus Zellen, die verhornen und abschilfern',
      'Enthält Nervenenden, Blutgefäße, Schweißdrüsen und Haarwurzeln',
      'Fettgewebe als Polster und Schutz vor Kälte',
    ],
    'Bildet Antikörper gegen Krankheitserreger',
    'Die Schichten liegen wie Etagen übereinander. Sinneskörperchen und Drüsen befinden sich in der mittleren Schicht.',
    'Die Haut ist das größte Organ des Menschen. Sie schützt den Körper, reguliert die Temperatur und vermittelt viele Sinneseindrücke.',
  ),
  hu.sort(
    'schichten-reihe',
    'Eine Nadel dringt Schicht für Schicht in die Haut ein. Bringe die Hautschichten in die Reihenfolge, in der sie die Nadel durchsticht.',
    [
      'Hornschicht der Oberhaut',
      'Keimschicht der Oberhaut',
      'Lederhaut mit Nerven und Gefäßen',
      'Unterhaut mit Fettgewebe',
    ],
    'Die Nadel passiert zuerst die tote Hornschicht, dann die lebenden Zellen der Oberhaut. In der Lederhaut trifft sie auf Nervenenden, deshalb schmerzt es erst dort.',
    'In einer tiefen Lage der Oberhaut entstehen ständig neue Zellen. Sie schieben sich nach außen, verhornen und werden abgestoßen.',
  ),
  hu.classify(
    'sinne-haut',
    'In der Haut sitzen Rezeptoren für verschiedene Sinne. Ordne jede Meldung dem passenden Sinn zu.',
    ['Tast- und Drucksinn', 'Temperatursinn', 'Schmerzsinn'],
    [
      ['Du spürst, wie eine Feder über den Arm streicht', 0],
      ['Du merkst, dass ein Eiswürfel kalt ist', 1],
      ['Du spürst einen Nadelstich', 2],
      ['Jemand drückt dir fest die Hand', 0],
      ['Du merkst, dass das Badewasser warm ist', 1],
      ['Du spürst einen tiefen Schnitt', 2],
    ],
    'Die Haut enthält Sinneszellen für Berührung, Wärme, Kälte und Schmerz. Jede reagiert bevorzugt auf ihren Reiz.',
    'Die Rezeptoren sind ungleichmäßig verteilt. An manchen Stellen liegen mehr Kälte-, an anderen mehr Wärmepunkte.',
  ),
  hu.match(
    'anhaenge',
    'Die Haut enthält verschiedene Strukturen. Ordne jeder Struktur ihre Aufgabe zu. Eine Aufgabe passt zu keiner Struktur.',
    ['Schweißdrüsen', 'Talgdrüsen', 'Pigmentzellen', 'Tastkörperchen'],
    [
      'Kühlen den Körper, wenn der Schweiß verdunstet',
      'Halten Haut und Haare geschmeidig',
      'Bilden einen Farbstoff als Schutz vor UV-Strahlung',
      'Melden Berührung und Druck',
    ],
    'Speichern Blut als Reserve',
    'Drüsen geben Stoffe ab, Pigmentzellen schützen vor Strahlung und Tastkörperchen sind Sinneszellen. Eine Blutreserve legt die Haut nicht an.',
    'Die Haut erfüllt Schutz-, Regel- und Sinnesaufgaben zugleich. Jede dieser Strukturen übernimmt einen Teil davon.',
  ),
  hu.cause(
    'regelung',
    'Die Haut hilft, die Körpertemperatur und das Sonnenlicht zu regeln. Ordne jede Situation der Reaktion der Haut zu. Eine Reaktion bleibt übrig.',
    [
      ['Du rennst bei Hitze', 'Die Haut gibt Schweiß ab, dessen Verdunstung kühlt'],
      ['Du frierst im Schwimmbad', 'Die Haut bekommt eine Gänsehaut und die Hautgefäße verengen sich'],
      ['Du bist lange intensiver Sonne ausgesetzt', 'Pigmentzellen bilden mehr Farbstoff und die Haut bräunt'],
    ],
    ['Die Haut bildet ein Hormon, das den Blutzucker senkt'],
    'Durch Verdunsten von Schweiß wird dem Körper Wärme entzogen. Bei Kälte verringern verengte Gefäße den Wärmeverlust.',
    'Die Haut ist ein wichtiges Regelorgan für die Körpertemperatur. Dabei wirken Nerven, Gefäße und Drüsen zusammen.',
  ),
  hu.cause(
    'adaptation-haut',
    'Die Hautrezeptoren melden vor allem Veränderungen. Ordne jede Situation ihrem Ergebnis zu. Ein Ergebnis bleibt übrig.',
    [
      ['Du ziehst einen Pullover an', 'Nach einiger Zeit spürst du ihn kaum noch'],
      ['Du steigst in ein warmes Bad', 'Das Wasser kommt dir nach kurzer Zeit weniger heiß vor'],
      ['Jemand tippt dir auf die Schulter', 'Du bemerkst die neue Berührung sofort'],
    ],
    ['Die Hautzellen verlieren ihre Fähigkeit, Reize aufzunehmen'],
    'Rezeptoren in der Haut senden bei gleichbleibendem Reiz immer weniger Signale. Eine neue Berührung löst dagegen wieder starke Erregung aus.',
    'Die Anpassung schützt vor Reizüberflutung. Wichtige neue Reize fallen so besser auf.',
  ),
  hu.text(
    'zweipunkt-rechnen',
    'Beim Zweipunktversuch setzt man zwei Stiftspitzen auf die Haut. An der Fingerkuppe spürt man sie getrennt ab 2 mm Abstand, am Rücken erst ab 40 mm. Wie viel mal größer ist der Mindestabstand am Rücken?',
    ['20', '20-mal', '20 mal', 'das 20-Fache'],
    '20',
    'Man rechnet 40 mm : 2 mm = 20. Am Rücken müssen die Punkte also 20-mal weiter auseinander liegen.',
    'Dieser Mindestabstand heißt Zweipunktschwelle. Er hängt davon ab, wie viele Tastkörperchen je Fläche vorhanden sind.',
  ),
  hu.mc(
    'zweipunkt-grund',
    'Warum spürt man an den Fingerspitzen zwei nahe Punkte getrennt, am Rücken aber nicht?',
    'An den Fingerspitzen liegen mehr Tastkörperchen',
    [
      'Die Haut am Rücken ist viel dünner',
      'Der Rücken hat überhaupt keine Nerven',
      'Die Fingerspitzen sind meistens etwas wärmer',
    ],
    'Je dichter die Rezeptoren liegen, desto feiner kann man Berührungen unterscheiden. Die Fingerspitzen gehören zu den empfindlichsten Stellen der Haut.',
    'Auch im Gehirn ist für die Hand und die Lippen ein besonders großer Bereich zuständig. Das erklärt, warum diese Stellen so fein tasten.',
  ),
  hu.mc(
    'schmerzsinn',
    'Welche Bedeutung hat der Schmerzsinn für den Menschen?',
    'Er warnt vor Verletzungen und veranlasst Schutzreaktionen',
    [
      'Er sorgt dafür, dass die Haut Wärme speichert',
      'Er lässt die Haut stärker durchbluten, damit Wunden schneller wachsen',
      'Er dient nur dazu, Kälte zu melden',
    ],
    'Menschen, die keinen Schmerz spüren, verletzen sich oft schwer, ohne es zu bemerken. Der Schmerz ist ein Schutzsystem des Körpers.',
    'Schmerz entsteht, wenn Gewebe geschädigt wird oder werden könnte. Freie Nervenenden melden solche Reize an das Gehirn.',
  ),
  hu.text(
    'melanin',
    'Wie heißt der braune Farbstoff der Haut, der vor schädlicher UV-Strahlung schützt?',
    ['Melanin'],
    'Melanin',
    'Er wird in Pigmentzellen gebildet. Bei starker Sonneneinstrahlung entsteht mehr davon.',
    'Die Bräunung ist eine Schutzreaktion der Haut. Trotzdem schädigt zu viel UV-Strahlung die Zellen und erhöht das Risiko für Hautkrebs.',
  ),
  hu.text(
    'oberhaut',
    'Wie heißt die äußerste Schicht der Haut, deren oberste Zellen verhornen und ständig abgeschilfert werden?',
    ['Oberhaut', 'die Oberhaut', 'Epidermis'],
    'Oberhaut',
    'Sie schützt den Körper vor Austrocknen und vor eindringenden Keimen. Ihre äußerste Lage besteht aus abgestorbenen Zellen.',
    'Die Zellen werden in tieferen Lagen ständig neu gebildet. Sie wandern in einigen Wochen nach oben.',
  ),
  hu.multi(
    'sonnenschutz',
    'Wie schützt man die Haut vor Sonnenbrand? Wähle alle sinnvollen Maßnahmen.',
    [
      'Die Mittagssonne meiden und Schatten suchen',
      'Sonnencreme mit hohem Lichtschutzfaktor auftragen',
      'Kleidung und eine Kopfbedeckung tragen',
    ],
    [
      'Im Solarium vorbräunen, dann ist die Haut geschützt',
      'Bei Wolken ist keine UV-Strahlung vorhanden',
    ],
    'UV-Strahlung schädigt die Zellen der Oberhaut. Schutz bieten Schatten, Textilien und Cremes.',
    'Auch durch Wolken dringt ein großer Teil der UV-Strahlung hindurch. Solarien setzen die Haut zusätzlich zur Sonne Strahlung aus.',
  ),
  hu.mc(
    'dreischalen',
    'Beim Drei-Schalen-Versuch hält man eine Hand in kaltes und die andere in warmes Wasser. Danach taucht man beide Hände in lauwarmes Wasser. Was empfinden die Hände?',
    'Die kalte Hand empfindet es als warm, die warme als kühl',
    [
      'Beide Hände empfinden sofort dieselbe Temperatur',
      'Beide Hände empfinden das Wasser als eiskalt',
      'Beide Hände empfinden das Wasser als sehr heiß',
    ],
    'Die Temperaturrezeptoren melden nur Unterschiede zur vorherigen Temperatur. Deshalb täuschen sie bei lauwarmem Wasser unterschiedliche Wärme vor.',
    'Der Versuch zeigt, dass der Temperatursinn kein Thermometer ist. Er meldet vor allem Veränderungen und nicht absolute Werte.',
  ),
  hu.stopRead(
    'dreischalen-zeit',
    'Beim Drei-Schalen-Versuch müssen beide Hände gleich lang in den beiden Schalen bleiben, damit sich die Rezeptoren anpassen. Die Zeit wird deshalb mit einer Stoppuhr überwacht.',
    {
      question: 'Die Stoppuhr zeigt, wie lange die Hände in den Schalen waren. Lies die Zeit ab (Minuten und Sekunden).',
      value: 90,
      solution: 'Die Zeit beträgt 1 min 30 s.',
      explanation: 'Der Minutenzeiger zeigt auf 1 min, der Sekundenzeiger auf 30 s. Zusammen sind das 90 s.',
    },
  ),
  hu.curve(
    'adaptation-kurve',
    'Die Hautrezeptoren melden einen gleichbleibenden Druck nur kurz stark. Dann lässt die Meldung nach, obwohl der Druck bleibt.',
    {
      question:
        'Du legst bei t = 0 ein enges Armband an, das mit gleichbleibendem Druck auf der Haut liegt. Zeichne, wie stark du es spürst (relative Einheiten) von 0 bis 40 Sekunden.',
      xAxis: { min: 0, max: 40, step: 5, label: 'Zeit t in s' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Empfindung (rel. Einheiten)' },
      target: { type: 'samples', points: cdSamplesFromFunction(adaptHaut, 0, 40, 41) },
      tolerance: { abs: 14 },
      features: [
        { type: 'startsAt', y: 100, tol: 14 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 40, minChange: 50 },
        { type: 'endsAt', y: 6, tol: 14 },
      ],
      solution: 'Die Kurve beginnt hoch und fällt rasch ab, bis sie nahe null verläuft.',
      explanation:
        'Die Rezeptoren senden bei gleichbleibendem Druck immer weniger Signale. Die Empfindung klingt deshalb ab, auch wenn der Reiz bleibt.',
    },
  ),
  hu.sort(
    'schmerzweg',
    'Du trittst auf einen spitzen Stein. Bringe den Weg der Information in die richtige Reihenfolge.',
    [
      'Freie Nervenenden in der Fußsohle werden gereizt',
      'Die Erregung wird über sensorische Nerven zum Rückenmark geleitet',
      'Im Rückenmark wird auf die nächste Nervenbahn umgeschaltet',
      'Die Erregung gelangt ins Gehirn',
      'Im Gehirn entsteht die bewusste Schmerzempfindung',
    ],
    'Der Reiz beginnt an der Haut und wandert dann über Rückenmark und Gehirn weiter. Erst im Gehirn wird der Schmerz bewusst.',
    'Schon vor der bewussten Wahrnehmung kann ein Reflex den Fuß zurückziehen. Der Schutz wirkt also schneller als das Erleben.',
  ),
)


// ═══ LB1 · Hormonsystem ══════════════════════════════════════════════════════

const hr = bank('hormon', 'Wikipedia: Hormon', 'https://de.wikipedia.org/wiki/Hormon')

const HORMONE = gen(
  hr.match(
    'druese-hormon',
    'Hormondrüsen bilden Hormone. Ordne jeder Drüse das Hormon zu, das sie hauptsächlich bildet. Ein Hormon passt zu keiner Drüse.',
    ['Schilddrüse', 'Nebenniere', 'Bauchspeicheldrüse', 'Hoden'],
    ['Thyroxin', 'Adrenalin', 'Insulin', 'Testosteron'],
    'Östrogen',
    'Jede Hormondrüse stellt bestimmte Hormone her. Östrogen entsteht dagegen vor allem in den Eierstöcken.',
    'Hormone sind Botenstoffe, die in sehr kleinen Mengen wirken. Weil jede Drüse eigene Hormone bildet, kann der Körper viele Vorgänge getrennt regeln.',
  ),
  hr.classify(
    'nerven-hormone',
    'Informationen werden im Körper über Nerven oder über Hormone weitergegeben. Ordne jede Eigenschaft dem passenden System zu.',
    ['Nervensystem', 'Hormonsystem'],
    [
      ['Die Meldung läuft als elektrische Erregung über Nervenbahnen', 0],
      ['Botenstoffe werden mit dem Blut zu den Zielzellen transportiert', 1],
      ['Die Wirkung setzt innerhalb von Sekundenbruchteilen ein', 0],
      ['Die Wirkung hält oft viele Minuten bis Stunden an', 1],
      ['Die Meldung geht gezielt an ein einzelnes Organ', 0],
      ['Die Meldung erreicht alle Körperzellen, wirkt aber nur an passenden Zellen', 1],
    ],
    'Nerven sind schnell und punktgenau. Hormone arbeiten langsamer, wirken aber länger und breiter.',
    'Beide Systeme ergänzen sich und werden oft gemeinsam gesteuert. Ein Beispiel ist die Reaktion auf Gefahr, bei der zuerst Nerven und danach Hormone wirken.',
  ),
  hr.cause(
    'schluessel-schloss',
    'Hormone wirken nach dem Schlüssel-Schloss-Prinzip. Ordne jede Situation dem passenden Ergebnis zu. Ein Ergebnis bleibt übrig.',
    [
      ['Ein Hormon passt zum Rezeptor einer Zelle', 'Die Zelle reagiert, zum Beispiel mit einer veränderten Stoffaufnahme'],
      ['Ein anderes Hormon trifft auf die Zelle, passt aber nicht zum Rezeptor', 'Die Zelle zeigt keine Reaktion'],
      ['Der Rezeptor einer Zelle fehlt oder ist blockiert', 'Das Hormon bleibt an dieser Zelle wirkungslos'],
    ],
    ['Das Hormon wird in der Zelle sofort in Fett umgewandelt'],
    'Hormone werden mit dem Blut überall hin transportiert. Nur Zellen mit dem richtigen Rezeptor können sie erkennen und darauf antworten.',
    'Das Bild von Schlüssel und Schloss beschreibt, dass die Form des Hormons genau zum Rezeptor passen muss. Passt die Form nicht, bleibt die Wirkung aus.',
  ),
  hr.mc(
    'schluessel-warum',
    'Hormone gelangen mit dem Blut an alle Körperzellen. Warum reagieren trotzdem nur bestimmte Zellen?',
    'Nur Zielzellen haben Rezeptoren, die zum Hormon passen',
    [
      'Das Blut transportiert Hormone nur in einzelne Organe',
      'Die anderen Zellen zerstören das Hormon sofort',
      'Hormone wirken nur auf die Zellen der Drüse, in der sie entstanden sind',
    ],
    'Ohne passenden Rezeptor bleibt ein Hormon an einer Zelle ohne Wirkung. So kann ein einziges Hormon gezielt einige Zelltypen beeinflussen.',
    'Die Empfindlichkeit einer Zelle für ein Hormon hängt von der Zahl ihrer Rezeptoren ab. Fehlen Rezeptoren, kann die Wirkung auch bei viel Hormon ausbleiben.',
  ),
  hr.text(
    'zielzellen',
    'Wie nennt man Zellen, die ein bestimmtes Hormon erkennen und darauf reagieren?',
    ['Zielzellen', 'Zielzelle', 'Zielorgane', 'Zielorgan'],
    'Zielzellen',
    'Sie tragen passende Rezeptoren. Andere Zellen im selben Gewebe reagieren auf das Hormon nicht.',
    'Ein Hormon kann an verschiedenen Zelltypen unterschiedliche Wirkungen haben. Insulin wirkt zum Beispiel an Muskel-, Leber- und Fettzellen.',
  ),
  hr.text(
    'rezeptor-wort',
    'Wie heißt das Molekül an oder in einer Zelle, an das ein Hormon wie ein Schlüssel ins Schloss bindet?',
    ['Rezeptor', 'Rezeptoren', 'Hormonrezeptor'],
    'Rezeptor',
    'Es besteht aus Eiweiß und ist auf ein bestimmtes Hormon abgestimmt. Erst durch die Bindung wird in der Zelle eine Wirkung ausgelöst.',
    'Die Bindung ist reversibel: Das Hormon löst sich wieder und wird abgebaut. Dadurch kann der Körper die Wirkung zeitlich begrenzen.',
  ),
  hr.text(
    'hormondruese-wort',
    'Wie nennt man Drüsen, die ihre Wirkstoffe direkt in das Blut abgeben, und nicht über einen Ausführgang nach außen?',
    ['Hormondrüsen', 'Hormondrüse', 'endokrine Drüsen', 'endokrine Drüse', 'Drüsen mit innerer Sekretion'],
    'Hormondrüsen',
    'Schilddrüse, Nebenniere und Hypophyse sind Beispiele dafür. Ihre Zellen liegen dicht an Blutgefäßen.',
    'Drüsen mit Ausführgang geben ihr Sekret dagegen nach außen oder in den Verdauungstrakt ab. Beispiele dafür sind Speichel- und Schweißdrüsen.',
  ),
  hr.sort(
    'adrenalin-kette',
    'Ein Reh springt dir plötzlich vor das Fahrrad. Bringe den Ablauf der Hormonwirkung in die richtige Reihenfolge.',
    [
      'Das Gehirn nimmt die Gefahr wahr',
      'Die Nebenniere gibt Adrenalin ins Blut ab',
      'Das Blut transportiert das Hormon zu Herz und Muskeln',
      'Herzschlag und Atmung steigen',
      'Der Körper ist leistungsbereit für Flucht oder Kampf',
    ],
    'Auf die Wahrnehmung folgt die Hormonabgabe, dann der Transport mit dem Blut. Erst danach zeigt sich die Wirkung an den Zielorganen.',
    'Dieser Botenstoff bereitet den Körper in Sekunden bis Minuten auf eine Belastung vor. Es wirkt zusammen mit dem Nervensystem.',
  ),
  hr.cause(
    'adrenalin-wirkung',
    'Adrenalin wirkt an verschiedenen Organen. Ordne jedes Organ seiner Reaktion zu. Eine Reaktion bleibt übrig.',
    [
      ['Herz', 'Es schlägt schneller und kräftiger'],
      ['Leber', 'Sie gibt zusätzlich Traubenzucker ins Blut ab'],
      ['Darm', 'Seine Verdauungsarbeit wird gehemmt'],
    ],
    ['Der Blutzuckerspiegel sinkt stark'],
    'Adrenalin stellt Energie für die Muskeln bereit. Die Verdauung hat dabei vorübergehend Pause.',
    'Der Körper lenkt Blut und Energie dorthin, wo sie bei Gefahr gebraucht werden. Nach der Gefahr werden diese Veränderungen wieder zurückgefahren.',
  ),
  hr.mc(
    'jodmangel',
    'Ein Mensch nimmt über lange Zeit zu wenig Jod auf. Welche Folge kann das haben?',
    'Die Schilddrüse vergrößert sich, weil Jod fehlt',
    [
      'Die Bauchspeicheldrüse bildet zu viel Insulin',
      'Die Nebenniere stellt ihre Arbeit völlig ein',
      'Die Hypophyse wird dadurch deutlich kleiner',
    ],
    'Die Schilddrüse braucht Jod für ihr Hormon Thyroxin. Bei Mangel versucht sie, durch Wachstum mehr Hormon zu bilden.',
    'Die sichtbare Vergrößerung am Hals nennt man Kropf. Jodsalz und Seefisch helfen, dem Mangel vorzubeugen.',
  ),
  hr.text(
    'jod',
    'Welches Spurenelement braucht die Schilddrüse, um ihr Hormon Thyroxin herzustellen?',
    ['Jod', 'Iod'],
    'Jod',
    'Der Körper kann es nicht selbst herstellen und muss es mit der Nahrung aufnehmen. In Gebieten mit jodarmen Böden ist das Risiko eines Mangels größer.',
    'Thyroxin steigert den Stoffwechsel der Zellen. Ein Mangel bremst die Hormonbildung und verändert Wachstum und Leistungsfähigkeit.',
  ),
  hr.match(
    'hormon-wirkung',
    'Welche Wirkung hat das jeweilige Hormon? Ordne zu. Eine Wirkung passt zu keinem Hormon.',
    ['Insulin', 'Adrenalin', 'Thyroxin', 'Testosteron'],
    [
      'Senkt den Blutzuckerspiegel',
      'Macht den Körper leistungsbereit',
      'Steigert den Stoffwechsel der Zellen',
      'Fördert die Entwicklung männlicher Merkmale in der Pubertät',
    ],
    'Zieht die Pupille zu einem winzigen Punkt zusammen',
    'Jedes Hormon hat ein klares Wirkungsprofil. Die Verengung der Pupille wird dagegen über Nerven gesteuert.',
    'Hormone steuern Wachstum, Stoffwechsel, Fortpflanzung und Stressreaktionen. Ihre Wirkung ist oft langsam, dafür aber anhaltend.',
  ),
  hr.multi(
    'hormon-merkmale',
    'Was gilt für Hormone? Wähle alle richtigen Aussagen.',
    [
      'Sie werden in Hormondrüsen gebildet',
      'Sie werden mit dem Blut transportiert',
      'Schon kleine Mengen können eine große Wirkung haben',
    ],
    [
      'Sie werden über Nervenbahnen geleitet',
      'Sie wirken nur in dem Organ, in dem sie gebildet wurden',
    ],
    'Hormone sind Botenstoffe des Körpers. Sie wirken in sehr kleinen Mengen und häufig an weit entfernten Zielzellen.',
    'Der Transportweg über das Blut macht das Hormonsystem langsamer als das Nervensystem. Dafür erreicht es den ganzen Körper.',
  ),
  hr.classify(
    'druesenarten',
    'Drüsen geben ihre Stoffe entweder ins Blut oder nach außen ab. Ordne jede Drüse zu.',
    ['Gibt Wirkstoffe ins Blut ab', 'Gibt Sekret nach außen ab'],
    [
      ['Schilddrüse', 0],
      ['Nebenniere', 0],
      ['Hypophyse', 0],
      ['Speicheldrüse', 1],
      ['Schweißdrüse', 1],
      ['Tränendrüse', 1],
    ],
    'Hormondrüsen haben keinen Ausführgang. Speichel, Schweiß und Tränen werden dagegen über Kanäle abgegeben.',
    'Dieser Unterschied bestimmt, wie die Wirkstoffe zum Ziel gelangen. Hormone benötigen den Blutkreislauf als Transportweg.',
  ),
  hr.cause(
    'hormonstoerung',
    'Störungen im Hormonsystem haben Folgen. Ordne jede Störung der passenden Auswirkung zu. Eine Auswirkung bleibt übrig.',
    [
      ['Ein Kind bildet zu wenig Wachstumshormon', 'Es bleibt im Wachstum zurück (Kleinwuchs)'],
      ['Ein Kind bildet viel zu viel Wachstumshormon', 'Es wächst übermäßig stark (Riesenwuchs)'],
      ['Die Bauchspeicheldrüse bildet kein Insulin mehr', 'Der Blutzuckerspiegel bleibt dauerhaft hoch (Diabetes)'],
    ],
    ['Die Haut bildet kein Melanin mehr'],
    'Hormone steuern Wachstum und Stoffwechsel genau. Schon kleine Abweichungen der Menge können deutliche Folgen haben.',
    'Ärzte können einen Hormonmangel oft durch Medikamente ausgleichen. Dazu muss die Ursache aber genau erkannt werden.',
  ),
  hr.cloze(
    'botenstoffe~luecke',
    'Ergänze den fehlenden Begriff.',
    'Hormone sind ___, die über das Blut zu ihren Zielzellen gelangen.',
    [['Botenstoffe', 'Botenstoff', 'Wirkstoffe', 'Signalstoffe']],
    'Sie übermitteln Information von einer Drüse zu den Zellen, die darauf reagieren sollen.',
    'Auch Nervenzellen arbeiten mit solchen Stoffen, wenn sie an einer Synapse Signale weitergeben. Hormone legen aber längere Strecken zurück.',
  ),
)

// ═══ LB1 · Blutzuckerregulation und Regelkreis (leeres Thema, neu gebaut) ═════

const bz = bank('blutzucker', 'Wikipedia: Blutzucker', 'https://de.wikipedia.org/wiki/Blutzucker')

/** Gesunde Person, Mahlzeit bei Minute 30: Anstieg bis 140 mg/dl (Minute 60), dann Rückkehr zu 90. */
const bzGesund = (t: number): number =>
  t < 30 ? 90 : t < 60 ? 90 + (50 * (t - 30)) / 30 : 90 + 50 * Math.exp(-(t - 60) / 35)
/** Diabetes Typ 1 ohne Insulin: Mahlzeit bei Minute 30, Anstieg bis 260, danach nur sehr langsames Sinken. */
const bzOhne = (t: number): number =>
  t < 30 ? 100 : t < 90 ? 100 + (160 * (t - 30)) / 60 : 260 - (30 * (t - 90)) / 90
/** Diabetes Typ 1 mit Insulin: Anstieg bis Minute 45 auf 220, dann Abfall zum Ausgangswert. */
const bzMit = (t: number): number => (t < 45 ? 100 + (120 * t) / 45 : 100 + 120 * Math.exp(-(t - 45) / 40))

const BLUTZUCKER = gen(
  bz.curve(
    'kurve-gesund',
    'Nach einer Mahlzeit steigt der Blutzuckerspiegel vorübergehend an. Gesunde Menschen regeln ihn zurück auf den Ausgangswert.',
    {
      question:
        'Eine gesunde Person hat nüchtern etwa 90 mg/dl Blutzucker. Bei Minute 30 isst sie eine kohlenhydratreiche Mahlzeit. Der höchste Wert von etwa 140 mg/dl wird bei Minute 60 gemessen. Nach etwa drei Stunden ist der Wert wieder fast beim Ausgangswert. Zeichne den Blutzuckerspiegel von 0 bis 180 Minuten.',
      xAxis: { min: 0, max: 180, step: 30, label: 'Zeit t in min' },
      yAxis: { min: 60, max: 160, step: 20, label: 'Blutzucker in mg/dl' },
      target: { type: 'samples', points: cdSamplesFromFunction(bzGesund, 0, 180, 37) },
      tolerance: { abs: 12 },
      keyXs: [30, 60],
      features: [
        { type: 'startsAt', y: 90, tol: 12 },
        { type: 'maximum', x: 60, tol: 15, value: 140, valueTol: 16 },
        { type: 'endsAt', y: 92, tol: 14 },
      ],
      solution: 'Eine flache Linie bei 90, dann ein Anstieg bis 140 bei Minute 60 und ein Abfall zurück auf etwa 90.',
      explanation:
        'Nach dem Essen gelangt Traubenzucker ins Blut. Die Bauchspeicheldrüse gibt Insulin ab, das den Wert wieder senkt.',
    },
  ),
  bz.curve(
    'kurve-ohne-insulin',
    'Bei Diabetes Typ 1 fehlt das Insulin. Der Blutzuckerspiegel bleibt nach dem Essen deshalb lange erhöht.',
    {
      question:
        'Ein Mensch mit unbehandeltem Diabetes Typ 1 hat nüchtern etwa 100 mg/dl. Bei Minute 30 isst er eine Mahlzeit. Bei Minute 90 wird der höchste Wert von etwa 260 mg/dl gemessen. Bis Minute 180 sinkt der Wert nur auf etwa 230 mg/dl. Zeichne den Verlauf von 0 bis 180 Minuten.',
      xAxis: { min: 0, max: 180, step: 30, label: 'Zeit t in min' },
      yAxis: { min: 40, max: 280, step: 40, label: 'Blutzucker in mg/dl' },
      target: { type: 'samples', points: cdSamplesFromFunction(bzOhne, 0, 180, 37) },
      tolerance: { abs: 28 },
      keyXs: [30, 90],
      features: [
        { type: 'startsAt', y: 100, tol: 28 },
        { type: 'maximum', x: 90, tol: 20, value: 260, valueTol: 30 },
        { type: 'endsAt', y: 230, tol: 32 },
      ],
      solution: 'Nach dem Anstieg bis 260 bei Minute 90 sinkt die Kurve nur langsam und bleibt hoch.',
      explanation:
        'Ohne Insulin können die Zellen den Traubenzucker nicht aufnehmen. Er bleibt im Blut und der Spiegel sinkt kaum.',
    },
  ),
  bz.curve(
    'kurve-mit-insulin',
    'Menschen mit Diabetes Typ 1 spritzen Insulin. Es senkt den Blutzucker und gleicht das fehlende Hormon aus.',
    {
      question:
        'Ein Mensch mit Diabetes Typ 1 hat zu Beginn etwa 100 mg/dl. Bei Minute 0 isst er und spritzt Insulin. Der höchste Wert von etwa 220 mg/dl wird bei Minute 45 gemessen. Danach wirkt das Insulin, und bei Minute 180 ist der Wert fast wieder beim Ausgangswert. Zeichne den Verlauf.',
      xAxis: { min: 0, max: 180, step: 30, label: 'Zeit t in min' },
      yAxis: { min: 60, max: 240, step: 30, label: 'Blutzucker in mg/dl' },
      target: { type: 'samples', points: cdSamplesFromFunction(bzMit, 0, 180, 37) },
      tolerance: { abs: 22 },
      keyXs: [45],
      features: [
        { type: 'startsAt', y: 100, tol: 22 },
        { type: 'maximum', x: 45, tol: 15, value: 220, valueTol: 25 },
        { type: 'endsAt', y: 105, tol: 24 },
      ],
      solution: 'Zuerst ein Anstieg bis etwa 220 bei Minute 45, dann ein Abfall fast bis auf den Ausgangswert.',
      explanation:
        'Das gespritzte Insulin ersetzt das fehlende Hormon. Es senkt den Blutzucker wieder, weil Zellen und Leber den Zucker aufnehmen.',
    },
  ),
  bz.sort(
    'insulin-weg',
    'Nach einem Frühstück mit viel Zucker steigt der Blutzuckerspiegel. Bringe die Schritte der Regelung in die richtige Reihenfolge.',
    [
      'Der Blutzuckerspiegel steigt über den Normalwert',
      'Inselzellen der Bauchspeicheldrüse messen den hohen Wert',
      'Die Bauchspeicheldrüse gibt Insulin ins Blut ab',
      'Leber, Muskeln und Fettzellen nehmen Traubenzucker auf und speichern ihn',
      'Der Blutzuckerspiegel sinkt wieder auf den Normalwert',
    ],
    'Zuerst muss der erhöhte Wert wahrgenommen werden. Erst danach folgt die Hormonabgabe und die Wirkung an den Zielzellen.',
    'Die Leber speichert überschüssigen Traubenzucker in Form von Glykogen. Dieser Vorrat steht später für Zeiten ohne Nahrungsaufnahme bereit.',
  ),
  bz.sort(
    'glukagon-weg',
    'Nach einer langen Pause ohne Essen sinkt der Blutzuckerspiegel. Bringe die Schritte der Regelung in die richtige Reihenfolge.',
    [
      'Der Blutzuckerspiegel sinkt unter den Normalwert',
      'Die Bauchspeicheldrüse gibt Glukagon ins Blut ab',
      'Die Leber baut Glykogen zu Traubenzucker ab',
      'Die Leber gibt Traubenzucker ins Blut ab',
      'Der Blutzuckerspiegel steigt wieder auf den Normalwert',
    ],
    'Wieder wird zuerst der Zustand gemessen, danach folgt die Hormonwirkung. Glukagon wirkt vor allem an der Leber.',
    'Insulin und Glukagon sind Gegenspieler. Zusammen halten sie den Blutzuckerspiegel in einem engen Bereich.',
  ),
  bz.match(
    'regelkreis-begriffe',
    'Die Blutzuckerregelung ist ein Regelkreis. Ordne jedem Begriff des Regelkreises sein Beispiel zu. Ein Beispiel passt zu keinem Begriff.',
    ['Sollwert', 'Messfühler', 'Stellglied', 'Regelgröße'],
    [
      'Der normale Blutzuckerbereich',
      'Inselzellen der Bauchspeicheldrüse, die den Blutzucker messen',
      'Leber, Muskel- und Fettzellen, die auf Insulin reagieren',
      'Der aktuelle Blutzuckerspiegel',
    ],
    'Die Schilddrüse, die Thyroxin bildet',
    'Der Regler vergleicht Ist- und Sollwert und löst eine Gegenmaßnahme aus. Die Schilddrüse ist an der Blutzuckerregelung nicht beteiligt.',
    'Regelkreise findet man auch in der Technik, etwa bei einer Heizung mit Thermostat. Dort entspricht die Raumtemperatur dem Blutzuckerspiegel.',
  ),
  bz.mc(
    'ruckkopplung',
    'Warum spricht man bei der Blutzuckerregelung von einem Regelkreis?',
    'Das Ergebnis der Regelung wirkt auf den Messfühler zurück',
    [
      'Der Blutzucker kreist ständig zwischen Leber und Magen',
      'Die Hormone werden in einem Kreis durch den Körper geleitet',
      'Der Körper regelt den Blutzucker nur einmal am Tag',
    ],
    'Sinkt der Wert, wird die Insulinabgabe gebremst. So pendelt der Blutzucker nahe am Sollwert, ohne dass sich eine Abweichung aufschaukelt.',
    'Man nennt dieses Prinzip negative Rückkopplung. Dabei arbeitet die Wirkung der Störung entgegen.',
  ),
  bz.cause(
    'hormonwirkung',
    'Insulin und Glukagon wirken unterschiedlich. Ordne jede Ursache der passenden Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Insulin wird ausgeschüttet', 'Zellen nehmen Traubenzucker auf, der Blutzuckerspiegel sinkt'],
      ['Glukagon wird ausgeschüttet', 'Die Leber gibt Traubenzucker ins Blut ab, der Spiegel steigt'],
      ['Bei Typ-1-Diabetes fehlt Insulin', 'Der Traubenzucker bleibt im Blut und gelangt nicht in die Zellen'],
    ],
    ['Insulin wird in der Leber zu Glukagon umgebaut'],
    'Die beiden Hormone verschieben den Traubenzucker in entgegengesetzte Richtungen. Ohne Insulin bleibt der Zucker im Blut.',
    'Die Bauchspeicheldrüse gibt beide Hormone ab, je nach Bedarf. Die Gegenspieler verhindern sowohl Über- als auch Unterzuckerung.',
  ),
  bz.classify(
    'insulin-glukagon',
    'Insulin und Glukagon sind Gegenspieler. Ordne jede Aussage dem passenden Hormon zu.',
    ['Insulin', 'Glukagon'],
    [
      ['Wird abgegeben, wenn der Blutzucker zu hoch ist', 0],
      ['Wird abgegeben, wenn der Blutzucker zu niedrig ist', 1],
      ['Fördert die Aufnahme von Traubenzucker in die Zellen', 0],
      ['Fördert den Abbau von Glykogen in der Leber', 1],
      ['Fördert die Speicherung von Traubenzucker als Glykogen', 0],
      ['Lässt den Blutzuckerspiegel steigen', 1],
    ],
    'Insulin sorgt dafür, dass Zucker aus dem Blut verschwindet, Glukagon dafür, dass Zucker ins Blut gelangt.',
    'Das Wechselspiel sorgt dafür, dass das Gehirn dauerhaft mit Traubenzucker versorgt bleibt. Es kann kaum andere Energiequellen nutzen.',
  ),
  bz.classify(
    'diabetes-typen',
    'Es gibt verschiedene Formen von Diabetes. Ordne jede Aussage dem passenden Typ zu.',
    ['Diabetes Typ 1', 'Diabetes Typ 2'],
    [
      ['Die Inselzellen bilden kaum noch Insulin, meist beginnt die Krankheit im Kindes- oder Jugendalter', 0],
      ['Die Körperzellen reagieren immer schwächer auf Insulin, oft verbunden mit Übergewicht und Bewegungsmangel', 1],
      ['Er wird immer mit Insulin behandelt, das gespritzt oder über eine Pumpe abgegeben wird', 0],
      ['Er kann sich oft durch Gewichtsabnahme, Bewegung und gesündere Ernährung bessern', 1],
    ],
    'Bei einem Typ fehlt das Hormon, beim anderen sprechen die Zellen schlechter darauf an.',
    'Beide Formen führen zu dauerhaft erhöhten Blutzuckerwerten. Unbehandelt schädigen sie Gefäße, Nerven, Augen und Nieren.',
  ),
  bz.text(
    'diabetes-wort',
    'Wie heißt die Stoffwechselkrankheit, bei der der Blutzuckerspiegel dauerhaft zu hoch ist, weil Insulin fehlt oder nicht richtig wirkt?',
    ['Diabetes mellitus', 'Diabetes', 'Zuckerkrankheit'],
    'Diabetes mellitus',
    'Der Name stammt aus dem Altgriechischen und beschreibt den süßen Urin der Erkrankten. Ärzte messen den Blutzucker, um die Krankheit zu erkennen.',
    'In Deutschland leben mehrere Millionen Menschen mit dieser Krankheit. Früh erkannt und gut behandelt, lassen sich viele Folgeschäden vermeiden.',
  ),
  bz.multi(
    'diabetes-anzeichen',
    'Welche Anzeichen können auf einen dauerhaft stark erhöhten Blutzucker hinweisen? Wähle alle richtigen Aussagen.',
    [
      'Starker Durst',
      'Häufiges Wasserlassen',
      'Müdigkeit und Abgeschlagenheit',
    ],
    [
      'Plötzlicher Haarausfall am ganzen Körper',
      'Stark erhöhte Körpertemperatur',
    ],
    'Wenn die Nieren den überschüssigen Zucker ausscheiden, ziehen sie viel Wasser mit. Gleichzeitig gelangt zu wenig Zucker in die Zellen.',
    'Die Beschwerden entwickeln sich oft schleichend. Deshalb ist die Messung des Blutzuckers der sicherste Weg, die Krankheit zu erkennen.',
  ),
  bz.mc(
    'unterzucker',
    'Eine Person mit Diabetes spritzt Insulin, isst aber danach nichts. Welche Gefahr droht?',
    'Der Blutzuckerspiegel kann zu stark sinken (Unterzuckerung)',
    [
      'Der Blutzuckerspiegel steigt immer weiter an',
      'Die Bauchspeicheldrüse wächst auf das Doppelte',
      'Die Leber bildet dauerhaft mehr Insulin',
    ],
    'Das gespritzte Insulin senkt den Zucker auch dann, wenn keine Nahrung nachkommt. Zu niedriger Blutzucker beeinträchtigt vor allem das Gehirn.',
    'Zeichen sind Zittern, Schweißausbruch, Heißhunger und Konzentrationsprobleme. Dann hilft schnell wirkender Traubenzucker.',
  ),
  bz.text(
    'abweichung',
    'Der normale Blutzuckerbereich liegt in dieser Aufgabe bei höchstens 100 mg/dl. Bei einer Messung zeigt das Gerät 126 mg/dl. Um wie viel mg/dl liegt der Wert über der Obergrenze?',
    ['26', '26 mg/dl'],
    '26',
    'Man rechnet 126 − 100 = 26. Der Wert liegt also 26 mg/dl über der Obergrenze.',
    'Solche Abweichungen vom Sollbereich zeigen, wie gut die Regelung arbeitet. Wiederholte Messungen sind aussagekräftiger als ein Einzelwert.',
  ),
  bz.text(
    'mittelwert',
    'Eine Person misst ihren Blutzucker an fünf Tagen jeweils nüchtern und erhält 90, 110, 130, 100 und 120 mg/dl. Berechne den Mittelwert in mg/dl.',
    ['110', '110 mg/dl'],
    '110',
    'Man addiert alle Werte: 90 + 110 + 130 + 100 + 120 = 550. Dann teilt man durch 5 und erhält 110.',
    'Ein Mittelwert gleicht einzelne Ausreißer aus. Für die Beurteilung des Stoffwechsels sind solche Messreihen deshalb wichtiger als ein einzelner Wert.',
  ),
  bz.text(
    'bauchspeicheldruese',
    'In welchem Organ werden die Hormone Insulin und Glukagon gebildet?',
    ['Bauchspeicheldrüse', 'der Bauchspeicheldrüse', 'Pankreas', 'in der Bauchspeicheldrüse'],
    'Bauchspeicheldrüse',
    'Sie liegt hinter dem Magen im Oberbauch. Neben Hormonen bildet sie auch Verdauungssäfte.',
    'Die hormonbildenden Zellen liegen in kleinen Zellgruppen, die wie Inseln im Gewebe verteilt sind. Man nennt sie Inselzellen.',
  ),
  bz.cloze(
    'insulin-luecke',
    'Ergänze den Fachbegriff.',
    'Das Hormon ___ wird in der Bauchspeicheldrüse gebildet und senkt den Blutzuckerspiegel.',
    [['Insulin']],
    'Es ermöglicht den Körperzellen, Traubenzucker aus dem Blut aufzunehmen.',
    'Sein Gegenspieler heißt Glukagon. Zusammen sorgen beide dafür, dass der Blutzucker nahe am Sollwert bleibt.',
  ),
)


// ═══ LB1 · Auge – Akkommodation und Adaptation (leeres Thema, neu gebaut) ════

const ak = bank('akkom', 'Wikipedia: Auge', 'https://de.wikipedia.org/wiki/Auge')

/** Dunkeladaptation: zuerst Zapfen (flacher Anstieg bis etwa Minute 6), danach Stäbchen (starker Anstieg). */
const dunkelAdapt = (t: number): number =>
  t <= 6 ? 5 + 20 * (1 - Math.exp(-t / 2)) : 24 + 76 * (1 - Math.exp(-(t - 6) / 7))
/** Pupillendurchmesser in mm: Licht an bei 5 s, aus bei 20 s. */
const pupille = (t: number): number =>
  t < 5 ? 6 : t < 20 ? 3 + 3 * Math.exp(-(t - 5) / 0.8) : 3 + 3 * (1 - Math.exp(-(t - 20) / 1.5))

const AKKOMMODATION = gen(
  ak.curve(
    'dunkel-adaptation',
    'Wechselt man von hellem Licht in einen dunklen Raum, passt sich das Auge nur allmählich an. Die Empfindlichkeit gegenüber Licht steigt dabei schrittweise.',
    {
      question:
        'Eine Person kommt aus gleißendem Sonnenlicht in einen völlig dunklen Raum. Ihre Lichtempfindlichkeit beträgt zu Beginn etwa 5 relative Einheiten und erreicht nach 30 Minuten fast 100. Zeichne die Lichtempfindlichkeit über die Zeit von 0 bis 30 Minuten.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Zeit t in min' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Lichtempfindlichkeit (rel.)' },
      target: { type: 'samples', points: cdSamplesFromFunction(dunkelAdapt, 0, 30, 61) },
      tolerance: { abs: 14 },
      keyXs: [6],
      features: [
        { type: 'startsAt', y: 5, tol: 10 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 30, minChange: 50 },
        { type: 'endsAt', y: 97, tol: 12 },
      ],
      solution:
        'Die Kurve steigt zuerst bis etwa 25 an und flacht ab. Etwa ab Minute 6 steigt sie erneut stark an und nähert sich 100.',
      explanation:
        'Zuerst passen sich die Zapfen an, danach folgen die viel lichtempfindlicheren Stäbchen. Deshalb gibt es zwei Phasen mit einem Knick dazwischen.',
    },
  ),
  ak.curve(
    'pupillenreflex',
    'Die Pupille reagiert auf die Helligkeit. Sie verändert ihren Durchmesser in wenigen Sekunden.',
    {
      question:
        'Eine Schülerin sitzt im Halbdunkel, ihre Pupille hat etwa 6 mm Durchmesser. Bei Sekunde 5 wird eine sehr helle Lampe eingeschaltet, bei Sekunde 20 wird sie wieder ausgeschaltet. Bei hellem Licht beträgt der Durchmesser etwa 3 mm. Zeichne den Pupillendurchmesser von 0 bis 30 Sekunden.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Zeit t in s' },
      yAxis: { min: 2, max: 8, step: 1, label: 'Pupillendurchmesser in mm' },
      target: { type: 'samples', points: cdSamplesFromFunction(pupille, 0, 30, 121) },
      tolerance: { abs: 1 },
      keyXs: [5, 20],
      features: [
        { type: 'startsAt', y: 6, tol: 1 },
        { type: 'endsAt', y: 6, tol: 1.2 },
        { type: 'passesThrough', x: 12, y: 3, tolX: 3, tolY: 1 },
      ],
      solution:
        'Die Kurve verläuft bei 6 mm, fällt nach Sekunde 5 rasch auf etwa 3 mm, bleibt dort bis Sekunde 20 und steigt dann wieder auf etwa 6 mm.',
      explanation:
        'Bei Helligkeit verengt der Pupillenreflex die Pupille und schützt die Netzhaut. In der Dämmerung weitet sie sich wieder, damit mehr Licht ins Auge fällt.',
    },
  ),
  ak.match(
    'akkommodation',
    'Das Auge passt seine Linse an die Entfernung des Gegenstandes an. Ordne jedem Vorgang die passende Beschreibung zu. Eine Beschreibung passt zu keinem Vorgang.',
    ['Blick in die Ferne', 'Blick auf einen nahen Gegenstand', 'Kurzsichtigkeit', 'Weitsichtigkeit'],
    [
      'Der Ziliarmuskel ist entspannt und die Linse ist flach',
      'Der Ziliarmuskel ist angespannt und die Linse ist stärker gewölbt',
      'Der Augapfel ist zu lang, das Bild entsteht vor der Netzhaut',
      'Der Augapfel ist zu kurz, das Bild würde hinter der Netzhaut entstehen',
    ],
    'Die Linse trübt sich und lässt weniger Licht durch',
    'Je nach Abstand muss das Auge die Brechkraft der Linse verändern. Fehlsichtigkeiten entstehen häufig durch einen zu langen oder zu kurzen Augapfel.',
    'Das Scharfstellen auf verschiedene Entfernungen heißt Akkommodation. Sie geschieht automatisch und ohne bewusstes Zutun.',
  ),
  ak.sort(
    'nahsehen',
    'Du schaust von der Tafel auf das Buch vor dir. Bringe die Vorgänge in die richtige Reihenfolge.',
    [
      'Der Blick richtet sich auf den nahen Gegenstand',
      'Der Ziliarmuskel zieht sich zusammen',
      'Die Fasern, an denen die Linse hängt, erschlaffen',
      'Die Linse wird durch ihre Elastizität stärker gewölbt',
      'Das Bild des nahen Gegenstandes wird auf der Netzhaut scharf',
    ],
    'Zuerst reagiert der Muskel, dann ändert sich die Form der Linse. Erst am Schluss wird das Bild scharf.',
    'Die Linse ist elastisch und möchte sich von selbst abrunden. Beim Blick in die Ferne wird sie durch gespannte Fasern flach gezogen.',
  ),
  ak.classify(
    'stabchen-zapfen',
    'Auf der Netzhaut liegen zwei Typen von Lichtsinneszellen. Ordne jede Eigenschaft dem passenden Typ zu.',
    ['Stäbchen', 'Zapfen'],
    [
      ['Sehr lichtempfindlich, wichtig für das Sehen in der Dämmerung', 0],
      ['Ermöglichen das Farbensehen', 1],
      ['Liefern nur Hell-Dunkel-Eindrücke', 0],
      ['Liegen besonders dicht im Gelben Fleck', 1],
      ['Bei wenig Licht übernehmen vor allem sie das Sehen', 0],
      ['Brauchen viel Licht, dafür liefern sie ein scharfes Bild', 1],
    ],
    'Die Stäbchen arbeiten schon bei sehr wenig Licht, die Zapfen erst bei Helligkeit. Deshalb sieht man nachts kaum Farben.',
    'Beide Zelltypen haben unterschiedliche Aufgaben, die sich ergänzen. Zusammen decken sie einen großen Helligkeitsbereich ab.',
  ),
  ak.cause(
    'lichtreaktion',
    'Das Auge passt sich an Helligkeit an. Ordne jede Situation der passenden Reaktion zu. Eine Reaktion bleibt übrig.',
    [
      ['Helles Licht trifft das Auge', 'Die Pupille verengt sich und lässt weniger Licht ins Auge'],
      ['Es wird dämmerig', 'Die Pupille weitet sich und lässt mehr Licht ins Auge'],
      ['Man bleibt längere Zeit in einem dunklen Raum', 'Die Lichtsinneszellen werden allmählich empfindlicher'],
    ],
    ['Die Linse wird durchsichtig und die Netzhaut löst sich ab'],
    'Der Pupillenreflex reagiert innerhalb von Sekunden. Die Anpassung der Lichtsinneszellen dauert dagegen Minuten.',
    'Beide Mechanismen ergänzen sich bei Lichtwechseln. Zusammen erlauben sie das Sehen bei sehr verschiedenen Helligkeiten.',
  ),
  ak.cause(
    'brille',
    'Fehlsichtigkeiten lassen sich mit Brillen ausgleichen. Ordne jede Sehschwäche der passenden Korrektur zu. Eine Korrektur bleibt übrig.',
    [
      ['Kurzsichtigkeit', 'Brille mit Zerstreuungslinse, in der Mitte dünn'],
      ['Weitsichtigkeit', 'Brille mit Sammellinse, in der Mitte dick'],
      ['Alterssichtigkeit', 'Lesebrille, weil sich die Linse schlechter wölben lässt'],
    ],
    ['Brille mit Spiegelglas'],
    'Die Linse der Brille verlagert den Ort, an dem das Bild entsteht, auf die Netzhaut. Bei Alterssichtigkeit wird die Linse mit den Jahren starrer.',
    'Heute werden Fehlsichtigkeiten auch mit Kontaktlinsen oder Laserbehandlungen korrigiert. Das Prinzip bleibt, den Bildort auf die Netzhaut zu verlagern.',
  ),
  ak.mc(
    'dunkel-sehen',
    'Beim Betreten eines dunklen Raumes sieht man zuerst fast nichts. Nach einigen Minuten erkennt man Umrisse. Wie erklärt man das?',
    'Die Lichtsinneszellen brauchen Zeit, um ihre Empfindlichkeit anzupassen',
    [
      'Die Augen sind erst nach dem Einschalten des Lichts funktionsfähig',
      'Das Gehirn schaltet das Sehzentrum im Dunkeln vorübergehend ab',
      'Die Linse wird im Dunkeln steif und lässt kein Licht durch',
    ],
    'Die Empfindlichkeit der Netzhaut steigt im Dunkeln über Minuten stark an. Der Prozess ist am Anfang noch nicht abgeschlossen.',
    'Dieser Vorgang heißt Dunkeladaptation. Er dauert deutlich länger als der umgekehrte Wechsel von Dunkel nach Hell.',
  ),
  ak.mc(
    'kurzsichtig-bild',
    'Eine Schülerin sieht in der Nähe scharf, aber in der Ferne verschwommen. Wo entsteht das scharfe Bild bei Gegenständen in der Ferne?',
    'Vor der Netzhaut',
    ['Hinter der Netzhaut', 'Genau auf dem Blinden Fleck', 'In der Mitte der Linse'],
    'Das Licht wird zu stark gebündelt oder der Augapfel ist zu lang. Deshalb liegt der Schnittpunkt der Strahlen schon vor der Netzhaut.',
    'Bei der Kurzsichtigkeit passt das Auge gut für Nahes. Der Fernpunkt liegt bei den Betroffenen näher als bei Normalsichtigen.',
  ),
  ak.text(
    'akkommodation-wort',
    'Wie nennt man die Anpassung der Linsenwölbung an die Entfernung eines Gegenstandes?',
    ['Akkommodation', 'Akkomodation'],
    'Akkommodation',
    'Sie läuft ohne bewusstes Zutun ab. Verändert wird dabei die Brechkraft der Linse.',
    'Mit zunehmendem Alter verliert die Linse an Elastizität. Dadurch fällt die Anpassung an nahe Gegenstände immer schwerer.',
  ),
  ak.text(
    'ziliarmuskel',
    'Wie heißt der ringförmige Muskel im Auge, der die Wölbung der Linse verändert?',
    ['Ziliarmuskel', 'Ciliarmuskel', 'Ringmuskel', 'Strahlenkörper', 'Ziliarkörper'],
    'Ziliarmuskel',
    'Er liegt rund um die Linse im Inneren des Auges. Seine Anspannung lässt die Fasern erschlaffen, an denen die Linse hängt.',
    'Anhaltendes Naharbeiten, etwa beim Lesen, hält diesen Muskel ständig angespannt. Deshalb ermüden die Augen bei langem Lesen.',
  ),
  ak.text(
    'kurzsichtig-wort',
    'Wie nennt man die Fehlsichtigkeit, bei der man weit entfernte Gegenstände nicht scharf sieht?',
    ['Kurzsichtigkeit', 'Myopie', 'kurzsichtig'],
    'Kurzsichtigkeit',
    'Nahe Gegenstände sieht man dabei meistens scharf. Die Ursache liegt oft in einem zu langen Augapfel.',
    'Mit einer passenden Brille kann man diese Sehschwäche gut ausgleichen. Die Häufigkeit nimmt in vielen Ländern zu.',
  ),
  ak.multi(
    'augen-schonen',
    'Wie kannst du die Augen beim Lesen und bei der Arbeit am Bildschirm schonen? Wähle alle sinnvollen Maßnahmen.',
    [
      'Alle 20 Minuten für einige Sekunden in die Ferne schauen',
      'Für ausreichend helles, nicht blendendes Licht sorgen',
      'Beim Lesen einen angemessenen Abstand zum Buch einhalten',
    ],
    [
      'Im Dunkeln lesen, damit sich die Augen entspannen',
      'Möglichst dicht vor den Bildschirm setzen',
    ],
    'Der Blick in die Ferne entspannt den Ziliarmuskel und das Blinzeln befeuchtet das Auge. Gutes Licht verringert die Anstrengung der Augen.',
    'Ein Abstand von etwa 30 Zentimetern oder mehr zum Buch ist ein guter Richtwert. Je dichter ein Gegenstand, desto stärker muss die Linse gewölbt sein.',
  ),
  ak.cause(
    'belastung',
    'Das Auge wird durch bestimmte Gewohnheiten belastet oder entlastet. Ordne jede Gewohnheit der Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Stundenlang ohne Pause auf einen Bildschirm schauen', 'Die Augen brennen und trocknen aus, weil man seltener blinzelt'],
      ['Bei schlechtem Licht lesen', 'Die Augen müssen stärker arbeiten und ermüden schneller'],
      ['Eine Pause mit Blick aus dem Fenster in die Ferne', 'Der Ziliarmuskel kann sich entspannen'],
    ],
    ['Die Netzhaut wird dadurch dauerhaft zerstört'],
    'Dauernde Naharbeit hält den Ziliarmuskel angespannt. Pausen und Tageslicht entlasten die Augen.',
    'Man spricht bei den Beschwerden vom Sicca-Syndrom und von Überanstrengung. Beide verschwinden meist, wenn man Pausen macht.',
  ),
  ak.cause(
    'arbeitsschutz',
    'Beim Experimentieren und bei der Arbeit muss man die Augen schützen. Ordne jede Situation der richtigen Schutzmaßnahme zu. Eine Maßnahme bleibt übrig.',
    [
      ['Ein Experiment mit Säuren im Chemieraum', 'Eine Schutzbrille tragen'],
      ['Eine Sonnenfinsternis betrachten', 'Nur mit speziellen Filterbrillen hinschauen'],
      ['Arbeiten mit Funkenflug an der Werkbank', 'Eine geschlossene Schutzbrille oder einen Gesichtsschutz tragen'],
    ],
    ['Kontaktlinsen reichen als Schutz immer aus'],
    'Das Auge reagiert sehr empfindlich auf Spritzer, Strahlung und Fremdkörper. Eine Schutzbrille verhindert viele Verletzungen.',
    'Starkes Licht oder Strahlung kann die Netzhaut dauerhaft schädigen. Zerstörte Lichtsinneszellen wachsen nicht nach.',
  ),
  ak.cloze(
    'ferne~luecke',
    'Ergänze das fehlende Wort.',
    'Beim Blick in die Ferne ist der Ziliarmuskel ___ und die Linse flach.',
    [['entspannt', 'erschlafft', 'locker']],
    'Die Fasern, an denen die Linse hängt, sind dabei gespannt.',
    'Für nahe Gegenstände geschieht das Gegenteil. Weil die Linse elastisch ist, rundet sie sich dann von selbst ab.',
  ),
)

// ═══ LB1 · Gehirn, Gedächtnis und Reflexe (leeres Thema, neu gebaut) ═══════════

const gh = bank('gehirn', 'Wikipedia: Gehirn', 'https://de.wikipedia.org/wiki/Gehirn')

/** Behaltensanteil ohne Wiederholung (Prozent) nach t Stunden. */
const vergessen = (t: number): number => 22 + 78 * Math.exp(-t / 5)
/** Wiederholung nach 24 h (Rampe bis 25 h), danach langsameres Vergessen. */
const vergessenWdh = (t: number): number =>
  t < 24 ? vergessen(t) : t < 25 ? vergessen(24) + (100 - vergessen(24)) * (t - 24) : 40 + 60 * Math.exp(-(t - 25) / 12)

const GEHIRN = gen(
  gh.match(
    'hirnteile',
    'Das Gehirn besteht aus mehreren Teilen mit eigenen Aufgaben. Ordne jedem Teil seine Aufgabe zu. Eine Aufgabe passt zu keinem Teil.',
    ['Großhirn', 'Kleinhirn', 'Hirnstamm', 'Zwischenhirn'],
    [
      'Bewusstes Denken, Wahrnehmen und willkürliche Bewegungen',
      'Gleichgewicht und Koordination von Bewegungen',
      'Lebenswichtige Reflexe wie Atmung und Herzschlag',
      'Steuert unter anderem Hunger, Durst und Körpertemperatur',
    ],
    'Bildet Hormone für den Blutzuckerspiegel',
    'Die Teile des Gehirns arbeiten eng zusammen. Das Großhirn verarbeitet Bewusstes, tiefer liegende Teile steuern grundlegende Körperfunktionen.',
    'Ein Teil des Gehirns enthält den Hypothalamus, der mit dem Hormonsystem zusammenarbeitet. Die Bauchspeicheldrüse ist ein Organ außerhalb des Gehirns.',
  ),
  gh.classify(
    'hirnteile-situation',
    'Welcher Teil des Gehirns ist besonders beteiligt? Ordne jede Situation zu.',
    ['Großhirn', 'Kleinhirn', 'Hirnstamm'],
    [
      ['Du überlegst, was du morgen anziehst', 0],
      ['Du hältst auf dem Fahrrad das Gleichgewicht', 1],
      ['Du atmest im Schlaf ruhig weiter', 2],
      ['Du merkst dir eine neue Vokabel', 0],
      ['Du triffst mit geschlossenen Augen mit dem Finger deine Nase', 1],
      ['Dein Herz schlägt auch ohne Nachdenken', 2],
    ],
    'Das Großhirn leistet das bewusste Denken. Das Kleinhirn koordiniert Bewegungen, der Hirnstamm hält lebenswichtige Vorgänge in Gang.',
    'Alle Teile sind durch Nervenbahnen verbunden. Bei einer Bewegung wirken mehrere Teile gleichzeitig zusammen.',
  ),
  gh.cause(
    'hirn-ausfall',
    'Wird ein Teil des Gehirns geschädigt, fallen bestimmte Fähigkeiten aus. Ordne jede Schädigung der passenden Folge zu. Eine Folge bleibt übrig.',
    [
      ['Das Sehzentrum im Großhirn ist verletzt', 'Die Augen sind gesund, trotzdem kommt kein Sehen zustande'],
      ['Das Kleinhirn ist geschädigt', 'Der Gang wird unsicher und die Bewegungen unkoordiniert'],
      ['Das Sprachzentrum im Großhirn ist geschädigt', 'Sprechen oder Sprachverstehen sind gestört'],
    ],
    ['Der Blutzuckerspiegel bleibt dauerhaft zu hoch'],
    'Bestimmte Aufgaben sind im Großhirn an feste Bereiche gebunden, die man Zentren nennt. Ein Schlaganfall kann solche Bereiche zerstören.',
    'Andere Hirnbereiche können nach einer Schädigung Aufgaben teilweise übernehmen. Training in der Reha unterstützt diesen Umbau.',
  ),
  gh.sort(
    'gedaechtnis-weg',
    'Du lernst eine neue Vokabel dauerhaft. Bringe die Stationen der Informationsspeicherung in die richtige Reihenfolge.',
    [
      'Die Sinnesorgane nehmen die Vokabel auf',
      'Das Kurzzeitgedächtnis hält sie für kurze Zeit fest',
      'Durch Wiederholen und Verknüpfen wird die Information verstärkt',
      'Das Langzeitgedächtnis speichert sie dauerhaft',
    ],
    'Nur was aufmerksam aufgenommen und oft wiederholt wird, gelangt in den dauerhaften Speicher. Ohne Wiederholung geht die Information verloren.',
    'Ähnlich ist es mit Alltagswissen: Ein Gesicht, das man nur einmal sieht, vergisst man schnell. Ein oft gesehenes Gesicht erkennt man sofort.',
  ),
  gh.match(
    'gedaechtnis-arten',
    'Das Gedächtnis arbeitet in mehreren Stufen. Ordne jeder Stufe ihre Eigenschaft zu. Eine Eigenschaft passt zu keiner Stufe.',
    ['Ultrakurzzeitgedächtnis', 'Kurzzeitgedächtnis', 'Langzeitgedächtnis'],
    [
      'Hält Sinneseindrücke nur für Sekunden fest und filtert das Wichtige heraus',
      'Fasst nur wenige Informationen und speichert sie für kurze Zeit',
      'Speichert Wissen dauerhaft, teils ein Leben lang',
    ],
    'Speichert Informationen nur, solange man schläft',
    'Von Stufe zu Stufe wird die Information selektiert. Nur ein kleiner Teil gelangt in den Langzeitspeicher.',
    'Die Aufteilung ist ein Modell, das viele Befunde der Gedächtnisforschung zusammenfasst. Die Grenzen zwischen den Stufen sind fließend.',
  ),
  gh.curve(
    'vergessenskurve',
    'Gelerntes wird mit der Zeit vergessen, wenn man es nicht wiederholt. Der Verlust ist am Anfang besonders groß.',
    {
      question:
        'Eine Schülerin lernt 20 Vokabeln und kann sie danach alle (100 %). Ohne Wiederholung kann sie sich nach einem Tag nur noch an etwa ein Viertel erinnern. Danach ändert sich der Wert kaum noch. Zeichne den Anteil des Behaltenen von 0 bis 48 Stunden.',
      xAxis: { min: 0, max: 48, step: 6, label: 'Zeit t in Stunden' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Behalten in %' },
      target: { type: 'samples', points: cdSamplesFromFunction(vergessen, 0, 48, 49) },
      tolerance: { abs: 14 },
      features: [
        { type: 'startsAt', y: 100, tol: 12 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 48, minChange: 50 },
        { type: 'endsAt', y: 22, tol: 14 },
      ],
      solution: 'Die Kurve beginnt bei 100 %, fällt zuerst steil ab und verläuft ab etwa 24 Stunden bei einem Viertel fast waagerecht.',
      explanation:
        'Nicht wiederholte Informationen gehen anfangs besonders schnell verloren. Danach bleibt ein kleiner Rest dauerhaft erhalten.',
    },
  ),
  gh.curve(
    'wiederholung-kurve',
    'Wer einen Stoff nach einiger Zeit wiederholt, vergisst ihn danach langsamer. Wiederholen stärkt die Verbindungen zwischen den Nervenzellen.',
    {
      question:
        'Eine Schülerin lernt Vokabeln und kann sie danach alle (100 %). Nach einem Tag ohne Wiederholung weiß sie nur noch etwa ein Viertel. Bei Stunde 24 wiederholt sie alles und kann es wieder vollständig. Danach vergisst sie langsamer: Bis Stunde 72 sinkt der Wert nur noch auf etwa 40 %. Zeichne den Verlauf von 0 bis 72 Stunden.',
      xAxis: { min: 0, max: 72, step: 12, label: 'Zeit t in Stunden' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Behalten in %' },
      target: { type: 'samples', points: cdSamplesFromFunction(vergessenWdh, 0, 72, 145) },
      tolerance: { abs: 16 },
      keyXs: [24, 30],
      features: [
        { type: 'startsAt', y: 100, tol: 12 },
        { type: 'passesThrough', x: 30, y: 80, tolX: 3, tolY: 18 },
        { type: 'endsAt', y: 41, tol: 16 },
      ],
      solution:
        'Die Kurve fällt zuerst auf etwa 22 %, springt bei Stunde 24 wieder auf 100 % und sinkt dann flacher bis etwa 40 %.',
      explanation:
        'Die Wiederholung festigt die Information im Gedächtnis. Deshalb verläuft der Abfall nach der zweiten Lernphase deutlich flacher.',
    },
  ),
  gh.text(
    'kurzzeit-kapazitaet',
    'Wie viele unverbundene Informationseinheiten (zum Beispiel Zahlen) kann das Kurzzeitgedächtnis in dieser Aufgabe etwa gleichzeitig halten?',
    ['7', 'sieben', 'etwa 7', '7 ± 2', '5 bis 9', '5-9'],
    'Etwa 7 (5 bis 9)',
    'Es handelt sich um eine Faustregel, die sich bei verschiedenen Menschen und Aufgaben etwas unterscheidet. Mehr Einheiten gehen ohne Hilfen schnell wieder verloren.',
    'Mit Tricks wie dem Bündeln mehrerer Einheiten kann man die Leistung verbessern. Dadurch lassen sich auch längere Zahlenfolgen merken.',
  ),
  gh.text(
    'chunking',
    'Du willst dir die Ziffernfolge 3 1 4 1 5 9 2 6 (acht Ziffern) merken und bildest Zweiergruppen. Aus wie vielen Einheiten besteht die Folge dann?',
    ['4', '4 Einheiten', 'vier'],
    '4',
    'Je zwei Ziffern bilden eine Einheit: 31, 41, 59 und 26. Das sind vier Einheiten statt acht Einzelziffern.',
    'Dieses Bündeln nennt man Chunking. Es entlastet das Kurzzeitgedächtnis, weil weniger Einheiten gleichzeitig gehalten werden müssen.',
  ),
  gh.text(
    'grosshirnrinde',
    'Wie heißt die stark gefaltete äußere Schicht des Großhirns, in der unter anderem bewusstes Denken stattfindet?',
    ['Großhirnrinde', 'Hirnrinde', 'Rinde', 'Cortex', 'Kortex'],
    'Großhirnrinde',
    'Durch die Faltung hat sie eine große Fläche, obwohl sie nur wenige Millimeter dick ist. In ihr liegen die Zellkörper sehr vieler Nervenzellen.',
    'Je nach Bereich der Rinde werden unterschiedliche Aufgaben erledigt, zum Beispiel Sehen, Hören oder Bewegen. Dabei sind die Bereiche durch Nervenbahnen verknüpft.',
  ),
  gh.text(
    'hemisphaeren',
    'Wie nennt man die beiden Hälften des Großhirns?',
    ['Hemisphären', 'Hirnhälften', 'Großhirnhälften', 'Hemisphäre'],
    'Hemisphären (Hirnhälften)',
    'Eine Nervenfaserbrücke, der Balken, verbindet die beiden Hälften miteinander. Dadurch können sie Informationen austauschen.',
    'Jede Hälfte steuert vor allem die gegenüberliegende Körperseite. Eine Verletzung der einen Hälfte kann deshalb die andere Körperseite lähmen.',
  ),
  gh.mc(
    'lernen',
    'Mit welcher Methode prägt sich Stoff am besten im Langzeitgedächtnis ein?',
    'Den Stoff mehrmals in Abständen wiederholen und verknüpfen',
    [
      'Alles einmal kurz vor der Prüfung durchlesen',
      'Möglichst viel in einer einzigen Sitzung ohne Pause lernen',
      'Den Text nur still anstarren, ohne etwas zu notieren',
    ],
    'Wiederholung in Abständen festigt die Verbindungen der Nervenzellen. Verknüpfungen mit Bekanntem erleichtern das spätere Abrufen.',
    'Lernen heißt, dass sich Verbindungen zwischen Nervenzellen verändern. Aktive Methoden wie Erklären, Aufschreiben oder Abfragen wirken stärker als bloßes Lesen.',
  ),
  gh.multi(
    'lernen-multi',
    'Was fördert das Lernen und Erinnern? Wähle alle richtigen Aussagen.',
    [
      'Mehrere Sinne beim Lernen einbeziehen, zum Beispiel Lesen, Sprechen und Zeichnen',
      'Neues mit eigenen Erfahrungen und Beispielen verknüpfen',
      'Zwischen den Lernphasen kurze Pausen einlegen',
    ],
    [
      'Nebenbei ständig Nachrichten auf dem Handy lesen',
      'Den gesamten Stoff in einer einzigen langen Sitzung lernen',
    ],
    'Je mehr Sinne beteiligt sind, desto mehr Verbindungen entstehen im Gehirn. Ablenkungen stören die Aufmerksamkeit, ohne die nichts ins Gedächtnis gelangt.',
    'Beim Lernen entstehen im Gehirn neue Verbindungen zwischen Nervenzellen. Gut verknüpftes Wissen kann man später leichter abrufen.',
  ),
  gh.mc(
    'reflex-gehirn',
    'Beim Kniesehnenreflex zuckt der Unterschenkel, ohne dass man es will. Wann erfährt das Gehirn von dem Vorgang?',
    'Das Gehirn erfährt es erst während oder nach dem Reflex',
    [
      'Das Gehirn plant den Reflex schon im Voraus',
      'Das Gehirn erfährt davon überhaupt nichts',
      'Der Reflex läuft erst nach dem Befehl des Gehirns ab',
    ],
    'Die Umschaltung erfolgt im Rückenmark und spart so Zeit. Parallel gelangt eine Meldung zum Gehirn, sodass man den Vorgang bemerkt.',
    'Reflexe schützen den Körper, weil sie schneller sind als bewusste Entscheidungen. Das Gehirn kann einen Reflex nur zum Teil beeinflussen.',
  ),
  gh.classify(
    'reflex-bewusst',
    'Ist es ein Reflex oder eine bewusste Reaktion? Ordne jede Situation zu.',
    ['Reflex', 'Bewusste Reaktion'],
    [
      ['Das Lid schließt sich, als ein Staubkorn ins Auge fliegt', 0],
      ['Du fängst einen zugeworfenen Ball', 1],
      ['Die Pupille verengt sich im Scheinwerferlicht', 0],
      ['Du antwortest auf eine Frage der Lehrerin', 1],
      ['Du musst niesen, weil Staub in der Nase kitzelt', 0],
      ['Du schreibst einen Satz in dein Heft', 1],
    ],
    'Reflexe laufen unwillkürlich und gleichförmig ab. Bewusste Reaktionen werden im Großhirn geplant.',
    'Reflexe laufen unwillkürlich und gleichförmig ab. Bewusste Reaktionen werden im Großhirn geplant. Manche Vorgänge liegen dazwischen: Atmen kann man bewusst steuern, es läuft aber meist von selbst ab.',
  ),
  gh.cause(
    'hirnschutz',
    'Das Gehirn ist besonders gut geschützt. Ordne jede Schutzeinrichtung ihrer Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Die Knochen des Schädels', 'Sie schützen das Gehirn vor Stößen und Schlägen'],
      ['Hirnhäute und Gehirnflüssigkeit', 'Sie dämpfen Erschütterungen wie ein Polster'],
      ['Ein Fahrradhelm', 'Er verteilt die Kraft eines Aufpralls und schützt Schädel und Gehirn'],
    ],
    ['Er beschleunigt die Weiterleitung von Erregung im Gehirn'],
    'Nervenzellen im Gehirn lassen sich nach Verletzungen nur sehr begrenzt ersetzen. Schutz ist daher besonders wichtig.',
    'Schon leichte Erschütterungen des Kopfes können das Gehirn verletzen. Helme sind bei vielen Sportarten deshalb Pflicht oder dringend empfohlen.',
  ),
  gh.cloze(
    'langzeit~luecke',
    'Ergänze den fehlenden Begriff.',
    'Informationen, die dauerhaft gespeichert werden, liegen im ___.',
    [['Langzeitgedächtnis', 'Langzeitspeicher']],
    'Dorthin gelangen sie vor allem durch häufiges Wiederholen und durch Verknüpfen mit bereits vorhandenem Wissen.',
    'Die Kapazität dieses Speichers ist sehr groß. Wie gut man Gespeichertes wieder abrufen kann, hängt aber von vielen Faktoren ab.',
  ),
)


// ═══ LB1 · Gesunderhaltung des Nervensystems (leeres Thema, neu gebaut) ═══════

const ng = bank('gesund', 'Wikipedia: Stress (Biologie)', 'https://de.wikipedia.org/wiki/Stress')

const NERV_GESUNDHEIT = gen(
  ng.match(
    'schlafphasen',
    'Der Schlaf verläuft in Phasen. Ordne jeder Phase ihr Merkmal zu. Ein Merkmal passt zu keiner Phase.',
    ['Einschlafphase', 'Tiefschlaf', 'REM-Phase'],
    [
      'Die Muskeln entspannen sich, man ist noch leicht weckbar',
      'Der Körper erholt sich, man ist nur schwer weckbar',
      'Die Augen bewegen sich schnell, es gibt lebhafte Träume',
    ],
    'Das Gehirn stellt seine Tätigkeit vollständig ein',
    'Im Schlaf wiederholen sich mehrere Zyklen mit unterschiedlichen Phasen. Das Gehirn ist dabei nie ganz abgeschaltet.',
    'Eine Nacht besteht aus etwa vier bis sechs Schlafzyklen. Der Tiefschlaf tritt vor allem in der ersten Nachthälfte auf.',
  ),
  ng.sort(
    'schlafzyklus',
    'Ein Schlafzyklus beginnt beim Einschlafen. Bringe die Phasen eines Zyklus in die übliche Reihenfolge.',
    ['Einschlafphase', 'Leichter Schlaf', 'Tiefschlaf', 'REM-Phase'],
    'Der Schlaf wird zuerst tiefer, gegen Ende eines Zyklus folgt die Traumphase. Danach beginnt der nächste Zyklus.',
    'Ein Zyklus dauert etwa anderthalb Stunden. Gegen Morgen werden die Traumphasen länger und die Tiefschlafphasen kürzer.',
  ),
  ng.mc(
    'schlaf-wichtig',
    'Warum ist ausreichender Schlaf für Jugendliche besonders wichtig?',
    'Im Schlaf wird Gelerntes gefestigt, und der Körper erholt sich und wächst',
    [
      'Im Schlaf werden alte Nervenzellen planmäßig abgebaut',
      'Im Schlaf braucht das Gehirn keinerlei Energie',
      'Im Schlaf sinkt die Körpertemperatur so stark, dass man kaum etwas denkt',
    ],
    'Vor allem im Tiefschlaf werden Wachstumshormone ausgeschüttet. Im Gehirn werden Erinnerungen geordnet und gespeichert.',
    'Jugendliche brauchen im Durchschnitt etwa acht bis zehn Stunden Schlaf. Schlafmangel macht sich bei Konzentration, Laune und Gesundheit bemerkbar.',
  ),
  ng.cause(
    'schlafmangel',
    'Zu wenig Schlaf hat Folgen. Ordne jede Ursache der passenden Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Wochenlang zu wenig Schlaf', 'Konzentration und Gedächtnis lassen nach'],
      ['Müdigkeit im Straßenverkehr', 'Die Reaktionszeit wird länger und die Unfallgefahr steigt'],
      ['Ausreichend Tiefschlaf', 'Der Körper regeneriert sich und Wachstumshormone werden abgegeben'],
    ],
    ['Die Zahl der Nervenzellen steigt über Nacht deutlich an'],
    'Das Gehirn braucht den Schlaf zur Erholung und zur Verarbeitung von Eindrücken. Fehlt er, arbeitet es langsamer.',
    'Schon eine Nacht mit zu wenig Schlaf verschlechtert die Reaktionsfähigkeit spürbar. Der Effekt ähnelt dem von leichtem Alkoholeinfluss.',
  ),
  ng.sort(
    'stressreaktion',
    'Vor einer Prüfung gerät der Körper unter Anspannung. Bringe die Stationen der Stressreaktion in die richtige Reihenfolge.',
    [
      'Das Gehirn bewertet die Situation als Belastung',
      'Die Nebenniere schüttet Stresshormone aus',
      'Herzschlag und Blutdruck steigen',
      'Der Körper ist leistungsbereit',
      'Nach dem Ende der Belastung sinken die Hormonwerte wieder',
    ],
    'Die Reaktion beginnt im Gehirn und läuft über Hormone zu den Organen. Danach folgt die Erholung.',
    'Die Stressreaktion hat sich in der Evolution als Vorbereitung auf Flucht oder Kampf bewährt. Heute löst oft schon eine Prüfung oder ein Streit die gleiche Reaktion aus.',
  ),
  ng.classify(
    'eustress-disstress',
    'Stress kann antreiben oder belasten. Ordne jedes Beispiel zu.',
    ['Positiver Stress (Eustress)', 'Negativer Stress (Disstress)'],
    [
      ['Die Aufregung vor dem Fußballspiel, die zu Höchstleistung motiviert', 0],
      ['Dauerhafter Streit zu Hause, der nicht endet', 1],
      ['Ein kurzer Adrenalinschub bei einer Bergtour', 0],
      ['Ständiger Druck durch viele Termine ohne Erholung', 1],
    ],
    'Kurzer, bewältigbarer Stress kann leistungssteigernd wirken. Dauernde Belastung ohne Pause schadet dagegen.',
    'Entscheidend sind Dauer, Stärke und das Gefühl, die Lage bewältigen zu können. Dasselbe Ereignis kann für verschiedene Menschen unterschiedlich belastend sein.',
  ),
  ng.classify(
    'stress-bewaeltigen',
    'Manche Verhaltensweisen helfen gegen Stress, andere verstärken ihn. Ordne jede zu.',
    ['Hilft gegen Stress', 'Verstärkt Stress'],
    [
      ['Sport oder ein Spaziergang an der frischen Luft', 0],
      ['Mit Freunden oder Eltern über Sorgen sprechen', 0],
      ['Nachts bis zum Morgen durchlernen', 1],
      ['Aufgaben planen und in kleine Schritte teilen', 0],
      ['Aufgaben immer wieder aufschieben', 1],
      ['Den ganzen Tag Energydrinks trinken', 1],
    ],
    'Bewegung baut Stresshormone ab, Planung schafft Überblick. Schlafentzug und Aufschieben erhöhen den Druck zusätzlich.',
    'Welche Strategie hilft, ist von Person zu Person verschieden. Wichtig ist, überhaupt Möglichkeiten zur Entspannung zu kennen.',
  ),
  ng.multi(
    'stresszeichen',
    'Woran kann man dauerhaften Stress erkennen? Wähle alle zutreffenden Aussagen.',
    ['Einschlafprobleme', 'Häufige Kopf- oder Bauchschmerzen', 'Gereiztheit und Unruhe'],
    ['Besonders tiefer, erholsamer Schlaf', 'Dauerhaft verbesserte Konzentration'],
    'Anhaltender Stress zeigt sich in Körper und Verhalten. Auch die Stimmung leidet.',
    'Anhaltender Stress zeigt sich in Körper und Verhalten. Bleiben solche Anzeichen über längere Zeit bestehen, sollte man mit einer vertrauten Person oder einer Ärztin sprechen.',
  ),
  ng.cause(
    'reizueberflutung',
    'Zu viele Reize belasten das Gehirn. Ordne jede Situation der passenden Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Das Handy meldet ständig neue Nachrichten', 'Die Aufmerksamkeit wird unterbrochen und die Konzentration sinkt'],
      ['Dauerhafter Lärm, zum Beispiel von einer Baustelle', 'Unruhe und Gereiztheit nehmen zu, auf Dauer drohen Hörschäden'],
      ['Eine ruhige Pause im Wald', 'Das Nervensystem kann sich erholen'],
    ],
    ['Die Nervenzellen teilen sich dadurch besonders schnell'],
    'Das Gehirn kann nur eine begrenzte Menge an Information gleichzeitig verarbeiten. Ruhe hilft, Eindrücke zu ordnen.',
    'Schon das Wissen, dass das Handy gleich summen könnte, lenkt ab. Bewusste Pausen von Medien sind daher eine wirksame Entlastung.',
  ),
  ng.text(
    'reizueberflutung-wort',
    'Wie nennt man die Überlastung des Gehirns durch zu viele gleichzeitige oder dauernde Reize?',
    ['Reizüberflutung', 'Reizueberflutung'],
    'Reizüberflutung',
    'Sie entsteht, wenn mehr Eindrücke eintreffen, als das Gehirn verarbeiten kann. Typische Folgen sind Unruhe und Erschöpfung.',
    'Besonders Lärm, ständige Medienreize und Zeitdruck tragen dazu bei. Ruhige Phasen wirken ausgleichend.',
  ),
  ng.mc(
    'handy-nachts',
    'Ein Handy liegt nachts neben dem Bett und leuchtet bei jeder Nachricht auf. Welche Folge ist wahrscheinlich?',
    'Der Schlaf wird gestört, weil Licht und Töne wecken',
    [
      'Das Gehirn lernt im Schlaf dadurch besser',
      'Die Nachrichten werden im Schlaf automatisch gelesen',
      'Der Körper erholt sich dadurch schneller',
    ],
    'Auch kurze Reize unterbrechen die Schlafphasen. Man merkt das am nächsten Morgen oft als Müdigkeit.',
    'Das helle Licht von Bildschirmen kann außerdem die innere Uhr verschieben. Das Einschlafen fällt dann schwerer.',
  ),
  ng.multi(
    'medienkompetenz',
    'Wie kann man bewusst mit Medien umgehen? Wähle alle sinnvollen Verhaltensweisen.',
    [
      'Bildschirmzeiten festlegen',
      'Benachrichtigungen beim Lernen ausschalten',
      'Handyfreie Zeiten und Orte vereinbaren',
    ],
    ['Immer sofort auf jede Nachricht antworten', 'Alles glauben, was online steht'],
    'Wer Medien bewusst nutzt, behält die Kontrolle über Zeit und Aufmerksamkeit. Feste Regeln helfen dabei.',
    'Medienkompetenz umfasst auch den kritischen Umgang mit Inhalten. Nicht alles, was veröffentlicht wird, ist geprüft.',
  ),
  ng.match(
    'entspannung',
    'Verschiedene Verhaltensweisen helfen bei der Erholung. Ordne jeder ihre Wirkung zu. Eine Wirkung passt zu keiner Verhaltensweise.',
    ['Ruhiges, tiefes Atmen', 'Ein Spaziergang', 'Feste Schlafenszeiten', 'Pausen beim Lernen'],
    [
      'Herzschlag und innere Anspannung sinken',
      'Stresshormone werden durch Bewegung abgebaut',
      'Die innere Uhr stabilisiert sich',
      'Die Konzentration bleibt länger erhalten',
    ],
    'Erinnerungen an Belastendes werden vollständig gelöscht',
    'Jede Maßnahme setzt an einem anderen Punkt an. Zusammen unterstützen sie das Nervensystem bei der Erholung.',
    'Regelmäßige Erholung hält die Leistungsfähigkeit langfristig hoch. Dauerbelastung ohne Pausen führt dagegen zu Erschöpfung.',
  ),
  ng.text(
    'schlaf-uhrzeit',
    'Mia muss um 6:30 Uhr aufstehen und braucht neun Stunden Schlaf. Um welche Uhrzeit muss sie spätestens im Bett liegen (Format: hh:mm)?',
    ['21:30', '21.30', '21:30 Uhr', '21.30 Uhr', '9:30', '21 Uhr 30'],
    '21:30 Uhr',
    'Man zählt neun Stunden von 6:30 Uhr zurück. Das ergibt 21:30 Uhr am Vorabend.',
    'Der Schlafbedarf ist von Person zu Person verschieden. Als Richtwert für Jugendliche gelten etwa acht bis zehn Stunden.',
  ),
  ng.text(
    'schlaf-mittel',
    'Jonas hat in einer Woche folgende Schlafzeiten notiert: 7, 8, 6, 9, 8, 10 und 8 Stunden. Berechne die durchschnittliche Schlafdauer pro Nacht in Stunden.',
    ['8', '8 h', '8 Stunden'],
    '8',
    'Man addiert die sieben Werte: 56 Stunden. Dann teilt man durch 7 und erhält 8 Stunden.',
    'Ein Wochenmittel gleicht einzelne kurze oder lange Nächte aus. Dennoch lässt sich ein starker Mangel nicht einfach mit Ausschlafen am Wochenende ausgleichen.',
  ),
  ng.text(
    'stresshormon',
    'Welches Hormon der Nebenniere, das den Herzschlag beschleunigt, wird bei Stress besonders schnell ausgeschüttet?',
    ['Adrenalin'],
    'Adrenalin',
    'Es wird innerhalb von Sekunden ins Blut abgegeben. Es bereitet den Körper auf eine erhöhte Leistung vor.',
    'Länger anhaltende Belastung führt zusätzlich zur Ausschüttung weiterer Stresshormone. Diese wirken über Stunden.',
  ),
)

// ═══ LB1 · Suchtgefahren (leeres Thema, neu gebaut) ═══════════════════════════

const su = bank('sucht', 'Wikipedia: Sucht', 'https://de.wikipedia.org/wiki/Sucht')

const SUCHT = gen(
  su.match(
    'suchtbegriffe',
    'Zur Sucht gehören bestimmte Merkmale. Ordne jedem Begriff die passende Erklärung zu. Eine Erklärung passt zu keinem Begriff.',
    ['Toleranzentwicklung', 'Entzugserscheinungen', 'Kontrollverlust', 'Psychische Abhängigkeit'],
    [
      'Für dieselbe Wirkung ist immer mehr vom Suchtmittel nötig',
      'Unruhe, Zittern oder Schwitzen, wenn das Mittel fehlt',
      'Man kann trotz guter Vorsätze nicht mehr aufhören',
      'Ein unstillbares Verlangen nach dem Mittel oder Verhalten',
    ],
    'Der Körper wird gegen jedes Suchtmittel dauerhaft immun',
    'Diese Merkmale treten oft gemeinsam auf. Sie machen es schwer, ohne Hilfe loszukommen.',
    'Nicht jeder Konsum ist schon eine Sucht. Entscheidend ist, ob das Verhalten die Kontrolle über das Leben übernimmt.',
  ),
  su.classify(
    'folgen',
    'Sucht hat vielfältige Folgen. Ordne jede Folge der passenden Gruppe zu.',
    ['Körperliche Folgen', 'Psychische Folgen', 'Soziale Folgen'],
    [
      ['Schädigung von Leber oder Lunge', 0],
      ['Ständige Gedanken ans Suchtmittel und Stimmungsschwankungen', 1],
      ['Verlust von Freundschaften und Streit in der Familie', 2],
      ['Zittern und Schwitzen beim Entzug', 0],
      ['Schulden, weil das Suchtmittel viel Geld kostet', 2],
      ['Angstzustände und Niedergeschlagenheit', 1],
    ],
    'Körper, Psyche und Umfeld sind gleichermaßen betroffen. Die Folgen verstärken sich oft gegenseitig.',
    'Hilfe setzt deshalb an mehreren Stellen an. Ärzte, Beratungsstellen und Familie arbeiten dabei zusammen.',
  ),
  su.classify(
    'stoff-verhalten',
    'Man unterscheidet Abhängigkeit von Stoffen und von Verhaltensweisen. Ordne jedes Beispiel zu.',
    ['Stoffgebunden', 'Verhaltensbezogen'],
    [
      ['Nikotin in Zigaretten', 0],
      ['Alkohol', 0],
      ['Dauerzocken am Computer mit Kontrollverlust', 1],
      ['Glücksspiel um Geld', 1],
      ['Koffein in Energydrinks', 0],
      ['Zwanghafte Dauernutzung sozialer Medien', 1],
    ],
    'Bei stoffgebundenen Süchten wirkt ein Stoff auf das Nervensystem. Bei Verhaltenssüchten ruft das Verhalten selbst Belohnungsgefühle hervor.',
    'In beiden Fällen ist das Belohnungssystem im Gehirn beteiligt. Das erklärt, warum sich die Abläufe ähneln.',
  ),
  su.sort(
    'weg-sucht',
    'Eine Abhängigkeit entsteht meist schrittweise. Bringe die Stufen in die typische Reihenfolge.',
    [
      'Erstes Ausprobieren, oft aus Neugier oder Gruppendruck',
      'Gelegentlicher, dann regelmäßiger Konsum',
      'Gewöhnung: Für dieselbe Wirkung braucht man mehr',
      'Kontrollverlust und Abhängigkeit',
      'Entzugserscheinungen, wenn man aufhören möchte',
    ],
    'Die Gewöhnung führt in kleinen Schritten zur Abhängigkeit. Der Entzug zeigt, wie fest der Körper schon darauf eingestellt ist.',
    'Je früher man den Weg bemerkt, desto leichter ist es, auszusteigen. Hilfe ist in jeder Phase möglich.',
  ),
  su.mc(
    'nikotin-aufhoeren',
    'Warum fällt es Rauchern schwer, mit dem Rauchen aufzuhören?',
    'Nikotin wirkt auf das Belohnungssystem, der Körper gewöhnt sich daran',
    [
      'Zigaretten enthalten Vitamine, die der Körper braucht',
      'Rauchen ist für die Lunge gesund und wird deshalb vermisst',
      'Der Körper bildet selbst Nikotin und stellt es ohne Rauchen nicht mehr her',
    ],
    'Der Stoff erreicht das Gehirn innerhalb von Sekunden. Beim Weglassen entstehen Verlangen und Unruhe.',
    'Tabakrauch enthält neben dem Suchtstoff viele giftige und krebserregende Stoffe. Rauchen schädigt Lunge und Gefäße.',
  ),
  su.text(
    'nikotin',
    'Wie heißt der Suchtstoff im Tabakrauch?',
    ['Nikotin'],
    'Nikotin',
    'Er stammt aus der Tabakpflanze und gelangt über die Lunge schnell ins Blut. Im Gehirn löst er Wohlgefühle aus.',
    'Auch in E-Zigaretten kann dieser Stoff enthalten sein. Er macht abhängig, unabhängig davon, wie er aufgenommen wird.',
  ),
  su.classify(
    'beschreibend-wertend',
    'Aussagen können etwas beschreiben oder bewerten. Ordne jede Aussage richtig zu.',
    ['Beschreibt eine Tatsache', 'Bewertet oder fordert etwas'],
    [
      ['Alkohol schädigt die Leber', 0],
      ['Jugendliche sollten keinen Alkohol trinken', 1],
      ['Nikotin macht abhängig', 0],
      ['Rauchen ist dumm', 1],
      ['In Deutschland dürfen Tabakwaren erst ab 18 Jahren verkauft werden', 0],
      ['Man darf niemanden zum Konsum überreden', 1],
    ],
    'Tatsachenaussagen lassen sich überprüfen. Wertungen drücken eine Meinung oder eine Forderung aus.',
    'Im Gespräch über Sucht ist es wichtig, beides zu trennen. Auf Fakten kann man Wertungen begründen, aber nicht umgekehrt.',
  ),
  su.multi(
    'praevention',
    'Was schützt Jugendliche vor Sucht? Wähle alle sinnvollen Maßnahmen.',
    [
      'Selbstbewusstsein stärken und Nein sagen üben',
      'Hobbys und Freundschaften ohne Suchtmittel pflegen',
      'Mit Vertrauenspersonen über Probleme sprechen',
    ],
    ['Probleme alleine mit sich selbst ausmachen', 'Mutproben mit Alkohol und Zigaretten bestehen'],
    'Wer Probleme anders lösen kann, braucht Suchtmittel weniger. Ein stabiles Umfeld schützt zusätzlich.',
    'Vorbeugung nennt man Prävention. Sie setzt auf Wissen, starke Persönlichkeiten und verlässliche Hilfsangebote.',
  ),
  su.mc(
    'hilfe',
    'Du vermutest, dass ein Freund von einer Sucht betroffen ist. Was ist der sinnvollste erste Schritt?',
    'Mit ihm sprechen und gemeinsam Hilfe suchen',
    [
      'Abwarten, das gibt sich meist von selbst',
      'Ihm heimlich das Suchtmittel wegnehmen und schweigen',
      'Nur im Internet nach Rat suchen und nichts sagen',
    ],
    'Suchtberatungsstellen beraten kostenlos und vertraulich. Wer früh Hilfe holt, hat bessere Chancen auf einen Ausstieg.',
    'Betroffene brauchen Verständnis statt Vorwürfe. Auch Angehörige finden bei Beratungsstellen Unterstützung.',
  ),
  su.match(
    'suchtmittel',
    'Suchtmittel wirken auf unterschiedliche Weise. Ordne jedem Mittel seine typische Gefahr zu. Eine Gefahr passt zu keinem Mittel.',
    ['Nikotin', 'Alkohol', 'Koffein', 'Cannabis'],
    [
      'Verengt Gefäße, Rauchen schädigt die Lunge',
      'Beeinträchtigt Gleichgewicht, Reaktion und Urteilsvermögen',
      'Hält wach, in großen Mengen Herzklopfen und Unruhe',
      'Beeinträchtigt besonders im Jugendalter Konzentration und Gedächtnis',
    ],
    'Verbessert dauerhaft das Gedächtnis',
    'Auch alltägliche Genussmittel können abhängig machen. Das Risiko hängt vom Stoff, von der Menge und vom Alter ab.',
    'Bei Jugendlichen ist das Gehirn noch in der Entwicklung. Suchtmittel können deshalb besonders schädlich wirken.',
  ),
  su.mc(
    'alkohol-reaktion',
    'Warum ist Alkohol am Steuer so gefährlich?',
    'Er verlängert die Reaktionszeit und stört die Wahrnehmung',
    [
      'Er verkürzt die Reaktionszeit, sodass man zu abrupt bremst',
      'Er verbessert das Sehen bei Dunkelheit und Nässe',
      'Er macht nur dann müde, wenn man ihn mit Essen kombiniert',
    ],
    'Alkohol verlangsamt die Verarbeitung von Informationen im Nervensystem. Gleichzeitig steigt die Risikobereitschaft.',
    'Schon geringe Mengen verlängern die Zeit, bis man auf eine Gefahr reagiert. Deshalb gelten im Straßenverkehr strenge Grenzen.',
  ),
  su.cause(
    'medien-folgen',
    'Auch ein übermäßiger Umgang mit Medien kann zum Problem werden. Ordne jede Situation der passenden Folge zu. Eine Folge bleibt übrig.',
    [
      ['Jeden Abend bis spät in die Nacht spielen', 'Schlafmangel und nachlassende Leistungen in der Schule'],
      ['Freunde werden nur noch online getroffen', 'Persönliche Kontakte nehmen ab'],
      ['Ständiger Streit über die Spielzeit', 'Konflikte in der Familie'],
    ],
    ['Die Augen werden dadurch schärfer'],
    'Wenn ein Verhalten andere Lebensbereiche verdrängt, kann es süchtig machen. Typisch sind Rückzug und Konflikte.',
    'Nicht die Nutzung selbst ist das Problem, sondern der Kontrollverlust. Feste Regeln helfen, die Kontrolle zu behalten.',
  ),
  su.text(
    'zigaretten-kosten',
    'Pia raucht in dieser Aufgabe jeden Tag 12 Zigaretten. Eine Packung mit 20 Zigaretten kostet 8 Euro. Wie viel Euro gibt sie in 30 Tagen für Zigaretten aus?',
    ['144', '144 Euro', '144 €'],
    '144 Euro',
    'In 30 Tagen raucht sie 360 Zigaretten, das sind 18 Packungen. Mit 8 Euro je Packung sind das 144 Euro.',
    'Zu den gesundheitlichen Schäden kommen hohe Kosten. Über ein Jahr summiert sich der Betrag auf mehr als 1700 Euro.',
  ),
  su.text(
    'alter-tabak',
    'Ab welchem Alter dürfen Tabakwaren nach dem Jugendschutzgesetz in Deutschland verkauft werden?',
    ['18', '18 Jahre', 'ab 18'],
    '18 Jahre',
    'Die Regelung gilt auch für E-Zigaretten und nikotinhaltige Produkte. Sie soll Jugendliche vor dem frühen Einstieg schützen.',
    'Je früher jemand beginnt zu rauchen, desto höher ist das Risiko, abhängig zu werden. Das Gehirn Jugendlicher reagiert besonders empfindlich.',
  ),
  su.text(
    'gruppendruck',
    'Wie nennt man den Druck, den Gleichaltrige ausüben, damit man bei etwas mitmacht, zum Beispiel beim Rauchen?',
    ['Gruppendruck', 'Gruppenzwang', 'Peer Pressure'],
    'Gruppendruck',
    'Er kann ausdrücklich geäußert werden oder nur durch die Sorge entstehen, nicht dazuzugehören. Er ist ein häufiger Grund für das erste Ausprobieren.',
    'Wer sich seiner selbst sicher ist, kann leichter Nein sagen. Solche Situationen lassen sich im Rollenspiel üben.',
  ),
  su.text(
    'toleranz-wort',
    'Wie nennt man es, wenn sich der Körper an einen Stoff gewöhnt und man für dieselbe Wirkung immer mehr braucht?',
    ['Toleranzentwicklung', 'Toleranz', 'Gewöhnung'],
    'Toleranzentwicklung',
    'Der Körper stellt sich auf den regelmäßigen Konsum ein. Dadurch lässt die Wirkung nach, und die Menge wird gesteigert.',
    'Mit steigender Menge wächst das Risiko für Schäden. Gleichzeitig verstärkt sich die Abhängigkeit.',
  ),
)

// ═══ LB1 · Vegetatives Nervensystem (leeres Thema, neu gebaut) ═══════════════

const ve = bank('vegetativ', 'Wikipedia: Vegetatives Nervensystem', 'https://de.wikipedia.org/wiki/Vegetatives_Nervensystem')

/** Puls: Ruhe 70, Knall bei Minute 4, Anstieg auf 110 binnen einer halben Minute, danach Rückkehr. */
const pulsSchreck = (t: number): number =>
  t < 4 ? 70 : t < 4.5 ? 70 + 80 * (t - 4) : 70 + 40 * Math.exp(-(t - 4.5) / 1.6)

const VEGETATIV = gen(
  ve.classify(
    'sympathikus-parasympathikus',
    'Sympathikus und Parasympathikus wirken oft gegensätzlich. Ordne jede Wirkung dem passenden Teil zu.',
    ['Sympathikus', 'Parasympathikus'],
    [
      ['Der Herzschlag wird schneller', 0],
      ['Die Verdauung wird angeregt', 1],
      ['Die Pupillen werden weit', 0],
      ['Die Speicheldrüsen bilden mehr Speichel', 1],
      ['Die Bronchien werden erweitert', 0],
      ['Der Herzschlag wird langsamer', 1],
    ],
    'Der Sympathikus macht leistungsbereit, der Parasympathikus fördert Ruhe und Verdauung. Beide stellen die Organe jeweils auf eine andere Betriebsart.',
    'Man kann sich die beiden Teile wie Gaspedal und Bremse vorstellen. Zusammen regeln sie die Tätigkeit der inneren Organe nach Bedarf.',
  ),
  ve.classify(
    'situation-nerv',
    'In welcher Situation ist vor allem welcher Teil des vegetativen Nervensystems aktiv? Ordne zu.',
    ['Sympathikus', 'Parasympathikus'],
    [
      ['Flucht vor einem bellenden Hund', 0],
      ['Ein entspanntes Mittagessen', 1],
      ['Kurz vor dem Startschuss zum 100-m-Lauf', 0],
      ['Tiefer Schlaf', 1],
      ['Aufregung vor einer Prüfung', 0],
      ['Ein gemütlicher Abend auf dem Sofa', 1],
    ],
    'Aufregung und Belastung aktivieren den Sympathikus. In Ruhephasen überwiegt der Parasympathikus.',
    'Im Alltag wechseln sich beide ständig ab. Meist überwiegt der eine, aber ganz abgeschaltet ist keiner.',
  ),
  ve.classify(
    'willkuerlich',
    'Manche Vorgänge laufen von selbst ab, andere steuert man bewusst. Ordne jeden Vorgang zu.',
    ['Vegetativ gesteuert (unwillkürlich)', 'Willkürlich gesteuert'],
    [
      ['Die Verdauung im Darm', 0],
      ['Das Heben eines Arms', 1],
      ['Die Weite der Pupillen', 0],
      ['Das Schreiben im Heft', 1],
      ['Der Herzschlag', 0],
      ['Das Gehen auf dem Schulweg', 1],
    ],
    'Das vegetative Nervensystem steuert innere Organe ohne unseren Willen. Skelettmuskeln dagegen bewegen wir bewusst.',
    'Die inneren Organe arbeiten Tag und Nacht, ohne dass wir etwas dafür tun müssen. Skelettmuskeln bewegen wir dagegen nur, wenn wir es wollen.',
  ),
  ve.match(
    'sympathikus-organe',
    'Wie wirkt der Sympathikus auf die Organe? Ordne jedem Organ seine Reaktion zu. Eine Reaktion passt zu keinem Organ.',
    ['Herz', 'Pupille', 'Darm', 'Bronchien'],
    [
      'Schlägt schneller und kräftiger',
      'Wird weiter',
      'Seine Bewegung wird gehemmt',
      'Werden erweitert',
    ],
    'Die Speicheldrüsen bilden mehr Speichel',
    'Bei Leistungsbereitschaft wird Energie für die Muskeln bereitgestellt. Die Verdauung hat dabei vorübergehend keine Priorität.',
    'Die Reaktionen ergänzen sich zu einem Gesamtbild. Der Körper kann damit schnell auf Belastungen reagieren.',
  ),
  ve.match(
    'parasympathikus-organe',
    'Wie wirkt der Parasympathikus auf die Organe? Ordne jedem Organ seine Reaktion zu. Eine Reaktion passt zu keinem Organ.',
    ['Herz', 'Pupille', 'Speicheldrüsen', 'Darm'],
    [
      'Schlägt ruhiger und langsamer',
      'Wird enger',
      'Bilden mehr Speichel',
      'Bewegt sich stärker, die Verdauung läuft an',
    ],
    'Die Bronchien werden erweitert',
    'In Ruhe erholt sich der Körper und nimmt Nährstoffe auf. Der Parasympathikus unterstützt diese Aufbauphase.',
    'Der Parasympathikus wird deshalb auch Ruhenerv genannt. Das ist eine vereinfachende Bezeichnung für die Gesamtwirkung.',
  ),
  ve.cause(
    'gegenspieler',
    'Sympathikus und Parasympathikus ergänzen sich. Ordne jedem Teil seine Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Sympathikus', 'Bereitet den Körper auf Leistung vor'],
      ['Parasympathikus', 'Fördert Erholung und Verdauung'],
      ['Beide zusammen', 'Regeln die Organtätigkeit je nach Bedarf, ähnlich wie Gaspedal und Bremse'],
    ],
    ['Beide leiten ausschließlich Informationen von den Sinnesorganen zum Gehirn'],
    'Beide Teile steuern dieselben Organe, aber mit entgegengesetzter Wirkung. Das ermöglicht eine feine Anpassung.',
    'Ihre Tätigkeit wird vor allem vom Hirnstamm und vom Zwischenhirn geleitet. Auch Gefühle beeinflussen sie.',
  ),
  ve.cause(
    'alltag',
    'Das vegetative Nervensystem reagiert auf Situationen. Ordne jede Situation der passenden Körperreaktion zu. Eine Reaktion bleibt übrig.',
    [
      ['Ein lauter Knall erschreckt dich', 'Das Herz schlägt schneller, die Handflächen werden feucht'],
      ['Du isst gemütlich nach der Schule', 'Darm und Speicheldrüsen arbeiten verstärkt'],
      ['Du läufst zum Bus', 'Atmung und Herzschlag nehmen zu'],
    ],
    ['Die Pupillen verengen sich auch bei völliger Dunkelheit'],
    'Der Körper passt sich selbstständig an den Bedarf an. Dazu müssen wir weder nachdenken noch etwas wollen.',
    'Auch Schweißbildung und Gänsehaut werden vegetativ gesteuert. Sie zeigen die Wirkung des Sympathikus an der Haut.',
  ),
  ve.sort(
    'schreckablauf',
    'Ein Schreck löst eine Folge von Reaktionen aus. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Ein lauter Knall wird wahrgenommen',
      'Der Sympathikus wird aktiviert',
      'Das Herz schlägt schneller und die Muskeln werden besser durchblutet',
      'Die Gefahr ist vorbei',
      'Der Parasympathikus übernimmt und der Herzschlag normalisiert sich',
    ],
    'Auf die Aktivierung folgt die Erholung. Die Rückkehr zur Ruhe ist die Aufgabe des Gegenspielers.',
    'Auch wenn die Gefahr vorbei ist, dauert die Erholung einige Minuten. Zittern oder Herzklopfen lassen dann allmählich nach.',
  ),
  ve.curve(
    'puls-schreck',
    'Der Herzschlag wird vom vegetativen Nervensystem geregelt. Bei einem Schreck steigt der Puls schnell und fällt dann wieder ab.',
    {
      question:
        'Eine Schülerin liest ruhig, ihr Puls beträgt 70 Schläge pro Minute. Bei Minute 4 hört sie einen lauten Knall. Innerhalb einer halben Minute steigt ihr Puls auf etwa 110. Danach beruhigt sie sich und nach etwa 10 Minuten ist der Puls wieder fast im Ausgangszustand. Zeichne den Puls von Minute 0 bis 12.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit t in min' },
      yAxis: { min: 60, max: 120, step: 10, label: 'Puls in 1/min' },
      target: { type: 'samples', points: cdSamplesFromFunction(pulsSchreck, 0, 12, 97) },
      tolerance: { abs: 9 },
      keyXs: [4, 4.5],
      features: [
        { type: 'startsAt', y: 70, tol: 8 },
        { type: 'maximum', x: 4.5, tol: 1.5, value: 110, valueTol: 10 },
        { type: 'endsAt', y: 72, tol: 10 },
      ],
      solution: 'Eine waagerechte Linie bei 70, dann ein steiler Anstieg bis etwa 110 bei Minute 4,5 und ein allmählicher Abfall auf etwa 70.',
      explanation:
        'Der Sympathikus beschleunigt den Herzschlag plötzlich. Danach bremst der Parasympathikus ihn allmählich wieder.',
    },
  ),
  ve.stopRead(
    'puls-zeit',
    'Beim Pulsmessen zählt man die Schläge in einer festen Zeit und rechnet auf eine Minute hoch. Die Messzeit kontrolliert man mit einer Stoppuhr.',
    {
      question: 'Die Stoppuhr zeigt die Messzeit beim Ruhepuls. Lies sie ab.',
      value: 30,
      solution: 'Die Messzeit beträgt 30 s.',
      explanation: 'Der Sekundenzeiger steht bei 30 s, also einer halben Minute. Die gezählten Schläge werden verdoppelt.',
    },
  ),
  ve.text(
    'puls-differenz',
    'In Ruhe zählt Tim in 30 Sekunden 33 Pulsschläge. Nach 20 Kniebeugen zählt er in 15 Sekunden 27 Schläge. Um wie viele Schläge pro Minute ist sein Puls gestiegen?',
    ['42', '42 Schläge', '42 pro Minute'],
    '42',
    'In Ruhe sind es 33 · 2 = 66 Schläge pro Minute. Nach der Belastung sind es 27 · 4 = 108. Der Unterschied beträgt 42.',
    'Bei Belastung aktiviert der Sympathikus das Herz und erhöht den Puls. Wie schnell er danach wieder sinkt, hängt von der Fitness ab.',
  ),
  ve.text(
    'vegetativ-wort',
    'Wie heißt das Nervensystem, das Organe wie Herz, Magen und Darm ohne unseren Willen steuert?',
    ['Vegetatives Nervensystem', 'vegetatives Nervensystem', 'vegetativ', 'autonomes Nervensystem', 'Autonomes Nervensystem'],
    'Vegetatives (autonomes) Nervensystem',
    'Es arbeitet unwillkürlich und besteht aus zwei Gegenspielern. Man spürt seine Tätigkeit meist nur bei starken Reaktionen.',
    'Es ist ein Teil des Nervensystems außerhalb von Gehirn und Rückenmark, wird aber vom Gehirn gesteuert. Seine Zentren liegen im Hirnstamm und im Zwischenhirn.',
  ),
  ve.text(
    'sympathikus-wort',
    'Wie heißt der Teil des vegetativen Nervensystems, der den Körper in Leistungsbereitschaft versetzt?',
    ['Sympathikus'],
    'Sympathikus',
    'Er erhöht Herzschlag und Atmung und stellt Energie bereit. Seine Wirkung wird durch die Hormone der Nebenniere verstärkt.',
    'Sein Gegenspieler fördert Ruhe und Verdauung. Zusammen halten sie die Organe im Gleichgewicht.',
  ),
  ve.mc(
    'prufung',
    'Vor einer Prüfung bekommt man oft feuchte Hände und Herzklopfen. Warum?',
    'Der Sympathikus aktiviert den Körper für eine Herausforderung',
    [
      'Der Parasympathikus bereitet die Verdauung vor',
      'Die Sinneszellen der Haut sind überempfindlich',
      'Das Kleinhirn steuert den Schweiß und den Herzschlag',
    ],
    'Die Aufregung wird vom Gehirn als Belastung bewertet. Das löst körperliche Reaktionen aus, die man nicht bewusst steuern kann.',
    'Diese Reaktionen sind kein Zeichen von Schwäche. Sie zeigen nur, dass der Körper Leistung vorbereitet.',
  ),
  ve.mc(
    'herz-willen',
    'Man kann sein Herz nicht durch den Willen anhalten. Warum nicht?',
    'Das vegetative Nervensystem steuert das Herz unwillkürlich',
    [
      'Das Herz besitzt keine Nervenverbindungen',
      'Das Großhirn darf nur die Muskeln des Beines steuern',
      'Das Herz wird ausschließlich von Hormonen der Schilddrüse bewegt',
    ],
    'Das Herz hat zusätzlich einen eigenen Taktgeber. Das vegetative Nervensystem passt dessen Tempo nur an den Bedarf an.',
    'Willkürliche Muskeln wie die der Arme unterliegen dagegen dem Willen. Die Herzmuskulatur ist dafür nicht vorgesehen.',
  ),
  ve.multi(
    'vegetativ-merkmale',
    'Was gilt für das vegetative Nervensystem? Wähle alle richtigen Aussagen.',
    [
      'Es arbeitet unwillkürlich',
      'Sympathikus und Parasympathikus wirken meist gegensätzlich',
      'Es steuert innere Organe wie Herz, Magen und Darm',
    ],
    ['Man kann es durch den Willen vollständig steuern', 'Es besteht nur aus dem Gehirn'],
    'Es regelt die Tätigkeit der inneren Organe nach Bedarf. Diese Regelung geschieht ohne bewusstes Zutun.',
    'Durch Entspannungsübungen kann man seine Wirkung allerdings indirekt beeinflussen. Ruhige Atmung verlangsamt zum Beispiel den Herzschlag.',
  ),
  ve.cloze(
    'bremse~luecke',
    'Ergänze den fehlenden Begriff.',
    'Der ___ bremst den Herzschlag, der Sympathikus beschleunigt ihn.',
    [['Parasympathikus']],
    'Die beiden Teile sind Gegenspieler und wirken auf dieselben Organe.',
    'Der Name bedeutet etwa „neben dem Sympathikus“. Er ist vor allem in Ruhe aktiv.',
  ),
)

// ═══ LB1 · Hypophyse und Nerven-Hormon-Regulation (leeres Thema, neu gebaut) ══

const hy = bank('hypo', 'Wikipedia: Hypophyse', 'https://de.wikipedia.org/wiki/Hypophyse')

/** Cortisolspiegel (Prozent des Höchstwerts) im Tagesverlauf, Höchstwert gegen 8 Uhr. */
const cortisol = (t: number): number =>
  t < 4 ? 15 : t < 8 ? 15 + (85 * (t - 4)) / 4 : 12 + 88 * Math.exp(-(t - 8) / 6)

const HYPOPHYSE = gen(
  hy.sort(
    'kaskade-schilddruese',
    'Der Thyroxinspiegel im Blut sinkt. Bringe die Schritte der Regulation in die richtige Reihenfolge.',
    [
      'Der Hypothalamus registriert den niedrigen Hormonspiegel',
      'Er regt die Hypophyse an',
      'Die Hypophyse gibt ein Hormon ab, das die Schilddrüse anregt',
      'Die Schilddrüse bildet mehr Thyroxin',
      'Der steigende Thyroxinspiegel bremst Hypothalamus und Hypophyse wieder',
    ],
    'Die Befehle laufen von oben nach unten durch mehrere Stationen. Am Ende wirkt das Ergebnis auf den Anfang zurück.',
    'Eine solche Folge nennt man Hormonkaskade. Durch die Rückkopplung bleibt der Hormonspiegel in einem engen Bereich.',
  ),
  hy.sort(
    'kaskade-stress',
    'Eine Belastung hält über längere Zeit an. Bringe die Schritte der Stressachse in die richtige Reihenfolge.',
    [
      'Das Gehirn nimmt die Belastung wahr',
      'Der Hypothalamus aktiviert die Hypophyse',
      'Die Hypophyse gibt ein Hormon ab, das die Nebenniere anregt',
      'Die Nebenniere schüttet Stresshormone aus',
      'Die Stresshormone halten den Körper in Alarmbereitschaft',
    ],
    'Wieder werden mehrere Stationen nacheinander durchlaufen. Die Nebenniere ist die ausführende Drüse.',
    'Diese Kette arbeitet langsamer als die Reaktion über Nerven, wirkt dafür aber länger. Hält Stress ohne Pause an, bleibt der Hormonspiegel hoch.',
  ),
  hy.match(
    'orte',
    'Im Körper arbeiten mehrere Teile bei der Hormonsteuerung zusammen. Ordne jedem Teil seine Rolle zu. Eine Rolle passt zu keinem Teil.',
    ['Hypothalamus', 'Hypophyse', 'Schilddrüse', 'Nebenniere'],
    [
      'Bereich im Zwischenhirn, der Körperzustände misst und die Hypophyse steuert',
      'Erbsengroße Drüse unter dem Zwischenhirn, die andere Hormondrüsen anregt',
      'Zieldrüse, die auf Befehl Thyroxin bildet',
      'Zieldrüse, die auf Befehl Stresshormone bildet',
    ],
    'Drüse im Magen, die Salzsäure bildet',
    'Die übergeordneten Teile liegen im Kopf, die gesteuerten Drüsen im Körper. Die Salzsäure im Magen wird nicht hormonell durch diese Kette gesteuert.',
    'Das Zusammenspiel erinnert an eine Befehlskette. Jeder Schritt verstärkt das Signal und überträgt es auf die nächste Ebene.',
  ),
  hy.cause(
    'hypo-hormone',
    'Die Hypophyse bildet Hormone mit unterschiedlichen Wirkungen. Ordne jedem Hormon seine Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Wachstumshormon', 'Fördert das Wachstum von Knochen und Muskeln'],
      ['Antidiuretisches Hormon (ADH)', 'Die Nieren geben weniger Wasser ab, der Urin wird konzentrierter'],
      ['Hormon zur Anregung der Schilddrüse (TSH)', 'Die Schilddrüse bildet mehr Thyroxin'],
    ],
    ['Senkt den Blutzuckerspiegel'],
    'Manche Hypophysenhormone wirken direkt an Organen, andere steuern weitere Drüsen. Das Hormon, das den Blutzucker senkt, entsteht in der Bauchspeicheldrüse.',
    'Die Hypophyse hat zwei Teile mit verschiedenen Aufgaben. Ein Teil bildet Hormone selbst, der andere gibt Hormone des Hypothalamus ab.',
  ),
  hy.classify(
    'ueber-unter',
    'Manche Drüsen steuern andere, manche werden gesteuert. Ordne jede Drüse zu.',
    ['Steuert andere Drüsen', 'Wird gesteuert'],
    [
      ['Hypophyse', 0],
      ['Hypothalamus', 0],
      ['Schilddrüse', 1],
      ['Nebenniere', 1],
      ['Eierstöcke', 1],
    ],
    'Die oberen Teile geben Befehle, die unteren führen sie aus. Dadurch ist eine zentrale Steuerung möglich.',
    'Die Steuerung ist aber keine Einbahnstraße. Die Hormone der Zieldrüsen melden zurück, ob genug vorhanden ist.',
  ),
  hy.classify(
    'nerven-hormon-teil',
    'Der Hypothalamus verbindet Nerven- und Hormonsystem. Ordne jede Aussage dem nervösen oder dem hormonellen Teil zu.',
    ['Nervöser Teil', 'Hormoneller Teil'],
    [
      ['Nervenzellen melden Körperzustände an den Hypothalamus', 0],
      ['Die Hypophyse gibt Hormone ins Blut ab', 1],
      ['Der Hypothalamus nimmt Erregung aus anderen Hirnbereichen auf', 0],
      ['Die Schilddrüse sendet Thyroxin mit dem Blut zu den Zellen', 1],
    ],
    'Der Hypothalamus verarbeitet Nervensignale und gibt seine Befehle über Hormone weiter. Er verbindet damit beide Systeme.',
    'Dadurch kann das Gehirn auch langsame Vorgänge wie Wachstum oder Stoffwechsel steuern. Gefühle und Stress beeinflussen so den Hormonhaushalt.',
  ),
  hy.text(
    'hypophyse-wort',
    'Wie heißt die erbsengroße Drüse am Gehirn, die oft als Chefdrüse des Hormonsystems bezeichnet wird?',
    ['Hypophyse', 'Hirnanhangsdrüse', 'die Hypophyse'],
    'Hypophyse (Hirnanhangsdrüse)',
    'Sie liegt gut geschützt in einer Knochenmulde an der Schädelbasis. Sie hängt über einen kurzen Stiel am Zwischenhirn.',
    'Sie hängt über einen kurzen Stiel am Zwischenhirn. Sie wiegt nur etwa ein halbes Gramm.',
  ),
  hy.text(
    'zwischenhirn',
    'In welchem Teil des Gehirns liegt der Hypothalamus?',
    ['Zwischenhirn', 'im Zwischenhirn', 'Im Zwischenhirn'],
    'Zwischenhirn',
    'Dieser Gehirnteil liegt tief im Inneren, zwischen Großhirn und Hirnstamm. Dort werden auch Hunger, Durst und Körpertemperatur geregelt.',
    'Der Hypothalamus ist nur etwa mandelgroß. Er ist aber die wichtigste Schaltstelle zwischen Nerven- und Hormonsystem.',
  ),
  hy.text(
    'gewichtsverhaeltnis',
    'Das Gehirn eines Erwachsenen wiegt in dieser Aufgabe etwa 1200 g, die Hypophyse etwa 0,6 g. Wie viel mal schwerer ist das Gehirn?',
    ['2000', '2000-mal', '2000 mal'],
    '2000',
    'Man rechnet 1200 g : 0,6 g = 2000. Das Gehirn ist also 2000-mal schwerer.',
    'Trotz ihrer geringen Größe steuert die Hypophyse viele Körperfunktionen. Die Wirkung eines Hormons hängt nicht von der Größe der Drüse ab.',
  ),
  hy.mc(
    'rueckkopplung-hormon',
    'Wie wird verhindert, dass die Schilddrüse unbegrenzt Thyroxin bildet?',
    'Viel Thyroxin bremst Hypothalamus und Hypophyse, negative Rückkopplung',
    [
      'Die Schilddrüse stellt nach einer Stunde automatisch ihre Arbeit ein',
      'Die Nieren filtern das Hormon sofort aus dem Blut',
      'Die Hypophyse bildet gleichzeitig ein Gegenhormon aus der Leber',
    ],
    'Das Ergebnis der Hormonwirkung meldet sich beim Steuerzentrum zurück. Dort wird die Befehlsausgabe daraufhin gedrosselt.',
    'Dasselbe Prinzip gilt für viele andere Hormone. Es schützt den Körper vor Überproduktion.',
  ),
  hy.mc(
    'kleinwuchs',
    'Ein Kind bildet zu wenig Wachstumshormon. Welche Drüse ist dafür verantwortlich?',
    'Die Hypophyse',
    ['Die Schilddrüse', 'Die Nebenniere', 'Die Bauchspeicheldrüse'],
    'Das Wachstumshormon wird in der Hypophyse gebildet. Fehlt es, bleibt das Kind kleiner als andere.',
    'Ärzte können den Mangel durch das Spritzen des Hormons ausgleichen. Wichtig ist, damit vor Abschluss des Wachstums zu beginnen.',
  ),
  hy.cause(
    'nerven-hormon-zeit',
    'Nerven und Hormone arbeiten zusammen, aber mit unterschiedlicher Geschwindigkeit. Ordne jede Situation der passenden Erklärung zu. Eine Erklärung bleibt übrig.',
    [
      ['Du erschrickst und dein Herzschlag steigt innerhalb von Sekunden', 'Das Nervensystem wirkt sehr schnell'],
      ['Du bist wochenlang unter Dauerdruck und bleibst in Alarmbereitschaft', 'Hypophyse und Nebenniere halten den Hormonspiegel hoch'],
      ['Nach einer Prüfung sinken die Stresshormone allmählich', 'Die Rückkopplung bremst die Hormonbildung'],
    ],
    ['Die Nervenzellen geben ihre Hormone direkt in den Magen ab'],
    'Das Nervensystem liefert schnelle, kurze Signale. Das Hormonsystem wirkt langsamer, aber länger.',
    'Bei langanhaltendem Stress kann der dauernde hohe Hormonspiegel krank machen. Entspannung gibt dem Körper Gelegenheit, sich zu erholen.',
  ),
  hy.multi(
    'hypophyse-merkmale',
    'Was gilt für die Hypophyse? Wähle alle richtigen Aussagen.',
    [
      'Sie wird vom Hypothalamus gesteuert',
      'Sie gibt Hormone ab, die andere Hormondrüsen anregen',
      'Sie liegt im Schädel unter dem Zwischenhirn',
    ],
    ['Sie liegt im Hals vor der Luftröhre', 'Sie bildet das Hormon Insulin'],
    'Die Hypophyse ist die Schaltstelle des Hormonsystems. Sie sitzt gut geschützt im Schädel und hängt an einem kurzen Stiel.',
    'Ohne ihre Steuerung würden viele Hormondrüsen unkoordiniert arbeiten. Die Drüse am Hals ist die Schilddrüse.',
  ),
  hy.curve(
    'cortisol-tag',
    'Stresshormone werden nicht gleichmäßig über den Tag gebildet. Die Hypophyse und die Nebenniere folgen einem Tagesrhythmus.',
    {
      question:
        'Der Spiegel des Stresshormons Cortisol schwankt im Tagesverlauf. Er ist gegen 8 Uhr am höchsten (100 %) und gegen Mitternacht am niedrigsten (etwa 12 %). Zeichne den Cortisolspiegel von 0 bis 24 Uhr.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Cortisol in % vom Maximum' },
      target: { type: 'samples', points: cdSamplesFromFunction(cortisol, 0, 24, 97) },
      tolerance: { abs: 16 },
      keyXs: [4, 8],
      features: [
        { type: 'maximum', x: 8, tol: 2, value: 100, valueTol: 16 },
        { type: 'endsAt', y: 15, tol: 14 },
      ],
      solution: 'Niedriger Wert in der Nacht, steiler Anstieg am frühen Morgen bis 8 Uhr, danach ein langsames Absinken.',
      explanation:
        'Der morgendliche Anstieg bereitet den Körper auf den Tag vor. Im Laufe des Tages sinkt der Spiegel, in der Nacht ist er am niedrigsten.',
    },
  ),
  hy.text(
    'kaskade-wort',
    'Wie nennt man eine Folge von Hormonen, bei der jede Drüse die nächste zur Hormonabgabe anregt?',
    ['Hormonkaskade', 'Kaskade', 'Hormonachse'],
    'Hormonkaskade',
    'Jede Stufe verstärkt das Signal der vorherigen. Am Ende steht die Wirkung an den Zielzellen im Körper.',
    'Solche Ketten erlauben eine feine Steuerung und gleichzeitig eine Kontrolle durch Rückmeldung. Beispiele sind die Steuerung der Schilddrüse und der Nebenniere.',
  ),
  hy.cloze(
    'hypothalamus~luecke',
    'Ergänze den fehlenden Begriff.',
    'Der ___ im Zwischenhirn steuert die Hypophyse.',
    [['Hypothalamus']],
    'Er misst Zustände wie Temperatur, Blutzucker und Stress.',
    'Er ist die Schaltstelle zwischen Nervensystem und Hormonsystem. Seine Befehle erreichen die Hypophyse über Botenstoffe.',
  ),
)

// ═══ Export ══════════════════════════════════════════════════════════════════

export const BIOLOGIE_K8_NEU_ERG_A_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k8-lb1-sinne__neu': SINNE,
  'bi-k8-lb1-nerv-reflex__neu': NERV,
  'bi-k8-lb1-auge-ohr__neu': AUGE_OHR,
  'bi-k8-lb1-haut__neu': HAUT,
  'bi-k8-lb1-hormone__neu': HORMONE,
  'bi-k8-lb1-blutzucker': BLUTZUCKER,
  'bi-k8-lb1-auge-akkommodation': AKKOMMODATION,
  'bi-k8-lb1-gehirn': GEHIRN,
  'bi-k8-lb1-nerv-gesundheit': NERV_GESUNDHEIT,
  'bi-k8-lb1-sucht': SUCHT,
  'bi-k8-lb1-vegetativ': VEGETATIV,
  'bi-k8-lb1-hypophyse': HYPOPHYSE,
}
