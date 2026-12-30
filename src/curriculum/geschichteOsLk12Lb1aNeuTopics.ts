/**
 * Geschichte Oberstufe, Leistungskurs 12, LB1 „Herausforderung Frieden“, Teil 1 (Paket OS P11):
 * Neu-Kopien zu den Themen mit eigener Bank (Überblick, Kriegsursachen, Institutionen) und Füllung von A3.1 bis A3.8.
 * Die Originale bleiben unverändert.
 * Übersetzungen (kind 'translation') sind eigene Übertragungen aus gemeinfreien Vorlagen, die Fundstelle steht in `reference`.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os11.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, multiSelectTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsame Fakt-ID] */
type Item = [key: string, wissen: string, build: Build, fact?: string]

const fw = (text: string, page: string) =>
  bioFw(text, `Wikipedia: ${page}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`)

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:lk:os11:${name}:${key}`
    return {
      ...build(rng),
      dedupeKey,
      contentIds: [dedupeKey, `ge:lk:os11:fakt:${name}-${fact ?? key}`],
      fachwissen: fw(wissen, page),
    }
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

/** Selbst geschriebener Text von 2026. */
/** German wording of a text whose binding version is (also) in another language: never `original`. */
const germanVersion = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'translation' as const,
})

const invented = (title: string) => ({
  author: 'TaskTrophy',
  title: `${title} (erfunden)`,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

// ---------------------------------------------------------------------------
// A3.1  1792: Revolution gegen monarchisches Prinzip
// ---------------------------------------------------------------------------
const IDEEN = topic('ideen', 'Erster Koalitionskrieg', [
  [
    'pillnitz-manifest',
    'Zwischen der Erklärung von Pillnitz (August 1791) und dem Manifest des Herzogs von Braunschweig (Juli 1792) lag der Kriegsbeginn. Beide Texte gehen auf die Höfe in Wien und Berlin bzw. deren Heerführer zurück.',
    source({
      mode: 'text',
      question: 'Vergleiche die Pillnitzer Erklärung von 1791 mit dem Manifest von 1792: Welche Sätze machen ein Eingreifen von einer Bedingung abhängig, welche drohen mit Gewalt?',
      source: germanVersion('Leopold II. und Friedrich Wilhelm II.', 'Erklärung von Pillnitz, 27. August 1791', 1791, 'nach: Historisch-politisches Magazin, Bd. 10, S. 357'),
      categories: ['Bedingung', 'Drohung'],
      segments: [
        { text: '[…] so erklären sie vereint, daß sie die Lage in welcher der König von Frankreich sich jetzt befindet, als einen Gegenstand eines gemeinschaftlichen Interesse für alle europäische Souverains betrachten.' },
        { text: 'Sie hoffen, daß dieß Interesse von den Mächten wird anerkannt werden, deren Beystand man auffodert […]' },
        { text: 'Alsdann und in diesem Falle sind besagte Ihre Majestäten […] entschlossen, in wechselseitiger Uebereinstimmung, mit der nöthigen Macht schnell zu agiren […]', category: 'Bedingung' },
      ],
      second: {
        source: translated('Karl Wilhelm Ferdinand von Braunschweig', 'Manifest an die Einwohner Frankreichs, 25. Juli 1792', 1792, 'französischer Text nach Jomini, Histoire critique, Bd. 2, 1820'),
        segments: [
          { text: 'Die beiden verbündeten Höfe verfolgen kein anderes Ziel als das Glück Frankreichs, ohne sich durch Eroberungen bereichern zu wollen.' },
          { text: 'Nationalgardisten, die gegen die verbündeten Truppen gekämpft haben und mit der Waffe ergriffen werden, werden als Rebellen bestraft.', category: 'Drohung' },
          { text: 'Wird den Tuilerien Gewalt angetan, so werden die Majestäten eine beispielhafte Rache nehmen und Paris der militärischen Vollstreckung preisgeben.', category: 'Drohung' },
        ],
      },
      solution: 'Pillnitz: Eingreifen nur „in diesem Falle“, also bei Mitwirkung der anderen Mächte; Manifest: Strafen gegen Kämpfende und Drohung gegen Paris',
      explanation: '1791 konnte die Erklärung folgenlos bleiben, weil sie an die Beteiligung weiterer Mächte gebunden war. 1792 drohte das Manifest der Hauptstadt offen; in Paris verschärfte es die Stimmung gegen den König.',
    }),
    'manifeste',
  ],
  [
    'verzicht-fraternite',
    'Die französische Verfassung von 1791 enthielt eine außenpolitische Selbstbindung. Der Nationalkonvent beschloss im November 1792 ein weiteres Grundsatzdekret.',
    source({
      mode: 'text',
      question: 'Vergleiche Frankreichs Verfassung von 1791 mit dem Dekret des Konvents vom November 1792: Welche Sätze begrenzen den Einsatz von Gewalt, welche kündigen ein Handeln über die eigenen Grenzen hinaus an?',
      source: translated('Nationalversammlung', 'Verfassung vom 3. September 1791, Titel VI', 1791, 'französischer Text der Verfassung von 1791'),
      categories: ['begrenzt Gewalt', 'greift aus'],
      segments: [
        { text: 'Die französische Nation verzichtet darauf, irgendeinen Krieg in der Absicht zu führen, Eroberungen zu machen.', category: 'begrenzt Gewalt' },
        { text: 'Sie wird ihre Streitkräfte niemals gegen die Freiheit irgendeines Volkes einsetzen.', category: 'begrenzt Gewalt' },
        { text: 'Die in Frankreich lebenden Ausländer unterliegen denselben Straf- und Polizeigesetzen wie die Franzosen.' },
      ],
      second: {
        source: translated('Nationalkonvent', 'Dekret vom 19. November 1792', 1792, 'Archives parlementaires, Bd. 53, S. 473 f.'),
        segments: [
          { text: 'Der Nationalkonvent erklärt im Namen der französischen Nation, dass er allen Völkern, die ihre Freiheit wiedererlangen wollen, Brüderlichkeit und Hilfe gewähren wird,', category: 'greift aus' },
          { text: 'und er beauftragt die vollziehende Gewalt, den Generälen die nötigen Befehle zu erteilen, um diesen Völkern Hilfe zu bringen […]', category: 'greift aus' },
        ],
      },
      solution: 'Verfassung: Verzicht auf Eroberungskrieg und auf Gewalt gegen die Freiheit der Völker; Dekret: Hilfe für Völker im Ausland mit militärischen Befehlen',
      explanation: 'Aus dem Verzicht auf Eroberung wurde kein Widerruf, sondern eine neue Begründung: Krieg als Hilfe zur Freiheit. Für die Nachbarfürsten war das eine Kampfansage an ihre Herrschaft.',
    }),
    'fraternite',
  ],
  [
    'zeitstrahl',
    'Vom Treffen der Monarchen in Sachsen bis zum allgemeinen Aufgebot in Frankreich vergingen zwei Jahre. In dieser Zeit wurde aus einer Drohung ein Krieg mehrerer Mächte.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Eskalation zwischen 1791 und 1793 auf den Zeitstrahl (Monat und Jahr).',
      axis: { unit: 'date', min: '1791-06-01', max: '1793-10-01', step: 'month' },
      events: [
        { label: 'Erklärung von Pillnitz', date: '1791-08-01', tolerance: 2 },
        { label: 'Frankreich erklärt Österreich Krieg', date: '1792-04-01', tolerance: 2 },
        { label: 'Kanonade von Valmy', date: '1792-09-01', tolerance: 2 },
        { label: 'Allgemeines Aufgebot', date: '1793-08-01', tolerance: 3 },
      ],
      solution: 'August 1791, April 1792, September 1792, August 1793',
      explanation: 'Zwischen Pillnitz und der Kriegserklärung liegen acht Monate. Nach Valmy war der Krieg nicht beendet, er weitete sich 1793 zum Koalitionskrieg aus.',
    }),
  ],
  [
    'route',
    'Der Konflikt wanderte zwischen Höfen, Hauptstadt und Kriegsschauplätzen. Die Orte stehen für Stationen von 1791 bis zum Herbst 1792.',
    map({
      mode: 'route',
      map: 'mitteleuropa',
      names: true,
      question: 'In welcher Reihenfolge wurden diese Orte 1791/1792 für den Konflikt bedeutsam? Zu ordnen sind: Kanonade gegen die Preußen, französische Einnahme einer Festung am Rhein, Fürstenerklärung, Braunschweigs Manifest, französische Kriegserklärung.',
      places: [
        { id: 'pillnitz', name: 'Pillnitz', lon: 13.87, lat: 51.01 },
        'paris',
        { id: 'koblenz', name: 'Koblenz', lon: 7.6, lat: 50.36 },
        { id: 'valmy', name: 'Valmy', lon: 4.77, lat: 49.08 },
        { id: 'mainz-ort', name: 'Mainz', lon: 8.27, lat: 50.0 },
      ],
      route: ['pillnitz', 'paris', 'koblenz', 'valmy', 'mainz-ort'],
      solution: 'Pillnitz (August 1791), Paris (April 1792), Koblenz (Juli 1792), Valmy (September 1792), Mainz (Oktober 1792)',
      explanation: 'Das Manifest wurde im Hauptquartier bei Koblenz erlassen. Nach Valmy gingen die französischen Heere zum Angriff über und besetzten Mainz.',
    }),
  ],
  [
    'motive',
    'Im Winter 1791/92 wollten in Frankreich sehr verschiedene Kräfte den Krieg, aus gegensätzlichen Gründen. Andere warnten vor ihm.',
    classify(
      'Frankreich 1791/92: Wessen Kalkül beschreibt die Aussage?',
      ['Brissot/Girondisten', 'Königshof', 'Robespierre'],
      [
        ['Ein Krieg soll Verräter entlarven und die Freiheit nach außen tragen', 0],
        ['Eine Niederlage Frankreichs könnte die alte Stellung des Monarchen wiederherstellen', 1],
        ['Fremde Völker werden bewaffnete Freiheitsbringer nicht willkommen heißen', 2],
        ['Ein Krieg stärkt Generäle und Regierung und gefährdet die Freiheit im Innern', 2],
      ],
      'Dass gegensätzliche Lager denselben Krieg begrüßten, machte ihn politisch leicht durchsetzbar. Robespierre blieb mit seiner Warnung zunächst in der Minderheit.',
    ),
    'motive',
  ],
  [
    'kriegsrecht-verfassung',
    'Die Verfassung von 1791 verteilte die Entscheidung über Krieg auf zwei Stellen. Sie unterschied sich damit von den Monarchien in Wien und Berlin, wo der Herrscher allein entschied.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen der französischen Verfassung von 1791 zeigen, dass der König Krieg nicht allein beschließen oder fortsetzen kann?',
      source: translated('Nationalversammlung', 'Verfassung vom 3. September 1791, Titel III, Kap. III', 1791, 'französischer Text der Verfassung von 1791'),
      statement: 'Das Parlament hat in Kriegsfragen ein entscheidendes Wort.',
      segments: [
        { text: 'Der Krieg kann nur durch ein Dekret der gesetzgebenden Körperschaft beschlossen werden, das auf förmlichen und notwendigen Vorschlag des Königs ergeht und von ihm bestätigt wird.', evidence: true },
        { text: 'Bei drohenden oder begonnenen Feindseligkeiten benachrichtigt der König unverzüglich die gesetzgebende Körperschaft und gibt die Gründe an.' },
        { text: 'Beschließt die gesetzgebende Körperschaft, dass kein Krieg geführt werden darf, so ergreift der König sofort Maßnahmen, um alle Feindseligkeiten zu beenden oder zu verhindern.', evidence: true },
        { text: 'Während der gesamten Dauer des Krieges kann die gesetzgebende Körperschaft den König auffordern, über den Frieden zu verhandeln, und der König ist verpflichtet, dem nachzukommen.', evidence: true },
      ],
      solution: 'Beschluss nur durch Dekret der Körperschaft; Ende der Feindseligkeiten auf ihren Beschluss; Pflicht zu Friedensverhandlungen auf ihr Verlangen',
      explanation: 'Der König behielt das Vorschlagsrecht, ohne ihn gab es keine Kriegserklärung. Im April 1792 schlug Ludwig XVI. den Krieg selbst vor.',
    }),
  ],
  [
    'ursachen-folgen',
    'Jeder Schritt der Jahre 1792 und 1793 verschob die Voraussetzungen des nächsten. Innenpolitik und Krieg wirkten aufeinander.',
    cause(
      'Verbinde jedes Ereignis des Jahres 1792 oder 1793 mit seiner Folge.',
      [
        ['Braunschweigs Drohung gegen Paris', 'Der König gilt vielen als Verbündeter des Feindes; im August werden die Tuilerien gestürmt'],
        ['Rückzug der Preußen nach der Kanonade von Valmy', 'Französische Heere gehen zum Vormarsch an Rhein und in die Niederlande über'],
        ['Hinrichtung Ludwigs XVI. und Ausgreifen an die Scheldemündung', 'Die Koalition erweitert sich um Großbritannien und die Niederlande'],
        ['Niederlagen und innere Aufstände 1793', 'Der Konvent ruft die gesamte Bevölkerung für den Krieg auf'],
      ],
      'Die Kette zeigt, warum sich der begrenzte Krieg von 1792 zu einem Kampf um die politische Ordnung Europas ausweitete.',
    ),
    'kette',
  ],
  [
    'levee-quelle',
    'Am 23. August 1793 beschloss der Nationalkonvent ein Aufgebot der Bevölkerung. Der Text verteilt Aufgaben auf verschiedene Gruppen.',
    source({
      mode: 'text',
      question: 'Analysiere das Aufgebot von 1793: Welche Sätze weisen Menschen dem Kampf zu, welche der Versorgung oder der Stimmung?',
      source: translated('Nationalkonvent', 'Dekret über das Aufgebot, 23. August 1793, Art. 1', 1793, 'nach der englischen Übertragung bei J. H. Stewart, A Documentary Survey of the French Revolution, 1951'),
      categories: ['Kampf', 'Versorgung', 'Stimmung'],
      segments: [
        { text: 'Bis die Feinde vom Gebiet der Republik vertrieben sind, stehen alle Franzosen ständig für den Dienst in den Armeen bereit.' },
        { text: 'Die jungen Männer ziehen in den Kampf.', category: 'Kampf' },
        { text: 'Die verheirateten Männer schmieden Waffen und befördern Lebensmittel.', category: 'Versorgung' },
        { text: 'Die Frauen nähen Zelte und Kleider und dienen in den Spitälern.', category: 'Versorgung' },
        { text: 'Die Kinder zupfen Verbandszeug aus alter Wäsche.', category: 'Versorgung' },
        { text: 'Die Alten begeben sich auf die Plätze, um den Mut der Krieger anzufachen und den Hass auf die Könige zu predigen […]', category: 'Stimmung' },
      ],
      solution: 'Kampf: junge Männer; Versorgung: Verheiratete, Frauen, Kinder; Stimmung: die Alten',
      explanation: 'Der Krieg wurde zur Sache der ganzen Nation. Das unterschied ihn von den Kabinettskriegen, die mit begrenzten Berufsheeren geführt wurden.',
    }),
    'levee',
  ],
  [
    'blickwinkel',
    'Dieselben Vorgänge von 1792 sahen die Beteiligten sehr verschieden. Die Aussagen sind sinngemäß aus den Positionen der Zeit gebildet.',
    classify(
      'Krieg 1792: Aus wessen Sicht wird gesprochen, aus der Sicht der verbündeten Höfe oder der französischen Revolutionäre?',
      ['verbündete Höfe', 'Revolutionäre'],
      [
        ['Eine Faction hat die rechtmäßige Gewalt an sich gerissen', 0],
        ['Die Rechte deutscher Fürsten im Elsass sind verletzt worden', 0],
        ['Tyrannen verbünden sich gegen ein freies Volk', 1],
        ['Die Völker werden den Befreiern die Hand reichen', 1],
        ['Ruhe in Europa gibt es erst, wenn der König wieder frei regiert', 0],
      ],
      'Beide Seiten begründeten den Krieg als Verteidigung. Deshalb reicht die Frage, wer zuerst erklärte, für ein Urteil über die Verantwortung nicht aus.',
    ),
    'sichten',
  ],
  [
    'verantwortung',
    'Frankreich erklärte am 20. April 1792 den Krieg. Vorher hatten Österreich und Preußen ein Bündnis geschlossen, und die Pillnitzer Erklärung stand im Raum.',
    mc(
      'Zu 1792 ist belegt: Österreich und Preußen verbünden sich und stellen Forderungen, die Girondisten drängen zum Losschlagen, Frankreich erklärt den Krieg. Welche Bewertung der Verantwortung trägt?',
      'Die Erklärung kam aus Paris, die Zuspitzung davor hatten aber beide Seiten betrieben.',
      [
        'Die Höfe hatten zwar Forderungen gestellt, doch verantwortlich ist, wer den Krieg erklärt.',
        'Paris erklärte zwar den Krieg, antwortete damit aber auf einen 1791 begonnenen Angriff.',
        'Die Höfe drohten zwar, doch erst die Girondisten schufen den Gegensatz zu Frankreich.',
      ],
      'Kriegserklärung und Kriegsursache sind nicht dasselbe. Ein Urteil muss Handlungen beider Seiten wägen.',
    ),
    'verantwortung',
  ],
  [
    'blanning',
    'Der Historiker T. C. W. Blanning untersuchte 1986 die Ursprünge der Revolutionskriege. Er fragt auch nach Entscheidungen und Fehleinschätzungen außerhalb Frankreichs.',
    mc(
      'Blanning (1986) rückt den Ursprung der Revolutionskriege bis in die osteuropäische Krise von 1787 zurück. Was bedeutet das für die Deutung „Die Revolution brachte den Krieg“?',
      'Sie greift zu kurz, weil Konflikte zwischen den Mächten schon vor 1789 liefen.',
      [
        'Sie bleibt gültig, denn die ältere Krise betraf Westeuropa und die Revolution nicht.',
        'Sie wird bestätigt, weil erst die Ideen von 1789 die Mächte zu Gegnern machten.',
        'Sie ist damit widerlegt, denn die Revolution spielte für die Kriege keine Rolle.',
      ],
      'Eine längere Vorgeschichte relativiert die Revolution als alleinige Ursache, ohne ihre Bedeutung zu bestreiten.',
    ),
    'forschung',
  ],
  [
    'begriffe',
    'In den Auseinandersetzungen der Jahre 1791 bis 1793 standen sich zwei Begründungen von Herrschaft gegenüber. Die Begriffe dafür sind bis heute Fachwortschatz.',
    match(
      'Ordne den Begriffen aus dem Konflikt um 1792 ihre Bedeutung zu.',
      [
        ['monarchisches Prinzip', 'Die Herrschaft geht vom Fürsten aus, nicht vom Willen des Volkes'],
        ['Volkssouveränität', 'Die höchste Gewalt liegt bei der Nation'],
        ['Kabinettskrieg', 'Begrenzter Krieg der Höfe um Gebiete mit Berufsheeren'],
        ['Koalition', 'Zeitweiliges Bündnis mehrerer Staaten gegen einen Gegner'],
      ],
      'Dauerhafte Neutralität eines Staates durch Vertrag',
      'Am Gegensatz von monarchischem Prinzip und Volkssouveränität erklärt sich, warum der Krieg als Kampf zweier Ordnungen gedeutet wurde.',
    ),
  ],
  [
    'robespierre',
    'Im Winter 1791/92 stritten die Jakobiner in Paris darüber, ob Frankreich Krieg beginnen solle. Robespierre sprach gegen die Kriegspartei um Brissot.',
    source({
      mode: 'text',
      question: 'Analysiere Robespierres Rede gegen den Krieg vom Januar 1792: Welche Sätze bezweifeln, dass fremde Völker die Revolution annehmen, welche verlangen Vorrang für die Lage in Frankreich?',
      source: translated('Maximilien Robespierre', 'Rede im Jakobinerklub, 2. Januar 1792', 1792, 'französischer Text nach Discours par Maximilien Robespierre, Project Gutenberg'),
      categories: ['Zweifel am Export', 'Vorrang im Innern'],
      segments: [
        { text: 'Die überspannteste Idee, die im Kopf eines Politikers entstehen kann, ist zu glauben, es genüge, dass ein Volk mit Waffengewalt bei einem fremden Volk eindringt, damit dieses seine Gesetze und seine Verfassung annimmt.', category: 'Zweifel am Export' },
        { text: 'Niemand liebt die bewaffneten Missionare; und der erste Rat, den Natur und Klugheit geben, ist, sie als Feinde zurückzuschlagen.', category: 'Zweifel am Export' },
        { text: 'Bevor sich die Wirkungen unserer Revolution bei den fremden Nationen bemerkbar machen, muss sie gefestigt sein.', category: 'Vorrang im Innern' },
        { text: 'Ihnen die Freiheit geben wollen, bevor wir sie selbst erobert haben, heißt zugleich unsere Knechtschaft und die der ganzen Welt sichern […]', category: 'Vorrang im Innern' },
      ],
      solution: 'Zweifel am Export: Eindringen bewirkt keine Annahme, bewaffnete Missionare werden abgewehrt; Vorrang im Innern: erst festigen und selbst erobern',
      explanation: 'Robespierre bestritt nicht die Ziele der Revolution, sondern den Weg über den Krieg. Er blieb 1792 mit dieser Warnung in der Minderheit.',
    }),
    'robespierre',
  ],
  [
    'ideologie-oder-macht',
    'Der Krieg wurde von beiden Seiten mit Grundsätzen begründet. Ob Grundsätze allein das Handeln erklären, zeigt erst der Blick auf die Entscheidungen bis 1795.',
    multi(
      'Welche Befunde sprechen gegen die Deutung, der Krieg von 1792 bis 1795 sei allein ein Kampf der Ideen gewesen? Wähle alle zutreffenden.',
      [
        'Preußen wandte sich zeitweise stärker Polen zu als dem Krieg im Westen.',
        'Preußen schloss 1795 in Basel einen Sonderfrieden mit der Republik.',
        'Großbritannien sah seine Interessen an der Scheldemündung bedroht.',
      ],
      [
        'Die Revolutionäre beriefen sich auf Freiheit und Gleichheit der Menschen.',
        'Die Höfe erklärten die Befreiung Ludwigs XVI. zu ihrem Ziel.',
      ],
      'Ideen begründeten den Konflikt, doch Gebiets- und Sicherheitsinteressen bestimmten Bündnisse mit. Die zwei übrigen Sätze stützen gerade die Ideendeutung.',
    ),
    'interessen',
  ],
  [
    'frieden-basel',
    'Im April 1795 schlossen Preußen und die Französische Republik in Basel Frieden. Österreich und Großbritannien führten den Krieg weiter.',
    mc(
      'Was zeigt der Basler Frieden von 1795 zwischen Preußen und der Französischen Republik für die Friedensfrage?',
      'Eine Monarchie konnte die Republik aus eigenem Interesse als Vertragspartner anerkennen.',
      [
        'Preußen schloss den Vertrag, weil es inzwischen selbst die Volkssouveränität anerkannte.',
        'Der Vertrag beendete den Krieg zwischen Frankreich und allen Koalitionsmächten.',
        'Die Republik gab damit ihre Kriegsziele auf und kehrte hinter die Grenzen von 1789 zurück.',
      ],
      'Der Sonderfrieden zeigt, dass Prinzipiengegensätze Verhandlungen nicht ausschlossen, wenn Interessen es nahelegten. Allgemeiner Frieden war das noch nicht.',
    ),
    'basel',
  ],
  [
    'schritte-bruch',
    'Die Kriegsziele Frankreichs änderten sich während der Jahre 1792 und 1793. Anfangs stand die Abwehr im Vordergrund.',
    sort(
      'Frankreich 1791 bis 1793: Ordne die Haltung zum Krieg nach der Zeit (früheste zuerst).',
      [
        'Die Verfassung erklärt den Verzicht auf Eroberungskriege',
        'Die Versammlung erklärt dem König von Ungarn und Böhmen den Krieg',
        'Der Konvent verspricht Völkern Brüderlichkeit und Hilfe',
        'Der Konvent ruft die ganze Bevölkerung in den Kriegsdienst',
      ],
      'Vom Verzicht über die Verteidigung zur Ausweitung und schließlich zur Mobilmachung der Gesellschaft: Die Begründung des Krieges verschob sich mit seinem Verlauf.',
    ),
    'kette',
  ],
])

// ---------------------------------------------------------------------------
// A3.2  Napoleon und Preußen 1806/07
// ---------------------------------------------------------------------------
const MACHT = topic('macht', 'Frieden von Tilsit', [
  [
    'tilsit-quelle',
    'Der Friede von Tilsit zwischen Frankreich und Preußen wurde im Juli 1807 unterzeichnet. Zwei Tage zuvor hatte Napoleon mit dem russischen Zaren abgeschlossen.',
    source({
      mode: 'text',
      question: 'Analysiere den Friedensvertrag von Tilsit zwischen Frankreich und Preußen: Welche Bestimmungen nehmen Preußen Gebiete, welche binden seine Außen- und Wirtschaftspolitik?',
      source: translated('Frankreich und Preußen', 'Friedensvertrag von Tilsit, 9. Juli 1807, Art. 1, 7, 13 und 27', 1807, 'französischer Vertragstext (Digithèque MJP)'),
      categories: ['nimmt Gebiete', 'bindet Politik'],
      segments: [
        { text: 'Zwischen dem Kaiser der Franzosen und dem König von Preußen herrschen Frieden und vollkommene Freundschaft.' },
        { text: 'Der König von Preußen tritt alle Gebiete zwischen Rhein und Elbe an die vom Kaiser bestimmten Fürsten ab.', category: 'nimmt Gebiete' },
        { text: 'Der König von Preußen verzichtet auf alle Provinzen aus ehemals polnischem Besitz, die nach dem 1. Januar 1772 an Preußen gefallen sind.', category: 'nimmt Gebiete' },
        { text: 'Bis zum Frieden zwischen Frankreich und England werden alle Länder des Königs der englischen Schifffahrt und dem Handel verschlossen.', category: 'bindet Politik' },
        { text: 'Keine Ausfuhr aus preußischen Häfen darf nach den britischen Inseln gehen.', category: 'bindet Politik' },
      ],
      solution: 'Gebiete: Abtretung westlich der Elbe und der polnischen Erwerbungen; Politik: Sperre gegen England',
      explanation: 'Preußen verlor etwa die Hälfte seines Staatsgebiets und wurde in Napoleons Wirtschaftskrieg gegen England eingebunden.',
    }),
    'tilsit',
  ],
  [
    'rheinbund-quelle',
    'Im Juli 1806 schlossen süd- und westdeutsche Fürsten mit Napoleon die Rheinbundakte. Wenige Wochen später legte Franz II. die Kaiserkrone nieder.',
    source({
      mode: 'text',
      question: 'Vergleiche die Rheinbundakte von 1806 mit dem Vertrag von Tilsit 1807: Welche Sätze zeigen Napoleons Vorrang über verbündete Fürsten, welche die Anerkennung dieser Ordnung durch Preußen?',
      source: germanVersion('Rheinbundfürsten und Frankreich', 'Rheinbundakte, 12. Juli 1806, Art. 1, 12 und 35', 1806, 'deutsche Fassung der Akte'),
      categories: ['Napoleons Vorrang', 'Anerkennung'],
      segments: [
        { text: 'Art. 1. Die Staaten Ihrer Majestäten der Könige von Baiern und Wirtemberg […] werden für immer vom teutschen Reichsgebiete abgesondert […]' },
        { text: 'Art. 12. Se. Maj. der Kaiser der Franzosen wird als Protector des rheinischen Bundes ausgerufen […]', category: 'Napoleons Vorrang' },
        { text: 'Art. 35. […] vermöge dessen jeder Krieg auf dem festen Lande, den einer der contrahirenden Theile zu führen haben könnte, für alle andere unmittelbar zur gemeinsamen Sache wird.', category: 'Napoleons Vorrang' },
      ],
      second: {
        source: translated('Frankreich und Preußen', 'Friedensvertrag von Tilsit, Art. 4', 1807, 'französischer Vertragstext (Digithèque MJP)'),
        segments: [
          { text: 'Der König von Preußen erkennt den Rheinbund und den gegenwärtigen Besitzstand jedes seiner Herrscher an.', category: 'Anerkennung' },
          { text: 'Er verspricht, auch die Herrscher anzuerkennen, die später Mitglieder des Bundes werden.', category: 'Anerkennung' },
        ],
      },
      solution: 'Vorrang: Protektorat und Kriegsbündnis; Anerkennung: Preußen erkennt den Bund und künftige Mitglieder an',
      explanation: 'Der Rheinbund verband Souveränitätsgewinne der Fürsten mit Kriegspflichten gegenüber Frankreich. Tilsit sicherte diese Ordnung auch gegenüber Preußen ab.',
    }),
    'rheinbund',
  ],
  [
    'zeitstrahl',
    'Zwischen dem Rheinbund und dem Frieden von Tilsit lag genau ein Jahr. In diese Zeit fielen der Krieg gegen Preußen und die Kämpfe in Ostpreußen.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen des Vierten Koalitionskrieges und seines Vorfelds auf den Zeitstrahl (Monat und Jahr).',
      axis: { unit: 'date', min: '1806-05-01', max: '1807-09-01', step: 'month' },
      events: [
        { label: 'Gründung des Rheinbunds', date: '1806-07-01', tolerance: 1 },
        { label: 'Niederlage bei Jena und Auerstedt', date: '1806-10-01', tolerance: 1 },
        { label: 'Schlacht bei Friedland', date: '1807-06-01', tolerance: 1 },
      ],
      solution: 'Juli 1806, Oktober 1806, Juni 1807',
      explanation: 'Nach Jena und Auerstedt zog sich der Hof nach Osten zurück; erst nach Friedland schloss Russland ab, und Preußen musste folgen.',
    }),
  ],
  [
    'route',
    'Der Krieg verlagerte sich binnen Monaten weit nach Osten. Sachsen wechselte dabei die Seite.',
    map({
      mode: 'route',
      map: 'europa',
      names: true,
      question: 'Vierter Koalitionskrieg 1806/07: Lege die Orte in zeitlicher Folge. Gesucht sind die Stationen Friede mit Preußen, preußische Niederlage, Friede mit Sachsen und Napoleons Einzug in die preußische Hauptstadt.',
      places: [
        { id: 'jena', name: 'Jena', lon: 11.59, lat: 50.93 },
        'berlin',
        { id: 'posen', name: 'Posen', lon: 16.93, lat: 52.41 },
        { id: 'tilsit', name: 'Tilsit', lon: 21.89, lat: 55.08 },
        'wien',
      ],
      route: ['jena', 'berlin', 'posen', 'tilsit'],
      solution: 'Jena, Berlin, Posen, Tilsit',
      explanation: 'In Posen schloss Sachsen im Dezember 1806 Frieden, trat dem Rheinbund bei und wurde Königreich. Wien gehörte 1806/07 nicht zu diesem Weg.',
    }),
  ],
  [
    'sachsen',
    'Sachsen kämpfte 1806 an der Seite Preußens. Wenige Monate später stand es auf der anderen Seite.',
    mc(
      'Sachsen verbündete sich 1806 zunächst mit Preußen und schloss im Dezember 1806 in Posen Frieden mit Napoleon. Welche Deutung erklärt den Seitenwechsel am besten?',
      'Nach der Niederlage bot der Anschluss an Napoleon Bestand und Rangerhöhung.',
      [
        'Sachsen wurde von Napoleon aufgelöst und als Provinz unmittelbar an Frankreich angeschlossen.',
        'Sachsen folgte Österreich, das 1806 an Napoleons Seite gegen Preußen kämpfte.',
        'Sachsen erhielt von Preußen die Freiheit, den Bündnisvertrag ohne Folgen zu kündigen.',
      ],
      'Der Kurfürst wurde König, Sachsen trat dem Rheinbund bei und musste Truppen stellen. Überleben und Rang wogen schwerer als das Bündnis mit dem Verlierer.',
    ),
    'sachsen',
  ],
  [
    'gewinn-verlust',
    'Die Friedensschlüsse von 1806 und 1807 verteilten Gebiete, Rang und Pflichten neu. Manche Regelung diente einem Verbündeten, andere dem Krieg des Siegers.',
    classify(
      'Friedensschlüsse 1806/07: Stärkt die Regelung vor allem die Stellung Sachsens oder Frankreichs Krieg und Vormacht?',
      ['Sachsen', 'Frankreich'],
      [
        ['Der Kurfürst führt fortan den Königstitel', 0],
        ['Der Kreis Cottbus wechselt den Landesherrn', 0],
        ['Aus Erwerbungen der polnischen Teilungen entsteht ein Herzogtum unter Friedrich August', 0],
        ['Preußische Häfen werden dem englischen Handel verschlossen', 1],
        ['Über die Gebiete westlich der Elbe bestimmt der Kaiser', 1],
      ],
      'Sachsen gewann Rang und Gebiet, blieb dafür aber an den Protektor gebunden. Frankreich nutzte den Frieden für seinen Krieg gegen England und für neue Staaten im Westen.',
    ),
    'tilsit',
  ],
  [
    'machtdenken',
    'Kabinettspolitik des 18. Jahrhunderts suchte ein Gleichgewicht der Höfe. Napoleons Politik ging über diese Logik hinaus.',
    classify(
      'Machtpolitik um 1806: Spricht die Aussage eher für klassische Kabinettspolitik oder für Napoleons Vormachtpolitik?',
      ['Gleichgewicht', 'Vormacht'],
      [
        ['Ein Krieg endet mit einem Ausgleich, der den Gegner als Großmacht erhält', 0],
        ['Gebietstausch soll keine Macht übermächtig werden lassen', 0],
        ['Ein Schutzherr bindet Fürsten durch Kriegspflichten an sich', 1],
        ['Ein Kontinent soll dem Handel mit dem Gegner verschlossen werden', 1],
        ['Ein Herrscher setzt Verwandte auf neu geschaffene Throne', 1],
      ],
      'Tilsit ließ Preußen bestehen, aber geschwächt und abhängig. Rheinbund, Kontinentalsperre und Familienherrschaft zeigen Ansprüche jenseits eines Gleichgewichts.',
    ),
    'gleichgewicht',
  ],
  [
    'sperre',
    'Im November 1806 verfügte Napoleon in Berlin eine Sperre gegen Großbritannien. Sie sollte den Gegner wirtschaftlich treffen.',
    cause(
      'Verbinde jede Entscheidung Napoleons oder seiner Gegner nach 1806 mit ihrer Wirkung.',
      [
        ['Berliner Dekret gegen den britischen Handel', 'Verbündete und Besiegte sollen Häfen und Märkte für englische Waren schließen'],
        ['Abdankung Franz’ II. im August 1806', 'Das Heilige Römische Reich endet ohne Nachfolger'],
        ['Preußische Niederlage bei Jena und Auerstedt', 'Die Führung sucht nach Ursachen und beginnt Reformen'],
        ['Friede Russlands mit Napoleon in Tilsit', 'Preußen steht ohne wirksamen Bündnispartner da'],
      ],
      'Militärische Niederlage, Bündnisverlust und Wirtschaftskrieg bedingten einander. Aus der Krise entstanden in Preußen Reformansätze.',
    ),
    'sperre',
  ],
  [
    'begriffe',
    'In den Verträgen von 1806 und 1807 tauchen Begriffe auf, die die neue Ordnung beschreiben. Sie bezeichnen verschiedene Formen der Abhängigkeit.',
    match(
      'Napoleons Ordnung um 1806/07: Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['Protektorat', 'Ein mächtiger Herrscher schützt und lenkt verbündete Staaten'],
        ['Kontinentalsperre', 'Verbot des Handels mit Großbritannien'],
        ['Mediatisierung', 'Kleine Reichsstände verlieren die Selbstständigkeit an größere Staaten'],
        ['Kontribution', 'Vom Sieger auferlegte Geldzahlung eines besiegten oder besetzten Landes'],
      ],
      'Geistliche Herrschaften gehen in weltlichen Besitz über',
      'Die Instrumente zeigen, wie Frankreich Herrschaft ohne vollständige Annexion ausübte.',
    ),
  ],
  [
    'urteil-tilsit',
    'Preußen blieb 1807 als Staat bestehen. Napoleon hatte über die Fortexistenz mit dem Zaren verhandelt.',
    mc(
      'Tilsit 1807: Preußen behält nur etwa die Hälfte, trägt Lasten und duldet Besatzung. Hatte dieser Friede Aussicht auf Dauer?',
      'Kaum: Er beendete die Kämpfe, gab dem Unterlegenen aber Gründe, die Ordnung zu ändern.',
      [
        'Eher ja: Er belastete Preußen zwar schwer, nahm ihm aber durch den Fortbestand den Grund zur Revision.',
        'Eher ja: Er kostete zwar Gebiete, doch Russlands Schwenk machte die Ordnung unangreifbar.',
        'Kaum: Die Lasten waren zwar tragbar, doch Preußen behielt außenpolitisch freie Hand.',
      ],
      'Ein Friede, der den Unterlegenen nur duldet, fordert Revision heraus. 1813 brach Preußen die Abhängigkeit.',
    ),
    'tilsit-urteil',
  ],
  [
    'ursachen-niederlage',
    'Nach Jena und Auerstedt erklärten Zeitgenossen und Historiker die Niederlage verschieden. Militärische und politische Gründe greifen ineinander.',
    multi(
      'Welche Faktoren trugen dazu bei, dass Preußen 1806 so rasch unterlag? Wähle alle zutreffenden.',
      [
        'Preußen ging fast ohne starke Verbündete in den Krieg.',
        'Napoleons Heer war beweglicher geführt.',
        'Die Führung war unschlüssig und uneinig.',
      ],
      [
        'Preußens Heer bestand aus frisch eingezogenen Wehrpflichtigen ohne Ausbildung.',
        'Russland war kurz vor der Schlacht an Napoleons Seite getreten.',
      ],
      'Russland blieb Verbündeter, griff aber erst später wirksam ein. Die allgemeine Wehrpflicht führte Preußen erst 1813/14 ein.',
    ),
    'niederlage',
  ],
  [
    'zivilisten',
    'Nach der Niederlage hingen in Berlin Anschläge des Gouverneurs, die zur Ruhe mahnten. Kurz darauf zogen französische Truppen ein.',
    mc(
      'Berlin, Oktober 1806: Der Gouverneur ließ anschlagen, nach der verlorenen Schlacht sei Ruhe die erste Bürgerpflicht. Was zeigt das über das Verhältnis von Staat und Bevölkerung?',
      'Die Obrigkeit sah die Einwohner als Untertanen, nicht als Mitträger des Krieges.',
      [
        'Die Bevölkerung wurde als Volksheer zur Verteidigung der Hauptstadt aufgerufen.',
        'Die Regierung gewährte den Bürgern dafür politische Mitspracherechte.',
        'Der Anschlag kündigte an, dass die Einwohner über den Frieden abstimmen sollten.',
      ],
      'Gerade dieses Verständnis wurde nach 1807 kritisiert. Reformer wollten den Gemeinsinn der Bürger für den Staat gewinnen.',
    ),
    'ruhe',
  ],
  [
    'these-erfunden',
    'Historische Urteile verbinden Befunde und Deutungen. Die folgenden Sätze wurden 2026 für diese Aufgabe erfunden.',
    source({
      mode: 'text',
      question: 'Untersuche die erfundenen Sätze eines Referats von 2026 über Tilsit: Welche geben einen Befund aus dem Vertrag wieder, welche fällen ein Urteil?',
      source: invented('Referat über den Frieden von Tilsit'),
      categories: ['Befund', 'Urteil'],
      segments: [
        { text: 'Preußen verzichtete im Vertrag auf Danzig.', category: 'Befund' },
        { text: 'Der Vertrag war das größte Unrecht seiner Zeit.', category: 'Urteil' },
        { text: 'Preußische Häfen sollten für englische Schiffe geschlossen bleiben.', category: 'Befund' },
        { text: 'Die Niederlage war letztlich ein Glück für die deutsche Entwicklung.', category: 'Urteil' },
        { text: 'Der König von Sachsen erhielt den Kreis Cottbus.', category: 'Befund' },
        { text: 'Napoleon handelte dabei klüger als seine Gegner.', category: 'Urteil' },
      ],
      solution: 'Befunde: Danzig, Häfen, Cottbus; Urteile: größtes Unrecht, Glück für die Entwicklung, klüger gehandelt',
      explanation: 'Befunde lassen sich am Vertragstext prüfen. Urteile brauchen einen offengelegten Maßstab.',
    }),
  ],
  [
    'koalition-reihenfolge',
    'Zwischen 1803 und 1807 wurde die Landkarte Mitteleuropas mehrfach neu geordnet. Die Schritte folgten aufeinander.',
    sort(
      'Ordne die Einschnitte im Alten Reich und in Preußen zwischen 1803 und 1807 nach der Zeit (früheste zuerst).',
      [
        'Der Reichsdeputationshauptschluss verteilt geistliche Gebiete neu',
        'Österreich und Russland unterliegen bei Austerlitz',
        'Die Rheinbundfürsten lösen sich vom Reich',
        'Preußen unterliegt bei Jena und Auerstedt',
        'In Tilsit wird der Friede mit Preußen geschlossen',
      ],
      'Säkularisation, Austerlitz, Rheinbund, Jena und Tilsit folgen aufeinander. Jeder Schritt schwächte die alte Ordnung weiter.',
    ),
    'reihe',
  ],
  [
    'perspektive',
    'Aus dem Ergebnis des Krieges zogen die Beteiligten verschiedene Schlüsse. Sie hingen von der eigenen Stellung ab.',
    classify(
      'Nach 1807: Wessen Lage beschreibt die Aussage?',
      ['Preußen', 'Sachsen', 'Frankreich'],
      [
        ['Die Kassen sind durch Forderungen des Siegers belastet, Festungen bleiben besetzt', 0],
        ['Ein neuer Königstitel wird mit Treue zum Protektor erkauft', 1],
        ['Die Vormacht reicht bis an die Memel, verlangt aber dauernde Kontrolle', 2],
        ['Die Hälfte der Untertanen lebt nun unter fremder Herrschaft', 0],
        ['Die eigene Armee muss für die Kriege des Verbündeten Truppen stellen', 1],
      ],
      'Vorteil und Preis hängen zusammen. Auch Frankreichs Vormacht brauchte ständige Truppenpräsenz.',
    ),
    'perspektive',
  ],
])

// ---------------------------------------------------------------------------
// A3.3  Preußische Reformen und Befreiungskriege
// ---------------------------------------------------------------------------
const ZAESUR = topic('zaesur', 'Befreiungskriege', [
  [
    'aufruf-quelle',
    'Am 17. März 1813 wandte sich König Friedrich Wilhelm III. an die Bevölkerung. Vorher hatte sich Preußen mit Russland gegen Napoleon verbündet.',
    source({
      mode: 'text',
      question: 'Analysiere den Aufruf „An Mein Volk“ von 1813: Welche Sätze begründen den Krieg mit erlittenem Unrecht, welche fordern Einsatz mit Blick auf Gemeinschaft und Herrscher?',
      source: original('Friedrich Wilhelm III.', 'An Mein Volk, Breslau, 17. März 1813', 1813, 'Schlesische privilegirte Zeitung, 20. März 1813'),
      categories: ['Unrecht', 'Einsatz'],
      segments: [
        { text: 'Wir erlagen unter der Uebermacht Frankreichs.' },
        { text: 'Der Frieden, der die Hälfte meiner Unterthanen mir entriß, gab uns seine Segnungen nicht; denn er schlug uns tiefere Wunden, als selbst der Krieg.', category: 'Unrecht' },
        { text: 'Die Haupt-Festungen blieben vom Feinde besetzt, der Akkerbau ward gelähmt […]', category: 'Unrecht' },
        { text: 'Große Opfer werden von allen Ständen gefordert werden, denn unser Beginnen ist groß […]', category: 'Einsatz' },
        { text: 'Ihr werdet jene lieber bringen für das Vaterland, für euren angeborenen König, als für einen fremden Herrscher […]', category: 'Einsatz' },
      ],
      solution: 'Unrecht: Folgen des Friedens und Besetzung; Einsatz: Opfer aller Stände, für Vaterland und König',
      explanation: 'Der König begründet den Krieg mit den Folgen von Tilsit und wirbt um alle Stände. Die Gefolgschaft richtet sich auf Vaterland und angestammten Herrscher.',
    }),
    'amv',
  ],
  [
    'hardenberg-quelle',
    'Karl August von Hardenberg legte dem König im September 1807 in Riga eine Denkschrift zur Neuordnung Preußens vor. Sie entstand wenige Wochen nach dem Frieden von Tilsit.',
    source({
      mode: 'text',
      question: 'Analysiere Hardenbergs Rigaer Denkschrift von 1807: Welche Sätze begründen, warum Preußen Grundsätze der Revolution übernehmen müsse, welche bestimmen, wie und in welchen Grenzen dies geschehen soll?',
      source: original('Karl August von Hardenberg', 'Über die Reorganisation des Preußischen Staats, 12. September 1807', 1807, 'nach German History in Documents and Images'),
      categories: ['Begründung', 'Weg und Grenze'],
      segments: [
        { text: 'Die Französische Revolution, wovon die gegenwärtigen Kriege die Fortsetzung sind, gab den Franzosen unter Blutvergießen und Stürmen einen ganz neuen Schwung.', category: 'Begründung' },
        { text: 'Der Wahn, daß man der Revolution am sichersten durch Festhalten am Alten und durch strenge Verfolgung der durch solche geltend gemachten Grundsätze entgegenstreben könne, hat besonders dazu beigetragen, die Revolution zu befördern und derselben eine stets wachsende Ausdehnung zu geben.', category: 'Begründung' },
        { text: 'Die Gewalt dieser Grundsätze ist so groß, sie sind so allgemein anerkannt und verbreitet, daß der Staat, der sie nicht annimmt, entweder seinem Untergange oder der erzwungenen Annahme derselben entgegensehen muß.', category: 'Begründung' },
        { text: 'Also eine Revolution im guten Sinn, gerade hinführend zu dem großen Zwecke der Veredelung der Menschheit, durch Weisheit der Regierung und nicht durch gewaltsame Impulsion von innen oder außen, – das ist unser Ziel, unser leitendes Prinzip.', category: 'Weg und Grenze' },
        { text: 'Demokratische Grundsätze in einer monarchischen Regierung: dieses scheint mir die angemessene Form für den gegenwärtigen Zeitgeist.', category: 'Weg und Grenze' },
        { text: 'Die reine Demokratie müssen wir noch dem Jahre 2440 überlassen, wenn sie anders je für den Menschen gemacht ist.', category: 'Weg und Grenze' },
      ],
      solution: 'Begründung: neuer Schwung der Franzosen, Scheitern des Festhaltens am Alten, sonst Untergang oder Zwang; Weg und Grenze: Reform durch die Regierung, Monarchie, keine reine Demokratie',
      explanation: 'Hardenberg will die Kräfte der Revolution nutzen, ohne selbst eine zuzulassen. Die Reform soll von oben kommen und die Monarchie erhalten.',
    }),
    'hardenberg',
  ],
  [
    'nassau-quelle',
    'Karl Freiherr vom Stein schrieb 1807 in Nassau eine Denkschrift über die Neuordnung der Verwaltung. Er war damals nicht im Amt.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass Stein in der Beteiligung der Eigentümer mehr als eine Sparmaßnahme sah?',
      source: original('Karl Freiherr vom Stein', 'Nassauer Denkschrift, Juni 1807 (Auszug)', 1807, 'Freiherr vom Stein, Briefe und amtliche Schriften, Bd. 2/1'),
      statement: 'Mitwirkung soll die Bürger innerlich an den Staat binden.',
      segments: [
        { text: 'Ersparung an Verwaltungskosten ist aber der weniger bedeutende Gewinn, der erhalten wird durch die vorgeschlagene Teilnahme der Eigentümer an der Provinzial-Verwaltung, sondern weit wichtiger ist die Belebung des Gemeingeistes und Bürgersinns […]', evidence: true },
        { text: '[…] die Wiederbelebung der Gefühle für Vaterland, Selbständigkeit und Nationalehre.', evidence: true },
        { text: 'Der Formenkram und Dienst-Mechanismus in den Kollegien wird durch Aufnahme von Menschen aus dem Gewirre des praktischen Lebens zertrümmert […]' },
        { text: 'Die Anzahl der gebildeten und verständigen Männer ist in allen Klassen der Einwohner in den alten Provinzen des preußischen Staates so groß, daß es an geschäftsfähigen […] Männern […] nicht fehlen kann.' },
      ],
      solution: 'Belebung von Gemeingeist und Bürgersinn; Wiederbelebung der Gefühle für Vaterland, Selbstständigkeit und Nationalehre',
      explanation: 'Stein verband Verwaltungsreform mit politischer Mobilisierung. Mitwirkung war dabei an Eigentum gebunden, nicht an allgemeine Gleichheit.',
    }),
    'nassau',
  ],
  [
    'zeitstrahl',
    'Die preußischen Reformen erstreckten sich über mehrere Jahre. Der Krieg gegen Napoleon begann erst nach dem Scheitern seines Russlandfeldzugs.',
    timeline({
      mode: 'place',
      question: 'Lege Reformen und Kriegsereignisse in Preußen auf den Zeitstrahl.',
      axis: { min: 1805, max: 1817, step: 1, tickStep: 3 },
      events: [
        { label: 'Städteordnung', year: 1808, tolerance: 0 },
        { label: 'Emanzipationsedikt für Juden', year: 1812, tolerance: 0 },
        { label: 'Völkerschlacht bei Leipzig', year: 1813, tolerance: 0 },
        { label: 'Schlacht bei Waterloo', year: 1815, tolerance: 0 },
      ],
      solution: '1808, 1812, 1813, 1815',
      explanation: 'Die Reformen begannen vor den Befreiungskriegen. Manche, etwa das Edikt von 1812, fielen in die Zeit, als Preußen noch mit Napoleon verbunden war.',
    }),
  ],
  [
    'feldzug',
    'Im Sommer 1812 zog Napoleon mit einem sehr großen Heer nach Russland. Sein Rückzug begann im Herbst desselben Jahres.',
    map({
      mode: 'route',
      map: 'europa',
      names: true,
      question: 'Lege die Orte von 1812 bis 1814 in zeitlicher Folge. Gesucht sind: Einzug der Verbündeten in Frankreichs Hauptstadt, entscheidende Schlacht in Sachsen, Napoleons Vormarsch bis in die alte Zarenstadt.',
      places: ['moskau', 'leipzig', 'paris', 'madrid', 'wien'],
      route: ['moskau', 'leipzig', 'paris'],
      solution: 'Moskau (1812), Leipzig (1813), Paris (1814)',
      explanation: 'Der Rückzug aus Moskau kostete den größten Teil des Heeres. Leipzig brach die Vormacht in Deutschland, 1814 fiel Paris.',
    }),
  ],
  [
    'staatsreform',
    'Nach 1806 ordnete Preußen seine oberste Verwaltung neu. Auch für die Städte erging 1808 eine neue Ordnung.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Preußische Verwaltung',
        year: '1808',
        boxes: [
          { id: 'koenig', label: 'König', row: 0, col: 1 },
          { id: 'ministerien', label: 'Fach-|ministerien', row: 1, col: 1 },
          { id: 'staedte', label: 'Stadt-|verordnete', row: 2, col: 0 },
          { id: 'buerger', label: 'Bürger mit|Bürgerrecht', row: 3, col: 0, group: true },
          { id: 'regierung', label: 'Bezirks-|regierungen', row: 2, col: 2 },
        ],
        relations: [
          { from: 'koenig', to: 'ministerien', kind: 'ernennt', missing: true },
          { from: 'ministerien', to: 'regierung', kind: 'weist', missing: true },
          { from: 'buerger', to: 'staedte', kind: 'waehlt', missing: true },
        ],
      },
      kinds: ['waehlt', 'ernennt', 'weist'],
      question: 'Preußen nach den Reformen von 1808: Ziehe die Pfeile. Wer ernennt die Minister, wer erteilt den Bezirksregierungen Anweisungen, wer wählt die Stadtverordneten?',
      solution: 'König ernennt die Fachminister; Ministerien weisen die Bezirksregierungen an; Bürger mit Bürgerrecht wählen die Stadtverordneten',
      explanation: 'Selbstverwaltung gab es in den Städten, nicht im Staat als Ganzem. Die Spitze blieb monarchisch; ein gesamtstaatliches Parlament entstand nicht.',
    }),
    'verwaltung',
  ],
  [
    'reform-zweck',
    'Die Reformen nach 1807 betrafen verschiedene Bereiche. Jede sollte dem Staat auf ihre Weise Kraft geben.',
    match(
      'Preußen 1807 bis 1814: Ordne jeder Reform ihren Zweck zu.',
      [
        ['Agrarreform', 'Bauern aus persönlicher Abhängigkeit lösen und den Boden handelbar machen'],
        ['Heeresreform', 'Ein Heer aus Bürgern mit Wehrpflicht statt Söldnern und Kantonisten'],
        ['Gewerbefreiheit', 'Zunftzwang lockern und wirtschaftliche Tätigkeit erweitern'],
        ['Bildungsreform', 'Gebildete Beamte und Bürger durch allgemeine Schulen und Universität'],
      ],
      'Die Stände erhalten ein Vetorecht gegen den König',
      'Die Reformen sollten Kräfte freisetzen, ohne die Monarchie in Frage zu stellen.',
    ),
  ],
  [
    'ursache-wirkung',
    'Niederlage, Reform und Befreiungskrieg hängen zusammen. Die Verbindungen sind aber nicht einfach.',
    cause(
      'Verbinde jede Voraussetzung in Preußen oder Europa mit der Entwicklung, die sie ermöglichte.',
      [
        ['Verluste und Lasten nach Tilsit', 'Reformer suchen nach neuen Kräften für den Staat'],
        ['Scheitern Napoleons in Russland', 'Preußen kann sich von der erzwungenen Bindung lösen'],
        ['Bündnis mit Russland und Aufruf an das Volk', 'Freiwillige und Wehrpflichtige verstärken das Heer'],
        ['Österreichs Beitritt zur Koalition 1813', 'Die Verbündeten stehen Napoleon bei Leipzig überlegen gegenüber'],
      ],
      'Reformen schufen Voraussetzungen, den Krieg ermöglichte erst die veränderte Bündnislage.',
    ),
    'kette',
  ],
  [
    'frauen-krieg',
    'Im Befreiungskrieg gründeten Frauen Vereine zur Versorgung und Pflege. Die preußische Wehrpflicht erfasste nur Männer.',
    mc(
      '1813/14 sammeln Frauenvereine Geld und pflegen Verwundete, während Männer wehrpflichtig werden. Was lässt sich daraus über die Teilhabe folgern?',
      'Frauen wirkten öffentlich mit, politische Rechte folgten daraus aber nicht.',
      [
        'Frauen halfen zwar mit, ihr Einsatz blieb aber auf den privaten Haushalt beschränkt.',
        'Frauen leisteten zwar keinen Wehrdienst, erhielten aber dafür politische Mitsprache.',
        'Der Krieg änderte zwar kein Gesetz, hob aber die Rollenverteilung dauerhaft auf.',
      ],
      'Der Krieg eröffnete neue öffentliche Felder. Aus Mitwirkung folgten 1815 keine Rechte.',
    ),
    'frauen',
  ],
  [
    'mythos',
    'Der Begriff „Befreiungskriege“ wurde im 19. Jahrhundert zum nationalen Sinnbild. Ute Planert untersuchte 2007 für den deutschen Süden, wie Menschen die Kriege damals erlebten.',
    mc(
      'Planert (2007) zeigt für Baden, Württemberg und Bayern: Vom „Befreiungskrieg“ war dort im Erleben wenig zu spüren. Was folgt für das Bild eines gemeinsamen nationalen Aufbruchs?',
      'Es darf nicht ohne Prüfung von Preußen auf ganz Deutschland übertragen werden.',
      [
        'Es gilt nur für die Staaten, die bis zum Ende an Napoleons Seite kämpften.',
        'Es ist auch für Preußen hinfällig, weil sich Befunde aus dem Süden übertragen lassen.',
        'Es wird bestätigt, weil auch im Süden das Erleben vom nationalen Ziel geprägt war.',
      ],
      'Regionale Erfahrungen unterscheiden sich. Ein späterer Erinnerungsbegriff ist keine Beschreibung der Stimmung aller Beteiligten.',
    ),
    'mythos',
  ],
  [
    'zweck-oder-freiheit',
    'Freiheit meinte 1813 Verschiedenes. Die Aussagen geben mögliche Erwartungen wieder.',
    classify(
      'Was erwarteten Menschen 1813 vom Krieg? Ordne: Freiheit nach außen oder politische Freiheit im Innern.',
      ['Freiheit nach außen', 'politische Freiheit'],
      [
        ['Die Fremdherrschaft soll enden', 0],
        ['Festungen sollen wieder von eigenen Truppen besetzt sein', 0],
        ['Vertreter der Bevölkerung sollen an Gesetzen mitwirken', 1],
        ['Zeitungen sollen ohne Zensur berichten dürfen', 1],
        ['Preußen soll seine Bündnisse selbst wählen können', 0],
      ],
      'Fürsten führten den Krieg vor allem um äußere Unabhängigkeit. Die Hoffnung auf Verfassungen wurde nach 1815 vielfach enttäuscht.',
    ),
    'freiheitsbegriff',
  ],
  [
    'bilanz',
    'Preußens Reformen veränderten Recht, Verwaltung und Heer. Eine geschriebene Verfassung mit Parlament blieb aus.',
    mc(
      'Wurde Preußen zwischen 1807 und 1815 „modern“? Gelockert werden Untertänigkeit, Zunftzwang und Standesschranken, eine Verfassung wird nicht erlassen. Welche Antwort ist am besten begründet?',
      'In Wirtschaft und Verwaltung in vielem, in der Mitbestimmung im Gesamtstaat nicht.',
      [
        'Ja, auch politisch, denn mit den Stadtverordneten galt nun die Volkssouveränität im Staat.',
        'Nur im Heer, denn Reformen der Gesellschaft bleiben ohne Verfassung folgenlos.',
        'Nein, denn ohne Verfassung blieb auch die ständische Wirtschaftsordnung unverändert.',
      ],
      'Modernisierung ist nicht gleich Demokratisierung. Das Versprechen einer Repräsentation wurde nicht eingelöst.',
    ),
    'modernisierung',
  ],
  [
    'reihenfolge',
    'Zwischen Tilsit und Waterloo liegen acht Jahre. Die Schritte bauen aufeinander auf.',
    sort(
      'Preußen 1807 bis 1815: Ordne die Ereignisse nach der Zeit (früheste zuerst).',
      [
        'Edikt beendet schrittweise die Erbuntertänigkeit',
        'Neue Städteordnung führt gewählte Vertretungen ein',
        'Konvention von Tauroggen mit Russland',
        'Aufruf des Königs an das Volk',
        'Sieg der Verbündeten bei Leipzig',
      ],
      'Die Konvention von Tauroggen (Dezember 1812) löste ein preußisches Korps eigenmächtig aus dem Bündnis mit Napoleon, noch bevor der König handelte.',
    ),
    'reihe',
  ],
  [
    'reformer',
    'Die preußischen Reformen waren das Werk mehrerer Minister, Beamter und Offiziere. Sie arbeiteten in verschiedenen Bereichen und waren nicht immer einig.',
    match(
      'Preußische Reformzeit: Ordne jeder Person ihren Schwerpunkt zu.',
      [
        ['Freiherr vom Stein', 'Städtische Selbstverwaltung und Neuordnung der Ministerien'],
        ['Karl August von Hardenberg', 'Gewerbefreiheit und Finanzen als Staatskanzler'],
        ['Gerhard von Scharnhorst', 'Umbau des Heeres'],
        ['Wilhelm von Humboldt', 'Neuordnung von Schule und Universität'],
      ],
      'Führung der süddeutschen Truppen im Rheinbund',
      'Die Reformen verteilten sich auf Verwaltung, Wirtschaft, Militär und Bildung. Gemeinsam war ihnen das Ziel, den Staat zu stärken.',
    ),
  ],
  [
    'quellenkritik',
    'Ein Aufruf zum Krieg will überzeugen. Er ist deshalb selbst eine Quelle für die Absichten seines Urhebers.',
    multi(
      'Was lässt sich aus dem Aufruf „An Mein Volk“ von 1813 sicher ablesen? Wähle alle zutreffenden.',
      [
        'Die Begründung, mit der die Regierung um Unterstützung warb.',
        'Dass die Regierung Opfer von allen Ständen erwartete.',
      ],
      [
        'Dass die gesamte Bevölkerung begeistert zu den Waffen eilte.',
        'Dass die Bevölkerung nun an Gesetzen mitwirkte.',
        'Dass der König den Krieg schon 1807 geplant hatte.',
      ],
      'Werbende Texte zeigen Ziele und Argumente, nicht die tatsächliche Reaktion. Dafür braucht es weitere Quellen.',
    ),
    'quellenkritik',
  ],
])

// ---------------------------------------------------------------------------
// A3.4  Wiener Kongress: Friedensordnung durch Ausgleich
// ---------------------------------------------------------------------------
const STRUKTUREN = topic('strukturen', 'Wiener Kongress', [
  [
    'bundesakte',
    'Die Deutsche Bundesakte wurde im Juni 1815 in Wien beschlossen und in die Kongressakte aufgenommen. Sie regelte, was an die Stelle des 1806 untergegangenen Reiches trat.',
    source({
      mode: 'text',
      question: 'Analysiere die Deutsche Bundesakte von 1815: Welche Sätze dienen der Sicherheit des Bundes und seiner Staaten, welche regeln das Innere der Staaten?',
      source: original('Die souveränen Fürsten und freien Städte Deutschlands', 'Deutsche Bundesakte, Art. 2, 3, 5, 11 und 13', 1815, 'Textausgabe nach Zeumer'),
      categories: ['Sicherheit', 'Inneres'],
      segments: [
        { text: 'Art. II. Der Zweck desselben ist Erhaltung der äusseren und inneren Sicherheit Deutschlands und der Unabhängigkeit und Unverletzbarkeit der einzelnen deutschen Staaten.', category: 'Sicherheit' },
        { text: 'Art. III. Alle Bundes-Glieder haben als solche gleiche Rechte […]' },
        { text: 'Art. V. Oesterreich hat bey der Bundesversammlung den Vorsitz […]' },
        { text: 'Art. XI. Alle Mitglieder des Bundes versprechen sowohl ganz Deutschland als jeden einzelnen Bundesstaat gegen jeden Angriff in Schutz zu nehmen […]', category: 'Sicherheit' },
        { text: 'Bey einmal erklärtem Bundeskrieg darf kein Mitglied einseitige Unterhandlungen mit dem Feinde eingehen, noch einseitig Waffenstillstand oder Frieden schließen.', category: 'Sicherheit' },
        { text: 'Art. XIII. In allen Bundesstaaten wird eine Landständische Verfassung statt finden.', category: 'Inneres' },
      ],
      solution: 'Sicherheit: Zweck, Beistand, keine Sonderfrieden; Inneres: Landständische Verfassung',
      explanation: 'Der Bund war vor allem ein Sicherheitsbündnis souveräner Staaten. Zum Inneren machte er nur eine unbestimmte Zusage.',
    }),
    'bundesakte',
  ],
  [
    'heilige-allianz',
    'Im September 1815 schlossen der Kaiser von Österreich, der König von Preußen und der russische Zar in Paris einen Vertrag. Weitere Mächte konnten ihm beitreten.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen der Heiligen Allianz von 1815 zeigen, dass die Monarchen sich als christliche Väter ihrer Völker verstehen und gemeinsam handeln wollen?',
      source: germanVersion('Franz I., Friedrich Wilhelm III., Alexander I.', 'Heilige Allianz, 26. September 1815, Art. 1', 1815, 'deutsche Fassung nach Frass, Quellenbuch zur österreichischen Geschichte III'),
      statement: 'Die Monarchen begründen gemeinsames Handeln mit väterlicher, christlich verstandener Herrschaft.',
      segments: [
        { text: 'Entsprechend den Worten der Heiligen Schrift, die alle Menschen heißt, einander als Brüder zu betrachten, werden die drei Monarchen vereinigt bleiben durch die Bande einer wahren und unauflöslichen Brüderlichkeit' },
        { text: 'und, indem sie sich als Landsleute ansehen, einander immer und überall Beistand, Unterstützung und Hilfe leisten;', evidence: true },
        { text: 'indem sie sich ihren Untertanen und Heeren gegenüber als Familienväter betrachten,', evidence: true },
        { text: 'werden sie jene in dem gleichen Geiste der Brüderlichkeit lenken, von dem sie erfüllt sind, um Religion, Frieden und Gerechtigkeit zu schützen.', evidence: true },
      ],
      solution: 'Gegenseitiger Beistand, Selbstbild als Familienväter, Lenkung zum Schutz von Religion, Frieden und Gerechtigkeit',
      explanation: 'Die Allianz kennt Untertanen, die gelenkt werden, keine mitentscheidenden Bürger. Die Zusage „immer und überall Beistand“ wurde später oft mit Eingriffen gegen Revolutionen verbunden.',
    }),
    'allianz',
  ],
  [
    'grossmaechte-karte',
    'Auf dem Kongress gaben die fünf größten Mächte den Ton an. Zu ihnen gehörte auch das eben besiegte Frankreich.',
    map({
      mode: 'select',
      map: 'europa-1815',
      names: true,
      question: 'Europa 1815: Tippe die fünf Großmächte der Pentarchie an.',
      regions: ['preussen', 'oesterreich', 'russland', 'grossbritannien', 'frankreich', 'spanien', 'schweden-norwegen', 'niederlande', 'daenemark', 'bayern'],
      targets: ['preussen', 'oesterreich', 'russland', 'grossbritannien', 'frankreich'],
      solution: 'Großbritannien, Frankreich, Österreich, Preußen, Russland',
      explanation: 'Fünf Mächte trugen die Ordnung. Frankreich wurde bald wieder einbezogen, statt dauerhaft ausgeschlossen zu werden.',
    }),
    'pentarchie',
  ],
  [
    'zeitstrahl',
    'Die Verhandlungen in Wien begannen im Herbst 1814 und liefen während der Rückkehr Napoleons weiter. Die Ordnung wurde in den folgenden Jahren ausgebaut.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der Friedensordnung nach 1814 auf den Zeitstrahl (Monat und Jahr).',
      axis: { unit: 'date', min: '1814-01-01', max: '1821-01-01', step: 'month' },
      events: [
        { label: 'Schlussakte des Kongresses', date: '1815-06-01', tolerance: 1 },
        { label: 'Karlsbader Beschlüsse', date: '1819-08-01', tolerance: 3 },
        { label: 'Erster Pariser Frieden', date: '1814-05-01', tolerance: 2 },
        { label: 'Aachener Kongress', date: '1818-10-01', tolerance: 3 },
      ],
      solution: 'Mai 1814, Juni 1815, Oktober 1818, August 1819',
      explanation: 'Frankreich wurde 1818 in Aachen wieder als Partner aufgenommen. Die Karlsbader Beschlüsse zeigen die innere Seite der Ordnung: Überwachung von Universitäten und Presse.',
    }),
  ],
  [
    'ausgleich-prinzipien',
    'Die Ordnung von 1815 stützte sich auf mehrere Grundsätze. Sie widersprechen sich in Einzelfällen.',
    match(
      'Wiener Ordnung: Welcher Grundsatz passt zur jeweiligen Maßnahme?',
      [
        ['Kein Staat erhält eine erdrückende Übermacht', 'Gleichgewicht'],
        ['Die vertriebene Dynastie der Bourbonen kehrt auf den Thron zurück', 'Legitimität'],
        ['Fürsten helfen einander gegen Revolutionen', 'Solidarität'],
        ['Wer ein Gebiet abgibt, wird an anderer Stelle entschädigt', 'Kompensation'],
      ],
      'Selbstbestimmung der Nationen',
      'Gleichgewicht und Legitimität standen nebeneinander. Wo sie kollidierten, wog oft das Interesse der Mächte.',
    ),
  ],
  [
    'schroeder',
    'Der Historiker Paul W. Schroeder deutete 1994 die Ordnung von 1815 als Bruch mit der Gleichgewichtspolitik des 18. Jahrhunderts. Er spricht von einem politischen Gleichgewicht aus Rechten, Sicherheit und Zufriedenheit der Staaten.',
    classify(
      'Schroeders Deutung: Passt der Befund eher zum alten Machtgleichgewicht oder zum neuen Gleichgewicht aus Rechten und Sicherheit?',
      ['altes Machtgleichgewicht', 'neues Gleichgewicht'],
      [
        ['Gebiete wechseln, damit jede Macht rechnerisch gleich stark bleibt', 0],
        ['Staaten rechnen jederzeit mit Krieg, um Zuwächse auszugleichen', 0],
        ['Der Besiegte wird nach wenigen Jahren wieder an den Beratungen beteiligt', 1],
        ['Mächte sprechen sich vor einseitigen Schritten untereinander ab', 1],
        ['Kleinere Staaten erhalten Bestandsschutz durch gemeinsame Zusagen', 1],
      ],
      'Schroeder betont Absprache, Zurückhaltung und Sicherheit. Andere sehen weiterhin vor allem Machtpolitik; die Befunde müssen abgewogen werden.',
    ),
    'schroeder',
  ],
  [
    'ursache-wirkung',
    'Regelungen von 1815 hatten Folgen, die sich erst später zeigten. Friedenssicherung und Unterdrückung lagen nahe beieinander.',
    cause(
      'Verbinde jede Regelung von 1815 mit ihrer Folge.',
      [
        ['Frankreich behält im Wesentlichen seine Grenzen von 1790', 'Die besiegte Macht muss die Ordnung nicht sofort umstürzen'],
        ['Die Fürsten verweigern weitgehend nationale Einigungen', 'Liberale und nationale Gruppen wenden sich gegen die Ordnung'],
        ['Die Mächte vereinbaren Kongresse zur Beratung', 'Krisen können vor einem Krieg besprochen werden'],
        ['Preußen erhält Gebiete am Rhein', 'Ein starker Nachbar steht an Frankreichs Ostgrenze'],
      ],
      'Mäßigung nach außen und Druck nach innen gehörten zusammen.',
    ),
    'folgen',
  ],
  [
    'restauration-debatte',
    'Historikerinnen und Historiker bewerten die Ordnung unterschiedlich: als Restauration oder als Friedensleistung. Der Maßstab entscheidet über das Urteil.',
    classify(
      'Bewerte die Wiener Ordnung: Welches Argument stützt das Urteil „Friedensleistung“, welches das Urteil „Restauration“?',
      ['Friedensleistung', 'Restauration'],
      [
        ['Jahrzehntelang führten die Großmächte keinen Krieg gegeneinander', 0],
        ['Pressezensur und Überwachung der Universitäten', 1],
        ['Die besiegte Macht wurde nicht gedemütigt', 0],
        ['Fürstliche Herrschaft wurde gegen Forderungen nach Verfassungen gestützt', 1],
        ['Konflikte wurden in Konferenzen verhandelt', 0],
      ],
      'Beide Urteile haben Befunde. Eine Bilanz wird genauer, wenn sie Maßstab und Zeitraum nennt.',
    ),
    'debatte',
  ],
  [
    'napoleon-rueckkehr',
    'Im März 1815 kehrte Napoleon von der Insel Elba nach Frankreich zurück. Die Verhandlungen in Wien liefen weiter.',
    mc(
      'Napoleon kehrt 1815 während des Kongresses zurück, die Mächte schließen sich erneut zusammen und besiegen ihn bei Waterloo. Was folgt für die Friedensordnung?',
      'Die Sorge vor französischer Vorherrschaft band die Mächte, Frankreich blieb aber Teil des Systems.',
      [
        'Die Mächte verwarfen ihre Mäßigung und entzogen Frankreich die Stellung als Großmacht.',
        'Die Mächte teilten Frankreich nun unter sich auf, um die Gefahr zu beseitigen.',
        'Frankreich wurde dauerhaft aus allen Beratungen der Mächte ausgeschlossen.',
      ],
      'Der Zweite Pariser Frieden war härter als der erste, ließ Frankreich aber als Staat bestehen.',
    ),
    'rueckkehr',
  ],
  [
    'teilnehmer',
    'In Wien entschieden vor allem wenige Staatsmänner und Monarchen. Viele Fragen betrafen Menschen, die nicht vertreten waren.',
    multi(
      'Wer war an den Entscheidungen des Wiener Kongresses 1814/15 nicht beteiligt? Wähle alle zutreffenden.',
      [
        'Gewählte Vertreter der Bevölkerungen.',
        'Die nationale Bewegung als Verhandlungspartei.',
      ],
      [
        'Ein Bevollmächtigter des französischen Königs.',
        'Der russische Zar mit seinen Beratern.',
        'Ein Minister für das Kaisertum Österreich.',
      ],
      'Talleyrand für Frankreich und Metternich für Österreich verhandelten mit. Mitbestimmung der Völker gab es nicht.',
    ),
    'teilnehmer',
  ],
  [
    'vergleich-1919',
    'Friedensordnungen lassen sich vergleichen, wenn man dieselben Fragen stellt. Eine Frage ist, wie der Besiegte behandelt wird.',
    mc(
      'Vergleiche 1815 und 1919 unter der Frage „Konnte der Besiegte mitverhandeln?“. Welche Folgerung ist vorsichtig genug?',
      'Die Einbeziehung 1815 erleichterte Zustimmung, erklärt die lange Stabilität aber nicht allein.',
      [
        'Weil Frankreich 1815 mitverhandelte, erklärt das allein die Jahrzehnte ohne Großmachtkrieg.',
        'Weil Deutschland 1919 nicht verhandelte, war der nächste Krieg schon angelegt.',
        'Die Teilnahme erklärt nichts, weil sich 1815 und 1919 gar nicht vergleichen lassen.',
      ],
      'Einbindung ist ein Faktor neben Interessen, Wirtschaft und Innenpolitik.',
    ),
    'vergleich',
  ],
  [
    'reihenfolge',
    'Zwischen 1814 und 1820 entstand schrittweise ein Gefüge von Verträgen. Die Reihenfolge zeigt den Übergang von Krieg zu Absprache.',
    sort(
      'Ordne die Schritte zur Friedensordnung nach der Zeit (früheste zuerst).',
      [
        'Erster Pariser Frieden mit Frankreich',
        'Napoleon kehrt von Elba zurück',
        'Schlussakte des Wiener Kongresses',
        'Niederlage bei Waterloo',
        'Vertrag der Heiligen Allianz',
      ],
      'Die Schlussakte wurde wenige Tage vor Waterloo unterzeichnet; die Heilige Allianz folgte im September.',
    ),
    'reihe',
  ],
  [
    'gebiete',
    'Gebiete wurden 1815 oft getauscht, um Verluste auszugleichen. Sachsen war davon stark betroffen.',
    match(
      'Gebietsentscheidungen 1815: Ordne jedem Staat zu, was er erhielt oder verlor.',
      [
        ['Preußen', 'Rheinland, Westfalen und ein großer Teil Sachsens'],
        ['Österreich', 'Stellung in Norditalien statt der südlichen Niederlande'],
        ['Russland', 'Großteil des Herzogtums Warschau als Königreich Polen'],
        ['Niederlande', 'Zuwachs um die ehemals österreichischen Gebiete mit Brüssel'],
      ],
      'Wiederherstellung als unabhängiger Staat in den Grenzen vor den Teilungen',
      'Die Niederlande wurden als Puffer gegen Frankreich gestärkt. Über Menschen und ihre Wünsche entschied der Gebietstausch kaum.',
    ),
  ],
  [
    'bund-nation',
    'Der Deutsche Bund umfasste Staaten mit eigenen Fürsten und freie Städte. Österreich und Preußen gehörten nur mit einem Teil ihres Gebiets dazu.',
    classify(
      'Deutscher Bund 1815: Was leistete er, und was leistete er nicht?',
      ['leistete', 'leistete nicht'],
      [
        ['Gegenseitiger Beistand gegen Angriffe auf Bundesgebiet', 0],
        ['Ein Parlament, das die Bevölkerung wählt', 1],
        ['Ein gemeinsames Gremium der Regierungen in Frankfurt', 0],
        ['Ein einheitlicher deutscher Nationalstaat', 1],
        ['Zusicherung der Unabhängigkeit der Einzelstaaten', 0],
      ],
      'Der Bund sicherte die Einzelstaaten, erfüllte aber keine nationalen und liberalen Erwartungen.',
    ),
    'bund',
  ],
  [
    'sachsen-frage',
    'Preußen wollte 1814 ganz Sachsen, Österreich und Großbritannien lehnten das ab. Der Streit brachte den Kongress an den Rand eines neuen Krieges.',
    mc(
      'Die „sächsisch-polnische Frage“ endet 1815 mit der Teilung Sachsens. Was zeigt das über das Prinzip des Ausgleichs?',
      'Ausgleich hieß Kompromiss zwischen Mächten, auch auf Kosten eines Staates.',
      [
        'Ausgleich hieß, dass die Bevölkerung Sachsens über die Teilung abstimmte.',
        'Ausgleich hieß, dass Preußen ganz verzichtete und Sachsen ungeteilt blieb.',
        'Ausgleich hieß, dass Sachsen ganz an Österreich fiel, um Preußen zu begrenzen.',
      ],
      'Der Kompromiss entschärfte den Konflikt der Mächte; die Betroffenen wurden nicht gefragt.',
    ),
    'sachsen',
  ],
])

// ---------------------------------------------------------------------------
// A3.5  Bismarcks Bündnisse und die Berliner Konferenz
// ---------------------------------------------------------------------------
const AKTEURE = topic('akteure', 'Kissinger Diktat', [
  [
    'kissingen',
    'Im Sommer 1877, während einer Krise auf dem Balkan, diktierte Bismarck in Bad Kissingen Grundgedanken seiner Außenpolitik. Das Diktat war nicht für die Öffentlichkeit bestimmt.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen des Kissinger Diktats von 1877 zeigen, dass Bismarck Sicherheit durch die Beziehungen der anderen Mächte untereinander suchte?',
      context: 'Vertrauliches Diktat, niedergeschrieben von Herbert von Bismarck.',
      source: original('Otto von Bismarck', 'Diktat in Kissingen, 15. Juni 1877', 1877, 'Die große Politik der europäischen Kabinette, Bd. 2, Nr. 294'),
      statement: 'Deutschland soll von der Rivalität und Bedürftigkeit der anderen profitieren, nicht durch Gebietsgewinn.',
      segments: [
        { text: 'Ein französisches Blatt sagte neulich von mir, ich hätte „le cauchemar des coalitions“ [den Albtraum der Bündnisse];' },
        { text: 'diese Art Alp wird für einen deutschen Minister noch lange, und vielleicht immer, ein sehr berechtigter bleiben.' },
        { text: '[…] das Bild […], welches mir vorschwebt: nicht das irgend eines Ländererwerbes, sondern das einer politischen Gesamtsituation,', evidence: true },
        { text: 'in welcher alle Mächte außer Frankreich unser bedürfen,', evidence: true },
        { text: 'und von Koalitionen gegen uns durch ihre Beziehungen zueinander nach Möglichkeit abgehalten werden.', evidence: true },
      ],
      solution: 'Kein Ländererwerb, sondern eine Lage, in der die anderen Deutschland brauchen und durch ihre Beziehungen Bündnisse gegen es vermeiden',
      explanation: 'Der Alptraum ist die Koalition. Die Lösung sucht Bismarck in einem Gefüge aus Abhängigkeiten, ohne selbst Gebiete anzustreben.',
    }),
    'kissingen',
  ],
  [
    'kongoakte',
    'Von November 1884 bis Februar 1885 verhandelten in Berlin europäische Mächte und die USA über Afrika. Vertreter der afrikanischen Bevölkerung waren nicht geladen.',
    source({
      mode: 'text',
      question: 'Analysiere die Generalakte der Berliner Konferenz von 1885: Welche Bestimmungen erklären Schutzabsichten, welche regeln die Ansprüche der Mächte untereinander?',
      context: 'Die Akte entstand ohne Beteiligung der betroffenen Bevölkerung.',
      source: germanVersion('Signatarmächte', 'General-Akte der Berliner Konferenz, Art. 6, 34 und 35', 1885, 'Deutsches Reichsgesetzblatt 1885, S. 215 ff.'),
      categories: ['Schutzabsicht', 'Ansprüche'],
      segments: [
        { text: 'Alle Mächte, welche in den gedachten Gebieten Souveränitätsrechte oder einen Einfluß ausüben, verpflichten sich, die Erhaltung der eingeborenen Bevölkerung und die Verbesserung ihrer sittlichen und materiellen Lebenslage zu überwachen […]', category: 'Schutzabsicht' },
        { text: '[…] und an der Unterdrückung der Sklaverei […] mitzuwirken […]', category: 'Schutzabsicht' },
        { text: 'Christliche Missionare, Gelehrte, Forscher, sowie ihr Gefolge […] bilden gleichfalls den Gegenstand eines besonderen Schutzes.' },
        { text: 'Diejenige Macht, welche in Zukunft von einem Gebiete an der Küste des afrikanischen Festlandes […] Besitz ergreift […] wird den betreffenden Akt mit einer […] Anzeige begleiten, um dieselben in den Stand zu setzen, gegebenenfalls ihre Reklamationen geltend zu machen.', category: 'Ansprüche' },
        { text: 'Die Signatärmächte […] anerkennen die Verpflichtung, in den von ihnen an den Küsten des afrikanischen Kontinents besetzten Gebieten das Vorhandensein einer Obrigkeit zu sichern […]', category: 'Ansprüche' },
      ],
      solution: 'Schutzabsicht: Lebenslage, Sklaverei; Ansprüche: Anzeige von Besitzergreifungen, Obrigkeit in Küstengebieten',
      explanation: 'Die Schutzformeln stehen neben Regeln, die den Wettlauf um Afrika ordnen. Die Wortwahl der Quelle entspricht der Zeit und ist herabsetzend; die Gewalt der Kolonialherrschaft bleibt im Text unsichtbar.',
    }),
    'kongo',
  ],
  [
    'zeitstrahl',
    'Bismarcks Vertragspolitik zog sich über ein Jahrzehnt. Die Abkommen bauten aufeinander auf und wurden erneuert.',
    timeline({
      mode: 'place',
      question: 'Lege die Verträge und Konferenzen der Bismarckzeit auf den Zeitstrahl.',
      axis: { min: 1875, max: 1891, step: 1, tickStep: 5 },
      events: [
        { label: 'Berliner Kongress zum Balkan', year: 1878, tolerance: 0 },
        { label: 'Dreibund mit Italien', year: 1882, tolerance: 1 },
        { label: 'Berliner Kongo-Konferenz', year: 1884, tolerance: 1 },
        { label: 'Rückversicherung mit Russland', year: 1887, tolerance: 1 },
      ],
      solution: '1878, 1882, 1884, 1887',
      explanation: 'Zwischen Balkankrise und Rückversicherung liegt die Phase, in der Deutschland sich an vielen Stellen absicherte.',
    }),
  ],
  [
    'buendnisse-karte',
    'Das Bündnissystem verband Deutschland mit mehreren Mächten. Eine davon sollte isoliert bleiben.',
    map({
      mode: 'color',
      map: 'europa-1871',
      names: true,
      question: 'Europa um 1887: Färbe die Staaten danach, ob sie um 1887 durch ein Bündnis oder einen Sicherheitsvertrag mit Deutschland verbunden waren oder ob Bismarcks Politik sie isolieren wollte.',
      regions: ['oesterreich-ungarn', 'italien', 'russland', 'frankreich', 'spanien', 'griechenland', 'schweden', 'niederlande'],
      categories: ['Vertragspartner', 'isoliert'],
      answers: { Vertragspartner: ['oesterreich-ungarn', 'italien', 'russland'], isoliert: ['frankreich'] },
      solution: 'Vertragspartner: Österreich-Ungarn, Italien, Russland; isoliert: Frankreich',
      explanation: 'Zweibund, Dreibund und Rückversicherungsvertrag banden drei Mächte; Frankreich sollte ohne Verbündete bleiben.',
    }),
    'buendnisse',
  ],
  [
    'ursache-wirkung',
    'Bismarcks Schritte antworteten auf bestimmte Lagen. Jede Antwort hatte Nebenfolgen.',
    cause(
      'Verbinde jede Lage in Bismarcks Außenpolitik mit seiner Antwort.',
      [
        ['Gefahr eines französisch-russischen Zusammengehens', 'Verträge halten Russland an Deutschland gebunden'],
        ['Österreichisch-russische Rivalität auf dem Balkan', 'Deutschland vermittelt 1878 und vermeidet, sich festzulegen'],
        ['Furcht Italiens vor Isolation im Mittelmeer', 'Dreibund mit Deutschland und Österreich-Ungarn'],
        ['Koloniale Ansprüche stoßen in Westafrika aufeinander', 'Eine Konferenz in Berlin vereinbart Regeln'],
      ],
      'Das System war beweglich und kompliziert. Es setzte voraus, dass die Vertragspartner Widersprüche hinnahmen.',
    ),
    'lagen',
  ],
  [
    'vertraege-inhalt',
    'Die Verträge hatten verschiedene Bedingungen. Manche waren geheim. Bismarck wollte damit Frankreich isolieren und einen Zweifrontenkrieg vermeiden.',
    match(
      'Ordne jedem Vertrag der Bismarckzeit seinen Kern zu.',
      [
        ['Zweibund 1879', 'Beistand bei einem russischen Angriff auf Deutschland oder Österreich-Ungarn'],
        ['Dreibund 1882', 'Italien tritt hinzu, vor allem gegen Frankreich gerichtet'],
        ['Rückversicherungsvertrag 1887', 'Neutralität zwischen Deutschland und Russland in bestimmten Kriegsfällen'],
        ['Generalakte 1885', 'Regeln für Handel und Besitzergreifung in Afrika'],
      ],
      'Deutschland garantiert die Grenzen Frankreichs',
      'Die Verträge griffen ineinander. Der Rückversicherungsvertrag widersprach in seiner Wirkung teils den Bindungen an Österreich-Ungarn.',
    ),
  ],
  [
    'akteure-interessen',
    'Außenpolitik hat mehrere Akteure mit eigenen Zielen. Sie passen nicht immer zusammen.',
    classify(
      'Berliner Konferenz 1884/85: Wessen Interesse beschreibt die Aussage?',
      ['Leopold II.', 'Großbritannien', 'Bevölkerung Afrikas'],
      [
        ['Ein Gebiet am Kongo unter persönlicher Herrschaft erwerben', 0],
        ['Freien Handel und die eigene Stellung am Niger sichern', 1],
        ['Über Land, Leben und Herrschaft selbst entscheiden', 2],
        ['Den eigenen Besitz als humanitäres Werk darstellen', 0],
        ['Nicht zum Gegenstand fremder Verträge werden', 2],
      ],
      'Die Mächte verhandelten über Menschen, ohne sie zu beteiligen. Die Herrschaft im Kongo wurde später für ihre extreme Gewalt angeklagt.',
    ),
    'interessen',
  ],
  [
    'koloniale-gewalt',
    'Die Konferenz in Berlin teilte Afrika nicht in Grenzen auf. Sie legte Regeln fest, unter denen Mächte Ansprüche erhoben.',
    mc(
      'Die Generalakte von 1885 enthält Regeln, aber keine Karte mit Grenzen Afrikas. Welches Urteil über ihre Wirkung ist gedeckt?',
      'Sie ordnete die Konkurrenz der Mächte und beschleunigte den Zugriff auf Afrika mit.',
      [
        'Sie bremste den Zugriff auf Afrika, weil Besitzergreifungen nun angezeigt werden mussten.',
        'Sie teilte den Kontinent in Berlin auf, sodass spätere Eroberungen kaum noch nötig waren.',
        'Sie blieb folgenlos, weil sie nur den Handel an Kongo und Niger regelte.',
      ],
      'Die Grenzen entstanden in zahlreichen späteren Verträgen und Eroberungen. Widerstand der Bevölkerung wurde gewaltsam niedergeschlagen.',
    ),
    'gewalt',
  ],
  [
    'system-urteil',
    'Bismarck wurde 1890 entlassen. Der Rückversicherungsvertrag mit Russland wurde nicht verlängert.',
    mc(
      'Bismarcks Verträge waren teils geheim, teils widersprüchlich und hingen an seinem Geschick. Wie tragfähig war dieses System?',
      'Es half zeitweise, Krieg zu vermeiden, war aber ohne ständige Pflege schwer zu halten.',
      [
        'Es war zwar verwickelt, lief aber auch ohne Bismarck weiter, weil die Verträge sich stützten.',
        'Es war zwar geheim, löste aber die Gegensätze auf dem Balkan und zu Frankreich.',
        'Es wirkte zwar anfangs, scheiterte aber 1887, weil Russland den Zweibund aufhob.',
      ],
      'Ohne Erneuerung 1890 näherten sich Russland und Frankreich an; 1892 bis 1894 folgte ihr Bündnis.',
    ),
    'system',
  ],
  [
    'makler',
    'Im Februar 1878 sprach Bismarck im Reichstag über den Krieg zwischen Russland und dem Osmanischen Reich und über die bevorstehenden Verhandlungen. Deutschland hatte im Orient nach eigener Darstellung kein direktes Interesse.',
    source({
      mode: 'text',
      question: 'Analysiere Bismarcks Reichstagsrede vom Februar 1878: Welche Sätze begründen, warum er Russland nicht unter Druck setzen will, welche beschreiben die Rolle beim Friedensschluss?',
      context: 'Öffentliche Rede vor dem Reichstag, 19. Februar 1878.',
      source: original('Otto von Bismarck', 'Rede im Reichstag über die orientalische Frage, 19. Februar 1878', 1878, 'nach Hottinger’s Volksblatt 1878, S. 67 f. (Wikisource)'),
      categories: ['Zurückhaltung', 'Vermittlerrolle'],
      segments: [
        { text: 'Es gibt in Rußland erhebliche Parteien, die Deutschland nicht lieben und die glücklicherweise nicht am Ruder sind, die aber auch nicht unglücklich sein würden, wenn sie ans Ruder kämen.', category: 'Zurückhaltung' },
        { text: '[…] wir werden niemals die Verantwortung übernehmen, eine sichere, seit Menschenaltern erprobte Freundschaft einer großen, mächtigen Nachbarnation dem Kitzel, eine Richterrolle in Europa zu spielen, aufzuopfern.', category: 'Zurückhaltung' },
        { text: 'Die Vermittelung des Friedens denke ich mir nicht so, daß wir nun bei divergirenden […] Ansichten den Schiedsrichter spielen und sagen: So soll es sein, und dahinter steht die Macht des Deutschen Reichs […]', category: 'Vermittlerrolle' },
        { text: '[…] sondern ich denke sie mir bescheidener, ja […] mehr die eines ehrlichen Maklers, der das Geschäft wirklich zu Stande bringen will.', category: 'Vermittlerrolle' },
      ],
      solution: 'Zurückhaltung: deutschfeindliche Kräfte in Russland nicht stärken, alte Freundschaft nicht für eine Richterrolle opfern; Vermittlerrolle: kein Schiedsrichter mit Machtdruck, sondern Makler',
      explanation: 'Bismarck stellt Deutschland öffentlich als uneigennützigen Vermittler dar. Ob Russland das Ergebnis so empfand, zeigt die Rede nicht.',
    }),
    'makler',
  ],
  [
    'balkan',
    'Auf dem Berliner Kongress 1878 verhandelten die Mächte über den Balkan. Russland fühlte sich um Teile seines Erfolgs gebracht.',
    multi(
      'Welche Folgen hatte der Berliner Kongress von 1878 für die spätere Außenpolitik? Wähle alle zutreffenden.',
      [
        'In Russland entstand Verstimmung gegen Deutschland.',
        'Deutschland schloss 1879 den Zweibund mit Österreich-Ungarn.',
      ],
      [
        'Russland und Österreich-Ungarn einigten sich dauerhaft über den Balkan.',
        'Die Grenzen auf dem Balkan blieben danach bis 1914 unverändert.',
        'Russland und Frankreich schlossen noch im selben Jahr ein Militärbündnis.',
      ],
      'Die Entscheidungen entschärften eine Krise, legten aber neue Spannungen an.',
    ),
    'kongress78',
  ],
  [
    'sortieren',
    'Bündnisse und Konferenzen folgten einander. Das Ende der Ära Bismarcks brachte einen Kurswechsel.',
    sort(
      'Ordne die Schritte der Bismarckzeit und kurz danach nach der Zeit (früheste zuerst).',
      [
        'Der Berliner Kongress berät über den Balkan',
        'Deutschland und Österreich-Ungarn schließen den Zweibund',
        'Italien tritt zum Dreibund hinzu',
        'Deutschland und Russland schließen den Rückversicherungsvertrag',
        'Der Rückversicherungsvertrag läuft ohne Erneuerung aus',
      ],
      '1878, 1879, 1882, 1887 und 1890: Mit der Entlassung Bismarcks änderte sich auch die Vertragspolitik.',
    ),
    'reihe',
  ],
  [
    'rueckversicherung',
    'Seit 1879 war Deutschland mit Österreich-Ungarn verbündet. 1887 schloss Berlin zusätzlich einen geheimen Vertrag mit Russland.',
    mc(
      'Warum schloss Bismarck 1887 neben dem Bündnis mit Österreich-Ungarn den Rückversicherungsvertrag mit Russland?',
      'Russland sollte sich bei einem Konflikt nicht an die Seite Frankreichs stellen.',
      [
        'Österreich-Ungarn sollte aus dem Zweibund gedrängt und durch Russland ersetzt werden.',
        'Russland sollte Deutschland bei einem Angriff auf Frankreich mit Truppen unterstützen.',
        'Die Balkanfrage sollte in einem gemeinsamen Bündnis mit Frankreich gelöst werden.',
      ],
      'Der Vertrag sollte den Alptraum eines Krieges an zwei Fronten bannen. Er ließ sich mit den Zusagen an Wien nur schwer vereinbaren.',
    ),
    'alp',
  ],
  [
    'quelle-zweck',
    'Bismarcks Diktat von 1877 und seine Verträge passen nicht in allem zusammen. Gerade das ist für das Urteil wichtig.',
    mc(
      'Das Kissinger Diktat von 1877 nennt als Ziel, Koalitionen gegen Deutschland zu verhindern. Was kann es NICHT belegen?',
      'Wie die anderen Regierungen Bismarcks Politik tatsächlich aufnahmen.',
      [
        'Welche Gefahr Bismarck 1877 für das Reich besonders fürchtete.',
        'Dass er damals keine Gebietserweiterung als Ziel beschrieb.',
        'Dass er Rivalitäten anderer Mächte als nützlich ansah.',
      ],
      'Ein vertrauliches Diktat zeigt Absichten des Verfassers. Wirkung und Reaktionen brauchen andere Quellen.',
    ),
    'quelle-zweck',
  ],
  [
    'offen-geheim',
    'Ein Teil der Abkommen blieb der Öffentlichkeit verborgen. Das hatte Vor- und Nachteile.',
    classify(
      'Geheimdiplomatie bei Bismarck: Spricht die Aussage für oder gegen Geheimhaltung?',
      ['dafür', 'dagegen'],
      [
        ['Regierungen können Zugeständnisse machen, ohne das Gesicht zu verlieren', 0],
        ['Ein Parlament kann Verpflichtungen nicht prüfen', 1],
        ['Partner erfahren nicht, welche Zusagen an andere gelten', 1],
        ['Der Gegner kann die Lücken eines Bündnisses nicht leicht ausnutzen', 0],
        ['Entdeckte Geheimklauseln zerstören Vertrauen', 1],
      ],
      'Geheimhaltung schafft Spielraum und untergräbt Vertrauen. Nach 1918 wurde offene Diplomatie gefordert.',
    ),
    'geheim',
  ],
])

// ---------------------------------------------------------------------------
// A3.6  Wege in den Ersten Weltkrieg
// ---------------------------------------------------------------------------
const FALL1 = topic('fallstudie-1', 'Imperialismus', [
  [
    'buelow',
    'Im Dezember 1897 begründete der Staatssekretär des Auswärtigen, Bernhard von Bülow, im Reichstag die Besetzung der chinesischen Bucht von Kiautschou. Die Rede wurde mit Beifall aufgenommen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen der Rede Bülows von 1897 erheben einen Anspruch auf Gleichrangigkeit mit den anderen Mächten?',
      source: original('Bernhard von Bülow', 'Rede im Reichstag, 6. Dezember 1897', 1897, 'Stenographische Berichte, IX. Legislaturperiode, V. Session, Bd. 1, S. 60'),
      statement: 'Deutschland beansprucht, mit den anderen Mächten auf Augenhöhe zu stehen.',
      segments: [
        { text: 'Die Zeiten, wo der Deutsche dem einen seiner Nachbarn die Erde überließ, dem anderen das Meer und sich selbst den Himmel reservirte, […] – diese Zeiten sind vorüber.', evidence: true },
        { text: 'Die Entsendung unserer Kreuzerdivision nach der Kiaotschaubucht und die Besetzung dieser Bucht ist erfolgt einerseits, um für die Ermordung deutscher und katholischer Missionare volle Sühne […] zu erlangen.' },
        { text: 'Wir müssen verlangen, daß der deutsche Missionar und der deutsche Unternehmer, die deutschen Waaren, die deutsche Flagge und das deutsche Schiff in China geradeso geachtet werden, wie diejenigen anderer Mächte.', evidence: true },
        { text: 'Mit einem Worte: wir wollen niemand in den Schatten stellen, aber wir verlangen auch unseren Platz an der Sonne.', evidence: true },
      ],
      solution: 'Ende der Selbstbeschränkung, gleiche Achtung deutscher Interessen, Forderung nach einem Platz an der Sonne',
      explanation: 'Die Rede tritt friedlich auf und beansprucht zugleich Weltmachtrang. China kommt als handelnde Seite nicht vor.',
    }),
    'buelow',
  ],
  [
    'crowe',
    'Eyre Crowe, ein Beamter des britischen Außenministeriums, verfasste 1907 eine Denkschrift über die Beziehungen zu Frankreich und Deutschland. Sie wurde innerhalb der Regierung gelesen.',
    source({
      mode: 'text',
      question: 'Vergleiche die britische Denkschrift von 1907 mit der deutschen Aufzeichnung von 1900: Welche Sätze beschreiben Englands Lage und Rolle als Seemacht, welche nennen ein deutsches Mittel gegen England?',
      source: translated('Eyre Crowe', 'Memorandum on the Present State of British Relations with France and Germany', 1907, 'englischer Text von 1907'),
      categories: ['Englands Lage', 'deutsches Mittel'],
      segments: [
        { text: '[Den gewaltigen Einfluss überlegener Seemacht] bestreitet heute niemand.' },
        { text: 'Die Seemacht ist wirksamer als die Landmacht, weil sie ebenso allgegenwärtig ist wie das Element, in dem sie sich bewegt.', category: 'Englands Lage' },
        { text: 'England muss der natürliche Feind jedes Landes sein, das die Unabhängigkeit anderer bedroht, und der natürliche Beschützer der schwächeren Staaten.', category: 'Englands Lage' },
      ],
      second: {
        source: original('Reichsmarineamt, Etatsabteilung', '„Die Sicherung Deutschlands gegen einen englischen Angriff“, Entwurf, Februar', 1900, 'Bundesarchiv-Militärarchiv RM 3/6657'),
        segments: [
          { text: 'Ist es für uns möglich, eine Schlachtflotte herzustellen, die im Stande ist, der heimischen Schlachtflotte Englands mit Erfolg entgegenzutreten, […] so sind wir gegen einen Angriff Englands gesichert.', category: 'deutsches Mittel' },
          { text: 'Die Zahlen der Nachweisung 1 bringen den Beweis, daß diese Möglichkeit für uns vorliegt.' },
          { text: 'Das Minus an Tonnengehalt […] soll durch besonders gute Ausbildung des Personals u[nd] in der taktischen Schulung im großen Verbande ausgeglichen werden.', category: 'deutsches Mittel' },
        ],
      },
      solution: 'Englands Lage: Wirkung der Seemacht, Rolle als Beschützer schwächerer Staaten; deutsches Mittel: starke Schlachtflotte, bessere Ausbildung',
      explanation: 'Beide Seiten sprechen von Sicherheit und deuten dieselbe Flotte entgegengesetzt: als Abschreckung bzw. als Bedrohung. Das ist der Kern eines Sicherheitsdilemmas.',
    }),
    'flotte',
  ],
  [
    'flotte-logik',
    'Das Reichsmarineamt unter Tirpitz plante um 1900 eine Schlachtflotte, die kleiner als die britische bleiben sollte. Trotzdem sollte sie politisch wirken.',
    cause(
      'Verfolge den „Risikogedanken“ der deutschen Flottenplanung um 1900: Verbinde jede Annahme mit dem, was daraus folgen sollte.',
      [
        ['Die eigene Flotte bleibt kleiner als die britische', 'Ein Sieg über England ist nicht das erste Ziel'],
        ['Ein Kampf würde auch die britische Flotte schwer treffen', 'London soll vor einem Angriff zurückschrecken'],
        ['England muss Schiffe in vielen Weltgegenden halten', 'In der Nordsee soll der Abstand kleiner ausfallen'],
        ['Deutschland gilt dadurch als gefährlicher Gegner', 'Andere Mächte sollen es als Bündnispartner höher schätzen'],
      ],
      'Die Rechnung setzte darauf, dass Großbritannien nachgibt. Stattdessen baute es stärker und näherte sich Frankreich und Russland an.',
    ),
    'flotte-zahl',
  ],
  [
    'balkan-karte',
    'Der Balkan war um 1912 Schauplatz zweier Kriege. Die Gegner waren zunächst das Osmanische Reich und eine Allianz kleinerer Staaten.',
    map({
      mode: 'select',
      map: 'europa-1914',
      names: true,
      question: 'Erster Balkankrieg 1912: Welche Staaten griffen als Balkanbund das Osmanische Reich an? Tippe alle an.',
      regions: ['bulgarien', 'serbien', 'montenegro', 'griechenland', 'rumaenien', 'italien', 'oesterreich-ungarn', 'russland'],
      targets: ['bulgarien', 'serbien', 'montenegro', 'griechenland'],
      solution: 'Bulgarien, Serbien, Montenegro, Griechenland',
      explanation: 'Der Krieg drängte das Osmanische Reich fast ganz aus Europa; im Streit um die Beute folgte 1913 ein zweiter Krieg.',
    }),
    'balkan',
  ],
  [
    'zeitstrahl',
    'Zwischen 1904 und 1913 folgten Krisen und neue Verständigungen aufeinander. Jede veränderte das Verhältnis der Mächtegruppen.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Zeit vor 1914 auf den Zeitstrahl.',
      axis: { min: 1902, max: 1915, step: 1, tickStep: 4 },
      events: [
        { label: 'Entente cordiale', year: 1904, tolerance: 0 },
        { label: 'Britisch-russische Verständigung', year: 1907, tolerance: 0 },
        { label: 'Zweite Marokkokrise', year: 1911, tolerance: 0 },
        { label: 'Erster Balkankrieg', year: 1912, tolerance: 0 },
      ],
      solution: '1904, 1907, 1911, 1912',
      explanation: 'Die Verständigungen Großbritanniens mit Frankreich und Russland veränderten die Lage für das Deutsche Reich grundlegend.',
    }),
  ],
  [
    'ebenen',
    'Die Ursachenforschung unterscheidet verschiedene Ebenen. Sie erklären, warum ein Anlass so weit wirken konnte.',
    classify(
      'Wege zum Krieg bis Juni 1914: Ordne jeden Befund einem Faktor zu.',
      ['Imperialismus', 'Nationalismus', 'Rüstung'],
      [
        ['Mächte streiten um Kolonien und Einflusszonen', 0],
        ['Slawische Bewegungen auf dem Balkan wollen Grenzen nach Völkern ziehen', 1],
        ['Ein Flottengesetz beschließt den Bau vieler Schlachtschiffe', 2],
        ['Frankreich verlängert die Dienstzeit, um mehr Soldaten zu haben', 2],
        ['In Österreich-Ungarn fordern Völker eigene Rechte', 1],
        ['Deutsche Banken und Firmen drängen in den Nahen Osten', 0],
      ],
      'Die Faktoren wirkten zusammen; keiner allein erklärt den Krieg.',
    ),
    'faktoren',
  ],
  [
    'ursache-wirkung',
    'Krisen vor 1914 liefen über mehrere Stufen. Ein Schritt veränderte jeweils die nächste Lage.',
    cause(
      'Verbinde jedes Ereignis vor 1914 mit seiner Wirkung.',
      [
        ['Deutscher Flottenbau', 'Großbritannien sieht seine Seeherrschaft bedroht und baut mehr Schiffe'],
        ['Österreich-Ungarn annektiert 1908 Bosnien', 'Serbien und Russland sind verbittert'],
        ['Deutsches Auftreten in den Marokkokrisen', 'Großbritannien und Frankreich rücken enger zusammen'],
        ['Niederlagen des Osmanischen Reiches', 'Serbien wird größer und selbstbewusster'],
      ],
      'Jeder Schritt erhöhte die Spannung, ohne den Krieg zwingend zu machen.',
    ),
    'kette',
  ],
  [
    'begriffe',
    'Manche Begriffe beschreiben Politik, andere sind zugleich Deutungen. Für die Zeit vor 1914 sind vier wichtig.',
    match(
      'Ordne den Begriffen zur Vorgeschichte 1914 ihre Bedeutung zu.',
      [
        ['Weltpolitik', 'Anspruch des Deutschen Reiches auf Einfluss in allen Erdteilen'],
        ['Entente', 'Verständigung, die Streitfragen regelt, ohne ein förmliches Bündnis zu sein'],
        ['Annexion', 'Einverleibung eines fremden Gebiets in den eigenen Staat'],
        ['Sicherheitsdilemma', 'Eigene Rüstung aus Furcht weckt beim Gegner dieselbe Furcht'],
      ],
      'Verzicht aller Mächte auf Gewalt durch einen Vertrag',
      'Die Entente von 1904 war kein Militärbündnis; trotzdem band sie politisch.',
    ),
  ],
  [
    'theorien',
    'Der Begriff Imperialismus wurde verschieden erklärt: wirtschaftlich, innenpolitisch oder aus Konkurrenz der Mächte. Die Ansätze setzen verschiedene Schwerpunkte.',
    classify(
      'Imperialismus erklären: Welcher Ansatz spricht aus der Aussage?',
      ['wirtschaftlich', 'innenpolitisch', 'Machtkonkurrenz'],
      [
        ['Kapital sucht neue Anlage- und Absatzgebiete', 0],
        ['Außenerfolge sollen innere Spannungen überdecken', 1],
        ['Staaten handeln aus Sorge, die Konkurrenz könnte schneller sein', 2],
        ['Industrie braucht Rohstoffe, die im Inland fehlen', 0],
        ['Ein Ansehensgewinn soll die bestehende Ordnung stützen', 1],
      ],
      'Kein Ansatz allein erklärt alles. Sie ergänzen sich und lassen sich an Quellen prüfen.',
    ),
    'theorie',
  ],
  [
    'urteil',
    'Vor 1914 gab es Krisen, die ohne Krieg endeten. Das gilt für die Marokkokrisen ebenso wie für den Balkan 1912/13.',
    mc(
      'Befund: Mehrere Krisen zwischen 1905 und 1913 endeten ohne großen Krieg. Welches Urteil über die Ursachen ist gedeckt?',
      'Die Spannungen erhöhten das Risiko, machten den Krieg aber nicht unausweichlich.',
      [
        'Weil Krisen friedlich endeten, erklärt sich 1914 allein aus dem Attentat.',
        'Jede Krise machte den nächsten Ausweg unmöglich, sodass 1914 nur noch der Anlass fehlte.',
        'Die friedlichen Lösungen zeigen, dass die Bündnisse Kriege zuverlässig verhinderten.',
      ],
      'Struktur und Entscheidung wirken zusammen. Die Julikrise 1914 muss gesondert untersucht werden.',
    ),
    'urteil',
  ],
  [
    'flotte-erklaeren',
    'Die deutsche Flottenpolitik galt ihren Planern als Schutz. In London las man sie anders.',
    mc(
      'Warum verschlechterte der deutsche Schlachtflottenbau das Verhältnis zu Großbritannien, obwohl er als Abschreckung gedacht war?',
      'Die Flotte lag in Nordsee-Reichweite und zielte erkennbar auf Englands Schutz.',
      [
        'Sie diente allein dem Schutz deutscher Kolonien und lag fern von Europa.',
        'Sie übertraf die britische Flotte bereits an Zahl und Größe der Schlachtschiffe.',
        'Sie störte vor allem den britischen Handel, weil sie aus Kreuzern für die Weltmeere bestand.',
      ],
      'Schlachtschiffe nahe der britischen Küste ließen sich nur als Gegengewicht zur britischen Flotte verstehen.',
    ),
    'flotte-wirkung',
  ],
  [
    'entscheider',
    'Die Spannungen wurden von Regierungen, Militärs, Verbänden und Zeitungen verschieden verstärkt. Ihr Gewicht ist umstritten.',
    multi(
      'Welche Akteure oder Bewegungen verschärften in Deutschland vor 1914 den Ruf nach Weltmacht und Rüstung? Wähle alle zutreffenden.',
      [
        'Der Flottenverein, der für den Bau von Kriegsschiffen warb.',
        'Der Alldeutsche Verband mit Forderungen nach Ausdehnung.',
      ],
      [
        'Die Friedensbewegung um Bertha von Suttner.',
        'Sozialdemokraten, die gegen Rüstungskredite auftraten.',
        'Die Haager Konferenzen für Schiedsverfahren.',
      ],
      'Nationalistische Verbände drängten die Regierung; Friedensbewegte und Teile der Arbeiterbewegung hielten dagegen.',
    ),
    'akteure',
  ],
  [
    'reihenfolge',
    'Zwischen 1897 und 1913 änderte sich das Bild der Mächtegruppen. Die Reihenfolge ist wichtig für das Urteil.',
    sort(
      'Ordne die Vorgänge nach der Zeit (früheste zuerst).',
      [
        'Bülow fordert den „Platz an der Sonne“',
        'Frankreich und Großbritannien schließen die Entente cordiale',
        'Österreich-Ungarn annektiert Bosnien',
        'Die zweite Marokkokrise führt zu Kriegsgerüchten',
        'Die Balkankriege verändern die Grenzen im Südosten',
      ],
      '1897, 1904, 1908, 1911 und 1912/13 liegen dicht beieinander: Krisen folgten in kurzen Abständen.',
    ),
    'reihe',
  ],
  [
    'quellen-standpunkt',
    'Regierungsreden vor Parlamenten sind an ein Publikum gerichtet. Das beeinflusst, was gesagt wird.',
    mc(
      'Bülow sagt 1897 im Reichstag, Deutschland wolle niemand in den Schatten stellen. Was muss die Quellenkritik beachten?',
      'Die Rede wirbt um Zustimmung und beruhigt zugleich das Ausland.',
      [
        'Als amtliche Rede gibt sie die geheimen Ziele der Regierung vollständig wieder.',
        'Sie belegt, dass Deutschland danach auf Kolonien verzichtete.',
        'Sie ist als öffentliche Rede unbrauchbar, um Ziele der Regierung zu erschließen.',
      ],
      'Adressat und Absicht entscheiden über die Aussagekraft. Taten wie die Besetzung Kiautschous müssen daneben gestellt werden.',
    ),
    'buelow-kritik',
  ],
])

// ---------------------------------------------------------------------------
// A3.7  Juli 1914: Deutungen prüfen
// ---------------------------------------------------------------------------
const METHODEN = topic('methoden', 'Julikrise', [
  [
    'marginalie',
    'Österreich-Ungarn stellte Serbien im Juli 1914 ein Ultimatum mit kurzer Frist. Wilhelm II. las die serbische Antwort erst am 28. Juli und schrieb eine Bemerkung an den Rand.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen der Randbemerkung Wilhelms II. zur serbischen Antwort 1914 zeigen, dass er am 28. Juli 1914 eine friedliche Lösung für möglich hielt?',
      context: 'Eigenhändige Notiz auf einer Abschrift, 28. Juli 1914.',
      source: original('Wilhelm II.', 'Randbemerkung zur serbischen Antwortnote', 1914, 'Die deutschen Dokumente zum Kriegsausbruch, Bd. 1, Nr. 271'),
      statement: 'Der Kaiser hielt am 28. Juli 1914 die Antwort für ausreichend, um den Krieg zu vermeiden.',
      segments: [
        { text: 'Eine brillante Leistung für eine Frist von blos 48 Stunden!' },
        { text: 'Das ist mehr als man erwarten konnte!' },
        { text: 'Ein großer moralischer Erfolg für Wien; aber damit fällt jeder Kriegsgrund fort,', evidence: true },
        { text: 'und Giesl hätte ruhig in Belgrad bleiben sollen!', evidence: true },
        { text: 'Daraufhin hätte ich niemals Mobilmachung befohlen!', evidence: true },
      ],
      solution: 'Kein Kriegsgrund mehr, der Gesandte Giesl hätte bleiben sollen, keine Mobilmachung',
      explanation: 'Am selben Tag erklärte Österreich-Ungarn Serbien den Krieg. Die Notiz allein sagt nichts darüber, was Berlin zuvor zugesagt hatte.',
    }),
    'marginalie',
  ],
  [
    'weltbrand',
    'Am 30. Juli 1914 schickte Reichskanzler Bethmann Hollweg ein Telegramm an den deutschen Botschafter in Wien. Russland hatte bereits Teile seiner Armee mobilisiert.',
    source({
      mode: 'text',
      question: 'Analysiere das Telegramm Bethmann Hollwegs vom 30. Juli 1914: Welche Sätze halten am Bündnis fest, welche verlangen Mäßigung von Wien?',
      context: 'Vertrauliche Weisung an den Botschafter in Wien.',
      source: original('Theobald von Bethmann Hollweg', 'Telegramm an den Botschafter in Wien, Nr. 396', 1914, 'Die deutschen Dokumente zum Kriegsausbruch, Bd. 2'),
      categories: ['Bündnistreue', 'Mäßigung'],
      segments: [
        { text: 'Wir können Österreich-Ungarn nicht zumuten, mit Serbien zu verhandeln, mit dem es im Kriegszustand begriffen ist.', category: 'Bündnistreue' },
        { text: 'Die Verweigerung jeden Meinungsaustausches mit Petersburg aber würde schwerer Fehler sein, […]', category: 'Mäßigung' },
        { text: 'Wir sind zwar bereit, unsere Bündnispflicht zu erfüllen,', category: 'Bündnistreue' },
        { text: 'müssen es aber ablehnen, uns von Wien leichtfertig und ohne Beachtung unserer Ratschläge in einen Weltbrand hineinziehen zu lassen.', category: 'Mäßigung' },
        { text: 'Auch in italienischer Frage scheint Wien unsere Ratschläge zu mißachten.' },
      ],
      solution: 'Bündnistreue: keine Verhandlung mit Serbien, Bündnispflicht; Mäßigung: Gespräch mit Petersburg, keine Hineinziehung',
      explanation: 'Berlin wollte am 30. Juli den Konflikt noch begrenzen, ohne den Bundesgenossen fallen zu lassen. Die Kehrtwende kam spät.',
    }),
    'weltbrand',
  ],
  [
    'juli-zeitstrahl',
    'Zwischen dem Attentat in Sarajevo und dem deutschen Einmarsch in Belgien lagen wenige Wochen. Entscheidungen fielen oft in Stunden.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse des Sommers 1914 auf den Zeitstrahl (Tag).',
      axis: { unit: 'date', min: '1914-07-20', max: '1914-08-08', step: 'day' },
      events: [
        { label: 'Ultimatum an Serbien', date: '1914-07-23', tolerance: 1 },
        { label: 'Kriegserklärung an Serbien', date: '1914-07-28', tolerance: 1 },
        { label: 'Kriegserklärung an Russland', date: '1914-08-01', tolerance: 1 },
        { label: 'Einmarsch in Belgien', date: '1914-08-04', tolerance: 1 },
      ],
      solution: '23. und 28. Juli, 1. und 4. August 1914',
      explanation: 'Österreich-Ungarn begann, Deutschland folgte mit den Erklärungen gegen Russland und Frankreich; der Einmarsch in Belgien brachte Großbritannien in den Krieg.',
    }),
  ],
  [
    'krumeich-quelle',
    'Der Historiker Gerd Krumeich nahm 2014 Stellung zur Debatte, die Christopher Clarks Buch ausgelöst hatte. Er unterscheidet die Jahre vor 1914 von der Julikrise.',
    mc(
      'Der Historiker Gerd Krumeich sieht (2014) bei Bündnissen und Rüstung vor 1914 keine besondere deutsche Verantwortung, beim Kriegsausbruch im Juli aber sehr wohl. Welche Folgerung für die Schuldfrage passt dazu?',
      'Langfristige Ursachen und die Entscheidungen im Juli sind getrennt zu beurteilen.',
      [
        'Die Verantwortung für 1914 ergibt sich aus dem Wettrüsten der Jahre davor.',
        'Weil alle Mächte rüsteten, lässt sich auch für den Juli niemand benennen.',
        'Die Verantwortung im Juli belegt ein seit Jahren feststehendes Kriegsziel.',
      ],
      'Wer beides trennt, kann ein gemeinsames Wettrüsten feststellen und dennoch nach dem Gewicht einzelner Entscheidungen fragen.',
    ),
    'krumeich',
  ],
  [
    'positionen',
    'Fritz Fischer veröffentlichte 1961 „Griff nach der Weltmacht“, Christopher Clark 2012 „Die Schlafwandler“. Gerd Krumeich widersprach 2014 Clark und trennte dabei die Jahre vor 1914 von der Julikrise.',
    classify(
      'Kontroverse um 1914: Welchem Historiker ist die Aussage zuzuordnen?',
      ['Fischer', 'Clark', 'Krumeich'],
      [
        ['Die deutsche Führung strebte zielstrebig nach Vorherrschaft und nahm den Krieg in Kauf', 0],
        ['Entscheider in mehreren Hauptstädten handelten, ohne die Folgen klar zu sehen', 1],
        ['Berlin wollte testen, ob Russland für Serbien Krieg führt, und drückte auf den Zünder', 2],
        ['Die deutsche Politik war kaum aggressiver als die anderer Großmächte', 1],
        ['Die Ziele im Krieg hatten Wurzeln in der Politik vor 1914', 0],
      ],
      'Die Positionen lassen sich nur mit ihren Belegen prüfen; keine ist durch ein einzelnes Dokument erledigt.',
    ),
    'positionen',
  ],
  [
    'beleg-these',
    'Eine These braucht Befunde, die zu ihr passen oder gegen sie sprechen. Die Julikrise bietet beides.',
    classify(
      'Prüfe die These „Die deutsche Regierung drängte im Juli 1914 einseitig zum Krieg“: Stützt oder begrenzt der Befund sie?',
      ['stützt', 'begrenzt'],
      [
        ['Berlin sagt Wien zu Beginn des Juli volle Unterstützung zu', 0],
        ['Der Kanzler warnt Wien am 30. Juli vor einem Weltbrand', 1],
        ['Der Kaiser notiert am 28. Juli, es gebe keinen Kriegsgrund', 1],
        ['Berlin lehnt am 27. Juli eine von Großbritannien angeregte Konferenz der vier unbeteiligten Mächte ab', 0],
        ['Russland ordnet am 30. Juli die Generalmobilmachung an', 1],
      ],
      'Befunde verteilen sich. Ein Urteil muss Zeitpunkt und Akteur nennen.',
    ),
    'these',
  ],
  [
    'ursache-wirkung',
    'Die Krise eskalierte schrittweise. Jeder Schritt veränderte die Möglichkeiten der nächsten.',
    cause(
      'Verbinde jeden Schritt im Juli und August 1914 mit seiner Folge.',
      [
        ['Deutschland sichert Österreich-Ungarn Rückendeckung zu', 'Wien kann hart gegen Serbien vorgehen'],
        ['Russland ordnet die Generalmobilmachung an', 'Deutschland stellt ein Ultimatum und erklärt den Krieg'],
        ['Der Aufmarschplan verlangt Tempo im Westen', 'Verhandlungen neben der Mobilmachung gelten als zu riskant'],
        ['Deutsche Truppen marschieren in Belgien ein', 'Großbritannien erklärt den Krieg'],
      ],
      'Militärische Planung engte die politischen Spielräume ein.',
    ),
    'kette',
  ],
  [
    'quellenwert',
    'Randbemerkungen, Telegramme und Erinnerungen haben verschiedene Aussagekraft. Zeitnähe und Zweck entscheiden mit.',
    match(
      'Quellen zur Julikrise: Welche Stärke oder Schwäche passt?',
      [
        ['Randbemerkung des Kaisers', 'Zeigt einen Eindruck des Moments, nicht die ganze Politik'],
        ['Amtliches Telegramm', 'Hält eine Weisung fest, die auch auf Wirkung berechnet sein kann'],
        ['Memoiren nach dem Krieg', 'Werden mit Wissen um den Ausgang und zur Rechtfertigung geschrieben'],
        ['Zeitungsartikel 1914', 'Zeigt, was der Öffentlichkeit gesagt wurde'],
      ],
      'Beweist ohne weitere Quellen die wahren Absichten aller Regierungen',
      'Erst mehrere Quellen ergeben ein Bild. Widersprüche sind selbst ein Befund.',
    ),
  ],
  [
    'these-erfunden',
    'Eine Deutung kann gute und schwache Argumente enthalten. Die Sätze sind 2026 erfunden.',
    source({
      mode: 'text',
      question: 'Untersuche den erfundenen Forumsbeitrag von 2026 über 1914: Welche Sätze sind belegbare Befunde, welche überzogene Folgerungen? Ein weiterer Befund darf ohne Zuordnung bleiben.',
      source: invented('Forumsbeitrag über die Julikrise'),
      categories: ['Befund', 'überzogen'],
      segments: [
        { text: 'Österreich-Ungarn erklärte Serbien am 28. Juli den Krieg.', category: 'Befund' },
        { text: 'Also lag die Entscheidung über den Krieg ausschließlich in Wien.', category: 'überzogen' },
        { text: 'Am 30. Juli warnte Berlin Wien davor, leichtfertig in einen Weltbrand zu geraten.', category: 'Befund' },
        { text: 'Damit ist bewiesen, dass Berlin den Krieg nicht mitverursacht hat.', category: 'überzogen' },
        { text: 'Russland ordnete am 30. Juli die Generalmobilmachung an.' },
      ],
      solution: 'Befunde: Kriegserklärung, Warnung; überzogen: nur Wien, völlige Unschuld',
      explanation: 'Ein einzelner Befund trägt keine Gesamtaussage. Die Unterstützungszusage aus Berlin gehört mit ins Bild.',
    }),
  ],
  [
    'blankovollmacht',
    'Anfang Juli 1914 versicherte die deutsche Regierung Österreich-Ungarn ihre Unterstützung. Die Forschung spricht von einer „Blankovollmacht“.',
    mc(
      'Was meint die Forschung mit der deutschen „Blankovollmacht“ vom Juli 1914?',
      'Die Zusage, Österreich-Ungarn auch bei einem Krieg mit Russland beizustehen.',
      [
        'Die Zusage, erst zu helfen, wenn Russland Österreich-Ungarn zuerst angegriffen hat.',
        'Das Recht Berlins, das Ultimatum an Serbien vor der Übergabe zu ändern.',
        'Die Zusage, Österreich-Ungarn diplomatisch, aber nicht militärisch zu stützen.',
      ],
      'Die Zusage gab Wien Spielraum für ein hartes Vorgehen. Über ihr Gewicht streitet die Forschung.',
    ),
    'blanko',
  ],
  [
    'spielraum',
    'Kriege sind Ergebnis von Entscheidungen unter Bedingungen. Für 1914 wird gefragt, ob es Alternativen gab.',
    multi(
      'Welche Befunde sprechen dafür, dass es im Juli 1914 noch Alternativen zum großen Krieg gab? Wähle alle zutreffenden.',
      [
        'Serbien nahm große Teile des Ultimatums an.',
        'Der russische Außenminister legte noch am 30. Juli einen Kompromiss vor.',
      ],
      [
        'Österreich-Ungarn hatte am 28. Juli bereits den Krieg erklärt.',
        'Deutschlands Aufmarschplan verlangte schnelles Vorgehen im Westen.',
        'Die Heeresführungen drängten auf rasche Entscheidungen.',
      ],
      'Diese Befunde zeigen Spielräume, die nicht genutzt wurden. Kriegserklärung, Aufmarschplan und Drängen der Militärs verengten sie dagegen.',
    ),
    'spielraum',
  ],
  [
    'reihenfolge',
    'Die letzten Tage vor dem Krieg sind eng gedrängt. Die Reihenfolge ist für die Verantwortungsfrage wichtig.',
    sort(
      'Ordne die Schritte im Juli 1914 nach der Zeit (früheste zuerst).',
      [
        'Berlin sichert Wien Unterstützung zu',
        'Österreich-Ungarn übergibt das Ultimatum',
        'Serbien antwortet',
        'Österreich-Ungarn erklärt den Krieg',
        'Russland ordnet die Generalmobilmachung an',
      ],
      'Anfang Juli, 23., 25., 28. und 30. Juli 1914.',
    ),
    'reihe',
  ],
  [
    'streitkultur',
    'Historische Kontroversen werden nicht durch Mehrheit entschieden. Sie verändern sich mit Quellen und Fragen.',
    mc(
      'Fischers Thesen lösten in den 1960er Jahren heftigen Streit aus, Clarks Buch nach 2012 erneut. Was erklärt das am besten?',
      'Die Frage nach Verantwortung betrifft das Selbstbild der Gegenwart.',
      [
        'Mit jedem der beiden Bücher wurden die Archive zur Julikrise erstmals geöffnet.',
        'Clark konnte erstmals die deutschen Akten auswerten, die Fischer verschlossen waren.',
        'Beide Bücher wiederholen die Debatte der Zwischenkriegszeit ohne neue Fragen.',
      ],
      'Deutungen reagieren auch auf Fragen ihrer Zeit. Das macht sie nicht beliebig, denn sie müssen sich an Quellen messen lassen.',
    ),
    'streit',
  ],
  [
    'methode-krit',
    'Eine Deutung zu prüfen heißt, ihre Fragen und Belege zu klären. Das gilt auch für bekannte Historikerinnen und Historiker.',
    match(
      'Deutungen prüfen: Welche Prüffrage passt zum Problem?',
      [
        ['Ein Buch nennt nur Quellen aus einem Land', 'Fehlen Perspektiven anderer Regierungen?'],
        ['Eine These spricht von „den Deutschen“', 'Wer genau handelte, und wann?'],
        ['Ein Urteil stützt sich auf Memoiren', 'Wann und wozu wurden sie verfasst?'],
        ['Eine Erklärung nennt nur eine Ursache', 'Welche anderen Faktoren wirkten mit?'],
      ],
      'Ist die These neuer als die anderen Deutungen?',
      'Gute Fragen richten sich auf Belege, Akteure und Reichweite, nicht darauf, wie neu eine These ist.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A3.8  Krieg und Gewalt: Kriege der Moderne
// ---------------------------------------------------------------------------
const GEWALT = topic('gewalt', 'Totaler Krieg', [
  [
    'hlko',
    'Vor 1914 versuchten Staaten, den Krieg durch Regeln einzuhegen. Das Haager Abkommen über die Gesetze und Gebräuche des Landkriegs wurde 1907 beschlossen.',
    source({
      mode: 'text',
      question: 'Analysiere Regeln der Haager Landkriegsordnung von 1907: Welche schützen Kämpfende, welche schützen die Zivilbevölkerung?',
      source: germanVersion('Zweite Haager Friedenskonferenz', 'Landkriegsordnung, Art. 23, 25 und 46', 1907, 'Deutsches Reichsgesetzblatt 1910'),
      categories: ['Kämpfende', 'Zivile'],
      segments: [
        { text: '[…] ist namentlich untersagt: […] die Tötung oder Verwundung eines die Waffen streckenden oder wehrlosen Feindes, der sich auf Gnade oder Ungnade ergeben hat,', category: 'Kämpfende' },
        { text: '[…] die Erklärung, daß kein Pardon gegeben wird,', category: 'Kämpfende' },
        { text: 'Kriegslisten und die Anwendung der notwendigen Mittel, um sich Nachrichten über den Gegner und das Gelände zu verschaffen, sind erlaubt.' },
        { text: 'Es ist untersagt, unverteidigte Städte, Dörfer, Wohnstätten oder Gebäude, mit welchen Mitteln es auch sei, anzugreifen oder zu beschießen.', category: 'Zivile' },
        { text: 'Die Ehre und die Rechte der Familie, das Leben der Bürger und das Privateigentum sowie die religiösen Überzeugungen und gottesdienstlichen Handlungen sollen geachtet werden.', category: 'Zivile' },
      ],
      solution: 'Kämpfende: Schutz Wehrloser, Pardon; Zivile: unverteidigte Orte, Leben und Eigentum',
      explanation: 'Das Recht kannte 1907 klare Schutzregeln. Im Weltkrieg wurden sie in vielen Fällen verletzt.',
    }),
    'hlko',
  ],
  [
    'hilfsdienst',
    'Ende 1916 beschloss der Reichstag ein Gesetz, das Männer zu kriegswichtiger Arbeit verpflichtete. Die Gewerkschaften erhielten dafür Mitsprache in Ausschüssen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen des Hilfsdienstgesetzes von 1916 zeigen, dass der Staat die ganze Wirtschaft auf den Krieg ausrichtete?',
      source: original('Deutsches Reich', 'Gesetz über den vaterländischen Hilfsdienst, § 1 und § 2', 1916, 'Reichs-Gesetzblatt 1916, S. 1333'),
      statement: 'Der Staat verpflichtete zivile Arbeitskraft für Zwecke der Kriegführung und Versorgung.',
      segments: [
        { text: 'Jeder männliche Deutsche vom vollendeten siebzehnten bis zum vollendeten sechzigsten Lebensjahre ist, soweit er nicht zum Dienste in der bewaffneten Macht einberufen ist, zum vaterländischen Hilfsdienst während des Krieges verpflichtet.', evidence: true },
        { text: 'Als im vaterländischen Hilfsdienst tätig gelten alle Personen, die bei Behörden, behördlichen Einrichtungen, in der Kriegsindustrie, in der Land- und Forstwirtschaft, […] beschäftigt sind,', evidence: true },
        { text: '[…] oder in sonstigen Berufen oder Betrieben, die für Zwecke der Kriegführung oder der Volksversorgung unmittelbar oder mittelbar Bedeutung haben,', evidence: true },
        { text: '[…] soweit die Zahl dieser Personen das Bedürfnis nicht übersteigt.' },
      ],
      solution: 'Arbeitspflicht für Männer, Behörden und Betriebe, Zwecke der Kriegführung und Versorgung',
      explanation: 'Die Front reichte in die Fabriken. Zugleich zwangen die Verhältnisse zu Zugeständnissen an die Arbeiterschaft.',
    }),
    'hilfsdienst',
  ],
  [
    'zeitstrahl',
    'Vom Stellungskrieg im Westen bis zum Ende des Krieges änderten sich Waffen und Kriegführung. Auch die Heimat wurde umgestellt.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse des Ersten Weltkriegs auf den Zeitstrahl (Monat und Jahr).',
      axis: { unit: 'date', min: '1914-07-01', max: '1919-01-01', step: 'month' },
      events: [
        { label: 'Chlorgas bei Ypern', date: '1915-04-01', tolerance: 1 },
        { label: 'Schlacht um Verdun beginnt', date: '1916-02-01', tolerance: 2 },
        { label: 'Uneingeschränkter U-Boot-Krieg', date: '1917-02-01', tolerance: 2 },
        { label: 'Waffenstillstand im Westen', date: '1918-11-01', tolerance: 1 },
      ],
      solution: 'April 1915, Februar 1916, Februar 1917, November 1918',
      explanation: 'Neue Waffen und neue Ziele folgten aufeinander. Jeder Schritt wurde bald vom Gegner beantwortet.',
    }),
  ],
  [
    'fronten',
    'Im Ersten Weltkrieg kämpften die Mittelmächte an mehreren Fronten. Ihre Gegner umgaben sie von mehreren Seiten.',
    map({
      mode: 'color',
      map: 'europa-1914',
      names: true,
      question: 'Europa Ende 1915: Färbe die Staaten danach, ob sie zu den Mittelmächten gehörten oder zu deren Gegnern.',
      regions: ['deutschland', 'oesterreich-ungarn', 'bulgarien', 'osmanisches-reich', 'frankreich', 'russland', 'grossbritannien', 'italien', 'serbien'],
      categories: ['Mittelmächte', 'Gegner'],
      answers: { 'Mittelmächte': ['deutschland', 'oesterreich-ungarn', 'bulgarien', 'osmanisches-reich'], Gegner: ['frankreich', 'russland', 'grossbritannien', 'italien', 'serbien'] },
      solution: 'Mittelmächte: Deutschland, Österreich-Ungarn, Osmanisches Reich, Bulgarien; Gegner: Frankreich, Russland, Großbritannien, Italien, Serbien',
      explanation: 'Italien wechselte 1915 auf die Gegenseite, Bulgarien trat im selben Jahr den Mittelmächten bei. Der Krieg im Westen erstarrte zum Stellungskrieg.',
    }),
    'fronten',
  ],
  [
    'total-merkmale',
    'Der Historiker Sönke Neitzel beschreibt den „totalen Krieg“ mit mehreren Merkmalen. Er betont auch, dass kein Krieg je vollständig total war.',
    classify(
      'Totaler Krieg: Welchem Merkmal ist der Befund zuzuordnen?',
      ['Mobilisierung', 'Kontrolle', 'Ziele', 'Methoden'],
      [
        ['Frauen arbeiten in der Rüstungsindustrie', 0],
        ['Der Staat lenkt Versorgung, Arbeit und Nachrichten', 1],
        ['Ein Verhandlungsfrieden wird ausgeschlossen, der Gegner soll völlig niedergeworfen werden', 2],
        ['Städte aus der Luft angreifen, um den Durchhaltewillen zu brechen', 3],
        ['Alle Wirtschaftszweige auf Kriegsbedarf umstellen', 0],
        ['Zensur der Presse und der Feldpost', 1],
      ],
      'Die Merkmale sind Prüfsteine. Wie weit sie erfüllt sind, ist für jeden Krieg und jedes Land einzeln zu fragen.',
    ),
    'merkmale',
  ],
  [
    'zivile-ziele',
    'Die Unterscheidung zwischen Kämpfenden und Zivilbevölkerung wurde im Ersten Weltkrieg schwächer. Mehrere Kriegsmittel trafen vor allem Menschen in der Heimat.',
    multi(
      'Welche Kriegsmittel des Ersten Weltkriegs richteten sich vor allem gegen die Zivilbevölkerung des Gegners? Wähle alle zutreffenden.',
      [
        'Die britische Seeblockade der deutschen Häfen.',
        'Die Zeppelinangriffe auf britische Städte.',
      ],
      [
        'Das Giftgas in den Gräben der Westfront.',
        'Das Trommelfeuer vor einer Infanterieoffensive.',
        'Der Stacheldraht vor den Schützengräben.',
      ],
      'Blockade und Luftangriffe zielten auf Versorgung und Durchhaltewillen der Heimat.',
    ),
    'zivil',
  ],
  [
    'vergleich-wk',
    'Beide Weltkriege mobilisierten ganze Gesellschaften. In Ausmaß und Zielen unterscheiden sie sich.',
    classify(
      'Vergleich der Weltkriege: Gilt die Aussage für beide oder vor allem für den Zweiten Weltkrieg?',
      ['beide Kriege', 'vor allem WK2'],
      [
        ['Wirtschaft und Arbeit werden für den Krieg umgestellt', 0],
        ['Propaganda wirbt um Durchhaltewillen', 0],
        ['Ein staatlich organisierter Völkermord an den europäischen Juden', 1],
        ['Flächenbombardements legen ganze Städte in Trümmer', 1],
        ['Neue Waffen verändern die Kriegführung', 0],
      ],
      'Vergleichen heißt nicht gleichsetzen. Die nationalsozialistischen Verbrechen haben keine Entsprechung im Ersten Weltkrieg.',
    ),
    'vergleich',
  ],
  [
    'ursache-wirkung',
    'Entscheidungen im Krieg hatten oft unerwartete Folgen. Sie betrafen Front und Heimat.',
    cause(
      'Verbinde jede Entwicklung im Ersten Weltkrieg mit ihrer Folge.',
      [
        ['Maschinengewehre und Gräben', 'Angriffe kosten viele Leben und bringen kaum Raum'],
        ['Seeblockade und schlechte Verteilung', 'Hunger und Krankheiten in der deutschen Heimat'],
        ['Uneingeschränkter U-Boot-Krieg', 'Die USA treten in den Krieg ein'],
        ['Männer werden zum Heer einberufen', 'Mehr Frauen übernehmen Arbeit in Betrieben'],
      ],
      'Militär, Wirtschaft und Gesellschaft griffen ineinander.',
    ),
    'folgen',
  ],
  [
    'begriff-daudet',
    'Der Ausdruck „totaler Krieg“ tauchte schon 1916 in Frankreich auf. In Deutschland machte ihn vor allem Erich Ludendorff mit einem Buch von 1935 bekannt.',
    mc(
      'Ludendorff forderte 1935, für den nächsten Krieg alle Kräfte der Gesellschaft zu mobilisieren. Was zeigt das für die Begriffsgeschichte?',
      'Der Begriff deutet Erfahrungen des Ersten Weltkriegs als Programm für künftige Kriege.',
      [
        'Der Begriff entstand als Selbstbeschreibung der deutschen Führung im Jahr 1914.',
        'Der Begriff meinte 1935 eine Warnung vor künftigen Kriegen und ein Plädoyer für Abrüstung.',
        'Der Begriff beschreibt rückblickend den Krieg von 1870 und dessen Belagerungen.',
      ],
      'Ein Begriff kann beschreiben oder fordern. Bei Ludendorff forderte er.',
    ),
    'begriff',
  ],
  [
    'urteil-total',
    'Ob ein Krieg „total“ war, ist ein Urteil, das Maßstäbe braucht. Die Forschung streitet über Grade.',
    mc(
      'In beiden Weltkriegen gab es auch Phasen, in denen Regeln eingehalten wurden. Wie lässt sich der Begriff „totaler Krieg“ dann sinnvoll verwenden?',
      'Als Tendenz, die sich je nach Krieg und Land verschieden stark durchsetzte.',
      [
        'Gar nicht, denn wo Regeln zeitweise galten, kann man auch nicht von Totalisierung sprechen.',
        'Für beide Kriege gleich, denn beide stellten Wirtschaft und Arbeit auf den Krieg um.',
        'Nur für den Zweiten, denn der Erste blieb trotz Blockade und Gas ein Kabinettskrieg.',
      ],
      'Grade und Unterschiede zu benennen ist genauer als ein Etikett.',
    ),
    'urteil',
  ],
  [
    'massnahmen',
    'Im Ersten Weltkrieg griffen Regierungen tief in den Alltag ein. Viele Maßnahmen sollten den Krieg über Jahre durchhaltbar machen.',
    match(
      'Kriegführung an der Heimatfront im Ersten Weltkrieg: Welchem Zweck diente die Maßnahme vor allem?',
      [
        ['Brotkarten und Bezugsscheine', 'Knappe Güter zuteilen'],
        ['Kriegsanleihen', 'Kriegskosten durch Kredite der Bevölkerung decken'],
        ['Pressezensur', 'Unerwünschte Nachrichten unterdrücken'],
        ['Bildplakate der Kriegspropaganda', 'Zustimmung und Durchhaltewillen erzeugen'],
      ],
      'Mitsprache des Parlaments über die Feldzugspläne sichern',
      'Versorgung, Geld und Meinung wurden selbst zu Feldern der Kriegführung.',
    ),
    'massnahmen',
  ],
  [
    'reihenfolge',
    'Zwischen 1914 und 1945 änderte sich das Bild vom Krieg. Einige Stationen zeigen den Weg.',
    sort(
      'Ordne die Stationen zur Geschichte der Kriegsgewalt nach der Zeit (früheste zuerst).',
      [
        'Haager Landkriegsordnung wird neu gefasst',
        'Giftgas wird bei Ypern eingesetzt',
        'Das Hilfsdienstgesetz verpflichtet Männer zur Arbeit',
        'Ludendorff veröffentlicht „Der totale Krieg“',
        'Atombomben fallen auf Japan',
      ],
      '1907, 1915, 1916, 1935 und 1945.',
    ),
    'reihe',
  ],
  [
    'heimatfront',
    'Die Bezeichnung „Heimatfront“ stammt aus der Zeit der Weltkriege. Sie fasst Arbeit, Versorgung und Stimmung im eigenen Land zusammen.',
    mc(
      'Warum spricht man für die Weltkriege von einer „Heimatfront“?',
      'Produktion und Durchhalten der Zivilbevölkerung galten als kriegsentscheidend.',
      [
        'Die Zivilbevölkerung wurde rechtlich den Soldaten gleichgestellt.',
        'Die Kämpfe verlagerten sich im Ersten Weltkrieg überwiegend ins deutsche Hinterland.',
        'Die Städte der Heimat wurden militärisch wie Frontabschnitte befehligt.',
      ],
      'Das Wort verwischt die Grenze zwischen Front und Zuhause und rechtfertigte Forderungen an alle.',
    ),
    'heimat',
  ],
])

// ---------------------------------------------------------------------------
// Überblick: Friedensschlüsse und Friedensordnungen (Ergänzung zur Bank)
// ---------------------------------------------------------------------------
const FRIEDEN = topic('frieden', 'Friedensordnung', [
  [
    'osnabrueck',
    'Der Vertrag von Osnabrück beendete 1648 den Krieg zwischen dem Kaiser, Schweden und ihren Verbündeten. Er erschien auch in deutscher Fassung.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen des Vertrags von Osnabrück 1648 zeigen, dass Frieden durch bewusstes Vergessen früherer Taten gesichert werden sollte?',
      source: germanVersion('Kaiser und Königin von Schweden', 'Vertrag von Osnabrück, Art. 1 und 2', 1648, 'zeitgenössische deutsche Fassung'),
      statement: 'Der Friede verlangt, Feindseligkeiten des Krieges nicht mehr zu verfolgen.',
      segments: [
        { text: '[…] eine Christliche / allgemeine / jmmerwährende / wahre vnd vfrichtige Freundschafft […]' },
        { text: '[…] daß jeder Theil deß andern Nutzen / Ehre vnd Frommen befürdern […]' },
        { text: '[…] solle alles dessen beyderseiths / was von Anfang dieser Kriegs-Empöhrungen […] feindlich fürgangen / gäntzlich / vnd zu ewigen Zeiten nimmer gedacht werden.', evidence: true },
        { text: '[…] dergestalt daß alles / was ein Theil gegen den andern suchen möchte / hierunter mit ewiger Vergessenheit begraben seyn solle.', evidence: true },
      ],
      solution: 'Nimmer gedacht werden; mit ewiger Vergessenheit begraben',
      explanation: 'Die Amnestie verbot, alte Rechnungen aufzumachen. Heutige Friedensprozesse setzen dagegen oft auf Aufarbeitung.',
    }),
    'amnestie',
  ],
  [
    'paris-1990',
    'Im November 1990 unterzeichneten Staats- und Regierungschefs der KSZE in Paris eine gemeinsame Erklärung. Deutschland war gerade vereinigt worden.',
    source({
      mode: 'text',
      question: 'Vergleiche den Westfälischen Frieden (1648) mit der Charta von Paris (1990): Welche Sätze setzen auf Vergessen oder Abschluss, welche auf künftige Verfahren?',
      source: germanVersion('Staats- und Regierungschefs der KSZE', 'Charta von Paris für ein neues Europa', 1990, 'Erklärung vom 21. November 1990'),
      categories: ['Abschluss', 'Verfahren'],
      segments: [
        { text: 'Das Zeitalter der Konfrontation und der Teilung Europas ist zu Ende gegangen.', category: 'Abschluss' },
        { text: 'Wir bekräftigen unser Bekenntnis zur friedlichen Beilegung von Streitfällen.', category: 'Verfahren' },
        { text: 'Wir beschließen, Mechanismen zur Verhütung und Lösung von Konflikten zwischen den Teilnehmerstaaten zu entwickeln.', category: 'Verfahren' },
      ],
      second: {
        source: germanVersion('Kaiser und Königin von Schweden', 'Vertrag von Osnabrück, Art. 2', 1648, 'zeitgenössische deutsche Fassung'),
        segments: [
          { text: '[…] was ein Theil gegen den andern suchen möchte / hierunter mit ewiger Vergessenheit begraben seyn solle.', category: 'Abschluss' },
        ],
      },
      solution: 'Abschluss: Ende der Teilung, Vergessen; Verfahren: friedliche Streitbeilegung, Mechanismen',
      explanation: 'Beide wollen einen neuen Anfang. Die Charta setzt zusätzlich auf dauerhafte Verfahren für künftige Konflikte.',
    }),
    'paris',
  ],
  [
    'typen',
    'Friedensordnungen lassen sich nach ihrem Grundgedanken unterscheiden. Die Typen treten auch gemischt auf.',
    classify(
      'Friedensordnung: Auf welchem Grundgedanken beruht die Regelung?',
      ['Gleichgewicht', 'Vormacht', 'Kollektiv'],
      [
        ['Fünf Mächte halten einander im Zaum', 0],
        ['Ein Angriff auf einen Staat gilt als Angriff auf alle Mitglieder', 2],
        ['Eine einzige Macht diktiert Bedingungen und kontrolliert die Umsetzung', 1],
        ['Ein Staat soll nicht zu stark werden, damit keiner angreift', 0],
        ['Alle Mitglieder verpflichten sich zu gemeinsamen Maßnahmen gegen Friedensbrecher', 2],
      ],
      'Die Unterscheidung hilft beim Vergleich, ersetzt aber nicht die Prüfung im Einzelfall.',
    ),
    'typen',
  ],
  [
    'zeitstrahl',
    'Von den Revolutionskriegen bis in die Gegenwart entstanden mehrere große Ordnungen. Jede reagierte auf einen vorangegangenen Konflikt.',
    timeline({
      mode: 'place',
      question: 'Lege die Friedensregelungen seit 1801 auf den Zeitstrahl.',
      axis: { min: 1790, max: 2000, step: 1, tickStep: 50 },
      events: [
        { label: 'Frieden von Lunéville', year: 1801, tolerance: 4 },
        { label: 'Wiener Kongressakte', year: 1815, tolerance: 4 },
        { label: 'Frankfurter Frieden', year: 1871, tolerance: 5 },
        { label: 'Zwei-plus-Vier-Vertrag', year: 1990, tolerance: 4 },
      ],
      solution: '1801, 1815, 1871, 1990',
      explanation: 'Zwischen Wien und dem Frankfurter Frieden liegt der Weg zu nationalen Kriegen; 1990 schließt die Nachkriegsordnung ab.',
    }),
  ],
  [
    'karte',
    'Friedensverträge des 19. Jahrhunderts legten oft Zahlungen und neue Grenzen fest. Ihre Folgen wirkten lange nach.',
    map({
      mode: 'select',
      map: 'europa-1871',
      names: true,
      question: 'Europa 1871: Welche beiden Staaten schlossen den Frankfurter Frieden? Tippe sie an.',
      regions: ['deutschland', 'frankreich', 'oesterreich-ungarn', 'italien', 'russland', 'spanien', 'grossbritannien'],
      targets: ['deutschland', 'frankreich'],
      solution: 'Deutsches Reich und Frankreich',
      explanation: 'Frankreich musste Elsass und einen Teil Lothringens abtreten und Geld zahlen. Das belastete das Verhältnis lange.',
    }),
    'frankfurt',
  ],
  [
    'sorten',
    'Friedensschlüsse enthalten unterschiedliche Regelungen. Manche betreffen Gebiete, andere Sicherheit oder Menschen.',
    match(
      'Ordne jeder Regelung die Funktion im Friedensschluss zu.',
      [
        ['Gebietsabtretung', 'Verändert die Grenzen zwischen den Kriegsparteien'],
        ['Reparationen', 'Ersetzen dem Sieger oder Geschädigten Kriegsschäden'],
        ['Amnestie', 'Verzichtet auf Verfolgung von Taten aus dem Krieg'],
        ['Entmilitarisierung', 'Verbietet Truppen in einem Gebiet'],
      ],
      'Stellt einen Staat unter die Schutzherrschaft eines anderen',
      'Die Mischung dieser Elemente entscheidet oft, ob Besiegte den Frieden annehmen.',
    ),
  ],
  [
    'ursache-wirkung',
    'Regelungen haben erwartete und unerwartete Folgen. Ein Vergleich zeigt Muster. Er darf die Besonderheiten der einzelnen Zeit aber nicht verdecken.',
    cause(
      'Verbinde jede Friedensregelung mit ihrer Folge.',
      [
        ['1815: Frankreich bleibt Großmacht', 'Es kann in die Ordnung eingebunden werden'],
        ['1871: Elsass-Lothringen geht an Deutschland', 'In Frankreich bleibt der Wunsch nach Rückgewinnung'],
        ['1919: Deutschland darf nicht mitverhandeln', 'Viele empfinden den Vertrag als Diktat'],
        ['1990: Grenzen werden endgültig anerkannt', 'Nachbarn verlieren die Sorge vor Ansprüchen'],
      ],
      'Wie ein Frieden entsteht, beeinflusst, ob er akzeptiert wird.',
    ),
    'folgen',
  ],
  [
    'urteil-1871',
    'Frieden kann nach einem Sieg hart oder milde sein. Das wirkt auf die folgenden Jahrzehnte.',
    mc(
      '1871 verlor Frankreich Gebiete und musste Milliarden zahlen. Wie wirkte der Frankfurter Frieden auf das Verhältnis zu Deutschland?',
      'Er beendete den Krieg, erschwerte aber die Aussöhnung.',
      [
        'Er belastete zwar die Kassen, die Gebietsfrage galt in Frankreich aber bald als erledigt.',
        'Er nahm zwar Gebiete, schuf aber klare Verhältnisse, die den Gegensatz entschärften.',
        'Er war zwar hart, doch die rasche Zahlung machte die Aussöhnung möglich.',
      ],
      'Die Abtretung blieb ein Dauerthema französischer Politik bis 1914.',
    ),
    'urteil',
  ],
  [
    'positiv-negativ',
    'Der Friedensforscher Johan Galtung unterschied in den 1960er Jahren zwischen negativem und positivem Frieden. Die Unterscheidung prüft, was ein Frieden leistet.',
    classify(
      'Negativer oder positiver Friede? Ordne die Befunde zu.',
      ['negativ', 'positiv'],
      [
        ['Die Waffen schweigen, die Ursachen des Konflikts bleiben', 0],
        ['Minderheiten erhalten gleiche Rechte und Teilhabe', 1],
        ['Eine Waffenruhe wird von Truppen überwacht', 0],
        ['Gerichte arbeiten unabhängig und Konflikte werden ohne Gewalt gelöst', 1],
        ['Die Gegner stehen sich bewaffnet gegenüber, ohne zu kämpfen', 0],
      ],
      'Negativ meint Abwesenheit offener Gewalt, positiv den Abbau struktureller Ursachen.',
    ),
    'galtung',
  ],
  [
    'abschreckung',
    'Nach 1945 schreckten Atomwaffen die Supermächte vom direkten Krieg ab. Kriege fanden trotzdem statt.',
    multi(
      'Was spricht dagegen, den Kalten Krieg als „Friedensordnung“ zu bezeichnen? Wähle alle zutreffenden.',
      [
        'In vielen Regionen wurden Stellvertreterkriege geführt.',
        'Die Sicherheit beruhte auf der Drohung mit gegenseitiger Vernichtung.',
      ],
      [
        'Zwischen den USA und der Sowjetunion gab es keinen direkten Krieg.',
        'Beide Seiten schlossen Verträge zur Rüstungsbegrenzung.',
        'Die Charta der Vereinten Nationen blieb in Kraft.',
      ],
      'Die Ruhe zwischen den Blöcken war instabil und hatte hohe Kosten anderswo.',
    ),
    'kalt',
  ],
  [
    'vergleich-fragen',
    'Ein Vergleich braucht Kriterien. Sie machen Urteile überprüfbar. Dieselbe Frage muss an alle verglichenen Fälle gestellt werden.',
    mc(
      'Die Friedensordnungen von 1815, 1919 und 1990 sollen darauf verglichen werden, welche Aussicht auf Anerkennung sie hatten. Welche Leitfrage eignet sich?',
      'Waren die Besiegten oder Betroffenen an der Ordnung beteiligt?',
      [
        'Welche Ordnung gewährte den Siegern die größten Gebietsgewinne?',
        'Welche Ordnung wurde nach dem längsten Krieg ausgehandelt?',
        'Wie stark waren die Heere der Siegermächte bei Vertragsschluss?',
      ],
      'Ein gutes Kriterium lässt sich für alle Fälle gleich anwenden.',
    ),
    'kriterium',
  ],
  [
    'reihenfolge',
    'Friedensordnungen folgten oft auf große Kriege. Die Reihenfolge zeigt ihre Abfolge.',
    sort(
      'Ordne die Regelungen nach der Zeit (früheste zuerst).',
      [
        'Friede von Osnabrück und Münster',
        'Wiener Kongressakte',
        'Versailler Vertrag',
        'Gründung der Vereinten Nationen',
        'Charta von Paris',
      ],
      '1648, 1815, 1919, 1945 und 1990.',
    ),
    'reihe',
  ],
  [
    'amnestie-urteil',
    'Ob Vergessen oder Aufarbeiten Frieden besser sichert, ist bis heute umstritten. Nach Bürgerkriegen und Diktaturen wurden beide Wege versucht.',
    mc(
      'Frühneuzeitliche Friedensverträge erklärten Taten aus dem Krieg oft für vergessen und straffrei. Warum setzen Friedensprozesse heute auch auf Gerichte und Wahrheitskommissionen?',
      'Opfer fordern Anerkennung, und ungeklärtes Unrecht kann neue Gewalt nähren.',
      [
        'Weil ein Friedensvertrag ohne Strafverfahren völkerrechtlich ungültig ist.',
        'Weil Amnestien seit 1945 durch die UN-Charta ausgeschlossen sind.',
        'Weil drohende Strafverfahren die Konfliktparteien leichter zum Verhandeln bringen.',
      ],
      'Beides hat Kosten: Verfolgung kann Verhandlungen erschweren, Vergessen kann Opfer übergehen.',
    ),
    'aufarbeitung',
  ],
])

// ---------------------------------------------------------------------------
// Überblick: Kriegsursachen (Ergänzung zur Bank)
// ---------------------------------------------------------------------------
const URSACHEN = topic('kriegsursachen', 'Kriegsursache', [
  [
    'thukydides',
    'Der Athener Thukydides schrieb im 5. Jahrhundert v. Chr. über den Krieg zwischen Athen und Sparta. Er trennte Vorwände von Ursachen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen bei Thukydides benennen den eigentlichen Grund des Peloponnesischen Krieges?',
      source: translated('Thukydides', 'Der Peloponnesische Krieg, Buch 1', -400, 'nach der englischen Übersetzung von Richard Crawley (1874)'),
      statement: 'Der tiefste Grund war die Furcht Spartas vor Athens wachsender Macht.',
      segments: [
        { text: 'Den wirklichen Grund halte ich für den, der äußerlich am meisten verborgen blieb.' },
        { text: 'Das Anwachsen der athenischen Macht', evidence: true },
        { text: 'und die Furcht, die es in Sparta weckte, machten den Krieg unvermeidlich.', evidence: true },
        { text: 'Dennoch ist es gut, die Gründe zu nennen, die jede Seite anführte und die zum Bruch des Vertrages führten.' },
      ],
      solution: 'Wachsende Macht Athens und die Furcht Spartas',
      explanation: 'Die Unterscheidung von Vorwänden und tieferen Ursachen prägt die Kriegsursachenforschung bis heute. „Unvermeidlich“ ist aber eine Deutung.',
    }),
    'thuk',
  ],
  [
    'clausewitz',
    'Carl von Clausewitz, preußischer General, schrieb über das Wesen des Krieges. Sein Buch erschien 1832 nach seinem Tod.',
    source({
      mode: 'text',
      question: 'Analysiere Clausewitz (1832): Welche Sätze beschreiben Krieg als Mittel der Politik, welche warnen vor einem Missverständnis oder einer Grenze?',
      source: original('Carl von Clausewitz', 'Vom Kriege, 1. Buch, 1. Kapitel', 1832, 'Ausgabe Dümmler'),
      categories: ['Mittel', 'Grenze'],
      segments: [
        { text: 'Der Krieg ist eine bloße Fortsetzung der Politik mit andern Mitteln.', category: 'Mittel' },
        { text: 'So sehen wir also, daß der Krieg nicht bloß ein politischer Akt, sondern ein wahres politisches Instrument ist, […]', category: 'Mittel' },
        { text: 'Was dem Kriege nun noch eigentümlich bleibt, bezieht sich bloß auf die eigentümliche Natur seiner Mittel.' },
        { text: 'Daß die Richtungen und Absichten der Politik mit diesen Mitteln nicht in Widerspruch treten, das kann die Kriegskunst im allgemeinen und der Feldherr in jedem einzelnen Falle fordern […]', category: 'Grenze' },
        { text: '[…] denn die politische Absicht ist der Zweck, der Krieg ist das Mittel, und niemals kann das Mittel ohne Zweck gedacht werden.', category: 'Mittel' },
        { text: 'Je großartiger und stärker die Motive des Krieges sind, […] um so mehr wird der Krieg sich seiner abstrakten Gestalt nähern […]' },
      ],
      solution: 'Mittel: Fortsetzung der Politik, politisches Instrument, Zweck und Mittel; Grenze: Politik und Mittel dürfen nicht in Widerspruch geraten',
      explanation: 'Clausewitz rechtfertigt Krieg nicht, er ordnet ihn der Politik zu. Die Frage nach den Ursachen ist damit eine politische.',
    }),
    'clausewitz',
  ],
  [
    'ebenen',
    'Ursachen wirken auf verschiedenen Ebenen. Eine Erklärung verbindet sie. Der Politikwissenschaftler Kenneth Waltz unterschied dafür Mensch, Staat und Staatensystem.',
    classify(
      'Ursachenebenen: Ordne jeden Befund der Ebene zu.',
      ['Anlass', 'Entscheidung', 'Struktur'],
      [
        ['Ein Attentat löst eine Krise aus', 0],
        ['Eine Regierung erklärt den Krieg', 1],
        ['Zwei Bündnisblöcke stehen sich seit Jahren gegenüber', 2],
        ['Ein Grenzzwischenfall wird gemeldet', 0],
        ['Ein Herrscher befiehlt den Angriff', 1],
        ['Staaten rüsten im Wettlauf auf', 2],
      ],
      'Anlässe erklären den Zeitpunkt, Strukturen die Bereitschaft, Entscheidungen den Beginn.',
    ),
    'ebenen',
  ],
  [
    'vergleich-zeiten',
    'Kriege verschiedener Zeiten haben ähnliche und unterschiedliche Ursachen. Ein Vergleich prüft beides.',
    match(
      'Kriege im Vergleich: Welche Ursache trug im jeweiligen Fall wesentlich bei?',
      [
        ['Koalitionskriege ab 1792', 'Streit um Revolution und Herrschaftsordnung'],
        ['Deutsch-Französischer Krieg 1870', 'Konflikt um Thronfrage und nationale Vormacht'],
        ['Zweiter Weltkrieg 1939', 'Nationalsozialistische Eroberungs- und Rassenpolitik'],
        ['Korea 1950', 'Teilung des Landes im Kalten Krieg'],
      ],
      'Streit um die Erbfolge auf dem österreichischen Thron',
      'Jeder Fall hat mehrere Faktoren; genannt ist jeweils ein wesentlicher.',
    ),
  ],
  [
    'zeitstrahl',
    'Von der Französischen Revolution bis heute wurden Kriege aus sehr verschiedenen Gründen begonnen. Manche begannen mit einer Kriegserklärung, andere mit einem Überfall.',
    timeline({
      mode: 'place',
      question: 'Lege die Kriegsbeginne auf den Zeitstrahl.',
      axis: { min: 1780, max: 2010, step: 1, tickStep: 50 },
      events: [
        { label: 'Erster Koalitionskrieg', year: 1792, tolerance: 4 },
        { label: 'Krimkrieg', year: 1853, tolerance: 5 },
        { label: 'Koreakrieg', year: 1950, tolerance: 4 },
        { label: 'Golfkrieg um Kuwait', year: 1990, tolerance: 3 },
      ],
      solution: '1792, 1853, 1950, 1990',
      explanation: 'Revolution, Machtpolitik, Blockkonflikt und Völkerrechtsbruch: Die Anlässe unterscheiden sich.',
    }),
  ],
  [
    'ursache-wirkung',
    'Manche Bedingungen erhöhen das Kriegsrisiko. Andere senken es. Keine von ihnen führt zwangsläufig zum Krieg.',
    cause(
      'Verbinde jede Bedingung mit ihrer typischen Wirkung.',
      [
        ['Keine Seite kennt die Absichten der anderen', 'Vorsorgliche Rüstung heizt das Misstrauen an'],
        ['Eine Führung erwartet einen schnellen Sieg', 'Die Schwelle zum Angriff sinkt'],
        ['Handel und Verträge binden Staaten eng aneinander', 'Ein Krieg wird für beide teurer'],
        ['Eine Regierung steckt in einer inneren Krise', 'Ein Konflikt nach außen kann verlockend erscheinen'],
      ],
      'Keine Bedingung wirkt allein oder zwangsläufig.',
    ),
    'bedingungen',
  ],
  [
    'ressourcen',
    'Manche Erklärungen setzen auf Wirtschaft, andere auf Ideen oder Macht. Eine gute Analyse prüft, welche zum Fall passt.',
    classify(
      'Erklärungsansätze: Welcher Gesichtspunkt steht im Vordergrund?',
      ['Macht', 'Wirtschaft', 'Ideologie'],
      [
        ['Eine Seite will eine Rivalin schwächen, bevor diese zu stark wird', 0],
        ['Der Zugang zu Rohstoffen soll gesichert werden', 1],
        ['Eine Weltanschauung erklärt andere zu Feinden', 2],
        ['Ein Staat will Vorherrschaft in einer Region', 0],
        ['Absatzmärkte sollen geöffnet werden', 1],
        ['Ein religiöser Gegensatz wird zum Kriegsgrund erklärt', 2],
      ],
      'Oft greifen die Motive ineinander und werden in Begründungen verdeckt.',
    ),
    'ansaetze',
  ],
  [
    'vorwand',
    'Regierungen begründen Kriege selten offen mit eigenen Interessen. Die Prüfung von Begründungen gehört zur Ursachenforschung.',
    mc(
      'Ein Staat begründet einen Angriff mit dem Schutz einer Minderheit jenseits der Grenze. Was verlangt die Ursachenanalyse?',
      'Die Begründung mit weiteren Befunden zu Interessen und Vorbereitung prüfen.',
      [
        'Die Begründung übernehmen, wenn es die Minderheit wirklich gibt.',
        'Die Begründung beiseitelassen und nur die Machtverhältnisse vergleichen.',
        'Nur fragen, ob der Angriff militärisch erfolgreich war.',
      ],
      'Vorwand und Motiv können sich decken oder weit auseinanderliegen.',
    ),
    'vorwand',
  ],
  [
    'praeventiv',
    'Staaten rechtfertigen Angriffe manchmal als Vorbeugung. Völkerrechtlich ist das eng begrenzt.',
    mc(
      'Was unterscheidet einen Präventivkrieg von der Selbstverteidigung gegen einen bewaffneten Angriff?',
      'Er richtet sich gegen eine erwartete, noch nicht eingetretene Gefahr.',
      [
        'Er beginnt erst, nachdem der Gegner das eigene Land überfallen hat.',
        'Er antwortet auf einen Angriff, der gerade eben begonnen hat.',
        'Er richtet sich gegen eine Gefahr, die der Sicherheitsrat festgestellt hat.',
      ],
      'Die UN-Charta erlaubt Selbstverteidigung im Fall eines bewaffneten Angriffs.',
    ),
    'praevention',
  ],
  [
    'theorie-kritik',
    'Die Aussage, ein Krieg sei „unvermeidlich“ gewesen, ist eine starke Behauptung. Sie wird häufig erst im Nachhinein aufgestellt, wenn der Ausgang bekannt ist.',
    multi(
      'Welche Befunde würden die These schwächen, ein Krieg sei unvermeidlich gewesen? Wähle alle zutreffenden.',
      [
        'Frühere Krisen derselben Mächte endeten friedlich.',
        'Kurz vor Kriegsbeginn lag ein Vermittlungsangebot vor.',
      ],
      [
        'Beide Seiten hatten seit Jahren aufgerüstet.',
        'Die Regierungen hielten einen Krieg für unausweichlich.',
        'Die Bündnisse verpflichteten zum Beistand.',
      ],
      'Wenn es Auswege gab, war der Krieg nicht zwingend. Aufrüstung, Erwartungen und Beistandspflichten erhöhen das Risiko, lassen aber Entscheidungen offen.',
    ),
    'unvermeidlich',
  ],
  [
    'denkschulen',
    'Die Wissenschaft von den internationalen Beziehungen erklärt Kriege mit verschiedenen Grundannahmen. Sie lenken den Blick auf unterschiedliche Befunde.',
    match(
      'Kriegsursachen erklären: Welche Grundannahme gehört zu welchem Ansatz?',
      [
        ['Realismus', 'Ohne übergeordnete Gewalt sichern Staaten ihr Überleben durch eigene Macht'],
        ['Liberalismus', 'Demokratie, Handel und Institutionen senken die Kriegsneigung'],
        ['Konstruktivismus', 'Feind- und Selbstbilder bestimmen, was als Bedrohung gilt'],
        ['Marxistische Deutung', 'Wirtschaftliche Interessen im Kapitalismus treiben zur Expansion'],
      ],
      'Ein angeborener Angriffstrieb des Menschen führt zum Krieg',
      'Die Ansätze schließen sich nicht in jedem Fall aus. Sie legen verschiedene Fragen an die Quellen nahe.',
    ),
    'denkschulen',
  ],
  [
    'innen-aussen',
    'Kriegsursachen können im Verhältnis zwischen Staaten liegen oder in ihrem Innern. Beides kann zusammenwirken.',
    classify(
      'Ursachen von Kriegen: Liegt die Ursache eher im Innern eines Staates oder im Verhältnis zwischen Staaten?',
      ['im Innern', 'zwischen Staaten'],
      [
        ['Eine Führung sucht Zustimmung durch einen Erfolg nach außen', 0],
        ['Zwei Mächte rüsten gegeneinander auf', 1],
        ['Das Militär bestimmt die Politik ohne Kontrolle durch ein Parlament', 0],
        ['Ein Bündnis verpflichtet zum Beistand', 1],
        ['Zwei Staaten beanspruchen dasselbe Grenzgebiet', 1],
        ['Eine Ideologie der Partei erklärt Eroberung zum Ziel', 0],
      ],
      'Die Trennung ist ein Werkzeug. Im Einzelfall verstärken sich innere und äußere Gründe.',
    ),
    'innen',
  ],
  [
    'reihenfolge',
    'Eskalationen laufen oft in Stufen. Die Reihenfolge zeigt, wo Eingreifen noch möglich gewesen wäre.',
    sort(
      'Ordne die Stufen einer Eskalation (niedrigste zuerst).',
      [
        'Ein Streit um ein Gebiet bleibt ungelöst',
        'Beide Seiten rüsten auf und drohen',
        'Ein Zwischenfall löst ein Ultimatum aus',
        'Truppen werden mobilisiert',
        'Kampfhandlungen beginnen',
      ],
      'Je früher eingegriffen wird, desto mehr Möglichkeiten gibt es.',
    ),
    'stufen',
  ],
  [
    'these-erfunden',
    'Erklärungen für Kriege unterscheiden sich darin, ob sie mehrere Ursachen berücksichtigen. Die Sätze sind 2026 erfunden.',
    source({
      mode: 'text',
      question: 'Untersuche die erfundenen Antworten einer Klausur von 2026: Welche erklären einen Krieg mehrschichtig, welche zu einfach? Eine bloße Zeitangabe bleibt ohne Zuordnung.',
      source: invented('Klausurantworten zu Kriegsursachen'),
      categories: ['mehrschichtig', 'zu einfach'],
      segments: [
        { text: 'Rüstung und Bündnisse schufen die Lage, die Entscheidungen im Juli lösten den Krieg aus.', category: 'mehrschichtig' },
        { text: 'Das Attentat ist die ganze Ursache.', category: 'zu einfach' },
        { text: 'Wirtschaftliche Interessen und Feindbilder verstärkten sich gegenseitig.', category: 'mehrschichtig' },
        { text: 'Kriege entstehen, weil Menschen eben so sind.', category: 'zu einfach' },
        { text: 'Der Erste Weltkrieg begann im Sommer 1914.' },
      ],
      solution: 'Mehrschichtig: Lage und Entscheidung, Interessen und Feindbilder; zu einfach: nur Attentat, Menschennatur',
      explanation: 'Eine tragfähige Erklärung verbindet Ebenen und benennt Handelnde.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Überblick: Internationale Institutionen (Ergänzung zur Bank)
// ---------------------------------------------------------------------------
const INSTITUTIONEN = topic('institutionen', 'Vereinte Nationen', [
  [
    'art24',
    'Die Charta der Vereinten Nationen von 1945 verteilt die Aufgaben auf mehrere Organe. Der Sicherheitsrat hat eine besondere Stellung.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen der UN-Charta (Art. 24 und 27, Fassung seit 1965) zeigen, warum der Sicherheitsrat bei der Friedenssicherung blockiert werden kann?',
      source: germanVersion('Gründerstaaten der Vereinten Nationen', 'Charta der Vereinten Nationen (1945), Art. 24 und 27 in der seit 1965 geltenden Fassung', 1965, 'amtliche deutsche Fassung'),
      statement: 'Die Hauptverantwortung liegt beim Rat, doch ohne Zustimmung der ständigen Mitglieder fällt kein Sachbeschluss.',
      segments: [
        { text: '[…] übertragen ihre Mitglieder dem Sicherheitsrat die Hauptverantwortung für die Wahrung des Weltfriedens und der internationalen Sicherheit […]', evidence: true },
        { text: 'Jedes Mitglied des Sicherheitsrats hat eine Stimme.' },
        { text: 'Beschlüsse des Sicherheitsrats über Verfahrensfragen bedürfen der Zustimmung von neun Mitgliedern.' },
        { text: 'Beschlüsse des Sicherheitsrats über alle sonstigen Fragen bedürfen der Zustimmung von neun Mitgliedern einschließlich sämtlicher ständigen Mitglieder, […]', evidence: true },
      ],
      solution: 'Hauptverantwortung beim Rat; Sachbeschlüsse nur mit allen ständigen Mitgliedern',
      explanation: 'In der Praxis gilt eine Enthaltung nicht als Veto. Die Blockade entsteht durch eine Gegenstimme.',
    }),
    'art24',
  ],
  [
    'uniting',
    'Während des Koreakrieges beschloss die Generalversammlung 1950 die Resolution „Vereint für den Frieden“. Die Sowjetunion hatte den Sicherheitsrat zeitweise boykottiert.',
    source({
      mode: 'text',
      question: 'Analysiere die Resolution der Generalversammlung von 1950: Welche Sätze nennen die Bedingung, welche die Handlungsmöglichkeit?',
      source: translated('Generalversammlung der Vereinten Nationen', 'Resolution 377 (V), Präambel und Teil A, Ziffer 1', 1950, 'englischer Text, 3. November 1950'),
      categories: ['Bedingung', 'Handeln'],
      segments: [
        { text: 'Ein solches Versagen nimmt der Generalversammlung nicht ihre Rechte nach der Charta.' },
        { text: 'Wenn der Sicherheitsrat wegen fehlender Einigkeit der ständigen Mitglieder seine Hauptverantwortung für die Wahrung des Weltfriedens nicht erfüllt,', category: 'Bedingung' },
        { text: 'in einem Fall, in dem eine Bedrohung oder ein Bruch des Friedens oder eine Angriffshandlung vorzuliegen scheint,', category: 'Bedingung' },
        { text: 'soll die Generalversammlung sich sofort mit der Sache befassen,', category: 'Handeln' },
        { text: 'um den Mitgliedern geeignete Empfehlungen für gemeinsame Maßnahmen zu geben […]', category: 'Handeln' },
        { text: 'Tagt die Generalversammlung nicht, kann sie binnen 24 Stunden nach Antrag zu einer Notstandssondertagung zusammentreten.', category: 'Handeln' },
      ],
      solution: 'Bedingung: Uneinigkeit der Ständigen, Friedensbedrohung; Handeln: Befassung, Empfehlungen, Sondertagung',
      explanation: 'Die Versammlung kann empfehlen, aber nicht wie der Rat verbindlich Zwang anordnen. Die Resolution verschob Gewichte im System.',
    }),
    'uniting',
  ],
  [
    'voelkerbund',
    'Die Satzung des Völkerbundes war Teil des Versailler Vertrags von 1919. Sie regelte auch die Abstimmungen.',
    source({
      mode: 'text',
      question: 'Vergleiche Völkerbund (1919) und UNO (1945): Welche Sätze verlangen Einstimmigkeit aller, welche geben bestimmten Mitgliedern ein besonderes Gewicht?',
      source: germanVersion('Vertragsstaaten von Versailles', 'Satzung des Völkerbundes, Art. 5', 1919, 'deutsche Fassung des Vertrages'),
      categories: ['alle', 'bestimmte'],
      segments: [
        { text: 'Beschlüsse der Bundesversammlung oder des Rates erfordern Einstimmigkeit der in der Tagung vertretenen Bundesmitglieder, […]', category: 'alle' },
      ],
      second: {
        source: germanVersion('Gründerstaaten der Vereinten Nationen', 'Charta der Vereinten Nationen (1945), Art. 27 Abs. 1 und 3 in der seit 1965 geltenden Fassung', 1965, 'amtliche deutsche Fassung'),
        segments: [
          { text: 'Jedes Mitglied des Sicherheitsrats hat eine Stimme.' },
          { text: 'Beschlüsse des Sicherheitsrats über alle sonstigen Fragen bedürfen der Zustimmung von neun Mitgliedern einschließlich sämtlicher ständigen Mitglieder, […]', category: 'bestimmte' },
        ],
      },
      solution: 'Alle: Einstimmigkeit im Völkerbund; bestimmte: ständige Mitglieder im Sicherheitsrat',
      explanation: 'Im Völkerbund konnte jeder Vertreter blockieren, in der UNO nur ständige Mitglieder, dafür genügt ihr Nein allein.',
    }),
    'voelkerbund',
  ],
  [
    'organe',
    'Die Vereinten Nationen haben mehrere Organe mit verschiedenen Aufgaben. Ihre Zuständigkeiten ergänzen sich.',
    scheme({
      mode: 'place',
      question: 'Vereinte Nationen nach der Charta von 1945: Setze die vier Organe an ihren Platz.',
      scheme: {
        title: 'Vereinte Nationen',
        year: '1945',
        boxes: [
          { id: 'gv', label: 'General-|versammlung', row: 0, col: 1 },
          { id: 'sr', label: 'Sicher-|heitsrat', row: 1, col: 0 },
          { id: 'igh', label: 'Gerichts-|hof', row: 1, col: 2 },
          { id: 'gs', label: 'General-|sekretär', row: 2, col: 1 },
        ],
        relations: [
          { from: 'gv', to: 'sr', kind: 'waehlt' },
          { from: 'gv', to: 'igh', kind: 'waehlt' },
          { from: 'sr', to: 'igh', kind: 'waehlt' },
          { from: 'gv', to: 'gs', kind: 'ernennt' },
          { from: 'sr', to: 'gs', kind: 'beraet' },
        ],
        alt: 'Schema mit vier Organen und Pfeilen für Wahl, Ernennung und Empfehlung',
      },
      solution: 'Oben Generalversammlung, links Sicherheitsrat, rechts Gerichtshof, unten Generalsekretär',
      explanation: 'Die Versammlung wählt die nichtständigen Ratsmitglieder und ernennt den Generalsekretär auf Empfehlung des Rates. Die Richterinnen und Richter des Gerichtshofs wählen Versammlung und Rat unabhängig voneinander.',
    }),
    'organe',
  ],
  [
    'zustaendig',
    'Verschiedene Institutionen reagieren auf verschiedene Probleme. Nicht jede ist für alles zuständig.',
    match(
      'Welche Institution ist für den Fall vorrangig zuständig?',
      [
        ['Ein Streit zwischen zwei Staaten um eine Seegrenze soll gerichtlich entschieden werden', 'Internationaler Gerichtshof'],
        ['Einzelne Personen werden wegen Völkermords angeklagt', 'Internationaler Strafgerichtshof'],
        ['Gegen einen Friedensbrecher sollen verbindliche Zwangsmaßnahmen beschlossen werden', 'Sicherheitsrat'],
        ['Ein Menschenrecht einer Person in Europa wurde durch den Staat verletzt', 'Europäischer Gerichtshof für Menschenrechte'],
      ],
      'Welthandelsorganisation',
      'Der IGH richtet über Staaten, der Internationale Strafgerichtshof über Personen.',
    ),
  ],
  [
    'veto',
    'Das Vetorecht der fünf ständigen Mitglieder ist seit 1945 umstritten. Es hat Folgen und Begründungen.',
    classify(
      'Veto im Sicherheitsrat: Ist die Aussage ein Argument für das Vetorecht oder dagegen?',
      ['dafür', 'dagegen'],
      [
        ['Großmächte bleiben in der Organisation, weil sie nicht überstimmt werden', 0],
        ['Ein Angreifer mit Veto kann Maßnahmen gegen sich verhindern', 1],
        ['Zwang gegen eine Großmacht wäre ohnehin ein Weltkriegsrisiko', 0],
        ['Ein einzelner Staat kann den Willen einer großen Mehrheit aufhalten', 1],
        ['Die Verteilung bildet die Machtlage von 1945 ab und nicht die heutige', 1],
      ],
      'Die Abwägung reicht von Realismus bis Gerechtigkeit; Reformvorschläge scheiterten bisher.',
    ),
    'veto',
  ],
  [
    'zeitstrahl',
    'Institutionen entstanden oft nach Katastrophen oder Krisen. Ihre Aufgaben wuchsen mit der Zeit.',
    timeline({
      mode: 'place',
      question: 'Lege die Gründungen und Beschlüsse internationaler Institutionen auf den Zeitstrahl.',
      axis: { min: 1915, max: 2010, step: 1, tickStep: 20 },
      events: [
        { label: 'Völkerbund nimmt Arbeit auf', year: 1920, tolerance: 1 },
        { label: 'Vereinte Nationen gegründet', year: 1945, tolerance: 1 },
        { label: 'Resolution Vereint für den Frieden', year: 1950, tolerance: 1 },
        { label: 'Römisches Statut beschlossen', year: 1998, tolerance: 3 },
      ],
      solution: '1920, 1945, 1950, 1998',
      explanation: 'Das Römische Statut schuf den Internationalen Strafgerichtshof; er nahm 2002 seine Arbeit auf.',
    }),
  ],
  [
    'mitglieder',
    'Die Zahl der UN-Mitglieder wuchs nach 1945 stark, vor allem durch die Entkolonialisierung. Die Zusammensetzung des Sicherheitsrats änderte sich viel weniger.',
    classify(
      'Die UNO wächst von 51 Gründerstaaten auf fast das Vierfache: Was änderte sich dadurch, und was blieb bestehen?',
      ['änderte sich', 'blieb bestehen'],
      [
        ['Die Mehrheitsverhältnisse in der Generalversammlung', 0],
        ['Das Vetorecht derselben fünf Staatenplätze', 1],
        ['Das Gewicht von Fragen der Entwicklung und Kolonialherrschaft', 0],
        ['Die Zahl der nichtständigen Sitze im Sicherheitsrat (seit 1965)', 0],
        ['Der Grundsatz „ein Staat, eine Stimme“ in der Versammlung', 1],
      ],
      'Die Versammlung wurde vielfältiger, die Entscheidungsmacht im Rat blieb weitgehend bei den Mächten von 1945.',
    ),
    'mitglieder',
  ],
  [
    'srebrenica',
    'Internationale Missionen scheitern manchmal. Die Gründe liegen im Auftrag, in den Mitteln und im politischen Willen.',
    multi(
      'Welche Bedingungen braucht eine UN-Schutzzone, damit sie wirken kann? Wähle alle zutreffenden.',
      [
        'Ein klarer Auftrag mit der Erlaubnis, Schutz auch durchzusetzen.',
        'Genügend Truppen und politische Unterstützung der Mitglieder.',
      ],
      [
        'Die Erklärung des Rates, dass das Gebiet von nun an geschützt ist.',
        'Eine leichte Bewaffnung allein zur Selbstverteidigung, damit die Truppe neutral bleibt.',
        'Die Zusage der Angreifer, das Gebiet freiwillig zu achten.',
      ],
      'Ein Beschluss ohne Mittel erzeugt Erwartungen, die niemand einlöst.',
    ),
    'schutzzone',
  ],
  [
    'urteil',
    'Die Leistung internationaler Organisationen wird unterschiedlich beurteilt. Ein Urteil braucht Kriterien und Fälle.',
    mc(
      'Seit 1945 gab es zwischen den ständigen Mitgliedern des Sicherheitsrats keinen erklärten Krieg, aber viele andere Kriege. Welchen Anteil daran darf man der UNO zuschreiben?',
      'Sie ist höchstens ein Faktor neben Abschreckung und Interessen; anderswo blieb sie oft machtlos.',
      [
        'Sie hat den Großmachtkrieg allein verhindert, versagte aber bei kleineren Konflikten.',
        'Sie hat zwar vermittelt, ist aber als gescheitert anzusehen, weil weiter Kriege geführt wurden.',
        'Sie konnte zwar nicht zwingen, doch das Veto hat die Gegensätze der Mächte ausgeglichen.',
      ],
      'Ein fehlender Großmachtkrieg lässt sich nicht einer Ursache allein zuschreiben.',
    ),
    'urteil',
  ],
  [
    'ursache-wirkung',
    'Mängel der früheren Ordnung beeinflussten spätere Regeln. Ein Vergleich macht die Lehren sichtbar.',
    cause(
      'Verbinde jede Schwäche mit der späteren Antwort.',
      [
        ['Der Völkerbund verlangt Einstimmigkeit', 'Der Sicherheitsrat entscheidet mit Mehrheit und Vetorecht Weniger'],
        ['Die USA treten dem Völkerbund nicht bei', 'Die UNO wird unter US-Beteiligung gegründet'],
        ['Der Völkerbund kann Angreifern kaum Zwang entgegensetzen', 'Die Charta sieht verbindliche Maßnahmen nach Kapitel VII vor'],
        ['Der Rat ist durch ein Veto gelähmt', 'Die Generalversammlung kann nach 1950 Empfehlungen geben'],
      ],
      'Jede Antwort löst ein Problem und schafft neue Grenzen.',
    ),
    'lehren',
  ],
  [
    'mitwirkung',
    'Völkerrecht wirkt nur, wenn Staaten es anerkennen und durchsetzen. Eigene Zwangsmittel hat das Völkerrecht nur wenige.',
    mc(
      'Warum kann der Internationale Gerichtshof nicht jeden Staat zu einem Urteil zwingen?',
      'Er braucht die Anerkennung seiner Zuständigkeit und verfügt nicht über eigene Truppen.',
      [
        'Seine Urteile bedürfen nach der Charta zuerst der Zustimmung der Generalversammlung.',
        'Der Sicherheitsrat kann jedes seiner Urteile mit einfacher Mehrheit wieder aufheben.',
        'Er darf erst tätig werden, wenn zwischen den beiden Staaten bereits Krieg herrscht.',
      ],
      'Urteile binden die Parteien, die die Zuständigkeit anerkannt haben; die Durchsetzung hängt von Staaten und Rat ab.',
    ),
    'igh',
  ],
  [
    'kapitel',
    'Die Charta der Vereinten Nationen unterscheidet die friedliche Beilegung von Streit (Kapitel VI) und Maßnahmen bei Bedrohung oder Bruch des Friedens (Kapitel VII). Beide Wege beschreiten verschiedene Stufen des Eingreifens.',
    classify(
      'UN-Charta: Gehört die Maßnahme zur friedlichen Streitbeilegung oder zu den Zwangsmaßnahmen?',
      ['friedliche Beilegung', 'Zwangsmaßnahme'],
      [
        ['Der Rat empfiehlt den Parteien, zu verhandeln', 0],
        ['Ein Waffenembargo wird verbindlich beschlossen', 1],
        ['Eine Untersuchung klärt, ob ein Streit den Frieden gefährden kann', 0],
        ['Wirtschaftsbeziehungen zu einem Staat werden verbindlich unterbrochen', 1],
        ['Der Rat ermächtigt zum Einsatz von Streitkräften', 1],
        ['Die Parteien werden an ein Schiedsgericht verwiesen', 0],
      ],
      'Nur die Maßnahmen nach Kapitel VII kann der Rat gegen den Willen eines Staates durchsetzen.',
    ),
    'kapitel',
  ],
  [
    'reihenfolge',
    'Die Institutionen der Friedenssicherung wurden schrittweise aufgebaut. Die Reihenfolge zeigt die Entwicklung.',
    sort(
      'Ordne die Entwicklungsschritte nach der Zeit (früheste zuerst).',
      [
        'Haager Friedenskonferenzen richten Schiedsverfahren ein',
        'Völkerbund wird gegründet',
        'Vereinte Nationen werden gegründet',
        'Europäische Menschenrechtskonvention',
        'Internationaler Strafgerichtshof nimmt Arbeit auf',
      ],
      '1899/1907, 1920, 1945, 1950 und 2002.',
    ),
    'reihe',
  ],
])

export const GESCHICHTE_OS_LK12_LB1A_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk12-lb1-ideen': IDEEN,
  'ge-lk12-lb1-macht': MACHT,
  'ge-lk12-lb1-zaesur': ZAESUR,
  'ge-lk12-lb1-strukturen': STRUKTUREN,
  'ge-lk12-lb1-akteure': AKTEURE,
  'ge-lk12-lb1-fallstudie-1': FALL1,
  'ge-lk12-lb1-methoden': METHODEN,
  'ge-lk12-lb1-gewalt': GEWALT,
  'ge-lk12-lb1-frieden__neu': FRIEDEN,
  'ge-lk12-lb1-kriegsursachen__neu': URSACHEN,
  'ge-lk12-lb1-institutionen__neu': INSTITUTIONEN,
}
