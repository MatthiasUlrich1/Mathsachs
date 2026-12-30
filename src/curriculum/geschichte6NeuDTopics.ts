/**
 * Geschichte Klasse 6 (Paket D): LB1 Caesar und Augustus, Gesellschaft der Kaiserzeit, Römer und Germanen;
 * LB4 Längsschnitt „Erziehung zum Bürger“ (Polis, Rom, Stadt, Vergleich) und die Neu-Kopie zum Überblick.
 * Belege: docs/lehrplan-mapping/geschichte-belege-d.md.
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
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe] */
type Item = [key: string, wissen: string, build: Build]

const de = (page: string) => `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:k6d:${name}:${key}`
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey], fachwissen: bioFw(wissen, `Wikipedia: ${page}`, de(page)) }
  }
}

const NO_FW = bioFw('')

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => (rng) =>
  multiSelectTask({
    question,
    choices: shuffleChoices(rng, [...correct, ...wrong], correct[0]!),
    correct,
    solution: correct.join('; '),
    explanation,
  })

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

/** Selbst übersetzte, gekürzte Textstelle. */
const translated = (author: string, title: string, year: string, reference: string) => ({
  author,
  title,
  year,
  reference: `${reference}, eigene Übersetzung, gekürzt`,
  kind: 'translation' as const,
})

// ---------------------------------------------------------------------------
// Caesar und Augustus
// ---------------------------------------------------------------------------
const CAESAR = topic('caesar', 'Augustus', [
  [
    'zeitstrahl',
    'In wenigen Jahrzehnten wurde aus der römischen Republik die Herrschaft eines Mannes. Kriege zwischen Römern begleiteten diesen Wandel.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: -60, max: 30, step: 1, tickStep: 20 },
      events: [
        { label: 'Caesar überschreitet den Rubikon', year: -49, tolerance: 2 },
        { label: 'Caesar wird ermordet', year: -44, tolerance: 2 },
        { label: 'Octavian siegt bei Actium', year: -31, tolerance: 2 },
        { label: 'Octavian wird „Augustus“', year: -27, tolerance: 2 },
        { label: 'Augustus stirbt', year: 14, tolerance: 4 },
      ],
      solution: '49 v. Chr. Rubikon, 44 v. Chr. Ermordung, 31 v. Chr. Actium, 27 v. Chr. Augustus, 14 n. Chr. Tod',
      explanation: 'Auf den Bürgerkrieg ab 49 v. Chr. folgten Caesars Tod, neue Kämpfe und die lange Herrschaft des Augustus.',
    }),
  ],
  [
    'dauer',
    'Augustus herrschte über die Zeitenwende hinweg. Beim Rechnen über diese Grenze gibt es eine Besonderheit.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre liegen zwischen 27 v. Chr. (Ehrenname Augustus) und 14 n. Chr. (Tod)?',
      axis: { min: -40, max: 30, step: 1, tickStep: 10 },
      from: -27,
      to: 14,
      solution: '40 Jahre',
      explanation: '27 plus 14 sind 41. Weil es kein Jahr 0 gibt, zieht man 1 ab: 40 Jahre.',
    }),
  ],
  [
    'weg-caesar',
    'Caesar war zuerst Feldherr und Statthalter. Der Senat verlangte von ihm, sein Heer aufzugeben.',
    sort(
      'Ordne Caesars Weg zur Macht (frühestes zuerst).',
      [
        'Er erobert als Feldherr ganz Gallien',
        'Er zieht mit seinem Heer über den Rubikon nach Italien',
        'Er besiegt seinen Gegner Pompeius bei Pharsalos',
        'Er wird Diktator auf Lebenszeit',
        'Verschworene Senatoren töten ihn',
      ],
      'Gallien (58–51 v. Chr.), Rubikon (49), Pharsalos (48), Diktatur auf Lebenszeit und Tod (44).',
    ),
  ],
  [
    'res-gestae-rueckgabe',
    'Augustus ließ einen Bericht über seine Taten verfassen. Darin stellt er selbst dar, wie er gesehen werden wollte.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Augustus stellt sich als jemand dar, der Macht zurückgibt.',
      statement: 'Augustus sagt, er habe den Staat zurückgegeben.',
      source: translated('Augustus', 'Tatenbericht', 'um 14 n. Chr.', 'Res gestae, Kapitel 34'),
      segments: [
        { text: 'In meinem sechsten und siebten Jahr als Konsul,' },
        { text: 'nachdem ich die Bürgerkriege beendet hatte,' },
        { text: 'gab ich den Staat aus meiner Gewalt in die freie Entscheidung von Senat und Volk zurück.', evidence: true },
      ],
      solution: 'der Teil über die Rückgabe an Senat und Volk',
      explanation: 'Augustus betont die Rückgabe. In Wirklichkeit behielt er entscheidende Mittel der Macht, vor allem das Heer.',
    }),
  ],
  [
    'res-gestae-ansehen',
    'Die Römer unterschieden das persönliche Ansehen eines Mannes von der Gewalt eines Amtes. Ansehen ließ sich nicht wählen oder befristen.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Augustus will nicht mächtiger wirken als andere Amtsträger.',
      statement: 'Augustus behauptet, er habe im Amt nicht mehr Gewalt als seine Kollegen gehabt.',
      source: translated('Augustus', 'Tatenbericht', 'um 14 n. Chr.', 'Res gestae, Kapitel 34'),
      segments: [
        { text: 'Seit dieser Zeit überragte ich alle an Ansehen.' },
        { text: 'An Amtsgewalt aber besaß ich nicht mehr als die anderen, die mit mir im Amt waren.', evidence: true },
      ],
      solution: 'der zweite Satz',
      explanation: 'Der zweite Satz spielt die eigene Macht herunter. Es ist die Sicht des Herrschers selbst.',
    }),
  ],
  [
    'tacitus',
    'Der Geschichtsschreiber Tacitus lebte rund hundert Jahre nach Augustus. Er beurteilte die Herrschaft der Kaiser kritisch.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt, wie Augustus nach Tacitus die Menschen in der Stadt für sich gewann.',
      statement: 'Augustus gewann verschiedene Gruppen auf verschiedene Weise.',
      source: translated('Tacitus', 'Annalen', 'Anfang 2. Jh. n. Chr.', 'Buch I, Kapitel 2'),
      segments: [
        { text: 'Er lockte die Soldaten durch Geschenke,' },
        { text: 'das Volk durch Getreide,', evidence: true },
        { text: 'alle durch die Annehmlichkeit des Friedens.' },
        { text: 'So nahm er nach und nach die Aufgaben von Senat, Beamten und Gesetzen an sich.' },
      ],
      solution: '„das Volk durch Getreide“',
      explanation: 'Tacitus nennt Geschenke, Getreide und Frieden. Sein Ton zeigt: Er hält das für einen Weg zur Alleinherrschaft.',
    }),
  ],
  [
    'statue',
    'Herrscher ließen Standbilder im ganzen Reich aufstellen. Haltung, Kleidung und Beigaben sollten eine Botschaft vermitteln.',
    source({
      mode: 'image',
      question: 'Ordne den Stellen der Augustus-Statue von Prima Porta ihre Botschaft zu.',
      source: {
        author: 'Unbekannter Bildhauer',
        title: 'Augustus von Prima Porta (Marmor)',
        year: 'um 20 v. Chr. bis 14 n. Chr.',
        reference: 'Vatikanische Museen, Foto: Till Niermann (Wikimedia Commons)',
        kind: 'original',
      },
      image: {
        src: '/history/ge-k6-augustus-primaporta.jpg',
        alt: 'Marmorstatue eines Mannes im Panzer mit erhobenem Arm, neben seinem Bein eine kleine Kinderfigur',
        attribution: 'Foto: Till Niermann, gemeinfrei (Wikimedia Commons)',
        width: 500,
        height: 750,
      },
      points: [
        { x: 23, y: 15, meaning: 'Geste eines Redners oder Feldherrn' },
        { x: 64, y: 32, meaning: 'Bilder auf dem Panzer erinnern an Erfolge' },
        { x: 45, y: 79, meaning: 'Liebesgott: Abstammung von der Göttin Venus' },
        { x: 76, y: 93, meaning: 'Nackte Füße wie bei einer Götterfigur' },
      ],
      distractors: ['Königskrone als Zeichen seiner Macht'],
      solution: 'Arm: Redner/Feldherr; Panzer: Erfolge; Kind: Venus; Füße: göttergleich',
      explanation: 'Die Statue zeigt Augustus als siegreichen, fast göttlichen Herrscher. Forscher deuten manche Einzelheit unterschiedlich.',
    }),
  ],
  [
    'prinzipat',
    'Augustus nannte sich princeps, den ersten Bürger. Senat, Beamte und Volksversammlungen gab es weiterhin.',
    scheme({
      mode: 'place',
      question: 'Die Herrschaft unter Augustus (vereinfacht): Setze die Begriffe in die leeren Kästen.',
      scheme: {
        title: 'Herrschaft des Augustus',
        year: 'um die Zeitenwende',
        boxes: [
          { id: 'augustus', label: 'Augustus', row: 0, col: 1 },
          { id: 'senat', label: 'Senat', row: 1, col: 0 },
          { id: 'heer', label: 'Heer', row: 1, col: 2 },
          { id: 'volk', label: 'Volks-|versammlung', row: 2, col: 2, group: true },
          { id: 'beamte', label: 'Beamte', row: 2, col: 0 },
        ],
        relations: [
          { from: 'senat', to: 'augustus', kind: 'gewaehrt' },
          { from: 'augustus', to: 'heer', kind: 'weist' },
          { from: 'volk', to: 'beamte', kind: 'waehlt' },
        ],
      },
      distractors: ['König'],
      solution: 'Augustus oben; Senat gewährt ihm Vollmachten; er befehligt das Heer; die Volksversammlung wählt Beamte',
      explanation: 'Die alten Einrichtungen blieben bestehen. Entscheidend war, dass das Heer Augustus unterstand.',
    }),
  ],
  [
    'ursachen',
    'Der Übergang von der Republik zur Alleinherrschaft hatte mehrere Gründe. Heere, Ehrgeiz und lange Kriege spielten eine Rolle.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Die Soldaten sind vor allem ihrem Feldherrn treu', 'Caesar kann mit dem Heer gegen den Senat ziehen'],
        ['Caesar wird Diktator auf Lebenszeit', 'Senatoren fürchten ein neues Königtum'],
        ['Nach Caesars Tod ringen Männer um sein Erbe', 'Es folgen neue Bürgerkriege'],
        ['Viele Menschen sind des Krieges müde', 'Sie nehmen die Herrschaft des Augustus hin'],
      ],
      'Heeresmacht, Furcht vor dem Königtum und Kriegsmüdigkeit erklären den Wandel.',
    ),
  ],
  [
    'schein',
    'Augustus vermied Titel wie König. Trotzdem lag die Entscheidung in wichtigen Fragen bei ihm.',
    classify(
      'Schein oder Wirklichkeit? Ordne zu.',
      ['So sah es aus: Republik', 'So war es: ein Mann entscheidet'],
      [
        ['Der Senat versammelt sich weiterhin', 0],
        ['Es gibt weiterhin jedes Jahr Konsuln', 0],
        ['Augustus nennt sich nur „erster Bürger“', 0],
        ['Die Legionen stehen unter seinem Befehl', 1],
        ['Er verfügt über riesigen eigenen Reichtum', 1],
        ['Wichtige Vollmachten sind in seiner Hand vereint', 1],
      ],
      'Die Formen der Republik blieben, die Macht lag beim princeps.',
    ),
  ],
  [
    'begriffe',
    'Viele Titel und Namen dieser Zeit leben in europäischen Sprachen weiter. Ihre damalige Bedeutung weicht oft von der heutigen ab.',
    match(
      'Ordne jedem Begriff die Erklärung zu.',
      [
        ['Diktator auf Lebenszeit', 'höchste Macht ohne zeitliche Grenze'],
        ['Princeps', 'Titel: „der Erste“ unter den Bürgern'],
        ['Augustus', 'Ehrenname: „der Erhabene“'],
        ['Bürgerkrieg', 'Kampf zwischen Angehörigen desselben Staates'],
      ],
      'Sprecher der Plebejer mit Vetorecht',
      'Die Diktatur war früher befristet. Caesar hob diese Grenze auf, Augustus wählte mildere Bezeichnungen.',
    ),
  ],
  [
    'mord',
    'Am 15. März 44 v. Chr. töteten Verschworene Caesar in einer Sitzung des Senats. Angeführt wurden sie von Brutus und Cassius.',
    mc(
      'Warum wollten die Verschworenen Caesar beseitigen?',
      'Sie sahen in seiner Macht das Ende der Republik',
      ['Sie wollten ihn selbst zum König ausrufen lassen', 'Sie wollten den Senat für immer abschaffen', 'Sie warfen ihm vor, Gallien nicht erobert zu haben'],
      'Die Diktatur auf Lebenszeit weckte die Furcht vor einem König. Die Republik rettete der Mord aber nicht.',
    ),
  ],
  [
    'mitsprache',
    'In der Republik stimmten die Bürger über Gesetze ab und wählten Beamte. Ämter waren befristet und doppelt besetzt.',
    mc(
      'Was änderte sich unter Augustus für die Mitsprache des Volkes?',
      'Wichtige Entscheidungen fielen nun beim Herrscher',
      ['Alle Bewohner des Reiches durften nun abstimmen', 'Die Volksversammlung bestimmte nun das Heer', 'Der Senat wurde abgeschafft und nie ersetzt'],
      'Die Versammlungen gab es noch, sie verloren aber an Bedeutung.',
    ),
  ],
  [
    'muenze',
    'Münzen gingen durch viele Hände. Was auf ihnen abgebildet war, bekamen Menschen in weiten Teilen des Reiches zu sehen.',
    multi(
      'Warum war Caesars Kopf auf Münzen auffällig? Wähle zwei.',
      ['Er hob einen lebenden Mann über alle anderen hervor', 'Er verbreitete sein Bild weit über Rom hinaus'],
      ['Er zeigte, dass nun das Volk die Münzen prägte', 'Er bewies, dass die Republik abgeschafft war', 'Er zeigte, dass Caesar inzwischen gestorben war'],
      'Ein solches Bild kannte man sonst von Königen. Es machte Caesar überall sichtbar, schaffte aber die Republik nicht förmlich ab.',
    ),
  ],
  [
    'koenigstitel',
    'In Rom hatte das Wort „König“ seit Gründung der Republik einen schlechten Klang. Wer zu mächtig wirkte, geriet schnell unter Verdacht.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt, wie Caesar auf den Königstitel antwortete.',
      statement: 'Caesar wollte nach außen nicht als König gelten.',
      source: translated('Sueton', 'Leben Caesars', 'Anfang 2. Jh. n. Chr.', 'Kapitel 79'),
      segments: [
        { text: 'Das Volk begrüßte ihn mit dem Königstitel.' },
        { text: 'Er antwortete, er sei Caesar und kein König.', evidence: true },
        { text: 'Am Luperkalienfest wollte Antonius ihm ein königliches Stirnband aufsetzen.' },
      ],
      solution: 'der Satz mit „Caesar und kein König“',
      explanation: 'Caesar wies den Titel öffentlich zurück. Trotzdem blieb bei vielen der Verdacht.',
    }),
  ],
  [
    'stadt-marmor',
    'Die Hauptstadt wuchs schnell und litt oft unter Bränden. Herrscher ließen dort viel bauen und neu ordnen.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, in dem es um Augustus’ Stolz auf seine Bauten geht.',
      statement: 'Augustus rühmte sich, Rom schöner gemacht zu haben.',
      source: translated('Sueton', 'Leben des Augustus', 'Anfang 2. Jh. n. Chr.', 'Kapitel 28 bis 30'),
      segments: [
        { text: 'Gegen Brände richtete er Nachtwachen ein.' },
        { text: 'Die Stadt teilte er in Bezirke ein.' },
        { text: 'Er rühmte sich, eine Stadt aus Ziegeln vorgefunden und eine aus Marmor zu hinterlassen.', evidence: true },
      ],
      solution: 'der Satz über Ziegel und Marmor',
      explanation: 'Der Satz ist Selbstlob. Viele einfache Häuser blieben trotzdem eng und brandgefährdet.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Gesellschaft der Kaiserzeit (1./2. Jh.): Sklaverei, Wohnen, Wirtschaft, Versorgung
// ---------------------------------------------------------------------------
const KAISERZEIT = topic('kaiserzeit', 'Römisches Reich', [
  [
    'getreide-karte',
    'Die Millionenstadt Rom konnte sich nicht aus ihrem Umland ernähren. Große Schiffsladungen kamen über das Meer.',
    map({
      mode: 'select',
      map: 'roemisches-reich-117',
      question: 'Tippe die zwei wichtigsten Getreidelieferanten Roms in Nordafrika an: das Land am Nil und das Gebiet um die alte Stadt Karthago.',
      targets: ['aegyptus', 'africa'],
      solution: 'Aegyptus und Africa Proconsularis',
      explanation: 'Ägypten und Nordafrika lieferten das meiste Getreide, außerdem Sizilien und Sardinien.',
    }),
  ],
  [
    'getreide-weg',
    'Rom liegt nicht direkt am Meer, sondern am Tiber. Große Seeschiffe konnten nicht bis in die Stadt fahren.',
    sort(
      'Ordne den Weg des Getreides von Ägypten nach Rom.',
      [
        'Bauern in Ägypten ernten das Getreide',
        'Große Schiffe bringen es über das Mittelmeer',
        'Im Hafen bei Ostia wird es umgeladen',
        'Auf Kähnen wird es den Tiber hinaufgezogen',
        'In Rom wird es gelagert und verteilt',
      ],
      'Vom Feld über Seeschiff, Hafen und Flusskahn gelangte das Getreide in die Stadt.',
    ),
  ],
  [
    'insula-bild',
    'In den Städten wohnten viele Menschen in mehrstöckigen Mietshäusern, den Insulae. Gut erhaltene Reste stehen in Ostia.',
    source({
      mode: 'image',
      question: 'Untersuche das Mietshaus in Ostia: Ordne den Stellen die Erklärung zu.',
      source: {
        author: 'Römische Bauleute',
        title: 'Insula in Ostia (erhaltene Reste)',
        year: 'römische Kaiserzeit',
        reference: 'Foto: Dennis G. Jarvis (Wikimedia Commons)',
        kind: 'original',
      },
      image: {
        src: '/history/ge-k6-insula-ostia.jpg',
        alt: 'Ruine eines mehrstöckigen Ziegelbaus mit großen Öffnungen unten, kleinen Fenstern oben und einer Straße davor',
        attribution: 'Foto: Dennis G. Jarvis, CC BY-SA 2.0 (Wikimedia Commons)',
        width: 960,
        height: 638,
      },
      points: [
        { x: 65, y: 62, meaning: 'Zugang von der Straße, etwa zu einem Laden' },
        { x: 29.5, y: 27, meaning: 'Fenster eines Raums in einem oberen Stockwerk' },
        { x: 48, y: 74, meaning: 'Mauer aus gebrannten Ziegeln' },
        { x: 20, y: 88, meaning: 'Gepflasterte Straße' },
      ],
      distractors: ['Säulenhof mit Garten'],
      solution: 'unten Zugang zum Laden, oben Fenster, Ziegelmauer, Pflaster',
      explanation: 'Unten lagen oft Läden und Werkstätten, darüber Wohnungen.',
    }),
  ],
  [
    'juvenal',
    'Der Dichter Juvenal schrieb spöttische Gedichte über das Leben in Rom. Er übertreibt gern, greift aber echte Sorgen auf.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Wer oben wohnte, bemerkte ein Feuer oft spät.',
      statement: 'Oben merkt man den Brand erst, wenn es gefährlich ist.',
      source: translated('Juvenal', 'Satiren', 'Anfang 2. Jh. n. Chr.', 'Satire 3, Verse 197–201'),
      segments: [
        { text: 'Leben sollte man dort, wo es keine Brände gibt' },
        { text: 'und nachts keine Angst.' },
        { text: 'Schon ruft der Nachbar unten nach Wasser und schleppt seine Sachen hinaus.' },
        { text: 'Schon raucht bei dir der dritte Stock, und du weißt von nichts.', evidence: true },
      ],
      solution: 'der letzte Vers',
      explanation: 'Der Rauch ist schon im dritten Stock, doch der Bewohner darüber ahnt nichts.',
    }),
  ],
  [
    'seneca',
    'Der Philosoph Seneca schrieb in einem Brief darüber, wie ein Herr mit den Menschen umgehen soll, die ihm gehören. Die Sklaverei schaffte er damit nicht ab.',
    source({
      mode: 'evidence',
      question: 'Seneca antwortet auf den Einwand „Es sind Sklaven“. Tippe die zwei Antworten an, die Nähe im Zusammenleben ausdrücken.',
      statement: 'Seneca sieht in Sklaven auch Mitbewohner und Freunde.',
      source: translated('Seneca', 'Briefe an Lucilius', 'um 64 n. Chr.', 'Brief 47, Abschnitt 1'),
      segments: [
        { text: '„Es sind Sklaven.“' },
        { text: 'Nein, Menschen.' },
        { text: '„Es sind Sklaven.“' },
        { text: 'Nein, Hausgenossen.', evidence: true },
        { text: '„Es sind Sklaven.“' },
        { text: 'Nein, Freunde von niedrigem Stand.', evidence: true },
      ],
      solution: '„Hausgenossen“ und „Freunde von niedrigem Stand“',
      explanation: 'Seneca widerspricht der Verachtung. Rechtlich blieben Sklaven trotzdem Eigentum ihres Herrn.',
    }),
  ],
  [
    'sklaven-arbeit',
    'Sklaven galten rechtlich als Eigentum. Ihr Leben konnte sehr verschieden aussehen, frei entscheiden durften sie nicht.',
    match(
      'Ordne jedem Ort eine typische Arbeit versklavter Menschen zu.',
      [
        ['Bergwerk', 'lebensgefährliche Schwerstarbeit'],
        ['Landgut', 'harte Feldarbeit, oft in Gruppen'],
        ['Stadthaus', 'Kochen, Putzen, Bedienen'],
        ['Studierzimmer', 'als Hauslehrer die Kinder unterrichten'],
      ],
      'Abstimmen in der Volksversammlung',
      'Besonders hart traf es die Arbeiter in Bergwerken. Gebildete Sklaven konnten als Lehrer dienen. Politische Rechte hatte keiner von ihnen.',
    ),
  ],
  [
    'status',
    'In der römischen Gesellschaft entschied die Rechtsstellung über vieles. Freilassungen kamen häufig vor.',
    classify(
      'Sklave, Freigelassener oder frei geborener Bürger?',
      ['Sklave', 'Freigelassener', 'frei geborener Bürger'],
      [
        ['Er kann verkauft werden', 0],
        ['Sein Verdienst gehört seinem Herrn', 0],
        ['Er war unfrei und bleibt seinem früheren Herrn verpflichtet', 1],
        ['Er hat sich mit Erspartem freigekauft', 1],
        ['Er ist seit seiner Geburt frei und darf abstimmen', 2],
      ],
      'Freigelassene konnten Bürger werden, blieben aber an ihren früheren Herrn gebunden.',
    ),
  ],
  [
    'domus-insula',
    'Wie jemand wohnte, hing stark vom Vermögen ab. In den großen Städten lebten sehr arme und sehr reiche Menschen oft nah beieinander.',
    classify(
      'Domus (Stadthaus der Reichen) oder obere Etage einer Insula?',
      ['Domus', 'obere Etage einer Insula'],
      [
        ['Atrium mit Becken für Regenwasser', 0],
        ['Säulenhof mit Garten', 0],
        ['Viel Platz für Gäste und Diener', 0],
        ['Enge, billige Mieträume', 1],
        ['Steile Treppen und langer Weg ins Freie', 1],
        ['Große Gefahr bei Brand und Einsturz', 1],
      ],
      'Das Atriumhaus bot Platz und Höfe. In den oberen Stockwerken war es eng und gefährlich.',
    ),
  ],
  [
    'ursachen',
    'Das Wachstum Roms brachte Wohlstand für einige und Probleme für viele. Stadt und Provinzen waren dabei eng miteinander verbunden.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Sehr viele Menschen ziehen nach Rom', 'Wohnraum wird knapp und teuer'],
        ['Bauherren sparen beim Bauen, um mehr zu verdienen', 'Häuser stürzen leichter ein'],
        ['Rom führt viele siegreiche Kriege', 'Viele Gefangene werden versklavt'],
        ['Die Stadt braucht mehr Getreide, als das Umland liefert', 'Rom hängt von den Provinzen ab'],
      ],
      'Zuzug, Gewinnstreben, Kriege und Versorgung prägten das Leben in der Kaiserzeit.',
    ),
  ],
  [
    'fortschritt',
    'Die römische Zivilisation leistete viel. Nicht alle Menschen hatten davon gleich viel, und manches beruhte auf Zwang.',
    classify(
      'Leistung oder Schattenseite der Kaiserzeit?',
      ['Leistung', 'Schattenseite'],
      [
        ['Gepflasterte Straßen mit Abfluss für Regenwasser', 0],
        ['Eine Verwaltung für die Getreideversorgung', 0],
        ['Gemeinsames Geld im ganzen Reich', 0],
        ['Menschen werden als Eigentum gehandelt', 1],
        ['Brände in eng gebauten Vierteln', 1],
        ['Arme wohnen unsicher und beengt', 1],
      ],
      'Technik und Verwaltung stehen neben Unfreiheit und Not.',
    ),
  ],
  [
    'strassen',
    'Ein Netz von Straßen verband die Provinzen. Meilensteine halfen bei der Orientierung.',
    multi(
      'Wozu nutzte Rom seine Fernstraßen? Wähle zwei.',
      ['Um Truppen rasch zu verlegen', 'Um Waren und Nachrichten zu befördern'],
      ['Um Wasser in die Städte zu leiten', 'Um die Provinzen voneinander zu trennen', 'Um Getreide aus Ägypten zu holen'],
      'Straßen dienten zuerst dem Heer, aber auch Händlern und Boten. Nach Ägypten führte der übliche Weg über das Meer.',
    ),
  ],
  [
    'geld',
    'Seit Augustus gab es feste Werte zwischen den Münzen. Ein goldener Aureus entsprach 25 silbernen Denaren.',
    mc(
      'Warum half gemeinsames Geld dem Handel im Reich?',
      'Man konnte Preise leichter vergleichen und bezahlen',
      ['Händler mussten nun nirgends mehr Zölle zahlen', 'Nur noch der Kaiser durfte Handel treiben', 'Jede Stadt konnte den Münzwert frei festlegen'],
      'Gemeinsame Münzen erleichterten Kauf und Verkauf über große Entfernungen.',
    ),
  ],
  [
    'annona',
    'Unter Augustus bekamen rund 200 000 Männer in Rom Getreide vom Staat. Ein eigener Beamter kümmerte sich um den Nachschub.',
    mc(
      'Warum war die Getreideversorgung für die Kaiser politisch wichtig?',
      'Hunger in der Stadt konnte Unruhen auslösen',
      ['Rom wollte das Getreide an Nachbarvölker verkaufen', 'Italiens Bauern suchten Abnehmer für ihre Ernte', 'Nur wer Getreide verteilte, durfte Konsul werden'],
      'Wer die Hauptstadt versorgte, sicherte Ruhe und Zustimmung.',
    ),
  ],
  [
    'darstellung',
    'Über das Leben in der Antike berichten Texte und Funde. Heutige Aussagen darüber sind teils belegt, teils Wertungen.',
    source({
      mode: 'text',
      question: 'Ein heutiger Text über Rom: Was ist eine Beschreibung, was ein Werturteil?',
      source: example('Rom in der Kaiserzeit'),
      categories: ['Beschreibung', 'Werturteil'],
      segments: [
        { text: 'Viele Stadtbewohner lebten in Mietshäusern.', category: 'Beschreibung' },
        { text: 'Das war ein erbärmliches Leben.', category: 'Werturteil' },
        { text: 'Sklaven arbeiteten auch in Haushalten.', category: 'Beschreibung' },
        { text: 'Rom war die großartigste Stadt aller Zeiten.', category: 'Werturteil' },
        { text: 'Dazu nun mehr.' },
      ],
      solution: 'Beschreibungen: Sätze 1 und 3; Werturteile: Sätze 2 und 4',
      explanation: '„Erbärmlich“ und „großartigste“ bewerten. Die anderen Sätze beschreiben, was man prüfen kann.',
    }),
  ],
  [
    'thermen',
    'Große Badeanlagen gehörten zum Alltag in römischen Städten. Der Eintritt war billig oder frei, und man traf dort viele Menschen.',
    match(
      'Ordne jedem Raum eines römischen Bades seinen Zweck zu.',
      [
        ['Apodyterium', 'Umkleiden und Kleider ablegen'],
        ['Frigidarium', 'im kalten Becken abkühlen'],
        ['Tepidarium', 'sich in lauer Wärme eingewöhnen'],
        ['Caldarium', 'heiß baden'],
      ],
      'Getreide lagern',
      'Die Gäste wechselten zwischen Räumen mit verschiedener Wärme. Sklaven heizten die Öfen unter den Böden.',
    ),
  ],
  [
    'wasser',
    'Rom hatte schließlich elf große Wasserleitungen. Ihr Wasser kam aus Quellen und Flüssen außerhalb der Stadt.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Die Leitung hat ein leichtes, gleichmäßiges Gefälle', 'Das Wasser fließt ohne Pumpen zur Stadt'],
        ['Die Leitung muss ein Tal überqueren', 'Man baut eine Brücke mit Bögen'],
        ['Das Wasser wird knapp', 'Öffentliche Brunnen werden zuerst versorgt'],
        ['Die Böden im Bad sollen warm sein', 'Sklaven heizen Öfen, deren Luft darunter strömt'],
      ],
      'Gefälle, Bauwerke und viel Arbeit sorgten für Wasser und Wärme in der Stadt.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Römer und Germanen
// ---------------------------------------------------------------------------
const GERMANEN = topic('germanen', 'Germanen', [
  [
    'name',
    'Unser Wissen über die Menschen rechts des Rheins stammt vor allem von römischen Schriftstellern und aus Bodenfunden. Eigene Geschichtsbücher haben diese Menschen nicht hinterlassen.',
    mc(
      'Was ist mit dem Wort „Germanen“ in römischen Texten gemeint?',
      'Ein Sammelname der Römer für viele Stämme',
      ['Ein einziges Volk mit einem gemeinsamen König', 'Der Name, den sich nur die Cherusker gaben', 'Eine römische Legion, die am Rhein stand'],
      'Die Stämme verstanden sich nicht als ein Volk. Der Sammelname kommt vor allem von außen.',
    ),
  ],
  [
    'zeitstrahl',
    'Römer und Germanen hatten über Jahrhunderte Kontakt: als Gegner, Nachbarn, Händler und Soldaten. Rhein und Donau bildeten lange wichtige Grenzräume.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: -100, max: 300, step: 1, tickStep: 100 },
      events: [
        { label: 'Caesar berichtet über „Germanen“', year: -53, tolerance: 20 },
        { label: 'Niederlage des Feldherrn Varus', year: 9, tolerance: 20 },
        { label: 'Der Limes wird ausgebaut', year: 120, tolerance: 30 },
        { label: 'Die Römer geben den Limes auf', year: 260, tolerance: 30 },
      ],
      solution: 'um 53 v. Chr. Caesar, 9 n. Chr. Varus, um 120 Limesausbau, um 260 Aufgabe',
      explanation: 'Zwischen Caesars Bericht und der Aufgabe des Limes liegen rund 300 Jahre.',
    }),
  ],
  [
    'arminius',
    'Arminius war ein Fürst der Cherusker. Er kannte beide Seiten gut. Er besaß sogar das römische Bürgerrecht.',
    sort(
      'Ordne die Stationen (früheste zuerst).',
      [
        'Arminius führt germanische Verbände im römischen Heer',
        'Er lockt die Truppen des Varus in einen Hinterhalt',
        'Drei römische Legionen gehen unter',
        'Arminius wird von Verwandten ermordet',
      ],
      'Erst diente er Rom, 9 n. Chr. kämpfte er gegen Rom, um 21 n. Chr. wurde er ermordet.',
    ),
  ],
  [
    'kalkriese',
    'Seit 1987 wurden an einer Stelle in Niedersachsen römische Münzen und Waffenreste gefunden. Ob dort die Varusschlacht stattfand, wird noch erforscht.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Tippe den Fundort an, den viele Forscher mit der Niederlage des Varus verbinden.',
      names: true,
      places: ['kalkriese', 'koeln', 'augsburg', 'trier', 'erfurt'],
      targets: ['kalkriese'],
      solution: 'Kalkriese',
      explanation: 'Die Funde bei Kalkriese sprechen für Kämpfe mit Römern. Die Zuordnung ist nicht völlig sicher.',
    }),
  ],
  [
    'roemerstaedte',
    'Viele Städte westlich des Rheins und südlich der Donau sind sehr alt. Ihre Namen verraten manchmal die Herkunft.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Welche dieser Städte gehen auf römische Städte zurück? Tippe sie an.',
      names: true,
      places: ['koeln', 'augsburg', 'trier', 'erfurt', 'magdeburg', 'leipzig', 'dresden'],
      targets: ['koeln', 'augsburg', 'trier'],
      solution: 'Köln, Augsburg, Trier',
      explanation: 'Köln hieß Colonia, Augsburg und Trier tragen den Namen Augusta in ihren lateinischen Formen.',
    }),
  ],
  [
    'ortsnamen',
    'Aus lateinischen Namen wurden im Lauf der Jahrhunderte deutsche Ortsnamen. Dabei veränderte sich die Aussprache oft stark.',
    match(
      'Ordne jedem lateinischen Namen die heutige Stadt zu.',
      [
        ['Colonia (Claudia Ara Agrippinensium)', 'Köln'],
        ['Confluentes („die Zusammenfließenden“)', 'Koblenz'],
        ['Augusta Vindelicum', 'Augsburg'],
        ['Augusta Treverorum', 'Trier'],
      ],
      'Leipzig',
      'Koblenz liegt an der Mündung der Mosel in den Rhein. Treverorum erinnert an den Stamm der Treverer.',
    ),
  ],
  [
    'lehnwoerter',
    'Mit neuen Dingen übernahmen die Nachbarn Roms oft auch die lateinischen Bezeichnungen. Viele dieser Wörter sind bis heute in Gebrauch.',
    match(
      'Ordne jedem lateinischen Wort das deutsche Lehnwort zu.',
      [
        ['murus', 'Mauer'],
        ['tegula', 'Ziegel'],
        ['fenestra', 'Fenster'],
        ['cellarium', 'Keller'],
        ['(via) strata', 'Straße'],
      ],
      'Wald',
      'Diese Wörter stammen aus dem Latein. Sie zeigen, was die Menschen von den Römern kennenlernten.',
    ),
  ],
  [
    'handel',
    'An der Grenze wurde nicht nur gekämpft, sondern auch getauscht. Waren gingen in beide Richtungen, manche über sehr weite Wege.',
    classify(
      'Wer lieferte im Handel vor allem was?',
      ['Aus germanischen Gebieten', 'Aus dem Römischen Reich'],
      [
        ['Bernstein', 0],
        ['Pelze', 0],
                ['Münzen', 1],
        ['Wein', 1],
      ],
      'Rohstoffe kamen nach Süden, Geld, Wein und feine Waren nach Norden.',
    ),
  ],
  [
    'limes',
    'Der Obergermanisch-Raetische Limes zog sich etwa 550 Kilometer vom Rhein zur Donau, mit Wachtürmen und Kastellen. Seit 2005 gehört er zum Welterbe.',
    multi(
      'Wozu diente der Limes? Wähle zwei.',
      ['Den Verkehr über die Grenze zu kontrollieren', 'Zölle zu erheben und Schmuggel zu verhindern'],
      ['Ein großes Heer vollständig aufzuhalten', 'Jeden Handel mit den Nachbarn zu beenden', 'Alle Menschen nördlich davon auszusperren'],
      'Er war vor allem eine überwachte Grenze mit Durchgängen. Große Angriffe konnte er nicht allein abwehren.',
    ),
  ],
  [
    'wachturm',
    'Entlang des Limes standen Wachtürme in Sichtweite. Heutige Nachbauten zeigen, wie man sie sich vorstellt.',
    source({
      mode: 'image',
      question: 'Ein nachgebauter Wachturm: Ordne den Stellen ihren Zweck zu.',
      source: {
        author: 'Moderner Nachbau',
        title: 'Rekonstruktion eines Limes-Wachturms bei Kipfenberg',
        year: 'Neuzeit',
        reference: 'Foto: Heinrich Stürzl (Wikimedia Commons)',
        kind: 'original',
      },
      image: {
        src: '/history/ge-k6-limes-wachturm.jpg',
        alt: 'Hoher Turm aus Holzstämmen im Wald mit einem Umgang oben und einem Dach',
        attribution: 'Foto: Heinrich Stürzl, CC BY-SA 4.0 (Wikimedia Commons)',
        width: 500,
        height: 657,
      },
      points: [
        { x: 45, y: 11, meaning: 'Schutz vor Regen und Schnee' },
        { x: 40, y: 27, meaning: 'Ausschau halten und Zeichen geben' },
        { x: 34, y: 52, meaning: 'Tragende Wand aus Holz' },
      ],
      distractors: ['Schranke, an der Händler Zoll bezahlen'],
      solution: 'Dach: Wetterschutz; Umgang: Ausschau; Wand: Holzbau',
      explanation: 'Von oben ließ sich die Grenze überblicken. Ein Nachbau ist keine antike Quelle, er beruht auf Forschungen und Annahmen.',
    }),
  ],
  [
    'tacitus-getraenk',
    'Tacitus schrieb um 98 n. Chr. ein Buch über die Germanen. Er sah sie mit den Augen eines Römers.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, in dem Tacitus nicht nur beschreibt, sondern aus römischer Sicht abwertet.',
      statement: 'Tacitus misst das germanische Getränk am römischen Wein.',
      source: translated('Tacitus', 'Germania', 'um 98 n. Chr.', 'Kapitel 23'),
      segments: [
        { text: 'Als Getränk dient ein Saft aus Gerste oder Weizen,' },
        { text: 'der zu etwas Weinähnlichem verdorben ist.', evidence: true },
        { text: 'Die Anwohner des Flussufers kaufen auch Wein.' },
      ],
      solution: 'der Teil über den „verdorbenen“ Saft',
      explanation: '„Verdorben“ ist ein Urteil. Gemeint ist eine Art Bier, das Römer weniger schätzten als Wein.',
    }),
  ],
  [
    'tacitus-siedlung',
    'Römer waren Städte mit dicht stehenden Häusern gewohnt. Tacitus beschreibt, was ihm bei anderen auffällig erschien.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Nach Tacitus standen die Häuser mit Abstand.',
      statement: 'Die Häuser der Germanen grenzten nicht aneinander.',
      source: translated('Tacitus', 'Germania', 'um 98 n. Chr.', 'Kapitel 16'),
      segments: [
        { text: 'Dass die Völker der Germanen keine Städte bewohnen, ist bekannt,' },
        { text: 'ja dass sie nicht einmal Häuser dulden, die aneinanderstoßen.', evidence: true },
        { text: 'Nicht einmal Bruchsteine oder Ziegel verwenden sie.' },
      ],
      solution: 'der zweite Teil',
      explanation: 'Der zweite Teil spricht von Häusern, die sich nicht berühren. Funde helfen, solche Aussagen zu prüfen.',
    }),
  ],
  [
    'deutung',
    'Über Arminius wurde zu sehr verschiedenen Zeiten geschrieben und gestritten. Wer über ihn urteilt, sollte deshalb fragen, aus welcher Zeit eine Aussage stammt.',
    classify(
      'Zeugnis aus römischer Zeit oder spätere Deutung?',
      ['aus römischer Zeit', 'spätere Deutung'],
      [
        ['Münzfunde bei Kalkriese', 0],
        ['Ein Bericht des Tacitus über Germanicus', 0],
        ['Eine römische Gesichtsmaske aus Kalkriese', 0],
        ['Das Hermannsdenkmal bei Detmold', 1],
        ['Die Behauptung, Arminius sei der erste Deutsche', 1],
      ],
      'Deutsche gab es damals noch nicht. Spätere Zeiten nutzten Arminius für ihre eigenen Ziele.',
    ),
  ],
  [
    'ursachen',
    'Der Kontakt veränderte beide Seiten. Manche Germanen dienten als Soldaten im römischen Heer.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Germanische Männer dienen im römischen Heer', 'Sie lernen Latein und römische Kriegsführung kennen'],
        ['Händler überqueren die Grenze', 'Römische Waren gelangen weit nach Norden'],
        ['Drei Legionen gehen im Jahr 9 verloren', 'Rom erleidet einen schweren Rückschlag'],
        ['Die Römer bauen Häuser aus Stein', 'Neue Bauwörter kommen in germanische Sprachen'],
      ],
      'Krieg, Dienst, Handel und Bauen brachten Römer und Germanen in Berührung.',
    ),
  ],
  [
    'augustus-klage',
    'Der Schriftsteller Sueton berichtet, wie Augustus auf die Nachricht von der Niederlage reagierte. Er schrieb allerdings erst rund hundert Jahre später.',
    mc(
      'Was soll Augustus nach der Niederlage des Varus ausgerufen haben?',
      '„Varus, gib mir meine Legionen zurück!“',
      ['„Germanien soll von nun an frei von uns sein!“', '„Der Senat allein ist schuld an dieser Niederlage!“', '„Ich selbst ziehe morgen gegen die Germanen!“'],
      'So überliefert es Sueton. Der Ausruf zeigt, wie schwer der Verlust wog.',
    ),
  ],
  [
    'gastfreundschaft',
    'Römische Autoren beschrieben die Menschen jenseits des Rheins oft als Gegenbild zu Rom. Manches darin ist Lob, anderes Tadel.',
    source({
      mode: 'evidence',
      question: 'Tippe alle Teile an, die zeigen: Auch Unbekannte wurden aufgenommen.',
      statement: 'Nach Tacitus galt Gastfreundschaft auch gegenüber Fremden.',
      source: translated('Tacitus', 'Germania', 'um 98 n. Chr.', 'Kapitel 21'),
      segments: [
        { text: 'Kein anderes Volk feiert so verschwenderisch Gelage und Gastmähler.' },
        { text: 'Irgendeinen Menschen von der Tür zu weisen, gilt als Unrecht.', evidence: true },
        { text: 'Bekannte und Unbekannte werden als Gäste gleich behandelt.', evidence: true },
      ],
      solution: 'niemanden abweisen; Bekannte und Unbekannte gleich',
      explanation: 'Tacitus lobt die Gastfreundschaft. Er war vermutlich nie selbst dort und wollte auch den Römern einen Spiegel vorhalten.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// LB4: Erziehung in der griechischen Polis (Athen und Sparta)
// ---------------------------------------------------------------------------
const POLIS = topic('polis', 'Sparta', [
  [
    'schale',
    'Der Vasenmaler Duris zeigte um 500 v. Chr. eine Schulszene aus Athen auf einer Trinkschale. Solche Bilder ergänzen, was wir aus Texten wissen.',
    source({
      mode: 'image',
      question: 'Schulszene aus Athen: Ordne den Stellen die Erklärung zu.',
      source: {
        author: 'Duris (Vasenmaler)',
        title: 'Schulszene auf einer Trinkschale (Ausschnitt)',
        year: 'um 500 v. Chr.',
        reference: 'Antikensammlung Berlin, Foto: Pottery Fan (Wikimedia Commons)',
        kind: 'original',
      },
      image: {
        src: '/history/ge-k6-schale-duris-tafel.jpg',
        alt: 'Vasenbild: Ein Mann sitzt auf einem Hocker und hält einen Gegenstand in den Händen, vor ihm steht ein Junge im Mantel',
        attribution: 'Foto: Pottery Fan, CC BY-SA 3.0 (Wikimedia Commons)',
        width: 446,
        height: 460,
      },
      points: [
        { x: 34, y: 24, meaning: 'Griffel zum Einritzen der Schrift' },
        { x: 56, y: 37, meaning: 'Aufklappbare Schreibtafel' },
        { x: 85, y: 50, meaning: 'Junge, der unterrichtet wird' },
      ],
      distractors: ['Leier für den Musikunterricht'],
      solution: 'Griffel, Tafel, Schüler',
      explanation: 'Lesen und Schreiben lernte man bei einem Lehrer mit Griffel und Wachstafel.',
    }),
  ],
  [
    'lehrer',
    'In Athen bezahlten die Eltern private Lehrer. Eine Schulpflicht wie heute gab es nicht.',
    match(
      'Wer brachte den Kindern in Athen was bei?',
      [
        ['Lehrer für Buchstaben (Grammatistes)', 'Lesen, Schreiben, Rechnen'],
        ['Lehrer an der Kithara (Kitharistes)', 'Musik und Gesang'],
        ['Sportlehrer (Paidotribes)', 'Ringen und Laufen'],
        ['Mutter im Haus', 'Mädchen: Haushalt und Weben'],
      ],
      'Reiten als Pflichtfach des Staates',
      'Jungen gingen zu verschiedenen Lehrern. Mädchen lernten vor allem zu Hause.',
    ),
  ],
  [
    'athen-sparta',
    'Athen und Sparta waren beide Poleis, erzogen ihre Kinder aber sehr verschieden. Die Unterschiede betrafen Jungen und Mädchen.',
    classify(
      'Erziehung in Athen oder in Sparta?',
      ['Athen', 'Sparta'],
      [
        ['Eltern bezahlen private Lehrer', 0],
        ['Jungen lernen Kithara spielen', 0],
        ['Mädchen lernen vor allem im Haus', 0],
        ['Der Staat nimmt Jungen mit sieben Jahren in Gruppen auf', 1],
        ['Jungen gehen barfuß und werden abgehärtet', 1],
        ['Auch Mädchen üben Laufen und Ringen', 1],
      ],
      'Athen setzte auf private Lehrer, Sparta auf eine staatliche, harte Erziehung.',
    ),
  ],
  [
    'sparta-leben',
    'Die Erziehung der Spartaner hieß Agoge. Sie dauerte viele Jahre. Kaum ein anderer griechischer Stadtstaat griff so stark in das Aufwachsen ein.',
    sort(
      'Ordne den Lebensweg eines spartanischen Jungen.',
      [
        'Er lebt in seiner Familie',
        'Er kommt in eine Gruppe des Staates',
        'Er bekommt nur noch einen Mantel im Jahr und kein Untergewand',
        'Als junger Mann führt er eine Gruppe jüngerer an',
        'Er wird Vollbürger der Stadt',
      ],
      'Mit 7 Jahren in die Gruppe, mit 12 nur noch ein Mantel, mit etwa 20 Gruppenführer, mit 30 Vollbürger.',
    ),
  ],
  [
    'plutarch',
    'Plutarch beschrieb die Erziehung in Sparta erst viele Jahrhunderte später. Er stützte sich auf ältere Berichte.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt, worauf die Erziehung in Sparta vor allem zielte.',
      statement: 'Die Jungen sollten gehorsame Kämpfer werden.',
      source: translated('Plutarch', 'Leben des Lykurg', 'um 100 n. Chr.', 'Kapitel 16'),
      segments: [
        { text: 'Lesen und Schreiben lernten sie nur so weit, wie man es braucht.' },
        { text: 'Alles übrige diente dazu, gut zu gehorchen, Mühen zu ertragen und im Kampf zu siegen.', evidence: true },
      ],
      solution: 'der zweite Satz',
      explanation: 'Gehorsam, Ausdauer und Sieg standen vor Buchwissen.',
    }),
  ],
  [
    'platon',
    'Der Philosoph Platon lässt in einem Gespräch den Lehrer Protagoras erklären, wie Kinder in Athen erzogen werden. Das Gespräch ist ein gestalteter Text und kein Protokoll.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Wie lange ein Kind lernte, hing vom Geld der Familie ab.',
      statement: 'Reiche Familien konnten ihre Kinder länger lernen lassen.',
      source: translated('Platon', 'Protagoras', '4. Jh. v. Chr.', 'Abschnitte 325–326'),
      segments: [
        { text: 'Sie schicken die Kinder zu Lehrern' },
        { text: 'und bitten diese, mehr auf gutes Benehmen zu achten als auf Buchstaben und Kithara.' },
        { text: 'Die Söhne der Reichen beginnen am frühesten und hören am spätesten auf.', evidence: true },
      ],
      solution: 'der Satz über die Söhne der Reichen',
      explanation: 'Unterricht kostete Geld. Wer viel besaß, konnte länger lernen.',
    }),
  ],
  [
    'karte',
    'Griechenland bestand aus vielen selbstständigen Stadtstaaten mit eigenen Regeln. Sie führten auch Kriege gegeneinander.',
    map({
      mode: 'select',
      map: 'griechenland',
      question: 'Tippe die Polis an, in der der Staat die Jungen mit sieben Jahren in Gruppen aufnahm.',
      names: true,
      places: ['athen', 'sparta', 'korinth', 'theben', 'olympia', 'delphi'],
      targets: ['sparta'],
      solution: 'Sparta',
      explanation: 'Sparta lag auf der Peloponnes und erzog die Jungen gemeinsam in staatlichen Gruppen.',
    }),
  ],
  [
    'ursachen',
    'Jede Polis erzog ihre Kinder so, wie sie sich ihre Bürger wünschte. Deshalb lohnt der Blick auf Staat und Familie.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Sparta will ein starkes Heer', 'Jungen werden früh auf Härte und Kampf vorbereitet'],
        ['In Athen kostet Unterricht Geld', 'Ärmere Kinder lernen oft kürzer'],
        ['Frauen haben in Athen kein Stimmrecht', 'Mädchen werden vor allem auf den Haushalt vorbereitet'],
        ['Sparta erwartet gesunde Mütter', 'Auch Mädchen treiben Sport'],
      ],
      'Die Ziele des Staates und die Rollen der Geschlechter bestimmten die Erziehung.',
    ),
  ],
  [
    'ziel-athen',
    'In Athen gab es keine staatliche Schule. Die Familien wählten und bezahlten die Lehrer selbst.',
    mc(
      'Welches Ziel passt zur Erziehung eines Jungen in Athen?',
      'Ein gebildeter und sportlicher Bürger werden',
      ['Vor allem ein gehorsamer, harter Krieger werden', 'Nur das Gewerbe des Vaters erlernen', 'Ein Haus führen und Wolle verarbeiten'],
      'Buchstaben, Musik und Sport sollten den künftigen Bürger formen.',
    ),
  ],
  [
    'maedchen',
    'Mädchen wurden in beiden Städten auf ihre Rolle als erwachsene Frauen vorbereitet, aber unterschiedlich. Politische Rechte erhielten sie in keiner der beiden.',
    mc(
      'Worin unterschied sich die Erziehung der Mädchen in Sparta von der in Athen?',
      'Sie trainierten auch öffentlich ihren Körper',
      ['Sie wurden mit zwanzig Jahren Soldatinnen', 'Sie leiteten die Volksversammlung der Stadt', 'Sie durften gar keine Lieder oder Tänze lernen'],
      'Spartanische Mädchen übten Laufen, Ringen und Werfen, auch Singen und Tanzen.',
    ),
  ],
  [
    'quellenwert',
    'Über Sparta haben schon in der Antike viele Menschen geschrieben. Manche bewunderten die Stadt, andere kritisierten sie.',
    multi(
      'Warum muss man Plutarchs Bericht über Sparta prüfen? Wähle zwei.',
      ['Er schrieb viele Jahrhunderte nach der frühen Zeit Spartas', 'Er war selbst kein Spartaner'],
      ['Er wuchs selbst in der spartanischen Agoge auf', 'Er schrieb schon, als Sparta gerade entstand', 'Er wollte Sparta ausschließlich schlechtmachen'],
      'Zeitlicher Abstand und fremder Blick machen Vorsicht nötig. Wertlos ist der Bericht deshalb nicht.',
    ),
  ],
  [
    'buerger',
    'In einer Polis lebten sehr verschiedene Menschen zusammen. Nur ein Teil von ihnen durfte über die Angelegenheiten der Stadt mitbestimmen.',
    classify(
      'Wer wurde auf die Rolle als Bürger vorbereitet, wer nicht?',
      ['konnte Bürger werden', 'blieb ausgeschlossen'],
      [
        ['Sohn eines Bürgers von Athen', 0],
        ['Spartanischer Junge in der Agoge', 0],
        ['Tochter eines Bürgers', 1],
        ['Versklavtes Kind', 1],
        ['Sohn zugezogener Fremder in Athen', 1],
      ],
      'Erziehung zum Bürger galt nur einem Teil der Kinder.',
    ),
  ],
  [
    'darstellung',
    'Über Sparta gibt es bis heute viele Bilder und Meinungen. Sie mischen Belegtes und Urteile.',
    source({
      mode: 'text',
      question: 'Was ist Information, was Werturteil?',
      source: example('Schülermeinung über Sparta'),
      categories: ['Information', 'Werturteil'],
      segments: [
        { text: 'Die Jungen kamen mit sieben Jahren in Gruppen.', category: 'Information' },
        { text: 'Das finde ich grausam.', category: 'Werturteil' },
        { text: 'Auch Mädchen trieben Sport.', category: 'Information' },
        { text: 'Das war vorbildlich.', category: 'Werturteil' },
        { text: 'Nun zu Athen.' },
      ],
      solution: 'Information: Sätze 1 und 3; Werturteil: Sätze 2 und 4',
      explanation: '„Grausam“ und „vorbildlich“ sind Bewertungen, über die man streiten kann.',
    }),
  ],
  [
    'diebstahl',
    'In Sparta lebten die Jungen in Gruppen und bekamen wenig zu essen. Plutarch beschreibt, wie sie sich selbst etwas beschaffen mussten.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Bestraft wurde vor allem das Ungeschick.',
      statement: 'Ein Junge wurde geschlagen, weil er sich erwischen ließ.',
      source: translated('Plutarch', 'Leben des Lykurg', 'um 100 n. Chr.', 'Kapitel 17'),
      segments: [
        { text: 'Die Jungen stehlen Essen aus Gärten und von den Mahlzeiten der Männer.' },
        { text: 'Wird einer ertappt, schlägt man ihn als nachlässigen und ungeschickten Dieb.', evidence: true },
        { text: 'Außerdem muss er hungern.' },
      ],
      solution: 'der zweite Satz',
      explanation: 'Die Jungen sollten listig und mutig werden. Aus heutiger Sicht ist diese Behandlung grausam.',
    }),
  ],
  [
    'aufsicht',
    'Die Jungen in Sparta waren auch außerhalb ihrer Familie ständig unter Aufsicht. Mehrere Personen hatten dabei verschiedene Aufgaben.',
    match(
      'Wer hatte in Sparta welche Aufgabe?',
      [
        ['Paidonomos', 'angesehener Bürger, der alle Jungen beaufsichtigt'],
        ['Eiren', 'etwa Zwanzigjähriger, der eine Gruppe anführt'],
        ['Ältere Männer', 'schauen bei Übungen zu und tadeln Fehler'],
      ],
      'Lehrer, den die Eltern bezahlen',
      'Aufsicht war in Sparta Sache der ganzen Bürgerschaft.',
    ),
  ],
  [
    'quellenzeit',
    'Unser Wissen über die Erziehung in Griechenland stammt aus Bildern und Texten. Sie sind zu sehr verschiedenen Zeiten entstanden.',
    timeline({
      mode: 'place',
      question: 'Wann sind diese Quellen entstanden? Lege sie auf den Zeitstrahl.',
      axis: { min: -600, max: 200, step: 5, tickStep: 200 },
      events: [
        { label: 'Schulbild auf der Schale des Duris', year: -500, tolerance: 40 },
        { label: 'Platon schreibt den „Protagoras“', year: -385, tolerance: 40 },
        { label: 'Plutarch schreibt über Sparta', year: 100, tolerance: 40 },
      ],
      solution: 'um 500 v. Chr. Schale, um 385 v. Chr. Platon, um 100 n. Chr. Plutarch',
      explanation: 'Plutarch schrieb viel später als die beiden anderen. Das muss man beim Auswerten bedenken.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// LB4: Erziehung in Rom (Familie und Schule)
// ---------------------------------------------------------------------------
const ROM = topic('rom', 'Pater familias', [
  [
    'relief',
    'Auf einem Grabdenkmal aus Neumagen an der Mosel ist eine Unterrichtsszene zu sehen (um 180 n. Chr.). Heute steht es im Rheinischen Landesmuseum Trier.',
    source({
      mode: 'image',
      question: 'Unterricht im römischen Trierer Land: Ordne den Figuren die Erklärung zu.',
      source: {
        author: 'Unbekannter Bildhauer',
        title: 'Schulrelief aus Neumagen (Ausschnitt)',
        year: 'um 180 n. Chr.',
        reference: 'Rheinisches Landesmuseum Trier, Foto: Th. Zühmer (Wikimedia Commons)',
        kind: 'original',
      },
      image: {
        src: '/history/ge-k6-schulrelief-neumagen.jpg',
        alt: 'Steinrelief: ein bärtiger Mann im Sessel, daneben eine sitzende und eine stehende junge Figur mit Gegenständen in den Händen',
        attribution: 'Foto: Th. Zühmer, CC BY-SA 3.0 (Wikimedia Commons)',
        width: 500,
        height: 643,
      },
      points: [
        { x: 23, y: 31, meaning: 'Der Lehrer' },
        { x: 58, y: 33, meaning: 'Schüler beim Lernen im Sitzen' },
        { x: 76, y: 42, meaning: 'Junge bringt sein Schreibzeug mit' },
      ],
      distractors: ['Priester beim Opfern'],
      solution: 'bärtiger Mann: Lehrer; sitzende Figur: lernender Schüler; stehender Junge: mit Schreibzeug',
      explanation: 'Das Relief zeigt Unterricht in kleiner Runde.',
    }),
  ],
  [
    'wachstafel',
    'Zum Üben brauchte man etwas Billiges. Schüler nutzten Täfelchen, die man immer wieder verwenden konnte.',
    source({
      mode: 'image',
      question: 'Nachbau eines römischen Schreibzeugs: Ordne den Stellen die Funktion zu.',
      source: {
        author: 'Moderner Nachbau',
        title: 'Wachstafel mit Griffel',
        year: 'Neuzeit',
        reference: 'Foto: Peter van der Sluijs (Wikimedia Commons)',
        kind: 'original',
      },
      image: {
        src: '/history/ge-k6-wachstafel-nachbau.jpg',
        alt: 'Zwei verbundene Holzrahmen mit heller Füllung, darauf liegt ein Metallstift mit spitzem und breitem Ende',
        attribution: 'Foto: Peter van der Sluijs, CC BY-SA 3.0 (Wikimedia Commons)',
        width: 500,
        height: 333,
      },
      points: [
        { x: 24, y: 40, meaning: 'Wachs, in das man ritzt' },
        { x: 33, y: 70, meaning: 'Spitze zum Schreiben' },
        { x: 73, y: 22, meaning: 'Breites Ende zum Glattstreichen' },
      ],
      distractors: ['Tinte zum Nachfüllen'],
      solution: 'Wachs, Spitze, breites Ende',
      explanation: 'Mit der Spitze ritzte man Buchstaben, mit dem breiten Ende strich man das Wachs wieder glatt.',
    }),
  ],
  [
    'stufen',
    'Unterricht gab es in Stufen. Je höher die Stufe, desto weniger Kinder erreichten sie.',
    sort(
      'Ordne die Stufen der Erziehung eines Jungen aus reicher Familie.',
      [
        'Erste Erziehung in der Familie',
        'Lesen, Schreiben und Rechnen (Elementarunterricht)',
        'Dichtung und Sprache beim Grammaticus',
        'Redekunst beim Rhetor',
      ],
      'Erst Familie, dann Grundschule, dann Grammaticus und schließlich Rhetor.',
    ),
  ],
  [
    'personen',
    'An der Erziehung waren Familie und Lehrer beteiligt. Wer Geld hatte, konnte mehr Lehrer bezahlen.',
    match(
      'Wer übernahm welche Aufgabe?',
      [
        ['Pater familias', 'Vater als Haupt der Familie, erzieht den Sohn'],
        ['Litterator', 'bringt Buchstaben und Lesen bei'],
        ['Grammaticus', 'erklärt Dichter und lehrt Griechisch'],
        ['Rhetor', 'übt öffentliches Reden'],
      ],
      'Meister, der Lehrlinge in der Zunft ausbildet',
      'Die Familie legte den Grund, Fachlehrer führten weiter.',
    ),
  ],
  [
    'cato-inhalte',
    'Der Politiker Cato (2. Jh. v. Chr.) wollte seinen Sohn möglichst selbst erziehen. Plutarch berichtet darüber.',
    multi(
      'Was brachte Cato seinem Sohn nach Plutarch selbst bei? Wähle drei.',
      ['Lesen und die Gesetze', 'Reiten und Speerwerfen', 'Schwimmen im Tiber'],
      ['Malen und Bildhauerei', 'Flöte spielen und Tanzen', 'Weben und Spinnen'],
      'Cato verband Wissen mit körperlicher Übung: Der Sohn sollte ein tüchtiger Römer werden.',
    ),
  ],
  [
    'cato-quelle',
    'In vielen reichen Häusern unterrichteten versklavte Lehrer. Cato hielt davon für seinen Sohn wenig.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der erklärt, warum Cato selbst unterrichtete.',
      statement: 'Cato wollte nicht, dass ein Sklave seinen Sohn tadelt.',
      source: translated('Plutarch', 'Leben des Cato', 'um 100 n. Chr.', 'Kapitel 20'),
      segments: [
        { text: 'Sobald der Junge zu verstehen begann, lehrte der Vater ihn selbst lesen,' },
        { text: 'obwohl er einen Sklaven als Lehrer hatte, der viele Knaben unterrichtete.' },
        { text: 'Denn er fand es nicht recht, dass sein Sohn von einem Sklaven gescholten wurde.', evidence: true },
      ],
      solution: 'der Satz mit „Denn …“',
      explanation: 'Der letzte Satz nennt den Grund. Er zeigt auch, wie Cato auf Sklaven herabsah.',
    }),
  ],
  [
    'quintilian',
    'Quintilian war ein berühmter Lehrer der Redekunst. Schläge gehörten damals zum Schulalltag.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der Quintilians Meinung über Schläge begründet.',
      statement: 'Quintilian begründet, warum er Schläge ablehnt.',
      source: translated('Quintilian', 'Ausbildung des Redners', 'um 92 n. Chr.', 'Buch I, Kapitel 3'),
      segments: [
        { text: 'Dass Schüler geschlagen werden, möchte ich keinesfalls,' },
        { text: 'auch wenn es üblich ist.' },
        { text: 'Denn es ist hässlich und eine Strafe für Sklaven.', evidence: true },
      ],
      solution: 'der Satz mit „Denn …“',
      explanation: 'Er lehnt Schläge für freie Kinder ab. Seine Begründung wertet zugleich Sklaven ab.',
    }),
  ],
  [
    'ursachen',
    'Was ein Kind lernte, hing von Geschlecht, Vermögen und Zukunftsplänen der Familie ab. Gleiche Chancen für alle gab es nicht.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Unterricht beim Rhetor ist teuer', 'Nur wenige junge Männer lernen dort'],
        ['Ein Sohn soll in der Politik reden', 'Er übt die Redekunst'],
        ['Mädchen sollen früh heiraten', 'Ihre Ausbildung zielt oft auf Ehe und Haushalt'],
        ['Eine Familie ist arm', 'Die Kinder arbeiten früh mit'],
      ],
      'Vermögen und Rollenbilder entschieden über den Bildungsweg.',
    ),
  ],
  [
    'mutter',
    'Mütter waren in vielen Familien an der Erziehung beteiligt. Cornelia, die Mutter der Gracchen, wurde dafür berühmt.',
    mc(
      'Warum lobte man Cornelia als Mutter?',
      'Sie förderte die Redegabe ihrer Söhne',
      ['Sie ließ ihre Söhne nur im Kämpfen ausbilden', 'Sie überließ die Erziehung ganz dem Staat', 'Sie schickte ihre Söhne nach Sparta'],
      'Ihre Söhne wurden bekannte Redner und Politiker.',
    ),
  ],
  [
    'staat',
    'Rom war lange eine Republik mit Senat, Beamten und Priestern. Eine Schulpflicht für Kinder kannte sie nicht.',
    mc(
      'Wer war in Rom zuerst für die Erziehung der Kinder verantwortlich?',
      'Die Familie, besonders der Vater',
      ['Der Senat mit eigenen Schulgebäuden', 'Die Priester in jedem Tempel der Stadt', 'Die Volkstribunen als Aufseher'],
      'Der Vater als Familienoberhaupt hatte die Verantwortung.',
    ),
  ],
  [
    'familie-schule',
    'Manches lernte ein römisches Kind durch Vorbild und Mitmachen, anderes bei bezahlten Lehrern. Beides gehörte zur Erziehung.',
    classify(
      'Eher in der Familie oder eher beim Lehrer gelernt?',
      ['in der Familie', 'beim bezahlten Lehrer'],
      [
        ['Die Ahnen ehren und ihnen nacheifern', 0],
        ['Den Vater zu Geschäften begleiten', 0],
        ['Im Haushalt mithelfen', 0],
        ['Buchstaben und Silben üben', 1],
        ['Verse eines Dichters erklären', 1],
        ['Eine Rede nach Regeln aufbauen', 1],
      ],
      'Werte und Arbeit vermittelte die Familie, Buchwissen der Lehrer.',
    ),
  ],
  [
    'wert',
    'Erwachsene Bürger sollten dem Gemeinwesen dienen: im Heer, in Ämtern oder als Zeugen und Redner. Darauf wurden vor allem die Söhne vorbereitet.',
    source({
      mode: 'text',
      question: 'Erziehungsziel oder Unterrichtsmittel? Ordne die Sätze ein.',
      source: example('Ein Vater plant die Erziehung seines Sohnes'),
      categories: ['Ziel', 'Mittel'],
      segments: [
        { text: 'Er soll Rom treu dienen.', category: 'Ziel' },
        { text: 'Er übt mit Griffel und Wachstafel.', category: 'Mittel' },
        { text: 'Er soll vor Gericht gut sprechen können.', category: 'Ziel' },
        { text: 'Er liest Gedichte beim Lehrer.', category: 'Mittel' },
        { text: 'So denke ich es mir.' },
      ],
      solution: 'Ziele: Sätze 1 und 3; Mittel: Sätze 2 und 4',
      explanation: 'Ziele sagen, wozu erzogen wird. Mittel sagen, womit gelernt wird.',
    }),
  ],
  [
    'geschichtsbuch',
    'Cato schrieb ein Werk über die Geschichte Roms. Für seinen Sohn tat er dabei etwas Besonderes.',
    mc(
      'Wie machte Cato seinem Sohn die Geschichte Roms zugänglich?',
      'Er schrieb sie mit großen Buchstaben für ihn auf',
      ['Er ließ sie ihm von Schauspielern vorspielen', 'Er schickte ihn zum Lernen nach Sparta', 'Er ließ sie in eine Marmorwand meißeln'],
      'So konnte der Sohn zu Hause die Taten der Vorfahren kennenlernen.',
    ),
  ],
  [
    'augustus-enkel',
    'Auch in sehr vornehmen Häusern kümmerten sich Verwandte um das Lernen der Kinder. Ein Geschichtsschreiber berichtet davon aus der Familie des Herrschers.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Augustus überließ den Unterricht nicht nur anderen.',
      statement: 'Augustus unterrichtete seine Enkel oft selbst.',
      source: translated('Sueton', 'Leben des Augustus', 'Anfang 2. Jh. n. Chr.', 'Kapitel 64'),
      segments: [
        { text: 'Lesen und Schreiben, Schwimmen und andere Grundlagen', },
        { text: 'brachte er seinen Enkeln meist selbst bei.', evidence: true },
        { text: 'Er achtete darauf, dass sie seine Handschrift nachahmten.' },
      ],
      solution: '„brachte er seinen Enkeln meist selbst bei“',
      explanation: 'Wie Cato verband Augustus Wissen und Übung in der Familie.',
    }),
  ],
  [
    'spiel',
    'Quintilian war ein bekannter Lehrer der Redekunst. Er machte sich Gedanken darüber, wie Kinder gut lernen.',
    classify(
      'Was empfiehlt Quintilian, was lehnt er ab?',
      ['empfiehlt', 'lehnt ab'],
      [
        ['Erholung zwischen dem Lernen', 0],
        ['Spiele, die das Denken schärfen', 0],
        ['Schläge für Schüler', 1],
        ['Gar keine Pause vom Lernen', 1],
      ],
      'Kinder sollen sich erholen, aber nicht ans Nichtstun gewöhnen. Schläge hält er für unwürdig.',
    ),
  ],
  [
    'quellenzeit',
    'Nachrichten über Erziehung in Rom stammen aus mehreren Jahrhunderten. Texte und Bilder zeigen jeweils nur ihre eigene Zeit.',
    timeline({
      mode: 'place',
      question: 'Lege die Beispiele aus Rom auf den Zeitstrahl.',
      axis: { min: -300, max: 300, step: 1, tickStep: 100 },
      events: [
        { label: 'Cato wird geboren', year: -234, tolerance: 25 },
        { label: 'Quintilian schreibt sein Lehrbuch', year: 92, tolerance: 25 },
        { label: 'Schulrelief aus Neumagen', year: 180, tolerance: 25 },
      ],
      solution: '234 v. Chr. Cato, um 92 n. Chr. Quintilian, um 180 n. Chr. Relief',
      explanation: 'Zwischen Cato und dem Relief liegen rund vierhundert Jahre. Erziehung in Rom blieb nicht immer gleich.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// LB4: Erziehung in der mittelalterlichen Stadt
// ---------------------------------------------------------------------------
const STADT = topic('stadt', 'Lehrling', [
  [
    'stufen',
    'Im Handwerk der Stadt führte der Weg zum eigenen Betrieb über mehrere Stufen. Die Zünfte legten Regeln fest.',
    sort(
      'Ordne den Weg eines Handwerkers.',
      [
        'Er beginnt als Lehrling im Haus eines Meisters',
        'Er schließt die Lehre ab und wird Geselle',
        'Er sammelt als Geselle auf Wanderschaft Erfahrung',
        'Er wird Meister mit eigener Werkstatt',
      ],
      'Lehre, Gesellenzeit mit Wanderschaft, Meister. Die Wanderschaft wurde ab dem späten Mittelalter üblich.',
    ),
  ],
  [
    'rollen',
    'In einer Werkstatt arbeiteten Menschen mit unterschiedlichem Können und unterschiedlichen Rechten zusammen. Die Regeln dafür unterschieden sich von Stadt zu Stadt.',
    match(
      'Ordne zu.',
      [
        ['Lehrling', 'wohnt beim Meister, lernt und muss gehorchen'],
        ['Geselle', 'hat ausgelernt und arbeitet für Lohn'],
        ['Meister', 'führt eine Werkstatt und bildet aus'],
        ['Zunft', 'Zusammenschluss eines Handwerks mit Regeln'],
      ],
      'Lehrer, der Latein und Kirchengesang unterrichtet',
      'Die Lehre verband Arbeit und Erziehung im Haushalt des Meisters.',
    ),
  ],
  [
    'vertrag-pflichten',
    'Vor Beginn einer Lehre wurde oft vereinbart, was beide Seiten schuldeten. Die Familie zahlte dafür häufig Lehrgeld.',
    source({
      mode: 'text',
      question: 'Ein Lehrvertrag: Was schuldet der Meister, was der Lehrling?',
      source: example('Lehrvertrag für den Bäckerjungen Hans'),
      categories: ['Pflicht des Meisters', 'Pflicht des Lehrlings'],
      segments: [
        { text: 'Meister Kunz gibt Hans Essen und ein Bett.', category: 'Pflicht des Meisters' },
        { text: 'Hans soll gehorchen und treu dienen.', category: 'Pflicht des Lehrlings' },
        { text: 'Der Meister lehrt ihn das Backen.', category: 'Pflicht des Meisters' },
        { text: 'Hans läuft nicht vor der Zeit davon.', category: 'Pflicht des Lehrlings' },
        { text: 'Geschrieben zu Michaelis.' },
      ],
      solution: 'Meister: Sätze 1 und 3; Lehrling: Sätze 2 und 4',
      explanation: 'Der Meister sorgte für Unterkunft und Ausbildung, der Lehrling versprach Gehorsam und Dienst.',
    }),
  ],
  [
    'vertrag-strafe',
    'Der Meister hatte im Haus eine Stellung wie ein Vater. Dazu gehörte auch das Recht zu strafen.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt, dass der Lehrling auch erzogen und nicht nur angelernt wurde.',
      statement: 'Der Meister achtet auch auf das Benehmen.',
      source: example('Aus der Abmachung eines Schusters'),
      segments: [
        { text: 'Der Junge lernt bei mir drei Jahre das Schusterhandwerk.' },
        { text: 'Ich halte ihn zu gutem Benehmen und zum Kirchgang an.', evidence: true },
        { text: 'Sein Vater zahlt dafür Lehrgeld.' },
      ],
      solution: 'der Satz über Benehmen und Kirchgang',
      explanation: 'Zur Lehre gehörte auch die Lebensführung.',
    }),
  ],
  [
    'schulen',
    'Neben der Lehre gab es Schulen an Domkirchen, Klöstern und später in Verantwortung der Stadt. Latein war das wichtigste Fach.',
    classify(
      'Handwerkslehre oder Lateinschule?',
      ['Handwerkslehre', 'Lateinschule'],
      [
        ['Werkzeuge richtig gebrauchen', 0],
        ['Im Haushalt des Meisters leben', 0],
        ['Waren für den Verkauf herstellen', 0],
        ['Lateinische Texte lesen', 1],
        ['Im Kirchenchor singen', 1],
        ['Auf ein geistliches Amt vorbereitet werden', 1],
      ],
      'Die Lehre führte ins Handwerk, die Lateinschule vor allem zu Kirche und Studium.',
    ),
  ],
  [
    'sachsen-zeit',
    'Auch in Sachsen entstanden im Mittelalter Schulen an Kirchen und in Städten. Die ersten Nachrichten darüber sind oft knapp.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse zur Schulgeschichte in Sachsen auf den Zeitstrahl.',
      axis: { min: 1150, max: 1500, step: 1, tickStep: 100 },
      events: [
        { label: 'Leipzig: Thomaskloster entsteht', year: 1212, tolerance: 15 },
        { label: 'Dresden: ein Schulmeister genannt', year: 1300, tolerance: 20 },
        { label: 'Dresden: erste Schulordnung', year: 1413, tolerance: 25 },
      ],
      solution: '1212 Thomaskloster, 1300 Schulmeister in Dresden, 1413 Schulordnung',
      explanation: 'Aus Kirchenschulen wurden nach und nach Schulen, für die auch Städte Regeln aufstellten.',
    }),
  ],
  [
    'sachsen-karte',
    'Manche Schulen in Sachsen haben mittelalterliche Wurzeln. Sie gehörten anfangs zu Kirchen und bestehen zum Teil noch heute.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'Tippe die Städte mit der Thomasschule und der Kreuzschule an.',
      names: true,
      places: ['leipzig', 'dresden', 'chemnitz', 'zwickau', 'bautzen', 'plauen'],
      targets: ['leipzig', 'dresden'],
      solution: 'Leipzig und Dresden',
      explanation: 'Die Thomasschule gehört zu Leipzig, die Kreuzschule zu Dresden.',
    }),
  ],
  [
    'thomas',
    'Die Thomasschule wird 1254 erstmals erwähnt. Sie gehörte zu einem Stift von Chorherren.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt, dass die Schüler im Gottesdienst gebraucht wurden.',
      statement: 'Die Schüler dienten auch im Chor.',
      source: example('Über die Leipziger Stiftsschule'),
      segments: [
        { text: 'Die Jungen lernten Sprachen und gelehrte Fächer.' },
        { text: 'Sie sangen im Gottesdienst der Stiftskirche.', evidence: true },
        { text: 'Wohlhabende Familien zahlten Schulgeld.' },
      ],
      solution: 'der Satz über das Singen',
      explanation: 'Aus dieser Aufgabe entwickelte sich der Thomanerchor.',
    }),
  ],
  [
    'ursachen',
    'Die Bedürfnisse der Stadt bestimmten mit, was junge Menschen lernten. Handwerker, Kaufleute und Geistliche brauchten Verschiedenes.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Kaufleute müssen Briefe und Rechnungen verstehen', 'Lesen, Schreiben und Rechnen werden wichtig'],
        ['Die Kirche braucht Geistliche', 'Schulen lehren Latein'],
        ['Zünfte wollen gute Arbeit sichern', 'Sie regeln die Ausbildung'],
        ['Gesellen wandern in andere Städte', 'Sie lernen neue Arbeitsweisen kennen'],
      ],
      'Handel, Kirche, Zunft und Wanderschaft prägten das Lernen.',
    ),
  ],
  [
    'ort',
    'Die Lehre war für viele Jugendliche ein großer Einschnitt. Oft begann sie mit einer Probezeit.',
    mc(
      'Wo lebte ein Lehrling in der Regel während seiner Lehre?',
      'Im Haus seines Meisters',
      ['Weiter im Haus seiner Eltern', 'In einem Gasthaus der Stadt', 'In einem Kloster neben der Kirche'],
      'Der Meister gab Essen und Unterkunft und verlangte Gehorsam.',
    ),
  ],
  [
    'ziel',
    'Städtische Handwerker sollten zuverlässige Arbeit leisten und zur Gemeinschaft ihrer Zunft passen. Die Lehre fand mitten im Alltag des Meisterhaushalts statt.',
    multi(
      'Was sollte ein Lehrling neben dem Handwerk lernen? Wähle zwei.',
      ['Gehorsam gegenüber dem Meister', 'Gutes Benehmen im Haus'],
      ['Eine Rede vor dem Rat halten', 'Lateinische Dichter erklären', 'Die Regeln eines Mönchsordens'],
      'Die Lehre sollte auch den Charakter formen.',
    ),
  ],
  [
    'dauer',
    'Eine Lehre dauerte je nach Handwerk etwa drei bis fünf Jahre oder länger. Die Bedingungen wurden vorher zwischen dem Meister und den Eltern vereinbart.',
    mc(
      'Warum mussten manche Lehrlinge länger lernen?',
      'Ihre Familie konnte das Lehrgeld nicht zahlen',
      ['Ihre Eltern waren selbst Meister des Handwerks', 'Sie hatten vorher schon als Geselle gearbeitet', 'Sie wollten später nicht auf Wanderschaft gehen'],
      'Fehlte das Geld, konnte die Arbeit des Lehrlings in zusätzlichen Jahren die Zahlung ersetzen.',
    ),
  ],
  [
    'nicht-alle',
    'Eine geregelte Lehre kennen wir vor allem aus Handwerken mit Zunft. Viele Kinder lernten einfach durch Mitarbeit.',
    classify(
      'Eher geregelte Lehre oder Lernen durch Mitarbeit zu Hause?',
      ['geregelte Lehre', 'Mitarbeit zu Hause'],
      [
        ['Eintrag in ein Verzeichnis der Zunft', 0],
        ['Abmachung mit einem Meister', 0],
        ['Zahlung von Lehrgeld', 0],
        ['Auf dem elterlichen Feld helfen', 1],
        ['Jüngere Geschwister beaufsichtigen', 1],
      ],
      'Die Zunftlehre war nur ein Weg unter mehreren.',
    ),
  ],
  [
    'zunft-aufgaben',
    'In vielen Städten waren die Handwerker eines Berufs zusammengeschlossen. Ihre Regeln betrafen weit mehr als nur die Ausbildung.',
    multi(
      'Worum kümmerte sich eine Zunft? Wähle drei.',
      ['Um die Güte der Waren', 'Um Preise und Zahl der Werkstätten', 'Um Hilfe für kranke Mitglieder'],
      ['Um die Wahl des Kaisers', 'Um den Unterricht an Universitäten', 'Um die Predigt in der Kirche'],
      'Die Zunft schützte das Einkommen ihrer Mitglieder, hielt aber auch Neue fern.',
    ),
  ],
  [
    'meister-werden',
    'Der letzte Schritt im Handwerk war für viele schwer. Nicht jeder Geselle erreichte ihn.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Ein Geselle will Meister werden', 'Er muss oft ein Meisterstück anfertigen'],
        ['Die Zunft fürchtet zu viel Konkurrenz', 'Sie macht den Zugang schwer und teuer'],
        ['Ein Meister stirbt', 'Seine Witwe darf die Werkstatt oft nur unter Bedingungen halten'],
        ['Ein Mitglied wird krank', 'Die Zunftkasse kann helfen'],
      ],
      'Zünfte boten Sicherheit, setzten aber auch enge Grenzen.',
    ),
  ],
  [
    'frauen-zunft',
    'Werkstatt und Haushalt gehörten eng zusammen, und viele Frauen arbeiteten mit. Gleiche Rechte wie die Männer hatten sie meist nicht.',
    source({
      mode: 'text',
      question: 'Was zeigt Mitarbeit von Frauen, was zeigt eine Grenze für sie?',
      source: example('Aus einer Werkstatt um 1450'),
      categories: ['Mitarbeit', 'Grenze'],
      segments: [
        { text: 'Die Meisterin verkauft die Waren auf dem Markt.', category: 'Mitarbeit' },
        { text: 'In der Zunftversammlung darf sie nicht abstimmen.', category: 'Grenze' },
        { text: 'Die Tochter hilft beim Zuschneiden des Leders.', category: 'Mitarbeit' },
        { text: 'Eine Lehre mit Gesellenwanderung bleibt ihr verwehrt.', category: 'Grenze' },
        { text: 'Die Werkstatt liegt neben dem Brunnen.' },
      ],
      solution: 'Mitarbeit: Sätze 1 und 3; Grenze: Sätze 2 und 4',
      explanation: 'Frauen arbeiteten viel mit, waren aber selten volle Mitglieder. Einzelne Zünfte machten Ausnahmen.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// LB4: Epochenvergleich der Erziehung (keine neuen Fakten)
// ---------------------------------------------------------------------------
const VERGLEICH = topic('vergleich', 'Erziehung', [
  [
    'orte',
    'Athen, Sparta, Rom und die mittelalterliche Stadt erwarteten Unterschiedliches von ihren künftigen Erwachsenen. Ihre Erziehung sah deshalb verschieden aus.',
    match(
      'Ordne jedem Ort ein Erziehungsziel zu, das dort besonders wichtig war.',
      [
        ['Sparta', 'ausdauernde und gehorsame Krieger'],
        ['Athen', 'gebildete Bürger mit Sinn für Musik und Sport'],
        ['Rom', 'Männer, die der Familie und dem Staat dienen'],
        ['Mittelalterliche Stadt', 'tüchtige Handwerker nach Zunftregeln'],
      ],
      'Freie Berufswahl aller Kinder',
      'Jede Gesellschaft erzog für ihre eigenen Aufgaben.',
    ),
  ],
  [
    'wer-erzog',
    'Erziehung konnte Sache der Familie, des Staates oder eines Meisters sein. Manchmal wechselte die Verantwortung mit dem Alter des Kindes.',
    match(
      'Wer hatte die Erziehung vor allem in der Hand?',
      [
        ['Junge in Sparta ab sieben Jahren', 'der Staat'],
        ['Kleines Kind in Rom', 'die Familie'],
        ['Lehrling in der Stadt', 'der Meister'],
        ['Athener Junge beim Lesenlernen', 'ein bezahlter Lehrer'],
      ],
      'die Priester eines Tempels',
      'Die Verantwortung lag an verschiedenen Stellen.',
    ),
  ],
  [
    'gemeinsam',
    'Beim Vergleichen sucht man Gemeinsamkeiten und Unterschiede. Dafür legt man an alle Beispiele dieselben Fragen an.',
    multi(
      'Was hatten Athen, Rom und die mittelalterliche Stadt gemeinsam? Wähle zwei.',
      ['Mädchen und Jungen hatten meist verschiedene Wege', 'Das Vermögen der Familie beeinflusste das Lernen'],
      ['Alle Kinder gingen gleich lange zur Schule', 'Der Staat bezahlte überall jeden Unterricht', 'Körperliche Strafen waren überall verboten'],
      'In allen drei Fällen waren die Chancen ungleich verteilt.',
    ),
  ],
  [
    'sparta-athen-rom',
    'Die Gewichtung von Körper, Wissen und Beruf war verschieden. Keines der Beispiele kannte freilich nur eine dieser Seiten.',
    classify(
      'Was stand im Vordergrund?',
      ['Körper und Kampf', 'Sprache und Wissen', 'Handwerk und Beruf'],
      [
        ['Die Agoge in Sparta', 0],
        ['Catos Übungen im Speerwerfen', 0],
        ['Unterricht beim Grammaticus', 1],
        ['Lateinschule in der Stadt', 1],
        ['Lehre beim Schuster', 2],
        ['Gesellenwanderung', 2],
      ],
      'Kampf, Bildung und Beruf waren unterschiedlich gewichtet.',
    ),
  ],
  [
    'quellenvergleich',
    'Zwei Texte aus der Antike urteilen verschieden darüber, wie streng Erziehung sein soll. Sie stammen von verschiedenen Verfassern mit eigenen Absichten.',
    source({
      mode: 'evidence',
      question: 'Tippe in beiden Quellen an: Welche Härte berichtet Plutarch, welche lehnt Quintilian ab?',
      statement: 'Die Haltungen zur Härte waren verschieden.',
      source: translated('Plutarch', 'Leben des Lykurg', 'um 100 n. Chr.', 'Kapitel 16'),
      segments: [
        { text: 'Die Jungen wurden gemeinsam in Gruppen erzogen.' },
        { text: 'Sie lernten, Mühen zu ertragen.', evidence: true },
      ],
      second: {
        source: translated('Quintilian', 'Ausbildung des Redners', 'um 92 n. Chr.', 'Buch I, Kapitel 3'),
        segments: [
          { text: 'Erholung brauchen alle Schüler.' },
          { text: 'Dass sie geschlagen werden, möchte ich keinesfalls.', evidence: true },
        ],
      },
      solution: '„Mühen zu ertragen“ und „keinesfalls geschlagen“',
      explanation: 'Plutarch berichtet von gewollter Härte in Sparta. Quintilian lehnt Schläge ab.',
    }),
  ],
  [
    'epochen',
    'Die Beispiele stammen aus Antike und Mittelalter. Heute gelten andere Regeln. In Deutschland müssen heute alle Kinder zur Schule gehen.',
    sort(
      'Ordne die Beispiele nach der Zeit (früheste zuerst).',
      [
        'Schulszene auf einer Trinkschale aus Athen',
        'Cato unterrichtet seinen Sohn in Rom',
        'Schulrelief aus Neumagen an der Mosel',
        'Erste Schulordnung in Dresden',
        'Heutige Schulpflicht',
      ],
      'Athen um 500 v. Chr., Cato im 2. Jh. v. Chr., Neumagen um 180 n. Chr., Dresden 1413, heute.',
    ),
  ],
  [
    'zeitstrahl',
    'Zwischen den Beispielen liegen teils viele Jahrhunderte. Der Abstand zeigt sich erst auf einem Maßstab.',
    timeline({
      mode: 'place',
      question: 'Lege die Beispiele auf den Zeitstrahl.',
      axis: { min: -600, max: 1600, step: 10, tickStep: 500 },
      events: [
        { label: 'Schulbild des Duris aus Athen', year: -500, tolerance: 80 },
        { label: 'Schulrelief aus Neumagen', year: 180, tolerance: 80 },
        { label: 'Dresdner Schulordnung', year: 1410, tolerance: 80 },
      ],
      solution: 'um 500 v. Chr., um 180 n. Chr., 1413',
      explanation: 'Vom Athener Schalenbild bis zur Dresdner Ordnung sind es rund 1900 Jahre.',
    }),
  ],
  [
    'ursachen',
    'Erziehung spiegelt, was eine Gesellschaft von Erwachsenen verlangt. Ändern sich die Anforderungen, ändert sich oft auch das Lernen.',
    cause(
      'Ordne jeder Anforderung die passende Erziehung zu.',
      [
        ['Die Stadt braucht ein starkes Heer (Sparta)', 'gemeinsames hartes Training'],
        ['Bürger reden in Versammlungen und vor Gericht (Rom)', 'Übung in der Redekunst'],
        ['Die Stadt braucht gute Waren', 'mehrjährige Lehre beim Meister'],
        ['Die Kirche braucht Geistliche', 'Unterricht in Latein'],
      ],
      'Die Anforderungen erklären die Unterschiede.',
    ),
  ],
  [
    'maedchen',
    'Beim Vergleich lohnt es, Jungen und Mädchen getrennt zu betrachten. Athen, Sparta und Rom waren dabei nicht in jedem Punkt gleich.',
    mc(
      'Welche Aussage über Mädchen trifft den Vergleich der antiken Beispiele am besten?',
      'Sie wurden vor allem auf andere Aufgaben vorbereitet als Jungen',
      ['Sie besuchten überall dieselben Schulen und Stufen wie die Jungen', 'Sie durften nirgends lesen, turnen oder von der Mutter lernen', 'Sie wurden überall gemeinsam mit den Jungen zu Soldaten erzogen'],
      'Die Wege unterschieden sich, in Sparta allerdings weniger beim Sport.',
    ),
  ],
  [
    'urteil',
    'Ein Sachurteil prüft, was war und warum. Ein Werturteil bewertet mit heutigen oder damaligen Maßstäben.',
    source({
      mode: 'text',
      question: 'Sachurteil oder Werturteil?',
      source: example('Aus einem Schülervortrag über Erziehung'),
      categories: ['Sachurteil', 'Werturteil'],
      segments: [
        { text: 'Sparta erzog hart, weil es ein starkes Heer wollte.', category: 'Sachurteil' },
        { text: 'So darf man mit Kindern nicht umgehen.', category: 'Werturteil' },
        { text: 'In Rom hing Bildung vom Vermögen ab.', category: 'Sachurteil' },
        { text: 'Die Lehre beim Meister finde ich die beste Schule.', category: 'Werturteil' },
        { text: 'Danke fürs Zuhören.' },
      ],
      solution: 'Sachurteile: Sätze 1 und 3; Werturteile: Sätze 2 und 4',
      explanation: 'Sachurteile erklären, Werturteile bewerten.',
    }),
  ],
  [
    'heute',
    'Heute haben alle Kinder in Deutschland ein Recht auf Bildung und müssen zur Schule gehen. Das war in früheren Zeiten nicht selbstverständlich.',
    classify(
      'Erziehung: Gehört das zu einem der alten Beispiele oder zum heutigen Deutschland?',
      ['in einem der alten Beispiele', 'in Deutschland heute'],
      [
        ['Nur wer zahlen kann, lernt länger beim Lehrer', 0],
        ['Der Meister darf den Lehrling züchtigen', 0],
        ['Jungen werden früh zu Kriegern erzogen', 0],
        ['Schulpflicht für Mädchen und Jungen', 1],
        ['Gewalt in der Erziehung ist verboten', 1],
      ],
      'Gleiche Rechte und Schutz vor Gewalt sind späte Errungenschaften.',
    ),
  ],
  [
    'methode',
    'Ein guter Vergleich braucht Fragen, die man an jedes Beispiel stellt. Sonst stellt man nur Einzelheiten nebeneinander.',
    mc(
      'Welche Frage eignet sich, um alle Beispiele fair zu vergleichen?',
      'Wer durfte was lernen und wozu?',
      ['Welches Beispiel ist das älteste?', 'Wo lebten die meisten Menschen?', 'Wer hatte die strengsten Lehrer?'],
      'Dieselbe Leitfrage macht Unterschiede und Gemeinsamkeiten sichtbar.',
    ),
  ],
  [
    'ungleich',
    'In keinem der alten Beispiele galt „Erziehung zum Bürger“ für alle Kinder gleich. Herkunft und Rechtsstellung zogen Grenzen.',
    multi(
      'Wer blieb in den antiken Beispielen von der Erziehung zum Bürger weitgehend ausgeschlossen? Wähle zwei.',
      ['Versklavte Kinder beider Geschlechter', 'Töchter freier Familien'],
      ['Söhne von Bürgern in Athen', 'Jungen der Spartaner', 'Söhne römischer Senatoren'],
      'Politische Rechte hatten nur freie Männer mit Bürgerrecht.',
    ),
  ],
  [
    'berichte',
    'Für jeden Ort haben wir andere Zeugnisse. Wer sie vergleicht, fragt zuerst, wovon sie überhaupt berichten.',
    match(
      'Ordne jedem Zeugnis den Ort zu, über dessen Erziehung es Auskunft gibt.',
      [
        ['Plutarchs Lebensbild des Lykurg', 'Sparta'],
        ['Schulbild auf der Schale des Duris', 'Athen'],
        ['Plutarchs Lebensbild des Cato', 'Rom'],
        ['Nachricht über die Kreuzschule um 1300', 'Dresden'],
      ],
      'Karthago',
      'Ein Verfasser kann über mehrere Orte schreiben. Entscheidend ist, wovon der Text handelt.',
    ),
  ],
  [
    'strafen',
    'Ob Kinder geschlagen werden dürfen, wurde schon früh verschieden beurteilt. Heute gibt es dazu in Deutschland ein Gesetz.',
    classify(
      'Strafe wird angewendet oder wird abgelehnt?',
      ['wird angewendet', 'wird abgelehnt'],
      [
        ['Ein ertappter Junge in Sparta wird geschlagen', 0],
        ['Ein Meister züchtigt seinen Lehrling', 0],
        ['Ein Lehrer in Rom schlägt, wie es damals üblich ist', 0],
        ['Quintilian spricht gegen Schläge im Unterricht', 1],
        ['Heute hat jedes Kind ein Recht auf Erziehung ohne Gewalt', 1],
      ],
      'Kritik an Schlägen gab es schon in der Antike. Ein gesetzliches Recht auf Erziehung ohne Gewalt ist viel jünger.',
    ),
  ],
  [
    'selbst-unterrichten',
    'Wer ein Kind unterrichtet, war nicht überall gleich geregelt. Zwei Berichte zeigen zwei verschiedene Wege.',
    source({
      mode: 'evidence',
      question: 'Tippe in beiden Quellen an, wer den Unterricht übernahm.',
      statement: 'Der Unterricht lag in verschiedenen Händen.',
      source: translated('Sueton', 'Leben des Augustus', 'Anfang 2. Jh. n. Chr.', 'Kapitel 64'),
      segments: [{ text: 'Seinen Enkeln brachte er das Lesen' }, { text: 'meist selbst bei.', evidence: true }],
      second: {
        source: translated('Platon', 'Protagoras', '4. Jh. v. Chr.', 'Abschnitte 325–326'),
        segments: [{ text: 'Die Eltern schicken die Kinder' }, { text: 'zu Lehrern.', evidence: true }],
      },
      solution: '„meist selbst“ und „zu Lehrern“',
      explanation: 'Augustus unterrichtete meist selbst, die Eltern in Platons Athen schickten ihre Kinder zu Lehrern. Auch in Rom gab es bezahlte Lehrer.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// LB4: Neu-Kopie zum Überblick – Erziehungsziele heute und damals
// ---------------------------------------------------------------------------
const BUERGER_NEU = topic('buerger', 'Erziehung', [
  [
    'gg2',
    'Das Grundgesetz schützt die Würde und die Freiheit jedes Menschen, auch von Kindern. Die ersten Artikel enthalten die Grundrechte.',
    source({
      mode: 'evidence',
      question: 'Tippe alle Teile an, die der Freiheit des Einzelnen eine Grenze setzen.',
      statement: 'Die eigene Freiheit hat Grenzen.',
      source: {
        author: 'Parlamentarischer Rat',
        title: 'Grundgesetz für die Bundesrepublik Deutschland',
        year: 1949,
        reference: 'Artikel 2 Absatz 1 (Auszug)',
        kind: 'original',
      },
      segments: [
        { text: 'Jeder hat das Recht auf die freie Entfaltung seiner Persönlichkeit,' },
        { text: 'soweit er nicht die Rechte anderer verletzt', evidence: true },
        { text: 'und nicht gegen die verfassungsmäßige Ordnung oder das Sittengesetz verstößt.', evidence: true },
      ],
      solution: 'Rechte anderer; verfassungsmäßige Ordnung und Sittengesetz',
      explanation: 'Freie Entfaltung ist ein Ziel, sie hat aber Grenzen.',
    }),
  ],
  [
    'gg6',
    'Das Grundgesetz regelt auch, wer für Kinder verantwortlich ist. Die Vorschrift steht bei den Grundrechten.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Der Staat schaut auf die Erziehung.',
      statement: 'Der Staat hat ein Wächteramt.',
      source: {
        author: 'Parlamentarischer Rat',
        title: 'Grundgesetz für die Bundesrepublik Deutschland',
        year: 1949,
        reference: 'Artikel 6 Absatz 2',
        kind: 'original',
      },
      segments: [
        { text: 'Pflege und Erziehung der Kinder sind das natürliche Recht der Eltern' },
        { text: 'und die zuvörderst ihnen obliegende Pflicht.' },
        { text: 'Über ihre Betätigung wacht die staatliche Gemeinschaft.', evidence: true },
      ],
      solution: 'der letzte Satz',
      explanation: 'Zuerst sind die Eltern verantwortlich, der Staat wacht darüber.',
    }),
  ],
  [
    'gesetze',
    'Mehrere Gesetze sagen, wie Kinder in Sachsen erzogen werden sollen. Manche gelten für ganz Deutschland, andere nur im Freistaat.',
    match(
      'Ordne jedem Text seinen Inhalt zu.',
      [
        ['Grundgesetz, Artikel 6', 'Erziehung ist Recht und Pflicht der Eltern'],
        ['Sächsische Verfassung, Artikel 101', 'Jugend soll zu Frieden und Umweltschutz erzogen werden'],
        ['Sächsisches Schulgesetz, § 1', 'Schule unterrichtet und erzieht'],
        ['Bürgerliches Gesetzbuch, § 1631', 'Kinder haben ein Recht auf gewaltfreie Erziehung'],
      ],
      'Allein der Staat bestimmt die Erziehung',
      'Eltern, Schule und Staat tragen gemeinsam Verantwortung.',
    ),
  ],
  [
    'ziele',
    'Heute soll Erziehung helfen, ein eigenes Leben zu führen und mit anderen zusammenzuleben. Familie und Schule wirken dabei zusammen.',
    multi(
      'Welche Ziele passen zur Erziehung heute? Wähle zwei.',
      ['Die eigene Meinung bilden und begründen', 'Andere Überzeugungen achten'],
      ['Ohne Nachfragen jedem Befehl gehorchen', 'Nur den Beruf der Eltern lernen', 'Schwächere in der Gruppe ausschließen'],
      'Selbstständigkeit und Achtung vor anderen gehören zusammen.',
    ),
  ],
  [
    'damals-heute',
    'Manche Vorstellungen aus früheren Zeiten gelten heute nicht mehr, andere klingen noch vertraut. Der Vergleich zeigt, was sich gewandelt hat.',
    classify(
      'Eher frühere Erziehung oder Erziehung heute?',
      ['frühere Zeiten', 'heute in Deutschland'],
      [
        ['Ein Lehrer darf Kinder schlagen', 0],
        ['Mädchen lernen vor allem den Haushalt', 0],
        ['Der Beruf ist meist durch die Familie bestimmt', 0],
        ['Alle Kinder haben ein Recht auf Bildung', 1],
        ['Kinder dürfen in der Klasse mitbestimmen', 1],
        ['Jedes Kind kann seinen Beruf wählen', 1],
      ],
      'Gleiche Chancen und Mitbestimmung sind neuere Ziele.',
    ),
  ],
  [
    'klassenrat',
    'Zum Bürgersein gehört mitzureden und Regeln gemeinsam zu vereinbaren. Das kann man schon in der Schule üben.',
    sort(
      'Ordne die Schritte im Klassenrat.',
      [
        'Ein Problem wird benannt',
        'Alle dürfen Vorschläge machen und begründen',
        'Die Klasse stimmt ab',
        'Später prüft man, ob die Lösung hilft',
      ],
      'Erst benennen, dann beraten, entscheiden und überprüfen.',
    ),
  ],
  [
    'fall',
    'Mitbestimmung bedeutet nicht, dass immer die lauteste Gruppe gewinnt. Sie braucht Regeln, auf die sich alle verlassen können.',
    source({
      mode: 'text',
      question: 'Was stärkt das Miteinander, was schadet ihm?',
      source: example('Beobachtungen aus einer Klasse'),
      categories: ['stärkt', 'schadet'],
      segments: [
        { text: 'Ali lässt Mira ausreden.', category: 'stärkt' },
        { text: 'Tom lacht über jeden anderen Vorschlag.', category: 'schadet' },
        { text: 'Die Verlierer der Abstimmung halten sich an die Regel.', category: 'stärkt' },
        { text: 'Eine Gruppe droht den anderen.', category: 'schadet' },
        { text: 'Es ist Dienstag.' },
      ],
      solution: 'stärkt: Sätze 1 und 3; schadet: Sätze 2 und 4',
      explanation: 'Zuhören und Regeln achten helfen, Spott und Drohungen schaden.',
    }),
  ],
  [
    'ursachen',
    'Erziehungsziele hängen davon ab, welche Gesellschaft man sein will. Darüber wird in einer Demokratie auch gestritten.',
    cause(
      'Ordne jeder Ursache ihre Folge für heute zu.',
      [
        ['In einer Demokratie wird gewählt und gestritten', 'Kinder sollen argumentieren lernen'],
        ['Alle Menschen haben die gleiche Würde', 'Niemand soll ausgegrenzt werden'],
        ['Kinder haben eigene Rechte', 'Gewalt in der Erziehung ist verboten'],
        ['Menschen sollen ihren Weg selbst wählen', 'Schule fördert verschiedene Begabungen'],
      ],
      'Die Werte der Verfassung bestimmen die Ziele.',
    ),
  ],
  [
    'entfaltung',
    'Artikel 2 des Grundgesetzes spricht von der Entfaltung der Persönlichkeit. Er gehört zu den Grundrechten.',
    mc(
      'Was bedeutet „freie Entfaltung der Persönlichkeit“ im Alltag?',
      'Eigene Fähigkeiten und Interessen entwickeln dürfen',
      ['Immer genau das tun, was einem gerade einfällt', 'Nur das lernen, was der Staat für jeden festlegt', 'Regeln nur dann beachten, wenn man Lust hat'],
      'Gemeint ist, sich entwickeln zu können, ohne anderen zu schaden.',
    ),
  ],
  [
    'gewalt',
    'Im Bürgerlichen Gesetzbuch steht ausdrücklich, dass Erziehung ohne Gewalt sein soll. Die Vorschrift gilt für Eltern.',
    mc(
      'Was schließt § 1631 BGB außer körperlichen Strafen noch aus?',
      'Seelische Verletzungen und Erniedrigungen',
      ['Jede Art von Regeln und Verboten zu Hause', 'Jede Kritik der Eltern am Verhalten', 'Jede Mithilfe der Kinder im Haushalt'],
      'Auch Demütigungen sind Gewalt.',
    ),
  ],
  [
    'akteure',
    'Kinder lernen an vielen Orten, wie Zusammenleben funktioniert. Jeder Ort bietet eigene Gelegenheiten.',
    match(
      'Wo kann man was für das Zusammenleben lernen?',
      [
        ['Familie', 'füreinander sorgen im Alltag'],
        ['Schule', 'Wissen erwerben und Argumente prüfen'],
        ['Verein', 'sich im Team freiwillig einsetzen'],
        ['Gemeinde', 'bei Jugendbeteiligung Wünsche vortragen'],
      ],
      'allein über andere bestimmen',
      'Erziehung zum Bürger findet nicht nur in der Schule statt.',
    ),
  ],
  [
    'pflicht-recht',
    'Zum Zusammenleben gehören Rechte und Pflichten. Das gilt auch in einer Schulklasse.',
    classify(
      'Recht oder Pflicht eines Schulkindes?',
      ['Recht', 'Pflicht'],
      [
        ['Die eigene Meinung sagen', 0],
        ['Unterricht erhalten', 0],
        ['Ohne Gewalt behandelt werden', 0],
        ['Zur Schule gehen', 1],
        ['Andere nicht verletzen', 1],
      ],
      'Rechte schützen, Pflichten sichern, dass auch andere ihre Rechte nutzen können.',
    ),
  ],
  [
    'sachsen',
    'Die Sächsische Verfassung nennt in Artikel 101 Ziele für die Erziehung der Jugend. Die Verfassung des Freistaates wurde 1992 beschlossen.',
    multi(
      'Welche Erziehungsziele nennt die Sächsische Verfassung? Wähle drei.',
      ['Nächstenliebe', 'Frieden', 'Erhaltung der Umwelt'],
      ['Reichtum', 'Gehorsam gegenüber einem König', 'Kriegstüchtigkeit'],
      'Die Verfassung verbindet Rücksicht auf Menschen mit Verantwortung für die Umwelt.',
    ),
  ],
  [
    'vergleichen',
    'Schon in der Antike wurde Erziehung mit dem Wohl der Gemeinschaft begründet. Was als Wohl galt, war aber sehr verschieden.',
    source({
      mode: 'text',
      question: 'Welches Ziel passt eher zu Sparta, welches eher zu heute?',
      source: example('Vier Erziehungsziele'),
      categories: ['eher Sparta', 'eher heute'],
      segments: [
        { text: 'Gehorche und halte jede Härte aus.', category: 'eher Sparta' },
        { text: 'Frage nach und bilde dir ein Urteil.', category: 'eher heute' },
        { text: 'Werde vor allem ein guter Kämpfer.', category: 'eher Sparta' },
        { text: 'Entwickle deine eigenen Begabungen.', category: 'eher heute' },
        { text: 'Lerne.' },
      ],
      solution: 'Sparta: Sätze 1 und 3; heute: Sätze 2 und 4',
      explanation: 'Sparta stellte das Heer in den Mittelpunkt, heute zählt auch die einzelne Person.',
    }),
  ],
  [
    'schulpflicht',
    'In Deutschland regeln die Länder, wie lange Kinder zur Schule gehen müssen. In Sachsen steht das im Schulgesetz.',
    match(
      'Was gilt nach dem Sächsischen Schulgesetz?',
      [
        ['Beginn der Schulpflicht', 'für Kinder, die bis zum 30. Juni sechs Jahre alt sind'],
        ['Vollzeitschulpflicht', 'dauert neun Schuljahre'],
        ['Berufsschulpflicht', 'dauert in der Regel drei Schuljahre'],
      ],
      'dauert in der Regel zwölf Schuljahre',
      'Die Schulpflicht gilt für alle Kinder mit Wohnsitz in Sachsen.',
    ),
  ],
  [
    'rat-gleich',
    'Im Klassenrat besprechen Kinder gemeinsame Anliegen. Sie üben dabei, zuzuhören und Beschlüsse zu fassen.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Die Lehrerin hat beim Abstimmen nicht mehr Gewicht.',
      statement: 'Im Klassenrat zählt jede Stimme gleich.',
      source: example('Regeln für den Klassenrat der 6b'),
      segments: [
        { text: 'Themen sammeln wir die Woche über an der Wandzeitung.' },
        { text: 'Ein Kind leitet das Gespräch.' },
        { text: 'Jedes Mitglied hat eine Stimme, auch die Lehrerin.', evidence: true },
      ],
      solution: 'der Satz über die eine Stimme',
      explanation: 'So lernen Kinder, dass Beschlüsse gemeinsam entstehen.',
    }),
  ],
])

export const GESCHICHTE_6_NEU_D_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k6-lb1-caesar-augustus': CAESAR,
  'ge-k6-lb1-kaiserzeit-gesellschaft': KAISERZEIT,
  'ge-k6-lb1-germanen': GERMANEN,
  'ge-k6-lb4-polis': POLIS,
  'ge-k6-lb4-rom': ROM,
  'ge-k6-lb4-stadt': STADT,
  'ge-k6-lb4-vergleich': VERGLEICH,
  'ge-k6-lb4-buerger__neu': BUERGER_NEU,
}
