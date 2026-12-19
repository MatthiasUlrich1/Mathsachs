/**
 * Biologie K7 (Gymnasium Sachsen) — Ergänzung A: neue, handgeschriebene Aufgaben für
 * Lernbereich 1 (Bakterien und Viren) und Lernbereich 2 (Blutkreislauf des Menschen und Immunbiologie).
 *
 * Schlüssel `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (bestehende, gesperrte Themen).
 * Schlüssel `<leereThemaId>`  = bisher leeres Thema, hier komplett neu aufgebaut (bleibt neu / released:false).
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben (Daten, kein Massengenerator).
 * Schlüsselkonvention: `key` = Aufgaben-Identität (dedupeKey); Teil vor `~` = Fakt-Gruppe
 * (contentIds), damit Aufgaben zum selben Fakt nicht in derselben Runde landen.
 *
 * Bilder (Wikimedia Commons, unverändert in public/anatomy, Drop-Felder nur UI-Overlay über den
 * vorhandenen Nummern; die Bilder tragen keine Namen):
 *  - Herz: Heart_numlabels.svg (Wapcaplet, CC BY-SA 3.0)
 *  - Bakterium / Virus: Simple diagram of bacterium / virus (numbers).svg (domdomegg, CC BY 4.0)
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

// ═══ Bild-Assets (Slots über den vorhandenen Nummern) ═══════════════════════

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
  concept: `bio:k7:ergA:img:${id}`,
})

/** Herz von vorn (rechte Körperseite im Bild links), Nummern 1–13 im Bild, Felder auf den Nummern. */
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
    slot('rv', 'Rechter Vorhof', 9, 33.9, 34.1, 51.7),
    slot('lv', 'Linker Vorhof', 92, 30.5, 61.4, 46.7),
    slot('ohv', 'Obere Hohlvene', 9, 7.2, 31.6, 19.4),
    slot('aorta', 'Aorta', 86, 14.2, 53.7, 24.2),
    slot('la', 'Lungenarterie', 92, 20.1, 74.1, 29.9),
    slot('lvene', 'Lungenvene', 92, 51.5, 82, 48.2),
    slot('seglinks', 'Segelklappe links', 92, 58.4, 71.7, 55.5),
    slot('taschenao', 'Taschenklappe der Aorta', 92, 64.3, 63.8, 60.5),
    slot('kl', 'Linke Herzkammer', 92, 79.4, 75.5, 76),
    slot('kr', 'Rechte Herzkammer', 11.5, 79.4, 54.9, 80.6),
    slot('uhv', 'Untere Hohlvene', 11.5, 88.7, 30.4, 89.1),
    slot('segrechts', 'Segelklappe rechts', 11.5, 66.6, 37.9, 74.4),
    slot('taschenla', 'Taschenklappe der Lungenarterie', 11.5, 56.3, 47.2, 63.7),
  ],
}

/** Bakterium (Stäbchen mit Kapsel), Nummern 1,3,5,8,9,10,11. */
const BACTERIUM_ASSET: AnatomyAsset = {
  id: 'bacterium-numbers',
  imageSrc: '/anatomy/bacterium-numbers.svg',
  imageAlt: 'Vereinfachte Bakterienzelle im Längsschnitt, Bauteile mit den Nummern 1, 3, 5, 8, 9, 10 und 11 markiert',
  attribution:
    'domdomegg: „Simple diagram of bacterium (numbers)“. Wikimedia Commons, CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/ · https://commons.wikimedia.org/wiki/File:Simple_diagram_of_bacterium_(numbers).svg (Datei unverändert, Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Bakterien',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Bakterien',
  distractors: [],
  slots: [
    slot('plasma', 'Zellplasma', 16, 30.5, 45.3, 30.3),
    slot('membran', 'Zellmembran', 16, 36.9, 36.2, 36.6),
    slot('wand', 'Zellwand', 16, 43.3, 34.4, 43.3),
    slot('kapsel', 'Kapsel', 16, 49.6, 30.9, 49.4),
    slot('erbsubstanz', 'Erbsubstanz', 16, 62.4, 63.8, 62.2),
    slot('plasmid', 'Plasmid', 16, 68.8, 50.3, 68.8),
    slot('geissel', 'Geißel', 16, 87.9, 60.9, 87.9),
  ],
}

/** Virus (behüllt), Nummern 12–14. */
const VIRUS_ASSET: AnatomyAsset = {
  id: 'virus-numbers',
  imageSrc: '/anatomy/virus-numbers.svg',
  imageAlt: 'Vereinfachtes Virus im Längsschnitt, Bauteile mit den Nummern 12, 13 und 14 markiert',
  attribution:
    'domdomegg: „Simple diagram of virus (numbers)“. Wikimedia Commons, CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/ · https://commons.wikimedia.org/wiki/File:Simple_diagram_of_virus_(numbers).svg (Datei unverändert, Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Viren',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Viren',
  distractors: [],
  slots: [
    slot('erb', 'Erbsubstanz', 11, 37.2, 53.9, 37.2),
    slot('huelle', 'Virushülle', 11, 44.7, 27, 44.7),
    slot('kapsid', 'Kapsid (Eiweißhülle)', 11, 52.2, 40.6, 52.2),
  ],
}

// ═══ Werkzeugkasten je Thema ═════════════════════════════════════════════════

/** `code` = kurzer Themenname für die Identitäten. */
function bank(code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:k7:ergA:${code}:${k}`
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

// ═══ LB1 · Bakterien und Viren – Überblick ═══════════════════════════════════

const mk = bank('mik', 'Wikipedia: Bakterien', 'https://de.wikipedia.org/wiki/Bakterien')

const MIKROBEN = gen(
  mk.match(
    'formen',
    'Bakterien haben unter dem Mikroskop unterschiedliche Formen. Ordne jedem Namen die passende Gestalt zu. Eine Gestalt passt zu keinem Namen.',
    ['Kokken', 'Stäbchenbakterien', 'Schraubenbakterien'],
    ['Die Zellen sind rund wie winzige Kugeln', 'Die Zellen sind länglich und gerade', 'Die Zellen sind wie eine Spirale gewunden'],
    'Die Zellen sind flache Scheiben mit Zacken',
    'Kokken sind kugelig, Stäbchen sind gestreckt und Schraubenbakterien sind gewunden. Die Zackenscheibe ist keine Bakterienform.',
    'Bakterien lassen sich nach ihrer Gestalt in wenige Gruppen einteilen. Bei der Bestimmung unter dem Mikroskop ist das ein erstes Merkmal.',
  ),
  mk.classify(
    'bakt-oder-virus',
    'Bakterium oder Virus? Ordne jede Eigenschaft dem passenden Mikroorganismus zu.',
    ['Bakterium', 'Virus'],
    [
      ['Hat eine Zellwand und einen eigenen Stoffwechsel', 0],
      ['Vermehrt sich nur in einer lebenden Wirtszelle', 1],
      ['Vermehrt sich durch Zweiteilung', 0],
      ['Besteht nur aus Erbsubstanz und Eiweißhülle', 1],
    ],
    'Bakterien sind einzellige Lebewesen und teilen sich selbst. Viren sind einfache Partikel, die ohne Wirtszelle nichts vermehren können.',
    'Bakterien und Viren werden oft verwechselt, unterscheiden sich aber grundlegend im Bau. Das hat auch Folgen für die Behandlung von Infektionen.',
  ),
  mk.classify(
    'nutzen-schaden',
    'Bakterien nützen oder schaden dem Menschen. Ordne jedem Beispiel die richtige Wirkung zu.',
    ['Nutzen', 'Schaden'],
    [
      ['Herstellung von Joghurt und Quark', 0],
      ['Entzündung einer verschmutzten Wunde', 1],
      ['Abbau von Laub zu Humus', 0],
      ['Lebensmittelvergiftung durch verdorbene Speisen', 1],
    ],
    'Milchsäurebakterien und Bodenbakterien sind nützlich. Manche Arten verursachen Entzündungen oder Vergiftungen, wenn sie sich in Wunden oder Speisen stark vermehren.',
    'Die meisten Bakterienarten sind für den Menschen harmlos oder nützlich. Nur ein kleiner Teil löst Krankheiten aus.',
  ),
  mk.cause(
    'leistungen',
    'Welche Leistung erbringen diese Bakterien? Ordne zu. Eine Leistung bleibt übrig.',
    [
      ['Milchsäurebakterien in der Milch', 'Die Milch wird sauer und dickt zu Joghurt ein'],
      ['Bakterien im Komposthaufen', 'Pflanzenreste werden zu nährstoffreicher Erde abgebaut'],
      ['Knöllchenbakterien an Wurzeln von Erbsen', 'Luftstickstoff wird für die Pflanze nutzbar gemacht'],
    ],
    ['Wasser wird durch Fotosynthese zu Zucker aufgebaut'],
    'Bakterien übernehmen im Stoffkreislauf und in der Lebensmittelherstellung wichtige Aufgaben. Ohne sie blieben Pflanzenreste liegen und Düngung wäre schwieriger.',
    'Bakterien bauen Stoffe um, die für andere Lebewesen wichtig sind. Dadurch spielen sie im Boden, im Darm und in der Küche eine große Rolle.',
  ),
  mk.mc(
    'zersetzer',
    'Im Wald bleibt das Laub nicht für immer liegen. Wodurch verschwindet es?',
    'Bakterien und Pilze bauen es zu Nährsalzen ab',
    [
      'Der Wind trägt es in andere Länder und Wälder',
      'Es verwandelt sich durch Sonnenlicht in Wasser',
      'Regenwürmer essen alles allein und restlos auf',
    ],
    'Zersetzer wie Bakterien und Pilze zerlegen tote Pflanzenreste in einfache Stoffe. Diese Nährsalze nehmen neue Pflanzen wieder auf.',
    'Tote organische Reste sind Nahrung für Lebewesen im Boden. Dadurch schließt sich der Kreislauf der Stoffe in einem Lebensraum.',
  ),
  mk.text(
    'kolonie',
    'Auf einem Nährboden wächst aus einer einzigen Bakterienzelle ein mit bloßem Auge sichtbarer, rundlicher Fleck aus Millionen gleicher Zellen. Wie nennt man ihn?',
    ['Kolonie', 'Bakterienkolonie', 'Bakterienkulturen', 'Kultur'],
    'Kolonie',
    'Jede Zelle teilt sich immer wieder, bis ein sichtbarer Haufen entsteht. Alle Zellen darin stammen von der einen Ausgangszelle ab.',
    'Einzelne Bakterien sind für das Auge zu klein. Erst ihre Ansammlungen auf festem Nährboden kann man zählen und beschreiben.',
  ),
  mk.mc(
    'erreger-nicht-viren',
    'Warum zählen viele Fachleute Viren nicht zu den Lebewesen, Bakterien aber schon?',
    'Viren haben keinen Stoffwechsel und vermehren sich nicht allein',
    [
      'Viren sind größer als Bakterien und leben im Meer',
      'Viren besitzen als einzige Mikroben keine Erbsubstanz',
      'Bakterien können sich überhaupt nicht vermehren',
    ],
    'Ein Bakterium nimmt Stoffe auf, wächst und teilt sich. Ein Virus braucht dazu stets die Maschinerie einer fremden Zelle.',
    'Etwas gilt als Lebewesen, wenn es mehrere typische Lebensmerkmale gleichzeitig zeigt, zum Beispiel Wachstum und Reizbarkeit. Bei Viren ist diese Einordnung unter Fachleuten bis heute umstritten.',
  ),
  mk.multi(
    'vorkommen',
    'Wo kommen Bakterien vor? Wähle alle richtigen Aussagen.',
    [
      'Sie leben auch auf der gesunden Haut des Menschen',
      'Sie sind im Boden und im Wasser zu finden',
      'Viele Arten leben im Darm von Mensch und Tier',
    ],
    ['Sie kommen nur in kranken Körpern vor', 'Sie leben ausschließlich in Seen und Meeren'],
    'Bakterien besiedeln fast alle Lebensräume. Auf und im menschlichen Körper leben sehr viele, die meisten davon ohne Krankheit auszulösen.',
    'Bakterien besiedeln fast alle Lebensräume der Erde. Die meisten Arten sind für den Menschen harmlos oder sogar nützlich.',
  ),
  mk.text(
    'antibiotika',
    'Wie nennt man Medikamente, die Bakterien abtöten oder ihr Wachstum hemmen, gegen Viren aber nicht helfen?',
    ['Antibiotika', 'Antibiotikum'],
    'Antibiotika',
    'Diese Medikamente greifen am Bau oder Stoffwechsel der Bakterien an. Bei Viren gibt es diesen Angriffspunkt nicht.',
    'Bei einer bakteriellen Infektion verordnet die Ärztin oder der Arzt solche Mittel. Man nimmt sie so lange wie verschrieben, damit nicht einzelne Keime überleben.',
  ),
  mk.sort(
    'groessen',
    'Ordne diese Objekte nach ihrer Größe, beginne mit dem kleinsten. Die Angaben sind gerundet.',
    [
      'Grippevirus (etwa 0,1 µm)',
      'Kugelbakterium (etwa 1 µm)',
      'Pantoffeltierchen (etwa 0,2 mm)',
      'Ameise (etwa 3 mm)',
    ],
    'Ein Mikrometer (µm) ist ein tausendstel Millimeter. Viren sind meist noch deutlich kleiner als Bakterien.',
    'Mikroorganismen sind für das bloße Auge unsichtbar. Man vergleicht ihre Größe in Mikrometern und braucht für Bakterien ein Lichtmikroskop.',
  ),
  mk.text(
    'groessen-rechnen',
    'Ein stäbchenförmiges Bakterium ist etwa 3 µm lang. Wie viele solcher Bakterien passen hintereinander auf eine Strecke von 0,3 mm? (1 mm = 1000 µm)',
    ['100', '100 Bakterien'],
    '100',
    '0,3 mm sind 300 µm. Teilt man 300 µm durch 3 µm, erhält man 100.',
    'Mikroskopische Größen rechnet man in Mikrometern. Zwischen Millimeter und Mikrometer liegt der Faktor 1000.',
  ),
  mk.cloze(
    'zersetzer~luecke',
    'Ergänze den Fachbegriff.',
    'Bakterien und Pilze, die tote Pflanzen- und Tierreste abbauen, nennt man ___.',
    [['Zersetzer', 'Destruenten', 'Reduzenten']],
    'Zersetzer machen Nährsalze aus toter Substanz wieder verfügbar.',
    'Im Stoffkreislauf eines Waldes stehen sie neben Erzeugern und Verbrauchern. Ohne diese Gruppe würde sich organischer Abfall ansammeln.',
  ),
  mk.text(
    'erreger-wort',
    'Wie nennt man Bakterien, Viren oder andere Kleinstlebewesen, die Krankheiten auslösen können?',
    ['Krankheitserreger', 'Erreger', 'Krankheitserreger'],
    'Krankheitserreger',
    'Nur ein kleiner Teil der Bakterien und Viren gehört dazu. Gelangen sie in den Körper und vermehren sich dort, kann man erkranken.',
    'Die Abwehr des Körpers erkennt solche Eindringlinge meist schnell. Hygiene und Impfungen sind wichtige Schutzmöglichkeiten.',
  ),
  mk.cause(
    'bedingungen',
    'Was bewirken diese Bedingungen bei Bakterien? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Wärme von etwa 30 bis 37 °C', 'Die Teilung läuft besonders schnell ab'],
      ['Kühlschranktemperatur', 'Die Teilung wird stark verlangsamt'],
      ['Gründliches Abkochen', 'Viele Bakterien werden abgetötet'],
    ],
    ['Die Bakterien verwandeln sich in Viren'],
    'Temperatur beeinflusst die Vermehrung stark. Kälte hemmt, starke Hitze zerstört viele Bakterien.',
    'Wie schnell sich Bakterien vermehren, hängt stark von den äußeren Bedingungen ab. Das nutzt man bei der Aufbewahrung und Zubereitung von Lebensmitteln.',
  ),
  mk.mc(
    'sauerkraut',
    'Sauerkraut wird aus eingesalzenem Weißkohl hergestellt. Welche Mikroorganismen sorgen dafür, dass er sauer wird?',
    'Milchsäurebakterien',
    ['Grippeviren', 'Hefepilze der Bierherstellung', 'Fäulnisbakterien der Wunde'],
    'Milchsäurebakterien bilden Milchsäure, die den Kohl haltbar macht und ihm den sauren Geschmack gibt.',
    'Haltbarmachen durch Säuern ist ein altes Verfahren. Es nutzt Mikroorganismen, die in luftarmer, salziger Umgebung gut wachsen.',
  ),
)

// ═══ LB1 · Bakterien – Bau und Bedeutung (leeres Thema, neu gebaut) ═══════════

const bb = bank('bau', 'Wikipedia: Bakterien', 'https://de.wikipedia.org/wiki/Bakterien')

/** Wachstum: Start 1 Bakterium, Teilung alle 20 min → 2^(t/20). */
const growth = (t: number) => 2 ** (t / 20)

const BAKTERIEN_BAU = gen(
  bb.img(
    'img-huellen',
    'Beschrifte das Bakterium: Wie heißen die Bauteile an den markierten Nummern?',
    BACTERIUM_ASSET,
    ['kapsel', 'wand', 'erbsubstanz', 'geissel'],
    ['Zellkern', 'Chloroplast'],
    'Die Kapsel ist die äußerste Schicht, darunter folgt die feste Zellwand. Die Erbsubstanz liegt frei in der Zelle, die Geißel dient der Fortbewegung.',
    'Eine Bakterienzelle ist deutlich einfacher gebaut als eine Tierzelle. Sie besitzt keine von einer Hülle umgebenen Zellbestandteile, aber alle Teile, die sie zum Überleben braucht.',
  ),
  bb.img(
    'img-innen',
    'Beschrifte weitere Teile desselben Bakteriums. Wie heißen die markierten Bauteile?',
    BACTERIUM_ASSET,
    ['plasma', 'membran', 'plasmid', 'wand'],
    ['Zellkern', 'Mitochondrium'],
    'Das Zellplasma füllt das Zellinnere aus. Nach außen grenzt die Zellmembran die Zelle ab, außen davon liegt die Zellwand. Das kleine Ringchen ist zusätzliche Erbsubstanz.',
    'Die Schichten der Hülle schützen die Zelle und regeln, was hinein- und hinausgelangt. Im Inneren laufen die Stoffwechselvorgänge ab.',
  ),
  bb.match(
    'bau-funktion',
    'Welche Aufgabe hat welcher Bauteil der Bakterienzelle? Eine Aufgabe passt zu keinem Teil.',
    ['Zellwand', 'Kapsel', 'Geißel', 'Erbsubstanz'],
    [
      'Gibt der Zelle ihre feste Form und schützt sie',
      'Schützt vor Austrocknung und vor den Abwehrzellen des Wirts',
      'Bewegt die Zelle durch ihre Drehung in der Flüssigkeit',
      'Enthält den Bauplan für alle Zellbestandteile',
    ],
    'Bildet Sauerstoff aus Wasser und Licht',
    'Die Zellwand verleiht Stabilität, die Kapsel dient als Schutzschicht. Geißeln treiben die Zelle an und die Erbsubstanz speichert die Baupläne.',
    'Jeder Bauteil der Bakterienzelle erfüllt eine feste Aufgabe. Nicht jede Bakterienart besitzt alle diese Strukturen.',
  ),
  bb.mc(
    'bacteria-vs-tierzelle',
    'Wodurch unterscheidet sich eine Bakterienzelle von einer Tierzelle besonders deutlich?',
    'Die Erbsubstanz liegt frei im Zellplasma, ohne Zellkern',
    [
      'Bakterienzellen besitzen überhaupt keine Zellmembran',
      'Bakterienzellen sind meist viel größer als Tierzellen',
      'Bakterienzellen enthalten überhaupt keine Erbsubstanz',
    ],
    'Auch Bakterien haben Erbsubstanz, sie ist aber nicht in einem abgegrenzten Raum untergebracht. Bakterienzellen sind meist viel kleiner als Tierzellen.',
    'Nach ihrem Zellbau teilt man Lebewesen in zwei große Gruppen ein, die Prokaryoten und die Eukaryoten. Zu den Prokaryoten gehören die Bakterien, zu den Eukaryoten Tiere, Pflanzen und Pilze.',
  ),
  bb.text(
    'vermehrung',
    'Auf welche Weise vermehren sich Bakterien, ohne dass dazu Geschlechtszellen nötig sind?',
    ['Zweiteilung', 'Zellteilung', 'Teilung', 'Querteilung'],
    'Zweiteilung',
    'Eine Mutterzelle verdoppelt ihre Erbsubstanz und teilt sich dann in zwei gleiche Tochterzellen. So entstehen genetisch gleiche Nachkommen.',
    'Diese ungeschlechtliche Vermehrung kann bei günstigen Bedingungen sehr schnell ablaufen. Manche Arten schaffen eine Teilung in weniger als einer halben Stunde.',
  ),
  bb.text(
    'wachstum-1h',
    'Ein Bakterium teilt sich in dieser Aufgabe alle 20 Minuten. Wie viele Bakterien sind es nach 2 Stunden, wenn man mit einem Bakterium beginnt und keines abstirbt?',
    ['64', '64 Bakterien'],
    '64',
    'In 2 Stunden gibt es 6 Teilungsschritte: 1, 2, 4, 8, 16, 32, 64. Die Zahl wächst also immer auf das Doppelte.',
    'Weil sich jede Tochterzelle wieder teilt, wächst die Zahl nicht gleichmäßig, sondern immer schneller. Solches Wachstum nennt man exponentiell.',
  ),
  bb.text(
    'wachstum-start3',
    'In einer Nährlösung teilen sich Bakterien alle 30 Minuten. Zu Beginn sind es 3 Zellen. Wie viele sind es nach 2 Stunden?',
    ['48', '48 Bakterien', '48 Zellen'],
    '48',
    'In 2 Stunden gibt es 4 Teilungsschritte. Die Anzahl wird viermal verdoppelt: 3, 6, 12, 24, 48.',
    'Bei jeder Teilung verdoppelt sich die Zahl der Zellen. Je mehr Zellen vorhanden sind, desto mehr neue entstehen im nächsten Schritt.',
  ),
  bb.curve(
    'wachstum-kurve',
    'Die Zahl der Bakterien ändert sich mit der Zeit nicht gleichmäßig. Ein Diagramm zeigt, wie schnell sie in einer Nährlösung zunimmt.',
    {
      question:
        'Ein Bakterium teilt sich in einer Nährlösung alle 20 Minuten. Alle Zellen teilen sich weiter, keine stirbt. Zeichne die Zahl der Bakterien über die Zeit von 0 bis 120 Minuten.',
      xAxis: { min: 0, max: 120, step: 20, label: 'Zeit t in min' },
      yAxis: { min: 0, max: 70, step: 10, label: 'Anzahl der Zellen' },
      target: { type: 'samples', points: cdSamplesFromFunction(growth, 0, 120, 25) },
      tolerance: { abs: 6 },
      features: [
        { type: 'startsAt', y: 1, tol: 6 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 120, minChange: 30 },
        { type: 'endsAt', y: 64, tol: 10 },
      ],
      solution: 'Eine Kurve, die zuerst flach verläuft und dann immer steiler ansteigt: 1, 2, 4, 8, 16, 32, 64.',
      explanation:
        'Nach jeweils 20 Minuten verdoppelt sich die Zahl. Deshalb steigt die Kurve anfangs kaum an und am Ende sehr steil.',
    },
  ),
  bb.sort(
    'luftfang',
    'Bei einem Versuch mit Luftfangplatten fängt man Bakterien aus der Luft ein. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Nährboden in eine Petrischale gießen und fest werden lassen',
      'Schale kurz öffnen und an der Luft stehen lassen',
      'Schale schließen und mit Klebeband sichern',
      'Schale einige Tage bei Raumtemperatur aufbewahren',
      'Entstandene Kolonien zählen und beschreiben',
    ],
    'Erst muss der Nährboden bereit sein, dann wird er der Luft ausgesetzt. Danach braucht man Zeit zum Wachsen, bevor man auswerten kann.',
    'Aus einzelnen eingefangenen Keimen entstehen nach einiger Zeit sichtbare Häufchen aus Millionen Zellen. So zeigt man, dass auch in der Luft Bakterien und Pilzsporen vorkommen.',
  ),
  bb.mc(
    'schale-zu',
    'Nach dem Luftfangplatten-Versuch bleibt die Petrischale ungeöffnet. Was ist der Grund?',
    'Es könnten auch Krankheitserreger gewachsen sein',
    [
      'Die Kolonien sind im Licht sofort verschwunden',
      'Das Öffnen würde den Nährboden in Wasser verwandeln',
      'Die Bakterien wachsen nur in geschlossener Verpackung weiter',
    ],
    'Man weiß nicht, welche Mikroorganismen sich auf der Platte vermehrt haben. Aus Sicherheitsgründen entsorgt man die Schalen geschlossen.',
    'Bei Versuchen mit Mikroorganismen gelten besondere Regeln. Dazu gehören sauberes Arbeiten, Händewaschen und kein Essen im Fachraum.',
  ),
  bb.match(
    'forscher',
    'Welche Entdeckung gehört zu welchem Forscher? Eine Entdeckung passt zu keinem der drei.',
    ['Robert Koch', 'Alexander Fleming', 'Antoni van Leeuwenhoek'],
    [
      'Fand den Erreger der Tuberkulose und wies nach, dass Bakterien Krankheiten auslösen können',
      'Entdeckte 1928, dass ein Schimmelpilz Bakterien am Wachstum hindert',
      'Sah mit selbst geschliffenen Linsen als Erster Bakterien',
    ],
    'Erfand die Schutzimpfung gegen Masern',
    'Robert Koch wies im 19. Jahrhundert den Zusammenhang von Erreger und Krankheit nach. Fleming entdeckte das Penicillin, Leeuwenhoek beobachtete als Erster Mikroorganismen.',
    'Die Forschung an Bakterien hat die Medizin entscheidend verändert. Seit diesen Entdeckungen kann man Infektionen gezielt untersuchen und behandeln.',
  ),
  bb.text(
    'penicillin',
    'Fleming entdeckte 1928, dass ein Schimmelpilz einen Stoff bildet, der Bakterien hemmt. Das war das erste Antibiotikum. Wie heißt der Stoff?',
    ['Penicillin'],
    'Penicillin',
    'Der Stoff wurde nach dem Pilz Penicillium benannt. Mit ihm begann die Behandlung bakterieller Krankheiten durch Medikamente.',
    'Später wurde der Wirkstoff gereinigt und als Medikament hergestellt. Er rettete im Zweiten Weltkrieg viele verwundete Soldaten.',
  ),
  bb.mc(
    'fleming-schluss',
    'Fleming bemerkte auf einer Bakterienplatte einen Schimmelpilz. Rund um den Pilz war der Nährboden frei von Bakterien. Welchen Schluss zog er?',
    'Der Pilz gibt einen Stoff ab, der das Wachstum der Bakterien hemmt',
    [
      'Die Bakterien waren in den Pilz hineingewandert',
      'Der Pilz hatte alle Nährstoffe rund um sich schneller verbraucht',
      'Der Pilz war selbst ein Bakterium',
    ],
    'Der bakterienfreie Hof rund um den Pilz zeigt, dass sich in dessen Umgebung etwas Hemmendes ausbreitet. Daraus entwickelte sich die Antibiotika-Forschung.',
    'Aus einer sorgfältigen Beobachtung kann ein Forscher eine Vermutung ableiten. Danach prüft er sie in Versuchen und überprüft das Ergebnis immer wieder.',
  ),
  bb.multi(
    'bedingungen',
    'Welche Bedingungen fördern die schnelle Vermehrung der meisten Bakterien? Wähle alle richtigen Antworten.',
    ['Wärme', 'Feuchtigkeit', 'Ein Angebot an Nährstoffen'],
    ['Trockenheit', 'Gefrierschranktemperatur'],
    'Bakterien wachsen bevorzugt dort, wo es warm und feucht ist und Nahrung vorhanden ist. Trockenheit und Kälte bremsen ihr Wachstum stark.',
    'Jedes Lebewesen braucht bestimmte Bedingungen zum Wachsen. Bei Bakterien sind sie an vielen Orten erfüllt, deshalb sind sie fast überall zu finden.',
  ),
  bb.classify(
    'tierzelle',
    'Bakterienzelle oder Tierzelle? Ordne jeden Bauteil der Zelle zu, in der er vorkommt.',
    ['Bakterienzelle', 'Tierzelle'],
    [
      ['Zellwand außen um die Zelle', 0],
      ['Erbsubstanz frei im Zellplasma, kein Zellkern', 0],
      ['Zellkern mit Kernhülle', 1],
      ['Mitochondrien als Kraftwerke der Zelle', 1],
    ],
    'Bakterienzellen haben eine feste Zellwand und keinen Zellkern. Tierzellen besitzen Zellkern und Mitochondrien, aber keine Zellwand.',
    'Aus dem Vergleich von Zellen lässt sich viel über ihre Verwandtschaft und Entwicklung lernen. Bakterien gehören zu den ältesten Lebensformen der Erde.',
  ),
  bb.cloze(
    'erbsubstanz-luecke',
    'Ergänze den fehlenden Begriff.',
    'Bei Bakterien liegt die Erbsubstanz frei im Zellplasma. Ein echter ___ fehlt.',
    [['Zellkern', 'Kern']],
    'Ohne diese Abgrenzung nennt man die Zellen Prokaryoten.',
    'In der Bakterienzelle sind Erbsubstanz und Stoffwechselvorgänge nicht durch eine Hülle getrennt. Das macht sie einfacher gebaut als andere Zellen.',
  ),
  bb.text(
    'mittelwert-kolonien',
    'Vier Luftfangplatten zeigen nach einigen Tagen 10, 14, 6 und 18 Kolonien. Berechne den Mittelwert der Koloniezahl.',
    ['12', '12 Kolonien'],
    '12',
    'Man addiert alle Werte und teilt durch die Anzahl der Platten: (10 + 14 + 6 + 18) : 4 = 48 : 4 = 12.',
    'Weil sich einzelne Platten stark unterscheiden können, bildet man aus mehreren den Mittelwert. Das macht die Auswertung zuverlässiger.',
  ),
  bb.mc(
    'joghurt-versuch',
    'Für einen Versuch wird Milch mit einem Löffel Joghurt vermischt und einen Tag lang warm gestellt. Was beobachtet man danach?',
    'Die Milch ist dicker geworden und schmeckt sauer',
    [
      'Die Milch ist klar und süßer geworden',
      'Die Milch hat sich zu Eis verfestigt',
      'Die Milch ist unverändert geblieben',
    ],
    'Die Milchsäurebakterien im Joghurt vermehren sich in der warmen Milch und bilden Milchsäure. Diese lässt das Eiweiß der Milch gerinnen.',
    'Bei der Joghurtherstellung nutzt man gezielt Bakterien für die Lebensmittelverarbeitung. Der Ansatz zeigt, wie Bakterienstoffwechsel Lebensmittel verändert.',
  ),
)

// ═══ LB1 · Viren – Bau, Vermehrung und Bedeutung (leeres Thema, neu gebaut) ═══

const vi = bank('viren', 'Wikipedia: Viren', 'https://de.wikipedia.org/wiki/Viren')

const VIREN = gen(
  vi.img(
    'img-bau',
    'Beschrifte das Virus: Wie heißen die Bauteile an den markierten Nummern?',
    VIRUS_ASSET,
    ['erb', 'huelle', 'kapsid'],
    ['Zellkern', 'Zellwand'],
    'Ein Virus besteht aus nur wenigen Bauteilen. Im Inneren liegt der Bauplan, nach außen folgen eine Schutzschicht aus Eiweiß und bei manchen Viren eine weitere Außenhaut.',
    'Viren sind keine Zellen. Sie besitzen weder Zellplasma noch Zellorganellen und sind sehr viel kleiner als Bakterien.',
    'Ziehe die Bezeichnungen auf die Nummern im Bild.',
  ),
  vi.img(
    'img-schutz',
    'Beschrifte nur die beiden äußeren Schichten des Virus. Wie heißen sie?',
    VIRUS_ASSET,
    ['huelle', 'kapsid'],
    ['Zellwand', 'Geißel', 'Kapsel'],
    'Die äußerste Schicht ist die Außenhaut, die manche Viren aus der Wirtszelle mitnehmen. Darunter liegt die Eiweißhülle, die die Erbsubstanz schützt.',
    'Mit diesen Hüllen dockt das Virus an Wirtszellen an. Viren ohne Außenhaut nennt man unbehüllt.',
    'Ziehe die Bezeichnungen auf die Nummern im Bild.',
  ),
  vi.sort(
    'vermehrung',
    'So vermehrt sich ein Virus in einer Wirtszelle. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Das Virus heftet sich an eine Wirtszelle',
      'Das Virus bringt seine Erbsubstanz in die Zelle',
      'Die Zelle stellt nach dem Bauplan des Virus neue Virusteile her',
      'Aus den Teilen werden neue Viren zusammengebaut',
      'Die neuen Viren verlassen die Zelle und befallen weitere Zellen',
    ],
    'Das Virus selbst kann nichts herstellen, die Wirtszelle erledigt die Arbeit nach seinem Bauplan. Die freigesetzten Viren suchen sich dann neue Zellen.',
    'Weil Viren keinen eigenen Stoffwechsel besitzen, brauchen sie lebende Zellen. Die befallene Zelle wird dabei oft geschädigt.',
  ),
  vi.mc(
    'antibiotika',
    'Gegen eine Erkältung durch Viren verschreibt man meist keine Antibiotika. Warum?',
    'Viren haben keinen Stoffwechsel, den Antibiotika stören',
    [
      'Viren sind zu groß für Antibiotika im Körper',
      'Antibiotika wirken nur bei Pilzerkrankungen',
      'Erkältungen werden nie von Erregern ausgelöst',
    ],
    'Antibiotika greifen an Bauteilen oder Vorgängen an, die nur Bakterien besitzen. Viren bringen diese Angriffspunkte nicht mit.',
    'Ein unnötiger Einsatz von Antibiotika fördert die Entstehung widerstandsfähiger Bakterien. Deshalb nimmt man sie nur nach ärztlicher Verordnung.',
  ),
  vi.classify(
    'krankheiten',
    'Viren oder Bakterien? Ordne jede Krankheit der Gruppe von Erregern zu, die sie meistens auslöst.',
    ['Erreger ist ein Virus', 'Erreger ist ein Bakterium'],
    [
      ['Grippe', 0],
      ['Wundstarrkrampf (Tetanus)', 1],
      ['Windpocken', 0],
      ['Scharlach', 1],
    ],
    'Grippe und Windpocken sind Viruserkrankungen, Tetanus und Scharlach werden von Bakterien verursacht. Deshalb behandelt man sie unterschiedlich.',
    'Viele bekannte Krankheiten gehen auf Viren zurück. Gegen manche von ihnen gibt es Schutzimpfungen.',
  ),
  vi.cause(
    'wirtszelle',
    'Was geschieht bei einem Virusbefall? Ordne jedem Vorgang die Folge zu. Eine Folge bleibt übrig.',
    [
      ['Ein Virus dringt in eine Zelle ein', 'Die Zelle liest den Bauplan des Virus ab'],
      ['Die Zelle baut neue Virusteile', 'Eigene Aufgaben der Zelle werden vernachlässigt'],
      ['Viele neue Viren verlassen die Zelle', 'Benachbarte Zellen werden befallen'],
    ],
    ['Die Zelle teilt sich in zwei gesunde Zellen'],
    'Die Zelle wird vom Virus umgestellt und arbeitet für dessen Vermehrung. Dadurch kann sie am Ende geschädigt werden oder absterben.',
    'Aus dem Befall einzelner Zellen kann eine Erkrankung des ganzen Körpers werden. Die Abwehr bekämpft die befallenen Zellen und die freien Viren.',
  ),
  vi.text(
    'rechnen-groesse',
    'Ein Virus ist etwa 100 nm breit. Wie viele solcher Viren passen nebeneinander auf eine Strecke von 1 µm? (1 µm = 1000 nm)',
    ['10', '10 Viren'],
    '10',
    'Man teilt 1000 nm durch 100 nm und erhält 10.',
    'Bei Viren rechnet man in Nanometern. Ein Nanometer ist ein tausendstel Mikrometer.',
  ),
  vi.text(
    'wirt',
    'Wie nennt man die Zelle oder den Organismus, in dem sich ein Virus vermehrt?',
    ['Wirt', 'Wirtszelle', 'Wirtsorganismus'],
    'Wirt',
    'Das Virus nutzt dessen Stoffwechsel für die eigene Vermehrung. Ohne diesen Partner bleibt es unverändert und vermehrt sich nicht.',
    'Verschiedene Viren befallen verschiedene Wirte, zum Beispiel Menschen, Tiere, Pflanzen oder Bakterien. Jedes Virus erkennt nur bestimmte Zellen.',
  ),
  vi.multi(
    'aussagen',
    'Welche Aussagen über Viren stimmen? Wähle alle richtigen Antworten.',
    [
      'Sie bestehen aus Erbsubstanz und Eiweißhülle',
      'Sie vermehren sich in lebenden Wirtszellen',
      'Sie haben keinen eigenen Stoffwechsel',
    ],
    ['Sie teilen sich selbstständig wie Bakterien', 'Sie besitzen einen echten Zellkern', 'Sie sind meist größer als Bakterien'],
    'Viren sind winzige Partikel mit einfachem Aufbau. Sie zeigen nur außerhalb einer Zelle keine Lebensvorgänge.',
    'Fachleute diskutieren, ob man Viren als lebendig bezeichnen soll. Sie sind winzige Partikel mit sehr einfachem Aufbau.',
  ),
  vi.cloze(
    'kapsid-luecke',
    'Ergänze den Fachbegriff.',
    'Die Hülle aus Eiweiß, die die Erbsubstanz eines Virus umgibt, heißt ___.',
    [['Kapsid', 'Proteinhülle', 'Eiweißhülle', 'Proteinkapsel']],
    'Das Kapsid schützt die Erbsubstanz und hilft beim Andocken an die Wirtszelle.',
    'Bei behüllten Viren kommt außen noch eine weitere Schicht hinzu. Sie stammt oft aus der Zellmembran der Wirtszelle.',
  ),
  vi.mc(
    'impfstoff',
    'Ein Impfstoff enthält oft abgeschwächte oder abgetötete Viren oder nur Bruchstücke davon. Wozu dient das?',
    'Der Körper lernt den Erreger kennen, ohne schwer zu erkranken',
    [
      'Die Viren sollen den Körper dauerhaft besiedeln',
      'Die Viren sollen Bakterien im Darm ersetzen',
      'Die Viren verändern die Haut des Geimpften',
    ],
    'Die Abwehr bildet gegen den ungefährlichen Impfstoff Schutzstoffe. Trifft sie später auf den echten Erreger, reagiert sie sofort.',
    'Auf diese Weise nutzt man das Wissen über Viren für die Gesundheit. Impfstoffe gegen Masern oder Kinderlähmung haben viele Erkrankungen verhindert.',
  ),
  vi.cause(
    'uebertragung',
    'Wie werden diese Viruskrankheiten übertragen? Ordne zu. Ein Übertragungsweg bleibt übrig.',
    [
      ['Grippe', 'Tröpfchen beim Husten und Niesen'],
      ['Tollwut', 'Biss eines erkrankten Tieres'],
      ['Frühsommer-Meningoenzephalitis (FSME)', 'Stich einer infizierten Zecke'],
    ],
    ['Trinken von sauberem Leitungswasser'],
    'Jede Viruskrankheit hat typische Übertragungswege. Wer sie kennt, kann sich gezielt schützen, etwa durch Abstand, Impfung oder Zeckenschutz.',
    'Die meisten Viren gelangen über Atemluft, Körperkontakt, Blut oder Tiere in den Körper. Schutzmaßnahmen richten sich nach dem Übertragungsweg.',
  ),
  vi.text(
    'phagen',
    'Wie heißen Viren, die Bakterien als Wirtszellen befallen?',
    ['Bakteriophagen', 'Phagen', 'Bakteriophage'],
    'Bakteriophagen',
    'Diese Viren heften sich an Bakterien und bringen ihre Erbsubstanz hinein. In der Medizin erforscht man, ob man sie gegen bestimmte Bakterien nutzen kann.',
    'Auch Bakterien haben also Feinde, die kleiner sind als sie selbst. Das zeigt, wie vielfältig die Welt der Mikroorganismen ist.',
  ),
  vi.classify(
    'lebewesen',
    'Zeigt ein Virus dieses Merkmal des Lebens? Ordne zu.',
    ['Virus zeigt es', 'Virus zeigt es nicht'],
    [
      ['Besitzt Erbsubstanz', 0],
      ['Hat einen eigenen Stoffwechsel', 1],
      ['Wächst durch Zellteilung', 1],
      ['Vermehrt sich in Wirtszellen', 0],
    ],
    'Viren tragen einen Bauplan in sich und vermehren sich, aber nur mithilfe einer Wirtszelle. Einen Stoffwechsel haben sie nicht.',
    'Merkmale des Lebens treten bei Lebewesen gemeinsam auf. Viren erfüllen nur einen Teil davon, deshalb nehmen sie eine Sonderstellung ein.',
  ),
  vi.mc(
    'mikroskop',
    'Bakterien kann man im Lichtmikroskop sehen, Viren meist nicht. Was ist der Grund?',
    'Viren sind noch viel kleiner als Bakterien',
    [
      'Viren sind durchsichtig und enthalten Wasser',
      'Viren bewegen sich im Mikroskop zu schnell',
      'Viren leben nur im Dunkeln',
    ],
    'Viren messen oft nur einige Zehntel Mikrometer. Man braucht ein Elektronenmikroskop, um sie zu sehen.',
    'Das Auflösungsvermögen eines Lichtmikroskops hat eine Grenze, die von der Wellenlänge des Lichts abhängt. Für feinere Einzelheiten nutzt man ein Elektronenmikroskop.',
  ),
)

// ═══ LB1 · Hygiene und Infektionsschutz ══════════════════════════════════════

const hy = bank('hyg', 'Wikipedia: Hygiene', 'https://de.wikipedia.org/wiki/Hygiene')

const HYGIENE = gen(
  hy.sort(
    'haendewaschen',
    'So wäscht man sich die Hände richtig. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Hände unter fließendem Wasser nass machen',
      'Seife auf Handflächen, Handrücken und zwischen den Fingern verteilen',
      'Die Hände etwa 20 bis 30 Sekunden einseifen und reiben',
      'Seife unter fließendem Wasser abspülen',
      'Hände gründlich abtrocknen',
    ],
    'Erst durch Reibung mit Seife lösen sich Schmutz und Keime von der Haut. Feuchte Hände halten Keime länger fest, deshalb trocknet man sie gut ab.',
    'Händewaschen ist eine der einfachsten Maßnahmen gegen Infektionen. Es sollte vor dem Essen, nach der Toilette und nach dem Heimkommen geschehen.',
  ),
  hy.stopRead(
    'haendewaschen-zeit',
    'Beim Händewaschen reicht kurzes Abspülen nicht aus. Die Einseifzeit sollte lang genug sein, damit die Seife wirken kann. Zeiten misst man mit der Stoppuhr.',
    {
      question: 'Lena stoppt, wie lange sie sich die Hände einseift. Lies die Zeit an der Stoppuhr ab.',
      value: 24.6,
      solution: 'Die Zeit beträgt 24,6 s.',
      explanation: 'Der Sekundenzeiger zeigt 24,6 s an. Diese Dauer liegt im empfohlenen Bereich von 20 bis 30 Sekunden.',
    },
  ),
  hy.classify(
    'lebensmittel',
    'Schützt das vor Lebensmittelinfektionen oder erhöht es das Risiko? Ordne jedes Verhalten zu.',
    ['Schützt vor Infektionen', 'Erhöht das Risiko'],
    [
      ['Rohes Geflügel auf einem eigenen Brett schneiden und das Brett danach heiß abwaschen', 0],
      ['Aufgetautes Hackfleisch stundenlang bei Zimmertemperatur liegen lassen', 1],
      ['Fleisch im Kern gut durchgaren', 0],
      ['Mit demselben Messer erst rohes Fleisch und dann den Salat schneiden', 1],
    ],
    'Gründliches Erhitzen tötet viele Keime ab. Warme Lagerung und das Übertragen von Keimen auf Lebensmittel, die roh gegessen werden, fördern Erkrankungen.',
    'In rohem Fleisch, Eiern und Fisch können Krankheitserreger vorkommen. Beim Kochen und Aufbewahren muss man deshalb sauber arbeiten.',
  ),
  hy.cause(
    'massnahmen',
    'Welche Wirkung hat jede Schutzmaßnahme? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Lebensmittel im Kühlschrank lagern', 'Keime vermehren sich nur sehr langsam'],
      ['Speisen im Kern durcherhitzen', 'Die meisten Keime werden abgetötet'],
      ['Hände nach der Toilette waschen', 'Erreger werden nicht auf Gegenstände und Speisen übertragen'],
    ],
    ['Keime verwandeln sich in nützliche Bakterien'],
    'Jede Maßnahme unterbricht einen Weg, auf dem Erreger sich vermehren oder weitergegeben werden. Zusammen bilden sie einen wirksamen Schutz.',
    'Schutzmaßnahmen im Alltag sind meist einfach. Jede wirkt an einer anderen Stelle, an der Keime sich vermehren oder weitergegeben werden.',
  ),
  hy.mc(
    'ellenbeuge',
    'Beim Husten hält man sich nicht die Hand, sondern die Armbeuge vor Mund und Nase. Warum ist das günstiger?',
    'Erreger gelangen nicht auf die Hände und Gegenstände',
    [
      'Die Armbeuge tötet alle Viren auf der Haut ab',
      'Beim Husten verlieren die Atemwege sonst Sauerstoff',
      'Der Husten klingt dadurch sofort ab',
    ],
    'Die Hände berühren ständig Gegenstände und andere Personen. Mit der Armbeuge fängt man die Tröpfchen ab und verteilt sie nicht weiter.',
    'Viele Atemwegsinfektionen gehen auf Tröpfchen zurück, die beim Husten und Niesen in die Luft gelangen. Abstand und Armbeuge verringern die Ansteckung.',
  ),
  hy.match(
    'wege',
    'Wie werden Krankheitserreger übertragen? Ordne jeden Übertragungsweg dem passenden Beispiel zu. Ein Beispiel passt zu keinem Weg.',
    ['Tröpfcheninfektion', 'Schmierinfektion', 'Lebensmittelinfektion', 'Übertragung durch Tiere'],
    [
      'Ein Erkrankter niest in einem engen Raum',
      'Erreger gelangen von der Türklinke über die Hände zum Mund',
      'Salmonellen in rohen Eiern vermehren sich im Eisalat',
      'Eine Zecke saugt Blut und gibt dabei Erreger ab',
    ],
    'Erreger entstehen allein durch Kälte',
    'Die Namen der Übertragungswege beschreiben, wie die Erreger zum Menschen kommen. Man schützt sich je nach Weg verschieden.',
    'Die Namen beschreiben, auf welchem Weg Erreger zum Menschen gelangen. Wer den Weg kennt, kann gezielt vorbeugen.',
  ),
  hy.text(
    'inkubation',
    'Nach einer Ansteckung am Montag treten die ersten Krankheitszeichen am Freitag auf. Wie viele Tage liegen zwischen Ansteckung und Beginn der Krankheitszeichen?',
    ['4', '4 Tage', 'vier'],
    '4',
    'Von Montag bis Freitag zählt man vier Tage. Diese Spanne zwischen Ansteckung und ersten Anzeichen nennt man Inkubationszeit.',
    'In dieser Zeit vermehren sich die Erreger im Körper, ohne dass man etwas merkt. Manche Krankheiten sind schon vor den ersten Anzeichen ansteckend.',
  ),
  hy.text(
    'infektion',
    'Wie heißt das Eindringen von Krankheitserregern in den Körper mit anschließender Vermehrung?',
    ['Infektion', 'Ansteckung'],
    'Infektion',
    'Nicht jede Infektion führt zu einer Krankheit, weil die Abwehr des Körpers viele Erreger rechtzeitig beseitigt. Gelingt das nicht, treten Krankheitszeichen auf.',
    'Der Weg vom Erreger zur Erkrankung hängt von der Menge der Keime und der Stärke der Abwehr ab. Hygiene verringert das Risiko.',
  ),
  hy.multi(
    'alltag',
    'Was schützt im Alltag vor Infektionen? Wähle alle richtigen Antworten.',
    [
      'Impfungen auf dem aktuellen Stand halten',
      'Vor dem Essen die Hände waschen',
      'Leicht verderbliche Speisen kühl lagern',
    ],
    ['Verschimmeltes Brot nur abschneiden und weiteressen', 'Zahnbürsten mit Geschwistern teilen', 'Offene Wunden nie abdecken'],
    'Impfung, Händewaschen und Kühlung verhindern Infektionen auf verschiedene Weise. Verschimmelte Speisen, geteilte Zahnbürsten und ungeschützte Wunden bergen dagegen Risiken.',
    'Gesund bleiben heißt, Gelegenheiten für Erreger gering zu halten. Das gilt im Haushalt genauso wie in Schule und Freizeit.',
  ),
  hy.text(
    'keimzahl',
    'Salmonellen verdoppeln sich bei Zimmertemperatur etwa alle 30 Minuten. In einem Eisalat sind zu Beginn 100 Keime. Wie viele Keime sind es nach 2 Stunden?',
    ['1600', '1 600', '1600 Keime'],
    '1600',
    'In 2 Stunden sind 4 Verdopplungen: 100, 200, 400, 800, 1600.',
    'Schon bei kleinen Mengen steigt die Keimzahl in warmen Speisen rasch an. Deshalb gehört Eisalat und Ähnliches nach dem Essen gleich in den Kühlschrank.',
  ),
  hy.sort(
    'infektionskette',
    'So kann sich eine Atemwegsinfektion ausbreiten. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Ein erkrankter Mensch niest',
      'Erregerhaltige Tröpfchen schweben in der Luft',
      'Ein gesunder Mensch atmet die Tröpfchen ein',
      'Die Erreger vermehren sich in den Atemwegen',
      'Es treten Krankheitszeichen auf',
    ],
    'Eine Infektionskette besteht aus mehreren Gliedern. Wird eines unterbrochen, kommt es nicht zur Ansteckung.',
    'Maßnahmen wie Abstand, Lüften oder Masken wirken am Übertragungsweg. Impfung und Abwehr wirken beim Empfänger.',
  ),
  hy.mc(
    'seife',
    'Warum reinigt Händewaschen mit Seife besser als Abspülen mit Wasser allein?',
    'Seife löst Fett und Schmutz, an denen Keime haften',
    [
      'Seife tötet auf der Haut jeden einzelnen Keim sofort ab',
      'Wasser allein macht die Haut klebrig und zieht Keime an',
      'Seife färbt die Keime ein, damit man sie sieht',
    ],
    'Auf der Haut sitzen Keime meist in einem feinen Fettfilm. Seife bindet diesen und wird samt Schmutz abgespült.',
    'Die Reibung beim Einseifen unterstützt das Ablösen zusätzlich. Desinfektionsmittel sind im Alltag meist nicht nötig, Wasser und Seife genügen.',
  ),
  hy.mc(
    'tetanus',
    'Beim Spielen im Garten schürft sich ein Kind das Knie an der Erde auf. Gegen welche Impfung sollte es vorher geschützt sein?',
    'Wundstarrkrampf',
    ['Windpocken', 'Virusgrippe', 'Kinderlähmung'],
    'Tetanuserreger leben im Erdboden und gelangen über Verletzungen in den Körper. Die Impfung wird regelmäßig aufgefrischt.',
    'Schutzimpfungen gegen Erreger, die man im Alltag aufnehmen kann, gehören zum Infektionsschutz. Verletzungen reinigt man außerdem sofort.',
  ),
  hy.text(
    'desinfektion',
    'Wie heißen Mittel, mit denen man Keime auf Flächen oder Haut abtötet oder unschädlich macht?',
    ['Desinfektionsmittel', 'Desinfektion', 'Desinfizierungsmittel'],
    'Desinfektionsmittel',
    'Sie werden gezielt dort eingesetzt, wo Keime besonders gefährlich sind, zum Beispiel im Krankenhaus. Im Alltag reichen Wasser und Seife meistens aus.',
    'Zu häufiger Einsatz ist nicht nötig und kann die natürliche Hautflora stören. Man verwendet sie vor allem bei Verletzungen und in medizinischen Einrichtungen.',
  ),
)

// ═══ LB2 · Blutkreislauf – Überblick (Blut) ══════════════════════════════════

const bl = bank('blut', 'Wikipedia: Blut', 'https://de.wikipedia.org/wiki/Blut')

const BLUT = gen(
  bl.match(
    'bestandteile',
    'Welche Aufgabe hat welcher Bestandteil des Blutes? Eine Aufgabe passt zu keinem der vier.',
    ['Rote Blutzellen', 'Weiße Blutzellen', 'Blutplättchen', 'Blutplasma'],
    [
      'Transportieren Sauerstoff von der Lunge zu den Organen',
      'Bekämpfen Krankheitserreger',
      'Verschließen Verletzungen durch Verklumpen',
      'Transportiert gelöste Nährstoffe, Wärme und Botenstoffe',
    ],
    'Verdaut Nährstoffe im Dünndarm',
    'Jeder Blutbestandteil hat eine eigene Aufgabe. Zusammen sorgen sie für Transport, Abwehr und Wundverschluss.',
    'Blut besteht aus einem flüssigen und einem festen Anteil. Zu den festen Bestandteilen zählen drei Arten von Zellen und Zellbruchstücken.',
  ),
  bl.text(
    'plasma-liter',
    'Ein Mensch hat etwa 5 Liter Blut. Davon sind rund 55 Prozent flüssiges Blutplasma. Wie viele Liter Plasma sind das? (Dezimalzahl)',
    ['2,75', '2.75', '2,75 l', '2,75 Liter'],
    '2,75',
    '55 Prozent von 5 Litern sind 5 · 0,55 = 2,75 Liter.',
    'Der flüssige Anteil des Blutes überwiegt. Den Rest bilden die Blutzellen, die man bei einer Blutprobe nach unten absinken sieht.',
  ),
  bl.cause(
    'reaktion',
    'Wie reagiert das Blut in dieser Lage? Ordne jeder Situation die Folge zu. Eine Folge bleibt übrig.',
    [
      ['Eine Wunde blutet', 'Blutplättchen verklumpen und verschließen die Wunde'],
      ['Krankheitserreger gelangen ins Blut', 'Weiße Blutzellen bekämpfen sie'],
      ['Man hält sich lange in großer Höhe auf', 'Der Körper bildet mehr rote Blutzellen'],
    ],
    ['Das Blut verdampft über die Haut'],
    'Blutplättchen sorgen für den Wundverschluss, weiße Blutzellen für die Abwehr. In der Höhe ist weniger Sauerstoff in der Luft, daher bildet der Körper mehr Sauerstoffträger.',
    'Das Blut passt sich den Bedürfnissen des Körpers an. Neue Blutzellen entstehen ständig im Knochenmark.',
  ),
  bl.text(
    'haemoglobin',
    'Wie heißt der rote Blutfarbstoff, der in den roten Blutzellen Sauerstoff bindet?',
    ['Hämoglobin', 'Haemoglobin', 'Hämoglobin (Hb)'],
    'Hämoglobin',
    'Der Farbstoff enthält Eisen. In der Lunge nimmt er Sauerstoff auf, in den Organen gibt er ihn wieder ab.',
    'Je mehr Sauerstoff gebunden ist, desto heller rot erscheint das Blut. Ohne ausreichend Eisen in der Nahrung kann der Körper davon zu wenig bilden.',
  ),
  bl.mc(
    'kernlos',
    'Reife rote Blutzellen besitzen keinen Zellkern. Welchen Vorteil bringt das?',
    'Mehr Platz für den Blutfarbstoff und Sauerstoff',
    [
      'Die Zellen können sich dadurch ständig teilen',
      'Die Zellen werden dadurch größer als ein Kapillarquerschnitt',
      'Die Zellen können sich selbst Nahrung beschaffen',
    ],
    'Die Zellen sind klein und flach und passen auch durch engste Gefäße. Im Inneren liegt vor allem Farbstoff.',
    'Ihre Form mit der Delle in der Mitte vergrößert die Oberfläche. Dadurch nehmen sie Sauerstoff leicht auf und geben ihn leicht wieder ab.',
  ),
  bl.text(
    'verhaeltnis',
    'In einem Mikroliter Blut sind in dieser Aufgabe 5 Millionen rote und 5000 weiße Blutzellen. Wie viele rote Blutzellen kommen auf eine weiße?',
    ['1000', '1 000', '1000 rote'],
    '1000',
    'Man teilt 5 000 000 durch 5000 und erhält 1000.',
    'Rote Blutzellen sind die zahlreichste Zellart im Blut. Weiße Blutzellen kommen viel seltener vor, sind aber für die Abwehr entscheidend.',
  ),
  bl.sort(
    'gerinnung',
    'So verschließt sich eine kleine Wunde. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Ein Blutgefäß wird verletzt und es blutet',
      'Blutplättchen lagern sich an der Wunde an und verklumpen',
      'Ein Netz aus Fasern fängt Blutzellen ein',
      'Es bildet sich ein fester Wundverschluss (Schorf)',
      'Darunter heilt die Haut zu',
    ],
    'Der Wundverschluss schützt vor weiterem Blutverlust und vor eindringenden Keimen. Die Gerinnung läuft in mehreren Schritten ab.',
    'Bei Menschen mit einer Gerinnungsstörung bluten schon kleine Verletzungen lange. Deshalb ist die Blutgerinnung lebenswichtig.',
  ),
  bl.multi(
    'aufgaben',
    'Welche Aufgaben erfüllt das Blut im Körper? Wähle alle richtigen Antworten.',
    [
      'Transport von Sauerstoff und Kohlenstoffdioxid',
      'Transport von Nährstoffen',
      'Verteilung von Wärme',
      'Abwehr von Krankheitserregern',
    ],
    ['Speicherung von Fettreserven', 'Verdauung der Nahrung'],
    'Das Blut verbindet alle Organe miteinander. Es ist zugleich Transportmittel, Wärmeverteiler und Teil der Abwehr.',
    'Das Blut fließt in einem geschlossenen Kreislauf durch alle Organe. Dadurch erreicht es jeden Körperteil.',
  ),
  bl.text(
    'knochenmark',
    'In welchem Gewebe im Inneren der Knochen werden die Blutzellen gebildet?',
    ['Knochenmark', 'rotes Knochenmark', 'rotes Knochenmark der Knochen'],
    'Knochenmark',
    'Dieses weiche Gewebe liegt in den Hohlräumen vieler Knochen. Es bildet täglich Milliarden neuer Zellen.',
    'Rote Blutzellen leben nur etwa vier Monate und müssen ständig ersetzt werden. Bei einer Blutspende füllt der Körper die verlorenen Zellen daher bald wieder auf.',
  ),
  bl.match(
    'zellformen',
    'Wie sehen die Blutzellen unter dem Mikroskop aus? Ordne jedem Zelltyp seine Beschreibung zu. Eine Beschreibung passt zu keinem.',
    ['Rote Blutzellen', 'Weiße Blutzellen', 'Blutplättchen'],
    [
      'Flache, in der Mitte eingedellte Scheiben ohne Zellkern',
      'Größere Zellen mit Zellkern, die ihre Form verändern können',
      'Winzige Zellbruchstücke',
    ],
    'Lange Fäden mit Geißeln',
    'Die Gestalt der Blutzellen passt zu ihrer Aufgabe. Die scheibenförmigen Zellen sind gute Gasträger, die beweglichen Zellen können Erreger umfließen.',
    'Im Blutausstrich lassen sich die Zelltypen anhand ihrer Gestalt unterscheiden. Dazu färbt man die Zellen an.',
  ),
  bl.mc(
    'absetzen',
    'Eine Blutprobe wird mit einem Gerinnungshemmer versetzt und steht eine Weile. Was beobachtet man?',
    'Die Blutzellen sinken ab, das gelbliche Plasma bleibt oben',
    [
      'Das Plasma sinkt ab und die Blutzellen schwimmen oben',
      'Alle Bestandteile bleiben gleichmäßig vermischt',
      'Das Blut wird sofort fest und zerfällt zu Pulver',
    ],
    'Blutzellen sind etwas schwerer als Plasma und sammeln sich unten an. Das Plasma ist eine klare, gelbliche Flüssigkeit.',
    'Man kann die Bestandteile des Blutes auch schneller trennen, wenn man die Probe in einer Zentrifuge dreht. Das nutzt man im Labor.',
  ),
  bl.cloze(
    'zusammensetzung-luecke',
    'Ergänze den Fachbegriff.',
    'Blut besteht aus einer Flüssigkeit, dem ___, und aus den darin schwimmenden Blutzellen.',
    [['Blutplasma', 'Plasma']],
    'Die Flüssigkeit macht gut die Hälfte des Blutvolumens aus.',
    'In ihr sind Wasser, Nährstoffe, Salze und Eiweiße gelöst. Sie bringt diese Stoffe zu den Zellen des Körpers.',
  ),
  bl.cause(
    'mangel',
    'Welche Folge hat der Mangel an einem Blutbestandteil? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Zu wenige rote Blutzellen', 'Blutarmut mit Müdigkeit und Blässe'],
      ['Zu wenige Blutplättchen', 'Wunden bluten lange'],
      ['Zu wenige weiße Blutzellen', 'Der Körper erkrankt leichter an Infektionen'],
    ],
    ['Das Blut wird zu zähflüssig und gerinnt sofort'],
    'Fehlt ein Bestandteil, fällt seine Aufgabe aus. Das merkt man zuerst an typischen Beschwerden.',
    'Bei einer Blutuntersuchung zählt man die Zellen und bestimmt den Gehalt an Blutfarbstoff. So lassen sich Mängel feststellen.',
  ),
  bl.text(
    'blutmenge',
    'Etwa wie viele Liter Blut hat ein Erwachsener im Körper? Gib eine ganze Zahl an (gerundet).',
    ['5', '6', '5 bis 6', '5-6', '5 Liter', '6 Liter'],
    'etwa 5 bis 6 Liter',
    'Ein erwachsener Mensch hat etwa 5 bis 6 Liter Blut. Bei Kindern ist die Menge entsprechend kleiner.',
    'Bei einer Blutspende entnimmt man etwa einen halben Liter. Das kann der Körper ohne Probleme ausgleichen.',
  ),
  bl.classify(
    'transport',
    'Was transportiert welcher Teil des Blutes? Ordne jeden Stoff dem Bestandteil zu.',
    ['Rote Blutzellen', 'Blutplasma'],
    [
      ['Sauerstoff, gebunden an den Blutfarbstoff', 0],
      ['Gelöste Nährstoffe wie Traubenzucker', 1],
      ['Wärme aus dem Körperinneren', 1],
      ['Der größte Teil des Sauerstoffs im Blut', 0],
    ],
    'Sauerstoff wird fast vollständig an die roten Blutzellen gebunden. Nährstoffe und Wärme verteilt das flüssige Plasma.',
    'Die Aufgabenteilung im Blut macht den Transport sehr wirksam. Kohlenstoffdioxid dagegen wird hauptsächlich im Plasma gelöst zur Lunge gebracht.',
  ),
)

// ═══ LB2 · Herz und Gefäße ═══════════════════════════════════════════════════

const he = bank('herz', 'Wikipedia: Herz', 'https://de.wikipedia.org/wiki/Herz')

const HERZ = gen(
  he.img(
    'img-kammern',
    'Das Herz ist von vorn gezeichnet, die rechte Körperseite liegt im Bild links. Beschrifte die vier Hohlräume an den markierten Nummern.',
    HEART_ASSET,
    ['rv', 'lv', 'kl', 'kr'],
    ['Zwerchfell', 'Herzbeutel'],
    'Das Herz hat vier Hohlräume. Zwei kleinere sammeln das Blut und zwei kräftigere pumpen es weiter. Jede Herzhälfte hat jeweils einen davon.',
    'Die Herzhälften sind durch eine Scheidewand getrennt. Auf diese Weise vermischt sich sauerstoffreiches mit sauerstoffarmem Blut nicht.',
  ),
  he.img(
    'img-gefaesse',
    'Das Herz ist von vorn gezeichnet. Beschrifte die großen Blutgefäße an den markierten Nummern.',
    HEART_ASSET,
    ['ohv', 'aorta', 'la', 'lvene'],
    ['Halsschlagader', 'Pfortader'],
    'Zwei Gefäße führen vom Herzen weg, zwei bringen Blut zum Herzen hin. Die roten und blauen Farben im Bild zeigen den Sauerstoffgehalt des Blutes.',
    'Das Blut verlässt das Herz in Arterien und kehrt in Venen zurück. Eines der großen Gefäße führt zur Lunge, ein anderes versorgt den Körper.',
  ),
  he.img(
    'img-klappen',
    'Das Herz ist von vorn gezeichnet. Wie heißen die vier markierten Klappen?',
    HEART_ASSET,
    ['segrechts', 'taschenla', 'seglinks', 'taschenao'],
    ['Venenklappe', 'Herzbeutelklappe'],
    'Zwischen Vorhöfen und Kammern liegen Klappen mit segelartigen Zipfeln. Am Ausgang der Kammern sitzen Klappen, die wie Taschen gebaut sind.',
    'Klappen arbeiten wie Ventile. Sie öffnen sich, wenn das Blut in Richtung Ausgang drückt, und schließen sich bei Rückstrom.',
  ),
  he.sort(
    'lungenkreislauf',
    'Das Blut fließt vom Herzen zur Lunge und zurück. Bringe die Stationen in die richtige Reihenfolge.',
    [
      'Rechte Herzkammer',
      'Lungenarterie',
      'Kapillaren der Lunge',
      'Lungenvene',
      'Linker Vorhof',
    ],
    'In den Lungenkapillaren nimmt das Blut Sauerstoff auf und gibt Kohlenstoffdioxid ab. Danach kehrt es sauerstoffreich zum Herzen zurück.',
    'Der Lungenkreislauf ist der kurze Weg des Blutes. Er beginnt in der einen Herzhälfte und endet in der anderen.',
  ),
  he.sort(
    'koerperkreislauf',
    'Das Blut fließt vom Herzen durch den Körper und wieder zurück. Bringe die Stationen in die richtige Reihenfolge.',
    [
      'Linke Herzkammer',
      'Aorta',
      'Arterien',
      'Kapillaren der Organe',
      'Venen',
      'Hohlvene',
      'Rechter Vorhof',
    ],
    'Die Aorta verteilt das sauerstoffreiche Blut an alle Körperteile. In den Kapillaren geben die roten Blutzellen Sauerstoff ab, danach strömt das Blut über Venen zurück.',
    'Der Körperkreislauf versorgt alle Organe. Zusammen mit dem Lungenkreislauf bildet er einen doppelten Kreislauf.',
  ),
  he.classify(
    'sauerstoff',
    'Sauerstoffreich oder sauerstoffarm? Ordne jedem Gefäß den Sauerstoffgehalt seines Blutes zu.',
    ['Sauerstoffreiches Blut', 'Sauerstoffarmes Blut'],
    [
      ['Aorta', 0],
      ['Lungenarterie', 1],
      ['Lungenvene', 0],
      ['Hohlvene', 1],
    ],
    'Entscheidend ist, ob das Blut zuletzt in der Lunge war. Deshalb führt die Lungenarterie sauerstoffarmes Blut und die Lungenvene sauerstoffreiches.',
    'Entscheidend ist, wo das Blut zuletzt war: in der Lunge oder in den Organen. Arterien führen vom Herzen weg, Venen zum Herzen hin.',
  ),
  he.mc(
    'klappen',
    'Wozu dienen die Herzklappen?',
    'Sie wirken als Ventile für die Strömungsrichtung',
    [
      'Sie nehmen den Sauerstoff aus dem Blut auf',
      'Sie schlagen den Takt des Herzens und der Lunge',
      'Sie reinigen das Blut von Abfallstoffen im Körper',
    ],
    'Ohne diese Bauteile würde das Blut bei jedem Herzschlag zum Teil zurückfließen. So gelangt es bei jeder Kontraktion weiter.',
    'Fehlerhafte Klappen sind eine häufige Herzerkrankung. Dann schließen sie nicht richtig und das Herz muss mehr leisten.',
  ),
  he.match(
    'abschnitte',
    'Welche Aufgabe hat welcher Teil des Herzens? Eine Aufgabe passt zu keinem Teil.',
    ['Vorhof', 'Herzkammer', 'Segelklappe', 'Taschenklappe'],
    [
      'Sammelt das ankommende Blut und gibt es an die Kammer weiter',
      'Pumpt das Blut in die Arterien',
      'Verhindert den Rückstrom des Blutes von der Kammer in den Vorhof',
      'Verhindert den Rückstrom des Blutes aus der Arterie in die Kammer',
    ],
    'Wandelt Sauerstoff in Kohlenstoffdioxid um',
    'Jeder Abschnitt des Herzens hat eine eigene Aufgabe. Vorhöfe empfangen das Blut, Kammern stoßen es aus, die Klappen steuern die Richtung.',
    'Jeder Abschnitt des Herzens hat eine eigene Aufgabe. Im Zusammenspiel sorgen sie bei jedem Herzschlag für einen geordneten Blutstrom.',
  ),
  he.mc(
    'wanddicke',
    'Die Wand der linken Herzkammer ist viel dicker als die der rechten. Wie erklärt man das?',
    'Die linke Kammer pumpt das Blut durch den ganzen Körper',
    [
      'Die linke Kammer enthält mehr rote Blutzellen',
      'Die rechte Kammer ist durch die Lunge geschützt',
      'Die linke Kammer arbeitet nur in der Nacht',
    ],
    'Der Weg durch den Körperkreislauf ist viel länger als durch die Lunge. Dafür braucht es mehr Druck und damit mehr Muskelmasse.',
    'Das Herz ist ein Hohlmuskel mit mehreren Räumen. Seine Wände sind nicht überall gleich dick.',
  ),
  he.text(
    'scheidewand',
    'Wie nennt man die Wand, die die linke und die rechte Herzhälfte voneinander trennt?',
    ['Herzscheidewand', 'Scheidewand', 'Septum', 'Kammerscheidewand'],
    'Herzscheidewand',
    'Auf diese Weise bleibt sauerstoffreiches Blut von sauerstoffarmem Blut getrennt. Beide Herzhälften arbeiten gleichzeitig.',
    'Ein Loch in dieser Trennwand ist ein angeborener Herzfehler. Dann vermischt sich Blut, das eigentlich getrennt sein sollte.',
  ),
  he.multi(
    'aussagen',
    'Welche Aussagen über das Herz sind richtig? Wähle alle richtigen Antworten.',
    [
      'Das Herz ist ein Hohlmuskel',
      'Das Herz hat vier Hohlräume',
      'Die rechte Herzhälfte pumpt Blut zur Lunge',
    ],
    ['Beide Herzhälften pumpen Blut zum Körper', 'Das Herz hat nur eine Kammer', 'Das Herz sitzt im Bauchraum unter dem Magen'],
    'Das Herz liegt im Brustkorb zwischen den Lungenflügeln. Es besteht aus Muskelgewebe und ist durch Wände in Räume gegliedert.',
    'Der Herzmuskel ermüdet nie, solange der Mensch lebt. Er wird durch eigene Gefäße mit Blut versorgt.',
  ),
  he.text(
    'schlagvolumen',
    'Die linke Herzkammer pumpt in dieser Aufgabe bei jedem Schlag 70 mL Blut. Das Herz schlägt 60-mal in der Minute. Wie viele Liter Blut sind das in einer Minute? (Dezimalzahl)',
    ['4,2', '4.2', '4,2 l', '4,2 Liter'],
    '4,2',
    '70 mL · 60 = 4200 mL. Das sind 4,2 Liter.',
    'Dieses Volumen pro Minute nennt man Herzzeitvolumen. Es entspricht in Ruhe etwa der gesamten Blutmenge des Körpers.',
  ),
  he.text(
    'schlaege-stunde',
    'Ein Herz schlägt in Ruhe 70-mal pro Minute. Wie viele Schläge sind das in einer Stunde?',
    ['4200', '4 200', '4200 Schläge'],
    '4200',
    '70 · 60 = 4200. In einer Stunde schlägt das Herz also viertausendzweihundertmal.',
    'Auf einen Tag hochgerechnet sind es mehr als hunderttausend Schläge. Das Herz arbeitet ein Leben lang ohne Pause.',
  ),
  he.text(
    'aorta~text',
    'Wie heißt die große Körperschlagader, die das Blut aus der linken Herzkammer in den Körperkreislauf leitet?',
    ['Aorta', 'Hauptschlagader'],
    'Aorta',
    'Sie ist die dickste Arterie des Menschen und teilt sich in viele Äste. Von ihr aus werden Kopf, Arme, Rumpf und Beine versorgt.',
    'Aus der Aorta zweigen auch die Herzkranzgefäße ab, die den Herzmuskel selbst versorgen. Ihre Wand ist besonders dick und elastisch.',
  ),
  he.cloze(
    'rechter-vorhof',
    'Ergänze die fehlende Bezeichnung.',
    'Das sauerstoffarme Blut aus dem Körper fließt über die Hohlvenen in den ___ Vorhof.',
    [['rechten']],
    'Von dort gelangt es durch die Klappe in die Kammer und weiter zur Lunge.',
    'Das Herz arbeitet in zwei Teilen. Die eine Hälfte nimmt Blut aus dem Körper auf, die andere Blut aus der Lunge.',
  ),
)

// ═══ LB2 · Arterien, Venen und Kapillaren (leeres Thema, neu gebaut) ═════════

const ge = bank('gef', 'Wikipedia: Blutgefäß', 'https://de.wikipedia.org/wiki/Blutgef%C3%A4%C3%9F')

const GEFAESSE = gen(
  ge.classify(
    'merkmale',
    'Arterie, Vene oder Kapillare? Ordne jedes Merkmal dem passenden Gefäß zu.',
    ['Arterie', 'Vene', 'Kapillare'],
    [
      ['Führt Blut vom Herzen weg und hat eine dicke, elastische Muskelwand', 0],
      ['Führt Blut zum Herzen hin und besitzt Taschenklappen', 1],
      ['Wand besteht nur aus einer dünnen Zellschicht, Stoffaustausch mit den Zellen', 2],
      ['Blut steht unter hohem Druck, man tastet daran den Puls', 0],
      ['Blut fließt langsam und unter niedrigem Druck zurück', 1],
      ['Kleinstes Blutgefäß, verbindet Arterien und Venen', 2],
    ],
    'Der Bau der Gefäße passt zu ihrer Aufgabe. Arterien müssen hohem Druck standhalten, Venen brauchen Klappen und Kapillaren eine dünne Wand für den Austausch.',
    'Die drei Gefäßtypen gehen ineinander über. Auf dem Weg des Blutes folgen nacheinander Arterien, Kapillaren und Venen.',
  ),
  ge.match(
    'bau-funktion',
    'Welcher Bauteil gehört zu welchem Gefäß und welcher Aufgabe? Ein Merkmal passt zu keinem Gefäß.',
    ['Arterienwand', 'Venenklappe', 'Kapillarwand'],
    [
      'Dick, muskulös und elastisch, hält dem Druck des Herzschlags stand',
      'Taschenartige Ventile, die den Rückfluss des Blutes verhindern',
      'Eine einzige dünne Zellschicht, durch die Stoffe hindurchtreten',
    ],
    'Besonders dicke Fettschicht zur Wärmespeicherung',
    'Jede Gefäßform ist ihrer Aufgabe angepasst. Das zeigt, wie eng Bau und Funktion zusammenhängen.',
    'Zur Beschreibung der Gefäße nutzt man den Gegensatz von Druck und Fließgeschwindigkeit. Beides ändert sich vom Herzen bis zurück zum Herzen stark.',
  ),
  ge.mc(
    'venenklappen',
    'Warum besitzen Venen in den Beinen Klappen?',
    'Sie verhindern das Zurückfließen des Blutes nach unten',
    [
      'Sie nehmen Sauerstoff aus den Muskeln der Beine auf',
      'Sie erhöhen den Blutdruck in den Beinen stark',
      'Sie speichern Nährstoffe für die Muskeln der Beine',
    ],
    'Das Blut muss in den Beinvenen gegen die Schwerkraft zum Herzen aufsteigen. Die Klappen lassen es nur in eine Richtung durch.',
    'Das Blut muss in den Beinen gegen die Schwerkraft nach oben transportiert werden. Dabei unterstützt die Bewegung der Muskeln den Blutstrom.',
  ),
  ge.sort(
    'weg',
    'Auf welchem Weg fließt das Blut vom Herzen bis zu einer Zelle im Muskel und zurück? Bringe die Gefäße in die richtige Reihenfolge.',
    ['Aorta', 'Arterie', 'Kapillare im Muskel', 'Vene', 'Hohlvene'],
    'Das Blut gibt in den Kapillaren Sauerstoff an die Muskelzellen ab. Danach sammelt es sich in Venen und kehrt zum Herzen zurück.',
    'Auf dem Weg durch den Körper ändern die Gefäße mehrfach Größe und Bau. Sie bilden zusammen ein geschlossenes Röhrensystem.',
  ),
  ge.cause(
    'muskelpumpe',
    'Warum kann das Blut aus den Beinen zum Herzen zurückfließen? Ordne jedem Vorgang die Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Die Beinmuskeln spannen sich an', 'Die Beinvenen werden zusammengedrückt und das Blut Richtung Herz geschoben'],
      ['Die Venenklappen schließen sich', 'Das Blut kann nicht wieder nach unten zurückfließen'],
      ['Man steht lange still', 'Das Blut staut sich in den Beinvenen und die Beine werden schwer'],
    ],
    ['Die Arterien ziehen das Blut aus den Venen'],
    'Beim Gehen arbeiten Muskeln und Klappen wie eine Pumpe zusammen. Bei langem Stillstehen fehlt diese Hilfe.',
    'Für den Rückfluss des Blutes aus den Beinen arbeiten Muskeln und Gefäße zusammen. Das ist besonders wichtig, weil das Blut nach oben fließen muss.',
  ),
  ge.text(
    'kapillaren',
    'Wie heißen die kleinsten Blutgefäße, in denen der Stoffaustausch zwischen Blut und Körperzellen stattfindet?',
    ['Kapillaren', 'Haargefäße', 'Kapillare', 'Kapillargefäße'],
    'Kapillaren',
    'Ihre Wand ist so dünn, dass Sauerstoff und Nährstoffe hindurchtreten können. Sie sind oft nur so breit wie eine rote Blutzelle.',
    'Alle Organe sind von einem dichten Netz solcher feinen Gefäße durchzogen. Das Blut fließt dort sehr langsam.',
  ),
  ge.text(
    'umlauf',
    'Das gesamte Blut eines Menschen (5 Liter) strömt in Ruhe jede Minute einmal durch das Herz. Bei starker Belastung schafft das Herz in dieser Aufgabe 15 Liter pro Minute. Wie oft strömt das Blut dann in einer Minute durch das Herz?',
    ['3', '3-mal', '3 mal', 'dreimal'],
    '3',
    '15 Liter : 5 Liter = 3. Das Blut läuft dann dreimal pro Minute um.',
    'Bei körperlicher Belastung steigt das Herzzeitvolumen stark an. Die Muskeln brauchen mehr Sauerstoff und der Körper muss Wärme abgeben.',
  ),
  ge.multi(
    'venen',
    'Was trifft auf Venen zu? Wähle alle richtigen Antworten.',
    [
      'Sie führen das Blut zum Herzen hin',
      'Sie besitzen Taschenklappen',
      'Ihre Wand ist dünner als die einer Arterie',
    ],
    ['Sie führen immer sauerstoffarmes Blut', 'Das Blut darin steht unter dem höchsten Druck', 'Ihre Wand besteht nur aus einer Zellschicht'],
    'Die Gefäße führen immer in Richtung Herz. Die Lungenvene ist ein Beispiel dafür, dass der Sauerstoffgehalt nicht allein vom Gefäßtyp abhängt.',
    'Der Bau der Venen ist an ihren Blutstrom angepasst. Verletzte Venen bluten deshalb gleichmäßig und nicht stoßweise.',
  ),
  ge.mc(
    'kapillaren-langsam',
    'In den Kapillaren fließt das Blut besonders langsam. Welchen Vorteil hat das?',
    'Es bleibt mehr Zeit für den Stoffaustausch',
    [
      'Die Blutzellen können so besser zählen',
      'Das Blut wird dadurch deutlich kühler',
      'Es verringert die Zahl der roten Blutzellen',
    ],
    'Alle Kapillaren zusammen haben einen riesigen Gesamtquerschnitt. Dadurch verteilt sich das Blut auf viele Wege und verlangsamt sich.',
    'Die Kapillaren bilden in jedem Organ ein dichtes, feines Netz. Zusammen haben sie einen viel größeren Gesamtquerschnitt als die Aorta.',
  ),
  ge.cloze(
    'richtung-luecke',
    'Ergänze die Fachbegriffe.',
    'Gefäße, die das Blut vom Herzen wegführen, heißen ___. Gefäße, die das Blut zum Herzen zurückbringen, heißen ___.',
    [['Arterien', 'Schlagadern'], ['Venen', 'Blutadern']],
    'Die Namen richten sich nach der Strömungsrichtung des Blutes.',
    'Für die Benennung eines Gefäßes ist nur die Richtung wichtig. Ob das Blut sauerstoffreich ist oder nicht, spielt dafür keine Rolle.',
  ),
  ge.sort(
    'wanddicke',
    'Ordne die Gefäße nach der Dicke ihrer Wand, beginne mit der dünnsten.',
    ['Kapillare', 'Vene', 'Arterie'],
    'Die Kapillarwand besteht aus einer einzigen Zellschicht. Venenwände sind dünner als Arterienwände, weil das Blut dort unter geringerem Druck steht.',
    'Die Wand eines Blutgefäßes ist seiner Aufgabe angepasst. Das Blut steht in den einzelnen Gefäßtypen unter sehr unterschiedlichem Druck.',
  ),
  ge.classify(
    'kreislaeufe',
    'Körperkreislauf oder Lungenkreislauf? Ordne jede Aussage zu.',
    ['Körperkreislauf', 'Lungenkreislauf'],
    [
      ['Hier gibt das Blut Sauerstoff an die Organe ab', 0],
      ['Hier nimmt das Blut Sauerstoff auf', 1],
      ['Beginnt in der linken Herzkammer', 0],
      ['Beginnt in der rechten Herzkammer', 1],
    ],
    'Der Lungenkreislauf dient dem Gasaustausch, der Körperkreislauf der Versorgung aller Organe. Beide hängen im Herz zusammen.',
    'Den Weg des Blutes nennt man Doppelkreislauf, weil das Blut zweimal durch das Herz fließt. In jeder Runde passiert es also einmal die Lunge und einmal den Körper.',
  ),
  ge.mc(
    'arterienblutung',
    'Wie erkennt man eine verletzte Arterie an der Blutung?',
    'Hellrotes Blut spritzt im Takt des Herzens',
    [
      'Das dunkle Blut sickert langsam und gleichmäßig',
      'Es tritt zunächst gar kein Blut aus',
      'Das Blut ist blau und fühlt sich kalt an',
    ],
    'In den Arterien steht das Blut unter hohem Druck und enthält viel Sauerstoff. Diese Blutung ist gefährlich und stillt man sofort mit Druckverband und Notruf.',
    'Aus Venen tritt das Blut dunkler und gleichmäßiger aus. Auch dort legt man einen Verband an und holt Hilfe.',
  ),
  ge.text(
    'lungenvene',
    'Welches Blut führt die Lungenvene: sauerstoffreiches oder sauerstoffarmes? Schreibe das passende Wort.',
    ['sauerstoffreiches', 'sauerstoffreich'],
    'sauerstoffreiches',
    'Das Blut hat gerade in den Lungenbläschen Sauerstoff aufgenommen. Es fließt zum Herzen und wird von dort in den Körper gepumpt.',
    'Gefäße werden nach der Richtung des Blutstroms benannt. Für den Sauerstoffgehalt ist entscheidend, wo das Blut zuletzt war.',
  ),
  ge.text(
    'liter-stunde',
    'Das Herz fördert in Ruhe etwa 5 Liter Blut pro Minute. Wie viele Liter sind das in einer Stunde?',
    ['300', '300 l', '300 Liter'],
    '300',
    '5 Liter · 60 Minuten = 300 Liter.',
    'Das Herz pumpt also viele hundert Liter durch den Körper, obwohl dieser nur wenige Liter Blut enthält. Das Blut läuft immer wieder im Kreis.',
  ),
)

// ═══ LB2 · Immunbiologie – Abwehr ════════════════════════════════════════════

const im = bank('immun', 'Wikipedia: Immunsystem', 'https://de.wikipedia.org/wiki/Immunsystem')

/** Antikörper nach Erst- (Tag 0) und Zweitimpfung (Tag 28): relative Einheiten. */
const antikoerper = (t: number): number => {
  if (t < 5) return 0
  if (t < 14) return (20 * (t - 5)) / 9
  if (t < 28) return 20 - (10 * (t - 14)) / 14
  if (t < 33) return 10 + (90 * (t - 28)) / 5
  return 100 - (20 * (t - 33)) / 9
}
/** Antikörper nach Gabe von fertigem Antikörperserum (Tag 0). */
const serum = (t: number): number => 100 * 0.5 ** (t / 14)

const IMMUN = gen(
  im.curve(
    'erst-zweitimpfung',
    'Bei der Erstimpfung bildet der Körper Antikörper und Gedächtniszellen. Wird später erneut geimpft, erinnert er sich an den Erreger.',
    {
      question:
        'Eine Person wird an Tag 0 zum ersten Mal und an Tag 28 zum zweiten Mal mit demselben Impfstoff geimpft. Zeichne den Antikörperspiegel im Blut von Tag 0 bis Tag 42. Die Werte sind relative Einheiten.',
      xAxis: { min: 0, max: 42, step: 7, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Antikörper (rel. Einheiten)' },
      target: { type: 'samples', points: cdSamplesFromFunction(antikoerper, 0, 42, 43) },
      tolerance: { abs: 14 },
      keyXs: [14, 28, 33],
      features: [
        { type: 'startsAt', y: 0, tol: 8 },
        { type: 'maximum', x: 33, tol: 6, value: 100, valueTol: 18 },
      ],
      solution:
        'Nach der Erstimpfung steigt die Kurve langsam und flach an. Nach der Zweitimpfung steigt sie schneller und viel höher.',
      explanation:
        'Beim zweiten Kontakt erkennen die Gedächtniszellen den Erreger sofort. Der Körper bildet schneller und mehr Antikörper als beim ersten Mal.',
    },
  ),
  im.curve(
    'passiv',
    'Bei der passiven Immunisierung bekommt man fertige Antikörper gespritzt. Der Körper bildet sie nicht selbst. Die gespritzten Antikörper werden mit der Zeit abgebaut.',
    {
      question:
        'Nach einer Verletzung bekommt ein Mensch an Tag 0 fertige Antikörper gespritzt (100 relative Einheiten). Zeichne den Antikörperspiegel von Tag 0 bis Tag 42. Nach 14 Tagen ist noch die Hälfte vorhanden.',
      xAxis: { min: 0, max: 42, step: 7, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Antikörper (rel. Einheiten)' },
      target: { type: 'samples', points: cdSamplesFromFunction(serum, 0, 42, 22) },
      tolerance: { abs: 12 },
      features: [
        { type: 'startsAt', y: 100, tol: 12 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 42, minChange: 40 },
      ],
      solution: 'Die Kurve beginnt sofort hoch und sinkt dann stetig ab.',
      explanation:
        'Die Wirkung setzt sofort ein, hält aber nur kurz. Der Körper hat dabei keine Gedächtniszellen gebildet.',
    },
  ),
  im.sort(
    'ablauf',
    'So reagiert das Immunsystem auf einen Erreger. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Ein Erreger dringt in den Körper ein',
      'Fresszellen nehmen den Erreger auf und zeigen Teile davon',
      'Weiße Blutzellen bilden passende Antikörper',
      'Antikörper heften sich an die Erreger',
      'Fresszellen beseitigen die markierten Erreger',
      'Gedächtniszellen bleiben zurück',
    ],
    'Die Abwehr erkennt fremde Merkmale und bildet dazu passende Schutzstoffe. Nach der Bekämpfung bleibt eine Erinnerung zurück.',
    'Diese Erinnerung erklärt, warum man manche Krankheiten nur einmal bekommt. Bei einem zweiten Kontakt reagiert der Körper schneller.',
  ),
  im.classify(
    'aktiv-passiv',
    'Aktive oder passive Immunisierung? Ordne jede Aussage zu.',
    ['Aktive Immunisierung', 'Passive Immunisierung'],
    [
      ['Der Körper bildet selbst Antikörper und Gedächtniszellen', 0],
      ['Fertige Antikörper werden gespritzt', 1],
      ['Der Schutz hält lange, oft Jahre', 0],
      ['Der Schutz setzt sofort ein, hält aber nur Wochen', 1],
    ],
    'Bei der aktiven Variante arbeitet das eigene Immunsystem, bei der passiven Variante bekommt man Schutzstoffe von außen. Deshalb unterscheiden sich auch Beginn und Dauer.',
    'Beide Formen schützen vor Erregern, aber auf unterschiedlichem Weg. Welche man wählt, hängt auch davon ab, wie schnell der Schutz gebraucht wird.',
  ),
  im.mc(
    'auffrischung',
    'Warum sind bei manchen Impfungen Auffrischimpfungen nötig?',
    'Antikörper und Gedächtniszellen nehmen mit der Zeit ab',
    [
      'Der Impfstoff verwandelt sich im Körper in Erreger',
      'Der Körper vergisst sofort, dass er geimpft wurde',
      'Mit jeder Impfung wird der Impfstoff dünner',
    ],
    'Eine zweite Gabe wirkt wie ein weiterer Erstkontakt für die Gedächtniszellen. Danach steigt der Schutz wieder deutlich an.',
    'Die Impftermine sind so gewählt, dass der Schutz dauerhaft bleibt. Manche Impfungen genügen nach der Grundimmunisierung viele Jahre.',
  ),
  im.match(
    'begriffe',
    'Wie heißen diese Bestandteile der Abwehr? Ordne jeden Begriff seiner Aufgabe zu. Eine Aufgabe passt zu keinem Begriff.',
    ['Antigen', 'Antikörper', 'Gedächtniszelle', 'Fresszelle'],
    [
      'Fremdes Merkmal auf einem Erreger, das die Abwehr auslöst',
      'Eiweißstoff, der genau zu einem Antigen passt',
      'Speichert die Erinnerung an einen Erreger',
      'Nimmt Erreger auf und baut sie ab',
    ],
    'Bildet das Hormon Insulin in der Bauchspeicheldrüse',
    'Zwischen Antigen und Antikörper besteht eine genaue Passung, wie bei Schlüssel und Schloss. Deshalb wirkt jeder Antikörper nur gegen einen bestimmten Erreger.',
    'Das Zusammenspiel der Abwehrbestandteile schützt den Körper vor Krankheiten. Es muss aber bei jedem neuen Erreger erst aufgebaut werden.',
  ),
  im.mc(
    'masern',
    'Eine Person ist gegen Masern geimpft. Warum schützt sie das nicht vor der Grippe?',
    'Antikörper passen nur zu ihrem eigenen Erreger',
    [
      'Grippeviren sind zu klein für Antikörper',
      'Die Masernimpfung schaltet das Immunsystem ab',
      'Antikörper gegen Masern gibt es nur im Kindesalter',
    ],
    'Jeder Erreger trägt eigene Merkmale. Die Antikörper erkennen genau diese und keine anderen.',
    'Impfstoffe gegen Masern und gegen Grippe sind unterschiedlich zusammengesetzt. Manche Impfstoffe schützen aber gleichzeitig gegen mehrere Krankheiten, etwa Masern, Mumps und Röteln.',
  ),
  im.multi(
    'pro-contra',
    'Welche Aussagen zur Impfung sind sachlich begründet? Wähle alle richtigen Antworten.',
    [
      'Bei vielen Geimpften breitet sich eine Krankheit schlecht aus',
      'Nach einer Impfung sind leichte Reaktionen wie Rötung möglich',
      'Auch Ungeimpfte sind besser geschützt, wenn viele immun sind',
    ],
    [
      'Eine Impfung schützt immer gegen alle Krankheiten der Welt',
      'Wer geimpft ist, kann nie mehr an dieser Krankheit erkranken',
    ],
    'Impfungen verringern das Risiko einer Erkrankung stark, aber nicht immer vollständig. Einzelne Menschen können sich nicht impfen lassen und sind darauf angewiesen, dass andere immun sind.',
    'Bei einer Entscheidung für oder gegen Impfen wägt man Nutzen und Risiken ab. Dazu braucht man verlässliche Informationen.',
  ),
  im.classify(
    'quellen',
    'Seriöse Quelle oder zweifelhafte Quelle? Ordne jede Informationsquelle zu.',
    ['Seriöse Quelle', 'Zweifelhafte Quelle'],
    [
      ['Informationsseite einer staatlichen Gesundheitsbehörde', 0],
      ['Anonymer Beitrag ohne Autor und ohne Quellenangabe', 1],
      ['Artikel mit Autor und Verweis auf wissenschaftliche Studien', 0],
      ['Video mit dem Aufruf „Teile das, bevor es gelöscht wird“', 1],
    ],
    'Seriöse Quellen nennen Verfasser, Belege und lassen sich überprüfen. Reißerische Aufrufe und fehlende Belege sind Warnzeichen.',
    'In sozialen Medien verbreiten sich Behauptungen oft schneller als Richtigstellungen. Gerade bei Gesundheit lohnt es sich, mehrere unabhängige Quellen zu vergleichen.',
  ),
  im.text(
    'herdenschutz-rechnen',
    'Damit sich Masern kaum noch ausbreiten, sollten nach Schätzungen etwa 95 von 100 Menschen immun sein. In einer Schule sind 600 Kinder. Wie viele davon müssen mindestens immun sein?',
    ['570', '570 Kinder'],
    '570',
    '95 Prozent von 600 sind 600 · 0,95 = 570.',
    'Die Zahl ist hoch, weil Masernviren sehr ansteckend sind. Schon wenige Kranke können viele Ungeschützte anstecken.',
  ),
  im.text(
    'immunitaet',
    'Wie nennt man den Zustand, in dem der Körper gegen einen bestimmten Erreger geschützt ist?',
    ['Immunität', 'Immun', 'immun sein'],
    'Immunität',
    'Er entsteht durch überstandene Krankheit oder durch eine Impfung. Gedächtniszellen und Antikörper bilden den Schutz.',
    'Der Zustand entsteht durch eine überstandene Krankheit oder durch eine Impfung. Er gilt immer nur für einen bestimmten Erreger.',
  ),
  im.cause(
    'schutzarten',
    'Wie kommt der Schutz zustande? Ordne jeder Lage die richtige Folge zu. Eine Folge bleibt übrig.',
    [
      ['Ein Mensch wird mit abgeschwächten Erregern geimpft', 'Der Körper bildet Antikörper und Gedächtniszellen'],
      ['Nach einer Verletzung wird Antikörperserum gespritzt', 'Es gibt sofort Schutz, der nur kurz anhält'],
      ['Ein Baby trinkt Muttermilch', 'Antikörper der Mutter helfen ihm vorübergehend'],
    ],
    ['Der Körper bildet dauerhaft Blutplättchen'],
    'Es gibt aktive und passive Wege zum Schutz. Beim Neugeborenen schützen zunächst die Antikörper, die von der Mutter stammen.',
    'Dieser Nestschutz hält nur wenige Monate. Später muss das Kind eigene Abwehr aufbauen, zum Beispiel durch Impfungen.',
  ),
  im.cloze(
    'impfung-luecke',
    'Ergänze den Fachbegriff.',
    'Bei einer Impfung bekommt der Körper abgeschwächte oder abgetötete Erreger. Er bildet daraufhin ___ und Gedächtniszellen.',
    [['Antikörper']],
    'Der Körper lernt den Erreger kennen, ohne zu erkranken.',
    'Trifft er ihn später in gefährlicher Form, reagiert die Abwehr sofort. So verläuft die Krankheit gar nicht oder nur leicht.',
  ),
  im.text(
    'herdenschutz-wort',
    'Wie nennt man den Schutz für Ungeimpfte, der entsteht, wenn viele andere in der Gemeinschaft immun sind?',
    ['Herdenschutz', 'Herdenimmunität', 'Gemeinschaftsschutz'],
    'Herdenschutz',
    'Ist ein großer Teil der Bevölkerung immun, finden Erreger kaum noch neue Opfer. Dadurch werden auch Säuglinge und Kranke geschützt, die nicht geimpft werden können.',
    'Die Impfung eines Menschen nützt also auch den Menschen in seiner Umgebung. Darauf beruhen viele öffentliche Impfempfehlungen.',
  ),
  im.text(
    'zweitimpfung-rechnen',
    'Nach der Erstimpfung beträgt der Antikörperspiegel in dieser Aufgabe 20 Einheiten. Nach der Zweitimpfung ist er 8-mal so hoch. Wie hoch ist er dann?',
    ['160', '160 Einheiten'],
    '160',
    '20 · 8 = 160 Einheiten.',
    'Beim zweiten Kontakt bilden die Gedächtniszellen schneller und mehr Antikörper. Dieser Unterschied ist der Grund für die Wirkung von Auffrischimpfungen.',
  ),
)

// ═══ LB2 · Puls und Blutdruck (leeres Thema, neu gebaut) ═════════════════════

const pu = bank('puls', 'Wikipedia: Puls', 'https://de.wikipedia.org/wiki/Puls')

/** Pulsverlauf: 2 min Ruhe (70), 3 min Belastung (bis 140), danach Erholung bis etwa 75. */
const pulsKurve = (t: number): number => {
  if (t < 2) return 70
  if (t < 3) return 70 + 70 * (t - 2)
  if (t < 5) return 140
  if (t < 12) return 75 + 65 * Math.exp(-(t - 5) / 2.5)
  return 75 + 65 * Math.exp(-7 / 2.5)
}

const PULS = gen(
  pu.stopRead(
    'messzeit',
    'Beim Pulsmessen zählt man die Schläge für eine feste, kurze Zeit und rechnet auf eine Minute hoch. Die Zeit stoppt man mit der Stoppuhr.',
    {
      question: 'Tim zählt seinen Puls. Die Messzeit ist auf der Stoppuhr zu sehen. Lies die Zeit ab.',
      value: 15,
      solution: 'Die Messzeit beträgt 15 s.',
      explanation: 'Der Sekundenzeiger zeigt 15 s. Die gezählten Schläge werden mit 4 multipliziert, um den Wert pro Minute zu erhalten.',
    },
  ),
  pu.text(
    'rechnen-15s',
    'Mia zählt am Handgelenk in 15 Sekunden 19 Pulsschläge. Wie viele Schläge pro Minute sind das?',
    ['76', '76 Schläge', '76 pro Minute'],
    '76',
    '15 Sekunden sind ein Viertel einer Minute. Man rechnet 19 · 4 = 76.',
    'Die Messung über 15 Sekunden ist schnell und für den Alltag genau genug. Genauere Werte erhält man mit längeren Messzeiten.',
  ),
  pu.text(
    'rechnen-30s',
    'Jonas zählt in 30 Sekunden 41 Pulsschläge. Wie viele Schläge pro Minute sind das?',
    ['82', '82 Schläge', '82 pro Minute'],
    '82',
    '30 Sekunden sind eine halbe Minute. Man rechnet 41 · 2 = 82.',
    'Je länger die Messzeit, desto kleiner wird der Messfehler. Beim Hochrechnen vervielfacht sich der Zählfehler aber ebenfalls.',
  ),
  pu.stopRead(
    'erholungszeit',
    'Nach einer Belastung beruhigt sich der Puls allmählich wieder. Wie lange das dauert, ist ein Zeichen für die Fitness.',
    {
      question: 'Nach dem Lauf stoppt eine Schülerin die Zeit, bis ihr Puls wieder im Ruhebereich ist. Lies die Zeit an der Stoppuhr ab (Minuten und Sekunden).',
      value: 100,
      solution: 'Die Zeit beträgt 1 min 40 s.',
      explanation: 'Der Minutenzeiger steht bei 1 min, der Sekundenzeiger bei 40 s. Das sind zusammen 100 s.',
    },
  ),
  pu.curve(
    'belastung',
    'Der Puls zeigt, wie hart das Herz arbeitet. Er hängt davon ab, wie viel Sauerstoff der Körper gerade braucht.',
    {
      question:
        'Eine Schülerin sitzt zwei Minuten ruhig und läuft dann drei Minuten lang auf der Stelle. Danach setzt sie sich wieder hin. Ihr Ruhepuls beträgt 70 pro Minute, ihr höchster Puls etwa 140. Zeichne ihren Puls von Minute 0 bis Minute 12.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit t in min' },
      yAxis: { min: 40, max: 160, step: 20, label: 'Puls in Schlägen pro min' },
      target: { type: 'samples', points: cdSamplesFromFunction(pulsKurve, 0, 12, 49) },
      tolerance: { abs: 14 },
      keyXs: [2, 3, 5],
      features: [
        { type: 'startsAt', y: 70, tol: 10 },
        { type: 'maximum', x: 4, tol: 1.5, value: 140, valueTol: 15 },
        { type: 'endsAt', y: 80, tol: 15 },
      ],
      solution: 'Der Puls bleibt zuerst niedrig, steigt bei der Belastung auf etwa 140 und sinkt nach dem Lauf langsam wieder ab.',
      explanation:
        'Bei Belastung brauchen die Muskeln mehr Sauerstoff, deshalb schlägt das Herz schneller. In der Erholung kehrt der Puls erst nach einigen Minuten zum Ausgangswert zurück.',
    },
  ),
  pu.classify(
    'blutdruck-werte',
    'Hier gilt: Ein Blutdruck bis 120/80 mmHg ist normal, ab 140/90 mmHg gilt er als erhöht. Ordne jeden Messwert zu.',
    ['Normal', 'Erhöht'],
    [
      ['118/76 mmHg', 0],
      ['150/95 mmHg', 1],
      ['125/82 mmHg', 0],
      ['160/100 mmHg', 1],
    ],
    'Der obere Wert entsteht beim Zusammenziehen des Herzens, der untere beim Erschlaffen. Beide Werte werden mit den Grenzen verglichen.',
    'Der Blutdruck wird in Millimeter Quecksilbersäule angegeben. Er schwankt im Tagesverlauf und bei Belastung, deshalb misst man in Ruhe.',
  ),
  pu.mc(
    'puls-arterie',
    'Man tastet den Puls am Handgelenk, nicht an einer Vene. Warum?',
    'In Arterien entsteht bei jedem Herzschlag eine Druckwelle',
    [
      'Venen liegen im Körper immer zu tief unter der Haut',
      'In Venen steht das Blut still, es fließt nie',
      'Venen schlagen im gleichen Takt wie die Lunge',
    ],
    'Der Herzschlag presst das Blut stoßartig in die Arterien und dehnt ihre Wand kurz aus. In den Venen sind diese Stöße schon abgeklungen.',
    'Gut zu spüren ist der Puls am Handgelenk, am Hals und an der Schläfe. Dort liegen Blutgefäße dicht unter der Haut.',
  ),
  pu.multi(
    'puls-faktoren',
    'Was erhöht den Puls? Wähle alle richtigen Antworten.',
    ['Körperliche Anstrengung', 'Aufregung', 'Fieber', 'Hitze'],
    ['Tiefer Schlaf', 'Entspanntes Liegen'],
    'Der Körper passt die Herzarbeit dem Bedarf an. Bei erhöhtem Bedarf an Sauerstoff oder bei Stress arbeitet das Herz schneller.',
    'Der Ruhepuls hängt auch von Alter und Training ab. Kinder haben in der Regel einen höheren Ruhepuls als Erwachsene.',
  ),
  pu.mc(
    'sportler',
    'Ausdauersportler haben oft einen niedrigeren Ruhepuls als Untrainierte. Wie erklärt man das?',
    'Ihr Herz pumpt bei jedem Schlag mehr Blut',
    [
      'Ihr Herz ist kleiner und pumpt deshalb schneller',
      'Ihr Blut enthält deutlich weniger Sauerstoff',
      'Sie haben weniger Blutgefäße im Körper',
    ],
    'Ein trainierter Herzmuskel schafft mit weniger Schlägen die gleiche Blutmenge. Das Herz wird dadurch geschont.',
    'Regelmäßiges Ausdauertraining ist eine gute Möglichkeit, das Herz-Kreislauf-System zu stärken. Der Effekt zeigt sich nach einigen Wochen.',
  ),
  pu.sort(
    'messung',
    'So misst du deinen Puls richtig. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Eine Minute ruhig hinsetzen',
      'Zwei Finger auf die Arterie am Handgelenk legen',
      'Stoppuhr starten und 15 Sekunden lang die Schläge zählen',
      'Die Anzahl mit 4 multiplizieren',
      'Das Ergebnis in das Protokoll schreiben',
    ],
    'Für einen Ruhepuls muss der Körper zur Ruhe gekommen sein. Mit dem Daumen sollte man nicht messen, weil man darin den eigenen Puls spürt.',
    'Der Puls lässt sich am Handgelenk oder am Hals tasten. Für einen Ruhepuls muss der Körper vorher zur Ruhe gekommen sein.',
  ),
  pu.text(
    'mittelwert',
    'In einer Klasse werden folgende Ruhepulswerte gemessen: 72, 80, 68, 76 und 74. Berechne den Mittelwert.',
    ['74', '74 Schläge', '74 pro Minute'],
    '74',
    'Man addiert alle Werte und teilt durch die Anzahl: (72 + 80 + 68 + 76 + 74) : 5 = 370 : 5 = 74.',
    'Der Mittelwert fasst viele Einzelwerte zu einer Zahl zusammen. Bei Pulswerten dient er zum Vergleich von Gruppen.',
  ),
  pu.text(
    'frequenz',
    'Wie nennt man die Anzahl der Herzschläge pro Minute?',
    ['Herzfrequenz', 'Pulsfrequenz', 'Puls', 'Pulsschlagzahl'],
    'Herzfrequenz',
    'Sie lässt sich am Puls ablesen. In Ruhe liegt sie bei Erwachsenen meist im Bereich von etwa 60 bis 80 Schlägen pro Minute.',
    'Die Frequenz gibt an, wie oft sich ein Vorgang in einer Zeitspanne wiederholt. Beim Herzen zählt man die Schläge pro Minute.',
  ),
  pu.text(
    'prozent',
    'Der Ruhepuls einer Person beträgt 70 Schläge pro Minute, bei Belastung 140. Um wie viel Prozent ist der Puls gestiegen?',
    ['100', '100 %', '100 Prozent'],
    '100',
    'Der Anstieg beträgt 70 Schläge. 70 von 70 sind 100 Prozent. Der Puls hat sich also verdoppelt.',
    'Bei starker Belastung kann der Puls auf das Doppelte und mehr steigen. Der Höchstwert hängt vom Alter ab.',
  ),
  pu.cause(
    'anpassung',
    'Wie passt sich der Körper bei Sport an? Ordne jeder Ursache die Folge zu. Eine Folge bleibt übrig.',
    [
      ['Die Muskeln brauchen mehr Sauerstoff', 'Das Herz schlägt schneller'],
      ['Der Körper wird beim Sport warm', 'Hautgefäße weiten sich und es wird Wärme abgegeben'],
      ['Nach dem Sport wird es ruhig', 'Der Puls sinkt wieder'],
    ],
    ['Das Blut wird kälter und dicker'],
    'Das Herz-Kreislauf-System richtet sich nach dem Bedarf der Organe. Bei Ruhe fährt der Körper die Leistung wieder herunter.',
    'Bei körperlicher Arbeit entsteht in den Muskeln viel Wärme. Das Herz-Kreislauf-System passt sich in kurzer Zeit an den Bedarf an.',
  ),
  pu.match(
    'geraete',
    'Welches Messgerät misst was? Ordne zu. Eine Aufgabe passt zu keinem Gerät.',
    ['Stoppuhr', 'Blutdruckmanschette', 'Pulsuhr am Handgelenk', 'Stethoskop'],
    [
      'Misst Zeitspannen für das Zählen der Schläge',
      'Misst den Druck des Blutes in den Arterien',
      'Erfasst die Herzfrequenz mit einem Sensor',
      'Macht Herztöne zum Mithören hörbar',
    ],
    'Misst die Körpergröße',
    'Für Pulsmessung und Blutdruckmessung gibt es einfache und digitale Hilfsmittel. Die Messung von Hand kann man mit digitalen Messungen vergleichen.',
    'Digitale Geräte vereinfachen das Messen, zeigen aber nur dann zuverlässige Werte, wenn man sie richtig anlegt. Ein Vergleich mit einer Messung von Hand hilft bei der Kontrolle.',
  ),
  pu.cloze(
    'einheit',
    'Ergänze die Einheit.',
    'Der Blutdruck wird in der Einheit ___ angegeben, das heißt Millimeter Quecksilbersäule.',
    [['mmHg', 'mm Hg']],
    'Die Einheit stammt aus der Zeit, als man den Druck mit einer Quecksilbersäule gemessen hat.',
    'Zum Messen legt man eine Manschette um den Oberarm und pumpt sie auf. Dann lässt man die Luft langsam wieder ab.',
  ),
)

// ═══ LB2 · Gesunderhaltung Herz-Kreislauf (leeres Thema, neu gebaut) ═════════

const ke = bank('kgesund', 'Wikipedia: Herz-Kreislauf-Erkrankung', 'https://de.wikipedia.org/wiki/Herz-Kreislauf-Erkrankung')

/** Ruhepuls über 12 Wochen Ausdauertraining: 78 → 66. */
const ruhepuls = (t: number): number => 66 + 12 * Math.exp(-t / 6) - 12 * Math.exp(-2) * (t / 12)

const KREISLAUF_GESUND = gen(
  ke.classify(
    'risiko',
    'Kann man diesen Risikofaktor für Herz-Kreislauf-Erkrankungen selbst beeinflussen? Ordne zu.',
    ['Selbst beeinflussbar', 'Nicht beeinflussbar'],
    [
      ['Rauchen', 0],
      ['Familiäre Veranlagung', 1],
      ['Bewegungsmangel', 0],
      ['Lebensalter', 1],
    ],
    'Rauchen und Bewegungsmangel kann man ändern. Alter und erbliche Veranlagung muss man hinnehmen, kann aber umso mehr auf die anderen Faktoren achten.',
    'Je mehr Risikofaktoren zusammenkommen, desto größer ist die Gefahr. Es lohnt sich daher, möglichst viele zu vermeiden.',
  ),
  ke.match(
    'erkrankungen',
    'Welche Erkrankung wird beschrieben? Ordne jedem Namen die passende Beschreibung zu. Eine Beschreibung passt zu keinem Namen.',
    ['Bluthochdruck', 'Herzinfarkt', 'Arteriosklerose', 'Krampfadern'],
    [
      'Der Blutdruck ist dauerhaft zu hoch',
      'Ein Herzkranzgefäß wird verschlossen und ein Teil des Herzmuskels bekommt zu wenig Sauerstoff',
      'Ablagerungen in den Arterienwänden machen die Gefäße enger und starrer',
      'Erweiterte, geschlängelte Venen mit defekten Klappen',
    ],
    'Eine Entzündung der Lungenbläschen',
    'Herz-Kreislauf-Erkrankungen haben verschiedene Ursachen und Folgen. Sie gehören zu den häufigsten Todesursachen in Deutschland.',
    'Vieles davon entwickelt sich über Jahre unbemerkt. Vorbeugung beginnt deshalb schon in jungen Jahren.',
  ),
  ke.cause(
    'verhalten',
    'Wie wirkt sich dieses Verhalten aus? Ordne jedem Verhalten die Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Regelmäßiges Ausdauertraining', 'Das Herz wird kräftiger und der Ruhepuls sinkt'],
      ['Rauchen', 'Gefäße verengen sich und Ablagerungen entstehen schneller'],
      ['Dauerhaft sehr salzreiche Ernährung', 'Der Blutdruck kann steigen'],
    ],
    ['Die Blutgefäße werden dehnbarer und der Blutdruck sinkt immer'],
    'Verhalten wirkt auf Herz und Gefäße. Ausdauer schützt, Tabakrauch und zu viel Salz belasten sie.',
    'Herz und Gefäße reagieren auf das, was man täglich tut. Schon im Jugendalter legt man den Grundstein für ein gesundes Herz-Kreislauf-System.',
  ),
  ke.text(
    'who-bewegung',
    'Wie viele Minuten tägliche Bewegung mit mittlerer bis hoher Anstrengung empfiehlt die Weltgesundheitsorganisation Kindern und Jugendlichen im Durchschnitt mindestens?',
    ['60', '60 min', '60 Minuten'],
    '60',
    'Empfohlen wird mindestens eine Stunde am Tag. Dazu zählen Radfahren, Schwimmen, Laufen und Spielen im Freien.',
    'Bewegung stärkt Herz und Muskeln und senkt das Risiko für viele Krankheiten. Kinder sitzen oft zu viel, daher sind kurze Bewegungspausen wichtig.',
  ),
  ke.multi(
    'vorsorge',
    'Was kannst du selbst für ein gesundes Herz-Kreislauf-System tun? Wähle alle richtigen Antworten.',
    ['Mich regelmäßig bewegen', 'Viel Gemüse und Obst essen und wenig Salz verwenden', 'Nicht rauchen'],
    ['Stundenlang ohne Pause sitzen', 'Täglich mehrere Energydrinks trinken'],
    'Herz und Gefäße profitieren von vielfältigem Training, Ernährung mit vielen pflanzlichen Lebensmitteln und dem Verzicht auf Tabak.',
    'Auch ausreichend Schlaf und Stressabbau helfen. Eine gesunde Lebensweise wirkt auf viele Organe zugleich.',
  ),
  ke.sort(
    'arteriosklerose',
    'So entsteht eine Verengung der Arterie. Bringe die Schritte in die richtige Reihenfolge.',
    [
      'Fett und Entzündungszellen lagern sich in der Gefäßwand ab',
      'Die Ablagerung wächst und das Gefäß wird enger',
      'Das Blut fließt schlechter durch das Gefäß',
      'Ein Blutgerinnsel verschließt die enge Stelle',
      'Das Gewebe dahinter bekommt keinen Sauerstoff mehr',
    ],
    'Die Veränderungen entwickeln sich über viele Jahre. Erst das Gerinnsel führt oft plötzlich zu einem Notfall wie dem Herzinfarkt.',
    'Frühzeitige Vorbeugung verringert diesen Verlauf. Gesunde Ernährung und Bewegung halten die Gefäße elastisch.',
  ),
  ke.text(
    'ruhepuls-diff',
    'Der Ruhepuls einer Schülerin beträgt vor einem Ausdauertraining 78 pro Minute und nach zwölf Wochen 66. Um wie viele Schläge pro Minute ist er gesunken?',
    ['12', '12 Schläge'],
    '12',
    '78 − 66 = 12 Schläge pro Minute.',
    'Mit Training wird das Herz leistungsfähiger und kommt mit weniger Schlägen aus. Das ist ein Zeichen für gute Anpassung.',
  ),
  ke.text(
    'ruhepuls-tag',
    'Ein trainiertes Herz schlägt in Ruhe 12-mal pro Minute seltener als vorher. Wie viele Schläge spart es dadurch an einem Tag (24 Stunden)?',
    ['17280', '17 280', '17280 Schläge'],
    '17280',
    '12 · 60 · 24 = 17 280 Schläge weniger an einem Tag.',
    'Das Herz arbeitet damit sparsamer und hat mehr Ruhezeiten zwischen den Schlägen. Das schont den Herzmuskel auf Dauer.',
  ),
  ke.curve(
    'training',
    'Regelmäßiges Ausdauertraining senkt den Ruhepuls. Die Veränderung geschieht allmählich, nicht von heute auf morgen.',
    {
      question:
        'Eine Schülerin trainiert zwölf Wochen lang regelmäßig. Ihr Ruhepuls beträgt zu Beginn 78 pro Minute und nach zwölf Wochen 66. Zeichne den Verlauf des Ruhepulses über die zwölf Wochen.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit t in Wochen' },
      yAxis: { min: 55, max: 85, step: 5, label: 'Ruhepuls in Schlägen pro min' },
      target: { type: 'samples', points: cdSamplesFromFunction(ruhepuls, 0, 12, 25) },
      tolerance: { abs: 3 },
      features: [
        { type: 'startsAt', y: 78, tol: 3 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 12, minChange: 8 },
        { type: 'endsAt', y: 66, tol: 3 },
      ],
      solution: 'Die Kurve beginnt bei 78 und sinkt über zwölf Wochen auf etwa 66.',
      explanation: 'Das Herz gewöhnt sich Woche für Woche an die Belastung. Es pumpt pro Schlag mehr und braucht in Ruhe weniger Schläge.',
    },
  ),
  ke.text(
    'arteriosklerose-wort',
    'Wie nennt man die Verengung und Verhärtung von Arterien durch Ablagerungen in der Gefäßwand (umgangssprachlich auch Arterienverkalkung)?',
    ['Arteriosklerose', 'Arterienverkalkung', 'Atherosklerose'],
    'Arteriosklerose',
    'Die Ablagerungen bestehen unter anderem aus Fetten und Kalk. Sie entstehen über Jahre und werden durch Rauchen und Bluthochdruck gefördert.',
    'Dadurch fließt das Blut schlechter und der Druck steigt. Im Extremfall verschließt sich das Gefäß ganz.',
  ),
  ke.classify(
    'ampel',
    'Gesund für das Herz oder belastend für das Herz? Ordne jedes Verhalten zu.',
    ['Gesund für das Herz', 'Belastend für das Herz'],
    [
      ['Treppe nehmen statt den Aufzug', 0],
      ['Täglich Cola und Chips beim Fernsehen', 1],
      ['Mit dem Rad zur Schule fahren', 0],
      ['Stundenlang am Bildschirm sitzen ohne Pause', 1],
    ],
    'Kleine Alltagsentscheidungen summieren sich. Bewegung stärkt das Herz, Sitzen und Zuckerlastiges belasten es.',
    'Gesundes Verhalten muss nicht kompliziert sein. Oft genügt es, den Alltag etwas aktiver zu gestalten.',
  ),
  ke.mc(
    'notfall',
    'Ein Erwachsener klagt über starken Druck im Brustkorb, der in den linken Arm ausstrahlt, und schwitzt kalt. Was ist richtig?',
    'Den Notruf 112 wählen und bei der Person bleiben',
    [
      'Ihn zum Lüften an die frische Luft laufen lassen',
      'Abwarten, ob es von allein besser wird',
      'Ihm etwas Kaltes zu trinken geben und ihn allein lassen',
    ],
    'Diese Zeichen können auf einen Herzinfarkt hindeuten. Dann zählt jede Minute, und nur der Rettungsdienst kann richtig helfen.',
    'Druck im Brustkorb, Atemnot und kalter Schweiß können auf einen Notfall am Herzen hinweisen. Dabei zählt jede Minute.',
  ),
  ke.text(
    'herzkranzgefaesse',
    'Wie heißen die Gefäße, die den Herzmuskel selbst mit Blut versorgen?',
    ['Herzkranzgefäße', 'Koronargefäße', 'Kranzgefäße', 'Herzkranzarterien'],
    'Herzkranzgefäße',
    'Sie zweigen direkt hinter dem Ausgang der linken Kammer ab und umgeben das Herz wie ein Kranz. Der Herzmuskel braucht selbst viel Sauerstoff.',
    'Verengt sich eines dieser Gefäße, wird ein Teil des Herzmuskels schlechter versorgt. Das kann sich als Schmerz im Brustkorb bemerkbar machen.',
  ),
  ke.mc(
    'infarkt',
    'Wie entsteht ein Herzinfarkt?',
    'Ein Herzkranzgefäß verstopft, der Herzmuskel hungert',
    [
      'Die Herzklappen schließen sich viel zu schnell',
      'Das Blut wird zu dünn und tritt aus dem Herzen aus',
      'Die Lunge pumpt zu wenig Blut in den Körper',
    ],
    'Ohne Sauerstoff stirbt der betroffene Muskelbereich ab. Deshalb muss die Durchblutung möglichst schnell wiederhergestellt werden.',
    'Häufig entsteht der Verschluss an einer Stelle, die durch Ablagerungen schon verengt war. Vorbeugung senkt das Risiko.',
  ),
  ke.cloze(
    'bluthochdruck-luecke',
    'Ergänze den Fachbegriff.',
    'Ist der Blutdruck dauerhaft zu hoch, spricht man von ___.',
    [['Bluthochdruck', 'Hypertonie']],
    'Er bleibt oft lange unbemerkt und schädigt Gefäße, Herz und Nieren.',
    'Deshalb ist regelmäßiges Messen wichtig. Gesunde Ernährung, Bewegung und Verzicht auf Rauchen können den Druck senken.',
  ),
)

// ═══ Export ══════════════════════════════════════════════════════════════════

export const BIOLOGIE_K7_NEU_ERG_A_GENERATORS: Record<string, Topic['generate']> = {
  'bi-k7-lb1-mikroben__neu': MIKROBEN,
  'bi-k7-lb1-bakterien-bau': BAKTERIEN_BAU,
  'bi-k7-lb1-viren': VIREN,
  'bi-k7-lb1-hygiene__neu': HYGIENE,
  'bi-k7-lb2-blut__neu': BLUT,
  'bi-k7-lb2-herz__neu': HERZ,
  'bi-k7-lb2-gefaesse': GEFAESSE,
  'bi-k7-lb2-immun__neu': IMMUN,
  'bi-k7-lb2-puls-blutdruck': PULS,
  'bi-k7-lb2-kreislauf-gesundheit': KREISLAUF_GESUND,
}
