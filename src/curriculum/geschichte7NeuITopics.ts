/**
 * Geschichte Klasse 7, Paket I: LB2 „Absolutismus und Aufklärung“ und Wahlbereiche Reformation.
 * Neu-Kopien zu vorhandenen Themen und zwei bisher leere Themen. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-i.md.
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
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, optionale Fakt-ID gegen Doppelung in einer Runde] */
type Item = [key: string, wissen: string, build: Build, fact?: string]

const fw = (text: string, page: string) =>
  bioFw(text, `Wikipedia: ${page}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`)

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:k7i:${name}:${key}`
    return {
      ...build(rng),
      dedupeKey,
      contentIds: fact ? [dedupeKey, `ge:k7i:fakt:${fact}`] : [dedupeKey],
      fachwissen: fw(wissen, page),
    }
  }
}

const NO_FW = bioFw('')

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => () =>
  multiSelectTask({ question, choices: [...correct, ...wrong], correct, solution: correct.join('; '), explanation })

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
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
const example = (title: string) => ({
  author: 'TaskTrophy',
  title,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

// ---------------------------------------------------------------------------
// Absolutismus und Aufklärung – Überblick: Anspruch und Wirklichkeit
// ---------------------------------------------------------------------------
const ABSOLUTISMUS = topic('absolutismus', 'Absolutismus', [
  [
    'wortsinn',
    'Die Bezeichnung für diese Herrschaftsform wurde erst später geprägt. Sie fasst Herrschaften zusammen, die sich von Land zu Land deutlich unterschieden.',
    mc(
      'Lateinisch „legibus solutus“ beschreibt den Anspruch eines absoluten Herrschers. Was bedeutet es?',
      'von den Gesetzen losgelöst',
      ['durch das Volk gewählt', 'an Beschlüsse der Stände gebunden', 'vom Papst eingesetzt'],
      '„legibus solutus“ heißt „von den Gesetzen befreit“. Daher kommt das Wort Absolutismus.',
    ),
  ],
  [
    'anspruch-wirklichkeit',
    'Könige stellten sich gern als allmächtig dar. Im Alltag waren sie auf Menschen, Geld und langsame Verkehrswege angewiesen.',
    classify(
      'Anspruch oder Wirklichkeit? Ordne die Aussagen über absolutistische Herrschaft ein.',
      ['So wollte der König gesehen werden', 'So sah es oft in der Praxis aus'],
      [
        ['Alle Gewalt geht vom Herrscher aus', 0],
        ['Der König ist nur Gott Rechenschaft schuldig', 0],
        ['Der Wille des Königs erreicht jeden Ort', 0],
        ['Alte Rechte von Provinzen und Städten bremsen', 1],
        ['Für viele Vorhaben fehlt Geld', 1],
        ['Nachrichten brauchen Tage oder Wochen', 1],
      ],
      'Der Anspruch war groß. Alte Rechte, Geldmangel und lange Wege setzten der Macht Grenzen.',
    ),
    'grenzen',
  ],
  [
    'etat-moi',
    'Berühmte Sätze werden oft Herrschern zugeschrieben, um eine ganze Epoche auf den Punkt zu bringen. Historiker prüfen, ob es dafür Zeugnisse aus der Zeit gibt.',
    mc(
      'Ludwig XIV. soll gesagt haben: „Der Staat bin ich.“ Was ist über diesen Satz bekannt?',
      'Er ist aus seiner Zeit nicht belegt',
      ['Er steht in einem Gesetz des Königs', 'Er ist als Tonaufnahme erhalten', 'Er stammt aus der Bill of Rights'],
      'Für den Satz fehlt ein Beleg aus der Zeit. Er gilt als später zugeschrieben, auch wenn er zum Anspruch des Königs passt.',
    ),
    'etat',
  ],
  [
    'etat-moi-quelle',
    'Ein Zitat ohne Quelle kann trotzdem weit verbreitet sein. Deshalb fragt man nach Ort, Zeit und Aufzeichnung.',
    source({
      mode: 'text',
      question: 'Ein Lexikontext über einen berühmten Satz: Was gilt als gesichert, was ist nur erzählt, was ist Deutung?',
      source: example('„Der Staat bin ich“'),
      categories: ['gesichert', 'nur erzählt', 'Deutung'],
      segments: [
        { text: 'Ludwig XIV. regierte nach 1661 ohne leitenden Minister.', category: 'gesichert' },
        { text: 'Er soll 1655 vor Richtern gerufen haben: „Der Staat bin ich!“', category: 'nur erzählt' },
        { text: 'In den Protokollen dieser Richter steht der Satz nicht.', category: 'gesichert' },
        { text: 'Der Satz fasst seinen Herrschaftsanspruch treffend zusammen.', category: 'Deutung' },
        { text: 'Mehr dazu findest du im nächsten Abschnitt.' },
      ],
      solution: 'gesichert: Sätze 1 und 3; nur erzählt: Satz 2; Deutung: Satz 4',
      explanation: 'Gesichert ist, was Zeugnisse belegen. Der Ausruf ist nur erzählt. Ob er „treffend“ ist, ist eine Deutung.',
    }),
    'etat',
  ],
  [
    'gottesgnade',
    'Jacques Bénigne Bossuet war Bischof und Erzieher des französischen Thronfolgers. Er schrieb über die Pflichten und die Würde eines Königs.',
    cause(
      'Die Lehre vom Gottesgnadentum: Ordne jeder Begründung die passende Folgerung zu.',
      [
        ['Der König hat sein Amt von Gott', 'Widerstand gegen ihn gilt als Unrecht gegen Gottes Ordnung'],
        ['Nur Gott darf über den König richten', 'Kein Gericht der Untertanen darf ihn zur Rechenschaft ziehen'],
        ['Der König muss sich vor Gott verantworten', 'Auch er soll Gottes Gebote achten'],
      ],
      'Das Gottesgnadentum erhöhte den König, legte ihm aber auch Pflichten auf.',
    ),
  ],
  [
    'europa-hoefe',
    'Nicht jedes Land Europas wurde absolutistisch regiert. In manchen Ländern behielten Versammlungen der Stände oder ein Parlament viel Einfluss.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'Tippe die Stadt an, in deren Land sich das Parlament 1688/89 dauerhaft gegen den König durchsetzte.',
      places: ['london', 'paris', 'madrid', 'wien', 'berlin', 'moskau'],
      targets: ['london'],
      names: true,
      solution: 'London (England)',
      explanation: 'In England sicherte die Bill of Rights 1689 die Rechte des Parlaments. Es wurde kein absolutistischer Staat.',
    }),
    'england',
  ],
  [
    'england-vergleich',
    'Um 1700 gab es in Europa sehr verschiedene Staatsordnungen. Ein Vergleich zeigt, wer jeweils über Gesetze und Steuern mitbestimmte.',
    classify(
      'Vergleiche Frankreich unter Ludwig XIV. und England nach 1689.',
      ['Frankreich unter Ludwig XIV.', 'England nach 1689'],
      [
        ['Die Generalstände werden nicht einberufen', 0],
        ['Der König beansprucht die Gesetzgebung allein', 0],
        ['Neue Steuern brauchen die Zustimmung des Parlaments', 1],
        ['Der König darf Gesetze nicht eigenmächtig aufheben', 1],
      ],
      'In Frankreich regierte der König ohne Ständeversammlung. In England begrenzte das Parlament den König.',
    ),
    'england',
  ],
  [
    'zeitraum',
    'Als Blütezeit des Absolutismus gelten die Jahrzehnte zwischen den großen Religionskriegen und der Französischen Revolution. Die Grenzen sind spätere Absprachen.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum auf, in dem Ludwig XIV. selbst regierte (ohne leitenden Minister).',
      axis: { min: 1600, max: 1800, step: 1, tickStep: 50 },
      from: 1661,
      to: 1715,
      tolerance: 6,
      solution: '1661 bis 1715',
      explanation: 'König war er seit 1643. Selbst regierte er nach dem Tod Mazarins von 1661 bis 1715.',
    }),
  ],
  [
    'jahrhunderte',
    'England, Frankreich und die deutschen Länder entwickelten sich sehr verschieden. Aufklärer verglichen solche Ordnungen und stritten darüber, welche Herrschaft vernünftig ist.',
    timeline({
      mode: 'place',
      question: 'Ordne die Ereignisse aus dem Zeitalter von Absolutismus und Aufklärung zeitlich ein.',
      axis: { min: 1600, max: 1800, step: 1, tickStep: 50 },
      events: [
        { label: 'Bill of Rights in England', year: 1689, tolerance: 8 },
        { label: 'Montesquieus „Geist der Gesetze“', year: 1748, tolerance: 10 },
        { label: 'Französische Revolution beginnt', year: 1789, tolerance: 8 },
        { label: 'Ludwig XIV. wird König', year: 1643, tolerance: 10 },
      ],
      solution: '1643 König, 1689 Bill of Rights, 1748 Montesquieu, 1789 Revolution',
      explanation: 'Aufklärer kritisierten den Absolutismus, während er noch bestand. 1789 endete er in Frankreich.',
    }),
  ],
  [
    'spannung',
    'Aufklärer forderten, jede Ordnung mit der Vernunft zu prüfen. Manche Fürsten lasen ihre Schriften und übernahmen einzelne Gedanken.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze zeigen, dass ein Fürst Gedanken der Aufklärung übernehmen und trotzdem allein regieren konnte?',
      statement: 'Reformen und Alleinherrschaft schlossen sich nicht aus.',
      source: example('Ein Fürst und seine Reformen'),
      segments: [
        { text: 'Der Fürst schafft eine grausame Strafe ab, weil Gelehrte sie unvernünftig nennen.', evidence: true },
        { text: 'Ob und wann er etwas ändert, bestimmt aber nur er.', evidence: true },
        { text: 'Am Abend spielt die Hofkapelle.' },
        { text: 'Das Schloss hat einen großen Garten.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Der erste Satz zeigt die Reform, der zweite, dass die Entscheidung beim Fürsten blieb.',
    }),
    'aufgeklaert',
  ],
  [
    'merkmale',
    'Herrscher versuchten, Aufgaben in ihrer Hand zu bündeln, die vorher auf viele verteilt waren. Das gelang von Land zu Land unterschiedlich gut.',
    multi(
      'Welche zwei Merkmale sind typisch für einen absolutistisch regierten Staat?',
      ['Ein stehendes Heer unter dem Befehl des Herrschers', 'Beamte, die im Auftrag des Herrschers verwalten'],
      ['Ein Parlament, das den Herrscher absetzen kann', 'Richter, die von den Untertanen gewählt werden', 'Gleiche Rechte für alle Stände'],
      'Heer und Beamte stärkten die Zentrale. Gleichheit und Wahlen gehörten nicht dazu.',
    ),
  ],
  [
    'begriffe',
    'Die Gesellschaft war in Stände gegliedert, und die oberen Stände hatten besondere Rechte. Herrscher mussten mit diesen Rechten rechnen, wenn sie ihre Macht ausbauen wollten.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Souveränität', 'höchste Entscheidungsgewalt im Staat'],
        ['Stehendes Heer', 'Truppen, die auch im Frieden bereitstehen'],
        ['Privileg', 'besonderes Vorrecht für einzelne Gruppen'],
        ['Untertan', 'wer der Herrschaft eines Fürsten unterworfen ist'],
      ],
      'gewählte Vertretung aller Einwohner',
      'Diese vier Begriffe helfen, Herrschaft und Ständegesellschaft zu beschreiben.',
    ),
  ],
  [
    'staende-grenzen',
    'Auch ein mächtiger König konnte nicht alles ändern. Gewohnheiten, Verträge und Glaubensregeln galten weiter.',
    mc(
      'Warum konnte selbst ein absoluter König nicht einfach tun, was er wollte?',
      'Er war auf Adel, Beamte und Geld angewiesen',
      ['Er musste sich alle vier Jahre wählen lassen', 'Ein Gericht des Volkes konnte ihn absetzen', 'Jedes Gesetz brauchte eine Volksabstimmung'],
      'Ohne Helfer und Einnahmen ließ sich nichts durchsetzen. Wahlen und Volksabstimmungen gab es nicht.',
    ),
    'grenzen',
  ],
  [
    'bodin',
    'Jean Bodin und Thomas Hobbes begründeten in ihren Büchern eine starke, ungeteilte Staatsgewalt. Beide schrieben in Zeiten blutiger Bürgerkriege.',
    cause(
      'Warum fanden viele eine starke Herrschaft richtig? Ordne Ursache und Wirkung zu.',
      [
        ['Religionskriege zerrissen Länder', 'Viele wünschten sich einen Herrscher, der für Ruhe sorgt'],
        ['Kriege zwischen Staaten häuften sich', 'Herrscher bauten dauerhafte Heere auf'],
        ['Dauerhafte Heere kosteten viel', 'Herrscher brauchten regelmäßige Steuern'],
        ['Steuern mussten eingezogen werden', 'Die Zahl der Beamten wuchs'],
      ],
      'Krieg, Heer, Steuern und Verwaltung verstärkten sich gegenseitig.',
    ),
  ],
  [
    'kette',
    'Die Fronde war ein Aufstand des obersten Pariser Gerichts und hoher Adliger gegen die Regierung. Versailles lag außerhalb von Paris und wurde zu einer riesigen Schlossanlage ausgebaut.',
    sort(
      'Bringe die Entwicklung in Frankreich in die richtige zeitliche Reihenfolge.',
      [
        'Aufstand der Fronde gegen die Regierung',
        'Ludwig XIV. übernimmt selbst die Regierung',
        'Der Hof zieht nach Versailles',
        'Ludwig XIV. stirbt',
      ],
      'Fronde 1648–1653, Selbstregierung 1661, Umzug 1682, Tod 1715.',
    ),
  ],
  [
    'urteil',
    'Historiker streiten, wie „absolut“ die Könige wirklich waren. Manche halten den Begriff für irreführend.',
    source({
      mode: 'text',
      question: 'Zwei Schulbuchsätze und mehr: Welche Sätze sind vorsichtig formuliert, welche übertreiben?',
      source: example('Wie mächtig war der König?'),
      categories: ['vorsichtig', 'übertrieben'],
      segments: [
        { text: 'Der König beanspruchte die höchste Gewalt, stieß aber auf Grenzen.', category: 'vorsichtig' },
        { text: 'Nichts geschah im Reich ohne seinen ausdrücklichen Befehl.', category: 'übertrieben' },
        { text: 'In vielen Provinzen galten weiterhin eigene Rechte.', category: 'vorsichtig' },
        { text: 'Sämtliche Untertanen gehorchten immer und sofort.', category: 'übertrieben' },
        { text: 'Darüber sprechen wir nun.' },
      ],
      solution: 'vorsichtig: Sätze 1 und 3; übertrieben: Sätze 2 und 4',
      explanation: 'Wörter wie „nichts“, „sämtliche“ und „immer“ halten einer Prüfung selten stand.',
    }),
    'grenzen',
  ],
])

// ---------------------------------------------------------------------------
// Ludwig XIV.: Person, Hof, Gesellschaft
// ---------------------------------------------------------------------------
const FRANKREICH = topic('frankreich', 'Ludwig XIV.', [
  [
    'biografie',
    'Ludwig wurde schon als Kind König. In seiner Jugend erlebte er einen Aufstand, der den Hof aus Paris vertrieb.',
    sort(
      'Bringe die Stationen im Leben Ludwigs XIV. in die richtige Reihenfolge.',
      ['König als Kind', 'Flucht vor dem Aufstand der Fronde', 'Regierung ohne leitenden Minister', 'Widerruf des Edikts von Nantes'],
      'König 1643, Fronde ab 1648, Selbstregierung 1661, Widerruf 1685.',
    ),
  ],
  [
    'regierungsdauer',
    'Ludwig XIV. gehört zu den am längsten regierenden Herrschern Europas. In den ersten Jahren führte Kardinal Mazarin die Geschäfte.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre war Ludwig XIV. König?',
      axis: { min: 1600, max: 1750, step: 1, tickStep: 50 },
      from: 1643,
      to: 1715,
      label: 'König von 1643 bis 1715',
      solution: '72 Jahre',
      explanation: '1715 minus 1643 ergibt 72 Jahre.',
    }),
  ],
  [
    'versailles-zweck',
    'Versailles war zuerst ein kleines Jagdschloss. Ludwig XIV. ließ es zu einer riesigen Anlage mit Gärten ausbauen.',
    mc(
      'Warum wollte Ludwig XIV. viele Adlige dauerhaft an seinem Hof haben?',
      'So konnte er sie beobachten und an sich binden',
      ['So konnten sie ihn besser überstimmen', 'So konnten sie ihre Güter besser verwalten', 'So wählten sie jedes Jahr die Minister'],
      'Wer am Hof lebte, hoffte auf die Gunst des Königs und konnte weniger leicht gegen ihn arbeiten.',
    ),
    'hof-adel',
  ],
  [
    'lever',
    'Am Hof regelte eine strenge Etikette, wer was tun durfte. Kleidung und Feste kosteten die Höflinge sehr viel.',
    cause(
      'Wie wirkte das Hofleben auf den Adel? Ordne Ursache und Wirkung zu.',
      [
        ['Beim Aufstehen des Königs zu helfen gilt als große Ehre', 'Adlige drängen sich um die Nähe des Königs'],
        ['Kleidung und Feste am Hof sind teuer', 'Viele Adlige sind auf Geld vom König angewiesen'],
        ['Adlige leben lange am Hof', 'Sie sind seltener auf ihren Gütern in der Provinz'],
      ],
      'Ehre, Kosten und Abwesenheit von der Heimat machten den Adel abhängiger.',
    ),
    'hof-adel',
  ],
  [
    'portraet',
    'Herrscherbilder wurden sorgfältig geplant. Kleidung, Haltung und Gegenstände sollten eine Botschaft senden.',
    source({
      mode: 'image',
      question: 'Rigaud malte Ludwig XIV. im Jahr 1701. Ordne den markierten Stellen ihre Bedeutung zu.',
      source: { author: 'Hyacinthe Rigaud', title: 'Ludwig XIV. in Rüstung', year: 1701, reference: 'Gemälde, Museo del Prado, Madrid', kind: 'original' },
      image: {
        src: '/history/ge-k7i-ludwig-rigaud.jpg',
        alt: 'Ganzfiguriges Gemälde eines Mannes mit großer Perücke in Rüstung, im Hintergrund eine Landschaft',
        attribution: 'Hyacinthe Rigaud, gemeinfrei, Wikimedia Commons',
        width: 500,
        height: 804,
      },
      points: [
        { x: 21, y: 46, meaning: 'Er hat den Oberbefehl und gibt die Anweisungen' },
        { x: 68, y: 37, meaning: 'Er zeigt sich bereit, selbst in den Kampf zu ziehen' },
        { x: 9, y: 54, meaning: 'Er erinnert an Schlachten, die in seinem Namen geschlagen wurden' },
      ],
      distractors: ['Er bittet das Volk um seine Wahl'],
      solution: 'Stab: Oberbefehl; Rüstung: Kampfbereitschaft; Kämpfe im Hintergrund: Erinnerung an Schlachten',
      explanation: 'Stab, Rüstung und Schlachtfeld zeigen den König als siegreichen Heerführer, so wie er gesehen werden wollte.',
    }),
  ],
  [
    'portraet-kritik',
    'Ein Gemälde im Auftrag eines Herrschers ist eine Quelle. Sie sagt viel über seine Absichten und weniger über seinen Alltag.',
    mc(
      'Wofür ist ein Herrscherbild wie das von Rigaud besonders aufschlussreich?',
      'Dafür, wie der König gesehen werden wollte',
      ['Dafür, wie Bauern in der Provinz lebten', 'Dafür, was seine Gegner über ihn dachten', 'Dafür, wie ein gewöhnlicher Tag im Schloss ablief'],
      'Der Auftraggeber bestimmte die Wirkung. Das Bild ist Selbstdarstellung.',
    ),
  ],
  [
    'staende',
    'In Frankreich gehörte jeder Mensch zu einem Stand. Die Geburt entschied meist, zu welchem.',
    classify(
      'Ordne die Menschen den drei Ständen zu.',
      ['1. Stand: Geistlichkeit', '2. Stand: Adel', '3. Stand'],
      [
        ['Bischof', 0],
        ['Dorfpfarrer', 0],
        ['Herzog am Hof', 1],
        ['Offizier aus altem Adel', 1],
        ['Kaufmann in Lyon', 2],
        ['Tagelöhnerin auf dem Land', 2],
      ],
      'Zum dritten Stand gehörte die große Mehrheit: vom reichen Kaufmann bis zur Tagelöhnerin.',
    ),
  ],
  [
    'steuern',
    'Der Staat nahm direkte Steuern auf Land und Personen und indirekte Steuern auf Waren wie Salz. Nicht alle Stände zahlten gleich.',
    source({
      mode: 'evidence',
      question: 'Welcher Satz zeigt, dass die Lasten ungleich verteilt waren?',
      statement: 'Die Stände wurden bei den Steuern ungleich behandelt.',
      source: example('Klage aus einem Dorf'),
      segments: [
        { text: 'Unser Dorf liegt an einem Bach.' },
        { text: 'Wir Bauern zahlen die Landsteuer, der Herr im Schloss zahlt sie nicht.', evidence: true },
        { text: 'Im letzten Sommer hat es oft geregnet.' },
        { text: 'Am Sonntag gehen wir zur Kirche.' },
      ],
      solution: 'Satz 2',
      explanation: 'Adel und Geistlichkeit waren von der direkten Steuer weitgehend befreit.',
    }),
    'steuerfrei',
  ],
  [
    'privileg',
    'Die Vorrechte der oberen Stände stammten aus früheren Jahrhunderten. Auch ein starker König schaffte sie nicht einfach ab.',
    multi(
      'Welche zwei Gruppen waren von der direkten Steuer weitgehend befreit?',
      ['der Adel', 'die Geistlichkeit'],
      ['die Bauern', 'die Handwerker', 'die Tagelöhner'],
      'Erster und zweiter Stand hatten Steuervorrechte. Die Last trug vor allem der dritte Stand.',
    ),
    'steuerfrei',
  ],
  [
    'schulden',
    'Schlösser, Hof und vor allem Kriege verschlangen riesige Summen. Am Ende seiner Herrschaft hinterließ Ludwig XIV. hohe Schulden.',
    classify(
      'Staatskasse unter Ludwig XIV.: Was brachte Geld hinein, was kostete Geld?',
      ['Einnahmen', 'Ausgaben'],
      [
        ['Steuer auf das Salz', 0],
        ['Zölle auf Waren', 0],
        ['Steuer auf Land und Personen', 0],
        ['Sold und Verpflegung für das Heer', 1],
        ['Bau und Ausbau von Versailles', 1],
        ['Pensionen für Höflinge', 1],
      ],
      'Steuern und Zölle füllten die Kasse. Kriege und Hof kosteten aber mehr, als hereinkam, und die Schulden wuchsen.',
    ),
    'schulden',
  ],
  [
    'hugenotten',
    'Das Edikt von Nantes hatte 1598 den Hugenotten, französischen Protestanten, die Ausübung ihres Glaubens erlaubt. 1685 widerrief Ludwig XIV. diese Rechte.',
    cause(
      'Der Widerruf von 1685 und seine Folgen: Ordne Ursache und Wirkung zu.',
      [
        ['Der König will nur einen Glauben in seinem Reich', 'Protestantische Gottesdienste werden verboten'],
        ['Hugenotten werden verfolgt', 'Sehr viele fliehen ins Ausland'],
        ['Viele Fachleute verlassen Frankreich', 'Aufnehmende Länder wie Brandenburg gewinnen Handwerker'],
      ],
      'Die Verfolgung traf die Betroffenen hart und schadete auch der französischen Wirtschaft.',
    ),
    'hugenotten',
  ],
  [
    'edikt-jahr',
    'Die Religionspolitik eines Königs konnte Rechte geben und wieder nehmen. Beides wurde in Edikten, also königlichen Erlassen, festgehalten.',
    timeline({
      mode: 'place',
      question: 'Lege die drei Ereignisse auf den Zeitstrahl.',
      axis: { min: 1575, max: 1725, step: 1, tickStep: 50 },
      events: [
        { label: 'Edikt von Nantes schützt Hugenotten', year: 1598, tolerance: 8 },
        { label: 'Hof zieht nach Versailles', year: 1682, tolerance: 8 },
        { label: 'Ludwig XIV. stirbt', year: 1715, tolerance: 8 },
      ],
      solution: '1598 Edikt von Nantes, 1682 Versailles, 1715 Tod',
      explanation: 'Heinrich IV. erließ das Edikt von Nantes. Sein Enkel Ludwig XIV. hob es 1685 auf.',
    }),
  ],
  [
    'sonnenkoenig',
    'Ludwig XIV. trat in seiner Jugend selbst in Tanzaufführungen auf. Die Sonne wurde zu seinem Zeichen.',
    mc(
      'Was sollte das Zeichen der Sonne über den König aussagen?',
      'Er ist die Mitte, um die sich alles dreht',
      ['Er teilt seine Macht mit dem Parlament', 'Er steht im Schatten seiner Minister', 'Er bleibt nur für kurze Zeit im Amt'],
      'Wie die Planeten um die Sonne sollte sich alles um den König ordnen.',
    ),
  ],
  [
    'begriffe',
    'Das Leben am Hof folgte festen Abläufen vom Morgen bis zum Abend. Auch in Glaubensfragen wollte der König selbst bestimmen, was in seinem Reich galt.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Etikette', 'strenge Regeln für das Verhalten am Hof'],
        ['Lever', 'feierliches Aufstehen des Königs am Morgen'],
        ['Hugenotten', 'französische Protestanten'],
        ['Edikt', 'Erlass eines Herrschers'],
      ],
      'Versammlung aller drei Stände',
      'Etikette und Lever gehören zum Hofleben, Hugenotten und Edikt zur Religionspolitik.',
    ),
    'hugenotten',
  ],
  [
    'versailles-leben',
    'Seit 1682 war Versailles Wohnsitz des Königs und Sitz der Regierung. Mehrere tausend Menschen gehörten zum Hof.',
    classify(
      'Wer profitierte wovon, wer trug Lasten? Ordne ein.',
      ['Leben am Hof', 'Leben vieler Bauern'],
      [
        ['Teilnahme an Festen und Jagden', 0],
        ['Hoffnung auf Ämter und Pensionen', 0],
        ['Abgaben an Grundherr, Kirche und Staat', 1],
        ['Schlechte Ernten bedeuten schnell Hunger', 1],
      ],
      'Der Glanz des Hofes stand im Gegensatz zum Leben der meisten Menschen.',
    ),
  ],
  [
    'urteil',
    'Zeitgenossen beurteilten den König unterschiedlich. Spätere Generationen tun das ebenfalls.',
    source({
      mode: 'text',
      question: 'Trenne Tatsachen und Wertungen über Ludwig XIV.',
      source: example('Referat über den Sonnenkönig'),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: '1682 zog der Hof nach Versailles.', category: 'Tatsache' },
        { text: 'Versailles ist das schönste Schloss der Welt.', category: 'Wertung' },
        { text: '1685 wurde das Edikt von Nantes widerrufen.', category: 'Tatsache' },
        { text: 'Der König war leider viel zu eitel.', category: 'Wertung' },
        { text: 'Nun folgt ein Bild.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Wertungen: Sätze 2 und 4',
      explanation: 'Jahre und Ereignisse lassen sich prüfen. „Schönste“ und „zu eitel“ sind Urteile.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Machtstützen: Heer, Verwaltung, Justiz, Kirche, Merkantilismus
// ---------------------------------------------------------------------------
const APPARAT: ConstitutionTaskInput['scheme'] = {
  title: 'Verwaltung unter Ludwig XIV. (vereinfacht)',
  year: 'um 1680',
  boxes: [
    { id: 'koenig', label: 'König', row: 0, col: 1 },
    { id: 'minister', label: 'Minister', row: 1, col: 0 },
    { id: 'intendanten', label: 'Intendanten', row: 1, col: 2 },
    { id: 'provinzen', label: 'Provinzen', row: 2, col: 2, group: true },
  ],
  relations: [
    { from: 'koenig', to: 'minister', kind: 'ernennt' },
    { from: 'koenig', to: 'intendanten', kind: 'entsendet' },
    { from: 'intendanten', to: 'provinzen', kind: 'ueberwacht' },
  ],
}

const MACHT = topic('machtstuetzen', 'Absolutismus', [
  [
    'saeulen',
    'Ein König allein kann ein großes Land nicht regieren. Er braucht Menschen und Einrichtungen, die seinen Willen umsetzen.',
    match(
      'Ordne jeder Machtstütze ihre Aufgabe zu.',
      [
        ['Stehendes Heer', 'Kriege führen und Aufstände niederschlagen'],
        ['Beamte', 'Befehle umsetzen und Steuern einziehen'],
        ['Kirche', 'die Herrschaft als gottgewollt verkünden'],
        ['Hof', 'den Adel an den König binden'],
      ],
      'den König wählen und absetzen',
      'Heer, Verwaltung, Kirche und Hof stützten gemeinsam die Herrschaft.',
    ),
  ],
  [
    'schema-besetzen',
    'Unter Ludwig XIV. bekamen Beamte in den Provinzen mehr Gewicht. Alte Adelsfamilien und Provinzversammlungen verloren an Einfluss.',
    scheme({
      mode: 'place',
      question: 'Setze die Begriffe in das Schema der Verwaltung ein.',
      scheme: APPARAT,
      blanks: ['koenig', 'minister', 'intendanten'],
      distractors: ['Parlament'],
      solution: 'König an der Spitze, Minister ernannt, Intendanten in die Provinzen entsandt',
      explanation: 'Der König ernannte Minister und schickte Intendanten in die Provinzen.',
    }),
    'intendanten',
  ],
  [
    'intendanten',
    'Ludwig XIV. baute ein Netz von rund dreißig königlichen Vertretern in den Provinzen auf. Sie konnten jederzeit abberufen werden.',
    mc(
      'Warum waren die Intendanten für den König besonders nützlich?',
      'Sie hingen von ihm ab und konnten abberufen werden',
      ['Sie erbten ihr Amt und waren unabhängig', 'Sie wurden von den Provinzen selbst gewählt', 'Sie durften seine Befehle ablehnen'],
      'Wer jederzeit abgesetzt werden kann, führt Befehle eher aus.',
    ),
    'intendanten',
  ],
  [
    'merkantil-ziel',
    'Jean-Baptiste Colbert leitete unter Ludwig XIV. die Finanzen und viele weitere Bereiche. Seine Wirtschaftspolitik heißt Merkantilismus.',
    mc(
      'Welches Ziel hatte der Merkantilismus vor allem?',
      'Mehr Geld ins Land und in die Staatskasse bringen',
      ['Alle Zölle an den Außengrenzen abschaffen', 'Die Steuern für Bauern ganz aufheben', 'Jeden Handel mit dem Ausland beenden'],
      'Der Staat sollte reicher werden, um Hof, Heer und Kriege bezahlen zu können.',
    ),
  ],
  [
    'merkantil-massnahmen',
    'Colbert förderte Manufakturen, große Werkstätten mit Arbeitsteilung. Er holte auch Fachleute aus dem Ausland.',
    classify(
      'Merkantilismus: Was wurde gefördert, was erschwert?',
      ['gefördert', 'erschwert'],
      [
        ['Ausfuhr fertiger Waren', 0],
        ['Einfuhr billiger Rohstoffe', 0],
        ['eigene Manufakturen', 0],
        ['Einfuhr fertiger Waren aus dem Ausland', 1],
        ['Ausfuhr von Geld und Edelmetall', 1],
      ],
      'Rohstoffe herein, teure Fertigwaren hinaus: So sollte Geld ins Land fließen.',
    ),
  ],
  [
    'kreislauf',
    'Manufakturen stellten in großer Zahl Waren her, etwa Stoffe oder Spiegel. Der Staat schützte sie durch Zölle.',
    sort(
      'Bringe die Überlegung der Merkantilisten in eine sinnvolle Reihenfolge.',
      [
        'Rohstoffe werden ins Land geholt',
        'Manufakturen machen daraus teure Fertigwaren',
        'Die Waren werden ins Ausland verkauft',
        'Geld fließt ins Land und bringt Steuern',
      ],
      'Vom Rohstoff über die Verarbeitung und den Verkauf kam Geld ins Land.',
    ),
  ],
  [
    'zoelle',
    'Zölle sind Abgaben beim Überschreiten einer Grenze. Ein Staat kann sie für verschiedene Waren unterschiedlich hoch ansetzen.',
    cause(
      'Ordne jeder Maßnahme die beabsichtigte Wirkung zu.',
      [
        ['Hohe Zölle auf ausländische Fertigwaren', 'Einheimische Waren sind im Vergleich günstiger'],
        ['Niedrige Zölle auf benötigte Rohstoffe', 'Manufakturen können billiger einkaufen'],
        ['Abbau von Zöllen im Landesinneren', 'Händler zahlen unterwegs weniger Abgaben'],
        ['Ausbau von Straßen', 'Transporte werden schneller und sicherer'],
      ],
      'Alle Maßnahmen sollten die eigene Wirtschaft stärken.',
    ),
  ],
  [
    'colbert-text',
    'Regierungsberater hielten ihre Pläne oft in Denkschriften fest. Darin begründeten sie, was dem Staat nützen sollte.',
    source({
      mode: 'text',
      question: 'Eine Denkschrift an den König: Ordne die Sätze ein.',
      source: example('Vorschläge eines Ministers'),
      categories: ['Maßnahme', 'Ziel'],
      segments: [
        { text: 'Wir sollten eine Spiegelmanufaktur gründen.', category: 'Maßnahme' },
        { text: 'So bleibt das Geld der Käufer im Königreich.', category: 'Ziel' },
        { text: 'Fachleute aus dem Ausland sind anzuwerben.', category: 'Maßnahme' },
        { text: 'Damit füllt sich die Kasse Eurer Majestät.', category: 'Ziel' },
        { text: 'Ich verbleibe Euer treuer Diener.' },
      ],
      solution: 'Maßnahmen: Sätze 1 und 3; Ziele: Sätze 2 und 4',
      explanation: 'Eine Maßnahme ist der Weg, das Ziel ist das, was damit erreicht werden soll.',
    }),
  ],
  [
    'heer',
    'Früher warben Herrscher Söldner oft nur für einen Krieg an. Unter Ludwig XIV. wuchs das Heer, das auch im Frieden bestehen blieb.',
    mc(
      'Was war an einem stehenden Heer neu gegenüber Truppen, die nur für einen Krieg angeworben wurden?',
      'Es blieb auch in Friedenszeiten unter Waffen',
      ['Es bestand nur aus Adligen zu Pferd', 'Es wurde von den Ständen befehligt', 'Es kostete den Staat fast nichts'],
      'Ein stehendes Heer war dauerhaft verfügbar, aber auch dauerhaft teuer.',
    ),
  ],
  [
    'heer-geld',
    'Soldaten brauchten Sold, Kleidung, Waffen und Verpflegung. Diese Kosten fielen Jahr für Jahr an.',
    cause(
      'Heer, Geld und Verwaltung hingen zusammen. Ordne Ursache und Wirkung zu.',
      [
        ['Das Heer besteht dauerhaft', 'Der Staat hat jedes Jahr hohe Ausgaben'],
        ['Die Ausgaben sind hoch', 'Der König will mehr Steuern einnehmen'],
        ['Steuern sollen zuverlässig fließen', 'Königliche Beamte überwachen die Provinzen'],
      ],
      'Das Heer trieb den Ausbau von Steuern und Verwaltung an.',
    ),
  ],
  [
    'justiz',
    'Der König galt als oberster Richter. Trotzdem gab es viele Gerichte mit eigenen Rechten und regional verschiedenes Recht.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze zeigen, dass der König auch über das Recht bestimmen wollte?',
      statement: 'Der Herrscher beanspruchte Macht über die Rechtsprechung.',
      source: example('Bericht über einen Prozess'),
      segments: [
        { text: 'Der König zieht den Fall an seinen eigenen Rat.', evidence: true },
        { text: 'Er lässt einen Gefangenen ohne Gerichtsurteil festhalten.', evidence: true },
        { text: 'Der Gerichtssaal ist im Winter sehr kalt.' },
        { text: 'Der Schreiber braucht neue Federn.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Wer Fälle an sich zieht und ohne Urteil verhaften lässt, greift in die Rechtsprechung ein.',
    }),
  ],
  [
    'kirche',
    'In Frankreich galt der katholische Glaube als Religion des Staates. Geistliche verkündeten von der Kanzel auch Anordnungen.',
    multi(
      'Wie stützte die Kirche die Herrschaft des Königs? Wähle zwei.',
      ['Sie lehrte, dass der König von Gott eingesetzt sei', 'Sie rief die Gläubigen zum Gehorsam auf'],
      ['Sie wählte alle sieben Jahre einen neuen König', 'Sie verlangte, dass der Adel die Gesetze beschließt', 'Sie forderte Glaubensfreiheit für alle'],
      'Die Kirche gab der Herrschaft eine religiöse Begründung.',
    ),
  ],
  [
    'quellen-schema',
    'Ein Schema vereinfacht eine Ordnung auf wenige Kästen und Pfeile. Die Wirklichkeit war verwickelter.',
    mc(
      'Im Schema der Verwaltung unter Ludwig XIV. führen alle Pfeile nach unten. Was zeigt das?',
      'Aufträge gehen von oben aus, ohne Wahl von unten',
      ['Die Provinzen wählen den König und seine Minister', 'Minister und Intendanten kontrollieren den König', 'Alle Gruppen beschließen gemeinsam die Gesetze'],
      'Ernennen, entsenden und überwachen gehen vom König oder seinen Leuten aus.',
    ),
    'intendanten',
  ],
  [
    'zeit-colbert',
    'Reformen brauchten Zeit. Colbert blieb über zwanzig Jahre einer der wichtigsten Helfer des Königs.',
    timeline({
      mode: 'place',
      question: 'Lege die drei Ereignisse auf den Zeitstrahl.',
      axis: { min: 1640, max: 1730, step: 1, tickStep: 15 },
      events: [
        { label: 'Ludwig regiert selbst', year: 1661, tolerance: 4 },
        { label: 'Colbert stirbt', year: 1683, tolerance: 4 },
        { label: 'Ludwig XIV. stirbt', year: 1715, tolerance: 4 },
      ],
      solution: '1661 Selbstregierung, 1683 Tod Colberts, 1715 Tod Ludwigs',
      explanation: 'Colbert arbeitete von Beginn der Selbstregierung an und starb 1683, mehr als dreißig Jahre vor dem König.',
    }),
  ],
  [
    'gefaehrdet',
    'Jede Stütze konnte auch zur Schwachstelle werden. Kriege, Missernten und Schulden belasteten den Staat.',
    cause(
      'Was konnte die Herrschaft schwächen? Ordne Ursache und Wirkung zu.',
      [
        ['Lange Kriege', 'Die Staatsschulden wachsen'],
        ['Missernten', 'Bauern können kaum Steuern zahlen'],
        ['Steuerfreiheit für Adel und Geistlichkeit', 'Die Last trifft vor allem den dritten Stand'],
      ],
      'Die Stützen der Macht kosteten viel, und die Lasten waren ungleich verteilt.',
    ),
    'steuerfrei',
  ],
  [
    'begriffe',
    'Colbert wollte, dass möglichst viele Waren im eigenen Land hergestellt werden. Gleichzeitig brauchten Heer und Verwaltung immer mehr Personal und Geld.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Manufaktur', 'große Werkstatt mit Arbeitsteilung und Handarbeit'],
        ['Zoll', 'Abgabe auf Waren an einer Grenze'],
        ['Sold', 'Bezahlung der Soldaten'],
        ['Intendant', 'königlicher Vertreter in einer Provinz'],
      ],
      'Fabrik mit Dampfmaschinen',
      'Manufakturen arbeiteten noch ohne Dampfmaschinen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Aufklärung: Ideen, Öffentlichkeit, Kritik
// ---------------------------------------------------------------------------
const KANT = {
  author: 'Immanuel Kant',
  title: 'Beantwortung der Frage: Was ist Aufklärung?',
  year: 1784,
  reference: 'Berlinische Monatsschrift, Dezember 1784, gekürzt, Schreibweise angepasst',
  kind: 'original' as const,
}

const AUFKLAERUNG = topic('aufklaerung', 'Aufklärung', [
  [
    'kant-kern',
    'Immanuel Kant lehrte Philosophie in Königsberg. 1784 antwortete er in einer Zeitschrift auf die Frage, was Aufklärung sei.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, in dem Kant sagt, was der Mensch tun soll.',
      statement: 'Kant fordert dazu auf, selbst zu denken.',
      source: KANT,
      segments: [
        { text: 'Aufklärung ist der Ausgang des Menschen aus seiner selbst verschuldeten Unmündigkeit.' },
        { text: 'Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen.' },
        { text: '[…] Habe Mut, dich deines eigenen Verstandes zu bedienen!', evidence: true },
      ],
      solution: '„Habe Mut, dich deines eigenen Verstandes zu bedienen!“',
      explanation: 'Die ersten Sätze erklären den Begriff. Die Aufforderung steht im letzten Satz.',
    }),
    'kant',
  ],
  [
    'unmuendigkeit',
    'Kant zufolge liegt das Hindernis oft nicht im fehlenden Verstand. Viele lassen lieber andere für sich entscheiden.',
    mc(
      'Was meint Kant mit „Unmündigkeit“?',
      'Nicht ohne Anleitung anderer selbst denken',
      ['Nicht sprechen oder nicht lesen können', 'Noch nicht volljährig und ohne Besitz sein', 'Keinem Stand und keiner Kirche angehören'],
      'Unmündig ist, wer seinen Verstand nicht ohne fremde Leitung benutzt.',
    ),
    'kant',
  ],
  [
    'montesquieu-text',
    'Montesquieu war ein französischer Jurist und Schriftsteller. Sein Werk „Vom Geist der Gesetze“ erschien 1748.',
    source({
      mode: 'evidence',
      question: 'Welche Teile sagen, was nach Montesquieu passiert, wenn beide Gewalten in einer Hand liegen?',
      statement: 'In einer Hand droht Missbrauch.',
      source: { author: 'Montesquieu', title: 'Vom Geist der Gesetze', year: 1748, reference: 'Buch XI, Kapitel 6, eigene Übersetzung, gekürzt', kind: 'translation' },
      segments: [
        { text: 'Wenn in derselben Person […] die gesetzgebende Gewalt mit der ausführenden vereinigt ist,' },
        { text: 'gibt es keine Freiheit;', evidence: true },
        { text: 'denn man kann befürchten, dass derselbe Monarch […] tyrannische Gesetze macht,', evidence: true },
        { text: 'um sie tyrannisch auszuführen.', evidence: true },
      ],
      solution: '„gibt es keine Freiheit; denn man kann befürchten … um sie tyrannisch auszuführen“',
      explanation: 'Der erste Teil nennt nur die Bedingung. Die übrigen nennen die Folge und die befürchtete Gefahr.',
    }),
    'gewaltenteilung',
  ],
  [
    'gewalten',
    'Montesquieu untersuchte, wie man Willkür verhindern kann. Sein Vorbild war unter anderem England.',
    classify(
      'Zu welcher Gewalt gehört die Aufgabe?',
      ['Gesetzgebung', 'Ausführung', 'Rechtsprechung'],
      [
        ['über ein neues Gesetz abstimmen', 0],
        ['ein altes Gesetz ändern', 0],
        ['Gesetze durch Behörden umsetzen', 1],
        ['die Truppen befehligen', 1],
        ['einen Streit nach dem Gesetz entscheiden', 2],
        ['eine Angeklagte verurteilen oder freisprechen', 2],
      ],
      'Gesetze beschließen, sie ausführen und Recht sprechen sollten nicht in einer Hand liegen.',
    ),
    'gewaltenteilung',
  ],
  [
    'gewalten-zweck',
    'Die Idee wirkte später auf Verfassungen, zum Beispiel in den USA und in Frankreich. Auch das Grundgesetz trennt Gewalten.',
    mc(
      'Wozu soll die Teilung der Gewalten dienen?',
      'Macht begrenzen und Willkür verhindern',
      ['Den König zum einzigen Richter machen', 'Die Steuern für den Adel abschaffen', 'Alle Entscheidungen schneller treffen'],
      'Wenn sich die Gewalten gegenseitig kontrollieren, ist Missbrauch schwerer.',
    ),
    'gewaltenteilung',
  ],
  [
    'voltaire-toleranz',
    'Voltaire setzte sich für den Protestanten Jean Calas ein, der in einem fragwürdigen Prozess hingerichtet worden war. 1763 erschien seine Schrift über die Toleranz.',
    source({
      mode: 'text',
      question: 'Aus Voltaires Schrift über die Toleranz: Was ist die Forderung, was die Begründung?',
      source: { author: 'Voltaire', title: 'Abhandlung über die Toleranz', year: 1763, reference: 'Kapitel 22, eigene Übersetzung, gekürzt', kind: 'translation' },
      categories: ['Forderung', 'Begründung'],
      segments: [
        { text: 'Ich sage euch, dass man alle Menschen als unsere Brüder betrachten muss.', category: 'Forderung' },
        { text: 'Wie! Mein Bruder der Türke? Mein Bruder der Chinese? Der Jude? […]' },
        { text: 'Ja, ohne Zweifel; sind wir nicht alle Kinder desselben Vaters', category: 'Begründung' },
        { text: 'und Geschöpfe desselben Gottes?', category: 'Begründung' },
      ],
      solution: 'Forderung: Satz 1; Begründung: die beiden letzten Teile',
      explanation: 'Voltaire fordert, alle Menschen als Brüder zu sehen. Er begründet das mit dem gemeinsamen Schöpfer.',
    }),
    'toleranz',
  ],
  [
    'toleranz-begriff',
    'Die Religionskriege hatten gezeigt, wie zerstörerisch Glaubensstreit sein kann. Aufklärer zogen daraus Schlüsse.',
    mc(
      'Was fordert, wer für religiöse Toleranz eintritt?',
      'Menschen anderen Glaubens sollen geduldet werden',
      ['Alle sollen denselben Glauben annehmen', 'Jede Religion soll verboten werden', 'Nur der König soll seinen Glauben wählen'],
      'Toleranz heißt, andere Überzeugungen auszuhalten und ihre Anhänger nicht zu verfolgen.',
    ),
    'toleranz',
  ],
  [
    'rousseau',
    'Jean-Jacques Rousseau stammte aus Genf. 1762 veröffentlichte er sein Buch über den Gesellschaftsvertrag, das in Frankreich verboten wurde.',
    source({
      mode: 'evidence',
      question: 'Rousseau beginnt sein erstes Kapitel so. Welcher Teil beschreibt den Zustand, den er vorfindet?',
      statement: 'Die Menschen sind in seiner Gegenwart unfrei.',
      source: { author: 'Jean-Jacques Rousseau', title: 'Vom Gesellschaftsvertrag', year: 1762, reference: 'Buch I, Kapitel 1, eigene Übersetzung', kind: 'translation' },
      segments: [
        { text: 'Der Mensch ist frei geboren,' },
        { text: 'und überall liegt er in Ketten.', evidence: true },
      ],
      solution: '„und überall liegt er in Ketten“',
      explanation: 'Der erste Teil sagt, wie der Mensch geboren wird. Der zweite beschreibt die Unfreiheit.',
    }),
  ],
  [
    'denker-werke',
    'Die Aufklärer stimmten nicht in allem überein. Gemeinsam war ihnen, Überliefertes kritisch zu prüfen.',
    match(
      'Ordne jedem Aufklärer sein Anliegen zu.',
      [
        ['Montesquieu', 'Teilung der Gewalten'],
        ['Voltaire', 'Toleranz und Kritik an Glaubenszwang'],
        ['Rousseau', 'Gesellschaftsvertrag und Volkssouveränität'],
        ['Kant', 'Mut zum eigenen Verstand'],
      ],
      'Herrschaft allein aus Gottes Gnade',
      'Alle vier stellten auf eigene Weise überlieferte Herrschaft oder Denkweisen in Frage.',
    ),
  ],
  [
    'orte',
    'Neue Gedanken brauchten Orte und Medien, um sich zu verbreiten. Das gedruckte Wort spielte dabei eine große Rolle.',
    multi(
      'Wo tauschten sich Menschen über die Ideen der Aufklärung aus? Wähle zwei.',
      ['in Salons, oft geleitet von gebildeten Frauen', 'in Zeitschriften und gelehrten Gesellschaften'],
      ['in den Sitzungen der Generalstände', 'in geheimen Räten am Königshof', 'in den Schreibstuben der Klöster'],
      'Salons, Gesellschaften und Zeitschriften bildeten eine neue Öffentlichkeit.',
    ),
  ],
  [
    'encyclopedie',
    'Die französische Encyclopédie wurde von Denis Diderot und d’Alembert herausgegeben. Sie erschien ab 1751 in vielen Bänden.',
    cause(
      'Ein Lexikon als Werk der Aufklärung: Ordne Ursache und Wirkung zu.',
      [
        ['Das Wissen vieler Fachleute wird gesammelt', 'Leser können selbst nachschlagen und prüfen'],
        ['Manche Artikel kritisieren versteckt Staat und Kirche', 'Das Werk wird zeitweise verboten'],
        ['Das Verbot trifft die Herausgeber', 'Weitere Bände werden heimlich gedruckt'],
      ],
      'Wissen zu verbreiten galt den Behörden als gefährlich.',
    ),
  ],
  [
    'zeit',
    'Die wichtigsten Schriften der französischen Aufklärung entstanden um die Mitte des 18. Jahrhunderts. Von dort aus wurden sie auch in anderen Ländern gelesen und übersetzt.',
    timeline({
      mode: 'place',
      question: 'Lege die Werke auf den Zeitstrahl.',
      axis: { min: 1720, max: 1800, step: 1, tickStep: 20 },
      events: [
        { label: 'Rousseaus Gesellschaftsvertrag', year: 1762, tolerance: 4 },
        { label: 'Kant: Was ist Aufklärung?', year: 1784, tolerance: 5 },
        { label: 'Montesquieus „Geist der Gesetze“', year: 1748, tolerance: 5 },
      ],
      solution: '1748 Montesquieu, 1762 Rousseau, 1784 Kant',
      explanation: 'Zwischen Montesquieus Werk und Kants Aufsatz liegen mehr als dreißig Jahre.',
    }),
  ],
  [
    'alt-neu',
    'Aufklärerische Antworten unterschieden sich deutlich von überlieferten Begründungen. Darüber gab es unter den Zeitgenossen heftigen Streit.',
    classify(
      'Überlieferte Sicht oder Sicht der Aufklärung?',
      ['überlieferte Sicht', 'Aufklärung'],
      [
        ['Der König herrscht allein durch Gottes Gnade', 0],
        ['Die Geburt bestimmt, welche Rechte jemand hat', 0],
        ['Herrschaft muss sich vor der Vernunft begründen', 1],
        ['Menschen haben von Natur aus Rechte', 1],
        ['Über Wissen soll offen gestritten werden', 1],
      ],
      'Die Aufklärung verlangte Gründe, wo man vorher auf Herkunft und Tradition verwies.',
    ),
  ],
  [
    'grenzen',
    'Die Aufklärung erreichte nicht alle Menschen gleich. Viele konnten nicht lesen. Vorleser, Kalender und Schulen trugen neue Gedanken erst nach und nach weiter.',
    mc(
      'Warum erreichten die Schriften der Aufklärer zunächst vor allem Gebildete und Wohlhabende?',
      'Viele Menschen konnten nicht lesen oder keine Bücher kaufen',
      ['Die Schriften wurden nur an Fürstenhöfe verschickt', 'Alle Aufklärer schrieben nur in lateinischer Sprache', 'Nur Geistliche durften damals Schulen besuchen'],
      'Bildung und Geld begrenzten den Zugang, auch wenn vorgelesen und diskutiert wurde.',
    ),
  ],
  [
    'wirkung',
    'Ideen verändern die Welt selten allein. Sie treffen auf Krisen und auf Menschen, die handeln.',
    sort(
      'Bringe die Schritte von einer Idee zu ihrer politischen Wirkung in eine sinnvolle Reihenfolge.',
      [
        'Ein Autor kritisiert eine bestehende Ordnung',
        'Die Schrift wird gedruckt und verbreitet',
        'Leserinnen und Leser diskutieren darüber',
        'Menschen fordern eine neue Verfassung',
      ],
      'Erst durch Verbreitung und Gespräch konnte aus Kritik eine Forderung vieler werden.',
    ),
  ],
  [
    'heute',
    'Grundrechte schützen heute, was Aufklärer forderten. Sie stehen in Verfassungen.',
    classify(
      'Welche Forderung der Aufklärung steckt dahinter?',
      ['Glaubensfreiheit', 'Meinungsfreiheit', 'Gewaltenteilung'],
      [
        ['Jemand wechselt seine Religion ohne Strafe', 0],
        ['Eine Zeitung kritisiert die Regierung', 1],
        ['Ein Gericht hebt eine Entscheidung der Verwaltung auf', 2],
      ],
      'Diese Rechte und Regeln haben Wurzeln in der Aufklärung.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Preußen unter Friedrich II., Rivalität mit Sachsen
// ---------------------------------------------------------------------------
const PREUSSEN = topic('preussen', 'Friedrich II. (Preußen)', [
  [
    'erster-diener',
    'Schon als Kronprinz schrieb Friedrich eine Schrift gegen die Lehren Machiavellis. Sie erschien 1740 und heißt „Antimachiavel“.',
    mc(
      'Friedrich nannte den Fürsten den „ersten Diener“ seines Staates. Was wollte er damit ausdrücken?',
      'Der Herrscher hat Pflichten gegenüber dem Staat',
      ['Der Herrscher wird vom Volk gewählt', 'Der Herrscher gibt seine Macht an Minister ab', 'Der Herrscher dient dem Papst in Rom'],
      'Er sah sich in der Pflicht, für den Staat zu arbeiten. Allein regierte er trotzdem.',
    ),
    'diener',
  ],
  [
    'selbstbild',
    'Selbstaussagen von Herrschern muss man mit ihren Taten vergleichen. Beides zusammen ergibt ein Urteil.',
    classify(
      'Passt die Aussage eher zum Aufklärer oder zum machtbewussten Herrscher?',
      ['aufgeklärte Seite', 'Machtpolitik'],
      [
        ['schränkt die Folter stark ein und schafft sie später ab', 0],
        ['duldet Menschen verschiedener christlicher Bekenntnisse', 0],
        ['tauscht sich mit Voltaire aus', 0],
        ['besetzt Schlesien', 1],
        ['marschiert 1756 ohne Kriegserklärung in Sachsen ein', 1],
      ],
      'Friedrich II. förderte Reformen und führte zugleich Eroberungskriege.',
    ),
    'diener',
  ],
  [
    'kriege-zeit',
    'Preußen und Österreich stritten über Jahrzehnte um Schlesien. Sachsen lag dazwischen.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum des Siebenjährigen Krieges auf.',
      axis: { min: 1700, max: 1800, step: 1, tickStep: 20 },
      from: 1756,
      to: 1763,
      tolerance: 3,
      solution: '1756 bis 1763',
      explanation: 'Der Krieg begann 1756 mit dem Einmarsch in Sachsen und endete 1763.',
    }),
    'krieg',
  ],
  [
    'sachsen-folge',
    'Kursachsen stand im Siebenjährigen Krieg auf der Seite Österreichs. Das Land wurde jahrelang besetzt.',
    cause(
      'Sachsen im Siebenjährigen Krieg: Ordne Ursache und Wirkung zu.',
      [
        ['Friedrich will Sachsen als Aufmarschgebiet und Pfand', 'Preußische Truppen marschieren 1756 ein'],
        ['Die sächsische Armee wird bei Pirna eingeschlossen', 'Sachsen kann sich kaum wehren'],
        ['Jahrelange Besetzung und Abgaben', 'Das Land ist wirtschaftlich schwer geschädigt'],
      ],
      'Für die Menschen in Sachsen bedeutete der Krieg Besetzung, Forderungen und Zerstörung.',
    ),
    'krieg',
  ],
  [
    'hubertusburg',
    'Der preußische Einmarsch überraschte die sächsische Armee. Sie sammelte sich in einem Lager, das die Preußen bald einschlossen.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'Bei welchem Ort an der Elbe wurde die sächsische Armee 1756 eingeschlossen? Tippe ihn an.',
      places: ['pirna', 'chemnitz', 'plauen', 'goerlitz', 'leipzig'],
      targets: ['pirna'],
      names: true,
      solution: 'Pirna (an der Elbe, südöstlich von Dresden)',
      explanation: 'Pirna liegt elbaufwärts von Dresden. Dort begann der Krieg mit der Einschließung der Sachsen.',
    }),
    'krieg',
  ],
  [
    'preussen-orte',
    'Zwei Herrscherhäuser hatten ihre Höfe nicht weit voneinander: in Berlin und in Dresden. Auch Wien mischte mit.',
    map({
      mode: 'route',
      map: 'mitteleuropa',
      question: 'Lege eine Linie: vom Hof Friedrichs II. zum Hof des sächsischen Kurfürsten und weiter zum Hof Maria Theresias.',
      places: ['berlin', 'dresden', 'wien', 'muenchen', 'koeln'],
      route: ['berlin', 'dresden', 'wien'],
      names: true,
      solution: 'Berlin → Dresden → Wien',
      explanation: 'Berlin war die Residenz Preußens, Dresden die Sachsens, Wien die der Habsburger.',
    }),
  ],
  [
    'kartoffel',
    'Nach Hungerzeiten wies Friedrich II. seine Beamten an, für den Anbau der Kartoffel zu sorgen. Ein solches Rundschreiben ging 1756 nach Schlesien.',
    source({
      mode: 'text',
      question: 'Was ist belegt, was ist Legende? Ordne die Sätze über die Kartoffel ein.',
      source: example('Friedrich und die Kartoffel'),
      categories: ['belegt', 'Legende'],
      segments: [
        { text: 'Friedrich II. schrieb an Beamte, sie sollten den Kartoffelanbau fördern.', category: 'belegt' },
        { text: 'Er ließ Äcker von Soldaten bewachen, damit neugierige Bauern die Knollen stehlen.', category: 'Legende' },
        { text: 'Ein Schreiben aus dem Jahr 1756 erklärte den Nutzen der Kartoffel.', category: 'belegt' },
        { text: 'Darüber sprechen wir jetzt genauer.' },
      ],
      solution: 'belegt: Sätze 1 und 3; Legende: Satz 2',
      explanation: 'Die Anweisungen sind erhalten. Die Geschichte mit den Wachen ist eine Erzählung ohne Beleg.',
    }),
    'kartoffel',
  ],
  [
    'legende',
    'Um berühmte Herrscher ranken sich Geschichten. Sie zeigen, wie man sich später an sie erinnern wollte.',
    mc(
      'Wie geht man mit einer beliebten Erzählung über einen König richtig um?',
      'Man sucht nach Zeugnissen aus seiner Zeit',
      ['Man glaubt sie, wenn viele sie erzählen', 'Man verwirft jede Erzählung ungeprüft', 'Man wählt die schönste Fassung aus'],
      'Entscheidend ist, was sich aus der Zeit belegen lässt.',
    ),
    'kartoffel',
  ],
  [
    'reformen',
    'Friedrich II. regierte von 1740 bis 1786. Einige seiner Vorhaben wurden erst nach seinem Tod abgeschlossen.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1730, max: 1800, step: 1, tickStep: 10 },
      events: [
        { label: 'Friedrich wird König', year: 1740, tolerance: 3 },
        { label: 'Friede von Hubertusburg', year: 1763, tolerance: 4 },
        { label: 'Friedrich stirbt', year: 1786, tolerance: 3 },
        { label: 'Allgemeines Landrecht gilt', year: 1794, tolerance: 4 },
      ],
      solution: '1740 König, 1763 Frieden, 1786 Tod, 1794 Landrecht',
      explanation: 'Das Allgemeine Landrecht wurde unter seiner Herrschaft vorbereitet und 1794 eingeführt.',
    }),
  ],
  [
    'folter',
    'Folter sollte früher Geständnisse erzwingen. Gelehrte kritisierten sie als grausam und als unsicheren Weg zur Wahrheit.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze begründen die Abschaffung der Folter?',
      statement: 'Folter ist kein guter Weg zur Wahrheit.',
      source: example('Gespräch zweier Juristen'),
      segments: [
        { text: 'Unter Schmerzen gestehen auch Unschuldige.', evidence: true },
        { text: 'Die Sitzung beginnt heute spät.' },
        { text: 'Ein erzwungenes Geständnis beweist darum wenig.', evidence: true },
        { text: 'Das Gericht tagt im Rathaus.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Wer alles gesteht, um dem Schmerz zu entkommen, sagt nicht unbedingt die Wahrheit.',
    }),
  ],
  [
    'toleranz-fasson',
    'In Preußen lebten Lutheraner, Reformierte, Katholiken und zugewanderte Hugenotten. Juden hatten dagegen deutlich weniger Rechte.',
    mc(
      'Friedrich schrieb 1740, jeder solle „nach seiner Façon selig werden“. Worum ging es?',
      'Um das Dulden verschiedener Glaubensrichtungen',
      ['Um die freie Wahl des Berufs für alle', 'Um gleiche Rechte für alle Stände', 'Um das Ende aller Kirchen in Preußen'],
      '„Façon“ heißt Art und Weise. Gleiche Rechte für alle bedeutete das nicht.',
    ),
  ],
  [
    'militaer',
    'Schon Friedrichs Vater, der „Soldatenkönig“, hatte das preußische Heer stark vergrößert. Das Heer prägte Staat und Gesellschaft.',
    cause(
      'Militärstaat Preußen: Ordne Ursache und Wirkung zu.',
      [
        ['Ein großes Heer soll unterhalten werden', 'Ein großer Teil der Einnahmen fließt ins Militär'],
        ['Offiziere stammen meist aus dem Adel', 'Der Adel ist eng an den König gebunden'],
        ['Friedrich verfügt über eine starke Armee', 'Er wagt den Angriff auf Schlesien'],
      ],
      'Das Heer war Grundlage der Macht und der Eroberungen.',
    ),
  ],
  [
    'vergleich',
    'Preußen und Sachsen entwickelten unterschiedliche Schwerpunkte. Beide Länder hatten Heer, Hof und Verwaltung.',
    classify(
      'Preußen unter Friedrich II. oder Sachsen unter August dem Starken: Was passt besser?',
      ['Preußen', 'Sachsen'],
      [
        ['Kurfürst wird zugleich König von Polen', 1],
        ['Porzellan aus Meißen als Aushängeschild', 1],
        ['Eroberung Schlesiens', 0],
        ['Schloss Sanssouci in Potsdam', 0],
      ],
      'Sachsen glänzte vor allem mit Kunst und Manufakturen, Preußen wuchs durch Krieg.',
    ),
  ],
  [
    'aufgeklaert',
    'Für Herrscher wie Friedrich II. verwendet man den Ausdruck „aufgeklärter Absolutismus“. Er verbindet zwei Dinge, die sich reiben.',
    source({
      mode: 'text',
      question: 'Was spricht für „aufgeklärt“, was für „Absolutismus“?',
      source: example('Kurzporträt Friedrichs II.'),
      categories: ['aufgeklärt', 'Absolutismus'],
      segments: [
        { text: 'Er schränkte die Folter ein und schaffte sie schließlich ab.', category: 'aufgeklärt' },
        { text: 'Er entschied allein über Krieg und Frieden.', category: 'Absolutismus' },
        { text: 'Er las und schrieb philosophische Schriften.', category: 'aufgeklärt' },
        { text: 'Ein Parlament, das ihn begrenzte, gab es nicht.', category: 'Absolutismus' },
        { text: 'So viel zum ersten Überblick.' },
      ],
      solution: 'aufgeklärt: Sätze 1 und 3; Absolutismus: Sätze 2 und 4',
      explanation: 'Reformen und Bildung stehen neben ungeteilter Macht.',
    }),
    'diener',
  ],
  [
    'begriffe',
    'Preußen, Österreich und Sachsen waren im 18. Jahrhundert Nachbarn mit eigenen Zielen. Friedrich II. führte um Gebiete mehrere Kriege und ließ sich auch als Bauherr sehen.',
    match(
      'Ordne zu.',
      [
        ['Maria Theresia', 'Herrscherin in Wien und Gegnerin Friedrichs'],
        ['Sanssouci', 'Schloss Friedrichs in Potsdam'],
        ['Schlesien', 'umkämpfte Provinz an der Oder'],
        ['Hubertusburg', 'Ort des Friedensschlusses in Sachsen'],
      ],
      'Residenz Ludwigs XIV. bei Paris',
      'Diese Namen verbinden Preußen, Österreich und Sachsen.',
    ),
  ],
  [
    'kette',
    'Aus dem Streit um Schlesien wurden mehrere Kriege. Am Ende behielt Preußen das Gebiet.',
    sort(
      'Bringe die Ereignisse in die richtige Reihenfolge.',
      [
        'Friedrich II. wird König',
        'Erster Einmarsch in Schlesien',
        'Einmarsch in Sachsen',
        'Friede von Hubertusburg',
      ],
      'König Mai 1740, Schlesien Dezember 1740, Sachsen 1756, Frieden 1763.',
    ),
    'krieg',
  ],
])

// ---------------------------------------------------------------------------
// Sachsen unter August dem Starken: Barock und Herrschaft
// ---------------------------------------------------------------------------
const AUGUST = topic('august', 'August II. (Polen)', [
  [
    'titel',
    'Friedrich August von Sachsen wurde 1694 unerwartet Kurfürst, weil sein älterer Bruder starb. Bekannt ist er als August der Starke.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse aus dem Leben Augusts auf den Zeitstrahl.',
      axis: { min: 1680, max: 1750, step: 1, tickStep: 10 },
      events: [
        { label: 'August wird König von Polen', year: 1697, tolerance: 4 },
        { label: 'Porzellanmanufaktur Meißen', year: 1710, tolerance: 4 },
        { label: 'August stirbt', year: 1733, tolerance: 4 },
      ],
      solution: '1697 König, 1710 Manufaktur, 1733 Tod',
      explanation: 'Kurfürst war August schon seit 1694. Die Königskrone kam drei Jahre später.',
    }),
    'porzellan',
  ],
  [
    'konversion',
    'Polen war ein Wahlkönigtum mit katholischer Mehrheit. Sachsen war seit der Reformation evangelisch.',
    cause(
      'Der Preis der polnischen Krone: Ordne Ursache und Wirkung zu.',
      [
        ['August will König von Polen werden', 'Er tritt zum katholischen Glauben über'],
        ['Die Sachsen fürchten um ihren Glauben', 'August sichert ihnen zu, evangelisch bleiben zu dürfen'],
        ['August verwickelt seine Länder in den Nordischen Krieg', 'Er verliert die polnische Krone zeitweise'],
      ],
      'Der Glaubenswechsel betraf den Herrscher, nicht seine sächsischen Untertanen.',
    ),
  ],
  [
    'zwinger',
    'Der Zwinger in Dresden entstand von 1711 bis 1728. Der Baumeister Pöppelmann und der Bildhauer Permoser arbeiteten zusammen.',
    mc(
      'Wozu diente der Zwinger vor allem?',
      'als Schauplatz für Feste und für Sammlungen',
      ['als Gefängnis für Gegner des Königs', 'als Kaserne für das gesamte Heer', 'als Versammlungsort eines Parlaments'],
      'Der Name erinnert an die alte Festung, der Bau selbst diente Hof, Festen und Sammlungen.',
    ),
    'zwinger',
  ],
  [
    'repraesentation',
    'Barockbauten wirken durch Größe, Schmuck und geschwungene Formen. Fürsten setzten sie gezielt ein.',
    mc(
      'Warum gab ein Fürst so viel Geld für prächtige Bauten und Feste aus?',
      'Er wollte Rang und Macht sichtbar zeigen',
      ['Er wollte dem Volk Wohnraum schaffen', 'Er wollte seine Schulden abbauen', 'Er wollte damit Steuergeld sparen'],
      'Pracht sollte Untertanen und andere Höfe beeindrucken. Man nennt das Repräsentation.',
    ),
  ],
  [
    'bauwerke',
    'Viele barocke Bauten rund um Dresden gehen auf die Zeit Augusts zurück. Einige wurden von der Bürgerschaft in Auftrag gegeben.',
    match(
      'Ordne jedem Ort seine Beschreibung zu.',
      [
        ['Zwinger', 'Anlage für Hoffeste und Sammlungen'],
        ['Moritzburg', 'Jagdschloss nördlich von Dresden'],
        ['Frauenkirche', 'evangelische Kuppelkirche im Auftrag des Stadtrats'],
        ['Grünes Gewölbe', 'Schatzkammer mit Kostbarkeiten'],
      ],
      'Festung auf einem Felsen über der Elbe',
      'Die Frauenkirche war kein Bau des Königs, sondern der Stadt.',
    ),
  ],
  [
    'porzellan-kette',
    'Weißes Porzellan kam lange nur aus Ostasien und war sehr teuer. August der Starke sammelte es leidenschaftlich.',
    sort(
      'Wie kam Sachsen zu eigenem Porzellan? Bringe die Schritte in die richtige Reihenfolge.',
      [
        'Böttger verspricht, Gold herzustellen',
        'August lässt Böttger festhalten',
        'Europäisches Porzellan wird in Dresden entwickelt',
        'Die Manufaktur in Meißen wird gegründet',
      ],
      'Aus der Suche nach Gold wurde das Porzellan: 1708 entwickelt, 1710 Manufaktur.',
    ),
    'porzellan',
  ],
  [
    'porzellan-nutzen',
    'Die Manufaktur begann auf der Albrechtsburg in Meißen. An der Erfindung waren neben Böttger auch Gelehrte wie Tschirnhaus beteiligt.',
    cause(
      'Porzellan und Herrschaft: Ordne Ursache und Wirkung zu.',
      [
        ['Porzellan aus Ostasien ist teuer', 'Viel Geld fließt ins Ausland'],
        ['Sachsen stellt selbst Porzellan her', 'Waren können im Ausland verkauft werden'],
        ['Kostbares Porzellan schmückt den Hof', 'Der Fürst zeigt Reichtum und Geschmack'],
      ],
      'Die Manufaktur passte zum Merkantilismus und zur Selbstdarstellung.',
    ),
    'porzellan',
  ],
  [
    'zeithain',
    'Im Juni 1730 ließ August bei Zeithain ein riesiges Lager mit seiner Armee aufbauen. Viele Fürsten waren zu Gast.',
    source({
      mode: 'text',
      question: 'Ein Bericht über das Lustlager von Zeithain: Was sollte es zeigen, was wurde kritisiert?',
      source: example('Das Fest von 1730'),
      categories: ['Zweck', 'Kritik'],
      segments: [
        { text: 'Die Gäste sollten sehen, wie stark das sächsische Heer ist.', category: 'Zweck' },
        { text: 'Theater und Feuerwerk sollten den Glanz des Hofes beweisen.', category: 'Zweck' },
        { text: 'Viele in Sachsen hielten das Fest für Verschwendung.', category: 'Kritik' },
        { text: 'Das Geld der Untertanen werde in wenigen Wochen verpulvert.', category: 'Kritik' },
        { text: 'Das Lager lag in der Nähe der Elbe.' },
      ],
      solution: 'Zweck: Sätze 1 und 2; Kritik: Sätze 3 und 4',
      explanation: 'Heeresschau und Fest sollten beeindrucken, stießen aber auch auf Kritik.',
    }),
    'zeithain',
  ],
  [
    'orte',
    'Mehrere Orte der augusteischen Zeit liegen an oder nahe der Elbe. Der Fluss war ein wichtiger Verkehrsweg für schwere und zerbrechliche Güter.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'In welcher Stadt wurde die berühmte Porzellanmanufaktur gegründet? Tippe sie an.',
      places: ['meissen', 'dresden', 'freiberg', 'bautzen', 'zwickau'],
      targets: ['meissen'],
      names: true,
      solution: 'Meißen',
      explanation: 'Die Manufaktur begann 1710 auf der Albrechtsburg in Meißen.',
    }),
    'porzellan',
  ],
  [
    'fuerstenzug',
    'Der Fürstenzug ist ein sehr langes Wandbild an der Außenwand des Stallhofs in Dresden. Er zeigt die Herrscher aus dem Haus Wettin, die meisten von ihnen als Reiter.',
    mc(
      'August der Starke starb 1733, der Fürstenzug wurde in den 1870er-Jahren gemalt. Taugt er als Quelle für Augusts Aussehen?',
      'Nur bedingt, denn das Bild entstand lange nach ihm',
      ['Ja, denn August saß dem Maler dafür Modell', 'Ja, denn jedes große Wandbild zeigt Menschen genau', 'Nein, denn dort ist kein Herrscher aus Sachsen zu sehen'],
      'Der Fürstenzug ist eine spätere Darstellung, keine Quelle aus der Zeit Augusts.',
    ),
  ],
  [
    'goldener-reiter',
    'Das vergoldete Reiterstandbild steht auf dem Neustädter Markt in Dresden. Sein Sohn und Nachfolger ließ es nach Augusts Tod enthüllen.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze zeigen, dass das Denkmal August als besonders mächtig darstellen soll?',
      statement: 'Das Standbild will erhöhen.',
      source: example('Beschreibung des Goldenen Reiters'),
      segments: [
        { text: 'Der Reiter trägt die Rüstung eines römischen Kaisers.', evidence: true },
        { text: 'Das Pferd bäumt sich auf, der Reiter bleibt ruhig im Sattel.', evidence: true },
        { text: 'Das Denkmal steht auf einem Platz.' },
        { text: 'Heute fahren Straßenbahnen in der Nähe.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Der Vergleich mit römischen Kaisern und die sichere Beherrschung des Pferdes sind Zeichen der Macht.',
    }),
    'zeithain',
  ],
  [
    'herrschaft',
    'August förderte Manufakturen und Kunst. Zugleich führte er Kriege und gab sehr viel für seinen Hof aus.',
    classify(
      'Sachsen unter August: Ordne nach Bereichen.',
      ['Kunst und Hof', 'Wirtschaft', 'Krieg und Außenpolitik'],
      [
        ['Ausbau des Zwingers', 0],
        ['Sammlungen im Grünen Gewölbe', 0],
        ['Gründung von Manufakturen', 1],
        ['Förderung der Leipziger Messe und des Handels', 1],
        ['Nordischer Krieg gegen Schweden', 2],
        ['Kampf um die polnische Krone', 2],
      ],
      'Herrschaft zeigte sich in Kunst, Wirtschaft und Krieg.',
    ),
  ],
  [
    'gewoelbe',
    'August ließ das Grüne Gewölbe in den 1720er-Jahren zu Schauräumen ausbauen. Besucher konnten die Schätze besichtigen.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse rund um den Dresdner Hof auf den Zeitstrahl.',
      axis: { min: 1700, max: 1750, step: 1, tickStep: 10 },
      events: [
        { label: 'Baubeginn am Zwinger', year: 1711, tolerance: 3 },
        { label: 'Lustlager von Zeithain', year: 1730, tolerance: 3 },
        { label: 'Goldener Reiter aufgestellt', year: 1736, tolerance: 3 },
        { label: 'Frauenkirche fertig', year: 1743, tolerance: 3 },
      ],
      solution: '1711 Zwinger, 1730 Zeithain, 1736 Goldener Reiter, 1743 Frauenkirche',
      explanation: 'Zwinger und Frauenkirche prägen Dresden bis heute.',
    }),
    'zeithain',
  ],
  [
    'vergleich-versailles',
    'Viele Fürsten in Europa orientierten sich am französischen Hof. August hatte Frankreich als junger Mann selbst bereist.',
    multi(
      'Was verbindet den Dresdner Hof unter August mit dem Hof Ludwigs XIV.? Wähle zwei.',
      ['prunkvolle Feste als Zeichen der Herrschaft', 'aufwendige barocke Bauten und Gärten'],
      ['ein gewähltes Parlament als oberste Gewalt', 'der Verzicht auf ein eigenes Heer', 'die Abschaffung aller Stände'],
      'Beide Höfe stellten Macht durch Kunst und Feste dar.',
    ),
  ],
  [
    'beiname',
    'Beinamen wie „der Starke“ entstanden aus Geschichten über Körperkraft und Lebensstil. Vieles davon wurde ausgeschmückt.',
    source({
      mode: 'text',
      question: 'Was lässt sich prüfen, was ist ausgeschmückte Erzählung?',
      source: example('Geschichten über August'),
      categories: ['prüfbar', 'Anekdote'],
      segments: [
        { text: 'August wurde 1697 König von Polen.', category: 'prüfbar' },
        { text: 'Er soll mit bloßen Händen ein Hufeisen zerbrochen haben.', category: 'Anekdote' },
        { text: 'Der Zwinger wurde in seinem Auftrag gebaut.', category: 'prüfbar' },
        { text: 'Seine Kraft habe er von einer Ahnin geerbt, heißt es.', category: 'Anekdote' },
      ],
      solution: 'prüfbar: Sätze 1 und 3; Anekdoten: Sätze 2 und 4',
      explanation: 'Urkunden und Bauten lassen sich prüfen. „Soll“ und „heißt es“ weisen auf Erzählungen hin.',
    }),
  ],
  [
    'begriffe',
    'Am Dresdner Hof dienten Bauten, Feste und Sammlungen der Darstellung von Macht. August verfolgte zugleich politische Ziele weit über Sachsen hinaus.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Barock', 'prachtvoller Kunststil mit reichem Schmuck'],
        ['Kurfürst', 'Reichsfürst mit dem Recht, den König zu wählen'],
        ['Residenz', 'Wohn- und Regierungssitz eines Fürsten'],
        ['Konversion', 'Übertritt zu einem anderen Glauben'],
      ],
      'Verzicht auf den Thron',
      'August war Kurfürst, residierte in Dresden und konvertierte für die Krone.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Wahlbereich: Reformation und Anspruch auf soziale Gerechtigkeit (Bauernkrieg)
// ---------------------------------------------------------------------------
const ARTIKEL = {
  author: 'Oberschwäbische Bauern',
  title: 'Zwölf Artikel',
  year: 1525,
  reference: 'dritter Artikel, in heutiges Deutsch übertragen, gekürzt',
  kind: 'translation' as const,
}

const GERECHT = topic('gerecht', 'Deutscher Bauernkrieg', [
  [
    'ursachen',
    'Seit 1524 erhoben sich Bauern, Bergleute und Teile der Stadtbevölkerung. Die Lasten waren von Gegend zu Gegend verschieden.',
    cause(
      'Ursachen des Bauernkriegs: Ordne jeder Ursache ihre Wirkung zu.',
      [
        ['Herren erhöhen Abgaben und Dienste', 'Bauern haben weniger für sich selbst'],
        ['Herren beanspruchen Wald und Wiesen der Gemeinde', 'Holz und Weide werden knapp und teuer'],
        ['Predigten betonen die Freiheit eines Christenmenschen', 'Bauern begründen Forderungen mit der Bibel'],
      ],
      'Wirtschaftliche Not und religiöse Begründungen kamen zusammen.',
    ),
  ],
  [
    'artikel-drei',
    'Im März 1525 berieten Vertreter der Bauern in der Reichsstadt Memmingen. Ihre Forderungen wurden gedruckt und weit verbreitet.',
    source({
      mode: 'evidence',
      question: 'Welche Teile zeigen, womit die Bauern ihre Freiheit begründen?',
      statement: 'Die Forderung wird mit dem christlichen Glauben begründet.',
      source: ARTIKEL,
      segments: [
        { text: 'Bisher ist es Brauch gewesen, dass man uns für Leibeigene gehalten hat […].' },
        { text: 'Christus hat uns alle mit seinem Blut erlöst, keinen ausgenommen.', evidence: true },
        { text: 'Darum ergibt sich aus der Schrift, dass wir frei sind und sein wollen.', evidence: true },
      ],
      solution: 'Sätze 2 und 3',
      explanation: 'Die Bauern berufen sich auf Christus und die Heilige Schrift.',
    }),
    'leibeigen',
  ],
  [
    'leibeigenschaft',
    'Viele Bauern waren an ihren Herrn gebunden. Sie durften nicht frei wegziehen oder heiraten, ohne Abgaben zu leisten.',
    mc(
      'Was verlangte der dritte der Zwölf Artikel?',
      'das Ende der Leibeigenschaft',
      ['die Wahl eines Bauernkaisers', 'die Abschaffung aller Kirchen', 'die Aufteilung aller Burgen'],
      'Die Bauern wollten keine Eigenleute eines Herrn mehr sein.',
    ),
    'leibeigen',
  ],
  [
    'forderungen',
    'Die Zwölf Artikel nennen Beschwerden aus dem Alltag und auch eine Forderung zur Kirche. Viele Sätze darin stützen sich ausdrücklich auf Stellen der Bibel.',
    classify(
      'Zu welchem Bereich gehören die Forderungen?',
      ['Kirche und Glaube', 'Nutzung von Natur', 'Abgaben und Dienste'],
      [
        ['Die Gemeinde wählt ihren Pfarrer selbst', 0],
        ['Der Pfarrer soll das Evangelium klar predigen', 0],
        ['Freie Jagd und Fischerei', 1],
        ['Wälder sollen an die Gemeinde zurückgehen', 1],
        ['Die Frondienste sollen nicht weiter steigen', 2],
        ['Die Abgabe beim Todesfall soll entfallen', 2],
      ],
      'Die Artikel verbanden Glaubensfragen mit wirtschaftlichen Beschwerden.',
    ),
  ],
  [
    'artikel-bild',
    'Im Bauernkrieg erschienen viele Flugschriften. Ihre Titelbilder wirkten auch auf Menschen, die kaum lesen konnten.',
    source({
      mode: 'image',
      question: 'Titelblatt einer Flugschrift von 1525 über die Haufen der Bauern: Ordne den markierten Stellen ihre Bedeutung zu.',
      source: { author: 'unbekannter Künstler', title: 'Handlung, Artikel und Instruktion', year: 1525, reference: 'Titelholzschnitt, Abbildung aus einem Buch von 1897', kind: 'original' },
      image: {
        src: '/history/ge-k7i-bauern-titelblatt.jpg',
        alt: 'Druckschrift über einem Holzschnitt, auf dem dicht gedrängt Männer mit Geräten in den Händen stehen',
        attribution: 'Titelblatt von 1525, gemeinfrei, Wikimedia Commons',
        width: 704,
        height: 1005,
      },
      points: [
        { x: 50, y: 7, meaning: 'Hier steht, wessen Beschlüsse die Schrift enthält' },
        { x: 30, y: 27, meaning: 'Die Männer sind bereit zu kämpfen' },
        { x: 50, y: 42, meaning: 'Sehr viele haben sich zusammengeschlossen' },
      ],
      distractors: ['Sie unterwerfen sich ihrem Grundherrn'],
      solution: 'Titel: Beschlüsse der Haufen; Geräte und Waffen: Kampfbereitschaft; viele Köpfe: Zusammenschluss',
      explanation: 'Titel und Bild zeigen eine verbündete, bewaffnete Menge, die eigene Forderungen erhebt.',
    }),
  ],
  [
    'druck',
    'Vor 1525 hatte es schon Bauernaufstände gegeben. Neu war, wie rasch sich ein gemeinsames Programm verbreitete.',
    mc(
      'Warum konnten sich die Zwölf Artikel so schnell verbreiten?',
      'Der Buchdruck machte viele billige Exemplare möglich',
      ['Der Kaiser ließ sie in allen Kirchen verlesen', 'Die Fürsten ließen sie selbst verteilen', 'Sie wurden nur mündlich weitergegeben'],
      'Innerhalb kurzer Zeit erschienen zehntausende Exemplare.',
    ),
  ],
  [
    'muentzer-luther',
    'Thomas Müntzer und Martin Luther waren beide Theologen. Sie gerieten in scharfen Gegensatz.',
    classify(
      'Müntzer oder Luther?',
      ['Thomas Müntzer', 'Martin Luther'],
      [
        ['unterstützt 1525 die Aufständischen in Thüringen', 0],
        ['predigt in Mühlhausen und zieht nach Frankenhausen', 0],
        ['ruft die Fürsten zur gewaltsamen Niederschlagung auf', 1],
        ['trennt Freiheit im Glauben von Freiheit in der Welt', 1],
      ],
      'Müntzer wollte die Ordnung umgestalten. Luther verwarf den Aufruhr.',
    ),
    'luther-bauern',
  ],
  [
    'luther-schrift',
    'Luther hatte zunächst auch die Herren kritisiert und zum Frieden gemahnt. Nach Gewalttaten von Aufständischen änderte sich sein Ton.',
    source({
      mode: 'text',
      question: 'Zwei Schriften Luthers von 1525 im Referat: Welche Sätze beschreiben die Mahnschrift, welche die spätere Schrift?',
      source: example('Luther und der Bauernkrieg'),
      categories: ['Mahnung zum Frieden', 'Schrift gegen die Aufständischen'],
      segments: [
        { text: 'Luther kritisiert das hochmütige Verhalten der Fürsten.', category: 'Mahnung zum Frieden' },
        { text: 'Er erkennt einige Beschwerden der Bauern an.', category: 'Mahnung zum Frieden' },
        { text: 'Er fordert, die Aufrührer wie tolle Hunde zu erschlagen.', category: 'Schrift gegen die Aufständischen' },
        { text: 'Er stellt sich ohne Einschränkung auf die Seite der Obrigkeit.', category: 'Schrift gegen die Aufständischen' },
        { text: 'Beide Texte stammen aus demselben Jahr.' },
      ],
      solution: 'Mahnung: Sätze 1 und 2; spätere Schrift: Sätze 3 und 4',
      explanation: 'Die zweite Schrift rief mit harten Worten zur Gewalt auf und erschien, als die Niederlage schon absehbar war.',
    }),
    'luther-bauern',
  ],
  [
    'weinsberg',
    'Auch Aufständische übten Gewalt aus. In Weinsberg töteten sie 1525 einen Grafen und seine Leute.',
    sort(
      'Bringe die Ereignisse in die richtige Reihenfolge.',
      [
        'Erste Aufstände im Südschwarzwald',
        'Die Zwölf Artikel entstehen in Memmingen',
        'Schlacht bei Frankenhausen',
        'Müntzer wird hingerichtet',
      ],
      '1524 Schwarzwald, März 1525 Memmingen, 15. Mai Frankenhausen, 27. Mai Hinrichtung.',
    ),
  ],
  [
    'jahre',
    'Der Bauernkrieg fiel in die ersten Jahre der Reformation. Seine Höhepunkte lagen im Frühjahr 1525.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1500, max: 1560, step: 1, tickStep: 10 },
      events: [
        { label: 'Luthers Ablassthesen', year: 1517, tolerance: 2 },
        { label: 'Schlacht bei Frankenhausen', year: 1525, tolerance: 2 },
        { label: 'Augsburger Religionsfrieden', year: 1555, tolerance: 4 },
      ],
      solution: '1517 Thesen, 1525 Frankenhausen, 1555 Augsburg',
      explanation: 'Der Bauernkrieg lag nur wenige Jahre nach den Thesen.',
    }),
  ],
  [
    'orte',
    'Der Aufstand erfasste weite Teile Süd- und Mitteldeutschlands. Müntzer war Theologe und stellte sich offen auf die Seite der Aufständischen.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'In welcher Stadt wirkte Müntzer 1525 und wurde dort hingerichtet? Tippe sie an.',
      places: ['muehlhausen', 'augsburg', 'hamburg', 'nuernberg', 'wittenberg'],
      targets: ['muehlhausen'],
      names: true,
      solution: 'Mühlhausen in Thüringen',
      explanation: 'Müntzer war dort Pfarrer. Er wurde vor den Toren der Stadt enthauptet.',
    }),
  ],
  [
    'niederlage',
    'Die Aufständischen sammelten sich in sogenannten Haufen. Die Zahl der Todesopfer des Krieges wird auf viele Zehntausend geschätzt.',
    cause(
      'Das Ende des Aufstands: Ordne Ursache und Wirkung zu.',
      [
        ['Die Bauern haben keine gemeinsame Führung', 'Die Haufen werden einzeln geschlagen'],
        ['Die Fürsten setzen geübte Truppen mit Geschützen ein', 'Die Schlachten enden meist in Niederlagen der Bauern'],
        ['Der Aufstand ist niedergeschlagen', 'Die Herren bestrafen Beteiligte hart'],
      ],
      'Die erhofften Verbesserungen blieben meist aus.',
    ),
  ],
  [
    'gerechtigkeit',
    'Was gerecht ist, sahen die Beteiligten sehr verschieden. Die einen beriefen sich auf die Bibel, die anderen auf die gottgewollte Ordnung.',
    source({
      mode: 'text',
      question: 'Stimmen aus dem Jahr 1525 (nachgestellt): Wer spricht?',
      source: example('Stimmen zum Aufstand'),
      categories: ['Aufständische', 'Herren'],
      segments: [
        { text: 'Vor Gott sind alle gleich, darum darf niemand unser Eigentümer sein.', category: 'Aufständische' },
        { text: 'Gott hat die Obrigkeit eingesetzt, wer sich erhebt, muss bestraft werden.', category: 'Herren' },
        { text: 'Der Wald gehörte einst dem ganzen Dorf.', category: 'Aufständische' },
        { text: 'Unsere alten Rechte an Zins und Dienst stehen nicht zur Verhandlung.', category: 'Herren' },
        { text: 'Heute ist Markttag.' },
      ],
      solution: 'Aufständische: Sätze 1 und 3; Herren: Sätze 2 und 4',
      explanation: 'Beide Seiten beriefen sich auf Recht und Ordnung, verstanden darunter aber Verschiedenes.',
    }),
  ],
  [
    'begriffe',
    'Zum Verständnis der Forderungen braucht man Begriffe aus der ländlichen Gesellschaft. Vieles davon war schon seit dem Mittelalter üblich.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Zehnt', 'Abgabe eines Teils der Erträge an die Kirche'],
        ['Fron', 'unbezahlte Arbeit für den Herrn'],
        ['Allmende', 'gemeinsam genutztes Land eines Dorfes'],
        ['Leibeigener', 'Mensch, der persönlich an einen Herrn gebunden ist'],
      ],
      'gewählter Vertreter im Reichstag',
      'Diese Begriffe stehen hinter vielen Beschwerden von 1525.',
    ),
  ],
  [
    'bedeutung',
    'Die Zwölf Artikel wurden 1525 gedruckt und weit verbreitet. Heute erinnert unter anderem die Stadt Memmingen, wo sie entstanden, an sie.',
    multi(
      'Welche zwei Aussagen beurteilen die Zwölf Artikel angemessen?',
      ['Sie fordern Freiheit und begründen sie christlich', 'Sie wollten viele Lasten begrenzen, nicht jede Herrschaft beenden'],
      ['Sie führten sofort zur Abschaffung der Leibeigenschaft', 'Sie verlangten allgemeine und geheime Wahlen zum Reichstag', 'Sie wurden von den Fürsten selbst verfasst'],
      'Viele Ziele wurden erst Jahrhunderte später erreicht.',
    ),
  ],
  [
    'melanchthon',
    'Fürsten baten Gelehrte um Gutachten über die Forderungen. Philipp Melanchthon schrieb eines davon.',
    mc(
      'Melanchthon lehnte den Aufstand ab. Womit begründete er das?',
      'Christen schulden der Obrigkeit Gehorsam',
      ['Bauern dürfen keine Bibel besitzen', 'Der Buchdruck ist eine Sünde', 'Nur der Papst darf Forderungen stellen'],
      'Er las aus dem Evangelium Gehorsam heraus, mahnte aber auch die Fürsten zum Maß.',
    ),
    'luther-bauern',
  ],
])

// ---------------------------------------------------------------------------
// Wahlbereich: Sachsen – Kernland der Reformation
// ---------------------------------------------------------------------------
const THESEN = {
  author: 'Martin Luther',
  title: '95 Thesen über den Ablass',
  year: 1517,
  reference: 'aus dem Lateinischen, deutsche Fassung nach Wikipedia, gekürzt',
  kind: 'translation' as const,
}

const KERNLAND = topic('kernland', 'Martin Luther', [
  [
    'thesenanschlag',
    'Am 31. Oktober 1517 schickte Luther seine Thesen über den Ablass an den Erzbischof von Mainz. Bald wurden sie gedruckt.',
    mc(
      'Hat Luther seine Thesen an die Tür der Schlosskirche in Wittenberg genagelt?',
      'Das ist möglich, aber unter Forschern umstritten',
      ['Ja, mehrere Augenzeugen haben es notiert', 'Nein, er hat seine Thesen nur mündlich verkündet', 'Ja, der Kurfürst hat dabei zugesehen'],
      'Kein Augenzeuge berichtet vom Anschlag. Dass Luther die Thesen 1517 verschickte, ist belegt.',
    ),
    'thesen',
  ],
  [
    'thesen-eins',
    'Ablassbriefe versprachen den Erlass von Strafen für Sünden gegen Geld. Ein Teil der Einnahmen floss in den Bau des Petersdoms.',
    source({
      mode: 'text',
      question: 'Zwei Thesen Luthers: Welche sagt etwas über die Buße, welche kritisiert das Geldsammeln?',
      source: THESEN,
      categories: ['Buße', 'Geld'],
      segments: [
        { text: 'Da unser Herr und Meister Jesus Christus spricht „Tut Buße“ […], hat er gewollt, dass das ganze Leben der Gläubigen Buße sein soll.', category: 'Buße' },
        { text: 'Warum baut der Papst […] nicht wenigstens die eine Kirche St. Peter lieber von seinem eigenen Geld als dem der armen Gläubigen?', category: 'Geld' },
      ],
      solution: 'Buße: erster Satz; Geld: zweiter Satz',
      explanation: 'Nach Luther lässt sich Buße nicht kaufen. Er fragt auch, woher das Geld kommt.',
    }),
    'thesen',
  ],
  [
    'ablass-kette',
    'Der Dominikaner Johann Tetzel warb im Auftrag des Erzbischofs für den Ablass. Luther war Professor in Wittenberg.',
    sort(
      'Bringe die Schritte bis zum Bruch mit der Kirche in die richtige Reihenfolge.',
      ['Luther verschickt die Ablassthesen', 'Streitgespräch in Leipzig', 'Luther wird aus der Kirche ausgeschlossen', 'Luther vor dem Reichstag in Worms'],
      '1517 Thesen, 1519 Leipzig, Januar 1521 Bann, April 1521 Worms.',
    ),
  ],
  [
    'leipzig',
    'Im Sommer 1519 stritt Luther mit dem Theologen Johannes Eck über die Macht des Papstes. Schauplatz war die Pleißenburg.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'In welcher Stadt fand 1519 das berühmte Streitgespräch mit Johannes Eck statt? Tippe sie an.',
      places: ['leipzig', 'dresden', 'chemnitz', 'bautzen', 'plauen'],
      targets: ['leipzig'],
      names: true,
      solution: 'Leipzig',
      explanation: 'Die Leipziger Disputation fand in der Pleißenburg statt.',
    }),
  ],
  [
    'schutz',
    'Kursachsen wurde von Friedrich dem Weisen regiert. Er hatte 1502 die Universität Wittenberg gegründet.',
    cause(
      'Warum konnte sich die Reformation in Sachsen entfalten? Ordne Ursache und Wirkung zu.',
      [
        ['Der Kurfürst liefert Luther nicht an Rom aus', 'Luther kann weiter lehren und schreiben'],
        ['Über Luther wird nach Worms die Acht verhängt', 'Er wird zum Schein entführt und auf die Wartburg gebracht'],
        ['Luthers Schriften werden rasch gedruckt', 'Seine Gedanken erreichen viele Orte'],
      ],
      'Fürstenschutz und Buchdruck halfen der neuen Lehre.',
    ),
  ],
  [
    'bibel',
    'Auf der Wartburg bei Eisenach lebte Luther 1521 und 1522 unter dem Namen „Junker Jörg“. Die Burg lag im Machtbereich seines Kurfürsten.',
    mc(
      'Was leistete Luther auf der Wartburg, das die deutsche Sprache prägte?',
      'Er übersetzte das Neue Testament ins Deutsche',
      ['Er druckte die erste Bibel in lateinischer Sprache', 'Er schrieb die Zwölf Artikel der Bauern', 'Er verfasste die Goldene Bulle'],
      'Die Übersetzung erschien im September 1522. Die ganze Bibel folgte 1534.',
    ),
  ],
  [
    'jahre',
    'Die Reformation verlief über Jahrzehnte. In Sachsen wurde sie nicht überall gleichzeitig eingeführt.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1510, max: 1560, step: 1, tickStep: 10 },
      events: [
        { label: 'Neues Testament auf Deutsch', year: 1522, tolerance: 4 },
        { label: 'Reformation im Herzogtum Sachsen', year: 1539, tolerance: 4 },
        { label: 'Augsburger Religionsfrieden', year: 1555, tolerance: 3 },
      ],
      solution: '1522 Testament, 1539 Herzogtum, 1555 Augsburg',
      explanation: 'Im albertinischen Sachsen kam die Reformation erst 1539 unter Herzog Heinrich.',
    }),
  ],
  [
    'zwei-sachsen',
    'Seit 1485 regierten zwei Linien der Wettiner getrennte sächsische Länder: die Ernestiner und die Albertiner. Die Teilung hatte Folgen für den Verlauf der Reformation.',
    classify(
      'Kurfürstentum (Ernestiner) oder Herzogtum (Albertiner)?',
      ['Kurfürstentum Sachsen', 'Herzogtum Sachsen'],
      [
        ['Friedrich der Weise schützt Luther', 0],
        ['Wittenberg mit seiner Universität', 0],
        ['Herzog Georg bleibt Gegner Luthers', 1],
        ['Heinrich führt 1539 die Reformation ein', 1],
      ],
      'Die beiden Linien standen zunächst auf verschiedenen Seiten.',
    ),
  ],
  [
    'schulen',
    'Aus aufgelösten Klöstern wurden nach der Reformation auch Schulen. Herzog Moritz gründete Landesschulen für begabte Jungen.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'Zwei sächsische Fürstenschulen lagen in Städten des heutigen Sachsen. Tippe beide an.',
      places: ['meissen', 'grimma', 'plauen', 'bautzen', 'zittau'],
      targets: ['meissen', 'grimma'],
      names: true,
      solution: 'Meißen und Grimma',
      explanation: 'St. Afra in Meißen (1543) und die Schule in Grimma (1550). Die dritte war Pforta.',
    }),
    'schulen',
  ],
  [
    'schulen-zweck',
    'Die Landesschulen wurden aus dem Besitz früherer Klöster unterhalten. Sie bereiteten auf die Universität vor.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze zeigen, wozu der Landesherr die Schulen brauchte?',
      statement: 'Das Land brauchte gut ausgebildete Pfarrer und Beamte.',
      source: example('Über eine Fürstenschule'),
      segments: [
        { text: 'Die Kirchen im Land brauchen Pfarrer, die die Bibel auslegen können.', evidence: true },
        { text: 'Der Herzog braucht Leute, die Latein können und Ämter führen.', evidence: true },
        { text: 'Im Schulgarten wachsen Äpfel.' },
        { text: 'Das Haus hat dicke Mauern.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Die neue Kirche und die Verwaltung brauchten gebildeten Nachwuchs.',
    }),
    'schulen',
  ],
  [
    'torgau',
    'In Schloss Hartenfels in Torgau entstand 1543 bis 1544 eine Kapelle für den evangelischen Gottesdienst. Luther selbst weihte sie ein.',
    mc(
      'Die Torgauer Schlosskapelle wurde für den evangelischen Gottesdienst gebaut. Was passt dazu?',
      'ein gemeinsamer Raum, ausgerichtet auf die Predigt',
      ['ein abgetrennter Altarraum nur für die Priester', 'viele Seitenaltäre für bezahlte Seelenmessen', 'viele Nischen für die Verehrung von Reliquien'],
      'Die Kapelle ist ein einheitlicher Raum ohne abgetrennten Altarraum. Die Predigt ist wichtig.',
    ),
  ],
  [
    'personen',
    'Zur Reformation trugen viele Menschen bei, nicht nur Luther. Frauen und Männer unterstützten die neue Lehre auf sehr verschiedene Weise.',
    match(
      'Ordne jeder Person zu, was sie tat.',
      [
        ['Katharina von Bora', 'verlässt das Kloster und führt in Wittenberg einen großen Haushalt'],
        ['Philipp Melanchthon', 'Gelehrter und enger Mitstreiter Luthers'],
        ['Friedrich der Weise', 'Kurfürst, der Luther schützt'],
        ['Johann Tetzel', 'wirbt für den Ablass'],
      ],
      'Kaiser, der die Reformation einführt',
      'Katharina von Bora heiratete Luther 1525.',
    ),
  ],
  [
    'gemeinde',
    'Nach der Einführung der neuen Lehre besuchten Beauftragte die Gemeinden. Sie prüften Pfarrer, Schulen und Kirchenvermögen.',
    cause(
      'Die Visitationen: Ordne Ursache und Wirkung zu.',
      [
        ['Viele Pfarrer sind schlecht ausgebildet', 'Luther schreibt einen Katechismus als Lehrbuch'],
        ['Die Klöster werden aufgelöst', 'Ihr Besitz geht an Fürsten, Kirchen und Schulen'],
        ['Der Landesherr ordnet die Kirche neu', 'Er bekommt großen Einfluss auf sie'],
      ],
      'Die Reformation veränderte auch Schulen, Vermögen und Herrschaft.',
    ),
  ],
  [
    'juden',
    'Luther äußerte sich 1523 zunächst freundlicher über Juden, weil er hoffte, sie würden Christen. 1543 veröffentlichte er scharfe Schriften gegen sie.',
    source({
      mode: 'text',
      question: 'Luther und die Juden: Was tat er selbst, was geschah durch andere später?',
      source: example('Ein schweres Erbe'),
      categories: ['Luthers eigene Haltung', 'spätere Wirkung'],
      segments: [
        { text: '1543 forderte er die Fürsten auf, Juden zu vertreiben und ihre Synagogen zu zerstören.', category: 'Luthers eigene Haltung' },
        { text: 'Er verbreitete dabei alte judenfeindliche Vorurteile.', category: 'Luthers eigene Haltung' },
        { text: 'Nationalsozialisten benutzten seine Schriften, um Verfolgung zu rechtfertigen.', category: 'spätere Wirkung' },
        { text: 'Heute distanzieren sich evangelische Kirchen von diesen Texten.', category: 'spätere Wirkung' },
      ],
      solution: 'eigene Haltung: Sätze 1 und 2; spätere Wirkung: Sätze 3 und 4',
      explanation: 'Luthers Judenfeindschaft war vor allem religiös begründet und hatte schlimme Folgen. Sie gehört zu seinem Bild dazu.',
    }),
  ],
  [
    'juden-urteil',
    'Große Gestalten der Geschichte haben oft mehrere Seiten. Ein sachliches Urteil nennt Leistungen und Unrecht.',
    mc(
      'Welche Aussage über Luther ist angemessen?',
      'Er trieb die Reformation voran und hetzte gegen Juden',
      ['Er war in allen Fragen ein Vorbild für Toleranz', 'Für ein Urteil zählen allein seine Leistungen', 'Sein Handeln hatte keine späteren Folgen'],
      'Beides ist belegt. Nichts davon darf man verschweigen.',
    ),
  ],
  [
    'spuren',
    'Spuren der Reformation findet man bis heute in vielen Orten: in Kirchen, Schulen, Straßennamen und Archiven. Sie stammen aus ganz verschiedenen Jahrhunderten.',
    classify(
      'Welche Spur gehört zu welcher Art von Zeugnis?',
      ['Sachquelle', 'Schriftquelle', 'heutige Erinnerung'],
      [
        ['Kanzel von 1544', 0],
        ['Abendmahlskelch aus dem 16. Jahrhundert', 0],
        ['Protokoll einer Visitation', 1],
        ['Brief Luthers an den Kurfürsten', 1],
        ['Gedenktafel aus dem 21. Jahrhundert', 2],
        ['Straße mit dem Namen Lutherweg', 2],
      ],
      'Für eine Spurensuche muss man Zeugnisse aus der Zeit von späterer Erinnerung unterscheiden.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Wahlbereich: Reformation und katholische Reform
// ---------------------------------------------------------------------------
const KATHOLISCH = topic('katholisch', 'Konzil von Trient', [
  [
    'konzil-zeit',
    'Die Kirchenversammlung in Trient tagte mit Unterbrechungen in drei Abschnitten. Mehrere Päpste waren daran beteiligt.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum auf, in dem das Konzil von Trient stattfand.',
      axis: { min: 1500, max: 1600, step: 1, tickStep: 20 },
      from: 1545,
      to: 1563,
      tolerance: 4,
      solution: '1545 bis 1563',
      explanation: 'Das Konzil begann im Dezember 1545 und endete im Dezember 1563.',
    }),
  ],
  [
    'beschluesse',
    'Das Konzil klärte Fragen der Lehre und beschloss Reformen. Beides sollte die Kirche stärken.',
    classify(
      'Klarstellung der Lehre oder Reform der Kirche?',
      ['Lehre', 'Reform'],
      [
        ['Neben der Bibel gilt auch die Überlieferung', 0],
        ['Es gibt sieben Sakramente', 0],
        ['Bischöfe sollen in ihrem Bistum leben', 1],
        ['Jedes Bistum soll Priester ausbilden', 1],
        ['Der Verkauf von Ablässen wird verboten', 1],
      ],
      'Die Lehre wurde gegen die Reformation abgegrenzt, Missstände wurden bekämpft.',
    ),
    'reformen',
  ],
  [
    'schrift-tradition',
    'Die Reformatoren erklärten allein die Bibel zum Maßstab. Das Konzil gab darauf eine eigene Antwort.',
    source({
      mode: 'text',
      question: 'Welche Sätze passen zur Position Luthers, welche zum Konzil?',
      source: example('Streit um den Glauben'),
      categories: ['Luther', 'Konzil von Trient'],
      segments: [
        { text: 'Allein die Schrift ist Maßstab des Glaubens.', category: 'Luther' },
        { text: 'Auch die Überlieferung der Kirche gehört zum Glauben.', category: 'Konzil von Trient' },
        { text: 'Der Mensch wird allein durch den Glauben gerecht.', category: 'Luther' },
        { text: 'Wen Gott gerecht gemacht hat, der wächst darin auch durch gute Werke.', category: 'Konzil von Trient' },
        { text: 'Beide Seiten beriefen sich auf Gott.' },
      ],
      solution: 'Luther: Sätze 1 und 3; Konzil: Sätze 2 und 4',
      explanation: 'An Schrift, Überlieferung und Rechtfertigung schieden sich die Wege.',
    }),
  ],
  [
    'missstaende',
    'Schon vor Luther hatten viele eine Erneuerung der Kirche gefordert. Die Reformation erhöhte den Druck.',
    cause(
      'Missstand und Antwort: Ordne zu.',
      [
        ['Priester sind oft schlecht ausgebildet', 'Priesterseminare werden eingerichtet'],
        ['Bischöfe leben fern von ihren Bistümern', 'Die Residenzpflicht wird verschärft'],
        ['Mit Ablässen wird Geld verdient', 'Der Ablasshandel wird verboten'],
      ],
      'Der Ablass selbst blieb Teil der Lehre, der Handel damit wurde untersagt.',
    ),
    'reformen',
  ],
  [
    'ablass-lehre',
    'Das Konzil unterschied zwischen dem Ablass und seinem Missbrauch. Damit reagierte es auf eine Kritik, die am Anfang der Reformation gestanden hatte.',
    mc(
      'Was beschloss das Konzil zum Ablass?',
      'Er bleibt, aber der Handel damit wird verboten',
      ['Er wird vollständig abgeschafft und verurteilt', 'Er darf nun nur noch gegen Geld gewährt werden', 'Er wird zur Aufgabe der Fürsten erklärt'],
      'Die Kirche hielt an ihrer Vollmacht fest und verbot gewinnbringende Praktiken.',
    ),
    'reformen',
  ],
  [
    'ignatius',
    'Ignatius von Loyola stammte aus baskischem Adel und war Soldat. Während seiner Genesung wandte er sich dem Glauben zu.',
    sort(
      'Bringe die Stationen in die richtige Reihenfolge.',
      [
        'Ignatius wird bei Pamplona schwer verwundet',
        'Gemeinsame Gelübde mit Freunden in Paris',
        'Der Papst erkennt den Orden an',
        'Das Konzil von Trient beginnt',
      ],
      'Verwundung 1521, Gelübde 1534, Anerkennung 1540, Konzil 1545.',
    ),
  ],
  [
    'jesuiten',
    'Die Jesuiten heißen auch „Gesellschaft Jesu“. Sie breiteten sich rasch aus, auch außerhalb Europas.',
    multi(
      'Welche zwei Arbeitsfelder prägten die Jesuiten besonders?',
      ['Bildung an Schulen und Universitäten', 'Mission in Asien und Amerika'],
      ['Führen von Ritterheeren', 'Leben in völliger Abgeschiedenheit', 'Verkauf von Ablassbriefen'],
      'Die Jesuiten wirkten in der Welt, vor allem durch Unterricht, Seelsorge und Mission.',
    ),
  ],
  [
    'gelubde',
    'Ordensleute versprechen, nach bestimmten Regeln zu leben. Die Jesuiten waren streng organisiert.',
    mc(
      'Welches besondere Versprechen gehörte bei den Jesuiten dazu?',
      'besonderer Gehorsam gegenüber dem Papst',
      ['lebenslanges Schweigen im Kloster', 'Verzicht auf jede Art von Unterricht', 'Wehrdienst für den jeweiligen Kaiser'],
      'Neben Armut, Ehelosigkeit und Gehorsam banden sie sich besonders an den Papst.',
    ),
  ],
  [
    'canisius',
    'Petrus Canisius war einer der ersten deutschsprachigen Jesuiten. Er wirkte unter anderem in Ingolstadt und Wien.',
    cause(
      'Bildung als Mittel der katholischen Reform: Ordne Ursache und Wirkung zu.',
      [
        ['Viele Gläubige kennen die Lehre wenig', 'Canisius verfasst einen Katechismus'],
        ['Die Kirche will Nachwuchs im Glauben erziehen', 'Jesuiten gründen Schulen'],
        ['Die Schulen haben einen guten Ruf', 'Auch Söhne einflussreicher Familien lernen dort'],
      ],
      'Durch Unterricht gewann die katholische Kirche viele Menschen zurück.',
    ),
  ],
  [
    'index',
    'Mit dem Buchdruck verbreiteten sich Schriften schnell. Die Kirche wollte bestimmen, was Gläubige lesen durften.',
    mc(
      'Was war der „Index“, den die Kirche führte?',
      'ein Verzeichnis verbotener Bücher',
      ['eine Liste aller Ablassprediger', 'ein Register der Kirchensteuern', 'eine Sammlung von Heiligenbildern'],
      'Wer ein Buch von der Liste las, musste mit Kirchenstrafen rechnen.',
    ),
  ],
  [
    'augsburg',
    '1555 tagte in Augsburg ein Reichstag. Der dort beschlossene Frieden sollte den Streit zwischen den Konfessionen im Reich beilegen.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze zeigen, dass der Augsburger Frieden keine freie Glaubenswahl für alle brachte?',
      statement: 'Die einzelnen Untertanen durften ihren Glauben meist nicht frei wählen.',
      source: example('Eine Familie nach 1555'),
      segments: [
        { text: 'Unser Fürst ist katholisch, also soll auch unser Dorf katholisch sein.', evidence: true },
        { text: 'Wer evangelisch bleiben will, darf in ein anderes Land ziehen.', evidence: true },
        { text: 'Die Ernte war dieses Jahr gut.' },
        { text: 'Unser Haus steht neben der Mühle.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Der Landesherr bestimmte den Glauben. Untertanen blieb vor allem die Auswanderung.',
    }),
    'augsburg',
  ],
  [
    'augsburg-kurz',
    'Der Augsburger Religionsfrieden erkannte neben dem katholischen nur das lutherische Bekenntnis an. Anhänger Calvins waren damit zunächst nicht ausdrücklich geschützt.',
    mc(
      'Was bedeutet die Formel „wessen Land, dessen Religion“?',
      'Der Landesherr bestimmt den Glauben im Land',
      ['Jede Familie wählt ihren Glauben selbst', 'Der Papst bestimmt den Glauben aller Länder', 'Religion spielt in keinem Land eine Rolle'],
      'Die Formel wurde erst später geprägt, fasst aber die Regel zusammen.',
    ),
    'augsburg',
  ],
  [
    'barock',
    'Nach der Spaltung entwickelten die Kirchen eigene Formen der Frömmigkeit. Das sieht man bis heute an Gottesdiensten und Kirchenräumen.',
    classify(
      'Eher typisch für die katholische Erneuerung oder für die Reformation Luthers?',
      ['katholische Erneuerung', 'Luthers Reformation'],
      [
        ['Heiligenverehrung wird bekräftigt', 0],
        ['prächtige Barockkirchen sollen die Sinne ansprechen', 0],
        ['Geistliche dürfen heiraten', 1],
        ['Gottesdienst in der Volkssprache', 1],
      ],
      'Beide Kirchen wollten den Glauben erneuern, gingen aber verschiedene Wege.',
    ),
  ],
  [
    'begriffe',
    'Für die Erneuerung der katholischen Kirche gibt es zwei Bezeichnungen: „katholische Reform“ und „Gegenreformation“. Die Wahl des Wortes zeigt, worauf man den Blick richtet.',
    source({
      mode: 'text',
      question: 'Welche Beispiele gehören eher zur inneren Reform, welche zum Zurückdrängen der Reformation?',
      source: example('Zwei Seiten einer Bewegung'),
      categories: ['innere Reform', 'Gegenreformation'],
      segments: [
        { text: 'Ein Bischof sorgt für die bessere Ausbildung seiner Priester.', category: 'innere Reform' },
        { text: 'Ein Fürst zwingt evangelische Untertanen zum Glaubenswechsel oder Wegzug.', category: 'Gegenreformation' },
        { text: 'Ein Orden unterrichtet Kinder im Glauben und in den Wissenschaften.', category: 'innere Reform' },
        { text: 'Evangelische Bücher werden beschlagnahmt.', category: 'Gegenreformation' },
        { text: 'Die Kirchenglocke läutet.' },
      ],
      solution: 'innere Reform: Sätze 1 und 3; Gegenreformation: Sätze 2 und 4',
      explanation: 'Die beiden Seiten gehörten oft zusammen, verfolgten aber verschiedene Ziele.',
    }),
  ],
  [
    'zeitstrahl',
    'Die katholische Antwort auf die Reformation entstand über mehrere Jahrzehnte. Manche Schritte liefen nebeneinander ab.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1510, max: 1580, step: 1, tickStep: 10 },
      events: [
        { label: 'Jesuitenorden anerkannt', year: 1540, tolerance: 2 },
        { label: 'Augsburger Religionsfrieden', year: 1555, tolerance: 3 },
        { label: 'Ende des Konzils von Trient', year: 1563, tolerance: 3 },
        { label: 'Luthers Ablassthesen', year: 1517, tolerance: 3 },
      ],
      solution: '1517 Thesen, 1540 Jesuiten, 1555 Augsburg, 1563 Konzilsende',
      explanation: 'Zwischen den Thesen und dem Ende des Konzils liegen fast fünfzig Jahre.',
    }),
  ],
  [
    'begriffspaare',
    'Die Kirche suchte im 16. Jahrhundert Antworten auf die Reformation. Dazu berieten ihre Vertreter über Lehre, Ausbildung und Missstände.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Konzil', 'Versammlung der Bischöfe zu Fragen der Kirche'],
        ['Priesterseminar', 'Ausbildungsstätte für Geistliche'],
        ['Katechismus', 'Lehrbuch des Glaubens in Fragen und Antworten'],
        ['Orden', 'Gemeinschaft mit festen Regeln und Gelübden'],
      ],
      'Versammlung aller weltlichen Fürsten',
      'Die Versammlung der Fürsten im Reich hieß Reichstag.',
    ),
  ],
])

export const GESCHICHTE_7_NEU_I_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k7-lb2-absolutismus__neu': ABSOLUTISMUS,
  'ge-k7-lb2-absolutismus-frankreich__neu': FRANKREICH,
  'ge-k7-lb2-machtstuetzzen': MACHT,
  'ge-k7-lb2-aufklaerung__neu': AUFKLAERUNG,
  'ge-k7-lb2-preussen-sachsen__neu': PREUSSEN,
  'ge-k7-lb2-august-barock': AUGUST,
  'ge-k7-lbw-reformation-gerechtigkeit__neu': GERECHT,
  'ge-k7-lbw-reformation-sachsen__neu': KERNLAND,
  'ge-k7-lbw-reformation-katholisch__neu': KATHOLISCH,
}
