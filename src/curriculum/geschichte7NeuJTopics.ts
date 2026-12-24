/**
 * Geschichte K7, Lernbereich 3 „Beschränkung der Alleinherrschaft“: neue Aufgaben (`__neu`-Kopien und drei
 * bisher leere Themen, Paket J). Gesperrt bis zur Freigabe.
 * Belege: docs/lehrplan-mapping/geschichte-belege-j.md
 *
 * Übersetzte Quellen sind eigene Übersetzungen und als solche gekennzeichnet; selbst geschriebene
 * Texte tragen den Hinweis „erfundener Beispieltext“.
 */
import type { Rng } from '../lib/rng'
import {
  bioFw,
  classifySlotsTask,
  matchTermsTask,
  mcTask,
  multiPickTask,
  pick,
  shuffle,
  sortChronologyTask,
} from './biologieHelpers'
import { constitutionTask, type CsSchemeInput } from './constitutionTaskHelpers'
import { historyMapTask } from './historyMapTaskHelpers'
import { sourceAnalysisTask } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, textTask } from './taskHelpers'
import { timelineTask } from './timelineTaskHelpers'
import type { Fachwissen, Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen, Aufgabe, gemeinsamer Fakt (höchstens einmal je Runde)] */
type Entry = [key: string, fachwissen: Fachwissen, build: Build, fact?: string]

const pool =
  (topic: string, entries: Entry[]): Topic['generate'] =>
  (rng) => {
    const [key, fachwissen, build, fact] = pick(rng, entries)
    const task = build(rng)
    return {
      ...task,
      fachwissen,
      dedupeKey: `ge:k7j:${topic}:${key}`,
      contentIds: [`ge:k7j:${topic}:${fact ?? key}`],
    }
  }

const wiki = (title: string, text: string): Fachwissen =>
  bioFw(text, `Wikipedia: ${title}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`)

/* Platzhalter: `pool` setzt das Fachwissen jeder Aufgabe. */
const NONE: Fachwissen = { text: '', quelle: '', url: '' }

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  mcTask(rng, { question, correct, wrong, explanation, fachwissen: NONE })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => (rng) =>
  multiPickTask(rng, { question, correct, wrong, explanation, fachwissen: NONE })

const match = (
  question: string,
  pairs: Array<[string, string]>,
  distractor: string,
  explanation: string,
): Build => (rng) =>
  matchTermsTask(rng, {
    question,
    terms: pairs.map((p) => p[0]),
    meanings: pairs.map((p) => p[1]),
    distractor,
    solution: pairs.map((p) => `${p[0]} – ${p[1]}`).join('; '),
    explanation,
    fachwissen: NONE,
  })

/** `items`: [Aussage, Index der Kategorie] */
const classify = (
  question: string,
  categories: string[],
  items: Array<[string, number]>,
  explanation: string,
): Build => (rng) => {
  const mixed = shuffle(rng, items)
  return classifySlotsTask(rng, {
    question,
    slotLabels: categories,
    itemLabels: mixed.map((i) => i[0]),
    correctSlots: mixed.map((i) => i[1]),
    solution: items.map((i) => `${i[0]}: ${categories[i[1]]}`).join('; '),
    explanation,
    fachwissen: NONE,
  })
}

const sort = (question: string, labels: string[], explanation: string): Build => (rng) =>
  sortChronologyTask(rng, {
    question,
    labels,
    solution: labels.join(' → '),
    explanation,
    fachwissen: NONE,
  })

const cause = (question: string, pairs: Array<[string, string]>, explanation: string): Build => (rng) => {
  const left = shuffle(rng, pairs.map((p, i) => ({ id: `u${i}`, label: p[0] })))
  const right = shuffle(rng, pairs.map((p, i) => ({ id: `f${i}`, label: p[1] })))
  return causeEffectTask({
    question,
    left,
    right,
    correctLinks: Object.fromEntries(pairs.map((_, i) => [`u${i}`, `f${i}`])),
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
  })
}

const write = (question: string, accepted: string[], explanation: string): Build => () =>
  textTask({ question, accepted, solution: accepted[0]!, explanation })

const invented = (title: string) => ({
  author: 'TaskTrophy',
  title,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

/* ------------------------------------------------------------------ Schemata */

/** Verfassung der USA in der Fassung von 1787 (vor dem 17. Zusatzartikel: Senat durch die Staatenparlamente). */
const USA_1787: CsSchemeInput = {
  title: 'Verfassung der USA',
  year: '1787',
  boxes: [
    { id: 'praesident', label: 'Präsident', row: 0, col: 0 },
    { id: 'gericht', label: 'Oberstes|Gericht', row: 0, col: 2 },
    { id: 'wahlmaenner', label: 'Wahl-|männer', row: 1, col: 0, group: true },
    { id: 'senat', label: 'Senat', row: 1, col: 1 },
    { id: 'haus', label: 'Repräsen-|tantenhaus', row: 1, col: 2 },
    { id: 'staaten', label: 'Parlamente der Staaten', row: 2, col: 0, span: 2 },
    { id: 'volk', label: 'Wahl-|berechtigte', row: 2, col: 2, group: true },
  ],
  relations: [
    { from: 'volk', to: 'haus', kind: 'waehlt' },
    { from: 'staaten', to: 'senat', kind: 'waehlt' },
    { from: 'wahlmaenner', to: 'praesident', kind: 'waehlt' },
    { from: 'praesident', to: 'gericht', kind: 'ernennt' },
    { from: 'staaten', to: 'wahlmaenner', kind: 'entsendet' },
  ],
}

/** Verfassung Frankreichs von 1791 (vereinfacht). */
const FRANKREICH_1791: CsSchemeInput = {
  title: 'Konstitutionelle Monarchie in Frankreich',
  year: '1791',
  boxes: [
    { id: 'koenig', label: 'König', row: 0, col: 0 },
    { id: 'nv', label: 'National-|versammlung', row: 0, col: 2 },
    { id: 'minister', label: 'Minister', row: 1, col: 0 },
    { id: 'wahlmaenner', label: 'Wahl-|männer', row: 1, col: 2, group: true },
    { id: 'richter', label: 'Richter', row: 2, col: 0 },
    { id: 'aktiv', label: 'Aktiv-|bürger', row: 2, col: 2, group: true },
  ],
  relations: [
    { from: 'koenig', to: 'minister', kind: 'ernennt' },
    { from: 'koenig', to: 'nv', kind: 'kontrolliert' },
    { from: 'aktiv', to: 'wahlmaenner', kind: 'waehlt' },
    { from: 'wahlmaenner', to: 'nv', kind: 'waehlt' },
    { from: 'wahlmaenner', to: 'richter', kind: 'waehlt' },
  ],
}

/** England nach 1689 (stark vereinfacht). */
const ENGLAND_1689: CsSchemeInput = {
  title: 'England nach der Bill of Rights',
  year: 'um 1700',
  boxes: [
    { id: 'krone', label: 'König und Königin', row: 0, col: 0.5, span: 2 },
    { id: 'oberhaus', label: 'Oberhaus', row: 1, col: 0 },
    { id: 'unterhaus', label: 'Unterhaus', row: 1, col: 2 },
    { id: 'adel', label: 'Adlige und Bischöfe', row: 2, col: 0, group: true },
    { id: 'waehler', label: 'Männer mit Besitz', row: 2, col: 2, group: true },
  ],
  relations: [
    { from: 'adel', to: 'oberhaus', kind: 'bildet' },
    { from: 'waehler', to: 'unterhaus', kind: 'waehlt' },
    { from: 'krone', to: 'unterhaus', kind: 'beruft' },
    { from: 'unterhaus', to: 'krone', kind: 'gewaehrt' },
  ],
}

/* ------------------------------------------------------------------ Überblick */

const UEB = {
  wege: wiki(
    'Verfassungsstaat',
    'In vielen Ländern wurde über Jahrhunderte darum gestritten, was ein Herrscher darf. Die Wege dorthin verliefen verschieden, mit Verhandlungen, Aufständen und Kriegen. Ergebnisse wurden oft schriftlich festgehalten, damit man sich später darauf berufen konnte.',
  ),
  gewalten: wiki(
    'Gewaltenteilung',
    'Wer Macht hat, kann sie auch missbrauchen. Deshalb überlegten Denker wie Locke und Montesquieu, wie sich Macht begrenzen lässt. Ihre Schriften wurden in Europa und Nordamerika viel gelesen.',
  ),
  rechte: wiki(
    'Grundrechte',
    'Grundrechte stehen heute in vielen Verfassungen. In Deutschland finden sie sich am Anfang des Grundgesetzes. Gerichte prüfen, ob der Staat sie beachtet.',
  ),
  presse: bioFw(
    'Schülerzeitungen und große Medien berichten über das, was viele betrifft. Dabei stoßen manchmal die Interessen verschiedener Menschen aufeinander. Das Grundgesetz regelt in Artikel 5, was dann gilt.',
    'Gesetze im Internet: Grundgesetz Art. 5',
    'https://www.gesetze-im-internet.de/gg/art_5.html',
  ),
}

const ueberblick = pool('ueb', [
  [
    'tl-wege',
    UEB.wege,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die drei Ereignisse an ihre Stelle auf dem Zeitstrahl.',
        axis: { min: 1150, max: 1850, step: 1, tickStep: 100 },
        events: [
          { label: 'Die USA erklären sich unabhängig', year: 1776, tolerance: 30 },
          { label: 'Magna Carta in England', year: 1215, tolerance: 40 },
          { label: 'Bill of Rights in England', year: 1689, tolerance: 30 },
        ],
        solution: '1215 Magna Carta, 1689 Bill of Rights, 1776 Unabhängigkeit',
        explanation: 'Zwischen der Magna Carta und der Bill of Rights liegen fast 500 Jahre. Die amerikanische Erklärung folgte nicht einmal hundert Jahre später.',
      }),
    'daten',
  ],
  [
    'sort-wege',
    UEB.wege,
    sort(
      'Ordne die Ereignisse zeitlich. Beginne mit dem ältesten.',
      [
        'Das englische Parlament beschließt die Bill of Rights',
        'Die nordamerikanischen Kolonien erklären ihre Unabhängigkeit',
        'Die USA geben sich eine Bundesverfassung',
        'In Frankreich werden Menschen- und Bürgerrechte erklärt',
      ],
      'Bill of Rights 1689, Unabhängigkeitserklärung 1776, Verfassung 1787, französische Erklärung 1789.',
    ),
    'daten',
  ],
  [
    'span-jahre',
    UEB.wege,
    () =>
      timelineTask({
        mode: 'span',
        question: 'Markiere den Zeitraum von der Unabhängigkeitserklärung der USA bis zur französischen Erklärung der Menschenrechte.',
        axis: { min: 1650, max: 1850, step: 1, tickStep: 50 },
        from: 1776,
        to: 1789,
        tolerance: 5,
        solution: 'von 1776 bis 1789',
        explanation: 'Nur 13 Jahre liegen zwischen beiden Erklärungen. Viele Franzosen verfolgten die Ereignisse in Amerika aufmerksam.',
      }),
    'daten',
  ],
  [
    'class-land',
    UEB.wege,
    classify(
      'In welchem Land geschah das?',
      ['England', 'USA', 'Frankreich'],
      [
        ['Ein Parlament legt neuen Herrschern Bedingungen vor', 0],
        ['Kolonien lösen sich von einem König jenseits des Ozeans', 1],
        ['Abgeordnete des Dritten Standes nennen sich Nationalversammlung', 2],
        ['Ein gewählter Präsident tritt an die Spitze des Staates', 1],
        ['Eine große Burg in der Hauptstadt, ein Gefängnis, wird gestürmt', 2],
        ['Ein König wird im Bürgerkrieg besiegt und hingerichtet', 0],
      ],
      'England begrenzte die Krone durch das Parlament, die USA gründeten eine Republik, Frankreich stürzte die alte Ständeordnung.',
    ),
  ],
  [
    'class-mittel',
    UEB.gewalten,
    classify(
      'Womit wird die Macht hier begrenzt?',
      ['Aufgaben aufteilen', 'Rechte zusichern', 'Amtszeit befristen'],
      [
        ['Das Parlament macht Gesetze, die Regierung führt sie aus', 0],
        ['Richter urteilen unabhängig von der Regierung', 0],
        ['Jeder darf seine Meinung sagen', 1],
        ['Niemand darf ohne gesetzlichen Grund eingesperrt werden', 1],
        ['Der Präsident wird nur für vier Jahre gewählt', 2],
        ['Die Abgeordneten müssen sich nach einigen Jahren neu wählen lassen', 2],
      ],
      'Verfassungen nutzen mehrere Mittel zugleich: Sie teilen Aufgaben, sichern Rechte und geben Ämter nur auf Zeit.',
    ),
    'gewalten',
  ],
  [
    'match-dok',
    UEB.wege,
    match(
      'Ordne jedem Dokument seinen Kern zu.',
      [
        ['Magna Carta', 'Barone ringen dem König Zusagen ab'],
        ['Bill of Rights', 'Parlament bindet die Krone an Gesetze'],
        ['Verfassung von 1787', 'Bundesstaat mit Präsident und Kongress'],
        ['Erklärung von 1789', 'Freiheit und Gleichheit als Menschenrechte'],
      ],
      'Kaiserkrönung in Paris',
      'Die Magna Carta (1215) schützte vor allem den Adel. Die späteren Dokumente richteten Staaten neu aus oder nannten Rechte für viele.',
    ),
  ],
  [
    'match-zitat',
    UEB.wege,
    match(
      'Aus welchem Dokument stammt der Satz? (eigene, gekürzte Übersetzungen)',
      [
        ['Bill of Rights (England)', 'Geld für die Krone ohne Bewilligung des Parlaments ist ungesetzlich.'],
        ['Unabhängigkeitserklärung (USA)', 'Regierungen erhalten ihre gerechte Macht aus der Zustimmung der Regierten.'],
        ['Erklärung von 1789 (Frankreich)', 'Die Menschen werden frei und gleich an Rechten geboren und bleiben es.'],
      ],
      'Der König ist niemandem außer Gott Rechenschaft schuldig.',
      'England sprach vom Parlament und vom Geld, Amerika von der Zustimmung, Frankreich von Freiheit und Gleichheit. Der vierte Satz passt zum Absolutismus.',
    ),
    'zitate',
  ],
  [
    'sa-gg',
    UEB.presse,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Lies Sätze aus Artikel 5 des Grundgesetzes.',
        statement: 'Die Freiheit der Meinung und der Presse hat auch Grenzen.',
        source: {
          author: 'Parlamentarischer Rat',
          title: 'Grundgesetz, Artikel 5 (Auszüge)',
          year: 1949,
          reference: 'gesetze-im-internet.de/gg/art_5.html',
          kind: 'original',
        },
        segments: [
          { text: 'Jeder hat das Recht, seine Meinung in Wort, Schrift und Bild frei zu äußern und zu verbreiten […].' },
          { text: 'Eine Zensur findet nicht statt.' },
          { text: 'Diese Rechte finden ihre Schranken in den Vorschriften der allgemeinen Gesetze, den gesetzlichen Bestimmungen zum Schutze der Jugend und in dem Recht der persönlichen Ehre.', evidence: true },
          { text: 'Kunst und Wissenschaft, Forschung und Lehre sind frei.' },
        ],
        solution: 'Satz 3',
        explanation: 'Gesetze, Jugendschutz und die Ehre anderer setzen Grenzen. Beleidigungen sind also nicht geschützt.',
      }),
    'presse',
  ],
  [
    'multi-zeitung',
    UEB.presse,
    multi(
      'Eine Schülerin kritisiert in der Schülerzeitung eine Regel der Schule. Was trifft zu?',
      ['Sachliche Kritik an einer Regel ist erlaubt', 'Beleidigungen sind auch dort verboten'],
      ['Gedruckt werden darf nur Lob für die Schule', 'Wer anderer Ansicht ist, darf sie nicht äußern'],
      'Meinungsfreiheit gilt auch für Jugendliche. Sie endet dort, wo andere in ihrer Ehre verletzt werden.',
    ),
    'presse',
  ],
  [
    'write-volk',
    UEB.gewalten,
    write(
      'Wie nennt man den Grundsatz, dass alle Staatsgewalt vom Volk ausgeht? (ein Wort)',
      ['Volkssouveränität', 'die Volkssouveränität'],
      'Souveränität bedeutet höchste Gewalt. Bei der Volkssouveränität liegt sie beim Volk, nicht bei einem Monarchen.',
    ),
    'volkssouveraenitaet',
  ],
  [
    'write-teilung',
    UEB.gewalten,
    write(
      'Wie nennt man die Verteilung der Staatsmacht auf Gesetzgebung, Regierung und Gerichte? (ein Wort)',
      ['Gewaltenteilung', 'die Gewaltenteilung', 'Gewaltentrennung'],
      'Bei der Gewaltenteilung kontrollieren sich die drei Gewalten gegenseitig.',
    ),
    'gewalten',
  ],
  [
    'ce-geld',
    UEB.wege,
    cause(
      'In allen drei Ländern spielte Geld eine Rolle. Ordne zu.',
      [
        ['Ein englischer König will Geld ohne Zustimmung eintreiben', 'Das Parlament wehrt sich und beruft sich auf alte Rechte'],
        ['London erhebt Abgaben in Kolonien ohne eigene Abgeordnete', 'Die Kolonisten protestieren und boykottieren Waren'],
        ['Die französische Krone ist hoch verschuldet', 'Der König muss die Generalstände einberufen'],
      ],
      'Wer Steuern zahlen soll, will mitreden. Aus dem Streit um Geld wurde jeweils ein Streit um die Macht.',
    ),
    'geld',
  ],
  [
    'mc-gemeinsam',
    UEB.wege,
    mc(
      'Was haben die Umbrüche in England, Nordamerika und Frankreich gemeinsam?',
      'Herrschaft sollte an Regeln und an Zustimmung gebunden werden',
      [
        'Das Königtum wurde in allen drei Ländern sofort für immer beseitigt',
        'Danach durften alle Erwachsenen wählen und selbst gewählt werden',
        'Die Kirche übernahm in allen drei Ländern anschließend die Regierung',
      ],
      'England behielt die Monarchie, und überall blieben viele Menschen ohne Wahlrecht. Gemeinsam ist die Bindung der Macht.',
    ),
  ],
  [
    'multi-ohne',
    UEB.rechte,
    multi(
      'Wer blieb um 1790 trotz neuer Freiheitsrechte meist ohne politische Mitbestimmung?',
      ['Frauen', 'versklavte Menschen in den USA'],
      ['Männer mit großem Grundbesitz', 'Mitglieder des englischen Oberhauses'],
      'Die neuen Rechte galten zunächst vor allem für Männer mit Besitz. Andere Gruppen mussten noch lange dafür kämpfen.',
    ),
    'ausschluss',
  ],
  [
    'sa-meinungen',
    UEB.gewalten,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Vier Stimmen über Macht. Ordne die passenden Sätze zu.',
        source: invented('Gespräch in der Klasse'),
        categories: ['für begrenzte Macht', 'für unbegrenzte Macht'],
        segments: [
          { text: 'Wer Gesetze macht, sollte nicht auch selbst darüber richten.', category: 'für begrenzte Macht' },
          { text: 'Ein starker Herrscher braucht niemanden zu fragen.', category: 'für unbegrenzte Macht' },
          { text: 'Heute in der Pause hat es geregnet.' },
          { text: 'Auch wer regiert, muss sich an die Gesetze halten.', category: 'für begrenzte Macht' },
          { text: 'Der König allein soll entscheiden, was Recht ist.', category: 'für unbegrenzte Macht' },
          { text: 'Die Stunde beginnt um acht Uhr.' },
        ],
        solution: 'Sätze 1 und 4 für begrenzte, Sätze 2 und 5 für unbegrenzte Macht',
        explanation: 'Gewaltenteilung und Bindung an Gesetze begrenzen Macht. Der Absolutismus sah den Herrscher als oberste Quelle des Rechts.',
      }),
  ],
])

/* ------------------------------------------------------------------ England */

const ENG = {
  barone: wiki(
    'Magna Carta',
    'König Johann von England hatte Krieg in Frankreich geführt und dafür hohe Abgaben verlangt. Mächtige Adlige, die Barone, lehnten sich dagegen auf. 1215 kam es zu einer schriftlichen Vereinbarung.',
  ),
  karl: wiki(
    'Englischer Bürgerkrieg',
    'Im 17. Jahrhundert stritten die Könige aus dem Haus Stuart immer wieder mit dem Parlament. Es ging um Geld, um Religion und um die Frage, wer das letzte Wort hat. Der Streit wurde schließlich auch mit Waffen ausgetragen.',
  ),
  revolution: wiki(
    'Glorious Revolution',
    'Jakob II. war katholisch, während die meisten Engländer protestantisch waren. Er wollte wie die französischen Könige möglichst allein regieren. Einige einflussreiche Männer suchten deshalb Hilfe in den Niederlanden.',
  ),
  bill: bioFw(
    'Nachdem Jakob II. geflohen war, legte das Parlament 1689 seine Bedingungen für die neuen Herrscher Wilhelm und Maria in einem Gesetz fest. Es zählt zuerst Vorwürfe gegen den früheren König auf. Danach folgen die Rechte, die künftig gelten sollten.',
    'Avalon Project: English Bill of Rights 1689',
    'https://avalon.law.yale.edu/17th_century/england.asp',
  ),
}

const BILL_SOURCE = {
  author: 'Englisches Parlament',
  title: 'Bill of Rights (Auszüge, eigene Übersetzung)',
  year: 1689,
  reference: 'Avalon Project, Yale Law School',
  kind: 'translation' as const,
}

const england = pool('eng', [
  [
    'sort-weg',
    ENG.karl,
    sort(
      'Ordne den Weg zur begrenzten Monarchie. Beginne mit dem ältesten Ereignis.',
      [
        'Die Barone zwingen König Johann zur Magna Carta',
        'Das Parlament legt Karl I. die Petition of Right vor',
        'Karl I. wird nach dem Bürgerkrieg hingerichtet',
        'Wilhelm von Oranien landet in England',
      ],
      'Magna Carta 1215, Petition of Right 1628, Hinrichtung 1649, Landung Wilhelms 1688.',
    ),
    'daten',
  ],
  [
    'tl-daten',
    ENG.karl,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Ereignisse auf den Zeitstrahl.',
        axis: { min: 1150, max: 1750, step: 1, tickStep: 100 },
        events: [
          { label: 'Die Bill of Rights wird Gesetz', year: 1689, tolerance: 15 },
          { label: 'Die Magna Carta wird besiegelt', year: 1215, tolerance: 40 },
          { label: 'König Karl I. wird hingerichtet', year: 1649, tolerance: 15 },
        ],
        solution: '1215 Magna Carta, 1649 Hinrichtung, 1689 Bill of Rights',
        explanation: 'Die großen Auseinandersetzungen liegen im 17. Jahrhundert. Die Magna Carta ist eine viel ältere Vorgeschichte.',
      }),
    'daten',
  ],
  [
    'span-republik',
    ENG.karl,
    () =>
      timelineTask({
        mode: 'span',
        question: 'Von der Hinrichtung Karls I. bis zur Rückkehr eines Königs hatte England keine Monarchie. Markiere diesen Zeitraum.',
        axis: { min: 1600, max: 1720, step: 1, tickStep: 20 },
        from: 1649,
        to: 1660,
        tolerance: 3,
        solution: 'von 1649 bis 1660',
        explanation: '1649 wurde England eine Republik, in der bald Oliver Cromwell das Sagen hatte. 1660 kehrte mit Karl II. die Monarchie zurück.',
      }),
    'republik',
  ],
  [
    'ce-streit',
    ENG.revolution,
    cause(
      'Ordne Ursache und Wirkung zu.',
      [
        ['Karl I. braucht Geld für den Krieg gegen die Schotten', 'Er muss nach vielen Jahren wieder ein Parlament einberufen'],
        ['Karl I. will mit Bewaffneten Abgeordnete verhaften', 'Der Streit mit dem Parlament wird zum Bürgerkrieg'],
        ['Jakob II. bekommt 1688 einen Sohn, der katholisch erzogen würde', 'Gegner des Königs rufen Wilhelm von Oranien ins Land'],
      ],
      'Geldnot, Gewalt gegen das Parlament und die Sorge vor einer katholischen Königsfamilie trieben die Ereignisse an.',
    ),
  ],
  [
    'sa-mc',
    ENG.barone,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Lies Sätze aus der Magna Carta.',
        statement: 'Auch der König sollte freie Männer nicht nach Belieben einsperren dürfen.',
        source: {
          author: 'König Johann von England',
          title: 'Magna Carta (Auszüge, eigene Übersetzung nach englischer Fassung)',
          year: 1215,
          reference: 'Kapitel 39 und 41',
          kind: 'translation',
        },
        segments: [
          { text: 'Kein freier Mann soll festgenommen oder eingekerkert […] werden, außer durch das rechtmäßige Urteil seiner Standesgenossen oder durch das Gesetz des Landes.', evidence: true },
          { text: 'Alle Kaufleute sollen sicher […] aus England ausreisen und nach England einreisen dürfen.' },
          { text: 'Sie dürfen sich dort zum Handel aufhalten und reisen, nach altem und rechtmäßigem Brauch.' },
          { text: 'In Kriegszeiten gilt dies nicht für Kaufleute aus dem feindlichen Land.' },
        ],
        solution: 'Satz 1',
        explanation: 'Eine Festnahme brauchte ein Urteil oder ein Gesetz. Der bloße Wille des Königs genügte nicht mehr.',
      }),
    'mc39',
  ],
  [
    'sa-bill',
    ENG.bill,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Worum geht es in den Sätzen der Bill of Rights? Ordne zu.',
        source: BILL_SOURCE,
        categories: ['Geld und Heer', 'Wahlen und Sitzungen', 'Strafen'],
        segments: [
          { text: 'Geld für die Krone darf nicht ohne Bewilligung des Parlaments erhoben werden.', category: 'Geld und Heer' },
          { text: 'Ein stehendes Heer in Friedenszeiten ist ohne Zustimmung des Parlaments gegen das Gesetz.', category: 'Geld und Heer' },
          { text: 'Die Wahl der Abgeordneten soll frei sein.', category: 'Wahlen und Sitzungen' },
          { text: 'Übermäßige Geldstrafen dürfen nicht verhängt werden.', category: 'Strafen' },
          { text: 'Parlamente sollen häufig abgehalten werden.', category: 'Wahlen und Sitzungen' },
          { text: 'Grausame und ungewöhnliche Strafen dürfen nicht verhängt werden.', category: 'Strafen' },
        ],
        solution: 'Sätze 1 und 2 Geld und Heer, 3 und 5 Wahlen und Sitzungen, 4 und 6 Strafen',
        explanation: 'Das Parlament sicherte sich Geld und Heer, schützte seine eigene Arbeit und begrenzte harte Strafen.',
      }),
    'bill',
  ],
  [
    'sa-rede',
    ENG.bill,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Prüfe an den Sätzen der Bill of Rights.',
        statement: 'Abgeordnete sollen im Parlament ohne Angst vor einer Anklage sprechen können.',
        source: BILL_SOURCE,
        segments: [
          { text: 'Die Freiheit der Rede und der Debatten im Parlament darf vor keinem Gericht und an keinem Ort außerhalb des Parlaments in Frage gestellt werden.', evidence: true },
          { text: 'Die Untertanen haben das Recht, Bittschriften an den König zu richten.' },
          { text: 'Die angemaßte Gewalt, Gesetze ohne das Parlament außer Kraft zu setzen, ist gesetzwidrig.' },
          { text: 'Übermäßige Kautionen sollen nicht verlangt werden.' },
        ],
        solution: 'Satz 1',
        explanation: 'Die Redefreiheit schützte Abgeordnete davor, für ihre Worte im Parlament verfolgt zu werden.',
      }),
    'bill',
  ],
  [
    'match-urkunden',
    ENG.karl,
    match(
      'Ordne den englischen Texten ihren Inhalt zu.',
      [
        ['Magna Carta', 'Zusagen des Königs an die Barone'],
        ['Petition of Right', 'Bitte des Parlaments gegen Abgaben ohne Zustimmung'],
        ['Habeas-Corpus-Akte', 'Schutz davor, ohne Richter festgehalten zu werden'],
        ['Bill of Rights', 'Rechte des Parlaments gegenüber neuen Herrschern'],
      ],
      'Verfassung mit einem gewählten Präsidenten',
      'Die Texte entstanden 1215, 1628, 1679 und 1689. Jeder setzte der Krone eine weitere Grenze.',
    ),
  ],
  [
    'class-nach',
    ENG.bill,
    classify(
      'Was durfte die Krone nach 1689, was nicht mehr?',
      ['weiterhin erlaubt', 'ohne Parlament verboten'],
      [
        ['Minister auswählen', 0],
        ['das Parlament einberufen', 0],
        ['im Namen des Landes mit anderen Staaten verhandeln', 0],
        ['Steuern erheben', 1],
        ['Gesetze außer Kraft setzen', 1],
        ['in Friedenszeiten ein stehendes Heer halten', 1],
      ],
      'Der König blieb mächtig. Für Geld, Gesetze und ein Heer im Frieden brauchte er aber das Parlament.',
    ),
  ],
  [
    'mc-glorreich',
    ENG.revolution,
    mc(
      'Warum nannte man den Machtwechsel von 1688/89 „glorreich“?',
      'In England verlief er im Vergleich zum Bürgerkrieg fast ohne Blut',
      [
        'Jakob II. besiegte das Heer des Parlaments in einer großen Schlacht',
        'England eroberte bei dieser Gelegenheit die Niederlande und Irland',
        'Der König gab freiwillig alle Macht an das ganze englische Volk ab',
      ],
      'Jakobs Truppen leisteten wenig Widerstand. In Irland und Schottland wurde allerdings gekämpft.',
    ),
    'glorious',
  ],
  [
    'mc-frei',
    ENG.barone,
    mc(
      'Die Magna Carta schützte den „freien Mann“. Wer war damit 1215 meist nicht gemeint?',
      'die unfreien Bauern, also ein großer Teil der Menschen',
      [
        'die Barone, die den König gerade unter Druck setzten',
        'die Bischöfe und die Äbte der großen Klöster im Land',
        'die freien Ritter mit eigenem Land und eigenen Rechten',
      ],
      'Die Magna Carta war zuerst eine Vereinbarung zwischen König und Mächtigen. Erst später deutete man sie als Recht für alle.',
    ),
  ],
  [
    'mc-spaeter',
    ENG.barone,
    mc(
      'Warum wurde die Magna Carta im 17. Jahrhundert wieder wichtig?',
      'Gegner des Königs beriefen sich auf sie als altes Recht',
      [
        'Der König wollte mit ihr das Parlament für immer auflösen',
        'Sie gab nun allen Frauen das Recht, Abgeordnete zu wählen',
        'Sie war damals zur neuen Verfassung Frankreichs geworden',
      ],
      'Juristen und Abgeordnete lasen die alte Urkunde als Beweis, dass auch Könige an Recht gebunden sind.',
    ),
  ],
  [
    'multi-bill',
    ENG.bill,
    multi(
      'Was verlangte die Bill of Rights von 1689?',
      ['freie Wahlen zum Parlament', 'keine übermäßig hohen Kautionen'],
      ['ein gleiches Wahlrecht für alle Erwachsenen', 'die Krone auch für katholische Bewerber'],
      'Wählen durften nur wenige Männer mit Besitz. Katholiken wurden von der Thronfolge ausgeschlossen.',
    ),
    'bill',
  ],
  [
    'write-unterhaus',
    ENG.karl,
    write(
      'Wie heißt das Haus des englischen Parlaments, in dem die gewählten Abgeordneten sitzen?',
      ['Unterhaus', 'das Unterhaus', 'House of Commons', 'Commons'],
      'Das Unterhaus (House of Commons) wurde gewählt, im Oberhaus saßen Adlige und Bischöfe.',
    ),
  ],
  [
    'write-cromwell',
    ENG.karl,
    write(
      'Wer hatte in England in der Zeit ohne König bald das Sagen? (Nachname genügt)',
      ['Cromwell', 'Oliver Cromwell'],
      'Oliver Cromwell war Heerführer des Parlaments und regierte ab 1653 als Lordprotektor.',
    ),
    'republik',
  ],
])

/* ------------------------------------------------------------------ Konstitutionelle Monarchie */

const KON = {
  form: wiki(
    'Konstitutionelle Monarchie',
    'Europäische Monarchien waren sehr verschieden aufgebaut. Manche Herrscher regierten weitgehend allein, andere mussten sich mit Ständen oder Parlamenten einigen. Im 17. und 18. Jahrhundert wurde viel über die beste Form gestritten.',
  ),
  frankreich: wiki(
    'Französische Verfassung von 1791',
    'Die Nationalversammlung arbeitete seit 1789 an einer neuen Ordnung für Frankreich. Im September 1791 trat die Verfassung in Kraft. Der König legte einen Eid auf sie ab.',
  ),
  wahl: wiki(
    'Zensuswahlrecht',
    'Viele Verfassungen um 1800 unterschieden zwischen Menschen mit und ohne Stimme. Die Verfasser hielten Besitz oft für ein Zeichen von Unabhängigkeit. Darüber wurde schon damals gestritten.',
  ),
  vergleich: wiki(
    'Verfassungsstaat',
    'England und Frankreich gingen verschiedene Wege, um die Macht ihrer Könige zu begrenzen. Der Vergleich zeigt, dass es dafür nicht nur ein Modell gab. Über die Vorzüge der beiden Wege wurde schon um 1790 gestritten.',
  ),
  england: wiki(
    'Parlament des Vereinigten Königreichs',
    'Das englische Parlament besteht bis heute aus zwei Häusern. Seine Rechte sind in vielen Gesetzen und Gewohnheiten über Jahrhunderte gewachsen. Eine einzelne Verfassungsurkunde gibt es nicht.',
  ),
}

const V1791 = {
  author: 'Verfassunggebende Nationalversammlung',
  title: 'Französische Verfassung (Auszüge, eigene Übersetzung)',
  year: 1791,
  reference: 'Conseil constitutionnel: Constitution de 1791, Titel III',
  kind: 'translation' as const,
}

const konstitutionell = pool('kon', [
  [
    'cs-gewalten',
    KON.frankreich,
    () =>
      constitutionTask({
        mode: 'classify',
        scheme: FRANKREICH_1791,
        categories: ['macht Gesetze', 'führt Gesetze aus', 'spricht Recht'],
        answers: { nv: 'macht Gesetze', koenig: 'führt Gesetze aus', minister: 'führt Gesetze aus', richter: 'spricht Recht', wahlmaenner: 'keine', aktiv: 'keine' },
        question: 'Ordne die Kästen den drei Gewalten zu. Wer nur wählt, gehört zu keiner davon.',
        solution: 'Nationalversammlung: Gesetze; König und Minister: Ausführung; Richter: Rechtsprechung',
        explanation: '1791 waren die Gewalten getrennt. Der König leitete die Ausführung, die Gesetze beschloss die Versammlung.',
      }),
    'schema1791',
  ],
  [
    'cs-pfeile',
    KON.frankreich,
    () =>
      constitutionTask({
        mode: 'arrows',
        scheme: {
          ...FRANKREICH_1791,
          relations: [
            { from: 'koenig', to: 'minister', kind: 'ernennt', missing: true },
            { from: 'koenig', to: 'nv', kind: 'kontrolliert', missing: true },
            { from: 'aktiv', to: 'wahlmaenner', kind: 'waehlt', missing: true },
            { from: 'wahlmaenner', to: 'nv', kind: 'waehlt', missing: true },
            { from: 'wahlmaenner', to: 'richter', kind: 'waehlt' },
          ],
        },
        kinds: ['waehlt', 'ernennt', 'kontrolliert'],
        question: 'Ergänze vier Pfeile für Frankreich 1791. „Kontrolliert“ meint: kann Gesetze eine Zeit lang aufhalten.',
        solution: 'König ernennt Minister und kontrolliert die Nationalversammlung; Aktivbürger wählen Wahlmänner; diese wählen die Nationalversammlung',
        explanation: 'Die Bürger wählten nicht direkt, sondern zuerst Wahlmänner. Der König konnte Gesetze eine Zeit lang aufhalten.',
      }),
    'schema1791',
  ],
  [
    'cs-orte',
    KON.frankreich,
    () =>
      constitutionTask({
        mode: 'place',
        scheme: FRANKREICH_1791,
        blanks: ['koenig', 'nv', 'wahlmaenner', 'aktiv'],
        distractors: ['Präsident', 'Senat'],
        question: 'Setze die richtigen Begriffe in die leeren Kästen der Verfassung von 1791 ein.',
        solution: 'König, Nationalversammlung, Wahlmänner, Aktivbürger',
        explanation: 'Der König ernannte die Minister. Die Aktivbürger wählten Wahlmänner, die dann die Nationalversammlung bestimmten.',
      }),
    'schema1791',
  ],
  [
    'cs-england',
    KON.england,
    () =>
      constitutionTask({
        mode: 'place',
        scheme: ENGLAND_1689,
        blanks: ['krone', 'oberhaus', 'unterhaus', 'waehler'],
        distractors: ['Präsident', 'Generalstände'],
        question: 'So arbeiteten Krone und Parlament in England nach 1689. „Gewährt“ meint hier: bewilligt Geld. Setze die Begriffe ein.',
        solution: 'König und Königin, Oberhaus, Unterhaus, Männer mit Besitz',
        explanation: 'Adlige und Bischöfe saßen im Oberhaus. Die Abgeordneten des Unterhauses wurden von Männern mit Besitz gewählt und bewilligten die Steuern.',
      }),
    'schema1689',
  ],
  [
    'class-form',
    KON.form,
    classify(
      'Absolute oder konstitutionelle Monarchie?',
      ['absolute Monarchie', 'konstitutionelle Monarchie'],
      [
        ['Für neue Steuern braucht der König die Zustimmung einer Volksvertretung', 1],
        ['Der König macht Gesetze allein', 0],
        ['Eine Verfassung oder Grundgesetze binden den König', 1],
        ['Der König sieht sich nur Gott verantwortlich', 0],
        ['Gewählte Abgeordnete beschließen die Gesetze mit', 1],
        ['Der König ist oberster Richter und entscheidet nach seinem Willen', 0],
      ],
      'Der Unterschied liegt darin, ob der Monarch an Regeln gebunden ist und andere mitentscheiden.',
    ),
    'form',
  ],
  [
    'class-vergleich',
    KON.vergleich,
    classify(
      'England nach 1689 oder Frankreich 1791?',
      ['England', 'Frankreich'],
      [
        ['Die Regeln stehen verteilt in Gesetzen und Gewohnheiten', 0],
        ['Die Regeln stehen in einer geschlossenen Verfassungsurkunde', 1],
        ['Das Parlament hat zwei Häuser, eines für Adel und Bischöfe', 0],
        ['Es gibt eine einzige Kammer, ohne eigenes Haus für den Adel', 1],
        ['Diese Ordnung wurde schon nach etwa einem Jahr gestürzt', 1],
        ['Diese Monarchie mit Parlament besteht in Grundzügen bis heute', 0],
      ],
      'England entwickelte seine Ordnung schrittweise. Frankreich schrieb 1791 alles neu auf, stürzte den König aber schon 1792.',
    ),
  ],
  [
    'match-organe',
    KON.frankreich,
    match(
      'Frankreich 1791: Wer hatte welche Aufgabe?',
      [
        ['Nationalversammlung', 'beschließt die Gesetze'],
        ['König', 'kann Gesetze eine Zeit lang aufhalten'],
        ['Richter', 'urteilen und werden auf Zeit gewählt'],
        ['Wahlmänner', 'bestimmen die Abgeordneten'],
      ],
      'löst die Versammlung nach Belieben auf',
      'Der König konnte die Nationalversammlung nach der Verfassung von 1791 nicht auflösen.',
    ),
  ],
  [
    'ce-1791',
    KON.wahl,
    cause(
      'Ordne Ursache und Wirkung zu.',
      [
        ['Das Veto des Königs wirkt nur aufschiebend', 'Er kann ein Gesetz verzögern, aber nicht für immer verhindern'],
        ['Das Wahlrecht hängt von einer Mindeststeuer ab', 'Ärmere Männer dürfen nicht wählen'],
        ['Der König versucht 1791 zu fliehen und wird gefasst', 'Viele misstrauen ihm als Staatsoberhaupt'],
      ],
      'Die Verfassung begrenzte den König, schloss aber viele Menschen aus und ruhte auf einem Monarchen, dem man misstraute.',
    ),
    'veto',
  ],
  [
    'sa-macht',
    KON.frankreich,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Schützt der Satz den König oder begrenzt er ihn?',
        source: V1791,
        categories: ['schützt den König', 'begrenzt den König'],
        segments: [
          { text: 'Die Person des Königs ist unverletzlich und heilig.', category: 'schützt den König' },
          { text: 'In Frankreich gibt es keine Gewalt, die über dem Gesetz steht.', category: 'begrenzt den König' },
          { text: 'Die Königswürde ist unteilbar und wird […] erblich übertragen.', category: 'schützt den König' },
          { text: 'Der König herrscht nur durch das Gesetz, und nur im Namen des Gesetzes kann er Gehorsam verlangen.', category: 'begrenzt den König' },
        ],
        solution: 'Sätze 1 und 3 schützen, Sätze 2 und 4 begrenzen',
        explanation: 'Der König behielt eine besondere Stellung, stand aber nicht mehr über dem Gesetz.',
      }),
    'sa1791',
  ],
  [
    'sa-gesetz',
    KON.frankreich,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Lies Sätze aus der Verfassung von 1791.',
        statement: 'Auch nach 1791 erbte man den Thron, und Frauen waren davon ausgeschlossen.',
        source: V1791,
        segments: [
          { text: 'Die Königswürde […] wird in männlicher Linie vererbt […]; Frauen und ihre Nachkommen sind für immer ausgeschlossen.', evidence: true },
          { text: 'Die Person des Königs ist unverletzlich und heilig.' },
          { text: 'Sein einziger Titel ist König der Franzosen.' },
          { text: 'Die Beschlüsse der gesetzgebenden Versammlung werden dem König vorgelegt, der seine Zustimmung verweigern kann.' },
        ],
        solution: 'Satz 1',
        explanation: 'Die Verfassung sprach von Gleichheit, doch Frauen konnten weder den Thron erben noch wählen.',
      }),
  ],
  [
    'write-veto',
    KON.form,
    write(
      'Wie nennt man das Recht, ein beschlossenes Gesetz abzulehnen oder aufzuhalten? (lateinisches Wort)',
      ['Veto', 'Vetorecht', 'das Veto', 'Veto-Recht'],
      'Veto ist lateinisch und heißt „ich verbiete“. 1791 wirkte das Veto des Königs nur aufschiebend.',
    ),
    'veto',
  ],
  [
    'write-aktiv',
    KON.wahl,
    write(
      'Wie nannte man 1791 in Frankreich die Männer, die genug Steuern zahlten, um zu wählen?',
      ['Aktivbürger', 'die Aktivbürger', 'Aktiv-Bürger', 'Aktive Bürger', 'Aktivbürgern'],
      'Die übrigen hießen Passivbürger. Sie hatten Bürgerrechte, aber keine Stimme bei den Wahlen.',
    ),
    'schema1791',
  ],
  [
    'mc-republik',
    KON.form,
    mc(
      'Was unterscheidet eine konstitutionelle Monarchie von einer Republik?',
      'An der Spitze des Staates steht weiterhin ein Monarch',
      [
        'In einer Monarchie mit Verfassung gibt es kein Parlament',
        'In einer Republik darf die Regierung keine Gesetze achten',
        'Eine Republik hat grundsätzlich keine Verfassungsurkunde',
      ],
      'In der Republik wird auch das Staatsoberhaupt gewählt. In der Monarchie wird das Amt meist vererbt.',
    ),
  ],
  [
    'mc-ohne',
    KON.wahl,
    mc(
      'Wer blieb nach der französischen Verfassung von 1791 ohne Wahlrecht?',
      'Frauen und Männer, die zu wenig Steuern zahlten',
      [
        'Frühere Adlige, die viel Land besaßen',
        'Handwerksmeister, die hohe Abgaben entrichteten',
        'Kaufleute, die in den Städten Häuser besaßen',
      ],
      'Auch Männer in häuslichem Dienst durften nicht wählen. Die Gleichheit vor dem Gesetz bedeutete noch keine gleiche Mitbestimmung.',
    ),
    'aktivbuerger',
  ],
  [
    'multi-merkmale',
    KON.form,
    multi(
      'Welche Merkmale hat eine konstitutionelle Monarchie?',
      ['Eine Verfassung oder Gesetze begrenzen den Monarchen', 'Eine Volksvertretung wirkt an Gesetzen mit'],
      ['Der Monarch wird alle vier Jahre neu gewählt', 'Der Monarch darf jedes Gesetz allein aufheben'],
      'Konstitution bedeutet Verfassung. Der Monarch bleibt, seine Macht ist aber geregelt.',
    ),
    'form',
  ],
])

/* ------------------------------------------------------------------ USA: Verfassung */

const USAV = {
  entstehung: wiki(
    'Verfassung der Vereinigten Staaten',
    'Nach dem Krieg waren die dreizehn Staaten nur locker verbunden. 1787 trafen sich 55 Delegierte in Philadelphia und berieten hinter verschlossenen Türen. Ihr Entwurf trat nach Zustimmung der Staaten in Kraft.',
  ),
  organe: bioFw(
    'Die Verfassung beginnt mit den Worten „We the People“. Ihre ersten drei Artikel behandeln nacheinander die drei Gewalten. Spätere Zusatzartikel haben den Text ergänzt.',
    'National Archives: Constitution of the United States',
    'https://www.archives.gov/founding-docs/constitution-transcript',
  ),
  debatte: bioFw(
    'Über den Entwurf wurde in allen Staaten heftig gestritten. Alexander Hamilton, James Madison und John Jay warben in einer Artikelserie, den Federalist Papers, für die Annahme. Kritiker fürchteten eine zu starke Zentrale.',
    'Avalon Project: Federalist No. 51',
    'https://avalon.law.yale.edu/18th_century/fed51.asp',
  ),
  grenzen: wiki(
    'Drei-Fünftel-Klausel',
    'Im Norden und im Süden der USA lebten die Menschen unter sehr unterschiedlichen Bedingungen. Im Süden arbeiteten viele Versklavte auf großen Plantagen. Die Delegierten suchten Kompromisse, damit alle Staaten dem Bund beitraten.',
  ),
}

const VERF_SOURCE = {
  author: 'Verfassungskonvent in Philadelphia',
  title: 'Verfassung der Vereinigten Staaten (Auszüge, eigene Übersetzung)',
  year: 1787,
  reference: 'National Archives, Washington',
  kind: 'translation' as const,
}

const usa = pool('usa', [
  [
    'cs-orte',
    USAV.organe,
    () =>
      constitutionTask({
        mode: 'place',
        scheme: USA_1787,
        blanks: ['praesident', 'gericht', 'senat', 'haus', 'wahlmaenner'],
        distractors: ['König', 'Ministerrat'],
        question: 'Setze die Begriffe in das Schema der Verfassung von 1787 ein.',
        solution: 'Präsident, Oberstes Gericht, Senat, Repräsentantenhaus, Wahlmänner',
        explanation: 'Das Repräsentantenhaus wählten die Bürger direkt, den Senat damals die Parlamente der Staaten. Wahlmänner bestimmten den Präsidenten.',
      }),
    'schema',
  ],
  [
    'cs-pfeile',
    USAV.organe,
    () =>
      constitutionTask({
        mode: 'arrows',
        scheme: {
          ...USA_1787,
          relations: USA_1787.relations!.map((r) => (r.from === 'staaten' && r.to === 'wahlmaenner' ? r : { ...r, missing: true })),
        },
        kinds: ['waehlt', 'ernennt'],
        question: 'USA 1787: Ergänze, wer wen wählt oder ernennt.',
        solution: 'Wahlberechtigte wählen das Repräsentantenhaus, Staatenparlamente den Senat, Wahlmänner den Präsidenten; der Präsident ernennt die Richter',
        explanation: 'Die Richter ernennt der Präsident mit Zustimmung des Senats. Seit 1913 wählt das Volk auch den Senat direkt.',
      }),
    'schema',
  ],
  [
    'cs-gewalten',
    USAV.organe,
    () =>
      constitutionTask({
        mode: 'classify',
        scheme: USA_1787,
        categories: ['Gesetzgebung', 'Ausführung', 'Rechtsprechung'],
        answers: { senat: 'Gesetzgebung', haus: 'Gesetzgebung', praesident: 'Ausführung', gericht: 'Rechtsprechung', wahlmaenner: 'keine', staaten: 'keine', volk: 'keine' },
        question: 'Welche Gewalt des Bundes üben die Kästen aus? Wer für den Bund nur wählt, bekommt „keine“.',
        solution: 'Senat und Repräsentantenhaus: Gesetzgebung; Präsident: Ausführung; Oberstes Gericht: Rechtsprechung',
        explanation: 'Senat und Repräsentantenhaus bilden zusammen den Kongress.',
      }),
    'schema',
  ],
  [
    'ce-ziele',
    USAV.entstehung,
    cause(
      'Welche Sorge führte zu welcher Regel?',
      [
        ['Der lockere Bund kann seine Schulden kaum bezahlen', 'Der Kongress erhält das Recht, Steuern zu erheben'],
        ['Kleine Staaten fürchten die Übermacht der großen', 'Im Senat bekommt jeder Staat gleich viele Sitze'],
        ['Viele fürchten einen neuen Alleinherrscher', 'Die Macht wird auf drei Gewalten verteilt'],
      ],
      'Die Verfassung sollte den Bund handlungsfähig machen und zugleich Machtmissbrauch verhindern.',
    ),
  ],
  [
    'sa-federalist',
    USAV.debatte,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Aus dem Federalist Nr. 51. Prüfe die Sätze.',
        statement: 'Die Gewalten sollen sich gegenseitig bremsen.',
        source: {
          author: 'James Madison',
          title: 'Federalist Nr. 51 (Auszüge, eigene Übersetzung)',
          year: 1788,
          reference: 'Avalon Project, Yale Law School',
          kind: 'translation',
        },
        segments: [
          { text: 'Ehrgeiz muss dem Ehrgeiz entgegenwirken.', evidence: true },
          { text: 'Wären die Menschen Engel, so wäre keine Regierung nötig.' },
          { text: 'Was ist eine Regierung selbst anderes als das größte aller Spiegelbilder der menschlichen Natur?' },
          { text: 'Jeder Zweig soll die nötigen Mittel erhalten, Übergriffen der anderen zu widerstehen.', evidence: true },
        ],
        solution: 'Sätze 1 und 4',
        explanation: 'Madison wollte, dass jede Gewalt die Mittel und den Willen hat, sich gegen die anderen zu wehren.',
      }),
    'federalist',
  ],
  [
    'sa-praeambel',
    USAV.organe,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Der erste Satz der Verfassung nennt Ziele. Ordne die hier gezeigten Ziele zu.',
        source: VERF_SOURCE,
        categories: ['Sicherheit', 'Recht und Freiheit'],
        segments: [
          { text: 'Wir, das Volk der Vereinigten Staaten,' },
          { text: '[…] um Gerechtigkeit zu schaffen,', category: 'Recht und Freiheit' },
          { text: 'die Ruhe im Innern zu sichern,', category: 'Sicherheit' },
          { text: 'für die gemeinsame Verteidigung zu sorgen, […]', category: 'Sicherheit' },
          { text: 'und uns und unseren Nachkommen das Glück der Freiheit zu bewahren,', category: 'Recht und Freiheit' },
          { text: 'setzen diese Verfassung in Kraft.' },
        ],
        solution: 'Gerechtigkeit und Freiheit: Recht und Freiheit; innere Ruhe und Verteidigung: Sicherheit',
        explanation: 'Gleich zu Beginn steht, dass die Macht vom Volk ausgeht und wozu die Verfassung dienen soll.',
      }),
    'praeambel',
  ],
  [
    'sa-sklaverei',
    USAV.grenzen,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Das Wort „Sklave“ kommt in der Verfassung von 1787 nicht vor. Suche trotzdem nach Spuren.',
        statement: 'Die Verfassung nahm Rücksicht auf die Sklaverei.',
        source: VERF_SOURCE,
        segments: [
          { text: 'Gezählt werden die freien Personen […] und drei Fünftel aller übrigen Personen.', evidence: true },
          { text: 'Die Einfuhr solcher Personen, die ein Staat zulassen will, darf vor 1808 nicht verboten werden.', evidence: true },
          { text: 'Die ausführende Gewalt liegt bei einem Präsidenten.' },
          { text: 'Wer zu Dienst verpflichtet ist und in einen anderen Staat entkommt, muss ausgeliefert werden.', evidence: true },
          { text: 'Die Richter behalten ihr Amt, solange sie sich gut führen.' },
        ],
        solution: 'Sätze 1, 2 und 4',
        explanation: 'Mit „übrigen Personen“ waren Versklavte gemeint. Sie zählten teilweise für die Sitze der Südstaaten, durften aber nicht wählen.',
      }),
    'sklaverei',
  ],
  [
    'class-wahl',
    USAV.grenzen,
    classify(
      'Wer durfte um 1787 meist mitwählen, wer meist nicht?',
      ['meist wahlberechtigt', 'meist ausgeschlossen'],
      [
        ['weißer Farmer mit eigenem Land', 0],
        ['wohlhabender weißer Kaufmann', 0],
        ['versklavte Frau auf einer Plantage', 1],
        ['weiße Ehefrau eines Handwerkers', 1],
        ['Indigene, die außerhalb der Staaten lebten', 1],
        ['versklavter Handwerker in einer Stadt', 1],
      ],
      'Die Regeln legte jeder Staat selbst fest. Meist brauchte man Besitz. In New Jersey durften einige Jahre lang auch Frauen mit Besitz wählen.',
    ),
    'sklaverei',
  ],
  [
    'match-organe',
    USAV.organe,
    match(
      'Ordne den Organen ihr besonderes Merkmal zu.',
      [
        ['Repräsentantenhaus', 'Sitze richten sich nach der Einwohnerzahl'],
        ['Senat', 'zwei Sitze für jeden Staat'],
        ['Präsident', 'führt den Oberbefehl über das Heer'],
        ['Oberstes Gericht', 'Richter bleiben bei guter Führung im Amt'],
      ],
      'Amt wird in der Familie vererbt',
      'Der Kongress aus Haus und Senat verbindet zwei Grundsätze: Vertretung nach Bevölkerung und Gleichheit der Staaten.',
    ),
  ],
  [
    'sort-veto',
    USAV.organe,
    sort(
      'Wie kann ein Gesetz trotz Veto gelten? Ordne die Schritte.',
      [
        'Beide Häuser des Kongresses beschließen ein Gesetz',
        'Der Präsident lehnt das Gesetz ab und begründet das',
        'Beide Häuser beschließen es erneut mit zwei Dritteln der Stimmen',
        'Das Gesetz tritt ohne Unterschrift des Präsidenten in Kraft',
      ],
      'Das Veto kann nur mit großer Mehrheit in beiden Häusern überwunden werden.',
    ),
    'veto',
  ],
  [
    'tl-rechte',
    USAV.grenzen,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Mitbestimmung in den USA wurde erst nach und nach erweitert. Lege die Ereignisse auf den Zeitstrahl.',
        axis: { min: 1750, max: 1950, step: 1, tickStep: 50 },
        events: [
          { label: 'Die Sklaverei wird abgeschafft', year: 1865, tolerance: 12 },
          { label: 'Die Verfassung wird unterzeichnet', year: 1787, tolerance: 12 },
          { label: 'Frauenwahlrecht in den ganzen USA', year: 1920, tolerance: 12 },
        ],
        solution: '1787 Verfassung, 1865 Ende der Sklaverei, 1920 Frauenwahlrecht',
        explanation: 'Der 13. Zusatzartikel beendete 1865 die Sklaverei, der 19. brachte 1920 das Frauenwahlrecht. Schwarze wurden noch lange am Wählen gehindert.',
      }),
  ],
  [
    'mc-zusatz',
    USAV.debatte,
    mc(
      'Warum wurde die Verfassung bald um zehn Zusatzartikel, die „Bill of Rights“, ergänzt?',
      'Kritiker vermissten den Schutz der Rechte jedes Einzelnen',
      [
        'Der König von Großbritannien verlangte diese Änderungen',
        'Die Delegierten hatten den Präsidenten darin vergessen',
        'Die Versklavten sollten sofort die Freiheit bekommen',
      ],
      'Die Zusatzartikel sichern etwa Religions-, Rede- und Pressefreiheit. Sie galten seit 1791.',
    ),
  ],
  [
    'mc-bund',
    USAV.entstehung,
    mc(
      'Die USA sind ein Bundesstaat. Was bedeutet das?',
      'Bund und Einzelstaaten teilen sich die Aufgaben',
      [
        'Alle Entscheidungen trifft allein der Präsident',
        'Jeder Staat führt seine Kriege für sich allein',
        'Die Staaten sind bloße Bezirke ohne Parlamente',
      ],
      'Diese Aufteilung begrenzt die Macht der Zentrale zusätzlich.',
    ),
    'bund',
  ],
  [
    'multi-bremsen',
    USAV.organe,
    multi(
      'Womit kann der Kongress den Präsidenten bremsen?',
      ['ein Veto mit Zweidrittelmehrheit überstimmen', 'ihn wegen schwerer Vergehen des Amtes entheben'],
      ['ihn ohne Grund jederzeit abwählen', 'an seiner Stelle die Richter ernennen'],
      'Für die Amtsenthebung klagt das Repräsentantenhaus an, der Senat urteilt.',
    ),
    'veto',
  ],
  [
    'write-foederalismus',
    USAV.entstehung,
    write(
      'Wie nennt man die Aufteilung der Staatsmacht zwischen dem Bund und den Einzelstaaten? (ein Wort)',
      ['Föderalismus', 'der Föderalismus'],
      'Im Föderalismus haben Bund und Staaten jeweils eigene Zuständigkeiten.',
    ),
    'bund',
  ],
])

/* ------------------------------------------------------------------ USA: Mitwirkung 1763–1783 */

const MIT = {
  steuer: wiki(
    'Amerikanische Revolution',
    'Großbritannien hatte 1763 einen teuren Krieg gegen Frankreich gewonnen. Danach suchte die Regierung in London nach neuen Einnahmen. Die dreizehn Kolonien in Nordamerika hatten eigene Versammlungen.',
  ),
  tee: wiki(
    'Boston Tea Party',
    'Tee war in den Kolonien ein beliebtes Alltagsgetränk. Die britische Ostindien-Kompanie steckte in Geldnot und besaß große Vorräte. Der Hafen von Boston war ein wichtiger Ort des Handels und des Streits.',
  ),
  kongress: wiki(
    'Kontinentalkongress',
    'Die Kolonien hatten lange wenig gemeinsam und handelten meist für sich. Seit 1774 schickten sie Abgesandte nach Philadelphia. Dort berieten sie, wie sie auf London antworten sollten.',
  ),
  erklaerung: bioFw(
    'Die Erklärung vom 4. Juli 1776 begründet öffentlich, warum die Kolonien ihren eigenen Weg gehen. Sie enthält allgemeine Sätze und eine lange Liste von Klagen. Der 4. Juli ist bis heute Nationalfeiertag.',
    'National Archives: Declaration of Independence',
    'https://www.archives.gov/founding-docs/declaration-transcript',
  ),
}

const DOI = {
  author: 'Zweiter Kontinentalkongress',
  title: 'Unabhängigkeitserklärung (Auszüge, eigene Übersetzung)',
  year: 1776,
  reference: 'National Archives, Washington',
  kind: 'translation' as const,
}

const mitwirkung = pool('mit', [
  [
    'tl-weg',
    MIT.steuer,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Schritte zur Unabhängigkeit auf den Zeitstrahl.',
        axis: { min: 1755, max: 1790, step: 1, tickStep: 5 },
        events: [
          { label: 'Tee fliegt ins Hafenbecken', year: 1773, tolerance: 1 },
          { label: 'Das Stempelgesetz wird erlassen', year: 1765, tolerance: 1 },
          { label: 'Britannien erkennt die USA an', year: 1783, tolerance: 1 },
          { label: 'Die Unabhängigkeit wird erklärt', year: 1776, tolerance: 1 },
        ],
        solution: '1765 Stempelgesetz, 1773 Tea Party, 1776 Erklärung, 1783 Friede',
        explanation: 'Vom ersten großen Steuerstreit bis zum Friedensschluss vergingen fast zwanzig Jahre.',
      }),
    'daten',
  ],
  [
    'sort-protest',
    MIT.kongress,
    sort(
      'Ordne die Schritte des Widerstands. Beginne mit dem ältesten.',
      [
        'Proteste gegen das Stempelgesetz',
        'Die Boston Tea Party',
        'Der erste Kontinentalkongress tritt zusammen',
        'Der Kongress erklärt die Unabhängigkeit',
      ],
      'Stempelgesetz 1765, Tea Party 1773, erster Kontinentalkongress 1774, Unabhängigkeitserklärung 1776.',
    ),
    'daten',
  ],
  [
    'span-krieg',
    MIT.kongress,
    () =>
      timelineTask({
        mode: 'span',
        question: 'Markiere den Unabhängigkeitskrieg: von den ersten Gefechten bei Lexington bis zum Friedensschluss.',
        axis: { min: 1760, max: 1800, step: 1, tickStep: 10 },
        from: 1775,
        to: 1783,
        tolerance: 2,
        solution: 'von 1775 bis 1783',
        explanation: 'Die Unabhängigkeit wurde schon 1776 erklärt, musste aber in jahrelangem Krieg durchgesetzt werden.',
      }),
    'krieg',
  ],
  [
    'ce-streit',
    MIT.steuer,
    cause(
      'Ordne Ursache und Wirkung zu.',
      [
        ['Großbritannien hat nach dem Krieg hohe Schulden', 'Die Kolonien sollen neue Abgaben zahlen'],
        ['Kolonisten werfen Tee ins Hafenbecken', 'Das Parlament in London beschließt Strafgesetze'],
        ['Britische Waren werden boykottiert', 'Viele Frauen spinnen und weben Stoffe selbst'],
      ],
      'Der Protest reichte bis in die Haushalte: Ohne die Beteiligung der Frauen hätte der Boykott kaum gewirkt.',
    ),
  ],
  [
    'img-tea',
    MIT.tee,
    () =>
      sourceAnalysisTask({
        mode: 'image',
        question: 'Die Lithografie zeigt die Boston Tea Party. Was ist an den markierten Stellen zu sehen?',
        source: {
          author: 'Nathaniel Currier',
          title: 'The Destruction of Tea at Boston Harbor',
          year: 1846,
          reference: 'Springfield Museums, Wikimedia Commons',
          kind: 'original',
        },
        image: {
          src: '/history/ge-k7-boston-tea.jpg',
          alt: 'Farbige Druckgrafik eines Hafens mit Schiffen, einem Haus und vielen Menschen am Ufer',
          attribution: 'Nathaniel Currier, 1846, gemeinfrei, Wikimedia Commons',
          width: 960,
          height: 585,
        },
        points: [
          { x: 79, y: 34, meaning: 'Männer, die sich als Indigene verkleidet haben' },
          { x: 89, y: 83, meaning: 'Teekisten, die im Wasser treiben' },
          { x: 49, y: 78, meaning: 'Zuschauer, die zustimmend ihre Hüte schwenken' },
          { x: 29, y: 27, meaning: 'britische Flagge' },
        ],
        distractors: ['Soldaten, die auf die Menge schießen', 'Kanonen, die ein Schiff versenken'],
        solution: 'verkleidete Männer, Teekisten, jubelnde Zuschauer, britische Flagge',
        explanation: 'Der Zeichner zeigt die Aktion als gefeiertes Ereignis. Er war nicht dabei: Das Blatt entstand über 70 Jahre später.',
      }),
    'teaparty',
  ],
  [
    'mc-quelle',
    MIT.tee,
    mc(
      'Eine Lithografie der Boston Tea Party entstand 1846. Was folgt daraus für ihren Wert als Quelle?',
      'Sie zeigt, wie man sich das Ereignis später vorstellte',
      [
        'Sie ist ein genauer Augenzeugenbericht aus dem Jahr 1773',
        'Sie beweist, dass das Ereignis niemals stattgefunden hat',
        'Sie gibt jede Person am Kai nach dem Leben wieder',
      ],
      'Spätere Bilder verraten viel über die Erinnerung, aber wenig Sicheres über Einzelheiten.',
    ),
    'teaparty',
  ],
  [
    'sa-zustimmung',
    MIT.erklaerung,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Lies Sätze aus der Unabhängigkeitserklärung.',
        statement: 'Eine Regierung darf nur regieren, wenn die Regierten sie tragen.',
        source: DOI,
        segments: [
          { text: 'Alle Menschen sind gleich erschaffen und [von ihrem Schöpfer] mit unveräußerlichen Rechten ausgestattet.' },
          { text: 'Regierungen erhalten ihre gerechte Macht aus der Zustimmung der Regierten.', evidence: true },
          { text: 'Zu diesen Rechten gehören Leben, Freiheit und das Streben nach Glück.' },
          { text: 'Zerstört eine Regierung diese Ziele, darf das Volk sie ändern oder abschaffen.', evidence: true },
        ],
        solution: 'Sätze 2 und 4',
        explanation: 'Macht beruht auf Zustimmung. Wird sie missbraucht, darf das Volk sie entziehen.',
      }),
    'erklaerung',
  ],
  [
    'sa-klagen',
    MIT.erklaerung,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Grundsatz oder Klage gegen den König? Ordne zu.',
        source: DOI,
        categories: ['allgemeiner Grundsatz', 'Klage gegen den König'],
        segments: [
          { text: 'Alle Menschen sind gleich erschaffen […].', category: 'allgemeiner Grundsatz' },
          { text: 'Er hat Gesetzen die Zustimmung verweigert, die für das Gemeinwohl höchst heilsam und notwendig sind.', category: 'Klage gegen den König' },
          { text: 'Regierungen werden eingerichtet, um die Rechte der Menschen zu sichern.', category: 'allgemeiner Grundsatz' },
          { text: 'Er hat in Friedenszeiten ohne Zustimmung unserer Volksvertretungen stehende Heere bei uns unterhalten.', category: 'Klage gegen den König' },
        ],
        solution: 'Sätze 1 und 3 Grundsätze, Sätze 2 und 4 Klagen',
        explanation: 'Die Grundsätze begründen, warum die Klagen so schwer wiegen.',
      }),
  ],
  [
    'class-wege',
    MIT.kongress,
    classify(
      'Wie wirkten die Menschen mit?',
      ['beraten und beschließen', 'protestieren und versorgen'],
      [
        ['Abgesandte der Kolonien tagen in Philadelphia', 0],
        ['Delegierte stimmen für die Unabhängigkeit', 0],
        ['Frauen kaufen keinen britischen Tee mehr', 1],
        ['Die „Söhne der Freiheit“ werfen Tee ins Meer', 1],
        ['Frauen bewirtschaften Höfe, während Männer im Krieg sind', 1],
        ['Versammlungen der Kolonien wählen Abgesandte', 0],
      ],
      'Die Revolution wurde nicht nur in Versammlungen gemacht, sondern auch auf der Straße und in den Haushalten.',
    ),
    'mitwirken',
  ],
  [
    'match-gruppen',
    MIT.kongress,
    match(
      'Ordne die Begriffe aus der Zeit der Amerikanischen Revolution zu.',
      [
        ['Patrioten', 'wollten sich von Großbritannien lösen'],
        ['Loyalisten', 'blieben der britischen Krone treu'],
        ['Kontinentalkongress', 'Versammlung der Abgesandten der Kolonien'],
        ['Milizen', 'bewaffnete Bürger aus der Gegend'],
      ],
      'Beamte, die für Frankreich Steuern einzogen',
      'Nicht alle Kolonisten waren für die Unabhängigkeit. Viele Loyalisten verließen später das Land.',
    ),
  ],
  [
    'sa-stimmen',
    MIT.steuer,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Zwei Nachbarn streiten 1775. Wer sagt was?',
        source: invented('Streit am Gartenzaun'),
        categories: ['Patriot', 'Loyalist'],
        segments: [
          { text: 'Wir zahlen keine Steuern, die wir nicht selbst beschlossen haben.', category: 'Patriot' },
          { text: 'Der König schützt uns, ihm schulden wir Treue.', category: 'Loyalist' },
          { text: 'Gestern hat es stark geschneit.' },
          { text: 'Wir Kolonien müssen über uns selbst bestimmen.', category: 'Patriot' },
          { text: 'Ein Aufstand bringt nur Krieg und Unordnung.', category: 'Loyalist' },
        ],
        solution: 'Sätze 1 und 4 Patriot, Sätze 2 und 5 Loyalist',
        explanation: 'Patrioten forderten Selbstbestimmung, Loyalisten hielten zur Krone und fürchteten den Krieg.',
      }),
    'mitwirken',
  ],
  [
    'mc-steuer',
    MIT.steuer,
    mc(
      'Warum hielten viele Kolonisten die neuen Abgaben für Unrecht?',
      'Sie hatten im Parlament in London keine eigenen Vertreter',
      [
        'Sie durften in ihrer Heimat keine Versammlungen abhalten',
        'Sie zahlten bereits Steuern an den französischen König',
        'Sie mussten weit mehr zahlen als die Menschen in England',
      ],
      'Die Kolonisten verstanden sich als Briten mit allen Rechten. Dazu gehörte für sie die Zustimmung zu Steuern.',
    ),
    'vertretung',
  ],
  [
    'write-vertretung',
    MIT.steuer,
    write(
      '„Keine Besteuerung ohne …“, riefen die Kolonisten. Welches Wort fehlt?',
      ['Vertretung', 'Repräsentation', 'eine Vertretung', 'representation'],
      'Englisch hieß die Losung „No taxation without representation“.',
    ),
    'vertretung',
  ],
  [
    'write-jefferson',
    MIT.erklaerung,
    write(
      'Wer schrieb den größten Teil der Unabhängigkeitserklärung? (Nachname genügt)',
      ['Jefferson', 'Thomas Jefferson'],
      'Thomas Jefferson entwarf den Text. Er wurde später der dritte Präsident der USA und besaß selbst versklavte Menschen.',
    ),
  ],
  [
    'multi-gleich',
    MIT.erklaerung,
    multi(
      '„Alle Menschen sind gleich erschaffen“, heißt es 1776. Wen stellte man dennoch nicht gleich?',
      ['versklavte Menschen', 'Frauen'],
      ['weiße Männer mit Grundbesitz', 'die Delegierten des Kongresses'],
      'Zwischen dem Anspruch der Erklärung und der Wirklichkeit lag ein tiefer Widerspruch. Auch Indigene wurden nicht als Gleiche behandelt.',
    ),
  ],
])

/* ------------------------------------------------------------------ Französische Revolution */

const REV = {
  krise: wiki(
    'Französische Revolution',
    'Frankreich war vor 1789 in drei Stände gegliedert. Die ersten beiden Stände hatten viele Vorrechte, etwa bei den Steuern. Schlechte Ernten und eine leere Staatskasse verschärften die Lage.',
  ),
  sieyes: wiki(
    'Emmanuel Joseph Sieyès',
    'Vor dem Zusammentritt der Generalstände erschienen sehr viele Flugschriften. Eine der bekanntesten schrieb der Geistliche Sieyès Anfang 1789. Sie wurde in ganz Frankreich gelesen.',
  ),
  erklaerung: wiki(
    'Erklärung der Menschen- und Bürgerrechte',
    'Im Sommer 1789 wollte die Nationalversammlung die Grundlagen der neuen Ordnung festhalten. Vorbilder waren auch Texte aus Nordamerika. Die Erklärung wurde später der Verfassung vorangestellt.',
  ),
  gouges: wiki(
    'Olympe de Gouges',
    'Olympe de Gouges schrieb Theaterstücke und politische Flugschriften. Sie setzte sich auch gegen die Sklaverei ein. 1791 veröffentlichte sie eine eigene Erklärung.',
  ),
  terror: wiki(
    'Terrorherrschaft',
    '1792 wurde die Monarchie gestürzt und Frankreich eine Republik. Krieg gegen mehrere Mächte und Aufstände im Innern bedrohten sie. In dieser Lage übernahm ein Ausschuss des Konvents große Macht.',
  ),
}

const revolution = pool('rev', [
  [
    'tl-1789',
    REV.krise,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Ereignisse des Jahres 1789 auf den Zeitstrahl.',
        axis: { unit: 'date', min: '1789-04-01', max: '1789-11-01', step: 'day' },
        events: [
          { label: 'Sturm auf die Bastille', date: '1789-07-14', tolerance: 10 },
          { label: 'Die Generalstände werden eröffnet', date: '1789-05-05', tolerance: 10 },
          { label: 'Zug der Frauen nach Versailles', date: '1789-10-05', tolerance: 10 },
          { label: 'Menschenrechte werden erklärt', date: '1789-08-26', tolerance: 10 },
        ],
        solution: '5. Mai Generalstände, 14. Juli Bastille, 26. August Erklärung, 5. Oktober Zug nach Versailles',
        explanation: 'Innerhalb eines halben Jahres wurde die alte Ordnung tief erschüttert.',
      }),
    'daten',
  ],
  [
    'sort-phasen',
    REV.terror,
    sort(
      'Ordne die Phasen der Revolution. Beginne mit der ältesten.',
      [
        'Die Nationalversammlung arbeitet an einer Verfassung mit König',
        'Die Monarchie wird gestürzt, Frankreich wird Republik',
        'Ludwig XVI. wird hingerichtet',
        'Robespierre wird gestürzt und hingerichtet',
      ],
      'Verfassungsarbeit seit 1789, Republik 1792, Hinrichtung des Königs im Januar 1793, Sturz Robespierres im Juli 1794.',
    ),
    'daten',
  ],
  [
    'ce-beginn',
    REV.krise,
    cause(
      'Ordne Ursache und Wirkung zu.',
      [
        ['Die Staatskasse ist leer und die Schulden sind hoch', 'Der König beruft die Generalstände ein'],
        ['Der Dritte Stand findet seinen Sitzungssaal gesperrt', 'Die Abgeordneten schwören im Ballhaus zusammenzubleiben'],
        ['Brot ist in Paris knapp und teuer', 'Viele Frauen ziehen nach Versailles zum König'],
      ],
      'Geldnot, Streit um die Rechte des Dritten Standes und Hunger trieben die Revolution voran.',
    ),
  ],
  [
    'sa-sieyes',
    REV.sieyes,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Sieyès stellte 1789 drei Fragen und beantwortete sie selbst.',
        statement: 'Sieyès klagt, dass der Dritte Stand politisch bisher nichts zu sagen hatte.',
        source: {
          author: 'Emmanuel Joseph Sieyès',
          title: 'Was ist der Dritte Stand? (Einleitung, gekürzt, eigene Übersetzung)',
          year: 1789,
          reference: 'Flugschrift, Januar 1789',
          kind: 'translation',
        },
        segments: [
          { text: 'Was ist der Dritte Stand? Alles.' },
          { text: 'Was ist er bis jetzt in der politischen Ordnung gewesen? Nichts.', evidence: true },
          { text: 'Was verlangt er? Etwas darin zu werden.' },
        ],
        solution: 'Satz 2',
        explanation: 'Der Dritte Stand umfasste fast alle Menschen, hatte aber kaum politisches Gewicht.',
      }),
    'sieyes',
  ],
  [
    'sa-erklaerung',
    REV.erklaerung,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Worum geht es in den Artikeln der Erklärung von 1789?',
        source: {
          author: 'Französische Nationalversammlung',
          title: 'Erklärung der Menschen- und Bürgerrechte (Auszüge, eigene Übersetzung)',
          year: 1789,
          reference: 'Conseil constitutionnel, Art. 3, 6, 11, 16',
          kind: 'translation',
        },
        categories: ['Gleichheit', 'Freiheit', 'Aufbau des Staates'],
        segments: [
          { text: 'Das Gesetz muss für alle gleich sein, ob es schützt oder bestraft.', category: 'Gleichheit' },
          { text: 'Jeder Bürger kann frei reden, schreiben und drucken, muss aber Missbrauch in den vom Gesetz bestimmten Fällen verantworten.', category: 'Freiheit' },
          { text: 'Der Ursprung aller Staatsgewalt liegt bei der Nation.', category: 'Aufbau des Staates' },
          { text: 'Ohne gesicherte Rechte und Gewaltenteilung hat eine Gesellschaft keine Verfassung.', category: 'Aufbau des Staates' },
        ],
        solution: 'Art. 6 Gleichheit, Art. 11 Freiheit, Art. 3 und 16 Aufbau des Staates',
        explanation: 'Die Erklärung verbindet Rechte des Einzelnen mit Regeln für den Staat.',
      }),
    'erklaerung',
  ],
  [
    'sa-gouges',
    REV.gouges,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Lies Sätze von Olympe de Gouges.',
        statement: 'Gouges fordert, dass Frauen an Gesetzen mitwirken und öffentlich reden dürfen.',
        source: {
          author: 'Olympe de Gouges',
          title: 'Erklärung der Rechte der Frau und Bürgerin (Auszüge, eigene Übersetzung)',
          year: 1791,
          reference: 'Wikisource, Artikel 1, 2, 6, 10',
          kind: 'translation',
        },
        segments: [
          { text: 'Die Frau wird frei geboren und bleibt dem Manne gleich an Rechten.' },
          { text: 'Alle Bürgerinnen und Bürger müssen persönlich oder durch Vertreter an den Gesetzen mitwirken.', evidence: true },
          { text: 'Die Frau hat das Recht, das Schafott zu besteigen; sie muss auch das Recht haben, die Rednertribüne zu besteigen […].', evidence: true },
          { text: 'Ziel jeder politischen Vereinigung ist die Bewahrung der natürlichen und unverjährbaren Rechte von Frau und Mann.' },
        ],
        solution: 'Sätze 2 und 3',
        explanation: 'Mitwirken an Gesetzen und öffentlich reden bedeuten politische Teilhabe. Gouges wurde 1793 hingerichtet.',
      }),
    'gouges',
  ],
  [
    'match-personen',
    REV.sieyes,
    match(
      'Wer ist wer? Ordne zu.',
      [
        ['Sieyès', 'fragt in einer Flugschrift nach dem Dritten Stand'],
        ['Olympe de Gouges', 'fordert gleiche Rechte für Frauen'],
        ['Robespierre', 'führender Kopf der Schreckenszeit'],
        ['Ludwig XVI.', 'König, der 1793 hingerichtet wird'],
      ],
      'General, der sich 1804 zum Kaiser krönt',
      'Die Revolution wurde von sehr verschiedenen Menschen geprägt, die nicht dieselben Ziele hatten.',
    ),
  ],
  [
    'class-staende',
    REV.krise,
    classify(
      'Frankreich vor der Revolution: Zu welchem Stand gehörten diese Menschen?',
      ['1. Stand', '2. Stand', '3. Stand'],
      [
        ['Bischof', 0],
        ['Dorfpfarrer', 0],
        ['Herzogin', 1],
        ['Offizier aus altem Adel', 1],
        ['Bäuerin', 2],
        ['Rechtsanwalt ohne Adelstitel', 2],
      ],
      'Geistliche bildeten den ersten, Adlige den zweiten Stand. Alle übrigen, vom Tagelöhner bis zum reichen Bürger, gehörten zum dritten.',
    ),
  ],
  [
    'write-guillotine',
    REV.terror,
    write(
      'Wie heißt das Fallbeil, mit dem in der Revolution Menschen hingerichtet wurden?',
      ['Guillotine', 'die Guillotine'],
      'Die Guillotine sollte schnell und möglichst schmerzlos töten. Sie wurde zum Zeichen der Schreckenszeit.',
    ),
  ],
  [
    'write-marseillaise',
    REV.krise,
    write(
      'Wie heißt das Revolutionslied von 1792, das heute Frankreichs Nationalhymne ist?',
      ['Marseillaise', 'die Marseillaise', 'La Marseillaise'],
      'Freiwillige aus Marseille sangen das Lied beim Einzug in Paris und gaben ihm so den Namen.',
    ),
  ],
  [
    'mc-kuchen',
    REV.krise,
    mc(
      'Marie-Antoinette soll gesagt haben: „Sollen sie doch Kuchen essen.“ Wie ist das zu beurteilen?',
      'Nicht belegt: Die Anekdote war schon früher im Umlauf',
      [
        'Belegt: Sie sagte es vor Gericht und unterschrieb es',
        'Belegt: Sie rief den Satz vom Balkon aus der Menge zu',
        'Nicht belegt: Der Satz wurde erst nach 1900 erfunden',
      ],
      'Rousseau erzählte die Geschichte von einer „großen Prinzessin“, bevor Marie-Antoinette Königin war. Der Satz diente als Vorwurf gegen den Hof.',
    ),
    'kuchen',
  ],
  [
    'multi-terror',
    REV.terror,
    multi(
      'Was trifft auf die Schreckensherrschaft 1793/94 zu?',
      ['Krieg und Aufstände bedrohten damals die Republik', 'Verdächtige wurden oft ohne faires Verfahren verurteilt'],
      ['Sie traf fast ausschließlich Menschen aus dem Adel', 'Jeder Angeklagte erhielt immer einen Verteidiger'],
      'Die meisten Hingerichteten stammten aus dem früheren Dritten Stand. 1794 wurde den Angeklagten sogar der Verteidiger genommen.',
    ),
    'terror',
  ],
  [
    'sa-terror',
    REV.terror,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Stimmen zur Schreckensherrschaft: Rechtfertigung oder Kritik?',
        source: invented('Streitgespräch in Paris 1794'),
        context: 'Die Härte der Regierung wurde schon damals verteidigt und angegriffen.',
        categories: ['Rechtfertigung', 'Kritik'],
        segments: [
          { text: 'Die Feinde stehen an den Grenzen, wir müssen hart durchgreifen.', category: 'Rechtfertigung' },
          { text: 'Ein bloßer Verdacht reicht schon für die Verhaftung, das ist Willkür.', category: 'Kritik' },
          { text: 'Wer die Republik retten will, darf Verräter nicht schonen.', category: 'Rechtfertigung' },
          { text: 'Freiheit wurde versprochen, jetzt fürchtet jeder seinen Nachbarn.', category: 'Kritik' },
          { text: 'Heute ist Markttag.' },
        ],
        solution: 'Sätze 1 und 3 Rechtfertigung, Sätze 2 und 4 Kritik',
        explanation: 'Die Verteidiger verwiesen auf die Notlage, die Kritiker auf zerstörte Rechte. Über die Deutung streitet die Forschung bis heute.',
      }),
    'terror',
  ],
  [
    'mc-sklaverei',
    REV.erklaerung,
    mc(
      'Was geschah während der Französischen Revolution und unter Napoleon mit der Sklaverei in den französischen Kolonien?',
      '1794 wurde sie abgeschafft, 1802 wieder eingeführt',
      [
        'Sie wurde 1789 sofort und für immer beendet',
        'Sie blieb bis 1815 ohne jede Debatte bestehen',
        '1794 wurde sie bestätigt, 1802 für immer abgeschafft',
      ],
      'Auf Saint-Domingue, dem heutigen Haiti, erkämpften sich Versklavte die Freiheit selbst. Die Abschaffung von 1794 wurde nicht überall umgesetzt.',
    ),
  ],
  [
    'class-gueltig',
    REV.erklaerung,
    classify(
      'Was änderte sich 1789 rechtlich, was blieb zunächst offen?',
      ['neu 1789', 'noch nicht erreicht'],
      [
        ['Vorrechte bei Steuern und Ämtern werden abgeschafft', 0],
        ['Das Gesetz soll für alle Bürger gleich gelten', 0],
        ['Frauen erhalten das Wahlrecht', 1],
        ['Alle Männer wählen unabhängig vom Vermögen direkt', 1],
      ],
      'Die Vorrechte fielen im August 1789. Frauen erhielten das Wahlrecht in Frankreich erst 1944.',
    ),
    'erklaerung',
  ],
])

/* ------------------------------------------------------------------ Napoleon */

const NAP = {
  aufstieg: wiki(
    'Napoleon Bonaparte',
    'Napoleon Bonaparte stammte aus Korsika und machte in der Revolutionsarmee rasch Karriere. Feldzüge in Italien und Ägypten machten ihn bekannt. Viele Franzosen sehnten sich nach Jahren der Unruhe nach Ordnung.',
  ),
  recht: wiki(
    'Code civil',
    'Vor der Revolution galt in Frankreich von Gegend zu Gegend verschiedenes Recht. Eine Kommission arbeitete unter Napoleon an einem einheitlichen Gesetzbuch. Es regelte etwa Eigentum, Verträge und Familie.',
  ),
  europa: wiki(
    'Rheinbund',
    'Frankreich führte zwischen 1800 und 1815 fast ununterbrochen Krieg. In den besetzten oder abhängigen Ländern änderte sich vieles. Manche Reformen wurden begrüßt, die Lasten des Krieges aber nicht.',
  ),
  ende: wiki(
    'Koalitionskriege',
    'Gegen Frankreich schlossen sich europäische Mächte mehrmals zu Bündnissen zusammen. Großbritannien gehörte zu den hartnäckigsten Gegnern. Lange blieben die Franzosen dennoch überlegen.',
  ),
}

const napoleon = pool('nap', [
  [
    'tl-weg',
    NAP.aufstieg,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Stationen Napoleons auf den Zeitstrahl.',
        axis: { min: 1795, max: 1820, step: 1, tickStep: 5 },
        events: [
          { label: 'Napoleon wird Kaiser', year: 1804, tolerance: 1 },
          { label: 'Staatsstreich: Konsul an der Macht', year: 1799, tolerance: 1 },
          { label: 'Feldzug nach Russland', year: 1812, tolerance: 1 },
          { label: 'Niederlage bei Waterloo', year: 1815, tolerance: 1 },
        ],
        solution: '1799 Staatsstreich, 1804 Kaiser, 1812 Russland, 1815 Waterloo',
        explanation: 'Zwischen Aufstieg und Ende lagen nur 16 Jahre.',
      }),
    'daten',
  ],
  [
    'sort-macht',
    NAP.aufstieg,
    sort(
      'Ordne: Wie wuchs und endete Napoleons Macht? Beginne mit dem ältesten Ereignis.',
      [
        'Staatsstreich: Napoleon wird Erster Konsul',
        'Er lässt sich zum Konsul auf Lebenszeit machen',
        'Er krönt sich zum Kaiser der Franzosen',
        'Er verliert die Völkerschlacht bei Leipzig',
      ],
      'Erster Konsul 1799, auf Lebenszeit 1802, Kaiser 1804, Niederlage bei Leipzig 1813.',
    ),
    'daten',
  ],
  [
    'map-route',
    NAP.ende,
    () =>
      historyMapTask({
        mode: 'route',
        map: 'europa',
        question: 'Ordne zeitlich. Gemeint sind: die Völkerschlacht bei Leipzig, der erste Einzug in Wien, der Russlandfeldzug und die Besetzung Madrids.',
        places: ['wien', 'madrid', 'moskau', 'leipzig'],
        route: ['wien', 'madrid', 'moskau', 'leipzig'],
        solution: 'Wien, Madrid, Moskau, Leipzig',
        explanation: 'Wien 1805, Madrid 1808, Moskau 1812, Leipzig 1813: Napoleons Heere standen in weit entfernten Städten, bis sich das Blatt wendete.',
      }),
  ],
  [
    'ce-kriege',
    NAP.ende,
    cause(
      'Ordne Ursache und Wirkung zu.',
      [
        ['Russland will die Handelssperre gegen England nicht mehr mittragen', 'Napoleon zieht 1812 mit einem riesigen Heer nach Osten'],
        ['Soldaten werden ausgehoben und die Steuern steigen', 'In den besetzten Ländern wächst der Unmut'],
        ['Der Russlandfeldzug endet in einer Katastrophe', 'Gegner Frankreichs verbünden sich und greifen an'],
      ],
      'Die Niederlage in Russland war der Wendepunkt. Danach folgten die Befreiungskriege.',
    ),
  ],
  [
    'sa-code',
    NAP.recht,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Lies Sätze aus dem Code civil.',
        statement: 'Mann und Frau waren in der Ehe nicht gleichberechtigt.',
        source: {
          author: 'Französisches Gesetzbuch',
          title: 'Code civil (Auszüge, eigene Übersetzung)',
          year: 1804,
          reference: 'Artikel 212, 213, 214',
          kind: 'translation',
        },
        segments: [
          { text: 'Die Ehegatten schulden einander Treue, Hilfe und Beistand.' },
          { text: 'Der Mann schuldet seiner Frau Schutz, die Frau ihrem Mann Gehorsam.', evidence: true },
          { text: 'Die Frau muss mit ihrem Mann zusammenwohnen und ihm folgen, wohin er zu ziehen für richtig hält.', evidence: true },
          { text: 'Der Mann muss sie aufnehmen und ihr nach seinen Mitteln und seinem Stand das Nötige zum Leben geben.' },
        ],
        solution: 'Sätze 2 und 3',
        explanation: 'Das Gesetzbuch sicherte die Gleichheit der Männer vor dem Gesetz, stellte Ehefrauen aber unter den Willen des Mannes.',
      }),
    'codecivil',
  ],
  [
    'class-erbe',
    NAP.aufstieg,
    classify(
      'Bewahrte Napoleon Errungenschaften der Revolution, oder brach er mit ihnen?',
      ['bewahrt', 'gebrochen'],
      [
        ['Gleichheit der Männer vor dem Gesetz', 0],
        ['Die alten Adelsvorrechte bleiben abgeschafft', 0],
        ['Schutz des Eigentums', 0],
        ['Kritik in Zeitungen wird immer weniger geduldet', 1],
        ['Die Macht wird an seine Familie vererbbar', 1],
        ['Die Sklaverei in Kolonien wird wieder eingeführt', 1],
      ],
      'Napoleons Erbe ist zwiespältig: ein geordnetes Recht, aber eine Herrschaft eines Einzelnen.',
    ),
    'erbe',
  ],
  [
    'img-kroenung',
    NAP.aufstieg,
    () =>
      sourceAnalysisTask({
        mode: 'image',
        question: 'David malte die Kaiserkrönung in Notre-Dame. Was zeigen die markierten Stellen?',
        source: {
          author: 'Jacques-Louis David',
          title: 'Die Krönung Napoleons',
          year: '1805–1807',
          reference: 'Musée du Louvre, Wikimedia Commons',
          kind: 'original',
        },
        image: {
          src: '/history/ge-k7-david-kroenung.jpg',
          alt: 'Gemälde einer Feier in einer großen Kirche mit vielen festlich gekleideten Menschen',
          attribution: 'Jacques-Louis David, gemeinfrei, Wikimedia Commons',
          width: 960,
          height: 600,
        },
        points: [
          { x: 58, y: 73, meaning: 'Napoleon hält selbst eine Krone in die Höhe' },
          { x: 41, y: 88, meaning: 'Joséphine kniet, um gekrönt zu werden' },
          { x: 70, y: 87, meaning: 'Der Papst sitzt und segnet nur' },
          { x: 45, y: 46, meaning: 'Napoleons Mutter, obwohl sie gar nicht dabei war' },
        ],
        distractors: ['Der Papst setzt Napoleon die Krone auf', 'Ein General übergibt Napoleon das Zepter'],
        solution: 'Napoleon mit Krone, kniende Joséphine, segnender Papst, die Mutter in der Loge',
        explanation: 'Das Bild zeigt Macht aus eigener Hand. Als Auftragsbild ordnet es auch Dinge so, wie der Kaiser sie sehen wollte.',
      }),
    'kroenung',
  ],
  [
    'mc-papst',
    NAP.aufstieg,
    mc(
      'Napoleon krönte sich 1804 selbst, der Papst sah zu. Was sollte das zeigen?',
      'Seine Macht verdankte er nicht der Kirche',
      [
        'Er wollte ein König von Gottes Gnaden sein',
        'Der Papst sollte künftig Frankreich regieren',
        'Er gab die Regierung an das Parlament ab',
      ],
      'Zuvor hatten Senat und eine Volksabstimmung den Titel gebilligt. Der Papst segnete die Zeremonie.',
    ),
    'kroenung',
  ],
  [
    'match-begriffe',
    NAP.europa,
    match(
      'Ordne die Begriffe zu.',
      [
        ['Code civil', 'einheitliches Gesetzbuch für Eigentum und Familie'],
        ['Rheinbund', 'Bündnis deutscher Staaten unter seinem Schutz'],
        ['Volksabstimmung', 'Ja oder Nein zu einer Entscheidung von oben'],
        ['Kontinentalsperre', 'Verbot des Handels mit Großbritannien'],
      ],
      'Vertretung der drei Stände vor der Revolution',
      'Mit Recht, Bündnissen, Abstimmungen und Handelsverboten sicherte Napoleon seine Herrschaft.',
    ),
    'codecivil',
  ],
  [
    'mc-abstimmung',
    NAP.aufstieg,
    mc(
      '1802 stimmten laut amtlichem Ergebnis rund 3,65 Millionen für Napoleon als Konsul auf Lebenszeit, nur gut 8000 dagegen. Was sollte man bedenken?',
      'Ein so einseitiges Ergebnis spricht gegen eine freie Wahl',
      [
        'Ein so klares Ergebnis beweist, dass niemand Zweifel hatte',
        'Die Zahlen zeigen, dass Frauen die Mehrheit stellten',
        'Die Zahlen bedeuten, dass Napoleon abgewählt wurde',
      ],
      'Die Stimmabgabe war nicht geheim: Jeder trug sein Votum mit Namen in ein Register ein. Wer Nein schrieb, musste Nachteile fürchten.',
    ),
  ],
  [
    'mc-russland',
    NAP.ende,
    mc(
      'Warum wurde der Feldzug nach Russland 1812 für Napoleons Heer zur Katastrophe?',
      'Nachschub fehlte; Hunger, Kälte und Angriffe zermürbten es',
      [
        'Die russische Flotte schnitt ihm den Rückweg über das Meer ab',
        'Das Heer blieb an der Grenze stehen und kehrte sofort wieder um',
        'Die Soldaten wechselten geschlossen in den Dienst Englands über',
      ],
      'Die russische Armee wich lange zurück, Moskau brannte. Auf dem Rückzug starb der größte Teil des Heeres.',
    ),
  ],
  [
    'multi-deutschland',
    NAP.europa,
    multi(
      'Wie veränderte Napoleons Herrschaft die deutschen Länder?',
      ['Viele kleine Herrschaften verschwanden', 'Ein Bund deutscher Staaten entstand unter seinem Schutz'],
      ['Das Heilige Römische Reich wurde stark vergrößert', 'Alle Staaten erhielten frei gewählte Parlamente'],
      '1806 entstand der Rheinbund, und das Heilige Römische Reich endete im selben Jahr.',
    ),
  ],
  [
    'write-code',
    NAP.recht,
    write(
      'Wie heißt das Gesetzbuch, das Napoleon 1804 einführte?',
      ['Code civil', 'der Code civil', 'Code Napoléon', 'Code Napoleon', 'Code-civil'],
      'Der Code civil wirkte weit über Frankreich hinaus, auch in Teilen Deutschlands.',
    ),
    'codecivil',
  ],
  [
    'write-elba',
    NAP.ende,
    write(
      'Auf welche Mittelmeerinsel wurde Napoleon 1814 nach seiner Abdankung gebracht?',
      ['Elba', 'auf Elba', 'nach Elba', 'die Insel Elba'],
      '1815 verließ er Elba, kehrte für rund hundert Tage an die Macht zurück und unterlag bei Waterloo.',
    ),
  ],
  [
    'sa-stimmen',
    NAP.europa,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Stimmen aus den besetzten Ländern: Lob oder Klage?',
        source: invented('Stimmen aus der napoleonischen Zeit'),
        categories: ['Lob', 'Klage'],
        segments: [
          { text: 'Endlich gilt vor Gericht für alle Männer dasselbe Recht.', category: 'Lob' },
          { text: 'Schon wieder holen sie junge Männer in die Armee.', category: 'Klage' },
          { text: 'Mein Handwerk darf ich nun auch ohne Zunftzwang ausüben.', category: 'Lob' },
          { text: 'Die Steuern für den Krieg werden immer höher.', category: 'Klage' },
          { text: 'Heute Abend gibt es Suppe.' },
        ],
        solution: 'Sätze 1 und 3 Lob, Sätze 2 und 4 Klage',
        explanation: 'Reformen und Kriegslasten kamen zusammen. Deshalb fiel das Urteil oft gespalten aus.',
      }),
  ],
])

/* ------------------------------------------------------------------ Karikatur */

const KAR = {
  art: wiki(
    'Karikatur',
    'Karikaturen sind eine gezeichnete Form der Satire. Sie nehmen Stellung zu Ereignissen, Zuständen oder Personen, oft parteiisch. In politischen Auseinandersetzungen wurden sie häufig wie eine Waffe eingesetzt.',
  ),
  lesen: wiki(
    'Karikatur',
    'Wer eine Zeichnung aus der Vergangenheit verstehen will, braucht Wissen über ihre Zeit. Zuerst lohnt sich ein genauer Blick auf alle Einzelheiten. Auch Schrift im Bild kann Hinweise geben.',
  ),
  staende: wiki(
    'Ständeordnung',
    'Vor 1789 war die Gesellschaft Frankreichs in Stände gegliedert. Die Bauern mussten Abgaben an Grundherren, Kirche und Staat leisten. 1789 erschienen viele Bilder zu diesem Thema.',
  ),
  gillray: bioFw(
    'James Gillray war einer der bekanntesten britischen Zeichner seiner Zeit. Er veröffentlichte das Blatt Anfang 1805. Damals führten Großbritannien und Frankreich Krieg gegeneinander.',
    'Wikipedia (englisch): The Plumb-pudding in Danger',
    'https://en.wikipedia.org/wiki/The_Plumb-pudding_in_Danger',
  ),
}

const DREI_STAENDE = {
  author: 'Unbekannter Zeichner (Kürzel M. P.)',
  title: 'A faut espérer q’eu jeu la finira ben tot',
  year: 1789,
  reference: 'Bibliothèque nationale de France (Gallica), Wikimedia Commons',
  kind: 'original' as const,
}

const karikatur = pool('kar', [
  [
    'img-staende',
    KAR.staende,
    () =>
      sourceAnalysisTask({
        mode: 'image',
        question: 'Eine Karikatur von 1789. Was bedeuten die markierten Stellen?',
        source: DREI_STAENDE,
        image: {
          src: '/history/ge-k7-drei-staende.jpg',
          alt: 'Farbige Zeichnung: Ein gebeugter alter Mann trägt zwei gut gekleidete Männer auf dem Rücken; am Boden sind Tiere',
          attribution: 'Unbekannt (M. P.), 1789, gemeinfrei, Wikimedia Commons (Gallica)',
          width: 500,
          height: 619,
        },
        points: [
          { x: 10, y: 79, meaning: 'Die Hacke zeigt: Er arbeitet auf dem Feld' },
          { x: 32, y: 24, meaning: 'Das Kreuz kennzeichnet die Geistlichkeit' },
          { x: 76, y: 58, meaning: 'Der Degen kennzeichnet den Adel' },
          { x: 80, y: 85, meaning: 'Tiere fressen die Ernte: Jagdrecht des Adels' },
        ],
        distractors: ['Die Krone kennzeichnet den König', 'Die Waage zeigt ein gerechtes Gericht'],
        solution: 'Hacke: Feldarbeit; Kreuz: Geistlichkeit; Degen: Adel; Tiere: Jagdrecht',
        explanation: 'Ein Mann des Dritten Standes trägt die beiden anderen Stände. Die Bauern durften die Tiere nicht vertreiben oder jagen.',
      }),
    'staendebild',
  ],
  [
    'img-pudding',
    KAR.gillray,
    () =>
      sourceAnalysisTask({
        mode: 'image',
        question: 'Gillray zeichnet 1805 den britischen Premierminister Pitt und Kaiser Napoleon. Deute die markierten Stellen.',
        source: {
          author: 'James Gillray',
          title: 'The Plumb-pudding in danger',
          year: 1805,
          reference: 'Library of Congress, Wikimedia Commons',
          kind: 'original',
        },
        image: {
          src: '/history/ge-k7-gillray-pudding.jpg',
          alt: 'Farbige Zeichnung: Zwei Männer mit großen Hüten sitzen an einem Tisch und schneiden in eine große Kugel',
          attribution: 'James Gillray, gemeinfrei, Wikimedia Commons (Library of Congress)',
          width: 960,
          height: 687,
        },
        points: [
          { x: 16, y: 45, meaning: 'Pitt, hager und lang gezeichnet' },
          { x: 81, y: 69, meaning: 'Napoleon, klein und gierig gezeichnet' },
          { x: 37, y: 60, meaning: 'Britannien schneidet sich das Meer ab' },
          { x: 57, y: 73, meaning: 'Frankreich schneidet sich Europa ab' },
        ],
        distractors: ['Pitt überreicht ein Friedensangebot', 'Britannien verteidigt Europa gegen Frankreich'],
        solution: 'Pitt links, Napoleon rechts; Meer für Britannien, Europa für Frankreich',
        explanation: 'Die Erdkugel liegt wie ein Pudding auf dem Tisch. Jeder nimmt sich, worin sein Land stark ist.',
      }),
    'pudding',
  ],
  [
    'sa-text',
    KAR.lesen,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Auf Gillrays Blatt steht auch Text (übersetzt).',
        statement: 'Der Text wirft den beiden Maßlosigkeit vor.',
        source: {
          author: 'James Gillray',
          title: 'Aufschriften des Blattes „The Plumb-pudding in danger“ (eigene Übersetzung)',
          year: 1805,
          reference: 'London, H. Humphrey, 26. Februar 1805',
          kind: 'translation',
        },
        segments: [
          { text: 'Der Plumpudding in Gefahr' },
          { text: 'oder: Staats-Feinschmecker bei einem kleinen Abendessen' },
          { text: 'Die große Erdkugel selbst […] ist zu klein, um so unersättlichen Appetit zu stillen.', evidence: true },
          { text: 'London, erschienen bei H. Humphrey' },
        ],
        solution: 'Satz 3',
        explanation: '„Unersättlich“ heißt: nie genug. Damit ist die Gier nach Macht gemeint.',
      }),
  ],
  [
    'mc-pudding',
    KAR.gillray,
    mc(
      'Was will Gillray mit dem Pudding in Form der Erdkugel vor allem sagen?',
      'Zwei Mächte teilen die Welt unter sich auf',
      [
        'Die beiden feiern gemeinsam ein Friedensfest',
        'In England gibt es zu wenig Essen für alle',
        'Beide Länder wollen die Welt gemeinsam erforschen',
      ],
      'Die Zeichnung verspottet beide Seiten: Auch der eigene Regierungschef greift zu.',
    ),
    'pudding',
  ],
  [
    'mc-unterschrift',
    KAR.lesen,
    mc(
      'Unter dem Bild der drei Stände steht sinngemäß: „Man muss hoffen, dass dieses Spiel bald vorbei ist.“ Was drückt das aus?',
      'Die Hoffnung, dass die ungerechte Last bald endet',
      [
        'Die Freude, dass die Ernte besonders gut ausfiel',
        'Den Wunsch, dass alles auf ewig so bleiben möge',
        'Die Sorge, dass ein Würfelspiel zu lange dauert',
      ],
      'Mit „Spiel“ ist die bestehende Ordnung gemeint. Die Schreibweise ahmt die Sprache einfacher Leute nach.',
    ),
  ],
  [
    'write-stand',
    KAR.staende,
    write(
      'Ein alter Bauer trägt auf der Zeichnung von 1789 zwei andere. Welchen Stand stellt er dar? (z. B. „erster Stand“)',
      ['Dritter Stand', 'der Dritte Stand', '3. Stand', 'dritter', 'den Dritten Stand'],
      'Zum Dritten Stand gehörten alle, die weder Geistliche noch Adlige waren.',
    ),
    'staendebild',
  ],
  [
    'write-mittel',
    KAR.art,
    write(
      'Wie nennt man das Mittel, bei dem eine Nase, ein Hut oder ein Bauch absichtlich viel zu groß gezeichnet wird?',
      ['Übertreibung', 'die Übertreibung', 'Übertreiben', 'Überzeichnung'],
      'Übertreibung hebt hervor, was der Zeichner für wichtig oder lächerlich hält.',
    ),
    'mittel',
  ],
  [
    'match-mittel',
    KAR.art,
    match(
      'Ordne den Mitteln einer Karikatur ihre Wirkung zu.',
      [
        ['Übertreibung', 'Ein Merkmal fällt sofort ins Auge'],
        ['Symbol', 'Ein Zeichen steht für eine Idee oder Gruppe'],
        ['Personifikation', 'Ein Land oder Stand erscheint als eine Person'],
        ['Bildunterschrift', 'Worte lenken, wie man das Bild versteht'],
      ],
      'Alles wird maßstabsgetreu abgebildet',
      'Diese Mittel machen eine Aussage schnell verständlich, aber auch einseitig.',
    ),
    'mittel',
  ],
  [
    'match-symbole',
    KAR.staende,
    match(
      'Welches Zeichen steht für welche Gruppe? Denke an Frankreich 1789.',
      [
        ['Kreuz an der Brust', 'Geistlichkeit'],
        ['Degen am Gürtel', 'Adel'],
        ['Hacke in der Hand', 'Bauern'],
      ],
      'Soldaten',
      'Zeichner nutzten Dinge, die jeder sofort einer Gruppe zuordnen konnte.',
    ),
    'staendebild',
  ],
  [
    'class-stufen',
    KAR.lesen,
    classify(
      'Beschreiben, deuten oder Hintergrund? Ordne die Sätze zum Blatt von Gillray.',
      ['beschreiben', 'deuten', 'Hintergrundwissen'],
      [
        ['Zwei Männer schneiden an einem Tisch in eine Kugel', 0],
        ['Die Männer tragen übergroße Hüte', 0],
        ['Die Kugel steht für die Welt', 1],
        ['Das Abschneiden steht für das Aufteilen von Macht', 1],
        ['1805 führten Frankreich und Großbritannien Krieg', 2],
        ['Napoleon hatte sich kurz zuvor zum Kaiser gekrönt', 2],
      ],
      'Erst wird nur gesagt, was zu sehen ist. Dann folgen die Deutung und das Wissen über die Zeit.',
    ),
    'pudding',
  ],
  [
    'class-arten',
    KAR.art,
    classify(
      'Person, Typ oder Sache im Mittelpunkt?',
      ['bestimmte Person', 'Gruppe als Typ', 'Sache'],
      [
        ['Ein Minister ist an seiner langen Nase erkennbar', 0],
        ['Ein Kaiser ist an Gesicht und Hut zu erkennen', 0],
        ['Ein Mann mit Hacke steht für alle Bauern', 1],
        ['Ein Herr mit Degen steht für den ganzen Adel', 1],
        ['Ein riesiger Geldsack drückt ein Haus zusammen', 2],
        ['Eine Waage kippt unter einer Steuerliste um', 2],
      ],
      'Individualkarikaturen zielen auf Einzelne, Typenkarikaturen auf Gruppen. Sachkarikaturen arbeiten vor allem mit Dingen.',
    ),
  ],
  [
    'multi-pruefen',
    KAR.lesen,
    multi(
      'Was solltest du prüfen, bevor du eine Karikatur als Quelle nutzt?',
      ['wann und wo sie erschienen ist', 'wen sie angreift und aus wessen Sicht'],
      ['ob alle Größenverhältnisse stimmen', 'ob die Farben der Wirklichkeit entsprechen'],
      'Karikaturen wollen nicht genau abbilden. Entscheidend sind Anlass, Absicht und Publikum.',
    ),
  ],
  [
    'mc-quellenwert',
    KAR.art,
    mc(
      'Was verrät eine Karikatur von 1789 Historikern besonders gut?',
      'wie Zeitgenossen über Missstände urteilten',
      [
        'wie hoch genau die Steuern in Frankreich waren',
        'wie die abgebildeten Menschen wirklich aussahen',
        'wie alle Franzosen ohne Ausnahme dachten',
      ],
      'Eine Karikatur ist eine Meinung. Sie zeigt, was Menschen bewegte, aber nicht die ganze Wirklichkeit.',
    ),
  ],
  [
    'sa-aussagen',
    KAR.lesen,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Zwei Schüler sprechen über das Bild der drei Stände. Trenne Beobachtung und Urteil.',
        source: invented('Notizen aus dem Unterricht'),
        categories: ['Beobachtung', 'Deutung'],
        segments: [
          { text: 'Der alte Mann geht gebückt.', category: 'Beobachtung' },
          { text: 'Das zeigt, wie schwer die Lasten des Volkes sind.', category: 'Deutung' },
          { text: 'Am Boden fressen Tiere einen Kohlkopf.', category: 'Beobachtung' },
          { text: 'Der Zeichner hält die Vorrechte für ungerecht.', category: 'Deutung' },
          { text: 'Ich habe heute meinen Stift vergessen.' },
        ],
        solution: 'Sätze 1 und 3 Beobachtung, Sätze 2 und 4 Deutung',
        explanation: 'Beobachtungen kann jeder im Bild nachprüfen. Deutungen müssen begründet werden.',
      }),
  ],
  [
    'ce-wirkung',
    KAR.art,
    cause(
      'Ordne: Was der Zeichner tut und was das beim Betrachter bewirkt.',
      [
        ['Er zeichnet die Bauern als alten, gebückten Mann', 'Man empfindet Mitleid mit den Belasteten'],
        ['Er lässt zwei gut Gekleidete lächelnd obenauf sitzen', 'Man ärgert sich über die Bevorzugten'],
        ['Er zeigt die Welt als Speise auf einem Tisch', 'Man erkennt die Gier der Mächtigen'],
      ],
      'Karikaturen lenken Gefühle. Wer das erkennt, kann ihre Aussage besser prüfen.',
    ),
  ],
])

export const GESCHICHTE_7_NEU_J_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k7-lb3-alleinherrschaft__neu': ueberblick,
  'ge-k7-lb3-england__neu': england,
  'ge-k7-lb3-konstitutionelle-monarchie': konstitutionell,
  'ge-k7-lb3-usa__neu': usa,
  'ge-k7-lb3-usa-mitwirkung': mitwirkung,
  'ge-k7-lb3-franzoesische-revolution__neu': revolution,
  'ge-k7-lb3-napoleon__neu': napoleon,
  'ge-k7-lb3-karikatur': karikatur,
}
