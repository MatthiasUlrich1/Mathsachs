/**
 * Geschichte Oberstufe, Leistungskurs 11, LB2 „Industriegesellschaft“, Teil 1 (Paket OS P9):
 * Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen. Die Originale bleiben unverändert.
 * Übersetzungen (kind 'translation') sind eigene Übertragungen aus gemeinfreien Ausgaben, die Fundstelle steht in `reference`.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os9.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { idKeyTask, type IdKeyTaskInput } from './idKeyTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, curveDrawTask, multiSelectTask, pieChartTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsame Fakt-ID(s)] */
type Item = [key: string, wissen: string, build: Build, fact?: string | string[]]

const fw = (text: string, page: string) =>
  bioFw(text, `Wikipedia: ${page}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`)

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:lk:os9:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:lk:os9:fakt:${f}`) : []
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey, ...facts], fachwissen: fw(wissen, page) }
  }
}

const NO_FW = bioFw('')

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => () =>
  multiSelectTask({ question, choices: [...wrong.slice(0, 1), ...correct, ...wrong.slice(1)], correct, solution: correct.join('; '), explanation })

const match = (question: string, pairs: [string, string][], distractor: string, explanation: string): Build => (rng) =>
  matchTermsTask(rng, {
    question,
    terms: pairs.map((p) => p[0]),
    meanings: pairs.map((p) => p[1]),
    distractor,
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
    fachwissen: NO_FW,
  })

/** Jeder Eintrag: [Aussage, Index der Gruppe]. */
const classify = (question: string, groups: string[], entries: [string, number][], explanation: string): Build => (rng) =>
  classifySlotsTask(rng, {
    question,
    slotLabels: groups,
    itemLabels: entries.map((e) => e[0]),
    correctSlots: entries.map((e) => e[1]),
    solution: groups.map((g, i) => `${g}: ${entries.filter((e) => e[1] === i).map((e) => e[0]).join(', ')}`).join('; '),
    explanation,
    fachwissen: NO_FW,
  })

/** `labels` in der richtigen Reihenfolge. */
const sort = (question: string, labels: string[], explanation: string): Build => (rng) =>
  sortChronologyTask(rng, { question, labels, solution: labels.join(' → '), explanation, fachwissen: NO_FW })

const cause = (question: string, pairs: [string, string][], explanation: string): Build => (rng) => {
  const right = shuffleChoices(rng, pairs.map((p) => p[1]), pairs[0]![1])
  return causeEffectTask({
    question,
    left: pairs.map((p, i) => ({ id: `u${i}`, label: p[0] })),
    right: right.map((label) => ({ id: `w${pairs.findIndex((p) => p[1] === label)}`, label })),
    correctLinks: Object.fromEntries(pairs.map((_, i) => [`u${i}`, `w${i}`])),
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
  })
}

const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)
const pie = (input: Parameters<typeof pieChartTask>[0]): Build => () => pieChartTask(input)
const curve = (input: Parameters<typeof curveDrawTask>[0]): Build => () => curveDrawTask(input)
const idkey = (input: IdKeyTaskInput): Build => () => idKeyTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)

const original = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'original' as const,
})

/** Eigene Übersetzung; `reference` nennt die Originalstelle. */
const translated = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference: `eigene Übersetzung; ${reference}`,
  kind: 'translation' as const,
})

// ---------------------------------------------------------------------------
// 1  Merkmale der vorindustriellen Gesellschaft
// ---------------------------------------------------------------------------
const VORINDUSTRIELL = topic('vorindustriell', 'Ständeordnung', [
  [
    'alr-bauern',
    'Das Allgemeine Landrecht für die preußischen Staaten trat 1794 in Kraft. Es ordnete die Rechte der Menschen ausdrücklich nach ihrem Stand.',
    source({
      mode: 'text',
      question: 'Preußisches Allgemeines Landrecht von 1794 über Bauern: Welche Bestimmungen binden Untertanen an Gut und Herrschaft, welche erkennen ihnen eigene Rechte zu?',
      source: original('Preußischer Gesetzgeber', 'Allgemeines Landrecht für die Preußischen Staaten, Teil II, Titel 7', 1794, '§§ 133, 147, 150, 161 und 240'),
      categories: ['Bindung', 'eigenes Recht'],
      segments: [
        { text: 'Unterthanen sind ihrer Herrschaft Treue, Ehrfurcht, und Gehorsam schuldig.', category: 'Bindung' },
        { text: 'Sie dürfen das Gut, zu welchem sie geschlagen sind, ohne Bewilligung ihrer Grundherrschaft nicht verlassen.', category: 'Bindung' },
        { text: 'Unterthanen werden, außer der Beziehung auf das Gut, zu welchem sie geschlagen sind, in ihren Geschäften und Verhandlungen als freye Bürger des Staats angesehen.', category: 'eigenes Recht' },
        { text: 'Unterthanen können, gleich andern Bürgern des Staats, freyes Vermögen erwerben und besitzen.', category: 'eigenes Recht' },
      ],
      solution: 'Bindung: Gehorsam und Verbot wegzuziehen; eigenes Recht: Stellung als Bürger außerhalb der Gutsbeziehung und Vermögenserwerb',
      explanation: 'Das Gesetz beschreibt keine Leibeigenschaft ohne jedes Recht, aber eine Untertänigkeit, die Freizügigkeit und Lebensführung begrenzt. Erst beides zusammen ergibt das Bild.',
    }),
    'alr',
  ],
  [
    'alr-adressat',
    'Gesetzbücher sind normative Quellen. Sie sagen, was gelten sollte, und lassen offen, wie es im Alltag gehandhabt wurde.',
    mc(
      'Das preußische Landrecht von 1794 bestimmt, Untertanen dürften ihr Gut nicht ohne Erlaubnis verlassen. Was lässt sich daraus allein sicher folgern?',
      'Der Staat erkannte diese Bindung rechtlich an; wie oft sie durchgesetzt oder umgangen wurde, bleibt offen.',
      [
        'Die Bindung wurde im Alltag streng durchgesetzt, sonst hätte man sie nicht in ein Gesetz geschrieben.',
        'Die Bindung an das Gut war damals neu und wurde erst mit dem Landrecht von 1794 geschaffen.',
        'Die Untertanen galten auch bei Verträgen und Besitz als unfreie Personen ihrer Herrschaft.',
      ],
      'Eine Norm belegt eine Rechtslage in ihrem Geltungsbereich. Für die Praxis braucht man Gerichtsakten, Gutsrechnungen oder Beschwerden.',
    ),
    'alr',
  ],
  [
    'friedrich',
    'Preußische Könige wollten die Zahl der Bauernstellen erhalten. Bauern zahlten Steuern und stellten Soldaten.',
    source({
      mode: 'evidence',
      question: 'Friedrich II. rügt 1755 die Kurmärkische Kammer wegen Missständen in der Prignitz. Belege, mit welchem Maßstab der König sein Eingreifen rechtfertigt.',
      source: original('Friedrich II. von Preußen', 'Denkschrift an die Kurmärkische Kammer', 1755, '15. November 1755, gekürzt nach German History in Documents and Images'),
      statement: 'Der König rechtfertigt sein Eingreifen mit dem Vorrang des Ganzen vor dem Vorteil Einzelner.',
      segments: [
        { text: 'unter den Vorwandt von neuen Etablissements, [haben] verschiedene von Adel viele Bauer-Güther und pertinentzien an sich gezogen […].' },
        { text: '[…] die allermehreste von Adel in der Prignitz [haben] weder ein ordentliches Reglement, noch eine ferme Verfassung, wornach der Bauer und Unterthan seine Dienste und Abgaben prästiren muss […].' },
        { text: '[…] dass verschiedene von denen Landräthen der Prignitz sich sehr weit von ihrer Pflicht und devoir entfernet haben […].' },
        { text: '[…] allermassen das allgemeine Beste hierunter den particulier-interesse schlechterdings zu preferiren ist […].', evidence: true },
      ],
      solution: 'Der Satz über den Vorrang des allgemeinen Besten vor dem Partikularinteresse',
      explanation: 'Die Aneignung von Bauerngütern, die fehlende Dienstordnung und das Verhalten der Landräte sind der Anlass. Der Vorrang des allgemeinen Besten ist der Maßstab, mit dem der König sein Eingreifen begründet.',
    }),
    'bauernschutz',
  ],
  [
    'zunftrecht',
    'Die Reichshandwerksordnung von 1731 reagierte auf Konflikte mit organisierten Gesellen und auf Klagen über Missbräuche der Zünfte. Sie galt als Reichsgesetz, ihre Umsetzung oblag den einzelnen Territorien.',
    source({
      mode: 'text',
      question: 'Reichshandwerksordnung von 1731: Welche Stellen unterstellen die Zünfte der Obrigkeit, welche regeln Nachweise und Arbeitssuche der Gesellen?',
      source: original('Kaiser Karl VI. und Reich', 'Reichshandwerksordnung', 1731, '§§ I und II, gekürzt nach German History in Documents and Images'),
      categories: ['Aufsicht der Obrigkeit', 'Weg der Gesellen'],
      segments: [
        { text: 'Sollen im Heil. Röm. Reich die Handwerker unter sich keine Zusammenkünfte, ohne Vorwissen ihrer ordentlichen Obrigkeit […] anzustellen Macht haben.', category: 'Aufsicht der Obrigkeit' },
        { text: '[Es sollen] alldiejenige [Handwerksartikel], welche […] ohne nurgedachter Obrigkeiten Erlaubniß […] aufgerichtet worden, […] null, nichtig, ungültig, und unkräftig seyn.', category: 'Aufsicht der Obrigkeit' },
        { text: 'Ein jeder Lehr-Jung […] soll seinen Geburts-Brief […] in die Meister-Lade legen.', category: 'Weg der Gesellen' },
        { text: '[Der Geselle erhält ein Attestat,] auf dessen Vorweisung ihn alle Meister, so Gesellen brauchen, unweigerlich zu förderen schuldig und verbunden seynd.', category: 'Weg der Gesellen' },
      ],
      solution: 'Aufsicht: Zusammenkünfte und Artikel nur mit Obrigkeit; Gesellen: Geburtsbrief hinterlegen, Arbeit auf Vorweisung der Nachweise',
      explanation: 'Das Reich wollte die Zünfte nicht abschaffen, sondern ihre Selbstregelung begrenzen. Die Durchsetzung lag bei den einzelnen Reichsständen.',
    }),
    'zunft',
  ],
  [
    'malthus',
    'Thomas Robert Malthus veröffentlichte 1798 einen Essay über das Bevölkerungsgesetz. Er schrieb in einer Zeit, in der Missernten noch Hunger bedeuten konnten.',
    curve({
      question: 'Malthus, 1798: Die Bevölkerung wachse ohne Hemmnisse in geometrischer Folge (1, 2, 4, 8, 16), die Nahrung nur in arithmetischer (1, 2, 3, 4, 5). Zeichne die Kurve der Bevölkerung über fünf Zeitschritte.',
      xAxis: { min: 0, max: 4, step: 1, label: 'Zeitschritt' },
      yAxis: { min: 0, max: 16, step: 4, label: 'Einheiten' },
      target: { type: 'samples', points: [[0, 1], [1, 2], [2, 4], [3, 8], [4, 16]] },
      tolerance: { abs: 1 },
      solution: '1, 2, 4, 8, 16: eine immer steilere Kurve',
      explanation: 'Die Folge verdoppelt sich je Schritt. Das ist ein Gedankenmodell von Malthus, keine gemessene Bevölkerungsreihe.',
    }),
    'malthus',
  ],
  [
    'malthus-urteil',
    'Malthus schloss aus seinem Modell, dass Hemmnisse wie Hunger, Krankheit oder späte Heirat das Bevölkerungswachstum begrenzen. Industrieländer wuchsen später stark an Bevölkerung und zugleich an Nahrungsmitteln je Kopf.',
    mc(
      'Malthus sah 1798 das Bevölkerungswachstum durch die Nahrung begrenzt. Wie ist sein Modell aus heutiger Sicht am treffendsten zu beurteilen?',
      'Es beschreibt Grenzen agrarischer Gesellschaften plausibel, unterschätzte aber die späteren Produktivitätsgewinne.',
      [
        'Es wurde durch die Industrieländer bestätigt, weil dort später die Zahl der Geburten je Familie sank.',
        'Es war schon für seine Zeit verfehlt, weil Missernten um 1800 keinen Hunger mehr auslösen konnten.',
        'Es gilt unverändert, weil sich die Anbauflächen bis heute nicht beliebig vermehren lassen.',
      ],
      'Ein Modell kann für seine Zeit Wichtiges erfassen und trotzdem eine Entwicklung verfehlen, die seine Annahmen aufhebt.',
    ),
    'malthus',
  ],
  [
    'verlag-schluessel',
    'Schon vor den Fabriken gab es verschiedene Formen, Waren herzustellen. Sie unterschieden sich darin, wem Rohstoff und Absatz gehörten und wo gearbeitet wurde.',
    idkey({
      mode: 'walk',
      question: 'Um 1780: Familien auf dem Land weben in ihrer Stube. Ein Kaufmann liefert das Garn, zahlt je Stück und verkauft das Tuch in ferne Länder. Bestimme die Produktionsform.',
      specimen: 'verlag',
      couplets: [
        {
          id: '1',
          feature: 'Absatz und Material',
          a: { text: 'Ein Kaufmann stellt das Material und übernimmt den Verkauf', value: 'Kaufmann', goto: '2' },
          b: { text: 'Die Produzenten beschaffen und verkaufen selbst', value: 'selbst', taxon: 'zunft' },
        },
        {
          id: '2',
          feature: 'Arbeitsort',
          a: { text: 'Gearbeitet wird in den Wohnungen der Familien', value: 'daheim', taxon: 'verlag' },
          b: { text: 'Die Arbeitskräfte arbeiten zentral in einem Gebäude', value: 'zentral', goto: '3' },
        },
        {
          id: '3',
          feature: 'Antrieb',
          a: { text: 'Gearbeitet wird überwiegend mit der Hand', value: 'Hand', taxon: 'manufaktur' },
          b: { text: 'Kraftmaschinen treiben die Arbeitsgeräte an', value: 'Maschine', taxon: 'fabrik' },
        },
      ],
      taxa: [
        { id: 'verlag', label: 'Verlagssystem', description: 'Kaufmann liefert Material und verkauft, gearbeitet wird daheim.', traits: { 'Absatz und Material': 'Kaufmann', Arbeitsort: 'daheim' } },
        { id: 'zunft', label: 'Zunfthandwerk' },
        { id: 'manufaktur', label: 'Manufaktur' },
        { id: 'fabrik', label: 'Fabrik' },
      ],
      solution: 'Kaufmann stellt Material → Arbeit daheim: Verlagssystem',
      explanation: 'Der Verleger verbindet ländliche Hausarbeit mit fernen Märkten. Die Familien behalten ihre Werkzeuge, verlieren aber den Zugang zum Absatz.',
    }),
    'verlag',
  ],
  [
    'proto',
    'Franklin Mendels prägte 1972 für das ländliche Heimgewerbe, das für überregionale Märkte produzierte, den Begriff Protoindustrialisierung. Er verstand es als erste Phase, die auf die Industrialisierung vorbereitete.',
    mc(
      'Franklin Mendels nannte 1972 das ländliche Heimgewerbe für Fernmärkte eine erste Phase der Industrialisierung. Welcher Befund würde seine These am stärksten einschränken?',
      'Viele Regionen mit dichtem Heimgewerbe verloren ihr Gewerbe wieder und wurden nicht zu Industriegebieten.',
      [
        'Einige Industriegebiete entstanden dort, wo zuvor dichtes Heimgewerbe für Fernmärkte bestanden hatte.',
        'Manche Verleger häuften Kapital an, das sie später in eigenen Fabriken mit Maschinen anlegten.',
        'Viele Familien verbanden das Heimgewerbe lange mit der Landwirtschaft, statt ganz davon zu leben.',
      ],
      'Eine These über eine notwendige Vorstufe wird durch Gegenfälle geprüft: Regionen, die die Bedingung erfüllten und trotzdem nicht industrialisiert wurden.',
    ),
    'mendels',
  ],
  [
    'energie',
    'E. A. Wrigley nennt die vorindustrielle Wirtschaft eine organische Ökonomie, weil Energie und Rohstoffe fast ganz vom Pflanzenwuchs abhingen (Continuity, Chance and Change, 1988).',
    multi(
      'Der Historiker E. A. Wrigley beschreibt (1988) die vorindustrielle Wirtschaft als organisch. Welche Folgen hat die Abhängigkeit von Holz, Zugtieren, Wind und Wasser?',
      [
        'Anbaufläche musste zwischen Nahrung, Futter und Brennstoff aufgeteilt werden',
        'Wachstum stieß an die Grenzen dessen, was jährlich nachwachsen konnte',
      ],
      [
        'Steigende Nachfrage ließ die jährlich nutzbare Energie in gleichem Maß mitwachsen',
        'Wind- und Wasserkraft machten Gewerbe unabhängig von Ort und Jahreszeit',
      ],
      'Fläche begrenzt in einer organischen Ökonomie die verfügbare Energie. Kohle lockerte diese Grenze, weil sie einen über sehr lange Zeit gespeicherten Vorrat erschloss.',
    ),
    'organisch',
  ],
  [
    'ganzes-haus',
    'Haushalte auf dem Land und im Handwerk waren oft zugleich Wohnung und Betrieb. Ob die Industrie Wohnen und Arbeiten schlagartig trennte, ist eine Frage des Befunds.',
    classify(
      'These: „Mit der Industrie trennten sich Wohnen und Arbeiten.“ Welche Befunde sprechen für einen Bruch, welche für fließende Übergänge?',
      ['für einen Bruch', 'für Übergänge'],
      [
        ['Fabrikordnungen legen Arbeitsbeginn unabhängig vom Haushalt fest', 0],
        ['Heimarbeiterinnen nähen um 1900 gegen Stücklohn in der Stube', 1],
        ['Der Lohn wird außerhalb der Wohnung verdient und in Geld gezahlt', 0],
        ['Arbeiterfamilien nehmen Kostgänger auf und verdienen so mit der Wohnung', 1],
      ],
      'Für die Fabrikarbeit war die Trennung prägend. Heimarbeit und Kostgänger zeigen, dass die Wohnung für viele ein Ort des Erwerbs blieb.',
    ),
    'haus',
  ],
  [
    'ernte',
    'In agrarischen Gesellschaften lebte die große Mehrheit auf dem Land. Eine schlechte Ernte wirkte sich über die Preise auf viele Wirtschaftsbereiche aus.',
    cause(
      'Vorindustrielle Wirtschaft nach einer Missernte: Ordne jeder Ursache ihre unmittelbare Wirkung zu.',
      [
        ['Die Ernte fällt aus', 'Getreide wird knapp und teuer'],
        ['Brot verschlingt fast das ganze Einkommen', 'Familien kaufen kaum noch Gewerbewaren'],
        ['Handwerker finden weniger Käufer', 'Gesellen verlieren Arbeit und Verdienst'],
      ],
      'Die Agrarkrise wurde über die Preise zur Gewerbekrise. Dieses Muster unterscheidet sich von Absatzkrisen der späteren Industriewirtschaft.',
    ),
    'krise',
  ],
  [
    'stand-klasse',
    'Stände wurden durch Recht und Herkunft bestimmt, Klassen nach einem verbreiteten Verständnis durch die wirtschaftliche Lage. Beide Ordnungen konnten nebeneinander bestehen.',
    match(
      'Ordne die Begriffe zur Beschreibung der Gesellschaftsordnung zu.',
      [
        ['Stand', 'durch Geburt und Recht bestimmte Stellung'],
        ['Klasse', 'durch wirtschaftliche Lage bestimmte Gruppe'],
        ['Privileg', 'Vorrecht einer Gruppe vor anderen'],
        ['Untertänigkeit', 'persönliche Abhängigkeit von einer Herrschaft'],
      ],
      'durch Wahl übertragenes Amt',
      'Die Begriffe beschreiben Ordnungsprinzipien. Im 19. Jahrhundert verloren Stände an rechtlicher Bedeutung, ohne dass die Unterschiede sofort verschwanden.',
    ),
    'staende',
  ],
  [
    'ordnung',
    'Die Gesellschaftsordnung wurde oft als Pyramide dargestellt. Solche Bilder vereinfachen, weil es innerhalb jeder Gruppe große Unterschiede gab.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Gutsherrschaft in Ostelbien',
        year: 'um 1790',
        boxes: [
          { id: 'koenig', label: 'König', row: 0, col: 1 },
          { id: 'guts', label: 'Gutsherr', row: 1, col: 1 },
          { id: 'bauer', label: 'Unter-|tänige Bauern', row: 2, col: 1 },
        ],
        relations: [
          { from: 'koenig', to: 'guts', kind: 'weist' },
          { from: 'guts', to: 'bauer', kind: 'weist' },
          { from: 'bauer', to: 'guts', kind: 'leistet' },
        ],
      },
      distractors: ['Fabrik-|herr', 'Zunft-|meister'],
      blanks: ['guts', 'bauer'],
      question: 'Vereinfachtes Schema der Gutsherrschaft: Wer steht zwischen Monarch und Bauern, und wer leistet dieser Person Dienste und Abgaben?',
      solution: 'Gutsherr in der Mitte, untertänige Bauern unten',
      explanation: 'Der Gutsherr übte auf seinem Besitz auch obrigkeitliche Rechte aus. Die Bauern schuldeten Dienste und Abgaben.',
    }),
    'gutsherr',
  ],
  [
    'quellengrenze',
    'Für das 18. Jahrhundert stammen viele Zeugnisse von Behörden, Gutsherren und gelehrten Beobachtern. Bauern und Tagelöhner hinterließen seltener eigene Texte.',
    mc(
      'Du willst den Alltag von Tagelöhnern um 1780 untersuchen, hast aber vor allem Gesetze und Berichte von Beamten. Welche Folgerung ist methodisch richtig?',
      'Die Quellen zeigen den Blick der Obrigkeit; Aussagen über das Erleben brauchen Vorsicht und weitere Funde.',
      [
        'Amtliche Berichte sind verlässlich, weil Beamte die Verhältnisse vor Ort dienstlich prüfen mussten.',
        'Die Quellen taugen für diese Frage nicht, weil ihre Verfasser selbst keine Tagelöhner waren.',
        'Die Gesetze zeigen den Alltag, weil sie aus den üblichen Gewohnheiten der Dörfer hervorgingen.',
      ],
      'Wer eine Quelle verfasste und wozu, prägt, was sie sichtbar macht. Daraus folgt Vorsicht, nicht Schweigen.',
    ),
  ],
  [
    'zunft-reichweite',
    'Die Reichshandwerksordnung von 1731 ist eine normative Quelle. Reichsgesetze mussten von den einzelnen Territorien umgesetzt werden.',
    classify(
      'Die Reichshandwerksordnung von 1731 verbietet Zusammenkünfte der Handwerker ohne Wissen der Obrigkeit und verlangt Nachweise von Lehrlingen. Was belegt sie selbst, was bleibt offen?',
      ['belegt die Norm', 'bleibt offen'],
      [
        ['Das Reich wollte Zusammenkünfte an die Obrigkeit binden', 0],
        ['Die Territorien setzten die Vorschriften einheitlich durch', 1],
        ['Lehrlinge sollten einen Nachweis ihrer Geburt hinterlegen', 0],
        ['Gesellen unterließen seitdem eigene Absprachen', 1],
      ],
      'Ein Gesetz zeigt, was gelten sollte und welche Konflikte man regeln wollte. Ob es befolgt wurde, zeigen erst Akten aus den Städten und Territorien.',
    ),
    'zunft',
  ],
])

// ---------------------------------------------------------------------------
// 2  Strukturelle Bedingungen: Reformen, Märkte, Recht
// ---------------------------------------------------------------------------
const STRUKTUREN = topic('strukturen', 'Preußische Reformen', [
  [
    'oktoberedikt',
    'Preußen erließ das Oktoberedikt am 9. Oktober 1807, wenige Monate nach dem Frieden von Tilsit. Es gehört zu den Reformen nach der Niederlage gegen Napoleon.',
    source({
      mode: 'text',
      question: 'Oktoberedikt, Preußen 1807: Markiere, was den Erwerb von Land und Beruf öffnet und was die persönliche Abhängigkeit beendet.',
      source: original('Friedrich Wilhelm III.', 'Edikt den erleichterten Besitz und den freien Gebrauch des Grundeigentums betreffend', 1807, '§§ 1, 2, 10 und 12'),
      categories: ['Öffnung von Land und Beruf', 'Ende der Untertänigkeit'],
      segments: [
        { text: 'Jeder Einwohner Unsrer Staaten ist […] zum eigenthümlichen und Pfandbesitz unbeweglicher Grundstücke aller Art berechtigt.', category: 'Öffnung von Land und Beruf' },
        { text: 'Jeder Edelmann ist, ohne allen Nachtheil seines Standes, befugt, bürgerliche Gewerbe zu treiben.', category: 'Öffnung von Land und Beruf' },
        { text: 'Nach dem Datum dieser Verordnung entsteht fernerhin kein Unterthänigkeits-Verhältniß […].', category: 'Ende der Untertänigkeit' },
        { text: 'Nach dem Martini-Tage 1810 giebt es nur freie Leute.', category: 'Ende der Untertänigkeit' },
      ],
      solution: 'Öffnung: Grundbesitz und bürgerliche Gewerbe für Adel; Ende: keine neue Untertänigkeit, ab Martini 1810 nur freie Leute',
      explanation: 'Das Edikt verband Wirtschaftsfreiheit mit persönlicher Freiheit. Dienste, die auf dem Grundbesitz lagen, endeten damit noch nicht.',
    }),
    'oktober',
  ],
  [
    'oktober-grenze',
    'Persönliche Freiheit und Eigentum am Hof waren zwei verschiedene Fragen. Die zweite regelte erst das Regulierungsedikt von 1811.',
    mc(
      'Ein Bauer in Preußen ist nach dem Oktoberedikt ab 1810 persönlich frei. Was bedeutete das noch nicht?',
      'Er war dadurch noch nicht Eigentümer seines Hofes und konnte weiter Dienste schulden.',
      [
        'Er durfte seinen Beruf weiterhin nicht ohne die Erlaubnis seines früheren Gutsherrn wählen.',
        'Er hatte für die persönliche Freiheit zuerst ein Drittel seines Landes abgeben müssen.',
        'Er durfte zwar Land erwerben, adlige Güter blieben Bürgern und Bauern aber verschlossen.',
      ],
      'Die Befreiung der Person und die Ablösung der auf dem Hof liegenden Lasten waren zwei Schritte. Sie zogen sich über Jahrzehnte hin.',
    ),
    'regulierung',
  ],
  [
    'regulierung',
    'Das Regulierungsedikt von 1811 sollte bäuerliche Höfe in volles Eigentum überführen. Die Gutsherren erhielten dafür Entschädigung.',
    pie({
      question: 'Regulierungsedikt 1811: Ein Bauer mit erblichem Besitz erhielt Eigentum und trat dafür in der Regel ein Drittel seines Landes an den Gutsherrn ab. Stelle die Verteilung dieses Landes dar.',
      categories: ['Bauer', 'Gutsherr'],
      percents: [66, 34],
      snapPercent: 2,
      tolerance: 1,
      solution: 'etwa zwei Drittel Bauer, ein Drittel Gutsherr',
      explanation: 'Die Entschädigung in Land stärkte große Güter. Kleine Höfe konnten durch die Abtretung zu klein zum Leben werden. Für nicht erbliche Besitzer galten härtere Bedingungen.',
    }),
    'regulierung',
  ],
  [
    'reform-folgen',
    'Die Agrarreformen wurden in Preußen schrittweise umgesetzt. Ihre Folgen unterschieden sich für Gutsherren, Bauern mit größeren Höfen und Menschen ohne Land.',
    cause(
      'Preußische Agrarreformen ab 1807: Verbinde die Regelung mit ihrer naheliegenden Folge.',
      [
        ['Bauern treten Land als Entschädigung ab', 'Große Güter gewinnen an Fläche'],
        ['Menschen dürfen das Gut verlassen', 'Arbeitskräfte können abwandern'],
        ['Schutzpflichten des Gutsherrn entfallen', 'Arme verlieren eine Absicherung'],
      ],
      'Freiheit und Sicherheit gingen nicht zusammen: Mit der Bindung endeten auch Ansprüche auf Hilfe.',
    ),
    'agrarfolgen',
  ],
  [
    'gewerbe-streit',
    'Preußen führte 1810 die Gewerbefreiheit ein. Andere deutsche Staaten hielten noch Jahrzehnte an Zunftordnungen fest.',
    source({
      mode: 'text',
      question: 'Bremen 1858: Victor Böhmert gibt zuerst Gründe der Zunftfreunde wieder und antwortet dann. Markiere Argumente für das Zunftwesen und Kritik an diesen Argumenten.',
      source: original('Victor Böhmert', 'Freiheit der Arbeit! (Auszug zur Gewerbefreiheit)', 1858, 'gekürzt nach German History in Documents and Images'),
      categories: ['Für die Zünfte', 'Kritik daran'],
      segments: [
        { text: 'Die Vortheile des Innungswesens, ist dasselbe zweckmäßig geordnet, liegen klar vor Augen.', category: 'Für die Zünfte' },
        { text: 'Herrscht dagegen Gewerbefreiheit, so ist sich Jeder selbst überlassen, […].', category: 'Für die Zünfte' },
        { text: '[So muß man sich sofort davon überzeugen,] daß die Zunftanhänger über einen reichlichen Vorrath von Schlagwörtern verfügen.', category: 'Kritik daran' },
        { text: 'Diejenige Forschung, welche nach Wahrheit ringt, […] muß nach Gründen und Beweisen, nach Thatsachen und Beobachtungen suchen.', category: 'Kritik daran' },
      ],
      solution: 'Für die Zünfte: Vorteile der Innungen, Vereinzelung bei Gewerbefreiheit; Kritik: Schlagwörter statt Beweise',
      explanation: 'Böhmert zitiert die Gegenseite, um sie zu widerlegen. Wer spricht, wechselt innerhalb desselben Textes.',
    }),
    'boehmert',
  ],
  [
    'sachsen-gewerbe',
    'Sachsen führte die Gewerbefreiheit erst mit dem Gewerbegesetz von 1861 ein. Das Land war dennoch früh ein Zentrum des Gewerbes.',
    mc(
      'Sachsen war früh stark gewerblich geprägt, führte die Gewerbefreiheit aber erst 1861 ein. Was folgt daraus für die Erklärung der Industrialisierung?',
      'Gewerbefreiheit kann förderlich sein, war aber allein keine notwendige Voraussetzung für Gewerbewachstum.',
      [
        'Die Zünfte waren in Sachsen der Motor des Wachstums, weil sie die frühen Fabriken finanzierten.',
        'Der Zollverein beseitigte 1834 in Sachsen die Zunftordnungen und brachte so die Gewerbefreiheit.',
        'Rechtliche Bedingungen sind für die Industrialisierung unwichtig, Rohstoffe und Märkte genügen.',
      ],
      'Ein Gegenfall zeigt, dass eine Bedingung nicht zwingend war. Er beweist nicht, dass sie bedeutungslos war.',
    ),
    'sachsen-gewerbe',
  ],
  [
    'list-zoll',
    'Friedrich List veröffentlichte 1841 sein Werk über das nationale System der politischen Ökonomie. Mit „Douanensystem“ bezeichnet er Zölle, Einfuhrverbote und ähnliche Maßnahmen.',
    source({
      mode: 'text',
      question: 'Friedrich List, 1841, über Zollsysteme: Markiere, wo sie einen Vorsprung sichern sollen und wo sie dem Aufholen eines Rückstands dienen.',
      source: original('Friedrich List', 'Das nationale System der politischen Oekonomie', 1841, 'Einleitung, gekürzt'),
      categories: ['Vorsprung sichern', 'Aufholen'],
      segments: [
        { text: 'Da aber einzelne Nationen, durch besondere Verhältnisse begünstigt, vor andern einen Vorsprung in Manufakturen, in Handel und Schifffahrt gewonnen, […] so haben sie Einrichtungen getroffen, die darauf berechnet waren und es noch sind, ein Monopol der Manufakturen und des Handels zu erlangen und minder vorgerückte Nationen in ihren Fortschritten aufzuhalten.', category: 'Vorsprung sichern' },
        { text: 'Den Complex dieser Einrichtungen […] nennt man das Douanensystem.' },
        { text: 'Durch die früheren Fortschritte anderer Nationen, durch die fremden Douanensysteme und den Krieg werden die minder vorgerückten Nationen genöthigt, in sich selbst die Mittel zu suchen, um den Uebergang vom Agrikulturstand in den Manufakturstand zu bewerkstelligen […].', category: 'Aufholen' },
        { text: '[Sie werden genöthigt,] den Handel mit weiter vorgerückten und nach dem Manufakturmonopol strebenden Nationen, insofern er ihnen darin hinderlich ist, durch ein eigenes Douanensystem zu beschränken.', category: 'Aufholen' },
      ],
      solution: 'Vorsprung sichern: Einrichtungen der vorgerückten Nationen; Aufholen: eigenes Douanensystem der minder vorgerückten',
      explanation: 'Dasselbe Mittel hat bei List zwei Rollen: Vorgerückte Nationen wollen damit ein Monopol erlangen und andere aufhalten. Zurückliegende beschränken damit den Handel, soweit er ihren Übergang zur Manufaktur hindert.',
    }),
    'list',
  ],
  [
    'zollverein-karte',
    'Der Deutsche Zollverein trat am 1. Januar 1834 in Kraft. Er schuf unter preußischer Führung einen Wirtschaftsraum ohne Zollschranken zwischen den Mitgliedern.',
    map({
      mode: 'select',
      map: 'europa-1815',
      targets: ['preussen', 'bayern', 'sachsen', 'wuerttemberg'],
      names: true,
      regions: ['preussen', 'bayern', 'sachsen', 'wuerttemberg', 'hannover', 'oesterreich', 'mecklenburg', 'oldenburg'],
      question: 'Welche dieser Staaten waren schon bei Inkrafttreten des Zollvereins am 1. Januar 1834 Mitglied?',
      solution: 'Preußen, Bayern, Sachsen und Württemberg',
      explanation: 'Österreich blieb außerhalb. Der Zollverein wuchs schrittweise.',
    }),
    'zollverein',
  ],
  [
    'zoll-reihe',
    'Der Zollverein war ein Vertrag zwischen Staaten, die selbstständig blieben. Wirtschaftliche und politische Einheit sind zu unterscheiden.',
    classify(
      '„Der Zollverein von 1834 war schon die deutsche Einheit.“ Prüfe das Urteil: Was leistete der Zollverein, was nicht?',
      ['leistete er', 'leistete er nicht'],
      [
        ['Zölle zwischen den Mitgliedern abschaffen', 0],
        ['Eine einheitliche Gewerbeordnung für die Mitglieder setzen', 1],
        ['Einen gemeinsamen Zolltarif nach außen anwenden', 0],
        ['Ein gewähltes Parlament für die Mitglieder schaffen', 1],
      ],
      'Der Zollverein schuf einen Wirtschaftsraum, aber keinen Staat. Gewerberecht und politische Vertretung blieben Sache der Mitglieder.',
    ),
    'markt',
  ],
  [
    'bedingungen',
    'Historikerinnen und Historiker unterscheiden verschiedene Arten von Voraussetzungen. Keine einzelne erklärt die Industrialisierung allein.',
    classify(
      'Deutschland im 19. Jahrhundert: Welche Art von Bedingung beschreibt der Befund?',
      ['Recht', 'Markt', 'Verkehr und Technik'],
      [
        ['Die Gewerbefreiheit erlaubt die Gründung eines Betriebs ohne Zunft', 0],
        ['Zwischen Mitgliedstaaten fallen Zölle weg', 1],
        ['Eisenbahnen verbinden Kohlereviere mit den Städten', 2],
        ['Bauern dürfen ihr Gut verlassen', 0],
      ],
      'Die Zuordnung benennt den Schwerpunkt. In der Wirklichkeit wirkten die Bedingungen zusammen.',
    ),
    'bedingungen',
  ],
  [
    'gerschenkron',
    'Alexander Gerschenkron verglich 1962 europäische Länder, die unterschiedlich spät industrialisiert wurden (Economic Backwardness in Historical Perspective). Damit erklärte er, warum Industrialisierungen verschieden verlaufen konnten.',
    mc(
      'Alexander Gerschenkron meinte 1962, rückständige Länder ersetzten fehlende Voraussetzungen durch Ersatzmittel. Welches Beispiel passt am besten zu dieser These?',
      'Große Banken finanzieren Eisen- und Stahlwerke, weil privates Vermögen allein dafür nicht reicht.',
      [
        'Handwerker bauen aus eigenen Gewinnen Schritt für Schritt ihre Werkstätten zu Fabriken aus.',
        'Ein Nachzügler durchläuft dieselben Stufen wie England, lediglich einige Jahrzehnte später.',
        'Die Regierung senkt die Zölle, damit britische Waren die fehlende eigene Industrie ersetzen.',
      ],
      'Ersatzmittel sind Institutionen, die eine fehlende Voraussetzung ausgleichen. Die These erklärt Unterschiede zwischen Entwicklungswegen und ist als Modell umstritten.',
    ),
    'gerschenkron',
  ],
  [
    'abhaengig',
    'Eine Bedingung kann notwendig, hinreichend oder nur förderlich sein. Diese Unterscheidung schützt vor zu einfachen Erklärungen.',
    match(
      'Ordne die Begriffe für Erklärungen den Beschreibungen zu.',
      [
        ['notwendige Bedingung', 'ohne sie tritt das Ergebnis nicht ein'],
        ['hinreichende Bedingung', 'mit ihr tritt das Ergebnis sicher ein'],
        ['förderlicher Faktor', 'er erhöht die Chance, erzwingt aber nichts'],
        ['Auslöser', 'er setzt eine angelegte Entwicklung in Gang'],
      ],
      'sie begleitet das Ergebnis, ohne es mit zu bewirken',
      'Für historische Prozesse sind hinreichende Bedingungen kaum nachweisbar. Meist geht es um das Zusammenspiel förderlicher Faktoren.',
    ),
    'kausal',
  ],
  [
    'oktober-absicht',
    'Die Reformer um den Freiherrn vom Stein und Hardenberg wollten die Kräfte der Bevölkerung wirtschaftlich nutzbar machen. Preußen musste nach 1807 hohe Zahlungen an Frankreich leisten.',
    multi(
      'Preußische Reformer öffneten ab 1807 Land, Berufe und Gewerbe. Welche Ziele passen zu dieser Lage nach der Niederlage gegen Napoleon?',
      ['Die Wirtschaftskraft und damit die Steuereinnahmen steigern', 'Hindernisse für den Einsatz von Arbeit und Kapital beseitigen'],
      ['Dem Adel die bürgerlichen Gewerbe vorbehalten, um Offiziersfamilien zu versorgen', 'Den Bauern die Gutsländereien ohne Entschädigung übertragen, um Gleichheit zu schaffen'],
      'Die Reformen waren auch eine Antwort auf Kriegsschulden und Niederlage. Sie zielten nicht in erster Linie auf soziale Gleichheit.',
    ),
    'reformziel',
  ],
  [
    'eisenbahn-kapital',
    'Die erste deutsche Ferneisenbahn verband ab 1839 Leipzig und Dresden. Danach entstand in wenigen Jahrzehnten ein dichtes Netz in den deutschen Staaten.',
    cause(
      'Eisenbahnbau in Deutschland ab den 1830er Jahren: Verbinde jedes Merkmal mit seiner Folge.',
      [
        ['Strecken kosten mehr, als einzelne Unternehmer haben', 'Aktiengesellschaften bündeln Kapital'],
        ['Schienen und Lokomotiven werden gebraucht', 'Eisen- und Maschinenwerke erhalten Aufträge'],
        ['Güter lassen sich schnell und billig befördern', 'Märkte wachsen räumlich zusammen'],
      ],
      'Die Eisenbahn gilt als Führungssektor, weil sie Nachfrage nach Kohle, Eisen und Maschinen auslöste.',
    ),
    'fuehrungssektor',
  ],
  [
    'standort',
    'Für die Lage von Industrien waren Rohstoffe, Verkehr, Arbeitskräfte und ältere Gewerbe wichtig. Sachsen verfügte früh über dichtes Textilgewerbe.',
    map({
      mode: 'select',
      map: 'sachsen',
      places: ['chemnitz', 'leipzig', 'dresden', 'goerlitz', 'bautzen'],
      targets: ['chemnitz'],
      question: 'Welche dieser sächsischen Städte wurde im 19. Jahrhundert wegen ihrer Spinnereien und ihres Maschinenbaus als „sächsisches Manchester“ bezeichnet?',
      solution: 'Chemnitz',
      explanation: 'Chemnitz verband Textilgewerbe und Maschinenbau. Der Beiname verweist auf den englischen Vorreiter.',
    }),
    'chemnitz',
  ],
])

// ---------------------------------------------------------------------------
// 3  Fallstudie England
// ---------------------------------------------------------------------------
const ENGLAND = topic('england', 'Industrielle Revolution', [
  [
    'ure-system',
    'Der schottische Chemiker Andrew Ure veröffentlichte 1835 eine Darstellung des Fabriksystems. Er trat als Befürworter der Fabrikbesitzer auf.',
    source({
      mode: 'text',
      question: 'Andrew Ure, 1835, über das Fabriksystem: Markiere, was er als Prinzip beschreibt und wo er wertet.',
      source: translated('Andrew Ure', 'The Philosophy of Manufactures', 1835, 'Originalstellen ab „The constant aim and effect of scientific improvement …“'),
      categories: ['Beschreibung des Prinzips', 'Wertung'],
      segments: [
        { text: 'Ziel und Wirkung wissenschaftlicher Verbesserungen in den Manufakturen sind menschenfreundlich […].', category: 'Wertung' },
        { text: 'Bei jedem Schritt jedes in diesem Buch beschriebenen Herstellungsverfahrens wird sich die Menschlichkeit der Wissenschaft zeigen.', category: 'Wertung' },
        { text: 'Das Prinzip des Fabriksystems ist also, die Handfertigkeit durch die Wissenschaft der Mechanik zu ersetzen […].', category: 'Beschreibung des Prinzips' },
        { text: '[Es setzt] die Zerlegung eines Vorgangs in seine wesentlichen Bestandteile an die Stelle der Arbeitsteilung unter Handwerkern.', category: 'Beschreibung des Prinzips' },
      ],
      solution: 'Prinzip: Mechanik statt Handfertigkeit, Zerlegung; Wertung: menschenfreundlich, Menschlichkeit der Wissenschaft',
      explanation: 'Lob und Beschreibung stehen im selben Werk dicht beieinander. Ein Befürworter beschreibt, was er zugleich rechtfertigt.',
    }),
    'ure',
  ],
  [
    'ure-absicht',
    'Ure schreibt offen über die Stellung gelernter Arbeiter in der Fabrik. Seine Leser waren vor allem Unternehmer und gebildete Bürger.',
    source({
      mode: 'evidence',
      question: 'Andrew Ure, 1835: Belege, warum nach seiner Darstellung die Stellung gelernter Arbeiter geschwächt werden soll.',
      source: translated('Andrew Ure', 'The Philosophy of Manufactures', 1835, 'Originalstellen ab „By the infirmity of human nature …“'),
      statement: 'Ure will den Fabrikherrn von eigenwilligen Fachkräften unabhängiger machen.',
      segments: [
        { text: 'Die Schwäche der menschlichen Natur bringt es mit sich, dass ein Arbeiter, je geschickter er ist, desto eigenwilliger und unlenksamer zu werden neigt […].', evidence: true },
        { text: 'Das große Ziel des heutigen Fabrikherrn ist es daher, durch die Verbindung von Kapital und Wissenschaft die Aufgabe seiner Arbeiter auf Wachsamkeit und Geschicklichkeit zu beschränken.', evidence: true },
        { text: '[Diese] Fähigkeiten werden, auf einen einzigen Vorgang gerichtet, bei jungen Menschen rasch zur Vollkommenheit gebracht.' },
        { text: 'Dampfmaschinen […] schaffen eine riesige Nachfrage nach Brennstoff […].' },
      ],
      solution: 'Geschickte Arbeiter gelten als eigenwillig; die Arbeit soll auf Wachsamkeit und Geschick beschränkt werden',
      explanation: 'Vereinfachte Aufgaben machen Arbeitskräfte leichter ersetzbar. Ure verbindet diesen Zweck ausdrücklich mit dem Eigenwillen der Könner.',
    }),
    'ure',
  ],
  [
    'allen-pruefen',
    'Robert C. Allen erklärt den englischen Vorsprung vor allem mit dem Verhältnis von Löhnen, Kapitalkosten und Energiepreisen (2009). Eine Erklärung wird an Befunden geprüft, die auch gegen sie ausfallen könnten.',
    classify(
      'Robert C. Allen erklärt Englands Vorsprung mit hohen Löhnen und billiger Kohle (2009). Welche angenommenen Befunde würden die These stützen, welche schwächen?',
      ['stützt die These', 'schwächt die These'],
      [
        ['In Frankreich sind Löhne niedriger und Maschinen lohnen sich dort seltener', 0],
        ['Neue Technik setzt sich auch bei billiger Arbeit und teurer Kohle rasch durch', 1],
        ['Die frühen Dampfmaschinen stehen vor allem an Kohlengruben', 0],
        ['Gebiete mit hohen Löhnen und billiger Kohle bleiben ohne neue Maschinen', 1],
      ],
      'Allens These sagt voraus, wo sich Technik lohnt. Befunde, die dem widersprechen, würden zeigen, dass weitere Ursachen wie Wissen oder Institutionen nötig sind.',
    ),
    'allen',
  ],
  [
    'williams',
    'E. E. Williams warnte 1896 in England vor dem Aufstieg der deutschen Industrie. Seine Schrift „Made in Germany“ wurde viel diskutiert.',
    source({
      mode: 'text',
      question: 'E. E. Williams, 1896: Markiere, womit er Englands frühen Vorsprung erklärt, und womit den Aufholprozess der anderen.',
      source: translated('E. E. Williams', '„Made in Germany“', 1896, 'Original: „There was a time when our industrial Empire was unchallenged …“'),
      categories: ['Englands Vorsprung', 'Aufholen anderer'],
      segments: [
        { text: 'England trat als erstes aus der Stufe des Kleingewerbes heraus.', category: 'Englands Vorsprung' },
        { text: 'Die großen Kämpfe, welche die Kräfte der Nationen des Festlands erschöpften, besiegelten seine industrielle Vorherrschaft.', category: 'Englands Vorsprung' },
        { text: 'Während England seine Tore weit für die Welt öffnete, errichteten seine Schwestern Schutzschranken gegen es.', category: 'Aufholen anderer' },
        { text: '[Deutschland] hat sein Volk so ausgebildet, dass es in manchen Industriezweigen den Engländern überlegen und in den meisten ebenbürtig ist.', category: 'Aufholen anderer' },
      ],
      solution: 'Vorsprung: früher Beginn, Kriege auf dem Festland; Aufholen: Schutzzölle, Ausbildung',
      explanation: 'Williams erklärt den Vorsprung aus Zeitpunkt und Kriegen, den Wandel aus Politik und Bildung der Konkurrenten.',
    }),
    'williams',
  ],
  [
    'allen',
    'Robert C. Allen verglich 2009 Löhne und Preise in vielen Städten der Welt (The British Industrial Revolution in Global Perspective). Aus diesem Vergleich leitet er eine Erklärung für den englischen Weg ab.',
    cause(
      'Robert C. Allens Erklärung für England (2009): Verbinde jeden Befund mit dem Anreiz, den er nach Allen setzte.',
      [
        ['Arbeit ist im Vergleich teuer', 'Es lohnt sich, Arbeit durch Maschinen zu ersetzen'],
        ['Kohle ist billig und gut erreichbar', 'Maschinen mit hohem Brennstoffverbrauch rechnen sich'],
        ['Die Technik lohnt sich zuerst nur in England', 'Andere Länder übernehmen sie erst später'],
      ],
      'Allen argumentiert mit Preisen, nicht mit besonderem Erfindergeist. Die These ist ein Beitrag in einer offenen Debatte.',
    ),
    'allen',
  ],
  [
    'mokyr',
    'Joel Mokyr sieht in der Ausbreitung nützlichen Wissens, die er industrielle Aufklärung nennt, eine Grundlage dauerhaften Fortschritts (The Gifts of Athena). Robert C. Allen argumentiert dagegen vor allem mit Löhnen und Energiepreisen.',
    classify(
      'Warum England zuerst? Joel Mokyr betont Wissen (2002), Robert C. Allen Preise (2009). Ordne jeden Befund der Erklärung zu, die er am unmittelbarsten stützt.',
      ['Wissen (Mokyr)', 'Preise (Allen)'],
      [
        ['Gelehrte Gesellschaften machen Forschungsergebnisse für Handwerker zugänglich', 0],
        ['Eine Tonne Kohle kostet nahe den Gruben viel weniger als anderswo', 1],
        ['Nachschlagewerke beschreiben Verfahren so, dass andere sie verbessern können', 0],
        ['Ein Tagelohn ist im Verhältnis zum Preis der Maschine hoch', 1],
      ],
      'Beide Ansätze schließen einander nicht aus: Wissen kann Erfindungen ermöglichen, Preise können entscheiden, ob sie sich lohnen.',
    ),
    'mokyr',
  ],
  [
    'these-zuordnen',
    'Forschungspositionen lassen sich danach unterscheiden, welchen Faktor sie in den Vordergrund stellen. Die Grenzen zwischen ihnen sind nicht scharf.',
    match(
      'Welche Position zum englischen Vorsprung stammt von wem (Arbeiten von 1992 bis 2009)? Ordne zu.',
      [
        ['Robert C. Allen', 'hohe Löhne und billige Kohle machten Technik lohnend'],
        ['Joel Mokyr', 'verbreitetes nützliches Wissen trug den Fortschritt'],
        ['Kenneth Pomeranz', 'Kohle und Kolonien lösten Grenzen der Fläche'],
        ['Crafts und Harley', 'das Wachstum beschleunigte sich nur allmählich'],
      ],
      'Banken und Staat ersetzten fehlende Voraussetzungen',
      'Die Positionen beantworten teils verschiedene Fragen: warum England, warum dauerhaft, wie schnell.',
    ),
    ['allen', 'mokyr', 'pomeranz', 'crafts'],
  ],
  [
    'dampf-bild',
    'James Watt verbesserte die Dampfmaschine, unter anderem durch einen getrennten Kondensator, für den er 1769 ein Patent erhielt. Maschinen dieses Typs wurden noch lange gebaut.',
    source({
      mode: 'image',
      question: 'Eine Maschine vom Watt-Typ, 1832 in London gebaut: Ordne den markierten Stellen die Bauteile zu.',
      source: original('Nicolás Pérez (Foto)', 'Dampfmaschine von D. Napier & Son aus dem Jahr 1832, in Madrid', 2004, 'Wikimedia Commons, CC BY-SA 3.0'),
      image: {
        src: '/history/ge-os9-watt-maschine.jpg',
        alt: 'Große grün lackierte Maschine auf einem Sockel in einer Halle, mit Säulen, einem Hebel oben und einem großen Rad rechts.',
        attribution: 'Nicolás Pérez / Wikimedia Commons, CC BY-SA 3.0',
        width: 960,
        height: 712,
      },
      points: [
        { x: 31, y: 21, meaning: 'Balancier' },
        { x: 22, y: 55, meaning: 'Zylinder' },
        { x: 74, y: 42, meaning: 'Schwungrad' },
      ],
      distractors: ['Dampfkessel'],
      solution: 'oben Balancier, links Zylinder, rechts Schwungrad',
      explanation: 'Der Kolben im Zylinder bewegt den Balancier, der über ein Gestänge das Schwungrad dreht. So wird die Hin- und Herbewegung zur Drehung, die Maschinen antreibt. Der Kessel ist hier nicht zu sehen.',
    }),
    'watt',
  ],
  [
    'engpass',
    'Die Mechanisierung begann in der Baumwollverarbeitung. Spinnen und Weben waren getrennte Arbeitsschritte, die aufeinander angewiesen waren.',
    cause(
      'Englische Baumwollverarbeitung im 18. Jahrhundert: Verbinde jede Neuerung mit dem Druck oder der Möglichkeit, die sie erzeugte.',
      [
        ['Der Schnellschütze beschleunigt die Arbeit am Handwebstuhl', 'Die Weber brauchen mehr Garn, als gesponnen wird'],
        ['Spinnmaschinen liefern große Mengen Garn', 'Das Weben wird zum neuen Engpass'],
        ['Die Dampfmaschine kann ein Rad drehen', 'Fabriken hängen weniger von Flüssen ab'],
      ],
      'Eine Neuerung konnte an anderer Stelle einen Engpass schaffen. Das erhöhte den Anreiz für die nächste Erfindung.',
    ),
    'erfindungen',
  ],
  [
    'arkwright',
    'Richard Arkwright errichtete 1771 in Cromford eine Spinnerei mit wassergetriebenen Maschinen. Ure blickt 1835 auf diese Anfänge zurück.',
    mc(
      'Arkwrights Spinnerei in Cromford nutzte 1771 Wasserkraft. Was zeigt das über Fabrik und Dampfmaschine?',
      'Das Fabriksystem konnte schon vor der Verbreitung der Dampfmaschine entstehen, angetrieben von Wasser.',
      [
        'Die Fabrik setzte die Dampfmaschine voraus, Cromford war deshalb noch eine Manufaktur.',
        'Die Wasserkraft zeigt, dass Cromford nach dem Muster des Verlagssystems organisiert war.',
        'Die zentrale Arbeit vieler an Maschinen wurde erst mit der Dampfmaschine möglich.',
      ],
      'Kennzeichen der Fabrik waren zentrale Arbeit, Maschinen und Kraftantrieb. Die Kraftquelle wechselte später.',
    ),
    'cromford',
  ],
  [
    'crafts-rate',
    'N. F. R. Crafts und C. K. Harley korrigierten 1992 die Schätzungen des britischen Wachstums ab 1760 nach unten. Einzelne Branchen wie die Baumwollindustrie wuchsen dennoch sehr schnell.',
    mc(
      'Crafts und Harley (1992) schätzen Großbritanniens Gesamtwachstum vor 1830 als niedrig ein. Welche Folgerung ist damit vereinbar?',
      'Neue Branchen wuchsen rasant, wogen im Ganzen aber zunächst noch zu wenig, um es mitzureißen.',
      [
        'Vor 1840 gab es keinen Wandel, die Industrialisierung begann erst mit den Eisenbahnen.',
        'Die neuen Branchen wuchsen ebenso langsam wie die übrige Wirtschaft, auch die Baumwolle.',
        'Die älteren hohen Schätzungen sind bestätigt, der Sprung wird lediglich anders datiert.',
      ],
      'Ein kleiner, rasch wachsender Sektor verändert den Durchschnitt erst, wenn sein Gewicht zunimmt. Niedrige Gesamtraten und tiefer Wandel schließen sich nicht aus.',
    ),
    'crafts',
  ],
  [
    'revolution-begriff',
    'Ob man von einer industriellen Revolution spricht, hängt davon ab, ob man auf das Tempo oder auf die Tiefe der Veränderungen schaut. Der Begriff wird in der Forschung weiterhin verwendet und zugleich diskutiert.',
    classify(
      'Welche Befunde über England stützen den Begriff „Revolution“, welche sprechen für eine eher allmähliche Entwicklung?',
      ['für Revolution', 'für allmählich'],
      [
        ['Die Arbeit in Fabriken verändert Alltag und Zeitordnung tiefgreifend', 0],
        ['Das Wachstum setzt dauerhaft ein und bricht nicht wieder ab', 0],
        ['Die Wachstumsraten bleiben jahrzehntelang niedrig', 1],
        ['Viele Gewerbe arbeiten lange mit Handarbeit weiter', 1],
      ],
      'Beides lässt sich belegen. Der Streit dreht sich darum, welches Kriterium den Begriff bestimmt.',
    ),
    'revolution-begriff',
  ],
  [
    'faktoren',
    'Für England werden mehrere Bedingungen genannt. Ihr Gewicht ist in der Forschung umstritten.',
    multi(
      'Welche Bedingungen werden in der Forschung als förderlich für Englands frühe Industrialisierung diskutiert?',
      ['Gut erreichbare Kohlevorkommen', 'Überseehandel und koloniale Rohstoffe'],
      ['Ein im europäischen Vergleich niedriges Lohnniveau in den Städten', 'Staatliche Fabriken, die das Parlament bauen und leiten ließ'],
      'Kohle, Handel und Rohstoffe stehen im Zentrum mehrerer Erklärungen. Keine davon gilt als allein ausreichend.',
    ),
    'faktoren',
  ],
  [
    'uebertragbar',
    'Die Engländer gingen als erste diesen Weg. Spätere Länder konnten Maschinen und Fachleute übernehmen.',
    mc(
      'England diente lange als Muster, an dem andere Industrialisierungen gemessen wurden. Was spricht gegen dieses Vorgehen?',
      'Nachzügler konnten Technik übernehmen und andere Wege gehen, etwa mit Banken oder Staatshilfe.',
      [
        'England taugt nicht als Muster, weil andere Länder seine Maschinen nicht nachbauen konnten.',
        'Spätere Länder durchliefen dieselben Schritte wie England, lediglich in kürzerer Zeit.',
        'Der Vergleich scheitert, weil über England weniger Daten vorliegen als über Nachzügler.',
      ],
      'Wer einen Weg zur Norm macht, liest andere als Abweichung oder Verspätung.',
    ),
    'gerschenkron',
  ],
  [
    'idee-patent',
    'Patente schützten Erfinder für eine begrenzte Zeit vor Nachahmung. Ob sie Erfindungen eher förderten oder bremsten, ist umstritten.',
    classify(
      'Watts Patent auf den getrennten Kondensator: Welche Überlegungen sprechen dafür, dass Patente die Technik förderten, welche dagegen?',
      ['förderlich', 'hemmend'],
      [
        ['Die Aussicht auf Lizenzgebühren lockt Geldgeber für die Entwicklung', 0],
        ['Andere Erfinder dürfen die geschützte Bauweise nicht weiterentwickeln', 1],
        ['Der Erfinder kann jahrelang verbessern, ohne kopiert zu werden', 0],
        ['Nutzer zahlen Gebühren und schaffen neue Maschinen später an', 1],
      ],
      'Dasselbe Recht kann Investitionen anregen und Weiterentwicklung bremsen. Das Urteil hängt davon ab, welche Wirkung im Einzelfall überwog.',
    ),
    'patent',
  ],
])

// ---------------------------------------------------------------------------
// 4  Industriegesellschaft (Neu-Kopie)
// ---------------------------------------------------------------------------
const GESELLSCHAFT = topic('gesellschaft', 'Industriegesellschaft', [
  [
    'list-fourastie',
    'Friedrich List (1841) und Jean Fourastié (1949) entwarfen beide Modelle langfristiger Entwicklung. Sie fragten aber nach verschiedenen Dingen.',
    classify(
      'Zwei Entwicklungsmodelle: Welche Aussage gehört zu Friedrich List (1841), welche zu Jean Fourastié (1949)?',
      ['List', 'Fourastié'],
      [
        ['Nationen rücken von Ackerbau zu Manufaktur und Handel auf', 0],
        ['Die Arbeit verschiebt sich, weil die Produktivität ungleich wächst', 1],
        ['Zollschutz kann den Übergang zur höheren Stufe stützen', 0],
        ['Am Ende arbeiten die meisten Menschen in Dienstleistungen', 1],
      ],
      'List denkt an die Macht und den Reichtum von Nationen und an Handelspolitik. Fourastié erklärt aus dem technischen Fortschritt, wo Menschen arbeiten.',
    ),
    'list-stufen',
  ],
  [
    'riehl-stadt',
    'Wilhelm Heinrich Riehl veröffentlichte 1854 „Land und Leute“. Er beschrieb den Wandel der deutschen Städte und Dörfer aus konservativer Sicht.',
    source({
      mode: 'evidence',
      question: 'W. H. Riehl schreibt 1854 über Mitteldeutschland („hier“): Belege, welche Veränderung im Verhältnis der Städte er für die Zukunft erwartet.',
      source: original('Wilhelm Heinrich Riehl', 'Land und Leute', 1854, 'gekürzt nach German History in Documents and Images'),
      statement: 'Riehl erwartet, dass künftig große Städte bestimmend werden.',
      segments: [
        { text: 'Krüppelhaft genug war zwar diese Blüte in der armseligen Perücken- und Zopfzeit: allein die zahlreichen Fürsten- und Bischofsstädte bildeten doch immerhin den bestimmenden Mittelpunkt von hundert winzigen Gebieten.' },
        { text: 'So beherrschten hier die kleinen Städte das 18. Jahrhundert;', evidence: true },
        { text: 'die großen werden das 19. beherrschen.', evidence: true },
        { text: 'Dieser Satz wird am einleuchtendsten bei einem Blick auf die Geschichte Mitteldeutschlands.' },
      ],
      solution: 'Kleine Städte im 18. Jahrhundert, große Städte im 19.',
      explanation: 'Riehl stellt zwei Jahrhunderte gegenüber. Es ist eine Prognose aus der Mitte des 19. Jahrhunderts, keine Messung.',
    }),
    'riehl',
  ],
  [
    'riehl-wertung',
    'Riehl verband Beobachtungen über Dörfer mit einem Ideal der bäuerlichen Gesellschaft. Beides steht in seinem Text eng beieinander.',
    source({
      mode: 'text',
      question: 'W. H. Riehl, 1854, über das Dorf: Trenne Beobachtungen über Veränderungen von seinen Wertungen.',
      source: original('Wilhelm Heinrich Riehl', 'Land und Leute', 1854, 'gekürzt nach German History in Documents and Images'),
      categories: ['Beobachtung', 'Wertung'],
      segments: [
        { text: '[…] daß hier seit dem Dreißigjährigen Kriege die Zahl der Familien in den Dörfern häufig gewachsen, die Häuserzahl aber vermindert ist.', category: 'Beobachtung' },
        { text: 'Vor jener Zeit wohnte fast jede Familie im eigenen Haus, jetzt wohnt bereits eine bedeutende Zahl zur Miete.', category: 'Beobachtung' },
        { text: 'Zur Miete wohnen ist aber durchaus nicht bäuerlich; […].', category: 'Wertung' },
        { text: 'Wenn man […] am Mittelrhein eine ganze Reihe von Ortschaften findet, bei denen sich‘s gar nicht mehr genau unterscheiden läßt, ob sie eigentlich Städte oder Dörfer sind, so sind das Zwittergestalten, die der Teufel gesegnet hat, […].', category: 'Wertung' },
      ],
      solution: 'Beobachtung: mehr Mietverhältnisse, mehr Familien bei weniger Häusern; Wertung: Miete unbäuerlich, Mischorte als „Zwittergestalten“',
      explanation: 'Die Zahlenaussagen könnte man prüfen, die Urteile folgen aus Riehls Bild einer guten Gesellschaft.',
    }),
    'riehl-dorf',
  ],
  [
    'sektoren',
    'Der französische Ökonom Jean Fourastié teilte 1949 die Wirtschaft nach dem Tempo des technischen Fortschritts in Sektoren ein (deutsch: Die große Hoffnung des zwanzigsten Jahrhunderts, 1954). Damit wurde der Wandel der Arbeit über lange Zeiträume vergleichbar.',
    match(
      'Ordne die Begriffe der Drei-Sektoren-Theorie zu.',
      [
        ['primärer Sektor', 'Landwirtschaft und Gewinnung von Rohstoffen'],
        ['sekundärer Sektor', 'Verarbeitung in Handwerk und Industrie'],
        ['tertiärer Sektor', 'Dienstleistungen wie Handel oder Verwaltung'],
        ['Strukturwandel', 'Verschiebung der Anteile zwischen den Sektoren'],
      ],
      'Abbau von Zöllen zwischen Staaten',
      'Die Einteilung erlaubt, Gesellschaften nach der Verteilung der Arbeit zu vergleichen.',
    ),
    'fourastie',
  ],
  [
    'fourastie-folge',
    'Fourastié veröffentlichte seine These in der Zeit des Wiederaufbaus. Er fragte, wie sich die Arbeit einer Gesellschaft über lange Zeiträume verschiebt, und sein Modell wurde breit diskutiert.',
    mc(
      'Nach Jean Fourastié verschiebt sich die Arbeit langfristig in die Dienstleistungen. Womit begründet er das vor allem?',
      'Dienstleistungen lassen sich schwerer rationalisieren, während Güter mit immer weniger Arbeit entstehen.',
      [
        'Der Bedarf an gefertigten Gütern ist bald gedeckt, sodass die meisten Fabriken schließen.',
        'Dienstleistungen werden durch Maschinen besonders schnell produktiv und ziehen Kapital an.',
        'Der Staat übernimmt immer mehr Aufgaben und lenkt Arbeitskräfte gezielt in die Verwaltung.',
      ],
      'Der Kern ist der Unterschied im Produktivitätsfortschritt zwischen den Sektoren.',
    ),
    'fourastie',
  ],
  [
    'fourastie-pruefen',
    'Modelle beschreiben Tendenzen und werden an Daten geprüft. Sie ersetzen nicht die Untersuchung einzelner Länder.',
    mc(
      'Jean Fourastié veröffentlichte sein Sektorenmodell 1949. Welcher Befund würde seine Anwendbarkeit auf ein bestimmtes Land am stärksten in Frage stellen?',
      'Die Industrie wird jahrzehntelang viel produktiver, ihr Anteil an den Beschäftigten bleibt aber gleich.',
      [
        'Der Anteil der Landwirtschaft an den Beschäftigten sinkt, während Industrie und Dienste wachsen.',
        'Die Industrie gewinnt zunächst viele Beschäftigte und gibt sie später an die Dienste ab.',
        'Die Güterproduktion steigt weiter, obwohl weniger Menschen in der Industrie arbeiten.',
      ],
      'Ein Modell wird durch abweichende Verläufe geprüft. Befunde, die ihm entsprechen, bestätigen es nur eingeschränkt.',
    ),
    'modellpruefung',
  ],
  [
    'wertschoepfung',
    'Die Wertschöpfung gibt an, wie viel ein Wirtschaftsbereich zum Sozialprodukt beiträgt. Sie kann sich anders entwickeln als die Zahl der dort Beschäftigten.',
    pie({
      question: 'Deutschland 1913, Anteile an der Wertschöpfung (auf 5 % gerundet): Landwirtschaft 25 %, Industrie, Handwerk und Bergbau 45 %, alles übrige 30 %. Stelle die Verteilung dar.',
      categories: ['Agrar', 'Industrie', 'Übrige'],
      percents: [25, 45, 30],
      snapPercent: 5,
      tolerance: 2,
      solution: '25 %, 45 %, 30 %',
      explanation: '1870 lag die Landwirtschaft noch bei rund 40 %, Industrie und Handwerk (ohne Bergbau) bei rund 26 %. Aussagegrenze: Anteile am Wert sagen nichts über die Zahl der Arbeitskräfte.',
    }),
    'wertschoepfung',
  ],
  [
    'chemnitz-wachstum',
    'Industriestädte wuchsen vor allem durch Zuzug. Chemnitz war eines der wichtigsten Zentren der sächsischen Textil- und Maschinenindustrie.',
    curve({
      question: 'Einwohner von Chemnitz (gerundet, in Tausend): 1875 rund 80, 1890 rund 140, 1910 rund 290. Zeichne den Verlauf.',
      xAxis: { min: 1875, max: 1910, step: 5, label: 'Jahr' },
      yAxis: { min: 0, max: 300, step: 50, label: 'Tausend Einwohner' },
      target: { type: 'samples', points: [[1875, 80], [1890, 140], [1910, 290]] },
      tolerance: { abs: 20 },
      solution: '80, 140 und 290 Tausend: nach 1890 steiler',
      explanation: 'In 35 Jahren wuchs die Einwohnerzahl auf mehr als das Dreifache. Die Kurve zeigt nicht, wie viel davon durch Eingemeindungen entstand.',
    }),
    'chemnitz-wachstum',
  ],
  [
    'sozialer-kreislauf',
    'Jean Fourastié erklärt den Wandel der Arbeit aus Unterschieden im technischen Fortschritt und aus veränderter Nachfrage. Solche Mechanismen wirken über Jahrzehnte.',
    cause(
      'Strukturwandel nach der Sektorentheorie: Ordne jeder Ursache ihre Wirkung zu.',
      [
        ['Maschinen und Dünger erhöhen die Erträge je Arbeitskraft', 'Auf dem Land werden Arbeitskräfte frei'],
        ['Waren entstehen mit immer weniger Arbeitsstunden', 'Die Industrie braucht anteilig weniger Beschäftigte'],
        ['Die Einkommen steigen über lange Zeit', 'Bildung, Reisen und Beratung werden stärker nachgefragt'],
      ],
      'Produktivität und Nachfrage zusammen verschieben die Arbeit zwischen den Sektoren. Das Tempo unterschied sich von Land zu Land.',
    ),
    'strukturwandel',
  ],
  [
    'merkmale',
    'Die Wertschöpfung gibt an, welchen Wert ein Wirtschaftsbereich schafft. Über Beschäftigte und Einkommen braucht man eigene Daten.',
    classify(
      'Deutschland: Die Landwirtschaft lieferte 1870 rund 40 % und 1913 rund 25 % der Wertschöpfung. Was lässt sich daraus ablesen, was braucht weitere Daten?',
      ['ablesbar', 'braucht Daten'],
      [
        ['Das relative Gewicht der Landwirtschaft ist gesunken', 0],
        ['1913 arbeiteten mehr Menschen in der Industrie als auf dem Land', 1],
        ['Andere Bereiche lieferten 1913 einen größeren Teil des Werts', 0],
        ['Die Ernten fielen 1913 geringer aus als 1870', 1],
      ],
      'Ein sinkender Anteil ist kein sinkender Ertrag: Die Landwirtschaft kann wachsen und trotzdem an Gewicht verlieren. Beschäftigung misst wiederum etwas anderes.',
    ),
    'wertschoepfung',
  ],
  [
    'kennzeichen',
    'Die Industriegesellschaft wird meist durch ein Bündel von Merkmalen beschrieben. Ein einzelnes Merkmal reicht zur Bestimmung nicht aus.',
    multi(
      'Welche Veränderungen gelten als Merkmale der entstehenden Industriegesellschaft?',
      ['Verlagerung der Arbeit in Fabriken mit Kraftmaschinen', 'Wachsender Anteil der Menschen in Städten'],
      ['Die Landwirtschaft verliert binnen weniger Jahre ihre Bedeutung für Arbeit und Ernährung', 'Die Unterschiede zwischen Arm und Reich gleichen sich durch den Lohn aus'],
      'Fabrik und Verstädterung hängen zusammen. Die Landwirtschaft blieb lange wichtig, und Unterschiede der Vermögen blieben groß.',
    ),
    'kennzeichen',
  ],
  [
    'sektor-schluessel',
    'Berufe lassen sich nach ihrer Stellung im Wirtschaftsprozess bestimmen. Entscheidend ist die Art der Tätigkeit, nicht die Kleidung oder das Gehalt.',
    idkey({
      mode: 'walk',
      question: 'Um 1900 prüft eine Angestellte in einer Versicherungsgesellschaft Schadensfälle. Bestimme den Wirtschaftssektor.',
      specimen: 'tertiaer',
      couplets: [
        {
          id: '1',
          feature: 'Tätigkeit',
          a: { text: 'Es werden Rohstoffe aus der Natur gewonnen', value: 'Gewinnung', taxon: 'primaer' },
          b: { text: 'Es werden keine Rohstoffe gewonnen', value: 'keine Gewinnung', goto: '2' },
        },
        {
          id: '2',
          feature: 'Ergebnis',
          a: { text: 'Es entsteht ein verarbeitetes Gut', value: 'Ware', taxon: 'sekundaer' },
          b: { text: 'Es wird eine Leistung für andere erbracht', value: 'Leistung', taxon: 'tertiaer' },
        },
      ],
      taxa: [
        { id: 'primaer', label: 'primärer Sektor' },
        { id: 'sekundaer', label: 'sekundärer Sektor' },
        { id: 'tertiaer', label: 'tertiärer Sektor', description: 'Leistungen ohne Gewinnung oder Verarbeitung von Stoffen.', traits: { 'Tätigkeit': 'keine Gewinnung', Ergebnis: 'Leistung' } },
      ],
      solution: 'keine Gewinnung, Leistung für andere: tertiärer Sektor',
      explanation: 'Versicherungen gehören zu den Dienstleistungen. Dieser Bereich wuchs mit Industrie, Handel und Verwaltung.',
    }),
    'sektoren',
  ],
  [
    'klasse-begriff',
    'Die Gesellschaft der Industriezeit wurde oft mit Klassenbegriffen beschrieben. Andere Zeitgenossen und Forscher betonten Berufe, Konfessionen oder Milieus.',
    mc(
      'Ein Historiker sagt: „Die Arbeiter im Kaiserreich bildeten keine einheitliche Gruppe.“ Welcher Befund stützt das am unmittelbarsten?',
      'Gelernte und ungelernte, katholische und sozialdemokratische Arbeiter lebten in verschiedenen Milieus.',
      [
        'Die meisten Arbeiter besaßen keine Produktionsmittel und lebten von ihrem Lohn.',
        'Die Zahl der in der Industrie Beschäftigten stieg im Kaiserreich sehr stark an.',
        'Arbeiter und Unternehmer stritten in Streiks häufig über Lohn und Arbeitszeit.',
      ],
      'Gemeinsame Lage kann mit kultureller Verschiedenheit zusammengehen. Lohnabhängigkeit, Wachstum und Konflikte mit Unternehmern belegen für sich keine inneren Unterschiede.',
    ),
    'milieu',
  ],
  [
    'ursache-folge',
    'Industriegesellschaften erzeugten neue Lebensrisiken und neue Antworten darauf. Die Antworten kamen von Betroffenen, Unternehmern und dem Staat.',
    cause(
      'Industriegesellschaft: Ordne jedem Risiko eine zeitgenössische Antwort zu.',
      [
        ['Lohnausfall bei Krankheit', 'Krankenkassen und gesetzliche Krankenversicherung'],
        ['Ungleiche Verhandlungsmacht gegenüber dem Betrieb', 'Gewerkschaften und gemeinsamer Streik'],
        ['Enge und teure Wohnungen in Industriestädten', 'Werkswohnungen und Baugenossenschaften'],
      ],
      'Die Antworten erfassten nicht alle. Sie zeigen aber, dass Risiken zunehmend als gemeinsame Aufgabe galten.',
    ),
    'risiken',
  ],
  [
    'zeit',
    'In der Fabrik bestimmten Uhr und Maschinenlauf den Arbeitstag. Fabrikordnungen regelten Pünktlichkeit und Strafen.',
    mc(
      'Fabrikordnungen belegten Zuspätkommen oft mit Lohnabzug. Was lässt sich daraus über die neue Arbeitswelt erschließen?',
      'Pünktlichkeit nach der Uhr wurde durchgesetzt und war offenbar nicht selbstverständlich.',
      [
        'Die Arbeiter lehnten die Fabrik ab und blieben ihr deshalb häufig ganz fern.',
        'Gezahlt wurde nach Stücken, die Uhrzeit spielte deshalb eine geringe Rolle.',
        'Die Fabriken übernahmen den Arbeitsrhythmus, den die Menschen vom Land kannten.',
      ],
      'Regeln mit Strafen zeigen, was durchgesetzt werden sollte. Daraus folgt nicht, wie oft verstoßen wurde.',
    ),
    'zeitordnung',
  ],
])

// ---------------------------------------------------------------------------
// 5  Industrialisierung im internationalen Vergleich (Neu-Kopie)
// ---------------------------------------------------------------------------
const GLOBAL = topic('global', 'Industrialisierung', [
  [
    'manifest-welt',
    'Das Manifest der Kommunistischen Partei erschien 1848. Marx und Engels beschrieben darin schon eine weltweite Ausbreitung der bürgerlichen Wirtschaft.',
    source({
      mode: 'text',
      question: 'Manifest von 1848: Markiere, wo Marx und Engels Antrieb und Vorgehen der Ausbreitung nennen und wo ihre Folgen für die Nationen.',
      source: original('Karl Marx und Friedrich Engels', 'Manifest der Kommunistischen Partei', 1848, 'Abschnitt I, gekürzt'),
      categories: ['Antrieb', 'Folge'],
      segments: [
        { text: 'Das Bedürfnis nach einem stets ausgedehnteren Absatz für ihre Produkte jagt die Bourgeoisie über die ganze Erdkugel.', category: 'Antrieb' },
        { text: 'Überall muß sie sich einnisten, überall anbauen, überall Verbindungen herstellen.', category: 'Antrieb' },
        { text: 'An die Stelle der alten lokalen und nationalen Selbstgenügsamkeit und Abgeschlossenheit tritt ein allseitiger Verkehr, eine allseitige Abhängigkeit der Nationen voneinander.', category: 'Folge' },
        { text: 'Wie sie das Land von der Stadt, hat sie die barbarischen und halbbarbarischen Länder von den zivilisierten […] abhängig gemacht.', category: 'Folge' },
      ],
      solution: 'Antrieb: Bedarf nach Absatz, Verbindungen überall; Folge: gegenseitige und ungleiche Abhängigkeit',
      explanation: 'Der Text spricht von allseitiger Abhängigkeit und zugleich von einem Gefälle. „Barbarisch“ und „zivilisiert“ sind Wertungen der Zeit. Als politische Streitschrift spitzt er zu.',
    }),
    'manifest',
  ],
  [
    'indien-these',
    'Ob Indien unter britischer Herrschaft „deindustrialisiert“ wurde, ist in der Forschung umstritten. Ausfuhr, Heimatmarkt und neue Fabriken können verschiedene Bilder ergeben.',
    classify(
      'These: „Indien wurde im 19. Jahrhundert deindustrialisiert.“ Welche Befunde sprechen für die These, welche schränken sie ein?',
      ['spricht dafür', 'schränkt ein'],
      [
        ['Die Ausfuhr indischer Baumwollstoffe nach Europa bricht ein', 0],
        ['Viele Handweber arbeiten weiter für Käufer in Indien', 1],
        ['Britische Tuche gewinnen auf dem indischen Markt große Anteile', 0],
        ['Ab den 1850er Jahren entstehen in Bombay mechanische Spinnereien', 1],
      ],
      'Der Verlust von Exportmärkten ist nicht dasselbe wie das Ende des Gewerbes. Das Urteil hängt davon ab, welchen Markt und welchen Zeitraum man betrachtet.',
    ),
    'indien',
  ],
  [
    'williams-deutschland',
    'E. E. Williams schrieb 1896 aus britischer Sicht über die deutsche Konkurrenz. Sein Buch sollte Leser in England aufrütteln.',
    source({
      mode: 'evidence',
      question: 'E. E. Williams, 1896: Belege, auf welchen früheren Zustand Deutschlands er seine Warnung stützt, um das Tempo des Wandels zu zeigen.',
      source: translated('E. E. Williams', '„Made in Germany“', 1896, 'Originalstellen ab „The industrial glory of England is departing …“'),
      statement: 'Deutschland war nach Williams noch vor wenigen Jahrzehnten kaum industrialisiert.',
      segments: [
        { text: 'Die industrielle Herrlichkeit Englands vergeht, und England weiß es nicht.' },
        { text: 'Bis vor ein paar Jahrzehnten war Deutschland ein Agrarstaat.', evidence: true },
        { text: 'Seine Manufakturen waren wenige und unbedeutend.', evidence: true },
        { text: 'Ein riesiger Handelsstaat erhebt sich, um unseren Wohlstand zu bedrohen und mit uns um den Welthandel zu ringen.' },
      ],
      solution: 'Agrarstaat vor wenigen Jahrzehnten, wenige und unbedeutende Manufakturen',
      explanation: 'Der Niedergang Englands und der Aufstieg eines Handelsstaats sind Warnungen an das eigene Land. Den früheren Zustand beschreiben die Angaben zu Landwirtschaft und Manufakturen.',
    }),
    'williams',
  ],
  [
    'pomeranz',
    'Kenneth Pomeranz verglich 2000 England mit dem Yangzi-Delta in China (The Great Divergence). Er sah um 1750 ähnliche Ausgangslagen in Teilen Europas und Asiens.',
    mc(
      'Kenneth Pomeranz erklärt in „The Great Divergence“ (2000) Englands Vorsprung vor dem Yangzi-Delta. Welche Faktoren stellt er in den Mittelpunkt?',
      'Günstig gelegene Kohle und Rohstoffe aus Übersee, die knappe Anbaufläche ersetzten.',
      [
        'Hohe Löhne in England, die den Ersatz von Handarbeit durch Maschinen lohnend machten.',
        'Eine Wissenskultur, die Gelehrte und Handwerker in England enger verband als in China.',
        'Ein Parlament, das Eigentum und Investitionen in England besser als anderswo schützte.',
      ],
      'Pomeranz wendet sich gegen Erklärungen aus angeblich alten Vorzügen Europas und betont Bedingungen, die auch hätten anders sein können.',
    ),
    'pomeranz',
  ],
  [
    'pfade',
    'Die Industrialisierung verlief in den Ländern unterschiedlich. Sie begann zu verschiedenen Zeiten und mit verschiedenen Schwerpunkten.',
    match(
      'Ordne die Länder ihrem häufig genannten Kennzeichen der Industrialisierung zu.',
      [
        ['Großbritannien', 'früher Beginn, Schwerpunkt zunächst Textil'],
        ['Deutschland', 'Eisenbahn und Schwerindustrie, große Banken'],
        ['USA', 'riesiger Binnenmarkt, Massenzuwanderung'],
        ['Japan', 'ab 1868 staatlich gefördert nach westlichem Vorbild'],
      ],
      'später Beginn ohne Eisenbahnen und Banken',
      'Die Stichworte verkürzen. Sie zeigen, dass Nachzügler eigene Wege gingen.',
    ),
    'pfade',
  ],
  [
    'nachzuegler',
    'Länder, die später industrialisierten, fanden bereits eine Weltwirtschaft mit einem Vorreiter vor. Das konnte Vorteile und Nachteile haben.',
    cause(
      'Lage eines Nachzüglers im 19. Jahrhundert: Ordne jeder Ausgangslage die naheliegende Reaktion oder Möglichkeit zu.',
      [
        ['Die Technik ist anderswo schon erprobt', 'Neuere Anlagen können gleich übernommen werden'],
        ['Privates Vermögen reicht für große Werke nicht aus', 'Banken oder der Staat springen mit Kapital ein'],
        ['Billige Waren des Vorreiters drängen ins Land', 'Unternehmer verlangen Schutzzölle'],
      ],
      'Rückstand ist nicht bloß Verspätung. Er verändert, welche Mittel sich anbieten.',
    ),
    'nachzuegler',
  ],
  [
    'zentrum-peripherie',
    'Die Begriffe Zentrum und Peripherie beschreiben Rollen in der Weltwirtschaft. Ein Land konnte im Lauf der Zeit die Rolle wechseln.',
    classify(
      'Weltwirtschaft um 1900: Welche Beschreibung passt eher zu einem industriellen Zentrum, welche zu einer abhängigen Rohstoffregion?',
      ['Zentrum', 'Rohstoffregion'],
      [
        ['Ausfuhr von Maschinen und Stahlwaren', 0],
        ['Ausfuhr eines einzigen Ernteguts, abhängig von seinem Weltmarktpreis', 1],
        ['Banken vergeben Kredite ins Ausland', 0],
        ['Bahnen führen vom Bergwerk direkt zum Hafen für die Ausfuhr', 1],
      ],
      'Die Muster beschreiben Tendenzen. Sie sagen nichts darüber, ob alle Menschen in einem Zentrum profitierten.',
    ),
    'zentrum',
  ],
  [
    'indien',
    'Indien war vor der Industrialisierung ein bedeutender Lieferant von Baumwollstoffen. Unter britischer Herrschaft wandelten sich diese Handelsströme.',
    cause(
      'Britische Baumwollindustrie und Indien im 19. Jahrhundert: Verbinde jeden Befund mit seiner Folge.',
      [
        ['Maschinen verbilligen britisches Garn und Tuch', 'Britische Stoffe drängen auf den indischen Markt'],
        ['Die indische Handweberei verliert Absatz', 'Viele Weber geraten in Not oder wechseln die Arbeit'],
        ['Indien liefert zunehmend Rohbaumwolle', 'Das Land wird zum Rohstofflieferanten'],
      ],
      'Wie stark Indien „deindustrialisiert“ wurde, ist in der Forschung umstritten. Die Richtung der Handelsströme ist dagegen gut belegt.',
    ),
    'indien',
  ],
  [
    'baumwollkreis',
    'Baumwolle verband Plantagen, Fabriken und Märkte auf mehreren Kontinenten. Die Arbeit auf den US-Plantagen leisteten bis 1865 überwiegend versklavte Menschen.',
    classify(
      'Befund: Um 1850 kam der größte Teil der in Großbritannien verarbeiteten Rohbaumwolle aus den US-Südstaaten. Was folgt daraus, was ist damit nicht belegt?',
      ['folgt daraus', 'nicht belegt'],
      [
        ['Die britische Textilindustrie hing an Sklavenarbeit', 0],
        ['Ohne Sklaverei hätte es keine Industrialisierung gegeben', 1],
        ['Käufer britischer Tuche nutzten Ergebnisse unfreier Arbeit', 0],
        ['Gewinne aus Sklaverei finanzierten die meisten Fabriken', 1],
      ],
      'Der Befund zeigt eine enge Abhängigkeit. Aussagen darüber, was ohne Sklaverei geschehen wäre oder woher das Kapital kam, brauchen weitere Belege und sind umstritten.',
    ),
    'baumwolle',
  ],
  [
    'vernetzung',
    'Im 19. Jahrhundert sanken Transport- und Nachrichtenzeiten stark. Dadurch wurden ferne Märkte für Händler berechenbarer.',
    multi(
      'Welche Neuerungen verbanden im 19. Jahrhundert ferne Märkte enger miteinander?',
      ['Unterseekabel für Telegramme nach Amerika', 'Dampfschiffe mit festen Fahrplänen'],
      ['Der Übergang der USA zum Freihandel nach dem Bürgerkrieg', 'Die Eröffnung des Panamakanals in den 1870er Jahren'],
      'Kabel beschleunigten Preisnachrichten, Dampfschiffe den Warentransport. Die USA erhoben nach dem Bürgerkrieg hohe Zölle, und der Panamakanal öffnete erst 1914.',
    ),
    'verkehr',
  ],
  [
    'vernetzung-zeit',
    'Große Verkehrsbauten und Leitungen wurden mit viel Kapital errichtet. Sie verkürzten Wege und Nachrichtenzeiten.',
    timeline({
      mode: 'place',
      axis: { min: 1850, max: 1930, tickStep: 20, step: 1 },
      question: 'Ziehe die Ereignisse auf den Zeitstrahl.',
      events: [
        { label: 'Dauerhaftes Atlantikkabel', year: 1866, tolerance: 1 },
        { label: 'Suezkanal eröffnet', year: 1869, tolerance: 1 },
        { label: 'Panamakanal eröffnet', year: 1914, tolerance: 4 },
      ],
      solution: 'Atlantikkabel 1866, Suezkanal 1869, Panamakanal 1914',
      explanation: 'Die großen Verbindungen entstanden vor allem in der zweiten Hälfte des 19. und im frühen 20. Jahrhundert.',
    }),
    'verkehr-zeit',
  ],
  [
    'maerkte',
    'Ob Märkte zusammenwachsen, lässt sich nicht allein an der Menge der Waren ablesen. Transportkosten und Nachrichtenwege beeinflussen, wie weit Angebot und Nachfrage aufeinander wirken.',
    mc(
      'Welcher Befund zeigt am unmittelbarsten, dass zwei weit entfernte Getreidemärkte im 19. Jahrhundert zusammenwuchsen?',
      'Die Weizenpreise in Liverpool und Chicago näherten sich einander an.',
      [
        'Die in England verbrauchte Getreidemenge stieg von Jahrzehnt zu Jahrzehnt.',
        'In beiden Ländern wurden viele neue Eisenbahnstrecken zwischen Städten gebaut.',
        'Mehrere Regierungen erhöhten ihre Zölle auf eingeführtes Getreide.',
      ],
      'Wenn Händler Preisunterschiede rasch ausnutzen können, gleichen sich Preise an. Mehr Verbrauch oder mehr Bahnen allein belegen diese Verbindung nicht.',
    ),
    'marktintegration',
  ],
  [
    'modell-england',
    'Vergleiche können ein Land als Maßstab setzen oder verschiedene Wege nebeneinanderstellen. Beides führt zu unterschiedlichen Urteilen.',
    mc(
      'Ein Text nennt ein Land „verspätet industrialisiert“. Welche Voraussetzung steckt in diesem Wort?',
      'Dass es einen normalen Zeitplan gebe, an dem man das Land messen könne.',
      [
        'Dass das Land seine Industrie ohne fremde Vorbilder aufgebaut habe.',
        'Dass ein späterer Beginn dem Land eher genutzt als geschadet habe.',
        'Dass die Industrie dieses Landes kleiner geblieben sei als die britische.',
      ],
      'Das Wort „verspätet“ setzt eine Norm, meist England, voraus.',
    ),
    'massstab',
  ],
  [
    'folgen-global',
    'Die Folgen der Verflechtung trafen Regionen verschieden. Gewinne und Lasten fielen oft an unterschiedlichen Orten an.',
    mc(
      'Ein Urteil lautet: „Die Verflechtung des 19. Jahrhunderts nützte allen Beteiligten, denn der Welthandel wuchs.“ Welcher Einwand trifft die Begründung?',
      'Mehr Handel sagt noch nicht, wie Gewinne und Lasten auf die Beteiligten verteilt waren.',
      [
        'Der Welthandel schrumpfte damals, weil viele Staaten ihre Schutzzölle erhöhten.',
        'Handel bringt erst dann Gewinne, wenn beide Seiten eigene Industrien besitzen.',
        'Die Verflechtung betraf Europa und Nordamerika, Asien blieb davon unberührt.',
      ],
      'Vom Gesamtvolumen lässt sich nicht auf den Nutzen für jede Gruppe schließen. Versklavte Menschen oder verdrängte Handweber trugen Lasten eines wachsenden Handels.',
    ),
    'gewinn-last',
  ],
  [
    'werturteil',
    'Ein Sachurteil fragt, was geschah und warum. Ein Werturteil bewertet das nach Maßstäben, die offengelegt werden sollten.',
    classify(
      'Aussagen zur Baumwollwirtschaft: Ordne nach Sachaussage, Werturteil mit Maßstab und Wertung ohne Begründung.',
      ['Sachaussage', 'mit Maßstab', 'ohne Maßstab'],
      [
        ['Auf den Plantagen der US-Südstaaten arbeiteten versklavte Menschen', 0],
        ['Gemessen an der Freiheit der Arbeitenden war diese Ordnung Unrecht', 1],
        ['Diese Wirtschaft war einfach eine Schande', 2],
      ],
      'Ein begründetes Werturteil nennt, woran es misst. So kann man über den Maßstab streiten, auch wenn die Sachlage feststeht.',
    ),
    'urteil',
  ],
])

// ---------------------------------------------------------------------------
// 6  Folgen: Soziale Frage (Neu-Kopie)
// ---------------------------------------------------------------------------
const FOLGEN = topic('folgen', 'Soziale Frage', [
  [
    'bergleute-text',
    'Im Ruhrbergbau endete 1860 die staatliche Mitwirkung bei Lohn und Arbeitszeit. Die Verträge sollten nun frei zwischen Zechen und Bergleuten geschlossen werden.',
    source({
      mode: 'text',
      question: 'Essener Bergleute an den preußischen König, 1867: Markiere Beschreibung der Lage und Vorwurf gegen die Unternehmer.',
      source: original('Bergleute im Kreis Essen', 'Beschwerde an König Wilhelm I.', 1867, '29. Juni 1867, gekürzt nach German History in Documents and Images'),
      categories: ['Lage', 'Vorwurf'],
      segments: [
        { text: 'Von ihnen [den Zechenbesitzern] ist seitdem die Arbeitszeit zwangsweise so übermäßig verlängert worden, daß […] viele Bergleute bereits mit 30–35 Jahren arbeitsunfähig werden […].', category: 'Vorwurf' },
        { text: 'Sie betrachten uns nur als willenlose Maschinen und Arbeitsinstrumente, deren Arbeitskraft sie zu ihrem Vorteile möglichst ausnutzen können […].', category: 'Vorwurf' },
        { text: 'So ist auf den meisten Zechen jetzt eine 10–11stündige Schicht eingeführt.', category: 'Lage' },
        { text: 'Zudem dauert die Förderung der Leute meist noch zwei Stunden.', category: 'Lage' },
      ],
      solution: 'Vorwurf: erzwungene Verlängerung, Behandlung als Maschinen; Lage: lange Schicht, lange Förderung',
      explanation: 'Die Bergleute belegen ihren Vorwurf mit Angaben zum Arbeitstag und wenden sich an den Monarchen, nicht an die Unternehmer.',
    }),
    'bergleute',
  ],
  [
    'bergleute-vertrag',
    'Die Verträge galten rechtlich als frei vereinbart. Ob die Vertragsparteien gleich stark waren, ist eine andere Frage.',
    source({
      mode: 'evidence',
      question: 'Essener Bergleute, 1867: Belege, dass sie das „freie Übereinkommen“ für eine Illusion halten.',
      source: original('Bergleute im Kreis Essen', 'Beschwerde an König Wilhelm I.', 1867, '29. Juni 1867, gekürzt nach German History in Documents and Images'),
      statement: 'Hinter der angeblich freien Vereinbarung steht nach Darstellung der Bergleute ein Zwang.',
      segments: [
        { text: 'Die alleruntertänigst unterzeichneten Bergleute im Kreise Essen wagen es, durch die immer größer werdende Not dazu getrieben Ew. Majestät Throne zu nahen […].' },
        { text: '[…] wer sich nicht in die längere Arbeitsdauer fügen will, wird von der Zeche entlassen […].', evidence: true },
        { text: '[Er wird] womöglich mit einem derartigen Zeugnis versehen, daß er auf einer anderen Zeche keine Arbeit mehr bekommen kann.', evidence: true },
        { text: 'So lange Arbeitsschichten kann aber unser Körper unmöglich auf die Dauer aushalten […].' },
      ],
      solution: 'Entlassung bei Weigerung, Zeugnis als Sperre auf anderen Zechen',
      explanation: 'Die Drohung zeigt, warum die Gleichheit der Parteien bestritten wird. Daraus folgten später Forderungen nach Vereinigung und Schutz.',
    }),
    'bergleute',
  ],
  [
    'lebensstandard-befunde',
    'In der Debatte über den Lebensstandard während der Industrialisierung stehen Befunde nebeneinander, die Verschiedenes messen. Einkommen, Gesundheit und Arbeitsbedingungen müssen sich nicht gleich entwickeln.',
    classify(
      'Debatte über den Lebensstandard in der Industrialisierung: Welcher Befund spricht für einen Zugewinn, welcher für eine Belastung?',
      ['Zugewinn', 'Belastung'],
      [
        ['Die Reallöhne vieler Arbeiter steigen über längere Zeit', 0],
        ['In Arbeitervierteln sterben mehr Säuglinge als in wohlhabenden', 1],
        ['Fabrikware macht Kleidung für viele erschwinglicher', 0],
        ['Lange Schichten und Unfälle schädigen die Gesundheit', 1],
      ],
      'Beide Seiten können richtige Befunde anführen. Ein Gesamturteil muss sagen, wie es Einkommen gegen Gesundheit und Arbeitsbedingungen gewichtet.',
    ),
    'lebensstandard',
  ],
  [
    'buelau',
    'Friedrich Bülau, Staatswissenschaftler in Leipzig, schrieb 1834 gegen Eheverbote für Arme. Er vertrat freie Wirtschaft statt staatlicher Beschränkungen.',
    source({
      mode: 'text',
      question: 'Friedrich Bülau, 1834: Markiere, worin er die Ursache der „Nahrungslosigkeit“ sieht, und was er an den Eheverboten kritisiert.',
      source: original('Friedrich Bülau', 'Der Staat und die Industrie', 1834, 'gekürzt nach German History in Documents and Images'),
      categories: ['Ursache der Not', 'Kritik am Verbot'],
      segments: [
        { text: 'So aber wollen sie bloß sich auf Kosten der Armen helfen und glauben, die Gefahr entfernt zu haben, wenn sie sich durch neue Beschränkungen der arbeitenden Klassen gegen diese verschanzt, folglich den Grund der Gefahr verstärkt haben.', category: 'Kritik am Verbot' },
        { text: '[…] sondern der gilt für nahrungslos, der in seinen natürlichen Kräften ein Wertkapital besitzt […].' },
        { text: '[…] dem aber die bürgerlichen Einrichtungen selbst, dem die Gesetze der Reichen, die Zunftartikel, die Privilegien der Städte, die Zollgesetze des Staats die Gelegenheit genommen haben, sich sein Brot auf ehrliche Weise zu verdienen.', category: 'Ursache der Not' },
        { text: 'Verbietet ihr den Armen die Ehe, so habt ihr die Menschenwürde durch den insolentesten Übermut beleidigt, […].', category: 'Kritik am Verbot' },
      ],
      solution: 'Ursache: Zunftordnungen, Privilegien, Zölle; Kritik: Verletzung der Würde, Verstärkung der Gefahr',
      explanation: 'Bülau sieht Armut nicht als Folge zu vieler Menschen, sondern versperrter Erwerbschancen.',
    }),
    'buelau',
  ],
  [
    'buelau-malthus',
    'Zur Zeit Bülaus war umstritten, ob Armut aus zu starkem Bevölkerungswachstum oder aus der Ordnung der Wirtschaft folge. Mehrere Staaten erschwerten damals Eheschließungen für Mittellose.',
    mc(
      'Friedrich Bülau wandte sich 1834 gegen Eheverbote für Arme. Welche Position seiner Gegner griff er damit an?',
      'Armut komme aus zu vielen Menschen und lasse sich durch weniger Ehen eindämmen.',
      [
        'Armut komme von der Konkurrenz der Maschinen und verlange Schutz für das Handwerk.',
        'Armut komme von wiederholten Missernten und verlange staatliche Getreidevorräte.',
        'Armut komme vom Landmangel und verlange die Verteilung der Güter an Tagelöhner.',
      ],
      'Eheverbote setzen voraus, dass die Zahl der Armen das Problem ist. Bülau verlagert die Ursache in Recht und Wirtschaftsordnung.',
    ),
    'buelau',
  ],
  [
    'duisburg',
    'Duisburg wuchs im Kaiserreich durch Hafen, Eisen- und Stahlwerke. Viele Zugewanderte kamen aus anderen Teilen des Reiches und aus dem Ausland.',
    curve({
      question: 'Einwohner Duisburgs (in Tausend, gerundet): 1875 rund 40, 1890 rund 60, 1910 rund 230. Zeichne den Verlauf.',
      xAxis: { min: 1875, max: 1910, step: 5, label: 'Jahr' },
      yAxis: { min: 0, max: 240, step: 40, label: 'Tausend Einwohner' },
      target: { type: 'samples', points: [[1875, 40], [1890, 60], [1910, 230]] },
      tolerance: { abs: 15 },
      solution: 'erst langsames, nach 1890 sehr starkes Wachstum',
      explanation: 'Der Anstieg beschleunigte sich nach 1890. Aussagegrenze: Ein Teil geht auf Eingemeindungen zurück, nicht nur auf Zuzug.',
    }),
    'duisburg',
  ],
  [
    'kurz-lang',
    'Manche Folgen der Industrialisierung traten rasch auf, andere erst nach Jahrzehnten. Eine Folge kann selbst zur Ursache werden.',
    classify(
      'Industrialisierung in Deutschland: Ordne die Folgen nach dem Zeithorizont, in dem sie vor allem wirksam wurden.',
      ['rasch spürbar', 'erst langfristig'],
      [
        ['Arbeitszeit nach Uhr und Maschinenlauf in der Fabrik', 0],
        ['Ansprüche auf Sozialleistungen als Recht', 1],
        ['Verlust der Erwerbsquelle für Handspinner durch Maschinengarn', 0],
        ['Ein höherer Lebensstandard für breite Schichten', 1],
      ],
      'Die Zuordnung bezeichnet Schwerpunkte. Für Betroffene des ersten Schubs kam der spätere Zuwachs oft zu spät.',
    ),
    'zeithorizont',
  ],
  [
    'urban-kette',
    'Die Industriestädte wuchsen schneller, als ihre Einrichtungen geplant waren. Ärzte und Verwaltungen befassten sich zunehmend mit den Lebensbedingungen in den Vierteln.',
    cause(
      'Wachsende Industriestadt: Verbinde jede Ursache mit ihrer Wirkung.',
      [
        ['Viele Menschen ziehen zur Arbeit in die Stadt', 'Die Nachfrage nach Wohnungen übersteigt das Angebot'],
        ['Mehrere Familien und Untermieter teilen enge Räume', 'Ansteckende Krankheiten verbreiten sich leichter'],
        ['Seuchen bedrohen auch wohlhabende Viertel', 'Städte bauen Wasserleitungen und Kanalisation'],
      ],
      'Hygienemaßnahmen lagen auch im Eigeninteresse der Wohlhabenden.',
    ),
    'staedtekette',
  ],
  [
    'pauperismus',
    'Im Vormärz sprach man von Pauperismus und stritt über seine Ursachen. Behörden, Vereine und Gelehrte befassten sich mit der Lage der Armen.',
    multi(
      'Was unterscheidet den Pauperismus des Vormärz von der späteren Arbeiterfrage der Fabrikindustrie?',
      ['Er traf vor allem Handwerk, Heimgewerbe und Land', 'Er entstand oft, bevor große Fabriken verbreitet waren'],
      ['Er ging vor allem auf Entlassungen in großen Stahlwerken zurück', 'Er verschwand, sobald ein Staat die Gewerbefreiheit einführte'],
      'Die frühe Massenarmut hing mit Bevölkerungswachstum, Zunftfragen und Heimgewerbe zusammen, nicht allein mit der Fabrik.',
    ),
    'pauperismus',
  ],
  [
    'begriffe',
    'Zeitgenossen benutzten mehrere Begriffe für die neue Armut und ihre Träger. Sie setzten unterschiedliche Akzente.',
    match(
      'Ordne die Begriffe zu.',
      [
        ['Pauperismus', 'massenhafte Armut trotz Arbeit im Vormärz'],
        ['Soziale Frage', 'Streit um Lösungen für die Lage der Arbeitenden'],
        ['Proletariat', 'Lohnabhängige ohne eigene Produktionsmittel'],
        ['Urbanisierung', 'Ausbreitung städtischer Lebensweise und Städte'],
      ],
      'kurze Not nach einer einzelnen Missernte',
      'Die Begriffe beschreiben Lage, Debatte, Gruppe und Prozess.',
    ),
    'begriffe',
  ],
  [
    'lebensstandard',
    'Der Streit um den Lebensstandard in der frühen Industrialisierung wird seit Generationen geführt. Er betrifft vor allem Großbritannien, wurde aber auch auf andere Länder übertragen.',
    mc(
      'In der Lebensstandard-Debatte sehen „Optimisten“ Zuwächse, „Pessimisten“ Verschlechterungen. Was müsste man zuerst klären, um beide Positionen zu vergleichen?',
      'Welche Gruppe, welcher Zeitraum und welches Maß für den Lebensstandard gemeint sind.',
      [
        'Welche Seite sich auf die größere Zahl von Berichten der Zeitgenossen stützen kann.',
        'Ob die Industrialisierung insgesamt als Fortschritt der Menschheit gelten soll.',
        'Wie stark die Produktion der gesamten Wirtschaft in dieser Zeit gewachsen ist.',
      ],
      'Ohne gleichen Vergleichsgegenstand können beide Befunde nebeneinander richtig sein.',
    ),
    'lebensstandard',
  ],
  [
    'reihe',
    'Die Antworten auf die soziale Frage kamen nach und nach. Arbeiterorganisationen und Staat reagierten aufeinander.',
    sort(
      'Ordne die Schritte zur sozialen Frage in Deutschland, den frühesten zuerst.',
      ['Weberaufstand in Schlesien', 'Allgemeiner Deutscher Arbeiterverein gegründet', 'Gesetz gegen die Sozialdemokratie erlassen', 'Gesetzliche Krankenversicherung eingeführt'],
      '1844, 1863, 1878 und 1883: Protest, Organisation, Verfolgung, staatliche Absicherung.',
    ),
    'soziale-reihe',
  ],
  [
    'antworten',
    'Die Krankenversicherung von 1883 verpflichtete Arbeiter in bestimmten Gewerben zur Mitgliedschaft. Arbeiter trugen zwei Drittel der Beiträge, Arbeitgeber ein Drittel.',
    mc(
      '1883 führte das Reich eine Pflicht-Krankenversicherung für viele Arbeiter ein, finanziert aus Beiträgen. Welches Urteil über diese Antwort auf die soziale Frage trägt?',
      'Sie sicherte ein Lebensrisiko ab, ließ aber Arbeitszeit und Arbeitsschutz unberührt.',
      [
        'Sie war eine Fürsorge aus Steuergeld, die Bedürftige auf Antrag nach Prüfung erhielten.',
        'Sie löste das Sozialistengesetz ab und beendete damit die Verfolgung der Sozialdemokraten.',
        'Sie erfasste die ganze Bevölkerung und stellte Selbstständige den Arbeitern gleich.',
      ],
      'Die Versicherung beruhte auf Beiträgen und begründete Ansprüche für bestimmte Gruppen. Das Sozialistengesetz galt bis 1890, und Arbeitsschutz war eine eigene Frage.',
    ),
    'krankenversicherung',
  ],
  [
    'armutsursachen',
    'Im Vormärz wurden verschiedene Ursachen der Massenarmut genannt. Die Erklärungen legten unterschiedliche Abhilfen nahe.',
    classify(
      'Erklärungen der Massenarmut vor 1848: Ordne die Aussagen danach, wo sie die Ursache suchen.',
      ['Bevölkerung', 'Rechtsordnung', 'Technik'],
      [
        ['Frühe Ehen der Mittellosen vermehren die Zahl der Armen', 0],
        ['Zunftzwang und Vorrechte der Städte versperren den Erwerb', 1],
        ['Englisches Maschinengarn unterbietet das Handgespinst', 2],
      ],
      'Wer die Ursache in der Bevölkerung sucht, fordert Heiratsschranken; wer sie im Recht sucht, Reformen; wer sie in der Technik sucht, Schutz oder Umstellung.',
    ),
    'armutsursachen',
  ],
  [
    'ambivalenz',
    'Die Industrialisierung brachte Zuwächse an Gütern und neue Belastungen. Ein Urteil muss Kriterien offenlegen.',
    mc(
      'Ein Schüler urteilt: „Die Industrialisierung war gut, weil die Produktion stieg.“ Wie lässt sich das Urteil verbessern?',
      'Weitere Kriterien wie Verteilung, Freiheit und Gesundheit nennen und für Gruppen getrennt prüfen.',
      [
        'Die Zahlen zur Produktion genauer angeben und für die einzelnen Jahrzehnte belegen.',
        'Allein die Maßstäbe der Zeitgenossen übernehmen, weil heutige hier nicht passen.',
        'Das Urteil umkehren, weil die Belastungen schwerer wiegen als die Zugewinne.',
      ],
      'Ein Werturteil gewinnt, wenn es mehrere Maßstäbe abwägt und die Betroffenen unterscheidet.',
    ),
    'urteil',
  ],
])

// ---------------------------------------------------------------------------
// 7  Wirtschaft: Wachstum, Unternehmen, Krisen
// ---------------------------------------------------------------------------
const WIRTSCHAFT = topic('wirtschaft', 'Wirtschaftsgeschichte', [
  [
    'taylor',
    'Frederick W. Taylor veröffentlichte 1911 „The Principles of Scientific Management“. Er wollte Arbeitsabläufe durch Messung und Auswahl der Arbeiter verbessern.',
    source({
      mode: 'text',
      question: 'F. W. Taylor, 1911: Markiere, was er über den Rang von Mensch und System behauptet, und was sich an der Arbeit ändern soll.',
      source: translated('Frederick Winslow Taylor', 'The Principles of Scientific Management', 1911, 'Introduction und Kapitel 2, Stellen ab „In the past the man has been first …“'),
      categories: ['Mensch und System', 'Änderung der Arbeit'],
      segments: [
        { text: 'In der Vergangenheit stand der Mensch an erster Stelle […].', category: 'Mensch und System' },
        { text: '[…] in der Zukunft muss das System an erster Stelle stehen.', category: 'Mensch und System' },
        { text: '[Die Leitung entwickelt] für jedes Element der Arbeit eine Wissenschaft, die die alte Faustregel ersetzt.', category: 'Änderung der Arbeit' },
        { text: '[Sie] wählt die Arbeiter wissenschaftlich aus und schult, lehrt und entwickelt sie […].', category: 'Änderung der Arbeit' },
      ],
      solution: 'Rang: System vor Mensch; Änderung: Wissenschaft statt Faustregel, Auswahl und Schulung',
      explanation: 'Taylor verspricht Effizienz durch Planung von oben. Der Satz zum Rang von Mensch und System ist ein Kernpunkt der Kritik am Taylorismus.',
    }),
    'taylor',
  ],
  [
    'taylor-standpunkt',
    'Taylor war Ingenieur und Berater von Betrieben. Er beschrieb seine Methode als Gewinn für Unternehmer und Arbeiter.',
    mc(
      'Taylor schreibt 1911, ein gutes System müsse erstklassige Arbeiter heranbilden. Wie lässt sich prüfen, ob seine Methode den Arbeitern tatsächlich nützte?',
      'An Belegen zu Löhnen, Tempo und Belastung der Arbeiter in Betrieben, die sie anwandten.',
      [
        'An der Zahl der Betriebe, die Taylors Berater holten und seine Methode einführten.',
        'An der Steigerung der Tagesleistung je Arbeiter, die Taylors Versuche auswiesen.',
        'An Taylors eigener Darstellung von Auswahl und Schulung der Arbeiter in seinem Buch.',
      ],
      'Eine Verheißung wird an Folgen geprüft, möglichst aus Quellen, die nicht vom Verfasser oder Nutznießer stammen.',
    ),
    'taylor',
  ],
  [
    'siemens',
    'Werner von Siemens war Erfinder und Unternehmer. 1881 eröffnete sein Unternehmen in Lichterfelde bei Berlin eine elektrische Bahn.',
    source({
      mode: 'evidence',
      question: 'Werner von Siemens berichtet im Mai 1881 über seine elektrische Bahn: Belege einen Konflikt zwischen neuer Technik und bestehender Vorschrift.',
      source: original('Werner von Siemens', 'Brief an Professor Wiedemann', 1881, '12. Mai 1881, gekürzt nach German History in Documents and Images'),
      statement: 'Die neue Technik passte nicht zu den geltenden Regeln.',
      segments: [
        { text: 'Heute ist endlich die kleine elektrische Bahn in Lichterfelde offiziell probiert und abgenommen.' },
        { text: 'Die einzige Schwierigkeit war und ist noch, die Geschwindigkeit der Wagen dem Reglement entsprechend zu mäßigen.', evidence: true },
        { text: 'Man wollte nur 20 km per Stunde gestatten, und der Wagen lief bei voller Belastung von 20 Personen auch bergan noch mit 30 bis 40 km!', evidence: true },
        { text: 'Ich denke aber, man wird sich an die größere Geschwindigkeit gewöhnen!' },
      ],
      solution: 'Die Geschwindigkeit musste gemäßigt werden: erlaubt 20 km/h, gefahren 30 bis 40 km/h',
      explanation: 'Neue Technik geriet in Konflikt mit bestehenden Regeln. Siemens erwartet, dass sich die Gewohnheiten an die Technik anpassen.',
    }),
    'siemens',
  ],
  [
    'rostow-stufen',
    'Walt W. Rostow beschrieb 1960 Stufen des Wirtschaftswachstums. Er nannte den entscheidenden Sprung „take-off“ und verstand seine Schrift als Gegenentwurf zum Marxismus.',
    match(
      'Ordne die Begriffe aus Walt W. Rostows Stufenmodell (1960) zu.',
      [
        ['traditionelle Gesellschaft', 'geringe Produktivität, Wachstum stößt rasch an Grenzen'],
        ['Vorbedingungen', 'Verkehr, Banken und neue Einstellungen entstehen'],
        ['Take-off', 'Wachstum wird dauerhaft und selbsttragend'],
        ['Massenkonsum', 'langlebige Güter für breite Schichten'],
      ],
      'Eigentum an Fabriken geht an den Staat',
      'Rostows Modell ist eine Theorie mit fester Abfolge. Daran setzt die Kritik an.',
    ),
    'rostow',
  ],
  [
    'rostow-kritik',
    'Die Forschung hat Modelle mit festen Stufen häufig kritisiert. Die Abfolge in einem Land muss sich nicht in anderen wiederholen.',
    mc(
      'Walt W. Rostow beschrieb 1960 einen scharfen Aufschwung, den „take-off“. Welcher Befund spricht am stärksten gegen diese Annahme für England?',
      'Neuere Schätzungen zeigen dort nur ein allmählich beschleunigtes Wachstum ohne Sprung.',
      [
        'Die englische Baumwollindustrie wuchs seit dem späten 18. Jahrhundert außerordentlich schnell.',
        'In England entstanden seit dem 18. Jahrhundert Kanäle, Banken und später Eisenbahnen.',
        'Der Anteil der Landwirtschaft an den Beschäftigten ging in England früh stark zurück.',
      ],
      'Schätzungen von Crafts und Harley (1992) widersprechen dem Bild eines plötzlichen Sprungs der Gesamtwirtschaft, auch wenn einzelne Branchen rasant wuchsen.',
    ),
    'rostow',
  ],
  [
    'bahn-wert',
    'Die Wertschöpfung gibt an, welchen Wert ein Wirtschaftsbereich in einem Jahr schafft. Die Zahlen hier stehen in laufenden Preisen.',
    curve({
      question: 'Wertschöpfung der deutschen Eisenbahnen (Millionen Mark, gerundet): 1850 rund 50, 1855 rund 100, 1860 rund 175, 1865 rund 275, 1870 rund 400. Zeichne den Verlauf.',
      xAxis: { min: 1850, max: 1870, step: 5, label: 'Jahr' },
      yAxis: { min: 0, max: 400, step: 100, label: 'Mio. Mark' },
      target: { type: 'samples', points: [[1850, 50], [1855, 100], [1860, 175], [1865, 275], [1870, 400]] },
      tolerance: { abs: 25 },
      solution: '50, 100, 175, 275, 400 Millionen Mark: immer steiler',
      explanation: 'Der Zuwachs je Jahrfünft wurde größer. Aussagegrenze: Laufende Preise mischen Mengen- und Preisänderungen.',
    }),
    'bahnwert',
  ],
  [
    'produktion',
    'Die industrielle Produktion im Deutschen Reich wuchs nach 1870 stark, besonders seit den 1890er Jahren. Eine Gesamtzahl fasst sehr verschiedene Branchen zusammen.',
    classify(
      'Die Industrieproduktion im Deutschen Reich verfünffachte sich von 1870 bis 1914 etwa. Was folgt allein daraus, was nicht?',
      ['folgt daraus', 'folgt nicht'],
      [
        ['1914 entstand ein Vielfaches der Menge von 1870', 0],
        ['Die Löhne der Industriearbeiter verfünffachten sich', 1],
        ['Die Produktion wuchs im Schnitt um mehr als 1 % im Jahr', 0],
        ['Die einzelnen Branchen wuchsen in gleichem Maß', 1],
      ],
      'Eine Verfünffachung in 44 Jahren entspricht rund 4 % im Jahr. Über Verteilung auf Löhne oder Branchen sagt die Gesamtzahl nichts.',
    ),
    'produktion',
  ],
  [
    'gruender',
    'Auf den Gründerboom folgte 1873 ein Börsenkrach und eine lange Zeit gedrückter Preise. 1879 wandte sich das Reich Schutzzöllen zu.',
    mc(
      'Das Deutsche Reich führte 1879 Schutzzölle auf Eisen und Getreide ein. Welche Erklärung dieser Wende berücksichtigt am meisten?',
      'Die Krise stärkte den Ruf nach Schutz, und das Reich suchte zugleich eigene Einnahmen.',
      [
        'Der Krach von 1873 zwang den Reichstag dazu, die Grenzen für Einfuhren noch 1873 zu schließen.',
        'Bismarck wollte mit den Zöllen in erster Linie die Industriearbeiter für sich gewinnen.',
        'Die Zölle setzten den Freihandelskurs fort, weil sie ausländische Waren verbilligten.',
      ],
      'Interessen von Schwerindustrie und Landwirtschaft, die Krisenstimmung und der Finanzbedarf des Reiches trafen zusammen.',
    ),
    'krise',
  ],
  [
    'zusammenschluesse',
    'In der Hochindustrialisierung entstanden neue Formen großer Unternehmen und Absprachen. Sie verringerten den Wettbewerb in manchen Branchen.',
    idkey({
      mode: 'walk',
      question: 'Kohlenzechen bleiben rechtlich selbstständig, verkaufen aber über eine gemeinsame Stelle zu vereinbarten Preisen und Mengen. Bestimme die Form.',
      specimen: 'kartell',
      couplets: [
        {
          id: '1',
          feature: 'Selbstständigkeit',
          a: { text: 'Die Firmen bleiben rechtlich und wirtschaftlich selbstständig', value: 'selbstständig', goto: '2' },
          b: { text: 'Die Firmen werden unter einer gemeinsamen Leitung geführt', value: 'gemeinsame Leitung', taxon: 'konzern' },
        },
        {
          id: '2',
          feature: 'Absprache',
          a: { text: 'Sie vereinbaren Preise oder Mengen', value: 'Preise/Mengen', taxon: 'kartell' },
          b: { text: 'Sie treffen keine Absprachen', value: 'keine', taxon: 'wettbewerb' },
        },
      ],
      taxa: [
        { id: 'kartell', label: 'Kartell', description: 'Selbstständige Firmen sprechen Preise oder Mengen ab.', traits: { 'Selbstständigkeit': 'selbstständig', Absprache: 'Preise/Mengen' } },
        { id: 'konzern', label: 'Konzern' },
        { id: 'wettbewerb', label: 'freier Wettbewerb' },
      ],
      solution: 'selbstständig, Absprache: Kartell',
      explanation: 'Das Rheinisch-Westfälische Kohlen-Syndikat (1893) ist das bekannte Beispiel. Kartelle waren im Kaiserreich rechtlich möglich.',
    }),
    'kartell',
  ],
  [
    'unternehmensformen',
    'Unternehmer und Kapitalgeber nutzten verschiedene Rechtsformen und Verbindungen. Sie unterschieden sich in Haftung und Einfluss.',
    match(
      'Ordne die Begriffe der Unternehmenswelt zu.',
      [
        ['Aktiengesellschaft', 'Kapital in Anteilen vieler Anleger'],
        ['Konzern', 'mehrere Firmen unter gemeinsamer Leitung'],
        ['Kartell', 'Absprache selbstständiger Firmen'],
        ['Universalbank', 'Bank für Kredite und Wertpapiergeschäfte'],
      ],
      'Zusammenschluss von Arbeitern für höhere Löhne',
      'Deutsche Universalbanken finanzierten Industriefirmen und saßen oft in Aufsichtsräten.',
    ),
    'formen',
  ],
  [
    'leitbranchen',
    'Die frühe Industrialisierung stützte sich auf Textil, Eisen und Kohle. Gegen Ende des 19. Jahrhunderts traten neue Branchen hervor.',
    multi(
      'Welche Branchen gelten als Leitbranchen der sogenannten zweiten Phase der Industrialisierung um 1890?',
      ['Chemische Industrie, etwa Farbstoffe', 'Elektrotechnik, etwa Dynamos und Bahnen'],
      ['Baumwollspinnerei mit Wasserkraft', 'Eisengewinnung mit Holzkohle'],
      'Chemie und Elektrotechnik stützten sich auf wissenschaftliche Forschung in eigenen Laboren.',
    ),
    'leitbranchen',
  ],
  [
    'wachstum-faktoren',
    'Wirtschaftswachstum kann aus mehr Arbeit, mehr Kapital oder besserer Technik folgen. Diese Quellen lassen sich nur näherungsweise trennen.',
    classify(
      'Deutschland um 1900: Aus welcher Quelle stammt der Zuwachs am deutlichsten?',
      ['mehr Arbeit', 'mehr Kapital', 'bessere Verfahren'],
      [
        ['Die Bevölkerung im Arbeitsalter wächst und zieht in die Städte', 0],
        ['Fabriken errichten zusätzliche Maschinenhallen gleicher Bauart', 1],
        ['Ein neues Verfahren liefert mehr Stahl aus demselben Roheisen', 2],
      ],
      'Die Zuordnung nennt den Schwerpunkt. Oft wirken alle drei zusammen.',
    ),
    'faktoren',
  ],
  [
    'krach-kette',
    'Ein Börsenkrach kann die reale Wirtschaft treffen, wenn Banken und Firmen Verluste erleiden. Die Zeit nach 1873 wird deshalb als Krisenzeit gedeutet.',
    cause(
      'Nach dem Börsenkrach von 1873: Ordne jeder Ursache ihre Wirkung zu.',
      [
        ['Aktienkurse stürzen ab', 'Viele neu gegründete Firmen gehen bankrott'],
        ['Preise und Absatz sinken', 'Unternehmer drängen auf Schutz vor Einfuhren'],
        ['Die Regierung führt 1879 Zölle ein', 'Einfuhren werden verteuert'],
      ],
      'Die Krise änderte auch die politische Stimmung: Der Freihandel verlor an Rückhalt.',
    ),
    'krise-kette',
  ],
  [
    'konjunktur',
    'Ökonomen unterscheiden kurzfristige Schwankungen von langfristigem Wachstum. Beides kann sich überlagern.',
    mc(
      'Zwischen 1873 und den frühen 1890er Jahren wuchs die Industrie weiter, obwohl Zeitgenossen von Depression sprachen. Wie passt das zusammen?',
      'Schwankungen und sinkende Preise prägten die Stimmung, während die Produktion langfristig zunahm.',
      [
        'Die Zeitgenossen meinten die Landwirtschaft, die Industrie blieb von Krisen verschont.',
        'Die Produktion sank bis 1890 und wuchs erst danach, der Eindruck trog also nicht.',
        'Das Wachstum beruhte auf steigenden Preisen, die erzeugten Mengen blieben gleich.',
      ],
      'Wahrnehmung und Gesamtstatistik messen Verschiedenes: Preise, Gewinne und Arbeitsplätze einerseits, Produktionsmengen andererseits.',
    ),
    'konjunktur',
  ],
  [
    'aktien',
    'Deutsche Universalbanken vergaben Kredite an Industriefirmen, gaben deren Aktien aus und saßen in Aufsichtsräten. Aktionäre hafteten in der Regel nur mit ihrer Einlage.',
    classify(
      'Enge Verbindung von Banken und Industrie im Kaiserreich: Was ist eine Chance, was ein Risiko?',
      ['Chance', 'Risiko'],
      [
        ['Banken finanzieren große Werke mit langfristigen Krediten', 0],
        ['Verluste einer Großfirma reißen ihre Hausbank mit', 1],
        ['Aktien verteilen das Kapital eines Werks auf viele Anleger', 0],
        ['Aktienkurse steigen weit über den Ertrag der Firma', 1],
      ],
      'Dieselbe Bündelung von Kapital ermöglicht große Vorhaben und verbreitet Verluste. Der Gründerkrach von 1873 zeigte die Gefahr überhöhter Kurse.',
    ),
    'aktien',
  ],
])

// ---------------------------------------------------------------------------
// 8  Lebenswelt: Quellen der Erfahrung
// ---------------------------------------------------------------------------
const QUELLEN = topic('quellen', 'Umweltgeschichte', [
  [
    'erb',
    'Der Heidelberger Neurologe Wilhelm Erb hielt 1893 eine akademische Rede über die wachsende Nervosität. Er brachte sie mit dem Wandel der Lebensweise in Verbindung.',
    source({
      mode: 'evidence',
      question: 'Der Nervenarzt Wilhelm Erb spricht 1893 in einer Rede über seine Zeit: Belege, dass er Verkehr und Nachrichtentechnik für ein beschleunigtes Leben verantwortlich macht.',
      source: original('Wilhelm Erb', 'Ueber die wachsende Nervosität unserer Zeit', 1893, 'Rede in Heidelberg, gekürzt, Digitalisat der Badischen Landesbibliothek'),
      statement: 'Nach Erb beschleunigen neue Verkehrs- und Nachrichtenmittel das Leben.',
      segments: [
        { text: 'Die ausserordentlichen Errungenschaften der Neuzeit […] sind nur erworben worden durch grosse geistige Arbeit […].' },
        { text: '[…] die Ansprüche an die Leistungsfähigkeit des Einzelnen im Kampf ums Dasein sind erheblich gestiegen […].' },
        { text: '[…] die Religionslosigkeit, die Unzufriedenheit und Begehrlichkeit haben in weiten Volkskreisen zugenommen […].' },
        { text: '[…] durch den ins Ungemessene gesteigerten Verkehr, durch die weltumspannenden Drahtnetze des Telegraphen und Telephons haben sich die Verhältnisse in Handel und Wandel total verändert: alles geht in Hast und Aufregung vor sich, die Nacht wird zum Reisen, der Tag für die Geschäfte benützt, […].', evidence: true },
      ],
      solution: 'der Satz über Verkehr, Telegraph und Telephon, Hast und Aufregung',
      explanation: 'Erb nennt mehrere Belastungen: geistige Arbeit, Leistungsdruck, gesellschaftliche Unzufriedenheit. Verkehr und Nachrichtentechnik verbindet er ausdrücklich mit Hast und Aufregung.',
    }),
    'erb',
  ],
  [
    'radkau',
    'Joachim Radkau untersuchte 1998 das „Zeitalter der Nervosität“ im Kaiserreich. Er verband Krankenakten, technische Entwicklung und Zeitstimmung.',
    mc(
      'Joachim Radkau verbindet die Nervosität im Kaiserreich mit dem beschleunigten Leben (1998). Womit lässt sich prüfen, wie weit diese Erfahrung reichte?',
      'Mit Quellen aus verschiedenen Schichten und Berufen, auch von Menschen ohne Klagen.',
      [
        'Mit weiteren Reden und Lehrbüchern von Ärzten, die Nervenleiden fachlich beschreiben.',
        'Mit den Zahlen zum Ausbau von Bahn und Telegraf, die das Tempo der Zeit anzeigen.',
        'Mit den Werbeschriften der Sanatorien, die Beschwerden ihrer Gäste schildern.',
      ],
      'Erfahrungsgeschichte braucht Zeugnisse verschiedener Gruppen, sonst verallgemeinert man die Klage gebildeter Bürger.',
    ),
    'radkau',
  ],
  [
    'iserlohn-akten',
    'In Iserlohn beschwerten sich Nachbarn über die Fabrik von L. Stark, die Säuren herstellte. Die Regierung in Arnsberg befasste sich 1839 und erneut 1852 damit.',
    source({
      mode: 'text',
      question: 'Säurefabrik in Iserlohn: Vergleiche die Schreiben der Regierung von 1839 und 1852. Markiere Befunde über Schäden und Forderungen der Behörde.',
      source: original('Regierung Arnsberg', 'Schreiben an den Landrat über die chemische Fabrik in Iserlohn', 1839, 'März 1839, gekürzt nach German History in Documents and Images'),
      categories: ['Schaden', 'Forderung'],
      segments: [
        { text: '[…] die bei der Fabrikation von Schwefel-Salpeter und Salzsäuren sich entwickelnden und verbreitenden Dämpfe und Dünste [sind] für die Gesundheit der Menschen gefährlich und für die Vegetation der Gewächse nachtheilig […].', category: 'Schaden' },
        { text: '[…] weshalb der Betrieb der gedachten Fabrik nicht ferner zulässig ist.', category: 'Forderung' },
      ],
      second: {
        source: original('Regierung Arnsberg', 'Schreiben an den Fabrikbesitzer', 1852, 'Mai 1852, gekürzt nach German History in Documents and Images'),
        segments: [
          { text: 'Nicht allein, daß die Vegetation der umschließenden Gärten unverkennbar unter der Einwirkung saurer Dämpfe bedeutend gelitten hätte und in ihrer Entwicklung gestört war, […].', category: 'Schaden' },
          { text: '[Es ist unerläßlich, dafür zu sorgen,] daß die sauren Gase und Dämpfe verdichtet und vor Entweichung bewahrt, die unvermeidlich entweichenden aber einer hohen Luftregion zugeführt werden.', category: 'Forderung' },
        ],
      },
      solution: 'Schaden: Gefahr für Gesundheit und Pflanzen, geschädigte Gärten; Forderung: 1839 Ende des Betriebs, 1852 Verdichten und Ableiten',
      explanation: '1839 hält die Behörde den Betrieb für unzulässig, 1852 knüpft sie den Fortbetrieb an Bedingungen. Das frühere Verbot war offenbar nicht durchgesetzt worden.',
    }),
    'iserlohn',
  ],
  [
    'iserlohn-folge',
    'Umweltkonflikte lassen sich an Akten über längere Zeit verfolgen. Eine Anordnung auf dem Papier und ihre Durchführung sind zweierlei.',
    mc(
      'Iserlohn: Schon 1830 wurde die Schließung der Säurefabrik angeordnet, 1839 hieß es erneut, der Betrieb sei unzulässig, 1852 klagte man wieder über Schäden. Welcher Schluss ist am besten begründet?',
      'Die Anordnungen setzten sich lange nicht durch, und Behörde und Betrieb verhandelten weiter.',
      [
        'Die Fabrik hatte 1839 den Betrieb eingestellt und 1852 an gleicher Stelle neu eröffnet.',
        'Die Behörden hielten die Dämpfe inzwischen für unschädlich und duldeten den Betrieb.',
        'Die Gewerbeordnung von 1845 hatte die älteren Verbote störender Betriebe aufgehoben.',
      ],
      'Die Schreiben von 1852 nennen weiter Schäden und stellen Bedingungen. Erst danach sagte der Besitzer die Verlegung zu.',
    ),
    'iserlohn-durchsetzung',
  ],
  [
    'emission',
    'Chemische Betriebe arbeiteten mit Säuren und Salzen und gaben Gase ab. Im 19. Jahrhundert entstanden darüber zahlreiche Nachbarschaftskonflikte.',
    cause(
      'Umweltkonflikt im 19. Jahrhundert: Verbinde Ursache und Wirkung.',
      [
        ['Saure Dämpfe treten aus der Fabrik', 'Pflanzen in den Gärten nehmen Schaden'],
        ['Anwohner beschweren sich bei der Behörde', 'Die Regierung prüft und macht Auflagen'],
        ['Abgase werden durch hohe Schlote geleitet', 'Die Stoffe verteilen sich über weitere Flächen'],
      ],
      'Die Lösung durch hohe Schornsteine verdünnte die Belastung in der Nähe und verschob sie.',
    ),
    'emission',
  ],
  [
    'gemeinde-anteil',
    'Die Statistik teilte Gemeinden nach Einwohnerzahl ein. Großstädte galten ab 100 000 Einwohnern.',
    pie({
      question: 'Deutsches Reich 1871, auf 5 % gerundet: In Gemeinden unter 2 000 Einwohnern lebten 65 %, in Großstädten ab 100 000 rund 5 %, dazwischen 30 %. Stelle die Verteilung dar.',
      categories: ['unter 2 000', 'Großstadt', 'dazwischen'],
      percents: [65, 5, 30],
      snapPercent: 5,
      tolerance: 2,
      solution: '65 %, 5 %, 30 %',
      explanation: '1910 lebten bereits gut 20 % in Großstädten. Das Reich war 1871 noch überwiegend ländlich.',
    }),
    'grossstadt',
  ],
  [
    'dresden',
    'Dresden wuchs als Residenz- und Industriestadt. Auch Eingemeindungen erhöhten die Einwohnerzahl.',
    curve({
      question: 'Einwohner Dresdens (in Tausend, gerundet): 1875 rund 200, 1890 rund 280, 1910 rund 550. Zeichne den Verlauf.',
      xAxis: { min: 1875, max: 1910, step: 5, label: 'Jahr' },
      yAxis: { min: 0, max: 600, step: 100, label: 'Tausend Einwohner' },
      target: { type: 'samples', points: [[1875, 200], [1890, 280], [1910, 550]] },
      tolerance: { abs: 40 },
      solution: '200, 280, 550 Tausend',
      explanation: 'Nach 1890 verlief das Wachstum steiler. Die Kurve sagt nichts über Zuzug und Eingemeindungen im Einzelnen.',
    }),
    'dresden',
  ],
  [
    'quellenarten',
    'Erfahrungen der Industriezeit sind in verschiedenen Quellenarten überliefert. Jede hat eigene Stärken und blinde Flecken.',
    match(
      'Ordne die Quellenarten ihrer besonderen Aussagekraft zu.',
      [
        ['Selbstzeugnis', 'wie jemand selbst sein Erleben deutete'],
        ['Behördenakte', 'wie der Staat ein Problem bearbeitete'],
        ['Statistik', 'Häufigkeiten und Verteilungen im Vergleich'],
        ['Zeitungsanzeige', 'was Anbieter öffentlich bewerben wollten'],
      ],
      'wie spätere Generationen darüber urteilten',
      'Keine Quellenart beantwortet alles. Erst die Verbindung mehrerer trägt ein Urteil.',
    ),
    'quellenarten',
  ],
  [
    'stadtdaten',
    'Einwohnerzahlen zeigen, wie stark eine Stadt wuchs. Über Herkunft und Lebensbedingungen der Menschen braucht man andere Quellen.',
    classify(
      'Dresden hatte 1875 rund 200 000, 1890 rund 280 000 und 1910 rund 550 000 Einwohner. Was zeigen diese Zahlen, was braucht weitere Quellen?',
      ['zeigen sie', 'braucht mehr'],
      [
        ['1910 lebten dort mehr als doppelt so viele Menschen wie 1875', 0],
        ['Der Zuzug vom Land war der wichtigste Grund für das Wachstum', 1],
        ['Nach 1890 wuchs die Zahl schneller als davor', 0],
        ['Die Zugezogenen lebten besser als in ihren Herkunftsorten', 1],
      ],
      'Die Reihe belegt Umfang und Tempo. Ursachen wie Zuzug, Geburten und Eingemeindungen lassen sich daraus nicht trennen.',
    ),
    'stadtdaten',
  ],
  [
    'blickwinkel',
    'Die Klage über Unruhe und Lärm kam häufig aus dem gebildeten Bürgertum. Arbeiter schrieben seltener über ihre Nerven.',
    multi(
      'Welche Einschränkungen hat eine Rede wie die von Wilhelm Erb als Quelle für die Lebenswelt um 1900?',
      ['Sie spricht vor allem aus Sicht gebildeter Schichten', 'Sie verallgemeinert ohne eigene Zahlen über Häufigkeit'],
      ['Sie gibt als Aussage eines Arztes die Häufigkeit der Leiden verlässlich wieder', 'Sie belegt vor allem, wie Fabrikarbeiter Lärm und Schichtdienst erlebten'],
      'Eine Quelle mit Grenzen bleibt nützlich, wenn man die Grenzen nennt.',
    ),
    'blickwinkel',
  ],
  [
    'fortschritt',
    'Zeitgenossen begrüßten Fabriken als Fortschritt und beklagten zugleich ihre Folgen. Beides findet sich nebeneinander.',
    mc(
      'Wie lässt sich erklären, dass Anwohner Schäden beklagten und viele Menschen Fabriken dennoch begrüßten?',
      'Arbeit und Wohlstand standen Belastungen gegenüber, die nicht alle gleich trafen.',
      [
        'Die Schäden waren damals unbekannt, Klagen kamen erst aus späteren Jahrzehnten.',
        'Zustimmung kam von Anwohnern, die Klagen kamen von auswärtigen Besuchern.',
        'Die Behörden ersetzten den Geschädigten die Verluste, sodass Klagen rasch verstummten.',
      ],
      'Interessen und Belastungen waren ungleich verteilt. Darin liegt ein Kern vieler Konflikte.',
    ),
    'fortschritt',
  ],
  [
    'befund-deutung',
    'Zeitgenossen beschrieben den Wandel ihrer Welt mit Zahlen und mit Deutungen. Beides ist als Quelle brauchbar, aber für verschiedene Fragen.',
    classify(
      'Um 1900 über Stadt und Gesundheit: Ordne nach messbarem Befund und nach Deutung, die erst zu begründen wäre.',
      ['Befund', 'Deutung'],
      [
        ['Die Zahl der Großstädte ist seit 1871 gestiegen', 0],
        ['Die Großstadt zerrüttet die Nerven ihrer Bewohner', 1],
        ['In vielen Straßen wohnen mehr Menschen als zuvor', 0],
        ['Unsere Zeit ist ein Zeitalter der Unruhe', 1],
      ],
      'Zählbare Angaben lassen sich an Statistiken prüfen. Deutungen verbinden Beobachtungen mit Ursachen oder Wertungen.',
    ),
    'befund-deutung',
  ],
  [
    'quellentyp',
    'Quellen lassen sich nach Urheber und Zweck unterscheiden. Davon hängt ab, welche Fragen sie beantworten können.',
    idkey({
      mode: 'walk',
      question: 'Angenommen, eine Näherin hält 1890 abends nur für sich fest, wie erschöpft sie nach der Arbeit ist. Bestimme die Quellenart.',
      specimen: 'selbst',
      couplets: [
        {
          id: '1',
          feature: 'Urheber',
          a: { text: 'Eine Behörde hält den Vorgang dienstlich fest', value: 'Behörde', taxon: 'akte' },
          b: { text: 'Eine Privatperson verfasst den Text', value: 'privat', goto: '2' },
        },
        {
          id: '2',
          feature: 'Publikum',
          a: { text: 'Der Text soll gedruckt ein Publikum erreichen', value: 'Öffentlichkeit', taxon: 'presse' },
          b: { text: 'Der Text ist für die verfassende Person bestimmt', value: 'persönlich', taxon: 'selbst' },
        },
      ],
      taxa: [
        { id: 'akte', label: 'Behördenakte' },
        { id: 'presse', label: 'Veröffentlichung' },
        { id: 'selbst', label: 'Selbstzeugnis', description: 'Eine Person hält ihr eigenes Erleben für sich fest.', traits: { Urheber: 'privat', Publikum: 'persönlich' } },
      ],
      solution: 'privat verfasst, für sich bestimmt: Selbstzeugnis',
      explanation: 'Das Selbstzeugnis zeigt, wie eine Person ihre Lage erlebte und deutete. Wie verbreitet diese Erfahrung war, zeigt es nicht.',
    }),
    'quellentyp',
  ],
  [
    'klage-pruefen',
    'Bei Konflikten um Fabriken äußerten sich Betroffene, Betreiber, Behörden und Fachleute. Ihre Interessen waren verschieden.',
    classify(
      'Streit um Abgase einer Fabrik um 1850: Welche Unterlage prüft die Klage unabhängig, welche gibt das Interesse einer Partei wieder?',
      ['unabhängig', 'Parteiinteresse'],
      [
        ['Gutachten eines am Streit unbeteiligten Chemikers', 0],
        ['Erklärung des Besitzers, seine Dämpfe seien unschädlich', 1],
        ['Befund eines Beamten über die Pflanzen nach einer Ortsbesichtigung', 0],
        ['Eingabe eines Nachbarn, der Entschädigung verlangt', 1],
      ],
      'Auch eine Parteiaussage kann zutreffen. Sie gewinnt an Gewicht, wenn unabhängige Prüfungen zum selben Ergebnis kommen.',
    ),
    'klage',
  ],
])

// ---------------------------------------------------------------------------
// 9  Alltag in der Industriegesellschaft
// ---------------------------------------------------------------------------
const ALLTAG = topic('alltag', 'Arbeiterfamilie', [
  [
    'goehre-wohnen',
    'Der Theologe Paul Göhre arbeitete 1890 drei Monate unerkannt in einer Chemnitzer Fabrik. Er veröffentlichte 1891 seine Beobachtungen.',
    source({
      mode: 'text',
      question: 'Paul Göhre, 1891, über Arbeiterwohnungen in Chemnitz: Markiere Beschreibungen der Verhältnisse und Erklärungen ihrer Gründe.',
      source: original('Paul Göhre', 'Drei Monate Fabrikarbeiter und Handwerksbursche', 1891, 'gekürzt nach German History in Documents and Images'),
      categories: ['Beschreibung', 'Erklärung'],
      segments: [
        { text: 'Das Traurige an dem ganzen Wohnungswesen dieser Leute war […] das Mißverhältnis zwischen der Enge der Räume und der Zahl ihrer Bewohner.', category: 'Beschreibung' },
        { text: 'Weitaus die meisten Familien hatten eine Schar Kinder, hatten Schlafleute und Kostgänger.', category: 'Beschreibung' },
        { text: 'Die meisten und größten dieser Übel kamen jedenfalls durch das Schlafstellen- und Kostgängerunwesen.', category: 'Erklärung' },
        { text: 'Aber es ist für sie in den allermeisten Fällen eine wirtschaftliche Notwendigkeit.', category: 'Erklärung' },
      ],
      solution: 'Beschreibung: Enge, Kinder und Kostgänger; Erklärung: Schlafstellenwesen, aus wirtschaftlicher Not',
      explanation: 'Göhre verurteilt das Schlafstellenwesen und erklärt es zugleich aus der Lage der Familien. Sein Urteil und seine Erklärung sind zu trennen.',
    }),
    'goehre',
  ],
  [
    'fabrikordnung-reichweite',
    'Fabrikordnungen sind normative Quellen. Wie streng sie angewandt wurden, zeigen erst andere Zeugnisse.',
    classify(
      'Du untersuchst die Disziplin in einer Fabrik. Was kann die Fabrikordnung selbst belegen, wofür braucht man andere Quellen?',
      ['Ordnung selbst', 'andere Quellen'],
      [
        ['Welche Strafe für Zuspätkommen angedroht ist', 0],
        ['Ob Meister alle Arbeiter gleich streng bestraften', 1],
        ['Ob das Rauchen in der Werkstatt untersagt war', 0],
        ['Wie die Belegschaft auf Lohnabzüge antwortete', 1],
      ],
      'Die Ordnung zeigt den Anspruch des Betriebs. Strafbücher, Erinnerungen oder Berichte über Streiks zeigen die Praxis.',
    ),
    'fabrikordnung',
  ],
  [
    'goehre-methode',
    'Göhre gab sich als Arbeiter aus, um von innen zu berichten. Solche Selbstversuche nennt man teilnehmende Beobachtung.',
    mc(
      'Göhre berichtet als verkleideter Arbeiter nach drei Monaten. Welche Grenze hat sein Bericht?',
      'Er sah eine einzige Fabrik für kurze Zeit und deutete als bürgerlicher Außenstehender.',
      [
        'Er befragte die Arbeiter offen als Theologe, die deshalb vorsichtig geantwortet haben.',
        'Er stützte sich auf amtliche Zahlen, die Stimmungen im Werk nicht erfassen können.',
        'Er schrieb erst Jahrzehnte später aus der Erinnerung und ohne frische Eindrücke.',
      ],
      'Nähe verschafft Einblick, ersetzt aber nicht die Erfahrung der Betroffenen über Jahre.',
    ),
    'goehre',
  ],
  [
    'fischer',
    'Karl Fischer war Arbeiter und schrieb um 1900 seine „Denkwürdigkeiten“. Er berichtet über Rangunterschiede im Werk.',
    source({
      mode: 'evidence',
      question: 'Karl Fischer erinnert sich an ein Werk um 1880: Belege, dass es unter Arbeitern selbst eine Rangordnung gab.',
      source: original('Karl Fischer', 'Denkwürdigkeiten und Erinnerungen eines Arbeiters', 1903, 'gekürzt nach German History in Documents and Images'),
      statement: 'Auch unter Lohnarbeitern gab es Überheblichkeit und Verachtung.',
      segments: [
        { text: 'Wir Former und Tagelöhner waren die verachtetsten Arbeiter auf dem Werke,', evidence: true },
        { text: 'und die Schlosser nebst andern Vornehmgesinnten nannten uns höhnisch „Pottbäcker“.', evidence: true },
        { text: '„Kommt die Steinfabrik vor der mechanischen Werkstatt?“' },
      ],
      solution: 'Verachtung der Former und Tagelöhner, Spottname durch Schlosser',
      explanation: 'Gelernte und Ungelernte unterschieden sich in Ansehen und oft im Lohn.',
    }),
    'fischer',
  ],
  [
    'untermieter',
    'Viele Arbeiterfamilien nahmen Fremde in die Wohnung auf, um die Miete zu bezahlen. Die Formen unterschieden sich nach dem, was geboten wurde.',
    idkey({
      mode: 'walk',
      question: 'Ein junger Arbeiter mietet nur ein Bett in der Wohnung einer Familie; er isst nicht mit und hat keinen eigenen Raum. Bestimme die Wohnform.',
      specimen: 'schlaf',
      couplets: [
        {
          id: '1',
          feature: 'eigener Raum',
          a: { text: 'Die Person hat einen eigenen Raum zur Miete', value: 'eigener Raum', taxon: 'unter' },
          b: { text: 'Die Person hat keinen eigenen Raum', value: 'kein Raum', goto: '2' },
        },
        {
          id: '2',
          feature: 'Verpflegung',
          a: { text: 'Die Person isst bei der Familie mit', value: 'Kost', taxon: 'kost' },
          b: { text: 'Die Person mietet nur die Schlafstelle', value: 'nur Bett', taxon: 'schlaf' },
        },
      ],
      taxa: [
        { id: 'schlaf', label: 'Schlafgänger', description: 'Mietet nur ein Bett, ohne eigenen Raum und ohne Verpflegung.', traits: { 'eigener Raum': 'kein Raum', Verpflegung: 'nur Bett' } },
        { id: 'kost', label: 'Kostgänger' },
        { id: 'unter', label: 'Untermieter' },
      ],
      solution: 'kein eigener Raum, nur Schlafstelle: Schlafgänger',
      explanation: 'Schlafgänger teilten die Wohnung mit der Familie. Das brachte Einnahmen und Enge.',
    }),
    'untermieter',
  ],
  [
    'familie-einkommen',
    'Viele Arbeiterfamilien lebten von mehreren Einnahmen. Die Berufsstatistik erfasste gelegentliche und häusliche Arbeit nur unvollständig.',
    classify(
      'Berufszählung um 1900: Welche Erwerbsarbeit erfasst sie eher, welche entgeht ihr leicht?',
      ['eher erfasst', 'leicht übersehen'],
      [
        ['Eine Arbeiterin ist fest in einer Spinnerei angestellt', 0],
        ['Eine Mutter klebt abends stundenweise Tüten in der Stube', 1],
        ['Ein Schlosser hat eine feste Stelle in einer Maschinenfabrik', 0],
        ['Eine Frau wäscht und kocht gegen Geld für ihre Schlafgänger', 1],
      ],
      'Wer nur gemeldete Hauptberufe zählt, unterschätzt den Beitrag von Frauen und Kindern zum Familieneinkommen.',
    ),
    'familienwirtschaft',
  ],
  [
    'familie-kette',
    'Wenn ein Verdienst wegfiel, musste die Familie andere Wege suchen. Ein Kassensystem für Lohnausfälle gab es nicht für alle.',
    cause(
      'Arbeiterfamilie um 1890: Verbinde jede Lage mit ihrer wahrscheinlichen Folge.',
      [
        ['Der Lohn des Vaters reicht nicht aus', 'Frau und Kinder verdienen mit'],
        ['Die Miete steigt', 'Ein Schlafgänger wird aufgenommen'],
        ['Der Vater verliert seine Arbeit', 'Die Familie gerät in Schulden oder Not'],
      ],
      'Familien fingen Lücken durch Mitverdienst, Untervermietung oder Schulden auf. Solche Auswege hatten Grenzen.',
    ),
    'familienlage',
  ],
  [
    'engel',
    'Ernst Engel leitete statistische Büros in Sachsen und Preußen. Er wertete Haushaltsrechnungen aus, um die Ausgaben von Familien mit ihrem Einkommen zu vergleichen.',
    mc(
      'Ernst Engel stellte 1857 fest: Je höher das Einkommen, desto kleiner der Anteil für Nahrung. Eine Familie gibt 65 % für Nahrung aus. Was lässt sich daraus am ehesten schließen?',
      'Sie hat vermutlich ein niedriges Einkommen und wenig Spielraum für anderes.',
      [
        'Sie hat vermutlich ein hohes Einkommen, weil sie viel und gut essen kann.',
        'Ihr Einkommen lässt sich daran nicht schätzen, weil Essen an Gewohnheiten hängt.',
        'Sie liegt im üblichen Durchschnitt, den man in den meisten Schichten findet.',
      ],
      'Ein hoher Nahrungsanteil gilt als Zeichen geringen Einkommens. Ein einzelner Wert erlaubt nur eine Vermutung.',
    ),
    'engel',
  ],
  [
    'budget',
    'Haushaltsrechnungen verzeichnen Einnahmen und Ausgaben einzelner Familien. Statistiker wie Ernst Engel werteten solche Rechnungen aus.',
    classify(
      'Du hast die Haushaltsrechnung einer Arbeiterfamilie von 1890. Was lässt sich daraus ablesen, was bleibt offen?',
      ['ablesbar', 'bleibt offen'],
      [
        ['Welcher Teil der Ausgaben auf die Nahrung entfällt', 0],
        ['Ob die Familie für Arbeiter im ganzen Reich typisch ist', 1],
        ['Welche Einnahmen neben dem Hauptlohn hinzukommen', 0],
        ['Wie das Essen innerhalb der Familie verteilt wurde', 1],
      ],
      'Eine einzelne Rechnung ist genau, aber nicht repräsentativ. Für Vergleiche braucht man viele Haushalte verschiedener Berufe und Orte.',
    ),
    'budget',
  ],
  [
    'fabrikordnung',
    'Fabrikordnungen wurden lange von der Leitung eines Betriebs erlassen. Die Beschäftigten hatten sie beim Eintritt anzuerkennen.',
    multi(
      'Was bedeutet es, dass die Fabrikordnung allein von der Fabrikleitung stammt?',
      ['Die Beschäftigten hatten kaum Einfluss auf die Regeln', 'Der Betrieb konnte Pflichten und Strafen festlegen'],
      ['Betrieb und Belegschaft hatten die Regeln als gleiche Partner ausgehandelt', 'Der Staat hatte den Wortlaut der Regeln für die Betriebe verfasst'],
      'Ungleiche Gestaltungsmacht war ein Kern des Konflikts um Mitbestimmung.',
    ),
    'fabrikordnung',
  ],
  [
    'begriffe-wohnen',
    'Um 1900 prägten Begriffe wie Mietskaserne und Werkswohnung die Debatte über das Wohnen. Sie bezeichnen sehr verschiedene Wohnlagen und Arbeitsformen.',
    match(
      'Ordne die Begriffe zum Alltag der Arbeiter zu.',
      [
        ['Mietskaserne', 'großes Haus mit vielen kleinen Mietwohnungen'],
        ['Werkswohnung', 'Wohnung, die der Arbeitgeber stellt'],
        ['Trucksystem', 'Lohn teils in Waren statt in Geld'],
        ['Heimarbeit', 'Lohnarbeit in der eigenen Wohnung'],
      ],
      'Wohnung, die mehrere Familien gemeinsam kaufen',
      'Werkswohnungen banden die Beschäftigten an den Betrieb; das Trucksystem wurde in vielen Ländern verboten.',
    ),
    'alltagsbegriffe',
  ],
  [
    'werkswohnung',
    'Unternehmen wie die Firma Krupp bauten Siedlungen für ihre Beschäftigten. Sie wollten damit auch Fachkräfte gewinnen und eine bestimmte Lebensführung fördern.',
    mc(
      'Ein Unternehmen baut günstige Werkswohnungen. Welches Urteil berücksichtigt beide Seiten am besten?',
      'Sie verbesserten das Wohnen, banden die Beschäftigten aber an den Betrieb.',
      [
        'Sie verbesserten das Wohnen und stärkten so die Unabhängigkeit vom Betrieb.',
        'Sie waren ein verdeckter Lohnabzug ohne Vorteil gegenüber privaten Wohnungen.',
        'Sie dienten der Fürsorge und hatten mit der Gewinnung von Fachkräften wenig zu tun.',
      ],
      'Fürsorge und Bindung gehörten zusammen.',
    ),
    'werkswohnung',
  ],
  [
    'selbstzeugnis',
    'Selbstzeugnisse von Arbeitern sind seltener als Berichte über sie. Sie sind oft rückblickend geschrieben.',
    classify(
      'Karl Fischer schreibt um 1900 rückblickend über ein Werk um 1880. Wofür eignet sich seine Erinnerung, wofür braucht man andere Belege?',
      ['dafür geeignet', 'andere Belege'],
      [
        ['Wie Rangunterschiede unter Arbeitern empfunden wurden', 0],
        ['Wie hoch der Durchschnittslohn in der Branche war', 1],
        ['Welche Spottnamen im Werk gebraucht wurden', 0],
        ['An welchem Tag eine Anlage in Betrieb ging', 1],
      ],
      'Selbstzeugnisse erschließen Erleben und Sprache der Betroffenen. Erinnerung wählt aus, und Zahlen oder Daten sind an Akten zu prüfen.',
    ),
    'erinnerung',
  ],
  [
    'frauenarbeit',
    'Viele Frauen aus Arbeiterfamilien verdienten Geld, in Fabriken, in fremden Haushalten oder in der eigenen Wohnung. Die Berufsstatistik erfasste diese Arbeit nur unvollständig.',
    classify(
      'Frauenerwerb um 1900: Beschreibt das Merkmal eher die Heimarbeit oder eher die Fabrikarbeit?',
      ['Heimarbeit', 'Fabrikarbeit'],
      [
        ['Die Arbeit lässt sich neben Kindern verrichten, oft bis in die Nacht', 0],
        ['Die Arbeitszeit ist durch Beginn und Ende der Schicht festgelegt', 1],
        ['Bezahlt wird je Stück, Miete und Licht trägt die Arbeiterin', 0],
        ['Gewerbeaufseher können den Arbeitsraum als Betrieb kontrollieren', 1],
      ],
      'Heimarbeit blieb lange schwerer zu überwachen. Schutzvorschriften griffen zuerst und vor allem in Fabriken.',
    ),
    'frauenarbeit',
  ],
])

// ---------------------------------------------------------------------------
// 10  Ideen: Marx und die Industriegesellschaft
// ---------------------------------------------------------------------------
const IDEEN = topic('ideen', 'Historischer Materialismus', [
  [
    'manifest-proletariat',
    'Das Manifest von 1848 beschreibt die Entstehung des Proletariats mit der modernen Industrie. Es ist eine politische Streitschrift.',
    source({
      mode: 'text',
      question: 'Manifest 1848: Markiere, was über die Lage der Arbeiter gesagt wird, und was als Entwicklung vorausgesagt wird.',
      source: original('Karl Marx und Friedrich Engels', 'Manifest der Kommunistischen Partei', 1848, 'Abschnitt I, gekürzt'),
      categories: ['Lage der Arbeiter', 'Voraussage'],
      segments: [
        { text: 'Diese Arbeiter, die sich stückweis verkaufen müssen, sind eine Ware wie jeder andere Handelsartikel.', category: 'Lage der Arbeiter' },
        { text: 'Arbeitermassen, in der Fabrik zusammengedrängt, werden soldatisch organisiert.', category: 'Lage der Arbeiter' },
        { text: 'Sie produziert vor allem ihren eigenen Totengräber.', category: 'Voraussage' },
        { text: 'Ihr Untergang und der Sieg des Proletariats sind gleich unvermeidlich.', category: 'Voraussage' },
      ],
      solution: 'Lage: Ware, Organisation wie ein Heer; Voraussage: Totengräber, unvermeidlicher Sieg',
      explanation: 'Beschreibung und Prognose stehen nebeneinander. Die Prognose lässt sich nur an der späteren Entwicklung prüfen.',
    }),
    'manifest',
  ],
  [
    'engels-wechselwirkung',
    'Friedrich Engels schrieb 1890 an Joseph Bloch, die Wirtschaft sei nur „in letzter Instanz“ das bestimmende Moment. Er wandte sich gegen eine verengte Lesart der materialistischen Geschichtsauffassung.',
    classify(
      'Zwei Lesarten: Was passt zu einem strengen ökonomischen Determinismus, was zu Engels’ Einschränkung von 1890?',
      ['Determinismus', 'Engels 1890'],
      [
        ['Jede politische Entscheidung folgt unmittelbar aus der Wirtschaftslage', 0],
        ['Rechtsformen und Ideen wirken auf den Verlauf der Kämpfe zurück', 1],
        ['Wer die Wirtschaft kennt, kann den Ausgang jeder Wahl berechnen', 0],
        ['Die Wirtschaft setzt sich durch, bestimmt aber nicht jedes Ereignis', 1],
      ],
      'Engels hält am Vorrang der Ökonomie fest, räumt aber Wechselwirkungen ein. Wie viel Spielraum das lässt, ist bis heute Teil der Debatte.',
    ),
    'engels',
  ],
  [
    'vorwort-sein',
    'Im Vorwort „Zur Kritik der politischen Ökonomie“ fasste Marx 1859 seine Geschichtsauffassung knapp zusammen. Der Text wurde später oft als Kurzfassung seiner Lehre zitiert.',
    source({
      mode: 'evidence',
      question: 'Marx, Vorwort 1859: Belege, dass nach Marx die wirtschaftlichen Verhältnisse das Denken prägen und nicht umgekehrt.',
      source: original('Karl Marx', 'Zur Kritik der politischen Ökonomie, Vorwort', 1859, 'gekürzt'),
      statement: 'Das gesellschaftliche Sein bestimmt das Bewusstsein.',
      segments: [
        { text: 'In der gesellschaftlichen Produktion ihres Lebens gehen die Menschen bestimmte, notwendige, von ihrem Willen unabhängige Verhältnisse ein.' },
        { text: 'Die Produktionsweise des materiellen Lebens bedingt den sozialen, politischen und geistigen Lebensprozeß überhaupt.', evidence: true },
        { text: 'Es ist nicht das Bewußtsein der Menschen, das ihr Sein, sondern umgekehrt ihr gesellschaftliches Sein, das ihr Bewußtsein bestimmt.', evidence: true },
        { text: 'Es tritt dann eine Epoche sozialer Revolution ein.' },
      ],
      solution: 'Produktionsweise bedingt den Lebensprozess; das Sein bestimmt das Bewusstsein',
      explanation: 'Der Satz über die vom Willen unabhängigen Verhältnisse nennt die Voraussetzung, der über die soziale Revolution eine Folge. Die Richtung der Bestimmung sprechen die belegenden Sätze aus.',
    }),
    'vorwort',
  ],
  [
    'marx-weber',
    'Max Weber untersuchte 1904/05, wie eine religiös begründete Lebensführung das Wirtschaften prägen konnte. Er wollte damit eine einseitig materialistische Erklärung nicht einfach umkehren.',
    classify(
      'Marx (1859) und Max Weber (1904/05) zum Verhältnis von Wirtschaft und Ideen: Welche Aussage entspricht welchem Ansatz?',
      ['Marx', 'Weber'],
      [
        ['Wandelt sich die ökonomische Grundlage, so wälzt sich der Überbau um', 0],
        ['Eine asketische Berufsauffassung fördert planmäßiges Wirtschaften', 1],
        ['Die Produktionsweise bedingt das geistige Leben einer Gesellschaft', 0],
        ['Glaubensvorstellungen können ein Verhalten anstoßen, das Wirtschaft verändert', 1],
      ],
      'Marx geht von den wirtschaftlichen Verhältnissen aus, Weber zeigt einen Einfluss religiöser Ideen auf das Wirtschaften. Weber wollte damit keine ausschließlich geistige Erklärung an die Stelle setzen.',
    ),
    'marx-weber',
  ],
  [
    'begriffe',
    'Marx verwendete feste Begriffe für die Bestandteile der Wirtschaftsordnung. Sie sind für seine Erklärung wesentlich.',
    match(
      'Ordne die Begriffe von Marx zu.',
      [
        ['Produktivkräfte', 'Arbeitskraft, Werkzeuge, Maschinen und Wissen'],
        ['Produktionsverhältnisse', 'Beziehungen wie Eigentum an den Produktionsmitteln'],
        ['Basis', 'die ökonomische Struktur der Gesellschaft'],
        ['Überbau', 'Recht, Politik und darauf bezogene Formen'],
      ],
      'die Verteilung der Wähler auf Parteien',
      'Die Begriffe sind Theoriebegriffe. Sie beschreiben ein Modell, keine unmittelbar sichtbaren Gegenstände.',
    ),
    'begriffe',
  ],
  [
    'prognose-pruefen',
    'Eine Voraussage lässt sich erst prüfen, wenn klar ist, was bis wann eintreten soll. Sonst kann man ihr jede Entwicklung zurechnen.',
    classify(
      'Die Voraussage „Die Arbeiter werden verelenden“ soll geprüft werden: Was macht sie prüfbar, was trägt dazu nicht bei?',
      ['macht prüfbar', 'trägt nicht bei'],
      [
        ['Festlegen, ob Reallohn oder Anteil am Einkommen gemeint ist', 0],
        ['Feststellen, wie überzeugt ihre Anhänger von ihr waren', 1],
        ['Festlegen, bis zu welchem Zeitpunkt sie eintreten soll', 0],
        ['Klären, ob ihr Verfasser selbst Arbeiter gewesen ist', 1],
      ],
      'Maß und Zeitraum entscheiden, welche Daten zählen. Überzeugung und Herkunft sagen nichts darüber, ob die Voraussage zutraf.',
    ),
    'prognose-pruefen',
  ],
  [
    'prognose-vs',
    'Marx und Engels erwarteten die Konzentration der Betriebe, wiederkehrende Krisen und eine Zuspitzung zwischen zwei Klassen. Die Entwicklung bis 1914 lässt sich daran messen.',
    classify(
      'Marx’ Erwartungen und das Kaiserreich: Welche Entwicklung bis 1914 passt dazu, welche spricht dagegen?',
      ['passt dazu', 'spricht dagegen'],
      [
        ['Großbetriebe gewinnen in vielen Branchen an Gewicht', 0],
        ['Die Mittelschichten wandeln sich, statt zu verschwinden', 1],
        ['Nach 1873 folgt auf den Boom eine lange Wirtschaftskrise', 0],
        ['Die Reallöhne vieler Arbeiter steigen über Jahrzehnte', 1],
      ],
      'Teile der Erwartung trafen zu, andere nicht. Darüber stritt um 1900 auch die Sozialdemokratie selbst.',
    ),
    'prognose',
  ],
  [
    'aussage-schluessel',
    'Texte über die Gesellschaft mischen verschiedene Absichten. Man erkennt sie an Sprache und Zweck.',
    idkey({
      mode: 'walk',
      question: 'Ein Satz lautet: „Die bürgerliche Produktionsweise wird an ihren eigenen Widersprüchen zugrunde gehen.“ Bestimme den Aussagetyp.',
      specimen: 'prognose',
      couplets: [
        {
          id: '1',
          feature: 'Aufforderung',
          a: { text: 'Der Satz ruft zu einer Handlung auf', value: 'Aufruf', taxon: 'forderung' },
          b: { text: 'Der Satz ruft zu keiner Handlung auf', value: 'kein Aufruf', goto: '2' },
        },
        {
          id: '2',
          feature: 'Zeitbezug',
          a: { text: 'Er behauptet etwas über Künftiges', value: 'Zukunft', taxon: 'prognose' },
          b: { text: 'Er behauptet etwas über Vorhandenes oder Vergangenes', value: 'Gegenwart', taxon: 'befund' },
        },
      ],
      taxa: [
        { id: 'prognose', label: 'Voraussage', description: 'Sagt etwas Künftiges an, ohne zum Handeln aufzurufen.', traits: { Aufforderung: 'kein Aufruf', Zeitbezug: 'Zukunft' } },
        { id: 'forderung', label: 'Forderung' },
        { id: 'befund', label: 'Befund' },
      ],
      solution: 'kein Aufruf, Zukunft: Voraussage',
      explanation: 'Auch ein bestimmt klingender Satz über die Zukunft bleibt eine Voraussage.',
    }),
    'typen',
  ],
  [
    'werke',
    'Marx’ Analyse wurde in der Arbeiterbewegung aufgenommen und später auch aus den eigenen Reihen überprüft. Die Sozialdemokratie stritt um 1900 darüber, wie viel davon noch gelte.',
    timeline({
      mode: 'place',
      axis: { min: 1860, max: 1905, tickStep: 15, step: 1 },
      question: 'Von der Theorie zur Kontroverse: Ziehe die Stationen auf den Zeitstrahl.',
      events: [
        { label: '„Das Kapital“, Band 1', year: 1867, tolerance: 2 },
        { label: 'Erfurter Programm', year: 1891, tolerance: 2 },
        { label: 'Bernsteins Kritik', year: 1899, tolerance: 2 },
      ],
      solution: '„Kapital“ 1867, Erfurter Programm 1891, Bernsteins Kritik 1899',
      explanation: 'Das Erfurter Programm übernahm in seinem Theorieteil Grundgedanken von Marx. Eduard Bernstein stellte 1899 mehrere davon in Frage.',
    }),
    'werke',
  ],
  [
    'materialismus',
    'Eine starke Lesart der materialistischen Geschichtsauffassung heißt Determinismus. Nach ihr bestimmt die Wirtschaft alles Weitere eindeutig.',
    mc(
      'Friedrich Engels erklärte 1890, die Wirtschaft sei nur „in letzter Instanz“ entscheidend. Wogegen richtet sich diese Einschränkung?',
      'Gegen die Deutung, aus der Wirtschaft lasse sich jedes Ereignis unmittelbar ableiten.',
      [
        'Gegen die Ansicht, die Wirtschaft sei einer von vielen gleichrangigen Faktoren.',
        'Gegen die Forderung, die Eigentumsverhältnisse durch politischen Kampf zu ändern.',
        'Gegen den Gedanken, dass Klassenkämpfe die bisherige Geschichte geprägt hätten.',
      ],
      'Engels wollte die Wechselwirkung mit Politik, Recht und Ideen betonen, ohne den Vorrang der Ökonomie aufzugeben.',
    ),
    'engels',
  ],
  [
    'klassenkampf',
    'Marx und Engels deuteten die bisherige Geschichte als Abfolge von Klassenkämpfen und sahen in ihrer Zeit zwei große Klassen einander gegenüberstehen. Eine solche Deutung wählt aus.',
    mc(
      'Welcher Befund aus dem Kaiserreich lässt sich mit dem Modell zweier gegnerischer Klassen am schwersten erklären?',
      'Viele katholische Arbeiter wählten das Zentrum, gemeinsam mit Bauern und Bürgern.',
      [
        'Die Zahl der Lohnarbeiter in großen Betrieben nahm über Jahrzehnte stark zu.',
        'Arbeiter und Unternehmer stritten in Streiks um Löhne und um die Arbeitszeit.',
        'Große Unternehmen schlossen sich zu Verbänden gegen die Gewerkschaften zusammen.',
      ],
      'Konfession verband hier Menschen verschiedener wirtschaftlicher Lage. Solche Bindungen erklärt ein reines Klassenmodell nur schwer.',
    ),
    'klassenkampf',
  ],
  [
    'ueberbau-beispiele',
    'Nach Marx erhebt sich auf der ökonomischen Basis ein juristischer und politischer Überbau. Eine Theorie prüft man an Fällen, die ihr Schwierigkeiten machen.',
    mc(
      'Welcher Befund würde Marx’ Annahme, die ökonomische Basis präge den politischen Überbau, am stärksten herausfordern?',
      'Zwei Länder mit ähnlicher Wirtschaftsordnung entwickeln sehr verschiedene Staatsformen.',
      [
        'Ein Land ändert nach der Industrialisierung sein Eigentums- und Gewerberecht.',
        'Parteien streiten im Parlament offen über die Verteilung von Löhnen und Gewinnen.',
        'Mit dem Bau der Eisenbahnen entstehen neue Gesetze für Aktiengesellschaften.',
      ],
      'Die übrigen Fälle zeigen Recht und Politik, die auf wirtschaftlichen Wandel antworten. Große Unterschiede bei ähnlicher Basis verlangen nach weiteren Ursachen.',
    ),
    'basis',
  ],
  [
    'marx-urteil',
    'Theorien lassen sich sachlich prüfen und politisch bewerten. Beides sollte getrennt werden.',
    mc(
      'Welche Aussage über die Theorie von Marx ist ein Sachurteil, das an Befunden geprüft werden kann?',
      'Die Reallöhne im Kaiserreich entwickelten sich anders, als eine Verelendung erwarten ließ.',
      [
        'Eine Gesellschaft ohne Privateigentum an Fabriken wäre gerechter als die bestehende.',
        'Lohnarbeit ist ungerecht, weil Arbeitende den Ertrag ihrer Arbeit nicht erhalten.',
        'Eine Revolution wäre die angemessene Antwort auf die große soziale Ungleichheit.',
      ],
      'Die Entwicklung der Reallöhne lässt sich mit Daten prüfen. Ob Eigentum, Lohnarbeit oder Revolution gerecht oder angemessen sind, hängt von Wertmaßstäben ab.',
    ),
    'sachurteil',
  ],
  [
    'ursache-kette',
    'Marx erklärte große Umbrüche aus Widersprüchen zwischen wachsenden Fähigkeiten und bestehenden Eigentumsordnungen. Er beschreibt diesen Zusammenhang 1859 in wenigen, dichten Sätzen.',
    cause(
      'Marx, 1859: Verbinde jeden Schritt seines Erklärungsmodells mit dem folgenden.',
      [
        ['Die Produktivkräfte entwickeln sich weiter', 'Sie geraten in Widerspruch zu den Verhältnissen'],
        ['Die Verhältnisse werden zu Fesseln', 'Es beginnt eine Epoche sozialer Revolution'],
        ['Die ökonomische Grundlage verändert sich', 'Der Überbau wandelt sich langsamer oder rascher'],
      ],
      'Das Modell beschreibt eine Dynamik. Es nennt keinen Zeitpunkt.',
    ),
    'dynamik',
  ],
])

export const GESCHICHTE_OS_LK11_LB2A_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk11-lb2-vorindustriell-merkmale': VORINDUSTRIELL,
  'ge-lk11-lb2-strukturen': STRUKTUREN,
  'ge-lk11-lb2-fallstudie-1': ENGLAND,
  'ge-lk11-lb2-industriegesellschaft__neu': GESELLSCHAFT,
  'ge-lk11-lb2-industrialisierung__neu': GLOBAL,
  'ge-lk11-lb2-folgen__neu': FOLGEN,
  'ge-lk11-lb2-wirtschaft': WIRTSCHAFT,
  'ge-lk11-lb2-quellen': QUELLEN,
  'ge-lk11-lb2-alltag': ALLTAG,
  'ge-lk11-lb2-ideen': IDEEN,
}
